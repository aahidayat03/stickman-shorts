// Run with node tests/atmosphere.cjs after installing Playwright and Chromium.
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
      const examples=guide.atmosphere.examples;
      $('tx').value=examples.join('\n');
      check(load(),$('err').textContent);
      const draw=(i,t)=>frame(outputAt(SC[i],SC[i].s+t));
      draw(0,1.6);
      const layer=$('weather-field'),far=layer.far;
      const opacity=n=>Number(n.getAttribute('opacity'));
      // Ignore empty style attributes and cached geometry of invisible particles.
      const capture=()=>[far,layer,$('rain')].map(root=>{
        const copy=root.cloneNode(true);
        copy.querySelectorAll('[opacity="0"]').forEach(n=>n.remove());
        return copy.outerHTML.replace(/ style=""/g,'');
      }).join('');
      const rain=capture();
      check(!/NaN|Infinity/.test(rain),'finite');
      check(layer.banks.every(b=>opacity(b.shape)>0),'layered mist');
      check(far.compareDocumentPosition($('near'))&4,'far mist');
      check(layer.compareDocumentPosition($('chars'))&4,'actor separation');
      check(layer.pools.every(p=>p.g.style.display===''),'wet asphalt');
      check($('stage-optics').lamps.some(p=>p.core&&opacity(p.core)>0),'lamp scatter');
      check(new Set(RL.map(l=>l.getAttribute('stroke-width'))).size>10,'rain variety');
      const drop=RL[0].getAttribute('d').match(/-?[\d.]+/g).map(Number);
      check(drop[2]<drop[0],'rain direction');
      const fog=Array.from({length:61},(_,i)=>sceneAtmosphere(SC[1],1,i/30).fog);
      check(fog[0]===1&&fog[30]>0&&fog[60]===0&&fog.every((v,i)=>!i||v<=fog[i-1]),'fog transition');
      draw(2,1.3);
      check(RL.every(l=>l.style.display==='none')&&layer.pools.some(p=>p.g.style.display===''),'drainage');
      draw(3,1.5);
      check(far.style.display==='none'&&layer.pools.every(p=>p.g.style.display==='none'),'room reset');
      check($('stage-optics').windows.some(p=>p.g.style.display===''&&opacity(p.dust)>0),'window dust');
      draw(4,1);
      const sad=layer.tint.getAttribute('fill'),leaf=layer.leaves[1].getAttribute('transform');
      check(opacity(layer.pollen)>0&&layer.leaves.some(n=>opacity(n)>0),'park');
      draw(4,2.8);
      check(layer.tint.getAttribute('fill')!==sad,'emotion');
      check(layer.leaves[1].getAttribute('transform')!==leaf,'leaf motion');
      draw(0,1.6);check(capture()===rain,'seek');
      const saved=[RM,LITE];
      try{
        RM=true;draw(4,1);
        check(layer.leaves.every(n=>!opacity(n))&&!opacity(layer.pollen),'reduced');
        LITE=true;draw(0,1);
        check(layer.style.display==='none'&&far.style.display==='none','lite');
      }finally{[RM,LITE]=saved}
      return {scenes:SC.length,fogSamples:fog.length};
    },guide);
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
