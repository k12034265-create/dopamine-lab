// 26話の3D場面（面に文字は入れない。ラベルは2Dで重ねる）
import React from 'react';
import * as K from './DKit';
import * as J from './DKit2';
import {cl,io,pop} from './kit26';

const ST=(p:any)=><K.DStage {...p}/>;

// 15：3色のボールが1つの箱に入る
export const BallBox3D:React.FC<{f:number}>=({f})=>{
  const cols=['#ff5a4e','#e48a2e','#7a5ad0'];
  return <ST cam={[0,5.2,9.2]} look={[0,0.9,0]} fov={34} mood="day" area={10}>
    <K.BaseBoard w={14} d={9} kind="wood"/>
    {/* 箱 */}
    <K.B p={[0,0.12,0]} s={[3.6,0.16,2.6]} c="#d4a879"/>
    <K.B p={[0,0.6,1.25]} s={[3.6,1.0,0.12]} c="#c49565"/><K.B p={[0,0.6,-1.25]} s={[3.6,1.0,0.12]} c="#c49565"/>
    <K.B p={[1.75,0.6,0]} s={[0.12,1.0,2.6]} c="#b8895a"/><K.B p={[-1.75,0.6,0]} s={[0.12,1.0,2.6]} c="#b8895a"/>
    {cols.map((c,k)=>{const t0=8+k*16;const t=cl(f,t0,t0+26);const g=t*t;const y=0.75+(1-g)*4.2+(t>=1?Math.abs(Math.sin((f-t0-26)*0.35))*0.12*Math.max(0,1-(f-t0-26)/24):0);
      const x=[-0.8,0,0.8][k]*(1-0.0);return <K.Sp key={k} p={[x,y,k===1?0.15:-0.1]} r={0.5} c={c} rough={0.35}/>;})}
  </ST>;};

// 35：100人の中で11〜14人だけ色が変わる
export const Pop3D:React.FC<{f:number}>=({f})=>{
  const HL=new Set([3,17,22,34,41,58,63,77,85,91,96,12,48]); // 13人
  const arr=Array.from({length:100},(_,k)=>k);
  const rot=Math.sin(f/90)*0.12;
  return <ST cam={[0,9.5,12.5]} look={[0,0.6,0]} fov={34} mood="day" area={12}>
    <K.BaseBoard w={16} d={12} kind="grass"/>
    <K.G p={[0,0,0.2]} rot={rot}>
      {arr.map(k=>{const r=Math.floor(k/10),c=k%10;const hl=HL.has(k);const on=hl&&f>26+[...HL].indexOf(k)*3;
        const body=on?'#ffd25a':'#c9ced6';const sc=on?1+0.12*Math.sin((f-26)/5):1;
        return <K.G key={k} p={[(c-4.5)*1.05,0,(r-4.5)*0.95]} s={0.78*sc}>
          <K.Cy p={[0,0.42,0]} r1={0.16} r2={0.26} h={0.84} c={body}/><K.Sp p={[0,1.08,0]} r={0.27} c="#f3dcc2"/><K.Sp p={[0,1.16,-0.04]} r={0.283} c={on?'#7a5132':'#6a6f7a'} s={[1,0.8,1]}/><K.Blob s={[0.4,0.4]} o={0.7}/></K.G>;})}
    </K.G>
  </ST>;};

// 40：結婚指輪と砂時計（3年目の扉）
export const Door3D:React.FC<{f:number;n:number}>=({f,n})=>{
  const t=io(f,10,n-10,0.05,0.85);
  return <ST cam={[0,3.2,7.2]} look={[0,1.2,0]} fov={32} mood="day" area={8}>
    <K.BaseBoard w={12} d={8} kind="wood"/>
    <K.Hourglass p={[0,0,0]} s={1.6} t={t}/>
    <K.G p={[-2.6,0.34,0.8]} rot={f/60}><K.Tor p={[0,0.34,0]} r={0.34} t={0.09} c="#e8c36a" metal={0.7} rough={0.25} rot={[Math.PI/2,0,0]}/></K.G>
    <K.G p={[2.6,0.34,0.8]} rot={-f/60}><K.Tor p={[0,0.34,0]} r={0.34} t={0.09} c="#f3dc9c" metal={0.7} rough={0.25} rot={[Math.PI/2,0,0]}/></K.G>
    <K.Lamp p={[3.6,0,-0.8]} s={1.3}/>
  </ST>;};

