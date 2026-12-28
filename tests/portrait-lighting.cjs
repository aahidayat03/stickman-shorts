// Run with node tests/portrait-lighting.cjs after installing Playwright and Chromium.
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
      function start(line){
        $('tx').value=line;
        check(load(),$('err').textContent.slice(0,180));
      }
      const info=guide.portraitLighting;
      check(info.version===1199,'guide');
      // Sweep across the old angle seam. A pair of opposing sources
      // should lose contrast instead of flipping a bright edge.
      const key=(a,amount)=>surfaceKey({x:Math.cos(a),y:Math.sin(a),amount,direction:1});
      const seam=Math.atan2(.75,.66);
      const a=key(seam-.0001,.35),b=key(seam+.0001,.35);
      check(Math.hypot(a.x-b.x,a.y-b.y)<.002,'seam');
      check(key(seam,.25).contrast<.001,'opposed');
      const m=new DOMMatrix(),source={x:30,y:0,range:70,power:1};
      const right=spillStops(source,m,0,0,1,0,30);
      const left=spillStops(source,m.scale(-1,1),0,0,1,0,30);
      check(right[0]===left[3]&&left[0]===right[3]&&right[0]>right[3],'mirrored spill');
      check(spillStops(source,m.translate(200,0),0,0,1,0,30).every(v=>v===0),'range');
      start(info.examples.join('\n'));
      const capture=t=>{
        frame(t);
        const r=RC.AF,emitter=phoneEmitter(r);
        const gradients=[r.clothLight.gradient,r.neckFinish.gradient,...r.armFinish.map(p=>p.gradient)];
        const snapshot=gradients.map(g=>g.node.outerHTML).join('')+r.edgeLight.outerHTML;
        check(!/NaN|Infinity/.test(snapshot),'finite '+t);
        if(emitter)check(gradients.every(g=>g.color.includes('|spill:')),'missing spill '+t);
        else check(gradients.every(g=>!g.color.includes('|spill:')),'stale spill '+t);
        return {snapshot,power:emitter&&emitter.power};
      };
      const day=capture(1.5),night=capture(4.5);
      const arc=RC.AF.screenArc,fill=arc.getAttribute('fill');
      const stops=document.getElementById(fill.slice(5,-1)).children;
      check(stops.length===3&&+stops[2].getAttribute('stop-opacity')===0,'soft glow');
      check(day.power>0&&night.power>day.power,'exposure');
      check(capture(10.5).power===null,'remove phone');
      check(capture(4.5).snapshot===night.snapshot,'seek');
      const saved=LOCAL_LIGHT_FIELD;
      try{
        LOCAL_LIGHT_FIELD=[];
        const g=RC.AF.faceFinish,mat=new DOMMatrix().rotate(27).scale(-2,.62);
        lightGradient(g,mat,0,0,10,'#dda784');
        const x=+g.node.getAttribute('x1'),y=+g.node.getAttribute('y1');
        const nx=-.66*mat.a-.75*mat.b,ny=-.66*mat.c-.75*mat.d;
        check(Math.abs(x*ny-y*nx)<.001&&x*nx+y*ny>0,'gradient direction');
      }finally{LOCAL_LIGHT_FIELD=saved}
      const lite=LITE;
      try{LITE=true;frame(4.5);check(!phoneEmitter(RC.AF),'lite')}finally{LITE=lite}
      return {day:day.power,night:night.power,right,left};
    },guide);
    console.log(results);assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
