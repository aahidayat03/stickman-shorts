// Run with node tests/signature-art.cjs after installing Playwright and Chromium.
const {chromium, devices} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await b.newPage({...devices['iPhone 13'],acceptDownloads:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message))
    await page.route('http://localhost:3000/**',r=>r.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html; charset=utf-8'}));
    await page.goto('http://localhost:3000/');
    const report=await page.evaluate(async()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const play=script=>{
        $('tx').value=script;
        check(load(),$('err').textContent);
      };
      const layer=$('studio-paper');
      check(layer.parentNode===$('cam')&&(layer.compareDocumentPosition($('floor-reflections'))&Node.DOCUMENT_POSITION_FOLLOWING),'layer order');
      const run=(weather,bg='taman')=>{
        play('4 | '+bg+' | '+weather+' | A:tenang:diam:depan | statis');
        frame(1.4);
        const art=SHOT_LIGHT.art;
        check(!/NaN|Infinity/.test(layer.outerHTML),'geometry');
        return {art,sun:+layer.sun.getAttribute('opacity')};
      };
      const noon=run('siang'),dusk=run('sore'),rain=run('sore,hujan'),night=run('malam');
      check(dusk.sun>noon.sun&&dusk.sun>rain.sun,'sun shafts');
      check(noon.art.ink!==night.art.ink&&noon.art.light!==dusk.art.light,'palette');
      check(rain.art.power<dusk.art.power,'weather');
      const lamp=run('malam,lampu_hangat','kafe');
      check(!lamp.sun&&lamp.art.honey>night.art.honey,'interior');
      check(RC.AF.weave&&RC.AF.brushRim,'cloth and rim');
      const snapshot=()=>[layer,layer.wash,RC.AF.weave,RC.AF.brushRim].map(n=>n.outerHTML).join('');
      const saved=snapshot();
      frame(3.1);
      LITE=true;frame(.6);
      check(+layer.getAttribute('opacity')===0,'lite');
      LITE=false;frame(1.4);
      check(snapshot()===saved,'seek');
      const style=STY;
      try{
        STY='chibi';
        paintStudioPaper({},false,{});
        check(+layer.getAttribute('opacity')===0,'chibi');
      }finally{STY=style}
      return [noon.sun,dusk.sun,rain.sun,night.sun,lamp.sun];
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
