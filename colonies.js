/* ===== GALÈRE v5.61 — les colonies : empires français, britannique, espagnol, portugais, néerlandais, belge, allemand
   et italien. Naître colon, colonisé, métis ou réduit en esclavage ; partir s'installer aux colonies ; métiers coloniaux ;
   commerce des comptoirs ; résistance et lutte pour l'indépendance ; révoltes, abolitions et indépendances.
   Ton sobre et respectueux pour l'esclavage et les violences coloniales : jamais d'humour sur la souffrance. ===== */

/* ---------- Les territoires : [depuis, jusqu'à, empire, nom] ---------- */
const COLO = {
  DZ: [[1830, 1962, 'FR', 'Algérie française']], TN: [[1881, 1956, 'FR', 'Protectorat de Tunisie']], MA: [[1912, 1956, 'FR', 'Protectorat du Maroc']],
  SN: [[1659, 1960, 'FR', 'Sénégal (AOF)']], ML: [[1880, 1960, 'FR', 'Soudan français']], NE: [[1900, 1960, 'FR', 'Niger (AOF)']], BF: [[1896, 1960, 'FR', 'Haute-Volta']],
  GN: [[1891, 1958, 'FR', 'Guinée française']], CI: [[1893, 1960, 'FR', 'Côte d\'Ivoire (AOF)']], BJ: [[1894, 1960, 'FR', 'Dahomey']], MR: [[1903, 1960, 'FR', 'Mauritanie (AOF)']],
  TD: [[1900, 1960, 'FR', 'Tchad (AEF)']], CF: [[1903, 1960, 'FR', 'Oubangui-Chari']], CG: [[1880, 1960, 'FR', 'Moyen-Congo']], GA: [[1886, 1960, 'FR', 'Gabon (AEF)']],
  TG: [[1884, 1914, 'DE', 'Togoland allemand'], [1916, 1960, 'FR', 'Togo français']], CM: [[1884, 1916, 'DE', 'Kamerun'], [1916, 1960, 'FR', 'Cameroun français']],
  MG: [[1896, 1960, 'FR', 'Madagascar']], DJ: [[1884, 1977, 'FR', 'Côte française des Somalis']], KM: [[1886, 1975, 'FR', 'Comores']],
  VN: [[1858, 1954, 'FR', 'Indochine française']], LA: [[1893, 1953, 'FR', 'Laos (Indochine)']], KH: [[1863, 1953, 'FR', 'Protectorat du Cambodge']],
  HT: [[1697, 1803, 'FR', 'Saint-Domingue']], SY: [[1920, 1946, 'FR', 'Mandat français de Syrie']], LB: [[1920, 1943, 'FR', 'Mandat français du Liban']],
  CA: [[1608, 1762, 'FR', 'Nouvelle-France'], [1763, 1866, 'GB', 'Canada britannique']], US: [[1607, 1775, 'GB', 'Treize Colonies']],
  IN: [[1757, 1857, 'GB', 'Inde de la Compagnie'], [1858, 1947, 'GB', 'Raj britannique']], PK: [[1757, 1947, 'GB', 'Raj britannique']], BD: [[1757, 1947, 'GB', 'Bengale britannique']],
  LK: [[1796, 1948, 'GB', 'Ceylan']], MM: [[1824, 1948, 'GB', 'Birmanie britannique']], MY: [[1824, 1957, 'GB', 'Malaisie britannique']], SG: [[1819, 1963, 'GB', 'Singapour britannique']],
  AU: [[1788, 1900, 'GB', 'Colonies australiennes']], NZ: [[1840, 1907, 'GB', 'Nouvelle-Zélande coloniale']], ZA: [[1652, 1805, 'NL', 'Colonie du Cap'], [1806, 1910, 'GB', 'Colonie du Cap']],
  ZW: [[1888, 1979, 'GB', 'Rhodésie']], KE: [[1895, 1963, 'GB', 'Kenya britannique']], UG: [[1894, 1962, 'GB', 'Protectorat de l\'Ouganda']], TZ: [[1885, 1918, 'DE', 'Afrique orientale allemande'], [1919, 1961, 'GB', 'Tanganyika']],
  GH: [[1874, 1956, 'GB', 'Gold Coast']], NG: [[1861, 1960, 'GB', 'Nigeria britannique']], SL: [[1808, 1961, 'GB', 'Sierra Leone britannique']], GM: [[1821, 1964, 'GB', 'Gambie britannique']],
  SD: [[1899, 1955, 'GB', 'Soudan anglo-égyptien']], EG: [[1882, 1922, 'GB', 'Égypte sous protectorat britannique']], JM: [[1655, 1961, 'GB', 'Jamaïque britannique']], TT: [[1797, 1961, 'GB', 'Trinidad britannique']],
  BB: [[1627, 1965, 'GB', 'Barbade britannique']], BS: [[1718, 1972, 'GB', 'Bahamas britanniques']], CY: [[1878, 1959, 'GB', 'Chypre britannique']], MT: [[1800, 1963, 'GB', 'Malte britannique']],
  PS: [[1920, 1947, 'GB', 'Palestine mandataire']], IL: [[1920, 1947, 'GB', 'Palestine mandataire']], IQ: [[1920, 1931, 'GB', 'Mandat britannique de Mésopotamie']], JO: [[1921, 1945, 'GB', 'Transjordanie']],
  MX: [[1521, 1820, 'ES', 'Nouvelle-Espagne']], PE: [[1542, 1820, 'ES', 'Vice-royauté du Pérou']], CO: [[1538, 1818, 'ES', 'Nouvelle-Grenade']], VE: [[1522, 1810, 'ES', 'Capitainerie du Venezuela']],
  EC: [[1534, 1821, 'ES', 'Audience de Quito']], BO: [[1538, 1824, 'ES', 'Haut-Pérou']], CL: [[1541, 1817, 'ES', 'Capitainerie du Chili']], AR: [[1580, 1815, 'ES', 'Vice-royauté du Río de la Plata']],
  PY: [[1537, 1810, 'ES', 'Paraguay espagnol']], UY: [[1726, 1814, 'ES', 'Bande orientale']], CU: [[1511, 1897, 'ES', 'Cuba espagnole']], DO: [[1493, 1820, 'ES', 'Santo Domingo espagnol']],
  GT: [[1524, 1820, 'ES', 'Capitainerie du Guatemala']], HN: [[1524, 1820, 'ES', 'Capitainerie du Guatemala']], SV: [[1524, 1820, 'ES', 'Capitainerie du Guatemala']], NI: [[1524, 1820, 'ES', 'Capitainerie du Guatemala']],
  CR: [[1524, 1820, 'ES', 'Capitainerie du Guatemala']], PA: [[1519, 1820, 'ES', 'Panama espagnol']], PH: [[1565, 1897, 'ES', 'Philippines espagnoles']], GQ: [[1778, 1967, 'ES', 'Guinée espagnole']],
  BR: [[1500, 1821, 'PT', 'Brésil colonial']], AO: [[1575, 1974, 'PT', 'Angola portugais']], MZ: [[1498, 1974, 'PT', 'Mozambique portugais']], GW: [[1446, 1973, 'PT', 'Guinée portugaise']],
  CV: [[1462, 1974, 'PT', 'Cap-Vert portugais']], ST: [[1470, 1974, 'PT', 'Sao Tomé portugais']], TL: [[1702, 1974, 'PT', 'Timor portugais']],
  ID: [[1602, 1945, 'NL', 'Indes orientales néerlandaises']], SR: [[1667, 1974, 'NL', 'Surinam néerlandais']],
  CD: [[1885, 1907, 'BE', 'État indépendant du Congo'], [1908, 1959, 'BE', 'Congo belge']], RW: [[1916, 1961, 'BE', 'Ruanda-Urundi']], BI: [[1916, 1961, 'BE', 'Ruanda-Urundi']],
  NA: [[1884, 1914, 'DE', 'Sud-Ouest africain allemand']], LY: [[1911, 1942, 'IT', 'Libye italienne']], ER: [[1890, 1940, 'IT', 'Érythrée italienne']], SO: [[1889, 1959, 'IT', 'Somalie italienne']], ET: [[1936, 1940, 'IT', 'Éthiopie occupée']]
};
const COLO_CITIES = { VN: ['Saïgon', 'Hanoï', 'Hué', 'Haïphong', 'Tourane'], CD: ['Léopoldville', 'Élisabethville', 'Stanleyville', 'Matadi'], ZW: ['Salisbury', 'Bulawayo'], IN: ['Bombay', 'Calcutta', 'Madras', 'Delhi', 'Lahore'],
  LK: ['Colombo', 'Kandy'], MM: ['Rangoun', 'Mandalay'], ID: ['Batavia', 'Surabaya', 'Bandung', 'Medan'], GH: ['Accra', 'Kumasi', 'Cape Coast'], TZ: ['Dar es Salaam', 'Tanga'], MZ: ['Lourenço Marques', 'Beira'], AO: ['Luanda', 'Benguela'],
  KE: ['Nairobi', 'Mombasa'], CM: ['Douala', 'Yaoundé'], BJ: ['Porto-Novo', 'Cotonou', 'Ouidah'], BF: ['Ouagadougou', 'Bobo-Dioulasso'], ML: ['Bamako', 'Tombouctou', 'Kayes'], NE: ['Niamey', 'Zinder'], CF: ['Bangui'], CG: ['Brazzaville', 'Pointe-Noire'],
  TD: ['Fort-Lamy'], MG: ['Tananarive', 'Tamatave', 'Majunga'], DJ: ['Djibouti'], KH: ['Phnom Penh', 'Battambang'], LA: ['Vientiane', 'Luang Prabang'], MX: ['Mexico', 'Veracruz', 'Puebla', 'Guadalajara'], PE: ['Lima', 'Cuzco', 'Arequipa'],
  CO: ['Santa Fe de Bogotá', 'Carthagène des Indes'], AR: ['Buenos Aires', 'Córdoba'], CU: ['La Havane', 'Santiago de Cuba'], PH: ['Manille', 'Cebu'], SR: ['Paramaribo'], NA: ['Windhoek', 'Lüderitz'], LY: ['Tripoli', 'Benghazi'],
  ER: ['Asmara', 'Massaoua'], SO: ['Mogadiscio'], HT: ['Cap-Français', 'Port-au-Prince', 'Jacmel'], DZ: ['Alger', 'Oran', 'Constantine', 'Bône', 'Sétif'], SN: ['Saint-Louis', 'Dakar', 'Gorée', 'Rufisque'], CI: ['Grand-Bassam', 'Bingerville', 'Abidjan'],
  GN: ['Conakry', 'Kankan'], TG: ['Lomé', 'Atakpamé'], GA: ['Libreville', 'Port-Gentil'], MR: ['Saint-Louis', 'Atar'], NG: ['Lagos', 'Ibadan', 'Kano'], ZA: ['Le Cap', 'Stellenbosch', 'Durban'], SG: ['Singapour'], MY: ['Kuala Lumpur', 'Penang', 'Malacca'] };
