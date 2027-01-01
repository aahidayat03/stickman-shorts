// Run with node tests/animation-optimizer.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=685);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(rows){$('tx').value=rows.join('\n');check(load(),$('err').textContent)}
      play(info.examples);
      const phone=SC[1],plan=phoneLensPlan(phone,phone.cs[0]);
      const read=phone.pace.start+(plan.turn+plan.start+plan.span)/2;
      frame(read);
      const full=$('cam').getAttribute('transform');
      for(let i=0;i<10;i++)adaptPreview(.036,19);
      check(previewCapped&&!previewLite,'intermediate rate');
      for(let i=0;i<40;i++)adaptPreview(.055,36);
      check(previewLite&&!LITE,'auto');
      playFrame(read);
      function playFrame(t){
        // The local script loader shadows the global playback flag.
        window.play=true;try{frame(t)}finally{window.play=false}
      }
      check($('message-insert').getAttribute('display')==='inline','lost message');
      check(!LITE&&frameWork===null,'frame scope');
      drawSceneFrame(read,true);
      check($('cam').getAttribute('transform')===full,'export camera');
      check(BG_PAINT_MODE===false,'export quality');
      for(let i=0;i<90;i++)adaptPreview(.033,10);
      check(previewCapped&&!previewLite,'recovery stage');
      for(let i=0;i<120;i++)adaptPreview(.033,10);
      check(!previewCapped&&!previewLite,'recover');
      const clock='6 | kamar | pagi | A:tenang:diam:depan | statis | jam_besar:kiri:kecil';
      play([clock]);frame(1);
      const hand=OBL[0].querySelector('[data-object-motion-part="second-hand"]');
      const readHand=()=>hand.getAttribute('transform'),original=readHand();
      frameWork={preview:true};
      try{
        animateSceneObjects(SC[0],2,{x:2000,y:400,z:4});
        check(original===readHand(),'offscreen update');
        animateSceneObjects(SC[0],3,{x:180,y:400,z:1});
        check(original!==readHand(),'re-entry');
      }finally{frameWork=null}
      const returned=readHand();frame(1);drawSceneFrame(3,true);
      check(returned===readHand(),'absolute clock');
      const actors=Object.keys(CH);
      let maxRigs=0;
      for(const id of actors){
        play(['4 | kafe | sore | '+id+':tenang:diam:depan | sutradara']);
        frame(2);maxRigs=Math.max(maxRigs,Object.keys(RC).length);
        check(Object.values(RC).every(r=>!r.renderSpec||r.renderSpec.id===id),'retained '+id);
      }
      check(maxRigs<=4,'rig growth');
      const scene='10 | jalan_kota | malam,hujan | A:tenang:diam:depan, B:senang:diam:depan, C:sedih:diam:depan | sutradara';
      play(Array(12).fill(scene));check(TOT===120,'long duration');
      for(let i=0;i<120;i++){
        const t=(i*47)%120+.2;drawSceneFrame(t,true);
        check(!$('sv').querySelector('[transform*="NaN"],[d*="NaN"]'),'seek '+t);
      }
      const seconds=TOT;
      $('clr').click();$('clr').click();
      check(!Object.keys(RC).length&&!SOURCE_SC.length&&!SC.length,'clear');
      $('und').click();check(TOT===seconds,'undo clear');
      return {actors:actors.length,maxRigs,seconds,seeks:120};
    },guide.dramaticRhythm);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
