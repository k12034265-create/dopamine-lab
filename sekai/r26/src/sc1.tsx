// 26話 場面0〜39（プロローグ・第1章・第2章）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {P,cl,io,pop,subAt,SANS,BLUE,PINK,RED,YEL,CREAM,NAVY,GREEN,GREY,big,lab,card,chip,shade,Src,Clip,Photo,Shade,Pic,Umbrella,Hud,Sheet,Note,Door,GroupBars,HBars,PredBoard} from './kit26';
import {Pop3D,BallBox3D} from './three26';

const SRC_JEX='日本家族計画協会・ジェクス「ジャパン・セックスサーベイ2020」（20〜69歳、セックス経験者）';
const SRC_IFS='Institute for Family Studies（米GSSの分析、Wendy Wang）';
const Helix:React.FC<{f:number;x:number;y:number;h?:number}>=({f,x,y,h=640})=>{const N=22;return <div style={{position:'absolute',left:x,top:y,width:360,height:h}}>
  {Array.from({length:N},(_,k)=>{const a=k*0.55+f*0.06;const yy=k*h/N;const w=150*Math.sin(a);const z=Math.cos(a);
    return <React.Fragment key={k}>
      <div style={{position:'absolute',left:180-Math.abs(w),top:yy,width:Math.abs(w)*2,height:6,background:k%2?'rgba(255,210,90,.55)':'rgba(236,122,164,.55)',borderRadius:3}}/>
      <div style={{position:'absolute',left:180+w-14,top:yy-11,width:28,height:28,borderRadius:'50%',background:BLUE,opacity:0.55+0.45*Math.max(0,z)}}/>
      <div style={{position:'absolute',left:180-w-14,top:yy-11,width:28,height:28,borderRadius:'50%',background:PINK,opacity:0.55+0.45*Math.max(0,-z)}}/></React.Fragment>;})}
</div>;};
const Cap:React.FC<{t:string;f:number;at?:number;y?:number;fs?:number;c?:string}>=({t,f,at=8,y=110,fs=72,c='rgba(20,20,28,.85)'})=><div style={{position:'absolute',left:0,right:0,top:y,textAlign:'center',opacity:cl(f,at,at+12),transform:`scale(${0.94+0.06*cl(f,at,at+12)})`}}><span style={{...chip(c),fontSize:fs}}>{t}</span></div>;

export const S1:Record<number,(p:P)=>JSX.Element>={
// ---------- プロローグ ----------
0:({f,n,s1})=>{const q=s1>0?s1:n-70;return <>
    <Clip src="phone_msg.mp4" f={f} n={n} rate={0.75} z0={1.04} z1={1.14} ox="40% 45%"/>
    <Shade o={0.5} side="left"/>
    <div style={{position:'absolute',left:90,top:150,opacity:cl(f,12,26),transform:`translateY(${(1-cl(f,12,26))*20}px)`}}>
      <div style={{...lab,fontSize:56}}>恋人・結婚相手</div><div style={{...lab,fontSize:56,marginTop:6}}>以外の人と…</div></div>
    <div style={{position:'absolute',left:90,top:420,opacity:cl(f,q,q+12),transform:`scale(${0.92+0.08*cl(f,q,q+12)})`,transformOrigin:'0 50%'}}>
      <div style={{...big,fontSize:130,lineHeight:1.1}}>男性は<br/><span style={{color:YEL}}>何割？</span></div></div></>;},
1:({f,s1,n})=>{const a=6,b=s1>0?s1:n/2;const cm=cl(f,a,a+28,0,67.9),cw=cl(f,b,b+28,0,46.3);return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:70,textAlign:'center',fontSize:48,opacity:cl(f,0,10)}}>恋人・結婚相手以外とセックスしたことがある</div>
    {[{x:520,v:cm,t:'男性',c:BLUE,col:'#bfe0ff',at:a,fe:false},{x:1400,v:cw,t:'女性',c:PINK,col:'#ffc2d8',at:b,fe:true}].map((p,k)=><React.Fragment key={k}>
      <div style={{position:'absolute',left:p.x-330,top:230,width:660,textAlign:'center',opacity:cl(f,p.at,p.at+8)}}>
        <div style={{...lab,fontSize:60}}>{p.t}</div>
        <div style={{...big,fontSize:230,color:p.col,lineHeight:1.05}}>{p.v.toFixed(1)}<span style={{fontSize:110}}>%</span></div></div>
      <div style={{position:'absolute',left:p.x-300,top:640,width:600,height:46,borderRadius:23,background:'rgba(255,255,255,.18)',opacity:cl(f,p.at,p.at+8)}}><div style={{width:`${p.v}%`,height:46,borderRadius:23,background:p.c}}/></div>
      <div style={{position:'absolute',left:p.x-300,top:700,width:600,opacity:cl(f,p.at+10,p.at+20)}}>
        {Array.from({length:10},(_,j)=><Pic key={j} x={30+j*60} y={110} h={100} c={j<Math.round(p.v/10)?p.c:'#7e8590'} female={p.fe}/>)}</div></React.Fragment>)}
    <Src t={SRC_JEX}/></>;},
