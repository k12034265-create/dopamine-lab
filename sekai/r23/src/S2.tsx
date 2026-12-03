// 23話 本編 第1章〜エピローグ（シーン13〜108）。比喩＝初体験行きの電車のホーム。
// 数字の出典は episodes/23_hatsutaiken/script.py の先頭と data/。
import React from 'react';
import {AbsoluteFill,OffthreadVideo,Img,staticFile} from 'remotion';
import * as K from './DKit';
import * as K2 from './DKit2';
import {T,FPS,cl,io,pop,subAt,big,lab,Pic,Src,Year,Hud,Grid,PREF,shade} from './Ep23';
const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
const SERIF='"Noto Serif CJK JP","Hiragino Mincho ProN",serif';
const BLUE='#4f8fdc', PINK='#ec7aa4', GRAY='#8b8f99', RED='#ff5a4e', YEL='#ffd25a', CREAM='#f6efe2';
import PR from './pref.json';
import BOX from './jpbox.json';

const PX:any=PR, BX:any=BOX;
export const IS3D=(i:number)=>[18,25,86,94,104,108].includes(i);
const CH=[[13,'#203052'],[32,'#33264a'],[52,'#173a44'],[73,'#3e2630'],[88,'#262b36'],[103,'#1c2d44']] as const;
export const BG2=(i:number)=>{let c='#203052';for(const [s,col] of CH)if(i>=s)c=col;return shade(c,(i%3)*0.06);};
const hudN=(i:number)=>i>=102?5:i>=87?4:i>=72?3:i>=51?2:i>=31?1:0;
const GREEN='#5fbf8f';
const card:any={background:CREAM,borderRadius:18,boxShadow:'0 14px 0 rgba(0,0,0,.25)'};
const chip=(c:string,fg='#fff'):any=>({fontFamily:SANS,fontWeight:900,color:fg,background:c,padding:'6px 24px',borderRadius:12,display:'inline-block',whiteSpace:'nowrap'});

// ---------- 実写 ----------
const Clip:React.FC<{src:string;f:number;n:number;from?:number;z0?:number;z1?:number;ox?:string}>=({src,f,n,from=0,z0=1.0,z1=1.08,ox='50% 50%'})=>
  <AbsoluteFill style={{overflow:'hidden'}}><OffthreadVideo src={staticFile('ft/'+src)} startFrom={from} muted style={{width:1920,height:1080,objectFit:'cover',transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox}}/></AbsoluteFill>;
const Photo:React.FC<{src:string;f:number;n:number;z0?:number;z1?:number;ox?:string;dim?:number}>=({src,f,n,z0=1.02,z1=1.1,ox='50% 50%',dim=0})=>
  <AbsoluteFill style={{overflow:'hidden'}}><Img src={staticFile('ft/'+src)} style={{width:1920,height:1080,objectFit:'cover',transform:`scale(${z0+(z1-z0)*f/n})`,transformOrigin:ox,filter:`brightness(${0.92-dim})`}}/></AbsoluteFill>;
const Shade:React.FC<{o?:number;side?:string}>=({o=0.55,side})=><AbsoluteFill style={{background:side==='left'?`linear-gradient(90deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 60%)`:side==='top'?`linear-gradient(180deg,rgba(0,0,0,${o}) 0%,rgba(0,0,0,0) 45%)`:`rgba(0,0,0,${o})`}}/>;

// ---------- 部品 ----------
const ChapCard:React.FC<{no:number;title:string;f:number;sign?:string}>=({no,title,f,sign})=><>
  <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',transform:`scale(${pop(f,2)})`}}>
    <span style={{...chip(YEL,'#15131a'),fontSize:54}}>ネタバレ {no}</span></div>
  <div style={{...big,position:'absolute',left:0,right:0,top:270,textAlign:'center',fontSize:title.length>14?96:112,lineHeight:1.25,opacity:cl(f,8,20),transform:`translateY(${(1-cl(f,8,22))*40}px)`}}>{title}</div>
  {/* ホームの線とピクト */}
  <div style={{position:'absolute',left:120,right:120,top:860,height:14,background:YEL,borderRadius:7,opacity:.9}}/>
  {Array.from({length:9},(_,k)=><Pic key={k} x={300+k*165} y={858} h={170} c={k%2?PINK:BLUE} female={k%2===1} o={0.9} s={pop(f,14+k*3)}/>)}
  {sign&&<div style={{position:'absolute',left:760,top:560,width:400,textAlign:'center',transform:`scale(${pop(f,30)})`}}>
    <div style={{background:'#fffdf6',border:'8px solid #2a3550',borderRadius:14,fontFamily:SANS,fontWeight:900,fontSize:76,color:'#2a3550',padding:'6px 0'}}>{sign}</div>
    <div style={{width:14,height:70,background:'#2a3550',margin:'0 auto'}}/></div>}
</>;
const NetaCard:React.FC<{no:number;text:string;f:number;n:number}>=({no,text,f,n})=>{const fly=io(f,n-34,n-8);return <>
  <div style={{position:'absolute',left:260,top:220,width:1400,height:520,...card,background:'#fffaf0',transform:`translate(${fly*560}px,${-fly*300}px) scale(${pop(f,4)*(1-0.75*fly)}) rotate(${-2+fly*6}deg)`,opacity:1-cl(f,n-12,n-4)}}>
    <div style={{position:'absolute',left:-36,top:-36,width:150,height:150,borderRadius:'50%',background:YEL,border:'8px solid #15131a',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SERIF,fontWeight:900,fontSize:96,color:'#15131a'}}>{no}</div>
    <div style={{fontFamily:SANS,fontWeight:900,fontSize:50,color:'#8a5a2a',textAlign:'center',marginTop:56}}>{no}つ目のネタバレ</div>
    <div style={{fontFamily:SERIF,fontWeight:900,fontSize:text.length<=16?Math.min(86,Math.floor(1240/text.length)):70,color:'#1f1b24',textAlign:'center',lineHeight:1.35,padding:'40px 70px 0'}}>{text}</div></div>
  <Hud n={f>n-8?no:no-1} f={30}/></>;};
const Doc:React.FC<{t:string;s:string;c:string;f:number;at?:number;x?:number;y?:number;w?:number}>=({t,s,c,f,at=2,x=560,y=250,w=800})=><div style={{position:'absolute',left:x,top:y,width:w,...card,transform:`scale(${pop(f,at)}) rotate(-1.5deg)`}}>
  <div style={{height:28,background:c,borderRadius:'18px 18px 0 0'}}/>
  <div style={{fontFamily:SANS,fontWeight:900,fontSize:62,color:'#1f1b24',padding:'40px 40px 10px',lineHeight:1.2}}>{t}</div>
  <div style={{fontFamily:SANS,fontWeight:700,fontSize:36,color:'#555',padding:'0 40px 40px',lineHeight:1.35}}>{s}</div></div>;
