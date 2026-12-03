import React from 'react';
import {Composition} from 'remotion';
import {Ep24,TOTAL} from './Ep24';
export const Root:React.FC=()=><>
  <Composition id="Ep24" component={Ep24} durationInFrames={TOTAL} fps={30} width={1920} height={1080}/>
</>;
