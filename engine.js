/* ===== GALÈRE v3 — moteur (1/2) : état, naissance, temps qui passe ===== */
'use strict';
const VERSION = '6.26';
const R = Math.random;
const rnd = (a, b) => Math.floor(R() * (b - a + 1)) + a;
const pick = a => a[Math.floor(R() * a.length)];
const chance = p => R() < p;
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, Math.round(v)));
const uid = () => R().toString(36).slice(2, 9);
const FEM_CUR = { livres: 1, couronnes: 1, roupies: 1, drachmes: 1, pesetas: 1, lires: 1, guldens: 1, lei: 1 };
function fmt(n, cc) {
  const c = curAt(yearNow(), cc); let v = (n || 0) * c.f;
  const neg = v < 0; v = Math.abs(v);
  const sym = !!c.sym, euroStyle = c.sym === '€';
  const word = x => (x < 2 ? c.u.replace(/s$/, '') : c.u);
  let out;
  if (v >= 1e6) { const m = v / 1e6, t = m >= 10 ? Math.round(m).toLocaleString('fr-FR') : m.toFixed(1).replace('.', ',').replace(',0', ''); out = euroStyle ? `${t} M€` : /^[aeiouyéèêh]/i.test(c.u) ? `${t} million${m >= 2 ? 's' : ''} d'${c.u}` : `${t} million${m >= 2 ? 's' : ''} de ${c.u}`; }
  else if (v >= 1e5 && euroStyle) out = `${Math.round(v / 1e3)} k€`;
  else if (v >= 10 || v === 0) out = `${Math.round(v).toLocaleString('fr-FR')} ${sym ? c.sym : word(v)}`;
  else if (v >= 1) out = `${v.toFixed(1).replace('.', ',').replace(',0', '')} ${sym ? c.sym : word(v)}`;
  else out = sym ? `moins d'un ${word(1)}` : `moins d'${FEM_CUR[c.u] ? 'une' : 'un'} ${c.u.replace(/s$/, '')}`;
  return (neg ? '−' : '') + out;
}
function dur(m) {
  const y = Math.floor(m / 12), r = m % 12;
  const a = y ? `${y} an${y > 1 ? 's' : ''}` : '', b = r ? `${r} mois` : '';
  return a && b ? `${a} et ${b}` : a || b || '0 mois';
}

let S = null, FX = [], FXS = 1;
const SAVE_KEY = 'galere-v1', SEEN_KEY = 'galere-seen';
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const G = (m, f) => S.p.gender === 'F' ? f : m;
const ag = (x, m, f) => x.gender === 'F' ? f : m;
const EDU_RANK = { aucun: 0, cep: 1, brevet: 1, cap: 2, bac: 2, licence: 3, master: 4, commerce: 4, medecine: 5 };
const EDU_NAME = { aucun: 'Aucun diplôme', cep: 'Certificat d\'études', brevet: 'Brevet', cap: 'CAP', bac: 'Bac', licence: 'Licence', master: 'Master', commerce: 'École de commerce', medecine: 'Doctorat de médecine' };
function eduName(d, y = yearNow()) {
  if (d === 'aucun') return S && S.p.lit ? (y < 1882 ? 'Sait lire et écrire' : 'Aucun diplôme') : (y < 1882 ? 'Ne sait ni lire ni écrire' : 'Aucun diplôme');
  if (d === 'brevet') return y < 1987 ? 'BEPC' : 'Brevet';
  if (d === 'master') return y < 2002 ? 'Maîtrise' : 'Master';
  if (d === 'cap' && y < 1911) return 'Apprentissage achevé';
  if (d === 'licence' && y < 1808) return 'Licence (université)';
  return EDU_NAME[d] || d;
}
const LIVING = { parents: 0, loc: 11000, van: 2500, own: 5000 };
const C = () => econOf(S.p.country);
const monthly = () => S && S.cfg.step === 'month';
const hid = k => (S && S.p.hid && S.p.hid[k] != null ? S.p.hid[k] : 50);
const luck = () => (hid('luck') - 50) / 100;

