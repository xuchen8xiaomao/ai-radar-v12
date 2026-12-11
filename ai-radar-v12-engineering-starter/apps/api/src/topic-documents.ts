const root = "/api/v1/topic-documents";
const cookieName = "__Host-radar-docs";
const bytes = new TextEncoder();
const json = (value: unknown, status = 200, cookie?: string) => {
  const headers = new Headers({ "cache-control": "no-store" });
  if (cookie) headers.set("set-cookie", cookie);
  return Response.json(value, { status, headers });
};
const validTopic = (value: unknown) => value === "world-model" || value === "physical-ai";

async function signature(secret: string, expiry: string) {
  const key = await crypto.subtle.importKey("raw", bytes.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const value = await crypto.subtle.sign("HMAC", key, bytes.encode("topic-docs:" + expiry));
  return Array.from(new Uint8Array(value), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function input(request: Request, cap: number) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > cap) { await reader.cancel(); return null; }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode()) as Record<string, unknown> | null;
  } catch { return null; }
  finally { reader.releaseLock(); }
}

export async function serveTopicDocuments(
  request: Request, url: URL, db: D1Database | undefined, secret: string | undefined,
  matches: (a: string, b: string) => Promise<boolean>,
) {
  if (!secret || secret.length < 32 || !db) return json({ error: "unavailable" }, 503);
  const now = Math.floor(Date.now() / 1000);
  if (request.method === "POST" && request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return json({ error: "expected_json" }, 415);
  if (request.method === "POST" && url.pathname === root + "/login") {
    const data = await input(request, 1024);
    if (typeof data?.password !== "string" || !(await matches(data.password, secret)))
      return json({ error: "unauthorized" }, 401);
    const expiry = String(now + 28800);
    const proof = await signature(secret, expiry);
    return json({ ok: true }, 200, cookieName + "=" + expiry + "." + proof + "; Path=/; Max-Age=28800; HttpOnly; Secure; SameSite=Strict");
  }
  const token = (request.headers.get("cookie") ?? "").split(";").map(part => part.trim())
    .find(part => part.startsWith(cookieName + "="))?.slice(cookieName.length + 1);
  const session = token?.match(/^(\d{10})\.([a-f0-9]{64})$/);
  if (!session || Number(session[1]) <= now || !(await matches(session[2], await signature(secret, session[1]))))
    return json({ error: "unauthorized" }, 401);

  if (request.method === "GET" && url.pathname === root) {
    const topic = url.searchParams.get("topic");
    const q = (url.searchParams.get("q") ?? "").trim();
    const offset = Number(url.searchParams.get("offset") ?? 0);
    if (!validTopic(topic) || q.length > 200 || !Number.isSafeInteger(offset) || offset < 0)
      return json({ error: "invalid_query" }, 400);
    const { results } = await db.prepare(
      "SELECT id, topic, title, created_at FROM topic_documents WHERE topic = ? AND instr(lower(title), lower(?)) > 0 ORDER BY created_at DESC, id DESC LIMIT 51 OFFSET ?"
    ).bind(topic, q, offset).all();
    return json({ items: results.slice(0, 50), has_more: results.length > 50 });
  }
  if (request.method === "GET") {
    const id = url.pathname.slice(root.length + 1);
    if (!/^[a-f0-9-]{36}$/.test(id)) return json({ error: "not_found" }, 404);
    const item = await db.prepare("SELECT id, topic, title, body, created_at FROM topic_documents WHERE id = ?").bind(id).first();
    return item ? json({ item }) : json({ error: "not_found" }, 404);
  }
  if (request.method === "POST" && url.pathname === root) {
    const data = await input(request, 768 * 1024);
    const title = typeof data?.title === "string" ? data.title.trim() : "";
    if (!validTopic(data?.topic) || !title || title.length > 200 || typeof data?.body !== "string" ||
        !data.body.trim() || bytes.encode(data.body).length > 512 * 1024)
      return json({ error: "invalid_document" }, 400);
    const item = { id: crypto.randomUUID(), topic: data.topic, title, body: data.body, created_at: new Date().toISOString() };
    await db.prepare("INSERT INTO topic_documents (id, topic, title, body, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(item.id, item.topic, item.title, item.body, item.created_at).run();
    return json({ item }, 201);
  }
  return json({ error: "not_found" }, 404);
}
