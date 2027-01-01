// Run with node tests/master-characters.cjs after installing Playwright and Chromium.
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
    const result=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function start(rows){
        $('tx').value=rows.join('\n');
        check(load(),$('err').textContent);
      }
      const ids=Object.keys(CH);
      check(ids.length===40&&ids.every(id=>guide.characterCatalog.some(c=>c.id===id)),'cast');
      let poses=0,drinks=0,voices=0,locks=0,maxLip=0;
      start(guide.masterAudit1.examples);
      check(SC[1].cs[0].stage.turn.reversal,'guide reversal');
      const duration=SC[1].cs[0].stage.turn.duration;
      start(guide.masterAudit1.examples.map(s=>s.replace(':koper_kecil','')));
      check(SC[1].cs[0].stage.turn.duration<duration,'load timing');
      start(guide.masterAudit1.examples.map((s,i)=>i===1?s.replace(/^3/,'1'):s));
      const short=SC[1].cs[0].stage;
      check(short.reversal.moveFits&&short.move&&short.turn.duration+.045+.31<=SC[1].d,'short exit');
      for(const id of ids){
        const peer=id==='B'?'A':'B';
        const fail=label=>id+' '+label;
        start([
          '4 | taman | siang,angin_kencang,angin_kiri | '+id+':curiga:lihat_hp | statis',
          '4 | taman | siang,angin_sedang,angin_kanan | '+id+':tenang:minum:gelas:depan | statis',
          '4 | taman | siang | '+id+':lelah@2>senang:diam:depan:bicara:ke_'+peer+', '+peer+':tenang:diam:depan | luas | | Gue... akhirnya **lulus**!'
        ]);
        function snap(i,t){
          const sc=SC[i],q=sc.cs[0];
          frame(outputAt(sc,sc.s+t));
          const r=RC[id+(q.v?'F':'')],s=actorState(sc,q,t,sc.s+t),e=expressionFor(sc,q,t,s);
          const values=[s.x,s.y,e.lk,e.lookY,e.pu,e.blink,e.o,s.P.ht];
          check(values.every(Number.isFinite),fail('face '+i));
          const neck=r.nk;
          check(neck&&r.footwear?.length===2,fail('neck / shoes'));
          const parts=[neck,r.hg,...r.footwear.map(f=>f.shape)];
          if(r.hairFringe&&r.hairTexture){
            check(r.hairFringe.getAttribute('transform')===r.hairTexture.getAttribute('transform'),fail('hair projection'));
            parts.push(r.hairFringe,r.hairTexture);locks++;
          }
          for(const node of parts){
            const m=node.getCTM();
            check(m&&[m.a,m.b,m.c,m.d,m.e,m.f].every(Number.isFinite),fail('matrix'));
            check(!/NaN|Infinity/.test(node.getAttribute('d')||''),fail('path'));
            values.push(node.getAttribute('d'),node.getAttribute('transform'));
          }
          for(const f of r.footwear)check(f.shape.getBBox().width>0,fail('shoe'));
          if(i===1){
            const p=s.heldPlan;
            check(p?.contact,fail('contact '+t));
            const gap=Math.hypot(p.rim.x-p.lip.x,p.rim.y-p.lip.y);
            check(gap<.1,fail('lip '+gap));
            maxLip=Math.max(gap,maxLip);drinks++;
          }
          if(i===2){
            const listener=sc.cs[1],state=actorState(sc,listener,t,sc.s+t);
            const response=expressionFor(sc,listener,t,state);
            check([response.lk,response.lookY,response.o].every(Number.isFinite),fail('listener'));
            values.push(response.lk,response.lookY,response.o);voices++;
          }
          poses++;
          return JSON.stringify(values);
        }
        const points=[[0,.8],[0,2.6],[1,1.34],[1,1.73],[2,.74],[2,2.65]];
        const saved=points.map(([i,t])=>snap(i,t));
        for(let j=points.length-1;j>=0;j--)check(saved[j]===snap(...points[j]),fail('seek '+j));
      }
      return {cast:ids.length,poses,drinks,voices,locks,maxLip};
    },guide);
    console.log(result);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
