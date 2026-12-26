// Run with node tests/locomotion.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const play=script=>{
        $('tx').value=script;
        check(load(),$('err').textContent);
      };
      let poses=0,flight=0,front=0;
      const profile={bounce:1,cycle:50},sample={speed:90};
      const hop=u=>strideFlight(.38+.12*u,.38,profile,sample,1,1);
      check(hop(0)<1e-8&&hop(1)<1e-8&&hop(.5)>0,'flight endpoints');
      check(Math.abs(hop(.25)-.75*hop(.5))<1e-7,'parabola');
      check(strideCompression(.10,profile,sample,1)>strideCompression(.26,profile,sample,1),'recovery');
      check(stridePush(.3,.38,1)>0&&stridePush(.42,.38,1)===0,'push');
      for(const run of [0,.25,.5,.75,1]){
        const stance=.62-.24*run;
        const dip=(u,load=0,speed=90)=>strideCompression(u,{...profile,stance,load},{speed},run);
        check(dip(.1)>0&&dip(.1,0,0)===0,'rest vs support');
        check(dip(.1,0,20)<dip(.1),'slow step');
        check(dip(.28,1)>dip(.28),'loaded recovery');
        for(let i=0;i<500;i++){
          const phase=i/1000,value=dip(phase);
          check(value>=0&&value<7,'bounded flexion');
          check(phase<stance||value===0,'flight pressure');
          check(Math.abs(value-dip(phase+.5))<1e-9,'left/right symmetry');
        }
        check(Math.abs(stepShoulder(.17,profile,sample,run))>Math.abs(stepShoulder(.09,profile,sample,run)),'shoulder lag');
      }
      play('5 | taman | siang | A:netral:jalan:kanan:koper_kecil | statis');
      const loaded=SC[0].cs[0];
      check(gaitProfile(loaded).load>0,'suitcase load');
      for(const move of ['jalan','lari']){
        for(const direction of ['kanan','kiri','depan']){
          play('5 | taman | siang | A:netral:'+move+':'+direction+' | statis');
          const sc=SC[0],q=sc.cs[0],m=q.stage.move;
          check(m&&!!usesFrontGroundGait(q)===(direction==='depan'),'mode '+direction);
          const records=[];
          for(let i=0;i<=150;i++){
            const t=i/30,s=positionedCore(sc,q,t,t),p=s.P;
            check([s.x,s.y,p.twist,p.pelvis,p.ht,p.shrug].every(Number.isFinite),'body '+t);
            if(q.v){
              const g=frontSkeleton(q.id,p);
              for(const n of [1,2]){
                const [x,y]=g['K'+n],a=g['A'+n],h=g['H'+n];
                check(Math.hypot(x-h[0],y-h[1])<61&&Math.hypot(x-a[0],y-a[1])<63,'knee '+t);
              }
              front++;
            }else if(p.air>1e-6){
              check(move==='lari','walk flight');
              flight++;
            }
            if(i%15===0){frame(t);records.push([t,JSON.stringify(p)])}
            poses++;
          }
          for(const [t,json] of records.reverse()){
            frame(t);
            check(JSON.stringify(positionedCore(sc,q,t,t).P)===json,'seek '+t);
          }
        }
      }
      check(flight&&front,'missing gait samples');
      check(footTravel(0)===0&&footTravel(1)===1,'foot endpoints');
      for(let i=1;i<=100;i++){
        const u=i/100;
        check(footTravel(u)>=footTravel(u-.01),'forward swing');
        check(Math.abs(footTravel(u)+footTravel(1-u)-1)<1e-10,'symmetric contact');
      }
      check(footTravel(.05)<naturalSwing(.05)&&footTravel(.95)>naturalSwing(.95),'slower toe-off and heel strike');
      check(stepEnergy(profile,{speed:15},0)<stepEnergy(profile,{speed:90},0),'speed response');
      play(`3 | taman | sore | Q1:tenang:diam | statis
3 | taman | sore | Q1:tenang:jalan:kanan | statis
3 | taman | sore | Q1:kaget:lari:kiri | statis
3 | taman | sore | Q1:senang:melambai | statis
4 | taman | sore | Q1:tenang:diam | statis`);
      const walk=SC[1].cs[0],run=SC[2].cs[0],turn=run.stage.turn;
      function impulse(q,t){
        const p=M();bodyImpulse(q,p,t);return p.ph;
      }
      check(impulse(walk,.13)<0&&impulse(walk,1)===0,'anticipation');
      check(impulse(walk,2.8)>0&&impulse(walk,2.96)<0&&Math.abs(impulse(walk,3))<1e-8,'brake and settle');
      const at=u=>impulse(run,(turn.start||0)+turn.duration*u);
      check(at(.29)>0&&at(.73)<0,'pivot support');
      const arm=M({ua:149}),low=M({ua:64});
      freeArmBalance(SC[3].cs[0],arm,1);freeArmBalance(SC[3].cs[0],low,1);
      check(arm.shrug>low.shrug,'overhead reach');
      let contacts=0,slide=0,last=null;
      for(let j=0;j<=180;j++){
        const t=j/60,sc=SC[1],v=actorState(sc,walk,t,t+sc.s),foot=routeFootPoint(v,false);
        const on=Math.abs(foot.y+crouchSole(false)*v.scale-BG[sc.bg].g-v.groundDepth)<.03;
        if(on&&last!==null&&motionSample(walk,t).weight>.99){
          contacts++;slide=Math.max(slide,Math.abs(last-foot.x));
        }
        last=on?foot.x:null;
      }
      check(contacts>40&&slide<.05,'planted foot '+slide);
      const idle=SC[4],pose=t=>actorState(idle,idle.cs[0],t,idle.s+t).P;
      const before=JSON.stringify(pose(.15));
      pose(2);check(JSON.stringify(pose(.15))===before,'gesture release seek');
      RM=true;
      check(impulse(walk,.13)===0&&at(.29)===0&&stepEnergy(profile,{speed:15},0)===1,'reduced motion');
      return {poses,flight,front,contacts,slide};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
