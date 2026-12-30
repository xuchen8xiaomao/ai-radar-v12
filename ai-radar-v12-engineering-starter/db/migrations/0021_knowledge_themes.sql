-- AI Radar · editorial themes for the knowledge timeline (additive, non-destructive).
-- Themes are a controlled faceted vocabulary; kg_entry_themes is many-to-many so an entry can belong to several themes.

CREATE TABLE kg_themes (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL UNIQUE,
  en TEXT NOT NULL,
  description TEXT NOT NULL,
  dimension TEXT NOT NULL CHECK(dimension IN ('modality', 'capability', 'system', 'impact')),
  position INTEGER NOT NULL UNIQUE CHECK(position >= 0),
  created_at TEXT NOT NULL
);

CREATE TABLE kg_entry_themes (
  entry_id TEXT NOT NULL REFERENCES kg_entries(id) ON DELETE CASCADE,
  theme_id TEXT NOT NULL REFERENCES kg_themes(id) ON DELETE CASCADE,
  PRIMARY KEY (entry_id, theme_id)
);
CREATE INDEX idx_kg_entry_themes_theme ON kg_entry_themes(theme_id, entry_id);

-- Canonical themes and their display order.
INSERT INTO kg_themes (id, name, en, description, dimension, position, created_at) VALUES
  ('language', '语言与文本', 'LANGUAGE & TEXT', '以语言模型和文本对话为核心的知识、推理、助手与通用产品。', 'modality', 10, '2026-12-29T00:00:00.000Z'),
  ('vision', '图像与视频生成', 'IMAGE & VIDEO GENERATION', '图像的生成、编辑与工作流，以及文生视频、音画同步等视频生成模型和产品。', 'modality', 20, '2026-12-29T00:00:00.000Z'),
  ('spatial', '3D·空间与世界模型', '3D, SPATIAL & WORLD MODELS', '三维生成与重建、空间智能、世界模型与可交互的仿真环境。', 'modality', 30, '2026-12-29T00:00:00.000Z'),
  ('embodied', '具身智能与机器人', 'EMBODIED AI & ROBOTICS', '机器人、具身基础模型、视觉—语言—动作模型，以及物理世界中的数据与学习范式。', 'modality', 40, '2026-12-29T00:00:00.000Z'),
  ('multimodal', '多模态与实时交互', 'MULTIMODAL & REALTIME', '原生融合文本、视觉、语音等模态的模型，以及实时感知式的交互方式。', 'modality', 50, '2026-12-29T00:00:00.000Z'),
  ('generation', '生成式建模', 'GENERATIVE MODELING', '以扩散、自回归等方式生成图像、视频、三维世界或动作等合成内容。', 'capability', 60, '2026-12-29T00:00:00.000Z'),
  ('perception', '感知与识别', 'PERCEPTION & RECOGNITION', '从图像、屏幕、语音或环境中识别对象、场景与指令，为理解、推理和行动提供输入。', 'capability', 70, '2026-12-29T00:00:00.000Z'),
  ('reasoning', '推理与规划', 'REASONING & PLANNING', '思维链、测试时计算、推理模型，以及面向问题求解的显式思考与规划方法。', 'capability', 80, '2026-12-29T00:00:00.000Z'),
  ('training', '训练、对齐与强化学习', 'TRAINING & ALIGNMENT', '预训练之后的指令微调、参数高效适配、偏好对齐、强化学习与测试时适应。', 'capability', 90, '2026-12-29T00:00:00.000Z'),
  ('foundation', '基座模型与架构', 'FOUNDATION MODELS & ARCHITECTURE', '通用基座模型、模型架构与支撑大规模模型的关键建模方法。', 'system', 100, '2026-12-29T00:00:00.000Z'),
  ('agents', '智能体与多智能体', 'AGENTS & MULTI-AGENT', '能规划、调用工具、利用记忆并协作完成目标的自治系统；含多智能体、工作流编排与 Agent Runtime。', 'system', 110, '2026-12-29T00:00:00.000Z'),
  ('skills', '技能、工具与协议', 'SKILLS, TOOLS & PROTOCOLS', '可复用技能、工具/函数调用、插件、工具接入与智能体互操作协议。', 'system', 120, '2026-12-29T00:00:00.000Z'),
  ('knowledge', '上下文、知识与记忆', 'CONTEXT, KNOWLEDGE & MEMORY', 'RAG、知识图谱与本体、上下文工程、长期记忆、知识管理与知识编译。', 'system', 130, '2026-12-29T00:00:00.000Z'),
  ('coding', '编程与软件工程', 'CODING & SOFTWARE ENGINEERING', '编程智能体、面向代码的模型与工具链、AI 原生开发环境及软件工程方法。', 'system', 140, '2026-12-29T00:00:00.000Z'),
  ('infra', '开发框架与运行基础设施', 'FRAMEWORKS & INFRASTRUCTURE', '应用开发框架、智能体运行沙箱、推理加速、模型运行时、云和运维基础设施。', 'system', 150, '2026-12-29T00:00:00.000Z'),
  ('evaluation', '评测、安全与治理', 'EVALUATION, SAFETY & GOVERNANCE', '基准评测、可观测性、护栏、提示注入防护、身份、安全与治理。', 'impact', 160, '2026-12-29T00:00:00.000Z'),
  ('industry', '产业应用与商业落地', 'INDUSTRY & ADOPTION', 'AI 原生产品与企业采用、组织协作、产业交付、商业模式和定价。', 'impact', 170, '2026-12-29T00:00:00.000Z');

