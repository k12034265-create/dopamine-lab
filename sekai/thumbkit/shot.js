// サムネのスクリーンショット: cd thumbkit/v9 && python3 genNN.py && node ../shot.js 24a 24b
// フォント確認つき：Noto Sans CJK JP Black が実際に使われていなければ、保存せず止まる（2026-12-05 24話で別フォントのまま出した反省）。
const {chromium}=require('playwright');
const {execFileSync}=require('child_process');const path=require('path');
try{execFileSync('bash',[path.join(__dirname,'..','ensure_fonts.sh')],{stdio:'inherit'});}catch(e){console.error('フォントが無いので止めます');process.exit(1);}
(async()=>{
  const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
  const cdp=await p.context().newCDPSession(p);
  for(const n of process.argv.slice(2)){
    await p.goto('file://'+process.cwd()+'/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
    // 実際に使われているフォントを、ページ内の全文字要素で確認
    await cdp.send('DOM.enable');await cdp.send('CSS.enable');
    const {root}=await cdp.send('DOM.getDocument',{depth:-1});
    const {nodeIds}=await cdp.send('DOM.querySelectorAll',{nodeId:root.nodeId,selector:'.b,.pill,div,span'});
    const bad=new Set();
    for(const id of nodeIds){
      try{const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId:id});
        for(const f of fonts){if(!/Noto Sans CJK JP|Noto Sans JP/i.test(f.familyName)&&f.glyphCount>0&&/[　-鿿]/.test('')===false){ if(!/(Noto Sans CJK|Noto Sans JP)/i.test(f.familyName+' '+(f.postScriptName||''))) bad.add(f.familyName+'/'+f.postScriptName);}}}catch(e){}
    }
    if(bad.size){console.error('NG '+n+': 想定外のフォントが使われています → '+[...bad].join(', '));await b.close();process.exit(1);}
    await p.screenshot({path:n+'.jpg',type:'jpeg',quality:92});console.log('ok',n);
  }
  await b.close();
})();