function fx(o) {
  const p = S.p;
  for (const k in o) {
    let d = Math.round(o[k]); if (!d) continue;
    if (k === 'money') { p.money += d; if (d > 0 && S.acc) S.acc.inc += d; FX.push([k, d]); continue; }
    if (k === 'dirty') { p.dirty = (p.dirty || 0) + d; FX.push([k, d]); continue; }
    if (FXS !== 1) d = Math.sign(d) * Math.max(1, Math.round(Math.abs(d) * FXS));
    const b = p.st[k]; p.st[k] = clamp(b + d);
    if (p.st[k] !== b) FX.push([k, p.st[k] - b]);
  }
}
function say(t, tone = 'n', tag) {
  const line = [t, tone, tag || ''];
  if (monthly()) line.push(monthName());
  S.log[S.log.length - 1].l.push(line);
}
function yrCount(k) { S.yr[k] = (S.yr[k] || 0) + 1; return S.yr[k]; }
function lim(k, n) { return yrCount(k) > (monthly() ? Math.max(1, Math.ceil(n / 3)) : n); }

function addRel(o) {
  const r = Object.assign({ id: uid(), alive: true, rel: 60, yrs: 0, cit: S.p.country }, o);
  if (!r.look && r.type !== 'pet') r.look = genLook(r.gender, o.from);
  delete r.from; r.rel = clamp(r.rel); S.p.rels.push(r); return r;
}
function npc(gender, a, b, last, country) {
  gender = gender || pick(['M', 'F']);
  const cc = country || S.p.country, N = namesFor(cc);
  let l = last || pick(N.l); if (gender === 'F') l = femLast(N, l);
  return { gender, first: pick(gender === 'F' ? N.f : N.m), last: l, age: rnd(a, Math.max(a, b)), cit: cc };
}
function rels(type) { return S.p.rels.filter(r => r.alive && (!type || type.split('|').includes(r.type))); }
function partner() { return rels('lover|spouse')[0] || null; }
function roleLabel(r) {
  const m = { parent: ag(r, 'Père', 'Mère'), sib: ag(r, 'Frère', 'Sœur'), friend: ag(r, 'Pote', 'Copine'), lover: ag(r, 'Copain', 'Copine'), spouse: ag(r, 'Mari', 'Femme'), ex: 'Ex', kid: ag(r, 'Fils', 'Fille'), pet: r.species || 'Animal',
    gp: ag(r, 'Grand-père', 'Grand-mère'), au: ag(r, 'Oncle', 'Tante'), cousin: ag(r, 'Cousin', 'Cousine'), inlaw: ag(r, 'Beau-père', 'Belle-mère') };
  return m[r.type] || '';
}
function sideLabel(r) { return r.side === 'père' ? ' · côté paternel' : r.side === 'mère' ? ' · côté maternel' : ''; }
function ownsHome() { return S.p.assets.some(a => a.k === 'home' && a.main); }
function netWorth() { return S.p.money + (S.p.dirty || 0) + S.p.assets.reduce((t, a) => t + a.value - (a.loan || 0), 0) + coWorth(); }

