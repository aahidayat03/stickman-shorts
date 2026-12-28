// Run with node tests/ground-footsteps.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      const info=guide.groundFootsteps;
      check(info.version===1209,'guide');
      const lines=info.examples;
      start(lines.join('\n'));
      const paths=t=>{
        frame(t);
        const layer=$('weather-contact');
        if(!layer||layer.style.display==='none')return [];
        return [...layer.children].filter(n=>+n.getAttribute('opacity')>0).map(n=>n.outerHTML);
      };
      const hits=sc=>{
        const result=new Map(),q=sc.cs[0];
        for(let i=0;i<=sc.d*30;i++){
          const t=i/30;
          stepImpacts(sc,q,t,.61,(h,age)=>{
            check(age>=0&&age<.61,'age');
            if(result.has(h.at))check(result.get(h.at)===h,'moving origin');
            result.set(h.at,h);
          });
        }
        return [...result.values()];
      };
      const series=SC.map(hits);
      check(series[1].length>series[0].length&&series[0].length>=3,'cadence');
      for(const [i,steps] of series.entries()){
        const sc=SC[i],q=sc.cs[0];
        for(const h of steps){
          const s=actorState(sc,q,h.at,sc.s+h.at),foot=routeFootPoint(s,h.side);
          check(Math.abs(h.x-foot.x)<.1&&Math.abs(h.y-foot.y-crouchSole(false)*s.scale)<.1,'sole '+h.at);
        }
      }
      const run=SC[1],runner=run.cs[0];
      for(let i=0;i<=90;i++){
        const t=i/30,c=cameraFor(run,t),state=actorState(run,runner,t,run.s+t);
        const x=180+(state.x-c.x)*c.z,y=320+(state.footY-c.y)*c.z;
        check(x>12&&x<348&&y<620,'runner off screen '+t+' '+x+' '+y);
      }
      const kinds=['water','water','snow','dust'];
      const times=series.map((events,i)=>SC[i].s+events[1].at+.08);
      const refs=times.map((t,i)=>{
        const str=paths(t).join('');
        check(str.includes('data-contact="'+kinds[i]+'"')&&!/NaN|Infinity/.test(str),'material '+i);
        return str;
      });
      for(let i=3;i>=0;i--)check(paths(times[i]).join('')===refs[i],'seek '+i);
      const wind=(flow)=>{
        const out=[];
        paintStepPaths(out,SC[3],times[3]-SC[3].s,{flow},'dust',1);
        return out.map(v=>v.d).join('');
      };
      check(wind(-1)!==wind(1),'wind drift');
      const saved=RM,lite=LITE;
      try{
        RM=true;check(!paths(times[0]).length,'reduced motion');
        RM=false;LITE=true;check(paths(times[0]).length<pathsCount(refs[0]),'lite');
      }finally{RM=saved;LITE=lite}
      function pathsCount(s){return (s.match(/data-contact/g)||[]).length}
      start(lines[2]+'\n3 | taman | siang,salju | D:senang:diam | statis');
      check(paths(3.1).length&&!paths(4.8).length,'settle and fade');
      start(lines[2]+'\n3 | kamar | siang | D:senang:diam | statis');
      check(!paths(3.1).length,'location');
      start(lines[0].replace('malam,hujan','siang'));
      check(!paths(1.34).length,'dry');
      start(lines[0].replace('kanan','depan'));
      const front=hits(SC[0]);
      check(front.length>=3&&new Set(front.map(h=>h.side)).size===2,'front');
      check(!paths(.01).length,'no phantom initial step');
      return {contacts:series.map(a=>a.length),front:front.length};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
