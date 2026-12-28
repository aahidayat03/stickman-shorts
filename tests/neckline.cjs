// Run with node tests/neckline.cjs after installing Playwright and Chromium.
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
    const report=await page.evaluate(async()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const play=script=>{
        $('tx').value=script;
        check(load(),$('err').textContent);
      };
      const ids=Object.keys(CH);
      for(const id of ids){
        for(const front of [true,false]){
          play('2 | kamar | siang | '+id+':tenang:diam'+(front?':depan':'')+' | statis');
          frame(.74);
          const svg=RC[id+(front?'F':'')].g.outerHTML;
          check(svg.includes('data-neckline')&&!/NaN|Infinity/.test(svg),'catalog '+id);
        }
      }
      play('5 | kamar | malam,lampu_hangat | A:sedih:lihat_hp | reaksi:A:halus | | mengejar impiannya.');
      function sample(t){
        frame(t);
        const r=RC.A,trim=r.neckFinish.trim;
        const matrix=n=>n.transform.baseVal.getItem(0).matrix;
        const collar=matrix(trim),shirt=matrix(r.wardrobe);
        check(Math.hypot(collar.e-shirt.e,collar.f-shirt.f)<.001,'detached collar');
        check(r.g.querySelectorAll('[data-neckline]').length===1,'duplicate');
        check(+r.armFinish[0].shape.getAttribute('stroke-opacity')>.4,'sleeve');
        check(LITE?r.to.hasAttribute('stroke-dasharray'):r.tailor.every(p=>p.node.hasAttribute('clip-path'))&&!r.to.hasAttribute('stroke-dasharray'),'missing mask');
        const mask=r.tailor.find(p=>p.kind===2).mask;
        check(mask.getBBox().y> -2,'shirt above neckline');
        return trim.outerHTML+mask.outerHTML+r.armFinish[0].shape.outerHTML;
      }
      const saved=sample(3.4);
      for(let i=0;i<50;i++)sample(i/10);
      LITE=true;sample(3.4);LITE=false;
      check(saved===sample(3.4),'seek');
      return {cast:ids.length};
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
