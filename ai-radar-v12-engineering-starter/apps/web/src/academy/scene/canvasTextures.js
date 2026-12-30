import * as THREE from 'three';

/**
 * M01 uses generated, deliberately monochrome "instrument" textures only.
 * They are placeholders for the observation wall — no final AI Radar data yet.
 * Keeping them procedural means the HTML preview is one offline file.
 */

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return [canvas, canvas.getContext('2d')];
}

function finishTexture(canvas, anisotropy = 8) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function screenBase(ctx, w, h, title, rightLabel) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#132725');
  bg.addColorStop(0.56, '#1d3736');
  bg.addColorStop(1, '#274647');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.42, h * 0.46, 10, w * 0.48, h * 0.45, w * 0.68);
  glow.addColorStop(0, 'rgba(124, 178, 170, 0.15)');
  glow.addColorStop(1, 'rgba(6, 17, 16, 0.34)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // faint instrument grid
  ctx.strokeStyle = 'rgba(188, 220, 211, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 24; x < w; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 24; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.fillStyle = 'rgba(221, 238, 229, 0.86)';
  ctx.font = '600 17px "Cascadia Mono", Consolas, monospace';
  ctx.fillText(title, 40, 46);
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(196, 220, 211, 0.52)';
  ctx.font = '500 13px "Cascadia Mono", Consolas, monospace';
  ctx.fillText(rightLabel, w - 40, 46);
  ctx.fillStyle = 'rgba(187, 218, 207, 0.28)';
  ctx.fillRect(40, 64, w - 80, 1);
  ctx.restore();

  // corner registration marks
  ctx.strokeStyle = 'rgba(220, 239, 231, 0.36)';
  ctx.lineWidth = 1.5;
  const corners = [
    [24, 24, 1, 1],
    [w - 24, 24, -1, 1],
    [24, h - 24, 1, -1],
    [w - 24, h - 24, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + 13 * sx, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + 13 * sy);
    ctx.stroke();
  }
}

