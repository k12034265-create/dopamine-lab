// 25話「あなたの「普通」をネタバレ」。比喩＝普通のふるい（100人の列に6つのふるい）。冒頭は1950年の空軍の格納庫。
// 字幕は関心チャンネル式（灰色帯・黒字）。男＝青・女＝ピンク。効果音なし。数字の出典は episodes/25_futsuu/script.py 先頭。
import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate,Easing,OffthreadVideo,Img,staticFile} from 'remotion';
import * as K from './DKit';
import tl from './tl.json';

export const T:any=tl;
export const FPS=30;
export const START:number[]=T.map((_:any,i:number)=>T.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
export const TOTAL:number=T.reduce((a:number,x:any)=>a+x.frames,0);
const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
const SERIF='"Noto Sans CJK JP","Hiragino Sans",sans-serif'; // KOH指定：明朝は使わず全部 Noto Sans CJK JP
const BLUE='#4f8fdc', PINK='#ec7aa4', RED='#ff5a4e', YEL='#ffd25a', CREAM='#f6efe2', GREEN='#5fbf8f', NAVY='#22305a', GOLD='#d9b35a';
const cl=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
const io=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const pop=(f:number,at:number)=>interpolate(f,[at,at+7,at+12],[0,1.06,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const subAt=(i:number,k:number)=>Math.round((T[i].subs[Math.min(k,T[i].subs.length-1)]?.[0]??0)*FPS);
const big:any={fontFamily:SERIF,fontWeight:900,color:'#fff',WebkitTextStroke:'12px #15131a',paintOrder:'stroke fill',textShadow:'0 8px 0 rgba(0,0,0,.25)'};
const lab:any={fontFamily:SANS,fontWeight:900,color:'#fff',WebkitTextStroke:'7px #15131a',paintOrder:'stroke fill'};
const card:any={background:CREAM,borderRadius:18,boxShadow:'0 14px 0 rgba(0,0,0,.25)'};
const chip=(c:string,fg='#fff'):any=>({fontFamily:SANS,fontWeight:900,color:fg,background:c,padding:'6px 24px',borderRadius:12,display:'inline-block',whiteSpace:'nowrap'});
const man=(v:number)=>v>=10000?`${Math.floor(v/10000)}億${v%10000?Math.round(v%10000)+'万':''}`:`${Math.round(v).toLocaleString('ja-JP')}万`;
function shade(hex:string,a:number){const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return `rgb(${r},${g},${b})`;}

// ---------- 背景 ----------
const CH:[number,string][]= [[0,'#1f2b45'],[11,'#203a4a'],[25,'#3a2a3f'],[39,'#1d3b33'],[58,'#41263a'],[67,'#24304a'],[76,'#3b3222'],[90,'#1c2d44']];
const bgOf=(i:number)=>{let c=CH[0][1];for(const [s,col] of CH)if(i>=s)c=col;return shade(c,(i%3)*0.05);};
const Back:React.FC<{c:string;f:number;seed:number}>=({c,f,seed})=>{const cx=50+Math.sin((f+seed*40)/90)*8, cy=42+Math.cos((f+seed*30)/110)*6;
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at ${cx}% ${cy}%, ${c} 0%, ${shade(c,-0.55)} 85%)`}}>
    {Array.from({length:22},(_,k)=>{const r=Math.abs(Math.sin(k*91.7+seed))%1,q=Math.abs(Math.sin(k*13.3+seed*7))%1;
      const x=(r*1920+f*(0.4+q*0.6))%1980-30,y=(q*1000+Math.sin((f+k*20)/60)*20)%1000;
      return <div key={k} style={{position:'absolute',left:x,top:y,width:6+q*14,height:6+q*14,borderRadius:'50%',border:'2px solid rgba(255,214,110,.13)'}}/>;})}
  </AbsoluteFill>;};

// ---------- ピクト ----------
const Pic:React.FC<any>=({x,y,h=90,c=BLUE,o=1,s=1,female=false})=><svg style={{position:'absolute',left:x-h*0.3,top:y-h,opacity:o,transform:`scale(${s})`,transformOrigin:'50% 100%'}} width={h*0.6} height={h} viewBox="0 0 60 100">
  <circle cx="30" cy="15" r="12" fill={c}/>
  {female?<path d="M30 30 C18 30 16 38 14 48 L9 72 L22 72 L22 98 L28 98 L28 74 L32 74 L32 98 L38 98 L38 72 L51 72 L46 48 C44 38 42 30 30 30 Z" fill={c}/>
   :<path d="M16 32 Q30 28 44 32 Q49 34 49 42 L49 66 L42 66 L42 98 L33 98 L33 70 L27 70 L27 98 L18 98 L18 66 L11 66 L11 42 Q11 34 16 32 Z" fill={c}/>}
</svg>;
const HouseIcon:React.FC<any>=({x,y,w=80,c='#f3e3c3',roof='#c9774e',o=1,s=1,dark=false})=><svg style={{position:'absolute',left:x-w/2,top:y-w,opacity:o,transform:`scale(${s})`,transformOrigin:'50% 100%'}} width={w} height={w} viewBox="0 0 100 100">
  <polygon points="8,48 50,10 92,48" fill={dark?'#555a66':roof}/><rect x="18" y="46" width="64" height="52" fill={dark?'#6d7280':c}/><rect x="42" y="66" width="16" height="32" fill={dark?'#3f434d':'#8a5f4a'}/>
  <rect x="24" y="56" width="13" height="12" fill={dark?'#3f434d':'#ffe9a8'}/><rect x="63" y="56" width="13" height="12" fill={dark?'#3f434d':'#ffe9a8'}/></svg>;

// ---------- 通帳 ----------
const Passbook:React.FC<{x:number;y:number;s?:number;name?:string;c?:string;bal?:number|null;f:number;at?:number;empty?:boolean;note?:string;rot?:number;o?:number}>=({x,y,s=1,name,c=NAVY,bal,f,at=0,empty=false,note,rot=0,o=1})=>{
  const k=pop(f,at);return <div style={{position:'absolute',left:x,top:y,width:360,height:250,opacity:o,transform:`translate(-50%,-50%) scale(${k*s}) rotate(${rot}deg)`}}>
  <div style={{position:'absolute',left:0,top:0,width:360,height:250,borderRadius:14,background:empty?'#8d919a':c,boxShadow:'0 12px 0 rgba(0,0,0,.28)'}}>
    <div style={{position:'absolute',left:0,right:0,top:24,height:6,background:empty?'#b9bcc4':GOLD}}/>
    <div style={{position:'absolute',left:28,top:46,fontFamily:SERIF,fontWeight:900,fontSize:44,color:empty?'#e7e7ea':'#f6e7c0',letterSpacing:6}}>普通預金通帳</div>
    {name&&<div style={{position:'absolute',left:28,top:112,fontFamily:SANS,fontWeight:900,fontSize:34,color:'#fff'}}>{name}</div>}
    <div style={{position:'absolute',left:20,right:20,bottom:18,height:66,background:'rgba(255,255,255,.93)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'flex-end',paddingRight:18,gap:10}}>
      <span style={{fontFamily:SANS,fontWeight:700,fontSize:24,color:'#666'}}>残高</span>
      <span style={{fontFamily:SANS,fontWeight:900,fontSize:46,color:empty||bal===0?RED:'#1f1b24'}}>{bal==null?'？':bal===0?'0円':man(bal)+'円'}</span></div></div>
  {note&&<div style={{...lab,position:'absolute',left:-100,right:-100,top:264,textAlign:'center',fontSize:40}}>{note}</div>}
</div>;};
// 3人
const PEOPLE=[{n:'ハナさん',sub:'年収300万・会社員',c:PINK,f:true},{n:'タケシさん夫婦',sub:'年収500万＋専業主婦',c:'#8a6aa8',f:false},{n:'ケンさん',sub:'自営業',c:BLUE,f:false}];
const PersonCard:React.FC<{k:number;x:number;y:number;f:number;at:number;s?:number;hi?:boolean;dim?:boolean}>=({k,x,y,f,at,s=1,hi,dim})=>{const p=PEOPLE[k];return <div style={{position:'absolute',left:x-200,top:y,width:400,height:470,...card,opacity:dim?0.45:1,transform:`scale(${pop(f,at)*s})`,boxShadow:hi?`0 0 0 10px ${YEL}, 0 14px 0 rgba(0,0,0,.25)`:card.boxShadow}}>
  <div style={{height:24,background:p.c,borderRadius:'18px 18px 0 0'}}/>
  {k===1?<><Pic x={150} y={300} h={230} c={BLUE}/><Pic x={250} y={300} h={210} c={PINK} female/></>:<Pic x={200} y={300} h={240} c={p.c} female={p.f}/>}
  <div style={{position:'absolute',left:0,right:0,top:320,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:46,color:'#1f1b24'}}>{p.n}</div>
  <div style={{position:'absolute',left:0,right:0,top:388,textAlign:'center',fontFamily:SANS,fontWeight:700,fontSize:32,color:'#555'}}>{p.sub}</div></div>;};

// ---------- 共通 ----------
const Sub:React.FC<{i:number;f:number}>=({i,f})=>{const t=f/FPS;const L=T[i].subs;let s=L[0];for(const x of L)if(x[0]<=t)s=x;
  return <div style={{position:'absolute',left:0,right:0,bottom:0,height:132,background:'rgba(222,222,222,.94)',borderTop:'3px solid rgba(0,0,0,.12)',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div style={{fontFamily:SANS,fontWeight:700,fontSize:s[2].length>34?42:50,color:'#111',letterSpacing:1,textAlign:'center',lineHeight:1.25,padding:'0 60px'}}>{s[2].replace(/([？！])。$/,'$1')}</div></div>;};
const Src:React.FC<{t:string;light?:boolean}>=({t,light})=><div style={{position:'absolute',left:30,bottom:146,fontFamily:SANS,fontWeight:500,fontSize:22,color:light?'rgba(30,30,30,.8)':'rgba(255,255,255,.82)',background:light?'rgba(255,255,255,.6)':'rgba(10,10,14,.5)',padding:'4px 12px',borderRadius:6}}>出典：{t}</div>;
const Hud:React.FC<{n:number;f:number;at?:number}>=({n,f,at=0})=><div style={{position:'absolute',right:34,top:30,opacity:cl(f,at,at+10),display:'flex',alignItems:'center',gap:12,background:'rgba(15,15,20,.72)',padding:'10px 18px',borderRadius:12}}>
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>ネタバレ</span>
  {Array.from({length:5},(_,k)=><div key={k} style={{width:30,height:30,borderRadius:'50%',border:`4px solid ${YEL}`,background:k<n?YEL:'transparent'}}/>)}
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:YEL}}>{n}/5</span></div>;
const Enter:React.FC<{i:number;f:number;children:any}>=({i,f,children})=>{const z=1+0.02*(f/(T[i].frames));
  return <AbsoluteFill style={{transform:`scale(${z})`}}>{children}</AbsoluteFill>;};
const Clip:React.FC<{src:string;f:number;n:number;rate?:number;z0?:number;z1?:number;ox?:string}>=({src,f,n,rate=1,z0=1.0,z1=1.08,ox='50% 50%'})=>
  <AbsoluteFill style={{overflow:'hidden'}}><OffthreadVideo src={staticFile('ft/'+src)} muted playbackRate={rate} style={{width:1920,height:1080,objectFit:'cover',transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox}}/></AbsoluteFill>;
const Photo:React.FC<{src:string;f:number;n:number;z0?:number;z1?:number;ox?:string;dim?:number;op?:string}>=({src,f,n,z0=1.02,z1=1.1,ox='50% 50%',dim=0,op='50% 50%'})=>
  <AbsoluteFill style={{overflow:'hidden'}}><Img src={staticFile('ft/'+src)} style={{width:1920,height:1080,objectFit:'cover',objectPosition:op,transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox,filter:`brightness(${0.95-dim})`}}/></AbsoluteFill>;
const Shade:React.FC<{o?:number;side?:string}>=({o=0.55,side})=><AbsoluteFill style={{background:side==='left'?`linear-gradient(90deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 62%)`:side==='top'?`linear-gradient(180deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 45%)`:`rgba(0,0,0,${o})`}}/>;
const Label:React.FC<{t:string;x:number;y:number;f:number;at:number;c?:string;fs?:number;fg?:string}>=({t,x,y,f,at,c='rgba(30,30,40,.85)',fs=52,fg='#fff'})=><div style={{position:'absolute',left:x,top:y,transform:`scale(${pop(f,at)})`,transformOrigin:'0 0'}}><span style={{...chip(c,fg),fontSize:fs}}>{t}</span></div>;
const Doc:React.FC<{t:string;s:string;c:string;f:number;at?:number;x?:number;y?:number;w?:number;rot?:number}>=({t,s,c,f,at=2,x=560,y=250,w=800,rot=-1.5})=><div style={{position:'absolute',left:x,top:y,width:w,...card,transform:`scale(${pop(f,at)}) rotate(${rot}deg)`}}>
  <div style={{height:28,background:c,borderRadius:'18px 18px 0 0'}}/>
  <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#1f1b24',padding:'36px 40px 10px',lineHeight:1.2}}>{t}</div>
  <div style={{fontFamily:SANS,fontWeight:700,fontSize:34,color:'#555',padding:'0 40px 36px',lineHeight:1.35}}>{s}</div></div>;
const ChapCard:React.FC<{no:number;title:string;f:number}>=({no,title,f})=><>
  <div style={{position:'absolute',left:0,right:0,top:170,textAlign:'center',transform:`scale(${pop(f,2)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:54}}>第{no}章</span></div>
  <div style={{...big,position:'absolute',left:0,right:0,top:290,textAlign:'center',fontSize:title.length>13?100:118,lineHeight:1.25,opacity:cl(f,6,18),transform:`translateY(${(1-cl(f,6,20))*40}px)`}}>{title}</div>
  {[0,1,2].map(k=><Passbook key={k} x={660+k*300} y={760} s={0.62} c={[PINK,'#8a6aa8',BLUE][k]} f={f} at={10+k*4} bal={null} rot={(k-1)*4}/>)}</>;
const NetaCard:React.FC<{no:number;text:string;f:number;n:number}>=({no,text,f,n})=>{const fly=io(f,n-34,n-8);return <>
  <div style={{position:'absolute',left:240,top:200,width:1440,height:560,...card,background:'#fffaf0',transform:`translate(${fly*560}px,${-fly*300}px) scale(${pop(f,4)*(1-0.75*fly)}) rotate(${-2+fly*6}deg)`,opacity:1-cl(f,n-12,n-4)}}>
    <div style={{position:'absolute',left:-36,top:-36,width:150,height:150,borderRadius:'50%',background:YEL,border:'8px solid #15131a',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SERIF,fontWeight:900,fontSize:96,color:'#15131a'}}>{no}</div>
    <div style={{fontFamily:SANS,fontWeight:900,fontSize:50,color:'#8a5a2a',textAlign:'center',marginTop:56}}>{no}つ目のネタバレ</div>
    <div style={{fontFamily:SERIF,fontWeight:900,fontSize:(()=>{const m=Math.max(...text.split('|').map(t=>t.length));return m<=12?100:m<=16?88:76;})(),color:'#1f1b24',textAlign:'center',lineHeight:1.35,padding:'40px 70px 0'}}>{text.split('|').map((t,k)=><div key={k}>{t}</div>)}</div></div>
  <Hud n={f>n-8?no:no-1} f={30}/></>;};
// 縦棒
type Bar={l:string;v:number;c:string;t?:string;at?:number;sub?:string};
const VBars:React.FC<{items:Bar[];max:number;f:number;x?:number;y?:number;w?:number;h?:number;bw?:number;title?:string;unit?:string;fs?:number}>=({items,max,f,x=360,y=220,w=1200,h=560,bw=170,title,unit='%',fs=66})=>{const gap=w/items.length;return <div style={{position:'absolute',left:x,top:y,width:w,height:h}}>
  {title&&<div style={{...lab,position:'absolute',left:-200,right:-200,top:-96,textAlign:'center',fontSize:52}}>{title}</div>}
  <div style={{position:'absolute',left:-20,right:-20,bottom:0,height:6,background:'rgba(255,255,255,.6)'}}/>
  {items.map((b,k)=>{const at=b.at??k*8;const g=cl(f,at,at+24);const hh=h*0.86*b.v/max*g;return <div key={k} style={{position:'absolute',left:gap*k+(gap-bw)/2,bottom:0,width:bw,height:hh,background:b.c,borderRadius:'12px 12px 0 0'}}>
    <div style={{...lab,position:'absolute',left:-100,right:-100,top:-fs-16,textAlign:'center',fontSize:fs,opacity:g,whiteSpace:'nowrap'}}>{b.t??(b.v+unit)}</div>
    <div style={{position:'absolute',left:-90,right:-90,bottom:-62,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:38,color:CREAM,opacity:cl(f,at,at+8),whiteSpace:'nowrap'}}>{b.l}</div>
    {b.sub&&<div style={{position:'absolute',left:-90,right:-90,bottom:-104,textAlign:'center',fontFamily:SANS,fontWeight:700,fontSize:30,color:'rgba(255,255,255,.7)'}}>{b.sub}</div>}</div>;})}
</div>;};
// 100人の格子
const Grid:React.FC<{n:number;f:number;x?:number;y?:number;gap?:number;h?:number;c?:string;hc?:string;female?:boolean;at?:number}>=({n,f,x=360,y=228,gap=60,h=52,c='#9aa0aa',hc=BLUE,female=false,at=0})=><>
  {Array.from({length:100},(_,k)=>{const r=Math.floor(k/10),cc=k%10;const on=k<n&&f>at+20+k*0.4;const ap=cl(f,r*1.2,r*1.2+10);
    return <Pic key={k} x={x+cc*gap} y={y+r*gap+h} h={h} c={on?hc:c} female={female} o={ap} s={0.7+0.3*ap}/>;})}
</>;
// 電卓
const Calc:React.FC<{x:number;y:number;s?:number;disp:string;f:number;at?:number;press?:number}>=({x,y,s=1,disp,f,at=0,press=-1})=><div style={{position:'absolute',left:x,top:y,width:420,height:600,borderRadius:34,background:'#2b2f3a',boxShadow:'0 16px 0 rgba(0,0,0,.3)',transform:`scale(${pop(f,at)*s})`,transformOrigin:'50% 50%'}}>
  <div style={{position:'absolute',left:30,right:30,top:34,height:120,borderRadius:14,background:'#cfe3c4',display:'flex',alignItems:'center',justifyContent:'flex-end',padding:'0 22px',fontFamily:'"DejaVu Sans Mono",monospace',fontWeight:700,fontSize:disp.length>9?44:60,color:'#1d2a18',whiteSpace:'nowrap'}}>{disp}</div>
  {Array.from({length:16},(_,k)=>{const r=Math.floor(k/4),c=k%4;const lbl=['7','8','9','÷','4','5','6','×','1','2','3','－','0','.','＝','＋'][k];return <div key={k} style={{position:'absolute',left:30+c*92,top:190+r*98,width:80,height:80,borderRadius:16,background:c===3||k===14?'#e9963e':'#4a5060',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:40,color:'#fff',transform:`scale(${press===k?0.88:1})`}}>{lbl}</div>;})}</div>;
// 式カード
const Formula:React.FC<{f:number;at?:number;y?:number;s?:number;hiA?:boolean}>=({f,at=0,y=300,s=1,hiA})=><div style={{position:'absolute',left:0,right:0,top:y,display:'flex',justifyContent:'center',transform:`scale(${pop(f,at)*s})`}}>
  <div style={{background:'#1f3a2c',border:'14px solid #8a5f3a',borderRadius:18,padding:'40px 60px',boxShadow:'0 14px 0 rgba(0,0,0,.3)',fontFamily:SANS,fontWeight:900,fontSize:84,color:'#f4f1e6',whiteSpace:'nowrap'}}>
    <span style={{color:hiA?YEL:'#f4f1e6'}}>年収</span> × <span style={{color:YEL}}>0.22</span> ＋ <span style={{color:'#9fe0b8'}}>85万円</span>
    <div style={{fontSize:56,color:'#d7e4da',marginTop:16,textAlign:'center'}}>＝ 1年にもらえる年金（目安）</div></div></div>;
// 年齢の目盛り 65〜95
const AX=(a:number)=>200+(a-65)*50;
const AgeRuler:React.FC<{f:number;y?:number;at?:number}>=({f,y=640,at=0})=><>
  <div style={{position:'absolute',left:AX(65),top:y,width:(AX(95)-AX(65))*cl(f,at,at+20),height:10,background:CREAM,borderRadius:5}}/>
  {[65,70,75,80,85,90,95].map(a=><div key={a} style={{position:'absolute',left:AX(a)-60,top:y+24,width:120,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:38,color:a===90?YEL:CREAM,opacity:cl(f,at+(a-65)/2,at+(a-65)/2+8)}}>{a}歳</div>)}</>;
// 3D 共通の視点
const Stage3D:React.FC<any>=({children,cam,look=[0,1,0],mood='day',fov=34})=><K.DStage cam={cam} look={look} fov={fov} mood={mood} area={12}>{children}</K.DStage>;


// ---------- 25話の部品 ----------
const OLIVE='#7f8b5c';
const BG25=['#22303f','#2a2d45','#3a2a3f','#3b2424','#1f2b45','#1d3b33','#24304a','#3b3222','#2f2440','#203a4a','#41263a','#1c2d44'];
const bg25=(i:number)=>BG25[i%BG25.length];
// 格納庫（3D）
const Plane3D:React.FC<{p:number[];prop:number}>=({p,prop})=><K.G p={p} rot={-0.35}>
  <K.Cy p={[0,1.3,0]} r1={0.55} r2={0.32} h={5.2} r={[Math.PI/2,0,0]} c="#c3ccd4" rough={0.4} metal={0.3}/>
  <K.Sp p={[0,1.3,2.6]} r={0.56} s={[1,1,0.6]} c="#c3ccd4" rough={0.4}/>
  <K.Cone p={[0,1.3,3.0]} r={0.16} h={0.4} rot={[Math.PI/2,0,0]} c="#d9604f"/>
  <K.G p={[0,1.3,3.12]} rz={prop}><K.B p={[0,0,0]} s={[0.12,2.0,0.05]} c="#3b3a40"/></K.G>
  <K.B p={[0,1.05,0.8]} s={[6.4,0.12,1.2]} c="#b5bfc8" rough={0.45}/>
  <K.B p={[0,1.45,-2.3]} s={[2.4,0.08,0.7]} c="#b5bfc8"/><K.B p={[0,1.95,-2.35]} s={[0.08,1.0,0.7]} c="#b5bfc8"/>
  <K.Sp p={[0,1.82,1.1]} r={0.36} s={[0.8,0.6,1.3]} c="#8fb3c9" rough={0.15}/>
  <K.B p={[0,1.3,0.2]} s={[1.14,0.08,0.08]} c="#d9604f"/>
  {[-1,1].map(k=><React.Fragment key={k}><K.Cy p={[k*1.0,0.55,1.0]} r1={0.04} h={0.9} c="#4b4a52"/><K.Cy p={[k*1.0,0.18,1.0]} r1={0.18} h={0.12} r={[0,0,Math.PI/2]} c="#2b2a30"/></React.Fragment>)}
  <K.Blob p={[0,0,0]} s={[2.6,2.0]} o={0.7}/></K.G>;
const PILOTS=Array.from({length:21},(_,k)=>({x:-3.6+(k%7)*1.2,z:0.9+Math.floor(k/7)*1.3,ord:(k*7+3)%21}));
const Hangar:React.FC<{f:number;vanish?:number;fast?:boolean;vary?:boolean}>=({f,vanish=-1,fast=false,vary=false})=><>
  <K.BaseBoard w={16} d={11} kind="stone"/>
  <K.B p={[-6,3,-4.6]} s={[4,6,0.3]} c="#9aa49a"/><K.B p={[6,3,-4.6]} s={[4,6,0.3]} c="#9aa49a"/><K.B p={[0,5.4,-4.6]} s={[8,1.2,0.3]} c="#8a948a"/>
  {[-6,-2,2,6].map(x=><K.B key={x} p={[x,6.1,0]} s={[0.25,0.25,9.6]} c="#5b6066"/>)}
  {[-3,0,3].map(z=><K.B key={z} p={[0,6.1,z]} s={[16,0.2,0.2]} c="#5b6066"/>)}
  {[-8,8].map(x=><K.B key={x} p={[x,3,0]} s={[0.3,6,9.4]} c="#a3ab9f"/>)}
  <Plane3D p={[0.6,0,-2.2]} prop={f*0.06}/>
  {PILOTS.map((d,k)=>{const st=fast?1.2:4,du=fast?10:16;const t=vanish<0?1:1-io(f,vanish+d.ord*st,vanish+d.ord*st+du);if(t<=0.01)return null;
    return <K.G key={k} p={[d.x,0,d.z]} s={t*(vary?0.88+((k*7)%5)*0.03:1)}><K.Doll kind="m" body={OLIVE} hair="#3a2a1e" base={false}/><K.Blob s={[0.45,0.45]} o={0.8}/></K.G>;})}
</>;
// ふるい（3D）
const Sieve3D:React.FC<{f:number;n?:number}>=({f,n=24})=>{const R=2.8,Y=1.7;return <>
  <K.BaseBoard w={14} d={10} kind="wood"/>
  <K.Tor p={[0,Y,0]} r={R} t={0.14} rot={[Math.PI/2,0,0]} c="#c49565" rough={0.7}/>
  <K.Cy p={[0,Y-0.12,0]} r1={R+0.08} r2={R+0.02} h={0.26} c="#d4a879" seg={48} o={0.95}/>
  {Array.from({length:13},(_,k)=>{const x=-R+0.3+k*(2*R-0.6)/12;const L=2*Math.sqrt(R*R-x*x);return <React.Fragment key={k}><K.B p={[x,Y,0]} s={[0.035,0.035,L]} c="#6b6f78" rad={0} metal={0.4}/><K.B p={[0,Y,x]} s={[L,0.035,0.035]} c="#6b6f78" rad={0} metal={0.4}/></React.Fragment>;})}
  {[0,1,2,3].map(k=>{const a=k*Math.PI/2+Math.PI/4;return <K.Cy key={k} p={[Math.cos(a)*R*0.92,Y/2,Math.sin(a)*R*0.92]} r1={0.08} h={Y} c="#b0804f"/>;})}
  {n>0&&<K.Crowd p={[0,Y+0.02,-1.5]} n={n} cols={6} gap={0.74} f={f} seed={3}/>}
  {Array.from({length:n>4?5:1},(_,k)=>{const t0=8+k*16;const t=cl(f,t0,t0+30);const g=t*t;const lie=cl(f,t0+30,t0+40);
    const y=t<1?(Y+0.02)-g*(Y+0.02):0.12*lie;
    return <K.G key={k} p={[-1.6+k*0.8,y,1.5+(k%2)*0.5]} s={0.6} rx={-lie*Math.PI/2}><K.Doll kind={k%2?'w':'m'} body={k%2?PINK:BLUE} base={false} face={t>0?'surprise':undefined}/></K.G>;})}
</>;};
const Piggy:React.FC<{x:number;y:number;c:string;s?:number;f:number;at:number}>=({x,y,c,s=1,f,at})=><svg style={{position:'absolute',left:x-160,top:y-130,transform:`scale(${pop(f,at)*s})`}} width={320} height={260} viewBox="0 0 320 260">
  <ellipse cx="160" cy="140" rx="130" ry="95" fill={c}/><circle cx="270" cy="130" r="38" fill={shade(c,-0.1)}/><ellipse cx="282" cy="122" rx="6" ry="9" fill="#5a3340"/><ellipse cx="282" cy="140" rx="6" ry="9" fill="#5a3340"/>
  <polygon points="100,62 120,20 140,58" fill={shade(c,-0.1)}/><circle cx="225" cy="110" r="9" fill="#2a1d22"/><rect x="130" y="45" width="60" height="10" rx="5" fill="#5a3340"/>
  {[80,120,200,240].map(px=><rect key={px} x={px-14} y="210" width="28" height="44" rx="10" fill={shade(c,-0.12)}/>)}</svg>;
const FHud:React.FC<{n:number;f:number}>=({n,f})=><div style={{position:'absolute',right:34,top:30,display:'flex',alignItems:'center',gap:14,background:'rgba(15,15,20,.75)',padding:'10px 20px',borderRadius:12,opacity:cl(f,0,10)}}>
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>残っている普通の人</span><span style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:YEL}}>{n}人</span></div>;
const STEPS=[4063,1055,302,143,73,28,12,6,3,2,0];
const PARTS=['身長','胸まわり','袖丈','股下','胴まわり','6','7','8','9','10'];
const SIEVES=['身長','睡眠','年収','貯金','恋人','経験人数'];


// ================= 本編（13〜）の部品 =================
const PERM=(k:number)=>(k*37+11)%100; // 落ちる順（小さいほど最後まで残る）
const SieveRow:React.FC<{from:number;to:number;f:number;n:number;at?:number;half?:boolean;note?:string}>=({from,to,f,n,at=10,half=false,note})=>{const fall=cl(f,at,at+50);const hn=Math.round(from+(to-from)*fall);
  return <>
  <div style={{position:'absolute',left:200,top:560,width:1520,height:14,background:'repeating-linear-gradient(90deg,#c49565 0 30px,transparent 30px 44px)',opacity:0.9}}/>
  {Array.from({length:100},(_,k)=>{const r=PERM(k);if(r>=from)return null;const row=Math.floor(k/25),c=k%25;const drop=r>=to&&!(half&&r===to);const d=drop?fall:0;
    if(drop&&d>=1)return null;const dd=Math.min(1,Math.max(0,(fall-((k*13)%7)/14)/0.57));return <Pic key={k} x={250+c*59} y={215+row*94+(drop?dd*dd*260:0)} h={86} c={drop?shade('#7e8590',0):(k%2?BLUE:PINK)} female={k%2===0} o={drop?(dd<=0?1:Math.max(0,1-dd*1.15)):(half&&r===to?0.45:1)}/>;})}
  {note&&<div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',opacity:cl(f,at+40,at+52)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:50}}>{note}</span></div>}
  <FHud n={hn} f={f+10}/></>;};
const HeightPair:React.FC<{f:number}>=({f})=>{const Y=880;
  return <>
  {[{v:171.6,x:760,c:BLUE,fe:false,t:'男性',at:6},{v:158.0,x:1160,c:PINK,fe:true,t:'女性',at:subAt(14,1)}].map((p,k)=>{const g=cl(f,p.at,p.at+20);const h=(p.v/171.6)*560;return <React.Fragment key={k}>
    <Pic x={p.x} y={Y} h={h} c={p.c} female={p.fe} s={0.6+0.4*g} o={g}/>
    <div style={{position:'absolute',left:p.x-260,width:520,textAlign:'center',top:Y-h-150,opacity:g}}><div style={{...lab,fontSize:44}}>{p.t}</div><div style={{...big,fontSize:96,color:k?'#ffc2d8':'#bfe0ff',lineHeight:1}}>{p.v.toFixed(1)}<span style={{fontSize:54}}>cm</span></div></div></React.Fragment>;})}
  <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:54}}>30代の平均身長</div>
  <Src t="厚生労働省「令和6年 国民健康・栄養調査」第14表"/></>;};
