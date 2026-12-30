import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type FocusEvent as ReactFocusEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode, type WheelEvent as ReactWheelEvent } from 'react';
import { CATEGORY_META, CATEGORY_KEYS, attributeKey, splitSummary, type KnowledgeEntry, type KnowledgeTheme, type KnowledgeThemeDimension } from './knowledge';
import { ThemeFilter } from './theme-filter';
import {
  TIMELINE_LEAD, TIMELINE_SPEED, buildTimeline, layoutTimeline,
  type Timeline, type TimelineItem, type TimelineMonth, type TimelineViewport,
} from './opening-data';
import './opening.css';

// The hovering dossier is pinned to the keyword (not to the cursor) so it can be clicked.
type HoverState = { id: string; left: number; top: number; width: number; via: 'pointer' | 'keyboard' };
type KgFeed = { status: 'loading' } | { status: 'error' } | { status: 'ready'; entries: KnowledgeEntry[]; themes: KnowledgeTheme[] };
const TOOLTIP_HEIGHT = 174;
const TOOLTIP_MARGIN = 12;

const fullDate = (item: Pick<TimelineItem, 'year' | 'monthNumber' | 'day'>) =>
  `${item.year}.${String(item.monthNumber).padStart(2, '0')}.${String(item.day).padStart(2, '0')}`;

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}

function itemStyle(item: TimelineItem) {
  return {
    '--event-x': `${item.x}px`,
    '--name-scale': item.nameScale,
    '--offset-y': `${item.offsetY}px`,
  } as CSSProperties;
}

function eventLabel(item: TimelineItem) {
  return `${item.name}，${CATEGORY_META[item.category].label}，${fullDate(item)}。${item.summary}`;
}

function RadarCycle({ copy, items, months, hover, activeId, tabbable, relatedIds, onPointerEnter, onPointerLeave, onFocus, onBlur, onOpen }: {
  copy: number;
  items: TimelineItem[];
  months: TimelineMonth[];
  hover: HoverState | null;
  activeId: string | null;
  tabbable: Set<string>;
  relatedIds: Set<string>;
  onPointerEnter: (event: ReactPointerEvent<HTMLButtonElement>, item: TimelineItem) => void;
  onPointerLeave: (event: ReactPointerEvent<HTMLButtonElement>, item: TimelineItem) => void;
  onFocus: (event: ReactFocusEvent<HTMLButtonElement>, item: TimelineItem) => void;
  onBlur: (event: ReactFocusEvent<HTMLButtonElement>, item: TimelineItem) => void;
  onOpen: (event: ReactMouseEvent<HTMLButtonElement>, item: TimelineItem) => void;
}) {
  const ghost = copy !== 0;
  return <div className="portal-cycle" data-cycle={copy} aria-hidden={ghost || undefined}>
    <div className="portal-rail" aria-hidden="true"/>
    {months.map(month => <div
      key={`${month.year}-${month.monthNumber}`}
      className={`portal-month${month.isYearStart ? ' is-year-start' : ''}${month.showLabel ? '' : ' is-label-hidden'}`}
      style={{ '--month-x': `${month.x}px` } as CSSProperties}
      aria-hidden="true"
    >
      <span className="portal-tick"/>
      <span className="portal-month-label">{month.year}.{month.monthNumber}</span>
    </div>)}
    <div className="portal-events">
      {items.map((item, timelineIndex) => {
        const hot = hover?.id === item.id;
        const related = Boolean(hover && !hot && relatedIds.has(item.id));
        const quiet = (Boolean(hover) && !hot && !related) || Boolean(activeId && activeId !== item.id);
        return <button
          key={`${copy}-${item.id}`}
          type="button"
          tabIndex={ghost || !tabbable.has(item.id) ? -1 : 0}
          data-entry-id={item.id}
          data-timeline-index={timelineIndex}
          className={`portal-event tone-${item.category}${hot ? ' is-hot' : ''}${related ? ' is-related' : ''}${quiet ? ' is-quiet' : ''}`}
          style={itemStyle(item)}
          aria-label={eventLabel(item)}
          aria-haspopup="dialog"
          aria-describedby={hot && hoverEntryVisible(hover, activeId) ? 'portal-tooltip' : undefined}
          onClick={event => onOpen(event, item)}
          onPointerEnter={event => onPointerEnter(event, item)}
          onPointerLeave={event => onPointerLeave(event, item)}
          onFocus={event => onFocus(event, item)}
          onBlur={event => onBlur(event, item)}
        >
          <span className="portal-event-dot" aria-hidden="true"/>
          <span className="portal-event-name">{item.name}</span>
        </button>;
      })}
    </div>
  </div>;
}