function drawSignal(ctx, w, h) {
  screenBase(ctx, w, h, '01 / SIGNAL HORIZON', 'LIVE SWEEP');
  const cx = 218;
  const cy = 286;
  const R = 144;

  ctx.save();
  ctx.translate(cx, cy);
  // radar dish glow
  const dish = ctx.createRadialGradient(0, 0, 4, 0, 0, R);
  dish.addColorStop(0, 'rgba(154, 206, 188, 0.12)');
  dish.addColorStop(1, 'rgba(32, 70, 65, 0.05)');
  ctx.fillStyle = dish;
  ctx.beginPath();
  ctx.arc(0, 0, R, 0, Math.PI * 2);
  ctx.fill();

  // sweep wedge
  ctx.save();
  ctx.rotate(-0.92);
  const wedge = ctx.createRadialGradient(0, 0, 8, 0, 0, R);
  wedge.addColorStop(0, 'rgba(197, 231, 211, 0)');
  wedge.addColorStop(0.45, 'rgba(190, 224, 206, 0.075)');
  wedge.addColorStop(1, 'rgba(193, 226, 210, 0.21)');
  ctx.fillStyle = wedge;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, R, -0.48, 0.02);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(223, 242, 228, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(R, 0);
  ctx.stroke();
  ctx.restore();

  // rings and ticks
  for (const r of [44, 88, 132]) {
    ctx.strokeStyle = r === 132 ? 'rgba(197, 225, 213, 0.44)' : 'rgba(192, 223, 210, 0.25)';
    ctx.lineWidth = r === 132 ? 1.6 : 1;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(195, 224, 211, 0.3)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (R - (i % 3 === 0 ? 14 : 8)), Math.sin(a) * (R - (i % 3 === 0 ? 14 : 8)));
    ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-R, 0);
  ctx.lineTo(R, 0);
  ctx.moveTo(0, -R);
  ctx.lineTo(0, R);
  ctx.strokeStyle = 'rgba(195, 224, 211, 0.15)';
  ctx.stroke();

  // targets
  const blips = [
    [-46, -57, 5.5, 0.95],
    [59, -32, 4, 0.8],
    [15, 49, 3.2, 0.62],
    [-78, 18, 2.8, 0.55],
    [79, 68, 2.4, 0.45],
    [-11, -99, 2.5, 0.55],
  ];
  for (const [x, y, r, a] of blips) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
    g.addColorStop(0, `rgba(224, 246, 226, ${a})`);
    g.addColorStop(0.35, `rgba(183, 229, 207, ${a * 0.55})`);
    g.addColorStop(1, 'rgba(183, 229, 207, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(237, 248, 233, ${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.58, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // right column: index spark bars
  const rx = 420;
  ctx.fillStyle = 'rgba(222, 238, 229, 0.7)';
  ctx.font = '500 12px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('SURFACE ACTIVITY / LAST 24H', rx, 102);
  ctx.fillStyle = 'rgba(228, 241, 230, 0.94)';
  ctx.font = '400 54px Georgia, serif';
  ctx.fillText('62.8', rx - 2, 166);
  ctx.fillStyle = 'rgba(190, 221, 208, 0.62)';
  ctx.font = '500 15px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('Δ +4.1   /   NOMINAL', rx + 134, 161);

  ctx.strokeStyle = 'rgba(194, 222, 210, 0.22)';
  ctx.lineWidth = 1;
  for (let y = 204; y <= 282; y += 13) {
    ctx.beginPath();
    ctx.moveTo(rx, y + 0.5);
    ctx.lineTo(724, y + 0.5);
    ctx.stroke();
  }
  const bars = [0.25, 0.38, 0.32, 0.48, 0.41, 0.55, 0.5, 0.66, 0.57, 0.78, 0.64, 0.86, 0.72, 0.92, 0.8, 0.67, 0.74];
  bars.forEach((v, i) => {
    const x = rx + i * 18.3;
    const bh = v * 78;
    const grad = ctx.createLinearGradient(0, 282 - bh, 0, 282);
    grad.addColorStop(0, 'rgba(202, 230, 214, 0.88)');
    grad.addColorStop(1, 'rgba(112, 161, 150, 0.32)');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 282 - bh, 9, bh);
  });

  ctx.fillStyle = 'rgba(194, 221, 210, 0.6)';
  ctx.font = '500 12px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('TRACKED THEMES', rx, 324);
  const rows = [
    ['LOW-ALTITUDE AGENTS', 0.62],
    ['SPATIAL INTELLIGENCE', 0.47],
    ['KNOWLEDGE MEMORY', 0.34],
  ];
  rows.forEach(([name, v], i) => {
    const y = 347 + i * 29;
    ctx.fillStyle = 'rgba(209, 229, 217, 0.7)';
    ctx.font = '500 11px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(name, rx, y);
    ctx.fillStyle = 'rgba(192, 221, 209, 0.13)';
    ctx.fillRect(rx + 184, y - 9, 120, 4);
    ctx.fillStyle = 'rgba(207, 229, 214, 0.68)';
    ctx.fillRect(rx + 184, y - 9, 120 * v, 4);
  });

  // bottom waveform strip
  ctx.strokeStyle = 'rgba(190, 221, 208, 0.24)';
  ctx.strokeRect(40.5, 416.5, 688, 59);
  const wavePoints = [];
  for (let i = 0; i <= 94; i++) {
    const x = 46 + i * 7.18;
    const env = Math.sin((i / 94) * Math.PI);
    const y =
      447 +
      Math.sin(i * 0.48) * 6.2 * env +
      Math.sin(i * 0.19 + 1.6) * 5 * env +
      Math.sin(i * 1.38) * 2.1 * env;
    wavePoints.push([x, y]);
  }
  ctx.beginPath();
  wavePoints.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = 'rgba(221, 240, 226, 0.88)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  for (let i = 6; i < wavePoints.length; i += 15) {
    ctx.fillStyle = 'rgba(224, 245, 228, 0.88)';
    ctx.beginPath();
    ctx.arc(wavePoints[i][0], wavePoints[i][1], 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawRelations(ctx, w, h) {
  screenBase(ctx, w, h, '02 / RELATION CONSTELLATION', '04 CLUSTERS / 128 NODES');

  // concentric range arcs
  ctx.save();
  ctx.translate(w * 0.5, h * 0.54);
  for (const r of [105, 168, 232, 292]) {
    ctx.strokeStyle = r === 232 ? 'rgba(200, 228, 215, 0.25)' : 'rgba(200, 228, 215, 0.13)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0.12, Math.PI - 0.12);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI + 0.16, Math.PI * 1.88);
    ctx.stroke();
  }
  // faint coordinate spokes
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.12;
    ctx.strokeStyle = 'rgba(196, 223, 211, 0.065)';
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 72, Math.sin(a) * 72);
    ctx.lineTo(Math.cos(a) * 310, Math.sin(a) * 310);
    ctx.stroke();
  }
  ctx.restore();

  const nodes = [
    { x: 385, y: 257, r: 12, label: 'AGENT', major: true },
    { x: 263, y: 182, r: 8.5, label: 'RAG' },
    { x: 532, y: 187, r: 9, label: 'TOOL' },
    { x: 614, y: 297, r: 8, label: 'EVAL' },
    { x: 509, y: 376, r: 10.5, label: 'MEMORY', major: true },
    { x: 308, y: 364, r: 8, label: 'MCP' },
    { x: 207, y: 293, r: 6.8, label: 'SPATIAL' },
    { x: 428, y: 137, r: 6.5, label: 'HARNESS' },
    { x: 646, y: 206, r: 5.2, label: '' },
    { x: 577, y: 405, r: 5.3, label: '' },
    { x: 408, y: 424, r: 4.4, label: '' },
    { x: 231, y: 409, r: 4.7, label: '' },
    { x: 157, y: 238, r: 4.4, label: '' },
    { x: 325, y: 117, r: 4.2, label: '' },
    { x: 682, y: 360, r: 4.4, label: '' },
    { x: 123, y: 360, r: 4.1, label: '' },
    { x: 110, y: 150, r: 3.4, label: '' },
    { x: 680, y: 116, r: 3.6, label: '' },
  ];
  const edges = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7],
    [1, 7], [1, 6], [1, 13], [2, 8], [2, 7], [2, 14], [3, 8], [3, 14], [3, 4],
    [4, 5], [4, 9], [4, 10], [4, 11], [5, 6], [5, 11], [5, 10], [6, 12], [6, 15],
    [8, 14], [8, 17], [12, 15], [12, 16], [7, 13], [9, 10], [14, 17], [15, 16],
  ];

  ctx.lineCap = 'round';
  edges.forEach(([a, b], i) => {
    const na = nodes[a];
    const nb = nodes[b];
    const strong = a === 0 || b === 0;
    ctx.strokeStyle = strong ? 'rgba(201, 230, 214, 0.36)' : 'rgba(194, 220, 208, 0.17)';
    ctx.lineWidth = strong ? 1.3 : 0.9;
    ctx.beginPath();
    ctx.moveTo(na.x, na.y);
    const bend = i % 3 === 0 ? 0.13 : -0.06;
    const mx = (na.x + nb.x) / 2 + (nb.y - na.y) * bend;
    const my = (na.y + nb.y) / 2 - (nb.x - na.x) * bend;
    ctx.quadraticCurveTo(mx, my, nb.x, nb.y);
    ctx.stroke();
  });

  nodes.forEach((n, i) => {
    const r = n.r;
    const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4.8);
    g.addColorStop(0, n.major ? 'rgba(226, 245, 224, 0.38)' : 'rgba(197, 229, 213, 0.21)');
    g.addColorStop(0.38, 'rgba(182, 220, 203, 0.1)');
    g.addColorStop(1, 'rgba(182, 220, 203, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(n.x, n.y, r * 4.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(215, 236, 222, 0.42)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(n.x, n.y, r + 5 + (i % 3) * 2.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = n.major ? 'rgba(234, 246, 230, 0.95)' : 'rgba(210, 234, 219, 0.8)';
    ctx.beginPath();
    ctx.arc(n.x, n.y, r * 0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 248, 235, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
    ctx.stroke();

    if (n.label) {
      ctx.fillStyle = n.major ? 'rgba(234, 244, 230, 0.9)' : 'rgba(209, 229, 217, 0.72)';
      ctx.font = `${n.major ? '600 13px' : '500 12px'} "Cascadia Mono", Consolas, monospace`;
      const above = n.y > 360 ? false : true;
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x + (n.label === 'MEMORY' ? -8 : 0), n.y + (above ? -r - 17 : r + 27));
    }
  });

  // small telemetry panel, lower left
  ctx.fillStyle = 'rgba(191, 220, 207, 0.52)';
  ctx.font = '500 11px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('EDGE CONFIDENCE', 44, 431);
  const conf = [0.8, 0.55, 0.92, 0.4, 0.67];
  conf.forEach((v, i) => {
    ctx.fillStyle = 'rgba(188, 219, 205, 0.15)';
    ctx.fillRect(44 + i * 77, 443, 62, 4);
    ctx.fillStyle = 'rgba(203, 232, 214, 0.78)';
    ctx.fillRect(44 + i * 77, 443, 62 * v, 4);
  });
  ctx.textAlign = 'left';
}

