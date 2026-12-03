import { useEffect, useState } from 'react';
import './daily-keywords.css';

type Post = { id: string; title: string; source_id: string; url: string; published_at: string; day: string };
type Result = { keyword: string; posts: Post[] };
const ignored = new Set('with from about says more after this that their what when how the for and its you why new into over'.split(' '));
const calendarDate = (date: Date) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(date);
const dateKey = (year: number, month: number) => `${year}-${String(month).padStart(2, '0')}`;

function recommend(posts: Post[]): Result {
  const terms = new Map<string, { keyword: string; posts: Post[] }>();
  for (const post of posts) {
    const seen = new Set<string>();
    for (const raw of post.title.match(/[\p{Script=Han}]+|[a-z][a-z0-9.-]{2,}/giu) ?? []) {
      const words = /^[\p{Script=Han}]+$/u.test(raw)
        ? [2, 3, 4].flatMap(size => Array.from({ length: Math.max(0, raw.length - size + 1) }, (_, index) => raw.slice(index, index + size)))
        : [raw.replace(/[.-]+$/, '')];
      for (const keyword of words) {
        const key = keyword.toLowerCase();
        if (key.length < 2 || ignored.has(key) || seen.has(key)) continue;
        seen.add(key);
        if (!terms.has(key)) terms.set(key, { keyword, posts: [] });
        terms.get(key)!.posts.push(post);
      }
    }
  }
  const sources = (result: Result) => new Set(result.posts.map(post => post.source_id)).size;
  const ranked = [...terms.values()].filter(result => sources(result) > 1).sort((a, b) =>
    sources(b) - sources(a) || b.posts.length - a.posts.length ||
    b.keyword.length - a.keyword.length || a.keyword.localeCompare(b.keyword));
  const latest = [...posts].sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))[0];
  return ranked[0] ?? { keyword: latest.title, posts: [latest] };
}

const storageKey = 'ai-radar-daily-keyword-overrides-v1';
function readOverrides(): Record<string, string> {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

export function DailyKeywords() {
  const [month, setMonth] = useState(() => calendarDate(new Date()).slice(0, 7));
  const [calendar, setCalendar] = useState<Record<string, Result>>({});
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [selected, setSelected] = useState('');
  const [overrides, setOverrides] = useState(readOverrides);
  const [edit, setEdit] = useState<{ day: string; value: string } | null>(null);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const byDay = new Map<string, Post[]>();
        let after = '';
        do {
          const query = new URLSearchParams({ collected_month: month });
          if (after) query.set('after', after);
          const response = await fetch('/api/v1/articles?' + query, { signal: controller.signal });
          if (!response.ok) throw Error('Calendar unavailable');
          const payload = await response.json();
          if (!Array.isArray(payload.items) || !('next' in payload) ||
              (payload.next !== null && (typeof payload.next !== 'string' || payload.next <= after))) throw Error('Invalid calendar response');
          for (const post of payload.items as Post[]) {
            if (!/^https?:\/\//i.test(post.url) || !post.day?.startsWith(month + '-')) continue;
            if (!byDay.has(post.day)) byDay.set(post.day, []);
            byDay.get(post.day)!.push(post);
          }
          after = payload.next ?? '';
        } while (after);
        if (controller.signal.aborted) return;
        setCalendar(Object.fromEntries([...byDay].map(([day, posts]) => [day, recommend(posts)])));
        setState('ready');
      } catch {
        if (!controller.signal.aborted) setState('error');
      }
    }
    void load();
    return () => controller.abort();
  }, [month, attempt]);

  const [year, monthNumber] = month.split('-').map(Number);
  const days = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const offset = (new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay() + 6) % 7;
  const moveMonth = (delta: number) => {
    const date = new Date(Date.UTC(year, monthNumber - 1 + delta, 1));
    setMonth(dateKey(date.getUTCFullYear(), date.getUTCMonth() + 1));
    setState('loading'); setCalendar({}); setSelected(''); setEdit(null);
  };
  const keyword = (day: string) => overrides[day] ?? calendar[day]?.keyword ?? '';
  const begin = (day: string) => { setSelected(day); setStorageError(false); setEdit({ day, value: keyword(day) }); };

  return <section className="daily-keywords page-content">
    <h1>每日关键词</h1><p>北京时间 · 按首次采集日归档已发布报道。多来源覆盖优先，手动修改保存在当前浏览器。</p>
    <div className="daily-nav">
      <button type="button" onClick={() => moveMonth(-1)}>‹ 上月</button><strong>{year} 年 {monthNumber} 月</strong><button type="button" onClick={() => moveMonth(1)}>下月 ›</button>
    </div>
    {state === 'loading' && <p role="status">正在读取当月报道…</p>}
    {state === 'error' && <p role="alert">暂时无法读取当月报道。 <button type="button" onClick={() => { setState('loading'); setAttempt(value => value + 1); }}>重试</button></p>}
    <div className="daily-grid">
      {['一','二','三','四','五','六','日'].map(day => <span className="daily-weekday" key={day}>{day}</span>)}
      {Array.from({ length: offset }, (_, i) => <span key={i} aria-hidden="true"/>)}
      {Array.from({ length: days }, (_, i) => {
        const day = month + '-' + String(i + 1).padStart(2, '0');
        return <button type="button" key={day} aria-pressed={selected === day} onClick={() => setSelected(day)} onDoubleClick={() => begin(day)}>
          <span>{i + 1}{overrides[day] && <small> · 手动</small>}</span><strong>{keyword(day) || '—'}</strong>
        </button>;
      })}
    </div>
    {selected && <div className="daily-detail">
      <h2>{selected}</h2><p>{keyword(selected) || '暂无关键词'}</p>
      {!edit && <button type="button" onClick={() => begin(selected)}>编辑关键词</button>}
      {calendar[selected] && <ul>{calendar[selected].posts.map(post => <li key={post.id}><a href={post.url} target="_blank" rel="noopener noreferrer">{post.title}</a></li>)}</ul>}
      {edit && <form onSubmit={event => {
        event.preventDefault();
        const value = edit.value.trim();
        if (!value) return;
        const next = { ...overrides, [edit.day]: value };
        try { localStorage.setItem(storageKey, JSON.stringify(next)); }
        catch { setStorageError(true); return; }
        setOverrides(next); setEdit(null);
      }}>
        <label>关键词 <input autoFocus value={edit.value} maxLength={120} required onChange={event => setEdit({ day: edit.day, value: event.target.value })}/></label>
        <button type="submit" disabled={!edit.value.trim()}>确认修改</button>
        <button type="button" onClick={() => setEdit(null)}>取消</button>
        {storageError && <p role="alert">浏览器无法保存修改。</p>}
      </form>}
    </div>}
  </section>;
}
