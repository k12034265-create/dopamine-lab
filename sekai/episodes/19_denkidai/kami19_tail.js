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
