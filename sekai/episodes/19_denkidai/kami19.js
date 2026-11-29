// 19 AIで電気代は上がる？ — 名前を付けた言葉：「電気の予約代」
import { THREE, makeScene, mat, glow, box, cyl, ball, plane, canvasTex, sun, lamp, lerp, camMove } from '/pipeline3d/lib3d.js';
import { human } from '/pipeline3d/sets3d.js';
import { C, clamp, ease, easeOut, pop, txt, note, head, person, card, arrow, donut, vbars, hbars, timeline, stamp, bubble, icon, worldMap, japanMap, maps, loadMaps, run, kami } from '/pipeline3d/kami.js';
await loadMaps();
try { document.body.classList.add('band'); } catch (e) {}
const Y = C.gold, RED = '#ff3b3b', CX = 960, DIM = C.dim, GRN = '#8fd18a', BLUE = '#6ab0ff', CY = '#7fe3ff', GRY = '#6a6470', ORG = '#ff9a3d', PUR = '#b48cff';
const CH = ['プロローグ', '第1章', '第2章', '第3章', '第4章', '第5章', '第6章', '第7章'];
const CHI = (i) => i < 7 ? 0 : i < 25 ? 1 : i < 44 ? 2 : i < 63 ? 3 : i < 79 ? 4 : i < 95 ? 5 : i < 112 ? 6 : 7;
const K = (fn, chap, o = {}) => kami(fn, { chap, chaps: CH, enter: 'fade', zoom: 0, ...o });
const R = (els, t) => { const rf = els.filter(e => e.ref), ot = els.filter(e => !e.ref); return run([...rf, ...ot].map(e => e.f ? e : { ...e, f: () => '' }), t); };
const SRC = { 1: 'Google（2025）・OpenAI（2025）', 2: '国際エネルギー機関 IEA（2025）', 3: '電力広域的運営推進機関（2026）', 5: '東京電力PG（ITmedia 2026）', 6: '東洋経済オンライン（2026）', 7: '電力広域的運営推進機関（セレクトラ 2026）', 8: 'LBNL・EIA・PJM（2025〜26）', 9: 'PJM（2026）', 10: 'コロンビア大学 CGEP（2026）', 11: 'セレクトラ（2026年11月）', 12: 'IEA（共同通信 2026）', 13: '資源エネルギー庁（セレクトラ 2026）', 14: '資源エネルギー庁（セレクトラ 2026）', 15: '資源エネルギー庁（2026）', 16: 'セレクトラ（2026）', 17: '資源エネルギー庁（2026）', 18: '東京電力HD（2026）', 19: 'ウェザーニュース（2026）' };
const ref = (id) => ({ at: .6, ref: true, f: () => srcBox(SRC[id]) });
const cap = (y, s0, col = Y, size = 46) => `<g>${card(CX - s0.length * size * .55 - 40, y - size - 18, s0.length * size * 1.1 + 80, size * 1.9, { fill: 'rgba(18,16,24,.88)', stroke: col })}${txt(CX, y + 4, s0, { size, color: col, serif: true })}</g>`;
const capO = (y, s0, col = Y, size = 46) => `<g>${card(CX - s0.length * size * .55 - 40, y - size - 18, s0.length * size * 1.1 + 80, size * 1.9, { fill: '#141219', stroke: col })}${txt(CX, y + 4, s0, { size, color: col, serif: true })}</g>`;
const capAt = (x, y, s0, col = Y, size = 40) => `<g>${card(x - s0.length * size * .55 - 30, y - size - 14, s0.length * size * 1.1 + 60, size * 1.75, { fill: '#141219', stroke: col })}${txt(x, y + 2, s0, { size, color: col, serif: true })}</g>`;
const ovSvg = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0"><defs><filter id="ts" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".7"/></filter><filter id="glow"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity=".5"/></filter></defs>${inner}</svg>`;
const srcBox = (src) => `<rect x="${1880 - src.length * 23 - 20}" y="28" width="${src.length * 23 + 40}" height="44" rx="8" fill="#121018"/>` + note(1880, 58, src, 'end');
const xMark = (x, y, k, s = 70, col = RED) => `<g transform="translate(${x},${y}) scale(${k})" stroke="${col}" stroke-width="16" stroke-linecap="round"><path d="M${-s},${-s} L${s},${s} M${s},${-s} L${-s},${s}"/></g>`;
const oMark = (x, y, k, s = 70, col = GRN) => `<g transform="translate(${x},${y}) scale(${k})"><circle r="${s}" fill="none" stroke="${col}" stroke-width="16"/></g>`;
const stampT = (x, y, k, s0, col = RED, size = 56) => `<g transform="translate(${x},${y}) scale(${k}) rotate(-8)"><rect x="${-s0.length * size * .56 - 26}" y="${-size * .95}" width="${s0.length * size * 1.12 + 52}" height="${size * 1.6}" rx="10" fill="rgba(20,16,20,.6)" stroke="${col}" stroke-width="8"/>${txt(0, size * .3, s0, { size, color: col, serif: true, shadow: false })}</g>`;
const tag = (x, y, s0, col, k = 1, size = 38) => { const hw = s0.length * size * .53 + 40; x = Math.max(hw + 10, Math.min(1910 - hw, x)); y = Math.max(size * 1.3, Math.min(900, y)); return tag0(x, y, s0, col, k, size); };
const tag0 = (x, y, s0, col, k = 1, size = 38) => `<g opacity="${k}"><rect x="${x - s0.length * size * .53 - 30}" y="${y - size * 1.16}" width="${s0.length * size * 1.06 + 60}" height="${size * 1.9}" rx="${size * .95}" fill="#141219" stroke="${col}" stroke-width="4"/>` + txt(x, y + size * .16, s0, { size, color: col }) + '</g>';
const big = (x, y, s0, col = Y, size = 150) => txt(x, y, s0, { size, color: col, serif: true });
const fade = (t, at, d = .45) => easeOut(clamp((t - at) / d));
const V = new THREE.Vector3();
const proj = (cam, x, y, z) => { cam.updateMatrixWorld(); V.set(x, y, z); V.project(cam); return [(V.x + 1) * 960, (1 - V.y) * 540]; };
const rr = (i) => ((Math.sin(i * 91.7 + 3.1) * 43758.5) % 1 + 1) % 1;

// ===== 2D の小物 =====
// 家（正面）
const house2 = (x, y, s = 1, roof = '#c0563a', lit = 1, o = {}) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,-50 L0,-130 L90,-50 Z" fill="${roof}"/><rect x="-74" y="-52" width="148" height="122" fill="${o.wall || '#e8dcc8'}"/><rect x="-50" y="-26" width="40" height="36" fill="${lit ? '#ffd27a' : '#3a3640'}"/><rect x="12" y="-26" width="40" height="36" fill="${lit ? '#ffd27a' : '#3a3640'}"/><rect x="-16" y="22" width="34" height="48" fill="#6a4a34"/></g>`;
// データセンター（窓のない箱・青いスリット）
const dc2 = (x, y, s = 1, glowK = 1) => { let g = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-120" width="400" height="200" rx="6" fill="#3a3f4c" stroke="#59606f" stroke-width="4"/>`;
  for (let i = 0; i < 4; i++) g += `<rect x="-170" y="${-90 + i * 40}" width="340" height="8" rx="4" fill="${CY}" opacity="${(.35 + .65 * glowK).toFixed(2)}"/>`;
  for (let i = 0; i < 5; i++) g += `<circle cx="${-150 + i * 75}" cy="-136" r="18" fill="#22252e" stroke="#59606f" stroke-width="4"/>`;
  return g + '</g>'; };
// 火力発電所
const plant2 = (x, y, s = 1, smoke = 0, t = 0) => { let g = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-60" width="200" height="120" fill="#5a5f6c"/><rect x="40" y="-200" width="34" height="260" fill="#7a7f8a"/><rect x="88" y="-150" width="28" height="210" fill="#7a7f8a"/><rect x="-100" y="-30" width="40" height="30" fill="#ffd27a" opacity=".8"/><rect x="-40" y="-30" width="40" height="30" fill="#ffd27a" opacity=".8"/>`;
  if (smoke) for (let i = 0; i < 4; i++) { const p = (t * .35 + i / 4) % 1; g += `<circle cx="${57 + p * 40}" cy="${-210 - p * 120}" r="${16 + p * 26}" fill="#cfd3dc" opacity="${(smoke * (1 - p) * .6).toFixed(2)}"/>`; }
  return g + '</g>'; };
// 鉄塔
const tower2 = (x, y, s = 1, col = '#a8aebb') => `<g transform="translate(${x},${y}) scale(${s})" stroke="${col}" stroke-width="6" fill="none"><path d="M-50,0 L-12,-220 L12,-220 L50,0 M-34,-80 L34,-80 M-22,-150 L22,-150 M-50,0 L22,-150 M50,0 L-22,-150 M-70,-190 L70,-190 M-56,-140 L56,-140"/></g>`;
// テレビ
const tv2 = (x, y, s = 1, on = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-80" width="240" height="150" rx="12" fill="#1a1c22" stroke="#8a90a0" stroke-width="6"/><rect x="-104" y="-66" width="208" height="122" rx="6" fill="${on ? '#4a86c8' : '#20232a'}"/><path d="M-40,70 L-60,100 M40,70 L60,100" stroke="#8a90a0" stroke-width="8"/></g>`;
// 電気メーター（円盤が回る）
const meter2 = (x, y, s, t, sp = 1) => { const a = t * 300 * sp; return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-150" width="220" height="300" rx="24" fill="#d8dce4" stroke="#7a808c" stroke-width="6"/><rect x="-80" y="-120" width="160" height="56" rx="6" fill="#1b1d22"/>${txt(0, -80, String(Math.floor(1234 + t * 7 * sp)).padStart(5, '0'), { size: 40, color: '#ffb84a', shadow: false })}<ellipse cx="0" cy="30" rx="80" ry="22" fill="#9aa0ac"/><g transform="translate(0,30) scale(1,.28) rotate(${a.toFixed(1)})"><circle r="78" fill="#b8bec8"/><rect x="-6" y="-78" width="12" height="40" fill="#e0453a"/></g>${txt(0, 120, 'kWh', { size: 30, color: '#3a3f4c', shadow: false })}</g>`; };
// 明細書（紙）。rows:[[ラベル, 値, 色]]、hi=光らせる行
const bill2 = (x, y, s, rows, o = {}) => { let g = `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot || 0})" filter="url(#sh)"><rect x="-260" y="-330" width="520" height="660" rx="10" fill="#f4efe2"/>` + txt(0, -262, o.title || '電気ご使用量のお知らせ', { size: 34, color: '#2a2622', shadow: false, serif: true }) + `<path d="M-220,-232 H220" stroke="#b8ad96" stroke-width="3"/>`;
  rows.forEach(([a, b, col], i) => { const yy = -170 + i * 92, h = o.hi === i; if (h) g += `<rect x="-236" y="${yy - 50}" width="472" height="76" rx="8" fill="${col || Y}" opacity=".28"/>`;
    g += txt(-210, yy, a, { size: 32, anchor: 'start', color: '#2a2622', shadow: false, weight: h ? 900 : 600 }) + txt(210, yy, b, { size: 32, anchor: 'end', color: col || '#2a2622', shadow: false }) + `<path d="M-220,${yy + 30} H220" stroke="#ddd3bd" stroke-width="2"/>`; });
  return g + (o.inner || '') + '</g>'; };
const BILLROWS = [['電気そのもの', '基本・電力量', '#2a2622'], ['電線の使用料', '（託送料金）', '#2a6ab0'], ['燃料費の調整', '±', '#a05a10'], ['再エネ賦課金', '4.18円/kWh', '#2a8a3a']];
// コインの山
const coins = (x, y, n, s = 1, col = '#e8c04a') => { let g = ''; for (let i = 0; i < n; i++) g += `<ellipse cx="${x}" cy="${y - i * 14 * s}" rx="${46 * s}" ry="${14 * s}" fill="${col}" stroke="#8a6a1a" stroke-width="${3 * s}"/>`; return g; };
// お札の束
const cash = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-50" width="220" height="100" rx="8" fill="#c8d8a8" stroke="#5a7a3a" stroke-width="4"/><circle r="30" fill="none" stroke="#5a7a3a" stroke-width="4"/><rect x="-118" y="-12" width="236" height="24" fill="#e8d6a8"/></g>`;
// 吹き出し（小）
const qbub = (x, y, s = 1, col = '#fff') => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-26" width="80" height="52" rx="22" fill="${col}"/><path d="M-12,24 L-24,44 L4,24 Z" fill="${col}"/><circle cx="-16" cy="0" r="5" fill="#556"/><circle cx="0" cy="0" r="5" fill="#556"/><circle cx="16" cy="0" r="5" fill="#556"/></g>`;
// 封筒（請求書）
const envl = (x, y, s = 1, rot = 0, lab = '請求書', col = '#efe3c4') => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-120" y="-75" width="240" height="150" rx="10" fill="${col}" stroke="#8a7a58" stroke-width="4"/><path d="M-120,-75 L0,15 L120,-75" fill="none" stroke="#8a7a58" stroke-width="4"/>${txt(0, 52, lab, { size: 32, color: '#7a2a20', shadow: false, serif: true })}</g>`;
// 予約の札（三角プレート）
const rsv = (x, y, s = 1, lab = '予約') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,30 L-40,-30 L40,-30 L60,30 Z" fill="#f4efe2" stroke="#b08a4a" stroke-width="4"/>${txt(0, 12, lab, { size: 34, color: '#a0302a', shadow: false, serif: true })}</g>`;
// 1日の電気の使用量グラフ。lift=底上げ量、shift=昼の谷に移す量
const dayCurve = (x0, y0, w, h, lift = 0, prog = 1, o = {}) => { const f = (u) => { const base = .35 + .18 * Math.sin((u - .25) * Math.PI * 2 - .5) + .32 * Math.exp(-Math.pow((u - .76) / .07, 2)) - (o.cut || 0) * .2 * Math.exp(-Math.pow((u - .76) / .07, 2)); return base + lift; };
  let d = ''; const n = Math.max(2, Math.floor(60 * prog)); for (let i = 0; i <= n; i++) { const u = i / 60; d += (i ? ' L' : 'M') + (x0 + u * w).toFixed(1) + ',' + (y0 + h - f(u) * h).toFixed(1); }
  let g = `<path d="M${x0},${y0 + h} H${x0 + w}" stroke="${C.gray}" stroke-width="4"/>` + ['0時', '6時', '12時', '18時', '24時'].map((s0, i) => txt(x0 + w * i / 4, y0 + h + 44, s0, { size: 26, color: DIM })).join('');
  g += `<path d="${d} L${x0 + n / 60 * w},${y0 + h} L${x0},${y0 + h} Z" fill="${o.fill || 'rgba(255,200,90,.18)'}"/><path d="${d}" stroke="${o.col || Y}" stroke-width="7" fill="none" stroke-linejoin="round"/>`;
  return { g, peakY: y0 + h - f(.76) * h, f }; };
// 折れ線
const lineChart = (t, pts, o) => { const { x0, x1, y0, y1, v0, v1 } = o; const X = (i) => x0 + (x1 - x0) * i / (pts.length - 1), Yv = (v) => y1 - (v - v0) / (v1 - v0) * (y1 - y0);
  let g = `<path d="M${x0},${y1} H${x1}" stroke="${C.gray}" stroke-width="3"/>`; const n = Math.max(2, Math.ceil(pts.length * easeOut(clamp((t - (o.t0 || .4)) / (o.dur || 2.4)))));
  g += `<path d="M${pts.slice(0, n).map((p, i) => X(i) + ',' + Yv(p[1])).join(' L')}" stroke="${o.col || Y}" stroke-width="7" fill="none" stroke-linejoin="round"/>`;
  pts.slice(0, n).forEach((p, i) => { const hi = (o.hi || []).includes(i); g += `<circle cx="${X(i)}" cy="${Yv(p[1])}" r="${hi ? 12 : 8}" fill="${hi ? RED : (o.col || Y)}"/>` + txt(X(i), y1 + 42, p[0], { size: 26, color: DIM }) + ((o.labels || []).includes(i) ? txt(X(i), Yv(p[1]) - 26, p[1] + (o.unit || ''), { size: 36, color: hi ? RED : C.fg }) : ''); });
  return g; };
// 荷札（目次・まとめ）
const nifuda = (x, y, s0, k, col = Y, w = 760, size = 44, rot = 0) => `<g opacity="${k}" transform="translate(${x + (1 - k) * 60},${y}) rotate(${rot})"><path d="M0,-50 H${w - 40} L${w},0 L${w - 40},50 H0 Z" fill="#efe3c4" stroke="#8a7a58" stroke-width="4"/><circle cx="${w - 44}" cy="0" r="11" fill="#2a2420"/>` + txt(36, size * .36, s0, { size, color: '#2a2420', anchor: 'start', shadow: false, serif: true }) + `<rect x="0" y="-50" width="14" height="100" fill="${col}"/></g>`;
// スマホ（2D）
const phone2 = (x, y, s, inner = '') => `<g transform="translate(${x},${y}) scale(${s})" filter="url(#sh)"><rect x="-130" y="-250" width="260" height="500" rx="36" fill="#121317"/><rect x="-114" y="-226" width="228" height="452" rx="24" fill="#f7f6f2"/>${inner}</g>`;

// ===== 3D 共通 =====
const bright = (o = {}) => { const S = makeScene({ bg: o.bg || '#1c1a22', hemi: o.hemi ?? 1.1, exposure: o.exp ?? 1.25, sky: '#e8ecff', ground: '#3a3030', bloom: o.bloom ?? .35, bloomTh: o.bloomTh ?? .85, fov: o.fov || 32, fog: o.fog });
  if (o.floor !== false) box(S.s, 60, .04, 60, mat(o.floor || '#2e2a30', { r: .85 }), 0, -.02, 0);
  sun(S.s, '#fff6ea', o.sun ?? 1.8, 3, 8, 6, o.sunSize || 10); lamp(S.s, '#ffe2c0', 2.2, 14, -4, 4, 4, false); lamp(S.s, '#c8d4ff', 1.6, 14, 4, 3.5, 3, false); return S; };
// 夜の舞台
const night = (o = {}) => bright({ bg: '#0a0d18', hemi: o.hemi ?? 1.05, exp: 1.25, sun: o.sun ?? .8, bloom: o.bloom ?? .3, bloomTh: .88, floor: o.floor || '#191b24', fog: o.fog === false ? undefined : ['#0a0d18', o.f0 || 16, o.f1 || 46], fov: o.fov, sunSize: 18 });
const winMat = () => new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffc870', emissiveIntensity: .75 });
const label = (tx, bg = '#ffffff', fg = '#1a1a1a', w = 256, h = 128, size = 64) => new THREE.MeshStandardMaterial({ map: canvasTex(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.font = `900 ${size}px 'Noto Sans CJK JP'`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tx, W / 2, H / 2 + 4); }), roughness: .7 });
// ビル街（窓あり）。返り値：ビル一覧
function city3(s, cx, cz, nx = 6, nz = 4, sp = 1.5, hMax = 3, seed = 0, o = {}) { const wm = o.winM || winMat(), cols = ['#5a6a8a', '#7a6a6a', '#6a7a6a', '#8a8a9a', '#5a5a72'], out = [];
  for (let i = 0; i < nx * nz; i++) { const gx = (i % nx) - (nx - 1) / 2, gz = Math.floor(i / nx) - (nz - 1) / 2, w = .6 + rr(i + seed) * .5, h = .6 + rr(i + seed + 3) * hMax, x = cx + gx * sp + (rr(i + 7 + seed) - .5) * .3, z = cz + gz * sp + (rr(i + 9 + seed) - .5) * .3;
    const b = box(s, w, h, w, mat(cols[i % 5], { r: .7 }), x, h / 2, z); out.push({ x, z, h, w, b });
    for (let r = 0; r < Math.floor(h / .4); r++) for (const sx of [-1, 1]) { if (rr(i * 13 + r + seed) < .35) continue; const wd = box(s, .13, .12, .01, wm, x + sx * w * .22, .3 + r * .4, z + w / 2 + .006); wd.castShadow = false; } }
  return out; }
// データセンター（窓のない巨大な箱）。fansが回る
function dc3(s, x, z, w = 6, h = 1.8, d = 3.6, o = {}) { const g = new THREE.Group(); s.add(g); g.position.set(x, 0, z); g.rotation.y = o.ry || 0;
  box(g, w, h, d, mat(o.col || '#3c4250', { r: .55, m: .2 }), 0, h / 2, 0); box(g, w + .1, .08, d + .1, mat('#2a2e38'), 0, h + .04, 0);
  const sm = new THREE.MeshStandardMaterial({ color: CY, emissive: CY, emissiveIntensity: (o.slit ?? 1.6) * .45 }); g.userData.slit = sm;
  for (let i = 0; i < 3; i++) { const yy = h * (.3 + i * .22); box(g, w * .86, .045, .01, sm, 0, yy, d / 2 + .006).castShadow = false; box(g, .01, .045, d * .8, sm, w / 2 + .006, yy, 0).castShadow = false; box(g, .01, .045, d * .8, sm, -w / 2 - .006, yy, 0).castShadow = false; }
  const fans = []; const nf = Math.max(2, Math.round(w / 1.1)), nd = Math.max(1, Math.round(d / 1.4));
  for (let a = 0; a < nf; a++) for (let b = 0; b < nd; b++) { const fx = -w / 2 + (a + .5) * w / nf, fz = -d / 2 + (b + .5) * d / nd; cyl(g, .32, .32, .16, mat('#262a33'), fx, h + .16, fz, 16);
    const bl = new THREE.Group(); bl.position.set(fx, h + .25, fz); g.add(bl); for (let k = 0; k < 3; k++) { const m = box(bl, .5, .02, .1, mat('#8a90a0', { m: .6 })); m.rotation.y = k * Math.PI / 3; } fans.push(bl); }
  g.userData.fans = fans; g.userData.spin = (t) => fans.forEach((f, i) => f.rotation.y = t * 6 + i); g.userData.h = h; return g; }
// 家（立体）
function home3(s, x, z, sc = 1, o = {}) { const g = new THREE.Group(); s.add(g); g.position.set(x, 0, z); g.scale.setScalar(sc); g.rotation.y = o.ry || 0;
  box(g, .9, .62, .8, mat(o.wall || '#d8ccb8', { r: .85 }), 0, .31, 0); const rf = new THREE.Mesh(new THREE.ConeGeometry(.78, .42, 4), mat(o.roof || '#a8503a', { r: .8 })); rf.position.y = .83; rf.rotation.y = Math.PI / 4; rf.castShadow = true; g.add(rf);
  const wm = new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffc070', emissiveIntensity: (o.lit ?? 1.2) * .7 }); g.userData.win = wm;
  box(g, .22, .18, .01, wm, -.2, .38, .406).castShadow = false; box(g, .22, .18, .01, wm, .2, .38, .406).castShadow = false; box(g, .16, .3, .01, mat('#5a3a26'), 0, .15, .406); return g; }
// 鉄塔（立体）
function tower3(s, x, z, h = 2.6, ry = 0) { const g = new THREE.Group(); s.add(g); g.position.set(x, 0, z); g.rotation.y = ry; const m = mat('#9aa2b0', { m: .7, r: .35 });
  const b = .34, tp = .07, ang = Math.atan((b - tp) / (h * .92)), L = h * .92 / Math.cos(ang);
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(.022, .034, L, 5), m); leg.position.set(sx * (b + tp) / 2, h * .46, sz * (b + tp) / 2); leg.rotation.z = sx * ang; leg.rotation.x = -sz * ang; leg.castShadow = true; g.add(leg); }
  const wAt = (yy) => 2 * (b - (b - tp) * yy / .92);
  for (const yy of [.15, .35, .55, .75]) { const w = wAt(yy); box(g, w, .025, .025, m, 0, h * yy, w / 2); box(g, w, .025, .025, m, 0, h * yy, -w / 2); box(g, .025, .025, w, m, w / 2, h * yy, 0); box(g, .025, .025, w, m, -w / 2, h * yy, 0); }
  cyl(g, .03, .03, h * .12, m, 0, h * .97, 0, 5); box(g, 1.3, .045, .045, m, 0, h * .9, 0); box(g, 1.0, .045, .045, m, 0, h * .75, 0);
  for (const xx of [-.6, .6, -.45, .45]) { const ins = cyl(g, .02, .02, .14, mat('#c8b080'), xx, (Math.abs(xx) > .5 ? h * .9 : h * .75) - .08, 0, 6); }
  g.userData.arm = [h * .9, .62]; return g; }
// 電線：2点の間をたるませた管。光の粒が流れる
function wire3(s, a, b, col = '#c8d0e0', sag = .5, r = .012) { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector3(lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * sag, lerp(a[2], b[2], u))); }
  const cv = new THREE.CatmullRomCurve3(pts); const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 40, r, 5), mat(col, { m: .5, r: .4 })); s.add(m); return cv; }
function flow3(s, curves, n = 8, col = '#ffe08a', size = .06) { const m = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .9 }); const bs = [];
  curves.forEach((cv, ci) => { for (let k = 0; k < n; k++) { const b = ball(s, size, m, 0, 0, 0, 1); b.castShadow = false; b.userData = { cv, ph: k / n, ci }; bs.push(b); } });
  return { m, set(t, sp = .25, on = 1) { bs.forEach(b => { const u = b.userData; b.visible = on > 0; const q = ((t * sp + u.ph) % 1 + 1) % 1; b.position.copy(u.cv.getPointAt(q)); }); } }; }
// 火力発電所（立体）
function plant3(s, x, z, sc = 1, o = {}) { const g = new THREE.Group(); s.add(g); g.position.set(x, 0, z); g.scale.setScalar(sc); g.rotation.y = o.ry || 0;
  box(g, 2.2, 1, 1.4, mat(o.col || '#6a707c', { r: .7 }), 0, .5, 0); box(g, 1, 1.5, 1, mat('#7a808c'), -1.4, .75, 0); cyl(g, .16, .22, 3.2, mat('#9aa0aa'), .6, 1.6, -.3, 12); cyl(g, .14, .2, 2.6, mat('#9aa0aa'), 1.0, 1.3, .2, 12);
  const wm = new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffc070', emissiveIntensity: o.lit ?? 1 }); g.userData.win = wm; for (let i = 0; i < 4; i++) box(g, .28, .18, .01, wm, -.8 + i * .5, .6, .706).castShadow = false;
  const sm = new THREE.MeshStandardMaterial({ color: '#d8dce4', transparent: true, opacity: .5, roughness: 1 }); const puffs = []; for (let i = 0; i < 6; i++) { const p = ball(g, .3, sm, .6, 3.3, -.3, 1); p.castShadow = false; puffs.push(p); }
  g.userData.smoke = (t, k = 1) => { sm.opacity = .45 * k; puffs.forEach((p, i) => { const q = (t * .25 + i / 6) % 1; p.position.set(.6 + q * .9, 3.3 + q * 2.2, -.3); p.scale.setScalar((.5 + q * 1.6) * (k > 0 ? 1 : .001)); }); }; g.userData.smoke(0, o.smoke ?? 1); return g; }
