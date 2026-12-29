// Run with node tests/natural-locomotion.cjs after installing Playwright and Chromium.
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
      const play=(id,moves)=>{
        $('tx').value=moves.map(move=>'3 | taman | sore | '+id+':tenang:'+move+' | statis').join('\n');
        check(load(),$('err').textContent);
      };
      let contacts=0,drift=0,pivots=0;
      const ids=['A','J','L','N','O','R5'];
      for(const id of ids){
        play(id,['diam','jalan:kanan','lari:kiri','diam']);
        const sc=SC[1],q=sc.cs[0],profile=gaitProfile(q);
        let prev=null;
        for(let j=0;j<=180;j++){
          const t=j/60,state=actorState(sc,q,t,sc.s+t),foot=routeFootPoint(state,false);
          const contact=Math.abs(foot.y+crouchSole(false)*state.scale-BG[sc.bg].g-state.groundDepth)<.03;
          if(contact&&prev!==null&&motionSample(q,t).weight>.99){
            contacts++;drift=Math.max(drift,Math.abs(foot.x-prev));
          }
          prev=contact?foot.x:null;
        }
        const next=SC[2],run=next.cs[0],turn=run.stage.turn;
        check(turn&&turn.reversal,id+' turn');
        for(let i=1;i<60;i++){
          const u=i/60,t=turn.duration*u,state=actorState(next,run,t,next.s+t);
          const feet=plantedPivot(run,state,turn,u);
          const support=u<.57?0:1,anchor=run.stage.reversal.feet[support][support?'after':'before'];
          check(Math.hypot(feet[support][0]-anchor.x,feet[support][1]-anchor.y)<1e-6,id+' moving pivot');
          check(Math.abs(state.footLoad[0]+state.footLoad[1]-1)<1e-6,'load');
          check(state.footLoad[support]>=.4999,'wrong support');
          pivots++;
        }
        for(const u of [.2,.84]){
          const pitch=swingPitch(q,profile.stance+u*(1-profile.stance),profile.stance,16,null,1);
          check(u<.5?pitch>0:pitch<0,'toe and heel');
        }
        check(swingPitch(q,.1,profile.stance,16,{planted:true},1)===0,'stance');
        const pose=t=>JSON.stringify(actorState(next,run,t,next.s+t).P);
        const saved=pose(1.51);pose(.24);check(saved===pose(1.51),'seek');
      }
      check(contacts>200&&drift<.05,'sliding '+drift);
      check(footTravel(.04)===0&&footTravel(.96)===1,'contact plateau');
      check(transferTravel(.05)===0&&transferTravel(.95)===1,'short step');
      const q=SC[1].cs[0],feet=[{x:20},{x:-20}];
      check(strideOpposition(q,feet,40,0,0)>0&&strideOpposition(q,feet.reverse(),40,Math.PI,0)<0,'opposition');
      RM=true;
      check(transferTravel(.3)===naturalSwing(.3)&&swingPitch(q,.8,.6,16,null,1)===0,'reduced');
      return {contacts,drift,pivots};
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
