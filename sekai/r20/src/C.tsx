// 20話 共通部品：字幕・章ラベル・出典・2Dの部品・20話用の3Dセット
import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate,Easing,OffthreadVideo,Img,staticFile} from 'remotion';
import * as K from './DKit';
import * as Q from './DKit2';
import tl from './tl.json';
export const {D}=K;
export const SANS='"Noto Sans CJK JP","Hiragino Sans",sans-serif';
export const SERIF='"Noto Serif CJK JP","Hiragino Mincho ProN",serif';
export const RED='#ff4b44', YEL='#ffd25a', CREAM='#f3ede2', GRN='#5fd08a';
export const cl=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
export const lin=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
// ポンと出る（0→1.1→1）
export const pop=(f:number,at:number)=>interpolate(f,[at,at+7,at+12],[0,1.12,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
// 字幕の何文目が始まるフレーム（セリフに合わせて出すため）
export const subAt=(i:number,k:number)=>Math.round(((tl as any)[i].subs[Math.min(k,(tl as any)[i].subs.length-1)]?.[0]??0)*30);
export const num:any={fontFamily:SERIF,fontWeight:900,color:'#fff',WebkitTextStroke:'10px #1a1410',paintOrder:'stroke fill',textShadow:'0 8px 0 rgba(0,0,0,.25)'};
export const lab:any={fontFamily:SANS,fontWeight:900,color:'#fff',WebkitTextStroke:'7px #1a1410',paintOrder:'stroke fill'};

// ---------- 背景（2D用の黒） ----------
export const Dark:React.FC<any>=({children,c='#1b1c24'})=><AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 42%, ${c} 0%, #0b0b0f 78%)`}}>{children}</AbsoluteFill>;

// ---------- 字幕・章・出典 ----------
const wrap=(s:string)=>{if(s.length<=30)return [s];let m=Math.floor(s.length/2),b=-1;for(let d=0;d<14&&b<0;d++)for(const k of [m+d,m-d])if('、，'.includes(s[k])){b=k;break;}if(b<0)for(let d=0;d<14&&b<0;d++)for(const k of [m+d,m-d])if(s[k]==='」'&&s[k+1]){b=k;break;}if(b<0)b=m;return [s.slice(0,b+1),s.slice(b+1)];};
export const Sub:React.FC<{i:number;f:number}>=({i,f})=>{const t=f/30;const s=(tl as any)[i].subs.find((x:any)=>x[0]<=t&&t<x[1]+0.15);if(!s)return null;
  return <><div style={{position:'absolute',left:0,right:0,bottom:0,height:190,background:'linear-gradient(to top, rgba(0,0,0,.55), rgba(0,0,0,0))'}}/><div style={{position:'absolute',left:0,right:0,bottom:40,textAlign:'center',fontFamily:SANS,fontWeight:700,fontSize:42,lineHeight:1.45,letterSpacing:1,color:'#fff',textShadow:'0 0 6px rgba(0,0,0,.95),0 2px 3px rgba(0,0,0,.95),0 0 2px #000',WebkitTextStroke:'0.6px rgba(0,0,0,.6)'}}>{wrap(s[2]).map((l,k)=><div key={k}>{l}</div>)}</div></>;};
export const Chap:React.FC<{i:number}>=({i})=>{const p=(tl as any)[i].part as string;return <div style={{position:'absolute',left:34,top:26,fontFamily:SANS,fontWeight:700,fontSize:26,color:'rgba(255,255,255,.88)',background:'rgba(10,10,14,.55)',padding:'6px 16px',borderRadius:6,borderLeft:`5px solid ${RED}`}}>{p}</div>;};
export const Src:React.FC<{t:string}>=({t})=><div style={{position:'absolute',right:30,top:28,fontFamily:SANS,fontWeight:500,fontSize:21,color:'rgba(255,255,255,.8)',background:'rgba(10,10,14,.55)',padding:'5px 14px',borderRadius:6,maxWidth:760,textAlign:'right'}}>出典：{t}</div>;

// ---------- 2D部品 ----------
// 荷札（タグ）
export const Tag:React.FC<any>=({x,y,text,s=1,c=CREAM,fg='#1d1a16',o=1,rot=0,size=58,w})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,opacity:o,background:c,color:fg,fontFamily:SANS,fontWeight:900,fontSize:size,padding:'14px 40px 14px 58px',borderRadius:10,boxShadow:'0 10px 24px rgba(0,0,0,.45)',whiteSpace:'nowrap',width:w,textAlign:'center'}}><div style={{position:'absolute',left:18,top:'50%',width:18,height:18,marginTop:-9,borderRadius:9,background:'#2a2620'}}/>{text}</div>;
// 吹き出し
export const Bub:React.FC<any>=({x,y,text,s=1,c='#fff',fg='#1d1a16',size=54,tail='left',w})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${s})`,background:c,color:fg,fontFamily:SANS,fontWeight:900,fontSize:size,padding:'26px 44px',borderRadius:28,boxShadow:'0 12px 26px rgba(0,0,0,.45)',width:w,textAlign:'center',lineHeight:1.35,whiteSpace:'pre-line'}}>{text}<div style={{position:'absolute',bottom:-26,[tail==='left'?'left':'right']:70,width:0,height:0,borderLeft:'22px solid transparent',borderRight:'22px solid transparent',borderTop:`30px solid ${c}`}}/></div>;
// 横棒グラフ
export const HBars:React.FC<any>=({x=260,y=260,w=1100,rows,grow=1,size=40,max=100,unit='%',hi=-1,gap=96})=><div style={{position:'absolute',left:x,top:y}}>{rows.map((r:any,k:number)=>{const g=Math.max(0,Math.min(1,grow*rows.length-k*0.6));const red=k===hi;return <div key={k} style={{position:'absolute',top:k*gap,left:0,display:'flex',alignItems:'center'}}>
  <div style={{width:440,textAlign:'right',paddingRight:24,fontFamily:SANS,fontWeight:900,fontSize:size,color:red?'#fff':'rgba(255,255,255,.85)'}}>{r[0]}</div>
  <div style={{width:w*r[1]/max*g,height:62,background:red?RED:'#8fb6d9',borderRadius:6}}/>
  <div style={{marginLeft:18,fontFamily:SERIF,fontWeight:900,fontSize:size*1.25,color:red?RED:'#fff',opacity:g}}>{r[2]??(r[1]+unit)}</div></div>;})}</div>;
// 円グラフ
export const Pie:React.FC<any>=({x,y,r=230,parts,grow=1})=>{let a0=-90;return <svg style={{position:'absolute',left:x-r,top:y-r}} width={r*2} height={r*2}>{parts.map((p:any,k:number)=>{const a1=a0+p[0]*360*grow;const L=a1-a0>180?1:0;const P=(a:number)=>[r+r*Math.cos(a*Math.PI/180),r+r*Math.sin(a*Math.PI/180)];const [x0,y0]=P(a0),[x1,y1]=P(a1);const d=`M${r},${r} L${x0},${y0} A${r},${r} 0 ${L} 1 ${x1},${y1} Z`;a0=a1;return <path key={k} d={d} fill={p[1]} stroke="#0b0b0f" strokeWidth={4}/>;})}</svg>;};
// ピクト（2D人）
export const Pic:React.FC<any>=({x,y,h=60,c='#d9d4cc',o=1})=><svg style={{position:'absolute',left:x-h*0.3,top:y-h,opacity:o}} width={h*0.6} height={h}><circle cx={h*0.3} cy={h*0.14} r={h*0.13} fill={c}/><rect x={h*0.12} y={h*0.3} width={h*0.36} height={h*0.38} rx={h*0.1} fill={c}/><rect x={h*0.14} y={h*0.6} width={h*0.13} height={h*0.4} rx={h*0.05} fill={c}/><rect x={h*0.33} y={h*0.6} width={h*0.13} height={h*0.4} rx={h*0.05} fill={c}/></svg>;
// 折れ線（pts: 0〜1）
export const Line:React.FC<any>=({x,y,w,h,pts,prog=1,c=RED,th=10,flag})=>{const n=pts.length;const P=pts.map((v:number,k:number)=>[x+w*k/(n-1),y+h*(1-v)]);const m=Math.max(2,Math.floor(prog*(n-1))+1);const d=P.slice(0,m).map((p:any,k:number)=>(k?'L':'M')+p[0]+','+p[1]).join(' ');
  return <svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><path d={`M${x},${y+h} H${x+w}`} stroke="rgba(255,255,255,.25)" strokeWidth={4}/><path d={d} stroke={c} strokeWidth={th} fill="none" strokeLinejoin="round" strokeLinecap="round"/>{flag!==undefined&&prog>flag/(n-1)&&<g transform={`translate(${P[flag][0]},${P[flag][1]})`}><circle r={16} fill="#fff"/></g>}</svg>;};
// 大きな数字（ポン）
export const Big:React.FC<any>=({x,y,s=1,children,size=150,c='#fff'})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${s})`,...num,fontSize:size,color:c,whiteSpace:'nowrap'}}>{children}</div>;
export const Lab:React.FC<any>=({x,y,s=1,children,size=48,c='#fff',o=1})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${s})`,...lab,fontSize:size,color:c,opacity:o,whiteSpace:'nowrap'}}>{children}</div>;
// ×・〇（丸枠の中）
export const XMark:React.FC<any>=({x,y,s=1,r=110})=><svg style={{position:'absolute',left:x-r,top:y-r,transform:`scale(${s})`}} width={r*2} height={r*2}><circle cx={r} cy={r} r={r-8} fill="rgba(0,0,0,.35)" stroke={RED} strokeWidth={12}/><path d={`M${r*0.55},${r*0.55} L${r*1.45},${r*1.45} M${r*1.45},${r*0.55} L${r*0.55},${r*1.45}`} stroke={RED} strokeWidth={16} strokeLinecap="round"/></svg>;
export const OMark:React.FC<any>=({x,y,s=1,r=110})=><svg style={{position:'absolute',left:x-r,top:y-r,transform:`scale(${s})`}} width={r*2} height={r*2}><circle cx={r} cy={r} r={r-8} fill="rgba(0,0,0,.35)" stroke={GRN} strokeWidth={12}/><circle cx={r} cy={r} r={r*0.5} fill="none" stroke={GRN} strokeWidth={16}/></svg>;
// 紙（アンケート・レポート）
export const PaperCard:React.FC<any>=({x,y,w=560,h=720,title,lines=[],s=1,rot=-2,head})=><div style={{position:'absolute',left:x,top:y,width:w,height:h,transform:`translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,background:'#f7f3ea',borderRadius:8,boxShadow:'0 18px 40px rgba(0,0,0,.5)',padding:40,boxSizing:'border-box',fontFamily:SANS,color:'#222'}}>
  {head&&<div style={{fontSize:24,fontWeight:700,color:'#8a7f70',marginBottom:10}}>{head}</div>}<div style={{fontSize:46,fontWeight:900,lineHeight:1.3,marginBottom:26}}>{title}</div>{lines.map((l:any,k:number)=><div key={k} style={{display:'flex',alignItems:'center',margin:'16px 0',fontSize:32,fontWeight:700}}><div style={{width:30,height:30,border:'4px solid #333',borderRadius:4,marginRight:16,background:l[1]?RED:'transparent'}}/>{l[0]}</div>)}</div>;
