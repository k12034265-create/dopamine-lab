// 26話 場面40〜87（第3章〜最終章）
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {P,cl,io,pop,subAt,SANS,BLUE,PINK,RED,YEL,CREAM,NAVY,GREEN,GREY,big,lab,card,chip,shade,Src,Clip,Photo,Shade,Pic,Umbrella,Note,Door,GroupBars,HBars,Stack,Calc,PredBoard,T,FPS,SEG,SEGC,DUR} from './kit26';
import {Door3D,Court3D,Scale3D,Dna3D,Rain3D} from './three26';

const SRC_MHLW='厚生労働省「人口動態統計」（社人研 人口統計資料集2026 表6-13）';
const SRC_COURT='最高裁判所「司法統計年報 家事編」令和7年 第19表';
const SRC_IFS='Institute for Family Studies（米GSSの分析、Wendy Wang）';
const Cap:React.FC<{t:string;f:number;at?:number;y?:number;fs?:number;c?:string}>=({t,f,at=8,y=110,fs=72,c='rgba(20,20,28,.85)'})=><div style={{position:'absolute',left:0,right:0,top:y,textAlign:'center',opacity:cl(f,at,at+12),transform:`scale(${0.94+0.06*cl(f,at,at+12)})`}}><span style={{...chip(c),fontSize:fs}}>{t}</span></div>;
const Title:React.FC<{t:string;y?:number;fs?:number}>=({t,y=50,fs=50})=><div style={{...lab,position:'absolute',left:0,right:0,top:y,textAlign:'center',fontSize:fs}}>{t}</div>;
const YB=[{l:'1年目',v:4.6},{l:'2年目',v:5.9},{l:'3年目',v:5.9},{l:'4年目',v:5.7},{l:'5年目',v:5.6}];
const YB50=[{l:'1年目',v:17.0},{l:'2年目',v:18.2},{l:'3年目',v:13.9},{l:'4年目',v:9.5},{l:'5年目',v:5.8}];
const YearBars:React.FC<{f:number;data:{l:string;v:number}[];max:number;ats:number[];hi?:number[];c?:string;ghost?:{l:string;v:number}[];fs?:number}>=({f,data,max,ats,hi=[],c=BLUE,ghost,fs=64})=>{const x0=200,gap=250,H=520,Y0=800;return <div style={{position:'absolute',left:0,top:0}}>
  <div style={{position:'absolute',left:x0-60,top:Y0,width:gap*5+60,height:6,background:'rgba(255,255,255,.6)'}}/>
  {data.map((d,k)=>{const g=cl(f,ats[k],ats[k]+20);const h=H*d.v/max*g;const gh=ghost?H*ghost[k].v/max:0;
    return <React.Fragment key={k}>
      {ghost&&<div style={{position:'absolute',left:x0+k*gap+110,top:Y0-gh*cl(f,ats[k]+10,ats[k]+30),width:90,height:gh*cl(f,ats[k]+10,ats[k]+30),background:shade(BLUE,-0.1),opacity:0.9,borderRadius:'10px 10px 0 0'}}/>}
      <div style={{position:'absolute',left:x0+k*gap,top:Y0-h,width:ghost?100:170,height:h,background:hi.includes(k)?YEL:c,borderRadius:'12px 12px 0 0',boxShadow:hi.includes(k)?`0 0 0 6px ${RED}`:'none'}}/>
      <div style={{...lab,position:'absolute',left:x0+k*gap-60,width:ghost?260:290,textAlign:'center',top:Y0-h-fs-14,fontSize:fs,opacity:g,whiteSpace:'nowrap'}}>{d.v.toFixed(1)}%</div>
      <div style={{position:'absolute',left:x0+k*gap-60,width:ghost?260:290,textAlign:'center',top:Y0+16,fontFamily:SANS,fontWeight:900,fontSize:42,color:hi.includes(k)?YEL:CREAM,opacity:cl(f,ats[k],ats[k]+8)}}>{d.l}</div></React.Fragment>;})}</div>;};

export const S2:Record<number,(p:P)=>JSX.Element>={
// ---------- 第3章 結婚何年目が危ないか ----------
40:({f,n})=><>
    <Door3D f={f} n={n}/>
    <div style={{position:'absolute',left:0,right:0,top:120,textAlign:'center',transform:`scale(${pop(f,2)})`}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>3つ目のネタバレ</span></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:230,textAlign:'center',fontSize:120,opacity:cl(f,10,22)}}>結婚<span style={{color:YEL}}>何年目</span>が危ない？</div></>,
41:({f,n,s1,s2})=><>
    <Clip src="calendar_v.mp4" f={f} n={n} rate={0.5} z0={1.0} z1={1.06} ox="50% 30%"/>
    <Shade o={0.35}/>
    <Cap t="有名な歌「3年目の浮気」" f={f} at={8} y={110} fs={74}/>
    <div style={{position:'absolute',left:0,right:0,top:760,textAlign:'center',opacity:cl(f,s2>0?s2:n-70,(s2>0?s2:n-70)+10),transform:`scale(${0.9+0.1*cl(f,s2>0?s2:n-70,(s2>0?s2:n-70)+10)})`}}><span style={{...chip(RED),fontSize:76}}>3年目は 本当に危ない？</span></div></>,
