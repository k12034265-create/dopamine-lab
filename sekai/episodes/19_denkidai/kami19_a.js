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