// 実写（あれば動画、なければ代わりの絵）
export const Vid:React.FC<any>=({src,start=0,dim=0.15,rate=1,children})=><AbsoluteFill><OffthreadVideo src={staticFile(src)} startFrom={Math.round(start*30)} playbackRate={rate} muted style={{width:1920,height:1080,objectFit:'cover'}}/><AbsoluteFill style={{background:`rgba(0,0,0,${dim})`}}/>{children}</AbsoluteFill>;
export const Photo:React.FC<any>=({src,zoom=0.06,t=0,dim=0.15,pos='50% 50%',children})=><AbsoluteFill><Img src={staticFile(src)} style={{width:1920,height:1080,objectFit:'cover',objectPosition:pos,transform:`scale(${1+zoom*t})`}}/><AbsoluteFill style={{background:`rgba(0,0,0,${dim})`}}/>{children}</AbsoluteFill>;

// ---------- 3Dで文字を物の上に浮かべる ----------
export const Float:React.FC<any>=({at,cam,look,fov,children,dy=0,o=1,s=1})=>{const n=K.proj3(cam,look,fov,at);return <div style={{position:'absolute',left:n[0],top:n[1]+dy,transform:`translate(-50%,-50%) scale(${s})`,whiteSpace:'nowrap',opacity:o}}>{children}</div>;};
export const Pill3:React.FC<any>=({c='#fff',bg='rgba(20,18,16,.82)',size=40,children})=><div style={{fontFamily:SANS,fontWeight:900,fontSize:size,color:c,background:bg,padding:'8px 26px',borderRadius:12,border:'3px solid rgba(255,255,255,.85)'}}>{children}</div>;

