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
      const close=(x,y)=>Math.abs(x-y)<.01;
      for(const [id,[axis,expected]] of Object.entries(WORLD_DIMENSIONS)){
        const b=fullObjectBounds(id),z=objectBaseScale(id)*.8;
        check(close((axis==='w'?b.width:b.height)*z,expected),'medium '+id);
      }
      for(const [id,value] of Object.entries(PROP_SIZE_INFO)){
        if(!/^(hp|hp_pegang|hp_pegang_d|buku_baca|buku_baca_d|gelas|kopi|botol|botol_air)$/.test(id))continue;
        check(close(handoverBounds(id).height,value.target),'grip scale '+id);
      }
      const shot=(bg,items,actor='A:tenang:diam:depan')=>play('5 | '+bg+' | siang | '+actor+' | luas | '+items);
      const item=id=>SC[0].assets.find(a=>a.source==='object'&&a.id===id);
      for(const bg of ['kafe','kantor','kamar','ruang_tamu']){
        const table='meja_makan:tengah:sedang',cup=', kopi_besar:tengah:sedang:meja';
        shot(bg,table+cup);
        const width=item('meja_makan').sx,scale=item('kopi_besar').sx;
        shot(bg,table+':lantai_jauh'+cup);
        const rear=item('meja_makan'),coffee=item('kopi_besar'),ratio=rear.sx/width;
        check(ratio>.65&&ratio<.9&&close(coffee.sx/scale,ratio),'perspective '+bg);
        check(coffee.mountKey===rear.key&&coffee.depth===rear.depth,'support '+bg);
        check(close(placementFootprint(rear).bottom,BG[bg].g-60),'floor '+bg);
        frame(3);frame(.65);
        check(close(item('kopi_besar').sx,scale*ratio),'seek '+bg);
      }
      for(const id of ['motor_skuter','sepeda_bmx','mobil_taksi']){
        shot('jalan_kota',id+':kiri:sedang:lantai:melaju_kanan',id==='mobil_taksi'?'A:tenang:diam':'A:tenang:duduk:naik_'+id);
        check($('near').drivePlane.getAttribute('display')==='inline','missing driving lane');
        const a=item(id);
        check(a.physicsPlan.dx>0,'vehicle stuck '+id);
        check($('distant-life').car.getAttribute('display')==='none','overlapping cars');
        for(const t of [.4,2,4,.4]){
          frame(t);
          check(!$('cam').querySelector('[transform*="NaN"],[transform*="Infinity"]'),'wheel geometry');
          if(id!=='mobil_taksi')check(Number.isFinite(riderPoint(SC[0].cs[0],t,'seat').x),'rider '+id);
        }
      }
      shot('jalan_kota','');
      check($('near').drivePlane.getAttribute('display')==='none','curb restoration');
      shot('parkir','');
      check($('near').querySelectorAll('[data-parked-car]').length>=4,'parking rows');
      shot('trotoar','');
      check($('near').querySelector('[data-asset="lampu_jalan"]').getBoundingClientRect().height>RC.AF.g.getBoundingClientRect().height,'lamp height');
      const indoor=Object.keys(BG).filter(bg=>!BG[bg].sk);
      for(const bg of indoor){
        const g=BG[bg].g,ratio=roomDepthScale(bg,g+ROOM_REAR_FLOOR);
        check(close(roomDepthScale(bg,g),1)&&ratio>0&&ratio<1,'room plane '+bg);
      }
      return {indoor:indoor.length,profiles:Object.keys(WORLD_DIMENSIONS).length,rooms:4,vehicles:3};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
