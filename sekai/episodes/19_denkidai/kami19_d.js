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