const COLO_END = {};
const EMPIRES = { FR: 'l\'Empire français', GB: 'l\'Empire britannique', ES: 'l\'Empire espagnol', PT: 'l\'Empire portugais', NL: 'l\'empire néerlandais', BE: 'la Belgique', DE: 'l\'Empire allemand', IT: 'l\'Italie' };
const EMP_FAITH = { FR: 'catholique', ES: 'catholique', PT: 'catholique', BE: 'catholique', IT: 'catholique', GB: 'protestant', NL: 'protestant', DE: 'protestant' };
function colonyOf(cc, y = yearNow()) { const L = COLO[cc]; if (!L) return null; const e = L.find(x => y >= x[0] && y <= x[1]); return e ? { from: e[0], to: e[1], emp: e[2], n: e[3], cc } : null; }
const SETTLER = { US: .85, CA: .8, AU: .85, NZ: .8, AR: .7, CL: .6, UY: .7, ZA: .35, BR: .3, CU: .3, MX: .2, PE: .2, CO: .25, VE: .25, DZ: .2, ZW: .1, KE: .05, IL: .1, PS: .05 };
/* sociétés esclavagistes : jusqu'à quelle année, et part des personnes réduites en esclavage parmi les non-colons */
const SLAVE = { HT: [1793, .9], BR: [1888, .5], US: [1865, .3], CU: [1886, .45], JM: [1834, .9], BB: [1834, .9], TT: [1834, .8], BS: [1834, .6], SR: [1863, .8], DO: [1822, .3], CO: [1851, .15], VE: [1854, .15], PE: [1854, .1], ZA: [1834, .3], MX: [1829, .05] };
const slaveryIn = (cc, y = yearNow()) => { const s = SLAVE[cc]; if (!s || y > s[0]) return 0; if (cc === 'US' && y < 1619) return 0; return s[1]; };
const coloSt = () => S.p.colo && S.p.colo.st;
const isColon = () => coloSt() === 'colon', isColonise = () => ['colonise', 'metis', 'esclave'].includes(coloSt()), isEnslaved = () => coloSt() === 'esclave';