// 変電所
function subst3(s, x, z) { const g = new THREE.Group(); s.add(g); g.position.set(x, 0, z); box(g, 2, .05, 1.6, mat('#4a4e58'), 0, .03, 0);
  for (let i = 0; i < 3; i++) { box(g, .42, .55, .42, mat('#8a909c', { m: .4 }), -.6 + i * .6, .3, 0); cyl(g, .05, .05, .5, mat('#c8b080'), -.6 + i * .6, .8, 0, 8); }
  for (const xx of [-.95, .95]) box(g, .05, 1.2, .05, mat('#9aa2b0'), xx, .6, -.7); box(g, 2, .05, .05, mat('#9aa2b0'), 0, 1.2, -.7); return g; }
// 3D の板（キャンバスに描いた札）
const sign3 = (s, w, h, draw, x, y, z, ry = 0) => { const m = new THREE.MeshStandardMaterial({ map: canvasTex(Math.round(w * 200), Math.round(h * 200), draw), roughness: .8, emissive: '#ffffff', emissiveIntensity: .12 }); m.emissiveMap = m.map; const p = plane(s, w, h, m, x, y, z); p.rotation.y = ry; return p; };
const signTxt = (s0, bg = '#f4efe2', fg = '#a0302a', size = 90) => (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(8, 8, W - 16, H - 16); g.fillStyle = fg; g.font = `900 ${size}px 'Noto Serif CJK JP'`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s0, W / 2, H / 2 + 6); };
// 明細書の3D（机の上）
const billTex = (hi = -1, extra = null) => canvasTex(520, 680, (g, W, H) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2622'; g.font = "900 34px 'Noto Serif CJK JP'"; g.textAlign = 'center'; g.fillText('電気ご使用量のお知らせ', W / 2, 70); g.fillRect(40, 96, W - 80, 3);
  g.font = "700 30px 'Noto Sans CJK JP'"; g.textAlign = 'left'; ['ご使用量　260kWh', '電気そのもの', '電線の使用料', '燃料費の調整', '再エネ賦課金', 'ご請求額　9,8XX円'].forEach((s0, i) => { if (i === hi) { g.fillStyle = 'rgba(255,200,60,.45)'; g.fillRect(30, 140 + i * 82, W - 60, 60); } g.fillStyle = '#2a2622'; g.fillText(s0, 50, 182 + i * 82); g.fillStyle = '#ddd3bd'; g.fillRect(40, 204 + i * 82, W - 80, 2); });
  if (extra) extra(g, W, H); });
const SC = []; const N = 132;
for (let i = 0; i < N; i++) SC[i] = K(() => '', CHI(i));
// ===== プロローグ・第1章（0〜24）=====
// --- 0 3D：夜の東京のジオラマと、同じ大きさの窓のない倉庫 ---
SC[0] = { build() { const S = night({ f0: 18, f1: 50 }); const s = S.s;
  const blds = city3(s, -4.2, 0, 6, 5, 1.25, 3.2, 0); const D = dc3(s, 4.6, 0, 5.4, 2.4, 5.6);
  lamp(s, '#9fd8ff', 4, 9, 4.6, 3.6, 2.5, false);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); const k = ease(t / dur);
    camMove(S.cam, [-.5, 10, 19], [1, 9, 17.5], [0, .8, 0], [.3, 1, 0], k);
    D.position.y = -2.4 * (1 - easeOut(clamp((t - .3) / 1.6)));
    let o = '';
    if (t > 1.8) { const [x, y] = proj(S.cam, -4.2, 4.6, 0); o += `<g opacity="${fade(t, 1.8)}">` + tag(x, y, '東京都の1年分', Y, 1, 40) + '</g>'; }
    if (t > 3) { const [x, y] = proj(S.cam, 4.6, 3.6, 0); o += `<g opacity="${fade(t, 3)}">` + tag(x, y, 'データセンター（東電の管内）', CY, 1, 40) + '</g>'; }
    if (t > 4.6) o += `<g opacity="${fade(t, 4.6)}">` + cap(860, 'ほぼ同じ量の電気', Y, 52) + '</g>';
    return ovSvg(o + srcBox(SRC[5])); } }; } };

// --- 1 3D：夜の住宅街。メーターが速く回る→お知らせ ---
SC[1] = { build() { const S = night({ f0: 12, f1: 34 }); const s = S.s; const hs = [];
  for (let i = 0; i < 12; i++) hs.push(home3(s, (i % 6 - 2.5) * 1.7, Math.floor(i / 6) * -2.2 + 1, 1, { roof: ['#a8503a', '#5a6a8a', '#7a6a4a'][i % 3] }));
  box(s, 14, .021, 1.2, mat('#3a3c48'), 0, .012, 2.4);
  return { render() { S.render(); }, update(t, dur) { camMove(S.cam, [0, 3.6, 9.5], [.6, 2.6, 7], [0, .6, 0], [-.6, .5, 1], ease(t / dur));
    hs.forEach((h, i) => h.userData.win.emissiveIntensity = .7 + .15 * Math.sin(t * 2 + i));
    let o = ''; const sp = 1 + clamp((t - 1) / 2) * 6;
    o += `<g opacity="${fade(t, .5)}">` + meter2(1560, 420, 1.05, t * sp, 1) + '</g>';
    if (t > 3.2) o += `<g opacity="${fade(t, 3.2)}" transform="translate(${(1 - fade(t, 3.2)) * 120},0)">` + envl(1560, 760, 1.2, -4, '値上げ') + '</g>';
    if (t > 4.6) o += `<g opacity="${fade(t, 4.6)}">` + capAt(640, 210, '11月　大手電力が一斉に値上げ', Y, 46) + '</g>';
    return ovSvg(o + srcBox(SRC[11])); } }; } };

// --- 2 2D：スマホでAIに質問→メーター？→半分正解・半分はずれ ---
SC[2] = K((t) => R([
  { at: 0, f: (lt) => phone2(520, 470, 1.1, `<rect x="-80" y="-150" width="190" height="70" rx="30" fill="#4a86c8"/>` + txt(15, -104, 'AIに質問', { size: 34, color: '#fff', shadow: false }) + `<rect x="-100" y="-50" width="170" height="60" rx="26" fill="#e4e2dc"/>` + txt(-15, -10, '…', { size: 40, color: '#333', shadow: false })) },
  { at: .9, f: (lt) => arrow(700, 470, 1080, 470, Y, easeOut(lt / .6), 10) },
  { at: 1.2, f: (lt, T) => meter2(1320, 440, 1.0, T * 3, 1) + txt(1320, 220, '？', { size: 120, color: Y }) },
  { at: 4.2, slide: 0, f: (lt) => `<g transform="translate(960,800) scale(${pop(lt / .4)})"><rect x="-360" y="-60" width="360" height="110" rx="16" fill="${GRN}"/><rect x="0" y="-60" width="360" height="110" rx="16" fill="${RED}"/>` + txt(-180, 18, '半分正解', { size: 52, color: '#10140f', shadow: false, serif: true }) + txt(180, 18, '半分はずれ', { size: 52, color: '#fff', shadow: false, serif: true }) + '</g>', sfx: 'pop' }], t), CHI(2));

// --- 3 2D：『AI1回＝？』の札 ---
SC[3] = K((t) => R([ref(1), { at: .2, f: (lt) => qbub(620, 450, 3.2) },
  { at: .8, f: () => big(960, 500, '＝', C.fg, 160) },
  { at: 1.4, f: (lt) => `<g transform="translate(1330,450) scale(${pop(lt / .4)})">` + card(-200, -160, 400, 320, { fill: '#141219', stroke: Y, sw: 5 }) + txt(0, 60, '？', { size: 200, color: Y }) + '</g>', sfx: 'pop' },
  { at: 3.6, f: () => cap(830, 'テレビを数秒つけたくらい', Y, 48) }], t), CHI(3));

// --- 4 3D：小さな家から遠くの巨大倉庫へお金が流れる ---
SC[4] = { build() { const S = night({ f0: 14, f1: 44 }); const s = S.s; const H = home3(s, -5, 2, 1.3, { lit: .5 }); const D = dc3(s, 5, -4, 6, 2.6, 4);
  lamp(s, '#9fd8ff', 4, 9, 5, 3.8, -2, false); const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(-5, 1.4, 2), new THREE.Vector3(-1, 3, 0), new THREE.Vector3(3, 3.4, -2), new THREE.Vector3(5, 2.8, -3)]);
  const cm = mat('#e8c04a', { m: .7, r: .3, e: '#a07a10', ei: .5 }); const cs = []; for (let i = 0; i < 14; i++) { const c = cyl(s, .16, .16, .04, cm, 0, 0, 0, 20); c.rotation.x = Math.PI / 2; cs.push(c); }
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); camMove(S.cam, [-2, 6, 16], [0, 5.5, 15], [0, 1.2, -1], [.5, 1.2, -1.2], ease(t / dur));
    cs.forEach((c, i) => { const q = (t * .22 + i / 14) % 1; c.visible = t > .8; c.position.copy(cv.getPointAt(q)); c.rotation.z = t * 3 + i; });
    let o = ''; if (t > 1) { const [x, y] = proj(S.cam, -5, 2.6, 2); o += `<g opacity="${fade(t, 1)}">` + tag(x, y - 30, '電気をほとんど使わない家', Y, 1, 34) + '</g>'; }
    if (t > 2.2) { const [x, y] = proj(S.cam, 5, 3.6, -4); o += `<g opacity="${fade(t, 2.2)}">` + tag(x, y - 30, 'データセンター', CY, 1, 34) + '</g>'; }
    if (t > 3.8) o += `<g opacity="${fade(t, 3.8)}">` + cap(860, 'データセンターのための「予約代」', Y, 48) + '</g>';
    return ovSvg(o + capAt(250, 130, 'アメリカ', '#fff', 40)); } }; } };

// --- 5 2D：犯人のシルエット3体＋AIに『容疑者』 ---
const suspect = (x, y, lab, col, k, s = 1) => `<g opacity="${k}" transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-150" r="60" fill="${col}"/><path d="M-100,90 Q-100,-60 0,-70 Q100,-60 100,90 Z" fill="${col}"/>` + `<rect x="-110" y="110" width="220" height="70" rx="10" fill="#141219" stroke="#8a8494" stroke-width="3"/>` + txt(0, 158, lab, { size: 38, color: '#fff', shadow: false }) + '</g>';
SC[5] = K((t) => { let g = `<rect x="160" y="180" width="1600" height="560" fill="url(#gr)" opacity=".0"/>`; for (let i = 0; i < 6; i++) g += `<path d="M200,${260 + i * 90} H1720" stroke="rgba(255,255,255,.07)" stroke-width="3"/>`;
  return g + R([{ at: .2, f: (lt) => suspect(520, 520, '燃料', '#4a4658', 1) }, { at: .6, f: () => suspect(960, 520, '補助金', '#4a4658', 1) }, { at: 1, f: () => suspect(1400, 520, 'AI', '#4a7ab0', 1) },
    { at: 2, f: (lt) => stampT(1400, 300, pop(lt / .4), '容疑者', RED, 48), sfx: 'stamp' },
    { at: 3.3, f: (lt) => `<g opacity="${fade(lt, 0)}">` + txt(960, 170, '今いちばんの犯人は、AIではない？', { size: 50, serif: true }) + '</g>' },
    { at: 5.2, f: (lt) => envl(1680, 820, 1, -8, 'AIの請求書') + txt(1500, 830, '遅れて届く→', { size: 36, color: Y, anchor: 'end' }) }], t); }, CHI(5));

// --- 6 2D：目次（荷札7枚） ---
const TOC = ['第1章　AIに1回聞くと、テレビ9秒分', '第2章　東京都1つ分の電気を食う「倉庫」', '第3章　電気代は「使った分」だけじゃない', '第4章　アメリカでは、もう請求書に届いた', '第5章　日本にも、同じ仕組みがある', '第6章　今の値上げの主犯は、AIじゃない', '第7章　電気代を守る手'];
SC[6] = K((t) => { let g = head('目次', { y: 130, size: 50 }); TOC.forEach((s0, i) => { const k = fade(t, .4 + i * .9, .5); g += nifuda(i % 2 ? 1000 : 120, 230 + i * 96, s0, k, i % 2 ? CY : Y, 800, 30, i % 2 ? 1.5 : -1.5); }); return g; }, CHI(6));

// --- 7 3D：机の上のスマホ。画面に『質問』 ---
SC[7] = { build() { const S = bright({ bg: '#16141c', floor: '#2a2420' }); const s = S.s; box(s, 5, .12, 3, mat('#6a4a34', { r: .6 }), 0, .7, 0); for (const [x, z] of [[-2.2, -1.2], [2.2, -1.2], [-2.2, 1.2], [2.2, 1.2]]) box(s, .12, .7, .12, mat('#4a3424'), x, .35, z);
  const ph = new THREE.Group(); s.add(ph); ph.position.set(0, .79, .1); box(ph, .8, .04, 1.6, mat('#111317', { m: .5, r: .3 }), 0, 0, 0);
  const scr = new THREE.MeshStandardMaterial({ map: canvasTex(400, 800, (g, W, H) => { g.fillStyle = '#f7f6f2'; g.fillRect(0, 0, W, H); g.fillStyle = '#4a86c8'; g.beginPath(); g.roundRect(70, 260, 300, 120, 50); g.fill(); g.fillStyle = '#fff'; g.font = "900 56px 'Noto Sans CJK JP'"; g.textAlign = 'center'; g.fillText('質問', 220, 340); g.fillStyle = '#e4e2dc'; g.beginPath(); g.roundRect(30, 440, 260, 100, 44); g.fill(); g.fillStyle = '#556'; g.fillText('…', 160, 506); }), emissive: '#fff', emissiveIntensity: .12 }); scr.emissiveMap = scr.map;
  const sp = plane(ph, .7, 1.48, scr, 0, .025, 0); sp.rotation.x = -Math.PI / 2;
  const cup = cyl(s, .22, .18, .4, mat('#e8e2d6'), 1.4, .96, -.4, 20);
  return { render() { S.render(); }, update(t, dur) { camMove(S.cam, [0, 4.2, 3.2], [.3, 3.2, 2.4], [0, .8, .1], [0, .8, .1], ease(t / dur));
    let o = ''; if (t > 1.4) o += `<g opacity="${fade(t, 1.4)}">` + cap(860, 'AIに1回質問すると、電気はどれくらい？', Y, 46) + '</g>'; return ovSvg(o); } }; } };

// --- 8 2D：吹き出し1個＝テレビ9秒 ---
const timerTxt = (x, y, sec, col = Y) => `<g transform="translate(${x},${y})"><circle r="70" fill="#141219" stroke="${col}" stroke-width="6"/><path d="M0,0 L0,-50" stroke="${col}" stroke-width="6" transform="rotate(${sec * 40})"/>` + txt(0, 120, sec.toFixed(0) + '秒', { size: 48, color: col }) + '</g>';
SC[8] = K((t) => R([ref(1), { at: .2, f: () => qbub(470, 440, 3) + txt(470, 640, 'ジェミニ　1回', { size: 40 }) },
  { at: 1.2, f: () => big(800, 470, '＝', C.fg, 130) },
  { at: 1.8, f: (lt) => tv2(1180, 430, 1.4, 1) + timerTxt(1520, 400, Math.min(9, lt * 3)) , sfx: 'tick' },
  { at: 3.4, f: () => tag(470, 760, '0.24ワットアワー', Y, 1, 42) },
  { at: 4.6, f: () => tag(1260, 760, 'テレビ　約9秒', Y, 1, 42) }], t), CHI(8));

// --- 9 2D：吹き出し1個＝オーブン1秒 ---
const oven2 = (x, y, s = 1, on = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-100" width="300" height="200" rx="14" fill="#d8dce4" stroke="#7a808c" stroke-width="6"/><rect x="-124" y="-74" width="180" height="148" rx="8" fill="${on ? '#ff9a3d' : '#3a3640'}" opacity="${on ? .85 : 1}"/><circle cx="100" cy="-40" r="16" fill="#7a808c"/><circle cx="100" cy="20" r="16" fill="#7a808c"/></g>`;
SC[9] = K((t) => R([ref(1), { at: .2, f: () => qbub(470, 440, 3, '#d8f0e4') + txt(470, 640, 'チャットGPT　1回', { size: 40 }) },
  { at: 1.2, f: () => big(800, 470, '＝', C.fg, 130) },
  { at: 1.8, f: (lt) => oven2(1200, 440, 1.3, Math.sin(lt * 12) > -.6 ? 1 : 0) + timerTxt(1560, 400, Math.min(1, lt)), sfx: 'tick' },
  { at: 3.4, f: () => tag(470, 760, '0.34ワットアワー', Y, 1, 42) },
  { at: 4.6, f: () => tag(1260, 760, 'オーブン　1秒ちょっと', Y, 1, 42) }], t), CHI(9));

// --- 10 2D：『電気代を下げる方法は？』→テレビ9秒分のレシート ---
SC[10] = K((t) => R([{ at: 0, f: () => phone2(520, 480, 1.1, `<rect x="-104" y="-170" width="210" height="110" rx="30" fill="#4a86c8"/>` + txt(0, -126, '電気代を', { size: 30, color: '#fff', shadow: false }) + txt(0, -88, '下げる方法は？', { size: 30, color: '#fff', shadow: false })) },
  { at: 1.6, f: (lt) => { const h = 420 * easeOut(lt / 1); return `<g transform="translate(1250,250)"><clipPath id="rc"><rect x="-260" y="0" width="520" height="${h}"/></clipPath><g clip-path="url(#rc)"><path d="M-230,0 H230 V400 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 l-20,-20 l-20,20 V0" fill="#f4efe2"/>` + txt(0, 60, 'レシート', { size: 36, color: '#2a2622', shadow: false, serif: true }) + `<path d="M-190,90 H190" stroke="#b8ad96" stroke-width="3" stroke-dasharray="8 6"/>` + txt(-190, 160, 'AI 1回', { size: 34, anchor: 'start', color: '#2a2622', shadow: false }) + txt(190, 160, 'テレビ9秒分', { size: 34, anchor: 'end', color: '#a0302a', shadow: false }) + txt(-190, 240, '節約の効果', { size: 34, anchor: 'start', color: '#2a2622', shadow: false }) + txt(190, 240, 'それ以上', { size: 34, anchor: 'end', color: '#2a6a2a', shadow: false }) + '</g></g>'; }, sfx: 'tick' },
  { at: 5, f: () => cap(850, '質問の電気代は、ほぼ確実に安い', Y, 46) }], t), CHI(10));

// --- 11 2D：100個の吹き出しが並ぶ。テレビ15分のゲージに届かない ---
SC[11] = K((t) => { let g = head('1日に100回質問しても…', { y: 170, size: 50 }); const n = Math.floor(100 * easeOut(clamp((t - .4) / 2.6)));
  for (let i = 0; i < n; i++) g += qbub(260 + (i % 20) * 58, 300 + Math.floor(i / 20) * 66, .55);
  const gk = easeOut(clamp((t - 2.6) / 1.6)); g += `<rect x="260" y="700" width="1400" height="56" rx="28" fill="${C.dark}"/><rect x="260" y="700" width="${1400 * .4 * gk}" height="56" rx="28" fill="${Y}"/><path d="M1660,680 V776" stroke="${RED}" stroke-width="6"/>` + txt(1660, 820, 'テレビ15分', { size: 34, color: RED }) + txt(260 + 1400 * .4 * gk + 20, 742, gk > .2 ? '約6分ぶん' : '', { size: 34, color: Y, anchor: 'start' });
  return g; }, CHI(11));

// --- 12 3D：スマホの裏から光の線が地面の下を通って遠くへ ---
SC[12] = { build() { const S = night({ f0: 18, f1: 50, hemi: 1.1 }); const s = S.s; const ph = new THREE.Group(); s.add(ph); ph.position.set(-5, .2, 3); ph.scale.setScalar(2.2); box(ph, .5, .04, 1, mat('#111317', { m: .5 }), 0, 0, 0);
  const sm = new THREE.MeshStandardMaterial({ color: '#4a86c8', emissive: '#4a86c8', emissiveIntensity: .8 }); const sp = plane(ph, .44, .9, sm, 0, .025, 0); sp.rotation.x = -Math.PI / 2;
  const D = dc3(s, 6, -8, 6, 2.6, 4); lamp(s, '#9fd8ff', 4, 9, 6, 3.8, -6, false);
  const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(-5, .2, 3), new THREE.Vector3(-4, .06, 1), new THREE.Vector3(0, .06, -3), new THREE.Vector3(4, .06, -6), new THREE.Vector3(6, .3, -6)]);
  const lm = new THREE.MeshStandardMaterial({ color: CY, emissive: CY, emissiveIntensity: .7 }); const tube = new THREE.Mesh(new THREE.TubeGeometry(cv, 80, .09, 8), lm); s.add(tube);
  const F = flow3(s, [cv], 12, '#ffffff', .16);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); tube.geometry.setDrawRange(0, Math.floor(80 * 8 * 6 * easeOut(clamp((t - .4) / 2.2)))); F.set(t, .3, t > 2.2 ? 1 : 0);
    camMove(S.cam, [-9, 9, 12], [-7, 10, 13], [0, 0, -2], [.5, .3, -2.5], ease(t / dur));
    let o = ''; if (t > 2) o += `<g opacity="${fade(t, 2)}">` + cap(860, '問題は、回数と、その裏側', Y, 50) + '</g>'; return ovSvg(o); } }; } };

// --- 13 3D：夜の郊外の巨大な箱。屋上に冷却ファン ---
SC[13] = { build() { const S = night({ f0: 14, f1: 44 }); const s = S.s; const D = dc3(s, 0, 0, 7, 2.6, 4.4); lamp(s, '#9fd8ff', 4, 9, 0, 4, 3, false);
  for (let i = 0; i < 10; i++) { const tr = new THREE.Group(); s.add(tr); tr.position.set(-6 + i * 1.3, 0, 4.2); cyl(tr, .05, .07, .5, mat('#3a2a1c'), 0, .25, 0, 6); ball(tr, .35, mat('#24402a'), 0, .7, 0, 1); }
  box(s, 0.05, 1.2, 9, mat('#5a5e68'), -4.5, .6, 0); return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); camMove(S.cam, [-8, 3, 9], [-5, 6.5, 8], [0, 1.2, 0], [0, 2, 0], ease(t / dur));
    let o = ''; if (t > 3.8) o += `<g opacity="${fade(t, 3.8)}">` + cap(860, 'データセンター', CY, 58) + '</g>'; return ovSvg(o); } }; } };

// --- 14 実写：サーバーラックの通路（緑の窓） ---
SC[14] = K(() => '', CHI(14));

// --- 15 2D：電気→計算→熱→冷却→また電気のループ ---
SC[15] = K((t) => { const nodes = [['電気', 960, 250, Y], ['計算', 1340, 520, CY], ['熱', 960, 790, RED], ['冷やす', 580, 520, BLUE]]; let g = '';
  const k = clamp((t - .3) / 3.2); nodes.forEach(([s0, x, y, c], i) => { const a = clamp((k * 4 - i) * 2); g += `<g opacity="${a}" transform="translate(${x},${y}) scale(${pop(a)})"><circle r="110" fill="#141219" stroke="${c}" stroke-width="8"/>` + txt(0, 18, s0, { size: 50, color: c }) + '</g>';
    if (a >= 1 || i < 3) { const [_, x2, y2] = nodes[(i + 1) % 4], b = clamp((k * 4 - i - .5) * 2); if (b > 0) { const ang = Math.atan2(y2 - y, x2 - x); g += arrow(x + Math.cos(ang) * 130, y + Math.sin(ang) * 130, x2 - Math.cos(ang) * 130, y2 - Math.sin(ang) * 130, '#d8d2c4', b, 7); } } });
  if (t > 4.4) { const a = (t * 1.5) % (Math.PI * 2); g += `<circle cx="${960 + Math.cos(a) * 270}" cy="${520 + Math.sin(a) * 270}" r="16" fill="${Y}" filter="url(#glow)"/>`; }
  if (t > 4.4) g += `<g opacity="${fade(t, 4.4)}">` + txt(960, 540, 'また電気', { size: 40, color: Y }) + '</g>';
  return g; }, CHI(15));

// --- 16 2D：円グラフ：AIチップ58%／それ以外42% ---
SC[16] = K((t) => R([ref(1), { at: 0, f: () => head('AIのデータセンターで使う電気', { y: 160, size: 48 }) },
  { at: .4, f: (lt) => donut(700, 540, 230, [{ v: 58, c: CY }, { v: 42, c: ORG }], easeOut(lt / 1.6), { sw: 110 }) + txt(700, 560, '100', { size: 60, color: C.fg }) },
  { at: 1.6, f: () => txt(1080, 400, '計算する半導体', { size: 44, anchor: 'start', color: CY }) + txt(1080, 470, '58%', { size: 80, anchor: 'start', color: CY, serif: true }) },
  { at: 2.6, f: () => txt(1080, 620, 'それ以外', { size: 44, anchor: 'start', color: ORG }) + txt(1080, 700, '42%', { size: 80, anchor: 'start', color: ORG, serif: true }) },
  { at: 4, f: () => txt(1080, 770, '冷やす機械・待機の予備・建物', { size: 36, anchor: 'start', color: DIM }), sfx: 'pop' }], t), CHI(16));

