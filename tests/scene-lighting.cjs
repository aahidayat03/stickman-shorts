// Run with node tests/scene-lighting.cjs after installing Playwright and Chromium.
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
      const show=(bg,weather,cast,cam='statis')=>play('4 | '+bg+' | '+weather+' | '+cast+' | '+cam);
      const actor='A:senang:jalan:depan';
      function cast(weather){
        show('taman',weather,actor);
        const shadow=$('ground-shadows').querySelector('[data-ground-shadow="actor-A"]');
        const path=shadow.bones[0].getAttribute('d');
        check((path.match(/M/g)||[]).length===8,'front limb count');
        check(!/NaN|Infinity/.test(shadow.outerHTML),'projection');
        const bench=$('ground-shadows').querySelector('[data-ground-shadow="taman-bench"]');
        return {x:+bench.cast.getAttribute('cx'),width:shadow.pose.getBBox().width,
          air:+$('distance-air').scatter.getAttribute('opacity'),
          blur:+shadow.soft[2].getAttribute('stroke-width')-Number(shadow.bones[2].getAttribute('stroke-width'))};
      }
      const noon=cast('siang'),sunset=cast('sore'),rain=cast('siang,hujan');
      check(sunset.x>noon.x&&sunset.width>noon.width,'sun direction '+JSON.stringify([noon,sunset]));
      check(rain.blur>noon.blur&&rain.air<noon.air,'weather');
      const saved=LOCAL_LIGHT_FIELD;
      try{
        LOCAL_LIGHT_FIELD=[{kind:'lamp',x:0,y:0,radius:500,strength:.8}];
        const single=castLightAt(100,100);
        LOCAL_LIGHT_FIELD.push({...LOCAL_LIGHT_FIELD[0],x:200});
        const pair=castLightAt(100,100);
        check(pair.softness>single.softness&&Math.abs(pair.dx)<1e-6,'opposing lamps');
      }finally{LOCAL_LIGHT_FIELD=saved}
      show('kamar','siang','A:tenang:diam:depan');
      const pane=$('stage-optics').windows.find(p=>p.g.style.display==='');
      check(pane&&+pane.spill.getAttribute('opacity')>0,'window spill');
      check(+$('distance-air').scatter.getAttribute('opacity')===0,'outdoor light in room');
      const read='A:curiga:membaca_hp:depan';
      show('kamar','siang',read,'reaksi:A:halus');
      frame(1.4);const day=screenBounce(RC.AF);
      show('kamar','malam,lampu_hangat',read,'reaksi:A:halus');
      const shot=t=>{
        frame(t);
        const r=RC.AF;
        return [r.faceFinish.node.outerHTML,r.screenArc.outerHTML,r.eyeLights[0].outerHTML].join('');
      };
      const ref=shot(1.4),night=screenBounce(RC.AF);
      check(night>day&&night<=1,'phone exposure');
      shot(2.6);check(ref===shot(1.4),'seek');
      const lite=LITE;
      try{
        LITE=true;frame(1.4);
        check(screenBounce(RC.AF)===0&&+RC.AF.edgeLight.getAttribute('opacity')===0,'lite');
      }finally{LITE=lite}
      return {noon,sunset,rain,day,night};
    });
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