42:({f,n,s1,s2})=><>
    <Title t="離婚した夫婦は、結婚して何年目だったか" y={90} fs={58}/>
    <div style={{position:'absolute',left:260,top:230,width:1400,...card,background:'#fbf8f1',transform:`scale(${pop(f,4)})`}}>
      <div style={{height:28,background:'#4a7fa8',borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:62,color:'#1f1b24',padding:'30px 54px 6px'}}>厚生労働省「人口動態統計」</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#4a7fa8',padding:'4px 54px',opacity:cl(f,s1>0?s1:40,(s1>0?s1:40)+10)}}>同居期間別の離婚件数</div>
      <div style={{display:'flex',gap:14,padding:'20px 54px 44px',opacity:cl(f,s2>0?s2:80,(s2>0?s2:80)+10)}}>{['1年未満','1年','2年','3年','4年','5〜9年','10〜14年','15〜19年','20年以上'].map((t,k)=><span key={k} style={{...chip(SEGC[Math.min(4,k<5?0:k-4)],'#15131a'),fontSize:30,padding:'4px 12px'}}>{t}</span>)}</div></div>
    <Src t={SRC_MHLW}/></>,
43:({f,n,s1})=>{const v=Math.round(cl(f,4,60,0,185904));const sec=(f/FPS);return <>
    <Title t="2024年に離婚した夫婦" y={90} fs={58}/>
    <div style={{...big,position:'absolute',left:0,right:0,top:210,textAlign:'center',fontSize:260,lineHeight:1}}>{v.toLocaleString('ja-JP')}<span style={{fontSize:110}}>組</span></div>
    <div style={{position:'absolute',left:0,right:0,top:560,display:'flex',justifyContent:'center',alignItems:'center',gap:50,opacity:cl(f,s1>0?s1:80,(s1>0?s1:80)+10)}}>
      <svg width={190} height={190} viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fffdf6" stroke="#8a5f4a" strokeWidth="8"/><line x1="50" y1="50" x2="50" y2="18" stroke="#1f1b24" strokeWidth="6" strokeLinecap="round" transform={`rotate(${sec*360/2.83},50,50)`}/><line x1="50" y1="50" x2="68" y2="50" stroke="#1f1b24" strokeWidth="5" strokeLinecap="round"/></svg>
      <span style={{...chip(RED),fontSize:76}}>2分50秒に 1組</span></div>
    <Src t={SRC_MHLW}/></>;},
44:({f,n})=>{const ats=[0,1,2,3].map(k=>subAt(44,k));return <>
    <Title t="離婚した人の、結婚何年目だったか（2024年）" y={70} fs={54}/>
    <YearBars f={f} data={YB} max={7} ats={[ats[0]+4,ats[1]+4,ats[1]+14,ats[2]+4,ats[2]+14]} fs={72}/>
    <Src t={SRC_MHLW}/></>;},
45:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    <Title t="3年目は、てっぺん。でも2年目と同率" y={70} fs={54}/>
    <YearBars f={f+200} data={YB} max={7} ats={[0,0,0,0,0]} hi={[1,2]} fs={72}/>
    <div style={{position:'absolute',left:170,top:800-520*5.9/7-4,width:1250,height:0,borderTop:`6px dashed ${YEL}`,opacity:cl(f,6,18)}}/>
    <div style={{position:'absolute',left:1440,top:800-520*5.9/7-60,opacity:cl(f,10,22)}}><span style={{...chip(YEL,'#15131a'),fontSize:40}}>5.9%</span></div>
    <div style={{position:'absolute',left:0,right:0,top:135,textAlign:'center',opacity:cl(f,a,a+10)}}><span style={{...chip('rgba(20,20,28,.85)'),fontSize:46}}>4年目5.7％、5年目5.6％。ほとんど変わらない</span></div>
    <Src t={SRC_MHLW}/></>;},
46:({f,n})=>{const g=cl(f,6,34);return <>
    <Title t="山ではなく、台地" y={70} fs={62}/>
    <YearBars f={f+200} data={YB} max={7} ats={[0,0,0,0,0]} fs={72}/>
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><polyline points={`285,${800-520*4.6/7} 535,${800-520*5.9/7} 785,${800-520*5.9/7} 1035,${800-520*5.7/7} 1285,${800-520*5.6/7}`} fill="none" stroke={YEL} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1800" strokeDashoffset={1800*(1-g)}/></svg>
    <div style={{position:'absolute',left:620,top:150,opacity:cl(f,34,46)}}><span style={{...chip(YEL,'#15131a'),fontSize:56}}>2〜5年目は ほぼ同じ高さ</span></div></>;},