// --- 17・18 3D：地球儀の上に電気の柱 415 → 945 ---
const globeSet = (grow) => ({ build() { const S = night({ f0: 20, f1: 60, fog: false }); const s = S.s;
  const tex = canvasTex(1024, 512, (g, W, H) => { g.fillStyle = '#1c3b5a'; g.fillRect(0, 0, W, H); const M = maps(); if (!M) return; const sx = W / 1600, sy = H / 860; g.save(); g.scale(sx, sy); g.fillStyle = '#c9b88f'; for (const c of M.world.countries) g.fill(new Path2D(c.d)); g.restore(); });
  const gm = new THREE.Mesh(new THREE.SphereGeometry(2, 64, 40), new THREE.MeshStandardMaterial({ map: tex, roughness: .7, emissive: '#fff', emissiveMap: tex, emissiveIntensity: .25 })); gm.position.set(0, 2.2, 0); gm.castShadow = true; s.add(gm);
  const pm = new THREE.MeshStandardMaterial({ color: '#e8b040', emissive: '#c88a20', emissiveIntensity: .45, roughness: .5 }); const pil = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 1, 24), pm); s.add(pil);
  const ref0 = new THREE.Mesh(new THREE.CylinderGeometry(.37, .37, .02, 24), mat('#ffffff', { e: '#fff', ei: .8 })); s.add(ref0); ref0.visible = !!grow;
  return { render() { S.render(); }, update(t, dur) { gm.rotation.y = t * .25 + 1.2; const h0 = 1.6, h1 = 3.65;
    const h = grow ? lerp(h0, h1, easeOut(clamp((t - .6) / 2.4))) : h0 * easeOut(clamp((t - .4) / 1.8));
    pil.scale.y = Math.max(.001, h); pil.position.set(0, 4.2 + h / 2, 0); ref0.position.set(0, 4.2 + h0, 0);
    if (grow) camMove(S.cam, [0, 5.4, 15], [1.2, 6.2, 16.5], [0, 5, 0], [0, 6, 0], ease(t / dur)); else camMove(S.cam, [0, 4.6, 12], [1.2, 5.6, 12.5], [0, 4.2, 0], [0, 5, 0], ease(t / dur));
    const [x, y] = proj(S.cam, .5, 4.2 + h, 0); let o = `<g opacity="${fade(t, .8)}">` + txt(x + 40, y + 20, (grow ? Math.round(lerp(415, 945, easeOut(clamp((t - .6) / 2.4)))) : 415) + '', { size: 110, color: Y, anchor: 'start', serif: true }) + txt(x + 44, y + 74, 'テラワットアワー', { size: 34, color: DIM, anchor: 'start' }) + '</g>';
    o += capAt(300, 150, grow ? '2030年（見通し）' : '2024年', '#fff', 44);
    if (grow && t > 3.4) o += `<g opacity="${fade(t, 3.4)}">` + cap(860, '2倍以上', Y, 60) + '</g>';
    if (!grow && t > 3) o += `<g opacity="${fade(t, 3)}">` + cap(860, '世界のデータセンターが使う電気', Y, 46) + '</g>';
    return ovSvg(o + srcBox(SRC[2])); } }; } });
SC[17] = globeSet(false); SC[18] = globeSet(true);

// --- 19 2D：電球が1年で33分の1に縮む ---
const bulb = (x, y, s, col = Y) => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-40" r="80" fill="${col}" opacity=".95"/><rect x="-36" y="34" width="72" height="50" rx="8" fill="#a8aebb"/><path d="M-36,52 H36 M-36,68 H36" stroke="#6a707c" stroke-width="5"/></g>`;
SC[19] = K((t) => { const k = easeOut(clamp((t - 1.2) / 2.2)), s = lerp(2.2, 2.2 / Math.sqrt(33), k); return R([ref(1),
  { at: 0, f: () => head('ジェミニ　1回あたりの電気', { y: 160, size: 48 }) },
  { at: .3, f: () => `<g opacity=".25">` + bulb(960, 560, 2.2, '#8a8494') + '</g>' + bulb(960, 560 - (1 - s / 2.2) * 0, s, Y) + `<g filter="url(#glow)">${bulb(960, 560, s, Y)}</g>` },
  { at: 1, f: () => txt(500, 560, '1年前', { size: 44, color: DIM }) },
  { at: 3.4, f: (lt) => `<g transform="translate(1440,540) scale(${pop(lt / .4)})">` + big(0, 40, '33分の1', Y, 110) + '</g>', sfx: 'pop' }], t); }, CHI(19));

// --- 20 2D：1回は小さくなるのに、吹き出しの数が爆発的に増える ---
SC[20] = K((t) => { let g = ''; const k = clamp((t - 3) / 5); const n = Math.floor(8 + 260 * k * k), s = lerp(1.6, .45, easeOut(clamp(t / 3)));
  for (let i = 0; i < n; i++) { const x = 200 + rr(i * 3) * 1520, y = 240 + rr(i * 7 + 1) * 600; g += qbub(x, y, s * (.8 + rr(i) * .4), i % 9 ? '#fff' : '#d8f0e4'); }
  g += `<rect x="560" y="120" width="800" height="90" rx="14" fill="#141219" opacity=".9"/>` + txt(960, 182, t < 3.2 ? '1回あたりは、どんどん小さく' : '安く速くなると、人はもっと使う', { size: 44, color: t < 3.2 ? C.fg : Y, serif: true });
  return g; }, CHI(20));

// --- 21 3D：燃費のいい車が観光地へ何度も走る ---
SC[21] = { build() { const S = bright({ bg: '#1a2030', floor: '#3a4a34', hemi: 1.2 }); const s = S.s; box(s, 1.6, .03, 40, mat('#3a3c44'), 0, .015, 0); for (let z = -18; z < 18; z += 2) box(s, .08, .032, .8, mat('#e8e0c8'), 0, .02, z);
  const car = new THREE.Group(); s.add(car); box(car, .8, .3, 1.6, mat('#4a8ad8', { m: .3, r: .4 }), 0, .3, 0); box(car, .66, .26, .8, mat('#a8c8e8', { m: .2, r: .2 }), 0, .55, -.1);
  for (const [x, z] of [[-.38, .5], [.38, .5], [-.38, -.5], [.38, -.5]]) { const w = cyl(car, .15, .15, .1, mat('#1a1a1e'), x, .15, z, 14); w.rotation.z = Math.PI / 2; }
  const mt = new THREE.Mesh(new THREE.ConeGeometry(5, 4, 6), mat('#5a6a7a')); mt.position.set(-2, 2, -24); s.add(mt); const cap0 = new THREE.Mesh(new THREE.ConeGeometry(1.6, 1.3, 6), mat('#f0f0f4')); cap0.position.set(-2, 3.4, -24); s.add(cap0);
  for (let i = 0; i < 16; i++) { const tr = new THREE.Group(); s.add(tr); tr.position.set((i % 2 ? 1 : -1) * (2 + rr(i) * 3), 0, -16 + i * 2.2); cyl(tr, .05, .07, .5, mat('#3a2a1c'), 0, .25, 0, 6); ball(tr, .4, mat('#3a6a3a'), 0, .75, 0, 1); }
  return { render() { S.render(); }, update(t, dur) { const q = (t * .28) % 1, dir = Math.floor(t * .28) % 2; car.position.set(dir ? -.4 : .4, 0, dir ? lerp(-14, 10, q) : lerp(10, -14, q)); car.rotation.y = dir ? Math.PI : 0;
    camMove(S.cam, [5, 4, 10], [5, 4.5, 6], [0, .5, -2], [0, .8, -6], ease(t / dur));
    let o = R([{ at: .6, f: () => tag(360, 180, '燃費がいい車', BLUE, 1, 40) }, { at: 1.8, f: () => tag(360, 290, '→ 遠出が増える', Y, 1, 40) }, { at: 3, f: () => tag(360, 400, '→ ガソリン代は増えた', RED, 1, 40), sfx: 'pop' }], t);
    if (t > 4.6) o += `<g opacity="${fade(t, 4.6)}">` + cap(860, 'AIの電気でも、同じことが', Y, 50) + '</g>'; return ovSvg(o); } }; } };

// --- 22 2D：945の柱の横に日本全体の柱 ---
SC[22] = K((t) => R([ref(2), { at: .2, f: (lt) => vbars(560, 230, 800, 520, [{ label: '世界のDC（2030年）', v: 945, c: Y, txt: '945' }, { label: '日本全体（今）', v: 900, c: '#c8c0b0', txt: '約900' }], 1000, lt, { gap: 200, ls: 36, vs: 60 }) },
  { at: 2.6, f: () => txt(1560, 560, '単位：テラワットアワー／年', { size: 30, color: DIM }) },
  { at: 3.4, f: () => tag(1500, 300, '少し上回る', Y, 1, 40), sfx: 'pop' }], t), CHI(22));

// --- 23 3D：地球儀の横に、光る日本列島がもう1つ浮かぶ ---
SC[23] = { build() { const S = night({ fog: false }); const s = S.s;
  const tex = canvasTex(1024, 512, (g, W, H) => { g.fillStyle = '#1c3b5a'; g.fillRect(0, 0, W, H); const M = maps(); if (!M) return; g.save(); g.scale(W / 1600, H / 860); g.fillStyle = '#c9b88f'; for (const c of M.world.countries) g.fill(new Path2D(c.d)); g.restore(); });
  const gm = new THREE.Mesh(new THREE.SphereGeometry(2, 64, 40), new THREE.MeshStandardMaterial({ map: tex, roughness: .7, emissive: '#fff', emissiveMap: tex, emissiveIntensity: .25 })); gm.position.set(-2.6, 2.4, 0); s.add(gm);
  const jt = canvasTex(1200, 900, (g, W, H) => { g.clearRect(0, 0, W, H); const M = maps(); if (!M) return; g.fillStyle = '#ffd86a'; g.fill(new Path2D(M.japan.d)); });
  const jm = new THREE.MeshStandardMaterial({ map: jt, transparent: true, emissive: '#ffc840', emissiveMap: jt, emissiveIntensity: .5, side: THREE.DoubleSide, depthWrite: false }); const jp = plane(s, 4, 3, jm, 3, 2.6, 0);
  return { render() { S.render(); }, update(t, dur) { gm.rotation.y = t * .25 + 3.4; const k = easeOut(clamp((t - .8) / 1.6)); jp.scale.setScalar(Math.max(.001, k)); jp.position.y = 2.6 + Math.sin(t * 1.4) * .12; jm.emissiveIntensity = .45 + .1 * Math.sin(t * 3);
    camMove(S.cam, [0, 3, 12], [.4, 3.4, 11], [0, 2.5, 0], [0, 2.5, 0], ease(t / dur));
    let o = ''; if (t > 1.6) { const [x, y] = proj(S.cam, 3, 4.3, 0); o += `<g opacity="${fade(t, 1.6)}">` + tag(x, y, '日本をもう1つ', Y, 1, 44) + '</g>'; } if (t > 3.4) o += `<g opacity="${fade(t, 3.4)}">` + cap(860, '2030年、世界のデータセンター', CY, 48) + '</g>'; return ovSvg(o); } }; } };

// --- 24 2D：小さな吹き出しが雪のように積もって山になる ---
SC[24] = K((t) => { let g = ''; const n = Math.floor(clamp(t / 7) * 420);
  for (let i = 0; i < n; i++) { const fall = clamp((t - i / 60) / 1.2), col = Math.floor(rr(i) * 40), hgt = Math.floor(i / 40);
    const gx = 260 + col * 35 + (hgt % 2) * 17, peak = 1 - Math.abs(col - 20) / 20, gy = 880 - hgt * 26 * (0.4 + peak * .9); const y0 = 100;
    if (hgt * 26 * (0.4 + peak * .9) > 520) continue; g += qbub(gx, lerp(y0, gy, ease(fall)), .42, i % 11 ? '#fff' : '#d8f0e4'); }
  g += R([{ at: .3, f: () => tag(420, 170, '1回はテレビ9秒', Y, 1, 40) }, { at: 2.6, f: () => tag(1480, 170, '毎日、何十億回', CY, 1, 40) }, { at: 7.4, f: () => cap(560, '犯人は、みんなの「1回」', Y, 56), sfx: 'pop' }], t);
  return g; }, CHI(24));
// ===== 第2章・第3章（25〜62）=====
// 県境つき日本地図（japan2）
const J2 = () => maps().japan2;
const VW = { all: [600, 450, .92], kanto: [650, 440, 4.2], kansai: [520, 520, 4], east: [640, 430, 2.2] };
const vp = (v, ox = 960, oy = 500) => (p) => [ox + (p[0] - v[0]) * v[2], oy + (p[1] - v[1]) * v[2]];
const jmap2 = (v, o = {}) => { const j = J2(), ox = o.ox ?? 960, oy = o.oy ?? 500, z = v[2];
  let g = `<g transform="translate(${ox - v[0] * z},${oy - v[1] * z}) scale(${z})">`;
  for (const [c, pf] of Object.entries(j.prefs)) { const f = (o.fills && o.fills[c]) || o.base || '#cfc8b8'; g += `<path d="${pf.d}" fill="${f}"/>`; }
  g += `<path d="${j.border}" fill="none" stroke="${o.stroke || '#1b1a20'}" stroke-width="${(1.6 / z).toFixed(3)}" opacity=".7"/></g>`; return g; };
const pc = (code) => J2().prefs[code].c;
const lerpV = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const pin = (x, y, k, col = RED, lab = '', size = 40) => `<g transform="translate(${x},${y}) scale(${pop(k)})"><path d="M0,0 C-30,-40 -34,-60 -34,-74 a34,34 0 1 1 68,0 C34,-60 30,-40 0,0 Z" fill="${col}" stroke="#fff" stroke-width="4"/><circle cx="0" cy="-74" r="12" fill="#fff"/></g>` + (lab ? `<g opacity="${clamp(k)}">` + capAt(x, y - 140, lab, col === RED ? Y : col, size) + '</g>' : '');

// --- 25 地図：日本地図 ---
SC[25] = K((t) => jmap2(VW.all, { base: '#cfc8b8' }) + R([{ at: .3, f: () => capAt(420, 300, '日本では？', Y, 56) }], t), CHI(25));

// --- 26 地図：日本→千葉→印西にピン ---
SC[26] = K((t) => { const k = ease(clamp((t - .6) / 2.2)), v = lerpV(VW.all, VW.kanto, k); const q = vp(v)([pc('12')[0] - 4, pc('12')[1] - 6]);
  return jmap2(v, { fills: { '12': k > .3 ? '#e8b04a' : '#cfc8b8' } }) + R([ref(6), { at: 2.8, f: (lt) => pin(q[0], q[1], lt / .4, RED, '千葉県　印西市', 44), sfx: 'pop' },
    { at: 4.6, f: () => capO(840, 'データセンター銀座', Y, 52) },
    { at: 5.8, f: () => tag(1560, 300, '地盤が固い', '#fff', 1, 34) + tag(1560, 400, '成田・都心に近い', '#fff', 1, 34) + tag(1560, 500, '電気と通信がそろう', '#fff', 1, 34) }], t); }, CHI(26));

// --- 27 3D：郊外に窓のない箱が何棟も『約30棟』 ---
SC[27] = { build() { const S = night({ f0: 22, f1: 60, hemi: 1 }); const s = S.s; const ds = [];
  for (let i = 0; i < 12; i++) { const D = dc3(s, (i % 4 - 1.5) * 5.4, Math.floor(i / 4) * -5 + 3, 4 + rr(i) * 1.4, 1.6 + rr(i + 2) * 1, 3, { slit: 1.2, col: ['#3c4250', '#454a58', '#363b48'][i % 3] }); ds.push(D); }
  for (let z = 5.6; z > -14; z -= 5) box(s, 30, .021, 1.2, mat('#2e3038'), 0, .012, z);
  return { render() { S.render(); }, update(t, dur) { ds.forEach(d => d.userData.spin(t)); camMove(S.cam, [-14, 14, 22], [-8, 12, 21], [0, 0, -2], [2, 0, -3], ease(t / dur));
    let o = R([ref(6), { at: 1, f: (lt) => `<g transform="translate(1560,220) scale(${pop(lt / .4)})">` + card(-210, -80, 420, 160, { fill: '#141219', stroke: CY, sw: 5 }) + txt(0, 34, '約30棟', { size: 84, color: CY, serif: true }) + '</g>', sfx: 'pop' },
      { at: 3.2, f: () => cap(860, '世界の大手IT企業を含む10社以上', Y, 46) }], t); return ovSvg(o); } }; } };

// --- 28 実写：郊外の倉庫のような建物 ---
SC[28] = K(() => '', CHI(28));

// --- 29 3D：巨大な倉庫に太い電線が何本もつながる『1500万kW』 ---
SC[29] = { build() { const S = night({ f0: 20, f1: 60, hemi: 1 }); const s = S.s; const D = dc3(s, 4, 0, 6.5, 2.6, 4.5); lamp(s, '#9fd8ff', 4, 9, 4, 4, 3, false);
  const cvs = []; for (let i = 0; i < 4; i++) { const T = tower3(s, -8 + i * 0, -6 + i * 3.6, 3.2, Math.PI / 2); cvs.push(wire3(s, [-8, 2.9, -6 + i * 3.6], [.75, 2.1, -1.5 + i * 1], '#c8d0e0', .7, .04)); }
  const F = flow3(s, cvs, 8, '#ffe08a', .1);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); F.set(t, .35, 1); camMove(S.cam, [-6, 7, 17], [-3, 6.5, 16], [-2, 1.5, -1], [-1, 1.5, -1], ease(t / dur));
    return ovSvg(R([ref(5), { at: 1.4, f: (lt) => `<g transform="translate(1440,200) scale(${pop(lt / .4)})">` + card(-300, -80, 600, 160, { fill: '#141219', stroke: Y, sw: 5 }) + txt(0, 34, '1500万kW', { size: 84, color: Y, serif: true }) + '</g>', sfx: 'pop' },
      { at: 3.4, f: () => cap(860, '送電網につなぐ「枠」を確保', Y, 46) }], t)); } }; } };

// --- 30 2D：円グラフ：東電エリアの電気の約3割がDC ---
SC[30] = K((t) => R([ref(5), { at: 0, f: () => head('仮に6割を使うと…', { y: 160, size: 48 }) },
  { at: .4, f: (lt) => donut(700, 530, 230, [{ v: 30, c: CY }, { v: 70, c: '#5a5666' }], easeOut(lt / 1.6), { sw: 110 }) },
  { at: 1.8, f: () => txt(1080, 420, '1年でおよそ', { size: 40, anchor: 'start' }) + txt(1080, 510, '790億kWh', { size: 80, anchor: 'start', color: CY, serif: true }) },
  { at: 4, f: () => txt(1080, 640, '東電の送電網の電気の', { size: 40, anchor: 'start' }) + txt(1080, 730, '約3割', { size: 90, anchor: 'start', color: Y, serif: true }), sfx: 'pop' }], t), CHI(30));

// --- 31 3D：東京のジオラマと、同じ高さまで積まれた電気の箱 ---
SC[31] = { build() { const S = night({ f0: 18, f1: 50 }); const s = S.s; city3(s, -4, 0, 5, 5, 1.2, 3, 7);
  const em = new THREE.MeshStandardMaterial({ color: '#3a6a8a', emissive: CY, emissiveIntensity: .25, roughness: .5 }); const bx = []; for (let i = 0; i < 16; i++) { const b = box(s, 1.2, .3, 1.2, em, 4 + (i % 4 % 2) * 1.3, .15 + Math.floor(i / 4) * .9, (i % 4 > 1 ? 1 : -1) * .65 - 0); bx.push(b); }
  return { render() { S.render(); }, update(t, dur) { bx.forEach((b, i) => { const k = easeOut(clamp((t - .6 - i * .18) / .5)); b.scale.set(1, Math.max(.01, k * 2.6), 1); b.position.y = Math.floor(i / 4) * .8 + .4 * k; b.visible = k > 0; });
    camMove(S.cam, [0, 7, 15], [.5, 6, 13.5], [0, 1.4, 0], [0, 1.6, 0], ease(t / dur));
    let o = ''; { const [x, y] = proj(S.cam, -4, 4.6, 0); o += tag(x, y, '東京都　約770億kWh', Y, fade(t, .6), 36); } if (t > 3.2) { const [x, y] = proj(S.cam, 4.6, 4.2, 0); o += tag(x, y, 'データセンター　約790億kWh', CY, fade(t, 3.2), 36); }
    if (t > 5) o += `<g opacity="${fade(t, 5)}">` + cap(860, 'データセンターだけで、東京都1つ分', Y, 50) + '</g>'; return ovSvg(o + srcBox(SRC[5])); } }; } };

// --- 32 2D：書類『需要想定（2026年度）』 ---
SC[32] = K((t) => R([ref(3), { at: .2, f: () => `<g transform="translate(960,500) rotate(-3)" filter="url(#sh)"><rect x="-300" y="-330" width="600" height="660" rx="8" fill="#f4efe2"/>` + txt(0, -240, '全国及び供給区域ごとの', { size: 34, color: '#2a2622', shadow: false, serif: true }) + txt(0, -186, '需要想定（2026年度）', { size: 46, color: '#2a2622', shadow: false, serif: true }) + `<path d="M-250,-150 H250" stroke="#b8ad96" stroke-width="3"/>` + [0, 1, 2, 3, 4, 5].map(i => `<rect x="-240" y="${-110 + i * 60}" width="${i % 2 ? 380 : 470}" height="16" rx="8" fill="#d8cfba"/>`).join('') + txt(0, 290, '電力広域的運営推進機関', { size: 30, color: '#6a6050', shadow: false }) + '</g>' },
  { at: 2.2, f: (lt) => `<g transform="translate(960,500) scale(${pop(lt / .4)})"><rect x="-250" y="150" width="500" height="80" rx="10" fill="${CY}" opacity=".9"/>` + txt(0, 204, 'データセンターの数字を別に', { size: 36, color: '#0a1a24', shadow: false }) + '</g>', sfx: 'pop' }], t), CHI(32));

// --- 33・34 2D：棒グラフ 64→328→661（＋半導体で762） ---
const demandBars = (t, stage2) => { const items = [{ label: '2026年度', v: 64, c: CY, txt: '64' }, { label: '2030年度', v: 328, c: CY, txt: '328' }];
  if (stage2) items.push({ label: '2035年度', v: 661, c: CY, txt: t > 4.4 ? '' : '661' }); let g = head('新しいデータセンターで増える電気（万kW）', { y: 150, size: 44 }) + vbars(stage2 ? 460 : 620, 300, stage2 ? 1000 : 680, 490, items, 900, stage2 ? t + 3 : t, { gap: 120, ls: 36, vs: 64, t0: stage2 ? 0 : .3, stag: stage2 ? 0 : 1.6 });
  if (stage2 && t > 4.4) { const k = easeOut(clamp((t - 4.4) / .8)), bw = (1000 - 240) / 3, x = 460 + 2 * (bw + 120), hh = 490 * 101 / 900 * k, top = 300 + 490 - 490 * 661 / 900; g += `<rect x="${x}" y="${top - hh}" width="${bw}" height="${hh}" fill="${PUR}" rx="8"/>` + txt(x + bw + 20, top - hh / 2 + 10, '半導体工場', { size: 32, color: PUR, anchor: 'start' }) + (k > .5 ? txt(x + bw / 2, top - hh - 30, '計762', { size: 50, color: PUR }) + txt(x + bw / 2, top + 70, '661', { size: 50, color: '#0a1a24', shadow: false }) : ''); }
  if (stage2 && t > 2) g += `<g opacity="${fade(t, 2)}">` + tag(560, 330, '10年で約10倍', Y, 1, 44) + '</g>';
  return g; };
SC[33] = K((t) => R([ref(3)], t) + demandBars(t, false), CHI(33));
SC[34] = K((t) => R([ref(3)], t) + demandBars(t, true), CHI(34));

// --- 35 3D：住宅街の家の明かりが少しずつ消えていく ---
SC[35] = { build() { const S = night({ f0: 12, f1: 36 }); const s = S.s; const hs = []; for (let i = 0; i < 18; i++) hs.push(home3(s, (i % 6 - 2.5) * 1.7, Math.floor(i / 6) * -2 + 1.5, 1, { roof: ['#a8503a', '#5a6a8a', '#7a6a4a'][i % 3] }));
  return { render() { S.render(); }, update(t, dur) { hs.forEach((h, i) => { const off = t > 1 + rr(i * 5) * 5.5; h.userData.win.emissiveIntensity = off ? .02 : 1.2; h.userData.win.color.set(off ? '#2a2a30' : '#ffe0a0'); });
    camMove(S.cam, [0, 5, 10], [.5, 4, 8.5], [0, .5, -1], [0, .5, -1], ease(t / dur));
    return ovSvg(R([{ at: .6, f: () => tag(1500, 180, '人口が減る', '#fff', 1, 38) }, { at: 2, f: () => tag(1500, 290, '家電も省エネ', '#fff', 1, 38) }, { at: 4.4, f: () => cap(860, '電気の需要は、減っていくはずだった', Y, 46) }], t)); } }; } };

// --- 36 2D：下がっていた線が途中から上向きに折れる ---
SC[36] = K((t) => { const x0 = 300, x1 = 1620, y0 = 260, y1 = 760; const k = easeOut(clamp((t - .3) / 3.2)); const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; const v = u < .5 ? .5 - u * .3 : .35 + (u - .5) * (t > 1.8 ? 1.0 : -.3); pts.push([x0 + u * (x1 - x0), y1 - v * (y1 - y0)]); }
  const n = Math.max(2, Math.floor(40 * k)); let g = R([ref(3)], t) + `<path d="M${x0},${y1} H${x1}" stroke="${C.gray}" stroke-width="4"/>` + txt(x0, y1 + 46, '今', { size: 32, color: DIM }) + txt(x1, y1 + 46, '2035年度', { size: 32, color: DIM });
  g += `<path d="M${pts.slice(0, 21).map(p => p.join(',')).join(' L')} L${x0 + .9 * (x1 - x0)},${y1 - .23 * (y1 - y0)}" stroke="${GRY}" stroke-width="5" fill="none" stroke-dasharray="14 12"/>` + txt(x0 + .9 * (x1 - x0), y1 - .23 * (y1 - y0) + 50, 'これまでの予想', { size: 30, color: GRY });
  g += `<path d="M${pts.slice(0, n).map(p => p.join(',')).join(' L')}" stroke="${Y}" stroke-width="9" fill="none"/>`;
  if (t > 2.6) g += `<g opacity="${fade(t, 2.6)}">` + tag(1400, 260, '増える見通しに', Y, 1, 42) + txt(1400, 360, 'DC＋半導体工場', { size: 34, color: CY }) + '</g>';
  return g; }, CHI(36));

// --- 37 3D：小さな人の列と、巨大な倉庫 ---
SC[37] = { build() { const S = bright({ bg: '#121420', hemi: 1.1, floor: '#252832' }); const s = S.s; const D = dc3(s, 3.5, -1, 6, 3.2, 4); lamp(s, '#9fd8ff', 3, 9, 3.5, 4.5, 2, false);
  const ps = []; for (let i = 0; i < 8; i++) { const h = human(s, { top: ['#5a6a8a', '#8a5a4a', '#4a6a5a', '#7a6a8a'][i % 4], hairStyle: i % 3 ? 'short' : 'long', scale: .9 }); h.position.set(-6 + i * .62, 0, 1.8); h.rotation.y = Math.PI / 2; ps.push(h); }
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); ps.forEach((h, i) => { h.position.x = -6.2 + i * .62 + t * .08; h.userData.walk(t + i * .3, .6); }); camMove(S.cam, [-1, 3.6, 13], [0, 3.2, 12], [-.5, 1.5, 0], [0, 1.5, 0], ease(t / dur));
    return ovSvg(R([{ at: .8, f: () => tag(420, 200, '人は減る', '#fff', 1, 40) }, { at: 2, f: () => tag(1440, 200, '電気は増える', CY, 1, 40) }, { at: 3.6, f: () => cap(860, '一番の大食いは、人間ではなく「倉庫」', Y, 46) }], t)); } }; } };

