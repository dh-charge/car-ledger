"""Catalogue server: static site plus the edit-review queue.

Run from the project folder:

    python server.py

Suggestions are stored in data/suggestions.sqlite. The review page is
http://127.0.0.1:4173/review and the key is written to data/review-key.txt.
A checked model request is listed on the catalogue by name, with blank figures. A checked correction replaces that car's published figure when the value is one figure.
"""

import json
import mimetypes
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
    db.commit()
    return db


def clean(value, limit):
    return " ".join(str(value or "").split())[:limit]


def row_public(row):
    return {
        "id": row["id"],
        "created": row["created"],
        "field": row["field"],
        "suggestion": row["suggestion"],
        "source": row["source"],
        "status": row["status"],
    }


def row_full(row):
    item = row_public(row)
    item.update(
        {
            "carId": row["car_id"],
            "carLabel": row["car_label"],
            "reviewNote": row["review_note"],
            "reviewed": row["reviewed"],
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
                        """
                        SELECT id, car_id, car_label, field, suggestion, status
                        FROM suggestions
                        WHERE status = 'ready'
                        ORDER BY id DESC
                        """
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
                    "SELECT * FROM suggestions WHERE car_id = ? ORDER BY id DESC",
                    (car_id,),
                ).fetchall()
            self.send_json(200, {"suggestions": [row_public(row) for row in rows]})
            return
        if parsed.path == "/api/review":
            if not self.authorized():
                self.send_json(401, {"error": "Review key required"})
                return
            with connect() as db:
                rows = db.execute("SELECT * FROM suggestions ORDER BY id DESC").fetchall()
            self.send_json(200, {"suggestions": [row_full(row) for row in rows]})
            return
        if parsed.path == "/review":
            self.serve_file(ROOT / "review.html")
            return
        self.serve_file(self.static_file(parsed.path))

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/suggestions":
            payload = self.read_json()
            if not isinstance(payload, dict):
                self.send_json(400, {"error": "Send a JSON suggestion"})
                return
            car_id = clean(payload.get("carId"), 180)
            label = clean(payload.get("carLabel"), 180)
            field = clean(payload.get("field"), 40)
            suggestion = clean(payload.get("suggestion"), 240)
            source = clean(payload.get("source"), 240)
            if not car_id or not label or not field or not suggestion:
                self.send_json(400, {"error": "A car, detail, and suggested figure are required"})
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
                db.commit()
                saved = db.execute("SELECT * FROM suggestions WHERE id = ?", (cursor.lastrowid,)).fetchone()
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
                saved = db.execute("SELECT * FROM suggestions WHERE id = ?", (int(parts[2]),)).fetchone()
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
