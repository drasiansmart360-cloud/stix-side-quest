// painted_kit.js - the "painted" 2D look for Stix (thumbnails now, Remotion Stix.tsx from EP03).
// Pure functions that return SVG strings (no DOM, no Playwright), so they port to React by
// swapping the template strings for JSX (or via dangerouslySetInnerHTML as a first step).
// Usage: put paintedDefs() once inside <svg>, then call the pieces.
// Rules: thick dark outlines (INK), soft gradient shading, square corners on paper/cards (no rx),
// coin face is round, one outline weight for the mascot (OUTLINE).
const INK = '#141414', OUTLINE = 9;
const RED = '#e8262c', YEL = '#ffd21f';

// ---- shared gradients/filters (ids are prefixed pk- so they never clash) ----
function paintedDefs() {
  return `<defs>
  <radialGradient id="pk-coin" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff0a0"/><stop offset=".35" stop-color="#ffd23a"/><stop offset=".8" stop-color="#e8a010"/><stop offset="1" stop-color="#b87400"/></radialGradient>
  <radialGradient id="pk-drop" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#e8f9ff"/><stop offset=".5" stop-color="#8fdcff"/><stop offset="1" stop-color="#3b9bd6"/></radialGradient>
  <linearGradient id="pk-paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset=".7" stop-color="#fff0c4"/><stop offset="1" stop-color="#ecd9a2"/></linearGradient>
  <linearGradient id="pk-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a4d"/><stop offset="1" stop-color="#b8141a"/></linearGradient>
  <linearGradient id="pk-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef2"/><stop offset=".5" stop-color="#9aa6b0"/><stop offset="1" stop-color="#5e6a75"/></linearGradient>
  <linearGradient id="pk-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6db4ff"/><stop offset="1" stop-color="#1b4fb0"/></linearGradient>
  <filter id="pk-shadow" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="7" dy="11" stdDeviation="7" flood-color="#000" flood-opacity=".5"/></filter>
  <filter id="pk-hard" x="-10%" y="-10%" width="125%" height="130%"><feDropShadow dx="7" dy="8" stdDeviation="0" flood-color="#000" flood-opacity=".9"/></filter>
  <filter id="pk-bgsoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="16"/><feColorMatrix type="saturate" values=".55"/></filter>
  <filter id="pk-sat"><feColorMatrix type="saturate" values="1.3"/></filter>
  <filter id="pk-sat2"><feColorMatrix type="saturate" values="1.55"/></filter>
  <filter id="pk-glowblur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="26"/></filter>
  <radialGradient id="pk-rim"><stop offset="0" stop-color="#ffb84a" stop-opacity=".95"/><stop offset=".55" stop-color="#ff8a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
  <radialGradient id="pk-redvig" cx="50%" cy="50%" r="72%"><stop offset=".5" stop-color="#d00000" stop-opacity="0"/><stop offset="1" stop-color="#d00000" stop-opacity=".3"/></radialGradient>
  <filter id="pk-blur"><feGaussianBlur stdDeviation="4"/></filter>
</defs>`;
}

// ---- small helpers ----
const sq = (x, y, w, h, fill, sw = 7, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="miter" ${extra}/>`;
const limb = (pts, w = 16) => {
  const d = pts.map(p => p.join(',')).join(' ');
  return `<polyline points="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="${d}" fill="none" stroke="#3b3b3b" stroke-width="${w * 0.22}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-${w * 0.18} -${w * 0.18})"/>`;
};
// text with optional dark outline
const txt = (x, y, size, fill, s, extra = '', stroke = true) =>
  `<text x="${x}" y="${y}" class="t" font-size="${size}" fill="${fill}" ${stroke ? `stroke="${INK}" stroke-width="${size * 0.13}" paint-order="stroke" stroke-linejoin="round"` : ''} ${extra}>${s}</text>`;