-- Curated multi-label seed links. Exact canonical names make this idempotent across fresh and existing local databases.
-- Entries added by the user before this migration (for example skydive, Graphiti 1.0, Agent Plugins 1.0) are included.
-- New entries created later receive suggestions from apps/api/src/knowledge-themes.ts; editorial overrides are supported by PUT.
-- language: 15 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'language' FROM kg_entries WHERE name IN (
    'Instruction Tuning指令微调',
    'Chain-of-Thought思维链',
    'Kimi',
    'GPT-4o',
    'Claude 3.5 Sonnet',
    'Perplexity',
    'o1',
    'NotebookLM',
    'DeepSeek-V3',
    'DeepSeek-R1',
    'Grok 3',
    'Kimi K2',
    'GPT-5',
    'Gemini 3',
    'Gemini Notebook'
  );

-- vision: 5 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'vision' FROM kg_entries WHERE name IN (
    'Stable Diffusion Web UI',
    'ComfyUI',
    'DiT扩散Transformer',
    'Sora',
    'Sora 2'
  );

-- spatial: 14 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'spatial' FROM kg_entries WHERE name IN (
    'World Models世界模型',
    'Physical AI物理人工智能',
    'World API',
    'Spatial-TTT空间测试时训练',
    'Cosmos 3',
    'WalkerBench',
    'Atlas (World Labs)',
    'Genie 4',
    'MoWorld 2.0',
    'Spatial Operational Intelligence空间操作智能',
    'Continual Mapping持续建图',
    'Real2Sim2Real现实到仿真再到现实',
    'SpatialVerse',
    'Martel'
  );

-- embodied: 8 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'embodied' FROM kg_entries WHERE name IN (
    'Embodied AI具身智能',
    'Physical AI物理人工智能',
    'VLA视觉—语言—动作模型',
    'Cosmos 3',
    'WalkerBench',
    'Spatial Operational Intelligence空间操作智能',
    'Real2Sim2Real现实到仿真再到现实',
    'SpatialVerse'
  );

-- multimodal: 5 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'multimodal' FROM kg_entries WHERE name IN (
    'GPT-4o',
    'Native Multimodal原生多模态',
    'Gemini 3',
    'Genie 4',
    'skydive'
  );

-- generation: 11 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'generation' FROM kg_entries WHERE name IN (
    'Stable Diffusion Web UI',
    'ComfyUI',
    'DiT扩散Transformer',
    'Sora',
    'Sora 2',
    'World API',
    'Cosmos 3',
    'Atlas (World Labs)',
    'Genie 4',
    'MoWorld 2.0',
    'Martel'
  );

