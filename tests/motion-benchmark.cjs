// node tests/motion-benchmark.cjs [index.html] [optional screenshot folder]
// Chromium wall times include layout, not asynchronous painting or video encoding.
const {chromium, devices} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await b.newPage({...devices['iPhone 13'],acceptDownloads:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message))
    await page.route('http://localhost:3000/**',r=>r.fulfill({path:path.resolve(process.argv[2]||path.join(__dirname,'..','index.html')),contentType:'text/html; charset=utf-8'}));
    await page.goto('http://localhost:3000/');
    const scripts=[
     ['diam','melambai','menunjuk','mengangguk','angkat_tangan','diam'].map(m=>'1.6 | taman | siang | A:tenang:'+m+':depan | statis'),
     ['lari','diam'].map(m=>'3 | taman | siang | O:tenang:'+m+':tas_belanja | statis'),
     ['mengambil:pakai_kotak_pendingin','diam','meletakkan:pakai_kotak_pendingin'].map(m=>'4 | taman | siang | D:tenang:'+m+' | statis | kotak_pendingin:tengah:sedang'),
     ['gugup','bosan','sedih'].map(e=>'4 | taman | siang | A:'+e+':diam:depan | statis')
    ];
    for(const [j,lines] of scripts.entries()){
     const data=await page.evaluate(({j,lines})=>{
       $('tx').value=lines.join('\n');if(!load())throw Error($('err').textContent);
       const times=[],diffs=[];let prev;
       for(let i=0;i<72;i++){
        const t=.45+i*.045;
        const start=performance.now();frame(t);$('sv').getBoundingClientRect();
        if(i>=12)times.push(performance.now()-start);
       }
       if(j===0)for(let i=0;i<SC.length*48;i++){
        const t=i/30,sc=SC[atT(t)],p=actorState(sc,sc.cs[0],t-sc.s,t).P;
        if(prev)diffs.push(Math.max(...['e1','e2','s1','s2'].map(k=>Math.abs(p[k]-prev[k]))));
        prev=p;
       }
       times.sort((a,b)=>a-b);
       return {median:times[30],p95:times[56],peak:diffs.length?Math.max(...diffs):null,n:SC.length}
     },{j,lines});console.log(j,data);
     if(!process.argv[3])continue;
     for(const [k,t] of [[1.49,1.88,3.46],[.12,1.43,3.13],[1.38,2.18,4.66],[.84,5.71,9.6]][j].entries()){
      await page.evaluate(t=>frame(t),t);
      await page.locator('#sv').screenshot({path:path.join(process.argv[3],'shot-'+j+'-'+k+'.png'),scale:'css',timeout:10000});
     }
    }
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
