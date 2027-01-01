// Run with node tests/master-production.cjs after installing Playwright and Chromium.
const {chromium, devices} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-precise-memory-info']});
  try{
    const page=await b.newPage({...devices['iPhone 13'],acceptDownloads:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message))
    await page.route('http://localhost:3000/**',r=>r.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html; charset=utf-8'}));
    await page.goto('http://localhost:3000/');
    const [file]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>document.getElementById('saveScriptGuide').click())]);
    const guide=JSON.parse(require('node:fs').readFileSync(await file.path())).scriptGuide;
    const stats=await page.evaluate(async guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const run=rows=>{
        $('tx').value=rows.join('\n');
        check(load(),$('err').textContent);
      };
      await SpeechTrack.ready();
      $('autoSound').checked=true;
      $('sfxEnabled').checked=true;
      run(guide.masterAudit3.examples);
      check(Math.abs(TOT-12.2)<1e-6,'demo');
      const rows=[
        '5 | taman | pagi,angin_sedang | A:senang:lari:kanan | luas | | Hari ini gue lari.',
        '5 | jalan_kota | malam,hujan | B:tenang:diam | statis | mobil_taksi:kiri:sedang:lantai:melaju_kanan',
        '5 | kafe | sore | A:sedih:diam:depan:bicara:ke_B, B:tenang:diam:depan, C:senang:diam:depan | sutradara | | Gue boleh cerita?',
        '5 | kamar | malam | D:curiga:membaca_hp:hp:depan | dekati_objek:D.hp:halus | | Ada pesan. | sfx:notifikasi@0.4:20 | @isi: D.hp=Sudah di depan.',
        '5 | kafe | malam | D:tenang:minum:gelas:depan | statis | | Gue tunggu.',
        '5 | taman | siang | Q8:tenang:jalan:koper_kecil:kiri | luas'
      ];
      const report=[];
      for(const minutes of [1,3,5,10]){
        const lines=Array.from({length:minutes*12},(_,i)=>rows[i%6]);
        const start=performance.now();
        run(lines);
        const loaded=Math.round(performance.now()-start);
        check(TOT===minutes*60&&SC.length===lines.length&&projectFrameCount(30)===minutes*1800,'duration '+TOT);
        const cues=SoundEffects.events();
        check(cues.length>lines.length&&cues.every(c=>c.time>=0&&c.time+c.duration<=TOT+.001),'bounds');
        function snap(i){
          const time=i*5+2.51;
          frame(time);
          check(atT(time)===i,'seek');
          const camera=$('cam').getAttribute('transform');
          check(!/NaN|Infinity/.test(camera),'geometry');
          check(!!$('cap').textContent===!!SC[i].nar&&$('cap').hasAttribute('aria-label')===!!SC[i].nar,'caption '+i);
          return [camera,$('cap').textContent,$('message-insert').getAttribute('display')].join('|');
        }
        const saved=lines.map((_,i)=>snap(i));
        const nodes=$('sv').querySelectorAll('*').length;
        for(let i=lines.length-1;i>=0;i--){const now=snap(i);check(saved[i]===now,'seek '+i+' '+saved[i]+' '+now)}
        snap(lines.length-1);
        const growth=$('sv').querySelectorAll('*').length-nodes;
        check(growth<150,'SVG growth '+growth);
        report.push({minutes,loaded,cues:cues.length,seeks:2*lines.length,nodes,growth});
      }
      // Compare the short-window index with the linear mix across second boundaries.
      run(Array.from({length:120},(_,i)=>'5 | taman | siang | A:tenang:lari:'+(i%2?'kiri':'kanan')+' | statis'));
      const count=SoundEffects.events().length;
      check(count>1000,'dense sound');
      for(const second of [0,1,4,59,178,299,596,598])for(const c of [0,1]){
        const start=second*24000,full=SpeechTrack.mixedBlock(start,49000,c);
        check(full.every(Number.isFinite)&&full.some(Boolean),'audio reference');
        for(const offset of [0,22877,23999,24000,45678,47976]){
          const part=SpeechTrack.mixedBlock(start+offset,1024,c);
          check(part.every((v,i)=>v===full[i+offset]),'PCM '+[second,c,offset]);
        }
      }
      $('autoSound').checked=false;
      check(!SoundEffects.has()&&!SpeechTrack.mixedBlock(100000,1024,0).some(Boolean),'muted');
      $('autoSound').checked=true;
      check(SoundEffects.events().length===count,'index refresh');
      $('exportFormat').value='software-mp4';$('exportSize').value='1080';$('exportFormat').onchange();
      $('exportFileOptions').open=true;
      $('exportFileOptions').dispatchEvent(new Event('toggle'));
      check($('renderEstimate').textContent.includes('bagi naskah'),'budget warning');
      return {report,count};
    },guide);
    console.log(JSON.stringify(stats));
    // Retained JS heap only. Native SVG, audio, GPU and encoder storage are separate.
    const retained=[];
    for(let pass=0;pass<4;pass++){
      await page.evaluate(()=>{
        for(let i=0;i<120;i++)frame(i*5+1.1);
        frame(0);
      });
      await page.requestGC();
      retained.push(await page.evaluate(()=>({
        nodes:$('sv').querySelectorAll('*').length,
        heapMiB:Math.round(performance.memory.usedJSHeapSize/1048576*10)/10
      })));
    }
    console.log('retained',retained);
    assert.equal(retained[1].nodes,retained[3].nodes);
    const script='3 | taman | siang | A:senang:jalan | statis | | Tes proyek lama.';
    const upload=async data=>{
      await page.evaluate(()=>$('projectTransferStatus').textContent='');
      await page.setInputFiles('#openProject',{name:'project.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
      await page.waitForFunction(()=>!!$('projectTransferStatus').textContent);
      return page.evaluate(()=>[$('projectTransferStatus').textContent,$('tx').value,$('autoSound').checked,TOT]);
    };
    const old={kind:'stickman-shorts-project',version:1,script,settings:{cpn:true},karakter:{}};
    const opened=await upload(old);
    assert.match(opened[0],/^Proyek dibuka/);
    assert.deepEqual(opened.slice(1),[script,false,3]);
    const [saved]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>$('downloadProject').click())]);
    const copy=JSON.parse(require('fs').readFileSync(await saved.path()));
    assert.deepEqual(await upload(copy),opened);
    const rejected=await upload({...old,version:99,script:'invalid'});
    assert.match(rejected[0],/^Proyek tidak dibuka/);
    assert.deepEqual(rejected.slice(1),opened.slice(1));
    assert.deepEqual(errors,[]);
    console.log('project v1, round trip, invalid file OK');
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