2:({f,s1,n})=>{const at2=s1>0?s1-6:n/2;const items=[{y:'2017年',v:37.0,c:shade(BLUE,-0.35),at:6},{y:'2020年',v:67.9,c:BLUE,at:16},{y:'2017年',v:24.4,c:shade(PINK,-0.35),at:26},{y:'2020年',v:46.3,c:PINK,at:36}];
    const H=440,Y0=740;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:60,textAlign:'center',fontSize:52}}>同じ調査、3年でこう変わった</div>
    <div style={{position:'absolute',left:300,right:300,top:Y0,height:6,background:'rgba(255,255,255,.6)'}}/>
    {items.map((b,k)=>{const g=cl(f,b.at,b.at+22);const x=380+k*300+(k>=2?60:0);const h=H*b.v/70*g;return <React.Fragment key={k}>
      <div style={{position:'absolute',left:x,top:Y0-h,width:190,height:h,background:b.c,borderRadius:'12px 12px 0 0'}}/>
      <div style={{...lab,position:'absolute',left:x-80,width:350,textAlign:'center',top:Y0-h-86,fontSize:68,opacity:g}}>{b.v.toFixed(1)}%</div>
      <div style={{position:'absolute',left:x-60,width:310,textAlign:'center',top:Y0+16,fontFamily:SANS,fontWeight:900,fontSize:38,color:CREAM,opacity:cl(f,b.at,b.at+8)}}>{b.y}</div></React.Fragment>;})}
    {[{x:625,t:'男性',c:BLUE},{x:1285,t:'女性',c:PINK}].map((p,k)=><div key={k} style={{position:'absolute',left:p.x,top:Y0+76,transform:'translateX(-50%)',opacity:cl(f,6+k*20,14+k*20)}}><span style={{...chip(p.c),fontSize:38}}>{p.t}</span></div>)}
    <div style={{position:'absolute',right:120,top:170,transform:`scale(${pop(f,at2)}) rotate(-4deg)`}}><span style={{...chip(RED),fontSize:76}}>3年で ほぼ倍？</span></div>
    <Src t={SRC_JEX+'・同2017（報道）'}/></>;},
3:({f,n})=><>
    <Clip src="couple_street.mp4" f={f} n={n} rate={0.9} z0={1.02} z1={1.1}/>
    <Shade o={0.25}/>
    <Cap t="急に浮気が増えた？" f={f} at={10} y={120}/></>,
