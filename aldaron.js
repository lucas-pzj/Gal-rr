/* ===== GALÈRE v6.19 — Les mondes au sérieux (2/4) : Aldaron, un monde à part entière =====
   Fini la France déguisée : cinq royaumes (un par peuple), deux cités libres et les Marches Sauvages, chacun avec
   ses villes, sa monnaie et son pouvoir. Chaque peuple a ses prénoms, sa durée de vie (les elfes traversent les
   siècles), ses talents et ses métiers. Les royaumes se font la guerre et signent des traités, les couples mixtes
   font jaser, la cour et les conseils remplacent la politique française, et les jeux d'Aldaron remplacent la soule. ===== */

/* ---------- La carte d'Aldaron ---------- */
const R46_RL = {
  valcorne: { n: 'Royaume de Valcorne', s: 'Valcorne', race: 'humain', kind: 'royaume', cur: 'couronnes',
    city: ['Valcorne-la-Haute', 'Pont-aux-Rois', 'Fauchemont', 'Clairbois', 'Brumeval', 'Gué-du-Roi'],
    d: 'Le grand royaume des humains : blés dorés, châteaux et intrigues de cour. On y paie en couronnes.',
    away: 'Ta famille ne vit pas sur les terres de ton peuple : vous habitez le royaume de Valcorne, chez les humains, qui te trouvent un peu exotique.',
    fiefs: ['Hautval', 'Rochebrune', 'Corbeval', 'Fauchemont', 'Malombre', 'Pierrelune', 'Ventaillon', 'Gué-Noir'] },
  sylvae: { n: 'Royaume de Sylvaë', s: 'Sylvaë', race: 'elfe', kind: 'royaume', cur: 'lunes',
    city: ['Lumeval', 'Hautes-Branches', 'Bois-d\'Argent', 'Clairsource', 'Aerdel'],
    d: 'La forêt éternelle des elfes, ses cités dans les arbres et sa reine millénaire. On y paie en lunes d\'argent.',
    away: 'Ta famille ne vit pas sur les terres de ton peuple : vous habitez Sylvaë, chez les elfes, qui trouvent que tu marches trop fort.',
    fiefs: ['Feuillargent', 'Chantelune', 'Aubefeuille', 'Rosebruine', 'Lameclaire'] },
  grimmholt: { n: 'Royaume de Grimmholt', s: 'Grimmholt', race: 'nain', kind: 'royaume', cur: 'runes',
    city: ['Grimmholt-sous-Roche', 'Forgeardente', 'Mine-Profonde', 'Barak-Dur', 'Mille-Marches'],
    d: 'Le royaume nain creusé sous la montagne : forges, mines et rancunes millénaires. On y paie en runes de fer.',
    away: 'Ta famille ne vit pas sur les terres de ton peuple : vous habitez Grimmholt, sous la montagne, où les plafonds sont trop bas pour tout le monde sauf les nains.',
    fiefs: ['Rochedur', 'Forgeval', 'Brisepierre', 'Enclume-Haute', 'Mine-Grise'] },
  terres: { n: 'Terres Brûlées', s: 'les Terres Brûlées', race: 'orc', kind: 'clans', cur: 'crocs',
    city: ['Kar-Drûm', 'Roc-Sanglant', 'Millefeux', 'Gorge-Rouge', 'Ossegrise'],
    d: 'Les steppes volcaniques des clans orques : chasse, honneur et grands feux. On y paie en crocs.',
    away: 'Ta famille ne vit pas sur les terres de ton peuple : vous habitez les Terres Brûlées, chez les orcs, où l\'on respecte ceux qui tiennent debout.',
    fiefs: ['Croc-Noir', 'Roc-Sanglant', 'Gorge-Rouge', 'Cendrefeu'] },
  collines: { n: 'Collines Rondes', s: 'les Collines Rondes', race: 'halfelin', kind: 'comte', cur: 'glands',
    city: ['Rondval', 'Bourg-Tartine', 'Trois-Moulins', 'Combe-Fleurie', 'Petit-Fourneau'],
    d: 'Le pays tranquille des halfelins : vergers, terriers et six repas par jour. On y paie en glands d\'or.',
    away: 'Ta famille ne vit pas sur les terres de ton peuple : vous habitez les Collines Rondes, chez les halfelins, où tu te cognes à toutes les portes.',
    fiefs: ['Doucepomme', 'Rondelune', 'Combe-Fleurie', 'Trois-Moulins'] },
  portfranc: { n: 'Port-Franc', s: 'Port-Franc', race: '', kind: 'cite', cur: 'ducats',
    city: ['Port-Franc', 'Port-Saline', 'Bourg-aux-Épices', 'Ventemer', 'Rochequai'],
    d: 'Cité libre et marchande, ouverte à tous les peuples. Ici, c\'est l\'argent qui règne, pas un roi. On y paie en ducats.',
    away: 'Ta famille vit à Port-Franc, la cité libre où se croisent tous les peuples d\'Aldaron. Personne ne te demande d\'où tu viens, seulement combien tu as.',
    fiefs: ['Quai-Doré', 'Haut-Port', 'Pointe-aux-Épices'] },
  hautemarche: { n: 'Hautemarche', s: 'Hautemarche', race: '', kind: 'cite', cur: 'ducats',
    city: ['Hautemarche', 'Pont-Marchand', 'Bourg-Guilde', 'Haute-Tour', 'Faubourg-aux-Ânes'],
    d: 'Cité libre au carrefour des cinq royaumes, gouvernée par le Conseil des Guildes. On y paie en ducats.',
    away: 'Ta famille vit à Hautemarche, la cité libre au carrefour des cinq royaumes, gouvernée par ses guildes.',
    fiefs: ['Haute-Tour', 'Carrefour-des-Rois', 'Pont-Marchand'] },
  marches: { n: 'Marches Sauvages', s: 'les Marches Sauvages', race: '', kind: 'sauvage', cur: 'ducats',
    city: ['Fort-Perdu', 'Bannissac', 'Tour-Brisée', 'Gué-aux-Loups'],
    d: 'Des terres sans roi, entre forêts hantées et ruines. Le repaire des bannis, des chasseurs de primes et des rêveurs.',
    away: 'Ta famille vit dans les Marches Sauvages, des terres sans roi entre forêts hantées et ruines. Chez vous, la loi, c\'est la hache de ton père.',
    fiefs: ['Tour-Brisée', 'Fort-Perdu'] }
};
const R46_SJ = { valcorne: 'Le royaume de Valcorne est', sylvae: 'Le royaume de Sylvaë est', grimmholt: 'Le royaume de Grimmholt est', terres: 'Les Terres Brûlées sont', collines: 'Les Collines Rondes sont' };
const R46_HOME = { humain: 'valcorne', elfe: 'sylvae', nain: 'grimmholt', orc: 'terres', halfelin: 'collines' };
const R46_KINGDOMS = ['valcorne', 'sylvae', 'grimmholt', 'terres', 'collines'];
Object.assign(FEM_CUR, { lunes: 1, runes: 1 });
Object.assign(CUR_NAME, { lunes: 'Lunes d\'argent de Sylvaë', runes: 'Runes de fer de Grimmholt', crocs: 'Crocs des Terres Brûlées', glands: 'Glands d\'or des Collines', ducats: 'Ducats des cités libres' });

