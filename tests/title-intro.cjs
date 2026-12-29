// Run with node tests/title-intro.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(async guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      check(guide.openingTheme.exclusive&&guide.openingTheme.seconds===2.2,'guide');
      const base='2 | kamar | siang | A:tenang:diam:depan:bicara | statis | | Kalimat pertama.';
      const title=base+' | @tema: Apa Kabar?';
      const visible=id=>getComputedStyle($(id)).display!=='none';
      $('cpn').checked=true;
      start(title+'\n'+title);
      check(Math.abs(TOT-8.4)<1e-8&&projectFrameCount(30)===252,'two openings');
      for(const style of ['kotak','shorts']){
        $('cps').value=style;
        for(const t of [0,2.19,2.2,3.9,4.2,6.39,6.4,.1,2.3]){
          frame(t);
          const intro=t<2.2||(t>=4.2&&t<6.4);
          check(visible('scene-theme')===intro&&visible('caption-group')!==intro,'overlap '+t);
          if(!intro)check($('cap').textContent.includes('Kalimat'),'lost first words');
        }
      }
      // Four seconds of identifiable PCM samples to check that neither gap consumes speech.
      const rate=24000,bytes=new Uint8Array(44+rate*8),v=new DataView(bytes.buffer);
      function tag(at,s){bytes.set(new TextEncoder().encode(s),at)}
      tag(0,'RIFF');tag(8,'WAVEfmt ');tag(36,'data');
      for(const [at,value] of [[4,bytes.length-8],[16,16],[24,rate],[28,rate*2],[40,bytes.length-44]])v.setUint32(at,value,true);
      for(const [at,value] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(at,value,true);
      for(let i=0;i<rate*4;i++)v.setInt16(44+i*2,i<rate*2?8192:-8192,true);
      const data=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(new Blob([bytes],{type:'audio/wav'}))});
      await SpeechTrack.ready();
      await SpeechTrack.restore({data,speaker:'A',enabled:true},false);
      const samples=t=>SpeechTrack.mixedBlock(Math.round(t*rate)-1,2);
      check(samples(2.2)[0]===0&&samples(2.2)[1]>.2,'first audio sample');
      check(samples(4.2)[0]>.2&&samples(4.2)[1]===0,'pause');
      check(samples(6.4)[0]===0&&samples(6.4)[1]<-.2,'resume');
      $('audioOffset').value='.5';
      check(samples(2.7)[0]===0&&samples(2.7)[1]>.2&&SpeechTrack.portable().offset===.5,'offset');
      start(base);
      check(TOT===2&&samples(.5)[1]>.2&&visible('caption-group'),'no title');
      return 'title and narration OK';
    },guide);
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
