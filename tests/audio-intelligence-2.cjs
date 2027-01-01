// Run with node tests/audio-intelligence-2.cjs after installing Playwright and Chromium.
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
      const [voice,street,park]=guide.audioIntelligence2.examples;
      $('autoSound').checked=true;
      start(street);
      const car=SoundEffects.events().find(c=>c.id==='mobil_lewat');
      check(car&&car.motion&&car.duration>0,'vehicle');
      const rate=24000,n=Math.round(TOT*rate);
      const pcm=[0,1].map(c=>SpeechTrack.mixedBlock(0,n,c));
      const offline=new OfflineAudioContext(2,n,rate);
      SoundEffects.capture(offline,offline.destination,TOT).start();
      const rendered=await offline.startRendering();
      function balance(channels){
        const ratio=t=>{
          const at=Math.round((car.time+t*car.duration)*rate);
          const energy=channels.map(ch=>ch.slice(at,at+2400).reduce((s,x)=>s+x*x,0));
          return energy[1]/energy[0];
        };
        return [ratio(.17),ratio(.81)];
      }
      const preview=balance([rendered.getChannelData(0),rendered.getChannelData(1)]);
      const mp4=balance(pcm);
      check(mp4[1]>mp4[0]&&preview.every((x,i)=>Math.abs(x-mp4[i])<.1),'pan '+[preview,mp4]);
      for(const c of [0,1]){
        const partial=SpeechTrack.mixedBlock(18761,5301,c);
        check(partial.every((v,i)=>Number.isFinite(v)&&v===pcm[c][18761+i]),'seek');
      }
      start(voice+'\n'+voice);
      const bed=SoundEffects.events().filter(c=>c.id==='kafe');
      check(bed.length===1&&Math.abs(bed[0].duration-TOT)<.001,'continuous ambience');
      for(const [bg,surface] of [['taman','rumput'],['kafe','kayu'],['jalan_kota','keras'],['jalan_kota','basah']]){
        start(park.replace('taman',bg).replace('pagi',surface==='basah'?'pagi,hujan':'pagi'));
        check(SoundEffects.events().some(c=>c.surface===surface&&Number.isFinite(c.x)),surface);
        check(SpeechTrack.mixedBlock(0,rate*4,0).every(Number.isFinite),'finite steps');
      }
      start('8 | kafe | malam | A:tenang:minum:gelas:depan | statis');
      const sips=SoundEffects.events().filter(c=>c.id==='minum');
      check(sips.length===2&&sips.every(c=>drinkUsageCycle(SC[0].cs[0],sourceAt(SC[0],c.time)+.001).contact),'sips '+sips.length);
      start(voice);
      await SpeechTrack.ready();
      async function tone(amplitude){
        const bytes=new Uint8Array(44+rate*4),v=new DataView(bytes.buffer);
        for(const [i,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])bytes.set(new TextEncoder().encode(s),i);
        for(const [i,x] of [[4,bytes.length-8],[16,16],[24,rate],[28,rate*2],[40,bytes.length-44]])v.setUint32(i,x,true);
        for(const [i,x] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(i,x,true);
        for(let i=0;i<rate*2;i++){
          const freq=i<rate?200:4000;
          v.setInt16(44+i*2,i>rate*.65&&i<rate?0:Math.sin(i*freq*Math.PI*2/rate)*amplitude,true);
        }
        const data='data:audio/wav;base64,'+btoa(String.fromCharCode(...bytes));
        await SpeechTrack.restore({data,speaker:'A',enabled:true},false);
      }
      await tone(32767);
      const sig=t=>SpeechTrack.activity(SC[0].cs[0],t);
      check(sig(.4).brightness<.1&&sig(1.4).brightness>.9&&sig(.85).level===0,'brightness');
      check(sig(1.02).attack>sig(1.5).attack&&SpeechTrack.auditVoice().hot,'attack / clipping');
      await tone(390);
      check(SpeechTrack.auditVoice().quiet&&!SpeechTrack.auditVoice().hot,'quiet');
      return {mp4,preview};
    },guide);
    assert.deepEqual(errors,[]);
    console.log('audio 2 OK',results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
