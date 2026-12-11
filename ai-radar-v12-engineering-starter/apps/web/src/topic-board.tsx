import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import './topic-board.css';

const endpoint = '/api/v1/topic-documents';
const topics = { 'world-model': '世界模型', 'physical-ai': 'Physical AI' };
type Topic = keyof typeof topics;
type DocumentRow = { id: string; topic: Topic; title: string; created_at: string };
type Document = DocumentRow & { body: string };

export function TopicBoard() {
  const [topic, setTopic] = useState<Topic>('world-model');
  const [pasteTopic, setPasteTopic] = useState<Topic>('world-model');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rows, setRows] = useState<DocumentRow[]>([]);
  const [more, setMore] = useState(false);
  const [selected, setSelected] = useState('');
  const [document, setDocument] = useState<Document | null>(null);
  const [login, setLogin] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [detailError, setDetailError] = useState('');
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [revision, refresh] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    setReady(false);
    setError('');
    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({ topic, q: query, offset: String(page * 50) });
        const response = await fetch(endpoint + '?' + params, { signal: controller.signal });
        if (response.status === 401) { setLogin(true); setRows([]); setDocument(null); return; }
        if (response.status === 503) {
          setError('专题文档服务尚未启用，请检查 staging Worker 的配置。');
          return;
        }
        if (!response.ok) throw new Error();
        const result = await response.json();
        if (controller.signal.aborted) return;
        setRows(result.items);
        setMore(result.has_more);
        setLogin(false);
        setReady(true);
      } catch {
        if (!controller.signal.aborted) setError('暂时无法读取文档，请重试。');
      }
    }, 150);
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [topic, query, page, revision]);

  useEffect(() => {
    if (!selected || login) return;
    const controller = new AbortController();
    setDetailError('');
    async function load() {
      try {
        const response = await fetch(endpoint + '/' + selected, { signal: controller.signal });
        if (response.status === 401) { setLogin(true); setDocument(null); return; }
        if (!response.ok) throw new Error();
        const result = await response.json();
        if (!controller.signal.aborted) setDocument(result.item);
      } catch {
        if (!controller.signal.aborted) setDetailError('暂时无法打开这篇文档。');
      }
    }
    void load();
    return () => controller.abort();
  }, [selected, login]);

  async function submit(event: FormEvent<HTMLFormElement>, signIn: boolean) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setBusy(true);
    setFormError('');
    try {
      const response = await fetch(endpoint + (signIn ? '/login' : ''), {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(values),
      });
      if (!signIn && response.status === 401) {
        setLogin(true);
        setDocument(null);
        dialog.current?.close();
        setFormError('请重新登录，再打开粘贴窗口继续保存。');
        return;
      }
      if (!response.ok) {
        setFormError(signIn && response.status === 401 ? '密码不正确。' :
          response.status === 400 ? '请填写标题和全文。单篇正文最多 512 KiB。' :
          response.status === 503 ? '专题文档服务尚未启用，输入已保留。' : '操作失败，请重试。');
        return;
      }
      if (signIn) form.reset();
      if (!signIn) {
        const { item } = await response.json() as { item: Document };
        form.reset();
        dialog.current?.close();
        setTopic(item.topic); setPage(0); setQuery(''); setSelected(item.id); setDocument(item);
      }
      refresh(value => value + 1);
    } catch { setFormError('操作失败，请重试。'); }
    finally { setBusy(false); }
  }

  return <section className="topic-board" aria-labelledby="topic-board-title">
    <header><h1 id="topic-board-title">专题跟踪</h1><button type="button" className="primary-button"
      onClick={() => { setFormError(''); setPasteTopic(topic); dialog.current?.showModal(); }}>粘贴文档</button></header>
    {login ? <form className="panel topic-login" onSubmit={event => void submit(event, true)}>
      <label>专题文档密码<input name="password" type="password" required autoComplete="current-password"/></label>
      <button className="primary-button" disabled={busy}>登录</button>
      {formError && <p role="alert">{formError}</p>}
    </form> : <>
      <nav aria-label="专题">{(Object.keys(topics) as Topic[]).map(key => <button key={key}
        className="secondary-button" aria-pressed={topic === key}
        onClick={() => { setTopic(key); setPage(0); setSelected(''); setDocument(null); setDetailError(''); }}>{topics[key]}</button>)}</nav>
      {error && <p role="alert">{error} <button className="secondary-button" onClick={() => refresh(value => value + 1)}>重试</button></p>}
      <div className="topic-columns">
        <section className="panel topic-card"><h2>文档列表</h2>
          <input type="search" aria-label="按标题搜索" placeholder="搜索文档" maxLength={200} value={query}
            onChange={event => { setQuery(event.target.value); setPage(0); }}/>
          {ready ? rows.length ? <ul>{rows.map(row => <li key={row.id}><button aria-pressed={selected === row.id}
            onClick={() => { if (selected !== row.id) { setDetailError(''); setDocument(null); setSelected(row.id); } }}>{row.title}</button></li>)}</ul> :
            <p>没有匹配的文档</p> : !error && <p role="status">正在加载文档…</p>}
          {ready && <div className="topic-pages">
            {page > 0 && <button className="secondary-button" onClick={() => setPage(page - 1)}>上一页</button>}
            {more && <button className="secondary-button" onClick={() => setPage(page + 1)}>下一页</button>}
          </div>}
        </section>
        <section className="panel topic-card"><h2>全文预览</h2>
          {document ? <><h3>{document.title}</h3><div className="topic-text">{document.body}</div></> :
            <p role="status">{detailError || (selected ? '正在打开文档…' : '从列表选择一篇文档。')}</p>}
        </section>
      </div>
    </>}
    <dialog ref={dialog} className="topic-dialog" aria-labelledby="paste-title" onCancel={event => { if (busy) event.preventDefault(); }}>
      <form onSubmit={event => void submit(event, false)}>
        <h2 id="paste-title">粘贴文档</h2>
        <label>专题<select name="topic" value={pasteTopic} onChange={event => {
          setPasteTopic(event.target.value as Topic);
        }}>{Object.entries(topics).map(([key, name]) => <option key={key} value={key}>{name}</option>)}</select></label>
        <label>标题<input name="title" required maxLength={200}/></label>
        <label>正文（全文）<textarea name="body" required rows={12} placeholder="在此粘贴文档全文"/></label>
        {formError && <p role="alert">{formError}</p>}
        <footer><button type="button" className="secondary-button" disabled={busy} onClick={() => dialog.current?.close()}>取消</button>
          <button className="primary-button" disabled={busy}>{busy ? '保存中…' : '保存文档'}</button></footer>
      </form>
    </dialog>
  </section>;
}