// ---- sweat drop (shaded) ----
const sweat = (x, y, k = 1, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="M0 0 q24 42 0 64 q-24 -22 0 -64z" fill="url(#pk-drop)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-8 38 q2 11 9 14" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></g>`;

// ---- yellow stress "!" marks ----
const bang = (x, y, k = 1, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><path d="M-9 0 L9 0 L6 46 L-6 46z" fill="${YEL}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="64" r="9" fill="${YEL}" stroke="${INK}" stroke-width="5"/></g>`;
const stressLines = (cx, cy, r, a0, a1, n = 3) => {
  let o = '';
  for (let i = 0; i < n; i++) {
    const a = (a0 + (a1 - a0) * (n === 1 ? .5 : i / (n - 1))) * Math.PI / 180;
    const x1 = cx + Math.cos(a) * (r + 18), y1 = cy + Math.sin(a) * (r + 18), x2 = cx + Math.cos(a) * (r + 62), y2 = cy + Math.sin(a) * (r + 62);
    o += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${YEL}" stroke-width="9" stroke-linecap="round"/>`;
  }
  return o;
};

// ---- Stix coin head, painted. mood: 'panic' | 'flood' | 'shocked' ----
function stixHead(cx, cy, r, mood = 'panic') {
  const s = r / 100, P = (x, y) => `${cx + x * s} ${cy + y * s}`;
  const eye = (x, y, rw, rh, px, py, pr) =>
    `<ellipse cx="${cx + x * s}" cy="${cy + y * s}" rx="${rw * s}" ry="${rh * s}" fill="#fff" stroke="${INK}" stroke-width="${4.5 * s}"/>
     <circle cx="${cx + px * s}" cy="${cy + py * s}" r="${pr * s}" fill="${INK}"/>
     <circle cx="${cx + (px - pr * .35) * s}" cy="${cy + (py - pr * .4) * s}" r="${pr * .38 * s}" fill="#fff"/>`;
  const brow = (x1, y1, x2, y2) => `<path d="M${P(x1, y1)} L${P(x2, y2)}" stroke="${INK}" stroke-width="${8 * s}" stroke-linecap="round"/>`;
  let face = '', drops = '';
  if (mood === 'shocked') {
    face = eye(-33, -16, 21, 26, -33, -14, 8) + eye(33, -16, 21, 26, 33, -14, 8)
      + brow(-56, -62, -14, -74) + brow(56, -62, 14, -74)
      + `<ellipse cx="${cx}" cy="${cy + 44 * s}" rx="${18 * s}" ry="${26 * s}" fill="#3a1206" stroke="${INK}" stroke-width="${5.5 * s}"/><ellipse cx="${cx}" cy="${cy + 58 * s}" rx="${11 * s}" ry="${9 * s}" fill="#d9524a"/>`;
    drops = sweat(cx + 95 * s, cy - 80 * s, 1.1 * s) + sweat(cx - 120 * s, cy - 20 * s, .9 * s, 15);
  } else { // panic / flood: tiny pupils, worried brows, open frown with tongue
    face = eye(-33, -14, 20, 24, -33, -10, 6.5) + eye(33, -14, 20, 24, 33, -10, 6.5)
      + brow(-58, -38, -18, -62) + brow(58, -38, 18, -62)
      + `<path d="M${P(-28, 50)} Q${P(0, 12)} ${P(28, 50)} Q${P(0, 40)} ${P(-28, 50)}z" fill="#3a1206" stroke="${INK}" stroke-width="${5.5 * s}" stroke-linejoin="round"/>
         <path d="M${P(-12, 44)} Q${P(0, 30)} ${P(12, 44)} Q${P(0, 40)} ${P(-12, 44)}z" fill="#d9524a"/>`;
    drops = sweat(cx + 100 * s, cy - 70 * s, 1.1 * s, -10) + sweat(cx - 125 * s, cy - 10 * s, .85 * s, 15);
    if (mood === 'flood') {
      drops += sweat(cx + 125 * s, cy + 10 * s, 1.0 * s, -25) + sweat(cx - 85 * s, cy - 95 * s, .8 * s, 25)
        + sweat(cx + 40 * s, cy - 130 * s, .7 * s, -5) + sweat(cx - 140 * s, cy + 60 * s, .75 * s, 35)
        + sweat(cx + 140 * s, cy + 80 * s, .7 * s, -35) + sweat(cx - 30 * s, cy + 120 * s, .6 * s, 5)
        + `<path d="M${P(-52, -8)} q${-6 * s} ${40 * s} ${-2 * s} ${70 * s}" fill="none" stroke="#8fdcff" stroke-width="${7 * s}" stroke-linecap="round"/>`;
    }
  }
  const head = `<g filter="url(#pk-shadow)">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pk-coin)" stroke="${INK}" stroke-width="${OUTLINE}"/></g>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.84}" fill="none" stroke="#a86a00" stroke-width="${4 * s}" stroke-dasharray="${7 * s} ${10 * s}" opacity=".75"/>
    <path d="M${cx - r * .8} ${cy + r * .55} A${r * .97} ${r * .97} 0 0 0 ${cx + r * .8} ${cy + r * .55}" fill="none" stroke="#8a5400" stroke-width="${10 * s}" stroke-linecap="round" opacity=".35"/>
    <ellipse cx="${cx - 52 * s}" cy="${cy - 58 * s}" rx="${24 * s}" ry="${10 * s}" fill="#fffbe0" opacity=".9" transform="rotate(-35 ${cx - 52 * s} ${cy - 58 * s})"/>
    <circle cx="${cx - 24 * s}" cy="${cy - 78 * s}" r="${4.5 * s}" fill="#fffbe0" opacity=".9"/>
    <ellipse cx="${cx - 62 * s}" cy="${cy + 18 * s}" rx="${12 * s}" ry="${8 * s}" fill="#ff7a3a" opacity=".35"/><ellipse cx="${cx + 62 * s}" cy="${cy + 18 * s}" rx="${12 * s}" ry="${8 * s}" fill="#ff7a3a" opacity=".35"/>`;
  return head + face + drops;
}

// ---- body poses (dark stick limbs). head center cx,cy radius r. Returns {back, front} so limbs can sit behind/in front of head ----
function stixPose(pose, cx, cy, r) {
  const b = cy + r - 10; // neck
  const torso = limb([[cx, b], [cx, b + 140]], 20);
  if (pose === 'scratch') {
    return torso
      + limb([[cx, b + 60], [cx - r * .95, b - 40], [cx - r * .62, cy - r * .98]], 17) + hand(cx - r * .62, cy - r * 1.0, -20)
      + limb([[cx, b + 60], [cx + r * .55, b + 100], [cx + r * .72, b + 45]], 17);
  }
  if (pose === 'hands-up') {
    return torso
      + limb([[cx, b + 55], [cx - r * 1.05, b - 60], [cx - r * 1.05, cy - r * .1]], 17) + hand(cx - r * 1.05, cy - r * .12, 0)
      + limb([[cx, b + 55], [cx + r * 1.05, b - 60], [cx + r * 1.05, cy - r * .1]], 17) + hand(cx + r * 1.05, cy - r * .12, 0);
  }
  if (pose === 'hands-cheeks') {
    return torso
      + limb([[cx, b + 55], [cx - r * 1.1, b + 20], [cx - r * .8, cy + r * .2]], 17) + hand(cx - r * .8, cy + r * .2, 0)
      + limb([[cx, b + 55], [cx + r * 1.1, b + 20], [cx + r * .8, cy + r * .2]], 17) + hand(cx + r * .8, cy + r * .2, 0);
  }
  return torso;
}
function hand(x, y, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="21" fill="#2a2a2a" stroke="${INK}" stroke-width="7"/>
  ${[-12, 0, 12].map(d => `<path d="M${d} -16 l${d * .5} -17" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>`;
}

// ---- painted props ----
function gasNozzle(x, y, rot = 0, k = 1) { // red gas pump nozzle with hose
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)">
  <path d="M-10 -60 q-70 10 -90 60 q-10 40 -60 40" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
  <path d="M-10 -60 q-70 10 -90 60 q-10 40 -60 40" fill="none" stroke="#3a3a3a" stroke-width="9" stroke-linecap="round"/>
  <path d="M-30 -80 h70 q18 0 18 18 v70 q0 12 -12 12 h-22 q-10 0 -10 -12 v-40 h-44z" fill="url(#pk-red)" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M58 -70 l60 28 l-8 16 l-52 -16z" fill="url(#pk-steel)" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-18 -70 h50" stroke="#ffd0c8" stroke-width="5" stroke-linecap="round"/></g>`;
}
function oilDrop(x, y, k = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)"><path d="M0 -60 q46 62 38 96 q-6 28 -38 28 q-32 0 -38 -28 q-8 -34 38 -96z" fill="#2b2118" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-18 -8 q-10 20 -4 34" fill="none" stroke="#8a6a3a" stroke-width="7" stroke-linecap="round"/><ellipse cx="-14" cy="-20" rx="6" ry="10" fill="#b99a66" transform="rotate(20 -14 -20)"/></g>`;
}
function wrench(x, y, rot = 0, k = 1) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)">
  <path d="M-12 -10 h24 v110 q0 14 -12 14 q-12 0 -12 -14z" fill="url(#pk-steel)" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-38 -66 l22 18 v28 h32 v-28 l22 -18 q16 20 -2 52 q-14 22 -36 22 q-22 0 -36 -22 q-18 -32 -2 -52z" fill="url(#pk-steel)" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-4 20 v92" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;
}
function taxesPaper(x, y, rot = -8, k = 1) { // small paper titled TAXES (square corners)
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)">
  ${sq(-62, -52, 124, 104, 'url(#pk-paper)', 6)}
  ${txt(0, -16, 38, '#b3141a', 'TAXES', 'text-anchor="middle" data-maxw="104"', false)}
  <path d="M-42 6 h84 M-42 22 h84 M-42 38 h52" stroke="#9c8f6a" stroke-width="5"/></g>`;
}
function bill(x, y, rot = 0, k = 1) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)">${sq(-60, -30, 120, 60, '#7ed957', 5)}<circle r="15" fill="none" stroke="#2f6b1d" stroke-width="5"/><path d="M-50 -20 h20 M30 20 h20" stroke="#2f6b1d" stroke-width="4"/></g>`;
}
// angry car-monster prop (C): painted blue sedan with eyes + teeth, chewing a bill
function carMonster(x, y, k = 1, rot = 0) {
  const tooth = (tx, ty, up) => `<path d="M${tx} ${ty} l11 ${up ? 22 : -22} l11 ${up ? -22 : 22}z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="miter"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)">
  <path d="M-210 60 v-60 q0 -22 28 -30 l60 -16 l52 -50 q14 -12 34 -12 h96 q22 0 36 14 l46 46 l50 14 q20 6 20 28 v66z" fill="url(#pk-blue)" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M-96 -50 l36 -40 h92 l34 40z" fill="#bfe6ff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-80 -14 h250" stroke="#8cc4ff" stroke-width="7" opacity=".7"/>
  <ellipse cx="-20" cy="-64" rx="20" ry="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-14" cy="-60" r="8" fill="${INK}"/><circle cx="-17" cy="-64" r="3" fill="#fff"/>
  <ellipse cx="60" cy="-64" rx="20" ry="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="54" cy="-60" r="8" fill="${INK}"/><circle cx="51" cy="-64" r="3" fill="#fff"/>
  <path d="M-48 -92 l50 18 M96 -92 l-50 18" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  ${sq(-170, 6, 250, 50, '#2a0808', 7)}${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => tooth(-164 + i * 22.6, 10, true)).join('')}
  <path d="M170 -4 q38 0 40 24 v22 h-40z" fill="${RED}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="-120" cy="66" r="42" fill="#222" stroke="${INK}" stroke-width="8"/><circle cx="-120" cy="66" r="16" fill="#bbb"/>
  <circle cx="110" cy="66" r="42" fill="#222" stroke="${INK}" stroke-width="8"/><circle cx="110" cy="66" r="16" fill="#bbb"/></g>`;
}

