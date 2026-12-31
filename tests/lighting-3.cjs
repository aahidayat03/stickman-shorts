// Run with node tests/lighting-3.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=673);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      const op=n=>+n.getAttribute('opacity');
      const display=()=>LOCAL_LIGHT_FIELD.find(l=>l.kind==='display');
      play(info.examples);
      const shot=(i,age=1.45)=>{
        frame(SC[i].s+age);
        const q=SC[i].cs[0],r=RC[q.id+(q.v?'F':'')];
        check(r.crownEdge.getAttribute('d')===r.hairMass.getAttribute('d'),'crown '+i);
        check(!/NaN|Infinity/.test(r.g.outerHTML),'finite '+i);
        return [r.crownEdge.outerHTML,r.crownRamp.outerHTML,r.faceFinish.node.outerHTML,SHOT_LIGHT.bright].join('');
      };
      const first=SC.map((_,i)=>shot(i));
      for(let i=first.length-1;i>=0;i--)check(first[i]===shot(i),'seek '+i);
      shot(3);
      const spill=$('screen-spills').firstChild;
      check(!display()&&!op(spill),'power off');
      shot(4);
      const panel=display();
      check(panel&&+spill.getAttribute('cx')===panel.x&&op(spill)>0,'halo alignment');
      const near=localLightAt(panel.x+9,panel.y);
      check(near.direct>localLightAt(panel.x-panel.radius,panel.y).direct,'distance');
      shot(5);
      check(display()&&SC[5].cs[0].m==='mengetik_komputer','typing');
      shot(6);
      const shades=[...$('cam').querySelectorAll('[data-foot-cast]')];
      check(shades.some(n=>op(n)>0),'table cast');
      check([...$('cam').querySelectorAll('[data-beam-end]')].some(n=>+n.dataset.beamEnd<BG.kafe.g),'beam cutoff');
      check(!op(spill),'stale screen');
      shot(7);
      const car=LOCAL_LIGHT_FIELD.find(l=>l.kind==='vehicle');
      check(car&&castLightAt(car.x+car.forward*35,car.y+13,true).amount>0,'headlights');
      check(!castLightAt(car.x-car.forward*35,car.y+13,true).amount,'behind car');
      const heat=t=>storyKey(SC[9],t,9).heat;
      check(heat(0)<heat(.26)&&heat(.26)<heat(.52),'emotional transition');
      RM=true;
      check(heat(0)===heat(.52),'reduced motion');
      RM=false;
      shot(4);
      LITE=true;
      frame(SC[4].s+1);
      check(!display()&&!op(spill)&&!op(RC.DF.crownEdge),'lite');
      LITE=false;
      let poses=0;
      for(const [id,conditions] of Object.entries(OBJECT_POSES)){
        if(!DISPLAY_CENTERS[id])continue;
        play(conditions.map(state=>info.examples[4].replace('laptop_besar',id).replace('kondisi_aktif','kondisi_'+state)));
        SC.forEach((s,i)=>{
          frame(s.s+1);
          check(!!display()===!['mati','tertutup'].includes(conditions[i]),id+' '+conditions[i]);
          poses++;
        });
      }
      return {shots:first.length,poses,casts:shades.length};
    },guide.lighting3);
    console.log(report);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
