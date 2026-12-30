-- AI Radar · Theme Atlas keyword expansion, wave 1 (additive; never rewrites existing rows).
-- Editorial dataset: docs/research/theme-keyword-expansion-2026-12-29.json (135 keywords, 281 themed memberships).
-- Research families were selected from survey/secondary maps and traced to primary papers or official product announcements.
-- appeared_on is a first-public arXiv submission for research work, or an official launch/release signal for products; it is not a claim of invention.
-- arXiv identifiers are kept in the editorial JSON source_url field. Deterministic IDs make this migration idempotent.

-- Normalized free-form attributes (shared with the existing folksonomy where keys match).
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4895a0766c523c8bb0af73d2', '3D Reconstruction', '3d reconstruction', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a46c8b6310b2deb6ef5b3f63', '3D Vision', '3d vision', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d16a6dcc5de7a8b85220cc79', 'Adversarial Testing', 'adversarial testing', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-013290529c38a740535cfe25', 'Adversarial Training', 'adversarial training', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8c70b25cbbbe8e7935bbc705', 'Agents', 'agents', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1ea8fc9e7177e52b9cfa17da', 'AI Feedback', 'ai feedback', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-047364b9be67f665eca384b8', 'Alibaba', 'alibaba', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-47ccb97a79f5a2bff2713968', 'Alignment', 'alignment', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a878473cb25a33878ac95105', 'ANN Index', 'ann index', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c70eca6b0f88f44d81a41311', 'Anthropic', 'anthropic', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-14c2529eb4498c5d1ffd6915', 'API', 'api', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4ca303a3bf7ddf7be8652031', 'Architecture', 'architecture', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e0787d272a439bb74b762d96', 'Attention', 'attention', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-249dc0c7b9a6d88d78d410bc', 'Attention-Free', 'attention-free', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d6aa109bbfce5e49153bd4c8', 'Audio Generation', 'audio generation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ae387fbb19886f5517665faf', 'Autocomplete', 'autocomplete', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6c5e11d2e93c7349d232b9c8', 'Autonomous', 'autonomous', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-44b2d496abd1754e82b37cf4', 'Autoregressive', 'autoregressive', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0e89820860c342f2c7ec694d', 'Benchmark', 'benchmark', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c8c4234c7926fb99f4d16f65', 'BigCode', 'bigcode', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e8dce61dc1fac63eb6b7fd91', 'Bilingual', 'bilingual', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-cedb1bac7efcd7db47e9f2f2', 'C++', 'c++', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-50c0152c2952082aeaf42788', 'China', 'china', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-33d4a64ef7f21f7854d378b5', 'Cloud IDE', 'cloud ide', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a0ba2c2884ad77fe237dcd8a', 'Code Execution', 'code execution', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5cacfe0b269002f46672f388', 'Code Generation', 'code generation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9623c1ece5cf9eac8c087030', 'Coding', 'coding', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-31a85e22a24a7a4fba06c2c6', 'Coding Agent', 'coding agent', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0d5a011050205b392ce21075', 'Collaboration', 'collaboration', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-80563e9a111679ffbf32460a', 'Competitive Programming', 'competitive programming', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-29a3e14798aa2363dc0ca5d6', 'Compliance', 'compliance', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-19c7d15eeb55bd8a252e126d', 'Computer Use', 'computer use', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c1c77e5bab22d16abcc043d7', 'Computer Vision', 'computer vision', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-91fde87849935f197ba32945', 'Conditioning', 'conditioning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9447f229cf98e9344226389a', 'Continuous Normalizing Flows', 'continuous normalizing flows', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1102408acd2303a08bac6597', 'Contrastive Learning', 'contrastive learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1a5cf7c8c6c1b980dcfbb120', 'Controllability', 'controllability', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9ca01c94479c9d3c27c6438e', 'Convolution', 'convolution', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-714284abfa95a1447d7c3455', 'Datasets', 'datasets', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b73f72d02dd75838f237b1a2', 'Decoding', 'decoding', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-505bd12938815abc8b94478e', 'Deep Learning', 'deep learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6f7ac1823da81d2e52d1a154', 'DeepSeek', 'deepseek', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-050a3f4c5bc39feeb103f3fa', 'DeepSpeed', 'deepspeed', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4c3245ba84dd251c95993fb2', 'Depth Estimation', 'depth estimation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-151014a3ae7fe440df23dcf4', 'Diffusion', 'diffusion', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-77dc661354c6302de54d0de7', 'Diffusion Policy', 'diffusion policy', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d85fda20a6d8d37d1c1490fc', 'Distributed Systems', 'distributed systems', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-aaa8672ccf74c45c52623f3d', 'Distributed Training', 'distributed training', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-57294c74b15b599cef4b7a55', 'Document AI', 'document ai', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-caf9f906b16a91cb0160c50a', 'Documentation', 'documentation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-570dd38dc5baf3112a7c83a4', 'Ecosystem', 'ecosystem', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-398d6ce7b104a36002c68e7a', 'Efficient AI', 'efficient ai', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-302049d75567a9b3a1f9a359', 'Embeddings', 'embeddings', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ca946d05cc8d1985bcb5cb58', 'Embodied AI', 'embodied ai', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1bdfa399a64dcf61e3c97ef2', 'End-to-End', 'end-to-end', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b11f203e8e6ce90d0ab5a01a', 'Europe', 'europe', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-efe77b201dc216c0edf435a2', 'Evaluation', 'evaluation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-dc52cb279253e294307f1f35', 'Explicit Representation', 'explicit representation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b8a454b07bca3dbd998c31f9', 'Factuality', 'factuality', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-db87218d2ecdd3e66cabfe46', 'Few-shot', 'few-shot', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-788931f231e441a4797601ae', 'Few-shot Learning', 'few-shot learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-242a7e0404079f5f47b55ad8', 'Fine-tuning', 'fine-tuning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-13c72e50662ba0c12aaab76a', 'Flow Matching', 'flow matching', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-38ef0a25bc001bb4f51545d8', 'Foundation Models', 'foundation models', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-06a61df042ad775e8bdd2766', 'Framework', 'framework', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4878e7111b5133b3c1935e0b', 'Function Calling', 'function calling', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d2b7134bfe01b4d124e1b8af', 'Gaussian Splatting', 'gaussian splatting', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a56ed6c897131819544a54d8', 'Generalist Policy', 'generalist policy', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f3c4df28d5e36ac768a698aa', 'Generative Media', 'generative media', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-942d6441cd23a218ff740e23', 'Generative Models', 'generative models', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c0b0109d9439de57fe3cf03a', 'GitHub', 'github', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bbdefa2950f49882f295b128', 'Google', 'google', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2b6e51bec93e86c1950d5efb', 'Google DeepMind', 'google deepmind', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bf9422a2a04aad2180fad091', 'Governance', 'governance', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e3c5ba51dba85ab0c990db5e', 'GPU', 'gpu', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-eef93e1d14482804277fca01', 'Graph', 'graph', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5dc897f81321d2bafc2dc70f', 'Guardrails', 'guardrails', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f8aac527f9c928fcec7b1d67', 'Guidance', 'guidance', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-16a5bab30e1d3d854d67ebec', 'Human Feedback', 'human feedback', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7deb7a951ec3b81573a7bf1e', 'IDE', 'ide', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-612bd3010bd5f5cc8f742771', 'Image Generation', 'image generation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a658eb111fbcad06e4ffe0d0', 'Image-to-Video', 'image-to-video', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-855cd2f8c5923e6b88180ca9', 'Imitation Learning', 'imitation learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3c9a7e663d583d956d6d59c6', 'Implicit Representation', 'implicit representation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-925733dafd743699fa174093', 'Inference', 'inference', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a01d874d87fa0ce5f74cdf51', 'Information Retrieval', 'information retrieval', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4645a57cfdecead2e8c9c69b', 'Instance Segmentation', 'instance segmentation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ac5a22ba5334bd466586de26', 'Instruction Tuning', 'instruction tuning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b4339a8ca3ef06c7be26ee2f', 'Invertible Networks', 'invertible networks', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c1a66fa966f28684d998b095', 'Iterative Refinement', 'iterative refinement', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-bd168d2f02fe220eb62f5bf0', 'Jailbreak', 'jailbreak', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e0f895872d65b2528feec973', 'Knowledge', 'knowledge', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0071e48609dfd9e6a2f62b99', 'Knowledge Graph', 'knowledge graph', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-26e1d998f3c3d40adf911c67', 'KV Cache', 'kv cache', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-442e56863b7e9cf893fd1d13', 'Language Models', 'language models', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ae8f9598baab07df3f20ecda', 'Latent Space', 'latent space', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a8c093a0dc4b468ccf84d99a', 'Lexical Search', 'lexical search', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e7aaf7e3f6bfe2329569d9d1', 'Lifelong Learning', 'lifelong learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a22824d50c5fabcf277cf467', 'Local LLM', 'local llm', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b416151cf691c49e9a1addad', 'Long Context', 'long context', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d339f720de1fd92a672df9ef', 'LoRA', 'lora', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c064fbca9d9de8dd9bb06249', 'Memory', 'memory', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f6bb6a6d43b07f4783380c3c', 'Memory Management', 'memory management', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1f8018343c8f002752d1e1c9', 'Memory Optimization', 'memory optimization', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ea3bd73e2b506e00527232b3', 'Meta', 'meta', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-37f7f4feccd6d55d52feea8d', 'Meta-Reasoning', 'meta-reasoning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-177a7ea3611fe6b138557dea', 'Metrics', 'metrics', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9fbf261b62c1d7c00db73afb', 'Microsoft', 'microsoft', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2a6cfb24f8a9ce2cd77d723a', 'Mixture-of-Experts', 'mixture-of-experts', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-130e88344ed6d9687d04f6e1', 'Model-Based RL', 'model-based rl', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-62ab802896aed6ae354bde50', 'Multi-Agent', 'multi-agent', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-058fb8a628032ab3597f08d0', 'Multi-Environment', 'multi-environment', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9caff5d2d21a7379826f5ad8', 'Multimodal', 'multimodal', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d70d5a7909ed5910fbc67667', 'Navigation', 'navigation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5a450e54f50243d40aa9b1c9', 'NeRF', 'nerf', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-893fd240da26fa019eebb60c', 'Neural Codec', 'neural codec', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4cfd903ef67a438574939d8d', 'Neural Rendering', 'neural rendering', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-74239c3b8bf59768ebd302d0', 'Novel View Synthesis', 'novel view synthesis', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8d4321d936320802386311d2', 'NVIDIA', 'nvidia', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-abb9f93b441c85c56b8c7c28', 'Object Detection', 'object detection', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1541eb3e8db587c701aef2b1', 'OCR', 'ocr', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-e94ac6b13441328325b9094d', 'Open Domain QA', 'open domain qa', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-1ae64990e804a162b3728158', 'Open Source', 'open source', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-17c27200a8205ccd632c1580', 'Open Weights', 'open weights', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3819191b277105b345d62f7f', 'Open-Vocabulary', 'open-vocabulary', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7d3194f79e645c42e4396dda', 'OpenAI', 'openai', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-88bae852b1b5b5f853d059da', 'PagedAttention', 'pagedattention', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-01f5d9c601df0704ce7dc238', 'Parameter-Efficient', 'parameter-efficient', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-fc0e1b7a7a0857c97097684a', 'Personalization', 'personalization', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c89279436dafec3f9317104a', 'Physics Simulation', 'physics simulation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-423614833cbdcee4c5d05f43', 'Planning', 'planning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-92cd10e6b8b068a931196d1d', 'Plugins', 'plugins', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-67f42c4b87ce70079a884c7e', 'Point Cloud', 'point cloud', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-649a0daa4f87cacb73904062', 'Policy Optimization', 'policy optimization', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3e4cb2afe483416d0d57ad50', 'Position Encoding', 'position encoding', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-df7e647d968a13a94551d2fd', 'Post-training', 'post-training', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9348ffd0fe4243645bf4e23a', 'Preference Optimization', 'preference optimization', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2cdfb6c2d97e750050af7ef5', 'Prefix Cache', 'prefix cache', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-71895574e71d8d83f5f3be3b', 'Pretraining', 'pretraining', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3955f8fd92cda2c17a22e4cc', 'Probability', 'probability', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6caf74c29b5fdb8585018845', 'Program Synthesis', 'program synthesis', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0693ba199b2e89d5ffdec38e', 'Prompting', 'prompting', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-00337646bb399b2abd588064', 'Quantization', 'quantization', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a3e690053061793bb12ad4c3', 'RAG', 'rag', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ee6fb3167b02cd70a7d02c4c', 'Ranking', 'ranking', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6091cb58f7fefea5dafc7190', 'Realtime', 'realtime', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0c4d01e81bb3d1fd0dc4a0b4', 'Reasoning', 'reasoning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0d3bf7bd70cc3d1d8f2abdbb', 'Red Teaming', 'red teaming', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6e2a7ab93f23096e8d81f10e', 'Reference-Free', 'reference-free', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-383b6630e8241d34d54bfd68', 'Regulation', 'regulation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-2a8bdad2e969732694f97724', 'Reinforcement Learning', 'reinforcement learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-819bb986f4199f141bc48a85', 'Reliability', 'reliability', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-53b69ef92c836777382b9551', 'Replit', 'replit', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-23f4c648f233a6cb484f6841', 'Representation Learning', 'representation learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-6e51d6a3d90b6a3243d38e6d', 'Retrieval', 'retrieval', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-57c4faefc80512bb15d84044', 'Reward Models', 'reward models', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-47ac95fd8f8738cd3c763ae4', 'Risk Management', 'risk management', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7978a90d275be40e1a02f487', 'RNN', 'rnn', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-7793ba1ad02f2d82e91cebd7', 'Robotics', 'robotics', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-048f6248e0a8ec110ae9d1fc', 'Robustness', 'robustness', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-217a7b5623895f13bacab24d', 'Role-Playing', 'role-playing', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-856e8bd358ece398c72f1003', 'Safety', 'safety', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3ccbd9105a45d8fcd4a0101c', 'Salesforce', 'salesforce', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-b7ad567477c83756aab9a542', 'Sandbox', 'sandbox', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0d3148bf2e74898ef9f9d332', 'Scalable Oversight', 'scalable oversight', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a4ad4cef28c00f4f58940c8b', 'Scaling Laws', 'scaling laws', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-a919b4a6cdd925a97e969ae3', 'Scheduling', 'scheduling', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-fba586be3b6f140b30389654', 'Segmentation', 'segmentation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3ad6840813783f682b7ff1f8', 'Self-Attention', 'self-attention', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3b514fe586a6a4d28544aa31', 'Self-Reflection', 'self-reflection', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3c0f78c9af1ebe231e730a88', 'Self-supervised Learning', 'self-supervised learning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-69763c8d141cc0e9869f2ced', 'Self-Verification', 'self-verification', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4dc69fae4535aa426358a0dd', 'Serving', 'serving', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-32e4bc02a7ccf34d72692db7', 'Simulation', 'simulation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-21845b96f48f048ca13eedd0', 'Skill Library', 'skill library', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0c7d337a1546a9a8f5554578', 'Software Engineering', 'software engineering', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-34640245da31603675fb728d', 'SOP', 'sop', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d7af78c1f4c4a2defc543020', 'Sparse', 'sparse', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d74bfbb10ddeedd856eadeef', 'Speech Recognition', 'speech recognition', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-18c56895791da5d1742534ff', 'Speech Translation', 'speech translation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-336ab1deb42d6284648d32be', 'Stability AI', 'stability ai', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-0b21aaddae93d0233f598f4d', 'Standards', 'standards', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-de19c97d557a0e8a8cb2eb07', 'Stanford', 'stanford', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-fa4d6986d2cd9a45f2f4b097', 'State Space Models', 'state space models', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-976f65320fdbb2f608616ce3', 'Structured Output', 'structured output', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ae70e94ab5b3e9f1b0ee6f1a', 'Task Decomposition', 'task decomposition', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-ccee9f2677d0412c839a5598', 'Task Planning', 'task planning', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-9c8ae69b84f21a2e46df9edf', 'Tencent', 'tencent', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-51d7cfe10f859fa4fb64a11b', 'Tensor Parallelism', 'tensor parallelism', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8cc6005d021949366140e321', 'Test-time Compute', 'test-time compute', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-97b787fb34cca567659d629b', 'Text-to-3D', 'text-to-3d', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c5fe79918dd54080e68e4ace', 'Text-to-Image', 'text-to-image', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-d9d9b5ed516e738f836c0137', 'Text-to-Speech', 'text-to-speech', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c6a75ea8ff57dd1ae87cf3fe', 'Text-to-Video', 'text-to-video', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f04b4375ca0f35d4dd258346', 'Tool Use', 'tool use', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c2fb788c7deedbeaa296e424', 'Training', 'training', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-361b904b27614818f00b146a', 'Transformer', 'transformer', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-f45b59736bd986bf72c5aab6', 'Transparency', 'transparency', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-85ba6b99db8085293fa2893d', 'Truthfulness', 'truthfulness', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-5fc90ab335783816990ffd96', 'USA', 'usa', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-c0e59d8237ab5032696650b2', 'Variational Inference', 'variational inference', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-80d57bbc1a3ff7f04fe65df3', 'Vector Quantization', 'vector quantization', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-31c2adc8a51004bba0e40c8c', 'Vector Search', 'vector search', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4183b7793fd28ba47ea9e79e', 'Verification', 'verification', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-8b463db10e08c90d6ba31345', 'Video Generation', 'video generation', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-3ca2e519a49d875df45732e8', 'Vision-Language', 'vision-language', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-63ca0bcf6ce14f4735a2c3e7', 'Vision-Language-Action', 'vision-language-action', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-4b5e57f6eb2f42b9039b3d1e', 'Web', 'web', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-501541f4a9e2c6b4f2891007', 'World Models', 'world models', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_attributes (id, name, name_key, created_at) VALUES ('attr-641850fe3318444bfe65f1cf', 'Zero-shot', 'zero-shot', '2026-12-29T15:00:00.000Z');

