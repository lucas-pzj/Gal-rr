/* ===== GALÈRE v6.25 — UNIVERS SPÉCIAUX, 6 : les pirates des Caraïbes, vers 1700.
   Les vrais ports (Tortuga, Nassau, Port Royal, La Havane, Carthagène, Saint-Pierre, Petit-Goâve, Willemstad), la vraie
   histoire de l'âge d'or de la piraterie, mais avec les légendes en vrai : vaisseau fantôme, sirènes, trésor maudit, kraken.
   Quatre voies : pirate, officier de marine, corsaire avec lettre de marque, marchand ou contrebandier. Ton navire, ton
   équipage, le code des pirates, les pendaisons et les îles au trésor. ===== */

UNIVERSES.push(['pirate', 'Pirates', 'Les Caraïbes vers 1700 : Tortuga, Nassau, Port Royal. Abordages, trésors, marine royale et légendes qui sont peut-être vraies.', 1690]);
UNI_ERAS.pirate = [
  { id: 'pi1', n: 'Le temps des boucaniers', ic: 'fire', col: '#c98a3d', from: 1640, to: 1689, def: 1670, blurb: 'Les boucaniers de Tortuga fument la viande, pillent les Espagnols et ne craignent ni Dieu ni roi. Port Royal est la ville la plus folle du monde.' },
  { id: 'pi2', n: 'L\'Âge d\'or de la piraterie', ic: 'skull', col: '#e0b040', from: 1690, to: 1730, def: 1705, blurb: 'Nassau devient une république de pirates. Les drapeaux noirs flottent partout, et les légendes des mers sont plus vivantes que jamais.' },
  { id: 'pi3', n: 'La chasse aux pirates', ic: 'crown', col: '#5a8fd0', from: 1731, to: 1780, def: 1740, blurb: 'Les marines royales nettoient les Caraïbes. Les derniers pirates se cachent, se rangent ou finissent au bout d\'une corde.' }
];
ACT_CATS.push(['pirate', 'Haute mer']);
const r52U = () => !!(S && S.uni === 'pirate');
const r52Era = (y = yearNow()) => y < 1690 ? 1 : y <= 1730 ? 2 : 3;

/* ---------- Les ports ---------- */
const R52_PORTS = {
  tortuga: { n: 'Tortuga', nat: 'fr', city: ['la Basse-Terre', 'le Port de la Tortue', 'la Taverne du Borgne', 'le Fort de la Roche'], d: 'Le vieux repaire des boucaniers, une île française où la loi s\'arrête au bord du quai.' },
  nassau: { n: 'Nassau', nat: 'en', city: ['le Port', 'la Plage aux Tentes', 'le Fort Nassau', 'la Taverne du Pendu'], d: 'Aux Bahamas, la capitale des pirates. Pas de gouverneur, pas d\'impôts, beaucoup de rhum.' },
  portroyal: { n: 'Port Royal', nat: 'en', city: ['Thames Street', 'le Port', 'Fort Charles', 'la Rue des Tavernes'], d: 'En Jamaïque, la ville anglaise la plus riche et la plus dépravée des Caraïbes. On l\'appelle « la Babylone des mers ».' },
  havane: { n: 'La Havane', nat: 'es', city: ['la Plaza de Armas', 'le Port', 'le quartier du Morro', 'la Calle Obispo'], d: 'Le grand port espagnol de Cuba, d\'où partent les galions chargés d\'or. Très riche, très gardé.' },
  carthagene: { n: 'Carthagène', nat: 'es', city: ['la Vieille Ville', 'le Port des Galions', 'le Fort San Felipe', 'Getsemaní'], d: 'La forteresse espagnole de la côte, avec ses murailles épaisses et ses coffres pleins d\'argent.' },
  stpierre: { n: 'Saint-Pierre', nat: 'fr', city: ['le Mouillage', 'le Fort', 'la Rue Victor', 'le Marché'], d: 'En Martinique, la petite Paris des Antilles : rhum, sucre, marchands et intrigues.' },
  petitgoave: { n: 'Petit-Goâve', nat: 'fr', city: ['le Port', 'la Ville Haute', 'la Pointe', 'le Marché aux Épices'], d: 'Sur la côte de Saint-Domingue, le nouveau repaire des flibustiers français.' },
  willemstad: { n: 'Willemstad', nat: 'nl', city: ['Punda', 'Otrobanda', 'le Fort Amsterdam', 'le Port'], d: 'À Curaçao, le grand comptoir hollandais. On y commerce avec tout le monde, même avec l\'ennemi.' }
};
const R52_NAMES = {
  fr: { m: ['Jean', 'Pierre', 'Jacques', 'François', 'Louis', 'Antoine', 'Nicolas', 'Michel', 'Étienne', 'Guillaume'], f: ['Marie', 'Anne', 'Jeanne', 'Marguerite', 'Catherine', 'Madeleine', 'Louise', 'Françoise', 'Élisabeth', 'Geneviève'], l: ['Le Vasseur', 'Ducasse', 'Lebrun', 'Morel', 'Laffite', 'Grammont', 'Daumont', 'Le Grand', 'Bontemps', 'Lacroix'] },
  en: { m: ['John', 'William', 'Thomas', 'Edward', 'Henry', 'Charles', 'Richard', 'James', 'George', 'Samuel'], f: ['Anne', 'Mary', 'Elizabeth', 'Sarah', 'Margaret', 'Jane', 'Hannah', 'Grace', 'Martha', 'Abigail'], l: ['Hawkins', 'Morgan', 'Smith', 'Turner', 'Fletcher', 'Blake', 'Harper', 'Cooper', 'Bonnet', 'Rackham'] },
  es: { m: ['Diego', 'Juan', 'Francisco', 'Pedro', 'Miguel', 'Alonso', 'Luis', 'Rodrigo', 'Andrés', 'Tomás'], f: ['Isabel', 'María', 'Catalina', 'Ana', 'Juana', 'Inés', 'Leonor', 'Beatriz', 'Elena', 'Lucía'], l: ['de la Vega', 'Morales', 'Herrera', 'Castillo', 'Navarro', 'Ruiz', 'Ortega', 'Salazar', 'Mendoza', 'Delgado'] },
  nl: { m: ['Pieter', 'Jan', 'Willem', 'Hendrik', 'Cornelis', 'Dirk', 'Joost', 'Maarten', 'Gerrit', 'Klaas'], f: ['Anneke', 'Griet', 'Maria', 'Elisabeth', 'Trijntje', 'Neeltje', 'Aaltje', 'Geertruid', 'Hester', 'Lijsbet'], l: ['van Dijk', 'de Graaf', 'Jansen', 'Visser', 'de Vries', 'Bakker', 'van der Berg', 'Smit', 'Mulder', 'de Boer'] }
};
const R52_NAT = { fr: 'français', en: 'anglais', es: 'espagnol', nl: 'hollandais' };
Object.assign(FEM_CUR, { piastres: 1 });
Object.assign(CUR_NAME, { piastres: 'Piastres (pièces de huit)' });
let R52_NEXT = null;
const r52Now = () => { if (R52_NEXT) return R52_NEXT; if (UNI_VIEW !== null) return UNI_VIEW === 'pirate' && typeof draft !== 'undefined' && draft ? { port: draft.port || 'tortuga' } : null; return r52U() && S.p && S.p.pir ? { port: S.p.pir.port } : null; };
namesFor = (orig => function () { const n = r52Now(); if (n) return R52_NAMES[R52_PORTS[n.port].nat]; return orig.apply(this, arguments); })(namesFor);
curAt = (orig => function (y, cc) { const r = orig.apply(this, arguments); if (r52Now() && (cc == null || cc === 'FR')) return Object.assign({}, r, { u: 'piastres', sym: '', f: (r.f || 1) * 4 }); return r; })(curAt);
placeInfo = (orig => function (cc) { const r = orig.apply(this, arguments), n = r52Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R52_PORTS[n.port].n, f: '🏴‍☠️', cities: R52_PORTS[n.port].city }); return r; })(placeInfo);
econOf = (orig => function (cc) { const r = orig.apply(this, arguments), n = r52Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R52_PORTS[n.port].n, f: '🏴‍☠️', cities: R52_PORTS[n.port].city }); return r; })(econOf);
const R52_PJ = [
  [['matelot', 'lavandière du port'], ['docker', 'marchande de poisson'], ['mendiant du port', 'mendiante du port'], ['mousse sans navire', 'servante de taverne']],
  [['charpentier de marine', 'couturière de voiles'], ['tavernier', 'tavernière'], ['pêcheur', 'marchande de fruits'], ['tonnelier', 'cuisinière de bord']],
  [['marchand de rhum', 'marchande de rhum'], ['capitaine de navire marchand', 'patronne de taverne'], ['chirurgien de bord', 'apothicaire'], ['cartographe', 'cartographe']],
  [['armateur', 'armatrice'], ['planteur de canne', 'planteuse de canne'], ['officier du gouverneur', 'veuve d\'armateur'], ['négociant en épices', 'négociante en épices']]
];
parentJob = (orig => function (w, g) { if (R52_NEXT) { const j = pick(R52_PJ[Math.max(0, Math.min(3, w))]); return g === 'F' ? j[1] : j[0]; } return orig.apply(this, arguments); })(parentJob);
const r52Fix = () => { const p = S.p, a = p && p.pir; if (!a) return; const C0 = R52_PORTS[a.port].city; if (!C0.includes(p.city)) p.city = pick(C0); p.dep = null; p.reg = null; };
const R52_WEALTH = ['gens du port, pauvres comme Job', 'famille d\'artisans du port', 'marchands aisés', 'grande famille de planteurs et d\'armateurs'];
nobleBirth = (orig => function () { if (r52Now()) return null; return orig.apply(this, arguments); })(nobleBirth);