47:({f,n,s1})=>{const at=[8,s1>0?s1:70,(s1>0?s1:70)+14];return <>
    <Clip src="couple_back.mp4" f={f} n={n} rate={0.5} z0={1.0} z1={1.08}/>
    <Shade o={0.4} side="left"/>
    <div style={{position:'absolute',left:90,top:130}}>{[['3年目','5.9%',YEL,'当たりの席'],['2年目','5.9%','#8cc4ff','隣の席'],['4年目','5.7%','#8cc4ff','反対の隣']].map(([a,b,c,d],k)=><div key={k} style={{marginBottom:22,opacity:cl(f,at[k],at[k]+10),transform:`translateX(${(1-cl(f,at[k],at[k]+12))*-60}px)`}}><span style={{...chip(c as string,'#15131a'),fontSize:56}}>{a} {b}</span><span style={{...lab,fontSize:44,marginLeft:18}}>{d}</span></div>)}</div></>;},
48:({f,n,s1})=><>
    <Title t="1950年の離婚（結婚何年目か）" y={70} fs={54}/>
    <YearBars f={f} data={YB50} max={20} ats={[4,10,16,22,28]} hi={[1]} c={shade(BLUE,-0.15)} fs={72}/>
    <div style={{position:'absolute',right:130,top:200,transform:`scale(${pop(f,s1>0?s1:60)}) rotate(-3deg)`}}><span style={{...chip(RED),fontSize:64}}>2年目に ピーク</span></div>
    <Src t={SRC_MHLW}/></>,
49:({f,n,s1})=><>
    <Title t="1950年：結婚5年以内に別れた人" y={50} fs={54}/>
    <Stack years={['1950']} f={f} x={330} y={140} h={680} bw={380} gap={500} focus={0} fs={54}/>
    <div style={{position:'absolute',left:900,top:300,transform:`scale(${pop(f,s1>0?s1:50)})`}}><div style={{...big,fontSize:230,color:'#ff9b7a',lineHeight:1}}>64.4%</div><div style={{...lab,fontSize:72,marginTop:20}}>3人に2人</div></div>
    <Src t={SRC_MHLW}/></>,
50:({f,n,s1})=><>
    <Title t="離婚した人のうち「結婚5年以内」の割合" y={40} fs={50}/>
    <Stack years={['1950','1970','1990','2010','2024']} f={f} x={160} y={120} h={650} bw={200} gap={290} per={12} focus={0} fs={44}/>
    <div style={{position:'absolute',right:110,top:760,transform:`scale(${pop(f,s1>0?s1:70)}) rotate(-3deg)`}}><span style={{...chip(RED),fontSize:60}}>2024年 27.7％ ≒ 4人に1人</span></div>
    <Src t={SRC_MHLW}/></>,
51:({f,n,s1})=><>
    <Title t="増えたのは「20年以上」の離婚" y={40} fs={52}/>
    <Stack years={['1950','1970','1990','2010','2024']} f={f+60} x={160} y={120} h={650} bw={200} gap={290} per={0} focus={4} fs={44}/>
    <div style={{position:'absolute',right:110,top:760,opacity:cl(f,s1>0?s1:70,(s1>0?s1:70)+10)}}><span style={{...chip('#9a7ad0'),fontSize:56}}>3.5％ → 21.9％</span></div>
    <Src t={SRC_MHLW}/></>,
52:({f,n,s1})=>{const a=s1>0?s1:n/2;const sp=cl(f,a,a+40);return <>
    <Title t="「20年以上」は、何十年分をまとめた大きな箱" y={50} fs={50}/>
    <div style={{position:'absolute',left:200,top:250}}><div style={{fontFamily:SANS,fontWeight:900,fontSize:42,color:CREAM,marginBottom:12}}>結婚1〜5年目（各1年）</div>
      <div style={{display:'flex',gap:12,alignItems:'flex-end',height:360}}>{[4.6,5.9,5.9,5.7,5.6].map((v,k)=><div key={k} style={{width:100,height:360*v/22*cl(f,4+k*3,18+k*3),background:'#ff7a5a',borderRadius:'8px 8px 0 0'}}/>)}</div></div>
    <div style={{position:'absolute',left:900,top:250}}><div style={{fontFamily:SANS,fontWeight:900,fontSize:42,color:CREAM,marginBottom:12}}>20年以上（21.9％）</div>
      <div style={{position:'relative',height:360,width:760}}>
        <div style={{position:'absolute',left:0,bottom:0,width:760,height:360*(1-sp*0.97),background:'#9a7ad0',borderRadius:8,opacity:1-sp}}/>
        {Array.from({length:30},(_,k)=>{const v=21.9/30*(1.8-k*0.04);return <div key={k} style={{position:'absolute',left:k*25,bottom:0,width:19,height:360*v/22*sp,background:'#9a7ad0',borderRadius:'4px 4px 0 0'}}/>;})}</div></div>
    <div style={{position:'absolute',left:0,right:0,top:720,textAlign:'center',opacity:cl(f,a+30,a+44)}}><span style={{...chip(YEL,'#15131a'),fontSize:52}}>1年ずつに割ると、5年目までよりずっと低い</span></div>
    <Src t={SRC_MHLW}/></>;},
