// Run with node tests/silhouette.cjs after installing Playwright and Chromium.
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
    const report=await page.evaluate(async()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const play=script=>{
        $('tx').value=script;
        check(load(),$('err').textContent);
      };
      let pairs=0;
      for(const pose of ['diam','duduk','melambai','jalan']){
        play('4 | kamar | siang | A:tenang:'+pose+':depan | statis');
        const sample=t=>{
          frame(t);
          const r=RC.AF;
          check(r.shirtTail&&r.shirtTail.getAttribute('d').split('M').length===2,'continuous hem '+pose);
          check(r.g.querySelectorAll('[data-wrist-fold]').length===2,'wrists');
          const masks=r.pantsFolds.map(f=>{
            const upper=f.upper,lower=r[f.lowerKey],mask=f.thigh[0].path;
            check(upper.getAttribute('clip-path')&&lower.getAttribute('clip-path'),'masks '+pose);
            const mat=mask.transform.baseVal.consolidate().matrix;
            check(Math.hypot(mat.e-upper.getAttribute('x1'),mat.f-upper.getAttribute('y1'))<.001,'hip anchor');
            const knee=[+upper.getAttribute('x2'),+upper.getAttribute('y2')];
            check(Math.hypot(knee[0]-lower.getAttribute('x1'),knee[1]-lower.getAttribute('y1'))<.001,'knee gap');
            return mask.getAttribute('d')+mask.getAttribute('transform');
          });
          pairs++;
          return masks.join('|')+r.shirtTail.getAttribute('d');
        };
        const initial=sample(.52);
        sample(1.7);
        check(initial===sample(.52),'seek '+pose);
        LITE=true;frame(.7);
        check(!RC.AF.l1.hasAttribute('clip-path'),'lite');
        LITE=false;sample(.7);
      }
      return {pairs};
    });
    console.log(report);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
