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
      return {frames,labels,cuts};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
