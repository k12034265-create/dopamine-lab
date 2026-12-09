import React from 'react';
import {Composition} from 'remotion';
import {Ep27,TOTAL,START,T} from './Ep27';
const PU=11;
export const Root:React.FC=()=><>
  <Composition id="Ep27" component={Ep27} durationInFrames={TOTAL} fps={30} width={1920} height={1080}/>
  <Composition id="Ep27P" component={Ep27 as any} defaultProps={{upto:PU}} durationInFrames={START[PU]+T[PU].frames} fps={30} width={1920} height={1080}/>
</>;