/* ---------- Naissance ---------- */
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead, prevA = S && S.p && S.p.pir;
  const uni = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  if (uni !== 'pirate') return orig(o);
  r52Patch();
  const dr = typeof draft !== 'undefined' && draft && draft.uni === 'pirate' ? draft : null;
  const port = (!o.parents && dr && dr.port) || (o.parents && prevA ? prevA.port : '') || pick(Object.keys(R52_PORTS));
  o = Object.assign({}, o, { country: 'FR', city: null, dep: null, reg: null, royal: false, noble: false });
  R52_NEXT = { port }; let r;
  try { r = orig(o); } finally { R52_NEXT = null; }
  const p = S.p;
  p.pir = { port, path: '', rk: 0, xp: 0, ship: -1, crew: 50, nat: R52_PORTS[port].nat, lettre: '', cache: 0, curse: 0, wanted: 0, rep: 0 };
  r52Fix();
  if (!o.parents && S.log) for (const x of S.log.flatMap(e => e.l || [])) if (typeof x[0] === 'string' && /^Situation familiale : /.test(x[0])) x[0] = `Situation familiale : ${R52_WEALTH[Math.max(0, Math.min(3, p.wealth || 0))]}.`;
  if (!o.parents) { say('Univers : les Caraïbes, au temps des pirates. Les galions espagnols, les flibustiers et les marines royales se disputent la mer. Et on raconte que certaines légendes sont vraies.', 'big'); say(R52_PORTS[port].d, 'n'); }
  return r;
})(newLife);
r36BirthTxt = (orig => function () { if (!r52U()) return orig.apply(this, arguments); const p = S.p, n = `${p.first} ${p.last}`, port = (r52Now() || { port: 'tortuga' }).port, P = R52_PORTS[port]; if (!P.city.includes(p.city)) p.city = pick(P.city); return G(`Tu es né à ${P.n} (${p.city}), en ${yearLabel()}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née à ${P.n} (${p.city}), en ${yearLabel()}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`); })(r36BirthTxt);
R36_BIRTH.pirate = ['Ta mère a accouché pendant une tempête. Le vent a arraché le toit de la maison. Tout le monde a dit que tu serais marin.', 'Le jour de ta naissance, un navire pirate est entré au port en tirant des coups de canon. Ce n\'était pas pour toi, mais ton père l\'a pris comme ça.', 'Ton premier cri a couvert le bruit de la taverne d\'à côté. Ce n\'était pas facile.', 'Un vieux marin a lu ton avenir dans les étoiles. Il a vu « beaucoup d\'eau ». Il était ivre.'];

