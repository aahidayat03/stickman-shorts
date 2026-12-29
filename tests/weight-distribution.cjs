// Run with node tests/weight-distribution.cjs after installing Playwright and Chromium.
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
    const report=await page.evaluate(async()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const play=(id,pose)=>{
        $('tx').value='5 | taman | sore | '+id+':tenang:'+pose+' | statis';
        check(load(),$('err').textContent);
      };
      const at=t=>actorState(SC[0],SC[0].cs[0],t,t);
      let samples=0,over=0,slide=0;
      for(const id of ['A','J','L','N','O','R5']){
        play(id,'diam:depan');
        const first=at(0),origin=first.x-(first.P.hip||0)*first.scale;
        let min=1,max=0;
        for(let i=0;i<=150;i++){
          const state=at(i/30),p=state.P,g=frontSkeleton(id,p),weights=state.footLoad;
          check(weights&&Math.abs(weights[0]+weights[1]-1)<1e-8,id+' total');
          min=Math.min(min,weights[0]);max=Math.max(max,weights[0]);
          for(const j of [1,2]){
            const h=g['H'+j],k=g['K'+j],a=g['A'+j];
            over=Math.max(over,Math.hypot(k[0]-h[0],k[1]-h[1])-60,Math.hypot(a[0]-k[0],a[1]-k[1])-62);
            slide=Math.max(slide,Math.abs(state.x+a[0]*state.scale-origin-(j===1?-12:12)*state.scale));
          }
          samples++;
        }
        check(max-min>.05,id+' no transfer');
      }
      check(over<.01,'overextended leg '+over);
      check(slide<.01,'stance slide '+slide);
      play('A','menunjuk:depan');
      const saved=at(1.5);
      check(Math.abs(saved.footLoad[0]-.5)>.1,'pointing load');
      check((saved.footLoad[1]-saved.footLoad[0])*saved.P.roll>0,'hip alignment');
      at(.2);check(JSON.stringify(at(1.5).footLoad)===JSON.stringify(saved.footLoad),'seek');
      const side={id:'A',v:false},p=M({ph:18,ua:54,fa:12,ub:15,fb:16});
      check(Math.abs(stanceLoad(side,p,1,3)+stanceLoad(side,p,-1,-3))<1e-8,'mirror');
      let left=0,right=0;
      play('A','jalan:depan');
      for(let i=15;i<120;i++){
        const s=at(i/30),w=s.footLoad;
        check(w&&w.every(v=>v>=0&&v<=1),'step pressure');
        if(s.P.a1y<s.P.a2y-4){check(w[0]<.01,'left in air');right++}
        if(s.P.a2y<s.P.a1y-4){check(w[1]<.01,'right in air');left++}
      }
      check(left&&right,'both supports');
      play('A','duduk:depan');check(!at(1).footLoad,'seat isolation');
      RM=true;play('A','diam:depan');check(!at(1).footLoad,'reduced motion');
      return {samples,over,slide,left,right};
    });
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
