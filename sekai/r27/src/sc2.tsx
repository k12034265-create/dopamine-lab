// 27話 伝票④〜最後（場面49〜84）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {P,cl,io,pop,subAt,SANS,BLUE,PINK,RED,YEL,CREAM,NAVY,GREEN,GREY,big,lab,card,chip,shade,Src,Clip,Photo,Shade,Pic,GroupBars,Note} from './kit26';
import {Slip,Hud27,SRC_MY,Choices} from './sc0';
import {Door27,Survey,LBLUE,LPINK,DBLUE,DPINK,SRC_CAO} from './sc1';
import {Table3D,CoinTable3D,Scale3D} from './three27';

const SRC_W='厚生労働省「令和7年 賃金構造基本統計調査」一般労働者の所定内給与（月額）';
const SRC_US='Lever, Frederick & Hertz (2015) SAGE Open（米国 1万7000人以上）';
const AG=['20〜24','25〜29','30〜34','35〜39','40〜44','45〜49','50〜54','55〜59'];
const WM=[245.7,288.0,330.4,366.2,398.2,420.7,437.5,445.6], WF=[239.6,268.8,283.2,292.4,303.6,305.7,305.4,305.7];
const yen=(v:number)=>Math.round(v*10)/10;
const Cap:React.FC<{t:React.ReactNode;f:number;at?:number;y?:number;fs?:number;c?:string;fg?:string}>=({t,f,at=6,y=60,fs=56,c='rgba(20,20,28,.85)',fg='#fff'})=><div style={{position:'absolute',left:0,right:0,top:y,textAlign:'center',opacity:cl(f,at,at+12),transform:`scale(${0.94+0.06*cl(f,at,at+12)})`}}><span style={{...chip(c,fg),fontSize:fs}}>{t}</span></div>;

// 給料袋（高さ＝金額）
const Env:React.FC<{f:number;x:number;v:number;max:number;c:string;t:string;at:number;H?:number}>=({f,x,v,max,c,t,at,H=520})=>{const g=cl(f,at,at+22);const h=H*v/max*g;return <>
  <div style={{position:'absolute',left:x,top:790-h,width:300,height:h,background:'#f3e7c9',borderRadius:14,border:`8px solid ${c}`,overflow:'hidden'}}>
    <div style={{textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:46,color:'#5a4a2a',marginTop:18}}>給料</div></div>
  <div style={{...big,position:'absolute',left:x-100,width:500,textAlign:'center',top:790-h-110,fontSize:78,color:c===BLUE?LBLUE:LPINK,opacity:g}}>{(v*g/10).toFixed(2)}<span style={{fontSize:46}}>万円</span></div>
  <div style={{position:'absolute',left:x,width:300,textAlign:'center',top:810}}><span style={{...chip(c),fontSize:38}}>{t}</span></div></>;};
const WagePair:React.FC<{f:number;k:number;at?:number;diff:string;age:string}>=({f,k,at=4,diff,age})=><>
  <Cap t={`${age}歳　毎月の給料（フルタイム）`} f={f} at={0} y={40}/>
  <Env f={f} x={560} v={WM[k]} max={460} c={BLUE} t="男性" at={at}/><Env f={f} x={1060} v={WF[k]} max={460} c={PINK} t="女性" at={at+6}/>
  <div style={{position:'absolute',left:1420,top:300,transform:`scale(${pop(f,at+28)}) rotate(-4deg)`}}><span style={{...chip(RED),fontSize:58}}>差 {diff}</span></div>
  <Src t={SRC_W}/></>;