/* le nom du territoire et son drapeau, quand les lieux d'époque ne le précisent pas */
placeInfo = (orig => (cc = S ? S.p.country : 'FR', y = yearNow()) => {
  const r = orig(cc, y), col = colonyOf(cc, y); if (!col) return r;
  const L = ERA_PLACES[cc] || [], e = L.find(x => y >= x.from && y <= x.to);
  if (e) return COLO_CITIES[cc] ? Object.assign({}, r, { cities: COLO_CITIES[cc] }) : r;
  return { n: col.n, f: col.emp === 'FR' && y < 1794 ? '⚜️' : orig(col.emp, y).f, cities: COLO_CITIES[cc] || r.cities };
})(placeInfo);

/* ---------- Naître aux colonies ---------- */
let COLO_HINT = null;
newLife = (orig => (o = {}) => {
  const res = orig(o); const p = S.p, y = yearNow(), col0 = colonyOf(p.country, S.date.y - p.age), slv = slaveryIn(p.country, S.date.y - p.age);
  const col = col0 || (slv ? { emp: null, n: countryName(p.country) } : null);
  if (col) {
    const sh = SETTLER[p.country] != null ? SETTLER[p.country] : .12, sl = slaveryIn(p.country, S.date.y - p.age);
    let st = o.colo || COLO_HINT || (chance(sh) ? 'colon' : chance(sl) ? 'esclave' : chance(.08) ? 'metis' : 'colonise');
    if (!col.emp && st !== 'esclave') return res;
    p.colo = { emp: col.emp, st };
    if (st === 'colon') {
      if (!p.cits.includes(col.emp)) p.cits.push(col.emp);
      if (!o.first) { const N = namesFor(col.emp, y); p.first = pick(p.gender === 'F' ? N.f : N.m); if (!o.last) { p.last = pick(N.l); p.rels.filter(r => r.type === 'parent' || r.type === 'sib').forEach(r => r.last = p.last); } }
      p.faith = { r: EMP_FAITH[col.emp] || 'catholique', f: rnd(30, 85), prat: 0 };
    }
    if (st === 'esclave') { p.money = 0; p.wealth = 0; p.flags.bornEnslaved = 1; }
    const who = { colon: G('Tu es né', 'Tu es née') + ` dans une famille de colons, à ${p.city} (${col.n}). Ta famille vient de ${countryName(col.emp)}, mais toi, tu n'as jamais connu que ce pays.`,
      colonise: G('Tu es né', 'Tu es née') + ` à ${p.city} (${col.n}). Ton pays est gouverné par ${EMPIRES[col.emp]}. Les lois ne sont pas les mêmes pour toi que pour les colons.`,
      metis: G('Tu es né', 'Tu es née') + ` à ${p.city} (${col.n}) d'un parent colon et d'un parent du pays. Tu grandis entre deux mondes, sans être tout à fait accepté${G('', 'e')} dans aucun.`,
      esclave: G('Tu es né', 'Tu es née') + ` à ${p.city} (${col.n}), dans une famille réduite en esclavage. Ta vie appartient, selon la loi de cette époque, à un propriétaire. Ta famille, elle, t'appartient, et c'est elle qui te donne la force de tenir.` };
    say(who[st], st === 'colon' ? 'n' : 'b', 'Colonies');
  }
  return res;
})(newLife);

