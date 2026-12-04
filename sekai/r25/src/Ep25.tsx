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
const Photo:React.FC<{src:string;f:number;n:number;z0?:number;z1?:number;ox?:string;dim?:number}>=({src,f,n,z0=1.02,z1=1.1,ox='50% 50%',dim=0})=>
  <AbsoluteFill style={{overflow:'hidden'}}><Img src={staticFile('ft/'+src)} style={{width:1920,height:1080,objectFit:'cover',transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox,filter:`brightness(${0.95-dim})`}}/></AbsoluteFill>;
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
const PILOTS=Array.from({length:21},(_,k)=>({x:-3+(k%7)*1.0,z:1.0+Math.floor(k/7)*1.0,ord:(k*7+3)%21}));
const Hangar:React.FC<{f:number;vanish?:number;fast?:boolean}>=({f,vanish=-1,fast=false})=><>
  <K.BaseBoard w={16} d={11} kind="stone"/>
  <K.B p={[-6,3,-4.6]} s={[4,6,0.3]} c="#9aa49a"/><K.B p={[6,3,-4.6]} s={[4,6,0.3]} c="#9aa49a"/><K.B p={[0,5.4,-4.6]} s={[8,1.2,0.3]} c="#8a948a"/>
  {[-6,-2,2,6].map(x=><K.B key={x} p={[x,6.1,0]} s={[0.25,0.25,9.6]} c="#5b6066"/>)}
  {[-3,0,3].map(z=><K.B key={z} p={[0,6.1,z]} s={[16,0.2,0.2]} c="#5b6066"/>)}
  {[-8,8].map(x=><K.B key={x} p={[x,3,0]} s={[0.3,6,9.4]} c="#a3ab9f"/>)}
  <Plane3D p={[0.6,0,-2.2]} prop={f*0.06}/>
  {PILOTS.map((d,k)=>{const st=fast?1.2:4,du=fast?10:16;const t=vanish<0?1:1-io(f,vanish+d.ord*st,vanish+d.ord*st+du);if(t<=0.01)return null;
    return <K.G key={k} p={[d.x,0,d.z]} s={t}><K.Doll kind="m" body={OLIVE} hair="#3a2a1e" base={false}/><K.Blob s={[0.45,0.45]} o={0.8}/></K.G>;})}
</>;
// ふるい（3D）
const Sieve3D:React.FC<{f:number}>=({f})=>{const R=2.8,Y=1.7;return <>
  <K.BaseBoard w={14} d={10} kind="wood"/>
  <K.Tor p={[0,Y,0]} r={R} t={0.14} rot={[Math.PI/2,0,0]} c="#c49565" rough={0.7}/>
  <K.Cy p={[0,Y-0.12,0]} r1={R+0.08} r2={R+0.02} h={0.26} c="#d4a879" seg={48} o={0.95}/>
  {Array.from({length:13},(_,k)=>{const x=-R+0.3+k*(2*R-0.6)/12;const L=2*Math.sqrt(R*R-x*x);return <React.Fragment key={k}><K.B p={[x,Y,0]} s={[0.035,0.035,L]} c="#6b6f78" rad={0} metal={0.4}/><K.B p={[0,Y,x]} s={[L,0.035,0.035]} c="#6b6f78" rad={0} metal={0.4}/></React.Fragment>;})}
  {[0,1,2,3].map(k=>{const a=k*Math.PI/2+Math.PI/4;return <K.Cy key={k} p={[Math.cos(a)*R*0.92,Y/2,Math.sin(a)*R*0.92]} r1={0.08} h={Y} c="#b0804f"/>;})}
  <K.Crowd p={[0,Y+0.02,-1.4]} n={24} cols={6} gap={0.62} f={f} seed={3}/>
  {Array.from({length:5},(_,k)=>{const t=((f*0.5+k*37)%90)/90;const sc=0.6*Math.min(1,t*8,(1-t)*8);return <K.G key={k} p={[-1.6+k*0.8,Y-0.2-t*1.4,0.6-(k%2)*1.0]} s={sc} rx={t*0.6}><K.Doll kind={k%2?'w':'m'} body={k%2?PINK:BLUE} base={false} face="surprise"/></K.G>;})}
</>;};
const Piggy:React.FC<{x:number;y:number;c:string;s?:number;f:number;at:number}>=({x,y,c,s=1,f,at})=><svg style={{position:'absolute',left:x-160,top:y-130,transform:`scale(${pop(f,at)*s})`}} width={320} height={260} viewBox="0 0 320 260">
  <ellipse cx="160" cy="140" rx="130" ry="95" fill={c}/><circle cx="270" cy="130" r="38" fill={shade(c,-0.1)}/><ellipse cx="282" cy="122" rx="6" ry="9" fill="#5a3340"/><ellipse cx="282" cy="140" rx="6" ry="9" fill="#5a3340"/>
  <polygon points="100,62 120,20 140,58" fill={shade(c,-0.1)}/><circle cx="225" cy="110" r="9" fill="#2a1d22"/><rect x="130" y="45" width="60" height="10" rx="5" fill="#5a3340"/>
  {[80,120,200,240].map(px=><rect key={px} x={px-14} y="210" width="28" height="44" rx="10" fill={shade(c,-0.12)}/>)}</svg>;
const FHud:React.FC<{n:number;f:number}>=({n,f})=><div style={{position:'absolute',right:34,top:30,display:'flex',alignItems:'center',gap:14,background:'rgba(15,15,20,.75)',padding:'10px 20px',borderRadius:12,opacity:cl(f,0,10)}}>
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>残っている普通の人</span><span style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:YEL}}>{n}人</span></div>;
const STEPS=[4063,1055,302,143,73,28,12,6,3,2,0];
const PARTS=['身長','胸まわり','袖丈','股下','胴まわり','6','7','8','9','10'];
const SIEVES=['年収','貯金','身長','睡眠','恋人','経験人数'];

// ---------- 各シーン ----------
const MAP=[0,4,101,5,103,1,2,3,7,8,9,10,11];
const Scene:React.FC<{i:number;f:number}>=({i,f})=>{const j=MAP[i];const n=T[i].frames;const s1=subAt(i,1),s2=subAt(i,2),s3=subAt(i,3);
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

const IS3D=(i:number)=>[0,1,3].includes(i);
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