// --- 38 3D：住宅街のすぐ隣に、窓のない巨大な倉庫 ---
SC[38] = { build() { const S = night({ f0: 14, f1: 40, hemi: 1 }); const s = S.s; for (let i = 0; i < 8; i++) home3(s, -5.5 + (i % 4) * 1.5, Math.floor(i / 4) * -1.8 + 1.4, 1, { roof: ['#a8503a', '#5a6a8a'][i % 2] }); const D = dc3(s, 3, -.5, 6, 3, 4.4); lamp(s, '#9fd8ff', 3, 9, 3, 4.5, 3, false);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); camMove(S.cam, [-6, 4, 10], [-3, 3.6, 9.5], [0, 1, 0], [.5, 1.2, -.5], ease(t / dur));
    return ovSvg(R([{ at: 2, f: () => cap(860, '地元はみんな喜んでいる？', Y, 48) }], t)); } }; } };

// --- 39 地図：印西 駅前にDC建設予定地のピン ---
SC[39] = K((t) => { const v = [pc('12')[0] - 4, pc('12')[1] - 6, 12]; const q = vp(v, 760)([pc('12')[0] - 4, pc('12')[1] - 6]);
  return jmap2(v, { ox: 760, fills: { '12': '#e8d08a' }, base: '#8a8478' }) + R([ref(6), { at: .4, f: () => `<g transform="translate(${q[0] - 120},${q[1] + 60})"><rect x="-90" y="-26" width="180" height="52" rx="8" fill="#141219"/>` + txt(0, 12, '駅', { size: 34 }) + '</g>' },
    { at: 1, f: (lt) => `<path d="M${q[0] - 30},${q[1] + 40} Q${q[0] - 10},${q[1] + 10} ${q[0]},${q[1] - 10}" stroke="${Y}" stroke-width="6" fill="none" stroke-dasharray="12 10"/>` + txt(q[0] - 100, q[1] - 10, '徒歩5分', { size: 34, color: Y }) },
    { at: 1.6, f: (lt) => pin(q[0] + 30, q[1], lt / .4, RED, 'DC建設計画', 40), sfx: 'pop' },
    { at: 3.4, f: () => `<g transform="translate(1480,480)">` + card(-330, -170, 660, 340, { fill: '#141219', stroke: Y, sw: 4 }) + txt(0, -90, '市長', { size: 40, color: DIM }) + txt(0, -10, '地域の状況に', { size: 46, serif: true }) + txt(0, 60, 'ふさわしい施設ではない', { size: 46, serif: true, color: Y }) + txt(0, 130, '（見解を公表）', { size: 30, color: DIM }) + '</g>' }], t); }, CHI(39));

// --- 40 2D：精華町『原則誘致しない』。税金の矢印は入るが、人の矢印は細い ---
SC[40] = K((t) => R([ref(6), { at: .2, f: () => dc2(560, 540, 1.3) },
  { at: .8, f: (lt) => stampT(560, 260, pop(lt / .4), '原則 誘致しない', RED, 46) + txt(560, 170, '京都府　精華町', { size: 40 }), sfx: 'stamp' },
  { at: 2.6, f: (lt) => arrow(860, 400, 1300, 400, GRN, easeOut(lt / .6), 22) + txt(1440, 414, '税金', { size: 44, color: GRN, anchor: 'start' }) },
  { at: 3.8, f: (lt) => arrow(860, 540, 1300, 540, '#d8d2c4', easeOut(lt / .6), 4) + txt(1440, 554, '雇う人', { size: 44, color: DIM, anchor: 'start' }) },
  { at: 5, f: (lt) => arrow(860, 680, 1300, 680, CY, easeOut(lt / .6), 40) + txt(1440, 694, '電気', { size: 44, color: CY, anchor: 'start' }) + txt(1440, 750, '山ほど', { size: 32, color: CY, anchor: 'start' }) }], t), CHI(40));

// --- 41 3D：巨大な倉庫の前に警備員が1人だけ ---
SC[41] = { build() { const S = night({ f0: 14, f1: 40, hemi: 1.2 }); const s = S.s; const D = dc3(s, 0, -1.5, 8, 3, 3, { slit: .5 }); lamp(s, '#fff0d0', 5, 6, -.5, 2.6, 3, false);
  const g = human(s, { top: '#2a3a5a', bottom: '#1a2234', hat: '#1a2234', scale: 1 }); g.position.set(-.5, 0, 2.2); box(s, .5, 1.1, .5, mat('#5a5e68'), .6, .55, 1.6);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); g.rotation.y = Math.sin(t * .5) * .4; camMove(S.cam, [0, 1.8, 9], [0, 2.6, 8], [0, 1.5, -1], [0, 1.6, -1], ease(t / dur));
    return ovSvg(R([{ at: 1.2, f: () => tag(1500, 200, '働く人は少ない', '#fff', 1, 38) }, { at: 3.4, f: () => cap(860, '電気を食べるだけの、無口な大食い客', Y, 46) }], t)); } }; } };

// --- 42 2D：『使う人が増える→足りない→値上がり』 ---
SC[42] = K((t) => { const st = [['使う人が増える', CY], ['足りない', ORG], ['値上がり', RED]]; let g = '';
  st.forEach(([s0, c], i) => { const k = fade(t, .4 + i * 1.3); g += `<g opacity="${k}" transform="translate(${400 + i * 560},480) scale(${pop(k)})">` + card(-230, -90, 460, 180, { fill: '#141219', stroke: c, sw: 5 }) + txt(0, 18, s0, { size: 50, color: c, serif: true }) + '</g>'; if (i < 2) g += arrow(640 + i * 560, 480, 720 + i * 560, 480, '#d8d2c4', fade(t, 1 + i * 1.3), 8); });
  if (t > 4.6) g += `<g opacity="${fade(t, 4.6)}">` + txt(960, 760, '話は単純…？', { size: 50, serif: true, color: DIM }) + '</g>'; return g; }, CHI(42));

// --- 43 3D：建設中のDC。電気はまだ通っていないのに、お金の矢印が動き出す ---
SC[43] = { build() { const S = night({ f0: 14, f1: 44, hemi: 1.1 }); const s = S.s; const fm = mat('#c8a040', { m: .5, r: .4 });
  for (let x = -3; x <= 3; x += 1.5) for (let z = -2; z <= 2; z += 2) cyl(s, .06, .06, 2.4, fm, x, 1.2, z, 6); for (const y of [1.2, 2.4]) { box(s, 6.1, .08, .08, fm, 0, y, -2); box(s, 6.1, .08, .08, fm, 0, y, 2); box(s, .08, .08, 4.1, fm, -3, y, 0); box(s, .08, .08, 4.1, fm, 3, y, 0); }
  box(s, 6.2, .1, 4.2, mat('#5a5e68'), 0, .05, 0); const cr = new THREE.Group(); s.add(cr); cr.position.set(4.6, 0, -2); box(cr, .25, 5, .25, mat('#d8a020'), 0, 2.5, 0); box(cr, 5, .2, .2, mat('#d8a020'), -1.5, 5, 0);
  const T = tower3(s, -8, -4, 3.2); const cv = wire3(s, [-8, 2.9, -4], [-3, 2.4, -2], '#5a5e68', .5, .03);
  const cm = mat('#e8c04a', { m: .7, r: .3, e: '#a07a10', ei: .5 }); const cs = []; const cv2 = new THREE.CatmullRomCurve3([new THREE.Vector3(-2, 3.5, 5), new THREE.Vector3(2, 4.2, 3), new THREE.Vector3(6, 4.6, 0), new THREE.Vector3(9, 4.6, -4)]);
  for (let i = 0; i < 10; i++) { const c = cyl(s, .2, .2, .05, cm, 0, 0, 0, 20); c.rotation.x = Math.PI / 2; cs.push(c); }
  return { render() { S.render(); }, update(t, dur) { cr.rotation.y = Math.sin(t * .3) * .4; cs.forEach((c, i) => { const q = (t * .18 + i / 10) % 1; c.visible = t > 3; c.position.copy(cv2.getPointAt(q)); c.rotation.z = t * 3 + i; });
    camMove(S.cam, [-2, 6, 13], [0, 5.5, 12], [0, 1.5, 0], [1, 2, -1], ease(t / dur));
    return ovSvg(R([{ at: .6, f: () => tag(420, 200, '建設中（電気はまだ使っていない）', '#fff', 1, 34) }, { at: 3, f: () => tag(1440, 300, 'お金はもう動き出す', Y, 1, 40), sfx: 'pop' }, { at: 5.4, f: () => cap(860, '本当の問題は「使う前」から', Y, 48) }], t)); } }; } };

// ===== 第3章 =====
// --- 44 3D：テーブルの上の電気代の明細書 ---
const billScene = (o = {}) => ({ build() { const S = bright({ bg: '#1a1820', floor: '#2a2420' }); const s = S.s; box(s, 6, .12, 4, mat('#6a4a34', { r: .6 }), 0, .7, 0);
  const bm = new THREE.MeshStandardMaterial({ map: billTex(o.hi ?? -1, o.extra), roughness: .9, emissive: '#fff', emissiveIntensity: .1 }); bm.emissiveMap = bm.map; const bp = plane(s, 1.56, 2.04, bm, 0, .77, 0); bp.rotation.x = -Math.PI / 2; bp.rotation.z = .12;
  const pen = cyl(s, .03, .03, 1.2, mat('#2a3a6a'), 1.4, .8, .3, 8); pen.rotation.z = Math.PI / 2; pen.rotation.y = .6; const cup = cyl(s, .24, .2, .44, mat('#e8e2d6'), -1.8, .98, -.8, 20);
  const extra = o.build ? o.build(s, S) : null;
  return { render() { S.render(); }, update(t, dur) { camMove(S.cam, o.c0 || [0, 4.4, 2.6], o.c1 || [.2, 3.4, 1.8], [0, .76, 0], [0, .76, 0], ease(t / dur)); if (extra) extra(t, dur); return ovSvg(o.ov ? o.ov(t, S) : ''); } }; } });
SC[44] = billScene({ ov: (t) => R([{ at: 1.2, f: () => cap(860, '明細、ちゃんと見たことある？', Y, 48) }], t) });

// --- 45 2D：明細を分解 ---
SC[45] = K((t) => { const k = easeOut(clamp((t - 2.4) / 1.4)); let g = `<g transform="translate(${lerp(960, 520, k)},500)">` + bill2(0, 0, .95, BILLROWS, {}) + '</g>';
  if (t < 2.4) g += `<g opacity="${fade(t, .5)}">` + tag(1500, 220, '使った分だけ？', '#fff', 1, 40) + '</g>';
  BILLROWS.forEach(([a, b, c], i) => { const kk = fade(t, 3.2 + i * .9); if (kk <= 0) return; g += `<g opacity="${kk}">` + arrow(820, 345 + i * 88, 1000, 300 + i * 130, '#8a8494', kk, 4) + card(1020, 250 + i * 130, 640, 100, { fill: '#141219', stroke: i === 3 ? GRN : i === 1 ? BLUE : i === 2 ? ORG : Y, sw: 4 }) + txt(1340, 316 + i * 130, a, { size: 42, color: i === 3 ? GRN : i === 1 ? BLUE : i === 2 ? ORG : Y }) + '</g>'; });
  return g; }, CHI(45));

// --- 46 2D：明細の1行目が光る『電気そのもの』 ---
SC[46] = K((t) => bill2(560, 500, .95, BILLROWS, { hi: t > .6 ? 0 : -1 }) + R([{ at: 1, f: () => plant2(1400, 560, 1.4, 1, t) }, { at: 1.6, f: () => cap(860, '1つ目：発電所で電気を作る費用', Y, 46) }], t), CHI(46));

// --- 47 3D：発電所→鉄塔→変電所→電柱→家。光が流れる ---
const chain3 = (s, o = {}) => { const P = plant3(s, -9, -1, .9, { smoke: 1 }); const Ts = [tower3(s, -5, 0, 3), tower3(s, -1.5, 0, 3)]; const Sb = subst3(s, 2, 0);
  const poles = [4.2, 6]; poles.forEach(x => { cyl(s, .05, .06, 1.6, mat('#8a7a6a'), x, .8, .4, 8); box(s, .6, .05, .05, mat('#8a7a6a'), x, 1.5, .4); });
  const H = home3(s, 7.8, .2, 1.1); const cvs = [wire3(s, [-8.3, 2.2, -1], [-5, 2.7, 0], '#c8d0e0', .3), wire3(s, [-5, 2.7, 0], [-1.5, 2.7, 0], '#c8d0e0', .5), wire3(s, [-1.5, 2.7, 0], [2, 1.2, -.7], '#c8d0e0', .3), wire3(s, [2.9, 1.1, 0], [4.2, 1.5, .4], '#c8d0e0', .1), wire3(s, [4.2, 1.5, .4], [6, 1.5, .4], '#c8d0e0', .2), wire3(s, [6, 1.5, .4], [7.8, .8, .4], '#c8d0e0', .1)];
  const F = flow3(s, cvs, 3, '#ffe08a', .08); return { P, Ts, Sb, H, F }; };
SC[47] = { build() { const S = bright({ bg: '#1a2030', hemi: 1.1, floor: '#2e3a30' }); const s = S.s; const ch = chain3(s);
  return { render() { S.render(); }, update(t, dur) { ch.P.userData.smoke(t, 1); ch.F.set(t, .5, 1); camMove(S.cam, [-1, 7, 19], [0, 6.5, 18], [-.5, 1, 0], [0, 1, 0], ease(t / dur));
    return ovSvg(R([{ at: 1, f: () => cap(160, '2つ目：電線の使用料（託送料金）', BLUE, 46) }, ...['送電線', '変電所', '電柱'].map((s0, i) => ({ at: 2.4 + i * .9, f: () => { const [x, y] = proj(S.cam, [-3.2, 2, 5.1][i], [3.4, 2, 2.2][i], 0); return tag(x, y, s0, '#fff', 1, 32); } }))], t)); } }; } };

// --- 48 3D：動いていない発電所に『予約済み』の札 ---
SC[48] = { build() { const S = bright({ bg: '#1a1c26', hemi: 1.1 }); const s = S.s; const P = plant3(s, 0, 0, 1.3, { smoke: 0, lit: .1 });
  const sg = sign3(s, 2.4, .9, signTxt('予約済み', '#f4efe2', '#a0302a', 96), -.4, 1.8, 1.3); sg.rotation.z = -.05;
  return { render() { S.render(); }, update(t, dur) { P.userData.smoke(t, 0); sg.position.y = 1.8 + (1 - easeOut(clamp((t - .6) / .5))) * 2; camMove(S.cam, [-2, 3, 9], [0, 2.6, 8], [0, 1.5, 0], [0, 1.6, 0], ease(t / dur));
    return ovSvg(R([{ at: 2.4, f: () => cap(860, '3つ目：発電所を「取っておく」お金', Y, 48) }], t)); } }; } };

// --- 49 2D：1日の使用量グラフ。真夏の夕方の山に合わせて発電所が並ぶ ---
SC[49] = K((t) => { const dcv = dayCurve(200, 280, 1100, 460, 0, easeOut(clamp((t - .3) / 2))); let g = head('真夏の1日の電気の使用量', { y: 160, size: 46 }) + dcv.g;
  const n = Math.floor(clamp((t - 2.6) / 2.6) * 6); for (let i = 0; i < 6; i++) { const y = 740 - i * 82, on = i < n; g += `<g opacity="${on ? 1 : .15}">` + plant2(1640, y, .42, 0) + '</g>'; }
  if (t > 2.6) g += `<path d="M260,${dcv.peakY} H1500" stroke="${RED}" stroke-width="4" stroke-dasharray="14 10"/>` + txt(960, dcv.peakY - 20, '一番使う瞬間', { size: 34, color: RED });
  return g; }, CHI(49));

// --- 50 2D：日本地図に予備率メーター。一部が3%台で赤く点滅 ---
SC[50] = K((t) => { const bl = Math.sin(t * 6) > 0 ? RED : '#8a2a2a'; const red = t > 2 ? { '23': bl, '22': bl, '21': bl, '24': bl, '25': bl, '26': bl, '27': bl, '28': bl, '29': bl, '30': bl, '16': bl, '17': bl, '18': bl } : {};
  return jmap2([600, 470, .82], { ox: 700, oy: 520, fills: red }) + R([ref(17), { at: .2, f: () => head('2026年夏　10年に1度の暑さを想定', { y: 140, size: 42 }) },
    { at: 2.2, f: () => `<g transform="translate(1480,500)">` + card(-300, -200, 600, 400, { fill: '#141219', stroke: RED, sw: 5 }) + txt(0, -110, '電気の余裕（予備率）', { size: 38 }) + txt(0, 30, '3%台', { size: 140, color: RED, serif: true }) + txt(0, 140, '一部の地域', { size: 34, color: DIM }) + '</g>', sfx: 'pop' }, { at: 2, f: () => note(1880, 900, '※塗った地域はイメージ', 'end') }], t); }, CHI(50));

// --- 51 3D：古い発電所に『廃止しないで』の札 ---
SC[51] = { build() { const S = bright({ bg: '#1a1c26', hemi: 1.1 }); const s = S.s; const P = plant3(s, 0, 0, 1.3, { smoke: .3, col: '#5a5a5e' }); const sg = sign3(s, 2.8, .9, signTxt('廃止しないで', '#f4efe2', '#2a6ab0', 80), -.4, 1.8, 1.3);
  return { render() { S.render(); }, update(t, dur) { P.userData.smoke(t, .4); camMove(S.cam, [2, 3, 9], [0, 2.6, 8], [0, 1.5, 0], [0, 1.6, 0], ease(t / dur));
    return ovSvg(R([{ at: .8, f: () => tag(1500, 200, '予備率3%を切ると停電のおそれ', RED, 1, 34) }, { at: 3.4, f: () => cap(860, '使うか分からない発電所も、手放せない', Y, 44) }], t)); } }; } };

// --- 52 3D：雪をかぶった発電所。カレンダーの1日だけ赤い丸 ---
SC[52] = { build() { const S = bright({ bg: '#20283a', hemi: 1.2, floor: '#e8ecf2' }); const s = S.s; const P = plant3(s, -1.5, 0, 1.1, { smoke: 0, lit: .1 }); box(s, 2.5, .08, 1.6, mat('#ffffff'), -1.5 + 0, 1.14, 0);
  const cal = sign3(s, 2, 2, (g, W, H) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, W, H); g.fillStyle = '#a0302a'; g.fillRect(0, 0, W, 70); g.fillStyle = '#fff'; g.font = "900 48px 'Noto Sans CJK JP'"; g.textAlign = 'center'; g.fillText('1月', W / 2, 52); g.fillStyle = '#2a2622'; g.font = "700 30px 'Noto Sans CJK JP'"; for (let d = 0; d < 31; d++) { const x = 34 + (d % 7) * 56, y = 120 + Math.floor(d / 7) * 60; g.fillText(String(d + 1), x + 16, y); if (d === 23) { g.strokeStyle = '#e0302a'; g.lineWidth = 6; g.beginPath(); g.arc(x + 16, y - 10, 26, 0, Math.PI * 2); g.stroke(); } } }, 2.8, 1.4, .2, -.3);
  const fl = []; const fm = new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff', emissiveIntensity: .3 }); for (let i = 0; i < 60; i++) { const b = ball(s, .04, fm, 0, 0, 0, 0); b.castShadow = false; fl.push(b); }
  return { render() { S.render(); }, update(t, dur) { fl.forEach((b, i) => b.position.set(-6 + rr(i) * 12, 6 - ((t * .6 + rr(i + 3) * 6) % 6), -2 + rr(i + 5) * 5)); camMove(S.cam, [0, 3, 10], [.4, 2.8, 9], [.5, 1.4, 0], [.5, 1.4, 0], ease(t / dur));
    return ovSvg(R([{ at: 1.6, f: () => cap(860, '1年のうち、数日しか動かない', Y, 48) }], t)); } }; } };

// --- 53 3D：がらがらのレストラン。空いた席に『予約』の札 ---
const restaurant = (S, nTab = 8) => { const s = S.s; box(s, 14, .04, 10, mat('#5a4030', { r: .7 }), 0, .02, 0); box(s, 14, 4, .2, mat('#3a2e2a'), 0, 2, -4); const tabs = [];
  for (let i = 0; i < nTab; i++) { const x = (i % 4 - 1.5) * 2.4, z = Math.floor(i / 4) * 2.4 - 1.6; const tb = cyl(s, .5, .5, .06, mat('#f4efe2'), x, .74, z, 20); cyl(s, .06, .08, .72, mat('#3a2a1c'), x, .37, z, 8);
    for (const sx of [-1, 1]) { box(s, .4, .06, .4, mat('#6a3a2a'), x + sx * .75, .45, z); box(s, .4, .5, .06, mat('#6a3a2a'), x + sx * .95, .7, z).rotation.y = Math.PI / 2; }
    const sg = new THREE.Group(); s.add(sg); sg.position.set(x, .77, z); const pl = plane(sg, .5, .22, label('予約', '#f4efe2', '#a0302a', 256, 110, 70), 0, .11, 0); pl.rotation.x = -.35; tabs.push({ x, z, sg }); }
  lamp(s, '#ffd8a0', 2.5, 12, 0, 3.2, 0, false); return tabs; };
SC[53] = { build() { const S = bright({ bg: '#1c1612', hemi: 1, floor: false }); const tabs = restaurant(S); const w = human(S.s, { top: '#f4efe2', bottom: '#2a2420', scale: .95 }); w.position.set(4.6, 0, .6); w.rotation.y = -1.2;
  return { render() { S.render(); }, update(t, dur) { camMove(S.cam, [0, 5, 9], [1, 4.4, 8], [0, .6, 0], [0, .6, 0], ease(t / dur));
    return ovSvg(R([{ at: .8, f: () => tag(420, 200, '平日（がらがら）', '#fff', 1, 38) }, { at: 2.6, f: () => cap(860, '満席になる土曜の夜のために、席を空けておく', Y, 42) }], t)); } }; } };

// --- 54 2D：『電気の予約代』の札がドン ---
SC[54] = K((t) => R([{ at: .3, f: (lt) => `<g transform="translate(960,470) scale(${pop(lt / .45)}) rotate(-3)">` + card(-480, -160, 960, 320, { fill: '#f4efe2', stroke: '#a0302a', sw: 10 }) + txt(0, 50, '電気の予約代', { size: 140, color: '#a0302a', serif: true, shadow: false }) + '</g>', sfx: 'stamp' },
  { at: 1.6, f: () => txt(960, 740, '＝いざという時のための「席取り代」', { size: 44, color: Y }) }], t), CHI(54));

// --- 55 3D：晴れた日。太陽光パネルの横で、火力の煙突が止まっている ---
SC[55] = { build() { const S = bright({ bg: '#8ab0d8', hemi: 1.4, floor: '#5a7a4a', sun: 2.2, exp: 1.2 }); const s = S.s; const P = plant3(s, 4, -1, 1, { smoke: 0, lit: .1 });
  const pm = mat('#1a2a5a', { m: .6, r: .25 }); for (let i = 0; i < 24; i++) { const pn = box(s, 1, .04, .6, pm, -6 + (i % 6) * 1.15, .55, -2 + Math.floor(i / 6) * .95); pn.rotation.x = -.5; cyl(s, .03, .03, .5, mat('#8a909c'), -6 + (i % 6) * 1.15, .25, -2 + Math.floor(i / 6) * .95, 6); }
  const sunB = ball(s, .8, new THREE.MeshBasicMaterial({ color: '#fff4c0' }), -3, 7, -8, 2);
  return { render() { S.render(); }, update(t, dur) { P.userData.smoke(t, 0); camMove(S.cam, [-1, 5, 12], [0, 4.4, 11], [0, 1, -1], [0, 1, -1], ease(t / dur));
    return ovSvg(R([{ at: .8, f: () => tag(500, 200, '晴れの日：電気が余る', Y, 1, 38) }, { at: 3.6, f: () => { const [x, y] = proj(S.cam, 4, 4, -1); return tag(x, y, '火力は止まる＝もうからない', RED, 1, 34); } }, { at: 6.2, f: () => cap(860, 'もうからない発電所は、閉じられてしまう', Y, 44) }], t)); } }; } };

// --- 56 2D：真冬の夜・真夏の夕方。火力発電所に『予約代』の封筒 ---
SC[56] = K((t) => R([{ at: .2, f: () => card(200, 220, 460, 260, { fill: '#1a2238', stroke: BLUE }) + txt(430, 300, '真冬の夜', { size: 48, color: BLUE }) + txt(430, 400, '❄', { size: 70, color: '#dfe8ff' }) },
  { at: .9, f: () => card(200, 520, 460, 260, { fill: '#3a2218', stroke: ORG }) + txt(430, 600, '真夏の夕方', { size: 48, color: ORG }) + txt(430, 700, '☀', { size: 70, color: Y }) },
  { at: 1.8, f: () => txt(850, 470, '火力がないと', { size: 36 }) + arrow(720, 500, 980, 500, '#d8d2c4', 1, 6) },
  { at: 2.4, f: () => plant2(1300, 560, 1.3, .4, t) },
  { at: 5.6, f: (lt) => `<g transform="translate(${lerp(1800, 1350, easeOut(lt / .8))},${lerp(200, 420, easeOut(lt / .8))})">` + envl(0, 0, 1, -6, '予約代') + '</g>', sfx: 'swish' },
  { at: 7.4, f: () => cap(870, '動かなくても、お金を払って取っておく', Y, 44) }], t), CHI(56));

