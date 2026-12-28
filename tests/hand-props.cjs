// Run with node tests/hand-props.cjs after installing Playwright and Chromium.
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
    const guide=JSON.parse(require('fs').readFileSync(await file.path())).scriptGuide;
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};

      check(guide.bodyMotion.version===1078&&guide.facialActing.version===1088,'guide');
      const play=text=>{
        $('tx').value=text;
        check(load(),$('err').textContent);
        return SC[0].cs[0];
      };
      const [type,scroll,read,drink]=guide.handProps.examples;
      let samples=0;
      for(const line of [type,scroll,read,drink]){
        play(line);
        for(const t of [.1,.68,1.08,1.36,2.66,3.16,3.55,4.25]){
          frame(t);samples++;
          check(!$('chars').querySelector('[d*="NaN"],[transform*="NaN"]'),line);
        }
      }
      for(const view of ['',':depan']){
        const script=type.replace('mengetik_hp','mengetik_hp'+view);
        const q=play(script),start=phoneReady(q);
        let contacts=0,prior=0;
        for(let i=0;i<480;i++){
          const m=phoneMotion(q,start+i/100),press=Math.max(...m.taps);
          if(press>.95&&prior<=.95)contacts++;
          prior=press;
        }
        check(contacts===9&&phoneMotion(q,start+4.79).typed===contacts,'key count');
        PHONE_KEYS.forEach(([t,hand],i)=>{
          const m=phoneMotion(q,start+t);
          check(m.taps[hand]>.99&&m.typed===i+1,'peak '+i);
          frame(start+t);
          const r=RC[q.id+(q.v?'F':'')];
          const thumb=(hand?r.gp2:r.gp).querySelector('[data-prop-thumb]');
          check(+thumb.getAttribute('data-phone-press')>.99,'rendered thumb '+i);
        });
        play(script.replace(/^5/,'2')+'\n'+script);
        const next=SC[1].cs[0];
        for(const t of [.03,.16,.67,1.42,2.98]){
          const m=phoneMotion(next,t),ref=phoneMotion(q,t+2);
          check(Math.abs(m.clock-ref.clock)<1e-6&&phoneScreenState(next,t).screenKeys===ref.typed,'split '+t);
        }
      }
      const q=play(scroll);
      check(phoneMotion(q,1.49).travel>phoneMotion(q,1.32).travel,'scroll inertia');
      check(phoneMotion(q,1.9).travel===1,'scroll settle');
      play(read);frame(3.18);
      const ridge=$('chars').querySelector('[data-page-ridge]');
      check(ridge&&+ridge.getAttribute('opacity')>0,'page ridge');
      const path=ridge.getAttribute('d');
      frame(4.6);check(!ridge.getAttribute('d'),'reset page');
      frame(3.18);check(ridge.getAttribute('d')===path,'seek');
      const grip=mk('g',{fill:'#eeccaa'});
      const draw=load=>{
        setGripShape(grip,'glass',1,0,0,0,'',0,load);
        return grip.querySelector('[data-grip-fingers]').getAttribute('d');
      };
      const relaxed=draw(0);check(relaxed!==draw(1),'squeeze');
      const prior=RM;
      try{RM=true;check(draw(1)===relaxed&&!phoneKeyPose(.62).lift,'reduced motion')}finally{RM=prior}
      return {samples};
    },guide);
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
