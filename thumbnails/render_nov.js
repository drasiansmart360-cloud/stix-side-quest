// November thumbnails: 3 per episode (A = paradox/number, B = mechanism, C = emotion).
// Run: node render_nov.js  → thumbnails/epXX/thumb-{A,B,C}.png
const fs = require('fs');
const { coin, limb, txt, bill, INK, OUTLINE, renderAll } = require('./lib.js');
const W = 1280, H = 720;
const sh = 'filter="url(#shadow)"';
const S = (w = 8) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;

// ---------------- props ----------------
const P = {
  phone: (x, y, rot, text, color = '#e8262c', size = 150, crack = false) => `
    <g transform="translate(${x} ${y}) rotate(${rot})" ${sh}>
      <rect x="-180" y="-260" width="360" height="520" rx="42" fill="${INK}"/>
      <rect x="-158" y="-236" width="316" height="472" rx="24" fill="#f4f7f6"/>
      ${crack ? `<path d="M-158 -110 L-50 -30 L-100 70 L30 120 L-20 236 M-50 -30 L90 -80 L158 -50" fill="none" stroke="#9aa4a2" stroke-width="4"/>` : ''}
    </g>
    <g transform="translate(${x} ${y}) rotate(${rot})">
      <g stroke="${color}" stroke-width="10" stroke-linecap="round" opacity=".9"><path d="M-198 -40 l-38 -10 M-202 20 l-44 0 M-198 80 l-38 10 M198 -40 l38 -10 M202 20 l44 0 M198 80 l38 10"/></g>
      <g filter="url(#glow)">${txt(0, size * 0.36, size, color, text, 'text-anchor="middle" letter-spacing="-3" data-maxw="290"')}</g>
    </g>`,
  bag: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${sh}>
      <rect x="-80" y="-70" width="160" height="140" rx="14" fill="#e8262c" ${S()}/>
      <rect x="-80" y="-70" width="160" height="36" rx="12" fill="#b81c21" ${S()}/>
      <path d="M-40 -70 q40 -50 80 0" fill="none" ${S(10)}/>
      <rect x="-34" y="-6" width="68" height="34" rx="8" fill="#fff" ${S(5)}/></g>`,
  card: (x, y, rot, s = 1, angry = false) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" ${sh}>
      <rect x="-150" y="-95" width="300" height="190" rx="22" fill="#2f6fd6" ${S(9)}/>
      <rect x="-150" y="-55" width="300" height="34" fill="${INK}"/>
      <rect x="-118" y="10" width="60" height="44" rx="8" fill="#f5b81f" ${S(5)}/>
      ${angry ? `<path d="M10 0 l40 18 M120 0 l-40 18" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><circle cx="45" cy="38" r="12" fill="#fff" ${S(5)}/><circle cx="88" cy="38" r="12" fill="#fff" ${S(5)}/><path d="M30 78 q36 -24 72 0" fill="none" ${S(8)}/>` : ''}</g>`,
  healthBar: (x, y, w, label) => `<g ${sh}><rect x="${x}" y="${y}" width="${w}" height="56" rx="10" fill="#2a0c0c" ${S(7)}/>
      <rect x="${x + 7}" y="${y + 7}" width="${(w - 14) * .92}" height="42" rx="6" fill="#e8262c"/>
      <rect x="${x + 7}" y="${y + 9}" width="${(w - 14) * .92}" height="12" rx="4" fill="#ff8f8f" opacity=".6"/></g>
      ${txt(x + w / 2, y + 44, 40, '#fff', label, 'text-anchor="middle"')}`,
  calendar: (x, y, s, big, small) => `<g transform="translate(${x} ${y}) scale(${s})" ${sh}>
      <rect x="-90" y="-75" width="180" height="160" rx="14" fill="#fff" ${S(7)}/>
      <rect x="-90" y="-75" width="180" height="44" rx="14" fill="#e8262c" ${S(7)}/>
      <rect x="-52" y="-92" width="12" height="34" rx="6" fill="${INK}"/><rect x="40" y="-92" width="12" height="34" rx="6" fill="${INK}"/>
      <text x="0" y="45" text-anchor="middle" class="t" font-size="${big.length > 3 ? 60 : 76}" fill="${INK}">${big}</text>
      <text x="0" y="74" text-anchor="middle" class="t" font-size="24" fill="${INK}" letter-spacing="2">${small}</text></g>`,
  jacket: (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${sh}>
      <path d="M0 -110 q0 -22 18 -22" fill="none" ${S(7)}/><path d="M-70 -80 L0 -105 L70 -80" fill="none" ${S(7)}/>
      <path d="M-70 -80 L-120 -40 L-100 70 L-70 60 L-70 110 L70 110 L70 60 L100 70 L120 -40 L70 -80 L30 -70 L0 -40 L-30 -70z" fill="#6b4fd6" ${S(8)}/>
      <path d="M0 -40 V110" ${S(6)}/>
      <g transform="translate(60 20) rotate(14)"><rect x="-34" y="-20" width="68" height="40" rx="6" fill="#fff" ${S(5)}/><text x="0" y="12" text-anchor="middle" class="t" font-size="30" fill="${INK}">$8</text></g></g>`,
  paycheck: (x, y, rot, amount, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" ${sh}>
      <rect x="-210" y="-100" width="420" height="200" rx="14" fill="#7ed957" ${S(9)}/>
      <text x="0" y="-38" text-anchor="middle" class="t" font-size="36" fill="#1b4d12" letter-spacing="3">PAYCHECK</text>
      <text x="0" y="62" text-anchor="middle" class="t" font-size="104" fill="#123a0b">${amount}</text></g>`,
  monster: (x, y, r, color, label) => {
    const teeth = Array.from({ length: 5 }, (_, i) => `M${-r * .6 + i * r * .24} ${r * .25} l${r * .12} ${r * .28} l${r * .12} ${-r * .28}`).join(' ');
    return `<g transform="translate(${x} ${y})" ${sh}><circle r="${r}" fill="${color}" ${S(OUTLINE)}/>
      <path d="M${-r * .5} ${-r * .45} l${r * .3} ${r * .15} M${r * .5} ${-r * .45} l${-r * .3} ${r * .15}" stroke="${INK}" stroke-width="${r * .1}" stroke-linecap="round"/>
      <circle cx="${-r * .3}" cy="${-r * .12}" r="${r * .1}" fill="${INK}"/><circle cx="${r * .3}" cy="${-r * .12}" r="${r * .1}" fill="${INK}"/>
      <path d="M${-r * .62} ${r * .25} H${r * .62}" ${S(6)}/><path d="${teeth}" fill="#fff" ${S(4)}/>
      ${label ? txt(0, r + 58, 50, '#fff', label, 'text-anchor="middle"') : ''}</g>`;
  },
  gift: (x, y, s, color = '#e8262c') => `<g transform="translate(${x} ${y}) scale(${s})" ${sh}>
      <rect x="-80" y="-40" width="160" height="120" rx="8" fill="${color}" ${S(8)}/><rect x="-92" y="-72" width="184" height="40" rx="8" fill="${color}" ${S(8)}/>
      <rect x="-14" y="-72" width="28" height="152" fill="#f5c518" ${S(6)}/>
      <path d="M0 -72 q-60 -60 -60 -10 q30 10 60 10 q30 0 60 -10 q0 -50 -60 10z" fill="#f5c518" ${S(6)}/></g>`,
  bags: (x, y, s) => [[-90, 10, '#ff8a1f', -8], [0, -10, '#a66bff', 0], [90, 14, '#2fa8ff', 8]].map(([dx, dy, c, r]) =>
      `<g transform="translate(${x + dx * s} ${y + dy * s}) rotate(${r}) scale(${s})" ${sh}><path d="M-34 -40 q34 -46 68 0" fill="none" ${S(8)}/>
       <path d="M-60 -40 h120 l10 120 h-140z" fill="${c}" ${S(8)}/></g>`).join(''),
  payIn4: (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})" ${sh}><rect x="-140" y="-34" width="280" height="68" rx="12" fill="#fff" ${S(7)}/>
      <text x="0" y="16" text-anchor="middle" class="t" font-size="40" fill="${INK}">PAY IN 4 · $100</text></g>`,
  chart: (x, y, w, h) => {
    const pts = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return [x + t * w, y + h - h * (Math.pow(1.07, t * 49) - 1) / (Math.pow(1.07, 49) - 1)]; });
    return `<g ${sh}><path d="M${x} ${y + h} ${pts.map(p => 'L' + p.join(' ')).join(' ')} L${x + w} ${y + h}z" fill="#7ed957" opacity=".35"/>
      <polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#7ed957" stroke-width="16" stroke-linecap="round"/>
      <polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".5"/></g>`;
  },
  car: (x, y, s, color = '#e8262c') => `<g transform="translate(${x} ${y}) scale(${s})" ${sh}>
      <path d="M-150 20 l20 -55 q10 -25 40 -25 h150 q30 0 50 25 l40 55 h30 v50 h-360 v-50z" fill="${color}" ${S(9)}/>
      <path d="M-110 -30 q8 -20 30 -20 h60 v50 h-100z M0 -50 h50 q20 0 35 20 l20 30 h-105z" fill="#bfe7ff" ${S(6)}/>
      <circle cx="-95" cy="72" r="38" fill="${INK}"/><circle cx="-95" cy="72" r="15" fill="#aaa"/><circle cx="105" cy="72" r="38" fill="${INK}"/><circle cx="105" cy="72" r="15" fill="#aaa"/></g>`,
  camera: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" ${sh}><rect x="-80" y="-140" width="160" height="280" rx="24" fill="${INK}"/>
      <rect x="-66" y="-120" width="132" height="240" rx="12" fill="#2a2a2a"/><circle cx="0" cy="0" r="34" fill="#e8262c" ${S(6)}/><circle cx="0" cy="0" r="14" fill="#fff"/></g>`,
  box: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" ${sh}><path d="M-80 -40 l80 -40 l80 40 v100 l-80 40 l-80 -40z" fill="#d9a35b" ${S(8)}/>
      <path d="M-80 -40 l80 40 l80 -40 M0 0 v140" fill="none" ${S(6)}/><rect x="-60" y="10" width="44" height="30" fill="#fff" ${S(4)} transform="skewY(26)"/></g>`,
  ladder: (x, y) => `<g ${sh}><path d="M${x - 70} ${y + 330} L${x - 30} ${y - 40} M${x + 70} ${y + 330} L${x + 30} ${y - 40}" ${S(14)}/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${x - 62 + i * 8} ${y + 280 - i * 75} H${x + 62 - i * 8}" ${S(12)}/>`).join('')}</g>`,
  lights: (x1, y1, x2, y2) => { const n = 9; let s = `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 120} ${x2} ${y2}" fill="none" stroke="#1d5e2a" stroke-width="8"/>`;
    const col = ['#e8262c', '#f5c518', '#2fa8ff', '#7ed957'];
    for (let i = 1; i < n; i++) { const t = i / n, xx = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2, yy = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 120) + t * t * y2;
      s += `<ellipse cx="${xx}" cy="${yy + 18}" rx="13" ry="19" fill="${col[i % 4]}" ${S(4)} filter="url(#glow)"/>`; } return s; },
};