/* ---------- Les prénoms de chaque peuple ---------- */
const R46_NAMES = {
  humain: { m: ['Aldric', 'Gaspard', 'Roland', 'Edric', 'Tristan', 'Hugues', 'Bastien', 'Garrick', 'Léandre', 'Corwin', 'Arnaud', 'Gauvain'], f: ['Ysolde', 'Maëlis', 'Aveline', 'Brune', 'Isaure', 'Mahaut', 'Liane', 'Gwen', 'Ombeline', 'Elwen', 'Aude', 'Clémence'],
    l: ['Hautval', 'Rivebrune', 'Crochefer', 'Boisclair', 'Malmort', 'Sombretour', 'Pierrelune', 'Fauconnier', 'Ventaillon', 'Gué-Noir', 'Lancefort', 'Blanchecombe'] },
  elfe: { m: ['Aerion', 'Thalendil', 'Faelar', 'Lirandel', 'Elrian', 'Caelith', 'Vaelor', 'Ithilas', 'Nymeron', 'Saelis'], f: ['Sylwen', 'Elaria', 'Naeris', 'Lithiel', 'Faewyn', 'Aerlune', 'Ilyra', 'Miraen', 'Celwen', 'Thessaë'],
    l: ['Feuillargent', 'Chantelune', 'Brisevent', 'Aubefeuille', 'Rosebruine', 'Lameclaire', 'Étoilefeuille', 'Sèvedor'] },
  nain: { m: ['Thorbek', 'Durgan', 'Balrik', 'Grimbald', 'Brokk', 'Hagrim', 'Dolgar', 'Barnok', 'Kildur', 'Ragni'], f: ['Hilda', 'Dagna', 'Helga', 'Ingra', 'Thyra', 'Gerta', 'Sigrun', 'Morna', 'Kelda', 'Brunna'],
    l: ['Barbedefer', 'Brisepierre', 'Marteau-Noir', 'Forgeval', 'Rochedur', 'Enclumier', 'Hachebrune', 'Poigne-de-Fer'] },
  orc: { m: ['Grokk', 'Urzag', 'Throm', 'Garzul', 'Krull', 'Durbag', 'Zogar', 'Ruk', 'Gorbash', 'Morgrim'], f: ['Ghazra', 'Mogra', 'Urzana', 'Shagra', 'Brakka', 'Yazra', 'Gorza', 'Thrakka', 'Zura', 'Kesha'],
    l: ['Crâne-Fendu', 'Dent-Brisée', 'Poing-Rouge', 'Sang-de-Fer', 'Hurlevent', 'Brise-Os', 'Croc-Noir', 'Mâchoire'] },
  halfelin: { m: ['Pippo', 'Tobias', 'Milo', 'Odon', 'Robin', 'Cosmo', 'Hector', 'Basile', 'Fanfan', 'Gaspardin'], f: ['Rosie', 'Pâquerette', 'Myrtille', 'Capucine', 'Lilou', 'Pervenche', 'Mirabelle', 'Noisette', 'Violette', 'Prune'],
    l: ['Tartinebeurre', 'Piedvelu', 'Grosventre', 'Bonchemin', 'Paniercreux', 'Doucepomme', 'Rondelune', 'Brindherbe'] }
};
const R46_RACE_N = { humain: ['humain', 'humaine'], elfe: ['elfe', 'elfe'], nain: ['nain', 'naine'], orc: ['orc', 'orque'], halfelin: ['halfelin', 'halfeline'] };
let R46_NEXT = null, R46_NPC = null; // { race, rl } pendant une naissance ; peuple d'un inconnu en cours de création
const r46Fy = () => !!(S && S.uni === 'fantasy');
function r46Now() {
  if (R46_NEXT) return R46_NEXT;
  if (UNI_VIEW !== null) return UNI_VIEW === 'fantasy' && typeof draft !== 'undefined' && draft ? { race: draft.race || 'humain', rl: draft.rl || R46_HOME[draft.race || 'humain'] } : null;
  if (!(S && S.uni === 'fantasy' && S.p && S.p.fy)) return null;
  const f = S.p.fy; if (!f.rl) f.rl = R46_HOME[f.race] || 'valcorne';
  return { race: f.race, rl: f.rl };
}
const r46RL = () => { const n = r46Now(); return n ? R46_RL[n.rl] : null; };
const r46RaceN = (race, g) => R46_RACE_N[race][g === 'F' ? 1 : 0];

namesFor = (orig => function () { const n = r46Now(); if (n) return R46_NAMES[R46_NPC || n.race]; return orig.apply(this, arguments); })(namesFor);
curAt = (orig => function (y, cc) { const r = orig.apply(this, arguments), n = r46Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { u: R46_RL[n.rl].cur, sym: '' }); return r; })(curAt);
placeInfo = (orig => function (cc) { const r = orig.apply(this, arguments), n = r46Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R46_RL[n.rl].n, f: '🏰', cities: R46_RL[n.rl].city }); return r; })(placeInfo);
econOf = (orig => function (cc) { const r = orig.apply(this, arguments), n = r46Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R46_RL[n.rl].n, f: '🏰', cities: R46_RL[n.rl].city }); return r; })(econOf);
terreName = (orig => function () { const R = r46RL(); if (R) return pick(R.fiefs); return orig.apply(this, arguments); })(terreName);
/* les inconnus croisés en Aldaron appartiennent à un peuple */
function r46PickRace() {
  const n = r46Now(), home = R46_RL[n.rl].race, L = Object.keys(R46_RACE_N);
  if (home) return chance(.65) ? home : pick(L);
  return pick(L);
}
npc = (orig => function () {
  if (!r46Fy() || R46_NEXT) return orig.apply(this, arguments);
  const race = arguments[3] && S.p && S.p.fy ? S.p.fy.race : r46PickRace(); R46_NPC = race; let o;
  try { o = orig.apply(this, arguments); } finally { R46_NPC = null; }
  o.race = race; return o;
})(npc);
relActivityLabel = (orig => function (r) { const t = orig.apply(this, arguments); if (!r46Fy() || !r || !r.race || r.type === 'pet') return t; const n = cap1(r46RaceN(r.race, r.gender)); return t ? `${n} · ${t}` : n; })(relActivityLabel);
const r46Fix = () => { const p = S.p, f = p && p.fy; if (!f) return; if (!f.rl) f.rl = R46_HOME[f.race] || 'valcorne'; const C = R46_RL[f.rl].city; if (!C.includes(p.city)) p.city = pick(C); p.dep = null; p.reg = null; };

/* ---------- Les parents travaillent en Aldaron ---------- */
const R46_PJ = [
  [['paysan', 'paysanne'], ['bûcheron', 'bûcheronne'], ['valet d\'écurie', 'servante d\'auberge'], ['mendiant', 'mendiante']],
  [['forgeron', 'forgeronne'], ['aubergiste', 'aubergiste'], ['meunier', 'meunière'], ['garde de la cité', 'garde de la cité']],
  [['marchand d\'épices', 'marchande d\'épices'], ['maître de guilde', 'maîtresse de guilde'], ['mage de village', 'mage de village'], ['herboriste renommé', 'herboriste renommée']],
  [['seigneur de trois villages', 'dame de trois villages'], ['banquier de la Bourse aux Dragons', 'banquière de la Bourse aux Dragons'], ['conseiller à la cour', 'conseillère à la cour'], ['armateur de Port-Franc', 'armatrice de Port-Franc']]
];
parentJob = (orig => function (w, g) { if (R46_NEXT) { const j = pick(R46_PJ[Math.max(0, Math.min(3, w))]); return g === 'F' ? j[1] : j[0]; } return orig.apply(this, arguments); })(parentJob);