53:({f})=><Note t="これで全部わかるわけではない" lines={['これは「離婚した人の内訳」。離婚のしやすさそのものではない','離婚の理由は、浮気だけではない','「3年目の浮気」を完全に確かめたわけではない']} f={f}/>,
54:({f,n})=><>
    <Pic x={780} y={760} h={400} c={BLUE} o={cl(f,2,12)} s={1}/><Pic x={1140} y={760} h={390} c={PINK} female o={cl(f,6,16)}/>
    <svg style={{position:'absolute',left:810,top:230,opacity:cl(f,14,26),transform:`translateX(${cl(f,30,70)*0}px)`}} width={300} height={160} viewBox="0 0 300 160"><circle cx="100" cy="80" r="56" stroke="#e8c36a" strokeWidth="18" fill="none"/><circle cx="200" cy="80" r="56" stroke="#f3dc9c" strokeWidth="18" fill="none"/></svg>
    <div style={{...big,position:'absolute',left:0,right:0,top:60,textAlign:'center',fontSize:96,opacity:cl(f,8,20)}}>浮気で別れる夫婦は？</div></>,
// ---------- 第4章 浮気で別れる夫婦の数 ----------
55:({f})=><Door no="4つ目のネタバレ" title="浮気で別れる夫婦の数" f={f} icon="court"/>,
56:({f,n})=><>
    <Court3D f={f} n={n}/>
    <div style={{position:'absolute',left:60,top:60,opacity:cl(f,8,20)}}><span style={{...chip('rgba(20,20,28,.85)'),fontSize:54}}>最高裁判所 司法統計</span></div>
    <div style={{position:'absolute',right:60,top:150,opacity:cl(f,subAt(56,1),subAt(56,1)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:50}}>申し立ての理由は3つまで</span></div>
    <Src t={SRC_COURT}/></>,
57:({f,n,s1,s2})=>{const a=s1>0?s1:n/3,b=s2>0?s2:n*2/3;const W=1400;return <>
    <Photo src="p_gavel.jpg" f={f} n={n} dim={0.35}/><Shade o={0.55}/>
    <Title t="家庭裁判所の婚姻関係事件（2025年）" y={70} fs={52}/>
    <div style={{...big,position:'absolute',left:0,right:0,top:180,textAlign:'center',fontSize:200,lineHeight:1}}>{Math.round(cl(f,4,40,0,57491)).toLocaleString('ja-JP')}<span style={{fontSize:90}}>件</span></div>
    <div style={{position:'absolute',left:260,top:520,width:W,height:120,display:'flex',borderRadius:14,overflow:'hidden'}}>
      <div style={{width:W*15355/57491*cl(f,a,a+20),background:BLUE,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:44,color:'#fff',whiteSpace:'nowrap'}}>{f>a+10?'夫 15,355':''}</div>
      <div style={{width:W*42136/57491*cl(f,b,b+20),background:PINK,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:SANS,fontWeight:900,fontSize:60,color:'#fff',whiteSpace:'nowrap'}}>{f>b+10?'妻 42,136':''}</div></div>
    <div style={{position:'absolute',left:0,right:0,top:700,textAlign:'center',opacity:cl(f,b+16,b+28)}}><span style={{...chip(RED),fontSize:60}}>妻からの申し立てが 7割以上</span></div>
    <Src t={SRC_COURT}/></>;},
58:({f})=><>
    <Title t="夫の申し立ての理由（3つまで・％）" y={50} fs={48}/>
    <HBars rows={[{l:'性格が合わない',v:58.6,c:BLUE,hl:true},{l:'精神的に虐待する',v:21.6,c:shade(BLUE,-0.2)},{l:'異性関係',v:11.9,c:shade(BLUE,-0.2)},{l:'浪費する',v:11.6,c:shade(BLUE,-0.2)},{l:'家族親族と折り合いが悪い',v:11.0,c:shade(BLUE,-0.2)}]} f={f} x={160} y={170} w={1640} max={62} rh={140} fs={52}/>
    <Src t={SRC_COURT+'（夫15,355件）'}/></>,
59:({f,n})=><>
    <Title t="妻の申し立ての理由（3つまで・％）" y={40} fs={48}/>
    <HBars rows={[{l:'性格が合わない',v:37.1,c:PINK,hl:true,at:subAt(59,0)},{l:'生活費を渡さない',v:28.8,c:shade(PINK,-0.15),at:subAt(59,1)},{l:'精神的に虐待する',v:26.1,c:shade(PINK,-0.15),at:subAt(59,2)},{l:'暴力を振るう',v:16.7,c:shade(PINK,-0.3),at:subAt(59,3)+10},{l:'異性関係',v:12.8,c:shade(PINK,-0.3),at:subAt(59,3)+24}]} f={f} x={160} y={150} w={1640} max={42} rh={140} fs={52}/>
    <Src t={SRC_COURT+'（妻42,136件）'}/></>,
60:({f,n,s1,s2})=>{const a=s1>0?s1:n/3;return <>
    <Title t="「異性関係」＝相手の浮気を理由にした割合" y={60} fs={52}/>
    <GroupBars groups={[{l:'夫の申し立て',items:[{v:11.9,c:BLUE,t:'11.9%'}]},{l:'妻の申し立て',items:[{v:12.8,c:PINK,t:'12.8%'}]}]} max={16} f={f} x={460} y={190} w={1000} h={560} bw={280} per={a} fs={90}/>
    <Src t={SRC_COURT}/></>;},
61:({f})=><>
    {Array.from({length:8},(_,k)=><Pic key={k} x={340+k*190} y={600} h={300} c={k===3?RED:'#9aa0aa'} female={k%2===0} o={cl(f,k*3,k*3+8)} s={k===3?1+0.08*Math.sin(f/5):1}/>)}
    <div style={{...big,position:'absolute',left:0,right:0,top:110,textAlign:'center',fontSize:150}}>8組に<span style={{color:RED}}>1組</span></div>
    <div style={{position:'absolute',left:0,right:0,top:730,textAlign:'center',opacity:cl(f,20,32)}}><span style={{...chip('rgba(20,20,28,.85)'),fontSize:48}}>相手の浮気を理由に挙げた</span></div></>,
62:({f,n,s1})=><>
    <Scale3D f={f}/>
    <div style={{position:'absolute',left:200,top:170,opacity:cl(f,12,24)}}><span style={{...chip(BLUE),fontSize:62}}>性格が合わない</span></div>
    <div style={{position:'absolute',right:200,top:110,opacity:cl(f,16,28)}}><span style={{...chip(RED),fontSize:62}}>異性関係</span></div></>,
63:({f})=><Note t="家庭裁判所に持ち込んだ夫婦の話" lines={['離婚の大半を占める、話し合いだけで決める協議離婚は含まれない','理由は3つまで、申し立てた本人の言い分','だから「浮気で別れる全員」の数ではない']} f={f}/>,
64:({f,n,s1})=><>
    <Title t="いま「離婚か別居中」の人の割合（米国・結婚経験者）" y={50} fs={46}/>
    <GroupBars groups={[{l:'浮気したことがある人',items:[{v:40,c:'#ff7a5a',t:'40%'}]},{l:'浮気していない人',items:[{v:17,c:GREEN,t:'17%'}]}]} max={46} f={f} x={460} y={190} w={1000} h={560} bw={280} per={s1>0?s1:40} fs={90}/>
    <Src t={SRC_IFS+' 2018'}/></>,
65:({f,n,s1})=><>
    <Clip src="divorce_papers.mp4" f={f} n={n} rate={0.6} z0={1.0} z1={1.06} ox="50% 40%"/>
    <Shade o={0.35}/>
    <div style={{position:'absolute',left:80,top:110,opacity:cl(f,6,18)}}><span style={{...chip(RED),fontSize:80}}>離婚の確率 2倍以上</span></div>
    <div style={{position:'absolute',left:80,top:760,opacity:cl(f,s1>0?s1:100,(s1>0?s1:100)+12),transform:`scale(${0.92+0.08*cl(f,s1>0?s1:100,(s1>0?s1:100)+12)})`,transformOrigin:'0 50%'}}><span style={{...chip(GREEN,'#15131a'),fontSize:66}}>でも6割は 離婚も別居もしていない</span></div></>,
66:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    <Calc x={380} y={190} s={1.2} disp={f<a?'100':'100×11〜14%'} f={f} at={2} press={f>a-10&&f<a?13:-1}/>
    <div style={{...lab,position:'absolute',left:1000,top:150,fontSize:50,opacity:cl(f,10,20)}}>結婚経験のある 100人</div>
    {Array.from({length:100},(_,k)=>{const r=Math.floor(k/20),c=k%20;const hl=k<14;const on=hl&&f>a+k*1.2;return <Pic key={k} x={1020+c*36} y={420+r*86} h={76} c={on?YEL:'#9aa0aa'} female={k%2===0} o={cl(f,4+r,14+r)}/>;})}
    <div style={{position:'absolute',left:1000,top:720,opacity:cl(f,a+14,a+26)}}><span style={{...chip(YEL,'#15131a'),fontSize:54}}>浮気したことがある 11〜14人</span></div>
    <Src t={SRC_IFS} y={146}/></>;},