/* ---------- L'esclavage : sobre, sans jeu sur la souffrance ---------- */
jobOk = (orig => j => { if (S.p && isEnslaved()) return false; if (j.where && !j.where()) return false; return orig(j); })(jobOk);
reqText = (orig => j => { if (S.p && isEnslaved()) return 'Tu es réduit·e en esclavage : la loi te prive de tout travail libre'.replace('réduit·e', G('réduit', 'réduite')); if (j.where && !j.where()) return j.whereWhy || 'Pas ici'; return orig(j); })(reqText);
activityList = (orig => () => { const L = orig(); return S.p && isEnslaved() ? L.filter(a => ['foi', 'esprit', 'amour', 'sante'].includes(a.cat) || a.id === 'escl_libre') : L; })(activityList);
ACTIVITIES.push({ id: 'escl_libre', cat: 'papiers', ic: 'key', n: 'Chercher la liberté', d: 'Fuir, racheter ta liberté, ou attendre l\'abolition', w: 'free', ok: p => isEnslaved() && p.age >= 14, why: () => 'Dès 14 ans', menu: () => [
  { n: 'Fuir et rejoindre une communauté de marrons', d: 'Très dangereux', danger: 1, run: () => { if (lim('escl_fuite', 1)) return ['Il faut du temps pour préparer une nouvelle fuite.', 'x'];
    if (chance(.35)) { S.p.colo.st = 'colonise'; S.p.flags.marron = 1; fx({ happy: 25 }); return [`Une nuit sans lune, tu t'enfuis. Après des jours de marche, une communauté de marrons t'accueille dans les montagnes. Tu es ${G('libre', 'libre')}. Tu ne l'oublieras jamais.`, 'big']; }
    fx({ health: -rnd(15, 30), happy: -20 }); return ['Tu as été rattrapé·e. La punition a été terrible. Tu survis, et tu gardes au fond de toi l\'idée qu\'un jour, tu seras libre.'.replace('rattrapé·e', G('rattrapé', 'rattrapée')), 'b']; } },
  { n: 'Économiser pour racheter ta liberté', d: 'Long et incertain', run: () => { if (lim('escl_rachat', 1)) return ['Tu économises déjà, sou après sou.', 'x']; S.p.flags.rachat = (S.p.flags.rachat || 0) + 1;
    if (S.p.flags.rachat >= 6 && chance(.4)) { S.p.colo.st = 'colonise'; fx({ happy: 25 }); return ['Après des années de petits travaux le dimanche et d\'économies cachées, tu as pu racheter ta liberté. Le papier d\'affranchissement tremble entre tes mains.', 'big']; }
    return ['Tu caches chaque pièce gagnée le dimanche. La route est encore longue.', 'n']; } },
  { n: 'Transmettre les chants et les histoires', d: 'Garder vivante la mémoire des tiens', run: () => { if (lim('escl_chants', 1)) return ['Tu as déjà réuni les enfants cette année.', 'x']; fx({ happy: 6 }); return ['Le soir, tu racontes aux enfants les histoires que ta grand-mère te racontait. Personne ne peut vous prendre ça.', 'g']; } }] });
const ABOL = { HT: [1793, 'Sur ordre du commissaire Sonthonax, l\'esclavage est aboli à Saint-Domingue. Tu es libre.'], US: [1865, 'Le 13e amendement abolit l\'esclavage aux États-Unis. Tu es libre. Il faudra encore se battre pour l\'égalité.'],
  BR: [1888, 'La loi d\'Or abolit l\'esclavage au Brésil. Tu es libre, sans terre ni argent, mais libre.'], CU: [1886, 'L\'Espagne abolit l\'esclavage à Cuba. Tu es libre.'], JM: [1834, 'Le Royaume-Uni abolit l\'esclavage dans ses colonies. Tu es libre, après des années d\'« apprentissage » forcé.'] };
