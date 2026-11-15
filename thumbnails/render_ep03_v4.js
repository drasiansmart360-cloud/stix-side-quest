// EP03 v4 thumbnails (painted look). Numbers = EP03 math sheet only (scripts/ep03-bossfight-minimum-payment.md).
// A "21 YEARS?!" + MINIMUM $186 (red) | B "BARELY DENTED" + YEAR 1 $5,496 (red) + calendar 2048 | C "MINIMUM TRAP" + AGE 46 (red)
// Run: node render_ep03_v3.js (playwright + internet for Anton). Uses painted_kit.js.
const fs = require('fs');
const { chromium } = require('playwright');
const K = require('./painted_kit.js');
const OUT = __dirname + '/ep03';
const BG = 'C:/Users/johnt/stix-tools/stix-video/public/thumb-ep02/bg/';
const W = 1280, H = 720;
const b64 = f => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64');
const INK = K.INK;

const vig = (c, o = .3) => `<rect width="${W}" height="${H}" fill="${c}" opacity="${o}"/>`;
const grad = (id, a, b, c, glow, gx, gy) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>
  <rect width="${W}" height="${H}" fill="url(#${id})"/><ellipse cx="${gx}" cy="${gy}" rx="430" ry="260" fill="${glow}" opacity=".4" filter="url(#pk-glowblur)"/>`
  + `<rect width="${W}" height="${H}" fill="url(#pk-redvig)"/>`;
const bgA = () => `<image href="${b64(BG + 'dusk-street-b.png')}" x="-70" y="-40" width="${W + 140}" height="${H + 80}" preserveAspectRatio="xMidYMid slice" filter="url(#pk-bgsoft)"/>`
  + vig('#2a0a40', .45) + `<ellipse cx="900" cy="380" rx="420" ry="260" fill="#ff2a3a" opacity=".28" filter="url(#pk-glowblur)"/><rect width="${W}" height="${H}" fill="url(#pk-redvig)"/>`;
const bgB = () => grad('gb', '#0a2a4a', '#0f5a7a', '#12304a', '#19e6ff', 900, 400);
const bgC = () => grad('gc', '#4a0a1e', '#a02a2a', '#ff8a2a', '#ffb02a', 450, 520);
const FG = (b, f = 'pk-sat') => `<g filter="url(#${f})">${b}</g>`;

// credit card boss (port of PaintedProps CreditCardBoss). (x,y)=top-left of svg origin, s=scale. hp 0..1 or null = no bar.
function boss(x, y, s, rot = 0, hp = null, bar = {}) {
  const tooth = (tx, ty, up) => `<path d="M${tx} ${ty} l10.5 ${up ? 24 : -20} l10.5 ${up ? -24 : 20}z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  let eyes = '';
  for (const sg of [-1, 1]) {
    const cx = 260 + sg * 74;
    eyes += `<ellipse cx="${cx}" cy="178" rx="42" ry="34" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="${cx - sg * 8}" cy="184" r="15" fill="${INK}"/><circle cx="${cx - sg * 8 - 5}" cy="178" r="5.5" fill="#fff"/>
    <path d="M${cx + sg * 54} 118 L${cx - sg * 40} 152" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M${cx + sg * 54} 112 L${cx - sg * 40} 146" stroke="#c9a3ff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
  }
  let o = `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot} 260 165)"><g filter="url(#pk-shadow)"><path d="M40 30 H480 V300 H40z" fill="url(#bossg)" stroke="${INK}" stroke-width="11"/></g>
  <path d="M48 38 H470 L330 38 L48 140z" fill="#fff" opacity=".13"/><rect x="40" y="70" width="440" height="40" fill="#16101f" stroke="${INK}" stroke-width="5"/>
  <rect x="64" y="128" width="64" height="48" fill="url(#pk-coin)" stroke="${INK}" stroke-width="5"/><path d="M64 152 H128 M96 128 V176" stroke="#a86a00" stroke-width="3"/>${eyes}
  <path d="M150 240 H370 V282 H150z" fill="#2a0808" stroke="${INK}" stroke-width="7"/>
  ${Array.from({ length: 10 }, (_, i) => tooth(152 + i * 21.8, 241, true)).join('')}${Array.from({ length: 9 }, (_, i) => tooth(162 + i * 21.8, 281, false)).join('')}</g>`;
  if (hp !== null) {
    const bx = x + 40 * s, by = y + 330 * s, bw = 440 * s, bh = 52 * s, f = Math.max(0, (bw - 10) * hp);
    o += `<g filter="url(#pk-hard)"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#1c1c24" stroke="${INK}" stroke-width="9"/><rect x="${bx + 5}" y="${by + 5}" width="${f}" height="${bh - 10}" fill="${bar.col || '#ff3b30'}"/><rect x="${bx + 5}" y="${by + 5}" width="${f}" height="${(bh - 10) * .3}" fill="#fff" opacity=".35"/></g>`;
  }
  return o;
}
const BOSSDEF = `<defs><linearGradient id="bossg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a3ff0"/><stop offset=".55" stop-color="#5a1aa8"/><stop offset="1" stop-color="#2a0a58"/></linearGradient></defs>`;
const stix = (cx, cy, r, pose, mood) => K.stixPose(pose, cx, cy, r) + K.stixHead(cx, cy, r, mood) + K.stressLines(cx, cy, r, -165, -140, 2);
const tag = (x, y, w, h, rot, label, val, col) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" filter="url(#pk-shadow)">${K.sq(x, y, w, h, 'url(#pk-paper)', 9)}
  ${K.txt(x + 22, y + 40, 34, '#2a2a2a', label, `letter-spacing="3" data-maxw="${w - 44}"`, false)}${K.txt(x + w / 2, y + h - 16, 92, col, val, `text-anchor="middle" letter-spacing="-2" data-maxw="${w - 50}"`, true)}</g>`;
const glowRect = (x, y, w, h, rot, c) => K.rimGlowRect(x, y, w, h, rot, c);

// ================= v4 (vidIQ 45/100 fixes) =================
// Grid: margins 56 L/R, 48 bottom; shared right column edge R=1040 (boss + tag; keeps the bottom-right 15% clear).
const R = 1040;
const V4DEFS = `<defs>
 <filter id="v4-bg" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="30"/><feColorMatrix type="saturate" values=".18"/></filter>
 <filter id="v4-fg" x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix type="saturate" values="1.55"/><feGaussianBlur stdDeviation=".65"/></filter>
 <filter id="v4-mh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16 0"/></filter>
 <filter id="v4-mv" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0 16"/></filter>
 <radialGradient id="v4-dark" cx="50%" cy="50%" r="75%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>`;
const dg = (id, a, b, c) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
const glow = (cx, cy, rx, ry, c, o) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#pk-glowblur)"/>`;
const bgA4 = () => `<image href="${b64(BG + 'dusk-street-b.png')}" x="-70" y="-40" width="${W + 140}" height="${H + 80}" preserveAspectRatio="xMidYMid slice" filter="url(#v4-bg)"/><rect width="${W}" height="${H}" fill="#14121a" opacity=".5"/>` + glow(800, 380, 420, 250, '#ff2030', .38) + `<rect width="${W}" height="${H}" fill="url(#v4-dark)"/>`;
const bgB4 = () => dg('gb4', '#17222c', '#233a49', '#131d26') + glow(760, 360, 420, 250, '#19e6ff', .30) + `<rect width="${W}" height="${H}" fill="url(#v4-dark)"/>`;
const bgC4 = () => dg('gc4', '#2b2321', '#40302a', '#1d1715') + glow(850, 440, 420, 270, '#ff8a1f', .34) + `<rect width="${W}" height="${H}" fill="url(#v4-dark)"/>`;
const FG4 = b => `<g filter="url(#v4-fg)">${b}</g>`;
const recol = (s, from, to) => s.split(from).join(to);
const arrowC = (x0, y0, x1, y1, bow, c) => recol(K.arrow(x0, y0, x1, y1, bow), '#ff1f1f', c);
const speedLines = (x, y0, n, len, gap, rot = 0) => `<g transform="rotate(${rot} ${x} ${y0})" stroke-linecap="butt">` + Array.from({ length: n }, (_, i) => {
  const yy = y0 + i * gap, l = len * (1 - (i % 3) * .22);
  return `<path d="M${x} ${yy} h${l}" stroke="#fff" stroke-width="${i % 2 ? 7 : 11}" opacity="${i % 2 ? .55 : .8}"/>`;
}).join('') + `</g>`;
const tag4 = (x, y, w, h, label, val, col) => `<g filter="url(#pk-shadow)">${K.sq(x, y, w, h, 'url(#pk-paper)', 9)}
  ${K.txt(x + 22, y + 38, 32, '#2a2a2a', label, `letter-spacing="3" data-maxw="${w - 44}"`, false)}${K.txt(x + w / 2, y + h - 12, 80, col, val, `text-anchor="middle" letter-spacing="-2" data-maxw="${w - 50}"`, true)}</g>`;
const hl = (a, b, acc) => recol(K.headline(a, b), K.YEL || '#ffd21f', acc);

// A: red accent. Boss lunges left at panicked Stix (ghost smear + speed lines on its trailing side).
const A = bgA4() + FG4(BOSSDEF + K.rimGlowCircle(256, 440, 200) + K.rimGlowCircle(256, 440, 150) + hl('21', 'YEARS?!', '#ffd21f')
  + glow(790, 380, 330, 200, '#ff2030', .5)
  + speedLines(1020, 250, 5, 190, 30)
  + `<g opacity=".4" filter="url(#v4-mh)">${boss(536, 190, 1.05, -2)}</g>`
  + boss(506, 190, 1.05, -2)
  + stix(256, 440, 200, 'scratch', 'panic')
  + K.rimGlowRect(660, 532, 350, 140, 0, '#ff2030') + tag4(660, 532, 350, 140, 'MINIMUM', '$186', '#e3141c')
  + arrowC(470, 490, 654, 600, 30, '#ff1f1f') + K.cautionTriangle(1150, 470, .8, 0));

// B: cyan accent. Boss HP bar barely dented; shaken boss (vertical smear).
const B = bgB4() + FG4(BOSSDEF + hl('BARELY', 'DENTED', '#19e6ff')
  + glow(850, 360, 330, 200, '#19e6ff', .5)
  + `<g opacity=".4" filter="url(#v4-mh)">${boss(662, 190, .85, 0, .89)}</g>`
  + boss(632, 190, .85, 0, .89)
  + K.rimGlowCircle(216, 430, 160) + K.rimGlowCircle(216, 430, 120) + stix(216, 430, 160, 'hands-up', 'shocked')
  + `<g transform="translate(260 572) scale(1.1)">${K.calendarPage(0, 0, '2048')}</g>`
  + K.rimGlowRect(710, 540, 330, 132, 0, '#19e6ff') + recol(tag4(710, 540, 330, 132, 'YEAR 1 LEFT', '$5,496', '#e3141c'), '', '')
  + arrowC(1150, 440, 1050, 548, 10, '#19e6ff') + K.cautionTriangle(1150, 330, .8, 0));

// C: orange accent. Boss slams down on Stix (vertical smear + lines).
const C = bgC4() + FG4(BOSSDEF + hl('MINIMUM', 'TRAP', '#ff8a1f')
  + K.rimGlowCircle(221, 586, 105) + K.rimGlowCircle(221, 586, 75)
  + stix(221, 586, 105, 'hands-up', 'flood')
  + `<g opacity=".4" filter="url(#v4-mv)">${boss(26, 194, .75, 0)}</g>`
  + boss(26, 207, .75, 0)
  + K.rimGlowRect(660, 258, 380, 370, 0, '#ff8a1f')
  + K.receiptCard({ x: 660, y: 258, w: 380, h: 370, rot: 0, rows: [{ label: 'AGE NOW', value: '25' }, { label: 'DEBT-FREE AT', value: '46', red: true }] })
  + arrowC(420, 610, 650, 545, -20, '#ff8a1f') + K.cautionTriangle(1150, 330, .8, 0));

const HEAD = `<link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet"><style>*{margin:0;padding:0}.t{font-family:Anton,'DejaVu Sans Condensed',sans-serif}</style>`;
(async () => {
  const browser = await chromium.launch();
  for (const [k, body] of Object.entries({ A, B, C })) {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    await page.setContent(`<html><head>${HEAD}</head><body><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${K.paintedDefs()}${V4DEFS}${body}</svg></body></html>`, { waitUntil: 'networkidle' }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(K => eval(K), K.headlineFitScript);
    console.log(k, JSON.stringify(await page.evaluate(()=>{const b=document.getElementById('pk-h').getBBox();return [Math.round(b.x),Math.round(b.x+b.width)]}))); await page.screenshot({ path: `${OUT}/thumb-${k}.png` });
    await page.close(); console.log('wrote thumb-' + k);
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
  await cs.waitForTimeout(500); await cs.screenshot({ path: OUT + '/contact_v4.png' });
  await browser.close();
})();