-- perception: 6 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'perception' FROM kg_entries WHERE name IN (
    'GPT-4o',
    'Native Multimodal原生多模态',
    'Computer Use计算机使用',
    'OpenAI Operator',
    'VLA视觉—语言—动作模型',
    'skydive'
  );

-- reasoning: 14 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'reasoning' FROM kg_entries WHERE name IN (
    'Chain-of-Thought思维链',
    'ReAct推理与行动',
    'Reflexion反思',
    'Tree-of-Thoughts思维树',
    'Test-Time Scaling测试时扩展',
    'o1',
    'Reasoning Models推理模型',
    'Reasoning RL推理强化学习',
    'DeepSeek-R1',
    'GRPO组相对策略优化',
    'Grok 3',
    'GPT-5',
    'Gemini 3',
    'RLVR可验证奖励强化学习'
  );

-- training: 10 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'training' FROM kg_entries WHERE name IN (
    'LoRA低秩适配',
    'Instruction Tuning指令微调',
    'RLHF基于人类反馈的强化学习',
    'DPO直接偏好优化',
    'Reasoning RL推理强化学习',
    'GRPO组相对策略优化',
    'Agentic RL智能体强化学习',
    'RLVR可验证奖励强化学习',
    'RSI递归自我改进',
    'Spatial-TTT空间测试时训练'
  );

-- foundation: 18 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'foundation' FROM kg_entries WHERE name IN (
    'FlashAttention',
    'MoE混合专家',
    'DiT扩散Transformer',
    'Sora',
    'Kimi',
    'GPT-4o',
    'Native Multimodal原生多模态',
    'Claude 3.5 Sonnet',
    'o1',
    'Reasoning Models推理模型',
    'DeepSeek-V3',
    'DeepSeek-R1',
    'Grok 3',
    'Kimi K2',
    'GPT-5',
    'Sora 2',
    'Gemini 3',
    'Cosmos 3'
  );

-- agents: 100 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'agents' FROM kg_entries WHERE name IN (
    'ReAct推理与行动',
    'Tool Use工具使用',
    'LangChain',
    'E2B',
    'Reflexion反思',
    'AutoGPT',
    'Generative Agents生成式智能体',
    'Dify',
    'AutoGen',
    'Multi-Agent System多智能体系统',
    'MemGPT',
    'GAIA',
    'AI Agent智能体',
    'CrewAI',
    'Human-in-the-Loop人在回路',
    'LangGraph',
    'Coding Agent编程智能体',
    'OpenHands',
    'AIOS智能体操作系统',
    'OSWorld',
    'Devin',
    'SWE-agent',
    'Mem0',
    'Agentic Workflow智能体工作流',
    'Computer Use计算机使用',
    'MCP模型上下文协议',
    'Workflows vs. Agents工作流与智能体',
    'Agent-Computer Interface智能体计算机接口',
    'Prompt Chaining提示链',
    'LLM Routing模型路由',
    'Orchestrator-Workers编排者—工作者',
    'Parallelization并行化',
    'Evaluator-Optimizer评估者—优化者',
    'Agentic AI智能体式人工智能',
    'OpenAI Operator',
    'Guardrails护栏',
    'Agent Evaluation智能体评测',
    'OpenAI Agents SDK',
    'Agent Handoff智能体交接',
    'Deep Research深度研究',
    'Manus',
    '12-Factor Agents十二要素智能体',
    'Google ADK',
    'A2A智能体互操作协议',
    'Claude Code',
    'OpenCode',
    'Agentic RAG智能体检索增强生成',
    'OpenAI Codex',
    'AgentOps智能体运维',
    'AWS Strands Agents',
    'GitHub Copilot coding agent',
    'Agentic RL智能体强化学习',
    'Gemini CLI',
    'Context Isolation上下文隔离',
    'Kimi K2',
    'Amazon Bedrock AgentCore',
    'Hermes Agent',
    'Deep Agents',
    'Spec-Driven Development规范驱动开发',
    'Agent Client Protocol智能体客户端协议',
    'Agno AgentOS',
    'Agent OS智能体操作系统',
    'Persistent Memory持久记忆',
    'AP2智能体支付协议',
    'Structured Note-Taking结构化记笔记',
    'Subagent子智能体',
    'Agent Loop智能体循环',
    'Claude Agent SDK',
    'Microsoft Agent Framework',
    'OpenAI AgentKit',
    'ChatGPT Atlas',
    'antigravity',
    'Agent Harness智能体框架',
    'Harness Engineering驾驭工程',
    'OpenClaw',
    'OpenAI Frontier',
    'Claude Cowork Plugins',
    'Orca',
    'Claw Code',
    'agentOS (Rivet)',
    'ima Copilot',
    'Tana Agents',
    'Agent Plugins 1.0智能体插件标准',
    'Muscle Memory for Agents智能体肌肉记忆',
    'DeepSeek Harness',
    'OpenAI dot',
    'Agentic Commerce智能体商务',
    'Microsoft Autopilot',
    'Agent 365',
    'ChatGPTforce',
    'AgentArts',
    'Agentic Cloud',
    'skydive',
    'AI Coworker同事',
    'Agent-Native Cloud智能体原生云',
    'Volcengine Managed Agents火山引擎托管智能体',
    'Xiaoda小搭',
    'Graph Memory图谱记忆',
    'Industry Agents产业智能体',
    'Proactive Service Assistant主动服务助理'
  );