// 縦棒
type Bar={l:string;v:number;c:string;t?:string;at?:number;sub?:string};
const VBars:React.FC<{items:Bar[];max:number;f:number;x?:number;y?:number;w?:number;h?:number;bw?:number;title?:string;unit?:string}>=({items,max,f,x=360,y=200,w=1200,h=560,bw=170,title,unit='%'})=>{const gap=w/items.length;return <div style={{position:'absolute',left:x,top:y,width:w,height:h}}>
  {title&&<div style={{...lab,position:'absolute',left:0,right:0,top:-90,textAlign:'center',fontSize:52}}>{title}</div>}
  <div style={{position:'absolute',left:-20,right:-20,bottom:0,height:6,background:'rgba(255,255,255,.6)'}}/>
  {items.map((b,k)=>{const at=b.at??k*8;const g=cl(f,at,at+24);const hh=h*0.86*b.v/max*g;return <div key={k} style={{position:'absolute',left:gap*k+(gap-bw)/2,bottom:0,width:bw,height:hh,background:b.c,borderRadius:'12px 12px 0 0'}}>
    <div style={{...lab,position:'absolute',left:-80,right:-80,top:-82,textAlign:'center',fontSize:66,opacity:g,color:b.c===GRAY||b.c==='#9aa0aa'?'#e8e8e8':'#fff'}}>{b.t??(b.v+unit)}</div>
    <div style={{position:'absolute',left:-90,right:-90,bottom:-66,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:40,color:CREAM,opacity:cl(f,at,at+8)}}>{b.l}</div>
    {b.sub&&<div style={{position:'absolute',left:-90,right:-90,bottom:-108,textAlign:'center',fontFamily:SANS,fontWeight:700,fontSize:30,color:'rgba(255,255,255,.7)'}}>{b.sub}</div>}</div>;})}
</div>;};
// 折れ線
type Ser={c:string;pts:number[][];at?:number;dur?:number;dash?:boolean;w?:number;label?:string;dy?:number;lab?:number[]};
const LineC:React.FC<{ser:Ser[];xr:number[];yr:number[];f:number;x?:number;y?:number;w?:number;h?:number;xt?:number[];yt?:number[];children?:any;unit?:string;vals?:boolean}>=({ser,xr,yr,f,x=260,y=150,w=1400,h=640,xt=[],yt=[],children,unit='%',vals=true})=>{
  const X=(v:number)=>(v-xr[0])/(xr[1]-xr[0])*w, Y=(v:number)=>h-(v-yr[0])/(yr[1]-yr[0])*h;
  return <div style={{position:'absolute',left:x,top:y,width:w,height:h}}>
    <svg style={{position:'absolute',left:0,top:0,overflow:'visible'}} width={w} height={h}>
      {yt.map(v=><g key={v}><line x1={0} x2={w} y1={Y(v)} y2={Y(v)} stroke="rgba(255,255,255,.15)" strokeWidth={2}/><text x={-18} y={Y(v)+12} fill="rgba(255,255,255,.75)" fontSize={32} fontFamily={SANS} fontWeight={700} textAnchor="end">{v}{unit}</text></g>)}
      <line x1={0} x2={w} y1={h} y2={h} stroke="rgba(255,255,255,.7)" strokeWidth={5}/>
      {xt.map(v=><text key={v} x={X(v)} y={h+48} fill={CREAM} fontSize={34} fontFamily={SANS} fontWeight={900} textAnchor="middle">{v}</text>)}
      {ser.map((s,k)=>{const at=s.at??0,du=s.dur??40;const g=cl(f,at,at+du);const P=s.pts.map(p=>[X(p[0]),Y(p[1])]);
        let len=0;const seg=P.slice(1).map((p,j)=>{const d=Math.hypot(p[0]-P[j][0],p[1]-P[j][1]);len+=d;return d;});
        const d='M'+P.map(p=>p.join(',')).join(' L');let acc=0;
        return <g key={k}><path d={d} fill="none" stroke={s.c} strokeWidth={s.w??12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={s.dash?'4 26':`${len} ${len}`} strokeDashoffset={s.dash?0:len*(1-g)} opacity={s.dash?g:1}/>
          {P.map((p,j)=>{const reach=j===0?0:(acc+=seg[j-1])/len;const on=g>=reach-0.001;return on?<g key={j}><circle cx={p[0]} cy={p[1]} r={14} fill={s.c} stroke="#15131a" strokeWidth={4}/>
            {vals&&(!s.lab||s.lab.includes(j))&&<text x={p[0]} y={p[1]+(s.dy??-30)} fill="#fff" stroke="#15131a" strokeWidth={8} paintOrder="stroke" fontSize={40} fontFamily={SANS} fontWeight={900} textAnchor="middle">{s.pts[j][1]}{unit}</text>}</g>:null;})}</g>;})}
    </svg>{children&&children(X,Y)}</div>;};
// ドーナツ
const Donut:React.FC<{v:number;c:string;f:number;at?:number;x:number;y:number;r?:number;head?:string;big2?:string;foot?:string;rest?:string}>=({v,c,f,at=0,x,y,r=190,head,big2,foot,rest='rgba(255,255,255,.18)'})=>{const g=cl(f,at,at+36);const C=2*Math.PI*r;
  return <div style={{position:'absolute',left:x-r-40,top:y-r-40,width:2*r+80,height:2*r+80}}>
    <svg width={2*r+80} height={2*r+80} style={{position:'absolute'}}><circle cx={r+40} cy={r+40} r={r} fill="none" stroke={rest} strokeWidth={64}/>
      <circle cx={r+40} cy={r+40} r={r} fill="none" stroke={c} strokeWidth={64} strokeDasharray={`${C*v/100*g} ${C}`} transform={`rotate(-90 ${r+40} ${r+40})`}/></svg>
    {head&&<div style={{...lab,position:'absolute',left:-500,right:-500,top:-70,whiteSpace:'nowrap',textAlign:'center',fontSize:50}}>{head}</div>}
    <div style={{...big,position:'absolute',left:0,right:0,top:r-40,textAlign:'center',fontSize:96}}>{big2??((v*g).toFixed(1)+'%')}</div>
    {foot&&<div style={{position:'absolute',left:-100,right:-100,bottom:-64,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:38,color:CREAM}}>{foot}</div>}</div>;};
// 地図（viewBoxを動かして寄る）
const MapZ:React.FC<{vb0:number[];vb1:number[];f:number;at?:number;dur?:number;fill:(k:string)=>string;children?:any;x?:number;y?:number;w?:number;h?:number}>=({vb0,vb1,f,at=0,dur=40,fill,children,x=0,y=0,w=1920,h=948})=>{const t=io(f,at,at+dur);const vb=vb0.map((v,k)=>v+(vb1[k]-v)*t);
  const sx=w/vb[2],sy=h/vb[3],s=Math.min(sx,sy),ox=x+(w-vb[2]*s)/2,oy=y+(h-vb[3]*s)/2;const P=(px:number,py:number)=>[ox+(px-vb[0])*s,oy+(py-vb[1])*s];
  return <><svg style={{position:'absolute',left:x,top:y}} width={w} height={h} viewBox={`${vb[0]-(w/s-vb[2])/2} ${vb[1]-(h/s-vb[3])/2} ${w/s} ${h/s}`}>
    {Object.keys(PREF).map(k=><path key={k} d={PREF[k]} fill={fill(k)} stroke="#5b5348" strokeWidth={1.1/s*2.2}/>)}</svg>{children&&children(P,s)}</>;};
const Tag:React.FC<{x:number;y:number;t:string;c?:string;f:number;at:number;fs?:number;fg?:string}>=({x,y,t,c=RED,f,at,fs=52,fg='#fff'})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-100%) scale(${pop(f,at)})`,transformOrigin:'50% 100%',whiteSpace:'nowrap',textAlign:'center'}}>
  <div style={{...chip(c,fg),fontSize:fs,boxShadow:'0 8px 0 rgba(0,0,0,.3)'}}>{t}</div><div style={{width:0,height:0,margin:'0 auto',borderLeft:'16px solid transparent',borderRight:'16px solid transparent',borderTop:`22px solid ${c}`}}/></div>;
const ctr=(k:string)=>[BX[k][4],BX[k][5]];
const age=(c:string)=>PX.find((o:any)=>o.c===c)?.a??20.3;
const heat=(k:string)=>{const a=age(k);const t=Math.max(0,Math.min(1,(a-19.65)/1.35));const c0=[120,170,230],c1=[236,90,80];return `rgb(${c0.map((v,i)=>Math.round(v+(c1[i]-v)*t)).join(',')})`;};
const JP_ALL=[150,40,760,820];
// 10人の実験
const TEN=[18,18,18,20,20,20,23,23,30,30];
const TenRow:React.FC<{f:number;show?:number;drop?:number;tags?:boolean}>=({f,show=10,drop=0,tags=true})=><>
  {TEN.map((a,k)=>{const gone=k>=8&&drop>0;const x=290+k*150;return <React.Fragment key={k}>
    <Pic x={x} y={760} h={230} c={gone?'#8d919a':k%3===1?PINK:BLUE} female={k%3===1} s={pop(f,k*3)} o={gone?0.8:1}/>
    {tags&&k<show&&<div style={{position:'absolute',left:x-62,top:430,width:124,textAlign:'center',transform:`scale(${pop(f,8+k*6)})`,fontFamily:SANS,fontWeight:900,fontSize:48,color:'#fff',background:a===30?'#8a63c9':a===23?'#d2894a':a===20?'#4f8fdc':'#3aa57a',borderRadius:12,padding:'4px 0',opacity:gone?0.35+0.65*(1-drop):1}}>{a}歳
      {gone&&<div style={{position:'absolute',left:-6,right:-6,top:'46%',height:8,background:RED,transform:`scaleX(${drop}) rotate(-12deg)`}}/>}</div>}</React.Fragment>;})}
  <div style={{position:'absolute',left:200,right:200,top:770,height:14,background:YEL,borderRadius:7}}/></>;
// 3Dのホーム（汎用）
type Per={x:number;z:number;m:boolean;col?:string;sit?:boolean;face?:string;rot?:number;armR?:number;armL?:number;lean?:number};
const Plat3D:React.FC<{f:number;n:number;ppl:Per[];train?:number[]|null;cam0:number[];cam1:number[];look?:number[];mood?:string;extra?:any;fov?:number}>=({f,n,ppl,train,cam0,cam1,look=[0,1.0,0.4],mood='day',extra,fov=36})=>{
  const cam=K.camMix(cam0,cam1,f/n);const tx=train?io(f,train[2]??0,train[3]??n,train[0],train[1]):null;
  return <K.DStage cam={cam} look={look} fov={fov} mood={mood} area={16}>
    <K2.Station p={[0,0,0]} len={13} name=" "/>
    <K.Rails p={[0,0,2.2]} rot={Math.PI/2} len={60}/>
    {tx!==null&&<K.Train p={[tx,0,2.2]} rot={Math.PI/2} cars={5} c={K.D.red} spin={f*0.2}/>}
    {ppl.map((q,k)=><K.Doll key={k} p={[q.x,q.sit?0.62:0.4,q.z]} rot={q.rot??0} s={0.8} kind={q.m?'m':'w'} body={q.col??(q.m?'#6fa3e0':'#f19bbb')} base={false} face={q.face??'normal'} sit={q.sit} armR={q.armR??0} armL={q.armL??0} lean={q.lean??0}/>)}
    {extra}
  </K.DStage>;};
const P3=(cam:number[],look:number[],p:number[])=>K.proj3(cam,look,36,p);
const Label:React.FC<{t:string;x:number;y:number;f:number;at:number;c?:string;fs?:number}>=({t,x,y,f,at,c='rgba(30,30,40,.85)',fs=52})=><div style={{position:'absolute',left:x,top:y,transform:`scale(${pop(f,at)})`,transformOrigin:'0 0'}}><span style={{...chip(c),fontSize:fs}}>{t}</span></div>;
const Sepia:React.FC<{o:number}>=({o})=><AbsoluteFill style={{background:'rgba(120,90,40,.0)',boxShadow:`inset 0 0 220px rgba(60,40,10,${0.7*o})`,backdropFilter:`sepia(${o}) `}}/>;

// ---------- 各シーン ----------
const Body:React.FC<{i:number;f:number}>=({i,f})=>{const n=T[i].frames;const s1=subAt(i,1),s2=subAt(i,2);
  switch(i){
  // ===== 第1章 =====
  case 13:return <><Photo src="P1.jpg" f={f} n={n} dim={0.45}/><Shade o={0.35}/><ChapCard no={1} title="平均は、乗らなかった人を数えない" f={f} sign="20.3歳"/></>;
  case 14:return <><VBars title="初めての年齢（経験した人）" items={[{l:'15〜17歳',v:25.0,c:'#9aa0aa',at:6},{l:'18〜20歳',v:42.0,c:YEL,at:14},{l:'21〜24歳',v:12.3,c:'#9aa0aa',at:22}]} max={45} f={f} x={420} y={260} w={1080} h={520} bw={220}/>
    <div style={{position:'absolute',left:1330,top:170,transform:`scale(${pop(f,s1)})`}}><span style={{...chip(RED),fontSize:64}}>4割がここ</span></div>
    <Src t="日本家族計画協会「第8回 男女の生活と意識に関する調査」2016"/></>;
  case 15:{const R=(y:number,c:string,who:string,a:number,at:number)=><div style={{position:'absolute',left:260,top:y,width:1400,height:180}}>
      <div style={{...lab,position:'absolute',left:-10,top:-6,fontSize:60,color:c}}>{who}</div>
      <div style={{position:'absolute',left:140,right:0,top:90,height:12,background:'rgba(255,255,255,.6)',borderRadius:6}}/>
      {[16,17,18,19,20,21,22,23,24].map((v,k)=><div key={v} style={{position:'absolute',left:140+k*157-30,top:112,width:60,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:36,color:v===a?YEL:CREAM}}>{v}</div>)}
      <div style={{position:'absolute',left:140+(a-16)*157-6,top:96-110*cl(f,at,at+14),width:12,height:110*cl(f,at,at+14),background:'#fff'}}/>
      <div style={{position:'absolute',left:140+(a-16)*157+6,top:-14,transform:`scale(${pop(f,at+10)})`,transformOrigin:'0 100%'}}><span style={{...chip(c),fontSize:40}}>ここで半分超え</span></div></div>;
    return <>{R(220,BLUE,'男',20,10)}{R(560,PINK,'女',19,s1>0?Math.max(30,Math.round(n*0.45)):40)}<Src t="日本家族計画協会 2016"/></>;}
  case 16:{const g=cl(f,4,40);return <>
    <svg style={{position:'absolute',left:660,top:180}} width={600} height={600}><circle cx={300} cy={300} r={230} fill="none" stroke={RED} strokeWidth={46} strokeDasharray={`${1445*g} 1445`} transform="rotate(-90 300 300)" strokeLinecap="round"/></svg>
    <div style={{...lab,position:'absolute',left:0,right:0,top:820,textAlign:'center',fontSize:60,opacity:cl(f,30,42)}}>ここまでは、想像どおり</div></>;}
  case 17:return <>
    <div style={{position:'absolute',left:200,top:200,width:1520,height:540,...card,transform:`scale(${pop(f,2)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#fff',background:'#2a3550',borderRadius:'18px 18px 0 0',padding:'14px 40px'}}>平均年齢の計算</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:72,color:'#1f1b24',textAlign:'center',marginTop:70,lineHeight:1.5}}>
        <span style={{background:f>s1?'rgba(255,90,78,.28)':'transparent',borderRadius:8}}>経験した人</span>の年齢の合計<br/>÷ <span style={{background:f>s1?'rgba(255,90,78,.28)':'transparent',borderRadius:8}}>経験した人</span>の人数</div></div>
    <div style={{position:'absolute',left:0,right:0,top:780,textAlign:'center',transform:`scale(${pop(f,s1+18)})`}}><span style={{...chip(RED),fontSize:58}}>まだの人は、計算に入らない</span></div></>;
  case 18:{const ppl=Array.from({length:10},(_,k)=>({x:-4.6+k*1.0,z:k%2?0.3:0.7,m:k%3!==1}));const cam0=[0.4,4.6,10.8],cam1=[-0.4,4.2,9.6];
    return <><Plat3D f={f} n={n} ppl={ppl} cam0={cam0} cam1={cam1}/><Label t="ホームで実験：10人" x={60} y={60} f={f} at={10} fs={58}/></>;}
  case 19:return <><TenRow f={f}/><div style={{...lab,position:'absolute',left:0,right:0,top:140,textAlign:'center',fontSize:56}}>電車に乗った年齢</div></>;
  case 20:return <><TenRow f={200}/><div style={{position:'absolute',left:0,right:0,top:110,textAlign:'center',transform:`scale(${pop(f,6)})`}}><span style={{...chip('#fffdf6','#1f1b24'),fontSize:84}}>10人の平均 <b style={{color:RED}}>22.0</b>歳</span></div></>;
  case 21:{const d=cl(f,s1>0?s1:40,(s1>0?s1:40)+20);return <><TenRow f={200} drop={d}/>
    <div style={{position:'absolute',left:1490,top:170,transform:`scale(${pop(f,(s1>0?s1:40)+16)})`}}><span style={{...chip('#5d6068'),fontSize:50}}>乗らないことに</span></div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:120,textAlign:'center',fontSize:56,opacity:1-d}}>30歳で乗るはずだった2人が…</div></>;}
  case 22:{const v=f<10?22:20+2*(1-cl(f,10,40));return <><TenRow f={200} drop={1}/><div style={{position:'absolute',left:0,right:0,top:110,textAlign:'center'}}><span style={{...chip('#fffdf6','#1f1b24'),fontSize:84}}>8人の平均 <b style={{color:RED}}>{v.toFixed(1)}</b>歳</span></div>
    <div style={{position:'absolute',left:0,right:0,top:250,textAlign:'center',transform:`scale(${pop(f,46)})`}}><span style={{...chip(GREEN),fontSize:56}}>若くなった</span></div></>;}
  case 23:{const X=(a:number)=>260+(a-17)*110;const g=cl(f,s1>0?s1:60,(s1>0?s1:60)+24);const avg=22-2*g;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:130,textAlign:'center',fontSize:56}}>乗った年齢の分布</div>
    <div style={{position:'absolute',left:200,right:200,top:600,height:10,background:'rgba(255,255,255,.7)',borderRadius:5}}/>
    {[18,20,22,24,26,28,30].map(a=><div key={a} style={{position:'absolute',left:X(a)-40,top:625,width:80,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:38,color:CREAM}}>{a}</div>)}
    {TEN.map((a,k)=>{const idx=TEN.slice(0,k).filter(b=>b===a).length;const gone=k>=8;return <div key={k} style={{position:'absolute',left:X(a)-38,top:520-idx*84+(gone?g*260:0),width:76,height:76,borderRadius:'50%',background:a===30?'#8a63c9':BLUE,border:'5px solid #15131a',opacity:gone?Math.max(0,1-g*1.6):1,transform:`scale(${pop(f,k*3)})`}}/>;})}
    <div style={{position:'absolute',left:X(avg)-40,top:690,width:80,textAlign:'center'}}><div style={{width:0,height:0,margin:'0 auto',borderLeft:'34px solid transparent',borderRight:'34px solid transparent',borderBottom:`46px solid ${YEL}`}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:42,color:YEL,whiteSpace:'nowrap',marginLeft:-60,marginRight:-60}}>平均 {avg.toFixed(1)}</div></div>
    <div style={{position:'absolute',left:0,right:0,top:830,textAlign:'center',transform:`scale(${pop(f,s2>0?s2:n-70)})`}}><span style={{...chip(RED),fontSize:54}}>遅い人が抜けると、平均は下がる</span></div></>;}
  case 24:return <>
    <div style={{...big,position:'absolute',left:0,right:0,top:180,textAlign:'center',fontSize:260}}>20.3<span style={{fontSize:120}}>歳</span></div>
    <div style={{...big,position:'absolute',left:1390,top:150,fontSize:200,color:RED,transform:`scale(${pop(f,20)}) rotate(10deg)`}}>？</div>
    <div style={{position:'absolute',left:0,right:0,top:600,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:50)})`}}><span style={{...chip('#fffdf6','#1f1b24'),fontSize:62}}>動かない ≠ 何も変わっていない</span></div></>;
  case 25:{const ppl:Per[]=[0,3,5,7,9,12,14,15].map(k=>({x:-5.6+k*0.75,z:k%2?0.25:0.75,m:k%3!==1,col:'#9ea3ad',face:'sad'}));const cam0=[0.5,3.8,9.4],cam1=[-1.2,4.6,10.8];
    return <><Plat3D f={f} n={n} ppl={ppl} train={[6.5,44,0,90]} cam0={cam0} cam1={cam1}/>
      <div style={{position:'absolute',left:60,top:60,width:470,background:'rgba(255,253,246,.95)',borderRadius:16,padding:'16px 22px',boxShadow:'0 10px 0 rgba(0,0,0,.18)'}}>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:34,color:'#2a2630'}}>平均の計算に入る人</div>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:40,color:'#2a2630',marginTop:6}}>電車に乗った8人</div>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:RED,marginTop:4}}>ホームの人：0人</div></div>
      <Label t="数字から消えた人たち" x={1240} y={70} f={f} at={s1>0?s1:50} c="rgba(110,110,120,.92)"/></>;}
  case 26:return <>
    {Array.from({length:6},(_,k)=><Pic key={k} x={260+k*110} y={800} h={210} c="#9ea3ad" female={k%2===1}/>)}
    <div style={{position:'absolute',left:250,top:330,width:560,height:180,background:'#fff',borderRadius:40,transform:`scale(${pop(f,6)})`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:54,color:'#333'}}>ここにもいるよ…</div>
    <div style={{position:'absolute',left:1080,top:260,width:600,height:440,...card,transform:`scale(${pop(f,14)})`,textAlign:'center'}}>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:170,color:'#1f1b24',marginTop:100}}>平均</div>
      {[0,1].map(k=><div key={k} style={{position:'absolute',top:150,[k?'right':'left']:-60,width:110,height:150,borderRadius:'50%',background:RED,border:'8px solid #15131a',transform:`scale(${pop(f,28+k*4)})`}}/>)}
      <div style={{position:'absolute',left:40,right:40,top:60,height:22,borderTop:'14px solid #15131a',borderRadius:'50% 50% 0 0',opacity:cl(f,28,34)}}/></div></>;
  case 27:{const c=Math.round(cl(f,s1>0?s1:40,(s1>0?s1:40)+40,0,5));return <>
    <div style={{position:'absolute',left:250,top:230,width:620,textAlign:'center',opacity:1-0.5*cl(f,s1,s1+10)}}>
      <div style={{...lab,fontSize:60}}>平均の年齢</div><div style={{...big,fontSize:150,color:'#c9c9c9',position:'relative'}}>20.3歳<div style={{position:'absolute',left:-20,right:-20,top:'50%',height:16,background:RED,transform:'rotate(-10deg)',opacity:cl(f,s1,s1+8)}}/></div></div>
    <div style={{position:'absolute',left:1020,top:200,width:660,height:520,background:'rgba(15,15,20,.75)',border:`6px solid ${YEL}`,borderRadius:20,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:40)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:50,color:YEL,marginTop:30}}>ホームに残った人</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:180,color:'#fff'}}>{c}<span style={{fontSize:80}}>人</span></div>
      <div style={{display:'flex',justifyContent:'center',gap:20,height:120,position:'relative'}}>{Array.from({length:5},(_,k)=><div key={k} style={{position:'relative',width:60}}><Pic x={30} y={120} h={110} c="#9ea3ad" o={k<c?1:0.15}/></div>)}</div></div></>;}
  case 28:return <><Doc t="出生動向基本調査" s={'国立社会保障・人口問題研究所\n'} c="#5c7fb0" f={f}/>
    <div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:50)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:60}}>18〜34歳・独身の人に「経験」を聞く</span></div></>;
  case 29:return <><Year y="2025" f={f}/>
    <Donut v={49.9} c="#9ea3ad" rest={BLUE} f={f} at={10} x={620} y={470} head="独身男性" foot="まだ経験なし"/>
    <Donut v={52.3} c="#9ea3ad" rest={PINK} f={f} at={s1>0?s1:60} x={1300} y={470} head="独身女性" foot="まだ経験なし"/>
    <Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」2025"/></>;
  case 30:return <><Grid n={50} f={f} x={420} y={200} gap={62} h={54}/>
    <div style={{position:'absolute',left:1110,top:300,width:640,textAlign:'center',transform:`scale(${pop(f,30)})`}}>
      <div style={{...big,fontSize:150}}>ほぼ</div><div style={{...big,fontSize:200,color:'#c9ccd4'}}>半分</div></div>
    <div style={{...lab,position:'absolute',left:420,top:110,fontSize:48}}>独身の若者 100人</div></>;
  case 31:return <NetaCard no={1} text="平均は、乗らなかった人を数えない" f={f} n={n}/>;
  // ===== 第2章 =====
  case 32:{const y=Math.round(cl(f,4,n-10,2025,1974));return <><Year y={String(y)} f={6}/><ChapCard no={2} title="親の世代のほうが、早かった" f={f}/></>;}
  case 33:{const ys=[1974,1981,1987,1993,1999,2005,2011,2017,2023];return <>
    <Doc t="青少年の性行動全国調査" s="日本性教育協会（約6年ごと）" c="#8a6aa8" f={f} x={460} y={140} w={1000}/>
    <div style={{position:'absolute',left:160,right:160,top:640,height:10,background:'rgba(255,255,255,.6)',borderRadius:5}}/>
    {ys.map((y,k)=><div key={y} style={{position:'absolute',left:200+k*190-50,top:612,width:100,textAlign:'center',transform:`scale(${pop(f,30+k*8)})`}}>
      <div style={{width:60,height:60,borderRadius:'50%',background:YEL,border:'6px solid #15131a',margin:'0 auto'}}/><div style={{fontFamily:SANS,fontWeight:900,fontSize:38,color:CREAM,marginTop:8}}>{y}</div></div>)}
    <div style={{position:'absolute',left:0,right:0,top:800,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:120)})`}}><span style={{...chip('#5c4a7a'),fontSize:50}}>中学生〜大学生　毎回 約1万人</span></div></>;}
  case 34:return <><Clip src="V1.mp4" f={f} n={n}/><Shade side="left" o={0.75}/><Year y="1974" f={f}/>
    <div style={{position:'absolute',left:90,top:300,transform:`scale(${pop(f,24)})`,transformOrigin:'0 0'}}><div style={{...lab,fontSize:60}}>経験のある男子大学生</div><div style={{...big,fontSize:230,color:'#bcd6ff'}}>23%</div></div>
    <Src t="日本性教育協会「青少年の性行動全国調査」"/></>;
  case 35:return <><Year y="1993" f={f}/><VBars title="経験のある男子大学生" items={[{l:'1974',v:23,c:BLUE,at:0},{l:'1993',v:57,c:BLUE,at:12}]} max={70} f={f} x={460} y={230} w={1000} h={560} bw={220}/>
    <div style={{position:'absolute',left:1380,top:220,transform:`scale(${pop(f,s1>0?s1:50)})`}}><span style={{...chip(RED),fontSize:60}}>2倍以上</span></div><Src t="日本性教育協会「青少年の性行動全国調査」"/></>;
  case 36:return <><Year y={f<(s1>0?s1:80)?'1993':'2005'} f={f}/><VBars title="経験のある大学生" items={[{l:'男子 1974',v:23,c:BLUE,at:0},{l:'男子 1993',v:57,c:BLUE,at:0},{l:'女子 1993',v:43,c:PINK,at:14,t:'43%'},{l:'女子 2005',v:62,c:PINK,at:s1>0?s1:80,t:'62%'}]} max={70} f={f} x={300} y={230} w={1320} h={560} bw={190}/>
    <Src t="日本性教育協会「青少年の性行動全国調査」"/></>;
  case 37:return <><Year y="2005" f={f}/><VBars title="経験のある大学生（2005年）" items={[{l:'男子',v:63,c:BLUE,at:0,t:'約63%'},{l:'女子',v:62,c:PINK,at:6,t:'62%'}]} max={70} f={f} x={560} y={260} w={800} h={520} bw={230}/>
    <div style={{position:'absolute',left:1330,top:200,transform:`scale(${pop(f,s1>0?s1:60)})`}}><span style={{...chip(RED),fontSize:64}}>日本のピーク</span></div><Src t="日本性教育協会「青少年の性行動全国調査」"/></>;
  case 38:{const t=cl(f,s1>0?s1-6:70,(s1>0?s1:70)+16);return <>
    <div style={{position:'absolute',left:250,top:180,textAlign:'center',width:500}}><span style={{...chip(YEL,'#15131a'),fontSize:52}}>2005年</span></div>
    <Pic x={420} y={800} h={360} c={BLUE}/><Pic x={600} y={800} h={340} c={PINK} female/>
    <div style={{...lab,position:'absolute',left:300,top:830,fontSize:44}}>大学生（20歳前後）</div>
    <svg style={{position:'absolute',left:800,top:470}} width={300} height={120} opacity={t}><line x1={10} y1={60} x2={240} y2={60} stroke="#fff" strokeWidth={18}/><polygon points="240,20 300,60 240,100" fill="#fff"/></svg>
    <div style={{position:'absolute',left:1180,top:180,textAlign:'center',width:600,opacity:t}}><span style={{...chip(YEL,'#15131a'),fontSize:52}}>2026年</span></div>
    <div style={{opacity:t}}><Pic x={1300} y={800} h={360} c={BLUE}/><Pic x={1470} y={800} h={340} c={PINK} female/><Pic x={1640} y={800} h={220} c="#e9b65a"/></div>
    <div style={{...lab,position:'absolute',left:1170,top:830,fontSize:44,opacity:t}}>40代前半＝中高生の親</div></>;}
  case 39:return <><LineC xr={[1972,2025]} yr={[0,70]} yt={[20,40,60]} xt={[1974,1993,2005,2017]} f={f} ser={[{c:BLUE,pts:[[1974,23],[1993,57],[2005,63],[2017,47]],at:0,dur:30},{c:PINK,pts:[[1993,43.4],[2005,62.2],[2017,36.7]],at:20,dur:40,dy:62}]}>
    {(X:any,Y:any)=><div style={{position:'absolute',left:X(2017)-470,top:Y(36.7)+110,transform:`scale(${pop(f,s1>0?s1:120)})`,transformOrigin:'0 0'}}><span style={{...chip(RED),fontSize:54}}>ピークから−25pt</span></div>}</LineC>
    <div style={{...lab,position:'absolute',left:260,top:40,fontSize:48}}>経験のある大学生（<span style={{color:'#9cc2ff'}}>男子</span>・<span style={{color:'#ffb3cf'}}>女子</span>）</div><Src t="日本性教育協会「青少年の性行動全国調査」"/></>;
  case 40:return <><Year y="2023" f={f}/><VBars title="経験のある高校生" items={[{l:'男子 2005',v:26.6,c:'#7fa6d6',at:0},{l:'男子 2023',v:12.0,c:BLUE,at:16},{l:'女子 2005',v:30.3,c:'#e7a3bf',at:8},{l:'女子 2023',v:14.8,c:PINK,at:24}]} max={34} f={f} x={300} y={240} w={1320} h={540} bw={200}/>
    <div style={{position:'absolute',left:1420,top:150,transform:`scale(${pop(f,s2>0?s2:n-90)})`}}><span style={{...chip(RED),fontSize:60}}>ほぼ半分</span></div><Src t="日本性教育協会「第9回 青少年の性行動全国調査」2023"/></>;
  case 41:return <>
    <div style={{position:'absolute',left:500,top:200,width:920,height:520,...card,textAlign:'center',transform:`scale(${pop(f,2)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#fff',background:'#5c4a7a',borderRadius:'18px 18px 0 0',padding:'14px 0'}}>キスの経験（男子高校生）</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:210,color:'#1f1b24',marginTop:40}}>22.8<span style={{fontSize:100}}>%</span></div></div>
    <div style={{position:'absolute',left:1250,top:640,transform:`scale(${pop(f,s1>0?s1:70)}) rotate(-10deg)`,border:`10px solid ${RED}`,borderRadius:20,padding:'8px 30px',fontFamily:SERIF,fontWeight:900,fontSize:70,color:RED,background:'rgba(255,255,255,.9)'}}>調査史上 最低</div>
    <Src t="日本性教育協会「第9回 青少年の性行動全国調査」2023"/></>;
  case 42:{const a=cl(f,s2>0?s2:150,(s2>0?s2:150)+30);return <>
    <div style={{...big,position:'absolute',left:0,right:0,top:70,textAlign:'center',fontSize:90}}>性への関心は？</div>
    <div style={{position:'absolute',left:560,top:330,width:300,textAlign:'center',opacity:a}}>
      <svg width={300} height={380}><polygon points={`150,${380-360*a} 270,${380-240*a} 190,${380-240*a} 190,380 110,380 110,${380-240*a} 30,${380-240*a}`} fill={GREEN}/></svg>
      <div style={{...lab,fontSize:64,color:'#bff0d6'}}>関心 ↑</div></div>
    <div style={{position:'absolute',left:1060,top:330,width:300,textAlign:'center',opacity:a}}>
      <svg width={300} height={380}><polygon points={`110,0 190,0 190,${140*a+0} 270,${140*a} 150,${360*a} 30,${140*a} 110,${140*a}`} fill={RED}/></svg>
      <div style={{...lab,fontSize:64,color:'#ffc2bc'}}>行動 ↓</div></div>
    <div style={{position:'absolute',left:0,right:0,top:215,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:60)})`}}><span style={{...chip(RED),fontSize:66}}>実は、逆</span></div>
    <Src t="日本性教育協会「第9回 青少年の性行動全国調査」2023"/></>;}
  case 43:return <><Clip src="V2.mp4" f={f} n={n} z0={1.0} z1={1.22} ox="38% 12%"/><Shade side="top" o={0.5}/>
    <Label t="時刻表は見る（関心 ↑）" x={70} y={600} f={f} at={s1>0?s1:60} c="rgba(60,150,105,.92)" fs={56}/>
    <Label t="でも、乗らない（行動 ↓）" x={1060} y={600} f={f} at={(s1>0?s1:60)+40} c="rgba(210,60,52,.92)" fs={56}/></>;
  case 44:return <><Doc t="独身の大人では？" s="出生動向基本調査（18〜34歳・独身）" c="#5c7fb0" f={f} x={560} y={300} w={800}/></>;
  case 45: case 46: case 47: case 48:{
    const M=[[1987,27.1],[1992,22.7],[1997,23.4],[2002,23.4],[2010,26.1],[2015,25.6],[2021,33.6],[2025,42.2]];const W=[[1987,44.4],[1992,40.9],[1997,28.8],[2002,26.6],[2010,23.8],[2015,31.3],[2021,39.7],[2025,39.7]];
    const mAt=i===45?0:-999,mDur=i===45?n-30:1;const show2=i>=46;
    const ser:Ser[]=i===45?[{c:BLUE,pts:M.slice(0,4),at:6,dur:n-40}]:i===46?[{c:BLUE,pts:M.slice(0,4),at:-99,dur:1},{c:BLUE,pts:M.slice(3),at:6,dur:70}]:
      [{c:BLUE,pts:M,at:-99,dur:1,lab:[]},{c:PINK,pts:W,at:i===47?10:-99,dur:i===47?90:1,lab:[4,7],dy:64}];
    void mAt;void mDur;void show2;
    return <><LineC xr={[1985,2027]} yr={[15,50]} yt={[20,30,40]} xt={[1987,1997,2010,2025]} f={f} ser={ser} vals={i!==48}>
      {(X:any,Y:any)=><>{i===48&&<div style={{position:'absolute',left:X(1991),top:Y(29),width:X(2011)-X(1991),height:Y(21)-Y(29),background:'rgba(255,210,90,.22)',border:`4px dashed ${YEL}`,borderRadius:14,opacity:cl(f,s1>0?s1:40,(s1>0?s1:40)+14)}}>
        <div style={{position:'absolute',left:0,right:0,top:-70,textAlign:'center'}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>谷の底 1990〜2000年代</span></div></div>}
        {i===46&&<div style={{position:'absolute',left:X(2025)-250,top:Y(42.2)-150,transform:`scale(${pop(f,70)})`}}><span style={{...chip(RED),fontSize:54}}>42%</span></div>}</>}</LineC>
      <div style={{...lab,position:'absolute',left:260,top:40,fontSize:46}}>30代前半・独身で「経験なし」（<span style={{color:'#9cc2ff'}}>男性</span>{i>=47&&<>・<span style={{color:'#ffb3cf'}}>女性</span></>}）</div>
      <Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」図表2-5"/></>;}
  case 49:{const M=[[1987,27.1],[1992,22.7],[1997,23.4],[2002,23.4],[2010,26.1],[2015,25.6],[2021,33.6],[2025,42.2]];return <>
    <LineC xr={[1985,2027]} yr={[15,50]} yt={[20,30,40]} xt={[1987,1997,2010,2025]} f={f} vals={false} ser={[{c:'rgba(120,170,230,.6)',pts:M,at:-99,dur:1}]}>
      {(X:any,Y:any)=><><div style={{position:'absolute',left:X(1997)-60,top:Y(23)-10,transform:`scale(${pop(f,s1>0?s1:70)})`,transformOrigin:'50% 100%'}}><Pic x={60} y={0} h={200} c={YEL}/></div>
        <div style={{position:'absolute',left:X(1997)-150,top:Y(23)+30,width:300,textAlign:'center',transform:`scale(${pop(f,(s1>0?s1:70)+8)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>今の親世代</span></div>
        <div style={{position:'absolute',left:X(2025)-60,top:Y(42.2)-10}}><Pic x={60} y={0} h={170} c="#9ea3ad"/></div>
        <div style={{position:'absolute',left:0,right:0,top:-120,textAlign:'center',transform:`scale(${pop(f,10)})`}}><span style={{...chip(RED),fontSize:54}}>遅くなったのは、ここ20年ほど</span></div></>}</LineC>
    <Src t="国立社会保障・人口問題研究所「出生動向基本調査」"/></>;}
  case 50:{const sw=Math.sin(f/5)*6;return <>
    <Pic x={720} y={820} h={480} c={BLUE}/><Pic x={1260} y={820} h={300} c="#e9b65a"/>
    {[0,1,2].map(k=><div key={k} style={{position:'absolute',left:800+k*36,top:300+((f*2+k*20)%60),width:26,height:38,borderRadius:'50% 50% 50% 50%/60% 60% 40% 40%',background:'#8fd0ff',opacity:cl(f,s1>0?s1:80,(s1>0?s1:80)+10)}}/>)}
    <div style={{position:'absolute',left:860,top:200,width:420,height:150,background:'#fff',borderRadius:40,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:56,color:'#333',transform:`scale(${pop(f,6)}) rotate(${sw*0.3}deg)`}}>まだ早い！</div>
    <div style={{position:'absolute',left:0,right:0,top:110,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:80)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:52}}>言っている親が、一番早かった世代</span></div>
    <div style={{position:'absolute',left:0,right:0,top:870,textAlign:'center',opacity:cl(f,s2>0?s2:n-70,(s2>0?s2:n-70)+12)}}><span style={{...chip('rgba(20,20,26,.85)'),fontSize:44}}>データは、ときどき意地悪</span></div></>;}
  case 51:return <NetaCard no={2} text="親の世代のほうが、早かった" f={f} n={n}/>;
  // ===== 第3章 =====
  case 52:{const which=f<s1+10?-1:Math.floor((f-s1)/22)%2;return <><ChapCard no={3} title="いちばん遅い駅は、東京と奈良" f={Math.min(f,60)}/>
    <div style={{position:'absolute',left:0,right:0,top:520,display:'flex',justifyContent:'center',gap:60,opacity:cl(f,s1,s1+10)}}>
      {['早いほう','遅いほう'].map((s,k)=><div key={k} style={{width:420,height:170,borderRadius:28,background:k?'#4f8fdc':'#f08a3c',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:76,color:'#fff',boxShadow:which===k?'0 0 0 10px #fff, 0 16px 0 rgba(0,0,0,.3)':'0 16px 0 rgba(0,0,0,.3)'}}>{s}</div>)}</div></>;}
  case 53:return <><MapZ vb0={JP_ALL} vb1={JP_ALL} f={f} fill={()=>'#efe6d6'} x={760} y={0} w={1160} h={948}>
      {(P:any)=>Object.keys(BX).map((k,j)=>{const [x,y]=P(...ctr(k));return <div key={k} style={{position:'absolute',left:x-10,top:y-10,width:20,height:20,borderRadius:'50%',background:RED,border:'3px solid #fff',transform:`scale(${pop(f,30+j*1.6)})`}}/>;})}</MapZ>
    <Doc t="ニッポンのセックス" s="相模ゴム工業 2018年　47都道府県×300人" c="#c2584f" f={f} x={80} y={250} w={720}/></>;
  case 54:{const sw=Math.round(n*0.48);if(f<sw)return <><MapZ vb0={JP_ALL} vb1={[200,720,90,70]} f={f} dur={34} fill={k=>k==='47'?YEL:'#efe6d6'}>
      {(P:any)=>{const [x,y]=P(...ctr('47'));return <Tag x={x} y={y-60} t="1位 沖縄 19.69歳" f={f} at={34} fs={62}/>;}}</MapZ></>;
    return <><Clip src="V3.mp4" f={f-sw} n={n-sw}/><Shade side="top" o={0.45}/><Label t="1位 沖縄県　19.69歳" x={60} y={60} f={f-sw} at={2} c="rgba(214,150,30,.95)" fs={60}/><Src t="相模ゴム工業「ニッポンのセックス2018年版」"/></>;}
  case 55:{const hi=['02','07','05'];return <MapZ vb0={JP_ALL} vb1={[590,180,140,230]} f={f} dur={34} fill={k=>hi.includes(k)&&f>34?YEL:'#efe6d6'}>
      {(P:any)=>[['02','青森 19.73'],['07','福島 19.73'],['05','秋田 19.74']].map(([k,t],j)=>{const [x,y]=P(...ctr(k));return <Tag key={k} x={x+(k==='05'?-60:40)} y={y-30} t={t} c="#d6961e" f={f} at={40+j*22} fs={48}/>;})}</MapZ>;}
  case 56:{const hi=['42','41'];return <MapZ vb0={[590,180,140,230]} vb1={[290,470,110,150]} f={f} dur={30} fill={k=>hi.includes(k)&&f>30?YEL:'#efe6d6'}>
      {(P:any)=>[['42','長崎 6位'],['41','佐賀 7位']].map(([k,t],j)=>{const [x,y]=P(...ctr(k));return <Tag key={k} x={x+(j?60:-40)} y={y-40} t={t} c="#d6961e" f={f} at={36+j*16} fs={48}/>;})}</MapZ>;}
  case 57:{const sw=Math.round(n*0.52);if(f<sw)return <MapZ vb0={[290,470,110,150]} vb1={[470,430,100,90]} f={f} dur={34} fill={k=>k==='29'&&f>30?RED:'#efe6d6'}>
      {(P:any)=>{const [x,y]=P(...ctr('29'));return <Tag x={x} y={y-50} t="47位 奈良 20.98歳" f={f} at={40} fs={60}/>;}}</MapZ>;
    return <><Clip src="V4.mp4" f={f-sw} n={n-sw}/><Shade side="top" o={0.45}/><Label t="47位 奈良県　20.98歳" x={60} y={60} f={f-sw} at={2} c="rgba(200,50,45,.95)" fs={60}/></>;}
  case 58:{const sw=Math.round(n*0.55);if(f<sw)return <MapZ vb0={[470,430,100,90]} vb1={[590,395,80,60]} f={f} dur={28} fill={k=>k==='13'&&f>24?RED:'#efe6d6'}>
      {(P:any)=>{const [x,y]=P(...ctr('13'));return <Tag x={x} y={y-40} t="46位 東京 20.93歳" f={f} at={28} fs={60}/>;}}</MapZ>;
    return <><Clip src="V5.mp4" f={f-sw} n={n-sw}/><Shade side="top" o={0.45}/><Label t="46位 東京都　20.93歳" x={60} y={60} f={f-sw} at={2} c="rgba(200,50,45,.95)" fs={60}/></>;}
  case 59:return <><Photo src="P4.jpg" f={f} n={n} dim={0.3}/><Shade o={0.45}/>
    <div style={{position:'absolute',left:560,top:220,width:800,height:470,...card,textAlign:'center',transform:`scale(${pop(f,4)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#fff',background:PINK,borderRadius:'18px 18px 0 0',padding:'14px 0'}}>東京の女性</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:190,color:'#1f1b24',marginTop:30}}>21.27<span style={{fontSize:90}}>歳</span></div></div>
    <div style={{position:'absolute',left:1240,top:640,transform:`scale(${pop(f,s1>0?s1:70)}) rotate(-8deg)`}}><span style={{...chip(RED),fontSize:58}}>女性で47位</span></div><Src t="相模ゴム工業「ニッポンのセックス2018年版」"/></>;
  case 60:{const X=(a:number)=>260+(a-19.5)*930;return <>
    <div style={{position:'absolute',left:0,top:0,width:960,height:600,overflow:'hidden'}}><Img src={staticFile('ft/P3.jpg')} style={{width:960,height:600,objectFit:'cover',filter:'brightness(.85)'}}/><div style={{position:'absolute',left:30,top:30}}><span style={{...chip('rgba(214,150,30,.95)'),fontSize:50}}>沖縄 19.69歳</span></div></div>
    <div style={{position:'absolute',left:960,top:0,width:960,height:600,overflow:'hidden'}}><OffthreadVideo src={staticFile('ft/V4.mp4')} startFrom={120} muted style={{width:960,height:600,objectFit:'cover'}}/><div style={{position:'absolute',left:30,top:30}}><span style={{...chip('rgba(200,50,45,.95)'),fontSize:50}}>奈良 20.98歳</span></div></div>
    <div style={{position:'absolute',left:200,right:200,top:760,height:10,background:'rgba(255,255,255,.7)'}}/>
    {[19.5,20.0,20.5,21.0].map(a=><div key={a} style={{position:'absolute',left:X(a)-50,top:785,width:100,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>{a.toFixed(1)}</div>)}
    <div style={{position:'absolute',left:X(19.69),top:690,width:(X(20.98)-X(19.69))*cl(f,10,40),height:60,borderTop:`10px solid ${YEL}`,borderLeft:`10px solid ${YEL}`,borderRight:f>40?`10px solid ${YEL}`:'none'}}/>
    <div style={{position:'absolute',left:(X(19.69)+X(20.98))/2-150,top:630,width:300,textAlign:'center',transform:`scale(${pop(f,42)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:58}}>差 1.3歳</span></div></>;}
  case 61:return <><div style={{position:'absolute',left:420,top:210,width:1080,height:500,...card,background:'#fff6d8',border:`10px solid ${YEL}`,transform:`scale(${pop(f,2)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:64,color:'#8a5a00',textAlign:'center',marginTop:40}}>⚠ 見るときの注意</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:54,color:'#1f1b24',lineHeight:1.6,padding:'30px 70px'}}>・ネットのアンケート<br/>・答えたのは、経験した人だけ<br/>・1年ちょっとの差は「目安」</div></div></>;
  case 62:return <><Doc t="東京大学の研究チーム" s="Ghaznavi ほか（2019）BMC Public Health　国の調査 1987〜2015年を分析" c="#4f9a7c" f={f} x={460} y={220} w={1000}/>
    <Src t="Ghaznavi C. et al. (2019) BMC Public Health"/></>;
  case 63:{const hiB=['08','09','10','11','12','13','14','15','16','17','18','19','20','21','22','23','24','25','26','27','28','29','30'];const loB=['01','40','41','42','43','44','45','46','47'];
    return <><MapZ vb0={JP_ALL} vb1={JP_ALL} f={f} fill={k=>hiB.includes(k)&&f>30?'#e0605a':loB.includes(k)&&f>(s1>0?s1:120)?'#6fa3e0':'#efe6d6'} x={560} y={0} w={1360} h={948}/>
    <div style={{position:'absolute',left:80,top:250,transform:`scale(${pop(f,30)})`,transformOrigin:'0 0'}}><span style={{...chip('#e0605a'),fontSize:52}}>経験なしが多い</span><div style={{...lab,fontSize:46,marginTop:14}}>関東・近畿・中部</div></div>
    <div style={{position:'absolute',left:80,top:520,transform:`scale(${pop(f,s1>0?s1:120)})`,transformOrigin:'0 0'}}><span style={{...chip('#4f7fc0'),fontSize:52}}>経験なしが少ない</span><div style={{...lab,fontSize:46,marginTop:14}}>九州・沖縄、北海道</div></div>
    <Src t="Ghaznavi C. et al. (2019) BMC Public Health"/></>;}
  case 64:{const a=cl(f,s1>0?s1:50,(s1>0?s1:50)+24);return <>
    {[0,1].map(k=><div key={k} style={{position:'absolute',left:180,top:260+k*290,width:560,height:200,...card,display:'flex',alignItems:'center',justifyContent:'center',transform:`scale(${pop(f,4+k*14)})`}}><div style={{fontFamily:SANS,fontWeight:900,fontSize:54,color:'#1f1b24',textAlign:'center',lineHeight:1.3}}>{k?'大学の分析\n':'メーカーの調査'}<br/><span style={{fontSize:38,color:'#666'}}>{k?'経験のない人の割合':'初体験の年齢'}</span></div></div>)}
    {[0,1].map(k=><svg key={k} style={{position:'absolute',left:760,top:300+k*290}} width={500} height={120}><line x1={0} y1={60} x2={420*a} y2={60} stroke={YEL} strokeWidth={22}/>{a>0.95&&<polygon points="420,10 500,60 420,110" fill={YEL}/>}</svg>)}
    <div style={{position:'absolute',left:1280,top:380,width:520,height:260,...card,background:'#fff0ec',display:'flex',alignItems:'center',justifyContent:'center',transform:`scale(${pop(f,(s1>0?s1:50)+24)})`}}><div style={{fontFamily:SERIF,fontWeight:900,fontSize:70,color:RED,textAlign:'center',lineHeight:1.3}}>都会ほど<br/>遅い</div></div></>;}
  case 65:return <><div style={{...big,position:'absolute',left:0,right:0,top:200,textAlign:'center',fontSize:120}}>なぜ大都会で遅い？</div>
    <div style={{position:'absolute',left:0,right:0,top:520,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:50)})`}}><span style={{...chip(GREEN),fontSize:80}}>実験：47都道府県を並べる</span></div></>;
  case 66: case 67: case 68: case 69:{
    const x0=360,y0=150,w=1240,h=640;const X=(u:number)=>x0+(u-38)/(68-38)*w, Y=(a:number)=>y0+h-(a-19.55)/(21.05-19.55)*h;
    const pts=PX as any[];const n2=pts.length;const mx=pts.reduce((s:number,o:any)=>s+o.u,0)/n2,my=pts.reduce((s:number,o:any)=>s+o.a,0)/n2;
    const b=pts.reduce((s:number,o:any)=>s+(o.u-mx)*(o.a-my),0)/pts.reduce((s:number,o:any)=>s+(o.u-mx)**2,0);const a0=my-b*mx;
    const drop=i===66?(k:number)=>cl(f,(s1>0?s1:60)+k*1.5,(s1>0?s1:60)+k*1.5+10):()=>1;const lg=i===67?cl(f,20,60):i>67?1:0;
    const names=i>=68?['京都','東京','沖縄']:[];
    return <><div style={{...lab,position:'absolute',left:x0,top:50,fontSize:46}}>47都道府県（2018年）</div>
      <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}>
        <line x1={x0} y1={y0+h} x2={x0+w} y2={y0+h} stroke="#fff" strokeWidth={5}/><line x1={x0} y1={y0} x2={x0} y2={y0+h} stroke="#fff" strokeWidth={5}/>
        {[40,50,60].map(u=><text key={u} x={X(u)} y={y0+h+44} fill={CREAM} fontSize={34} fontFamily={SANS} fontWeight={900} textAnchor="middle">{u}%</text>)}
        {[19.8,20.3,20.8].map(a=><text key={a} x={x0-16} y={Y(a)+12} fill={CREAM} fontSize={34} fontFamily={SANS} fontWeight={900} textAnchor="end">{a}歳</text>)}
        {lg>0&&<line x1={X(39)} y1={Y(a0+b*39)} x2={X(39)+(X(66)-X(39))*lg} y2={Y(a0+b*(39+27*lg))} stroke={RED} strokeWidth={10} strokeLinecap="round"/>}
        {pts.map((o:any,k:number)=>{const d=drop(k);const hl=names.includes(o.n);return <circle key={k} cx={X(o.u)} cy={Y(o.a)-(1-d)*300} r={hl?20:14} fill={hl?YEL:'#cfe0ff'} stroke="#15131a" strokeWidth={4} opacity={d}/>;})}
      </svg>
      <div style={{position:'absolute',left:x0+w/2-300,top:y0+h+70,width:600,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:38,color:YEL}}>大学・短大への進学率 →</div>
      <div style={{position:'absolute',left:60,top:y0+h/2-30,fontFamily:SANS,fontWeight:900,fontSize:38,color:YEL,writingMode:'vertical-rl',height:420}}>初体験の平均年齢 →</div>
      {names.map((nm,j)=>{const o=pts.find((p:any)=>p.n===nm);return <Tag key={nm} x={X(o.u)+(nm==='京都'?-10:0)} y={Y(o.a)-(nm==='東京'?26:26)} t={nm} c={nm==='沖縄'?'#d6961e':RED} f={f} at={20+j*24} fs={44}/>;})}
      {i===67&&<div style={{position:'absolute',left:1250,top:170,transform:`scale(${pop(f,s1>0?s1:70)})`}}><span style={{...chip(RED),fontSize:46}}>進学率が高いほど遅い</span></div>}
      {i===69&&<div style={{position:'absolute',left:1260,top:520,width:560,...card,padding:'20px 26px',transform:`scale(${pop(f,10)})`}}>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:38,color:'#1f1b24'}}>進学率 上位10県　<b style={{color:RED}}>20.46歳</b></div>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:38,color:'#1f1b24',marginTop:10}}>進学率 下位10県　<b style={{color:'#2f6fd0'}}>20.11歳</b></div>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:'#fff',background:RED,borderRadius:10,textAlign:'center',marginTop:14,transform:`scale(${pop(f,s1>0?s1:60)})`}}>差 約0.35歳</div></div>}
      <Src t="相模ゴム工業 2018／文部科学省「学校基本調査」2018"/></>;}
  case 70:return <><Clip src="V6.mp4" f={f} n={n}/><Shade side="top" o={0.5}/>
    <Label t="学生の期間が長い" x={60} y={60} f={f} at={6} c="rgba(60,90,160,.92)" fs={58}/><Label t="→ 乗る時期が後ろへ？" x={60} y={170} f={f} at={s1>0?s1:70} c="rgba(200,50,45,.92)" fs={58}/></>;
  case 71:return <>
    <div style={{position:'absolute',left:460,top:160,width:1000,height:330,...card,textAlign:'center',transform:`scale(${pop(f,2)})`}}>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:130,color:'#1f1b24',marginTop:60}}>似ている <span style={{color:RED}}>≠</span> 原因</div></div>
    <div style={{position:'absolute',left:0,right:0,top:580,display:'flex',justifyContent:'center',gap:40,opacity:cl(f,s2>0?s2:n-90,(s2>0?s2:n-90)+12)}}>
      {['ゲーム','推し活','カフェ','映画'].map((t,k)=><span key={k} style={{...chip(['#5c7fb0','#c2584f','#8a6aa8','#4f9a7c'][k]),fontSize:52,transform:`scale(${pop(f,(s2>0?s2:n-90)+k*6)})`}}>{t}</span>)}</div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:730,textAlign:'center',fontSize:48,opacity:cl(f,s2>0?s2:n-90,(s2>0?s2:n-90)+12)}}>都会には、恋愛以外の楽しみも多い</div></>;
  case 72:return <NetaCard no={3} text="早い県と遅い県は、学校にいる年数と重なる" f={f} n={n}/>;
  // ===== 第4章 =====
  case 73:return <ChapCard no={4} title="男と女で、逆に働く切符" f={f}/>;
  case 74:return <><Doc t="東京大学の研究チーム" s="25〜39歳で「経験のない人」の特徴を調べた" c="#4f9a7c" f={f} x={460} y={260} w={1000}/><Src t="Ghaznavi C. et al. (2019) BMC Public Health"/></>;
  case 75: case 76:return <><VBars title="男性：経験のない人になりやすさ（正社員＝1）" unit="倍" items={[{l:'正社員',v:1,c:'#9aa0aa',t:'1',at:0},{l:'非正規・パート',v:3.8,c:BLUE,t:'3.8倍',at:i===75?(s1>0?s1:40):0},...(i===76?[{l:'仕事なし',v:7.9,c:RED,t:'7.9倍',at:10}]:[])]} max={8.5} f={f} x={360} y={260} w={1200} h={520} bw={220}/>
    <Src t="Ghaznavi C. et al. (2019) BMC Public Health（調整オッズ比）"/></>;
  case 77: case 78:{const fem=i===78;const steps=5;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:52,color:fem?'#ffc6dc':'#c6dcff'}}>{fem?'女性':'男性'}：年収が上がると…</div>
    {Array.from({length:steps},(_,k)=>{const x=260+k*290,y=820-k*90;const grey=fem?1+k:steps-k;return <React.Fragment key={k}>
      <div style={{position:'absolute',left:x,top:y,width:280,height:1080-y-132,background:fem?'#5a3a4c':'#2e3e5c',borderTop:`8px solid ${fem?PINK:BLUE}`,transform:`scaleY(${cl(f,k*5,k*5+14)})`,transformOrigin:'50% 100%'}}/>
      {Array.from({length:5},(_,j)=><Pic key={j} x={x+30+j*52} y={y} h={110} c={j<grey?'#9ea3ad':fem?PINK:BLUE} female={fem} s={pop(f,14+k*6+j)}/>)}</React.Fragment>;})}
    <div style={{position:'absolute',left:270,top:600,fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>年収 低</div><div style={{position:'absolute',left:1420,top:900,fontFamily:SANS,fontWeight:900,fontSize:36,color:CREAM}}>年収 高 →</div>
    <div style={{position:'absolute',right:60,top:190,transform:`scale(${pop(f,fem?(s1>0?s1:70):50)})`,transformOrigin:'100% 0'}}><span style={{...chip(fem?PINK:BLUE),fontSize:44}}>{fem?'低収入で、経験なしが一番少ない':'経験なし（灰色）が減る'}</span></div>
    <div style={{position:'absolute',left:60,top:200,fontFamily:SANS,fontWeight:700,fontSize:28,color:'rgba(255,255,255,.75)'}}>※ 灰色＝経験なし（イメージ）</div>
    <Src t="Ghaznavi C. et al. (2019) BMC Public Health"/></>;}
  case 79:{const t2=s1>0?s1:90;return <>
    <div style={{position:'absolute',left:620,top:250,width:680,height:300,background:'#f3e3b5',border:'6px dashed #8a6a2a',borderRadius:20,transform:`scale(${pop(f,t2)}) rotate(-4deg)`,textAlign:'center'}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:40,color:'#8a6a2a',marginTop:20}}>初体験行き　乗車券</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:130,color:'#1f1b24'}}>年収</div></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:90,textAlign:'center',fontSize:96,opacity:cl(f,4,14)*(1-cl(f,t2-10,t2))}}>ある1つの条件は…</div>
    <Pic x={330} y={880} h={330} c={BLUE}/><Pic x={1600} y={880} h={330} c={PINK} female/>
    <div style={{position:'absolute',left:200,top:600,opacity:cl(f,t2+30,t2+44)}}><span style={{...chip(BLUE),fontSize:48}}>男：切符になる</span></div>
    <div style={{position:'absolute',left:1400,top:600,opacity:cl(f,s2>0?s2:t2+90,(s2>0?s2:t2+90)+14)}}><span style={{...chip(PINK),fontSize:48}}>女：向きが逆</span></div></>;}
  case 80:{const Eye=({x,c}:{x:number;c:string})=><svg style={{position:'absolute',left:x,top:300}} width={340} height={220}><path d="M10,110 Q170,-30 330,110 Q170,250 10,110 Z" fill="#fff" stroke="#15131a" strokeWidth={10}/><circle cx={170+Math.sin(f/14)*30} cy={110} r={56} fill={c}/><circle cx={170+Math.sin(f/14)*30} cy={110} r={22} fill="#15131a"/></svg>;return <>
    <Eye x={560} c={PINK}/><Eye x={1020} c={BLUE}/>
    <div style={{position:'absolute',left:0,right:0,top:620,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:60)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:64}}>見方のひとつ：選ぶ側の目線</span></div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:150,textAlign:'center',fontSize:54}}>論文は、理由を決めつけていない</div></>;}
  case 81:return <><Year y="2025" f={f}/><VBars title="結婚相手の経済力を「重視する」" items={[{l:'独身女性',v:39.0,c:PINK,at:10,t:'39.0%'},{l:'独身男性',v:6.9,c:BLUE,at:s1>0?s1:70}]} max={45} f={f} x={560} y={260} w={800} h={520} bw={230}/>
    <Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」図表3-3"/></>;
  case 82:return <><Donut v={90.3} c={PINK} f={f} at={6} x={960} y={470} head="女性：経済力を「重視」＋「考慮」" big2="9割"/><Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」"/></>;
  case 83:return <><Clip src="V7.mp4" f={f} n={n} z0={1.9} z1={2.0} ox="58% 28%"/><Shade side="top" o={0.4}/><Label t="データは、財布の中身まで見ていた" x={60} y={60} f={f} at={6} c="rgba(20,20,26,.85)" fs={56}/></>;
  case 84:return <><Pic x={500} y={860} h={420} c={BLUE}/>
    <div style={{position:'absolute',left:660,top:260,width:1100,height:260,background:'#fff',borderRadius:60,display:'flex',alignItems:'center',justifyContent:'center',transform:`scale(${pop(f,s1>0?s1:30)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:62,color:'#333',textAlign:'center',lineHeight:1.35}}>お金がない人は<br/>あきらめてるだけじゃない？</div>
      <div style={{position:'absolute',left:-50,top:150,width:0,height:0,borderTop:'40px solid transparent',borderBottom:'40px solid transparent',borderRight:'80px solid #fff'}}/></div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:120,textAlign:'center',fontSize:56,opacity:cl(f,0,10)}}>素朴な反論</div></>;
  case 85:return <><Donut v={82.8} c={BLUE} f={f} at={10} x={620} y={480} head="経験のない男性" foot="いずれ結婚したい"/><Donut v={85.8} c={PINK} f={f} at={24} x={1300} y={480} head="経験のない女性" foot="いずれ結婚したい"/>
    <Src t="Ghaznavi C. et al. (2019) BMC Public Health"/></>;
  case 86:{const ppl:Per[]=[{x:-0.6,z:0.6,m:true,armR:1.2,armL:1.0,face:'sad',lean:0.25}];const cam0=[1.8,3.0,6.4],cam1=[1.0,2.6,5.6];const look=[-0.6,1.0,0.4];
    return <><Plat3D f={f} n={n} ppl={ppl} cam0={cam0} cam1={cam1} look={look}/>
      <Label t="切符が、手元にない" x={1180} y={70} f={f} at={s1>0?s1:40} c="rgba(30,30,40,.88)" fs={58}/></>;}
  case 87:return <NetaCard no={4} text="男にとって、収入は、ホームの出口になる" f={f} n={n}/>;
  // ===== 第5章 =====
  case 88:return <ChapCard no={5} title="乗らないと決めた人たち" f={f}/>;
  case 89: case 90:{const fem=i===90;const v=fem?27.8:19.6;const filled=v/20;return <>
    <Photo src="P2.jpg" f={f} n={n} dim={0.5}/><Shade o={0.45}/><Year y="2025" f={f}/>
    <div style={{...lab,position:'absolute',left:0,right:0,top:130,textAlign:'center',fontSize:54}}>恋人・婚約者がいる独身{fem?'女性':'男性'}</div>
    {Array.from({length:5},(_,k)=>{const fr=Math.max(0,Math.min(1,filled*cl(f,10,50)-k));return <div key={k} style={{position:'absolute',left:560+k*170,top:330,width:140,height:330}}>
      <div style={{position:'absolute',left:0,top:0}}><Pic x={70} y={330} h={330} c="rgba(255,255,255,.35)" female={fem}/></div>
      <div style={{position:'absolute',left:0,top:0,width:140*fr,height:330,overflow:'hidden'}}><Pic x={70} y={330} h={330} c={fem?PINK:BLUE} female={fem}/></div></div>;})}
    <div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',transform:`scale(${pop(f,40)})`}}><span style={{...chip(fem?PINK:BLUE),fontSize:80}}>{v}%</span>{!fem&&<span style={{...chip(RED),fontSize:54,marginLeft:24}}>5人に1人もいない</span>}</div>
    <Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」図表2-1"/></>;}
  case 91:{const Row=({y,who,c,v}:{y:number;who:string;c:string;v:number[]})=>{const g=cl(f,s1>0?s1:100,(s1>0?s1:100)+30);return <div style={{position:'absolute',left:300,top:y,width:1400,height:130}}>
      <div style={{...lab,position:'absolute',left:-140,top:30,fontSize:56,color:c}}>{who}</div>
      <div style={{position:'absolute',left:0,top:0,width:1400,height:130,background:'rgba(255,255,255,.14)',borderRadius:12,overflow:'hidden',display:'flex'}}>
        <div style={{width:1400*v[0]/100,background:c,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:32,color:'#fff',whiteSpace:'nowrap'}}>恋人あり {v[0]}%</div>
        <div style={{flex:1}}/>
        <div style={{width:1400*v[1]/100*g,background:'#6a6e78',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:40,color:'#fff',whiteSpace:'nowrap',overflow:'hidden'}}>恋人なし・望まない {v[1]}%</div></div></div>;};
    return <><Year y="2025" f={f}/><div style={{...lab,position:'absolute',left:0,right:0,top:140,textAlign:'center',fontSize:52}}>独身の人の交際状況</div>
      <Row y={330} who="男" c={BLUE} v={[19.6,35.7]}/><Row y={560} who="女" c={PINK} v={[27.8,35.3]}/>
      <Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」図表2-1・2-2"/></>;}
  case 92:return <><Photo src="P5.jpg" f={f} n={n} dim={0.3} ox="60% 40%"/><Shade side="left" o={0.85}/>
    <div style={{position:'absolute',left:90,top:250,transform:`scale(${pop(f,4)})`,transformOrigin:'0 0'}}><div style={{...lab,fontSize:56}}>30代前半の独身男性</div><div style={{...lab,fontSize:46,color:'#ddd',marginTop:10}}>恋人なし・交際を望まない</div><div style={{...big,fontSize:220,color:YEL}}>40.2%</div></div>
    <Src t="国立社会保障・人口問題研究所「第17回出生動向基本調査」図表2-2"/></>;
  case 93:return <><VBars title="「一生結婚するつもりはない」" items={[{l:'男 2021',v:17.3,c:'#7fa6d6',at:0},{l:'男 2025',v:24.0,c:BLUE,at:12},{l:'女 2021',v:14.6,c:'#e7a3bf',at:s1>0?s1:120},{l:'女 2025',v:21.5,c:PINK,at:(s1>0?s1:120)+12}]} max={28} f={f} x={300} y={250} w={1320} h={520} bw={200}/>
    <div style={{position:'absolute',right:60,top:150,transform:`scale(${pop(f,s2>0?s2:n-90)})`,transformOrigin:'100% 0'}}><span style={{...chip(RED),fontSize:54}}>どちらも＋7pt近く</span></div>
    <Src t="国立社会保障・人口問題研究所「第16回・第17回出生動向基本調査」"/></>;
  case 94:{const L:Per[]=[0,1,2,3].map(k=>({x:-4.8+k*0.8,z:k%2?0.35:0.8,m:k%2===0,face:'sad',armR:0.9}));const Rr:Per[]=[0,1,2].map(k=>({x:2.6+k*0.9,z:0.1,m:k!==1,sit:true,rot:0}));
    const cam0=[0,4.4,10.6],cam1=[0,4.0,9.8];return <><Plat3D f={f} n={n} ppl={[...L,...Rr]} cam0={cam0} cam1={cam1} extra={<K.Bench p={[3.5,0,-0.1]} s={1.0}/>}/>
      <Label t="乗りたいのに、切符がない" x={120} y={90} f={f} at={s1>0?s1:40} c="rgba(60,100,170,.92)" fs={50}/>
      <Label t="乗らないと決めた" x={1260} y={90} f={f} at={s2>0?s2:110} c="rgba(90,90,100,.92)" fs={50}/></>;}
  case 95:return <><Clip src="V8.mp4" f={f} n={n}/><Shade side="top" o={0.4}/>
    <Label t="昔：乗り遅れた" x={60} y={60} f={f} at={6} c="rgba(90,90,100,.92)" fs={56}/><Label t="今：1つの選び方" x={60} y={170} f={f} at={s1>0?s1:70} c="rgba(60,150,105,.92)" fs={56}/></>;
  case 96:return <><div style={{...big,position:'absolute',left:0,right:0,top:300,textAlign:'center',fontSize:170,color:'#ffe2b0',transform:`scale(${pop(f,4)})`}}>もしもの話</div>
    <div style={{...lab,position:'absolute',left:0,right:0,top:560,textAlign:'center',fontSize:60,opacity:cl(f,24,36)}}>※ 起きていません</div></>;
  case 97: case 98: case 99:{const ser:Ser[]=[{c:BLUE,pts:[[2021,44.2],[2025,49.9]],at:i===97?20:-99,dur:i===97?40:1}];if(i>=98)ser.push({c:'#ffe2b0',pts:[[2025,49.9],[2030,57]],at:i===98?20:-99,dur:i===98?60:1,dash:true,w:10});
    return <><div style={{position:'absolute',left:30,top:30}}><span style={{...chip('#8a6a2a'),fontSize:40}}>もしも</span></div>
      <LineC xr={[2020,2031]} yr={[40,60]} yt={[45,50,55]} xt={[2021,2025,2030]} f={f} ser={ser} x={300} y={220} w={1100} h={560}>
        {(X:any,Y:any)=><>{i>=98&&<div style={{position:'absolute',left:X(2030)-90,top:Y(57)-170,transform:`scale(${pop(f,i===98?80:0)})`}}><span style={{...chip(RED),fontSize:56}}>約57%</span></div>}</>}</LineC>
      <div style={{...lab,position:'absolute',left:300,top:110,fontSize:46}}>独身男性（18〜34歳）の「経験なし」</div>
      {i===99&&<div style={{position:'absolute',left:1470,top:260,width:380,height:420,...card,textAlign:'center',transform:`scale(${pop(f,6)})`}}>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:38,color:'#555',marginTop:30}}>初体験の平均</div>
        <svg width={320} height={120} style={{marginTop:30}}><line x1={10} y1={60} x2={310} y2={60} stroke={RED} strokeWidth={14} strokeLinecap="round"/></svg>
        <div style={{fontFamily:SERIF,fontWeight:900,fontSize:72,color:'#1f1b24'}}>20歳前後</div><div style={{fontFamily:SANS,fontWeight:900,fontSize:36,color:'#555'}}>のまま</div></div>}</>;}
  case 100:return <><div style={{position:'absolute',left:30,top:30}}><span style={{...chip('#8a6a2a'),fontSize:40}}>もしも</span></div>
    <div style={{position:'absolute',left:360,top:150,width:1200,height:640,background:'#f2ead8',boxShadow:'0 18px 0 rgba(0,0,0,.3)',transform:`scale(${pop(f,4)}) rotate(-2deg)`,padding:'30px 50px'}}>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:44,color:'#333',borderBottom:'6px double #333',paddingBottom:10}}>ネタバレ新聞　2030年（架空）</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:110,color:'#111',lineHeight:1.25,marginTop:40,opacity:cl(f,s1>0?s1:70,(s1>0?s1:70)+8)}}>初体験の平均年齢<br/>今年も変わらず</div>
      {[0,1,2,3].map(k=><div key={k} style={{height:14,background:'#c9bfa9',marginTop:22,width:`${90-k*12}%`}}/>)}</div></>;
  case 101:return <div style={{...big,position:'absolute',left:0,right:0,top:380,textAlign:'center',fontSize:140,opacity:cl(f,0,10)}}>現実に戻ります</div>;
  case 102:return <NetaCard no={5} text="平均が動かない裏で、独身の若者の半分が、ホームに残っている" f={f} n={n}/>;
  // ===== エピローグ =====
  case 103:return <><div style={{...lab,position:'absolute',left:0,right:0,top:150,textAlign:'center',fontSize:64}}>初体験の平均年齢</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:250,textAlign:'center',fontSize:330,lineHeight:1,transform:`scale(${pop(f,s1>0?s1:30)})`}}>20.3<span style={{fontSize:150}}>歳</span></div><Hud n={5} f={30}/></>;
  case 104:{const ppl:Per[]=[0,3,5,7,9,12,14,15].map(k=>({x:-5.6+k*0.75,z:k%2?0.25:0.75,m:k%3!==1}));return <><Plat3D f={f} n={n} ppl={ppl} mood="dusk" train={[6.5,44,0,110]} cam0={[0.5,3.8,9.4]} cam1={[-1.5,4.8,11.4]}/>
    <Label t="乗った人だけの数字" x={60} y={60} f={f} at={s1>0?s1:50} c="rgba(30,30,40,.85)" fs={56}/></>;}
  case 105:return <>{[['初体験の平均年齢','経験した人だけ'],['平均初婚年齢','結婚した人だけ']].map(([a,b],k)=><div key={k} style={{position:'absolute',left:260+k*740,top:260,width:660,height:400,...card,textAlign:'center',transform:`scale(${pop(f,k?(s1>0?s1:60):4)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:54,color:'#fff',background:k?'#8a6aa8':'#2a3550',borderRadius:'18px 18px 0 0',padding:'14px 0'}}>{a}</div>
      <div style={{fontFamily:SERIF,fontWeight:900,fontSize:72,color:'#1f1b24',marginTop:80}}>{b}</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:RED,marginTop:20}}>で計算</div></div>)}</>;
  case 106:{const mx=420+Math.sin(f/22)*520+520,my=420+Math.cos(f/30)*90;return <><Grid n={50} f={30} x={420} y={170} gap={62} h={54}/>
    <svg style={{position:'absolute',left:mx-160,top:my-160}} width={420} height={420}><circle cx={160} cy={160} r={130} fill="rgba(255,255,255,.12)" stroke={YEL} strokeWidth={22}/><line x1={255} y1={255} x2={400} y2={400} stroke={YEL} strokeWidth={36} strokeLinecap="round"/></svg>
    <div style={{position:'absolute',left:0,right:0,top:820,textAlign:'center',transform:`scale(${pop(f,s1>0?s1:70)})`}}><span style={{...chip(RED),fontSize:54}}>数えられていない人を探す</span></div></>;}
  case 107:{const which=Math.floor(f/22)%2;return <>
    <div style={{position:'absolute',left:140,top:200,display:'flex',gap:60}}>{['早いほう','遅いほう'].map((s,k)=><div key={k} style={{width:420,height:170,borderRadius:28,background:k?'#4f8fdc':'#f08a3c',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:76,color:'#fff',boxShadow:which===k?'0 0 0 10px #fff, 0 16px 0 rgba(0,0,0,.3)':'0 16px 0 rgba(0,0,0,.3)',transform:`scale(${pop(f,4+k*6)})`}}>{s}</div>)}</div>
    <div style={{position:'absolute',left:140,top:480,width:1000,height:300,background:'#fff',borderRadius:20,padding:'26px 34px',transform:`scale(${pop(f,s2>0?s2:n-100)})`,transformOrigin:'0 0'}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:40,color:'#555'}}>コメント</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#1f1b24',marginTop:30,borderBottom:'4px solid #ccc',paddingBottom:12}}>〇〇県です。予想は「{which?'遅い':'早い'}ほう」！</div></div>
    <JMapLite f={f}/></>;}
  case 108:{const ppl:Per[]=[{x:-2.0,z:0.6,m:true,face:'normal'},{x:-1.2,z:0.3,m:false}];return <><Plat3D f={f} n={n} ppl={ppl} mood="night" cam0={[1.5,3.4,9.0]} cam1={[0.0,3.0,8.0]} extra={<K.StreetLamp p={[-1.6,0,-0.6]} on s={1.1}/>}/><Hud n={5} f={30}/></>;}
  }return null;};
const JMapLite:React.FC<{f:number}>=({f})=><svg style={{position:'absolute',left:1250,top:90,opacity:.9}} width={620} height={720} viewBox="150 40 760 820">{Object.keys(PREF).map(k=><path key={k} d={PREF[k]} fill={heat(k)} stroke="#2a2630" strokeWidth={1.6}/>)}</svg>;

export const S2:React.FC<{i:number;f:number}>=({i,f})=>{const n=hudN(i);const full=[13,31,51,72,87,102,103,108].includes(i)||IS3D(i);
  return <><Body i={i} f={f}/>{!full&&<Hud n={n} f={30}/>}</>;};
export const _unused=()=>[FPS,GRAY,K2,Sepia];
