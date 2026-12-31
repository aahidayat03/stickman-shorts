// Run with node tests/motion-depth.cjs after installing Playwright and Chromium.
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
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function play(lines){
        $('tx').value=lines.join('\n');check(load(),$('err').textContent);
        return SC.map(sc=>sc.cs[0]);
      }
      const state=(i,t)=>actorState(SC[i],SC[i].cs[0],t,SC[i].s+t);
      const report={};
      const near=(a,b)=>Math.abs(a-b)<1e-6;
      const probe=(q,t)=>actorState(SC.find(s=>s.cs.includes(q)),q,t,q.stage.sceneStart+t);
      {
        let peak=0,count=0,at;
        for(const id of ['A','J','O'])for(const view of [':depan','',':tiga_perempat_kanan']){
          const actors=play(guide.motionStudy6.examples.map(l=>l.replace('A:',id+':').replace(':depan',view)));
          check(actors[0].stage.nextMotion,'prepare');
          let last;
          for(const q of actors){
            const keys=q.v?['s1','s2','e1','e2']:['ua','ub','fa','fb'];
            for(let i=0;i<48;i++){
              const p=probe(q,i/30).P;
              for(const k of keys){
                const delta=last?Math.abs(last[k]-p[k]):0;
                check(Number.isFinite(delta)&&delta<55,id+q.m+k+i+' '+delta);
                if(delta>peak){peak=delta;at=[id,view,q.m,k,i]}
              }
              count++;last=p;
            }
            const ref=probe(q,.12).P;probe(q,.78);
            check(JSON.stringify(ref)===JSON.stringify(probe(q,.12).P),'pose seek');
          }
        }
        report.match={count,peak,at};
      }
      {
        let maxSlip=0,maxRatio=0,samples=0;
        for(const id of ['A','J','N','O'])for(const front of [false,true]){
          const [q]=play(guide.motionStudy7.examples.slice(0,1).map(l=>l.replace('A:',id+':').replace(':depan',front?':depan':'')));
          const first=probe(q,.8);check(first.balance,'loaded stance '+id);
          for(let j=0;j<64;j++){
            const s=probe(q,.8+j/30),p=s.P;
            check(near(s.footLoad[0]+s.footLoad[1],1),'pressure');
            maxRatio=Math.max(maxRatio,Math.abs(s.balance.ratio));
            for(let i=0;i<2;i++){
              const foot=front?[p['a'+(i+1)+'x'],p['a'+(i+1)+'y']]:groundLeg(p,i);
              const x=s.x+foot[0]*s.scale*(front?1:s.dir);
              const y=s.y+(foot[1]+crouchSole(front))*s.scale;
              maxSlip=Math.max(maxSlip,Math.abs(x-s.balance.feet[i]),Math.abs(y-BG[SC[0].bg].g-s.groundDepth));
            }
            samples++;
          }
        }
        check(maxSlip<.02&&maxRatio<=1,'mass '+maxSlip+' '+maxRatio);
        report.loaded={samples,maxRatio,maxSlip};
      }
      {
        let worst=0,samples=0;
        for(const [id,view,side] of [['A',':depan','kanan'],['J','','kiri'],['D','','tengah'],['O',':depan','kiri']]){
          const qs=play(guide.motionStudy8.examples.map(l=>l.replace('D:',id+':').replace(':depan',view).replace(':kanan:',':'+side+':')));
          let held=0;
          for(const q of qs){
            for(let i=0;i<=120;i++){
              const t=i/24,s=probe(q,t);
              if(!s.carrySupport||s.carrySupport.weight<.999)continue;
              const a=wristPoint(q,s),b=otherWristPoint(q,s),expected=pairedGripPoint(q,t,a);
              const gap=Math.hypot(b.x-expected.x,b.y-expected.y);
              check(gap<.1,id+view+' '+q.m+' '+t+' gap '+gap);
              worst=Math.max(worst,gap);samples++;held++;
            }
          }
          check(held>110,id+' empty grip');
        }
        report.twoHands={worst,samples};
      }
      {
        const [q,rest]=play(guide.motionStudy9.examples);
        const force=(i,t)=>secondaryMotionFor(SC[i],i?rest:q,t,SC[i].s+t,null);
        const a=force(1,.18);
        check(Math.abs(a.packMotion)>0&&a.bag!==a.packMotion,'pack inertia');
        check(force(1,2).packMotion===0,'decay');
        const soft=fabricResponse({acc:['rok']}),stiff=fabricResponse({acc:['jaket']});
        check(soft.gain>stiff.gain&&soft.omega<stiff.omega,'material');
        let peak=0;
        for(let j=0;j<=144;j++){
          const f=force(0,j/48);
          check([f.tip,f.tie,f.bag,f.ripple,f.cloth].every(Number.isFinite),'spring');
          peak=Math.max(peak,Math.abs(f.ripple));
        }
        check(peak>0&&peak<=2.2,'fold energy');
        check(JSON.stringify(a)===JSON.stringify(force(1,.18)),'rewind');
        LITE=true;check(!force(0,.16).ripple,'lite fabric');LITE=false;
        report.spring=peak;
      }
      {
        const [q]=play(guide.motionStudy10.examples);
        const actor=(id,name,level='normal',secondary=null)=>({...q,id,e:[name],tb:[],
          faceCues:[{level,secondary}],stage:{...q.stage,dna:characterDNA(id,CH),previous:null}});
        let cues=0,signatures=new Set();
        for(const id of Object.keys(CH)){
          const r=actor(id,'marah');
          signatures.add(JSON.stringify(behaviorCue(r,.92)));
          for(const name of Object.keys(EX)){
            const a=actor(id,name);
            for(const t of [.15,.61,1.48,2.48]){
              const response=behaviorCue(a,t);
              if(/^(netral|diam|tenang|tidur|melirik_kiri|melirik_kanan)$/.test(name)){
                check(!response,'manual '+name);continue;
              }
              check(response&&Object.values(response).every(Number.isFinite),id+' '+name);
              cues++;
            }
          }
        }
        const gentle=behaviorCue(actor('A','marah','halus'),.88);
        const strong=behaviorCue(actor('A','marah','kuat'),.88);
        const mixed=behaviorCue(actor('A','marah','kuat','sedih'),.88);
        check(strong.brace>gentle.brace&&mixed.brace<strong.brace,'intensity');
        check(signatures.size===Object.keys(CH).length,'cast variety');
        RM=true;check(!behaviorCue(q,.91),'reduced');RM=false;
        report.behavior={cues,signatures:signatures.size};
      }
      {
        play(guide.motionStudy10.examples.slice(-1));
        const sc=SC[0],[speaker,b,c]=sc.cs;
        const at=dialogueScore(sc,speaker).primary.heardAt;
        const hear=(q,dt)=>listenerBeat(sc,q,at+dt,characterTemperament(q.id));
        check(!hear(c,0)&&hear(b,.55).gain>hear(c,.55).gain,'crowd reaction');
        check(!hear({...b,response:'pasif'},.55),'silent observer');
      }
      return report;
    },guide);
    assert.deepEqual(errors,[]);console.log(guide.appVersion,result);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
