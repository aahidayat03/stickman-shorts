// Run with node tests/character-dna.cjs after installing Playwright and Chromium.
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
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const info=guide.characterDNA;
      check(info.version===1551,'guide');
      const profiles=new Set(),faces=new Set(),leads=new Set();
      for(const {id,portrait} of guide.characterCatalog){
        const d=portrait.dna,c=CH[id];
        check(JSON.stringify(d)===JSON.stringify(characterDNA(id,CH)),id+' profile');
        profiles.add(JSON.stringify(d));faces.add(JSON.stringify(portraitDNA(id)));leads.add(d.lead);
        const manual=characterFace({...c,wajah:'oval'},id);
        check(!manual.design,id+' manual');
      }
      check(profiles.size===guide.characterCatalog.length&&faces.size===profiles.size&&leads.size===3,'variety');
      function start(line){
        $('tx').value=line;check(load(),$('err').textContent);
        return SC[0].cs;
      }
      const [a,b]=start(info.examples.join('\n'));
      const sample=(q,t)=>{frame(t);return signatureReaction(q,t)};
      const onsetA=sample(a,1.24),onsetB=sample(b,1.24);
      check(onsetA.shoulder&&!onsetA.brow&&onsetB.brow&&!onsetB.shoulder,"distinct leads");
      const first=sample(a,1.68);
      check(first&&first.head&&first.shoulder&&first.brow,'reaction '+JSON.stringify(first));
      check(first.head!==sample(b,1.68).head,'actors');
      sample(a,2.4);check(JSON.stringify(first)===JSON.stringify(sample(a,1.68)),'seek');
      RM=true;check(!sample(a,1.68),'reduced');RM=false;
      for(const pose of ['lihat_hp','diam:depan:bicara','jalan']){
        const [q]=start('3 | kamar | siang | A:senang:'+pose+' | statis');
        check(!sample(q,.68),pose);
      }
      return [profiles.size,leads.size];
    },guide);
    assert.deepEqual(errors,[]);console.log(result);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
