// Run with node tests/export-minute.cjs after installing Playwright and Chromium.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await b.newPage({acceptDownloads:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message))
    await page.route('http://localhost:3000/**',r=>r.fulfill({path:path.join(__dirname,'..','index.html'),contentType:'text/html; charset=utf-8'}));
    await page.goto('http://localhost:3000/');
    const report=await page.evaluate(async()=>{
     const lines=[
     '5 | taman | pagi | A:tenang:jalan:kanan | luas | | Pagi itu gue keluar rumah.',
     '5 | jalan_kota | malam,hujan | B:tenang:diam | statis | mobil_taksi:kiri:sedang:lantai:melaju_kanan',
     '5 | kafe | sore | A:sedih:diam:depan:bicara:ke_B, B:tenang:diam:depan, C:senang:diam:depan | sutradara | | Gue boleh cerita?',
     '5 | kamar | malam | D:curiga:membaca_hp:hp:depan | dekati_objek:D.hp:halus | | Ada pesan. | @isi: D.hp=Sudah di depan.',
     '5 | kafe | malam | D:tenang:minum:gelas:depan | statis | | Gue tunggu.',
     '5 | taman | siang | Q8:tenang:jalan:koper_kecil:kiri | luas'
     ];
     $('tx').value=lines.concat(lines).join('\n');
     $('sfxEnabled').checked=false;
     if(!load())throw Error($('err').textContent);
     $('exportFormat').value='offline-mp4';$('exportSize').value='360';$('exportFps').value='24';$('exportFormat').onchange();
     await $('exportStart').onclick();
     return [$('exportStatus').textContent,$('exportLog').textContent,__exportDiagnostics.at(-1)];
    });
    console.log(report);
    assert.deepEqual(errors,[]);
    assert.equal(report[2].audit.frames,1440);
    assert.equal(report[2].audit.audio,null);
    assert.ok(Math.abs(report[2].audit.video-60)<.01);
    const [file2]=await Promise.all([page.waitForEvent('download'),page.evaluate(()=>$('exportDownload').click())]);
    if(process.env.OUTPUT_MP4)await file2.saveAs(process.env.OUTPUT_MP4);
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
