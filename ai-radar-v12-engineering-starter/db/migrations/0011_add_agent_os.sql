-- Follow-up to 0010 for databases that applied its first draft. Fresh installs already receive these rows in 0010.

INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9c588b6b1fd1ce3f1b1d3130', 'Agent OS', 'agent os', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7c806a39f360af5d5fbb514f', 'Agent Runtime', 'agent runtime', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f93f800502948043c87c6fd1', 'Operating System', 'operating system', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-74a91990e340be9dafd841be', 'Orchestration', 'orchestration', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bf9422a2a04aad2180fad091', 'Governance', 'governance', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8c70b25cbbbe8e7935bbc705', 'Agents', 'agents', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9c588b6b1fd1ce3f1b1d3130', 'Agent OS', 'agent os', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f93f800502948043c87c6fd1', 'Operating System', 'operating system', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8c70b25cbbbe8e7935bbc705', 'Agents', 'agents', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c064fbca9d9de8dd9bb06249', 'Memory', 'memory', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a919b4a6cdd925a97e969ae3', 'Scheduling', 'scheduling', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-66f62d1807d3821a3865f257', 'Research', 'research', '2026-12-26T14:30:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-f-9c588b6b1fd1ce3f1b1d3130', 'Agent OS', 'concept', '2025-09-09', 96, '智能体操作系统：一个仍在快速演化的伞形概念，指为 Agent 提供运行、调度、上下文/记忆、工具与环境访问、权限、观测和治理的系统层。研究侧 AIOS 把 LLM 比作 OS 内核、Agent 比作应用；产品侧 Agno 于 2025 年 9 月推出 AgentOS 多 Agent 运行时，Rivet 于 2026 年 4 月推出给每个 Agent 独立 POSIX 环境的 agentOS；Microsoft 则把 Copilot 称为“工作的新 OS”。采用时需区分控制平面、执行沙箱和办公超级入口三种含义。', '2026-12-26T14:30:00.000Z', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-9c588b6b1fd1ce3f1b1d3130', 'attr-9c588b6b1fd1ce3f1b1d3130');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-9c588b6b1fd1ce3f1b1d3130', 'attr-7c806a39f360af5d5fbb514f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-9c588b6b1fd1ce3f1b1d3130', 'attr-f93f800502948043c87c6fd1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-9c588b6b1fd1ce3f1b1d3130', 'attr-74a91990e340be9dafd841be');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-9c588b6b1fd1ce3f1b1d3130', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-9c588b6b1fd1ce3f1b1d3130', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-f-391a4feeb515bf33b9bf3aa9', 'AIOS', 'technology', '2024-03-25', 86, 'LLM Agent Operating System 研究架构：把大模型视为操作系统内核，把 Agent 视为应用，在模型与 Agent 之间加入调度、上下文切换、记忆管理、存储和工具管理的系统层，以解决并发 Agent 请求、上下文窗口限制和资源争用。它代表 Agent OS 一词的学术源头，与后来的商业 Agent 平台共享操作系统隐喻但范围不同。', '2026-12-26T14:30:00.000Z', '2026-12-26T14:30:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-391a4feeb515bf33b9bf3aa9', 'attr-9c588b6b1fd1ce3f1b1d3130');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-391a4feeb515bf33b9bf3aa9', 'attr-f93f800502948043c87c6fd1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-391a4feeb515bf33b9bf3aa9', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-391a4feeb515bf33b9bf3aa9', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-391a4feeb515bf33b9bf3aa9', 'attr-a919b4a6cdd925a97e969ae3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-f-391a4feeb515bf33b9bf3aa9', 'attr-66f62d1807d3821a3865f257');