// ---- receipt card: cream paper, thick dark outline, square corners, zigzag tear at bottom ----
// rows: [{label, value, red}]; x,y = top-left, w,h body size; rot degrees
function receiptCard({ x, y, w, h, rot = -3, rows }) {
  const zig = 16, n = Math.round(w / 34), step = w / n;
  let tear = `M${x} ${y} H${x + w} V${y + h}`;
  for (let i = 0; i < n; i++) tear += ` l${-step / 2} ${zig} l${-step / 2} ${-zig}`;
  tear += 'z';
  const cx = x + w / 2, cy = y + h / 2;
  let body = '';
  const rowH = (h - 40) / rows.length;
  rows.forEach((r, i) => {
    const top = y + 22 + i * rowH;
    body += txt(x + 32, top + 42, 44, '#2a2a2a', r.label, 'letter-spacing="3" data-maxw="' + (w - 64) + '"', false);
    body += txt(cx, top + rowH - 18, 106, r.red ? '#e3141c' : '#1d1d1d', r.value, `text-anchor="middle" letter-spacing="-2" data-maxw="${w - 70}"`, !!r.red);
    if (i < rows.length - 1) body += `<path d="M${x + 24} ${top + rowH - 10} H${x + w - 24}" stroke="#2a2a2a" stroke-width="5" stroke-dasharray="16 10"/>`;
  });
  return `<g transform="rotate(${rot} ${cx} ${cy})"><g filter="url(#pk-shadow)"><path d="${tear}" fill="url(#pk-paper)" stroke="${INK}" stroke-width="10" stroke-linejoin="miter"/></g>
  <path d="M${x + 8} ${y + 8} H${x + w - 8}" stroke="#fff" stroke-width="5" opacity=".8"/>${body}</g>`;
}

// ---- headline: word1 white + word2 yellow, centered, auto-fit via data-maxw, brush underline under word2 ----
function headline(w1, w2, y = 170, size = 175, maxw = 1170) {
  return `<g filter="url(#pk-hard)"><path id="pk-ul" d="" fill="${YEL}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <text id="pk-h" x="640" y="${y}" class="t" font-size="${size}" text-anchor="middle" stroke="${INK}" stroke-width="${size * 0.15}" paint-order="stroke" stroke-linejoin="round" data-maxw="${maxw}" letter-spacing="2"><tspan fill="#fff">${w1}</tspan><tspan id="pk-w2" dx="26" fill="${YEL}">${w2}</tspan></text></g>`;
}
// run in page after fonts load: fits headline + shapes the underline brush stroke
const headlineFitScript = `(() => {
  document.querySelectorAll('text[data-maxw]').forEach(t => {
    const bb = t.getBBox(), m = +t.dataset.maxw, fs = +t.getAttribute('font-size');
    if (bb.width > m) { const k = m / bb.width; t.setAttribute('font-size', fs * k); const sw = t.getAttribute('stroke-width'); if (sw) t.setAttribute('stroke-width', sw * k); }
  });
  const h = document.getElementById('pk-h'); if (!h) return;
  const w2 = document.getElementById('pk-w2'), n = h.getNumberOfChars(), c = w2.textContent.length;
  const a = h.getStartPositionOfChar(n - c), b = h.getEndPositionOfChar(n - 1), y = a.y + 22, x0 = a.x - 6, x1 = b.x + 6, L = x1 - x0;
  document.getElementById('pk-ul').setAttribute('d',
    'M' + x0 + ' ' + (y + 4) + ' Q' + (x0 + L * .3) + ' ' + (y - 8) + ' ' + (x0 + L * .6) + ' ' + (y - 2) + ' T' + x1 + ' ' + (y - 8) +
    ' L' + (x1 - 10) + ' ' + (y + 16) + ' Q' + (x0 + L * .6) + ' ' + (y + 20) + ' ' + (x0 + L * .35) + ' ' + (y + 24) + ' T' + (x0 + 6) + ' ' + (y + 22) + 'z');
})()`;

