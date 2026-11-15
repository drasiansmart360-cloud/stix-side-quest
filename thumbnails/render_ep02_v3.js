// EP02 v3 thumbnails: painted "receipt contrast" look. Numbers = EP02 math sheet only (scripts/ep02-sidequest-doordash.md lines 188-199).
// Run: node render_ep02_v3.js   (playwright + internet for Anton). Uses painted_kit.js. FLUX bg from stix-video/public/thumb-ep02/bg.
const fs = require('fs');
const { chromium } = require('playwright');
const K = require('./painted_kit.js');
const OUT = __dirname + '/ep02';
const BG = 'C:/Users/johnt/stix-tools/stix-video/public/thumb-ep02/bg/';
const W = 1280, H = 720;
const b64 = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');

// Background = FLUX street pushed to a soft colour field (heavy blur, ~45% desaturated, darkened) + red caution vignette.
const bgLayer = file => `<image href="${b64(BG + file)}" x="-70" y="-40" width="${W + 140}" height="${H + 80}" preserveAspectRatio="xMidYMid slice" filter="url(#pk-bgsoft)"/>
  <rect width="${W}" height="${H}" fill="#1c0a2a" opacity=".3"/>
  <rect width="${W}" height="${H}" fill="url(#pk-redvig)"/>`;
// C: no street at all, a clean dusk gradient (purple to orange) with soft blobs
const gradBg = () => `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a6e"/><stop offset=".55" stop-color="#b5407a"/><stop offset="1" stop-color="#ff9a3c"/></linearGradient>
  <rect width="${W}" height="${H}" fill="url(#dusk)"/>
  <ellipse cx="900" cy="420" rx="420" ry="220" fill="#ff8a3c" opacity=".35" filter="url(#pk-glowblur)"/>
  <rect width="${W}" height="${H}" fill="#1c0a2a" opacity=".2"/>
  <rect width="${W}" height="${H}" fill="url(#pk-redvig)"/>`;
const FG = (body, f = 'pk-sat') => `<g filter="url(#${f})">${body}</g>`;

// receipt rows use the EP02 math sheet values only
const CARD = { x: 625, y: 222, w: 580, h: 382, rot: -3 };
const card = (rows, o = {}) => {
  const c = { ...CARD, ...o.card };
  return (o.cyan ? K.rimGlowRect(c.x, c.y, c.w, c.h, c.rot, '#19e6ff') + `<rect x="${c.x - 12}" y="${c.y - 12}" width="${c.w + 24}" height="${c.h + 24}" fill="none" stroke="#19e6ff" stroke-width="9" transform="rotate(${c.rot} ${c.x + c.w / 2} ${c.y + c.h / 2})"/>` : K.rimGlowRect(c.x, c.y, c.w, c.h, c.rot))
    + K.receiptCard({ ...c, rows });
};
const stix = (cx, cy, r, pose, mood) => K.stixPose(pose, cx, cy, r) + K.stixHead(cx, cy, r, mood)
  + K.stressLines(cx, cy, r, -165, -140, 2) + K.stressLines(cx, cy, r, -40, -15, 2);
const cue = (arrowFrom, arrowTo, bow) => K.arrow(arrowFrom[0], arrowFrom[1], arrowTo[0], arrowTo[1], bow) + K.cautionTriangle(1196, 262, .85, 9);

// A: REAL PROFIT. APP SAYS $1,001 / YOU KEPT $435 (Day 13 beat)
const A = bgLayer('dusk-street-b.png') + FG(
  K.rimGlowCircle(270, 420, 215) + K.headline('REAL', 'PROFIT')
  + K.gasNozzle(95, 650, -8, .8)
  + stix(270, 420, 215, 'scratch', 'panic')
  + K.taxesPaper(470, 655, -10, .9)
  + card([{ label: 'APP SAYS', value: '$1,001' }, { label: 'YOU KEPT', value: '$435', red: true }])
  + cue([525, 405], [722, 540], 55)
  + K.txt(905, 665, 66, K.YEL, 'DAY 13', 'text-anchor="middle" letter-spacing="3" data-maxw="260"'));

