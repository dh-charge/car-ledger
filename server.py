"""Catalogue server: static site plus the edit-review queue.

Run from the project folder:

    python server.py

Suggestions are stored in data/suggestions.sqlite. The review page is
http://127.0.0.1:4173/review and the key is written to data/review-key.txt.
A checked model request is listed on the catalogue by name, with blank figures. A checked correction replaces that car's published figure when the value is one figure.
"""

import json
import mimetypes
from email.parser import BytesParser
from email.policy import default as email_policy
import secrets
import sqlite3
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
DB_PATH = DATA / "suggestions.sqlite"
KEY_PATH = DATA / "review-key.txt"
HOST = "127.0.0.1"
PORT = 4173
MAX_BODY = 8000
MAX_PHOTOS = 3
MAX_PHOTO_BYTES = 1_500_000
MAX_UPLOAD = MAX_PHOTOS * MAX_PHOTO_BYTES + 20_000
WITH_IMAGES = (
    "SELECT s.*, (SELECT group_concat(i.id) FROM suggestion_images i "
    "WHERE i.suggestion_id = s.id) AS image_ids FROM suggestions s"
)

STATUSES = {"pending", "ready", "rejected"}


def now():
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def review_key():
    DATA.mkdir(exist_ok=True)
    if KEY_PATH.exists():
        return KEY_PATH.read_text(encoding="utf-8").strip()
    key = secrets.token_urlsafe(18)
    KEY_PATH.write_text(key + "\n", encoding="utf-8")
    return key


def connect():
    DATA.mkdir(exist_ok=True)
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    db.execute(
        """
        CREATE TABLE IF NOT EXISTS suggestions (
            id INTEGER PRIMARY KEY,
            created TEXT NOT NULL,
            car_id TEXT NOT NULL,
            car_label TEXT NOT NULL,
            field TEXT NOT NULL,
            suggestion TEXT NOT NULL,
            source TEXT NOT NULL,
            status TEXT NOT NULL,
            review_note TEXT NOT NULL,
            reviewed TEXT
        )
        """
    )
    db.execute(
        """
        CREATE TABLE IF NOT EXISTS suggestion_images (
            id INTEGER PRIMARY KEY,
            suggestion_id INTEGER NOT NULL,
            created TEXT NOT NULL,
            mime TEXT NOT NULL,
            bytes INTEGER NOT NULL,
            data BLOB NOT NULL
        )
        """
    )
    db.commit()
    return db


def clean(value, limit):
    return " ".join(str(value or "").split())[:limit]


def image_ids(row):
    return [int(part) for part in str(row["image_ids"] or "").split(",") if part]


def sniff(data):
    if data[:3] == b"\xff\xd8\xff":
        return "image/jpeg"
    if data[:4] == b"\x89PNG":
        return "image/png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "image/webp"
    return ""


def row_public(row):
    images = image_ids(row)
    return {
        "id": row["id"],
        "created": row["created"],
        "field": row["field"],
        "suggestion": row["suggestion"],
        "source": row["source"],
        "status": row["status"],
        "photoCount": len(images),
        "images": images if row["status"] == "ready" else [],
    }


def row_full(row):
    item = row_public(row)
    item.update(
        {
            "carId": row["car_id"],
            "carLabel": row["car_label"],
            "reviewNote": row["review_note"],
            "reviewed": row["reviewed"],
            "images": image_ids(row),
        }
    )
    return item


