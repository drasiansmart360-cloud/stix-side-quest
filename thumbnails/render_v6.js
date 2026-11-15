// Thumbnail template v6 renderer (2026-11-14). Reusable: one JSON spec per episode (thumbnails/specs/epNN.json).
// Usage: node render_v6.js specs/ep03.json [--only A,B] [--check-only]
// Gate: K.checkSpec runs on every variant first; any error = that episode does not render (no sheet = no render).
// After render: DOM layout QA (keep-out zone, overlaps, cap height) + skeleton-distinctness check.
// Fallback for older episodes: render_ep03_v5.js (kept as is). Needs playwright + internet for Anton (Google Fonts).
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const K = require('./painted_kit.js');
const W = 1280, H = 720, INK = K.INK;
const HEAD = `<link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet"><style>*{margin:0;padding:0}.t{font-family:Anton,'DejaVu Sans Condensed',sans-serif}</style>`;

const args = process.argv.slice(2);
const specPath = path.resolve(args.find(a => !a.startsWith('--')) || path.join(__dirname, 'specs/ep03.json'));
const only = (args.find(a => a.startsWith('--only=')) || '').replace('--only=', '').split(',').filter(Boolean);
const checkOnly = args.includes('--check-only');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const OUT = path.resolve(__dirname, spec.out);
const ROOT = path.resolve(__dirname, '..');

function drawElement(e, v, sp) {
  const A = v.accent;
  let inner = '';
  switch (e.type) {
    case 'stix': {
      const mood = e.mood;
      inner = e.years !== undefined || mood === 'drained' && e.old
        ? K.agedStix(e.cx, e.cy, e.r, { years: !!e.years, pose: e.pose, len: e.len, gaze: e.gaze })
        : K.stixV6(e.cx, e.cy, e.r, mood, e.pose, { len: e.len, gaze: e.gaze || [0, 0] });
      break;
    }
    case 'boss': inner = K.bossCard(e.x, e.y, e.s, e.rot || 0); break;
    case 'bar': inner = K.propWithNumber({ kind: 'bar', x: e.x, y: e.y, w: e.w, h: e.h, parts: e.parts, accent: A, hp: e.hp, size: e.size }); break;
    case 'jacket': inner = K.jacketMonster(e.x, e.y, e.k, e.rot || 0); break;
    case 'phone': inner = K.phoneMonster(e.x, e.y, e.k, e.rot || 0); break;
    case 'rack': inner = K.rack(e) + (e.sign ? K.propWithNumber({ kind: 'sign', ...e.sign, accent: A }) : ''); break;
    case 'receipts': inner = K.receiptStack({ ...e, accent: A }); break;
    case 'seam': return sp.seam;
    default: throw new Error('unknown element type ' + e.type);
  }
  if (e.panel && sp) inner = sp[e.panel](inner);
  return `<g class="el" data-name="${e.type}${e.panel ? '-' + e.panel : ''}"><g filter="url(#pk6-sat)">${inner}</g></g>`;
}