const Ruler:React.FC<{f:number;lo:number;hi:number;a:number;b:number;y:number;c:string;title:string;unit:string;at?:number;step:number;fmt?:(v:number)=>string;you?:number;bandLab?:string}>=({f,lo,hi,a,b,y,c,title,unit,at=0,step,fmt=(v)=>String(v),you,bandLab})=>{const X0=300,X1=1620;const X=(v:number)=>X0+(v-lo)/(hi-lo)*(X1-X0);const g=cl(f,at,at+18),bb=cl(f,at+12,at+30);const ticks=[];for(let v=lo;v<=hi+1e-6;v+=step)ticks.push(v);
  return <div style={{position:'absolute',left:0,top:0,width:1920,height:1080,opacity:g}}>
    <div style={{...lab,position:'absolute',left:X0,top:y-120,fontSize:48}}>{title}</div>
    <div style={{position:'absolute',left:X0,top:y,width:(X1-X0),height:56,background:'#e9dcc2',borderRadius:8}}/>
    <div style={{position:'absolute',left:X(a),top:y-10,width:(X(b)-X(a))*bb,height:76,background:c,borderRadius:10,opacity:0.9}}/>
    {ticks.map(v=><React.Fragment key={v}><div style={{position:'absolute',left:X(v)-2,top:y+56,width:4,height:18,background:CREAM}}/><div style={{position:'absolute',left:X(v)-70,width:140,top:y+78,textAlign:'center',fontFamily:SANS,fontWeight:700,fontSize:30,color:CREAM}}>{fmt(v)}</div></React.Fragment>)}
    <div style={{...lab,position:'absolute',left:X(a)-200,width:(X(b)-X(a))+400,textAlign:'center',top:y-70,fontSize:44,opacity:bb}}><span style={{color:c===PINK?'#ffc2d8':'#bfe0ff'}}>{bandLab??`${fmt(a)}〜${fmt(b)}${unit}`}</span></div>
    {you!==undefined&&<div style={{position:'absolute',left:X(you)-60,top:y+130,width:120,textAlign:'center'}}><div style={{width:0,height:0,margin:'0 auto',borderLeft:'22px solid transparent',borderRight:'22px solid transparent',borderBottom:`34px solid ${YEL}`}}/><span style={{...chip(YEL,'#15131a'),fontSize:36}}>あなた</span></div>}
  </div>;};