// 56：裁判官席と木づち
export const Court3D:React.FC<{f:number;n:number}>=({f,n})=>{
  // 木槌を大きく：振り上げて、打つ。2回
  const ph=(f%70);const swing=ph<28?cl(ph,0,28)*0.9:ph<34?0.9-((ph-28)/6)*0.9:0;
  const hit=ph>=34&&ph<44?Math.sin((ph-34)/10*Math.PI)*0.04:0;
  const cam=K.camMix([0.6,1.7,5.2],[-0.2,1.4,4.2],f/n);
  return <ST cam={cam} look={[0,0.7,0]} fov={32} mood="day" area={8}>
    <K.BaseBoard w={12} d={8} kind="wood"/>
    <K.Cy p={[0,0.12,0]} r1={0.9} h={0.24} c="#7a5038"/>
    <K.Cy p={[0,0.27,0]} r1={0.78} h={0.06} c="#9a6b50"/>
    <group position={[-0.5,0.62-hit*0,0]} rotation={[0,0.35,swing*0.8]}>
      <K.Cy p={[1.2,0,0]} r1={0.07} h={2.0} c="#b88a5c" r={[0,0,Math.PI/2]}/>
      <K.Cy p={[0,0,0]} r1={0.3} h={1.0} c="#8a5a3a" r={[Math.PI/2,0,0]}/>
      <K.Cy p={[0,0,0.52]} r1={0.33} h={0.08} c="#5a3a26" r={[Math.PI/2,0,0]}/>
      <K.Cy p={[0,0,-0.52]} r1={0.33} h={0.08} c="#5a3a26" r={[Math.PI/2,0,0]}/>
    </group>
  </ST>;};

// 62：性格（重い）と異性関係（軽い）の天秤
export const Scale3D:React.FC<{f:number}>=({f})=>{
  const tilt=-cl(f,10,50)*0.85; // 左（性格）が下がる
  return <ST cam={[0,3.6,9]} look={[0,2.2,0]} fov={32} mood="day" area={10}>
    <K.BaseBoard w={12} d={8} kind="wood"/>
    <K.Scale p={[0,0,0]} s={1.5} tilt={tilt}
      L={<><K.Sp p={[-0.1,0.45,0]} r={0.55} c="#4f8fdc"/><K.Sp p={[0.3,0.35,0.2]} r={0.42} c="#3f7fcc"/><K.Sp p={[-0.35,0.3,0.25]} r={0.38} c="#5a9ae6"/></>}
      R={<K.Sp p={[0,0.2,0]} r={0.26} c="#ff5a4e"/>}/>
  </ST>;};

// 72：DNAのらせん（3D）
export const Dna3D:React.FC<{f:number}>=({f})=>{
  const N=34;
  return <ST cam={[0,3.2,9.5]} look={[0,3.0,0]} fov={34} mood="stage" area={10}>
    <K.BaseBoard w={12} d={8} kind="night"/>
    <K.G p={[-2.2,0,0]} rot={f*0.025}>
      {Array.from({length:N},(_,k)=>{const a=k*0.5;const y=0.3+k*0.17;return <React.Fragment key={k}>
        <K.Sp p={[Math.cos(a)*0.9,y,Math.sin(a)*0.9]} r={0.16} c="#4f8fdc" rough={0.35}/>
        <K.Sp p={[-Math.cos(a)*0.9,y,-Math.sin(a)*0.9]} r={0.16} c="#ec7aa4" rough={0.35}/>
        <K.Cy p={[0,y,0]} r1={0.035} h={1.8} c={k%2?'#ffd25a':'#f6efe2'} r={[0,0,Math.PI/2]}/></React.Fragment>;})}
    </K.G>
  </ST>;};

// 77：傘をさす人形と雨
export const Rain3D:React.FC<{f:number;n:number}>=({f,n})=>{
  const cam=K.camMix([0,3.4,8.8],[0.6,3.0,7.4],f/n);
  return <ST cam={cam} look={[0,1.6,0]} fov={34} mood="storm" area={10}>
    <K.BaseBoard w={14} d={9} kind="night"/>
    <K.Doll p={[0,0,0]} kind="w" body="#ec7aa4" base armR={2.2}/>
    <K.G p={[0.5,2.3,0]} rz={0.25}>
      <K.Cone p={[0,0.35,0]} r={1.25} h={0.55} c="#ff5a4e" seg={24}/><K.Cy p={[0,-0.35,0]} r1={0.03} h={1.4} c="#6a4a3a"/></K.G>
    {Array.from({length:70},(_,k)=>{const x=((k*37)%100)/100*9-4.5,z=((k*53)%100)/100*5-2.5;const y=((6-((f*0.22+k*0.47)%6.5)));return y>0.05?<K.Cy key={k} p={[x,y,z]} r1={0.012} h={0.5} c="#9ec4e6" sh={false}/>:null;})}
  </ST>;};