function buildSvg(v) {
  let defs = K.paintedDefs() + K.v6Defs(), bg = '', sp = null;
  if (v.split) {
    sp = K.splitPanels({ accent: v.accent, ...v.split });
    defs += sp.defs; bg = sp.bg;
  } else {
    const g = v.bg.glow;
    bg = `<rect width="${W}" height="${H}" fill="${v.bg.base}"/>` + (g ? `<ellipse cx="${g.x}" cy="${g.y}" rx="${g.rx}" ry="${g.ry}" fill="${g.color}" opacity="${g.op}" filter="url(#pk-glowblur)"/>` : '') + `<rect width="${W}" height="${H}" fill="url(#pk6-vig)"/>`;
  }
  const els = v.elements.map(e => drawElement(e, v, sp)).join('');
  let hl = '';
  const h = v.headline || { mode: 'none' };
  if (h.mode === 'pair') hl = K.numberPair({ sp, y: h.y, size: h.size, left: h.left, right: h.right, accent: v.accent });
  else if (h.mode !== 'none') hl = K.headlineV6({ parts: h.parts, x: h.mode === 'left' ? 56 : 640, y: h.y || 190, size: h.size || 165, anchor: h.mode === 'left' ? 'start' : 'middle', accent: v.accent });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${bg}${els}${hl}</svg>`;
}

const fmt = r => `${r.ok ? 'PASS' : 'FAIL'}\n` + [...r.errors.map(x => '  ERROR ' + x), ...r.warnings.map(x => '  WARN  ' + x), ...r.info.map(x => '  info  ' + x)].join('\n');

(async () => {
  const keys = Object.keys(spec.variants).filter(k => !only.length || only.includes(k));
  const svgs = {}, results = {};
  let allOk = true;
  for (const k of keys) {
    const v = { episode: spec.episode, variant: k, sheet: spec.sheet, ...spec.variants[k] };
    svgs[k] = buildSvg(v);
    results[k] = K.checkSpec(v, svgs[k], { root: ROOT });
    console.log(`\n[${spec.episode} ${k}] checkSpec ${fmt(results[k])}`);
    if (!results[k].ok) allOk = false;
  }
  if (!allOk) { console.log('\ncheckSpec FAILED: not rendering ' + spec.episode); process.exit(1); }
  if (checkOnly) return;

  fs.mkdirSync(OUT + '/small', { recursive: true });
  const browser = await chromium.launch();
  const qa = {};
  for (const k of keys) {
    const file = `${OUT}/thumb-${k}.png`;
    if (fs.existsSync(file) && spec.backupSuffix) { const b = `${OUT}/thumb-${k}${spec.backupSuffix}.png`; if (!fs.existsSync(b)) fs.copyFileSync(file, b); }
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    await page.setContent(`<html><head>${HEAD}</head><body>${svgs[k]}</body></html>`, { waitUntil: 'networkidle' }).catch(() => {});
    await page.evaluate(() => document.fonts.load('100px Anton'));
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(code => eval(code), K.headlineFitScript);
    qa[k] = await page.evaluate(() => {
      const r = e => { const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
      const els = [...document.querySelectorAll('.el')].map(e => ({ n: e.dataset.name, ...r(e) }));
      const hl = [...document.querySelectorAll('.hl')].map((e, i) => ({ n: 'headline' + i, ...r(e) }));
      const fonts = [...document.querySelectorAll('text.t')].map(t => ({ s: t.textContent, fs: +t.getAttribute('font-size') }));
      return { els, hl, fonts, loaded: document.fonts.check('100px Anton') };
    });
    await page.screenshot({ path: file });
    await page.close();
    console.log('wrote ' + file);
  }
  // ---- layout QA ----
  const ix = (a, b, tol = 4) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > tol && Math.min(a.b, b.b) - Math.max(a.t, b.t) > tol;
  const KEEP = { l: W * .85, t: H * .85, r: W, b: H }, sigs = {};
  for (const k of keys) {
    const q = qa[k], all = [...q.els, ...q.hl], notes = [];
    if (!q.loaded) notes.push('FAIL Anton not loaded');
    for (const a of all) {
      if (ix(a, KEEP, 2)) notes.push(`FAIL ${a.n} enters bottom-right 15% (${Math.round(a.l)},${Math.round(a.t)} to ${Math.round(a.r)},${Math.round(a.b)})`);
      if (a.n !== 'seam' && (a.l < 40 || a.r > W - 40 || a.t < 36 && a.n[0] !== 'h' || a.b > H - 36)) notes.push(`WARN ${a.n} near frame edge (${Math.round(a.l)},${Math.round(a.t)} to ${Math.round(a.r)},${Math.round(a.b)})`);
    }
    for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (ix(all[i], all[j])) notes.push(`FAIL ${all[i].n} overlaps ${all[j].n}`);
    const big = Math.max(...q.fonts.map(f => f.fs)), cap = big * 0.86;
    notes.push(`${cap >= 115.2 ? 'ok  ' : 'FAIL'} largest text ${Math.round(big)}px, cap height ${Math.round(cap)}px (${(cap / H * 100).toFixed(1)}% of frame, need 16%)`);
    notes.push('fonts: ' + q.fonts.map(f => `"${f.s.trim()}" ${Math.round(f.fs)}px`).join(', '));
    const third = x => x < W / 3 ? 'L' : x < 2 * W / 3 ? 'C' : 'R';
    sigs[k] = q.els.map(e => `${e.n}@${third((e.l + e.r) / 2)}`).sort().join('+') + '/' + (spec.variants[k].headline?.mode || 'none');
    console.log(`\n[${spec.episode} ${k}] layout QA\n  skeleton ${sigs[k]}\n  ` + notes.join('\n  '));
    if (notes.some(n => n.startsWith('FAIL'))) allOk = false;
  }
  const seen = {}; for (const k of keys) (seen[sigs[k]] = seen[sigs[k]] || []).push(k);
  for (const [s, ks] of Object.entries(seen)) if (ks.length > 1) { console.log(`FAIL variants ${ks.join(',')} share skeleton ${s}`); allOk = false; }
  if (Object.keys(seen).length === keys.length) console.log('\nskeletons distinct: ' + keys.map(k => `${k}=${sigs[k]}`).join(' | '));

  // ---- small (320x180) + contact sheet ----
  const url = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  const p = await browser.newPage({ viewport: { width: 320, height: 180 } });
  for (const k of keys) {
    await p.setContent(`<body style="margin:0"><img src="${url(`${OUT}/thumb-${k}.png`)}" width="320" height="180" style="display:block"></body>`);
    await p.waitForLoadState('load'); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/small/thumb-${k}.png` });
  }
  const cs = await browser.newPage({ viewport: { width: 1920, height: 640 } });
  const cell = k => `<div><img src="${url(`${OUT}/thumb-${k}.png`)}" width="600" height="337"><br><img src="${url(`${OUT}/small/thumb-${k}.png`)}" width="320" height="180" style="margin-top:12px"></div>`;
  await cs.setContent(`<body style="margin:0;background:#111;padding:20px"><div style="display:flex;gap:30px">${keys.map(cell).join('')}</div></body>`);
  await cs.waitForTimeout(500); await cs.screenshot({ path: OUT + '/contact_v6.png' });
  await browser.close();
  console.log('\nwrote small/ and contact_v6.png in ' + OUT + (allOk ? '' : '\nLAYOUT QA HAD FAILURES'));
  if (!allOk) process.exit(2);
})();