// --- 57 3D：DCが現れ、テーブルを大量に予約する ---
SC[57] = { build() { const S = bright({ bg: '#1c1612', hemi: 1, floor: false }); const tabs = restaurant(S, 12); const s = S.s;
  const big = new THREE.Group(); s.add(big); box(big, 1.6, 2.2, 1.2, mat('#3c4250'), 0, 1.1, 0); const sm = new THREE.MeshStandardMaterial({ color: CY, emissive: CY, emissiveIntensity: 1.6 }); for (let i = 0; i < 3; i++) box(big, 1.4, .05, .01, sm, 0, .6 + i * .5, .606);
  return { render() { S.render(); }, update(t, dur) { big.position.set(lerp(9, 4.2, easeOut(clamp((t - .4) / 1.4))), 0, 1.2); tabs.forEach((tb, i) => { const on = t > 2.4 + i * .25; tb.sg.scale.setScalar(on ? 1.6 : 1); tb.sg.children[0].material.emissive = new THREE.Color(on ? '#ff6040' : '#000'); });
    camMove(S.cam, [0, 6.5, 10], [1, 6, 9.5], [0, .6, 0], [.5, .6, 0], ease(t / dur));
    return ovSvg(R([{ at: 1.2, f: () => { const [x, y] = proj(S.cam, 4.2, 2.8, 1.2); return tag(Math.min(x, 1650), y, 'データセンター', CY, 1, 36); } }, { at: 3.6, f: () => cap(860, '24時間・毎日、たくさん使う', Y, 46) }], t)); } }; } };

// --- 58 2D：1日のグラフ全体が、DCの分だけ持ち上がる ---
SC[58] = K((t) => { const lift = .22 * easeOut(clamp((t - 1) / 1.6)); const base = dayCurve(260, 260, 1100, 500, 0, 1, { col: GRY, fill: 'rgba(120,120,130,.12)' }); const up = dayCurve(260, 260, 1100, 500, lift, 1, { col: Y, fill: 'rgba(127,227,255,.14)' });
  let g = head('データセンターの分だけ、底上げ', { y: 150, size: 46 }) + base.g + up.g; if (t > 1) g += `<g opacity="${fade(t, 1)}">` + txt(560, 680, 'DCの分', { size: 40, color: CY }) + '</g>';
  const n = Math.floor(clamp((t - 3.2) / 2.6) * 8); for (let i = 0; i < 8; i++) { const y = 760 - i * 66; g += `<g opacity="${i < 6 ? 1 : i < n ? 1 : 0}">` + plant2(1600, y, .34, 0) + (i >= 6 && i < n ? `<rect x="1660" y="${y - 30}" width="80" height="34" rx="6" fill="${RED}"/>` + txt(1700, y - 4, '新', { size: 24, color: '#fff', shadow: false }) : '') + '</g>'; }
  if (t > 5.2) g += `<g opacity="${fade(t, 5.2)}">` + tag(1480, 190, '新しく予約', RED, 1, 40) + '</g>'; return g; }, CHI(58));

// --- 59 3D：鉄塔が増設され、電線が太くなる ---
SC[59] = { build() { const S = bright({ bg: '#1a2030', hemi: 1.1, floor: '#2e3a30' }); const s = S.s; const Ts = []; for (let i = 0; i < 4; i++) Ts.push(tower3(s, -6 + i * 4, 0, 3.2));
  const D = dc3(s, 10, -1, 4, 2, 3); const thin = []; for (let i = 0; i < 3; i++) thin.push(wire3(s, [-6 + i * 4, 2.9, 0], [-2 + i * 4, 2.9, 0], '#c8d0e0', .5, .015));
  const fat = new THREE.MeshStandardMaterial({ color: '#ffe08a', emissive: '#ffb040', emissiveIntensity: .5 }); const fats = thin.map(cv => { const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 40, .06, 8), fat); s.add(m); return m; });
  const nt = tower3(s, 6, 0, 3.2); const ncv = wire3(s, [6, 2.9, 0], [8, 2, -1], '#c8d0e0', .3, .015);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); const k = easeOut(clamp((t - 2) / 1.6)); fats.forEach(m => m.scale.set(1, 1, 1)); fat.opacity = k; fats.forEach(m => m.visible = k > .05); nt.scale.y = Math.max(.01, easeOut(clamp((t - .6) / 1.2)));
    camMove(S.cam, [0, 4, 14], [1, 3.6, 13], [1, 2, 0], [1.5, 2, 0], ease(t / dur));
    return ovSvg(R([{ at: .8, f: () => { const [x, y] = proj(S.cam, 6, 4.2, 0); return tag(x, y, '新しい鉄塔', '#fff', 1, 32); } }, { at: 2.4, f: () => tag(500, 200, '電線も太く', Y, 1, 40) }, { at: 4, f: () => cap(860, '→ 電線の使用料（託送料金）に乗る', BLUE, 46) }], t)); } }; } };

// --- 60 2D：予約代と電線代のお金の袋。『誰が払う？』 ---
const bag = (x, y, s, lab, col) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-120 L30,-120 L20,-90 Q120,-40 110,60 Q100,130 0,130 Q-100,130 -110,60 Q-120,-40 -20,-90 Z" fill="#c8a050" stroke="#7a5a20" stroke-width="5"/><rect x="-40" y="-100" width="80" height="14" fill="#7a5a20"/>` + txt(0, 50, lab, { size: 40, color: col, shadow: false, serif: true }) + '</g>';
SC[60] = K((t) => R([{ at: .2, f: () => bag(640, 480, 1.4, '予約代', '#5a1a10') }, { at: .6, f: () => bag(1280, 480, 1.4, '電線代', '#1a3a6a') }, { at: 1.6, f: (lt) => `<g transform="translate(960,800) scale(${pop(lt / .4)})">` + txt(0, 0, '誰が払う？', { size: 72, color: Y, serif: true }) + '</g>', sfx: 'pop' }], t), CHI(60));

// --- 61 3D：住宅街の家々から小さなコインが集まっていく ---
SC[61] = { build() { const S = night({ f0: 16, f1: 44, hemi: 1 }); const s = S.s; const hs = []; for (let i = 0; i < 12; i++) hs.push(home3(s, (i % 6 - 2.5) * 1.8, Math.floor(i / 6) * -2 + 2.5, 1));
  const D = dc3(s, 0, -6, 6, 2.4, 3.4); lamp(s, '#9fd8ff', 3, 9, 0, 3.6, -3, false); const cm = mat('#e8c04a', { m: .7, r: .3, e: '#a07a10', ei: .5 }); const cs = [];
  hs.forEach((h, i) => { const c = cyl(s, .12, .12, .03, cm, 0, 0, 0, 16); c.rotation.x = Math.PI / 2; c.userData = { x: h.position.x, z: h.position.z, ph: rr(i) }; cs.push(c); });
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); cs.forEach(c => { const q = ((t * .25 + c.userData.ph) % 1); c.visible = t > .8; c.position.set(lerp(c.userData.x, 0, q), 1 + Math.sin(q * Math.PI) * 1.4 + q * 1.4, lerp(c.userData.z, -4.2, q)); c.rotation.z = t * 3; });
    camMove(S.cam, [0, 6, 12], [.5, 5.4, 11], [0, 1, -1.5], [0, 1, -1.5], ease(t / dur));
    return ovSvg(R([{ at: 1.4, f: () => cap(160, '電気を使う全員で、薄く広く', Y, 46) }, { at: 4.4, f: () => cap(860, '席取りの一部を、普通の家も払う', Y, 46) }], t)); } }; } };

// --- 62 2D：家でご飯を食べる人の前に、レストランの請求書 ---
SC[62] = K((t) => R([{ at: .2, f: () => house2(560, 560, 2.4, '#a8503a', 1) },
  { at: .6, f: () => `<rect x="380" y="560" width="360" height="20" fill="#6a4a34"/>` + person(470, 500, 60, '#3a4a6a') + `<ellipse cx="620" cy="552" rx="56" ry="14" fill="#f4efe2"/><path d="M590,548 q30,-24 60,0" fill="#e8b04a"/>` },
  { at: 1.8, f: (lt) => `<g transform="translate(${lerp(1700, 1260, easeOut(lt / .8))},500) rotate(${lerp(20, -4, easeOut(lt / .8))})">` + `<rect x="-200" y="-260" width="400" height="520" rx="10" fill="#f4efe2" filter="url(#sh)"/>` + txt(0, -180, 'レストラン', { size: 40, color: '#2a2622', shadow: false, serif: true }) + txt(0, -120, '請求書', { size: 52, color: '#a0302a', shadow: false, serif: true }) + `<path d="M-160,-80 H160" stroke="#b8ad96" stroke-width="3"/>` + txt(-160, -20, '席取り代', { size: 36, color: '#2a2622', shadow: false, anchor: 'start' }) + txt(160, -20, '◯◯円', { size: 36, color: '#2a2622', shadow: false, anchor: 'end' }) + '</g>', sfx: 'swish' },
  { at: 3.8, f: () => cap(860, '電気の世界では、わりと普通のこと', Y, 46) }], t), CHI(62));
// ===== 第4章・第5章（63〜94）=====
const US = [394, 217], VA = [478, 250];
const wmap = (cx, cy, z, color, o = {}) => worldMap(o.ox ?? 960 - cx * z, (o.oy ?? 500) - cy * z, z, color, { sea: '#141a24', line: '#20242e' });
const usCol = (hi = '#e8c87a') => (id) => Number(id) === 840 ? hi : '#4a4652';

// --- 63 地図：世界地図→アメリカ ---
SC[63] = K((t) => { const k = ease(clamp((t - .4) / 2)); const z = lerp(1, 2.6, k), cx = lerp(800, US[0] + 40, k), cy = lerp(430, US[1] + 20, k);
  return wmap(cx, cy, z, usCol(k > .2 ? '#e8c87a' : '#6a6672')) + R([{ at: 1.8, f: () => capAt(960, 820, 'アメリカ', Y, 56), sfx: 'pop' }], t); }, CHI(63));

// --- 64・65 2D：棒 2400万kW → 1億6600万kW（6.9倍、半分以上がDC） ---
const usDemand = (t, grow) => { let g = head('アメリカ：5年後の需要の増え方（予想）', { y: 150, size: 44 }); const y1 = 800, sc = 520 / 16600;
  const h0 = 2400 * sc * easeOut(clamp((t - .4) / 1)); g += `<rect x="520" y="${y1 - h0}" width="260" height="${h0}" rx="8" fill="#c8c0b0"/>` + txt(650, y1 + 50, '3年前の予想', { size: 34 }) + txt(650, y1 - h0 - 24, '2400万kW', { size: 46, color: '#e8e2d6' });
  if (grow) { const k = easeOut(clamp((t - .6) / 1.8)), h = 16600 * sc * k, hd = 9000 * sc * k; g += `<rect x="1100" y="${y1 - h}" width="300" height="${h}" rx="8" fill="${Y}"/><rect x="1100" y="${y1 - hd}" width="300" height="${hd}" rx="8" fill="${CY}"/>` + txt(1250, y1 + 50, '最新の予想', { size: 34 });
    if (k > .9) g += txt(1250, y1 - h - 24, '1億6600万kW', { size: 50, color: Y }) + txt(1250, y1 - hd / 2 + 16, 'うちDC', { size: 34, color: '#0a1a24', shadow: false }) + txt(1250, y1 - hd / 2 + 60, '約9000万', { size: 38, color: '#0a1a24', shadow: false });
    if (t > 3) g += `<g transform="translate(880,420) scale(${pop(clamp((t - 3) / .4))})">` + txt(0, 0, '6.9倍', { size: 100, color: RED, serif: true }) + '</g>'; }
  return g; };
SC[64] = K((t) => R([ref(8)], t) + usDemand(t, false), CHI(64));
SC[65] = K((t) => R([ref(8)], t) + usDemand(t + 0, true), CHI(65));

// --- 66 2D：円グラフ 4.4% → 12% ---
SC[66] = K((t) => R([ref(8), { at: 0, f: () => head('アメリカの電気のうち、データセンターの割合', { y: 150, size: 44 }) },
  { at: .3, f: (lt) => donut(560, 520, 200, [{ v: 4.4, c: CY }, { v: 95.6, c: '#4a4652' }], easeOut(lt / 1.2), { sw: 90 }) + txt(560, 545, '4.4%', { size: 64, color: CY, serif: true }) + txt(560, 810, '2023年', { size: 40 }) },
  { at: 3.4, f: (lt) => donut(1360, 520, 200, [{ v: 12, c: RED }, { v: 88, c: '#4a4652' }], easeOut(lt / 1.2), { sw: 90 }) + txt(1360, 545, '最大12%', { size: 60, color: RED, serif: true }) + txt(1360, 810, '2028年', { size: 40 }) },
  { at: 3, f: (lt) => arrow(820, 520, 1100, 520, '#d8d2c4', easeOut(lt / .6), 8) }], t), CHI(66));

// --- 67 地図：アメリカ東部。バージニアに光の点が密集 ---
SC[67] = K((t) => { let g = wmap(VA[0] - 30, VA[1] - 10, 7, usCol('#8a8272'));
  const q = [1470, 470]; const n = Math.floor(clamp((t - .6) / 2) * 60); for (let i = 0; i < n; i++) { const a = rr(i) * 6.28, r = Math.pow(rr(i + 5), 1.6) * 90; g += `<circle cx="${q[0] + Math.cos(a) * r}" cy="${q[1] + Math.sin(a) * r * .7}" r="6" fill="${CY}" filter="url(#glow)"/>`; }
  return g + R([{ at: 1.4, f: () => capAt(q[0], q[1] - 160, 'バージニア州', Y, 46), sfx: 'pop' }, { at: 3.2, f: () => cap(840, '世界でいちばん密集する地域の1つ', Y, 44) }, { at: 0, f: () => note(1880, 900, '※点はイメージ', 'end') }], t); }, CHI(67));

// --- 68 3D：オークション会場。発電所の模型に入札の札が上がる ---
SC[68] = { build() { const S = bright({ bg: '#1a1612', hemi: 1.1, floor: '#3a2a22' }); const s = S.s; box(s, 3, .9, 1.2, mat('#5a3a26'), 0, .45, -2); const P = plant3(s, 0, -2, .45, { smoke: .5 }); P.position.y = .9;
  const ps = []; for (let i = 0; i < 6; i++) { const h = human(s, { pose: 'sit', top: ['#3a4a6a', '#6a3a3a', '#3a5a4a', '#5a4a6a', '#4a4a4a', '#6a5a3a'][i], scale: .9 }); h.position.set(-2.5 + i * 1, 0, 1.6); h.rotation.y = Math.PI; ps.push(h); }
  const pads = ps.map((h, i) => { const p = new THREE.Group(); s.add(p); const pl = plane(p, .4, .3, label(String(i + 11), '#f4efe2', '#a0302a', 200, 150, 90), 0, 0, 0); pl.rotation.y = Math.PI; cyl(p, .015, .015, .4, mat('#3a2a1c'), 0, -.3, 0, 6); p.position.set(-2.5 + i * 1, 1.3, 1.45); return p; });
  const auc = human(s, { top: '#1a1a22', scale: 1 }); auc.position.set(1.8, 0, -2.2);
  return { render() { S.render(); }, update(t, dur) { P.userData.smoke(t, .6); pads.forEach((p, i) => { const up = Math.sin(t * 2.2 + i * 1.7) > .3; p.position.y = up ? 1.6 : 1.1; }); camMove(S.cam, [0, 3, -7], [.6, 2.8, -6.5], [0, 1, 0], [0, 1, 0], ease(t / dur));
    return ovSvg(R([{ at: .8, f: () => cap(160, '予約代を、オークションで決める', Y, 46) }, { at: 0, f: () => tag(1600, 860, 'アメリカ東部の電力市場', '#fff', 1, 30) }], t)); } }; } };

// --- 69・70 2D：コインの山 28.92ドル → 333.44ドル（11倍） ---
const pjm = (t, grow) => { let g = head('予約代（1000kWを1日取っておく値段）', { y: 150, size: 42 });
  g += coins(620, 790, Math.max(1, Math.floor(2 * easeOut(clamp((t - .3) / .8)))), 1.6) + txt(620, 860, '2024年度', { size: 36 }) + txt(620, 680, '約29ドル', { size: 54, color: Y });
  if (grow) { const n = Math.floor(23 * easeOut(clamp((t - .6) / 2.4))); g += coins(1300, 790, n, 1.6, '#ffd060') + txt(1300, 860, '2027年度', { size: 36 }) + (n > 21 ? txt(1300, 790 - n * 22.4 - 40, '333ドル（上限）', { size: 54, color: RED }) : '');
    if (t > 3.6) g += `<g transform="translate(960,480) scale(${pop(clamp((t - 3.6) / .4))})">` + txt(0, 0, '3年で約11倍', { size: 70, color: RED, serif: true }) + '</g>'; }
  return g; };
SC[69] = K((t) => R([ref(9)], t) + pjm(t, false), CHI(69));
SC[70] = K((t) => R([ref(9)], t) + pjm(t, true), CHI(70));

// --- 71 2D：家の請求書に『+1.5〜5%』 ---
SC[71] = K((t) => R([ref(8), { at: .2, f: () => house2(620, 560, 2.2, '#5a6a8a', 1) },
  { at: 1, f: (lt) => `<g transform="translate(1250,500) rotate(-4)">` + `<rect x="-240" y="-280" width="480" height="560" rx="10" fill="#f4efe2" filter="url(#sh)"/>` + txt(0, -200, 'ELECTRIC BILL', { size: 40, color: '#2a2622', shadow: false, serif: true }) + `<path d="M-200,-160 H200" stroke="#b8ad96" stroke-width="3"/>` + [0, 1, 2].map(i => `<rect x="-200" y="${-120 + i * 60}" width="${300 - i * 60}" height="18" rx="9" fill="#d8cfba"/>`).join('') + '</g>' },
  { at: 2.2, f: (lt) => `<g transform="translate(1250,620) scale(${pop(lt / .4)}) rotate(-8)">` + card(-220, -70, 440, 140, { fill: '#fff0e8', stroke: RED, sw: 6 }) + txt(0, 22, '+1.5〜5%', { size: 70, color: RED, serif: true, shadow: false }) + '</g>', sfx: 'stamp' },
  { at: 3.8, f: () => cap(860, '市場の運営者の説明（家庭によって）', Y, 42) }], t), CHI(71));

// --- 72 2D：折れ線 17.3→18.2セント ---
SC[72] = K((t) => R([ref(8), { at: 0, f: () => head('全米：家庭の電気の平均単価（セント／kWh）', { y: 150, size: 42 }) },
  { at: .2, f: (lt) => lineChart(lt + .2, [['2023年', 16.0], ['2024年', 16.5], ['2025年', 17.3], ['2026年（見通し）', 18.2]], { x0: 400, x1: 1520, y0: 280, y1: 760, v0: 14, v1: 19, labels: [2, 3], hi: [3], col: Y }) }], t), CHI(72));

// --- 73 実写：アメリカの郊外の住宅街 ---
SC[73] = K(() => '', CHI(73));

// --- 74 2D：3軒のうち1軒に『収入の5%超』 ---
SC[74] = K((t) => R([ref(10), { at: .2, f: () => house2(560, 560, 1.8, '#5a6a8a', 1) + house2(960, 560, 1.8, '#5a6a8a', 1) + house2(1360, 560, 1.8, RED, 1) },
  { at: 2, f: (lt) => `<g transform="translate(1360,300) scale(${pop(lt / .4)})">` + card(-200, -60, 400, 120, { fill: '#141219', stroke: RED, sw: 5 }) + txt(0, 18, '収入の5%超', { size: 50, color: RED }) + '</g>', sfx: 'pop' },
  { at: 3.4, f: () => cap(860, 'およそ3世帯に1世帯', Y, 50) }], t), CHI(74));

// --- 75 2D：上がった州・上がらない州 ---
SC[75] = K((t) => { let g = `<g opacity=".35">` + wmap(US[0] + 40, US[1] + 20, 2.6, usCol('#6a6458')) + '</g>';
  return g + R([ref(10), { at: .4, f: () => head('データセンターが来た州で、電気代は？', { y: 150, size: 46 }) },
    { at: 1.2, f: () => `<g transform="translate(620,520)">` + card(-280, -170, 560, 340, { fill: '#141219', stroke: RED, sw: 5 }) + txt(0, -80, 'A州', { size: 44 }) + txt(0, 40, '大きく上がった', { size: 54, color: RED }) + '</g>' },
    { at: 2.6, f: () => `<g transform="translate(1300,520)">` + card(-280, -170, 560, 340, { fill: '#141219', stroke: GRN, sw: 5 }) + txt(0, -80, 'B州', { size: 44 }) + txt(0, 40, 'あまり上がらない', { size: 54, color: GRN }) + '</g>', sfx: 'pop' },
    { at: 4.2, f: () => cap(860, '話は、そう単純でもない', Y, 46) }], t); }, CHI(75));

// --- 76 2D：報告書の表紙→裏返すと『資金：DC業界団体』 ---
SC[76] = K((t) => { const fl = clamp((t - 6.4) / .8), sx = Math.abs(Math.cos(fl * Math.PI)), back = fl > .5;
  let g = `<g transform="translate(600,500) scale(${sx.toFixed(3)},1)" filter="url(#sh)"><rect x="-260" y="-330" width="520" height="660" rx="8" fill="${back ? '#e8e2d6' : '#f4efe2'}"/>`;
  if (!back) g += txt(0, -230, '報告書', { size: 54, color: '#2a2622', shadow: false, serif: true }) + `<path d="M-200,-180 H200" stroke="#b8ad96" stroke-width="3"/>` + txt(0, -100, 'DCで需要が伸びた州ほど', { size: 32, color: '#2a2622', shadow: false }) + txt(0, -40, '電気代の上がり方は小さい', { size: 32, color: '#2a6a2a', shadow: false }) + [0, 1, 2, 3].map(i => `<rect x="-200" y="${40 + i * 50}" width="${400 - i * 50}" height="16" rx="8" fill="#d8cfba"/>`).join('');
  else g += txt(0, -200, '資金提供', { size: 44, color: '#2a2622', shadow: false, serif: true }) + `<g transform="translate(0,20) rotate(-8)"><rect x="-210" y="-80" width="420" height="160" rx="10" fill="none" stroke="${RED}" stroke-width="8"/>` + txt(0, -10, 'データセンターの', { size: 40, color: RED, shadow: false, serif: true }) + txt(0, 50, '業界団体', { size: 52, color: RED, shadow: false, serif: true }) + '</g>';
  g += '</g>';
  g += R([ref(10), { at: .6, f: () => tag(1340, 300, 'テキサス州', '#fff', 1, 40) + tag(1340, 400, 'バージニア州', '#fff', 1, 40) }, { at: 2.6, f: () => tag(1340, 540, '電気代の上がり方：小', GRN, 1, 40) }, { at: 7.4, f: () => cap(860, '…ただし、お金を出したのは業界側', Y, 44), sfx: 'stamp' }], t);
  return g; }, CHI(76));

// --- 77 3D：満員のバス。最後に巨大な乗客（DC）が乗ってくる ---
SC[77] = { build() { const S = bright({ bg: '#1a1e28', hemi: 1.2, floor: '#3a3c44' }); const s = S.s; const bus = new THREE.Group(); s.add(bus);
  box(bus, 7, .5, 2.2, mat('#d8a030'), 0, .55, 0); box(bus, 7, 1.5, .08, mat('#d8a030'), 0, 1.55, -1.06); box(bus, .08, 1.5, 2.2, mat('#d8a030'), -3.5, 1.55, 0); box(bus, .08, 1.5, 2.2, mat('#d8a030'), 3.5, 1.55, 0); box(bus, 7, .1, 2.2, mat('#e8b040'), 0, 2.35, 0);
  for (const x of [-2.6, 2.6]) for (const z of [-1.1, 1.1]) { const w = cyl(bus, .38, .38, .2, mat('#1a1a1e'), x, .38, z, 16); w.rotation.x = Math.PI / 2; }
  const labs = ['電線の建て替え', '猛暑', '燃料の値段', '物価', '金利']; const ps = labs.map((l, i) => { const h = human(bus, { top: ['#5a6a8a', '#8a4a3a', '#4a6a4a', '#6a5a7a', '#7a6a4a'][i], scale: .8 }); h.position.set(-2.7 + i * 1.05, .8, 0); return h; });
  const D = dc3(s, 0, 0, 1.6, 1.6, 1.2, { slit: 1.2 }); D.scale.setScalar(1);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); const k = easeOut(clamp((t - 6) / 1.6)); D.position.set(lerp(7, 2.6, k), lerp(0, .8, k), lerp(4, 0, k)); ps.forEach((h, i) => h.position.x = -2.7 + i * 1.05 - k * .5);
    camMove(S.cam, [0, 4.5, 11], [.5, 4, 10], [0, 1.4, 0], [.5, 1.4, 0], ease(t / dur));
    let o = ''; labs.forEach((l, i) => { if (t < .5 + i * .8) return; const [x, y] = proj(S.cam, ps[i].position.x, 3, 0); o += tag(x, y - 30 - (i % 2) * 70, l, '#fff', fade(t, .5 + i * .8), 28); });
    if (t > 6.6) { const [x, y] = proj(S.cam, D.position.x, 3.2, 0); o += tag(x, y - 60, 'データセンター', CY, fade(t, 6.6), 36); } if (t > 8) o += `<g opacity="${fade(t, 8)}">` + cap(860, '最後に乗ってきた、大きな乗客', Y, 46) + '</g>'; return ovSvg(o); } }; } };

// --- 78 3D：暗い小さな家から、遠くの巨大倉庫へコインが流れていく（回収：プロローグ） ---
SC[78] = { build() { const S = night({ f0: 14, f1: 44 }); const s = S.s; const H = home3(s, -4.5, 3, 1.6, { lit: .03 }); const D = dc3(s, 5, -5, 6.5, 2.8, 4); lamp(s, '#9fd8ff', 4, 10, 5, 4, -2, false);
  const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(-4.5, 1.8, 3), new THREE.Vector3(-1, 3.2, 0), new THREE.Vector3(3, 3.6, -3), new THREE.Vector3(5, 3, -4)]); const cm = mat('#e8c04a', { m: .7, r: .3, e: '#a07a10', ei: .5 }); const cs = [];
  for (let i = 0; i < 12; i++) { const c = cyl(s, .17, .17, .04, cm, 0, 0, 0, 20); c.rotation.x = Math.PI / 2; cs.push(c); }
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); cs.forEach((c, i) => { const q = (t * .2 + i / 12) % 1; c.visible = t > .6; c.position.copy(cv.getPointAt(q)); c.rotation.z = t * 3 + i; });
    camMove(S.cam, [-3, 5.5, 15], [-1, 5, 14], [0, 1.2, -1], [.5, 1.3, -1], ease(t / dur));
    let o = ''; { const [x, y] = proj(S.cam, -4.5, 3.4, 3); o += tag(x, y - 20, '電気をほとんど使わない家', Y, fade(t, .8), 34); }
    if (t > 3.4) o += `<g opacity="${fade(t, 3.4)}">` + cap(860, 'それでも、予約代の一部を払っている', Y, 46) + '</g>'; return ovSvg(o); } }; } };