function hoverEntryVisible(hover: HoverState | null, activeId: string | null) {
  return Boolean(hover && !activeId);
}

function PortalMasthead({ rangeLabel, onReturnToNow, themeFilter }: { rangeLabel: string; onReturnToNow?: () => void; themeFilter?: ReactNode }) {
  return <header className="portal-header">
    <section className="portal-hero" aria-labelledby="portal-title">
      <p className="portal-kicker"><i aria-hidden="true"/> A LIVING INDEX OF ARTIFICIAL INTELLIGENCE</p>
      <h1 id="portal-title">Key AI names <em>along the timeline.</em></h1>
    </section>
    <div className="portal-toolbar">
      <div className="portal-header-side">
        <ul className="portal-legend" aria-label="时间线分类">
          {CATEGORY_KEYS.map(key => <li key={key} className={`tone-${key}`}><i aria-hidden="true"/>{CATEGORY_META[key].label}<span>{CATEGORY_META[key].en}</span></li>)}
        </ul>
        {themeFilter}
        {onReturnToNow && <button type="button" className="portal-now" onClick={onReturnToNow} title="时间线回到最新词条所在的当下">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.4" stroke="currentColor" strokeWidth="1.2"/><circle cx="8" cy="8" r="1.9" fill="currentColor"/><path d="M8 1.2v1.7M8 13.1v1.7M1.2 8h1.7M13.1 8h1.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
          <span>回到当下</span>
        </button>}
      </div>
      <span className="portal-field-range" aria-hidden="true">FIELD INDEX · {rangeLabel}</span>
    </div>
  </header>;
}

