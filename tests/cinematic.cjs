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
      let frames=0;
      const play=(bg,weather,actors,cam='statis',props='')=>{
        $('tx').value='5 | '+bg+' | '+weather+' | '+actors+' | '+cam+' | '+props+' | Tes gambar.';
        check(load(),$('err').textContent);
      };
      const snapshot=t=>{
        frame(t); frames++;
        const selector='[data-pose-shadow], [data-portrait-light], #distance-air, #frame-edge, #emotion-wash, [data-wet-reflection], #cam';
        const svg=$('sv');
        check(!svg.querySelector('[transform*="NaN"],[opacity="NaN"],[d*="NaN"],[transform*="Infinity"]'),'invalid SVG');
        return [...svg.querySelectorAll(selector)].map(n=>n=== $('cam')?n.getAttribute('transform'):n.outerHTML).join('');
      };
      const replay=()=>{
        const a=snapshot(1.34);
        snapshot(3.7);
        check(snapshot(1.34)===a,'seek '+$('tx').value);
      };
      play('taman','sore','A:senang:melambai');
      replay();
      const cast=()=>document.querySelector('[data-pose-shadow]').getBBox().width;
      const long=cast();
      check(+$('emotion-wash').getAttribute('opacity')>0,'warm');
      play('taman','siang','A:senang:melambai');
      snapshot(1.34);
      check(cast()<long,'sun angle');
      play('jalan_kota','malam,hujan,angin_sedang','Q9:sedih:jalan:kanan');
      replay();
      check(document.querySelector('[data-wet-reflection]'),'lamp streak');
      check(+RC.Q9.rainCloth.getAttribute('opacity')>0,'wet cloth');
      LITE=true; snapshot(1.34);
      check(!document.querySelector('[data-wet-reflection]')&&+$('emotion-wash').getAttribute('opacity')===0,'lite');
      check($('frame-edge').style.display==='none'&&+RC.Q9.edgeLight.getAttribute('opacity')===0,'lite lighting');
      LITE=false;
      play('kafe','malam,lampu_hangat,gerimis','D:curiga:mengetik_hp:depan');
      replay();
      check(!document.querySelector('[data-wet-reflection]'),'outdoor reflection survived');
      check(+RC.DF.screenArc.getAttribute('opacity')>0,'phone');
      play('kamar','siang,angin_sedang','K:tenang:diam','guncang_halus');
      replay();
      play('taman','sore','A:kaget:diam:bicara, B:tenang:diam','sutradara:A:halus');
      replay();
      play('kafe','siang','D:tenang:diam','statis','meja_kopi:tengah:sedang, kopi_besar:tengah:kecil');
      replay();
      return {frames};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
