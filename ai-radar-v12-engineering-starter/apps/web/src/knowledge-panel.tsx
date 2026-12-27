import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  CATEGORY_KEYS, CATEGORY_META, MAX_ATTRIBUTES, attributeKey, normalizeAttribute, splitSummary,
  type AiProviderInfo, type GeneratedKeywordProfile, type KnowledgeAttribute, type KnowledgeCategory, type KnowledgeEntry,
  type KnowledgeSkill, type KnowledgeSkillGuidance, type ResearchSource,
} from './knowledge';
import './knowledge-graph.css';

const inputDate = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const displayDate = (value: string) => value.replace(/-/g, '.');
type SortKey = 'name' | 'category' | 'appeared_on' | 'importance';

const EDIT_ERRORS: Record<string, string> = {
  invalid_name: '关键词名称须以英文开头；有通行中文译名时按「English中文」紧邻书写（如 Ontology本体），无直译的专名只写英文（如 Skydive），最多 80 个字符。',
  invalid_category: '请选择概念、技术或产品。',
  invalid_appeared_on: '请选择一个有效的出现日期。',
  invalid_summary: '请填写词条简介，最多 2000 个字符。',
  invalid_importance: '重要性权重必须是 1–100 的整数。',
  invalid_attributes: '属性格式无效，单个属性最多 40 个字符。',
  too_many_attributes: `最多添加 ${MAX_ATTRIBUTES} 个属性。`,
  name_conflict: '已存在同名的关键词，请换一个名称。',
  unauthorized: '登录已过期，请关闭后重新登录。',
};

function mergeAttributeDraft(current: string[], raw: string): { items: string[]; error?: string } {
  const next = [...current];
  const seen = new Set(next.map(attributeKey));
  for (const piece of raw.split(/[,，\n]/).map(normalizeAttribute).filter(Boolean)) {
    if (piece.length > 40) return { items: current, error: '单个属性最多 40 个字符。' };
    const key = attributeKey(piece);
    if (seen.has(key)) continue;
    if (next.length >= MAX_ATTRIBUTES) return { items: current, error: `最多添加 ${MAX_ATTRIBUTES} 个属性。` };
    next.push(piece);
    seen.add(key);
  }
  return { items: next };
}