// ---------- 20話の3Dセット ----------
// 貯金箱（ぶた）。gray=使われていない（灰色・ほこり）
export const Pig:React.FC<any>=({p=[0,0,0],rot=0,s=1,gray=false,coin=0})=>{const c=gray?'#8f8b86':'#f2a3b3';const c2=gray?'#7d7975':'#e88fa2';return <group position={p} rotation={[0,rot,0]} scale={s}>
  <K.Sp p={[0,0.42,0]} r={0.36} s={[1.2,0.92,0.92]} c={c} rough={0.5}/><K.Cy p={[0.43,0.44,0]} r1={0.12} h={0.12} r={[0,0,Math.PI/2]} c={c2}/>{[-1,1].map(k=><K.Cone key={k} p={[0.22,0.78,k*0.15]} r={0.08} h={0.14} c={c2}/>)}
  {[[-0.22,-0.15],[-0.22,0.15],[0.22,-0.15],[0.22,0.15]].map((q,k)=><K.Cy key={k} p={[q[0],0.1,q[1]]} r1={0.07} h={0.2} c={c2}/>)}<K.B p={[-0.05,0.76,0]} s={[0.2,0.02,0.05]} c="#3a2a24" rad={0}/>
  {!gray&&[-1,1].map(k=><K.Sp key={'e'+k} p={[0.36,0.56,k*0.12]} r={0.03} c="#2a2018"/>)}
  {coin>0&&coin<1&&<K.Cy p={[-0.05,0.78+0.5*(1-coin),0]} r1={0.09} h={0.03} r={[Math.PI/2,0,0]} c={D.gold} metal={0.4} rough={0.35}/>}</group>;};
