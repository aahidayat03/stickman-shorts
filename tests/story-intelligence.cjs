// Run with node tests/story-intelligence.cjs after installing Playwright and Chromium.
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
    const results=await page.evaluate(guide=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      function run(lines){
        $('tx').value=lines.join('\n');
        check(load(),$('err').textContent);
        return SC.map(sc=>storyContexts.get(sc));
      }
      const lines=guide.storyIntelligence.examples;
      const [loss,walk,question,mask,news]=lines;
      const plans=run(lines);
      const cue=(i,j,t)=>storyCue(SC[i],SC[i].cs[j],t);
      check(plans[0].mode==='narasi'&&plans[1].prior.loss&&cue(1,0,1).down>0,'carry');
      check(plans[2].relation==='keluarga'&&plans[3].relation==='keluarga','address');
      check(plans[3].event.type==='menutupi'&&cue(3,1,2.5).mask>0&&!cue(3,0,2.5).mask,'mask');
      check(!cue(4,0,.3)&&cue(4,0,2.5).down>0,'late clause');
      const snap=()=>{
        const sc=SC[3],q=sc.cs[1];
        frame(outputAt(sc,sc.s+2.5));
        return JSON.stringify(actorState(sc,q,2.5,sc.s+2.5).P);
      };
      const before=snap();frame(.4);check(before===snap(),'seek');
      const q=SC[3].cs[1],old=storyContexts.get(SC[3]);
      storyContexts.delete(SC[3]);const quiet=snap();storyContexts.set(SC[3],old);
      check(quiet!==before,'pose effect');
      for(const key of ['gesture','response']){
        const saved=q[key];q[key]=key==='gesture'?'tanya':'pasif';
        check(!cue(3,1,2.5),key);q[key]=saved;
      }
      const saved=RM;RM=true;check(!cue(3,1,2.5),'reduced');RM=saved;
      for(const text of ['Gue nggak dipecat.','Gue hampir dipecat.','Kalau gue dipecat?','Dia dipecat?','Gue belum diterima kerja.']){
        check(!storyReading(text).event,text);
      }
      check(!run([mask])[0].event,'no memory on reload');
      check(!run([loss.replace('Adi dipecat','teman gue dipecat'),mask])[1].event,'reported');
      check(!run([loss,walk,walk,walk,mask])[4].event,'expiry');
      check(!run([loss,loss.replace('dipecat','diterima kerja'),mask])[2].event,'recovery');
      check(!run([loss.replaceAll('A:','D:'),mask])[1].event,'identity');
      const row=(cast,line)=>'4 | kafe | sore | '+cast+' | statis | | '+line;
      for(const [tag,mode] of [['dalam_hati','batin'],['monolog','monolog']]){
        const plan=run([row('A:netral:diam:'+tag+', D:netral:diam','Aku harus pergi.')])[0];
        check(plan.mode===mode&&!cue(0,1,2.4),tag);
      }
      const pair='A:netral:diam:bicara:ke_D, D:tenang:diam:ke_A';
      for(const [text,intent] of [['Tolong bantu aku.','minta'],['Gue ngaku.','mengaku'],['Gue gak bisa.','tolak'],['Tumben inget.','sindir'],['Kenapa?','tanya']]){
        check(run([row(pair,text)])[0].intent===intent,text);
      }
      const trio=run([row(pair+', B:netral:diam','Besok aku harus pergi.')])[0];
      check(trio.listener==='D'&&!cue(0,2,2.6),'recipient');
      for(const e of ['marah','netral~halus','tenang+sedih','tenang@1>sedih']){
        run([row(pair.replace('D:tenang','D:'+e),'Aku dipecat.')]);
        check(!cue(0,1,2.3),'explicit '+e);
      }
      const book=run([row('A:tenang:membaca:buku_baca','Aku baca.'),row('A:netral:diam','Buku itu bagus.')]);
      check(book[1].recall,'object memory');
      const beats=run(['Selamat pagi.','Aku dipecat.','Aku dipecat!','Ternyata aku diterima kerja.','Aku sudah sembuh.'].map(s=>row(pair,s))).map(p=>p.beat);
      check(beats.join('/')==='pembuka/konflik/klimaks/twist/penyelesaian','beats '+beats);
      return {beats,examples:lines.length};
    },guide);
    assert.deepEqual(errors,[]);
    console.log(results);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
