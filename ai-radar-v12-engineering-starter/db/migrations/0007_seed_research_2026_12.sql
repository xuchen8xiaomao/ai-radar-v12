-- Import the 44 researched keywords for Spatial Intelligence, Enterprise Agents and Knowledge Management.
-- Added 2026-12-26 after review. Dates are public signal dates, not invention dates; see docs/research for evidence.
-- importance is editorial (1–100). Legacy seed rows keep the DEFAULT 50 from migration 0006.
-- IDs are deterministic; INSERT OR IGNORE keeps this migration safe alongside rows imported through the API.

INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-10fdf27c69337797b8cec8d3', '3D Gaussian Splatting', '3d gaussian splatting', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b55473c131c3f1d174d47145', '3D Generation', '3d generation', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4895a0766c523c8bb0af73d2', '3D Reconstruction', '3d reconstruction', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-29b1dc12cda150d646d2a911', '4D Gaussian Splatting', '4d gaussian splatting', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9297e3ac6f242b8b178b9353', 'Agent Identity', 'agent identity', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7c806a39f360af5d5fbb514f', 'Agent Runtime', 'agent runtime', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7189cc442a4a74790666b611', 'Agent Skills', 'agent skills', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c247e9808f5e81b86fef7da1', 'Agentic', 'agentic', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8c70b25cbbbe8e7935bbc705', 'Agents', 'agents', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ea737ab06e8b7d8310c37ad6', 'AI Context Platform', 'ai context platform', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-34d87f87a274e311130301ce', 'Always-on', 'always-on', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5a28a1a99a417ba5e640273b', 'Ant Group', 'ant group', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c70eca6b0f88f44d81a41311', 'Anthropic', 'anthropic', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-14c2529eb4498c5d1ffd6915', 'API', 'api', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2ea802eeb4485cf32398e8fa', 'Ascend', 'ascend', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6d65ed5c750019a199c61a33', 'Automation', 'automation', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6c5e11d2e93c7349d232b9c8', 'Autonomous', 'autonomous', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7d1507284a5757cac6b62708', 'AWS', 'aws', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a89151ba4b5ac0f22e96b71b', 'Baidu', 'baidu', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0e89820860c342f2c7ec694d', 'Benchmark', 'benchmark', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-77c06581eb8a1edc2bf83362', 'Business Model', 'business model', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-56681010b753e1abe52c449d', 'Cloud', 'cloud', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9064fade0bec0331a2b937fa', 'Connectors', 'connectors', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ea7792a26f405e2ae9c6f49c', 'Context', 'context', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-037b8e978dcac47954e11d28', 'Context Database', 'context database', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a2f7c635002aa981cab26c77', 'Context Engineering', 'context engineering', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-baafa62f95b273ff2889b4cc', 'Context Graph', 'context graph', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9f82f7b375f4aa1bd7d50abe', 'Cost', 'cost', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-06c2de313d1dfeded2001e1e', 'Coworker', 'coworker', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9261ceef0b969e70ac20f151', 'CRM', 'crm', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b4af39d5b65a14849e885a9d', 'Delivery', 'delivery', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b8559508ee350a45621db79c', 'Dynamic Scenes', 'dynamic scenes', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ca946d05cc8d1985bcb5cb58', 'Embodied AI', 'embodied ai', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-88b7bf72e17c6a7aa9cf2a7d', 'Enterprise Agents', 'enterprise agents', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7349230c41f6456d437b7066', 'Enterprise Context', 'enterprise context', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-36d88e6006ad295efcc946c4', 'FDE', 'fde', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0fd73d42ab93759fa1e58c40', 'FinOps', 'finops', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0616a267820d2c788f95dd9d', 'Gartner', 'gartner', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bbdefa2950f49882f295b128', 'Google', 'google', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bf9422a2a04aad2180fad091', 'Governance', 'governance', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6ac85812274c4e6a8833f401', 'Graph Memory', 'graph memory', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0e4b2ba14f2fd7618e850924', 'Huawei Cloud', 'huawei cloud', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-dcac14e02145b60097c01a22', 'Human-AI Collaboration', 'human-ai collaboration', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f83c5553308b06963bd036ff', 'Human-in-the-Loop', 'human-in-the-loop', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9fec08e4574bcb96d535c961', 'Infrastructure', 'infrastructure', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7b84a5a2f48de6c6234dca6c', 'Interop', 'interop', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8d00a17842b0fa5d5751047a', 'Knowledge Compilation', 'knowledge compilation', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-74fdf80af7e341e915cfeb26', 'Knowledge Engineering', 'knowledge engineering', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0071e48609dfd9e6a2f62b99', 'Knowledge Graph', 'knowledge graph', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-94c50f8ed4ee2f5eb1e5178a', 'Knowledge Management', 'knowledge management', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-051461f4a5cda5d8a7640e46', 'LLM Wiki', 'llm wiki', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ecc026cc4713bb24320e48fa', 'Long Video', 'long video', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0f4c28ce0e0818caad278624', 'Manycore', 'manycore', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bc18f7068971a44e264848ec', 'Markdown', 'markdown', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-dfd76b3ecbefe4606d9cbfa7', 'Marketplace', 'marketplace', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-67c7d621fdac99012ef262b0', 'Maturity Model', 'maturity model', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-10182ab855ff772753c05b2f', 'MCP', 'mcp', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c064fbca9d9de8dd9bb06249', 'Memory', 'memory', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9fbf261b62c1d7c00db73afb', 'Microsoft', 'microsoft', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9caff5d2d21a7379826f5ad8', 'Multimodal', 'multimodal', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d70d5a7909ed5910fbc67667', 'Navigation', 'navigation', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-31f61ed3e6e210c5f3f72934', 'Notion', 'notion', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8d4321d936320802386311d2', 'NVIDIA', 'nvidia', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-58ee00072efbff7143506d28', 'Observability', 'observability', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c205f711aa5d877300e2cdbc', 'Ontology', 'ontology', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9d44ccd8d4358c7c756d42f3', 'Open Knowledge Format', 'open knowledge format', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1ae64990e804a162b3728158', 'Open Source', 'open source', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7d3194f79e645c42e4396dda', 'OpenAI', 'openai', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f3d01625353aab57c9064c11', 'OpenViking', 'openviking', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-74a91990e340be9dafd841be', 'Orchestration', 'orchestration', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-af3a1bb312bf8430055d0f51', 'Organization', 'organization', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b8b142fa994e87946b972884', 'Outcomes', 'outcomes', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-df384ae97c77ad3001626aab', 'Payments', 'payments', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bff1d6a6c14e6edc54c24d8a', 'PBR Materials', 'pbr materials', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d60c4449fc37b3accde53677', 'Personal Agent', 'personal agent', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-fc0e1b7a7a0857c97097684a', 'Personalization', 'personalization', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6a7995ccf20ebcec635fe97d', 'Physical AI', 'physical ai', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-92cd10e6b8b068a931196d1d', 'Plugins', 'plugins', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1e2ea6d9b72e685b53e26f41', 'Pricing', 'pricing', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1774757a37ce2c78be566425', 'Proactive', 'proactive', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-96d815328a42cb4ef89d5e0b', 'Provenance', 'provenance', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-41ba34ab0dded9fc2715f28c', 'Real2Sim2Real', 'real2sim2real', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6091cb58f7fefea5dafc7190', 'Realtime', 'realtime', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-66f62d1807d3821a3865f257', 'Research', 'research', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7793ba1ad02f2d82e91cebd7', 'Robotics', 'robotics', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3ccbd9105a45d8fcd4a0101c', 'Salesforce', 'salesforce', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5d2d3ceb7abe552344276d47', 'Security', 'security', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-32e4bc02a7ccf34d72692db7', 'Simulation', 'simulation', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7c2e8b541a870f0f297d4968', 'Spatial Intelligence', 'spatial intelligence', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c23a427a17fa18847246b75f', 'Spatial Memory', 'spatial memory', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-fe6d3468cf5c74d8ec2a95b4', 'Standard', 'standard', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0b21aaddae93d0233f598f4d', 'Standards', 'standards', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3c889a0825a4604212c578a7', 'Temporal Graph', 'temporal graph', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9c8ae69b84f21a2e46df9edf', 'Tencent', 'tencent', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8d82be9d0a27351d6e3d7e9b', 'Test-Time Training', 'test-time training', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ba9f8fd050384b1ee4c949dc', 'VLM', 'vlm', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-43a340bb75b45f02ec7e6b45', 'Volcano Engine', 'volcano engine', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-38d11342e7802dc460247dce', 'Voxels', 'voxels', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-da7f739f627198465eeab537', 'Workflow', 'workflow', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-da2f0f03bc3a24f599ed78ad', 'World Labs', 'world labs', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-501541f4a9e2c6b4f2891007', 'World Models', 'world models', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-19278a5fa603eea3986ddfae', 'Zep', 'zep', '2026-12-26T13:00:00.000Z');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-78d608c55981b539049b93c3', 'Martel', 'product', '2026-12-21', 96, '李飞飞联合创办的 World Labs 发布的新一代生成式 3D 世界模型（当前为研究预览）。它基于 Atlas 的生成框架继续训练，可直接从单张图片或俯视地图生成真实尺度的显式、持久三维世界，而不是先生成不同视角的画面。Martel 在体素网格上分层生成几何与外观：先布局大范围结构，再补细节；采用三套各约 140 亿参数的扩散 Transformer 分别负责几何、PBR 材质和 3D 高斯。输出既可为 3D Gaussian Splats，也可为带 PBR 材质的三角网格，能导入标准 3D 工具移动物体、重新打光或局部重生成；官方演示约一分钟生成一个 10 米见方的区块，也可扩展到更大地图与整套住宅。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-da2f0f03bc3a24f599ed78ad');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-b55473c131c3f1d174d47145');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-10fdf27c69337797b8cec8d3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-bff1d6a6c14e6edc54c24d8a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-38d11342e7802dc460247dce');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78d608c55981b539049b93c3', 'attr-6a7995ccf20ebcec635fe97d');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-5ae6534651df753a8374c699', 'SpatialVerse', 'product', '2026-12-15', 90, '群核科技在 2026 空间智能峰会发布的新版物理 AI 数据引擎与训练解决方案。它把真实空间采集、三维重建与语义标注、仿真资产生成、训练评测和真机验证组织成自动化数据生产线，为具身智能和物理 AI 提供 Real2Sim2Real 闭环训练所需的数据。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-5ae6534651df753a8374c699', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-5ae6534651df753a8374c699', 'attr-6a7995ccf20ebcec635fe97d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-5ae6534651df753a8374c699', 'attr-41ba34ab0dded9fc2715f28c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-5ae6534651df753a8374c699', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-5ae6534651df753a8374c699', 'attr-32e4bc02a7ccf34d72692db7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-5ae6534651df753a8374c699', 'attr-0f4c28ce0e0818caad278624');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-41ba34ab0dded9fc2715f28c', 'Real2Sim2Real', 'technology', '2026-12-15', 84, '现实到仿真再到现实的具身智能训练范式。群核科技把这一闭环工程化为“真实世界数字化—规模化仿真数据生产—仿真训练与评测—真机任务验证—反馈优化”，希望降低真实数据采集与跨场景适配成本，是本月物理 AI 讨论中最集中的新术语之一。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-41ba34ab0dded9fc2715f28c', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-41ba34ab0dded9fc2715f28c', 'attr-6a7995ccf20ebcec635fe97d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-41ba34ab0dded9fc2715f28c', 'attr-32e4bc02a7ccf34d72692db7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-41ba34ab0dded9fc2715f28c', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-41ba34ab0dded9fc2715f28c', 'attr-7793ba1ad02f2d82e91cebd7');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-4198f3647515859d1e0077a7', 'Spatial Operational Intelligence', 'concept', '2026-12-06', 24, '空间操作智能。韩国 ETRI 的 2026 年 12 月空间智能综述把该领域归纳为多模态空间生成、实时空间重建与动态更新、空间操作智能三条主线；第三条强调在可更新空间表示之上理解环境、预测变化并做时空推理、物理推理与行动决策。属于前沿研究用语，产业共识仍在形成。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4198f3647515859d1e0077a7', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4198f3647515859d1e0077a7', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4198f3647515859d1e0077a7', 'attr-6a7995ccf20ebcec635fe97d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4198f3647515859d1e0077a7', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4198f3647515859d1e0077a7', 'attr-66f62d1807d3821a3865f257');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-6fdb88a816709fa7c6548d76', '持续建图(Continual Mapping)', 'technology', '2026-12-06', 28, '面向持续变化环境的长期三维建图方向：不断把新观测写入已有空间表示，同时修正或淘汰与当前状态不一致的旧信息，不必每次推倒重建全场景。ETRI 12 月综述把它与动态 4D、变化检测、大规模空间配准一起列为实时空间同步的关键研究线，代表工作包括 GaME。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6fdb88a816709fa7c6548d76', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6fdb88a816709fa7c6548d76', 'attr-4895a0766c523c8bb0af73d2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6fdb88a816709fa7c6548d76', 'attr-b8559508ee350a45621db79c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6fdb88a816709fa7c6548d76', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6fdb88a816709fa7c6548d76', 'attr-6091cb58f7fefea5dafc7190');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6fdb88a816709fa7c6548d76', 'attr-66f62d1807d3821a3865f257');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-34ffe05e6fc0a30274f1675c', 'MoWorld 2.0', 'product', '2026-11-04', 78, '魔芯科技在世界互联网大会发布、基于华为昇腾原生打造的 4D 世界模型。相比只生成外观的视频模型，它尝试理解重力、弹性、浮力、流体、刚体等十几种物理要素，预测动作发生后世界如何变化，并输出可仿真生成、实时渲染和反复调用的 4D 高斯空间资产。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-34ffe05e6fc0a30274f1675c', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-34ffe05e6fc0a30274f1675c', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-34ffe05e6fc0a30274f1675c', 'attr-6a7995ccf20ebcec635fe97d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-34ffe05e6fc0a30274f1675c', 'attr-29b1dc12cda150d646d2a911');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-34ffe05e6fc0a30274f1675c', 'attr-32e4bc02a7ccf34d72692db7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-34ffe05e6fc0a30274f1675c', 'attr-2ea802eeb4485cf32398e8fa');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-d390e4b1b3cd5245fb6d8b20', 'Genie 4', 'product', '2026-10-27', 88, 'Google DeepMind 的第四代世界模型，主打更强真实感与实时交互式模拟。它是原生多模态的，可随世界演化同步生成音乐、环境声和交互对话，并借助 Gemini Omni 锚定现实外观与行为、其他 Gemini 模型维持长时间推理与连续性。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-d390e4b1b3cd5245fb6d8b20', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-d390e4b1b3cd5245fb6d8b20', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-d390e4b1b3cd5245fb6d8b20', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-d390e4b1b3cd5245fb6d8b20', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-d390e4b1b3cd5245fb6d8b20', 'attr-6091cb58f7fefea5dafc7190');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-d390e4b1b3cd5245fb6d8b20', 'attr-32e4bc02a7ccf34d72692db7');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-c0fd4f16be299d579844be48', 'Atlas (World Labs)', 'product', '2026-09-01', 92, '李飞飞创办的 World Labs 发布的新一代全模态世界模型，面向空间智能，把文本、图像、视频、相机位姿、深度与三维信息锚定到三维空间，用于世界生成、重建、空间理解与机器人训练。11 月起扩大公开和开发者访问，12 月继续发布自回归视图合成等更新；注意它不是 ChatGPT Atlas 浏览器。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c0fd4f16be299d579844be48', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c0fd4f16be299d579844be48', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c0fd4f16be299d579844be48', 'attr-da2f0f03bc3a24f599ed78ad');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c0fd4f16be299d579844be48', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c0fd4f16be299d579844be48', 'attr-b55473c131c3f1d174d47145');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c0fd4f16be299d579844be48', 'attr-6a7995ccf20ebcec635fe97d');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-cedadbe8002533ca18a63566', 'WalkerBench', 'technology', '2026-07-01', 48, '群核科技联合浙江大学、宇树科技等提出的全球尺度交互式空间智能评测基准，入选 ECCV 2026。它覆盖 161 座城市的真实街景与地图数据，要求具身智能体只凭第一视角主动移动、转换视角来完成距离与建筑高度估计及长程导航，挑战传统静态“旁观者视角”的 VLM 评测。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cedadbe8002533ca18a63566', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cedadbe8002533ca18a63566', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cedadbe8002533ca18a63566', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cedadbe8002533ca18a63566', 'attr-d70d5a7909ed5910fbc67667');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cedadbe8002533ca18a63566', 'attr-ba9f8fd050384b1ee4c949dc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cedadbe8002533ca18a63566', 'attr-66f62d1807d3821a3865f257');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-0e7b156b0033911331891590', 'Cosmos 3', 'product', '2026-05-15', 82, 'NVIDIA 面向物理 AI 的新一代全模态世界基础模型家族，包括 Super、Nano、Edge 等规模。它们基于统一的 Mixture-of-Transformers 架构，原生支持推理分析、世界模拟和动作生成，能处理文本、图像、视频、环境声音与动作，可作为机器人策略学习的 World Action Model 骨干并开放数据、训练工具供二次开发。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0e7b156b0033911331891590', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0e7b156b0033911331891590', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0e7b156b0033911331891590', 'attr-6a7995ccf20ebcec635fe97d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0e7b156b0033911331891590', 'attr-8d4321d936320802386311d2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0e7b156b0033911331891590', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0e7b156b0033911331891590', 'attr-7793ba1ad02f2d82e91cebd7');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-8b029a52a7bd54af07351559', 'Spatial-TTT', 'technology', '2026-03-12', 30, '清华大学、腾讯混元与南洋理工大学提出的流式视觉空间智能方法，把测试时训练（Test-Time Training）用于持续视频流。它不只扩大上下文窗口，而是让模型通过快速权重在线选择、组织和保留空间证据，在长视频与持续移动中更新空间记忆。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-8b029a52a7bd54af07351559', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-8b029a52a7bd54af07351559', 'attr-8d82be9d0a27351d6e3d7e9b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-8b029a52a7bd54af07351559', 'attr-c23a427a17fa18847246b75f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-8b029a52a7bd54af07351559', 'attr-ecc026cc4713bb24320e48fa');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-8b029a52a7bd54af07351559', 'attr-66f62d1807d3821a3865f257');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-8b029a52a7bd54af07351559', 'attr-9c8ae69b84f21a2e46df9edf');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-0b4c0b009a2cd63b9afb9cbb', 'World API', 'product', '2026-01-21', 60, 'World Labs 推出的可编程世界生成 API，把 Marble 的世界模型能力开放给应用。开发者可从文本、图像、全景图、多视角输入或视频生成可探索的三维环境，并在 Web 渲染、导出到下游工具或接入交互系统与仿真。它是“世界生成”从演示走向基础设施的代表信号。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0b4c0b009a2cd63b9afb9cbb', 'attr-7c2e8b541a870f0f297d4968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0b4c0b009a2cd63b9afb9cbb', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0b4c0b009a2cd63b9afb9cbb', 'attr-da2f0f03bc3a24f599ed78ad');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0b4c0b009a2cd63b9afb9cbb', 'attr-b55473c131c3f1d174d47145');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-0b4c0b009a2cd63b9afb9cbb', 'attr-14c2529eb4498c5d1ffd6915');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-37e860188a0a555a3d3516ed', '小搭', 'product', '2026-12-23', 94, '百度智能云在上海超级智能体大会发布的企业级主动服务助理。它用一个入口全局统筹多任务并行，依托图谱记忆与 7×24 小时在线感知，结合业务上下文主动识别变化、推进任务并围绕目标持续跟进；目前 PC 客户端开放内测申请。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-37e860188a0a555a3d3516ed', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-37e860188a0a555a3d3516ed', 'attr-a89151ba4b5ac0f22e96b71b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-37e860188a0a555a3d3516ed', 'attr-1774757a37ce2c78be566425');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-37e860188a0a555a3d3516ed', 'attr-6ac85812274c4e6a8833f401');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-37e860188a0a555a3d3516ed', 'attr-06c2de313d1dfeded2001e1e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-37e860188a0a555a3d3516ed', 'attr-7349230c41f6456d437b7066');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-c8c68d1705d7f57c3e8ace71', '主动服务助理', 'concept', '2026-12-23', 86, '随小搭出现的企业 Agent 新品类：不再等用户逐句下指令，而是持续在线感知业务变化，理解目标与上下文后主动发现问题、拆分任务、并行推进并跟进结果。它标志着企业 Agent 从被动问答或任务委托向“主动服务”演进。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c8c68d1705d7f57c3e8ace71', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c8c68d1705d7f57c3e8ace71', 'attr-a89151ba4b5ac0f22e96b71b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c8c68d1705d7f57c3e8ace71', 'attr-1774757a37ce2c78be566425');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c8c68d1705d7f57c3e8ace71', 'attr-6d65ed5c750019a199c61a33');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c8c68d1705d7f57c3e8ace71', 'attr-c247e9808f5e81b86fef7da1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-c8c68d1705d7f57c3e8ace71', 'attr-7349230c41f6456d437b7066');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-ba1352bc76fb0b695617b91c', '产业智能体', 'concept', '2026-12-23', 74, '百度沈抖在超级智能体大会强调的企业 Agent 形态：不仅具备通用智能，还必须与企业既有知识、数据、业务系统和工作流程深度结合，真正进入核心生产环节并端到端交付业务结果；否则即使员工普遍使用大模型，企业仍可能是智能时代的“局外人”。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba1352bc76fb0b695617b91c', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba1352bc76fb0b695617b91c', 'attr-a89151ba4b5ac0f22e96b71b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba1352bc76fb0b695617b91c', 'attr-ea7792a26f405e2ae9c6f49c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba1352bc76fb0b695617b91c', 'attr-da7f739f627198465eeab537');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba1352bc76fb0b695617b91c', 'attr-7349230c41f6456d437b7066');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-4100baef8b83758da07ead70', '企业智能体落地五级能力模型', 'concept', '2026-12-23', 80, '百度提出的企业应用 Agent 成熟度框架：L1 个人辅助、L2 任务委托、L3 流程闭环、L4 规模运营、L5 持续进化。L3 由人明确目标、Agent 串联多项工作交付完整流程，被视为关键分水岭；沈抖预计 2027 年至少一半企业将跨过这一阶段，且各阶段沉淀能力可继承复用。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4100baef8b83758da07ead70', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4100baef8b83758da07ead70', 'attr-a89151ba4b5ac0f22e96b71b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4100baef8b83758da07ead70', 'attr-67c7d621fdac99012ef262b0');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4100baef8b83758da07ead70', 'attr-da7f739f627198465eeab537');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4100baef8b83758da07ead70', 'attr-dcac14e02145b60097c01a22');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-367eea307ed837fa04b9b37e', '火山 Managed Agents', 'product', '2026-12-16', 88, '火山引擎在 FORCE 原动力大会发布的全托管 Agent 服务平台（火山 MA）。面向企业多团队、规模化的 Agent 部署，提供稳定运行环境、开箱即用工具与自部署能力；基于 OpenViking 提供跨会话长期记忆、多模态存储检索、内置搜索、统一运行看板和成本观测，并可接入企业自有观测系统。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-367eea307ed837fa04b9b37e', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-367eea307ed837fa04b9b37e', 'attr-43a340bb75b45f02ec7e6b45');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-367eea307ed837fa04b9b37e', 'attr-7c806a39f360af5d5fbb514f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-367eea307ed837fa04b9b37e', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-367eea307ed837fa04b9b37e', 'attr-58ee00072efbff7143506d28');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-367eea307ed837fa04b9b37e', 'attr-f3d01625353aab57c9064c11');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-23c328ee8187bec2db213c22', 'Agent-Native Cloud', 'technology', '2026-12-16', 76, '围绕 Agent 重新设计的云基础设施。火山引擎在 FORCE 2026 升级 Agent-Native Cloud 及 AI Trust 安全体系，让云、大数据、MaaS、安全等底座服务于 Agent 的理解、工具调用、协作与执行；百度智能云 12 月 23 日也升级了“智能体原生”全栈 AI 云。厂商正把竞争从模型能力延伸到 Agent 的运行与落地上限。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-23c328ee8187bec2db213c22', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-23c328ee8187bec2db213c22', 'attr-56681010b753e1abe52c449d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-23c328ee8187bec2db213c22', 'attr-9fec08e4574bcb96d535c961');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-23c328ee8187bec2db213c22', 'attr-7c806a39f360af5d5fbb514f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-23c328ee8187bec2db213c22', 'attr-43a340bb75b45f02ec7e6b45');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-23c328ee8187bec2db213c22', 'attr-a89151ba4b5ac0f22e96b71b');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-009c52330df8508cd988dc92', 'AgentArts', 'product', '2026-12-07', 86, '华为云的企业级智能体平台“智果 AgentArts”，在拉美 Spark 2026 作为 Agentic Cloud 产品组合的平台层亮相，采用商用版与开源版 openJiuwen 双轮驱动，覆盖 Agent 开发、运行托管、运营治理全链路。产品文档还显示其运行时和记忆库支持程序性记忆，可把成功任务流程沉淀为可复用执行指南。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-009c52330df8508cd988dc92', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-009c52330df8508cd988dc92', 'attr-0e4b2ba14f2fd7618e850924');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-009c52330df8508cd988dc92', 'attr-7c806a39f360af5d5fbb514f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-009c52330df8508cd988dc92', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-009c52330df8508cd988dc92', 'attr-74a91990e340be9dafd841be');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-009c52330df8508cd988dc92', 'attr-1ae64990e804a162b3728158');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-2ee32fcaaa060b4d7cef4260', 'Agentic Cloud', 'product', '2026-12-07', 70, '华为云面向 Agent 时代的云产品组合，由 Agentic Infra、Agentic MaaS 与企业级智能体平台 AgentArts 构成，并配套面向行业的“1+4+N”落地模式。其基础设施包括高吞吐智算集群、AgentSphere 安全运行环境，以及 AMS Agentic 记忆存储，目标是支撑企业 Agent 从试点走向生产规模。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-2ee32fcaaa060b4d7cef4260', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-2ee32fcaaa060b4d7cef4260', 'attr-0e4b2ba14f2fd7618e850924');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-2ee32fcaaa060b4d7cef4260', 'attr-56681010b753e1abe52c449d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-2ee32fcaaa060b4d7cef4260', 'attr-9fec08e4574bcb96d535c961');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-2ee32fcaaa060b4d7cef4260', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-2ee32fcaaa060b4d7cef4260', 'attr-7c806a39f360af5d5fbb514f');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-df408f93a96cd065fc578861', 'ChatGPTforce', 'product', '2026-12-03', 85, 'Salesforce 与 OpenAI 扩展合作推出的企业产品，把 Salesforce 的客户数据与业务工作流带进 ChatGPT。员工可用语音查看销售管道、准备客户会议、创建营销活动或在 Salesforce 中执行操作，也可在 ChatGPT 与 Slack 间委派工作，并继承 Salesforce 现有权限和审批；集成使用 Salesforce 新的 MCP Server。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-df408f93a96cd065fc578861', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-df408f93a96cd065fc578861', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-df408f93a96cd065fc578861', 'attr-3ccbd9105a45d8fcd4a0101c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-df408f93a96cd065fc578861', 'attr-9261ceef0b969e70ac20f151');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-df408f93a96cd065fc578861', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-df408f93a96cd065fc578861', 'attr-1774757a37ce2c78be566425');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'Microsoft Autopilot', 'product', '2026-11-17', 88, '微软在 Ignite 2026 推出的常驻自主 Agent，为每位用户配备自己的身份、记忆和工具，在组织租户内运行。它可在 Teams、Outlook、聊天、频道和文档中像同事一样被 @，无需等提示就检查频道、跟进邮件、执行定期任务或管理项目，并会在需要判断时找人确认；首批面向 Frontier 计划客户推出。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'attr-34d87f87a274e311130301ce');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'attr-1774757a37ce2c78be566425');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'attr-6c5e11d2e93c7349d232b9c8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'attr-9297e3ac6f242b8b178b9353');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-148c8834fa1119180bb2fd05', 'attr-c064fbca9d9de8dd9bb06249');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'Agent 365', 'product', '2026-11-17', 82, '微软面向 AI Agent 的统一企业控制平面，把企业已有的身份、安全、治理与管理系统延伸到 Agent。Ignite 2026 又加入 AI 成本管理与 FinOps 能力，可跟踪花费、设置预算上限；微软称当时已覆盖超过 5000 万个 Agent，是企业 Agent 规模超过试点后催生的治理基础设施。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'attr-9297e3ac6f242b8b178b9353');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'attr-5d2d3ceb7abe552344276d47');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'attr-0fd73d42ab93759fa1e58c40');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-57dab8a3860bf60f19dc8851', 'attr-58ee00072efbff7143506d28');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-aab1b107612eb5f444074d7e', 'OpenAI dot', 'product', '2026-09-29', 90, 'OpenAI 在 DevDay 2026 发布的常驻个人 Agent。dot 可持续承担长期职责：用户给目标和自主边界，它用自己的云电脑与浏览器调用已连接的 App，在两次对话之间继续推进并按约定汇报，需要判断时主动找人。12 月起向更多 Plus/Business 套餐及 Enterprise 默认启用；OpenAI 称截至 11 月底包括 dot 在内的 Agent 产品已占其企业输出 Token 的 76%。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-aab1b107612eb5f444074d7e', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-aab1b107612eb5f444074d7e', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-aab1b107612eb5f444074d7e', 'attr-34d87f87a274e311130301ce');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-aab1b107612eb5f444074d7e', 'attr-1774757a37ce2c78be566425');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-aab1b107612eb5f444074d7e', 'attr-d60c4449fc37b3accde53677');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-aab1b107612eb5f444074d7e', 'attr-c064fbca9d9de8dd9bb06249');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'KYA', 'concept', '2026-09-10', 84, 'Know Your Agent（了解你的智能体）。类比 KYC/KYB，当 Agent 开始代为调用工具、下单、支付和参与协作，需要核验“它是谁、代表谁、获得了什么授权、行为是否仍可信”。蚂蚁集团在 2026 Inclusion 外滩大会提出 KYA 并推出 APASS 信任基础设施，国际卡组织参与共同标准，高金与蚂蚁数科报告将其列为组织级商业基础设施。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'attr-9297e3ac6f242b8b178b9353');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'attr-5d2d3ceb7abe552344276d47');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'attr-df384ae97c77ad3001626aab');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'attr-5a28a1a99a417ba5e640273b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-1534d8691a23c33b142ebc88', 'attr-0b21aaddae93d0233f598f4d');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-72fad894e01e31a628b64fb5', 'AWU', 'concept', '2026-09-10', 72, '《2026 企业级智能体商业演进十大趋势洞察》提出的 Agent 计费新坐标：商业模式从传统席位订阅转向按 AWU 工作量计费，并进一步走向按业务结果定价。它反映 Agent 端到端交付任务后可被归因，厂商与客户更关注“帮忙赚了多少、省了多少”，而不仅是卖了多少账号。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-72fad894e01e31a628b64fb5', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-72fad894e01e31a628b64fb5', 'attr-77c06581eb8a1edc2bf83362');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-72fad894e01e31a628b64fb5', 'attr-1e2ea6d9b72e685b53e26f41');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-72fad894e01e31a628b64fb5', 'attr-9f82f7b375f4aa1bd7d50abe');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-72fad894e01e31a628b64fb5', 'attr-b8b142fa994e87946b972884');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-36d88e6006ad295efcc946c4', 'FDE', 'concept', '2026-07-02', 78, 'Forward Deployed Engineer / 前沿部署工程师，以及由此形成的 FDE 交付模式。工程师深入客户真实业务现场，与产品研发持续协作，把 Agent 能力嵌入专有系统、流程与权限，并将一线经验沉淀为可复用工程资产。2026 年 OpenAI、Anthropic、字节、阿里、腾讯等加大 FDE 团队建设；高金与蚂蚁报告将“FDE 模式纵深化”列为重要商业趋势。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-36d88e6006ad295efcc946c4', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-36d88e6006ad295efcc946c4', 'attr-36d88e6006ad295efcc946c4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-36d88e6006ad295efcc946c4', 'attr-b4af39d5b65a14849e885a9d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-36d88e6006ad295efcc946c4', 'attr-af3a1bb312bf8430055d0f51');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-36d88e6006ad295efcc946c4', 'attr-f83c5553308b06963bd036ff');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-4c74b23c49d77755567f993e', 'Claude Cowork Plugins', 'product', '2026-02-24', 72, 'Anthropic 面向企业团队升级的 Claude Cowork 插件体系。插件把技能、命令、连接器（MCP）打包，把 Claude 变成面向不同岗位和部门的专业 Agent；管理员可建设私有插件市场并精细控制插件、连接器和技能的分发。Claude 还可在 Excel 与 PowerPoint 之间编排端到端任务并传递上下文。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4c74b23c49d77755567f993e', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4c74b23c49d77755567f993e', 'attr-c70eca6b0f88f44d81a41311');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4c74b23c49d77755567f993e', 'attr-92cd10e6b8b068a931196d1d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4c74b23c49d77755567f993e', 'attr-7189cc442a4a74790666b611');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4c74b23c49d77755567f993e', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4c74b23c49d77755567f993e', 'attr-dfd76b3ecbefe4606d9cbfa7');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-7facb66b469cc926284ccaac', 'OpenAI Frontier', 'product', '2026-02-05', 80, 'OpenAI 面向企业构建、部署和管理 Agent 的平台。Frontier 为 Agent 提供共享业务上下文、入职引导、基于反馈的实践学习和清晰权限边界，兼容企业自建及第三方 Agent；首批客户包括 HP、Intuit、Oracle、State Farm、Thermo Fisher 和 Uber。ADNOC 与 OpenAI、G42 的 11 月合作进一步把它用于跨能源业务运营的 Agent 协调。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-7facb66b469cc926284ccaac', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-7facb66b469cc926284ccaac', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-7facb66b469cc926284ccaac', 'attr-74a91990e340be9dafd841be');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-7facb66b469cc926284ccaac', 'attr-ea7792a26f405e2ae9c6f49c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-7facb66b469cc926284ccaac', 'attr-9297e3ac6f242b8b178b9353');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-7facb66b469cc926284ccaac', 'attr-bf9422a2a04aad2180fad091');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', '图谱记忆(Graph Memory)', 'technology', '2026-12-23', 92, '百度企业级主动服务助理“小搭”用来支撑长期上下文与主动跟进的核心能力：把业务实体、关系、任务进展与工作上下文组织为可检索、可更新的图结构记忆，再结合 7×24 小时在线感知识别变化。它代表知识管理从静态文档库转向 Agent 可持续使用的结构化业务记忆。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', 'attr-6ac85812274c4e6a8833f401');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', 'attr-a89151ba4b5ac0f22e96b71b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-6630d9d5391cc7171ab5dbda', 'attr-1774757a37ce2c78be566425');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'veKnow', 'product', '2026-12-17', 92, '火山引擎正式上线的企业知识引擎。它可嫁接企业数据中台或作为业务系统、数仓、官网的知识底座，提供知识接入、管理、编译与服务；核心能力是“知识编译”和“企业上下文”。支持 OpenAPI、MCP、Skill、CLI 等约 10 种接入方式，并把观测、归因、治理、再编译、复测构成知识优化闭环。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'attr-43a340bb75b45f02ec7e6b45');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'attr-8d00a17842b0fa5d5751047a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'attr-7349230c41f6456d437b7066');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'attr-051461f4a5cda5d8a7640e46');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3c35a2ae8c8f56772b3058bd', 'attr-0071e48609dfd9e6a2f62b99');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-ba5b894d538208c1cbcd0413', '知识编译(Knowledge Compilation)', 'technology', '2026-12-17', 88, 'veKnow 的两大核心能力之一：在资料进入知识系统时通过清洗、整理、建模，把分散在多源系统中的信息转化为 Agent 可理解、检索、推理和复用的结构化知识，而不是等到查询时再切片拼接。编译产物依任务需要可以是 LLM Wiki、知识图谱、本体模型或数据语义；它把知识管理从“存文档/检索”推进到“为执行而编译”。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba5b894d538208c1cbcd0413', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba5b894d538208c1cbcd0413', 'attr-8d00a17842b0fa5d5751047a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba5b894d538208c1cbcd0413', 'attr-051461f4a5cda5d8a7640e46');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba5b894d538208c1cbcd0413', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba5b894d538208c1cbcd0413', 'attr-c205f711aa5d877300e2cdbc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-ba5b894d538208c1cbcd0413', 'attr-7349230c41f6456d437b7066');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-9cdfdf6cff2b2ddc56cc0e1a', '企业上下文(Enterprise Context)', 'concept', '2026-12-17', 84, 'veKnow 的第二项核心能力，也是 2026 年末知识管理最热的关键词之一：在授权条件下贯通个人、团队、企业三层知识，把会议纪要、群聊、邮件往来等协作信息转化为 Agent 可用的判断依据。它强调企业里真正影响决策的上下文往往散落在“只言片语”中，单靠文档 RAG 无法还原任务全貌。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9cdfdf6cff2b2ddc56cc0e1a', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9cdfdf6cff2b2ddc56cc0e1a', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9cdfdf6cff2b2ddc56cc0e1a', 'attr-7349230c41f6456d437b7066');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9cdfdf6cff2b2ddc56cc0e1a', 'attr-a2f7c635002aa981cab26c77');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9cdfdf6cff2b2ddc56cc0e1a', 'attr-43a340bb75b45f02ec7e6b45');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'Graphiti 1.0', 'product', '2026-12-17', 82, 'Zep 团队开源、用于构建 Agent 企业上下文层的时序知识图谱框架。1.0 提供稳定可预测的公共 API、并发摄入、无需独立图服务器的嵌入式运行方式，以及实体和关系类型的层级继承。它把事实看作在有效时间窗内成立的边，新信息触发旧事实失效而非抹除，适合追踪企业知识随时间的演化。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'attr-19278a5fa603eea3986ddfae');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'attr-3c889a0825a4604212c578a7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-78b2a40d01773fc5253d7930', 'attr-8c70b25cbbbe8e7935bbc705');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-f3d01625353aab57c9064c11', 'OpenViking', 'product', '2026-12-16', 84, '面向 AI Agent 的开源上下文数据库，把资料 Resource、记忆 Memory、技能 Skill、规则与实时 Live Context 统一组织到 viking:// 虚拟文件系统，通过路径前缀、标签过滤与 L0/L1/L2 分层加载按需供给上下文，并支持多租户隔离。火山引擎 FORCE 2026 发布的托管 Agent 平台也基于 OpenViking 提供跨会话长期记忆与多模态存储检索。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-f3d01625353aab57c9064c11', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-f3d01625353aab57c9064c11', 'attr-037b8e978dcac47954e11d28');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-f3d01625353aab57c9064c11', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-f3d01625353aab57c9064c11', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-f3d01625353aab57c9064c11', 'attr-7189cc442a4a74790666b611');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-f3d01625353aab57c9064c11', 'attr-43a340bb75b45f02ec7e6b45');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-f3d01625353aab57c9064c11', 'attr-10182ab855ff772753c05b2f');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'Interoperable Context', 'concept', '2026-12-07', 86, '可互操作上下文。OpenAI、NVIDIA、Microsoft、Notion 共同发起的行业倡议，目标是在更换模型或 Agent 后仍能带走并共享上下文资产：多个 Agent 共用知识库，从同一来源复用插件、技能和指令，一个 Agent 产生的文档成为另一个的输入。它建立在 MCP、AGENTS.md、Agent Skills、Agent Plugins 等标准之上；个人对话历史、记忆和个性化仍可保留私有。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'attr-7b84a5a2f48de6c6234dca6c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'attr-7189cc442a4a74790666b611');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'attr-ea7792a26f405e2ae9c6f49c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-3fbffe5e7bdd3fa8a0dddb44', 'attr-31f61ed3e6e210c5f3f72934');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'AWS Context', 'product', '2026-12-01', 82, 'AWS 在 re:Invent 2026 宣布正式可用的企业上下文服务。它直接连接业务知识和数据所在位置，包括 S3、Glue Data Catalog、Redshift、Aurora、DynamoDB、SharePoint、Google Drive、Confluence、Salesforce 等，自动构建映射业务术语、指标计算方式和适用规则的上下文图谱。任何 Agent 可通过 MCP 工具检索并直接查询数据，继承 IAM 权限，答案可追溯到来源；专家修正可写回全公司共享图谱。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'attr-7d1507284a5757cac6b62708');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'attr-baafa62f95b273ff2889b4cc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-44b7b74f361fc39be6c34493', 'attr-96d815328a42cb4ef89d5e0b');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-de5229a892152ad7eaf5af27', '上下文图谱(Context Graph)', 'technology', '2026-12-01', 80, '区别于传统静态知识图谱，上下文图谱映射的是“业务如何运作”：术语含义、指标口径、计算关系、政策规则以及数据源之间的联系，并随专家修正和 Agent 日常使用持续更新。AWS Context 通过它让 Agent 获取共享业务知识并追溯答案；Microsoft IQ、veKnow、Graphiti 等也在用图谱承载企业上下文，是 Agent 时代知识管理的新基础设施层。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-de5229a892152ad7eaf5af27', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-de5229a892152ad7eaf5af27', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-de5229a892152ad7eaf5af27', 'attr-baafa62f95b273ff2889b4cc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-de5229a892152ad7eaf5af27', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-de5229a892152ad7eaf5af27', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-de5229a892152ad7eaf5af27', 'attr-a2f7c635002aa981cab26c77');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-a7d4645703636007d39da659', 'AI Context Platforms', 'technology', '2026-11-23', 78, 'AI 上下文平台。Gartner 将其列为 2027 年十大战略技术趋势之一，并把这类软件定义为让数据与 AI 工程团队构建、治理语义化知识并按需交付给 Agent 的平台。知识资产包括分类法、本体、知识图谱、业务规则与约束，覆盖结构化与非结构化数据，最终输出有依据、可引用的上下文，以缓解 Agent 幻觉、权限过高、合规风险和 Token 成本。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-a7d4645703636007d39da659', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-a7d4645703636007d39da659', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-a7d4645703636007d39da659', 'attr-ea737ab06e8b7d8310c37ad6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-a7d4645703636007d39da659', 'attr-0616a267820d2c788f95dd9d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-a7d4645703636007d39da659', 'attr-c205f711aa5d877300e2cdbc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-a7d4645703636007d39da659', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-a7d4645703636007d39da659', 'attr-bf9422a2a04aad2180fad091');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-4128e14ed4901f10d7820d3e', 'Microsoft IQ', 'product', '2026-11-17', 76, '微软在 Ignite 2026 发布/全面可用的企业上下文管理平台，帮助组织把自己的知识变成每个 Agent 都能复用的组织智能。它整合 Work IQ（文档、对话、协作、历史决策）、Fabric IQ（业务数据）、Foundry IQ、Web IQ，并连接 350 多个第三方连接器；企业可通过新业务插件复用上下文和专业知识。它 6 月 Build 曾作为智能层亮相，11 月升级为完整平台，是知识管理从文档库走向 Agent 上下文层的重要产品信号。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4128e14ed4901f10d7820d3e', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4128e14ed4901f10d7820d3e', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4128e14ed4901f10d7820d3e', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4128e14ed4901f10d7820d3e', 'attr-7349230c41f6456d437b7066');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4128e14ed4901f10d7820d3e', 'attr-9064fade0bec0331a2b937fa');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-4128e14ed4901f10d7820d3e', 'attr-7189cc442a4a74790666b611');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-994ec2ac3ea45db8a90088c2', 'Muscle Memory for Agents', 'concept', '2026-08-10', 28, 'Google Cloud FDE 团队提出的 Agent 记忆研究观点：不要把经验只存成文本、嵌入或规则，再让通用编排器每次推理时检索；对于反复出现的个性化意图，应将其“编译”为专用 Agent 或专门能力，形成类似肌肉记忆的持久化。论文把它与“检索式记忆”区分，主张编译更适合减少用户反复纠正格式、深度和范围的多轮成本。属于早期研究概念。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-994ec2ac3ea45db8a90088c2', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-994ec2ac3ea45db8a90088c2', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-994ec2ac3ea45db8a90088c2', 'attr-7189cc442a4a74790666b611');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-994ec2ac3ea45db8a90088c2', 'attr-fc0e1b7a7a0857c97097684a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-994ec2ac3ea45db8a90088c2', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-994ec2ac3ea45db8a90088c2', 'attr-66f62d1807d3821a3865f257');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'Agent Plugins 1.0', 'technology', '2026-08-06', 72, '开放、厂商中立的 Agent 扩展打包标准，由 AWS、Microsoft、OpenAI、Cursor、Vercel 等发布 1.0，Google 同日加入核心维护。它把 Agent Skills 和 MCP Server 封装成一个可安装、跨客户端的插件，让同一套工作方法、技能和工具连接不再为每个 Agent 重复编写；已被用于 VS Code、GitHub Copilot、Cursor、ChatGPT 等，也是 12 月 Interoperable Context 倡议中的可携带上下文资产之一。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'attr-88b7bf72e17c6a7aa9cf2a7d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'attr-7189cc442a4a74790666b611');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'attr-10182ab855ff772753c05b2f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'attr-7b84a5a2f48de6c6234dca6c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-cd4eff486376c210e4b55e76', 'attr-fe6d3468cf5c74d8ec2a95b4');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-74fdf80af7e341e915cfeb26', 'Knowledge Engineering', 'concept', '2026-06-23', 40, '知识工程在 Agent 时代的新含义。Gartner 提出组织不能只“买可靠的 AI”，而必须把专有组织知识编码进语义架构与上下文层，才能让自主 Agent 获得可靠上下文并形成持续优势。它上承本体、分类、知识图谱等传统知识管理，下接 AI Context Platform 与可治理的 Agent 上下文供给。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-74fdf80af7e341e915cfeb26', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-74fdf80af7e341e915cfeb26', 'attr-74fdf80af7e341e915cfeb26');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-74fdf80af7e341e915cfeb26', 'attr-c205f711aa5d877300e2cdbc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-74fdf80af7e341e915cfeb26', 'attr-7349230c41f6456d437b7066');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-74fdf80af7e341e915cfeb26', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-74fdf80af7e341e915cfeb26', 'attr-0616a267820d2c788f95dd9d');

INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, importance, summary, created_at, updated_at) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'Open Knowledge Format', 'technology', '2026-06-12', 70, 'Google Cloud 推出的开放知识格式 OKF，把 LLM Wiki 模式形式化为可移植、可互操作的规范：用带 YAML frontmatter 的 Markdown 文件目录表示元数据、上下文与经整理的知识，既适合人读也适合 Agent 消费。v0.2 在 7 月增加信任信号，可声明来源、生成/验证状态、新鲜度 stale_after、生命周期与证明；之后又接入 Knowledge Catalog 做组织级共享治理。', '2026-12-26T13:00:00.000Z', '2026-12-26T13:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'attr-94c50f8ed4ee2f5eb1e5178a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'attr-9d44ccd8d4358c7c756d42f3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'attr-051461f4a5cda5d8a7640e46');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'attr-bc18f7068971a44e264848ec');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'attr-96d815328a42cb4ef89d5e0b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'attr-7b84a5a2f48de6c6234dca6c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-r-9d44ccd8d4358c7c756d42f3', 'attr-bbdefa2950f49882f295b128');
