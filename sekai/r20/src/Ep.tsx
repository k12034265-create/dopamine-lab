import React from 'react';
import {AbsoluteFill,useCurrentFrame,interpolate,useVideoConfig} from 'remotion';
import {S1,SRC} from './S1';import {S2,SRC2} from './S2';import {Sub,Chap,Src} from './C';
import tl from './tl.json';
export const Scene:React.FC<{i:number}>=({i})=>{const {fps}=useVideoConfig();const f=useCurrentFrame()*30/fps;const d=(tl as any)[i].frames;
  const body=i<45?S1(i,f,d):S2(i,f,d);const src=(SRC as any)[i]??(SRC2 as any)[i];
  const newPart=i===0||(tl as any)[i-1].part!==(tl as any)[i].part;const fi=newPart?interpolate(f,[0,10],[1,0],{extrapolateRight:'clamp'}):0;
  return <AbsoluteFill style={{background:'#000'}}>{body}{i!==89&&<Chap i={i}/>}{src&&<Src t={src}/>}<Sub i={i} f={f}/>{fi>0&&<AbsoluteFill style={{background:'#000',opacity:fi}}/>}</AbsoluteFill>;};
