/**
 * 沙丘AI学院首屏 —— 可编辑内容层
 * ------------------------------------------------------------------
 * 这里是首屏的品牌、顶栏导航、按钮、说明、标注与提示语的唯一内容源。
 * 修改文案、增加/调整视图内标注，只需改这个文件；渲染与镜头逻辑在 ./scene 中。
 * 之后若要接 CMS / API，可以保持同样的数据结构，只替换本文件的导出即可。
 */

export type AcademyDestination = 'timeline' | 'overview' | 'deposit' | 'knowledge';
export type AcademyResearchKind = 'product' | 'technology';
export type AcademyView = 'exterior' | 'interior';
export type AcademyLabelPosition = [number, number, number];

export type AcademyAnnotation = {
  id: string;
  name: string;
  en: string;
  /** 场景世界坐标，让标注锚定在模型上的具体位置。 */
  pos: AcademyLabelPosition;
  /** 带 action 的标注会显示为可点击热点，点击后交给宿主切换到对应面板。 */
  action?: { destination: AcademyDestination; kind?: AcademyResearchKind };
};

export const ACADEMY_CONTENT = {
  identity: {
    organization: 'AI RADAR',
    separator: '/',
    name: '沙丘AI学院',
    title: '沙丘AI学院',
    latin: 'DUNE AI ACADEMY',
  },
  previewBadge: {
    label: '场景预览',
    en: 'LIVE SCENE',
  },
  /** 顶部保留原网站的四个页面入口；点击后交给宿主应用的 onNavigate 处理路由。 */
  navigation: {
    ariaLabel: 'AI Radar 主要页面',
    items: [
      { destination: 'timeline' as AcademyDestination, label: '时间线' },
      { destination: 'overview' as AcademyDestination, label: '情报总览' },
      { destination: 'deposit' as AcademyDestination, label: '知识沉淀' },
      { destination: 'knowledge' as AcademyDestination, label: '知识图谱' },
    ],
  },
  hero: {
    eyebrow: 'DUNE AI ACADEMY / VIRTUAL SCENE',
    title: '沙丘AI学院',
    leadEmphasis: '嵌在高沙壁里的穹顶',
    leadRest: '，正面露出横向长窗。',
    notes: [
      '光滑黑岩外壳，缓沙海在窗下俯瞰展开。',
      '拖动旋转 · 滚轮缩放，外观与室内都可使用。',
    ],
  },
  views: {
    exterior: { label: '外观', shortcut: '1', ariaLabel: '外观' },
    interior: { label: '室内', shortcut: '2', ariaLabel: '室内' },
  } as const,
  labelToggle: { label: '标注', shortcut: 'L' },
  tips: {
    drag: '拖动旋转 · 滚轮缩放',
  },
  meta: ['DUNE AI ACADEMY', 'REALTIME WEBGL', 'BASALT · SAND · CLAY'],
  loader: '正在生成沙丘与穹顶…',
  fallback: {
    eyebrow: '沙丘AI学院 / 虚拟场景',
    title: '场景预览需要 WebGL 2。',
    body: '请用较新的桌面版 Edge / Chrome 打开，并确认浏览器硬件加速已开启。静态截图不受影响。',
  },
  sceneDescription: '高沙丘沙壁中的光滑黑色岩石半球穹顶，正前方开有圆钝端的横向长窗；室内有 AI 时间线、沿用上一版的工作台与沙盘。',
  /** 两个视图各自独立的标注集合；id 为显示在标注徽章里的编号。 */
  labels: {
    exterior: [
      { id: '01', name: '半球穹顶', en: 'HEMISPHERICAL DOME', pos: [-3.4, 13.2, 0.4] },
      { id: '02', name: '横向长窗', en: 'HORIZONTAL LONG WINDOW', pos: [3.6, 6.45, 12.2] },
      { id: '03', name: '沙丘', en: 'DUNE', pos: [17.2, 3.4, 16.8] },
      { id: '04', name: '室内', en: 'INTERIOR', pos: [-0.35, 2.05, 9.6] },
    ] satisfies AcademyAnnotation[],
    interior: [
      { id: '05', name: 'AI时间线', en: 'AI TIMELINE', pos: [0.25, 2.2, 0.45], action: { destination: 'timeline' } },
      { id: '06', name: '情报总览', en: 'INTELLIGENCE OVERVIEW', pos: [-3.35, 3.62, -6.4], action: { destination: 'overview' } },
      { id: '09', name: '知识图谱', en: 'KNOWLEDGE GRAPH', pos: [3.35, 3.62, -6.4], action: { destination: 'knowledge' } },
      { id: '07', name: '知识沉淀：产品研究', en: 'KNOWLEDGE ARCHIVE · PRODUCT RESEARCH', pos: [0.25, 2.56, 6.5], action: { destination: 'deposit', kind: 'product' } },
      // Anchor pulled slightly inward from the desk centre so the long label stays fully inside the default interior frame.
      { id: '08', name: '知识沉淀：技术研究', en: 'KNOWLEDGE ARCHIVE · TECHNOLOGY RESEARCH', pos: [-4.5, 2.56, 0.45], action: { destination: 'deposit', kind: 'technology' } },
      { id: '02', name: '横向长窗', en: 'HORIZONTAL LONG WINDOW', pos: [0.1, 4.2, 11.0] },
    ] satisfies AcademyAnnotation[],
  },
} as const;
