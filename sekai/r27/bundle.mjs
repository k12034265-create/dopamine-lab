import {execFileSync as _ef} from 'child_process';
try{_ef('bash',[new URL('../ensure_fonts.sh',import.meta.url).pathname],{stdio:'inherit'});}catch(e){console.error('フォントが無いので書き出しを止めます');process.exit(1);}
import {bundle} from '@remotion/bundler';
import path from 'path';
const out=process.argv[2];
const b=await bundle({entryPoint:path.resolve('src/index.ts'),outDir:out,publicDir:path.resolve('public')});
console.log(b);
