import { useEffect, useRef, useState } from 'react';
import type { ClipboardEvent as ReactClipboardEvent, FormEvent, KeyboardEvent, ReactNode } from 'react';
import {
  KIND_META, ResearchApiError, isAttachmentSource, removeResearchAttachment, researchApi, researchDate, researchErrorText, sourceKindLabel, uploadResearchAttachment,
} from './research';
import type {
  ResearchKind, ResearchMessage, ResearchReportData, ResearchSession, ResearchSessionSummary, ResearchSource, StoredReport, WebSearchInfo,
} from './research';
import { ReportPaper } from './research-report';
import { ResearchReportEditor } from './research-report-editor';

type NewMode = 'topic' | 'url' | 'article';

type ResearchStudioProps = {
  kind: ResearchKind;
  /** Called only after the user explicitly archives a generated report from the report header. */
  onReportArchived: (report: StoredReport) => void;
  onOpenPool: (reportId: string) => void;
  onUnauthorized: () => void;
  resumeSessionId?: string | null;
};

function InlineMarkup({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/g);
  return <>{parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return <code key={index}>{part.slice(1, -1)}</code>;
    return <span key={index}>{part}</span>;
  })}</>;
}

/** Small, safe Markdown-ish renderer for AI replies: paragraphs, bold, inline code and lists. No HTML injection. */
function RichText({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let ordered = false;
  let key = 0;
  const flush = () => {
    if (!list.length) return;
    const items = list.map((item, index) => <li key={index}><InlineMarkup text={item}/></li>);
    blocks.push(ordered ? <ol key={key++}>{items}</ol> : <ul key={key++}>{items}</ul>);
    list = [];
  };
  for (const rawLine of text.replace(/\r\n?/g, '\n').split('\n')) {
    const line = rawLine.trim();
    const bullet = /^[-*•]\s+(.+)$/.exec(line);
    const numbered = /^\d+[.)、]\s*(.+)$/.exec(line);
    if (bullet) { if (list.length && ordered) flush(); ordered = false; list.push(bullet[1]); continue; }
    if (numbered) { if (list.length && !ordered) flush(); ordered = true; list.push(numbered[1]); continue; }
    flush();
    if (!line) continue;
    const heading = /^#{1,6}\s+(.+)$/.exec(line);
    if (heading) blocks.push(<h4 key={key++}><InlineMarkup text={heading[1]}/></h4>);
    else if (/^>\s?/.test(line)) blocks.push(<blockquote key={key++}><InlineMarkup text={line.replace(/^>\s?/, '')}/></blockquote>);
    else if (/^([-*_])\1{2,}$/.test(line)) continue;
    else blocks.push(<p key={key++}><InlineMarkup text={line}/></p>);
  }
  flush();
  return <div className="kd-rich">{blocks}</div>;
}

/** Attachments and screenshots sent with one user turn belong inside that dialogue bubble. */
function MessageAttachments({ items }: { items: ResearchSource[] }) {
  if (!items.length) return null;
  const images = items.filter(item => item.kind === 'image' && item.url);
  const files = items.filter(item => item.kind !== 'image' && item.url);
  const readableSize = (size?: number) => !size ? '' : size >= 1024 * 1024 ? `${(size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(size / 1024))} KB`;
  return <div className="kd-msg-attachments" aria-label={`随消息发送的 ${items.length} 个附件或图片`}>
    {images.length > 0 && <div className="kd-msg-image-grid">{images.map(item => {
      const name = item.displayName || item.title;
      return <a className="kd-msg-image" href={item.url!} target="_blank" rel="noopener noreferrer" key={item.id} title={`${name}${item.fileName && item.fileName !== name ? ` · 原文件 ${item.fileName}` : ''} · 点击查看原图`}>
        <img src={item.url!} alt={name} loading="lazy"/><span>{name}</span>
      </a>;
    })}</div>}
    {files.length > 0 && <div className="kd-msg-file-list">{files.map(item => {
      const name = item.displayName || item.title;
      return <a className="kd-msg-file" href={item.url!} target="_blank" rel="noopener noreferrer" key={item.id} title={`${name}${readableSize(item.size) ? ` · ${readableSize(item.size)}` : ''} · 点击打开`}>
        <span className="kd-msg-file-icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="15" height="15" fill="none"><path d="m12.8 5.4-5.9 5.9a2.35 2.35 0 0 0 3.32 3.32l6.08-6.08a3.6 3.6 0 0 0-5.09-5.09l-6.1 6.1a4.85 4.85 0 0 0 6.86 6.86l4.9-4.9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
        <span className="kd-msg-file-copy"><strong>{name}</strong><small>附件{readableSize(item.size) ? ` · ${readableSize(item.size)}` : ''}</small></span>
      </a>;
    })}</div>}
  </div>;
}

function SetupSpark() {
  return <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path d="M18 2.5c1.6 8.8 6.2 13.4 15 15-8.8 1.6-13.4 6.2-15 15-1.6-8.8-6.2-13.4-15-15 8.8-1.6 13.4-6.2 15-15Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round"/>
    <circle cx="18" cy="17.5" r="2.6" fill="currentColor"/>
  </svg>;
}