// B: 5 DAYS LEFT. RENT $1,000 / YOU KEPT $836. Sweat flood, cyan accent, calendar page + clock (saturation pushed further)
const B = bgLayer('dusk-street-b.png') + FG(
  K.rimGlowCircle(270, 420, 215) + K.headline('5 DAYS', 'LEFT')
  + K.gasNozzle(95, 650, -8, .8)
  + stix(270, 420, 215, 'scratch', 'flood')
  + `<path d="M120 700 q60 -26 150 -10 q90 -16 150 10 v30 h-300z" fill="#4aa8e0" stroke="${K.INK}" stroke-width="6" opacity=".9"/>`
  + K.taxesPaper(470, 655, -10, .85)
  + card([{ label: 'RENT', value: '$1,000' }, { label: 'YOU KEPT', value: '$836', red: true }], { cyan: true })
  + cue([525, 405], [722, 540], 55)
  + K.calendarPage(600, 628, 'DAY 25 / 30') + K.clockIcon(962, 672, 36), 'pk-sat2');

// C: CAR ATE IT. APP PAID $2,310 / CAR COST $1,142. Clean grid: head top = card top, car base = frame bottom = Stix's feet, arrow car -> red number.
const C = gradBg() + FG(
  K.rimGlowCircle(270, 427, 205) + K.headline('CAR', 'ATE IT')
  + stix(270, 427, 205, 'hands-up', 'shocked')
  + card([{ label: 'APP PAID', value: '$2,310' }, { label: 'CAR COST', value: '$1,142', red: true }], { card: { rot: -2 } })
  + K.carMonster(478, 653, .62, -2)
  + K.arrow(560, 596, 730, 545, 18) + K.cautionTriangle(1196, 262, .85, 9));

const HEAD = `<link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet"><style>*{margin:0;padding:0}.t{font-family:Anton,'DejaVu Sans Condensed',sans-serif}</style>`;

(async () => {
  const browser = await chromium.launch();
  for (const [k, body] of Object.entries({ A, B, C })) {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    await page.setContent(`<html><head>${HEAD}</head><body><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${K.paintedDefs()}${body}</svg></body></html>`, { waitUntil: 'networkidle' }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(K => eval(K), K.headlineFitScript);
    await page.screenshot({ path: `${OUT}/thumb-${k}.png` });
    await page.close(); console.log('wrote thumb-' + k, (fs.statSync(`${OUT}/thumb-${k}.png`).size / 1024).toFixed(0) + ' KB');
  }
  fs.mkdirSync(OUT + '/small', { recursive: true });
  const url = f => 'data:image/png;base64,' + fs.readFileSync(OUT + '/' + f).toString('base64');
  const p = await browser.newPage({ viewport: { width: 320, height: 180 } });
  for (const k of ['A', 'B', 'C']) {
    await p.setContent(`<body style="margin:0"><img src="${url(`thumb-${k}.png`)}" width="320" height="180" style="display:block"></body>`);
    await p.waitForLoadState('load'); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/small/thumb-${k}.png` });
  }
  const cs = await browser.newPage({ viewport: { width: 1920, height: 640 } });
  const cell = k => `<div><img src="${url(`thumb-${k}.png`)}" width="600" height="337"><br><img src="${url(`small/thumb-${k}.png`)}" width="320" height="180" style="margin-top:12px"></div>`;
  await cs.setContent(`<body style="margin:0;background:#111;padding:20px"><div style="display:flex;gap:30px">${['A', 'B', 'C'].map(cell).join('')}</div></body>`);
  await cs.waitForTimeout(500);
  await cs.screenshot({ path: OUT + '/contact_v3.png' });
  await browser.close();
})();
