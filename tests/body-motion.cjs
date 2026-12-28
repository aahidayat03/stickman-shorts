// Run with node tests/body-motion.cjs after installing Playwright and Chromium.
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
      const still='3 | kamar | siang | A:tenang:diam:depan | statis';
      play(still+'\n'+still);
      const habit=(s,t)=>{
        const p=MF();signaturePose(s.cs[0],p,t,null);
        return p.s1;
      };
      check(Math.abs(habit(SC[0],1.25)-habit(SC[1],1.25))>12,'repeated idle');
      const original=habit(SC[1],1.25);
      play(still.replace('3 |','6 |'));
      check(original===habit(SC[0],4.25),'idle clock');
      let hits=0;
      for(const sound of ['ketuk_pintu','petir','klakson_motor','klakson_mobil']){
        const line=still+' | | | sfx:'+sound+'@1:70';
        play(line);
        const motion=t=>{
          const p=MF();soundReflex(SC[0],SC[0].cs[0],t,p);return p.shrug;
        };
        const reaction=motion(1.27);
        check(reaction>.5&&motion(.95)===0&&motion(2.3)===0&&motion(1.27)===reaction,sound);
        $('sfxEnabled').checked=false;check(!motion(1.27),'mute');$('sfxEnabled').checked=true;
        RM=true;check(!motion(1.27),'reduce');RM=false;
        play(line.replace('diam:depan','diam:hp:depan'));
        check(!motion(1.27),'prop');
        hits++;
      }
      let contacts=0,maxSlide=0;
      for(const id of ['A','J','Q1'])for(const move of ['jalan','lari'])for(const view of ['kanan','depan']){
        play('3 | taman | sore | '+id+':tenang:'+move+':'+view+' | statis');
        const sc=SC[0],q=sc.cs[0],last=[];
        for(let i=0;i<=180;i++){
          const t=i/60,s=actorState(sc,q,t,t),p=s.P,g=q.v&&frontSkeleton(id,p);
          for(let j=0;j<2;j++){
            const a=g?g['A'+(j+1)]:groundLeg(p,j);
            const x=s.x+a[0]*(q.v?1:s.dir)*s.scale,y=s.y+(a[1]+crouchSole(q.v))*s.scale-BG[sc.bg].g-s.groundDepth;
            const on=Math.abs(y)<.03;
            if(on&&last[j]?.on){maxSlide=Math.max(maxSlide,Math.abs(x-last[j].x));contacts++}
            last[j]={x,on};
          }
        }
      }
      check(contacts>1000&&maxSlide<.005,'slide '+maxSlide);
      return {contacts,maxSlide,hits};
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
