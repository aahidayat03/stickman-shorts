// Run with node tests/interactions.cjs after installing Playwright and Chromium.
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
      const scene=actors=>play('5 | taman | siang | '+actors+' | statis');
      const state=(q,t)=>actorState(SC[0],q,t,t);
      const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
      const stats={pairs:0,contacts:0,maxGap:0,hugs:0,grips:0};
      scene('D:senang:melambai:ke_A, A:senang:diam');
      let a=SC[0].cs[1];
      check(!state(a,.1).reply&&state(a,1.15).reply&&!state(a,3).reply,'reply timing');
      let minimum=Infinity;
      for(let i=0;i<90;i++){
        const t=i/30,left=SC[0].cs[0],r=state(a,t),v=wristPoint(a,r);
        minimum=Math.min(minimum,dist(v,wristPoint(left,state(left,t))));
        if(t>1.1&&t<1.55)check(v.y<r.y-88*r.scale,'reply did not rise');
      }
      stats.waveClearance=minimum;
      check(minimum>19,'waves overlap '+minimum);
      const remembered=JSON.stringify(state(a,1.15).P);
      frame(3.2);frame(.2);frame(1.15);
      check(JSON.stringify(state(a,1.15).P)===remembered,'reply seek');
      check(movementSeed('Q1')!==movementSeed('Q2'),'identity');
      scene('D:senang:melambai:ke_A, A:senang:diam:pasif');
      check(!state(SC[0].cs[1],1.15).reply,'passive');
      for(const act of ['melambai','menunjuk']){
        scene('D:senang:'+act+':ke_A, A:tenang:diam');
        const q=SC[0].cs[0];
        const soles=t=>{
          const s=state(q,t);
          return [false,true].map(back=>{const [x,y]=groundLeg(s.P,back);
            return {x:s.x+x*s.scale*s.dir,y:s.y+y*s.scale}});
        };
        const initial=soles(0);
        for(let i=1;i<=90;i++)soles(i/30).forEach((f,j)=>check(dist(f,initial[j])<.1,'slip '+act+' '+dist(f,initial[j])));
      }
      for(const id of Object.keys(CH)){
        const peer=id==='A'?'D':'A';
        scene(id+':senang:bersalaman, '+peer+':senang:bersalaman');
        const [q,r]=SC[0].cs;
        let count=0;
        for(let i=0;i<90;i++){
          const t=i/20;
          if(pairedContactAge(q,t)<0)continue;
          const p=state(q,t),o=state(r,t),gap=dist(wristPoint(q,p),wristPoint(r,o));
          check(gap<.1,'wrist gap '+id+' '+gap+' at '+t);
          stats.maxGap=Math.max(stats.maxGap,gap);count++;
        }
        check(count>10,'no handshake '+id);stats.pairs++;stats.contacts+=count;
      }
      for(const id of ['A','K','Q9','R5']){
        scene('D:senang:memeluk, '+id+':senang:memeluk');
        for(const q of SC[0].cs){
          const at=0-pairedContactAge(q,0);
          check(!state(q,at-.05).hugPressure&&state(q,at+.48).hugPressure>.3,'hug timing');
          stats.hugs++;
        }
      }
      scene('A:netral:memberikan:hp_pegang:ke_B, B:senang:menerima');
      const h=SC[0].handovers[0],clock=handoverTiming(SC[0],h);
      for(let i=0;i<=100;i++){
        const t=clock.ready+clock.span*i/100,p=handoverPlan(SC[0],h,t);
        check(p.owner===(p.u>=.62?'B':'A'),'owner');
        if(p.u<.54||p.u>.73)continue;
        for(const role of ['giver','receiver']){
          const q=h[role],s=state(q,t);
          check(dist(wristPoint(q,s),p[role])<.1,'handover '+role);
          stats.grips++;
        }
      }
      check(stats.grips>20,'no shared contact');
      return stats;
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
