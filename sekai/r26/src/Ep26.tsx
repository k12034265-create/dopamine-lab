// 26話「浮気率67.9%は本当か？」。比喩＝浮気の天気予報（右上HUD＝あなたの浮気予報）。冒頭は夜のテーブルで光るスマホ。
// 字幕は関心チャンネル式（灰色帯・黒字）。男＝青・女＝ピンク。効果音なし。数字の出典は episodes/26_uwaki/script.py 先頭。
import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate,Easing,OffthreadVideo,staticFile} from 'remotion';
import tl from './tl.json';

export const T:any=tl;
export const FPS=30;
export const START:number[]=T.map((_:any,i:number)=>T.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
export const TOTAL:number=T.reduce((a:number,x:any)=>a+x.frames,0);
const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
const BLUE='#4f8fdc', PINK='#ec7aa4', RED='#ff5a4e', YEL='#ffd25a', CREAM='#f6efe2', NAVY='#22305a';
const cl=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
const io=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const pop=(f:number,at:number)=>interpolate(f,[at,at+7,at+12],[0,1.06,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const subAt=(i:number,k:number)=>Math.round((T[i].subs[Math.min(k,T[i].subs.length-1)]?.[0]??0)*FPS);
const big:any={fontFamily:SANS,fontWeight:900,color:'#fff',WebkitTextStroke:'12px #15131a',paintOrder:'stroke fill',textShadow:'0 8px 0 rgba(0,0,0,.25)'};
const lab:any={fontFamily:SANS,fontWeight:900,color:'#fff',WebkitTextStroke:'7px #15131a',paintOrder:'stroke fill'};
const card:any={background:CREAM,borderRadius:18,boxShadow:'0 14px 0 rgba(0,0,0,.25)'};
const chip=(c:string,fg='#fff'):any=>({fontFamily:SANS,fontWeight:900,color:fg,background:c,padding:'6px 24px',borderRadius:12,display:'inline-block',whiteSpace:'nowrap'});
function shade(hex:string,a:number){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return `rgb(${r},${g},${b})`;}

// ---------- 背景（場面ごとに色を変え、ゆっくり動かす） ----------
const BG=['#1c2233','#2b2140','#1f2d45','#2a2333','#2f2a22','#1d2c3a','#33223a','#1a3236','#2a1f33'];
const Back:React.FC<{c:string;f:number;seed:number}>=({c,f,seed})=>{const cx=50+Math.sin((f+seed*40)/90)*8, cy=42+Math.cos((f+seed*30)/110)*6;
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at ${cx}% ${cy}%, ${shade(c,0.12)} 0%, ${shade(c,-0.55)} 85%)`}}>
    {Array.from({length:20},(_,k)=>{const r=Math.abs(Math.sin(k*91.7+seed))%1,q=Math.abs(Math.sin(k*13.3+seed*7))%1;
      const x=(r*1920+f*(0.4+q*0.6))%1980-30,y=(q*1000+Math.sin((f+k*20)/60)*20)%1000;
      return <div key={k} style={{position:'absolute',left:x,top:y,width:6+q*14,height:6+q*14,borderRadius:'50%',border:'2px solid rgba(255,190,210,.12)'}}/>;})}
  </AbsoluteFill>;};

// ---------- 共通 ----------
const Sub:React.FC<{i:number;f:number}>=({i,f})=>{const t=f/FPS;const L=T[i].subs;let s=L[0];for(const x of L)if(x[0]<=t)s=x;
  return <div style={{position:'absolute',left:0,right:0,bottom:0,height:132,background:'rgba(222,222,222,.94)',borderTop:'3px solid rgba(0,0,0,.12)',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div style={{fontFamily:SANS,fontWeight:700,fontSize:s[2].length>34?42:50,color:'#111',letterSpacing:1,textAlign:'center',lineHeight:1.25,padding:'0 60px'}}>{s[2].replace(/([？！])。$/,'$1')}</div></div>;};
const Src:React.FC<{t:string}>=({t})=><div style={{position:'absolute',left:30,bottom:146,fontFamily:SANS,fontWeight:500,fontSize:22,color:'rgba(255,255,255,.82)',background:'rgba(10,10,14,.5)',padding:'4px 12px',borderRadius:6}}>出典：{t}</div>;
const Clip:React.FC<{src:string;f:number;n:number;rate?:number;z0?:number;z1?:number;ox?:string;from?:number}>=({src,f,n,rate=1,z0=1.0,z1=1.08,ox='50% 50%',from=0})=>
  <AbsoluteFill style={{overflow:'hidden'}}><OffthreadVideo src={staticFile('ft/'+src)} muted playbackRate={rate} startFrom={from} style={{width:1920,height:1080,objectFit:'cover',transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox}}/></AbsoluteFill>;
const Shade:React.FC<{o?:number;side?:string}>=({o=0.55,side})=><AbsoluteFill style={{background:side==='left'?`linear-gradient(90deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 62%)`:side==='right'?`linear-gradient(270deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 62%)`:`rgba(0,0,0,${o})`}}/>;
const Enter:React.FC<{i:number;f:number;children:any}>=({i,f,children})=>{const z=1+0.02*(f/(T[i].frames));return <AbsoluteFill style={{transform:`scale(${z})`}}>{children}</AbsoluteFill>;};
const Pic:React.FC<any>=({x,y,h=90,c=BLUE,o=1,s=1,female=false})=><svg style={{position:'absolute',left:x-h*0.3,top:y-h,opacity:o,transform:`scale(${s})`,transformOrigin:'50% 100%'}} width={h*0.6} height={h} viewBox="0 0 60 100">
  <circle cx="30" cy="15" r="12" fill={c}/>
  {female?<path d="M30 30 C18 30 16 38 14 48 L9 72 L22 72 L22 98 L28 98 L28 74 L32 74 L32 98 L38 98 L38 72 L51 72 L46 48 C44 38 42 30 30 30 Z" fill={c}/>
   :<path d="M16 32 Q30 28 44 32 Q49 34 49 42 L49 66 L42 66 L42 98 L33 98 L33 70 L27 70 L27 98 L18 98 L18 66 L11 66 L11 42 Q11 34 16 32 Z" fill={c}/>}
</svg>;
// 傘アイコン
const Umbrella:React.FC<{s?:number;c?:string}>=({s=60,c=PINK})=><svg width={s} height={s} viewBox="0 0 100 100"><path d="M8 52 Q50 -6 92 52 Q81 44 71 52 Q60 44 50 52 Q40 44 29 52 Q19 44 8 52 Z" fill={c}/><path d="M50 10 L50 82 Q50 94 40 94 Q32 94 32 86" stroke="#f6efe2" strokeWidth="7" fill="none" strokeLinecap="round"/></svg>;
// 右上HUD：あなたの浮気予報
const Hud:React.FC<{v:string;f:number;at?:number}>=({v,f,at=0})=><div style={{position:'absolute',right:34,top:30,display:'flex',alignItems:'center',gap:14,background:'rgba(15,15,20,.78)',padding:'8px 20px',borderRadius:14,opacity:cl(f,at,at+10)}}>
  <Umbrella s={50}/><span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>あなたの浮気予報</span><span style={{fontFamily:SANS,fontWeight:900,fontSize:48,color:YEL,minWidth:70,textAlign:'center'}}>{v}</span></div>;
// 調査票
const Sheet:React.FC<{x:number;y:number;year:string;q:React.ReactNode;f:number;at:number;rot?:number;w?:number}>=({x,y,year,q,f,at,rot=0,w=760})=><div style={{position:'absolute',left:x,top:y,width:w,height:560,...card,background:'#fbf8f1',transform:`scale(${pop(f,at)}) rotate(${rot}deg)`}}>
  <div style={{height:26,background:NAVY,borderRadius:'18px 18px 0 0'}}/>
  <div style={{padding:'26px 40px 0',fontFamily:SANS,fontWeight:900,fontSize:40,color:NAVY}}>{year}年の調査票</div>
  <div style={{margin:'10px 40px',height:3,background:'#d9d2c3'}}/>
  <div style={{padding:'12px 40px',fontFamily:SANS,fontWeight:900,fontSize:46,color:'#1f1b24',lineHeight:1.45}}>{q}</div>
  {[0,1,2].map(k=><div key={k} style={{position:'absolute',left:40,bottom:44+k*52,display:'flex',alignItems:'center',gap:14}}><div style={{width:30,height:30,border:'4px solid #8a8577',borderRadius:6}}/><div style={{width:[300,240,330][k],height:14,background:'#e3ddcf',borderRadius:7}}/></div>)}
</div>;
// DNAのらせん
const Helix:React.FC<{f:number;x:number;y:number;h?:number}>=({f,x,y,h=640})=>{const N=22;return <div style={{position:'absolute',left:x,top:y,width:360,height:h}}>
  {Array.from({length:N},(_,k)=>{const a=k*0.55+f*0.06;const yy=k*h/N;const w=150*Math.sin(a);const z=Math.cos(a);
    return <React.Fragment key={k}>
      <div style={{position:'absolute',left:180-Math.abs(w),top:yy,width:Math.abs(w)*2,height:6,background:k%2?'rgba(255,210,90,.55)':'rgba(236,122,164,.55)',borderRadius:3}}/>
      <div style={{position:'absolute',left:180+w-14,top:yy-11,width:28,height:28,borderRadius:'50%',background:BLUE,opacity:0.55+0.45*Math.max(0,z)}}/>
      <div style={{position:'absolute',left:180-w-14,top:yy-11,width:28,height:28,borderRadius:'50%',background:PINK,opacity:0.55+0.45*Math.max(0,-z)}}/></React.Fragment>;})}
</div>;};

const SRC_JEX='日本家族計画協会・ジェクス「ジャパン・セックスサーベイ2020」（20〜69歳、セックス経験者）';

const Scene:React.FC<{i:number;f:number}>=({i,f})=>{const n=T[i].frames;const s1=subAt(i,1),s2=subAt(i,2),s3=subAt(i,3);
  switch(i){
  case 0:{const q=s1>0?s1:n-70;return <>
    <Clip src="phone_msg.mp4" f={f} n={n} rate={0.75} z0={1.04} z1={1.14} ox="40% 45%"/>
    <Shade o={0.5} side="left"/>
    <div style={{position:'absolute',left:90,top:150,opacity:cl(f,12,26),transform:`translateY(${(1-cl(f,12,26))*20}px)`}}>
      <div style={{...lab,fontSize:56}}>恋人・結婚相手</div><div style={{...lab,fontSize:56,marginTop:6}}>以外の人と…</div></div>
    <div style={{position:'absolute',left:90,top:420,opacity:cl(f,q,q+12),transform:`scale(${0.92+0.08*cl(f,q,q+12)})`,transformOrigin:'0 50%'}}>
      <div style={{...big,fontSize:130,lineHeight:1.1}}>男性は<br/><span style={{color:YEL}}>何割？</span></div></div></>;}
  case 1:{const a=6,b=s1>0?s1:n/2;const cm=cl(f,a,a+28,0,67.9),cw=cl(f,b,b+28,0,46.3);return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:70,textAlign:'center',fontSize:48,opacity:cl(f,0,10)}}>恋人・結婚相手以外とセックスしたことがある</div>
    {[{x:520,v:cm,t:'男性',c:BLUE,col:'#bfe0ff',at:a,fe:false},{x:1400,v:cw,t:'女性',c:PINK,col:'#ffc2d8',at:b,fe:true}].map((p,k)=><React.Fragment key={k}>
      <div style={{position:'absolute',left:p.x-330,top:230,width:660,textAlign:'center',opacity:cl(f,p.at,p.at+8)}}>
        <div style={{...lab,fontSize:60}}>{p.t}</div>
        <div style={{...big,fontSize:230,color:p.col,lineHeight:1.05}}>{p.v.toFixed(1)}<span style={{fontSize:110}}>%</span></div></div>
      <div style={{position:'absolute',left:p.x-300,top:640,width:600,height:46,borderRadius:23,background:'rgba(255,255,255,.18)',opacity:cl(f,p.at,p.at+8)}}>
        <div style={{width:`${p.v}%`,height:46,borderRadius:23,background:p.c}}/></div>
      <div style={{position:'absolute',left:p.x-300,top:700,width:600,display:'flex',justifyContent:'space-between',opacity:cl(f,p.at+10,p.at+20)}}>
        {Array.from({length:10},(_,j)=><Pic key={j} x={30+j*60} y={110} h={100} c={j<Math.round(p.v/10)?p.c:'#7e8590'} female={p.fe}/>)}</div></React.Fragment>)}
    <Src t={SRC_JEX}/></>;}
  case 2:{const at2=s1>0?s1-6:n/2;const items=[{l:'男性',y:'2017年',v:37.0,c:shade(BLUE,-0.35),at:6},{l:'男性',y:'2020年',v:67.9,c:BLUE,at:16},{l:'女性',y:'2017年',v:24.4,c:shade(PINK,-0.35),at:26},{l:'女性',y:'2020年',v:46.3,c:PINK,at:36}];
    const H=440,Y0=740;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:60,textAlign:'center',fontSize:52}}>同じ調査、3年でこう変わった</div>
    <div style={{position:'absolute',left:300,right:300,top:Y0,height:6,background:'rgba(255,255,255,.6)'}}/>
    {items.map((b,k)=>{const g=cl(f,b.at,b.at+22);const x=380+k*300+(k>=2?60:0);const h=H*b.v/70*g;return <React.Fragment key={k}>
      <div style={{position:'absolute',left:x,top:Y0-h,width:190,height:h,background:b.c,borderRadius:'12px 12px 0 0'}}/>
      <div style={{...lab,position:'absolute',left:x-80,width:350,textAlign:'center',top:Y0-h-86,fontSize:68,opacity:g}}>{b.v.toFixed(1)}%</div>
      <div style={{position:'absolute',left:x-60,width:310,textAlign:'center',top:Y0+16,fontFamily:SANS,fontWeight:900,fontSize:38,color:CREAM,opacity:cl(f,b.at,b.at+8)}}>{b.y}</div></React.Fragment>;})}
    {[{x:625,t:'男性',c:BLUE},{x:1285,t:'女性',c:PINK}].map((p,k)=><div key={k} style={{position:'absolute',left:p.x,top:Y0+76,transform:'translateX(-50%)',opacity:cl(f,6+k*20,14+k*20)}}><span style={{...chip(p.c),fontSize:38}}>{p.t}</span></div>)}
    <div style={{position:'absolute',right:120,top:170,transform:`scale(${pop(f,at2)}) rotate(-4deg)`}}><span style={{...chip(RED),fontSize:76}}>3年で ほぼ倍？</span></div>
    <Src t={SRC_JEX+'・同2017'}/></>;}
  case 3:return <>
    <Clip src="couple_street.mp4" f={f} n={n} rate={0.9} z0={1.02} z1={1.1}/>
    <Shade o={0.25}/>
    <div style={{position:'absolute',left:0,right:0,top:120,textAlign:'center',opacity:cl(f,10,22),transform:`scale(${0.94+0.06*cl(f,10,22)})`}}><span style={{...chip('rgba(20,20,28,.85)'),fontSize:72}}>急に浮気が増えた？</span></div></>;
  case 4:{const at2=s2>0?s2:n/2;const blur=cl(f,at2,at2+16);return <>
    <Sheet x={150} y={150} year="2017" f={f} at={4} rot={-2} q={<>不倫をしたことが<br/>ありますか？</>}/>
    <Sheet x={1010} y={150} year="2020" f={f} at={14} rot={2} q={<>現在、パートナー以外の人と<br/>セックスをしていますか？<br/><span style={{display:'inline-block',marginTop:10,background:`rgba(255,90,78,${0.25*blur})`,borderRadius:8,padding:'0 8px',boxShadow:blur>0?`0 0 0 ${6*blur}px rgba(255,210,90,${blur})`:'none'}}><span style={{filter:'blur(13px)',color:'#555'}}>（■■、■■、■■■■の■■を■■）</span></span></>}/>
    <div style={{position:'absolute',left:1500,top:610,transform:`scale(${pop(f,at2+8)})`}}><span style={{...chip(RED),fontSize:58}}>ここが違う</span></div>
    <div style={{position:'absolute',left:0,right:0,top:50,textAlign:'center',opacity:cl(f,s1>0?s1:30,(s1>0?s1:30)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:52}}>からくりは 第1章で</span></div></>;}
  case 5:{const roll=f<n-40;const d=roll?String(10+Math.floor(f/3)*7%89):'？';return <>
    <AbsoluteFill style={{filter:'brightness(1.9) contrast(1.05)'}}><Clip src="couple_bed.mp4" f={f} n={n} rate={0.9} z0={1.0} z1={1.06} ox="30% 50%"/></AbsoluteFill>
    <Shade o={0.6} side="right"/>
    <div style={{position:'absolute',left:1080,top:150,width:720,height:600,borderRadius:26,background:'rgba(14,20,36,.88)',border:'4px solid rgba(255,255,255,.25)',transform:`scale(${pop(f,6)})`}}>
      <div style={{display:'flex',alignItems:'center',gap:18,padding:'30px 40px 0'}}><Umbrella s={90}/><span style={{fontFamily:SANS,fontWeight:900,fontSize:54,color:CREAM}}>あなたの浮気予報</span></div>
      <div style={{margin:'18px 40px',height:3,background:'rgba(255,255,255,.2)'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:34,color:'rgba(255,255,255,.7)',padding:'0 40px'}}>パートナーが浮気をする確率</div>
      <div style={{...big,textAlign:'center',fontSize:220,color:YEL,lineHeight:1.15,marginTop:10}}>{d}<span style={{fontSize:110}}>%</span></div></div>
    <Hud v="？%" f={f} at={n-30}/></>;}
  case 6:{const ts=[s1,s2,s3].map((s,k)=>s>0?s:30+k*40);const L=[['浮気した人の','本当の割合'],['離婚が一番多い','結婚何年目'],['浮気で別れる','夫婦の数']];return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:80,textAlign:'center',fontSize:60,opacity:cl(f,0,10)}}>3つのデータで 予報を出し直す</div>
    {L.map((t,k)=><div key={k} style={{position:'absolute',left:170+k*540,top:260,width:500,height:520,...card,transform:`scale(${pop(f,ts[k])}) rotate(${(k-1)*2}deg)`}}>
      <div style={{position:'absolute',left:-30,top:-30,width:120,height:120,borderRadius:'50%',background:YEL,border:'7px solid #15131a',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:76,color:'#15131a'}}>{k+1}</div>
      <div style={{position:'absolute',left:0,right:0,top:120,display:'flex',justifyContent:'center'}}>{k===0?<><svg width={220} height={170} viewBox="0 0 220 170"><rect x="10" y="10" width="200" height="150" rx="16" fill="#e9e2d2"/>{[0,1,2,3].map(j=><rect key={j} x={30+j*46} y={150-[40,90,60,120][j]} width="32" height={[40,90,60,120][j]} fill={j%2?PINK:BLUE}/>)}</svg></>
        :k===1?<svg width={220} height={170} viewBox="0 0 220 170"><rect x="20" y="20" width="180" height="140" rx="14" fill="#fff" stroke="#c9c1b0" strokeWidth="6"/><rect x="20" y="20" width="180" height="40" rx="14" fill={RED}/>{Array.from({length:12},(_,j)=><rect key={j} x={36+(j%4)*42} y={74+Math.floor(j/4)*28} width="30" height="18" rx="4" fill={j===5?YEL:'#e3ddcf'}/>)}</svg>
        :<svg width={220} height={170} viewBox="0 0 220 170"><circle cx="70" cy="40" r="22" fill={BLUE}/><rect x="45" y="68" width="50" height="90" rx="20" fill={BLUE}/><circle cx="150" cy="40" r="22" fill={PINK}/><rect x="125" y="68" width="50" height="90" rx="20" fill={PINK}/><path d="M110 10 L104 60 L116 80 L106 160" stroke="#15131a" strokeWidth="6" fill="none"/></svg>}</div>
      <div style={{position:'absolute',left:0,right:0,top:330,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:48,color:'#1f1b24',lineHeight:1.35}}>{t[0]}<br/><span style={{color:k===1?RED:NAVY}}>{t[1]}</span></div></div>)}
    <Hud v="？%" f={30}/></>;}
  case 7:return <>
    <Helix f={f} x={360} y={150}/>
    <div style={{position:'absolute',left:860,top:250,opacity:cl(f,8,20)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:50}}>最後に もう1つの数字</span></div>
    <div style={{...big,position:'absolute',left:860,top:360,fontSize:120,lineHeight:1.15,opacity:cl(f,14,26)}}>DNAが<br/>教える <span style={{color:YEL}}>？%</span></div>
    <Hud v="？%" f={30}/></>;
  case 8:return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:52,opacity:cl(f,0,10)}}>5000人の調査と 国の統計で</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:220,textAlign:'center',fontSize:150,lineHeight:1.25,transform:`scale(${pop(f,6)})`}}>浮気率<span style={{color:YEL}}>「67.9%」</span>は<br/>本当か？</div>
    <div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',transform:`scale(${pop(f,20)})`}}><span style={{...chip(RED),fontSize:54}}>浮気の正体を ネタバレ</span></div>
    <Hud v="？%" f={30}/></>;
  }return null;};

const XF=14;
const VID=[0,3,5];
const Layer:React.FC<{i:number;f:number}>=({i,f})=><AbsoluteFill>
  <Back c={BG[i%BG.length]} f={START[i]+f} seed={i}/>
  {VID.includes(i)?<Scene i={i} f={f}/>:<Enter i={i} f={f}><Scene i={i} f={f}/></Enter>}
</AbsoluteFill>;
export const Ep26:React.FC=()=>{const F=useCurrentFrame();let i=0;while(i<T.length-1&&F>=START[i+1])i++;const f=F-START[i];
  const x=i>0&&f<XF?io(f,0,XF):1;
  return <AbsoluteFill style={{background:'#111'}}>
    {x<1&&<Layer i={i-1} f={T[i-1].frames+f}/>}
    <AbsoluteFill style={{opacity:x}}><Layer i={i} f={f}/></AbsoluteFill>
    <Sub i={i} f={f}/>
  </AbsoluteFill>;};
