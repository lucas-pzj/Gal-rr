/* ===== GALÈRE v5.66 — chasse aux incohérences : accords au féminin/masculin résolus partout, garde-fous
   sur les événements dont la situation a changé entre-temps, et corrections diverses. ===== */
/* L'écriture « ·e » (pris·e, arrêté·e…) est résolue selon le genre du personnage avant affichage */
function gResolve(t) {
  if (typeof t !== 'string' || t.indexOf('·') < 0 || !S || !S.p) return t;
  const F = S.p.gender === 'F';
  return t.replace(/([A-Za-zÀ-ÖØ-öø-ÿœŒ]+)·([a-zà-ÿ]+)/g, (m, b, s) => {
    if (!F) return b;
    if (s === 'e' || s === 'es' || s === 'ne' || s === 'le' || s === 'te' || s === 'sse' || s === 'esse') return b + s;
    if (s === 'se') return /x$/.test(b) ? b.slice(0, -1) + 'se' : /eur$/.test(b) ? b.slice(0, -1) + 'se' : b + 'se';
    if (s === 'euse') return /eur$/.test(b) ? b.slice(0, -3) + 'euse' : b + s;
    if (s === 've') return /f$/.test(b) ? b.slice(0, -1) + 've' : b + s;
    if (s === 'rice' || s === 'trice') return /teur$/.test(b) ? b.slice(0, -3) + 'rice' : b + s;
    if (s === 'ète' || s === 'ère') return b.slice(0, -2) + s;
    if (s === 'tes') return /s$/.test(b) ? b.slice(0, -1) + 'tes' : b + s;
    if (s === 'ice') return b.slice(0, -3) + 'rice';
    return b + s;
  });
}
say = (orig => (t, tone, tag) => orig(gResolve(t), tone, tag))(say);
evText = (orig => q => { const r = orig(q); r.text = gResolve(r.text); r.title = gResolve(r.title); return r; })(evText);
evChoices = (orig => q => orig(q).map(c => Object.assign(c, { n: gResolve(c.n) })))(evChoices);
resolve = (orig => i => { const r = orig(i); if (r && r.t) r.t = gResolve(r.t); return r; })(resolve);
if (typeof showResult === 'function') showResult = (orig => (r, done) => { if (r && typeof r.t === 'string') r.t = gResolve(r.t); if (Array.isArray(r) && typeof r[0] === 'string') r[0] = gResolve(r[0]); return orig(r, done); })(showResult);
if (typeof toast === 'function') toast = (orig => t => orig(gResolve(t)))(toast);

/* Événements dont la situation a disparu entre leur arrivée et leur affichage (carrière illégale terminée, etc.) */
const GONE = ['Cette histoire ne te concerne plus.', 'n'];
const guardEv = (id, need) => { const E = EV[id]; if (!E) return; const ot = E.t; E.t = (s, c) => need(s) ? (typeof ot === 'function' ? ot(s, c) : ot) : 'Les choses ont changé depuis.';
  E.c = E.c.map(ch => { const f = ch[1]; return [ch[0], (s, c) => need(s) ? f(s, c) : GONE, ch[2]]; }); };
['deal_rival', 'deal_debt', 'deal_snitch', 'deal_od', 'deal_hit'].forEach(id => guardEv(id, s => !!s.p.deal));
['gang_war', 'gang_doubt'].forEach(id => guardEv(id, s => !!s.p.gang));
['ill_betray'].forEach(id => guardEv(id, s => !!s.p.ill));

/* Accidents mortels adaptés aux enfants (plus de duel à 5 ans ni d'accident de 2CV à 8 ans) */
const KID_ACC = {
  prehist: ['en tombant d\'un rocher en jouant à la chasse.', 'emporté·e par la rivière en voulant attraper un poisson.'],
  antiq: ['en tombant d\'un mur en jouant aux osselets.', 'en se noyant dans un bassin des thermes.'],
  moyen: ['en tombant dans le puits du village.', 'piétiné·e par un troupeau de vaches pendant la transhumance.'],
  ancien: ['en tombant d\'un pommier en volant des fruits.', 'renversé·e par une charrette sur la place du marché.'],
  xix: ['renversé·e par un fiacre en traversant la rue.', 'en glissant sur la glace de la mare gelée.'],
  xx: ['en traversant la route pour récupérer un ballon.', 'en tombant d\'un arbre en construisant une cabane.'],
  modern: ['en traversant la route pour récupérer un ballon.', 'en tombant d\'une fenêtre ouverte.'],
  futur: ['quand un drone de livraison a mal calculé son atterrissage.', 'en tombant d\'un trottoir roulant en panne.']
};
function kidAcc() { return KID_ACC[txtKey()] || KID_ACC.modern; }