// warm rim glow behind Stix's head / behind a card
const rimGlowCircle = (cx, cy, r) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 1.55) + '" fill="url(#pk-rim)"/>';
const rimGlowRect = (x, y, w, h, rot, color = '#ffa23a') => '<rect x="' + (x - 20) + '" y="' + (y - 20) + '" width="' + (w + 40) + '" height="' + (h + 40) + '" fill="' + color + '" opacity=".85" filter="url(#pk-glowblur)" transform="rotate(' + rot + ' ' + (x + w / 2) + ' ' + (y + h / 2) + ')"/>';
// thick hand-drawn red arrow with black outline: tail (x0,y0) -> tip (x1,y1); bow bends the shaft
function arrow(x0, y0, x1, y1, bow = 40) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + bow, a = Math.atan2(y1 - my, x1 - mx), L = 58, Wd = 40;
  const bx = x1 - Math.cos(a) * L * .6, by = y1 - Math.sin(a) * L * .6;
  const p1 = [x1 - Math.cos(a) * L + Math.cos(a + Math.PI / 2) * Wd, y1 - Math.sin(a) * L + Math.sin(a + Math.PI / 2) * Wd];
  const p2 = [x1 - Math.cos(a) * L - Math.cos(a + Math.PI / 2) * Wd, y1 - Math.sin(a) * L - Math.sin(a + Math.PI / 2) * Wd];
  const shaft = 'M' + x0 + ' ' + y0 + ' Q' + mx + ' ' + my + ' ' + bx + ' ' + by;
  const head = x1 + ',' + y1 + ' ' + p1.join(',') + ' ' + p2.join(',');
  return '<g filter="url(#pk-shadow)"><path d="' + shaft + '" fill="none" stroke="' + INK + '" stroke-width="36" stroke-linecap="round"/>'
    + '<polygon points="' + head + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="16" stroke-linejoin="round"/>'
    + '<path d="' + shaft + '" fill="none" stroke="#ff1f1f" stroke-width="20" stroke-linecap="round"/>'
    + '<polygon points="' + head + '" fill="#ff1f1f"/></g>';
}
// yellow/black caution triangle with !
const cautionTriangle = (x, y, k = 1, rot = 0) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + k + ')" filter="url(#pk-shadow)"><path d="M0 -52 L56 44 H-56z" fill="#ffd21f" stroke="' + INK + '" stroke-width="10" stroke-linejoin="round"/><path d="M-6 -18 h12 l-3 38 h-6z" fill="' + INK + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="32" r="6" fill="' + INK + '"/></g>';
// red tear-off calendar page "DAY n / 30" with torn top edge + ring holes (square corners)
function calendarPage(x, y, label) {
  return '<g transform="translate(' + x + ' ' + y + ') rotate(-2)" filter="url(#pk-shadow)">'
    + '<path d="M0 8 l16 -8 l16 8 l16 -8 l16 8 l16 -8 l16 8 l16 -8 l16 8 l16 -8 l16 8 l16 -8 l16 8 l16 -8 l16 8 l16 -8 l16 8 V90 H0z" fill="url(#pk-red)" stroke="' + INK + '" stroke-width="8" stroke-linejoin="miter"/>'
    + '<circle cx="34" cy="20" r="6" fill="#4a0a0a"/><circle cx="262" cy="20" r="6" fill="#4a0a0a"/>'
    + '<text x="148" y="76" class="t" font-size="56" fill="#fff" stroke="' + INK + '" stroke-width="7" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" letter-spacing="2">' + label + '</text></g>';
}
// ticking-clock icon
const clockIcon = (x, y, r = 36) => '<g transform="translate(' + x + ' ' + y + ')" filter="url(#pk-shadow)"><circle r="' + r + '" fill="#fffbe8" stroke="' + INK + '" stroke-width="8"/>'
  + [0, 90, 180, 270].map(a => '<path d="M0 ' + (-r + 8) + ' v7" stroke="' + INK + '" stroke-width="4" transform="rotate(' + a + ')"/>').join('')
  + '<path d="M0 0 V' + (-r * .6) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M0 0 L' + (r * .45) + ' ' + (r * .2) + '" stroke="#e3141c" stroke-width="6" stroke-linecap="round"/><circle r="4" fill="' + INK + '"/>'
  + '<path d="M' + (-r - 16) + ' -10 q-10 10 0 20 M' + (r + 16) + ' -10 q10 10 0 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>';

