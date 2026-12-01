import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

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
      <p className="article-summary">{article.summary || '原始信息源未提供摘要。'}</p>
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
  const [feed, setFeed] = useState<Feed>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('all');
  const [onlySaved, setOnlySaved] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/v1/articles', { signal: controller.signal });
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
    const refreshTimer = window.setInterval(() => setAttempt(value => value + 1), 5 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(refreshTimer);
    };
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

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark" aria-hidden="true">✦</div><div><strong>AI RADAR</strong><small>V1.2 PREVIEW</small></div></div>
      <nav className="main-nav" aria-label="资讯视图">
        <button type="button" className={onlySaved ? 'nav-item' : 'nav-item active'} aria-pressed={!onlySaved} onClick={() => setOnlySaved(false)}>情报总览</button>
        <button type="button" className={onlySaved ? 'nav-item active' : 'nav-item'} aria-pressed={onlySaved} onClick={() => setOnlySaved(true)}>收藏</button>
      </nav>
    </aside>

    <main className="main-area">
      <div className="page-content live-page">
        <header className="page-heading">
          <div><h1>AI 行业情报总览</h1><p>资讯通过基础质量校验后自动展示；重大事件与专题研究仍由人工精选。</p></div>
        </header>
        <section className="panel feed-panel" aria-labelledby="feed-heading" aria-busy={feed.status === 'loading'}>
          <div className="panel-heading"><div><h2 id="feed-heading">{onlySaved ? '已收藏资讯' : '最新行业资讯'}</h2><p>自动采集 · 基础质量校验 · 来源原始摘要（AI 深度解读后续接入）</p></div><button type="button" className="secondary-button" onClick={() => setAttempt(value => value + 1)} disabled={feed.status === 'loading'}>立即刷新</button></div>
          <div className="filter-area live-filters">
            <label className="search-box"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜索标题、摘要或来源" aria-label="搜索资讯"/></label>
            <select value={language} onChange={event => setLanguage(event.target.value)} aria-label="语言筛选">
              <option value="all">全部语言</option><option value="zh">中文资讯</option><option value="en">英文资讯</option>
            </select>
          </div>
          {feed.status === 'loading' && <div className="empty-state" role="status">正在加载资讯…</div>}
          {feed.status === 'error' && <div className="empty-state"><strong role="alert">暂时无法读取资讯</strong><button className="secondary-button" onClick={() => { setFeed({ status: 'loading' }); setAttempt(value => value + 1); }}>重试</button></div>}
          {feed.status === 'ready' && (articles.length === 0
            ? <div className="empty-state" role="status"><strong>暂时还没有新资讯</strong><span>采集任务写入数据库并通过基础校验后，文章会自动显示在这里。</span></div>
            : <>
              <div className="feed-toolbar"><span role="status">符合条件 <strong>{filtered.length}</strong> 条资讯</span><div><span>{lastUpdated ? '更新于 ' + dateFormat.format(lastUpdated) : '等待首次更新'}</span><span className="sort-label">每 5 分钟自动刷新</span></div></div>
              {filtered.length ? filtered.map(article => <ArticleCard key={article.id} article={article} saved={saved.has(article.id)} onSave={() => toggleSaved(article.id)}/>)
                : <div className="empty-state"><strong>{onlySaved && saved.size === 0 ? '暂无收藏' : '没有匹配的资讯'}</strong><button className="secondary-button" onClick={reset}>查看全部资讯</button></div>}
            </>)}
        </section>
      </div>
    </main>
  </div>;
}

createRoot(document.getElementById('root')!).render(<App/>);
