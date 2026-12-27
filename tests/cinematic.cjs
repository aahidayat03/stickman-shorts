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
        const selector='[data-pose-shadow], [data-portrait-light], #distance-air, #frame-edge, #emotion-wash, #set-contrast, [data-wet-reflection], #cam';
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
      const field=$('set-contrast');
      const covers=()=>{
        const b=field.pool.getBBox();
        check(b.x<=0&&b.y<=0&&b.x+b.width>=360&&b.y+b.height>=640,'partial falloff');
      };
      play('taman','sore','A:tenang:diam, D:sedih:diam','luas');
      replay();
      check(field.dataset.composition==='pair'&&field.nextElementSibling===$('floor-reflections'),'pair light order');
      const warm=SHOT_LIGHT.warm;
      play('kantor','malam,hujan','A:tenang:pegang_hp:hp:depan','dekati_objek:A.hp:halus');
      snapshot(.2);
      check(warm>SHOT_LIGHT.warm,'daylight color');
      snapshot(3);
      check(field.dataset.composition==='objek','object focus');
      covers();
      for(const x of [-400,500])for(const y of [-400,800]){
        composeSet(SC[0],{x:180,y:320,z:1},{amount:1,kind:'objek',box:{left:x,right:x+12,top:y,bottom:y+15}});
        covers();
      }
      play('kafe','malam,lampu_hangat','D:curiga:diam:depan:bicara','zoom_wajah');
      replay();
      check(field.dataset.composition==='wajah','portrait light');
      const box={left:130,right:230,top:130,bottom:250};
      const right=cameraPortraitFit(box,SC[0],2.7,184,20);
      check(right.x>180&&180+(box.left-right.x)*right.z>=23.99,'lead room');
      const position=$('cpp').value;
      $('cpp').value='atas';
      const raised=cameraPortraitFit(box,SC[0],2.7,184,20);
      check(320+(box.top-raised.y)*raised.z>=cameraSafeBand(SC[0]).top,'top caption clearance');
      $('cpp').value=position;
      check(shotLight({...SC[0].A,sil:1},true)===null,'silhouette preserved');
      LITE=true;snapshot(1);
      check(field.style.display==='none'&&!SHOT_LIGHT,'lite reset');
      LITE=false;RM=true;snapshot(1);
      const still=field.pool.getBBox();
      check(Math.abs(still.x+still.width/2-180)<.01,'reduced motion center');
      RM=false;
      return {frames};
    });
    await page.evaluate(()=>{$('fileDownloads').open=true;$('assetDownloads').open=true});
    const [file]=await Promise.all([page.waitForEvent('download'),page.locator('#saveScriptGuide').click()]);
    const {cinematicLighting}=JSON.parse(require('node:fs').readFileSync(await file.path())).scriptGuide;
    assert(cinematicLighting.version>=982);
    assert(cinematicLighting.rules.some(rule=>rule.includes('dekati_objek')));
    assert(cinematicLighting.examples.includes('jam_emas'));
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