// 割合バー（大）
const BigSplit:React.FC<{f:number;m:number;m0?:number;at?:number;y?:number;label?:string}>=({f,m,m0,at=0,y=380,label})=>{const mm=m0===undefined?m:m0+(m-m0)*cl(f,at,at+20);return <div style={{position:'absolute',left:200,top:y,width:1520}}>
  {label&&<div style={{...lab,fontSize:50,marginBottom:20,textAlign:'center'}}>{label}</div>}
  <div style={{height:150,borderRadius:75,overflow:'hidden',display:'flex',boxShadow:'0 10px 0 rgba(0,0,0,.25)'}}>
    <div style={{width:`${mm}%`,background:BLUE,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:80,color:'#fff'}}>男 {Math.round(mm)}</div>
    <div style={{flex:1,background:PINK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:80,color:'#fff'}}>女 {100-Math.round(mm)}</div></div>
  <div style={{position:'absolute',left:'50%',top:label?60:-30,width:6,height:210,background:YEL,transform:'translateX(-3px)'}}/></div>;};

// 1万円の割り方（3D上の数字）
const Yen:React.FC<{f:number;m:number;age:string;at?:number}>=({f,m,age,at=6})=><>
  <div style={{position:'absolute',left:0,right:0,top:40,textAlign:'center',opacity:cl(f,0,10)}}><span style={{...chip('rgba(20,20,28,.8)'),fontSize:50}}>{age}　1万円を給料の比で割ると</span></div>
  <div style={{position:'absolute',left:70,top:660,opacity:cl(f,at,at+10)}}><div style={{...lab,fontSize:44}}>男性</div><div style={{...big,fontSize:110,color:LBLUE}}>{(m*100).toLocaleString()}<span style={{fontSize:60}}>円</span></div></div>
  <div style={{position:'absolute',right:70,top:660,textAlign:'right',opacity:cl(f,at+4,at+14)}}><div style={{...lab,fontSize:44}}>女性</div><div style={{...big,fontSize:110,color:LPINK}}>{((100-m)*100).toLocaleString()}<span style={{fontSize:60}}>円</span></div></div></>;

// 賃金カーブ
const Curve:React.FC<{f:number;at?:number;show?:number;x?:number;y?:number;w?:number;h?:number}>=({f,at=4,show=8,x=260,y=200,w=1400,h=600})=>{const max=460,min=200;const X=(k:number)=>x+k*w/7;const Y=(v:number)=>y+h-(v-min)/(max-min)*h;const g=cl(f,at,at+40);
  const path=(arr:number[])=>arr.slice(0,show).map((v,k)=>`${k?'L':'M'} ${X(k)} ${Y(v)}`).join(' ');
  return <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}>
    <line x1={x} y1={y+h} x2={x+w} y2={y+h} stroke="rgba(255,255,255,.6)" strokeWidth={4}/>
    {[250,300,350,400,450].map(v=><g key={v}><line x1={x} y1={Y(v)} x2={x+w} y2={Y(v)} stroke="rgba(255,255,255,.12)" strokeWidth={2}/><text x={x-20} y={Y(v)+12} textAnchor="end" fontFamily="Noto Sans CJK JP" fontWeight={700} fontSize={30} fill={CREAM}>{v/10}万</text></g>)}
    {AG.map((a,k)=><text key={k} x={X(k)} y={y+h+46} textAnchor="middle" fontFamily="Noto Sans CJK JP" fontWeight={900} fontSize={30} fill={CREAM}>{a}</text>)}
    <path d={path(WM)} stroke={BLUE} strokeWidth={12} fill="none" strokeDasharray={3000} strokeDashoffset={3000*(1-g)} strokeLinecap="round"/>
    <path d={path(WF)} stroke={PINK} strokeWidth={12} fill="none" strokeDasharray={3000} strokeDashoffset={3000*(1-g)} strokeLinecap="round"/>
    {g>0.95&&<><text x={X(7)+20} y={Y(WM[7])+10} fontFamily="Noto Sans CJK JP" fontWeight={900} fontSize={40} fill={LBLUE}>男性</text><text x={X(7)+20} y={Y(WF[7])+10} fontFamily="Noto Sans CJK JP" fontWeight={900} fontSize={40} fill={LPINK}>女性</text></>}
  </svg>;};

