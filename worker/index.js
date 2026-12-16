import reviewHtml from "../review.html";

const MAX_BODY = 8000;
// Photos: the page shrinks them before sending, so these limits are generous.
const MAX_PHOTOS = 3;
const MAX_PHOTO_BYTES = 1_500_000;
const MAX_UPLOAD = MAX_PHOTOS * MAX_PHOTO_BYTES + 20_000;
// Every suggestion, with the ids of its photos as "3,4" (or null).
const WITH_IMAGES = `SELECT s.*, (SELECT group_concat(i.id) FROM suggestion_images i WHERE i.suggestion_id = s.id) AS image_ids FROM suggestions s`;

function json(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function clean(value, limit) {
  return String(value ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .join(" ")
    .slice(0, limit);
}

function stamp() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

function imageIds(row) {
  return String(row.image_ids || "").split(",").filter(Boolean).map(Number);
}

// Photos stay private until the suggestion is checked: before that the public
// only learns how many were sent.
function publicRow(row) {
  const images = imageIds(row);
  return {
    id: row.id,
    created: row.created,
    field: row.field,
    suggestion: row.suggestion,
    source: row.source,
    status: row.status,
    photoCount: images.length,
    images: row.status === "ready" ? images : [],
  };
}

function fullRow(row) {
  return {
    ...publicRow(row),
    carId: row.car_id,
    carLabel: row.car_label,
    reviewNote: row.review_note,
    reviewed: row.reviewed,
    images: imageIds(row),
  };
}

async function keysMatch(sent, expected) {
  const secret = String(expected || "").trim();
  if (!secret || !sent) return false;
  const encoder = new TextEncoder();
  const [left, right] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(sent)),
    crypto.subtle.digest("SHA-256", encoder.encode(secret)),
  ]);
  const a = new Uint8Array(left);
  const b = new Uint8Array(right);
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function readJson(request) {
  const declared = Number(request.headers.get("Content-Length") || 0);
  if (Number.isFinite(declared) && declared > MAX_BODY) return null;
  const raw = await request.text();
  if (!raw || raw.length > MAX_BODY) return null;
  try {
    const payload = JSON.parse(raw);
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
    return payload;
  } catch {
    return null;
  }
}

// The image type, read from the file's first bytes rather than trusting its name.
function sniff(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  const text = String.fromCharCode(...bytes.slice(0, 12));
  if (text.startsWith("RIFF") && text.slice(8, 12) === "WEBP") return "image/webp";
  return "";
}

async function readForm(request) {
  const declared = Number(request.headers.get("Content-Length") || 0);
  if (Number.isFinite(declared) && declared > MAX_UPLOAD) return { error: "The photos are too large" };
  let form;
  try {
    form = await request.formData();
  } catch {
    return { error: "Send the suggestion as a form" };
  }
  const payload = {};
  for (const key of ["carId", "carLabel", "field", "suggestion", "source"]) {
    const value = form.get(key);
    if (typeof value === "string") payload[key] = value;
  }
  const files = form.getAll("photos").filter((value) => typeof value !== "string" && value.size > 0);
  if (files.length > MAX_PHOTOS) return { error: `Send at most ${MAX_PHOTOS} photos` };
  const photos = [];
  for (const file of files) {
    if (file.size > MAX_PHOTO_BYTES) return { error: "Each photo must be under 1.5 MB" };
    const data = await file.arrayBuffer();
    const mime = sniff(new Uint8Array(data.slice(0, 12)));
    if (!mime) return { error: "Photos must be JPEG, PNG or WebP" };
    photos.push({ mime, data });
  }
  return { payload, photos };
}

function imageResponse(row, cache) {
  return new Response(new Uint8Array(row.data), {
    headers: {
      "Content-Type": row.mime,
      "Cache-Control": cache,
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": "inline",
    },
  });
}

// A photo is public only once its suggestion is checked.
async function publicImage(env, id) {
  const row = await env.DB.prepare(
    `SELECT i.mime, i.data FROM suggestion_images i JOIN suggestions s ON s.id = i.suggestion_id
     WHERE i.id = ? AND s.status = 'ready'`,
  )
    .bind(id)
    .first();
  if (!row) return json(404, { error: "Unknown photo" });
  return imageResponse(row, "public, max-age=3600");
}

