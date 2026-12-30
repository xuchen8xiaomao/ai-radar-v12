# 沙丘AI学院 · 首屏模块

这是 AI Radar 网站默认首屏的独立功能目录。它以 React + Three.js 原生接入，不使用 iframe、不依赖外部图片/CDN，也不把场景逻辑写进主站 `main.tsx`。

## 文件职责

| 文件 | 职责 | 常见修改 |
|---|---|---|
| [`academy-content.ts`](academy-content.ts) | **首屏唯一内容源**：名称、标识、顶栏四页入口、首屏说明、标注文案与锚点、热点动作、提示语、加载/降级文案、无障碍描述 | 改文案、改标注、调整热点位置与目标面板 |
| [`DuneAcademyLanding.tsx`](DuneAcademyLanding.tsx) | 首屏 React 外壳：挂载 Canvas、顶栏四页导航、底部外观/室内/标注控件、键盘、页面标题与滚动恢复、懒加载 QA 接口 | 改交互逻辑、接入新控件、替换数据来源 |
| [`academy.css`](academy.css) | 全部限定在 `.dune-academy` 下的样式；顶栏四页导航、底部控件、标注与可点击热点样式 | 改视觉、响应式、顶栏布局 |
| [`scene/`](scene/) | 独立的 3D 场景实现（Three.js/R3F），可整体替换或扩展 | 改模型、家具、灯光、材质、镜头、视角约束 |

`scene/` 内部：

- `domeConfig.js`：穹顶/开窗参数、外观/室内镜头预设及轨道约束、沙面安全净空。室内默认镜头在 **[0.2, 4.7, -5.95]**，FOV 64°，看向 [0.1, 2.2, -0.2]，可同时看到五张环绕办公桌。
- `layout.js`：**室内空间布局的唯一几何源**。`ROOM.table` 是圆形时间线台中心 [0.25, 0.45]；`DESKS` 定义五张办公桌的坐标与朝向；`FIGURES` 把人偶放到对应操作侧。
- `DomeArchitecture.jsx` / `Desert.jsx` / `sandField.js` / `rockTextures.js`：黑岩半球壳、正前方圆钝端横向长窗、沙丘高度场与材质。
- `Architecture.jsx`：时间线圆台、从圆台射向五张桌子的地面嵌线、观测大屏。**整组观测屏（`observation-wall`）右移 +3.3 m**，使三联屏中屏与穹顶/前窗中轴 X=0 对齐；背板、底座与两侧支架同步居中。
- `DomeInterior.jsx` / `Stations.jsx` / `KnowledgeDesks.jsx`：穹顶内部与五张工位。`Stations.jsx` 沿用沙盘、认知桌、校验台、野外桌与人偶；`KnowledgeDesks.jsx` 新增产品研究桌（单主屏+副屏、产品笔记、样本卡）与技术研究桌（双高屏+侧屏、带散热孔与状态灯的算力塔、技术手册与卷起的图纸）。
- `CameraRig.jsx`：外观与室内共用的交互镜头；外观有沙面防穿透硬限制，室内限制在穹顶内部。
- `Lighting.jsx`、`materials.js`、`geometry.js`、`noise.js`、`canvasTextures.js`、`WhiteboxScene.jsx`：灯光、材质、辅助几何、程序纹理、标注投影与场景组装。

> 标注文案、锚点和点击动作从 `academy-content.ts` 读取；场景文件只负责把它们投影到 3D 坐标并渲染成按钮。

## 五张办公桌的平面布局

五张桌子沿圆形时间线台**朝向窗户的一侧半环**分布，半径约 6.15–6.25 m，桌面朝向圆心；大屏所在的背面（−Z 一侧）完全留空，没有任何办公桌挡在大屏前。

| 角度（+X 轴起） | 世界坐标 X / Z | 工位 | 热点 |
|---|---|---|---|
| 0° | 6.40 / 0.45 | 认知桌（有人偶） | — |
| 45° | 4.67 / 4.87 | 证据校验台（有人偶） | — |
| 90° | 0.25 / 6.60 | **产品研究桌** | `07 知识沉淀：产品研究` |
| 135° | −4.17 / 4.87 | 野外桌（有人偶） | — |
| 180° | −5.90 / 0.45 | **技术研究桌** | `08 知识沉淀：技术研究` |

- 需要调整整组布局时只改 `layout.js` 的 `DESKS`：地面嵌线由它们自动生成，人偶位置随桌子计算。`KnowledgeDesks.jsx` 与原有三个工位以各自局部坐标建模，外层位置/旋转由 `DomeInterior.jsx` 按 `DESKS` 摆放。
- 第 08 号热点的文字锚点比桌面中心略向场景内侧（−4.5）收一点，仅为让长标签在默认室内取景中完整可见；对应家具仍在 −5.90 的桌位上。调整桌子时记得同步这个标注锚点。

## 可点击热点与路由

`AcademyAnnotation.action` 存在时，`WhiteboxScene.jsx` 用真实的 `<button>` 渲染该标注（带 ↗、hover/focus 样式）；没有 `action` 的纯说明标注仍是 `pointer-events: none` 的 `<div>`。点击按钮后通过 `onActivate(destination, { kind? })` → `DuneAcademyLanding` 的 `onNavigate` → 宿主 `main.tsx`。

