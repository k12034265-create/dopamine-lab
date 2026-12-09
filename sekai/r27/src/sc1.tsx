// 27話 伝票①〜③（場面12〜48）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {P,cl,io,pop,subAt,SANS,BLUE,PINK,RED,YEL,CREAM,NAVY,GREEN,GREY,big,lab,card,chip,shade,Src,Clip,Photo,Shade,Pic,GroupBars,HBars} from './kit26';
import {Slip,Hud27,SRC_MY} from './sc0';
import {Gen3D} from './three27';

export const SRC_CAO='内閣府男女共同参画局「性別による無意識の思い込み（アンコンシャス・バイアス）に関する調査研究」令和4年度（20〜60代 10,906人）';
export const LBLUE='#bfe0ff', LPINK='#ffc2d8', DBLUE=shade(BLUE,-0.35), DPINK=shade(PINK,-0.3);

// 章扉（伝票の紙つき）
export const Door27:React.FC<{no:string;title:string;f:number}>=({no,title,f})=><>
  <div style={{position:'absolute',left:0,right:0,top:120,textAlign:'center',transform:`scale(${pop(f,2)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>{no}</span></div>
  <div style={{...big,position:'absolute',left:0,right:0,top:250,textAlign:'center',fontSize:title.length>12?104:124,lineHeight:1.2,opacity:cl(f,6,18),transform:`translateY(${(1-cl(f,6,20))*40}px)`}}>{title}</div>
  <div style={{position:'absolute',left:0,top:0,opacity:cl(f,10,24),transform:`translateY(${(1-cl(f,10,24))*40}px)`}}><Slip x={810} y={460} s={0.95} rot={Math.sin(f/14)*3}/></div></>;

// 調査カード
export const Survey:React.FC<{f:number;who:string;rows:[string,string][];at?:number;x?:number;y?:number;w?:number;c?:string}>=({f,who,rows,at=2,x=360,y=170,w=1200,c=NAVY})=><div style={{position:'absolute',left:x,top:y,width:w,...card,transform:`scale(${pop(f,at)})`}}>
  <div style={{background:c,borderRadius:'18px 18px 0 0',padding:'20px 44px',fontFamily:SANS,fontWeight:900,fontSize:50,color:'#fff'}}>{who}</div>
  <div style={{padding:'20px 44px 34px'}}>{rows.map((r,k)=><div key={k} style={{display:'flex',gap:30,alignItems:'baseline',padding:'14px 0',borderBottom:k<rows.length-1?'3px solid #e3ddcf':'none',opacity:cl(f,at+8+k*8,at+16+k*8)}}>
    <div style={{width:190,fontFamily:SANS,fontWeight:700,fontSize:38,color:'#777'}}>{r[0]}</div><div style={{fontFamily:SANS,fontWeight:900,fontSize:52,color:'#1f1b24'}}>{r[1]}</div></div>)}</div></div>;

// 質問カード
export const QCard:React.FC<{f:number;q:React.ReactNode;sub?:string;at?:number;y?:number}>=({f,q,sub,at=2,y=220})=><div style={{position:'absolute',left:240,top:y,width:1440,...card,background:'#fbf8f1',transform:`scale(${pop(f,at)})`}}>
  <div style={{height:24,background:NAVY,borderRadius:'18px 18px 0 0'}}/>
  <div style={{padding:'30px 60px 0',display:'flex',alignItems:'center',gap:20}}><span style={{...chip(RED),fontSize:40}}>質問</span></div>
  <div style={{padding:'20px 60px 40px',fontFamily:SANS,fontWeight:900,fontSize:68,lineHeight:1.4,color:'#1f1b24'}}>{q}</div>
  {sub&&<div style={{padding:'0 60px 40px',fontFamily:SANS,fontWeight:700,fontSize:38,color:'#666',opacity:cl(f,at+20,at+30)}}>{sub}</div>}</div>;

// 横の積み上げ棒（支払いの希望）
type Seg={v:number;c:string;t?:string};
export const SBar:React.FC<{f:number;segs:Seg[];x:number;y:number;w?:number;h?:number;at?:number;label?:string;lc?:string;fs?:number}>=({f,segs,x,y,w=1300,h=110,at=0,label,lc=CREAM,fs=44})=>{let acc=0;const g=cl(f,at,at+24);return <div style={{position:'absolute',left:x,top:y,width:w,height:h}}>
  {label&&<div style={{position:'absolute',right:w+24,top:0,height:h,display:'flex',alignItems:'center',fontFamily:SANS,fontWeight:900,fontSize:42,color:lc,whiteSpace:'nowrap'}}>{label}</div>}
  <div style={{position:'absolute',inset:0,borderRadius:14,background:'rgba(255,255,255,.12)'}}/>
  {segs.map((s,k)=>{const l=acc;acc+=s.v;return <div key={k} style={{position:'absolute',left:w*l/100*g,top:0,width:Math.max(0,w*s.v/100*g-3),height:h,background:s.c,borderRadius:k===0?'14px 0 0 14px':k===segs.length-1?'0 14px 14px 0':0,display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
    {s.t&&s.v>=10&&<span style={{fontFamily:SANS,fontWeight:900,fontSize:fs,color:'#fff',whiteSpace:'nowrap',textShadow:'0 2px 0 rgba(0,0,0,.35)',opacity:cl(f,at+18,at+28)}}>{s.t}</span>}</div>;})}</div>;};

const Cap:React.FC<{t:React.ReactNode;f:number;at?:number;y?:number;fs?:number;c?:string;fg?:string}>=({t,f,at=6,y=60,fs=56,c='rgba(20,20,28,.85)',fg='#fff'})=><div style={{position:'absolute',left:0,right:0,top:y,textAlign:'center',opacity:cl(f,at,at+12),transform:`scale(${0.94+0.06*cl(f,at,at+12)})`}}><span style={{...chip(c,fg),fontSize:fs}}>{t}</span></div>;
const Big:React.FC<{f:number;at:number;t:React.ReactNode;x?:number;y?:number;fs?:number;c?:string;w?:number}>=({f,at,t,x=0,y=380,fs=150,c='#fff',w=1920})=><div style={{...big,position:'absolute',left:x,width:w,top:y,textAlign:'center',fontSize:fs,color:c,lineHeight:1.15,opacity:cl(f,at,at+10),transform:`scale(${0.9+0.1*cl(f,at,at+12)})`}}>{t}</div>;
const Count:React.FC<{f:number;at:number;v:number;d?:number}>=({f,at,v,d=1})=><>{cl(f,at,at+24,0,v).toFixed(d)}</>;

// 男性の支払い（3場面共通）
const MAN=[[43.6,24.5],[31.5,34.5],[25.4,33.4]];
const ROWS=['初めてのデート','2回目以降','交際が始まってから'];
const WOMAN=67.8;

// 年代別（内閣府R4）
const AGES=['20代','30代','40代','50代','60代'];
const MEN=[28.9,30.2,32.6,38.3,40.0], WOM=[22.9,20.5,24.7,20.7,18.8];

export const S1:Record<number,(p:P)=>JSX.Element>={
12:({f,n})=><>
    <Clip src="street.mp4" f={f} n={n} rate={0.8} z0={1.02} z1={1.08}/><Shade o={0.55}/>
    <Survey f={f} who="明治安田総合研究所（2026年2月発表）" rows={[['いつ','2025年12月'],['だれに','18〜54歳の男女'],['何人','8,872人（ネット調査）']]} y={190}/></>,
13:({f,n,s1})=><>
    <Photo src="ph_receipt.jpg" f={f} n={n} dim={0.35}/><Shade o={0.45}/>
    <QCard f={f} q={<>それぞれのデートで、どの程度<br/><span style={{color:'#c23a2e'}}>自分で</span>支払うことを希望しますか？</>} sub="支払いには、食事代や施設の利用代などすべてを含む" y={200}/>
    <Src t={SRC_MY}/></>,
14:({f,n,s1,s2})=>{const a1=s1>0?s1:40,a2=s2>0?s2:n/2;return <>
    <Cap t="初めてのデート　男性の答え" f={f} at={0} y={70}/>
    <div style={{position:'absolute',left:200,top:250}}><Pic x={60} y={260} h={260} c={BLUE}/></div>
    <SBar f={f} x={420} y={330} w={1300} h={150} at={a1-6} segs={[{v:43.6,c:DBLUE,t:'すべて支払う'},{v:24.5,c:BLUE,t:'多めに'},{v:31.9,c:'#5b6170',t:'半々・その他'}]} fs={48}/>
    <div style={{...big,position:'absolute',left:420,top:520,fontSize:120,color:LBLUE,opacity:cl(f,a1,a1+8)}}><Count f={f} at={a1} v={43.6}/>%</div>
    <div style={{...big,position:'absolute',left:1000,top:520,fontSize:120,color:'#fff',opacity:cl(f,a2,a2+8)}}>＋<Count f={f} at={a2} v={24.5}/>%</div>
    <div style={{position:'absolute',left:420,top:690,opacity:cl(f,a1+8,a1+16)}}><span style={{...chip(DBLUE),fontSize:40}}>すべて支払う</span></div>
    <div style={{position:'absolute',left:1080,top:690,opacity:cl(f,a2+8,a2+16)}}><span style={{...chip(BLUE),fontSize:40}}>多めに支払う</span></div>
    <Src t={SRC_MY}/></>;},
15:({f})=><>
    <Cap t="初めてのデート　女性の答え" f={f} at={0} y={70}/>
    <div style={{position:'absolute',left:200,top:250}}><Pic x={60} y={260} h={260} c={PINK} female/></div>
    <SBar f={f} x={420} y={330} w={1300} h={150} at={2} segs={[{v:5,c:'#5b6170'},{v:67.8,c:PINK,t:'半々'},{v:27.2,c:DPINK,t:'その他'}]} fs={48}/>
    <div style={{...big,position:'absolute',left:0,right:0,textAlign:'center',top:540,fontSize:170,color:LPINK,opacity:cl(f,8,16)}}><Count f={f} at={8} v={67.8}/>%</div>
    <Src t={SRC_MY+'（女性の「半々」以外の内訳はグラフから読んだおおよそ）'}/></>,
16:({f,n,s1})=><>
    <Clip src="wallet.mp4" f={f} n={n} rate={0.75} z0={1.02} z1={1.1}/><Shade o={0.45} side="left"/>
    <div style={{position:'absolute',left:90,top:200,opacity:cl(f,6,16)}}><div style={{...lab,fontSize:62}}>男性</div><div style={{...big,fontSize:110}}>財布を<span style={{color:LBLUE}}>全開</span></div></div>
    <div style={{position:'absolute',left:90,top:520,opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><div style={{...lab,fontSize:62}}>女性</div><div style={{...big,fontSize:110}}>財布を<span style={{color:LPINK}}>半分</span></div></div></>,
17:({f})=><>
    <Cap t="女性の「半々がいい」" f={f} at={0} y={60}/>
    {ROWS.map((r,k)=><SBar key={k} f={f} x={620} y={220+k*210} w={1080} h={120} at={4+k*10} label={r} segs={[{v:[67.8,67.9,66.5][k],c:PINK,t:['67.8%','67.9%','66.5%'][k]},{v:100-[67.8,67.9,66.5][k],c:'#5b6170'}]} fs={52}/>)}
    <div style={{position:'absolute',left:1330,top:170,height:640,width:6,background:YEL,opacity:cl(f,40,50)}}/>
    <div style={{position:'absolute',left:1360,top:840,opacity:cl(f,44,54)}}><span style={{...chip(YEL,'#15131a'),fontSize:40}}>ほぼ動かない</span></div>
    <Src t={SRC_MY}/></>,
18:({f,s1})=>{const a=s1>0?s1:40;return <>
    <Cap t="男性の「すべて支払う」" f={f} at={0} y={60}/>
    {ROWS.map((r,k)=><SBar key={k} f={f} x={620} y={220+k*210} w={1080} h={120} at={4+k*12} label={r} segs={[{v:MAN[k][0],c:DBLUE,t:MAN[k][0]+'%'},{v:MAN[k][1],c:BLUE,t:'多め'},{v:100-MAN[k][0]-MAN[k][1],c:'#5b6170'}]} fs={48}/>)}
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><path d={`M ${620+1080*0.436} 210 L ${620+1080*0.254} ${640}`} stroke={YEL} strokeWidth={10} strokeDasharray="22 14" fill="none" opacity={cl(f,a,a+10)}/></svg>
    <div style={{position:'absolute',left:1380,top:700,opacity:cl(f,a+6,a+16)}}><span style={{...chip(RED),fontSize:44}}>43.6% → 25.4%</span></div>
    <Src t={SRC_MY}/></>;},
19:({f,n})=><>
    <Photo src="ph_couple.jpg" f={f} n={n} dim={0.2} op="50% 35%"/><Shade o={0.5} side="left"/>
    <div style={{position:'absolute',left:90,top:180,opacity:cl(f,4,14)}}><div style={{...big,fontSize:112}}>男性は</div><div style={{...big,fontSize:112}}><span style={{color:YEL}}>最初だけ</span></div><div style={{...big,fontSize:112}}>頑張る</div></div>
    <div style={{position:'absolute',left:90,top:720,width:620,opacity:cl(f,40,52)}}>
      <div style={{height:40,borderRadius:20,overflow:'hidden',display:'flex'}}><div style={{width:`${io(f,40,n-10,80,58)}%`,background:BLUE}}/><div style={{flex:1,background:PINK}}/></div>
      <div style={{...lab,fontSize:36,marginTop:10}}>付き合うと 半分に近づく</div></div></>,
20:({f})=><>
    <Cap t="2年前と比べると" f={f} at={0} y={90} fs={64}/>
    <div style={{position:'absolute',left:300,top:300,display:'flex',alignItems:'center',gap:60}}>
      {['2023年','2025年'].map((y,k)=><React.Fragment key={k}>{k===1&&<div style={{...big,fontSize:120,opacity:cl(f,14,24)}}>→</div>}
        <div style={{width:520,height:380,...card,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',transform:`scale(${pop(f,4+k*12)})`}}>
          <div style={{fontFamily:SANS,fontWeight:900,fontSize:96,color:'#1f1b24'}}>{y}</div><div style={{fontFamily:SANS,fontWeight:700,fontSize:42,color:'#666'}}>{k?'12月の調査':'前回の調査'}</div></div></React.Fragment>)}</div></>,
21:({f,n,s1})=>{const a=s1>0?s1:n/2;const B=({x,v0,v1,c,t,at,up}:{x:number;v0:number;v1:number;c:string;t:string;at:number;up:boolean})=>{const v=io(f,at,at+26,v0,v1);const H=480;return <div style={{position:'absolute',left:x,top:180,width:520,opacity:cl(f,at-8,at)}}>
      <div style={{position:'relative',height:H}}>
        <div style={{position:'absolute',left:60,bottom:0,width:160,height:H*v0/80,background:'rgba(255,255,255,.22)',borderRadius:'12px 12px 0 0'}}/>
        <div style={{position:'absolute',left:300,bottom:0,width:160,height:H*v/80,background:c,borderRadius:'12px 12px 0 0'}}/>
        <div style={{...lab,position:'absolute',left:20,width:240,textAlign:'center',bottom:H*v0/80+8,fontSize:46}}>{v0.toFixed(1)}%</div>
        <div style={{...lab,position:'absolute',left:260,width:240,textAlign:'center',bottom:H*v/80+8,fontSize:52,color:up?LPINK:LBLUE}}>{v.toFixed(1)}%</div></div>
      <div style={{display:'flex',justifyContent:'space-around',fontFamily:SANS,fontWeight:900,fontSize:34,color:CREAM,marginTop:8}}><span>2023</span><span>2025</span></div>
      <div style={{textAlign:'center',marginTop:10}}><span style={{...chip(c),fontSize:38}}>{t}</span></div>
      <div style={{...big,position:'absolute',left:20,top:-60,fontSize:72,color:up?LPINK:LBLUE,opacity:cl(f,at+26,at+34)}}>{up?'↑8.6':'↓5.5'}</div></div>;};
    return <>
    <B x={330} v0={49.1} v1={43.6} c={BLUE} t="男性「すべて支払う」" at={6} up={false}/>
    <B x={1070} v0={59.2} v1={67.8} c={PINK} t="女性「半々」" at={a} up={true}/>
    <Src t={SRC_MY+'。2023年の値は2025年の値と増減から計算'}/></>;},
22:({f,n})=><>
    <Photo src="ph_izakaya.jpg" f={f} n={n} dim={0.25} op="50% 45%"/><Shade o={0.45}/>
    <div style={{position:'absolute',left:0,top:0}}><Slip x={810} y={io(f,0,n,380,330)} s={0.9} rot={0}/></div>
    <div style={{position:'absolute',left:250,top:500,...big,fontSize:110,color:LBLUE,transform:`translateX(${io(f,0,n,-60,80)}px)`}}>→</div>
    <div style={{position:'absolute',right:250,top:500,...big,fontSize:110,color:LPINK,transform:`translateX(${io(f,0,n,60,-80)}px)`}}>←</div>
    <Cap t="少しずつ 真ん中へ" f={f} at={8} y={110} fs={66}/></>,
23:({f,n,s1})=><>
    <div style={{position:'absolute',left:0,top:0}}><Slip x={810} y={300} s={0.9} rot={Math.sin(f/8)*4}/></div>
    <div style={{position:'absolute',left:180,top:380,...big,fontSize:110,color:LBLUE}}>68%</div>
    <div style={{position:'absolute',right:180,top:380,...big,fontSize:110,color:LPINK}}>68%</div>
    <Cap t="まだ ずれは大きい" f={f} at={4} y={100} fs={64}/>
    <div style={{position:'absolute',left:0,right:0,top:820,textAlign:'center',opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><span style={{...lab,fontSize:64}}>このずれは <span style={{color:YEL}}>どこから？</span></span></div></>,
// ---------- 伝票② ----------
24:({f})=><><Door27 no="伝票②" title="「男が払うべき」と思う人" f={f}/><Hud27 f={f}/></>,
25:({f,n})=><>
    <Clip src="shibuya.mp4" f={f} n={n} rate={0.8} z0={1.02} z1={1.08}/><Shade o={0.55}/>
    <Survey f={f} who="内閣府 男女共同参画局（2022年）" rows={[['だれに','全国の20〜60代'],['何人','10,906人'],['テーマ','性別による無意識の思い込み']]} y={190} c="#7a3a6a"/></>,
26:({f,s1,n})=><>
    <QCard f={f} q={<>「デートや食事のお金は<br/><span style={{color:'#c23a2e'}}>男性が負担すべきだ</span>」</>} y={190}/>
    <div style={{position:'absolute',left:0,right:0,top:720,display:'flex',justifyContent:'center',gap:40,opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}>
      <span style={{...chip(RED),fontSize:46}}>そう思う</span><span style={{...chip('#5b6170'),fontSize:46}}>思わない</span></div>
    <Src t={SRC_CAO+'。「そう思う」＝そう思う＋どちらかといえばそう思う'}/></>,
27:({f,s1,n})=><>
    <div style={{position:'absolute',left:1110,top:150,width:620,textAlign:'center'}}>
      <div><span style={{...chip(PINK),fontSize:52}}>女性</span></div>
      <div style={{...big,fontSize:220,color:LPINK,lineHeight:1.1}}><Count f={f} at={4} v={21.5}/>%</div>
      <div style={{...lab,fontSize:50,opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+8)}}>5人に1人</div></div>
    <div style={{position:'absolute',left:140,top:260,width:900,height:500}}>{Array.from({length:5},(_,j)=><Pic key={j} x={90+j*180} y={420} h={330} c={j===0?PINK:'#7e8590'} female s={pop(f,6+j*3)}/>)}</div>
    <Src t={SRC_CAO}/></>,
28:({f})=><>
    <div style={{position:'absolute',left:190,top:150,width:620,textAlign:'center',opacity:cl(f,0,8)}}>
      <div><span style={{...chip(BLUE),fontSize:52}}>男性</span></div>
      <div style={{...big,fontSize:220,color:'rgba(255,255,255,.35)',lineHeight:1.1}}>？</div></div>
    <div style={{position:'absolute',left:1110,top:150,width:620,textAlign:'center',opacity:0.45}}>
      <div><span style={{...chip(PINK),fontSize:52}}>女性</span></div>
      <div style={{...big,fontSize:220,color:LPINK,lineHeight:1.1}}>21.5%</div></div></>,
29:({f,s1,n})=>{const H=520,Y0=780;return <>
    {[{x:520,v:34.0,c:BLUE,col:LBLUE,t:'男性',at:2},{x:1240,v:21.5,c:PINK,col:LPINK,t:'女性',at:0}].map((b,k)=>{const g=k===1?1:cl(f,b.at,b.at+22);const h=H*b.v/40*g;return <React.Fragment key={k}>
      <div style={{position:'absolute',left:b.x,top:Y0-h,width:220,height:h,background:b.c,borderRadius:'14px 14px 0 0'}}/>
      <div style={{...big,position:'absolute',left:b.x-140,width:500,textAlign:'center',top:Y0-h-150,fontSize:120,color:b.col}}>{(b.v*g).toFixed(1)}%</div>
      <div style={{position:'absolute',left:b.x-40,width:300,textAlign:'center',top:Y0+16}}><span style={{...chip(b.c),fontSize:44}}>{b.t}</span></div></React.Fragment>;})}
    <div style={{position:'absolute',left:300,right:300,top:Y0,height:6,background:'rgba(255,255,255,.6)'}}/>
    <div style={{position:'absolute',left:850,top:220,transform:`scale(${pop(f,s1>0?s1:n/2)}) rotate(-4deg)`}}><span style={{...chip(RED),fontSize:76}}>1.6倍</span></div>
    <Src t={SRC_CAO}/></>;},
30:({f,n})=>{const t=cl(f,4,20);return <>
    <div style={{position:'absolute',left:1020,top:130,width:560,height:760,borderRadius:280,border:'22px solid #c9b48a',background:'linear-gradient(160deg,#b9d4e8 0%,#7d98b4 60%,#5d7590 100%)',overflow:'hidden',boxShadow:'0 20px 0 rgba(0,0,0,.3)'}}>
      <div style={{position:'absolute',left:0,top:0,width:560,height:760,background:'linear-gradient(120deg,rgba(255,255,255,.35) 0%,rgba(255,255,255,0) 40%)'}}/>
      <div style={{position:'absolute',left:0,top:0,opacity:t}}><Pic x={280} y={720} h={520} c={shade(BLUE,-0.15)}/></div>
      <div style={{position:'absolute',left:160,top:120,...card,padding:'10px 26px',fontFamily:SANS,fontWeight:900,fontSize:56,color:'#1f1b24',opacity:cl(f,14,24)}}>払え</div></div>
    <Pic x={560} y={900} h={600} c={BLUE}/>
    <div style={{position:'absolute',left:80,top:110,opacity:cl(f,18,30)}}><div style={{...big,fontSize:84}}>言っていたのは</div><div style={{...big,fontSize:110,color:YEL}}>鏡の中の自分</div></div></>;},
31:({f,s1,s2})=><>
    <Cap t="「男が払うべき」と思う男性（年代別）" f={f} at={0} y={40}/>
    <GroupBars f={f} x={260} y={250} w={1400} h={560} bw={170} max={45} at={s1>0?s1-4:20} per={60} groups={AGES.map((a,k)=>({l:a,items:[{v:MEN[k],c:k===0?BLUE:DBLUE,t:k===0?'28.9%':' '}]}))} hl={0} fs={58}/>
    <Src t={SRC_CAO}/></>,
32:({f,s1})=>{const ats=[0,8,16,24,(s1>0?s1:150)];return <>
    <Cap t="「男が払うべき」と思う男性（年代別）" f={f} at={0} y={40}/>
    <GroupBars f={f} x={260} y={250} w={1400} h={560} bw={170} max={45} at={-30} per={0} groups={AGES.map((a,k)=>({l:a,items:[{v:k===0?MEN[0]:MEN[k]*cl(f,ats[k],ats[k]+18),c:k===4?BLUE:DBLUE,t:cl(f,ats[k],ats[k]+18)>0.99||k===0?MEN[k].toFixed(1)+'%':' '}]}))} hl={4} fs={58}/>
    <div style={{position:'absolute',left:1500,top:150,transform:`scale(${pop(f,(s1>0?s1:150)+16)})`}}><span style={{...chip(RED),fontSize:50}}>60代 40.0%</span></div>
    <Src t={SRC_CAO}/></>;},
33:({f})=><>
    <Cap t="「男が払うべき」と思う女性（年代別）" f={f} at={0} y={40}/>
    <GroupBars f={f} x={260} y={250} w={1400} h={560} bw={170} max={45} at={4} per={6} groups={AGES.map((a,k)=>({l:a,items:[{v:WOM[k],c:PINK,t:WOM[k].toFixed(1)+'%'}]}))} fs={54}/>
    <div style={{position:'absolute',left:300,right:300,top:250+560-560*0.84*22/45,height:6,background:YEL,opacity:cl(f,40,50)}}/>
    <div style={{position:'absolute',left:1450,top:330,opacity:cl(f,44,54)}}><span style={{...chip(YEL,'#15131a'),fontSize:42}}>ほぼ平ら</span></div>
    <Src t={SRC_CAO}/></>,
34:({f,s1,n})=><>
    <Cap t="答え：一番強く思っているのは" f={f} at={0} y={40}/>
    <GroupBars f={f} x={200} y={260} w={1520} h={540} bw={110} max={45} at={-30} per={0} groups={AGES.map((a,k)=>({l:a,items:[{v:MEN[k],c:k===4?BLUE:DBLUE,t:MEN[k].toFixed(0)},{v:WOM[k],c:DPINK,t:WOM[k].toFixed(0)}]}))} hl={4} fs={44}
      legend={[{t:'男性',c:BLUE},{t:'女性',c:PINK}]}/>
    <div style={{position:'absolute',left:1320,top:120,transform:`scale(${pop(f,10)}) rotate(-3deg)`}}><span style={{...chip(RED),fontSize:60}}>60代の男性</span></div>
    <Src t={SRC_CAO+'（%）'}/></>,
35:({f,s1,s2})=><>
    <Cap t="1年前（2021年）の調査でも" f={f} at={0} y={50}/>
    {[{t:'男性',v:37.3,c:BLUE,col:LBLUE},{t:'女性',v:22.1,c:PINK,col:LPINK},{t:'60代男性',v:46.5,c:DBLUE,col:YEL}].map((b,k)=>{const at=[8,s1>0?s1:60,s2>0?s2:150][k];return <div key={k} style={{position:'absolute',left:200+k*540,top:260,width:480,height:460,...card,background:'rgba(255,255,255,.08)',border:`6px solid ${b.c}`,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',transform:`scale(${pop(f,at)})`}}>
      <span style={{...chip(b.c),fontSize:46}}>{b.t}</span><div style={{...big,fontSize:150,color:b.col,marginTop:20}}>{b.v.toFixed(1)}%</div></div>;})}
    <Src t="内閣府男女共同参画局 アンコンシャス・バイアス調査 令和3年度（20〜60代 10,330人）"/></>,
36:({f})=>{const t=Math.floor(f/12)%10;return <>
    <Cap t="あなたの棒は どれ？" f={f} at={0} y={40} fs={64}/>
    <GroupBars f={f} x={200} y={260} w={1520} h={540} bw={110} max={45} at={-30} per={0} groups={AGES.map((a,k)=>({l:a,items:[{v:MEN[k],c:t===k?YEL:DBLUE,t:MEN[k].toFixed(0)},{v:WOM[k],c:t===k+5?YEL:DPINK,t:WOM[k].toFixed(0)}]}))} fs={44} legend={[{t:'男性',c:BLUE},{t:'女性',c:PINK}]}/>
    <Src t={SRC_CAO+'（%）'}/></>;},
37:({f,n,s1})=><>
    <Pic x={760} y={860} h={560} c={BLUE}/>
    <div style={{position:'absolute',left:900,top:260,...card,padding:'18px 40px',fontFamily:SANS,fontWeight:900,fontSize:70,color:'#1f1b24',transform:`scale(${pop(f,6)})`}}>払え</div>
    <div style={{position:'absolute',left:430,top:330,...big,fontSize:110,opacity:cl(f,10,20)}}>？</div>
    <div style={{position:'absolute',left:1150,top:560,opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:46}}>答えは 伝票③</span></div></>,
// ---------- 伝票③ ----------
38:({f})=><><Door27 no="伝票③" title="言われてきた思い込み" f={f}/><Hud27 f={f}/></>,
39:({f})=><>
    <Survey f={f} who="同じ内閣府の調査で" rows={[['聞いたこと','性別で 役割を決めつけられた経験'],['数え方','直接言われた ＋ 態度で感じた']]} y={260} c="#7a3a6a"/></>,
40:({f,s1,s2})=>{const a=s2>0?s2:150;return <>
    <Cap t="男性が「決めつけられた」経験　上位" f={f} at={0} y={40}/>
    <HBars f={f} x={120} y={170} w={1680} rh={130} fs={44} max={32} rows={[
      {l:'　　デート代は男が負担',v:29.4,c:a<f?BLUE:'#5b6170',hl:f>a,at:a-10},
      {l:'男は仕事で家計を支えるべき',v:29.1,c:'#5b6170',at:10},
      {l:'男は結婚して一人前',v:28.7,c:'#5b6170',at:18},
      {l:'家事・育児は女性がするべき',v:26.9,c:'#5b6170',at:26},
      {l:'女性は感情的になりやすい',v:26.6,c:'#5b6170',at:34}]}/>
    <div style={{position:'absolute',left:20,top:190,transform:`scale(${pop(f,a)})`}}><span style={{...chip(RED),fontSize:40}}>1位</span></div>
    <Src t={SRC_CAO}/></>;},
41:({f})=><>
    <div style={{position:'absolute',left:180,top:220,width:1560}}>
      {[{t:'デート代は 男が負担',v:'29.4%',c:BLUE,r:'1位'},{t:'男は仕事で 家計を支える',v:'29.1%',c:'#5b6170',r:'2位'}].map((b,k)=><div key={k} style={{display:'flex',alignItems:'center',gap:30,marginBottom:60,transform:`scale(${pop(f,2+k*8)})`,transformOrigin:'0 50%'}}>
        <span style={{...chip(k?'#5b6170':RED),fontSize:54}}>{b.r}</span>
        <div style={{flex:1,...card,padding:'26px 40px',fontFamily:SANS,fontWeight:900,fontSize:66,color:'#1f1b24',background:k?'#d9d4ca':CREAM}}>{b.t}</div>
        <div style={{...big,fontSize:100,color:k?CREAM:LBLUE,width:330,textAlign:'right'}}>{b.v}</div></div>)}</div>
    <Src t={SRC_CAO}/></>,
42:({f})=><>
    <div style={{position:'absolute',left:200,top:200}}><Pic x={200} y={620} h={480} c={PINK} female/></div>
    <div style={{position:'absolute',left:760,top:220,width:1000,opacity:cl(f,4,14)}}>
      <div style={{...lab,fontSize:56}}>女性も 言われたり 感じたり</div>
      <div style={{...big,fontSize:240,color:LPINK,lineHeight:1.1}}><Count f={f} at={6} v={31.1}/>%</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:CREAM}}>（女性の上位10位）</div></div>
    <Src t={SRC_CAO}/></>,
43:({f,n,s1})=><>
    <Photo src="ph_father.jpg" f={f} n={n} dim={0.25} op="60% 40%"/><Shade o={0.55} side="left"/>
    <div style={{position:'absolute',left:90,top:170,opacity:cl(f,4,16)}}><div style={{...lab,fontSize:56}}>男性に 思い込みを伝えた人</div></div>
    <div style={{position:'absolute',left:90,top:380,opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10),transform:`scale(${pop(f,s1>0?s1:n/2)})`,transformOrigin:'0 50%'}}><span style={{...chip(RED),fontSize:60}}>1位</span><span style={{...big,fontSize:180,marginLeft:24}}>父親</span></div>
    <Src t={SRC_CAO}/></>,
44:({f})=><>
    <Cap t="41項目のうち、父親が1位だった項目" f={f} at={0} y={50}/>
    <div style={{position:'absolute',left:300,top:180,width:1320,display:'flex',flexWrap:'wrap',gap:14}}>
      {Array.from({length:41},(_,k)=>{const on=k<37;const g=cl(f,4+k*0.8,10+k*0.8);return <div key={k} style={{width:110,height:110,borderRadius:16,background:on?BLUE:'#5b6170',opacity:g,transform:`scale(${0.6+0.4*g})`,display:'flex',alignItems:'center',justifyContent:'center'}}>{on&&<svg width={60} height={80} viewBox="0 0 60 100"><circle cx="30" cy="15" r="12" fill="#fff"/><path d="M16 32 Q30 28 44 32 Q49 34 49 42 L49 66 L42 66 L42 98 L33 98 L33 70 L27 70 L27 98 L18 98 L18 66 L11 66 L11 42 Q11 34 16 32 Z" fill="#fff"/></svg>}</div>;})}</div>
    <div style={{position:'absolute',left:1250,top:760,transform:`scale(${pop(f,50)})`}}><span style={{...chip(RED),fontSize:60}}>37 / 41</span></div>
    <Src t={SRC_CAO}/></>,
45:({f,n})=><>
    <Clip src="fatherson.mp4" f={f} n={n} rate={0.85} z0={1.06} z1={1.14} ox="50% 55%"/><Shade o={0.3}/>
    <Cap t="父から 息子へ" f={f} at={6} y={110} fs={72}/></>,
46:({f,n,s1})=><>
    <Gen3D f={f} n={n}/>
    <div style={{position:'absolute',left:0,right:0,top:50,textAlign:'center',opacity:cl(f,4,14)}}><span style={{...lab,fontSize:62}}>そう教わってきた</span></div>
    {[{x:600,t:'60代'},{x:960,t:'30代'},{x:1310,t:'子ども'}].map((l,k)=><div key={k} style={{position:'absolute',left:l.x-100,width:200,top:820,textAlign:'center',opacity:cl(f,10+k*6,18+k*6)}}><span style={{...chip('rgba(20,20,28,.8)'),fontSize:40}}>{l.t}</span></div>)}</>,
47:({f,n,s1})=><>
    <div style={{position:'absolute',left:0,right:0,top:160,textAlign:'center',opacity:cl(f,2,12)}}><span style={{...lab,fontSize:66}}>昔の男性が払っていたのは</span></div>
    <div style={{position:'absolute',left:0,right:0,top:330,textAlign:'center',opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><span style={{...big,fontSize:130}}>思い込み<span style={{color:YEL}}>だけ？</span></span></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:560,textAlign:'center',fontSize:200,opacity:cl(f,10,20),transform:`rotate(${Math.sin(f/10)*6}deg)`}}>？</div></>,
48:({f,n,s1})=><>
    <div style={{position:'absolute',left:0,right:0,top:200,textAlign:'center',opacity:cl(f,2,12)}}><span style={{...lab,fontSize:70}}>お金の話には お金で</span></div>
    <div style={{position:'absolute',left:720,top:400,width:480,height:300,background:'#f3e7c9',borderRadius:16,border:`8px solid ${YEL}`,transform:`scale(${pop(f,14)})`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:90,color:'#5a4a2a'}}>給料</div></>,
};
