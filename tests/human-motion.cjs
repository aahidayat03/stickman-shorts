// Run with node tests/human-motion.cjs after installing Playwright and Chromium.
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
      const near=(a,b)=>Math.abs(a-b)<1e-6;
      {
        const actors=play(guide.motionMatching.examples);
        for(const q of actors){
          const s=q.stage.gaitChain;check(s,'missing gait '+q.m);
          for(let j=0;j<=100;j++){
            const d=(s.end-s.start)*j/100;
            check(near(gaitDistance(s.chain,s.phase+gaitPhaseAdvance(s,d)),s.start+d),'phase inversion');
          }
        }
        const [a,b]=actors;
        check(near(gaitStyle(a,a.stage.move.distance).phase,gaitStyle(b,0).phase),'step seam');
        check(near(motionSample(a,a.stage.duration).speed,motionSample(b,0).speed),'speed seam');
        const saved=JSON.stringify(state(1,.15).P);state(2,1);
        check(saved===JSON.stringify(state(1,.15).P),'match seek');
      }
      {
        const [walk,run]=play(guide.physicalIntelligence.examples);
        const profile=gaitProfile(walk);
        check(profile.load>0,'carried load');
        const sample={speed:60,weight:1};
        const a=stridePressure(.24,profile,sample),b=stridePressure(.74,profile,sample);
        check(a.loads[0]>.99&&b.loads[1]>.99,'support leg');
        check(a.compression>stridePressure(.24,{...profile,load:0},sample).compression,'load response');
        const air=stridePressure(.45,gaitProfile(run),sample);
        check(air.loads.every(x=>x===0),'flight');
        for(let j=0;j<90;j++){
          const s=state(0,j/30);
          check(Number.isFinite(s.P.ph)&&Number.isFinite(s.P.ht),'balance');
        }
      }
      return true;
    },guide);
    assert.deepEqual(errors,[]);assert.ok(result);console.log('Human Motion OK',guide.appVersion);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
