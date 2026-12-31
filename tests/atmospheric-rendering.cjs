// Run with node tests/atmospheric-rendering.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=674);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      function draw(i,t=1.45){frame(outputAt(SC[i],SC[i].s+t))}
      const op=n=>+n.getAttribute('opacity');
      play(info.examples);
      draw(0);
      const layer=$('weather-field');
      check(layer.swirls.every(n=>op(n)>0)&&op(layer.veil)>0,'layered depth');
      draw(1);
      const q=SC[1].cs[0],head=weatherLoad(SC[1],q,1.45,1),tail=weatherLoad(SC[1],q,1.45,-1);
      check(head.brace>tail.brace&&head.squint>tail.squint&&head.lean>0,'headwind');
      draw(2,2.9);
      check(layer.bugs.some(n=>op(n)>.1),'fireflies at night');
      draw(3);
      check(layer.bugs.every(n=>!op(n))&&layer.leaves.every(n=>!op(n)),'road cleanup');
      check(layer.halos.some(n=>op(n)>0),'light scattering');
      check(layer.spray.getAttribute('d')&&layer.pools.some(p=>op(p.ring)>0),'rain impacts');
      const capture=()=>[layer.spray.outerHTML,layer.swirls.map(n=>n.outerHTML),$('rain').outerHTML,
        layer.pools.map(p=>p.g.outerHTML),layer.bugs.map(n=>n.outerHTML)].join('');
      const reference=capture();
      draw(6);
      check(!layer.spray.getAttribute('d')&&layer.pools.some(p=>p.g.style.display===''),'drainage');
      const start=surfaceWater(atmosphereEntry(6),0),end=surfaceWater(atmosphereEntry(6),2.9);
      check(start>end&&end>0&&Math.abs(start-surfaceWater(atmosphereEntry(5),3))<1e-6,'moisture');
      draw(7);
      check(layer.detail.style.display==='none'&&$('wind').style.display==='none','room shield');
      check(BG_WINDOW_WEATHER.some(w=>w.rain.getAttribute('d')),'pane');
      check(!weatherLoad(SC[7],SC[7].cs[0],1,1),'indoor posture');
      draw(3);
      check(reference===capture(),'reverse seek');
      play(['4 | jalan_kota | malam,badai,kabut,angin_kiri,hembusan_angin | A:sedih:jalan:kanan | reaksi:A:halus | | Masih hujan.',
        '4 | taman | siang,hujan,angin_kanan | A:tenang:diam:depan | luas',
        '4 | kamar | malam,badai,kabut | A:sedih:diam:depan | luas',
        '4 | taman | malam,daun_gugur | A:tenang:diam:depan | luas']);
      const nodes=layer.detail.childElementCount;
      let maxFlash=0;
      for(let i=0;i<4;i++)for(let j=0;j<36;j++){
        draw(i,(j+.35)/9);
        maxFlash=Math.max(maxFlash,op($('fl')));
        check(!/Infinity|NaN/.test(layer.outerHTML+$('rain').outerHTML),'finite '+i+' '+j);
        check(layer.detail.childElementCount===nodes,'bounded SVG');
      }
      check(maxFlash>0&&maxFlash<=.24,'bounded flash');
      check(PTL.some(n=>n.style.display!=='none'),'explicit leaves');
      RM=true;draw(0,.1);
      check(!op($('fl'))&&!layer.spray.getAttribute('d')&&layer.bugs.every(n=>!op(n)),'reduced motion');
      RM=false;LITE=true;draw(0,.1);
      check(!op($('fl'))&&layer.style.display==='none','lite');
      return {scenes:info.examples.length,stressFrames:144,nodes,maxFlash,start,end};
    },guide.atmosphericRendering);
    console.log(report);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
