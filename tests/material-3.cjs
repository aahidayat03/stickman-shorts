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
    const result=await page.evaluate(guide=>{
      const check=(v,msg)=>{if(!v)throw Error(msg)};
      check(guide.material3.version===1608,'guide');
      $('tx').value=guide.material3.examples.join('\n');
      check(load(),$('err').textContent);
      const inspect=i=>{
        frame(i*3+1.65);
        const r=RC[SC[i].cs[0].id+'F'];
        const face=r.faceFinish.node,cloth=r.clothLight.gradient.node;
        check(face.dataset.finish==='skin'&&r.neckFinish.gradient.node.dataset.finish==='skin','skin');
        check(r.threads.length===2&&r.threads.every(n=>n.dataset.weave===cloth.dataset.finish),'weave');
        check(!/NaN|Infinity/.test([face,cloth,...r.threads].map(n=>n.outerHTML.replace(' style=""','')).join('')),'finite');
        return [face,cloth,r.hairShine,...r.threads].map(n=>n.outerHTML.replace(' style=""','')).join('');
      };
      const dry=inspect(0);
      check(MATERIAL_WET===0,'dry');
      check(RC.AF.armFinish.some(p=>p.gradient.kind==='skin'),'bare arms');
      const rainy=inspect(1);
      check(MATERIAL_WET>0&&dry!==rainy,'rain');
      const wet=MATERIAL_WET;
      inspect(2);
      check(MATERIAL_WET===0,'indoor');
      const denim=RC.P1F;
      check(denim.threads[0].dataset.weave==='denim'&&denim.armFinish.every(p=>p.twill),'denim sleeves');
      check(new Set(['cotton','denim','linen','jacket','fleece'].map(k=>textilePatch(k,0))).size===5,'unique weave');
      check(specularLobe('glass',1)>specularLobe('cotton',1),'gloss');
      check(specularLobe('metal',.65)<specularLobe('wood',.65),'width');
      frame(10.65);
      check($('chars').querySelector('[data-surface-lines="oval"]'),'wood');
      check($('chars').querySelector('[data-specular="ceramic"]'),'cup');
      check(OD.kursi_makan.s.includes('data-surface-wear'),'wear');
      frame(13.65);
      const ray=()=>$('chars').querySelector('[data-glass-reflection="gelas"]');
      check(ray()&&+ray().getAttribute('opacity')>0&&ray().parentNode.hasAttribute('clip-path'),'glass');
      const strip=ray().outerHTML;
      LITE=true;frame(13.65);
      check(+ray().getAttribute('opacity')===0,'glass lite');
      frame(7.65);
      check(RC.P1F.threads.every(n=>+n.getAttribute('opacity')===0),'weave lite');
      LITE=false;frame(13.65);check(ray().outerHTML===strip,'seek glass');
      frame(16.65);
      check($('chars').querySelector('[data-item-volume^="hp"] path[fill]'),'handset');
      check(inspect(1)===rainy&&inspect(0)===dry,'reverse seek');
      // Identical colour on two different surfaces must not share paint.
      const surface=owner=>{
        const group=mk('g',{'data-solid':owner});
        const panel=mk('rect',{width:80,height:18,fill:'#975438'},group);
        finishSurface(group);
        return panel;
      };
      const sofa=surface('sofa'),chair=surface('kursi_makan');
      check(sofa.dataset.finish==='cotton'&&chair.dataset.finish==='wood','material owner');
      check(sofa.getAttribute('fill')!==chair.getAttribute('fill'),'paint collision');
      T=4.65;inspect(1);
      return {scenes:SC.length,wet};
    },guide);
    const [asset]=await Promise.all([page.waitForEvent('download',{timeout:180000}),
      page.evaluate(()=>$('saveAssetDB').click())]);
    const database=JSON.parse(require('node:fs').readFileSync(await asset.path()));
    assert.deepEqual(database.scriptGuide,guide);
    assert.equal(await page.evaluate(()=>MATERIAL_WET),result.wet);
    for(const row of database.characters){
      for(const svg of [row.svgSide,row.svgFront,...Object.values(row.svgViews)]){
        assert.ok(!/NaN|Infinity/.test(svg)&&svg.includes('data-weave='),row.id);
      }
    }
    console.log(result);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