function slaveryYear() {
  const p = S.p, y = yearNow(); if (!isEnslaved()) return;
  const s = SLAVE[p.country], ab = ABOL[p.country];
  if (!s || y > s[0]) { p.colo.st = 'colonise'; fx({ happy: 30 }); say(ab ? ab[1] : 'L\'esclavage est aboli. Tu es libre.', 'big', 'Abolition'); p.flags.freed = 1; return; }
  fx({ health: -rnd(1, 4), happy: -rnd(1, 4) });
}

/* ---------- Métiers coloniaux ---------- */
const inColony = () => !!colonyOf(S.p.country);
JOBS.push(
  J('planteur', 'terre', 30000, ['Planteur', 'Planteuse'], { from: 1600, to: 1975, age: 18, wealth: 1, where: () => inColony() && isColon(), whereWhy: 'Réservé aux colons, dans une colonie' }),
  J('admin_colo', 'droit', 36000, L([['Commis des affaires indigènes', 'Commise des affaires indigènes'], 1], [['Administrateur colonial', 'Administratrice coloniale'], 1.8], [['Gouverneur', 'Gouverneure'], 4]), { from: 1830, to: 1975, age: 22, deg: 3, where: () => inColony() && isColon(), whereWhy: 'Réservé aux colons, dans une colonie' }),
  J('missionnaire', 'savoir', 6000, ['Missionnaire', 'Missionnaire'], { from: 1500, to: 1975, age: 20, lit: 1, where: () => inColony() && isColon(), whereWhy: 'Dans une colonie' }),
  J('negociant_colo', 'commerce', 28000, ['Négociant de comptoir', 'Négociante de comptoir'], { from: 1600, to: 1960, age: 18, where: () => inColony(), whereWhy: 'Dans une colonie' }),
  J('tirailleur', 'securite', 7000, L([['Tirailleur', 'Tirailleur'], 1], [['Sergent des tirailleurs', 'Sergent des tirailleurs'], 1.5]), { from: 1857, to: 1962, age: 18, sex: 'M', where: () => inColony() && isColonise() && ['FR'].includes(colonyOf(S.p.country).emp), whereWhy: 'Recrutés parmi les colonisés de l\'Empire français' }),
  J('interprete', 'droit', 12000, ['Interprète', 'Interprète'], { from: 1830, to: 1975, age: 18, lit: 1, where: () => inColony() && isColonise(), whereWhy: 'Dans une colonie' }),
  J('ouvrier_plant', 'terre', 2500, ['Ouvrier de plantation', 'Ouvrière de plantation'], { from: 1830, to: 1975, age: 12, where: () => inColony() && isColonise(), whereWhy: 'Dans une colonie' }),
  J('instit_colo', 'savoir', 9000, ['Instituteur', 'Institutrice'], { from: 1880, to: 1975, age: 19, deg: 2, where: () => inColony() && isColonise(), whereWhy: 'Dans une colonie' })
);

/* ---------- Partir aux colonies, ou rentrer ---------- */
ACTIVITIES.push(
  { id: 'colo_part', cat: 'voyage', ic: 'boat', from: 1500, to: 1975, n: 'Partir aux colonies', d: () => `S'installer dans ${EMPIRES[S.p.country] || 'un empire'}`, w: 'free',
    ok: p => p.age >= 18 && !!EMPIRES[p.country] && !colonyOf(p.country) && Object.keys(COLO).some(cc => { const c = colonyOf(cc); return c && c.emp === p.country; }), why: p => p.age < 18 ? 'Dès 18 ans' : 'Il faut vivre dans un pays qui a des colonies',
    menu: () => Object.keys(COLO).map(cc => colonyOf(cc)).filter(c => c && c.emp === S.p.country && reachable(c.cc)).map(c => ({ n: c.n, d: pick(placeInfo(c.cc).cities), run: () => {
      const city = pick(placeInfo(c.cc).cities), r = moveTo(c.cc, city, 'voyage'); if (S.dead) return r; S.p.colo = { emp: c.emp, st: 'colon' }; if (!S.p.cits.includes(c.emp)) S.p.cits.unshift(c.emp);
      return [`${r[0]} Te voilà parmi les colons (${c.n}). Le climat, la langue, les odeurs : tout est nouveau. On te promet une vie meilleure. Les habitants du pays, eux, ne t'ont rien demandé.`, 'big']; } })) },
  { id: 'colo_retour', cat: 'voyage', ic: 'home', n: 'Rentrer en métropole', d: () => S.p.colo ? `Repartir vers ${countryName(S.p.colo.emp)}` : '', w: 'free',
    ok: p => p.age >= 16 && isColon() && !!colonyOf(p.country), why: () => 'Réservé aux colons',
    run: () => { const emp = S.p.colo.emp, r = moveTo(emp, pick(placeInfo(emp).cities), 'voyage'); if (!S.dead) S.p.colo = null; return [`${r[0]} Tu retrouves ${countryName(emp)}. Tout le monde t'appelle « l'ancien des colonies ».`, 'n']; } }
);