67:({f,n,s1})=>{const a=s1>0?s1:n/2;return <>
    <Calc x={380} y={190} s={1.2} disp={f<a-20?'11〜14×40%':'4〜6'} f={f+40} at={0} press={f>a-30&&f<a-18?14:-1}/>
    <div style={{...lab,position:'absolute',left:960,top:140,fontSize:40,opacity:cl(f,4,14),width:900}}>浮気したことがある人（100人あたり11〜14人）</div>
    {Array.from({length:14},(_,k)=>{const red=k<6;return <Pic key={k} x={1000+(k%7)*118} y={500+Math.floor(k/7)*230} h={200} c={f>a-10&&red?RED:YEL} female={k%2===0} o={cl(f,2+k,12+k)}/>;})}
    <div style={{position:'absolute',left:1000,top:760,opacity:cl(f,a,a+12)}}><span style={{...chip(RED),fontSize:60}}>そのうち4割 → 4〜6人</span></div></>;},
68:({f,n,s1})=><>
    <Clip src="window_woman.mp4" f={f} n={n} rate={0.7} z0={1.0} z1={1.07}/>
    <Shade o={0.35} side="left"/>
    <div style={{position:'absolute',left:90,top:150,opacity:cl(f,8,20)}}><div style={{...lab,fontSize:56}}>浮気をして、いま別れている人</div><div style={{...big,fontSize:200,color:YEL,lineHeight:1.05}}>100人中 4〜6人</div></div>
    <Cap t="多いと見るか、少ないと見るか" f={f} at={s1>0?s1:100} y={780} fs={60}/></>,
