/* ===== GALÈRE v2 — portraits illustrés (SVG généré) ===== */
const SKINS = [['#fde3cf', '#ecc1a3'], ['#f3caa7', '#dda985'], ['#e0a982', '#c58c65'], ['#c68a66', '#a96e4d'], ['#9c6447', '#7e4c34'], ['#6c422e', '#553322']];
const HAIR_COLORS = [['#1d1512', 'Noirs'], ['#3b2618', 'Bruns'], ['#6a4024', 'Châtains'], ['#9a6435', 'Châtain clair'], ['#d4a65a', 'Blonds'], ['#eed7a2', 'Blond platine'], ['#a83f22', 'Roux'], ['#c7c3cd', 'Gris'], ['#f2f0f4', 'Blancs'], ['#ea4f8a', 'Roses'], ['#4468e6', 'Bleus'], ['#5fcf9c', 'Verts']];
const HAIR_STYLES = { short: 'Court', buzz: 'Rasé', side: 'Raie sur le côté', quiff: 'Banane', curly: 'Bouclés', afro: 'Afro', long: 'Longs', bob: 'Carré', bun: 'Chignon', ponytail: 'Queue de cheval', pixie: 'Pixie', bald: 'Chauve' };
const SHIRT_COLORS = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#845ef7', '#ff922b', '#20c997', '#f06595', '#3d4352', '#e9ecef', '#1c7ed6', '#c2255c'];
const EYE_COLORS = ['#2a1b12', '#3d2918', '#3f5f80', '#3f6b4c', '#6b4b2a'];
let AVN = 0;
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}
function hashStr(s) { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }
function genLook(g, from, skin) {
  const ps = (from || []).filter(Boolean);
  if (skin == null) skin = ps.length ? Math.max(0, Math.min(5, Math.round(ps.reduce((t, x) => t + x.skin, 0) / ps.length + (R() - .5)))) : pick([0, 1, 1, 2, 2, 3, 3, 4, 5]);
  const nat = skin >= 3 ? [0, 0, 0, 1, 1] : skin === 2 ? [0, 1, 1, 2, 2, 3] : [0, 1, 2, 2, 3, 4, 4, 5, 6];
  const hc = ps.length && chance(.75) ? pick(ps).hc % 7 : pick(nat);
  const curlyBias = skin >= 3 ? 3 : 0;
  const style = g === 'M' ? pick(['short', 'short', 'buzz', 'side', 'quiff', 'curly', ...Array(curlyBias).fill('curly'), ...(skin >= 3 ? ['afro', 'buzz'] : [])])
    : pick(['long', 'long', 'bob', 'bun', 'ponytail', 'pixie', 'curly', ...(skin >= 3 ? ['afro', 'curly', 'bun'] : [])]);
  return { skin, hc, style, beard: g === 'M' ? pick([0, 0, 0, 1, 1, 2, 3]) : 0, glasses: chance(.16), eye: skin <= 1 ? rnd(0, 4) : rnd(0, 1),
    shirt: rnd(0, SHIRT_COLORS.length - 1), bg: rnd(0, 359), freckles: skin <= 1 && chance(.25), ear: g === 'F' && chance(.45) };
}
const HF = {
  short: 'M38 58C35.5 40 45 29.5 60 29.5C75.5 29.5 85 40 82 58C80.5 51 78 46.5 75 44C69 47.5 61 46 56 41.5C52 45.5 45.5 47 41.5 46C39.8 49.5 38.6 53.5 38 58Z',
  buzz: 'M39.3 53C39 39 48 31.5 60 31.5C72 31.5 81 39 80.7 53C77.5 45.5 70 41.6 60 41.6C50 41.6 42.5 45.5 39.3 53Z',
  side: 'M37.8 58C35 37.5 48.5 27.5 63 29.2C78 31 86 42 82.2 58C81 49.5 78 44.2 74.5 41.5C66 44 56 42 48.5 36.5C44 41 40 48.5 37.8 58Z',
  quiff: 'M38.5 56C37.5 37 47.5 23 64 24.5C78.5 26 85.5 38.5 81.5 56C79.5 47.5 74.5 42.5 68 41.5C60 40.5 50.5 42.5 44.5 46.5C41.5 48.5 39.6 52 38.5 56Z',
  curly: 'M39 54C39 39 48 31.5 60 31.5C72 31.5 81 39 81 54C78 47 71 43.5 60 43.5C49 43.5 42 47 39 54Z',
  afro: 'M40 52C41 41 49 36 60 36C71 36 79 41 80 52C76 46.5 69 44 60 44C51 44 44 46.5 40 52Z',
  long: 'M38 61C35 38 47 28 60 28C73 28 85 38 82 61C79.5 50.5 74 42.8 64.5 40.5C62.5 44.2 58.5 44.8 56.2 40.6C46.5 42.6 40.5 50.5 38 61Z',
  bob: 'M38 55C38 37.5 48 30 60 30C72 30 82 37.5 82 55C78 49.5 70.5 47.2 60 47.2C49.5 47.2 42 49.5 38 55Z',
  bun: 'M39 55C38 38.5 48 30.5 60 30.5C72 30.5 82 38.5 81 55C78 46.5 70 42 60 42C50 42 42 46.5 39 55Z',
  ponytail: 'M39 55C38 38.5 48 30.5 60 30.5C72 30.5 82 38.5 81 55C78 46.5 70 42 60 42C50 42 42 46.5 39 55Z',
  pixie: 'M38 57C36 38.5 47 29 61 29C76 29 84.5 39 82 55C78.5 48.5 72.5 44.6 66.5 43.6C60.5 46.8 50.5 48.6 44 47.2C41.2 49.6 39.2 52.8 38 57Z',
  bald: 'M38.6 62C38 55 38.8 50.5 40.6 47.6C41.2 52 41.6 56.5 42.4 62ZM81.4 62C82 55 81.2 50.5 79.4 47.6C78.8 52 78.4 56.5 77.6 62Z',
  tuft: 'M57.5 33C55 27 61 23.5 64.5 27.5C62 26.8 60 28.5 61.2 33Z'
};
const HB = {
  long: 'M35 60C31.5 36 45 26 60 26C75 26 88.5 36 85 60L87.5 100C82 106 72 105 69.5 97L50.5 97C48 105 38 106 32.5 100Z',
  bob: 'M35 62C33 37 46 27 60 27C74 27 87 37 85 62L86.5 80C81.5 86 74.5 84.5 72 79.5L48 79.5C45.5 84.5 38.5 86 33.5 80Z',
  ponytail: 'M79 40C93 44 96 70 88 90C85.5 76 83 62 76.5 50Z'
};
const CURLS = [[41.5, 49, 6], [43.5, 40.5, 6.5], [50, 34, 6.8], [58.5, 30.8, 7], [67.5, 32, 6.8], [74.5, 37.5, 6.5], [78.8, 46, 6]];
const AFRO = [[60, 42, 27], [37, 53, 12], [83, 53, 12], [44, 29, 13], [76, 29, 13], [60, 23, 14]];
const ARMOR_JOBS = ['legion', 'guerrier', 'chevalier', 'sergent_armes'];
function outfitFor(x, yo) {
  const y = yo != null ? yo : yearNow(), a = x.age ?? 30, h = hashStr((x.first || '') + (x.last || ''));
  if (x === (S && S.p)) {
    const p = S.p;
    if (p.prison) return 'prison';
    if (p.mil && a >= 16) return 'uniform';
    if (p.sport && p.sport.stage === 'pro' && y >= 1880) return 'jersey';
    if (p.job && a >= 12) {
      const c = p.job.cat, id = p.job.id;
      if (ARMOR_JOBS.includes(id) || id === 'mousquetaire') return 'armor';
      if (c === 'securite' && y >= 1700) return 'uniform';
      if ((c === 'finance' || c === 'droit') && !['facteur', 'instit', 'prof', 'instit_old', 'fonctionnaire'].includes(id)) return y < 1800 ? (y < 476 ? 'toga' : 'jabot') : y < 1914 ? 'vest' : 'suit';
      if (c === 'sante' && y >= 1950) return 'scrubs';
      if (c === 'resto' && y >= 1800) return 'chef';
      if (c === 'tech' && y >= 1990) return 'hoodie';
      if (c === 'savoir' && y >= 476 && y < 1960 && ['cure', 'moine'].includes(id)) return 'robe';
    }
    if (p.gang && y >= 1980) return 'hoodie';
  }
  if (a < 3) return 'onesie';
  const rich = x === (S && S.p) ? S.p.wealth >= 2 : h % 6 === 0;
  if (y < -3000) return 'fur';
  if (y < 476) return rich && y >= -52 ? 'toga' : 'tunic';
  if (y < 1600) return 'tunic';
  if (y < 1800) return rich ? 'jabot' : 'tunic';
  if (y < 1914) return x.gender === 'F' ? 'dress' : 'vest';
  if (y < 1960) return x.gender === 'F' ? (h % 2 ? 'dress' : 'tee') : (h % 3 ? 'vest' : 'tee');
  return (x.look && x.look.shirt % 3 === 0) ? 'hoodie' : 'tee';
}
const TUNICS = ['#8a6a45', '#6d7a4a', '#7b4b3a', '#5a6b7a', '#8c7b5e', '#6b5a7a'];
function avatar(x, o = {}) {
  const L = x.look || (x.look = genLook(x.gender)), a = x.age ?? 30, id = 'av' + (++AVN);
  const st = a < 3 ? 'baby' : a < 12 ? 'kid' : a < 18 ? 'teen' : a < 60 ? 'adult' : 'senior';
  const [sk, skd] = SKINS[L.skin] || SKINS[1];
  let hc = (HAIR_COLORS[L.hc] || HAIR_COLORS[1])[0];
  if (st === 'senior' && L.hc < 7) hc = a > 74 ? '#eeecf0' : '#c6c2cc';
  const hcd = shade(hc, -.3), hcl = shade(hc, .35);
  const mood = o.mood ?? 60, dead = !!o.dead, F = x.gender === 'F';
  const k = st === 'baby' ? 1.14 : st === 'kid' ? 1.08 : st === 'teen' ? 1.02 : 1;
  const dy = st === 'baby' ? 8 : st === 'kid' ? 5 : st === 'teen' ? 2 : 0;
  const HT = `translate(0 ${dy}) translate(60 84) scale(${k}) translate(-60 -84)`;
  let style = L.style;
  if (st === 'baby') style = 'tuft';
  else if (st === 'kid' && style === 'bald') style = 'short';
  else if (st === 'senior' && !F && hashStr(x.first + (x.last || '')) % 3 === 0 && !['long', 'bob', 'ponytail', 'bun'].includes(style)) style = 'bald';
  const top = st === 'baby' ? 105 : st === 'kid' ? 97 : st === 'teen' ? 93 : 91;
  const body = { baby: 'M34 124C36 112 44 106 52 105L68 105C76 106 84 112 86 124Z', kid: 'M26 124C28 107 38 99 50 97L70 97C82 99 92 107 94 124Z', teen: 'M18 124C20 104 34 95 49 93L71 93C86 95 100 104 102 124Z', adult: 'M12 124C14 102 30 93 48 91L72 91C90 93 106 102 108 124Z' }[st === 'senior' ? 'adult' : st];
  const outfit = o.outfit || outfitFor(x, o.year);
  const shirt = SHIRT_COLORS[L.shirt % SHIRT_COLORS.length];
  const jerseyC = SHIRT_COLORS[hashStr((S && S.p.sport && S.p.sport.club) || 'x') % 8];
  const yy = o.year != null ? o.year : yearNow(), oldJail = yy < 1950, war1 = yy >= 1915 && yy <= 1920;
  const fill = { tee: shirt, hoodie: shirt, suit: '#2b3040', scrubs: '#38b2a3', uniform: war1 ? '#7d98b8' : yy < 1914 ? '#2c3a6b' : yy < 1946 ? '#6b6a48' : '#24324c', jersey: jerseyC, prison: oldJail ? '#cfc9b8' : '#f2802b', chef: '#f4f2ee', onesie: shade(shirt, .45),
    fur: '#7a5232', tunic: TUNICS[L.shirt % TUNICS.length], toga: '#efe9dc', jabot: shade(shirt, -.15), vest: '#3a3330', dress: shade(shirt, -.1), armor: '#8e98a6', robe: '#1f1b22' }[outfit] || shirt;
  const fd = shade(fill, -.22);
  let out = `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="av${dead ? ' dead' : ''}" aria-hidden="true">
<defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${L.bg} 78% 74%)"/><stop offset="1" stop-color="hsl(${(L.bg + 38) % 360} 72% 58%)"/></linearGradient>
<linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skd}"/><stop offset=".7" stop-color="${sk}"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>
<rect width="120" height="120" fill="url(#${id}b)"/><circle cx="60" cy="54" r="42" fill="#fff" opacity=".13"/>`;
  /* cheveux arrière */
  let back = '';
  if (HB[style]) back += `<path d="${HB[style]}" fill="${hc}"/>`;
  if (style === 'afro') back += AFRO.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${hc}"/>`).join('');
  if (style === 'bun') back += `<circle cx="60" cy="23.5" r="9.5" fill="${hc}"/><path d="M53 30Q60 33 67 30" stroke="${hcd}" stroke-width="1.6" fill="none"/>`;
  if (back) out += `<g transform="${HT}">${back}</g>`;
  /* corps */
  out += `<path d="${body}" fill="${fill}"/><path d="${body}" fill="url(#${id}s)"/>`;
  if (outfit === 'hoodie') out += `<path d="M38 ${top + 3}C42 ${top - 8} 78 ${top - 8} 82 ${top + 3}C76 ${top + 9} 44 ${top + 9} 38 ${top + 3}Z" fill="${fd}"/>`;
  /* cou */
  const nw = st === 'baby' ? 12 : st === 'kid' ? 14 : 16;
  out += `<rect x="${60 - nw / 2}" y="${70 + dy}" width="${nw}" height="${top - 68 - dy}" rx="${nw / 2.2}" fill="url(#${id}n)"/>`;
  /* détails de tenue */
  const T = top;
  if (outfit === 'tee' || outfit === 'onesie') out += `<path d="M50 ${T}Q60 ${T + 9} 70 ${T}Z" fill="${sk}"/><path d="M49.5 ${T}Q60 ${T + 10} 70.5 ${T}" stroke="${fd}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if (outfit === 'onesie') out += [0, 1, 2].map(i => `<circle cx="60" cy="${T + 9 + i * 5}" r="1.3" fill="${fd}"/>`).join('');
  if (outfit === 'hoodie') out += `<path d="M51 ${T + 1}Q60 ${T + 8} 69 ${T + 1}" stroke="${fd}" stroke-width="2" fill="none"/><path d="M55 ${T + 5}L54 ${T + 17}M65 ${T + 5}L66 ${T + 17}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>`;
  if (outfit === 'suit') out += `<path d="M50 ${T}L60 ${T + 20}L70 ${T}Z" fill="#f4f4f6"/><path d="M58.4 ${T + 3}L61.6 ${T + 3}L63 ${T + 17}L60 ${T + 22}L57 ${T + 17}Z" fill="${shirt}"/><path d="M50 ${T}L57 ${T + 16}L52 ${T + 33}M70 ${T}L63 ${T + 16}L68 ${T + 33}" stroke="#454b5e" stroke-width="2" fill="none"/>`;
  if (outfit === 'scrubs' || outfit === 'prison' || outfit === 'jersey') out += `<path d="M51 ${T}L60 ${T + 12}L69 ${T}Z" fill="${sk}"/><path d="M50.5 ${T}L60 ${T + 13}L69.5 ${T}" stroke="${outfit === 'jersey' ? '#fff' : fd}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`;
  if (outfit === 'jersey') out += `<text x="60" y="${T + 23}" text-anchor="middle" font-family="Unbounded, Arial Black, sans-serif" font-weight="800" font-size="10.5" fill="#fff">${hashStr(x.first) % 98 + 1}</text>`;
  if (outfit === 'prison') out += `<rect x="66" y="${T + 9}" width="15" height="9" rx="1.5" fill="#fff"/><path d="M68.5 ${T + 12}H78.5M68.5 ${T + 15}H75" stroke="#333" stroke-width="1.2"/>`;
  if (outfit === 'uniform') out += `<path d="M50 ${T}L60 ${T + 9}L70 ${T}" stroke="#3b4a68" stroke-width="5" fill="none"/><path d="M77 ${T + 9}l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#f6c343"/>`;
  if (outfit === 'prison' && oldJail) out += [0, 1, 2, 3].map(i => `<path d="M${16 + i * 2} ${T + 8 + i * 7}H${104 - i * 2}" stroke="#5b5648" stroke-width="3.2" opacity=".75"/>`).join('');
  if (outfit === 'fur') out += `<path d="M44 ${T + 2}l4 5 4-5 4 6 4-6 4 6 4-6 4 5 4-5" stroke="${fd}" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M50 ${T}Q60 ${T + 7} 70 ${T}" fill="${sk}"/>` + [-8, -4, 0, 4, 8].map(d => `<path d="M${60 + d} ${T + 5}l1.3 4.5-2.6 0z" fill="#f1ead6"/>`).join('') + `<path d="M50 ${T + 4}Q60 ${T + 9} 70 ${T + 4}" stroke="#4a3220" stroke-width="1.2" fill="none"/>`;
  if (outfit === 'tunic') out += `<path d="M51 ${T}L60 ${T + 13}L69 ${T}Z" fill="${sk}"/><path d="M50.5 ${T}L60 ${T + 14}L69.5 ${T}" stroke="${fd}" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M56 ${T + 6}L64 ${T + 9}M64 ${T + 6}L56 ${T + 9}" stroke="#d8c7a0" stroke-width="1.2"/>`;
  if (outfit === 'toga') out += `<path d="M50 ${T}Q60 ${T + 8} 70 ${T}Z" fill="${sk}"/><path d="M30 ${T + 6}C46 ${T + 10} 66 ${T + 20} 92 ${T + 33}" stroke="#d6cfbd" stroke-width="7" fill="none"/><path d="M33 ${T + 4}C48 ${T + 8} 68 ${T + 18} 95 ${T + 30}" stroke="${L.shirt % 4 === 0 ? '#7b2d6b' : '#c9c1ad'}" stroke-width="2" fill="none"/>`;
  if (outfit === 'jabot') out += `<path d="M50 ${T}L60 ${T + 22}L70 ${T}Z" fill="#f7f3ea"/><path d="M56 ${T + 3}q4 3 8 0q-3 4 0 7q-4-2-8 0q3-3 0-7z" fill="#fff" stroke="#e0d8c6" stroke-width=".8"/><path d="M50 ${T}L56 ${T + 20}L52 ${T + 33}M70 ${T}L64 ${T + 20}L68 ${T + 33}" stroke="#d4a64a" stroke-width="2" fill="none"/>` + [0, 1, 2].map(i => `<circle cx="${i % 2 ? 66 : 54}" cy="${T + 20 + i * 4}" r="1.3" fill="#f6c343"/>`).join('');
  if (outfit === 'vest') out += `<path d="M50 ${T}L60 ${T + 20}L70 ${T}Z" fill="#f4f1ea"/><path d="M57 ${T + 2}h6l-1.5 4h-3z" fill="${x.gender === 'F' ? '#f4f1ea' : '#1c1a1d'}"/><path d="M57.5 ${T + 6}l2.5 8 2.5-8" fill="${x.gender === 'F' ? '#f4f1ea' : '#2a2730'}"/><path d="M50 ${T}L56.5 ${T + 17}L52 ${T + 33}M70 ${T}L63.5 ${T + 17}L68 ${T + 33}" stroke="#57504a" stroke-width="2" fill="none"/>`;
  if (outfit === 'dress') out += `<path d="M52 ${T - 1}Q60 ${T + 4} 68 ${T - 1}L67 ${T + 3}Q60 ${T + 7} 53 ${T + 3}Z" fill="#f7f3ea"/><circle cx="60" cy="${T + 6}" r="1.8" fill="#f6c343"/><path d="M48 ${T + 14}Q60 ${T + 19} 72 ${T + 14}" stroke="${fd}" stroke-width="1.4" fill="none"/>`;
  if (outfit === 'armor') out += `<path d="M50 ${T}Q60 ${T + 8} 70 ${T}Z" fill="${sk}"/>` + [0, 1, 2, 3, 4].map(r => Array.from({ length: 9 }, (_, i) => `<circle cx="${24 + i * 9 + (r % 2) * 4.5}" cy="${T + 8 + r * 6}" r="2.6" fill="none" stroke="#6b7482" stroke-width="1"/>`).join('')).join('') + `<path d="M44 ${T + 10}h32v26H44z" fill="${L.shirt % 2 ? '#2d4b8a' : '#8a2d35'}" opacity=".9"/><path d="M60 ${T + 13}v18M53 ${T + 20}h14" stroke="#f6c343" stroke-width="2.4"/>`;
  if (outfit === 'robe') out += `<path d="M50 ${T}Q60 ${T + 8} 70 ${T}Z" fill="${sk}"/><path d="M50 ${T}Q60 ${T + 9} 70 ${T}" stroke="#f4f1ea" stroke-width="3" fill="none"/><path d="M60 ${T + 12}v14M55 ${T + 17}h10" stroke="#e8e3d6" stroke-width="2"/>`;
  if (outfit === 'chef') out += `<path d="M50 ${T}Q60 ${T + 7} 70 ${T}" stroke="#d7d4cd" stroke-width="3" fill="none"/>` + [0, 1, 2].map(i => `<circle cx="54" cy="${T + 11 + i * 6}" r="1.4" fill="#b7b2a8"/><circle cx="66" cy="${T + 11 + i * 6}" r="1.4" fill="#b7b2a8"/>`).join('');
  /* écharpe tricolore des maires et des présidents */
  const me = !!(S && x === S.p), pol = me && S.p.pol && S.p.pol.off;
  if (pol && S.p.country === 'FR' && yy >= 1790 && st !== 'baby' && ['maire', 'maire_rev', 'maire_app', 'president', 'president2', 'president3'].includes(pol.id)) out += [['#2b5cd6', 0], ['#f4f4f6', 4.4], ['#e8414f', 8.8]].map(([c, d]) => `<path d="M${76 + d} ${T + 1 + d / 2}L${38 + d} 124" stroke="${c}" stroke-width="4.6"/>`).join('');
  /* tête */
  let h = `<ellipse cx="38.5" cy="61" rx="4.6" ry="6.6" fill="${sk}"/><ellipse cx="81.5" cy="61" rx="4.6" ry="6.6" fill="${sk}"/><ellipse cx="38.8" cy="61" rx="2" ry="3.4" fill="${skd}" opacity=".6"/><ellipse cx="81.2" cy="61" rx="2" ry="3.4" fill="${skd}" opacity=".6"/>`;
  h += `<path d="M39 56C39 39 48 32 60 32C72 32 81 39 81 56L81 62C81 76 72 85 60 85C48 85 39 76 39 62Z" fill="${sk}"/>`;
  h += `<path d="M74 39C80 46 81 55 81 62C81 74 74 83 64 85C72 78 76.5 68 76.5 58C76.5 50 75.6 44 74 39Z" fill="${skd}" opacity=".35"/><ellipse cx="53" cy="46" rx="9" ry="5" fill="#fff" opacity=".12"/>`;
  h += `<circle cx="48.5" cy="68.5" r="4.3" fill="#ff6b6b" opacity="${st === 'baby' || st === 'kid' ? .3 : .17}"/><circle cx="71.5" cy="68.5" r="4.3" fill="#ff6b6b" opacity="${st === 'baby' || st === 'kid' ? .3 : .17}"/>`;
  if (L.freckles) h += [[51, 65], [54, 66.5], [48.5, 66.8], [66, 66.5], [69, 65], [71.5, 66.8]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r=".7" fill="${skd}"/>`).join('');
  if (st === 'senior') h += `<path d="M52 41Q60 39 68 41M54 44.5Q60 43 66 44.5M44.5 57.5q-1.6 1.6-.4 3.6M75.5 57.5q1.6 1.6.4 3.6M55 68q-1.6 3 0 5.2M65 68q1.6 3 0 5.2" stroke="${skd}" stroke-width="1.15" fill="none" stroke-linecap="round" opacity=".75"/>`;
  /* yeux et sourcils */
  const er = st === 'baby' ? [3.3, 3.9] : st === 'kid' ? [3, 3.6] : [2.7, 3.3];
  const ec = EYE_COLORS[L.eye] || EYE_COLORS[0];
  if (dead) h += `<path d="M48 60.5Q51.5 62.8 55 60.5M65 60.5Q68.5 62.8 72 60.5" stroke="#2a1b12" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  else h += [51.5, 68.5].map(cx => `<ellipse cx="${cx}" cy="60" rx="${er[0]}" ry="${er[1]}" fill="${ec}"/><circle cx="${cx}" cy="60" r="${er[0] * .55}" fill="#140d09"/><circle cx="${cx + .9}" cy="58.6" r="${er[0] * .38}" fill="#fff"/>`).join('');
  if (!dead && F && (st === 'adult' || st === 'senior' || st === 'teen')) h += `<path d="M47.6 58.4Q51.5 55.4 55.6 57.8M64.4 57.8Q68.5 55.4 72.4 58.4" stroke="#1a110c" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  const brow = mood < 15 ? ['M47 51Q51.5 52 55.5 54', 'M64.5 54Q68.5 52 73 51'] : mood < 35 ? ['M47 53Q51.5 52.4 55.5 50.8', 'M64.5 50.8Q68.5 52.4 73 53'] : ['M47 53.5Q51.5 51.3 55.5 52.8', 'M64.5 52.8Q68.5 51.3 73 53.5'];
  if (st !== 'baby') h += `<path d="${brow[0]}M${brow[1].slice(1)}" stroke="${L.hc >= 4 && L.hc <= 5 ? shade(hc, -.45) : hcd}" stroke-width="${F ? 1.8 : 2.4}" fill="none" stroke-linecap="round"/>`;
  h += st === 'baby' ? `<ellipse cx="60" cy="66" rx="1.6" ry="1.1" fill="${skd}"/>` : `<path d="M60.5 61.5Q58.6 67 61.2 67.6" stroke="${skd}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;
  /* barbe */
  if (!F && (st === 'adult' || st === 'senior') && L.beard) {
    const bp = 'M40 63C41 77 50 85 60 85C70 85 79 77 80 63C78 70 74 74 69 75.5C64 73.5 56 73.5 51 75.5C46 74 42 70 40 63Z';
    if (L.beard === 1) h += `<path d="${bp}" fill="${hcd}" opacity=".22"/>`;
    if (L.beard === 2) h += `<path d="${bp}" fill="${hc}"/><path d="${bp}" fill="${hcd}" opacity=".25"/>`;
    if (L.beard >= 2) h += `<path d="M53.5 70.5C56 67.8 59 68.6 60 69.6C61 68.6 64 67.8 66.5 70.5C63.5 70 61.5 70.6 60 71.4C58.5 70.6 56.5 70 53.5 70.5Z" fill="${hc}"/>`;
  }
  /* bouche */
  const lip = '#7a2e35';
  if (dead) h += `<path d="M56 73.5H64" stroke="${lip}" stroke-width="1.8" stroke-linecap="round"/>`;
  else if (mood > 66) h += `<path d="M54.5 71.5Q60 78.8 65.5 71.5Z" fill="${lip}"/><path d="M55.8 72H64.2Q63.8 73.3 60 73.6Q56.2 73.3 55.8 72Z" fill="#fff"/>`;
  else if (mood > 40) h += `<path d="M55 72.5Q60 75.8 65 72.5" stroke="${lip}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  else if (mood > 20) h += `<path d="M55.5 73.6Q60 74.4 64.5 73.6" stroke="${lip}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  else h += `<path d="M55 75.5Q60 71.5 65 75.5" stroke="${lip}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  /* cheveux avant */
  if (style === 'curly') h += `<path d="${HF.curly}" fill="${hc}"/>` + CURLS.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${hc}"/><circle cx="${cx - r * .3}" cy="${cy - r * .3}" r="${r * .38}" fill="${hcl}" opacity=".35"/>`).join('');
  else if (HF[style]) h += `<path d="${HF[style]}" fill="${hc}"${style === 'buzz' ? ' opacity=".92"' : ''}/>`;
  if (['short', 'side', 'quiff', 'long', 'bob', 'bun', 'ponytail', 'pixie'].includes(style)) h += `<path d="M47 37Q55 32 64 33" stroke="${hcl}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".45"/>`;
  if (style === 'ponytail') h += `<circle cx="78.5" cy="44" r="2.6" fill="${shirt}"/>`;
  if (L.glasses && st !== 'baby') h += `<g stroke="#1d1a24" stroke-width="2" fill="rgba(255,255,255,.16)"><rect x="44.5" y="55" width="13" height="10.5" rx="4"/><rect x="62.5" y="55" width="13" height="10.5" rx="4"/><path d="M57.5 59Q60 57.6 62.5 59" fill="none"/></g>`;
  if (L.ear && F && st !== 'baby') h += `<circle cx="38.6" cy="68.8" r="1.7" fill="#f6c343"/><circle cx="81.4" cy="68.8" r="1.7" fill="#f6c343"/>`;
  /* couronne du monarque, diadème des princes */
  if (me && st !== 'baby' && typeof isRoyal === 'function' && isRoyal()) {
    if (isMonarch() && !S.realm.pre) h += `<path d="M44.5 34L43 20.5L51.5 27L60 16.5L68.5 27L77 20.5L75.5 34Z" fill="#f6c343" stroke="#b8860b" stroke-width="1.2" stroke-linejoin="round"/><rect x="44" y="30.5" width="32" height="4.6" rx="1.4" fill="#e0a92a"/><circle cx="60" cy="16.5" r="2.2" fill="#ff5d73"/><circle cx="43" cy="20.5" r="1.7" fill="#5aa9ff"/><circle cx="77" cy="20.5" r="1.7" fill="#5aa9ff"/><circle cx="52" cy="32.8" r="1.2" fill="#3fd18b"/><circle cx="60" cy="32.8" r="1.2" fill="#ff5d73"/><circle cx="68" cy="32.8" r="1.2" fill="#3fd18b"/>`;
    else h += `<path d="M46 34.5Q60 29.5 74 34.5" stroke="#f6c343" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M57 31.5L60 26.5L63 31.5Z" fill="#f6c343"/><circle cx="60" cy="29.8" r="1.1" fill="#5aa9ff"/>`;
  }
  out += `<g transform="${HT}">${h}</g></svg>`;
  return out;
}
