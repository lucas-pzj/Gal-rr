/* ===== GALÈRE v3.2 — la France commune par commune, à travers les époques =====
   Classement : 18 régions actuelles (13 en métropole, 5 en outre-mer) + collectivités d'outre-mer, puis départements, puis communes.
   Selon l'année, le jeu affiche le bon découpage : royaumes francs, provinces d'Ancien Régime, départements (avec leurs anciens noms),
   22 anciennes régions (1960-2015), puis les régions actuelles (depuis 2016). Les rattachements à la France sont datés. */

/* Département : [province d'Ancien Régime, année de rattachement au royaume (après 987), ancienne région 1960-2015, royaume franc (476-986)] */
const DEP_META = {
  '01': ['Bresse', 1601, 'Rhône-Alpes', 'Burgondie'], '02': ['Picardie', 0, 'Picardie', 'Neustrie'], '03': ['Bourbonnais', 0, 'Auvergne', 'Aquitaine'],
  '04': ['Provence', 1481, 'Provence-Alpes-Côte d\'Azur', 'Provence'], '05': ['Dauphiné', 1349, 'Provence-Alpes-Côte d\'Azur', 'Burgondie'], '06': ['Provence', 1481, 'Provence-Alpes-Côte d\'Azur', 'Provence'],
  '07': ['Vivarais', 1308, 'Rhône-Alpes', 'Burgondie'], '08': ['Champagne', 0, 'Champagne-Ardenne', 'Austrasie'], '09': ['comté de Foix', 0, 'Midi-Pyrénées', 'Aquitaine'],
  '10': ['Champagne', 0, 'Champagne-Ardenne', 'Burgondie'], '11': ['Languedoc', 0, 'Languedoc-Roussillon', 'Septimanie'], '12': ['Rouergue', 0, 'Midi-Pyrénées', 'Aquitaine'],
  '13': ['Provence', 1481, 'Provence-Alpes-Côte d\'Azur', 'Provence'], '14': ['Normandie', 0, 'Basse-Normandie', 'Neustrie'], '15': ['Auvergne', 0, 'Auvergne', 'Aquitaine'],
  '16': ['Angoumois', 0, 'Poitou-Charentes', 'Aquitaine'], '17': ['Saintonge', 0, 'Poitou-Charentes', 'Aquitaine'], '18': ['Berry', 0, 'Centre', 'Aquitaine'],
  '19': ['Limousin', 0, 'Limousin', 'Aquitaine'], '2A': ['Corse', 1768, 'Corse', 'Corse'], '2B': ['Corse', 1768, 'Corse', 'Corse'],
  '21': ['Bourgogne', 0, 'Bourgogne', 'Burgondie'], '22': ['Bretagne', 0, 'Bretagne', 'Bretagne'], '23': ['Marche', 0, 'Limousin', 'Aquitaine'],
  '24': ['Périgord', 0, 'Aquitaine', 'Aquitaine'], '25': ['Franche-Comté', 1678, 'Franche-Comté', 'Burgondie'], '26': ['Dauphiné', 1349, 'Rhône-Alpes', 'Burgondie'],
  '27': ['Normandie', 0, 'Haute-Normandie', 'Neustrie'], '28': ['Orléanais', 0, 'Centre', 'Neustrie'], '29': ['Bretagne', 0, 'Bretagne', 'Bretagne'],
  '30': ['Languedoc', 0, 'Languedoc-Roussillon', 'Septimanie'], '31': ['Languedoc', 0, 'Midi-Pyrénées', 'Aquitaine'], '32': ['Gascogne', 0, 'Midi-Pyrénées', 'Vasconie'],
  '33': ['Guyenne', 0, 'Aquitaine', 'Aquitaine'], '34': ['Languedoc', 0, 'Languedoc-Roussillon', 'Septimanie'], '35': ['Bretagne', 0, 'Bretagne', 'Bretagne'],
  '36': ['Berry', 0, 'Centre', 'Aquitaine'], '37': ['Touraine', 0, 'Centre', 'Neustrie'], '38': ['Dauphiné', 1349, 'Rhône-Alpes', 'Burgondie'],
  '39': ['Franche-Comté', 1678, 'Franche-Comté', 'Burgondie'], '40': ['Gascogne', 0, 'Aquitaine', 'Vasconie'], '41': ['Orléanais', 0, 'Centre', 'Neustrie'],
  '42': ['Forez', 0, 'Rhône-Alpes', 'Burgondie'], '43': ['Velay', 0, 'Auvergne', 'Aquitaine'], '44': ['Bretagne', 0, 'Pays de la Loire', 'Bretagne'],
  '45': ['Orléanais', 0, 'Centre', 'Neustrie'], '46': ['Quercy', 0, 'Midi-Pyrénées', 'Aquitaine'], '47': ['Guyenne', 0, 'Aquitaine', 'Aquitaine'],
  '48': ['Gévaudan', 0, 'Languedoc-Roussillon', 'Aquitaine'], '49': ['Anjou', 0, 'Pays de la Loire', 'Neustrie'], '50': ['Normandie', 0, 'Basse-Normandie', 'Neustrie'],
  '51': ['Champagne', 0, 'Champagne-Ardenne', 'Austrasie'], '52': ['Champagne', 0, 'Champagne-Ardenne', 'Burgondie'], '53': ['Maine', 0, 'Pays de la Loire', 'Neustrie'],
  '54': ['Lorraine', 1766, 'Lorraine', 'Austrasie'], '55': ['Lorraine', 1766, 'Lorraine', 'Austrasie'], '56': ['Bretagne', 0, 'Bretagne', 'Bretagne'],
  '57': ['Lorraine', 1552, 'Lorraine', 'Austrasie'], '58': ['Nivernais', 0, 'Bourgogne', 'Burgondie'], '59': ['Flandre', 0, 'Nord-Pas-de-Calais', 'Neustrie'],
  '60': ['Picardie', 0, 'Picardie', 'Neustrie'], '61': ['Normandie', 0, 'Basse-Normandie', 'Neustrie'], '62': ['Artois', 0, 'Nord-Pas-de-Calais', 'Neustrie'],
  '63': ['Auvergne', 0, 'Auvergne', 'Aquitaine'], '64': ['Béarn et Pays basque', 1620, 'Aquitaine', 'Vasconie'], '65': ['Bigorre', 0, 'Midi-Pyrénées', 'Vasconie'],
  '66': ['Roussillon', 1659, 'Languedoc-Roussillon', 'Septimanie'], '67': ['Alsace', 1648, 'Alsace', 'Austrasie'], '68': ['Alsace', 1648, 'Alsace', 'Austrasie'],
  '69': ['Lyonnais', 1312, 'Rhône-Alpes', 'Burgondie'], '70': ['Franche-Comté', 1678, 'Franche-Comté', 'Burgondie'], '71': ['Bourgogne', 0, 'Bourgogne', 'Burgondie'],
  '72': ['Maine', 0, 'Pays de la Loire', 'Neustrie'], '73': ['Savoie', 1860, 'Rhône-Alpes', 'Burgondie'], '74': ['Savoie', 1860, 'Rhône-Alpes', 'Burgondie'],
  '75': ['Île-de-France', 0, 'Île-de-France', 'Neustrie'], '76': ['Normandie', 0, 'Haute-Normandie', 'Neustrie'], '77': ['Île-de-France', 0, 'Île-de-France', 'Neustrie'],
  '78': ['Île-de-France', 0, 'Île-de-France', 'Neustrie'], '79': ['Poitou', 0, 'Poitou-Charentes', 'Aquitaine'], '80': ['Picardie', 0, 'Picardie', 'Neustrie'],
  '81': ['Languedoc', 0, 'Midi-Pyrénées', 'Aquitaine'], '82': ['Quercy', 0, 'Midi-Pyrénées', 'Aquitaine'], '83': ['Provence', 1481, 'Provence-Alpes-Côte d\'Azur', 'Provence'],
  '84': ['Comtat Venaissin', 1791, 'Provence-Alpes-Côte d\'Azur', 'Provence'], '85': ['Poitou', 0, 'Pays de la Loire', 'Aquitaine'], '86': ['Poitou', 0, 'Poitou-Charentes', 'Aquitaine'],
  '87': ['Limousin', 0, 'Limousin', 'Aquitaine'], '88': ['Lorraine', 1766, 'Lorraine', 'Austrasie'], '89': ['Bourgogne', 0, 'Bourgogne', 'Burgondie'],
  '90': ['Alsace', 1648, 'Franche-Comté', 'Austrasie'], '91': ['Île-de-France', 0, 'Île-de-France', 'Neustrie'], '92': ['Île-de-France', 0, 'Île-de-France', 'Neustrie'],
  '93': ['Île-de-France', 0, 'Île-de-France', 'Neustrie'], '94': ['Île-de-France', 0, 'Île-de-France', 'Neustrie'], '95': ['Île-de-France', 0, 'Île-de-France', 'Neustrie']
};
/* Périodes hors de France : Alsace-Moselle allemande (1871-1918), Flandre et Artois espagnols (1526 jusqu'aux traités) */
const DEP_GAP = { '67': [1871, 1918], '68': [1871, 1918], '57': [1871, 1918], '59': [1526, 1667], '62': [1526, 1658] };
/* Anciens noms de départements : [jusqu'à l'année (exclue), nom] */
const DEP_OLDNAME = { '76': [[1955, 'Seine-Inférieure']], '44': [[1957, 'Loire-Inférieure']], '64': [[1969, 'Basses-Pyrénées']], '04': [[1970, 'Basses-Alpes']], '17': [[1941, 'Charente-Inférieure']],
  '22': [[1990, 'Côtes-du-Nord']], '75': [[1968, 'Seine']], '92': [[1968, 'Seine']], '93': [[1968, 'Seine']], '94': [[1968, 'Seine']], '78': [[1968, 'Seine-et-Oise']], '91': [[1968, 'Seine-et-Oise']],
  '95': [[1968, 'Seine-et-Oise']], '2A': [[1976, 'Corse']], '2B': [[1976, 'Corse']], '90': [[1871, 'Haut-Rhin']], '54': [[1871, 'Meurthe']], '82': [[1808, 'Lot']], '06': [[1860, 'Var']] };
