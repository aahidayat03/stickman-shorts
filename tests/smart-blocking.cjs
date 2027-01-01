// Run with node tests/smart-blocking.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=681);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      check(info.version>=1619,'guide');
      const lines=info.examples;
      const actor=(i,id)=>SC[i].cs.find(q=>q.id===id);
      let samples=0;
      function audit(sc,steps){
        for(let i=0;i<=steps;i++){
          const t=sc.d*i/steps;
          sc.cs.forEach((q,j)=>{
            const pt=navAt(q,t);
            check(!q.stage.nav.blocked,'blocked '+q.id);
            check([pt.x,pt.z].every(Number.isFinite),'point');
            for(const solid of sc.solids){
              const obstacle=expandRect(solid,actorClearance(q),actorDepthRadius(q));
              check(!rectContains(obstacle,pt),'contact '+solid.id+' '+q.id+' '+t);
            }
            for(const peer of sc.cs.slice(0,j)){
              const other=navAt(peer,t);
              check(Math.abs(pt.x-other.x)>=actorClearance(q)+actorClearance(peer)||
                Math.abs(pt.z-other.z)>=actorDepthRadius(q)+actorDepthRadius(peer),'collision '+q.id+' '+peer.id);
            }
            samples++;
          });
        }
      }
      function snap(i,t){
        const sc=SC[i];
        frame(outputAt(sc,sc.s+t));
        return JSON.stringify(sc.cs.map(q=>{
          const s=actorState(sc,q,t,sc.s+t),e=expressionFor(sc,q,t,s);
          check(!/NaN|Infinity/.test(RC[q.id+(q.v?'F':'')].g.outerHTML),'rig '+i+q.id);
          return [s.x,s.y,s.P.ht,e.lk,s.P.yaw,s.groundDepth];
        }));
      }
      play(lines);
      SC.forEach(sc=>audit(sc,120));
      const before=SC.flatMap((sc,i)=>[.1,.85,1.7,3.75,4.99].map(t=>[i,t,snap(i,t)]));
      for(const [i,t,data] of before.reverse())check(snap(i,t)===data,'seek '+i);
      const a=actor(0,'A'),b=actor(0,'B');
      check(a.stage.x0<0&&a.stage.x1<b.stage.x1&&a.stage.blocking==='whisper','arrival');
      check(a.stage.arrive<4.8&&motionSample(a,4.9).speed===0,'stop');
      check(a.stage.nav.points.length>2&&actorGroundDepth(a,5)>0,'cafe detour');
      check(blockingAttention(SC[0],b,4).look<0&&blockingAttention(SC[0],a,4).look>0,'meeting');
      check(actor(3,'A').stage.x1<0&&actor(3,'B').stage.watchExit==='A','exit');
      check(blockingAttention(SC[3],actor(3,'B'),5).eyes===0,'release');
      for(const i of [1,2,3,5])for(const id of ['A','B']){
        const prev=navAt(actor(i-1,id),5),curr=navAt(actor(i,id),0);
        check(Math.hypot(prev.x-curr.x,prev.z-curr.z)<.01,'continuity '+i+id);
      }
      check(SC[5].cs.every(q=>!q.stage.move)&&actor(5,'C').stage.x1>actor(5,'A').stage.x1&&
        actor(5,'C').stage.x1<actor(5,'B').stage.x1,'fill gap');
      for(const side of ['kiri','kanan']){
        const anchor='4 | taman | sore | B:tenang:diam:depan | luas';
        const entry='4 | taman | sore | B:tenang:diam:depan, A:tenang:jalan:masuk_'+side+':ke_B | sutradara';
        play([anchor,entry]);
        const waiting=actor(1,'B'),incoming=actor(1,'A');
        check(waiting.stage.x1===actor(0,'B').stage.x1&&!waiting.stage.move,'fixed listener');
        check((incoming.stage.x1<waiting.stage.x1)===(side==='kiri'),'anchored arrival');
        audit(SC[1],90);
      }
      play([lines[0].replace(':ke_B',''),lines[1]]);
      check(actor(0,'A').stage.arrivalPeer==='B','next scene address');
      play([lines[0].replace(':ke_B','')]);
      check(!actor(0,'A').stage.arrivalPeer,'no inferred target');
      play([lines[0].replace('tenang:diam:depan','melirik_kanan:diam:depan')]);
      check(!blockingAttention(SC[0],actor(0,'B'),3),'manual gaze');
      play([lines[0].replace('tenang:diam:depan','tenang:duduk:pakai_kursi_makan')]);
      check(actor(0,'B').stage.support&&!actor(0,'A').stage.arrivalPeer,'chair priority');
      const group=(ids)=>'4 | taman | sore | '+ids.map(id=>id+':tenang:diam:depan'+(id==='A'?':bicara:ke_B':'')).join(', ')+' | sutradara | | Kumpul dulu.';
      const ids=Object.keys(CH);
      for(let k=0;k<ids.length;k+=5){
        const names=ids.slice(k,k+5);
        play([group(names),group(names.slice().reverse())]);
        check(new Set(SC[0].cs.map(q=>actorGroundDepth(q,2))).size>1,'stagger '+k);
        for(const id of names)check(actor(0,id).stage.x1===actor(1,id).stage.x0&&
          actor(0,id).stage.x1===actor(1,id).stage.x1,'reorder '+id);
        SC.forEach(sc=>audit(sc,10));
        snap(0,2);snap(1,2);
      }
      const duo=(text,face='tenang')=>'4 | taman | sore | A:'+face+':diam:depan:bicara:ke_B, B:tenang:diam:depan | sutradara | | '+text;
      function spacing(line){play([line]);return actor(0,'B').stage.x1-actor(0,'A').stage.x1}
      const near=spacing(duo('Rahasia ya.')),comfort=spacing(duo('Tenang aja.')),far=spacing(duo('Mundur!','marah'));
      check(near<comfort&&comfort<far,'distance '+[near,comfort,far]);
      for(const side of ['kiri','kanan'])for(const action of ['jalan','lari']){
        const row=lines[0].replace('jalan:masuk_kiri',action+':masuk_'+side);
        play([row]);
        check((actor(0,'A').stage.x1<actor(0,'B').stage.x1)===(side==='kiri'),'edge '+side);
        audit(SC[0],120);
      }
      play([duo('Rahasia ya.').replace('sutradara','statis')]);check(!actor(0,'A').stage.blocking,'manual');
      RM=true;play([lines[0]]);check(!actor(0,'A').stage.arrivalPeer,'reduced');RM=false;
      LITE=true;play([lines[0]]);check(!actor(0,'A').stage.arrivalPeer,'lite');LITE=false;
      return {samples,actors:ids.length,seeks:before.length,near,comfort,far};
    },guide.smartBlocking);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