/* ---------- Création ---------- */
creatorNobleHtml = (orig => d => {
  if (d.uni !== 'pirate') return orig(d);
  d.noble = false; d.royal = false; if (!d.port) d.port = 'tortuga';
  const P = R52_PORTS[d.port];
  return `<div class="idcard"><div class="head"><span>Port natal</span><span>${esc(P.n)}</span></div><div class="chips wrap">${Object.keys(R52_PORTS).map(k => `<button class="chip-btn" data-port="${k}" aria-pressed="${d.port === k}">${esc(R52_PORTS[k].n)}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(P.d)}</p></div>`;
})(creatorNobleHtml);
creatorRoyalHtml = (orig => function (d) { if (d && d.uni === 'pirate') return ''; return orig.apply(this, arguments); })(creatorRoyalHtml);
const r52DraftNames = d => { R52_NEXT = { port: d.port || 'tortuga' }; try { draftNames(d); } finally { R52_NEXT = null; } };
wireCreatorRoyal = (orig => (d, paint, keep) => {
  orig(d, paint, keep);
  const H = $('screenHost');
  H.querySelectorAll('[data-port]').forEach(b => b.onclick = () => { keep(); d.port = b.dataset.port; r52DraftNames(d); paint(); });
  H.querySelectorAll('[data-uni]').forEach(b => b.addEventListener('click', () => { if (d.uni === 'pirate') { d.port = d.port || 'tortuga'; d.country = 'FR'; r52DraftNames(d); paint(); } }));
  if (d.uni === 'pirate') ['fCountry', 'fCity', 'fReg', 'fDep', 'fCom', 'fComX'].forEach(id => { const el = $(id); if (!el) return; const box = el.closest('.row2') || el.closest('.field'); if (box) box.style.display = 'none'; });
})(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'pirate') { d.port = pick(Object.keys(R52_PORTS)); d.country = 'FR'; r52DraftNames(d); } return d; })(randomDraft);

/* ---------- Pas la France de Louis XIV ---------- */
uniFict = (orig => function () { return r52U() || orig.apply(this, arguments); })(uniFict);
const R52_KEEP_OFF = new Set(['serf', 'goutteur', 'bailli', 'chevalier', 'sergent_armes', 'vigneron', 'o_licorne', 'paysan', 'journalier', 'berger']);
function r52Patch() { for (const j of JOBS) { if (j.r52) continue; j.r52 = 1; if (!R52_KEEP_OFF.has(j.id)) continue; const w = j.where; j.where = w ? () => !r52U() && w() : () => !r52U(); } }
setTimeout(r52Patch, 0);
const R52_HIDE = new Set(['pol_noble', 'pol_carriere', 'pol_cour', 'emig', 'papiers', 'trip', 'demenager', 'timetravel', 'club', 'tryout', 'invent_sport', 'changepos', 'hotel', 'permis_conduire', 'carnet', 'pvt']);
activityList = (orig => function () { const L = orig.apply(this, arguments); return r52U() ? L.filter(a => !R52_HIDE.has(a.id)) : L; })(activityList);
spAllowed = (orig => function (id) { if (r52U() || UNI_VIEW === 'pirate') return false; return orig.apply(this, arguments); })(spAllowed);
ERA_FIX.unshift(
  [/(?<![\p{L}'])à Versailles(?!\p{L})/gu, () => r52U(), 'au palais du gouverneur'], [/(?<![\p{L}'])de Versailles(?!\p{L})/gu, () => r52U(), 'du palais du gouverneur'],
  [/(?<![\p{L}'])à Paris(?!\p{L})/gu, () => r52U(), 'en Europe'], [/(?<![\p{L}'])de Paris(?!\p{L})/gu, () => r52U(), 'd\'Europe'],
  [/(?<![\p{L}'])la gabelle(?!\p{L})/gu, () => r52U(), 'la taxe du gouverneur']
);

/* ---------- La vraie histoire, et la gazette ---------- */
const R52_HIST = [
  [1655, 'Les Anglais prennent la Jamaïque aux Espagnols. Port Royal commence à grandir, et à boire.'],
  [1668, 'Le capitaine Henry Morgan pille Porto Bello. Il revient à Port Royal en héros, avec des coffres pleins.'],
  [1671, 'Henry Morgan prend Panama. La ville brûle. L\'Espagne hurle, l\'Angleterre fait semblant d\'être fâchée, puis le fait chevalier.'],
  [1692, 'Un tremblement de terre engloutit les deux tiers de Port Royal. Les prêcheurs disent que c\'est la punition divine pour une ville de pécheurs.'],
  [1697, 'La paix de Ryswick. Les corsaires perdent leurs lettres de marque. Beaucoup deviennent pirates, faute de mieux.'],
  [1706, 'Des pirates s\'installent à Nassau. Ils y fondent une sorte de république, sans roi ni gouverneur.'],
  [1715, 'Une flotte espagnole chargée de trésors fait naufrage au large de la Floride. Tous les pirates des Caraïbes se précipitent sur l\'épave.'],
  [1718, 'Le gouverneur Woodes Rogers arrive à Nassau avec le pardon du roi. La même année, Barbe Noire est tué au combat en Caroline.'],
  [1720, 'Le capitaine Calico Jack est capturé en Jamaïque, avec Anne Bonny et Mary Read, deux femmes pirates qui se sont battues jusqu\'au bout.'],
  [1722, 'Bartholomew Roberts, le pirate le plus redouté de son temps, est tué au large de l\'Afrique. L\'âge d\'or touche à sa fin.'],
  [1726, 'Les marines royales pendent des dizaines de pirates chaque année. Les ports pirates se vident.']
];
const R52_NEWS = {
  1: ['La Gazette des Îles : un boucanier de Tortuga affirme avoir mangé un caïman entier. Le caïman n\'a pas été entendu.', 'La Gazette des Îles : les Espagnols promettent une récompense pour chaque flibustier capturé. Les flibustiers trouvent ça flatteur.', 'La Gazette des Îles : on parle d\'un navire qui navigue sans équipage au large de Saint-Domingue. Personne ne veut aller vérifier.'],
  2: ['La Gazette des Îles : un drapeau noir a été vu au large de Nassau. Puis quarante. C\'est un mardi normal.', 'La Gazette des Îles : un capitaine pirate a rendu un navire à son propriétaire, « parce qu\'il était trop moche ». Le propriétaire est vexé.', 'La Gazette des Îles : des marins jurent avoir entendu chanter des sirènes près des îles Vierges. Ils avaient beaucoup bu, mais ils étaient vingt.', 'La Gazette des Îles : le prix du rhum a doublé à Port Royal. Une émeute a été évitée de justesse.'],
  3: ['La Gazette des Îles : la Royal Navy a pendu six pirates à Port Royal. La foule a acheté des tartes.', 'La Gazette des Îles : un ancien pirate a ouvert une école de navigation. Le premier cours s\'appelle « comment ne pas être pendu ».', 'La Gazette des Îles : on raconte que le Hollandais volant a été vu au large de Curaçao. Le gouverneur interdit d\'en parler.']
};

/* ---------- Les voies ---------- */
const R52_PATH = {
  pirate: { n: 'Pirate', d: 'Drapeau noir, abordages et trésors', r: [['Mousse', 'Mousse'], ['Matelot pirate', 'Matelote pirate'], ['Quartier-maître', 'Quartier-maîtresse'], ['Capitaine pirate', 'Capitaine pirate'], ['Roi des pirates', 'Reine des pirates']] },
  marine: { n: 'Officier de marine', d: 'Chasser les pirates pour la Couronne', r: [['Aspirant', 'Aspirante'], ['Enseigne de vaisseau', 'Enseigne de vaisseau'], ['Lieutenant de vaisseau', 'Lieutenante de vaisseau'], ['Capitaine de vaisseau', 'Capitaine de vaisseau'], ['Amiral des Antilles', 'Amirale des Antilles']] },
  corsaire: { n: 'Corsaire', d: 'Pirate avec une licence du roi', r: [['Corsaire débutant', 'Corsaire débutante'], ['Corsaire', 'Corsaire'], ['Capitaine corsaire', 'Capitaine corsaire'], ['Corsaire du Roi', 'Corsaire du Roi'], ['Légende de la course', 'Légende de la course']] },
  marchand: { n: 'Marchand ou contrebandier', d: 'Rhum, sucre, épices et douane', r: [['Colporteur des quais', 'Colporteuse des quais'], ['Marchand', 'Marchande'], ['Armateur', 'Armatrice'], ['Négociant', 'Négociante'], ['Roi du rhum', 'Reine du rhum']] }
};
const R52_SHIP = ['une chaloupe', 'un sloop', 'un brigantin', 'une frégate', 'un vaisseau de ligne'];
const R52_XP = [0, 15, 40, 70, 100];
const r52A = () => S.p && S.p.pir;
const r52T = () => { const a = r52A(); return a && a.path ? gt(R52_PATH[a.path].r[a.rk]) : ''; };
function r52Gain(x) {
  const a = r52A(); a.xp = Math.min(130, a.xp + x); let up = 0;
  while (a.rk < 4 && a.xp >= R52_XP[a.rk + 1]) { a.rk++; up = 1; }
  if (up) say(`Te voilà ${lc1(r52T())}. Dans les tavernes, on parle de toi.`, 'big', 'Haute mer');
  if (a.ship < 0 && a.rk >= 2 && a.path !== 'marine') { a.ship = 1; say('Tu as enfin ton propre navire : un sloop rapide et un peu bancal. Il est à toi.', 'big', 'Haute mer'); }
}
const R52_NATN = { fr: 'la France', en: 'l\'Angleterre', es: 'l\'Espagne', nl: 'la Hollande' };
const R52_ENEMY = { fr: ['en', 'es', 'nl'], en: ['fr', 'es'], es: ['fr', 'en', 'nl'], nl: ['es', 'fr'] };

ACTIVITIES.push({ id: 'r52_vie', cat: 'pirate', ic: 'boat', n: () => r52T() || 'Ta vie aux Caraïbes', d: () => { const a = r52A(); return a ? `${S.p.city}, ${R52_PORTS[a.port].n}` : ''; }, w: 'free', ok: p => !!p.pir && p.age >= 6, why: () => 'Univers pirate', menu: () => r52VieMenu() });
ACTIVITIES.push({ id: 'r52_voie', cat: 'pirate', ic: 'skull', n: () => r52T() || 'Ta voie', d: () => { const a = r52A(); return a && a.path ? R52_PATH[a.path].d : 'Choisis d\'abord une voie'; }, w: 'free', ok: p => !!(p.pir && p.pir.path), why: () => 'Choisis d\'abord une voie', menu: () => r52VoieMenu() });
R43_TAB.pirate = ['Mer', 'boat', ['r52_vie', 'r52_voie']];

function r52VieMenu() {
  const p = S.p, a = p.pir, L = [];
  if (!a.path && p.age >= 13) L.push({ n: 'Choisir ta voie', d: 'Pirate, marine, corsaire, marchand', menu: () => Object.keys(R52_PATH).map(k => ({ n: R52_PATH[k].n, d: R52_PATH[k].d, run: () => r52Start(k) })) });
  else if (a.path) L.push({ n: 'Changer de voie', d: `Aujourd'hui : ${r52T()}`, run: () => { if (a.path === 'pirate' && a.wanted > 2) return ['Ta tête est mise à prix dans tous les ports. On ne quitte pas la piraterie comme ça. Sauf avec le pardon du roi, peut-être.', 'x']; a.path = ''; a.rk = 0; a.xp = 0; return ['Tu poses ton sac sur le quai. Une nouvelle vie commence. Encore une.', 'n']; } });
  L.push({ n: 'Boire à la taverne du port', d: 'Rhum, rumeurs et bagarres', run: () => { if (lim('r52tav', 2)) return ['Le tavernier t\'a coupé le rhum. Il dit que c\'est « pour ton bien ». Il ment, il veut fermer.', 'x']; fx({ money: -EM(rnd(20, 80)), happy: 5 }); if (chance(.25)) { queue(pick(['r52_carte', 'r52_bagarre'])); return ['', 'q']; } return [pick(['Un vieux marin te raconte qu\'il a vu une sirène. Il a les larmes aux yeux. Tu lui paies un verre.', 'Une partie de dés tourne mal. Un couteau se plante dans la table. Tout le monde rit. Tu ris aussi, un peu tard.', 'On chante des chansons de marins jusqu\'à l\'aube. Tu ne connais pas les paroles. Personne ne les connaît vraiment.']), 'g']; } });
  if (a.cache > 0) L.push({ n: 'Déterrer ton trésor', d: `Enterré : ${fmt(a.cache)}`, run: () => { if (chance(.85)) { const g = a.cache; a.cache = 0; fx({ money: g, happy: 8 }); return [`Tu creuses sous le palmier en forme de main. Le coffre est là. Tu récupères ${fmt(g)}.`, 'g']; } const g = a.cache; a.cache = 0; fx({ happy: -12 }); return [`Tu creuses. Rien. Quelqu'un est passé avant toi. Il a laissé un mot : « Merci. » Tu viens de perdre ${fmt(g)}.`, 'b']; } });
  L.push({ n: 'Changer de port', d: `Aujourd'hui : ${R52_PORTS[a.port].n}`, menu: () => Object.keys(R52_PORTS).filter(k => k !== a.port).map(k => ({ n: R52_PORTS[k].n, d: R52_PORTS[k].d, run: () => { if (lim('r52move', 1)) return ['Tu viens déjà de changer de port. Ton mal de mer n\'est même pas passé.', 'x']; if (a.path === 'pirate' && a.wanted > 2 && ['portroyal', 'havane', 'carthagene'].includes(k)) return ['Ta tête est mise à prix là-bas. Y aller, c\'est signer ta pendaison.', 'x']; a.port = k; p.city = pick(R52_PORTS[k].city); fx({ money: -EM(150), happy: rnd(-2, 6) }); return [`Tu embarques comme passager et tu débarques à ${R52_PORTS[k].n}, ${p.city}.`, 'g']; } })) });
  return L;
}
function r52Start(k) {
  const a = r52A(); a.path = k; a.rk = 0; a.xp = 0; fx({ happy: 6 });
  if (k === 'marine') { a.ship = -1; return [`Tu t'engages dans la marine de ${R52_NATN[a.nat]}. On te donne un uniforme qui gratte, un hamac et un règlement de trois cents articles. L'article premier : « Obéir. »`, 'big']; }
  if (k === 'corsaire') { a.lettre = a.nat; return [`Tu obtiens une lettre de marque de ${R52_NATN[a.nat]} : le droit de piller les navires ennemis, au nom du roi. La différence avec un pirate ? Un papier. Et la part du roi.`, 'big']; }
  if (k === 'marchand') { a.ship = 0; return ['Tu achètes une chaloupe d\'occasion, trois tonneaux de rhum et un registre. Tu es marchand. Le reste, c\'est de la négociation.', 'big']; }
  return ['Tu signes les articles du capitaine : une part du butin pour chacun, une jambe de bois payée en cas d\'accident, et pas de jeux d\'argent à bord. Bienvenue chez les pirates.', 'big'];
}
function r52VoieMenu() {
  const p = S.p, a = p.pir, L = [];
  const fight = (base, extra) => chance(base + a.rk * .06 + Math.max(0, a.ship) * .04 + a.crew / 500 + p.st.health / 700 + (extra || 0));
  if (a.path === 'pirate') {
    L.push({ n: 'Aborder un navire marchand', d: 'Drapeau noir et grappins', danger: 1, run: () => {
      if (lim('r52abord', 2)) return ['L\'équipage a besoin de réparer la coque. Et de dormir.', 'x'];
      if (fight(.45)) { const g = EM(rnd(800, 3000) * (1 + a.rk / 2)); fx({ money: Math.round(g * .6), happy: 6 }); a.crew = clamp(a.crew + 4); a.wanted++; r52Gain(rnd(6, 10)); return [`${pick(['Vous hissez le drapeau noir. Le navire marchand se rend sans tirer un coup. Le capitaine t\'offre même un verre.', 'Abordage sanglant, grappins et sabres. Mais à la fin, la cale est à vous : épices, soie et rhum.', 'Le navire était plein de… perroquets. Trois cents perroquets. Vous les revendez quand même.'])} Ta part, selon le code : ${fmt(Math.round(g * .6))}.`, 'g']; }
      if (chance(.06)) { die('dans un abordage qui a mal tourné, un sabre à la main et un juron à la bouche.'); return ['…', 'b']; }
      fx({ health: -rnd(10, 22), happy: -5 }); a.crew = clamp(a.crew - 8); return ['Le marchand avait des canons cachés. Vous fuyez sous la mitraille. L\'équipage râle contre toi.', 'b'];
    } });
    L.push({ n: 'Enterrer ton butin', d: 'Sur une île que toi seul·e connais', run: () => { const g = Math.min(p.money, EM(2000 * (1 + a.rk))); if (g <= 0) return ['Tu n\'as rien à enterrer. À part tes rêves.', 'x']; fx({ money: -g }); a.cache += g; return [`Tu enterres ${fmt(g)} sous un palmier en forme de main, sur une petite île. Tu dessines une carte. Tu la caches dans ta botte.`, 'n']; } });
    L.push({ n: 'Partager le butin selon le code', d: `Loyauté de l'équipage : ${a.crew}/100`, run: () => { if (lim('r52code', 1)) return ['Le partage a déjà eu lieu cette année. Le quartier-maître tient les comptes.', 'x']; const c = Math.min(p.money, EM(500 * (1 + a.rk))); fx({ money: -c }); a.crew = clamp(a.crew + 15); return ['Tu partages le butin à parts égales, comme le veut le code. L\'équipage chante ton nom. Le cuisinier pleure.', 'g']; } });
    if (a.wanted >= 2 && r52Era() >= 2) L.push({ n: 'Demander le pardon du roi', d: 'Raccrocher, contre l\'amnistie', run: () => { if (chance(.6)) { a.wanted = 0; a.path = ''; a.rk = 0; a.xp = 0; fx({ happy: 5 }); return ['Tu acceptes le pardon du roi. Tu signes, tu jures de ne plus recommencer. Tu gardes ton sabre, au cas où.', 'big']; } return ['Le gouverneur refuse ton pardon : tu as trop de sang sur les mains. Il te laisse une semaine pour quitter l\'île.', 'b']; } });
  } else if (a.path === 'marine') {
    L.push({ n: 'Patrouiller contre les pirates', d: 'Pour la Couronne et la prime', danger: 1, run: () => {
      if (lim('r52patr', 2)) return ['Ton navire est au carénage. Les pirates en profitent, évidemment.', 'x'];
      if (fight(.5)) { const g = EM(rnd(600, 2000) * (1 + a.rk / 3)); fx({ money: g, happy: 5 }); r52Gain(rnd(6, 10)); return [`${pick(['Vous rattrapez un sloop pirate après deux jours de chasse. Les pirates se rendent. Tu touches ta part de prise.', 'Combat au canon au large de la Jamaïque. Le pirate coule, son équipage nage vers vous en criant « pitié ».'])} Prime : ${fmt(g)}.`, 'g']; }
      if (chance(.05)) { die('dans un combat naval contre des pirates, au poste, comme le veut le règlement.'); return ['…', 'b']; }
      fx({ health: -rnd(8, 18) }); return ['Les pirates vous attirent sur un banc de sable. Votre navire s\'échoue. Vous attendez la marée en jurant.', 'b'];
    } });
    L.push({ n: 'Escorter un convoi de sucre', d: 'Ennuyeux, mais payé', run: () => { if (lim('r52esc', 1)) return ['Un convoi par an, c\'est déjà beaucoup de sucre.', 'x']; fx({ money: EM(rnd(500, 1200)) }); r52Gain(4); return ['Trois semaines à surveiller des navires lents et pleins de sucre. Rien ne se passe. Ton rapport fait deux lignes.', 'n']; } });
    L.push({ n: 'Juger des pirates capturés', d: 'La corde, ou la clémence', run: () => { if (lim('r52juge', 1)) return ['Le tribunal ne siège qu\'une fois par an.', 'x']; queue('r52_jugement'); return ['', 'q']; } });
  } else if (a.path === 'corsaire') {
    const foe = R52_ENEMY[a.lettre || a.nat];
    L.push({ n: 'Attaquer un navire ennemi', d: `Ennemis de ${R52_NATN[a.lettre || a.nat]}`, danger: 1, run: () => {
      if (lim('r52cors', 2)) return ['Ta lettre de marque n\'autorise pas plus de folies cette année. Enfin, tu fais semblant d\'y croire.', 'x'];
      const e = pick(foe);
      if (fight(.48)) { const g = EM(rnd(900, 3200) * (1 + a.rk / 2)); fx({ money: Math.round(g * .5), happy: 5 }); r52Gain(rnd(6, 10)); return [`Tu prends un navire ${R52_NAT[e]} après un combat éclair. Le roi prend sa part, l'armateur la sienne, et toi ${fmt(Math.round(g * .5))}.`, 'g']; }
      if (chance(.05)) { die(`dans un combat contre un navire ${R52_NAT[e]}, au nom du roi, qui ne le saura jamais.`); return ['…', 'b']; }
      fx({ health: -rnd(8, 20) }); return [`Le navire ${R52_NAT[e]} était un vaisseau de guerre déguisé. Tu t'en sors en abandonnant ta prise et ta fierté.`, 'b'];
    } });
    L.push({ n: 'Attaquer n\'importe qui', d: 'Ta lettre ne couvre pas ça', danger: 1, run: () => { if (lim('r52cors2', 1)) return ['Une seule bêtise par an, même pour toi.', 'x']; const g = EM(rnd(1000, 3000)); fx({ money: g }); a.wanted += 2; r52Gain(5); return [`Tu attaques un navire de ton propre camp. ${fmt(g)} de butin. Mais pour ta propre couronne, tu viens de devenir un pirate.`, 'b']; } });
  } else if (a.path === 'marchand') {
    L.push({ n: 'Faire du commerce', d: 'Rhum, sucre, tabac, épices', run: () => {
      if (lim('r52com', 2)) return ['Tes entrepôts sont vides et tes clients aussi.', 'x'];
      const mise = EM(400 * (1 + a.rk)); if (p.money < mise) return [`Il te faut ${fmt(mise)} de marchandises.`, 'x'];
      fx({ money: -mise });
      if (chance(.6 + a.rk * .05)) { const g = Math.round(mise * (1.5 + Math.random() * 1.2)); fx({ money: g, happy: 4 }); r52Gain(rnd(5, 8)); return [`${pick(['Tu achètes du sucre à Saint-Pierre et tu le revends à Willemstad. Les Hollandais paient bien, et vite.', 'Ton rhum de Jamaïque fait fureur à Tortuga. Les boucaniers en redemandent.', 'Tes épices arrivent intactes à La Havane. Les Espagnols paient en argent du Mexique.'])} Tu reviens avec ${fmt(g)}.`, 'g']; }
      fx({ happy: -5 }); return [pick(['Des pirates arraisonnent ton navire. Ils prennent tout, et te laissent une bouteille de rhum « pour le chemin ».', 'Une tempête fait passer ta cargaison par-dessus bord. Les poissons sont saouls pendant une semaine.']), 'b'];
    } });
    L.push({ n: 'Faire de la contrebande', d: 'Sans payer la douane du roi', danger: 1, run: () => { if (lim('r52contre', 1)) return ['Les douaniers te surveillent. Fais-toi oublier cette année.', 'x']; if (chance(.55 + a.rk * .05)) { const g = EM(rnd(1200, 4000)); fx({ money: g, happy: 5 }); r52Gain(6); return [`Tu débarques ta cargaison dans une crique, la nuit, à la lanterne. Pas de douane, pas de question. ${fmt(g)} de bénéfice.`, 'g']; } fx({ money: -Math.min(p.money, EM(2000)) }); p.record = (p.record || 0) + 1; return ['Les douaniers t\'attendaient dans la crique. Amende, confiscation et une nuit au cachot du fort.', 'b']; } });
    if (a.ship < 4) L.push({ n: 'Acheter un plus grand navire', d: `Aujourd'hui : ${a.ship >= 0 ? R52_SHIP[a.ship] : 'aucun'}`, run: () => { const c = EM(3000 * (a.ship + 2)); if (p.money < c) return [`Il te faut ${fmt(c)} pour ${R52_SHIP[a.ship + 1]}.`, 'x']; fx({ money: -c }); a.ship++; r52Gain(4); return [`Tu achètes ${R52_SHIP[a.ship]}. Tu le baptises avec une bouteille de rhum. Tu bois la moitié avant.`, 'g']; } });
  }
  if (a.path !== 'marchand' && a.ship >= 0 && a.ship < 4 && a.path !== 'marine') L.push({ n: 'Améliorer ton navire', d: `Aujourd'hui : ${R52_SHIP[a.ship]}`, run: () => { const c = EM(3500 * (a.ship + 1)); if (p.money < c) return [`Il te faut ${fmt(c)} pour ${R52_SHIP[a.ship + 1]}.`, 'x']; fx({ money: -c }); a.ship++; return [`Tu t'empares d'un plus gros bateau, au port ou ailleurs. Te voilà avec ${R52_SHIP[a.ship]}.`, 'g']; } });
  return L;
}

