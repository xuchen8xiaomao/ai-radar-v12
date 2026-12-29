/**
 * Curated AI Awesome directories used as discovery sources, not as leaderboard entities.
 * Stars are the 2026-12-28 GitHub snapshot used for selection; live metadata of linked projects is fetched daily.
 */
export type AwesomeAiSource = {
  key: string;
  repo: string;
  title: string;
  focus: string;
  stars: number;
};

export const AWESOME_AI_SOURCES: AwesomeAiSource[] = [
  { key: 'prompts-chat', repo: 'f/prompts.chat', title: 'Awesome ChatGPT Prompts · prompts.chat', focus: '提示词、AI 工作流与社区产品', stars: 181714 },
  { key: 'llm-apps', repo: 'Shubhamsaboo/awesome-llm-apps', title: 'Awesome LLM Apps', focus: 'Agent、Agent Skills 与 RAG 开源应用', stars: 149764 },
  { key: 'mcp-servers', repo: 'punkpeye/awesome-mcp-servers', title: 'Awesome MCP Servers', focus: 'MCP Servers、客户端与工具', stars: 99681 },
  { key: 'claude-skills', repo: 'ComposioHQ/awesome-claude-skills', title: 'Awesome Claude Skills', focus: 'Claude Skills、资源与工作流工具', stars: 82396 },
  { key: 'claude-code', repo: 'hesreallyhim/awesome-claude-code', title: 'Awesome Claude Code', focus: 'Claude Code 命令、工作流与扩展资源', stars: 60955 },
  { key: 'agentic-skills', repo: 'sickn33/agentic-awesome-skills', title: 'Agentic Awesome Skills', focus: '面向 Claude Code、Codex、Cursor、Gemini CLI 的可复用技能', stars: 55665 },
  { key: 'copilot', repo: 'github/awesome-copilot', title: 'Awesome Copilot', focus: 'GitHub Copilot 的 instructions、agents、skills 与配置', stars: 42512 },
  { key: 'cursor-rules', repo: 'PatrickJS/awesome-cursorrules', title: 'Awesome Cursor Rules', focus: 'Cursor AI 编程规则与配置', stars: 41281 },
  { key: 'ai-research-writing', repo: 'Leey21/awesome-ai-research-writing', title: 'Awesome AI Research Writing', focus: 'AI 辅助研究与学术写作', stars: 36995 },
  { key: 'ai-agents', repo: 'e2b-dev/awesome-ai-agents', title: 'Awesome AI Agents', focus: '自主 AI Agent 项目、工具与框架', stars: 31524 },
];

/**
 * Quality gate for projects discovered inside a directory: being listed is not enough to enter the Knowledge Graph.
 * Low-adoption entries are remembered as skipped and never sent to the model. Curated lists themselves have all
 * been selected with far more stars, so 1,000 is deliberately conservative for individual products/technologies.
 */
export const AWESOME_MIN_STARS = 1000;

const CURRENT_AWESOME = new Set(AWESOME_AI_SOURCES.map(source => source.repo.toLowerCase()));
const RESERVED_GITHUB_OWNERS = new Set([
  'raw', 'www', 'login', 'signup', 'logout', 'join', 'settings', 'notifications', 'search', 'explore',
  'topics', 'collections', 'events', 'sponsors', 'features', 'enterprise', 'security', 'customer-stories',
  'solutions', 'resources', 'team', 'open-source', 'changelog', 'users', 'organizations', 'orgs', 'marketplace',
  'apps', 'new', 'pricing', 'about', 'site', 'contact', 'readme', 'trending', 'issues', 'pulls', 'codespaces',
  'account', 'billing', 'dashboard', 'wiki', 'followers', 'following', 'stars', 'watching', 'user-attachments', 'all-contributors',
]);

export type AwesomeGithubLink = { fullName: string; rank: number };

/**
 * Extract external GitHub repository links from a curated README. Only the first two path segments matter, so
 * /owner/repo/issues or /owner/repo/tree/main all normalise to owner/repo. Self links, other Awesome directories
 * and GitHub's own navigation/marketing paths are excluded; order is the curation order in the README.
 */
export function parseAwesomeGithubLinks(markdown: string, selfRepo: string): AwesomeGithubLink[] {
  const result: AwesomeGithubLink[] = [];
  const seen = new Set<string>();
  const self = selfRepo.toLowerCase();
  for (const match of markdown.matchAll(/https?:\/\/(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/gi)) {
    const owner = match[1];
    const repo = match[2].replace(/\.git$/i, '').replace(/[.,;:!?]+$/g, '');
    const fullName = `${owner}/${repo}`;
    const key = fullName.toLowerCase();
    const ownerKey = owner.toLowerCase();
    const repoKey = repo.toLowerCase();
    if (!owner || !repo || seen.has(key)) continue;
    if (RESERVED_GITHUB_OWNERS.has(ownerKey)) continue;
    if (key === self || CURRENT_AWESOME.has(key)) continue;
    if (!/^[A-Za-z0-9_.-]+$/.test(ownerKey) || !/^[A-Za-z0-9_.-]+$/.test(repoKey)) continue;
    // Other awesome-* repositories linked by a list are sibling catalogs, not product/technology discoveries.
    if (/awesome|awsome/.test(repoKey)) continue;
    seen.add(key);
    result.push({ fullName, rank: result.length + 1 });
  }
  return result;
}

export type AwesomeLinkGroup = { key: string; repo: string; links: AwesomeGithubLink[] };

export type AwesomeCandidate = {
  sourceKey: string;
  sourceRepo: string;
  fullName: string;
  linkRank: number;
};

/**
 * Pick at most `limit` not-yet-seen linked repositories per daily run. Round-robin across the ten directories
 * prevents one huge README (awesome-mcp-servers) from consuming the whole metadata/API allowance every day.
 */
export function selectAwesomeCandidates(groups: AwesomeLinkGroup[], alreadySeen: Iterable<string>, limit: number): AwesomeCandidate[] {
  const max = Math.max(0, Math.trunc(limit));
  if (!max) return [];
  const taken = new Set<string>();
  for (const name of alreadySeen) {
    if (typeof name === 'string' && name) taken.add(name.toLowerCase());
  }
  for (const source of AWESOME_AI_SOURCES) taken.add(source.repo.toLowerCase());
  const cursors = groups.map(() => 0);
  const selected: AwesomeCandidate[] = [];
  while (selected.length < max) {
    let progressed = false;
    for (let i = 0; i < groups.length && selected.length < max; i++) {
      const group = groups[i];
      while (cursors[i] < group.links.length && taken.has(group.links[cursors[i]].fullName.toLowerCase())) cursors[i]++;
      if (cursors[i] >= group.links.length) continue;
      const link = group.links[cursors[i]++];
      const key = link.fullName.toLowerCase();
      if (taken.has(key)) continue;
      taken.add(key);
      selected.push({ sourceKey: `awesome:${group.key}`, sourceRepo: group.repo, fullName: link.fullName, linkRank: link.rank });
      progressed = true;
    }
    if (!progressed) break;
  }
  return selected;
}
