// Run with node tests/hair-evolution.cjs after installing Playwright and Chromium.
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
    const result=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const info=guide.hairEvolution;
      check(info.version===1541,'guide');
      $('tx').value=info.examples.join('\n');check(load(),$('err').textContent);
      function snap(t){
        frame(t);const r=RC.Q7;
        check(r.tufts.getAttribute('transform')===r.hairFringe.getAttribute('transform'),'projection');
        const paths=[r.lowLocks,r.highLocks,r.bobBack.glints].map(n=>n.getAttribute('d'));
        check(paths.every(x=>x&&!/NaN|Infinity/.test(x)),'finite');
        return paths.join('|');
      }
      const first=snap(1);
      check(first!==snap(6),'wind');
      check(first===snap(1),'seek');
      const r=RC.Q7;
      fringeLayers(r,0,0);const rest=r.lowLocks.getAttribute('d');
      fringeLayers(r,4,1);const gust=r.lowLocks.getAttribute('d');
      check(rest!==gust&&rest.match(/M[^Q]+/g).join()===gust.match(/M[^Q]+/g).join(),'roots');
      LITE=true;frame(2);check(r.tufts.getAttribute('display')==='none'&&!r.bobBack.glints.getAttribute('d'),'lite');
      return info.version;
    },guide);
    assert.deepEqual(errors,[]);console.log(result);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
