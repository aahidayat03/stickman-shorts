// Run with node tests/motion.cjs after installing Playwright and Chromium.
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
      function play(line){
        $('tx').value=line;
        check(load(),$('err').textContent);
        frame(.65);
      }
      let maxGap=0,grip=0,count=0;
      for(const id of Object.keys(CH))for(const dir of id==='A'?['kanan','kiri','diam']:['kanan']){
        const place=dir==='kanan'?'kiri':dir==='kiri'?'kanan':'tengah';
        play('5 | jalan_kota | siang | '+id+':tenang:duduk:naik_sepeda_bmx | luas | sepeda_bmx:'+place+':sedang:lantai'+(dir==='diam'?'':':melaju_'+dir));
        const sc=SC[0],q=sc.cs[0],{asset:a,spec}=q.stage.ride;
        const samples=new Set();
        function sample(t){
          const s=actorState(sc,q,t,t),handle=riderPoint(q,t,'handle'),hand=wristPoint(q,s);
          grip=Math.max(grip,Math.hypot(handle.x-hand.x,handle.y-hand.y));
          const physics=a.physicsPlan?sampleObjectPhysics(a.physicsPlan,t):null;
          const pedals=pedalOffsets(spec,wheelTravel(a,physics));
          for(let i=0;i<2;i++){
            const [x,y]=groundLeg(s.P,!!i);
            const dx=s.x+s.dir*(x+12)*s.scale-((physics?physics.x:a.x)+s.dir*pedals[i][0]*a.sx);
            const dy=s.y+(y+6.5)*s.scale-(a.y+pedals[i][1]*a.sy);
            maxGap=Math.max(maxGap,Math.hypot(dx,dy));
            count++;
          }
          samples.add(s.P.th.toFixed(4));
          return [s.P.ph,s.P.th,s.P.tb,s.P.sh,s.P.sb].join(',');
        }
        const before=sample(1.32);
        for(let i=0;i<=100;i++)sample(i*.05);
        check(before===sample(1.32),'seek '+dir);
        check(dir==='diam'?samples.size===1:samples.size>10,'pedal rotation '+dir);
      }
      check(maxGap<.01,'BMX sole gap '+maxGap);
      check(grip<.01,'BMX handle gap '+grip);
      for(const id of ['A','J','K']){
        play('5 | jalan_kota | siang | '+id+':tenang:duduk:naik_motor_skuter | luas | motor_skuter:kiri:sedang:lantai:melaju_kanan');
        const sc=SC[0],q=sc.cs[0];
        for(const t of [0,.825,1.65,2.475,3.3]){
          const state=actorState(sc,q,t,t),hand=wristPoint(q,state),handle=riderPoint(q,t,'handle');
          check(Math.hypot(hand.x-handle.x,hand.y-handle.y)<.01,'scooter grip '+id+' '+t);
        }
      }
      return {maxGap,grip,count};
    });
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
