export type KnowledgeCategory = 'concept' | 'technology' | 'product';

export type KnowledgeEntry = {
  id: string;
  name: string;
  category: KnowledgeCategory;
  appeared_on: string;
  summary: string;
  /** Editorial importance, integer 1–100. 50 is the regular baseline used by legacy entries. */
  importance: number;
  attributes: string[];
  /** Editorial theme ids. Many-to-many: one keyword may belong to several themes across dimensions. */
  themes: string[];
  created_at?: string;
  updated_at?: string;
};

export type KnowledgeSkillGuidance = {
  category: string;
  appeared_on: string;
  importance: string;
  summary: string;
  attributes: string;
};

export type KnowledgeSkill = {
  id: string;
  name: string;
  description: string;
  instructions: string;
  guidance: KnowledgeSkillGuidance;
  version: number;
  created_at: string;
  updated_at: string;
};

export type AiProviderInfo = {
  mode: 'live' | 'demo' | 'unconfigured';
  model: string | null;
  configured: boolean;
};

export type GeneratedKeywordProfile = Pick<KnowledgeEntry, 'category' | 'appeared_on' | 'importance' | 'summary' | 'attributes'> & { name: string };

export type ResearchSource = { title: string; url: string; date?: string };

export type KnowledgeAttribute = {
  id: string;
  name: string;
  key: string;
  count: number;
};

export type KnowledgeThemeDimension = 'modality' | 'capability' | 'system' | 'impact';

/** A canonical, counted theme returned by GET /api/v1/kg/themes. */
export type KnowledgeTheme = {
  id: string;
  name: string;
  en: string;
  description: string;
  dimension: KnowledgeThemeDimension;
  position: number;
  count: number;
};

export const CATEGORY_META: Record<KnowledgeCategory, { label: string; en: string; order: number }> = {
  concept: { label: '概念', en: 'CONCEPTS', order: 0 },
  technology: { label: '技术', en: 'TECHNOLOGIES', order: 1 },
  product: { label: '产品', en: 'PRODUCTS', order: 2 },
};

export const CATEGORY_KEYS: KnowledgeCategory[] = ['concept', 'technology', 'product'];

export function normalizeAttribute(value: string) {
  return value.normalize('NFKC').trim().replace(/\s+/g, ' ');
}

export function attributeKey(value: string) {
  return normalizeAttribute(value).toLowerCase();
}

export const MAX_ATTRIBUTES = 12;

/** The first paragraph is the short editorial line; later paragraphs hold the longer explanation. */
export function splitSummary(summary: string) {
  const paragraphs = summary.replace(/\r\n?/g, '\n').trim().split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
  return { lead: paragraphs[0] ?? '', detail: paragraphs.slice(1).join('\n\n') };
}
