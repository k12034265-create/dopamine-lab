// 21話 全編用の2D部品（図・札・実写の枠）。光らせない、文字は太いゴシック＋黒フチ。
import React from 'react';
import {AbsoluteFill,OffthreadVideo,Img,staticFile,interpolate,Easing} from 'remotion';
export const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
export const cl=(x:number,a:number,b:number,y0=0,y1=1)=>interpolate(x,[a,b],[y0,y1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
export const pop=(f:number,at=0)=>interpolate(f,[at,at+7,at+12],[0,1.1,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const RED='#e8505b',BLU='#6fa8dc',YEL='#ffcf4a',GRN='#5fd08a',INK='#22283a',PAPER='#fffdf6';
const stroke=(w=8):any=>({WebkitTextStroke:`${w}px #11131a`,paintOrder:'stroke fill'});

export const Bg:React.FC<{c?:string}>=({c='#232a3a'})=><AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 42%, ${c} 0%, #0a0b10 78%)`}}/>;
export const PaperBg:React.FC=()=><AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 40%, #fbf6ec 0%, #e7dcc8 85%)'}}/>;

export const T:React.FC<any>=({x=960,y=200,s=1,size=80,c='#fff',children,w=1700,sw=9})=><div style={{position:'absolute',left:x-w/2,top:y-size*0.65,width:w,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:size,color:c,lineHeight:1.25,transform:`scale(${s})`,...stroke(sw)}}>{children}</div>;

// 札（白い紙に黒文字）
export const Tag:React.FC<any>=({x=960,y=500,s=1,text='',size=54,bg=PAPER,fg=INK,rot=0,w})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,background:bg,color:fg,fontFamily:SANS,fontWeight:900,fontSize:size,padding:'14px 34px',borderRadius:14,boxShadow:'0 10px 26px rgba(0,0,0,.35)',whiteSpace:'nowrap',width:w,textAlign:'center'}}>{text}</div>;

// ×・○の印
export const XM:React.FC<any>=({x,y,s=1,size=180})=>s<=0?null:<svg style={{position:'absolute',left:x-size/2,top:y-size/2,transform:`scale(${s})`}} width={size} height={size} viewBox="0 0 100 100"><path d="M18 18 L82 82 M82 18 L18 82" stroke={RED} strokeWidth="14" strokeLinecap="round"/></svg>;
export const OM:React.FC<any>=({x,y,s=1,size=180})=>s<=0?null:<svg style={{position:'absolute',left:x-size/2,top:y-size/2,transform:`scale(${s})`}} width={size} height={size} viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" stroke={RED} strokeWidth="12" fill="none"/></svg>;

// 注意カード（黄色の枠）
export const Note:React.FC<any>=({f,text,sub='',y=430})=>{const a=cl(f,0,12);return <div style={{position:'absolute',left:460,top:y,width:1000,opacity:a,transform:`translateY(${(1-a)*20}px)`,background:PAPER,border:'10px solid #f2c24b',borderRadius:18,padding:'34px 40px',textAlign:'center',fontFamily:SANS,color:INK,boxShadow:'0 14px 40px rgba(0,0,0,.4)'}}>
  <div style={{fontSize:36,fontWeight:900,color:'#c98a00',letterSpacing:6}}>注意</div><div style={{fontSize:58,fontWeight:900,marginTop:6,lineHeight:1.35}}>{text}</div>{sub&&<div style={{fontSize:30,fontWeight:700,color:'#5a6378',marginTop:12}}>{sub}</div>}</div>;};

// 出典（左上、章札の下）
export const Src2:React.FC<{t:string}>=({t})=><div style={{position:'absolute',right:36,bottom:150,maxWidth:1100,textAlign:'right',fontFamily:SANS,fontWeight:500,fontSize:22,color:'rgba(255,255,255,.88)',background:'rgba(10,10,14,.55)',padding:'4px 12px',borderRadius:6}}>出典：{t}</div>;

// 横棒グラフ
export const HBars:React.FC<any>=({f,items,max,title,unit='',x=360,y=300,w=1150,gap=150})=><>
  {title&&<T y={y-110} size={56}>{title}</T>}
  {items.map((it:any,k:number)=>{const g=cl(f,8+k*10,40+k*10);return <div key={k} style={{position:'absolute',left:x,top:y+k*gap,fontFamily:SANS}}>
    <div style={{fontWeight:900,fontSize:42,color:'#fff',marginBottom:10,...stroke(6)}}>{it.l}</div>
    <div style={{display:'flex',alignItems:'center',gap:20}}><div style={{width:w*it.v/max*g,height:70,borderRadius:10,background:it.c??RED}}/><div style={{fontWeight:900,fontSize:54,color:it.c??RED,opacity:g,...stroke(7)}}>{it.t??`${it.v}${unit}`}</div></div></div>;})}</>;

// 縦棒グラフ（2〜3本の比較）
export const VBars:React.FC<any>=({f,items,max,title,base=820,h=480,x0=560,gap=420,bw=220})=><>
  {title&&<T y={170} size={58}>{title}</T>}
  <div style={{position:'absolute',left:x0-150,top:base,width:gap*(items.length-1)+bw+300,height:6,background:'#cfd5e2'}}/>
  {items.map((it:any,k:number)=>{const g=cl(f,8+k*12,40+k*12);const hh=h*it.v/max*g;return <React.Fragment key={k}>
    <div style={{position:'absolute',left:x0+k*gap,top:base-hh,width:bw,height:hh,background:it.c??BLU,borderRadius:'10px 10px 0 0'}}/>
    <div style={{position:'absolute',left:x0+k*gap-60,width:bw+120,top:base-hh-92,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:60,color:'#fff',opacity:g,...stroke(8)}}>{it.t}</div>
    <div style={{position:'absolute',left:x0+k*gap-80,width:bw+160,top:base+16,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:36,color:'#fff',...stroke(6)}}>{it.l}</div></React.Fragment>;})}</>;

// 折れ線（0〜1の点列、prog=描けた割合）
export const Line:React.FC<any>=({series,prog=1,xl=[],title,ylabel='',x=300,y=230,w=1320,h=560})=><>
  {title&&<T y={150} size={54}>{title}</T>}
  <svg style={{position:'absolute',left:x,top:y}} width={w} height={h+70}>
    <rect x={0} y={0} width={w} height={h} fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.25)"/>
    {xl.map((l:string,k:number)=><text key={k} x={k===0?50:k===xl.length-1?w-50:k/(xl.length-1)*w} y={h+48} fill="#dde3ee" fontSize="32" fontWeight="700" fontFamily={SANS} textAnchor="middle">{l}</text>)}
    {series.map((s:any,k:number)=>{const n=s.pts.length;const m=Math.max(2,Math.ceil(n*(s.prog??prog)));const P=s.pts.slice(0,m).map((v:number,i:number)=>`${i/(n-1)*w},${h-v*h}`).join(' ');const last=s.pts[m-1];
      return <g key={k}><polyline points={P} fill="none" stroke={s.c} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={s.dash?'4 22':undefined}/>
        {s.label&&<text x={(m-1)/(n-1)*w+18} y={h-last*h+12} fill={s.c} fontSize="40" fontWeight="900" fontFamily={SANS} stroke="#11131a" strokeWidth="7" paintOrder="stroke">{s.label}</text>}</g>;})}
  </svg>{ylabel&&<div style={{position:'absolute',left:x-10,top:y-50,fontFamily:SANS,fontWeight:700,fontSize:28,color:'#cfd5e2'}}>{ylabel}</div>}</>;

// ドーパミン細胞の反応（波形）。peaks=[{x:0〜1, a:高さ(-1〜1)}]、marks=[{x,label}]
export const Wave:React.FC<any>=({f,peaks,marks=[],x=260,y=300,w=1400,h=420})=>{const N=280;const g=cl(f,4,50);const pts:string[]=[];
  for(let i=0;i<=N*g;i++){const u=i/N;let v=Math.sin(i*1.7)*0.025+Math.sin(i*0.63)*0.02;for(const p of peaks)v+=p.a*Math.exp(-Math.pow((u-p.x)/0.018,2));pts.push(`${u*w},${h/2-v*h*0.42}`);}
  return <svg style={{position:'absolute',left:x,top:y}} width={w} height={h+120}>
    <line x1={0} y1={h/2} x2={w} y2={h/2} stroke="rgba(255,255,255,.18)" strokeWidth="3"/>
    {marks.map((m:any,k:number)=><g key={k} opacity={cl(f,6+k*8,18+k*8)}><line x1={m.x*w} y1={20} x2={m.x*w} y2={h} stroke={m.c??'#ffd166'} strokeWidth="4" strokeDasharray="10 10"/><text x={m.x*w} y={h+62} fill={m.c??'#ffd166'} fontSize="40" fontWeight="900" fontFamily={SANS} textAnchor="middle" stroke="#11131a" strokeWidth="7" paintOrder="stroke">{m.label}</text></g>)}
    <polyline points={pts.join(' ')} fill="none" stroke="#7fd1ff" strokeWidth="7" strokeLinejoin="round"/>
    <text x={0} y={-6} fill="#cfd5e2" fontSize="28" fontWeight="700" fontFamily={SANS} transform="translate(0,40)">ドーパミン細胞の反応</text>
  </svg>;};

// 人のピクト（100人）
const Person:React.FC<{c:string;s?:number}>=({c,s=1})=><svg width={56*s} height={84*s} viewBox="0 0 56 84"><circle cx="28" cy="14" r="12" fill={c}/><path d="M10 34 Q28 24 46 34 L44 62 L36 62 L36 84 L20 84 L20 62 L12 62 Z" fill={c}/></svg>;
export const Picto:React.FC<any>=({f,k=50,c=RED,base='#5a6274',label='',sub='',per=10})=>{const shown=Math.round(k*cl(f,10,60));return <>
  <div style={{position:'absolute',left:410,top:200,width:1100,display:'flex',flexWrap:'wrap',gap:'10px 54px'}}>{Array.from({length:100},(_,i)=><Person key={i} c={i<shown?c:base} s={0.8}/>)}</div>
  {label&&<T y={150} size={60} c={c}>{label}</T>}{sub&&<T y={880} size={40}>{sub}</T>}</>;};

// 実写の枠（全面、ゆっくり寄る）
export const Vid:React.FC<any>=({name,f,d=150,from=0})=>{const z=1+0.06*cl(f,0,d);return <AbsoluteFill style={{overflow:'hidden',background:'#000'}}><OffthreadVideo src={staticFile(`vid/${name}.mp4`)} startFrom={from} muted style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${z})`}}/><AbsoluteFill style={{background:'linear-gradient(to bottom, rgba(0,0,0,.25) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 70%, rgba(0,0,0,.45) 100%)'}}/></AbsoluteFill>;};
export const Photo:React.FC<any>=({name,f,d=150,x0=0,x1=-40,z0=1,z1=1.08})=>{const u=cl(f,0,d);return <AbsoluteFill style={{overflow:'hidden',background:'#000'}}><Img src={staticFile(`img/${name}.jpg`)} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${z0+(z1-z0)*u}) translateX(${x0+(x1-x0)*u}px)`}}/><AbsoluteFill style={{background:'linear-gradient(to bottom, rgba(0,0,0,.25) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 70%, rgba(0,0,0,.45) 100%)'}}/></AbsoluteFill>;};