4:({f,n,s1,s2})=>{const at2=s2>0?s2:n/2;const blur=cl(f,at2,at2+16);return <>
    <Sheet x={150} y={150} year="2017" f={f} at={4} rot={-2} q={<>不倫をしたことが<br/>ありますか？</>}/>
    <Sheet x={1010} y={150} year="2020" f={f} at={14} rot={2} q={<>現在、パートナー以外の人と<br/>セックスをしていますか？<br/><span style={{display:'inline-block',marginTop:10,background:`rgba(255,90,78,${0.25*blur})`,borderRadius:8,padding:'0 8px',boxShadow:blur>0?`0 0 0 ${6*blur}px rgba(255,210,90,${blur})`:'none'}}><span style={{filter:'blur(13px)',color:'#555'}}>（■■、■■、■■■■の■■を■■）</span></span></>}/>
    <div style={{position:'absolute',left:1500,top:640,transform:`scale(${pop(f,at2+8)})`}}><span style={{...chip(RED),fontSize:58}}>ここが違う</span></div>
    <div style={{position:'absolute',left:0,right:0,top:50,textAlign:'center',opacity:cl(f,s1>0?s1:30,(s1>0?s1:30)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:52}}>からくりは 第1章で</span></div></>;},
5:({f,n})=>{const roll=f<n-40;const d=roll?String(10+Math.floor(f/3)*7%89):'？';return <>
    <AbsoluteFill style={{filter:'brightness(1.9) contrast(1.05)'}}><Clip src="couple_bed.mp4" f={f} n={n} rate={0.9} z0={1.0} z1={1.06} ox="30% 50%"/></AbsoluteFill>
    <Shade o={0.6} side="right"/>
    <div style={{position:'absolute',left:1080,top:150,width:720,height:600,borderRadius:26,background:'rgba(14,20,36,.88)',border:'4px solid rgba(255,255,255,.25)',transform:`scale(${pop(f,6)})`}}>
      <div style={{display:'flex',alignItems:'center',gap:18,padding:'30px 40px 0'}}><Umbrella s={90}/><span style={{fontFamily:SANS,fontWeight:900,fontSize:54,color:CREAM}}>あなたの浮気予報</span></div>
      <div style={{margin:'18px 40px',height:3,background:'rgba(255,255,255,.2)'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:34,color:'rgba(255,255,255,.7)',padding:'0 40px'}}>パートナーが浮気をする確率</div>
      <div style={{...big,textAlign:'center',fontSize:220,color:YEL,lineHeight:1.15,marginTop:10}}>{d}<span style={{fontSize:110}}>%</span></div></div></>;},
6:({f,n,s1,s2,s3})=>{const ts=[s1,s2,s3,subAt(6,4)].map((s,k)=>s>0?s:30+k*40);const L=[['質問の','からくり'],['浮気した人の','本当の割合'],['離婚が一番多い','結婚何年目'],['浮気で別れる','夫婦の数']];
  const Ic=({k}:{k:number})=>k===0?<svg width={200} height={150} viewBox="0 0 220 170"><rect x="30" y="10" width="160" height="150" rx="12" fill="#fbf8f1"/>{[0,1,2,3].map(j=><rect key={j} x="50" y={34+j*28} width={j===3?60:110} height="12" rx="6" fill={j===1?RED:'#d9d2c3'}/>)}</svg>
   :k===1?<svg width={200} height={150} viewBox="0 0 220 170"><rect x="10" y="10" width="200" height="150" rx="16" fill="#e9e2d2"/>{[0,1,2,3].map(j=><rect key={j} x={30+j*46} y={150-[40,90,60,120][j]} width="32" height={[40,90,60,120][j]} fill={j%2?PINK:BLUE}/>)}</svg>
   :k===2?<svg width={200} height={150} viewBox="0 0 220 170"><rect x="20" y="20" width="180" height="140" rx="14" fill="#fff" stroke="#c9c1b0" strokeWidth="6"/><rect x="20" y="20" width="180" height="40" rx="14" fill={RED}/>{Array.from({length:12},(_,j)=><rect key={j} x={36+(j%4)*42} y={74+Math.floor(j/4)*28} width="30" height="18" rx="4" fill={j===5?YEL:'#e3ddcf'}/>)}</svg>
   :<svg width={200} height={150} viewBox="0 0 220 170"><circle cx="70" cy="40" r="22" fill={BLUE}/><rect x="45" y="68" width="50" height="90" rx="20" fill={BLUE}/><circle cx="150" cy="40" r="22" fill={PINK}/><rect x="125" y="68" width="50" height="90" rx="20" fill={PINK}/><path d="M110 10 L104 60 L116 80 L106 160" stroke="#15131a" strokeWidth="6" fill="none"/></svg>;
  return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:80,textAlign:'center',fontSize:60,opacity:cl(f,0,10)}}>4つのネタバレで 予報を出し直す</div>
    {L.map((t,k)=><div key={k} style={{position:'absolute',left:90+k*430,top:250,width:400,height:560,...card,transform:`scale(${pop(f,ts[k])}) rotate(${(k-1.5)*1.6}deg)`}}>
      <div style={{position:'absolute',left:-26,top:-26,width:104,height:104,borderRadius:'50%',background:YEL,border:'7px solid #15131a',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:64,color:'#15131a'}}>{k+1}</div>
      <div style={{position:'absolute',left:0,right:0,top:110,display:'flex',justifyContent:'center'}}><Ic k={k}/></div>
      <div style={{position:'absolute',left:0,right:0,top:330,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:44,color:'#1f1b24',lineHeight:1.4}}>{t[0]}<br/><span style={{color:k===2?RED:NAVY}}>{t[1]}</span></div></div>)}</>;},
7:({f})=><>
    <Helix f={f} x={360} y={150}/>
    <div style={{position:'absolute',left:860,top:250,opacity:cl(f,8,20)}}><span style={{...chip('rgba(30,30,40,.85)'),fontSize:50}}>最後に もう1つの数字</span></div>
    <div style={{...big,position:'absolute',left:860,top:360,fontSize:120,lineHeight:1.15,opacity:cl(f,14,26)}}>DNAが<br/>教える <span style={{color:YEL}}>？%</span></div></>,
8:({f})=><>
    <div style={{...lab,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:52,opacity:cl(f,0,10)}}>5000人の調査と 国の統計で</div>
    <div style={{...big,position:'absolute',left:0,right:0,top:220,textAlign:'center',fontSize:150,lineHeight:1.25,transform:`scale(${pop(f,6)})`}}>浮気率<span style={{color:YEL}}>「67.9%」</span>は<br/>本当か？</div>
    <div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',transform:`scale(${pop(f,20)})`}}><span style={{...chip(RED),fontSize:54}}>浮気の正体を ネタバレ</span></div></>,
// ---------- 第1章 質問のからくり ----------
9:({f})=><Door no="1つ目のネタバレ" title="質問のからくり" f={f} icon="sheet"/>,
10:({f,n,s1})=><>
    <Photo src="p_survey.jpg" f={f} n={n} dim={0.25}/><Shade o={0.55}/>
    <div style={{position:'absolute',left:200,top:170,width:1100,...card,transform:`scale(${pop(f,4)})`}}>
      <div style={{height:28,background:NAVY,borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:60,color:'#1f1b24',padding:'30px 44px 6px'}}>ジャパン・セックスサーベイ2020</div>
      {[['実施','ジェクス＋日本家族計画協会'],['時期','2020年2月'],['対象','20〜69歳の男女'],['人数','5,029人（インターネット調査）']].map(([a,b],k)=><div key={k} style={{display:'flex',gap:30,padding:'8px 44px',fontFamily:SANS,fontWeight:700,fontSize:46,color:'#333',opacity:cl(f,10+k*12,20+k*12)}}><span style={{...chip(NAVY),fontSize:36,minWidth:120,textAlign:'center'}}>{a}</span><span>{b}</span></div>)}
      <div style={{height:30}}/></div>
    <Src t={SRC_JEX}/></>,
