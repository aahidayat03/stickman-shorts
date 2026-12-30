// Run with node tests/audio-intelligence.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(async guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      const [street,voice]=guide.audioIntelligence.examples;
      $('autoSound').checked=true;
      start(street+' | @tema: Tunggu!');
      const cues=SoundEffects.events();
      check(cues.some(c=>c.id==='hujan')&&cues.some(c=>c.id==='langkah_kaki'),'rain and steps '+JSON.stringify(cues));
      check(cues.every(c=>c.time>=2.2&&c.time+c.duration<=TOT+.001),'bounds');
      start(street+' | sfx:bel@1:15');
      check(SoundEffects.events().length===1&&SoundEffects.events()[0].id==='bel','manual priority');
      start(voice);
      $('autoSound').checked=false;
      check(!SoundEffects.has(),'opt out');
      $('autoSound').checked=true;
      check(SoundEffects.events()[0].id==='kafe','room');
      const dry=new Float32Array(24000);
      SoundEffects.mix(dry,0);
      const rate=24000,bytes=new Uint8Array(44+rate*8),v=new DataView(bytes.buffer);
      function tag(at,s){bytes.set(new TextEncoder().encode(s),at)}
      tag(0,'RIFF');tag(8,'WAVEfmt ');tag(36,'data');
      for(const [at,value] of [[4,bytes.length-8],[16,16],[24,rate],[28,rate*2],[40,bytes.length-44]])v.setUint32(at,value,true);
      for(const [at,value] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(at,value,true);
      for(let i=0;i<rate*4;i++)v.setInt16(44+i*2,i<rate||i>rate*2.5?8192:0,true);
      const data=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(new Blob([bytes],{type:'audio/wav'}))});
      await SpeechTrack.ready();
      await SpeechTrack.restore({data,speaker:'A',enabled:true},false);
      const q=SC[0].cs[0],sig=t=>SpeechTrack.activity(q,t);
      check(sig(.1).accent>sig(.9).accent&&sig(1.5).level===0,'accent and pause');
      check(SpeechTrack.duck(.7)>.9&&SpeechTrack.duck(2.4)<.05,'recovery');
      const wet=new Float32Array(24000);
      SoundEffects.mix(wet,0);
      const energy=a=>a.slice(12000).reduce((s,v)=>s+v*v,0);
      check(energy(wet)>0&&energy(wet)<energy(dry)*.5,'ducked pcm');
      const mouth=t=>SpeechTrack.mouth(q,t,{w:1,o:0});
      const shapes=Array.from({length:19},(_,i)=>mouth(.05+i*.05).w);
      check(mouth(1.6).o===0&&new Set(shapes).size>2,'visemes '+JSON.stringify(shapes));
      for(const t of [.4,2.8,1.5,.4])frame(t);
      check(sig(2.8).phraseIndex===1,'second phrase');
      const block=SpeechTrack.mixedBlock(22265,5500);
      const tail=SpeechTrack.mixedBlock(25465,2300);check(block.slice(3200).every((v,i)=>v===tail[i]),'seek');
      start(voice+' | @tema: Tunggu!');
      check(SpeechTrack.duck(1)===0&&!SpeechTrack.mixedBlock(0,48000).some(Boolean),'silent title');
      return cues.length;
    },guide);
    assert.deepEqual(errors,[]);
    console.log('audio OK',results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