// ===================================================================================
// Thumbnail template v6 (2026-11-14). Spec-driven; see render_v6.js + specs/*.json.
// Max 3 elements, <=3 tokens, units on every number, digits from the sheet, no caution triangle.
// (cautionTriangle / arrow / calendarPage above stay exported ONLY for older scripts; v6 never uses them.)
// ===================================================================================
const CREAM = '#fff6dc';
function v6Defs() {
  return `<defs>
  <linearGradient id="pk6-boss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a3ff0"/><stop offset=".55" stop-color="#5a1aa8"/><stop offset="1" stop-color="#2a0a58"/></linearGradient>
  <linearGradient id="pk6-old" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4d9a8"/><stop offset=".5" stop-color="#b9a766"/><stop offset="1" stop-color="#7d6d3a"/></linearGradient>
  <linearGradient id="pk6-denim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8fd6"/><stop offset=".6" stop-color="#2c5aa8"/><stop offset="1" stop-color="#1b3a78"/></linearGradient>
  <linearGradient id="pk6-denim2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb8f0"/><stop offset="1" stop-color="#4a7cc8"/></linearGradient>
  <radialGradient id="pk6-vig" cx="50%" cy="50%" r="75%"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
  <linearGradient id="pk6-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9e4"/><stop offset="1" stop-color="#ff8a7a"/></linearGradient>
  <filter id="pk6-sat" x="-30%" y="-30%" width="160%" height="160%"><feColorMatrix type="saturate" values="1.5"/></filter>
</defs>`;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// parts: string or [{t, a}] (a = take the accent colour). Returns tspans.
const partsToTspans = (parts, accent, base = CREAM) =>
  (typeof parts === 'string' ? [{ t: parts }] : parts).map(p => `<tspan fill="${p.a ? accent : base}">${esc(p.t)}</tspan>`).join('');
const partsText = parts => (typeof parts === 'string' ? parts : parts.map(p => p.t).join(''));

// v6 headline (<=3 tokens). anchor start|middle. Wrapped in .hl for QA.
function headlineV6({ parts, x = 640, y = 190, size = 165, anchor = 'middle', accent, maxw = 1168 }) {
  return `<g class="hl" filter="url(#pk-hard)"><text x="${x}" y="${y}" class="t" font-size="${size}" text-anchor="${anchor}" stroke="${INK}" stroke-width="${size * 0.13}" paint-order="stroke" stroke-linejoin="round" data-maxw="${maxw}">${partsToTspans(parts, accent)}</text></g>`;
}

// ---- coin base (no face). old = aged, dull gold ----
function coinBase(cx, cy, r, old = false) {
  const s = r / 100;
  return `<g filter="url(#pk-shadow)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${old ? 'url(#pk6-old)' : 'url(#pk-coin)'}" stroke="${INK}" stroke-width="${OUTLINE}"/></g>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.84}" fill="none" stroke="${old ? '#6d5f33' : '#a86a00'}" stroke-width="${4 * s}" stroke-dasharray="${7 * s} ${10 * s}" opacity=".75"/>
    <path d="M${cx - r * .8} ${cy + r * .55} A${r * .97} ${r * .97} 0 0 0 ${cx + r * .8} ${cy + r * .55}" fill="none" stroke="${old ? '#4a3f1c' : '#8a5400'}" stroke-width="${10 * s}" stroke-linecap="round" opacity=".35"/>
    <ellipse cx="${cx - 52 * s}" cy="${cy - 58 * s}" rx="${24 * s}" ry="${10 * s}" fill="#fffbe0" opacity="${old ? .45 : .9}" transform="rotate(-35 ${cx - 52 * s} ${cy - 58 * s})"/>
    <ellipse cx="${cx - 62 * s}" cy="${cy + 18 * s}" rx="${12 * s}" ry="${8 * s}" fill="#ff7a3a" opacity="${old ? .12 : .35}"/><ellipse cx="${cx + 62 * s}" cy="${cy + 18 * s}" rx="${12 * s}" ry="${8 * s}" fill="#ff7a3a" opacity="${old ? .12 : .35}"/>`;
}
// ---- v6 faces. mood: deadpan | hopeful | drained. gaze [-1..1, -1..1]. years: wrinkles + grey hair ----
function faceV6(cx, cy, r, mood, { gaze = [0, 0], years = false } = {}) {
  const s = r / 100, X = x => cx + x * s, Y = y => cy + y * s;
  const eye = (x, y, rw, rh, pr, g) => {
    const px = x + g[0] * (rw - pr - 3), py = y + g[1] * (rh - pr - 3);
    return `<ellipse cx="${X(x)}" cy="${Y(y)}" rx="${rw * s}" ry="${rh * s}" fill="#fff" stroke="${INK}" stroke-width="${4.5 * s}"/>
      <circle cx="${X(px)}" cy="${Y(py)}" r="${pr * s}" fill="${INK}"/><circle cx="${X(px - pr * .35)}" cy="${Y(py - pr * .4)}" r="${pr * .36 * s}" fill="#fff"/>`;
  };
  const lid = (x, y, rw, rh, drop, col) =>
    `<path d="M${X(x - rw)} ${Y(y + drop)} A${rw * s} ${rh * s} 0 0 1 ${X(x + rw)} ${Y(y + drop)} Z" fill="${col}" stroke="${INK}" stroke-width="${4.5 * s}" stroke-linejoin="round"/>`;
  const ln = (d, w = 7, c = INK, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w * s}" stroke-linecap="round" opacity="${o}"/>`;
  let f = '';
  if (mood === 'deadpan') {
    f += eye(-33, -8, 21, 25, 9, gaze) + eye(33, -8, 21, 25, 9, gaze) + lid(-33, -8, 21, 25, 5, '#f0b020') + lid(33, -8, 21, 25, 5, '#f0b020')
      + ln(`M${X(-58)} ${Y(-40)} L${X(-12)} ${Y(-38)}`, 8) + ln(`M${X(12)} ${Y(-38)} L${X(58)} ${Y(-40)}`, 8) + ln(`M${X(-22)} ${Y(52)} L${X(22)} ${Y(52)}`, 7);
  } else if (mood === 'hopeful') {
    const g = gaze[0] || gaze[1] ? gaze : [.35, -.5];
    f += eye(-32, -14, 22, 28, 11, g) + eye(32, -14, 22, 28, 11, g)
      + ln(`M${X(-54)} ${Y(-52)} Q${X(-34)} ${Y(-70)} ${X(-12)} ${Y(-58)}`, 7) + ln(`M${X(12)} ${Y(-58)} Q${X(34)} ${Y(-70)} ${X(54)} ${Y(-52)}`, 7)
      + `<path d="M${X(-34)} ${Y(30)} Q${X(0)} ${Y(72)} ${X(34)} ${Y(30)} Q${X(0)} ${Y(40)} ${X(-34)} ${Y(30)}z" fill="#3a1206" stroke="${INK}" stroke-width="${5.5 * s}" stroke-linejoin="round"/>`;
  } else { // drained
    const g = gaze[0] || gaze[1] ? gaze : [.1, .6], bag = '#5a4515';
    f += eye(-33, -8, 20, 22, 8, g) + eye(33, -8, 20, 22, 8, g) + lid(-33, -8, 20, 22, 6, years ? '#b9a766' : '#e0a81c') + lid(33, -8, 20, 22, 6, years ? '#b9a766' : '#e0a81c')
      + ln(`M${X(-53)} ${Y(16)} Q${X(-33)} ${Y(28)} ${X(-13)} ${Y(16)}`, 5, bag, .85) + ln(`M${X(13)} ${Y(16)} Q${X(33)} ${Y(28)} ${X(53)} ${Y(16)}`, 5, bag, .85)
      + ln(`M${X(-60)} ${Y(-34)} L${X(-16)} ${Y(-52)}`, 8) + ln(`M${X(16)} ${Y(-52)} L${X(60)} ${Y(-34)}`, 8)
      + ln(`M${X(-24)} ${Y(58)} Q${X(0)} ${Y(42)} ${X(24)} ${Y(58)}`, 6.5);
    if (years) {
      f += ln(`M${X(-40)} ${Y(-70)} Q${X(0)} ${Y(-82)} ${X(40)} ${Y(-70)}`, 4, bag, .75) + ln(`M${X(-32)} ${Y(-60)} Q${X(0)} ${Y(-69)} ${X(32)} ${Y(-60)}`, 4, bag, .75)
        + ln(`M${X(-66)} ${Y(-14)} l${-8 * s / s} ${-6}`, 3.5, bag, .7) + ln(`M${X(-66)} ${Y(-4)} l${-9} ${2}`, 3.5, bag, .7) + ln(`M${X(66)} ${Y(-14)} l${8} ${-6}`, 3.5, bag, .7) + ln(`M${X(66)} ${Y(-4)} l${9} ${2}`, 3.5, bag, .7);
    }
  }
  return f;
}
// grey wisps for the aged coin (drawn behind the coin)
function greyHair(cx, cy, r) {
  const s = r / 100;
  return [-48, -22, 4, 28, 50].map((a, i) => {
    const ang = (-90 + a) * Math.PI / 180, x1 = cx + Math.cos(ang) * r * .94, y1 = cy + Math.sin(ang) * r * .94, len = (20 + (i % 2) * 10) * s;
    const x2 = x1 + Math.cos(ang + .25) * len, y2 = y1 + Math.sin(ang + .25) * len;
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="${13 * s}" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#d8d8d8" stroke-width="${6 * s}" stroke-linecap="round"/>`;
  }).join('');
}
// stick body for v6 (short torso so the figure stays above the bottom margin). Drawn BEFORE the head.
function bodyV6(pose, cx, cy, r, len = 110) {
  const b = cy + r - 10, L = (pts, w = 17) => { const d = pts.map(p => p.join(',')).join(' '); return `<polyline points="${d}" fill="none" stroke="#efe6cf" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/>` + limb(pts, w); };
  let o = L([[cx, b], [cx, b + len]], 20);
  if (pose === 'hang') o += L([[cx, b + 34], [cx - r * .8, b + 52], [cx - r * .74, b + len]]) + L([[cx, b + 34], [cx + r * .8, b + 52], [cx + r * .74, b + len]]);
  if (pose === 'hands-up') o += L([[cx, b + 34], [cx - r * 1.2, b + 20], [cx - r * 1.3, cy - r * .55]]) + hand(cx - r * 1.3, cy - r * .62, 0) + L([[cx, b + 34], [cx + r * 1.2, b + 20], [cx + r * 1.3, cy - r * .55]]) + hand(cx + r * 1.3, cy - r * .62, 0);
  if (pose === 'scratch') o += L([[cx, b + 34], [cx - r * .95, b + 10], [cx - r * .5, cy - r * .7]]) + L([[cx, b + 34], [cx + r * .8, b + 52], [cx + r * .74, b + len]]);
  if (pose === 'hands-cheeks') o += L([[cx, b + 34], [cx - r * 1.1, b + 20], [cx - r * .85, cy + r * .1]]) + L([[cx, b + 34], [cx + r * 1.1, b + 20], [cx + r * .85, cy + r * .1]]);
  return o;
}
// hands that sit IN FRONT of the head (drawn after it)
function frontV6(pose, cx, cy, r) {
  if (pose === 'scratch') return hand(cx - r * .5, cy - r * .7, -20);
  if (pose === 'hands-cheeks') return hand(cx - r * .85, cy + r * .1, 0) + hand(cx + r * .85, cy + r * .1, 0);
  return '';
}
// general v6 Stix. panic/shocked reuse the original face (with its 2 sweat drops); others use faceV6.
function stixV6(cx, cy, r, mood = 'deadpan', pose = 'hang', opts = {}) {
  const body = bodyV6(pose, cx, cy, r, opts.len || 110), front = frontV6(pose, cx, cy, r);
  if (mood === 'panic' || mood === 'shocked') return body + stixHead(cx, cy, r, mood) + front;
  const old = !!opts.old;
  return body + (opts.years ? greyHair(cx, cy, r) : '') + coinBase(cx, cy, r, old) + faceV6(cx, cy, r, mood, opts) + front;
}
// aged / drained Stix. years:true = grey wisps + wrinkles (AGE 46); years:false = just tired (drained).
function agedStix(cx, cy, r, { years = true, pose = 'hang', len = 110, gaze } = {}) {
  return stixV6(cx, cy, r, 'drained', pose, { old: true, years, len, gaze: gaze || [.1, .6] });
}

// ---- hard split: seam at seamX, warm left / cool right. Returns {defs, bg, seam, left(c), right(c)} ----
function splitPanels({ seamX = 640, W = 1280, H = 720, accent = '#ff8a1f', warm = {}, cool = {}, glowL = [330, 470], glowR = [950, 470] } = {}) {
  const wm = Object.assign({ top: '#5a2a12', bot: '#2a140b', glow: '#ff8a1f' }, warm), cl = Object.assign({ top: '#17304a', bot: '#0a1622', glow: '#3b9bd6' }, cool), gap = 12;
  const defs = `<defs><linearGradient id="pk6-warm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wm.top}"/><stop offset="1" stop-color="${wm.bot}"/></linearGradient>
    <linearGradient id="pk6-cool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cl.top}"/><stop offset="1" stop-color="${cl.bot}"/></linearGradient>
    <clipPath id="pk6-clipL"><rect x="0" y="0" width="${seamX - gap}" height="${H}"/></clipPath><clipPath id="pk6-clipR"><rect x="${seamX + gap}" y="0" width="${W - seamX - gap}" height="${H}"/></clipPath></defs>`;
  const bg = `<g clip-path="url(#pk6-clipL)"><rect width="${seamX}" height="${H}" fill="url(#pk6-warm)"/><ellipse cx="${glowL[0]}" cy="${glowL[1]}" rx="300" ry="240" fill="${wm.glow}" opacity=".4" filter="url(#pk-glowblur)"/><rect width="${seamX}" height="${H}" fill="url(#pk6-vig)"/></g>
    <g clip-path="url(#pk6-clipR)"><rect x="${seamX}" width="${W - seamX}" height="${H}" fill="url(#pk6-cool)"/><ellipse cx="${glowR[0]}" cy="${glowR[1]}" rx="300" ry="240" fill="${cl.glow}" opacity=".3" filter="url(#pk-glowblur)"/><rect x="${seamX}" width="${W - seamX}" height="${H}" fill="url(#pk6-vig)"/></g>`;
  const seam = `<g class="el" data-name="seam"><rect x="${seamX - gap}" y="0" width="${gap * 2}" height="${H}" fill="${INK}"/><rect x="${seamX - 4}" y="0" width="8" height="${H}" fill="${accent}"/></g>`;
  return { defs, bg, seam, seamX, left: c => `<g clip-path="url(#pk6-clipL)">${c}</g>`, right: c => `<g clip-path="url(#pk6-clipR)">${c}</g>`, leftArea: [56, seamX - gap - 16], rightArea: [seamX + gap + 16, W - 56] };
}
// two labelled numbers/words, one per half, headline band. left/right = {parts}
function numberPair({ sp, y = 190, size = 160, left, right, accent }) {
  const mk = (side, area) => {
    const cx = (area[0] + area[1]) / 2, w = area[1] - area[0];
    return `<g class="hl" filter="url(#pk-hard)"><text x="${cx}" y="${y}" class="t" font-size="${size}" text-anchor="middle" stroke="${INK}" stroke-width="${size * 0.13}" paint-order="stroke" stroke-linejoin="round" data-maxw="${w}">${partsToTspans(side.parts, accent)}</text></g>`;
  };
  return mk(left, sp.leftArea) + mk(right, sp.rightArea);
}

// ---- prop with a number printed on it. kind: 'bar' (HP bar, hp 0..1) | 'sign' (dark placard) ----
function propWithNumber({ kind = 'sign', x, y, w, h, parts, accent, hp = 1, rot = 0, size }) {
  const fs = size || h * 0.62, cx = x + w / 2, cy = y + h / 2;
  const label = `<text x="${cx}" y="${y + h / 2 + fs * 0.43}" class="t" font-size="${fs}" text-anchor="middle" stroke="${INK}" stroke-width="${fs * 0.13}" paint-order="stroke" stroke-linejoin="round" data-maxw="${w - 44}">${partsToTspans(parts, accent)}</text>`;
  if (kind === 'bar') {
    const f = Math.max(0, (w - 12) * hp);
    return `<g filter="url(#pk-hard)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c1c24" stroke="${INK}" stroke-width="9"/><rect x="${x + 6}" y="${y + 6}" width="${f}" height="${h - 12}" fill="${accent}"/><rect x="${x + 6}" y="${y + 6}" width="${f}" height="${(h - 12) * .3}" fill="#fff" opacity=".3"/></g>${label}`;
  }
  return `<g transform="rotate(${rot} ${cx} ${cy})"><g filter="url(#pk-hard)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1c1c24" stroke="${INK}" stroke-width="9"/><rect x="${x}" y="${y}" width="${w}" height="12" fill="${accent}"/></g>${label}</g>`;
}

// ---- boss card (port of the v5 boss, no HP bar; bar is propWithNumber) ----
function bossCard(x, y, s, rot = 0) {
  const tooth = (tx, ty, up) => `<path d="M${tx} ${ty} l10.5 ${up ? 24 : -20} l10.5 ${up ? -24 : 20}z" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  let eyes = '';
  for (const sg of [-1, 1]) {
    const cx = 260 + sg * 74;
    eyes += `<ellipse cx="${cx}" cy="178" rx="42" ry="34" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="${cx - sg * 8}" cy="184" r="15" fill="${INK}"/><circle cx="${cx - sg * 8 - 5}" cy="178" r="5.5" fill="#fff"/>
    <path d="M${cx + sg * 54} 118 L${cx - sg * 40} 152" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot} 260 165)"><g filter="url(#pk-shadow)"><path d="M40 30 H480 V300 H40z" fill="url(#pk6-boss)" stroke="${INK}" stroke-width="11"/></g>
  <path d="M48 38 H470 L330 38 L48 140z" fill="#fff" opacity=".13"/><rect x="40" y="70" width="440" height="40" fill="#16101f" stroke="${INK}" stroke-width="5"/>
  <rect x="64" y="128" width="64" height="48" fill="url(#pk-coin)" stroke="${INK}" stroke-width="5"/><path d="M64 152 H128 M96 128 V176" stroke="#a86a00" stroke-width="3"/>${eyes}
  <path d="M150 240 H370 V282 H150z" fill="#2a0808" stroke="${INK}" stroke-width="7"/>
  ${Array.from({ length: 10 }, (_, i) => tooth(152 + i * 21.8, 241, true)).join('')}${Array.from({ length: 9 }, (_, i) => tooth(162 + i * 21.8, 281, false)).join('')}</g>`;
}
// angry thrift jacket on a hanger (threat prop). origin = centre of body, k = scale
function jacketMonster(x, y, k = 1, rot = 0) {
  const tooth = (tx, ty, up) => `<path d="M${tx} ${ty} l9 ${up ? 20 : -20} l9 ${up ? -20 : 20}z" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  const st = `stroke="${INK}" stroke-width="9" stroke-linejoin="miter"`;
  const eye = sg => `<ellipse cx="${sg * 46}" cy="-70" rx="28" ry="31" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${sg * 46 - sg * 6}" cy="-64" r="11" fill="${INK}"/><circle cx="${sg * 46 - sg * 10}" cy="-69" r="4" fill="#fff"/><path d="M${sg * 84} -112 L${sg * 16} -86" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)">
  <path d="M0 -190 v-26 q0 -26 26 -26" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="M0 -190 v-26 q0 -26 26 -26" fill="none" stroke="#b9c4cd" stroke-width="5" stroke-linecap="round"/>
  <path d="M-96 -150 L-200 -40 L-232 150 L-168 164 L-130 20 L-100 -40z" fill="url(#pk6-denim)" ${st}/><path d="M96 -150 L200 -40 L232 150 L168 164 L130 20 L100 -40z" fill="url(#pk6-denim)" ${st}/>
  <path d="M-96 -150 L-30 -170 L0 -140 L30 -170 L96 -150 L120 190 L-120 190z" fill="url(#pk6-denim)" ${st}/>
  <path d="M-30 -170 L-66 -122 L-8 -100 L0 -140z" fill="url(#pk6-denim2)" ${st}/><path d="M30 -170 L66 -122 L8 -100 L0 -140z" fill="url(#pk6-denim2)" ${st}/>
  ${eye(-1)}${eye(1)}
  <rect x="-72" y="-12" width="144" height="54" fill="#2a0808" stroke="${INK}" stroke-width="7"/>${Array.from({ length: 7 }, (_, i) => tooth(-66 + i * 19, -9, true)).join('')}${Array.from({ length: 6 }, (_, i) => tooth(-56 + i * 19, 39, false)).join('')}
  <path d="M0 42 V190" stroke="${INK}" stroke-width="7"/><path d="M0 60 V180" stroke="#cfd6dc" stroke-width="3" stroke-dasharray="6 7"/>
  <rect x="-104" y="84" width="60" height="56" fill="#2c5aa8" ${st.replace('9', '6')}/><rect x="44" y="84" width="60" height="56" fill="#2c5aa8" ${st.replace('9', '6')}/>
  <path d="M-120 170 H120" stroke="#1b3a78" stroke-width="6" stroke-dasharray="12 8"/></g>`;
}
// one garment on a hanger (unsold stock). hook point at (x,y).
function garment(x, y, k, fill) {
  return `<g transform="translate(${x} ${y}) scale(${k} ${k * 1.2})"><path d="M0 4 V-14 q0 -14 14 -14" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M-66 44 L-22 32 L0 52 L22 32 L66 44 L108 170 L78 184 L62 120 L62 200 L-62 200 L-62 120 L-78 184 L-108 170z" fill="${fill}" stroke="${INK}" stroke-width="7" stroke-linejoin="miter" filter="url(#pk-shadow)"/>
  <path d="M0 52 V200" stroke="${INK}" stroke-width="5" opacity=".6"/><rect x="-52" y="130" width="34" height="30" fill="none" stroke="${INK}" stroke-width="4" opacity=".6"/><rect x="18" y="130" width="34" height="30" fill="none" stroke="${INK}" stroke-width="4" opacity=".6"/></g>`;
}
// clothing rack: steel rail at y, two legs to y+h, n garments across width w
function rack({ x, y, w, h, n = 6, colors }) {
  const cols = colors || ['#6f7f8f', '#8a6f5a', '#5f7a6a', '#7d6b88', '#8f8f6a', '#a0644f'], step = (w - 140) / (n - 1);
  let g = '';
  for (let i = 0; i < n; i++) g += garment(x + 70 + i * step, y + 6, .72, cols[i % cols.length]);
  const leg = lx => `<path d="M${lx} ${y} V${y + h}" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M${lx} ${y} V${y + h}" stroke="#9aa6b0" stroke-width="8" stroke-linecap="round"/><path d="M${lx - 46} ${y + h} H${lx + 46}" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M${lx - 46} ${y + h} H${lx + 46}" stroke="#9aa6b0" stroke-width="8" stroke-linecap="round"/>`;
  return leg(x + 8) + leg(x + w - 8) + g + `<path d="M${x} ${y} H${x + w}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M${x} ${y} H${x + w}" stroke="#e9eef2" stroke-width="9" stroke-linecap="round"/>`;
}

