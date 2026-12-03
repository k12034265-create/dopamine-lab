import {renderMedia,selectComposition,openBrowser} from '@remotion/renderer';import fs from 'fs';
const [A,Z,CH]=process.argv.slice(2).map(Number);const serve='/tmp/b21f';const out='/home/claude/c21f';fs.mkdirSync(out,{recursive:true});
const ex='/usr/bin/google-chrome';const browser=await openBrowser('chrome',{browserExecutable:ex,chromiumOptions:{gl:'swangle'}});
const comp=await selectComposition({serveUrl:serve,id:'Ep21F',puppeteerInstance:browser,browserExecutable:ex});
for(let s=A;s<=Z;s+=CH){const e=Math.min(Z,s+CH-1);const fn=`${out}/f${String(s).padStart(4,'0')}-${String(e).padStart(4,'0')}.mp4`;if(fs.existsSync(fn))continue;
 await renderMedia({composition:comp,serveUrl:serve,codec:'h264',crf:18,x264Preset:'veryfast',outputLocation:fn+'.tmp.mp4',frameRange:[s,e],puppeteerInstance:browser,browserExecutable:ex,concurrency:+(process.env.CONC||2),imageFormat:'jpeg',jpegQuality:90,muted:true,chromiumOptions:{gl:'swangle'}});
 fs.renameSync(fn+'.tmp.mp4',fn);console.log('chunk',s,new Date().toISOString());}
await browser.close({silent:true});console.log('DONE');