function KnowledgeOpening({ entries, themes }: { entries: KnowledgeEntry[]; themes: KnowledgeTheme[] }) {
  const [activeThemeId, setActiveThemeId] = useState<string | null>(null);
  const activeTheme = activeThemeId ? themes.find(theme => theme.id === activeThemeId) ?? null : null;
  // Filter the source tokens before layout, not the finished animation: month slots, density, relevance links,
  // range and latest-event origin are all recalculated for the selected theme.
  const visibleEntries = useMemo(() => activeTheme ? entries.filter(entry => entry.themes.includes(activeTheme.id)) : entries, [entries, activeTheme]);
  const builtTimeline = useMemo(() => buildTimeline(visibleEntries)!, [visibleEntries]);
  const [viewport, setViewport] = useState<TimelineViewport | null>(null);
  const [hover, setHover] = useState<HoverState | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const dragPointerRef = useRef<number | null>(null);
  const lastDragXRef = useRef(0);
  const [tabbable, setTabbable] = useState<Set<string>>(() => new Set());
  const tabSignatureRef = useRef('');
  const reducedMotion = useReducedMotion();
  const portalRef = useRef<HTMLElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const keyboardOpenRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const hoveredIdRef = useRef<string | null>(null);
  const hoverViaRef = useRef<'pointer' | 'keyboard' | null>(null);
  const tooltipEngagedRef = useRef(false);
  const positionRef = useRef(0);
  const originRef = useRef(0);
  const cycleWidthRef = useRef(1);
  const pausedRef = useRef(false);
  const [linkPaths, setLinkPaths] = useState<{ key: string; d: string }[]>([]);

  // The timeline is laid out against the real panel box, not the window, because it lives inside the app shell.
  useLayoutEffect(() => {
    const panel = portalRef.current;
    if (!panel) return;
    const update = () => {
      const next = { panelWidth: panel.clientWidth, panelHeight: panel.clientHeight, windowWidth: window.innerWidth, windowHeight: window.innerHeight };
      setViewport(current => current && current.panelWidth === next.panelWidth && current.panelHeight === next.panelHeight && current.windowWidth === next.windowWidth && current.windowHeight === next.windowHeight ? current : next);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    window.addEventListener('resize', update);
    return () => { observer.disconnect(); window.removeEventListener('resize', update); };
  }, []);

  const timeline = useMemo(() => viewport ? layoutTimeline(builtTimeline, viewport) : builtTimeline, [builtTimeline, viewport]);
  const { entries: items, months } = timeline;
  const entryById = useMemo(() => new Map(items.map(entry => [entry.id, entry])), [items]);
  const activeEntry = activeId ? entryById.get(activeId) ?? null : null;
  const hoverEntry = hover ? entryById.get(hover.id) ?? null : null;
  const relatedIds = useMemo(() => {
    if (!hoverEntry?.attributes.length) return new Set<string>();
    const topicKeys = new Set(hoverEntry.attributes.map(attributeKey));
    return new Set(visibleEntries.filter(entry => entry.id !== hoverEntry.id && entry.attributes.some(attribute => topicKeys.has(attributeKey(attribute)))).map(entry => entry.id));
  }, [hoverEntry, visibleEntries]);
  const paused = Boolean(hover || activeEntry);
  pausedRef.current = paused || reducedMotion;
  const state = activeEntry ? 'reading' : dragging ? 'scrubbing' : reducedMotion ? 'reduced' : hover ? 'paused' : 'running';

  // Names and ticks share one variable-width world. Position is now px inside a cycle whose month widths
  // equal their content. The newest tick is anchored right; sliding right lets the past enter from the left.
  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;
    const panelWidth = () => portalRef.current?.clientWidth ?? window.innerWidth;
    const cycleWidth = timeline.cycleWidth;
    cycleWidthRef.current = cycleWidth;
    const newestTick = timeline.months[timeline.months.length - 1]?.x ?? cycleWidth;
    originRef.current = panelWidth() - timeline.rightPad - newestTick;
    positionRef.current = originRef.current;
    // Keep the original calm px/second feel at the average spacing of this variable-width calendar.
    const autoSpeed = TIMELINE_SPEED * Math.sqrt(230 * timeline.averageMonthWidth);
    let frame = 0;
    let last = performance.now();
    const render = (now: number) => {
      const delta = Math.min(0.08, Math.max(0, (now - last) / 1000));
      last = now;
      if (!pausedRef.current && !draggingRef.current) {
        let next = positionRef.current + autoSpeed * delta;
        if (next >= originRef.current + cycleWidth) next -= cycleWidth;
        positionRef.current = next;
      }
      world.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
      // Names appear from their first letter: hide a box until its left edge enters the panel.
      for (const button of world.querySelectorAll<HTMLButtonElement>('.portal-event')) {
        const copyIndex = Number(button.closest<HTMLElement>('.portal-cycle')?.dataset.cycle ?? 0);
        const item = items[Number(button.dataset.timelineIndex)];
        if (!item) continue;
        const left = copyIndex * cycleWidth + item.x + positionRef.current;
        const hidden = left < 0.5;
        if ((button.style.visibility === 'hidden') !== hidden) button.style.visibility = hidden ? 'hidden' : '';
      }
      // Only names actually in view join the Tab order; the rest are visual-only ghosts.
      const visible = items.filter(item => {
        const x = item.x + positionRef.current;
        return x >= 4 && x + item.estimatedWidth <= panelWidth() - 24;
      }).map(item => item.id);
      const signature = visible.join('|');
      if (signature !== tabSignatureRef.current) {
        tabSignatureRef.current = signature;
        setTabbable(new Set(visible));
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(frame); };
  }, [items, months, timeline.cycleWidth, timeline.rightPad, timeline.averageMonthWidth]);

  // Hovered keyword → every other on-screen keyword sharing at least one attribute.
  // The timeline is paused while hovering, so the dotted spans stay anchored as the pointer
  // travels into the dossier. Coordinates are local to the panel, above which the SVG is laid.
  useEffect(() => {
    if (!hover || !hoverEntry || activeEntry) { setLinkPaths(current => current.length ? [] : current); return; }
    const panel = portalRef.current;
    if (!panel) return;
    let frame = 0;
    const compute = () => {
      const bounds = panel.getBoundingClientRect();
      const buttons = Array.from(panel.querySelectorAll<HTMLButtonElement>('.portal-event')).filter(button => button.style.visibility !== 'hidden');
      const hotButton = buttons.find(button => button.dataset.entryId === hover.id && button.closest<HTMLElement>('.portal-cycle')?.dataset.cycle === '0') ?? buttons.find(button => button.dataset.entryId === hover.id);
      const sourceDot = hotButton?.querySelector<HTMLElement>('.portal-event-dot');
      if (!hotButton || !sourceDot) { setLinkPaths(current => current.length ? [] : current); return; }
      const source = sourceDot.getBoundingClientRect();
      const fx = source.left + source.width / 2 - bounds.left;
      const fy = source.top + source.height / 2 - bounds.top;
      const next: { key: string; d: string }[] = [];
      buttons.forEach((button, index) => {
        const id = button.dataset.entryId;
        if (!id || button === hotButton || !relatedIds.has(id)) return;
        const targetDot = button.querySelector<HTMLElement>('.portal-event-dot');
        if (!targetDot) return;
        const target = targetDot.getBoundingClientRect();
        if (target.right < bounds.left || target.left > bounds.right || target.bottom < bounds.top || target.top > bounds.bottom) return;
        const tx = target.left + target.width / 2 - bounds.left;
        const ty = target.top + target.height / 2 - bounds.top;
        const dx = tx - fx;
        const bend = (index % 2 === 0 ? -1 : 1) * Math.min(26, 6 + Math.abs(dx) * 0.11);
        const c1x = fx + dx * 0.42;
        const c2x = tx - dx * 0.42;
        const d = `M ${fx.toFixed(1)} ${fy.toFixed(1)} C ${c1x.toFixed(1)} ${(fy + bend).toFixed(1)}, ${c2x.toFixed(1)} ${(ty + bend).toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
        next.push({ key: `${id}-${button.closest<HTMLElement>('.portal-cycle')?.dataset.cycle ?? 0}`, d });
      });
      setLinkPaths(current => current.length === next.length && current.every((path, index) => path.key === next[index].key && path.d === next[index].d) ? current : next);
    };
    compute();
    frame = requestAnimationFrame(compute);
    const onResize = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(compute); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', onResize); };
  }, [hover, hoverEntry, activeEntry, relatedIds]);

  const closeCard = useCallback(() => {
    const restoreFocus = keyboardOpenRef.current;
    setActiveId(null);
    // Only keyboard activation should return focus to the (now moving) name.
    // For pointer users the card simply gets out of the way and motion resumes.
    if (restoreFocus) requestAnimationFrame(() => {
      const trigger = triggerRef.current;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
  }, []);

  // Modal behavior: lock the page, move focus inside, cycle Tab, close on Escape.
  useEffect(() => {
    if (!activeId) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLElement>('.portal-card-close')?.focus({ preventScroll: true });
    });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCard();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      if (event.shiftKey && (current === first || !dialog.contains(current))) {
        event.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!event.shiftKey && (current === last || !dialog.contains(current))) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeId, closeCard]);

  const cancelScheduledClose = () => {
    if (closeTimerRef.current !== null) { window.clearTimeout(closeTimerRef.current); closeTimerRef.current = null; }
  };

  const releaseTooltip = () => {
    cancelScheduledClose();
    tooltipEngagedRef.current = false;
    hoveredIdRef.current = null;
    hoverViaRef.current = null;
    setHover(null);
  };

  const endHover = (id: string) => {
    cancelScheduledClose();
    tooltipEngagedRef.current = false;
    hoveredIdRef.current = null;
    hoverViaRef.current = null;
    setHover(current => current?.id === id ? null : current);
  };

  // The tooltip is anchored to the keyword's box inside the timeline panel. It does not chase
  // the cursor. A short grace period lets the pointer travel across the gap into the tooltip.
  const pinTooltip = (button: HTMLButtonElement, item: TimelineItem, via: HoverState['via']) => {
    const panel = portalRef.current;
    if (!panel) return;
    const bounds = panel.getBoundingClientRect();
    const rect = button.getBoundingClientRect();
    const width = Math.max(220, Math.min(318, bounds.width - TOOLTIP_MARGIN * 2));
    const centered = rect.left - bounds.left + rect.width / 2 - width / 2;
    const left = Math.max(TOOLTIP_MARGIN, Math.min(centered, bounds.width - width - TOOLTIP_MARGIN));
    let top = rect.bottom - bounds.top + 12;
    if (top + TOOLTIP_HEIGHT > bounds.height - 10) top = rect.top - bounds.top - TOOLTIP_HEIGHT - 12;
    top = Math.max(10, top);
    cancelScheduledClose();
    tooltipEngagedRef.current = false;
    hoveredIdRef.current = item.id;
    hoverViaRef.current = via;
    setHover({ id: item.id, left, top, width, via });
  };

  const scheduleHoverEnd = (id: string, via: HoverState['via']) => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      if (tooltipEngagedRef.current || hoveredIdRef.current !== id || hoverViaRef.current !== via) return;
      hoveredIdRef.current = null;
      hoverViaRef.current = null;
      setHover(current => current?.id === id ? null : current);
    }, 240);
  };

  const pointerEnter = (event: ReactPointerEvent<HTMLButtonElement>, item: TimelineItem) => {
    if (event.pointerType === 'touch') return;
    // Ignore synthetic pointer movements caused by the moving world itself.
    if (event.pointerType === 'mouse' && event.buttons !== 0) return;
    pinTooltip(event.currentTarget, item, 'pointer');
  };
  const pointerLeave = (_event: ReactPointerEvent<HTMLButtonElement>, item: TimelineItem) => {
    if (hoverViaRef.current !== 'pointer' || hoveredIdRef.current !== item.id) return;
    scheduleHoverEnd(item.id, 'pointer');
  };
  const focusEvent = (event: ReactFocusEvent<HTMLButtonElement>, item: TimelineItem) => {
    if (!event.currentTarget.matches(':focus-visible')) return;
    pinTooltip(event.currentTarget, item, 'keyboard');
  };
  const blurEvent = (_event: ReactFocusEvent<HTMLButtonElement>, item: TimelineItem) => {
    if (hoverViaRef.current === 'keyboard' && hoveredIdRef.current === item.id) scheduleHoverEnd(item.id, 'keyboard');
  };
  const openCard = (event: ReactMouseEvent<HTMLButtonElement>, item: TimelineItem) => {
    triggerRef.current = event.currentTarget;
    keyboardOpenRef.current = event.detail === 0;
    releaseTooltip();
    setActiveId(item.id);
  };
  const openFromTooltip = (event: ReactMouseEvent<HTMLButtonElement>, item: TimelineItem) => {
    triggerRef.current = portalRef.current?.querySelector<HTMLButtonElement>(`.portal-cycle[data-cycle="0"] .portal-event[data-entry-id="${item.id}"]`) ?? null;
    keyboardOpenRef.current = event.detail === 0;
    releaseTooltip();
    setActiveId(item.id);
  };
  const tooltipPointerEnter = () => {
    cancelScheduledClose();
    tooltipEngagedRef.current = true;
  };
  const tooltipPointerLeave = () => {
    tooltipEngagedRef.current = false;
    if (hoveredIdRef.current && hoverViaRef.current) scheduleHoverEnd(hoveredIdRef.current, hoverViaRef.current);
  };
  const tooltipFocus = () => {
    cancelScheduledClose();
    tooltipEngagedRef.current = true;
  };
  const tooltipBlur = () => {
    tooltipEngagedRef.current = false;
    if (hoveredIdRef.current && hoverViaRef.current) scheduleHoverEnd(hoveredIdRef.current, hoverViaRef.current);
  };

  // Dragging the bottom ruler scrubs the same position value that autoplay advances.
  // Moving the pointer right shifts the world right (rewinding); left moves it forward.
  const wrapPosition = (value: number) => {
    const span = cycleWidthRef.current;
    const start = originRef.current;
    return start + ((((value - start) % span) + span) % span);
  };
  const rulerPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (dragPointerRef.current !== null) return;
    event.preventDefault();
    releaseTooltip();
    dragPointerRef.current = event.pointerId;
    lastDragXRef.current = event.clientX;
    draggingRef.current = true;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const rulerPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragPointerRef.current !== event.pointerId) return;
    const deltaX = event.clientX - lastDragXRef.current;
    lastDragXRef.current = event.clientX;
    if (!deltaX || !cycleWidthRef.current) return;
    positionRef.current = wrapPosition(positionRef.current + deltaX);
  };
  const rulerPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragPointerRef.current !== event.pointerId) return;
    dragPointerRef.current = null;
    draggingRef.current = false;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
  // With several years of history the ruler also acts as a quick month jog wheel:
  // one notch ≈ one average month width, horizontal trackpad swipes work too.
  const rulerWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (event.ctrlKey || dragPointerRef.current !== null) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    releaseTooltip();
    positionRef.current = wrapPosition(positionRef.current + Math.max(-6, Math.min(6, delta / 120)) * timeline.averageMonthWidth);
  };
  // From "回到当下" and the ruler's existing double-click: jump the shared world position back to the origin
  // where the newest tick is anchored on the right. Dragging/autoplay keep using this same position ref.
  const returnToNow = () => {
    releaseTooltip();
    positionRef.current = originRef.current;
  };

  const selectTheme = (id: string | null) => {
    if (id === activeThemeId) return;
    releaseTooltip();
    setActiveId(null);
    setDragging(false);
    draggingRef.current = false;
    setTabbable(new Set());
    setActiveThemeId(id);
  };

  useEffect(() => () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
  }, []);

  const portalStyle = {
    '--cycle-width': `${timeline.cycleWidth}px`,
    '--layout-scale': timeline.density,
  } as CSSProperties;
  const endYear = months[months.length - 1]?.year ?? timeline.startYear;
  const rangeLabel = timeline.startYear === endYear ? `${endYear}` : `${timeline.startYear}—${endYear}`;
  const statusLabel = activeEntry ? 'PAUSED · READING' : dragging ? 'DRAGGING · SCRUB' : reducedMotion ? 'REDUCED MOTION' : hover ? 'PAUSED · HOVER' : activeTheme ? 'THEME VIEW · IN MOTION' : 'IN MOTION';
  const idleDetail = activeTheme ? `仅显示「${activeTheme.name}」· ${visibleEntries.length} 个关键词` : '从当下出发，缓缓回望';
  const activeEntryThemes = activeEntry
    ? activeEntry.themes.map(id => themes.find(theme => theme.id === id)).filter((theme): theme is KnowledgeTheme => Boolean(theme))
    : [];

  const cycleProps = {
    items, months, hover, activeId, tabbable, relatedIds, onPointerEnter: pointerEnter, onPointerLeave: pointerLeave,
    onFocus: focusEvent, onBlur: blurEvent, onOpen: openCard,
  };

  return <section ref={portalRef} className={`radar-portal radar-timeline-panel${dragging ? ' is-scrubbing' : ''}`} data-state={state} style={portalStyle} aria-label="AI 关键词时间线">
    <div className="portal-ambient" aria-hidden="true"/>
    <PortalMasthead
      rangeLabel={rangeLabel}
      onReturnToNow={returnToNow}
      themeFilter={<ThemeFilter themes={themes} allCount={entries.length} activeThemeId={activeTheme?.id ?? null} onSelectTheme={selectTheme}/>}
    />

    <div className="portal-stage">
      <div className="portal-world" ref={worldRef}>
        <RadarCycle copy={-1} {...cycleProps}/>
        <RadarCycle copy={0} {...cycleProps}/>
      </div>
    </div>

    {linkPaths.length > 0 && <svg className="portal-links" aria-hidden="true" focusable="false">
      {linkPaths.map(path => <path key={path.key} d={path.d}/>)}
    </svg>}

    <div className="portal-axis-ui">
      <div className="portal-status">
        <span className="portal-status-dot" aria-hidden="true"/>
        <span className="portal-status-label">{statusLabel}</span>
        <span className="portal-status-detail">{activeEntry ? '沉浸阅读词条' : dragging ? '正在手动拖动时间条' : reducedMotion ? activeTheme ? `已关闭自动滚动 · 仅显示「${activeTheme.name}」` : '已关闭自动滚动' : hover ? linkPaths.length ? `白色虚线已串联 ${linkPaths.length} 个同属性词条` : '时间线为你停在这一刻' : idleDetail}</span>
      </div>
      <p className="portal-axis-hint"><span className="portal-hint-pointer">悬停名字暂停<i aria-hidden="true"/>拖动时间条回望<i aria-hidden="true"/>滚轮跳月<i aria-hidden="true"/> </span><span className="portal-hint-touch">拖动时间条<i aria-hidden="true"/> </span>点击展开词条</p>
      <div
        className="portal-ruler-hit"
        aria-hidden="true"
        title="按住拖动回看或前进；滚轮逐月穿梭；双击回到当下"
        onDoubleClick={returnToNow}
        onWheel={rulerWheel}
        onPointerDown={rulerPointerDown}
        onPointerMove={rulerPointerMove}
        onPointerUp={rulerPointerEnd}
        onPointerCancel={rulerPointerEnd}
        onLostPointerCapture={rulerPointerEnd}
      />
    </div>

    {hoverEntry && hover && !activeEntry && <div
      id="portal-tooltip"
      role="tooltip"
      className={`portal-tooltip is-pinned tone-${hoverEntry.category}`}
      style={{ left: hover.left, top: hover.top, width: hover.width }}
      onPointerEnter={tooltipPointerEnter}
      onPointerLeave={tooltipPointerLeave}
      onFocus={tooltipFocus}
      onBlur={tooltipBlur}
    >
      <div className="portal-tooltip-meta">
        <span><i aria-hidden="true"/>{CATEGORY_META[hoverEntry.category].label}</span>
        <div className="portal-tooltip-facts"><em title="重要性权重：数值越高，时间线字号越大">重要性 {hoverEntry.importance}</em><time dateTime={hoverEntry.appeared_on}>{fullDate(hoverEntry)}</time></div>
      </div>
      <p>{splitSummary(hoverEntry.summary).lead}</p>
      <button type="button" className="portal-tooltip-action" onClick={event => openFromTooltip(event, hoverEntry)}>
        <span>展开词条</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6"/></svg>
      </button>
    </div>}

    {activeEntry && <div className="portal-scrim" onPointerDown={event => { if (event.target === event.currentTarget) closeCard(); }}>
      <section
        ref={dialogRef}
        className={`portal-card tone-${activeEntry.category}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="portal-card-title"
        aria-describedby="portal-card-short"
        tabIndex={-1}
      >
        <div className="portal-card-head">
          <div className="portal-card-kind"><i aria-hidden="true"/>{CATEGORY_META[activeEntry.category].label}<span>{CATEGORY_META[activeEntry.category].en}</span></div>
          <div className="portal-card-date"><time dateTime={activeEntry.appeared_on}>{fullDate(activeEntry)}</time></div>
        </div>
        <button type="button" className="portal-card-close" onClick={closeCard} aria-label="关闭词条详情">
          <span>关闭</span><i aria-hidden="true"/>
        </button>
        <div className="portal-card-body">
          <h2 id="portal-card-title">{activeEntry.name}</h2>
          <p id="portal-card-short" className="portal-card-short">{splitSummary(activeEntry.summary).lead}</p>
          <div className="portal-card-rule" aria-hidden="true"><span/></div>
          {splitSummary(activeEntry.summary).detail && <p className="portal-card-copy">{splitSummary(activeEntry.summary).detail}</p>}
          <div className={`portal-card-section portal-card-attributes${splitSummary(activeEntry.summary).detail ? '' : ' is-first'}`}>
            <h3>关联属性<span>ATTRIBUTES</span></h3>
            {activeEntry.attributes.length
              ? <ul className="portal-card-tags" aria-label="关联属性">
                {activeEntry.attributes.map(attribute => <li key={attribute}>{attribute}</li>)}
              </ul>
              : <p className="portal-card-no-attrs">暂未设置属性，可在知识图谱管理面板中补充。</p>}
          </div>
          {activeEntryThemes.length > 0 && <div className="portal-card-section portal-card-theme-memberships">
            <h3>所属主题<span>THEME LENSES</span></h3>
            <p className="portal-card-theme-note">一个关键词可以同时属于多个主题；以下为当前编辑分类。</p>
            <ul className="portal-card-theme-list" aria-label="所属主题">
              {activeEntryThemes.map(theme => <li key={theme.id} title={theme.description}><i aria-hidden="true"/><span>{theme.name}</span></li>)}
            </ul>
          </div>}
        </div>
        <footer className="portal-card-foot">
          <span>AI RADAR · KNOWLEDGE GRAPH</span>
          <span className="portal-foot-hint-pointer">按 ESC 或点击空白处关闭</span>
          <span className="portal-foot-hint-touch">轻点空白处关闭</span>
        </footer>
      </section>
    </div>}
  </section>;
}

function isKnowledgeEntry(value: unknown): value is KnowledgeEntry {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  return typeof row.id === 'string' && typeof row.name === 'string' &&
    typeof row.category === 'string' && (CATEGORY_KEYS as string[]).includes(row.category) &&
    typeof row.appeared_on === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.appeared_on) &&
    typeof row.summary === 'string' &&
    typeof row.importance === 'number' && Number.isInteger(row.importance) && row.importance >= 1 && row.importance <= 100 &&
    Array.isArray(row.attributes) && row.attributes.every(attribute => typeof attribute === 'string') &&
    Array.isArray(row.themes) && row.themes.every(theme => typeof theme === 'string');
}

const THEME_DIMENSIONS = new Set<KnowledgeThemeDimension>(['modality', 'capability', 'system', 'impact']);

function isKnowledgeTheme(value: unknown): value is KnowledgeTheme {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  return typeof row.id === 'string' && typeof row.name === 'string' && typeof row.en === 'string' && typeof row.description === 'string' &&
    typeof row.dimension === 'string' && THEME_DIMENSIONS.has(row.dimension as KnowledgeThemeDimension) &&
    typeof row.position === 'number' && Number.isInteger(row.position) &&
    typeof row.count === 'number' && Number.isInteger(row.count) && row.count >= 0;
}

function KnowledgeFeedState({ status, onOpenKnowledge, onRetry }: {
  status: 'loading' | 'error' | 'empty';
  onOpenKnowledge: () => void;
  onRetry: () => void;
}) {
  const style = { '--month-count': 1, '--timeline-lead': TIMELINE_LEAD } as CSSProperties;
  return <section className="radar-portal radar-timeline-panel portal-feed-state" data-state={status === 'loading' ? 'running' : 'reduced'} style={style} aria-label="AI 关键词时间线">
    <div className="portal-ambient" aria-hidden="true"/>
    <PortalMasthead rangeLabel="KNOWLEDGE GRAPH"/>
    {status === 'loading' && <div className="portal-feed-message" role="status" aria-live="polite">
      <span className="portal-feed-orbit" aria-hidden="true"><i/><i/><i/></span>
      <p className="portal-kicker"><i aria-hidden="true"/> SYNCING KNOWLEDGE GRAPH</p>
      <h2>正在读取知识图谱…</h2>
      <p>时间线里的每个名字、日期、简介和属性，都会从同一份知识图谱数据中生成。</p>
    </div>}
    {status === 'error' && <div className="portal-feed-message" role="alert">
      <span className="portal-feed-glyph" aria-hidden="true">!</span>
      <p className="portal-kicker"><i aria-hidden="true"/> KNOWLEDGE GRAPH OFFLINE</p>
      <h2>暂时无法读取知识图谱</h2>
      <p>请确认知识图谱 API 已部署并且数据库迁移已完成。时间线不会回退到写死的静态数据。</p>
      <div className="portal-feed-actions"><button type="button" className="portal-feed-primary" onClick={onRetry}>重新连接</button><button type="button" className="portal-feed-secondary" onClick={onOpenKnowledge}>打开管理面板</button></div>
    </div>}
    {status === 'empty' && <div className="portal-feed-message" role="status">
      <span className="portal-feed-glyph is-empty" aria-hidden="true">＋</span>
      <p className="portal-kicker"><i aria-hidden="true"/> AN OPEN CANVAS</p>
      <h2>知识图谱还是空的</h2>
      <p>在知识图谱管理面板添加第一个关键词。它会带着类别、日期和属性出现在这条时间线上。</p>
      <div className="portal-feed-actions"><button type="button" className="portal-feed-primary" onClick={onOpenKnowledge}>添加第一个关键词</button><button type="button" className="portal-feed-secondary" onClick={onRetry}>重新读取</button></div>
    </div>}
  </section>;
}

export function TimelinePanel({ onOpenKnowledge }: { onOpenKnowledge: () => void }) {
  const [feed, setFeed] = useState<KgFeed>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setFeed({ status: 'loading' });
    Promise.all([
      fetch('/api/v1/kg/entries', { signal: controller.signal, cache: 'no-store' }),
      fetch('/api/v1/kg/themes', { signal: controller.signal, cache: 'no-store' }),
    ])
      .then(async ([entriesResponse, themesResponse]) => {
        if (!entriesResponse.ok || !themesResponse.ok) throw new Error('Knowledge graph request failed');
        const [entriesPayload, themesPayload] = await Promise.all([entriesResponse.json(), themesResponse.json()]);
        if (!Array.isArray(entriesPayload?.items) || !entriesPayload.items.every(isKnowledgeEntry)) throw new Error('Invalid knowledge graph response');
        if (!Array.isArray(themesPayload?.items) || !themesPayload.items.every(isKnowledgeTheme)) throw new Error('Invalid theme taxonomy response');
        if (!controller.signal.aborted) setFeed({ status: 'ready', entries: entriesPayload.items, themes: themesPayload.items });
      })
      .catch(() => { if (!controller.signal.aborted) setFeed({ status: 'error' }); });
    return () => controller.abort();
  }, [attempt]);

  if (feed.status === 'ready' && feed.entries.length)
    return <KnowledgeOpening entries={feed.entries} themes={feed.themes}/>;
  return <KnowledgeFeedState
    status={feed.status === 'ready' ? 'empty' : feed.status}
    onOpenKnowledge={onOpenKnowledge}
    onRetry={() => setAttempt(value => value + 1)}
  />;
}
