// Run with node tests/environment-2.cjs after installing Playwright and Chromium.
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
    const guide=JSON.parse(require('node:fs').readFileSync(await file.path())).scriptGuide.environment2;
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function play(line){
        $('tx').value=line;
        check(load(),$('err').textContent);
        frame(.65);
      }

      check(guide.version===1411,'guide');
      let floors=0;
      for(const id of Object.keys(BG)){
        if(BG[id].sk)continue;
        const near=backgroundFinish(id,BG[id]).near;
        if(near.includes('data-floor-rays')){
          floors++;
          check(!/NaN|Infinity/.test(near),'rays '+id);
        }
      }
      check(floors>0,'floor coverage');
      for(const [i,id] of guide.locations.entries()){
        play(guide.examples[i]);
        check(SC[0].bg===id,id);
        const near=$('near');
        const svg=backgroundFinish(id,BG[id]).near;
        check(svg.includes('data-environment="'+id+'"')&&!/NaN|Infinity/.test(svg),'snapshot '+id);
        check($('cam').querySelector('[data-set-contact]'),'contact '+id);
        for(const t of [.1,1.25,2.4,.1]){
          frame(t);
          check(near.querySelectorAll('[data-environment]').length===1,'duplicates '+id);
          check(!$('cam').querySelector('[transform*="NaN"],[transform*="Infinity"]'),id);
        }
        if(id==='kamar'||id==='kafe'){
          const material=id==='kamar'?'linen':'oak';
          check($('chars').querySelector('[data-solid] [data-set-material="'+material+'"]'),'mount '+id);
          if(id==='kamar')check(BG_FRONT.every(n=>+n.getAttribute('opacity')===0),'wide shot posts');
        }
        if(id==='taman'){
          const bench=near.querySelector('[data-set-material="teak"]').getBBox();
          check(bench.width>=140&&Math.abs(bench.y+bench.height-550)<8,'bench contacts');
        }
        LITE=true;frame(.5);
        check([...$('cam').querySelectorAll('[data-bg-detail="set-finish"]')].every(n=>n.style.display==='none'),'lite '+id);
        LITE=false;frame(.5);
      }
      play('4 | jalan_kota | siang | A:tenang:diam | geser_kanan');
      const plane=t=>{frame(t);return $('mid').skyline.getAttribute('transform')};
      const first=plane(.25);
      check(first!==plane(3.5)&&first===plane(.25),'parallax seek');
      RM=true;check(plane(.25)===plane(3.5),'reduced parallax');RM=false;
      check(trafficScale(410)<trafficScale(490)&&Math.abs(33*trafficScale(540)-WORLD_DIMENSIONS.mobil[1])<.01,'scale');
      for(const id of ['kursi_makan','meja_belajar','meja_makan','meja_kopi'])
        check(OD[id].s.includes('data-set-hardware'),'hardware '+id);
      check(OD.kopi_besar.s.includes('porcelain'),'cup');
      return {floors,locations:guide.locations.length};
    },guide);
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
