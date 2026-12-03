// 23話「初体験の年齢」冒頭1分の試作。比喩＝初体験行きの電車のホーム。
// 字幕は関心チャンネル式（画面下の灰色帯に黒字）。男＝青・女＝ピンク。効果音なし。
import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate,Easing} from 'remotion';
import * as K from './DKit';
import * as K2 from './DKit2';
import tl from './tlF.json';
import {S2,BG2,IS3D} from './S2';
import JP from './jp.json';

export const T:any=tl;
export const FPS=30;
export const START:number[]=T.map((_:any,i:number)=>T.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
export const TOTAL:number=T.reduce((a:number,x:any)=>a+x.frames,0);

export const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
export const SERIF='"Noto Serif CJK JP","Hiragino Mincho ProN",serif';
export const BLUE='#4f8fdc', PINK='#ec7aa4', GRAY='#8b8f99', RED='#ff5a4e', YEL='#ffd25a', CREAM='#f6efe2';
export const cl=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
export const io=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
export const pop=(f:number,at:number)=>interpolate(f,[at,at+7,at+12],[0,1.12,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
// i番目のシーンの k文目が始まるフレーム
export const subAt=(i:number,k:number)=>Math.round((T[i].subs[Math.min(k,T[i].subs.length-1)]?.[0]??0)*FPS);
export const big:any={fontFamily:SERIF,fontWeight:900,color:'#fff',WebkitTextStroke:'12px #15131a',paintOrder:'stroke fill',textShadow:'0 8px 0 rgba(0,0,0,.25)'};
export const lab:any={fontFamily:SANS,fontWeight:900,color:'#fff',WebkitTextStroke:'7px #15131a',paintOrder:'stroke fill'};

// ---------- 背景：シーンごとに色を変え、常にゆっくり動かす ----------
const BG=['#203052','#33264a','#173a44','#4a1f26','#262b36','#e7d6bd','#e7d6bd','#e7d6bd','#1c2d44','#35274a','#164036','#203052','#33264a'];
export const Back:React.FC<{c:string;f:number;seed:number}>=({c,f,seed})=>{
  const cx=50+Math.sin((f+seed*40)/90)*8, cy=42+Math.cos((f+seed*30)/110)*6;
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at ${cx}% ${cy}%, ${c} 0%, ${shade(c,-0.55)} 85%)`}}>
    {Array.from({length:26},(_,k)=>{const r=Math.abs(Math.sin(k*91.7+seed))%1,q=Math.abs(Math.sin(k*13.3+seed*7))%1;
      const x=(r*1920+f*(0.4+q*0.6))%1980-30,y=(q*1000+Math.sin((f+k*20)/60)*20)%1000;
      return <div key={k} style={{position:'absolute',left:x,top:y,width:4+q*8,height:4+q*8,borderRadius:'50%',background:'rgba(255,255,255,.10)'}}/>;})}
  </AbsoluteFill>;};
export function shade(hex:string,a:number){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return `rgb(${r},${g},${b})`;}

// ---------- ピクトグラム（普通の体型・正面） ----------
export const Pic:React.FC<any>=({x,y,h=90,c=BLUE,o=1,s=1,female=false})=><svg style={{position:'absolute',left:x-h*0.3,top:y-h,opacity:o,transform:`scale(${s})`,transformOrigin:'50% 100%'}} width={h*0.6} height={h} viewBox="0 0 60 100">
  <circle cx="30" cy="15" r="12" fill={c}/>
  {female?<path d="M30 30 C18 30 16 38 14 48 L9 72 L22 72 L22 98 L28 98 L28 74 L32 74 L32 98 L38 98 L38 72 L51 72 L46 48 C44 38 42 30 30 30 Z" fill={c}/>
   :<path d="M16 32 Q30 28 44 32 Q49 34 49 42 L49 66 L42 66 L42 98 L33 98 L33 70 L27 70 L27 98 L18 98 L18 66 L11 66 L11 42 Q11 34 16 32 Z" fill={c}/>}
</svg>;

// ---------- 共通の重ね物 ----------
export const Sub:React.FC<{i:number;f:number}>=({i,f})=>{const t=f/FPS;const s=T[i].subs.find((x:any)=>x[0]<=t&&t<x[1]+0.15);if(!s)return null;
  return <div style={{position:'absolute',left:0,right:0,bottom:0,height:132,background:'rgba(222,222,222,.94)',borderTop:'3px solid rgba(0,0,0,.12)',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div style={{fontFamily:SANS,fontWeight:900,fontSize:s[2].length>34?42:50,color:'#111',letterSpacing:1,textAlign:'center',lineHeight:1.25,padding:'0 60px'}}>{s[2].replace(/([？！])。$/,'$1')}</div></div>;};
export const Src:React.FC<{t:string;light?:boolean}>=({t,light})=><div style={{position:'absolute',left:30,bottom:146,fontFamily:SANS,fontWeight:500,fontSize:22,color:light?'rgba(30,30,30,.8)':'rgba(255,255,255,.82)',background:light?'rgba(255,255,255,.6)':'rgba(10,10,14,.5)',padding:'4px 12px',borderRadius:6}}>出典：{t}</div>;
export const Year:React.FC<{y:string;f:number;at?:number}>=({y,f,at=0})=><div style={{position:'absolute',left:34,top:30,transform:`scale(${pop(f,at)})`,transformOrigin:'0 0',fontFamily:SANS,fontWeight:900,fontSize:44,color:'#15131a',background:YEL,padding:'4px 22px',borderRadius:10,boxShadow:'0 6px 0 rgba(0,0,0,.25)'}}>{y}年</div>;
// 右上のHUD：集めたネタバレ
export const Hud:React.FC<{n:number;f:number;at?:number}>=({n,f,at=0})=><div style={{position:'absolute',right:34,top:30,opacity:cl(f,at,at+10),display:'flex',alignItems:'center',gap:12,background:'rgba(15,15,20,.72)',padding:'10px 18px',borderRadius:12}}>
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>ネタバレ</span>
  {Array.from({length:5},(_,k)=><div key={k} style={{width:30,height:30,borderRadius:'50%',border:`4px solid ${YEL}`,background:k<n?YEL:'transparent'}}/>)}
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:YEL}}>{n}/5</span></div>;
// 入り方（シーンごとに交互）
export const Enter:React.FC<{i:number;f:number;children:any}>=({i,f,children})=>{const k=cl(f,0,12);const d=['right','left','zoom','up'][i%4];
  const tr=d==='right'?`translateX(${(1-k)*120}px)`:d==='left'?`translateX(${-(1-k)*120}px)`:d==='up'?`translateY(${(1-k)*80}px)`:`scale(${0.92+0.08*k})`;
  const z=1+0.035*(f/(T[i].frames));
  return <AbsoluteFill style={{opacity:k,transform:`${tr} scale(${z})`}}>{children}</AbsoluteFill>;};

// ---------- 100人の格子 ----------
export const Grid:React.FC<{n:number;f:number;x?:number;y?:number;gap?:number;h?:number}>=({n,f,x=360,y=228,gap=64,h=56})=><>
  {Array.from({length:100},(_,k)=>{const r=Math.floor(k/10),c=k%10;const grey=k>=100-n;const ap=cl(f,r*1.2,r*1.2+10);
    return <Pic key={k} x={x+c*gap} y={y+r*gap+h} h={h} c={grey?'#9aa0aa':BLUE} o={ap*(grey?0.85:1)} s={0.7+0.3*ap}/>;})}
</>;

// ---------- 日本地図 ----------
export const PREF:any=JP;
export const JMap:React.FC<{hi:string[];f:number;x?:number;y?:number;s?:number;pulse?:boolean;o?:number}>=({hi,f,x=520,y=40,s=1.05,pulse=true,o=1})=>{
  const pk=pulse?0.55+0.45*Math.sin(f/7):1;
  return <svg style={{position:'absolute',left:x,top:y,opacity:o}} width={830*s} height={830*s} viewBox="60 30 830 830">
    {Object.keys(PREF).map(k=><path key={k} d={PREF[k]} fill={hi.includes(k)?`rgba(255,90,78,${0.45+0.5*pk})`:'#efe6d6'} stroke="#5b5348" strokeWidth={0.8}/>)}
  </svg>;};

// ---------- 3D：駅のホーム ----------
export const AGES=[18,19,20,21,22,19,23,20];           // 乗った8人の年齢（平均20.25→20.3）
export const PEOPLE=Array.from({length:16},(_,k)=>({x:-5.6+k*0.75,z:k%2?0.25:0.75,m:k%3!==1,board:[1,2,4,6,8,10,11,13].indexOf(k)}));
export const Platform:React.FC<{ph:number;f:number;n:number}>=({ph,f,n})=>{
  // ph: 5=到着 6=乗車 7=発車
  const trainX=ph===5?io(f,0,80,-34,6.5):ph===6?6.5:io(f,10,100,6.5,44);
  const cam=ph===5?K.camMix([3.5,4.6,11.5],[1.5,4.2,10.2],f/n):ph===6?K.camMix([1.5,4.2,10.2],[0.5,3.8,9.4],f/n):K.camMix([0.5,3.8,9.4],[-1.0,4.4,10.6],f/n);
  const look=[0,1.0,0.4];
  // 乗車：6の間に順番に乗る（1人あたり約14フレーム）
  const boardT=(b:number)=>ph<6?-1:ph>6?1:cl(f,10+b*16,22+b*16);
  return <K.DStage cam={cam} look={look} fov={36} mood="day" area={16}>
    <K2.Station p={[0,0,0]} len={13} name=" "/>
    <K.Rails p={[0,0,2.2]} rot={Math.PI/2} len={60}/>
    <K.Train p={[trainX,0,2.2]} rot={Math.PI/2} cars={5} c={K.D.red} spin={f*0.2}/>
    {PEOPLE.map((q,k)=>{const b=q.board>=0?boardT(q.board):-1;if(b>=1)return null;
      const z=b>0?q.z+b*1.1:q.z;const sc=b>0.7?1-(b-0.7)/0.3:1;
      return <K.Doll key={k} p={[q.x,0.4,z]} rot={b>0?0:0} s={0.8*sc} kind={q.m?'m':'w'} body={q.m?'#6fa3e0':'#f19bbb'} base={false} step={b>0?f*0.5:0} face="normal"/>;})}
  </K.DStage>;};

// 乗った人の年齢ボード（2D）
export const AgeBoard:React.FC<{f:number;ph:number}>=({f,ph})=>{const shown=ph===6?Math.floor(cl(f,16,16+8*16,0,8)):8;const avg=ph===7||shown>=8;
  return <div style={{position:'absolute',left:40,top:120,width:420,background:'rgba(255,253,246,.95)',borderRadius:16,boxShadow:'0 10px 0 rgba(0,0,0,.18)',padding:'18px 22px',fontFamily:SANS}}>
    <div style={{fontWeight:900,fontSize:32,color:'#2a2630',marginBottom:10}}>乗った人の年齢</div>
    <div style={{display:'flex',flexWrap:'wrap',gap:10}}>{AGES.slice(0,shown).map((a,k)=><div key={k} style={{fontWeight:900,fontSize:34,color:'#fff',background:k%3===1?PINK:BLUE,borderRadius:10,padding:'2px 14px'}}>{a}歳</div>)}</div>
    <div style={{marginTop:14,borderTop:'3px dashed #bbb',paddingTop:10,fontWeight:900,fontSize:40,color:avg?RED:'#bbb'}}>平均 {avg?'20.3':'--'}歳</div></div>;};

// ---------- 各シーン ----------
const Scene:React.FC<{i:number;f:number}>=({i,f})=>{const n=T[i].frames;
  switch(i){
  case 0:{const v=cl(f,4,46,0,20.3);return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:150,textAlign:'center',fontSize:64,opacity:cl(f,0,10)}}>初体験の平均年齢</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:250,textAlign:'center',fontSize:330,lineHeight:1,transform:`scale(${f>46?1+0.05*Math.max(0,1-(f-46)/10):1})`}}>{v.toFixed(1)}<span style={{fontSize:150}}>歳</span></div>
    {Array.from({length:12},(_,k)=><Pic key={k} x={450+k*93} y={880+Math.sin((f+k*8)/9)*4} h={150} c={k%2?PINK:BLUE} female={k%2===1} s={pop(f,8+k*3)}/>)}
    <Src t="相模ゴム工業「ニッポンのセックス2018年版」"/></>;}
  case 1:{const a=subAt(1,1),b=a+30;return <>
    <Year y={f<b?'2013':'2018'} f={f<b?f:f-b+2}/>
    {[0,1].map(k=>{const at=k?b:4;const s=pop(f,at);return <div key={k} style={{position:'absolute',left:k?1080:300,top:260,width:540,height:470,transform:`scale(${s}) rotate(${k?2:-2}deg)`,background:CREAM,borderRadius:18,boxShadow:'0 14px 0 rgba(0,0,0,.25)',textAlign:'center'}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:58,color:'#fff',background:k?'#5c4a7a':'#7a6a4a',borderRadius:'18px 18px 0 0',padding:'14px 0'}}>{k?'2018年':'2013年'}の調査</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:190,color:'#1f1b24',marginTop:60}}>20.3<span style={{fontSize:90}}>歳</span></div></div>;})}
    <div style={{...big,position:'absolute',left:900,top:390,fontSize:150,transform:`scale(${pop(f,b+16)})`,color:YEL}}>＝</div>
    <Src t="相模ゴム工業「ニッポンのセックス」2013年版・2018年版"/></>;}
  case 2:{const t1=subAt(2,0)+Math.round(n*0.32),g=f<t1?Math.round(cl(f,14,50,0,26)):Math.round(cl(f,t1,t1+40,26,34));const y=f<t1?'2015':'2021';
    return <>
    <Year y={y} f={f<t1?f:f-t1+2}/>
    <div style={{...lab,position:'absolute',left:340,top:140,fontSize:50}}>30代前半・独身の男性 100人</div>
    <Grid n={g} f={f}/>
    <div style={{position:'absolute',left:1110,top:300,width:640,textAlign:'center'}}>
      <div style={{...lab,fontSize:52,color:'#d6dbe4'}}>まだ経験なし</div>
      <div style={{...big,fontSize:240,lineHeight:1.1}}>{g}<span style={{fontSize:110}}>人</span></div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:64,color:'#15131a',background:YEL,display:'inline-block',padding:'4px 26px',borderRadius:12,transform:`scale(${f<t1?pop(f,52):pop(f,t1+42)})`}}>{f<t1?'4人に1人':'3人に1人'}</div></div>
    <Src t="国立社会保障・人口問題研究所「出生動向基本調査」2015・2021"/></>;}
  case 3:{const g=Math.round(cl(f,6,46,34,41));return <>
    <Year y="2025" f={f}/>
    <div style={{...lab,position:'absolute',left:340,top:140,fontSize:50}}>30代前半・独身の男性 100人</div>
    <Grid n={g} f={30}/>
    <div style={{position:'absolute',left:1110,top:320,width:640,textAlign:'center'}}>
      <div style={{...lab,fontSize:52,color:'#ffd0cc'}}>まだ経験なし</div>
      <div style={{...big,fontSize:200,lineHeight:1.2,whiteSpace:'nowrap',color:'#ffb3ab',transform:`scale(${pop(f,40)})`}}>4割超</div></div>
    <Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」2025"/></>;}
  case 4:{const gr=cl(f,6,50);const q=subAt(4,2);const dim=1-0.65*cl(f,q,q+8);return <>
    <div style={{position:'absolute',opacity:dim,left:170,top:190,width:700,height:620,background:'rgba(255,255,255,.07)',borderRadius:20}}>
      <div style={{...lab,fontSize:44,textAlign:'center',marginTop:18}}>経験なし（30代前半の独身男性）</div>
      {[[2015,25.6],[2021,33.6],[2025,41]].map(([y,v],k)=><div key={k} style={{position:'absolute',left:90+k*200,bottom:70,width:130,height:v*10*gr*cl(f,k*8,k*8+24),background:k===2?'#ff8a80':'#9aa0aa',borderRadius:'10px 10px 0 0'}}>
        <div style={{...lab,position:'absolute',top:-62,left:-30,right:-30,textAlign:'center',fontSize:44}}>{k===2?'4割超':v+'%'}</div>
        <div style={{position:'absolute',bottom:-56,left:-20,right:-20,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>{y}</div></div>)}</div>
    <div style={{position:'absolute',opacity:dim,left:1050,top:190,width:700,height:620,background:'rgba(255,255,255,.07)',borderRadius:20}}>
      <div style={{...lab,fontSize:44,textAlign:'center',marginTop:18}}>初体験の平均年齢</div>
      <svg style={{position:'absolute',left:0,top:0}} width={700} height={620}><line x1={80} y1={330} x2={80+540*cl(f,20,70)} y2={330} stroke={YEL} strokeWidth={14} strokeLinecap="round"/>
        {[0,1].map(k=><circle key={k} cx={140+k*420} cy={330} r={22*pop(f,30+k*25)} fill={YEL} stroke="#15131a" strokeWidth={5}/>)}</svg>
      {[0,1].map(k=><div key={k} style={{position:'absolute',left:60+k*420,top:380,width:160,textAlign:'center',opacity:cl(f,30+k*25,40+k*25)}}>
        <div style={{...lab,fontSize:50,color:YEL}}>20.3歳</div><div style={{fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>{k?2018:2013}</div></div>)}</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:330,textAlign:'center',fontSize:230,color:RED,transform:`scale(${pop(f,q)}) rotate(-4deg)`}}>なぜ？</div></>;}
  case 5: case 6: case 7:{const ph=i;return <>
    <Platform ph={ph} f={f} n={n}/>
    {ph>=6&&<AgeBoard f={f} ph={ph}/>}
    {ph===5&&<div style={{position:'absolute',left:50,top:50,opacity:cl(f,subAt(5,1),subAt(5,1)+10)}}><span style={{fontFamily:SANS,fontWeight:900,fontSize:52,color:'#fff',background:'rgba(30,30,40,.78)',padding:'8px 24px',borderRadius:12}}>まだ経験していない人たち</span></div>}
    {ph===7&&(()=>{const rem=PEOPLE.filter(q=>q.board<0);const cam=K.camMix([0.5,3.8,9.4],[-1.0,4.4,10.6],f/n);return <>
      {rem.map((q,k)=>{const [x,y]=K.proj3(cam,[0,1.0,0.4],36,[q.x,1.95,q.z]);if(x<480)return null;return <div key={k} style={{...lab,position:'absolute',left:x-22,top:y-60,fontSize:64,color:YEL,transform:`scale(${pop(f,subAt(7,0)+40+k*4)})`}}>？</div>;})}
      <div style={{position:'absolute',left:0,right:0,top:820,textAlign:'center',transform:`scale(${pop(f,95)})`}}><span style={{fontFamily:SANS,fontWeight:900,fontSize:58,color:'#fff',background:'rgba(200,40,40,.92)',padding:'8px 30px',borderRadius:14}}>ホームに残った人は、平均に入らない</span></div></>;})()}
    </>;}
  case 8:{const hi=['11','12','13','14','26','27','28','29'];const VB=[445,372,250,142],S=6,X0=210,Y0=40;const P=(x:number,y:number)=>[X0+(x-VB[0])*S,Y0+(y-VB[1])*S];const z=1+0.06*f/n;
    const [tx,ty]=P(629.7,427.1),[ox,oy]=P(512,472);return <>
    <div style={{position:'absolute',left:0,top:0,width:1920,height:1080,transform:`scale(${z})`,transformOrigin:'50% 45%'}}>
    <svg style={{position:'absolute',left:X0,top:Y0}} width={VB[2]*S} height={VB[3]*S} viewBox={VB.join(' ')}>
      {Object.keys(PREF).map(k=><path key={k} d={PREF[k]} fill={hi.includes(k)&&f>24?`rgba(255,90,78,${0.55+0.4*Math.sin(f/7)})`:'#efe6d6'} stroke="#5b5348" strokeWidth={0.25}/>)}</svg>
    {[[tx,ty,'東京'],[ox,oy,'大阪・奈良']].map(([x,y,t]:any,k)=><div key={k} style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-100%) scale(${pop(f,30+k*14)})`,textAlign:'center'}}>
      <div style={{...big,fontSize:150,color:YEL,lineHeight:1}}>？</div></div>)}</div>
    <div style={{...lab,position:'absolute',left:60,top:60,fontSize:66,lineHeight:1.3,opacity:cl(f,0,12)}}>いちばん<br/>遅いのは？</div></>;}
  case 9:{const a=cl(f,30,60);return <>
    <Pic x={470} y={820} h={480} c={BLUE} s={pop(f,4)}/>
    <Pic x={1450} y={820} h={480} c={PINK} female s={pop(f,12)}/>
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}>
      <g opacity={a}><line x1={690} y1={720-260*a} x2={690} y2={720} stroke={BLUE} strokeWidth={26}/><polygon points={`650,${720-260*a} 730,${720-260*a} 690,${650-260*a}`} fill={BLUE}/>
      <line x1={1230} y1={380} x2={1230} y2={380+260*a} stroke={PINK} strokeWidth={26}/><polygon points={`1190,${380+260*a} 1270,${380+260*a} 1230,${450+260*a}`} fill={PINK}/></g></svg>
    <div style={{position:'absolute',left:760,top:300,width:400,height:420,background:CREAM,borderRadius:20,boxShadow:'0 14px 0 rgba(0,0,0,.25)',textAlign:'center',transform:`scale(${pop(f,subAt(9,2))}) rotate(-2deg)`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:50,color:'#fff',background:'#3d3550',borderRadius:'20px 20px 0 0',padding:'12px 0'}}>ある条件</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:220,color:RED,lineHeight:1.4}}>？</div></div>
    <div style={{...lab,position:'absolute',left:340,top:170,fontSize:60,color:'#cfe2ff'}}>男</div><div style={{...lab,position:'absolute',left:1420,top:170,fontSize:60,color:'#ffd3e2'}}>女</div></>;}
  case 10:{const t2=subAt(10,1);const which=f<t2?-1:Math.floor((f-t2)/22)%2;return <>
    <JMap hi={[]} f={f} x={1150} y={60} s={0.92} pulse={false} o={0.35}/>
    <div style={{...lab,position:'absolute',left:140,top:150,fontSize:80,opacity:cl(f,0,12)}}>予想を1つ</div>
    <div style={{...lab,position:'absolute',left:140,top:290,fontSize:64,opacity:cl(f,t2-6,t2+6)}}>あなたの住む県は？</div>
    {['早いほう','遅いほう'].map((s,k)=><div key={k} style={{position:'absolute',left:140+k*520,top:500,width:460,height:200,borderRadius:28,background:k?'#4f8fdc':'#f08a3c',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:84,color:'#fff',boxShadow:which===k?'0 0 0 10px #fff, 0 16px 0 rgba(0,0,0,.3)':'0 16px 0 rgba(0,0,0,.3)',transform:`scale(${pop(f,t2+k*6)*(which===k?1.07:1)})`}}>{s}</div>)}
    </>;}
  case 11:{const m=0;const cx=960+(1600-960)*m,cy=520+(60-520)*m,sc=1-0.62*m;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:200,textAlign:'center',fontSize:66,opacity:cl(f,0,10)*(1-m)}}>平均にだまされないためのネタバレ</div>
    <div style={{position:'absolute',left:cx,top:cy,transform:`translate(-50%,-50%) scale(${sc})`,display:'flex',gap:40}}>
      {Array.from({length:5},(_,k)=><div key={k} style={{width:190,height:190,borderRadius:'50%',border:`12px solid ${YEL}`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SERIF,fontWeight:900,fontSize:110,color:YEL,transform:`scale(${pop(f,10+k*6)})`}}>{k+1}</div>)}</div>
    <Hud n={0} f={f} at={100}/></>;}
  case 12:{const docs=[['出生動向基本調査','国立社会保障・人口問題研究所','#5c7fb0'],['青少年の性行動全国調査','1974年から50年','#8a6aa8'],['東京大学の研究','2019年・BMC Public Health','#4f9a7c']];const out=io(f,n-95,n-70);return <>
    <Hud n={0} f={30}/>
    {docs.map((d,k)=>{const at=subAt(12,0)+[0,38,92][k];return <div key={k} style={{position:'absolute',left:110+k*580,top:290-out*700,width:540,height:340,opacity:1-cl(f,n-95,n-80),transform:`scale(${pop(f,at)}) rotate(${(k-1)*3}deg)`,background:CREAM,borderRadius:18,boxShadow:'0 14px 0 rgba(0,0,0,.25)'}}>
      <div style={{height:24,background:d[2],borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:42,color:'#1f1b24',padding:'44px 30px 12px',whiteSpace:'nowrap'}}>{d[0]}</div>
      <div style={{fontFamily:SANS,fontWeight:700,fontSize:30,color:'#555',padding:'0 30px'}}>{d[1]}</div></div>;})}
    <div style={{position:'absolute',left:0,right:0,top:300,textAlign:'center',opacity:cl(f,n-82,n-66),transform:`scale(${0.9+0.1*out})`}}>
      <div style={{...big,fontSize:150,lineHeight:1.25}}>初体験の年齢を、</div><div style={{...big,fontSize:190,color:RED,lineHeight:1.2}}>ネタバレ</div></div></>;}
  }return <S2 i={i} f={f}/>;};

export const Ep23:React.FC=()=>{const F=useCurrentFrame();let i=0;while(i<T.length-1&&F>=START[i+1])i++;const f=F-START[i];
  return <AbsoluteFill style={{background:'#111'}}>
    {(i<5||i>7)&&!IS3D(i)?<Back c={i<13?BG[i]:BG2(i)} f={F} seed={i}/>:null}
    <Enter i={i} f={f}><Scene i={i} f={f}/></Enter>
    <Sub i={i} f={f}/>
  </AbsoluteFill>;};
