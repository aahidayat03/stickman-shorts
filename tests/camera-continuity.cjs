// Run with node tests/camera-continuity.cjs after installing Playwright and Chromium.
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
      const [phone,book,drink]=guide.cameraContinuity.examples;
      const typing=guide.handProps.examples[0];
      let frames=0,peak=0;
      for(const line of [phone,typing,book,drink]){
        start(line.replace(/^./,'6'));
        const sc=SC[0],q=sc.cs[0],reference=cameraFor(sc,4.8);
        for(let i=0;i<=180;i++){
          const t=i/30,c=cameraFor(sc,t);
          check([c.x,c.y,c.z].every(Number.isFinite)&&c.z>0,'invalid '+t);
          if(t>=2.3){
            const drift=Math.max(Math.abs(c.x-reference.x),Math.abs(c.y-reference.y),Math.abs(c.z-reference.z));
            peak=Math.max(peak,drift);
            check(drift<.001,'unstable '+q.m+' '+t+' '+drift);
          }
          frames++;
        }
        const before=JSON.stringify(cameraFor(sc,3.31));
        cameraFor(sc,.12);
        check(before===JSON.stringify(cameraFor(sc,3.31)),'seek '+q.m);
      }
      // Split the action just before the page turn. The cut deliberately
      // skips entry easing to isolate the movement within the second shot.
      start(book.replace(/^5/,'2')+'\n'+book.replace(':halus',':cut'));
      const second=SC[1],ref=cameraFor(second,.9);
      check(second.cs[0].stage.personalRun.offset>1,'book continuity');
      for(let i=28;i<=55;i++){
        const c=cameraFor(second,i/30);
        check(Math.abs(c.z-ref.z)<.002,'page turn after split '+i);
      }
      $('cpn').checked=true;
      for(const place of ['atas','tengah','bawah']){
        $('cpp').value=place;
        start(phone);
        const sc=SC[0],q=sc.cs[0];
        frame(2.8);
        const c=cameraFor(sc,2.8),box=cameraObjectBounds(sc,sc.cameraTarget,2.8);
        const band=insertBand(sc,sc.cameraTarget,q),card=$('message-insert');
        check(card.getAttribute('display')==='inline','message '+place);
        const top=320+(box.top-c.y)*c.z,base=320+(box.bottom-c.y)*c.z;
        check(top>=band.top-.01&&base<=band.bottom+.01,'safe band '+place);
        const y=card.transform.baseVal.getItem(0).matrix.f;
        check(y+card.getBBox().height<=top||y>=base,'overlap '+place);
        if(place!=='tengah')check(y>=base&&y+card.getBBox().height<=cameraSafeBand(sc).bottom,'card below device');
        frame(.3);check(card.getAttribute('display')==='none','early message');
      }
      $('cpn').checked=false;
      start(book.replace(':halus',':cut'));
      check(cameraFor(SC[0],0).z>2,'cut');
      start(typing);
      const saved=RM;
      try{RM=true;check(cameraFor(SC[0],0).z>2,'reduced motion')}finally{RM=saved}
      const a={x:20,y:30,z:.8},b={x:118,y:140,z:8};
      for(let i=0;i<=60;i++){
        const w=i/60,c=approachCamera(a,b,w);
        for(const k of ['x','y'])check(Math.abs((b[k]-c[k])*c.z-(b[k]-a[k])*a.z*(1-w))<1e-6,'projected offset');
      }
      const arc=dx=>blendDialogueCamera({x:0,y:0,z:3},{x:dx,y:0,z:3},.5).z;
      check(Math.abs(arc(44.999)-arc(45.001))<.001,'dialogue threshold');
      return {frames,peak};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
