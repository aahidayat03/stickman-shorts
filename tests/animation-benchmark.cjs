// CHROMIUM_PATH=/usr/bin/chromium node tests/animation-benchmark.cjs [baseline.html]
// Measure JS + SVG layout, excluding screen paint and video encoding.
const {chromium,devices}=require('playwright');
const path=require('node:path');
const assert=require('node:assert/strict');
const scripts={
 phone:'12 | kamar | malam,lampu_hangat | A:senang~halus@6.4>sedih:membaca_hp:hp:depan | sutradara | | | sfx:notifikasi@1.4:27 | @isi: A.hp=Maaf, lamaran kerja kamu belum lolos seleksi.',
 cafe:'8 | kafe | pagi | A:sedih:diam:depan, B:senang:diam:depan, C:tenang:diam:depan | sutradara',
 rain:'8 | jalan_kota | malam,hujan | A:sedih:jalan:kanan | sutradara'
};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const current=path.resolve(__dirname,'../index.html'),base=process.argv[2];
  const versions=base?[base,current,current,base]:[current];
  const samples={},images=new Map();
  for(const [pass,file] of versions.entries()){
   const p=await b.newPage({...devices['iPhone 13'],deviceScaleFactor:1});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('http://localhost:3000/**',r=>r.fulfill({path:file,contentType:'text/html; charset=utf-8'}));
   await p.goto('http://localhost:3000/');
   const version=await p.evaluate(()=>APP_VERSION);
   const group=samples[version]??={};
   for(const [key,line] of Object.entries(scripts)){
    const times=await p.evaluate(line=>{
     $('tx').value=line;if(!load())throw Error($('err').textContent);
     const times=[];
     for(let i=-20;i<180;i++){
      const start=performance.now();drawSceneFrame(1.2+i/30,true);$('cam').getBBox();
      if(i>=0)times.push(performance.now()-start);
     }
     if(LITE||RM)throw Error('full quality required');
     return times;
    },line);
    (group[key]??=[]).push(...times);
    if(base&&pass===0)images.set(key,[]);
    if(base&&pass<2){
     for(const t of [1.35,4.1,6.9]){
      await p.evaluate(t=>drawSceneFrame(t,true),t);
      const png=await p.locator('#sv').screenshot();
      const frames=images.get(key);
      if(process.env.FRAMES)require('fs').writeFileSync(path.join(process.env.FRAMES,version+'-'+key+t+'.png'),png);
      if(frames.length>=3)console.log(key,t,'identical',frames[frames.length-3].equals(png));
      frames.push(png);
     }
    }
   }
   assert.deepEqual(errors,[]);await p.close();
  }
  for(const [version,group] of Object.entries(samples))for(const [key,times] of Object.entries(group)){
   times.sort((a,b)=>a-b);
   const q=f=>times[Math.floor(f*times.length)].toFixed(2);
   console.log(version,key,times.length,'frames, median',q(.5),'ms, p95',q(.95),'ms');
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
