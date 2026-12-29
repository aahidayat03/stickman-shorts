// Run with node tests/pacing.cjs after installing Playwright and Chromium.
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
    const result=await page.evaluate(()=>{
      let checks=0;
      const check=(v,msg)=>{checks++;if(!v)throw Error(msg)},near=(x,y)=>Math.abs(x-y)<1e-7;
      const base='4 | taman | siang | A:senang:jalan | statis | | Gas!';
      function apply(text){$('tx').value=text;check(load(),$('err').textContent)}
      for(let [tag,seconds] of [['@tempo: normal',4],['@tempo: cepat',4/1.5],['@tempo: lambat',4/.75],['@tempo: otomatis',4],['@tempo: 3x',4/3],['@slowmo: 0,25x',16],['@ramp: 1x>0.3x>1.5x',4/.775],['@freeze: 0.4',4.4],['@ramp: .5x>2x | @freeze: 0.4',3.6]]){
        apply(base+' | '+tag);
        check(near(TOT,seconds),tag+' duration '+TOT);
        let sc=SC[0],p=sc.pace;for(let k=0;k<=100;k++){
          let t=k*sc.d/100;check(near(sourceAt(sc,outputAt(sc,t)),t),'inverse '+t);check(p.speed(p.output(t))>=0,'finite')}
        }
        for(let tag of ['@tempo: 4x','@tempo: 0x','@slowmo: 1x','@freeze: -1','@ramp: .5','@ramp: 1>bad','@tempo: cepat | @slowmo: .7','@freeze: 1 | @freeze: 2','@tempo: '])check(parse(base+' | '+tag).er.length>0,'accepted '+tag);
        apply(base+' | sfx:bel@1:15 | @slowmo: 0.5x | @freeze: 0.6 | @tema: Tes\n'+base+' | sfx:bel@2:15 | @tempo: 2x');
        check(near(TOT,12.8)&&near(SoundEffects.events()[1].time,11.8),'event '+JSON.stringify(SoundEffects.events()));
        check(near(SoundEffects.events()[0].time,4.2),'cue');
        check(atT(10.79)===0&&atT(10.8)===1,'boundary');
        function snapshot(t){frame(t);return [$('cam').getAttribute('transform'),$('chars').querySelector('g:last-child')?.getAttribute('transform'),$('cap').textContent,RC.A.g.getAttribute('transform')].join(' ')}
        let still=snapshot(6.3);check(still===snapshot(6.7),'freeze motion');snapshot(9);check(still===snapshot(6.4),'seek');
        edl(0,'nar','Baru');edl(0,'theme','Awal');edl(0,'cam','luas');check(SC[0].nar==='Baru'&&SC[0].theme==='Awal'&&SC[0].sfx.length===1&&near(TOT,12.8),'editor '+$('tx').value);
        edl(0,'pace','@tempo: 2x');check(near(TOT,6.2),'pace editor');$('js').value='1';$('js').onchange();check(near(T,4.2),'jump');
        apply('4 | taman | siang | A:senang:jalan@2>berdiri@2 | statis | | Halo | @tempo: 2x | @freeze: 0.5');
        check(TOT===2.5&&SC.length===2&&atT(.98)===0&&atT(1.52)===1,'action steps');
        $('exampleChoice').value='pacing';$('eg').click();check(SC.length===4,$('err').textContent);
        for(let n=0;n<60;n++) {frame(n*TOT/60);check(!$('sv').querySelector('[transform*="NaN"],[d*="NaN"]'),'nan')}
        return {checks,TOT,issues:[...checkQuality().issues.values()]};
      });
      assert.ok(Math.abs(result.TOT-13.85)<1e-8);
      assert.deepEqual(result.issues,[]);
      console.log(result,errors);assert.deepEqual(errors,[]);
    }finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})
