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
const F=(x,y,h,c,op=1)=>{const s=h/100;return `<g transform="translate(${x-30*s},${y-h}) scale(${s})" opacity="${op}"><circle cx="30" cy="15" r="12" fill="${c}"/><path d="M22 31 L38 31 Q45 33 47 42 L56 76 L40 76 L40 98 L33 98 L33 76 L27 76 L27 98 L20 98 L20 76 L4 76 L13 42 Q15 33 22 31 Z" fill="${c}"/></g>`;};
const bgc=(t)=>t<S[1]?'#1f2b45':t<S[2]?'#3a2140':t<S[3]?'#2a2333':t<S[4]?'#1d2c3a':'#141826';
const bill=(x,y,s,rot)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-150" y="-210" width="300" height="420" rx="10" fill="#fbf8f1"/><rect x="-150" y="-210" width="300" height="16" fill="#c23a2e"/>`+T(0,-140,'御会計',44,'#1f1b24',{sw:0})+[0,1,2,3].map(k=>`<rect x="-110" y="${-100+k*36}" width="${[220,180,200,150][k]}" height="12" rx="6" fill="#d8d0c0"/>`).join('')+T(20,100,'¥10,000',52,'#1f1b24',{sw:0})+T(0,170,'2名様',30,'#7a7068',{sw:0})+'</g>';
const bar=(y,m,lt,c1,c2,l1,l2)=>{const w=820*cl(lt/0.8);return `<g><rect x="130" y="${y}" width="820" height="90" rx="45" fill="rgba(255,255,255,.12)"/><clipPath id="cp${y}"><rect x="130" y="${y}" width="${w}" height="90" rx="45"/></clipPath><g clip-path="url(#cp${y})"><rect x="130" y="${y}" width="${820*m/100}" height="90" fill="${c1}"/><rect x="${130+820*m/100}" y="${y}" width="${820*(1-m/100)}" height="90" fill="${c2}"/></g>`+T(130+820*m/200,y+64,l1,46,'#fff',{sw:0,op:cl((lt-.6)/.3)})+T(130+820*(m/100+(1-m/100)/2),y+64,l2,46,'#fff',{sw:0,op:cl((lt-.6)/.3)})+'</g>';};
function scene(t){let g=`<rect width="1080" height="1920" fill="${bgc(t)}"/><rect width="1080" height="1920" fill="url(#rg)"/>`;
 for(let k=0;k<22;k++){const r=Math.abs(Math.sin(k*91.7))%1,q=Math.abs(Math.sin(k*13.3))%1;g+=`<circle cx="${(r*1080+t*30*(0.4+q))%1120-20}" cy="${(q*1900+Math.sin(t+k)*20)%1920}" r="${4+q*8}" fill="none" stroke="rgba(255,220,160,.14)" stroke-width="3"/>`;}
 if(t<S[1]){const lt=t;
  g+=bill(540,520-20*eo(lt/.6),0.9,-4+Math.sin(lt*2)*2);
  g+=T(540,900,'初めてのデート',84,CR);
  g+=P(220,1260,230,BL,eo(lt/.4));
  g+=T(220,980,'男性',64,'#bfe0ff');
  g+=`<g transform="translate(640,1230) scale(${pop((lt-1.2)/.4)})">`+T(0,0,Math.round(68*eo((lt-1.2)/1.2))+'%',230,'#bfe0ff',{sw:26})+'</g>';
  g+=T(540,1360,'全部か多めに払いたい',62,'#fff',{op:cl((lt-2)/.4)});
 } else if(t<S[2]){const lt=t-S[1];
  g+=T(540,420,'では',80,CR);
  g+=T(540,560,'「半々がいい」女性は？',84,'#fff');
  g+=F(220,1260,230,PK,eo(lt/.4));
  const spin=lt<3.4?Math.floor(Math.abs(Math.sin(lt*23))*90+5)+'':'?';
  g+=`<g transform="translate(640,1230)">`+T(0,0,spin+'%',230,'#ffc2d8',{sw:26,op:.9})+'</g>';
  g+=T(540,1400,'予想してみて',70,Y,{op:cl((lt-1.4)/.4)});
 } else if(t<S[3]){const lt=t-S[2];
  g+=`<g transform="translate(540,470) scale(${pop(lt/.4)})">`+T(0,0,'67.8%',240,'#ffc2d8',{sw:26})+'</g>';
  g+=T(540,610,'女性「半々がいい」',70,'#fff');
  g+=bill(540,1050,0.75,0);
  const a=eo((lt-1.6)/.5);
  g+=`<g opacity="${a}">`+P(170,1290,220,BL)+F(910,1290,220,PK)+T(170,960,'68%',110,'#bfe0ff',{sw:14})+T(910,960,'68%',110,'#ffc2d8',{sw:14})+'</g>';
  g+=`<g opacity="${cl((lt-3)/.4)}">`+T(270,1420,'多めに払う →',58,'#bfe0ff',{a:'start'})+T(810,1520,'← 半々がいい',58,'#ffc2d8',{a:'end'})+'</g>';
  g+=`<g transform="translate(540,1700) scale(${pop((lt-3.6)/.4)})"><rect x="-330" y="-90" width="660" height="130" rx="24" fill="${RED}"/>`+T(0,0,'反対を向いた68%',72,'#fff',{sw:0})+'</g>';
 } else if(t<S[4]){const lt=t-S[3];
  g+=T(540,420,'「男が払うべき」と',84,'#fff');
  g+=T(540,540,'一番強く思っているのは',84,'#fff');
  g+=F(540,1150,330,'rgba(236,122,164,.5)');
  g+=`<g opacity="${eo((lt-1.8)/.3)}"><line x1="340" y1="830" x2="740" y2="1170" stroke="${RED}" stroke-width="34" stroke-linecap="round"/><line x1="740" y1="830" x2="340" y2="1170" stroke="${RED}" stroke-width="34" stroke-linecap="round"/></g>`;
  g+=`<g transform="translate(540,1400) scale(${pop((lt-2.2)/.4)})">`+T(0,0,'女性ではない',150,Y,{sw:18})+'</g>';
 } else {const lt=t-S[4];
  g+=bill(540,620,0.8,-4);
  g+=`<rect x="80" y="880" width="920" height="420" rx="30" fill="rgba(10,10,14,.84)"/>`;
  g+=`<g transform="translate(540,1110) scale(${pop((lt)/.4)})">`+T(0,0,'続きは本編で',160,Y)+'</g>';
  g+=`<g transform="translate(540,1230) scale(${pop((lt-0.3)/.4)})">`+T(0,0,'年代と年収で デート代を割る',52,'#fff')+'</g>';
 }
 return g;}
window.FRAME=(t)=>{const s=document.getElementById('s');const defs='<defs><radialGradient id="rg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="rgba(255,255,255,.06)"/><stop offset="1" stop-color="rgba(0,0,0,.45)"/></radialGradient></defs>';let html=defs+scene(Math.min(t,END-.001));
  if(t>END){const a=cl((t-END)/LOOP);html+=`<g opacity="${a.toFixed(3)}">${scene(0.001)}</g>`;}
  s.innerHTML=html;};
window.TOTAL=TOTAL;window.STARTS=S;
</script></body></html>'''
open('s27.html','w').write(H.replace('__D__',json.dumps(D)))
