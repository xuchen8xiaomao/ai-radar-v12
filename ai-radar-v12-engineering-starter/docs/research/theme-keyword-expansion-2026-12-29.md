# 主题关键词扩充（第一波）· 2026-12-29

## 结论与范围

主题筛选此前已经有 17 个主题，但关键词存量严重偏向 Agent 与企业应用：当时的 208 条中，「智能体与多智能体」占 100 条，而「图像与视频生成」「多模态与实时交互」各只有 5 条，「感知与识别」只有 6 条。本次不是继续补近期产品，而是先补各领域的**经典方法、基础模型、代表系统、评测与治理术语**，让每个主题都有一组可继续扩展的骨架词。

- 新增 **135** 个关键词：79 个技术、52 个产品/模型、4 个概念/治理框架。
- 新增 **281** 条主题归属；其中 **105/135** 个新词属于多个主题。
- 扩充后共 **343** 个关键词、**678** 条多标签归属、**463** 个不重复属性；平均每个关键词 1.98 个主题，所有词条至少属于一个主题。
- 新增静态种子迁移 `0022_seed_theme_keyword_expansion.sql`，仅追加，不删除、不覆盖已有 208 条数据。已应用到本地 D1；**没有应用到远程 D1**。

可复核的逐条数据在 `docs/research/theme-keyword-expansion-2026-12-29.json`：每条包含规范中英文名、类别、代表公开日期、重要性、中文摘要、属性、主题归属；其中 **110 条**附有核实日期所用的 arXiv 原始链接 `source_url`。

## 检索了什么：综述与术语地图

检索目的不是直接拷贝一份关键词表，而是用综述的章节、分类轴和术语族确定“一个领域有哪些层次的词”，再回到原始论文或官方发布记录核对名称、日期与定义。下列资料用于确定覆盖骨架：