// ===== 第5章 =====
// --- 79 地図：日本地図 ---
SC[79] = K((t) => jmap2(VW.all) + R([{ at: 1.2, f: () => capAt(1440, 400, '日本にも、同じ仕組み', Y, 50), sfx: 'pop' }], t), CHI(79));

// --- 80 3D：発電所の模型に『2024年度〜 容量市場』の札 ---
SC[80] = { build() { const S = bright({ bg: '#1a1c26', hemi: 1.1 }); const s = S.s; const P = plant3(s, 0, 0, 1.2, { smoke: .5 }); const sg = sign3(s, 3.2, 1.1, signTxt('2024年度〜 容量市場', '#f4efe2', '#2a5a9a', 54), 0, 1.9, 1.3);
  return { render() { S.render(); }, update(t, dur) { P.userData.smoke(t, .6); sg.position.y = 1.9 + (1 - easeOut(clamp((t - .4) / .5))) * 2.5; camMove(S.cam, [-2, 3, 9], [0, 2.8, 8.4], [0, 1.6, 0], [0, 1.6, 0], ease(t / dur));
    return ovSvg(R([ref(7), { at: 2.4, f: () => cap(860, '将来の発電所を取っておくお金を、出し合う', Y, 44) }], t)); } }; } };

// --- 81 2D：お札の山『約4506億円』 ---
SC[81] = K((t) => { let g = ''; const n = Math.floor(clamp((t - .3) / 2.2) * 24); for (let i = 0; i < n; i++) g += cash(760 + (i % 3) * 30 - 30, 800 - Math.floor(i / 3) * 52 - (i % 3) * 6, 1.2);
  return g + R([ref(7), { at: 0, f: () => head('容量拠出金（2025年度の総額）', { y: 150, size: 46 }) }, { at: 2.6, f: (lt) => `<g transform="translate(1340,480) scale(${pop(lt / .4)})">` + txt(0, 0, '約4506億円', { size: 100, color: Y, serif: true }) + '</g>', sfx: 'pop' }], t); }, CHI(81));

// --- 82 3D：お札の山から、家々へ細い線が伸びる ---
SC[82] = { build() { const S = night({ f0: 16, f1: 44, hemi: 1.1 }); const s = S.s; const st = new THREE.Group(); s.add(st); for (let i = 0; i < 14; i++) box(st, 1.2, .14, .6, mat('#b8c898', { r: .8 }), (i % 2 - .5) * .1, .07 + i * .15, 0);
  st.position.set(0, 0, -2); const hs = []; const cvs = []; for (let i = 0; i < 10; i++) { const a = -2.2 + i * .5, x = Math.cos(a) * 6, z = -2 + Math.sin(a) * -1 + 4.5; hs.push(home3(s, x, z, .9)); cvs.push(wire3(s, [0, 2, -2], [x, .8, z], '#e8c04a', -.6, .015)); }
  const F = flow3(s, cvs, 2, '#ffd060', .07);
  return { render() { S.render(); }, update(t, dur) { F.set(t, .3, 1); camMove(S.cam, [0, 7, 12], [.6, 6.2, 11], [0, 1, 0], [0, 1, 0], ease(t / dur));
    return ovSvg(R([{ at: 1.6, f: () => cap(860, '最終的には、私たちの電気代に', Y, 48) }], t)); } }; } };

// --- 83 2D：年表：2022年 オークション → 2022年末 生成AIブーム → 2026年度 請求 ---
SC[83] = K((t) => R([ref(7), { at: 0, f: () => head('2026年度の予約代は、いつ決まった？', { y: 150, size: 46 }) },
  { at: .3, f: (lt) => timeline(260, 520, 1400, [{ at: .05, label: '2022年', sub: 'オークション', c: Y }, { at: .3, label: '2022年末', sub: 'チャットGPT登場', c: CY }, { at: .95, label: '2026年度', sub: '請求', c: RED }], lt / 4) },
  { at: 6.6, f: () => cap(820, 'AIブームの前に決まった値段', Y, 48), sfx: 'pop' }], t), CHI(83));

// --- 84・85 2D：階段の棒 248→409→622→879 ---
const cap4 = (t, all) => { const its = [{ label: '2025年度', v: 248, c: '#c8c0b0', txt: '248円' }, { label: '2026年度', v: 409, c: Y, txt: '409円' }]; if (all) its.push({ label: '2027年度', v: 622, c: ORG, txt: '622円' }, { label: '2028年度', v: 879, c: RED, txt: '879円' });
  let g = head('容量拠出金の単価（全国平均・1kWあたり）', { y: 150, size: 42 }) + vbars(all ? 360 : 620, 280, all ? 1200 : 680, 500, its, 950, all ? (t < 0 ? 0 : t + 4) : t, { gap: 100, ls: 32, vs: 50, stag: all ? 0 : 1.2 });
  if (all) { const k = easeOut(clamp((t - .2) / 1)); g = head('容量拠出金の単価（全国平均・1kWあたり）', { y: 150, size: 42 }) + vbars(360, 280, 1200, 500, its.map((it, i) => i < 2 ? it : { ...it, v: it.v * easeOut(clamp((t - .3 - (i - 2) * 1.3) / 1)) }), 950, 9, { gap: 100, ls: 32, vs: 50 }); if (t > 3.6) g += `<g transform="translate(560,380) scale(${pop(clamp((t - 3.6) / .4))})">` + txt(0, 0, '3年で約3.5倍', { size: 62, color: RED, serif: true }) + '</g>'; }
  return g; };
SC[84] = K((t) => R([ref(7)], t) + cap4(t, false), CHI(84));
SC[85] = K((t) => R([ref(7)], t) + cap4(t, true), CHI(85));

// --- 86 2D：割引のシールが年ごとに小さくなる ---
SC[86] = K((t) => { let g = head('始まったばかりの割引が、なくなっていく', { y: 150, size: 46 }); ['2025', '2026', '2027', '2028', '2030'].forEach((y, i) => { const k = fade(t, .4 + i * .7), r = 120 - i * 26; g += `<g opacity="${k}">` + `<rect x="${300 + i * 300 - 110}" y="360" width="220" height="300" rx="10" fill="#f4efe2"/>` + (r > 0 ? `<circle cx="${300 + i * 300}" cy="510" r="${r * .9}" fill="${RED}"/>` + txt(300 + i * 300, 524, '割引', { size: Math.max(20, r * .36), color: '#fff', shadow: false }) : txt(300 + i * 300, 524, 'なし', { size: 40, color: '#8a8070', shadow: false })) + txt(300 + i * 300, 720, y + '年度', { size: 34 }) + '</g>'; });
  return R([ref(7)], t) + g; }, CHI(86));

// --- 87 3D：カレンダーが4年分めくれる『4年前に決まる』 ---
const calFlip = (o = {}) => ({ build() { const S = bright({ bg: o.bg || '#1a1820', hemi: 1.1, floor: o.floor || '#2a2420' }); const s = S.s; if (o.room) o.room(s);
  const pages = []; for (let i = 0; i < 5; i++) { const yr = (o.y0 || 2026) + 4 - i; const pg = sign3(s, 2.2, 2.6, (g, W, H) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, W, H); g.fillStyle = i === 0 ? '#a0302a' : '#2a5a9a'; g.fillRect(0, 0, W, 120); g.fillStyle = '#fff'; g.font = "900 80px 'Noto Sans CJK JP'"; g.textAlign = 'center'; g.fillText(yr + '年', W / 2, 92); g.fillStyle = '#2a2622'; g.font = "700 32px 'Noto Sans CJK JP'"; for (let d = 0; d < 30; d++) g.fillText(String(d + 1), 50 + (d % 7) * 58, 190 + Math.floor(d / 7) * 64); }, o.x || 0, 1.8, (o.z || 0) + i * .004); pages.push(pg); }
  box(s, 2.4, .12, .12, mat('#3a2a1c'), o.x || 0, 3.1, (o.z || 0)); pages.reverse();
  return { render() { S.render(); }, update(t, dur) { pages.forEach((p, i) => { const k = ease(clamp((t - .6 - i * .7) / .5)); if (i === pages.length - 1) return; p.visible = k < 1; p.rotation.x = -k * 2.6; p.position.y = 1.8 + k * .4; });
    camMove(S.cam, [0, 2, 6.5], [.3, 2.1, 6], [o.x || 0, 1.8, 0], [o.x || 0, 1.8, 0], ease(t / dur)); return ovSvg(o.ov ? o.ov(t) : ''); } }; } });
SC[87] = calFlip({ y0: 2022, ov: (t) => R([ref(7), { at: 3.6, f: () => cap(860, '使う年の4年前に、オークションで決まる', Y, 44), sfx: 'pop' }], t) });

// --- 88 2D：時計の針と、遅れて届く請求書 ---
SC[88] = K((t) => { const a = t * 120; let g = `<g transform="translate(560,480)"><circle r="200" fill="#f4efe2" stroke="#8a7a58" stroke-width="10"/>` + [...Array(12)].map((_, i) => `<path d="M0,-180 V-160" stroke="#2a2622" stroke-width="6" transform="rotate(${i * 30})"/>`).join('') + `<path d="M0,0 V-150" stroke="#2a2622" stroke-width="8" transform="rotate(${a})"/><path d="M0,0 V-100" stroke="#2a2622" stroke-width="12" transform="rotate(${a / 12})"/><circle r="12" fill="#2a2622"/></g>`;
  return g + R([{ at: 1.4, f: (lt) => `<g transform="translate(${lerp(1900, 1340, easeOut(lt / 2.4))},480)">` + envl(0, 0, 1.6, -5, '予約代') + '</g>', sfx: 'swish' }, { at: 4, f: () => cap(860, '増えた分は、何年か遅れて電気代に', Y, 46) }], t); }, CHI(88));

// --- 89 3D：鉄塔と電線。『2026年11月 託送料金の見直し』 ---
SC[89] = { build() { const S = bright({ bg: '#1a2030', hemi: 1.1, floor: '#2e3a30' }); const s = S.s; const cvs = []; for (let i = 0; i < 4; i++) tower3(s, -6 + i * 4, 0, 3.2); for (let i = 0; i < 3; i++) cvs.push(wire3(s, [-6 + i * 4, 2.9, 0], [-2 + i * 4, 2.9, 0], '#c8d0e0', .5, .02));
  const F = flow3(s, cvs, 4, '#ffe08a', .08);
  return { render() { S.render(); }, update(t, dur) { F.set(t, .4, 1); camMove(S.cam, [0, 3, 12], [1, 3.4, 11], [0, 2.2, 0], [0, 2.2, 0], ease(t / dur));
    return ovSvg(R([ref(11), { at: 1, f: (lt) => `<g transform="translate(960,240) scale(${pop(lt / .4)})">` + card(-420, -70, 840, 140, { fill: '#141219', stroke: BLUE, sw: 5 }) + txt(0, 20, '2026年11月　託送料金の見直し', { size: 50, color: BLUE }) + '</g>', sfx: 'pop' }], t)); } }; } };

// --- 90 地図：関西・東北・沖縄に値上げ額の札 ---
SC[90] = K((t) => { const v = [600, 500, .78]; const P = (c) => vp(v, 820, 500)(pc(c)); const hi = { '25': ORG, '26': ORG, '27': ORG, '28': ORG, '29': ORG, '30': ORG, '02': BLUE, '03': BLUE, '04': BLUE, '05': BLUE, '06': BLUE, '07': BLUE, '15': BLUE, '47': RED };
  const ka = P('27'), to = P('04'), ok = P('47');
  return jmap2(v, { ox: 820, oy: 500, fills: t > .6 ? hi : {} }) + R([ref(11), { at: 0, f: () => txt(360, 150, 'モデル家庭（月260kWh）', { size: 36, color: DIM }) },
    { at: 1.2, f: () => `<path d="M${ka[0]},${ka[1]} L1280,640" stroke="${ORG}" stroke-width="4"/>` + `<g transform="translate(1440,640)">` + card(-200, -70, 400, 140, { fill: '#141219', stroke: ORG, sw: 4 }) + txt(0, -10, '関西　+408円', { size: 42, color: ORG }) + txt(0, 44, '（+5.6%）', { size: 30, color: DIM }) + '</g>', sfx: 'tick' },
    { at: 4.6, f: () => `<path d="M${to[0]},${to[1]} L1280,330" stroke="${BLUE}" stroke-width="4"/>` + `<g transform="translate(1440,330)">` + card(-200, -60, 400, 120, { fill: '#141219', stroke: BLUE, sw: 4 }) + txt(0, 16, '東北　+485円', { size: 42, color: BLUE }) + '</g>', sfx: 'tick' },
    { at: 7, f: () => `<path d="M${ok[0]},${ok[1]} L560,820" stroke="${RED}" stroke-width="4"/>` + `<g transform="translate(400,820)">` + card(-200, -60, 400, 120, { fill: '#141219', stroke: RED, sw: 4 }) + txt(0, 16, '沖縄　+590円', { size: 42, color: RED }) + '</g>', sfx: 'tick' }], t); }, CHI(90));

// --- 91 2D：『理由：物価・金利』 ---
SC[91] = K((t) => R([ref(11), { at: .2, f: () => `<g transform="translate(760,480)">` + card(-360, -170, 720, 340, { fill: '#141219', stroke: Y, sw: 5 }) + txt(0, -70, '今回の見直しの理由', { size: 40, color: DIM }) + txt(0, 50, '物価・金利の上昇', { size: 70, color: Y, serif: true }) + '</g>' },
  { at: 1.8, f: (lt) => dc2(1440, 480, .9) + xMark(1440, 470, pop(lt / .4), 120), sfx: 'stamp' }, { at: 2.6, f: () => txt(1440, 720, 'DCのせいではない', { size: 40 }) }], t), CHI(91));

// --- 92 3D：DCのそばに新しい変電所が建ち、同じ財布からお金が出る ---
SC[92] = { build() { const S = night({ f0: 16, f1: 44, hemi: 1.1 }); const s = S.s; const D = dc3(s, 3, -2, 5, 2.4, 3.4); lamp(s, '#9fd8ff', 3, 9, 3, 3.6, 0, false); const Sb = subst3(s, -1.5, 0); Sb.scale.setScalar(1.2);
  const wl = new THREE.Group(); s.add(wl); box(wl, 1.4, .9, .3, mat('#6a3a20', { r: .5 }), 0, 0, 0); box(wl, 1.4, .3, .32, mat('#7a4a2a'), 0, .3, .02); wl.position.set(-5, 1.6, 1.5);
  const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(-5, 2, 1.5), new THREE.Vector3(-3.5, 3, 1), new THREE.Vector3(-1.5, 2, 0)]); const cm = mat('#e8c04a', { m: .7, r: .3, e: '#a07a10', ei: .5 }); const cs = []; for (let i = 0; i < 6; i++) { const c = cyl(s, .14, .14, .04, cm, 0, 0, 0, 16); c.rotation.x = Math.PI / 2; cs.push(c); }
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); Sb.scale.y = 1.2 * easeOut(clamp((t - .3) / 1)); cs.forEach((c, i) => { const q = (t * .3 + i / 6) % 1; c.visible = t > 1.6; c.position.copy(cv.getPointAt(q)); });
    camMove(S.cam, [-3, 5.5, 12.5], [-2, 5, 11.5], [-1.5, 1, 0], [-1.5, 1, 0], ease(t / dur));
    let o = ''; { const [x, y] = proj(S.cam, -5, 2.6, 1.5); o += tag(x, y - 20, '同じ財布（託送料金）', Y, fade(t, .8), 32); } { const [x, y] = proj(S.cam, -1.5, 2.2, 0); o += tag(x, y - 30, 'DCのための変電所', '#fff', fade(t, 1.4), 30); } return ovSvg(o); } }; } };

// --- 93 3D：明細書を虫めがねで見る。どこにも『DC』と書いていない ---
SC[93] = billScene({ build: (s) => { const mg = new THREE.Group(); s.add(mg); const ring = new THREE.Mesh(new THREE.TorusGeometry(.35, .04, 8, 30), mat('#3a2a1c')); ring.rotation.x = Math.PI / 2; mg.add(ring); const gl = new THREE.Mesh(new THREE.CircleGeometry(.34, 30), new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: .18 })); gl.rotation.x = -Math.PI / 2; mg.add(gl); box(mg, .08, .05, .6, mat('#3a2a1c'), .2, 0, .55).rotation.y = -.4;
  mg.scale.setScalar(.6); return (t) => { mg.position.set(.35 + Math.sin(t * .8) * .25, .95, Math.cos(t * .6) * .3 + .1); }; }, ov: (t) => R([{ at: 1.6, f: () => tag(1500, 220, '「データセンター分」の行は…ない', RED, 1, 36) }, { at: 3.4, f: () => cap(860, 'だから、気づきにくい', Y, 48) }], t) });

// --- 94 2D：明細の行の間に、透明なインクの行が浮かび上がる ---
SC[94] = K((t) => { const k = clamp((t - 1.6) / 1.6); const inner = `<g opacity="${(k * .9).toFixed(2)}"><rect x="-236" y="${-170 + 92 * 1 + 36}" width="472" height="44" rx="6" fill="${CY}" opacity=".25"/>` + txt(0, -170 + 92 + 66, '（予約代・電線の増強分）', { size: 28, color: '#2a6a8a', shadow: false }) + '</g>';
  return bill2(760, 500, 1, BILLROWS, { inner }) + R([{ at: .4, f: () => tag(1480, 300, 'ステルス値上げ？', '#fff', 1, 40) }, { at: 2.6, f: () => `<g transform="translate(1480,520)">` + txt(0, 0, '見えない行が', { size: 50, serif: true }) + txt(0, 74, '最初から入っている', { size: 50, serif: true, color: CY }) + '</g>' }], t); }, CHI(94));
// ===== 第6章・第7章（95〜131）=====
const ship = (x, y, s = 1, col = '#c8c0b0', rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-40,0 L40,0 L30,14 L-32,14 Z" fill="${col}"/><rect x="-24" y="-12" width="30" height="12" fill="${col}"/><circle cx="-14" cy="-6" r="5" fill="#2a6ab0"/><circle cx="0" cy="-6" r="5" fill="#2a6ab0"/></g>`;
const robot = (x, y, s = 1, col = '#5a7aa8') => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-200" width="120" height="100" rx="20" fill="${col}"/><circle cx="-24" cy="-150" r="12" fill="#cfe8ff"/><circle cx="24" cy="-150" r="12" fill="#cfe8ff"/><path d="M0,-200 V-230" stroke="${col}" stroke-width="8"/><circle cx="0" cy="-236" r="10" fill="${Y}"/><rect x="-70" y="-90" width="140" height="160" rx="18" fill="${col}"/>` + txt(0, 10, 'AI', { size: 54, color: '#fff', shadow: false }) + '</g>';

// --- 95 2D：AIのシルエットに× ---
SC[95] = K((t) => robot(960, 620, 2) + R([{ at: .2, f: () => head('今の電気代を一番押し上げているのは？', { y: 170, size: 48 }) }, { at: 3, f: (lt) => xMark(960, 520, pop(lt / .4), 200), sfx: 'stamp' }, { at: 3.4, f: () => capAt(1460, 600, 'ノー', RED, 70) }], t), CHI(95));

// --- 96 地図：中東。ホルムズ海峡に通行止め ---
const HZ = [1034, 300];
SC[96] = K((t) => { const z = lerp(1.6, 6, ease(clamp((t - .3) / 2))), cx = lerp(1100, HZ[0], ease(clamp((t - .3) / 2))), cy = lerp(330, HZ[1], ease(clamp((t - .3) / 2)));
  const q = [960 + (HZ[0] - cx) * z, 500 + (HZ[1] - cy) * z];
  return wmap(cx, cy, z, (id) => '#6a6458') + R([ref(12), { at: 0, f: () => tag(320, 200, '主犯①　燃料', ORG, 1, 44) },
    { at: 2.4, f: (lt) => `<g transform="translate(${q[0]},${q[1]}) scale(${pop(lt / .4)})"><circle r="70" fill="${RED}"/><rect x="-46" y="-12" width="92" height="24" fill="#fff"/></g>` + capAt(q[0], q[1] - 130, 'ホルムズ海峡　事実上の封鎖', Y, 40), sfx: 'stamp' },
    { at: 5, f: () => cap(860, '天然ガスの値段が跳ね上がった（2026年）', Y, 44) }], t); }, CHI(96));

// --- 97 地図：中東の船が止まり、豪州・米国の船に買い手が群がる ---
SC[97] = K((t) => { let g = wmap(1000, 380, 1.15, (id) => ['392', '036', '840'].includes(String(id).padStart(3, '0')) ? '#8a8272' : '#5a5650');
  const P = (p) => [960 + (p[0] - 1000) * 1.15, 500 + (p[1] - 380) * 1.15]; const me = P([1050, 320]), au = P([1300, 520]), us = P([300, 300]), jp = P([1335, 248]);
  g += `<g transform="translate(${me[0]},${me[1]})">` + ship(0, 0, 1.4) + (t > .8 ? xMark(0, 0, .5, 70) : '') + '</g>';
  if (t > 1.6) g += `<g opacity="${fade(t, 1.6)}">` + capAt(me[0] - 40, me[1] + 110, '日本の輸入のうち　約6%', '#fff', 32) + '</g>';
  [au, us].forEach((p, j) => { if (t < 3.6) return; g += ship(p[0], p[1], 1.6, Y); const n = Math.floor(clamp((t - 3.6 - j * .3) / 2) * 8); for (let i = 0; i < n; i++) { const a = i / 8 * 6.28 + t; g += person(p[0] + Math.cos(a) * 70, p[1] + Math.sin(a) * 50, 14, ['#e88a6a', '#8ac8e8', '#c8e88a', '#e8c86a'][i % 4]); } });
  return g + R([ref(12), { at: 4.2, f: () => cap(160, '世界中の買い手が、ほかの産地に殺到', Y, 44) }], t); }, CHI(97));

// --- 98 地図：オーストラリアから日本への船が2割減る ---
SC[98] = K((t) => { let g = wmap(1320, 400, 2.2, (id) => ['392', '036'].includes(String(id).padStart(3, '0')) ? '#8a8272' : '#4a4652');
  const P = (p) => [960 + (p[0] - 1320) * 2.2, 500 + (p[1] - 400) * 2.2]; const au = P([1330, 530]), jp = P([1335, 250]);
  for (let i = 0; i < 10; i++) { const off = i >= 8 && t > 3.6; const q = ((t * .12 + i / 10) % 1); const x = lerp(au[0], jp[0], q) + (i % 2 ? 30 : -30), y = lerp(au[1], jp[1], q); g += `<g opacity="${off ? .15 : 1}">` + ship(x, y, 1, off ? '#6a6458' : Y, -80) + '</g>'; }
  return g + R([ref(19), { at: .6, f: () => capAt(au[0] + 300, au[1], 'オーストラリア', '#fff', 36) }, { at: .6, f: () => capAt(jp[0] + 220, jp[1], '日本', '#fff', 36) },
    { at: 3.6, f: (lt) => `<g transform="translate(400,380) scale(${pop(lt / .4)})">` + card(-300, -110, 600, 220, { fill: '#141219', stroke: RED, sw: 5 }) + txt(0, -30, '2027年7月から', { size: 40 }) + txt(0, 50, '輸出の2割を国内優先', { size: 46, color: RED }) + '</g>', sfx: 'pop' }], t); }, CHI(98));

// --- 99 2D：棒 前年同期→+30% ---
SC[99] = K((t) => R([ref(12), { at: 0, f: () => head('日本の卸電力の値段（2026年4〜6月）', { y: 150, size: 46 }) },
  { at: .3, f: (lt) => vbars(560, 280, 800, 480, [{ label: '前の年', v: 100, c: '#c8c0b0', txt: '100' }, { label: '2026年', v: 130, c: RED, txt: '約130' }], 140, lt, { gap: 240, ls: 38, vs: 56, stag: 1.4 }) },
  { at: 3, f: (lt) => `<g transform="translate(1600,330) scale(${pop(lt / .4)})">` + txt(0, 0, '+30%', { size: 90, color: RED, serif: true }) + '</g>', sfx: 'pop' }, { at: 0, f: () => note(1880, 900, '※前の年を100とした目安', 'end') }], t), CHI(99));

// --- 100・101 3D：明細書に『−4.5円』のシール → 小さくなって剥がれる ---
const stickerScene = (peel) => billScene({ c0: [0, 3.6, 2], c1: [.2, 3, 1.5], build: (s) => { const m = label('−4.5円', '#e8f8e0', '#1a6a2a', 300, 150, 80); const p = plane(s, .9, .45, m, .1, .79, .2); p.rotation.x = -Math.PI / 2; p.rotation.z = .2;
  return (t) => { if (!peel) { p.scale.setScalar(Math.max(.001, pop(clamp((t - .6) / .4)))); return; } const k1 = clamp((t - .8) / .8), k2 = clamp((t - 2.6) / .8), k3 = clamp((t - 4) / 1.2);
    const sc = t < 2.6 ? lerp(1, .55, ease(k1)) : lerp(.55, .2, ease(k2)); p.scale.setScalar(sc); p.position.set(.1 + k3 * 1.5, .79 + Math.sin(k3 * Math.PI) * .5 - k3 * .8, .2 + k3 * .6); p.rotation.z = .2 + k3 * 3; }; },
  ov: (t) => peel ? R([{ at: .8, f: () => tag(1500, 200, '3月　1.5円', Y, 1, 40) }, { at: 2.6, f: () => tag(1500, 300, '4月　0円', RED, 1, 40), sfx: 'tick' }, { at: 4.4, f: () => tag(1500, 400, '夏の補助も9月で終了', '#fff', 1, 34) }], t) + srcBox(SRC[13])
    : R([{ at: .3, f: () => tag(420, 200, '主犯②　補助金の終了', ORG, 1, 42) }, { at: 1.6, f: () => cap(860, '2026年1〜2月　1kWhあたり4.5円の補助', Y, 44) }], t) + srcBox(SRC[13]) });
SC[100] = stickerScene(false); SC[101] = stickerScene(true);

// --- 102・103 2D：再エネ賦課金 0.22円 → 4.18円 ---
const fit = (t, grow) => { let g = head('再エネ賦課金（1kWhあたり）', { y: 150, size: 46 }) + tag(320, 270, '主犯③', ORG, 1, 40); const y1 = 780, sc = 480 / 4.5;
  const h0 = .22 * sc * easeOut(clamp((t - .4) / .8)); g += `<rect x="560" y="${y1 - h0}" width="240" height="${Math.max(h0, 2)}" rx="6" fill="#c8c0b0"/>` + txt(680, y1 + 50, '2012年度', { size: 34 }) + txt(680, y1 - h0 - 24, '0.22円', { size: 50, color: '#e8e2d6' });
  if (grow) { const h = 4.18 * sc * easeOut(clamp((t - .4) / 1.6)); g += `<rect x="1100" y="${y1 - h}" width="260" height="${h}" rx="8" fill="${GRN}"/>` + txt(1230, y1 + 50, '2026年度', { size: 34 }) + (t > 1.6 ? txt(1230, y1 - h - 24, '4.18円', { size: 60, color: GRN }) : '');
    if (t > 3.4) g += `<g transform="translate(1600,420) scale(${pop(clamp((t - 3.4) / .4))})">` + card(-200, -110, 400, 220, { fill: '#141219', stroke: Y, sw: 4 }) + txt(0, -30, '4人家族なら', { size: 36 }) + txt(0, 50, '年2万円超', { size: 60, color: Y, serif: true }) + '</g>'; }
  return g; };
SC[102] = K((t) => R([ref(14)], t) + fit(t, false), CHI(102));
SC[103] = K((t) => R([ref(14)], t) + fit(t, true), CHI(103));

// --- 104 3D：海沿いの発電所に明かりがつく ---
SC[104] = { build() { const S = bright({ bg: '#1a2234', hemi: 1.1, floor: '#4a4a40' }); const s = S.s; const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ color: '#1a4a7a', roughness: .3, metalness: .2 })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, .03, -16); s.add(sea);
  const g = new THREE.Group(); s.add(g); box(g, 5, 1.6, 3, mat('#d8dce4', { r: .6 }), 0, .8, 0); const dome = new THREE.Mesh(new THREE.SphereGeometry(1.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e8ecf2', { r: .5 })); dome.position.set(-1.2, 1.6, 0); dome.castShadow = true; g.add(dome);
  cyl(g, 1.3, 1.3, .8, mat('#e8ecf2'), -1.2, 1.6 + 0, 0, 32).position.y = 1.2; box(g, 1.4, 2.6, 1.4, mat('#c8ccd4'), 1.6, 1.3, 0);
  const wm = new THREE.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffc070', emissiveIntensity: 0 }); for (let i = 0; i < 6; i++) box(g, .4, .22, .01, wm, -2 + i * .8, .7, 1.506).castShadow = false; for (let i = 0; i < 3; i++) box(g, .3, .2, .01, wm, 1.6, .7 + i * .7, .706).castShadow = false;
  const L = lamp(s, '#ffd8a0', 0, 10, 0, 3, 3, false); const T = [tower3(s, 5, 2, 3), tower3(s, 9, 3, 3)];
  return { render() { S.render(); }, update(t, dur) { const k = easeOut(clamp((t - 1.6) / 1.2)); wm.emissiveIntensity = .8 * k; L.intensity = 3 * k; camMove(S.cam, [-6, 4, 11], [-3, 3.6, 10], [0, 1.2, 0], [.5, 1.2, 0], ease(t / dur));
    return ovSvg(R([ref(18), { at: .4, f: () => tag(420, 200, '電気代を下げる方向の動きも', GRN, 1, 36) }, { at: 3, f: () => cap(860, '2026年4月　柏崎刈羽原発6号機が営業運転', Y, 44) }, { at: 6, f: () => tag(1500, 300, '震災後はじめて', '#fff', 1, 38) }], t)); } }; } };

