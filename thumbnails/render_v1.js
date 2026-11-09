// Renders channel art (logo, banner, thumbnails) from inline SVG to PNG.
const { chromium } = require('playwright');
const OUT = '/home/user/StickToTheBudget';

const FONT = `<link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&display=swap" rel="stylesheet">`;
const CSS = `<style>*{margin:0;padding:0}body{background:transparent}
.t{font-family:Anton,'DejaVu Sans',sans-serif}.a{font-family:'Archivo Black','DejaVu Sans',sans-serif}</style>`;

// Coin-head stickman "Stix". mood: happy | stressed | shocked | confused
function coinHead(cx, cy, r, mood) {
  const eyeY = cy - r * 0.12, ex = r * 0.32;
  let eyes, mouth, extra = '';
  if (mood === 'shocked') {
    eyes = `<circle cx="${cx-ex}" cy="${eyeY}" r="${r*0.15}" fill="#fff" stroke="#1b1b1b" stroke-width="${r*0.05}"/><circle cx="${cx-ex}" cy="${eyeY}" r="${r*0.06}" fill="#1b1b1b"/>
            <circle cx="${cx+ex}" cy="${eyeY}" r="${r*0.15}" fill="#fff" stroke="#1b1b1b" stroke-width="${r*0.05}"/><circle cx="${cx+ex}" cy="${eyeY}" r="${r*0.06}" fill="#1b1b1b"/>`;
    mouth = `<ellipse cx="${cx}" cy="${cy+r*0.38}" rx="${r*0.16}" ry="${r*0.22}" fill="#3a1a0a"/>`;
  } else {
    eyes = `<circle cx="${cx-ex}" cy="${eyeY}" r="${r*0.08}" fill="#1b1b1b"/><circle cx="${cx+ex}" cy="${eyeY}" r="${r*0.08}" fill="#1b1b1b"/>`;
    if (mood === 'happy') mouth = `<path d="M${cx-r*0.32} ${cy+r*0.22} Q${cx} ${cy+r*0.62} ${cx+r*0.32} ${cy+r*0.22}" fill="none" stroke="#1b1b1b" stroke-width="${r*0.08}" stroke-linecap="round"/>`;
    else if (mood === 'stressed') {
      mouth = `<path d="M${cx-r*0.28} ${cy+r*0.42} Q${cx-r*0.14} ${cy+r*0.3} ${cx} ${cy+r*0.42} Q${cx+r*0.14} ${cy+r*0.54} ${cx+r*0.28} ${cy+r*0.42}" fill="none" stroke="#1b1b1b" stroke-width="${r*0.07}" stroke-linecap="round"/>`;
      extra = `<path d="M${cx+r*0.95} ${cy-r*0.55} q${r*0.14} ${r*0.28} 0 ${r*0.4} q${-r*0.14} ${-r*0.12} 0 ${-r*0.4}z" fill="#7fd3ff" stroke="#1b1b1b" stroke-width="${r*0.04}"/>`;
    } else mouth = `<path d="M${cx-r*0.22} ${cy+r*0.38} L${cx+r*0.22} ${cy+r*0.38}" stroke="#1b1b1b" stroke-width="${r*0.08}" stroke-linecap="round"/>`;
  }
  return `<g>
    <circle cx="${cx+r*0.06}" cy="${cy+r*0.08}" r="${r}" fill="#9a6a00"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f5b81f" stroke="#1b1b1b" stroke-width="${r*0.07}"/>
    <circle cx="${cx}" cy="${cy}" r="${r*0.8}" fill="none" stroke="#c98d00" stroke-width="${r*0.06}" stroke-dasharray="${r*0.08} ${r*0.1}"/>
    <ellipse cx="${cx-r*0.4}" cy="${cy-r*0.48}" rx="${r*0.22}" ry="${r*0.11}" fill="#fff4c2" opacity=".8" transform="rotate(-30 ${cx-r*0.4} ${cy-r*0.48})"/>
    ${eyes}${mouth}${extra}</g>`;
}
// Stick body; arms given as [[elbowX,elbowY,handX,handY],...] relative to shoulder
function body(x, y, s, arms, legs) {
  const w = s * 0.11, sh = [x, y + s * 0.15], hip = [x, y + s * 0.95];
  const line = (pts) => `<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#1b1b1b" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  let g = line([[x, y], hip]);
  arms.forEach(a => g += line([sh, [sh[0]+a[0]*s, sh[1]+a[1]*s], [sh[0]+a[2]*s, sh[1]+a[3]*s]]));
  legs.forEach(l => g += line([hip, [hip[0]+l[0]*s, hip[1]+l[1]*s], [hip[0]+l[2]*s, hip[1]+l[3]*s]]));
  return g;
}

const bgTeal = (w, h) => `<defs><radialGradient id="g" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#17867f"/><stop offset="1" stop-color="#0a3f3c"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/>`;
const stroke = (c='#111', w=14) => `stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;

const pages = {
  // ---------- PROFILE PICTURE 800x800 ----------
  'branding/profile-picture.png': [800, 800, `
  <svg width="800" height="800" viewBox="0 0 800 800">${bgTeal(800,800)}
    <circle cx="400" cy="400" r="300" fill="#ffffff" opacity=".06"/>
    ${body(400, 440, 190, [[-0.5,0.25,-0.8,-0.15],[0.5,0.25,0.8,-0.15]], [[-0.2,0.5,-0.3,0.95],[0.2,0.5,0.3,0.95]])}
    ${coinHead(400, 300, 165, 'happy')}
  </svg>`],

  // ---------- BANNER 2560x1440 (safe area 1546x423 center) ----------
  'branding/banner.png': [2560, 1440, `
  <svg width="2560" height="1440" viewBox="0 0 2560 1440">${bgTeal(2560,1440)}
    <g opacity=".08" fill="#fff">${Array.from({length:40},(_,i)=>`<circle cx="${(i*317)%2560}" cy="${(i*191)%1440}" r="${30+(i*13)%60}"/>`).join('')}</g>
    ${body(560, 650, 150, [[0.3,0.3,0.5,0.1],[-0.3,0.3,-0.5,0.55]], [[0.2,0.5,0.25,1.0],[-0.2,0.5,-0.3,1.0]])}
    ${coinHead(560, 575, 92, 'happy')}
    <text x="1400" y="690" text-anchor="middle" class="t" font-size="175" fill="#fff" ${stroke('#062a28',18)}>STICK TO THE <tspan fill="#f5b81f">BUDGET</tspan></text>
    <text x="1400" y="790" text-anchor="middle" class="a" font-size="46" fill="#d8fff9">Animated money stories for people living paycheck to paycheck</text>
    <text x="1400" y="865" text-anchor="middle" class="a" font-size="40" fill="#f5b81f">NEW STORY EVERY 2 DAYS  •  SHORTS DAILY</text>
  </svg>`],

  // ---------- THUMB A: the paradox ----------
  'thumbnails/ep01/thumb-A-still-broke.png': [1280, 720, `
  <svg width="1280" height="720" viewBox="0 0 1280 720">${bgTeal(1280,720)}
    ${body(330, 330, 330, [[-0.35,0.35,-0.15,0.62],[0.35,0.35,0.15,0.62]], [[-0.18,0.5,-0.22,1.0],[0.18,0.5,0.22,1.0]])}
    <g transform="translate(330 540)"><rect x="-120" y="-70" width="240" height="140" rx="18" fill="#7a4a24" stroke="#1b1b1b" stroke-width="10"/><rect x="-104" y="-56" width="208" height="20" rx="6" fill="#5c3517"/>
      <text x="0" y="30" text-anchor="middle" class="t" font-size="80" fill="#f5b81f" ${stroke('#1b1b1b',8)}>$0</text></g>
    ${coinHead(330, 235, 125, 'stressed')}
    <text x="930" y="330" text-anchor="middle" class="t" font-size="250" fill="#fff" ${stroke('#111',16)}>$60K</text>
    <line x1="720" y1="320" x2="1140" y2="140" stroke="#e8262c" stroke-width="34" stroke-linecap="round"/>
    <text x="920" y="530" text-anchor="middle" class="t" font-size="128" fill="#f5b81f" ${stroke('#111',14)}>STILL BROKE?</text>
  </svg>`],

  // ---------- THUMB B: the leak ----------
  'thumbnails/ep01/thumb-B-where-it-went.png': [1280, 720, `
  <svg width="1280" height="720" viewBox="0 0 1280 720">${bgTeal(1280,720)}
    <g transform="translate(70 70) rotate(-6)"><rect width="430" height="200" rx="14" fill="#7ed957" stroke="#1b1b1b" stroke-width="10"/>
      <text x="215" y="80" text-anchor="middle" class="a" font-size="40" fill="#1b4d12">PAYCHECK</text><text x="215" y="160" text-anchor="middle" class="t" font-size="84" fill="#123a0b">$1,790</text>
      <circle cx="120" cy="200" r="20" fill="#0a3f3c"/><circle cx="230" cy="200" r="20" fill="#0a3f3c"/><circle cx="340" cy="200" r="20" fill="#0a3f3c"/></g>
    ${[[160,'#e8262c','CAR'],[300,'#ff8a1f','FOOD'],[440,'#a66bff','SUBS'],[580,'#2fa8ff','CARD']].map(([x,c,l],i)=>`
      <path d="M${x} 300 C ${x} 380, ${x-30+i*20} 430, ${x-20+i*15} 500" stroke="#7ed957" stroke-width="22" fill="none" stroke-dasharray="4 26" stroke-linecap="round"/>
      <circle cx="${x-20+i*15}" cy="575" r="72" fill="${c}" stroke="#1b1b1b" stroke-width="9"/>
      <text x="${x-20+i*15}" y="592" text-anchor="middle" class="a" font-size="38" fill="#fff" ${stroke('#1b1b1b',6)}>${l}</text>`).join('')}
    ${body(1010, 560, 140, [[-0.45,-0.05,-0.75,-0.35],[0.45,-0.05,0.75,-0.35]], [[-0.18,0.5,-0.22,0.98],[0.18,0.5,0.22,0.98]])}
    ${coinHead(1010, 505, 72, 'flat')}
    <text x="1010" y="215" text-anchor="middle" class="t" font-size="132" fill="#f5b81f" ${stroke('#111',14)}>WHERE DID</text>
    <text x="1010" y="335" text-anchor="middle" class="t" font-size="132" fill="#fff" ${stroke('#111',14)}>IT GO?</text>
  </svg>`],

  // ---------- THUMB C: the shock ----------
  'thumbnails/ep01/thumb-C-3-dollars.png': [1280, 720, `
  <svg width="1280" height="720" viewBox="0 0 1280 720">
    <defs><linearGradient id="sp" x1="0" x2="1"><stop offset=".5" stop-color="#ff7a1a"/><stop offset=".5" stop-color="#0d5753"/></linearGradient></defs>
    <rect width="1280" height="720" fill="url(#sp)"/>
    <g opacity=".18"><rect x="760" y="30" width="460" height="200" rx="16" fill="#fff"/></g>
    <text x="990" y="95" text-anchor="middle" class="a" font-size="44" fill="#fff" opacity=".85">PAYDAY IN</text>
    <text x="990" y="205" text-anchor="middle" class="t" font-size="110" fill="#fff" opacity=".85">9 DAYS</text>
    ${body(380, 560, 420, [[0.25,0.15,0.55,0.0]], [])}
    ${coinHead(380, 360, 245, 'shocked')}
    <g transform="translate(900 490) rotate(8)"><rect x="-150" y="-230" width="300" height="470" rx="40" fill="#1b1b1b"/><rect x="-128" y="-200" width="256" height="410" rx="22" fill="#f4f7f6"/>
      <text x="0" y="-130" text-anchor="middle" class="a" font-size="30" fill="#555">BALANCE</text>
      <text x="0" y="-20" text-anchor="middle" class="t" font-size="120" fill="#e8262c">$3.17</text>
      <rect x="-100" y="40" width="200" height="22" rx="11" fill="#dfe6e4"/><rect x="-100" y="80" width="150" height="22" rx="11" fill="#dfe6e4"/><rect x="-100" y="120" width="180" height="22" rx="11" fill="#dfe6e4"/></g>
  </svg>`],
};

(async () => {
  const browser = await chromium.launch();
  for (const [file, [w, h, svg]] of Object.entries(pages)) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(`<html><head>${FONT}${CSS}</head><body>${svg}</body></html>`, { waitUntil: 'networkidle' }).catch(()=>{});
    await page.evaluate(() => document.fonts.ready);
    const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
    await page.screenshot({ path: `${OUT}/${file}`, clip: { x: 0, y: 0, width: w, height: h } });
    console.log(file, 'fonts:', fonts.join(',') || 'fallback');
    await page.close();
  }
  await browser.close();
})();
