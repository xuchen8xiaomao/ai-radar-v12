import type { ChangeEvent } from 'react';
import type {
  ProductFigureSection, ResearchKind, ResearchReportData, ResearchReportFigure, ResearchSource, TechnologyFigureSection,
} from './research';

/**
 * Structured editor for an unarchived report draft. It edits the same typed JSON stored in kr_reports.data_json;
 * sourceIds are preserved untouched. Saving goes through PUT /reports/:id, which re-validates the full contract.
 */
type EditorProps = {
  kind: ResearchKind;
  value: ResearchReportData;
  sources: ResearchSource[];
  onChange: (next: ResearchReportData) => void;
};

const FIELD_LABELS: Record<string, string> = {
  title: '报告标题', subject: '研究对象', oneLiner: '一句话核心判断', overview: '概览', problem: '问题与背景', context: '背景与时机', statement: '核心问题',
  targetUsers: '目标用户', segment: '用户细分', need: '关键需求', coreFeatures: '核心功能', name: '名称', description: '说明',
  businessModel: '商业模式', summary: '概述', revenueStreams: '可见收入来源', differentiation: '差异与壁垒', strengths: '优势与积极信号',
  risks: '风险与短板', conclusion: '综合判断', openQuestions: '待验证的问题', coreIdea: '核心思想', principles: '关键机制',
  keyConcepts: '必懂概念', term: '术语', explanation: '解释', applications: '真实应用', scenario: '应用场景', value: '价值或例子',
  limitations: '局限与边界', misconceptions: '常见误解', myth: '误解', reality: '更准确的理解', takeaways: '学习成果',
  nextQuestions: '继续探索', tags: '主题标签', figures: '报告配图',
};
const SHORT_FIELDS = new Set(['title', 'subject', 'oneLiner', 'name', 'term', 'segment', 'myth', 'scenario', 'tags']);
const STRING_ARRAY_LIMITS: Record<string, [number, number]> = {
  revenueStreams: [0, 4], differentiation: [1, 5], strengths: [2, 5], risks: [2, 5], openQuestions: [1, 6],
  limitations: [2, 5], takeaways: [3, 6], nextQuestions: [1, 6], tags: [2, 8],
};
const OBJECT_ARRAY_LIMITS: Record<string, [number, number]> = {
  targetUsers: [1, 5], coreFeatures: [1, 6], principles: [1, 6], keyConcepts: [2, 8], applications: [1, 5], misconceptions: [1, 4],
};
const OBJECT_DEFAULTS: Record<string, Record<string, string>> = {
  targetUsers: { segment: '', need: '' }, coreFeatures: { name: '', description: '' }, principles: { name: '', explanation: '' },
  keyConcepts: { term: '', explanation: '' }, applications: { scenario: '', value: '' }, misconceptions: { myth: '', reality: '' },
};

const PRODUCT_SECTIONS: { value: ProductFigureSection; label: string }[] = [
  { value: 'overview', label: '01 产品概览' }, { value: 'problem', label: '02 问题与机会' }, { value: 'targetUsers', label: '03 目标用户' },
  { value: 'coreFeatures', label: '04 核心功能' }, { value: 'businessModel', label: '05 商业模式' }, { value: 'differentiation', label: '06 差异与壁垒' },
  { value: 'strengthsAndRisks', label: '07 优势与风险' }, { value: 'conclusion', label: '08 综合判断' },
];
const TECHNOLOGY_SECTIONS: { value: TechnologyFigureSection; label: string }[] = [
  { value: 'overview', label: '01 它是什么' }, { value: 'problem', label: '02 为什么出现' }, { value: 'coreIdea', label: '03 核心思想' },
  { value: 'principles', label: '04 关键机制' }, { value: 'keyConcepts', label: '05 必懂概念' }, { value: 'applications', label: '06 真实应用' },
  { value: 'limitations', label: '07 局限与边界' }, { value: 'misconceptions', label: '08 常见误解' }, { value: 'takeaways', label: '09 学习成果' },
];

const labelFor = (kind: ResearchKind, name: string) => name === 'problem' && kind === 'technology' ? '为什么出现' : FIELD_LABELS[name] ?? name;

