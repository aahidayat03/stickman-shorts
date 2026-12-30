// Run with node tests/production-audit.cjs after installing Playwright and Chromium.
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
    const read=async id=>{
      const [d]=await Promise.all([page.waitForEvent('download',{timeout:180000}),page.evaluate(id=>document.getElementById(id).click(),id)]);
      return JSON.parse(require('node:fs').readFileSync(await d.path()));
    };
    const results=await page.evaluate(async guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      const line=guide.finalProductionAudit.examples[0];
      $('autoSound').checked=$('sfxEnabled').checked=$('cpn').checked=true;
      start(line);
      const checkReport=pattern=>{
        const r=checkQuality(),text=$('qualityIssues').textContent;
        check(pattern.test(text),pattern+' '+text);
        return r;
      };
      const rate=24000,bytes=new Uint8Array(44+rate*8),v=new DataView(bytes.buffer);
      function tag(at,s){bytes.set(new TextEncoder().encode(s),at)}
      tag(0,'RIFF');tag(8,'WAVEfmt ');tag(36,'data');
      for(const [at,value] of [[4,bytes.length-8],[16,16],[24,rate],[28,rate*2],[40,bytes.length-44]])v.setUint32(at,value,true);
      for(const [at,value] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(at,value,true);
      const wav=()=>new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(new Blob([bytes],{type:'audio/wav'}))});
      await SpeechTrack.ready();
      bytes.fill(0,44);
      await SpeechTrack.restore({data:await wav(),speaker:'A'},false);
      checkReport(/Tidak terdeteksi suara/);
      for(let i=0;i<rate*4;i++)v.setInt16(44+i*2,8192,true);
      const data=await wav();
      await SpeechTrack.restore({data,volume:0,offset:9},false);
      checkReport(/Volume rekaman/);
      checkReport(/mulai setelah/);
      const change=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new Event('change'))};
      change('audioVolume',100);
      change('audioOffset',0);
      start('4 | kafe | malam | A:tenang:diam:bicara, B:tenang:diam:bicara | statis | | Iya.');
      checkReport(/Beberapa mulut/);
      start(line);
      frame(2.6);
      const previous=CAPTION_PLAN;
      checkReport(/terpotong/);
      change('audioOffset',.6);
      check($('reviewPoints').hidden&&!$('auditDownload').onclick,'stale report');
      frame(2.6);
      check(CAPTION_PLAN!==previous&&CAPTION_PLAN.starts[0]>.55,'replan captions');
      $('exportFormat').value='software-mp4';
      for(const requested of [60,30,24]){
        change('exportFps',requested);
        const fps=TIMELINE_FPS;
        check(fps===Math.min(requested,30),'iPhone fps limit');
        const report=checkReport(/terpotong/);
        const points=[...report.moments];
        check(points.some(([i,set])=>set.has('Awal suara')&&Math.abs(i/fps-2.8)<1/fps),'voice');
        check(points.some(([i,set])=>[...set].some(x=>x.startsWith('Otomatis '))&&i/fps>=2.2),'effects after title');
        check(points.every(([i])=>i>=0&&i<projectFrameCount(fps)),'bounds');
      }
      return projectFrameCount(TIMELINE_FPS);
    },guide);
    const audit=await read('auditDownload');
    assert.equal(audit.frames,results);
    assert.equal(audit.fps,24);
    assert.ok(audit.issues.every(x=>x.frame>=0&&x.frame<results));
    assert.ok(!/base64|Gue sudah|Siapa yang/.test(JSON.stringify(audit)));
    assert.deepEqual((await read('saveAssetDB')).scriptGuide,guide);
    assert.deepEqual(errors,[]);
    console.log('Audit OK',audit.frames,audit.samples,audit.effects);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
