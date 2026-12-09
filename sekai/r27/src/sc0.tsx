// 27話 プロローグ（場面0〜11）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {P,cl,io,pop,subAt,SANS,BLUE,PINK,RED,YEL,CREAM,NAVY,GREY,big,lab,card,chip,shade,Src,Clip,Shade,Pic,Door,Calc} from './kit26';
import {Table3D} from './three27';

export const SRC_MY='明治安田総合研究所「恋愛・結婚に関するアンケート調査」2026年（18〜54歳 8,872人）';
const LBLUE='#bfe0ff', LPINK='#ffc2d8';

// 伝票（紙）
export const Slip:React.FC<{x:number;y:number;s?:number;rot?:number;no?:string;o?:number}>=({x,y,s=1,rot=0,no,o=1})=><div style={{position:'absolute',left:x,top:y,width:300,height:420,background:'#fbf8f1',borderRadius:8,boxShadow:'0 14px 0 rgba(0,0,0,.28)',transform:`scale(${s}) rotate(${rot}deg)`,transformOrigin:'50% 50%',opacity:o}}>
  <div style={{height:16,background:'#b3423a',borderRadius:'8px 8px 0 0'}}/>
  <div style={{textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:40,color:'#2a2a2a',marginTop:16,letterSpacing:6}}>御会計</div>
  <div style={{margin:'8px 26px',height:3,background:'#d9d2c3'}}/>
  {[0,1,2,3].map(k=><div key={k} style={{display:'flex',justifyContent:'space-between',margin:'14px 30px 0'}}><div style={{width:[120,150,100,130][k],height:12,background:'#e3ddcf',borderRadius:6}}/><div style={{width:60,height:12,background:'#e3ddcf',borderRadius:6}}/></div>)}
  <div style={{margin:'22px 26px 0',height:3,background:'#d9d2c3'}}/>
  <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',margin:'10px 30px 0',fontFamily:SANS,fontWeight:900,color:'#2a2a2a'}}><span style={{fontSize:30}}>合計</span><span style={{fontSize:46}}>¥10,000</span></div>
  <div style={{textAlign:'right',margin:'4px 30px 0',fontFamily:SANS,fontWeight:700,fontSize:24,color:'#777'}}>2名様</div>
  {no&&<div style={{position:'absolute',left:-30,top:-30,width:96,height:96,borderRadius:'50%',background:YEL,border:'7px solid #15131a',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:56,color:'#15131a'}}>{no}</div>}
</div>;

// 割合バー（男:女）
const Split:React.FC<{m:number|null;w?:number;h?:number;g?:number}>=({m,w=320,h=44,g=1})=>m===null
  ?<div style={{width:w,height:h,borderRadius:h/2,background:`repeating-linear-gradient(90deg,${BLUE} 0 ${w*0.12}px,${PINK} ${w*0.12}px ${w*0.24}px)`,opacity:0.85,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:32,color:'#fff'}}>年収しだい</div>
  :<div style={{width:w,height:h,borderRadius:h/2,overflow:'hidden',display:'flex',background:'rgba(255,255,255,.2)'}}><div style={{width:`${m*g}%`,background:BLUE}}/><div style={{width:`${(100-m)*g}%`,background:PINK}}/></div>;