/* ---------- Commerce des comptoirs ---------- */
const GOODS = () => { const y = yearNow(); return [['Épices', 1500, 1820, 'des Indes'], ['Sucre', 1640, 1900, 'des Antilles'], ['Café', 1700, 1950, 'du Brésil et de Java'], ['Thé', 1700, 1950, 'de Ceylan et de Chine'], ['Cacao', 1700, 1950, 'de Côte d\'Ivoire et du Brésil'],
  ['Coton', 1750, 1950, 'd\'Égypte et d\'Amérique'], ['Indigo', 1600, 1880, 'du Bengale'], ['Caoutchouc', 1880, 1950, 'du Congo et d\'Indochine'], ['Arachide', 1840, 1960, 'du Sénégal']].filter(g => y >= g[1] && y <= g[2]); };
ACTIVITIES.push({ id: 'colo_commerce', cat: 'argent', ic: 'boat', from: 1500, to: 1960, n: 'Commerce colonial', d: 'Armer un navire et faire du négoce', w: 'free',
  ok: p => p.age >= 18 && (!!EMPIRES[p.country] || inColony()) && !isEnslaved(), why: () => 'Il faut vivre dans un empire ou une colonie',
  menu: () => GOODS().map(([n, , , from]) => ({ n: `${n} ${from}`, menu: () => [1, 5, 20].map(k => { const c = Math.round(k * 2000 * crimeScale() * C().cost); return { n: `Investir ${fmt(c)}`, run: () => trade(n, c) }; }) })) });
function trade(n, c) {
  const p = S.p, y = yearNow(); if (lim('trade', 2)) return ['Tes navires sont déjà en mer. Attends leur retour.', 'x'];
  const e = pay(c); if (e) return [e, 'x'];
  const note = n === 'Sucre' && y < 1848 && !p.flags.sugarNote ? (p.flags.sugarNote = 1, ' Ce sucre est cultivé par des personnes réduites en esclavage. Une partie de ta fortune repose sur leur malheur.') : n === 'Caoutchouc' && y < 1910 && !p.flags.rubberNote ? (p.flags.rubberNote = 1, ' Au Congo, la récolte du caoutchouc s\'accompagne de violences terribles contre les habitants.') : '';
  if (chance(.12)) return [`Ton navire a sombré dans une tempête. Tout est perdu.${note}`, 'b'];
  if (y < 1830 && chance(.08)) return [`Des pirates ont attaqué ton navire au large des côtes. La cargaison est perdue.${note}`, 'b'];
  const m = Math.round(c * (1.2 + R() * 1.8)); fx({ money: m });
  return [`Ton navire revient chargé de ${n.toLowerCase()}. Tu revends la cargaison ${fmt(m)}.${note}`, 'g'];
}

/* ---------- Résistance et militantisme ---------- */
ACTIVITIES.push({ id: 'colo_milit', cat: 'papiers', ic: 'mic', from: 1830, to: 1975, n: 'Militer pour l\'indépendance', d: () => `Engagement : ${S.p.indep || 0}/100`, w: 'free',
  ok: p => p.age >= 16 && isColonise() && !isEnslaved() && !!colonyOf(p.country), why: () => 'Réservé aux colonisés, dans une colonie',
  menu: () => { const y = yearNow(), col = colonyOf(S.p.country), war = col && col.to - y <= 8; const L = [
    { n: y >= 1900 ? 'Écrire dans un journal clandestin' : 'Faire circuler des tracts', run: () => milit(6, .1, 'Tes articles circulent de main en main. On commence à connaître ta plume, y compris à la police.') },
    { n: 'Organiser une manifestation', run: () => milit(10, .25, 'Des milliers de personnes défilent derrière toi. La police charge, mais la foule revient le lendemain.') },
    { n: 'Rejoindre le mouvement national', run: () => milit(8, .12, 'Tu rejoins le mouvement. Réunions dans des arrière-salles, mots de passe, et l\'espoir qui grandit.') }];
    if (war) L.push({ n: 'Rejoindre la lutte armée', danger: 1, run: () => { if (chance(.12)) { die('dans la lutte pour l\'indépendance de ton pays.'); return ['…', 'x']; } return milit(15, .2, 'Tu rejoins les combattants. La vie dans le maquis est dure, la cause plus forte que la peur.'); } });
    return L; } });
function milit(g, risk, t) {
  const p = S.p; if (lim('milit', 2)) return ['Tu dois te faire discret·ète quelque temps.'.replace('discret·ète', G('discret', 'discrète')), 'x'];
  p.indep = Math.min(100, (p.indep || 0) + g); p.fame = clamp((p.fame || 0) + 2);
  if (chance(risk)) { arrest(rnd(1, 4), 'Arrêté·e pour activités nationalistes.'.replace('Arrêté·e', G('Arrêté', 'Arrêtée'))); return [`${t} Mais la police coloniale t'a arrêté${G('', 'e')}.`, 'b']; }
  return [t, 'g'];
}