function NewResearch({ kind, onCreated, onCancel, onUnauthorized }: {
  kind: ResearchKind;
  onCreated: (session: ResearchSession) => void;
  onCancel?: () => void;
  onUnauthorized: () => void;
}) {
  const meta = KIND_META[kind];
  const [mode, setMode] = useState<NewMode>('topic');
  const [topic, setTopic] = useState('');
  const [url, setUrl] = useState('');
  const [urlTitle, setUrlTitle] = useState('');
  const [articleTitle, setArticleTitle] = useState('');
  const [articleBody, setArticleBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const labels = kind === 'product'
    ? { modes: ['产品名称', '产品网址', '相关文章'], title: '你想研究哪款产品？', placeholder: '例如：Figma、Notion AI、Arc 浏览器', url: '输入产品官网或相关文章链接', urlPlaceholder: 'https://www.figma.com/', article: '粘贴与这款产品相关的文章' }
    : { modes: ['技术名称', '参考链接', '技术文章'], title: '你想弄懂哪项技术？', placeholder: '例如：RAG、MCP、数据库 MVCC、强化学习', url: '输入技术文档、论文或相关文章链接', urlPlaceholder: 'https://example.com/article', article: '粘贴与技术相关的文章或文档' };
  const modes: { key: NewMode; label: string; hint: string }[] = [
    { key: 'topic', label: labels.modes[0], hint: kind === 'product' ? '从一个产品名字开始，边聊边建立判断。' : '从一项技术开始，边聊边建立理解。' },
    { key: 'url', label: labels.modes[1], hint: '服务器会尝试读取公开网页正文，自动成为第一份研究资料。' },
    { key: 'article', label: labels.modes[2], hint: '文章可能是产品评测、技术解读或官方文档，正文会保存在本次研究中。' },
  ];
  const urlValid = /^https?:\/\/\S+$/i.test(url.trim());
  const canSubmit = mode === 'topic' ? topic.trim().length > 0 : mode === 'url' ? urlValid : articleTitle.trim().length > 0 && articleBody.trim().length >= 20;
  const switchMode = (next: NewMode) => { if (busy) return; setMode(next); setError(''); };

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmit || busy) return;
    setBusy(true); setError('');
    const body = mode === 'topic'
      ? { kind, title: topic.trim() }
      : mode === 'url'
        ? { kind, url: url.trim(), ...(urlTitle.trim() ? { title: urlTitle.trim() } : {}) }
        : { kind, article: { title: articleTitle.trim(), content: articleBody.trim() } };
    try {
      const payload = await researchApi<{ item: ResearchSession }>('/sessions', { method: 'POST', body: JSON.stringify(body) });
      onCreated(payload.item);
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { onUnauthorized(); return; }
      setError(researchErrorText(caught, '暂时无法建立研究空间，请稍后重试。'));
    } finally { setBusy(false); }
  }

  return <div className="kd-new">
    <div className="kd-new-story">
      <div className="kd-new-spark"><SetupSpark/></div>
      <p className="kd-new-kicker">NEW {kind === 'product' ? 'PRODUCT' : 'TECHNOLOGY'} RESEARCH</p>
      <h2>{kind === 'product' ? <>从一个产品开始，<br/>把判断沉淀下来。</> : <>从一项技术开始，<br/>把理解沉淀下来。</>}</h2>
      <p className="kd-new-copy">{kind === 'product'
        ? '和 AI 一起拆解产品定位、用户需求、功能取舍与商业逻辑。讨论不是终点，一份结构清晰、可回溯的研究报告才是。'
        : '让 AI 陪你从直觉走到机制，从例子走到边界。不是收藏一堆解释，而是留下真正能复述、能迁移的学习成果。'}</p>
      <ol className="kd-new-steps">
        <li><span>01</span><div><strong>{kind === 'product' ? '带入真实产品资料' : '带入可靠技术资料'}</strong><small>输入名称、公开网址，或直接粘贴文章</small></div></li>
        <li><span>02</span><div><strong>和 AI 把问题聊透</strong><small>追问、质疑、对照资料，逐步收敛判断</small></div></li>
        <li><span>03</span><div><strong>沉淀进知识池</strong><small>{kind === 'product' ? '形成结构化产品研究报告' : '形成结构化技术研究报告'}</small></div></li>
      </ol>
      <p className="kd-new-trust"><span aria-hidden="true">◇</span> AI 可能出错。报告会区分事实、推断与待验证项，重要结论请回到一手来源。</p>
    </div>
    <form className="kd-new-form" onSubmit={submit} aria-label={`新建${meta.label}`}>
      <div className="kd-new-form-head"><div><span>SETUP</span><h3>新建{meta.label}</h3></div>{onCancel && <button type="button" className="kd-btn kd-btn-quiet kd-btn-small" onClick={onCancel} disabled={busy}>取消</button>}</div>
      <div className="kd-ingest-modes" role="group" aria-label="选择研究资料的输入方式">
        {modes.map(item => <button type="button" key={item.key} className={mode === item.key ? 'is-active' : ''} aria-pressed={mode === item.key} onClick={() => switchMode(item.key)} disabled={busy}>{item.label}</button>)}
      </div>
      <p className="kd-mode-hint">{modes.find(item => item.key === mode)?.hint}</p>
      {mode === 'topic' && <label className="kd-field">
        <span>{labels.title}</span>
        <input autoFocus value={topic} onChange={event => setTopic(event.target.value)} maxLength={120} placeholder={labels.placeholder} disabled={busy} autoComplete="off"/>
        <small>之后可以在对话里直接粘贴网址，或添加文章作为研究资料。</small>
      </label>}
      {mode === 'url' && <>
        <label className="kd-field">
          <span>{labels.url}</span>
          <div className={`kd-input-with-mark${url && !urlValid ? ' is-invalid' : ''}`}><i aria-hidden="true">↗</i><input autoFocus value={url} onChange={event => setUrl(event.target.value)} maxLength={2048} placeholder={labels.urlPlaceholder} inputMode="url" disabled={busy} autoComplete="url" spellCheck={false}/></div>
          {url && !urlValid && <small className="is-error">请输入以 http:// 或 https:// 开头的完整网址。</small>}
        </label>
        <label className="kd-field"><span>研究主题名称 <em>可选</em></span><input value={urlTitle} onChange={event => setUrlTitle(event.target.value)} maxLength={120} placeholder="留空将自动使用网页标题" disabled={busy}/></label>
      </>}
      {mode === 'article' && <>
        <label className="kd-field"><span>文章标题</span><input autoFocus value={articleTitle} onChange={event => setArticleTitle(event.target.value)} maxLength={120} placeholder={kind === 'product' ? '例如：一次 Figma 深度使用体验' : '例如：一文讲透 RAG 的检索与生成'} disabled={busy}/></label>
        <label className="kd-field"><span>文章正文</span><textarea value={articleBody} onChange={event => setArticleBody(event.target.value)} rows={9} maxLength={30000} placeholder={`${labels.article}，将正文完整粘贴到这里…`} disabled={busy}/><small className="kd-field-count">{articleBody.trim().length.toLocaleString('zh-CN')} / 30,000 字{articleBody.trim().length > 0 && articleBody.trim().length < 20 ? ' · 至少需要 20 字' : ''}</small></label>
      </>}
      {error && <div className="kd-inline-error" role="alert"><span aria-hidden="true">!</span><p>{error}</p></div>}
      <div className="kd-new-submit">
        <span><kbd>↵</kbd> 资料只用于本次研究，不会公开展示</span>
        <button type="submit" className="kd-btn kd-btn-accent kd-btn-large" disabled={!canSubmit || busy}>{busy ? (mode === 'url' ? '正在读取网页…' : mode === 'article' ? '正在保存文章…' : '正在建立研究空间…') : mode === 'article' ? '导入文章并开始 →' : mode === 'url' ? '读取网页并开始 →' : '开始研究 →'}</button>
      </div>
    </form>
  </div>;
}