function drawBrief(ctx, w, h) {
  screenBase(ctx, w, h, '03 / DAILY SIGNAL BRIEF', 'STATION SS–07 / 06:40');

  // hero headline block
  ctx.fillStyle = 'rgba(205, 229, 214, 0.53)';
  ctx.font = '500 12px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('FIELD NOTE / 042', 42, 106);
  ctx.fillStyle = 'rgba(234, 244, 232, 0.95)';
  ctx.font = '900 46px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('信号正在变得', 40, 167);
  ctx.fillStyle = 'rgba(214, 231, 209, 0.86)';
  ctx.fillText('更安静。', 40, 222);

  // radial gauge at right
  ctx.save();
  ctx.translate(620, 165);
  ctx.strokeStyle = 'rgba(190, 220, 205, 0.15)';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(0, 0, 59, -Math.PI * 0.78, Math.PI * 0.78);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(215, 237, 222, 0.88)';
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 0, 59, -Math.PI * 0.78, Math.PI * 0.28);
  ctx.stroke();
  ctx.fillStyle = 'rgba(228, 242, 229, 0.93)';
  ctx.font = '400 37px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('34', -8, 4);
  ctx.fillStyle = 'rgba(202, 225, 211, 0.55)';
  ctx.font = '500 10px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('QUIET / 100', 0, 25);
  ctx.textAlign = 'left';
  ctx.restore();

  ctx.fillStyle = 'rgba(192, 220, 206, 0.26)';
  ctx.fillRect(40, 256, 688, 1);

  const items = [
    { n: '01', title: '弱信号雷达：从噪声边缘开始', sub: 'SIGNAL / WEAK-SIGNAL DISCOVERY', v: 0.74 },
    { n: '02', title: '知识正在从检索走向记忆', sub: 'CONCEPT / KNOWLEDGE COMPOUNDING', v: 0.58 },
    { n: '03', title: '研究工位：值得追的三个问题', sub: 'RESEARCH / OPEN QUESTIONS', v: 0.46 },
  ];
  items.forEach((item, i) => {
    const y = 300 + i * 67;
    if (i === 0) {
      roundRect(ctx, 40, y - 25, 688, 54, 3);
      ctx.fillStyle = 'rgba(192, 225, 207, 0.075)';
      ctx.fill();
      ctx.fillStyle = 'rgba(224, 241, 225, 0.86)';
      ctx.fillRect(40, y - 25, 2.5, 54);
    }
    ctx.fillStyle = 'rgba(205, 228, 211, 0.62)';
    ctx.font = '500 12px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(item.n, 56, y - 2);
    ctx.fillStyle = i === 0 ? 'rgba(235, 244, 229, 0.95)' : 'rgba(218, 234, 220, 0.8)';
    ctx.font = '600 19px "Noto Sans SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(item.title, 98, y + 2);
    ctx.fillStyle = 'rgba(181, 212, 199, 0.55)';
    ctx.font = '500 10px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(item.sub, 98, y + 21);
    ctx.fillStyle = 'rgba(184, 218, 201, 0.14)';
    ctx.fillRect(597, y - 4, 109, 4);
    ctx.fillStyle = 'rgba(206, 233, 215, 0.76)';
    ctx.fillRect(597, y - 4, 109 * item.v, 4);
    ctx.fillStyle = 'rgba(187, 217, 203, 0.46)';
    ctx.font = '500 10px "Cascadia Mono", Consolas, monospace';
    ctx.fillText(`${Math.round(item.v * 100)}`, 710, y + 1);
  });

  ctx.fillStyle = 'rgba(192, 220, 206, 0.24)';
  ctx.fillRect(40, 475, 688, 1);
  ctx.fillStyle = 'rgba(192, 219, 204, 0.48)';
  ctx.font = '500 10.5px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('OBSERVE  /  CONNECT  /  VERIFY  /  REPORT', 40, 491);
  ctx.textAlign = 'right';
  ctx.fillText('SANDSCOPE · PLACEHOLDER CONTENT', w - 40, 491);
  ctx.textAlign = 'left';
}