// angry smartphone (BNPL checkout threat). centre origin, k scale. No text on it.
function phoneMonster(x, y, k = 1, rot = 0) {
  const tooth = (tx, ty, up) => `<path d="M${tx} ${ty} l9 ${up ? 20 : -20} l9 ${up ? -20 : 20}z" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  const eye = sg => `<ellipse cx="${sg * 52}" cy="-96" rx="36" ry="40" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="${sg * 52 - sg * 8}" cy="-88" r="14" fill="${INK}"/><circle cx="${sg * 52 - sg * 13}" cy="-94" r="5" fill="#fff"/><path d="M${sg * 96} -146 L${sg * 18} -118" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})" filter="url(#pk-shadow)">
  <rect x="-125" y="-210" width="250" height="420" fill="#23262e" stroke="${INK}" stroke-width="11"/>
  <rect x="-106" y="-186" width="212" height="348" fill="url(#pk6-screen)" stroke="${INK}" stroke-width="6"/>
  ${eye(-1)}${eye(1)}
  <rect x="-84" y="-8" width="168" height="74" fill="#2a0808" stroke="${INK}" stroke-width="7"/>${Array.from({ length: 8 }, (_, i) => tooth(-78 + i * 19.5, -5, true)).join('')}${Array.from({ length: 7 }, (_, i) => tooth(-68 + i * 19.5, 63, false)).join('')}
  <rect x="-84" y="100" width="168" height="40" fill="#3ddc84" stroke="${INK}" stroke-width="6"/><rect x="-30" y="182" width="60" height="8" fill="#9aa6b0"/></g>`;
}
// stack of checkout receipts; the front one carries the number (parts) on an accent swatch. No other digits.
function receiptStack({ x, y, w, h, parts, accent, size = 135 }) {
  const zig = 14;
  const paper = (px, py, pw, ph, rot) => {
    const n = Math.max(4, Math.round(pw / 34)), step = pw / n;
    let d = `M${px} ${py} H${px + pw} V${py + ph}`;
    for (let i = 0; i < n; i++) d += ` l${-step / 2} ${zig} l${-step / 2} ${-zig}`;
    d += 'z';
    const lines = [0, 1, 2].map(i => `<path d="M${px + 28} ${py + 26 + i * 26} h${pw * (.5 - i * .08)}" stroke="#9c8f6a" stroke-width="6"/>`).join('');
    return `<g transform="rotate(${rot} ${px + pw / 2} ${py + ph / 2})"><g filter="url(#pk-shadow)"><path d="${d}" fill="url(#pk-paper)" stroke="${INK}" stroke-width="9" stroke-linejoin="miter"/></g>${lines}</g>`;
  };
  const fw = w - 60, fh = h - 40, cx = x + 30 + fw / 2, cy = y + 40 + fh / 2 + 6;
  return paper(x, y + 40, w - 70, fh, -3) + paper(x + 70, y + 20, w - 70, fh, 3) + paper(x + 30, y + 40, fw, fh, 0)
    + `<g filter="url(#pk-hard)"><rect x="${x + 60}" y="${cy - size * .62}" width="${fw - 60}" height="${size * 1.2}" fill="${accent}" stroke="${INK}" stroke-width="8"/></g>
    <text x="${cx}" y="${cy + size * .43}" class="t" font-size="${size}" text-anchor="middle" stroke="${INK}" stroke-width="${size * .13}" paint-order="stroke" stroke-linejoin="round" data-maxw="${fw - 90}">${partsToTspans(parts, accent)}</text>`;
}

// ---- checkSpec: v6 gate. spec = variant spec (+ episode info). svgText = full SVG string. ----
// Returns {ok, errors[], warnings[], info[]}. Fails (errors) on: >3 elements, >1 cue, caution triangle, >3 tokens,
// number without unit/label, number not in the sheet file(s), headline phrase banned by thumb_title_bans.
function checkSpec(spec, svgText, { root } = {}) {
  const fs = require('fs'), path = require('path');
  root = root || path.resolve(__dirname, '..');
  const errors = [], warnings = [], info = [];
  const els = spec.elements || [];
  if (els.length > 3) errors.push(`${els.length} elements (max 3)`);
  const cues = els.filter(e => ['ring', 'arrow', 'seam'].includes(e.type));
  if (cues.length > 1) errors.push(`${cues.length} cues (max 1)`);
  if (els.some(e => ['caution', 'triangle', 'cautionTriangle'].includes(e.type)) || /M0 -52 L56 44/.test(svgText)) errors.push('caution triangle present (dropped in v6)');
  const tokens = spec.tokens || [];
  if (tokens.length > 3) errors.push(`${tokens.length} tokens (max 3)`); else if (tokens.length > 2) warnings.push('3 tokens (cap; default is 0-2)');
  if (spec.headline && spec.headline.mode !== 'pair') for (const t of tokens) if (!/\d/.test(t) && !/[.?!]$/.test(t.trim())) errors.push(`word headline "${t}" must end with . ? or !`);
  info.push(`elements ${els.length} [${els.map(e => e.type).join(', ')}], tokens ${tokens.length} [${tokens.join(' | ')}]`);
  // texts in svg
  const texts = [...svgText.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map(m => m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').trim()).filter(Boolean);
  info.push('svg text: ' + texts.map(t => `"${t}"`).join(' '));
  // sheet numbers
  const sheetFiles = (spec.sheet || []).map(f => path.resolve(root, f));
  let sheet = '';
  for (const f of sheetFiles) { if (!fs.existsSync(f)) errors.push('sheet file missing: ' + f); else sheet += '\n' + fs.readFileSync(f, 'utf8'); }
  if (!sheetFiles.length) errors.push('no sheet file in spec (no sheet = no render)');
  const norm = n => n.replace(/,/g, '');
  // per-episode allowlist: the sheet's "Thumbnail numbers: A · B · C" line. Every numeric token on a thumbnail must match one entry's number (with $ if it has one).
  const allow = new Set(), allowLine = (sheet.match(/Thumbnail numbers:\s*([^\n]*)/) || [])[1];
  if (!allowLine) errors.push('sheet has no "Thumbnail numbers:" allowlist line');
  else for (const m of allowLine.matchAll(/(\$?)(\d[\d,]*(?:\.\d+)?)/g)) allow.add(m[1] + norm(m[2]));
  const UNIT = /(\$|AGE|DAY|YEAR|MONTH|WEEK|HR|LEFT|HP|PLAN|TOTAL|%|EACH|PER|UNSOLD|SOLD|KEPT)/i;
  for (const t of texts) {
    for (const m of t.matchAll(/\d[\d,]*(?:\.\d+)?/g)) {
      const n = norm(m[0]);
      const before = t[m.index - 1] === '$', hasUnit = before || UNIT.test(t.replace(m[0], ''));
      if (!hasUnit) errors.push(`number "${m[0]}" in "${t}" has no unit/label`);
      const key = (before ? '$' : '') + n;
      if (!allow.has(key)) errors.push(`number "${key}" in "${t}" is not in the sheet's Thumbnail numbers allowlist [${[...allow].join(' ')}]`);
      else info.push(`number ${key} ok (allowlist)`);
    }
  }
  // headline vs titles
  const words = s => s.toLowerCase().replace(/[^a-z0-9$ ]/g, ' ').replace(/\$/g, '').split(/\s+/).filter(Boolean);
  const hw = words(tokens.join(' '));
  let entry = null, bans = null;
  try {
    const meta = JSON.parse(fs.readFileSync(path.join(root, 'metadata', 'november-uploads.json'), 'utf8'));
    entry = (Array.isArray(meta) ? meta : meta.uploads || meta.videos || []).find(e => e.episode === spec.episode && e.type === 'long') || null;
    bans = (entry && entry.thumb_title_bans) || (meta && !Array.isArray(meta) && meta.thumb_title_bans && meta.thumb_title_bans[spec.episode]) || null;
  } catch (e) { warnings.push('could not read metadata/november-uploads.json: ' + e.message); }
  if (entry) {
    const titles = entry.titles || [], overlap = new Set(), notes = [];
    titles.forEach((title, ti) => {
      const tj = ' ' + words(title).join(' ') + ' ';
      for (let i = 0; i + 1 < hw.length; i++) { const bg = hw[i] + ' ' + hw[i + 1]; if (tj.includes(' ' + bg + ' ')) { overlap.add(ti + 1); notes[ti + 1] = '"' + bg + '" in title ' + (ti + 1); } }
    });
    const banned = new Set();
    for (const bn of (Array.isArray(bans) ? bans : [])) {
      if (bn.thumb !== spec.variant) continue;
      if (typeof bn.title === 'number') banned.add(bn.title);
      if (bn.title_contains) { titles.forEach((t, ti) => { if (t.includes(bn.title_contains)) { banned.add(ti + 1); } }); }
    }
    for (const ti of overlap) {
      if (banned.has(ti)) info.push('headline overlaps ' + notes[ti] + ' but thumb_title_bans bans pairing ' + spec.variant + ' with title ' + ti + ' (upload must honour it)');
      else if (bans) errors.push('headline repeats a phrase from title ' + ti + ' (' + notes[ti] + ') and no thumb_title_bans entry bans the pairing');
      else warnings.push('NO thumb_title_bans in metadata; headline overlaps ' + notes[ti]);
    }
    if (!overlap.size) info.push('headline shares no 2-word phrase with any title');
    for (const t of texts) for (const m of t.matchAll(/\d[\d,]*(?:\.\d+)?/g)) { const n = norm(m[0]); titles.forEach((x, ti) => { if (!banned.has(ti + 1) && new RegExp('(^|[^\d.])' + n.replace('.', '\.') + '([^\d]|$)').test(x.replace(/,/g, ''))) warnings.push('number ' + m[0] + ' also appears in title ' + (ti + 1) + ' (reuse only as one side of a pair)'); }); }
  }
  return { ok: errors.length === 0, errors, warnings, info };
}

module.exports = { rimGlowCircle, rimGlowRect, arrow, cautionTriangle, calendarPage, clockIcon, INK, OUTLINE, RED, YEL, paintedDefs, sq, limb, txt, sweat, bang, stressLines, stixHead, stixPose, hand,
  gasNozzle, oilDrop, wrench, taxesPaper, bill, carMonster, receiptCard, headline, headlineFitScript , CREAM, v6Defs, headlineV6, coinBase, faceV6, greyHair, bodyV6, stixV6, agedStix, splitPanels, numberPair, propWithNumber, bossCard, jacketMonster, garment, rack, checkSpec, partsText, phoneMonster, receiptStack };
