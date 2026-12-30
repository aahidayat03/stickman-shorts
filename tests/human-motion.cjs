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
      {
        play(guide.fullBodyIK.examples);
        for(const front of [false,true]){
          const q={id:'A',v:front,stage:{activity:true}},p=front?MF():M();
          const s={P:p,x:0,y:0,dir:1,scale:1};
          const feet=()=>[0,1].map(i=>front?[p['a'+(i+1)+'x'],p['a'+(i+1)+'y']+s.y]:[groundLeg(p,i)[0],groundLeg(p,i)[1]+s.y]);
          const before=feet(),a=contactShoulder(q,p,false);
          const target={x:a[0]+55,y:a[1]+77};
          reachResidual(q,s,target,false,1);
          const b=contactShoulder(q,p,false);
          check(s.y>0&&Math.hypot(target.x-b[0],target.y-s.y-b[1])<90,'reach assist '+front);
          feet().forEach((pt,i)=>check(Math.hypot(pt[0]-before[i][0],pt[1]-before[i][1])<.02,'foot lock'));
          q.stage.support={};const locked=JSON.stringify(s);
          reachResidual(q,s,target,false,1);check(locked===JSON.stringify(s),'chair');
        }
        for(let i=0;i<100;i++)check(Number.isFinite(state(0,i/30).P.ua),'coffee');
      }
      {
        const [q,rest]=play(guide.secondaryDynamics.examples);
        const end=q.stage.duration;
        const lag=delayedStride(rest,rest.stage.sceneStart+.04,.19);
        check(lag&&near(lag.swing,stepFollow(q,end-.15).swing),'cross-scene delay');
        check(!delayedStride(rest,rest.stage.sceneStart+.5,.19),'settle');
        const sample=t=>secondaryMotionFor(SC[1],rest,t,SC[1].s+t,null);
        const a=sample(.14);sample(.84);
        check(JSON.stringify(a)===JSON.stringify(sample(.14)),'lag seek');
        check(Math.abs(a.bag)>.01&&Math.abs(sample(2).bag)<.001,'bag stop');
        RM=true;check(sample(.14).bag===0,'quiet bag');RM=false;
      }
      {
        const [a,b,c]=play(guide.behavioralAnimation.examples);
        const fingers=new Set(),shifts=[];
        for(let j=0;j<90;j++){
          const t=j/30;
          const h=behaviorCue(a,t),k=behaviorCue(b,t);
          check(h&&k&&Number.isFinite(h.open+k.shift),'habits');
          shifts.push(k.shift);
          frame(t);const r=RC[a.id+'F'];
          const hand=h.index?r.h2:r.h1;
          const path=hand.querySelector('[data-hand-silhouette]');
          if(path)fingers.add(path.getAttribute('d'));
        }
        check(fingers.size>5&&Math.max(...shifts.map(Math.abs))>.6,'rendered behavior '+fingers.size);
        check(behaviorCue(c,2).down>0,'sad');
        const snap=t=>{frame(t);return JSON.stringify(state(0,t).P)};
        const first=snap(.91);snap(2.5);check(first===snap(.91),'behavior seek');
        RM=true;check(!behaviorCue(a,1),'reduced');RM=false;
        check(!behaviorCue({...a,p:'hp'},1)&&!behaviorCue({...a,response:'pasif'},1),'protected');
      }
      return true;
    },guide);
    assert.deepEqual(errors,[]);assert.ok(result);console.log('Human Motion OK',guide.appVersion);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