const drawers = { signal: drawSignal, relations: drawRelations, brief: drawBrief };

export function makeScreenTexture(kind) {
  const [canvas, ctx] = makeCanvas(768, 512);
  drawers[kind](ctx, canvas.width, canvas.height);
  return finishTexture(canvas, 8);
}

/** Warm monochrome cyclorama seen through the storm window. A flat model-stage backdrop for M01. */
export function makeVistaTexture() {
  const [canvas, ctx] = makeCanvas(1024, 720);
  const w = canvas.width;
  const h = canvas.height;

  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#6f675f');
  sky.addColorStop(0.28, '#a7937e');
  sky.addColorStop(0.53, '#e0bc8e');
  sky.addColorStop(0.68, '#d6a16f');
  sky.addColorStop(1, '#6a5141');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // veiled sun
  let g = ctx.createRadialGradient(716, 228, 0, 716, 228, 270);
  g.addColorStop(0, 'rgba(255, 242, 207, 0.96)');
  g.addColorStop(0.14, 'rgba(255, 227, 174, 0.72)');
  g.addColorStop(0.44, 'rgba(242, 192, 131, 0.24)');
  g.addColorStop(1, 'rgba(242, 192, 131, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255, 247, 218, 0.58)';
  ctx.beginPath();
  ctx.arc(716, 228, 41, 0, Math.PI * 2);
  ctx.fill();

  // dust haze bands
  for (let i = 0; i < 5; i++) {
    const y = 180 + i * 46;
    const hz = ctx.createLinearGradient(0, y, w, y + 26);
    hz.addColorStop(0, 'rgba(236, 198, 146, 0)');
    hz.addColorStop(0.48, `rgba(236, 198, 146, ${0.11 - i * 0.012})`);
    hz.addColorStop(1, 'rgba(236, 198, 146, 0)');
    ctx.fillStyle = hz;
    ctx.fillRect(0, y, w, 42);
  }

  // layered dunes
  const layers = [
    { y: 360, amp: 22, a: '#d2aa7c', f1: 1.0, f2: 2.1, ph: 0.5 },
    { y: 418, amp: 34, a: '#b58866', f1: 0.74, f2: 1.8, ph: 1.8 },
    { y: 493, amp: 46, a: '#8b6651', f1: 0.55, f2: 1.35, ph: 3.0 },
    { y: 588, amp: 58, a: '#56453c', f1: 0.42, f2: 1.14, ph: 4.1 },
  ];
  layers.forEach((layer, idx) => {
    const grad = ctx.createLinearGradient(0, layer.y - layer.amp * 2, 0, h);
    grad.addColorStop(0, layer.a);
    grad.addColorStop(1, idx < 2 ? '#694b3c' : '#2d2925');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, layer.y);
    for (let x = 0; x <= w; x += 8) {
      const t = x / w;
      const y =
        layer.y +
        Math.sin(t * Math.PI * layer.f1 * 2 + layer.ph) * layer.amp +
        Math.sin(t * Math.PI * layer.f2 * 2 + layer.ph * 0.62) * layer.amp * 0.34;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // rim light on the crest
    ctx.strokeStyle = idx < 2 ? 'rgba(255, 233, 192, 0.27)' : 'rgba(246, 211, 164, 0.13)';
    ctx.lineWidth = idx < 2 ? 2 : 1.3;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const t = x / w;
      const y =
        layer.y +
        Math.sin(t * Math.PI * layer.f1 * 2 + layer.ph) * layer.amp +
        Math.sin(t * Math.PI * layer.f2 * 2 + layer.ph * 0.62) * layer.amp * 0.34;
      x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  });

  // wind-blown sand veils
  for (let i = 0; i < 34; i++) {
    const seed = (i * 857.31) % 1;
    const y = 300 + ((i * 131.7) % 215);
    const x = 120 + ((i * 241.9) % 860);
    const len = 40 + seed * 160;
    ctx.strokeStyle = `rgba(255, 227, 185, ${0.045 + (i % 4) * 0.018})`;
    ctx.lineWidth = 1.3 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.45, y - 5 - (i % 4), x + len, y - 1);
    ctx.stroke();
  }

  // cinematic bottom falloff
  const bottom = ctx.createLinearGradient(0, h * 0.6, 0, h);
  bottom.addColorStop(0, 'rgba(4, 10, 8, 0)');
  bottom.addColorStop(1, 'rgba(4, 10, 8, 0.54)');
  ctx.fillStyle = bottom;
  ctx.fillRect(0, 0, w, h);

  return finishTexture(canvas, 4);
}