| 方向 | 参考综述/术语地图 | 用于确定的关键词族 |
|---|---|---|
| 语言模型与推理 | [Reasoning Language Models: A Blueprint](https://ieeexplore.ieee.org/document/11844285) | 链、树、图、嵌套推理；搜索、验证、过程监督、测试时计算 |
| Agent | [AI Agent Systems: Architectures, Applications, and Evaluation](https://doi.org/10.48550/arxiv.2601.01743) | 规划、控制、记忆、工具调用、环境交互、评测 |
| Agent 范式 | [A Review of Prominent Paradigms for LLM-Based Agents](https://aclanthology.org/2025.coling-main.652/) | 工具使用、规划、反馈学习、软件工程多智能体 |
| 训练与对齐 | [A Technical Survey of Reinforcement Learning Techniques for Large Language Models](https://dl.acm.org/doi/full/10.1145/3834858) | RLHF、PPO、RLAIF、偏好优化、推理强化学习 |
| 知识/RAG | [From vectors to knowledge graphs: a comprehensive analysis of modern RAG architectures](https://www.sciencedirect.com/science/article/abs/pii/S1574013726000341) | 索引、检索、融合、生成；向量、图谱、智能体式检索 |
| 多模态 | [On the Taxonomy, Tasks, and Open-Challenges for Multimodal Large Language Models](https://ieeexplore.ieee.org/abstract/document/11342688) | 视觉语言预训练、多模态理解与生成、统一模型 |
| 扩散/生成 | [A comprehensive survey on diffusion models and their applications](https://dl.acm.org/doi/10.1016/j.asoc.2025.113470) | 扩散、条件引导、潜在空间、跨模态生成与生成模型谱系 |
| 3D/空间智能 | [현실세계를 이해하고 상호작용하는 공간지능 기술 동향](https://ksp.etri.re.kr/ksp/article/read?id=73915) | 神经辐射场、3D 高斯、三维/四维生成、重建、空间操作 |
| 具身/VLA | [A Survey on Vision-Language-Action Models for Embodied AI](https://arxiv.org/abs/2405.14093) | 视觉语言动作模型、机器人策略、仿真、数据与泛化 |
| 识别与视觉任务 | [An Overview of Common Computer Vision Tasks](https://huggingface.co/blog/CongPTIT/cv) | 分类、检测、分割、OCR、定位、深度估计等任务骨干 |
| 推理服务 | [Towards Efficient Generative Large Language Model Serving: A Survey from Algorithms to Systems](https://doi.org/10.1145/3754448) | KV 缓存、批处理、量化、投机解码、预填充/解码分离 |
| 多智能体软件工程 | [LLM-Based Multi-Agent Systems for Software Engineering](https://doi.org/10.1145/3712003) | 角色分工、评审/测试、自修复、软件流程编排 |

此外，具体方法与系统的第一手来源是原始论文或官方公告，例如 [Orca/连续批处理 (OSDI'22)](https://www.usenix.org/conference/osdi22/presentation/yu)、[vLLM/PagedAttention](https://arxiv.org/abs/2309.06180)、[NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)、[EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)。逐条 arXiv 记录已经写入 JSON 的 `source_url`。上述综述用于组织覆盖范围，**不表示每个新增词都在每篇综述中逐字出现**；直接出处以 JSON 链接和该词所指的原始工作为准。

## 覆盖变化

计数是主题归属条数；一个关键词可以同时计入多个主题，不能相加当作词条总数。

| 主题 | 扩充前 | 新增归属 | 扩充后 |
|---|---:|---:|---:|
| 语言与文本 | 15 | 18 | 33 |
| 图像与视频生成 | 5 | 24 | 29 |
| 3D·空间与世界模型 | 14 | 9 | 23 |
| 具身智能与机器人 | 8 | 8 | 16 |
| 多模态与实时交互 | 5 | 17 | 22 |
| 生成式建模 | 11 | 30 | 41 |
| 感知与识别 | 6 | 20 | 26 |
| 推理与规划 | 14 | 10 | 24 |
| 训练、对齐与强化学习 | 10 | 14 | 24 |
| 基座模型与架构 | 18 | 53 | 71 |
| 智能体与多智能体 | 100 | 16 | 116 |
| 技能、工具与协议 | 24 | 8 | 32 |
| 上下文、知识与记忆 | 59 | 8 | 67 |
| 编程与软件工程 | 25 | 9 | 34 |
| 开发框架与运行基础设施 | 37 | 13 | 50 |
| 评测、安全与治理 | 16 | 22 | 38 |
| 产业应用与商业落地 | 30 | 2 | 32 |

## 新增词族明细（全部 135 个名称见 JSON）

- **生成式建模（30 条新增归属）**：补齐 GAN、VAE、VQ-VAE、VQGAN、Diffusion Models、DDPM、Normalizing Flows、Flow Matching、Rectified Flow、Classifier-Free Guidance、Latent Diffusion、ControlNet、DreamBooth；产品增量包括 Stable Diffusion、DALL-E 3、FLUX.1、Imagen 3、Midjourney 与视频模型 Veo、Sora 同时代的 Stable Video Diffusion、Runway Gen-3 Alpha、Luma Dream Machine、Kling可灵、Wan 2.1、HunyuanVideo。对应从“有哪些生图产品”扩展到“生成建模有哪些方法族与代表系统”。
- **基座模型与架构（53 条新增归属）**：Transformer、BERT、GPT-3、T5、LLaMA、Scaling Laws、Chinchilla、Mamba、RWKV、RoPE、GQA、Switch Transformer；同时把 CLIP、Whisper、ViT 等被用作基础模型的工作按其实质跨主题标注，而不是只放在单一产品标签下。
- **图像与视频生成（24 条新增归属）**：上述生成方法中直接面向图像/视频的核心方法，加上 Stable Diffusion、DALL-E 3、FLUX.1、Imagen 3、Midjourney、Stable Video Diffusion、Runway Gen-3 Alpha、Luma Dream Machine、Kling可灵、Wan 2.1、HunyuanVideo、Veo 等代表系统。
- **感知与识别（20 条新增归属）**：从通用视觉骨干到任务模型：ViT、ResNet、YOLO、DETR、Mask R-CNN、SAM、TrOCR、Grounding DINO、Depth Anything、PointNet；以及 CLIP、Flamingo、BLIP-2、LLaVA、Qwen-VL 等理解模型，Whisper、wav2vec 2.0、Conformer、SeamlessM4T 等语音工作，和具身交叉的 PaLM-E。
- **智能体与多智能体（16 条新增归属）**：Toolformer、Gorilla、ToolLLM、HuggingGPT、Voyager、BabyAGI、CAMEL、MetaGPT、OpenAI Plugins、Code Interpreter、MemoryBank、Replit Agent、SayCan；以及 AgentBench、WebArena、Tau-bench 三个智能体评测基准。原有 100 条已经覆盖主流框架与产品，这一波补的是工具学习、早期自主原型、多智能体协作和社会化模拟。
- **推理与规划（10 条新增归属）**：Self-Consistency、Least-to-Most Prompting、Self-Refine、Graph of Thoughts、Self-Discover、PAL、Process Reward Model、Chain-of-Verification；AlphaCode 与 SayCan 分别按“推理用于竞赛编程”“语言规划落地机器人技能”纳入跨主题归属。
- **训练、对齐与强化学习（14 条新增归属）**：PPO、SFT、RLAIF、Constitutional AI、QLoRA、ORPO、SimPO、KTO、Process Reward Model；加上前述 Scaling Laws、Chinchilla、DreamBooth，以及被交叉归入的 Megatron-LM 与 ZeRO 分布式训练系统。
- **多模态与实时交互（17 条新增归属）**：CLIP、Flamingo、BLIP-2、LLaVA、Qwen-VL、Whisper、wav2vec 2.0、Conformer、SeamlessM4T、VALL-E、MusicGen、TrOCR、Grounding DINO；PaLM-E、RT-1、RT-2、OpenVLA 则把语言—视觉—动作放进具身语境。
- **3D·空间与世界模型（9 条新增归属）**：NeRF、3D Gaussian Splatting、PointNet、Dreamer、JEPA、DreamFusion、Depth Anything、MuJoCo、Habitat。覆盖隐式/显式表示、世界模型、文本到三维、几何估计与仿真环境。
- **具身智能与机器人（8 条新增归属）**：RT-1、RT-2、OpenVLA、Octo、MuJoCo、Habitat、SayCan、PaLM-E，串起数据/策略模型、语言规划、VLA 与物理仿真。
- **技能、工具与协议（8 条新增归属）**：Toolformer、Gorilla、ToolLLM、HuggingGPT、Voyager、OpenAI Plugins、Code Interpreter、Tau-bench；从“会调用函数”扩展到学习使用海量 API、可执行工具循环、技能库与工具使用评测。
- **上下文、知识与记忆（8 条新增归属）**：Dense Passage Retrieval、BM25、HNSW、MemoryBank、HippoRAG、LightRAG；另 LongBench、RAGAS 同时按长上下文评测与 RAG 评估纳入知识主题。
- **编程与软件工程（9 条新增归属）**：GitHub Copilot、Replit Agent、StarCoder、Code Llama、AlphaCode、HumanEval、MetaGPT、PAL、Code Interpreter；覆盖模型、产品、基准、多智能体软件交付与代码辅助推理。
- **开发框架与运行基础设施（13 条新增归属）**：vLLM、PagedAttention、SGLang、Continuous Batching、llama.cpp、MLA、LLM.int8()、Megatron-LM、ZeRO；以及按实际作用交叉归入的 GQA、HNSW、CAMEL、MetaGPT。重点是训练并行、显存管理、推理调度、量化和本地运行。
- **评测、安全与治理（22 条新增归属）**：MMLU、BIG-bench、HELM、HumanEval、TruthfulQA、HarmBench、JailbreakBench、AgentBench、WebArena、Tau-bench、LongBench、RAGAS、Red Teaming、EU AI Act、NIST AI RMF、Model Cards、Datasheets for Datasets、Llama Guard；加上 RLAIF、Constitutional AI、ToolLLM 与 Habitat 等评测/安全交叉项。
- **产业应用与商业落地**：新增归属主要来自 EU AI Act、NIST AI RMF 的合规与治理落地；该主题原已有 30 条，是存量第二高，因此本波重点是补齐其他领域而不是重复增加企业产品。
- **语言与文本**：Transformer、BERT、GPT-3、T5、LLaMA 等语言骨干，Self-Consistency 等提示方法，SFT、指令偏好与长上下文评测等。

> 上列各主题的“新增归属”是交集归类的合计；例如 CLIP 会同时进入多模态、感知、基座模型，因此逐主题相加 281 而不是 135。完整唯一词表与精确主题列表以 JSON 为准。

## 名称、日期与可持续性

- 规范名遵守项目的英文优先规则：`Transformer`、`GPT-3`、`CLIP对比语言图像预训练`、`QLoRA高效微调`、`Kling可灵`、`EU AI Act欧盟人工智能法案`。缩写与技术后缀保留公认写法；中文后缀只使用允许字符，避免后续在管理面板编辑时违反规范名验证。
- 研究论文的 `appeared_on` 使用 arXiv 首次公开日期。已通过 arXiv API 按标题或 ID 复核并记录了 110 个条目的原始链接；纠正了 29 个最初候选日期差（例如 Flow Matching 为 2022-10-06，Rectified Flow 为 2022-09-07，Conformer 为 2020-05-16）。对 Meta LLaMA、StarCoder、Llama Guard、Whisper 等产品，保留官方公开发布/开放权重日期而非随后论文版本日期，并在摘要中说明产品属性。
- 对 1994 年 BM25、2022 年 OSDI 的 Continuous Batching 等非 arXiv 工作使用已知的代表性公开日期；日期是时间线定位信号，不宣称发明日。EU AI Act 取欧洲议会通过日，NIST AI RMF 取框架发布日。
- 静态迁移使用确定性 ID：`kg-t-<sha256(theme-expansion-2026-12-29:name)前24位>`。属性 ID 沿用 API 的 `attr-<sha256(normalized key)前24位>`。全部 135 条以及与现有属性的复用都按 API 实际 ID 算法核对；迁移使用 `INSERT OR IGNORE`，可幂等重放。
- 新的关键词创建时仍自动获得主题建议；本次静态种子的主题是逐条编辑决定，不经过宽松规则自动打标。迁移后 17 个服务端主题筛选均返回预期数量，原始 D1 中无孤儿主题关系。

## 后续扩充建议

第一波优先解决“有产品缺方法、有近期缺经典”的结构性稀疏。下一波适合按主题 8–12 个为一组继续滚动：实时语音全双工、视频生成评估与数据集、世界模型可交互性、VLA 数据/泛化、Agent 记忆基准、LLM 推理系统与能耗、AI 法规与行业标准等。每次应先定义检索式和收录标准，核对首发出处，再追加新的编号迁移，不回写本次 135 条或用户后续创建的数据。