11:({f,n,s1,s2})=>{const cols=['#8ec9a0','#f2a3b3','#8cb4d9'];const lg=[['独身',cols[0]],['恋人がいる',cols[1]],['結婚している',cols[2]]];const a2=s2>0?s2:n-60;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:60,textAlign:'center',fontSize:56}}>この67.9％は、結婚している人だけの数字ではない</div>
    {Array.from({length:60},(_,k)=>{const r=Math.floor(k/15),c=k%15;const g=k%3;return <Pic key={k} x={330+c*84} y={320+r*140} h={118} c={cl(f,a2,a2+16)>0&&g!==2?shade(cols[g],0):cols[g]} female={k%2===0} o={cl(f,r*3+c*0.6,r*3+c*0.6+8)} s={1}/>;})}
    <div style={{position:'absolute',left:0,right:0,top:810,display:'flex',justifyContent:'center',gap:22}}>{lg.map(([t,c],k)=><span key={k} style={{...chip(c as string,'#15131a'),fontSize:44,opacity:cl(f,24+k*8,34+k*8)}}>{t}</span>)}</div>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',opacity:cl(f,s1>0?s1:60,(s1>0?s1:60)+10)}}><span style={{...chip(RED),fontSize:62}}>聞かれたのは セックス経験者の全員</span></div></>;},
12:({f,n})=>{const m=io(f,40,n-40);return <>
    {[0,1,2].map(k=>{const cols=['#8ec9a0','#f2a3b3','#8cb4d9'];const x0=240+k*220,y0=300+k*190;const x=x0+(960-x0)*m*0.7,y=y0+(430-y0)*m*0.7;
      return <div key={k}>{[0,1,2].map(j=><Pic key={j} x={x+j*70} y={y} h={170} c={cols[k]} female={(j+k)%2===0} o={cl(f,k*8+j*3,k*8+j*3+8)} s={1-0.35*m}/>)}</div>;})}
    <div style={{position:'absolute',left:1020,top:240,width:520,height:600,...card,transform:`scale(${pop(f,10)})`}}><div style={{height:26,background:NAVY,borderRadius:'18px 18px 0 0'}}/><div style={{fontFamily:SANS,fontWeight:900,fontSize:48,color:'#1f1b24',padding:'36px 36px'}}>同じ質問</div>{[0,1,2,3].map(k=><div key={k} style={{margin:'26px 36px',height:16,background:'#e3ddcf',borderRadius:8,width:[400,330,420,260][k]}}/>)}</div>
    <Cap t="みんな 同じ質問に答えている" f={f} at={20} y={90} fs={62}/></>;},
13:({f,n})=><>
    <Sheet x={360} y={130} year="2020" f={f} at={2} w={1200} h={720} fs={64} q={<>現在、パートナー以外の人と<br/>セックスをしていますか？</>}/></>,
14:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    <div style={{position:'absolute',left:200,top:150,width:1520,height:640,...card,background:'#fbf8f1',transform:`scale(${pop(f,2)})`}}>
      <div style={{height:28,background:NAVY,borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:70,color:'#1f1b24',padding:'46px 60px 10px',lineHeight:1.5}}>現在、<span style={{background:'#ffe9a8',padding:'0 8px'}}>パートナー</span>（恋人や結婚相手）<br/>以外の人と、セックスをしていますか？</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:64,padding:'20px 60px',opacity:cl(f,a,a+10),transform:`scale(${0.96+0.04*cl(f,a,a+10)})`,transformOrigin:'0 50%'}}><span style={{background:RED,color:'#fff',padding:'6px 22px',borderRadius:10}}>浮気、不倫、性風俗の利用を含む</span></div></div>
    <Src t={SRC_JEX+' 質問文'}/></>;},
15:({f,n})=><>
    <BallBox3D f={f}/>
    <div style={{position:'absolute',left:90,top:110}}>{[['浮気',RED],['不倫','#e48a2e'],['性風俗の利用','#7a5ad0']].map(([t,c],k)=><div key={k} style={{marginBottom:18,opacity:cl(f,6+k*14,16+k*14),transform:`translateX(${(1-cl(f,6+k*14,18+k*14))*-60}px)`}}><span style={{...chip(c as string),fontSize:60}}>{t}</span></div>)}</div>
    <div style={{position:'absolute',left:0,right:0,top:820,textAlign:'center',opacity:cl(f,60,74)}}><span style={{...chip(YEL,'#15131a'),fontSize:54}}>ぜんぶ 同じ「パートナー以外」の箱</span></div></>,
