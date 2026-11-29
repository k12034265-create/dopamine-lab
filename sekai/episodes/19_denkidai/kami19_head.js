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
