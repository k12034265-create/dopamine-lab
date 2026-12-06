import json
D=json.load(open('durs.json'))
H=r'''<html><head><meta charset="utf-8"><style>
body{margin:0;width:1080px;height:1920px;background:#141826;font-family:'Noto Sans CJK JP';font-weight:900;color:#fff;overflow:hidden}
svg{position:absolute;left:0;top:0}
</style></head><body><svg id="s" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>
<script>
const D=__D__,G=0.35;const S=[0.1];for(let k=1;k<D.length;k++)S.push(S[k-1]+D[k-1]+G);
const N=D.length-1;const END=S[N]+D[N]+0.6, LOOP=0.45, TOTAL=END+LOOP;
const cl=(x)=>Math.max(0,Math.min(1,x)), eo=(x)=>1-Math.pow(1-cl(x),3), pop=(x)=>{x=cl(x);return x<.7?eo(x/.7)*1.12:1.12-.12*eo((x-.7)/.3);};
const T=(x,y,s,size,col='#fff',o={})=>`<text x="${x}" y="${y}" font-size="${size}" fill="${col}" text-anchor="${o.a||'middle'}" font-family="Noto Sans CJK JP" font-weight="900" stroke="#000" stroke-width="${o.sw??size*.12}" paint-order="stroke" opacity="${o.op??1}">${s}</text>`;
const Y='#ffd25a',BL='#4f8fdc',PK='#ec7aa4',RED='#ff5a4e',CR='#f6efe2',GR='#5fbf8f',GY='#8b919b';
const P=(x,y,h,c,op=1)=>{const s=h/100;return `<g transform="translate(${x-30*s},${y-h}) scale(${s})" opacity="${op}"><circle cx="30" cy="15" r="12" fill="${c}"/><path d="M16 32 Q30 28 44 32 Q49 34 49 42 L49 66 L42 66 L42 98 L33 98 L33 70 L27 70 L27 98 L18 98 L18 66 L11 66 L11 42 Q11 34 16 32 Z" fill="${c}"/></g>`;};
const grid=(n,t,c1,c2,y0=1000)=>{let g='';for(let k=0;k<100;k++){const r=Math.floor(k/10),cc=k%10;const on=((k*37+11)%100)<n;const ap=eo((t-r*0.04)/0.35);g+=P(135+cc*90,y0+r*76,64,on?c1:c2,ap);}return g;};
const bgc=(t)=>t<S[1]?'#1f2b45':t<S[2]?'#2b2140':t<S[3]?'#22303f':t<S[4]?'#1d3b33':'#141826';
function scene(t){let g=`<rect width="1080" height="1920" fill="${bgc(t)}"/><rect width="1080" height="1920" fill="url(#rg)"/>`;
 for(let k=0;k<22;k++){const r=Math.abs(Math.sin(k*91.7))%1,q=Math.abs(Math.sin(k*13.3))%1;g+=`<circle cx="${(r*1080+t*30*(0.4+q))%1120-20}" cy="${(q*1900+Math.sin(t+k)*20)%1920}" r="${4+q*8}" fill="none" stroke="rgba(255,190,210,.16)" stroke-width="3"/>`;}
 if(t<S[1]){const lt=t;
  g+=T(540,300,'日本の男性',84,CR);
  g+=`<g transform="translate(540,620) scale(${1+0.03*Math.sin(lt*3)})">`+T(0,0,'67.9%',270,Y,{sw:28})+'</g>';
  g+=T(540,780,'パートナー以外と、経験あり',62,'#fff');
  g+=grid(68,lt,BL,'rgba(255,255,255,.12)',1100);
 } else if(t<S[2]){const lt=t-S[1];
  g+=T(540,330,'ほぼ7割、でも…',96,'#fff');
  g+=`<g transform="translate(540,780) rotate(-4) scale(${pop((lt-0.7)/.4)})"><rect x="-420" y="-110" width="840" height="170" rx="26" fill="${RED}"/>`+T(0,35,'浮気率ではない',112,'#fff',{sw:0})+'</g>';
  g+=T(540,1000,'質問に「からくり」あり',76,Y);
  g+=`<g opacity="${eo((lt-1.6)/.4)}">`+T(540,1200,'数字を決めたのは、質問の文',64,'#fff')+'</g>';
 } else if(t<S[3]){const lt=t-S[2];
  g+=T(540,260,'この質問の答えに入っていた',66,CR);
  const items=[['浮気',RED],['不倫','#f2b84b'],['性風俗の利用','#9a7ad0']];
  items.forEach((it,k)=>{const at=0.35+k*0.85;const a=eo((lt-at)/0.5);const y=420+k*190+(1-a)*-160;g+=`<g opacity="${a}"><rect x="170" y="${y}" width="740" height="150" rx="26" fill="${it[1]}"/>`+T(540,y+104,it[0],88,'#fff',{sw:0})+'</g>';});
  g+=`<g opacity="${eo((lt-2.8)/0.4)}"><rect x="130" y="1060" width="820" height="260" rx="30" fill="rgba(10,10,14,.85)"/>`+T(540,1215,'ぜんぶ同じ箱',130,Y)+'</g>';
 } else if(t<S[4]){const lt=t-S[3];
  g+=T(540,300,'結婚中に浮気した人',84,'#fff');
  g+=`<g transform="translate(540,640) scale(${pop((lt-0.5)/.4)})">`+T(0,0,'10人に1〜2人',130,GR,{sw:16})+'</g>';
  g+=T(540,780,'（米国の調査・結婚中の浮気）',50,CR);
  g+=grid(13,lt,Y,GY,1150);
 } else {const lt=t-S[4];
  g+=grid(13,5,Y,GY,1150).replace(/opacity="1"/g,'opacity="0.35"');
  g+=`<rect x="80" y="620" width="920" height="460" rx="30" fill="rgba(10,10,14,.84)"/>`;
  g+=`<g transform="translate(540,880) scale(${pop((lt)/.4)})">`+T(0,0,'続きは本編で',160,Y)+'</g>';
  g+=`<g transform="translate(540,1010) scale(${pop((lt-0.3)/.4)})">`+T(0,0,'4つのネタバレで浮気を数字に',52,'#fff')+'</g>';
 }
 return g;}
window.FRAME=(t)=>{const s=document.getElementById('s');const defs='<defs><radialGradient id="rg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="rgba(255,255,255,.06)"/><stop offset="1" stop-color="rgba(0,0,0,.45)"/></radialGradient></defs>';let html=defs+scene(Math.min(t,END-.001));
  if(t>END){const a=cl((t-END)/LOOP);html+=`<g opacity="${a.toFixed(3)}">${scene(0.001)}</g>`;}
  s.innerHTML=html;};
window.TOTAL=TOTAL;window.STARTS=S;
</script></body></html>'''
open('s26.html','w').write(H.replace('__D__',json.dumps(D)))