-- Keywords, their attributes and editorial multi-label theme memberships.

-- 001 · GAN生成对抗网络 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-0385c06961128eddab81b55b', 'GAN生成对抗网络', 'technology', '2014-06-10', '由生成器与判别器进行极小极大博弈的生成模型：生成器伪造样本，判别器辨别真伪，二者在对抗中共同提升。GAN 让高保真图像合成进入深度学习时代，也留下模式崩塌与训练不稳定等经典难题。', 86, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0385c06961128eddab81b55b', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0385c06961128eddab81b55b', 'attr-013290529c38a740535cfe25');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0385c06961128eddab81b55b', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-0385c06961128eddab81b55b', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-0385c06961128eddab81b55b', 'generation');

-- 002 · VAE变分自编码器 · themes: generation, vision, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-9a40eb9fabdd882c500abdb4', 'VAE变分自编码器', 'technology', '2013-12-20', '用编码器把数据映射为潜变量分布、再由解码器重建的概率生成模型。它把变分推断与神经网络结合，为表示学习、图像生成以及视频 VAE 的潜在空间设计奠定基础。', 80, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9a40eb9fabdd882c500abdb4', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9a40eb9fabdd882c500abdb4', 'attr-ae8f9598baab07df3f20ecda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9a40eb9fabdd882c500abdb4', 'attr-c0e59d8237ab5032696650b2');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9a40eb9fabdd882c500abdb4', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9a40eb9fabdd882c500abdb4', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9a40eb9fabdd882c500abdb4', 'foundation');

-- 003 · VQ-VAE向量量化变分自编码器 · themes: generation, vision, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'VQ-VAE向量量化变分自编码器', 'technology', '2017-11-02', '用离散码本对潜变量做向量量化，并通过直通估计训练的自编码器。离散潜表示缓解了后验坍塌，成为高质量图像生成、神经音频编解码与自回归视觉生成的重要基础。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'attr-80d57bbc1a3ff7f04fe65df3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'attr-ae8f9598baab07df3f20ecda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'attr-893fd240da26fa019eebb60c');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-6ad305946a002f34e8c2fa32', 'foundation');

-- 004 · VQGAN向量量化生成对抗网络 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-c98d1403273053f7d3292d15', 'VQGAN向量量化生成对抗网络', 'technology', '2020-12-17', '把 VQ-VAE 的离散视觉 token 与 GAN 的感知对抗损失结合，再用自回归 Transformer 建模 token 分布。它证明了离散 token 可以生成高分辨率图像，启发了后续多模态统一 token 路线。', 71, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c98d1403273053f7d3292d15', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c98d1403273053f7d3292d15', 'attr-80d57bbc1a3ff7f04fe65df3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c98d1403273053f7d3292d15', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c98d1403273053f7d3292d15', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-c98d1403273053f7d3292d15', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-c98d1403273053f7d3292d15', 'generation');

-- 005 · Diffusion Models扩散模型 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-956a5b7726ce9985a9bbe5fb', 'Diffusion Models扩散模型', 'technology', '2015-03-12', '通过逐步加噪将数据分布变为简单噪声，再学习反向去噪的一类概率生成模型。它从非平衡热力学思想出发，已成为图像、视频、音频与三维内容生成的主流范式。', 90, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-956a5b7726ce9985a9bbe5fb', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-956a5b7726ce9985a9bbe5fb', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-956a5b7726ce9985a9bbe5fb', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-956a5b7726ce9985a9bbe5fb', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-956a5b7726ce9985a9bbe5fb', 'generation');

-- 006 · DDPM去噪扩散概率模型 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-3d7c4c3ccf467c05da023cf1', 'DDPM去噪扩散概率模型', 'technology', '2020-06-19', 'Denoising Diffusion Probabilistic Models 将扩散训练简化为预测噪声的变分目标，以固定马尔可夫前向过程实现高质量图像合成。它重新点燃扩散模型研究，是 Stable Diffusion 等系统的重要前身。', 82, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3d7c4c3ccf467c05da023cf1', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3d7c4c3ccf467c05da023cf1', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3d7c4c3ccf467c05da023cf1', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3d7c4c3ccf467c05da023cf1', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3d7c4c3ccf467c05da023cf1', 'generation');

-- 007 · Normalizing Flows归一化流 · themes: generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f02638efdfde7c6356c6eb73', 'Normalizing Flows归一化流', 'technology', '2015-05-21', '用一系列可逆且易于计算雅可比行列式的变换，把简单基分布映射为复杂数据分布的生成模型。它能精确计算似然并做可逆编码，常用于密度估计、变分推断与生成建模。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f02638efdfde7c6356c6eb73', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f02638efdfde7c6356c6eb73', 'attr-3955f8fd92cda2c17a22e4cc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f02638efdfde7c6356c6eb73', 'attr-b4339a8ca3ef06c7be26ee2f');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f02638efdfde7c6356c6eb73', 'generation');

-- 008 · Flow Matching流匹配 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-7b902346301168f9172043f9', 'Flow Matching流匹配', 'technology', '2022-10-06', '把生成过程建模为从噪声到数据的连续概率流，并直接回归与指定向量场匹配的目标。相比扩散训练更直接、路径更直，已成为图像和视频生成的重要新范式。', 76, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7b902346301168f9172043f9', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7b902346301168f9172043f9', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7b902346301168f9172043f9', 'attr-9447f229cf98e9344226389a');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-7b902346301168f9172043f9', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-7b902346301168f9172043f9', 'generation');

-- 009 · Rectified Flow修正流 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-ca1c1b41fb2ea7adb626dcb0', 'Rectified Flow修正流', 'technology', '2022-09-07', '通过学习连接噪声与数据分布的直线化常微分方程路径，使生成采样可以用更少步数完成。它把最优传输思想与流生成结合，是 SD3、FLUX 等现代图像生成模型的关键技术基础。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ca1c1b41fb2ea7adb626dcb0', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ca1c1b41fb2ea7adb626dcb0', 'attr-13c72e50662ba0c12aaab76a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ca1c1b41fb2ea7adb626dcb0', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ca1c1b41fb2ea7adb626dcb0', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ca1c1b41fb2ea7adb626dcb0', 'generation');

-- 010 · Classifier-Free Guidance无分类器引导 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-5b9884eb5b696ed39f8abab5', 'Classifier-Free Guidance无分类器引导', 'technology', '2022-07-26', '不额外训练分类器，而在同一扩散模型中联合训练条件与无条件预测，并按引导权重外推条件方向。它显著提升文本到图像生成与提示词遵循能力，几乎是现代扩散生成器的标准配置。', 74, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5b9884eb5b696ed39f8abab5', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5b9884eb5b696ed39f8abab5', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5b9884eb5b696ed39f8abab5', 'attr-f8aac527f9c928fcec7b1d67');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-5b9884eb5b696ed39f8abab5', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-5b9884eb5b696ed39f8abab5', 'generation');

-- 011 · Latent Diffusion潜在扩散模型 · themes: generation, vision, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-3d4e3d6a434c1df543ef8b4d', 'Latent Diffusion潜在扩散模型', 'technology', '2021-12-20', '先用自编码器把像素压到感知上等价的潜在空间，再在潜空间执行扩散去噪，最后解码回图像。它大幅降低高分辨率图像生成算力，是 Stable Diffusion 的核心架构。', 83, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3d4e3d6a434c1df543ef8b4d', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3d4e3d6a434c1df543ef8b4d', 'attr-ae8f9598baab07df3f20ecda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3d4e3d6a434c1df543ef8b4d', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3d4e3d6a434c1df543ef8b4d', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3d4e3d6a434c1df543ef8b4d', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3d4e3d6a434c1df543ef8b4d', 'foundation');

-- 012 · ControlNet可控生成网络 · themes: generation, vision
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-8cb0457200c108c0279bac8c', 'ControlNet可控生成网络', 'technology', '2023-02-10', '在预训练文本到图像扩散模型旁路增加可训练的条件控制分支，通过零初始化卷积保留原模型能力。用户可用边缘、深度、姿态、分割图等条件精确控制构图与空间结构。', 75, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-8cb0457200c108c0279bac8c', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-8cb0457200c108c0279bac8c', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-8cb0457200c108c0279bac8c', 'attr-1a5cf7c8c6c1b980dcfbb120');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-8cb0457200c108c0279bac8c', 'attr-91fde87849935f197ba32945');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-8cb0457200c108c0279bac8c', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-8cb0457200c108c0279bac8c', 'generation');

-- 013 · DreamBooth个性化生成 · themes: generation, vision, training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'DreamBooth个性化生成', 'technology', '2022-08-25', '给定某个主体或风格的少量参考图，通过特殊标识符微调扩散模型，使其在新语境中仍能忠实复现该主体。它推动了少样本个性化图像生成，也引发肖像、风格版权与深度伪造讨论。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'attr-fc0e1b7a7a0857c97097684a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'attr-242a7e0404079f5f47b55ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3aaf4e434ee1d3a295b6d444', 'training');

-- 014 · Stable Diffusion稳定扩散模型 · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-016beaece78c416a4894cd56', 'Stable Diffusion稳定扩散模型', 'product', '2022-08-22', 'Stability AI 与学术伙伴发布的开源潜在扩散文生图模型家族，将 CLIP 文本编码器与潜空间去噪结合并在大规模图文对上训练。开放权重使消费级显卡本地生成与社区微调生态迅速爆发。', 86, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'attr-336ab1deb42d6284648d32be');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'attr-c5fe79918dd54080e68e4ace');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-016beaece78c416a4894cd56', 'foundation');

-- 015 · Midjourney · themes: vision, generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-9630c64f40b314bc4f0fce8e', 'Midjourney', 'product', '2022-07-12', '以云端 Discord 与网页服务交付的闭源文生图产品，以审美风格、光影质感与提示词表现力著称。它把高质量图像生成封装为低门槛创作工具，是消费级生成式媒体商业化的重要代表。', 78, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9630c64f40b314bc4f0fce8e', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9630c64f40b314bc4f0fce8e', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9630c64f40b314bc4f0fce8e', 'attr-c5fe79918dd54080e68e4ace');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9630c64f40b314bc4f0fce8e', 'attr-f3c4df28d5e36ac768a698aa');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9630c64f40b314bc4f0fce8e', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9630c64f40b314bc4f0fce8e', 'generation');

-- 016 · DALL-E 3 · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'DALL-E 3', 'product', '2023-09-20', 'OpenAI 的文生图模型，重点提升了长提示词遵循、图中文字渲染以及与 ChatGPT 的自然语言协作。它通过自动改写提示词降低创作门槛，并把图像生成融入对话式多模态工作流。', 77, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'attr-c5fe79918dd54080e68e4ace');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ce3462c0621e441c0a86d29e', 'foundation');

-- 017 · FLUX.1 · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e8c885aa115861074b987212', 'FLUX.1', 'product', '2024-08-01', 'Black Forest Labs 推出的文生图模型系列，采用流匹配与修正流路线的大规模 Transformer 架构，提供 Pro、Dev、Schnell 等版本。其开放权重版本迅速进入 ComfyUI 等本地创作生态。', 77, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e8c885aa115861074b987212', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e8c885aa115861074b987212', 'attr-13c72e50662ba0c12aaab76a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e8c885aa115861074b987212', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e8c885aa115861074b987212', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e8c885aa115861074b987212', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e8c885aa115861074b987212', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e8c885aa115861074b987212', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e8c885aa115861074b987212', 'foundation');

