import {execFileSync as _ef} from 'child_process';
try{_ef('bash',[new URL('../ensure_fonts.sh',import.meta.url).pathname],{stdio:'inherit'});}catch(e){console.error('フォントが無いので書き出しを止めます');process.exit(1);}
import {renderMedia,selectComposition,openBrowser} from '@remotion/renderer';
const [bd,out,a,b,cc]=process.argv.slice(2);const ex='/usr/bin/google-chrome';
const browser=await openBrowser('chrome',{browserExecutable:ex,chromiumOptions:{gl:'swangle'}});
const comp=await selectComposition({serveUrl:bd,id:(process.env.COMP||'Ep27'),puppeteerInstance:browser,browserExecutable:ex});
const t0=Date.now();let last=0;
await renderMedia({composition:comp,serveUrl:bd,codec:'h264',crf:19,x264Preset:'veryfast',outputLocation:out,puppeteerInstance:browser,browserExecutable:ex,concurrency:+(cc||4),frameRange:a?[+a,+b]:null,timeoutInMilliseconds:180000,imageFormat:'jpeg',jpegQuality:90,muted:true,chromiumOptions:{gl:'swangle'},onProgress:({progress})=>{if(progress-last>0.05){last=progress;console.log(Math.round(progress*100)+'%',((Date.now()-t0)/1000).toFixed(0)+'s');}}});
await browser.close({silent:true});console.log('DONE',((Date.now()-t0)/1000).toFixed(0));
