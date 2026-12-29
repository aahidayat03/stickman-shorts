// Run with node tests/emotional-effects.cjs after installing Playwright and Chromium.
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
      const layer=$('emotion-art'),demo=guide.emotionalEffects.examples;
      const sample=t=>{
        frame(t);
        check(!/NaN|Infinity|undefined/.test(layer.outerHTML),'finite '+t);
        check(layer.children.length<=1,'single actor');
        return layer.firstElementChild;
      };
      check(layer.parentNode===$('cam')&&layer.compareDocumentPosition($('chars'))&Node.DOCUMENT_POSITION_FOLLOWING,'behind actors');
      start(demo.join('\n'));
      const moments=[1.24,2.94,4.45,6.38,9.92,11.23];
      const expected=['doubt','shock','heat','sorrow','relief','joy'];
      const saved=moments.map((t,i)=>{
        const g=sample(t);
        check(g&&g.getAttribute('data-accent')===expected[i],expected[i]);
        check(g.querySelectorAll('path').length===2&&+g.getAttribute('opacity')>0,'paint');
        return g.outerHTML;
      });
      for(let i=moments.length-1;i>=0;i--)check(sample(moments[i]).outerHTML===saved[i],'seek '+i);
      const line='4 | kamar | siang | A:tenang@1>kaget:diam:depan | statis';
      function power(level){
        start(line.replace('kaget','kaget~'+level));
        check(!sample(SC[0].pace.output(.97)),'early');
        const amount=+sample(SC[0].pace.output(1.21)).getAttribute('opacity');
        check(!sample(SC[0].pace.output(2.1)),'late');
        return amount;
      }
      check(power('kuat')>power('halus'),'intensity');
      start('2 | kamar | siang | A:tenang@1.65>sedih:diam:depan | statis\n2 | kamar | siang | A:sedih:diam:depan | statis');
      const a=+sample(1.99).getAttribute('opacity'),b=+sample(2.01).getAttribute('opacity');
      check(Math.abs(a-b)<.12,'continued cue');
      start(line+' | @tema: Kabar dari rumah');
      check(!sample(1.21),'title');
      start('4 | kamar | siang | A:kaget:membaca_hp:depan | dekati_objek:A.hp:halus | | Pesan | @isi: A.hp=Halo');
      check(!sample(.24),'insert');
      start(line.replace('A:tenang@1>kaget:diam:depan','A:kaget:diam:depan, B:sedih:diam:depan'));
      check(sample(.25).getAttribute('data-owner')==='A','priority');
      const flags=[RM,LITE];
      try{
        RM=true;check(!sample(.25),'reduced');
        RM=false;LITE=true;check(!sample(.25),'lite');
      }finally{[RM,LITE]=flags}
      start(line.replace('@1','@1.8')+' | @freeze: 0.8');
      const mid=(SC[0].pace.duration-SC[0].pace.hold)/2;
      const frozen=sample(mid).outerHTML;
      check(sample(mid+.72).outerHTML===frozen,'freeze');
      return expected;
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