/* Outre-mer : arrivée possible dans le jeu (après l'abolition de l'esclavage pour les anciennes colonies), et noms d'époque */
const OV_FROM = { '971': 1848, '972': 1848, '973': 1848, '974': 1848, '976': 1848, '975': 1816, '977': 1878, '978': 1848, '986': 1888, '987': 1880, '988': 1853 };
const OV_NAME = { '974': y => y < 1848 ? 'île Bourbon' : y < 1946 ? 'colonie de La Réunion' : 'La Réunion', '971': y => y < 1946 ? 'colonie de la Guadeloupe' : 'Guadeloupe', '972': y => y < 1946 ? 'colonie de la Martinique' : 'Martinique',
  '973': y => y < 1946 ? 'colonie de la Guyane' : 'Guyane', '976': y => y < 1946 ? 'colonie de Mayotte' : 'Mayotte', '987': y => y < 1957 ? 'Établissements français de l\'Océanie' : 'Polynésie française' };
/* Villes fondées, rattachées ou rebaptisées à part */
const COM_FROM = { 'Strasbourg': 1681, 'Mulhouse': 1798, 'Montbéliard': 1793, 'Le Havre': 1517, 'Lorient': 1666, 'Rochefort': 1666, 'Sète': 1666, 'Villeneuve-d\'Ascq': 1970, 'Charleville-Mézières': 1966, 'La Grande-Motte': 1974, 'Menton': 1861, 'Roquebrune-Cap-Martin': 1861 };
const COM_OLDNAME = { 'Sète': [[1928, 'Cette']], 'Boulogne-Billancourt': [[1926, 'Boulogne-sur-Seine']], 'Clermont-Ferrand': [[1630, 'Clermont']], 'Rueil-Malmaison': [[1928, 'Rueil']] };
/* Grandes villes des listes du jeu → commune réelle */
const COM_ALIAS = { 'Clermont': ['63', 'Clermont-Ferrand'], 'Saint-Denis de La Réunion': ['974', 'Saint-Denis'], 'Aix': ['13', 'Aix-en-Provence'], 'Cette': ['34', 'Sète'], 'Boulogne-sur-Seine': ['92', 'Boulogne-Billancourt'], 'Rueil': ['92', 'Rueil-Malmaison'] };

