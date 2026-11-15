// EP02 v2 thumbnails ("What If You Had to Pay Rent With Only DoorDash?")
// A: $1,000 + DAY 30, Stix on scooter vs rent notice on door
// B: $2,310 -> ?  receipt monster chomping bills
// C: RENT DUE, Stix sweating at the door
// Run: node render_ep02_v2.js  (playwright + internet for Anton). Square corners everywhere except the coin mascot.
const fs = require('fs');
const { chromium } = require('playwright');
const { coin, limb, txt, INK, OUTLINE, renderAll } = require('./lib.js');
const OUT = __dirname + '/ep02';
const W = 1280, H = 720;
const RED = '#ff2a2a', YEL = '#f5c518';
const sq = (x, y, w, h, fill, sw = 7, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="miter" ${extra}/>`;
const bill = (x, y, rot, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${sq(-60, -30, 120, 60, '#7ed957', 5)}<circle r="15" fill="none" stroke="#2f6b1d" stroke-width="5"/></g>`;
const sweat = (x, y, k = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="M0 0 q22 40 0 62 q-22 -22 0 -62z" fill="#8fdcff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-7 36 q2 10 8 12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
const door = (x, w, color, dark) => `<g filter="url(#shadow)">${sq(x, -10, w, 740, color, 10)}
  ${sq(x + 40, 40, w - 80, 270, dark, 6)}${sq(x + 40, 360, w - 80, 330, dark, 6)}</g>`;
const tape = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})">${sq(x - 35, y - 17, 70, 34, 'rgba(240,230,170,.85)', 3)}</g>`;

const A = `
  ${[[30, 330, 150], [10, 410, 170], [40, 500, 130], [20, 590, 150]].map(([x, y, l]) => `<path d="M${x} ${y} h${l}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".35"/>`).join('')}
  ${door(700, 600, '#7a4b22', '#6a3f1b')}
  <g transform="rotate(-3 960 235)" filter="url(#shadow)">
    ${sq(730, 60, 470, 360, '#fff7df', 8)}
    ${sq(730, 60, 470, 44, RED, 8)}
    <path d="M770 140 h200 M770 170 h140" stroke="#b9b09a" stroke-width="10"/>
    ${txt(965, 345, 215, RED, '$1,000', 'text-anchor="middle" letter-spacing="-3" data-maxw="440"')}
    ${tape(745, 62, -12)}${tape(1190, 62, 10)}${tape(745, 420, -8)}
  </g>
  ${txt(950, 590, 160, YEL, 'DAY 30', 'text-anchor="middle" data-maxw="400" letter-spacing="1"')}
  <g transform="rotate(-4 300 500)">
    <g filter="url(#shadow)">
      <circle cx="195" cy="655" r="50" fill="${INK}"/><circle cx="195" cy="655" r="20" fill="#bbb"/>
      <circle cx="480" cy="655" r="50" fill="${INK}"/><circle cx="480" cy="655" r="20" fill="#bbb"/>
      ${sq(170, 590, 330, 26, '#e8262c', 7)}
      ${limb([[490, 610], [462, 440]], 20)}${limb([[418, 440], [512, 440]], 20)}
    </g>
    ${limb([[300, 420], [296, 570]], 18)}
    ${limb([[298, 470], [380, 495], [455, 445]], 16)}${limb([[298, 470], [370, 520], [425, 442]], 16)}
    ${limb([[296, 570], [235, 580], [232, 592]], 16)}${limb([[296, 570], [380, 580], [395, 592]], 16)}
    ${coin(300, 245, 175, 'despair')}
    ${sweat(150, 120, .8, 20)}${sweat(450, 90, .7, -15)}
  </g>`;

const B = (() => {
  const tooth = (x, y, up) => `<path d="M${x} ${y} l22 ${up ? 44 : -44} l22 ${up ? -44 : 44}z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="miter"/>`;
  const top = [0, 1, 2, 3, 4, 5].map(i => tooth(385 + i * 44, 395, true)).join('');
  const bot = [0, 1, 2, 3, 4, 5].map(i => tooth(385 + i * 44, 585, false)).join('');
  return `
  ${bill(1000, 360, -20, 1.0)}${bill(880, 470, 15, .95)}${bill(960, 270, 25, .9)}${bill(790, 380, -8, .8)}
  <path d="M770 372 H710 M830 470 H730 M870 285 H790" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/>
  <g filter="url(#shadow)">
    <path d="M330 255 H700 V715 l-30 -26 -30 26 -30 -26 -30 26 -30 -26 -30 26 -30 -26 -30 26 -30 -26 -30 26 -30 -26 -30 26 -20 -17z" fill="#fff" stroke="${INK}" stroke-width="${OUTLINE}" stroke-linejoin="miter"/>
  </g>
  <path d="M365 290 h160 M365 318 h100" stroke="#b5b5b5" stroke-width="10"/>
  <path d="M390 345 l80 24 M640 345 l-80 24" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="440" cy="385" rx="30" ry="26" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="452" cy="389" r="11" fill="${INK}"/>
  <ellipse cx="590" cy="385" rx="30" ry="26" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="578" cy="389" r="11" fill="${INK}"/>
  ${sq(372, 420, 286, 200, '#3a0a0a', 9)}
  ${[0, 1, 2, 3, 4, 5].map(i => tooth(385 + i * 44, 424, true)).join('')}${bot}
  <path d="M470 600 q45 -50 90 0 q-45 30 -90 0z" fill="#e8262c" stroke="${INK}" stroke-width="5"/>
  ${bill(640, 470, 30, .55)}
  ${txt(60, 215, 200, YEL, '$2,310', 'letter-spacing="-2" data-maxw="620"')}
  ${txt(720, 205, 190, '#fff', '→', 'data-maxw="170"')}
  ${txt(900, 215, 210, RED, '?', '')}
  `;
})();

