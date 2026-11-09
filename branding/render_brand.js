// Stix Side Quest — profile picture + banner. Run: node render_brand.js
const { coin, limb, txt, INK, OUTLINE, renderAll } = require('../thumbnails/lib.js');

// RPG-style quest marker floating over Stix's head
const questMark = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow)">
  <path d="M-16 -70 h32 l-6 70 h-20z" fill="#f5c518" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <circle cx="0" cy="24" r="15" fill="#f5c518" stroke="${INK}" stroke-width="7"/></g>`;
// XP bar
const xpBar = (x, y, w, h, fill, label) => `<g filter="url(#shadow)">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#062f2d" stroke="${INK}" stroke-width="7"/>
  <rect x="${x + 7}" y="${y + 7}" width="${(w - 14) * fill}" height="${h - 14}" rx="${(h - 14) / 2}" fill="#7ed957"/>
  <rect x="${x + 7}" y="${y + 9}" width="${(w - 14) * fill}" height="${(h - 14) / 3}" rx="4" fill="#c8f7b0" opacity=".6"/>
  </g>${txt(x + w + 22, y + h - 6, h * 0.95, '#fff', label)}`;

const happyFace = (cx, cy, r) => {
  const s = r / 100;
  return `<circle cx="${cx - 33 * s}" cy="${cy - 14 * s}" r="${9 * s}" fill="${INK}"/><circle cx="${cx + 33 * s}" cy="${cy - 14 * s}" r="${9 * s}" fill="${INK}"/>
  <path d="M${cx - 38 * s} ${cy + 20 * s} Q${cx} ${cy + 66 * s} ${cx + 38 * s} ${cy + 20 * s}" fill="none" stroke="${INK}" stroke-width="${9 * s}" stroke-linecap="round"/>`;
};

renderAll({
  'profile-picture.png': [800, 800, `
    ${limb([[400, 530], [400, 780]], 22)}
    ${limb([[400, 590], [250, 620], [190, 520]], 22)}${limb([[400, 590], [550, 620], [610, 520]], 22)}
    ${coin(400, 390, 165, 'none')}${happyFace(400, 390, 165)}
    ${questMark(400, 150, 1.2)}
  `],
  'banner.png': [2560, 1440, `
    <g transform="translate(640 720) scale(.78) translate(-640 -720)">
    ${limb([[640, 790], [640, 960]], 18)}${limb([[640, 960], [600, 1060]], 18)}${limb([[640, 960], [690, 1060]], 18)}
    ${limb([[640, 830], [540, 780], [500, 700]], 18)}${limb([[640, 830], [740, 800], [790, 830]], 18)}
    ${coin(640, 640, 150, 'none')}${happyFace(640, 640, 150)}
    ${questMark(640, 420, 1)}</g>
    ${txt(820, 690, 168, '#fff', 'STIX <tspan fill="#f5c518">SIDE QUEST</tspan>', 'letter-spacing="-2"')}
    ${txt(826, 775, 52, '#d8fff9', 'Side hustles &amp; money moves, with the real math', 'stroke-width="0"')}
    ${xpBar(826, 812, 620, 46, 0.62, 'LVL UP EVERY 2 DAYS')}
  `],
}, __dirname);
