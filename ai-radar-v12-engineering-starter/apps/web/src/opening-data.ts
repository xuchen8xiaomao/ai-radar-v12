import { CATEGORY_META, type KnowledgeCategory, type KnowledgeEntry } from './knowledge';

export type { KnowledgeEntry } from './knowledge';

export type TimelineItem = KnowledgeEntry & {
  at: number;
  year: number;
  monthNumber: number;
  day: number;
  monthLabel: string;
  /** Combined editorial weight × width fit. CSS multiplies this by the viewport density scale. */
  nameScale: number;
  /** Absolute px inside one timeline cycle. Months have variable widths, so there is no uniform multiplier. */
  x: number;
  /** Offset from the category lane baseline inside this month's cluster. */
  offsetY: number;
  /** Conservative text-width estimate used by the packer and visibility culling. */
  estimatedWidth: number;
};

export type TimelineMonth = {
  at: number;
  year: number;
  monthNumber: number;
  /** End-of-slot tick position in px inside the variable-width cycle. */
  x: number;
  /** False when neighbouring ticks are so close that this small label would collide. The tick mark stays. */
  showLabel: boolean;
  monthLabel: string;
  isYearStart: boolean;
};

export type Timeline = {
  entries: TimelineItem[];
  months: TimelineMonth[];
  monthCount: number;
  startYear: number;
  startMonth: number;
  /** Width of one complete variable-width calendar cycle in px. */
  cycleWidth: number;
  /** cycleWidth / monthCount: used for month-jog wheel deltas, not for laying ticks at equal distances. */
  averageMonthWidth: number;
  /** Viewport-wide type density multiplier (1 = full size); keeps dense months collision-free. */
  density: number;
  rightPad: number;
  /** Low-priority labels omitted only when a short phone screen cannot show them at a readable size. */
  omitted: number;
};

export type TimelineViewport = {
  panelWidth: number;
  panelHeight: number;
  windowWidth: number;
  windowHeight: number;
};

// Baseline speed in months/second at the original 230px cadence. Variable-width layouts convert this to px/second.
export const TIMELINE_SPEED = 0.115;
export const TIMELINE_LEAD = 0;

const MONTH_LABELS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const MIN_FONT_PX = 10;

export function dateParts(value: string) {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  return { year, month, day };
}

function displayWidth(name: string) {
  let width = 0;
  for (const char of name) {
    if (/[\u2E80-\u9FFF\uFF00-\uFFEF]/.test(char)) width += 1;
    else if (char === ' ') width += 0.28;
    else if (/[A-Z0-9]/.test(char)) width += 0.64;
    else width += 0.53;
  }
  return width;
}

const calendarIndex = (year: number, month: number) => year * 12 + month - 1;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Editorial weight → typographic multiplier. 50 is regular; 100 is 42% larger, 1 is 40% smaller. */
export function importanceFactor(importance: number) {
  return 0.60 + 0.82 * clamp(importance, 1, 100) / 100;
}

/**
 * The animation never keeps its own copy of the knowledge. Every label, colour, summary, date, attribute chip,
 * importance score and tick position is derived from the KG entries. The initial return is a uniform placeholder;
 * layoutTimeline() replaces its x positions with content-weighted month slots.
 */
export function buildTimeline(entries: KnowledgeEntry[], now = new Date()): Timeline | null {
  if (!entries.length) return null;
  const dated = entries.map(entry => ({ entry, ...dateParts(entry.appeared_on) }));
  const current = calendarIndex(now.getFullYear(), now.getMonth() + 1);
  const earliest = Math.min(...dated.map(item => calendarIndex(item.year, item.month)));
  const latest = Math.max(...dated.map(item => calendarIndex(item.year, item.month)));
  const first = Math.min(earliest, current);
  const last = Math.max(latest, current);
  const monthCount = last - first + 1;
  const startYear = Math.floor(first / 12);
  const startMonth = first % 12 + 1;
  const initialGap = 230;

  const months: TimelineMonth[] = Array.from({ length: monthCount }, (_, index) => {
    const absolute = first + index;
    const year = Math.floor(absolute / 12);
    const month = absolute % 12 + 1;
    return { at: index, x: (index + 1) * initialGap, showLabel: true, year, monthNumber: month, monthLabel: MONTH_LABELS[month - 1], isYearStart: month === 1 };
  });

  const sorted = [...dated].sort((a, b) =>
    a.entry.appeared_on.localeCompare(b.entry.appeared_on) ||
    CATEGORY_META[a.entry.category].order - CATEGORY_META[b.entry.category].order ||
    a.entry.name.localeCompare(b.entry.name, 'zh-CN'));
  const items: TimelineItem[] = sorted.map(({ entry, year, month, day }) => {
    const strength = importanceFactor(entry.importance);
    const width = displayWidth(entry.name);
    // Weight raises the glyph ceiling, but very long names still have to fit their cluster cell.
    const maxWidthEm = strength >= 1 ? 6.10 + (strength - 1) * 7.62 : 6.10 * strength;
    const at = calendarIndex(year, month) - first;
    return {
      ...entry,
      at,
      year,
      monthNumber: month,
      day,
      monthLabel: MONTH_LABELS[month - 1],
      nameScale: Math.min(strength, maxWidthEm / width),
      x: (at + 1) * initialGap,
      offsetY: 0,
      estimatedWidth: 0,
    };
  });

  return { entries: items, months, monthCount, startYear, startMonth, cycleWidth: monthCount * initialGap, averageMonthWidth: initialGap, density: 1, rightPad: 64, omitted: 0 };
}

