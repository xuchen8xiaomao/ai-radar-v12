import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { ResearchStudio } from './research-studio';
import { ReportPaper } from './research-report';
import {
  KIND_META, ResearchApiError, researchApi, researchDate, reportToMarkdown,
} from './research';
import type { ResearchKind, StoredReport } from './research';
import './knowledge-deposit.css';

export type DepositPanel = 'study' | 'archive';

export const DEPOSIT_PANELS: { key: DepositPanel; label: string; en: string; no: string }[] = [
  { key: 'study', label: '研究学习', en: 'RESEARCH & LEARNING', no: '01' },
  { key: 'archive', label: '知识沉淀', en: 'KNOWLEDGE ARCHIVE', no: '02' },
];

/** Parse canonical `panel/kind` params and the previous `sheet` links so existing bookmarks still land correctly. */
export function depositLocationFromParams(params: URLSearchParams): { panel: DepositPanel; kind: ResearchKind } {
  const panelParam = params.get('panel');
  const legacySheet = params.get('sheet');
  const panel: DepositPanel = panelParam === 'archive' || legacySheet === 'pool' ? 'archive' : 'study';
  const kindParam = params.get('kind');
  const kind: ResearchKind = kindParam === 'technology' || legacySheet === 'technology'
    ? 'technology'
    : kindParam === 'product' || legacySheet === 'product' ? 'product' : 'product';
  return { panel, kind };
}

type AuthState = 'checking' | 'guest' | 'admin';

function StudyChooser({ kind, onChange }: { kind: ResearchKind; onChange: (kind: ResearchKind) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const options: { key: ResearchKind; no: string; en: string; label: string; desc: string }[] = [
    { key: 'product', no: '01', en: 'PRODUCT RESEARCH', label: '产品研究', desc: '拆解定位、用户、功能与商业模式，沉淀产品研究报告。' },
    { key: 'technology', no: '02', en: 'TECHNOLOGY RESEARCH', label: '技术研究', desc: '从核心思想到机制与边界，沉淀可复述的技术学习成果。' },
  ];
  function pick(next: ResearchKind) {
    if (next === kind) return;
    onChange(next);
  }
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (index + delta + options.length) % options.length;
    pick(options[nextIndex].key);
    window.requestAnimationFrame(() => refs.current[nextIndex]?.focus());
  }
  return <div className="kd-study-chooser" role="radiogroup" aria-label="选择研究方向，二选一">
    {options.map((option, index) => <button type="button" key={option.key} role="radio" aria-checked={kind === option.key} tabIndex={kind === option.key ? 0 : -1} ref={node => { refs.current[index] = node; }} className={`kd-study-choice tone-${option.key}${kind === option.key ? ' is-active' : ''}`} onClick={() => pick(option.key)} onKeyDown={event => handleKeyDown(event, index)}>
      <span className="kd-choice-no" aria-hidden="true">{option.no}</span>
      <span className="kd-choice-copy"><small>{option.en}</small><strong>{option.label}</strong><span>{option.desc}</span></span>
      <span className="kd-choice-radio" aria-hidden="true"><i/></span>
    </button>)}
    <span className="kd-study-chooser-note">二选一 · 切换研究方向不会删除另一方向的研究记录</span>
  </div>;
}