function EntryEditor({ entry, catalog, onClose, onSaved, onUnauthorized }: {
  entry: KnowledgeEntry | null;
  catalog: KnowledgeAttribute[];
  onClose: () => void;
  onSaved: (mode: 'created' | 'updated') => void;
  onUnauthorized: () => void;
}) {
  const [name, setName] = useState(entry?.name ?? '');
  const [category, setCategory] = useState<KnowledgeCategory>(entry?.category ?? 'concept');
  const [appearedOn, setAppearedOn] = useState(entry?.appeared_on ?? inputDate());
  const [summary, setSummary] = useState(entry?.summary ?? '');
  const [importance, setImportance] = useState(entry?.importance ?? 50);
  const [attributes, setAttributes] = useState<string[]>(entry?.attributes ?? []);
  const [attributeInput, setAttributeInput] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiNotice, setAiNotice] = useState('');
  const [aiMode, setAiMode] = useState<AiProviderInfo['mode'] | null>(null);
  const [aiSources, setAiSources] = useState<ResearchSource[]>([]);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => nameRef.current?.focus(), 40);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) { event.preventDefault(); onClose(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { window.clearTimeout(timer); document.removeEventListener('keydown', onKeyDown); };
  }, [onClose, saving]);

  const selectedKeys = new Set(attributes.map(attributeKey));
  const filterText = attributeInput.split(/[,，]/).pop()?.trim().toLowerCase() ?? '';
  const suggestions = catalog.filter(item => !selectedKeys.has(item.key) &&
    (!filterText || item.name.toLowerCase().includes(filterText))).slice(0, filterText ? 20 : 12);

  function commitAttribute(raw = attributeInput, quiet = false) {
    if (!raw.trim()) { setAttributeInput(''); return; }
    const merged = mergeAttributeDraft(attributes, raw);
    if (merged.error) { if (!quiet) setError(merged.error); return; }
    setAttributes(merged.items);
    setAttributeInput('');
    if (!quiet) setError('');
  }

  function handleAttributeKey(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' || event.key === ',' || event.key === '，') {
      event.preventDefault();
      commitAttribute();
    } else if (event.key === 'Backspace' && !attributeInput && attributes.length) {
      setAttributes(attributes.slice(0, -1));
    }
  }

  async function generateProfile() {
    if (generating) return;
    const cleanName = name.normalize('NFKC').trim().replace(/\s+/g, ' ');
    setAiError('');
    setAiNotice('');
    setAiSources([]);
    if (!cleanName || cleanName.length > 80) { setAiError(EDIT_ERRORS.invalid_name); return; }
    setGenerating(true);
    try {
      const response = await fetch('/api/v1/kg/generate', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: cleanName, skillId: 'keyword-profile' }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 401) onUnauthorized();
        const messages: Record<string, string> = {
          name_conflict: '知识图谱中已存在同名关键词，请直接编辑它或换一个名称。',
          ai_not_configured: 'AI 服务尚未配置，请在 Worker 中设置 AI_API_KEY、AI_BASE_URL 与 AI_MODEL。',
          ai_demo_unavailable: '当前是本地演示模式，只内置了示例关键词 Mamba；为避免填入占位内容，其他关键词不会生成。请配置真实模型 API 密钥后重试，或继续手动填写。',
          ai_search_unavailable: '联网检索暂时不可用，本次没有调用模型，也没有修改字段。请稍后重试或继续手动填写。',
          ai_timeout: 'AI 生成超时，请稍后重试，或继续手动填写。',
          ai_unavailable: '无法连接 AI 服务，请检查网络后重试。',
          ai_upstream_error: 'AI 服务暂时不可用，请稍后重试。',
          ai_invalid_response: 'AI 服务返回了无法读取的响应，请重试。',
          ai_invalid_output: 'AI 返回的内容不符合结构化 Skill，请重试或调整 Skill 指令。',
          invalid_skill: '指定的结构化 Skill 无效。', skill_not_found: '找不到这个生成 Skill，请刷新后重试。',
        };
        setAiError(response.status === 401 ? '登录已过期，请关闭后重新登录。' : messages[payload?.error] ?? '生成失败，请稍后重试或手动填写。');
        return;
      }
      const profile = payload?.profile as GeneratedKeywordProfile | undefined;
      const valid = profile && typeof profile.name === 'string' && profile.name.trim().length > 0 && profile.name.length <= 80 && /^[A-Za-z0-9]/.test(profile.name) &&
        ['concept', 'technology', 'product'].includes(profile.category) &&
        typeof profile.appeared_on === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(profile.appeared_on) &&
        Number.isInteger(profile.importance) && profile.importance >= 1 && profile.importance <= 100 &&
        typeof profile.summary === 'string' && profile.summary.trim().length > 0 && profile.summary.length <= 2000 &&
        Array.isArray(profile.attributes) && profile.attributes.every(item => typeof item === 'string');
      if (!valid) { setAiError('AI 返回的内容不完整，请重试。'); return; }
      // Fill the generated fields, including the canonical bilingual display name. Everything remains ordinary
      // controlled form state and is editable/savable by hand.
      setName(profile.name);
      setCategory(profile.category);
      setAppearedOn(profile.appeared_on);
      setImportance(profile.importance);
      setSummary(profile.summary);
      setAttributes(profile.attributes.slice(0, MAX_ATTRIBUTES));
      setAttributeInput('');
      setError('');
      // Source links come from the search API. Keep only safe HTTP(S) URLs; titles remain untrusted text rendered by React.
      const sources: ResearchSource[] = Array.isArray(payload?.research?.sources)
        ? payload.research.sources.flatMap((source: { title?: unknown; url?: unknown; date?: unknown }) => {
          if (typeof source?.title !== 'string' || typeof source?.url !== 'string' || !/^https?:\/\//i.test(source.url)) return [];
          return [{ title: source.title || source.url, url: source.url, ...(typeof source.date === 'string' ? { date: source.date } : {}) }];
        }).slice(0, 8) : [];
      setAiMode(payload?.provider?.mode ?? null);
      setAiSources(sources);
      setAiNotice(payload?.provider?.mode === 'demo' ? '已填入本地演示内容，请核对并继续手动修改。' : sources.length ? `已联网检索 ${sources.length} 个来源并填入字段，可继续手动修改。` : '已填入下方栏目，可继续手动修改。');
    } catch {
      setAiError('无法连接知识图谱服务，请稍后重试或手动填写。');
    } finally { setGenerating(false); }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    const cleanName = name.normalize('NFKC').trim().replace(/\s+/g, ' ');
    if (!cleanName || cleanName.length > 80) { setError(EDIT_ERRORS.invalid_name); return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(appearedOn)) { setError(EDIT_ERRORS.invalid_appeared_on); return; }
    const cleanSummary = summary.replace(/\r\n?/g, '\n').trim();
    if (!cleanSummary || cleanSummary.length > 2000) { setError(EDIT_ERRORS.invalid_summary); return; }
    if (!Number.isInteger(importance) || importance < 1 || importance > 100) { setError(EDIT_ERRORS.invalid_importance); return; }
    const merged = mergeAttributeDraft(attributes, attributeInput);
    if (merged.error) { setError(merged.error); return; }
    setSaving(true); setError('');
    try {
      const response = await fetch(entry ? `/api/v1/kg/entries/${encodeURIComponent(entry.id)}` : '/api/v1/kg/entries', {
        method: entry ? 'PUT' : 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: cleanName, category, appeared_on: appearedOn, summary: cleanSummary, importance, attributes: merged.items }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 401) onUnauthorized();
        setError(response.status === 503 ? '管理密码尚未配置，请先完成 Worker 密钥设置。' :
          EDIT_ERRORS[payload?.error] ?? '保存失败，请稍后重试。');
        return;
      }
      onSaved(entry ? 'updated' : 'created');
    } catch {
      setError('无法连接知识图谱服务，请检查网络后重试。');
    } finally { setSaving(false); }
  }

  return <div className="kg-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !saving) onClose(); }}>
    <section className="kg-modal kg-editor" role="dialog" aria-modal="true" aria-labelledby="kg-editor-title">
      <header className="kg-modal-head">
        <div><p className="kg-modal-kicker">{entry ? 'EDIT ENTRY' : 'NEW ENTRY'}</p><h2 id="kg-editor-title">{entry ? '编辑关键词' : '新建关键词'}</h2></div>
        <button type="button" className="kg-icon-button" onClick={onClose} disabled={saving} aria-label="关闭编辑窗口">×</button>
      </header>
      <form className="kg-form" onSubmit={submit} noValidate>
        <div className="kg-field kg-field-wide kg-name-field">
          <div className="kg-name-label">
            <span>关键词名称 <small>NAME</small></span>
            <input id="kg-entry-name" ref={nameRef} value={name} onChange={event => { setName(event.target.value); setAiError(''); setAiNotice(''); setAiSources([]); }} maxLength={80} placeholder="English first：如 Ontology本体；无直译只写英文，如 Skydive" autoComplete="off" required/>
          </div>
          {!entry && <div className="kg-ai-generate">
            <button type="button" className={`kg-button kg-ai-button${generating ? ' is-generating' : ''}`} onClick={() => void generateProfile()} disabled={generating} aria-describedby="kg-ai-status">
              <span aria-hidden="true">✦</span><span>AI生成简介</span>
            </button>
            {generating && <span id="kg-ai-status" className="kg-ai-pending" role="status" aria-live="polite">正在生成....</span>}
            {!generating && aiNotice && <span id="kg-ai-status" className={`kg-ai-notice${aiMode === 'demo' ? ' is-demo' : ''}`} role="status">{aiNotice}{aiMode === 'demo' ? ' · 本地演示模式' : aiMode === 'live' ? ' · AI 草稿' : ''}</span>}
          </div>}
          {!entry && !generating && aiSources.length > 0 && <div className="kg-ai-sources" aria-label="本次生成的联网检索来源">
            <span className="kg-ai-sources-label"><svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.2"/><path d="M1.8 8h12.4M8 1.75c4 3.8 4 8.7 0 12.5M8 1.75c-4 3.8-4 8.7 0 12.5" fill="none" stroke="currentColor" strokeWidth="1.05"/></svg>联网检索 {aiSources.length}</span>
            <div className="kg-ai-source-links">{aiSources.slice(0, 4).map((source, index) => <a key={`${source.url}-${index}`} href={source.url} target="_blank" rel="noopener noreferrer" title={`${source.title}${source.date ? ` · ${source.date}` : ''}`}>{source.date && <time>{source.date}</time>}<span>{source.title}</span><b aria-hidden="true">↗</b></a>)}{aiSources.length > 4 && <span className="kg-ai-source-more" title={aiSources.slice(4).map(source => source.title).join('\n')}>+{aiSources.length - 4} 个来源</span>}</div>
          </div>}
          {!entry && aiError && <p className="kg-ai-error" role="alert">{aiError}</p>}
        </div>
        <div className="kg-field-row">
          <fieldset className="kg-field kg-category-field"><legend>类别 <small>CATEGORY · 三选一</small></legend>
            <div className="kg-category-options">{CATEGORY_KEYS.map(key => <label key={key} className={`kg-category-option tone-${key}${category === key ? ' is-selected' : ''}`}>
              <input type="radio" name="kg-category" value={key} checked={category === key} onChange={() => setCategory(key)}/><i aria-hidden="true"/><span><strong>{CATEGORY_META[key].label}</strong><small>{CATEGORY_META[key].en}</small></span>
            </label>)}</div>
          </fieldset>
          <label className="kg-field kg-date-field"><span>出现时间 <small>APPEARED ON</small></span><input type="date" value={appearedOn} min="1900-01-01" max="2100-12-31" onChange={event => setAppearedOn(event.target.value)} required/></label>
        </div>
        <div className="kg-field kg-field-wide kg-importance-field">
          <span>重要性权重 <small>IMPORTANCE · 1–100</small></span>
          <div className="kg-importance-editor">
            <span className="kg-importance-extreme">次要</span>
            <input id="kg-importance-range" type="range" min="1" max="100" step="1" value={importance} onChange={event => { setImportance(Number(event.target.value)); setError(''); }} aria-valuetext={`重要性 ${importance}`}/>
            <span className="kg-importance-extreme">重要</span>
            <input id="kg-importance-number" className="kg-importance-number" data-level={importance >= 80 ? 'high' : importance < 40 ? 'low' : 'normal'} type="number" min="1" max="100" step="1" value={importance} onChange={event => { const value = Number(event.target.value); if (Number.isFinite(value)) setImportance(Math.max(1, Math.min(100, Math.round(value)))); }} aria-label="重要性权重数值"/>
          </div>
          <p className="kg-field-help">50 为常规基准。权重越高，时间线里的字号越大；越低则越小。悬停关键词时，同属性词条会用白色虚线串联。</p>
        </div>
        <label className="kg-field kg-field-wide"><span>词条简介 <small>SUMMARY</small><em>{summary.length} / 2000</em></span><textarea value={summary} onChange={event => setSummary(event.target.value)} rows={6} maxLength={2000} placeholder="用第一段写一句话简介；空一行后可以继续写详细解释。时间线悬停显示第一段，点击卡片显示完整内容。" required/></label>
        <div className="kg-field kg-field-wide">
          <span>属性 <small>ATTRIBUTES · 可添加多个，同名属性会关联词条</small><em>{attributes.length} / {MAX_ATTRIBUTES}</em></span>
          <div className="kg-token-box" onClick={() => document.getElementById('kg-attribute-input')?.focus()}>
            {attributes.map(attribute => <span className="kg-token" key={attributeKey(attribute)}>{attribute}<button type="button" onClick={event => { event.stopPropagation(); setAttributes(attributes.filter(item => attributeKey(item) !== attributeKey(attribute))); }} aria-label={`移除属性 ${attribute}`}>×</button></span>)}
            <input id="kg-attribute-input" value={attributeInput} onChange={event => setAttributeInput(event.target.value)} onKeyDown={handleAttributeKey} onBlur={() => commitAttribute(attributeInput, true)} maxLength={150} placeholder={attributes.length ? '继续添加…' : '输入属性，按 Enter 或逗号确认，例如：Agent、开源、多模态'} autoComplete="off"/>
          </div>
          {suggestions.length > 0 && <div className="kg-attribute-suggest"><span>已有属性，点击复用</span><div>{suggestions.map(item => <button type="button" key={item.id} onClick={() => { const merged = mergeAttributeDraft(attributes, item.name); if (merged.error) setError(merged.error); else { setAttributes(merged.items); setAttributeInput(''); setError(''); } }}><i aria-hidden="true">＋</i>{item.name}<small>{item.count}</small></button>)}</div></div>}
        </div>
        {error && <p className="kg-form-error" role="alert">{error}</p>}
        <footer className="kg-modal-foot">
          <p><kbd>Enter</kbd> 添加属性 · <kbd>Esc</kbd> 关闭</p>
          <div><button type="button" className="kg-button kg-button-quiet" onClick={onClose} disabled={saving}>取消</button><button type="submit" className="kg-button kg-button-primary" disabled={saving}>{saving ? '保存中…' : entry ? '保存修改' : '保存并加入时间线'}</button></div>
        </footer>
      </form>
    </section>
  </div>;
}

