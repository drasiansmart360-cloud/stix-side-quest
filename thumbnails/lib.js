// v2 thumbnails: one focal point, extreme emotion, max contrast, bottom-right 15% kept clear.
// Run from anywhere: node render_v2.js   (needs playwright + internet for Google Fonts)
const { chromium } = require('playwright');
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


async function renderAll(items, outDir) { // items: {file: [w,h,body]}
  const browser = await chromium.launch();
  for (const [file, [w, h, body]] of Object.entries(items)) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(`<html><head>${HEAD}</head><body><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEFS.replace(/width="\$\{W\}"/g,'')}<rect width="${w}" height="${h}" fill="url(#bg)"/><rect width="${w}" height="${h}" filter="url(#grain)"/>${body}</svg></body></html>`, { waitUntil: 'networkidle' }).catch(() => {});
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => document.querySelectorAll('text[data-maxw]').forEach(t => {
      const w = t.getBBox().width, m = +t.dataset.maxw, fs = +t.getAttribute('font-size');
      if (w > m) { const k = m / w; t.setAttribute('font-size', fs * k); const sw = t.getAttribute('stroke-width'); if (sw) t.setAttribute('stroke-width', sw * k); }
    }));
    await page.screenshot({ path: `${outDir}/${file}` });
    await page.close(); console.log('wrote', file);
  }
  await browser.close();
}
module.exports = { coin, limb, txt, bill, INK, OUTLINE, renderAll };
