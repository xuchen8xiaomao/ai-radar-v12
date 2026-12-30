import { SEED_THEME_ASSIGNMENTS } from './knowledge-theme-seeds.ts';

/**
 * Editorial, faceted taxonomy for the knowledge timeline. Themes are intentionally a small controlled vocabulary:
 * attributes remain free-form folksonomy, while themes are stable, explainable lenses that may overlap.
 * A keyword can sit in several themes, including themes from more than one dimension.
 */
export const THEME_DIMENSIONS = [
  { id: 'modality', label: '模态与载体', en: 'MODALITY & EMBODIMENT', description: '关键词主要以什么信息形态、智能载体或交互界面工作。' },
  { id: 'capability', label: '能力与方法', en: 'CAPABILITY & METHOD', description: '它试图解决哪类认知任务，或依赖什么学习与适应方法。' },
  { id: 'system', label: '系统与工程', en: 'SYSTEMS & ENGINEERING', description: '它处在技术栈的哪一层：模型、智能体、技能、知识还是开发运行设施。' },
  { id: 'impact', label: '治理与产业', en: 'GOVERNANCE & ADOPTION', description: '它如何被评测、约束和治理，以及如何进入产品、组织与商业流程。' },
] as const;

export const KNOWLEDGE_THEMES = [
  {
    id: 'language', name: '语言与文本', en: 'LANGUAGE & TEXT', dimension: 'modality', position: 10,
    description: '以语言模型和文本对话为核心的知识、推理、助手与通用产品。',
  },
  {
    id: 'vision', name: '图像与视频生成', en: 'IMAGE & VIDEO GENERATION', dimension: 'modality', position: 20,
    description: '图像的生成、编辑与工作流，以及文生视频、音画同步等视频生成模型和产品。',
  },
  {
    id: 'spatial', name: '3D·空间与世界模型', en: '3D, SPATIAL & WORLD MODELS', dimension: 'modality', position: 30,
    description: '三维生成与重建、空间智能、世界模型与可交互的仿真环境。',
  },
  {
    id: 'embodied', name: '具身智能与机器人', en: 'EMBODIED AI & ROBOTICS', dimension: 'modality', position: 40,
    description: '机器人、具身基础模型、视觉—语言—动作模型，以及物理世界中的数据与学习范式。',
  },
  {
    id: 'multimodal', name: '多模态与实时交互', en: 'MULTIMODAL & REALTIME', dimension: 'modality', position: 50,
    description: '原生融合文本、视觉、语音等模态的模型，以及实时感知式的交互方式。',
  },
  {
    id: 'generation', name: '生成式建模', en: 'GENERATIVE MODELING', dimension: 'capability', position: 60,
    description: '以扩散、自回归等方式生成图像、视频、三维世界或动作等合成内容。',
  },
  {
    id: 'perception', name: '感知与识别', en: 'PERCEPTION & RECOGNITION', dimension: 'capability', position: 70,
    description: '从图像、屏幕、语音或环境中识别对象、场景与指令，为理解、推理和行动提供输入。',
  },
  {
    id: 'reasoning', name: '推理与规划', en: 'REASONING & PLANNING', dimension: 'capability', position: 80,
    description: '思维链、测试时计算、推理模型，以及面向问题求解的显式思考与规划方法。',
  },
  {
    id: 'training', name: '训练、对齐与强化学习', en: 'TRAINING & ALIGNMENT', dimension: 'capability', position: 90,
    description: '预训练之后的指令微调、参数高效适配、偏好对齐、强化学习与测试时适应。',
  },
  {
    id: 'foundation', name: '基座模型与架构', en: 'FOUNDATION MODELS & ARCHITECTURE', dimension: 'system', position: 100,
    description: '通用基座模型、模型架构与支撑大规模模型的关键建模方法。',
  },
  {
    id: 'agents', name: '智能体与多智能体', en: 'AGENTS & MULTI-AGENT', dimension: 'system', position: 110,
    description: '能规划、调用工具、利用记忆并协作完成目标的自治系统；含多智能体、工作流编排与 Agent Runtime。',
  },
  {
    id: 'skills', name: '技能、工具与协议', en: 'SKILLS, TOOLS & PROTOCOLS', dimension: 'system', position: 120,
    description: '可复用技能、工具/函数调用、插件、工具接入与智能体互操作协议。',
  },
  {
    id: 'knowledge', name: '上下文、知识与记忆', en: 'CONTEXT, KNOWLEDGE & MEMORY', dimension: 'system', position: 130,
    description: 'RAG、知识图谱与本体、上下文工程、长期记忆、知识管理与知识编译。',
  },
  {
    id: 'coding', name: '编程与软件工程', en: 'CODING & SOFTWARE ENGINEERING', dimension: 'system', position: 140,
    description: '编程智能体、面向代码的模型与工具链、AI 原生开发环境及软件工程方法。',
  },
  {
    id: 'infra', name: '开发框架与运行基础设施', en: 'FRAMEWORKS & INFRASTRUCTURE', dimension: 'system', position: 150,
    description: '应用开发框架、智能体运行沙箱、推理加速、模型运行时、云和运维基础设施。',
  },
  {
    id: 'evaluation', name: '评测、安全与治理', en: 'EVALUATION, SAFETY & GOVERNANCE', dimension: 'impact', position: 160,
    description: '基准评测、可观测性、护栏、提示注入防护、身份、安全与治理。',
  },
  {
    id: 'industry', name: '产业应用与商业落地', en: 'INDUSTRY & ADOPTION', dimension: 'impact', position: 170,
    description: 'AI 原生产品与企业采用、组织协作、产业交付、商业模式和定价。',
  },
] as const;

