// Run with node tests/signature-character.cjs after installing Playwright and Chromium.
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
          play('3 | kamar | siang | '+id+':tenang:diam'+(front?':depan':'')+' | statis');
          frame(.74);
          const r=RC[id+(front?'F':'')],pupils=front?r.fp:r.pp;
          check(r.irisBands.length===2,id+' iris');
          r.irisBands.forEach((band,i)=>{
            for(const attr of ['transform','opacity','clip-path'])
              check(band.getAttribute(attr)===pupils[i].getAttribute(attr),id+' '+attr);
            check(band.getAttribute('d').endsWith('Z'),id+' band');
          });
          check((front?r.fb:r.br).every(n=>n.getAttribute('d').endsWith('Z')),id+' brows');
          if(r.hairRibbon)check(r.hairRibbon.getAttribute('transform')===r.hairFringe.getAttribute('transform'),id+' hair');
          check(!/NaN|Infinity/.test(r.g.outerHTML),id+' geometry');
        }
      }
      play('4 | kamar | siang | A:sedih@1.2>senang:lihat_hp | reaksi:A:halus');
      const sample=t=>{
        frame(t);
        return RC.A.irisBands.map(n=>n.outerHTML).join('');
      };
      const saved=sample(2.3);
      sample(.4);
      LITE=true;sample(1);
      check(RC.A.irisBands.every(n=>n.getAttribute('fill-opacity')==='0'),'lite');
      LITE=false;
      check(saved===sample(2.3),'seek');
      return {cast:ids.length};
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
