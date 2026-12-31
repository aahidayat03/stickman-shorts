// Run with node tests/silent-acting.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=679);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      check(info.version>=1617&&info.rules.length>=8,'guide');
      play(info.examples);
      check(SC.length===7&&SC.every(sc=>!sc.nar&&!sc.cs.some(q=>q.b)),'silent demo');
      function snap(i,t){
        const sc=SC[i];
        frame(outputAt(sc,sc.s+t));
        const cast=sc.cs.map(q=>{
          const s=actorState(sc,q,t,sc.s+t),e=expressionFor(sc,q,t,s);
          const r=RC[q.id+(q.v?'F':'')];
          check(!/NaN|Infinity/.test(r.g.outerHTML),'SVG '+i+q.id);
          const values=[s.P.ht,s.P.shrug,e.o,e.c,e.w,e.blink,e.lk,e.lookY,s.heldPlan?.phone?.lower??0];
          check(values.every(Number.isFinite),'invalid '+q.id+JSON.stringify(values));
          return values;
        });
        return JSON.stringify([cast,cameraFor(sc,t)]);
      }
      const samples=SC.flatMap((sc,i)=>Array.from({length:10},(_,k)=>{
        const t=sc.d*(k+.5)/10;return [i,t,snap(i,t)];
      }));
      for(const [i,t,data] of samples.reverse())check(snap(i,t)===data,'seek '+i+' '+t);
      const at=(i,t,j=0)=>stillAt(SC[i].cs[j],t);
      const phone=SC[0].cs[0],first={};
      for(let k=0;k<=240;k++){
        const t=k/30,v=at(0,t);
        for(const key of ['blink','swallow','air','lower','sag'])if(v?.[key]>.01)first[key]??=t;
      }
      check(first.blink>1.2&&first.blink<first.swallow&&first.swallow<first.air&&first.air<first.lower&&first.lower<first.sag,'order '+JSON.stringify(first));
      check(phoneMotion(phone,7.98).lower>.65&&phoneMotion(phone,1).lower===0,'hold phone');
      const peak=(i,key,j=0)=>Math.max(...Array.from({length:70},(_,k)=>at(i,k/20,j)?.[key]||0));
      check(peak(1,'clench')>.5&&peak(2,'swallow')>.5,'mask');
      check(peak(3,'search')>.3&&peak(3,'head')>.3&&reactionDolly(SC[3],SC[3].cs[0],2)>.01,'think');
      check(peak(4,'reach')>.3&&peak(4,'glance')>.3&&!at(4,3)?.reach,'hesitate');
      check(peak(5,'nod',1)>.4&&peak(5,'nod')===0&&peak(5,'exchange')>.4&&peak(6,'smile')>.35,'exchange');
      RM=true;check(!at(1,1)&&phoneMotion(phone,6).lower===0,'motion');RM=false;
      LITE=true;check(!at(1,1)&&!at(0,5),'lite');LITE=false;
      const line=(m,id='A')=>'4 | kamar | malam | '+id+':'+m+' | statis';
      for(const mode of ['sedih:diam:depan:pasif','sedih:diam:depan:bicara','sedih:mengetik_hp:hp:depan','sedih:menggulir_hp:hp:depan','melirik_kiri:diam:depan']){
        play([line(mode)]);check(!at(0,1),mode);
      }
      play([line('sedih:diam:depan')+' | | Gue kecewa.']);
      check(!at(0,1),'narration');
      const loss=line('sedih:diam:depan');
      play([loss,loss,line('netral:diam:depan')]);
      check(at(0,1)?.role==='loss'&&!at(1,1)?.blink&&!at(1,1)?.air&&at(2,1)?.role==='after','aftermath');
      const read=line('sedih:membaca_hp:hp:depan');
      play([read,read]);
      check(Math.abs(phoneMotion(SC[0].cs[0],3.9999).lower-phoneMotion(SC[1].cs[0],0).lower)<.001,'phone cut');
      play([line('sedih:diam:depan:bicara:ke_B, B:tenang:diam:depan')+' | | Gue mau pulang.',
        line('netral:diam:depan, B:tenang:diam:depan')]);
      check(at(1,1,1)?.role==='after'&&!at(1,1,0),'recipient after dialogue');
      play([line('tahan_tangis:diam:depan'),line('netral:diam:depan')]);
      snap(0,1.32);
      const curl=()=>Math.max(RC.AF.h1.stillCurl,RC.AF.h2.stillCurl);
      check(curl()>.35,'fingers close');
      snap(1,1.32);check(curl()===0,'fingers release');
      const ids=Object.keys(CH),speeds=new Set();
      for(const id of ids){
        play([line('tahan_tangis:diam:depan',id),line('gugup:diam',id)]);
        for(const i of [0,1]){
          snap(i,1.26);
          check(at(i,1.26)?.role===(i?'hesitate':'mask'),'acting '+id+i);
        }
        speeds.add(stillTracks.get(SC[0].cs[0]).speed);
      }
      check(speeds.size>10,'timing variation');
      return {actors:ids.length,frames:samples.length,first,speeds:speeds.size};
    },guide.silentActing);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