| 室内标注 | 3D 锚点 | `action` | 打开的面板 |
|---|---|---|---|
| `05 AI时间线` | 圆台中心上方 | `{ destination: 'timeline' }` | 时间线 `#radar-timeline` |
| `06 情报总览` | 大屏左侧屏（世界 X≈−3.35） | `{ destination: 'overview' }` | 情报总览 `#radar-report` |
| `09 知识图谱` | 大屏右侧屏（世界 X≈+3.35） | `{ destination: 'knowledge' }` | 知识图谱 `#radar-knowledge` |
| `07 知识沉淀：产品研究` | 产品研究桌上方 | `{ destination: 'deposit', kind: 'product' }` | 知识沉淀「研究」面板，产品研究已选中 `#radar-deposit?panel=study&kind=product` |
| `08 知识沉淀：技术研究` | 技术研究桌上方 | `{ destination: 'deposit', kind: 'technology' }` | 知识沉淀「研究」面板，技术研究已选中 `#radar-deposit?panel=study&kind=technology` |

- 顶部四页导航与上述场景热点共用同一套 `onNavigate`；区别是 07/08 会带 `kind`，宿主用 `openDeposit('study', kind)` 预选研究方向（界面 `.kd-study-choice[aria-checked="true"]` 随之切换）。
- `02 横向长窗` 为室内场景结构说明，不跳转；外观标注 `01 半球穹顶`、`02 横向长窗`、`03 沙丘`、`04 室内` 也保持说明性质。
- 外形与室内说明文案、按钮提示等均在 `academy-content.ts`；`main.tsx` 只负责哈希路由和传入 `kind`。

## 路由接入（宿主：`../main.tsx`）

- 默认入口：`/`（无 hash）、`/#radar-academy`、`/#academy` → 沙丘AI学院首屏。
- 原四页路径保持不变：
  - 时间线 → `/#radar-timeline`
  - 情报总览 → `/#radar-report`
  - 知识沉淀 → `/#radar-deposit?panel=study&kind=product`（可由 07/08 热点带 `product` 或 `technology`）
  - 知识图谱 → `/#radar-knowledge`
- 旧 `/#intro` 仍指向时间线，避免旧链接失效。
- 首屏 `DuneAcademyLanding` 通过 `React.lazy` 单独分包；仅首屏下载 Three.js 场景包，现有四个资讯页面的主包不包含 3D 代码。
- 首屏不请求文章、来源接口；离开首屏后原数据加载逻辑照常运行。首屏激活时页面标题为“沙丘AI学院”，离开后恢复为“AI Radar”；body 滚动在首屏隐藏、离开恢复。
- 其它页面左上品牌链接回到 `/#radar-academy`。
- 四个功能页（时间线、情报总览、知识沉淀含全部子面板、知识图谱）共用顶栏右上角还有一个明确的 **「返回模型场景」** 按钮，与主题切换并排、位于最右侧。它由宿主 `main.tsx` 渲染，样式在 `../feature-return.css`；点击调用同一个 `openView('academy')`，回到 `/#radar-academy` 并恢复“沙丘AI学院”标题、滚动锁定与 3D 场景。窄屏下按钮仍保留完整文字，最窄 355px 以下主题按钮缩为图标以留出空间。

## 如何增补内容

1. **改文案/名称/标注锚点**：只改 `academy-content.ts`，无需碰 3D 代码。
2. **让一枚标注可点击**：在对应标注上加 `action: { destination, kind? }`；`destination` 必须是 `timeline | overview | deposit | knowledge`，`deposit` 的 `kind` 是 `product | technology`。新增目的地时需同时扩展 `AcademyDestination`、宿主 `openView` 路由与 `main.tsx` 的导航处理。
3. **调整布局或家具**：桌子位置/朝向改 `scene/layout.js` 的 `DESKS`；新工位模型可仿照 `KnowledgeDesks.jsx`，以局部坐标建模后在 `DomeInterior.jsx` 按 `DESKS` 摆位。改动后若有热点，需同步 `academy-content.ts` 的世界坐标锚点。
4. **接后端/CMS**：保持 `ACADEMY_CONTENT` 的字段形状，改用接口返回值驱动即可；标注仍沿用 `pos:[x,y,z]` 与可选 `action`。
5. **新增完整视图（例如第三机位）**：需要同时改 `AcademyView`、`academy-content.ts` 的 `views/labels`、`domeConfig.js` 与 `CameraRig.jsx`；这是场景能力扩展，不只是文案修改。

## 构建与实测

```powershell
cd apps/web
npm run build
npm run preview
```

- 2026-12-30：`tsc -b && vite build` 通过（仅 Vite 对懒加载 3D 包的 >500 kB 提示）。
- 主包约 399 kB（gzip 123.5 kB）；首屏独立 JS 约 1.05 MB（gzip 283.8 kB）；首屏 CSS 独立约 14.5 kB（gzip 3.6 kB）。Three.js 不在其它四页的初始下载中。
- Edge 无头在生产构建上实测：外观/室内可拖动旋转与缩放、标注显隐与文案正确；五张桌子沿窗前半环分布，大屏与中轴对齐；室内默认相机在穹顶内并仍有轨道约束。
- 六个顶栏入口原有流程继续可用；**六个场景点击入口全部实测通过**：顶栏四页 + 室内五个热点，其中 07/08 分别验证到达知识沉淀研究面板并预选产品研究 / 技术研究。品牌链接可返回学院首屏，标题与滚动恢复正确。
- 首屏加载本身无控制台错误、无 favicon 404、不调用文章/来源 API。测试中情报总览/知识图谱/知识沉淀原页面产生的 500 来自它们自己的后台 API，不属于首屏场景。
- 新增右上角「返回模型场景」：生产构建上从顶栏进入四个功能页分别点击该按钮，四次均回到 `/#radar-academy`，恢复标题“沙丘AI学院”、首屏说明与 3D Canvas；另由室内产品研究热点进入知识沉淀后点击返回也成功。原有主题切换仍在右上角可用；1440 至 320px 宽度检查品牌、居中导航、返回按钮与主题按钮互不重叠。
