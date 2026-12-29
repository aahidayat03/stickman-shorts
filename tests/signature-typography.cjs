// Run with node tests/signature-typography.cjs after installing Playwright and Chromium.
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
      const demo=guide.signatureTypography.examples.join('\n');
      const ink=$('caption-ink'),title=$('scene-theme');
      $('cpn').checked=true;
      $('cps').value='shorts';
      start(demo);
      frame(.7);
      const bounds=title.getBBox();
      check($('scene-theme-text').children.length===2&&bounds.width<=287&&bounds.y+bounds.height<180,'title bounds');
      check(ink.querySelectorAll('path').length===1,'one stroke per phrase');
      const intro=title.outerHTML;
      frame(5.6);
      check(title.getAttribute('display')==='none','title exit');
      check(ink.querySelector('path').getAttribute('opacity')==='1','stroke visible');
      const stroke=ink.outerHTML;
      frame(8.2);
      frame(.7);
      check(title.outerHTML===intro,'title seek');
      frame(5.6);
      check(ink.outerHTML===stroke,'stroke seek');
      for(const [raw,expected] of [['Rp 3.000','Rp 3.000'],['5 menit','5 menit'],['**utang Bapak** 123','utang Bapak']]){
        const marked=captionPages(raw,'shorts').flatMap(p=>p.words.filter(w=>w.highlight).map(w=>w.text));
        check(marked.join(' ')===expected,raw+' got '+marked);
      }
      for(const reduced of [true,false]){
        RM=reduced;LITE=!reduced;
        start(demo);frame(.13);
        check(ink.outerHTML===stroke,'static ink');
        check($('title-spark').getAttribute('transform').endsWith('scale(1)'),'static title');
      }
      $('cps').value='kotak';
      start(demo);frame(3.2);
      check(ink.querySelector('rect')&&!ink.querySelector('path'),'plain caption');
      $('cpn').checked=false;
      frame(3.6);
      check(ink.getAttribute('display')==='none','hidden ink');
      return {version:guide.signatureTypography.version};
    },guide);
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