/* ---------- Légendes et malédictions ---------- */
ev({ id: 'r52_fantome', title: 'Le vaisseau fantôme', if: s => r52U() && !!s.p.pir && s.p.age >= 12,
  t: () => 'Une nuit sans lune, un navire aux voiles déchirées glisse à côté du tien, sans un bruit. À la barre, un capitaine squelettique te regarde. On dit que c\'est le Hollandais volant, condamné à errer jusqu\'à la fin des temps.',
  c: [['Saluer le capitaine', () => { fx({ happy: 4 }); S.p.pir.rep = clamp(S.p.pir.rep + 4); return ['Tu lèves ton chapeau. Le capitaine fantôme te rend ton salut, lentement. Le navire disparaît dans la brume. Ton équipage ne parlera plus jamais de cette nuit.', 'big']; }],
    ['Tirer au canon', () => { if (chance(.5)) { fx({ health: -10, happy: -8 }); S.p.pir.curse++; return ['Le boulet traverse le navire fantôme comme de la fumée. Le capitaine sourit. Depuis, tes voiles se déchirent à chaque tempête. Tu es maudit·e.', 'b']; } return ['Le boulet se perd dans le noir. Le navire s\'évanouit. Tout l\'équipage jure qu\'il n\'a rien vu. Tout le monde ment.', 'n']; }],
    ['Te cacher dans la cale', () => ['Tu passes la nuit dans la cale, entre deux tonneaux de rhum. Au matin, le navire fantôme a disparu. Les tonneaux aussi, en partie.', 'n']]] });