// --- 105 2D：天秤：燃料の輸入が減る／安全対策の費用 ---
const scale2 = (cx, cy, tilt, L, Rr) => `<g transform="translate(${cx},${cy})"><path d="M0,0 V340 M-120,340 H120" stroke="#b08a4a" stroke-width="12"/><g transform="rotate(${tilt})"><path d="M-420,0 H420" stroke="#b08a4a" stroke-width="12"/><path d="M-420,0 L-500,180 M-420,0 L-340,180 M420,0 L340,180 M420,0 L500,180" stroke="#8a8494" stroke-width="3"/></g><circle r="18" fill="#b08a4a"/>` + `<g transform="translate(${-420 * Math.cos(tilt * Math.PI / 180)},${-420 * Math.sin(tilt * Math.PI / 180)})"><path d="M-110,180 H110 L80,210 H-80 Z" fill="#8a7a5a"/>${L}</g><g transform="translate(${420 * Math.cos(tilt * Math.PI / 180)},${420 * Math.sin(tilt * Math.PI / 180)})"><path d="M-110,180 H110 L80,210 H-80 Z" fill="#8a7a5a"/>${Rr}</g></g>`;
SC[105] = K((t) => { const tl = Math.sin(t * .9) * 4; return scale2(960, 300, tl, card(-150, 60, 300, 110, { fill: '#141219', stroke: GRN, sw: 4 }) + txt(0, 104, '燃料の輸入が', { size: 30, color: GRN }) + txt(0, 146, '減る', { size: 34, color: GRN }), card(-150, 60, 300, 110, { fill: '#141219', stroke: ORG, sw: 4 }) + txt(0, 104, '安全対策の', { size: 30, color: ORG }) + txt(0, 146, '費用', { size: 34, color: ORG }))
  + R([{ at: 5, f: () => cap(860, '必ず下がる、とまでは言えない', Y, 46) }], t); }, CHI(105));

// --- 106・107 3D：取調室。3つのシルエットと、隅のAI ---
const interro = (s) => { box(s, 10, 4, .2, mat('#3a3a40'), 0, 2, -3); box(s, .2, 4, 8, mat('#34343a'), -5, 2, 1); box(s, 3.2, .1, 1.4, mat('#5a5048'), 0, .8, 0); for (const [x, z] of [[-1.5, -.6], [1.5, -.6], [-1.5, .6], [1.5, .6]]) box(s, .08, .8, .08, mat('#3a3028'), x, .4, z);
  const lt = new THREE.Group(); s.add(lt); cyl(lt, .02, .02, 1.4, mat('#222'), 0, 3.3, 0, 6); const sh = new THREE.Mesh(new THREE.ConeGeometry(.4, .4, 20, 1, true), mat('#2a2a2a', { e: '#ffe0a0', ei: .3 })); sh.position.set(0, 2.5, 0); lt.add(sh); lamp(s, '#ffe0b0', 6, 7, 0, 2.3, 0, true);
  const names = ['燃料', '補助金の終了', '賦課金']; const hs = names.map((n, i) => { const h = human(s, { pose: 'sit', top: '#2a2a30', bottom: '#202024', skin: '#3a3a40', hair: '#1a1a1e', face: false, scale: 1.05 }); h.position.set(-1.1 + i * 1.1, 0, -1.1); return h; });
  const ai = new THREE.Group(); s.add(ai); box(ai, .5, .6, .4, mat('#5a7aa8'), 0, .3, 0); box(ai, .44, .36, .36, mat('#5a7aa8'), 0, .82, 0); const em = mat('#cfe8ff', { e: '#cfe8ff', ei: .6 }); ball(ai, .05, em, -.1, .86, .19, 1); ball(ai, .05, em, .1, .86, .19, 1); ai.position.set(-4, 0, -1.8); ai.rotation.y = .5; return { hs, ai, names }; };
SC[106] = { build() { const S = bright({ bg: '#121216', hemi: .7, floor: '#2a2a2e', sun: .5 }); const s = S.s; const I = interro(s);
  return { render() { S.render(); }, update(t, dur) { camMove(S.cam, [0, 2.6, 6.5], [-.6, 2.4, 6], [-.8, 1.1, -1], [-1, 1.1, -1], ease(t / dur));
    let o = ''; I.hs.forEach((h, i) => { const [x, y] = proj(S.cam, h.position.x, 2.1, -1.1); o += tag(x, y - 20, I.names[i], ORG, fade(t, .4 + i * .9), 32); });
    { const [x, y] = proj(S.cam, -4, 1.5, -1.8); o += tag(x, y - 20, 'AI（まだ容疑者）', CY, fade(t, 4.2), 30); } if (t > 5.4) o += `<g opacity="${fade(t, 5.4)}">` + cap(860, '今の値上げの主犯は、この3人', Y, 48) + '</g>'; return ovSvg(o); } }; } };
SC[107] = calFlip({ y0: 2026, bg: '#121216', floor: '#2a2a2e', x: 0, z: -2.8, room: (s) => { box(s, 10, 4, .2, mat('#3a3a40'), 0, 2, -3); lamp(s, '#ffe0b0', 4, 8, 0, 3, 1, false); },
  ov: (t) => R([ref(7), { at: .4, f: () => tag(420, 200, '容疑者で終わるとは限らない', '#fff', 1, 34) }, { at: 3.4, f: () => cap(860, '予約代は、4年前に決まる', Y, 48) }], t) });

// --- 108 2D：年表 今→2028年→2030年。請求書が少しずつ厚くなる ---
SC[108] = K((t) => { let g = timeline(260, 700, 1400, [{ at: .05, label: '今', c: CY }, { at: .5, label: '2028年', c: Y }, { at: .95, label: '2030年', c: RED }], clamp((t - .2) / 2.4), {});
  [.05, .5, .95].forEach((a, i) => { const k = fade(t, .6 + i * 1.2); if (k <= 0) return; const n = 1 + i * 3; for (let j = 0; j < n; j++) g += `<g opacity="${k}">` + `<rect x="${260 + 1400 * a - 110 + j * 3}" y="${470 - j * 12}" width="220" height="80" rx="6" fill="#f4efe2" stroke="#b8ad96" stroke-width="2"/>` + '</g>'; g += `<g opacity="${k}">` + txt(260 + 1400 * a, 510 - (n - 1) * 12 + 12, '請求書', { size: 30, color: '#7a2a20', shadow: false, serif: true }) + '</g>'; });
  return g + R([{ at: 0, f: () => head('今建ち始めたデータセンターの分は、これから', { y: 170, size: 44 }) }], t); }, CHI(108));

// --- 109 3D：郵便受けに向かって、遠くの道を封筒が歩いてくる ---
SC[109] = { build() { const S = night({ f0: 16, f1: 50, hemi: 1.1 }); const s = S.s; box(s, 1.6, .021, 40, mat('#2e3038'), 0, .012, -10); const H = home3(s, -2, 2.4, 1.4);
  const mb = new THREE.Group(); s.add(mb); cyl(mb, .05, .05, 1, mat('#4a4a4a'), 0, .5, 0, 8); box(mb, .5, .36, .7, mat('#c03a2a'), 0, 1.1, 0); mb.position.set(-1, 0, 4);
  const ev = new THREE.Group(); s.add(ev); const em = new THREE.MeshStandardMaterial({ map: canvasTex(300, 190, (g, W, H) => { g.fillStyle = '#efe3c4'; g.fillRect(0, 0, W, H); g.strokeStyle = '#8a7a58'; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, H - 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(W / 2, H * .6); g.lineTo(W, 0); g.stroke(); g.fillStyle = '#7a2a20'; g.font = "900 40px 'Noto Serif CJK JP'"; g.textAlign = 'center'; g.fillText('AIの請求書', W / 2, H - 22); }), emissive: '#fff', emissiveIntensity: .25 }); em.emissiveMap = em.map;
  const pl = plane(ev, .9, .57, em, 0, .9, 0); const EL = lamp(s, '#fff0d0', 4, 8, 0, 3, 0, false); const legs = [box(ev, .05, .5, .05, mat('#2a2420'), -.15, .3, 0), box(ev, .05, .5, .05, mat('#2a2420'), .15, .3, 0)];
  return { render() { S.render(); }, update(t, dur) { ev.scale.setScalar(2.2); ev.position.set(.2, 0, lerp(-16, -6, t / dur)); EL.position.set(.2, 3, ev.position.z + 2); legs[0].rotation.x = Math.sin(t * 8) * .5; legs[1].rotation.x = -Math.sin(t * 8) * .5; ev.position.y = Math.abs(Math.sin(t * 8)) * .06;
    camMove(S.cam, [2.4, 2.2, 7], [2, 2, 6.4], [0, 1.2, -6], [0, 1.2, -5], ease(t / dur));
    return ovSvg(R([{ at: 1, f: () => cap(860, 'AIの請求書は、まだ届いていない', Y, 48) }], t)); } }; } };

// --- 110 2D：節電して真っ暗な家にも、同じ予約代の請求書 ---
SC[110] = K((t) => R([{ at: .2, f: () => house2(560, 520, 2, '#a8503a', 1) + txt(560, 760, 'たくさん使う家', { size: 36 }) }, { at: .6, f: () => house2(1360, 520, 2, '#5a5666', 0) + txt(1360, 760, '節電して真っ暗な家', { size: 36 }) },
  { at: 1.8, f: (lt) => envl(560, 260, 1, -6, '予約代') + envl(1360, 260, 1, 6, '予約代'), sfx: 'swish' }, { at: 4, f: () => cap(860, '節電しても、席取り代は安くならない', Y, 46) }], t), CHI(110));

// --- 111 2D：『使った分』×、『予約した分』○ ---
SC[111] = K((t) => R([{ at: .2, f: () => card(260, 300, 600, 300, { fill: '#141219', stroke: GRY, sw: 5 }) + txt(560, 470, '使った分', { size: 70, serif: true, color: DIM }) },
  { at: 1.2, f: (lt) => xMark(560, 450, pop(lt / .4), 130), sfx: 'stamp' },
  { at: 1.8, f: () => card(1060, 300, 600, 300, { fill: '#141219', stroke: Y, sw: 6 }) + txt(1360, 470, '予約した分', { size: 70, serif: true, color: Y }) },
  { at: 2.6, f: (lt) => oMark(1360, 450, pop(lt / .4), 150), sfx: 'pop' }, { at: 3.6, f: () => cap(820, 'データセンターが電気代を上げる、本当の仕組み', Y, 42) }], t), CHI(111));

// ===== 第7章 =====
// --- 112 2D：天秤：作る側／使う側 ---
SC[112] = K((t) => scale2(960, 300, Math.sin(t * .9) * 3, dc2(0, 100, .5), house2(0, 160, .9, '#a8503a', 1)) + R([{ at: .4, f: () => txt(540, 860, '作る側', { size: 50, color: CY }) + txt(1380, 860, '使う側', { size: 50, color: Y }) }, { at: 0, f: () => head('電気代を守る手は、両方にある', { y: 170, size: 46 }) }], t), CHI(112));

// --- 113 3D：DCの前に報告書の束 ---
SC[113] = { build() { const S = night({ f0: 14, f1: 44, hemi: 1.2 }); const s = S.s; const D = dc3(s, 0, -2, 7, 2.6, 3.4, { slit: 1 }); const st = new THREE.Group(); s.add(st); for (let i = 0; i < 12; i++) box(st, .9, .06, 1.2, mat(i % 2 ? '#f4efe2' : '#e8e2d6'), (rr(i) - .5) * .06, .03 + i * .065, 0); st.position.set(0, 0, 1.8);
  const top = plane(s, .8, 1.1, label('報告書', '#f4efe2', '#2a2622', 200, 270, 60), 0, .83, 1.8); top.rotation.x = -Math.PI / 2; lamp(s, '#fff0d0', 3, 6, 0, 3, 3, false);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); st.scale.y = easeOut(clamp((t - .4) / 1.2)); top.position.y = .05 + .78 * st.scale.y; camMove(S.cam, [-2, 3.5, 8], [0, 3, 7], [0, 1, 0], [0, 1, 0], ease(t / dur));
    return ovSvg(R([ref(15), { at: .6, f: () => tag(420, 200, '作る側', CY, 1, 42) }, { at: 2.4, f: () => cap(860, '2026年度から、電気の使用量と効率を報告', Y, 44) }], t)); } }; } };

// --- 114 2D：計算の電気1に対して、冷却などは0.3まで ---
SC[114] = K((t) => R([ref(15), { at: 0, f: () => head('新しく建てるデータセンターへの目標', { y: 150, size: 46 }) },
  { at: .4, f: (lt) => { const k = easeOut(lt / 1); return `<rect x="360" y="380" width="${1000 * k}" height="140" rx="10" fill="${CY}"/>` + txt(360 + 500 * k, 470, '計算に使う電気　1', { size: 46, color: '#0a1a24', shadow: false }); } },
  { at: 2, f: (lt) => { const k = easeOut(lt / .8); return `<rect x="1360" y="380" width="${300 * k}" height="140" rx="10" fill="${ORG}"/>` + txt(1360 + 150, 470, '0.3', { size: 50, color: '#1a1008', shadow: false }) + txt(1510, 590, '冷やす電気など', { size: 32, color: ORG }); } },
  { at: 4, f: () => `<path d="M360,640 H1660" stroke="${Y}" stroke-width="4"/><path d="M360,620 V660 M1660,620 V660" stroke="${Y}" stroke-width="4"/>` + txt(1010, 720, '建物全体で1.3倍以内（PUE 1.3）', { size: 44, color: Y }), sfx: 'pop' }], t), CHI(114));

// --- 115 2D：成績表のようなPUEのランキング ---
SC[115] = K((t) => { const rows = [['Aセンター', '1.2', GRN], ['Bセンター', '1.3', GRN], ['Cセンター', '1.5', ORG], ['Dセンター', '1.8', RED]]; let g = head('数字は、ホームページなどで公表', { y: 150, size: 46 }) + `<g transform="translate(960,520)" filter="url(#sh)"><rect x="-460" y="-300" width="920" height="600" rx="10" fill="#f4efe2"/>` + txt(-380, -220, '名前', { size: 34, color: '#6a6050', shadow: false, anchor: 'start' }) + txt(380, -220, 'PUE', { size: 34, color: '#6a6050', shadow: false, anchor: 'end' });
  rows.forEach(([a, b, c], i) => { const k = fade(t, .6 + i * .7); g += `<g opacity="${k}">` + `<path d="M-420,${-180 + i * 110} H420" stroke="#d8cfba" stroke-width="2"/>` + txt(-380, -110 + i * 110, a, { size: 44, color: '#2a2622', shadow: false, anchor: 'start' }) + txt(380, -110 + i * 110, b, { size: 54, color: c, shadow: false, anchor: 'end', serif: true }) + '</g>'; });
  g += '</g>'; if (t > 4) g += `<g opacity="${fade(t, 4)}">` + stampT(1300, 760, 1, '外から見える', RED, 44) + '</g>'; return R([ref(15)], t) + g + note(1880, 900, '※名前と数字は例', 'end'); }, CHI(115));

// --- 116・117 3D：DCから湯気の出るパイプが、近くの建物へ。部屋で人が温まる ---
const heatSet = (inside) => ({ build() { const S = inside ? bright({ bg: '#2a1e18', hemi: 1, floor: '#5a4030' }) : night({ f0: 14, f1: 44, hemi: 1.1 }); const s = S.s; let D, sm = [], H;
  if (!inside) { D = dc3(s, -4, -1, 5, 2.4, 3.2); const bl = new THREE.Group(); s.add(bl); box(bl, 3, 2, 2.4, mat('#8a7a6a'), 0, 1, 0); const wm = winMat(); for (let i = 0; i < 6; i++) box(bl, .4, .3, .01, wm, -1 + (i % 3) * 1, .7 + Math.floor(i / 3) * .8, 1.206).castShadow = false; bl.position.set(4.5, 0, 0);
    const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.5, .6, 0), new THREE.Vector3(0, .6, .6), new THREE.Vector3(1.5, .6, .4), new THREE.Vector3(3, .6, 0)]); s.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 40, .16, 10), mat('#c8b080', { m: .6, r: .3 })));
    const F = flow3(s, [cv], 10, '#ff8a3d', .12); const stm = new THREE.MeshStandardMaterial({ color: '#e8e8f0', transparent: true, opacity: .4 }); for (let i = 0; i < 10; i++) { const b = ball(s, .2, stm, 0, 0, 0, 1); b.castShadow = false; sm.push(b); } S.F = F; S.cv = cv; }
  else { box(s, 8, 4, .2, mat('#a88a6a'), 0, 2, -2.5); const sofa0 = new THREE.Group(); s.add(sofa0); box(sofa0, 2.4, .45, .9, mat('#6a4a3a'), 0, .3, 0); box(sofa0, 2.4, .7, .25, mat('#6a4a3a'), 0, .7, -.35); sofa0.position.set(-.5, 0, -1.2);
    H = human(s, { pose: 'sit', top: '#c8a060', hairStyle: 'long', scale: 1 }); H.position.set(-.5, .1, -1.1); const rad = new THREE.Group(); s.add(rad); for (let i = 0; i < 8; i++) box(rad, .12, .8, .2, mat('#e8e2d6', { m: .4, e: '#ff8a3d', ei: .2 }), i * .18, .6, 0); rad.position.set(1.6, 0, -2.2);
    cyl(s, .1, .1, 2, mat('#c8b080', { m: .6 }), 3, 1, -2.3, 10).rotation.z = 0; lamp(s, '#ff9a50', 4, 6, 2, 1.2, -1, false); S.rad = rad; }
  return { render() { S.render(); }, update(t, dur) { if (!inside) { D.userData.spin(t); S.F.set(t, .3, 1); sm.forEach((b, i) => { const q = (t * .3 + i / 10) % 1; const p = S.cv.getPointAt((i % 5) / 5); b.position.set(p.x, .8 + q * 1.6, p.z); b.scale.setScalar(.25 + q * .7); b.material.opacity = .18 * (1 - q); }); camMove(S.cam, [0, 4, 11], [.5, 3.6, 10], [0, 1, 0], [0, 1, 0], ease(t / dur)); }
    else camMove(S.cam, [0, 2.2, 5], [.3, 2, 4.4], [0, 1, -1.5], [0, 1, -1.5], ease(t / dur));
    return ovSvg(inside ? R([{ at: .8, f: () => cap(860, '捨てていた熱で、誰かの部屋を温める', Y, 46) }], t)
      : R([ref(5), { at: .6, f: () => tag(1500, 200, '約80度のお湯', ORG, 1, 40) }, { at: 2.4, f: () => cap(860, '東京電力　2026年7月に実験開始', Y, 44) }], t)); } }; } });
SC[116] = heatSet(false); SC[117] = heatSet(true);

// --- 118 地図：北海道や九州の発電所の近くにDC ---
SC[118] = K((t) => { const v = VW.all; const P = (c) => vp(v)(pc(c)); const hk = P('01'), ky = P('43');
  return jmap2(v, { fills: { '01': '#d8c88a', '40': '#d8c88a', '41': '#d8c88a', '42': '#d8c88a', '43': '#d8c88a', '44': '#d8c88a', '45': '#d8c88a', '46': '#d8c88a' } }) + R([{ at: .8, f: () => plant2(hk[0] + 160, hk[1] + 20, .35, 0) + dc2(hk[0] + 290, hk[1] + 30, .32) + capAt(hk[0] + 230, hk[1] - 90, '北海道', '#fff', 34) },
    { at: 2, f: () => plant2(ky[0] - 220, ky[1] + 20, .35, 0) + dc2(ky[0] - 100, ky[1] + 30, .32) + capAt(ky[0] - 160, ky[1] - 90, '九州', '#fff', 34) },
    { at: 3.4, f: () => cap(860, '電気が余る地方・発電所のすぐそばに', Y, 46) }], t); }, CHI(118));

// --- 119 3D：長い電線を引く案と、発電所の隣に倉庫を建てる案 ---
SC[119] = { build() { const S = bright({ bg: '#1a2030', hemi: 1.1, floor: '#2e3a30', fov: 36 }); const s = S.s; box(s, .1, .5, 30, mat('#c8c0b0'), 0, .25, 0);
  const P1 = plant3(s, -9, -3, .6, { smoke: .6 }); const cvs = []; for (let i = 0; i < 4; i++) tower3(s, -8 + i * 2, 1, 2.2); for (let i = 0; i < 3; i++) cvs.push(wire3(s, [-8 + i * 2, 2, 1], [-6 + i * 2, 2, 1], '#c8d0e0', .3, .02)); const D1 = dc3(s, -1.6, 3, 2, 1.2, 1.4, { slit: 1 });
  const P2 = plant3(s, 4, -1, .6, { smoke: .6 }); const D2 = dc3(s, 6.4, -1, 2, 1.2, 1.4, { slit: 1 }); const F = flow3(s, cvs, 3, '#ffe08a', .07);
  return { render() { S.render(); }, update(t, dur) { P1.userData.smoke(t, .6); P2.userData.smoke(t, .6); D1.userData.spin(t); D2.userData.spin(t); F.set(t, .4, 1); camMove(S.cam, [0, 11, 17], [0, 10.4, 16], [-.5, 0, 0], [-.5, 0, 0], ease(t / dur));
    return ovSvg(R([{ at: .4, f: () => tag(500, 200, '電線を新しく作る', RED, 1, 38) + txt(500, 290, '電線代：高い', { size: 34, color: RED }) }, { at: 2.2, f: () => tag(1420, 200, '電気のあるところに建てる', GRN, 1, 38) + txt(1420, 290, '電線代：安い', { size: 34, color: GRN }) }], t)); } }; } };

// --- 120・121 2D：急がない計算の箱が谷の時間へ移動／山が低くなる ---
SC[120] = K((t) => { const dcv = dayCurve(260, 280, 1300, 460, 0, 1); let g = head('急がない計算は、電気が余る時間へ', { y: 160, size: 46 }) + dcv.g; const k = ease(clamp((t - 1.4) / 2.4));
  for (let i = 0; i < 4; i++) { const u0 = .74 + (i % 2) * .04, u1 = i < 2 ? .48 + i * .05 : .1 + (i - 2) * .06; const u = lerp(u0, u1, k), x = 260 + u * 1300, y = 280 + 460 - dcv.f(u) * 460 - 60 - Math.floor(i % 2) * 0; g += `<rect x="${x - 40}" y="${y - 40}" width="80" height="60" rx="8" fill="${CY}" stroke="#0a1a24" stroke-width="3"/>` + txt(x, y + 2, '計算', { size: 24, color: '#0a1a24', shadow: false }); }
  if (t > 4) g += `<g opacity="${fade(t, 4)}">` + txt(260 + .5 * 1300, 860, '昼の太陽光', { size: 32, color: Y }) + txt(260 + .13 * 1300, 860, '夜中', { size: 32, color: BLUE }) + '</g>'; return g; }, CHI(120));