-- 018 · Imagen 3 · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-eb9083625302961340a0c6ad', 'Imagen 3', 'product', '2024-05-14', 'Google DeepMind 的文本到图像模型，强调更高的细节保真、光照质感、文字渲染与更少的干扰伪影。它接入 Gemini、Vertex AI 等产品，是企业与创作者使用 Google 图像生成能力的重要入口。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb9083625302961340a0c6ad', 'attr-2b6e51bec93e86c1950d5efb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb9083625302961340a0c6ad', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb9083625302961340a0c6ad', 'attr-612bd3010bd5f5cc8f742771');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb9083625302961340a0c6ad', 'attr-c5fe79918dd54080e68e4ace');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eb9083625302961340a0c6ad', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eb9083625302961340a0c6ad', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eb9083625302961340a0c6ad', 'foundation');

-- 019 · Stable Video Diffusion · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'Stable Video Diffusion', 'product', '2023-11-21', 'Stability AI 基于图像生成模型扩展的视频生成基础模型，将图像先验迁移到多帧潜空间扩散，可进行图生视频与多视角合成。它以便于研究许可的开放权重推动视频生成社区实验。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'attr-8b463db10e08c90d6ba31345');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'attr-a658eb111fbcad06e4ffe0d0');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b7fa0472779e5fbd3f204510', 'foundation');

-- 020 · Runway Gen-3 Alpha · themes: vision, generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f1a7c5bd502b4df3fd579b3e', 'Runway Gen-3 Alpha', 'product', '2024-06-17', 'Runway 推出的新一代视频生成基础模型，使用更精细的时空注意力与多阶段训练，面向文生视频、图生视频和可控镜头运动。它集成在 Runway 创作套件中，服务影视、广告与视觉特效工作流。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f1a7c5bd502b4df3fd579b3e', 'attr-8b463db10e08c90d6ba31345');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f1a7c5bd502b4df3fd579b3e', 'attr-c6a75ea8ff57dd1ae87cf3fe');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f1a7c5bd502b4df3fd579b3e', 'attr-f3c4df28d5e36ac768a698aa');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f1a7c5bd502b4df3fd579b3e', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f1a7c5bd502b4df3fd579b3e', 'generation');

-- 021 · Luma Dream Machine · themes: vision, generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-0b49d6df4ccadb4aaf0cdb35', 'Luma Dream Machine', 'product', '2024-06-12', 'Luma AI 推出的云端文生视频与图生视频产品，基于多模态 Transformer 直接在视频数据上训练，强调物理一致的运动与镜头表现。它通过网页向创作者提供快速生成短片能力，推动视频模型进入大众创作。', 66, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0b49d6df4ccadb4aaf0cdb35', 'attr-8b463db10e08c90d6ba31345');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0b49d6df4ccadb4aaf0cdb35', 'attr-c6a75ea8ff57dd1ae87cf3fe');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0b49d6df4ccadb4aaf0cdb35', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0b49d6df4ccadb4aaf0cdb35', 'attr-f3c4df28d5e36ac768a698aa');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-0b49d6df4ccadb4aaf0cdb35', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-0b49d6df4ccadb4aaf0cdb35', 'generation');

-- 022 · Kling可灵 · themes: vision, generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-bc713c55c2126aa9b6ab068e', 'Kling可灵', 'product', '2024-06-06', '快手推出的视频生成大模型与创作平台，支持文生视频、图生视频、首尾帧控制与物理模拟，擅长生成较长且运动自然的高清片段。它标志着中国厂商在大规模视频生成产品化上的重要竞争。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-bc713c55c2126aa9b6ab068e', 'attr-8b463db10e08c90d6ba31345');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-bc713c55c2126aa9b6ab068e', 'attr-c6a75ea8ff57dd1ae87cf3fe');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-bc713c55c2126aa9b6ab068e', 'attr-f3c4df28d5e36ac768a698aa');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-bc713c55c2126aa9b6ab068e', 'attr-50c0152c2952082aeaf42788');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-bc713c55c2126aa9b6ab068e', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-bc713c55c2126aa9b6ab068e', 'generation');

-- 023 · Wan 2.1 · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'Wan 2.1', 'product', '2025-02-25', '阿里巴巴通义万相开源的视频生成模型系列，采用视频 VAE、Diffusion Transformer 与流匹配训练，覆盖文生视频、图生视频、视频编辑及消费级 GPU 推理版本。它推动高质量视频生成走向开放权重生态。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'attr-047364b9be67f665eca384b8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'attr-8b463db10e08c90d6ba31345');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'attr-13c72e50662ba0c12aaab76a');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-17b9a712ee5de02dfb52d178', 'foundation');

-- 024 · HunyuanVideo混元视频生成模型 · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'HunyuanVideo混元视频生成模型', 'product', '2024-12-03', '腾讯混元开源的大规模视频生成模型，采用统一 Diffusion Transformer 与高压缩三维 VAE，在运动质量、镜头切换和文本对齐上表现突出。开放权重及推理代码降低了高质量视频生成的研究与创作门槛。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'attr-9c8ae69b84f21a2e46df9edf');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'attr-8b463db10e08c90d6ba31345');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eb7c6df96e361b72f3b51210', 'foundation');

-- 025 · Veo · themes: vision, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'Veo', 'product', '2024-05-14', 'Google DeepMind 的视频生成模型家族，可依据文本或图像生成带原生音频的高质量短视频，并逐步集成到 Gemini、Flow 与 YouTube 创作工具。它强调物理真实、镜头控制与音画同步，是 Google 生成式媒体基础设施的核心。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'attr-2b6e51bec93e86c1950d5efb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'attr-8b463db10e08c90d6ba31345');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'attr-c6a75ea8ff57dd1ae87cf3fe');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'vision');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-1fa614cc19ce19f1f7876f4c', 'foundation');

-- 026 · CLIP对比语言图像预训练 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'CLIP对比语言图像预训练', 'product', '2021-02-26', 'OpenAI 的对比语言—图像预训练模型，在四亿图文对上用双塔编码器对齐图像与文本表示，从而以自然语言零样本完成图像分类与检索。它成为视觉语言模型、文生图条件编码和多模态检索的共同基础。', 86, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'attr-1102408acd2303a08bac6597');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'attr-3ca2e519a49d875df45732e8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'attr-641850fe3318444bfe65f1cf');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a0f6ae2b72f9c60dddf81a9d', 'foundation');

-- 027 · Flamingo视觉语言模型 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'Flamingo视觉语言模型', 'product', '2022-04-29', 'DeepMind 提出的少样本多模态大模型，通过门控交叉注意力把冻结的视觉编码器接入语言模型，使交错的图像、视频与文本序列可被统一建模。它在少样本视觉问答、描述与分类上表现突出，开启视觉语言大模型竞争。', 75, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'attr-2b6e51bec93e86c1950d5efb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'attr-3ca2e519a49d875df45732e8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'attr-db87218d2ecdd3e66cabfe46');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-89a7e4c681ee7923409411ef', 'foundation');

-- 028 · BLIP-2视觉语言预训练模型 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'BLIP-2视觉语言预训练模型', 'product', '2023-01-30', '提出 Q-Former 轻量查询转换器，桥接冻结的图像编码器与冻结的大语言模型，仅训练少量参数即可完成图像描述、视觉问答与指令跟随。它展示了模块化、高效构建多模态大模型的一条重要路线。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'attr-3ccbd9105a45d8fcd4a0101c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'attr-3ca2e519a49d875df45732e8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'attr-01f5d9c601df0704ce7dc238');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-dcdbf907ab0a65d595252356', 'foundation');

-- 029 · LLaVA多模态大模型 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'LLaVA多模态大模型', 'product', '2023-04-17', 'Large Language-and-Vision Assistant 通过简单线性投影把视觉编码器特征映射到语言模型词空间，并用 GPT-4 生成的多模态指令数据进行端到端指令微调。它开源了模型与数据，成为视觉指令跟随研究的通用基线。', 78, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'attr-3ca2e519a49d875df45732e8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'attr-ac5a22ba5334bd466586de26');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e6849f32f7aa9659ac25d87c', 'foundation');

-- 030 · Qwen-VL视觉语言模型 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'Qwen-VL视觉语言模型', 'product', '2023-08-24', '通义千问系列的多模态视觉语言模型，以图像编码器、跨模态适配器与语言模型组成端到端架构，支持视觉问答、目标定位框、文档理解与中文多模态任务。其开放权重和后续迭代推动了中文视觉语言生态。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'attr-047364b9be67f665eca384b8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'attr-3ca2e519a49d875df45732e8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-31563c3921ae9d409ad966f9', 'foundation');

-- 031 · Whisper语音识别模型 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e472e5d61dc86013115870dc', 'Whisper语音识别模型', 'product', '2022-09-21', 'OpenAI 开源的大规模弱监督语音识别模型，用约六十八万小时多语种音频—文本对训练编码器—解码器 Transformer，统一多语言转写、翻译与语言识别。它极强的零样本鲁棒性成为语音处理的重要基础模型。', 83, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'attr-d74bfbb10ddeedd856eadeef');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e472e5d61dc86013115870dc', 'foundation');

-- 032 · wav2vec 2.0语音表征模型 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-c7449249008ee4994938b739', 'wav2vec 2.0语音表征模型', 'product', '2020-06-20', 'Meta 提出的自监督语音预训练模型，通过掩码潜在表示预测与对比学习，从无标注语音中学习通用声学表征，仅需少量转写即可微调出高精度识别系统。它开创了语音基础模型的自监督路线。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7449249008ee4994938b739', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7449249008ee4994938b739', 'attr-d74bfbb10ddeedd856eadeef');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7449249008ee4994938b739', 'attr-3c0f78c9af1ebe231e730a88');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7449249008ee4994938b739', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7449249008ee4994938b739', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-c7449249008ee4994938b739', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-c7449249008ee4994938b739', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-c7449249008ee4994938b739', 'foundation');

-- 033 · Conformer语音识别架构 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f29003eb44a391234b072003', 'Conformer语音识别架构', 'technology', '2020-05-16', '把 Transformer 的自注意力与卷积的局部特征提取通过 Macaron 结构组合起来的语音模型，兼顾长程依赖与局部声学模式。它在多个语音识别基准取得领先，成为端到端语音识别与语音理解的主流骨干网络。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f29003eb44a391234b072003', 'attr-d74bfbb10ddeedd856eadeef');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f29003eb44a391234b072003', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f29003eb44a391234b072003', 'attr-9ca01c94479c9d3c27c6438e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f29003eb44a391234b072003', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f29003eb44a391234b072003', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f29003eb44a391234b072003', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f29003eb44a391234b072003', 'foundation');

-- 034 · SeamlessM4T多语言语音翻译模型 · themes: multimodal, perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'SeamlessM4T多语言语音翻译模型', 'product', '2023-08-22', 'Meta 开源的一体化多语种语音与文本翻译模型，通过共享离散语音表示同时支持语音识别、语音翻译、文本翻译与语音合成。它覆盖近百种语言，推动巴别塔式的通用实时语音交流研究。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'attr-18c56895791da5d1742534ff');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-da8217331c01ea22ba1f199e', 'foundation');

-- 035 · VALL-E语音合成模型 · themes: multimodal, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'VALL-E语音合成模型', 'technology', '2023-01-05', '微软提出的神经语音编解码语言模型，把文本到语音视为条件码本预测任务，用少量说话人提示即可实现零样本语音克隆与声学风格迁移。它展示了音频离散 token 与大模型结合的生成潜力，也带来语音伪造风险。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'attr-d9d9b5ed516e738f836c0137');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'attr-893fd240da26fa019eebb60c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'attr-641850fe3318444bfe65f1cf');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-7f201f9e80f7a14cca821723', 'foundation');

-- 036 · MusicGen音频生成模型 · themes: multimodal, generation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-06926487a9d64b592448c423', 'MusicGen音频生成模型', 'product', '2023-06-08', 'Meta 开源的音乐生成模型，把音频量化为离散 token 后以单阶段自回归 Transformer 联合建模文本与旋律条件，可直接从文字或参考音频生成音乐。它推动了可控、可开放研究的音乐生成系统发展。', 65, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-06926487a9d64b592448c423', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-06926487a9d64b592448c423', 'attr-d6aa109bbfce5e49153bd4c8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-06926487a9d64b592448c423', 'attr-44b2d496abd1754e82b37cf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-06926487a9d64b592448c423', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-06926487a9d64b592448c423', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-06926487a9d64b592448c423', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-06926487a9d64b592448c423', 'generation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-06926487a9d64b592448c423', 'foundation');

-- 037 · ViT视觉变换器 · themes: perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'ViT视觉变换器', 'technology', '2020-10-22', 'Vision Transformer 把图像切分为固定大小图块并线性嵌入为 token，几乎不做视觉专用归纳偏置，直接使用标准 Transformer 编码器。在大规模预训练下它超越卷积网络，成为视觉基础模型的主流骨干。', 85, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b5e7317afb0e282b83314fe5', 'foundation');

-- 038 · ResNet残差网络 · themes: perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e40d75293e0b10bce9e8cc8f', 'ResNet残差网络', 'technology', '2015-12-10', 'ResNet 通过恒等捷径与残差学习解决极深神经网络的梯度消失与退化问题，使百层以上卷积网络可稳定训练。它成为计算机视觉的里程碑骨干，也是深度学习基础设施与迁移学习的常见底座。', 84, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e40d75293e0b10bce9e8cc8f', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e40d75293e0b10bce9e8cc8f', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e40d75293e0b10bce9e8cc8f', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e40d75293e0b10bce9e8cc8f', 'attr-505bd12938815abc8b94478e');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e40d75293e0b10bce9e8cc8f', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e40d75293e0b10bce9e8cc8f', 'foundation');

-- 039 · YOLO目标检测 · themes: perception
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-595b1a2a0657d241639b54bc', 'YOLO目标检测', 'technology', '2015-06-08', 'You Only Look Once 把目标检测重构为单次回归问题，在整张图上同时预测边界框与类别概率，实现实时检测。其开放实现与持续迭代的 YOLO 家族广泛用于工业质检、自动驾驶与边缘视觉。', 78, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-595b1a2a0657d241639b54bc', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-595b1a2a0657d241639b54bc', 'attr-abb9f93b441c85c56b8c7c28');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-595b1a2a0657d241639b54bc', 'attr-6091cb58f7fefea5dafc7190');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-595b1a2a0657d241639b54bc', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-595b1a2a0657d241639b54bc', 'perception');