-- skills: 24 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'skills' FROM kg_entries WHERE name IN (
    'ReAct推理与行动',
    'Tool Use工具使用',
    'Function Calling函数调用',
    'SWE-agent',
    'MCP模型上下文协议',
    'Agent-Computer Interface智能体计算机接口',
    'A2A智能体互操作协议',
    'Agent Client Protocol智能体客户端协议',
    'AP2智能体支付协议',
    'Claude Agent SDK',
    'Just-in-Time Retrieval即时检索',
    'Superpowers',
    'Agent Skills智能体技能',
    'Progressive Disclosure渐进式披露',
    'ECC',
    'Claude Cowork Plugins',
    'Graphify',
    'REA',
    'Ponytail',
    'treg',
    'Agent Plugins 1.0智能体插件标准',
    'Muscle Memory for Agents智能体肌肉记忆',
    'Interoperable Context可互操作上下文',
    'OpenViking'
  );

-- knowledge: 59 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'knowledge' FROM kg_entries WHERE name IN (
    'RAG检索增强生成',
    'LangChain',
    'LlamaIndex',
    'HyDE假设文档嵌入',
    'Knowledge Graph知识图谱',
    'Generative Agents生成式智能体',
    'Dify',
    'Knowledge Engineering知识工程',
    'MemGPT',
    'Self-RAG自反思检索增强生成',
    'RAPTOR',
    'Firecrawl',
    'Mem0',
    'Perplexity',
    'Contextual Retrieval上下文感知检索',
    'NotebookLM',
    'MarkItDown',
    'Deep Research深度研究',
    'GraphRAG图谱检索增强生成',
    'Agentic RAG智能体检索增强生成',
    'Context Engineering上下文工程',
    'Context Isolation上下文隔离',
    'AGENTS.md智能体指南文件',
    'Persistent Memory持久记忆',
    'Structured Note-Taking结构化记笔记',
    'Context Rot上下文腐化',
    'Subagent子智能体',
    'Just-in-Time Retrieval即时检索',
    'Agent Skills智能体技能',
    'Progressive Disclosure渐进式披露',
    'Graphify',
    'LLM Wiki大模型维基',
    'ima Copilot',
    'Tana Agents',
    'Open Knowledge Format开放知识格式',
    'Gemini Notebook',
    'Personal Context Layer个人上下文层',
    'Reflect Open',
    'Muscle Memory for Agents智能体肌肉记忆',
    'Readwise 2.0',
    'Temporal Knowledge Graph时序知识图谱',
    'OpenAI dot',
    'Ontology本体',
    'Basic Memory 1.0',
    'Compiled Memory编译式记忆',
    'Context Compaction上下文压缩',
    'Microsoft IQ',
    'AI Context Platforms人工智能上下文平台',
    'AWS Context',
    'Context Graph上下文图谱',
    'Interoperable Context可互操作上下文',
    'Khoj 2.0',
    'OpenViking',
    'veKnow',
    'Graphiti 1.0',
    'Enterprise Context企业上下文',
    'Knowledge Compilation知识编译',
    'Xiaoda小搭',
    'Graph Memory图谱记忆'
  );

