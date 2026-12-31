// Run with node tests/social-intelligence.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=677);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      play(info.examples);
      function sample(sc,q,t){
        const s=actorState(sc,q,t,sc.s+t), e=expressionFor(sc,q,t,s);
        const v=socialResponse(sc,q,t,s.attention);
        return {v,e,s};
      }
      function snap(i,t){
        const sc=SC[i];
        frame(outputAt(sc,sc.s+t));
        return sc.cs.map(q=>{
          const {v,e,s}=sample(sc,q,t),r=RC[q.id+(q.v?'F':'')];
          check(!/NaN|Infinity/.test(r.g.outerHTML),'invalid SVG '+i+q.id);
          const values=[e.lk,e.lookY,s.P.ht,s.P.shrug||0,s.heldPlan?.phone?.lower||0];
          if(v)values.push(v.lean,v.guard,v.glance,v.warm,v.concern);
          check(values.every(Number.isFinite),'invalid state '+i+q.id+JSON.stringify(values));
          return values;
        });
      }
      const frames=SC.flatMap((sc,i)=>[.05,.48,1.45,2.09,2.95].map(t=>[i,t,JSON.stringify(snap(i,t))]));
      for(const [i,t,data] of frames.reverse())check(JSON.stringify(snap(i,t))===data,'seek '+i+' '+t);
      const at=(i,j,t=1.45)=>sample(SC[i],SC[i].cs[j],t).v;
      check(at(0,1).concern>0&&at(0,1).lean>0,'sympathy');
      check(at(1,0,.8).relief>0,'turn');
      check(at(3,0).lean<0&&at(4,0).guard>0,'guard persists');
      const row=(i,j)=>socialTracks.get(SC[i].cs[j]).row;
      check(row(4,0).keys[0].start[2]>0&&row(5,2).keys[0].start.every(x=>x===0),'pair isolation');
      check(at(8,0).warm>at(8,1).warm&&at(8,1).glance>0&&!at(8,0).glance,'group');
      const reader=SC[5].cs[2],times={};
      for(let i=0;i<90;i++){
        const t=i/30,c=readerCall(reader,t);
        if(c)for(const k of ['eyes','head','lower'])if(c[k]>0)times[k]??=t;
      }
      check(times.eyes<times.head&&times.head<times.lower,'call order');
      const {s,e}=sample(SC[5],reader,1.45);
      check(s.heldPlan.phone.lower>.2&&e.nearFocus<.1&&!readerCall(reader,2.99)?.eyes,'call release');
      RM=true;check(!at(0,1)&&!readerCall(reader,1.45),'reduced');RM=false;
      LITE=true;check(!at(0,1)&&!readerCall(reader,1.45),'lite');LITE=false;
      for(const mode of ['netral:diam:depan:pasif','melirik_kiri:diam:depan','tenang:mengetik_hp:hp:depan']){
        play(['3 | kafe | sore | A:sedih:diam:depan:bicara:ke_B, B:'+mode+' | luas']);
        check(!at(0,1)&&!readerCall(SC[0].cs[1],1.45),mode);
      }
      play(['4 | kafe | sore | A:senang@1.5>marah:diam:depan:bicara:ke_B, B:netral:diam:depan | luas']);
      check(row(0,1).keys.length===2&&at(0,1,1).guard===0&&at(0,1,3).guard>0,'emotion cues');
      const duo='3 | kafe | sore | A:sedih:diam:bicara, B:netral:diam';
      play([duo+' | luas']);
      check(at(0,1).concern>0,'implicit duo in profile');
      snap(0,1.5);
      play([duo+', C:netral:diam | luas']);
      check(!at(0,1)&&!at(0,2),'ambiguous group');
      play([duo+':bicara | luas']);
      check(!at(0,1)&&!at(0,0),'two speakers');
      play([duo.replace('netral','senang')+' | luas']);
      check(at(0,1).neutral===0,'preserve authored smile');
      const read='3 | kafe | sore | A:sedih:diam:bicara:ke_B, B:tenang:membaca_hp:hp:depan | luas';
      play([read,read]);
      check(readerCall(SC[0].cs[1],1.5)?.eyes>0&&!readerCall(SC[1].cs[1],1.5),'no repeated call');
      play([read.replace(':ke_B','')]);
      check(!readerCall(SC[0].cs[1],1.5),'reading without a call');
      const ids=Object.keys(CH);
      for(const id of ids){
        const speaker=id==='A'?'B':'A';
        play(['3 | kamar | malam | '+speaker+':senang:diam:depan:bicara:ke_'+id+', '+id+':netral:diam:depan | luas']);
        snap(0,1.45);
        check(at(0,1)?.warm>0,'listener '+id);
      }
      return {actors:ids.length,frames:frames.length,times};
    },guide.socialIntelligence);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
