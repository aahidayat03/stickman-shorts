// Run with node tests/anatomy-2.cjs after installing Playwright and Chromium.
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
    const ids=await page.evaluate(()=>Object.keys(CH));
    const poses=['diam:depan','lihat_hp','diam:tiga_perempat_kanan','jalan','duduk:depan','melambai:depan'];
    for(const id of ids){
      await page.evaluate(({id,poses})=>{
        const check=(ok,msg)=>{if(!ok)throw Error(id+' '+msg)};
        $('tx').value=poses.map(p=>'3 | kamar | siang | '+id+':tenang:'+p+' | statis').join('\n');
        check(load(),$('err').textContent);
        for(const [j,pose] of poses.entries()){
          frame(3*j+.84);
          const r=RC[id+(SC[j].cs[0].v?'F':'')];
          check(r&&r.neckFinish&&r.neckFinish.trim,'collar '+pose);
          const neck=r.nk,at=k=>+neck.getAttribute(k);
          const reach=Math.hypot(at('x2')-at('x1'),at('y2')-at('y1'));
          check(reach>9&&reach<22,'neck reach '+pose+' '+reach);
          check(!/NaN|Infinity/.test(r.g.outerHTML),'geometry '+pose);
          for(const part of r.armFinish.slice(0,2)){
            const box=part.shape.getBBox();
            check(box.width<=2*part.half+.01,'shoulder width '+pose);
          }
          for(const fold of r.pantsFolds){
            if(!fold.thigh)continue;
            const knee=fold.thigh[0].path,calf=fold.calf[0].path;
            check(knee.getAttribute('d').includes('A')&&calf.getAttribute('d').includes('A'),'knee arc '+pose);
            const base=calf.transform.baseVal.getItem(0).matrix;
            check(Math.hypot(base.e-fold.upper.getAttribute('x2'),base.f-fold.upper.getAttribute('y2'))<.01,'knee anchor '+pose);
          }
        }
        const thigh=RC[id].pantsFolds[0];
        if(thigh.thigh){
          LITE=true;frame(9.7);
          check(thigh.upper.getAttribute('clip-path')===thigh.thigh[0].original,'lite waist');
          LITE=false;frame(9.7);
          check(thigh.upper.getAttribute('clip-path')==='url(#'+thigh.thigh[0].key+')','restored waist');
        }
      },{id,poses});
    }
    console.log({cast:ids.length,poses:ids.length*poses.length});
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