export type KnowledgeThemeId = (typeof KNOWLEDGE_THEMES)[number]['id'];
export type KnowledgeThemeDimensionId = (typeof THEME_DIMENSIONS)[number]['id'];
export type KnowledgeThemeDefinition = Omit<(typeof KNOWLEDGE_THEMES)[number], 'id' | 'dimension'> & {
  id: KnowledgeThemeId; dimension: KnowledgeThemeDimensionId;
};

export const KNOWLEDGE_THEME_IDS = KNOWLEDGE_THEMES.map(theme => theme.id) as KnowledgeThemeId[];
const themeOrder = new Map<string, number>(KNOWLEDGE_THEMES.map(theme => [theme.id, theme.position]));

export function sortThemeIds(ids: Iterable<string>): KnowledgeThemeId[] {
  return [...new Set(ids)].filter((id): id is KnowledgeThemeId => themeOrder.has(id))
    .sort((a, b) => themeOrder.get(a)! - themeOrder.get(b)!);
}

// ── Automatic suggestions for newly saved keywords ─────────────────────────────────────────────────────
// Curated seed rows above are editorial decisions. New rows get deterministic, multi-label suggestions from
// trustworthy structured attributes plus a few name patterns. Unknown vocabulary stays in "全部" instead of
// being forced into a misleading theme; an editor can later refine it through PUT /entries/:id { themes }.
const attributeThemes: Record<string, KnowledgeThemeId[]> = {};
function byAttribute(keys: string[], themes: KnowledgeThemeId[]) {
  for (const key of keys) {
    attributeThemes[key] = [...new Set([...(attributeThemes[key] ?? []), ...themes])];
  }
}

