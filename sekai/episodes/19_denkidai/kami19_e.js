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