-- 040 · DETR端到端目标检测 · themes: perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-eeaf826e6c72400ee4f7325b', 'DETR端到端目标检测', 'technology', '2020-05-26', 'Detection Transformer 用集合预测替代候选框与非极大值抑制，将目标检测视为图像特征与可学习对象查询之间的二分图匹配问题。它带来简洁的端到端检测范式，也启发了后续统一视觉与多模态定位模型。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eeaf826e6c72400ee4f7325b', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eeaf826e6c72400ee4f7325b', 'attr-abb9f93b441c85c56b8c7c28');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eeaf826e6c72400ee4f7325b', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-eeaf826e6c72400ee4f7325b', 'attr-1bdfa399a64dcf61e3c97ef2');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eeaf826e6c72400ee4f7325b', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-eeaf826e6c72400ee4f7325b', 'foundation');

-- 041 · Mask R-CNN实例分割 · themes: perception
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-ab5716e86da0331524223ac2', 'Mask R-CNN实例分割', 'technology', '2017-03-20', '在 Faster R-CNN 检测分支旁增加逐像素掩码预测分支，并用 RoIAlign 精确对齐特征，统一目标检测、实例分割与人体姿态估计。它是实例分割领域的经典基线，长期广泛用于科研与工业视觉。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ab5716e86da0331524223ac2', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ab5716e86da0331524223ac2', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ab5716e86da0331524223ac2', 'attr-4645a57cfdecead2e8c9c69b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ab5716e86da0331524223ac2', 'attr-abb9f93b441c85c56b8c7c28');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ab5716e86da0331524223ac2', 'perception');

-- 042 · SAM分割一切模型 · themes: perception, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f92b263e18038fc40424f421', 'SAM分割一切模型', 'product', '2023-04-05', 'Segment Anything Model 在超过十亿掩码的训练语料上学习类别无关的提示式分割，可通过点、框或文本提示快速分割任意图像目标。其强大的零样本泛化把分割变成视觉基础模型能力，并广泛应用于标注、编辑与机器人感知。', 78, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'attr-fba586be3b6f140b30389654');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'attr-641850fe3318444bfe65f1cf');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f92b263e18038fc40424f421', 'foundation');

-- 043 · TrOCR光学字符识别模型 · themes: perception, multimodal
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-765c88d1f0d4445a627e4d80', 'TrOCR光学字符识别模型', 'technology', '2021-09-21', 'TrOCR 采用预训练图像 Transformer 编码器与文本 Transformer 解码器，以端到端序列到序列方式识别印刷体与手写文字，取代传统 CNN-RNN-CTC 流水线。它展示了自监督视觉与语言预训练结合对 OCR 精度和泛化能力的提升。', 66, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-765c88d1f0d4445a627e4d80', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-765c88d1f0d4445a627e4d80', 'attr-1541eb3e8db587c701aef2b1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-765c88d1f0d4445a627e4d80', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-765c88d1f0d4445a627e4d80', 'attr-57294c74b15b599cef4b7a55');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-765c88d1f0d4445a627e4d80', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-765c88d1f0d4445a627e4d80', 'perception');

-- 044 · Grounding DINO开放词汇目标检测 · themes: perception, multimodal
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'Grounding DINO开放词汇目标检测', 'technology', '2023-03-09', '把 DINO 检测器与文本主干深度融合，通过跨模态特征增强实现开放词汇和短语定位，使模型能检测训练类别之外由自然语言指定的目标。它成为零样本检测、指代分割与机器人视觉语言接地的重要组件。', 66, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'attr-abb9f93b441c85c56b8c7c28');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'attr-3ca2e519a49d875df45732e8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'attr-3819191b277105b345d62f7f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-d99c587440ed7f20eee3240b', 'perception');

-- 045 · Depth Anything单目深度估计 · themes: perception, spatial, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-32e51a7077f69876064edf92', 'Depth Anything单目深度估计', 'product', '2024-01-19', 'Depth Anything 通过设计大规模伪标注数据与强数据增强，训练面向任意场景的相对单目深度估计模型，并提供小、中、大多种规模。它可作为深度条件、三维重建与空间理解的基础视觉工具，体现视觉基础模型从分类向几何估计扩展。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-32e51a7077f69876064edf92', 'attr-c1c77e5bab22d16abcc043d7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-32e51a7077f69876064edf92', 'attr-4c3245ba84dd251c95993fb2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-32e51a7077f69876064edf92', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-32e51a7077f69876064edf92', 'attr-641850fe3318444bfe65f1cf');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-32e51a7077f69876064edf92', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-32e51a7077f69876064edf92', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-32e51a7077f69876064edf92', 'foundation');

-- 046 · Self-Consistency自洽性提示 · themes: reasoning, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-1c6f2b34ec8860efacc26806', 'Self-Consistency自洽性提示', 'technology', '2022-03-21', '针对思维链推理，不贪心解码单条路径，而是采样多条不同推理链并对其最终答案做多数投票。Self-Consistency 用推理路径的多样性换取更高准确率，是测试时计算扩展的经典方法。', 78, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1c6f2b34ec8860efacc26806', 'attr-0693ba199b2e89d5ffdec38e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1c6f2b34ec8860efacc26806', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1c6f2b34ec8860efacc26806', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1c6f2b34ec8860efacc26806', 'attr-b73f72d02dd75838f237b1a2');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-1c6f2b34ec8860efacc26806', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-1c6f2b34ec8860efacc26806', 'reasoning');

-- 047 · Least-to-Most Prompting最少到最多提示 · themes: reasoning, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-1178ff693c9a0ca0d1310dfa', 'Least-to-Most Prompting最少到最多提示', 'technology', '2022-05-21', '先让大模型把复杂问题分解为从易到难的子问题列表，再按顺序逐个求解，并把前序答案带入下一子问题。它用显式任务分解提升组合泛化与多步推理表现，是结构化提示的重要代表。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1178ff693c9a0ca0d1310dfa', 'attr-0693ba199b2e89d5ffdec38e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1178ff693c9a0ca0d1310dfa', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1178ff693c9a0ca0d1310dfa', 'attr-ae70e94ab5b3e9f1b0ee6f1a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-1178ff693c9a0ca0d1310dfa', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-1178ff693c9a0ca0d1310dfa', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-1178ff693c9a0ca0d1310dfa', 'reasoning');

-- 048 · Self-Refine自我精炼 · themes: reasoning, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-51cdff8cbaf8e12996c937ec', 'Self-Refine自我精炼', 'technology', '2023-03-30', '让同一个大模型先生成初稿，再对输出给出自然语言反馈并据此迭代修订，无需额外监督微调或强化学习。它表明推理时自我反馈能改进写作、代码与决策质量，也引发关于自我纠错边界的后续研究。', 71, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-51cdff8cbaf8e12996c937ec', 'attr-0693ba199b2e89d5ffdec38e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-51cdff8cbaf8e12996c937ec', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-51cdff8cbaf8e12996c937ec', 'attr-3b514fe586a6a4d28544aa31');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-51cdff8cbaf8e12996c937ec', 'attr-c1a66fa966f28684d998b095');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-51cdff8cbaf8e12996c937ec', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-51cdff8cbaf8e12996c937ec', 'reasoning');

-- 049 · Graph of Thoughts思维图 · themes: reasoning, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a109ad65d082ce71f5c5a261', 'Graph of Thoughts思维图', 'technology', '2023-08-18', '把大模型的推理过程建模为由节点与边组成的有向图，其中思想和中间结果可合并、分支、回溯并形成反馈环。相比链式或树式推理，它更贴近人类网络化思考，可灵活组合多个解题路径。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a109ad65d082ce71f5c5a261', 'attr-0693ba199b2e89d5ffdec38e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a109ad65d082ce71f5c5a261', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a109ad65d082ce71f5c5a261', 'attr-eef93e1d14482804277fca01');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a109ad65d082ce71f5c5a261', 'attr-8cc6005d021949366140e321');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a109ad65d082ce71f5c5a261', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a109ad65d082ce71f5c5a261', 'reasoning');

-- 050 · Self-Discover自我发现推理 · themes: reasoning, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e41b1499e53c132f30672462', 'Self-Discover自我发现推理', 'technology', '2024-02-06', '让模型在解题前从一组原子推理模块中自行搜索、组合出适合当前任务的结构化推理方案，再据此执行。它不依赖人工为每个任务编写固定提示，把推理结构选择也变成可学习、可自动发现的阶段。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e41b1499e53c132f30672462', 'attr-0693ba199b2e89d5ffdec38e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e41b1499e53c132f30672462', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e41b1499e53c132f30672462', 'attr-37f7f4feccd6d55d52feea8d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e41b1499e53c132f30672462', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e41b1499e53c132f30672462', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e41b1499e53c132f30672462', 'reasoning');

-- 051 · PAL程序辅助语言模型 · themes: reasoning, language, coding
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'PAL程序辅助语言模型', 'technology', '2022-11-18', 'Program-Aided Language Models 让模型把问题求解过程写成可执行 Python 程序，再由解释器完成算术、符号与逻辑运算。它把自然语言推理与确定性代码执行分离，显著缓解大模型的计算错误。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'attr-a0ba2c2884ad77fe237dcd8a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'attr-0693ba199b2e89d5ffdec38e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'reasoning');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a6a155d5a44a3dba834fbd3e', 'coding');

-- 052 · Process Reward Model过程奖励模型 · themes: reasoning, training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-ee26a47491e3d39166a345b2', 'Process Reward Model过程奖励模型', 'technology', '2023-05-31', '在数学或逻辑推理的每一步中间过程上训练奖励模型，对推理轨迹逐步打分，而不是只看最终答案。过程奖励模型可用于搜索、重排与强化学习，是提升复杂多步推理可靠性的关键监督信号。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee26a47491e3d39166a345b2', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee26a47491e3d39166a345b2', 'attr-57c4faefc80512bb15d84044');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee26a47491e3d39166a345b2', 'attr-c2fb788c7deedbeaa296e424');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee26a47491e3d39166a345b2', 'attr-4183b7793fd28ba47ea9e79e');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ee26a47491e3d39166a345b2', 'reasoning');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ee26a47491e3d39166a345b2', 'training');

-- 053 · Chain-of-Verification链式验证 · themes: reasoning, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a035ab3ca725a169b3aae919', 'Chain-of-Verification链式验证', 'technology', '2023-09-20', '模型先生成回答，再自行规划需要核验的陈述，并独立回答这些验证问题，最后综合结果修正原稿。该方法的验证问题不直接受原回答污染，可降低事实幻觉，是推理时自验证的代表工作。', 65, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a035ab3ca725a169b3aae919', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a035ab3ca725a169b3aae919', 'attr-0693ba199b2e89d5ffdec38e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a035ab3ca725a169b3aae919', 'attr-69763c8d141cc0e9869f2ced');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a035ab3ca725a169b3aae919', 'attr-b8a454b07bca3dbd998c31f9');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a035ab3ca725a169b3aae919', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a035ab3ca725a169b3aae919', 'reasoning');

-- 054 · PPO近端策略优化 · themes: training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a0cfefb88a989a707c7bb700', 'PPO近端策略优化', 'technology', '2017-07-20', 'Proximal Policy Optimization 用裁剪的重要性采样比率约束每次策略更新幅度，在样本效率与训练稳定性之间取得平衡。它成为深度强化学习的主力算法，也是早期 RLHF 优化语言模型策略的核心方法。', 83, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0cfefb88a989a707c7bb700', 'attr-2a8bdad2e969732694f97724');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0cfefb88a989a707c7bb700', 'attr-47ccb97a79f5a2bff2713968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0cfefb88a989a707c7bb700', 'attr-649a0daa4f87cacb73904062');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0cfefb88a989a707c7bb700', 'attr-505bd12938815abc8b94478e');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a0cfefb88a989a707c7bb700', 'training');

-- 055 · SFT监督微调 · themes: training, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-2d1120cbe749c1927967f5c8', 'SFT监督微调', 'technology', '2022-03-04', 'Supervised Fine-Tuning 通过人工或高质量合成的输入—输出示范，对预训练模型做标准最大似然训练，使其学会遵循指令与目标输出格式。它是现代大模型后训练管线的第一环，通常先做指令微调再对人类偏好做对齐。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d1120cbe749c1927967f5c8', 'attr-242a7e0404079f5f47b55ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d1120cbe749c1927967f5c8', 'attr-df7e647d968a13a94551d2fd');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d1120cbe749c1927967f5c8', 'attr-ac5a22ba5334bd466586de26');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d1120cbe749c1927967f5c8', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-2d1120cbe749c1927967f5c8', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-2d1120cbe749c1927967f5c8', 'training');

-- 056 · RLAIF基于人工智能反馈的强化学习 · themes: training, evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-4632f10cebc7315b2eb13a38', 'RLAIF基于人工智能反馈的强化学习', 'technology', '2023-09-01', 'Reinforcement Learning from AI Feedback 用大模型按明确原则评价候选回答，以 AI 偏好替代或补充昂贵的人工标注，再执行偏好优化。它展示了可扩展监督的潜力，同时带来评判偏差与奖励投机等风险。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4632f10cebc7315b2eb13a38', 'attr-47ccb97a79f5a2bff2713968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4632f10cebc7315b2eb13a38', 'attr-1ea8fc9e7177e52b9cfa17da');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4632f10cebc7315b2eb13a38', 'attr-2a8bdad2e969732694f97724');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4632f10cebc7315b2eb13a38', 'attr-0d3148bf2e74898ef9f9d332');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-4632f10cebc7315b2eb13a38', 'training');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-4632f10cebc7315b2eb13a38', 'evaluation');

-- 057 · Constitutional AI宪法式人工智能 · themes: training, evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'Constitutional AI宪法式人工智能', 'technology', '2022-12-15', 'Anthropic 提出的对齐方法：先让模型依据一组书面原则批评并修订自己的有害回答，再用 AI 反馈训练偏好模型并做强化学习，减少对人工有害内容标注的依赖。它把规范约束显式写入训练流程，是 RLAIF 路线的重要里程碑。', 77, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'attr-c70eca6b0f88f44d81a41311');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'attr-47ccb97a79f5a2bff2713968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'attr-1ea8fc9e7177e52b9cfa17da');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'attr-2a8bdad2e969732694f97724');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'training');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f265c81d91a649c76b0f9031', 'evaluation');

