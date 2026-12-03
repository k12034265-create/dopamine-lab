// 21話 第1章の後半（場面36〜45）：箱の実験 → スワイプ → ハト → ポケットのスロット → 脳の町
import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig,interpolate,Easing} from 'remotion';
import * as K from './DKit';
import * as K2 from './DKit2';
import * as O from './DKit4o';
import {Sub,Src} from './C';
import {Town} from './Ep21';
import tl from './tl.json';
const T:any=tl;
const START=T.map((_:any,i:number)=>T.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
const cl=(x:number,a:number,b:number,y0=0,y1=1)=>interpolate(x,[a,b],[y0,y1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const SANS='"Noto Sans CJK JP","Noto Sans JP",sans-serif';
export const A=36,Z=45;
export const LEN=START[Z]+T[Z].frames-START[A];

// 机の上の3つの箱（mode: 'pick'=1つだけ当たり / 'all'=全部当たり）
const Boxes:React.FC<{sf:number;si:number}>=({sf,si})=>{
  const open=(k:number)=>si===37?(k===1&&sf>20):si===39?sf>15+k*12:false;
  const allTag=si>=38;
  return <group>
    <K.BaseBoard w={9} d={5.4}/>
    {[-2.2,0,2.2].map((x,k)=>{const o=open(k);const win=si===37?k===1:si===39;const rise=o?cl(sf,(si===37?20:15+k*12),(si===37?36:31+k*12),0,1):0;
      return <group key={k} position={[x,0,-0.2]}>
        <K.Box s={1.25} open={o} label={['A','B','C'][k]}/>
        {win&&rise>0&&<K.Sp p={[0,0.9+rise*0.5,0]} r={0.24} c="#f6c445" rough={0.3}/>}
        {allTag&&<K.Cy p={[0,1.02,-0.42]} r1={0.035} h={1.96} c="#b98a5a"/>}{allTag&&<group position={[0,2.05,-0.42]}><K.B s={[0.9,0.32,0.04]} c="#ffd166" rad={0.03}/><K.Pl p={[0,0,0.025]} s={[0.86,0.28]} map={K.txt('当たり',{w:300,h:100,bg:'#ffd166',fg:'#3a2a10',size:64})}/></group>}
      </group>;})}
  </group>;};

// ポケットのスロット：スマホにレバーが付いている
const PhoneSlot:React.FC<{sf:number}>=({sf})=>{const pull=sf%40<10?cl(sf%40,0,10,1,0):cl(sf%40,10,24,0,1);const sym=['？','？','？'];
  return <group>
    <K.BaseBoard w={7} d={4.4}/>
    <K.B p={[-0.3,0.09,-0.25]} s={[1.3,0.18,0.9]} c="#3a3f4a" rad={0.05}/>
    <K.B p={[-0.3,0.45,-0.55]} s={[0.9,0.6,0.1]} c="#3a3f4a" rad={0.03} r={[-0.25,0,0]}/>
    <group position={[-0.3,0.18,-0.25]} rotation={[-0.12,0,0]}>
      <K.B p={[0,0.95,0]} s={[1.0,1.9,0.12]} c="#22262e" rad={0.12}/>
      <K.Pl p={[0,0.95,0.065]} s={[0.86,1.72]} map={K.txt(sym.join(' '),{w:430,h:860,bg:'#e9f2f8',fg:'#d6404e',size:120})}/>
    </group>
    <K.Lever p={[1.35,0,-0.25]} s={0.8} on={pull} label=""/>
    <K.Cy p={[0.6,0.04,-0.05]} r1={0.03} h={0.95} c="#222" r={[0,0,Math.PI/2]}/>
  </group>;};

// ベルトコンベア：「あなた用」に選ばれた箱が流れてくる
const Belt:React.FC<{sf:number}>=({sf})=><group>
  <K.BaseBoard w={9} d={4.6}/>
  <K2.Conveyor p={[0,0,0]} len={7} f={sf*3} n={5} item={(k:number)=><group><K.Box s={0.55}/>{k===2&&<K.Cy p={[0,0.68,0]} r1={0.025} h={0.5} c="#b98a5a"/>}{k===2&&<group position={[0,0.98,0]}><K.B s={[1.0,0.3,0.04]} c="#e8505b" rad={0.03}/><K.Pl p={[0,0,0.025]} s={[0.96,0.26]} map={K.txt('あなた用',{w:360,h:100,bg:'#e8505b',fg:'#ffffff',size:62})}/></group>}</group>}/>
</group>;

export const Ch1:React.FC=()=>{const {fps}=useVideoConfig();const F=useCurrentFrame()*30/fps+START[A];
  let si=A;while(si<Z&&F>=START[si+1])si++;const sf=F-START[si];
  const box=si>=36&&si<=39;const belt=si===41;const slot=si===44;const town=si===45;
  const camBox:any={36:[[0,4.2,9.2],[0,0.9,-0.2]],37:[[0,3.2,7.0],[0,1.0,-0.2]],38:[[0,4.2,9.2],[0,1.1,-0.2]],39:[[0,3.8,8.2],[0,1.1,-0.2]]};
  const cb=camBox[si]??camBox[36],pb=camBox[Math.max(36,si-1)]??cb;const mb=si>36?cl(sf,0,24):1;
  const cam=box?cb[0].map((v:number,k:number)=>pb[0][k]+(v-pb[0][k])*mb):[0,0,0];const look=box?cb[1].map((v:number,k:number)=>pb[1][k]+(v-pb[1][k])*mb):[0,0,0];
  // 見たショートの本数（場面40から回り出す）
  const t40=(F-START[40])/30;const n=t40<0?0:Math.floor(t40/0.45)+1;
  return <AbsoluteFill style={{background:'#000'}}>
    {box&&<K.DStage cam={cam} look={look} fov={34} mood="day"><Boxes sf={sf} si={si}/></K.DStage>}
    {belt&&<K.DStage cam={[0,5,9]} look={[0,0.8,0]} fov={34} mood="day"><Belt sf={sf}/></K.DStage>}
    {slot&&<K.DStage cam={[1.4,2.6,6.4]} look={[0.2,1.3,-0.2]} fov={34} mood="day"><PhoneSlot sf={sf}/></K.DStage>}
    {town&&<K.DStage cam={[0,7.5,10.5]} look={[0,0.6,0]} fov={32} mood="day" sun={[-7,13,8]}><Town t={12+sf/30} si={12} sf={sf} t11={5} T10={0.3}/></K.DStage>}
    {(si===40||si===42)&&<Swipe sf={sf} si={si}/>}
    {si===43&&<Pigeon sf={sf}/>}
    <O.ChapterTag t={99} n={1} total={4} title="ポケットの中のスロット" y={30}/>
    {si===36&&<O.BigNum t={sf-30} y={180} size={130} text="当たりは、どれ？" c="#ffffff"/>}
    {si===36&&sf>60&&<O.BigNum t={sf-60} y={880} size={90} text={String(Math.max(1,3-Math.floor((sf-60)/30)))} c="#ffcf4a"/>}
    {si===37&&sf>36&&<O.BigNum t={sf-36} y={150} size={100} text="当たりは B" c="#ffcf4a"/>}
    {si===38&&<O.BigNum t={sf-20} y={170} size={100} text="今度は、全部が当たり" c="#ffffff"/>}
    {si===39&&sf>60&&<O.BigNum t={sf-60} y={170} size={92} text="分かっているご褒美＝ニュースじゃない" c="#ffffff"/>}
    {si>=40&&si<=43&&<O.HudAccount title="見たショート" amount={`${n}本目`} x={1440}/>}
    {belt&&<O.BigNum t={sf-30} y={170} size={96} text="次の箱は、あなた専用" c="#ffffff"/>}
    {slot&&<><O.BigNum t={sf-10} y={150} size={110} text="ポケットに入るスロット" c="#ffffff"/>{sf>70&&<Stamp sf={sf-70}/>}</>}
    {town&&<O.BigNum t={sf-40} y={160} size={84} text="犯人＝「当たるかも」が続くこと" c="#ffcf4a"/>}
    <Sub i={si} f={sf}/>
  </AbsoluteFill>;};

// スマホを指でスワイプ（2D）。画面には「？」の箱が流れていく
const Swipe:React.FC<{sf:number;si:number}>=({sf,si})=>{const per=si===42?24:14;const ph=(sf%per)/per;const k=Math.floor(sf/per);
  const y=-ph*700;const fy=cl(ph,0.1,0.6,0,-260);
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 45%, #2a3550 0%, #0b0d14 75%)'}}>
    <div style={{position:'absolute',left:760,top:120,width:400,height:800,borderRadius:54,background:'#14161c',border:'14px solid #2d3240',overflow:'hidden',boxShadow:'0 30px 60px rgba(0,0,0,.6)'}}>
      {[0,1].map(j=><div key={j} style={{position:'absolute',left:0,top:y+j*700,width:400,height:700,display:'flex',alignItems:'center',justifyContent:'center',background:['#ffe7ad','#cfe6ff','#ffd2dc','#d8f2d0'][(k+j)%4]}}>
        <div style={{fontFamily:SANS,fontWeight:900,fontSize:230,color:'#3a3a48'}}>？</div></div>)}
    </div>
    <div style={{position:'absolute',left:900,top:760+fy,width:120,height:160,borderRadius:'60px 60px 40px 40px',background:'#f0c9a8',border:'6px solid #c9946e',opacity:0.95}}/>
    {si===42&&<div style={{position:'absolute',left:1240,top:420,fontFamily:SANS,fontWeight:900,fontSize:72,color:'#fff',WebkitTextStroke:'10px #000',paintOrder:'stroke fill'}}>指1本で、次のくじ</div>}
  </AbsoluteFill>;};

// ハトの実験（2D）：エサが止まったあと、つつき続けた量の比べ
const Pigeon:React.FC<{sf:number}>=({sf})=>{const g=cl(sf,20,70);
  const bar=(label:string,w:number,c:string,y:number,sub:string)=><div style={{position:'absolute',left:300,top:y}}><div style={{fontFamily:SANS,fontWeight:900,fontSize:46,color:'#fff',marginBottom:12}}>{label}<span style={{fontSize:30,color:'#bbb',marginLeft:16}}>{sub}</span></div><div style={{width:1300*w*g,height:84,borderRadius:10,background:c}}/></div>;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 40%, #232631 0%, #0b0b0f 78%)'}}>
    <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:56,color:'#fff'}}>エサが止まったあと、ボタンをつつき続けた量</div>
    {bar('毎回エサが出る',0.25,'#8fb6d9',340,'（すぐやめる）')}
    {bar('いつ出るか分からない',0.95,'#e8505b',560,'（なかなかやめない）')}
    <div style={{position:'absolute',right:60,bottom:180,fontFamily:SANS,fontSize:26,color:'#aaa'}}>スキナーのハトの実験（イメージ。数値ではありません）</div>
  </AbsoluteFill>;};

const Stamp:React.FC<{sf:number}>=({sf})=>{const s=cl(sf,0,8,1.6,1);return <div style={{position:'absolute',left:1220,top:560,transform:`rotate(-8deg) scale(${s})`,border:'10px solid #e8505b',color:'#e8505b',fontFamily:SANS,fontWeight:900,fontSize:78,padding:'10px 34px',borderRadius:14,background:'rgba(255,255,255,.85)'}}>払い戻し 0円</div>;};
