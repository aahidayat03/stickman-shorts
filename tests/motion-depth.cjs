// Run with node tests/motion-depth.cjs after installing Playwright and Chromium.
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
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function play(lines){
        $('tx').value=lines.join('\n');check(load(),$('err').textContent);
        return SC.map(sc=>sc.cs[0]);
      }
      const state=(i,t)=>actorState(SC[i],SC[i].cs[0],t,SC[i].s+t);
      const report={};
      const probe=(q,t)=>actorState(SC.find(s=>s.cs.includes(q)),q,t,q.stage.sceneStart+t);
      {
        let peak=0,count=0,at;
        for(const id of ['A','J','O'])for(const view of [':depan','',':tiga_perempat_kanan']){
          const actors=play(guide.motionStudy6.examples.map(l=>l.replace('A:',id+':').replace(':depan',view)));
          check(actors[0].stage.nextMotion,'prepare');
          let last;
          for(const q of actors){
            const keys=q.v?['s1','s2','e1','e2']:['ua','ub','fa','fb'];
            for(let i=0;i<48;i++){
              const p=probe(q,i/30).P;
              for(const k of keys){
                const delta=last?Math.abs(last[k]-p[k]):0;
                check(Number.isFinite(delta)&&delta<55,id+q.m+k+i+' '+delta);
                if(delta>peak){peak=delta;at=[id,view,q.m,k,i]}
              }
              count++;last=p;
            }
            const ref=probe(q,.12).P;probe(q,.78);
            check(JSON.stringify(ref)===JSON.stringify(probe(q,.12).P),'pose seek');
          }
        }
        report.match={count,peak,at};
      }
      return report;
    },guide);
    assert.deepEqual(errors,[]);console.log(guide.appVersion,result);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