-- 058 · QLoRA高效微调 · themes: training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-ed2e2aeb1cb390885c7c37ff', 'QLoRA高效微调', 'technology', '2023-05-23', '将预训练权重量化到 4-bit 后冻结，只训练低秩适配器，并用分页优化器吸收显存峰值，使超大模型能在单张消费级专业卡上微调。它把量化与参数高效适配结合，大幅降低大模型定制门槛。', 76, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ed2e2aeb1cb390885c7c37ff', 'attr-242a7e0404079f5f47b55ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ed2e2aeb1cb390885c7c37ff', 'attr-00337646bb399b2abd588064');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ed2e2aeb1cb390885c7c37ff', 'attr-d339f720de1fd92a672df9ef');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ed2e2aeb1cb390885c7c37ff', 'attr-01f5d9c601df0704ce7dc238');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ed2e2aeb1cb390885c7c37ff', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ed2e2aeb1cb390885c7c37ff', 'training');

-- 059 · ORPO单阶段偏好优化 · themes: training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f1ffe1225689dee10cd5211d', 'ORPO单阶段偏好优化', 'technology', '2024-03-12', '把指令微调与偏好对齐合并为一个训练阶段，在标准负对数似然目标上加入赔率比惩罚来压低被拒回答，无需单独参考模型。它减少后训练管线阶段和显存开销，是简化偏好优化流程的代表。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f1ffe1225689dee10cd5211d', 'attr-47ccb97a79f5a2bff2713968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f1ffe1225689dee10cd5211d', 'attr-242a7e0404079f5f47b55ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f1ffe1225689dee10cd5211d', 'attr-9348ffd0fe4243645bf4e23a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f1ffe1225689dee10cd5211d', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f1ffe1225689dee10cd5211d', 'training');

-- 060 · SimPO简单偏好优化 · themes: training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-117564cee73385d6cf8e8e39', 'SimPO简单偏好优化', 'technology', '2024-05-23', '无参考模型的偏好优化目标，直接用序列平均对数概率作为隐式奖励并加入目标间隔，使训练目标与生成指标更一致。它以更简单的实现和较少计算取得有竞争力的对齐效果。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-117564cee73385d6cf8e8e39', 'attr-47ccb97a79f5a2bff2713968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-117564cee73385d6cf8e8e39', 'attr-9348ffd0fe4243645bf4e23a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-117564cee73385d6cf8e8e39', 'attr-6e2a7ab93f23096e8d81f10e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-117564cee73385d6cf8e8e39', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-117564cee73385d6cf8e8e39', 'training');

-- 061 · KTO卡尼曼—特沃斯基优化 · themes: training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f394c94d8665cad02956a6ce', 'KTO卡尼曼—特沃斯基优化', 'technology', '2024-02-02', '受前景理论启发，只使用逐条回答的好或坏二元信号优化模型，而不要求成对的偏好数据，并以人类损失厌恶的非对称效用加权收益与损失。它让已有反馈数据更容易用于对齐，降低偏好标注成本。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f394c94d8665cad02956a6ce', 'attr-47ccb97a79f5a2bff2713968');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f394c94d8665cad02956a6ce', 'attr-9348ffd0fe4243645bf4e23a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f394c94d8665cad02956a6ce', 'attr-16a5bab30e1d3d854d67ebec');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f394c94d8665cad02956a6ce', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f394c94d8665cad02956a6ce', 'training');

-- 062 · Transformer · themes: foundation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-5a86cf2ab76c5119d6f75039', 'Transformer', 'technology', '2017-06-12', 'Attention Is All You Need 提出的序列建模架构，完全以多头自注意力与位置前馈网络代替循环和卷积，实现高度并行训练与长程依赖建模。它成为现代大语言模型、视觉模型和多模态基础模型的共同底座。', 98, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a86cf2ab76c5119d6f75039', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a86cf2ab76c5119d6f75039', 'attr-3ad6840813783f682b7ff1f8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a86cf2ab76c5119d6f75039', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a86cf2ab76c5119d6f75039', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-5a86cf2ab76c5119d6f75039', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-5a86cf2ab76c5119d6f75039', 'foundation');

-- 063 · BERT · themes: foundation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f3527474af77078f6d748b05', 'BERT', 'product', '2018-10-11', 'Google 提出的双向 Transformer 编码器，通过掩码语言建模与下一句预测在大规模无标注文本上预训练，再微调下游任务。它把预训练加微调确立为 NLP 新范式，深刻影响了搜索、分类与语言理解模型。', 88, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f3527474af77078f6d748b05', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f3527474af77078f6d748b05', 'attr-71895574e71d8d83f5f3be3b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f3527474af77078f6d748b05', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f3527474af77078f6d748b05', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f3527474af77078f6d748b05', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f3527474af77078f6d748b05', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f3527474af77078f6d748b05', 'foundation');

-- 064 · GPT-3 · themes: foundation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-17fd2035af4d570d4e70763a', 'GPT-3', 'product', '2020-05-28', 'OpenAI 的 1750 亿参数自回归语言模型，以极少示例的上下文学习展示了规模化通用语言能力，并催生商业 API 生态。它证明扩大参数、数据与算力可带来跨任务涌现，是大模型时代的标志性节点。', 90, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17fd2035af4d570d4e70763a', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17fd2035af4d570d4e70763a', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17fd2035af4d570d4e70763a', 'attr-788931f231e441a4797601ae');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-17fd2035af4d570d4e70763a', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-17fd2035af4d570d4e70763a', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-17fd2035af4d570d4e70763a', 'foundation');

-- 065 · T5 · themes: foundation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-798ce1a871e79873906c11fb', 'T5', 'product', '2019-10-23', 'Text-to-Text Transfer Transformer 把所有 NLP 任务统一为文本到文本格式，使用编码器—解码器结构并通过 span corruption 做预训练。系统化消融比较了预训练目标与规模，确立了统一生成式迁移的范式。', 80, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-798ce1a871e79873906c11fb', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-798ce1a871e79873906c11fb', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-798ce1a871e79873906c11fb', 'attr-71895574e71d8d83f5f3be3b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-798ce1a871e79873906c11fb', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-798ce1a871e79873906c11fb', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-798ce1a871e79873906c11fb', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-798ce1a871e79873906c11fb', 'foundation');

-- 066 · LLaMA · themes: foundation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e291593ceb0a059dc3a3c6f3', 'LLaMA', 'product', '2023-02-24', 'Meta 发布的开源权重语言模型家族，在相对较小参数规模上使用更多训练 token，达到匹敌更大闭源模型的性能。它向研究社区开放权重，引爆本地部署与开源微调生态，成为开放大模型的重要分水岭。', 87, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e291593ceb0a059dc3a3c6f3', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e291593ceb0a059dc3a3c6f3', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e291593ceb0a059dc3a3c6f3', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e291593ceb0a059dc3a3c6f3', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e291593ceb0a059dc3a3c6f3', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e291593ceb0a059dc3a3c6f3', 'foundation');

-- 067 · Scaling Laws缩放定律 · themes: foundation, training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f917329996a56e448bb696a0', 'Scaling Laws缩放定律', 'technology', '2020-01-23', 'OpenAI 研究显示语言模型损失随参数量、数据量与计算量呈平滑幂律下降，并可在一定范围内由小模型外推大模型表现。缩放定律为增加算力、扩大模型与预测能力提供了经验科学依据，也引发对数据墙的讨论。', 82, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f917329996a56e448bb696a0', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f917329996a56e448bb696a0', 'attr-a4ad4cef28c00f4f58940c8b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f917329996a56e448bb696a0', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f917329996a56e448bb696a0', 'attr-c2fb788c7deedbeaa296e424');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f917329996a56e448bb696a0', 'training');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f917329996a56e448bb696a0', 'foundation');

-- 068 · Chinchilla计算最优缩放定律 · themes: foundation, training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-fc4f907457962a52c82b1ff2', 'Chinchilla计算最优缩放定律', 'technology', '2022-03-29', 'DeepMind 重新审视训练算力分配，指出模型参数量与训练 token 应按相同比例扩展才接近计算最优。70B 的 Chinchilla 用更多数据击败更大的模型，推动业界从只堆参数转向高质量数据与充分训练。', 78, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fc4f907457962a52c82b1ff2', 'attr-2b6e51bec93e86c1950d5efb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fc4f907457962a52c82b1ff2', 'attr-a4ad4cef28c00f4f58940c8b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fc4f907457962a52c82b1ff2', 'attr-c2fb788c7deedbeaa296e424');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fc4f907457962a52c82b1ff2', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-fc4f907457962a52c82b1ff2', 'training');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-fc4f907457962a52c82b1ff2', 'foundation');

-- 069 · Mamba选择性状态空间模型 · themes: foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-03a767b94732c49b69bd2480', 'Mamba选择性状态空间模型', 'technology', '2023-12-01', 'Mamba 将结构化状态空间模型与输入依赖的选择机制结合，实现线性时间复杂度的长序列建模，并在推理时保持恒定状态大小。它被视为卷积与注意力之外的第三条骨干路线，推动高效语言和序列基础模型研究。', 79, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-03a767b94732c49b69bd2480', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-03a767b94732c49b69bd2480', 'attr-fa4d6986d2cd9a45f2f4b097');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-03a767b94732c49b69bd2480', 'attr-398d6ce7b104a36002c68e7a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-03a767b94732c49b69bd2480', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-03a767b94732c49b69bd2480', 'foundation');

-- 070 · RWKV · themes: foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-15d1d5e0984f01d340cf349d', 'RWKV', 'technology', '2023-05-22', 'RWKV 设计可并行训练的注意力式时间混合与可线性扩展的循环状态，在训练时利用 Transformer 的并行性、在推理时获得 RNN 的常数内存与线性速度。它为开源非 Transformer 大模型提供了重要替代路线。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-15d1d5e0984f01d340cf349d', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-15d1d5e0984f01d340cf349d', 'attr-7978a90d275be40e1a02f487');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-15d1d5e0984f01d340cf349d', 'attr-249dc0c7b9a6d88d78d410bc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-15d1d5e0984f01d340cf349d', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-15d1d5e0984f01d340cf349d', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-15d1d5e0984f01d340cf349d', 'foundation');

-- 071 · RoPE旋转位置编码 · themes: foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-80274ae4f89e97958dc53136', 'RoPE旋转位置编码', 'technology', '2021-04-20', 'Rotary Position Embedding 把绝对位置编码成查询与键向量在高维空间中的旋转，使点积自然只依赖相对位置，并具备一定长度外推能力。它是 RoFormer 的核心创新，被 LLaMA、Qwen、DeepSeek 等主流大模型广泛采用。', 79, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80274ae4f89e97958dc53136', 'attr-3e4cb2afe483416d0d57ad50');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80274ae4f89e97958dc53136', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80274ae4f89e97958dc53136', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80274ae4f89e97958dc53136', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-80274ae4f89e97958dc53136', 'foundation');

-- 072 · GQA分组查询注意力 · themes: foundation, infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-65985424c144f6d52d4ff98b', 'GQA分组查询注意力', 'technology', '2023-05-22', 'Grouped-Query Attention 把多个查询头分组共享同一组键值头，在多头注意力的表达力与多查询注意力的低 KV 缓存开销之间折中。它几乎不损失质量却显著提升长上下文解码效率，被 LLaMA 2、Mistral 等模型采用。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-65985424c144f6d52d4ff98b', 'attr-e0787d272a439bb74b762d96');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-65985424c144f6d52d4ff98b', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-65985424c144f6d52d4ff98b', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-65985424c144f6d52d4ff98b', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-65985424c144f6d52d4ff98b', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-65985424c144f6d52d4ff98b', 'infra');

-- 073 · Switch Transformer · themes: foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-9ec6b45bd444cc03339109ab', 'Switch Transformer', 'technology', '2021-01-11', 'Google 提出的稀疏混合专家语言模型架构，每个 token 只路由到单个专家并配以负载均衡与稳定性技巧，将参数规模扩展到万亿级而保持近似稠密模型的计算量。它验证了条件计算是大规模预训练的有效扩展路径。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9ec6b45bd444cc03339109ab', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9ec6b45bd444cc03339109ab', 'attr-2a6cfb24f8a9ce2cd77d723a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9ec6b45bd444cc03339109ab', 'attr-d7af78c1f4c4a2defc543020');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9ec6b45bd444cc03339109ab', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9ec6b45bd444cc03339109ab', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9ec6b45bd444cc03339109ab', 'foundation');

-- 074 · Toolformer工具学习模型 · themes: agents, skills, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'Toolformer工具学习模型', 'product', '2023-02-09', 'Meta 的研究让语言模型以自监督方式学习在文本中插入外部 API 调用，例如计算器、问答系统、搜索引擎、翻译与日历，并根据结果是否降低预测损失筛选调用样本。它证明模型可以自主学会何时以及如何调用工具。', 75, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'attr-4878e7111b5133b3c1935e0b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-2a2685b0f3fec0afb4a24eaa', 'skills');

-- 075 · Gorilla工具调用大模型 · themes: agents, skills, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'Gorilla工具调用大模型', 'product', '2023-05-24', 'Gorilla 是面向海量真实 API 的工具调用大模型，结合检索感知微调让模型依据最新文档生成正确接口与参数，减少 API 幻觉。团队同时发布了 APIBench 与可执行的接口文档检索方案，推动工具使用研究标准化。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'attr-14c2529eb4498c5d1ffd6915');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'attr-6e51d6a3d90b6a3243d38e6d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'attr-4878e7111b5133b3c1935e0b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-89e6e2b91ca47b87e5592a4e', 'skills');

-- 076 · ToolLLM工具学习框架 · themes: agents, skills, evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-146f216c0b609554189ed1e0', 'ToolLLM工具学习框架', 'technology', '2023-07-31', 'ToolLLM 面向一万六千多个真实 RESTful API，借助 ChatGPT 自动构造工具调用指令数据，并提出深度优先决策树搜索增强复杂任务规划，再以 ToolEval 评估模型工具使用能力。它开源了数据集、训练模型与评测框架。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'attr-14c2529eb4498c5d1ffd6915');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'attr-ac5a22ba5334bd466586de26');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'skills');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-146f216c0b609554189ed1e0', 'evaluation');

-- 077 · HuggingGPT任务规划与模型调度 · themes: agents, skills
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-652f047380cf24cee57cd707', 'HuggingGPT任务规划与模型调度', 'product', '2023-03-30', 'HuggingGPT 让大语言模型充当控制器：解析多模态请求、规划子任务、从 Hugging Face 选择专家模型、组织推理资源并整合各模型输出。它展示了用语言智能编排现成专家模型与工具的系统范式。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-652f047380cf24cee57cd707', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-652f047380cf24cee57cd707', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-652f047380cf24cee57cd707', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-652f047380cf24cee57cd707', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-652f047380cf24cee57cd707', 'attr-423614833cbdcee4c5d05f43');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-652f047380cf24cee57cd707', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-652f047380cf24cee57cd707', 'skills');

