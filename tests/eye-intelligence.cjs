// Run with node tests/eye-intelligence.cjs after installing Playwright and Chromium.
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
      const info=guide.eyeIntelligence;
      check(info.version===1531,'guide');
      const start=line=>{$('tx').value=line;check(load(),$('err').textContent)};
      function sample(t){
        const sc=SC[atT(t)],q=sc.cs[0],age=t-sc.s;
        const state=actorState(sc,q,age,t);
        const e=expressionFor(sc,q,age,state);
        check([e.lk,e.lookY,e.pu,e.blink].every(Number.isFinite),'finite');
        return e;
      }
      start(info.examples.join('\n'));
      check(sample(1.2).nearFocus>0,'phone focus');
      check(sample(8.7).nearFocus===0,'release');
      const data=[];
      for(let i=0;i<12*24;i++){
        const e=sample(i/24);
        data.push([e.lk,e.lookY,e.blink,e.nearFocus]);
      }
      for(let i=data.length-1;i>=0;i-=7){
        const e=sample(i/24);
        check(JSON.stringify(data[i])===JSON.stringify([e.lk,e.lookY,e.blink,e.nearFocus]),'seek '+i);
      }
      const p=FACE_PROFILES.oval,v=exv('tenang');
      v.nearFocus=.8;v.lookY=.7;
      const lid=(sign,b)=>eyelidPose(p,v,b,sign,0,0,1,0);
      check(lid(1,0).gaze.dx<0&&lid(-1,0).gaze.dx>0,'vergence');
      check(lid(1,.8).irisY===lid(1,0).irisY,'blink');
      check(phoneFixation('mengetik_hp',.9).y>phoneFixation('mengetik_hp',3.3).y,'keys');
      check(phoneFixation('menggulir_hp',1.5).y<-.2,'scroll');
      check(readingSweep(.05)===readingSweep(.1)&&readingSweep(.72)>0,'fixations');
      start('4 | kamar | malam | A:melirik_kiri:membaca_hp:depan | statis');
      check(sample(1.3).lk<-.95&&!sample(1.3).nearFocus,'manual');
      start('4 | kamar | siang | A:tenang:membaca:buku_baca:depan | statis');
      check(sample(1.7).nearFocus>0,'book');
      const old=RM;
      try{RM=true;check(!sample(1.2).nearFocus&&phoneFixation('mengetik_hp',.9).y===0,'reduced motion')}finally{RM=old}
      const core=time=>{
        start('3 | taman | '+time+' | A:tenang:diam:depan | reaksi:A:halus');
        frame(1.2);
        const r=RC.AF,orbit=r.orbits[0];
        check(orbit.ring.getAttribute('clip-path')===r.fp[0].getAttribute('clip-path'),'clip');
        const value=+orbit.iris.getAttribute('rx')/orbit.coreX;
        frame(.4);frame(1.2);
        check(Math.abs(+orbit.iris.getAttribute('rx')/orbit.coreX-value)<1e-6,'accumulation');
        return value;
      };
      const day=core('siang'),night=core('malam');
      check(night>day,'adaptation '+day+' '+night);
      return {day,night,samples:data.length};
    },guide);
    console.log(result);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