// ---------- 第5章 DNA ----------
69:({f})=><Door no="おまけのネタバレ" title="DNAが教える数字" f={f} icon="dna"/>,
70:({f,n,s1})=><>
    <Clip src="baby_finger.mp4" f={f} n={n} rate={0.7} z0={1.0} z1={1.08}/>
    <Shade o={0.3} side="bottom"/>
    <Cap t="この子は、本当に自分の子？" f={f} at={s1>0?s1-6:20} y={110} fs={72}/></>,
71:({f,n,s1})=><>
    <Title t="DNAの研究" y={80} fs={58}/>
    <div style={{position:'absolute',left:300,top:200,width:1320,...card,background:'#fbf8f1',transform:`scale(${pop(f,4)})`}}>
      <div style={{height:28,background:'#7a5ad0',borderRadius:'18px 18px 0 0'}}/>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:60,color:'#1f1b24',padding:'30px 54px 6px',lineHeight:1.35}}>Larmuseau ら（2016）</div>
      <div style={{fontFamily:SANS,fontWeight:700,fontSize:46,color:'#444',padding:'0 54px'}}>Trends in Ecology &amp; Evolution</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:56,color:'#7a5ad0',padding:'20px 54px 10px',opacity:cl(f,12,22)}}>ベルギー・ルーヴェン大学の研究チーム</div>
      <div style={{fontFamily:SANS,fontWeight:900,fontSize:52,color:'#1f1b24',padding:'0 54px 44px',opacity:cl(f,s1>0?s1:70,(s1>0?s1:70)+10)}}>父親と「遺伝的につながっていない子」の割合</div></div>
    <Src t="Larmuseau et al. (2016) Trends in Ecology & Evolution"/></>,
72:({f})=><>
    <Dna3D f={f}/>
    <div style={{position:'absolute',left:1000,top:230,opacity:cl(f,8,20)}}><div style={{...lab,fontSize:56}}>父親と遺伝的に違う子</div><div style={{...big,fontSize:260,color:YEL,lineHeight:1.05}}>1〜2%</div></div></>,
73:({f,n})=><>
    {Array.from({length:10},(_,k)=><Pic key={k} x={380+k*130} y={640} h={300} c={k===0?'#ff7a5a':'#9aa0aa'} female={k%2===0} o={cl(f,k*2,k*2+8)}/>)}
    <div style={{...big,position:'absolute',left:0,right:0,top:80,textAlign:'center',fontSize:116}}>よく聞く「10人に1人」</div>
    <svg style={{position:'absolute',left:260,top:100,opacity:cl(f,30,40)}} width={1400} height={700} viewBox="0 0 1400 700"><line x1="60" y1="170" x2="1340" y2="640" stroke={RED} strokeWidth="26" strokeLinecap="round" strokeDasharray="1600" strokeDashoffset={1600*(1-cl(f,30,50))}/></svg>
    <div style={{position:'absolute',left:0,right:0,top:760,textAlign:'center',opacity:cl(f,48,60)}}><span style={{...chip('rgba(20,20,28,.88)'),fontSize:56}}>きちんとした調査では、裏付けられなかった</span></div></>,