function FieldNode({ name, kind, value, onChange, depth = 0 }: {
  name: string; kind: ResearchKind; value: unknown; onChange: (next: unknown) => void; depth?: number;
}) {
  const label = labelFor(kind, name);
  if (typeof value === 'string') {
    const short = SHORT_FIELDS.has(name);
    const rows = short && name !== 'oneLiner' && name !== 'tags' ? 1 : Math.min(11, Math.max(2, Math.ceil(value.length / 62)));
    return <label data-field={name} className={`kd-reedit-field${short ? ' is-short' : ''}${depth > 0 ? ' is-nested' : ''}`}>
      <span>{label}{depth === 0 && !short && <small>EDITABLE</small>}</span>
      {short && name !== 'oneLiner'
        ? <input type="text" value={value} onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}/>
        : <textarea rows={rows} value={value} onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}/>}
    </label>;
  }
  if (Array.isArray(value)) {
    if (value.every(item => typeof item === 'string')) {
      const [min, max] = STRING_ARRAY_LIMITS[name] ?? [0, 12];
      const items = value as string[];
      return <section data-field={name} className={`kd-reedit-array${name === 'tags' ? ' is-tags' : ''}`}>
        <header><span>{label}</span><small>{items.length} 项 · 可增删和改写</small></header>
        <div className="kd-reedit-array-rows">{items.map((item, index) => <div className="kd-reedit-array-row" key={index}>
          {name === 'tags'
            ? <input type="text" aria-label={`${label} ${index + 1}`} value={item} onChange={event => onChange(items.map((current, at) => at === index ? event.target.value : current))}/>
            : <textarea aria-label={`${label} ${index + 1}`} rows={Math.min(6, Math.max(2, Math.ceil(item.length / 65)))} value={item} onChange={event => onChange(items.map((current, at) => at === index ? event.target.value : current))}/>}
          <button type="button" className="kd-reedit-remove" disabled={items.length <= min} onClick={() => onChange(items.filter((_, at) => at !== index))} aria-label={`删除${label}第 ${index + 1} 项`} title={items.length <= min ? `至少保留 ${min} 项` : '删除这一项'}>×</button>
        </div>)}</div>
        <button type="button" className="kd-reedit-add" disabled={items.length >= max} onClick={() => onChange([...items, ''])}>＋ 添加{name === 'tags' ? '标签' : '一项'}</button>
      </section>;
    }
    if (value.every(item => item && typeof item === 'object' && !Array.isArray(item))) {
      const [min, max] = OBJECT_ARRAY_LIMITS[name] ?? [0, 8];
      const items = value as Record<string, unknown>[];
      return <section data-field={name} className="kd-reedit-objects">
        <header><span>{label}</span><small>{items.length} 项</small></header>
        <div className="kd-reedit-object-grid">{items.map((item, index) => <div className="kd-reedit-object" key={index}>
          <header><span>{String(index + 1).padStart(2, '0')} · {label}</span><button type="button" className="kd-reedit-item-remove" disabled={items.length <= min} onClick={() => onChange(items.filter((_, at) => at !== index))} title={items.length <= min ? `至少保留 ${min} 项` : '移除此项'}>移除</button></header>
          {Object.entries(item).map(([childName, childValue]) => <FieldNode key={childName} name={childName} kind={kind} value={childValue} depth={depth + 1} onChange={next => onChange(items.map((current, at) => at === index ? { ...current, [childName]: next } : current))}/>)}
        </div>)}</div>
        <button type="button" className="kd-reedit-add" disabled={items.length >= max} onClick={() => onChange([...items, { ...(OBJECT_DEFAULTS[name] ?? {}) }])}>＋ 添加{label}条目</button>
      </section>;
    }
  }
  if (value && typeof value === 'object') {
    const record = value as Record<string, unknown>;
    return <fieldset className="kd-reedit-group"><legend>{label}</legend>{Object.entries(record).map(([childName, childValue]) => <FieldNode key={childName} name={childName} kind={kind} value={childValue} depth={depth + 1} onChange={next => onChange({ ...record, [childName]: next })}/>)}</fieldset>;
  }
  return null;
}

export function ResearchReportEditor({ kind, value, sources, onChange }: EditorProps) {
  const record = value as unknown as Record<string, unknown>;
  const figures: ResearchReportFigure[] = Array.isArray(value.figures) ? value.figures : [];
  const sections = kind === 'product' ? PRODUCT_SECTIONS : TECHNOLOGY_SECTIONS;
  const sourceIndex = new Map(sources.map((source, index) => [source.id, { source, index }]));
  const patchFigure = (index: number, patch: Partial<ResearchReportFigure>) => onChange({ ...value, figures: figures.map((figure, at) => at === index ? { ...figure, ...patch } : figure) } as ResearchReportData);
  return <div className="kd-report-editor">
    <header className="kd-report-editor-head"><p>EDIT DRAFT · 预览修订模式</p><h2>编辑{kind === 'product' ? '产品' : '技术'}研究报告</h2><span>可直接修改正文、条目、标签与配图；保存后更新当前草稿，仍不会自动归档。归档后报告将变为只读快照。</span></header>
    <div className="kd-report-editor-body">
      {Object.entries(record).map(([name, child]) => name === 'sourceIds' || name === 'figures' ? null : <FieldNode key={name} name={name} kind={kind} value={child} onChange={next => onChange({ ...record, [name]: next } as unknown as ResearchReportData)}/>)}
      <section data-field="figures" className="kd-reedit-figures">
        <header><span>报告配图</span><small>{figures.length ? `${figures.length} 张 · 可修改章节、图注或移除` : '本报告草稿没有选用配图'}</small></header>
        {figures.map((figure, index) => {
          const hit = sourceIndex.get(figure.sourceId);
          const source = hit?.source;
          return <div className="kd-reedit-figure" key={figure.sourceId}>
            <div className="kd-reedit-figure-head"><strong>图 {String(index + 1).padStart(2, '0')} · S{(hit?.index ?? 0) + 1} {source?.displayName || source?.title || '未知图片'}</strong><button type="button" className="kd-reedit-item-remove" onClick={() => onChange({ ...value, figures: figures.filter((_, at) => at !== index) } as ResearchReportData)}>移除配图</button></div>
            <div className="kd-reedit-figure-controls">
              <label className="kd-reedit-field is-short" data-figure-field="section"><span>放置章节</span><select value={figure.section} onChange={event => patchFigure(index, { section: event.target.value as ResearchReportFigure['section'] })}>{sections.map(section => <option key={section.value} value={section.value}>{section.label}</option>)}</select></label>
              <label className="kd-reedit-field" data-figure-field="caption"><span>图注说明</span><textarea rows={2} value={figure.caption} onChange={event => patchFigure(index, { caption: event.target.value })}/></label>
            </div>
          </div>;
        })}
      </section>
    </div>
  </div>;
}