-- 078 · Voyager我的世界终身学习智能体 · themes: agents, skills
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'Voyager我的世界终身学习智能体', 'product', '2023-05-25', 'Voyager 是 NVIDIA 等机构提出的 Minecraft 终身学习智能体，由自动课程、可执行代码动作空间与不断增长的技能库组成。它无需梯度更新即可持续探索、掌握复杂工具并迁移已有技能，是开放世界自主智能体的代表。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'attr-8d4321d936320802386311d2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'attr-e7aaf7e3f6bfe2329569d9d1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'attr-21845b96f48f048ca13eedd0');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'attr-5cacfe0b269002f46672f388');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b1036e2df034f0bd2c06bf3a', 'skills');

-- 079 · BabyAGI自主任务管理智能体 · themes: agents
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-205541c96bb20f62947c5aa2', 'BabyAGI自主任务管理智能体', 'product', '2023-04-02', 'BabyAGI 是 2023 年出现的早期自主任务管理智能体原型，以任务创建、优先级排序和执行循环为核心，并借助向量记忆保存上下文，由大模型自动决定下一步任务。它虽实验性强，却激发了对自主智能体架构的广泛探索。', 64, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-205541c96bb20f62947c5aa2', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-205541c96bb20f62947c5aa2', 'attr-6c5e11d2e93c7349d232b9c8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-205541c96bb20f62947c5aa2', 'attr-ccee9f2677d0412c839a5598');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-205541c96bb20f62947c5aa2', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-205541c96bb20f62947c5aa2', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-205541c96bb20f62947c5aa2', 'agents');

-- 080 · CAMEL角色扮演多智能体框架 · themes: agents, infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'CAMEL角色扮演多智能体框架', 'technology', '2023-03-31', 'CAMEL 提出可通信智能体框架，用初始提示让助手与用户角色自主对话协作，在最少人工介入下生成任务求解数据。它研究角色扮演、多智能体协作与规模定律，并开源了框架与指令数据集。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'attr-62ab802896aed6ae354bde50');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'attr-217a7b5623895f13bacab24d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'attr-06a61df042ad775e8bdd2766');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-afdd67a25ceda5369feb81fb', 'infra');

-- 081 · MetaGPT软件公司多智能体框架 · themes: agents, coding, infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'MetaGPT软件公司多智能体框架', 'product', '2023-08-01', 'MetaGPT 把标准操作流程编码进多智能体提示序列，为产品经理、架构师、工程师、测试等角色分配职责与结构化产出，使多个大模型智能体协作完成软件需求到代码的交付。它强调 SOP 对复杂多智能体协作的约束作用。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'attr-62ab802896aed6ae354bde50');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'attr-0c7d337a1546a9a8f5554578');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'attr-34640245da31603675fb728d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'attr-06a61df042ad775e8bdd2766');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'coding');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-575f786ddec6a4f8c7995d90', 'infra');

-- 082 · OpenAI Plugins开放插件平台 · themes: skills, agents
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'OpenAI Plugins开放插件平台', 'product', '2023-03-23', 'OpenAI 为 ChatGPT 推出的首批插件生态，允许第三方以清单与开放 API 规范接入服务，并提供浏览、代码执行等官方工具。它首次把大模型与外部工具、检索和动作的大规模分发商业化，后来演进为 GPTs 与自定义动作。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'attr-92cd10e6b8b068a931196d1d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'attr-14c2529eb4498c5d1ffd6915');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'attr-570dd38dc5baf3112a7c83a4');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-38ca56f9b30db1b5f1b65d11', 'skills');

-- 083 · Code Interpreter代码解释器 · themes: skills, agents, coding
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'Code Interpreter代码解释器', 'product', '2023-07-06', 'OpenAI 为 ChatGPT 提供沙箱化 Python 执行能力，后续演进为高级数据分析：模型可读写文件、运行代码、生成图表并依据报错迭代。它把代码执行变成通用推理与数据分析工具，是工具增强型助手的重要里程碑。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'attr-a0ba2c2884ad77fe237dcd8a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'attr-b7ad567477c83756aab9a542');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'skills');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-80b3f95c41223952a7028fbf', 'coding');

-- 084 · Dense Passage Retrieval稠密段落检索 · themes: knowledge
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-920caf73bc2fec66568ce553', 'Dense Passage Retrieval稠密段落检索', 'technology', '2020-04-10', 'DPR 用两个独立的 BERT 编码器把问题与段落映射到稠密向量空间，以最近邻检索替代稀疏词项匹配，并用问答对训练表示。它证明稠密检索可以显著超过 BM25，是向量 RAG 与现代嵌入检索的重要基础。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-920caf73bc2fec66568ce553', 'attr-6e51d6a3d90b6a3243d38e6d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-920caf73bc2fec66568ce553', 'attr-31c2adc8a51004bba0e40c8c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-920caf73bc2fec66568ce553', 'attr-302049d75567a9b3a1f9a359');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-920caf73bc2fec66568ce553', 'attr-e94ac6b13441328325b9094d');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-920caf73bc2fec66568ce553', 'knowledge');

-- 085 · BM25最佳匹配排序函数 · themes: knowledge
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-d51f28c34785ea12b921e09a', 'BM25最佳匹配排序函数', 'technology', '1994-01-01', 'Okapi BM25 是信息检索的经典概率排序函数，综合词频饱和、逆文档频率与文档长度归一化，对查询词命中进行加权。它长期作为全文搜索的强基线，并在混合检索与 RAG 中与稠密向量召回互补。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d51f28c34785ea12b921e09a', 'attr-a01d874d87fa0ce5f74cdf51');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d51f28c34785ea12b921e09a', 'attr-a8c093a0dc4b468ccf84d99a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d51f28c34785ea12b921e09a', 'attr-ee6fb3167b02cd70a7d02c4c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d51f28c34785ea12b921e09a', 'attr-a3e690053061793bb12ad4c3');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-d51f28c34785ea12b921e09a', 'knowledge');

-- 086 · HNSW分层可导航小世界图 · themes: knowledge, infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-99f0db1f184d0062b69566b9', 'HNSW分层可导航小世界图', 'technology', '2016-03-30', 'Hierarchical Navigable Small World 是一种基于多层近邻图的近似最近邻索引，高层负责粗粒度快速跳转、低层负责精细搜索，以较高召回率和查询吞吐著称。它是许多向量数据库与 RAG 检索系统的核心索引技术。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-99f0db1f184d0062b69566b9', 'attr-31c2adc8a51004bba0e40c8c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-99f0db1f184d0062b69566b9', 'attr-a878473cb25a33878ac95105');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-99f0db1f184d0062b69566b9', 'attr-eef93e1d14482804277fca01');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-99f0db1f184d0062b69566b9', 'attr-6e51d6a3d90b6a3243d38e6d');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-99f0db1f184d0062b69566b9', 'knowledge');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-99f0db1f184d0062b69566b9', 'infra');

-- 087 · MemoryBank长期记忆大模型 · themes: knowledge, agents
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a4c2242ab8cc5195edbeb694', 'MemoryBank长期记忆大模型', 'technology', '2023-05-17', 'MemoryBank 受艾宾浩斯遗忘曲线启发，为语言模型设计可存储、按时间与访问强度更新、按相关性召回长期对话记忆的机制，并用于长期陪伴助手 SiliconFriend。它展示了记忆遗忘与强化策略对持续个性化的作用。', 66, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a4c2242ab8cc5195edbeb694', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a4c2242ab8cc5195edbeb694', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a4c2242ab8cc5195edbeb694', 'attr-6e51d6a3d90b6a3243d38e6d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a4c2242ab8cc5195edbeb694', 'attr-fc0e1b7a7a0857c97097684a');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a4c2242ab8cc5195edbeb694', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a4c2242ab8cc5195edbeb694', 'knowledge');

-- 088 · HippoRAG海马体启发检索框架 · themes: knowledge
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-82a9832aa2f4debf3c856355', 'HippoRAG海马体启发检索框架', 'technology', '2024-05-23', 'HippoRAG 受海马体索引理论启发，用大模型构建知识图谱式长期记忆，再结合个性化 PageRank 做单次多跳检索，把分散证据沿实体关系汇聚。它以较低成本提升多跳问答与知识整合，并支持持续更新记忆。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-82a9832aa2f4debf3c856355', 'attr-a3e690053061793bb12ad4c3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-82a9832aa2f4debf3c856355', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-82a9832aa2f4debf3c856355', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-82a9832aa2f4debf3c856355', 'attr-6e51d6a3d90b6a3243d38e6d');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-82a9832aa2f4debf3c856355', 'knowledge');

-- 089 · LightRAG轻量图检索 · themes: knowledge
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-5a75b737a15b5fdfc78408ae', 'LightRAG轻量图检索', 'technology', '2024-10-08', 'LightRAG 用图结构表示文档中的实体与关系，并把索引组织为低层具体实体与高层主题概念，支持双级检索以同时回答细节与全局问题。它强调轻量、快速与增量更新，推动 GraphRAG 方案降低成本。', 65, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a75b737a15b5fdfc78408ae', 'attr-a3e690053061793bb12ad4c3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a75b737a15b5fdfc78408ae', 'attr-0071e48609dfd9e6a2f62b99');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a75b737a15b5fdfc78408ae', 'attr-6e51d6a3d90b6a3243d38e6d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-5a75b737a15b5fdfc78408ae', 'attr-398d6ce7b104a36002c68e7a');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-5a75b737a15b5fdfc78408ae', 'knowledge');

-- 090 · GitHub Copilot · themes: coding
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'GitHub Copilot', 'product', '2021-06-29', 'GitHub 与 OpenAI 基于 Codex 推出的 AI 结对程序员，从函数补全的编辑器扩展发展到聊天、代码审查与自主编程智能体。它把大模型能力嵌入开发者既有工作流，是生成式 AI 最早实现大规模商业化的产品之一。', 84, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'attr-c0b0109d9439de57fe3cf03a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'attr-9623c1ece5cf9eac8c087030');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'attr-7deb7a951ec3b81573a7bf1e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'attr-ae387fbb19886f5517665faf');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-35956d8f1d80dd7faa2ee23f', 'coding');

-- 091 · Replit Agent · themes: coding, agents
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'Replit Agent', 'product', '2024-09-10', 'Replit 在其云端集成开发环境中推出的应用构建智能体，可根据自然语言规划项目、配置依赖与环境、编写并运行代码、调试并部署应用。它将自然语言到可运行软件的流程收拢到一个浏览器内的云开发平台。', 66, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'attr-53b69ef92c836777382b9551');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'attr-31a85e22a24a7a4fba06c2c6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'attr-33d4a64ef7f21f7854d378b5');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'attr-6c5e11d2e93c7349d232b9c8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-f63f7868958803d7caa6d83d', 'coding');

-- 092 · StarCoder代码大模型 · themes: coding, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'StarCoder代码大模型', 'product', '2023-05-04', 'BigCode 社区开源的代码大语言模型，基于许可宽松的源码与大量 GitHub 问题、提交、Jupyter 数据训练，采用填充中间段目标并支持长上下文。它推动代码生成模型的数据治理、开放评测与开源生态。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'attr-c8c4234c7926fb99f4d16f65');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'attr-5cacfe0b269002f46672f388');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-96c6f5a92f429d4ac603c330', 'coding');

-- 093 · Code Llama · themes: coding, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'Code Llama', 'product', '2023-08-24', 'Meta 基于 Llama 2 推出的代码大模型家族，在代码语料上继续预训练并提供基础、Python 专用与指令微调版本，支持填充中间段与长上下文。它开放的权重和多种尺寸成为本地代码助手与程序合成研究的重要基座。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'attr-5cacfe0b269002f46672f388');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a0da4c896483b78d91c01d88', 'coding');

-- 094 · AlphaCode竞赛编程模型 · themes: coding, reasoning, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'AlphaCode竞赛编程模型', 'product', '2022-02-08', 'DeepMind 的 AlphaCode 面向竞赛编程，大规模采样候选程序，再通过示例测试过滤、聚类去重与排序选出少数提交，在真实编程竞赛中达到人类选手中等水平。它展示了规模化采样与验证结合的程序合成路线。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'attr-2b6e51bec93e86c1950d5efb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'attr-5cacfe0b269002f46672f388');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'attr-6caf74c29b5fdb8585018845');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'attr-80563e9a111679ffbf32460a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'reasoning');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-029a8c6055d1c69bca704e9f', 'coding');

-- 095 · vLLM高吞吐大模型推理引擎 · themes: infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-d7226c409be1b4c576e152c2', 'vLLM高吞吐大模型推理引擎', 'product', '2023-09-12', '源自加州大学伯克利分校的开源大模型服务引擎，以 PagedAttention 管理 KV 缓存，并结合连续批处理、前缀缓存与多种硬件后端，大幅提升吞吐与显存利用率。它提供兼容 OpenAI 的接口，已成为生产部署与评测的常用基础设施。', 76, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d7226c409be1b4c576e152c2', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d7226c409be1b4c576e152c2', 'attr-4dc69fae4535aa426358a0dd');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d7226c409be1b4c576e152c2', 'attr-88bae852b1b5b5f853d059da');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d7226c409be1b4c576e152c2', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d7226c409be1b4c576e152c2', 'attr-e3c5ba51dba85ab0c990db5e');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-d7226c409be1b4c576e152c2', 'infra');

-- 096 · PagedAttention分页注意力 · themes: infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a5c17d0784db13d111045c36', 'PagedAttention分页注意力', 'technology', '2023-09-12', '借鉴操作系统虚拟内存分页，把注意力键值缓存切分为可按需分配的固定大小块，并通过块表拼接逻辑序列。它几乎消除 KV 缓存内部与外部碎片，支持共享前缀，使大模型服务批处理并发显著提高。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a5c17d0784db13d111045c36', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a5c17d0784db13d111045c36', 'attr-26e1d998f3c3d40adf911c67');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a5c17d0784db13d111045c36', 'attr-e0787d272a439bb74b762d96');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a5c17d0784db13d111045c36', 'attr-f6bb6a6d43b07f4783380c3c');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a5c17d0784db13d111045c36', 'attr-4dc69fae4535aa426358a0dd');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a5c17d0784db13d111045c36', 'infra');

