// Run with node tests/environment-materials.cjs after installing Playwright and Chromium.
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
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      check(guide.environmentMaterials.version===1128,'guide');
      const [table,coffee,bedroom,park,city]=guide.environmentMaterials.examples;
      start(table+'\n'+coffee);
      frame(1.4);
      const grain=$('chars').querySelector('[data-surface-lines="oval"]');
      check(grain&&grain.getAttribute('d').split('M').length>=10,'grain');
      frame(4.1);
      const cup=()=>SC[1].assets.find(a=>a.id==='kopi_besar');
      const cache=assetNode(cup())._personalMaterial;
      check(cache&&cache.crema&&+cache.crema.getAttribute('opacity')>0,'coffee finish');
      check(+cache.root.querySelector('path[d^="M-20 -140"]').getAttribute('opacity')===0,'double steam');
      check(cup().heatStart===0,'continued cooling');
      const vapor=cache.vapor.getAttribute('d');
      frame(5.1);check(vapor!==cache.vapor.getAttribute('d'),'static steam');
      frame(4.1);check(vapor===cache.vapor.getAttribute('d'),'seek');
      paintLiquidMaterial(cache,LIQUID_MATERIALS.kopi_besar,{consumed:1},0);
      roomAir(SC[1],4.1,SC[1].A,cameraFor(SC[1],1.1));
      check(+cache.crema.getAttribute('opacity')===0&&+cache.vapor.getAttribute('opacity')===0,'empty coffee');
      frame(4.1);check(cache.root.querySelectorAll('[data-coffee-crema]').length===1,'duplicate crema');
      start(bedroom);frame(1.2);
      check($('cam').querySelector('[data-bg-detail="quilt-folds"]'),'linen');
      start(park);frame(1.3);
      const leaf=()=>$('near').querySelector('[data-drifting-leaves]');
      check(leaf()&&+leaf().getAttribute('opacity')>0,'leaves');
      const here=leaf().outerHTML;
      frame(2.4);check(leaf().outerHTML!==here,'wind');
      frame(1.3);check(leaf().outerHTML===here,'wind seek');
      const leafX=()=>+leaf().firstElementChild.getAttribute('transform').split('(')[1].split(' ')[0];
      parkBreeze(SC[0],{flow:.8,travel:2,rain:0},1.3,{z:1});
      const x=leafX();
      parkBreeze(SC[0],{flow:-.8,travel:2,rain:0},1.3,{z:1});
      check(leafX()===x,'position jump during reversal');
      parkBreeze(SC[0],{flow:-.8,travel:1.8,rain:0},1.3,{z:1});
      check(leafX()<x,'wind direction');
      const reduced=RM,lite=LITE;
      try{
        RM=true;frame(1.3);
        check(+leaf().getAttribute('opacity')===0,'reduce motion');
        RM=false;start(city);frame(1.3);
        const joints=$('near').querySelector('[data-paving-joints]');
        check(joints&&joints.getAttribute('display')==='inline','paving');
        LITE=true;frame(1.3);check(joints.getAttribute('display')==='none','lite');
        LITE=false;frame(1.3);check($('near').querySelectorAll('[data-paving-joints]').length===1,'reuse');
      }finally{RM=reduced;LITE=lite}
      check(!$('cam').querySelector('[d*="NaN"],[transform*="NaN"]'),'geometry');
      return {examples:guide.environmentMaterials.examples.length};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
