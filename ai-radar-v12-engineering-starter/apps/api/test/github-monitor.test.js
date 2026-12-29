import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  GITHUB_LEADERBOARD_SOURCES, WORKER_SUBREQUEST_BUDGET, githubImportance, githubMonitorRequestPlan, isLikelyAiRepo, parseTrendingRepos, sanitizeInsertedSummary,
} from '../src/github-monitor.ts';
import { buildGithubTriageMessages, parseGithubTriageItems, triageGithubRepos } from '../src/github-monitor-ai.ts';
import { AWESOME_AI_SOURCES, AWESOME_MIN_STARS, parseAwesomeGithubLinks, selectAwesomeCandidates } from '../src/github-awesome.ts';
import worker from '../src/index.ts';

test('GitHub monitor stays inside the Free Workers fetch budget for every supported manual/env tuning combination', () => {
  const defaultPlan = githubMonitorRequestPlan(24, 6);
  assert.deepEqual({ requested: defaultPlan.requested, batchSize: defaultPlan.batchSize, aiBatches: defaultPlan.aiBatches, reservedModelRequests: defaultPlan.reservedModelRequests, auxiliaryBudget: defaultPlan.auxiliaryBudget, awesomeMetadataBudget: defaultPlan.awesomeMetadataBudget, enrichmentBudget: defaultPlan.enrichmentBudget },
    { requested: 24, batchSize: 6, aiBatches: 4, reservedModelRequests: 8, auxiliaryBudget: 20, awesomeMetadataBudget: 10, enrichmentBudget: 10 });
  for (const maxTriage of [1, 2, 12, 24, 60]) {
    for (const configuredBatch of [1, 2, 4, 6, 10]) {
      const plan = githubMonitorRequestPlan(maxTriage, configuredBatch);
      assert.ok(plan.batchSize >= 1 && plan.batchSize <= 10 && plan.batchSize >= configuredBatch, `batch ${configuredBatch} → ${plan.batchSize}`);
      assert.ok(plan.aiBatches <= 16 && plan.reservedModelRequests === plan.aiBatches * 2);
      assert.equal(plan.awesomeMetadataBudget, Math.min(10, plan.auxiliaryBudget));
      assert.equal(plan.enrichmentBudget + plan.awesomeMetadataBudget, plan.auxiliaryBudget);
      assert.ok(GITHUB_LEADERBOARD_SOURCES.length + AWESOME_AI_SOURCES.length + plan.auxiliaryBudget + plan.reservedModelRequests <= WORKER_SUBREQUEST_BUDGET,
        `10 leaderboards + 10 Awesome READMEs + ${plan.auxiliaryBudget} auxiliary + ${plan.reservedModelRequests} model calls must fit the Free plan`);
      assert.ok(plan.requested <= plan.aiBatches * plan.batchSize, 'the widened batch still fits every requested repository');
    }
  }
  // A tiny configured batch is widened instead of silently dropping AI triage or overflowing the platform limit.
  assert.equal(githubMonitorRequestPlan(60, 1).batchSize, 4);
});

test('GitHub monitor covers official Trending plus Search-derived total, fork, rising and AI topic leaderboards', () => {
  assert.equal(GITHUB_LEADERBOARD_SOURCES.length, 10);
  assert.deepEqual(GITHUB_LEADERBOARD_SOURCES.filter(source => source.kind === 'search').map(source => source.query), ['overall', 'forks', 'rising', 'ai', 'llm', 'agents', 'mcp']);
  assert.deepEqual(GITHUB_LEADERBOARD_SOURCES.filter(source => source.kind === 'trending').map(source => source.since), ['daily', 'weekly', 'monthly']);
  assert.equal(GITHUB_LEADERBOARD_SOURCES.filter(source => source.kind === 'search').length <= 10, true, 'unauthenticated Search API allows 10 requests/min');
  assert.equal(GITHUB_LEADERBOARD_SOURCES.find(source => source.key === 'overall-stars').perPage, 50);
  assert.equal(GITHUB_LEADERBOARD_SOURCES.filter(source => source.aiTopic).length, 4);
});

