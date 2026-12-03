// 21話「ドパガキ」冒頭1分の試作：自分チェック（参加型）→ 脳の町で実験（実験型）
import React,{useMemo} from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig,interpolate,Easing} from 'remotion';
import * as K from './DKit';
import * as V from './DKit4';
import * as O from './DKit4o';
import {Sub,Src} from './C';
import tl from './tl.json';
const T:any=tl;
export const TOTAL=T.reduce((a:number,x:any)=>a+x.frames,0);
const START=T.map((_:any,i:number)=>T.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
const cl=(x:number,a:number,b:number,y0=0,y1=1)=>interpolate(x,[a,b],[y0,y1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const D=K.D;

// ---------- 子ども部屋（自分チェック） ----------
const TAGS=['倍速','気づけば30分','そわそわ','通知','たいくつ'];
export const Room:React.FC<any>=({F,si,sf,zoomV,phone=true,book=false,face,mood,marks=false})=>{
  const shown=si<=0?0:Math.min(5,si);const hi=si>=1&&si<=5?si-1:-1;
  const near=si>=1&&si<=6;
  const cam0=[-0.2,3.0,8.6],cam1=[0.9,2.6,3.2];const zoom=zoomV!==undefined?zoomV:si>=1&&si<=6?(si===1?cl(sf,0,25,0,1):1):si===7?1-cl(sf,0,30,0,1):0;const k=0;
  const cam=[cam0[0]+(cam1[0]-cam0[0])*Math.max(zoom,k*0.15),cam0[1]+(cam1[1]-cam0[1])*Math.max(zoom,k*0.15),cam0[2]+(cam1[2]-cam0[2])*Math.max(zoom,k*0.15)];
  return <K.DStage cam={cam} look={[0.85,1.75,-3.4+ (1-Math.max(zoom,0))*1.6]} fov={34} tilt={0} sun={[-6,12,8]} mood={mood??'day'}>
    <K.RoomShell w={11} d={8} h={4.2} wallL="#f3dfe6" wallB="#e6eef6" win={[-0.5,3.5]}/>
    <K.Bed p={[-3.6,0,-1.6]} rot={0.0} c="#c9dcf0"/>
    <K.Desk p={[3.3,0,-2.9]} w={1.8}/><K.Chair p={[3.2,0,-2.05]} rot={Math.PI}/>
    <K.Laptop p={[3.5,0.8,-3.0]} s={0.8}/>
    <K.Doll p={[-3.62,0.06,-1.25]} rot={0.25} s={0.95} kind="m" body="#7fb3e6" sit base={false} armR={1.3} face={face??(si>=6?'sad':'normal')}/>
    {phone&&<K.Phone p={[-3.45,1.02,-0.82]} s={0.13} rx={-0.6} rot={0.25} screen=" " bg="#ffd8e6"/>}
    {book&&<group position={[-3.45,1.0,-0.85]} rotation={[-0.7,0.25,0]}><K.B s={[0.42,0.3,0.02]} c="#e85d6b" rad={0.01}/><K.B p={[0,0,0.012]} s={[0.4,0.28,0.01]} c="#fffaf0" rad={0}/></group>}
    <K.Rug p={[-0.6,0.005,0.6]} s={[3.4,2.4]} c="#f2c9b0"/>
    <V.TagBoard p={[0.9,0.35,-3.75]} s={0.95} items={TAGS} shown={shown} hi={hi} title="今日のチェック"/>
  </K.DStage>;};

// ---------- 脳の町（実験） ----------
const HOUSES=Array.from({length:10},(_,i)=>{const a=-Math.PI*0.95+i/9*Math.PI*1.9;return {a,x:Math.sin(a)*4.3,z:Math.cos(a)*3.1-0.2,c:K.PAST[i%K.PAST.length]};});
// 閉まった窓の数（実験の時間 t 秒）
const closedAt=(t:number,t11:number)=>Math.round(cl(t,t11+1,t11+6,0,7));
export const Town:React.FC<any>=({t,si,sf,t11,T10,closedN})=>{
  const closed=closedN!==undefined?closedN:closedAt(t,t11);
  // 玉：0.55秒ごとに1個（後半は0.25秒ごと）。行き先の家はローテーション
  const balls=useMemo(()=>{const L:any[]=[];let tt=T10,k=0;while(tt<70){L.push({t0:tt,h:(k*3)%10});tt+=tt>t11+4?0.22:0.55;k++;}return L;},[t11,T10]);
  const fac=[0,0,-0.3];
  const ord=[2,7,4,9,0,5,1,8,3,6];const isClosed=(h:number)=>ord.indexOf(h)<closed;
  return <group>
    <K.BaseBoard w={11.5} d={8.6} round kind="grass"/>
    <mesh position={[0,0.36,0]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[5.3,64]}/><meshStandardMaterial color="#f3c7cf" roughness={0.95}/></mesh>
    <K.Factory p={fac} s={0.55} f={t*30}/>
    <group position={[0,2.45,-0.3]}><K.B s={[2.2,0.42,0.08]} c="#2b2b30" rad={0.04}/><K.Pl p={[0,0,0.045]} s={[2.1,0.36]} map={K.txt('ドーパミン工場',{w:600,h:104,bg:'#2b2b30',fg:'#ffd166',size:66})}/></group>
    {HOUSES.map((h,i)=>{const cz=isClosed(i);return <group key={i} position={[h.x,0.36,h.z]} rotation={[0,Math.atan2(-h.x,-h.z),0]}>
      <K.House s={0.42} c={h.c}/>
      {/* 受け取り口（大きい丸窓）：閉まるとシャッター */}
      <group position={[0,0.5,0.58]}><K.Tor r={0.3} t={0.05} c="#fffaf0"/><mesh position={[0,0,-0.005]}><circleGeometry args={[0.29,32]}/><meshStandardMaterial color={cz?'#8c95a3':'#ffe3a0'} roughness={0.5}/></mesh>
        {cz&&<K.B p={[0,0,0.03]} s={[0.66,0.66,0.04]} c="#6b7280" rad={0.03}/>}{cz&&[-0.18,-0.06,0.06,0.18].map(y=><K.B key={y} p={[0,y,0.06]} s={[0.62,0.03,0.01]} c="#4b5260"/>)}</group></group>;})}
    {balls.map((b,i)=>{const dt=t-b.t0;if(dt<0||dt>1.6)return null;const h=HOUSES[b.h];const dir=Math.atan2(-h.x,-h.z);
      const tx=h.x+Math.sin(dir)*0.62,tz=h.z+Math.cos(dir)*0.62,ty=0.36+0.5;
      const fly=1.0;const u=Math.min(1,dt/fly);let x=fac[0]+(tx-fac[0])*u,z=fac[2]+(tz-fac[2])*u,y=2.3+(ty-2.3)*u+Math.sin(u*Math.PI)*1.6;
      if(dt>fly){if(isClosed(b.h)){const d2=dt-fly;x=tx+Math.sin(dir)*d2*1.2;z=tz+Math.cos(dir)*d2*1.2;y=Math.max(0.45,ty+1.2*d2-6*d2*d2);}else return null;}
      return <K.Sp key={i} p={[x,y,z]} r={0.15} c="#f6c445" rough={0.35}/>;})}
  </group>;};

// 満足メーター：1本ごとに上がるが、窓が閉まるほど上がり幅が小さい
const satisfy=(t:number,t11:number,t10:number)=>{let v=0.04;for(let tt=t10+1.0;tt<t;tt+= tt>t11+4?0.22:0.55){const c=closedAt(tt,t11);v+=0.26*(1-c/8)*Math.exp(-(t-tt)/1.3);}return Math.min(0.95,v);};
const shorts=(t:number,t11:number,t10:number)=>{let n=0;for(let tt=t10;tt<t;tt+= tt>t11+4?0.22:0.55)n++;return Math.max(1,n);};

export const Ep21:React.FC=()=>{const {fps}=useVideoConfig();const F=useCurrentFrame()*30/fps;
  let si=0;while(si<T.length-1&&F>=START[si+1])si++;const sf=F-START[si];
  const B0=START[8];const t=(F-B0)/30;const t11=(START[11]-B0)/30;const t10=(START[10]-B0)/30+0.3;
  const partB=si>=8;
  // 脳の町のカメラ
  const camK:any={8:[[0,9.5,12.5],[0,0.6,0]],9:[[2.2,5.2,6.4],[0,1.6,-0.3]],10:[[6.5,5.0,7.5],[0.5,0.9,0]],11:[[-6.5,5.6,7.8],[0,0.9,0]],12:[[0.5,6.5,9.5],[0,0.8,0]],13:[[-5.4,3.4,5.6],[-2.0,0.7,0.6]],14:[[0,10.5,13.5],[0,0.4,0]]};
  const cur=camK[Math.max(8,si)]??camK[8],prev=camK[Math.max(8,si-1)]??cur;const m=si>8?cl(sf,0,30,0,1):1;
  const cam=cur[0].map((v:number,k:number)=>prev[0][k]+(v-prev[0][k])*m),look=cur[1].map((v:number,k:number)=>prev[1][k]+(v-prev[1][k])*m);
  const v=partB?satisfy(t,t11,t10):0;const n=partB?shorts(t,t11,t10):0;
  const fade=si===8?cl(sf,0,12,1,0):0;
  return <AbsoluteFill style={{background:'#000'}}>
    {!partB&&<Room F={F} si={si} sf={sf}/>}
    {partB&&<K.DStage cam={cam} look={look} fov={32} tilt={0} mood={si===14?'dusk':'day'} sun={[-7,13,8]}><Town t={t} si={si} sf={sf} t11={t11} T10={t10}/></K.DStage>}
    {/* 2Dの札 */}
    <O.ChapterTag t={sf} n={partB?2:1} total={2} title={partB?'脳の町で実験':'自分チェック'} y={30}/>
    {si>=1&&si<=5&&<O.BigNum t={sf} x={960} y={770} size={110} text={`${si}つ目`} c="#ffffff"/>}
    {si===6&&<O.BigNum t={sf} y={660} size={200} text="何本？" sub="※診断ではありません"/>}
    {si===7&&<><O.BigNum t={sf} y={400} size={240} text="約5時間" sub="10〜17歳・平日1日の平均"/><Src t="こども家庭庁「令和6年度 青少年のインターネット利用環境実態調査」（勉強などの利用も含む）"/></>}
    {si===9&&<O.DefCard t={sf-10} y={620} word="ドーパミン" en="DOPAMINE" body="「楽しい」より「もっと欲しい」をつくる脳の物質"/>}
    {partB&&si>=10&&<>{si!==13&&<O.HudAccount title="町の実験：見た本数" amount={`${n}本目`} x={1440}/>}<O.HudGauge v={v} top="満足度" x={1800} y={190} h={520}/></>}
    {si===10&&<O.BigNum t={sf-20} y={830} size={84} text="丸い窓＝受け取り口" c="#ffffff"/>}
    {si===11&&<O.BigNum t={sf-40} y={830} size={84} text="受け取り口を閉める" c="#ffffff"/>}
    {si===12&&<O.BigNum t={sf-20} y={420} size={190} text="もっと、もっと" c="#ffcf4a"/>}
    {si===13&&<Src t="Volkow ほか（2009, Neuropharmacology）など。薬物依存の画像研究"/>}
    {si===14&&<O.BigNum t={sf-30} y={170} size={120} text="閉じた窓は、また開く？" c="#ffffff"/>}
    <Sub i={si} f={sf}/>
    {fade>0&&<AbsoluteFill style={{background:'#000',opacity:fade}}/>}
  </AbsoluteFill>;};
