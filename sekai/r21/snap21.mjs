import {bundle} from '@remotion/bundler';import {renderStill,selectComposition,openBrowser} from '@remotion/renderer';import path from 'path';
const serve=await bundle({entryPoint:path.resolve('src/index.ts')});
const ex='/usr/bin/google-chrome';const browser=await openBrowser('chrome',{browserExecutable:ex,chromiumOptions:{gl:'swangle'}});
const comp=await selectComposition({serveUrl:serve,id:'P21b',puppeteerInstance:browser,browserExecutable:ex});
const N=comp.durationInFrames;const fr=process.argv.slice(2).map(Number);
for(const q of fr){const f=Math.round(N*q);await renderStill({composition:comp,serveUrl:serve,output:`/tmp/p21b/s_${String(f).padStart(4,'0')}.jpg`,frame:f,imageFormat:'jpeg',jpegQuality:80,puppeteerInstance:browser,browserExecutable:ex});console.log('ok',f);}
await browser.close({silent:true});console.log(N);