type Attempt = {
  feasible: boolean;
  placements: Map<string, Pick<TimelineItem, 'x' | 'offsetY' | 'estimatedWidth'>>;
  monthXs: number[];
  cycleWidth: number;
  averageMonthWidth: number;
  density: number;
  overflows: string[];
};

type PackedRow = { cells: { item: TimelineItem; width: number; font: number }[]; used: number; height: number };
type PackedGroup = { at: number; category: KnowledgeCategory; rows: PackedRow[]; width: number };

/**
 * Pack each month/category cluster as tightly as its readable labels allow. A month gets exactly the width of its
 * widest colour cluster plus one gutter; an empty month gets only the gutter. Tick positions are the cumulative ends
 * of those content-weighted slots, so time is approximated rather than forced onto an equidistant axis.
 */
function packTimeline(source: TimelineItem[], timeline: Timeline, viewport: TimelineViewport, density: number, rightPad: number): Attempt {
  const { panelWidth, panelHeight, windowWidth, windowHeight } = viewport;
  const mobile = windowWidth <= 760;
  const compact = !mobile && windowHeight <= 820;
  const shortMobile = mobile && windowHeight <= 680;
  const baseFont = mobile ? clamp(windowWidth * 0.038, 14, 17) : clamp(windowWidth * 0.0178, 18, 25);
  const lanes = mobile
    ? (shortMobile ? { concept: 0.20, technology: 0.37, product: 0.53 } : { concept: 0.22, technology: 0.40, product: 0.56 })
    : (compact ? { concept: 0.27, technology: 0.43, product: 0.58 } : { concept: 0.235, technology: 0.405, product: 0.575 });
  const statusBottom = mobile ? 114 : 122;
  const statusHeight = mobile ? 9 : 15;
  const statusTop = panelHeight - statusBottom - statusHeight;
  const tops = { concept: panelHeight * lanes.concept, technology: panelHeight * lanes.technology, product: panelHeight * lanes.product };
  const availability = {
    concept: tops.technology - tops.concept - (mobile ? 8 : 12),
    technology: tops.product - tops.technology - (mobile ? 8 : 12),
    product: statusTop - tops.product - (mobile ? 6 : 8),
  };
  // Packing may use the full horizontal room to the left of the newest tick. Dense months fill the panel;
  // sparse months take only what they need and donate the rest to their neighbours.
  const rowTarget = mobile ? Math.max(180, panelWidth - rightPad) : Math.max(260, panelWidth - rightPad);
  const gutter = mobile ? 16 : 28;
  const dotWidth = clamp(windowWidth * 0.0038, 4, 6);
  const dotGap = mobile ? 8 : clamp(windowWidth * 0.0085, 8, 13);
  const rowGap = mobile ? 3 : 4;
  const groups = new Map<string, TimelineItem[]>();
  for (const item of source) {
    const key = `${item.at}:${item.category}`;
    const bucket = groups.get(key);
    if (bucket) bucket.push(item); else groups.set(key, [item]);
  }

  const packedGroups: PackedGroup[] = [];
  const contentWidths = new Array<number>(timeline.monthCount).fill(0);
  for (const items of groups.values()) {
    items.sort((a, b) => b.importance - a.importance || b.appeared_on.localeCompare(a.appeared_on) || a.name.localeCompare(b.name, 'zh-CN'));
    const rows: PackedRow[] = [];
    for (const item of items) {
      const font = Math.max(MIN_FONT_PX, baseFont * density * item.nameScale);
      const width = dotWidth + dotGap + displayWidth(item.name) * font * 1.06 + 8;
      const height = font * 1.1 + 11;
      const current = rows[rows.length - 1];
      if (current && current.used + width <= rowTarget) {
        current.cells.push({ item, width, font });
        current.used += width;
        current.height = Math.max(current.height, height);
      } else {
        rows.push({ cells: [{ item, width, font }], used: width, height });
      }
    }
    const width = Math.max(...rows.map(row => row.used));
    const at = items[0].at;
    contentWidths[at] = Math.max(contentWidths[at], width);
    packedGroups.push({ at, category: items[0].category, rows, width });
  }

  // Variable month slots. Tick x is the end boundary of the month; labels are drawn only if they have room.
  const monthXs: number[] = [];
  let cursor = 0;
  for (let at = 0; at < timeline.monthCount; at += 1) {
    cursor += contentWidths[at] > 0 ? contentWidths[at] + gutter : gutter;
    monthXs.push(cursor);
  }
  const cycleWidth = cursor;

  const placements: Attempt['placements'] = new Map();
  const maxBottom: Record<string, number> = { concept: 0, technology: 0, product: 0 };
  for (const group of packedGroups) {
    const tick = monthXs[group.at];
    let y = 0;
    for (const row of group.rows) {
      let x = tick - row.used;
      for (const cell of row.cells) {
        placements.set(cell.item.id, { x, offsetY: y, estimatedWidth: cell.width });
        x += cell.width;
      }
      y += row.height + rowGap;
    }
    maxBottom[group.category] = Math.max(maxBottom[group.category], y - rowGap);
  }
  const overflows = Object.keys(availability).filter(category => maxBottom[category] > availability[category as keyof typeof availability] + 0.01);
  return { feasible: overflows.length === 0, placements, monthXs, cycleWidth, averageMonthWidth: cycleWidth / timeline.monthCount, density, overflows };
}

