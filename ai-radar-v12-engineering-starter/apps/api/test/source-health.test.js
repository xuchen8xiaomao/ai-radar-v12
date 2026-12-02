import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import worker from "../src/index.ts";

const token = "test-token-at-least-twenty-four-characters";
const source = { id: "test-en", name: "English", feed_url: "https://example.com/en",
  language: "en", enabled: true, verification_note: null };
const candidate = { ...source, id: "test-zh", name: "中文候选", feed_url: "https://example.com/zh",
  language: "zh", enabled: false, verification_note: "待验证" };

function database(context) {
  const sqlite = new DatabaseSync(":memory:");
  context.after(() => sqlite.close());
  for (const name of ["0001_initial.sql", "0002_source_health.sql"]) {
    sqlite.exec(readFileSync(new URL("../../../db/migrations/" + name, import.meta.url), "utf8"));
  }
  const DB = {
    prepare(sql) {
      let params = [];
      return {
        bind(...values) { params = values; return this; },
        async all() { return { results: sqlite.prepare(sql).all(...params) }; },
        run() { return sqlite.prepare(sql).run(...params); },
      };
    },
    async batch(statements) {
      sqlite.exec("BEGIN");
      try {
        const result = statements.map(statement => statement.run());
        sqlite.exec("COMMIT");
        return result;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  };
  return { sqlite, request: (path, init) =>
    worker.fetch(new Request("https://worker.example/api/v1/" + path, init), { DB, INGEST_TOKEN: token }) };
}

function report(request, day, status, authorization = "Bearer " + token, count = status === "success" ? 3 : 0) {
  return request("internal/source-checks", {
    method: "POST",
    headers: { "content-type": "application/json", authorization },
    body: JSON.stringify({
      run_id: String(day).repeat(32), sources: [source, candidate],
      checks: [{ source_id: source.id, checked_at: `2026-12-0${day}T10:00:00.000Z`, status,
        article_count: count, error_code: status === "success" ? null : "invalid_feed" }],
    }),
  });
}

test("source health keeps idempotent history and last success across newer failures", async context => {
  const { request } = database(context);
  assert.equal((await report(request, 2, "failure")).status, 200);
  assert.equal((await report(request, 1, "success")).status, 200);
  assert.equal((await report(request, 1, "success")).status, 200);
  assert.equal((await report(request, 3, "failure", "Bearer bad")).status, 401);
  assert.equal((await report(request, 3, "success", undefined, 0)).status, 400);
  const { items } = await (await request("sources")).json();
  assert.equal(items.length, 2);
  assert.equal(items[0].last_status, "failure");
  assert.equal(items[0].last_article_count, 0);
  assert.equal(items[0].last_success_at, "2026-12-01T10:00:00.000Z");
  assert.equal(items[1].enabled, 0);
  assert.equal(items[1].verification_note, "待验证");
  const { items: history } = await (await request("source-checks?source_id=test-en")).json();
  assert.deepEqual(history.map(row => [row.status, row.article_count]), [["failure", 0], ["success", 3]]);
});

test("article sources match any selected ID before the result limit", async context => {
  const { sqlite, request } = database(context);
  sqlite.exec(`
    INSERT INTO sources (id, name, url) VALUES ('a','A','https://a.example'), ('b','B','https://b.example'),
      ('c','C','https://c.example');
    INSERT INTO articles (id, source_id, title, url, published_at, published) VALUES
      ('a1','a','A1','https://a.example/1','2026-12-01',1),
      ('b1','b','B1','https://b.example/1','2026-12-02',1),
      ('a2','a','A2','https://a.example/2','2026-12-03',0),
      ('c1','c','C1','https://c.example/1','2026-12-04',1);
  `);
  const { items } = await (await request("articles?source_id=a&source_id=b&limit=2")).json();
  assert.deepEqual(items.map(row => row.id), ["b1", "a1"]);
  assert.equal((await request("articles?source_id=a%27")).status, 400);
});