16:({f,n,s1})=>{const rows:{l:string;v:number;c:string;hl?:boolean}[]=[{l:'特定の人物1人としている',v:28.9,c:BLUE},{l:'特定の人物2人以上としている',v:5.0,c:BLUE},{l:'出会い系・ナンパ等で、なりゆき',v:4.2,c:RED,hl:true},{l:'特定の人物と、なりゆき両方',v:3.0,c:BLUE},{l:'現在はしないが、以前はある',v:26.8,c:'#8a6aa8'},{l:'したことがない',v:32.1,c:GREY}];
  return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:46}}>選択肢と、男性の回答（全体）</div>
    <HBars rows={rows.map((r,k)=>({...r,at:6+k*10}))} max={34} f={f} x={80} y={130} w={1760} rh={108} fs={36}/>
    <div style={{position:'absolute',left:80,top:808,opacity:cl(f,s1>0?s1:100,(s1>0?s1:100)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>現在41.1％＋以前26.8％＝67.9％</span></div>
    <Src t={SRC_JEX+'・男性全体'}/></>;},
17:({f,n})=><>
    <Clip src="alley_night.mp4" f={f} n={n} rate={0.9} z0={1.02} z1={1.08} from={90}/>
    <Shade o={0.3} side="bottom"/>
    <Cap t="恋人がいない人には、出会った相手はみんな「パートナー以外」" f={f} at={10} y={80} fs={52}/></>,
18:({f,n,s1})=><>
    <div style={{position:'absolute',left:230,top:170,width:1460,...card,background:'#fbf8f1',transform:`scale(${pop(f,2)})`}}>
      <div style={{height:28,background:'#6a7390',borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:'#6a7390',padding:'30px 54px 0'}}>調査をした側の報告書より</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:76,color:'#1f1b24',padding:'20px 54px 10px',lineHeight:1.5}}>「これをもって<span style={{color:RED}}>「浮気」</span>と<br/>決め付けることができません」</div>
      <div style={{fontFamily:SANS,fontWeight:700,fontSize:38,color:'#555',padding:'0 54px 40px',opacity:cl(f,20,30)}}>日本家族計画協会 ジャパン・セックスサーベイ2020 報告</div></div>
    <Src t={SRC_JEX}/></>,
19:({f,n,s1})=>{const G=[['20代',54.7,45.1],['30代',52.0,42.0],['40代',43.4,35.3],['50代',35.5,27.4],['60代',29.5,16.0]];return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:50}}>「現在、パートナー以外としている」年代別</div>
    <GroupBars groups={G.map(g=>({l:g[0] as string,items:[{v:g[1] as number,c:BLUE,t:Math.round(g[1] as number)+'%'},{v:g[2] as number,c:PINK,t:Math.round(g[2] as number)+'%'}]}))} max={60} f={f} x={260} y={180} w={1400} h={520} bw={120} per={14} fs={44} legend={[{t:'男性',c:BLUE},{t:'女性',c:PINK}]}/>
    <Src t={SRC_JEX}/></>;},
20:({f,n,s1})=>{const G=[['20代',54.7,45.1],['30代',52.0,42.0],['40代',43.4,35.3],['50代',35.5,27.4],['60代',29.5,16.0]];return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:50}}>独身が多い20代のほうが、高い？</div>
    <GroupBars groups={G.map(g=>({l:g[0] as string,items:[{v:g[1] as number,c:BLUE,t:Math.round(g[1] as number)+'%'},{v:g[2] as number,c:PINK,t:Math.round(g[2] as number)+'%'}]}))} max={60} f={f+200} x={260} y={180} w={1400} h={520} bw={120} per={14} fs={44} hl={0}/>
    <div style={{position:'absolute',left:300,top:830,opacity:cl(f,10,22)}}><span style={{...chip(GREEN,'#15131a'),fontSize:44}}>独身が多い</span></div>
    <div style={{position:'absolute',left:1040,top:830,opacity:cl(f,s1>0?s1:70,(s1>0?s1:70)+10)}}><span style={{...chip('#8a6aa8'),fontSize:44}}>結婚している人が多い</span></div>
    <Src t={SRC_JEX}/></>;},
21:({f,n,s1})=><>
    <Sheet x={130} y={130} year="2017" f={f} at={2} rot={-1.5} w={820} h={640} fs={56} q={<>「<span style={{color:RED,background:'#ffe3df'}}>不倫</span>を<br/>したことが<br/>ありますか？」</>}/>
    <Sheet x={970} y={130} year="2020" f={f} at={10} rot={1.5} w={820} h={640} fs={40} q={<>現在、パートナー以外の人と<br/>セックスをしていますか？<br/><span style={{color:'#fff',background:RED,padding:'0 8px'}}>浮気、不倫、性風俗の利用を含む</span></>}/>
    <div style={{position:'absolute',left:0,right:0,top:810,textAlign:'center',opacity:cl(f,s1>0?s1:60,(s1>0?s1:60)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:50}}>言葉が違えば、答える人も変わる</span></div>
    <Src t="ジェクス ジャパン・セックスサーベイ2017／2020（2017年の質問文は報道による）"/></>,
22:({f,n,s1,s2})=><>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:50}}>「現在している」人の割合</div>
    <GroupBars groups={[{l:'2017年',items:[{v:13.2,c:shade(BLUE,-0.3),t:'13.2%'},{v:7.0,c:shade(PINK,-0.3),t:'7.0%'}]},{l:'2020年',items:[{v:41.1,c:BLUE,t:'41.1%'},{v:31.4,c:PINK,t:'31.4%'}]}]} max={46} f={f} x={420} y={170} w={1000} h={560} bw={180} per={s1>0?s1:40} fs={64} legend={[{t:'男性',c:BLUE},{t:'女性',c:PINK}]}/>
    <div style={{position:'absolute',right:130,top:230,transform:`scale(${pop(f,s2>0?s2:n-80)}) rotate(-4deg)`}}><span style={{...chip(RED),fontSize:80}}>3倍以上</span></div>
    <Src t={SRC_JEX+'・同2017（報道）'}/></>,
23:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    {Array.from({length:100},(_,k)=>{const r=Math.floor(k/20),c=k%20;return <Pic key={k} x={300+c*66} y={400+r*118} h={96} c={'#9aa0aa'} female={k%2===0} o={cl(f,r*2+c*0.4,r*2+c*0.4+8)}/>;})}
    <div style={{position:'absolute',left:160,top:90,transform:`scale(${pop(f,6)}) rotate(-1.5deg)`}}><div style={{...card,background:'#fff',padding:'14px 30px',fontFamily:SANS,fontWeight:900,fontSize:48,color:'#1f1b24'}}>Q1「不倫をしたことは？」</div></div>
    <div style={{position:'absolute',left:880,top:90,transform:`scale(${pop(f,a)}) rotate(1.5deg)`}}><div style={{...card,background:'#fff',padding:'14px 30px',fontFamily:SANS,fontWeight:900,fontSize:48,color:'#1f1b24'}}>Q2「パートナー以外と、風俗も含めて？」</div></div></>;},
24:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    {Array.from({length:100},(_,k)=>{const r=Math.floor(k/20),c=k%20;const o1=k<37,o2=k<68;const col=o1?BLUE:o2?YEL:'#9aa0aa';const show=o1?cl(f,4,12):o2?cl(f,a,a+10):1;
      const gr=o1?f>4+k*0.4:o2?f>a+(k-37)*0.5:true;return <Pic key={k} x={300+c*66} y={330+r*118} h={96} c={gr?col:'#9aa0aa'} female={k%2===0}/>;})}
    <div style={{position:'absolute',left:300,top:850,opacity:cl(f,10,20)}}><span style={{...chip(BLUE),fontSize:50}}>狭い聞き方 37人</span></div>
    <div style={{position:'absolute',left:1000,top:850,opacity:cl(f,a+10,a+22)}}><span style={{...chip(YEL,'#15131a'),fontSize:50}}>広げると 68人</span></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:96}}><span style={{color:'#bfe0ff'}}>37</span><span style={{fontSize:60}}> → </span><span style={{color:YEL,opacity:cl(f,a,a+10)}}>68</span><span style={{fontSize:60}}> / 100人</span></div></>;},
25:({f,n,s1})=>{const a=s1>0?s1:n/2;const g=cl(f,a-10,a+30);return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:80,textAlign:'center',fontSize:56}}>倍になったのは「ものさしの長さ」</div>
    {[{y:300,l:'2017年のものさし',v:37.0,c:shade(BLUE,-0.1)},{y:560,l:'2020年のものさし',v:67.9,c:YEL}].map((r,k)=>{const w=1300*r.v/70*(k===0?cl(f,4,22):g);return <div key={k} style={{position:'absolute',left:300,top:r.y}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:CREAM,marginBottom:10}}>{r.l}</div>
      <div style={{position:'relative',width:w,height:90,background:r.c,borderRadius:8}}>
        {Array.from({length:Math.floor(w/65)},(_,j)=><div key={j} style={{position:'absolute',left:j*65+4,top:0,width:4,height:j%5===0?60:36,background:'rgba(0,0,0,.35)'}}/>)}
        <div style={{...lab,position:'absolute',right:-210,top:6,fontSize:58,opacity:0.95}}>{r.v.toFixed(1)}%</div></div></div>;})}</>;},
26:({f,n,s1})=><>
    <Clip src="crowd_v.mp4" f={f} n={n} rate={0.9} z0={1.0} z1={1.07} ox="50% 60%"/>
    <Shade o={0.35}/>
    <div style={{position:'absolute',left:90,top:130,opacity:cl(f,6,18)}}><div style={{...lab,fontSize:54}}>「現在している」男性</div><div style={{...big,fontSize:170,color:'#bfe0ff',lineHeight:1.05}}>41.1<span style={{fontSize:90}}>%</span></div></div>
    <Cap t="街の4割が 浮気中なら…？" f={f} at={s1>0?s1:100} y={760} fs={60}/></>,