// mascot poses
const stixStand = (cx, cy, r, mood, arms = 'down', tilt = 0) => {
  const by = cy + r * .95, len = r * 1.25;
  const armSets = {
    down: [[[cx, by + 30], [cx - r * .7, by + 90], [cx - r * .8, by + 170]], [[cx, by + 30], [cx + r * .7, by + 90], [cx + r * .8, by + 170]]],
    out: [[[cx, by + 30], [cx - r * .8, by + 10], [cx - r * 1.1, by - 60]], [[cx, by + 30], [cx + r * .8, by + 10], [cx + r * 1.1, by - 60]]],
    hold: [[[cx, by + 30], [cx - r * .55, by + 90], [cx - r * .2, by + 150]], [[cx, by + 30], [cx + r * .55, by + 90], [cx + r * .2, by + 150]]],
    right: [[[cx, by + 30], [cx - r * .6, by + 100], [cx - r * .7, by + 180]], [[cx, by + 30], [cx + r * .7, by + 40], [cx + r * 1.2, by - 10]]],
  }[arms];
  return `<g transform="rotate(${tilt} ${cx} ${cy})">${limb([[cx, by - 10], [cx, by + len]], 18)}${armSets.map(a => limb(a, 16)).join('')}${coin(cx, cy, r, mood)}</g>`;
};
const strike = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} C ${x1 + (x2 - x1) * .3} ${y1 - 30}, ${x1 + (x2 - x1) * .6} ${y2 + 40}, ${x2} ${y2} l12 34 C ${x1 + (x2 - x1) * .6} ${y2 + 80}, ${x1 + (x2 - x1) * .3} ${y1 + 10}, ${x1 + 10} ${y1 + 40}z" fill="#e8262c" ${S(7)}/>`;
const stars = (cx, cy, r) => [[-33, -14], [33, -14]].map(([dx, dy]) => `<path d="M${cx + dx * r / 100} ${cy + dy * r / 100 - 22} l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#f5c518" ${S(3)} transform="scale(1)"/>`).join('');

