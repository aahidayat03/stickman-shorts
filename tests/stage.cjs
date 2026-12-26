// Run with node tests/stage.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function play(line){
        $('tx').value=line;
        check(load(),$('err').textContent);
        frame(.65);
      }
      const show=(bg,weather,cast,cam='statis')=>play('4 | '+bg+' | '+weather+' | '+cast+' | '+cam);
      const stats={};
      const sample=t=>{
        frame(t);
        check(!$('sv').querySelector('[transform*="NaN"],[opacity*="NaN"],[d*="NaN"],[cx*="NaN"]'),'bad geometry');
        return ['cam','ridge-depth','stage-optics','road-ripples'].map(id=>id==='cam'?$(id).getAttribute('transform'):$(id).outerHTML).join('');
      };
      const replay=()=>{
        const a=sample(1.4);sample(3.4);check(a===sample(1.4),'seek '+$('tx').value);
      };
      show('taman','sore','K:senang:jalan:kanan','sutradara:K:halus');
      replay();
      check($('ridge-depth').style.display!=='none','ridge layer');
      check(document.querySelectorAll('[data-penumbra]').length>=3,'penumbra');
      const sc=SC[0],actor=sc.cs[0];
      for(let i=0;i<90;i++){
        const t=.7+i/30,c=cameraFor(sc,t),s=actorState(sc,actor,t,t);
        check(Math.abs((s.head[0]-c.x)*c.z)<160,'head cropped');
        check((s.footY-c.y)*c.z+320<640,'foot cropped');
      }
      show('kafe','siang','D:tenang:diam:depan');
      replay();
      stats.windows=$('stage-optics').windows.filter(p=>p.g.style.display!=='none').length;
      show('jalan_kota','malam,hujan,angin_sedang','Q9:sedih:jalan:kanan');
      replay();
      stats.lamps=$('stage-optics').lamps.filter(p=>p.g.style.display!=='none').length;
      stats.rainLayers=new Set(RL.filter(l=>l.style.display!=='none').map(l=>l.dataset.rainDepth)).size;
      stats.rings=Array.from($('road-ripples').children).filter(n=>+n.getAttribute('opacity')>.02).length;
      check(stats.windows>0&&stats.lamps>0,'light sources');
      check(stats.rainLayers===3&&stats.rings>0,'rain layers');
      const A={oc:[10,18,30],sil:0};
      const front=nightExposure(A,false,.54,true),back=+$('night-backdrop').getAttribute('opacity');
      check(front<.54&&Math.abs(front+back*(1-front)-.54)<1e-6,'night exposure');
      check(nightExposure({...A,sil:1},false,.54,true)===.54,'silhouette');
      LITE=true;sample(1);
      check(['road-ripples','stage-optics','ridge-depth'].every(id=>$(id).style.display==='none'),'lite');
      LITE=false;
      show('kamar','malam,lampu_hangat','A:tenang@1.6>kaget:diam:depan','sutradara:A:halus');
      replay();
      const shot=SC[0],q=shot.cs[0];
      stats.zoom=[1.37,2.04,3.65].map(t=>cameraFor(shot,t).z);
      stats.boost=reactionDolly(shot,q,2.04);
      check($('road-ripples').style.display==='none','wet room');
      check(stats.boost>0&&stats.zoom[1]>stats.zoom[0]&&stats.zoom[1]>stats.zoom[2],'dolly');
      RM=true;check(!reactionDolly(shot,q,2.04),'reduced');
      RM=false;
      return stats;
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
