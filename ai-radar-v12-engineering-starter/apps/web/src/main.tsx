import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { AcademyDestination } from './academy/academy-content';
import './mono.css';
import './feature-return.css';
import { KnowledgeDeposit, depositLocationFromParams } from './knowledge-deposit';
import type { DepositPanel } from './knowledge-deposit';
import type { ResearchKind } from './research';
import { KnowledgePanel } from './knowledge-panel';
import { TimelinePanel } from './opening';
import { Signal,Theme,Mark } from './visuals';

// 首屏（沙丘AI学院）独立分包、按需加载；其它四个资讯页面不下载 Three.js 场景代码。
const DuneAcademyLanding = lazy(() => import('./academy/DuneAcademyLanding'));

type Article = {
  id: string;
  title: string;
  summary: string | null;
  url: string;
  source_id: string;
  language: string | null;
  published_at: string;
};

type Feed = { status: 'loading' | 'error' } | { status: 'ready'; articles: Article[] };

type Source = {
  id: string;
  name: string;
  enabled: number;
  verification_note: string | null;
  last_checked_at: string | null;
  last_status: 'success' | 'failure' | null;
  last_article_count: number | null;
  last_error_code: string | null;
  last_success_at: string | null;
};

const checkErrors: Record<string, string> = {
  empty_feed: '没有有效文章', invalid_feed: '订阅格式不可解析', fetch_failed: '请求失败',
};

const sourceNames = new Map([
  ['openai-news', 'OpenAI News'],
  ['deepmind-blog', 'Google DeepMind'],
  ['huggingface-blog', 'Hugging Face Blog'],
]);
const sourceName = (id: string) =>
  sourceNames.get(id) ?? (/^arxiv-cs-[a-z]{2}$/.test(id) ? `arXiv cs.${id.slice(-2).toUpperCase()}` : id);
const dateFormat = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' });

const panelPaths = {
  academy: '/#radar-academy',
  timeline: '/#radar-timeline',
  overview: '/#radar-report',
  deposit: '/#radar-deposit?panel=study&kind=product',
  knowledge: '/#radar-knowledge',
};
type RadarView = keyof typeof panelPaths;
type AppRoute = { view: RadarView; panel: DepositPanel; kind: ResearchKind };

function currentRoute(): AppRoute {
  const { pathname, hash } = window.location;
  // 默认首屏为独立的“沙丘AI学院”场景；原时间线仍可通过顶部导航或旧的 #intro / #radar-timeline 进入。
  if (hash === '#radar-academy' || hash === '#academy' || (pathname === '/' && !hash)) return { view: 'academy', panel: 'study', kind: 'product' };
  if (hash === '#radar-timeline') return { view: 'timeline', panel: 'study', kind: 'product' };
  if (hash === '#radar-report') return { view: 'overview', panel: 'study', kind: 'product' };
  if (hash === '#radar-knowledge') return { view: 'knowledge', panel: 'study', kind: 'product' };
  if (hash === '#radar-deposit' || hash.startsWith('#radar-deposit?')) {
    const location = depositLocationFromParams(new URLSearchParams(hash.split('?')[1] ?? ''));
    return { view: 'deposit', panel: location.panel, kind: location.kind };
  }
  // 旧入口 #intro 仍指向时间线；根路径无 hash 的默认首屏已在上面交给 academy。
  if (hash === '#intro') return { view: 'timeline', panel: 'study', kind: 'product' };
  return { view: 'overview', panel: 'study', kind: 'product' };
}