ev({ id: 'r52_sirene', title: 'Le chant des sirènes', if: s => r52U() && !!s.p.pir && s.p.age >= 14,
  t: () => 'Près d\'un récif, un chant monte de l\'eau. Il est si beau que l\'équipage arrête de ramer. Des formes argentées nagent autour du navire. Les anciens crient de se boucher les oreilles.',
  c: [['Te boucher les oreilles avec de la cire', () => { fx({ happy: 2 }); return ['Tu te bouches les oreilles et tu tiens la barre. Le navire passe le récif. Derrière vous, le chant devient un hurlement de colère.', 'g']; }],
    ['Écouter le chant', () => { if (chance(.5)) { fx({ happy: 15 }); return ['Tu écoutes. Une sirène sort la tête de l\'eau et te sourit. Elle te lance une perle noire, puis disparaît. Tu n\'as jamais rien entendu d\'aussi beau.', 'big']; } fx({ health: -20 }); if (S.p.st.health <= 0) { die('noyé·e en suivant le chant des sirènes. Ton équipage jure que tu souriais.'); return ['…', 'b']; } return ['Tu plonges sans réfléchir. Ton équipage te repêche de justesse, à moitié noyé·e. Tu entends encore le chant la nuit.', 'b']; }]] });
ev({ id: 'r52_maudit', title: 'Le trésor maudit', if: s => r52U() && !!s.p.pir && s.p.age >= 16,
  t: () => 'Sur l\'île aux Crânes, au fond d\'une grotte, un coffre plein de pièces d\'or anciennes. Gravé sur le couvercle : « Qui prend l\'or prend la malédiction. » Les pièces sont froides comme la glace.',
  c: [['Prendre l\'or', () => { const g = EM(rnd(6000, 15000)); fx({ money: g, happy: 10 }); S.p.pir.curse += 2; return [`Tu remplis tes poches : ${fmt(g)}. Le soir même, la lune devient rouge. Ton perroquet refuse de te parler. Quelque chose a commencé.`, 'big']; }],
    ['Laisser le coffre', () => { fx({ happy: -2 }); return ['Tu refermes le coffre et tu sors de la grotte à reculons. Ton équipage te traite de lâche. Trois ans plus tard, tu apprends que ceux qui l\'ont pris sont tous morts.', 'n']; }]] });
