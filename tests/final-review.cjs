// Run with node tests/final-review.cjs after installing Playwright and Chromium.
const {chromium, devices} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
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
      const info=guide.finalReview;
      check(info.version===1219,'guide');
      $('cpn').checked=true;$('sfxEnabled').checked=true;
      start(info.examples.join('\n'));
      const choose=fps=>{
        $('exportFormat').value='software-mp4';
        $('exportFps').value=''+fps;
        $('exportFps').dispatchEvent(new Event('change'));
        check(TIMELINE_FPS===fps,'fps '+fps);
      };
      const summary=[];
      for(const fps of [30,60]){
        choose(fps);
        const report=checkQuality(),points=[...$('reviewPick').options];
        check(+$('sl').max===Math.round(8.6*fps),'timeline length');
        check(!$('reviewPoints').hidden&&report.moments.size===points.length,'select');
        for(const cue of ['Suara notifikasi','Subtitle','Gambar berhenti','Gerak lanjut']){
          const option=points.find(x=>x.text.includes(cue));
          check(option,'missing '+cue+' '+points.map(o=>o.text));
          $('reviewPick').value=option.value;
          $('reviewGo').click();
          check(!play&&T===+option.value/fps,'jump '+cue);
          if(cue==='Suara notifikasi')check(Math.abs(T-SoundEffects.events()[0].time)<1/fps,'sync');
        }
        for(const sc of SC){
          const range=sceneFrames(sc);
          const samples=reviewSamples(sc,report);
          check(samples[0].index===range.first&&samples.at(-1).index===range.last,'endpoints');
          for(const pt of samples)check(SC[atT(pt.index/fps)]===sc,'crossed cut');
        }
        seekPreviewFrame(3*fps-1);
        $('frameNext').click();check(T===3&&atT(T)===1,'frame step');
        $('frameBack').click();check(T===(3*fps-1)/fps,'reverse');
        summary.push({fps,samples:report.samples,points:points.length});
      }
      $('sfxEnabled').click();
      check($('reviewPoints').hidden,'stale');
      checkQuality();
      check(!$('reviewPick').textContent.includes('Suara notifikasi'),'muted');
      start('4 | taman | siang | A:tenang:jalan@2>berdiri@2 | statis | | Halo | @ramp: .5x>2x | @freeze: 0.5');
      const split=checkQuality();
      check(SC.length===2&&[...split.moments.values()].some(v=>v.has('Awal aksi')),'action split');
      checkQuality();check(!document.querySelector('#reviewPoints').hidden,'refresh');
      start('1 | kamar | siang | A:tenang:diam | statis | | Kalimat yang terlalu panjang untuk tampil sebentar.');
      checkQuality();
      check($('qualityIssues').children.length,'warning');
      $('qualityIssues').firstChild.click();
      check(Number.isInteger(T*60)&&T<TOT,'issue frame');
      return summary;
    },guide);
    console.log(results);
    console.log(await page.evaluate(async()=>{
     $('tx').value='1 | taman | siang | A:senang:diam:depan | statis | | Halo. | @freeze: 0.5';
     $('exportSize').value='360';$('exportFormat').value='software-mp4';$('exportFps').value='60';
     if(!load())throw Error($('err').textContent);
     seekPreviewFrame(15);await $('exportStart').onclick();
     const log=__exportDiagnostics.at(-1);
     if(!log.success||log.produced!==90||log.reused!==29||T!==.25||+$('sl').value!==15)throw Error(JSON.stringify([log,T,$('sl').value]));
     return [log.produced,log.reused,T,$('sl').value];
    }));assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
