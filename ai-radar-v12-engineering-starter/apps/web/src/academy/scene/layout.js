/** Shared spatial constants for the M01 graybox. All units are metres. */
export const FLOOR_Y = 0.026;

export const ROOM = {
  wallHeight: 5.25,
  wallThickness: 0.46,
  backZ: -6.5,
  leftX: -9.5,
  rightX: 9.5,
  frontZ: 6.8,
  chamferStart: [5.5, -6.5],
  chamferEnd: [9.5, -2.5],
  chamferLength: Math.hypot(4, 4),
  chamferAngle: -Math.PI / 4,
  table: [0.25, 0.45],
  daisRadius: 3.16,
  daisHeight: 0.075,
};

/** Outer tray footprint, offset from the interior polygon. */
export const BASE_POLYGON = [
  [-10.36, -7.42],
  [5.98, -7.42],
  [10.47, -2.88],
  [10.47, 7.6],
  [-10.36, 7.6],
];

export const FLOOR_POLYGON = [
  [-9.5, -6.5],
  [5.5, -6.5],
  [9.5, -2.5],
  [9.5, 6.8],
  [-9.5, 6.8],
];

/** Camera presets. Only hero/orbit are exposed as primary UI; top/detail are review captures. */
export const CAMERA = {
  hero: {
    position: [9.54, 16.27, 23.56],
    target: [0.0, 0.71, -0.15],
    fov: 34,
  },
  top: {
    position: [0.0, 34.0, 7.0],
    target: [0.0, 0.0, -0.12],
    fov: 34,
  },
  detail: {
    position: [2.9, 5.6, 14.2],
    target: [0.1, 0.95, 0.55],
    fov: 31,
  },
  orbit: {
    target: [0.0, 0.95, 0.1],
  },
};

/**
 * Five work desks sit on the open, window-facing semicircle around the circular timeline table.
 * They fan out at 0°, 45°, 90°, 135° and 180° from the +X axis in the X/Z plane:
 *   right → front-right → front-centre → front-left → left.
 * The whole rear side (towards the centred observation screen) is left completely open.
 * r = 6.15 / 6.25 m keeps a generous walkway outside the table's 3.16 m dais.
 */
const TABLE_X = ROOM.table[0];
const TABLE_Z = ROOM.table[1];
const ringPosition = (degrees, radius) => {
  const a = (degrees * Math.PI) / 180;
  return [TABLE_X + Math.cos(a) * radius, FLOOR_Y, TABLE_Z + Math.sin(a) * radius];
};
const faceTable = ([x, , z]) => Math.atan2(TABLE_X - x, TABLE_Z - z);
const deskAt = (degrees, radius) => {
  const position = ringPosition(degrees, radius);
  return { position, rotation: faceTable(position) };
};

export const DESKS = {
  cognition: deskAt(0, 6.15), // 关系演算台 · 右
  verify: deskAt(45, 6.25), // 证据校验台 · 右前
  product: deskAt(90, 6.15), // 产品研究桌 · 正前
  field: deskAt(135, 6.25), // 野外观测台 · 左前
  technology: deskAt(180, 6.15), // 技术研究桌 · 左
};

/** Operator standing on a desk's local +Z (table-facing) side, then turned around to face the desk. */
const operatorAt = (desk, localX = 0.08, localZ = 0.95) => {
  const [dx, , dz] = desk.position;
  const c = Math.cos(desk.rotation);
  const s = Math.sin(desk.rotation);
  return [dx + localX * c + localZ * s, FLOOR_Y, dz - localX * s + localZ * c];
};

/** World positions for the three scale mannequins (the two new research desks are unstaffed). */
export const FIGURES = {
  watcher: { position: [-1.42, FLOOR_Y, 2.42], rotation: Math.atan2(TABLE_X - -1.42, TABLE_Z - 2.42), scale: 1.0 },
  ecologist: { position: operatorAt(DESKS.field, 0.12, 0.95), rotation: DESKS.field.rotation + Math.PI, scale: 0.965 },
  mentat: { position: operatorAt(DESKS.cognition, 0.1, 0.94), rotation: DESKS.cognition.rotation + Math.PI, scale: 1.04 },
};

export const LABEL_ANCHORS = [
  { id: '01', name: '环形沙盘', en: 'HOLOTABLE', pos: [0.25, 2.16, 0.45], placement: 'above' },
  { id: '02', name: '观测巨屏', en: 'OBSERVATION WALL', pos: [-3.15, 4.38, -6.25], placement: 'above' },
  { id: '03', name: '野外观测台', en: 'FIELD DESK', pos: [-5.12, 1.8, 2.78], placement: 'above' },
  { id: '04', name: '关系演算台', en: 'COGNITION DESK', pos: [5.5, 1.96, 0.08], placement: 'above' },
  { id: '05', name: '风暴舷窗', en: 'STORM WINDOW', pos: [7.25, 3.6, -4.2], placement: 'above' },
  { id: '06', name: '水档案壁龛', en: 'SAMPLE ARCHIVE', pos: [-9.15, 2.95, -1.86], placement: 'above' },
  { id: '07', name: '证据校验台', en: 'VERIFY BENCH', pos: [5.72, 1.55, 4.72], placement: 'above' },
];