function isArticle(value: unknown): value is Article {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  if (typeof row.id !== 'string' || typeof row.title !== 'string' ||
      typeof row.source_id !== 'string' || typeof row.url !== 'string' ||
      (row.summary !== null && typeof row.summary !== 'string') ||
      (row.language !== null && typeof row.language !== 'string') ||
      typeof row.published_at !== 'string' || !Number.isFinite(Date.parse(row.published_at))) return false;
  try {
    const url = new URL(row.url);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function ArticleCard({ article, source }: { article: Article; source: string }) {
  return <article className="article-card">
    <div className="article-main">
      <h3 className="article-heading"><a className="article-title" href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
      {article.summary && article.summary!==article.title && <p className="article-summary">{article.summary}</p>}
      <div className="article-meta">
        <span>{source}</span>
        {article.language && <span>{article.language === 'zh' ? '中文' : article.language.toUpperCase()}</span>}
        <time dateTime={article.published_at}>{dateFormat.format(new Date(article.published_at))}</time>
      </div>
    </div>
  </article>;
}

function App() {
  const [route, setRoute] = useState<AppRoute>(currentRoute);
  const activeView = route.view;
  const sourceFilter = useRef<HTMLDetailsElement>(null);
  const [feed, setFeed] = useState<Feed>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [sources, setSources] = useState<{status: 'loading' | 'error'} | {status: 'ready'; items: Source[]}>({ status: 'loading' });
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('all');

  useEffect(() => {
    const syncLocation = () => setRoute(currentRoute());
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  useEffect(() => {
    const closeSourceFilter = (event: PointerEvent) => {
      const filter = sourceFilter.current;
      if (filter?.open && event.target instanceof Node && !filter.contains(event.target)) filter.open = false;
    };
    document.addEventListener('pointerdown', closeSourceFilter);
    return () => document.removeEventListener('pointerdown', closeSourceFilter);
  }, []);

  function openView(next: RadarView) {
    if (next === 'deposit') { openDeposit(route.panel, route.kind); return; }
    if (next === activeView && window.location.pathname + window.location.hash === panelPaths[next]) return;
    window.history.pushState(null, '', panelPaths[next]);
    setRoute(current => ({ view: next, panel: current.panel, kind: current.kind }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openDeposit(panel: DepositPanel, kind: ResearchKind = route.kind) {
    const target = panel === 'archive' ? '/#radar-deposit?panel=archive' : `/#radar-deposit?panel=study&kind=${kind}`;
    if (activeView === 'deposit' && route.panel === panel && (panel === 'archive' || route.kind === kind) && window.location.pathname + window.location.hash === target) return;
    window.history.pushState(null, '', target);
    setRoute({ view: 'deposit', panel, kind });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  useEffect(() => {
    // 首屏只加载独立场景；进入任一资讯页面时才请求文章接口。
    if (activeView === 'academy') return;
    const controller = new AbortController();
    async function load() {
      try {
        const params = new URLSearchParams({ limit: '50' });
        for (const id of selectedSources) params.append('source_id', id);
        const response = await fetch('/api/v1/articles' + (params.size ? '?' + params : ''), { signal: controller.signal });
        if (!response.ok) throw new Error('Article request failed');
        const payload = await response.json();
        if (!Array.isArray(payload?.items) || !payload.items.every(isArticle)) throw new Error('Invalid article response');
        if (!controller.signal.aborted) {
          setFeed({ status: 'ready', articles: payload.items });
          setLastUpdated(new Date());
        }
      } catch {
        if (!controller.signal.aborted) setFeed({ status: 'error' });
      }
    }
    void load();
    return () => controller.abort();
  }, [activeView, attempt, selectedSources]);

  useEffect(() => {
    if (activeView === 'academy') return;
    const refreshTimer = window.setInterval(() => setAttempt(value => value + 1), 5 * 60 * 1000);
    return () => window.clearInterval(refreshTimer);
  }, [activeView]);

  useEffect(() => {
    if (activeView === 'academy') return;
    const controller = new AbortController();
    async function loadSources() {
      try {
        const response = await fetch('/api/v1/sources', { signal: controller.signal });
        if (!response.ok) throw new Error('Source request failed');
        const payload = await response.json();
        if (!Array.isArray(payload?.items)) throw new Error('Invalid source response');
        if (!controller.signal.aborted) setSources({ status: 'ready', items: payload.items });
      } catch {
        if (!controller.signal.aborted) setSources(current =>
          current.status === 'ready' ? current : { status: 'error' });
      }
    }
    void loadSources();
    return () => controller.abort();
  }, [activeView, attempt]);

  const sourceRows = sources.status === 'ready' ? sources.items : [];
  const names = new Map(sourceRows.map(source => [source.id, source.name]));
  const label = (id: string) => names.get(id) ?? sourceName(id);
  const availableSources = sourceRows.filter(source => source.enabled || !source.verification_note || selectedSources.includes(source.id));
  const changeSources = (ids: string[]) => {
    setFeed({ status: 'loading' });
    setSelectedSources(ids);
  };
  const articles = feed.status === 'ready' ? feed.articles : [];
  const keyword = query.trim().toLowerCase();
  const filtered = articles.filter(article =>
    (language === 'all' || article.language === language) &&
    `${article.title} ${article.summary ?? ''} ${label(article.source_id)}`.toLowerCase().includes(keyword)
  );
  const reset = () => { setQuery(''); setLanguage('all'); if (selectedSources.length) changeSources([]); };

  const sourceCounts = new Map<string, number>();
  for (const article of articles) {
    sourceCounts.set(article.source_id, (sourceCounts.get(article.source_id) ?? 0) + 1);
  }
  const rankedSources = [...sourceCounts].sort((a, b) => b[1] - a[1]);

  if (activeView === 'academy') {
    return <Suspense fallback={
      <div className="dune-academy">
        <div className="academy-boot"><span className="loader-orb" aria-hidden="true" /><p>正在进入沙丘AI学院…</p></div>
      </div>
    }>
      <DuneAcademyLanding onNavigate={(destination: AcademyDestination, options?: { kind?: 'product' | 'technology' }) => {
        // 产品研究 / 技术研究 hotspot → 知识沉淀 with the matching research kind preselected.
        if (destination === 'deposit') { openDeposit('study', options?.kind ?? route.kind); return; }
        openView(destination);
      }} />
    </Suspense>;
  }

  return <div>
    <div className="app-shell radar-report">
    <aside className="sidebar">
      <a className="brand" href={panelPaths.academy} aria-label="返回沙丘AI学院首屏" onClick={event => { event.preventDefault(); openView('academy'); }}><Mark/><div><strong>AI RADAR</strong></div></a>
      <nav className="main-nav" aria-label="资讯视图">
        <button type="button" className={activeView === 'timeline' ? 'nav-item active' : 'nav-item'} aria-pressed={activeView === 'timeline'} onClick={() => openView('timeline')}>时间线</button>
        <button type="button" className={activeView === 'overview' ? 'nav-item active' : 'nav-item'} aria-pressed={activeView === 'overview'} onClick={() => openView('overview')}>情报总览</button>
        <button type="button" className={activeView === 'deposit' ? 'nav-item active' : 'nav-item'} aria-pressed={activeView === 'deposit'} onClick={() => openView('deposit')}>知识沉淀</button>
        <button type="button" className={activeView === 'knowledge' ? 'nav-item active' : 'nav-item'} aria-pressed={activeView === 'knowledge'} onClick={() => openView('knowledge')}>知识图谱</button>
      </nav>
      {/* Always present on all four feature pages, including every deposit sub-panel. */}
      <div className="feature-header-actions">
        <Theme/>
        <button type="button" className="scene-return" onClick={() => openView('academy')} title="回到沙丘AI学院室内模型场景">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 3 7.8 12 12.6l9-4.8L12 3Z"/><path d="m3 12 9 4.8 9-4.8M3 16.2l9 4.8 9-4.8"/></svg>
          <span>返回模型场景</span>
        </button>
      </div>
    </aside>

    <main className="main-area">
      {activeView === 'timeline' ? <TimelinePanel onOpenKnowledge={() => openView('knowledge')}/> : activeView === 'deposit' ? <KnowledgeDeposit panel={route.panel} studyKind={route.kind} onNavigate={openDeposit}/> : activeView === 'knowledge' ? <KnowledgePanel/> :
      <div className="page-content live-page">
        <header className="page-heading">
          <Signal/>
          <div className="hero-text"><div className="kicker"><i/> RADAR REPORT</div>
          <h1 id="radar-report-title" tabIndex={-1}>AI 行业情报</h1>
          <p>{feed.status==='ready'?<><b>{articles.length}</b> 篇资讯　 /　 <b>{rankedSources.length}</b> 个来源</>:'情报总览'}</p></div>
        </header>
        <div className="radar-report-grid">
        <section className="panel feed-panel" aria-labelledby="feed-heading" aria-busy={feed.status === 'loading'}>
          <div className="panel-heading"><div><h2 id="feed-heading">最新行业资讯</h2><p></p></div><button type="button" className="secondary-button" onClick={() => setAttempt(value => value + 1)} disabled={feed.status === 'loading'}>↻　刷新</button></div>
          <div className="filter-area live-filters">
            <label className="search-box"><span aria-hidden="true"><svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" fill="none"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg></span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜索标题、摘要或来源" aria-label="搜索资讯"/></label>
            <select value={language} onChange={event => setLanguage(event.target.value)} aria-label="语言筛选">
              <option value="all">全部语言</option><option value="zh">中文资讯</option><option value="en">英文资讯</option>
            </select>
            <details ref={sourceFilter} className="source-filter">
              <summary>{selectedSources.length ? `已选 ${selectedSources.length} 个来源` : '全部来源'}</summary>
              <div className="source-filter-menu">
                <fieldset>
                  <legend>选择文章来源</legend>
                  {sources.status === 'loading' && <span role="status">正在加载来源…</span>}
                  {sources.status === 'error' && <span role="status">来源暂不可用</span>}
                  {sources.status === 'ready' && availableSources.length === 0 && <span>暂无可选来源</span>}
                  {availableSources.map(source => <label key={source.id}>
                    <input type="checkbox" checked={selectedSources.includes(source.id)}
                      onChange={() => changeSources(selectedSources.includes(source.id)
                        ? selectedSources.filter(id => id !== source.id) : [...selectedSources, source.id])}/>
                    {source.name}
                  </label>)}
                  <button type="button" className="secondary-button" disabled={!selectedSources.length}
                    onClick={() => changeSources([])}>清空选择</button>
                </fieldset>
              </div>
            </details>
          </div>
          {feed.status === 'loading' && <div className="empty-state" role="status">正在加载资讯…</div>}
          {feed.status === 'error' && <div className="empty-state"><strong role="alert">暂时无法读取资讯</strong><button className="secondary-button" onClick={() => { setFeed({ status: 'loading' }); setAttempt(value => value + 1); }}>重试</button></div>}
          {feed.status === 'ready' && (articles.length === 0 && selectedSources.length === 0
            ? <div className="empty-state" role="status"><strong>暂时还没有新资讯</strong><span>采集任务写入数据库并通过基础校验后，文章会自动显示在这里。</span></div>
            : <>
              <div className="feed-toolbar"><span role="status">符合条件 <strong>{filtered.length}</strong> 条资讯</span><div><span>{lastUpdated ? '更新于 ' + dateFormat.format(lastUpdated) : '等待首次更新'}</span><span className="sort-label">每 5 分钟自动刷新</span></div></div>
              {filtered.length ? filtered.map(article => <ArticleCard key={article.id} article={article} source={label(article.source_id)}/>)
                : <div className="empty-state"><strong>没有匹配的资讯</strong><button className="secondary-button" onClick={reset}>查看全部资讯</button></div>}
            </>)}
        </section>
        {rankedSources.length > 0 && <aside className="radar-sources" aria-labelledby="radar-sources-title">
          <h2 id="radar-sources-title">来源分布</h2>
          <p>当前资讯流 · 共 {articles.length} 篇</p>
          <ul>{rankedSources.map(([id, count]) => <li key={id}>
            <span>{label(id)}</span><strong>{count} 篇</strong>
            <div className="radar-source-track" aria-hidden="true"><span style={{ width: `${count / articles.length * 100}%` }}/></div>
          </li>)}</ul>
        </aside>}
        </div>
        <details className="panel source-health">
          <summary>来源健康</summary>
          {sources.status === 'loading' && <p role="status">正在加载来源…</p>}
          {sources.status === 'error' && <p role="status">暂时无法读取来源健康</p>}
          {sources.status === 'ready' && (sources.items.length ? <ul>
            {sources.items.map(source => <li key={source.id}>
              <strong>{source.name}</strong>
              <span>{source.enabled
                ? source.last_status === 'success' ? '采集成功'
                  : source.last_status === 'failure' ? '采集失败' : '等待首次采集'
                : '已停用'}</span>
              {source.verification_note && <span>{source.verification_note}</span>}
              {source.last_checked_at && <span>最近检查 {dateFormat.format(new Date(source.last_checked_at))}</span>}
              {source.last_article_count !== null && <span>采集 {source.last_article_count} 篇</span>}
              {source.last_error_code && <span>{checkErrors[source.last_error_code] ?? '采集失败'}</span>}
              <span>最近成功 {source.last_success_at ? dateFormat.format(new Date(source.last_success_at)) : '暂无记录'}</span>
              {source.last_checked_at && <a href={`/api/v1/source-checks?source_id=${encodeURIComponent(source.id)}`}>采集历史</a>}
            </li>)}
          </ul> : <p>暂无来源记录</p>)}
        </details>
      </div>}
    </main>
  </div></div>;
}

createRoot(document.getElementById('root')!).render(<App/>);
