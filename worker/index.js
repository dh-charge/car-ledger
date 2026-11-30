import reviewHtml from "../review.html";

const MAX_BODY = 8000;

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

function publicRow(row) {
  return {
    id: row.id,
    created: row.created,
    field: row.field,
    suggestion: row.suggestion,
    source: row.source,
    status: row.status,
  };
}

function fullRow(row) {
  return {
    ...publicRow(row),
    carId: row.car_id,
    carLabel: row.car_label,
    reviewNote: row.review_note,
    reviewed: row.reviewed,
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

async function suggestions(request, env, url) {
  if (request.method === "GET") {
    if (url.searchParams.get("ready") === "1") {
      const { results } = await env.DB.prepare(
        `SELECT id, car_id, car_label, field, suggestion, status
         FROM suggestions
         WHERE status = 'ready'
         ORDER BY id DESC`,
      ).all();
      return json(200, {
        suggestions: results.map((row) => ({
          id: row.id,
          carId: row.car_id,
          carLabel: row.car_label,
          field: row.field,
          suggestion: row.suggestion,
          status: row.status,
        })),
      });
    }
    const carId = url.searchParams.get("car") || "";
    if (!carId) return json(400, { error: "Missing car" });
    const { results } = await env.DB.prepare(
      "SELECT id, created, field, suggestion, source, status FROM suggestions WHERE car_id = ? ORDER BY id DESC",
    )
      .bind(carId)
      .all();
    return json(200, { suggestions: results.map(publicRow) });
  }

  if (request.method === "POST") {
    const payload = await readJson(request);
    if (!payload) return json(400, { error: "Send a JSON suggestion" });
    const carId = clean(payload.carId, 180);
    const label = clean(payload.carLabel, 180);
    const field = clean(payload.field, 40);
    const suggestion = clean(payload.suggestion, 240);
    const source = clean(payload.source, 240);
    if (!carId || !label || !field || !suggestion) {
      return json(400, { error: "A car, detail, and suggested figure are required" });
    }
    const created = stamp();
    const inserted = await env.DB.prepare(
      `INSERT INTO suggestions
       (created, car_id, car_label, field, suggestion, source, status, review_note, reviewed)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', '', NULL)`,
    )
      .bind(created, carId, label, field, suggestion, source)
      .run();
    const saved = await env.DB.prepare(
      "SELECT id, created, field, suggestion, source, status FROM suggestions WHERE id = ?",
    )
      .bind(inserted.meta.last_row_id)
      .first();
    return json(201, publicRow(saved));
  }

  return json(405, { error: "Unknown address" });
}

async function review(request, env, url) {
  if (!(await keysMatch(request.headers.get("X-Review-Key") || "", env.REVIEW_KEY))) {
    return json(401, { error: "Review key required" });
  }
  if (request.method === "GET" && url.pathname === "/api/review") {
    const { results } = await env.DB.prepare("SELECT * FROM suggestions ORDER BY id DESC").all();
    return json(200, { suggestions: results.map(fullRow) });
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
    const saved = await env.DB.prepare("SELECT * FROM suggestions WHERE id = ?").bind(id).first();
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
