-- Seed the knowledge graph with the 65 curated opening entries.
-- appeared_on uses the 15th as a representative day inside each editorial signal month;
-- dates, summaries and attributes can all be edited in the Knowledge Graph panel.
-- Stability: ids are deterministic; re-running or inserting over existing rows is ignored.

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('ai-agent', 'AI Agent', 'concept', '2024-01-15', '从回答问题，到自主规划并完成任务的智能体。

AI Agent 以大模型为推理核心，把目标拆解成步骤，调用工具、读写记忆，再根据环境反馈调整下一步。它真正改变的是软件的使用方式：人不再逐项操作，而是交付一个结果。编程、深度研究和桌面自动化，是这一范式最先落地的战场。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('moe', 'MoE', 'technology', '2024-01-15', '稀疏混合专家：每次只激活一部分参数，却拥有更大的模型容量。

MoE 用路由网络为每个 token 选择少数专家计算，让总参数量很大而单次推理只激活一部分。Mixtral、DeepSeek 等开源模型让稀疏架构成为大模型降本增效的重要路线。挑战在于路由均衡、通信开销和训练稳定性。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('dit', 'DiT', 'technology', '2024-02-15', '用 Transformer 替代 U-Net 的扩散模型主干，撑起高质量视频生成。

Diffusion Transformer 把扩散去噪过程放在 Transformer 上进行，可扩展性明显优于早期卷积结构。Sora 在 2024 年初展示的长视频让 DiT 路线成为行业焦点，随后被广泛用于图像与视频生成模型。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('sora', 'Sora', 'product', '2024-02-15', 'OpenAI 的文生视频模型，让“一句话生成一段世界”被看见。

Sora 在 2024 年初展示的长镜头、角色一致性和物理互动引发轰动，也把视频生成从短片段玩具推向内容生产的核心议题。它让业界重新讨论扩散模型、世界模拟器与创意工作的边界，同时暴露了成本、真实性和版权的长期问题。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('ai-native', 'AI 原生', 'concept', '2024-03-15', '不是给旧软件加聊天框，而是围绕模型重新设计产品。

AI 原生意味着交互、数据流和商业模式都从模型能力出发：产品默认由自然语言驱动，AI 能理解上下文并采取行动，用户不必先学会复杂菜单。它的检验标准不是有没有 AI 按钮，而是去掉 AI 后产品是否还成立。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('kimi', 'Kimi', 'product', '2024-03-15', '月之暗面的智能助手，以超长上下文处理进入大众视野。

Kimi 在 2024 年凭借几十万至上百万字的超长上下文与文件阅读走红，让“把整份资料丢给 AI”成为中国用户的日常习惯。它验证了长文本不只是参数指标，而可以成为差异化产品体验，也拉开了国内 AI 助手投流与用户心智竞争的序幕。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('speculative-decoding', 'Speculative Decoding', 'technology', '2024-04-15', '小模型先草拟多个 token，大模型并行验证，让推理更快。

自回归生成逐个 token 输出，速度受显存带宽限制。投机采样让廉价的小模型或草稿头先猜几步，再由目标模型一次并行验收，在不改变输出分布的前提下减少昂贵前向次数。它成为推理加速的重要工程工具，并演化出多 token 预测等路线。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('devin', 'Devin', 'product', '2024-04-15', '最早引爆讨论的“AI 软件工程师”，能规划、编码、调试并操作终端。

Cognition 在 2024 年展示的 Devin 拥有自己的 shell、代码编辑器和浏览器，可以端到端承接软件任务。它让“AI 替代初级工程师”的叙事迅速扩散，也引发了演示效果与真实可靠性的争论。无论能力边界如何，它确立了自主编程 Agent 的产品原型。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('native-multimodal', '原生多模态', 'technology', '2024-05-15', '一个模型端到端理解文本、图像与音频，而不是外挂多个模块。

GPT-4o 展示的端到端多模态让视觉和音频输入输出在同一模型中低延迟交互。相较“语音转文字再交给语言模型”的拼接方案，原生多模态保留语气、情绪和视觉语境，使实时语音助手和屏幕理解更自然。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('gpt-4o', 'GPT-4o', 'product', '2024-05-15', 'OpenAI 的“全能”模型，把文本、视觉和实时语音放进同一个交互。

GPT-4o 在 2024 年 5 月发布，主打原生多模态与更低的响应延迟：可以看图像、听语气，并以接近真人的节奏对话。它把 GPT-4 级能力带进免费层，成为生成式 AI 走向大众实时助手的重要节点。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('embodied-ai', '具身智能', 'concept', '2024-06-15', '让智能拥有身体，在真实世界里感知、移动和操作。

具身智能把视觉、语言和动作放进机器人等物理载体中。与只处理信息的软件不同，它必须应对真实世界的延迟、噪声与不可逆后果。人形机器人、自动驾驶和灵巧手是典型方向，核心难题是从“看懂”跨越到“稳定做到”。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('claude-35-sonnet', 'Claude 3.5 Sonnet', 'product', '2024-06-15', 'Anthropic 的推理与编程主力，Artifacts 让生成内容可直接预览。

Claude 3.5 Sonnet 在 2024 年中成为兼具速度、代码能力和自然语感的代表，Artifacts 让人可以在对话旁直接查看和迭代生成的页面、代码与文档。它在开发者中积累了极强口碑，也为后来 Claude Code 等 Agent 产品打下用户与能力基础。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('world-models', '世界模型', 'concept', '2024-07-15', '让 AI 在内部推演世界如何变化，而不只是预测下一个词。

世界模型学习环境的动态规律，能够预测某个动作之后世界会变成什么样。Sora 把视频生成称为“世界模拟器”的尝试，让这一概念进入主流视野。它被视为视频生成、自动驾驶、机器人和通用智能共同的基础能力，但“生成逼真画面”与“真正理解物理”仍有距离。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('perplexity', 'Perplexity', 'product', '2024-07-15', '把搜索引擎重做成带引用、会追问的 AI 答案引擎。

Perplexity 在 2024 年快速走向主流：用户得到一个综合后的答案，同时看到分步来源和可追问的线索。它验证了“答案而不是十条链接”的需求，也正面挑战传统搜索与内容出版生态。准确性、引用质量与商业分发仍是争议核心。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('agentic-workflow', 'Agentic Workflow', 'concept', '2024-08-15', '让模型反思、调用工具、协作迭代，而不是一次生成。

吴恩达在 2024 年推广了这一提法：与其只优化一次提示词，不如把复杂任务拆成规划、执行、反思、修正的循环。一个模型也可能通过工作流设计，在写代码等任务上超过更强的单次调用。它标志着应用重心从“模型能力”转向“系统编排”。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('prompt-caching', 'Prompt Caching', 'technology', '2024-08-15', '缓存重复的长提示词前缀，大幅降低延迟与调用成本。

当系统提示词、工具定义和长文档被反复发送时，缓存已计算的中间状态可以避免重复计算。Anthropic、OpenAI 等相继推出提示缓存，让 Agent 多轮调用、长文档问答和代码助手更经济。它也使上下文组织方式成为优化问题：稳定内容放前面，变化内容放后面。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('cursor', 'Cursor', 'product', '2024-08-15', 'AI 原生代码编辑器，把补全、聊天和跨文件修改变成日常编程界面。

Cursor 从 VS Code 生态长出，却围绕模型重构编辑器体验：预测下一次跳转、理解整个仓库、跨文件生成修改。它在 2024 至 2025 年成为增长最快的开发工具之一，证明了在巨头模型之上，产品交互与工作流仍能建立强品牌。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('reasoning-models', '推理模型', 'concept', '2024-09-15', '在给出答案前投入更多思考，用测试时计算换取深度推理。

推理模型把额外算力花在回答前的思考过程上，通过更长的内部推理链解决数学、代码和科学问题。OpenAI o1 让这一路线成为行业焦点，也带来新的权衡：推理越深，延迟、成本和不可见的思维链越长。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('reasoning-rl', 'Reasoning RL', 'technology', '2024-09-15', '用强化学习训练模型生成更长的思考过程，学会推理与自我检查。

o1 的关键技术之一是让模型通过强化学习优化思考行为：在试错中学会拆解、验证、回溯，而不是只模仿人类文本。它标志着预训练之后的 RL 阶段成为能力提升的新引擎，也引出如何保证推理忠实、可解释与可评估的问题。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('o1', 'o1', 'product', '2024-09-15', 'OpenAI 的首个推理模型系列，先思考再回答，重新定义缩放方向。

o1 在 2024 年 9 月以预览形式出现，在数学、科学和代码竞赛型任务上显著超越当时的 GPT-4o。它用更长的内部思考换取准确率，开启了 o 系列、R1、Gemini Thinking 等推理模型竞赛。代价是更慢、更贵，且思维链不对外完整展示。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('computer-use', 'Computer Use', 'concept', '2024-10-15', '让模型像人一样看屏幕、点击鼠标和键盘操作软件。

Computer Use 把屏幕截图交给视觉模型，由它决定点击、输入或滚动的位置，让 Agent 直接操作没有开放 API 的传统软件。它打开了通用自动化的想象空间，也暴露了速度、误操作、权限和提示注入风险。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('notebooklm', 'NotebookLM', 'product', '2024-10-15', '只基于你上传资料回答并带引用的 AI 研究笔记本。

NotebookLM 把多份文档、链接、音视频变成可对话的来源集合，回答紧扣材料并给出引用。2024 年的 Audio Overviews 用两位 AI 主播对谈资料而爆红，证明知识产品可以有全新的消费形态。它后来更名为 Gemini Notebook。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('mcp', 'MCP', 'technology', '2024-11-15', '模型上下文协议：让 AI 用统一接口连接工具、数据与记忆。

Anthropic 在 2024 年 11 月开源 MCP。它把工具和资源封装成标准 Server，任何支持的 AI 客户端都能发现并调用，类似 AI 世界的 USB-C 接口。2025 年后 MCP 被几乎所有主流助手与开发工具采用，生态从本地文件、数据库延伸到企业应用和个人知识库。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('deepseek-v3', 'DeepSeek-V3', 'product', '2024-12-15', '高效训练的开源稀疏大模型，证明强模型不必只靠巨额算力。

DeepSeek-V3 是 671B 总参数、每 token 激活约 37B 的 MoE 模型，以相对低得多的训练成本达到一线开源水平。它让行业重新审视架构、数据与工程优化带来的效率空间，也为次月 R1 的爆发奠定了基础。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('physical-ai', 'Physical AI', 'concept', '2025-01-15', '智能从屏幕走进机器人、汽车和工厂的物理世界。

黄仁勋在 CES 2025 上大力推广 Physical AI，强调 AI 不只要理解文本和图像，还要理解重力、惯性、接触与空间关系，并在机器人、自动驾驶和智能制造中行动。它把生成式 AI 与仿真、合成数据和机器人基础模型连接起来。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('grpo', 'GRPO', 'technology', '2025-01-15', '无需价值网络的强化学习算法，靠组内相对表现优化推理。

Group Relative Policy Optimization 让同一问题采样多个回答，用组内相对得分作为优势信号，省去传统 PPO 中与策略同样大的价值模型。DeepSeek-R1 等公开让 GRPO 成为复现推理训练的热门方法，随后出现大量变体。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('deepseek-r1', 'DeepSeek-R1', 'product', '2025-01-15', '开放权重的推理模型，以低成本达到 o1 级表现并引爆全球。

DeepSeek-R1 在 2025 年 1 月发布，展示强化学习可以激发强大的长链推理，同时公开权重和蒸馏小模型，迅速登顶多国应用榜。它引发了对算力开支、闭源护城河与开源推理的重新估值，也让推理能力从此不再只是少数闭源模型的专利。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('vibe-coding', 'Vibe Coding', 'concept', '2025-02-15', '用自然语言描述想要的感觉，让 AI 写代码，人只管体验与方向。

Andrej Karpathy 在 2025 年 2 月提出这一说法：充分信任模型，用自然语言告诉它要改什么，自己很少逐行读代码，而是运行后凭感觉反馈。它降低了创造软件的门槛，也让工程审查、可维护性和安全责任成为新的瓶颈。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('grok-3', 'Grok 3', 'product', '2025-02-15', 'xAI 的旗舰模型与 DeepSearch，强调实时信息与 X 生态。

Grok 3 在 2025 年 2 月发布，xAI 以大规模 GPU 集群训练和强推理、深度搜索作为卖点。它接入 X 的实时内容生态，形成区别于其他助手的资讯与观点视角，也把马斯克阵营的模型竞赛推向新阶段。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('deep-research', 'Deep Research', 'concept', '2025-03-15', '让模型自主搜索、阅读大量资料，并写出带引用的研究报告。

Deep Research 把 Agent 循环用于研究：先拆问题，再多轮搜索、打开网页、交叉验证，最后综合成有引用的长报告。它把“搜索框”升级为“初级研究员”，但研究者仍需检查来源质量、遗漏与过时信息。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('graphrag', 'GraphRAG', 'technology', '2025-03-15', '先从语料抽取实体关系并建图，再基于图与社区摘要回答全局问题。

传统向量 RAG 擅长找相似片段，却难回答“整个数据集有哪些主题、它们如何联系”这类全局问题。GraphRAG 用 LLM 抽取实体和关系，构建图与分层社区摘要，查询时结合局部细节与全局结构。代价是建图成本与非结构化抽取误差。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('manus', 'Manus', 'product', '2025-03-15', '一夜刷屏的通用 AI Agent，从指令直接交付文档、网站与研究报告。

Manus 在 2025 年 3 月以“手脑并用”的通用 Agent 定位刷屏，能够自行拆解任务、浏览资料、编写代码并交付可验证成果。邀请码一度被炒到高价，也引发对演示任务可复现性与通用 Agent 壁垒的质疑。它让“交代一整个任务”成为大众可理解的产品语言。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('a2a', 'A2A', 'technology', '2025-04-15', 'Agent2Agent 协议：让不同厂商的智能体相互发现、协作与交付任务。

Google 在 2025 年 4 月推出 A2A 并贡献给开放社区，目标是让由不同框架构建的 Agent 能跨边界通信。Agent 通过 Agent Card 描述能力，以任务为单位交换消息和产物。它与 MCP 解决的方向不同：MCP 更偏 Agent 连接工具，A2A 更偏 Agent 与 Agent 协作。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('claude-code', 'Claude Code', 'product', '2025-04-15', '住在终端里的编程 Agent，理解代码库、修改文件并运行测试与 Git。

Claude Code 从命令行起步，把 Agent 直接放进开发者已有的项目与工具链：读懂仓库、规划改动、执行命令、根据报错迭代。它没有试图替代 IDE，却成为严重依赖终端的工程师最爱的 Agent 之一，并快速扩展到 IDE、Web 与桌面。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('agentic-rag', 'Agentic RAG', 'technology', '2025-05-15', '让检索成为 Agent 的主动循环：拆题、改写、选源、验证、再搜索。

基础 RAG 一次性取回片段就生成；Agentic RAG 则让模型判断信息是否足够、下一步查什么、该用向量库还是网页或数据库，并在验证后综合。它提升了复杂问题的召回与准确性，同时增加延迟、成本和不可预测性，需要轨迹与评测。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('openai-codex', 'OpenAI Codex', 'product', '2025-05-15', '运行在云端沙箱里的并行编程 Agent，在 ChatGPT 中认领软件任务。

OpenAI 在 2025 年 5 月以 Codex 命名新的云端软件工程 Agent。每个任务在隔离环境里读写仓库、运行测试并返回可审查的改动，可并行处理多个请求。它把编程从本地助手延伸到可委派的云端劳动力，后来也推出 CLI 与 IDE 形态。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('context-engineering', 'Context Engineering', 'concept', '2025-06-15', '比提示词工程更大：为模型组织此刻最正确的信息与工具。

当模型能力越来越强，瓶颈从“怎么写提示词”转向“模型此刻能看到什么”。上下文工程要决定哪些指令、资料、记忆、工具定义和中间结果进入有限的上下文窗口，并在合适的时机压缩、检索和更新。它把提示词变成一套信息系统设计。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('agentic-rl', 'Agentic RL', 'technology', '2025-06-15', '把工具调用、多轮环境交互写进强化学习，训练真正会做事的 Agent。

传统 RL 多用于单轮数学或代码题；Agentic RL 把模型放进搜索、编程、浏览等环境，让它多轮行动并从最终结果学习。难点是奖励稀疏、环境昂贵、交互轨迹长，以及如何避免模型钻奖励空子。它是从会推理的模型走向可靠执行者的关键一步。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('gemini-cli', 'Gemini CLI', 'product', '2025-06-15', 'Google 开源的终端 AI Agent，把 Gemini 与搜索、MCP 带进命令行。

Gemini CLI 在 2025 年 6 月开源发布，提供免费额度较高的终端 Agent，可读本地文件、运行命令、调用 Google 搜索并连接 MCP。它直接对标 Claude Code 等工具，强化了 Google 在开发者 Agent 场景的存在感。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('kimi-k2', 'Kimi K2', 'product', '2025-07-15', '月之暗面的万亿参数开放权重模型，专攻 Agent 与工具使用。

Kimi K2 是总参数超过一万亿的稀疏 MoE 模型，每 token 激活约数百亿参数，训练重点放在代码、工具调用和长程 Agent 任务。它代表了开放权重模型从“聊天更强”向“更能动手”的转向，也持续为 Kimi 助手与开发者生态供能。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('vla', 'VLA', 'technology', '2025-08-15', '视觉—语言—动作模型：直接看环境、听懂指令并输出机器人动作。

VLA 把视觉编码器、语言理解与动作解码放进统一模型，让机器人可以泛化到新指令和新物体。与先识别再规划的模块化流水线不同，它尝试端到端学习感知到动作的映射。数据规模、实时性和安全仍是落地瓶颈。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('gpt-5', 'GPT-5', 'product', '2025-08-15', 'OpenAI 的统一模型系统，自动调用快速模型或深度推理。

GPT-5 在 2025 年 8 月发布，不再让用户手动在多个模型间选择，而是由系统判断问题难度并路由到合适的推理深度。它强调更少幻觉、更强代码与真实任务表现，把行业竞争从单点基准拉回可靠性、产品整合和成本效率。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('persistent-memory', '持久记忆', 'concept', '2025-09-15', '让 Agent 跨会话记住你是谁、做过什么、正在推进什么。

没有记忆的 AI 每次对话都从零开始。持久记忆抽取并保存用户偏好、项目状态、历史决策和经验，在之后的交互中主动召回。产品竞争点开始从“更聪明的一轮回答”转向“越用越懂你”，但记忆也是隐私风险：记错、过时与不可删除都会损害信任。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('sora-2', 'Sora 2', 'product', '2025-09-15', '更强的音画同步视频生成，配套独立社交 App 探索 AI 内容消费。

Sora 2 把视频生成推进到更符合物理直觉、带同步对白与音效的阶段，并上线独立的 Sora App，尝试让用户用文本扮演自己或他人、生成并分享短视频。它既是生成技术的升级，也是 OpenAI 对 AI 原生社交与注意力入口的下注。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('ai-browser', 'AI 浏览器', 'concept', '2025-10-15', '浏览器从展示网页，变成能理解页面并替你操作的 Agent。

当 ChatGPT Atlas、Comet 等产品把对话、记忆和自动化直接放进浏览器，入口之争延伸到用户每天停留最久的网页。AI 浏览器不仅回答问题，还能总结当前页面、跨标签比较、代填表单。代价是上下文高度敏感：浏览历史、登录态和页面内容可能暴露给模型。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('agent-skills', 'Agent Skills', 'technology', '2025-10-15', '把流程知识写成可发现的指令、脚本和资源，让 Agent 按需加载。

Agent Skills 用文件夹封装一个领域的操作手册、脚本和资源，平时只暴露简短描述，需要时再逐层读取，避免把所有流程塞进上下文。它让专业知识可以像插件一样复用，也便于团队沉淀 SOP。社区标准与各大 Agent 工具随后开始跟进。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('chatgpt-atlas', 'ChatGPT Atlas', 'product', '2025-10-15', 'OpenAI 的 AI 原生浏览器，让 ChatGPT 理解页面并代你上网。

Atlas 把 ChatGPT 放进浏览器本身：侧栏可以读取当前标签、记住浏览上下文，Agent Mode 能按自然语言指令跨页面点击与操作。它让浏览器从被动窗口变成行动入口，也意味着 OpenAI 直接进入 Google Chrome 与微软 Edge 的核心地盘。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('gemini-3', 'Gemini 3', 'product', '2025-11-15', 'Google 的新一代多模态旗舰，把深度推理带进搜索、办公与开发。

Gemini 3 在 2025 年 11 月发布，强化原生多模态、复杂推理、代码与 Agent 能力，并直接接入 Gemini App、Search 和开发者工具。Google 的优势在于模型、搜索、安卓、Workspace 与 TPU 的全栈整合，Gemini 3 也是其把前沿能力分发给数十亿用户的关键跳板。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('rlvr', 'RLVR', 'technology', '2025-12-15', '可验证奖励强化学习：用能被程序判对错的结果训练推理。

RLVR 把数学答案、单元测试、格式约束等可自动验证的结果作为奖励，让模型在没有人工偏好标注的情况下大规模提升推理能力。它是 DeepSeek-R1、o 系列等推理模型背后的重要思路。但可验证领域的高分不自动等于开放任务上的真实判断力。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('openclaw', 'OpenClaw', 'product', '2026-01-15', '开源个人 Agent，常驻你的消息入口，并在授权下操作电脑与工具。

OpenClaw 在 2026 年初迅速走红，把个人 Agent 从网页聊天带入常驻的即时通讯入口：它可以长期在线、接收任务、调用工具、浏览或操作本地电脑，并连接多种模型与渠道。它代表了 Agent 的去平台化尝试，也把本地权限、提示注入与供应链安全问题推到台前。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('llm-wiki', 'LLM Wiki', 'concept', '2026-04-15', '让 LLM 把原始资料持续编译成可维护、可追溯的个人 Wiki。

Andrej Karpathy 提出的新范式：大多数 RAG 每次提问都重新检索、重新综合，知识不会积累；LLM Wiki 则让 Agent 把不可变的原始资料整理成相互链接的 Markdown 页面，把好的问答重新归档，并定期检查矛盾与过时内容。知识被编译一次、持续更新，而不是每次从碎片重新拼装。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('ima-copilot', 'ima Copilot', 'product', '2026-05-15', '腾讯 ima 的知识型 Agent，用长期记忆与 Skills 让知识库直接参与执行。

ima 在 2026 年 5 月全面开放 Copilot。它不仅是问答框，而是拥有用户档案、长期记忆和经验技巧的知识 Agent：可以读取 ima 中的笔记、文件和资料，结合全网搜索与可扩展 Skills，完成跨资料整理、调研与内容生成，并写回知识资产。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('tana-agents', 'Tana Agents', 'product', '2026-05-15', '让 AI 理解整张类型化知识图谱，用自然语言配置结构并在会议与工作中调用 Agent。

2026 年 Tana 将产品线分化为继续演进的 Tana Outliner 与全新的 AI 原生 Tana。新版本把知识图谱中的 Types 和 Fields 交给 AI 按描述自动配置，并让 Agents 参与语音会议、捕获决策、更新工作项。它代表结构化知识库从“人来建数据库”走向“描述工作流，AI 组装并运行”。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('personal-context', '个人上下文层', 'concept', '2026-07-15', '把偏好、项目和历史决策，变成所有 AI 都能调用的持续上下文。

模型能力逐渐趋同后，真正个性化的差异来自你是否能把长期积累的上下文交给模型：你的目标、关系、写作风格、过往判断和当前项目。它不只是给某个聊天机器人加记忆，而是让多个 Agent 通过标准接口共享同一份可控的个人语义层。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('gemini-notebook', 'Gemini Notebook', 'product', '2026-07-15', 'NotebookLM 更名为 Gemini Notebook，从研究工具融入 Gemini 与搜索。

Google 在 2026 年 7 月把 NotebookLM 正式更名为 Gemini Notebook，保留用户定义来源、带引用研究和生成多模态认知成果的核心，同时逐步提供云端安全计算环境执行代码与复杂分析，并成为 Gemini 应用与 Google Search 生态的一部分。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('reflect-open', 'Reflect Open', 'product', '2026-07-15', 'Reflect 从零重写的开源版本：本地 Markdown、每日笔记、双链，以及原生 AI 友好。

2026 年 7 月，Reflect 团队发布全新的 Reflect Open，将其重写为本地优先、开源、Markdown 优先的 AI 原生笔记应用。它保留每日笔记、双向链接、快速捕捉和键盘优先体验，同时让 Agent 可以直接读写你的纯文本知识。它是老牌云端产品向开放数据与 AI Agent 时代转型的一个鲜明样本，但移动端和生态仍处在早期。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('agent-harness', 'Agent Harness', 'technology', '2026-08-15', '把模型、工具、沙箱、记忆和调度组装成能长期干活的 Agent 运行环境。

Agent Harness 是包裹在模型外面的工程骨架：它负责构造上下文、路由工具调用、管理会话与子任务、隔离执行环境、处理审批和失败恢复。随着开放权重模型能力接近，越来越多产品差异来自 harness 而非模型本身。DeepSeek Harness 在 2026 年 8 月以 MIT 协议开源，是这一层走向开放和插件化的代表。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('readwise-20', 'Readwise 2.0', 'product', '2026-08-15', '阅读资料库进化为能跨全库对话、引用原文并连接 Agent 的记忆层。

Readwise 在 2026 年 8 月推出 2.0 与 Reader 大更新。Global Ghostreader 让用户与整个收藏资料库对话，并链接回具体段落；移动 App 重建，搜索增强，同时通过 MCP 把高亮和阅读记忆开放给 Claude 等 AI。它展示了“稍后读”如何演化为个人知识入口。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('temporal-knowledge-graph', '时序知识图谱', 'technology', '2026-09-15', '给每一条事实记录“何时为真、何时获知”，让 Agent 记住知识的演变。

普通 RAG 只保存相似文本，无法判断某条信息何时生效、是否已被更新。时序知识图谱为实体关系附加双时间维度：事件发生的时间与系统知道它的时间，并保留来源。当用户问“这家公司现在是什么状况”，Agent 可以按时间点恢复当时的事实并解释变化。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('compiled-memory', 'Compiled Memory', 'concept', '2026-11-15', '把原始信息预先编译成稳定、可更新的长期记忆，而不是每次查询都重新拼凑。

Compiled Memory 是从 RAG 走向持续记忆的另一种表述：系统在资料进入时完成提炼、去重、建立关联并写成结构化条目，之后的回答直接使用这些已编译知识，再把新结论回写。LLM Wiki、Basic Memory 等实践都在朝这个方向走，关键区别是记忆是否可版本化、可追溯、可纠正。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('agentic-commerce', 'Agentic Commerce', 'concept', '2026-11-15', '能自主研究、比价、下单和售后处理的购物 Agent，重塑品牌与交易入口。

Agentic Commerce 让 AI 代表用户跨商家搜索、比较、决策甚至完成支付，商家则通过机器可读的商品、库存、价格与结算接口争取被 Agent 选中。它把电商竞争从页面转化率推向“机器可读性”与信任授权，身份认证、责任归属和推荐偏见是落地难点。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('context-compaction', 'Context Compaction', 'technology', '2026-11-15', '在长任务中压缩、摘要和重建上下文，让 Agent 的“工作记忆”不断档。

长程 Agent 的对话与工具输出很快会撑满上下文窗口。Context Compaction 通过分层摘要、保留关键决策与文件状态、淘汰低价值片段来继续任务，类似给 Agent 做一次可恢复的工作记忆压缩。难点是压缩会遗漏细节，因此需要外部记忆、可回溯日志与任务状态检查点。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('basic-memory-10', 'Basic Memory 1.0', 'product', '2026-11-15', '文件优先的 AI 记忆层：Markdown 是真相，知识图谱通过 MCP 供 Agent 读写。

Basic Memory 在 2026 年 10 月末达到 1.0，开源核心与托管云共同支持 Wiki、实时笔记、文档导入和 Agents。它坚持本地 Markdown 文件是唯一事实来源，数据库只是索引，再用 MCP 把相互链接的知识图谱开放给 Claude、Codex 等客户端。它是 LLM Wiki 理念的产品化代表。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('ai-coworker', 'AI 同事', 'concept', '2026-12-15', '从“工具”变成能承接职责、协同交付的数字同事。

随着 Agent 能长时间运行、使用工具并记住项目，产品叙事从助手转向同事：它不只是等待指令，而是围绕目标主动推进、汇报进展和交付成果。真正的组织变化不只在模型，而在权限、流程、验收标准以及人如何重新分配工作。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, created_at, updated_at) VALUES ('khoj-20', 'Khoj 2.0', 'product', '2026-12-15', '开源个人 AI“第二大脑”的第二个大版本，把研究、长期记忆与 MCP 装进自托管工作流。

Khoj 2.0 在 2026 年 12 月发布，支持可实时调整方向的研究模式、跨笔记与网页的并行工具调用、长期记忆、MCP 与自托管多用户登录。它坚持自托管和可选本地模型，让个人 AI 能跨自己的资料持续工作。发布说明同时宣布项目进入维护模式，团队转向新的本地 AI 同事 Pipali，因此它更适合作为成熟参考与自托管选择，而非持续高速迭代的新平台。', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

-- Reusable attribute vocabulary
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-487b91042c7cf27a19e23ea8', 'LLM', 'llm', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-423614833cbdcee4c5d05f43', 'Planning', 'planning', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f04b4375ca0f35d4dd258346', 'Tool Use', 'tool use', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4b6f50ec6e0629790e0dad1d', 'MoE', 'moe', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d7af78c1f4c4a2defc543020', 'Sparse', 'sparse', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4ca303a3bf7ddf7be8652031', 'Architecture', 'architecture', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-151014a3ae7fe440df23dcf4', 'Diffusion', 'diffusion', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-361b904b27614818f00b146a', 'Transformer', 'transformer', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0cab1c9617404faf2b24e221', 'Video', 'video', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7d3194f79e645c42e4396dda', 'OpenAI', 'openai', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c6a75ea8ff57dd1ae87cf3fe', 'Text-to-Video', 'text-to-video', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f3c4df28d5e36ac768a698aa', 'Generative Media', 'generative media', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b289d05a3a12447ee4982f3c', 'AI-Native', 'ai-native', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-07302499974f21b9e32dcccf', 'UX', 'ux', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a8792157cb4f27fb949c035f', 'Product', 'product', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b5251b35f15bedc42988b2e4', 'Moonshot AI', 'moonshot ai', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a39a7ffad4a3013f29da97b8', 'Assistant', 'assistant', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b416151cf691c49e9a1addad', 'Long Context', 'long context', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-925733dafd743699fa174093', 'Inference', 'inference', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d8e10b886ebc5a77f46dd0b8', 'Draft Model', 'draft model', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bbccb9c002d5ed5994789fd8', 'Speed', 'speed', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ac32f27ba7a1346f43c0fa86', 'Cognition', 'cognition', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-31a85e22a24a7a4fba06c2c6', 'Coding Agent', 'coding agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6c5e11d2e93c7349d232b9c8', 'Autonomous', 'autonomous', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9caff5d2d21a7379826f5ad8', 'Multimodal', 'multimodal', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a2a69af70d1b9be70f1abf82', 'GPT-4o', 'gpt-4o', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6091cb58f7fefea5dafc7190', 'Realtime', 'realtime', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-cfb12585da56e4c0e3e189f2', 'Omni', 'omni', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ca946d05cc8d1985bcb5cb58', 'Embodied AI', 'embodied ai', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7793ba1ad02f2d82e91cebd7', 'Robotics', 'robotics', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bf3d908528abc90aa765f0f2', 'VLA', 'vla', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c70eca6b0f88f44d81a41311', 'Anthropic', 'anthropic', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c857d09db23e6822e3600bc0', 'Claude', 'claude', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0f50505ce224077f07404b3e', 'Artifacts', 'artifacts', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-501541f4a9e2c6b4f2891007', 'World Models', 'world models', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-32e4bc02a7ccf34d72692db7', 'Simulation', 'simulation', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9bffbb48609a03ff380a0b18', 'Answer Engine', 'answer engine', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2419329067823cab5b4e5ac5', 'Search', 'search', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6058e1ef6b9354a94c0d3f2f', 'Citations', 'citations', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-da7f739f627198465eeab537', 'Workflow', 'workflow', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f30409c51a78ed6906df6e53', 'Reflection', 'reflection', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-74a91990e340be9dafd841be', 'Orchestration', 'orchestration', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-26e1d998f3c3d40adf911c67', 'KV Cache', 'kv cache', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9f82f7b375f4aa1bd7d50abe', 'Cost', 'cost', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7deb7a951ec3b81573a7bf1e', 'IDE', 'ide', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9623c1ece5cf9eac8c087030', 'Coding', 'coding', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7508386a20565f5cbc526eee', 'Tab', 'tab', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0c4d01e81bb3d1fd0dc4a0b4', 'Reasoning', 'reasoning', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8cc6005d021949366140e321', 'Test-time Compute', 'test-time compute', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2352da7280f1decc3acf1ba8', 'o1', 'o1', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-52df7f2f1048dc2201a77314', 'RL', 'rl', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-74c1451971265462ca972707', 'Chain-of-Thought', 'chain-of-thought', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-cb44c4a62392a7188cb706cd', 'GUI Agent', 'gui agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5944ae849448011ca08c3785', 'Vision', 'vision', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6d65ed5c750019a199c61a33', 'Automation', 'automation', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bbdefa2950f49882f295b128', 'Google', 'google', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-66f62d1807d3821a3865f257', 'Research', 'research', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4b6cf0967685bbdda0bd63c7', 'Audio Overview', 'audio overview', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-10182ab855ff772753c05b2f', 'MCP', 'mcp', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2ea88c7a30351b12a4dcfc06', 'Protocol', 'protocol', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f9d35d43770d39092a663e66', 'Tools', 'tools', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6f7ac1823da81d2e52d1a154', 'DeepSeek', 'deepseek', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-17c27200a8205ccd632c1580', 'Open Weights', 'open weights', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6a7995ccf20ebcec635fe97d', 'Physical AI', 'physical ai', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8d4321d936320802386311d2', 'NVIDIA', 'nvidia', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-53aab051f019fbdb375a414f', 'GRPO', 'grpo', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5c4b21cb1af8ec79fa806f76', 'Prototyping', 'prototyping', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b618269306c82a1526022ad1', 'Karpathy', 'karpathy', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6fcba5d96a4fadfdd63064cf', 'xAI', 'xai', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0397d7790da4cbd068127d3d', 'DeepSearch', 'deepsearch', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f0f8d2e716fe66cc7f0161f6', 'GraphRAG', 'graphrag', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0071e48609dfd9e6a2f62b99', 'Knowledge Graph', 'knowledge graph', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a3e690053061793bb12ad4c3', 'RAG', 'rag', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bb1f00cfa6c8bedfe4dd2790', 'General Agent', 'general agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-50c0152c2952082aeaf42788', 'China', 'china', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-df99071b995e15cbf658bfb6', 'Task Automation', 'task automation', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ee307d3dce4d0e393b344e13', 'A2A', 'a2a', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7b84a5a2f48de6c6234dca6c', 'Interop', 'interop', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-62ab802896aed6ae354bde50', 'Multi-Agent', 'multi-agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4e686af7bdcc5ae005a24762', 'Terminal', 'terminal', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-68447275a0bba53daf86c766', 'Cloud Agent', 'cloud agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0c7d337a1546a9a8f5554578', 'Software Engineering', 'software engineering', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ea7792a26f405e2ae9c6f49c', 'Context', 'context', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c064fbca9d9de8dd9bb06249', 'Memory', 'memory', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c2e8368c7567c7de50f8db5f', 'Agentic RL', 'agentic rl', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d5f6d542a1922158d330812f', 'Environments', 'environments', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1ae64990e804a162b3728158', 'Open Source', 'open source', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c247e9808f5e81b86fef7da1', 'Agentic', 'agentic', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-82f07763b1a52892e3a83014', 'Embodied', 'embodied', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-74c95604043427f0bee1d0e1', 'Router', 'router', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-fc0e1b7a7a0857c97097684a', 'Personalization', 'personalization', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8c70b25cbbbe8e7935bbc705', 'Agents', 'agents', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3e860f41a5ea92c49803d6ec', 'Social', 'social', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d4c3e8a11256ab82a4fc7256', 'Browser', 'browser', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d4f0bc5a29de06b510f9aa42', 'Agent', 'agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7c82602500857aa6ed0cf38c', 'Atlas', 'atlas', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7189cc442a4a74790666b611', 'Agent Skills', 'agent skills', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d9c0d34144c1defc65b0d4f0', 'Reuse', 'reuse', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-dc977367e8bed28d77918080', 'Agent Mode', 'agent mode', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-08b3a181d65d7f9d93e7dc44', 'RLVR', 'rlvr', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0d98e29f2982758aafec6a3e', 'Verifiable Rewards', 'verifiable rewards', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d60c4449fc37b3accde53677', 'Personal Agent', 'personal agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e2dcc34d45138381e66a00c4', 'Messaging', 'messaging', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-051461f4a5cda5d8a7640e46', 'LLM Wiki', 'llm wiki', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8d00a17842b0fa5d5751047a', 'Knowledge Compilation', 'knowledge compilation', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bc18f7068971a44e264848ec', 'Markdown', 'markdown', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9c8ae69b84f21a2e46df9edf', 'Tencent', 'tencent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d2fd9e936b28c4a16fa9efc5', 'Knowledge Agent', 'knowledge agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-aa9083425ba443a21f394ab1', 'Tana', 'tana', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-028f99a2fde9e8c339ee74f1', 'Typed Graph', 'typed graph', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-cb70d9414b9759b8c72b2639', 'Personal Context', 'personal context', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3a74eb58101dbfe3235ee82e', 'NotebookLM', 'notebooklm', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f56487a629550848508cbd63', 'Local-first', 'local-first', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7c806a39f360af5d5fbb514f', 'Agent Runtime', 'agent runtime', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-55512bf72ce69bd61f9c8ba1', 'DSH', 'dsh', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8c3908175a49e35337fe163d', 'Readwise', 'readwise', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3d0941964aa3ebdcb00ccef5', 'Reader', 'reader', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3c889a0825a4604212c578a7', 'Temporal Graph', 'temporal graph', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-96d815328a42cb4ef89d5e0b', 'Provenance', 'provenance', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-59abf7da4d604e9594552031', 'Compilation', 'compilation', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-cfb240efa8670bfe5c76d860', 'Commerce', 'commerce', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-abac3423e4e597bd37328630', 'Shopping Agent', 'shopping agent', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-df384ae97c77ad3001626aab', 'Payments', 'payments', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a2f7c635002aa981cab26c77', 'Context Engineering', 'context engineering', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-75f73fae05f4cd1fbbcfe6d7', 'Long-horizon', 'long-horizon', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e12e5263c459b45173880192', 'Open Core', 'open core', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-06c2de313d1dfeded2001e1e', 'Coworker', 'coworker', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5214bf637717ddb480ecc554', 'Delegation', 'delegation', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b80856b226c854ddb0ad6146', 'Future of Work', 'future of work', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4ff74fee4b291f59e0b1cd0a', 'Self-hosted', 'self-hosted', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3694ba08c3ce5bb17cdb8e4b', 'Personal AI', 'personal ai', '2026-12-26T00:00:00.000Z');

-- Many-to-many links
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-agent', 'attr-487b91042c7cf27a19e23ea8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-agent', 'attr-423614833cbdcee4c5d05f43');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-agent', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('moe', 'attr-4b6f50ec6e0629790e0dad1d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('moe', 'attr-d7af78c1f4c4a2defc543020');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('moe', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('dit', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('dit', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('dit', 'attr-0cab1c9617404faf2b24e221');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('sora', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('sora', 'attr-c6a75ea8ff57dd1ae87cf3fe');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('sora', 'attr-f3c4df28d5e36ac768a698aa');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-native', 'attr-b289d05a3a12447ee4982f3c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-native', 'attr-07302499974f21b9e32dcccf');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-native', 'attr-a8792157cb4f27fb949c035f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kimi', 'attr-b5251b35f15bedc42988b2e4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kimi', 'attr-a39a7ffad4a3013f29da97b8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kimi', 'attr-b416151cf691c49e9a1addad');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('speculative-decoding', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('speculative-decoding', 'attr-d8e10b886ebc5a77f46dd0b8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('speculative-decoding', 'attr-bbccb9c002d5ed5994789fd8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('devin', 'attr-ac32f27ba7a1346f43c0fa86');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('devin', 'attr-31a85e22a24a7a4fba06c2c6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('devin', 'attr-6c5e11d2e93c7349d232b9c8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('native-multimodal', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('native-multimodal', 'attr-a2a69af70d1b9be70f1abf82');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('native-multimodal', 'attr-6091cb58f7fefea5dafc7190');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gpt-4o', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gpt-4o', 'attr-cfb12585da56e4c0e3e189f2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gpt-4o', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('embodied-ai', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('embodied-ai', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('embodied-ai', 'attr-bf3d908528abc90aa765f0f2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('claude-35-sonnet', 'attr-c70eca6b0f88f44d81a41311');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('claude-35-sonnet', 'attr-c857d09db23e6822e3600bc0');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('claude-35-sonnet', 'attr-0f50505ce224077f07404b3e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('world-models', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('world-models', 'attr-0cab1c9617404faf2b24e221');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('world-models', 'attr-32e4bc02a7ccf34d72692db7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('perplexity', 'attr-9bffbb48609a03ff380a0b18');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('perplexity', 'attr-2419329067823cab5b4e5ac5');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('perplexity', 'attr-6058e1ef6b9354a94c0d3f2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-workflow', 'attr-da7f739f627198465eeab537');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-workflow', 'attr-f30409c51a78ed6906df6e53');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-workflow', 'attr-74a91990e340be9dafd841be');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('prompt-caching', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('prompt-caching', 'attr-26e1d998f3c3d40adf911c67');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('prompt-caching', 'attr-9f82f7b375f4aa1bd7d50abe');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('cursor', 'attr-7deb7a951ec3b81573a7bf1e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('cursor', 'attr-9623c1ece5cf9eac8c087030');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('cursor', 'attr-7508386a20565f5cbc526eee');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reasoning-models', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reasoning-models', 'attr-8cc6005d021949366140e321');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reasoning-models', 'attr-2352da7280f1decc3acf1ba8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reasoning-rl', 'attr-52df7f2f1048dc2201a77314');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reasoning-rl', 'attr-74c1451971265462ca972707');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reasoning-rl', 'attr-2352da7280f1decc3acf1ba8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('o1', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('o1', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('o1', 'attr-8cc6005d021949366140e321');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('computer-use', 'attr-cb44c4a62392a7188cb706cd');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('computer-use', 'attr-5944ae849448011ca08c3785');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('computer-use', 'attr-6d65ed5c750019a199c61a33');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('notebooklm', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('notebooklm', 'attr-66f62d1807d3821a3865f257');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('notebooklm', 'attr-4b6cf0967685bbdda0bd63c7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('mcp', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('mcp', 'attr-2ea88c7a30351b12a4dcfc06');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('mcp', 'attr-f9d35d43770d39092a663e66');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deepseek-v3', 'attr-6f7ac1823da81d2e52d1a154');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deepseek-v3', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deepseek-v3', 'attr-4b6f50ec6e0629790e0dad1d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('physical-ai', 'attr-6a7995ccf20ebcec635fe97d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('physical-ai', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('physical-ai', 'attr-8d4321d936320802386311d2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('grpo', 'attr-52df7f2f1048dc2201a77314');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('grpo', 'attr-53aab051f019fbdb375a414f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('grpo', 'attr-6f7ac1823da81d2e52d1a154');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deepseek-r1', 'attr-6f7ac1823da81d2e52d1a154');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deepseek-r1', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deepseek-r1', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('vibe-coding', 'attr-9623c1ece5cf9eac8c087030');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('vibe-coding', 'attr-5c4b21cb1af8ec79fa806f76');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('vibe-coding', 'attr-b618269306c82a1526022ad1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('grok-3', 'attr-6fcba5d96a4fadfdd63064cf');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('grok-3', 'attr-0397d7790da4cbd068127d3d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('grok-3', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deep-research', 'attr-66f62d1807d3821a3865f257');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deep-research', 'attr-2419329067823cab5b4e5ac5');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('deep-research', 'attr-6058e1ef6b9354a94c0d3f2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('graphrag', 'attr-f0f8d2e716fe66cc7f0161f6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('graphrag', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('graphrag', 'attr-a3e690053061793bb12ad4c3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('manus', 'attr-bb1f00cfa6c8bedfe4dd2790');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('manus', 'attr-50c0152c2952082aeaf42788');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('manus', 'attr-df99071b995e15cbf658bfb6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('a2a', 'attr-ee307d3dce4d0e393b344e13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('a2a', 'attr-7b84a5a2f48de6c6234dca6c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('a2a', 'attr-62ab802896aed6ae354bde50');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('claude-code', 'attr-c70eca6b0f88f44d81a41311');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('claude-code', 'attr-31a85e22a24a7a4fba06c2c6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('claude-code', 'attr-4e686af7bdcc5ae005a24762');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-rag', 'attr-a3e690053061793bb12ad4c3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-rag', 'attr-423614833cbdcee4c5d05f43');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-rag', 'attr-2419329067823cab5b4e5ac5');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('openai-codex', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('openai-codex', 'attr-68447275a0bba53daf86c766');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('openai-codex', 'attr-0c7d337a1546a9a8f5554578');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('context-engineering', 'attr-ea7792a26f405e2ae9c6f49c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('context-engineering', 'attr-a3e690053061793bb12ad4c3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('context-engineering', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-rl', 'attr-c2e8368c7567c7de50f8db5f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-rl', 'attr-f9d35d43770d39092a663e66');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-rl', 'attr-d5f6d542a1922158d330812f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-cli', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-cli', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-cli', 'attr-4e686af7bdcc5ae005a24762');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kimi-k2', 'attr-b5251b35f15bedc42988b2e4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kimi-k2', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kimi-k2', 'attr-c247e9808f5e81b86fef7da1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('vla', 'attr-bf3d908528abc90aa765f0f2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('vla', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('vla', 'attr-82f07763b1a52892e3a83014');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gpt-5', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gpt-5', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gpt-5', 'attr-74c95604043427f0bee1d0e1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('persistent-memory', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('persistent-memory', 'attr-fc0e1b7a7a0857c97097684a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('persistent-memory', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('sora-2', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('sora-2', 'attr-0cab1c9617404faf2b24e221');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('sora-2', 'attr-3e860f41a5ea92c49803d6ec');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-browser', 'attr-d4c3e8a11256ab82a4fc7256');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-browser', 'attr-d4f0bc5a29de06b510f9aa42');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-browser', 'attr-7c82602500857aa6ed0cf38c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agent-skills', 'attr-7189cc442a4a74790666b611');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agent-skills', 'attr-ea7792a26f405e2ae9c6f49c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agent-skills', 'attr-d9c0d34144c1defc65b0d4f0');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('chatgpt-atlas', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('chatgpt-atlas', 'attr-d4c3e8a11256ab82a4fc7256');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('chatgpt-atlas', 'attr-dc977367e8bed28d77918080');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-3', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-3', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-3', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('rlvr', 'attr-08b3a181d65d7f9d93e7dc44');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('rlvr', 'attr-0d98e29f2982758aafec6a3e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('rlvr', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('openclaw', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('openclaw', 'attr-d60c4449fc37b3accde53677');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('openclaw', 'attr-e2dcc34d45138381e66a00c4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('llm-wiki', 'attr-051461f4a5cda5d8a7640e46');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('llm-wiki', 'attr-8d00a17842b0fa5d5751047a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('llm-wiki', 'attr-bc18f7068971a44e264848ec');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ima-copilot', 'attr-9c8ae69b84f21a2e46df9edf');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ima-copilot', 'attr-d2fd9e936b28c4a16fa9efc5');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ima-copilot', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('tana-agents', 'attr-aa9083425ba443a21f394ab1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('tana-agents', 'attr-028f99a2fde9e8c339ee74f1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('tana-agents', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('personal-context', 'attr-cb70d9414b9759b8c72b2639');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('personal-context', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('personal-context', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-notebook', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-notebook', 'attr-66f62d1807d3821a3865f257');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('gemini-notebook', 'attr-3a74eb58101dbfe3235ee82e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reflect-open', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reflect-open', 'attr-bc18f7068971a44e264848ec');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('reflect-open', 'attr-f56487a629550848508cbd63');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agent-harness', 'attr-7c806a39f360af5d5fbb514f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agent-harness', 'attr-74a91990e340be9dafd841be');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agent-harness', 'attr-55512bf72ce69bd61f9c8ba1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('readwise-20', 'attr-8c3908175a49e35337fe163d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('readwise-20', 'attr-3d0941964aa3ebdcb00ccef5');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('readwise-20', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('temporal-knowledge-graph', 'attr-3c889a0825a4604212c578a7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('temporal-knowledge-graph', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('temporal-knowledge-graph', 'attr-96d815328a42cb4ef89d5e0b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('compiled-memory', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('compiled-memory', 'attr-59abf7da4d604e9594552031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('compiled-memory', 'attr-051461f4a5cda5d8a7640e46');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-commerce', 'attr-cfb240efa8670bfe5c76d860');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-commerce', 'attr-abac3423e4e597bd37328630');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('agentic-commerce', 'attr-df384ae97c77ad3001626aab');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('context-compaction', 'attr-a2f7c635002aa981cab26c77');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('context-compaction', 'attr-75f73fae05f4cd1fbbcfe6d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('context-compaction', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('basic-memory-10', 'attr-e12e5263c459b45173880192');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('basic-memory-10', 'attr-bc18f7068971a44e264848ec');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('basic-memory-10', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-coworker', 'attr-06c2de313d1dfeded2001e1e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-coworker', 'attr-5214bf637717ddb480ecc554');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('ai-coworker', 'attr-b80856b226c854ddb0ad6146');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('khoj-20', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('khoj-20', 'attr-4ff74fee4b291f59e0b1cd0a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('khoj-20', 'attr-3694ba08c3ce5bb17cdb8e4b');
