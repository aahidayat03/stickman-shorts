// Run with node tests/facial-acting.cjs after installing Playwright and Chromium.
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
        check(load(),script+" "+$("err").textContent.slice(0,150));
      };
      const line=(id,mood,action='diam',extra='')=>'4 | kamar | siang | '+id+':'+mood+':'+action+':depan'+extra+' | statis';
      const accent=(q,t)=>{
        const e=exAt(q,t);e.blink=0;
        facialAccents(q,t,e);
        return e;
      };
      for(const p of Object.values(FACE_PROFILES)){
        for(const sign of [-1,1]){
          const e=exv('netral');e.lookY=.8;
          const pose=b=>eyelidPose(p,e,b,sign,0,0,1,.73);
          const a=pose(0),b=pose(.72);
          check(a.h>b.h&&a.gaze.ry===b.gaze.ry&&a.irisY===b.irisY,'iris during blink');
          check(a.top===b.top&&a.y>p.eyeY,'brow and gaze');
          check(eyelidPose(p,exv('senang'),1,sign,1,0,1,0).arc<0&&a.arc>0,'happy lids');
        }
      }
      play(line('A','tenang@1>marah'));
      const q=SC[0].cs[0];
      check(!accent(q,.96).browPull&&accent(q,1.4).browPull>.4,'timed anger');
      const snapshot=JSON.stringify(accent(q,1.45));
      accent(q,2.3);check(snapshot===JSON.stringify(accent(q,1.45)),'seek');
      const old=RM;
      try{RM=true;check(!accent(q,1.4).browPull,'reduced motion')}finally{RM=old}
      play(line('A','sedih','diam',':bicara')+' |  | Aku pulang.');
      const speaker=SC[0].cs[0],voice={o:.45,c:-.8,w:6,speechJaw:.4,speechRound:.2,speechTeeth:.3,lk:.4,lookY:.6};
      const e=Object.assign(exAt(speaker,1),voice,{blink:0});
      facialAccents(speaker,1,e);
      for(const k in voice)check(e[k]===voice[k],'speaker '+k);
      check(!e.cornerOffset&&e.browPull>0,'speech protection');
      play(line('A','tenang@3.5>sedih')+'\n'+line('A','sedih'));
      check(Math.abs(accent(SC[0].cs[0],4).browPull-accent(SC[1].cs[0],0).browPull)<1e-7,'cut');
      let frames=0;
      for(const id of Object.keys(CH)){
        play(line(id,'bingung@1>kaget@2>lega'));
        for(const t of [.35,1.18,2.47,3]){
          const sc=SC[0],q=sc.cs[0],face=expressionFor(sc,q,t,actorState(sc,q,t,t));
          check([face.blink,face.pu,face.sq,face.browBias,face.op].every(Number.isFinite),id);
          frames++;
        }
      }
      return {frames};
    });
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
