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
      const near=(a,b,msg)=>check(Math.abs(a-b)<1e-5,msg+' '+a+' / '+b);
      play('4 | taman | sore,angin_sedang,angin_kiri | O:tenang:jalan:tas_belanja:kanan | sutradara:O:halus');
      const sc=SC[0],q=sc.cs[0],m=q.stage.move;
      const snapshot=t=>{
        frame(t);
        const r=RC.O,force=secondaryMotionFor(sc,q,t,t,null),step=stepFollow(q,t);
        const g=r.secondaryBag,strap=g&&g.querySelector('[data-secondary="bag-strap"]');
        check(!!strap,'missing shopping bag strap');
        const pin=new DOMPoint(...r.po).matrixTransform(g.transform.baseVal.consolidate().matrix);
        near(pin.x,r.po[0],'bag x');near(pin.y,r.po[1],'bag y');
        const local=strap.getAttribute('d');
        check(local.includes(' 2 -27C'),'strap grip '+local);
        check(step&&Number.isFinite(step.swing+step.trail+step.impact),'active step');
        return JSON.stringify([force,local,g.getAttribute('transform'),r.hairFringe.getAttribute('d'),r.ponyTie.getAttribute('cx')]);
      };
      const times=[.15,.29,.41,.63,.78].map(u=>m.start+m.duration*u);
      const refs=times.map(snapshot);
      for(let i=times.length-1;i>=0;i--)check(snapshot(times[i])===refs[i],'seek '+i);
      check(!stepFollow(q,m.start+m.duration),'rest');
      const tie=mk('line',{x1:1,y1:3,x2:3,y2:36,stroke:'red','stroke-width':4},mk('g',{}));
      const rig={di:tie};
      for(const force of [-9,-4,4,9]){
        finishTieDrape(rig,force);
        const pts=rig.tieDrape.getAttribute('d').match(/-?[\d.]+/g).map(Number);
        near(Math.hypot(pts.at(-2)-1,pts.at(-1)-3),Math.hypot(2,33),'tie radius');
      }
      for(const i of [0,1,2,3]){
        near(reachFingerCurl(0,i),0,'open');near(reachFingerCurl(1,i),1,'closed');
        for(let j=0;j<100;j++)check(reachFingerCurl(j/100,i)<=reachFingerCurl((j+1)/100,i),'finger reversal');
      }
      check(reachFingerCurl(.5,3)>reachFingerCurl(.5,0),'stagger');
      const path=(id,u)=>{
        const size=objectBaseScale(id);
        return tabletopPath({m:'mengambil',stage:{assetTarget:{id,sx:size,sy:size}}},{u,settle:0},16,1);
      };
      check(path('kotak_perkakas',.61).raise<path('kopi_besar',.61).raise,'slow lift');
      for(const id of ['kopi_besar','kotak_perkakas']){
        near(path(id,TABLE_CONTACT.grasp).raise,0,'grasp');
        near(path(id,1).pull,1,'pull');near(path(id,1).raise,0,'settle');
      }
      play('4 | kafe | sore | A:tenang:memberikan:gelas:ke_D, D:tenang:menerima | sutradara:A:halus');
      const scene=SC[0],h=scene.handovers[0],timing=handoverTiming(scene,h);
      check(h.accepted&&h.item.id==='gelas','handover setup');
      let ripple=0;
      for(let i=0;i<=100;i++){
        const u=i/100,t=timing.ready+u*timing.span,p=handoverPhases(h,u);
        near(Math.max(p.giver,p.receiver),1,'unsupported cup');
        check(p.owner===(u<.62?'A':'D'),'owner');
        ripple=Math.max(ripple,Math.abs(exchangeRipple(scene,h,t)));
      }
      check(ripple>.1&&exchangeRipple(scene,h,4)===0,'ripple damping');
      const heavy={...h,item:{id:'koper_kecil'}};
      check(handoverPhases(heavy,.5).receiver>handoverPhases(h,.5).receiver,'early grip');
      check(handoverPhases(heavy,.68).giver>handoverPhases(h,.68).giver,'late release');
      play('5 | taman | sore | A:tenang:jalan:gelas:kanan | statis | | | @freeze: 0.6');
      const walker=SC[0].cs[0];
      check(carryLoad(walker).kind==='fragile','cup');
      let level=0;
      for(let i=1;i<100;i++){
        const t=i/20,p=carryPose(walker,M(),t),wave=cupSurfaceResponse(walker,t);
        check(Number.isFinite(wave+p.fa)&&Math.abs(wave)<=.52,'moving cup');
        level=Math.max(level,p.fa-38);
      }
      check(level>.5,'stabilization');
      const pace=SC[0].pace,stop=pace.output(pace.point);
      near(cupSurfaceResponse(walker,pace.source(stop+.05)),cupSurfaceResponse(walker,pace.source(stop+.4)),'freeze');
      play('4 | kafe | sore | D:tenang:minum:gelas:depan | sutradara:D:halus');
      for(const t of [.55,1.5,2.4,3.1,3.8]){
        frame(t);
        const r=RC.DF;
        check(r.sipArmProjectionWeight>.95,'elbow projection '+t);
        const dx=+r.u1.getAttribute('x2')- +r.u1.getAttribute('x1');
        check(Math.abs(dx)<36,'elbow flare '+dx);
      }
      RM=true;
      check(!stepFollow(walker,1)&&cupSurfaceResponse(walker,1)===0&&exchangeRipple(scene,h,1)===0,'reduced motion');
      return {ripple,level,frames:times.length*2};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