/* ---------- Naissance ---------- */
const PJ_ERA = {
  prehist: [[['cueilleur', 'cueilleuse'], ['chasseur', 'chasseuse']], [['tailleur de silex', 'tailleuse de silex'], ['pisteur', 'pisteuse']], [['chaman', 'chamane']], [['chef du clan', 'cheffe du clan']]],
  antiq: [[['paysan', 'paysanne'], ['affranchi', 'affranchie']], [['potier', 'potière'], ['forgeron', 'tisserande']], [['marchand de vin', 'marchande de vin']], [['décurion de la cité', 'riche propriétaire']]],
  moyen: [[['serf', 'serve'], ['journalier', 'journalière']], [['meunier', 'meunière'], ['tisserand', 'tisserande']], [['marchand drapier', 'marchande drapière']], [['seigneur du coin', 'dame du château']]],
  ancien: [[['journalier', 'journalière'], ['domestique', 'servante']], [['cordonnier', 'lingère'], ['laboureur', 'laboureuse']], [['notaire', 'marchande'], ['marchand', 'bourgeoise']], [['comte', 'comtesse'], ['fermier général', 'marquise']]],
  xix: [[['ouvrier d\'usine', 'ouvrière d\'usine'], ['chiffonnier', 'blanchisseuse']], [['cheminot', 'couturière'], ['instituteur', 'institutrice']], [['médecin', 'rentière'], ['notaire', 'bourgeoise']], [['banquier', 'grande bourgeoise'], ['industriel', 'héritière']]],
  xx: [[['ouvrier', 'ouvrière'], ['mineur', 'femme de ménage']], [['facteur', 'dactylo'], ['instituteur', 'institutrice']], [['ingénieur', 'pharmacienne'], ['pharmacien', 'professeure']], [['industriel', 'héritière'], ['député', 'avocate']]],
  modern: [[['au chômage', 'au chômage'], ['intérimaire', 'intérimaire'], ['livreur de colis', 'livreuse de colis'], ['caissier de nuit', 'caissière de nuit']], [['facteur', 'factrice'], ['aide-soignant', 'aide-soignante'], ['chauffeur de bus', 'secrétaire médicale'], ['prof de techno', 'prof de techno']],
    [['pharmacien', 'pharmacienne'], ['cadre dans les télécoms', 'cadre dans les télécoms'], ['agent immobilier', 'dentiste'], ['ingénieur', 'ingénieure']], [['chirurgien esthétique', 'chirurgienne esthétique'], ['PDG d\'une start-up', 'PDG d\'une start-up'], ['député', 'avocate d\'affaires']]]
};
const WEALTH_ERA = {
  prehist: ['le clan manque de tout', 'le clan mange à sa faim, en général', 'ta famille possède les meilleurs silex de la vallée', 'ton père est le chef du clan'],
  antiq: ['misérables, on mange de la bouillie', 'modestes artisans', 'riches, avec une villa et des mosaïques', 'notables de la cité, avec des thermes privés'],
  moyen: ['serfs attachés à la terre du seigneur', 'artisans du bourg', 'riches marchands', 'famille noble avec château et blason'],
  ancien: ['journaliers sans le sou', 'artisans', 'bourgeois aisés', 'noblesse avec particule et perruques'],
  xix: ['ouvriers misérables', 'petits commerçants', 'bourgeois avec bonne à tout faire', 'grande bourgeoisie, avec domestiques et calèche'],
  xx: ['ouvriers qui comptent chaque sou', 'classe moyenne', 'notables du coin', 'grande famille industrielle'],
  modern: ['fauchés, les fins de mois commencent le 3', 'classe moyenne qui fait semblant', 'plutôt aisés, il y a une Nespresso', 'blindés, il y a un majordome nommé Bertrand']
};
function eraBucket(y = yearNow()) { const id = eraOf(y).id; return id === 'prehist' || id === 'antiq' || id === 'moyen' ? id : y < 1789 ? 'ancien' : y < 1914 ? 'xix' : y < 1960 ? 'xx' : 'modern'; }
function parentJob(w, g) { const L = PJ_ERA[eraBucket()][w]; const j = pick(L); return g === 'F' ? j[1] : j[0]; }
function newLife(o = {}) {
  const year = o.year != null ? o.year : 2026;
  S = { v: 3, cfg: o.cfg || { step: 'year' }, p: null, log: [], queue: [], yr: {}, dead: null, shop: null, date: { y: year, m: o.month != null ? o.month : rnd(0, 11) }, acc: { inc: 0, out: 0 }, hist: {} };
  const country = o.country || 'FR', K = COUNTRIES[country], N = namesFor(country, year), PL = placeInfo(country, year);
  const gender = o.gender || pick(['M', 'F']);
  let last = o.last || pick(N.l); if (!o.last && gender === 'F') last = femLast(N, last);
  const first = o.first || pick(gender === 'F' ? N.f : N.m);
  const fp = country === 'FR' && FR_ON(year) ? (o.city ? { n: o.city, d: o.dep || null } : frPick(year, o.reg || null, o.dep || null)) : null;
  const city = fp ? fp.n : o.city || pick(PL.cities);
  const wealth = o.wealth != null ? o.wealth : pick([0, 1, 1, 1, 2, 2, 3]);
  const H = Object.assign({ disc: rnd(10, 90), luck: rnd(10, 90), genes: rnd(15, 95), fert: rnd(20, 95), charm: rnd(10, 90), will: rnd(10, 90) }, o.hid || {});
  const openSp = typeof SP !== 'undefined' ? Object.keys(SP).filter(id => spAllowed(id, year + 8, gender, country)) : [];
  if (o.gift === undefined) o.gift = openSp.length && chance(.35) ? pick(openSp) : null;
  const p = S.p = {
    first, last, gender, age: o.age || 0, month: 0, country, city, cits: o.cits || [country], langs: o.langs || [K.lang], wealth,
    st: o.st || { happy: rnd(60, 95), health: rnd(75, 100), smarts: rnd(10, 92), looks: rnd(8, 92) },
    money: o.money || 0, dirty: 0, degree: o.degree || 'aucun', lit: !!o.lit, school: null, job: null, side: null, retired: false, pension: 0,
    prison: 0, jailInfo: null, record: 0, recordList: [], sursis: null, bracelet: 0, sick: null, home: o.home || 'parents', assets: [], rels: [], flags: {},
    addict: 0, crimes: 0, earned: 0, lovers: 0, gen: o.gen || 1, pref: null, look: null, ath: o.ath != null ? o.ath : rnd(5, 95), gift: o.gift || null, hid: H, skills: {}, pot: {},
    sport: null, crim: null, gang: null, deal: null, mil: null, visa: null, permit: null, preg: null, resYears: 0, fame: 0, lived: [country], god: !!o.god,
    dep: fp ? fp.d : null, depOf: fp && fp.d ? city : null
  };
  S.log.push({ a: p.age, y: year, l: [] });
  if (o.parents) {
    o.parents.forEach(x => addRel(x));
    p.look = o.look || genLook(gender, o.parents.map(x => x.look));
    say(`Nouvelle génération : tu reprends le flambeau en tant que ${first} ${last}, ${p.age} an${p.age > 1 ? 's' : ''}.`, 'big');
    if (o.money) say(`Héritage touché : ${fmt(o.money)}. Le deuil, ça a du bon.`, 'g');
    const sc0 = enrollByAge(p, year); if (sc0) { p.school = sc0; if (p.age >= 7) p.lit = true; }
    return S;
  }
  let dad, mom;
  if (o.fam) {
    dad = addRel(Object.assign({}, o.fam.dad));
    mom = addRel(Object.assign({}, o.fam.mom));
  } else {
    const minA = [17, 18, 22, 25][wealth] || 17, momAge0 = rnd(minA, 40), dadAge0 = clamp(momAge0 + rnd(-3, 9), minA, 60);
    const tone = o.look ? o.look.skin : rnd(0, 5);
    dad = addRel(Object.assign(npc('M', dadAge0, dadAge0, last.replace(/a$/, N.roman ? 'us' : 'a')), { type: 'parent', rel: rnd(40, 90), job: parentJob(wealth, 'M'), look: genLook('M', null, clamp(tone + rnd(-1, 1), 0, 5)) }));
    mom = addRel(Object.assign(npc('F', momAge0, momAge0), { type: 'parent', rel: rnd(45, 95), job: parentJob(wealth, 'F'), look: genLook('F', null, tone) }));
  }
  const dadAge = dad.age, momAge = mom.age;
  p.look = o.look || genLook(gender, [dad.look, mom.look]);
  if (o.fam) o.fam.sibs.forEach(s => addRel(Object.assign({}, s)));
  else for (let i = o.sibs != null ? o.sibs : pick([0, 1, 1, 2, ...(year < 1950 ? [3, 4, 5] : [])]); i > 0; i--) addRel(Object.assign(npc(null, 1, 11, dad.last), { type: 'sib', rel: rnd(25, 80), from: [dad.look, mom.look] }));
  if (!o.parents) {
    S.birthSeed = o.fam ? { o: Object.assign({}, o), fam: o.fam } : { o: { gender, first, last, country, city, dep: fp ? fp.d : (o.dep || null), reg: o.reg || null, year, month: S.date.m, wealth, st: Object.assign({}, p.st), hid: Object.assign({}, H), ath: p.ath, gift: p.gift, look: Object.assign({}, p.look), royal: !!o.royal, noble: !!o.noble && !o.royal, god: !!o.god, cfg: o.cfg },
      fam: { dad: JSON.parse(JSON.stringify(dad)), mom: JSON.parse(JSON.stringify(mom)), sibs: S.p.rels.filter(r => r.type === 'sib').map(r => JSON.parse(JSON.stringify(r))) } };
  }
  if (o.royal && royalBirth(o)) return S;
  const nb = nobleBirth(o, dad, mom), last2 = S.p.last;
  const where = year < -3000 ? `quelque part dans les environs ${deArt(city)}, ${yearLabel(year)}` : `${aArt(city)} (${PL.n}), en ${yearLabel(year)}`;
  say(`Tu es ${G('né', 'née')} ${where}${/\.$/.test(where) ? '' : '.'} Tu t'appelles ${first} ${last2}.${year < -3000 ? ' Personne ne sait écrire, donc ça restera entre vous.' : ' Personne ne t\'a demandé ton avis.'}`, 'big');
  say(`Ta mère, ${mom.first} (${momAge} ans), est ${mom.job}. Ton père, ${dad.first} (${dadAge} ans), est ${dad.job}.`);
  say(`Situation familiale : ${(nb && nobleWealthTxt(wealth, year)) || WEALTH_ERA[eraBucket()][wealth]}.`);
  if (nb) say(nb, 'g', 'Noblesse');
  say(pick(birthLines()));
  return S;
}

