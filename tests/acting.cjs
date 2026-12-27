// Run with node tests/acting.cjs after installing Playwright and Chromium.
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
      function readFace(name,t,action='diam',view='depan'){
        play(line(action,view,name));
        const sc=SC[0],q=sc.cs[0],state=actorState(sc,q,t,t);
        return expressionFor(sc,q,t,state);
      }
      for(const view of ['depan','']){
        const sad=readFace('tahan_tangis',.76,'diam',view);
        check(sad.te>.6&&!sad.tearFlow&&sad.lipTension>.1,'held tears');
        const polite=readFace('senyum_terpaksa',.82,'diam',view);
        const happy=readFace('senang',.82,'diam',view);
        check(polite.c>0&&happy.cheek>polite.cheek+.4&&happy.sq>polite.sq,'smile contrast');
        const lead=readFace('netral',.075,'menoleh',view);
        check(lead.lk*(view?1:-1)>.8,'eye lead '+view);
        check(readFace('melirik_kiri',.075,'menoleh',view).lk<-.95,'manual gaze');
      }
      // Changing the secondary feeling must not repeat the primary reaction.
      play(line('diam','depan','senang@1>senang+sedih'));
      const mixed=SC[0].cs[0];
      check(mixed.stage.faceLayers.length===2&&mixed.stage.expressionEvents.length===1,'secondary cue');
      const faceAt=(sc,t)=>expressionFor(sc,sc.cs[0],t,actorState(sc,sc.cs[0],t,sc.s+t));
      const held=faceAt(SC[0],1.84);
      check(held.lipTension>.3&&held.c>0,'mixed expression');
      play(line('diam','depan','senang'));
      const smile=SC[0],early=faceAt(smile,.06),late=faceAt(smile,.92);
      check(early.c<late.c&&early.cheek<late.cheek,'smile build');
      play('1 | taman | sore | A:senang:diam:depan | statis\n'+line('diam','depan','senang'));
      check(SC[1].cs[0].stage.faceLayers.length===1,'no smile restart');
      check(Math.abs(faceAt(SC[1],.01).cornerOffset||0)<.01,'no renewed mouth onset');
      play('1.2 | taman | sore | A:gugup:diam:depan | statis\n3 | taman | sore | A:gugup:diam:depan:bicara | statis | | Iya.');
      const second=SC[1],who=second.cs[0];
      const blinkAt=t=>sceneBlink(second,who,t,actorState(second,who,t,second.s+t));
      check(blinkAt(.082)>.75&&blinkAt(.25)<.1,'double blink across dialogue');
      const split=blinkAt(.082);
      blinkAt(1.5);
      check(blinkAt(.082)===split,'blink seek');
      const reactionLine='4 | kafe | sore | A:senang:diam:bicara:ke_C, C:netral:diam:ke_A | sutradara:A:halus | | Gue bangga sama lo!';
      play(reactionLine);
      const conversation=SC[0],listener=conversation.cs[1],style=characterTemperament(listener.id);
      const heard=dialogueScore(conversation,conversation.cs[0]).primary.heardAt+style.delay;
      check(!listenerBeat(conversation,listener,heard-.02,style),'reaction before cue');
      check(listenerBeat(conversation,listener,heard+.2,style)?.tone==='warm','listener timing');
      const listenerPose=t=>{const p=M();emotionalPosture(conversation,listener,p,t,style,1);return p};
      check(listenerPose(heard+.08).ht===0&&listenerPose(heard+.49).ht>1,'head follows gaze');
      listener.response='pasif';
      check(!listenerBeat(conversation,listener,heard+.2,style),'passive');
      const timed=mouthTrack('ba',1);
      check(timed.ends[0]<timed.total*.4&&mouthSample(timed,.12)[0]<.03&&mouthSample(timed,.68)[0]>.7,'lip closure');
      function response(name){
        play('4 | kafe | sore | A:'+name+':diam:bicara:ke_D, D:netral:diam:ke_A | sutradara:A:halus | | Gue bangga sama lo!');
        const sc=SC[0],speaker=sc.cs[0],beat=dialogueScore(sc,speaker).primary;
        const face=exv('netral');face.lookY=0;
        heardReaction(sc,sc.cs[1],{attention:{target:speaker,weight:1}},beat.heardAt+characterTemperament('D').delay+.58,face);
        return face;
      }
      check(response('senang').c>response('senyum_terpaksa').c+1,'listener context');
      play(`4 | kafe | sore | D:mengelak:diam:depan:bicara | zoom_wajah | | Gue nggak nunggu kabar dari Bapak, kok.
4 | kafe | sore | D:kaget@1.3>tahan_tangis:diam:depan | zoom_wajah
4 | kafe | sore | D:senyum_terpaksa:diam:depan:bicara | zoom_wajah | | Nggak apa-apa. Gue udah biasa.
4 | kafe | sore | D:terharu@1.5>senang:diam:depan:bicara | zoom_wajah | | Tunggu… Bapak beneran mau pulang?`);
      for(const sc of SC){
        const q=sc.cs[0],sample=t=>{
          const state=actorState(sc,q,t,sc.s+t),face=expressionFor(sc,q,t,state);
          check(Object.values(face).every(v=>typeof v!=='number'||Number.isFinite(v)),'finite face '+q.e);
          return JSON.stringify([face,state.P]);
        };
        const times=[0,.08,.25,.41,.89,1.31,1.56,2.15,3.2],values=times.map(sample);
        for(let i=times.length-1;i>=0;i--)check(sample(times[i])===values[i],'seek '+q.e);
        frame(sc.s+.9);
      }
      RM=true;
      const reduced=readFace('tahan_tangis',.76);
      check(!reduced.lipTension&&!reduced.tearFlow,'reduced accents');
      const still=JSON.stringify(e);
      quietFaceDetail(first,1.46,{},e);
      check(still===JSON.stringify(e),'reduced motion');
      return {frames,drift};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
