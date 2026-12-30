// Run with node tests/face-evolution.cjs after installing Playwright and Chromium.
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
      const info=guide.faceEvolution;
      check(info.version===1521&&info.automatic,'guide');
      $('tx').value=info.examples.join('\n');
      check(load(),$('err').textContent);
      const points=d=>d.slice(1,-1).split(/[C ]+/).map(Number);
      let pairs=0;
      for(const [id,c] of Object.entries(CH)){
        const p=characterFace(c,id);
        for(const yaw of [0,.16,.38,.56,.72,.94,1.05]){
          const a=points(headContour(yaw,p,.84)),b=points(headContour(-yaw,p,.84));
          check(a.length===50&&a.every(Number.isFinite),id+' finite');
          for(let i=0;i<a.length;i+=2){
            const j=yaw?i:48-i;
            check(Math.abs(a[i]+b[j])<1e-5&&Math.abs(a[i+1]-b[j+1])<1e-5,id+' mirror '+yaw);
          }
          pairs++;
        }
        const closed=points(headContour(1.05,p,0)),open=points(headContour(1.05,p,1));
        check(open.slice(0,26).every((v,i)=>v===closed[i]),id+' nose moves');
        check(open[37]>closed[37]+1.5,id+' chin fixed');
      }
      for(const time of [1,4]){
        frame(time);
        const r=RC[SC[atT(time)].cs[0].v?'AF':'A'];
        check(r.planes.relief.length===2,'cheeks');
        check(r.headClipPath.getAttribute('d')===r.headSkin.getAttribute('d'),'clip');
        const saved=r.planes.g.outerHTML;
        frame(time+.3);frame(time);
        check(saved===r.planes.g.outerHTML,'seek');
        LITE=true;frame(time);
        check(+r.planes.g.getAttribute('opacity')===0,'lite');
        LITE=false;frame(time);
        check(saved===r.planes.g.outerHTML,'restore');
      }
      return {pairs};
    },guide);
    console.log(result);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
