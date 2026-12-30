// Run with node tests/dynamic-lighting.cjs after installing Playwright and Chromium.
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
      const street='4 | jalan_kota | malam,gerimis | A:tenang:jalan:kanan | luas';
      const cafe='3 | kafe | malam,lampu_hangat | A:tenang:diam:depan | luas';
      const sun='3 | taman | siang | A:senang:diam:depan | luas';
      const lamp={x:0,y:0,strength:1,radius:500,cone:.42,screens:[{left:-20,right:20,top:100,bottom:115}]};
      check(lightTransmission(lamp,0,170)<.2,'occluded directly below');
      check(lightTransmission(lamp,0,102)===1,'receiver surface');
      check(lightTransmission(lamp,80,170)===1,'unblocked');
      check(lightTransmission(lamp,0,90)===1,'above table');
      play(cafe+' | meja_makan:tengah:sedang');
      const lights=LOCAL_LIGHT_FIELD.filter(n=>n.cone);
      check(lights.length===2&&lights[0].screens.length>0,'pendants and tabletop');
      const pools=$('floor-light-pools');
      check(pools.children.length===2,'pool count');
      play(street);
      const read=t=>{
        frame(t);
        const rig=RC.A;
        check(!/NaN|Infinity/.test(rig.g.outerHTML),'geometry');
        return [pools.outerHTML,rig.faceFinish.node.outerHTML,$('ground-shadows').innerHTML].join('');
      };
      const snap=read(1.24);
      check(+pools.firstChild.getAttribute('opacity')>0&&+pools.lastChild.getAttribute('opacity')===0,'clear cafe');
      const source=LOCAL_LIGHT_FIELD.find(n=>n.fixture==='street');
      check(source&&castLightAt(source.x-80,380).dx<0&&castLightAt(source.x+80,380).dx>0,'cast direction');
      check(read(2.25)!==snap&&read(1.24)===snap,'seek');
      LITE=true;frame(1);
      check([...pools.children].every(n=>+n.getAttribute('opacity')===0),'lite pools');
      check(RC.A.clothLight.rims.every(n=>+n.getAttribute('opacity')===0),'lite rim');
      LITE=false;
      play([sun,street,sun].join('\n'));
      check(cutExposure(SC[1],1,0,.4)>.4&&cutExposure(SC[2],2,0,.1)<.1,'cut response');
      check(cutExposure(SC[1],1,1,.4)===.4,'settle');
      RM=true;check(cutExposure(SC[1],1,0,.4)===.4,'reduced motion');
      RM=false;
      play('3 | kamar | malam | A:tenang:membaca_hp:depan | reaksi:A:halus');
      frame(1.35);check(+RC.AF.screenArc.getAttribute('opacity')>.3,'phone glow');
      return {pendants:lights.length,street:source.radius,screen:screenBounce(RC.AF)};
    });
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