export const CHOICES=[{k:'A',t:['全部','男が払う'],m:100},{k:'B',t:['男が','多めに払う'],m:70},{k:'C',t:['きっちり','半分'],m:50},{k:'D',t:['年収に','合わせて割る'],m:null as number|null}];
export const Choices:React.FC<{f:number;at:number;y?:number;sel?:number;tick?:number}>=({f,at,y=250,sel=-1,tick=-1})=><>
  {CHOICES.map((c,k)=>{const a=at+k*5;const on=sel===k;return <div key={k} style={{position:'absolute',left:110+k*430,top:y,width:390,height:470,...card,transform:`scale(${pop(f,a)*(on?1.05:1)}) rotate(${(k-1.5)*1.2}deg)`,boxShadow:on?`0 0 0 10px ${YEL}, 0 14px 0 rgba(0,0,0,.25)`:card.boxShadow}}>
    <div style={{position:'absolute',left:-24,top:-24,width:96,height:96,borderRadius:'50%',background:YEL,border:'7px solid #15131a',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:56,color:'#15131a'}}>{c.k}</div>
    <div style={{marginTop:84,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:60,lineHeight:1.25,color:'#1f1b24'}}>{c.t[0]}<br/>{c.t[1]}</div>
    <div style={{position:'absolute',left:35,bottom:70}}><Split m={c.m} g={cl(f,a+6,a+20)}/></div>
    <div style={{position:'absolute',left:35,right:35,bottom:28,display:'flex',justifyContent:'space-between',fontFamily:SANS,fontWeight:900,fontSize:28}}><span style={{color:BLUE}}>男</span><span style={{color:'#d0507c'}}>女</span></div>
    {tick>=0&&<div style={{position:'absolute',right:22,top:20,width:58,height:58,border:'6px solid #8a8577',borderRadius:10,background:'#fff'}}>{k===Math.floor(((f-tick)/7))%4&&f>tick?<div style={{position:'absolute',left:6,top:-14,fontFamily:SANS,fontWeight:900,fontSize:64,color:RED}}>✓</div>:null}</div>}
  </div>;})}</>;

// 右下HUD：あなたの公平な割合
export const Hud27:React.FC<{f:number;m?:number|null;at?:number}>=({f,m=null,at=0})=><div style={{position:'absolute',right:34,bottom:146,transform:'scale(.82)',transformOrigin:'100% 100%',display:'flex',alignItems:'center',gap:14,background:'rgba(15,15,20,.8)',padding:'10px 22px',borderRadius:14,opacity:cl(f,at,at+10)}}>
  <svg width={44} height={56} viewBox="0 0 44 56"><rect x="2" y="2" width="40" height="52" rx="4" fill="#fbf8f1"/><rect x="2" y="2" width="40" height="7" rx="3" fill="#b3423a"/>{[16,24,32].map(y=><rect key={y} x="9" y={y} width="26" height="4" rx="2" fill="#d9d2c3"/>)}<rect x="9" y="42" width="26" height="6" rx="2" fill="#2a2a2a"/></svg>
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:30,color:CREAM}}>あなたの公平な割合</span>
  <span style={{fontFamily:SANS,fontWeight:900,fontSize:42,whiteSpace:'nowrap'}}><span style={{color:LBLUE}}>男{m===null?'？':m}</span><span style={{color:CREAM}}>：</span><span style={{color:LPINK}}>女{m===null?'？':100-m}</span></span></div>;

const Cap:React.FC<{t:React.ReactNode;f:number;at?:number;y?:number;fs?:number;c?:string;fg?:string}>=({t,f,at=8,y=110,fs=64,c='rgba(20,20,28,.85)',fg='#fff'})=><div style={{position:'absolute',left:0,right:0,top:y,textAlign:'center',opacity:cl(f,at,at+12),transform:`scale(${0.94+0.06*cl(f,at,at+12)})`}}><span style={{...chip(c,fg),fontSize:fs}}>{t}</span></div>;

// 大きいパーセント（男女）
const BigPct:React.FC<{f:number;at:number;x:number;v:number;c:string;col:string;who:string;what:string;female?:boolean;dim?:number;parts?:{v:number;t:string;c:string}[]}>=({f,at,x,v,c,col,who,what,female=false,dim=0,parts})=>{const cv=cl(f,at,at+24,0,v);return <div style={{position:'absolute',left:x-400,top:120,width:800,textAlign:'center',opacity:cl(f,at-6,at+4)*(1-dim*0.65)}}>
  <div><span style={{...chip(c),fontSize:52}}>{who}</span></div>
  <div style={{...big,fontSize:250,color:col,lineHeight:1.08,marginTop:6}}>{Math.round(cv)}<span style={{fontSize:120}}>%</span></div>
  <div style={{...lab,fontSize:60,marginTop:-4}}>{what}</div>
  <div style={{position:'relative',margin:'26px auto 0',width:620,height:150}}>
    {Array.from({length:10},(_,j)=><Pic key={j} x={31+j*62} y={130} h={120} c={j<Math.round(cv/10)?c:'#7e8590'} female={female}/>)}</div>
  {parts&&<div style={{display:'flex',justifyContent:'center',gap:14,marginTop:10,opacity:cl(f,at+24,at+34)}}>{parts.map((p,k)=><span key={k} style={{...chip(p.c),fontSize:32}}>{p.t} {p.v}%</span>)}</div>}
</div>;};

