// Run with node tests/mobile-captions.cjs after installing Playwright and Chromium.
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
      $('cpn').checked=true;
      check(guide.mobileCaptions.version===1058&&guide.guideVersion>=607,'guide');
      const example=guide.mobileCaptions.example;
      for(const [raw,phrase] of [
        ['Gue cuma punya uang Rp 5.000 buat makan hari ini.','Rp 5.000'],
        ['Gue cuma mau cari **makan siang**','makan siang'],
        ['Gue pulang jam 10.30 WIB besok.','jam 10.30 WIB'],
        ['Gue baru tahu siapa dia tadi','dia tadi']
      ]){
        const pages=captionPages(raw,'shorts');
        check(pages.some(p=>p.lines.some(l=>l.includes(phrase))),phrase);
        check(pages.flatMap(p=>p.words.map(w=>w.text)).join(' ')===captionTokens(raw).text,'lost text');
      }
      const joined='👨‍👧'.repeat(25);
      check(captionPages(joined,'shorts').flatMap(p=>p.words.map(w=>w.text)).join('')===joined,'graphemes');
      let count=0;
      for(const style of ['shorts','kotak'])for(const where of ['atas','tengah','bawah']){
        $('cpp').value=where;$('cps').value=style;
        start(example);
        frame(.6);
        const theme=$('scene-theme-plate').getBBox();frame(2.8);const box=$('caption-plate').getBBox();
        check(box.y>=40&&box.y+box.height<=550,'safe bounds');
        check(theme.y+theme.height<box.y||box.y+box.height<theme.y,'collision');
        check($('captionHint').textContent.includes('tercepat'),'hint');
        const before=$('cap').textContent;
        frame(6);frame(2.8);
        check(before===$('cap').textContent,'seek');
        count++;
      }
      $('cps').value='shorts';
      for(const pace of ['@tempo: 2x','@tempo: 0.5x','@freeze: 0.8']){
        start('5 | kamar | siang | A:tenang:diam | luas |  | Tadi gue udah ke sana. Ya. | '+pace);
        const sc=SC[0],pages=captionPages(sc.nar,'shorts');
        const times=captionReadingTimes(sc,captionStartTimes(sc,pages));
        check(times.length===2&&Math.min(...times)>=.6499,'duration '+pace+' '+times);
      }
      start('2 | kamar | siang | A:tenang:membaca_hp:depan | dekati_objek:A.hp:halus | | Ada pesan baru. | sfx:notifikasi@0.4:27 | @isi: A.hp=Gue di depan | @tema: Siapa Itu?');
      frame(.35);
      check($('scene-theme').getAttribute('display')==='inline','intro');
      frame(3.98);
      check($('message-insert').getAttribute('display')==='inline'&&$('scene-theme').getAttribute('display')==='none','message');
      return {count};
    },guide);
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