SC[121] = K((t) => { const c = easeOut(clamp((t - .4) / 1.8)); const before = dayCurve(260, 280, 1300, 460, 0, 1, { col: GRY, fill: 'rgba(0,0,0,0)' }); const after = dayCurve(260, 280, 1300, 460, 0, 1, { cut: c * 1.4, col: GRN, fill: 'rgba(143,209,138,.12)' });
  const sz = lerp(1, .55, c); return head('一番使う瞬間が、増えにくくなる', { y: 160, size: 46 }) + before.g + after.g + `<g transform="translate(1660,440) scale(${sz.toFixed(3)})">` + rsv(0, 0, 2.2, '予約代') + '</g>' + (t > 2.6 ? `<g opacity="${fade(t, 2.6)}">` + cap(860, '予約しなきゃいけない発電所が増えにくい', Y, 44) + '</g>' : ''); }, CHI(121));

// --- 122 2D：スマホを置く手。メーターは変わらない ---
SC[122] = K((t) => { const k = easeOut(clamp((t - .4) / 1.2)); return `<rect x="200" y="700" width="900" height="40" rx="10" fill="#6a4a34"/>` + `<g transform="translate(640,${lerp(380, 650, k)}) rotate(${lerp(-10, -90, k)})">` + phone2(0, 0, .5) + '</g>' + meter2(1440, 460, 1, t * .3, 1)
  + R([{ at: 2, f: () => tag(1440, 220, 'ほとんど変わらない', '#fff', 1, 38) }, { at: 4, f: () => cap(860, 'AIへの質問を我慢しても、ほぼ下がらない', Y, 44) }, { at: 0, f: () => tag(420, 200, '使う側', Y, 1, 42) }], t); }, CHI(122));

// --- 123 2D：AI我慢（テレビ数分）とエアコン1度（約1割）の比較 ---
SC[123] = K((t) => R([ref(16), { at: 0, f: () => head('節約できる電気（1日あたりの目安）', { y: 150, size: 46 }) },
  { at: .4, f: (lt) => hbars(560, 330, 1000, [{ label: 'AIを1日我慢', v: 3, c: CY, txt: 'テレビ数分' }], 100, lt, { bh: 110, ls: 40, vs: 44 }) },
  { at: 2.4, f: (lt) => hbars(560, 560, 1000, [{ label: 'エアコン設定1℃', v: 70, c: GRN, txt: '冷暖房の約1割' }], 100, lt, { bh: 110, ls: 40, vs: 44 }), sfx: 'pop' }, { at: 0, f: () => note(1880, 900, '※長さはイメージ', 'end') }], t), CHI(123));

// --- 124 3D：明細書（電線の行が光る） ---
SC[124] = billScene({ hi: 2, c0: [0, 3.6, 2.2], c1: [.1, 2.8, 1.5], ov: (t) => R([{ at: .4, f: () => tag(420, 200, '毎月の明細を見る', Y, 1, 42) }, { at: 2.6, f: () => cap(860, '予約代も電線代も、ちゃんと紛れ込んでいる', Y, 44) }], t) });

// --- 125 2D：プランの比較表 ---
SC[125] = K((t) => { const rows = [['今のプラン', '基準', '#c8c0b0'], ['Aプラン', '年 −3,000円', GRN], ['Bプラン', '年 −5,000円', GRN]]; let g = head('プランを見直すと…', { y: 160, size: 48 });
  rows.forEach(([a, b, c], i) => { const k = fade(t, .4 + i * .8); g += `<g opacity="${k}" transform="translate(${(1 - k) * 60},0)">` + card(460, 260 + i * 170, 1000, 140, { fill: '#141219', stroke: c, sw: 4 }) + txt(520, 350 + i * 170, a, { size: 50, anchor: 'start' }) + txt(1400, 350 + i * 170, b, { size: 50, color: c, anchor: 'end', serif: true }) + '</g>'; });
  return g + note(1880, 900, '※金額は例（年に数千円変わることも）', 'end'); }, CHI(125));

// --- 126〜129 2D：まとめの荷札 ---
const SUM = [['AIに1回の電気は、テレビ9秒分', Y], ['積み重なって、東京都1つ分を食う倉庫に', CY], ['電気代は「予約代」でも決まる（米国は3年で11倍）', ORG], ['今の主犯は燃料と補助金。AIの分は遅れて届く', RED]];
const recapS = (n) => K((t) => { let g = head('整理しよう', { y: 160, size: 50 }); SUM.forEach(([s0, c], i) => { if (i > n) return; const k = i < n ? 1 : fade(t, .3, .6); g += nifuda(250, 300 + i * 150, s0, k, c, 1420, 46, i % 2 ? 1 : -1); }); return g; }, 7);
SC[126] = recapS(0); SC[127] = recapS(1); SC[128] = recapS(2); SC[129] = recapS(3);

// --- 130 3D：夜の住宅街。遠くで巨大な倉庫だけが明るく光り続ける ---
SC[130] = { build() { const S = night({ f0: 14, f1: 60, hemi: .9 }); const s = S.s; const hs = []; for (let i = 0; i < 18; i++) hs.push(home3(s, (i % 6 - 2.5) * 1.8, Math.floor(i / 6) * -2 + 3, 1));
  const D = dc3(s, 0, -16, 12, 4, 5, { slit: 1.6 }); lamp(s, '#9fd8ff', 8, 20, 0, 6, -12, false);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); hs.forEach((h, i) => { const off = t > 1 + rr(i * 3) * 3; h.userData.win.emissiveIntensity = off ? .02 : 1.1; }); camMove(S.cam, [0, 3, 10], [0, 3.6, 9], [0, 1.2, -6], [0, 1.6, -8], ease(t / dur));
    return ovSvg(R([{ at: 2.4, f: () => cap(860, 'その電気代までは、代わりに払ってくれない', Y, 46) }], t)); } }; } };

// --- 131 2D：エンド ---
SC[131] = K((t) => R([{ at: 0, f: () => txt(960, 460, '今日のネタバレは、ここまで', { size: 64, serif: true }) }, { at: 1.9, f: () => `<g transform="translate(960,640) scale(${pop(clamp((t - 1.9) / .4))})"><rect x="-230" y="-56" width="460" height="112" rx="56" fill="#e0453a"/>${txt(0, 18, 'チャンネル登録', { size: 50, color: '#fff', shadow: false })}</g>` }], t), 7);
// ===== 11/29 KOH指摘の修正（分かりにくい場面の置き換え・57・68）=====
const pIcon = (x, y, s = 1, col = '#c8c0b0') => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-58" r="20" fill="${col}"/><path d="M-26,0 Q-26,-34 0,-34 Q26,-34 26,0 Z" fill="${col}"/></g>`;
const towerSky = (x, y, s = 1) => tower2(x, y, s, '#8a92a0');

// --- 29 3D：明るいジオラマ。鉄塔の列がデータセンターへ（1500万kW） ---
SC[29] = { build() { const S = bright({ bg: '#1a2230', hemi: 1.25, floor: '#3a4a3a', sun: 2 }); const s = S.s; const D = dc3(s, 6.5, 0, 4.4, 1.8, 3.2, { slit: 1 });
  const cvs = []; const xs = [-7, -3.5, 0, 3.5]; xs.forEach(x => tower3(s, x, 0, 3));
  for (let i = 0; i < 3; i++) cvs.push(wire3(s, [xs[i], 2.7, 0], [xs[i + 1], 2.7, 0], '#c8d0e0', .45, .02)); cvs.push(wire3(s, [3.5, 2.7, 0], [4.3, 1.4, 0], '#c8d0e0', .2, .02));
  const F = flow3(s, cvs, 2, '#ffd060', .06);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); F.set(t, .35, 1); camMove(S.cam, [-.5, 8.5, 19], [.5, 8, 18], [0, 1.2, 0], [.5, 1.2, 0], ease(t / dur));
    let o = ''; { const [x, y] = proj(S.cam, 6.5, 2.4, 0); o += tag(x, y - 20, 'データセンター', CY, fade(t, .5), 32); } { const [x, y] = proj(S.cam, -3.5, 3.4, 0); o += tag(x, y - 20, '送電網', '#fff', fade(t, .9), 32); }
    return ovSvg(o + R([ref(5), { at: 1.4, f: (lt) => `<g transform="translate(1440,190) scale(${pop(lt / .4)})">` + card(-300, -80, 600, 160, { fill: '#141219', stroke: Y, sw: 5 }) + txt(0, 34, '1500万kW', { size: 84, color: Y, serif: true }) + '</g>', sfx: 'pop' },
      { at: 3.4, f: () => cap(860, '送電網につなぐ「枠」を確保', Y, 46) }], t)); } }; } };

// --- 31 2D：東京都 770億kWh と DC 790億kWh を同じ高さの棒で ---
const skyline = (x, y, s = 1) => { let g = `<g transform="translate(${x},${y}) scale(${s})">`; [[-90, 90], [-60, 140], [-25, 110], [10, 170], [45, 120], [80, 95]].forEach(([dx, h], i) => { g += `<rect x="${dx - 16}" y="${-h}" width="32" height="${h}" fill="#6a7a9a"/>`; for (let r = 0; r < h / 24 - 1; r++) g += `<rect x="${dx - 8}" y="${-h + 10 + r * 24}" width="6" height="8" fill="#ffd27a"/><rect x="${dx + 2}" y="${-h + 10 + r * 24}" width="6" height="8" fill="#ffd27a"/>`; }); return g + '</g>'; };
SC[31] = K((t) => { const k1 = easeOut(clamp((t - .4) / 1.4)), k2 = easeOut(clamp((t - 3) / 1.4)); const y1 = 760, H = 460;
  let g = `<rect x="460" y="${y1 - H * k1}" width="300" height="${H * k1}" rx="8" fill="#e8c87a"/><rect x="1160" y="${y1 - H * 1.026 * k2}" width="300" height="${H * 1.026 * k2}" rx="8" fill="${CY}"/>`;
  g += skyline(610, y1 + 130, .75) + dc2(1310, y1 + 100, .45);
  if (k1 > .9) g += txt(610, y1 - H + 70, '東京都', { size: 44, color: '#2a2018', shadow: false }) + txt(610, y1 - H + 130, '約770億kWh', { size: 40, color: '#2a2018', shadow: false });
  if (k2 > .9) g += txt(1310, y1 - H * 1.026 + 70, 'データセンター', { size: 40, color: '#0a1a24', shadow: false }) + txt(1310, y1 - H * 1.026 + 130, '約790億kWh', { size: 40, color: '#0a1a24', shadow: false });
  if (t > 5) g += `<g opacity="${fade(t, 5)}">` + `<path d="M440,${y1 - H} H1480" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/>` + '</g>';
  return R([ref(5)], t) + head('1年に使う電気', { y: 150, size: 46 }) + g + (t > 5.4 ? `<g opacity="${fade(t, 5.4)}">` + capAt(960, 225, 'データセンターだけで、東京都1つ分', Y, 44) + '</g>' : ''); }, CHI(31));

// --- 41 2D：工場（人がたくさん）とデータセンター（2人）の比較 ---
SC[41] = K((t) => { let g = head('同じくらい大きな建物で、働く人は？', { y: 150, size: 46 });
  g += plant2(520, 520, 1.1, 0) + txt(520, 650, '工場', { size: 42 }); g += dc2(1400, 520, .85) + txt(1400, 650, 'データセンター', { size: 42, color: CY });
  const n = Math.floor(clamp((t - .6) / 1.6) * 30); for (let i = 0; i < n; i++) g += pIcon(330 + (i % 10) * 42, 770 + Math.floor(i / 10) * 50, .55, '#e8c87a');
  if (t > 2.4) { g += pIcon(1360, 790, .55, CY) + pIcon(1420, 790, .55, CY); g += `<g opacity="${fade(t, 2.4)}">` + txt(1660, 800, '数人', { size: 40, color: CY }) + '</g>'; }
  if (t > 3.6) g += `<g opacity="${fade(t, 3.6)}">` + `<path d="M1400,300 l-30,70 h40 l-30,70" stroke="${Y}" stroke-width="10" fill="none" stroke-linejoin="round"/>` + txt(1520, 350, '電気は大食い', { size: 38, color: Y, anchor: 'start' }) + '</g>';
  return g; }, CHI(41));

// --- 57 2D：レストランの座席表。DCが席の大半を予約していく ---
SC[57] = K((t) => { let g = head('レストランの座席表', { y: 150, size: 46 }) + `<rect x="360" y="220" width="1200" height="600" rx="16" fill="#3a2a22" stroke="#6a4a34" stroke-width="6"/>`;
  const order = [...Array(24).keys()].sort((a, b) => rr(a * 7) - rr(b * 7));
  for (let i = 0; i < 24; i++) { const cx = 470 + (i % 6) * 196, cy = 300 + Math.floor(i / 6) * 140, rank = order.indexOf(i), on = rank < 16 && t > 1.6 + rank * .18;
    g += `<circle cx="${cx}" cy="${cy}" r="44" fill="${on ? '#1e3a4a' : '#f4efe2'}" stroke="${on ? CY : '#b08a4a'}" stroke-width="5"/>`;
    g += on ? txt(cx, cy + 12, 'DC', { size: 34, color: CY, shadow: false }) : txt(cx, cy + 10, '空', { size: 28, color: '#8a7a5a', shadow: false }); }
  if (t > .4) g += `<g opacity="${fade(t, .4)}">` + dc2(1740, 520, .38) + txt(1740, 640, 'データセンター', { size: 30, color: CY }) + '</g>';
  if (t > 4.8) g += `<g opacity="${fade(t, 4.8)}">` + capAt(960, 900, '24時間・毎日、大口で予約', Y, 42) + '</g>';
  return g; }, CHI(57));

// --- 68 2D：オークション。発電所の「予約代」に札が上がる ---
const paddle = (x, y, n, up, col) => `<g transform="translate(${x},${y - (up ? 40 : 0)})"><rect x="-4" y="-10" width="8" height="70" fill="#6a4a34"/><circle cx="0" cy="-40" r="34" fill="#f4efe2" stroke="${col}" stroke-width="5"/>` + txt(0, -28, String(n), { size: 32, color: '#2a2622', shadow: false }) + '</g>';
SC[68] = K((t) => { let g = `<rect x="660" y="230" width="600" height="250" rx="14" fill="#141219" stroke="${Y}" stroke-width="5"/>` + txt(960, 300, '入札中', { size: 38, color: DIM }) + txt(960, 380, '発電所の「予約代」', { size: 56, color: Y, serif: true }) + txt(960, 445, '1000kWを1日取っておく値段', { size: 30, color: DIM });
  g += plant2(360, 420, .9, .3, t) + txt(360, 520, '発電所', { size: 36 });
  const cols = ['#e88a6a', '#8ac8e8', '#c8e88a', '#e8c86a', '#b48cff'];
  for (let i = 0; i < 5; i++) { const x = 560 + i * 200, up = Math.sin(t * 2.3 + i * 1.9) > .35 && t > .8; g += pIcon(x, 840, 1.4, cols[i]) + paddle(x + 46, 700, 11 + i, up, cols[i]); }
  g += `<rect x="1480" y="470" width="260" height="40" rx="6" fill="#6a4a34"/><rect x="1520" y="510" width="180" height="330" fill="#4a3424"/>` + `<g transform="translate(1640,${t > 4 && t < 4.4 ? 430 : 360}) rotate(${t > 4 && t < 4.4 ? 0 : -25})"><rect x="-90" y="-26" width="180" height="52" rx="10" fill="#8a5a34"/><rect x="60" y="-10" width="130" height="20" fill="#6a4a34"/></g>`;
  return R([{ at: .3, f: () => cap(150, '予約代を、オークションで決める', Y, 46) }, { at: 4, f: () => '', sfx: 'stamp' }, { at: 0, f: () => tag(1640, 860, 'アメリカ東部の電力市場', '#fff', 1, 30) }], t) + g; }, CHI(68));

// --- 92 2D：同じ財布（託送料金）から、電線の建て替えとDCの変電所へ ---
const wallet = (x, y, s = 1, lab = '') => `<g transform="translate(${x},${y}) scale(${s})" filter="url(#sh)"><rect x="-200" y="-120" width="400" height="240" rx="28" fill="#7a4a2a"/><rect x="-200" y="-120" width="400" height="90" rx="28" fill="#8a5a34"/><rect x="120" y="-40" width="100" height="70" rx="16" fill="#6a3a20"/><circle cx="170" cy="-5" r="12" fill="#e8c04a"/>` + txt(-20, 70, lab, { size: 40, color: '#f4efe2', shadow: false, serif: true }) + '</g>';
SC[92] = K((t) => { let g = wallet(960, 330, 1.15, '託送料金') + txt(960, 175, '電線の使用料（同じ財布）', { size: 36, color: DIM });
  g += R([{ at: .8, f: (lt) => arrow(860, 480, 560, 640, '#d8d2c4', easeOut(lt / .6), 8) + tower2(480, 860, .9) + txt(480, 900, '古い電線の建て替え', { size: 36 }) },
    { at: 2.4, f: (lt) => arrow(1060, 480, 1360, 640, CY, easeOut(lt / .6), 8) + `<g transform="translate(1440,800)"><rect x="-120" y="-50" width="240" height="100" rx="8" fill="#5a5e68"/>` + [0, 1, 2].map(j => `<rect x="${-90 + j * 70}" y="-90" width="40" height="60" fill="#9aa0ac"/>`).join('') + '</g>' + txt(1440, 900, 'DCのための変電所', { size: 36, color: CY }), sfx: 'tick' }], t);
  for (let i = 0; i < 6; i++) { const q = ((t * .5 + i / 6) % 1); if (t < 1.2) break; const side = i % 2; g += `<circle cx="${lerp(960, side ? 1400 : 520, q)}" cy="${lerp(450, 740, q) - Math.sin(q * Math.PI) * 60}" r="16" fill="#e8c04a" stroke="#8a6a1a" stroke-width="3"/>`; }
  return g; }, CHI(92));

// --- 93 2D：明細を虫めがねで拡大。「データセンター分」の行はない ---
SC[93] = K((t) => { const mx = lerp(620, 700, ease(clamp(t / 3))), my = lerp(380, 440, ease(clamp(t / 3)));
  let g = bill2(700, 500, 1.05, [['電気そのもの', '基本・電力量', '#2a2622'], ['電線の使用料', '（託送料金）', '#2a6ab0'], ['燃料費の調整', '±', '#a05a10'], ['再エネ賦課金', '4.18円/kWh', '#2a8a3a']], {});
  g += `<g transform="translate(${mx},${my})"><circle r="150" fill="#fbf8ee" stroke="#2a2622" stroke-width="18"/><circle r="150" fill="none" stroke="#c8a060" stroke-width="6"/><rect x="100" y="100" width="40" height="190" rx="14" fill="#5a3a26" transform="rotate(-45 100 100)"/>` + txt(0, -30, 'データセンター分', { size: 30, color: '#a0302a', shadow: false }) + txt(0, 20, '…ない', { size: 46, color: '#a0302a', shadow: false, serif: true }) + '</g>';
  return g + R([{ at: 1.4, f: () => tag(1480, 300, '予約代も電線代も', '#fff', 1, 38) + tag(1480, 400, '名前のない行にまぎれる', Y, 1, 38) }, { at: 3.6, f: () => cap(860, 'だから、気づきにくい', Y, 50) }], t); }, CHI(93));

// --- 106 2D：容疑者カード3枚（主犯）と、隅のAI（まだ容疑者） ---
const susCard = (x, y, k, lab, icon, col) => `<g opacity="${k}" transform="translate(${x},${y + (1 - k) * 40})">` + card(-180, -230, 360, 460, { fill: '#f4efe2', stroke: col, sw: 6 }) + `<rect x="-180" y="-230" width="360" height="70" rx="8" fill="${col}"/>` + txt(0, -182, '主犯', { size: 38, color: '#fff', shadow: false, serif: true }) + icon + txt(0, 190, lab, { size: 42, color: '#2a2622', shadow: false, serif: true }) + '</g>';
SC[106] = K((t) => { let g = '';
  g += susCard(420, 480, fade(t, .3), '燃料', ship(0, 20, 2.6, '#8a8494'), RED);
  g += susCard(860, 480, fade(t, 1.3), '補助金の終了', `<g transform="translate(0,20)"><circle r="80" fill="#e8f8e0" stroke="#1a6a2a" stroke-width="6"/>` + txt(0, 14, '−4.5円', { size: 40, color: '#1a6a2a', shadow: false }) + xMark(0, 0, .9, 70) + '</g>', RED);
  g += susCard(1300, 480, fade(t, 2.3), '再エネ賦課金', `<g transform="translate(0,30)">` + [0, 1, 2].map(j => `<rect x="${-110 + j * 75}" y="-30" width="66" height="44" fill="#1a2a5a" stroke="#8a90a0" stroke-width="3" transform="skewX(-15)"/>`).join('') + '</g>', RED);
  if (t > 3.6) g += `<g opacity="${fade(t, 3.6)}">` + robot(1720, 860, .8) + tag(1700, 560, 'AI：まだ容疑者', CY, 1, 32) + '</g>';
  if (t > 5.4) g += `<g opacity="${fade(t, 5.4)}">` + capAt(860, 140, '今の値上げの主犯は、この3人', Y, 46) + '</g>';
  return g; }, CHI(106));

// --- 109 2D：遠くの道から、AIの請求書がゆっくり近づく。手前に郵便受け ---
SC[109] = K((t, dur) => { const q = ease(clamp(t / dur)); let g = `<rect x="0" y="0" width="1920" height="520" fill="#1e2a40"/><rect x="0" y="520" width="1920" height="424" fill="#2e3a2e"/><path d="M900,520 L1020,520 L1500,944 L420,944 Z" fill="#4a4c54"/><path d="M958,530 L962,530 L966,600 L954,600 Z M948,640 L972,640 L984,760 L936,760 Z" fill="#e8e0c8"/>`;
  for (let i = 0; i < 6; i++) g += house2(150 + i * 50 + (i > 2 ? 1150 : 0), 520, .35 + i % 3 * .05, ['#a8503a', '#5a6a8a', '#7a6a4a'][i % 3], 1);
  const ey = lerp(560, 700, q), es = lerp(.25, .75, q); g += `<g transform="translate(960,${ey}) scale(${es})">` + envl(0, 0, 1, 0, 'AIの請求書') + `<path d="M-30,75 l-10,${40 + Math.sin(t * 8) * 10} M30,75 l10,${40 - Math.sin(t * 8) * 10}" stroke="#2a2420" stroke-width="10"/>` + '</g>';
  g += `<g transform="translate(1500,860)"><rect x="-10" y="-40" width="20" height="120" fill="#4a4a4a"/><rect x="-90" y="-140" width="180" height="110" rx="10" fill="#c03a2a"/><rect x="-60" y="-100" width="120" height="14" fill="#7a2018"/>` + txt(0, -150, '我が家', { size: 30 }) + '</g>';
  return g + R([{ at: 1, f: () => cap(150, 'AIの請求書は、まだ届いていない', Y, 46) }], t); }, CHI(109));

// --- 116 3D：明るいジオラマ。データセンター→お湯のパイプ→街の建物 ---
SC[116] = { build() { const S = bright({ bg: '#1a2230', hemi: 1.25, floor: '#3a4a3a', sun: 2 }); const s = S.s; const D = dc3(s, -5, 0, 4.4, 1.8, 3.2, { slit: 1 });
  const bs = []; for (let i = 0; i < 3; i++) { const bl = new THREE.Group(); s.add(bl); box(bl, 1.6, 1.4 + i * .5, 1.6, mat(['#c8b8a0', '#a8b0c0', '#c0a890'][i], { r: .8 }), 0, (1.4 + i * .5) / 2, 0); const wm = winMat(); for (let r = 0; r < 2 + i; r++) for (const sx of [-.4, .4]) box(bl, .3, .22, .01, wm, sx, .4 + r * .55, .806).castShadow = false; bl.position.set(2 + i * 2.2, 0, i % 2 ? -1 : .6); bs.push(bl); }
  const pts = [new THREE.Vector3(-2.8, .35, 0), new THREE.Vector3(0, .35, .4), new THREE.Vector3(2, .35, .4), new THREE.Vector3(4.2, .35, -.3), new THREE.Vector3(6.4, .35, .2)]; const cv = new THREE.CatmullRomCurve3(pts);
  s.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 60, .14, 10), mat('#c87a40', { m: .4, r: .4 }))); const F = flow3(s, [cv], 10, '#ff9a50', .1);
  return { render() { S.render(); }, update(t, dur) { D.userData.spin(t); F.set(t, .22, 1); camMove(S.cam, [0, 8.5, 16], [.5, 8, 15], [.5, .8, 0], [.5, .8, 0], ease(t / dur));
    let o = ''; { const [x, y] = proj(S.cam, -5, 2.4, 0); o += tag(x, y - 20, 'データセンター', CY, fade(t, .4), 32); } { const [x, y] = proj(S.cam, 1, .9, .4); o += tag(x, y + 70, '約80度のお湯', ORG, fade(t, 1), 34); } { const [x, y] = proj(S.cam, 4.2, 2.6, -1); o += tag(x, y - 30, '街の暖房に', Y, fade(t, 1.8), 32); }
    return ovSvg(o + R([ref(5), { at: 2.6, f: () => cap(860, '東京電力　2026年7月に実験開始', Y, 44) }], t)); } }; } };
// ===== 実写の場面：緑に塗って、カード・出典だけ上に置く =====
const C2 = (s0, t0 = .5, src = '', size = 46) => (t) => (t > t0 ? capO(170, s0, Y, size) : '') + (src ? srcBox(src) : '');
const GV = [
  [14, (t) => C2('計算用のコンピューターが、何万台も', .6, '', 44)(t) + (t > 3.6 ? `<g opacity="${fade(t, 3.6)}">` + tag(1640, 820, '24時間 止まらない', Y, 1, 40) + '</g>' : '')],
  [28, (t) => C2('外から見ると、窓のない大きな倉庫', .5, '', 44)(t)],
  [73, (t) => C2('アメリカでは、電気代が選挙の争点に', .5, '', 44)(t)],
  [89, (t) => C2('2026年11月　託送料金（電線の使用料）の見直し', .5, SRC[11], 42)(t)],
  [97, (t) => C2('ホルムズ海峡経由は、日本の輸入の約6%', .4, SRC[12], 42)(t) + (t > 4.4 ? `<g opacity="${fade(t, 4.4)}">` + capO(820, '世界中の買い手が、ほかの産地に殺到', Y, 44) + '</g>' : '')],
  [122, (t) => C2('AIへの質問を我慢しても、電気代はほぼ下がらない', 3.6, '', 42)(t) + tag(220, 830, '使う側', Y, 1, 40)]];
for (const [i, ov] of GV) { const old = SC[i];
  SC[i] = { kind: 'kami', build() { const b = old.build(); return { render() {}, update(t, dur) { return b.update(t, dur) + `<div style="position:absolute;left:0;top:0;width:1920px;height:944px;background:#00ff00"></div>` + ovSvg(ov(t)); } }; } }; }
export const SCENES = SC;