/* ---------- Révoltes, guerres et indépendances ---------- */
const COLO_HIST = {
  ht1791: { y: 1791, cc: 'HT', t: 'Dans la nuit du 22 août, au Bois-Caïman, les esclaves de la plaine du Nord se soulèvent. L\'île entière s\'embrase. C\'est le début de la révolution haïtienne.' },
  in1857: { y: 1857, cc: 'IN', t: 'Les cipayes, soldats indiens de la Compagnie, se révoltent à Meerut. La révolte gagne tout le nord de l\'Inde. La répression britannique est impitoyable.' },
  dz1871: { y: 1871, cc: 'DZ', t: 'En Kabylie, le cheikh El Mokrani lève l\'insurrection contre la colonisation. La répression est terrible et les terres des tribus sont confisquées.' },
  cd1904: { y: 1904, cc: 'CD', t: 'Le rapport Casement révèle au monde les atrocités commises au Congo pour la récolte du caoutchouc : mains coupées, villages brûlés. Le scandale est mondial.' },
  na1904: { y: 1904, cc: 'NA', t: 'Les Herero et les Nama se soulèvent contre la colonisation allemande. La répression tourne au génocide.' },
  in1930: { y: 1930, cc: 'IN', t: 'Gandhi entame la marche du sel : 390 kilomètres à pied pour défier le monopole britannique. Des milliers de personnes le suivent.' },
  vn1930: { y: 1930, cc: 'VN', t: 'Mutinerie de Yên Bái : des soldats vietnamiens se révoltent contre l\'occupation française. Le mouvement nationaliste est durement réprimé.' },
  dz1945: { y: 1945, cc: 'DZ', t: 'Le 8 mai, jour de la victoire en Europe, des manifestations à Sétif et Guelma sont réprimées dans le sang. Des milliers de morts.' },
  mg1947: { y: 1947, cc: 'MG', t: 'L\'insurrection malgache éclate contre la France. La répression fait des dizaines de milliers de morts.' },
  in1947: { y: 1947, cc: 'IN', t: 'L\'Inde devient indépendante, mais la partition avec le Pakistan jette des millions de personnes sur les routes, dans la violence.' },
  ke1952: { y: 1952, cc: 'KE', t: 'Le soulèvement des Mau Mau éclate contre la colonisation britannique. Des milliers de Kényans sont internés dans des camps.' },
  dz1954: { y: 1954, cc: 'DZ', t: 'Toussaint rouge : le FLN lance l\'insurrection. La guerre d\'Algérie commence.' },
  ao1961: { y: 1961, cc: 'AO', t: 'Le soulèvement de Luanda marque le début de la guerre d\'indépendance angolaise contre le Portugal.' }
};
ev({ id: 'colo_hist', title: 'L\'Histoire en marche', keep: true,
  t: (s, c) => COLO_HIST[c.k] ? COLO_HIST[c.k].t : '',
  c: [
    [() => isColon() ? 'Rester à l\'écart' : 'Te joindre au mouvement', (s, c) => { if (isColon()) { fx({ happy: -5 }); return ['Tu restes chez toi, volets clos. Le monde que tu connaissais est en train de changer.', 'n']; }
      if (isEnslaved() && c.k === 'ht1791') { if (chance(.25)) { die('dans les combats de la révolution de Saint-Domingue, en combattant pour ta liberté.'); return ['…', 'x']; } S.p.colo.st = 'colonise'; S.p.flags.freed = 1; fx({ happy: 20 }); return ['Tu rejoins les insurgés. Tu ne seras plus jamais esclave. Tu combats pour que plus personne ne le soit.', 'big']; }
      S.p.indep = Math.min(100, (S.p.indep || 0) + 15); if (chance(.15)) { arrest(rnd(1, 3), 'Arrêté·e lors de la répression.'.replace('Arrêté·e', G('Arrêté', 'Arrêtée'))); return ['Tu as été pris·e dans la répression.'.replace('pris·e', G('pris', 'prise')), 'b']; } return ['Tu rejoins le mouvement. Tu as peur, mais tu sais pourquoi tu te bats.', 'g']; }],
    [() => isColon() ? 'Cacher des voisins menacés' : 'Protéger ta famille', (s, c) => { fx({ happy: 3 }); return [isColon() ? 'Tu caches chez toi des voisins menacés par la répression. Certains, dans ta communauté, ne te le pardonneront pas.' : 'Tu mets ta famille à l\'abri, loin de la ville. Vous attendez, en espérant des jours meilleurs.', 'n']; }]
  ] });
