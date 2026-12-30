// Run with node tests/professional-rendering.cjs after installing Playwright and Chromium.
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
    const [file]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>document.getElementById('saveScriptGuide').click())]);
    const guide=JSON.parse(require('node:fs').readFileSync(await file.path())).scriptGuide;
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const size=$('exportSize'),fps=$('exportFps'),format=$('exportFormat'),smooth=$('exportSmooth');
      $('tx').value=guide.professionalRendering.examples[0]+' | @freeze: 0.5';
      check(load(),$('err').textContent);
      format.value='software-mp4';size.value='2160';fps.value='24';format.onchange();
      check(+size.value===1080&&size.lastElementChild.disabled,'software cap');
      check(TIMELINE_FPS===24&&+$('sl').max===60,'24 fps timeline');
      if(StickmanRecovery.appleTouch){
        fps.value='60';format.onchange();check(+fps.value===30,'apple cap');
      }
      size.value='360';fps.value='24';format.onchange();smooth.checked=true;
      check(!smooth.disabled&&StickmanRecovery.snapshot().settings.smooth,'quality');
      $('exportFileOptions').open=true;
      return {fps:TIMELINE_FPS,frames:projectFrameCount(24)};
    },guide);
    await page.waitForFunction(()=>$('renderEstimate').textContent.includes('60 frame'));
    const output=await page.evaluate(async()=>{
      const eta=new MutationObserver(()=>{
        if($('exportStatus').textContent.includes('perkiraan sisa'))window.hasETA=true;
      });
      eta.observe($('exportStatus'),{childList:true});
      await $('exportStart').onclick();
      eta.disconnect();
      const attempt=__exportDiagnostics.at(-1);
      return {attempt,eta:!!window.hasETA,ready:!!$('exportDownload').href};
    });
    assert.ok(output.ready&&output.eta);
    assert.equal(output.attempt.produced,results.frames);
    assert.equal(output.attempt.raster,720);
    assert.ok(output.attempt.reused>=10);
    if(await page.evaluate(()=>!!window.VideoEncoder)){
      await page.evaluate(()=>{
        $('exportFormat').value='offline-mp4';
        $('exportSize').value='2160';
        VideoEncoder.isConfigSupported=async c=>({supported:c.width<=1080});
        $('exportFormat').onchange();
      });
      await page.waitForFunction(()=>$('renderEstimate').textContent.includes('1080p / 24 fps'));
      assert.equal(await page.evaluate(()=>$('exportSize').value),'2160');
      await page.evaluate(async()=>{
        const promise=$('exportStart').onclick();
        setTimeout(()=>$('exportCancel').click(),30);
        await promise;
      });
      assert.ok(await page.evaluate(()=>!$('exportStart').disabled&&$('exportStatus').textContent.includes('dibatalkan')));
    }
    assert.deepEqual(errors,[]);
    console.log(results,output);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