/* ---------- Le temps qui passe ---------- */
function advance() {
  if (!S || S.dead) return;
  S.yr = {}; S.shop = null;
  if (monthly()) monthTick(true);
  else { const n = 12 - S.p.month; for (let i = 0; i < n && !S.dead; i++) monthTick(false); if (!S.dead) randomEvents(); }
  save();
}
function monthTick(live) {
  const p = S.p;
  if (++S.date.m > 11) { S.date.m = 0; S.date.y++; if (S.date.y === 0) S.date.y = 1; }
  p.month++;
  monthMoney();
  historyTick(); if (S.dead) return;
  if (typeof warTick === 'function') { warTick(); if (S.dead) return; }
  if (p.month === 1 && p.visa && !p.visa.done && --p.visa.m <= 0) { p.visa.done = 1; queue('visa_result'); }
  if (p.month === 1 && p.permit && p.permit.m != null && p.permit.m > 0 && --p.permit.m === 0) queue('permit_end');
  sportMonth();
  if (p.month >= 12) { p.month = 0; yearStart(); return; }
  if (live && !S.dead) {
    if (chance(.13)) randomEvents(1);
    else if (chance(.08) && p.age >= 4 && !p.prison) { const f = monthFlavor(); if (f) say(f); }
  }
}
function monthMoney() {
  const p = S.p, K = C(), Lm = livingMult(); let inc = 0, out = 0;
  if (p.prison === 0) {
    if (p.mil) inc += 1500 / 12;
    else {
      if (p.job && !p.job.paused) { const v = p.job.salary * nobleTax(K.tax) / 12; inc += v; p.earned += v; }
      if (p.side) { const v = p.side.salary * K.tax / 12; inc += v; p.earned += v; }
      if (p.school?.kind === 'alternance') inc += 9000 * K.sal / 12;
    }
    const si = sportIncome() / 12; if (si) { inc += si; if (si > 0) p.earned += si; }
    const pi = powerIncome() / 12; if (pi) { inc += pi; p.earned += pi; }
    if (p.school && SUP[p.school.kind]) out += SUP[p.school.kind].cost * K.cost / 12;
    if (p.retired) inc += p.pension / 12;
    if (p.age >= 18 && !p.mil) out += (LIVING[ownsHome() ? 'own' : p.home] || 0) * K.cost * Lm / 12;
    const yk = S.date.y, kidMax = yk < 1914 ? 12 : yk < 1960 ? 15 : 18;
    out += rels('kid').filter(k => k.age < kidMax).length * 3500 * (yk < 1900 ? .5 : 1) * K.cost * Lm / 12;
    const sp = rels('spouse')[0]; if (sp && sp.age >= 16 && sp.age < 65 && p.age >= 16 && Lm > 0) inc += 7000 * K.sal * Math.max(.35, Lm) / 12;
    if (p.age >= 10 && p.age < 18 && p.home === 'parents' && Lm > .5) inc += rnd(0, 12) * (p.wealth + 1);
    if (p.flags.lifestyle) out += p.flags.lifestyle / 12;
  } else if (p.jailInfo?.work) inc += 80;
  if (p.gang) p.dirty += gangCut() / 12;
  out += assetsMonth();
  p.money += Math.round(inc - out); S.acc.inc += inc; S.acc.out += out;
  if (p.money < 0 && p.dirty > 0) { const x = Math.min(p.dirty, -p.money); p.dirty -= x; p.money += x; }
}
function yearStart() {
  const p = S.p, st = p.st, L = lifeAt();
  p.age++;
  S.log.push({ a: p.age, y: S.date.y, l: [] });
  if (p.age >= 19 && S.acc.out > S.acc.inc + 1000) say(`Bilan de l'an passé : ${fmt(S.acc.inc)} de rentrées pour ${fmt(S.acc.out)} de dépenses.`, 'b', 'Argent');
  S.acc = { inc: 0, out: 0 };
  for (const r of p.rels) {
    if (!r.alive) continue;
    r.age++; r.yrs++;
    relLifeTick(r);
    if (['friend', 'sib', 'parent', 'ex'].includes(r.type)) r.rel = clamp(r.rel - rnd(0, 3));
    const ro = relLife(r, L) - 17;
    const dp = r.type === 'pet' ? (typeof petDeath === 'function' ? petDeath(r) : r.age > 9 ? (r.age - 8) * 0.07 : 0.01) : r.age > ro ? Math.pow((r.age - ro + 3) / 45, 3) * 0.55 : (r.age < 5 ? L.child * .6 : L.acc * .5);
    if (chance(dp)) relDies(r);
  }
  const a = p.age, o = L.old, t1 = Math.max(18, o - 50), t2 = Math.max(25, o - 30), t3 = Math.max(30, o - 10), t4 = o + 5;
  let dh = a < t1 ? rnd(0, 3) : a < t2 ? rnd(-2, 2) : a < t3 ? rnd(-3, 1) : a < t4 ? rnd(-5, 1) : rnd(-7, 0);
  dh += Math.round((hid('genes') - 50) / 40);
  st.health = clamp(st.health + dh);
  if (a > 35 && chance(.5)) st.looks = clamp(st.looks - rnd(0, 2));
  if (a < 20) st.smarts = clamp(st.smarts + rnd(0, 2));
  st.happy = clamp(st.happy + (55 - st.happy) * 0.08 + rnd(-4, 4));
  if (S.date.y >= 1900 && !speaks(p, C()) && a >= 4) { st.happy = clamp(st.happy - 2); if (chance(.25)) { p.langs.push(C().lang); say(`À force de vivre ici, tu parles enfin ${LANG_NAME[C().lang]}. Avec un accent terrible.`, 'g', 'Langue'); } }
  if (p.bracelet > 0 && --p.bracelet === 0) say('Fin du bracelet électronique. Tu peux de nouveau rentrer après 20 h.', 'g', 'Justice');
  if (p.preg) birth();
  if (p.prison === 0) { schoolYear(); workYear(); sportYear(); crimeYear(); gangYear(); dealYear(); } else jailYear();
  assetsYear();
  justiceYear();
  if (!S.dead) royalYear();
  if (!S.dead) polYear();
  if (!S.dead) pol2Year();
  if (!S.dead) nobleYear();
  if (!S.dead) oddYear();
  if (!S.dead) coYear();
  if (!S.dead) artYear();
  if (!S.dead) musicYear();
  if (!S.dead) infYear();
  if (!S.dead) famYear();
  if (!S.dead) bourseYear();
  if (!S.dead) etuYear();
  if (!S.dead) cinemaYear();
  if (!S.dead) peintYear();
  if (!S.dead) sculptYear();
  if (!S.dead) theatYear();
  if (!S.dead) danseYear();
  if (!S.dead) litYear();
  if (!S.dead) humYear();
  if (!S.dead) photoYear();
  if (!S.dead) fameYear();
  if (!S.dead) healthYear();
  if (!p.cits.includes(p.country) && p.permit?.long) {
    p.resYears++;
    if (p.resYears >= (natuFast() ? 3 : 5) && !p.flags['natu_' + p.country]) queue('natu');
  }
  sickYear();
  if (typeof callUp === 'function') callUp();
  if (a === retireAge() && p.job && !p.retired) queue('retire');
  if (a <= 5 && chance(L.child * 0.5 * (1.5 - hid('genes') / 100) * (1.2 - hid('luck') / 250) * (p.wealth >= 2 ? 0.6 : 1))) { die(childDeath()); return; }
  checkDeath();
}
const retireAge = (y = yearNow()) => y < 1910 ? 70 : y < 1983 ? 65 : y < 2023 ? 62 : 64;