const Sil:React.FC<{x:number;y:number;h:number;c:string;female?:boolean;o?:number}>=({x,y,h,c,female=false,o=1})=><Pic x={x} y={y} h={h} c={c} female={female} o={o}/>;

export const S0:Record<number,(p:P)=>JSX.Element>={
0:({f,n,s1,s2})=>{const a1=s1>0?s1:60,a2=s2>0?s2:n-70;return <>
    <Clip src="lantern.mp4" f={f} n={n} rate={0.7} z0={1.05} z1={1.15} ox="35% 40%"/>
    <Shade o={0.55} side="right"/><Shade o={0.7} side="bottom"/>
    <div style={{position:'absolute',right:90,top:120,textAlign:'right',opacity:cl(f,10,24),transform:`translateY(${(1-cl(f,10,24))*20}px)`}}>
      <div style={{...lab,fontSize:60}}>2人で</div><div style={{...big,fontSize:120,lineHeight:1.1}}><span style={{color:YEL}}>1万円</span>の</div><div style={{...big,fontSize:120,lineHeight:1.1}}>ディナー</div></div>
    <div style={{position:'absolute',left:0,top:0,transform:`translate(${io(f,a1,a1+20,620,0)}px,${io(f,a1,a1+20,500,0)}px)`}}><Slip x={1500} y={470} s={0.7} rot={io(f,a1,a1+20,18,-6)}/></div>
    <div style={{position:'absolute',left:80,top:700,opacity:cl(f,a2,a2+12),transform:`scale(${0.92+0.08*cl(f,a2,a2+12)})`,transformOrigin:'0 50%'}}>
      <div style={{...big,fontSize:118}}>あなたなら <span style={{color:YEL}}>どう払う？</span></div></div></>;},
1:({f,n,s1})=><>
    <Cap t="1つ選んでおいてください" f={f} at={0} y={70} fs={56}/>
    <Choices f={f} at={2} y={230} tick={14}/>
    <div style={{position:'absolute',left:0,right:0,top:770,textAlign:'center',opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>答え合わせは 最後に</span></div></>,
2:({f,n})=><>
    <div style={{...lab,position:'absolute',left:0,right:0,top:36,textAlign:'center',fontSize:44,opacity:cl(f,0,10)}}>初デートで、どれくらい自分で払いたい？</div>
    <BigPct f={f} at={8} x={520} v={68} c={BLUE} col={LBLUE} who="男性" what="全部か 多めに払いたい" parts={[{v:43.6,t:'すべて',c:shade(BLUE,-0.3)},{v:24.5,t:'多めに',c:BLUE}]}/>
    <div style={{position:'absolute',left:1000,top:200,width:820,height:600,borderRadius:30,border:'6px dashed rgba(255,255,255,.25)',display:'flex',alignItems:'center',justifyContent:'center',opacity:cl(f,14,26)}}>
      <div style={{textAlign:'center'}}><div><span style={{...chip(PINK),fontSize:52}}>女性</span></div><div style={{...big,fontSize:200,color:'rgba(255,255,255,.35)',WebkitTextStroke:'0',textShadow:'none'}}>？</div></div></div>
    <Src t={SRC_MY}/></>,
3:({f,n})=><>
    <div style={{...lab,position:'absolute',left:0,right:0,top:36,textAlign:'center',fontSize:44}}>初デートで、どれくらい自分で払いたい？</div>
    <BigPct f={f} at={-30} x={520} v={68} c={BLUE} col={LBLUE} who="男性" what="全部か 多めに払いたい" dim={cl(f,4,14)}/>
    <BigPct f={f} at={10} x={1400} v={68} c={PINK} col={LPINK} who="女性" what="半々がいい" female/>
    <Src t={SRC_MY+'。男性は「すべて」43.6%＋「多めに」24.5%、女性は「半々」67.8%'}/></>,
4:({f,n})=><>
    <Table3D f={f} n={n}/>
    <div style={{position:'absolute',left:70,top:70,opacity:cl(f,4,16),transform:`translateX(${(1-cl(f,4,16))*-30}px)`}}>
      <div style={{...big,fontSize:120,color:LBLUE}}>68%</div><div style={{...lab,fontSize:46}}>多めに払いたい</div></div>
    <div style={{position:'absolute',right:70,top:70,textAlign:'right',opacity:cl(f,10,22),transform:`translateX(${(1-cl(f,10,22))*30}px)`}}>
      <div style={{...big,fontSize:120,color:LPINK}}>68%</div><div style={{...lab,fontSize:46}}>半々がいい</div></div>
  </>,
5:({f,n,s1})=>{const a=s1>0?s1:n/3;return <>
    <Clip src="pay.mp4" f={f} n={n} rate={0.8} z0={1.04} z1={1.12}/>
    <Shade o={0.6}/>
    <div style={{position:'absolute',left:0,right:0,top:200,textAlign:'center',opacity:cl(f,4,16)}}><span style={{...lab,fontSize:72}}>「デート代は、男が払うべきだ」</span></div>
    <div style={{position:'absolute',left:0,right:0,top:390,textAlign:'center',opacity:cl(f,a,a+12),transform:`scale(${0.9+0.1*cl(f,a,a+12)})`}}>
      <div style={{...big,fontSize:110}}>一番強く思っているのは</div><div style={{...big,fontSize:170,color:YEL}}>誰？</div></div></>;},
6:({f,n})=>{const L=['20代','30代','40代','50代','60代'];const spot=Math.floor(f/5)%10;return <>
    {[0,1].map(r=><React.Fragment key={r}>{L.map((a,k)=>{const x=330+k*315,y=r?880:500;const on=spot===r*5+k;return <React.Fragment key={k}>
      <div style={{position:'absolute',left:x-120,top:y-320,width:240,height:330,borderRadius:24,background:on?'rgba(255,210,90,.18)':'transparent'}}/>
      <Sil x={x} y={y} h={290} c={r?PINK:BLUE} female={!!r} o={cl(f,k*2+r*6,k*2+r*6+8)}/>
      <div style={{position:'absolute',left:x-40,top:y-300,width:80,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:76,color:'#fff',opacity:cl(f,k*2+r*6+4,k*2+r*6+12)}}>？</div>
      <div style={{position:'absolute',left:x-80,top:y+4,width:160,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:34,color:CREAM}}>{(r?'女':'男')+a}</div></React.Fragment>;})}</React.Fragment>)}
    <div style={{position:'absolute',right:60,top:40,transform:`scale(${pop(f,14)}) rotate(3deg)`}}><span style={{...chip(RED),fontSize:52}}>予想とは 逆かも</span></div>
    <div style={{position:'absolute',left:60,top:40,opacity:cl(f,20,30)}}><span style={{...chip(YEL,'#15131a'),fontSize:40}}>答えは 伝票②で</span></div></>;},
7:({f,n})=>{const x0=cl(f,18,30);return <>
    <div style={{position:'absolute',left:0,right:0,top:80,textAlign:'center',opacity:cl(f,0,10)}}><span style={{...lab,fontSize:64}}>「おごれ」と言っているのは…</span></div>
    <Sil x={960} y={900} h={560} c={PINK} female/>
    <div style={{position:'absolute',left:1280,top:300,...card,padding:'22px 40px',fontFamily:SANS,fontWeight:900,fontSize:66,color:'#1f1b24',transform:`scale(${pop(f,6)})`}}>おごって？</div>
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><g opacity={x0}><line x1={700} y1={300} x2={700+520*x0} y2={300+520*x0} stroke={RED} strokeWidth={34} strokeLinecap="round"/><line x1={1220} y1={300} x2={1220-520*x0} y2={300+520*x0} stroke={RED} strokeWidth={34} strokeLinecap="round"/></g></svg>
    <div style={{position:'absolute',left:1280,top:640,opacity:cl(f,24,34),transform:`scale(${pop(f,24)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:64}}>彼女じゃない？</span></div></>;},
8:({f,n})=>{const g=cl(f,6,26);const Env=({x,c,t,v}:{x:number;c:string;t:string;v:number})=><div style={{position:'absolute',left:x,top:860-560*v*g,width:380,height:560*v*g+20,background:'#f3e7c9',borderRadius:14,border:`8px solid ${c}`,overflow:'hidden'}}>
      <div style={{textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:50,color:'#5a4a2a',marginTop:26}}>給料</div>
      <div style={{position:'absolute',left:0,right:0,bottom:16,textAlign:'center'}}><span style={{...chip(c),fontSize:40}}>{t}</span></div></div>;return <>
    <div style={{position:'absolute',left:0,right:0,top:70,textAlign:'center'}}><span style={{...lab,fontSize:64}}>20代の男女の給料</span></div>
    <Env x={460} c={BLUE} t="男性" v={1}/><Env x={1080} c={PINK} t="女性" v={0.975}/>
    <div style={{...big,position:'absolute',left:880,top:480,width:160,textAlign:'center',fontSize:140,opacity:cl(f,22,32)}}>≒</div>
    <div style={{position:'absolute',right:120,top:220,transform:`scale(${pop(f,30)}) rotate(-5deg)`}}><span style={{...chip(RED),fontSize:60}}>ほぼ同じ</span></div>
    <div style={{position:'absolute',left:60,top:60,opacity:cl(f,10,20)}}><span style={{...chip(YEL,'#15131a'),fontSize:36}}>伝票④で</span></div></>;},
9:({f,n})=>{const keys=[2,9,14,1,12];const pk=Math.floor(f/7);const press=f>8&&pk<keys.length+1?keys[pk%keys.length]:-1;const d=f<n-26?['0','5','50','50:','50:5','?:?'][Math.min(5,Math.floor(f/8))]:'？：？';return <>
    <Calc x={300} y={210} disp={d} f={f} at={0} press={press}/>
    <div style={{position:'absolute',left:860,top:300,opacity:cl(f,6,18)}}><div style={{...lab,fontSize:60}}>最後に 電卓で出す</div>
      <div style={{...big,fontSize:110,marginTop:20}}>あなたの<br/><span style={{color:YEL}}>公平な割り方</span></div></div>
    <div style={{position:'absolute',left:860,top:200,opacity:cl(f,12,22)}}><span style={{...chip(YEL,'#15131a'),fontSize:36}}>最後の伝票で</span></div></>;},
10:({f,n})=><>
    {['①','②','③','④','⑤'].map((no,k)=><Slip key={k} x={140+k*340} y={300+Math.abs(k-2)*26} s={0.82*pop(f,2+k*4)} rot={(k-2)*5} no={no}/>)}
    <div style={{position:'absolute',left:0,right:0,top:60,textAlign:'center',opacity:cl(f,22,34),transform:`translateY(${(1-cl(f,22,34))*-20}px)`}}>
      <span style={{...big,fontSize:96}}>デート代の<span style={{color:YEL}}>割り勘</span>をネタバレ</span></div>
    <Hud27 f={f} at={30}/></>,
11:({f})=><><Door no="伝票①" title="初デートの支払い" f={f} icon="sheet"/><Hud27 f={f}/></>,
};