byAttribute(['llm', 'large language model', 'instruction tuning', 'prompting', 'prompt engineering', 'long context', 'assistant'], ['language']);
byAttribute(['instruction tuning', 'alignment'], ['training']);
byAttribute(['llm'], ['foundation']);
byAttribute(['diffusion', 'diffusion models', 'stable diffusion', 'stablediffusion', 'text-to-video', 'text-to-image', 'image generation', 'video generation', 'generative media', 'txt2img', 'img2img', 'dit', 'video'], ['vision', 'generation']);
byAttribute(['3d generation', '3d reconstruction', '3d gaussian splatting', 'spatial intelligence', 'world models', 'voxels', 'spatial memory', 'simulation', '4d gaussian splatting'], ['spatial']);
byAttribute(['embodied ai', 'embodied', 'robotics', 'vla', 'physical ai', 'real2sim2real'], ['embodied']);
byAttribute(['physical ai'], ['spatial']);
byAttribute(['multimodal', 'native multimodal', 'omni', 'voice interaction', 'realtime'], ['multimodal']);
byAttribute(['vlm', 'vision', 'computer vision', 'ocr', 'speech recognition', 'audio understanding', 'object detection'], ['perception']);
byAttribute(['computer use', 'gui agent'], ['agents', 'perception']);
byAttribute(['reasoning', 'reasoning model', 'reasoning models', 'chain-of-thought', 'test-time scaling', 'test-time compute'], ['reasoning']);
byAttribute(['reinforcement learning', 'rl', 'rlhf', 'dpo', 'grpo', 'rlvr', 'fine-tuning', 'post-training', 'lora', 'test-time training', 'verifiable rewards'], ['training']);
byAttribute(['reasoning rl', 'agentic rl'], ['training', 'reasoning']);
byAttribute(['agentic rl'], ['agents']);
byAttribute(['foundation', 'open weights', 'moe', 'mixture-of-experts', 'architecture', 'transformer'], ['foundation']);
byAttribute(['agents', 'agentic', 'agentic ai', 'ai agent', 'multi-agent', 'multi-agent system', 'orchestration', 'agentic workflow', 'workflow', 'planning', 'delegation', 'agent handoff', 'autonomous', 'agent loop', 'human-in-the-loop', 'agentic commerce'], ['agents']);
byAttribute(['agent skills', 'agent tools', 'agent plugins', 'tools', 'tool use', 'function calling', 'mcp', 'a2a', 'protocol', 'protocols', 'plugin', 'plugins', 'skills', 'skill', 'cli', 'registry', 'interop', 'standard', 'standards'], ['skills']);
byAttribute(['agent skills'], ['agents']);
byAttribute(['rag', 'retrieval', 'graphrag', 'agentic rag', 'self-rag', 'memory', 'agent memory', 'graph memory', 'knowledge graph', 'knowledge management', 'knowledge engineering', 'knowledge compilation', 'ontology', 'llm wiki', 'temporal graph', 'context', 'context engineering', 'context graph', 'context isolation', 'persistent memory', 'personal context', 'enterprise context', 'search', 'citations', 'markdown', 'open knowledge format'], ['knowledge']);
byAttribute(['coding agent', 'coding', 'code analysis', 'software engineering', 'ide', 'terminal', 'tui', 'pull request', 'spec-driven development', 'swe-bench', 'devtool', 'developer tool'], ['coding']);
byAttribute(['swe-bench'], ['evaluation']);
byAttribute(['agent runtime', 'agent harness', 'agent os', 'agent sandbox', 'sandbox', 'efficient ai', 'inference', 'model runtime', 'kv cache', 'speculative decoding', 'prompt caching', 'flashattention', 'framework', 'sdk', 'cloud', 'infrastructure', 'gpu', 'deployment', 'serving', 'scheduler', 'scheduling'], ['infra']);
byAttribute(['agent runtime', 'agent os', 'agent harness'], ['agents']);
byAttribute(['evaluation', 'evals', 'benchmark', 'benchmarks', 'agent evaluation', 'guardrails', 'guardrail', 'safety', 'security', 'governance', 'observability', 'tracing', 'prompt injection', 'agent identity', 'alignment', 'permissions', 'provenance'], ['evaluation']);
byAttribute(['enterprise agents', 'enterprise agent', 'agentic commerce', 'commerce', 'payments', 'coworker', 'business model', 'pricing', 'ai native', 'industry agents', 'maturity model', 'proactive'], ['industry']);
byAttribute(['enterprise agents', 'agentic commerce', 'coworker', 'industry agents'], ['agents']);
byAttribute(['enterprise context'], ['knowledge', 'industry']);
byAttribute(['mcp', 'protocol', 'agent skills'], ['agents']);

