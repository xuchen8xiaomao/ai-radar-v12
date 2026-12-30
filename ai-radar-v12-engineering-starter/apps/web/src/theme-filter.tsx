import { useCallback, useEffect, useRef, useState } from 'react';
import type { KnowledgeTheme, KnowledgeThemeDimension } from './knowledge';
import './theme-filter.css';

const DIMENSIONS: { id: KnowledgeThemeDimension; label: string; en: string; note: string }[] = [
  { id: 'modality', label: '模态与载体', en: 'MODALITY & EMBODIMENT', note: '它主要在什么信息形态、载体或界面里工作' },
  { id: 'capability', label: '能力与方法', en: 'CAPABILITY & METHOD', note: '它解决什么认知任务，依赖什么学习与适应方法' },
  { id: 'system', label: '系统与工程', en: 'SYSTEMS & ENGINEERING', note: '它处在模型、智能体、技能、知识或运行设施的哪一层' },
  { id: 'impact', label: '治理与产业', en: 'GOVERNANCE & ADOPTION', note: '它如何被评测、约束与治理，以及如何进入产业和商业流程' },
];

type Props = {
  themes: KnowledgeTheme[];
  allCount: number;
  activeThemeId: string | null;
  onSelectTheme: (id: string | null) => void;
};

export function ThemeFilter({ themes, allCount, activeThemeId, onSelectTheme }: Props) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const activeTheme = activeThemeId ? themes.find(theme => theme.id === activeThemeId) ?? null : null;

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  // Dialog behavior matches the keyword detail card: lock background scroll, focus management, Escape and Tab trap.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('.portal-theme-close')?.focus({ preventScroll: true }));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); close(); return; }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled])'));
      if (!focusable.length) { event.preventDefault(); dialog.focus({ preventScroll: true }); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || !dialog.contains(current))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (current === last || !dialog.contains(current))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { cancelAnimationFrame(focusFrame); document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [open, close]);

  const choose = (id: string | null) => { onSelectTheme(id); close(); };

  return <div className="portal-theme-filter">
    <button
      ref={triggerRef}
      type="button"
      className={`portal-theme-trigger${activeTheme ? ' is-active' : ''}`}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-label={activeTheme ? `主题筛选：当前为${activeTheme.name}，${activeTheme.count} 个关键词` : '按主题筛选时间线'}
      onClick={() => setOpen(true)}
      title={activeTheme ? `当前主题：${activeTheme.name}。点击切换或清除` : '按主题筛选知识时间线'}
    >
      <svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" aria-hidden="true">
        <path d="M2.2 4.4h7.1M12.9 4.4h2.9M2.2 9h2.7M8.5 9h7.3M2.2 13.6h8.1M13.8 13.6h2"/>
        <circle cx="11.1" cy="4.4" r="1.8"/><circle cx="6.7" cy="9" r="1.8"/><circle cx="12" cy="13.6" r="1.8"/>
      </svg>
      <span className="portal-theme-trigger-wide">{activeTheme ? activeTheme.name : '主题筛选'}</span>
      <span className="portal-theme-trigger-compact">主题</span>
      {activeTheme && <span className="portal-theme-trigger-count" aria-hidden="true">{activeTheme.count}</span>}
    </button>

    {open && <div className="portal-theme-layer" onMouseDown={event => { if (event.target === event.currentTarget) close(); }}>
      <section ref={dialogRef} className="portal-theme-dialog" role="dialog" aria-modal="true" aria-labelledby="portal-theme-title" aria-describedby="portal-theme-intro" tabIndex={-1}>
        <div className="portal-theme-glow" aria-hidden="true"/>
        <header className="portal-theme-head">
          <div>
            <p className="portal-theme-kicker"><i aria-hidden="true"/>THEME ATLAS<span>·</span>{themes.length} LENSES ON ONE TIMELINE</p>
            <h2 id="portal-theme-title">按主题<span>收拢时间线</span></h2>
          </div>
          <button type="button" className="portal-theme-close" onClick={() => close()} aria-label="关闭主题筛选">
            <span>关闭</span><i aria-hidden="true"/>
          </button>
        </header>
        <p id="portal-theme-intro" className="portal-theme-intro">从模态、能力、技术栈到产业落地，选择你关心的一个观察视角。时间线只留下该主题下的关键词，并重新排布日期、泳道与字号。</p>

        <div className="portal-theme-scroll">
          <button type="button" className={`portal-theme-all${activeTheme ? '' : ' is-selected'}`} aria-pressed={!activeTheme} onClick={() => choose(null)}>
            <span className="portal-theme-all-mark" aria-hidden="true"><i/><i/><i/></span>
            <span className="portal-theme-all-copy"><strong>全部关键词</strong><small>不限制主题 · 查看完整知识谱系</small></span>
            <em>{allCount}</em>
            {!activeTheme && <span className="portal-theme-selected-mark" aria-hidden="true"><CheckIcon/></span>}
          </button>

          <div className="portal-theme-groups">
            {DIMENSIONS.map(dimension => {
              const group = themes.filter(theme => theme.dimension === dimension.id).sort((a, b) => a.position - b.position);
              if (!group.length) return null;
              return <section key={dimension.id} className="portal-theme-group" aria-labelledby={`portal-theme-dimension-${dimension.id}`}>
                <header className="portal-theme-group-head">
                  <span className="portal-theme-group-index" aria-hidden="true">{String(DIMENSIONS.findIndex(item => item.id === dimension.id) + 1).padStart(2, '0')}</span>
                  <h3 id={`portal-theme-dimension-${dimension.id}`}>{dimension.label}<span>{dimension.en}</span></h3>
                  <p>{dimension.note}</p>
                </header>
                <div className="portal-theme-grid">
                  {group.map(theme => {
                    const selected = activeThemeId === theme.id;
                    return <button
                      key={theme.id}
                      type="button"
                      data-theme-id={theme.id}
                      className={`portal-theme-card${selected ? ' is-selected' : ''}`}
                      aria-pressed={selected}
                      disabled={theme.count === 0}
                      onClick={() => choose(theme.id)}
                    >
                      <span className="portal-theme-card-top">
                        <strong>{theme.name}</strong>
                        {selected ? <span className="portal-theme-card-check" aria-hidden="true"><CheckIcon/></span> : null}
                        <em aria-label={`${theme.count} 个关键词`}>{theme.count}</em>
                      </span>
                      <span className="portal-theme-card-en">{theme.en}</span>
                      <span className="portal-theme-card-copy">{theme.description}</span>
                    </button>;
                  })}
                </div>
              </section>;
            })}
          </div>
        </div>

        <footer className="portal-theme-foot">
          <p><i aria-hidden="true"/>一个关键词可以属于多个主题。当前为单选筛选，切换主题即可查看另一个视角。</p>
          {activeTheme ? <button type="button" className="portal-theme-clear" onClick={() => choose(null)}>清除「{activeTheme.name}」</button> : <span className="portal-theme-foot-hint">请选择一个主题</span>}
        </footer>
      </section>
    </div>}
  </div>;
}

function CheckIcon() {
  return <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2.2 6.2 2.3 2.2 5.3-5"/></svg>;
}
