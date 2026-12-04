import {bundle} from '@remotion/bundler';
import path from 'path';
const out=process.argv[2];
const b=await bundle({entryPoint:path.resolve('src/index.ts'),outDir:out,publicDir:path.resolve('public')});
console.log(b);