function DeleteDialog({ entry, onClose, onDeleted, onUnauthorized, onError }: {
  entry: KnowledgeEntry;
  onClose: () => void;
  onDeleted: (entry: KnowledgeEntry) => void;
  onUnauthorized: () => void;
  onError: (message: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    cancelRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape' && !busy) { event.preventDefault(); onClose(); } };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [busy, onClose]);

  async function remove() {
    if (busy) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/v1/kg/entries/${encodeURIComponent(entry.id)}`, { method: 'DELETE' });
      if (response.ok) { onDeleted(entry); return; }
      if (response.status === 401) { onUnauthorized(); onClose(); return; }
      onError(response.status === 404 ? '这个词条已经不存在。' : '删除失败，请稍后重试。');
      onClose();
    } catch { onError('无法连接知识图谱服务，请稍后重试。'); onClose(); }
    finally { setBusy(false); }
  }

  return <div className="kg-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !busy) onClose(); }}>
    <section className="kg-modal kg-delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby="kg-delete-title" aria-describedby="kg-delete-desc">
      <span className="kg-delete-mark" aria-hidden="true">×</span>
      <p className="kg-modal-kicker">REMOVE ENTRY</p>
      <h2 id="kg-delete-title">删除「{entry.name}」？</h2>
      <p id="kg-delete-desc">词条会立即从知识图谱和时间线中移除，只属于它的属性也会被清理；已经与其他词条共用的属性会保留。此操作不可撤销。</p>
      <footer className="kg-modal-foot"><span/><div><button ref={cancelRef} type="button" className="kg-button kg-button-quiet" onClick={onClose} disabled={busy}>保留</button><button type="button" className="kg-button kg-button-danger" onClick={() => void remove()} disabled={busy}>{busy ? '删除中…' : '确认删除'}</button></div></footer>
    </section>
  </div>;
}

const SKILL_FIELD_META: { key: keyof KnowledgeSkillGuidance; label: string; hint: string }[] = [
  { key: 'category', label: '类别判断', hint: 'concept / technology / product 三选一' },
  { key: 'appeared_on', label: '出现日期', hint: '真实日期 · 不晚于今天' },
  { key: 'importance', label: '重要性标尺', hint: '整数 1–100 · 50 为基准' },
  { key: 'summary', label: '简介写法', hint: '第一段导语 + 第二段解释' },
  { key: 'attributes', label: '属性标签', hint: '复用已有词表 · 去重 · 规范大小写' },
];

type SkillDraft = Pick<KnowledgeSkill, 'name' | 'description' | 'instructions' | 'guidance'>;
const draftFromSkill = (skill: KnowledgeSkill): SkillDraft => ({ name: skill.name, description: skill.description, instructions: skill.instructions, guidance: { ...skill.guidance } });

function SkillBrowser({ onClose, onUnauthorized }: { onClose: () => void; onUnauthorized: () => void }) {
  const [phase, setPhase] = useState<'loading' | 'error' | 'ready'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [items, setItems] = useState<KnowledgeSkill[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [draft, setDraft] = useState<SkillDraft | null>(null);
  const [provider, setProvider] = useState<AiProviderInfo | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const selected = items.find(item => item.id === selectedId) ?? null;
  const dirty = Boolean(selected && draft && JSON.stringify(draft) !== JSON.stringify(draftFromSkill(selected)));

  useEffect(() => {
    const controller = new AbortController();
    setPhase('loading'); setError('');
    (async () => {
      try {
        const response = await fetch('/api/v1/kg/skills', { cache: 'no-store', signal: controller.signal });
        if (response.status === 401) { onUnauthorized(); return; }
        const payload = await response.json().catch(() => ({}));
        if (!response.ok || !Array.isArray(payload?.items)) throw new Error('skills unavailable');
        if (controller.signal.aborted) return;
        setItems(payload.items); setProvider(payload.provider ?? null);
        const first = payload.items[0] as KnowledgeSkill | undefined;
        if (first) { setSelectedId(first.id); setDraft(draftFromSkill(first)); }
        setPhase('ready');
      } catch { if (!controller.signal.aborted) setPhase('error'); }
    })();
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape' && !saving) { event.preventDefault(); onClose(); } };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose, saving]);

  const selectSkill = (skill: KnowledgeSkill) => { setSelectedId(skill.id); setDraft(draftFromSkill(skill)); setError(''); setNotice(''); };
  const patch = (change: Partial<SkillDraft>) => { setDraft(current => current ? { ...current, ...change } : current); setNotice(''); setError(''); };
  const patchGuidance = (key: keyof KnowledgeSkillGuidance, value: string) => { setDraft(current => current ? { ...current, guidance: { ...current.guidance, [key]: value } } : current); setNotice(''); setError(''); };

  async function saveSkill() {
    if (!draft || !selected || saving) return;
    setSaving(true); setError(''); setNotice('');
    try {
      const response = await fetch(`/api/v1/kg/skills/${encodeURIComponent(selected.id)}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(draft) });
      if (response.status === 401) { onUnauthorized(); return; }
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const reasons: Record<string, string> = {
          invalid_skill_name: '技能名称不能为空，且不超过 80 个字符。', invalid_skill_description: '技能说明不能为空，且不超过 300 个字符。',
          invalid_skill_instructions: '系统指令需为 20–8000 个字符。', invalid_skill_guidance: '每个字段指引不能为空，需为 5–1200 个字符。',
          skill_not_found: '这个 Skill 已不存在，请重新加载。',
        };
        setError(reasons[payload?.error] ?? '保存 Skill 失败，请稍后重试。'); return;
      }
      const updated = payload.item as KnowledgeSkill;
      setItems(current => current.map(item => item.id === updated.id ? updated : item));
      setDraft(draftFromSkill(updated)); setProvider(payload.provider ?? provider);
      setNotice(`已保存 v${updated.version}。下一次点击 AI生成简介 时会立即使用这份新定义。`);
    } catch { setError('无法连接知识图谱服务，请稍后重试。'); }
    finally { setSaving(false); }
  }

  const providerLabel = provider?.mode === 'live' ? `已连接真实模型 · ${provider.model}` : provider?.mode === 'demo' ? '本地演示模式 · 非真实模型' : '尚未配置 AI 服务';
  return <div className="kg-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !saving) onClose(); }}>
    <section className="kg-modal kg-skill-modal" role="dialog" aria-modal="true" aria-labelledby="kg-skill-title">
      <header className="kg-modal-head">
        <div><p className="kg-modal-kicker">AI SKILLS · STRUCTURED GENERATION</p><h2 id="kg-skill-title">AI 生成技能</h2></div>
        <button type="button" className="kg-icon-button" onClick={onClose} disabled={saving} aria-label="关闭 AI 技能窗口">×</button>
      </header>
      {phase === 'loading' && <div className="kg-skill-state" role="status"><span className="kg-loader" aria-hidden="true"/><p>正在读取结构化 Skill…</p></div>}
      {phase === 'error' && <div className="kg-skill-state" role="alert"><span className="kg-state-mark" aria-hidden="true">!</span><p>无法读取 AI 技能，请确认 0013 迁移和 Worker 已启用。</p><button type="button" className="kg-button kg-button-quiet" onClick={() => setAttempt(value => value + 1)}>重新加载</button></div>}
      {phase === 'ready' && draft && selected && <>
        <div className="kg-skill-layout">
          <aside className="kg-skill-sidebar" aria-label="可用生成技能">
            <p className="kg-skill-list-title">可用技能 <small>{items.length}</small></p>
            {items.map(skill => <button type="button" key={skill.id} className={`kg-skill-card${skill.id === selectedId ? ' is-selected' : ''}`} aria-pressed={skill.id === selectedId} onClick={() => selectSkill(skill)}>
              <span className="kg-skill-spark" aria-hidden="true">✦</span><span><strong>{skill.name}</strong><small>{skill.id} · v{skill.version}</small></span>
            </button>)}
            <div className={`kg-provider-status is-${provider?.mode ?? 'unconfigured'}`}><i aria-hidden="true"/><div><strong>生成服务</strong><span>{providerLabel}</span></div></div>
            {provider?.mode === 'demo' && <p className="kg-provider-note">当前本地预览未配置真实模型密钥，只内置示例关键词 Mamba 用于验证界面。输入其他关键词会明确提示无法生成，不会填入任何占位或伪造内容。配置 AI_API_KEY 后即可真实生成任意关键词。</p>}
            {provider?.mode === 'live' && <p className="kg-provider-note is-live">真实模型通过 OpenAI-compatible Chat Completions 调用；下方 Skill 的指令与字段指引会进入本次请求的 system prompt。</p>}
            {provider?.mode === 'unconfigured' && <p className="kg-provider-note is-warning">Worker 尚未配置 AI_API_KEY。请设置真实兼容服务，或仅在本地显式启用 AI_DEMO_MODE。</p>}
          </aside>
          <div className="kg-skill-detail">
            <div className="kg-skill-detail-head"><div><p className="kg-modal-kicker">EDITABLE SKILL DEFINITION</p><h3>{draft.name || '未命名技能'} <span>v{selected.version}</span></h3></div><span className={`kg-skill-dirty${dirty ? ' is-dirty' : ''}`}>{dirty ? '有未保存修改' : '已保存'}</span></div>
            <div className="kg-skill-basics">
              <label className="kg-field"><span>技能名称 <small>SKILL NAME</small></span><input value={draft.name} onChange={event => patch({ name: event.target.value })} maxLength={80} autoComplete="off"/></label>
              <label className="kg-field"><span>技能说明 <small>DESCRIPTION</small></span><textarea rows={2} value={draft.description} onChange={event => patch({ description: event.target.value })} maxLength={300}/></label>
            </div>
            <label className="kg-field"><span>系统指令 · 角色、原则与边界 <small>SYSTEM INSTRUCTIONS</small><em>{draft.instructions.length} / 8000</em></span><textarea rows={6} value={draft.instructions} onChange={event => patch({ instructions: event.target.value })} maxLength={8000}/></label>
            <fieldset className="kg-skill-guidance">
              <legend>结构化字段指引 <small>FIELD GUIDANCE · 每个字段单独生效</small></legend>
              <p>模型必须按固定 JSON 契约返回；这里决定它如何判断类别、日期、权重、简介与属性。修改并保存后，下一次生成立即使用新版本。</p>
              <div className="kg-skill-guidance-grid">
                {SKILL_FIELD_META.map(meta => <label className="kg-field" key={meta.key}><span><code>{meta.key}</code><b>{meta.label}</b><small>{meta.hint}</small></span><textarea rows={4} value={draft.guidance[meta.key]} onChange={event => patchGuidance(meta.key, event.target.value)} maxLength={1200}/></label>)}
              </div>
            </fieldset>
            <div className="kg-skill-contract"><span>固定输出结构 <small>OUTPUT CONTRACT</small></span><div><code>name</code><em>English在前 · 中文可选后缀</em><code>category</code><em>concept | technology | product</em><code>appeared_on</code><em>YYYY-MM-DD · ≤ 今天</em><code>importance</code><em>integer · 1–100</em><code>summary</code><em>1–2000 chars · 推荐两段</em><code>attributes</code><em>1–12 × 1–40 chars · 去重</em></div></div>
            {error && <p className="kg-form-error" role="alert">{error}</p>}
            {notice && <p className="kg-skill-saved-note" role="status"><i aria-hidden="true"/>{notice}</p>}
          </div>
        </div>
        <footer className="kg-modal-foot kg-skill-footer">
          <p>Skill 版本 <strong>v{selected.version}</strong> · 仅保存后生效 · 生成结果不会自动入库</p>
          <div><button type="button" className="kg-button kg-button-quiet" onClick={onClose} disabled={saving}>关闭</button><button type="button" className="kg-button kg-button-quiet" onClick={() => { selectSkill(selected); }} disabled={saving || !dirty}>还原修改</button><button type="button" className="kg-button kg-button-primary" onClick={() => void saveSkill()} disabled={saving || !dirty}>{saving ? '保存中…' : '保存 Skill'}</button></div>
        </footer>
      </>}
    </section>
  </div>;
}

