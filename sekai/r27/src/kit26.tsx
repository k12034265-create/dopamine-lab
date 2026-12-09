// 26話の共通部品。字幕は関心チャンネル式、男＝青・女＝ピンク、フォントは Noto Sans CJK JP のみ。
import React from 'react';
import {AbsoluteFill,interpolate,Easing,OffthreadVideo,Img,staticFile} from 'remotion';
import tl from './tl.json';

export const T:any=tl;
export const FPS=30;
export const START:number[]=T.map((_:any,i:number)=>T.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
export const TOTAL:number=T.reduce((a:number,x:any)=>a+x.frames,0);
export const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
export const BLUE='#4f8fdc', PINK='#ec7aa4', RED='#ff5a4e', YEL='#ffd25a', CREAM='#f6efe2', NAVY='#22305a', GREEN='#5fbf8f', GREY='#8b919b';
export const cl=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
export const io=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
export const pop=(f:number,at:number)=>interpolate(f,[at,at+7,at+12],[0,1.06,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export const subAt=(i:number,k:number)=>Math.round((T[i].subs[Math.min(k,T[i].subs.length-1)]?.[0]??0)*FPS);
export const big:any={fontFamily:SANS,fontWeight:900,color:'#fff',WebkitTextStroke:'12px #15131a',paintOrder:'stroke fill',textShadow:'0 8px 0 rgba(0,0,0,.25)'};
export const lab:any={fontFamily:SANS,fontWeight:900,color:'#fff',WebkitTextStroke:'7px #15131a',paintOrder:'stroke fill'};
export const card:any={background:CREAM,borderRadius:18,boxShadow:'0 14px 0 rgba(0,0,0,.25)'};
export const chip=(c:string,fg='#fff'):any=>({fontFamily:SANS,fontWeight:900,color:fg,background:c,padding:'6px 24px',borderRadius:12,display:'inline-block',whiteSpace:'nowrap'});
export function shade(hex:string,a:number){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return `rgb(${r},${g},${b})`;}

export type P={i:number;f:number;n:number;s1:number;s2:number;s3:number};

// 背景
export const BG=['#1c2233','#2b2140','#1f2d45','#2a2333','#2f2a22','#1d2c3a','#33223a','#1a3236','#2a1f33','#2d2a1d','#20283f','#32222b'];
export const Back:React.FC<{c:string;f:number;seed:number}>=({c,f,seed})=>{const cx=50+Math.sin((f+seed*40)/90)*8, cy=42+Math.cos((f+seed*30)/110)*6;
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at ${cx}% ${cy}%, ${shade(c,0.12)} 0%, ${shade(c,-0.55)} 85%)`}}>
    {Array.from({length:20},(_,k)=>{const r=Math.abs(Math.sin(k*91.7+seed))%1,q=Math.abs(Math.sin(k*13.3+seed*7))%1;
      const x=(r*1920+f*(0.4+q*0.6))%1980-30,y=(q*1000+Math.sin((f+k*20)/60)*20)%1000;
      return <div key={k} style={{position:'absolute',left:x,top:y,width:6+q*14,height:6+q*14,borderRadius:'50%',border:'2px solid rgba(255,190,210,.12)'}}/>;})}
  </AbsoluteFill>;};

export const Sub:React.FC<{i:number;f:number}>=({i,f})=>{const t=f/FPS;const L=T[i].subs;let s=L[0];for(const x of L)if(x[0]<=t)s=x;
  return <div style={{position:'absolute',left:0,right:0,bottom:0,height:132,background:'rgba(222,222,222,.94)',borderTop:'3px solid rgba(0,0,0,.12)',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div style={{fontFamily:SANS,fontWeight:700,fontSize:s[2].length>34?42:50,color:'#111',letterSpacing:1,textAlign:'center',lineHeight:1.25,padding:'0 60px'}}>{s[2].replace(/([？！])。$/,'$1')}</div></div>;};
export const Src:React.FC<{t:string;y?:number}>=({t,y=146})=><div style={{position:'absolute',left:30,bottom:y,fontFamily:SANS,fontWeight:500,fontSize:22,color:'rgba(255,255,255,.85)',background:'rgba(10,10,14,.55)',padding:'4px 12px',borderRadius:6}}>出典：{t}</div>;
export const Clip:React.FC<{src:string;f:number;n:number;rate?:number;z0?:number;z1?:number;ox?:string;from?:number}>=({src,f,n,rate=1,z0=1.0,z1=1.08,ox='50% 50%',from=0})=>
  <AbsoluteFill style={{overflow:'hidden'}}><OffthreadVideo src={staticFile('ft/'+src)} muted playbackRate={rate} startFrom={from} style={{width:1920,height:1080,objectFit:'cover',transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox}}/></AbsoluteFill>;
export const Photo:React.FC<{src:string;f:number;n:number;z0?:number;z1?:number;ox?:string;dim?:number;op?:string}>=({src,f,n,z0=1.02,z1=1.1,ox='50% 50%',dim=0,op='50% 50%'})=>
  <AbsoluteFill style={{overflow:'hidden'}}><Img src={staticFile('ft/'+src)} style={{width:1920,height:1080,objectFit:'cover',objectPosition:op,transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox,filter:`brightness(${0.95-dim})`}}/></AbsoluteFill>;
export const Shade:React.FC<{o?:number;side?:string}>=({o=0.55,side})=><AbsoluteFill style={{background:side==='left'?`linear-gradient(90deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 62%)`:side==='right'?`linear-gradient(270deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 62%)`:side==='bottom'?`linear-gradient(0deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 55%)`:`rgba(0,0,0,${o})`}}/>;
export const Enter:React.FC<{i:number;f:number;children:any}>=({i,f,children})=>{const z=1+0.02*(f/(T[i].frames));return <AbsoluteFill style={{transform:`scale(${z})`}}>{children}</AbsoluteFill>;};
export const Pic:React.FC<any>=({x,y,h=90,c=BLUE,o=1,s=1,female=false})=><svg style={{position:'absolute',left:x-h*0.3,top:y-h,opacity:o,transform:`scale(${s})`,transformOrigin:'50% 100%'}} width={h*0.6} height={h} viewBox="0 0 60 100">
  <circle cx="30" cy="15" r="12" fill={c}/>
  {female?<path d="M30 30 C18 30 16 38 14 48 L9 72 L22 72 L22 98 L28 98 L28 74 L32 74 L32 98 L38 98 L38 72 L51 72 L46 48 C44 38 42 30 30 30 Z" fill={c}/>
   :<path d="M16 32 Q30 28 44 32 Q49 34 49 42 L49 66 L42 66 L42 98 L33 98 L33 70 L27 70 L27 98 L18 98 L18 66 L11 66 L11 42 Q11 34 16 32 Z" fill={c}/>}
</svg>;
export const Umbrella:React.FC<{s?:number;c?:string}>=({s=60,c=PINK})=><svg width={s} height={s} viewBox="0 0 100 100"><path d="M8 52 Q50 -6 92 52 Q81 44 71 52 Q60 44 50 52 Q40 44 29 52 Q19 44 8 52 Z" fill={c}/><path d="M50 10 L50 82 Q50 94 40 94 Q32 94 32 86" stroke="#f6efe2" strokeWidth="7" fill="none" strokeLinecap="round"/></svg>;
export const Hud:React.FC<{v:string;f:number;at?:number}>=({v,f,at=0})=><div style={{position:'absolute',right:34,bottom:146,transform:'scale(.82)',transformOrigin:'100% 100%',display:'flex',alignItems:'center',gap:14,background:'rgba(15,15,20,.78)',padding:'8px 20px',borderRadius:14,opacity:cl(f,at,at+10)}}>
  <Umbrella s={50}/><span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>あなたの浮気予報</span><span style={{fontFamily:SANS,fontWeight:900,fontSize:46,color:YEL,minWidth:70,textAlign:'center'}}>{v}</span></div>;
export const Sheet:React.FC<{x:number;y:number;year:string;q:React.ReactNode;f:number;at:number;rot?:number;w?:number;h?:number;fs?:number}>=({x,y,year,q,f,at,rot=0,w=760,h=560,fs=46})=><div style={{position:'absolute',left:x,top:y,width:w,height:h,...card,background:'#fbf8f1',transform:`scale(${pop(f,at)}) rotate(${rot}deg)`}}>
  <div style={{height:26,background:NAVY,borderRadius:'18px 18px 0 0'}}/>
  <div style={{padding:'26px 40px 0',fontFamily:SANS,fontWeight:900,fontSize:40,color:NAVY}}>{year}年の調査票</div>
  <div style={{margin:'10px 40px',height:3,background:'#d9d2c3'}}/>
  <div style={{padding:'12px 40px',fontFamily:SANS,fontWeight:900,fontSize:fs,color:'#1f1b24',lineHeight:1.45}}>{q}</div>
  {[0,1,2].map(k=><div key={k} style={{position:'absolute',left:40,bottom:44+k*52,display:'flex',alignItems:'center',gap:14}}><div style={{width:30,height:30,border:'4px solid #8a8577',borderRadius:6}}/><div style={{width:[300,240,330][k],height:14,background:'#e3ddcf',borderRadius:7}}/></div>)}
</div>;
export const Note:React.FC<{t:string;lines:string[];f:number;at?:number;c?:string;x?:number;y?:number;w?:number}>=({t,lines,f,at=2,c=YEL,x=300,y=210,w=1320})=><div style={{position:'absolute',left:x,top:y,width:w,...card,transform:`scale(${pop(f,at)})`}}>
  <div style={{height:30,background:c,borderRadius:'18px 18px 0 0'}}/>
  <div style={{fontFamily:SANS,fontWeight:900,fontSize:58,color:'#1f1b24',padding:'34px 50px 6px'}}><span style={{...chip(RED),fontSize:44,marginRight:18}}>注意</span>{t}</div>
  <div style={{padding:'10px 50px 40px'}}>{lines.map((l,k)=><div key={k} style={{fontFamily:SANS,fontWeight:700,fontSize:46,color:'#333',lineHeight:1.5,opacity:cl(f,at+8+k*14,at+18+k*14)}}>・{l}</div>)}</div></div>;
export const Door:React.FC<{no:string;title:string;f:number;icon:'sheet'|'rings'|'calendar'|'court'|'dna'|'umbrella'}>=({no,title,f,icon})=>{
  const I=()=>icon==='rings'?<svg width={360} height={240} viewBox="0 0 360 240"><circle cx="140" cy="130" r="90" stroke="#e8c36a" strokeWidth="26" fill="none"/><circle cx="230" cy="130" r="90" stroke="#f3dc9c" strokeWidth="26" fill="none"/></svg>
  :icon==='calendar'?<svg width={300} height={260} viewBox="0 0 220 190"><rect x="10" y="20" width="200" height="160" rx="16" fill="#fff"/><rect x="10" y="20" width="200" height="44" rx="16" fill={RED}/>{Array.from({length:12},(_,j)=><rect key={j} x={28+(j%4)*44} y={82+Math.floor(j/4)*32} width="30" height="20" rx="4" fill={j===2?YEL:'#e3ddcf'}/>)}</svg>
  :icon==='court'?<svg width={300} height={260} viewBox="0 0 220 190"><rect x="20" y="150" width="180" height="26" rx="8" fill="#b0804f"/><rect x="95" y="60" width="30" height="96" fill="#d4a879"/><rect x="40" y="52" width="140" height="16" rx="8" fill="#d4a879"/><circle cx="52" cy="108" r="26" fill="#e8c36a"/><circle cx="168" cy="108" r="26" fill="#e8c36a"/></svg>
  :icon==='dna'?<svg width={240} height={280} viewBox="0 0 120 140">{Array.from({length:12},(_,j)=>{const a=j*0.6;const w=40*Math.sin(a);return <g key={j}><rect x={60-Math.abs(w)} y={8+j*10.5} width={Math.abs(w)*2} height="4" fill="rgba(255,210,90,.7)"/><circle cx={60+w} cy={10+j*10.5} r="6" fill={BLUE}/><circle cx={60-w} cy={10+j*10.5} r="6" fill={PINK}/></g>;})}</svg>
  :icon==='umbrella'?<Umbrella s={280}/>
  :<svg width={300} height={250} viewBox="0 0 220 190"><rect x="30" y="20" width="160" height="150" rx="12" fill="#fbf8f1"/>{[0,1,2,3].map(k=><rect key={k} x="52" y={46+k*28} width={k===3?70:116} height="12" rx="6" fill={k===1?YEL:'#d9d2c3'}/>)}</svg>;
  return <>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',transform:`scale(${pop(f,2)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>{no}</span></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:290,textAlign:'center',fontSize:title.length>11?112:130,lineHeight:1.2,opacity:cl(f,6,18),transform:`translateY(${(1-cl(f,6,20))*40}px)`}}>{title}</div>
    <div style={{position:'absolute',left:0,right:0,top:560,display:'flex',justifyContent:'center',opacity:cl(f,12,26),transform:`translateY(${(1-cl(f,12,26))*30}px) rotate(${Math.sin(f/14)*2}deg)`}}><I/></div></>;};
// 縦棒（グループ可）
export type GB={l:string;items:{v:number;c:string;t?:string}[]};
export const GroupBars:React.FC<{groups:GB[];max:number;f:number;x?:number;y?:number;w?:number;h?:number;bw?:number;at?:number;per?:number;fs?:number;hl?:number;legend?:{t:string;c:string}[]}>=({groups,max,f,x=260,y=210,w=1400,h=560,bw=100,at=0,per=10,fs=52,hl=-1,legend})=>{const gap=w/groups.length;
  return <div style={{position:'absolute',left:x,top:y,width:w,height:h}}>
  <div style={{position:'absolute',left:-20,right:-20,bottom:0,height:6,background:'rgba(255,255,255,.6)'}}/>
  {groups.map((g,k)=>{const gx=gap*k+gap/2-(g.items.length*bw+(g.items.length-1)*14)/2;const a0=at+k*per;const dim=hl>=0&&hl!==k;
    return <React.Fragment key={k}>{g.items.map((b,j)=>{const a=a0+j*3;const gr=cl(f,a,a+22);const hh=h*0.84*b.v/max*gr;return <div key={j} style={{position:'absolute',left:gx+j*(bw+14),bottom:0,width:bw,height:hh,background:b.c,borderRadius:'12px 12px 0 0',opacity:dim?0.35:1}}>
      <div style={{...lab,position:'absolute',left:-70,right:-70,top:-fs-14,textAlign:'center',fontSize:fs,opacity:gr,whiteSpace:'nowrap'}}>{b.t??(b.v+'%')}</div></div>;})}
    <div style={{position:'absolute',left:gap*k,width:gap,bottom:-64,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:42,color:hl===k?YEL:CREAM,opacity:cl(f,a0,a0+8)}}>{g.l}</div></React.Fragment>;})}
  {legend&&<div style={{position:'absolute',left:0,right:0,top:-70,display:'flex',justifyContent:'center',gap:24}}>{legend.map((l,k)=><span key={k} style={{...chip(l.c),fontSize:36}}>{l.t}</span>)}</div>}
  </div>;};
// 横棒ランキング
export type HB={l:string;v:number;c:string;hl?:boolean;at?:number;t?:string};
export const HBars:React.FC<{rows:HB[];max:number;f:number;x?:number;y?:number;w?:number;rh?:number;fs?:number}>=({rows,max,f,x=200,y=170,w=1500,rh=118,fs=48})=><div style={{position:'absolute',left:x,top:y,width:w}}>
  {rows.map((r,k)=>{const a=r.at??k*14;const g=cl(f,a,a+22);return <div key={k} style={{position:'relative',height:rh,opacity:cl(f,a,a+6)}}>
    <div style={{position:'absolute',left:0,top:0,width:560,height:rh-18,display:'flex',alignItems:'center',fontFamily:SANS,fontWeight:900,fontSize:fs,color:r.hl?YEL:CREAM,whiteSpace:'nowrap'}}>{r.l}</div>
    <div style={{position:'absolute',left:580,top:6,height:rh-30,width:(w-580-230)*r.v/max*g,background:r.c,borderRadius:10,boxShadow:r.hl?`0 0 0 6px ${YEL}`:'none'}}/>
    <div style={{...lab,position:'absolute',left:580+(w-580-230)*r.v/max*g+16,top:-2,fontSize:fs+8,whiteSpace:'nowrap',opacity:g}}>{r.t??(r.v.toFixed(1)+'%')}</div></div>;})}</div>;
// 積み上げ棒（離婚の同居期間）
export const SEG=['5年未満','5〜9年','10〜14年','15〜19年','20年以上','不詳'];
export const SEGC=['#ff7a5a','#f2b84b','#7fc08f','#58a7c8','#9a7ad0','#7b808b'];
export const DUR:Record<string,number[]>={'1950':[64.4,17.8,8.7,4.4,3.5,1.1],'1970':[51.5,24.3,12.4,6.1,5.3,0.3],'1990':[37.8,21.0,14.0,12.6,13.8,0.7],'2010':[33.0,21.3,13.9,10.2,15.9,5.8],'2024':[27.7,19.1,12.5,10.5,21.9,8.1]};
export const Stack:React.FC<{years:string[];f:number;x?:number;y?:number;h?:number;bw?:number;gap?:number;at?:number;per?:number;focus?:number;fs?:number}>=({years,f,x=260,y=150,h=640,bw=210,gap=330,at=0,per=14,focus=-1,fs=40})=><div style={{position:'absolute',left:x,top:y,width:gap*years.length,height:h}}>
  {years.map((yr,k)=>{const a=at+k*per;const g=cl(f,a,a+22);let acc=0;return <div key={yr} style={{position:'absolute',left:k*gap,bottom:0,width:bw,height:h,opacity:cl(f,a,a+6)}}>
    {DUR[yr].map((v,j)=>{const hh=h*v/100*g;const bt=h*acc/100*g;acc+=v;const dim=focus>=0&&focus!==j;return <div key={j} style={{position:'absolute',left:0,bottom:bt,width:bw,height:hh,background:SEGC[j],opacity:dim?0.3:1,borderTop:'2px solid rgba(0,0,0,.25)'}}>
      {v>=3.4&&hh>40&&<div style={{position:'absolute',left:0,right:0,top:'50%',transform:'translateY(-50%)',textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:fs,color:'#15131a'}}>{v.toFixed(1)}%</div>}</div>;})}
    <div style={{position:'absolute',left:-20,width:bw+40,bottom:-62,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:46,color:k===years.length-1&&years.length>1?YEL:CREAM}}>{yr}年</div></div>;})}
  <div style={{position:'absolute',left:gap*years.length-40,top:0,display:'flex',flexDirection:'column',gap:8,whiteSpace:'nowrap'}}>{SEG.map((s,j)=>focus>=0&&focus!==j?null:<div key={j} style={{display:'flex',alignItems:'center',gap:10,fontFamily:SANS,fontWeight:900,fontSize:34,color:CREAM,opacity:cl(f,at+10,at+24)}}><div style={{width:30,height:30,background:SEGC[j],borderRadius:6}}/>{s}</div>)}</div>
</div>;
// 電卓
export const Calc:React.FC<{x:number;y:number;s?:number;disp:string;f:number;at?:number;press?:number}>=({x,y,s=1,disp,f,at=0,press=-1})=><div style={{position:'absolute',left:x,top:y,width:420,height:600,borderRadius:34,background:'#2b2f3a',boxShadow:'0 16px 0 rgba(0,0,0,.3)',transform:`scale(${pop(f,at)*s})`,transformOrigin:'50% 50%'}}>
  <div style={{position:'absolute',left:30,right:30,top:34,height:120,borderRadius:14,background:'#cfe3c4',display:'flex',alignItems:'center',justifyContent:'flex-end',padding:'0 22px',fontFamily:'"DejaVu Sans Mono",monospace',fontWeight:700,fontSize:disp.length>9?44:60,color:'#1d2a18',whiteSpace:'nowrap'}}>{disp}</div>
  {Array.from({length:16},(_,k)=>{const r=Math.floor(k/4),c=k%4;const lbl=['7','8','9','÷','4','5','6','×','1','2','3','－','0','.','＝','＋'][k];return <div key={k} style={{position:'absolute',left:30+c*92,top:190+r*98,width:80,height:80,borderRadius:16,background:c===3||k===14?'#e9963e':'#4a5060',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:40,color:'#fff',transform:`scale(${press===k?0.88:1})`}}>{lbl}</div>;})}</div>;
// 予報ボード
export const PredBoard:React.FC<{f:number;rows:number;x?:number;y?:number;at?:number}>=({f,rows,x=260,y=170,at=0})=>{
  const R=[{l:'結婚中に浮気したことがある',v:'10〜20%',sub:'10人に1〜2人（米GSS）',c:YEL},{l:'そのうち いま離婚・別居中',v:'約4割',sub:'100人あたり 4〜6人',c:'#ff9b6a'},{l:'離婚が多いのは結婚2〜5年目',v:'毎年6%前後',sub:'3年目だけではない',c:'#7fc08f'},{l:'子の父親が違う',v:'1〜2%',sub:'DNA研究（ベルギー）',c:'#8cc4ff'}];
  return <div style={{position:'absolute',left:x,top:y,width:1400,transform:`scale(${pop(f,at)})`,transformOrigin:'50% 0'}}>
    <div style={{display:'flex',alignItems:'center',gap:20,background:'rgba(15,15,20,.82)',borderRadius:22,padding:'14px 34px'}}><Umbrella s={86}/><span style={{fontFamily:SANS,fontWeight:900,fontSize:62,color:CREAM}}>あなたの浮気予報</span></div>
    {R.map((r,k)=>{const o=k<rows?1:0.12;const g=cl(f,at+6+k*4,at+18+k*4);return <div key={k} style={{marginTop:18,display:'flex',alignItems:'center',justifyContent:'space-between',background:'rgba(255,255,255,.92)',borderRadius:18,padding:'18px 34px',borderLeft:`18px solid ${r.c}`,opacity:o*g,transform:k===rows-1?`scale(${1+0.02*Math.sin(f/6)})`:'none'}}>
      <div><div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:'#1f1b24'}}>{r.l}</div><div style={{fontFamily:SANS,fontWeight:700,fontSize:32,color:'#666'}}>{r.sub}</div></div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:78,color:k<rows?'#d2402f':'#aaa',whiteSpace:'nowrap'}}>{k<rows?r.v:'？'}</div></div>;})}</div>;};
