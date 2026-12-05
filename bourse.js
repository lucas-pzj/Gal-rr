/* ===== GALÈRE v5.34 — argent & placements : bourse d'actions inventées, bulles & cryptos, épargne & banque, immobilier locatif poussé ===== */
/* Le marché vit dans S.mkt (il appartient au monde, pas au perso : tes héritiers retrouvent les mêmes cours).
   S.mkt = { y, px: {id: cours}, h: {id: [[année, cours], …]}, x: [cryptos du moment générées], last: texte du dernier krach }
   Portefeuille : p.pf = {id: nombre de parts}, p.pfc = {id: prix de revient total}. Banque : p.bank = { liv, mat, debt, rate, usu } */

/* [id, nom, secteur, de, à, fin ('faillite'|'rachat'|null), croissance, volatilité, dividende, cours de départ] */
const STK = (id, n, s, from, to, end, g, v, div, p0, note) => ({ id, n, s, from, to: to || 9999, end, g, v, div, p0, note });
const STOCKS = [
  STK('epices', 'Compagnie des Épices d\'Orient', 'commerce', 1602, 1799, 'faillite', .05, .3, .06, 40, 'Navires vers les Indes. Un naufrage, et tout coule.'),
  STK('soie', 'Manufacture Royale de Bas de Soie', 'industrie', 1665, 1860, 'rachat', .03, .12, .04, 25, 'Le roi porte nos bas. Pour l\'instant.'),
  STK('sucre', 'Sucreries des Îles Lointaines', 'commerce', 1640, 1848, 'faillite', .05, .22, .07, 30, 'Le sucre rend riche, le reste n\'est pas notre problème.'),
  STK('banqueLC', 'Banque Lapin-Crédit', 'banque', 1800, null, null, .045, .16, .04, 60, 'Votre argent est entre de bonnes pattes.'),
  STK('rail', 'Chemins de Fer du Grand Plouc', 'transport', 1838, 1937, 'rachat', .06, .2, .05, 50, 'Relie Paris à des villages dont personne n\'a besoin.'),
  STK('charbon', 'Charbonnages de Cambrousse', 'energie', 1830, 1960, 'rachat', .035, .14, .06, 35, 'Noir, sale, rentable.'),
  STK('lumiere', 'Société Électrique Lumière & Fils', 'energie', 1882, null, null, .055, .15, .04, 45, 'Ils ont inventé l\'ampoule. Enfin, ils disent.'),
  STK('auto', 'Automobiles Pétaradeau', 'industrie', 1898, null, null, .06, .25, .03, 30, 'Des voitures qui démarrent un jour sur deux.'),
  STK('petrole', 'Pétroles du Désert Moutarde', 'energie', 1908, null, null, .06, .22, .05, 40, 'On creuse, ça gicle, on encaisse.'),
  STK('radio', 'Radiola Babil', 'tech', 1922, 1985, 'rachat', .07, .25, .02, 20, 'La TSF dans chaque salon.'),
  STK('plastique', 'Plastiques Miracle', 'industrie', 1948, null, null, .065, .18, .03, 25, 'Tout sera en plastique. Même les océans.'),
  STK('hyper', 'Hypermarchés Toutàprix', 'commerce', 1962, null, null, .06, .15, .04, 30, 'Tu viens pour du pain, tu repars avec un kayak.'),
  STK('minitel', 'Minitel & Compagnie', 'tech', 1980, 2012, 'faillite', .09, .3, .02, 15, '3615 RICHESSE.'),
  STK('pomme', 'Pomme Pourrie Computers', 'tech', 1977, null, null, .12, .4, .005, 5, 'Deux types dans un garage et beaucoup d\'arrogance.'),
  STK('glouglou', 'Glouglou.com', 'tech', 1996, 2001, 'faillite', .6, .6, 0, 8, 'Livraison de croquettes par Internet. Le futur.'),
  STK('fessebouc', 'FesseBouc', 'tech', 2004, null, null, .15, .4, 0, 10, 'Tes données valent de l\'or. Les tiennes, oui.'),
  STK('trott', 'Trottinettes Volantes', 'tech', 2017, null, null, .1, .55, 0, 12, 'Elles volent. Surtout dans la Seine.'),
  STK('vert', 'Énergies Vertes Pas Chères', 'energie', 2005, null, null, .07, .3, .02, 20, 'Des éoliennes partout, même dans ton jardin.'),
  STK('neuro', 'NeuroPuces', 'tech', 2030, null, null, .14, .5, 0, 30, 'Une puce dans le cerveau, et plus jamais besoin de réfléchir.'),
  STK('lune', 'Lune & Mars Immobilier', 'transport', 2040, null, null, .1, .6, 0, 40, 'Vue imprenable, oxygène en option.')
];
/* Bulles d'avant les cryptos */
const BUBBLES = [
  STK('tulipe', 'Bulbes de tulipe « Semper Augustus »', 'bulle', 1630, 1637, 'faillite', .9, .5, 0, 5, 'Un seul bulbe vaut une maison à Amsterdam. Logique.'),
  STK('mississippi', 'Actions du Mississippi', 'bulle', 1716, 1721, 'faillite', .8, .4, 0, 10, 'Des mines d\'or en Louisiane, promet M. Law.'),
  STK('mersud', 'Compagnie de la mer du Sud', 'bulle', 1711, 1721, 'faillite', .5, .4, 0, 12, 'Même Newton y a perdu sa chemise.'),
  STK('klondike', 'Mines d\'or du Klondike', 'bulle', 1896, 1902, 'faillite', .5, .6, 0, 8, 'De l\'or au fond de chaque pelle. Promis.'),
  STK('bitcorne', 'Bitcorne', 'crypto', 2009, null, null, 1.2, .9, 0, .01, 'La monnaie d\'une licorne qui n\'existe pas.'),
  STK('ethernul', 'ÉtherNul', 'crypto', 2015, null, null, .6, .9, 0, 1, 'Des contrats intelligents. Plus intelligents que toi.'),
  STK('chiencoin', 'ChienCoin', 'crypto', 2013, null, null, .5, 1.1, 0, .002, 'Un chien sur une pièce. C\'est tout. C\'est le concept.')
];
/* Vrais krachs (multiplicateurs par secteur, 'all' = tout le marché) */
const KRACHS = {
  1637: { m: { bulle: .03 }, t: 'La tulipomanie s\'effondre : un bulbe vaut désormais le prix d\'un oignon.' },
  1720: { m: { all: .6, bulle: .05 }, t: 'Le système de Law et la bulle de la mer du Sud explosent le même été.' },
  1797: { m: { all: .8 }, t: 'Panique bancaire de 1797 : plus personne ne veut de papier, tout le monde veut de l\'or.' },
  1847: { m: { transport: .45, all: .85 }, t: 'La folie du chemin de fer retombe : trop de lignes, pas assez de passagers.' },
  1873: { m: { all: .75 }, t: 'Krach de Vienne : début de la Grande Dépression du XIXe siècle.' },
  1882: { m: { all: .7, banque: .3 }, t: 'Krach de l\'Union générale : les banques tombent comme des dominos.' },
  1929: { m: { all: .55 }, t: 'Jeudi noir à Wall Street. Le monde entier plonge.' },
  1930: { m: { all: .7 }, t: 'La crise s\'aggrave. Les files d\'attente s\'allongent.' },
  1931: { m: { all: .7, banque: .5 }, t: 'Faillites bancaires en série. On cache son argent dans les chaussettes.' },
  1940: { m: { all: .7 }, t: 'La guerre fait plonger les marchés.' },
  1973: { m: { all: .75, energie: 1.4 }, t: 'Choc pétrolier : tout baisse, sauf le pétrole.' },
  1987: { m: { all: .72 }, t: 'Lundi noir : -22 % en une journée. Les traders pleurent dans leurs bretelles.' },
  2000: { m: { tech: .45, all: .9 }, t: 'La bulle Internet éclate. Les « .com » valent zéro.' },
  2001: { m: { tech: .5, all: .85 }, t: 'Le marché continue de chuter après les attentats.' },
  2002: { m: { all: .8 }, t: 'Troisième année de baisse : on ne parle plus de bourse au dîner.' },
  2008: { m: { all: .58, banque: .3 }, t: 'Faillite de Lehman Brothers : crise financière mondiale.' },
  2009: { m: { all: 1.25 }, t: 'Les marchés rebondissent, les banquiers touchent leurs bonus.' },
  2018: { m: { crypto: .2 }, t: 'L\'hiver crypto : -80 %. Les « hodlers » serrent les dents.' },
  2020: { m: { all: .8, transport: .55, tech: 1.3 }, t: 'Pandémie : tout s\'arrête, sauf les applis.' },
  2021: { m: { all: 1.3, crypto: 3 }, t: 'Euphorie post-pandémie, les cryptos s\'envolent.' },
  2022: { m: { crypto: .3, tech: .65, all: .85 }, t: 'Krach des cryptos et de la tech : inflation et taux qui remontent.' }
};
const FAKE_KRACH = ['Le scandale du pâté frelaté fait trembler la Bourse.', 'Un comptable s\'est trompé d\'une virgule dans les comptes publics. Panique générale.', 'Rumeur : le président de la Bourse aurait fui avec la caisse.', 'Une tempête solaire efface les ordinateurs de la Bourse. Ou pas, personne ne sait.', 'Le prix du fromage s\'effondre, et entraîne tout le reste. Personne ne comprend pourquoi.', 'Un célèbre milliardaire tweete « je vends tout ». Il plaisantait.'];
const FAKE_BOOM = ['Une mystérieuse euphorie s\'empare des marchés.', 'Les économistes annoncent « la fin des crises ». Tout le monde achète.', 'Tout le monde parle bourse au comptoir. Méfiance.'];
const MEME1 = ['Moon', 'Pizza', 'Saucisse', 'Chaton', 'Elon', 'Raclette', 'Shiba', 'Grenouille', 'Mamie', 'Turbo', 'Licorne', 'Baguette'], MEME2 = ['Coin', 'Token', 'Inu', 'Cash', 'Moon', 'Fric'];