/* ---------- Naissance : le peuple et la terre natale ---------- */
const R46_TALENT = { humain: { smarts: 3, happy: 2 }, elfe: { health: -2 }, nain: { looks: -3 }, orc: { smarts: -4 }, halfelin: { health: -3, looks: 2 } };
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead, prevFy = S && S.p && S.p.fy;
  const uni = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  if (uni !== 'fantasy') return orig(o);
  const dr = typeof draft !== 'undefined' && draft && draft.uni === 'fantasy' ? draft : null;
  const race = o.race || (!o.parents && dr && dr.race) || (o.parents && prevFy ? prevFy.race : '') || pick(Object.keys(R46_RACE_N));
  const rl = o.rl || (!o.parents && dr && dr.rl) || (o.parents && prevFy && prevFy.rl) || R46_HOME[race];
  o = Object.assign({}, o, { race, country: 'FR', city: null, dep: null, reg: null, royal: false });
  R46_NEXT = { race, rl }; let r;
  try { r = orig(o); } finally { R46_NEXT = null; }
  const p = S.p; if (p.fy) { p.fy.rl = rl; const T = R46_TALENT[race]; for (const k in T) p.st[k] = clamp(p.st[k] + T[k]); }
  r46Fix();
  if (!o.parents && rl !== R46_HOME[race]) say(R46_RL[rl].away, 'n');
  return r;
})(newLife);

