// Run with node tests/auto-director.cjs after installing Playwright and Chromium.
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
      const lines=guide.autoDirector.examples;
      const run=rows=>{
        $('tx').value=rows.join('\n');
        check(load(),$('err').textContent);
        return SC.map(sc=>coveragePlans.get(sc));
      };
      const cam=(i,t)=>cameraFor(SC[i],t);
      const draw=(i,t)=>frame(outputAt(SC[i],SC[i].s+t));
      const diff=(a,b)=>Math.max(...['x','y','z'].map(k=>Math.abs(a[k]-b[k])));
      const plans=run(lines);
      check(plans.map(p=>p?.kind).join()==='solo,track,pair,pair,insert,solo','coverage');
      check(cam(0,0).z<cam(0,2).z&&cam(1,2).shot==='Ikuti langkah','travel');
      check(cam(2,1).focus==='A'&&cam(2,3.9).focus==='D','listener');
      check(cam(5,3.95).z<cam(5,2).z,'release');
      let frames=0,peak=0;
      for(const [i,sc] of SC.entries()){
        let prev=cam(i,0);
        if(sc.previousScene)check(diff(prev,cam(i-1,SC[i-1].d))<.001,'join '+i);
        for(let f=1;f<=sc.d*30;f++){
          const t=f/30,c=cam(i,t);
          check([c.x,c.y,c.z].every(Number.isFinite)&&c.z>0,'finite');
          const speed=Math.abs(Math.log(c.z/prev.z));
          peak=Math.max(peak,speed);
          check(speed<.11,'speed '+i+' '+t+' '+speed);
          if(i===4&&t>=3)check(diff(c,cam(4,4))<.001,'phone drift '+t);
          prev=c;frames++;
        }
      }
      const phone=SC[4],card=$('message-insert');
      draw(4,.4);check(card.getAttribute('display')==='none','early message');
      for(const placement of ['atas','tengah','bawah']){
        $('cpn').checked=true;$('cpp').value=placement;draw(4,3.6);
        const c=cam(4,3.6),q=phone.cs[0],box=cameraObjectBounds(phone,c.insert,3.6);
        const band=insertBand(phone,c.insert,q);
        check(card.getAttribute('display')==='inline','message '+placement);
        check(320+(box.top-c.y)*c.z>=band.top-.01&&320+(box.bottom-c.y)*c.z<=band.bottom+.01,'band '+placement);
        const ref=JSON.stringify(c);draw(0,.5);draw(4,3.6);
        check(JSON.stringify(cam(4,3.6))===ref,'seek');
      }
      draw(5,2);check(card.getAttribute('display')==='none','stale card');
      for(const spec of ['statis','luas','sutradara:A:halus','sutradara:cut','reaksi:A:halus']){
        check(!run([lines[0].replace('sutradara',spec)])[0],spec);
      }
      const quiet='4 | kafe | sore | A:tenang:diam:depan | sutradara | | Hari itu cerah.';
      const book='5 | kamar | siang | A:netral:membaca:buku_baca | sutradara | | Baca halaman ini.';
      check(run([book])[0].kind==='insert'&&cam(0,4).shot==='Detail benda','book');
      check(!run([quiet+' | @tema: Menunggu'])[0],'title protection');
      check(!run([lines[4].replace('notifikasi@1','notifikasi@4')])[0],'late notification');
      run([lines[2]+' | @freeze: 0.8']);
      const pace=SC[0].pace,mid=(pace.duration-pace.hold)*.5;
      check(diff(cam(0,pace.source(mid+.1)),cam(0,pace.source(mid+.7)))<.001,'freeze');
      const short=lines[2].replace(/^4/,'1');
      check(!run([short])[0],'short shot');
      const hidden=lines[2].replace('D:tenang:diam:ke_A','D:tenang:diam:pasif');
      check(!run([hidden])[0],'passive actor');
      run([quiet,quiet,quiet]);
      check(cam(0,3).z>cam(1,3).z&&cam(2,3).z>cam(1,3).z,'variety');
      run([quiet,lines[2]]);
      check(SC[1].cs[0].stage.x0===SC[0].cs[0].stage.x1,'return mark');
      check(Math.abs(SC[1].cs[1].stage.x0-SC[1].cs[0].stage.x0)>=115,'spacing');
      const saved=[RM,LITE];
      try{
        for(const mode of ['lite','reduced']){
          LITE=mode==='lite';RM=mode==='reduced';
          check(!coverageShot(SC[1],1,cameraEstablish(SC[1])),'fallback');
        }
      }finally{[RM,LITE]=saved}
      return {frames,peak};
    },guide);
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
