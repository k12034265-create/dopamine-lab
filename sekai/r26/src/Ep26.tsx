// 26話「浮気率67.9%は本当か？」。比喩＝浮気の天気予報（右上HUD）。
import React from 'react';
import {AbsoluteFill,useCurrentFrame,Sequence} from 'remotion';
import {T,START,TOTAL,FPS,BG,Back,Sub,Hud,cl,P,subAt} from './kit26';
import {S1} from './sc1';
import {S2} from './sc2';
export {T,START,TOTAL,FPS};
const SC:Record<number,(p:P)=>JSX.Element>={...S1,...S2};
const NO_ZOOM=new Set([15,35,40,56,62,72,77]);
const XF=14;
const Layer:React.FC<{i:number}>=({i})=>{const f=useCurrentFrame();const n=T[i].frames;
  const p:P={i,f,n,s1:subAt(i,1)>0?subAt(i,1):-1,s2:subAt(i,2)>0&&T[i].subs.length>2?subAt(i,2):-1,s3:T[i].subs.length>3?subAt(i,3):-1};
  const fn=SC[i];const op=i===0?1:Math.min(1,f/XF);
  const z=NO_ZOOM.has(i)?1:1+0.02*f/n;
  return <AbsoluteFill style={{opacity:op}}><Back c={BG[i%BG.length]} f={f} seed={i}/>
    <AbsoluteFill style={{transform:`scale(${z})`}}>{fn?fn(p):null}</AbsoluteFill>
    {i>=6&&i<=82&&!(i>=77&&i<=81)&&i!==5?<Hud v={i<38?'？%':'10〜20%'} f={f}/>:null}</AbsoluteFill>;};
export const Ep26:React.FC=()=>{const f=useCurrentFrame();
  let cur=0;for(let i=0;i<T.length;i++)if(START[i]<=f)cur=i;
  return <AbsoluteFill style={{background:'#000'}}>
    {T.map((_:any,i:number)=>{const s=START[i],e=s+T[i].frames+XF;if(f<s||f>=e)return null;
      return <Sequence key={i} from={s} durationInFrames={T[i].frames+XF}><Layer i={i}/></Sequence>;})}
    <Sub i={cur} f={f-START[cur]}/></AbsoluteFill>;};
const missing=T.map((_:any,i:number)=>i).filter((i:number)=>!SC[i]);
if(missing.length)console.warn('missing scenes',missing.join(','));