/* ---------- Anachronismes et détails propres à un pays, corrigés à l'affichage ---------- */
const yN = () => yearNow(), ccN = () => (S && S.p ? S.p.country : 'FR');
const ERA_FIX = [
  [/la sonnerie du téléphone/g, y => y < 1880, 'le chant du coq'],
  [/ouvrir le frigo/g, y => y < 1930, 'ouvrir le garde-manger'],
  [/En rire et prendre une photo/g, y => y < 1900, 'En rire'],
  [/La photo de la bêtise de /g, y => y < 1900, 'La bêtise de '],
  [/, photo de famille,/g, y => y < 1880, ','],
  [/ton parrain qui t'offre une montre\. Tu as surtout retenu la montre\./g, y => y < 1650, 'ton parrain qui t\'offre une médaille. Tu as surtout retenu la médaille.'],
  [/Tu l'as écrit dans ton journal intime, avec trois points d'exclamation\./g, y => y < 1750, 'Tu l\'as juré tout haut, devant toute la famille.'],
  [/Tu as aussi pensé au wifi\./g, y => y < 2000, 'Tu as aussi pensé à ton dîner.'],
  [/jusqu'au café\./g, y => y < 1650, 'jusqu\'au dessert.'],
  [/Premier café gêné/g, y => y < 1700, 'Premier repas gêné'],
  [/devant le café\./g, y => y < 1700, 'devant l\'auberge.'],
  [/Demander juste un selfie/g, y => y < 2010, 'Demander juste un autographe'],
  [/Tu as ton selfie avec /g, y => y < 2010, 'Tu as un autographe de '],
  [/Vous prenez un selfie\. Les gens croient à un montage\./g, y => y < 2010, 'Vous posez côte à côte. Les gens n\'en reviennent pas.'],
  [/un tableau Excel des tâches ménagères, enfin un carnet tenu au crayon/g, y => true, 'un carnet des tâches ménagères tenu au crayon'],
  [/aux Restos du cœur/g, (y, cc) => !(cc === 'FR' && y >= 1985), y => y < 1900 ? 'aux pauvres de la paroisse' : 'à une association caritative'],
  [/Ta mère l'a posté sur Facebook avec 14 émojis\./g, y => y < 2008, y => y >= 1930 ? 'Ta mère l\'a annoncé à toute la famille au téléphone.' : 'Ta mère l\'a annoncé à tout le quartier.'],
  [/L'air libre sent le kebab et la liberté\./g, y => y < 1975, 'L\'air libre sent le pain chaud et la liberté.'],
  [/dans un sachet plastique\./g, y => y < 1960, 'dans un sac de toile.'],
  [/au supermarché\. Tu as abandonné ton caddie\./g, y => y < 1960, 'au marché. Tu as abandonné ton panier.'],
  [/Il a une belle voiture et un regard fatigué/g, y => y < 1920, 'Il a un beau manteau et un regard fatigué'],
  [/as volé la voiture de ton père/g, y => y < 1920, 'as volé la charrette de ton père'],
  [/Il y avait 12 € et un chewing-gum\./g, y => y < 1950, 'Il y avait trois pièces et un mouchoir.'],
  [/une télé, des baskets et une plante verte/g, y => y < 1960, 'un jambon, une pendule et une plante verte'],
  [/Tu as été filmé(·e)? par un drone, une télé sur la tête\. La photo fait le tour du pays\./g, y => y < 2010, 'Un voisin t\'a reconnu·e, une pendule sur la tête.'],
  [/Tu courais avec un frigo/g, y => y < 1950, 'Tu courais avec une horloge'],
  [/devant la télé\./g, y => y < 1955, 'devant la cheminée.'],
  [/une demi-heure de télé en plus/g, y => y < 1955, 'une demi-heure de jeu en plus'],
  [/Tu éteins la télé/g, y => y < 1955, y => y >= 1925 ? 'Tu éteins la radio' : 'Tu froisses le journal'],
  [/en réparant la TSF\./g, y => y < 1922, 'en réparant la pendule.'],
  [/en faisant un selfie au bord d'une falaise\./g, y => y < 2010, 'en voulant admirer la vue au bord d\'une falaise.'],
  [/en tombant d'une trottinette électrique en filmant une story\./g, y => y < 2017, 'en tombant de vélo.'],
  [/On murmure que il /g, () => true, 'On murmure qu\'il '],
  [/Le téléphone n'a rien vu venir non plus\./g, y => y < 1900, 'Le chronométreur n\'a rien vu venir non plus.'],
  [/une montre trop grande/g, y => y < 1550, 'une bague trop grande'],
  [/Un café, puis deux/g, y => y < 1650, 'Un verre, puis deux'],
  [/le café d'après excellent/g, y => y < 1650, 'le repas d\'après excellent'],
  [/Tu as les preuves sur une clé USB\./g, y => y < 2000, 'Tu as les preuves dans un dossier photocopié en douce.'],
  [/Une voiture a ralenti devant chez toi, puis elle est repartie/g, y => y < 1900, 'Un cavalier a ralenti devant chez toi, puis il est reparti'],
  [/en jogging dans la cour/g, y => y < 1965, 'en tenue de sport dans la cour'],
  [/pour récupérer un Kinder Bueno\./g, y => y < 1990, 'pour récupérer une barre chocolatée.'],
  [/en buvant (ton|son) chocolat du matin/g, y => y < 1620, 'en buvant $1 bouillon du matin'],
  [/Bac raté\./g, (y, cc) => !BAC_CC.includes(cc), 'Examen final raté.'],
  [/Bac obtenu/g, (y, cc) => !BAC_CC.includes(cc), 'Examen final obtenu'],
  [/Brevet obtenu/g, (y, cc) => !BAC_CC.includes(cc), 'Examen de fin de collège obtenu'],
  [/autour d'un café, avec des miettes/g, y => y < 1650, 'autour d\'une table, avec des miettes'],
  [/ni de la couleur de la voiture/g, y => y < 1900, 'ni de la couleur de la charrette'],
  [/Tu chronomètres chaque tour au téléphone\. Le téléphone a vu de meilleurs jours\./g, y => y < 1990, 'Tu comptes chaque tour à voix haute. Ta voix a vu de meilleurs jours.'],
  [/([.!?] )l'Open d'Australie/g, () => true, "$1L'Open d'Australie"]
];
function eraFix(t) {
  if (typeof t !== 'string' || !S || !S.p) return t;
  const y = yN(), cc = ccN();
  for (const [re, test, rep] of ERA_FIX) if (re.test(t)) { re.lastIndex = 0; if (test(y, cc)) t = t.replace(re, typeof rep === 'function' ? rep(y) : rep); re.lastIndex = 0; }
  if (t.indexOf(' €') > 0 && typeof curAt === 'function' && curAt().sym !== '€') t = t.replace(/(\d{1,3}(?:[  ]\d{3})*) €/g, (m, n) => fmt(+n.replace(/[  ]/g, '')));
  return t;
}
const fixT = t => eraFix(gResolve(t));
say = (orig => (t, tone, tag) => orig(eraFix(t), tone, tag))(say);
evText = (orig => q => { const r = orig(q); r.text = eraFix(r.text); return r; })(evText);
evChoices = (orig => q => orig(q).map(c => Object.assign(c, { n: eraFix(c.n) })))(evChoices);
resolve = (orig => i => { const r = orig(i); if (r && r.t) r.t = eraFix(r.t); return r; })(resolve);
if (typeof showResult === 'function') showResult = (orig => (r, done) => { if (r && typeof r.t === 'string') r.t = eraFix(r.t); if (Array.isArray(r) && typeof r[0] === 'string') r[0] = eraFix(r[0]); return orig(r, done); })(showResult);

/* ---------- Les examens portent le nom de ceux du pays ---------- */
const BAC_CC = ['FR', 'BE', 'LU', 'MC', 'SN', 'MA', 'DZ', 'TN', 'CI', 'CM', 'ML', 'NE', 'BF', 'GN', 'TG', 'BJ', 'GA', 'CG', 'CF', 'TD', 'MG', 'HT', 'LB', 'DJ', 'KM', 'MR', 'GP', 'MQ', 'RE', 'GF', 'YT', 'NC', 'PF', 'PM'];
const HIGH_EXAM = { US: [1926, 'Le SAT'], GB: [1951, 'Les A-levels'], IE: [1925, 'Le Leaving Cert'], DE: [1834, 'L\'Abitur'], AT: [1849, 'La Matura'], CH: [1850, 'La maturité'], IT: [1923, 'La maturità'], ES: [1975, 'La selectividad'],
  PT: [1950, 'Les examens nationaux'], NL: [1960, 'L\'eindexamen'], JP: [1950, 'L\'examen d\'entrée à l\'université'], CN: [1977, 'Le gaokao'], KR: [1994, 'Le suneung'], IN: [1950, 'Les examens du board'], BR: [1911, 'Le vestibular'],
  RU: [1950, 'Les examens de fin d\'études'], TR: [1974, 'L\'examen d\'entrée à l\'université'], GR: [1964, 'Les panhelléniques'], SE: [1864, 'Le studentexamen'], FI: [1852, 'L\'ylioppilastutkinto'], AU: [1950, 'Les examens de fin de lycée'], CA: [1950, 'Les examens de fin de secondaire'] };
examHook = () => {
  const p = S.p, sc = p.school, y = yearNow(); if (!sc || p.flags['exam' + p.age]) return;
  const cc = p.country, fr = BAC_CC.includes(cc); let n = null;
  if (sc.stage === 'collège' && p.age === 14) n = fr ? (y < 1987 ? 'Le BEPC' : 'Le brevet') : 'L\'examen de fin de collège';
  else if (sc.stage === 'lycée' && p.age === 17) n = fr ? 'Le bac' : HIGH_EXAM[cc] && y >= HIGH_EXAM[cc][0] ? HIGH_EXAM[cc][1] : 'L\'examen de fin d\'études';
  else if (sc.stage === 'cours sup' && p.age === (y < 1936 ? 12 : 13)) n = cc === 'FR' ? 'Le certificat d\'études' : 'L\'examen de fin d\'école';
  if (n) { p.flags['exam' + p.age] = 1; queue('exam_prep', { n }); }
};

/* Les morts des proches racontées à la troisième personne (« son chocolat du matin », pas « ton ») */
function third(t, r) {
  if (typeof t !== 'string') return t;
  const F = r && r.gender === 'F';
  const W = w => new RegExp('(?<!\\p{L})' + w + '(?!\\p{L})', 'gu');
  return t.replace(/(?<!\p{L})t'ont(?!\p{L})/gu, 'lui ont').replace(W('te'), 'lui').replace(W('ton'), 'son').replace(W('Ton'), 'Son').replace(W('ta'), 'sa').replace(W('Ta'), 'Sa').replace(W('tes'), 'ses').replace(W('Tes'), 'Ses')
    .replace(/([A-Za-zÀ-ÖØ-öø-ÿ]+)·(e|es)\b/g, (m, b, s) => F ? b + s : b);
}
guardEv('baby_old', s => !!partner());
guardEv('afterwork', s => !!s.p.job);

if (EV.a_journal) EV.a_journal.from = 1800;
if (EV.b_secret) EV.b_secret.from = 1850;

/* Une personne réduite en esclavage ne vit pas les petits événements légers du quotidien (fêtes, talents sportifs, voyages en train…) */
randomEvents = (orig => n => { if (S && S.p && typeof isEnslaved === 'function' && isEnslaved()) return; return orig(n); })(randomEvents);
/* Pas de détection de talent sportif ni d'apprentissage pour une personne réduite en esclavage */
queue = (orig => (id, ctx) => { if (S && S.p && typeof isEnslaved === 'function' && isEnslaved() && ['sp_spotted', 'apprenti', 'sp_offers', 'exam_prep'].includes(id)) return; return orig(id, ctx); })(queue);