/* ---------- Création : la terre natale ---------- */
creatorNobleHtml = (orig => d => {
  let h = orig(d);
  if (d.uni === 'fantasy') {
    if (!d.race) d.race = 'humain';
    if (!d.rl || d.rlAuto !== 0) { d.rl = R46_HOME[d.race]; }
    const R = R46_RL[d.rl];
    h += `<div class="idcard"><div class="head"><span>Terre natale</span><span>${esc(R.n)}</span></div><div class="chips wrap">${Object.keys(R46_RL).map(k => `<button class="chip-btn" data-rl="${k}" aria-pressed="${d.rl === k}">${esc(R46_RL[k].n)}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(R.d)}</p></div>`;
  }
  return h;
})(creatorNobleHtml);
wireCreatorRoyal = (orig => (d, paint, keep) => {
  orig(d, paint, keep);
  const H = $('screenHost');
  H.querySelectorAll('[data-rl]').forEach(b => b.onclick = () => { keep(); d.rl = b.dataset.rl; d.rlAuto = 0; r46DraftNames(d); paint(); });
  H.querySelectorAll('[data-race]').forEach(b => b.addEventListener('click', () => { if (d.rlAuto !== 0) d.rl = R46_HOME[d.race]; r46DraftNames(d); paint(); }));
  H.querySelectorAll('[data-uni]').forEach(b => b.addEventListener('click', () => { if (d.uni === 'fantasy') { if (!d.race) d.race = 'humain'; d.rl = d.rl || R46_HOME[d.race]; r46DraftNames(d); paint(); } }));
})(wireCreatorRoyal);
const r46DraftNames = d => { R46_NEXT = { race: d.race || 'humain', rl: d.rl || 'valcorne' }; try { draftNames(d); } finally { R46_NEXT = null; } };
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'fantasy') { d.race = d.race || pick(Object.keys(R46_RACE_N)); d.rl = R46_HOME[d.race]; r46DraftNames(d); } return d; })(randomDraft);

/* ---------- Combien de temps vit chaque peuple ---------- */
const R46_LIFE = { humain: null, elfe: { old: 280, k: .006, cap: 520 }, nain: { old: 140, k: .012, cap: 260 }, halfelin: { old: 82, k: .024, cap: 135 }, orc: { old: 40, k: .045, cap: 80 } };
lifeAt = (orig => function () { const L = orig.apply(this, arguments); if (!r46Fy()) return L; const n = S.p && S.p.fy ? S.p.fy.race : null, X = n && R46_LIFE[n]; return Object.assign({}, L, { child: Math.min(L.child, .02), med: Math.max(L.med, .35) }, X || {}, X ? { acc: L.acc * Math.min(1, 50 / X.old) } : {}); })(lifeAt);
/* plus on vit longtemps, plus les maladies, les accidents et les rides s'étalent dans le temps */
const r46Slow = () => { const n = r46Fy() && S.p && S.p.fy ? R46_LIFE[S.p.fy.race] : null; return n ? Math.min(1, 50 / n.old) : 1; };
let AGE_REAL = null;
const r46AsAge = fn => { const p = S.p, a = p.age, e = evAge(p); if (e === a) return fn(); p.age = e; AGE_REAL = a; try { return fn(); } finally { p.age = a; AGE_REAL = null; } };
sickYear = (orig => function () { const f = r46Slow(); if (f < 1 && !S.p.sick && !chance(f)) return; return r46AsAge(() => orig.apply(this, arguments)); })(sickYear);
checkDeath = (orig => function () { if (r46Slow() < 1 && S.p.st.health <= 0) return r46AsAge(() => orig.apply(this, arguments)); return orig.apply(this, arguments); })(checkDeath);
yearStart = (orig => function () { const f = r46Slow(), lk = S.p.st.looks; const r = orig.apply(this, arguments); if (f < 1 && S.p.st.looks < lk && !chance(f)) S.p.st.looks = lk; return r; })(yearStart);
function relLife(r, L) { if (!r46Fy() || !r || !r.race) return L.old; const X = R46_LIFE[r.race]; return X ? X.old : 50; }
/* l'âge « ressenti » : un elfe de 150 ans vit les événements d'un adulte, pas ceux d'un centenaire */
function evAge(p) {
  if (!r46Fy() || !p || !p.fy || p.age <= 20) return p.age;
  const X = R46_LIFE[p.fy.race]; if (!X) return p.age;
  return Math.round(20 + (p.age - 20) * (50 - 20) / (X.old - 20));
}
function r46AgeWord() {
  const p = S.p, f = p.fy, X = R46_LIFE[f.race], old = X ? X.old : 50, a = p.age;
  return a < 14 ? 'Enfant' : a < 20 ? 'Jeune' : a < old * .45 ? 'Dans la force de l\'âge' : a < old ? 'Mûr' : G('Ancien', 'Ancienne');
}

/* ---------- Les titres changent selon le royaume ---------- */
const R46_CROWN = {
  valcorne: [['Roi de Valcorne', 'Reine de Valcorne'], 'Le vieux roi de Valcorne est mort sans héritier. Les ducs se disputent le trône. Tu as des terres, des alliés et une armée. C\'est maintenant ou jamais.'],
  sylvae: [['Roi de Sylvaë', 'Reine de Sylvaë'], 'La reine de Sylvaë s\'est retirée au cœur de la forêt après deux mille ans de règne. Les grandes maisons elfes se disputent le trône d\'argent. Tu as des terres, des alliés et une armée. C\'est maintenant ou jamais.'],
  grimmholt: [['Roi de Grimmholt', 'Reine de Grimmholt'], 'Le roi de Grimmholt est mort sans héritier, au fond de la mine la plus profonde. Les clans nains se disputent le trône de pierre. Tu as des terres, des alliés et une armée. C\'est maintenant ou jamais.'],
  terres: [['Grand Chef des clans', 'Grande Cheffe des clans'], 'Le Grand Chef des Terres Brûlées est mort au combat. Les chefs de guerre se disputent la Pierre du Trône. Tu as des terres, des alliés et des guerriers. C\'est maintenant ou jamais.'],
  collines: [['Grand Maire des Collines', 'Grande Mairesse des Collines'], 'Le Grand Maire des Collines Rondes a pris sa retraite pour se consacrer à ses confitures. Les grandes familles se disputent sa chaîne d\'or. Tu as des terres, des alliés et un garde-manger. C\'est maintenant ou jamais.'],
  portfranc: [['Doge de Port-Franc', 'Dogaresse de Port-Franc'], 'Le Doge de Port-Franc est mort en comptant ses ducats. Les grandes familles marchandes se disputent son siège. Tu as des terres, des alliés et une flotte. C\'est maintenant ou jamais.'],
  hautemarche: [['Premier Échevin de Hautemarche', 'Première Échevine de Hautemarche'], 'Le Premier Échevin de Hautemarche est tombé de la tribune du Conseil des Guildes. Littéralement. Sa place est libre. Tu as des terres, des alliés et des milices. C\'est maintenant ou jamais.'],
  marches: [['Seigneur des Marches', 'Dame des Marches'], 'Les Marches Sauvages n\'ont jamais eu de maître. Les bannis cherchent un chef, et ton nom revient souvent. Tu as des terres, des alliés et une bande armée. C\'est maintenant ou jamais.']
};
function r35PathT(f, rank) {
  if (f.path === 'noble' && rank >= 4) return gt(R46_CROWN[f.rl || R46_HOME[f.race]][0]);
  return gt(R35_PATH[f.path][rank]);
}
(() => {
  const e = EV.r35_couronne; if (!e) return;
  e.t = () => R46_CROWN[r35F().rl || 'valcorne'][1];
  const o = e.c[0][1];
  e.c[0][1] = (s, c) => { const r = o(s, c); if (r && r[1] === 'big') r[0] = G(`Ton armée entre dans la capitale sous les acclamations. On pose la couronne sur ta tête. Le paysan qui parlait aux vaches est devenu ${lc1(r35T())}.`, `Ton armée entre dans la capitale sous les acclamations. On pose la couronne sur ta tête. La paysanne qui parlait aux vaches est devenue ${lc1(r35T())}.`); return r; };
})();

/* ---------- Statut ---------- */
status = (orig => () => { const r = orig(); const p = S.p; if (r46Fy() && p && p.fy && !S.dead && !p.prison) { const i = r.lastIndexOf(' · '); if (i > 0) return `${r.slice(0, i)} · ${r35Race()} · 🏰 ${p.city}`; } return r; })(status);

/* ---------- Les métiers d'Aldaron ---------- */
JOB_CATS.aldaron = 'Métiers d\'Aldaron';
const r46J = races => () => r46Fy() && (!races || races.includes(S.p.fy && S.p.fy.race));
JOBS.push(
  J('fy_garde', 'aldaron', 9000, L([['Garde de la cité', 'Garde de la cité'], 1], [['Sergent de la garde', 'Sergente de la garde'], 1.4], [['Capitaine de la garde', 'Capitaine de la garde'], 2.2]), { age: 16, clean: true, where: r46J() }),
  J('fy_chasseur', 'aldaron', 11000, L([['Chasseur de primes', 'Chasseuse de primes'], 1], [['Traqueur légendaire', 'Traqueuse légendaire'], 2]), { age: 18, minH: 50, where: r46J() }),
  J('fy_tueur', 'aldaron', 14000, L([['Tueur de monstres', 'Tueuse de monstres'], 1], [['Fléau des trolls', 'Fléau des trolls'], 1.8]), { age: 18, minH: 60, where: r46J() }),
  J('fy_dresseur', 'aldaron', 10000, L([['Palefrenier de griffons', 'Palefrenière de griffons'], .8], [['Dresseur de griffons', 'Dresseuse de griffons'], 1.3], [['Maître des griffons royaux', 'Maîtresse des griffons royaux'], 2.4]), { age: 16, where: r46J() }),
  J('fy_alchi', 'aldaron', 12000, L([['Apprenti alchimiste', 'Apprentie alchimiste'], .8], [['Alchimiste', 'Alchimiste'], 1.3], [['Grand Alchimiste', 'Grande Alchimiste'], 2.3]), { age: 18, minS: 55, where: r46J() }),
  J('fy_herbo', 'aldaron', 7000, ['Herboriste', 'Herboriste'], { age: 16, where: r46J() }),
  J('fy_barde', 'aldaron', 6000, L([['Barde de taverne', 'Barde de taverne'], 1], [['Barde de cour', 'Barde de cour'], 2.5]), { age: 16, where: r46J() }),
  J('fy_carto', 'aldaron', 9000, ['Cartographe des Marches', 'Cartographe des Marches'], { age: 18, minS: 50, where: r46J() }),
  J('fy_marchand', 'aldaron', 13000, L([['Colporteur de Port-Franc', 'Colporteuse de Port-Franc'], .8], [['Marchand au long cours', 'Marchande au long cours'], 1.4], [['Prince marchand', 'Princesse marchande'], 3]), { age: 18, where: r46J() }),
  J('fy_changeur', 'aldaron', 16000, L([['Changeur de la Bourse aux Dragons', 'Changeuse de la Bourse aux Dragons'], 1], [['Banquier des cinq royaumes', 'Banquière des cinq royaumes'], 2.8]), { age: 20, minS: 55, where: r46J() }),
  J('fy_passeur', 'aldaron', 8000, ['Passeur des Marches Sauvages', 'Passeuse des Marches Sauvages'], { age: 18, where: r46J() }),
  J('fy_magecour', 'aldaron', 18000, L([['Mage de village', 'Mage de village'], .7], [['Mage de cour', 'Mage de cour'], 1.3], [['Archimage royal', 'Archimage royale'], 2.5]), { age: 20, minS: 65, where: r46J() }),
  /* réservés à un peuple */
  J('fy_forgerune', 'aldaron', 15000, L([['Apprenti forgeron runique', 'Apprentie forgeronne runique'], .8], [['Forgeron runique', 'Forgeronne runique'], 1.4], [['Maître des runes de Grimmholt', 'Maîtresse des runes de Grimmholt'], 2.6]), { age: 16, where: r46J(['nain']) }),
  J('fy_mineur', 'aldaron', 9000, ['Mineur de gemmes', 'Mineuse de gemmes'], { age: 16, minH: 50, where: r46J(['nain', 'orc']) }),
  J('fy_archer', 'aldaron', 11000, L([['Archer de la garde sylvestre', 'Archère de la garde sylvestre'], 1], [['Capitaine des archers de Sylvaë', 'Capitaine des archères de Sylvaë'], 2]), { age: 20, where: r46J(['elfe']) }),
  J('fy_enchant', 'aldaron', 17000, L([['Enchanteur', 'Enchanteresse'], 1], [['Haut Enchanteur de Sylvaë', 'Haute Enchanteresse de Sylvaë'], 2.4]), { age: 30, minS: 60, where: r46J(['elfe']) }),
  J('fy_guerrier', 'aldaron', 8000, L([['Guerrier du clan', 'Guerrière du clan'], 1], [['Champion du clan', 'Championne du clan'], 1.8], [['Chef de guerre', 'Cheffe de guerre'], 2.8]), { age: 15, minH: 55, where: r46J(['orc']) }),
  J('fy_gladia', 'aldaron', 10000, L([['Gladiateur de l\'arène', 'Gladiatrice de l\'arène'], 1], [['Idole de l\'arène', 'Idole de l\'arène'], 3]), { age: 18, minH: 60, where: r46J(['orc', 'humain', 'nain']) }),
  J('fy_chevalier', 'aldaron', 14000, L([['Écuyer de Valcorne', 'Écuyère de Valcorne'], .8], [['Chevalier de Valcorne', 'Chevalière de Valcorne'], 1.6], [['Commandeur de l\'ordre du Lys d\'Or', 'Commandeuse de l\'ordre du Lys d\'Or'], 2.8]), { age: 16, where: r46J(['humain']) }),
  J('fy_cuisinier', 'aldaron', 8000, L([['Marmiton', 'Marmitonne'], .7], [['Cuisinier des Collines', 'Cuisinière des Collines'], 1.3], [['Grand Maître des Six Repas', 'Grande Maîtresse des Six Repas'], 2.4]), { age: 14, where: r46J(['halfelin']) }),
  J('fy_brasseur', 'aldaron', 9000, L([['Brasseur d\'hydromel', 'Brasseuse d\'hydromel'], 1], [['Maître brasseur', 'Maîtresse brasseuse'], 2]), { age: 16, where: r46J(['nain', 'halfelin']) })
);
/* ce qui ne se fait pas en Aldaron */
const R46_JOB_OFF = new Set(['cure', 'moine', 'rabbin', 'imam', 'bonze', 'pope_ortho', 'pandit', 'chaman', 'o_reliques']);
function r46Patch() { for (const j of JOBS) { if (j.r46 || !R46_JOB_OFF.has(j.id)) continue; j.r46 = 1; const w = j.where; j.where = w ? () => !r46Fy() && w() : () => !r46Fy(); } }
setTimeout(r46Patch, 0);
['club', 'tryout', 'invent_sport', 'changepos', 'r19_club', 'r19_five'].forEach(id => R45_FY_HIDE.add(id));

/* ---------- Le monde bouge : guerres, traités, cités libres ---------- */
const r46W = () => S.ald || (S.ald = { war: [], peace: [] });
const r46Pair = (a, b) => [a, b].sort().join('|');
function r46AtWar(rl) { return r46W().war.filter(w => w.a === rl || w.b === rl); }
function r46WorldYear() {
  const W = r46W(), y = yearNow();
  W.war = W.war.filter(w => {
    if (y >= w.end) { W.peace.push({ k: r46Pair(w.a, w.b), until: y + rnd(8, 20) }); say(`Crieur public : la paix est signée entre ${R46_RL[w.a].s} et ${R46_RL[w.b].s}. On échange des prisonniers, des otages et des recettes de cuisine.`, 'n', 'Aldaron'); return false; }
    return true;
  });
  W.peace = W.peace.filter(x => x.until > y);
  if (chance(.07) && W.war.length < 2) {
    const a = pick(R46_KINGDOMS), b = pick(R46_KINGDOMS.filter(x => x !== a && !W.peace.some(z => z.k === r46Pair(a, x)) && !W.war.some(z => z.k === r46Pair(a, x))));
    if (b) { W.war.push({ a, b, k: r46Pair(a, b), end: y + rnd(2, 6) }); say(`Crieur public : la guerre est déclarée entre ${R46_RL[a].s} et ${R46_RL[b].s}. ${pick(R46_CASUS)}`, 'b', 'Aldaron'); }
  }
  else if (chance(.08)) say(pickFresh(R46_NEWS, 'n46'), 'n', 'Aldaron');
}
const R46_CASUS = ['Officiellement, pour une histoire de frontière. Officieusement, pour une histoire de bière.', 'Tout a commencé par une insulte lors d\'un banquet royal. Personne ne se souvient de l\'insulte.', 'La cause : une mine d\'or découverte pile sur la frontière.', 'Un ambassadeur a été retrouvé teint en vert. Les deux camps nient.'];
const R46_NEWS = ['Crieur public : Port-Franc baisse ses taxes sur les épices. Les marchands des cinq royaumes accourent.', 'Crieur public : le Conseil des Guildes de Hautemarche s\'est disputé pendant neuf heures sur la couleur des pavés.', 'Crieur public : un mariage royal entre Valcorne et Sylvaë scelle une alliance. Les nains n\'ont pas été invités, et ils le prennent mal.', 'Crieur public : les halfelins des Collines Rondes ouvrent un concours de tartes aux cinq peuples. Un orc arrive deuxième.', 'Crieur public : une bande de bannis des Marches Sauvages attaque les caravanes. Les chasseurs de primes se frottent les mains.', 'Crieur public : Grimmholt et les Terres Brûlées signent un traité commercial : du fer contre de la viande. Tout le monde est surpris.', 'Crieur public : la reine de Sylvaë fête ses deux mille ans. Elle ne fait pas son âge.', 'Crieur public : un dragon a été vu au-dessus des Marches Sauvages. Personne ne s\'en plaint : là-bas, il n\'y a rien à brûler.'];
ev({ id: 'r46_guerre', title: 'La guerre', keep: true, if: s => !!(s.p.fy && !s.p.prison),
  init: () => { const w = r46AtWar(r46F().rl)[0]; return { foe: w ? (w.a === r46F().rl ? w.b : w.a) : pick(R46_KINGDOMS) }; },
  t: (s, c) => `${R46_SJ[r46F().rl] || 'Ton pays est'} en guerre contre ${R46_RL[c.foe].s}. Les recruteurs passent de maison en maison. Ils s\'arrêtent devant la tienne.`,
  c: [['T\'engager', (s, c) => { const f = r46F(); if (chance(.55 + S.p.st.health / 400)) { f.rep = clamp(f.rep + 8); fx({ money: EM(rnd(400, 1500)), happy: 6 }); return [pick(['Tu tiens la ligne pendant trois jours. On te décore d\'une médaille en bronze et d\'une cicatrice en travers du sourcil.', 'Ton unité capture un étendard ennemi. Tu n\'as rien fait de spécial, mais tu étais là, et ça compte.']), 'g']; } fx({ health: -rnd(15, 35), happy: -10 }); if (S.p.st.health < 15 && chance(.4)) { die('sur un champ de bataille, sous une bannière qui n\'était même pas belle.'); return ['…', 'b']; } return ['Une flèche dans l\'épaule dès le premier jour. On te renvoie chez toi avec une pension ridicule et des cauchemars.', 'b']; }],
    ['Payer un remplaçant', (s, c) => { const k = EM(rnd(800, 2500)); if (S.p.money < k) return ['Tu n\'as pas de quoi payer un remplaçant. Tu te caches dans la cave pendant que les recruteurs fouillent. Ils trouvent ta réserve de jambons, pas toi.', 'n']; fx({ money: -k }); return [`Un grand gaillard part à ta place, pour ${fmt(k)}. Tu ne connais même pas son nom. Tu y penses le soir.`, 'n']; }],
    ['Fuir vers une cité libre', (s, c) => { const to = pick(['portfranc', 'hautemarche']); r46Move(to); fx({ happy: -6 }); return [`Tu fais ton baluchon dans la nuit et tu rejoins ${R46_RL[to].s}. Là-bas, la guerre des rois n\'intéresse personne.`, 'n']; }]] });
