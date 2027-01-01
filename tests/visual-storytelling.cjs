// Run with node tests/visual-storytelling.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=683);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(rows){$('tx').value=rows.join('\n');check(load(),$('err').textContent)}
      const rows=info.examples,desk=$('visual-desk'),wash=$('visual-tint');
      function show(i,t){
        const s=SC[i];frame(outputAt(s,s.s+t));
        return [desk.dataset.topic,desk.dataset.role,desk.getAttribute('transform'),wash.getAttribute('opacity'),$('cam').getAttribute('transform')];
      }
      play(rows);
      const [intro,msg,end]=SC;
      check(show(0,2)[1]==='petunjuk'&&desk.dataset.topic==='kerja','CV');
      const initial=show(0,2);
      check(+initial[3]===0,'spoiler');
      const actor=intro.cs[0],state=actorState(intro,actor,2,2);
      check(Math.abs(state.P.s1)<25&&expressionFor(intro,actor,2,state).lk<-.6,'look to desk');
      const timing=phoneLensPlan(msg,msg.cs[0]);
      check(timing,'message shot');
      const read=show(1,(timing.start+timing.span+timing.turn)/2);
      check(read[1]==='pesan'&&+read[3]===0&&$('message-insert').getAttribute('display')==='inline','read before reaction');
      check(show(1,8)[3]>0&&wash.getAttribute('fill')==='#223d73','cool');
      const last=show(2,2);
      check(last[1]==='gema'&&last[2]===initial[2]&&cameraFor(end,1).z>cameraFor(end,3).z,'retreat');
      check(JSON.stringify(show(0,2))===JSON.stringify(initial),'reverse seek');
      for(const [topic,text] of [['ujian','Selamat, kamu lulus ujian.'],['tagihan','Tagihan sudah lunas.']]){
        play(rows.map(x=>x.replace('sedih','lega').replace(/Maaf,.*/,text)));
        show(2,2);
        check(desk.dataset.topic===topic&&wash.getAttribute('fill')==='#ffc058','warm '+topic);
        check(cameraFor(SC[2],3).z>cameraFor(SC[2],1).z,'push in');
      }
      for(const line of [rows[1].replace('lamaran kerja','pencalonan'),rows[1].replace('lamaran kerja','tagihan ujian'),
         rows[1].replace('6.4','2.2'),rows[1].replace('sutradara','statis'),rows[1].replace('kamar','kafe'),
         rows[1].replace('sutradara | |','sutradara | meja_kopi:tengah:sedang |')]){
        play([line]);show(0,2);
        check(!visualPlan(SC[0])&&desk.getAttribute('display')==='none'&&+wash.getAttribute('opacity')===0,line);
      }
      play([rows[0].replace('A:','B:'),rows[1],rows[2].replace('kamar','kafe')]);
      check(!visualPlan(SC[0])&&!visualPlan(SC[2]),'continuity boundary');
      play(rows);RM=true;check(!visualBeat(SC[1],8),'reduced');RM=false;
      LITE=true;check(!visualBeat(SC[1],8),'lite');LITE=false;
      for(const id of Object.keys(CH)){
        play(rows.map(x=>x.replace('A:',id+':').replace('A.hp=',id+'.hp=')));
        check(SC.every(s=>visualPlan(s)),id);
        for(const [i,t] of [[0,2],[1,8],[2,2]]){
          const s=SC[i],a=s.cs[0],c=cameraFor(s,t),v=actorState(s,a,t,s.s+t);
          const x=180+(v.head[0]-c.x)*c.z,y=320+(v.head[1]-c.y)*c.z;
          check(x>0&&x<360&&y>0&&y<640,id+' frame '+i);
          show(i,t);
        }
      }
      return {actors:Object.keys(CH).length,topics:3};
    },guide.visualStorytelling);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
