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
      let frames=0,drift=0;
      const line=(action,view='depan',mood='netral')=>'3 | taman | sore | A:'+mood+':'+action+(view?':'+view:'')+' | statis';
      for(const view of ['depan','','tiga_perempat_kiri']){
        play(['diam','melambai','menunjuk','berdiri'].map(a=>line(a,view)).join('\n'));
        let anchors;
        for(const sc of SC){
          const q=sc.cs[0];
          check(fixedStance(q),'fixture '+view);
          for(let i=0;i<75;i++){
            const t=i/25,s=positionedCore(sc,q,t,sc.s+t),p=s.P;
            const g=q.v&&frontSkeleton(q.id,p);
            const feet=[0,1].map(j=>{
              const n=j+1;
              if(g){
                const k=g['K'+n],a=g['A'+n],h=g['H'+n];
                check(Math.hypot(k[0]-h[0],k[1]-h[1])<=60.001,'thigh');
                check(Math.hypot(a[0]-k[0],a[1]-k[1])<=62.001,'shin');
                return [s.x+a[0]*s.scale,s.y+a[1]*s.scale];
              }
              const foot=routeFootPoint(s,j);
              return [foot.x,foot.y];
            });
            anchors=anchors||feet;
            feet.forEach(([x,y],j)=>{drift=Math.max(drift,Math.hypot(x-anchors[j][0],y-anchors[j][1]))});
            check(drift<.001,'slip '+[view,q.m,t,drift]);
            frames++;
          }
        }
      }
      play(line('menunjuk'));
      const sc=SC[0],q=sc.cs[0],pose=MF({hip:9,tl:12,s1:90});
      counterbalance(q,pose,1);
      check(pose.hip<9&&pose.hip>=4,'moment');
      const prep=gestureClock(q,.11),st=actorState(sc,q,.11,.11),eye={lk:0,lookY:0};
      freeGestureEyes(q,st,.11,eye);
      check(prep.gather>0&&prep.arm===0&&Math.abs(eye.lk)>.45,'lead '+JSON.stringify([prep,eye]));
      play(line('diam','depan','tenang@1>cemas')+'\n'+line('diam','depan','cemas@1>lega'));
      const first=SC[0].cs[0],next=SC[1].cs[0];
      check(breathAt(first,2).rate>breathAt(first,.5).rate,'anxiety');
      check(Math.abs(breathAt(first,3).phase-breathAt(next,0).phase)<1e-8,'phase join');
      check(breathAt(next,2).rate<breathAt(next,.5).rate,'relief');
      check(faceFieldDuration('op','kaget')<faceFieldDuration('c','kaget'),'eye onset');
      const snap=t=>{
        const s=actorState(SC[0],first,t,t),e=expressionFor(SC[0],first,t,s);
        check([e.lk,e.lidBias,e.w,e.pu,e.browBias].every(Number.isFinite),'face');
        return JSON.stringify([s.P,e]);
      };
      const times=[.2,.8,1.1,1.37,1.58,2,2.9],refs=times.map(snap);
      for(let i=times.length-1;i>=0;i--)check(snap(times[i])===refs[i],'seek');
      const mid=freeGesturePose(true,false,{arm:.5,point:0,windup:0});
      check(mid.e1>20,'elbow flexion');
      const part={e:['tenang','cemas'],tb:[1],stage:{sceneStart:0,duration:1.2}};
      planBreath(part);
      const continuation={e:['cemas'],tb:[],stage:{sceneStart:1.2,duration:2,previous:part,previousScene:{d:1.2}}};
      planBreath(continuation);
      for(const t of [.01,.2,.4,1]){
        const a=breathAt(first,1.2+t),b=breathAt(continuation,t);
        check(Math.abs(a.phase-b.phase)+Math.abs(a.depth-b.depth)<1e-8,'breathing split');
      }
      const e={w:5,sq:0,pu:1,blink:0,browBias:0};
      quietFaceDetail(first,1.46,{},e);
      check(e.w<5&&e.browBias*e.lidBias<0,'micro expression');
      RM=true;
      const still=JSON.stringify(e);
      quietFaceDetail(first,1.46,{},e);
      check(still===JSON.stringify(e),'reduced motion');
      return {frames,drift};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
