// Run with node tests/direction.cjs after installing Playwright and Chromium.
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
      function play(line){
        $('tx').value=line;
        check(load(),$('err').textContent);
        frame(.65);
      }
      const pair='A:tenang:diam:bicara:ke_D, D:netral:diam:ke_A';
      const line=(cast,text,cam='sutradara:A:halus',bg='kafe')=>
        '4 | '+bg+' | sore | '+cast+' | '+cam+' | | '+text;
      const cases=[['Lo udah makan?','question'],['Maaf, gue telat.','apology'],
        ['Gue bangga sama lo!','warm'],['Ternyata gue **lulus**.','reveal'],
        ['Jangan bohong!','conflict'],['Gue…','hesitate']];
      let frames=0,labels=[];
      for(const [text,kind] of cases){
        play(line(pair,text));
        const sc=SC[0],q=sc.cs[0],peer=sc.cs[1],score=dialogueScore(sc,q);
        check(storyBeat(sc)===kind,'intent '+kind);
        check(score.primary&&score.primary.tone===kind,'timing '+kind);
        const first=cameraFor(sc,1),end=cameraFor(sc,3.8);
        labels.push([first.shot,end.shot,end.focus]);
        if(['question','warm','apology'].includes(kind))check(end.focus==='D','listener '+kind);
        function snapshot(t){
          frame(t);frames++;
          const s=actorState(sc,peer,t,t),e=expressionFor(sc,peer,t,s);
          check([s.P.ht,e.lk,e.c,e.by].every(Number.isFinite),'invalid reaction');
          return JSON.stringify([cameraFor(sc,t),s.P,e]);
        }
        const times=[.1,.55,1,1.49,2.1,2.68,3.3,3.96],refs=times.map(snapshot);
        for(let i=times.length-1;i>=0;i--)check(snapshot(times[i])===refs[i],'seek '+kind);
      }
      play(line(pair,'Maaf.','statis'));
      check(!storyBeat(SC[0])&&!dialogueScore(SC[0],SC[0].cs[0]).primary,'static');
      const trio='A:tenang:diam:bicara:ke_D, B:netral:diam, D:tenang:diam';
      const response='A:tenang:diam, B:netral:diam, D:tenang:diam:bicara';
      play(line(trio,'Lo mau ikut?')+'\n'+line(response,'Boleh.','sutradara:D:halus'));
      const src=SC[0],next=SC[1];
      check(ensembleAttention(src,src.cs[1]).lag>ensembleAttention(src,src.cs[2]).lag,'rank');
      check(ensembleRecipient(next,next.cs[2]).id==='A','recipient');
      play(line(trio,'Lo mau ikut?')+'\n'+line(response+':ke_B','Boleh.','sutradara:D:halus'));
      check(ensembleRecipient(SC[1],SC[1].cs[2]).id==='B','explicit override');
      play(line(pair,'Lo mau ikut?')+'\n4 | kafe | sore | A:tenang:diam, D:netral:diam | sutradara:D:halus');
      const silent=SC[1],d=silent.cs[1];
      check(attentionFor(silent,d,.25).quietHold&&!attentionFor(silent,d,2).quietHold,'quiet');
      play(line(pair,'Tes.')+' | @tempo: 2x\n'+line(pair,'Tes.','statis','taman')+' | @freeze: 0.4\n'+line(pair,'Tes.'));
      const cuts=exportCuts(30,projectFrameCount(30));
      check(cuts[0]===60&&cuts[1]===192,'cut frames '+cuts);
      const spoken='Lo masih inget… janji kita waktu kecil?';
      play(line(pair,spoken));
      const root=SC[0],pages=captionPages(spoken,'shorts'),starts=captionStartTimes(root,pages);
      const score=dialogueScore(root,root.cs[0]);
      check(pages[0].words.at(-1).text==='inget…','ellipsis page');
      check(Math.abs(starts[1]-score.beats[1].at+.055)<.001,'spoken page '+starts);
      check(score.primary.tone==='question','last question');
      check(lineIntent('Jangan khawatir.')==='warm','comfort');
      check(lineIntent('Jangan bohong!')==='conflict','warning');
      const money='Cek HP dulu. Ada Rp50.000 buat ongkos. Jangan khawatir.';
      for(const pace of ['@tempo: 2x','@freeze: 0.8','@tempo: 0.5x']){
        play(line(pair,money)+' | '+pace);
        const sc=SC[0],ps=captionPages(money,'shorts'),ts=dialoguePages(sc,ps,sc.d);
        check(ts&&ts.length>=3,'number expansion');
        const times=ts.map(t=>sc.pace.output(t)).concat(sc.pace.duration);
        const minimum=Math.min(.48,(sc.pace.duration-sc.pace.hold)/ts.length);
        check(times.every((v,i)=>Number.isFinite(v)&&(!i||v-times[i-1]>=minimum-.001)),'spacing '+times);
      }
      play(line(pair,'Maaf. Gue bangga sama lo!'));
      const scene=SC[0],listener=scene.cs[1],beats=dialogueScore(scene,scene.cs[0]).beats;
      for(const [i,sign] of [[0,-1],[1,1]]){
        const t=beats[i].heardAt+characterTemperament(listener.id).delay+.54;
        const e={c:0,by:0,lookY:0,sq:0,cheek:0};
        heardReaction(scene,listener,actorState(scene,listener,t,t),t,e);
        check(e.c*sign>0,'response '+i);
      }
      play(line(pair,'Gue bangga sama lo.')+'\n4 | kafe | sore | A:tenang:diam, D:netral:diam | sutradara:D:halus');
      check(attentionFor(SC[1],SC[1].cs[1],.45).afterTone==='warm','quiet echo');
      play(line(pair,spoken,'statis'));
      check(!dialoguePages(SC[0],pages,4),'static caption override');
      return {frames,labels,cuts,starts};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