// ぶたの畑：cols×rows。grayFrac=灰色の割合（後ろから）、show=何割まで灰色にしたか（0〜1）
export const PigField:React.FC<any>=({cols=16,rows=10,gap=0.95,grayFrac=0.366,show=1,f=0})=>{const n=cols*rows;const ng=Math.round(n*grayFrac*show);return <group>{Array.from({length:n},(_,k)=>{const c=k%cols,r=Math.floor(k/cols);const idx=(rows-1-r)*cols+c;const gray=idx<ng;return <Pig key={k} p={[(c-(cols-1)/2)*gap,0,(r-(rows-1)/2)*gap]} rot={-0.3+((k*37)%7)*0.05} s={0.8} gray={gray} coin={!gray?((f*0.02+k*0.13)%1):0}/>;})}</group>;};

// 庭（家計のたとえ）：川（給料）→ 家（生活費）／池（預金）／木（NISA）
// pond=池の水（0〜1）tree=木の大きさ fruit=実の数 storm=嵐(0〜1) fire=家の火(0〜1) cut=木を切る(0〜1) flowT/flowP=水路の太さ
export const Garden:React.FC<any>=({f=0,pond=0.8,tree=1,fruit=10,fall=0,storm=0,fire=0,cut=0,flowT=0.5,flowP=0.5,saw=false,bucket=0})=>{
  const wl=0.02+pond*0.26;const fx=f*0.06;
  const Ch=({a,b,w}:{a:number[];b:number[];w:number})=>{const dx=b[0]-a[0],dz=b[1]-a[1];const L=Math.hypot(dx,dz);return w<=0.01?null:<group position={[(a[0]+b[0])/2,0.03,(a[1]+b[1])/2]} rotation={[0,-Math.atan2(dz,dx),0]}><K.B p={[0,0,0]} s={[L,0.06,w]} c="#6fb3e0" rough={0.25} rad={0}/><K.B p={[((fx*3)%1-0.5)*L*0.9,0.04,0]} s={[0.25,0.02,w*0.6]} c="#cfeaff" rad={0} o={0.7}/></group>;};
  return <group>
    <K.BaseBoard w={16} d={11} kind="grass"/>
    {/* 給料の川（奥から） */}
    <Ch a={[-7.6,-4.8]} b={[-3.2,-1.2]} w={0.9}/><K.Signboard p={[-6.6,0,-3.0]} rot={0.5} s={0.55} text="給料" post={0.8} w={1.8} h={0.9}/>
    <Ch a={[-3.2,-1.2]} b={[-3.4,2.2]} w={0.6}/>{/* →家 */}
    <Ch a={[-3.2,-1.2]} b={[0.6,0.6]} w={0.2+flowP*0.6}/>{/* →池 */}
    <Ch a={[-3.2,-1.2]} b={[3.6,-2.4]} w={0.15+flowT*0.6}/>{/* →木 */}
    {/* 家（生活費） */}
    <K.House p={[-3.6,0,3.0]} s={1.25} c="#f6e6c4"/>{fire>0&&<><Q.Fire p={[-4.3,2.3,3.0]} s={0.9*fire} f={f}/><Q.Fire p={[-3.0,2.45,3.4]} s={0.6*fire} f={f+5}/></>}
    {/* 池（預金） */}
    <group position={[1.6,0,1.4]}><K.Tor p={[0,0.12,0]} r={1.86} t={0.2} rot={[Math.PI/2,0,0]} c="#a8987e"/><K.Cy p={[0,0.03,0]} r1={1.8} h={0.04} c="#6b5a44" seg={40}/>{pond>0.12?<K.Cy p={[0,wl/2+0.05,0]} r1={1.72} h={wl} c="#5ea9de" rough={0.2} seg={40}/>:<><K.Cy p={[0,0.06,0]} r1={1.72} h={0.03} c="#7a634a" seg={40}/>{pond>0.01&&<K.Cy p={[0.3,0.08,0.2]} r1={0.5} h={0.02} c="#5ea9de" seg={24}/>}</>}
      <group position={[2.25,0,0.2]}><K.Cy p={[0,0.75,0]} r1={0.05} h={1.5} c="#ddd"/>{[0,1,2,3,4].map(k=><K.B key={k} p={[0.14,0.25+k*0.28,0]} s={[0.16,0.03,0.03]} c="#555" rad={0}/>)}<K.B p={[0.02,0.12+pond*1.2,0]} s={[0.1,0.1,0.12]} c={pond<0.15?D.red:'#2f86d6'} rad={0.01}/></group>
      {bucket>0&&<K.Cy p={[-1.2+bucket*-2.4,0.5+Math.sin(bucket*Math.PI)*1.2,1.2+bucket*1.0]} r1={0.22} r2={0.17} h={0.3} c="#7a8a9a"/>}</group>
    {/* 木（NISA） */}
    <group position={[4.4,0,-2.6]} rotation={[cut>0.6?-(cut-0.6)*2.2:0,0,0]}><group scale={1.0+tree*1.3}>
      <K.Tree p={[0,0,0]} s={1} sway={f*0.05+storm*f*0.3}/>
      {Array.from({length:fruit},(_,k)=>{const a=k*2.399,rr=0.25+((k*0.37)%0.3);const fallen=fall>((k*0.61)%1);const y=fallen?0.06:1.0+Math.sin(k*1.7)*0.32;return <K.Cy key={k} p={[Math.cos(a)*(fallen?0.9+rr:rr+0.18),y,Math.sin(a)*(fallen?0.9+rr:rr+0.18)+(fallen?0:0.12)]} r1={0.075} h={0.025} r={[fallen?0:Math.PI/2,a,0]} c={D.gold} metal={0.4} rough={0.35}/>;})}</group></group>
    {cut>0&&cut<0.95&&saw&&<group position={[4.3,0.5,-1.6]} rotation={[0,0,Math.sin(f*0.8)*0.15]}><K.B p={[Math.sin(f*0.8)*0.3,0,0]} s={[1.2,0.22,0.03]} c="#c8ccd2" metal={0.6} rough={0.3}/><K.B p={[0.75+Math.sin(f*0.8)*0.3,0,0]} s={[0.35,0.18,0.1]} c="#7a4a2a"/></group>}
    {cut>=0.95&&<K.Cy p={[4.4,0.12,-2.6]} r1={0.17} h={0.24} c="#c9a27a"/>}
    {/* 嵐 */}
    {storm>0&&<>{[[-2,6.5,-3],[2.5,7,-2],[6,6.6,-4],[-5.5,6.8,-1]].map((q,k)=><K.Cloud key={k} p={[q[0]+Math.sin(f*0.02+k)*0.4,q[1],q[2]]} s={1.6*storm} c="#6d7280" o={0.95}/>)}
      {Array.from({length:Math.round(80*storm)},(_,k)=>{const x=((k*1.37)%14)-7,z=((k*2.71)%9)-4.5;const y=6-((f*0.35+k*0.53)%6);return <K.B key={'r'+k} p={[x,y,z]} s={[0.025,0.45,0.025]} c="#a9c6e6" rad={0} sh={false} o={0.6}/>;})}</>}
  </group>;};
