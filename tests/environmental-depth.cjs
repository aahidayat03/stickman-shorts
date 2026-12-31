// Run with node tests/environmental-depth.cjs after installing Playwright and Chromium.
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
    const result=await page.evaluate(guide=>{
      const check=(v,msg)=>{if(!v)throw Error(msg)};
      const info=guide.environmentalDepth;
      check(info.version===1609&&guide.guideVersion>=671,'guide');
      const play=lines=>{
        $('tx').value=lines.join('\n');
        check(load(),$('err').textContent);
      };
      play(info.examples);
      const matrix=n=>n.transform.baseVal.consolidate()?.matrix||new DOMMatrix();
      const close=(a,b)=>Math.abs(a-b)<.01;
      for(const [bg,[x,h]] of Object.entries(ROOM_PROJECTION)){
        const floor=BG[bg].g,rows=floorRows(floor-74,floor+290,h,20);
        const step=1/(rows[0]-h)-1/(rows[1]-h);
        for(let i=2;i<rows.length-1;i++){
          check(rows[i]-rows[i-1]>rows[i-1]-rows[i-2],bg+' row growth');
          check(Math.abs(1/(rows[i-1]-h)-1/(rows[i]-h)-step)<.000001,bg+' vanishing line');
        }
        check(close(roomDepthScale(bg,h),0)&&close(roomDepthScale(bg,floor),1),bg+' scale');
      }
      const cam={x:276,y:471,z:1.4};
      const pans=[.88,.73,.48,.30,.17,0,-.076].map(d=>depthPan(cam,d));
      check(pans.every((v,i)=>!i||v.x<pans[i-1].x&&v.y<pans[i-1].y),'plane order');
      check(airDensity(SC[1].A,cam)>airDensity(SC[0].A,cam),'weather');
      const street=t=>{
        frame(t);
        const near=$('near'),road=$('city-carriageway');
        const base=matrix(near.driveLamp),curb=matrix(near.driveCurb);
        check(close(541*base.d+base.f,541+curb.f),'floating lamp');
        check(close(87*base.d+base.f,87),'lamp origin');
        check(road.detail&&+road.detail.getAttribute('opacity')>0,'pavement');
        return [near.driveLamp,road.detail,$('mid').skyline,$('scenic-distance')].map(n=>n.getAttribute('transform')+' '+n.getAttribute('opacity')).join('/');
      };
      const plain=street(1.2);
      const traffic=$('distant-life');
      check(close(matrix(traffic.car).f,490)&&traffic.car.querySelectorAll('[data-tyre-contact]').length===2,'wheels');
      traffic.people.forEach((g,i)=>{
        const m=matrix(g);
        check(close(+g.contact.getAttribute('cy')*m.d+m.f,i?373:392),'walker feet');
      });
      const lane=street(19.3);
      check(lane!==plain&&street(1.2)===plain&&street(19.3)===lane,'lane seek');
      frame(10.65);
      const item=(i,id)=>SC[i].assets.find(a=>a.id===id);
      const table=item(3,'meja_kopi'),seat=item(3,'kursi_makan'),cup=item(3,'kopi_besar');
      const a=placementFootprint(table),b=placementFootprint(seat);
      check(close(table.x,180)&&cup.mountKey===table.key,'authored table');
      check(b.right<=a.left-4.99||b.left>=a.right+4.99,'chair clearance');
      check(close(b.bottom,BG.kafe.g)&&b.right<ROOM_BUILTINS.kafe.span[0],'seat grounded and clear of counter');
      const feet=$('cam').querySelectorAll('[data-furniture-footprint="meja_kopi"] ellipse');
      check(feet.length===2&&[...feet].every((foot,i)=>
        close(+foot.getAttribute('cx'),table.x+(i?55:-55)*table.sx)&&
        close(+foot.getAttribute('cy'),table.groundY)),'table feet');
      const seatNode=assetNode(seat);
      check(close(matrix(seatNode).e,seat.x),'rendered seat');
      check(close(SC[3].ob[seat.objectIndex].mountX,seat.x),'seat mount');
      check($('set-contrast').nextElementSibling===$('floor-reflections'),'weather ordering');
      frame(22.2);
      const rear=item(7,'meja_kopi'),coffee=item(7,'kopi_besar');
      check(rear.sx<table.sx&&coffee.sx<cup.sx&&rear.depth===coffee.depth,'rear support');
      const benchAt=t=>{
        frame(t);
        const bench=$('park-depth-bench');
        check(bench&&document.querySelectorAll('#park-depth-bench').length===1,'bench reuse');
        const order=[...$('chars').children];
        check(order.indexOf(RC.D.g)<order.indexOf(bench)&&order.indexOf(bench)<order.indexOf(RC.A.g),'occlusion '+t);
        return $('cam').getAttribute('transform');
      };
      const wide=benchAt(13.65),zoom=benchAt(16.65);
      check(wide!==zoom,'camera zoom');
      frame(17.99);
      check($('near').contains($('park-depth-bench')),'bench returned');
      frame(1.2);check(!$('park-depth-bench'),'bench leaked');
      check(benchAt(13.65)===wide&&benchAt(16.65)===zoom,'camera seek');
      let samples=0;
      for(const sc of SC)for(const u of [.01,.25,.5,.75,.99]){
        frame(sc.s+sc.d*u);
        check(!$('cam').querySelector('[transform*="NaN"],[d*="NaN"],[transform*="Infinity"]'),'geometry');
        samples++;
      }
      LITE=true;frame(1);
      check(+$('city-carriageway').detail.getAttribute('opacity')===0,'lite');
      LITE=false;RM=true;frame(4);
      check(depthPan(cam,.73).x===0&&depthPan(cam,.73).y===0,'reduced');
      RM=false;
      const room=objects=>'3 | kafe | siang | A:tenang:diam | luas | '+objects;
      play([room('meja_kopi:tengah:sedang, kursi_makan:kecil'),room('kursi_makan:kecil, meja_kopi:tengah:sedang')]);
      check(close(item(0,'kursi_makan').x,item(1,'kursi_makan').x),'reorder');
      play([room('meja_kopi:tengah:sedang, kursi_makan:kanan:kecil')]);
      check(item(0,'kursi_makan').x===280,'authored seat');
      play([room('meja_makan:tengah:besar, kursi_makan:besar, kursi_kantor:besar')]);
      check(SC[0].placementNotes.some(note=>note.includes('sempit')),'tight floor warning');
      return {samples,chair:seat.x,rear:rear.sx/table.sx};
    },guide);
    console.log(result);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
