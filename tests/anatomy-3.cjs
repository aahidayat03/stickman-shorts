// Run with node tests/anatomy-3.cjs after installing Playwright and Chromium.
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
      const info=guide.anatomy3;
      check(info.version===1511&&Object.keys(info.profiles).length===8,'guide');
      const masks=new Set(),knees=new Set();
      const original=CH.A.badan;
      for(const body of Object.keys(info.profiles)){
        CH.A.badan=body;
        $('tx').value=info.examples.join('\n');
        $('sty').onchange();
        check(load(),$('err').textContent);
        function sample(t){
          frame(t);
          const rig=RC[SC[atT(t)].cs[0].v?'AF':'A'];
          check(bodyContour(rig)===bodyContours[body],body+' profile');
          check(rig.g.querySelectorAll('[data-clavicle]').length===1,'clavicle');
          const mask=rig.tailor.find(p=>p.kind===2).mask.getAttribute('d');
          const calf=rig.pantsFolds[0].calf[0].path.getAttribute('d');
          const arm=rig.armFinish[0];
          check(arm.shape.getBBox().width<=2*arm.half+.01,body+' shoulder');
          check(!/NaN|Infinity/.test(rig.g.outerHTML),body+' geometry');
          return {mask,calf,neck:rig.neckFinish.trim.outerHTML};
        }
        const standing=sample(1.2);
        masks.add(standing.mask);knees.add(standing.calf);
        sample(4.6);
        const seated=sample(8.3);
        check(standing.mask!==seated.mask,'seated waist');
        check(JSON.stringify(standing)===JSON.stringify(sample(1.2)),body+' seek');
      }
      CH.A.badan=original;
      check(masks.size===8&&knees.size>=5,'distinct contours '+masks.size+'/'+knees.size);
      return {profiles:masks.size,knees:knees.size};
    },guide);
    console.log(result);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