// ---------------- the 27 thumbnails ----------------
const T = {
  ep02: {
    A: `${stixStand(320, 270, 170, 'despair', 'hold', -6)}${P.bag(330, 610, 1.1)}
        ${txt(600, 320, 270, '#fff', '$22/HR', 'data-maxw="640"')}${strike(600, 270, 1230, 120)}${txt(610, 520, 150, '#f5c518', 'REALLY?', 'letter-spacing="-2"')}`,
    B: `${P.bag(300, 400, 1.6)}${bill(470, 330, -20, 1)}${bill(560, 380, 10, 1)}${bill(640, 330, -8, 1)}
        ${P.monster(880, 400, 150, '#e8262c', '')}${P.car(900, 640, .55, '#b81c21')}
        ${txt(70, 160, 140, '#f5c518', 'THE CATCH', 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${P.phone(860, 330, 7, '$9/HR?', '#e8262c', 140, true)}`,
  },
  ep03: {
    A: `${stixStand(320, 280, 175, 'despair', 'hold', -6)}${P.card(330, 620, -8, .8)}
        ${txt(610, 330, 250, '#fff', '21 YEARS', 'letter-spacing="-3" data-maxw="630"')}${txt(620, 520, 170, '#f5c518', '?!', '')}`,
    B: `${P.card(720, 380, -6, 1.7, true)}${P.healthBar(420, 70, 600, '$6,200')}
        ${stixStand(190, 480, 80, 'shocked', 'right')}<path d="M300 520 l120 -110" stroke="#ddd" stroke-width="14" stroke-linecap="round"/><path d="M300 520 l120 -110" ${S(4)} fill="none"/>
        ${txt(60, 670, 110, '#f5c518', 'BOSS FIGHT', 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${P.calendar(900, 330, 2.2, '2047', 'STILL PAYING')}`,
  },
  ep04: {
    A: `${stixStand(320, 260, 165, 'shocked', 'right', -6)}${P.jacket(500, 560, 1.1)}
        ${txt(640, 320, 250, '#fff', '$8 <tspan fill="#f5c518">→</tspan> $40', 'data-maxw="600"')}
        ${txt(700, 520, 180, '#f5c518', '?!', '')}`,
    B: `${[0, 1, 2, 3, 4, 5].map(i => P.jacket(170 + (i % 3) * 190, 290 + Math.floor(i / 3) * 260, .8)).join('')}
        <g opacity=".85">${[0, 1].map(i => `<circle cx="${170 + i * 380}" cy="${550}" r="42" fill="#cfc6b3" opacity=".7"/>`).join('')}</g>
        ${stixStand(1010, 330, 120, 'confused', 'out')}
        ${txt(60, 140, 120, '#f5c518', 'THE REAL MATH', 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${P.phone(860, 330, 7, '$8/HR?', '#e8262c', 140)}`,
  },
  ep05: {
    A: `${stixStand(320, 260, 165, 'despair', 'hold', -6)}${P.paycheck(330, 600, -6, '$554', .7)}
        ${txt(640, 320, 270, '#fff', '$600')}${strike(640, 270, 1180, 120)}${txt(640, 520, 150, '#f5c518', 'MY CHECK?', 'letter-spacing="-2" data-maxw="590"')}`,
    B: `${P.paycheck(380, 430, -5, '$600', 1.2)}${P.monster(760, 360, 120, '#a66bff', 'FICA')}
        ${stixStand(1080, 330, 110, 'confused', 'out')}${txt(60, 150, 130, '#f5c518', "WHO'S FICA?", 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${P.paycheck(860, 330, 7, '$554', 1)}
        ${txt(860, 560, 90, '#fff', 'FIRST CHECK', 'text-anchor="middle"')}`,
  },
  ep06: {
    A: `${stixStand(320, 270, 170, 'shocked', 'out', -6)}${P.gift(320, 620, 1)}
        ${txt(610, 330, 260, '#fff', '7 QUESTS', 'data-maxw="630"')}${txt(630, 520, 140, '#f5c518', 'BY XMAS', 'letter-spacing="-2"')}`,
    B: `<path d="M120 600 C 300 380, 520 660, 700 420 S 1000 300, 1160 200" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="4 26" stroke-linecap="round"/>
        ${[[120, 600], [300, 500], [480, 560], [660, 460], [840, 380], [1000, 290], [1160, 200]].map(([x, y], i) => P.gift(x, y, .45, ['#e8262c', '#2fa8ff', '#7ed957', '#a66bff', '#ff8a1f', '#e8262c', '#f5c518'][i])).join('')}
        ${txt(60, 160, 130, '#f5c518', 'BEFORE DEC 25', 'letter-spacing="-2"')}`,
    C: `${P.ladder(780, 260)}${P.lights(120, 110, 1180, 140)}${stixStand(780, 250, 170, 'shocked', 'out')}${txt(60, 660, 120, '#f5c518', 'PAYS HOW MUCH?', 'letter-spacing="-2" data-maxw="560"')}`,
  },
  ep07: {
    A: `${stixStand(320, 260, 165, 'despair', 'down', -6)}${P.bags(320, 600, .9)}
        ${txt(630, 330, 280, '#fff', '$100 <tspan fill="#f5c518">×5</tspan>', 'data-maxw="620"')}${txt(650, 520, 150, '#f5c518', 'ONLY?', 'letter-spacing="-2"')}`,
    B: `${[0, 1, 2, 3, 4].map(i => P.payIn4(430 + (i % 2 ? 18 : -18), 600 - i * 80, i % 2 ? 5 : -6)).join('')}
        ${stixStand(980, 360, 120, 'shocked', 'out')}${txt(60, 150, 140, '#f5c518', 'THE TRAP', 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${P.phone(860, 330, 7, '5 DUE', '#e8262c', 150, true)}`,
  },
  ep08: {
    A: `${stixStand(300, 270, 165, 'shocked', 'out', -6)}
        ${txt(600, 300, 220, '#fff', '$5 A DAY', 'letter-spacing="-3" data-maxw="630"')}${txt(610, 520, 200, '#7ed957', '$771K?', 'letter-spacing="-3" data-maxw="600"')}`,
    B: `${P.chart(140, 180, 1000, 420)}${stixStand(170, 520, 70, 'shocked', 'out')}
        ${txt(60, 150, 130, '#f5c518', 'START AT 16', 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${stars(340, 330, 220)}${P.phone(860, 330, 7, '$771K', '#2f8a4a', 140)}`,
  },
  ep09: {
    A: `${stixStand(320, 270, 165, 'shocked', 'right', -6)}${P.camera(560, 520, .9)}
        ${txt(660, 300, 200, '#fff', 'NO', 'letter-spacing="-2"')}${txt(660, 500, 170, '#f5c518', 'FOLLOWERS?', 'letter-spacing="-3" data-maxw="580"')}`,
    B: `${P.camera(380, 400, 1.3)}${P.box(700, 400, 1.3)}${bill(990, 300, -15, 1)}${bill(1060, 420, 12, 1)}${bill(980, 520, -5, 1)}
        <path d="M800 400 h120" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M900 380 l24 20 l-24 20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        ${txt(60, 150, 140, '#f5c518', 'BRANDS PAY?', 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${P.phone(860, 330, 7, 'PAID?!', '#2f8a4a', 140)}`,
  },
  ep10: {
    A: `${stixStand(320, 260, 165, 'despair', 'hold', -6)}${P.car(320, 620, .55)}
        ${txt(610, 320, 260, '#fff', '72 MONTHS', 'letter-spacing="-3" data-maxw="630"')}${txt(620, 520, 150, '#f5c518', 'SERIOUSLY?', 'letter-spacing="-3" data-maxw="600"')}`,
    B: `${P.car(560, 420, 1.3, '#e8262c')}${P.monster(560, 330, 90, '#b81c21', '')}${P.paycheck(1000, 470, 8, '$3,880', .55)}
        ${txt(60, 150, 140, '#f5c518', 'THE CAR TRAP', 'letter-spacing="-2"')}`,
    C: `${stixStand(340, 330, 220, 'shocked', 'right')}${P.phone(860, 330, 7, '$504/MO', '#e8262c', 112, true)}`,
  },
};

const items = {};
for (const [ep, set] of Object.entries(T)) {
  fs.mkdirSync(`${__dirname}/${ep}`, { recursive: true });
  for (const [k, body] of Object.entries(set)) items[`${ep}/thumb-${k}.png`] = [W, H, body];
}
renderAll(items, __dirname);