ev({ id: 'r46_ennemi', title: 'Le camp d\'en face', keep: true, if: s => !!s.p.fy,
  init: () => { const f = r46F(), foes = r46AtWar(f.rl).map(w => w.a === f.rl ? w.b : w.a), L = rels('friend|lover|spouse').filter(r => r.race && foes.some(k => R46_RL[k].race === r.race)); const r = L.length ? pick(L) : null; return { id: r ? r.id : null }; },
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.id); return r ? `${r.first} est ${r46RaceN(r.race, r.gender)}, et son peuple est en guerre contre le tien. Au marché, on vous regarde de travers. Un voisin a tagué « traître » sur ta porte.` : 'La guerre rend tout le monde méfiant. Même ton boulanger te regarde de travers.'; },
  c: [['Assumer, la tête haute', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel + 12); fx({ happy: -3 }); return ['Tu repeins ta porte et tu continues de saluer tout le monde. Les gens finissent par se lasser avant toi.', 'g']; }],
    ['Prendre tes distances, le temps que ça passe', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel - 15); return ['Tu te fais discret. Tu te détestes un peu pour ça.', 'n']; }]] });
ev({ id: 'r46_mixte', title: 'Un couple mixte', keep: true, if: s => !!s.p.fy,
  init: () => { const r = partner(); return { id: r ? r.id : null }; },
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.id), f = r46F(); if (!r || !r.race) return 'Ta famille te pose beaucoup de questions sur ta vie amoureuse.'; return `Tu présentes ${r.first} à ta famille. ${cap1(r46RaceN(r.race, r.gender))}, alors que tu es ${r46RaceN(f.race, S.p.gender)}. Ta grand-mère s\'étrangle avec sa soupe. Ton père demande si « c\'est sérieux ».`; },
  c: [['Défendre votre amour', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel + 10); if (chance(.6)) { fx({ happy: 6 }); return ['Tu tiens bon. Au bout d\'un an, ta grand-mère tricote un pull pour ta moitié. Il a trois manches, mais c\'est l\'intention qui compte.', 'g']; } fx({ happy: -6 }); rels('parent').forEach(x => { x.rel = clamp(x.rel - 15); }); return ['Ton père ne te parle plus. Ta mère t\'envoie des lettres en cachette. La famille est coupée en deux.', 'b']; }],
    ['Laisser le temps faire', () => { fx({ happy: -2 }); return ['Tu ne forces rien. Les repas de famille sont longs et silencieux. Mais personne ne claque la porte.', 'n']; }]] });