-- coding: 25 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'coding' FROM kg_entries WHERE name IN (
    'SWE-bench',
    'Coding Agent编程智能体',
    'OpenHands',
    'Devin',
    'SWE-agent',
    'Claude 3.5 Sonnet',
    'Cursor',
    'Vibe Coding氛围编程',
    '12-Factor Agents十二要素智能体',
    'Claude Code',
    'OpenCode',
    'OpenAI Codex',
    'GitHub Copilot coding agent',
    'Gemini CLI',
    'cc-switch',
    'AGENTS.md智能体指南文件',
    'Spec-Driven Development规范驱动开发',
    'Agent Client Protocol智能体客户端协议',
    'Superpowers',
    'antigravity',
    'ECC',
    'Orca',
    'Claw Code',
    'Graphify',
    'Ponytail'
  );

-- infra: 37 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'infra' FROM kg_entries WHERE name IN (
    'FlashAttention',
    'LangChain',
    'LlamaIndex',
    'E2B',
    'Dify',
    'Ollama',
    'AutoGen',
    'Open WebUI',
    'CrewAI',
    'LangGraph',
    'AIOS智能体操作系统',
    'Speculative Decoding推测解码',
    'Firecrawl',
    'Prompt Caching提示缓存',
    'LLM Routing模型路由',
    'OpenAI Agents SDK',
    'Google ADK',
    'AgentOps智能体运维',
    'AWS Strands Agents',
    'Amazon Bedrock AgentCore',
    'Deep Agents',
    'cc-switch',
    'Agno AgentOS',
    'Agent OS智能体操作系统',
    'Claude Agent SDK',
    'Microsoft Agent Framework',
    'OpenAI AgentKit',
    'Agent Harness智能体框架',
    'Orca',
    'agentOS (Rivet)',
    'treg',
    'DeepSeek Harness',
    'AgentArts',
    'Agentic Cloud',
    'Agent-Native Cloud智能体原生云',
    'Volcengine Managed Agents火山引擎托管智能体',
    'OpenViking'
  );

-- evaluation: 16 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'evaluation' FROM kg_entries WHERE name IN (
    'Prompt Injection提示注入',
    'SWE-bench',
    'GAIA',
    'Human-in-the-Loop人在回路',
    'OSWorld',
    'Guardrails护栏',
    'Agent Evaluation智能体评测',
    'AgentOps智能体运维',
    'Context Isolation上下文隔离',
    'Agent OS智能体操作系统',
    'OpenAI AgentKit',
    'Agentic AI Foundation',
    'REA',
    'WalkerBench',
    'KYA了解你的智能体',
    'Agent 365'
  );

-- industry: 30 entries
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id)
  SELECT id, 'industry' FROM kg_entries WHERE name IN (
    'Knowledge Engineering知识工程',
    'AI-Native原生',
    'Amazon Bedrock AgentCore',
    'AP2智能体支付协议',
    'OpenAI Frontier',
    'Claude Cowork Plugins',
    'FDE前沿部署工程师',
    'KYA了解你的智能体',
    'AWU智能体工作量单位',
    'OpenAI dot',
    'Agentic Commerce智能体商务',
    'Microsoft Autopilot',
    'Microsoft IQ',
    'Agent 365',
    'AI Context Platforms人工智能上下文平台',
    'AWS Context',
    'Context Graph上下文图谱',
    'ChatGPTforce',
    'AgentArts',
    'Agentic Cloud',
    'Interoperable Context可互操作上下文',
    'AI Coworker同事',
    'Agent-Native Cloud智能体原生云',
    'Volcengine Managed Agents火山引擎托管智能体',
    'veKnow',
    'Enterprise Context企业上下文',
    'Xiaoda小搭',
    'Enterprise Agent Maturity Model企业智能体成熟度模型',
    'Industry Agents产业智能体',
    'Proactive Service Assistant主动服务助理'
  );