const nameRules: [KnowledgeThemeId, RegExp][] = [
  ['language', /language model|大语言模型|语言模型|对话助手|智能助手|chatgpt|claude|deepseek|qwen|llama|kimi|doubao|豆包|文心|通义/i],
  ['vision', /diffusion|扩散模型|文生图|图生图|文生视频|图像生成|视频生成|text-to-(?:image|video)|sora|midjourney|runway|pika|comfyui|可灵|即梦/i],
  ['generation', /diffusion|扩散模型|文生图|图生图|文生视频|图像生成|视频生成|text-to-(?:image|video)|3d generation|world generation|世界生成/i],
  ['spatial', /world models?|世界模型|spatial|空间智能|3d|三维|gaussian splatting|高斯泼溅|voxel|体素|建图|重建/i],
  ['embodied', /embodied|具身|robot|机器人|physical ai|物理人工智能|sim2real|vla/i],
  ['multimodal', /multimodal|多模态|omni|全模态|voice|语音|realtime|实时交互/i],
  ['perception', /perception|recognition|识别|ocr|视觉理解|vision language action|vla|computer use|计算机使用|gui agent/i],
  ['reasoning', /reasoning|推理模型|强化推理|思维链|chain-of-thought|test-time scaling|测试时扩展/i],
  ['training', /fine-?tun|微调|lora|rlhf|preference optimization|偏好优化|reinforcement learning|强化学习|grpo|rlvr|post-training|后训练|test-time training|测试时训练/i],
  ['foundation', /foundation model|基座模型|基础模型|世界基础模型|\bllm\b|mixture-of-experts|混合专家|moe\b|transformer/i],
  ['agents', /agent|智能体|multi-agent|多智能体|orchestrat|编排|autonomous|自主/i],
  ['skills', /agent skills?|智能体技能|\bskills?\b|mcp\b|model context protocol|a2a\b|function calling|函数调用|tool use|工具调用|computer use|计算机使用|protocol|协议|plugin|插件|cli\b/i],
  ['knowledge', /rag\b|retrieval|检索|memory|记忆|knowledge|知识|context|上下文|graph|图谱|ontology|本体|wiki|笔记|document|文档/i],
  ['coding', /coding|代码|编程|software engineering|软件工程|\bide\b|developer tool|开发工具|codex|copilot|terminal|终端|swe-bench|spec-driven|规范驱动/i],
  ['infra', /runtime|运行时|inference|推理加速|推理引擎|sandbox|沙箱|infrastructure|基础设施|framework|框架|\bsdk\b|serving|deployment|部署|cloud|云原生/i],
  ['evaluation', /benchmark|评测|评估|guardrail|护栏|safety|安全|security|治理|governance|injection|注入|red.?team|红队|observability|可观测|identity|身份/i],
  ['industry', /enterprise|企业|coworker|同事|agentic commerce|智能体商务|支付|commerce|marketplace|商业模式|pricing/i],
];

export type ThemeSuggestionInput = { name: string; category?: string; attributes: string[] };

/** Deterministic suggestions used only when a new entry is created without an explicit editorial theme list. */
export function suggestThemes(input: ThemeSuggestionInput): KnowledgeThemeId[] {
  const seeded = SEED_THEME_ASSIGNMENTS[input.name];
  if (seeded?.length) return sortThemeIds(seeded);
  const matched = new Set<KnowledgeThemeId>();
  for (const raw of input.attributes) {
    const key = raw.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
    for (const theme of attributeThemes[key] ?? []) matched.add(theme);
  }
  for (const [theme, pattern] of nameRules) if (pattern.test(input.name)) matched.add(theme);
  return sortThemeIds(matched);
}

/** Validates an explicit theme list on POST/PUT. Returns null for malformed input; [] is a valid explicit value. */
export function parseThemeIds(value: unknown): KnowledgeThemeId[] | null {
  if (!Array.isArray(value) || value.some(item => typeof item !== 'string')) return null;
  if (value.length > KNOWLEDGE_THEME_IDS.length) return null;
  if (value.some(id => !themeOrder.has(id as string))) return null;
  return sortThemeIds(value as string[]);
}
