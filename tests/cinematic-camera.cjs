// Run with node tests/cinematic-camera.cjs after installing Playwright and Chromium.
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
      const start=lines=>{
        $('tx').value=lines.join('\n');
        check(load(),$('err').textContent);
        return SC;
      };
      const [walk,ask,reply,phone,relief]=guide.cinematicCamera.examples;
      const spread=a=>Math.max(...a)-Math.min(...a);
      const diff=(a,b)=>Math.max(...['x','y','z'].map(k=>Math.abs(a[k]-b[k])));
      let samples=0,peak=0;
      for(const line of [walk,walk.replace('jalan:kanan','lari:kiri')]){
        const [sc]=start([line]),q=sc.cs[0],levels=[],zoom=[];
        for(let f=0;f<=120;f++){
          const t=f/30,c=cameraFor(sc,t),s=actorState(sc,q,t,t);
          const x=180+(s.head[0]-c.x)*c.z;
          check(x>10&&x<350&&320+(s.footY-c.y)*c.z<635,'crop '+t);
          if(t>=1.4&&t<=3){
            levels.push(c.y);zoom.push(c.z);
            check((c.x-s.x)*(q.stage.x1-q.stage.x0)>0,'lead '+t);
          }
          samples++;
        }
        peak=Math.max(peak,spread(levels));
        check(spread(levels)<.01&&spread(zoom)<.001,'bob '+peak);
        const end=cameraFor(sc,2.6);cameraFor(sc,.2);
        check(diff(end,cameraFor(sc,2.6))===0,'seek');
      }
      const [portrait]=start([relief]);
      const box={left:150,right:210,top:210,bottom:330};
      const band=cameraSafeBand(portrait);
      for(const dir of [-1,1]){
        const c=cameraPortraitFit(box,portrait,2.6,250,18*dir);
        check(Math.abs(180+(180-c.x)*c.z-(180-60*dir))<.01,'thirds');
        check(320+(box.top-c.y)*c.z>=band.top+10-.001,'headroom');
      }
      const [a,b]=start([ask,reply]);
      let last=0,steps=0;
      for(let f=0;f<=120;f++){
        const t=f/30,c=cameraFor(a,t);
        if(!c.shift)continue;
        const w=c.shift.w;
        check(w>=last&&Math.abs(actorDefocus(c,'A')+actorDefocus(c,'D')-1)<1e-6,'rack');
        if(w>0&&w<1){
          const lens=lensSubject(a,t,c),center=(lens.box.left+lens.box.right)/2;
          const [x,y]=a.cs.map(q=>actorState(a,q,t,t).head[0]);
          check(Math.abs(center-mixNumber(x,y,w))<.001,'focus point');
          steps++;
        }
        last=w;
      }
      check(steps>5&&last===1,'listener');
      check(diff(cameraFor(a,a.d),cameraFor(b,0))<.001,'join');
      check(!axisReset(b,a),'same axis');
      const reversed={...a,cs:a.cs.map((p,i)=>({...p,stage:{...p.stage,x1:a.cs[1-i].stage.x1}}))};
      check(axisReset(b,reversed),'reversed axis');
      const old=b.previousScene;b.previousScene=reversed;
      try{
        const middle=cameraFor(b,axisSpan(b)/2);
        check(diff(middle,wideCameraFrame(b.cameraFrame,b))<.001,'neutral bridge');
      }finally{b.previousScene=old}
      const [p,r]=start([phone,relief]);
      check(diff(cameraFor(p,p.d),cameraFor(r,0))<.001,'insert return');
      check(cameraFor(r,.4).lensEntry===returnPan(r,.4),'focus follows pan');
      const [cut]=start([relief.replace(':halus',':cut')]);
      check(!cameraFor(cut,.2).reactionDepth,'cut');
      const saved=[RM,LITE];
      try{
        for(const mode of ['lite','reduced']){
          RM=mode==='reduced';LITE=mode==='lite';
          check(!focusTravel(a.cs[0],a.cs[1],.5)&&!directorFocus(.7,2),'fallback');
        }
      }finally{[RM,LITE]=saved}
      return {samples,peak,steps};
    },guide);
    assert.deepEqual(errors,[]);
    const desktop=await b.newPage();
    await desktop.route('http://localhost:3000/**',r=>r.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html; charset=utf-8'}));
    await desktop.goto('http://localhost:3000/');
    const depth=await desktop.evaluate(line=>{
      $('tx').value=line;
      if(!load())throw Error($('err').textContent);
      frame(outputAt(SC[0],2.2));
      const applied=$('far-plane').getAttribute('filter');
      const blur=Number($('director-focus-blur')?.getAttribute('stdDeviation'));
      LITE=true;frame(outputAt(SC[0],2.3));
      return {applied,blur,reset:!$('far-plane').hasAttribute('filter')};
    },guide.cinematicCamera.examples[4]);
    assert.equal(depth.applied,'url(#director-focus)');
    assert.ok(depth.blur>0&&depth.reset);
    console.log(results,depth);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
