// Run with node tests/natural.cjs after installing Playwright and Chromium.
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
      const play=script=>{
        $('tx').value=script;
        check(load(),$('err').textContent);
      };
      let frames=0,contacts=0,roll=0;
      function sample(time){
        frame(time);frames++;
        const sc=SC[atT(time)],t=time-sc.s;
        const data=sc.cs.map(q=>{
          const rig=RC[q.id+(q.v?'F':'')],state=rig.renderState,P=state.P;
          check(!rig.g.querySelector('[transform*="NaN"],[d*="NaN"],[opacity="NaN"],[transform*="Infinity"]'),q.id+' invalid at '+time);
          if(q.m==='minum'){
            let plan=state.heldPlan||personalPropPlan(q,state,t);
            if(plan&&plan.contact&&plan.sip>.9999){
              const err=Math.hypot(plan.lip.x-plan.rim.x,plan.lip.y-plan.rim.y);
              check(err<.1,q.id+' lip error '+err);
              const head=heldHead(q,P),mouth=rig.headFacing.mouth;
              const x=head.x+head.scale*(Math.cos(head.angle)*mouth[0]-Math.sin(head.angle)*mouth[1]);
              const y=head.y+head.scale*(Math.sin(head.angle)*mouth[0]+Math.cos(head.angle)*mouth[1]);
              check(Math.hypot(plan.rim.x-x,plan.rim.y-y)<.15,'rendered mouth '+q.id);
              contacts++;
            }
          }
          if(q.m==='jalan')roll=Math.max(roll,Math.abs(P.shoe1),Math.abs(P.shoe2));
          return [P,state.x,state.y,rig.headFacing,rig.satchel?.getAttribute('transform'),
            rig.pack?.getAttribute('transform'),rig.hairFringe?.getAttribute('d'),rig.jewelry?.getAttribute('transform')];
        });
        return JSON.stringify(data);
      }
      function replay(times){
        const forward=times.map(sample);
        times.slice().reverse().forEach((t,i)=>check(sample(t)===forward[times.length-i-1],'seek '+t+' '+$('tx').value));
      }
      for(const style of ['kartun','chibi','stick']){
        $('sty').value=style;$('sty').dispatchEvent(new Event('change'));
        for(const [id,view] of [['A',''],['K',':depan'],['R5',':tiga_perempat_kanan'],['D',':tiga_perempat_kiri']]){
          play('4 | kafe | siang | '+id+':tenang:minum:gelas'+view+' | statis');
          const prior=contacts;
          replay(Array.from({length:15},(_,i)=>.25+i*.23));
          check(contacts>prior,'no sip '+id);
        }
      }
      for(const action of ['memeluk','bersalaman']){
        play('5 | taman | siang | D:senang:'+action+', A:senang:'+action+' | statis');
        check(SC[0].cs.every(q=>q.stage.partner),'missing pair');
        replay([.1,.5,.8,1.15,1.7,2.2,4.5]);
      }
      play('5 | taman | siang | A:netral:memberikan:hp_pegang:ke_B, B:senang:menerima | statis');
      replay([.3,1,2,2.6,3.1,4.2]);
      play('9 | taman | siang | R5:senang:duduk+pakai_kursi_kantor@3>mengetik_komputer+pakai_komputer_desktop@4>berdiri@2:depan | statis | meja_belajar:kanan:besar, komputer_desktop:kanan:sedang, kursi_kantor:tengah:besar');
      replay([.1,2.9,3.12,4.5,5.9,7.05,8.2]);
      for(const id of ['Q9','R4']){
        play('5 | taman | siang,angin_sedang | '+id+':netral:jalan:kanan | statis');
        replay(Array.from({length:26},(_,i)=>.25+i*.14));
      }
      check(roll>2,'missing shoe roll');
      play('2 | taman | siang | A:senang:melambai\n3 | taman | siang | A:tenang:diam');
      check(poseJoinDuration(SC[1].cs[0],SC[0].cs[0])>.35,'raised arm join');
      replay([.3,1.95,1.999,2,2.01,2.21,2.58,4]);
      return {frames,contacts,roll};
    });
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
