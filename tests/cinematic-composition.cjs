// Run with node tests/cinematic-composition.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=680);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      check(info.version>=1618,'guide');
      const lines=info.examples;
      play(lines);
      const shot=(sc,t)=>cameraFor(sc,t);
      const screen=(sc,t,q)=>{
        const cam=shot(sc,t),s=actorState(sc,q,t,sc.s+t);
        return {x:180+(s.head[0]-cam.x)*cam.z,y:320+(s.head[1]-cam.y)*cam.z,
          r:headEnvelope(q,s.scale)*cam.z,feet:320+(s.footY-cam.y)*cam.z};
      };
      check(screen(SC[0],3,SC[0].cs[0]).x<160,'look right');
      check(screen(SC[1],3,SC[1].cs[0]).x>200,'look left');
      check(shot(SC[2],3).shot==='Tatapan berdua','silent pair');
      let count=0;
      const diff=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y),Math.abs(a.z-b.z));
      function audit(sc){
        const band=cameraSafeBand(sc),anchor=shot(sc,2);
        for(let i=15;i<sc.d*15;i++){
          const t=i/15,cam=shot(sc,t);
          if(!sc.cameraExit||sc.s+t<=sc.cameraExit.end-sc.cameraExit.lead)check(diff(cam,anchor)<.001,'camera drift '+cam.shot);
          for(const q of sc.cs){
            const p=screen(sc,t,q);
            check(p.x-p.r>=0&&p.x+p.r<=360,q.id+' edge');
            check(p.y-p.r>=band.top&&p.y+p.r<=band.bottom,q.id+' caption');
            check(p.feet<=616,q.id+' shoe');
            count++;
          }
        }
      }
      $('cpn').checked=true;
      for(const pos of ['atas','tengah','bawah']){
        $('cpp').value=pos;
        for(let i=2;i<SC.length;i++){
          const sc=SC[i],start=shot(sc,0),end=shot(SC[i-1],SC[i-1].d);
          check(diff(start,end)<.001,'cut '+i+pos+' '+diff(start,end));
          audit(sc);
          frame(outputAt(sc,sc.s+2.5));
          const before=JSON.stringify(shot(sc,2.5));
          frame(0);
          check(before===JSON.stringify(shot(sc,2.5)),'seek');
        }
      }
      RM=true;check(!castComposition(SC[3]),'reduced');RM=false;
      LITE=true;check(!castComposition(SC[3]),'lite');LITE=false;
      for(const spec of ['statis','luas','sutradara:A:halus']){
        play([lines[4].replace('sutradara',spec)]);
        check(!castComposition(SC[0]),spec);
      }
      play([lines[4]+' | @tema: Apa kabarnya?']);
      check(!castComposition(SC[0]),'title');
      play([lines[4].replace('A:curiga:diam','A:curiga:jalan')]);
      check(!castComposition(SC[0]),'walk');
      for(const size of [3,4,5]){
        const cast=Object.keys(CH).slice(0,size).map((id,i)=>id+':tenang:diam:depan'+(i?'':':bicara:ke_B'));
        play(['3 | kafe | sore | '+cast.join(', ')+' | sutradara | | Hari ini kita libur.']);
        check(shot(SC[0],2).shot==='Percakapan grup','cast '+size);
        audit(SC[0]);
      }
      const ids=Object.keys(CH);
      for(const id of ids){
        play(['3 | kamar | malam | '+id+':netral:diam:tiga_perempat_kanan | sutradara']);
        const p=screen(SC[0],2,SC[0].cs[0]);
        check(p.x<170&&p.x>p.r&&p.y>p.r,'portrait '+id);
      }
      return {positions:count,actors:ids.length};
    },guide.cinematicComposition);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
