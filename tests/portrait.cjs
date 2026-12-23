// Run with node tests/portrait.cjs after installing Playwright and Chromium.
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
      const expression=(q,t)=>expressionFor(SC[0],q,t,actorState(SC[0],q,t,t));
      const stats={echo:0,tear:0,links:0,frames:0};
      play('5 | taman | siang | D:tenang@1>kaget@2.2>lega:diam:depan | reaksi:D:halus');
      let q=SC[0].cs[0];
      check(actingEnvelope(q,.99).startle===0,'early cue');
      check(actingEnvelope(q,1.18).startle>.35,'startle');
      check(actingEnvelope(q,2.55).release>.4&&actingEnvelope(q,3.1).exhale>.4,'release');
      check(expression(q,2.55).blink>.25,'release blink');
      play('5 | taman | siang | D:sedih:diam:bicara:ke_A, A:netral:diam:ke_D | statis | | Gue masih belum bisa cerita.');
      q=SC[0].cs[1];
      for(let i=1;i<38;i++){
        const t=i/24,s=actorState(SC[0],q,t,t),e=exAt(q,t);
        e.lookY=0;
        const curve=e.c;
        partnerEcho(q,s,t,e);
        if(e.c<curve-.01)stats.echo++;
        if(t<.17)check(e.c===curve,'premature echo');
      }
      check(stats.echo>0,'no listener response');
      play('5 | kamar | malam | A:sedih~kuat:diam:depan | statis');
      q=SC[0].cs[0];
      check(expression(q,.93).lipTension>0,'lip tension');
      const sample=t=>{
        frame(t);stats.frames++;
        const r=RC.AF;
        check(!r.g.querySelector('[d*="NaN"],[transform*="NaN"],[opacity*="NaN"]'),'bad geometry '+t+' '+r.g.querySelector('[d*=NaN],[transform*=NaN],[opacity*=NaN]')?.outerHTML.slice(0,320));
        const flow=r.tearTracks.map((n,i)=>{
          check(n.getAttribute('transform')===r.eyeLights[i].getAttribute('transform'),'tear projection');
          if(n.style.display!=='none'&&Number(n.dataset.tearFlow)>.45)stats.tear++;
          return n.style.display==='none'?'':n.outerHTML;
        });
        check(r.clothLight.shadow&&r.clothLight.fan,'cloth layers');
        return JSON.stringify([flow,r.eyeLights.map(n=>n.outerHTML),r.clothLight.shadow.outerHTML]);
      };
      const times=Array.from({length:42},(_,i)=>.05+i*.101),frames=times.map(sample);
      for(let i=times.length-1;i>=0;i--)check(sample(times[i])===frames[i],'seek '+times[i]);
      check(stats.tear>0,'no tear');
      play('5 | taman | siang | A:sedih~halus:diam:depan | statis');
      frame(1.8);
      check(RC.AF.tearTracks.every(n=>n.style.display==='none'),'tear leaked');
      play('5 | taman | siang,angin_kencang | R1:tenang:menoleh | statis');
      let maxLag=0;
      for(const t of times){
        frame(t);stats.frames++;
        const r=RC.R1;
        let x=+r.ponyTie.getAttribute('cx'),y=+r.ponyTie.getAttribute('cy');
        r.plait.forEach((n,i)=>{
          const px=+n.getAttribute('cx')-(i%2?1:-1)*.76,py=+n.getAttribute('cy');
          check(Math.abs(Math.hypot(px-x,py-y)-6)<.01,'braid gap '+i);
          x=px;y=py;stats.links++;
        });
        maxLag=Math.max(maxLag,Math.abs(r.plait[0].dataset.linkAngle-r.plait[5].dataset.linkAngle));
      }
      check(maxLag>1,'rigid braid');
      play('6 | taman | siang | D:netral:diam:depan | statis');
      q=SC[0].cs[0];
      const gaze=Array.from({length:150},(_,i)=>expression(q,i/25).lk);
      check(Math.max(...gaze)-Math.min(...gaze)>.12,'no idle fixation');
      play('5 | taman | siang | K:senang:melambai:depan | statis');
      frame(.72);
      const r=RC.KF,fan=r.clothLight.fan;
      const lifted=Number(fan.dataset.tensionFolds);
      frame(2.95);
      check(lifted>Number(fan.dataset.tensionFolds)+.3,'static tension');
      const lightX=dx=>{
        eyeReflections(r,dx,-.5,'#fff4e0',0,.2);
        chinShadow(r,viewWorld(r,r.hg),dx,-.5,0,.2,0);
        return [+r.eyeLights[0].getAttribute('cx'),+r.clothLight.shadow.dataset.chinShadow];
      };
      const left=lightX(-1),right=lightX(1);
      check(Math.abs(left[0]-right[0])>.1,'glint failed to follow light');
      check(Math.abs(left[1]-right[1])>2,'shadow failed to follow light');
      return stats;
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
