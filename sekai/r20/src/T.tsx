import React from 'react';import {AbsoluteFill,useCurrentFrame} from 'remotion';import * as K from './DKit';import {Garden,PigField,Float,Pill3} from './C';
export const T:React.FC<{v:number}>=({v})=>{const f=useCurrentFrame();
 if(v===1){const cam=[9,9,13],look=[0,0.5,0];return <AbsoluteFill><K.DStage cam={cam} look={look} fov={34} mood="stage" area={12}><Garden f={f} pond={0.7} tree={0.6} fruit={12}/></K.DStage>
  <Float at={[-3.6,3.6,3.0]} cam={cam} look={look} fov={34}><Pill3>生活費</Pill3></Float><Float at={[1.6,1.6,1.4]} cam={cam} look={look} fov={34}><Pill3>預金の池</Pill3></Float><Float at={[4.4,4.0,-2.6]} cam={cam} look={look} fov={34}><Pill3>NISAの木</Pill3></Float></AbsoluteFill>;}
 const cam=[0,9,11],look=[0,0,0];return <AbsoluteFill><K.DStage cam={cam} look={look} fov={34} mood="stage" area={12}><K.BaseBoard w={16} d={10.5}/><PigField f={f}/></K.DStage></AbsoluteFill>;};