ev({ id: 'r52_malediction', title: 'La malédiction', if: s => r52U() && !!(s.p.pir && s.p.pir.curse > 0),
  t: () => 'La malédiction te rattrape : rats dans la cale, vents contraires, rhum qui tourne au vinaigre. Une vieille femme de Tortuga dit qu\'elle peut la lever. Ou que tu peux rendre ce que tu as pris.',
  c: [['Payer la vieille femme', () => { const c = Math.min(S.p.money, EM(2500)); fx({ money: -c }); if (chance(.6)) { S.p.pir.curse = 0; return ['Elle brûle des herbes, crache trois fois et t\'arrache un cheveu. Le lendemain, le vent tourne enfin. La malédiction est levée.', 'g']; } return ['Elle prend ton argent, brûle des herbes, et s\'enfuit par la fenêtre. La malédiction, elle, reste.', 'b']; }],
    ['Rendre l\'or à l\'île', () => { const c = Math.min(S.p.money, EM(6000)); fx({ money: -c, happy: 5 }); S.p.pir.curse = 0; return ['Tu retournes sur l\'île aux Crânes et tu jettes l\'or dans le coffre. Le couvercle se referme tout seul. Sur le chemin du retour, il fait enfin beau.', 'big']; }],
    ['L\'ignorer', () => { fx({ health: -8, happy: -6 }); return ['Tu fais comme si de rien n\'était. Ton mât casse le lendemain. Ton équipage commence à murmurer.', 'b']; }]] });
ev({ id: 'r52_kraken', title: 'Le kraken', if: s => r52U() && !!(s.p.pir && s.p.pir.path && s.p.pir.path !== 'marchand' || s.p.pir && s.p.pir.ship >= 1),
  t: () => 'La mer se met à bouillir. Des tentacules énormes sortent de l\'eau et s\'enroulent autour du navire. Le kraken existe, et il a faim.',
  c: [['Tirer tous les canons', () => { if (chance(.35 + Math.max(0, S.p.pir.ship) * .08)) { fx({ happy: 15 }); S.p.pir.rep = clamp(S.p.pir.rep + 10); S.p.fame = clamp((S.p.fame || 0) + 8); S.p.flags.r52kraken = 1; return ['Tous les canons tirent en même temps. Le kraken lâche prise et replonge dans un hurlement. Dans toutes les tavernes des Caraïbes, on boit à ta santé.', 'big']; } fx({ health: -rnd(15, 30) }); S.p.pir.crew = clamp(S.p.pir.crew - 20); if (S.p.st.health <= 0) { die('emporté·e par le kraken, avec la moitié du navire. On n\'a retrouvé que ton chapeau.'); return ['…', 'b']; } return ['Le kraken arrache le mât et la moitié de l\'équipage avant de disparaître. Vous rentrez au port à la rame.', 'b']; }],
    ['Lui jeter la cargaison', () => { fx({ money: -Math.min(S.p.money, EM(1500)) }); return ['Tu fais jeter toute la cargaison par-dessus bord. Le kraken s\'en contente. Tu as perdu une fortune et gagné une vie.', 'n']; }]] });

