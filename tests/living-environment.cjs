// Run with node tests/living-environment.cjs after installing Playwright and Chromium.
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
      const seek=t=>frame(outputAt(SC[0],t));
      const park='8 | taman | siang,angin_sedang | A:senang:jalan:kanan | luas';
      play(park);
      const root=$('near'),garden=root.querySelector('[data-garden-life]');
      check(garden.crowns.length===5,'crowns');
      function snap(t){
        seek(t);
        return garden.outerHTML+garden.crowns.map(n=>n.getAttribute('transform')).join();
      }
      const a=snap(.85);
      check(snap(1.9)!==a&&a===snap(.85),'wind seek');
      let bent=0;
      for(let i=1;i<=24;i++){
        seek(i/4);
        if(garden.grass.some(n=>n.transform.baseVal.getItem(2).matrix.d<.99))bent++;
      }
      check(bent>0,'step');
      seek(3);
      check(garden.sparrow.getAttribute('transform').includes('290 450'),'perch');
      seek(7);
      check(!garden.sparrow.getAttribute('transform').includes('290 450'),'departure');
      const wide={z:1},happy=backgroundActivity(SC[0],1,wide);
      check(backgroundActivity(SC[0],1,{z:2.4})===0,'close shot');
      play(park.replace('senang','sedih'));
      check(backgroundActivity(SC[0],1,wide)<happy,'story');
      const street='16 | jalan_kota | malam,gerimis | A:netral:diam | luas';
      play(street);
      const traffic=$('distant-life');
      seek(.45);check(traffic.car.getAttribute('display')==='inline','car');
      seek(6.5);check(traffic.bike.getAttribute('display')==='inline'&&traffic.car.getAttribute('display')==='none','bike');
      for(let k=1;k<800;k++)check(passingTraffic(3.2+k/100).x>passingTraffic(3.2+(k-1)/100).x,'reverse '+k);
      play(street+' | mobil_taksi:kiri:sedang:lantai:melaju_kanan');
      seek(6.5);check(traffic.bike.getAttribute('display')==='none','script priority');
      const cafe='5 | kafe | pagi,angin_sepoi | A:netral:diam | luas';
      play(cafe);
      const guest=()=>root.querySelector('[data-cafe-guest]');
      const pose=guest().cup.getAttribute('transform');
      seek(2);check(guest().cup.getAttribute('transform')!==pose,'sip');
      RM=true;seek(2);check(+guest().getAttribute('opacity')===0,'reduced');
      RM=false;LITE=true;seek(2);check(+guest().getAttribute('opacity')===0,'lite');
      LITE=false;play(cafe.replace('A:netral:diam','A:netral:diam, B:senang:diam'));
      check(+guest().getAttribute('opacity')===0,'conversation');
      play('4 | kamar | pagi,angin_sedang | A:tenang:diam | luas');
      const photo=t=>{seek(t);return root.querySelector('[data-photo-sky]').parentNode.getAttribute('transform')};
      const first=photo(.23);
      check(first!==photo(2)&&first===photo(.23),'sway');
      check(!/NaN|Infinity/.test(root.outerHTML),'room');
      return {bent,trafficSamples:799};
    });
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
