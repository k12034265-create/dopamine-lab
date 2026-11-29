// node render.mjs <bundleDir> <outDir> ids [s0:s1]
import {renderMedia,selectComposition,openBrowser} from '@remotion/renderer';import fs from 'fs';import path from 'path';
const [bd,out,ids,fr]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const serve=path.resolve(bd);
const I=ids.split(',').flatMap(x=>x.includes('-')?Array.from({length:+x.split('-')[1]-+x.split('-')[0]+1},(_,k)=>+x.split('-')[0]+k):[+x]);
const ex=process.env.CHROME;const browser=await openBrowser('chrome',{browserExecutable:ex,chromiumOptions:{gl:'swangle'}});
const t0=Date.now();const lim=+(process.env.LIMIT||160)*1000;
for(const i of I){const fn=`${out}/c${String(i).padStart(2,'0')}${fr?'_f'+fr.split(':')[0].padStart(4,'0'):''}.mp4`;if(fs.existsSync(fn))continue;
 if(Date.now()-t0>lim*0.35&&!fr){console.log('stop-time');break;}
 const comp=await selectComposition({serveUrl:serve,id:'S'+i,puppeteerInstance:browser,browserExecutable:ex});
 const range=fr?[+fr.split(':')[0],Math.min(+fr.split(':')[1],comp.durationInFrames-1)]:null;
 await renderMedia({composition:comp,serveUrl:serve,codec:'h264',crf:20,x264Preset:'veryfast',outputLocation:fn+'.tmp.mp4',frameRange:range,puppeteerInstance:browser,browserExecutable:ex,concurrency:+(process.env.CONC||4),imageFormat:'jpeg',jpegQuality:88,muted:true,chromiumOptions:{gl:'swangle'}});
 fs.renameSync(fn+'.tmp.mp4',fn);console.log('done',i,((Date.now()-t0)/1000).toFixed(0));}
await browser.close({silent:true});
