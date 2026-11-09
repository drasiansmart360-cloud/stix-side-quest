// v2 thumbnails: one focal point, extreme emotion, max contrast, bottom-right 15% kept clear.
// Run from anywhere: node render_v2.js   (needs playwright + internet for Google Fonts)
const { chromium } = require('playwright');
const OUT = __dirname + '/ep01';
const W = 1280, H = 720;

const HEAD = `<link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0}.t{font-family:Anton,'DejaVu Sans Condensed',sans-serif}</style>`;

// ---------- shared defs: background, grain, drop shadow ----------
const DEFS = `<defs>
  <radialGradient id="bg" cx="38%" cy="45%" r="75%"><stop offset="0" stop-color="#1a948c"/><stop offset=".6" stop-color="#0c5652"/><stop offset="1" stop-color="#062f2d"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .07 0"/></filter>
  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="6" dy="10" stdDeviation="8" flood-color="#000" flood-opacity=".45"/></filter>
  <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>`;
const BG = `<rect width="${W}" height="${H}" fill="url(#bg)"/>`;
const GRAIN = `<rect width="${W}" height="${H}" filter="url(#grain)"/>`;
const INK = '#141414', OUTLINE = 9;   // one outline weight for every mascot
const txt = (x, y, size, fill, s, extra = '') =>
  `<text x="${x}" y="${y}" class="t" font-size="${size}" fill="${fill}" stroke="${INK}" stroke-width="${size * 0.11}" paint-order="stroke" stroke-linejoin="round" ${extra}>${s}</text>`;

// ---------- mascot: coin head (same shading + highlight position every time) ----------
function coin(cx, cy, r, mood) {
  const s = r / 100; // design in a 100-unit coin
  const P = (x, y) => `${cx + x * s} ${cy + y * s}`;
  let face = '';
  const eye = (x, y, rw, rh, px, py, pr) =>
    `<ellipse cx="${cx + x * s}" cy="${cy + y * s}" rx="${rw * s}" ry="${rh * s}" fill="#fff" stroke="${INK}" stroke-width="${4.5 * s}"/>
     <circle cx="${cx + px * s}" cy="${cy + py * s}" r="${pr * s}" fill="${INK}"/>`;
  const brow = (x1, y1, x2, y2) => `<path d="M${P(x1, y1)} L${P(x2, y2)}" stroke="${INK}" stroke-width="${7 * s}" stroke-linecap="round"/>`;
  const sweat = (x, y, k) => `<path d="M${P(x, y)} q${9 * k * s} ${20 * k * s} 0 ${30 * k * s} q${-9 * k * s} ${-10 * k * s} 0 ${-30 * k * s}z" fill="#8fdcff" stroke="${INK}" stroke-width="${3.5 * s}"/>`;
  if (mood === 'despair') {          // wide eyes, tiny pupils, open downturned mouth, big sweat
    face = eye(-33, -14, 19, 23, -33, -10, 6) + eye(33, -14, 19, 23, 33, -10, 6)
      + brow(-56, -40, -20, -56) + brow(56, -40, 20, -56)
      + `<path d="M${P(-26, 48)} Q${P(0, 14)} ${P(26, 48)} Q${P(0, 40)} ${P(-26, 48)}z" fill="#3a1206" stroke="${INK}" stroke-width="${5 * s}" stroke-linejoin="round"/>`
      + sweat(78, -62, 1.5);
  } else if (mood === 'shocked') {   // wide eyes, big O mouth
    face = eye(-33, -16, 20, 24, -33, -14, 8) + eye(33, -16, 20, 24, 33, -14, 8)
      + brow(-54, -60, -14, -68) + brow(54, -60, 14, -68)
      + `<ellipse cx="${cx}" cy="${cy + 42 * s}" rx="${17 * s}" ry="${24 * s}" fill="#3a1206" stroke="${INK}" stroke-width="${5 * s}"/>`
      + sweat(80, -55, 1.1);
  } else if (mood === 'confused') {  // one brow up, eyes looking aside, squiggle mouth
    face = eye(-32, -12, 17, 20, -26, -10, 7) + eye(32, -14, 17, 22, 38, -12, 7)
      + brow(-52, -36, -16, -40) + brow(16, -52, 52, -44)
      + `<path d="M${P(-22, 44)} q${11 * s} ${-12 * s} ${22 * s} 0 q${11 * s} ${12 * s} ${22 * s} 0" fill="none" stroke="${INK}" stroke-width="${6 * s}" stroke-linecap="round"/>`;
  }
  return `<g filter="url(#shadow)">
    <circle cx="${cx + 6 * s}" cy="${cy + 7 * s}" r="${r}" fill="#9a6a00" stroke="${INK}" stroke-width="${OUTLINE}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f5b81f" stroke="${INK}" stroke-width="${OUTLINE}"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.82}" fill="none" stroke="#c98d00" stroke-width="${5 * s}" stroke-dasharray="${7 * s} ${9 * s}"/>
    <ellipse cx="${cx - 42 * s}" cy="${cy - 52 * s}" rx="${22 * s}" ry="${10 * s}" fill="#fff6cc" opacity=".85" transform="rotate(-32 ${cx - 42 * s} ${cy - 52 * s})"/>
  </g>${face}`;
}
// stick limb: list of points
const limb = (pts, w = 16) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ---------- reusable props ----------
function bill(x, y, rot, op) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}"><rect x="-55" y="-27" width="110" height="54" rx="6" fill="#7ed957" stroke="${INK}" stroke-width="4"/><circle r="14" fill="none" stroke="#2f6b1d" stroke-width="4"/></g>`;
}

