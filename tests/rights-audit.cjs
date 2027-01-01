// Run with node tests/rights-audit.cjs after installing Playwright and Chromium.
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
    const guide=JSON.parse(require('fs').readFileSync(await file.path())).scriptGuide;
    const folder=process.env.AUDIT_OUT && path.resolve(process.env.AUDIT_OUT)+'/';
    if(folder)require('fs').mkdirSync(folder,{recursive:true});
    const [inv]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>$('saveRights').click())]);
    const catalog=JSON.parse(require('fs').readFileSync(await inv.path()));
    if(folder)require('fs').copyFileSync(await inv.path(),folder+'inventaris.json');
    const check=async (line,on)=>page.evaluate(async ([src,on])=>{
      $('tx').value=src;$('sfxEnabled').checked=on;
      await $('checkRights').onclick();
      return $('rightsResult').textContent;
    },[line,on]);
    const line=guide.rightsAudit.examples[0]+' | sfx:musik_takut_langkah_gelap@0:28';
    const result=await check(line,true);
    console.log(result);
    assert.match(result,/Musik · musik_takut/);
    assert.match(result,/Latar · kamar/);
    assert.doesNotMatch(result,/Pesan itu/);
    assert.doesNotMatch(await check(line,false),/musik_takut/);
    assert.doesNotMatch(await check('',false),/Latar · kamar/);
    if(folder)require('fs').copyFileSync(await file.path(),folder+'panduan-692.json');
    if(folder)require('fs').writeFileSync(folder+'naskah.txt',guide.rightsAudit.examples.join('\n')+'\n');
    console.log(await page.evaluate(lines=>{$('tx').value=lines;if(!load())throw Error($('err').textContent);for(const sc of SC)for(const t of [.15,.45,.78])frame(sc.s+sc.d*t);return SC.length},guide.rightsAudit.examples.join('\n')));
    const [asset]=await Promise.all([page.waitForEvent('download',{timeout:240000}),page.evaluate(()=>$('saveAssetDB').click())]);
    const db=JSON.parse(require('fs').readFileSync(await asset.path()));
    assert.deepEqual(guide,db.scriptGuide);
    assert.deepEqual(db.rightsInventory,catalog);
    const keys=new Set(catalog.assets.map(a=>a.category+'/'+a.id));
    assert.equal(keys.size,catalog.assets.length);
    assert.ok(catalog.assets.every(a=>a.status==='belum_diverifikasi'&&!a.evidence));
    for(const k of ['characters','backgrounds','props','objects']){
      for(const row of db[k])assert.ok(keys.has(k+'/'+row.id));
    }
    for(const c of db.soundEffects)assert.ok(keys.has((c.music?'music':c.ambient?'ambient':'effects')+'/'+c.id));
    assert.equal(catalog.assets.filter(a=>a.review.startsWith('landmark')).length,100);
    const assets=[
      ...db.characters.flatMap(c=>[c.svgFront,c.svgSide,...Object.values(c.svgViews)].map((svg,i)=>['character',c.id+'-'+i,svg])),
      ...['backgrounds','objects','props'].flatMap(k=>db[k].map(c=>[k,c.id,c.svg]))
    ];
    const matches={links:[],raster:[],marks:[],invalid:[],fonts:new Set()};
    for(const [k,id,svg] of assets){
      const key=k+'/'+id;
      if(!svg||/NaN|Infinity/.test(svg))matches.invalid.push(key);
      if(/<(image|foreignObject|script)\b|data:(image|audio)|@font-face/i.test(svg))matches.raster.push(key);
      if(/(?:href\s*=\s*["']|url\(\s*["']?)(?:https?:|\/\/)/i.test(svg))matches.links.push(key);
      const txt=[id,...[...svg.matchAll(/<text\b[^>]*>([^<]*)</gi)].map(a=>a[1])].join(' ');
      if(/(?:youtube|instagram|tiktok|facebook|whatsapp|netflix|google|disney|adidas|nike\b|gojek|shopee|tokopedia|apple\b|mcdonald|indomaret|alfamart|starbucks|coca.cola|batman|doraemon|spider.?man|pokemon|marvel|naruto|®|™)/i.test(txt))matches.marks.push([key,txt.slice(0,100)]);
      for(const m of svg.matchAll(/font-family=["']([^"']+)/gi))matches.fonts.add(m[1]);
    }
    const music=db.soundEffects.filter(x=>x.music);
    const report={counts:db.counts,svg:assets.length,landmarks:db.backgrounds.filter(a=>a.landmark).length,music:music.length,ambient:db.soundEffects.filter(x=>!x.music&&x.ambient).length,...matches,fonts:Array.from(matches.fonts)};
    console.log(JSON.stringify(report).slice(0,650));
    if(folder)require('fs').writeFileSync(folder+'scan.json',JSON.stringify(report,null,2));
    if(folder)require('fs').writeFileSync(folder+'index.json',JSON.stringify({visual:assets.map(a=>a.slice(0,2)),bg:db.backgrounds.map(b=>[b.id,b.landmark?.place]),audio:db.soundEffects.map(a=>[a.id,a.name,!!a.music])}));
    for(const k of ['invalid','raster','links'])assert.deepEqual(matches[k],[]);
    let count=0;
    for(const row of db.characters){
      assert.deepEqual(row.portrait,guide.characterCatalog.find(x=>x.id===row.id).portrait);
      for(const svg of [row.svgSide,row.svgFront,...Object.values(row.svgViews)]){
        assert.ok(!/NaN|Infinity/.test(svg),row.id); count++;
      }
    }
    console.log(guide.appVersion,guide.guideVersion,db.characters.length,count,errors);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