// 分布の山（0〜1の横軸）。skew=0で左右対称、1で右にしっぽ
const curve=(x:number,skew:number)=>{const g=Math.exp(-Math.pow((x-0.5)/0.13,2)/2);const s=x<=0?0:Math.pow(x/0.22,1.6)*Math.exp(-1.6*(x/0.22-1));return g*(1-skew)+Math.min(1,s)*skew;};
const Mountain:React.FC<{f:number;skew:number;draw?:number;mean?:number;med?:number;meanAt?:number;medAt?:number;tailHi?:boolean;bothTails?:boolean;col?:string;x?:number;y?:number;w?:number;h?:number;small?:boolean;meanLab?:string;medLab?:string}>=({f,skew,draw=1,mean,med,meanAt=0,medAt=0,tailHi,bothTails,col='#8fb3c9',x=260,y=230,w=1400,h=540,small,meanLab='平均',medLab='真ん中'})=>{
  const N=120;const pts:string[]=[];for(let k=0;k<=N*draw;k++){const t=k/N;pts.push(`${(t*w).toFixed(1)},${(h-curve(t,skew)*h*0.92).toFixed(1)}`);}
  const area=`M0,${h} L${pts.join(' L')} L${(draw*w).toFixed(1)},${h} Z`;const lab2=small?30:44;
  const near=mean!==undefined&&med!==undefined&&Math.abs(mean-med)>0.005&&Math.abs(mean-med)<0.12;const tail=(a:number,b:number)=>{const q:string[]=[];for(let k=Math.round(a*N);k<=Math.round(b*N);k++){const t=k/N;q.push(`${t*w},${h-curve(t,skew)*h*0.92}`);}return `M${a*w},${h} L${q.join(' L')} L${b*w},${h} Z`;};
  return <div style={{position:'absolute',left:x,top:y,width:w,height:h}}>
    <svg width={w} height={h} style={{position:'absolute',left:0,top:0,overflow:'visible'}}><path d={area} fill={col} opacity={0.85}/>
      {tailHi&&<path d={tail(0.62,1)} fill={RED} opacity={0.8}/>}
      {bothTails&&<><path d={tail(0,0.3)} fill={RED} opacity={0.8}/><path d={tail(0.7,1)} fill={RED} opacity={0.8}/></>}
      <line x1={0} y1={h} x2={w} y2={h} stroke={CREAM} strokeWidth={5}/></svg>
    {med!==undefined&&<div style={{position:'absolute',left:med*w-3,top:h*0.02,width:6,height:h*0.98,background:GREEN,opacity:cl(f,medAt,medAt+10)}}><div style={{...lab,position:'absolute',left:near?-420:-150,width:near?410:300,textAlign:near?'right':'center',top:-lab2-14,fontSize:lab2,color:'#9fe0b8',whiteSpace:'nowrap'}}>{medLab}</div></div>}
    {mean!==undefined&&<div style={{position:'absolute',left:mean*w-3,top:h*0.02,width:6,height:h*0.98,background:RED,opacity:cl(f,meanAt,meanAt+10)}}><div style={{...lab,position:'absolute',left:near?16:-150,width:near?420:300,textAlign:near?'left':'center',top:near?-lab2-14:-lab2*2-28,fontSize:lab2,color:'#ffb0a8',whiteSpace:'nowrap'}}>{meanLab}</div></div>}
  </div>;};