/**
 * Responsive, content-weighted layout. High information-density months expand, sparse months compress, empty months
 * shrink to a tick gutter. Labels shrink together only if the tightest cluster still exceeds its colour lane.
 */
export function layoutTimeline(timeline: Timeline, viewport: TimelineViewport): Timeline {
  const { panelWidth, windowWidth, windowHeight } = viewport;
  const mobile = windowWidth <= 760;
  const rightPad = mobile ? 24 : Math.max(48, Math.round(panelWidth * 0.05));
  let chosen: Attempt | null = null;
  let included = timeline.entries;
  if (mobile) {
    // Tall phones retain the entire graph at a slightly smaller readable size. Short phones shed the
    // least-important then oldest labels first so the remaining labels can stay bigger. D1 is never changed.
    const floor = windowHeight <= 680 ? 0.78 : 0.82;
    included = [...timeline.entries];
    let atFloor = packTimeline(included, timeline, viewport, floor, rightPad);
    for (let guard = 0; guard < timeline.entries.length && !atFloor.feasible; guard += 1) {
      const removed = new Set<string>();
      for (const category of atFloor.overflows) {
        const victim = included.filter(item => item.category === category && !removed.has(item.id))
          .sort((a, b) => a.importance - b.importance || a.appeared_on.localeCompare(b.appeared_on) || a.name.localeCompare(b.name))[0];
        if (victim) removed.add(victim.id);
      }
      if (!removed.size) break;
      included = included.filter(item => !removed.has(item.id));
      atFloor = packTimeline(included, timeline, viewport, floor, rightPad);
    }
    chosen = atFloor;
    for (let step = 100; step > Math.round(floor * 100); step -= 1) {
      const attempt = packTimeline(included, timeline, viewport, step / 100, rightPad);
      if (attempt.feasible) { chosen = attempt; break; }
    }
  } else {
    for (let step = 100; step >= 58; step -= 1) {
      const attempt = packTimeline(timeline.entries, timeline, viewport, step / 100, rightPad);
      chosen = attempt;
      if (attempt.feasible) break;
    }
  }

  const placed = timeline.entries.filter(item => chosen?.placements.has(item.id)).map(item => ({ ...item, ...chosen!.placements.get(item.id)! }));
  const monthXs = chosen?.monthXs ?? timeline.months.map(month => month.x);
  const cycleWidth = chosen?.cycleWidth ?? timeline.cycleWidth;
  // Small labels are hidden where variable spacing gets tight; tick marks remain so time is still visible.
  const minLabelGap = mobile ? 62 : 82;
  const selected = new Set<number>();
  let last = Number.POSITIVE_INFINITY;
  for (let index = timeline.months.length - 1; index >= 0; index -= 1) {
    if (last - monthXs[index] >= minLabelGap) { selected.add(index); last = monthXs[index]; }
  }
  // Keep the cycle boundary tidy: a very old label right next to the previous copy's newest label is suppressed.
  if (selected.size > 1) { const firstSelected = Math.min(...selected); if (monthXs[firstSelected] < minLabelGap) selected.delete(firstSelected); }
  const monthsWithX = timeline.months.map((month, index) => ({ ...month, x: monthXs[index], showLabel: selected.has(index) }));
  return {
    ...timeline,
    entries: placed,
    months: monthsWithX,
    cycleWidth,
    averageMonthWidth: chosen?.averageMonthWidth ?? cycleWidth / timeline.monthCount,
    density: chosen?.density ?? 1,
    rightPad,
    omitted: timeline.entries.length - placed.length,
  };
}

/** Used by the management panel to give the same colour language to categories. */
export function categoryLabel(category: KnowledgeCategory) {
  return CATEGORY_META[category].label;
}
