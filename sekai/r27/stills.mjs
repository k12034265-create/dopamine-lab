import {execFileSync as _ef} from 'child_process';
try{_ef('bash',[new URL('../ensure_fonts.sh',import.meta.url).pathname],{stdio:'inherit'});}catch(e){console.error('フォントが無いので書き出しを止めます');process.exit(1);}
import {renderStill,selectComposition,openBrowser} from '@remotion/renderer';
const [bd,out,frames]=process.argv.slice(2);const ex='/usr/bin/google-chrome';
const browser=await openBrowser('chrome',{browserExecutable:ex,chromiumOptions:{gl:'swangle'}});
const comp=await selectComposition({serveUrl:bd,id:(process.env.COMP||'Ep27'),puppeteerInstance:browser,browserExecutable:ex});
for(const fr of frames.split(',').map(Number)){await renderStill({composition:comp,serveUrl:bd,frame:fr,output:`${out}/s${String(fr).padStart(4,'0')}.jpg`,imageFormat:'jpeg',jpegQuality:80,puppeteerInstance:browser,browserExecutable:ex,chromiumOptions:{gl:'swangle'}});console.log('ok',fr);}
await browser.close({silent:true});