const Gauge:React.FC<{f:number;v:number;title:string;at?:number}>=({f,v,title,at=6})=>{const g=cl(f,at,at+40)*v/100;const R=380,cx=960,cy=760;const a=Math.PI*(1-g);
  return <><svg width={1920} height={1080} style={{position:'absolute',left:0,top:0}}>
    <path d={`M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy}`} stroke="rgba(255,255,255,.18)" strokeWidth={70} fill="none"/>
    <path d={`M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R*Math.cos(a)},${cy-R*Math.sin(a)}`} stroke={GREEN} strokeWidth={70} fill="none"/></svg>
    <div style={{...big,position:'absolute',left:0,right:0,top:cy-220,textAlign:'center',fontSize:180}}>{Math.round(g*100)}<span style={{fontSize:100}}>%</span></div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:58}}>{title}</div></>;};
const Row:React.FC<{n:number;hi:number;f:number;at?:number;y?:number;h?:number;hc?:string;lo?:string;gap?:number;hiAt?:number}>=({n,hi,f,at=4,y=820,h=240,hc=BLUE,lo='#8b919b',gap,hiAt})=>{const gp=gap??Math.min(150,1400/n);const x0=960-gp*(n-1)/2;const ha=hiAt??at+20;
  return <>{Array.from({length:n},(_,k)=><Pic key={k} x={x0+k*gp} y={y} h={h} c={k<hi&&f>=ha+k*2?hc:lo} female={k%2===1} s={pop(f,at+k*2)}/>)}</>;};
const Title:React.FC<{t:string;f:number;y?:number;fs?:number;at?:number}>=({t,f,y=90,fs=60,at=0})=><div style={{...lab,position:'absolute',left:0,right:0,top:y,textAlign:'center',fontSize:fs,opacity:cl(f,at,at+10)}}>{t}</div>;
const BigT:React.FC<{t:any;f:number;at:number;y?:number;fs?:number;c?:string}>=({t,f,at,y=300,fs=200,c='#fff'})=><div style={{...big,position:'absolute',left:0,right:0,top:y,textAlign:'center',fontSize:fs,color:c,lineHeight:1.1,transform:`scale(${pop(f,at)})`}}>{t}</div>;
const ChipC:React.FC<{t:string;f:number;at:number;y:number;c?:string;fs?:number;fg?:string}>=({t,f,at,y,c='rgba(30,30,40,.85)',fs=56,fg='#fff'})=><div style={{position:'absolute',left:0,right:0,top:y,textAlign:'center',transform:`scale(${pop(f,at)})`}}><span style={{...chip(c,fg),fontSize:fs}}>{t}</span></div>;
const Sorted:React.FC<{vals:number[];f:number;hiK:number;hiAt:number;max:number;lab1:string;line?:number;lineLab?:string;lineAt?:number}>=({vals,f,hiK,hiAt,max,lab1,line,lineLab,lineAt=0})=>{const n=vals.length,gw=1400/n,X0=260,Y=860,H=560;
  return <>{vals.map((v,k)=>{const g=cl(f,4+k*2,20+k*2);const hh=Math.max(6,H*v/max*g);const hi=k===hiK&&f>=hiAt;return <React.Fragment key={k}>
    <div style={{position:'absolute',left:X0+k*gw+gw*0.15,top:Y-hh,width:gw*0.7,height:hh,background:hi?YEL:'#6f7c95',borderRadius:'8px 8px 0 0'}}/>
    <Pic x={X0+k*gw+gw/2} y={Y-hh-4} h={70} c={hi?YEL:'#c9ced8'} o={g}/></React.Fragment>;})}
    <div style={{position:'absolute',left:X0+hiK*gw+gw/2-200,width:400,top:Y+16,textAlign:'center',opacity:cl(f,hiAt,hiAt+8)}}><span style={{...chip(YEL,'#15131a'),fontSize:40}}>{lab1}</span></div>
    {line!==undefined&&<div style={{position:'absolute',left:X0-20,top:Y-H*line/max,width:1440*cl(f,lineAt,lineAt+20),height:6,background:RED}}><div style={{...lab,position:'absolute',right:0,top:-62,fontSize:44,color:'#ffb0a8',whiteSpace:'nowrap'}}>{lineLab}</div></div>}</>;};