const thumbs = {
  // ============ "$60K / STILL BROKE?" (priority) ============
  'thumb-A-still-broke_v2.png': `
    ${bill(700, 120, -20, .16)}${bill(560, 640, 25, .14)}${bill(1180, 640, -12, .12)}${bill(90, 110, 30, .14)}
    <g transform="rotate(-8 330 380)">
      ${limb([[330, 470], [330, 690]])}
      ${limb([[330, 520], [230, 560], [255, 600]])}${limb([[330, 520], [430, 560], [405, 600]])}
      <!-- open, empty wallet -->
      <g filter="url(#shadow)" transform="translate(330 640) scale(1.35) translate(-330 -640)">
        <path d="M200 595 L330 640 L330 720 L210 690z" fill="#7a4a24" stroke="${INK}" stroke-width="${OUTLINE}" stroke-linejoin="round"/>
        <path d="M460 595 L330 640 L330 720 L450 690z" fill="#8d5a2e" stroke="${INK}" stroke-width="${OUTLINE}" stroke-linejoin="round"/>
        <path d="M225 612 L330 650 L435 612" fill="none" stroke="#4a2a10" stroke-width="6"/>
      </g>
      <!-- dust puff + moth escaping -->
      <g opacity=".95"><circle cx="300" cy="575" r="20" fill="#d8d2c4"/><circle cx="330" cy="560" r="26" fill="#e6e0d3"/><circle cx="362" cy="578" r="18" fill="#d8d2c4"/></g>
      <g transform="translate(420 505) rotate(-20)"><ellipse cx="-15" cy="0" rx="17" ry="11" fill="#cfc6b3" stroke="${INK}" stroke-width="4"/><ellipse cx="15" cy="0" rx="17" ry="11" fill="#cfc6b3" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="0" rx="5" ry="13" fill="${INK}"/></g>
      ${coin(330, 290, 185, 'despair')}
    </g>
    ${txt(625, 330, 300, '#fff', '$60K', 'letter-spacing="-4"')}
    <path d="M630 300 C 760 250, 900 175, 1170 95 L1182 132 C 920 210, 770 290, 642 340 Z" fill="#e8262c" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    ${txt(612, 515, 132, '#f5c518', 'STILL BROKE?', 'letter-spacing="-2"')}
  `,

  // ============ "$3.17 / 9 DAYS" ============
  'thumb-C-3-dollars_v2.png': `
    ${limb([[345, 520], [345, 720]])}${limb([[345, 560], [520, 520], [640, 470]])}
    ${coin(345, 330, 225, 'shocked')}
    <!-- phone with cracked screen -->
    <g transform="translate(840 340) rotate(7)" filter="url(#shadow)">
      <rect x="-190" y="-270" width="380" height="540" rx="44" fill="${INK}"/>
      <rect x="-166" y="-244" width="332" height="488" rx="26" fill="#f4f7f6"/>
      <path d="M-166 -120 L-60 -40 L-110 60 L20 120 L-30 244 M-60 -40 L80 -90 L166 -60 M20 120 L166 170" fill="none" stroke="#9aa4a2" stroke-width="4"/>
    </g>
    <g transform="translate(840 340) rotate(7)">
      <g stroke="#e8262c" stroke-width="10" stroke-linecap="round" opacity=".9">
        <path d="M-205 -40 l-38 -10 M-210 20 l-44 0 M-205 80 l-38 10 M205 -40 l38 -10 M210 20 l44 0 M205 80 l38 10"/></g>
      <g filter="url(#glow)">${txt(0, 75, 190, '#e8262c', '$3.17', 'text-anchor="middle" letter-spacing="-4"')}</g>
      <circle cx="-165" cy="-250" r="46" fill="#e8262c" stroke="${INK}" stroke-width="8"/>
      ${txt(-165, -225, 70, '#fff', '!', 'text-anchor="middle"')}
    </g>
    <!-- calendar tag -->
    <g transform="translate(1175 470) rotate(8) scale(.85)" filter="url(#shadow)">
      <rect x="-85" y="-70" width="170" height="150" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/>
      <rect x="-85" y="-70" width="170" height="42" rx="14" fill="#e8262c" stroke="${INK}" stroke-width="7"/>
      <rect x="-50" y="-88" width="12" height="34" rx="6" fill="${INK}"/><rect x="38" y="-88" width="12" height="34" rx="6" fill="${INK}"/>
      <text x="0" y="40" text-anchor="middle" class="t" font-size="70" fill="${INK}">9</text>
      <text x="0" y="72" text-anchor="middle" class="t" font-size="26" fill="${INK}" letter-spacing="2">DAYS</text>
    </g>
  `,

  // ============ "WHERE DID IT GO?" ============
  'thumb-B-where-it-went_v2.png': (() => {
    const teeth = (n, w, h) => Array.from({ length: n }, (_, i) => `M${i * w} 0 l${w / 2} ${h} l${w / 2} ${-h}`).join(' ');
    const jaw = `<path d="${teeth(4, 18, 20)}" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    const angry = `<path d="M-30 -30 l18 8 M30 -30 l-18 8" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="-20" cy="-14" r="7" fill="${INK}"/><circle cx="20" cy="-14" r="7" fill="${INK}"/>`;
    const monster = (x, y, rot, color, glyph) => `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#shadow)">
        <circle r="82" fill="${color}" stroke="${INK}" stroke-width="${OUTLINE}"/>
        <g transform="translate(0 -4) scale(1.25)">${glyph}</g>
        <g transform="translate(-45 44) scale(1.25)">${jaw}</g>
        <g transform="translate(0 -6)" opacity=".0">${angry}</g>
      </g>`;
    const car = `<g transform="scale(1.1)"><path d="M-38 6 l8 -20 h40 l14 20 h12 v18 h-82 v-18z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="-20" cy="26" r="9" fill="${INK}"/><circle cx="22" cy="26" r="9" fill="${INK}"/></g>`;
    const burger = `<g><path d="M-36 -2 a36 26 0 0 1 72 0z" fill="#f2a33a" stroke="${INK}" stroke-width="5"/><rect x="-38" y="0" width="76" height="12" rx="6" fill="#6b3a1a" stroke="${INK}" stroke-width="4"/><rect x="-34" y="14" width="68" height="12" rx="6" fill="#f2a33a" stroke="${INK}" stroke-width="4"/></g>`;
    const play = `<g><rect x="-38" y="-24" width="76" height="52" rx="14" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-10 -10 l26 12 l-26 12z" fill="#e8262c"/></g>`;
    const card = `<g><rect x="-40" y="-24" width="80" height="52" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-40" y="-12" width="80" height="11" fill="${INK}"/><rect x="-30" y="10" width="22" height="9" rx="2" fill="#f5b81f"/></g>`;
    return `
    <!-- torn paycheck with bite marks -->
    <mask id="bites"><rect width="${W}" height="${H}" fill="#fff"/>
      <circle cx="140" cy="300" r="46" fill="#000"/><circle cx="600" cy="285" r="50" fill="#000"/>
      <circle cx="160" cy="560" r="48" fill="#000"/><circle cx="590" cy="570" r="44" fill="#000"/></mask>
    <g mask="url(#bites)" filter="url(#shadow)">
      <path d="M140 300 L250 286 270 300 300 284 600 285 612 340 598 380 614 430 600 470 590 570 470 582 450 568 420 584 160 560 150 520 138 470 152 420 136 360z"
        fill="#7ed957" stroke="${INK}" stroke-width="${OUTLINE}" stroke-linejoin="round"/>
      <path d="M200 340 h300" stroke="#3f8a26" stroke-width="10" stroke-linecap="round"/>
    </g>
    ${txt(375, 488, 120, '#123a0b', '$1,790', 'text-anchor="middle" stroke="#7ed957" stroke-width="0"')}
    ${monster(115, 275, -18, '#e8262c', car)}
    ${monster(630, 265, 18, '#ff8a1f', burger)}
    ${monster(130, 590, -160, '#a66bff', play)}
    ${monster(625, 595, 160, '#2fa8ff', card)}
    ${limb([[970, 470], [970, 690]])}
    ${limb([[970, 530], [860, 520], [790, 460]])}${limb([[970, 530], [1080, 520], [1150, 460]])}
    ${limb([[970, 690], [935, 720]])}
    ${coin(970, 330, 150, 'confused')}
    ${txt(70, 165, 132, '#f5c518', 'WHERE DID IT GO?', 'letter-spacing="-3"')}
    `;
  })(),
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  for (const [file, body] of Object.entries(thumbs)) {
    await page.setContent(`<html><head>${HEAD}</head><body><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${BG}${GRAIN}${body}</svg></body></html>`, { waitUntil: 'networkidle' }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${OUT}/${file}` });
    console.log('wrote', file);
  }
  await browser.close();
})();
