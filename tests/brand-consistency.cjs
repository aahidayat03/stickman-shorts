// Run with node tests/brand-consistency.cjs after installing Playwright and Chromium.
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
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      const demo=guide.brandConsistency.examples,card=$('message-insert');
      const visible=node=>node.getAttribute('display')==='inline';
      $('cpn').checked=true;
      $('cps').value='shorts';
      start(demo.join('\n'));
      frame(.7);
      check(visible($('scene-theme'))&&!visible(card),'opening');
      const fill=$('scene-theme-plate').getAttribute('fill');
      const gold=$('title-spark').getAttribute('fill');
      frame(2.3);
      check($('cap').querySelector('[data-highlight="1"]').getAttribute('fill')===gold,'caption');
      frame(9.1);
      check(visible(card)&&!visible($('scene-theme')),'insert');
      check(card.firstElementChild.getAttribute('fill')===fill,'matching ink');
      check(card.dataset.messageKind==='transfer','payment');
      const amount=card.lastElementChild;
      check(amount.textContent==='Rp 1.000.000'&&amount.getAttribute('fill')===gold,'amount');
      const box=amount.getBBox();
      check(box.x>39&&box.x+box.width<274,'text width');
      const still=card.innerHTML;
      frame(12.2);
      check(!visible(card)&&!visible($('scene-theme')),'reaction');
      frame(9.1);
      check(still===card.innerHTML,'seek');
      start(demo[1].replace('uang_masuk','notifikasi'));
      frame(2.9);
      check(visible(card)&&card.dataset.messageKind==='chat'&&card.innerHTML!==still,'same words, different icon');
      start(demo[1].replace(':depan',''));
      frame(2.9);
      const screen=RC.A.pr.querySelector('[data-story-text]');
      check(screen&&!visible(card)&&screen.lastElementChild.textContent==='Rp 1.000.000','side view');
      check(screen.lastElementChild.getAttribute('fill')===gold,'screen gold');
      return {version:guide.brandConsistency.version};
    },guide);
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