async function suggestions(request, env, url) {
  if (request.method === "GET") {
    if (url.searchParams.get("ready") === "1") {
      const { results } = await env.DB.prepare(`${WITH_IMAGES} WHERE s.status = 'ready' ORDER BY s.id DESC`).all();
      return json(200, {
        suggestions: results.map((row) => ({
          id: row.id,
          carId: row.car_id,
          carLabel: row.car_label,
          field: row.field,
          suggestion: row.suggestion,
          status: row.status,
          images: imageIds(row),
        })),
      });
    }
    const carId = url.searchParams.get("car") || "";
    if (!carId) return json(400, { error: "Missing car" });
    const { results } = await env.DB.prepare(`${WITH_IMAGES} WHERE s.car_id = ? ORDER BY s.id DESC`)
      .bind(carId)
      .all();
    return json(200, { suggestions: results.map(publicRow) });
  }

  if (request.method === "POST") {
    const multipart = (request.headers.get("Content-Type") || "").startsWith("multipart/form-data");
    const read = multipart ? await readForm(request) : { payload: await readJson(request), photos: [] };
    if (read.error) return json(400, { error: read.error });
    const { payload, photos } = read;
    if (!payload) return json(400, { error: "Send a JSON suggestion" });
    const carId = clean(payload.carId, 180);
    const label = clean(payload.carLabel, 180);
    const field = clean(payload.field, 40);
    const suggestion = clean(payload.suggestion, 240);
    const source = clean(payload.source, 240);
    if (!carId || !label || !field || (!suggestion && !photos.length)) {
      return json(400, { error: "A car, detail, and suggested figure or photo are required" });
    }
    const created = stamp();
    const inserted = await env.DB.prepare(
      `INSERT INTO suggestions
       (created, car_id, car_label, field, suggestion, source, status, review_note, reviewed)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', '', NULL)`,
    )
      .bind(created, carId, label, field, suggestion, source)
      .run();
    const id = inserted.meta.last_row_id;
    if (photos.length) {
      await env.DB.batch(
        photos.map((photo) =>
          env.DB.prepare(
            "INSERT INTO suggestion_images (suggestion_id, created, mime, bytes, data) VALUES (?, ?, ?, ?, ?)",
          ).bind(id, created, photo.mime, photo.data.byteLength, photo.data),
        ),
      );
    }
    const saved = await env.DB.prepare(`${WITH_IMAGES} WHERE s.id = ?`).bind(id).first();
    return json(201, publicRow(saved));
  }

  return json(405, { error: "Unknown address" });
}

async function review(request, env, url) {
  if (!(await keysMatch(request.headers.get("X-Review-Key") || "", env.REVIEW_KEY))) {
    return json(401, { error: "Review key required" });
  }
  if (request.method === "GET" && url.pathname === "/api/review") {
    const { results } = await env.DB.prepare(`${WITH_IMAGES} ORDER BY s.id DESC`).all();
    return json(200, { suggestions: results.map(fullRow) });
  }
  const photo = url.pathname.match(/^\/api\/review\/images\/(\d+)$/);
  if (request.method === "GET" && photo) {
    const row = await env.DB.prepare("SELECT mime, data FROM suggestion_images WHERE id = ?").bind(Number(photo[1])).first();
    if (!row) return json(404, { error: "Unknown photo" });
    return imageResponse(row, "private, no-store");
  }
  const match = url.pathname.match(/^\/api\/review\/(\d+)$/);
  if (request.method === "POST" && match) {
    const payload = await readJson(request);
    if (!payload) return json(400, { error: "Send a JSON decision" });
    if (payload.status !== "ready" && payload.status !== "rejected") {
      return json(400, { error: "Mark the suggestion ready or rejected" });
    }
    const id = Number(match[1]);
    const existing = await env.DB.prepare("SELECT id FROM suggestions WHERE id = ?").bind(id).first();
    if (!existing) return json(404, { error: "Unknown suggestion" });
    const note = clean(payload.note, 400);
    const reviewed = stamp();
    await env.DB.prepare(
      "UPDATE suggestions SET status = ?, review_note = ?, reviewed = ? WHERE id = ?",
    )
      .bind(payload.status, note, reviewed, id)
      .run();
    const saved = await env.DB.prepare(`${WITH_IMAGES} WHERE s.id = ?`).bind(id).first();
    return json(200, fullRow(saved));
  }
  return json(404, { error: "Unknown suggestion" });
}

async function reviewPage(request) {
  const url = new URL(request.url);
  if (url.pathname === "/review/") return Response.redirect(new URL("/review", url.origin), 308);
  return new Response(reviewHtml, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === "/review" || url.pathname === "/review/") return reviewPage(request);
      if (url.pathname === "/api/suggestions") return suggestions(request, env, url);
      const image = url.pathname.match(/^\/api\/images\/(\d+)$/);
      if (image && request.method === "GET") return publicImage(env, Number(image[1]));
      if (url.pathname === "/api/review" || url.pathname.startsWith("/api/review/")) {
        return review(request, env, url);
      }
      return env.ASSETS.fetch(request);
    } catch (error) {
      console.error(error instanceof Error ? error.message : "request failed");
      return json(500, { error: "The suggestion was not saved" });
    }
  },
};
