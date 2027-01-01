// Run with node tests/advanced-camera.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=682);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      check(info.version>=1620,'guide');
      const lines=info.examples;
      play(lines);
      const sc=SC[0],q=sc.cs[0],plan=phoneLensPlan(sc,q),cam=t=>cameraFor(sc,t);
      const diff=(a,b)=>Math.max(...['x','y','z'].map(k=>Math.abs(a[k]-b[k])));
      check(plan&&plan.turn>plan.start+plan.span,'timing');
      const center=(plan.start+plan.span+plan.turn)/2;
      const card=$('message-insert'),draw=t=>frame(outputAt(sc,t));
      draw(1);check(card.getAttribute('display')==='none','early notice');
      draw(center);
      check(card.getAttribute('display')==='inline'&&card.getAttribute('aria-label')===sc.itemText.text,'message');
      check(lensSubject(sc,center,cam(center)).kind==='objek','object');
      const still=cam(center);
      check(still.z>cam(1.5).z&&diff(still,cam(center+.3))<.001,'read hold');
      const after=plan.hit+.7;
      draw(after);
      check(card.getAttribute('display')==='none'&&lensSubject(sc,after,cam(after)).kind==='wajah','reaction');
      check(diff(cam(after),cam(after+.22))<.001&&cam(sc.d).z<cam(after).z,'hold then pull back');
      const frames=[];
      let peak=0;
      for(let i=0;i<=360;i++){
        const t=i/30,c=cam(t);
        if(i)peak=Math.max(peak,Math.abs(Math.log(c.z/frames[i-1].z)));
        check([c.x,c.y,c.z].every(Number.isFinite),'finite');
        if(t>=after){
          const s=actorState(sc,q,t,sc.s+t),y=320+(s.head[1]-c.y)*c.z,r=headEnvelope(q,s.scale)*c.z;
          check(y-r>=0&&y+r<=640,'head '+t);
        }
        frames.push(c);
      }
      check(peak<.07,'zoom step '+peak);
      for(let i=360;i>=0;i-=3)check(diff(frames[i],cam(i/30))<1e-6,'seek '+i);
      const walk=SC[1],actor=walk.cs[0];
      check(cameraFor(walk,2).x>actorPosition(actor,2),'walk lead');
      let shoulder=0;
      for(const s of SC.slice(2,4))for(let i=0;i<60;i++){
        const t=i/15,c=cameraFor(s,t);
        nearShoulder(s,t,c);
        if($('near-shoulder').getAttribute('display')==='inline')shoulder++;
      }
      check(shoulder>0,"over shoulder");
      const alarm=SC[4],c=cameraFor(alarm,1.94);
      check(Math.abs(c.roll)>0&&Math.abs(c.roll)<=1.49,'roll '+JSON.stringify(c));
      frame(outputAt(alarm,alarm.s+1.94));
      check($('cam').getAttribute('transform').includes('rotate('),'world roll');
      draw(center);check(!$('cam').getAttribute('transform').includes('rotate('),'reset roll');
      RM=true;check(!phoneLensPlan(sc,q)&&!cameraFor(alarm,1.94).roll,'reduced');RM=false;
      LITE=true;check(!phoneLensPlan(sc,q),'lite');LITE=false;
      for(const line of [lines[0].replace('sutradara','statis'),lines[0].replace('6.4','2.3'),
         lines[0].replace('sutradara','sutradara:A:halus'),lines[0].replace('notifikasi@1.6','notifikasi@6')]){
        play([line]);check(!phoneLensPlan(SC[0],SC[0].cs[0]),'fallback '+line);
      }
      for(const pos of ['atas','tengah','bawah']){
        $('cpp').value=pos;$('cpn').checked=true;
        play([lines[0].replace('| | |','| | Dia baca pesannya. |')]);
        const shot=SC[0],owner=shot.cs[0],a=cameraFor(shot,center),b=insertBand(shot,a.insert,owner);
        const obj=cameraObjectBounds(shot,a.insert,center);
        check(320+(obj.top-a.y)*a.z>=b.top-.1&&320+(obj.bottom-a.y)*a.z<=b.bottom+.1,'caption '+pos);
      }
      $('cpp').value='bawah';
      const actors=Object.keys(CH);
      for(const id of actors){
        play([lines[0].replace('A:senang',id+':senang').replace('A.hp=',id+'.hp=')]);
        const s=SC[0],a=s.cs[0],p=phoneLensPlan(s,a);
        check(p,'plan '+id);
        const t=(p.start+p.span+p.turn)/2,read=cameraFor(s,t),b=insertBand(s,read.insert,a);
        const obj=cameraObjectBounds(s,read.insert,t);
        check(320+(obj.top-read.y)*read.z>=b.top-.1&&320+(obj.bottom-read.y)*read.z<=b.bottom+.1,'phone '+id);
        for(const at of [p.hit+.8,p.hit+1.3,s.d-.5]){
          const lens=cameraFor(s,at),state=actorState(s,a,at,s.s+at);
          const x=180+(state.head[0]-lens.x)*lens.z,y=320+(state.head[1]-lens.y)*lens.z;
          const r=headEnvelope(a,state.scale)*lens.z;
          check(x-r>=0&&x+r<=360&&y-r>=0&&y+r<=640,'portrait '+id);
        }
      }
      for(const [mood,sign] of [['sedih',1],['bangga',-1]]){
        play(['4 | kamar | malam | A:'+mood+':diam:depan | sutradara']);
        check(cameraFor(SC[0],2.2).pitch*sign>0,'pitch '+mood);
      }
      play([lines[1].replace('jalan:kanan','lari:kiri')]);
      const run=SC[0],runner=run.cs[0];
      for(let i=0;i<120;i++){
        const at=i/30,lens=cameraFor(run,at),s=actorState(run,runner,at,at);
        const x=180+(s.head[0]-lens.x)*lens.z;
        check(x>0&&x<360&&320+(s.footY-lens.y)*lens.z<640,'run '+at);
      }
      return {frames:frames.length,peak,shoulder,actors:actors.length};
    },guide.advancedCamera);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
