// Run with node tests/physical-interaction.cjs after installing Playwright and Chromium.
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
      const [coffee,door,transfer]=guide.physicalInteraction.examples;
      const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
      let count=0,maxGap=0,maxRendered=0;
      for(const side of ['kiri','tengah','kanan'])for(const front of [false,true]){
        play(door.replaceAll('kanan',side).replaceAll('pakai_pintu','pakai_pintu'+(front?':depan':'')));
        for(const sc of SC){
          const q=sc.cs[0],st=q.stage,a=st.assetTarget;
          for(let i=30;i<=75;i++){
            const t=st.ready+1.8*i/100,state=actorState(sc,q,t,sc.s+t);
            const f=ex(i/100-.3,.45),target=doorGrip(a,q.m==='membuka_pintu'?f:1-f);
            maxGap=Math.max(maxGap,dist(workingWristPoint(q,state),target));
            check(objectActionPhases(q,t).curl>.999,'early release');
            if(!front){
              check((target.x-state.x)*state.dir>15*state.scale,'knob behind body '+side);
              check(Math.abs(state.P.fa)<153,'folded elbow '+side);
            }
            count++;
            if(i===65){
              frame(sc.s+t);
              const panel=assetNode(a).querySelector('[data-door-panel]');
              const rig=RC[q.id+(q.v?'F':'')],hand=q.v?rig.h1:rig.h;
              const knob=heldPoint(panel.getCTM(),a.profile.handle);
              maxRendered=Math.max(maxRendered,dist(heldPoint(hand.getCTM(),[0,0]),knob));
            }
          }
        }
      }
      check(maxGap<.1,'door gap '+maxGap);
      check(maxRendered<1,'screen gap '+maxRendered);
      play(coffee);
      const sip=SC[1],d=sip.cs[0],put=SC[2],q=put.cs[0];
      for(let i=120;i<=189;i++){
        const t=d.stage.ready+i/100,plan=actorState(sip,d,t,sip.s+t).heldPlan;
        check(plan.contact&&dist(plan.rim,plan.lip)<.1,'lip contact '+i);
      }
      for(let i=69;i<=81;i++){
        const t=q.stage.ready+i*.018;
        check(!heldAssetOpacity(q,t)&&propertyOpacity(q,t)>0,'release '+i);
      }
      play(transfer);
      const h=SC[0].handovers[0];
      check(h.accepted&&handoverPhases(h,.49).reach>.999,'receive before grip');
      const next=SC[1].cs.find(q=>q.id==='B');
      check(next.p&&phoneMotion(next,1),'phone continuity');
      // The held prop's small vertical motion must not restart at a cut.
      for(const action of ['mengetik_hp','membaca:buku_baca']){
        const line='3 | kafe | sore | A:tenang:'+action+':depan | statis';
        play(line+'\n'+line);
        const state=(i,t)=>actorState(SC[i],SC[i].cs[0],t,SC[i].s+t);
        const a=state(0,3),b=state(1,0);
        check(Math.abs(heldMotionAge(SC[0].cs[0],3)-heldMotionAge(SC[1].cs[0],0))<1e-6,'motion clock '+action);
        check(dist(a.heldPlan.focus,b.heldPlan.focus)<.01,'object position '+action);
        check(Math.abs(a.P.ht-b.P.ht)<.01,'head pitch '+action);
        const offset=(s,i)=>s.heldPlan.focus.y-heldHead(SC[i].cs[0],s.P).y;
        check(Math.abs(offset(a,0)-offset(b,1))<.01,'held focus '+action);
      }
      const grip=mk('g',{fill:'#aa8866'});
      const pressure=value=>{
        setGripShape(grip,'phone',1,0,0,0,'penopang',0,value);
        return grip.querySelector('[data-grip-fingers]').getAttribute('d');
      };
      check(pressure(0)!==pressure(.6),'support fingers');
      return {count,maxGap,maxRendered};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
