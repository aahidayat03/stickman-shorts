// Run with node tests/cinematic-direction.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      const info=guide.cinematicDirection;
      check(info.version===1189,'guide');
      const lines=info.examples,solo=lines[0],cam=(i,t)=>cameraFor(SC[i],t);
      const delta=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y),Math.abs(a.z-b.z));
      start(lines.join('\n'));
      let frames=0,peak=0;
      for(let i=0;i<SC.length;i++){
        const sc=SC[i],last=cam(i,sc.d);
        if(i)check(delta(cam(i-1,SC[i-1].d),cam(i,0))<.001,'join '+i);
        for(let k=0;k<=sc.d*30;k++){
          const t=k/30,c=cam(i,t);
          check([c.x,c.y,c.z].every(Number.isFinite)&&c.z>0,'invalid '+i+' '+t);
          if(i)check(c.z>2.3,'wide reset '+i+' '+t);
          if(k){
            const prev=cam(i,(k-1)/30);
            peak=Math.max(peak,Math.abs(Math.log(c.z/prev.z)));
          }
          frames++;
        }
        cam(i,.12);
        check(delta(cam(i,sc.d),last)<.00001,'seek '+i);
      }
      check(peak<.09,'zoom rate '+peak);
      check(cam(1,2.9).z>cam(1,.1).z,'accent');
      check(cam(2,1.3).shot==='Detail benda'&&cam(2,3).shot==='Reaksi wajah','reveal');
      check(delta(cam(2,1.15),cam(2,1.8))<.001&&delta(cam(2,3),cam(2,3.9))<.001,'steady insert and reaction');
      start('5 | kamar | siang | A:tenang@3.4>heran:membaca:buku_baca | sutradara:A:halus');
      check(cam(0,2).shot==='Detail benda'&&cam(0,4).shot==='Reaksi wajah','book reveal');
      const book=cam(0,3.2);
      cam(0,.1);
      check(delta(book,cam(0,3.2))<.001,'page turn seek');
      $('cpn').checked=true;
      for(const placement of ['atas','tengah','bawah']){
        $('cpp').value=placement;
        start(solo);
        const sc=SC[0],q=sc.cs[0],band=cameraSafeBand(sc);
        for(let k=60;k<120;k++){
          const t=k/30,c=cam(0,t),s=actorState(sc,q,t,t);
          const y=320+(s.head[1]-c.y)*c.z,r=headEnvelope(q,s.scale)*c.z;
          check(y-r>=band.top-.01&&y+r<=band.bottom+.01,'caption '+placement);
        }
        check(delta(cam(0,2.2),cam(0,3.9))<.001,'head bob '+placement);
      }
      $('cpp').value='bawah';
      start(solo+' | @tema: Kabar Apa?');
      check(cam(0,0).shot==='Pembuka'&&cam(0,3.9).focus==='A','title');
      start(solo.replace('4 |','1 |'));
      check(delta(cam(0,0),cam(0,.99))<.001,'short');
      start(solo+' | @tempo: 2x');
      check(cam(0,3.8).z>cam(0,.1).z,'tempo');
      start(solo+' | @freeze: 0.8');
      const pace=SC[0].pace,mid=(pace.duration-pace.hold)/2;
      check(delta(cam(0,pace.source(mid)),cam(0,pace.source(mid+.79)))<.001,'freeze');
      start(solo+'\n'+solo.replace('kamar','taman'));
      check(cam(1,.1).shot==='Pembuka','location');
      start(solo+'\n'+solo.replace(':halus',':cut'));
      check(!continuousSolo(SC[1],SC[1].cs[0]),'cut');
      start(solo+'\n'+solo);
      RM=true;
      check(!continuousSolo(SC[1],SC[1].cs[0]),'reduced motion');
      return {frames,peak};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
