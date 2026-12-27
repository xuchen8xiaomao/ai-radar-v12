-- Editorial calibration for the original 65-curated-entry library.
-- The first seed left every legacy row at DEFAULT 50, which made landmark entries such as MCP and Context Engineering
-- visually smaller than minor recent news. These are importance scores only; names, dates, categories and attributes stay intact.
-- Imported 2026-12 research entries keep their separate editorial weights; user edits made through the API are untouched by seed migrations.

UPDATE kg_entries SET importance = 98 WHERE id = 'ai-agent' AND name = 'AI Agent';
UPDATE kg_entries SET importance = 84 WHERE id = 'moe' AND name = 'MoE';
UPDATE kg_entries SET importance = 80 WHERE id = 'dit' AND name = 'DiT';
UPDATE kg_entries SET importance = 78 WHERE id = 'sora' AND name = 'Sora';
UPDATE kg_entries SET importance = 72 WHERE id = 'ai-native' AND name = 'AI 原生';
UPDATE kg_entries SET importance = 78 WHERE id = 'kimi' AND name = 'Kimi';
UPDATE kg_entries SET importance = 82 WHERE id = 'devin' AND name = 'Devin';
UPDATE kg_entries SET importance = 74 WHERE id = 'speculative-decoding' AND name = 'Speculative Decoding';
UPDATE kg_entries SET importance = 90 WHERE id = 'gpt-4o' AND name = 'GPT-4o';
UPDATE kg_entries SET importance = 78 WHERE id = 'native-multimodal' AND name = '原生多模态';
UPDATE kg_entries SET importance = 88 WHERE id = 'claude-35-sonnet' AND name = 'Claude 3.5 Sonnet';
UPDATE kg_entries SET importance = 88 WHERE id = 'embodied-ai' AND name = '具身智能';
UPDATE kg_entries SET importance = 76 WHERE id = 'perplexity' AND name = 'Perplexity';
UPDATE kg_entries SET importance = 92 WHERE id = 'world-models' AND name = '世界模型';
UPDATE kg_entries SET importance = 88 WHERE id = 'agentic-workflow' AND name = 'Agentic Workflow';
UPDATE kg_entries SET importance = 92 WHERE id = 'cursor' AND name = 'Cursor';
UPDATE kg_entries SET importance = 72 WHERE id = 'prompt-caching' AND name = 'Prompt Caching';
UPDATE kg_entries SET importance = 92 WHERE id = 'o1' AND name = 'o1';
UPDATE kg_entries SET importance = 91 WHERE id = 'reasoning-models' AND name = '推理模型';
UPDATE kg_entries SET importance = 82 WHERE id = 'reasoning-rl' AND name = 'Reasoning RL';
UPDATE kg_entries SET importance = 90 WHERE id = 'computer-use' AND name = 'Computer Use';
UPDATE kg_entries SET importance = 88 WHERE id = 'notebooklm' AND name = 'NotebookLM';
UPDATE kg_entries SET importance = 98 WHERE id = 'mcp' AND name = 'MCP';
UPDATE kg_entries SET importance = 86 WHERE id = 'deepseek-v3' AND name = 'DeepSeek-V3';
UPDATE kg_entries SET importance = 94 WHERE id = 'deepseek-r1' AND name = 'DeepSeek-R1';
UPDATE kg_entries SET importance = 80 WHERE id = 'grpo' AND name = 'GRPO';
UPDATE kg_entries SET importance = 86 WHERE id = 'physical-ai' AND name = 'Physical AI';
UPDATE kg_entries SET importance = 70 WHERE id = 'grok-3' AND name = 'Grok 3';
UPDATE kg_entries SET importance = 70 WHERE id = 'vibe-coding' AND name = 'Vibe Coding';
UPDATE kg_entries SET importance = 90 WHERE id = 'deep-research' AND name = 'Deep Research';
UPDATE kg_entries SET importance = 88 WHERE id = 'graphrag' AND name = 'GraphRAG';
UPDATE kg_entries SET importance = 88 WHERE id = 'manus' AND name = 'Manus';
UPDATE kg_entries SET importance = 82 WHERE id = 'a2a' AND name = 'A2A';
UPDATE kg_entries SET importance = 97 WHERE id = 'claude-code' AND name = 'Claude Code';
UPDATE kg_entries SET importance = 86 WHERE id = 'agentic-rag' AND name = 'Agentic RAG';
UPDATE kg_entries SET importance = 95 WHERE id = 'openai-codex' AND name = 'OpenAI Codex';
UPDATE kg_entries SET importance = 78 WHERE id = 'agentic-rl' AND name = 'Agentic RL';
UPDATE kg_entries SET importance = 96 WHERE id = 'context-engineering' AND name = 'Context Engineering';
UPDATE kg_entries SET importance = 86 WHERE id = 'gemini-cli' AND name = 'Gemini CLI';
UPDATE kg_entries SET importance = 80 WHERE id = 'kimi-k2' AND name = 'Kimi K2';
UPDATE kg_entries SET importance = 90 WHERE id = 'gpt-5' AND name = 'GPT-5';
UPDATE kg_entries SET importance = 86 WHERE id = 'vla' AND name = 'VLA';
UPDATE kg_entries SET importance = 86 WHERE id = 'persistent-memory' AND name = '持久记忆';
UPDATE kg_entries SET importance = 82 WHERE id = 'sora-2' AND name = 'Sora 2';
UPDATE kg_entries SET importance = 94 WHERE id = 'agent-skills' AND name = 'Agent Skills';
UPDATE kg_entries SET importance = 78 WHERE id = 'ai-browser' AND name = 'AI 浏览器';
UPDATE kg_entries SET importance = 76 WHERE id = 'chatgpt-atlas' AND name = 'ChatGPT Atlas';
UPDATE kg_entries SET importance = 88 WHERE id = 'gemini-3' AND name = 'Gemini 3';
UPDATE kg_entries SET importance = 76 WHERE id = 'rlvr' AND name = 'RLVR';
UPDATE kg_entries SET importance = 88 WHERE id = 'openclaw' AND name = 'OpenClaw';
UPDATE kg_entries SET importance = 88 WHERE id = 'llm-wiki' AND name = 'LLM Wiki';
UPDATE kg_entries SET importance = 72 WHERE id = 'ima-copilot' AND name = 'ima Copilot';
UPDATE kg_entries SET importance = 74 WHERE id = 'tana-agents' AND name = 'Tana Agents';
UPDATE kg_entries SET importance = 84 WHERE id = 'gemini-notebook' AND name = 'Gemini Notebook';
UPDATE kg_entries SET importance = 78 WHERE id = 'personal-context' AND name = '个人上下文层';
UPDATE kg_entries SET importance = 68 WHERE id = 'reflect-open' AND name = 'Reflect Open';
UPDATE kg_entries SET importance = 98 WHERE id = 'agent-harness' AND name = 'Agent Harness';
UPDATE kg_entries SET importance = 68 WHERE id = 'readwise-20' AND name = 'Readwise 2.0';
UPDATE kg_entries SET importance = 84 WHERE id = 'temporal-knowledge-graph' AND name = '时序知识图谱';
UPDATE kg_entries SET importance = 78 WHERE id = 'agentic-commerce' AND name = 'Agentic Commerce';
UPDATE kg_entries SET importance = 74 WHERE id = 'basic-memory-10' AND name = 'Basic Memory 1.0';
UPDATE kg_entries SET importance = 80 WHERE id = 'compiled-memory' AND name = 'Compiled Memory';
UPDATE kg_entries SET importance = 88 WHERE id = 'context-compaction' AND name = 'Context Compaction';
UPDATE kg_entries SET importance = 82 WHERE id = 'ai-coworker' AND name = 'AI 同事';
UPDATE kg_entries SET importance = 72 WHERE id = 'khoj-20' AND name = 'Khoj 2.0';

-- The term was discussed publicly well before Aug 2026; move the existing entry to the Anthropic harness report and give it landmark weight.
UPDATE kg_entries SET appeared_on = '2025-11-26', importance = 98, summary = 'Agent Harness 是包裹在模型之外的工程骨架：构造上下文、调用工具、管理子代理与会话状态、隔离执行环境、处理审批与失败恢复。Anthropic 在 2025 年 11 月《Effective harnesses for long-running agents》中系统讨论了 initializer agent、进度文件、git 交接等 harness 设计；LangChain Deep Agents 将其称为开箱即用的 agent harness，DeepSeek Harness 则以 MIT 开源。随着模型能力接近，产品差异越来越多来自 harness、context 与工具接口，而不是模型单点分数。' WHERE id = 'agent-harness' AND name = 'Agent Harness';
