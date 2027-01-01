// Run with node tests/master-visual.cjs after installing Playwright and Chromium.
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
    const result=await page.evaluate(guide=>{
      function check(ok,label){if(!ok)throw Error(label)}
      function play(line){
        $('tx').value=line;
        check(load(),$('err').textContent);
      }
      const visible=id=>$(id).getAttribute('display')!=='none';
      let scripts=0,shown=0,closest=Infinity,checks=0;
      const layer=$('message-insert');
      function sample(t){
        frame(t);
        const title=t<2.2;
        check(visible('scene-theme')===title&&visible('caption-group')!==title,'title '+t);
        if(title)check(!visible('message-insert'),'message in title');
        if(visible('message-insert')&&+layer.getAttribute('opacity')>=.2){
          const a=layer.querySelector('rect').getBoundingClientRect();
          const b=$('caption-plate').getBoundingClientRect();
          const scale=$('sv').getBoundingClientRect().width/360;
          const gap=Math.max(a.top-b.bottom,b.top-a.bottom)/scale;
          check(a.height>0&&b.height>0&&gap>=7,'card clearance '+gap+' '+$('tx').value);
          closest=Math.min(closest,gap);shown++;
        }
        checks++;
        return JSON.stringify([$('cam').getAttribute('transform'),CAPTION_PLAN.y,$('cap').textContent,
          visible('message-insert')&&layer.getAttribute('transform'),visible('message-insert')&&layer.textContent]);
      }
      for(const cam of ['dekati_objek:A.hp:halus','fokus_objek:A.hp:cut','makro_objek:A.hp:halus','sutradara:A:halus']){
        for(const txt of ['Ada pesan.','Pulang ya, Nak.','Jangan pulang malam hari ini.']){
          for(const pos of ['atas','tengah','bawah'])for(const style of ['shorts','kotak']){
            $('cpp').value=pos;$('cps').value=style;
            play('5 | kamar | malam | A:tenang:membaca_hp:depan | '+cam+' | | Gue baru sadar kalau pesan itu dari ibu. | @isi: A.hp='+txt+' | @tema: Kenapa Ibu Menelepon?');
            scripts++;
            const times=[.4,2.199,2.2,2.9,3.6,4.8,6.8],before=shown;
            const saved=times.map(sample);
            if(cam.startsWith('dekati_objek')||cam.startsWith('fokus_objek'))check(shown>before,'missing card '+cam);
            for(const i of [5,3,1])check(saved[i]===sample(times[i]),'seek '+cam+' '+times[i]);
          }
        }
      }
      $('cpp').value='tengah';$('cps').value='shorts';
      play(guide.masterAudit2.examples.join('\n'));
      sample(2.4);
      check(!visible('message-insert'),'early cue');
      const read=sample(5);
      check(visible('message-insert')&&layer.textContent.includes('Pulang'),'notification');
      sample(8);check(!visible('message-insert'),'stale card');
      check(read===sample(5),'return from reaction');
      const totals={scripts,checks,shown,closest};
      for(const pos of ['atas','tengah','bawah']){
        $('cpp').value=pos;
        play(guide.masterAudit2.examples.join('\n'));
        for(const t of [4.6,5.5,6.9]){
          sample(t);
          check(visible('message-insert')&&+layer.getAttribute('opacity')>.2,'hidden '+pos);
          const sc=SC[0],u=sourceAt(sc,t),cam=cameraFor(sc,u);
          const box=cameraObjectBounds(sc,sc.cameraTarget,u);
          const top=320+(box.top-cam.y)*cam.z,bottom=320+(box.bottom-cam.y)*cam.z;
          const y=CAPTION_PLAN.y;
          check(y+34<top||y-34>bottom,'covered phone '+pos);
          const a=actorState(sc,sc.cs[0],u,u);
          const head=320+(a.head[1]-cam.y)*cam.z;
          check(Math.abs(head-y)>34+headEnvelope(sc.cs[0],a.scale)*.83*cam.z,'covered face '+pos);
        }
      }
      return {...totals,framing:9};
    },guide);
    console.log(result);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
