// Run with node tests/hand-interaction.cjs after installing Playwright and Chromium.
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
    const result = await page.evaluate(() => {
      const check = (pass, detail) => { if (!pass) throw Error(detail); };
      const play=pose=>{
        $('tx').value='4 | kafe | siang | '+pose+' | statis';
        check(load(),$('err').textContent);
      };
      const wave='A:senang:melambai:depan';
      play(wave);
      const sample=t=>{
        frame(t);
        const h=RC.AF.h1;
        check(h.handSilhouette&&!/NaN|Infinity/.test(h.outerHTML),'wave geometry');
        return h.handSilhouette.getAttribute('d');
      };
      const rest=sample(0),peak=sample(.85);
      const openings=new Set();
      for(let n=0;n<70;n++){
        sample(n/100);
        openings.add(RC.AF.h1.handSilhouette.getAttribute('data-open'));
      }
      check(openings.size>6&&rest!==peak,'gradual opening '+openings.size);
      check(sample(.85)===peak&&sample(3.2)===rest,'seek and relax');
      play('A:tenang:menunjuk:depan');
      sample(.85);
      check(RC.AF.h1.handSilhouette.getAttribute('data-hand-silhouette')==='point','point');
      check(Math.abs(RC.AF.h1.handSilhouette.getBBox().y+RC.AF.h1.handSilhouette.getBBox().height-16.5)<.05,'tip reach');
      RM=true;play(wave);
      check(sample(.77)===sample(1.1),'reduced wave');
      RM=false;
      play(wave+' | | | @freeze: 0.6');
      check(sample(2.1)===sample(2.5),'freeze');
      for(const pose of ['D:tenang:minum:gelas:depan','G:tenang:membaca:buku_baca:depan','A:tenang:mengetik_hp:hp:depan']){
        play(pose);
        for(const t of [.84,1.42,2.1]){
          frame(t);
          const r=RC[pose[0]+'F'],grip=r.gp;
          const fingers=grip.querySelector('[data-grip-fingers]'),edge=grip.querySelector('[data-finger-shadow]');
          check(edge&&fingers,pose+' layers');
          for(const key of ['d','transform','clip-path'])
            check(edge.getAttribute(key)===fingers.getAttribute(key),pose+' '+key);
          const nail=grip.querySelector('[data-thumb-nail]'),thumb=grip.querySelector('[data-prop-thumb]');
          check(nail.getAttribute('transform')===thumb.getAttribute('transform'),pose+' thumb');
          check(grip.querySelectorAll('[data-thumb-nail]').length===1,pose+' duplicates');
        }
        LITE=true;frame(1.42);
        check(!RC[pose[0]+'F'].gp.querySelector('[data-finger-shadow]:not([style*="display: none"])'),'lite');
        LITE=false;
      }
      for(const kind of ['book','bottle','glass'])
        check(gripSpan(kind,6)<gripSpan(kind,40),kind+' grip span');
      for(const id of Object.keys(CH))for(const view of ['',':depan']){
        play(id+':senang:melambai'+view);
        frame(.84);
        const r=RC[id+(view?'F':'')],hands=view?[r.h1,r.h2]:[r.h,r.bh];
        check(hands.some(h=>h.handSilhouette?.getAttribute('data-hand-silhouette')==='open')
          &&hands.every(h=>!/NaN|Infinity/.test(h.outerHTML)),id+view);
      }
      play('A:senang:memberikan:hp_pegang:ke_B, B:kaget:menerima');
      const sc=SC[0],h=sc.handovers[0],timing=handoverTiming(sc,h);
      const pressure=[.51,.6,.65,.72].map(u=>{
        frame(timing.ready+timing.span*u);
        return [RC.A.gp,RC.B.gp].map(g=>parseFloat(g.getAttribute('data-grip-pressure')));
      });
      check(pressure.flat().every(Number.isFinite)&&pressure[0][1]<pressure[1][1]
        &&pressure[2][0]>pressure[3][0],'transfer '+JSON.stringify(pressure));
      return {openings:openings.size,cast:Object.keys(CH).length,pressure};
    });
    console.log(result);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
