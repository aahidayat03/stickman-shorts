// Run with node tests/character-diversity.cjs after installing Playwright and Chromium.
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
    const result=await page.evaluate(guide=>{
      const check = (pass, detail) => { if (!pass) throw Error(detail); };
      const originals=JSON.stringify(CH),style=STY;
      check(guide.characterDiversity.version===1351,'guide');
      const shapes=new Set(),frames=new Set();
      for(const row of guide.characterCatalog){
        const id=row.id,c=CH[id],p=characterFace(c,id);
        check(p.design&&row.portrait.contour===p.design.form,id+' design');
        check(JSON.stringify(castCatalog({...c,nama:'Uji'},id))===JSON.stringify(row.portrait),id+' rename');
        for(const yaw of [-1.05,-.63,0,.63,1.05]){
          const d=headContour(yaw,p,.85);
          check(!/NaN|Infinity/.test(d)&&d.endsWith('Z'),id+' outline');
        }
        shapes.add(headContour(0,p));
        if(row.portrait.glasses)frames.add(row.portrait.glasses);
        const edited=characterFace({...c,wajah:'oval'},id);
        check(edited.key==='oval'&&!edited.design,id+' manual');
      }
      check(shapes.size>=24&&frames.size===4,'cast variety');
      check(!characterFace(CH.A,'Z9').design,'new user character');
      check(characterFace({...CH.Q2,badan:'anak'},'Q2').key==='anak','age');
      STY='chibi';check(!characterFace(CH.Q3,'Q3').design,'chibi');STY=style;
      check(JSON.stringify(CH)===originals,'mutated cast');
      const render=(id,view)=>{
        $('tx').value='3 | kamar | siang | '+id+':tenang:menoleh'+view+' | zoom_wajah';
        check(load(),$('err').textContent);
        const sample=t=>{
          frame(t);
          const r=RC[id+(view?'F':'')],pupils=view?r.fp:r.pp;
          r.lenses.forEach((lens,i)=>{
            check(lens.getAttribute('data-frame')===castCatalog(CH[id],id).glasses,id+' rim');
            check(lens.getAttribute('transform')===pupils[i].getAttribute('transform'),id+' gaze');
            check(lens.getAttribute('transform')===r.lensGlints[i].getAttribute('transform'),id+' glint');
          });
          return r.lenses.map(l=>l.outerHTML).join('');
        };
        const before=sample(.42);sample(1.9);
        check(before===sample(.42),id+' seek');
      };
      for(const id of ['D','M','O','P3','Q7','R6'])for(const view of ['',':depan'])render(id,view);
      return {cast:guide.characterCatalog.length,outlines:shapes.size,frames:frames.size};
    },guide);
    console.log(result);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