// 2本の線（給料の差と「払うべき」）
const DEC=['20代','30代','40代','50代'];const GAP=[12.7,60.5,104.8,136.0];const SHOULD=[28.9,30.2,32.6,38.3];
const Twin:React.FC<{f:number;at2:number}>=({f,at2})=>{const x=320,w=1260,y=230,h=520;const X=(k:number)=>x+k*w/3;
  const Ya=(v:number)=>y+h-v/150*h, Yb=(v:number)=>y+h-(v-26)/14*h;const g1=cl(f,4,34),g2=cl(f,at2,at2+30);
  return <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}>
    <line x1={x-40} y1={y+h} x2={x+w+40} y2={y+h} stroke="rgba(255,255,255,.6)" strokeWidth={4}/>
    {DEC.map((d,k)=><text key={k} x={X(k)} y={y+h+52} textAnchor="middle" fontFamily="Noto Sans CJK JP" fontWeight={900} fontSize={40} fill={CREAM}>{d}</text>)}
    <path d={GAP.map((v,k)=>`${k?'L':'M'} ${X(k)} ${Ya(v)}`).join(' ')} stroke={YEL} strokeWidth={12} fill="none" strokeDasharray={2000} strokeDashoffset={2000*(1-g1)} strokeLinecap="round"/>
    {GAP.map((v,k)=>g1>k/3?<circle key={k} cx={X(k)} cy={Ya(v)} r={14} fill={YEL}/>:null)}
    <path d={SHOULD.map((v,k)=>`${k?'L':'M'} ${X(k)} ${Yb(v)}`).join(' ')} stroke={BLUE} strokeWidth={12} fill="none" strokeDasharray={2000} strokeDashoffset={2000*(1-g2)} strokeLinecap="round"/>
    {SHOULD.map((v,k)=>g2>k/3?<circle key={k} cx={X(k)} cy={Yb(v)} r={14} fill={BLUE}/>:null)}
  </svg>;};
const TwinLegend:React.FC<{f:number;at2:number}>=({f,at2})=><div style={{position:'absolute',left:0,right:0,top:60,display:'flex',justifyContent:'center',gap:30}}>
  <span style={{...chip(YEL,'#15131a'),fontSize:40,opacity:cl(f,0,10)}}>男女の給料の差（月）</span>
  <span style={{...chip(BLUE),fontSize:40,opacity:cl(f,at2,at2+10)}}>「男が払うべき」と思う男性</span></div>;

