// Run with node tests/object-evolution.cjs after installing Playwright and Chromium.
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
    const report=await page.evaluate(({examples,conditions})=>{
      const check=(ok,name)=>{if(!ok)throw Error(name)};
      const play=lines=>{$('tx').value=lines.join('\n');check(load(),$('err').textContent)};
      const root=$('sv'),get=q=>root.querySelector(q);
      const probe=mk('g',{visibility:'hidden'},root),bounds=[];
      const totals=[OD,PROP].map((dict,i)=>{
        let count=0;
        for(const [id,item] of Object.entries(dict)){
          const svg=i?item:item.s;
          if(!svg?.includes('data-evolved='))continue;
          probe.innerHTML=svg;
          const detail=probe.querySelectorAll('[data-evolved]');
          check(detail.length===1&&!/NaN|Infinity/.test(svg),id);
          const after=probe.getBBox();
          detail[0].remove();
          const before=probe.getBBox();
          for(const k of ['x','y','width','height'])if(Math.abs(before[k]-after[k])>.01)
            bounds.push([id,k,before[k],after[k]]);
          count++;
        }
        return count;
      });
      probe.remove();
      play(examples.concat(examples));
      const shots=['[data-object-wear]','[data-evolved="kasur_double"]','[data-device-pose="tertutup"]',
        '[data-evolved="laptop_besar"]','[data-evolved="hp"]','[data-sprung-body]','[data-vehicle-wheel]',
        '[data-dew]','[data-bowl-grip]','[data-bag-mouth]','[data-evolved="kotak_pendingin"]'];
      const record=i=>{
        frame(i*3+1.45);
        const q=shots[i%11],node=get(q);
        check(node,q);
        if(i%11===3)check(!get('[data-device-pose]'),'laptop still closed');
        if(i%11===9)check(+node.getAttribute('opacity')>0,'bag shut');
        return node.outerHTML;
      };
      const first=Array.from({length:22},(_,i)=>record(i));
      for(let i=21;i>=0;i--)check(first[i]===record(i),'seek '+i);
      const transforms=q=>[16,16.3,16.6].map(t=>{frame(t);return get(q)?.getAttribute('transform')});
      const suspension=transforms(shots[5]),rotation=transforms(shots[6]);
      RM=true;
      check(new Set(transforms(shots[5])).size===1,'reduced motion');
      RM=false;
      LITE=true;
      check(new Set(transforms(shots[5])).size===1,'lite suspension');
      frame(1);
      check(get(shots[0]).style.display==='none','lite wear');
      LITE=false;
      const lines=Object.entries(conditions).flatMap(([id,states])=>states.flatMap(state=>{
        const base='3 | kantor | siang | D:tenang:diam | luas | meja_belajar:tengah:besar, '+id+':tengah:sedang:meja';
        return [base+':kondisi_'+state,base];
      }));
      play(lines);
      const poses=Object.values(conditions).flat().flatMap(s=>[s,s]);
      poses.forEach((s,i)=>{
        frame(i*3+1);
        const asset=SC[i].assets.find(a=>a.objectPose===s);
        check(asset,s+' '+i);
        if(asset.id==='lampu_meja'){
          const light=get('[data-task-lamp="lampu_meja"]');
          check(+(light?.getAttribute('opacity')||0)===({redup:.34,nyala:1,mati:0})[s],s);
        }else{
          const cover=get('[data-device-pose]');
          check(['terbuka','aktif'].includes(s)?!cover:cover?.dataset.devicePose===s,asset.id+' '+s);
        }
      });
      $('tx').value=examples[2].replace('kondisi_tertutup','kondisi_redup');
      check(!load(),'invalid condition');
      return {totals,bounds,suspension,rotation,shots:first.length,poses:poses.length};
    },guide.objectEvolution);
    console.log(report);
    assert.deepEqual(report.totals,[31,14]);
    assert.deepEqual(report.bounds,[]);
    for(const row of [report.suspension,report.rotation])assert.ok(new Set(row).size>1);
    assert.deepEqual(errors,[]);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