ev({ id: 'colo_indep', title: 'L\'indépendance', keep: true,
  t: (s, c) => `C'est l'indépendance : ${countryName(c.cc)} est désormais un pays libre. ${isColon() ? 'Pour les colons, tout bascule : rester dans un pays qui n\'est plus le leur, ou partir.' : 'Dans les rues, les gens pleurent, chantent et dansent. Le drapeau national est hissé pour la première fois.'}`,
  c: [
    [() => isColon() ? 'Rester dans le pays' : 'Célébrer dans la rue', (s, c) => { if (isColon()) { s.p.colo = { emp: s.p.colo.emp, st: 'reste' }; fx({ happy: -5 }); return ['Tu restes. Tu deviens un étranger dans le pays où tu es né·e, ou dans celui que tu as choisi. Certains te regardent de travers, d\'autres te tendent la main.'.replace('né·e', G('né', 'née')), 'n']; }
      fx({ happy: 25 }); const hero = (s.p.indep || 0) >= 60; s.p.colo = null; if (hero) { s.p.fame = clamp((s.p.fame || 0) + 40); s.p.flags.indepHero = 1; return [`Ton nom est cité dans les discours : tu fais partie de ${G('ceux', 'celles')} qui ont arraché l'indépendance. Les enfants apprendront ton nom à l'école.`, 'big']; }
      return ['Tu danses toute la nuit avec des inconnus. Ton pays t\'appartient enfin.', 'big']; }],
    [() => isColon() ? 'Partir, une valise à la main' : 'Retrouver ta famille', (s, c) => { if (isColon()) { const emp = s.p.colo.emp; s.p.money = Math.round(s.p.money * .4); s.p.assets = s.p.assets.filter(a => !['home', 'land'].includes(a.k)); moveTo(emp, pick(placeInfo(emp).cities), 'voyage'); s.p.colo = null; s.p.flags.rapatrie = 1; fx({ happy: -15 }); return [`Tu pars avec ce que tu peux porter. Ta maison, ta terre, tes souvenirs restent là-bas. En ${countryName(emp)}, on t'appelle « rapatrié${G('', 'e')} », et tout est à reconstruire.`, 'b']; }
      fx({ happy: 15 }); s.p.colo = null; return ['Toute la famille se retrouve autour d\'un grand repas. Les anciens racontent ce qu\'ils ont vécu. Les plus jeunes écoutent.', 'g']; }]
  ] });
function coloYear() {
  const p = S.p, y = yearNow(); if (!p || S.dead) return;
  slaveryYear();
  for (const k in COLO_HIST) { const h = COLO_HIST[k]; if (h.y === y && h.cc === p.country && !p.flags['ch' + k] && p.age >= 10) { p.flags['ch' + k] = 1; queue('colo_hist', { k }); return; } }
  const prev = colonyOf(p.country, y - 1), now = colonyOf(p.country, y);
  if (prev && !now && p.colo && p.age >= 6) { if (COLO_END[p.country]) { const e = COLO_END[p.country]; if (e[1] && !p.cits.includes(e[1])) p.cits.push(e[1]); p.colo = null; say(e[0], 'big', 'Histoire'); return; } queue('colo_indep', { cc: p.country }); return; }
  if (prev && now && prev.emp !== now.emp) say(`Ton territoire change de maître : ${prev.n} devient ${now.n}.`, 'n', 'Colonies');
  if (p.colo && isColonise() && !isEnslaved() && now && chance(.06)) queue('colo_discri');
}
crimeYear = (orig => () => { orig(); coloYear(); })(crimeYear);
ev({ id: 'colo_discri', title: 'Deux poids, deux mesures', keep: true,
  t: () => yearNow() < 1850 ? pick(['À l\'église, on te relègue au fond, derrière les familles de colons.', 'Le juge donne raison au colon sans même écouter ta version.', 'On t\'interdit d\'entrer dans le quartier des colons après la tombée de la nuit.']) : pick(['À la poste, un employé colon te fait attendre pendant qu\'il sert tous les colons arrivés après toi.', 'Tu postules à un emploi. On te répond que le poste est « réservé aux Européens ».', yearNow() >= 1880 ? 'Dans le tramway, un contrôleur t\'ordonne de céder ta place.' : 'Le juge donne raison au colon sans même écouter ta version.', 'À l\'école, on t\'apprend que tes « ancêtres » sont des gens que ta famille n\'a jamais connus.']),
  c: [['Garder la tête haute', () => { fx({ happy: -3 }); S.p.indep = Math.min(100, (S.p.indep || 0) + 3); return ['Tu ne dis rien, mais tu n\'oublies rien. Cette colère, un jour, servira.', 'n']; }],
    ['Protester', () => { if (chance(.3)) { fx({ health: -5 }); return ['On t\'a fait payer ton audace. Mais des témoins ont vu, et l\'histoire circule dans le quartier.', 'b']; } S.p.indep = Math.min(100, (S.p.indep || 0) + 5); return ['Tu protestes, calmement mais fermement. L\'employé recule, surpris. Ce n\'est qu\'une petite victoire, mais elle compte.', 'g']; }]] });

/* ---------- Trophées ---------- */
CHALLENGES.push(
  { cat: 'Monde', id: 'colon', n: 'Aux colonies', d: 'Partir s\'installer dans une colonie', ok: p => isColon() },
  { cat: 'Monde', id: 'liberte', n: 'Libre', d: 'Conquérir ta liberté', ok: p => !!p.flags.freed || !!p.flags.marron },
  { cat: 'Monde', id: 'indepHero', n: 'Père ou mère de l\'indépendance', d: 'Mener ton pays à l\'indépendance', ok: p => !!p.flags.indepHero },
  { cat: 'Monde', id: 'rapatrie', n: 'La valise', d: 'Être rapatrié·e après une indépendance', ok: p => !!p.flags.rapatrie }
);

/* un enfant hérite de la condition de ses parents */
continueAs = (orig => (kid, god) => { const st = S.p.colo && S.p.colo.st; COLO_HINT = st && st !== 'reste' ? st : null; try { return orig(kid, god); } finally { COLO_HINT = null; } })(continueAs);
