// Run with node tests/micro-expression.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=676);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      const line=(id,face,view='depan',action='diam')=>'3 | kamar | malam | '+id+':'+face+':'+action+':'+view+' | statis';
      function sample(i,t){
        const sc=SC[i],q=sc.cs[0],state=actorState(sc,q,t,sc.s+t);
        return expressionFor(sc,q,t,state);
      }
      function onset(q){return affectTracks.get(q).segments[0].micro.first}
      play(info.examples);
      function snap(i){
        const q=SC[i].cs[0],t=onset(q)+.32;
        frame(outputAt(SC[i],SC[i].s+t));
        const r=RC[q.id+(q.v?'F':'')];
        return JSON.stringify([sample(i,t),r.jawCrease.outerHTML,r.mouthGroup.firstChild.outerHTML]);
      }
      const refs=SC.map((_,i)=>snap(i));
      for(let i=refs.length-1;i>=0;i--)check(refs[i]===snap(i),'seek '+i);
      const beat=(i,dt)=>sample(i,onset(SC[i].cs[0])+dt);
      check(microExpressionAt(SC[1].cs[0],onset(SC[1].cs[0])+.33).kind==='mask','history');
      check(beat(5,.33).microJaw>.2,'jaw');
      check(beat(6,.33).microLip*beat(6,.42).microLip<0,'tremor');
      check(beat(3,.22).microLid>0,'lower lid');
      const speaker=beat(8,.34);
      check(speaker.microBrow&&!speaker.microJaw&&!speaker.microLip,'speech');
      check(expressiveBlink(.09,.24,.064)===1&&expressiveBlink(.24,.24,.064)===0,'held blink');
      play([line('A','gugup')]);
      const q=SC[0].cs[0],t=onset(q)+.071,state=actorState(SC[0],q,t,t);
      const face=sample(0,t),copy={...face};
      applyMicroExpression(q,t,state,copy);
      check(copy.lk!==face.lk||copy.lookY!==face.lookY,'gaze');
      check(!microExpressionAt(q,.3)&&!microExpressionAt(q,2.65),'quiet');
      RM=true;check(!microExpressionAt(q,t),'reduced');RM=false;
      LITE=true;check(!microExpressionAt(q,t),'lite');LITE=false;
      play([line('A','curiga','depan:pasif'),line('B','curiga','depan','membaca_hp')]);
      check(SC.every(sc=>!microExpressionAt(sc.cs[0],1.41)),'passive and prop');
      play([line('A','curiga@1.28>sedih')]);
      check(!sample(0,1.2801).microBrow,'cue interruption');
      const ids=Object.keys(CH),views=['depan','hadap_kanan',...Object.keys(CHARACTER_VIEWS)];
      let frames=0;
      const timing=new Set();
      for(const id of ids){
        play(views.map((view,i)=>line(id,i%2?'gugup':'curiga',view)));
        SC.forEach((sc,i)=>{
          const actor=sc.cs[0],span=affectTracks.get(actor).segments[0].micro;
          const dt=span.first+.17;
          timing.add(span.first);
          const local=dt;
          frame(outputAt(sc,sc.s+local));
          const r=RC[id+(actor.v?'F':'')];
          check(!/NaN|Infinity/.test(r.g.outerHTML),id+' '+views[i]);
          if(views[i]!=='belakang'){
            const e=sample(i,local);check(e.microBrow,id+" missing "+views[i]+" "+JSON.stringify([span.at,sc.s,local,actor.stage.viewTurn?.duration,turnEnd(actor.stage.turn),microExpressionAt(actor,local)]));
            check(Math.abs(e.microBrow[0]-e.microBrow[1])>.23,id+' independent brows '+views[i]);
          }
          frames++;
        });
      }
      check(timing.size>5,'timing diversity');
      return {actors:ids.length,views:views.length,frames,shots:refs.length};
    },guide.microExpression);
    console.log(report);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