function SourceDialog({ sessionId, onAdded, onClose, onUnauthorized }: {
  sessionId: string;
  onAdded: (source: ResearchSource, duplicate: boolean) => void;
  onClose: () => void;
  onUnauthorized: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<'url' | 'article'>('url');
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { const node = dialog.current; if (node && !node.open) node.showModal(); }, []);
  const urlValid = /^https?:\/\/\S+$/i.test(url.trim());
  const canSubmit = mode === 'url' ? urlValid : title.trim().length > 0 && body.trim().length >= 20;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmit || busy) return;
    setBusy(true); setError('');
    try {
      const payload = await researchApi<{ item: ResearchSource; duplicate?: boolean }>(`/sessions/${sessionId}/sources`, {
        method: 'POST',
        body: JSON.stringify(mode === 'url' ? { kind: 'url', url: url.trim() } : { kind: 'article', title: title.trim(), content: body.trim() }),
      });
      onAdded(payload.item, Boolean(payload.duplicate));
      onClose();
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { onClose(); onUnauthorized(); return; }
      setError(researchErrorText(caught, '暂时无法添加这份资料。'));
    } finally { setBusy(false); }
  }

  return <dialog ref={dialog} className="kd-source-dialog" aria-labelledby="kd-source-title" onCancel={event => { if (busy) event.preventDefault(); else onClose(); }} onClose={() => { if (!busy) onClose(); }}>
    <form onSubmit={submit}>
      <header className="kd-dialog-head"><div><span>EVIDENCE</span><h2 id="kd-source-title">添加研究资料</h2></div><button type="button" className="kd-dialog-close" aria-label="关闭" onClick={onClose} disabled={busy}>✕</button></header>
      <div className="kd-ingest-modes" role="group" aria-label="资料类型">
        <button type="button" className={mode === 'url' ? 'is-active' : ''} aria-pressed={mode === 'url'} onClick={() => { setMode('url'); setError(''); }} disabled={busy}>网页链接</button>
        <button type="button" className={mode === 'article' ? 'is-active' : ''} aria-pressed={mode === 'article'} onClick={() => { setMode('article'); setError(''); }} disabled={busy}>粘贴文章</button>
      </div>
      {mode === 'url' ? <>
        <label className="kd-field"><span>公开网页链接</span><div className={`kd-input-with-mark${url && !urlValid ? ' is-invalid' : ''}`}><i aria-hidden="true">↗</i><input autoFocus value={url} onChange={event => setUrl(event.target.value)} maxLength={2048} placeholder="https://…（产品页、文档或文章）" inputMode="url" disabled={busy} spellCheck={false}/></div></label>
        <p className="kd-dialog-hint">系统会读取公开网页的正文并保存为研究资料。遇到登录墙、反爬或 JavaScript 动态渲染时，请改用「粘贴文章」。</p>
      </> : <>
        <label className="kd-field"><span>文章标题</span><input autoFocus value={title} onChange={event => setTitle(event.target.value)} maxLength={200} placeholder="给这份资料一个可识别的标题" disabled={busy}/></label>
        <label className="kd-field"><span>文章正文</span><textarea value={body} onChange={event => setBody(event.target.value)} rows={9} maxLength={30000} placeholder="粘贴文章的关键段落或全文（至少 20 字）…" disabled={busy}/><small className="kd-field-count">{body.trim().length.toLocaleString('zh-CN')} / 30,000 字</small></label>
      </>}
      {error && <div className="kd-inline-error" role="alert"><span aria-hidden="true">!</span><p>{error}</p></div>}
      <footer><span>资料仅用作本次研究的参考，不会改变 AI 的规则。</span><div><button type="button" className="kd-btn kd-btn-quiet" onClick={onClose} disabled={busy}>取消</button><button type="submit" className="kd-btn kd-btn-accent" disabled={!canSubmit || busy}>{busy ? (mode === 'url' ? '正在读取网页…' : '正在保存…') : mode === 'url' ? '读取并添加' : '添加这份资料'}</button></div></footer>
    </form>
  </dialog>;
}

function StudioState({ title, text, action, onAction, error }: { title: string; text: string; action?: string; onAction?: () => void; error?: boolean }) {
  return <div className={`kd-studio-state${error ? ' is-error' : ''}`} role={error ? 'alert' : 'status'}>
    <span className="kd-state-glyph" aria-hidden="true">{error ? '!' : '✦'}</span><h3>{title}</h3><p>{text}</p>{action && <button type="button" className="kd-btn kd-btn-quiet" onClick={onAction}>{action}</button>}
  </div>;
}

function webSearchFailureDetail(info: WebSearchInfo) {
  if (info.reason === 'search_rejected') return '检索服务拒绝了本次查询参数；本轮回答仅基于已有对话与资料，请对时效性结论保持谨慎。';
  if (info.reason === 'search_rate_limited') return '检索服务正在限流，请稍后再试；本轮回答仅基于已有对话与资料。';
  if (info.reason === 'search_auth_failed') return '检索服务鉴权失败，请管理员检查 AI_SEARCH_URL 与搜索密钥；本轮仅使用已有资料。';
  if (info.reason === 'search_timeout') return '检索服务响应超时，请稍后再试；本轮回答仅基于已有对话与资料。';
  if (info.reason === 'search_invalid_response') return '检索服务返回了异常响应；本轮回答仅基于已有对话与资料。';
  return '检索服务暂时不可用，请稍后再试；本轮回答仅基于已有对话与资料，请对时效性结论保持谨慎。';
}

function webSearchSummary(info: WebSearchInfo) {
  if (info.status === 'ok') {
    const count = info.resultCount ?? 0;
    const added = info.addedCount ?? 0;
    return added > 0 ? `已实时检索 ${count} 个网页，新增 ${added} 条来源` : `已实时检索 ${count} 个网页，结果均已在研究资料中`;
  }
  if (info.status === 'unavailable') return '实时检索暂时不可用，本轮未使用新的搜索结果';
  if (info.status === 'skipped') return '已读取你提供的链接资料';
  return '实时检索未配置';
}

