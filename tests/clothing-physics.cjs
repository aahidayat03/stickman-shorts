// Run with node tests/clothing-physics.cjs after installing Playwright and Chromium.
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
      const line=(wind,actor='G:tenang:diam:depan')=>'4 | taman | siang,angin_kencang,angin_'+wind+' | '+actor+' | statis';
      const play=(...lines)=>{
        $('tx').value=lines.join('\n');
        check(load(),$('err').textContent);
      };
      const left=line('kiri'),right=line('kanan');
      play(left,right);
      check(Math.abs(stageWind(SC[0],4).clothFlow-stageWind(SC[1],0).clothFlow)<1e-6,'cut');
      const crossing=stageWind(SC[1],.42);
      check(crossing.clothFlow<crossing.hairFlow&&crossing.hairFlow<crossing.flow,'wind inertia');
      const skirt=t=>{
        frame(t);
        const r=RC.GF;
        const path=r.sk.getAttribute('d');
        check(path.startsWith('M-20 -6L20 -6Q'),'waist anchors');
        const paths=[path,...Array.from(r.skirtDetail.children,n=>n.getAttribute('d'))];
        check(!/NaN|Infinity/.test(paths.join('')),'finite pleats');
        return paths.join('/');
      };
      const a=skirt(1.24),b=skirt(6);
      check(a!==b&&a===skirt(1.24),'wind reversal and seek');
      play(left+' | | | @freeze: 0.6');
      check(skirt(2.1)===skirt(2.5),'freeze');
      RM=true;
      play(right);
      const quiet=skirt(1);
      play(left);
      check(quiet===skirt(1),'reduced motion');
      RM=false;
      play(line('kanan','A:tenang:melambai:depan'));
      frame(.84);
      const loads=sleeveLoads(RC.AF);
      check(Math.abs(loads[0]-loads[1])>.5,'raised arm');
      check(hemFlex({acc:['jaket']})<hemFlex({acc:[]}),'fabric stiffness');
      play(line('kanan','D:tenang:duduk'));
      frame(.84);
      const r=RC.D;
      check(r.pantsFolds.some(f=>Number(f.shadow.getAttribute('opacity'))>.1),'bent knee');
      check(r.armFinish.some(f=>f.compression),'long sleeve');
      LITE=true;
      play(left);
      frame(.84);
      check(RC.GF.skirtDetail.style.display==='none','lite');
      return 'Clothing physics OK';
    });
    console.log(result);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