/** Soft additive disc that makes the wireframe projection feel lit, not just drawn. */
export function makeHoloGlowTexture() {
  const [canvas, ctx] = makeCanvas(512, 512);
  const g = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  g.addColorStop(0, 'rgba(198, 239, 226, 0.26)');
  g.addColorStop(0.3, 'rgba(170, 224, 211, 0.16)');
  g.addColorStop(0.68, 'rgba(135, 203, 190, 0.065)');
  g.addColorStop(0.92, 'rgba(135, 203, 190, 0.022)');
  g.addColorStop(1, 'rgba(135, 203, 190, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  return finishTexture(canvas, 4);
}

/** Small contour map printed on the field desk. */
export function makeMapTexture() {
  const [canvas, ctx] = makeCanvas(512, 320);
  ctx.fillStyle = '#e4dccb';
  ctx.fillRect(0, 0, 512, 320);
  // paper fibers
  for (let i = 0; i < 800; i++) {
    ctx.fillStyle = `rgba(78, 64, 43, ${0.012 + (i % 5) * 0.004})`;
    ctx.fillRect((i * 197.3) % 512, (i * 89.7) % 320, 1.2, 1.2);
  }
  ctx.save();
  ctx.translate(252, 160);
  for (let k = 0; k < 8; k++) {
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const r = 20 + k * 15 + Math.sin(a * 3 + k * 0.52) * (5 + k * 0.65) + Math.cos(a * 5 - k) * 2.2;
      const x = Math.cos(a) * r * 1.22;
      const y = Math.sin(a) * r * 0.8;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `rgba(63, 77, 68, ${0.34 - k * 0.026})`;
    ctx.lineWidth = k % 2 === 0 ? 1.25 : 0.8;
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(44, 68, 60, 0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(20.5, 20.5, 471, 279);
  ctx.fillStyle = 'rgba(44, 68, 60, 0.7)';
  ctx.font = '600 15px "Cascadia Mono", Consolas, monospace';
  ctx.fillText('SS-07 / DUNE SURVEY', 38, 48);
  ctx.font = '500 10px "Cascadia Mono", Consolas, monospace';
  ctx.fillStyle = 'rgba(44, 68, 60, 0.48)';
  ctx.fillText('TOPOGRAPHY · SECTOR N07 · M01 PLACEHOLDER', 38, 282);
  // compass
  ctx.strokeStyle = 'rgba(44, 68, 60, 0.58)';
  ctx.beginPath();
  ctx.arc(448, 266, 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(448, 250);
  ctx.lineTo(453, 268);
  ctx.lineTo(448, 264);
  ctx.lineTo(443, 268);
  ctx.closePath();
  ctx.fillStyle = 'rgba(44, 68, 60, 0.62)';
  ctx.fill();
  return finishTexture(canvas, 8);
}
