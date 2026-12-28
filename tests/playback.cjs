// Run with node tests/playback.cjs after installing Playwright and Chromium.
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
    await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      $('tx').value='6 | taman | siang | A:tenang:diam:depan | statis';
      check(load(),$('err').textContent);
      frame(.025);
      check(+$('sl').value===0,'timeline advanced before frame boundary');
      const original=window.requestAnimationFrame,queued=[];
      window.requestAnimationFrame=cb=>queued.push(cb);
      const next=dt=>queued.shift()(last+dt);
      try{
        $('rs').onclick();
        $('rs').onclick();
        check(queued.length===1,'duplicate restart loop');
        next(-2);
        check(T===0,'stale timestamp');
        next(40);
        check(Math.abs(T-.04)<1e-6,'incorrect elapsed time');
        SLOW=45;
        next(42);
        check(previewLite&&!LITE&&!$('lt').checked,'automatic quality leaked');
        check($('frame-edge').style.display==='none','preview still full detail');
        $('pp').onclick();
        check(!play&&$('frame-edge').style.display!=='none','pause lost detail');
        next(40);
        check(!queued.length,'pause left playback running');
        $('lt').checked=true;
        $('lt').onchange();
        check(LITE&&!previewLite,'manual quality ignored');
        check(load()&&LITE,'load lost manual choice');
      }finally{
        window.requestAnimationFrame=original;
      }
    });
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
