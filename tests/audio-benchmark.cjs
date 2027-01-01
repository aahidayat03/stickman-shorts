// Run with node tests/audio-benchmark.cjs [baseline.html] after installing Playwright and Chromium.
const {chromium, devices} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await b.newPage({...devices['iPhone 13'],acceptDownloads:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message))
    await page.route('http://localhost:3000/**',r=>r.fulfill({path:process.argv[2]||path.join(__dirname,'..','index.html'),contentType:'text/html; charset=utf-8'}));
    await page.goto('http://localhost:3000/');
    const result=await page.evaluate(()=>{
      $('tx').value=Array.from({length:120},(_,i)=>'5 | taman | siang | A:tenang:lari:'+(i%2?'kiri':'kanan')+' | statis').join('\n');
      if(!load())throw Error($('err').textContent);
      const cues=SoundEffects.events().length;
      const timing=[];let hash=0;
      for(let run=0;run<4;run++){
        let start=performance.now();
        for(let j=0;j<2400;j++){
          let pos=(j*17237)%(TOT*24000-1024);
          const a=SpeechTrack.mixedBlock(pos,1024,j%2);
          const v=new Uint32Array(a.buffer);
          for(let i=0;i<v.length;i++)hash=(Math.imul(hash,31)+v[i])|0;
        }
        timing.push(Math.round(performance.now()-start));
      }
      return {cues,timing,hash,TOT};
    });
    assert.deepEqual(errors,[]);
    assert.equal(result.TOT,600);
    assert.ok(result.cues>1000);
    console.log(result);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