const SieveChap:React.FC<{f:number;n:number;no:number;t:string;mood?:string;dolls?:number;cam?:number[][]}>=({f,n,no,t,mood='day',dolls=24,cam})=>{const c=cam??[[6.0,5.2,8.0],[2.6,4.0,8.8]];return <><Stage3D cam={K.camMix(c[0],c[1],f/n)} look={[0,1.4,0]} mood={mood} fov={34}><Sieve3D f={f} n={dolls}/></Stage3D>
  <div style={{position:'absolute',left:0,right:0,top:50,textAlign:'center',transform:`scale(${pop(f,4)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:52}}>ふるい{no}</span><span style={{...lab,fontSize:96,marginLeft:24,verticalAlign:'middle'}}>{t}</span></div>
  <FHud n={[100,50,25,12,6,3][no-1]} f={f}/></>;};
const RichRoom:React.FC<{f:number;n:number}>=({f,n})=>{const e=subAt(36,1);const w=io(f,e-60,e-6);const pos=[0,1,2,3,4,5,6,7,8].map(k=>({x:-2.4+(k%5)*1.2,z:(k<5?0.3:1.5),r:k}));
  return <K.G>
  <K.RoomShell w={10} d={7} h={3.4} wallL="#e9dccb" wallB="#dfe6ee" win={[-1.2,1.8]}/>
  {pos.map(p=><K.G key={p.r} p={[p.x+(p.z>1?0.6:0),0,p.z]}><K.Doll kind={p.r%2?'w':'m'} body={[BLUE,PINK,'#9cc9a0','#e6c37a','#c9a6d6'][p.r%5]} hair="#3a2a1e" base={false} face={f>e+10?'surprise':undefined}/><K.Blob s={[0.45,0.45]} o={0.7}/></K.G>)}
  <K.G p={[-5.2+w*4.4,0,2.6-w*0.8]} rot={-Math.PI/2*(1-w)+0.2} s={1.08}><K.Doll kind="m" suit body="#2b2b33" hair="#1a1a1a" base={false} step={f*0.25*(w<1?1:0)} glasses/><K.Blob s={[0.5,0.5]} o={0.8}/></K.G>
  <K.B p={[-4.95,1.1,2.6]} s={[0.1,2.2,1.1]} c="#8a6a4a"/>
  </K.G>;};
const Seat:React.FC<{f:number;n:number}>=({f,n})=>{const m=Math.sin(f/22)*60;return <svg width={1920} height={1080} style={{position:'absolute',left:0,top:0}}>
  <rect x={360} y={820} width={1200} height={18} fill="#9aa4b2"/>
  <g transform={`translate(${m},0)`}><rect x={760} y={640} width={300} height={70} rx={20} fill="#4a5878"/><rect x={720} y={380} width={70} height={300} rx={24} fill="#4a5878" transform="rotate(-12 755 680)"/><rect x={860} y={710} width={30} height={110} fill="#6b7280"/>
    <path d={`M700 860 L640 860`} stroke={YEL} strokeWidth={10}/><polygon points="630,860 660,840 660,880" fill={YEL}/><path d={`M1120 860 L1180 860`} stroke={YEL} strokeWidth={10}/><polygon points="1190,860 1160,840 1160,880" fill={YEL}/></g>
  <g transform={`translate(${-m*0.6},0)`}><rect x={1300} y={640} width={26} height={180} fill="#6b7280" transform="rotate(20 1313 820)"/><rect x={1262} y={620} width={90} height={30} rx={8} fill="#2b2f3a"/></g>
  <text x={1313} y={580} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={40} fill={CREAM}>ペダル</text>
  <text x={900} y={340} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={44} fill={CREAM}>座席</text></svg>;};
const EmptySeat3D:React.FC<{f:number}>=({f})=><K.G>
  <K.BaseBoard w={12} d={9} kind="stone"/>
  <K.G p={[0,0,0]}><K.B p={[0,0.45,0]} s={[0.9,0.12,0.9]} c="#4a5878" rough={0.6}/><K.B p={[0,1.0,-0.42]} s={[0.9,1.1,0.12]} c="#4a5878" rough={0.6}/><K.Cy p={[0,0.2,0]} r1={0.08} h={0.4} c="#6b7280"/><K.B p={[0,0.03,0]} s={[1.2,0.06,1.4]} c="#3b3f48"/>
    {[-1,1].map(k=><K.B key={k} p={[k*0.5,0.7,-0.05]} s={[0.1,0.08,0.8]} c="#3b3f48"/>)}<K.Blob s={[1,1]} o={0.7}/></K.G>
  {[-1,1].map(k=><K.B key={k} p={[k*0.35,0.12,1.3]} s={[0.18,0.06,0.42]} c="#2b2f3a"/>)}
</K.G>;

const SrcT={h:'厚生労働省「令和6年 国民健康・栄養調査」第14表',sl:'厚生労働省「令和7年 国民健康・栄養調査結果の概要」',inc:'国税庁「令和7年分 民間給与実態統計調査」（真ん中は分布から計算）',sav:'金融経済教育推進機構「家計の金融行動に関する世論調査 2025年」総世帯',sg:'相模ゴム工業「ニッポンのセックス 2026年版」',gz:'Ghaznavi et al. (2024) J Sex Res 61(1)',dn:'Daniels (1952) / Rose (2016) The End of Average'};
const Scene2:React.FC<{i:number;f:number}>=({i,f})=>{const n=T[i].frames;const s1=subAt(i,1),s2=subAt(i,2);
  switch(i){
  case 13:{const sp=s2>0?s2:150;return <>{Array.from({length:100},(_,k)=>{const row=Math.floor(k/25),c=k%25;const out=(row===0||row===3)&&f>=sp;return <Pic key={k} x={250+c*59} y={250+row*125} h={100} c={out?'#7e8590':(k%2?BLUE:PINK)} female={k%2===0} o={out?0.55:1} s={pop(f,row*3+c*0.4)}/>;})}
    <div style={{position:'absolute',left:200,top:270,width:1520,height:260,border:`6px solid ${YEL}`,borderRadius:16,opacity:cl(f,s1,s1+10)}}/>
    <div style={{position:'absolute',left:200,top:196,opacity:cl(f,s1,s1+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:40}}>真ん中の50人 → 残れる</span></div>
    <ChipC t="上の25人と下の25人 → 落ちる" f={f} at={sp} y={700} c={RED}/>
    <FHud n={100} f={f}/></>;}
  case 14:return <HeightPair f={f}/>;
  case 15:return <><Ruler f={f} lo={160} hi={185} a={168} b={175} y={290} c={BLUE} title="男性（30代）" unit="cm" step={5}/><Ruler f={f} lo={145} hi={170} a={155} b={161} y={640} c={PINK} title="女性（30代）" unit="cm" step={5} at={s1>0?s1:120}/>
    <Src t={SrcT.h+'（目安）'}/></>;
  case 16:{const y=166+Math.sin(f/14)*6.5;return <><Ruler f={f+30} lo={160} hi={185} a={168} b={175} y={420} c={BLUE} title="男性（30代）" unit="cm" step={5} you={y+5.5}/>
    <BigT t={<>あなたは<span style={{color:YEL}}>残った</span>？</>} f={f} at={s1>0?s1:60} y={80} fs={110}/></>;}
  case 17:return <><Mountain f={f} skew={0} mean={0.5} med={0.5} meanAt={8} medAt={8} meanLab="平均" medLab=""/><ChipC t="平均 ＝ 真ん中（ほぼぴったり）" f={f} at={s1>0?s1:60} y={70} c={GREEN}/><Title t="身長の山" f={f} y={790} fs={46}/></>;
  case 18:return <><Mountain f={f} skew={0} mean={0.5} meanAt={0} bothTails={f>(s1>0?s1-20:60)}/><div style={{...lab,position:'absolute',left:260,top:790,fontSize:44,opacity:cl(f,30,40)}}>とても低い人</div><div style={{...lab,position:'absolute',right:260,top:790,fontSize:44,opacity:cl(f,30,40)}}>とても高い人</div><ChipC t="左右対称" f={f} at={s1>0?s1:100} y={70} c={GREEN}/></>;
  case 19:{const tall=cl(f,10,60);return <><Mountain f={f} skew={0} mean={0.5+0.004*tall} meanAt={0} w={1100}/>{[0,1,2].map(k=><Pic key={k} x={1440+k*90} y={740} h={260} c={YEL} s={pop(f,14+k*8)}/>)}
    <div style={{...lab,position:'absolute',left:1400,top:770,fontSize:40,opacity:tall}}>2メートルの人</div><ChipC t="平均は、ほとんど動かない" f={f} at={s1>0?s1:90} y={70}/></>;}
  case 20:{const sep=io(f,(s1>0?s1:40)+10,(s1>0?s1:40)+70);return <><Mountain f={f} skew={0.55*sep} mean={0.5+0.08*sep} med={0.5-0.04*sep} meanAt={0} medAt={0}/><ChipC t="この性質は、このあと壊れていく" f={f} at={(s1>0?s1:40)+30} y={70} c={RED}/></>;}
  case 21:return <SieveRow from={100} to={50} f={f} n={n} at={12} note="ふるい1 身長：100人 → 50人"/>;
  case 22:return <SieveChap f={f} n={n} no={2} t="睡眠" mood="night" cam={[[-6,5,8],[-3,4,9]]}/>;
  case 23:return <><Photo src="p_8346006.jpg" f={f} n={n} dim={0.1}/><Shade side="left" o={0.75}/><div style={{position:'absolute',left:110,top:250}}><div style={{...lab,fontSize:56}}>国のおすすめの睡眠</div><div style={{...big,fontSize:200,color:YEL,lineHeight:1.1}}>6〜9<span style={{fontSize:110}}>時間</span></div></div><Src t="厚生労働省「健康づくりのための睡眠ガイド2023」"/></>;
  case 24:return <><VBars items={[{l:'男性',v:34.6,c:BLUE,at:s1>0?s1:30},{l:'女性',v:31.4,c:PINK,at:(s1>0?s1:30)+40}]} max={45} f={f} x={560} w={800} title="睡眠が6時間に届かない人"/><Src t={SrcT.sl}/></>;
  case 25:return <><Clip src="v_7975462.mp4" f={f} n={n}/><Shade side="top" o={0.6}/><ChipC t="3人に1人が、6時間未満" f={f} at={20} y={60} c={RED}/></>;
  case 26:return <><Gauge f={f} v={55} title="6〜9時間 眠れている人"/><ChipC t="ほぼ、半分" f={f} at={s1>0?s1:100} y={795} c={GREEN}/><Src t={SrcT.sl}/></>;
  case 27:{const sp=io(f,(s1>0?s1:80)-30,(s1>0?s1:80)+10);return <>{Array.from({length:12},(_,k)=>{const L=k<6;return <Pic key={k} x={960+(k-5.5)*110+(L?-1:1)*sp*180} y={800} h={240} c={L?BLUE:'#8a6aa8'} female={k%2===1} s={pop(f,4+k*2)}/>;})}
    <div style={{...lab,position:'absolute',left:200,top:300,fontSize:52,opacity:sp}}>しっかり寝ている半分</div><div style={{...lab,position:'absolute',right:200,top:300,fontSize:52,opacity:sp,color:'#d9c4f0'}}>削って生きている半分</div><Title t="睡眠の「普通」は、2つに割れている" f={f} y={110} fs={58}/></>;}
  case 28:return <><Clip src="v_7986974.mp4" f={f} n={n}/><Shade side="top" o={0.55}/><ChipC t="「昨日3時間しか寝てない」" f={f} at={14} y={60}/></>;
  case 29:return <SieveRow from={50} to={25} f={f} n={n} at={20} note="ふるい2 睡眠：50人 → 25人"/>;
  case 30:return <SieveChap f={f} n={n} no={3} t="年収" mood="day" cam={[[0,6.5,9],[2,4.6,8.4]]}/>;
  case 31:{const v=Math.round(cl(f,14,50,0,487));return <><Photo src="p_31863763.jpg" f={f} n={n} dim={0.15}/><Shade side="left" o={0.8}/><div style={{position:'absolute',left:110,top:260}}><div style={{...lab,fontSize:58}}>日本の平均年収</div><div style={{...big,fontSize:230,color:YEL,lineHeight:1.1}}>{v}<span style={{fontSize:120}}>万円</span></div></div><ChipC t="過去最高" f={f} at={s1>0?s1:120} y={720} c={RED}/><Src t={SrcT.inc}/></>;}
  case 32:return <><Sorted vals={[120,180,230,270,310,350,390,420,460,520,590,660,760,950,1400]} max={1400} f={f} hiK={7} hiAt={s1>0?s1+30:90} lab1="真ん中の人 約420万円"/><Title t="年収の順に並べると" f={f} y={80} fs={56}/></>;
  case 33:return <><Mountain f={f} skew={1} mean={0.33} med={0.285} meanAt={4} medAt={4} meanLab="平均 487万" medLab="真ん中 420万"/><ChipC t="67万円のずれ" f={f} at={s1>0?s1:60} y={60} c={RED}/></>;
  case 34:return <><Mountain f={f} skew={1} draw={cl(f,6,80)}/><div style={{...lab,position:'absolute',left:380,top:200,fontSize:48,opacity:cl(f,30,40)}}>左に高い山</div><div style={{...lab,position:'absolute',left:1100,top:600,fontSize:48,opacity:cl(f,(s1>0?s1:60)+20,(s1>0?s1:60)+30)}}>右に長いしっぽ →</div><Title t="年収の山" f={f} y={790} fs={44}/></>;
  case 35:{const pull=io(f,(s1>0?s1:120),(s1>0?s1:120)+60);return <><Mountain f={f} skew={1} mean={0.29+0.05*pull} med={0.285} meanAt={0} medAt={0} w={1400}/>
    {[{x:1300,t:'2000万'},{x:1520,t:'3000万'}].map((p,k)=><React.Fragment key={k}><Pic x={p.x} y={740} h={150} c={GOLD} s={pop(f,20+k*14)}/><div style={{...lab,position:'absolute',left:p.x-90,width:180,textAlign:'center',top:540,fontSize:40,opacity:cl(f,20+k*14,30+k*14)}}>{p.t}</div></React.Fragment>)}
    <svg width={1920} height={1080} style={{position:'absolute',left:0,top:0,opacity:pull}}><path d={`M${260+1400*(0.29+0.05*pull)} 450 Q 900 380 1280 640`} stroke={YEL} strokeWidth={8} fill="none" strokeDasharray="18 12"/></svg>
    <ChipC t="平均を、右に引っぱる" f={f} at={(s1>0?s1:120)+10} y={60} c={RED}/></>;}
  case 36:{const e=s1>0?s1:150;const v=f<e?420:Math.round(cl(f,e,e+24,420,5378));return <><Stage3D cam={K.camMix([5.5,4.2,9.0],[3.0,3.0,7.6],f/n)} look={[-0.6,1.0,0.8]} mood="day" fov={36}><RichRoom f={f} n={n}/></Stage3D>
    <div style={{position:'absolute',right:50,top:40,background:'#15171d',border:'6px solid #3b3f48',borderRadius:14,padding:'14px 30px',textAlign:'right'}}><div style={{fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>この部屋の平均年収</div><div style={{fontFamily:SANS,fontWeight:900,fontSize:110,color:f<e?'#9fe0b8':RED,lineHeight:1.05}}>{v.toLocaleString()}<span style={{fontSize:56}}>万円</span></div></div>
    <div style={{position:'absolute',left:50,top:60,opacity:cl(f,e-50,e-36)}}><span style={{...chip(GOLD,'#15131a'),fontSize:46}}>年収5億円の人</span></div>
    {s2>0&&<ChipC t="ほかの人の給料：＋0円" f={f} at={s2} y={820} c={RED}/>}</>;}
  case 37:{const p=io(f,8,n-20);return <><Mountain f={f} skew={1} mean={0.33+0.3*p} med={0.285} meanAt={0} medAt={0}/><ChipC t="平均は、一部の人に連れていかれる" f={f} at={10} y={60} c={RED}/></>;}
  case 38:return <><Row n={10} hi={4} f={f} at={4} hiAt={40}/><Title t="平均の487万円に届いている人" f={f} y={100}/><BigT t={<>10人に<span style={{color:'#9fd0ff'}}>4人</span></>} f={f} at={50} y={250} fs={170}/><Src t={SrcT.inc}/></>;
  case 39:return <><Row n={10} hi={6} f={f} at={0} hiAt={10} hc="#8b919b" lo={BLUE}/><div style={{position:'absolute',left:960-5*140-60,top:610,width:6*140,height:14,background:YEL,borderRadius:7,opacity:cl(f,30,44)}}/><BigT t={<>平均以下は<span style={{color:YEL}}>6割</span></>} f={f} at={s1>0?s1:80} y={210} fs={150}/><Title t="少数派ではない" f={f} y={100} at={20}/></>;
  case 40:return <><VBars items={[{l:'男性',v:510,c:BLUE,t:'約510万',at:s1>0?s1:40},{l:'女性',v:300,c:PINK,t:'約300万',at:(s1>0?s1:40)+50}]} max={600} f={f} x={560} w={800} title="真ん中の人の年収"/><Src t={SrcT.inc}/></>;
  case 41:return <><Ruler f={f} lo={0} hi={1000} a={250} b={610} y={460} c={YEL} title="年収の「真ん中の半分」" unit="万円" step={200}/><ChipC t="この外は、ここで落ちる" f={f} at={s1>0?s1:120} y={720} c={RED}/><Src t={SrcT.inc}/></>;
  case 42:return <><Ruler f={f} lo={0} hi={1200} a={870} b={1200} y={300} c={GOLD} title="上位10%" unit="万円" step={200} bandLab="870万円〜"/>{f>=(s1>0?s1:110)&&<><BigT t={<>1000万円超え <span style={{color:YEL}}>6.6%</span></>} f={f} at={s1>0?s1:110} y={520} fs={96}/></>}
    {s2>0&&<><Row n={15} hi={1} f={f} at={s2} hc={GOLD} y={940-60} h={150} hiAt={s2+20}/><div style={{...lab,position:'absolute',left:0,right:0,top:660,textAlign:'center',fontSize:56,opacity:cl(f,s2+10,s2+20)}}>15人に1人</div></>}<Src t={SrcT.inc}/></>;
  case 43:return <><Clip src="v_4232959.mp4" f={f} n={n}/><Shade side="top" o={0.6}/><ChipC t="年収1000万は「普通」？" f={f} at={14} y={60}/><ChipC t="見えているのは、しっぽの先" f={f} at={s1>0?s1:110} y={180} c={RED}/></>;
  case 44:return <SieveRow from={25} to={12} f={f} n={n} at={6} note="ふるい3 年収：25人 → 12人"/>;
  case 45:return <SieveChap f={f} n={n} no={4} t="貯金" mood="dusk" cam={[[7,4.8,6],[4.5,3.8,8.5]]}/>;
  case 46:{const v=Math.round(cl(f,(s1>0?s1:80),(s1>0?s1:80)+30,0,318));return <><Photo src="p_12969339.jpg" f={f} n={n} op="50% 72%" dim={0.1}/><Shade side="left" o={0.8}/><div style={{position:'absolute',left:110,top:260}}><div style={{...lab,fontSize:56}}>20代の金融資産（平均）</div><div style={{...big,fontSize:220,color:YEL,lineHeight:1.1}}>{v}<span style={{fontSize:110}}>万円</span></div></div><Src t={SrcT.sav}/></>;}
  case 47:return <><Piggy x={620} y={520} c="#f2a3b3" s={1.6} f={f+30} at={0}/><Piggy x={1300} y={520} c="#f2a3b3" s={1.6} f={f} at={10}/><div style={{position:'absolute',left:520,top:760}}><span style={{...chip(BLUE),fontSize:56}}>平均 318万</span></div><div style={{position:'absolute',left:1160,top:760,transform:`scale(${pop(f,16)})`}}><span style={{...chip(GREEN),fontSize:56}}>真ん中の人</span></div><div style={{...big,position:'absolute',left:1220,top:200+Math.sin(f/8)*10,fontSize:170,color:YEL}}>？</div><Title t="20代の金融資産" f={f+20} y={90} fs={56}/></>;
  case 48:{const k=io(f,4,30);return <><Piggy x={620} y={520} c="#f2a3b3" s={1.6} f={40} at={0}/><Piggy x={1300} y={560} c="#f2a3b3" s={1.6-1.1*k} f={40} at={0}/><div style={{position:'absolute',left:520,top:760}}><span style={{...chip(BLUE),fontSize:56}}>平均 318万</span></div><BigT t="50万円" f={f} at={20} y={240} fs={150} c={YEL}/><div style={{position:'absolute',left:1160,top:760}}><span style={{...chip(GREEN),fontSize:56}}>真ん中の人</span></div></>;}
  case 49:return <><Piggy x={620} y={520} c="#f2a3b3" s={1.6} f={40} at={0}/><Piggy x={1300} y={600} c="#f2a3b3" s={0.5} f={40} at={0}/><div style={{position:'absolute',left:520,top:760}}><span style={{...chip(BLUE),fontSize:56}}>318万</span></div><div style={{position:'absolute',left:1220,top:760}}><span style={{...chip(GREEN),fontSize:56}}>50万</span></div><BigT t={<><span style={{color:YEL}}>6分の1</span>以下</>} f={f} at={10} y={110} fs={130}/></>;
  case 50:return <><Row n={9} hi={9} f={f} at={4} hiAt={0} hc={BLUE} lo={BLUE}/>{[0,3,6].map(k=>{const g=cl(f,40+k*4,50+k*4);return <div key={k} style={{position:'absolute',left:960+(k-4)*150-60,top:560,width:120,textAlign:'center',opacity:g}}><span style={{...chip('#7e8590'),fontSize:40,padding:'4px 12px'}}>0円</span></div>;})}
    <BigT t={<>3人に<span style={{color:YEL}}>1人</span>はゼロ</>} f={f} at={70} y={180} fs={120}/><Title t="20代　金融資産を持っていない 30.5%" f={f} y={80} fs={48}/><Src t={SrcT.sav}/></>;
  case 51:return <><Clip src="v_11099870.mp4" f={f} n={n}/><Shade side="top" o={0.6}/><ChipC t="毎日の出し入れ分は、数えない" f={f} at={14} y={60}/><ChipC t="それを除くと、蓄えがない" f={f} at={s1>0?s1:120} y={180} c={RED}/></>;
  case 52:return <><Sorted vals={[0,0,0,10,30,50,90,150,260,600,1700]} max={1800} f={f} hiK={5} hiAt={30} lab1="真ん中 50万" line={318} lineLab="平均 318万" lineAt={60}/><Title t="20代を、貯金の順に並べると" f={f} y={80} fs={54}/><ChipC t="平均を持っていたら、かなり上のほう" f={f} at={110} y={170} c={RED} fs={46}/></>;
  case 53:return <><VBars items={[{l:'20代 平均',v:318,c:BLUE,t:'318万',at:6},{l:'20代 真ん中',v:50,c:GREEN,t:'50万',at:14},{l:'30代 平均',v:898,c:BLUE,t:'898万',at:s1>0?s1-40:120},{l:'30代 真ん中',v:200,c:GREEN,t:'200万',at:s1>0?s1-30:130}]} max={950} f={f} x={260} w={1400} bw={200} title="平均と真ん中" fs={56}/><Src t={SrcT.sav}/></>;
  case 54:return <><Mountain f={f} skew={1} col="rgba(143,179,201,.35)" w={1400}/><Mountain f={f} skew={1} draw={cl(f,10,60)} col={GOLD} x={260} w={1700} h={560}/><div style={{...lab,position:'absolute',left:1150,top:700,fontSize:46,opacity:cl(f,s1>0?s1:70,(s1>0?s1:70)+10)}}>貯金の山は、もっと右へ →</div><Title t="お金は、お金のある所で増える" f={f} y={70} fs={54}/></>;
  case 55:return <SieveRow from={12} to={6} f={f} n={n} at={s1>0?s1-20:100} note="ふるい4 貯金：12人 → 6人"/>;
  case 56:return <SieveChap f={f} n={n} no={5} t="恋人" mood="dusk" cam={[[-7,4.6,6],[-4,3.8,8.5]]}/>;
  case 57:return <><Clip src="v_4290200.mp4" f={f} n={n}/><Shade side="top" o={0.55}/><ChipC t="「普通は、恋人くらいいる」？" f={f} at={14} y={60}/></>;
  case 58:return <><VBars items={[{l:'男性',v:28.5,c:BLUE,at:60},{l:'女性',v:37.9,c:PINK,at:120}]} max={50} f={f} x={560} w={800} title="結婚していない人で、恋人がいる"/><Src t={SrcT.sg}/></>;
  case 59:return <><Row n={3} hi={1} f={f} at={4} hiAt={20} hc={PINK} h={300} gap={260}/><div style={{...big,position:'absolute',left:960-260-60,top:380,fontSize:110,color:PINK,opacity:cl(f,24,34)}}>♥</div><BigT t={<>恋人のいる独身は<span style={{color:YEL}}>少数派</span></>} f={f} at={s1>0?s1:80} y={110} fs={100}/></>;
  case 60:return <><Grid n={51} f={f} hc="#7e8590" c={PINK} x={680} y={190}/><BigT t="51%" f={f} at={40} y={300} fs={160} c={YEL}/><Title t="20代　恋人がいない" f={f} y={80} fs={56}/><Src t={SrcT.sg}/></>;
  case 61:return <><Doc t="20〜49歳の約8,000人に調査" s="東京大学などの研究チーム（2022年の全国調査）" c={NAVY} f={f} at={6} x={460} y={280} w={1000}/><Src t={SrcT.gz}/></>;
  case 62:return <><VBars items={[{l:'男性',v:44.5,c:BLUE,at:s1>0?s1:90},{l:'女性',v:45.3,c:PINK,at:(s1>0?s1:90)+40}]} max={60} f={f} x={560} w={800} title="この1年、パートナーが0人"/><Src t={SrcT.gz}/></>;
  case 63:return <><Row n={6} hi={6} f={f} at={0} hiAt={0} hc={BLUE} lo={BLUE} h={260}/>{[1,4].map(k=><div key={k} style={{position:'absolute',left:960+(k-2.5)*150-50,top:540,width:100,textAlign:'center',transform:`scale(${pop(f,10+k*3)})`}}><span style={{...chip(GOLD,'#15131a'),fontSize:34,padding:'4px 10px'}}>既婚</span></div>)}<ChipC t="結婚している人も、含めて" f={f} at={20} y={180}/></>;
  case 64:return <><Row n={2} hi={1} f={f} at={s1>0?s1:90} hiAt={(s1>0?s1:90)+10} hc="#7e8590" lo={BLUE} h={300} gap={300}/><Title t="20代の男性" f={f} y={80} fs={56}/><BigT t="55%" f={f} at={10} y={170} fs={200} c={YEL}/><Src t={SrcT.gz}/></>;
  case 65:return <><Clip src="v_6444411.mp4" f={f} n={n}/><Shade side="top" o={0.55}/><ChipC t="クリスマスの街は、恋人だらけ？" f={f} at={14} y={60}/><ChipC t="いる人だけが、街に出てくる" f={f} at={s1>0?s1:80} y={180} c={RED}/></>;
  case 66:return <SieveRow from={6} to={3} f={f} n={n} at={s1>0?s1-30:90} note="ふるい5 恋人：6人 → 3人"/>;
  case 67:return <SieveChap f={f} n={n} no={6} t="経験人数" mood="night" dolls={6} cam={[[0,6.5,8.5],[-2.5,4.2,8.5]]}/>;
  case 68:return <><VBars items={[{l:'男性',v:13.31,c:BLUE,t:'13.3人',at:s1>0?s1-20:110},{l:'女性',v:6.38,c:PINK,t:'6.4人',at:(s1>0?s1:130)+10}]} max={16} f={f} x={560} w={800} title="経験人数の平均（経験のある人）"/><Src t={SrcT.sg}/></>;
  case 69:{const c=Math.min(13,Math.floor(f/6));return <>{Array.from({length:13},(_,k)=><Pic key={k} x={960+(k-6)*110} y={820} h={220} c={k<c?BLUE:'rgba(0,0,0,0)'} s={pop(f,k*6)}/>)}<BigT t={`${c}人`} f={f} at={0} y={200} fs={180} c={YEL}/><ChipC t="多い？少ない？" f={f} at={s1>0?s1:50} y={90}/></>;}
  case 70:return <><VBars items={[{l:'男 平均',v:13.31,c:BLUE,t:'13.3人',at:4},{l:'男 真ん中',v:4,c:GREEN,t:'4人',at:s1>0?s1+10:80},{l:'女 平均',v:6.38,c:PINK,t:'6.4人',at:10},{l:'女 真ん中',v:3,c:GREEN,t:'3人',at:s1>0?s1+40:110}]} max={15} f={f} x={260} w={1400} bw={200} fs={60} title="平均と、ちょうど真ん中の人"/><Src t={SrcT.sg+' ／ '+SrcT.gz}/></>;
  case 71:return <><VBars items={[{l:'年収',v:1.16,c:'#8fb3c9',t:'1.2倍',at:6},{l:'経験人数（男）',v:3.3,c:RED,t:'3.3倍',at:30}]} max={3.6} f={f} x={560} w={800} title="平均は、真ん中の何倍？"/></>;
  case 72:return <><Mountain f={f} skew={1} tailHi={f>(s1>0?s1:30)} med={0.17} mean={0.5} meanAt={(s2>0?s2:80)} medAt={0}/><div style={{...lab,position:'absolute',left:1200,top:600,fontSize:44,opacity:cl(f,(s1>0?s1:30),(s1>0?s1:30)+10)}}>ごく一部の、とても多い人</div></>;
  case 73:{const k=cl(f,(s1>0?s1:120),(s1>0?s1:120)+12);return <><Grid n={0} f={f} x={420} y={150} c="#8b919b"/><Pic x={1500} y={760} h={360} c={GOLD} s={pop(f,30)}/><div style={{...lab,position:'absolute',left:1380,top:330,fontSize:40,opacity:cl(f,34,44)}}>経験100人の人</div><BigT t={<>平均 <span style={{color:YEL}}>＋1人</span></>} f={f} at={s1>0?s1:120} y={780} fs={100}/></>;}
  case 74:return <><Ruler f={f} lo={0} hi={20} a={4} b={13.3} y={440} c="rgba(255,210,90,.35)" title="" unit="人" step={4} fmt={(v)=>String(Math.round(v))} you={7} bandLab=" "/><div style={{...lab,position:'absolute',left:0,right:0,top:180,textAlign:'center',fontSize:50}}>男性の経験人数</div><div style={{position:'absolute',left:300+4/20*1320-3,top:380,width:6,height:180,background:GREEN}}/><div style={{position:'absolute',left:300+13.3/20*1320-3,top:380,width:6,height:180,background:RED}}/>
    <div style={{...lab,position:'absolute',left:300+4/20*1320-100,width:200,textAlign:'center',top:300,fontSize:40,color:'#9fe0b8'}}>真ん中 4</div><div style={{...lab,position:'absolute',left:300+13.3/20*1320-100,width:200,textAlign:'center',top:300,fontSize:40,color:'#ffb0a8'}}>平均 13</div>
    <ChipC t="平均より少ない、でも真ん中より多い" f={f} at={s1>0?s1:90} y={110} c={RED} fs={48}/></>;
  case 75:return <><Ruler f={f} lo={0} hi={20} a={1} b={10} y={300} c={BLUE} title="男性" unit="人" step={5}/><Ruler f={f} lo={0} hi={20} a={1} b={6} y={640} c={PINK} title="女性" unit="人" step={5} at={60}/><Src t={SrcT.gz+'（四分位）'}/></>;
  case 76:{const d=cl(f,(s1>0?s1:180),(s1>0?s1:180)+40);return <><div style={{position:'absolute',left:200,top:560,width:1520,height:14,background:'repeating-linear-gradient(90deg,#c49565 0 30px,transparent 30px 44px)'}}/>
    {Array.from({length:12},(_,k)=>{const edge=k<2||k>9;return <Pic key={k} x={360+k*110} y={540+(edge?d*300:0)} h={160} c={edge?'#7e8590':(k%2?BLUE:PINK)} female={k%2===0} o={edge?1-d*0.7:1}/>;})}
    <div style={{position:'absolute',left:120,top:120}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:46}}>経験なし　男19.8%・女15.3%</span></div><div style={{position:'absolute',right:120,top:250,opacity:cl(f,(s1>0?s1:180)-20,(s1>0?s1:180))}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:46}}>とても多い人</span></div><Src t={SrcT.gz}/></>;}
  case 77:return <SieveRow from={3} to={1} f={f} n={n} at={10} half note="ふるい6 経験人数：3人 → 1〜2人"/>;
  case 78:return <><Stage3D cam={K.camMix([0,7.5,7.5],[3.2,4.4,7.8],f/n)} look={[0,1.5,0]} mood="dusk" fov={34}><Sieve3D f={f} n={1}/></Stage3D><ChipC t="6つのふるいが、終わった" f={f} at={8} y={60}/></>;
  case 79:return <SieveRow from={2} to={1} f={f+60} n={n} at={0} half note="残ったのは、1人か2人"/>;
  case 80:{const sp=f<(s1>0?s1+30:80);const d=sp?(2+Math.floor(f/3)%97):64;return <><div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:60}}>6つ全部で真ん中に残れるのは</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:230,textAlign:'center',fontSize:300,lineHeight:1,transform:`scale(${sp?1:pop(f,(s1>0?s1+30:80))})`}}><span style={{color:YEL,display:'inline-block',minWidth:340}}>{d}</span><span style={{fontSize:150}}>人に1人</span></div>
    <ChipC t="ざっくり" f={f} at={(s1>0?s1+40:90)} y={640} c={RED}/></>;}
  case 81:return <><div style={{...big,position:'absolute',left:0,right:0,top:260,textAlign:'center',fontSize:150}}>{[0,1,2,3,4,5].map(k=><span key={k} style={{display:'inline-block',transform:`scale(${pop(f,6+k*10)})`}}>{k?'×':''}2</span>)}<span style={{display:'inline-block',transform:`scale(${pop(f,72)})`,color:YEL}}>＝64</span></div>
    <Title t="どのふるいでも、およそ半分が残るとして" f={f} y={110} fs={50}/><ChipC t="ふるい同士の関係は無視した、大ざっぱな計算" f={f} at={s1>0?s1:140} y={620} fs={44}/></>;
  case 82:return <><Clip src="v_14952031.mp4" f={f} n={n} rate={0.8}/><Shade side="top" o={0.55}/><ChipC t="あなたは、いくつ残れた？" f={f} at={14} y={60}/></>;
  case 83:return <><Row n={14} hi={1} f={f} at={0} hiAt={0} hc={YEL} lo="#8b919b" h={150} y={800}/><BigT t={<>悪いのは、<span style={{color:RED}}>平均</span>のほう</>} f={f} at={40} y={260} fs={120}/><Title t="落ちた理由は、あなたではなく" f={f} y={110} fs={56} at={6}/></>;
  case 84:return <>{[{t:'年収',x:120},{t:'貯金',x:700},{t:'経験人数',x:1280}].map((m,k)=><React.Fragment key={k}><Mountain f={f} skew={1} x={m.x} y={330} w={520} h={360} small mean={0.25+0.2*io(f,20+k*20,70+k*20)} med={0.2} meanAt={10+k*14} medAt={10+k*14} col={['#8fb3c9',GOLD,'#c9a6d6'][k]}/><div style={{...lab,position:'absolute',left:m.x,width:520,top:720,textAlign:'center',fontSize:48}}>{m.t}</div></React.Fragment>)}<ChipC t="平均は、しっぽに引っぱられた数字" f={f} at={s1>0?s1:100} y={110} c={RED}/></>;
  case 85:return <><Photo src="p_30313153.jpg" f={f} n={n} dim={0.25}/><Shade o={0.35}/><Pic x={960} y={800} h={480} c="rgba(255,255,255,.55)"/><BigT t={<>平均 ＝ <span style={{color:YEL}}>誰でもない人</span></>} f={f} at={30} y={110} fs={110}/></>;
  case 86:return <><Stage3D cam={K.camMix([-6,3.8,10.4],[-2,3.4,9.2],f/n)} look={[0,1.3,0]} mood="dusk" fov={36}><Hangar f={f}/></Stage3D><div style={{position:'absolute',left:60,top:50,opacity:cl(f,8,22)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:50}}>1950年 アメリカ空軍</span></div></>;
  case 87:return <><Photo src="p_39610708.jpg" f={f} n={n} dim={0.1}/><Shade side="top" o={0.55}/><ChipC t="「平均に合わせた操縦席」を、やめた" f={f} at={s1>0?s1:100} y={60}/><Src t={SrcT.dn}/></>;
  case 88:return <><Seat f={f} n={n}/><ChipC t="1人ずつの体に合わせて、動かせる" f={f} at={10} y={90}/><ChipC t="今の車の座席も、同じ考え方" f={f} at={s1>0?s1:150} y={190} c={GREEN}/></>;
  case 89:return <><Stage3D cam={K.camMix([4.5,3.6,9.6],[-3.5,3.6,9.6],f/n)} look={[0,1.2,0]} mood="day" fov={36}><Hangar f={f} vary/></Stage3D><ChipC t="1人ひとりに合わせる" f={f} at={10} y={60}/><ChipC t="成績は、上がっていったという" f={f} at={s1>0?s1:100} y={170} c={GREEN} fs={48}/><Src t={SrcT.dn}/></>;
  case 90:return <><Stage3D cam={K.camMix([3.5,2.6,4.2],[1.2,1.8,3.6],f/n)} look={[0,0.8,0]} mood="stage" fov={34}><EmptySeat3D f={f}/></Stage3D><ChipC t="誰も座れない「普通」という座席" f={f} at={s1>0?s1:100} y={60}/></>;
  case 91:return <><div style={{position:'absolute',left:0,right:0,top:300,display:'flex',justifyContent:'center',gap:22}}>{SIEVES.map((t,k)=><div key={k} style={{transform:`scale(${pop(f,6+k*7)})`}}><span style={{...chip(k===5?PINK:YEL,'#15131a'),fontSize:52}}><span style={{opacity:.6,marginRight:8}}>{k+1}</span>{t}</span></div>)}</div>
    <BigT t={<>いくつ<span style={{color:YEL}}>残れた</span>？</>} f={f} at={50} y={480} fs={130}/><ChipC t="コメントで教えてください" f={f} at={s1>0?s1:100} y={720} c={RED}/></>;
  case 92:return <><Pic x={960} y={720} h={440} c={YEL} s={pop(f,4)}/><BigT t={<>ここまで残ったあなたは<br/><span style={{color:YEL}}>かなりの少数派</span></>} f={f} at={20} y={70} fs={92}/><div style={{position:'absolute',left:0,right:0,top:770,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:120)})`}}><span style={{...chip('#e03a3a'),fontSize:58}}>チャンネル登録</span><span style={{marginLeft:24,...chip('rgba(30,30,40,.85)'),fontSize:58}}>👍 高評価</span></div></>;
  case 93:return <><Stage3D cam={K.camMix([0,3.6,9.4],[0,4.6,12.8],f/n)} look={[0,1.3,0]} mood="dusk" fov={36}><Hangar f={f} vary/></Stage3D><div style={{...big,position:'absolute',left:0,right:0,top:120,textAlign:'center',fontSize:96,opacity:cl(f,s1>0?s1:50,(s1>0?s1:50)+14)}}>また次のネタバレで</div></>;
  }return null;};