test('AI Awesome selection is exactly ten curated AI-focused directories in descending Star order', () => {
  assert.equal(AWESOME_AI_SOURCES.length, 10);
  assert.deepEqual(AWESOME_AI_SOURCES.map(source => source.repo), [
    'f/prompts.chat', 'Shubhamsaboo/awesome-llm-apps', 'punkpeye/awesome-mcp-servers', 'ComposioHQ/awesome-claude-skills',
    'hesreallyhim/awesome-claude-code', 'sickn33/agentic-awesome-skills', 'github/awesome-copilot', 'PatrickJS/awesome-cursorrules',
    'Leey21/awesome-ai-research-writing', 'e2b-dev/awesome-ai-agents',
  ]);
  assert.equal(new Set(AWESOME_AI_SOURCES.map(source => source.repo.toLowerCase())).size, 10);
  assert.ok(AWESOME_AI_SOURCES.every((source, i) => i === 0 || AWESOME_AI_SOURCES[i - 1].stars >= source.stars));
  assert.ok(AWESOME_AI_SOURCES.every(source => source.focus && source.title && source.key));
  assert.ok(AWESOME_AI_SOURCES.every(source => source.stars >= 30_000), 'snapshot confirms every selected directory is a 30k+ Star AI list');
  assert.equal(AWESOME_MIN_STARS, 1000, 'individual linked projects need notable adoption before AI triage');
});

test('Awesome README parser extracts external GitHub repositories in curation order and drops noise', () => {
  const markdown = [
    '# Awesome AI',
    '- [Project A](https://github.com/Owner/Project-A)',
    '- [Duplicate with issues path](https://github.com/owner/project-a/issues/12)',
    '- [Project B with git suffix](https://github.com/org/repo.git)',
    '- [Project C](http://www.github.com/acme/tool/)',
    '- [Self](https://github.com/example/self-awesome)',
    '- [Another curated list](https://github.com/punkpeye/awesome-mcp-servers)',
    '- [Sibling awesome list](https://github.com/someone/awesome-agents)',
    '- [Reserved navigation](https://github.com/topics/ai)',
    '- [Marketing](https://github.com/features/copilot)',
    '- Not GitHub [docs](https://example.com/org/project)',
  ].join('\n');
  assert.deepEqual(parseAwesomeGithubLinks(markdown, 'example/self-awesome'), [
    { fullName: 'Owner/Project-A', rank: 1 }, { fullName: 'org/repo', rank: 2 }, { fullName: 'acme/tool', rank: 3 },
  ]);
  assert.deepEqual(parseAwesomeGithubLinks('no links here', 'example/self-awesome'), []);
});

test('Awesome discovery is round-robin, bounded, and skips already seen, self and sibling lists', () => {
  const groups = [
    { key: 'large', repo: 'x/large', links: [{ fullName: 'seen/repo', rank: 1 }, { fullName: 'a/one', rank: 2 }, { fullName: 'a/three', rank: 3 }] },
    { key: 'small', repo: 'x/small', links: [{ fullName: 'b/one', rank: 1 }, { fullName: 'a/one', rank: 2 }, { fullName: 'b/two', rank: 3 }] },
    { key: 'third', repo: 'x/third', links: [{ fullName: 'c/one', rank: 1 }] },
  ];
  const picked = selectAwesomeCandidates(groups, ['seen/repo'], 4);
  assert.deepEqual(picked, [
    { sourceKey: 'awesome:large', sourceRepo: 'x/large', fullName: 'a/one', linkRank: 2 },
    { sourceKey: 'awesome:small', sourceRepo: 'x/small', fullName: 'b/one', linkRank: 1 },
    { sourceKey: 'awesome:third', sourceRepo: 'x/third', fullName: 'c/one', linkRank: 1 },
    { sourceKey: 'awesome:large', sourceRepo: 'x/large', fullName: 'a/three', linkRank: 3 },
  ]);
  assert.deepEqual(selectAwesomeCandidates(groups, ['seen/repo'], 0), []);
  // The fifth pick resumes the small list after its duplicate a/one is skipped.
  assert.equal(selectAwesomeCandidates(groups, ['seen/repo'], 5)[4].fullName, 'b/two');
  // Even if every link is new, daily metadata is capped by plan.awesomeMetadataBudget <= 10.
  assert.equal(selectAwesomeCandidates(groups, [], 100).length, 6);
  assert.equal(selectAwesomeCandidates(groups, ['seen/repo'], 100).length, 5);
});

