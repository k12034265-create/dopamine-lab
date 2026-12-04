import React from 'react';
import {Composition} from 'remotion';
import {Ep25,TOTAL} from './Ep25';
export const Root:React.FC=()=><>
  <Composition id="Ep25" component={Ep25} durationInFrames={TOTAL} fps={30} width={1920} height={1080}/>
</>;