// ---------- 各シーン ----------
const MAP=[0,4,101,5,103,1,2,3,7,8,9,10,11];
const Scene:React.FC<{i:number;f:number}>=({i,f})=>{if(i>=13)return <Scene2 i={i} f={f}/>;const j=MAP[i];const n=T[i].frames;const s1=subAt(i,1),s2=subAt(i,2),s3=subAt(i,3);
  switch(j){
  case 100:{const cam=K.camMix([0,3.0,10.0],[0,2.6,8.6],f/n);return <><Stage3D cam={cam} look={[0,1.2,0]} mood="day" fov={36}><Hangar f={f} vanish={0} fast/></Stage3D>
    <AbsoluteFill style={{background:`rgba(15,15,20,${0.45*cl(f,22,34)})`}}/>
    <div style={{...lab,position:'absolute',left:0,right:0,top:140,textAlign:'center',fontSize:64,opacity:cl(f,2,12)}}>平均的な人間</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:230,textAlign:'center',fontSize:330,lineHeight:1,color:'#ff6a5c',transform:`scale(${pop(f,24)})`}}>0人</div>
    <div style={{position:'absolute',left:0,right:0,top:620,textAlign:'center',transform:`scale(${pop(f,40)})`}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:52}}>4,063人を調べた結果</span></div></>;}
  case 101:{return <>
    {Array.from({length:100},(_,k)=>{const r=Math.floor(k/25),c=k%25;const you=k===62;const at=r*3+c*0.4;
      return <Pic key={k} x={250+c*59} y={360+r*112} h={100} c={you?YEL:(k%2?BLUE:PINK)} female={k%2===0} o={cl(f,at,at+8)} s={you?1+0.12*Math.abs(Math.sin(f/8)):1}/>;})}
    <div style={{position:'absolute',left:250+12*59-70,top:404,transform:`scale(${pop(f,20)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:40}}>あなた</span></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:60,textAlign:'center',fontSize:130,transform:`scale(${pop(f,s1>0?s1:40)})`}}>あなたは<span style={{color:YEL}}>普通</span>？</div></>;}
  case 103:{const sp=f<(s2>0?s2:n-40);const d=sp?(2+Math.floor(f/3)%97):'？';return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:60}}>6つ全部で真ん中に残れるのは</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:230,textAlign:'center',fontSize:300,lineHeight:1}}><span style={{color:YEL,display:'inline-block',minWidth:340}}>{d}</span><span style={{fontSize:150}}>人に1人</span></div>
    <div style={{position:'absolute',left:0,right:0,top:640,textAlign:'center',transform:`scale(${pop(f,s2>0?s2:n-40)})`}}><span style={{...chip(RED),fontSize:56}}>答えは動画の最後で</span></div>
    <div style={{position:'absolute',left:0,right:0,top:560,textAlign:'center',opacity:cl(f,10,20)*(f<(s2>0?s2:n-40)?1:0)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:44}}>予想をコメントに</span></div></>;}
  case 0:{const cam=K.camMix([-5.5,2.6,9.8],[3.5,2.3,8.8],f/n);const q=s2>0?s2:n-90;return <><Stage3D cam={cam} look={[0,1.3,0]} mood="day" fov={36}><Hangar f={f}/></Stage3D>
    <div style={{position:'absolute',left:60,top:50,opacity:cl(f,8,22)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:50}}>1950年 アメリカ空軍</span></div>
    <div style={{position:'absolute',right:60,top:50,opacity:cl(f,s1>0?s1:80,(s1>0?s1:80)+14),textAlign:'right'}}><div style={{...lab,fontSize:44}}>パイロット</div><div style={{...big,fontSize:130,color:YEL,lineHeight:1}}>4,063<span style={{fontSize:70}}>人</span></div></div>
    <div style={{position:'absolute',left:0,right:0,top:600,textAlign:'center',opacity:cl(f,q,q+12),transform:`translateY(${(1-cl(f,q,q+12))*20}px)`}}><span style={{...chip('rgba(30,30,40,.88)'),fontSize:64}}>平均的な体の男は、何人？</span></div></>;}
  case 1:{const per=(n-20)/10;return <>
    <Pic x={760} y={940} h={800} c="#c9cfb3"/>
    {PARTS.map((p,k)=>{const at=6+k*per;const y=[180,420,470,700,520,560,640,360,300,780][k];const xl=[560,600,840,700,620,640,690,580,620,720][k];const w=[400,320,260,120,280,240,140,360,300,100][k];
      return <React.Fragment key={k}><div style={{position:'absolute',left:xl,top:y,width:w*cl(f,at,at+8),height:6,background:YEL,borderRadius:3,opacity:0.9}}/>
      <div style={{position:'absolute',left:1120,top:140+k*74,opacity:cl(f,at,at+6),fontFamily:SANS,fontWeight:900,fontSize:46,color:CREAM}}><span style={{display:'inline-block',width:64,height:52,borderRadius:10,background:YEL,color:'#15131a',textAlign:'center',marginRight:20,fontSize:38,lineHeight:'52px'}}>{k+1}</span>{k<5?p:'…'}</div></React.Fragment>;})}
    <div style={{position:'absolute',left:60,top:60,opacity:cl(f,s1>0?s1:40,(s1>0?s1:40)+8)}}><span style={{...chip(RED),fontSize:44}}>全部「真ん中あたり」の人は？</span></div></>;}
  case 2: case 3:{const idx=j===2?[0,1,2,3]:[3,4,5,6,7,8,9,10];const per=j===2?Math.max(20,(s1>0?s1:40)):0;
    const tk=(k:number)=>j===2?(k===0?4:subAt(i,1)+ (k-1)*Math.max(14,(n-subAt(i,1)-20)/3)):k*Math.max(6,(n-40)/9);
    const shown=idx.filter((_,k)=>f>=tk(k));const cur=STEPS[shown[shown.length-1]??idx[0]];
    return <>
    {idx.map((st,k)=>{const at=tk(k);const v=STEPS[st];const hmax=j===2?560:520;const h=Math.max(8,hmax*Math.sqrt(v/(j===2?4063:143)));const x=(j===2?360:180)+k*(j===2?320:200);
      return <div key={st} style={{position:'absolute',left:x,bottom:200,width:j===2?200:140,height:h*cl(f,at,at+12),background:v===0?RED:st===0?OLIVE:shade(OLIVE,0.15+k*0.05),borderRadius:'12px 12px 0 0',opacity:cl(f,at,at+4)}}>
        <div style={{...lab,position:'absolute',left:-80,right:-80,top:-80,textAlign:'center',fontSize:j===2?60:50}}>{v.toLocaleString()}</div>
        {st>0&&<div style={{position:'absolute',left:-40,right:-40,bottom:-58,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:32,color:CREAM}}>{st}か所目</div>}</div>;})}
    {j===3&&<div style={{...big,position:'absolute',right:120,top:140,fontSize:230,color:RED,transform:`scale(${pop(f,Math.max(tk(7),subAt(i,2)))})`}}>0人</div>}
    {j===2&&<div style={{position:'absolute',left:60,top:60}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:44}}>真ん中あたりに残った人数</span></div>}
    <div style={{position:'absolute',right:30,top:30,fontFamily:SANS,fontSize:22,color:'rgba(255,255,255,.8)',background:'rgba(10,10,14,.5)',padding:'4px 12px',borderRadius:6}}>出典：Daniels, G. S. (1952) The “Average Man”? 米空軍ライト航空開発センター</div></>;}
  case 4:{const cam=K.camMix([3.5,2.3,8.8],[0,2.5,8.6],f/n);const z=s1>0?Math.max(20,s1-14):30;return <><Stage3D cam={cam} look={[0,1.3,0]} mood="day" fov={36}><Hangar f={f} vanish={2} fast/></Stage3D>
    <AbsoluteFill style={{background:`rgba(15,15,20,${0.25*cl(f,z,z+16)})`}}/>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',opacity:cl(f,z,z+14),transform:`scale(${0.9+0.1*cl(f,z,z+14)})`}}><div style={{...lab,fontSize:52}}>平均的な体の男</div><div style={{...big,fontSize:200,color:'#ff6a5c',lineHeight:1.1}}>0人</div></div></>;}
  case 5:{const cam=K.camMix([6.0,5.2,8.0],[3.2,4.2,8.6],f/n);return <><Stage3D cam={cam} look={[0,1.4,0]} mood="day" fov={34}><Sieve3D f={f}/></Stage3D>
    <div style={{position:'absolute',left:0,right:0,top:46,display:'flex',justifyContent:'center',gap:18}}>
      {SIEVES.map((t,k)=>{const at=subAt(i,1)+k*9;return <div key={k} style={{transform:`scale(${pop(f,at)})`}}><span style={{...chip(k===5?PINK:YEL,'#15131a'),fontSize:44}}><span style={{opacity:.6,marginRight:8}}>{k+1}</span>{t}</span></div>;})}</div></>;}
  case 6:{const fall=cl(f,s1>0?s1:50,(s1>0?s1:50)+40);return <>
    <div style={{position:'absolute',left:220,top:640,width:1480,height:16,background:'repeating-linear-gradient(90deg,#c49565 0 30px,transparent 30px 44px)',opacity:0.9}}/>
    {Array.from({length:100},(_,k)=>{const r=Math.floor(k/25),c=k%25;const you=k===12;const drop=!you&&((k*37)%7<3);const dy=drop?fall*(260+((k*13)%5)*30):0;
      return <Pic key={k} x={250+c*59} y={300+r*112+dy} h={100} c={you?YEL:drop?'#7e8590':(k%2?BLUE:PINK)} female={k%2===0} o={drop?1-fall*0.7:1}/>;})}
    <div style={{position:'absolute',left:250+12*59-60,top:170,opacity:cl(f,8,16)}}><span style={{...chip(YEL,'#15131a'),fontSize:40}}>あなた ↓</span></div>
    <div style={{position:'absolute',left:60,top:40,opacity:cl(f,s1>0?s1:50,(s1>0?s1:50)+10)*(f>=(s2>0?s2:n-90)?0:1)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:44}}>真ん中の半分から外れたら、落ちる</span></div>
    {f>=(s2>0?s2:n-90)&&<div style={{...big,position:'absolute',left:0,right:0,top:20,textAlign:'center',fontSize:96,transform:`scale(${pop(f,s2>0?s2:n-90)})`}}>最後まで残れるか？</div>}
    <FHud n={100} f={f}/></>;}
  case 7:{const t=cl(f,s2>0?s2-6:70,(s2>0?s2:76)+10);return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:120,textAlign:'center',fontSize:60}}>日本の平均年収</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:200,textAlign:'center',fontSize:240,color:YEL,lineHeight:1,transform:`scale(${1-0.35*t}) translateY(${-t*120}px)`}}>{Math.round(cl(f,4,34,0,487))}<span style={{fontSize:120}}>万円</span></div>
    {Array.from({length:10},(_,k)=><Pic key={k} x={500+k*102} y={880} h={220} c={t>0.5&&k<4?BLUE:'#8b919b'} s={pop(f,(s2>0?s2:76)+k*2)} o={cl(f,(s2>0?s2:76)+k*2,(s2>0?s2:76)+k*2+6)}/>)}
    <div style={{position:'absolute',left:0,right:0,top:450,textAlign:'center',opacity:cl(f,(s3>0?s3:110),(s3>0?s3:110)+10)}}><span style={{...chip(RED),fontSize:58}}>届いているのは 10人に4人</span></div>
    <Src t="国税庁「令和7年分 民間給与実態統計調査」（1年を通じて勤務した給与所得者）"/></>;}
  case 8:return <>
    <Piggy x={620} y={500} c="#f2a3b3" s={1.6} f={f} at={4}/><Piggy x={1300} y={500} c="#f2a3b3" s={1.6} f={f} at={s1>0?s1:30}/>
    <div style={{position:'absolute',left:540,top:740,transform:`scale(${pop(f,8)})`}}><span style={{...chip(BLUE),fontSize:56}}>平均</span></div>
    <div style={{position:'absolute',left:1150,top:740,transform:`scale(${pop(f,(s1>0?s1:30)+4)})`}}><span style={{...chip(GREEN),fontSize:56}}>真ん中の人</span></div>
    {[620,1300].map((x,k)=><div key={k} style={{...big,position:'absolute',left:x-80,top:210+Math.sin((f+k*20)/8)*10,fontSize:160,color:YEL,opacity:cl(f,10+k*30,20+k*30)}}>？</div>)}
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:56}}>20代の貯金</div></>;
  case 9:{const a=cl(f,s2>0?s2:n/2,(s2>0?s2:n/2)+20);return <>
    <div style={{position:'absolute',left:260,top:360,width:1400,height:14,background:'repeating-linear-gradient(90deg,#c49565 0 30px,transparent 30px 44px)'}}/>
    {Array.from({length:14},(_,k)=>{const drop=k!==6;const t=drop?cl(f,10+k*3,50+k*3):0;return <Pic key={k} x={330+k*96} y={350+t*420} h={120} c={drop?'#8b919b':YEL} o={1-t*0.5}/>;})}
    <div style={{position:'absolute',left:1220,top:620,opacity:a,transform:`scale(${0.8+0.2*a})`}}><span style={{...chip(RED),fontSize:80}}>平均</span></div>
    <svg style={{position:'absolute',left:700,top:560,opacity:a}} width={520} height={200}><path d="M20 120 Q260 0 500 110" stroke={YEL} strokeWidth={14} fill="none" strokeDasharray="700" strokeDashoffset={700*(1-a)}/><polygon points="500,110 470,80 462,124" fill={YEL} opacity={a>0.95?1:0}/></svg>
    <div style={{position:'absolute',left:0,right:0,textAlign:'center',top:150,opacity:a}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:56}}>悪いのは、あなたではなく…</span></div></>;}
  case 10:return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:120,textAlign:'center',fontSize:56,opacity:cl(f,0,10)}}>国のデータで</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:210,textAlign:'center',fontSize:150,transform:`scale(${pop(f,6)})`}}>あなたの<span style={{color:YEL}}>「普通」</span>を<br/>ネタバレ</div>
    <div style={{position:'absolute',left:0,right:0,top:720,display:'flex',justifyContent:'center',gap:16}}>{SIEVES.map((t,k)=><div key={k} style={{transform:`scale(${pop(f,16+k*4)})`}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:40}}>ふるい{k+1} {t}</span></div>)}</div></>;
  case 11:{const h=cl(f,14,50);return <>
    <div style={{position:'absolute',left:200,top:200,transform:`scale(${pop(f,2)})`,transformOrigin:'0 0'}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>ふるい1</span><div style={{...big,fontSize:180,marginTop:20}}>身長</div></div>
    <div style={{position:'absolute',left:1250,top:120,width:30,height:760,background:'#d4a879',borderRadius:8}}/>
    {Array.from({length:16},(_,k)=><div key={k} style={{position:'absolute',left:1280,top:150+k*45,width:k%2?24:44,height:5,background:'#8a5f3a'}}/>)}
    <div style={{position:'absolute',left:1220,top:880-700*h,width:300,height:18,background:'#8a5f3a',borderRadius:6}}/>
    <Pic x={1420} y={880} h={700*h+20} c={BLUE} o={cl(f,10,20)}/>
    <FHud n={100} f={f}/></>;}
  }return null;};

const IS3D=(i:number)=>[0,1,3,22,30,36,45,56,67,78,86,89,90,93].includes(i);
const XF=14;
const Layer:React.FC<{i:number;f:number}>=({i,f})=><AbsoluteFill>
  <Back c={bg25(i)} f={START[i]+f} seed={i}/>
  {IS3D(i)?<AbsoluteFill><Scene i={i} f={f}/><AbsoluteFill style={{background:'rgba(20,24,34,.12)'}}/></AbsoluteFill>:<Enter i={i} f={f}><Scene i={i} f={f}/></Enter>}
</AbsoluteFill>;
export const Ep25:React.FC=()=>{const F=useCurrentFrame();let i=0;while(i<T.length-1&&F>=START[i+1])i++;const f=F-START[i];
  const x=i>0&&f<XF?io(f,0,XF):1;
  return <AbsoluteFill style={{background:'#111'}}>
    {x<1&&<Layer i={i-1} f={T[i-1].frames+f}/>}
    <AbsoluteFill style={{opacity:x}}><Layer i={i} f={f}/></AbsoluteFill>
    <Sub i={i} f={f}/>
  </AbsoluteFill>;};
