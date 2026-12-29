// Run with node tests/signature-cinema.cjs after installing Playwright and Chromium.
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
      const lines=guide.signatureCinema.examples;
      const cam=(i,t)=>cameraFor(SC[i],t);
      const delta=(a,b)=>Math.max(...['x','y','z'].map(k=>Math.abs(a[k]-b[k])));
      start(lines.join('\n'));
      check(SC.length===3&&insertReturn(SC[2],SC[1]),'reader');
      let peak=0,frames=0;
      for(let i=0;i<3;i++){
        if(i)check(delta(cam(i-1,4),cam(i,0))<1e-6,'cut '+i);
        let before=cam(i,0);
        for(let f=1;f<=120;f++){
          const c=cam(i,f/30);
          check([c.x,c.y,c.z].every(Number.isFinite)&&c.z>0,'finite');
          if(i===1)check(c.z>=before.z-1e-6,'reverse insert');
          if(i===2&&f<=36)check(c.z<=before.z+1e-6,'zoom trough');
          peak=Math.max(peak,Math.abs(Math.log(c.z/before.z)));
          before=c;frames++;
        }
        check(delta(before,cam(i,4))<1e-6,'seek');
      }
      check(peak<.065,'speed '+peak);
      check(delta(cam(1,2.3),cam(1,4))<.001,'read');
      check(cam(0,.1).z<1.3&&cam(0,2.3).z>2,'establish');
      const neutral=cam(2,1.3),hit=cam(2,2),relief=cam(2,4);
      check(hit.z>neutral.z&&relief.z<neutral.z&&hit.reactionDepth>relief.reactionDepth,'reaction');
      check(delta(hit,cam(2,2.18))<.01,'hold '+JSON.stringify([hit,cam(2,2.18)]));
      $('cpn').checked=true;
      for(const placement of ['atas','tengah','bawah']){
        $('cpp').value=placement;
        start(lines[2]);
        const sc=SC[0],q=sc.cs[0],band=cameraSafeBand(sc);
        for(let f=0;f<=120;f++){
          const t=f/30,s=actorState(sc,q,t,t),c=cam(0,t),r=headEnvelope(q,s.scale)*c.z;
          const y=320+(s.head[1]-c.y)*c.z,x=180+(s.head[0]-c.x)*c.z;
          check(y-r>=band.top-.01&&y+r<=band.bottom+.01&&x>=r&&360-x>=r,'crop '+placement+' '+t);
          frames++;
        }
      }
      $('cpp').value='bawah';
      start(lines[2]+' | @freeze: 0.8');
      const pace=SC[0].pace,mid=(pace.duration-pace.hold)/2;
      check(delta(cam(0,pace.source(mid)),cam(0,pace.source(mid+.7)))<.001,'freeze');
      for(const mode of ['cut','lite','reduced']){
        start(mode==='cut'?lines[2].replace(':halus',':cut'):lines[2]);
        const saved=[RM,LITE];
        try{
          RM=mode==='reduced';LITE=mode==='lite';
          check(!cam(0,2).reactionDepth,mode);
        }finally{[RM,LITE]=saved}
      }
      for(const bg of Object.keys(guide.indonesianWorld.locations)){
        start(lines[0].replace('kafe',bg));
        const opening=cam(0,.1),close=cam(0,2.4);
        check(opening.z<close.z&&Math.abs(opening.x-close.x)>3,'location '+bg);
      }
      start(lines[0]+' | @tema: Kabar dari Ayah');
      check(cam(0,1).shot==='Pembuka'&&cam(0,1).focus==null,'title');
      const left=lines[2].replace('depan','tiga_perempat_kiri');
      start(left);
      const x=cam(0,1).x;
      start(left.replace('kiri','kanan'));
      check(cam(0,1).x>x,'look room');
      start(lines[2].replace('reaksi:A:halus','statis'));
      check(delta(cam(0,.8),cam(0,2))<.001,'static');
      return {frames,peak};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
