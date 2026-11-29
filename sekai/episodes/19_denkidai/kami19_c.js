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
