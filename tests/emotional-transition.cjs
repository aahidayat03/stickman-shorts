// Run with node tests/emotional-transition.cjs after installing Playwright and Chromium.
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
        check(load(),$('err').textContent);
      };
      const line=(mood,id='A')=>'7 | kamar | malam | '+id+':'+mood+':diam:depan | statis';
      const sample=(t,i=0,sc=SC[0])=>{
        const q=sc.cs[i],s=actorState(sc,q,t,sc.s+t),e=expressionFor(sc,q,t,s);
        return {p:s.P,e,v:s.emotionFlow};
      };
      const sequence='senang@1.3>kaget@3.5>sedih';
      play(line(sequence));
      const q=SC[0].cs[0];
      check(!sample(.85).v&&sample(1.24).v.prep>.7,'anticipation');
      check(exAt(q,1.299).op===exAt(q,.8).op,'no early shock');
      check(sample(1.6).v.hold>.8&&breathAt(q,2).depth<.6,'held breath');
      check(sample(3.8).v.carry>0&&sample(4.4).v.drop>.65,'momentum');
      check(sample(5.93).v===null||sample(5.93).v.drop<.12,'settle');
      const snap=t=>JSON.stringify(sample(t));
      const times=[1.23,1.42,3.78,4.12,5.26,6.12],refs=times.map(snap);
      for(let i=refs.length-1;i>=0;i--)check(refs[i]===snap(times[i]),'seek '+i);
      for(const at of [1.3,3.5]){
        const a=sample(at-.00001),b=sample(at+.00001);
        for(const k of ['cheek','c','op','by'])check(Math.abs(a.e[k]-b.e[k])<.01,'join '+at+' '+k);
      }
      RM=true;check(!sample(1.6).v,'reduced motion');RM=false;
      play(line('senang+sedih'));
      const mixed=exAt(SC[0].cs[0],1);
      check(mixed.c>0&&mixed.te>0,'mixed');
      play(line('tenang@1>kaget@1.18>sedih'));
      for(const k of ['cheek','op','c','te']){
        const f=t=>exAt(SC[0].cs[0],t)[k];
        check(Math.abs(f(1.17999)-f(1.18001))<.001,'interrupted '+k);
      }
      const pair='4 | kafe | sore | A:tenang@1>kaget:diam:bicara:ke_B, B:netral:diam:ke_A | statis | | Serius?';
      play(pair);
      check(!sample(1.1,1).v&&sample(1.9,1).v.echo>.65,'listener delay');
      play(pair.replace('B:netral','B:marah'));
      check(!sample(1.9,1).v,'authored listener');
      play(line('kaget')+'\n'+line('tenang'));
      check(sample(.95,0,SC[1]).v.release>.65,'scene recovery');
      play(line('senang@1>kaget').replace('diam:depan','lihat_hp'));
      check(!sample(1.2).v,'task protection');
      let frames=0;
      for(const id of Object.keys(CH)){
        play(line(sequence,id));
        for(const t of [1.24,1.63,4.2,5.92]){
          frame(t);
          const r=RC[id+'F'];
          check(!/NaN|Infinity/.test(r.g.outerHTML),id+' '+t);
          frames++;
        }
      }
      return {actors:Object.keys(CH).length,frames};
    });
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
