// Run with node tests/emotional-memory.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=675);
    const report=await page.evaluate(info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      function sample(i,t){
        const sc=SC[i],q=sc.cs[0];
        frame(outputAt(sc,sc.s+t));
        const r=RC[q.id+(q.v?'F':'')],state=actorState(sc,q,t,sc.s+t);
        const e=expressionFor(sc,q,t,state),v=affectAt(q,t);
        check(!/NaN|Infinity/.test(r.g.outerHTML),'finite '+i);
        return {v,e,shoulder:state.P.shrug,head:state.P.ht};
      }
      play(info.examples);
      const refs=SC.map((_,i)=>JSON.stringify(sample(i,1.35)));
      for(let i=SC.length-1;i>=0;i--)check(refs[i]===JSON.stringify(sample(i,1.35)),'seek '+i);
      check(!sample(2,1).v,'other actor');
      const smile=sample(3,1);
      check(smile.v.sad>.2&&smile.e.c>0&&smile.e.te>.1,'smile and tears after absence');
      check([...RC.AF.g.querySelectorAll('[data-recovery-eye]')].some(n=>+n.getAttribute('opacity')>0),'waterline');
      check(sample(7,1).v.anger>sample(7,2.8).v.anger,'anger recovery');
      check(sample(9,.4).v.alarm>sample(9,2.4).v.alarm,'fear recovery');
      const line=(face,action='diam:depan',id='A')=>'4 | kamar | malam | '+id+':'+face+':'+action+' | statis';
      function after(face,action){
        play([line(face),line('tenang',action)]);
        return sample(1,1.4);
      }
      check(after('sedih~kuat').v.water>after('sedih~halus').v.water,'intensity');
      check(!after('sedih','diam:depan:pasif').v,'passive');
      check(!after('sedih','lihat_hp:hp').e.afterTears,'task');
      play([line('menangis'),line('senang','diam:depan:bicara')+' | | Gue masih bisa senyum.']);
      const talk=sample(1,1.2);
      check(talk.e.afterTears>0,'speech and memory');
      const q=SC[1].cs[0],state=actorState(SC[1],q,1.2,5.2),e={...talk.e};
      memoryFace(q,1.2,e,state);
      for(const k of ['w','o','c','speechJaw','speechRound'])check(e[k]===talk.e[k],'speech '+k);
      RM=true;check(!affectAt(q,1),'reduced');RM=false;
      play([line('tenang')]);check(!sample(0,1).v,'reload reset');
      play([line('sedih@1.1>lega@1.32>sedih')]);
      const actor=SC[0].cs[0];
      for(const at of [1.1,1.32]){
        const a=affectAt(actor,at-.00001),b=affectAt(actor,at+.00001);
        for(const k of ['water','sad','load'])check(Math.abs(a[k]-b[k])<.001,'interrupt '+at+' '+k);
      }
      play([line('sedih@1.5>lega','jalan@2>berdiri@2')]);
      check(SC.length===2,'split');
      const left=affectAt(SC[0].cs[0],2),right=affectAt(SC[1].cs[0],0);
      check(left.sad>0&&Math.abs(left.sad-right.sad)<1e-6,'split recovery');
      const ids=Object.keys(CH),rates=new Set();
      for(const id of ids){
        play([line('takut@1.5>lega','diam:depan',id)]);
        const v=sample(0,2.55).v;
        check(v.alarm>0&&Number.isFinite(v.breath),id);
        rates.add(v.alarm.toFixed(3));
      }
      check(rates.size>1,'individual temperament');
      return {actors:ids.length,rates:rates.size,shots:refs.length};
    },guide.emotionalMemory);
    console.log(report);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