const C = `
  <g filter="url(#shadow)">${sq(720, -10, 560, 740, '#3b4a63', 10)}
    ${sq(765, 40, 470, 270, '#2f3c52', 6)}${sq(765, 360, 470, 330, '#2f3c52', 6)}
    <rect x="720" y="700" width="560" height="20" fill="#ffd27a" opacity=".9"/>
    <circle cx="790" cy="420" r="22" fill="${YEL}" stroke="${INK}" stroke-width="6"/>
    ${sq(1000, 120, 60, 60, '#111', 6)}<circle cx="1030" cy="150" r="14" fill="#fff"/>
  </g>
  <g>
    ${limb([[330, 640], [330, 720]])}
    ${limb([[360, 700], [540, 650], [640, 530]], 18)}<circle cx="650" cy="515" r="26" fill="#f5b81f" stroke="${INK}" stroke-width="8"/>
    <g stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"><path d="M565 510 l30 -22 M575 545 l38 -6 M560 480 l14 -34"/></g>
    ${coin(280, 450, 200, 'despair')}
    ${sweat(95, 280, 1.2, 25)}${sweat(55, 430, .9, 40)}${sweat(495, 250, 1.1, -25)}${sweat(530, 380, .8, -40)}${sweat(130, 600, .7, 30)}
  </g>
  ${txt(50, 205, 180, RED, 'RENT', 'letter-spacing="-1"')}
  ${txt(395, 205, 180, '#fff', 'DUE', 'letter-spacing="-1"')}
`;

(async () => {
  await renderAll({ 'thumb-A.png': [W, H, A], 'thumb-B.png': [W, H, B], 'thumb-C.png': [W, H, C] }, OUT);
  fs.mkdirSync(OUT + '/small', { recursive: true });
  const browser = await chromium.launch();
  const url = f => 'data:image/png;base64,' + fs.readFileSync(OUT + '/' + f).toString('base64');
  const p = await browser.newPage({ viewport: { width: 320, height: 180 } });
  for (const k of ['A', 'B', 'C']) {
    await p.setContent(`<body style="margin:0"><img src="${url(`thumb-${k}.png`)}" width="320" height="180" style="display:block"></body>`);
    await p.waitForLoadState('load'); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/small/thumb-${k}.png` });
  }
  const cs = await browser.newPage({ viewport: { width: 1920, height: 640 } });
  const cell = k => `<div><img src="${url(`thumb-${k}.png`)}" width="600" height="337"><br><img src="${url(`small/thumb-${k}.png`)}" width="320" height="180" style="margin-top:12px"></div>`;
  await cs.setContent(`<body style="margin:0;background:#111;color:#fff;font:20px sans-serif;padding:20px"><div style="display:flex;gap:30px">${['A', 'B', 'C'].map(cell).join('')}</div></body>`);
  await cs.waitForTimeout(500);
  await cs.screenshot({ path: OUT + '/contact_v2.png' });
  await browser.close();
})();
