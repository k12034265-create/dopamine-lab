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