// 帯（もしもの話／現実に戻ります）
export const Band:React.FC<any>=({f,text,c='#2b2b30',fg='#ffd166'})=>{const a=cl(f,0,14);return <div style={{position:'absolute',left:0,right:0,top:430,height:180,background:c,transform:`scaleX(${a})`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:76,color:fg,letterSpacing:4}}>{text}</div>;};

// 判子
export const Stamp:React.FC<any>=({f,x,y,text,c=RED,size=78,rot=-8})=>{if(f<0)return null;const s=interpolate(f,[0,6,10],[1.8,0.95,1],{extrapolateRight:'clamp'});return <div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,border:`10px solid ${c}`,color:c,fontFamily:SANS,fontWeight:900,fontSize:size,padding:'8px 30px',borderRadius:14,background:'rgba(255,255,255,.9)',whiteSpace:'nowrap'}}>{text}</div>;};

// カレンダー（14日）
export const Cal14:React.FC<any>=({f,marks={},title='',x=360,y=300})=><>
  {title&&<T y={y-90} size={54}>{title}</T>}
  <div style={{position:'absolute',left:x,top:y,display:'grid',gridTemplateColumns:'repeat(7,160px)',gap:12}}>{Array.from({length:14},(_,i)=>{const m=marks[i+1];const a=cl(f,4+i*3,12+i*3);return <div key={i} style={{height:150,background:PAPER,borderRadius:10,opacity:a,position:'relative',fontFamily:SANS,color:INK,boxShadow:'0 6px 16px rgba(0,0,0,.3)'}}>
    <div style={{position:'absolute',left:12,top:6,fontWeight:900,fontSize:34}}>{i+1}</div>
    {m&&<div style={{position:'absolute',left:0,right:0,top:52,textAlign:'center',fontWeight:900,fontSize:m.size??34,color:m.c??RED}}>{m.t}</div>}</div>;})}</div></>;

// 鍵の数（左上の小さいHUD）
export const KeyHud:React.FC<{k:number}>=({k})=><div style={{position:'absolute',left:36,top:84,display:'flex',alignItems:'center',gap:10,fontFamily:SANS,fontWeight:900,fontSize:26,color:'#ffd166',background:'rgba(24,28,38,.85)',padding:'4px 14px',borderRadius:8}}>鍵 {[0,1,2].map(i=><span key={i} style={{display:'inline-block',width:20,height:20,borderRadius:10,background:i<k?'#ffcf4a':'transparent',border:'3px solid #ffcf4a'}}/>)} {k}/3</div>;

// 章の札（プロローグ／エピローグ用）
export const PartTag:React.FC<{title:string}>=({title})=><div style={{position:'absolute',left:36,top:30,fontFamily:SANS,fontWeight:900,fontSize:24,color:INK,background:PAPER,padding:'5px 14px',borderRadius:6}}>{title}</div>;
