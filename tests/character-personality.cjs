// Run with node tests/character-personality.cjs after installing Playwright and Chromium.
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
    const guide=JSON.parse(require('fs').readFileSync(await file.path())).scriptGuide;
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};

      check(guide.bodyMotion.version===1078&&guide.facialActing.version===1088,'guide');
      const play=text=>{
        $('tx').value=text;
        check(load(),$('err').textContent);
        return SC[0].cs[0];
      };
      const info=guide.characterPersonality;
      check(info.version===1179,'personality guide');
      for(const row of guide.characterCatalog){
        check(JSON.stringify(row.movement)===JSON.stringify(describeMovement(row.id,CH)),row.id+' catalog');
        check(Object.values(movementProfile(row.id)).every(Number.isFinite),row.id+' profile');
      }
      const idle='1.5 | taman | sore | A:tenang:diam:depan | statis';
      const habit=(q,t)=>{const p=MF();signaturePose(q,p,t,null);return p.s1};
      play(idle+'\n'+idle);
      const boundary=habit(SC[0].cs[0],1.5);
      check(Math.abs(boundary-habit(SC[1].cs[0],0))<1e-5,'habit restart');
      const long=play(idle.replace('1.5','3'));
      check(Math.abs(boundary-habit(long,1.5))<1e-5&&Math.abs(boundary-MF().s1)>15,'gesture faded');
      play(idle+'\n'+idle.replace('diam','mengetik_hp'));
      check(!SC[0].cs[0].stage.habitEnd,'prop must interrupt');
      const [walk,rest,phone,ages]=info.examples;
      play(walk);
      const [c,b]=SC[0].cs;
      check(gaitProfile(c).arm<gaitProfile(b).arm,'arm swing');
      const saved=CH.A.pembawaan;
      const sample=key=>{
        CH.A.pembawaan=key;
        const q=play(idle),p=MF();
        actingHabit(q,p,null,.55,.55,characterTemperament('A'));
        const pose=MF();
        soundReflex({...SC[0],sfx:[{id:'petir',at:0,volume:1}]},q,.115,pose);
        return {bend:p.bend,shock:pose.shrug,arm:gaitProfile(q).arm};
      };
      const shy=sample('pemalu'),bold=sample('percaya_diri');
      if(saved===undefined)delete CH.A.pembawaan;else CH.A.pembawaan=saved;
      check(shy.bend>bold.bend&&shy.shock<bold.shock&&shy.arm<bold.arm,'style change');
      play(ages);
      const [young,old]=SC[0].cs.map(motionIdentity);
      check(young.age>old.age&&young.spring>old.spring,'age');
      play(phone);
      let gap=0;
      const offsets=SC[0].cs.map(q=>{
        for(let i=18;i<95;i++){
          const t=i/30,s=actorState(SC[0],q,t,t),p=s.heldPlan;
          check(p.two,'two hands');
          for(const [hand,anchor] of [[wristPoint(q,s),p.a],[otherWristPoint(q,s),p.b]]){
            const a=heldWorld(q,s,anchor);
            gap=Math.max(gap,Math.hypot(hand.x-a.x,hand.y-a.y));
          }
        }
        const s=actorState(SC[0],q,1,1);
        return s.heldPlan.focus.y-heldHead(q,s.P).y;
      });
      check(Math.abs(offsets[0]-offsets[1])>1&&gap<.1,'phone '+gap+' '+offsets);
      check(hemFlex({type:'oversize'})>hemFlex({acc:['jaket']}),'fabric');
      play(info.examples.join('\n'));
      const snapshot=t=>{
        frame(t);
        const sc=SC[atT(t)];
        return JSON.stringify(sc.cs.map(q=>{
          const s=actorState(sc,q,t-sc.s,t);
          return [s.P,secondaryMotionFor(sc,q,t-sc.s,t,null)];
        }));
      };
      const times=[.8,2.4,3.68,5.7,7.8,11.6],refs=times.map(snapshot);
      for(let i=times.length-1;i>=0;i--)check(snapshot(times[i])===refs[i],'seek '+i);
      return {cast:guide.characterCatalog.length,gap,offsets};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
