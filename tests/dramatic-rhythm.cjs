// Run with node tests/dramatic-rhythm.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=684);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(rows){$('tx').value=rows.join('\n');check(load(),$('err').textContent)}
      const rows=info.examples,near=(a,b)=>Math.abs(a-b)<1e-7;
      play(rows);
      check(TOT===20&&projectFrameCount(30)===600,'duration');
      check(SC.map(s=>s.pace.arc.role).join('/')==='Pembuka/Klimaks/Penutup','roles');
      check(near(SoundEffects.events()[0].time,4.4),'notification');
      const msg=SC[1],p=phoneLensPlan(msg,msg.cs[0]);
      check(p&&near(p.hit,6.4)&&near(outputAt(msg,msg.s+6.4),9.4),'phone cue');
      check(near(cameraFor(msg,msg.pace.source(6.9)).z,cameraFor(msg,msg.pace.source(7.95)).z),'hold reaction');
      const ids=new Set();
      let samples=0;
      for(const [genre,word] of Object.entries({Drama:'Maaf',Horor:'Hantu',Komedi:'Bercanda',Romantis:'Cinta',Motivasi:'Bangkit',Aksi:'Awas'})){
        const line='4 | taman | pagi | A:tenang:diam:depan | sutradara';
        const hit=line.replace('tenang','tenang@2>kaget')+' | | '+word+'! | sfx:bel@2:25';
        const story=[line,line,hit,line,line];
        play(story);
        const s=SC[2],pace=s.pace;
        check(near(TOT,20)&&SC.every(a=>a.pace.arc.genre===genre),genre);
        check(SC[1].pace.arc.role==='Tegang'&&SC[3].pace.arc.role==='Reda','contrast');
        check(near(SoundEffects.events().find(x=>x.id==='bel').time,10)&&near(pace.source(2),2),'impact');
        check(pace.speed(1.4)<1&&pace.speed(2.6)<1,'breath');
        ids.add(pace.speed(1.4).toFixed(3));
        for(const a of SC){
          for(let i=0;i<=120;i++){
            let t=i/30,v=a.pace.speed(t),x=a.pace.source(t);
            check(v>.59&&v<1.41&&near(a.pace.output(x),t),'map '+genre+' '+i);
            samples++;
          }
        }
        let c=cameraFor(s,2),after=cameraFor(s,2.46);
        check(c.shot==='Reaksi klimaks'&&near(c.z,after.z)&&near(c.y,after.y),'portrait '+c.shot);
        for(const at of [10,2,16,10,19.7]){
          frame(at);check(!$('sv').querySelector('[transform*="NaN"],[d*="NaN"]'),'render');
        }
        if(genre!=='Drama')continue;
        const end=SC[4];
        check(cameraFor(end,1).z>cameraFor(end,3.6).z,'ending retreat');
        for(let i=0;i<=120;i++){
          const t=i/30,view=cameraFor(s,t),q=s.cs[0],a=actorState(s,q,t,s.s+t);
          const x=180+(a.head[0]-view.x)*view.z,y=320+(a.head[1]-view.y)*view.z;
          const r=headEnvelope(q,a.scale)*view.z;
          check(x-r>=0&&x+r<=360&&y-r>=0&&y+r<=640,'portrait bounds '+t);
        }
        play([line,hit.replace('kaget','sedih').replace('bel@2','bel@1'),hit,line]);
        check(SC[2].pace.arc.hit===2&&SC[1].pace.arc.hit===null,'pick strongest');
        play([line+' | | Halo | @tema: Awal',hit,line]);frame(1);
        check(near(TOT,14.2)&&near(SoundEffects.events().find(x=>x.id==='bel').time,8.2)&&
          getComputedStyle($('caption-group')).display==='none','intro');
        for(const middle of [hit+' | @tempo: normal',hit+' | @freeze: 0.3',hit.replace('sutradara','statis'),
            hit.replace('sutradara','sutradara:A:halus'),line,line.replace('diam:depan','jalan@2>berdiri@2')]){
          play([line,middle,line]);check(!SC.some(a=>a.pace.arc),'fallback '+middle);
        }
        RM=true;play(story);check(!SC.some(a=>a.pace.arc),'reduced');RM=false;
      }
      check(ids.size===6,'genre differences');
      return {samples,genres:ids.size};
    },guide.dramaticRhythm);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
