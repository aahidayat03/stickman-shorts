// Run with node tests/advanced-face.cjs after installing Playwright and Chromium.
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
      const ids=Object.keys(CH);
      const poses=['tenang:diam:depan','curiga:diam:tiga_perempat_kanan','sedih:diam'];
      let hidden=0;
      for(const id of ids){
        play(poses.map(p=>'3 | kamar | siang | '+id+':'+p+' | statis').join('\n'));
        for(const [i,pose] of poses.entries()){
          frame(i*3+.84);
          const r=RC[id+(SC[i].cs[0].v?'F':'')],label=id+' '+pose;
          check(!/NaN|Infinity/.test(r.hg.outerHTML),label);
          check(r.noseRelief&&r.mouthGroup.contains(r.lipDepth),label+' details');
          check(r.ears.every(n=>n.querySelector('[data-ear-rim]')),label+' ears');
          r.orbits.forEach(({node,iris},j)=>{
            const pupil=(r.F?r.fp:r.pp)[j];
            check(node.getAttribute('transform')===pupil.getAttribute('transform'),label+' projection');
            check(iris.getAttribute('clip-path')===pupil.getAttribute('clip-path'),label+' aperture');
            if(+node.getAttribute('opacity')===0){
              for(const detail of [r.eyeLights[j],r.eyeContours[j],r.lensGlints?.[j]].filter(Boolean))
                check(+getComputedStyle(detail).opacity===0,label+' hidden eye');
              hidden++;
            }
          });
        }
      }
      check(hidden>0,'profile cases');
      play('4 | kamar | siang | A:tenang@1>kaget@2>lega:diam:depan:bicara | zoom_wajah | | Oh, ternyata kamu.');
      const sample=t=>{
        frame(t);
        const r=RC.AF;
        return r.lipDepth.outerHTML+r.orbits[0].node.outerHTML+r.headSkin.getAttribute('d');
      };
      const before=sample(.48);
      check(sample(1.24)!==before&&sample(.48)===before,'speech seek');
      LITE=true;frame(.6);
      check(+RC.AF.lipDepth.getAttribute('opacity')===0&&+RC.AF.noseRelief.node.getAttribute('opacity')===0,'lite');
      return {views:ids.length*poses.length,hidden};
    });
    console.log(report);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
