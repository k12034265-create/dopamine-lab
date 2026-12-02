import React from 'react';
import {Composition} from 'remotion';
import {Ep21,TOTAL} from './Ep21';
export const Root:React.FC=()=><>
  <Composition id="Ep21" component={Ep21} durationInFrames={Math.ceil(TOTAL/2)} fps={15} width={1920} height={1080}/>
  <Composition id="Ep21s" component={Ep21} durationInFrames={TOTAL} fps={30} width={1920} height={1080}/>
</>;