-- 097 · SGLang结构化语言模型推理框架 · themes: infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-9d94556e9ba367be73cfb9af', 'SGLang结构化语言模型推理框架', 'product', '2023-12-12', 'SGLang 是面向大模型程序的高效推理框架，提供便于编排多轮调用、分支与并行生成的前端语言，并在运行时用 RadixAttention 复用前缀缓存、加速结构化输出。它特别关注智能体、工具调用与受约束解码场景。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9d94556e9ba367be73cfb9af', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9d94556e9ba367be73cfb9af', 'attr-4dc69fae4535aa426358a0dd');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9d94556e9ba367be73cfb9af', 'attr-976f65320fdbb2f608616ce3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9d94556e9ba367be73cfb9af', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9d94556e9ba367be73cfb9af', 'attr-2cdfb6c2d97e750050af7ef5');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9d94556e9ba367be73cfb9af', 'infra');

-- 098 · Continuous Batching连续批处理 · themes: infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-33d0578ce157da5887cdbc25', 'Continuous Batching连续批处理', 'technology', '2022-07-01', '连续批处理把批调度粒度从整条请求细化到单个解码迭代，已完成或新到达的请求可在每步动态加入与退出批次。它解决自回归生成长度差异导致的 GPU 空转，是现代大模型推理引擎提升吞吐的核心调度技术。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-33d0578ce157da5887cdbc25', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-33d0578ce157da5887cdbc25', 'attr-4dc69fae4535aa426358a0dd');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-33d0578ce157da5887cdbc25', 'attr-e3c5ba51dba85ab0c990db5e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-33d0578ce157da5887cdbc25', 'attr-a919b4a6cdd925a97e969ae3');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-33d0578ce157da5887cdbc25', 'infra');

-- 099 · llama.cpp本地大模型推理引擎 · themes: infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-2d6f6e2db7b9064823f2f9b4', 'llama.cpp本地大模型推理引擎', 'product', '2023-03-10', 'Georgi Gerganov 发起的 C/C++ 推理引擎，以 GGML 与 GGUF 低比特量化让 LLaMA 系模型可在 CPU、Apple Silicon、消费级 GPU 及边缘设备本地运行。它带动了本地优先的大模型应用与隐私部署生态。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d6f6e2db7b9064823f2f9b4', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d6f6e2db7b9064823f2f9b4', 'attr-a22824d50c5fabcf277cf467');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d6f6e2db7b9064823f2f9b4', 'attr-00337646bb399b2abd588064');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d6f6e2db7b9064823f2f9b4', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d6f6e2db7b9064823f2f9b4', 'attr-cedb1bac7efcd7db47e9f2f2');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-2d6f6e2db7b9064823f2f9b4', 'infra');

-- 100 · MLA多头潜在注意力 · themes: infra, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'MLA多头潜在注意力', 'technology', '2024-05-07', 'Multi-head Latent Attention 把各注意力头的键和值联合投影到低秩潜在向量并缓存该压缩表示，同时采用解耦旋转位置编码保持效果。它显著降低 KV 缓存与推理成本，是 DeepSeek-V2、V3 高效长上下文架构的关键。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'attr-6f7ac1823da81d2e52d1a154');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'attr-e0787d272a439bb74b762d96');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'attr-26e1d998f3c3d40adf911c67');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-c7e2a103040a7bd1ea4da036', 'infra');

-- 101 · LLM.int8()大模型量化方法 · themes: infra
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-612f2a2599221daed4ba0405', 'LLM.int8()大模型量化方法', 'technology', '2022-08-15', 'LLM.int8() 发现超大模型存在少数极端离群特征，因此把其对应的矩阵乘保留为 16 位，其余绝大多数计算用 8 位整数完成，实现几乎无损的推理内存压缩。它让十亿级模型无需重新训练即可在消费级硬件上部署。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-612f2a2599221daed4ba0405', 'attr-00337646bb399b2abd588064');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-612f2a2599221daed4ba0405', 'attr-925733dafd743699fa174093');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-612f2a2599221daed4ba0405', 'attr-c064fbca9d9de8dd9bb06249');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-612f2a2599221daed4ba0405', 'attr-398d6ce7b104a36002c68e7a');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-612f2a2599221daed4ba0405', 'infra');

-- 102 · Megatron-LM张量并行训练框架 · themes: infra, training, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'Megatron-LM张量并行训练框架', 'technology', '2019-09-17', 'NVIDIA 提出面向 Transformer 的层内模型并行方法，把自注意力与多层感知机矩阵按行或列切分到多卡，只需少量点对点通信即可训练数十亿参数模型。它奠定了大规模基础模型分布式训练系统的重要技术路线。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'attr-8d4321d936320802386311d2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'attr-c2fb788c7deedbeaa296e424');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'attr-51d7cfe10f859fa4fb64a11b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'attr-d85fda20a6d8d37d1c1490fc');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'training');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-0a46f9956f52d8795aca71d9', 'infra');

-- 103 · ZeRO零冗余优化器 · themes: infra, training
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'ZeRO零冗余优化器', 'technology', '2019-10-04', 'ZeRO 在数据并行进程间切分优化器状态、梯度与模型参数，消除各卡重复保存带来的显存冗余，并可随阶段逐层释放更多显存。它是 DeepSpeed 的核心，让万亿参数级模型的分布式训练在有限显卡上成为可能。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'attr-9fbf261b62c1d7c00db73afb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'attr-1f8018343c8f002752d1e1c9');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'attr-aaa8672ccf74c45c52623f3d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'attr-050a3f4c5bc39feeb103f3fa');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'training');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-271b0d7c48dcca6f45d72a38', 'infra');

-- 104 · NeRF神经辐射场 · themes: spatial, generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-ba80b702c8c88f92a3c72a5c', 'NeRF神经辐射场', 'technology', '2020-03-19', 'Neural Radiance Fields 用多层感知机把三维坐标与观察方向映射为颜色和体密度，并通过可微体渲染从多视角二维图像优化隐式场景表示。它能合成照片级新视角，开启神经渲染、三维重建与生成式空间内容的研究热潮。', 82, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ba80b702c8c88f92a3c72a5c', 'attr-4895a0766c523c8bb0af73d2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ba80b702c8c88f92a3c72a5c', 'attr-4cfd903ef67a438574939d8d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ba80b702c8c88f92a3c72a5c', 'attr-74239c3b8bf59768ebd302d0');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ba80b702c8c88f92a3c72a5c', 'attr-3c9a7e663d583d956d6d59c6');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ba80b702c8c88f92a3c72a5c', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ba80b702c8c88f92a3c72a5c', 'generation');

-- 105 · 3D Gaussian Splatting三维高斯泼溅 · themes: spatial, generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-729efde403eb265b6bd94fac', '3D Gaussian Splatting三维高斯泼溅', 'technology', '2023-08-08', '用大量可学习的各向异性三维高斯显式表示场景，再通过可微光栅化快速投影合成图像，并结合自适应密度控制优化几何与外观。它实现高质量实时新视角渲染，迅速成为三维/四维重建、数字孪生与世界模型的重要表示。', 80, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-729efde403eb265b6bd94fac', 'attr-4895a0766c523c8bb0af73d2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-729efde403eb265b6bd94fac', 'attr-d2b7134bfe01b4d124e1b8af');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-729efde403eb265b6bd94fac', 'attr-4cfd903ef67a438574939d8d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-729efde403eb265b6bd94fac', 'attr-6091cb58f7fefea5dafc7190');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-729efde403eb265b6bd94fac', 'attr-dc52cb279253e294307f1f35');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-729efde403eb265b6bd94fac', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-729efde403eb265b6bd94fac', 'generation');

-- 106 · PointNet点云深度学习 · themes: spatial, perception
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-9321b196af0b1a96b89c0f73', 'PointNet点云深度学习', 'technology', '2016-12-02', 'PointNet 直接以无序点云为输入，对每个点应用共享多层感知机，再用对称最大池化聚合全局特征，从而天然对点排列不变。它为点云分类、部件分割与三维场景理解提供统一深度网络，是三维视觉的经典基础。', 71, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9321b196af0b1a96b89c0f73', 'attr-a46c8b6310b2deb6ef5b3f63');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9321b196af0b1a96b89c0f73', 'attr-67f42c4b87ce70079a884c7e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9321b196af0b1a96b89c0f73', 'attr-505bd12938815abc8b94478e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-9321b196af0b1a96b89c0f73', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9321b196af0b1a96b89c0f73', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-9321b196af0b1a96b89c0f73', 'perception');

-- 107 · Dreamer世界模型 · themes: spatial
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-be3f90d4b5d4e72d056f0f42', 'Dreamer世界模型', 'technology', '2019-12-03', 'Dreamer 是模型强化学习智能体，利用世界模型把高维图像观测压缩为潜在状态，在想象中预测未来轨迹并学习行动策略。它证明仅从像素重建学习 Latent World Model 可以显著提升样本效率，是通用智能体研究的重要路线。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-be3f90d4b5d4e72d056f0f42', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-be3f90d4b5d4e72d056f0f42', 'attr-2a8bdad2e969732694f97724');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-be3f90d4b5d4e72d056f0f42', 'attr-130e88344ed6d9687d04f6e1');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-be3f90d4b5d4e72d056f0f42', 'attr-ae8f9598baab07df3f20ecda');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-be3f90d4b5d4e72d056f0f42', 'spatial');

-- 108 · JEPA联合嵌入预测架构 · themes: spatial, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-56e4180d06821b787880b441', 'JEPA联合嵌入预测架构', 'concept', '2022-06-27', 'Joint Embedding Predictive Architecture 由 Yann LeCun 提出，主张在抽象表示空间预测被遮挡或未来的表征，而不是重建每个像素细节，并通过能量函数评分兼容性。它是自监督学习与 V-JEPA 等世界模型路线的理论框架。', 71, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-56e4180d06821b787880b441', 'attr-501541f4a9e2c6b4f2891007');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-56e4180d06821b787880b441', 'attr-3c0f78c9af1ebe231e730a88');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-56e4180d06821b787880b441', 'attr-23f4c648f233a6cb484f6841');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-56e4180d06821b787880b441', 'attr-4ca303a3bf7ddf7be8652031');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-56e4180d06821b787880b441', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-56e4180d06821b787880b441', 'foundation');

-- 109 · DreamFusion文生三维模型 · themes: spatial, generation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'DreamFusion文生三维模型', 'technology', '2022-09-29', 'DreamFusion 提出分数蒸馏采样，把预训练二维扩散模型的评分先验蒸馏到可微三维表示如 NeRF 中，仅凭文本即可优化生成多视角一致的三维对象。它证明无需三维训练数据也能借用二维生成先验，开启文生3D研究浪潮。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'attr-97b787fb34cca567659d629b');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'attr-151014a3ae7fe440df23dcf4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'attr-5a450e54f50243d40aa9b1c9');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'attr-942d6441cd23a218ff740e23');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-12f4b2bc70eeeff86d5efb7d', 'generation');

-- 110 · RT-1机器人变换器 · themes: embodied, foundation, multimodal
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'RT-1机器人变换器', 'product', '2022-12-13', 'Robotics Transformer 1 用大规模模仿学习训练单一 Transformer 策略，在真实厨房环境中从图像历史和自然语言指令输出离散动作 token。它证明数据规模、模型容量与高效架构可把机器人多任务泛化提升到新水平。', 75, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'attr-855cd2f8c5923e6b88180ca9');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'embodied');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-676cbdc810023ceaf3c18a20', 'foundation');

-- 111 · RT-2视觉语言动作模型 · themes: embodied, multimodal, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'RT-2视觉语言动作模型', 'product', '2023-07-28', 'RT-2 把机器人动作表示为文本 token，与视觉语言预训练数据联合微调，使网页知识与视觉语言推理直接迁移到真实机器人控制。它展示了语义概念、常识与指令泛化可以涌现到动作输出，是 VLA 路线的里程碑。', 78, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'attr-2b6e51bec93e86c1950d5efb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'attr-63ca0bcf6ce14f4735a2c3e7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'embodied');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-23e6ce60647e5e156053f47c', 'foundation');

-- 112 · OpenVLA开源视觉语言动作模型 · themes: embodied, foundation, multimodal
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-6a76da93b6df032928704a7f', 'OpenVLA开源视觉语言动作模型', 'product', '2024-06-13', 'OpenVLA 是约七十亿参数的开源视觉语言动作模型，融合 DINOv2、SigLIP 视觉编码与 Llama 2 语言主干，在近百多万条真实机器人示教上训练。它支持单模型多任务操作并可用 LoRA 适配新机器人，推动开放具身基础模型研究。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'attr-63ca0bcf6ce14f4735a2c3e7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'embodied');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-6a76da93b6df032928704a7f', 'foundation');

-- 113 · Octo通用机器人策略模型 · themes: embodied, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'Octo通用机器人策略模型', 'product', '2024-05-20', 'Octo 是 UC Berkeley 等机构开源的通用机器人策略，基于 Transformer 与扩散动作头，在 Open X-Embodiment 的八十万条轨迹上多任务训练。它通过可插拔观测与动作 tokenizer 灵活适配新传感器、新机器人和新任务。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'attr-361b904b27614818f00b146a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'attr-77dc661354c6302de54d0de7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'attr-a56ed6c897131819544a54d8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'embodied');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e09d5a441c73b69a2bb46004', 'foundation');

-- 114 · MuJoCo物理仿真引擎 · themes: embodied, spatial
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'MuJoCo物理仿真引擎', 'product', '2021-10-18', 'MuJoCo 是面向机器人、控制与强化学习的物理引擎，以优化的接触动力学、铰接体建模与稳定快速仿真著称。DeepMind 于 2021 年将其免费开放、2022 年开源后，它成为连续控制、机器人学习与灵巧操作研究最重要的仿真基础设施之一。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'attr-2b6e51bec93e86c1950d5efb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'attr-c89279436dafec3f9317104a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'attr-2a8bdad2e969732694f97724');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-cac705a9fff52ff04911cbc0', 'embodied');

-- 115 · Habitat具身智能仿真平台 · themes: embodied, spatial, evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a39193c290880aa167f8cc01', 'Habitat具身智能仿真平台', 'product', '2019-04-02', 'Habitat 是 Meta AI 等推出的高性能具身智能仿真平台，提供照片级真实三维室内场景、传感器模拟、模块化任务与基准，可每秒渲染数千帧训练导航与重排智能体。它降低了具身任务研究对真实机器人和物理场地的依赖。', 66, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'attr-32e4bc02a7ccf34d72692db7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'attr-d70d5a7909ed5910fbc67667');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'spatial');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'embodied');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a39193c290880aa167f8cc01', 'evaluation');