const mktAll = () => STOCKS.concat(BUBBLES, (S.mkt && S.mkt.x) || []);
const mktDef = id => mktAll().find(s => s.id === id);
const mktOpen = (s, y = yearNow()) => y >= s.from && y <= s.to;
function gaussR() { let u = 0, v = 0; while (!u) u = R(); while (!v) v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function mktStep(s, y, px, shock) {
  const M = S.mkt; M.tr = M.tr || {};
  const age = y - s.from, g0 = s.s === 'crypto' ? s.g * Math.max(.04, 1 - age / 14) : s.g > .06 && s.s !== 'bulle' ? .045 + (s.g - .045) * Math.max(0, 1 - age / 25) : s.g;
  let tr = (M.tr[s.id] || px) * Math.exp(g0);
  if (s.s === 'bulle' && y >= s.to - 1 && s.end === 'faillite') tr *= .15;
  if (shock < 1) tr *= Math.pow(shock, .35);
  M.tr[s.id] = tr;
  let lp = Math.log(px) + g0 + s.v * .8 * gaussR() + Math.log(shock);
  lp += .3 * (Math.log(tr) - lp);
  return Number(Math.max(Math.exp(lp), s.p0 * .0005).toPrecision(5));
}
function mktShock(s, y) {
  const K = KRACHS[y]; let m = 1;
  if (K) m *= K.m[s.s] != null ? K.m[s.s] : (K.m.all != null && s.s !== 'crypto' && s.s !== 'bulle' ? K.m.all : 1);
  if (S.mkt.fake && S.mkt.fake.y === y && s.s !== 'bulle') m *= S.mkt.fake.m;
  return m;
}
function mktEnsure() {
  const y = yearNow();
  if (!S.mkt) S.mkt = { y, px: {}, h: {}, x: [] };
  for (const s of mktAll()) {
    if (S.mkt.px[s.id] != null || !mktOpen(s, y)) continue;
    let px = s.p0 * crimeScale(s.from); const H = [];
    for (let yy = Math.max(s.from, y - 30); yy <= y; yy++) { if (yy > Math.max(s.from, y - 30)) px = mktStep(s, yy, px, KRACHS[yy] ? (KRACHS[yy].m[s.s] != null ? KRACHS[yy].m[s.s] : s.s === 'crypto' || s.s === 'bulle' ? 1 : (KRACHS[yy].m.all || 1)) : 1); H.push([yy, px]); }
    S.mkt.px[s.id] = px; S.mkt.h[s.id] = H;
  }
}
function pfValue(p = S.p) { if (!p.pf || !S.mkt) return 0; let t = 0; for (const id in p.pf) t += p.pf[id] * (S.mkt.px[id] || 0); return Math.round(t); }
function bankNet(p = S.p) { const b = p.bank; return b ? (b.liv || 0) + (b.mat || 0) - (b.debt || 0) : 0; }
netWorth = (o => () => o() + pfValue() + bankNet())(netWorth);

/* ---------- Chaque année : le marché bouge ---------- */
function mktYear() {
  mktEnsure();
  const p = S.p, y = yearNow(), M = S.mkt; if (M.y >= y) return; M.y = y;
  const held = id => p.pf && p.pf[id] > 0;
  M.fake = null;
  if (!KRACHS[y] && y >= 1650) { if (chance(.035)) M.fake = { y, m: .55 + R() * .25, t: pick(FAKE_KRACH) }; else if (chance(.03)) M.fake = { y, m: 1.25 + R() * .3, t: pick(FAKE_BOOM) }; }
  if (y >= 2014 && chance(.7)) { const n = pick(MEME1) + pick(MEME2); if (!mktAll().some(s => s.n === n)) M.x.push(STK('mx' + y + rnd(10, 99), n, 'crypto', y, y + rnd(1, 4), 'faillite', chance(.3) ? 1.6 : .3, 1.3, 0, .001 * rnd(1, 9), pick(['Créée par un ado de 14 ans un mardi soir.', 'Le logo est un hamster en lunettes de soleil.', 'Le site web a été codé en une nuit.']))); }
  for (const s of mktAll()) {
    if (M.px[s.id] == null) { if (mktOpen(s, y)) { M.px[s.id] = s.p0 * crimeScale(y); M.h[s.id] = [[y, M.px[s.id]]]; if (s.s !== 'crypto' || !s.id.startsWith('mx')) { if (p.age >= 16 && (p.pf || chance(.3))) say(`Introduction en Bourse : ${s.n}. ${s.note}`, 'n', 'Bourse'); } } continue; }
    if (y > s.to) {
      if (held(s.id)) { const n = p.pf[s.id], v = Math.round(n * M.px[s.id]); if (s.end === 'rachat') { fx({ money: v }); say(`${s.n} est rachetée par un concurrent. Tes ${fmtN(n)} parts te rapportent ${fmt(v)}.`, 'g', 'Bourse'); } else say(`${s.n} fait faillite. Tes ${fmtN(n)} parts ne valent plus rien. ${s.s === 'crypto' ? 'Les fondateurs ont disparu avec la caisse.' : 'Tu peux en faire du papier peint.'}`, 'b', 'Bourse'); delete p.pf[s.id]; if (p.pfc) delete p.pfc[s.id]; }
      delete M.px[s.id]; delete M.h[s.id]; continue;
    }
    const old = M.px[s.id]; M.px[s.id] = mktStep(s, y, old, mktShock(s, y));
    M.h[s.id].push([y, M.px[s.id]]); if (M.h[s.id].length > 60) M.h[s.id].shift();
    if (held(s.id) && s.div) { const d = Math.round(p.pf[s.id] * old * s.div); if (d > 0) { fx({ money: d }); p.pfDiv = (p.pfDiv || 0) + d; } }
  }
  M.x = M.x.filter(s => y <= s.to + 1);
  const K = KRACHS[y] || M.fake; const invested = pfValue() > 0;
  if (K && (invested || chance(.25)) && p.age >= 14) { M.last = { y, t: K.t }; say(`${K.t}${invested ? ` Ton portefeuille vaut maintenant ${fmt(pfValue())}.` : ''}`, (KRACHS[y] && KRACHS[y].m.all > 1) || (M.fake && M.fake.m > 1) ? 'g' : 'b', 'Bourse'); }
  if (p.pfDiv) { if (p.pfDiv > 50) say(`Dividendes de l'année : ${fmt(p.pfDiv)}. De l'argent gagné en dormant.`, 'g', 'Bourse'); p.pfDiv = 0; }
}

/* ---------- Banque & épargne ---------- */
const livOk = (y = yearNow()) => y >= 1818;
const livName = (y = yearNow()) => y >= 1965 ? 'Livret d\'épargne' : y >= 1818 ? 'Livret de la Caisse d\'épargne' : 'Dépôt chez un banquier';
const livRate = (y = yearNow()) => y < 1818 ? 0 : y < 1914 ? .03 : y < 1945 ? .02 : y < 1983 ? .05 : y < 2000 ? .04 : y < 2022 ? .01 : .03;
const loanOk = (y = yearNow()) => y >= 1950;
const bk = () => S.p.bank || (S.p.bank = { liv: 0, mat: 0, debt: 0, rate: 0, usu: 0 });
function bankYear() {
  const p = S.p, b = p.bank, y = yearNow(); if (!b) return;
  if (b.liv > 0) {
    const crisis = y < 1945 && (KRACHS[y] && KRACHS[y].m.banque || chance(.012));
    if (crisis && !(y >= 1980)) { const lost = Math.round(b.liv * (.5 + R() * .4)); b.liv -= lost; say(`${y < 1818 ? 'Ton banquier' : 'Ta banque'} fait faillite. Une foule enragée devant la porte fermée. Tu perds ${fmt(lost)}.`, 'b', 'Banque'); }
    else { const i = Math.round(b.liv * livRate(y)); b.liv += i; }
  }
  if (b.mat > 0) {
    if (chance(.035)) { const lost = Math.round(b.mat * (y < 1900 ? 1 : .8)); b.mat -= lost; say(pick([`Cambriolage : les voleurs sont allés droit sous ton matelas. ${fmt(lost)} envolés. Les voleurs aussi lisent les clichés.`, `Ta belle-sœur a jeté « le vieux matelas tout bosselé ». Avec ${fmt(lost)} dedans.`, `Les souris ont fait leur nid dans tes billets. ${fmt(lost)} de confettis.`]), 'b', 'Banque'); }
  }
  if (b.debt > 0) {
    const rate = b.usu ? .3 : b.rate || .08, intr = Math.round(b.debt * rate), due = Math.round(Math.min(b.debt + intr, b.debt * .2 + intr));
    b.debt += intr;
    if (p.money >= due) { fx({ money: -due }); b.debt = Math.max(0, b.debt - due); if (!b.debt) { say('Dernière mensualité payée : ton crédit est soldé. Tu es libre. Pour l\'instant.', 'g', 'Banque'); b.usu = 0; } }
    else {
      b.late = (b.late || 0) + 1;
      if (b.usu && chance(.5)) { fx({ health: -rnd(8, 20) }); say('Les hommes de l\'usurier sont passés te « rappeler » ta dette. Ton nez s\'en souviendra.', 'b', 'Banque'); }
      else if (b.late >= 2) {
        const A = p.assets.filter(a => !a.main).sort((x, y2) => y2.value - x.value)[0];
        if (A) { p.assets.splice(p.assets.indexOf(A), 1); const v = Math.max(0, A.value - (A.loan || 0)); b.debt = Math.max(0, b.debt - Math.round(v * .7)); say(`L'huissier saisit ${lc1(A.n)} pour rembourser ta dette. Vendu aux enchères à ${fmt(Math.round(v * .7))}, une misère.`, 'b', 'Banque'); }
        else say(`${y >= 1950 ? 'Fichage à la Banque de France, lettres recommandées, huissier' : 'Les créanciers frappent à ta porte'} : ta dette atteint ${fmt(b.debt)}.`, 'b', 'Banque');
        b.late = 0;
      }
    }
  }
}

/* ---------- Immobilier locatif ---------- */
const TENANTS = {
  serieux: { n: 'Locataire sérieux', d: 'Paie à l\'heure, ne fait pas de bruit, suspect' },
  etudiant: { n: 'Étudiant·e', d: 'Paie (ses parents paient), fêtes le jeudi' },
  famille: { n: 'Famille nombreuse', d: 'Stable, mais les murs vont souffrir' },
  fetard: { n: 'Fêtard·e', d: 'Paie un loyer plus élevé, dégâts garantis' },
  arnaque: { n: 'Dossier trop beau', d: 'Fiches de paie impeccables… trop impeccables' }
};
const renting = a => a.k === 'home' && a.rented && !a.main;
function rentYear() {
  const p = S.p, y = yearNow();
  for (const a of p.assets) {
    if (!renting(a)) continue;
    if (!a.ten) { a.ten = { t: pick(['serieux', 'etudiant', 'famille', 'serieux']), n: npc(null, 20, 60).first, lvl: 1, y }; }
    const T = a.ten, base = rentOf(a) * .75;
    fx({ money: Math.round(base * ((T.lvl || 1) - 1)) });
    if (T.lvl > 1.1 && chance(.25)) { fx({ money: -Math.round(base * T.lvl) }); say(`${T.n} trouve le loyer de ${lc1(a.n)} trop cher et s'en va. Trois mois de vacance locative.`, 'n', 'Biens'); a.ten = null; continue; }
    if (T.t === 'arnaque' && chance(.6)) { fx({ money: -Math.round(base * 1.2) }); say(`${T.n}, ton locataire « parfait » de ${lc1(a.n)}, ne paie plus depuis six mois. Les fiches de paie étaient fausses. ${y >= 1950 ? 'Trêve hivernale, procédure, avocat : ça va durer.' : ''}`, 'b', 'Biens'); T.t = 'impaye'; continue; }
    if (T.t === 'impaye') { fx({ money: -Math.round(base) }); if (chance(.3)) { say(`${T.n} est enfin expulsé·e de ${lc1(a.n)}. Il ou elle est parti·e avec les ampoules et la poignée de porte.`, 'n', 'Biens'); a.cond = Math.max(0, a.cond - 15); a.ten = null; } continue; }
    if ((T.t === 'fetard' && chance(.45)) || (T.t === 'etudiant' && chance(.15)) || (T.t === 'famille' && chance(.15))) { const dmg = rnd(8, 20); a.cond = Math.max(0, a.cond - dmg); say(pick([`${T.n} a organisé une soirée dans ${lc1(a.n)} : trou dans le placo, moquette collante, voisins en pleurs.`, `Les enfants de ${T.n} ont redécoré les murs de ${lc1(a.n)} au feutre indélébile.`, `${T.n} a tenté de faire une piscine gonflable dans le salon. Dégât des eaux chez les voisins.`]), 'b', 'Biens'); }
    if (y >= 1950 && chance(.04)) queue('rent_ev', { aid: a.id });
  }
}
ev({ id: 'rent_ev', title: 'Ton locataire', keep: true,
  t: (s, c) => { const a = S.p.assets.find(x => x.id === c.aid); if (!a || !a.ten) return 'Ton locataire t\'appelle.'; if (c.k == null) c.k = rnd(0, 2); return [`${a.ten.n} t'appelle à 23 h : « La chaudière de ${lc1(a.n)} est morte, il fait 9 degrés, et mon avocat dit que c'est pour vous. »`, `${a.ten.n} veut acheter ${lc1(a.n)}. Il ou elle propose ${fmt(Math.round(a.value * 1.08))}, un peu plus que sa valeur.`, `${a.ten.n} sous-loue ${lc1(a.n)} sur une plateforme de location touristique, en douce. Des valises à roulettes défilent toute la journée.`][c.k]; },
  c: [
    [(s, c) => ['Payer la réparation', 'Accepter la vente', 'Le/la mettre en demeure'][c.k || 0], (s, c) => { const a = S.p.assets.find(x => x.id === c.aid); if (!a || !a.ten) return ['Bon.', 'n']; if (c.k === 0) { const r = Math.round(a.value * .02); fx({ money: -r }); a.cond = Math.min(100, a.cond + 5); return [`Chaudière neuve : ${fmt(r)}. ${a.ten.n} t'envoie un message de remerciement avec trois émojis.`, 'n']; } if (c.k === 1) { const v = Math.round(a.value * 1.08), net = v - (a.loan || 0); S.p.assets.splice(S.p.assets.indexOf(a), 1); fx({ money: net }); return [`Vendu ${fmt(v)}${a.cost ? ` (acheté ${fmt(a.cost)}, ${v >= a.cost ? `plus-value de ${fmt(v - a.cost)}` : `moins-value de ${fmt(a.cost - v)}`})` : ''}. Tu encaisses ${fmt(net)}.`, 'g']; } if (chance(.6)) return ['Lettre recommandée : la sous-location s\'arrête net. Ton locataire te déteste, mais il paie.', 'n']; a.ten = null; fx({ money: -Math.round(rentOf(a) * .3) }); return ['Il ou elle part en claquant la porte et en laissant trois touristes allemands dans le salon.', 'b']; }],
    [(s, c) => ['Lui dire de mettre un pull', 'Refuser', 'Prendre ta commission'][c.k || 0], (s, c) => { const a = S.p.assets.find(x => x.id === c.aid); if (!a || !a.ten) return ['Bon.', 'n']; if (c.k === 0) { if (chance(.5)) { fx({ money: -Math.round(a.value * .04) }); return ['Ton locataire saisit la justice. Tu paies la chaudière, les dommages et l\'avocat. Le pull coûtait moins cher.', 'b']; } return ['Il ou elle met un pull. Puis deux. Puis déménage.', 'n']; } if (c.k === 1) return [`Tu refuses. ${a.ten.n} est vexé·e, mais reste.`, 'n']; fx({ money: Math.round(rentOf(a) * .4) }); return ['Tu proposes 50/50 sur la sous-location. Ton locataire accepte. Vous êtes désormais associés dans l\'illégalité.', 'g']; }]
  ] });
function rentActs(a) {
  if (!renting(a)) return [];
  const L = [], T = a.ten;
  if (!T || T.t === 'impaye') L.push({ n: T ? 'Lancer une procédure d\'expulsion' : 'Choisir un locataire', ic: 'key', d: T ? `${T.n} ne paie plus` : 'Trois dossiers sur ton bureau', menu: () => T ? [{ n: `Procédure (${fmt(Math.round(rentOf(a) * .3))})`, d: 'Lent mais légal', run: () => { fx({ money: -Math.round(rentOf(a) * .3) }); if (chance(.5)) { a.ten = null; return ['Le juge ordonne l\'expulsion. Les clés reviennent, les murs en moins bon état.', 'g']; } return ['Audience reportée. Encore. Le dossier traîne.', 'n']; } }]
    : ['serieux', 'etudiant', 'famille', 'fetard', 'arnaque'].sort(() => R() - .5).slice(0, 3).map(t => ({ n: `${npc(null, 20, 60).first} — ${gTxt({ gender: chance(.5) ? 'F' : 'M' }, TENANTS[t].n)}`, d: TENANTS[t].d, run: () => { a.ten = { t, n: npc(null, 20, 60).first, lvl: t === 'fetard' ? 1.15 : 1, y: yearNow() }; return [`Bail signé. ${TENANTS[t].d}.`, 'n']; } })) });
  if (T && T.t !== 'impaye') L.push({ n: `Loyer : ${T.lvl > 1.1 ? 'élevé' : T.lvl < .95 ? 'bas' : 'normal'}`, ic: 'coin', d: 'Plus cher = plus de risque de départ', menu: () => [['Bas (-15 %)', .85], ['Normal', 1], ['Élevé (+25 %)', 1.25]].map(([n, v]) => ({ n, run: () => { T.lvl = v; return [v > 1 ? `Tu augmentes le loyer. ${T.n} grimace.` : v < 1 ? `Tu baisses le loyer. ${T.n} t'envoie une carte de vœux.` : 'Loyer au prix du marché.', 'n']; } })) });
  L.push({ n: `Rénover (${fmt(Math.round(a.value * .08))})`, ic: 'bolt', d: `État ${a.cond} % · valeur +`, run: () => { if (lim('reno' + a.id, 1)) return ['Les ouvriers sont encore là.', 'x']; const c = Math.round(a.value * .08), e = pay(c); if (e) return [e, 'x']; a.cond = Math.min(100, a.cond + 35); a.value = Math.round(a.value * 1.06); return [pick(['Cuisine neuve, parquet refait. Les artisans ont pris six semaines de retard et deux de tes yaourts.', 'Rénovation terminée. Ça a coûté le double du devis, comme prévu par personne.']), 'g']; } });
  return L;
}
assetActions = (o => a => o(a).concat(rentActs(a)))(assetActions);
viewAsset = (o => a => { const v = o(a); if ((a.k === 'home' || a.k === 'land') && a.cost) { const pv = a.value - a.cost; v.hero = v.hero.replace(/<\/div>$/, `${kv(pv >= 0 ? 'Plus-value latente' : 'Moins-value latente', `<span class="num">${fmt(Math.abs(pv))}</span>`)}${a.ten ? kv('Locataire', `${esc(a.ten.n)} · ${gTxt({ gender: 'M' }, TENANTS[a.ten.t] ? TENANTS[a.ten.t].n : 'Mauvais payeur')}`) : ''}</div>`); } return v; })(viewAsset);

/* ---------- Chaque année ---------- */
function bourseYear() { mktYear(); bankYear(); rentYear(); }

/* ---------- Graphiques ---------- */
function mktChart(H, big) {
  if (!H || H.length < 2) return '';
  const W = big ? 320 : 64, Hh = big ? 150 : 22, pad = big ? 6 : 1;
  const v = H.map(x => x[1]), mn = Math.min(...v), mx = Math.max(...v), up = v[v.length - 1] >= v[0], col = up ? '#2fb67a' : '#e5484d';
  const X = i => pad + i * (W - 2 * pad) / (H.length - 1), Y = x => pad + (Hh - 2 * pad) * (1 - (mx === mn ? .5 : (x - mn) / (mx - mn)));
  const pts = v.map((x, i) => `${X(i).toFixed(1)},${Y(x).toFixed(1)}`).join(' ');
  if (!big) return `<svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" style="vertical-align:middle"><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.6"/></svg>`;
  const K = H.filter(x => KRACHS[x[0]]).map(x => { const i = H.indexOf(x); return `<line x1="${X(i)}" x2="${X(i)}" y1="${pad}" y2="${Hh - pad}" stroke="currentColor" stroke-opacity=".15" stroke-dasharray="3 3"/>`; }).join('');
  return `<div style="margin:6px 0 2px"><svg viewBox="0 0 ${W} ${Hh + 18}" style="width:100%;height:auto;color:var(--ink)">${K}<polygon points="${X(0)},${Hh - pad} ${pts} ${X(H.length - 1)},${Hh - pad}" fill="${col}" fill-opacity=".12"/><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="${pad}" y="${Hh + 14}" font-size="10" fill="currentColor" opacity=".6">${H[0][0]}</text><text x="${W - pad}" y="${Hh + 14}" font-size="10" fill="currentColor" opacity=".6" text-anchor="end">${H[H.length - 1][0]}</text>
    <text x="${W - pad}" y="12" font-size="10" fill="currentColor" opacity=".6" text-anchor="end">max ${pxTxt(mx)}</text></svg></div>`;
}
const pxTxt = x => x >= 1 ? fmt(x) : x > 0 ? `${Number(x.toPrecision(2)).toString().replace('.', ',')} ${fmt(1000).replace(/[\d\s,.\u202f\u00a0]/g, '').trim()}` : '0';
const varPct = H => { if (!H || H.length < 2) return 0; const a = H[H.length - 2][1], b = H[H.length - 1][1]; return a ? Math.round((b / a - 1) * 100) : 0; };
const pctTxt = n => `<span style="color:${n >= 0 ? '#2fb67a' : '#e5484d'}">${n >= 0 ? '+' : ''}${n} %</span>`;

/* ---------- Écrans ---------- */
function viewBourse() {
  mktEnsure();
  const p = S.p, y = yearNow(), b = bk(), M = S.mkt, adult = p.age >= (y < 1800 ? 16 : 18);
  const listOf = grp => mktAll().filter(s => mktOpen(s) && M.px[s.id] != null && grp.includes(s.s)).map(s => {
    const H = M.h[s.id], n = (p.pf || {})[s.id] || 0;
    return { n: s.n, d: n ? `${fmtN(n)} parts · ${fmt(Math.round(n * M.px[s.id]))}` : s.note, rt: `${mktChart(H.slice(-15))} ${pctTxt(varPct(H))}`, fn: () => pushSheet(() => viewStock(s.id)) };
  });
  const secs = [];
  const st = listOf(['commerce', 'industrie', 'banque', 'transport', 'energie', 'tech']);
  secs.push({ h: y < 1602 ? 'Bourse' : 'Actions', items: st, empty: y < 1602 ? 'La Bourse n\'existe pas encore. Les riches mettent leur or dans des coffres.' : 'Aucune action cotée en ce moment.' });
  const bu = listOf(['bulle', 'crypto']);
  if (bu.length) secs.push({ h: y >= 2009 ? 'Cryptos' : 'Spéculation', items: bu });
  const bank = [];
  bank.push({ n: livName(), ic: 'coin', d: `${fmt(b.liv)}${livRate() ? ` · ${(livRate() * 100).toFixed(1).replace('.0', '')} %/an` : ' · sans intérêts'}${y < 1980 ? ' · pas garanti' : ' · garanti par l\'État'}`, rt: '›', fn: () => pushSheet(() => viewMoneyMove('liv')) });
  bank.push({ n: 'Sous le matelas', ic: 'home', d: `${fmt(b.mat)} · zéro intérêt, risque de vol`, rt: '›', fn: () => pushSheet(() => viewMoneyMove('mat')) });
  bank.push({ n: b.debt ? `Crédit en cours : ${fmt(b.debt)}` : loanOk() ? 'Emprunter à la banque' : 'Emprunter à un usurier', ic: 'cal', c: b.debt ? 'var(--bad)' : null, d: b.debt ? `Taux ${Math.round((b.usu ? .3 : b.rate) * 100)} % · ${b.usu ? 'les hommes de main passent si tu ne paies pas' : 'remboursé chaque année'}` : loanOk() ? 'Crédit à la consommation' : 'Taux de 30 %, recouvrement musclé', rt: '›', fn: () => pushSheet(viewLoan), dis: !adult });
  secs.push({ h: 'Banque & épargne', items: bank });
  const pv = pfValue(), cost = Object.values(p.pfc || {}).reduce((t, x) => t + x, 0);
  return { title: 'Placements & banque', hero: `<div class="card kv">${kv('Portefeuille', `<span class="num">${fmt(pv)}</span>${cost ? ` (${pctTxt(Math.round((pv / cost - 1) * 100))})` : ''}`)}${kv('Épargne', `<span class="num">${fmt(b.liv + b.mat)}</span>`)}${b.debt ? kv('Dettes', `<span class="num">${fmt(b.debt)}</span>`) : ''}${kv('Disponible', `<span class="num">${fmt(p.money)}</span>`)}${M.last && M.last.y >= y - 1 ? `<div style="font-size:13px;opacity:.7;margin-top:6px">${esc(M.last.t)}</div>` : ''}</div>`,
    intro: adult ? '' : 'Trop jeune pour placer de l\'argent : tu peux juste regarder les courbes en rêvant.', secs };
}
function viewStock(id) {
  const p = S.p, s = mktDef(id), M = S.mkt, px = M.px[id]; if (!s || px == null) return { title: 'Coté nulle part', secs: [{ items: [], empty: 'Cette valeur n\'existe plus.' }] };
  const H = M.h[id], n = (p.pf || {})[id] || 0, c = (p.pfc || {})[id] || 0, adult = p.age >= (yearNow() < 1800 ? 16 : 18) && !p.prison;
  const v5 = H.length > 5 ? Math.round((px / H[H.length - 6][1] - 1) * 100) : null;
  const rows = [kv('Cours', `<span class="num">${pxTxt(px)}</span> ${pctTxt(varPct(H))}`), v5 != null ? kv('Sur 5 ans', pctTxt(v5)) : '', s.div ? kv('Dividende', `≈ ${Math.round(s.div * 100)} %/an`) : '', kv('Risque', s.v < .15 ? 'Faible' : s.v < .3 ? 'Moyen' : s.v < .6 ? 'Élevé' : 'Casino'),
    n ? kv('Tes parts', `${fmtN(n)} · <span class="num">${fmt(Math.round(n * px))}</span>`) : '', n && c ? kv(n * px >= c ? 'Plus-value' : 'Moins-value', `<span class="num">${fmt(Math.abs(Math.round(n * px - c)))}</span>`) : ''].join('');
  const buy = [.1, .25, .5, 1].map(f => { const m = Math.floor(p.money * f); return { n: f === 1 ? `Tout miser (${fmt(m)})` : `Investir ${fmt(m)}`, dis: m < Math.max(1, px), run: () => mktBuy(id, m) }; });
  const sell = [.25, .5, 1].map(f => { const k = f === 1 ? n : Math.floor(n * f); return { n: f === 1 ? `Tout vendre (${fmt(Math.round(n * px))})` : `Vendre ${Math.round(f * 100)} % (${fmt(Math.round(k * px))})`, dis: k <= 0, run: () => mktSell(id, k) }; });
  const items = [];
  if (adult) items.push({ n: 'Acheter', ic: 'trend', c: '#2fb67a', rt: '›', fn: () => pushSheet(() => ({ title: `Acheter · ${s.n}`, intro: `Disponible : <span class="num">${fmt(p.money)}</span>.`, secs: menuSecs(buy, 'Bourse') })) });
  if (n) items.push({ n: 'Vendre', ic: 'coin', c: '#e5484d', rt: '›', fn: () => pushSheet(() => ({ title: `Vendre · ${s.n}`, secs: menuSecs(sell, 'Bourse') })) });
  return { title: s.n, hero: `<div class="card">${mktChart(H, true)}<div class="kv">${rows}</div><div style="font-size:13px;opacity:.7;margin-top:6px">${esc(s.note)}</div></div>`, secs: [{ items, empty: adult ? '' : 'Trop jeune pour acheter.' }] };
}
function mktBuy(id, m) {
  const p = S.p, px = S.mkt.px[id], s = mktDef(id); if (!px) return ['Plus coté.', 'x'];
  const n = s.s === 'crypto' ? Math.floor(m / px * 100) / 100 : Math.floor(m / px); if (n <= 0) return ['Pas assez pour une seule part.', 'x'];
  const c = Math.round(n * px); if (p.money < c) return ['Pas assez d\'argent.', 'x'];
  fx({ money: -c }); p.pf = p.pf || {}; p.pfc = p.pfc || {}; p.pf[id] = (p.pf[id] || 0) + n; p.pfc[id] = (p.pfc[id] || 0) + c;
  return [`Tu achètes ${fmtN(n)} part${n > 1 ? 's' : ''} de ${s.n} pour ${fmt(c)}. ${s.s === 'crypto' ? pick(['To the moon 🚀', 'Ton cousin dit que c\'est « le prochain Bitcorne ».']) : pick(['Ton banquier hoche la tête. Il touche une commission.', 'Tu regardes le cours toutes les cinq minutes.'])}`, 'n'];
}
function mktSell(id, k) {
  const p = S.p, px = S.mkt.px[id], s = mktDef(id), n = (p.pf || {})[id] || 0; if (!n || k <= 0) return ['Rien à vendre.', 'x'];
  k = Math.min(n, k); const v = Math.round(k * px), c0 = Math.round((p.pfc[id] || 0) * k / n);
  fx({ money: v }); p.pf[id] = n - k; p.pfc[id] = (p.pfc[id] || 0) - c0; if (p.pf[id] <= 0) { delete p.pf[id]; delete p.pfc[id]; }
  const g = v - c0;
  if (g >= c0 * 3 && g > 1000) p.flags.bourseWin = 1;
  return [`Vendu ${fmtN(k)} part${k > 1 ? 's' : ''} de ${s.n} : ${fmt(v)}. ${g >= 0 ? `Plus-value de ${fmt(g)}. ${g > c0 ? 'Tu te prends pour un loup de la finance.' : ''}` : `Moins-value de ${fmt(-g)}. Tu « prends tes pertes », comme disent les pros.`}`, g >= 0 ? 'g' : 'b'];
}
function viewMoneyMove(k) {
  const p = S.p, b = bk(), nm = k === 'liv' ? livName() : 'Sous le matelas', cur = b[k];
  const dep = [.1, .5, 1].map(f => { const m = Math.floor(p.money * f); return { n: `Déposer ${fmt(m)}`, g: 'Déposer', dis: m <= 0, run: () => { fx({ money: -m }); b[k] += m; return [k === 'liv' ? `${fmt(m)} à l'abri ${livRate() ? `à ${(livRate() * 100).toFixed(1).replace('.0', '')} %` : 'chez ton banquier'}. Enfin, à l'abri…` : `${fmt(m)} glissés sous le matelas. Tu dormiras sur ta fortune, littéralement.`, 'n']; } }; });
  const wd = [.5, 1].map(f => { const m = Math.floor(cur * f); return { n: `Retirer ${fmt(m)}`, g: 'Retirer', dis: m <= 0, run: () => { b[k] -= m; fx({ money: m }); return [`Tu retires ${fmt(m)}.`, 'n']; } }; });
  return { title: nm, intro: `Dessus : <span class="num">${fmt(cur)}</span>. Disponible : <span class="num">${fmt(p.money)}</span>.`, secs: menuSecs(dep.concat(wd), 'Banque') };
}
function viewLoan() {
  const p = S.p, b = bk(), y = yearNow();
  if (b.debt) return { title: 'Ton crédit', intro: `Reste dû : <span class="num">${fmt(b.debt)}</span>.`, secs: menuSecs([.25, .5, 1].map(f => { const m = Math.min(p.money, Math.round(b.debt * f)); return { n: f === 1 ? `Tout rembourser (${fmt(Math.round(b.debt))})` : `Rembourser ${fmt(m)}`, dis: m <= 0 || (f === 1 && p.money < b.debt), run: () => { fx({ money: -m }); b.debt = Math.max(0, b.debt - m); if (!b.debt) b.usu = 0; return [b.debt ? `Tu rembourses ${fmt(m)}. Plus que ${fmt(b.debt)}.` : 'Dette soldée ! Ton banquier te regarde comme un client ordinaire. Victoire.', 'g']; } }; }), 'Banque') };
  const usu = !loanOk(y), rate = usu ? .3 : y < 1980 ? .1 : y < 1995 ? .14 : y < 2010 ? .07 : y < 2022 ? .04 : .07;
  return { title: usu ? 'L\'usurier' : 'Crédit à la consommation', intro: usu ? 'Un homme maigre, des bagues à chaque doigt. « Je prête à tout le monde. Et je retrouve tout le monde. »' : `Taux : ${Math.round(rate * 100)} %. ${hasIncome() ? 'Ton dossier passe.' : 'Sans revenus, la banque refuse.'}`,
    secs: menuSecs([2000, 10000, 50000, 200000].map(x => Math.round(x * crimeScale())).map(m => ({ n: `Emprunter ${fmt(m)}`, dis: !usu && (!hasIncome() || m > Math.max(5000, ((p.job && p.job.salary) || 10000) * 3)), run: () => { b.debt = m; b.rate = rate; b.usu = usu ? 1 : 0; b.late = 0; fx({ money: m }); return [usu ? `L'usurier compte les billets, puis te regarde longtemps. « Dans un an. Avec les intérêts. »` : `Prêt accordé : ${fmt(m)}. Tu signes douze pages sans les lire.`, 'n']; } })), 'Banque') };
}
