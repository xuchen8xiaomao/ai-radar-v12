import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import './style.css';
import './radar.css';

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

const sourceNames = new Map([
  ['openai-news', 'OpenAI News'],
  ['deepmind-blog', 'Google DeepMind'],
  ['huggingface-blog', 'Hugging Face Blog'],
]);
const sourceName = (id: string) =>
  sourceNames.get(id) ?? (/^arxiv-cs-[a-z]{2}$/.test(id) ? `arXiv cs.${id.slice(-2).toUpperCase()}` : id);
const dateFormat = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' });
const reportHash = '#radar-report';

function RadarOpening({ lead, onOpen }: { lead: Article | undefined; onOpen: () => void }) {
  return <main className="radar-opening">
    <header className="radar-wordmark">AI RADAR</header>
    <div className="radar-intro">
      <h1>Follow the signals<br/>that matter.</h1>
      <button type="button" className="radar-open" onClick={onOpen}>View Radar Report</button>
    </div>
    <div className="radar-device" aria-hidden="true">
      <div className="radar-display">
        <div className="radar-display-top"><span>AI RADAR</span><span>RADAR REPORT</span></div>
        <div className="radar-display-body">
          <div>{lead && <span>{sourceName(lead.source_id)}</span>}<p>{lead?.title ?? 'Radar Report'}</p></div>
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="42" opacity=".36"/><circle cx="50" cy="50" r="29" opacity=".32"/>
            <circle cx="50" cy="50" r="16" opacity=".28"/><path d="M50 50 79 22" opacity=".85"/>
            <circle cx="67" cy="34" r="3" fill="currentColor"/>
          </svg>
        </div>
      </div>
    </div>
  </main>;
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

function ArticleCard({ article, saved, onSave }: { article: Article; saved: boolean; onSave: () => void }) {
  return <article className="article-card">
    <div className="article-main">
      <h3 className="article-heading"><a className="article-title" href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a></h3>
      {article.summary && <p className="article-summary">{article.summary}</p>}
      <div className="article-meta">
        <span>{sourceName(article.source_id)}</span>
        {article.language && <span>{article.language === 'zh' ? '中文' : article.language.toUpperCase()}</span>}
        <time dateTime={article.published_at}>{dateFormat.format(new Date(article.published_at))}</time>
      </div>
    </div>
    <button type="button" className={saved ? 'save-button saved' : 'save-button'} aria-label={`收藏 ${article.title}`} aria-pressed={saved} onClick={onSave}>{saved ? '★' : '☆'}</button>
  </article>;
}

function App() {
  const [reportOpen, setReportOpen] = useState(() => window.location.hash === reportHash);
  const navigationLocked = useRef(false);
  const view = useRef<HTMLDivElement>(null);
  const [feed, setFeed] = useState<Feed>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('all');
  const [onlySaved, setOnlySaved] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const syncLocation = () => setReportOpen(window.location.hash === reportHash);
    window.addEventListener('hashchange', syncLocation);
    return () => window.removeEventListener('hashchange', syncLocation);
  }, []);

  async function navigate(showReport: boolean) {
    if (navigationLocked.current || showReport === reportOpen) return;
    navigationLocked.current = true;
    const update = () => {
      const url = new URL(window.location.href);
      url.hash = showReport ? reportHash : '';
      window.history.pushState(null, '', url);
      flushSync(() => setReportOpen(showReport));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    try {
      if (typeof document.startViewTransition === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        await document.startViewTransition(update).finished;
      } else {
        update();
      }
    } finally {
      navigationLocked.current = false;
      view.current?.querySelector<HTMLElement>(showReport ? '#radar-report-title' : '.radar-open')?.focus({ preventScroll: true });
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/v1/articles', { signal: controller.signal });
        if (!response.ok) throw new Error('Article request failed');
        const payload = await response.json();
        if (!Array.isArray(payload?.items) || !payload.items.every(isArticle)) throw new Error('Invalid article response');
        if (!controller.signal.aborted) setFeed({ status: 'ready', articles: payload.items });
      } catch {
        if (!controller.signal.aborted) setFeed({ status: 'error' });
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);

  const articles = feed.status === 'ready' ? feed.articles : [];
  const keyword = query.trim().toLowerCase();
  const filtered = articles.filter(article =>
    (language === 'all' || article.language === language) &&
    (!onlySaved || saved.has(article.id)) &&
    `${article.title} ${article.summary ?? ''} ${sourceName(article.source_id)}`.toLowerCase().includes(keyword)
  );
  const reset = () => { setQuery(''); setLanguage('all'); setOnlySaved(false); };
  const toggleSaved = (id: string) => setSaved(current => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });

  const sourceCounts = new Map<string, number>();
  for (const article of articles) {
    sourceCounts.set(article.source_id, (sourceCounts.get(article.source_id) ?? 0) + 1);
  }
  const sources = [...sourceCounts].sort((a, b) => b[1] - a[1]);

  return <div ref={view}>
    {!reportOpen ? <RadarOpening lead={articles[0]} onOpen={() => void navigate(true)}/> : <div className="app-shell radar-report" onKeyDown={event => { if (event.key === 'Escape') void navigate(false); }}>
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark" aria-hidden="true">✦</div><div><strong>AI RADAR</strong><small>V1.2 PREVIEW</small></div></div>
      <nav className="main-nav" aria-label="资讯视图">
        <button type="button" className={onlySaved ? 'nav-item' : 'nav-item active'} aria-pressed={!onlySaved} onClick={() => setOnlySaved(false)}>情报总览</button>
        <button type="button" className={onlySaved ? 'nav-item active' : 'nav-item'} aria-pressed={onlySaved} onClick={() => setOnlySaved(true)}>收藏</button>
        <button type="button" className="nav-item radar-back" onClick={() => void navigate(false)}>← 返回首屏</button>
      </nav>
    </aside>

    <main className="main-area">
      <div className="page-content live-page">
        <header className="page-heading">
          <div><h1 id="radar-report-title" tabIndex={-1}>Radar Report</h1><p>浏览已审核的资讯，点击标题阅读原文。</p></div>
        </header>
        <div className="radar-report-grid">
        <section className="panel feed-panel" aria-labelledby="feed-heading" aria-busy={feed.status === 'loading'}>
          <div className="panel-heading"><div><h2 id="feed-heading">{onlySaved ? '已收藏资讯' : '最新行业资讯'}</h2><p>按发布时间排序</p></div></div>
          <div className="filter-area live-filters">
            <label className="search-box"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜索标题、摘要或来源" aria-label="搜索资讯"/></label>
            <select value={language} onChange={event => setLanguage(event.target.value)} aria-label="语言筛选">
              <option value="all">全部语言</option><option value="zh">中文资讯</option><option value="en">英文资讯</option>
            </select>
          </div>
          {feed.status === 'loading' && <div className="empty-state" role="status">正在加载资讯…</div>}
          {feed.status === 'error' && <div className="empty-state"><strong role="alert">暂时无法读取资讯</strong><button className="secondary-button" onClick={() => { setFeed({ status: 'loading' }); setAttempt(value => value + 1); }}>重试</button></div>}
          {feed.status === 'ready' && (articles.length === 0
            ? <div className="empty-state" role="status">暂无已发布资讯</div>
            : <>
              <div className="feed-toolbar"><span role="status">符合条件 <strong>{filtered.length}</strong> 条资讯</span></div>
              {filtered.length ? filtered.map(article => <ArticleCard key={article.id} article={article} saved={saved.has(article.id)} onSave={() => toggleSaved(article.id)}/>)
                : <div className="empty-state"><strong>{onlySaved && saved.size === 0 ? '暂无收藏' : '没有匹配的资讯'}</strong><button className="secondary-button" onClick={reset}>查看全部资讯</button></div>}
            </>)}
        </section>
        {sources.length > 0 && <aside className="radar-sources" aria-labelledby="radar-sources-title">
          <h2 id="radar-sources-title">来源分布</h2>
          <p>当前资讯流 · 共 {articles.length} 篇</p>
          <ul>{sources.map(([id, count]) => <li key={id}>
            <span>{sourceName(id)}</span><strong>{count} 篇</strong>
            <div className="radar-source-track" aria-hidden="true"><span style={{ width: `${count / articles.length * 100}%` }}/></div>
          </li>)}</ul>
        </aside>}
        </div>
      </div>
    </main>
  </div>}</div>;
}

createRoot(document.getElementById('root')!).render(<App/>);