74:({f,n,s1})=>{const g=cl(f,6,50);return <>
    <Title t="父親が違う子の割合（歴史的にも）" y={60} fs={54}/>
    <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}>
      <line x1="300" y1="760" x2="1620" y2="760" stroke="rgba(255,255,255,.6)" strokeWidth="5"/>
      <line x1="300" y1="700" x2={300+1320*g} y2="690" stroke={YEL} strokeWidth="16" strokeLinecap="round"/></svg>
    <div style={{position:'absolute',left:260,top:790,fontFamily:SANS,fontWeight:900,fontSize:44,color:CREAM}}>昔</div><div style={{position:'absolute',left:1560,top:790,fontFamily:SANS,fontWeight:900,fontSize:44,color:CREAM}}>いま</div>
    <div style={{...lab,position:'absolute',left:720,top:560,fontSize:100,opacity:cl(f,30,42)}}>ずっと 1〜2%</div>
    <div style={{position:'absolute',left:0,right:0,top:200,textAlign:'center',opacity:cl(f,s1>0?s1:90,(s1>0?s1:90)+10)}}><span style={{...chip(GREEN,'#15131a'),fontSize:56}}>避妊の道具がなかった時代でも同じ</span></div>
    <Src t="Larmuseau et al. (2016) Trends in Ecology & Evolution"/></>;},
75:({f,n,s1})=><>
    <Title t="結婚中の浮気 vs 父親が違う子" y={60} fs={56}/>
    <GroupBars groups={[{l:'結婚中の浮気',items:[{v:12.5,c:YEL,t:'11〜14%'}]},{l:'父親が違う子',items:[{v:1.5,c:'#8cc4ff',t:'1〜2%'}]}]} max={15} f={f} x={420} y={190} w={1080} h={560} bw={280} per={s1>0?s1:50} fs={76}/>
    <Src t={SRC_IFS+'／Larmuseau et al. (2016)'}/></>,
76:({f,n})=><>
    <Clip src="father_baby.mp4" f={f} n={n} rate={0.8} z0={1.0} z1={1.08}/>
    <Shade o={0.25} side="bottom"/>
    <Cap t="お父さんは、お父さんだった" f={f} at={12} y={110} fs={78}/></>,
// ---------- 最終章 あなたの浮気予報 ----------
77:({f,n})=><>
    <Rain3D f={f} n={n}/>
    <div style={{position:'absolute',left:70,top:90,opacity:cl(f,4,16)}}><span style={{...chip('rgba(20,20,28,.85)'),fontSize:66}}>予報を出し直す</span></div></>,
78:({f,n,s1})=><><PredBoard f={f} rows={1} x={260} y={110}/>
    <div style={{position:'absolute',right:110,top:900,opacity:cl(f,s1>0?s1:100,(s1>0?s1:100)+10)}}><span style={{...chip(YEL,'#15131a'),fontSize:44}}>降水確率なら 10〜20％</span></div></>,
79:({f})=><PredBoard f={f+40} rows={2} x={260} y={110} at={0}/>,
80:({f})=><PredBoard f={f+40} rows={3} x={260} y={110} at={0}/>,
81:({f})=><PredBoard f={f+40} rows={4} x={260} y={110} at={0}/>,
82:({f,n,s1})=><>
    <Clip src="umbrella_walk.mp4" f={f} n={n} rate={0.6} z0={1.0} z1={1.08} ox="50% 60%"/>
    <Shade o={0.35}/>
    <div style={{position:'absolute',left:90,top:110,opacity:cl(f,6,18)}}><div style={{...lab,fontSize:58}}>降水確率</div><div style={{...big,fontSize:200,color:'#8cc4ff',lineHeight:1.05}}>10〜20%</div></div>
    <Cap t="折りたたみ傘は、カバンに入れておく" f={f} at={s1>0?s1+30:120} y={800} fs={58}/></>,
83:({f,n,s1})=><>
    <Photo src="p_umbrella.jpg" f={f} n={n} dim={0.4}/><Shade o={0.5}/>
    <svg style={{position:'absolute',left:360,top:150}} width={1200} height={560} viewBox="0 0 600 280"><g fill="#f4f6fa" opacity={cl(f,2,14)}><ellipse cx="300" cy="170" rx="260" ry="90"/><circle cx="170" cy="130" r="90"/><circle cx="300" cy="90" r="110"/><circle cx="430" cy="130" r="90"/></g></svg>
    <div style={{...big,position:'absolute',left:0,right:0,top:290,textAlign:'center',fontSize:180,color:RED,opacity:cl(f,10,22),WebkitTextStroke:'12px #fff'}}>67.9%</div>
    <div style={{position:'absolute',left:0,right:0,top:760,textAlign:'center',opacity:cl(f,s1>0?s1:70,(s1>0?s1:70)+10)}}><span style={{...chip('rgba(20,20,28,.88)'),fontSize:56}}>降水確率ではなく、雲を全部数えた数字</span></div></>,