const BigPct:React.FC<{f:number;v:number;t:React.ReactNode;c?:string;at?:number;sub?:string}>=({f,v,t,c=LBLUE,at=4,sub})=><>
  <div style={{...big,position:'absolute',left:0,right:0,top:220,textAlign:'center',fontSize:300,color:c,lineHeight:1}}>{Math.round(cl(f,at,at+24,0,v))}<span style={{fontSize:150}}>%</span></div>
  <div style={{position:'absolute',left:0,right:0,top:580,textAlign:'center',opacity:cl(f,at+10,at+20)}}><span style={{...lab,fontSize:66}}>{t}</span></div>
  {sub&&<div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',opacity:cl(f,at+16,at+26)}}><span style={{...chip('rgba(20,20,28,.8)'),fontSize:40}}>{sub}</span></div>}
  <Src t={SRC_US}/></>;

export const S2:Record<number,(p:P)=>JSX.Element>={
// ---------- 伝票④ ----------
49:({f})=><><Door27 no="伝票④" title="年収で割り勘すると" f={f}/><Hud27 f={f}/></>,
50:({f,n})=><>
    <Clip src="office.mp4" f={f} n={n} rate={0.75} z0={1.02} z1={1.08}/><Shade o={0.55}/>
    <Survey f={f} who="厚生労働省 賃金構造基本統計調査（2025年）" rows={[['だれの','フルタイムで働く人'],['何を','毎月の給料（残業代などを除く）'],['くらべ方','男女 × 年齢']]} y={190} c="#2f6a5a"/></>,
51:({f})=><WagePair f={f} k={0} diff="6,100円" age="20〜24"/>,
52:({f})=><WagePair f={f} k={2} diff="約5万円" age="30〜34"/>,
53:({f})=><WagePair f={f} k={7} diff="約14万円" age="55〜59"/>,
54:({f,s1,n})=><>
    <Cap t="年齢ごとの毎月の給料（フルタイム）" f={f} at={0} y={40}/>
    <Curve f={f} at={4}/>
    <div style={{position:'absolute',left:1080,top:620,opacity:cl(f,s1>0?s1-10:n/2,(s1>0?s1:n/2))}}><span style={{...chip(PINK),fontSize:40}}>女性は40代半ばで頭打ち</span></div>
    <div style={{position:'absolute',left:900,top:200,opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><span style={{...chip(BLUE),fontSize:40}}>男性は50代後半まで上がる</span></div>
    <Src t={SRC_W}/></>,
55:({f,n})=><>
    <CoinTable3D f={f} n={n} m={50}/>
    <div style={{position:'absolute',left:0,right:0,top:50,textAlign:'center',opacity:cl(f,0,10)}}><span style={{...chip('rgba(20,20,28,.8)'),fontSize:54}}>1万円のディナーを 給料の比率で割る</span></div></>,
56:({f,n})=><><CoinTable3D f={f} n={n} m={50.6} m0={50}/><Yen f={f} m={50.6} age="20代前半"/><div style={{position:'absolute',left:0,right:0,top:820,textAlign:'center',opacity:cl(f,30,40)}}><span style={{...chip(YEL,'#15131a'),fontSize:48}}>ほぼ きっちり半分</span></div><Src t={SRC_W+'から計算'}/></>,
57:({f,n})=><><CoinTable3D f={f} n={n} m={53.8} m0={50.6}/><Yen f={f} m={53.8} age="30代前半"/><Src t={SRC_W+'から計算'}/></>,
58:({f,n,s1})=><><CoinTable3D f={f} n={n} m={59.3} m0={53.8}/><Yen f={f} m={59.3} age="50代後半"/><div style={{position:'absolute',left:0,right:0,top:130,textAlign:'center',opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><span style={{...chip(RED),fontSize:48}}>ここで初めて「男が多め」に理屈が立つ</span></div><Src t={SRC_W+'から計算'}/></>,
59:({f,s1,n})=>{const a2=s1>0?s1:n/2;return <><TwinLegend f={f} at2={a2}/><Twin f={f} at2={a2}/><Src t="厚生労働省 賃金構造基本統計調査 2025・内閣府 令和4年度 調査から作図（20〜50代）"/></>;},
60:({f,n})=><><TwinLegend f={f} at2={-40}/><Twin f={f} at2={-40}/>
    <div style={{position:'absolute',left:1250,top:170,transform:`scale(${pop(f,10)}) rotate(-3deg)`}}><span style={{...chip(RED),fontSize:50}}>同じ形</span></div>
    <div style={{position:'absolute',left:0,right:0,top:850,textAlign:'center',opacity:cl(f,20,32)}}><span style={{...lab,fontSize:48}}>思い込みは 給料の差を映していた？</span></div></>,
61:({f,n,s1})=><>
    <Photo src="ph_shibuya.jpg" f={f} n={n} dim={0.25} op="50% 30%"/><Shade o={0.55} side="left"/>
    <div style={{position:'absolute',left:90,top:170,opacity:cl(f,4,14)}}><span style={{...chip(YEL,'#15131a'),fontSize:48}}>20代</span>
      <div style={{...big,fontSize:96,marginTop:20}}>給料は<span style={{color:YEL}}>ほぼ同じ</span></div></div>
    <div style={{position:'absolute',left:90,top:520,opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><div style={{...lab,fontSize:52}}>それでも「払うべき」と思う男性</div><div style={{...big,fontSize:140,color:LBLUE}}>28.9%</div></div></>,
62:({f,n})=><>
    <Clip src="couplewalk.mp4" f={f} n={n} rate={0.8} z0={1.02} z1={1.08}/><Shade o={0.3}/>
    <Cap t="思い込みだけが 少し遅れてついてくる" f={f} at={10} y={100} fs={58}/></>,
63:({f})=><><Note t="ここで見たのはフルタイムの給料" lines={['パートや、働いていない人は入っていない','入れると、男女の差はもっと大きくなる']} f={f} at={2}/><Src t={SRC_W}/></>,
// ---------- 伝票⑤ ----------
64:({f})=><><Door27 no="伝票⑤" title="物価高とアメリカの本音" f={f}/><Hud27 f={f}/></>,
65:({f,n})=><>
    <Clip src="cashier.mp4" f={f} n={n} rate={0.8} z0={1.02} z1={1.08}/><Shade o={0.5}/>
    <QCard27 f={f}/></>,
66:({f})=><>
    <Cap t="デート代で 物価高の負担を感じる男性" f={f} at={0} y={40}/>
    <GroupBars f={f} x={260} y={250} w={1400} h={560} bw={170} max={60} at={6} per={6} groups={['10代','20代','30代','40代','50代'].map((a,k)=>({l:a,items:[{v:[50.4,48.5,41.9,39.9,33.8][k],c:k<2?BLUE:DBLUE,t:[50.4,48.5,41.9,39.9,33.8][k]+'%'}]}))} fs={54}/>
    <Src t={SRC_MY+'。とても＋やや感じる'}/></>,
67:({f,n,s1})=><>
    <Photo src="ph_sale.jpg" f={f} n={n} dim={0.35}/><Shade o={0.55}/>
    <div style={{position:'absolute',left:0,right:0,top:240,textAlign:'center',opacity:cl(f,4,14)}}><span style={{...big,fontSize:110}}>若い男性ほど <span style={{color:YEL}}>きつい</span></span></div>
    <div style={{position:'absolute',left:0,right:0,top:500,textAlign:'center',opacity:cl(f,s1>0?s1:n/2,(s1>0?s1:n/2)+10)}}><span style={{...lab,fontSize:62}}>給料が一番低い世代が 一番重さを感じている</span></div></>,
68:({f,n})=><>
    <Scale3D f={f} n={n}/>
    <div style={{position:'absolute',left:120,top:40,width:600,textAlign:'center',opacity:cl(f,4,14)}}><div style={{...lab,fontSize:46}}>「男が払うべき」</div><div style={{...big,fontSize:92,color:'#bfe6c4'}}>20代 28.9%</div><div style={{...lab,fontSize:36}}>（全年代で一番低い）</div></div>
    <div style={{position:'absolute',right:120,top:40,width:600,textAlign:'center',opacity:cl(f,14,24)}}><div style={{...lab,fontSize:46}}>物価高の負担</div><div style={{...big,fontSize:92,color:YEL}}>20代 48.5%</div></div>
    <Src t="内閣府 令和4年度・明治安田総合研究所 2026年"/></>,
69:({f,n})=><>
    <Clip src="usdinner.mp4" f={f} n={n} rate={0.8} z0={1.02} z1={1.08}/><Shade o={0.55}/>
    <Survey f={f} who="アメリカの研究（2015年）" rows={[['だれが','チャップマン大学などの研究者'],['何人','1万7000人以上'],['テーマ','デート代は誰が払う？']]} y={190} c="#3a4f8a"/></>,
70:({f})=><BigPct f={f} v={84} t="男性「費用の大半は 男が払っている」" sub="付き合ってしばらくたっても"/>,
71:({f})=><BigPct f={f} v={64} t="男性「女性も 払うべきだ」"/>,
72:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    <Pic x={700} y={900} h={600} c={PINK} female/>
    <div style={{position:'absolute',left:860,top:260,...card,padding:'22px 40px',fontFamily:SANS,fontWeight:900,fontSize:64,color:'#1f1b24',transform:`scale(${pop(f,4)})`}}>私も払うよ</div>
    <div style={{...big,position:'absolute',left:1300,top:240,fontSize:110,color:LPINK,opacity:cl(f,8,18)}}>57%</div>
    <div style={{position:'absolute',left:860,top:520,opacity:cl(f,a,a+12),transform:`scale(${pop(f,a)})`}}>
      <div style={{background:'rgba(255,255,255,.92)',borderRadius:60,padding:'22px 44px',fontFamily:SANS,fontWeight:900,fontSize:58,color:'#5a5a6a'}}>（できれば断ってほしい…）</div>
      {[0,1].map(k=><div key={k} style={{position:'absolute',left:-30-k*40,top:110+k*40,width:40-k*14,height:40-k*14,borderRadius:'50%',background:'rgba(255,255,255,.92)'}}/>)}</div>
    <div style={{...big,position:'absolute',left:1500,top:640,fontSize:110,color:YEL,opacity:cl(f,a+8,a+18)}}>39%</div>
    <Src t={SRC_US+'。39%は女性全体に占める割合'}/></>;},
73:({f,n})=><>
    <Clip src="cardpay.mp4" f={f} n={n} rate={0.8} z0={1.02} z1={1.1}/><Shade o={0.35}/>
    <Cap t="2人で演じる 小さなお芝居" f={f} at={8} y={110} fs={66}/></>,
74:({f,n,s1})=><BigPct f={f} v={44} t="男性「ずっと払わない女性とは デートをやめる」" sub="お芝居にも 上演回数の限界"/>,
// ---------- 最後の伝票 ----------
75:({f})=><><Door27 no="最後の伝票" title="あなたの割り方" f={f}/><Hud27 f={f}/></>,
76:({f})=>{const ts=[0,1,2,3,4].map(k=>subAt(76,k));let sel=-1;for(let k=1;k<5;k++)if(f>=ts[k])sel=k-1;return <><Cap t="最初の質問" f={f} at={0} y={70}/><Choices f={f} at={-30} y={240} sel={sel}/></>;},
77:({f})=><><Cap t="数字だけで決めるなら" f={f} at={0} y={70}/><Choices f={f} at={-30} y={240} sel={f>10?3:-1}/>
    <div style={{position:'absolute',left:1330,top:760,transform:`scale(${pop(f,16)})`}}><span style={{...chip(RED),fontSize:50}}>一番公平</span></div></>,
78:({f})=><><BigSplit f={f} m={50} m0={50.6} at={14} label="20代なら"/><div style={{position:'absolute',left:0,right:0,top:660,textAlign:'center',opacity:cl(f,30,40)}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>＝ ほぼ半分</span></div><Src t={SRC_W+'から計算'}/></>,
79:({f})=>{const R=[['20代','51 : 49'],['30代','55 : 45'],['40代','57 : 43'],['50代','59 : 41']];return <>
    <Cap t="給料の差から見た あなたの公平な割合（男：女）" f={f} at={0} y={40} fs={48}/>
    <div style={{position:'absolute',left:460,top:170,width:1000}}>{R.map((r,k)=><div key={k} style={{display:'flex',alignItems:'center',marginBottom:26,...card,padding:'20px 50px',transform:`scale(${pop(f,6+k*8)})`}}>
      <div style={{width:260,fontFamily:SANS,fontWeight:900,fontSize:70,color:'#1f1b24'}}>{r[0]}</div>
      <div style={{flex:1,height:60,borderRadius:30,overflow:'hidden',display:'flex',marginRight:40}}><div style={{width:`${+r[1].split(':')[0]}%`,background:BLUE}}/><div style={{flex:1,background:PINK}}/></div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:70,color:'#1f1b24',width:260,textAlign:'right'}}>{r[1]}</div></div>)}</div>
    <Hud27 f={f} m={51}/>
    <Src t={SRC_W+'。各年代の前半と後半の平均から計算'}/></>;},
80:({f,n})=><>
    <Clip src="smile.mp4" f={f} n={n} rate={0.8} z0={1.02} z1={1.08}/><Shade o={0.3}/>
    <Cap t="おごるのが楽しい人も　おごられるのがうれしい人も" f={f} at={10} y={100} fs={50}/></>,
81:({f,n})=><>
    <Table3D f={f} n={n}/>
    <div style={{position:'absolute',left:70,top:70,opacity:cl(f,4,16)}}><div style={{...big,fontSize:120,color:LBLUE}}>68%</div><div style={{...lab,fontSize:46}}>多めに払いたい</div></div>
    <div style={{position:'absolute',right:70,top:70,textAlign:'right',opacity:cl(f,10,22)}}><div style={{...big,fontSize:120,color:LPINK}}>68%</div><div style={{...lab,fontSize:46}}>半々がいい</div></div></>,
82:({f,s1,s2,s3})=>{const L=[{t:'「男が払うべき」は',at:0,c:'#fff'},{t:'女性の要求ではなく',at:s1>0?s1:60,c:LPINK},{t:'男性の側に 強く残っていた',at:s2>0?s2:150,c:LBLUE},{t:'その強さは 給料の差に似ていた',at:s3>0?s3:260,c:YEL}];return <>
    <div style={{position:'absolute',left:0,right:0,top:50,textAlign:'center',opacity:cl(f,0,10)}}><span style={{...chip(RED),fontSize:50}}>今日のネタバレ</span></div>
    {L.map((l,k)=><div key={k} style={{...big,position:'absolute',left:0,right:0,top:180+k*170,textAlign:'center',fontSize:92,color:l.c,opacity:cl(f,l.at,l.at+10),transform:`translateY(${(1-cl(f,l.at,l.at+12))*20}px)`}}>{l.t}</div>)}</>;},
83:({f,n,s1})=><>
    <Photo src="ph_food.jpg" f={f} n={n} dim={0.4}/><Shade o={0.5}/>
    <div style={{position:'absolute',left:310,top:170,width:1300,...card,padding:'40px 60px',transform:`scale(${pop(f,4)})`}}>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:62,color:'#1f1b24'}}>コメントで教えてください</div>
      <div style={{fontFamily:SANS,fontWeight:700,fontSize:46,color:'#444',marginTop:20,lineHeight:1.6}}>・最初に選んだのは A〜D のどれ？<br/>・あなたの年代と、いつもの割り方</div>
      <div style={{display:'flex',gap:20,marginTop:30}}>{['A 全部男','B 男が多め','C 半分','D 年収で'].map((t,k)=><span key={k} style={{...chip([DBLUE,BLUE,'#8a63c9',GREEN][k]),fontSize:38,transform:`scale(${pop(f,14+k*5)})`}}>{t}</span>)}</div></div></>,
84:({f,s1,s2})=><>
    <div style={{position:'absolute',left:0,top:0}}><Slip x={810} y={130} s={0.8} rot={Math.sin(f/14)*3}/></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:520,textAlign:'center',fontSize:100,opacity:cl(f,4,14)}}>今日の伝票は ここまで</div>
    <div style={{position:'absolute',left:0,right:0,top:720,display:'flex',justifyContent:'center',gap:40,opacity:cl(f,s1>0?s1:60,(s1>0?s1:60)+10)}}>
      <span style={{...chip(RED),fontSize:56}}>チャンネル登録</span><span style={{...chip(BLUE),fontSize:56}}>高評価</span></div></>,
};

function QCard27({f}:{f:number}){return <div style={{position:'absolute',left:360,top:240,width:1200,...card,transform:`scale(${pop(f,4)})`}}>
  <div style={{background:'#8a3a2a',borderRadius:'18px 18px 0 0',padding:'18px 44px',fontFamily:SANS,fontWeight:900,fontSize:46,color:'#fff'}}>明治安田総合研究所の同じ調査</div>
  <div style={{padding:'30px 44px 40px',fontFamily:SANS,fontWeight:900,fontSize:62,color:'#1f1b24',lineHeight:1.4}}>デートの支払いで<br/><span style={{color:'#c23a2e'}}>物価高（インフレ）</span>による<br/>負担増を感じますか？</div></div>;}