function AuthGate({ lookupError, onAuthed }: { lookupError?: string; onAuthed: () => void }) {
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function login(event: FormEvent) {
    event.preventDefault();
    if (!password || busy) return;
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/v1/kg/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }) });
      if (response.ok) { setPassword(''); onAuthed(); return; }
      setError(response.status === 401 ? '密码不正确，请重新输入。' : response.status === 503 ? '尚未配置管理员密码，暂时无法登录。' : '登录失败，请稍后重试。');
    } catch { setError('无法连接研究工作台服务，请检查网络后重试。'); }
    finally { setBusy(false); }
  }
  return <div className="kd-gate">
    <div className="kd-gate-art" aria-hidden="true">
      <div className="kd-orbit orbit-a"/><div className="kd-orbit orbit-b"/><div className="kd-orbit orbit-c"/>
      <div className="kd-gate-glyph">✦</div><span className="kd-gate-word w1">TALK</span><span className="kd-gate-word w2">DISTILL</span><span className="kd-gate-word w3">KEEP</span>
    </div>
    <div className="kd-gate-copy">
      <p className="kd-sub-eyebrow">PRIVATE RESEARCH WORKSPACE</p>
      <h2>登录后，<br className="kd-gate-break"/>开启 AI 研究工作台</h2>
      <p className="kd-gate-lead">研究学习与知识沉淀属于私有研究空间。对话、资料和成果只保存在你自己的知识空间里。</p>
      <ul className="kd-gate-points">
        <li><span>01</span><div><strong>带着资料讨论</strong><small>输入公开网址或粘贴文章，让 AI 结合证据回答。</small></div></li>
        <li><span>02</span><div><strong>多轮对话不丢失</strong><small>每次追问都写入研究记录，下次可以接着聊。</small></div></li>
        <li><span>03</span><div><strong>预览报告，再决定归档</strong><small>生成的结构化报告先作为草稿，由你在报告顶部选择是否归档。</small></div></li>
      </ul>
      {lookupError && <p className="kd-gate-lookup" role="status">{lookupError}</p>}
      <form className="kd-gate-form" onSubmit={login}>
        <label htmlFor="kd-admin-password">管理员密码</label>
        <div className={error ? 'is-invalid' : ''}><input id="kd-admin-password" type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="输入密码以进入研究工作台" autoComplete="current-password" disabled={busy}/><button type="submit" className="kd-btn kd-btn-accent" disabled={busy || !password}>{busy ? '验证中…' : '进入研究工作台 →'}</button></div>
        {error && <p role="alert">{error}</p>}
        <small>与「知识图谱」共用管理员登录状态，登录有效期 8 小时。</small>
      </form>
    </div>
  </div>;
}

