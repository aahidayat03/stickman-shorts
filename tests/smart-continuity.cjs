// Run with node tests/smart-continuity.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=686);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(rows){$('tx').value=rows.join('\n');check(load(),$('err').textContent)}
      const rows=info.examples;
      play(rows);
      check(SC.length===8&&TOT===28,'cafe duration');
      const cup=SC[1].cs[0].stage.assetTarget.key,chair=SC[2].cs[0].stage.support.assetKey;
      check(SC.every(s=>s.cs[0].busana==='denim_laut'&&s.cam==='sutradara'&&s.ob.length===3),'set');
      check(SC.slice(2,7).every(s=>s.assetInitial[cup].hidden&&s.cs[0].carriedAsset.id==='kopi_besar'&&heldHand(s.cs[0])===0),'single cup');
      check(!SC[7].assetInitial[cup].hidden&&!SC[7].cs[0].p,'returned cup');
      check(SC[5].cs[0].stage.seatRise,'stand up');
      for(const i of [3,4]){
        const s=SC[i],q=s.cs[0];
        check(q.stage.support.assetKey===chair&&q.stage.x0===q.stage.x1,'seat '+i);
        for(let f=0;f<=s.d*30;f++){
          let t=f/30,v=actorState(s,q,t,s.s+t),c=cameraFor(s,t);
          let x=180+(v.head[0]-c.x)*c.z,y=320+(v.head[1]-c.y)*c.z,r=headEnvelope(q,v.scale)*c.z;
          check(restProgress(q,t)===1&&x-r>=0&&x+r<=360&&y-r>=0&&y+r<=640,'framing '+i+' '+f);
        }
      }
      function sample(t){
        drawSceneFrame(t,true);
        return JSON.stringify([$('cam').getAttribute('transform'),OBL.map(n=>[n.getAttribute('transform'),n.style.opacity]),FRAME_OUTFITS.A]);
      }
      const times=[.6,6.8,10,12,15.5,19.8,23.8,27.5],snapshots=times.map(sample);
      for(let i=times.length-1;i>=0;i--)check(snapshots[i]===sample(times[i]),'seek '+i);
      check(!checkQuality().issues.size,'demo audit');
      edl(1,'du','5');
      check(SC[1].ob.length===3&&SC[1].d===5&&$('tx').value.split('\n')[1].includes('lanjut'),'edit');
      const first='4 | kamar | malam | A:tenang:diam:depan:busana_denim_laut | sutradara | jam_besar:kiri:kecil';
      play([first,'4 | kamar | lanjut,pagi | A:tenang:diam:busana_bawaan | statis | -']);
      check(SC[1].cs[0].v&&SC[1].cam==='statis'&&!SC[1].ob.length&&!SC[1].cs[0].busana&&SC[1].continuity.air==='pagi','override');
      play([first,'4 | kamar | malam | A:tenang:diam']);
      check(!SC[1].cs[0].v&&!SC[1].ob.length&&!SC[1].cs[0].busana,'legacy');
      check(parse('3 | kamar | lanjut | A:tenang:diam').er.length,'missing previous');
      check(parse(first+'\n3 | kafe | lanjut | A:tenang:diam').er.length,'new room');
      play(['4 | jalan_kota | malam,hujan | A:sedih:lari:kanan:busana_denim_laut | sutradara',
        '4 | kamar | lanjut,malam | A:tenang:diam','4 | kamar | lanjut | A:tenang:diam']);
      const back=SC[1].cs[0].stage;
      check(back.damp>SC[2].cs[0].stage.damp&&back.windDown>0&&back.sorrow>0&&!SC[1].ob.length,'body');
      play(['6 | taman | siang | A:netral:mematikan:pakai_televisi | statis | televisi:kanan:sedang',
        '4 | taman | lanjut | A:tenang:diam']);
      check(SC[1].assetInitial[SC[0].cs[0].stage.assetTarget.key].powered===false,'power');
      play(['4 | kafe | pagi | A:tenang:pegang_hp:hp_pegang, B:tenang:diam | sutradara | | | @isi: A.hp=Kamu diterima.',
        '4 | kafe | lanjut | A:tenang:memberikan:hp_pegang:ke_B, B:tenang:menerima',
        '4 | kafe | lanjut | A:tenang:diam, B:senang:diam',
        '4 | kafe | lanjut | B:senang:diam:tanpa_properti']);
      check(SC[2].itemText.target==='B.hp'&&!SC[2].cs[0].p&&!SC[3].itemText,'handover');
      play(rows.slice(0,3).concat('4 | kafe | lanjut | A:tenang:diam | statis | -'));
      check([...checkQuality().issues.values()].some(v=>v.message.includes('Kursi A')),'missing chair');
      play([first,'4 | kamar | lanjut | A:tenang:diam@2>berdiri@2']);
      check(SC.length===3&&SC.every(s=>s.ob.length===1),'segments');
      play([
        "4 | kafe | siang | A:tenang:pegang_hp:hp_pegang:depan | statis | | | @isi: A.hp=Ini punyamu.",
        "4 | kafe | lanjut | A:tenang:pindah_tangan:depan",
        "4 | kafe | lanjut | A:tenang:diam"
]);
      check(heldHand(SC[2].cs[0])===1&&SC[2].itemText?.text==='Ini punyamu.','grip after swap');
      play(['4 | taman | pagi | A:tenang:diam, B:tenang:diam | statis',
        '2 | taman | lanjut | B:tenang:diam',
        '3 | taman | lanjut | A:tenang:diam']);
      check(SC[0].cs[0].stage.x1===SC[2].cs[0].stage.x0,'position after cutaway');
      const long=[first,...Array(30).fill('4 | kamar | lanjut | A:tenang:diam')];
      play(long);check(TOT===124,'duration');
      for(let i=0;i<124;i++){
        drawSceneFrame((i*47)%124+.1,true);
        check(FRAME_OUTFITS.A==='denim_laut'&&!$('sv').querySelector('[transform*="NaN"],[d*="NaN"]'),'stress '+i);
      }
      return {seconds:TOT,cafe:rows.length,seeks:124};
    },guide.smartContinuity);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
