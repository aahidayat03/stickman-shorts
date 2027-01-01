// Run with node tests/extreme-motion.cjs after installing Playwright and Chromium.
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
      const check=(ok,label)=>{if(!ok)throw Error(label)};
      const play=lines=>{
        $('tx').value=lines.join('\n');check(load(),$('err').textContent);
        return SC.map(sc=>sc.cs[0]);
      };
      const probe=(i,t)=>actorState(SC[i],SC[i].cs[0],t,SC[i].s+t);
      const info=guide.extremeMotion;
      check(info.version===1607,'guide');
      play(info.examples);
      let turns=0,loads=0,anchors=0,grips=0,seams=0,frames=0,maxSlide=0,maxSpeed=0,maxGap=0;
      const ids=Object.keys(CH);
      for(const id of ids){
        const line=m=>'3 | taman | siang | '+id+':tenang:'+m+' | statis';
        const [a,b]=play(['lari:koper_kecil:kanan','lari:koper_kecil:kiri','diam:koper_kecil'].map(line));
        const turn=b.stage.turn;
        check(turn&&turn.reversal,id+' turn');
        for(let j=1;j<60;j++){
          const u=j/60,s=probe(1,u*turn.duration),feet=plantedPivot(b,s,turn,u);
          const i=u<.57?0:1,ref=b.stage.reversal.feet[i][i?'after':'before'];
          check(Math.hypot(feet[i][0]-ref.x,feet[i][1]-ref.y)<1e-6,'pivot '+id);
          check(s.footLoad&&s.footLoad[i]>=.4999,'support '+id);turns++;
        }
        {
          // Use the visible rig. The raw side rig changes orientation during the pivot.
          let last;
          const begin=outputAt(SC[1],SC[1].s),end=outputAt(SC[1],SC[1].s+turn.duration);
          for(let j=-2;j<=Math.ceil((end-begin)*60)+2;j++){
            frame(begin+j/60);
            const r=Object.values(RC).find(r=>r.g.parentNode&&r.g.style.display!=='none'&&Number(r.g.style.opacity||1)>.5&&r.renderSpec?.id===id);
            const v=viewSnapshot(r),p=viewPoint(v.prop,r.po);
            check(p.every(Number.isFinite),'prop position');
            if(last)maxSpeed=Math.max(maxSpeed,Math.hypot(p[0]-last[0],p[1]-last[1]));
            last=p;frames++;
          }
          check(maxSpeed<8.5,'suitcase speed '+id+' '+maxSpeed);
        }
        for(const angle of ['',':depan']){
          play(Array(3).fill(line('diam:koper_kecil'+angle)));
          for(const i of [1,2]){
            const left=probe(i-1,3),join=probe(i,0),right=probe(i,.001);
            for(const s of [join,right]){
              check(s.footLoad&&Math.abs(left.footLoad[0]-s.footLoad[0])<.01,'reset load '+id);
              check(Math.hypot(s.x-left.x,s.y-left.y)<.05,'loaded seam '+id);loads++;
            }
          }
        }
        const chair=m=>'5 | kafe | siang | '+id+':tenang:'+m+' | statis | kursi_makan:kiri:sedang';
        if(id==='J'){
          const short=play(['duduk:pakai_kursi_makan','lari:kanan'].map(m=>chair(m).replace(/^5 /,'3 ')));
          check(!short[0].stage.support&&!short[1].stage.seatRise&&SC[0].placementNotes.length,'short approach');
        }
        const [,run]=play(['duduk:pakai_kursi_makan','lari:kanan','diam'].map(chair));
        const plan=run.stage.routeDeparture;
        check(run.stage.seatRise&&plan&&plan.support!==undefined,'seat exit '+id);
        for(let j=0;j<=20;j++){
          const s=probe(1,plan.start+(plan.end-plan.start)*.36*j/20);
          const foot=routeFootPoint(s,plan.support),a=plan.feet[plan.support];
          maxSlide=Math.max(maxSlide,Math.hypot(foot.x-a.x,foot.y-a.y));anchors++;
        }
        // Slower walking profiles can legitimately decline a three-second pickup.
        // Verify the refusal does not create a phantom prop before allowing more time.
        const pickup=['mengambil:pakai_kotak_pendingin','diam','jalan','diam','meletakkan:pakai_kotak_pendingin']
         .map(m=>line(m+':depan')+' | kotak_pendingin:kanan:sedang:lantai');
        let box=play(pickup);
        if(!box[0].carriedAsset){
          check(SC[0].placementNotes.length&&box.every(q=>!q.carriedAsset),'phantom '+id);
          pickup[0]=pickup[0].replace(/^3/,'5');
          box=play(pickup);
        }
        check(box.every(q=>q.carriedAsset?.id==='kotak_pendingin'),'pickup '+id);
        let held=0;
        box.forEach((q,i)=>{
          for(let j=0;j<SC[i].d*30;j++){
            const s=probe(i,j/30);
            if(!s.carrySupport||s.carrySupport.weight<.999)continue;
            const w=otherWristPoint(q,s),goal=pairedGripPoint(q,j/30,wristPoint(q,s));
            const gap=Math.hypot(w.x-goal.x,w.y-goal.y);
            check(gap<.1,'box '+id+' '+i+' '+j+' '+gap);
            maxGap=Math.max(gap,maxGap);held++;grips++;
          }
        });
        check(held>160,'box coverage '+id);
      }
      check(maxSlide<.02,'anchor drift '+maxSlide);
      for(const mood of ['gugup','bosan','marah+sedih~halus']){
        const lines=Array(31).fill('3 | taman | siang | A:'+mood+':diam:depan | statis');
        const qs=play(lines);
        for(let i=1;i<qs.length;i++){
          const a=behaviorCue(qs[i-1],3-1e-6),b=behaviorCue(qs[i],0);
          for(const key of ['open','down','lean','shift','elbow','brace'])
            check(Math.abs(a[key]-b[key])<.001,mood+' seam '+i+' '+key);
          seams++;
        }
      }
      play(['jalan:tas_belanja','diam:tas_belanja:depan','diam:tas_belanja:tiga_perempat_kanan','lari:tas_belanja:kanan']
        .map(m=>'3 | taman | siang,angin_kencang | O:tenang:'+m+' | statis'));
      const snap=T=>{
        frame(T);frames++;
        const sc=SC[atT(T)],q=sc.cs[0],t=T-sc.s;
        const force=secondaryMotionFor(sc,q,t,T,null);
        check(Object.values(force).every(Number.isFinite),'secondary');
        return JSON.stringify([probe(atT(T),t).P,force]);
      };
      const times=[2.99,3,3.22,3.42,5.98,6.15,8.98,9.05,9.23,9.57,10.42];
      const saved=times.map(snap);
      for(let i=times.length-1;i>=0;i--)check(snap(times[i])===saved[i],'seek '+times[i]);
      // A crowded windy take must be repeatable when changing preview quality.
      const crowd=['O:tenang:lari:tas_belanja','G:tenang:jalan:tas','A:tenang:lari:koper_kecil'];
      play(['angin_kiri','angin_kanan'].map(w=>'4 | taman | siang,angin_kencang,'+w+' | '+crowd.join(', ')+' | statis'));
      const windSnap=T=>{
        frame(T);
        const sc=SC[atT(T)];
        return sc.cs.map(q=>{
          const f=secondaryMotionFor(sc,q,T-sc.s,T,null);
          check(Object.values(f).every(Number.isFinite),'wind '+q.id);
          const rig=RC[q.id+(q.v?'F':'')];
          const strap=rig.secondaryBag;
          check(strap&&!/NaN|Infinity/.test(strap.outerHTML),'prop '+q.id);
          return [f,strap.getAttribute('transform')];
        });
      };
      const oldLite=LITE;
      for(const lite of [false,true]){
        LITE=lite;
        const t=[.48,2.7,3.99,4.01,4.39,5.2,7.7];
        const a=t.map(windSnap);
        for(let j=t.length-1;j>=0;j--)check(JSON.stringify(windSnap(t[j]))===JSON.stringify(a[j]),'crowd '+lite);
      }
      LITE=oldLite;
      return {characters:ids.length,turns,loads,anchors,grips,seams,frames,maxSlide,maxGap,maxSpeed};
    },guide);
    console.log(result);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