export function KnowledgePanel() {
  const [entries, setEntries] = useState<KnowledgeEntry[]>([]);
  const [attributes, setAttributes] = useState<KnowledgeAttribute[]>([]);
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [auth, setAuth] = useState<'checking' | 'guest' | 'admin'>('checking');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | KnowledgeCategory>('all');
  const [selectedAttributes, setSelectedAttributes] = useState<string[]>([]);
  const [sort, setSort] = useState<{ key: SortKey; direction: 'asc' | 'desc' }>({ key: 'appeared_on', direction: 'desc' });
  const [editing, setEditing] = useState<KnowledgeEntry | null | undefined>(undefined);
  const [deleting, setDeleting] = useState<KnowledgeEntry | null>(null);
  const [toast, setToast] = useState('');
  const [password, setPassword] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [skillOpen, setSkillOpen] = useState(false);
  const pickerRef = useRef<HTMLDetailsElement>(null);

  const reloadKnowledge = useCallback(async () => {
    const [entriesResponse, attributesResponse] = await Promise.all([
      fetch('/api/v1/kg/entries', { cache: 'no-store' }), fetch('/api/v1/kg/attributes', { cache: 'no-store' }),
    ]);
    if (!entriesResponse.ok || !attributesResponse.ok) throw new Error('Knowledge graph unavailable');
    const [entriesPayload, attributesPayload] = await Promise.all([entriesResponse.json(), attributesResponse.json()]);
    if (!Array.isArray(entriesPayload?.items) || !Array.isArray(attributesPayload?.items)) throw new Error('Invalid response');
    setEntries(entriesPayload.items);
    setAttributes(attributesPayload.items);
  }, []);

  useEffect(() => {
    let active = true;
    setPhase('loading');
    (async () => {
      try {
        await reloadKnowledge();
        const response = await fetch('/api/v1/kg/session', { cache: 'no-store' });
        const session = response.ok ? await response.json() : { authenticated: false };
        if (!active) return;
        setAuth(session.authenticated ? 'admin' : 'guest');
        setPhase('ready');
      } catch { if (active) { setPhase('error'); setAuth('guest'); } }
    })();
    return () => { active = false; };
  }, [reloadKnowledge, attempt]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const closePicker = (event: PointerEvent) => {
      const picker = pickerRef.current;
      if (picker?.open && event.target instanceof Node && !picker.contains(event.target)) picker.open = false;
    };
    document.addEventListener('pointerdown', closePicker);
    return () => document.removeEventListener('pointerdown', closePicker);
  }, []);

  useEffect(() => {
    const valid = new Set(attributes.map(item => item.key));
    setSelectedAttributes(current => {
      const next = current.filter(key => valid.has(key));
      return next.length === current.length ? current : next;
    });
  }, [attributes]);

  const attributeNames = useMemo(() => new Map(attributes.map(item => [item.key, item.name])), [attributes]);
  const categoryCounts = useMemo(() => {
    const counts: Record<KnowledgeCategory, number> = { concept: 0, technology: 0, product: 0 };
    for (const entry of entries) counts[entry.category] += 1;
    return counts;
  }, [entries]);
  const filtered = useMemo(() => {
    const needle = query.normalize('NFKC').trim().toLowerCase();
    return entries.filter(entry => {
      if (category !== 'all' && entry.category !== category) return false;
      if (selectedAttributes.length) {
        const keys = new Set(entry.attributes.map(attributeKey));
        if (!selectedAttributes.every(key => keys.has(key))) return false;
      }
      if (needle && !`${entry.name} ${entry.summary} ${entry.attributes.join(' ')} ${CATEGORY_META[entry.category].label}`.toLowerCase().includes(needle)) return false;
      return true;
    }).sort((a, b) => {
      let compared = 0;
      if (sort.key === 'appeared_on') compared = a.appeared_on.localeCompare(b.appeared_on) || a.name.localeCompare(b.name, 'zh-CN');
      else if (sort.key === 'name') compared = a.name.localeCompare(b.name, 'zh-CN');
      else if (sort.key === 'importance') compared = a.importance - b.importance || a.name.localeCompare(b.name, 'zh-CN');
      else compared = CATEGORY_META[a.category].order - CATEGORY_META[b.category].order || a.name.localeCompare(b.name, 'zh-CN');
      return compared * (sort.direction === 'asc' ? 1 : -1);
    });
  }, [entries, category, selectedAttributes, query, sort]);

  const toggleAttribute = (key: string) => setSelectedAttributes(current => current.includes(key) ? current.filter(item => item !== key) : [...current, key]);
  const clearFilters = () => { setQuery(''); setCategory('all'); setSelectedAttributes([]); };
  const toggleSort = (key: SortKey) => setSort(current => current.key === key
    ? { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
    : { key, direction: key === 'appeared_on' || key === 'importance' ? 'desc' : 'asc' });
  const sortHeader = (key: SortKey, label: string, icon: string, iconClass: string) => <th scope="col" aria-sort={sort.key === key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
    <button type="button" className={`kg-th-sort${sort.key === key ? ' is-sorted' : ''}`} onClick={() => toggleSort(key)} title={`按${label}排序`}>
      <span className={`kg-field-type ${iconClass}`} aria-hidden="true">{icon}</span><span>{label}</span><i aria-hidden="true">{sort.key === key ? sort.direction === 'asc' ? '↑' : '↓' : '↕'}</i>
    </button>
  </th>;

  async function login(event: FormEvent) {
    event.preventDefault();
    if (!password || loginBusy) return;
    setLoginBusy(true); setLoginError('');
    try {
      const response = await fetch('/api/v1/kg/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }) });
      if (response.ok) { setAuth('admin'); setPassword(''); setToast('管理员已登录，现在可以编辑知识图谱'); }
      else if (response.status === 401) setLoginError('密码不正确，请重试。');
      else if (response.status === 503) setLoginError('尚未配置管理密码。');
      else setLoginError('登录失败，请稍后重试。');
    } catch { setLoginError('无法连接知识图谱服务。'); }
    finally { setLoginBusy(false); }
  }

  async function logout() {
    try { await fetch('/api/v1/kg/logout', { method: 'POST' }); } catch { /* local state still becomes read-only */ }
    setAuth('guest'); setEditing(undefined); setDeleting(null); setToast('已退出管理员模式');
  }

  async function handleSaved(mode: 'created' | 'updated') {
    setEditing(undefined); setToast(mode === 'created' ? '词条已创建，正在时间线中生效' : '修改已保存，时间线已同步');
    try { await reloadKnowledge(); } catch { setToast('保存成功，但列表刷新失败，请手动刷新页面'); }
  }

  async function handleDeleted(entry: KnowledgeEntry) {
    setDeleting(null); setToast(`已删除「${entry.name}」`);
    try { await reloadKnowledge(); } catch { setEntries(current => current.filter(item => item.id !== entry.id)); }
  }

  if (phase === 'loading') return <section className="knowledge-panel kg-state-page" aria-busy="true"><span className="kg-loader" aria-hidden="true"/><p>正在加载知识图谱…</p></section>;
  if (phase === 'error') return <section className="knowledge-panel kg-state-page" role="alert"><span className="kg-state-mark">!</span><h1>知识图谱暂时不可用</h1><p>无法读取词条和属性。请确认 staging API 已完成部署并启用了新的 D1 迁移。</p><button type="button" className="kg-button kg-button-primary" onClick={() => setAttempt(value => value + 1)}>重新加载</button></section>;

  const filtersActive = Boolean(query.trim() || category !== 'all' || selectedAttributes.length);
  return <section className="knowledge-panel" aria-labelledby="kg-title">
    <header className="kg-heading">
      <div>
        <p className="kg-eyebrow"><i aria-hidden="true"/> KNOWLEDGE GRAPH · CONTROL ROOM</p>
        <h1 id="kg-title">知识图谱</h1>
        <p className="kg-subtitle">定义时间线里的关键词、出现时间、简介与属性。这里保存的每个词条都会实时驱动入口动效，不再有静态副本。</p>
      </div>
      <div className="kg-heading-actions">
        <a className="kg-preview-link" href="/">预览时间线 <span aria-hidden="true">↗</span></a>
        {auth === 'admin' ? <>
          <span className="kg-session"><i aria-hidden="true"/>管理员模式</span>
          <button type="button" className="kg-button kg-button-quiet kg-skill-open" onClick={() => setSkillOpen(true)} aria-haspopup="dialog" title="浏览和修改结构化 AI 生成技能"><span aria-hidden="true">✦</span> AI Skill</button>
          <button type="button" className="kg-button kg-button-quiet" onClick={() => { setSkillOpen(false); void logout(); }}>退出</button>
          <button type="button" className="kg-button kg-button-primary" onClick={() => { setPassword(''); setLoginError(''); setEditing(null); }}><span aria-hidden="true">＋</span> 新建词条</button>
        </> : auth === 'guest' ? <form className="kg-login" onSubmit={login}>
          <label htmlFor="kg-password">管理员密码</label>
          <div><input id="kg-password" type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="输入后解锁编辑" autoComplete="current-password"/><button type="submit" className="kg-button kg-button-primary" disabled={loginBusy || !password}>{loginBusy ? '验证中…' : '登录编辑'}</button></div>
          {loginError && <p role="alert">{loginError}</p>}
        </form> : <span className="kg-session kg-session-checking">正在检查编辑权限…</span>}
      </div>
    </header>

    {auth === 'guest' && <div className="kg-readonly-note"><span aria-hidden="true">◇</span><p><strong>只读浏览</strong>　你可以查看和筛选全部词条；输入管理员密码后可以新建、编辑和删除。</p></div>}

    <div className="kg-stats" aria-label="知识图谱统计">
      <div className="kg-stat kg-stat-total"><span>全部词条</span><strong>{entries.length}</strong><small>当前显示 {filtered.length} 个</small></div>
      {CATEGORY_KEYS.map(key => <div className={`kg-stat tone-${key}`} key={key}><span><i aria-hidden="true"/>{CATEGORY_META[key].label}<small>{CATEGORY_META[key].en}</small></span><strong>{categoryCounts[key]}</strong><small>{entries.length ? Math.round(categoryCounts[key] / entries.length * 100) : 0}% of graph</small></div>)}
      <div className="kg-stat kg-stat-attrs"><span>可复用属性<small>ATTRIBUTES</small></span><strong>{attributes.length}</strong><small>多选时要求同时具备</small></div>
    </div>

    <div className="kg-toolbar">
      <label className="kg-search"><span aria-hidden="true"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg></span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜索关键词、简介或属性…" aria-label="搜索知识图谱"/></label>
      <div className="kg-category-tabs" role="group" aria-label="按类别筛选">
        <button type="button" className={category === 'all' ? 'is-active' : ''} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>全部<small>{entries.length}</small></button>
        {CATEGORY_KEYS.map(key => <button type="button" key={key} className={`tone-${key}${category === key ? ' is-active' : ''}`} aria-pressed={category === key} onClick={() => setCategory(key)}><i aria-hidden="true"/>{CATEGORY_META[key].label}<small>{categoryCounts[key]}</small></button>)}
      </div>
      <details className="kg-attribute-picker" ref={pickerRef}>
        <summary><span><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M2 3h12L9.5 8.2v4.3l-3 1.3V8.2z" strokeLinejoin="round"/></svg>属性筛选</span>{selectedAttributes.length > 0 && <b>{selectedAttributes.length}</b>}</summary>
        <div className="kg-attribute-menu">
          <div className="kg-attribute-menu-head"><strong>按属性关联词条</strong><small>{selectedAttributes.length > 1 ? `同时具备已选的 ${selectedAttributes.length} 个属性` : '选择一个或多个属性'}</small></div>
          <div className="kg-attribute-options">
            {attributes.map(item => <label key={item.id} className={selectedAttributes.includes(item.key) ? 'is-selected' : ''}><input type="checkbox" checked={selectedAttributes.includes(item.key)} onChange={() => toggleAttribute(item.key)}/><span>{item.name}</span><small>{item.count}</small></label>)}
          </div>
          <div className="kg-attribute-menu-foot"><span>共 {attributes.length} 个属性</span>{selectedAttributes.length > 0 && <button type="button" onClick={() => setSelectedAttributes([])}>清空已选</button>}</div>
        </div>
      </details>
      {filtersActive && <button type="button" className="kg-clear" onClick={clearFilters}>× 清除筛选</button>}
    </div>

    {(selectedAttributes.length > 0 || filtersActive) && <div className="kg-filter-summary">
      <span>筛选结果 <strong>{filtered.length}</strong> / {entries.length}</span>
      {selectedAttributes.map(key => <button type="button" key={key} className="kg-active-filter" onClick={() => toggleAttribute(key)}>{attributeNames.get(key) ?? key}<i aria-hidden="true">×</i></button>)}
      {selectedAttributes.length > 1 && <small>满足全部所选属性</small>}
    </div>}

    {filtered.length === 0 ? <div className="kg-empty">
      <span aria-hidden="true">{entries.length ? '⌕' : '＋'}</span>
      <h2>{entries.length ? '没有匹配的关键词' : '知识图谱还是空的'}</h2>
      <p>{entries.length ? '换一个关键词，或清除类别、属性筛选后再看看。' : auth === 'admin' ? '新建第一个词条，它会立即出现在时间线和属性筛选器中。' : '登录管理员后，可以创建第一个词条。'}</p>
      {filtersActive ? <button type="button" className="kg-button kg-button-quiet" onClick={clearFilters}>清除全部筛选</button> : auth === 'admin' ? <button type="button" className="kg-button kg-button-primary" onClick={() => setEditing(null)}>＋ 新建第一个词条</button> : null}
    </div> : <div className="kg-table-shell" aria-live="polite">
      <div className="kg-table-scroll">
        <table className={`kg-table${auth === 'admin' ? ' has-actions' : ''}`} aria-label="知识图谱关键词清单">
          <colgroup>
            <col className="kg-col-name"/><col className="kg-col-category"/><col className="kg-col-importance"/><col className="kg-col-date"/><col className="kg-col-attrs"/><col className="kg-col-summary"/>{auth === 'admin' && <col className="kg-col-actions"/>}
          </colgroup>
          <thead>
            <tr>
              {sortHeader('name', '关键词', 'Aa', 'is-text')}
              {sortHeader('category', '类别', '◉', 'is-select')}
              {sortHeader('importance', '重要性', '▲', 'is-weight')}
              {sortHeader('appeared_on', '出现时间', '▦', 'is-date')}
              <th scope="col"><div className="kg-th"><span className="kg-field-type is-tags" aria-hidden="true">#</span><span>属性</span></div></th>
              <th scope="col"><div className="kg-th"><span className="kg-field-type is-long" aria-hidden="true">≡</span><span>词条简介</span></div></th>
              {auth === 'admin' && <th scope="col"><div className="kg-th kg-th-actions">操作</div></th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map(entry => {
              const summary = splitSummary(entry.summary);
              const flatSummary = entry.summary.replace(/\s+/g, ' ').trim();
              return <tr className={`kg-row tone-${entry.category}`} key={entry.id}>
                <th scope="row" className="kg-cell-name"><span className="kg-row-pin" aria-hidden="true"/><span className="kg-row-title" title={entry.name}>{entry.name}</span></th>
                <td><span className="kg-category-pill"><i aria-hidden="true"/>{CATEGORY_META[entry.category].label}</span></td>
                <td><div className={`kg-importance-cell${entry.importance >= 80 ? ' is-high' : entry.importance < 40 ? ' is-low' : ''}`} title={`重要性权重 ${entry.importance} / 100`}><span aria-hidden="true"><i style={{ width: `${entry.importance}%` }}/></span><strong>{entry.importance}</strong></div></td>
                <td><time className="kg-cell-date" dateTime={entry.appeared_on}>{displayDate(entry.appeared_on)}</time></td>
                <td>{entry.attributes.length > 0 ? <div className="kg-table-attrs" aria-label="属性">{entry.attributes.map(attribute => {
                  const key = attributeKey(attribute);
                  return <button type="button" key={key} className={selectedAttributes.includes(key) ? 'is-active' : ''} aria-pressed={selectedAttributes.includes(key)} onClick={() => toggleAttribute(key)} title={`筛选同时具备「${attribute}」的词条`}>{attribute}</button>;
                })}</div> : <span className="kg-cell-empty">—</span>}</td>
                <td><p className="kg-table-summary" title={flatSummary}>{summary.lead}</p></td>
                {auth === 'admin' && <td><div className="kg-table-actions">
                  <button type="button" className="kg-button kg-button-quiet kg-edit" onClick={() => setEditing(entry)} aria-label={`编辑 ${entry.name}`}><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="m10.8 2.4 2.8 2.8-7.7 7.7-3.4.6.6-3.4zM9.4 3.8l2.8 2.8" strokeLinejoin="round"/></svg>编辑</button>
                  <button type="button" className="kg-button kg-button-quiet kg-delete" onClick={() => setDeleting(entry)} aria-label={`删除 ${entry.name}`}><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M2.5 4.2h11M6 4.2V2.8h4v1.4M4 4.2l.7 9h6.6l.7-9M6.5 6.8v4M9.5 6.8v4" strokeLinecap="round" strokeLinejoin="round"/></svg>删除</button>
                </div></td>}
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      <footer className="kg-table-footer"><span><strong>{filtered.length}</strong> 条记录{filtered.length !== entries.length && <>，共 {entries.length} 条</>}</span><span>点击列名排序 · 点击属性标签联动筛选{auth === 'admin' ? ' · 行内可编辑 / 删除' : ''}</span></footer>
    </div>}

    {skillOpen && auth === 'admin' && <SkillBrowser onClose={() => setSkillOpen(false)} onUnauthorized={() => { setSkillOpen(false); setAuth('guest'); }}/>}
    {editing !== undefined && <EntryEditor key={editing?.id ?? 'new'} entry={editing} catalog={attributes} onClose={() => setEditing(undefined)} onSaved={mode => void handleSaved(mode)} onUnauthorized={() => setAuth('guest')}/>}
    {deleting && <DeleteDialog entry={deleting} onClose={() => setDeleting(null)} onDeleted={entry => void handleDeleted(entry)} onUnauthorized={() => setAuth('guest')} onError={message => setToast(message)}/>}
    {toast && <div className="kg-toast" role="status" aria-live="polite"><i aria-hidden="true"/>{toast}</div>}
  </section>;
}
