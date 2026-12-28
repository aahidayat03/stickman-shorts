// Run with node tests/road-lighting.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function play(line){
        $('tx').value=line;
        check(load(),$('err').textContent);
        frame(.65);
      }

      check(guide.roadLighting.version===1048&&guide.guideVersion>=606,'versions');
      play(guide.roadLighting.example);
      const host=$('vehicle-lighting');
      let checks=0;
      for(const id of ['mobil_taksi','motor_skuter','sepeda_bmx']){
        for(const dir of [-1,1]){
          const location=dir===1?'kiri':'kanan',to=dir===1?'kanan':'kiri';
          const script='5 | jalan_kota | malam,hujan | A:tenang:diam | luas | '+id+':'+location+':sedang:lantai:melaju_'+to;
          play(script);
          const sc=SC[0],asset=sc.assets.find(a=>a.id===id),group=host.children[1];
          const node=OBL[asset.objectIndex],lights=node._emitters;
          check(group.getAttribute('data-road-effects')===id,'layer '+id);
          check(!!lights===(id!=='sepeda_bmx'),'lamp type');
          if(id==='mobil_taksi')check(lights.sign.getCTM().a>0,'taxi sign');
          for(const t of [1.1,2.45,3.6,.71]){
            frame(t);
            const state=group.transform.baseVal.consolidate().matrix;
            const world=$('cam').getCTM().inverse().multiply(node.getCTM());
            check(Math.abs(state.e-world.e)<.01&&Math.abs(state.f-world.f)<.01&&Math.sign(state.a)===dir,'alignment '+id+' '+t);
            check(!/NaN|Infinity/.test(group.outerHTML),'geometry');
            if(t===1.1)check(group.spray.getAttribute('d').length>0,'spray');
            if(t===3.6)check(!group.spray.getAttribute('d'),'stopped');
            checks++;
          }
          frame(1.3);
          const before=group.outerHTML;
          if(lights){
            const tail=+lights.tail.getAttribute('opacity');
            check(+group.beam.getAttribute('opacity')>0&&+group.streaks.getAttribute('opacity')>0,'rain');
            frame(2.53);
            check(+lights.tail.getAttribute('opacity')>tail,'brake');
          }
          frame(3.8);frame(1.3);
          check(before===group.outerHTML,'seek '+id);
          const rm=RM,lite=LITE;
          try{
            RM=true;frame(1.3);check(!group.spray.getAttribute('d'),'reduced');
            LITE=true;frame(1.3);check(host.style.display==='none','lite');
          }finally{RM=rm;LITE=lite}
          play(script.replace('malam,hujan','siang'));
          const dry=host.children[1];
          check(!dry.spray.getAttribute('d'),'dry');
          if(dry.beam)check(+dry.beam.getAttribute('opacity')===0&&+dry.streaks.getAttribute('opacity')===0,'day');
        }
      }
      play('4 | kamar | siang | A:tenang:diam');
      check(host.children.length===1&&host.style.display==='none','scene cleanup');
      return {checks};
    },guide);
    console.log(results);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