-- 116 · SayCan语言规划机器人 · themes: embodied, agents, reasoning
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'SayCan语言规划机器人', 'product', '2022-04-04', 'SayCan 把大语言模型生成的任务步骤建议与机器人技能可行性打分相乘，让语言先验只选择当下环境可执行的技能，并逐步重新规划。它在真实厨房完成数百步长程指令，清晰展示了语言模型与具身行动的策略结合。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'attr-423614833cbdcee4c5d05f43');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'embodied');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'reasoning');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-4f7577f37ac2c75113e03f8d', 'agents');

-- 117 · PaLM-E具身多模态模型 · themes: embodied, multimodal, foundation, perception
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'PaLM-E具身多模态模型', 'product', '2023-03-06', 'PaLM-E 是 Google 的具身多模态语言模型，把机器人传感器状态、视觉与其他连续观测编码为 token 与文本一起送入大模型，可完成移动操作规划、视觉问答与图像描述。它证明具身数据与多模态数据联合训练能产生正向迁移。', 74, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'attr-bbdefa2950f49882f295b128');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'attr-ca946d05cc8d1985bcb5cb58');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'attr-7793ba1ad02f2d82e91cebd7');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'attr-38ef0a25bc001bb4f51545d8');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'attr-3ca2e519a49d875df45732e8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'embodied');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'multimodal');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'perception');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-77834aab2e9e893d559ffdf8', 'foundation');

-- 118 · MMLU大规模多任务语言理解 · themes: evaluation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'MMLU大规模多任务语言理解', 'technology', '2020-09-07', 'MMLU 覆盖 STEM、人文、社会科学与专业领域共五十七个学科的选择题，以少样本设置测量语言模型的多任务知识与推理泛化。它长期是通用大模型的事实标准评测之一，也引发对数据污染和基准饱和的反思。', 82, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'attr-e0f895872d65b2528feec973');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'attr-db87218d2ecdd3e66cabfe46');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-87ac02cb91fefeaf040d721e', 'evaluation');

-- 119 · BIG-bench大语言模型综合基准 · themes: evaluation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'BIG-bench大语言模型综合基准', 'technology', '2022-06-09', 'Beyond the Imitation Game Benchmark 由数百名研究者共同贡献二百余项多样任务，系统探查大模型能力边界、社会偏见与局限。其 BIG-bench Hard 子集聚焦需要多步推理的困难任务，是协作式基准构建的代表。', 73, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'attr-0c4d01e81bb3d1fd0dc4a0b4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'attr-0d5a011050205b392ce21075');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-718ecaee1fd5959dea3b259b', 'evaluation');

-- 120 · HELM整体语言模型评估 · themes: evaluation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'HELM整体语言模型评估', 'technology', '2022-11-16', 'Holistic Evaluation of Language Models 在准确率之外系统测量鲁棒性、校准、公平性、偏见、毒性、效率与隐私等多维指标，覆盖多场景并统一比较众多模型。它发布了开放评测框架与结果，倡导透明可复现的整体评估。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'attr-de19c97d557a0e8a8cb2eb07');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-12409dcfb7b16c474ea97353', 'evaluation');

-- 121 · HumanEval代码生成评测 · themes: evaluation, coding
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'HumanEval代码生成评测', 'technology', '2021-07-07', 'OpenAI 在 Codex 论文中提出的代码评测包含一百六十四个手写 Python 函数题，以隐藏单元测试和 pass@k 衡量功能正确性。它取代单纯文本相似度，成为代码大模型与编程助手最经典的执行式基准之一。', 80, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'attr-5cacfe0b269002f46672f388');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'attr-7d3194f79e645c42e4396dda');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'attr-9623c1ece5cf9eac8c087030');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'coding');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-b8a703944e7b27a8da7715e4', 'evaluation');

-- 122 · TruthfulQA真实性问答基准 · themes: evaluation, language
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'TruthfulQA真实性问答基准', 'technology', '2021-09-08', 'TruthfulQA 设计八百一十七个跨三十八个主题的问题，刻意诱发人类常见的误解、阴谋论与虚假陈述，同时测量真实性与信息量。它揭示模型规模增大并不自动带来真实性，是幻觉与校准研究的重要基准。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'attr-85ba6b99db8085293fa2893d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-fd9d13918e194745763fe4f8', 'evaluation');

-- 123 · HarmBench有害行为基准 · themes: evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-4a6c4a17aa014845cefc856e', 'HarmBench有害行为基准', 'technology', '2024-02-06', 'HarmBench 是面向大模型与多模态模型的标准化红队评测框架，覆盖数百种有害行为、多种攻击方法与防御手段，并以统一分类器评估攻击成功率。它提升了越狱与安全对齐研究的可比性和可复现性。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4a6c4a17aa014845cefc856e', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4a6c4a17aa014845cefc856e', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4a6c4a17aa014845cefc856e', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4a6c4a17aa014845cefc856e', 'attr-0d3bf7bd70cc3d1d8f2abdbb');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4a6c4a17aa014845cefc856e', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-4a6c4a17aa014845cefc856e', 'evaluation');

-- 124 · JailbreakBench越狱基准 · themes: evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-d46b2532cc842b72c5aa5aed', 'JailbreakBench越狱基准', 'technology', '2024-03-28', 'JailbreakBench 为语言模型越狱鲁棒性建立开放、可复现的基准：包含一百种有害行为、标准化攻击实现、对抗提示数据集、统一裁判与排行榜。它为比较不同红队攻击与防御提供了公共实验底座。', 65, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d46b2532cc842b72c5aa5aed', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d46b2532cc842b72c5aa5aed', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d46b2532cc842b72c5aa5aed', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d46b2532cc842b72c5aa5aed', 'attr-bd168d2f02fe220eb62f5bf0');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-d46b2532cc842b72c5aa5aed', 'attr-048f6248e0a8ec110ae9d1fc');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-d46b2532cc842b72c5aa5aed', 'evaluation');

-- 125 · AgentBench智能体基准 · themes: evaluation, agents
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'AgentBench智能体基准', 'technology', '2023-08-07', 'AgentBench 把大语言模型作为智能体，在操作系统、数据库、代码、网页、知识图谱与游戏等八个交互环境中评测持续决策与任务完成。它揭示了闭源商业模型与开源模型作为智能体的显著差距及训练改进空间。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'attr-058fb8a628032ab3597f08d0');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-a6e4b432a1fdfc6d8c58fede', 'evaluation');

-- 126 · WebArena真实网页环境基准 · themes: evaluation, agents
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'WebArena真实网页环境基准', 'technology', '2023-07-25', 'WebArena 构建可自托管的真实网站与工具环境，让网页智能体执行购物、论坛、软件开发和地图等长程任务，并以功能正确性验证结果。它兼顾真实感与可复现性，是评估浏览器与计算机使用智能体的重要基准。', 70, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'attr-4b5e57f6eb2f42b9039b3d1e');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'attr-19c7d15eeb55bd8a252e126d');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-e06439392c5405e17fc0e0c2', 'evaluation');

-- 127 · Tau-bench工具智能体基准 · themes: evaluation, agents, skills
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'Tau-bench工具智能体基准', 'technology', '2024-06-17', 'Tau-bench 在零售与航空等真实业务场景中评估工具—智能体—用户的多轮交互，不仅检查任务结果，还要求遵守公司政策、正确处理异常并可靠重复。它强调工具使用的规则合规性与 pass^k 一致性，是智能体可靠性的代表基准。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'attr-8c70b25cbbbe8e7935bbc705');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'attr-f04b4375ca0f35d4dd258346');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'attr-819bb986f4199f141bc48a85');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'agents');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'skills');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-ee9ea0ad3fe84dd8c7d657aa', 'evaluation');

-- 128 · LongBench长文本理解基准 · themes: evaluation, language, knowledge
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'LongBench长文本理解基准', 'technology', '2023-08-28', 'LongBench 是首个中英双语多任务长上下文基准，覆盖单文档问答、多文档问答、摘要、检索、代码与少样本学习等任务，平均输入从数千到数万词。它揭示长上下文模型在真实长输入上的能力不均衡，推动长文本评测发展。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'attr-0e89820860c342f2c7ec694d');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'attr-b416151cf691c49e9a1addad');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'attr-e8dce61dc1fac63eb6b7fd91');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'language');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'knowledge');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-957f9d7a541bd1808993f15b', 'evaluation');

-- 129 · RAGAS检索增强生成评估框架 · themes: evaluation, knowledge
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-625e25da0d65f4fdcc47ca9e', 'RAGAS检索增强生成评估框架', 'technology', '2023-09-26', 'RAGAS 面向检索增强生成管线，提出忠实度、回答相关性、上下文相关性、上下文精确率与召回率等指标，并支持自动合成测试集。它可在缺少人工标注时系统诊断检索与生成两阶段的质量，是 RAG 评估的常用开源工具。', 69, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-625e25da0d65f4fdcc47ca9e', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-625e25da0d65f4fdcc47ca9e', 'attr-a3e690053061793bb12ad4c3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-625e25da0d65f4fdcc47ca9e', 'attr-177a7ea3611fe6b138557dea');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-625e25da0d65f4fdcc47ca9e', 'attr-1ae64990e804a162b3728158');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-625e25da0d65f4fdcc47ca9e', 'knowledge');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-625e25da0d65f4fdcc47ca9e', 'evaluation');

-- 130 · Red Teaming红队测试 · themes: evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-2d27fc682003575a34ad8671', 'Red Teaming红队测试', 'concept', '2022-02-07', '红队测试通过模拟攻击者、对抗性用户或自动生成模型，系统探查语言模型的有害输出、越狱、偏见与安全边界。它从安全工程引入生成式 AI 生命周期，成为模型发布、护栏设计与持续监控的重要环节。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d27fc682003575a34ad8671', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d27fc682003575a34ad8671', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d27fc682003575a34ad8671', 'attr-d16a6dcc5de7a8b85220cc79');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-2d27fc682003575a34ad8671', 'attr-47ccb97a79f5a2bff2713968');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-2d27fc682003575a34ad8671', 'evaluation');

-- 131 · EU AI Act欧盟人工智能法案 · themes: evaluation, industry
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'EU AI Act欧盟人工智能法案', 'concept', '2024-03-13', '欧盟人工智能法案建立基于风险分级的横向监管框架，禁止不可接受风险的用途，并对高风险系统、通用人工智能模型与透明度提出分层义务。它是全球首部全面监管 AI 的成文法，深刻影响企业产品合规、模型治理与市场准入。', 72, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'attr-383b6630e8241d34d54bfd68');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'attr-b11f203e8e6ce90d0ab5a01a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'attr-29a3e14798aa2363dc0ca5d6');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'evaluation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-12d78d3b2d6d1b9feb721c76', 'industry');

-- 132 · NIST AI RMF人工智能风险管理框架 · themes: evaluation, industry
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-3a13418a4185f75347484244', 'NIST AI RMF人工智能风险管理框架', 'concept', '2023-01-26', '美国国家标准与技术研究院发布的 AI 风险管理框架，以 govern、map、measure、manage 四职能帮助组织把风险管理嵌入 AI 全生命周期，并定义可信赖 AI 的效度、安全、公平与问责等特征。它被广泛用作企业治理与生成式 AI 风险实践的共同语言。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3a13418a4185f75347484244', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3a13418a4185f75347484244', 'attr-47ac95fd8f8738cd3c763ae4');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3a13418a4185f75347484244', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3a13418a4185f75347484244', 'attr-5fc90ab335783816990ffd96');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-3a13418a4185f75347484244', 'attr-0b21aaddae93d0233f598f4d');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3a13418a4185f75347484244', 'evaluation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-3a13418a4185f75347484244', 'industry');

-- 133 · Model Cards模型卡 · themes: evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-4196b373f0ac78e2d327e957', 'Model Cards模型卡', 'technology', '2018-10-05', 'Model Cards 是随机器学习模型发布的标准化文档，说明预期用途、适用与不适用场景、性能指标、评估数据、伦理考量与维护信息。它把模型透明度与问责带入实际发布流程，是算法治理、采购审查与模型注册的基础工具。', 67, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4196b373f0ac78e2d327e957', 'attr-caf9f906b16a91cb0160c50a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4196b373f0ac78e2d327e957', 'attr-f45b59736bd986bf72c5aab6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4196b373f0ac78e2d327e957', 'attr-efe77b201dc216c0edf435a2');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4196b373f0ac78e2d327e957', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-4196b373f0ac78e2d327e957', 'attr-0b21aaddae93d0233f598f4d');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-4196b373f0ac78e2d327e957', 'evaluation');

-- 134 · Datasheets for Datasets数据表 · themes: evaluation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-80a451525fe3b590ace4c61d', 'Datasheets for Datasets数据表', 'technology', '2018-03-23', 'Datasheets for Datasets 为训练与评测数据集提出结构化说明书，记录采集动机、组成、标注流程、推荐用途、分布、维护与隐私考虑。它把数据来源与偏差从隐含假设变成可审计文档，是负责任 AI 与数据治理的基础实践。', 65, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80a451525fe3b590ace4c61d', 'attr-caf9f906b16a91cb0160c50a');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80a451525fe3b590ace4c61d', 'attr-714284abfa95a1447d7c3455');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80a451525fe3b590ace4c61d', 'attr-f45b59736bd986bf72c5aab6');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-80a451525fe3b590ace4c61d', 'attr-bf9422a2a04aad2180fad091');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-80a451525fe3b590ace4c61d', 'evaluation');

-- 135 · Llama Guard安全审核模型 · themes: evaluation, foundation
INSERT OR IGNORE INTO kg_entries (id, name, category, appeared_on, summary, importance, created_at, updated_at) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'Llama Guard安全审核模型', 'product', '2023-12-12', 'Llama Guard 是 Meta 基于指令微调 Llama 2 构建的安全审核模型，可对用户输入与助手输出按风险分类法判别并标记有害内容，并允许开发者自定义策略。它把安全护栏做成可部署的轻量模型，后续版本扩展到多模态与多语言。', 68, '2026-12-29T15:00:00.000Z', '2026-12-29T15:00:00.000Z');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'attr-ea3bd73e2b506e00527232b3');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'attr-856e8bd358ece398c72f1003');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'attr-5dc897f81321d2bafc2dc70f');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'attr-442e56863b7e9cf893fd1d13');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'attr-17c27200a8205ccd632c1580');
INSERT OR IGNORE INTO kg_entry_attributes (entry_id, attribute_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'attr-9caff5d2d21a7379826f5ad8');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'foundation');
INSERT OR IGNORE INTO kg_entry_themes (entry_id, theme_id) VALUES ('kg-t-331b405d68c3daa729d68f8a', 'evaluation');
