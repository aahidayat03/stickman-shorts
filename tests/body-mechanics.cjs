// Run with node tests/body-mechanics.cjs after installing Playwright and Chromium.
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
      const state=(i,t)=>actorState(SC[i],SC[i].cs[0],t,SC[i].s+t);
      let maxSlide=0,contacts=0;
      for(const id of ['A','J','Q1'])for(const front of [true,false]){
        const moves=['diam','jalan','diam','melambai','diam','membungkuk','diam','menoleh','diam'];
        play(moves.map(m=>'3 | taman | siang | '+id+':tenang:'+m+
          (front?':depan':m==='jalan'?':kanan':'')+' | statis').join('\n'));
        const at=(i,t)=>state(i,t).P;
        const walk=SC[1].cs[0];
        check(neutralFootExit(walk),'missing landing '+id);
        const motion=walk.stage.move,end=motion.start+motion.duration;
        const momentum=front?MF():M();
        travelFollowThrough(walk,momentum,end);
        check(momentum.shrug<0,'braking response');
        if(front){
          const rolls=Array.from({length:61},(_,i)=>at(1,1+i/60).roll);
          check(Math.min(...rolls)<-.5&&Math.max(...rolls)>.5,'weight transfer '+id);
          const wave=at(3,1);
          check(wave.clavicle1>2&&wave.clavicle2<0,'shoulder lift');
          check(at(7,1).twist>.25&&at(7,1).pelvis>.09,'turn sequence');
          check(Math.abs(at(8,.6).twist)<.2,'turn release');
        }else check(Math.abs(at(5,1).hip)>13,'bow balance');
        const p=front?MF():M(),wave=SC[3].cs[0];
        freeBodyMechanics(wave,p,.14,1);
        check(p.shrug<-.5,'anticipation');
        RM=true;
        const reduced=front?MF():M();
        freeBodyMechanics(wave,reduced,.14,1);
        check(!reduced.shrug,'reduce motion');RM=false;
        for(const i of [2,6,8]){
          const feet=(s,j)=>{
            const a=front?frontSkeleton(id,s.P)['A'+(j+1)]:groundLeg(s.P,j);
            return s.x+a[0]*s.scale*(front?1:s.dir);
          };
          const before=state(i-1,3);
          for(let f=0;f<=48;f++){
            const s=state(i,f/60);
            for(let j=0;j<2;j++){
              maxSlide=Math.max(maxSlide,Math.abs(feet(s,j)-feet(before,j)));
              contacts++;
            }
          }
        }
        const seek=JSON.stringify(at(2,.16));
        state(8,.5);check(JSON.stringify(at(2,.16))===seek,'seek');
      }
      check(maxSlide<.005,'anchored foot '+maxSlide);
      play('4 | kafe | sore | D:tenang:duduk:pakai_kursi_makan:depan | statis | kursi_makan:tengah:sedang\n'+
           '3 | kafe | sore | D:tenang:berdiri:depan | statis | kursi_makan:tengah:sedang');
      const rise=SC[1].cs[0],seat=rise.stage.seatRise;
      check(seat,'seat rise');
      const p=MF();applySeatWeightShift(rise,p,seat.duration*.45);
      check(p.bend>.06&&p.ht<-1,'rise lean');
      for(let t=0;t<seat.duration;t+=1/30)check(Number.isFinite(state(1,t).head[1]),'seat geometry');
      return {contacts,maxSlide};
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
