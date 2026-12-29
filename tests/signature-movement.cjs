// Run with node tests/signature-movement.cjs after installing Playwright and Chromium.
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
      let poses=0;
      const line=(m,view=':depan',d=4)=>d+' | taman | sore | A:tenang:'+m+view+' | statis';
      for(const view of [':depan','']){
        for(const m of ['mengangguk','menggeleng','angkat_tangan']){
          play(line(m,view));
          const q=SC[0].cs[0];
          check(studioCue(q),'cue '+m);
          const pose=t=>responsePose(q,t);
          const axis=m==='menggeleng'?'yaw':m==='mengangguk'?(q.v?'fy':'ht'):(q.v?'s1':'ua');
          const samples=Array.from({length:91},(_,i)=>pose(i/30)[axis]);
          check(samples.every(Number.isFinite),m+' samples');
          check(Math.max(...samples)-Math.min(...samples)>(m==='menggeleng'?.2:4),m+' amplitude');
          check(samples.slice(-20).every(v=>v===samples[90]),m+' settle');
          if(m==='menggeleng')check(Math.min(...samples)<0&&Math.max(...samples)>0,'reverse');
          const snap=t=>{
            frame(t);
            const state=actorState(SC[0],q,t,t);
            check(Object.values(state.P).every(v=>typeof v!=='number'||Number.isFinite(v)),m+' finite');
            return JSON.stringify(state.P);
          };
          const saved=snap(.47);snap(2.3);check(saved===snap(.47),'seek');
          poses+=samples.length;
          play(line(m,view,.8)+'\n'+line(m,view,1.2));
          const a=SC[0].cs[0],b=SC[1].cs[0];
          check(b.stage.actionOffset>0,m+' offset');
          check(JSON.stringify(responsePose(a,SC[0].d))===JSON.stringify(responsePose(b,0)),m+' cut');
          const reduced=RM;
          try{RM=true;check(!studioCue(a),'reduced')}finally{RM=reduced}
        }
      }
      play('3 | taman | sore | B:senang:melambai:depan, C:senang:melambai:depan | statis');
      const [friendly,shy]=SC[0].cs;
      check(holdingDirection(friendly)===-1&&holdingDirection(shy)===1,'outside hands');
      check(gestureClock(friendly,.6).lift>gestureClock(shy,.6).lift,'personality');
      check(gestureClock(friendly,1.55).arm<gestureClock(shy,1.55).arm,'tempo');
      play('3 | taman | sore | B:senang:melambai:depan:ke_C, C:senang:diam:depan | statis');
      check(SC[0].cs[0].stage.gestureSignal.directed,'target');
      for(const id of Object.keys(CH)){
        const q={id,stage:{duration:3,ready:0},v:true,m:'menggeleng'};
        check(Number.isFinite(responsePose(q,.31).yaw)&&Number.isFinite(castGesture(q,.54,3,true).stroke),id);
      }
      return {poses,cast:Object.keys(CH).length};
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
