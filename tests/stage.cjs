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
        return ['cam','ridge-depth','stage-optics','road-ripples','scenic-distance','floor-reflections'].map(id=>id==='cam'?$(id).getAttribute('transform'):$(id).outerHTML).join('');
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
      show('hutan','siang,angin_sepoi','R4:senang:lari:kiri');
      replay();
      const optics=$('stage-optics'),distance=$('scenic-distance');
      check(PF.querySelectorAll('[data-fir]').length>=2,'fir crowns');
      check($('near').querySelector('[data-bg-detail="bark"]'),'bark');
      check(distance.woods.style.display===''&&distance.city.style.display==='none','wood depth');
      check(+optics.rays.getAttribute('opacity')>0,'sun shafts');
      const shadows=new Set(),pressure=new Set();
      for(let i=0;i<70;i++){
        frame(.5+i/25);
        const pair=Array.from($('ground-shadows').querySelectorAll('[data-sole-contact]'));
        check(pair.length===2,'sole count');
        const patches=$('ground-shadows').querySelectorAll('[data-foot-pressure] ellipse');
        check(patches.length===4,'heel and toe count');
        patches.forEach((n,j)=>{
          const load=+n.getAttribute('opacity');
          check(load>=0&&load<=1,'pressure range');
          if(+pair[j>>1].getAttribute('opacity')===0)check(!load,'floating pressure');
          pressure.add(load>.2);
        });
        for(const n of pair){
          check(Number.isFinite(+n.getAttribute('cx')),'contact origin');
          shadows.add(+n.getAttribute('opacity')>.25);
        }
      }
      check(pressure.size===2,'foot pressure follows steps');
      check(shadows.size===2,'swing fade');
      RM=true;frame(.8);const sun=optics.spots.getAttribute('d');
      frame(2);check(sun===optics.spots.getAttribute('d'),'reduced light movement');
      RM=false;
      show('taman','sore','A:netral:diam');
      check($('near').querySelector('[data-bg-detail="verge"]').children.length>=6,'flowers');
      show('kafe','sore','D:tenang:diam:depan');
      check(+optics.windows[0].dust.getAttribute('opacity')>0,'window dust');
      check(optics.sun.style.display==='none'&&distance.style.display==='none','indoor reset');
      show('jalan_kota','malam,hujan','D:tenang:diam');
      check(distance.city.style.display===''&&distance.woods.style.display==='none','city depth');
      check(optics.lamps.some(l=>l.g.style.display===''&&+l.cone.getAttribute('opacity')>0),'lamp cone');
      check($('floor-reflections').querySelector('[data-wet-glow]'),'wet glow');
      LITE=true;frame(1);check(distance.style.display==='none','lite scenery');LITE=false;
      play('4 | taman | sore,hujan | A:netral:diam | statis\n4 | jalan_kota | malam | D:tenang:diam | statis');
      frame(4.8);
      check(!$('floor-reflections').querySelector('[data-wet-glow]'),'wetness crossed locations');
      play('4 | jalan_kota | malam,hujan | A:netral:diam | statis\n4 | jalan_kota | malam | A:netral:diam | statis');
      check(outdoorWetness(SC[1],1,SC[1].A,false)>0,'same street dries gradually');
      const wetEntry=atmosphereEntry(0),dryEntry=atmosphereEntry(1);
      check(Math.abs(rainDistance(wetEntry,4)-rainDistance(dryEntry,0))<.001,'rain cut');
      for(let j=0;j<80;j++){
        const step=rainDistance(dryEntry,(j+1)/100)-rainDistance(dryEntry,j/100);
        check(step>=2.499&&step<=7.001,'rain speed '+step);
      }
      const city=t=>{
        frame(t);
        return [$('lamp-glints').outerHTML,RL[0].getAttribute('d'),$('road-ripples').outerHTML].join('');
      };
      const rainy=city(1.24);
      check(+$('lamp-glints').getAttribute('opacity')>0,'lamp glints');
      frame(5.2);
      check($('road-ripples').style.display==='none'&&+$('lamp-glints').getAttribute('opacity')>0,'wet road after rain');
      check(BG_RAIN_SURFACES.every(s=>s.rings.every(r=>+r.node.getAttribute('opacity')===0)),'dry rings');
      check(city(1.24)===rainy,'rain seek');
      LITE=true;frame(1);check(+$('lamp-glints').getAttribute('opacity')===0,'lite reflections');LITE=false;
      play('4 | kafe | malam,hujan | A:tenang:diam | statis\n4 | kafe | malam | A:tenang:diam | statis\n4 | kamar | malam | A:tenang:diam | statis');
      const pane=BG_WINDOW_WEATHER.find(w=>w.view);
      check(pane&&pane.layers&&pane.rain.getAttribute('d'),'window rain');
      const layers=pane.layers,far=layers.far.getAttribute('fill');
      frame(5.4);
      check(pane.layers===layers&&far!==layers.far.getAttribute('fill'),'window depth');
      check(paneWetness(SC[1].A,SC[1],1.4)>0&&paneWetness(SC[2].A,SC[2],0)===0,'window location');
      check(rainTilt({flow:-1})<0&&rainTilt({flow:1})>0,'wind direction');
      play('4 | jalan_kota | malam,hujan | A:tenang:diam | statis | motor_skuter:kiri:sedang:lantai:melaju_kanan');
      frame(1.65);
      const splash=$('weather-contact');
      check(splash&&splash.style.display!=='none'&&Array.from(splash.children).filter(n=>+n.getAttribute('opacity')>0).length===4,'both wheels');
      frame(3.9);
      check(splash.style.display==='none','stopped wheels');
      show('taman','sore,angin_sedang','R7:tenang:jalan:kanan');
      check($('horizon-mist').children.length===3&&$('distance-air').getAttribute('fill')==='url(#horizon-mist)','horizon gradient');
      const detail=t=>{
        sample(t);
        return Array.from($('sv').querySelectorAll('[data-foot-pressure],[data-cheek-bounce],[data-waist-fold],[data-secondary="shirt-hem"],[data-fringe-drift]')).map(n=>n.outerHTML).join('');
      };
      const first=detail(.45);
      check(first!==detail(2)&&first===detail(.45),'visual detail seek');
      LITE=true;sample(.45);
      check(+$('ground-shadows').querySelector('[data-foot-pressure]').getAttribute('opacity')===0,'lite pressure');
      check(+$('distance-air').getAttribute('opacity')===0,'lite horizon');
      LITE=false;
      show('kafe','sore','R7:curiga:menoleh:depan','zoom_wajah');
      check($('sv').querySelector('[data-floor-bevel="kafe"]')&&$('sv').querySelector('[data-bg-detail="plaster"]'),'room surfaces');
      check($('sv').querySelector('[data-cheek-bounce]')&&$('sv').querySelector('[data-waist-fold]'),'portrait details');
      const table=mk('g',{'data-solid':'meja_bulat'});
      const top=mk('ellipse',{cx:0,cy:0,rx:38,ry:9,fill:'#995526'},table);
      finishSurface(table);
      check(top.surfaceLines?.getAttribute('data-surface-lines')==='oval','oval grain');
      const warm=STAGE_DUSK;
      check(warm>0,'warm cafe');
      LITE=true;sample(.5);check(STAGE_DUSK===0,'lite palette');
      finishSurface(table);
      check(top.surfaceLines.getAttribute('display')==='none','lite material');
      LITE=false;sample(.65);check(STAGE_DUSK===warm,'restore palette');
      finishSurface(table);
      check(table.children.length===2&&top.surfaceLines.getAttribute('display')==='inline','reuse grain');
      show('kafe','malam','R7:curiga:menoleh:depan');
      check(STAGE_DUSK===0,'night palette');
      show('kafe','malam,hujan,angin_sedang','A:tenang:diam','luas');
      const artNode=q=>$('cam').querySelector(q);
      const pot=artNode('[data-suspended-pot]'),bus=artNode('[data-view-passer="bus"]');
      check(pot&&bus&&artNode('[data-window-distance="middle"]'),'room depth');
      check($('near').querySelectorAll('[data-fixture-support^="rak-kopi-"]').length===4,'shelf supports');
      const artAt=t=>{
        sample(t);
        return [pot,bus].map(n=>n.getAttribute('transform')).join('/');
      };
      const still=artAt(.65);
      check(still!==artAt(2)&&still===artAt(.65),'repeatable motion');
      check(+artNode('[data-glass-haze]').getAttribute('opacity')>0,'wet glass');
      const mirror=artNode('[data-room-mirror]');
      roomParallax({x:244,y:320,z:1},'kafe');
      check(mirror.transform.baseVal[0].matrix.e<0,'reflection counter motion');
      RM=true;sample(1);
      check(+bus.getAttribute('opacity')===0&&pot.getAttribute('transform').endsWith('rotate(0)'),'quiet room');
      RM=false;LITE=true;sample(1);
      check(+bus.getAttribute('opacity')===0,'lite exterior');
      LITE=false;
      play(['kamar','kamar','kantor','kafe','kamar'].map(bg=>'4 | '+bg+' | siang | A:tenang:diam | luas').join('\n'));
      const skyAt=t=>{sample(t);return artNode('[data-photo-sky]').getAttribute('fill')};
      check(skyAt(.5)===skyAt(4.5),'same room continuity');
      sample(8.5);
      check(artNode('[data-wall-hour]').hasAttribute('transform'),'clock hands');
      const revisit=skyAt(16.5);
      check(revisit!==skyAt(.5)&&revisit===skyAt(16.5),'deterministic return visit');
      show('jalan_kota','malam,hujan','A:tenang:diam','luas');
      check(+artNode('[data-rain-umbrella]').getAttribute('opacity')===1,'umbrellas');
      check(artNode('[data-city-walk]').getAttribute('display')==='inline','city sidewalk');
      const traffic=$('distant-life'),roadway=$('city-carriageway');
      const carAt=t=>{sample(t);return traffic.car.getAttribute('transform')};
      const initial=carAt(.65);
      check(initial!==carAt(2)&&initial===carAt(.65),'city traffic seek');
      const wheels=traffic.car.transform.baseVal.consolidate().matrix;
      check(wheels.a*33>120&&wheels.f===490,'city car height and road contact');
      check(artNode('[data-city-lamp]').getBBox().height>440,'full streetlamp');
      check(+$('city-lamp-reflection').getAttribute('cx')===BG_LOCAL_LIGHTS[0].x,'reflection alignment');
      check($('frame-edge').style.display==='none','no posts in driving lane');
      RM=true;sample(1);
      check(roadway.style.display===''&&traffic.style.display==='none','reduced motion preserves road');
      RM=false;LITE=true;sample(1);
      check(roadway.style.display===''&&traffic.style.display==='none','lite preserves road');
      LITE=false;
      show('taman','siang','A:tenang:diam');
      check(roadway.style.display==='none','road cleanup');
      check(+artNode('[data-rain-umbrella]').getAttribute('opacity')===0&&artNode('[data-city-walk]').getAttribute('display')==='none','park cleanup');
      return stats;
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