/* ---------- La vie en mer ---------- */
ev({ id: 'r52_carte', title: 'Une carte au trésor', if: s => r52U() && !!s.p.pir,
  t: () => 'Un vieux pirate mourant te glisse une carte jaunie dans la main. Une croix rouge, une île en forme de crâne, et ces mots : « Trois pas vers le soleil couchant. »',
  c: [['Partir à la chasse au trésor', () => { if (chance(.4)) { const g = EM(rnd(4000, 12000)); fx({ money: g, happy: 12 }); return [`Trois pas vers le soleil couchant, et ta pelle tape dans un coffre. ${fmt(g)} en doublons espagnols !`, 'big']; } fx({ happy: -5, money: -EM(300) }); return ['Tu creuses toute l\'île. Tu ne trouves qu\'une vieille botte et un crabe vexé. La carte était à l\'envers.', 'b']; }],
    ['La revendre', () => { const g = EM(rnd(200, 600)); fx({ money: g }); return [`Un marchand te l'achète ${fmt(g)}. Tu ne sauras jamais si elle était vraie. Tu y penses souvent.`, 'n']; }]] });
ev({ id: 'r52_bagarre', title: 'Bagarre de taverne', if: s => r52U() && !!s.p.pir,
  t: () => 'Un marin ivre t\'accuse d\'avoir triché aux dés. Il sort un couteau. Toute la taverne recule pour faire de la place.',
  c: [['Te battre', () => { if (chance(.5 + S.p.st.health / 400)) { fx({ happy: 6 }); S.p.pir.rep = clamp(S.p.pir.rep + 3); return ['Tu l\'envoies valser sur une table, qui s\'écroule. Le tavernier te fait payer la table, et t\'offre un verre.', 'g']; } fx({ health: -rnd(8, 18) }); return ['Il frappe le premier. Tu te réveilles dehors, dans le caniveau, sans ta bourse.', 'b']; }],
    ['Lui payer un verre', () => { fx({ money: -EM(30), happy: 3 }); return ['Tu lui paies un verre. Il pleure, te serre dans ses bras et te raconte toute sa vie. Elle est longue.', 'n']; }]] });
ev({ id: 'r52_mutinerie', title: 'La mutinerie', if: s => r52U() && !!(s.p.pir && s.p.pir.path && s.p.pir.ship >= 1),
  t: () => 'L\'équipage est à bout : pas de butin, pas de rhum, trop de travail. Un soir, le maître d\'équipage te tend une feuille avec une tache noire : la marque des mutins.',
  c: [['Calmer l\'équipage avec du rhum et des promesses', () => { const c = Math.min(S.p.money, EM(1500)); fx({ money: -c }); S.p.pir.crew = clamp(S.p.pir.crew + 20); return ['Tu ouvres les tonneaux de rhum et tu promets un butin énorme. L\'équipage chante. Tu as gagné du temps, pas forcément plus.', 'n']; }],
    ['Affronter les meneurs', () => { if (chance(.5 + S.p.pir.rk * .08)) { S.p.pir.crew = clamp(S.p.pir.crew + 10); return ['Tu affrontes le maître d\'équipage devant tout le monde. Il recule. L\'équipage se range derrière toi. La mutinerie est finie.', 'big']; } S.p.pir.ship = -1; fx({ health: -10, happy: -15 }); return ['Les mutins gagnent. Ils te déposent sur une île déserte avec une bouteille d\'eau et un pistolet à une balle. Un pêcheur te récupère trois semaines plus tard.', 'b']; }]] });
ev({ id: 'r52_jugement', title: 'Le tribunal', if: s => r52U() && !!s.p.pir,
  t: () => 'Six pirates capturés sont devant le tribunal de l\'amirauté. Le plus jeune a quinze ans. La loi dit : la corde pour tous. Tu as voix au chapitre.',
  c: [['Appliquer la loi', () => { r52Gain(6); fx({ happy: -6 }); return ['Les six sont pendus à l\'aube, sur le quai. La foule applaudit. Tu ne dors pas très bien cette nuit-là.', 'n']; }],
    ['Demander la grâce pour le plus jeune', () => { if (chance(.6)) { fx({ happy: 6 }); return ['Le juge accorde la grâce au plus jeune. Des années plus tard, il deviendra un capitaine marchand honnête. Il t\'écrira chaque Noël.', 'g']; } return ['Le juge refuse. Le plus jeune te regarde jusqu\'au bout. Tu n\'oublieras jamais ce regard.', 'b']; }]] });
ev({ id: 'r52_scorbut', title: 'Le scorbut', if: s => r52U() && !!(s.p.pir && s.p.pir.path),
  t: () => 'Trois mois en mer sans fruits frais. Tes gencives saignent, tes dents bougent. Le scorbut ravage l\'équipage.',
  c: [['Faire escale pour trouver des citrons', () => { fx({ health: 4 }); return ['Vous accostez sur une île pleine de citronniers. Tout l\'équipage mange des citrons pendant trois jours. Les grimaces sont spectaculaires, mais tout le monde guérit.', 'g']; }],
    ['Continuer, on n\'a pas le temps', () => { fx({ health: -rnd(10, 20) }); S.p.pir.crew = clamp(S.p.pir.crew - 10); return ['Vous continuez. Deux marins meurent en route. Tu perds une dent. L\'équipage te le reproche à voix basse.', 'b']; }]] });
const R52_EVT = ['r52_fantome', 'r52_sirene', 'r52_maudit', 'r52_kraken', 'r52_carte', 'r52_bagarre', 'r52_mutinerie', 'r52_scorbut'];
const R52_SC = ['Ton perroquet a appris un nouveau mot. C\'est un juron. Il le répète devant le gouverneur.', 'Un singe a volé ton chapeau sur le quai. Tout le port l\'a vu. Tu ne l\'as jamais récupéré.', 'Ce soir, la mer est si calme que les étoiles s\'y reflètent. Même les pirates se taisent.', 'Un vieux marin te montre comment faire un nœud de chaise les yeux fermés. Tu t\'attaches au mât par erreur.', 'La taverne du port a un nouveau rhum, si fort qu\'il fait pleurer les capitaines.'];

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead || !r52U() || !p.pir) return; const a = p.pir, y = yearNow();
  r52Fix();
  for (const [hy, t] of R52_HIST) if (hy === y && p.age >= 6) say(t, 'big', 'Histoire');
  if (p.age >= 6 && chance(.25)) say(pickFresh(R52_NEWS[r52Era()], 'n52_' + r52Era()), 'n', 'Gazette des Îles');
  else if (p.age >= 6 && chance(.12)) say(pickFresh(R52_SC, 'n52s'), 'n', 'Caraïbes');
  if (p.prison) return;
  if (a.curse > 0 && chance(.35)) { queue('r52_malediction'); return; }
  if (a.path === 'pirate' && a.wanted >= 3 && r52Era() === 3 && chance(.15)) { queue('r52_capture'); return; }
  if (a.path === 'corsaire' && chance(.06)) { queue('r52_paix'); return; }
  if (a.crew < 25 && a.ship >= 1 && chance(.3)) { queue('r52_mutinerie'); return; }
  if (p.age >= 10 && chance(.25)) queue(pick(R52_EVT));
})(crimeYear);
ev({ id: 'r52_capture', title: 'Capturé·e', if: s => r52U() && !!s.p.pir,
  t: () => 'La Royal Navy te tombe dessus dans une crique. Les soldats t\'encerclent. On t\'emmène à Port Royal, enchaîné·e. Le juge a déjà préparé la corde.',
  c: [['Tenter de t\'évader', () => { if (chance(.4)) { S.p.pir.wanted = 1; fx({ happy: 10 }); return ['La nuit avant le procès, tu crochètes la serrure avec une arête de poisson. Tu sautes du fort dans la mer. Au matin, ta légende a doublé.', 'big']; } die('pendu·e au bout d\'une corde, sur le quai de Port Royal, sous les applaudissements de la foule. Tes derniers mots ont fait rire tout le monde.'); return ['…', 'b']; }],
    ['Plaider ta cause', () => { if (chance(.3 + S.p.st.smarts / 300)) { S.p.pir.wanted = 0; S.p.pir.path = ''; S.p.pir.rk = 0; return ['Ton discours est si beau que le juge t\'accorde la grâce. Tu sors du tribunal libre, sans navire, sans équipage, mais vivant·e.', 'big']; } die('pendu·e à Port Royal, malgré un très beau discours. Le juge a avoué plus tard qu\'il avait pleuré.'); return ['…', 'b']; }]] });
