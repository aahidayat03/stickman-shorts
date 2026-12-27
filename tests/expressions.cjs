// Run with node tests/expressions.cjs after installing Playwright and Chromium.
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
      const sample=t=>{
        const sc=SC[0],q=sc.cs[0],state=actorState(sc,q,t,t);
        const e=expressionFor(sc,q,t,state);
        check([e.blink,e.lk,e.lookY,e.o,e.c,e.by,e.op,e.pu,state.P.shrug,state.P.ht].every(Number.isFinite),'finite '+q.id+' '+q.e+' '+t);
        check(e.blink>=0&&e.blink<=1,'blink '+q.id);
        return {e,pose:state.P,beat:actingEnvelope(q,t)};
      };
      const moods={ngakak:'laugh',marah:'press',kesal:'restrain',jijik:'recoil',ngantuk:'doze',lelah:'sag',ide:'realize',terharu:'moved',nakal:'smirk'};
      let frames=0;
      for(const [mood,key] of Object.entries(moods)){
        play(line('A',mood));
        const first=JSON.stringify(sample(.48));
        let peak=0;
        for(let i=0;i<=90;i++){
          const f=sample(i/30);
          peak=Math.max(peak,f.beat[key]);frames++;
        }
        check(peak>.4,mood+' peak');
        check(first===JSON.stringify(sample(.48)),mood+' seek');
        check(sample(3.1).beat[key]===0,mood+' settle');
      }
      play(line('A','tertawa','tertawa'));
      const q=SC[0].cs[0],settle=clamp(characterTemperament('A').settle,.75,1.24);
      check(q.e[0]==='ngakak'&&listenerSourceAffect(q,.4).happy===1,'laugh alias');
      const high=sample(.245*settle),low=sample(.39*settle);
      check(high.e.o>low.e.o+.15&&high.pose.shrug>low.pose.shrug,'laugh sync');
      play(line('A','ngantuk'));
      check(sample(1.1*settle).e.blink>.5&&sample(1.56*settle).e.op>sample(1.1*settle).e.op,'wake');
      play(line('A','marah','diam',':bicara')+' |  | Jangan lakukan itu lagi.');
      const speaker=SC[0].cs[0];
      check(speaker.b,'speaker');
      const lips={o:.4,c:2,w:5,speechJaw:.6,speechRound:.1,speechTeeth:.1};
      const face=Object.assign(exAt(speaker,.45),lips,{blink:0,lookY:0});
      expressiveActing(speaker,.45,actorState(SC[0],speaker,.45,.45),face,actingEnvelope(speaker,.45));
      for(const k in lips)check(face[k]===lips[k],'speech '+k);
      for(const mood of ['ngakak','marah']){
        play('4 | taman | sore | A:'+mood+':diam:bicara:ke_B, B:tenang:diam:ke_A | statis |  | Coba lihat.');
        const sc=SC[0],listener=sc.cs[1],state=actorState(sc,listener,.88,.88);
        const face=exAt(listener,.88),start=face.c;
        partnerEcho(listener,state,.88,face);
        check(mood==='ngakak'?face.c>start:face.c<start,'listener '+mood);
      }
      const old=RM;
      try{RM=true;check(actingEnvelope(speaker,.45).press===0,'reduced motion')}finally{RM=old}
      play(line('A','lelah@1.5>ide'));
      check(sample(1.49).beat.realize===0&&sample(1.85).beat.realize>.4,'timed cue');
      for(const id of Object.keys(CH)){
        play(line(id,'ngakak'));
        for(const t of [.2,.4,.53,.82,1.55,2.4]){sample(t);frames++}
      }
      return {frames,characters:Object.keys(CH).length};
    });
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
