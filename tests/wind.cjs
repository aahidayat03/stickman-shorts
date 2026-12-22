// Run with node tests/wind.cjs after installing Playwright and Chromium.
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
      const check = (pass, detail) => { if (!pass) throw Error(detail); };
      function loadLine(tags, character = 'O:tenang:diam:depan', pace = 'normal') {
        $('tx').value = '4 | taman | siang,' + tags + ' | ' + character +
          ' | statis | | | @tempo: ' + pace;
        check(load(), $('err').textContent);
      }
      const levels = ['angin_sepoi', 'angin_sedang', 'angin_kencang', 'badai'];
      const drifts = levels.map(tag => {
        loadLine(tag + ',angin_kanan');
        frame(1);
        const rig = RC.OF;
        check(rig.rp, 'Missing long hair');
        return Number(rig.hairFringe.getAttribute('data-fringe-drift'));
      });
      check(drifts.every((d,i) => d > (drifts[i-1] || 0)), 'Wind levels ' + drifts);
      check(mkA(['angin']).wind === mkA(['angin_sedang']).wind, 'Legacy wind');
      check(parse('2 | taman | angin_kanan,angin_kiri | B:tenang:diam').er.length, 'Conflicting tags');
      loadLine('angin_sedang,angin_kiri');
      frame(1);
      check(+RC.OF.hairFringe.getAttribute('data-fringe-drift') === -drifts[1], 'Reversal');
      const baseline = stageWind(SC[0], 1.72).wind;
      loadLine('angin_sedang,angin_kiri,hembusan_angin');
      check(stageWind(SC[0],1.72).wind > baseline * 1.5, 'Gust');
      loadLine('angin_kencang,angin_mereda');
      check(stageWind(SC[0],4).wind < .001, 'Fade');
      for (const dir of ['kiri', 'kanan']) {
        const left = dir === 'kiri';
        loadLine('angin_kencang,hujan,angin_' + dir, 'E:netral:diam:depan');
        frame(1);
        const scarf = RC.EF.hj.getAttribute('d');
        check(scarf && !scarf.includes('NaN'), 'Hijab');
        check((+WL[0].getAttribute('x2') < +WL[0].getAttribute('x1')) === left, 'Streaks');
        const drop = RL[0].getAttribute('d').match(/-?[\d.]+/g).map(Number);
        check((drop[2] < drop[0]) === left, 'Rain');
      }
      $('tx').value = windExample('O');
      check(load(), $('err').textContent);
      SC.slice(1).forEach((scene,i) => {
        const end = stageWind(SC[i],SC[i].d), start = stageWind(scene,0);
        check(Math.abs(end.flow-start.flow)<1e-6, 'Scene wind discontinuity');
        check(Math.abs(end.travel-start.travel)<1e-6, 'Particle discontinuity');
      });
      loadLine('angin_kencang,angin_kiri', 'O:tenang:menoleh', 'normal | @freeze: 0.6');
      const snap = t => {
        frame(t);
        return [RC.O.rp.getAttribute('d'), RC.O.hairFringe.getAttribute('d'),
          RC.O.hairMass.getAttribute('d'), WL[0].getAttribute('x1')].join('|');
      };
      const hold = snap(2.1);
      snap(3);
      check(hold === snap(2.5), 'Freeze and seek');
      const scalp = RC.O.hairMass.getAttribute('d');
      loadLine('angin_sepoi,angin_kanan', 'O:tenang:menoleh');
      snap(2);
      check(RC.O.hairMass.getAttribute('d') === scalp, 'Scalp moved');
      return drifts;
    });
    assert.deepEqual(errors, []);
    console.log('Fringe movement by wind level', result);
  } finally {
    await b.close();
  }
})().catch(e => {console.error(e); process.exit(1)});