function r46Move(to) { const p = S.p, f = p.fy; f.rl = to; p.city = pick(R46_RL[to].city); p.dep = null; p.reg = null; if (f.cour) f.cour = 0; }

/* ---------- La politique d'Aldaron : la cour, les conseils, les guildes ---------- */
const R46_COUR = {
  royaume: [['Courtisan', 'Courtisane'], ['Conseiller royal', 'Conseillère royale'], ['Chancelier du royaume', 'Chancelière du royaume']],
  clans: [['Guerrier du grand conseil', 'Guerrière du grand conseil'], ['Bras droit du Grand Chef', 'Bras droit du Grand Chef'], ['Voix des clans', 'Voix des clans']],
  comte: [['Délégué de village', 'Déléguée de village'], ['Conseiller des Anciens', 'Conseillère des Anciens'], ['Doyen du Conseil des Anciens', 'Doyenne du Conseil des Anciens']],
  cite: [['Échevin', 'Échevine'], ['Conseiller de la cité', 'Conseillère de la cité'], ['Grand Trésorier de la cité', 'Grande Trésorière de la cité']]
};
const R46_GUILDS = { marchands: ['Guilde des marchands', 'Un réseau de clients dans les cinq royaumes.', 'Rejoindre la guilde des marchands', 'Quitter la guilde des marchands', 'Tu prêtes serment devant les maîtres de la guilde des marchands.'], artisans: ['Guilde des artisans', 'Des commandes, des fêtes et des rivalités entre corporations.', 'Rejoindre la guilde des artisans', 'Quitter la guilde des artisans', 'Tu prêtes serment devant les maîtres de la guilde des artisans.'], mages: ['Cercle des mages', 'Des grimoires partagés et des expériences qui explosent.', 'Rejoindre le Cercle des mages', 'Quitter le Cercle des mages', 'Tu prêtes serment devant les maîtres du Cercle des mages.'], aventuriers: ['Guilde des aventuriers', 'Des contrats, des primes et des cicatrices.', 'Rejoindre la guilde des aventuriers', 'Quitter la guilde des aventuriers', 'Tu prêtes serment devant les maîtres de la guilde des aventuriers.'] };
const r46F = () => S.p && S.p.fy;
const r46CourT = (f, i = (f.cour || 0) - 1) => i < 0 ? '' : gt(R46_COUR[R46_RL[f.rl].kind][i]);
ACTIVITIES.push({ id: 'r46_pol', cat: 'fantasy', ic: 'crown', n: () => { const f = r46F(); return f && f.cour ? r46CourT(f) : 'Pouvoir et guildes'; }, d: () => { const f = r46F(); return f ? R46_RL[f.rl].n : ''; }, w: 'free', ok: p => !!p.fy && p.age >= 16, why: () => 'Univers médiéval fantasy, dès 16 ans', menu: () => r46PolMenu() });
function r46PolMenu() {
  const p = S.p, f = p.fy, R = R46_RL[f.rl], L = [];
  if (R.kind === 'sauvage') L.push({ n: 'Pas de cour dans les Marches', d: 'Ici, la loi, c\'est celle du plus fort', run: () => ['Personne ne gouverne les Marches Sauvages. Si tu veux du pouvoir ici, il faudra le prendre, par la voie du paysan ambitieux.', 'n'] });
  else {
    const T = R46_COUR[R.kind], i = f.cour || 0;
    if (i < 3) L.push({ n: i ? `Briguer le rang de ${lc1(gt(T[i]))}` : (R.kind === 'cite' ? 'Te présenter à l\'élection des échevins' : R.kind === 'royaume' ? 'Te faire présenter à la cour' : R.kind === 'clans' ? 'Demander une place au grand conseil' : 'Te faire élire délégué de ton village'), d: R.kind === 'cite' && !f.guild ? 'Il faut d\'abord entrer dans une guilde' : `${R.n}`, danger: 1,
      run: () => { if (R.kind === 'cite' && !f.guild) return ['Dans une cité libre, seuls les membres d\'une guilde peuvent siéger. Commence par en rejoindre une.', 'x']; if (lim('r46brigue', 1)) return ['Une seule tentative par an. Les intrigues, ça se prépare.', 'x']; queue('r46_brigue'); return ['', 'q']; } });
    if (i) L.push({ n: 'Démissionner', d: r46CourT(f), run: () => { f.cour = 0; return ['Tu rends ta charge. Tu dors mieux. Les intrigants, eux, cherchent déjà une autre victime.', 'n']; } });
  }
  if (!f.guild) Object.keys(R46_GUILDS).forEach(k => L.push({ n: R46_GUILDS[k][2], d: R46_GUILDS[k][1], run: () => { const c = EM(300); if (p.money < c) return [`L'entrée coûte ${fmt(c)}. Tu ne les as pas.`, 'x']; fx({ money: -c }); f.guild = k; say(R46_GUILDS[k][4], 'g', 'Guilde'); return ['On te remet un sceau, une robe trop grande et la liste des cotisations.', 'g']; } }));
  else L.push({ n: R46_GUILDS[f.guild][3], d: 'Tu gardes tes secrets, ils gardent ta cotisation', run: () => { f.guild = ''; return ['Tu rends ton sceau. On te raye du registre avec une plume très méprisante.', 'n']; } });
  L.push({ n: 'Partir vivre ailleurs en Aldaron', d: `Aujourd'hui : ${p.city}, ${R.n}`, menu: () => Object.keys(R46_RL).filter(k => k !== f.rl).map(k => ({ n: R46_RL[k].n, d: R46_RL[k].d, run: () => { if (lim('r46move', 1)) return ['Tu viens déjà de déménager. Tes cartons ne sont même pas défaits.', 'x']; r46Move(k); fx({ happy: rnd(-4, 6) }); return [`Tu charges ta charrette et tu pars pour ${R46_RL[k].s}. Nouvelle ville : ${p.city}. Nouveaux voisins, nouvelle monnaie, nouvelles rumeurs.`, 'g']; } })) });
  return L;
}
ev({ id: 'r46_brigue', title: 'L\'intrigue', keep: true, if: s => !!s.p.fy,
  t: () => { const f = r46F(), R = R46_RL[f.rl], T = R46_COUR[R.kind]; return `Tu vises une nouvelle charge, ${aArt(R.s)} : ${lc1(gt(T[f.cour || 0]))}. Trois autres prétendants aussi. Comment tu t'y prends ?`; },
  c: [['Gagner les cœurs par tes mérites', () => r46Brigue(.4 + S.p.st.smarts / 300, 0)],
    ['Distribuer des cadeaux bien choisis', () => { const c = EM(rnd(600, 2000)); if (S.p.money < c) return ['Tu n\'as pas les moyens de tes ambitions. Les autres prétendants, si.', 'b']; fx({ money: -c }); return r46Brigue(.6, 0); }],
    ['Salir la réputation des rivaux', () => r46Brigue(.45, 1)]] });
