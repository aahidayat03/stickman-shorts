// Run with node tests/facial-performance.cjs after installing Playwright and Chromium.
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
      const line=mood=>'4 | kamar | siang | A:'+mood+':diam:depan | zoom_wajah';
      const read=(t,i=0)=>{
        const sc=SC[0],q=sc.cs[i],state=actorState(sc,q,t,t);
        return expressionFor(sc,q,t,state);
      };
      // O schedules two candidates only 353 ms apart, across adjacent slots.
      play('14 | kamar | siang | O:sedih:diam:depan:bicara | statis | | Aku pulang.');
      const sc=SC[0],q=sc.cs[0];
      const blink=t=>sceneBlink(sc,q,t,actorState(sc,q,t,t));
      check(blink(11.265)>.95&&blink(11.62)===0,'blink rest interval');
      check(blink(11.265)>.95,'blink seek');
      play(line('tahan_tangis'));
      const held=read(.85);
      check(held.te>.63&&!held.tearFlow&&held.lipTension>.2,'retained tears');
      play(line('senyum_terpaksa'));
      const forced=read(.96);
      play(line('senang'));
      const smile=read(.96);
      check(Math.abs(forced.cheekBias)>.08&&smile.cheek>forced.cheek,'cheek timing');
      play(line('netral@1>senang@1.3>sedih'));
      const a=read(1.29999),b=read(1.30001);
      for(const k of ['cheek','op','sq','w','c'])check(Math.abs(a[k]-b[k])<.003,'cue '+k);
      play('4 | kafe | sore | A:senang:diam:bicara:ke_C, C:netral:diam:ke_A | sutradara:A:halus | | Gue bangga sama lo!');
      const s=SC[0],listener=s.cs[1],heard=dialogueScore(s,s.cs[0]).primary.heardAt+characterTemperament(listener.id).delay;
      const face=read(heard+.57,1);
      check(Number.isFinite(face.peerLookY)&&face.cheek>.15,'listener gaze and reaction');
      play('3 | kamar | siang | A:tenang:diam:depan:bicara | statis | | Mama bawa pulpen.');
      const speaker=SC[0].cs[0],beat=dialogueScore(SC[0],speaker).beats[0];
      let lag=0,round=0,closed=0;
      for(let i=15;i<83;i++){
        const u=i/100,t=beat.at+u*beat.duration,e=exv('tenang');
        applyScriptMouth(SC[0],speaker,t,e);
        lag=Math.max(lag,Math.abs(e.speechJaw-e.o));
        round=Math.max(round,e.speechRound-mouthSample(beat.mouth,u)[2]);
        if(e.o<.025)closed++;
      }
      check(lag>.01&&round>.01&&closed,'jaw, lip rounding and closure');
      const old=RM;
      try{RM=true;play(line('tahan_tangis'));check(!read(.85).cheekBias,'reduced motion')}finally{RM=old}
      return {lag,round,closed};
    });
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
