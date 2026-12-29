// Run with node tests/acting.cjs after installing Playwright and Chromium.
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
      const line=(text,id='A',peer=id==='B'?'A':'B',view='')=>
        '3 | kafe | sore | '+id+':netral:diam'+view+':bicara:ke_'+peer+', '+peer+':netral:diam:ke_'+id+' | statis | | '+text;
      const cases={bantah:'Gue nggak pernah bilang begitu!',sindir:'Tumben inget.',ragu:'Sebenernya…',
        yakinkan:'Percaya sama gue.',heran:'Serius lo?',tanya:'Kenapa lo diam?',sesal:'Maaf ya.'};
      for(const text of ['Hebat banget!','Gue nggak percaya sama dia.','Jangan percaya sama gue.','Apa kabar.'])
        check(!readLineAction(text),text);
      const first=()=>dialogueScore(SC[0],SC[0].cs[0]).beats[0];
      for(const [name,text] of Object.entries(cases)){
        play(line(text));
        const sc=SC[0],q=sc.cs[0],beat=first();
        check(beat.action?.name===name,name+JSON.stringify(beat.action));
        const t=beat.at+beat.duration*beat.action.accent;
        const pose=()=>positionedCore(sc,q,t,t);
        const state=pose(),g=state.dialogue;
        check(g?.timing.stroke>0&&g.weight>0,name+' stroke');
        const before=JSON.stringify(state.P);
        frame(t+.6);frame(t);
        check(JSON.stringify(pose().P)===before,name+' seek');
        const listener=time=>positionedCore(sc,sc.cs[1],time,time).dialogue?.timing.responseAction;
        check(!listener(t)&&listener(beat.end+.42)?.name===name,name+' listener');
      }
      play(line('Gue nggak pernah bilang **begitu**!'));
      check(first().emphasis>first().action.accent,'manual emphasis');
      const q=SC[0].cs[0];
      check(scoredDialogueTiming(SC[0],q,1).accent===first().emphasis,'manual accent');
      q.gesture='tanya';check(!first().action,'manual gesture');q.gesture=null;
      RM=true;check(!first().action,'reduced motion');RM=false;
      play(line(cases.bantah)+'\n'+line(cases.yakinkan));
      const end=SC[0].d,carry=scoredDialogueTiming(SC[0],SC[0].cs[0],end).weight;
      check(carry>0,'carry '+JSON.stringify([carry,first().end,SC[1].cs[0].stage.previous===SC[0].cs[0]]));
      play(line(cases.bantah)+'\n'+line(cases.yakinkan).replace('kafe','taman'));
      check(!scoredDialogueTiming(SC[0],SC[0].cs[0],end).weight,'location cut');
      play('3 | kafe | sore | A:netral:diam:bicara | statis | | Serius lo?');
      check(!first().action,'solo');
      play(line('Sebenernya gue ragu.'));
      const moment=first().at+first().duration*.34,actor=SC[0].cs[0];
      const hesitant=positionedCore(SC[0],actor,moment,moment).dialogue;
      const eye={lk:1,lookY:0};
      lineEyes(actor,hesitant,eye,moment);
      check(eye.lk<1&&eye.lookY>0&&hesitant.timing.hesitation,'avert eyes');
      play(line(cases.bantah).replace(':diam:bicara',':diam:hp:bicara'));
      check(!first().action,'busy hands');
      const styles=new Set();
      for(const id of Object.keys(CH)){
        play(line(cases.bantah,id,undefined,':depan'));
        const beat=first(),t=beat.at+beat.duration*.45;
        frame(t);
        const state=positionedCore(SC[0],SC[0].cs[0],t,t);
        check(state.dialogue?.articulation==='bantah'&&Number.isFinite(state.P.e1),id);
        const rig=RC[id+'F'].g;
        check(rig.getAttribute('data-articulation')==='bantah'&&!/NaN|Infinity/.test(rig.outerHTML),'render '+id);
        styles.add(state.P.e1.toFixed(2));
      }
      check(styles.size>5,'variation');
      return {actors:Object.keys(CH).length,styles:styles.size,carry};
    });
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