const FR_REGS = FR_REG_RAW.map(([c, n, z]) => ({ c, n, z }));
const FR_DEPS = FR_DEP_RAW.map(([c, n, r]) => ({ c, n, r }));
const FR_DEP = Object.fromEntries(FR_DEPS.map(d => [d.c, d]));
const FR_ON = y => y >= 476;   // avant : lieux d'époque (grottes, oppida, cités gallo-romaines)
const isOv = d => d.length === 3;
const _frList = {};
function frList(d) {
  if (_frList[d]) return _frList[d];
  return (_frList[d] = (FR_COM_RAW[d] || '').split('|').filter(Boolean).map(s => { const [n, p, f] = s.split(','); return { n, p: parseInt(p, 36) || 0, f: f || '' }; }));
}
const eraName = (n, y) => { const L = COM_OLDNAME[n]; if (L) for (const [t, o] of L) if (y < t) return o; return n; };
function depOn(d, y) {
  if (!FR_ON(y)) return false;
  if (isOv(d)) return y >= (OV_FROM[d] || 9999);
  const M = DEP_META[d]; if (!M) return false;
  if ((d === '2A' || d === '2B') && y < 1768) return false;
  if (y >= 987 && y < M[1]) return false;
  const g = DEP_GAP[d]; if (g && y >= g[0] && y <= g[1]) return false;
  return true;
}
function comOn(e, d, y) {
  const f = e.f;
  if (f.includes('n') && y < 2016) return false;
  if (f.includes('d') && y >= 2016) return false;
  if (f.includes('a') && y >= 1971) return false;
  if (f.includes('z') && y < 1860) return false;
  if (COM_FROM[e.n] && y < COM_FROM[e.n]) return false;
  return true;
}
const comW = (e, y) => e.p + (y < 1800 ? 1200 : y < 1900 ? 700 : y < 1960 ? 300 : 0);
function frAvail(d, y = yearNow()) { return depOn(d, y) ? frList(d).filter(e => comOn(e, d, y)) : []; }
const regDeps = (r, y = yearNow()) => FR_DEPS.filter(d => d.r === r && depOn(d.c, y));
const frRegsOn = (y = yearNow()) => FR_REGS.filter(r => regDeps(r.c, y).length);
let _frTot = null;
function frTotals(y) {
  const k = y < 476 ? 0 : y < 987 ? 1 : Math.floor(y);
  if (_frTot && _frTot.k === k) return _frTot;
  const T = { k, d: {} };
  for (const d of FR_DEPS) { if (!depOn(d.c, y)) continue; let t = 0; for (const e of frList(d.c)) if (comOn(e, d.c, y)) t += comW(e, y); if (t) T.d[d.c] = t; }
  return (_frTot = T);
}
/* Tirage d'un lieu de naissance, pondéré par la population (les villages pèsent plus lourd aux époques rurales) */
function frPick(y = yearNow(), reg = null, dep = null) {
  let d = dep;
  if (!d) {
    const T = frTotals(y), ks = Object.keys(T.d).filter(c => !reg || FR_DEP[c].r === reg);
    if (!ks.length) return null;
    let x = R() * ks.reduce((t, c) => t + T.d[c], 0);
    d = ks[ks.length - 1]; for (const c of ks) { x -= T.d[c]; if (x <= 0) { d = c; break; } }
  }
  const L = frAvail(d, y); if (!L.length) return null;
  let x = R() * L.reduce((t, e) => t + comW(e, y), 0), e = L[L.length - 1];
  for (const c of L) { x -= comW(c, y); if (x <= 0) { e = c; break; } }
  return { n: eraName(e.n, y), d };
}
const normTxt = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[-'’]/g, ' ').replace(/\s+/g, ' ').trim();
let _frIdx = null;
function frIndex() {
  if (_frIdx) return _frIdx;
  _frIdx = [];
  for (const d of FR_DEPS) for (const e of frList(d.c)) _frIdx.push({ e, d: d.c, k: normTxt(e.n) });
  return _frIdx;
}
/* Recherche d'une commune (par nom, accents et tirets ignorés), limitée à l'époque, à une région ou un département */
function frSearch(q, y = yearNow(), reg = null, dep = null, max = 12) {
  const k = normTxt(q || ''); if (k.length < 2) return [];
  const out = [];
  for (const x of frIndex()) {
    if (dep && x.d !== dep) continue;
    if (reg && FR_DEP[x.d].r !== reg) continue;
    const i = x.k.indexOf(k); if (i < 0) continue;
    if (!depOn(x.d, y) || !comOn(x.e, x.d, y)) continue;
    out.push({ n: eraName(x.e.n, y), d: x.d, p: x.e.p, s: x.k === k ? 0 : i === 0 ? 1 : x.k.includes(' ' + k) ? 2 : 3 });
  }
  return out.sort((a, b) => a.s - b.s || b.p - a.p).slice(0, max);
}
/* Retrouver le département d'une ville (pour les anciennes sauvegardes et les villes choisies par les événements) */
function frFind(n) {
  const A = COM_ALIAS[n]; if (A) return A[0];
  let best = null;
  for (const x of frIndex()) if (x.e.n === n || eraName(x.e.n, 1500) === n) { if (!best || x.e.p > best.e.p) best = x; }
  return best ? best.d : null;
}
function frDepOf(p = S.p) {
  if (!p || p.country !== 'FR' || !FR_ON(yearNow())) return null;
  if (p.dep && p.depOf === p.city) return p.dep;
  p.dep = frFind(p.city); p.depOf = p.city;
  return p.dep;
}
const depLabel = (d, y = yearNow()) => { if (!d) return ''; if (isOv(d)) return OV_NAME[d] ? OV_NAME[d](y) : FR_DEP[d].n; const L = DEP_OLDNAME[d]; let n = FR_DEP[d].n; if (L) for (const [t, o] of L) if (y < t) { n = o; break; } return n; };
/* Le nom de la « région » à afficher selon l'époque : royaume franc, province, puis anciennes et nouvelles régions */
function regionLabel(d, y = yearNow()) {
  if (!d || !FR_DEP[d]) return '';
  if (isOv(d)) return depLabel(d, y);
  const M = DEP_META[d], g = DEP_GAP[d];
  if (g && y >= g[0] && y <= g[1]) return g[0] === 1871 ? (d === '57' ? 'Lorraine annexée par l\'Empire allemand' : 'Alsace annexée par l\'Empire allemand') : `${M[0]} (Pays-Bas espagnols)`;
  if (y < 987) return M[3];
  if (y < 1960) return M[0];
  if (y < 2016) return y < 1976 && ['75', '77', '78', '91', '92', '93', '94', '95'].includes(d) ? 'Région parisienne' : M[2];
  return FR_REGS.find(r => r.c === FR_DEP[d].r).n;
}
const regionKind = (y = yearNow()) => y < 987 ? 'Royaume franc' : y < 1960 ? 'Province' : 'Région';
/* Ligne de lieu selon l'époque : « Neustrie », « Bretagne », « Seine-Inférieure (Normandie) », « Ille-et-Vilaine (35) · Bretagne » */
function placeLine(p = S.p, y = yearNow()) {
  const d = frDepOf(p); if (!d) return '';
  if (isOv(d)) return depLabel(d, y);
  if (y < 1790) return regionLabel(d, y);
  if (y < 1960) return `${depLabel(d, y)} (${regionLabel(d, y)})`;
  return `${depLabel(d, y)} (${d}) · ${regionLabel(d, y)}`;
}
