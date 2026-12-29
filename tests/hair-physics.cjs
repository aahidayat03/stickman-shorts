// Run with node tests/hair-physics.cjs after installing Playwright and Chromium.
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
    const result = await page.evaluate(() => {
      const check = (pass, detail) => { if (!pass) throw Error(detail); };
      const near=(a,b)=>Math.abs(a-b)<1e-6;
      const play=lines=>{
        $('tx').value=lines.join('\n');
        check(load(),$('err').textContent);
      };
      const line=(tags,pose='Q7:tenang:lihat_hp')=>'4 | taman | siang,'+tags+' | '+pose+' | statis';
      // A gust may bend a lock but must never stretch the underlying links.
      for(const u of [-1,0,1]){
        const chain=hairChain(3,-9,60,.2,u,.43*u,6);
        check(chain[0][0]===3&&chain[0][1]===-9,'root');
        for(let i=1;i<chain.length;i++)
          check(near(Math.hypot(chain[i][0]-chain[i-1][0],chain[i][1]-chain[i-1][1]),10),'length');
      }
      const left=line('angin_kencang,angin_kiri');
      const right=line('angin_kencang,angin_kanan');
      play([left,right,line('angin_mereda,angin_sedang')]);
      const first=stageWind(SC[0],4),second=stageWind(SC[1],0);
      check(near(first.hairFlow,second.hairFlow),'cut');
      const crossing=stageWind(SC[1],.42);
      check(Math.abs(crossing.flow)<.01&&crossing.hairFlow<-.06,'direction lag');
      const snap=t=>{
        frame(t);const r=RC.Q7;
        const parts=[r.bobBack,r.backStrands,r.hairFringe,r.hairMarkFringe];
        check(parts.every(n=>n&&!/NaN|Infinity/.test(n.outerHTML)),'geometry');
        return parts.map(n=>n.getAttribute('d')).join('|');
      };
      // Full profile, strong wind toward the face. The near lock must
      // remain on its own side of the local neck centre.
      snap(4.3);
      for(const direction of [-1,1]){
        const r=RC.Q7;
        hangingHair(r,r.bobBack,{turn:direction},direction*1.28,direction*.58,false);
        const lock=document.createElementNS('http://www.w3.org/2000/svg','path');
        const path=r.bobBack.getAttribute('d').split('M')[direction===1?1:2];
        lock.setAttribute('d','M'+path);
        for(let i=0;i<=20;i++)
          check(lock.getPointAtLength(lock.getTotalLength()*i/20).x*direction<0,'neck crossing');
      }
      const reference=snap(4.3);
      check(reference!==snap(5.6)&&snap(4.3)===reference,'seek');
      play([left+' | | | @freeze: 0.6']);
      check(snap(2.1)===snap(2.5),'freeze');
      RM=true;play([right]);const quiet=snap(1);
      play([left]);check(quiet===snap(1),'reduced motion');
      RM=false;
      for(const style of ['kuncir','ekor_tinggi','kepang','sanggul']){
        CH.B.gaya=style;CH.B.acc=[];
        if(RC.B){RC.B.g.remove();delete RC.B}
        play([line('angin_kencang,angin_kiri','B:tenang:menoleh')]);
        for(const t of [0,.15,.31,.6,.8,1.4]){
          frame(t);
          const r=RC.B;
          check(r.pt.getAttribute('cx')===r.ponyTie.getAttribute('cx'),'tie '+style);
          if(style==='kuncir'||style==='ekor_tinggi')
            check(r.tailLock.getAttribute('d').endsWith('Z')&&r.tailCenter.every(Number.isFinite),'tail '+style);
        }
      }
      return 'wind, gravity, length, seek, freeze and ties OK';
    });
    assert.deepEqual(errors,[]);
    console.log(result);
  } finally {await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
