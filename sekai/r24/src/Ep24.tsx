// 24話「あなたの老後資金をネタバレ」全編。比喩＝65歳の誕生日に渡される1冊の通帳。
// 字幕は関心チャンネル式（灰色帯・黒字）。男＝青・女＝ピンク。効果音なし。数字の出典は episodes/24_rougo/script.py 先頭。
import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate,Easing,OffthreadVideo,Img,staticFile} from 'remotion';
import * as K from './DKit';
import tl from './tl.json';

export const T:any=tl;
export const FPS=30;
export const START:number[]=T.map((_:any,i:number)=>T.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
export const TOTAL:number=T.reduce((a:number,x:any)=>a+x.frames,0);
const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
const SERIF='"Noto Serif CJK JP","Hiragino Mincho ProN",serif';
const BLUE='#4f8fdc', PINK='#ec7aa4', RED='#ff5a4e', YEL='#ffd25a', CREAM='#f6efe2', GREEN='#5fbf8f', NAVY='#22305a', GOLD='#d9b35a';
const cl=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
const io=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const pop=(f:number,at:number)=>interpolate(f,[at,at+7,at+12],[0,1.12,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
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
const Sub:React.FC<{i:number;f:number}>=({i,f})=>{const t=f/FPS;const s=T[i].subs.find((x:any)=>x[0]<=t&&t<x[1]+0.15);if(!s)return null;
  return <div style={{position:'absolute',left:0,right:0,bottom:0,height:132,background:'rgba(222,222,222,.94)',borderTop:'3px solid rgba(0,0,0,.12)',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div style={{fontFamily:SANS,fontWeight:900,fontSize:s[2].length>34?42:50,color:'#111',letterSpacing:1,textAlign:'center',lineHeight:1.25,padding:'0 60px'}}>{s[2].replace(/([？！])。$/,'$1')}</div></div>;};
const Src:React.FC<{t:string;light?:boolean}>=({t,light})=><div style={{position:'absolute',left:30,bottom:146,fontFamily:SANS,fontWeight:500,fontSize:22,color:light?'rgba(30,30,30,.8)':'rgba(255,255,255,.82)',background:light?'rgba(255,255,255,.6)':'rgba(10,10,14,.5)',padding:'4px 12px',borderRadius:6}}>出典：{t}</div>;
const Hud:React.FC<{n:number;f:number;at?:number}>=({n,f,at=0})=><div style={{position:'absolute',right:34,top:30,opacity:cl(f,at,at+10),display:'flex',alignItems:'center',gap:12,background:'rgba(15,15,20,.72)',padding:'10px 18px',borderRadius:12}}>
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>ネタバレ</span>
  {Array.from({length:5},(_,k)=><div key={k} style={{width:30,height:30,borderRadius:'50%',border:`4px solid ${YEL}`,background:k<n?YEL:'transparent'}}/>)}
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:YEL}}>{n}/5</span></div>;
const Enter:React.FC<{i:number;f:number;children:any}>=({i,f,children})=>{const k=cl(f,0,12);const d=['right','left','zoom','up'][i%4];
  const tr=d==='right'?`translateX(${(1-k)*120}px)`:d==='left'?`translateX(${-(1-k)*120}px)`:d==='up'?`translateY(${(1-k)*80}px)`:`scale(${0.92+0.08*k})`;
  const z=1+0.03*(f/(T[i].frames));
  return <AbsoluteFill style={{opacity:k,transform:`${tr} scale(${z})`}}>{children}</AbsoluteFill>;};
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

// ---------- 各シーン ----------
const Scene:React.FC<{i:number;f:number}>=({i,f})=>{const n=T[i].frames;const s1=subAt(i,1),s2=subAt(i,2),s3=subAt(i,3);
  switch(i){
  case 0:{const v=cl(f,2,44,0,2683);return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:150,textAlign:'center',fontSize:70,opacity:cl(f,0,10)}}>60代の貯蓄の平均</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:270,textAlign:'center',fontSize:300,lineHeight:1,color:YEL,transform:`scale(${f>44?1+0.05*Math.max(0,1-(f-44)/10):1})`}}>{Math.round(v).toLocaleString()}<span style={{fontSize:150}}>万円</span></div>
    {Array.from({length:9},(_,k)=><HouseIcon key={k} x={420+k*135} y={880+Math.sin((f+k*8)/9)*3} w={120} s={pop(f,8+k*3)}/>)}
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」二人以上世帯"/></>;}
  case 1:{const t=cl(f,12,40);const v=2683-(2683-1400)*t;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:150,textAlign:'center',fontSize:70}}>{t<0.5?'60代の貯蓄の平均':'ちょうど真ん中の家'}</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:270,textAlign:'center',fontSize:300,lineHeight:1,color:t>0.9?'#fff':YEL}}>{Math.round(v).toLocaleString()}<span style={{fontSize:150}}>万円</span></div>
    <div style={{position:'absolute',left:0,right:0,top:640,textAlign:'center',opacity:cl(f,40,50)}}><span style={{...chip(RED),fontSize:60}}>平均より 1283万円 少ない</span></div>
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」（中央値）"/></>;}
  case 2:{return <>
    <div style={{...lab,position:'absolute',left:110,top:110,fontSize:60}}>ひとり暮らしの60代</div>
    <div style={{position:'absolute',left:110,top:200}}><span style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:CREAM}}>真ん中の人の貯蓄</span>
      <div style={{...big,fontSize:200,lineHeight:1.1,color:YEL,transform:`scale(${pop(f,10)})`,transformOrigin:'0 50%'}}>300<span style={{fontSize:100}}>万円</span></div></div>
    {Array.from({length:10},(_,k)=>{const emp=k<3&&f>s1;return <Passbook key={k} x={1010+(k%5)*190} y={k<5?330:620} s={0.46} f={f} at={6+k*3} empty={emp} c={PINK} bal={emp?0:undefined as any} rot={emp?-4:0}/>;})}
    <div style={{position:'absolute',left:110,top:640,opacity:cl(f,s1,s1+10)}}><span style={{...chip(RED),fontSize:66}}>およそ3人に1人は 0円</span></div>
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」単身世帯（60代 中央値300万円・非保有30.4%）"/></>;}
  case 3:return <><Clip src="v_7118320.mp4" f={f} n={n}/><Shade o={0.25}/></>;
  case 4:{const cam=K.camMix([0,4.4,7.4],[0,3.8,6.0],f/n);const bal=cl(f,s1,s1+20);return <>
    <Stage3D cam={cam} look={[0,1.0,-0.4]} mood="dusk">
      <K.BaseBoard w={10} d={8}/><K.Rug p={[0,0,0]} s={[5,3.4]} c="#d9c6a8"/>
      <K.Table p={[0,0,0]} r={1.2}/>
      <K.B p={[-0.15,0.79,0.1]} s={[0.9,0.06,0.64]} c="#2c3d6e" rad={0.02}/><K.B p={[-0.15,0.825,-0.12]} s={[0.9,0.01,0.05]} c="#d9b35a" rad={0}/>
      <K.Coins p={[0.75,0.76,-0.1]} s={0.5} n={4}/>
      <K.Lamp p={[-1.0,0.76,-0.55]} s={0.9} on/>
      <K.Doll p={[0,0,-1.6]} kind="w" body={PINK} s={1.15} armL={0.6} armR={0.6}/>
    </Stage3D>
    <div style={{position:'absolute',right:40,top:40,background:'rgba(255,255,255,.95)',borderRadius:14,padding:'12px 26px',fontFamily:SANS,fontWeight:900,boxShadow:'0 8px 0 rgba(0,0,0,.25)'}}>
      <div style={{fontSize:28,color:'#777'}}>65歳の通帳　残高</div><div style={{fontSize:64,color:'#1f1b24'}}>{f<s1?'？？？万円':'あと何年？'}</div></div>
    <div style={{position:'absolute',left:60,top:60,opacity:bal}}><span style={{...chip(RED),fontSize:58}}>何歳で 0円 になる？</span></div></>;}
  case 5:return <>{[0,1,2].map(k=><PersonCard key={k} k={k} x={420+k*540} y={230} f={f} at={4+k*8}/>)}</>;
  case 6:{const at=[0,s1,s3>s2?s3:s2];return <>{[0,1,2].map(k=><PersonCard key={k} k={k} x={420+k*540} y={190} f={30} at={0} hi={f>=at[k]&&(k===2||f<at[k+1])} dim={f<at[k]}/>)}
    {[0,1,2].map(k=><Passbook key={k} x={420+k*540} y={790} s={0.58} c={PEOPLE[k].c} f={f} at={at[k]+6} bal={null}/>)}</>;}
  case 7:{return <>
    <div style={{position:'absolute',left:560,top:220,width:800,height:420,...card,background:'#fffaf0',transform:`scale(${pop(f,4)}) rotate(-3deg)`,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column'}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:52,color:'#8a5a2a'}}>老後に必要なお金</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:200,color:'#1f1b24',lineHeight:1.1}}>2000<span style={{fontSize:100}}>万円</span></div></div>
    <div style={{...big,position:'absolute',left:1340,top:120,fontSize:280,color:RED,transform:`scale(${pop(f,s1)}) rotate(12deg)`}}>？</div>
    <div style={{position:'absolute',left:0,right:0,top:720,textAlign:'center',opacity:cl(f,s2>0?s2:60,(s2>0?s2:60)+10)}}><span style={{...chip(BLUE),fontSize:56}}>あなたにとっては、いくら？</span></div></>;}
  case 8:{const d=['0','300','300×0.22','66','66＋85','151'][Math.min(5,Math.floor(cl(f,20,n-10,0,5.99)))];return <>
    <Calc x={750} y={150} disp={d} f={f} at={2} press={Math.floor(f/9)%16}/>
    <div style={{position:'absolute',left:170,top:330,transform:`scale(${pop(f,s1)})`,transformOrigin:'0 0'}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>電卓を用意</span></div>
    <div style={{position:'absolute',left:1260,top:330,opacity:cl(f,10,20)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:48}}>第3章で計算</span></div></>;}
  case 9:{// シネマティック3D：夜の机に3冊の通帳、低い位置からゆっくり寄る
    const t=io(f,0,n);const cam=[Math.sin(-0.5+0.35*t)*3.6*(1-0.25*t),1.35-0.25*t,Math.cos(-0.5+0.35*t)*3.6*(1-0.25*t)];const look=[0,0.82,0];
    const P=[[-0.75,0.1],[0,-0.05],[0.75,0.1]];
    return <><Stage3D cam={cam} look={look} mood="night" fov={30}>
      <K.BaseBoard w={10} d={8}/><K.Rug p={[0,0,0]} s={[5,3.4]} c="#6a5a7a"/>
      <K.Table p={[0,0,0]} r={1.4} s={1}/>
      <K.Lamp p={[-1.05,0.76,-0.55]} s={1.1} on/>
      {P.map(([x,z],k)=><React.Fragment key={k}><K.B p={[x,0.8,z]} s={[0.5,0.035,0.36]} c={PEOPLE[k].c} rad={0.015} r={[0,(k-1)*0.18,0]}/><K.B p={[x,0.82,z-0.12]} s={[0.5,0.004,0.025]} c="#d9b35a" rad={0} r={[0,(k-1)*0.18,0]}/></React.Fragment>)}
      <K.Coins p={[0.2,0.76,0.55]} s={0.35} n={5}/>
    </Stage3D>
    {P.map(([x,z],k)=>{const q=K.proj3(cam,look,30,[x,0.82,z]);return <div key={k} style={{position:'absolute',left:q[0]-120,top:q[1]+40,width:240,textAlign:'center',opacity:cl(f,10+k*8,20+k*8)}}><span style={{...chip(PEOPLE[k].c),fontSize:40}}>{PEOPLE[k].n}</span></div>;})}
    <div style={{...big,position:'absolute',left:0,right:0,top:90,textAlign:'center',fontSize:100,opacity:cl(f,14,26)}}>最初に空になるのは？</div></>;}
  case 10:{const docs=[['家計調査','総務省','#5c7fb0'],['年金の統計','厚生労働省・日本年金機構','#8a6aa8'],['生命表','厚生労働省','#4f9a7c']];const out=io(f,n-80,n-56);return <>
    {docs.map((d,k)=><div key={k} style={{position:'absolute',left:110+k*580,top:290-out*700,width:540,height:300,opacity:1-cl(f,n-80,n-64),transform:`scale(${pop(f,2+k*12)}) rotate(${(k-1)*3}deg)`,...card}}>
      <div style={{height:24,background:d[2],borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:60,color:'#1f1b24',padding:'50px 30px 12px'}}>{d[0]}</div>
      <div style={{fontFamily:SANS,fontWeight:700,fontSize:30,color:'#555',padding:'0 30px'}}>{d[1]}</div></div>)}
    <div style={{position:'absolute',left:0,right:0,top:330,display:'flex',justifyContent:'center',gap:40,opacity:cl(f,n-70,n-56)}}>
      {Array.from({length:5},(_,k)=><div key={k} style={{width:180,height:180,borderRadius:'50%',border:`12px solid ${YEL}`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SERIF,fontWeight:900,fontSize:100,color:YEL,transform:`scale(${pop(f,n-66+k*5)})`}}>{k+1}</div>)}</div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:600,textAlign:'center',fontSize:64,opacity:cl(f,n-50,n-40)}}>通帳の残高を決める数字</div>
    <Hud n={0} f={f} at={n-30}/></>;}
  case 11:return <ChapCard no={1} title="平均と、真ん中" f={f}/>;
  case 12:return <><Doc t="家計の金融行動に関する世論調査" s="金融経済教育推進機構（J-FLEC）2025年・5000世帯" c="#5c7fb0" f={f} x={100} y={220} w={980}/>
    <div style={{position:'absolute',left:1120,top:260,textAlign:'center',width:700,opacity:cl(f,s1,s1+10)}}>
      <div style={{...lab,fontSize:50}}>60代・二人以上の家</div><div style={{...lab,fontSize:44,color:'#d6dbe4',marginTop:10}}>貯蓄の平均</div>
      <div style={{...big,fontSize:170,color:YEL,transform:`scale(${pop(f,s1+8)})`}}>2683<span style={{fontSize:80}}>万円</span></div></div>
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」"/></>;
  case 13:return <><Clip src="v_5638343.mp4" f={f} n={n}/><Shade side="left" o={0.6}/>
    <div style={{position:'absolute',left:80,top:140,opacity:cl(f,10,22)}}><div style={{...lab,fontSize:56}}>平均 2683万円</div><div style={{...big,fontSize:120,color:YEL,marginTop:10}}>もう安心？</div></div></>;
  case 14:{const at=s1>0?s1:40;return <><Photo src="p_20343263.jpg" f={f} n={n} dim={0.55}/>
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:54}}>60代の家を、貯蓄の少ない順に100軒</div>
    {Array.from({length:100},(_,k)=>{const r=Math.floor(k/25),c=k%25;const mid=k===49;return <HouseIcon key={k} x={260+c*58} y={300+r*120} w={58} s={pop(f,4+k*0.35)} c={mid&&f>at?YEL:'#f3e3c3'}/>;})}
    <div style={{position:'absolute',left:260+24*58-40,top:240+1*120-170,transform:`scale(${pop(f,at+10)})`,transformOrigin:'50% 100%'}}><div style={{...chip(RED),fontSize:48}}>50軒目</div></div>
    <div style={{position:'absolute',left:0,right:0,top:780,textAlign:'center',opacity:cl(f,at+20,at+30)}}><span style={{...chip(YEL,'#15131a'),fontSize:66}}>真ん中の家：1400万円</span></div></>;}
  case 15:return <><VBars items={[{l:'平均',v:2683,c:'#9aa0aa',t:'2683万'},{l:'真ん中',v:1400,c:YEL,t:'1400万',at:8}]} max={2900} f={f} x={460} y={230} w={1000} h={560} bw={260}/>
    <div style={{position:'absolute',left:1180,top:300,transform:`scale(${pop(f,24)})`}}><span style={{...chip(RED),fontSize:60}}>約1300万円の差</span></div></>;
  case 16:{const D=[['0円',12.8],['〜300万',11.6],['〜700万',10.8],['〜1500万',15.2],['〜3000万',20.4],['3000万〜',27.2]];return <>
    <VBars items={D.map(([l,v],k)=>({l:l as string,v:v as number,c:k===5?RED:k===0?'#9aa0aa':BLUE,at:k*5}))} max={30} f={f} x={220} y={240} w={1480} h={540} bw={170} title="60代・二人以上の貯蓄（割合）" fs={54}/>
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」より作成"/></>;}
  case 17:{// シネマティック3D：夕暮れの住宅街。小さな家の列の奥に、1軒だけ大きな家
    const t=io(f,0,n);const cam=[-6.0+6.5*t,1.4+0.9*t,9.5-1.5*t];const look=[-2.5+5.5*t,1.3+0.7*t,-1.0];
    return <><Stage3D cam={cam} look={look} mood="dusk" fov={34} area={16}>
      <K.BaseBoard w={20} d={10} kind="grass"/><K.Road p={[0,0,1.6]} rot={Math.PI/2} len={20} w={1.8}/>
      {Array.from({length:7},(_,k)=><K.House key={k} p={[-7.2+k*1.7,0,-0.6]} s={0.55} c={['#f3e3c3','#e8d6c0','#f0e6d2'][k%3]} lit={k%2===0} chimney={false}/>)}
      <K.House p={[5.6,0,-1.6]} s={1.9} c="#fff1c9" roof="#b8862b" lit/>
      <K.Coins p={[3.9,0,0.2]} s={0.9} n={9}/><K.Coins p={[4.6,0,0.6]} s={0.9} n={12}/>
      {[-4.5,0.5].map((x,k)=><K.StreetLamp key={k} p={[x,0,2.7]} on s={0.9}/>)}
      <K.Tree p={[-8.6,0,-1.4]} s={1.2}/><K.Tree p={[8.4,0,-2.2]} s={1.3}/>
    </Stage3D>
    {(()=>{const q=K.proj3(cam,look,34,[5.6,4.4,-1.6]);return <div style={{position:'absolute',left:q[0]-260,top:Math.max(40,q[1]-150),width:520,textAlign:'center',opacity:cl(f,s1,s1+12)}}><span style={{...chip(RED),fontSize:40}}>年収1200万円以上</span><div style={{...big,fontSize:84,color:YEL,whiteSpace:'nowrap'}}>平均5635万</div></div>;})()}
    <div style={{...lab,position:'absolute',left:90,top:70,fontSize:58,opacity:cl(f,0,10)}}>上の一握りが、平均を引っぱる</div>
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」年収別"/></>;}
  case 18:{const v=io(f,10,40,700,2683);const a=-80+160*(v/3000);return <>
    <svg style={{position:'absolute',left:560,top:180}} width={800} height={480} viewBox="0 0 800 480">
      <path d="M80 420 A320 320 0 0 1 720 420" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={60}/>
      <path d="M80 420 A320 320 0 0 1 720 420" fill="none" stroke={YEL} strokeWidth={60} strokeDasharray={`${1005*v/3000} 2000`}/>
      <g transform={`rotate(${a} 400 420)`}><line x1={400} y1={420} x2={400} y2={140} stroke="#fff" strokeWidth={16} strokeLinecap="round"/></g><circle cx={400} cy={420} r={30} fill="#fff"/></svg>
    <div style={{...lab,position:'absolute',left:0,right:0,top:120,textAlign:'center',fontSize:56}}>平均メーター</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:640,textAlign:'center',fontSize:110,color:YEL}}>{Math.round(v)}万円</div>
    <Pic x={1520} y={830} h={300} c={GOLD} s={pop(f,8)}/><div style={{position:'absolute',left:1420,top:480,transform:`scale(${pop(f,12)})`}}><span style={{...chip(GOLD,'#15131a'),fontSize:40}}>お金持ち 1人</span></div>
    {[0,1,2,3].map(k=><Pic key={k} x={200+k*110} y={830} h={220} c="#9aa0aa" s={pop(f,4+k*3)}/>)}
    <div style={{position:'absolute',left:140,top:520,opacity:cl(f,s1,s1+10)}}><span style={{...chip(RED),fontSize:46}}>数字の中だけ、全員お金持ち</span></div></>;}
  case 19:return <><Photo src="p_8896605.jpg" f={f} n={n} dim={0.5}/>
    {Array.from({length:8},(_,k)=>{const emp=k===5&&f>s1+6;return <HouseIcon key={k} x={300+k*190} y={640} w={170} dark={emp} s={pop(f,4+k*3)}/>;})}
    <div style={{position:'absolute',left:300+5*190-90,top:660,width:180,textAlign:'center',transform:`scale(${pop(f,s1+12)})`}}><span style={{...chip(RED),fontSize:46}}>0円</span></div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:150,textAlign:'center',fontSize:66,opacity:cl(f,s1,s1+10)}}>8軒に1軒は、貯蓄0円（12.8%）</div>
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」二人以上・60代"/></>;
  case 20:return <><VBars items={[{l:'平均',v:1364,c:'#9aa0aa',t:'1364万',at:s1},{l:'真ん中',v:300,c:PINK,t:'300万',at:s2>0?s2:s1+30}]} max={1500} f={f} x={460} y={240} w={1000} h={540} bw={260} title="ひとり暮らしの60代の貯蓄"/>
    <Src t="金融経済教育推進機構「家計の金融行動に関する世論調査2025」単身世帯"/></>;
  case 21:return <>{Array.from({length:10},(_,k)=>{const emp=[1,4,8].includes(k);return <Passbook key={k} x={300+(k%5)*330} y={k<5?330:640} s={0.62} f={f} at={2+k*3} empty={emp&&f>s1} c={PINK} bal={emp&&f>s1?0:undefined as any}/>;})}
    <div style={{...big,position:'absolute',left:0,right:0,top:100,textAlign:'center',fontSize:90,color:YEL,transform:`scale(${pop(f,4)})`}}>30.4%</div></>;
  case 22:return <div style={{position:'absolute',left:310,top:200,width:1300,height:520,...card,background:'#fffaf0',transform:`scale(${pop(f,2)})`}}>
    <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#8a5a2a',padding:'50px 60px 0'}}>この動画の「貯蓄」</div>
    <div style={{display:'flex',gap:40,padding:'40px 60px'}}>
      <div style={{flex:1,background:'#e3efe6',borderRadius:16,padding:30,fontFamily:SANS,fontWeight:900,fontSize:44,color:'#245a3a'}}>◎ 将来のために<br/>取っておくお金</div>
      <div style={{flex:1,background:'#eee',borderRadius:16,padding:30,fontFamily:SANS,fontWeight:900,fontSize:44,color:'#777',opacity:cl(f,30,40)}}>× 毎月の生活費の<br/>出し入れ分</div></div></div>;
  case 23:{const at=[0,subAt(23,2)||60];return <>{[0,1,2].map(k=><Passbook key={k} x={420+k*540} y={450} s={0.95} c={PEOPLE[k].c} name={PEOPLE[k].n} f={30} at={0} bal={f>(k===1?at[1]:12+k*8)?(k===1?1400:300):null} note={k===1?'二人以上の真ん中':'ひとり暮らしの真ん中'}/>)}</>;}
  case 24:return <NetaCard no={1} text="老後の貯蓄は|平均ではなく、真ん中で見る" f={f} n={n}/>;
  case 25:return <ChapCard no={2} title="老後2000万円の今の値段" f={f}/>;
  case 26:return <><Clip src="v_8420585.mp4" f={f} n={n}/><Shade side="left" o={0.55}/>
    <div style={{position:'absolute',left:80,top:120,opacity:cl(f,s1>0?s1:30,(s1>0?s1:30)+10)}}><div style={{...lab,fontSize:52}}>65歳以上・夫婦だけ・無職の家</div><div style={{...lab,fontSize:40,color:'#e6e6e6',marginTop:12}}>総務省「家計調査」2025年</div></div></>;
  case 27: case 28: case 29: case 30:{const inc=i===27?cl(f,4,16):1;const tax=i===28?cl(f,10,30):i>28?1:0;const sp=i===29?cl(f,4,24):i>29?1:0;const red=i===30?pop(f,4):0;return <>
    <div style={{position:'absolute',left:300,top:760-500*inc,width:420,height:500*inc,background:GREEN,borderRadius:'16px 16px 0 0',overflow:'hidden'}}>
      <div style={{position:'absolute',left:0,right:0,top:0,height:500*0.129*tax,background:'#9aa0aa'}}/></div>
    <div style={{...lab,position:'absolute',left:300,width:420,top:220-90,textAlign:'center',fontSize:46,opacity:inc}}>入ってくる</div>
    <div style={{...big,position:'absolute',left:250,width:520,top:400,textAlign:'center',fontSize:96,opacity:inc}}>{tax>0.5?'22.2':'25.4'}<span style={{fontSize:50}}>万</span></div>
    {tax>0&&<div style={{position:'absolute',left:740,top:262,opacity:tax}}><span style={{...chip('#6b7080'),fontSize:38}}>税・保険料 −3.3万</span></div>}
    <div style={{position:'absolute',left:1200,top:760-560*sp,width:420,height:560*sp,background:'#e9963e',borderRadius:'16px 16px 0 0'}}/>
    <div style={{...lab,position:'absolute',left:1200,width:420,top:110,textAlign:'center',fontSize:46,opacity:sp}}>使うお金</div>
    <div style={{...big,position:'absolute',left:1150,width:520,top:400,textAlign:'center',fontSize:96,opacity:sp}}>26.4<span style={{fontSize:50}}>万</span></div>
    <div style={{position:'absolute',left:250,right:250,top:766,height:8,background:'rgba(255,255,255,.7)'}}/>
    {i===30&&<><div style={{position:'absolute',left:300,top:760-560,width:420,height:60,border:`6px dashed ${RED}`,borderRadius:12,opacity:red}}/>
      <div style={{...big,position:'absolute',left:0,right:0,top:820,textAlign:'center',fontSize:0}}/>
      <div style={{position:'absolute',left:720,top:430,width:480,textAlign:'center',transform:`scale(${red})`}}><span style={{...chip(RED),fontSize:62}}>毎月 −4.2万円</span></div></>}
    <div style={{...lab,position:'absolute',left:0,right:0,top:800,textAlign:'center',fontSize:40,color:CREAM}}>65歳以上の夫婦（1か月）</div>
    <Src t="総務省「家計調査 家計収支編 2025年平均」夫婦高齢者無職世帯"/></>;}
  case 31:return <><Pic x={760} y={800} h={420} c={PINK} female s={pop(f,2)}/>
    <div style={{position:'absolute',left:1000,top:300,transform:`scale(${pop(f,10)})`,transformOrigin:'0 50%'}}><div style={{...lab,fontSize:52}}>ひとり暮らし（65歳以上）</div><div style={{...big,fontSize:150,color:'#ffb3ab'}}>毎月−3万円</div></div>
    <Src t="総務省「家計調査 家計収支編 2025年平均」高齢単身無職世帯"/></>;
  case 32:return <div style={{position:'absolute',left:360,top:200,width:1200,height:520,background:'#fdfdfb',borderRadius:8,boxShadow:'0 14px 0 rgba(0,0,0,.3)',transform:`scale(${pop(f,2)}) rotate(-2deg)`}}>
    <div style={{fontFamily:SERIF,fontWeight:900,fontSize:44,color:'#333',padding:'26px 40px',borderBottom:'4px double #333'}}>2019年6月</div>
    <div style={{fontFamily:SERIF,fontWeight:900,fontSize:110,color:'#111',padding:'40px 40px 0',lineHeight:1.2}}>老後<span style={{color:'#c22'}}>2000万円</span>不足</div>
    <div style={{fontFamily:SANS,fontWeight:700,fontSize:36,color:'#555',padding:'20px 40px'}}>金融審議会 市場ワーキング・グループ報告書</div></div>;
  case 33: case 34:{const parts=['5.5万円','×12か月','×30年'];return <>
    <div style={{position:'absolute',left:0,right:0,top:260,display:'flex',justifyContent:'center',gap:30}}>{parts.map((p,k)=><div key={k} style={{...card,padding:'30px 40px',fontFamily:SANS,fontWeight:900,fontSize:90,color:'#1f1b24',transform:`scale(${i===33?pop(f,8+k*18):1})`}}>{p}</div>)}</div>
    {i===33&&<div style={{position:'absolute',left:0,right:0,top:560,textAlign:'center',opacity:cl(f,4,14)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:46}}>毎月の赤字 × 年数</span></div>}
    {i===34&&<><div style={{...big,position:'absolute',left:0,right:0,top:500,textAlign:'center',fontSize:180,color:YEL,transform:`scale(${pop(f,s2>0?s2-20:30)})`}}>＝約2000万円</div>
      <div style={{position:'absolute',left:0,right:0,top:760,textAlign:'center',opacity:cl(f,s3>0?s3:n-60,(s3>0?s3:n-60)+10)}}><span style={{...chip(RED),fontSize:52}}>正体は、ただの掛け算</span></div></>}
    <Src t="金融審議会「高齢社会における資産形成・管理」報告書（2019）"/></>;}
  case 35: case 36:{const parts=['4.2万円','×12か月','×25年'];return <>
    <div style={{position:'absolute',left:0,right:0,top:220,display:'flex',justifyContent:'center',gap:30}}>{parts.map((p,k)=><div key={k} style={{...card,padding:'30px 40px',fontFamily:SANS,fontWeight:900,fontSize:90,color:'#1f1b24',transform:`scale(${i===35?pop(f,k===2?Math.max(44,s2-10):8+k*18):1})`}}>{p}</div>)}</div>
    {i===35&&<div style={{position:'absolute',left:0,right:0,top:520,textAlign:'center',opacity:cl(f,s2>0?s2:60,(s2>0?s2:60)+10)}}><span style={{...chip(BLUE),fontSize:50}}>65歳 → 90歳</span></div>}
    {i===36&&<><div style={{...big,position:'absolute',left:0,right:0,top:460,textAlign:'center',fontSize:200,color:YEL,transform:`scale(${pop(f,2)})`}}>約1270万円</div>
      <div style={{position:'absolute',left:0,right:0,top:740,textAlign:'center',opacity:cl(f,s1,s1+10)}}><span style={{fontFamily:SERIF,fontWeight:900,fontSize:70,color:'#bbb',textDecoration:'line-through'}}>2000万円</span><span style={{...chip(GREEN),fontSize:52,marginLeft:30}}>700万円以上 少ない</span></div></>}
    <Src t="総務省「家計調査2025」の不足額から計算"/></>;}
  case 37:{const cr=cl(f,s2>0?s2:n-70,(s2>0?s2:n-70)+20);return <><div style={{position:'absolute',left:560,top:230,width:800,height:400,...card,background:'#fffaf0',display:'flex',alignItems:'center',justifyContent:'center',transform:`rotate(-2deg) scale(${1+0.02*Math.sin(f/8)})`}}>
    <div style={{fontFamily:SERIF,fontWeight:900,fontSize:170,color:'#1f1b24'}}>1270<span style={{fontSize:90}}>万円</span></div>
    <svg style={{position:'absolute',left:0,top:0}} width={800} height={400}><path d="M520 0 L480 120 L540 190 L470 300 L500 400" fill="none" stroke="#333" strokeWidth={6} strokeDasharray="700" strokeDashoffset={700*(1-cr)}/></svg></div>
    <div style={{position:'absolute',left:0,right:0,top:720,textAlign:'center',opacity:cr}}><span style={{...chip(RED),fontSize:52}}>入っていないものがある → 第6章</span></div></>;}
  case 38:return <NetaCard no={2} text="老後2000万円の正体は|毎月の赤字 × 年数" f={f} n={n}/>;
  case 39:return <ChapCard no={3} title="年金は、1行で計算できる" f={f}/>;
  case 40:{const cam=K.camMix([7.5,4.6,10.5],[6.0,4.0,9.0],f/n);return <><Stage3D cam={cam} look={[0,1.7,0]}>
      <K.BaseBoard w={10} d={8} kind="grass"/>
      <K.B p={[0,0.55,0]} s={[2.4,1.1,2.2]} c="#e8d9bd" rad={0.03}/><K.B p={[0,0.4,1.11]} s={[0.4,0.8,0.02]} c="#8a5f4a" rad={0}/>
      <K.B p={[0,1.6,0]} s={[2.4,1.0,2.2]} c="#bcd3ea" rad={0.03}/>
      <K.House p={[0,2.1,0]} s={0.96} c="#bcd3ea" chimney={false}/>
      <K.Tree p={[-2.4,0,0.6]} s={1.1}/><K.Tree p={[2.5,0,-0.8]} s={0.9}/>
    </Stage3D>
    <Label t="2階：厚生年金" x={1180} y={420} f={f} at={10} c={BLUE}/>
    <Label t="1階：国民年金" x={1180} y={620} f={f} at={20} c="#8a5f3a"/></>;}
  case 41: case 42:{const up=i===42?cl(f,6,40):0;return <>
    {[0,1,2].map(k=>{const sal=[0.55,0.85,1.2][k];const x=470+k*480;const h2=i===42?200*sal*up:0;return <React.Fragment key={k}>
      <div style={{position:'absolute',left:x-150,top:620,width:300,height:160,background:'#c79a62',borderRadius:8,transform:`scale(${pop(f,2+k*4)})`,transformOrigin:'50% 100%',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:40,color:'#fff'}}>7万608円</div>
      <div style={{position:'absolute',left:x-150,top:620-h2,width:300,height:h2,background:BLUE,borderRadius:'8px 8px 0 0',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:38,color:'#fff',overflow:'hidden'}}>{h2>60?'厚生年金':''}</div>
      {i===42&&<div style={{position:'absolute',left:x-120,top:800,width:240,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>給料 {['少','中','多'][k]}</div>}</React.Fragment>;})}
    <div style={{...lab,position:'absolute',left:0,right:0,top:130,textAlign:'center',fontSize:60}}>{i===41?'1階：国民年金（40年払うと、みんな同じ）':'2階：厚生年金（給料で高さが変わる）'}</div>
    <Src t="日本年金機構「令和8年4月分からの年金額」国民年金（満額）月70,608円"/></>;}
  case 43:return <div style={{position:'absolute',left:260,top:180,width:1400,height:600,background:'#1f3a2c',border:'18px solid #8a5f3a',borderRadius:16,transform:`scale(${pop(f,2)})`}}>
    <div style={{fontFamily:'"DejaVu Serif",serif',fontSize:42,color:'rgba(240,240,230,.55)',padding:'40px 50px',lineHeight:1.6,whiteSpace:'pre'}}>{'平均標準報酬額 × 5.481/1000 × 加入月数\n＋ 平均標準報酬月額 × 7.125/1000 × …\n× 再評価率 …'}</div>
    <div style={{position:'absolute',left:0,right:0,bottom:60,textAlign:'center',opacity:cl(f,s1,s1+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>40年会社員なら、ざっくり…</span></div></div>;
  case 44:return <><Formula f={f} at={2} y={260}/><Src t="日本年金機構「報酬比例部分」の式を40年加入・今の価値で簡略化（目安）"/></>;
  case 45: case 46:{const yr=i===45?300:500;const p=i===45?[`${yr}万`,`${yr}×0.22`,'＝66万','66＋85','＝151万','÷12','月12.5万']:[`${yr}万`,`${yr}×0.22＋85`,'＝195万','÷12','月16.2万'];const st=Math.min(p.length-1,Math.floor(cl(f,6,n-24,0,p.length-0.01)));return <>
    <Calc x={260} y={150} disp={p[st].replace('月','')} f={f} at={i===45?2:-20} press={Math.floor(f/7)%16}/>
    <div style={{position:'absolute',left:860,top:220,transform:`scale(${pop(f,4)})`,transformOrigin:'0 0'}}><PersonMini k={i===45?0:1}/></div>
    <div style={{position:'absolute',left:860,top:520,opacity:cl(f,n-26,n-16)}}><div style={{...lab,fontSize:48}}>年金（月）</div><div style={{...big,fontSize:170,color:YEL}}>{i===45?'12.5':'16.2'}<span style={{fontSize:80}}>万円</span></div></div></>;}
  case 47:return <><VBars items={[{l:'年収300万',v:12.5,c:PINK,t:'12.5万'},{l:'年収500万',v:16.2,c:'#8a6aa8',t:'16.2万'},{l:'年収700万',v:19.8,c:BLUE,t:'19.8万',at:s1>0?s1-10:24}]} max={22} f={f} x={360} y={230} w={1200} h={540} bw={240} title="年金（月）の目安"/>
    <div style={{position:'absolute',left:1200,top:130,opacity:cl(f,s1,s1+10)}}><span style={{...chip(RED),fontSize:44}}>年収2.3倍 → 年金1.6倍</span></div></>;
  case 48:return <><VBars items={[{l:'年収300万',v:12.5,c:BLUE,t:'12.5万'},{l:'年収500万',v:16.2,c:BLUE,t:'16.2万'},{l:'年収700万',v:19.8,c:BLUE,t:'19.8万'}]} max={22} f={30} x={360} y={230} w={1200} h={540} bw={240}/>
    {[0,1,2].map(k=><div key={k} style={{position:'absolute',left:360+k*400+80,top:230+540-540*0.86*7.06/22*cl(f,6,24),width:240,height:540*0.86*7.06/22*cl(f,6,24),background:'#c79a62',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:34,color:'#fff'}}>1階 7.06万</div>)}
    <div style={{position:'absolute',left:0,right:0,top:110,textAlign:'center',opacity:cl(f,14,24)}}><span style={{...chip(GREEN),fontSize:48}}>1階は全員同じ → 給料が低い人ほど手厚い</span></div></>;
  case 49:return <><Photo src="p_5921494.jpg" f={f} n={n} dim={0.45}/>
    <Formula f={f} at={4} y={200} s={0.8} hiA/>
    <div style={{position:'absolute',left:860,top:600,transform:`scale(${pop(f,16)})`,display:'flex',gap:22}}>{[0,1].map(k=><div key={k} style={{width:46,height:150,background:'#fff',borderRadius:8,boxShadow:'0 6px 0 rgba(0,0,0,.3)'}}/>)}</div>
    <div style={{position:'absolute',left:0,right:0,top:780,textAlign:'center',opacity:cl(f,20,30)}}><span style={{...chip(YEL,'#15131a'),fontSize:50}}>一時停止して、あなたの年収で</span></div></>;
  case 50:return <>
    <div style={{position:'absolute',left:620,top:640,width:300,height:160,background:'#c79a62',borderRadius:8,transform:`scale(${pop(f,4)})`,transformOrigin:'50% 100%',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:40,color:'#fff'}}>7万608円</div>
    <div style={{position:'absolute',left:620,top:440,width:300,height:200,border:'6px dashed rgba(255,255,255,.5)',borderRadius:8,opacity:cl(f,s1>0?s1-10:20,(s1>0?s1:30)),display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:44,color:'rgba(255,255,255,.7)'}}>2階なし</div>
    <Pic x={1200} y={800} h={380} c={BLUE} s={pop(f,8)}/><div style={{position:'absolute',left:1080,top:330,transform:`scale(${pop(f,12)})`}}><span style={{...chip(BLUE),fontSize:44}}>ケンさん（自営業）</span></div>
    <Src t="日本年金機構「令和8年4月分からの年金額」"/></>;
  case 51:{const v=io(f,s1>0?s1-6:20,(s1>0?s1:26)+20,7.06,5.9);return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:140,textAlign:'center',fontSize:56}}>国民年金だけの人の、実際の平均</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:300,textAlign:'center',fontSize:260,color:v<6.5?'#ffb3ab':YEL}}>月{v.toFixed(1)}<span style={{fontSize:120}}>万円</span></div>
    <div style={{position:'absolute',left:0,right:0,top:660,textAlign:'center',opacity:cl(f,n-40,n-30)}}><span style={{...chip(RED),fontSize:50}}>満額（7.06万）にも届かない</span></div>
    <Src t="厚生労働省「令和6年度 厚生年金保険・国民年金事業の概況」"/></>;}
  case 52:{const R=[['ハナさん',12.5,16.1],['タケシ夫婦',23.3,29.7],['ケンさん',7.1,16.1]];return <div style={{position:'absolute',left:260,top:180,width:1400,height:620,...card,transform:`scale(${pop(f,2)})`}}>
    <div style={{display:'grid',gridTemplateColumns:'1.3fr 1fr 1fr',fontFamily:SANS,fontWeight:900,fontSize:44,color:'#1f1b24',padding:'40px 60px',rowGap:34}}>
      <div/><div style={{color:GREEN}}>年金（月）</div><div style={{color:'#d0702a'}}>生活費（月）</div>
      {R.map(([nm,a,b],k)=><React.Fragment key={k}><div style={{color:PEOPLE[k].c,opacity:cl(f,8+k*10,16+k*10)}}>{nm}</div><div style={{opacity:cl(f,8+k*10,16+k*10)}}>{a}万</div><div style={{opacity:cl(f,s1>0?s1+k*8:40+k*8,(s1>0?s1:40)+k*8+8)}}>{b}万</div></React.Fragment>)}</div>
    <div style={{position:'absolute',left:60,bottom:28,fontFamily:SANS,fontWeight:700,fontSize:26,color:'#777'}}>生活費＝家計調査2025の高齢無職世帯の支出（税・保険料込み）。年金は式の目安。</div></div>;}
  case 53:{const D=[3.6,6.4,9.1];return <>{[0,1,2].map(k=>{const at=[4,s1>0?s1:40,s2>0?s2:80][k];return <React.Fragment key={k}>
    <Passbook x={420+k*540} y={380} s={0.95} c={PEOPLE[k].c} name={PEOPLE[k].n} f={30} at={0} bal={[300,1400,300][k]}/>
    {Array.from({length:4},(_,j)=>{const t=((f-at)/24+j/4)%1;return f>at?<div key={j} style={{position:'absolute',left:400+k*540+Math.sin(j*2)*30,top:520+t*250,width:46,height:46,borderRadius:'50%',background:GOLD,border:'4px solid #8a6a20',opacity:1-t}}/>:null;})}
    <div style={{position:'absolute',left:420+k*540-200,top:820,width:400,textAlign:'center',transform:`scale(${pop(f,at+4)})`}}><span style={{...chip(RED),fontSize:46}}>毎月 −{D[k]}万</span></div></React.Fragment>;})}</>;}
  case 54:{const t=cl(f,6,s1>0?s1:60);return <><AgeRuler f={30} y={700}/>
    <Passbook x={AX(65+2.8*t)} y={500} s={0.8} c={BLUE} name="ケンさん" f={30} at={0} bal={Math.round(300*(1-t))} empty={t>=1}/>
    {t>=1&&<div style={{position:'absolute',left:AX(67.8)-80,top:830,transform:`scale(${pop(f,(s1>0?s1:60)+2)})`}}><span style={{...chip(RED),fontSize:56}}>67歳で0円</span></div>}
    <div style={{...lab,position:'absolute',left:120,top:150,fontSize:56}}>300万円 ÷ 毎月9.1万円 ＝ 2年10か月</div></>;}
  case 55:return <><Clip src="v_10161763.mp4" f={f} n={n}/><Shade side="left" o={0.5}/>
    <div style={{position:'absolute',left:70,top:120,opacity:cl(f,10,20)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:50}}>65歳を過ぎても、働き続ける</span></div></>;
  case 56:return <NetaCard no={3} text="年金 ＝ 年収×0.22＋85万円|2階がないと、通帳は一気に減る" f={f} n={n}/>;
  case 57:return <><div style={{position:'absolute',left:560,top:200,width:800,height:520,background:'#fdfbf3',borderRadius:12,boxShadow:'0 14px 0 rgba(0,0,0,.3)',transform:`scale(${pop(f,2)}) rotate(-2deg)`}}>
    <div style={{height:90,background:'#3f8a5f',borderRadius:'12px 12px 0 0',fontFamily:SANS,fontWeight:900,fontSize:52,color:'#fff',padding:'14px 40px'}}>ねんきん定期便</div>
    {[0,1,2,3,4].map(k=><div key={k} style={{margin:'26px 40px 0',height:28,background:'#e3e0d4',borderRadius:6,width:`${80-k*8}%`}}/>)}</div>
    <div style={{position:'absolute',left:0,right:0,top:780,textAlign:'center',opacity:cl(f,s1>0?s1:30,(s1>0?s1:30)+10)}}><span style={{...chip(GREEN),fontSize:46}}>正確な額は ねんきん定期便・ねんきんネット</span></div></>;
  case 58:return <ChapCard no={4} title="男女の年金の差" f={f}/>;
  case 59:return <><Doc t="厚生年金保険・国民年金事業の概況" s="厚生労働省 令和6年度（2025年12月）" c="#8a6aa8" f={f} x={460} y={260} w={1000}/></>;
  case 60:return <><VBars items={[{l:'男性',v:17.0,c:BLUE,t:'16万9967円'},{l:'女性',v:11.1,c:PINK,t:'11万1413円',at:s1>0?s1:40}]} max={19} f={f} x={460} y={240} w={1000} h={540} bw={280} title="厚生年金の平均（月・基礎年金込み）" fs={58}/>
    <Src t="厚生労働省「令和6年度 厚生年金保険・国民年金事業の概況」"/></>;
  case 61:return <><div style={{...big,position:'absolute',left:0,right:0,top:200,textAlign:'center',fontSize:200,color:'#ffb3ab',transform:`scale(${pop(f,2)})`}}>月 5.8万円</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:500,textAlign:'center',fontSize:150,color:YEL,transform:`scale(${pop(f,s1>0?s1:40)})`}}>年 約70万円</div></>;
  case 62:return <><div style={{...lab,position:'absolute',left:300,top:110,fontSize:46}}>男性 100人</div><div style={{...lab,position:'absolute',left:1080,top:110,fontSize:46}}>女性 100人</div>
    <Grid n={9} f={f} x={200} y={180} gap={60} h={50} hc={BLUE}/><Grid n={38} f={f} x={980} y={180} gap={60} h={50} hc={PINK} female at={s1>0?s1-20:20}/>
    <div style={{position:'absolute',left:0,right:0,top:820,textAlign:'center'}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:44}}>年金が月10万円未満：男 9.3%　女 38.2%</span></div>
    <Src t="厚生労働省「令和6年度 厚生年金保険・国民年金事業の概況」参考資料3"/></>;
  case 63:{const X=(a:number)=>300+(a-22)*30;const seg=[[22,29,BLUE],[29,35,'#9aa0aa'],[35,60,'#f0b6c9']];return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:52}}>働いた年数と給料が、そのまま年金に残る</div>
    {[0,1].map(r=><React.Fragment key={r}><div style={{position:'absolute',left:110,top:300+r*260,fontFamily:SANS,fontWeight:900,fontSize:48,color:r?PINK:'#9cc3f0'}}>{r?'女性の例':'男性の例'}</div>
      {r===0?<div style={{position:'absolute',left:X(22),top:380,width:(X(60)-X(22))*cl(f,4,30),height:70,background:BLUE,borderRadius:10}}/>
       :seg.map(([a,b,c]:any,k)=><div key={k} style={{position:'absolute',left:X(a),top:640,width:(X(b)-X(a))*cl(f,30+k*14,46+k*14),height:70,background:c,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:26,color:'#15131a',whiteSpace:'nowrap',overflow:'hidden'}}>{['正社員','子育てで離職','パート'][k]}</div>)}</React.Fragment>)}
    {[22,30,40,50,60].map(a=><div key={a} style={{position:'absolute',left:X(a)-40,top:830,width:80,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:34,color:CREAM}}>{a}歳</div>)}</>;}
  case 64:{const cam=[0,2.2,6.2];return <><Stage3D cam={cam} look={[0,1.15,0]} mood="dusk">
      <K.BaseBoard w={8} d={6}/><K.Hourglass p={[0,0,0]} s={1.1} t={cl(f,0,n,0.15,0.6)}/></Stage3D>
    <div style={{position:'absolute',left:80,top:120,transform:`scale(${pop(f,s1>0?s1:30)})`,transformOrigin:'0 0'}}><span style={{...chip(PINK),fontSize:60}}>女性は、長生き</span></div></>;}
  case 65:return <><Photo src="p_12026386.jpg" f={f} n={n} dim={0.35} ox="40% 40%"/><Shade side="left" o={0.5}/>
    <Passbook x={1500} y={420} s={0.95} c={PINK} name="ハナさん" f={f} at={s1>0?s1:40} bal={300}/>
    <div style={{position:'absolute',left:80,top:120,opacity:cl(f,6,16)}}><div style={{...lab,fontSize:56}}>少ない年金を、長い時間で使う</div></div></>;
  case 66:return <NetaCard no={4} text="年金の差は、男女で月6万円|しかも、少ない側が長く生きる" f={f} n={n}/>;
  case 67:return <ChapCard no={5} title="老後は、何年あるのか" f={f}/>;
  case 68:return <><Clip src="v_41113162.mp4" f={f} n={n}/><Shade side="top" o={0.5}/>
    <div style={{position:'absolute',left:70,top:60,opacity:cl(f,10,20)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:46}}>65歳まで生きた人が、90歳まで生きる割合は？</span></div></>;
  case 69:return <>{[0,1].map(r=><React.Fragment key={r}><div style={{...lab,position:'absolute',left:120,top:250+r*300,fontSize:56,color:r?'#ffd3e2':'#cfe2ff'}}>{r?'女性':'男性'}</div>
    {Array.from({length:10},(_,k)=>{const on=r?k<5.4:k<3;const at=r?(s1>0?s1:30):4;return <Pic key={k} x={500+k*120} y={400+r*300} h={180} c={f>at+10+k*3&&on?(r?PINK:BLUE):'#9aa0aa'} female={r===1} s={pop(f,at+k*2)}/>;})}
    <div style={{position:'absolute',left:1730,top:280+r*300,transform:`scale(${pop(f,(r?(s1>0?s1:30):4)+44)})`}}><span style={{...chip(r?PINK:BLUE),fontSize:50}}>{r?'54%':'30%'}</span></div></React.Fragment>)}
    <Src t="厚生労働省「令和7年簡易生命表」より計算（65歳→90歳の生存割合）"/></>;
  case 70:{const cam=K.camMix([0,2.4,6.8],[0,2.0,5.6],f/n);return <><Stage3D cam={cam} look={[0,0.9,0]} mood="day">
      <K.BaseBoard w={10} d={7} kind="grass"/><K.Bench p={[0,0,0]} s={1.4}/>
      <K.Doll p={[-0.45,0.25,0.05]} kind="m" body="#6fa3e0" sit s={0.9} hair="#d8d8d8"/><K.Doll p={[0.45,0.25,0.05]} kind="w" body="#f19bbb" sit s={0.9} hair="#d8d8d8"/>
      <K.Tree p={[-2.6,0,-1.2]} s={1.2}/><K.Tree p={[2.7,0,-1.4]} s={1.0}/></Stage3D>
    <div style={{position:'absolute',left:0,right:0,top:80,textAlign:'center',transform:`scale(${pop(f,s1>0?s1-10:20)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:58}}>どちらかが90歳まで：約3分の2</span></div></>;}
  case 71:return <><Photo src="p_18137274.jpg" f={f} n={n} dim={0.25} ox="50% 30%"/><Shade side="left" o={0.6}/>
    <div style={{position:'absolute',left:80,top:180,opacity:cl(f,6,16)}}><div style={{...big,fontSize:150,color:YEL}}>90歳</div><div style={{...lab,fontSize:56,marginTop:10}}>ふつうに来る未来</div></div></>;
  case 72: case 73: case 74: case 91:{const P=[{a:71.9,k:0},{a:83.2,k:1},{a:67.8,k:2}];const prog=(k:number)=>i===72?0:i===73?(k===1?cl(f,4,(s1>0?s1:n/2)):k===0?cl(f,s1>0?s1:n/2,n-10):0):1;
    return <><AgeRuler f={i===72?f:30} y={760} at={0}/>
    {P.map((p,j)=>{const show=i!==73||p.k!==2;const t=prog(p.k);const a=65+(p.a-65)*t;if(!show&&i===73)return null;return <React.Fragment key={j}>
      <Passbook x={AX(a)} y={250+j*170} s={0.5} c={PEOPLE[p.k].c} name={PEOPLE[p.k].n} f={i===72?f:30} at={i===72?4+j*4:0} bal={Math.round([300,1400,300][p.k]*(1-t))} empty={t>=1}/>
      {t>=1&&<div style={{position:'absolute',left:AX(p.a)-30,top:700,fontFamily:SANS,fontWeight:900,fontSize:60,color:RED}}>×</div>}</React.Fragment>;})}
    {i===74&&<><div style={{position:'absolute',left:AX(71.9),top:740,width:(AX(90)-AX(71.9))*cl(f,6,30),height:50,background:'rgba(255,90,78,.7)',borderRadius:8}}/>
      <div style={{position:'absolute',left:(AX(71.9)+AX(90))/2-120,top:640,transform:`scale(${pop(f,30)})`}}><span style={{...chip(RED),fontSize:56}}>空の通帳で19年</span></div></>}
    {i===91&&<div style={{position:'absolute',left:0,right:0,top:90,textAlign:'center'}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:48}}>ケン 67歳 ／ ハナ 71歳 ／ タケシ夫婦 83歳</span></div>}</>;}
  case 75:return <NetaCard no={5} text="老後は20年ではなく|25年から30年で計算する" f={f} n={n}/>;
  case 76:{const cr=cl(f,20,50);return <><ChapCard no={6} title="年金と物価のズレ" f={f}/>
    <div style={{position:'absolute',left:1450,top:560,width:340,height:150,...card,background:'#fffaf0',transform:`rotate(6deg) scale(${pop(f,s1>0?s1:40)})`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SERIF,fontWeight:900,fontSize:70}}>1270万
      <svg style={{position:'absolute',left:0,top:0}} width={340} height={150}><path d="M220 0 L200 50 L230 90 L205 150" fill="none" stroke="#333" strokeWidth={5} strokeDasharray="200" strokeDashoffset={200*(1-cr)}/></svg></div></>;}
  case 77:return <><div style={{...lab,position:'absolute',left:0,right:0,top:160,textAlign:'center',fontSize:60}}>2026年度の年金</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:300,textAlign:'center',fontSize:260,color:GREEN,transform:`scale(${pop(f,4)})`}}>＋1.9%</div>
    <div style={{position:'absolute',left:0,right:0,top:660,textAlign:'center',opacity:cl(f,s1>0?s1:40,(s1>0?s1:40)+10)}}><span style={{...chip(GREEN),fontSize:50}}>4年連続のプラス</span></div>
    <Src t="厚生労働省「令和8年度の年金額改定について」（基礎年金）"/></>;
  case 78:return <><Clip src="v_10901926.mp4" f={f} n={n}/><Shade side="left" o={0.55}/>
    <div style={{position:'absolute',left:80,top:160,transform:`scale(${pop(f,10)})`,transformOrigin:'0 0'}}><div style={{...lab,fontSize:52}}>同じ時期の物価</div><div style={{...big,fontSize:200,color:'#ffb3ab'}}>＋3.2%</div></div>
    <Src t="厚生労働省「令和8年度の年金額改定について」（物価変動率）"/></>;
  case 79:{const sh=cl(f,10,50);return <>
    {[0,1].map(k=><div key={k} style={{position:'absolute',left:k?1060:360,top:250,width:500,textAlign:'center'}}><div style={{...lab,fontSize:48}}>{k?'今年':'去年'}</div>
      <svg width={500} height={420} viewBox="0 0 500 420" style={{marginTop:20}}><g transform={`translate(250 260) scale(${k?1-0.032*sh*3:1}) translate(-250 -260)`}>
        <path d="M60 160 L440 160 L400 380 L100 380 Z" fill={k?'#e07a5f':'#e07a5f'}/><path d="M140 160 Q250 30 360 160" fill="none" stroke="#7a3b2a" strokeWidth={18}/>
        {Array.from({length:k?Math.round(9-2*sh):9},(_,j)=><circle key={j} cx={120+(j%5)*62} cy={j<5?140:100} r={30} fill={['#f2c14e','#7fb069','#e85d75','#f29e4c','#a1c181'][j%5]}/>)}</g></svg></div>)}
    <div style={{position:'absolute',left:0,right:0,top:760,textAlign:'center',opacity:sh}}><span style={{...chip(RED),fontSize:50}}>額は増えたのに、買える量は減った</span></div></>;}
  case 80:{const t=cl(f,6,n-10);return <>
    <div style={{position:'absolute',left:300,top:320,width:400+900*t,height:60,background:'#e07a5f',borderRadius:30}}/><div style={{...lab,position:'absolute',left:300,top:230,fontSize:50}}>物価（ゴム）</div>
    <div style={{position:'absolute',left:300,top:600,width:400+600*t,height:60,background:'#e6d3a3',borderRadius:6,backgroundImage:'repeating-linear-gradient(90deg,#8a6a3a 0 3px,transparent 3px 40px)'}}/><div style={{...lab,position:'absolute',left:300,top:510,fontSize:50}}>年金（定規）</div>
    <div style={{position:'absolute',left:1000+300*t,top:440,opacity:cl(f,s1>0?s1:40,(s1>0?s1:40)+10)}}><span style={{...chip(BLUE),fontSize:44}}>マクロ経済スライド</span></div></>;}
  case 81:{const cam=[0,3.2,8.4];const tl2=io(f,10,60,0,0.8);return <><Stage3D cam={cam} look={[0,1.8,0]} mood="day">
      <K.BaseBoard w={10} d={6}/><K.Scale p={[0,0,0]} s={1.2} tilt={tl2}
        L={<><K.Doll p={[-0.2,0,0]} kind="m" body="#6fa3e0" s={0.45} base={false}/><K.Doll p={[0.2,0,0]} kind="w" body="#f19bbb" s={0.45} base={false}/></>}
        R={<><K.Doll p={[-0.25,0,0.1]} kind="m" body="#a7b0c0" s={0.45} base={false} hair="#ddd"/><K.Doll p={[0.05,0,-0.1]} kind="w" body="#c9b0c9" s={0.45} base={false} hair="#ddd"/><K.Doll p={[0.3,0,0.1]} kind="m" body="#a7b0c0" s={0.45} base={false} hair="#ddd"/></>}/></Stage3D>
    <Label t="払う人（現役）" x={260} y={200} f={f} at={6} c={BLUE}/><Label t="もらう人（高齢者）" x={1220} y={200} f={f} at={14} c="#7a7f8c"/>
    <div style={{position:'absolute',left:0,right:0,top:830,textAlign:'center',opacity:cl(f,s1>0?s1:60,(s1>0?s1:60)+10)}}><span style={{...chip(RED),fontSize:46}}>年金を少しずつ目減りさせて、帳尻を合わせる</span></div></>;}
  case 82:{const X=(y:number)=>360+(y-2024)*28,Y=(v:number)=>780-(v-40)*22;const t=cl(f,10,60);const ye=2024+(2069-2024)*t;const v=61.2-(61.2-50.4)*Math.min(1,(ye-2024)/33);return <>
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}>
      <line x1={360} y1={780} x2={1660} y2={780} stroke="rgba(255,255,255,.7)" strokeWidth={5}/>
      {[2024,2040,2057,2069].map(y=><text key={y} x={X(y)} y={830} fill={CREAM} fontSize={34} fontFamily={SANS} fontWeight={900} textAnchor="middle">{y}</text>)}
      <polyline points={`${X(2024)},${Y(61.2)} ${X(Math.min(ye,2057))},${Y(v)} ${ye>2057?`${X(ye)},${Y(50.4)}`:''}`} fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round"/>
      <circle cx={X(2024)} cy={Y(61.2)} r={14} fill={YEL}/></svg>
    <div style={{...lab,position:'absolute',left:X(2024)-60,top:Y(61.2)-90,fontSize:56}}>61.2%</div>
    {t>0.75&&<div style={{...lab,position:'absolute',left:X(2057)-60,top:Y(50.4)-90,fontSize:56,color:'#ffb3ab',transform:`scale(${pop(f,46)})`}}>50.4%</div>}
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:48}}>年金 ÷ 現役の手取り（所得代替率）</div>
    <Src t="厚生労働省「2024年財政検証」過去30年投影ケース（今20歳の人が65歳のとき）"/></>;}
  case 83:return <><AbsoluteFill style={{background:'rgba(110,80,30,.45)'}}/><div style={{position:'absolute',left:0,right:0,top:330,textAlign:'center',transform:`scale(${pop(f,2)})`}}><span style={{...chip('#5a4020','#ffe9c2'),fontSize:90}}>もしもの話（起きていません）</span></div></>;
  case 84:{const t=cl(f,6,n-6);const X=(y:number)=>300+y*52,Yv=(v:number)=>780-(v-100)*6;const P=(r:number)=>Array.from({length:Math.max(2,Math.round(25*t)+1)},(_,y)=>`${X(y)},${Yv(100*Math.pow(1+r,y))}`).join(' ');return <>
    <AbsoluteFill style={{background:'rgba(110,80,30,.35)'}}/>
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><line x1={300} y1={780} x2={1640} y2={780} stroke="rgba(255,255,255,.6)" strokeWidth={4}/>
      <polyline points={P(0.02)} fill="none" stroke="#e07a5f" strokeWidth={12}/><polyline points={P(0.01)} fill="none" stroke="#e6d3a3" strokeWidth={12}/></svg>
    <Label t="物価 毎年+2%" x={1420} y={200} f={f} at={10} c="#e07a5f"/><Label t="年金 毎年+1%" x={1420} y={420} f={f} at={18} c="#8a7a4a"/>
    <div style={{position:'absolute',left:300,top:820,width:1340,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>65歳 → 90歳（25年）</div></>;}
  case 85:{const v=io(f,6,n-20,1270,2640);return <><AbsoluteFill style={{background:'rgba(110,80,30,.35)'}}/>
    <div style={{...lab,position:'absolute',left:0,right:0,top:170,textAlign:'center',fontSize:56}}>平均の家の、25年分の不足</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:330,textAlign:'center',fontSize:260,color:v>2000?'#ffb3ab':YEL}}>{Math.round(v)}<span style={{fontSize:120}}>万円</span></div>
    <div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',fontFamily:SANS,fontWeight:700,fontSize:32,color:CREAM}}>家計調査2025の夫婦の家計で計算（もしもの試算）</div></>;}
  case 86:{const m=cl(f,s1>0?s1-10:30,n-6);return <><AbsoluteFill style={{background:'rgba(110,80,30,.35)'}}/>
    <div style={{position:'absolute',left:960,top:470,transform:`translate(-50%,-50%) scaleY(${1-0.5*m}) skewX(${-8*m}deg)`,transformOrigin:'50% 100%',filter:`blur(${m*3}px)`}}><Passbook x={0} y={0} s={1.4} c={'#8a6aa8'} name="タケシさん夫婦" f={30} at={0} bal={Math.round(1400*(1-m))}/></div>
    {Array.from({length:6},(_,k)=><div key={k} style={{position:'absolute',left:760+k*80,top:640+((f*3+k*40)%160)*m,width:20,height:34,borderRadius:'50% 50% 50% 50%/60% 60% 40% 40%',background:'#8a6aa8',opacity:m*0.8}}/>)}
    <div style={{position:'absolute',left:0,right:0,top:110,textAlign:'center',opacity:cl(f,s1>0?s1:30,(s1>0?s1:30)+10)}}><span style={{...chip(RED),fontSize:54}}>見えない犯人＝物価</span></div></>;}
  case 87:return <div style={{...big,position:'absolute',left:0,right:0,top:360,textAlign:'center',fontSize:130,transform:`scale(${pop(f,0)})`}}>現実に戻ります</div>;
  case 88:{const t=cl(f,s1>0?s1:40,(s1>0?s1:40)+50);const X=(a:number)=>360+(a-60)*130;return <>
    <div style={{position:'absolute',left:X(60),top:600,width:X(70)-X(60),height:10,background:CREAM}}/>
    {[60,62,64,66,68,70].map(a=><div key={a} style={{position:'absolute',left:X(a)-50,top:630,width:100,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>{a}歳</div>)}
    <div style={{position:'absolute',left:X(60),top:520,width:(X(65)-X(60))+(X(66.83)-X(65))*t,height:60,background:BLUE,borderRadius:10}}/>
    <div style={{position:'absolute',left:X(65)-4,top:500,width:8,height:110,background:YEL}}/>
    {t>0.9&&<div style={{position:'absolute',left:X(66.83)-110,top:420,transform:`scale(${pop(f,(s1>0?s1:40)+48)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>66歳10か月</span></div>}
    <div style={{position:'absolute',left:0,right:0,top:180,textAlign:'center'}}><span style={{...big,fontSize:130,color:t>0.9?GREEN:'#ffb3ab'}}>{t>0.9?'61.2%':'50.4%'}</span></div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:120,textAlign:'center',fontSize:40}}>今20歳の人の所得代替率（働く期間を延ばし、受け取りを遅らせた場合）</div>
    <Src t="厚生労働省「2024年財政検証」"/></>;}
  case 89:return <><Clip src="v_6390313.mp4" f={f} n={n} rate={0.5}/><Shade side="left" o={0.5}/>
    <div style={{position:'absolute',left:80,top:140,opacity:cl(f,10,20)}}><div style={{...lab,fontSize:56}}>1年10か月長く働く</div><div style={{...big,fontSize:110,color:YEL,marginTop:10}}>物価に勝てる武器</div></div></>;
  case 90:return <>{[0,1,2].map(k=><Passbook key={k} x={420+k*540} y={450} s={0.95} c={PEOPLE[k].c} name={PEOPLE[k].n} f={f} at={2+k*4} bal={[300,1400,300][k]}/>)}</>;
  case 92: case 93:{return <>
    <Pic x={300} y={820} h={360} c={PINK} female s={pop(f,2)}/><div style={{position:'absolute',left:200,top:380}}><span style={{...chip(PINK),fontSize:40}}>30歳のハナさん</span></div>
    {i===92&&<><div style={{...lab,position:'absolute',left:600,top:200,fontSize:52}}>90歳まで足りるには、65歳で</div>
      <div style={{...big,position:'absolute',left:600,top:300,fontSize:200,color:YEL,transform:`scale(${pop(f,s2>0?s2:60)})`,transformOrigin:'0 50%'}}>1080万円</div>
      <div style={{position:'absolute',left:600,top:600,opacity:cl(f,s2>0?s2:60,(s2>0?s2:60)+10),fontFamily:SANS,fontWeight:900,fontSize:40,color:CREAM}}>毎月3.6万円 × 12か月 × 25年</div></>}
    {i===93&&<><div style={{position:'absolute',left:600,top:220,fontFamily:SANS,fontWeight:900,fontSize:64,color:'#fff',lineHeight:1.6}}>（1080万 − 300万）<br/>÷ 35年 ÷ 12か月</div>
      <div style={{...big,position:'absolute',left:600,top:520,fontSize:180,color:YEL,transform:`scale(${pop(f,s1>0?s1:40)})`,transformOrigin:'0 50%'}}>月 約1.9万円</div></>}</>;}
  case 94:{const L=['① 毎月の赤字 × 12か月 × 年数','② − 今ある貯蓄','③ ÷ 65歳までの月数'];return <div style={{position:'absolute',left:300,top:170,width:1320,height:620,...card,background:'#fffaf0',transform:`scale(${pop(f,2)})`}}>
    <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#8a5a2a',padding:'44px 60px 10px'}}>老後資金の逆算</div>
    {L.map((t,k)=><div key={k} style={{fontFamily:SANS,fontWeight:900,fontSize:58,color:'#1f1b24',padding:'26px 60px 0',opacity:cl(f,subAt(94,1)+k*40,subAt(94,1)+k*40+10)}}>{t}</div>)}
    <div style={{position:'absolute',right:60,bottom:40,fontFamily:SANS,fontWeight:900,fontSize:46,color:RED,opacity:cl(f,n-40,n-30)}}>＝ 今から毎月 貯める額</div></div>;}
  case 95:{const sh=cl(f,s1>0?s1:40,(s1>0?s1:40)+30);return <>
    <div style={{position:'absolute',left:560,top:230,width:800,height:400,...card,background:'#fdfdfb',transform:`scale(${1-0.55*sh}) translate(${-sh*600}px,${-sh*300}px) rotate(-3deg)`,opacity:1-0.4*sh,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SERIF,fontWeight:900,fontSize:150}}>2000万円</div>
    <div style={{position:'absolute',left:0,right:0,top:640,textAlign:'center',opacity:cl(f,4,14)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:46}}>何に投資しろ、という動画ではありません</span></div>
    <div style={{position:'absolute',left:1000,top:300,opacity:sh,transform:`scale(${0.6+0.4*sh})`}}><div style={{...lab,fontSize:60}}>自分の数字</div><Formula f={30} at={0} y={90} s={0.55}/></div></>;}
  case 96:{const t=cl(f,s1>0?s1:40,(s1>0?s1:40)+20);return <>
    <div style={{...big,position:'absolute',left:0,right:0,top:230,textAlign:'center',fontSize:250,color:YEL,opacity:1-t*0.8,transform:`scale(${1-0.3*t})`}}>2683<span style={{fontSize:120}}>万円</span></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:560,textAlign:'center',fontSize:120,opacity:t}}>あなたの数字は？</div></>;}
  case 97:return <><div style={{position:'absolute',left:660,top:150,width:600,height:620,...card,background:'#fffdf6',transform:`scale(${pop(f,2)}) rotate(-2deg)`}}>
    <div style={{height:120,background:RED,borderRadius:'18px 18px 0 0',fontFamily:SANS,fontWeight:900,fontSize:60,color:'#fff',textAlign:'center',paddingTop:24}}>2027年12月</div>
    <div style={{fontFamily:SERIF,fontWeight:900,fontSize:250,color:'#1f1b24',textAlign:'center',lineHeight:1.5}}>5</div>
    <div style={{fontFamily:SANS,fontWeight:900,fontSize:48,color:'#8a5a2a',textAlign:'center'}}>答え合わせの日</div>
    <svg style={{position:'absolute',left:150,top:150}} width={300} height={330}><ellipse cx={150} cy={165} rx={130} ry={150} fill="none" stroke={RED} strokeWidth={12} strokeDasharray="900" strokeDashoffset={900*(1-cl(f,14,40))}/></svg></div>
    <div style={{position:'absolute',left:1300,top:300,transform:`scale(${pop(f,30)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>コメントに「○歳」</span></div></>;
  case 98:{const cam=K.camMix([5.4,3.6,9.4],[4.2,3.0,8.0],f/n);return <><Stage3D cam={cam} look={[0,1.1,0]} mood="dusk">
      <K.BaseBoard w={12} d={8} kind="grass"/><K.House p={[0,0,0]} s={1.1} lit/><K.Tree p={[-2.6,0,0.4]} s={1.1}/><K.Tree p={[2.6,0,-1.0]} s={1.0}/><K.StreetLamp p={[2.6,0,0.9]} on s={1}/></Stage3D>
    <div style={{position:'absolute',left:0,right:0,top:70,textAlign:'center',opacity:cl(f,10,20)}}><span style={{...chip('rgba(30,30,40,.8)'),fontSize:48}}>チャンネル登録も、早めが効く</span></div></>;}
  }return null;};
const PersonMini:React.FC<{k:number}>=({k})=><div style={{display:'flex',alignItems:'center',gap:20}}><div style={{position:'relative',width:120,height:200}}>{k===1?<><Pic x={40} y={200} h={180} c={BLUE}/><Pic x={95} y={200} h={160} c={PINK} female/></>:<Pic x={60} y={200} h={190} c={PEOPLE[k].c} female={PEOPLE[k].f}/>}</div>
  <div><div style={{...lab,fontSize:56}}>{PEOPLE[k].n}</div><div style={{fontFamily:SANS,fontWeight:900,fontSize:40,color:CREAM}}>{PEOPLE[k].sub}</div></div></div>;

const IS3D=(i:number)=>[4,9,17,40,64,70,81,98].includes(i);
const FULL=(i:number)=>[3,13,26,55,68,78,89,0,1].includes(i)||IS3D(i)||[24,38,56,66,75,10,83,84,85,86,87].includes(i);
const hudN=(i:number)=>i>75?5:i>66?4:i>56?3:i>38?2:i>24?1:0;
export const Ep24:React.FC=()=>{const F=useCurrentFrame();let i=0;while(i<T.length-1&&F>=START[i+1])i++;const f=F-START[i];
  return <AbsoluteFill style={{background:'#111'}}>
    <Back c={bgOf(i)} f={F} seed={i}/>
    <Enter i={i} f={f}><Scene i={i} f={f}/></Enter>
    {i>=11&&!FULL(i)&&!IS3D(i)&&<Hud n={hudN(i)} f={30}/>}
    <Sub i={i} f={f}/>
  </AbsoluteFill>;};
