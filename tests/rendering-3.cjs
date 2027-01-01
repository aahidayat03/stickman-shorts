// Run with node tests/rendering-3.cjs after installing Playwright and Chromium.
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
    const result=await page.evaluate(async lines=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const loadRows=rows=>{
        $('tx').value=rows.join('\n');
        check(load(),$('err').textContent);
      };
      loadRows([lines[0]+' | @tempo: lambat']);
      const sc=SC[0],end=Math.min(2.2,sc.d*.62);
      const values=Array.from({length:61},(_,i)=>approachProgress(sc,i*end/60,sc.d));
      check(values[0]===0&&values[60]===1,'landing');
      check(values.every((x,i)=>!i||x>=values[i-1]&&x-values[i-1]<.055),'monotonic');
      const at=t=>{frame(t);return $('cam').getAttribute('transform')};
      const view=at(.8);at(2.6);check(view===at(.8),'seek');
      const size=$('exportSize'),mode=$('exportFormat'),smooth=$('exportSmooth');
      mode.value='software-mp4';size.value='1080';$('exportFps').value='24';mode.onchange();
      smooth.checked=true;
      check(!smooth.disabled,'1080 smoothing');
      loadRows(['1 | kamar | malam | A:tenang:diam | statis | | **Halo**. | sfx:notifikasi@0.2:20']);
      await $('exportStart').onclick();
      const entry=__exportDiagnostics.at(-1);
      check(entry.success&&entry.width===1080&&entry.raster>1080,JSON.stringify(entry));
      check(entry.samples&&entry.edgeMax>1,'detail');
      check(entry.audit.frames===24&&Math.abs(entry.audit.video-1)<.01&&entry.audit.audio>0&&entry.audit.driftMs<80,'timing');
      check(!$('exportDetails').hidden&&$('exportLog').textContent.includes('selisih'),'report');
      const video=document.createElement('video');
      video.muted=true;video.playsInline=true;
      await new Promise((resolve,reject)=>{
        video.onloadeddata=resolve;video.onerror=()=>reject(Error('decode'));
        video.src=$('exportDownload').href;
      });
      check(video.videoWidth===1080&&video.videoHeight===1920,'decode dimensions');
      video.removeAttribute('src');video.load();
      return entry;
    },guide.rendering3.examples);
    console.log(result);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
