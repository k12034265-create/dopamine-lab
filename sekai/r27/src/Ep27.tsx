// 27話「デート代の割り勘」。比喩＝テーブルの上の伝票（右下HUD：あなたの公平な割合）。
import React from 'react';
import {AbsoluteFill,useCurrentFrame,Sequence} from 'remotion';
import {T,START,TOTAL,FPS,BG,Back,Sub,P,subAt} from './kit26';
import {S0} from './sc0';
import {S1} from './sc1';
import {S2} from './sc2';
export {T,START,TOTAL,FPS};
const SC:Record<number,(p:P)=>JSX.Element>={...S0,...S1,...S2};
const NO_ZOOM=new Set([0,4,5]);
const XF=14;
const BGS=['#2a1f2a','#1f2d45','#1c2a3a','#33223a','#2a2333','#2f2a22','#1d2c3a','#3a2230','#1a3236','#2d2a1d','#2b2140','#20283f'];
const Layer:React.FC<{i:number}>=({i})=>{const f=useCurrentFrame();const n=T[i].frames;
  const p:P={i,f,n,s1:subAt(i,1)>0?subAt(i,1):-1,s2:subAt(i,2)>0&&T[i].subs.length>2?subAt(i,2):-1,s3:T[i].subs.length>3?subAt(i,3):-1};
  const fn=SC[i];const op=i===0?1:Math.min(1,f/XF);
  const z=NO_ZOOM.has(i)?1:1+0.02*f/n;
  return <AbsoluteFill style={{opacity:op}}><Back c={BGS[i%BGS.length]} f={f} seed={i}/>
    <AbsoluteFill style={{transform:`scale(${z})`}}>{fn?fn(p):null}</AbsoluteFill></AbsoluteFill>;};
export const Ep27:React.FC<{upto?:number}>=({upto})=>{const f=useCurrentFrame();
  let cur=0;for(let i=0;i<T.length;i++)if(START[i]<=f)cur=i;
  return <AbsoluteFill style={{background:'#000'}}>
    {T.map((_:any,i:number)=>{if(upto!==undefined&&i>upto)return null;const s=START[i],e=s+T[i].frames+XF;if(f<s||f>=e)return null;
      return <Sequence key={i} from={s} durationInFrames={T[i].frames+XF}><Layer i={i}/></Sequence>;})}
    <Sub i={cur} f={f-START[cur]}/></AbsoluteFill>;};
