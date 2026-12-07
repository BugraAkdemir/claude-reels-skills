#!/usr/bin/env node
/**
 * Bir web uygulamasından / tarayıcı oyunundan gerçek ekran kaydı alır (CDP ekran yayını → mp4).
 *
 *   node record-web.cjs <url> <çıktı-klasörü> [senaryo.json]
 *
 * senaryo.json (hepsi isteğe bağlı):
 * {
 *   "viewport": [844, 390],          // yatay telefon; masaüstü için [1280, 720]
 *   "dpr": 2,                        // çıktı = viewport × dpr
 *   "mobile": true,
 *   "locale": "tr-TR",
 *   "dismiss": ["İpucu istemiyorum", "Anladım"],   // görünürse her adımda tıklanan metin/buton adları
 *   "before": [                      // kayıttan önce sırayla
 *     { "click": { "role": "button", "name": "Serbest antrenman" } },
 *     { "click": { "selector": ".start .btn.primary" } },
 *     { "wait": 1500 }
 *   ],
 *   "segments": [                    // her biri ayrı mp4
 *     { "name": "savas", "secs": 20,
 *       "during": [ { "at": 9, "press": "e" }, { "every": 1.3, "click": { "selector": ".bid .btn" } } ] },
 *     { "name": "sonra", "secs": 5, "beforeSegment": [ { "click": { "text": "Devam" } } ] }
 *   ]
 * }
 *
 * Ortam: PLAYWRIGHT (playwright modülünün yolu, varsayılan "playwright"), CHROME (Chromium yolu, isteğe bağlı).
 * WebGL/WebGPU kanvası siyah çıkarsa: GPU bayrakları aşağıda; uygulamanın WebGL'e zorlama parametresi varsa URL'ye ekle.
 * Çıktı: <klasör>/<segment>.mp4 (30 fps, sessiz) + <segment>-sheet.jpg (saniyede 1 kare) — sheet'e bakmadan klip seçme.
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');

const [, , URL, OUT_ARG, SCEN] = process.argv;
if (!URL || !OUT_ARG) {
  console.error('Kullanım: record-web.cjs <url> <çıktı-klasörü> [senaryo.json]');
  process.exit(2);
}
const OUT = path.resolve(OUT_ARG);
const S = SCEN ? JSON.parse(fs.readFileSync(SCEN, 'utf8')) : {};
const [VW, VH] = S.viewport || [844, 390];
const DPR = S.dpr || 2;
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}),
    // Donanım GL: bunlar olmadan headless kanvas yazılımla çizilir ve ekran yayınına siyah/donuk düşebilir.
    args: ['--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=gl-egl', '--enable-gpu'],
  });
  const ctx = await browser.newContext({
    viewport: { width: VW, height: VH },
    deviceScaleFactor: DPR,
    isMobile: S.mobile ?? true,
    hasTouch: S.mobile ?? true,
    locale: S.locale || 'tr-TR',
  });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const t0 = Date.now();
  const log = (m) => console.log(((Date.now() - t0) / 1000).toFixed(1), m);

  const locate = (c) =>
    c.role ? page.getByRole(c.role, { name: c.name }) : c.text ? page.getByText(c.text) : page.locator(c.selector);
  const run = async (step) => {
    if (step.wait) return page.waitForTimeout(step.wait);
    if (step.press) return page.keyboard.press(step.press);
    if (step.click) {
      const l = locate(step.click).first();
      if (await l.count()) await l.click({ timeout: 1500 }).catch(() => {});
    }
  };
  const dismiss = async () => {
    for (const name of S.dismiss || []) {
      const b = page.getByRole('button', { name });
      const l = (await b.count()) ? b : page.getByText(name);
      if (await l.count()) await l.first().click({ timeout: 300 }).catch(() => {});
    }
  };

  const record = async (seg) => {
    const dir = path.join(OUT, seg.name);
    fs.mkdirSync(dir, { recursive: true });
    const list = [];
    let n = 0;
    const on = (f) => {
      const p = path.join(dir, `${String(n++).padStart(5, '0')}.jpg`);
      fs.writeFileSync(p, Buffer.from(f.data, 'base64'));
      list.push([p, f.metadata.timestamp]);
      cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    };
    cdp.on('Page.screencastFrame', on);
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: VW * DPR, maxHeight: VH * DPR });
    const start = Date.now();
    const done = new Set();
    const last = {};
    while (Date.now() - start < seg.secs * 1000) {
      await dismiss();
      const el = (Date.now() - start) / 1000;
      for (const [i, a] of (seg.during || []).entries()) {
        if (a.at != null && !done.has(i) && el >= a.at) { done.add(i); await run(a).catch(() => {}); log(`${seg.name}: adım ${i}`); }
        if (a.every != null && el - (last[i] ?? -1e9) >= a.every) { last[i] = el; await run(a).catch(() => {}); }
      }
      await page.waitForTimeout(200);
    }
    await cdp.send('Page.stopScreencast');
    cdp.off('Page.screencastFrame', on);
    let txt = '';
    for (let i = 0; i < list.length; i++) {
      const d = i + 1 < list.length ? list[i + 1][1] - list[i][1] : 0.04;
      txt += `file '${list[i][0]}'\nduration ${Math.max(0.005, d).toFixed(4)}\n`;
    }
    const listFile = path.join(OUT, `${seg.name}.txt`);
    fs.writeFileSync(listFile, txt);
    log(`${seg.name}: ${list.length} kare / ${seg.secs} sn`);
    if (list.length < 10) {
      console.warn(`UYARI: ${seg.name} çok az kare. Sayfa değişmiyor olabilir ya da kanvas GPU'suz çiziliyor.`);
      return;
    }
    const mp4 = path.join(OUT, `${seg.name}.mp4`);
    const W = VW * DPR, H = VH * DPR;
    spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile,
      '-vf', `fps=30,scale=${W}:${H}`, '-an', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', mp4], { stdio: 'inherit' });
    spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-vf', `fps=1,scale=${Math.round(W / 4)}:-2,tile=4x6`,
      '-frames:v', '1', path.join(OUT, `${seg.name}-sheet.jpg`)], { stdio: 'inherit' });
    console.log('→', mp4);
  };

  await page.goto(URL);
  await page.waitForTimeout(S.initialWait ?? 3000);
  for (const step of S.before || []) { await dismiss(); await run(step); await page.waitForTimeout(400); }
  for (const seg of S.segments || [{ name: 'kayit', secs: 15 }]) {
    for (const step of seg.beforeSegment || []) { await dismiss(); await run(step); await page.waitForTimeout(400); }
    await record(seg);
  }
  await ctx.close();
  await browser.close();
})().catch((e) => {
  console.error(String(e).slice(0, 600));
  process.exit(1);
});
