import {renderStill,selectComposition,openBrowser} from '@remotion/renderer';import fs from 'fs';
const serve='/tmp/b21f';const tl=JSON.parse(fs.readFileSync('src/tl.json'));const S=[];let a=0;for(const x of tl){S.push(a);a+=x.frames;}
const ex='/usr/bin/google-chrome';const browser=await openBrowser('chrome',{browserExecutable:ex,chromiumOptions:{gl:'swangle'}});
const comp=await selectComposition({serveUrl:serve,id:'Ep21F',puppeteerInstance:browser,browserExecutable:ex});
const [A,Z]=process.argv.slice(2,4).map(Number);const qs=(process.argv[4]||'0.6').split(',').map(Number);const out=process.env.OUT||'/tmp/sf';fs.mkdirSync(out,{recursive:true});
for(let si=A;si<=Z;si++){if(si<=14||(si>=36&&si<=45))continue;for(const q of qs){const f=Math.round((S[si]+tl[si].frames*q)/2);
 await renderStill({composition:comp,serveUrl:serve,output:`${out}/s${String(si).padStart(3,'0')}_${Math.round(q*100)}.jpg`,frame:f,imageFormat:'jpeg',jpegQuality:75,scale:0.5,puppeteerInstance:browser,browserExecutable:ex});}}
await browser.close({silent:true});console.log('done');