27:({f,n,s1})=><>
    <div style={{position:'absolute',left:560,top:150,width:800,height:520,borderRadius:26,background:'rgba(14,20,36,.88)',border:'4px solid rgba(255,255,255,.25)',transform:`scale(${pop(f,4)})`}}>
      <div style={{display:'flex',alignItems:'center',gap:18,padding:'30px 40px 0'}}><Umbrella s={90}/><span style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:CREAM}}>あなたの浮気予報</span></div>
      <div style={{margin:'18px 40px',height:3,background:'rgba(255,255,255,.2)'}}/>
      <div style={{...big,textAlign:'center',fontSize:210,color:YEL,lineHeight:1.2}}>？<span style={{fontSize:100}}>%</span></div></div>
    <Pic x={760} y={940} h={260} c={BLUE} o={cl(f,10,20)}/><Pic x={1150} y={940} h={250} c={PINK} female o={cl(f,16,26)}/>
    <svg style={{position:'absolute',left:860,top:700,opacity:cl(f,24,36)}} width={200} height={130} viewBox="0 0 200 130"><circle cx="70" cy="70" r="46" stroke="#e8c36a" strokeWidth="14" fill="none"/><circle cx="130" cy="70" r="46" stroke="#f3dc9c" strokeWidth="14" fill="none"/></svg>
    <div style={{position:'absolute',left:0,right:0,top:50,textAlign:'center',opacity:cl(f,s1>0?s1:50,(s1>0?s1:50)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>結婚している人だけに聞くと？</span></div></>,
// ---------- 第2章 結婚中の本当の割合 ----------
28:({f})=><Door no="2つ目のネタバレ" title="結婚中の本当の浮気率" f={f} icon="rings"/>,
29:({f,n})=><>
    <Clip src="rings_hands.mp4" f={f} n={n} rate={0.6} z0={1.0} z1={1.07}/>
    <Shade o={0.3} side="bottom"/>
    <Cap t="アメリカの社会調査 GSS" f={f} at={8} y={110} fs={70}/>
    <div style={{position:'absolute',left:0,right:0,top:240,textAlign:'center',opacity:cl(f,s1Safe(n),s1Safe(n)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:48}}>General Social Survey</span></div></>,
30:({f,n,s1})=><>
    <Photo src="p_rings.jpg" f={f} n={n} dim={0.3}/><Shade o={0.5}/>
    <div style={{position:'absolute',left:220,top:200,width:1480,...card,background:'#fbf8f1',transform:`scale(${pop(f,3)})`}}>
      <div style={{height:28,background:'#7a5ad0',borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:'#7a5ad0',padding:'28px 54px 0'}}>GSS（米国）の質問</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:70,color:'#1f1b24',padding:'16px 54px 10px',lineHeight:1.5}}><span style={{background:'#ffe9a8'}}>結婚している間に</span>、配偶者以外の人と、セックスをしたことがありますか？</div>
      <div style={{padding:'6px 54px 40px',opacity:cl(f,s1>0?s1:70,(s1>0?s1:70)+10)}}><span style={{...chip(GREEN,'#15131a'),fontSize:46}}>結婚中に限った、はっきりした質問</span></div></div></>,
31:({f})=><>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:50}}>結婚経験のある人で「結婚中に浮気したことがある」</div>
    <GroupBars groups={[{l:'男性',items:[{v:20,c:BLUE,t:'20%'}]},{l:'女性',items:[{v:13,c:PINK,t:'13%'}]}]} max={24} f={f} x={460} y={180} w={1000} h={600} bw={260} per={20} fs={90}/>
    <Src t={SRC_IFS+' 2018（ever-married 18歳以上）'}/></>,
32:({f,n,s1,s2})=><>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:50}}>25〜54歳、2021〜2022年</div>
    <GroupBars groups={[{l:'男性',items:[{v:11,c:BLUE,t:'11%'}]},{l:'女性',items:[{v:14,c:PINK,t:'14%'}]}]} max={24} f={f} x={460} y={180} w={1000} h={600} bw={260} per={s2>0?s2-subAt(32,0):30} fs={90}/>
    <Src t={SRC_IFS+' 2025'}/></>,
33:({f,n,s1})=>{const a=s1>0?s1:n/2;const ex=(f0:number)=>cl(f,f0,f0+30);const X0=560,X1=1360;const Y=(v:number)=>800-v*22;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:50}}>結婚中の浮気（25〜54歳）の変化</div>
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}>
      <line x1={X0-60} y1={800} x2={X1+80} y2={800} stroke="rgba(255,255,255,.6)" strokeWidth={5}/>
      <line x1={X0} y1={Y(21)} x2={X0+(X1-X0)*ex(8)} y2={Y(21)+(Y(11)-Y(21))*ex(8)} stroke={BLUE} strokeWidth={14} strokeLinecap="round"/>
      <line x1={X0} y1={Y(14)} x2={X0+(X1-X0)*ex(a)} y2={Y(14)} stroke={PINK} strokeWidth={14} strokeLinecap="round"/>
      <circle cx={X0} cy={Y(21)} r={18} fill={BLUE}/><circle cx={X0} cy={Y(14)} r={18} fill={PINK}/>
      <circle cx={X1} cy={Y(11)} r={18} fill={BLUE} opacity={ex(8)>0.95?1:0}/><circle cx={X1} cy={Y(14)} r={18} fill={PINK} opacity={ex(a)>0.95?1:0}/></svg>
    <div style={{...lab,position:'absolute',left:X0-210,top:Y(21)-40,fontSize:60}}>21%</div><div style={{...lab,position:'absolute',left:X0-210,top:Y(14)-8,fontSize:60,color:'#ffc2d8'}}>14%</div>
    <div style={{...lab,position:'absolute',left:X1+40,top:Y(11)+16,fontSize:60,opacity:ex(8)>0.95?1:0}}>11%</div><div style={{...lab,position:'absolute',left:X1+40,top:Y(14)-60,fontSize:60,opacity:ex(a)>0.95?1:0,color:'#ffc2d8'}}>14%</div>
    <div style={{position:'absolute',left:X0-80,top:830,fontFamily:SANS,fontWeight:900,fontSize:40,color:CREAM}}>1990年代</div><div style={{position:'absolute',left:X1-80,top:830,fontFamily:SANS,fontWeight:900,fontSize:40,color:CREAM}}>2021〜22年</div>
    <div style={{position:'absolute',left:760,top:170}}><span style={{...chip(BLUE),fontSize:44,marginRight:16}}>男性</span><span style={{...chip(PINK),fontSize:44}}>女性</span></div>
    <Src t={SRC_IFS+' 2025'}/></>;},
34:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:70,textAlign:'center',fontSize:56}}>男女の差は、統計的にはほぼない</div>
    {[{x:560,v:'11%',c:BLUE,t:'男性'},{x:1360,v:'14%',c:PINK,t:'女性'}].map((p,k)=><div key={k} style={{position:'absolute',left:p.x-260,top:260,width:520,height:520,borderRadius:'50%',background:p.c,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',transform:`scale(${pop(f,6+k*8)}) translateX(${(k?-1:1)*cl(f,a,a+20)*60}px)`}}>
      <div style={{...lab,fontSize:60}}>{p.t}</div><div style={{...big,fontSize:190,lineHeight:1}}>{p.v}</div></div>)}
    <div style={{...big,position:'absolute',left:0,right:0,top:350,textAlign:'center',fontSize:200,opacity:cl(f,a,a+14)}}>≒</div>
    <div style={{position:'absolute',left:0,right:0,top:850,textAlign:'center',opacity:cl(f,a+10,a+22)}}><span style={{...chip(YEL,'#15131a'),fontSize:50}}>浮気は 男だけの話ではない</span></div>
    <Src t={SRC_IFS+' 2025'}/></>;},
35:({f,n})=><>
    <Pop3D f={f}/>
    <div style={{position:'absolute',left:90,top:110,opacity:cl(f,16,28)}}><div style={{...lab,fontSize:54}}>結婚中に浮気したことがある人</div><div style={{...big,fontSize:150,color:YEL,lineHeight:1.1}}>100人中 11〜14人</div></div></>,
36:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    <div style={{...lab,position:'absolute',left:0,right:0,top:60,textAlign:'center',fontSize:56}}>同じ「浮気率」という名前で…</div>
    <div style={{position:'absolute',left:200,top:210,width:700,height:600,...card,background:'#fbf8f1',transform:`scale(${pop(f,6)})`}}><div style={{height:26,background:GREEN,borderRadius:'18px 18px 0 0'}}/><div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:'#1f1b24',textAlign:'center',padding:'30px 20px 0'}}>結婚中に<br/>浮気したことがある</div><div style={{...big,textAlign:'center',fontSize:128,color:'#2fa36b',marginTop:10,whiteSpace:'nowrap'}}>11〜14%</div></div>
    <div style={{position:'absolute',left:1020,top:210,width:700,height:600,...card,background:'#fbf8f1',transform:`scale(${pop(f,a)})`}}><div style={{height:26,background:RED,borderRadius:'18px 18px 0 0'}}/><div style={{fontFamily:SANS,fontWeight:900,fontSize:44,color:'#1f1b24',textAlign:'center',padding:'30px 20px 0'}}>パートナー以外と<br/>したことがある（日本・男性）</div><div style={{...big,textAlign:'center',fontSize:170,color:RED,marginTop:10}}>67.9%</div></div>
    <div style={{...big,position:'absolute',left:900,top:420,width:120,textAlign:'center',fontSize:90,opacity:cl(f,a+10,a+20)}}>≠</div></>;},
37:({f,n,s1,s2})=><>
    <div style={{...lab,position:'absolute',left:0,right:0,top:50,textAlign:'center',fontSize:50}}>米国の男性・結婚中に浮気したことがある割合</div>
    <GroupBars groups={[{l:'役職が高い',items:[{v:18,c:BLUE,t:'18%'}]},{l:'男性全体',items:[{v:11,c:shade(BLUE,-0.25),t:'11%'}]},{l:'仕事がない',items:[{v:20,c:BLUE,t:'20%'}]}]} max={24} f={f} x={360} y={170} w={1200} h={560} bw={220} per={s1>0?Math.round(s1/3):20} fs={80}/>
    <div style={{position:'absolute',left:0,right:0,top:830,textAlign:'center',opacity:cl(f,s2>0?s2:n-90,(s2>0?s2:n-90)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>忙しすぎる人と暇すぎる人。ちょうどいい人に優しい統計</span></div>
    <Src t={SRC_IFS+' 2025（25〜54歳）'}/></>,
38:({f})=><Note t="日本の公的統計は見つからず" lines={['この数字はアメリカの調査','日本の既婚者だけに同じ質問をした公的な統計は、今回は確認できなかった','あくまで目安として使う']} f={f}/>,
39:({f})=><>
    <PredBoard f={f} rows={1} x={260} y={120}/>
    <div style={{position:'absolute',right:120,top:760,transform:`scale(${pop(f,24)}) rotate(-3deg)`}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>傘は まだいらない？</span></div></>,
};
function s1Safe(n:number){return Math.round(n*0.5);}
