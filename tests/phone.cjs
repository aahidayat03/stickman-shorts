// Run with node tests/cinematic.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const line=(view,cut='halus')=>'4 | kamar | siang | A:tenang:membaca_hp'+view+' | dekati_objek:A.hp:'+cut+' | | Ada pesan baru. | sfx:notifikasi@0.4:27 | @isi: A.hp=Gue di depan';
      function start(script){
        $('tx').value=script;
        check(load(),$('err').textContent);
      }
      const layer=$('message-insert');
      start(line(':depan'));
      frame(.1);
      check(layer.getAttribute('display')==='none','premature message');
      let prior=0,peak=0;
      for(let i=0;i<=66;i++){
        const u=approachProgress(SC[0],i/30,4);
        check(u>=prior&&u<=1,'zoom reversed');
        peak=Math.max(peak,u-prior);
        prior=u;
      }
      check(prior===1&&peak<.021,'uneven zoom');
      frame(2.8);
      check(layer.getAttribute('display')==='inline'&&layer.textContent.includes('Gue'),'front message');
      const watcher=new MutationObserver(()=>{});
      watcher.observe(layer,{attributes:true,childList:true,subtree:true});
      frame(2.9);
      check(!watcher.takeRecords().length,'static chat repainted');
      watcher.disconnect();
      frame(.1);
      check(layer.getAttribute('display')==='none','stale message');
      start(line(''));
      for(const t of [1.1,2.9,1.1]){
        frame(t);
        const screen=RC.A.pr.querySelector('[data-screen-ui="phone"]');
        check(screen&&screen.querySelector('[data-story-text]'),'side message');
        const a=phoneMatrix(screen),b=$('cam').getCTM().inverse().multiply(screen.getCTM());
        for(const k of 'abcdef')check(Math.abs(a[k]-b[k])<.001,'phone matrix '+k);
      }
      start(Array(6).fill(line(':depan')).join('\n'));
      const shot=SC.at(-1),original=cameraFor;
      let calls=0;
      cameraFor=function(...args){calls++;return original(...args)};
      const end=cameraFor(shot,3);
      check(calls===1,'recursive zoom after settle');
      const middle=cameraFor(shot,1);
      check(calls===3,'recursive zoom during approach');
      cameraFor=original;
      check(JSON.stringify(middle)===JSON.stringify(cameraFor(shot,1)),'seek drift');
      start(line(':depan','cut'));
      check(cameraFor(SC[0],0).z>2&&end.z>2,'lost close-up');
      return {calls,peak};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