function r46Brigue(pp, dirty) {
  const f = r46F(); if (!f) return ['…', 'n'];
  if (chance(Math.min(.85, pp + (f.rep || 0) / 400))) { f.cour = (f.cour || 0) + 1; fx({ happy: 8 }); return [`C'est fait : te voilà ${lc1(r46CourT(f))}. ${dirty ? 'Tes rivaux se demandent encore d\'où venaient ces rumeurs.' : 'On te salue un peu plus bas dans les couloirs.'}`, 'big']; }
  if (dirty && chance(.4)) { f.cour = 0; fx({ happy: -10 }); return ['Ta manœuvre est découverte. On te chasse sous les huées, et ton nom traîne dans la boue pendant des mois.', 'b']; }
  fx({ happy: -5 }); return ['Un autre prétendant l\'emporte. Il te sourit en passant. Tu notes son nom quelque part.', 'b'];
}
function r46PolYear() {
  const p = S.p, f = p.fy;
  if (f.cour) { const sal = EM([0, 2500, 6000, 14000][f.cour]); fx({ money: sal }); p.earned = (p.earned || 0) + sal; if (chance(.15)) say(pick(['La cour bruisse de rumeurs. Quelqu\'un veut ta place, c\'est sûr. Reste à savoir qui.', 'Un dîner officiel de six heures. Tu as appris trois secrets et mangé deux cygnes.', 'On te confie une ambassade délicate. Tu reviens avec un traité, un rhume et un tapis offert.']), 'n', 'Pouvoir'); }
  if (f.guild) { const g = EM(rnd(150, 700)); fx({ money: g }); if (chance(.12)) say(pick({ marchands: ['La guilde t\'a ouvert une route commerciale vers Port-Franc. Tes affaires décollent.'], artisans: ['Fête des corporations : ta guilde gagne le concours du plus beau char. Tu as tenu une roue pendant trois heures.'], mages: ['Expérience collective au Cercle des mages : la salle a explosé, mais dans le bon sens.'], aventuriers: ['La guilde te transmet un contrat bien payé : retrouver un mouton enchanté. Il parlait. Beaucoup.'] }[f.guild]), 'g', 'Guilde'); }
}

/* ---------- Les jeux d'Aldaron ---------- */
const R46_GAMES = {
  joute: ['Joute de griffons', 'À dos de griffon, lance au poing', 'looks', ['humain', 'elfe']],
  lancer: ['Lancer de nains', 'Les nains sont volontaires et casqués', 'health', ['orc', 'nain']],
  arc: ['Tir à l\'arc de Sylvaë', 'Une pomme, cent pas, du vent', 'smarts', ['elfe']],
  bras: ['Bras de fer des clans', 'Le perdant paie la tournée', 'health', ['orc']],
  tartes: ['Concours de tartes des Collines', 'Le premier qui abandonne a perdu', 'happy', ['halfelin']],
  runes: ['Échecs runiques', 'Les pièces se déplacent toutes seules si tu triches', 'smarts', ['nain', 'elfe']],
  wyverne: ['Course de wyvernes', 'Trois tours de la vallée, sans tomber', 'luck', ['humain', 'halfelin']]
};
const R46_WIN = {
  joute: 'Ta lance frappe le bouclier adverse en plein centre. Ton adversaire part en arrière, son griffon part en avant. La foule hurle ton nom.',
  lancer: 'Ton nain vole, vole encore, et atterrit pile dans la meule de foin. Record de la saison. Ton nain lève les deux pouces.',
  arc: 'Ta flèche coupe la pomme en deux, puis la ficelle qui la tenait. Les elfes applaudissent, ce qui est rarissime.',
  bras: 'Tu fais plier le bras du champion en neuf secondes. Il te tape dans le dos si fort que tu en tousses encore.',
  tartes: 'Dix-sept tartes. Tu ne sens plus tes jambes, mais tu gagnes. Le jury te remet une tarte en guise de trophée.',
  runes: 'Échec et mat en douze coups. Ton adversaire nain renverse la table, ce qui chez eux veut dire « bien joué ».',
  wyverne: 'Ta wyverne passe la ligne avec une tête d\'avance. Tu as perdu un soulier en route, pas la course.'
};
const R46_LOSE = {
  joute: 'Ton griffon a vu un lapin. Il est parti avec, et toi avec lui.',
  lancer: 'Ton nain a fait trois mètres et une longue tirade sur ta technique.',
  arc: 'Ta flèche touche la pomme. Celle d\'un spectateur, sur sa tête. Il va bien. Il est furieux.',
  bras: 'Ton coude a lâché avant ton honneur. Tu paies la tournée.',
  tartes: 'À la sixième tarte, tu as vu ta vie défiler. À la septième, tu as abandonné.',
  runes: 'Tes pièces se sont rebellées. Tu as perdu contre ton propre roi.',
  wyverne: 'Ta wyverne a fait une sieste en plein virage. Tu as fini à pied, sous les rires.'
};
ACTIVITIES.push({ id: 'r46_jeux', cat: 'fantasy', ic: 'trophy', n: 'Jeux d\'Aldaron', d: () => { const f = r46F(); const w = f && f.jeux ? Object.values(f.jeux).reduce((a, b) => a + b, 0) : 0; return w ? `${w} victoire${w > 1 ? 's' : ''}` : 'Joutes, lancers et concours'; }, w: 'free', ok: p => !!p.fy && p.age >= 10, why: () => 'Univers médiéval fantasy, dès 10 ans', menu: () => r46JeuxMenu() });
function r46JeuxMenu() {
  const f = r46F(); f.jeux = f.jeux || {};
  return Object.keys(R46_GAMES).map(k => { const G0 = R46_GAMES[k], w = f.jeux[k] || 0; return { n: G0[0], d: w ? `${G0[1]} · ${w} victoire${w > 1 ? 's' : ''}` : G0[1], danger: k === 'lancer' || k === 'joute' ? 1 : 0, run: () => r46Play(k) }; });
}
function r46Play(k) {
  const p = S.p, f = p.fy, G0 = R46_GAMES[k];
  if (lim('r46jeu', 3)) return ['Trois concours cette année, c\'est assez. Ton corps demande grâce.', 'x'];
  const st = G0[2] === 'luck' ? hid('luck') : p.st[G0[2]];
  const pp = .3 + st / 300 + (G0[3].includes(f.race) ? .12 : 0) + Math.min(.15, (f.jeux[k] || 0) * .02);
  if (chance(pp)) {
    f.jeux[k] = (f.jeux[k] || 0) + 1; const w = f.jeux[k], prize = EM(rnd(300, 1200) * (1 + Math.min(w, 10) / 3));
    fx({ money: prize, happy: 6 }); f.rep = clamp((f.rep || 0) + 1);
    if (w === 3 || w === 10) say(w === 3 ? `Trois victoires : on t'appelle maintenant ${G(`le champion`, `la championne`)} de ${lc1(G0[0])} de ta ville.` : `Dix victoires : ton nom est gravé sur la grande pierre des champions. Les enfants jouent à être toi.`, 'big', 'Jeux');
    if (w >= 3 && !p.flags.r46grand && p.age >= 16) { p.flags.r46grand = 1; queue('r46_tournoi', { k }); }
    return [`${R46_WIN[k]} Tu empoches ${fmt(prize)}.`, 'g'];
  }
  if ((k === 'lancer' || k === 'joute' || k === 'bras') && chance(.25)) fx({ health: -rnd(3, 12) });
  fx({ happy: -2 });
  return [R46_LOSE[k], 'b'];
}
ev({ id: 'r46_tournoi', title: 'Le Grand Tournoi des Cinq Peuples', keep: true, if: s => !!s.p.fy,
  t: (s, c) => `Ton nom est parvenu jusqu'à Hautemarche : on t'invite au Grand Tournoi des Cinq Peuples, en ${lc1(R46_GAMES[c.k][0])}. Les cinq royaumes envoient leurs champions. Le vainqueur entre dans la légende.`,
  c: [['Y aller et tout donner', (s, c) => { const f = r46F(); if (chance(.35 + (f.jeux[c.k] || 0) * .03)) { f.rep = clamp(f.rep + 15); fx({ money: EM(8000), happy: 20 }); S.p.fame = clamp((S.p.fame || 0) + 15); return [G('Tu gagnes le Grand Tournoi des Cinq Peuples ! Les bardes composent déjà sur toi. Les cinq rois te serrent la main, dont deux à contrecœur.', 'Tu gagnes le Grand Tournoi des Cinq Peuples ! Les bardes composent déjà sur toi. Les cinq rois te serrent la main, dont deux à contrecœur.'), 'big']; } fx({ happy: -4 }); return ['Tu perds en demi-finale, contre un champion elfe qui ne transpire même pas. Mais tu as fait le voyage, et ça, personne ne te l\'enlèvera.', 'n']; }],
    ['Rester chez toi', () => ['Tu déclines. Les grands tournois, c\'est beaucoup de route pour beaucoup de bleus.', 'n']]] });

