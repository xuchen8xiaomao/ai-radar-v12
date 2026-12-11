import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import worker from "../src/index.ts";

test("private topic documents require login and persist complete text", async () => {
  const sqlite = new DatabaseSync(":memory:");
  try {
    sqlite.exec(readFileSync(new URL("../../../db/migrations/0003_topic_documents.sql", import.meta.url), "utf8"));
    const DB = { prepare(sql) { return { bind(...args) { return {
      all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
      first: async () => sqlite.prepare(sql).get(...args),
      run: async () => sqlite.prepare(sql).run(...args),
    }; } }; } };
    const password = "test-only-password-that-is-long-enough";
    const root = "https://worker.example/api/v1/topic-documents";
    const env = { DB, TOPIC_DOCUMENTS_PASSWORD: password };
    const get = (suffix, cookie = "") => worker.fetch(new Request(root + suffix, { headers: { cookie } }), env);
    const post = (suffix, value, cookie = "") => worker.fetch(new Request(root + suffix, {
      method: "POST", headers: { cookie, "content-type": "application/json" }, body: JSON.stringify(value),
    }), env);
    const body = "第一行\n\n第二行 <script>原样保存</script>\n".repeat(4000);
    const draft = { topic: "world-model", title: "研究记录", body };

    assert.equal((await get("?topic=world-model")).status, 401);
    assert.equal((await post("", draft)).status, 401);
    assert.equal((await post("/login", { password: "incorrect" })).status, 401);
    const login = await post("/login", { password });
    assert.equal(login.status, 200);
    const setCookie = login.headers.get("set-cookie");
    assert.match(setCookie, /HttpOnly; Secure; SameSite=Strict/);
    const cookie = setCookie.split(";")[0];
    assert.equal((await get("?topic=world-model", cookie + "0")).status, 401);
    const saved = await post("", draft, cookie);
    assert.equal(saved.status, 201);
    const { item } = await saved.json();
    assert.equal((await get("/" + item.id)).status, 401);
    const list = await (await get("?topic=world-model&q=研究", cookie)).json();
    assert.equal(list.items[0].id, item.id);
    assert.equal("body" in list.items[0], false);
    assert.deepEqual((await (await get("?topic=physical-ai", cookie)).json()).items, []);
    const reopened = await get("/" + item.id, cookie);
    assert.equal(reopened.headers.get("cache-control"), "no-store");
    assert.equal((await reopened.json()).item.body, body);
  } finally {
    sqlite.close();
  }
});
