# AI Radar 关键词补全 Batch 02：LLM / Agent 工程的基础概念、技术与产品

采集日期：**2026-12-26**　｜　状态：**已导入本地 D1**　｜　新增：**75 个**

这一批不是追逐下一条新闻，而是补全过去几年 Agent 浪潮中反复出现、已经形成稳定含义的基础词汇。筛选以官方工程博客、官方文档、原始论文、基金会公告和高质量 GitHub 总结为主。加上此前两批，知识图谱当前共 **184 个词条**。

## 检索到的权威概念总结

| 来源 | 类型 | 本批吸收的概念 |
|---|---|---|
| [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)（2024-12-19） | 官方工程文章 | Agentic AI、Workflows vs. Agents、Prompt Chaining、LLM Routing、Parallelization、Orchestrator-Workers、Evaluator-Optimizer、Agent-Computer Interface |
| [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)（2025-09-29） | 官方工程文章 | Context Rot、Structured Note-Taking、Subagent、Just-in-Time Retrieval |
| [Anthropic — Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk)（2025-09-29） | 官方文章 | Agent Loop、Claude Agent SDK |
| [Anthropic — Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)（2025-11-26） | 官方工程文章 | Harness Engineering；同时校正既有 Agent Harness 的日期与权重 |
| [OpenAI — A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) 与 [Agents SDK](https://openai.com/index/new-tools-for-building-agents/)（2025-03-11） | 官方指南 / SDK | Guardrails、Agent Handoff、Agent Evaluation、OpenAI Agents SDK；另收录 AgentKit、Operator、Frontier 等产品谱系 |
| [Google — Agents Companion](https://services.google.com/fh/files/misc/03_agents_companion_jpn.pdf)（2025） | 官方白皮书 | AgentOps、Agent Evaluation、Multi-Agent 评估与轨迹评测 |
| [LangChain — Context Engineering for Agents](https://www.langchain.com/blog/context-engineering-for-agents)（2025-07-02） | 框架团队总结 | Context Isolation；并对照 Deep Agents 的 harness 设计 |
| [HumanLayer — 12-Factor Agents](https://github.com/humanlayer/12-factor-agents)（2025-04-03） | 高影响力 GitHub 总结 | 12-Factor Agents：自己拥有提示词、上下文窗口、控制流、小工具和生产级软件工程原则 |
| [Microsoft — AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) 与 [Agent Framework](https://devblogs.microsoft.com/foundry/introducing-microsoft-agent-framework-the-open-source-engine-for-agentic-ai-apps/)（2025-10-01） | 官方 GitHub 课程 / 工程博客 | Agentic Design、Tool Use、Memory、Multi-Agent 等教学脉络与 Microsoft Agent Framework 产品合并 |
| [Zed & Google — Agent Client Protocol](https://zed.dev/blog/bring-your-own-agent-to-zed)（2025-08-27）、[AGENTS.md](https://agents.md/)、[Google AP2](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol) | 官方标准 / 协议 | ACP、AGENTS.md、AP2、Agentic AI Foundation |

> 说明：这些总结用于交叉校验术语的含义、边界和所属层次；每个词条的 `appeared_on` 仍追溯到该术语音首次发布、原始论文或产品正式公开的时间。日期只精确到月的，以中位日作代表并在 JSON `date_note` 标记。

## 收录总览

### 基础模型与推理（17 个）

| 日期 | 关键词 | 类别 | 权重 | 释义与价值 |
|---|---|---|---|---|
| 2024-12-19 | **Agentic AI** | 概念 | 95 | 智能体式 AI 的总称：系统不只回答单轮问题，而是由 LLM 自主决定过程、调用工具、观察结果并迭代直到完成目标。Anthropic 区分预定义代码路径的 workflow 与模型动态控制流程的 agent，二者共同构成 agentic systems；Agentic AI 已成为应用层最核心的范式之一。 |
| 2024-09-12 | **Test-Time Scaling** | 概念 | 90 | 测试时扩展：在推理阶段投入更多计算，让模型花更长时间思考、生成更长的推理链或做搜索，从而提升复杂任务表现。OpenAI o1 把 RL 训练的推理与推理时算力推到中心，形成预训练扩展之外的新 Scaling Law。 |
| 2024-03-12 | **Coding Agent** | 概念 | 94 | 编程智能体：能读懂代码库、制定修改计划、编辑文件、执行终端命令、运行测试并根据报错迭代的 Agent。从 Devin、Claude Code、Codex 到 OpenHands，它是自主 Agent 最快形成真实生产力和商业市场的品类，也因 SWE-bench 成为评测焦点。 |
| 2023-08-16 | **Multi-Agent System** | 概念 | 93 | 多智能体系统：把任务分配给多个具备不同角色、工具或上下文的 Agent，通过对话、交接、编排或竞争实现超过单体能力的协作。AutoGen、CAMEL、MetaGPT 等把它变成 LLM 应用的重要架构，但通信成本、错误传播与评测仍具挑战。 |
| 2023-06-13 | **Function Calling** | 技术 | 96 | 函数调用 / 工具调用：模型按 JSON Schema 输出结构化的工具名称与参数，应用执行函数并把结果回传模型继续推理。OpenAI 在 2023 年 6 月把它产品化，让模型可靠连接外部 API，成为 Toolformer 思路的主流工程接口，也是 MCP 之前 Agent 工具生态的基础。 |
| 2023-05-29 | **DPO** | 技术 | 84 | Direct Preference Optimization，直接偏好优化。把 RLHF 的奖励建模与策略优化改写为直接在偏好对上的分类式损失，不再单独训练奖励模型或运行复杂的在线 RL，降低对齐成本，成为开源模型后训练的主流方法之一。 |
| 2023-05-17 | **Tree-of-Thoughts** | 概念 | 84 | 思维树：把线性思维链扩展为可分支、可回溯的搜索树，生成多个候选思路并用启发式评估、BFS/DFS 探索。它强调推理时搜索与规划，是从 Chain-of-Thought 到 test-time compute 的重要过渡。 |
| 2023-04-07 | **Generative Agents** | 概念 | 80 | 生成式智能体：斯坦福小镇用记忆流、周期性反思和计划生成驱动 25 个可信的虚拟居民行为。它证明 LLM 加上持续记忆、反思、社会关系与目标规划能产生长期一致的行为，是 Agent 记忆和生活模拟研究的标志性工作。 |
| 2023-03-20 | **Reflexion** | 概念 | 82 | 神经 Agent 的语言反馈式自我反思框架：失败后把口头反馈写入情景记忆，在下一次尝试中调整计划，而不更新模型权重。它把 Reflection 变成可复用的 Agent 改进机制，影响后续自我修正与 evaluator loops。 |
| 2022-10-06 | **Tool Use** | 概念 | 96 | 让语言模型不止生成文本，而是调用搜索、代码执行、API、文件系统等外部工具来获取信息或改变环境。ReAct 把推理与行动交错起来，OpenAI 随后将函数调用产品化；工具设计、错误处理和权限边界已成为 Agent 工程的核心能力。 |
| 2022-10-06 | **ReAct** | 概念 | 97 | Reason + Act：让模型交替产生推理轨迹与外部行动，观察工具返回结果后再决定下一步。它把 Chain-of-Thought、规划与工具调用合为 Agent 的基本循环，是后续几乎所有工具型 Agent 与函数调用系统的思想原型。 |
| 2022-05-27 | **FlashAttention** | 技术 | 80 | 面向 GPU 的 IO 感知精确注意力算法：用分块与重计算避免在显存中反复读写大规模注意力矩阵，显著加速长序列训练与推理。它让长上下文模型在工程上更可行，也是现代推理与训练栈的基础组件。 |
| 2022-03-04 | **RLHF** | 技术 | 90 | Reinforcement Learning from Human Feedback，基于人类反馈的强化学习。先训练奖励模型学习人类偏好，再用强化学习优化语言模型；InstructGPT 证明较小模型经对齐后能更符合指令，是 ChatGPT 得以实用化的关键训练技术。 |
| 2022-01-28 | **Chain-of-Thought** | 概念 | 94 | 思维链提示。通过让模型显式生成中间推理步骤，再给出最终答案，显著提升多步算术、常识和符号推理表现。后续推理模型把这种慢思考内化进训练与测试时计算，是从提示技巧到推理能力的关键概念。 |
| 2021-09-02 | **Instruction Tuning** | 技术 | 78 | 指令微调：把大量任务统一写成自然语言指令—响应对来训练模型，让模型学会遵循未见过的任务描述。Google FLAN 展示多任务指令数据可提升零样本泛化，是从预训练语言模型走向通用助手的训练范式。 |
| 2021-06-17 | **LoRA** | 技术 | 86 | Low-Rank Adaptation：冻结预训练权重，只向 Transformer 层注入低秩可训练矩阵，以很少参数量完成高效微调。它使消费级显卡微调大模型和大量社区适配器生态成为可能，是开放权重模型繁荣的重要基础设施。 |
| 2020-05-22 | **RAG** | 技术 | 98 | Retrieval-Augmented Generation，检索增强生成。在生成答案前从外部语料检索相关片段，把参数化记忆与非参数化知识结合，降低幻觉并让答案可追溯。它开启了企业知识库、向量检索与后续 GraphRAG、Agentic RAG 的整条技术谱系。 |

### Agent 工程与设计模式（23 个）

| 日期 | 关键词 | 类别 | 权重 | 释义与价值 |
|---|---|---|---|---|
| 2025-11-26 | **Harness Engineering** | 概念 | 97 | 驾驭工程 / Harness Engineering：不只要写好提示词或上下文，还要为长时间运行的 Agent 设计整套外部控制结构。Anthropic 的实践用 initializer agent 建立环境、coding agent 逐步推进、进度文件与 git 记录跨会话交接来管理多上下文窗口，说明同一模型的真实效果高度取决于 harness 设计。 |
| 2025-10-16 | **Progressive Disclosure** | 概念 | 86 | 渐进式披露：先向模型暴露简短名称和描述，只有在需要时才逐层加载详细指令、脚本、资源和参考资料。Anthropic Agent Skills 以此管理大量可复用专业知识，避免常驻上下文膨胀；它也是 AI 时代文件、工具和上下文界面的通用设计原则。 |
| 2025-09-29 | **Subagent** | 概念 | 90 | 子智能体：主 Agent 把边界明确或需要大量探索的子任务委派给独立 Agent，子 Agent 在隔离的上下文窗口中工作，只把精简结果返回主线程。它既并行提高速度，又避免工具噪声和中间探索污染主上下文，是 Claude Code、Deep Agents 等长任务系统的重要机制。 |
| 2025-09-29 | **Structured Note-Taking** | 概念 | 80 | 结构化记笔记：Agent 在执行长任务时持续把关键状态、计划、发现和待办写到上下文之外的持久文件，如 NOTES.md 或待办清单，之后按需读回。它用外部记忆抵御上下文腐化，是 Anthropic 长周期 Agent 上下文工程的关键策略。 |
| 2025-09-29 | **Just-in-Time Retrieval** | 概念 | 78 | 即时检索：不预先把所有可能相关资料嵌入或塞入上下文，而是让 Agent 持有轻量标识（文件路径、查询、链接、工具），在需要时通过工具读取当前最新内容。它类似人工作记忆按需查阅外部资料，使上下文保持精简而信息覆盖不受窗口限制。 |
| 2025-09-29 | **Context Rot** | 概念 | 86 | 上下文腐化：随着上下文 token 增长，模型从中准确回忆和推理的能力会下降，并非只要窗口装得下就等效。长对话、工具输出和推理累积会引入噪声与过时信息，因此需要压缩、隔离、按需检索和清除无效内容，而不是无限堆上下文。 |
| 2025-09-29 | **Agent Loop** | 概念 | 96 | Agent 循环：Claude Agent SDK 总结的核心运行逻辑——收集上下文（gather context）→采取行动（take action）→验证结果（verify work）→重复，直到目标完成或需要人介入。Agent harness 围绕这个循环提供工具、状态、权限与错误处理，是从一次性模型调用迈向持续自主工作的最小单元。 |
| 2025-09-09 | **Agent OS** | 概念 | 96 | 智能体操作系统：一个仍在快速演化的伞形概念，指为 Agent 提供运行、调度、上下文/记忆、工具与环境访问、权限、观测和治理的系统层。研究侧 AIOS 把 LLM 比作 OS 内核、Agent 比作应用；产品侧 Agno 于 2025 年 9 月推出 AgentOS 多 Agent 运行时，Rivet 于 2026 年 4 月推出给每个 Agent 独立 POSIX 环境的 agentOS；Microsoft 则把 Copilot 称为“工作的新 OS”。采用时需区分控制平面、执行沙箱和办公超级入口三种含义。 |
| 2025-07-02 | **Context Isolation** | 技术 | 78 | 上下文隔离：把不同子任务、探索过程或用户/租户数据放在独立上下文空间里处理，避免相互干扰或泄露，只把所需结果带回主线程。子 Agent、沙箱、多租户命名空间与权限边界都是隔离手段，是 LangChain 总结的 write/select/compress/isolate 四类上下文工程策略之一。 |
| 2025-05-15 | **AgentOps** | 概念 | 88 | AgentOps：面向 Agent 全生命周期的运维体系，覆盖开发/测试、部署、追踪观测、评测、成本、权限、异常恢复、版本发布与持续改进。它把传统 DevOps/LLMOps 扩展到概率性、可调用工具且长周期运行的 Agent，Google Agents Companion 与 Microsoft Agent Framework、OpenAI tracing 等都在推动其工程化。 |
| 2025-04-03 | **12-Factor Agents** | 概念 | 88 | HumanLayer 借鉴 Twelve-Factor App 提出的 Agent 工程原则集：拥有自己的提示词和上下文窗口、把工具做成结构化输出、统一执行与业务状态、保持控制流自主、让小而专的 Agent 与工具协作、用工具联系人类等。它是一份有影响力的 GitHub 总结，主张生产级 Agent 主要是可靠软件系统而非单次提示。 |
| 2025-03-11 | **Guardrails** | 概念 | 88 | 护栏：在 Agent 输入、工具调用、输出和运行时施加的分层检查、策略与边界，用以及时阻断有害、越权或不符合格式的行为。OpenAI Agents SDK 把输入/输出 guardrails、工具 guardrails 作为一等原语，OpenAI Guide 将其设为构建可靠 Agent 的基础组件。 |
| 2025-03-11 | **Agent Handoff** | 概念 | 84 | Agent 交接：一个 Agent 把当前对话或任务连同必要状态转交给更合适的专门 Agent 或人工。OpenAI Agents SDK 把 handoffs 与 agents、guardrails、tracing 并列为原语，去中心化 handoff 也是其多 Agent 编排两大模式之一。 |
| 2025-03-11 | **Agent Evaluation** | 概念 | 84 | Agent 评测：不仅评最终回答，还要评估规划、工具选择、参数、轨迹、成本和多轮任务成功率。方法包括基准数据集、模拟环境、LLM-as-Judge、人工评审和线上反馈回放；没有可重复评测就很难可靠改进提示词、模型、工具或 harness。 |
| 2024-12-19 | **Workflows vs. Agents** | 概念 | 88 | Anthropic 提出的架构分界：Workflow 由预定义代码路径编排 LLM 与工具，可预测、易调试；Agent 则由模型动态决定自身流程和工具使用。实践建议从最简单、可组合的 pattern 开始，只有在任务需要灵活性时才增加自主性。 |
| 2024-12-19 | **Prompt Chaining** | 概念 | 82 | 提示链：把一个任务确定性地拆成多步，每次 LLM 调用处理上一步输出，中间可插入程序校验或门控。适合可清晰分解为固定顺序子任务的场景，以延迟换取更高准确率。它是 Anthropic 五种可组合工作流模式之一。 |
| 2024-12-19 | **Parallelization** | 概念 | 76 | 并行化：把任务拆成可独立运行的 LLM 调用，或让同一任务并行生成多次后再投票/聚合。适合可切分的独立子任务或需要多视角提高置信度的场景，以更多 token 换取延迟降低与覆盖度。 |
| 2024-12-19 | **Orchestrator-Workers** | 概念 | 92 | 编排者—工作者模式：中心编排 Agent 根据任务动态拆解子任务，把不同子任务交给多个专门 Worker，再综合其结果。与静态并行的区别是子任务并非预先写死，适合无法预测步骤数量的复杂任务，也是多智能体 manager pattern 的原型。 |
| 2024-12-19 | **LLM Routing** | 概念 | 88 | 模型路由：先分类或评估输入，再把它交给最合适的模型、提示模板或下游流程。可把简单请求路由给便宜模型、困难任务交给强模型，兼顾质量、延迟和成本；Router、MoE 与 OpenRouter 等产品把这一模式从工作流推向模型与平台层。 |
| 2024-12-19 | **Evaluator-Optimizer** | 概念 | 84 | 评估者—优化者：一个 LLM 生成候选答案，另一个按明确标准评估并给反馈，循环迭代直到通过。它对应生成器—评论者或 Actor-Critic 式自改进，适合有清晰质量标准且迭代能明显改进的任务。 |
| 2024-12-19 | **Agent-Computer Interface** | 概念 | 86 | Agent-Computer Interface，简称 ACI。Anthropic 强调工具与环境的接口应像为人设计 UI 一样为模型设计：名称与参数清晰、格式自然、留有足够 token 试错，并保留错误信息。SWE-agent 等研究表明好的 ACI 能显著提升 Agent 的可靠性和任务成功率。 |
| 2024-03-25 | **AIOS** | 技术 | 86 | LLM Agent Operating System 研究架构：把大模型视为操作系统内核，把 Agent 视为应用，在模型与 Agent 之间加入调度、上下文切换、记忆管理、存储和工具管理的系统层，以解决并发 Agent 请求、上下文窗口限制和资源争用。它代表 Agent OS 一词的学术源头，与后来的商业 Agent 平台共享操作系统隐喻但范围不同。 |
| 2024-01-15 | **Human-in-the-Loop** | 概念 | 88 | Human-in-the-Loop / 人在回路：在 Agent 规划、敏感工具执行、审批、异常恢复或最终交付处引入人工确认、纠正或接管。它平衡自动化与责任控制，是高风险业务落地的前提；LangGraph 的中断与检查点、OpenAI SDK 的审批机制都把它产品化。 |

### 协议、标准与治理（4 个）

| 日期 | 关键词 | 类别 | 权重 | 释义与价值 |
|---|---|---|---|---|
| 2025-12-09 | **Agentic AI Foundation** | 概念 | 82 | Linux Foundation 下成立的 Agentic AI Foundation（AAIF），面向 Agent 生态的开放标准与开源项目治理。OpenAI 捐赠 AGENTS.md，Anthropic 捐赠 MCP，Block 捐赠 goose 等是首批重要项目；它标志着 Agent 协议与基础设施开始进入厂商中立的基金会治理阶段。 |
| 2025-09-16 | **AP2** | 技术 | 82 | Agent Payments Protocol，Google Cloud 联合 60 多家支付、零售和金融机构推出的开放支付协议，扩展 A2A 与 MCP。它用可验证的授权凭证区分用户意图授权与购物车/交易授权，支持人工在场和委托购买，让 Agent 能代表用户安全发起和完成支付。 |
| 2025-08-27 | **Agent Client Protocol** | 技术 | 84 | ACP：由 Zed 与 Google 共同推动的开放协议，用类似 LSP 的 JSON-RPC 在代码编辑器/客户端与外部编码 Agent 之间建立标准通信。它让同一 Agent 可接入多种 IDE，用户也能在不换编辑器的情况下切换 Gemini CLI、Claude Code 等 Agent。 |
| 2025-08-15 | **AGENTS.md** | 技术 | 94 | 在代码仓库根目录放置的开放 Markdown 指南，用自然语言告诉编程 Agent 如何构建、测试、遵守代码规范和边界。它给 Agent 可预测、版本化的项目上下文，被 Codex、Cursor、Copilot、Claude Code 等广泛支持；2025 年 12 月 OpenAI 将其捐赠给 Linux Foundation 下的 Agentic AI Foundation。 |

### 框架、运行时与产品（23 个）

| 日期 | 关键词 | 类别 | 权重 | 释义与价值 |
|---|---|---|---|---|
| 2026-04-04 | **agentOS (Rivet)** | 产品 | 82 | Rivet 开源的轻量 Agent 操作系统，以 WebAssembly 与 V8 isolate 在 Node 进程内为每个 Agent 提供 POSIX 风格文件系统、进程、网络与默认拒绝权限。约 6ms 冷启动，定位为容器/microVM 沙箱的轻量替代，可运行 Claude Code、Codex、Pi、OpenCode 等编码 Agent；与 Agno AgentOS 同名但属于运行时隔离层。 |
| 2025-10-06 | **OpenAI AgentKit** | 产品 | 84 | OpenAI 在 DevDay 2025 推出的 Agent 构建、部署、优化工具套件：Agent Builder 用可视化 Canvas 编排并版本化多 Agent 工作流与 guardrails，ChatKit 嵌入可定制聊天体验，Connector Registry 统一管理数据与工具连接，配套 Evals 与 RFT。 |
| 2025-10-01 | **Microsoft Agent Framework** | 产品 | 88 | 微软开源的新一代 Agent SDK 与运行时，融合 AutoGen 的多 Agent 研究创新与 Semantic Kernel 的企业稳定性、连接器和遥测。支持 Python/.NET、工作流、Agent 编排、管理、可观测性和生产部署，是微软 Agent 技术栈的统一后继者。 |
| 2025-09-29 | **Claude Agent SDK** | 产品 | 97 | Anthropic 把驱动 Claude Code 的 Agent harness 开放为可编程 SDK（原名 Claude Code SDK）。它提供完整的 agent loop、内置工具、子 Agent、hooks、MCP 连接、上下文管理和细粒度权限，让开发者用 Python/TypeScript 在任意应用中复用 Claude Code 的自主执行与长任务能力。 |
| 2025-09-09 | **Agno AgentOS** | 产品 | 88 | Agno 推出的生产级多 Agent 运行时与控制平面，把 Agent、Team、Workflow 统一部署为 FastAPI API、MCP 服务或聊天入口。提供会话与记忆、知识、追踪、调度、RBAC 和工具级治理，强调运行在自己的云中；它是“Agent OS”作为可运行平台的具体产品代表。 |
| 2025-07-27 | **Deep Agents** | 产品 | 88 | LangChain 开源的“开箱即用 Agent Harness”库，面向长周期多步骤任务。内置计划与待办工具、可隔离上下文的子 Agent、文件系统工具和上下文管理，基于 LangGraph 的持久化、流式与可观测性，模型无关并支持自定义中间件，是 deep research 与深度编程 Agent 的代表架构。 |
| 2025-07-16 | **Amazon Bedrock AgentCore** | 产品 | 88 | AWS 面向生产 Agent 的模块化运行平台，提供 AgentCore Runtime 长时异步执行与会话隔离、Memory、Gateway、Identity、Browser 工具和 Code Interpreter、可观测性等。它模型与框架无关，可部署运行任意开源或商业 Agent，瞄准从原型到企业大规模运营的基础设施缺口。 |
| 2025-05-19 | **GitHub Copilot coding agent** | 产品 | 88 | GitHub 在 Build 2025 推出的异步编程 Agent：在受控 GitHub Actions 沙箱中认领 issue，理解仓库、修改代码并提交可供审查的 pull request，开发者在 PR、VS Code 或 Agent HQ 中审阅反馈。它把 Copilot 从补全助手升级为可以委派任务的团队成员。 |
| 2025-05-16 | **AWS Strands Agents** | 产品 | 86 | AWS 开源、采用 model-driven 方法的 Agent SDK。开发者只需定义提示词、工具和模型，让模型自主完成规划、工具调用和反思，并可扩展为多 Agent、自定义上下文、会话或记忆存储；默认集成 Amazon Bedrock，同时支持 Anthropic、Ollama 等模型。 |
| 2025-04-09 | **Google ADK** | 产品 | 94 | Google Agent Development Kit，开源的全栈 Agent 开发框架，支持多 Agent 层级组合、委派、顺序与并行工作流、丰富工具、MCP、评估与部署。它驱动 Google Agentspace 等内部产品，模型无关并支持 Gemini、Vertex 及其他模型，是 Google 开放 Agent 生态的核心 SDK。 |
| 2025-03-11 | **OpenAI Agents SDK** | 产品 | 95 | OpenAI 开源的轻量 Agent 开发 SDK，由实验项目 Swarm 演化而来。以 Agents、Handoffs、Guardrails、Sessions、Tracing 等少数原语覆盖单/多 Agent 编排、安全护栏、会话状态与内建可观测性，并把 MCP 工具接入作为标准能力，是 2025 年最重要的 Agent SDK 之一。 |
| 2025-01-23 | **OpenAI Operator** | 产品 | 88 | OpenAI 推出的研究预览 Computer-Using Agent（CUA），能像人一样通过截图感知和鼠标键盘操作浏览器，完成订票、购物、填表等网页任务，并在敏感步骤请求用户接管。它是 Computer Use 从概念走向消费级产品的重要里程碑，后被更通用的 ChatGPT Agent 能力吸收。 |
| 2024-06-15 | **Mem0** | 产品 | 86 | 开源、可插拔的 Agent 长期记忆层，从对话中提取用户、会话与 Agent 事实，以向量、图（Mem0g）、KV 混合存储并动态更新/遗忘。提供托管与自托管，集成 20 多种存储和主流 Agent 框架，以较低 token 开销改善跨会话个性化与连续性。 |
| 2024-05-24 | **SWE-agent** | 技术 | 88 | 普林斯顿 NLP 团队提出的开源自主软件工程 Agent，与自定义 Agent-Computer Interface 配合，让 LM 能检查仓库、编辑代码、运行测试并修复真实 GitHub issue。它在 SWE-bench 上展示了无需人工干预的软件缺陷修复能力，也把 ACI 设计研究带入主流。 |
| 2024-03-15 | **OpenHands** | 产品 | 88 | 原 OpenDevin，是开源社区打造的自主软件工程 Agent 平台。Agent 在沙箱中像人一样读写代码、运行命令、浏览网页并迭代解决真实 GitHub 任务，支持任意 LLM、多 Agent 协作和评测，是 SWE-bench 与开放 Coding Agent 生态的重要代表。 |
| 2024-01-22 | **LangGraph** | 产品 | 94 | LangChain 团队推出的低层 Agent 编排框架与运行时，用图、状态节点和有向边描述 Agent 控制流。它提供持久化检查点、时间旅行调试、human-in-the-loop 中断、流式输出和长期记忆，适合需要可靠恢复与精细控制的复杂长周期 Agent。 |
| 2024-01-15 | **CrewAI** | 产品 | 86 | 开源多 Agent 编排框架，用角色、目标、背景故事、工具和流程把一组 Agent 组织成 Crew 或 Flows。它借鉴协作团队隐喻，提供顺序/层级过程、任务委派和可观察性，让构建角色分工明确的业务自动化更简单。 |
| 2023-10-12 | **MemGPT** | 技术 | 86 | MemGPT 提出“LLM 作为操作系统”的记忆管理思路：借鉴 OS 虚拟内存分页，让模型通过工具在主上下文与外部存储间按需换入换出信息，从而突破有限上下文窗口限制。它是持久 Agent 记忆研究的奠基工作，后续产品化为 Letta。 |
| 2023-08-16 | **AutoGen** | 产品 | 86 | 微软研究院开源的 Agent 编程框架，核心是把多个可定制 Agent 组织成对话与协作流程，支持工具使用、代码执行和人在回路。AutoGen 推动 multi-agent conversation 成为主流范式，2025 年其创新被并入 Microsoft Agent Framework。 |
| 2023-05-15 | **Dify** | 产品 | 80 | 开源 LLMOps 与 Agent 应用平台，将提示词/模型、RAG 知识库、工作流画布、工具、Agent 策略和可观测性组合为可视化开发体验。让非专业工程师也能把知识库问答和流程自动化部署为 API、Web 应用或嵌入组件，代表低代码知识管理 Agent 产品路线。 |
| 2023-03-30 | **AutoGPT** | 产品 | 86 | 2023 年爆红的开源自主 Agent 项目，让 GPT-4 自己拆解目标、生成子任务、使用搜索与文件工具并循环执行。它点燃了大众对“自主 AI Agent”的关注，虽然早期可靠性有限，却极大推动了开源 Agent 框架、工具调用与 Agentic 工作流浪潮。 |
| 2022-11-15 | **LlamaIndex** | 产品 | 84 | 专注数据连接与检索的 LLM 框架，最初以 GPT Index 闻名，后发展为 LlamaIndex：提供文档解析、索引、查询引擎、Router、工作流和 Agent 记忆等组件，特别适合把私有数据组织成 RAG 与知识 Agent 应用。 |
| 2022-10-24 | **LangChain** | 产品 | 88 | 最早普及的 LLM 应用开发框架之一，把模型、提示模板、工具、检索器、记忆、回调追踪抽象为可组合组件，并通过 LangChain Expression Language 构建链。它让 RAG 与 Agent 原型开发大众化，后续生态延伸到 LangSmith、LangGraph 等独立产品。 |

### 记忆检索、评测与安全（8 个）

| 日期 | 关键词 | 类别 | 权重 | 释义与价值 |
|---|---|---|---|---|
| 2024-09-19 | **Contextual Retrieval** | 技术 | 88 | Anthropic 提出的检索增强方法：在切块与嵌入前，先用模型为每个 chunk 生成包含所属文档整体背景的简短上下文，再进行上下文嵌入和 BM25 索引，并可选 rerank。它减少切碎导致的语义丢失，在实验设置下显著降低检索失败率，是 RAG 从机械切块走向上下文感知的代表。 |
| 2024-04-09 | **OSWorld** | 技术 | 82 | 面向计算机使用 Agent 的可扩展真实环境基准，在 Ubuntu、Windows、macOS 的虚拟机中执行 369 个跨应用任务，如浏览器、办公软件、命令行和文件管理。它把 GUI/Computer Use 能力放在真实操作系统里评测，是衡量通用桌面 Agent 的关键标尺。 |
| 2024-01-31 | **RAPTOR** | 技术 | 82 | Recursive Abstractive Processing for Tree-Organized Retrieval：递归地对文本片段聚类、摘要，构建自底向上的摘要树，同时保留原始细节。检索可在不同抽象层级进行，使 RAG 同时回答事实型问题与需要综合全局主题的复杂问题，是层次化长文档检索的代表。 |
| 2023-11-21 | **GAIA** | 技术 | 84 | Meta 等提出的 General AI Assistants 基准，包含需要网页浏览、推理、多模态阅读、工具使用和长链组合的真实问题，答案简单可验证但任务对人类容易、对 AI 困难。它推动通用 Agent 从封闭考试题转向真实信息检索与多步行动能力评测。 |
| 2023-10-17 | **Self-RAG** | 技术 | 82 | 自反思检索增强生成：训练模型按需生成反思 token，自适应决定是否检索、对检索片段做相关性/支持度/有用性评价，再据评估生成答案。它将检索、评审与生成端到端结合，让 RAG 从固定流程变成可自我判断与纠正的生成过程。 |
| 2023-10-10 | **SWE-bench** | 技术 | 90 | 普林斯顿提出的软件工程 Agent 评测基准，用真实 GitHub 仓库的 issue 与对应合并 PR 测试模型能否定位并修改代码直到通过测试。它把 Coding Agent 从演示推向可量化比较，衍生出 SWE-bench Verified、多语言与更长程版本，是 Agent 评测的事实标准之一。 |
| 2022-12-20 | **HyDE** | 技术 | 76 | Hypothetical Document Embeddings：先让 LLM 针对查询生成一篇假想答案文档，再用该文档的向量去检索真实语料。假想文档与目标文档在语义空间更接近，能在零样本密集检索中提升召回；它也体现查询改写与生成式检索的重要研究方向。 |
| 2022-11-17 | **Prompt Injection** | 概念 | 92 | 提示注入：攻击者把恶意指令藏进用户输入、网页、邮件、工具返回或文档中，诱导模型忽略原系统指令、泄露上下文或执行越权工具调用。随着 Agent 能读取外部内容并代替人行动，间接提示注入与工具投毒成为核心安全风险，需要最小权限、内容隔离、审批与来源可信设计共同防护。 |

## 这次特别补上的几个谱系

### Harness 不是新词，只是之前被低估了

- 旧库其实已有 **Agent Harness**，但日期是 `2026-08-15`、权重只有 50，在拥挤的 2026 年 12 月镜头下几乎看不到。迁移 `0009` 把它的信号日校正为 Anthropic 的 [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)（2025-11-26），权重提升为 **98**，并重写摘要。
- 新收录 **Harness Engineering（97）**：强调多上下文窗口、跨会话状态、进度文件和验证回路是模型之外的工程设计。
- 相关产品与框架补入 **Claude Agent SDK、LangChain Deep Agents、OpenAI Agents SDK、Google ADK、Microsoft Agent Framework、LangGraph** 等。

### Agent OS：同时收录伞形概念、学术源头和两个同名产品

- **Agent OS（概念，96）**：2025-09-09 起 Agno 以 AgentOS 命名生产运行时，随后出现执行沙箱与服务商“工作 OS”的不同用法。入库摘要明确区分控制平面、隔离 VM 和办公入口，而不是把任何单个产品等同于整个品类。
- **AIOS（技术，86）**：2024-03-25 的 LLM Agent Operating System 研究，把 LLM 类比内核、Agent 类比应用，讨论调度、上下文切换与记忆管理。
- **Agno AgentOS（产品，88）**：多 Agent runtime/control plane，提供 API、MCP、权限与治理。
- **agentOS (Rivet)（产品，82）**：2026-04-04 开源，以 WebAssembly/V8 isolate 在进程内提供 POSIX 文件系统、进程、网络与权限，是轻量执行沙箱而非 Agno 的同类控制平面。

### 从“提示词技巧”到“系统工程”的完整阶梯

- 基础：RAG、Tool Use、Chain-of-Thought、ReAct、Function Calling、RLHF、DPO、LoRA 等。
- 模式：Prompt Chaining、Routing、Orchestrator-Workers、Evaluator-Optimizer、Agent Loop、Subagent、Guardrails、Human-in-the-Loop。
- 协议：MCP（既有）、A2A（既有）、AGENTS.md、ACP、AP2、Interoperable Context（第一批）。
- 框架/运行时：LangChain、LlamaIndex、AutoGen、CrewAI、LangGraph、OpenAI Agents SDK、Google ADK、AWS Strands、Claude Agent SDK、Microsoft Agent Framework、AgentCore、Deep Agents、Agno AgentOS、Rivet agentOS。
- 工程与评测：12-Factor Agents、Context Rot、Context Isolation、AgentOps、Agent Evaluation、SWE-bench、GAIA、OSWorld、Prompt Injection。

## 旧词条的重要性重标定

最初的 65 条全部使用默认 50，导致 MCP、Context Engineering、Claude Code 等里程碑与普通新闻字号相同。迁移 `0009_reweight_legacy_entries.sql` 对 65 条旧词条重新标定（68–98），不改日期以外的身份字段；日期仅校正 Agent Harness，摘要仅重写 Agent Harness。例如：

| 词条 | 新权重 | 词条 | 新权重 |
|---|---:|---|---:|
| MCP | 98 | AI Agent | 98 |
| Claude Code | 97 | Context Engineering | 96 |
| OpenAI Codex | 95 | Agent Skills | 94 |
| DeepSeek-R1 | 94 | Cursor / o1 | 92 |
| GPT-4o / Deep Research / Computer Use | 90 | World Models | 92 |

第一批导入的 44 条保留此前编辑权重（24–96）；新一批 75 条的权重为 **76–98**：越接近通用底座与长期生产力的概念/框架权重越高，较专门的模式或前史研究相对较低。所有权重都能在管理面板修改。

## 数据与迁移

- 结构化数据：`docs/research/2026-12-26-agent-engineering-supplement.json`（75 条，含类别、日期、权重、分组、摘要、属性、证据链接）。
- `0009_reweight_legacy_entries.sql`：旧 65 条权重校准 + Agent Harness 日期/摘要/权重修正。
- `0010_seed_agent_engineering_gaps.sql`：最终版 75 条幂等种子（`kg-f-…` 确定性 ID）。
- `0011_add_agent_os.sql`、`0012_remove_pre2020_preview.sql`：本地先应用草稿后的幂等补丁；远程全新应用时 0010 已包含最终集合，后两者安全 no-op/清理。
- 当前本地 D1：**184 条** = 原 65 + 研究补充 44 + 基础补全 75；类别为概念 62 / 技术 50 / 产品 72，在用属性 **250** 个。
- 仅本地应用；远程 D1/Worker/Pages 尚未部署。
