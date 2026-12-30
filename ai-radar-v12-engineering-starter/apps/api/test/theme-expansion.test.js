import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { isCanonicalDisplayName } from '../src/knowledge-ai.ts';
import { KNOWLEDGE_THEME_IDS } from '../src/knowledge-themes.ts';

const datasetUrl = new URL('../../../docs/research/theme-keyword-expansion-2026-12-29.json', import.meta.url);
const migrationUrl = new URL('../../../db/migrations/0022_seed_theme_keyword_expansion.sql', import.meta.url);
const rows = JSON.parse(readFileSync(datasetUrl, 'utf8'));

test('theme keyword expansion wave 1 is a schema-valid, unique editorial dataset', () => {
  assert.equal(rows.length, 135);
  assert.equal(new Set(rows.map(row => row.name)).size, rows.length);
  assert.equal(new Set(rows.map(row => row.name.toLowerCase())).size, rows.length);
  assert.deepEqual(rows.reduce((counts, row) => { counts[row.category] = (counts[row.category] ?? 0) + 1; return counts; }, {}), { technology: 79, product: 52, concept: 4 });
  for (const row of rows) {
    assert.equal(isCanonicalDisplayName(row.name), true, `canonical bilingual name: ${row.name}`);
    assert.match(row.appeared_on, /^\d{4}-\d{2}-\d{2}$/);
    const [year, month, day] = row.appeared_on.split('-').map(Number);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    assert.equal(parsed.getUTCFullYear(), year, row.name);
    assert.equal(parsed.getUTCMonth(), month - 1, row.name);
    assert.equal(parsed.getUTCDate(), day, row.name);
    assert.equal(Number.isInteger(row.importance), true, row.name);
    assert.ok(row.importance >= 1 && row.importance <= 100, row.name);
    assert.ok(row.summary.length >= 45 && row.summary.length <= 2000, row.name);
    assert.ok(Array.isArray(row.attributes) && row.attributes.length >= 1 && row.attributes.length <= 12, row.name);
    assert.equal(new Set(row.attributes.map(attribute => attribute.toLowerCase())).size, row.attributes.length, row.name);
    assert.ok(row.attributes.every(attribute => typeof attribute === 'string' && attribute.length >= 1 && attribute.length <= 40), row.name);
    assert.ok(Array.isArray(row.themes) && row.themes.length >= 1 && row.themes.length <= KNOWLEDGE_THEME_IDS.length, row.name);
    assert.equal(new Set(row.themes).size, row.themes.length, row.name);
    assert.ok(row.themes.every(theme => KNOWLEDGE_THEME_IDS.includes(theme)), row.name);
    if (row.source_url !== undefined) assert.match(row.source_url, /^https:\/\/arxiv\.org\/abs\/\d{4}\.\d{4,5}$/, row.name);
  }
});

test('expansion covers every Theme Atlas dimension and records traceable arXiv dates', () => {
  const added = Object.fromEntries(KNOWLEDGE_THEME_IDS.map(id => [id, rows.filter(row => row.themes.includes(id)).length]));
  assert.deepEqual(added, {
    language: 18, vision: 24, spatial: 9, embodied: 8, multimodal: 17, generation: 30, perception: 20,
    reasoning: 10, training: 14, foundation: 53, agents: 16, skills: 8, knowledge: 8, coding: 9, infra: 13, evaluation: 22, industry: 2,
  });
  const memberships = rows.reduce((total, row) => total + row.themes.length, 0);
  assert.equal(memberships, 281);
  assert.equal(rows.filter(row => row.themes.length > 1).length, 105);
  assert.equal(rows.filter(row => row.source_url).length, 110);
  assert.deepEqual(Object.fromEntries(Object.entries(added).map(([id, count]) => [id, count > 0])), Object.fromEntries(KNOWLEDGE_THEME_IDS.map(id => [id, true])));
  assert.equal(rows.find(row => row.name === 'Flow Matching流匹配').appeared_on, '2022-10-06');
  assert.equal(rows.find(row => row.name === 'Conformer语音识别架构').appeared_on, '2020-05-16');
  assert.equal(rows.find(row => row.name === 'KTO卡尼曼—特沃斯基优化').appeared_on, '2024-02-02');
});

test('0022 seed is additive, idempotent and encodes every curated keyword with its themes', () => {
  const sql = readFileSync(migrationUrl, 'utf8');
  assert.equal(sql.includes('UPDATE kg_entries'), false);
  assert.equal(sql.includes('DELETE FROM'), false);
  assert.equal(sql.includes('INSERT OR IGNORE INTO kg_entries'), true);
  assert.equal((sql.match(/INSERT OR IGNORE INTO kg_entries /g) ?? []).length, rows.length);
  assert.equal((sql.match(/INSERT OR IGNORE INTO kg_entry_themes /g) ?? []).length, 281);
  for (const row of rows) {
    const escaped = row.name.replaceAll("'", "''");
    assert.ok(sql.includes(`'${escaped}'`), `migration includes ${row.name}`);
    for (const theme of row.themes) assert.ok(sql.includes(`'${theme}'`), `${row.name}: ${theme}`);
  }
});
