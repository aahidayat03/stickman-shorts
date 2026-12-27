// Run with node tests/characters.cjs after installing Playwright and Chromium.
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
      const play=script=>{
        $('tx').value=script;
        check(load(),$('err').textContent);
      };
      for(const view of [':depan',':tiga_perempat_kanan','']){
        play('4 | kafe | siang | D:senang:melambai'+view+' | zoom_wajah');
        const shape=t=>{
          frame(t);
          const rig=RC[SC[0].cs[0].v?'DF':'D'];
          return rig.armFinish.slice(0,2).map(part=>{
            const d=part.shape.getAttribute('d');
            check(d===part.outline.getAttribute('d')&&!/NaN|Infinity/.test(d),'shoulder outline');
            const sleeve=part.shape.getBBox();
            check(Math.abs(sleeve.x+part.half)<.01&&Math.abs(sleeve.width-2*part.half)<.01,'shoulder flush with sleeve');
            return d+part.node.getAttribute('transform');
          }).join('|');
        };
        const original=shape(.4);
        check(original!==shape(1.6)&&original===shape(.4),'shoulder motion and seek');
        LITE=true;shape(.6);LITE=false;
      }
      play('5 | kamar | siang | A:senang:diam:hp:depan | reaksi');
      frame(2.7);
      const adi=RC.AF,span=()=>Math.abs(+adi.u1.getAttribute('x1')-adi.u2.getAttribute('x1'));
      check(span()>1.3*Number(adi.to.getAttribute('stroke-width')),'shoulders must extend beyond shirt');
      check(adi.yoke.getBBox().width>=span()&&adi.yoke.getAttribute('d')===adi.yokeInk.getAttribute('d'),'collar to sleeve');
      const pose=actorState(SC[0],SC[0].cs[0],2.7,2.7).P;
      const turnedBody=frontSkeleton('A',{...pose,twist:.6});
      check(Math.abs(turnedBody.x1-turnedBody.x2)<span(),'foreshortened shoulder span');
      const shoes=adi.footwear.map(p=>{
        const d=p.shape.getAttribute('d'),box=p.shape.getBBox();
        check(d===p.outline.getAttribute('d')&&d===p.window.getAttribute('d'),'shoe layers');
        const sole=d.match(/ (-?[\d.]+) ([\d.]+)L(-?[\d.]+) ([\d.]+)/);
        check(sole&&+sole[2]===+sole[4]&&+sole[1]-sole[3]>box.width*.65,'flat sole');
        check(Math.abs(box.y+box.height-Number(p.foot.getAttribute('ry')))<.001,'floor contact');
        return p.shape.getBoundingClientRect();
      }).sort((a,b)=>a.left-b.left);
      check(shoes[0].right<shoes[1].left,'front shoes overlap');
      const ids=Object.keys(CH);
      let anatomyViews=0;
      for(const id of ids){
        const c=CH[id],profile=anatomy(c);
        const views=['',':depan',':tiga_perempat_kanan'];
        play(views.map(v=>'3 | kamar | siang | '+id+':tenang:diam'+v+' | statis').join('\n'));
        for(const [i,angle] of views.entries()){
          frame(i*3+1);
          const rig=RC[id+(angle?'F':'')],svg=rig.g.outerHTML;
          check(rig.hsc===profile.head,'head scale '+id);
          check(!/NaN|Infinity/.test(svg)&&svg.includes('data-shoe-collar'),'invalid anatomy '+id+' '+angle);
          if(angle)check(svg.includes('data-shoulder-yoke'),'missing shoulder '+id);
          anatomyViews++;
        }
        check(characterHeadScale(c)===profile.head&&profile.neck>0&&profile.palm>0&&profile.arm>0,'anatomy '+id);
      }
      for(const view of ['',':depan',':tiga_perempat_kanan']){
        play('4 | jalan | siang | A:tenang:jalan'+view+' | statis');
        function outline(t){
          frame(t);
          const rig=RC[SC[0].cs[0].v?'AF':'A'];
          check(rig.footwear.every(p=>p.collar.getAttribute('d').includes('Q')),'shoe collars');
          return rig.pantsFolds.map(f=>{
            const line=rig[f.lowerKey],mask=f.calf[0].path;
            check(line.hasAttribute('clip-path')===!LITE,'calf quality switch');
            if(LITE)return '';
            const m=mask.transform.baseVal.consolidate().matrix;
            check(Math.hypot(m.e-line.getAttribute('x1'),m.f-line.getAttribute('y1'))<.001,'knee anchor');
            return mask.getAttribute('d')+mask.getAttribute('transform');
          }).join('|');
        }
        const first=outline(.7);
        check(!/NaN|Infinity/.test(first),'finite leg');
        outline(1.8);LITE=true;outline(.5);LITE=false;
        check(first===outline(.7),'leg seek '+view);
      }
      check(ids.length>=40&&Object.keys(PROFESSION_PRESETS).length>=25,'missing cast');
      check(Object.keys(TEMPERAMENTS).length>=16,'temperaments');
      for(const id of ids)check(characterId(CH[id].nama)===id,'name collision '+id);
      for(const front of [false,true]){
        play('4 | kafe | siang | A:tenang:diam'+(front?':depan':''));
        const q=SC[0].cs[0];
        const pose=t=>actorState(SC[0],q,t,t).P[front?'s1':'ua'];
        const idle=pose(.2),touch=pose(1.5);
        check(Math.abs(touch-idle)>35,'habit '+[front,idle,touch]);
        check(pose(1.5)===touch,'habit seek');
      }
      const original=JSON.stringify(CH.P1);
      play('3 | kafe | siang | P1:senang:diam:depan:busana_denim_laut | sutradara:P1:halus\n3 | kafe | siang | P1:tenang:diam:depan | statis');
      for(const t of [1,4,1]){
        frame(t);
        check((RC.P1F.look.busana||'')===(t===1?'denim_laut':''),'outfit seek');
        check(JSON.stringify(CH.P1)===original,'identity mutated');
      }
      for(const token of ['busana_tidak_ada','busana_polo_laut:busana_denim_laut']){
        check(parse('2 | kafe | siang | A:tenang:diam:'+token).er.length,'validation '+token);
      }
      const outfits=Object.keys(OUTFITS);
      check(outfits.length>=50,'wardrobe');
      for(const item of outfits){
        play('3 | taman | siang | B:tenang:diam:busana_'+item);
        frame(1.4);
        check(RC.B.look.busana===item&&!/NaN|Infinity/.test(RC.B.g.outerHTML),item);
      }
      play('4 | taman | sore,angin_sedang | R7:tenang:menoleh:depan | zoom_wajah');
      const portrait=t=>{
        frame(t);
        const r=RC.R7F;
        check(r.planes&&r.templeLocks&&r.tailor&&r.clothLight.stitch,'character detail');
        check(r.lockDepth.getAttribute('transform')===r.hairFringe.getAttribute('transform'),'lock projection');
        check(r.templeLocks.parentNode===r.hairMarks&&r.hairMarks.hasAttribute('clip-path'),'temple mask');
        check(r.tailor.every(part=>part.node.getAttribute('clip-path')==='url(#'+part.id+')'),'waist mask');
        check(r.g.querySelectorAll('[data-sole-tread]').length===2,'tread count');
        check(r.g.querySelectorAll('[data-face-planes]').length===1,'unique contour');
        check(!/NaN|Infinity/.test(r.g.outerHTML),'finite character');
        return [r.planes.g,r.lockLight,r.templeLocks,r.clothLight.dart,r.clothLight.stitch,...r.tailor.map(p=>p.mask)].map(n=>n.outerHTML).join('');
      };
      const start=portrait(.1),turned=portrait(2.3);
      check(start!==turned&&+RC.R7F.templeLocks.getAttribute('opacity')>0,'profile detail');
      check(portrait(.1)===start,'portrait seek');
      LITE=true;frame(2.3);
      const r=RC.R7F;
      check(!+r.planes.g.getAttribute('opacity')&&!+r.lockLight.getAttribute('opacity')&&!+r.clothLight.stitch.getAttribute('opacity'),'lite details');
      check(r.tailor.every(part=>part.node.getAttribute('clip-path')===part.original),'lite waist');
      LITE=false;check(portrait(2.3)===turned,'restore after lite');
      play('4 | kafe | sore | D:tenang:minum:gelas:depan | dekati_objek:D.gelas:halus');
      frame(2);
      const detail=RC.DF.g.querySelector('[data-knuckle-lines]');
      check(detail,'finger crease');
      const fingers=detail.parentNode.querySelector('[data-grip-fingers]');
      for(const key of ['transform','clip-path'])check(detail.getAttribute(key)===fingers.getAttribute(key),'finger alignment '+key);
      $('characterPanel').open=true;
      $('characterAppearance').open=true;
      kfill('P1');
      $('look-mata').value='sipit';
      $('look-busana').value='blazer_pasir';
      window.previewLook();
      // Panel toggles can reschedule the debounced preview on a busy browser.
      const deadline=performance.now()+4000;
      while($('lookPreview').children.length!==3&&performance.now()<deadline)
        await new Promise(r=>setTimeout(r,50));
      const imgs=[...$('lookPreview').children];
      check(imgs.length===3,'views');
      await Promise.all(imgs.map(i=>i.decode()));
      check(document.documentElement.scrollWidth<=innerWidth,'mobile overflow');
      $('ksv').click();
      check(CH.P1.mata==='sipit'&&CH.P1.busana==='blazer_pasir','save');
      check(StickmanRecovery.snapshot().karakter.P1.busana==='blazer_pasir','project');
      check(lookConflict(['helm','topi'])&&!lookConflict(['jam','kacamata']),'conflicts');
      const file=new File([JSON.stringify(StickmanRecovery.snapshot())],'project.json',{type:'application/json'});
      CH.P1.mata='lebar';
      const transfer=new DataTransfer();
      transfer.items.add(file);
      $('openProject').files=transfer.files;
      await $('openProject').onchange();
      check(CH.P1.mata==='sipit'&&CH.P1.busana==='blazer_pasir',$('projectTransferStatus').textContent);
      return {cast:ids.length,anatomyViews,outfits:outfits.length,views:imgs.length};
    });
    assert.deepEqual(errors,[]);
    console.log(report);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
