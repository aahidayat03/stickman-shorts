// Run with node tests/dialogue-performance.cjs after installing Playwright and Chromium.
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
    assert.ok(guide.guideVersion>=678);
    const report=await page.evaluate(async info=>{
      function check(value,label){if(!value)throw Error(label)}
      function play(lines){$('tx').value=lines.join('\n');check(load(),$('err').textContent)}
      const style=characterTemperament('A');
      const track=(line,mood='netral',d=2)=>spokenContour(line,d,style,mood,false);
      const vowel=c=>mouthSample(track(c),.5);
      check(vowel('i')[1]>vowel('e')[1]&&vowel('u')[0]<vowel('o')[0],'vowels');
      check(vowel('b')[0]<.02&&vowel('v')[3]>.7,'consonants');
      check(track('Gue-gue takut','gugup').words[1].restart,'stammer');
      check(!track('anak-anak').words[0].restart,'plural');
      check(track('aku perlu uang','sedih').total>track('aku perlu uang','panik').total,'rhythm');
      const score=(i=0)=>dialogueScore(SC[i],SC[i].cs.find(q=>q.b));
      function snap(i,t){
        const sc=SC[i],q=sc.cs.find(q=>q.b);
        frame(outputAt(sc,sc.s+t));
        const state=actorState(sc,q,t,sc.s+t),e=expressionFor(sc,q,t,state);
        for(const actor of sc.cs){
          const r=RC[actor.id+(actor.v?'F':'')];
          check(!/NaN|Infinity/.test(r.g.outerHTML),'SVG '+i+actor.id);
        }
        for(const k of ['o','w','ba','by','cheek','sq','speechRound','speechJaw'])check(Number.isFinite(e[k]),k);
        return JSON.stringify([state.P,state.delivery,e,cameraFor(sc,t)]);
      }
      play(info.examples);
      const samples=SC.flatMap((sc,i)=>[.09,.62,1.36,1.95,2.81].map(t=>[i,t,snap(i,t)]));
      for(const [i,t,data] of samples.reverse())check(snap(i,t)===data,'seek '+i+' '+t);
      const first=SC[0],speaker=first.cs[0],beats=score().beats,word=beats[1];
      const perf=t=>deliveryAt(first,speaker,t);
      check(perf((beats[0].end+word.at)/2).air>0,'inhale');
      check(!deliveryAt(first,first.cs[1],1),'listener');
      check(word.heardAt===word.at+word.duration*word.mouth.stress,'cue');
      check(perf(word.heardAt).hit>.3&&perf(word.heardAt-.09).lead>perf(word.heardAt+.09).lead,'brow lead');
      check(perf(word.heardAt+.08).tail>perf(word.heardAt-.08).tail,'follow through');
      const question=score(1).beats[0];
      check(deliveryAt(SC[1],SC[1].cs[1],question.at+question.duration*.78).lift>.2,'question');
      const hesitant=score(2).beats[0],restart=hesitant.mouth.words[1],face={o:0,w:1};
      applyScriptMouth(SC[2],SC[2].cs[0],hesitant.at+hesitant.duration*(restart.begin+restart.start)/2/hesitant.mouth.total,face);
      check(face.o<.001,'close during restart');
      RM=true;check(!perf(.8),'reduced');RM=false;
      LITE=true;check(!perf(.8),'lite');LITE=false;
      const ids=Object.keys(CH),styles=new Set();
      for(const id of ids){
        play(['3 | kamar | malam | '+id+':senang:diam:depan:bicara | statis | | Aku **bisa** bantu!']);
        const t=score().beats[0].heardAt;
        snap(0,t);
        const d=deliveryAt(SC[0],SC[0].cs[0],t);
        check(d.hit>0,'stress '+id);styles.add(d.head);
      }
      check(styles.size>10,'individual signatures');
      const group=' | kafe | sore | A:gugup:diam:depan:bicara:ke_B, B:netral:diam:depan, C:netral:diam:depan | sutradara:A:halus | | ';
      const dense='Aku perlu **bantuan** untuk membawa semua pesanan ini sebelum toko tutup malam nanti.';
      play(['1'+group+dense,'8'+group+dense]);
      for(const [i,sc] of SC.entries()){
        const b=score(i).beats[0];
        check(b.end<=sc.d&&b.mouth.shapes.length<=Math.round(14*b.duration),'dense '+i);
        for(let k=0;k<=10;k++)snap(i,sc.d*k/11);
      }
      const pages=captionPages(dense),starts=dialoguePages(SC[1],pages,8);
      check(starts.length>1&&starts.every((t,i)=>t>=0&&t<8&&(!i||t>starts[i-1])),'captions');
      play(['4 | kamar | malam | A:tenang:diam:depan:bicara | statis | | Aku mau pulang.']);
      // A synthetic envelope with two bursts and a silent gap.
      const rate=24000,bytes=new Uint8Array(44+rate*8),v=new DataView(bytes.buffer);
      function tag(at,s){bytes.set(new TextEncoder().encode(s),at)}
      tag(0,'RIFF');tag(8,'WAVEfmt ');tag(36,'data');
      for(const [at,value] of [[4,bytes.length-8],[16,16],[24,rate],[28,rate*2],[40,bytes.length-44]])v.setUint32(at,value,true);
      for(const [at,value] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(at,value,true);
      for(let i=0;i<rate*4;i++)v.setInt16(44+i*2,i<rate||i>rate*2.5?8192:0,true);
      const data=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(new Blob([bytes],{type:'audio/wav'}))});
      await SpeechTrack.ready();
      await SpeechTrack.restore({data,speaker:'A',enabled:true},false);
      const scene=SC[0],q=scene.cs[0],audio=t=>deliveryAt(scene,q,t);
      check(audio(.1).hit>audio(1.65).hit&&audio(1.65).hit===0,'recording silence');
      check(audio(1.65).lead===0&&audio(1.65).tail===0,'accent release');
      check(SpeechTrack.mouth(q,1.65,{o:0,w:1}).o===0,'quiet lips');
      const before=snap(0,.1);snap(0,2.85);check(before===snap(0,.1),'audio seek');
      return {actors:ids.length,styles:styles.size,seeks:samples.length,pages:pages.length};
    },guide.dialoguePerformance);
    console.log(report);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
