// Run with node tests/indonesian-world.cjs after installing Playwright and Chromium.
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
      const ids=Object.keys(LOCAL_SCENES),saved={};
      check(ids.length===8,'locations');
      function sample(id){
        play('4 | '+id+' | siang | A:tenang:diam:depan | statis');
        frame(1.4);
        const nodes=$('sv').querySelectorAll('[data-local-scene]');
        check(nodes.length===1&&nodes[0].getAttribute('data-local-scene')===id,id+' stale art');
        const node=nodes[0];
        check(node.closest('#near,#pf')&&!node.closest('#chars'),id+' layering');
        check(!/NaN|Infinity|undefined/.test(node.outerHTML),id+' coordinates');
        const width={pasar:420,sawah:540}[id];
        if(width)check(+$('pf').getAttribute('width')===width,id+' tile');
        const original=node.outerHTML;
        const lite=LITE;
        try{
          LITE=true;frame(.5);
          check(node.getAttribute('display')!=='none'&&node.style.display!=='none',id+' base');
          check([...node.querySelectorAll('[data-bg-detail]')].every(n=>n.style.display==='none'),id+' lite');
        }finally{LITE=lite}
        frame(1.4);
        check(node.outerHTML===original,id+' seek');
        return original;
      }
      for(const id of ids)saved[id]=sample(id);
      for(const id of ids)check(sample(id)===saved[id],id+' rebuild');
      play('3 | kamar | malam | A:tenang:diam | statis');
      frame(1);
      check(!$('sv').querySelector('[data-local-scene]'),'reset');
      return ids;
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
