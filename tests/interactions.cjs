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
      // A narrow corner falls between the former 20% sampling points.
      const edge={left:8,right:12,y:10};
      check(forearmEdgeDepth([0,19],[100,19],edge,2)>10,'thin corner');
      check(forearmEdgeDepth([20,15],[20,25],edge,3)===0,'outside edge');
      check(forearmEdgeDepth([10,4],[10,18],edge,3)>8,'vertical forearm');
      const node=mk('g',{fill:'#eeccaa'});
      for(const kind of ['handle','glass','phone','book','bottle']){
        setGripShape(node,kind,0);
        const thumb=node.querySelector('[data-prop-thumb]'),start=+thumb.getAttribute('cx');
        setGripShape(node,kind,1);
        check(+thumb.getAttribute('cx')>start,'thumb '+kind);
        check(!node.innerHTML.includes('NaN'),'grip path '+kind);
      }
      check(gripKind({kind:'drink',bottle:true})==='bottle'&&gripKind({kind:'drink',handle:true})==='handle','grip continuity');
      const coffee=' | statis | meja_kopi:tengah:sedang, kopi_besar:tengah:kecil';
      play(['mengambil:pakai_kopi_besar','minum','meletakkan:pakai_kopi_besar'].map(m=>
        '4 | kafe | siang | D:tenang:'+m+coffee).join('\n'));
      for(const sc of [SC[0],SC[2]]){
        const q=sc.cs[0],goal=actionAssetGrip(q,q.stage.assetTarget);
        check(tableItemAction(q),'coffee setup');
        let last,peak=0,contacts=0;
        for(let i=0;i<=120;i++){
          const t=i/30,s=actorState(sc,q,t,sc.s+t),w=wristPoint(q,s),u=activityTime(q,t);
          if(last)peak=Math.max(peak,dist(w,last));
          last=w;
          if(q.m==='mengambil'?u>=.32&&u<=.48:u>=.68&&u<=.82){
            check(dist(w,goal)<.1,'cup shifted before release');
            check((goal.x-s.head[0])*s.dir>0,'head passed the cup');contacts++;
          }
        }
        check(peak<10&&contacts>5,'cup travel '+peak);
        stats[q.m]=peak;
      }
      for(const view of [':depan','']){
        play(['mengambil:pakai_kotak_pendingin','diam','meletakkan:pakai_kotak_pendingin'].map(m=>
          '5 | taman | siang | A:netral:'+m+view+' | statis | kotak_pendingin:kanan:sedang:lantai').join('\n'));
        let previous,peak=0,held=0;
        for(const sc of SC){
          const q=sc.cs[0];
          for(let i=0;i<=150;i++){
            const t=i/30,s=actorState(sc,q,t,sc.s+t),w=wristPoint(q,s);
            if(sc===SC[1]&&previous)peak=Math.max(peak,dist(previous,w));
            if(s.carrySupport&&s.carrySupport.weight>.99){
              check(dist(otherWristPoint(q,s),pairedGripPoint(q,t,w))<.1,'box grip '+view+' '+t);
              held++;
            }
            previous=w;
          }
        }
        check(held>150&&peak<2,'box carry join '+view+' '+peak);
        stats[view?'boxFront':'boxSide']=peak;
      }
      play('4 | kafe | sore | D:tenang:duduk:pakai_kursi_makan:depan | statis | kursi_makan:tengah:sedang');
      const seated=SC[0].cs[0],seat=seatModel(seated),s=state(seated,3.5);
      check(seat&&seat.asset,'seat setup');
      const feet=seatFootGoals(seated,s,seat);
      check(feet.every(f=>Number.isFinite(f.x+f.y)&&f.soleY<=BG.kafe.g+.1),'seat feet');
      check(feet[0].x<feet[1].x,'feet crossed');
      return stats;
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