test('Trending HTML parser reads repos, descriptions, languages, stars, forks and stars gained', () => {
  const html = `
    <article class="Box-row">
      <h2 class="h3 lh-condensed"><a href="/Thysrael/Horizon">Thysrael / Horizon</a></h2>
      <p class="col-9 color-fg-muted my-1 pr-4">📡 Your own AI-powered news radar &amp; briefings.</p>
      <span itemprop="programmingLanguage">Python</span>
      <a href="/Thysrael/Horizon/stargazers"><svg><path d="M123"/></svg> 20,535</a>
      <a href="/Thysrael/Horizon/forks"><svg><path d="M456"/></svg> 2,796</a>
      <span>1,578 stars today</span>
    </article>
    <article class="Box-row">
      <h2><a href="/google/or-tools">google / or-tools</a></h2>
      <p>Google's Operations Research tools.</p>
      <a href="/google/or-tools/stargazers"><svg><path d="M1"/></svg> 15,755</a>
      <a href="/google/or-tools/forks">2,725</a>
      <span>645 stars this week</span>
    </article>`;
  const repos = parseTrendingRepos(html, 'trending-daily');
  assert.equal(repos.length, 2);
  assert.deepEqual({ name: repos[0].fullName, desc: repos[0].description, lang: repos[0].language, stars: repos[0].stars, forks: repos[0].forks, gained: repos[0].starsGained, rank: repos[0].rank, aiTopic: repos[0].aiTopic },
    { name: 'Thysrael/Horizon', desc: '📡 Your own AI-powered news radar & briefings.', lang: 'Python', stars: 20535, forks: 2796, gained: 1578, rank: 1, aiTopic: false });
  assert.equal(repos[1].fullName, 'google/or-tools');
  assert.equal(repos[1].language, null);
  assert.equal(repos[1].starsGained, 645);
  assert.equal(repos[1].rank, 2);
  assert.deepEqual(parseTrendingRepos('<html><body>layout changed</body></html>', 'trending-daily'), []);
});

test('AI prefilter sends agent/AI-topic repositories forward but rejects unrelated general projects', () => {
  const repo = (fullName, description, topics = []) => ({ fullName, description, topics });
  assert.equal(isLikelyAiRepo(repo('morluto/rea', 'Reverse engineer anything', ['agent-skills', 'mcp'])), true);
  assert.equal(isLikelyAiRepo(repo('Thysrael/Horizon', 'Your own AI-powered news radar')), true);
  assert.equal(isLikelyAiRepo(repo('tensorflow/tensorflow', 'An Open Source Machine Learning Framework for Everyone')), true);
  assert.equal(isLikelyAiRepo(repo('microsoft/markitdown', 'Python tool for converting files and office documents to Markdown', ['autogen', 'langchain', 'openai'])), true);
  assert.equal(isLikelyAiRepo(repo('openclaw/openclaw', 'The AI that really does things')), true);
  assert.equal(isLikelyAiRepo(repo('torvalds/linux', 'Linux kernel source tree', ['linux', 'kernel'])), false);
  assert.equal(isLikelyAiRepo(repo('yt-dlp/yt-dlp', 'A feature-rich command-line audio/video downloader')), false);
  assert.equal(isLikelyAiRepo(repo('react/react', 'The library for web and native user interfaces')), false);
  assert.equal(isLikelyAiRepo(repo('public-apis/public-apis', 'A collective list of free APIs')), false);
});

test('monitor importance preserves model judgment while giving high-adoption repos a visible timeline weight', () => {
  assert.equal(githubImportance(45, 512335), 88);
  assert.equal(githubImportance(45, 344378), 88);
  assert.equal(githubImportance(45, 224498), 84);
  assert.equal(githubImportance(86, 224498), 86);
  assert.equal(githubImportance(60, 80000), 74);
  assert.equal(githubImportance(65, 25000), 68);
  assert.equal(githubImportance(92, 500), 92);
  assert.equal(githubImportance(99, 500000), 96);
});

test('inserted summaries are stripped of contradictory duplicate/skip meta sentences', () => {
  const ecc = 'ECC 是面向编程智能体的优化系统。\n\n它把技能、记忆与安全约束组织成工程实践。该仓库命中了已有词条「ECC」，因此不再重复入库。';
  const hermes = 'Hermes Agent 是可扩展智能体。\n\n它支持工具与记忆。该仓库命中的是已有词条「Hermes Agent」，故按规范名输出并跳过重复入库。';
  assert.equal(sanitizeInsertedSummary(ecc), 'ECC 是面向编程智能体的优化系统。\n\n它把技能、记忆与安全约束组织成工程实践。');
  assert.equal(sanitizeInsertedSummary(hermes), 'Hermes Agent 是可扩展智能体。\n\n它支持工具与记忆。');
  assert.equal(sanitizeInsertedSummary('普通内容。\n\n没有系统说明。'), '普通内容。\n\n没有系统说明。');
});