84:({f,n,s1,s2,s3})=>{const a=s2>0?s2:n/2,b=s3>0?s3:n*2/3;return <>
    <AbsoluteFill style={{filter:'brightness(1.1)'}}><Clip src="phone_msg.mp4" f={f} n={n} rate={0.7} z0={1.04} z1={1.12} ox="40% 45%"/></AbsoluteFill>
    <Shade o={0.55}/>
    <div style={{position:'absolute',left:0,right:0,top:110,textAlign:'center',opacity:cl(f,4,14)}}><span style={{...chip('rgba(20,20,28,.85)'),fontSize:60}}>男性の何割が、パートナー以外と？</span></div>
    <div style={{...big,position:'absolute',left:0,right:0,top:300,textAlign:'center',fontSize:260,color:YEL,lineHeight:1,opacity:cl(f,a-10,a+4)}}>67.9%</div>
    <div style={{position:'absolute',left:0,right:0,top:660,textAlign:'center',transform:`scale(${pop(f,b)}) rotate(-3deg)`}}><span style={{...chip(RED),fontSize:92}}>でも「浮気率」ではなかった</span></div></>;},
85:({f,n,s1,s2})=>{const a=s1>0?s1:n/3,b=s2>0?s2:n*2/3;return <>
    <div style={{...big,position:'absolute',left:0,right:0,top:90,textAlign:'center',fontSize:96}}>浮気の数字は、聞き方しだい</div>
    <div style={{position:'absolute',left:240,top:280,width:620,height:430,...card,background:'#fbf8f1',transform:`scale(${pop(f,a)})`}}><div style={{height:24,background:GREEN,borderRadius:'18px 18px 0 0'}}/><div style={{...big,textAlign:'center',fontSize:200,color:'#2fa36b',marginTop:50}}>10%</div><div style={{fontFamily:SANS,fontWeight:900,fontSize:42,color:'#333',textAlign:'center'}}>結婚中に浮気した</div></div>
    <div style={{position:'absolute',left:1060,top:280,width:620,height:430,...card,background:'#fbf8f1',transform:`scale(${pop(f,a+14)})`}}><div style={{height:24,background:RED,borderRadius:'18px 18px 0 0'}}/><div style={{...big,textAlign:'center',fontSize:200,color:RED,marginTop:50}}>68%</div><div style={{fontFamily:SANS,fontWeight:900,fontSize:42,color:'#333',textAlign:'center'}}>パートナー以外と</div></div>
    <div style={{position:'absolute',left:0,right:0,top:790,textAlign:'center',opacity:cl(f,b,b+12)}}><span style={{...chip(YEL,'#15131a'),fontSize:66}}>まず、質問文を見よう</span></div></>;},
86:({f,n,s1})=><>
    <div style={{...big,position:'absolute',left:0,right:0,top:90,textAlign:'center',fontSize:96}}>聞いたことのある「浮気率」は？</div>
    <div style={{position:'absolute',left:380,top:290,width:1160,...card,background:'#fff',padding:'30px 40px',transform:`scale(${pop(f,6)})`}}>
      <div style={{display:'flex',alignItems:'center',gap:20}}><div style={{width:70,height:70,borderRadius:'50%',background:'#d9d2c3'}}/><div style={{fontFamily:SANS,fontWeight:700,fontSize:36,color:'#666'}}>コメントを追加…</div></div>
      <div style={{marginTop:30,fontFamily:SANS,fontWeight:900,fontSize:110,color:'#1f1b24',minHeight:140}}>{'「ほぼ半分」？'.slice(0,Math.floor(cl(f,24,70)*8))}<span style={{opacity:Math.floor(f/8)%2}}>|</span></div></div>
    <div style={{position:'absolute',left:0,right:0,top:740,textAlign:'center',opacity:cl(f,s1>0?s1:110,(s1>0?s1:110)+10)}}><span style={{...chip(RED),fontSize:56}}>コメントで教えてください</span></div></>,
87:({f,n})=><>
    <Photo src="p_tokyo_alley.jpg" f={f} n={n} dim={0.3}/><Shade o={0.55}/>
    <div style={{...big,position:'absolute',left:0,right:0,top:200,textAlign:'center',fontSize:130,transform:`scale(${pop(f,4)})`}}>世界のネタバレ</div>
    <div style={{position:'absolute',left:0,right:0,top:440,textAlign:'center',opacity:cl(f,14,26)}}><span style={{...chip(YEL,'#15131a'),fontSize:62}}>「なんとなく」の正体を、データでネタバレ</span></div>
    <div style={{position:'absolute',left:0,right:0,top:620,textAlign:'center',opacity:cl(f,30,42),display:'flex',justifyContent:'center',gap:30}}><span style={{...chip(RED),fontSize:56}}>チャンネル登録</span><span style={{...chip('#fff','#15131a'),fontSize:56}}>高評価</span></div>
    <div style={{position:'absolute',right:50,bottom:150,fontFamily:SANS,fontWeight:500,fontSize:22,color:'rgba(255,255,255,.8)'}}>音声：VOICEVOX:青山龍星</div></>,
};