class Handler(BaseHTTPRequestHandler):
    server_version = "CarLedger/1"

    def log_message(self, fmt, *args):
        print("[%s] %s" % (self.log_date_time_string(), fmt % args))

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0 or length > MAX_BODY:
            return None
        try:
            return json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None

    def read_form(self):
        """A multipart suggestion: (fields, photos) or an error string."""
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0 or length > MAX_UPLOAD:
            return "The photos are too large"
        raw = self.rfile.read(length)
        head = ("Content-Type: %s\r\n\r\n" % self.headers.get("Content-Type", "")).encode("latin-1")
        message = BytesParser(policy=email_policy).parsebytes(head + raw)
        if not message.is_multipart():
            return "Send the suggestion as a form"
        fields, photos = {}, []
        for part in message.iter_parts():
            name = part.get_param("name", header="content-disposition")
            if name == "photos" and part.get_filename() is not None:
                data = part.get_payload(decode=True) or b""
                if not data:
                    continue
                if len(data) > MAX_PHOTO_BYTES:
                    return "Each photo must be under 1.5 MB"
                mime = sniff(data)
                if not mime:
                    return "Photos must be JPEG, PNG or WebP"
                photos.append((mime, data))
            elif name in {"carId", "carLabel", "field", "suggestion", "source"}:
                fields[name] = (part.get_payload(decode=True) or b"").decode("utf-8", "replace")
        if len(photos) > MAX_PHOTOS:
            return "Send at most %d photos" % MAX_PHOTOS
        return fields, photos

    def send_image(self, row, cache):
        data = bytes(row["data"])
        self.send_response(200)
        self.send_header("Content-Type", row["mime"])
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(data)

    def authorized(self):
        sent = self.headers.get("X-Review-Key", "")
        return secrets.compare_digest(sent, review_key())

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/suggestions":
            query = parse_qs(parsed.query)
            if query.get("ready", [""])[0] == "1":
                with connect() as db:
                    rows = db.execute(
                        WITH_IMAGES + " WHERE s.status = 'ready' ORDER BY s.id DESC"
                    ).fetchall()
                self.send_json(
                    200,
                    {
                        "suggestions": [
                            {
                                "id": row["id"],
                                "carId": row["car_id"],
                                "carLabel": row["car_label"],
                                "field": row["field"],
                                "suggestion": row["suggestion"],
                                "status": row["status"],
                                "images": image_ids(row),
                            }
                            for row in rows
                        ]
                    },
                )
                return
            car_id = query.get("car", [""])[0]
            if not car_id:
                self.send_json(400, {"error": "Missing car"})
                return
            with connect() as db:
                rows = db.execute(
                    WITH_IMAGES + " WHERE s.car_id = ? ORDER BY s.id DESC",
                    (car_id,),
                ).fetchall()
            self.send_json(200, {"suggestions": [row_public(row) for row in rows]})
            return
        if parsed.path == "/api/review":
            if not self.authorized():
                self.send_json(401, {"error": "Review key required"})
                return
            with connect() as db:
                rows = db.execute(WITH_IMAGES + " ORDER BY s.id DESC").fetchall()
            self.send_json(200, {"suggestions": [row_full(row) for row in rows]})
            return
        parts = parsed.path.strip("/").split("/")
        if len(parts) == 3 and parts[:2] == ["api", "images"] and parts[2].isdigit():
            with connect() as db:
                row = db.execute(
                    "SELECT i.mime, i.data FROM suggestion_images i JOIN suggestions s "
                    "ON s.id = i.suggestion_id WHERE i.id = ? AND s.status = 'ready'",
                    (int(parts[2]),),
                ).fetchone()
            if not row:
                self.send_json(404, {"error": "Unknown photo"})
                return
            self.send_image(row, "public, max-age=3600")
            return
        if len(parts) == 4 and parts[:3] == ["api", "review", "images"] and parts[3].isdigit():
            if not self.authorized():
                self.send_json(401, {"error": "Review key required"})
                return
            with connect() as db:
                row = db.execute(
                    "SELECT mime, data FROM suggestion_images WHERE id = ?", (int(parts[3]),)
                ).fetchone()
            if not row:
                self.send_json(404, {"error": "Unknown photo"})
                return
            self.send_image(row, "private, no-store")
            return
        if parsed.path == "/review":
            self.serve_file(ROOT / "review.html")
            return
        self.serve_file(self.static_file(parsed.path))

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/suggestions":
            photos = []
            if self.headers.get("Content-Type", "").startswith("multipart/form-data"):
                form = self.read_form()
                if isinstance(form, str):
                    self.send_json(400, {"error": form})
                    return
                payload, photos = form
            else:
                payload = self.read_json()
            if not isinstance(payload, dict):
                self.send_json(400, {"error": "Send a JSON suggestion"})
                return
            car_id = clean(payload.get("carId"), 180)
            label = clean(payload.get("carLabel"), 180)
            field = clean(payload.get("field"), 40)
            suggestion = clean(payload.get("suggestion"), 240)
            source = clean(payload.get("source"), 240)
            if not car_id or not label or not field or (not suggestion and not photos):
                self.send_json(400, {"error": "A car, detail, and suggested figure or photo are required"})
                return
            with connect() as db:
                cursor = db.execute(
                    """
                    INSERT INTO suggestions
                    (created, car_id, car_label, field, suggestion, source, status, review_note, reviewed)
                    VALUES (?, ?, ?, ?, ?, ?, 'pending', '', NULL)
                    """,
                    (now(), car_id, label, field, suggestion, source),
                )
                for mime, data in photos:
                    db.execute(
                        "INSERT INTO suggestion_images (suggestion_id, created, mime, bytes, data) VALUES (?, ?, ?, ?, ?)",
                        (cursor.lastrowid, now(), mime, len(data), sqlite3.Binary(data)),
                    )
                db.commit()
                saved = db.execute(WITH_IMAGES + " WHERE s.id = ?", (cursor.lastrowid,)).fetchone()
            self.send_json(201, row_public(saved))
            return
        parts = parsed.path.strip("/").split("/")
        if len(parts) == 3 and parts[0] == "api" and parts[1] == "review":
            if not self.authorized():
                self.send_json(401, {"error": "Review key required"})
                return
            if not parts[2].isdigit():
                self.send_json(404, {"error": "Unknown suggestion"})
                return
            payload = self.read_json()
            if not isinstance(payload, dict):
                self.send_json(400, {"error": "Send a JSON decision"})
                return
            status = payload.get("status")
            if status not in {"ready", "rejected"}:
                self.send_json(400, {"error": "Mark the suggestion ready or rejected"})
                return
            note = clean(payload.get("note"), 400)
            with connect() as db:
                found = db.execute("SELECT id FROM suggestions WHERE id = ?", (int(parts[2]),)).fetchone()
                if not found:
                    self.send_json(404, {"error": "Unknown suggestion"})
                    return
                db.execute(
                    "UPDATE suggestions SET status = ?, review_note = ?, reviewed = ? WHERE id = ?",
                    (status, note, now(), int(parts[2])),
                )
                db.commit()
                saved = db.execute(WITH_IMAGES + " WHERE s.id = ?", (int(parts[2]),)).fetchone()
            self.send_json(200, row_full(saved))
            return
        self.send_json(404, {"error": "Unknown address"})

    def static_file(self, url_path):
        rel = unquote(url_path.split("?", 1)[0]).lstrip("/")
        if not rel:
            rel = "index.html"
        candidate = (ROOT / rel).resolve()
        try:
            candidate.relative_to(ROOT)
        except ValueError:
            return None
        blocked = {".git", "data", "__pycache__"}
        if blocked.intersection(candidate.relative_to(ROOT).parts):
            return None
        if candidate.name in {"server.py", "review-key.txt"}:
            return None
        return candidate if candidate.is_file() else None

    def serve_file(self, path):
        if path is None or not path.is_file():
            body = b"Not found"
            self.send_response(404)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        if path.suffix in {".js", ".css", ".html", ".svg"}:
            mime = mime.split(";")[0] + "; charset=utf-8"
        data = path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)


def main():
    key = review_key()
    connect().close()
    print("Car Ledger http://%s:%s/" % (HOST, PORT))
    print("Review queue http://%s:%s/review" % (HOST, PORT))
    print("Review key %s" % key)
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()


if __name__ == "__main__":
    main()
