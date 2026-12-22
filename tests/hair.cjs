// Run with node tests/hair.cjs after installing Playwright and Chromium.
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
    const result = await page.evaluate(() => {
      const samples = [];
      const actor = 'B';
      CH[actor].acc = [];
      for (const style of HAIR_STYLES) {
        CH[actor].gaya = style;
        for (const front of [false, true]) {
          const key = actor + (front ? 'F' : '');
          if (RC[key]) {
            RC[key].g.remove();
            delete RC[key];
          }
          $('tx').value = '2 | taman | siang | B:netral:menoleh' + (front ? ':depan' : '') + ' | statis';
          if (!load()) throw Error($('err').textContent);
          const rig = RC[key];
          const sample = t => {
            frame(t);
            if (!rig.hairFrame) {
              if (style !== 'botak') throw Error('Missing hair ' + style);
              return 0;
            }
            const local = rig.hg.getCTM().inverse().multiply(rig.hairFringe.getCTM());
            const turn = rig.headFacing.yaw;
            if (Math.abs(turn) > .4 && local.e * Math.sign(turn) < 5) throw Error('Fringe ' + style);
            if (rig.curls && Number(rig.curls[2].getAttribute('cx')) * turn < 0) throw Error('Curls');
            if (rig.pt && Number(rig.pt.getAttribute('cx')) * turn > 0) throw Error('Ponytail');
            if (rig.hairFringe.getAttribute('d') !== rig.hairMarkFringe.getAttribute('d')) throw Error('Clip');
            return [local.e, rig.hairFringe.getAttribute('d'), rig.bobBack?.getAttribute('d')];
          };
          const times = Array.from({length: 21}, (_, i) => i / 30);
          const forward = times.map(sample);
          const reverse = times.reverse().map(sample).reverse();
          if (JSON.stringify(forward) !== JSON.stringify(reverse)) throw Error('Seek ' + key + style);
          samples.push(forward.length * 2);
        }
      }
      return samples.reduce((a, b) => a + b);
    });
    assert.deepEqual(errors, []);
    console.log(result, 'head turn samples passed');
  } finally {
    await b.close();
  }
})().catch(e => {console.error(e); process.exit(1)});