function KnowledgePool({ phase, reports, error, selectedId, actionError, onSelect, onDelete, onRetry, onStart, onResume }: {
  phase: 'loading' | 'ready' | 'error';
  reports: StoredReport[];
  error: string;
  selectedId: string | null;
  actionError: string;
  onSelect: (id: string) => void;
  onDelete: (report: StoredReport) => void;
  onRetry: () => void;
  onStart: (kind: ResearchKind) => void;
  onResume: (report: StoredReport) => void;
}) {
  const [kind, setKind] = useState<'all' | ResearchKind>('all');
  const [query, setQuery] = useState('');
  const productCount = reports.filter(report => report.kind === 'product').length;
  const techCount = reports.filter(report => report.kind === 'technology').length;
  const needle = query.trim().toLowerCase();
  const filtered = useMemo(() => reports.filter(report => {
    if (kind !== 'all' && report.kind !== kind) return false;
    if (!needle) return true;
    return `${report.title} ${report.subject} ${report.oneLiner} ${report.data.tags.join(' ')} ${report.data.overview}`.toLowerCase().includes(needle);
  }), [reports, kind, needle]);
  const selected = filtered.find(report => report.id === selectedId) ?? filtered[0] ?? null;

  function exportReport(report: StoredReport) {
    const blob = new Blob([reportToMarkdown(report)], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${report.title.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || '知识沉淀成果'}.md`;
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <div className="kd-pool">
    <header className="kd-subhead">
      <div><p className="kd-sub-eyebrow">KNOWLEDGE ARCHIVE</p><h2>知识沉淀池</h2><p>只有你明确选择「归档至知识沉淀池」的报告才会出现在这里。产品研究报告与技术学习成果长期留存，保留结构化正文、研究依据和原始对话入口。</p></div>
      <div className="kd-subhead-aside kd-pool-totals"><span><b>{reports.length}</b> 全部成果</span><span><b>{productCount}</b> 产品报告</span><span><b>{techCount}</b> 技术成果</span></div>
    </header>
    {phase === 'loading' && <div className="kd-studio-state" role="status"><span className="kd-loader-ring" aria-hidden="true"/><h3>正在打开知识沉淀池…</h3><p>读取已归档的研究成果。</p></div>}
    {phase === 'error' && <div className="kd-studio-state is-error" role="alert"><span className="kd-state-glyph" aria-hidden="true">!</span><h3>知识沉淀暂时不可用</h3><p>{error}</p><button type="button" className="kd-btn kd-btn-quiet" onClick={onRetry}>重新加载</button></div>}
    {phase === 'ready' && reports.length === 0 && <div className="kd-pool-empty">
      <div className="kd-empty"><span className="kd-empty-mark" aria-hidden="true">▣</span><h3>知识池正在等待第一份归档</h3><p>去「研究学习」和 AI 聊一聊，在对话框下方生成报告，预览后点击报告顶部的「归档至知识沉淀池」。</p></div>
      <div className="kd-pool-starters">
        <button type="button" className="kd-pool-starter tone-product" onClick={() => onStart('product')}><span className="kd-starter-no">01</span><div><small>PRODUCT RESEARCH</small><strong>开始一项产品研究</strong><p>拆解定位、用户、功能、商业模式与风险，形成产品研究报告。</p></div><i aria-hidden="true">→</i></button>
        <button type="button" className="kd-pool-starter tone-technology" onClick={() => onStart('technology')}><span className="kd-starter-no">02</span><div><small>TECHNOLOGY RESEARCH</small><strong>开始一项技术研究</strong><p>从直觉到机制再到边界，形成能复述、能迁移的学习成果。</p></div><i aria-hidden="true">→</i></button>
      </div>
    </div>}
    {phase === 'ready' && reports.length > 0 && <>
      <div className="kd-pool-toolbar">
        <div className="kd-pool-filters" role="group" aria-label="按成果类型筛选">
          <button type="button" className={kind === 'all' ? 'is-active' : ''} aria-pressed={kind === 'all'} onClick={() => setKind('all')}>全部<small>{reports.length}</small></button>
          <button type="button" className={`tone-product${kind === 'product' ? ' is-active' : ''}`} aria-pressed={kind === 'product'} onClick={() => setKind('product')}><i aria-hidden="true"/>产品研究<small>{productCount}</small></button>
          <button type="button" className={`tone-technology${kind === 'technology' ? ' is-active' : ''}`} aria-pressed={kind === 'technology'} onClick={() => setKind('technology')}><i aria-hidden="true"/>技术研究<small>{techCount}</small></button>
        </div>
        <label className="kd-search"><span aria-hidden="true"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg></span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜索标题、主题、标签或正文…" aria-label="搜索知识沉淀"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="清空搜索">✕</button>}</label>
      </div>
      {filtered.length === 0 ? <div className="kd-empty is-compact"><span className="kd-empty-mark" aria-hidden="true">⌕</span><h3>没有匹配的沉淀成果</h3><p>换一个关键词或类型，再看看池子里的其他报告。</p><button type="button" className="kd-btn kd-btn-quiet" onClick={() => { setQuery(''); setKind('all'); }}>清除筛选</button></div> : <div className="kd-pool-grid">
        <div className="kd-pool-list" aria-label="沉淀成果列表">{filtered.map(report => {
          const meta = KIND_META[report.kind]; const active = selected?.id === report.id;
          return <button type="button" key={report.id} className={`kd-report-card ${meta.toneClass}${active ? ' is-active' : ''}`} aria-pressed={active} onClick={() => onSelect(report.id)}>
            <div className="kd-report-card-top"><span className="kd-kind-badge"><i aria-hidden="true"/>{meta.label}</span><time dateTime={report.archivedAt ?? report.createdAt}>{researchDate(report.archivedAt ?? report.createdAt)}</time></div>
            <h3>{report.title}</h3><p>{report.oneLiner}</p>
            <div className="kd-report-card-tags">{report.data.tags.slice(0, 3).map(tag => <span key={tag}>#{tag}</span>)}</div>
            <footer><span>{report.sources.length ? `${report.sources.length} 份研究资料` : '基于研究对话'}</span>{report.sessionId && <span className="kd-card-live"><i aria-hidden="true"/>可继续讨论</span>}</footer>
          </button>;
        })}</div>
        <div className="kd-pool-viewer" aria-live="polite">
          {selected && <>
            <div className="kd-viewer-toolbar">
              <span className="kd-viewer-count">正在查看 <b>{filtered.indexOf(selected) + 1}</b> / {filtered.length}</span>
              <div>
                <button type="button" className="kd-btn kd-btn-quiet kd-btn-small" onClick={() => exportReport(selected)}>↓ 导出 Markdown</button>
                {selected.sessionId && <button type="button" className="kd-btn kd-btn-quiet kd-btn-small" onClick={() => onResume(selected)}>继续讨论 →</button>}
                <button type="button" className="kd-btn kd-btn-danger kd-btn-small" onClick={() => onDelete(selected)}>删除</button>
              </div>
            </div>
            {actionError && <div className="kd-inline-error kd-pool-error" role="alert"><span aria-hidden="true">!</span><p>{actionError}</p></div>}
            <ReportPaper report={selected}/>
          </>}
        </div>
      </div>}
    </>}
  </div>;
}

export function KnowledgeDeposit({ panel, studyKind, onNavigate }: {
  panel: DepositPanel;
  studyKind: ResearchKind;
  onNavigate: (panel: DepositPanel, kind?: ResearchKind) => void;
}) {
  const [auth, setAuth] = useState<AuthState>('checking');
  const [lookupError, setLookupError] = useState('');
  const [reports, setReports] = useState<StoredReport[]>([]);
  const [reportsPhase, setReportsPhase] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [reportsError, setReportsError] = useState('');
  const [reportsAttempt, setReportsAttempt] = useState(0);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [poolActionError, setPoolActionError] = useState('');
  const [resumeSessionId, setResumeSessionId] = useState<string | null>(null);
  const [toast, setToast] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/v1/kg/session', { cache: 'no-store' }).then(async response => {
      if (!response.ok) throw new Error('session unavailable');
      const payload = await response.json();
      if (!cancelled) { setAuth(payload?.authenticated ? 'admin' : 'guest'); setLookupError(''); }
    }).catch(() => { if (!cancelled) { setAuth('guest'); setLookupError('暂时无法确认登录状态，请重新登录后再使用研究工作台。'); } });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (auth !== 'admin') { setReports([]); setReportsPhase('idle'); setSelectedReportId(null); return; }
    let cancelled = false;
    setReportsPhase('loading'); setReportsError('');
    researchApi<{ items: StoredReport[] }>('/reports').then(payload => {
      if (cancelled) return;
      setReports(payload.items); setReportsPhase('ready');
    }).catch(caught => {
      if (cancelled) return;
      if (caught instanceof ResearchApiError && caught.status === 401) { setAuth('guest'); return; }
      setReportsError(caught instanceof ResearchApiError && caught.code === 'research_not_configured' ? '研究数据库尚未配置，请先应用新的 D1 迁移。' : '暂时无法读取沉淀成果，请稍后重试。');
      setReportsPhase('error');
    });
    return () => { cancelled = true; };
  }, [auth, reportsAttempt]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const productCount = reports.filter(report => report.kind === 'product').length;
  const techCount = reports.filter(report => report.kind === 'technology').length;
  const countsKnown = auth === 'admin' && reportsPhase === 'ready';

  function authed() {
    setAuth('admin'); setLookupError(''); setReportsAttempt(value => value + 1); setPoolActionError('');
  }

  async function logout() {
    try { await fetch('/api/v1/kg/logout', { method: 'POST' }); } catch { /* session is cleared locally regardless */ }
    setAuth('guest'); setReports([]); setReportsPhase('idle'); setSelectedReportId(null); setToast('已退出管理员模式');
  }

  function handleReportArchived(report: StoredReport) {
    setReports(current => [report, ...current.filter(item => item.id !== report.id)]);
    setReportsPhase('ready');
  }

  function openArchive(reportId: string) {
    setSelectedReportId(reportId);
    setPoolActionError('');
    onNavigate('archive');
  }

  function resumeResearch(report: StoredReport) {
    if (!report.sessionId) return;
    setResumeSessionId(report.sessionId);
    onNavigate('study', report.kind);
  }

  async function deleteReport(report: StoredReport) {
    if (!window.confirm(`确定从知识沉淀池删除「${report.title}」吗？\n\n原始研究对话不会被删除，仍可回到研究记录中查看。`)) return;
    setPoolActionError('');
    try {
      await researchApi<{ ok: boolean }>(`/reports/${report.id}`, { method: 'DELETE' });
      setReports(current => current.filter(item => item.id !== report.id));
      if (selectedReportId === report.id) setSelectedReportId(null);
      setToast(`已删除沉淀成果「${report.title}」`);
    } catch (caught) {
      if (caught instanceof ResearchApiError && caught.status === 401) { setAuth('guest'); return; }
      setPoolActionError('删除失败，请稍后重试。');
    }
  }

  function selectKind(kind: ResearchKind) {
    if (kind === studyKind) return;
    onNavigate('study', kind);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, Home: -index, End: DEPOSIT_PANELS.length - 1 - index };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const nextIndex = (index + keys[event.key] + DEPOSIT_PANELS.length) % DEPOSIT_PANELS.length;
    const next = DEPOSIT_PANELS[nextIndex];
    onNavigate(next.key, next.key === 'study' ? studyKind : undefined);
    window.requestAnimationFrame(() => tabRefs.current[nextIndex]?.focus());
  }

  function choosePanel(next: DepositPanel) {
    if (next === panel) return;
    setPoolActionError('');
    onNavigate(next, next === 'study' ? studyKind : undefined);
  }

  const activeMeta = DEPOSIT_PANELS.find(item => item.key === panel) ?? DEPOSIT_PANELS[0];

  return <section className="knowledge-deposit kd" aria-labelledby="kd-title">
    <header className="kd-heading">
      <div className="kd-heading-copy">
        <p className="kd-eyebrow"><i aria-hidden="true"/> KNOWLEDGE COMPOUNDING <span>·</span> RESEARCH WORKBOOK</p>
        <h1 id="kd-title">知识<span>沉淀</span></h1>
        <p className="kd-subtitle">在「研究学习」里选择产品研究或技术研究，和 AI 把问题聊透；在对话框下方把对话整理成结构化报告，预览后再决定是否归档到「知识沉淀」。</p>
      </div>
      <div className="kd-heading-aside">
        <div className="kd-auth-row">
          {auth === 'checking' && <span className="kd-auth-status"><i/> 正在确认登录状态…</span>}
          {auth === 'admin' && <><span className="kd-auth-status is-admin"><i/> 管理员模式 · 研究空间已解锁</span><button type="button" className="kd-btn kd-btn-quiet kd-btn-small" onClick={() => void logout()}>退出</button></>}
          {auth === 'guest' && <span className="kd-auth-status"><i/> 访客 · 登录后使用研究与沉淀</span>}
        </div>
        <div className="kd-mini-stats has-three" aria-label="知识沉淀概览">
          <div><small>产品研究报告</small><strong>{countsKnown ? productCount : '—'}</strong><span>PRODUCT</span></div>
          <div><small>技术学习成果</small><strong>{countsKnown ? techCount : '—'}</strong><span>TECHNOLOGY</span></div>
          <div><small>全部归档成果</small><strong>{countsKnown ? reports.length : '—'}</strong><span>ARCHIVED</span></div>
        </div>
      </div>
    </header>

    <div className="kd-sheetbar">
      <div className="kd-tabs" role="tablist" aria-label="知识沉淀面板">
        {DEPOSIT_PANELS.map((item, index) => <button type="button" key={item.key} role="tab" id={`kd-tab-${item.key}`} aria-selected={panel === item.key} aria-controls="kd-sheet-panel" tabIndex={panel === item.key ? 0 : -1} ref={node => { tabRefs.current[index] = node; }} className={`kd-tab${panel === item.key ? ' is-active' : ''}${item.key === 'archive' ? ' is-archive' : ''}`} onClick={() => choosePanel(item.key)} onKeyDown={event => handleTabKeyDown(event, index)}>
          <span className="kd-tab-no">{item.no}</span><span className="kd-tab-copy"><strong>{item.label}</strong><small>{item.en}</small></span>{item.key === 'archive' && countsKnown && <span className="kd-tab-count">{reports.length}</span>}
        </button>)}
      </div>
      <span className="kd-sheet-footnote">KNOWLEDGE / {activeMeta.no}</span>
    </div>

    <div id="kd-sheet-panel" role="tabpanel" aria-labelledby={`kd-tab-${activeMeta.key}`} className="kd-sheet-panel">
      {panel === 'study' && <StudyChooser kind={studyKind} onChange={selectKind}/>}
      {auth === 'checking' && <div className="kd-studio-state" role="status"><span className="kd-loader-ring" aria-hidden="true"/><h3>正在确认研究空间权限…</h3><p>请稍等片刻。</p></div>}
      {auth === 'guest' && <AuthGate lookupError={lookupError} onAuthed={authed}/>}
      {auth === 'admin' && panel === 'study' && <ResearchStudio key={`studio-${studyKind}`} kind={studyKind} onReportArchived={handleReportArchived} onOpenPool={openArchive} onUnauthorized={() => { setAuth('guest'); setReports([]); setReportsPhase('idle'); }} resumeSessionId={resumeSessionId}/>}
      {auth === 'admin' && panel === 'archive' && <KnowledgePool phase={reportsPhase === 'idle' ? 'loading' : reportsPhase} reports={reports} error={reportsError} selectedId={selectedReportId} actionError={poolActionError} onSelect={id => { setPoolActionError(''); setSelectedReportId(id); }} onDelete={report => void deleteReport(report)} onRetry={() => setReportsAttempt(value => value + 1)} onStart={kind => onNavigate('study', kind)} onResume={resumeResearch}/>}
    </div>
    {toast && <div className="kd-toast kd-board-toast" role="status"><span aria-hidden="true">✓</span>{toast}</div>}
  </section>;
}