export function ResearchStudio({ kind, onReportArchived, onOpenPool, onUnauthorized, resumeSessionId }: ResearchStudioProps) {
  const meta = KIND_META[kind];
  const unauthorizedRef = useRef(onUnauthorized);
  unauthorizedRef.current = onUnauthorized;
  const [sessions, setSessions] = useState<ResearchSessionSummary[]>([]);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');
  const [listError, setListError] = useState('');
  const [listAttempt, setListAttempt] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [active, setActive] = useState<ResearchSession | null>(null);
  const [detailPhase, setDetailPhase] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [detailAttempt, setDetailAttempt] = useState(0);
  const [setupOpen, setSetupOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [viewingReport, setViewingReport] = useState<StoredReport | null>(null);
  const [editingReport, setEditingReport] = useState(false);
  const [reportDraft, setReportDraft] = useState<ResearchReportData | null>(null);
  const [savingReport, setSavingReport] = useState(false);
  const [reportSaveError, setReportSaveError] = useState('');
  const [openingReport, setOpeningReport] = useState(false);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState('');
  const [warnings, setWarnings] = useState<{ url: string; error: string }[]>([]);
  const [searchConfigured, setSearchConfigured] = useState<boolean | null>(null);
  // Uploads need D1 migrations 0019/0020. The Worker advertises this capability only when those tables are ready,
  // so the UI can ship ahead of a schema rollout without offering a button that cannot work.
  const [attachmentsEnabled, setAttachmentsEnabled] = useState(false);
  const [lastWebSearch, setLastWebSearch] = useState<WebSearchInfo | null>(null);
  const [reportWebSearch, setReportWebSearch] = useState<WebSearchInfo | null>(null);
  const [reportBusy, setReportBusy] = useState(false);
  const [reportError, setReportError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });
  const [removingAttachment, setRemovingAttachment] = useState<string | null>(null);
  const [attachmentError, setAttachmentError] = useState('');
  const [archiving, setArchiving] = useState(false);
  const [archiveError, setArchiveError] = useState('');
  const [toast, setToast] = useState('');
  const chatScroll = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const attachmentInput = useRef<HTMLInputElement>(null);
  const resumeRef = useRef(resumeSessionId ?? null);

  useEffect(() => {
    let cancelled = false;
    researchApi<{ webSearch: { configured: boolean }; attachments?: { enabled?: boolean } }>('/capabilities').then(payload => {
      if (cancelled) return;
      setSearchConfigured(Boolean(payload.webSearch?.configured));
      setAttachmentsEnabled(Boolean(payload.attachments?.enabled));
    }).catch(caught => {
      if (cancelled) return;
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setSearchConfigured(null);
      setAttachmentsEnabled(false);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setPhase('loading'); setListError('');
    researchApi<{ items: ResearchSessionSummary[] }>(`/sessions?kind=${kind}`).then(payload => {
      if (cancelled) return;
      setSessions(payload.items);
      setPhase('ready');
    }).catch(caught => {
      if (cancelled) return;
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setListError(researchErrorText(caught, '暂时无法读取研究记录。'));
      setPhase('error');
    });
    return () => { cancelled = true; };
  }, [kind, listAttempt]);

  // Pick the newest session on first load, or the one explicitly requested from the knowledge pool.
  useEffect(() => {
    if (phase !== 'ready' || setupOpen || activeId || sessions.length === 0) return;
    const preferred = resumeRef.current && sessions.some(session => session.id === resumeRef.current) ? resumeRef.current : sessions[0].id;
    setActiveId(preferred);
  }, [phase, setupOpen, activeId, sessions]);

  useEffect(() => {
    if (!activeId) { setActive(null); setDetailPhase('idle'); return; }
    let cancelled = false;
    setDetailPhase('loading');
    researchApi<{ item: ResearchSession }>(`/sessions/${activeId}`).then(payload => {
      if (cancelled) return;
      setActive({ ...payload.item, pendingAttachments: payload.item.pendingAttachments ?? [] });
      setDetailPhase('ready');
    }).catch(caught => {
      if (cancelled) return;
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setDetailPhase('error');
    });
    return () => { cancelled = true; };
  }, [activeId, detailAttempt]);

  useEffect(() => {
    if (viewingReport || !active) return;
    const node = chatScroll.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [active?.messages.length, sending, viewingReport, active?.id]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function patchSummary(id: string, patch: Partial<ResearchSessionSummary>) {
    setSessions(current => current.map(item => item.id === id ? { ...item, ...patch } : item).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
  }

  function chooseSession(id: string) {
    setSetupOpen(false); setReportError(''); setArchiveError(''); setChatError(''); setWarnings([]); setViewingReport(null);
    setAttachmentError(''); setEditingReport(false); setReportDraft(null); setReportSaveError('');
    setLastWebSearch(null); setReportWebSearch(null);
    if (id === activeId) { setDetailAttempt(value => value + 1); return; }
    setDraft(''); setActive(null); setActiveId(id);
  }

  function beginNew() {
    setSetupOpen(true); setViewingReport(null); setEditingReport(false); setReportDraft(null); setReportSaveError(''); setReportError(''); setArchiveError(''); setChatError(''); setWarnings([]); setAttachmentError('');
    setLastWebSearch(null); setReportWebSearch(null);
  }

  function handleCreated(session: ResearchSession) {
    const summary: ResearchSessionSummary = {
      id: session.id, kind: session.kind, title: session.title, createdAt: session.createdAt, updatedAt: session.updatedAt,
      messageCount: session.messages.length, sourceCount: session.sources.length, reportCount: session.reports.length,
      archivedCount: session.reports.filter(report => report.status === 'archived').length, lastMessage: null,
    };
    setSessions(current => [summary, ...current.filter(item => item.id !== session.id)]);
    setActive({ ...session, pendingAttachments: session.pendingAttachments ?? [] }); setActiveId(session.id); setSetupOpen(false); setViewingReport(null);
    setReportError(''); setArchiveError(''); setChatError(''); setWarnings([]); setDraft(''); setAttachmentError(''); setEditingReport(false); setReportDraft(null); setReportSaveError('');
    setLastWebSearch(null); setReportWebSearch(null);
    setDetailPhase('ready');
    window.setTimeout(() => composer.current?.focus(), 60);
  }

  function handleSourceAdded(source: ResearchSource, duplicate: boolean) {
    if (!active) return;
    if (duplicate) { setToast('这份资料已经在本次研究中'); return; }
    const nextSources = [...active.sources, source];
    setActive(current => current && current.id === active.id ? { ...current, sources: nextSources, updatedAt: source.createdAt } : current);
    patchSummary(active.id, { sourceCount: nextSources.length, updatedAt: source.createdAt });
    setToast(`已添加资料「${source.title}」`);
    window.setTimeout(() => composer.current?.focus(), 80);
  }

  async function uploadFiles(files: File[], pasted = false) {
    if (!attachmentsEnabled) return;
    if (!active || !files.length || uploading) return;
    if (sending || reportBusy) { setAttachmentError('请等待当前 AI 回复或报告生成结束后，再上传附件或截图。'); return; }
    const sessionId = active.id;
    const added: ResearchSource[] = [];
    const failures: string[] = [];
    let duplicates = 0;
    setUploading(true); setAttachmentError(''); setUploadProgress({ current: 0, total: files.length });
    try {
      for (const [index, file] of files.entries()) {
        setUploadProgress({ current: index + 1, total: files.length });
        let filename = file.name || '未命名附件';
        if (pasted) {
          const extension = file.type === 'image/jpeg' ? 'jpg' : file.type === 'image/webp' ? 'webp' : file.type === 'image/gif' ? 'gif' : 'png';
          const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15).replace('T', '-');
          filename = `截图-${stamp}-${index + 1}.${extension}`;
        }
        try {
          const payload = await uploadResearchAttachment(sessionId, file, filename);
          if (payload.duplicate) duplicates += 1;
          else added.push(payload.item);
        } catch (caught) {
          if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
          failures.push(`${filename}：${researchErrorText(caught, '上传失败，请稍后重试。')}`);
        }
      }
      if (added.length) {
        // Staging only: pending files stay inside the composer until Send commits them as conversation history.
        setActive(current => current && current.id === sessionId ? { ...current, pendingAttachments: [...current.pendingAttachments, ...added] } : current);
        const imageCount = added.filter(item => item.kind === 'image').length;
        const attachmentCount = added.length - imageCount;
        const parts = [imageCount ? `${imageCount} 张图片` : '', attachmentCount ? `${attachmentCount} 个附件` : ''].filter(Boolean);
        setToast(`已添加到发送栏：${parts.join('、')}${duplicates ? `，另有 ${duplicates} 个已存在` : ''}。点击发送后才会交给 AI`);
        window.setTimeout(() => composer.current?.focus(), 80);
      } else if (duplicates && !failures.length) {
        setToast('这些附件或图片已经在发送栏里了');
      }
      if (failures.length) setAttachmentError(failures.join(' '));
    } finally {
      setUploading(false);
      setUploadProgress({ current: 0, total: 0 });
      if (attachmentInput.current) attachmentInput.current.value = '';
    }
  }

  async function removePendingAttachment(attachmentId: string) {
    if (!active || sending || reportBusy || uploading || removingAttachment) return;
    const sessionId = active.id; const target = active.pendingAttachments.find(item => item.id === attachmentId);
    setRemovingAttachment(attachmentId); setAttachmentError('');
    try {
      await removeResearchAttachment(sessionId, attachmentId);
      setActive(current => current && current.id === sessionId ? { ...current, pendingAttachments: current.pendingAttachments.filter(item => item.id !== attachmentId) } : current);
      setToast(`已从发送栏移除「${target?.title ?? '附件'}」`);
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setAttachmentError(researchErrorText(caught, '暂时无法移除这个附件，请稍后重试。'));
    } finally { setRemovingAttachment(null); }
  }

  function handleComposerPaste(event: ReactClipboardEvent<HTMLTextAreaElement>) {
    // Without the attachment schema (migrations 0019/0020), keep ordinary text paste untouched and do not intercept images.
    if (!attachmentsEnabled || sending || reportBusy) return;
    // Screenshot tools usually place an image File (not text) on the clipboard. Keep normal text paste untouched.
    const files = Array.from(event.clipboardData?.files ?? []).filter(file => file.type.startsWith('image/'));
    if (!files.length) return;
    event.preventDefault();
    void uploadFiles(files, true);
  }

  async function sendMessage(override?: string) {
    if (!active || sending || reportBusy) return;
    const content = (override ?? draft).trim();
    if (!content) return;
    const sessionId = active.id;
    const pendingSnapshot = attachmentsEnabled ? (active.pendingAttachments ?? []) : [];
    const attachmentIds = pendingSnapshot.map(item => item.id);
    const optimisticId = `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const optimistic: ResearchMessage = { id: optimisticId, role: 'user', content, createdAt: new Date().toISOString(), attachments: pendingSnapshot };
    setSending(true); setChatError(''); setReportError(''); setWarnings([]); setLastWebSearch(null); setAttachmentError('');
    if (override === undefined) setDraft('');
    // Optimistic user turn: the sent text and its pictures/attachments appear in the dialogue IMMEDIATELY, while the
    // assistant thinking row renders below them. On success the server messages replace this local placeholder.
    setActive(current => current && current.id === sessionId ? { ...current, messages: [...current.messages, optimistic], pendingAttachments: [], updatedAt: optimistic.createdAt } : current);
    window.setTimeout(() => { const node = chatScroll.current; if (node) node.scrollTop = node.scrollHeight; }, 30);
    try {
      const payload = await researchApi<{ messages: ResearchMessage[]; sources: ResearchSource[]; warnings: { url: string; error: string }[]; webSearch?: WebSearchInfo }>(`/sessions/${sessionId}/messages`, {
        method: 'POST', body: JSON.stringify({ content, ...(attachmentIds.length ? { attachmentIds } : {}) }),
      });
      setActive(current => {
        if (!current || current.id !== sessionId) return current;
        const reply = payload.messages[1];
        // Only now do staged files become top-shelf history (images arrive with semantic displayName).
        return { ...current, messages: [...current.messages.filter(message => message.id !== optimisticId), ...payload.messages], sources: payload.sources, pendingAttachments: [], updatedAt: reply?.createdAt ?? current.updatedAt };
      });
      patchSummary(sessionId, {
        messageCount: active.messages.length + payload.messages.length,
        sourceCount: payload.sources.length,
        lastMessage: payload.messages[1]?.content ? payload.messages[1].content.replace(/\s+/g, ' ').slice(0, 140) : null,
        updatedAt: payload.messages[1]?.createdAt ?? active.updatedAt,
      });
      setWarnings(payload.warnings ?? []);
      setLastWebSearch(payload.webSearch ?? null);
    } catch (caught) {
      // A failed turn never strands the user's files: remove the optimistic bubble and restore the draft text +
      // pending composer attachments exactly as they were so the user can retry or edit.
      setActive(current => {
        if (!current || current.id !== sessionId) return current;
        const restored = new Map([...pendingSnapshot, ...current.pendingAttachments].map(item => [item.id, item]));
        return { ...current, messages: current.messages.filter(message => message.id !== optimisticId), pendingAttachments: [...restored.values()] };
      });
      if (override === undefined) setDraft(content);
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setChatError(researchErrorText(caught));
    } finally { setSending(false); }
  }

  async function openLatestReport() {
    if (!active || !active.reports.length || openingReport) return;
    setOpeningReport(true); setReportError(''); setArchiveError(''); setReportWebSearch(null); setReportSaveError('');
    try {
      const payload = await researchApi<{ item: StoredReport }>(`/reports/${active.reports[0].id}`);
      setViewingReport(payload.item); setEditingReport(false); setReportDraft(null);
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setReportError(researchErrorText(caught, '暂时无法打开这份报告。'));
    } finally { setOpeningReport(false); }
  }

  async function generateReport() {
    if (!active || reportBusy || sending) return;
    setReportBusy(true); setReportError(''); setArchiveError(''); setChatError(''); setWarnings([]); setReportWebSearch(null);
    try {
      const payload = await researchApi<{ item: StoredReport; webSearch?: WebSearchInfo }>(`/sessions/${active.id}/reports`, { method: 'POST', body: '{}' });
      const report = payload.item;
      const updatedAt = report.updatedAt;
      const searchInfo = payload.webSearch ?? null;
      // The server keeps the newest draft per session. Already archived reports remain separate snapshots.
      const remaining = active.reports.filter(item => item.status !== 'draft' && item.id !== report.id);
      const nextReports = [{ id: report.id, title: report.title, status: report.status, archivedAt: report.archivedAt, createdAt: report.createdAt }, ...remaining];
      // Report-time retrieval may have added sources; the response snapshot is the authoritative source list.
      setActive(current => current && current.id === active.id ? { ...current, updatedAt, sources: report.sources, reports: nextReports } : current);
      patchSummary(active.id, {
        reportCount: nextReports.length,
        archivedCount: nextReports.filter(item => item.status === 'archived').length,
        sourceCount: report.sources.length,
        updatedAt,
      });
      setViewingReport(report); setEditingReport(false); setReportDraft(null); setReportSaveError('');
      setReportWebSearch(searchInfo);
      setLastWebSearch(searchInfo);
      setToast(searchInfo?.status === 'ok' && (searchInfo.addedCount ?? 0) > 0
        ? `报告草稿已生成，实时检索新增 ${searchInfo.addedCount} 条来源`
        : '报告草稿已生成，可在报告顶部选择是否归档');
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setReportError(researchErrorText(caught));
    } finally { setReportBusy(false); }
  }

  function startEditingReport() {
    if (!viewingReport || viewingReport.status !== 'draft') return;
    const copy = JSON.parse(JSON.stringify(viewingReport.data)) as ResearchReportData;
    if (!Array.isArray(copy.figures)) copy.figures = [];
    setReportDraft(copy); setEditingReport(true); setReportSaveError(''); setReportError(''); setArchiveError('');
  }

  function cancelEditingReport() {
    if (savingReport) return;
    setEditingReport(false); setReportDraft(null); setReportSaveError('');
  }

  async function saveReportEdits() {
    if (!active || !viewingReport || viewingReport.status !== 'draft' || !reportDraft || savingReport) return;
    const reportId = viewingReport.id; const sessionId = active.id;
    setSavingReport(true); setReportSaveError('');
    try {
      const payload = await researchApi<{ item: StoredReport }>(`/reports/${reportId}`, { method: 'PUT', body: JSON.stringify({ data: reportDraft }) });
      const updated = payload.item;
      setViewingReport(updated); setEditingReport(false); setReportDraft(null);
      setActive(current => {
        if (!current || current.id !== sessionId) return current;
        return { ...current, reports: current.reports.map(report => report.id === updated.id ? { ...report, title: updated.title } : report), updatedAt: updated.updatedAt };
      });
      patchSummary(sessionId, { updatedAt: updated.updatedAt });
      setToast('报告修改已保存，仍是草稿；确认后再归档至知识沉淀池');
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setReportSaveError(researchErrorText(caught, '保存报告修改失败，请稍后重试。'));
    } finally { setSavingReport(false); }
  }

  async function archiveReport() {
    if (!active || !viewingReport || viewingReport.status === 'archived' || archiving) return;
    const report = viewingReport;
    const sessionId = active.id;
    setArchiving(true); setArchiveError('');
    try {
      const payload = await researchApi<{ item: StoredReport; alreadyArchived: boolean }>(`/reports/${report.id}/archive`, { method: 'POST' });
      const archived = payload.item;
      setViewingReport(current => current && current.id === archived.id ? archived : current);
      const nextReports = active.reports.map(item => item.id === archived.id ? { ...item, status: 'archived' as const, archivedAt: archived.archivedAt } : item);
      setActive(current => {
        if (!current || current.id !== sessionId) return current;
        const reports = current.reports.map(item => item.id === archived.id ? { ...item, status: 'archived' as const, archivedAt: archived.archivedAt } : item);
        return { ...current, reports, updatedAt: archived.updatedAt };
      });
      patchSummary(sessionId, { reportCount: nextReports.length, archivedCount: nextReports.filter(item => item.status === 'archived').length, updatedAt: archived.updatedAt });
      onReportArchived(archived);
      setToast('已归档至知识沉淀池');
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { unauthorizedRef.current(); return; }
      setArchiveError(researchErrorText(caught, '归档失败，报告草稿已保留，请稍后重试。'));
    } finally { setArchiving(false); }
  }

  function handleComposerKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void sendMessage();
    }
  }

  const suggestions = kind === 'product'
    ? [`用一句话说清「${active?.title ?? meta.noun}」的定位`, '它解决的核心用户问题是什么？', '它的商业模式与竞争壁垒可能在哪里？']
    : [`用费曼式讲解「${active?.title ?? meta.noun}」的核心原理`, '它解决了什么工程问题？', '它有哪些常见误解和适用边界？'];
  const readyForReport = Boolean(active && (active.messages.some(message => message.role === 'user') || active.sources.length > 0));
  const archivedReportCount = active?.reports.filter(report => report.status === 'archived').length ?? 0;
  const hasDraft = active?.reports.some(report => report.status === 'draft') ?? false;
  // S-numbers stay canonical from active.sources; attachments occupy their own shelf below research materials.
  const indexedSources = (active?.sources ?? []).map((source, index) => ({ source, index }));
  const materialSources = indexedSources.filter(entry => !isAttachmentSource(entry.source));
  const attachmentSources = indexedSources.filter(entry => isAttachmentSource(entry.source));
  const showSetup = setupOpen || (phase === 'ready' && sessions.length === 0 && !activeId);
  const showHistory = phase === 'ready' && sessions.length > 0;
  const webStatus = sending
    ? searchConfigured === true
      ? { tone: 'is-searching', title: '正在实时检索网页，并结合资料思考…', detail: '检索到的网页全文会自动保存为本次研究的可引用来源。' }
      : { tone: 'is-checking', title: 'AI 正在思考…', detail: searchConfigured === false ? '实时检索未配置，本轮仅使用已有对话和资料。' : '正在确认联网检索状态。' }
    : lastWebSearch
      ? lastWebSearch.status === 'unavailable'
        ? { tone: 'is-warning', title: webSearchSummary(lastWebSearch), detail: webSearchFailureDetail(lastWebSearch) }
        : lastWebSearch.status === 'not_configured'
          ? { tone: 'is-off', title: '实时检索未配置', detail: '当前只能读取你主动提供的网址和文章；配置 AI_SEARCH_URL 后可自动联网检索。' }
          : { tone: 'is-active', title: webSearchSummary(lastWebSearch), detail: lastWebSearch.status === 'skipped' ? '实时检索已开启；发送问题时会自动检索最新网页。' : (lastWebSearch.addedCount ?? 0) > 0 ? '本次回答已结合实时检索结果，新增来源已加入上方研究资料，可在报告中引用。' : '本次回答已结合实时检索结果；命中的网页已存在于研究资料，可直接在报告中引用。' }
      : searchConfigured === true
        ? { tone: 'is-ready', title: '实时检索已开启', detail: '每轮对话与生成报告前都会自动搜索最新网页、读取全文，并保存为可引用来源。' }
        : searchConfigured === false
          ? { tone: 'is-off', title: '实时检索未配置', detail: '当前只能读取你主动提供的网址和文章；在 Worker 配置 AI_SEARCH_URL 后可自动联网检索。' }
          : { tone: 'is-checking', title: '正在确认联网检索状态…', detail: '即将显示实时搜索能力。' };

  return <div className={`kd-studio ${meta.toneClass}`}>
    {phase === 'loading' && <div className="kd-workbench is-single"><StudioState title={`正在进入${meta.label}工作台…`} text="正在读取你的研究记录与沉淀成果。"/></div>}
    {phase === 'error' && <div className="kd-workbench is-single"><StudioState error title="暂时无法读取研究记录" text={listError} action="重新加载" onAction={() => setListAttempt(value => value + 1)}/></div>}
    {phase === 'ready' && <div className={`kd-workbench${showHistory ? '' : ' is-single'}`}>
      {showHistory && <aside className="kd-history" aria-label="研究记录">
        <div className="kd-history-head"><div><span>RESEARCH LOG</span><h3>研究记录</h3></div><button type="button" className="kd-new-button" onClick={beginNew} aria-pressed={showSetup}>＋ 新建</button></div>
        <div className="kd-history-list">{sessions.map(session => <button type="button" key={session.id} className={`kd-history-item${session.id === activeId && !showSetup ? ' is-active' : ''}`} aria-current={session.id === activeId && !showSetup ? 'true' : undefined} onClick={() => chooseSession(session.id)}>
          <span className="kd-history-rail" aria-hidden="true"/><div className="kd-history-copy">
            <strong>{session.title}</strong>
            <p>{session.messageCount ? `${Math.ceil(session.messageCount / 2)} 轮对话` : '等待第一个问题'}{session.sourceCount > 0 ? ` · ${session.sourceCount} 份资料` : ''}</p>
            <small>{researchDate(session.updatedAt, true)}{session.archivedCount > 0 ? <em>已归档 {session.archivedCount}</em> : session.reportCount > 0 ? <em className="is-draft">有未归档草稿</em> : null}</small>
          </div>
        </button>)}</div>
      </aside>}

      <div className="kd-studio-main">
        {showSetup ? <NewResearch kind={kind} onCreated={handleCreated} onCancel={sessions.length > 0 ? () => setSetupOpen(false) : undefined} onUnauthorized={() => unauthorizedRef.current()}/> : !activeId || detailPhase === 'loading' && !active ? <StudioState title="正在打开研究记录…" text="马上就好。"/> : detailPhase === 'error' && !active ? <StudioState error title="这次研究记录没能打开" text="可能是网络波动，或者记录已被删除。" action="重试打开" onAction={() => setDetailAttempt(value => value + 1)}/> : active ? <>
          <header className="kd-session-head">
            <div className="kd-session-title">
              <div className="kd-session-meta"><span className="kd-kind-badge">{meta.label}</span>{archivedReportCount > 0 && <span className="kd-saved-count"><i aria-hidden="true"/>已归档 {archivedReportCount} 份</span>}{hasDraft && <span className="kd-draft-count"><i aria-hidden="true"/>有未归档草稿</span>}<span className="kd-session-updated">更新于 {researchDate(active.updatedAt, true)}</span></div>
              <h2>{active.title}</h2>
            </div>
            {!viewingReport && <div className="kd-session-actions">
              {active.reports.length > 0 && <button type="button" className="kd-btn kd-btn-quiet" onClick={() => void openLatestReport()} disabled={openingReport || reportBusy || sending}>{openingReport ? '正在打开…' : '查看最近报告'}</button>}
              <button type="button" className="kd-btn kd-btn-quiet" onClick={() => setSourceOpen(true)} disabled={reportBusy || sending}>＋ 添加资料</button>
            </div>}
          </header>

          {!viewingReport && <div className={`kd-web-status ${webStatus.tone}`} role="status"><span className="kd-web-icon" aria-hidden="true"><i/></span><div><strong>{webStatus.title}</strong><small>{webStatus.detail}</small></div><em>LIVE SEARCH</em></div>}

          {viewingReport ? <div className="kd-report-stage">
            <div className="kd-report-stage-bar">
              {viewingReport.status === 'archived'
                ? <span className="kd-saved-badge"><i aria-hidden="true">✓</i> 已归档至知识沉淀池</span>
                : <span className="kd-draft-badge"><i aria-hidden="true"/> 报告草稿 · 尚未归档</span>}
              {editingReport ? <div>
                <button type="button" className="kd-btn kd-btn-quiet" onClick={cancelEditingReport} disabled={savingReport}>取消编辑</button>
                <button type="button" className="kd-btn kd-btn-accent kd-save-report-button" onClick={() => void saveReportEdits()} disabled={savingReport || !reportDraft} aria-busy={savingReport || undefined}><span aria-hidden="true">✓</span>{savingReport ? '正在保存…' : '保存修改'}</button>
              </div> : <div>
                <button type="button" className="kd-btn kd-btn-quiet" onClick={() => { setViewingReport(null); setEditingReport(false); setReportDraft(null); setArchiveError(''); setReportSaveError(''); window.setTimeout(() => composer.current?.focus(), 60); }}>← 返回对话</button>
                {viewingReport.status === 'draft' && <button type="button" className="kd-btn kd-btn-quiet kd-edit-report-button" onClick={startEditingReport}><span aria-hidden="true">✎</span> 编辑报告</button>}
                {viewingReport.status === 'draft'
                  ? <button type="button" className="kd-btn kd-btn-accent kd-archive-button" onClick={() => void archiveReport()} disabled={archiving}><span aria-hidden="true">▣</span> {archiving ? '正在归档…' : '归档至知识沉淀池'}</button>
                  : <button type="button" className="kd-btn kd-btn-accent" onClick={() => onOpenPool(viewingReport.id)}>打开知识沉淀池 →</button>}
              </div>}
            </div>
            {!editingReport && reportWebSearch && reportWebSearch.status !== 'skipped' && <div className={`kd-report-webnote ${reportWebSearch.status === 'ok' ? 'is-ok' : reportWebSearch.status === 'unavailable' ? 'is-warning' : 'is-neutral'}`} role="status"><span aria-hidden="true">◎</span><p><strong>{webSearchSummary(reportWebSearch)}</strong>　{reportWebSearch.status === 'ok' ? '实时检索结果已纳入本次报告的来源与引用。' : reportWebSearch.status === 'unavailable' ? '本次报告基于已有对话与资料生成，时效性结论请回看原始来源。' : '未启用实时检索，本次报告基于已有对话与资料生成。'}</p></div>}
            {archiveError && <div className="kd-inline-error kd-archive-error" role="alert"><span aria-hidden="true">!</span><p>{archiveError}</p></div>}
            {reportSaveError && <div className="kd-inline-error kd-archive-error" role="alert"><span aria-hidden="true">!</span><p>{reportSaveError}</p></div>}
            {editingReport && reportDraft
              ? <div className={`kd-report-edit-wrap${savingReport ? ' is-saving' : ''}`} aria-busy={savingReport || undefined}><ResearchReportEditor kind={viewingReport.kind} value={reportDraft} sources={viewingReport.sources} onChange={setReportDraft}/></div>
              : <ReportPaper report={viewingReport}/>}
          </div> : <>
            {materialSources.length > 0 && <div className="kd-evidence" aria-label="本次研究资料">
              <span className="kd-evidence-label">研究资料 <b>{materialSources.length}</b></span>
              <div className="kd-source-shelf">{materialSources.map(({ source, index }) => <div className="kd-source-chip" key={source.id} title={`${source.publishedDate ? `发布于 ${source.publishedDate} · ` : ''}${source.excerpt}`}>
                <span className="kd-source-index">S{index + 1}</span><span className={`kd-source-kind kind-${source.kind}`}>{sourceKindLabel(source.kind)}</span>
                {source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<i aria-hidden="true">↗</i></a> : <span className="kd-source-name">{source.title}</span>}
              </div>)}</div>
            </div>}
            {attachmentSources.length > 0 && <div className="kd-evidence kd-attachment-evidence" aria-label="已发送的附件与图片">
              <span className="kd-evidence-label">附件与图片 <b>{attachmentSources.length}</b></span>
              <div className="kd-source-shelf kd-attachment-shelf">{attachmentSources.map(({ source, index }) => {
                const size = source.size ? (source.size >= 1024 * 1024 ? `${(source.size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(source.size / 1024))} KB`) : '';
                const displayName = source.displayName || source.title;
                return <div className={`kd-source-chip kd-attachment-chip is-${source.kind}`} key={source.id} title={`${source.kind === 'image' ? `图片：${displayName}${source.fileName && source.fileName !== displayName ? ` · 原文件 ${source.fileName}` : ''} · 点击查看` : `附件：${displayName} · 点击打开`}${size ? ` · ${size}` : ''}${source.excerpt ? ` · ${source.excerpt}` : ''}`}>
                  <span className="kd-source-index">S{index + 1}</span><span className={`kd-source-kind kind-${source.kind}`}>{sourceKindLabel(source.kind)}</span>
                  {source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer">{displayName}<i aria-hidden="true">↗</i></a> : <span className="kd-source-name">{displayName}</span>}
                </div>;
              })}</div>
            </div>}
            {warnings.length > 0 && <div className="kd-warning" role="status"><span aria-hidden="true">!</span><div><strong>有链接未能读取为资料</strong><p>{warnings.map((warning, index) => <span key={index}>{warning.url}：{researchErrorText(warning.error)}</span>)}</p></div><button type="button" aria-label="关闭提醒" onClick={() => setWarnings([])}>✕</button></div>}
            <div className="kd-chat-scroll" ref={chatScroll} aria-live="polite">
              {active.messages.length === 0 && !sending && <div className="kd-chat-welcome">
                <span className="kd-welcome-glyph" aria-hidden="true">✦</span>
                <p className="kd-welcome-kicker">READY TO RESEARCH</p>
                <h3>开始讨论「{active.title}」</h3>
                <p>{kind === 'product' ? '从定位、用户、功能、商业模式或竞争格局切入都可以。也可以直接在输入框粘贴一个公开网址，我会先读取正文，再和你一起分析。' : '可以问定义、原理、机制、例子或边界。也可以直接粘贴一个公开链接，我会先读取正文，再陪你把它学明白。'}</p>
                <div className="kd-suggestions">{suggestions.map(prompt => <button type="button" key={prompt} onClick={() => void sendMessage(prompt)} disabled={sending || reportBusy}>{prompt}<span aria-hidden="true">↗</span></button>)}</div>
                <small>点击问题即可发送，也可以用自己的话继续追问。</small>
              </div>}
              {active.messages.map(message => <div className={`kd-msg is-${message.role}`} key={message.id}>
                <div className="kd-msg-avatar" aria-hidden="true">{message.role === 'assistant' ? '✦' : '我'}</div>
                <div className="kd-msg-body"><header><strong>{message.role === 'assistant' ? 'AI 研究助手' : '你'}</strong><time dateTime={message.createdAt}>{researchDate(message.createdAt, true)}</time></header><div className="kd-msg-content">{message.role === 'assistant' ? <RichText text={message.content}/> : <p>{message.content}</p>}</div>{message.role === 'user' && message.attachments && message.attachments.length > 0 && <MessageAttachments items={message.attachments}/>}</div>
              </div>)}
              {sending && <div className="kd-msg is-assistant is-thinking" role="status"><div className="kd-msg-avatar" aria-hidden="true">✦</div><div className="kd-msg-body"><header><strong>AI 研究助手</strong><span>正在思考</span></header><div className="kd-thinking"><i/><i/><i/></div></div></div>}
            </div>
            {chatError && <div className="kd-inline-error kd-chat-error" role="alert"><span aria-hidden="true">!</span><p>{chatError}</p></div>}
            <form className="kd-composer" onSubmit={event => { event.preventDefault(); void sendMessage(); }} aria-busy={uploading || sending || undefined}>
              <textarea ref={composer} value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={handleComposerKeyDown} onPaste={handleComposerPaste} rows={2} maxLength={8000} disabled={sending || reportBusy} placeholder={kind === 'product' ? '继续追问，或直接粘贴产品/文章链接…' : '继续追问，或直接粘贴相关文章链接…'} aria-label="给 AI 发消息"/>
              {attachmentsEnabled && (active.pendingAttachments?.length ?? 0) > 0 && <div className="kd-composer-pending" aria-label={`待发送的附件与图片，共 ${active.pendingAttachments.length} 个`}>
                <span className="kd-pending-caption">待发送 <b>{active.pendingAttachments.length}</b></span>
                <div className="kd-pending-shelf">{active.pendingAttachments.map(item => <span className={`kd-pending-chip is-${item.kind}`} key={item.id} title={item.kind === 'image' ? `发送后由 AI 根据图片语义命名：${item.title}` : `发送后显示为：对应编号 + ${item.title}`}>
                  <span className={`kd-pending-kind kind-${item.kind}`}>{item.kind === 'image' ? '图片' : '附件'}</span><span className="kd-pending-name">{item.title}</span>
                  <button type="button" onClick={() => void removePendingAttachment(item.id)} disabled={uploading || sending || reportBusy || removingAttachment !== null} aria-label={`移除 ${item.title}`}>{removingAttachment === item.id ? '…' : '×'}</button>
                </span>)}</div>
              </div>}
              <div className="kd-composer-foot">
                <div className="kd-composer-tools">
                  {attachmentsEnabled && <>
                    <input ref={attachmentInput} className="kd-attachment-input" type="file" multiple tabIndex={-1} aria-hidden="true" onChange={event => { const files = Array.from(event.currentTarget.files ?? []); void uploadFiles(files); }}/>
                    <button type="button" className="kd-attach-button" onClick={() => { setAttachmentError(''); attachmentInput.current?.click(); }} disabled={uploading || sending || reportBusy || removingAttachment !== null} aria-busy={uploading || undefined} title="支持图片（PNG/JPG/WebP/GIF）与附件，单个不超过 8 MB；也可在输入框粘贴图片">
                      <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true"><path d="m12.8 5.4-5.9 5.9a2.35 2.35 0 0 0 3.32 3.32l6.08-6.08a3.6 3.6 0 0 0-5.09-5.09l-6.1 6.1a4.85 4.85 0 0 0 6.86 6.86l4.9-4.9" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <span>{uploading ? `正在上传 ${uploadProgress.current}/${uploadProgress.total}…` : '上传附件和图片'}</span>
                    </button>
                  </>}
                  <span className="kd-composer-hint"><kbd>Enter</kbd> 发送 · <kbd>Shift</kbd> + <kbd>Enter</kbd> 换行{draft.length > 7000 && <em> · {draft.length}/8000</em>}</span>
                </div>
                <button type="submit" className="kd-send-button" disabled={!draft.trim() || sending || reportBusy || uploading || removingAttachment !== null} aria-label="发送消息">{sending ? '思考中…' : <>发送 <i aria-hidden="true">↑</i></>}</button>
              </div>
            </form>
            {attachmentError && <div className="kd-inline-error kd-attach-error" role="alert"><span aria-hidden="true">!</span><p>{attachmentError}</p></div>}
            <div className="kd-generate-dock">
              {reportError && <div className="kd-inline-error" role="alert"><span aria-hidden="true">!</span><p>{reportError}</p></div>}
              {reportBusy
                ? <div className="kd-progress" role="status"><span className="kd-spinner" aria-hidden="true"/><div><strong>正在梳理对话与资料，形成结构化{meta.reportLabel}草稿…</strong><small>AI 正在提炼结构、核对证据与待验证项，通常需要 15–45 秒。生成后由你决定是否归档。</small></div></div>
                : <div className="kd-generate-row">
                    <div className="kd-generate-copy"><small>FROM DIALOGUE TO KNOWLEDGE</small><span>{readyForReport ? `聊得差不多了？把当前对话与 ${active.sources.length} 份资料整理为${meta.reportLabel}。生成后先预览，归档与否由你决定。` : `先和 AI 讨论几句，或添加一份资料，就可以在这里生成${meta.reportLabel}。`}</span></div>
                    <button type="button" className="kd-btn kd-btn-accent kd-generate-button" onClick={() => void generateReport()} disabled={!readyForReport || sending || reportBusy} title={!readyForReport ? '先与 AI 讨论几句，或添加一份资料' : undefined}><span aria-hidden="true">✦</span>{active.reports.some(report => report.status === 'draft') ? `重新生成${meta.reportLabel}` : `生成${meta.reportLabel}`}</button>
                  </div>}
            </div>
          </>}
        </> : <StudioState title="正在准备研究工作台…" text="马上就好。"/>}
      </div>
    </div>}
    {sourceOpen && active && <SourceDialog sessionId={active.id} onAdded={handleSourceAdded} onClose={() => setSourceOpen(false)} onUnauthorized={() => unauthorizedRef.current()}/>}
    {toast && <div className="kd-toast" role="status"><span aria-hidden="true">✓</span>{toast}</div>}
  </div>;
}
