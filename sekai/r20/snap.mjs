// node snap.mjs out_dir ids(0,1,5-9) fracs(0.15,0.5,0.85)
import {bundle} from '@remotion/bundler';import {renderStill,selectComposition,openBrowser} from '@remotion/renderer';import path from 'path';import fs from 'fs';
const [out,ids,fr='0.5']=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const I=ids.split(',').flatMap(x=>x.includes('-')?Array.from({length:+x.split('-')[1]-+x.split('-')[0]+1},(_,k)=>+x.split('-')[0]+k):[+x]);
const serve=await bundle({entryPoint:path.resolve('src/index.ts')});
const ex=process.env.CHROME||'/usr/bin/google-chrome';
const browser=await openBrowser('chrome',{browserExecutable:ex,chromiumOptions:{gl:process.platform==='darwin'?'angle':'swangle'}});
for(const i of I){const comp=await selectComposition({serveUrl:serve,id:'S'+i,puppeteerInstance:browser,browserExecutable:ex});
 for(const q of fr.split(',')){const frame=Math.min(comp.durationInFrames-1,Math.round(comp.durationInFrames*+q));
  await renderStill({composition:comp,serveUrl:serve,output:`${out}/s${String(i).padStart(2,'0')}_${q}.jpg`,frame,imageFormat:'jpeg',jpegQuality:80,puppeteerInstance:browser,browserExecutable:ex});}
 console.log('ok',i);}
await browser.close({silent:true});