ev({ id: 'r52_paix', title: 'La paix est signée', if: s => r52U() && !!(s.p.pir && s.p.pir.path === 'corsaire'),
  t: () => 'Les rois d\'Europe ont signé la paix. Ta lettre de marque ne vaut plus rien. Des milliers de corsaires se retrouvent sans travail du jour au lendemain.',
  c: [['Devenir pirate', () => { const a = S.p.pir; a.path = 'pirate'; a.rk = Math.min(a.rk, 3); a.wanted++; return ['Tu brûles ta lettre de marque et tu hisses le drapeau noir. Même métier, mais sans le roi. Et avec la corde au bout.', 'big']; }],
    ['Devenir marchand', () => { const a = S.p.pir; a.path = 'marchand'; a.rk = Math.max(1, a.rk - 1); return ['Tu transformes ton navire de guerre en navire marchand. Les canons deviennent des tonneaux de rhum. C\'est moins excitant, mais on dort mieux.', 'n']; }],
    ['Attendre la prochaine guerre', () => ['Tu attends dans les tavernes de Tortuga. Il y a toujours une prochaine guerre. Elle arrive dans deux ans.', 'n']]] });

/* ---------- Métiers des ports ---------- */
JOB_CATS.ports = 'Métiers des ports';
const r52J = () => r52U();
JOBS.push(
  J('pi_docker', 'ports', 5000, ['Docker', 'Docker'], { age: 14, minH: 45, where: r52J }),
  J('pi_voilier', 'ports', 7000, L([['Apprenti voilier', 'Apprentie voilière'], .8], [['Maître voilier', 'Maîtresse voilière'], 1.5]), { age: 14, where: r52J }),
  J('pi_charp', 'ports', 8000, L([['Charpentier de marine', 'Charpentière de marine'], 1], [['Maître charpentier du chantier', 'Maîtresse charpentière du chantier'], 1.8]), { age: 15, where: r52J }),
  J('pi_canon', 'ports', 9000, ['Canonnier', 'Canonnière'], { age: 16, minH: 50, where: r52J }),
  J('pi_chir', 'ports', 14000, ['Chirurgien de bord', 'Chirurgienne de bord'], { age: 20, minS: 55, where: r52J }),
  J('pi_coq', 'ports', 6000, ['Cuisinier de bord', 'Cuisinière de bord'], { age: 14, where: r52J }),
  J('pi_carto', 'ports', 11000, ['Cartographe des îles', 'Cartographe des îles'], { age: 18, minS: 55, where: r52J }),
  J('pi_tav', 'ports', 9000, L([['Serveur de taverne', 'Serveuse de taverne'], .8], [['Tavernier du port', 'Tavernière du port'], 1.6]), { age: 14, where: r52J }),
  J('pi_rhum', 'ports', 10000, L([['Distillateur de rhum', 'Distillatrice de rhum'], 1], [['Maître rhumier', 'Maîtresse rhumière'], 2]), { age: 16, where: r52J }),
  J('pi_pilote', 'ports', 12000, ['Pilote du port', 'Pilote du port'], { age: 20, where: r52J }),
  J('pi_douane', 'ports', 11000, L([['Commis des douanes', 'Commise des douanes'], 1], [['Receveur des douanes du roi', 'Receveuse des douanes du roi'], 2]), { age: 18, clean: true, where: r52J }),
  J('pi_perro', 'ports', 5000, ['Dresseur de perroquets', 'Dresseuse de perroquets'], { age: 12, where: r52J })
);

/* ---------- Statut, fiche, légende ---------- */
status = (orig => () => { const r = orig(); const p = S.p; if (r52U() && p && p.pir && !S.dead && !p.prison) { const i = r.lastIndexOf(' · '); if (i > 0) return `${r.slice(0, i)} · ⚓ ${R52_PORTS[p.pir.port].n}`; } return r; })(status);
r43Info = (orig => function () {
  const p = S.p, a = p && p.pir; if (!r52U() || !a) return orig.apply(this, arguments);
  const E = UNI_ERAS.pirate[r52Era() - 1];
  return `<div class="card kv">${kv('Port', esc(R52_PORTS[a.port].n))}${kv('Quartier', esc(p.city))}${kv('Époque', esc(E.n))}${kv('Ta voie', esc(a.path ? r52T() : p.age < 13 ? 'Trop jeune pour choisir' : 'Aucune pour l\'instant'))}${kv('Navire', esc(a.ship >= 0 ? R52_SHIP[a.ship] : 'Aucun'))}${a.path === 'corsaire' ? kv('Lettre de marque', esc(R52_NATN[a.lettre || a.nat])) : ''}${a.cache ? kv('Trésor enterré', esc(fmt(a.cache))) : ''}${a.curse ? kv('Malédiction', 'Oui') : ''}${barKV(`Équipage (${a.crew})`, a.crew, '--good')}${a.wanted ? barKV(`Tête mise à prix (${a.wanted})`, Math.min(100, a.wanted * 20), '--bad') : ''}</div>`;
})(r43Info);
ribbon = (orig => function () { const p = S.p, a = p && p.pir; if (a && a.path && a.rk >= 4) return r52T(); if (p && p.flags && p.flags.r52kraken) return G('Tueur de kraken', 'Tueuse de kraken'); return orig.apply(this, arguments); })(ribbon);
faithFor = (orig => function () { const n = r52Now(); if (n) { const nat = R52_PORTS[n.port].nat; return chance(.08) ? 'sans' : (nat === 'en' || nat === 'nl') ? 'protestant' : 'catholique'; } return orig.apply(this, arguments); })(faithFor);
/* l'écriture « ·e » de la cause de mort est résolue aussi sur la tombe */
die = (orig => function (cause) { return orig.call(this, typeof gResolve === 'function' ? gResolve(cause) : cause); })(die);
['ma_corvee', 'ma_tournoi', 'ma_dime'].forEach(id => { const e = EV[id]; if (!e) return; const o = e.if; e.if = (s, c) => !r52U() && (!o || o(s, c)); });
ERA_FIX.unshift([/faire ton tour de France/g, () => r52U(), 'faire le tour des îles'], [/ton tour de France/g, () => r52U(), 'ton tour des îles']);
