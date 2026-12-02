import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "../src/index.ts";

const TOKEN = "test-ingest-token-with-at-least-32-chars";
const SOURCE = {
  id: "openai-news",
  name: "OpenAI News",
  feed_url: "https://openai.com/news/rss.xml",
  language: "en",
};
const ARTICLE = {
  source_id: "openai-news",
  title: "A useful AI research update",
  summary: "Original source summary.",
  url: "https://openai.com/index/example/",
  language: "en",
  published_at: "2026-11-30T10:00:00Z",
};

function fakeDb(changes = []) {
  const calls = [];
  return {
    calls,
    prepare(sql) {
      const statement = {
        params: [],
        bind(...params) {
          this.params = params;
          return this;
        },
        async run() {
          calls.push({ sql, params: this.params });
          return { meta: { changes: changes.shift() ?? 0 } };
        },
        async all() {
          calls.push({ sql, params: this.params });
          return { results: [{ ...ARTICLE, id: "article-1" }] };
        },
      };
      return statement;
    },
  };
}

function ingestRequest(payload = { sources: [SOURCE], articles: [ARTICLE] }, token = TOKEN) {
  return new Request("https://worker.example/api/v1/internal/ingest", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
}

test("new validated articles are inserted already published", async () => {
  const DB = fakeDb([1, 1]);
  const response = await worker.fetch(ingestRequest(), { DB, INGEST_TOKEN: TOKEN });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    ok: true, received: 1, inserted: 1, published: 1, autoPublished: true,
  });
  const articleInsert = DB.calls.find(call => call.sql.includes("INSERT OR IGNORE INTO articles"));
  assert.match(articleInsert.sql, /published\) VALUES \(\?, \?, \?, \?, \?, \?, \?, 1\)/);
});

test("a previously pending duplicate is promoted after validation", async () => {
  const DB = fakeDb([1, 0, 1]);
  const response = await worker.fetch(ingestRequest(), { DB, INGEST_TOKEN: TOKEN });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.inserted, 0);
  assert.equal(body.published, 1);
  assert.match(DB.calls[2].sql, /SET title = \?, summary = \?, source_id = \?, language = \?, published_at = \?, published = 1/);
});

test("invalid publication dates are rejected before any database write", async () => {
  const DB = fakeDb();
  const invalid = { ...ARTICLE, published_at: "not-a-date" };
  const response = await worker.fetch(ingestRequest({ sources: [SOURCE], articles: [invalid] }), { DB, INGEST_TOKEN: TOKEN });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: "invalid_article" });
  assert.equal(DB.calls.length, 0);
});

test("the public feed query exposes only published articles", async () => {
  const DB = fakeDb();
  const response = await worker.fetch(new Request("https://worker.example/api/v1/articles"), { DB });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).items.length, 1);
  assert.match(DB.calls[0].sql, /WHERE published = 1/);
});

test("bulk promotion is protected and filters to eligible rows", async () => {
  const DB = fakeDb([8]);
  const response = await worker.fetch(new Request("https://worker.example/api/v1/internal/publish-eligible", {
    method: "POST",
    headers: { authorization: `Bearer ${TOKEN}` },
  }), { DB, INGEST_TOKEN: TOKEN });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, published: 8, rule: "auto-publish-eligible-v1" });
  const sql = DB.calls[0].sql;
  assert.match(sql, /published = 0/);
  assert.match(sql, /trim\(title\) <> ''/);
  assert.match(sql, /datetime\(published_at\) IS NOT NULL/);
  assert.match(sql, /sources.enabled = 1/);
});

test("bulk promotion rejects requests without the ingest token", async () => {
  const DB = fakeDb();
  const response = await worker.fetch(new Request("https://worker.example/api/v1/internal/publish-eligible", {
    method: "POST",
    headers: { authorization: "Bearer wrong-token" },
  }), { DB, INGEST_TOKEN: TOKEN });
  assert.equal(response.status, 401);
  assert.equal(DB.calls.length, 0);
});
