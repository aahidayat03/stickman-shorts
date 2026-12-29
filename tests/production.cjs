// Run with node tests/production.cjs after installing Playwright and Chromium.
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
      function play(line){
        $('tx').value=line;
        check(load(),$('err').textContent);
        frame(.65);
      }
      play('6 | taman | siang | A:tenang:diam | statis');
      const layer=$('distant-life'),old=layer.birds.getAttribute('d');
      frame(2);
      check(layer.birds.getAttribute('d')!==old,'birds');
      frame(.65);
      check(layer.birds.getAttribute('d')===old,'seek');
      play('5 | jalan_kota | malam | B:tenang:diam | statis');
      check(layer.car.getAttribute('display')==='inline','car');
      play('5 | ruang_tv | siang | A:tenang:diam | statis | televisi:kiri:sedang');
      check(layer.style.display==='none','location');
      const tv=OBL[0],before=tv.innerHTML;
      frame(1.1);
      check(before!==tv.innerHTML,'screen');
      play('6 | taman | siang | A:netral:mematikan:pakai_televisi | statis | televisi:kanan:sedang');
      frame(5.4);
      check(OBL[0].querySelector('[data-tv-off]')?.getAttribute('display')==='inline','TV power');
      play('4 | kafe | siang | A:gugup:diam:depan | statis');
      frame(.56);
      check(+RC.AF.neckFinish.throat.getAttribute('opacity')>.5,'swallow');
      frame(1.8);
      check(+RC.AF.neckFinish.throat.getAttribute('opacity')===0,'settle');
      play('4 | kafe | siang | D:sedih:diam:depan | statis');
      frame(1.2);
      check(+RC.DF.ft[0].getAttribute('ry')>.4,'tears');
      play('4 | kafe | siang | A:tenang:diam:bicara, B:tenang:diam | statis | | Eh, lo kenapa?');
      const sc=SC[0],q=sc.cs[0],t=dialogueScore(sc,q).beats[0].at*.6, P=M();
      performanceBeat(sc,q,P,t,null,characterTemperament(q.id));
      check(P.shrug>0,'breath');
      let routes=0,points=0;
      for(const id of Object.keys(CH)){
        play('6 | taman | siang | '+id+':tenang:jalan:kanan | statis | meja_kopi:tengah:sedang');
        const actor=SC[0].cs[0],st=actor.stage;
        const obstacles=(st.navRects||[]).filter(r=>!String(r.id).startsWith('actor-'));
        check(st.nav&&obstacles.length,'no obstacle '+id);
        routes++;
        for(let i=0;i<=60;i++){
          const pos=navAt(actor,i/10);
          check(!obstacles.some(r=>rectContains(r,pos)),'collision '+id+' at '+i);
          points++;
        }
      }
      play('4 | kafe | siang | D:tenang:mengambil:pakai_kopi_besar | statis | meja_kopi:tengah:sedang, kopi_besar:tengah:kecil\n4 | kafe | siang | D:tenang:minum | statis | meja_kopi:tengah:sedang, kopi_besar:tengah:kecil\n4 | kafe | siang | D:tenang:meletakkan:pakai_kopi_besar | statis | meja_kopi:tengah:sedang, kopi_besar:tengah:kecil');
      const sample=t=>{
        frame(t);
        const r=RC.D;
        check(!r.g.querySelector('[transform*="NaN"],[d*="NaN"]'),'cup geometry');
        return r.pr.getAttribute('transform');
      };
      const times=[.3,1.2,2.8,3.99,4,5.4,6.5,7.99,8,9.5,10.9];
      const forward=times.map(sample);
      for(let i=times.length-1;i>=0;i--)check(sample(times[i])===forward[i],'cup seek '+times[i]);
      // Reflow must preserve the page clock, word IDs, emphasis and Unicode boundaries.
      const phrase='Kenapa lo transfer **seribu**?';
      const page1=captionPages(phrase,'shorts')[0];
      check(page1.lines.join('|')==='Kenapa lo|transfer seribu?','caption balance');
      check(page1.words[3].highlight&&page1.words.length===4,'caption emphasis');
      const family='👩‍👧';
      check(screenLetters(family).length===1,'joined emoji');
      const long=sceneThemeLayout('W'.repeat(64));
      check(long.lines.length===3&&long.lines.join('')==='W'.repeat(64)&&long.width<=287,'unbroken title');
      const title='Transfer Terakhir Sebelum Ayah Pergi';
      play('4 | kafe | malam,lampu_hangat | D:curiga:diam:depan:bicara | zoom_wajah | | '+phrase+' | @tema: '+title);
      const card=$('scene-theme'),plate=$('scene-theme-plate');
      const layoutAt=t=>{
        frame(t);
        return [card.getAttribute('display'),card.getAttribute('transform'),plate.getAttribute('y'),CAPTION_PLAN.y].join('|');
      };
      const opening=layoutAt(.09);
      frame(1.9);
      const bottom=Number(plate.getAttribute('y'))+Number(plate.getAttribute('height'));
      check(bottom+35<CAPTION_PLAN.y,'theme and captions separate');
      check(card.getAttribute('aria-label')===title,'theme text');
      frame(2.21);check(card.getAttribute('display')==='none','theme exit');
      check(layoutAt(.09)===opening,'theme seek');
      RM=true;frame(.09);check(card.getAttribute('transform')==='translate(0 0.000)','quiet theme');
      RM=false;
      play('1 | kafe | siang | A:tenang:diam | statis | | Hari ini seharusnya menyenangkan. | @tema: '+title+' Ternyata Ini Rahasianya');
      const issues=Array.from(checkQuality().issues.values());
      check(issues.some(item=>item.message.includes('Judul padat')),'title speed');
      check(issues.some(item=>item.message.includes('Subtitle')),'caption speed');
      return {routes,points};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