/* ---------- L'année d'Aldaron ---------- */
crimeYear = (orig => () => { orig(); const p = S.p, f = p && p.fy; if (!r46Fy() || !f || S.dead) return; r46Fix(); r46WorldYear(); if (p.prison) return; r46PolYear();
  if (p.age >= 16 && r46AtWar(f.rl).length && chance(.3)) queue('r46_guerre');
  else if (p.age >= 16 && r46AtWar(f.rl).length && chance(.25)) queue('r46_ennemi');
  const pt = partner(); if (pt && pt.race && pt.race !== f.race && !pt.r46mx && chance(.5)) { pt.r46mx = 1; queue('r46_mixte'); }
})(crimeYear);

/* ---------- L'onglet Aventure ---------- */
R43_TAB.fantasy[2].push('r46_pol', 'r46_jeux');
r43Info = (orig => function () {
  const p = S.p, f = p && p.fy; if (!r46Fy() || !f) return orig.apply(this, arguments);
  const R = R35_RACES[f.race], RL = R46_RL[f.rl || R46_HOME[f.race]], wars = r46AtWar(f.rl).map(w => R46_RL[w.a === f.rl ? w.b : w.a].n);
  return `<div class="card kv">${kv('Peuple', esc(p.gender === 'F' ? R[1] : R[0]))}${kv('Âge', esc(r46AgeWord()))}${kv('Pays', esc(RL.n))}${kv('Ville', esc(p.city))}${kv('Monnaie', esc(CUR_NAME[RL.cur] || RL.cur))}${kv('Ta voie', esc(f.path ? r35T() : p.age < 14 ? 'Trop jeune pour choisir' : 'Aucune pour l\'instant'))}${f.cour ? kv('Charge', esc(r46CourT(f))) : ''}${f.guild ? kv('Guilde', esc(R46_GUILDS[f.guild][0])) : ''}${wars.length ? kv('En guerre contre', esc(wars.join(', '))) : ''}${barKV(`Réputation (${f.rep})`, f.rep, '--good')}</div>`;
})(r43Info);

/* ---------- Les sports d'Aldaron (carrière sportive) ---------- */
FK('fy_lutte', { noAgent: true, n: 'Lutte des Cinq Peuples', blurb: 'Nains, orcs, elfes : tout le monde au tapis', cat: 'combat', from: -99999, start: 10, peak: [22, 30], ret: 38, de: 'de lutte',
  art: 'la lutte des Cinq Peuples', clubLbl: 'Arène', club: () => 'l\'arène de sable du quartier', unit: ['combat', 'combats'], per: [4, 8], prize: [80, 300],
  join: 'Avant chaque combat, on se frappe le front contre celui de l\'adversaire. Chez les orcs, c\'est un salut. Chez les elfes, c\'est un scandale.',
  train: ['Tu t\'entraînes contre un nain. C\'est comme lutter contre une armoire qui mord.', 'Tu apprends la clé de bras des orcs. Ton partenaire d\'entraînement ne te parle plus.'],
  winL: ['Tu soulèves ton adversaire au-dessus de ta tête. Le sable vole, la foule hurle.', 'Victoire aux points après un combat interminable. Tu as du sable dans des endroits insoupçonnés.'],
  loseL: ['Un halfelin t\'a fait tomber en te passant entre les jambes. Humiliation totale.', 'Défaite. L\'orc d\'en face t\'a regardé·e, et tu as reculé tout·e seul·e.'],
  ranks: () => [['Petit lutteur', 'Petite lutteuse'], ['Lutteur d\'arène', 'Lutteuse d\'arène'], 'Champion·ne de la ville', 'Terreur des arènes', 'Légende des Cinq Peuples'],
  big: { n: () => 'le Grand Tournoi de Hautemarche', need: 63, prize: 600, pal: 'Vainqueur du Grand Tournoi', txt: 'tu bats les champions des cinq royaumes, un par un. On te porte en triomphe sur la place des Cinq Peuples.' },
  inj: [['épaule démise', 1, 3], ['côtes fêlées', 1, 3]] });
FK('fy_griffon', { noAgent: true, n: 'Course de griffons', blurb: 'Trois tours de vallée, à dos de bête ailée', cat: 'vitesse', from: -99999, start: 12, peak: [20, 30], ret: 40, de: 'de course de griffons',
  art: 'la course de griffons', clubLbl: 'Écurie', club: () => 'l\'écurie de griffons du coin', unit: ['course', 'courses'], per: [3, 6], prize: [150, 500], wealth: 1,
  join: 'On te présente ton premier griffon. Il te renifle, te juge, puis te laisse monter. C\'est déjà une victoire.',
  train: ['Tu passes l\'hiver à apprendre à tenir en selle dans les virages. Tu tombes. Beaucoup.', 'Ton griffon refuse de voler sous la pluie. Toi aussi, maintenant.'],
  winL: ['Ton griffon plonge dans le dernier virage et passe la ligne avec une plume d\'avance.', 'Victoire ! Ton griffon a mordu le concurrent de tête. C\'est autorisé, apparemment.'],
  loseL: ['Ton griffon s\'est arrêté en plein vol pour chasser un lapin.', 'Tu finis dernier·e, couvert·e de plumes et de honte.'],
  ranks: () => [['Apprenti cavalier', 'Apprentie cavalière'], ['Cavalier du ciel', 'Cavalière du ciel'], 'Champion·ne de la vallée', 'Seigneur·e des nuages', 'Légende du ciel d\'Aldaron'],
  big: { n: () => 'la Grande Course des Cimes', need: 65, prize: 800, pal: 'Vainqueur de la Grande Course', txt: 'tu fais le tour des sept pics plus vite que tous les cavaliers du continent. Ton griffon reçoit une couronne de fleurs. Il la mange.' },
  death: [.01, 'en tombant de ton griffon, trois cents pieds au-dessus de la Grande Course des Cimes.'],
  inj: [['clavicule cassée', 1, 3], ['griffures profondes', 1, 2]] });
const R46_SP = new Set(['joute', 'fy_lutte', 'fy_griffon']);
spAllowed = (orig => function (id) { const fy = r46Fy() || (UNI_VIEW === 'fantasy'); if (fy) return R46_SP.has(id) && orig.apply(this, arguments); if (/^fy_/.test(id)) return false; return orig.apply(this, arguments); })(spAllowed);