const repos = [
  { repoId: '1', fullName: 'deepseek-ai/deepseek-harness', description: 'DeepSeek Harness: Everything is a Plugin.', language: 'TypeScript', topics: ['ai-agents', 'dsh-plugin'], stars: 301028, forks: 20000, createdAt: '2026-08-13T11:56:32Z', sourceKeys: ['overall-stars'] },
  { repoId: '2', fullName: 'torvalds/linux', description: 'Linux kernel source tree', language: 'C', topics: ['linux'], stars: 258000, forks: 66800, createdAt: '2011-09-04T22:48:30Z', sourceKeys: ['overall-stars'] },
];
const validPayload = { items: [
  { repoFullName: 'deepseek-ai/deepseek-harness', aiRelated: true, name: 'DeepSeek Harness', category: 'technology', summary: 'DeepSeek Harness 是插件化智能体框架。\n\n它把工具、记忆和策略拆成插件。', importance: 82, attributes: ['Agent Harness', 'TypeScript'], reason: '它是新的官方 Agent 框架。' },
  { repoFullName: 'torvalds/linux', aiRelated: false, name: '', category: 'none', summary: '', importance: 0, attributes: [], reason: '操作系统内核，不是 AI 项目。' },
] };
const config = { apiKey: 'test-key', baseUrl: 'https://models.example/v1/', model: 'test-model' };
const completion = content => new Response(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content: typeof content === 'string' ? content : JSON.stringify(content) } }] }), { status: 200, headers: { 'content-type': 'application/json' } });

test('triage parser validates AI related entries, accepts clean non-AI results and rejects malformed names', () => {
  const parsed = parseGithubTriageItems(JSON.stringify(validPayload));
  assert.equal(parsed.items.length, 2);
  assert.equal(parsed.items[0].name, 'DeepSeek Harness');
  assert.equal(parsed.items[0].category, 'technology');
  assert.equal(parsed.invalidRepoNames.length, 0);
  assert.deepEqual(parsed.items[1], { repoFullName: 'torvalds/linux', aiRelated: false, name: '', category: 'none', summary: '', importance: 0, attributes: [], reason: '操作系统内核,不是 AI 项目。' });
  const normalized = parseGithubTriageItems({ items: [{ ...validPayload.items[0], name: 'Semantic Caching（语义缓存）', attributes: ['#Cache', 'cache', 'LLM'] }] });
  assert.equal(normalized.items[0].name, 'Semantic Caching语义缓存');
  assert.deepEqual(normalized.items[0].attributes, ['Cache', 'LLM']);
  assert.deepEqual(parseGithubTriageItems({ items: [{ ...validPayload.items[0], name: '本体Ontology' }] }).invalidRepoNames, ['deepseek-ai/deepseek-harness']);
  assert.deepEqual(parseGithubTriageItems({ items: [{ ...validPayload.items[0], summary: '太短' }] }).invalidRepoNames, ['deepseek-ai/deepseek-harness']);
  assert.equal(parseGithubTriageItems({ items: 'nope' }), null);
  assert.equal(parseGithubTriageItems('not json'), null);
});

test('triage prompt includes existing names, anti-duplication rules and metadata without leaking secrets', () => {
  const messages = buildGithubTriageMessages({ repos, existingNames: ['OpenClaw', 'Agent Skills智能体技能'], today: '2026-12-27' });
  assert.equal(messages.length, 2);
  assert.match(messages[0].content, /OpenClaw、Agent Skills智能体技能/);
  assert.match(messages[0].content, /不要为了避开重名而创造新词/);
  assert.match(messages[0].content, /禁止出现「命中已有词条」/);
  assert.match(messages[1].content, /deepseek-ai\/deepseek-harness/);
  assert.match(messages[1].content, /"githubCreatedAt":"2026-08-13"/);
  assert.match(messages[1].content, /"stars":301028/);
  assert.doesNotMatch(messages[1].content, /test-key/);
});

test('triage retries when the model returns only invalid rows, then accepts a corrected structured batch', async () => {
  const calls = [];
  const fakeFetch = async (url, init) => {
    const body = JSON.parse(init.body); calls.push(body);
    if (calls.length === 1) return completion({ items: [{ ...validPayload.items[0], name: '中文名字' }, { ...validPayload.items[1], aiRelated: true, category: 'none' }] });
    return completion(validPayload);
  };
  const result = await triageGithubRepos({ repos, existingNames: ['OpenClaw'], config, now: new Date('2026-12-27T15:00:00Z'), fetchImpl: fakeFetch });
  assert.equal(result.ok, true);
  assert.equal(result.items.length, 2);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls.map(call => call.max_tokens), [10000, 14000]);
  assert.equal(calls[0].response_format.type, 'json_schema');
  assert.equal(calls[0].response_format.json_schema.strict, true);
});

test('GitHub monitor endpoints are admin-only', async () => {
  const env = { DB: { prepare() { throw new Error('D1 must not be touched'); } }, KNOWLEDGE_PASSWORD: 'test-admin-secret-at-least-32-characters-long' };
  for (const [method, path] of [['GET', '/api/v1/github-monitor/status'], ['POST', '/api/v1/github-monitor/run']]) {
    const response = await worker.fetch(new Request('https://worker.example' + path, { method, headers: { 'content-type': 'application/json' }, body: method === 'POST' ? '{}' : undefined }), env);
    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), { error: 'unauthorized' });
  }
});
