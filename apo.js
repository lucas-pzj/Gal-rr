/* ===== GALÈRE v6.23 — UNIVERS SPÉCIAUX, 5 : le post-apocalyptique. Les Terres Gâchées.
   Un monde inventé, longtemps après la Chute : déserts radioactifs, tours mortes, marais fluo, forts de tôle, routes
   sans fin et abris souterrains. Quatre voies (pillard, fouilleur, chef de camp, marchand des routes), des mutations
   (de naissance ou attrapées en fouillant), les Purs qui détestent les mutants, la Horde Chromée, Radio Cendres,
   des capsules en guise de monnaie. Trash et drôle, comme d'habitude. ===== */

UNIVERSES.push(['apo', 'Post-apo', 'Les Terres Gâchées, longtemps après la Chute. Ruines, radiations, pillards, mutants et capsules. Fouille, pille, commerce ou bâtis ton camp.', 1300]);
UNI_ERAS.apo = [
  { id: 'ap1', n: 'Les Années Cendres', ic: 'skull', col: '#a3a3a3', from: 1300, to: 1349, def: 1320, blurb: 'Juste après la Chute. Le ciel est gris, l\'eau est verte, et chacun garde sa boîte de conserve contre son cœur.' },
  { id: 'ap2', n: 'L\'Ère des Camps', ic: 'home', col: '#e0a040', from: 1350, to: 1419, def: 1380, blurb: 'Les survivants se regroupent derrière des murs de tôle. La Horde Chromée règne sur les routes, la Compagnie des Routes sur le troc.' },
  { id: 'ap3', n: 'La Reconstruction', ic: 'leaf', col: '#6fcf6f', from: 1420, to: 1500, def: 1450, blurb: 'Les camps deviennent des villes. On replante, on reconstruit, on réinvente les impôts. Certains regrettent déjà le chaos.' }
];
ACT_CATS.push(['apo', 'Terres Gâchées']);
const r50U = () => !!(S && S.uni === 'apo');
const r50Era = (y = yearNow()) => y < 1350 ? 1 : y < 1420 ? 2 : 3;

/* ---------- Les zones ---------- */
const R50_Z = {
  fort: { n: 'Fort-Rouille', city: ['Le Centre', 'Le Mur', 'Porte-Nord', 'Cantine-Haute', 'Les Remparts'], rad: 1, d: 'Le plus grand camp fortifié des Terres : des murs de tôle, une cantine, et un chef qui crie beaucoup.' },
  tours: { n: 'les Tours Mortes', city: ['Gratte-Ciel-Penché', 'Station-Fantôme', 'Le Parking', 'Quartier-des-Vitres', 'Pont-Cassé'], rad: 2, d: 'Les ruines d\'une ville géante d\'avant la Chute. Des trésors partout, des pièges aussi.' },
  cuvette: { n: 'la Cuvette', city: ['Puits-Sec', 'Trou-Vert', 'Camp-Zéro', 'La Fosse', 'Dune-Grise'], rad: 3, d: 'Un désert radioactif où rien ne pousse, sauf les ennuis. L\'eau y vaut plus cher que l\'or.' },
  marais: { n: 'le Marais Fluo', city: ['Brillebourg', 'Le Radeau', 'Fond-Vert', 'Boue-sur-Mer', 'Les Roseaux'], rad: 3, d: 'Un marais qui brille la nuit. Les mutants y vivent tranquilles, loin des Purs.' },
  route: { n: 'la Route Infinie', city: ['Relais-9', 'Station-Service', 'Le Péage', 'Halte-des-Pneus', 'Carrefour-Rouille'], rad: 1, d: 'Une autoroute sans fin où passent les caravanes, les pillards et les fous du volant.' },
  abri: { n: 'l\'Abri 12', city: ['Niveau-1', 'Niveau-4', 'La Serre', 'Le Réacteur', 'Niveau-Moins-Huit'], rad: 0, d: 'Un abri souterrain d\'avant la Chute, propre et ordonné. On n\'y voit jamais le soleil, mais on y mange à l\'heure.' }
};
const R50_ZN = { fort: 'Fort-Rouille', tours: 'Les Tours Mortes', cuvette: 'La Cuvette', marais: 'Le Marais Fluo', route: 'La Route Infinie', abri: 'L\'Abri 12' };
Object.assign(FEM_CUR, { capsules: 1 });
Object.assign(CUR_NAME, { capsules: 'Capsules' });
const R50_NAMES = {
  m: ['Rouille', 'Jax', 'Kurt', 'Dynamo', 'Boulon', 'Max', 'Tank', 'Rex', 'Zed', 'Gasoil', 'Crash', 'Diesel', 'Pneu', 'Silex', 'Clou'],
  f: ['Néon', 'Vipère', 'Cendre', 'Kali', 'Zora', 'Pépite', 'Furie', 'Nova', 'Ferraille', 'Rubis', 'Jante', 'Étincelle', 'Lune', 'Grenade', 'Sirène'],
  l: ['de la Décharge', 'Sans-Dents', 'Deux-Doigts', 'Fer-Blanc', 'du Bidon', 'Boulon-Rouillé', 'Cramé', 'Pneu-Crevé', 'Chrome', 'Radieux', 'Trois-Yeux', 'Tôle-Froissée', 'Gros-Moteur', 'Sans-Peur', 'de la Citerne']
};
let R50_NEXT = null;
const r50Now = () => { if (R50_NEXT) return R50_NEXT; if (UNI_VIEW !== null) return UNI_VIEW === 'apo' && typeof draft !== 'undefined' && draft ? { zone: draft.zone || 'fort' } : null; return r50U() && S.p && S.p.apo ? { zone: S.p.apo.zone } : null; };
namesFor = (orig => function () { if (r50Now()) return R50_NAMES; return orig.apply(this, arguments); })(namesFor);
curAt = (orig => function (y, cc) { const r = orig.apply(this, arguments); if (r50Now() && (cc == null || cc === 'FR')) return Object.assign({}, r, { u: 'capsules', sym: '', f: (r.f || 1) * 25 }); return r; })(curAt);
placeInfo = (orig => function (cc) { const r = orig.apply(this, arguments), n = r50Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R50_ZN[n.zone], f: '☢️', cities: R50_Z[n.zone].city }); return r; })(placeInfo);
econOf = (orig => function (cc) { const r = orig.apply(this, arguments), n = r50Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R50_ZN[n.zone], f: '☢️', cities: R50_Z[n.zone].city }); return r; })(econOf);
terreName = (orig => function () { if (r50Now()) return pick(['la Décharge-Nord', 'la Vieille Usine', 'le Silo', 'la Carrière', 'le Dépôt de bus']); return orig.apply(this, arguments); })(terreName);
const R50_PJ = [
  [['éleveur de rats', 'éleveuse de rats'], ['ramasseur de ferraille', 'ramasseuse de ferraille'], ['porteur d\'eau', 'porteuse d\'eau'], ['mendiant du camp', 'mendiante du camp']],
  [['mécano', 'mécano'], ['garde du mur', 'garde du mur'], ['cuisinier de la cantine', 'cuisinière de la cantine'], ['cultivateur de champignons', 'cultivatrice de champignons']],
  [['marchand de troc', 'marchande de troc'], ['guérisseur des radiations', 'guérisseuse des radiations'], ['chef d\'équipe de fouille', 'cheffe d\'équipe de fouille'], ['distillateur de gnôle', 'distillatrice de gnôle']],
  [['chef de camp', 'cheffe de camp'], ['patron de caravane', 'patronne de caravane'], ['gardien du réservoir d\'eau', 'gardienne du réservoir d\'eau'], ['seigneur de la station-service', 'dame de la station-service']]
];
parentJob = (orig => function (w, g) { if (R50_NEXT) { const j = pick(R50_PJ[Math.max(0, Math.min(3, w))]); return g === 'F' ? j[1] : j[0]; } return orig.apply(this, arguments); })(parentJob);
const R50_IN = { fort: 'au camp de Fort-Rouille', tours: 'dans les Tours Mortes', cuvette: 'dans la Cuvette', marais: 'dans le Marais Fluo', route: 'sur la Route Infinie', abri: 'dans l\'Abri 12' };
const r50At = c => /^La /.test(c) ? 'à la ' + c.slice(3) : /^L'/.test(c) ? 'à l\'' + c.slice(2) : aArt(c);
const r50Dans = c => /^(Le|La|Les) /.test(c) ? 'dans ' + c[0].toLowerCase() + c.slice(1) : /^L'/.test(c) ? 'dans l\'' + c.slice(2) : 'à ' + c;
const R50_WEALTH = ['pauvres comme des cafards', 'survivants ordinaires', 'gens aisés du camp (ils ont un vrai toit)', 'riches de la station-service (ils ont de l\'eau)'];
const r50Fix = () => { const p = S.p, a = p && p.apo; if (!a) return; const C0 = R50_Z[a.zone].city; if (!C0.includes(p.city)) p.city = pick(C0); p.dep = null; p.reg = null; };

/* ---------- Les mutations ---------- */
const R50_MUT = {
  oeil: { n: 'Troisième œil', d: 'Tu vois dans le noir, et un peu dans le futur. Surtout les mauvaises nouvelles.', st: { smarts: 5, looks: -3 } },
  fer: { n: 'Peau de fer', d: 'Ta peau arrête les couteaux. Les câlins, un peu moins agréables.', st: { health: 8, looks: -5 } },
  branchies: { n: 'Branchies', d: 'Tu respires sous l\'eau, même verte. Tu sens le poisson les jours de pluie.', st: { health: 3 } },
  bras: { n: 'Troisième bras', d: 'Un bras en plus, dans le dos. Parfait pour le travail, pénible pour les vestes.', st: { health: 2, looks: -4 } },
  phospho: { n: 'Phosphorescence', d: 'Tu brilles dans le noir. Pratique la nuit, nul pour se cacher.', st: { happy: 4, looks: 2 } },
  radio: { n: 'Radio dans la tête', d: 'Tu captes Radio Cendres directement dans ton crâne. Tu ne peux pas l\'éteindre.', st: { smarts: 3, happy: -3 } },
  estomac: { n: 'Estomac d\'acier', d: 'Tu manges n\'importe quoi : boulons, cafards, conserves gonflées. Rien ne te rend malade.', st: { health: 6 } },
  ecailles: { n: 'Écailles', d: 'Des écailles vertes sur les bras et le cou. Les Purs détestent. Le Marais adore.', st: { health: 4, looks: -2 } }
};
const r50Mut = () => (S.p.apo && S.p.apo.mut) || [];
function r50AddMut(k) { const a = S.p.apo; if (!a || a.mut.includes(k)) return; a.mut.push(k); const T = R50_MUT[k].st; for (const s0 in T) S.p.st[s0] = clamp(S.p.st[s0] + T[s0]); }

/* ---------- Naissance ---------- */
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead, prevA = S && S.p && S.p.apo;
  const uni = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  if (uni !== 'apo') return orig(o);
  const dr = typeof draft !== 'undefined' && draft && draft.uni === 'apo' ? draft : null;
  const zone = (!o.parents && dr && dr.zone) || (o.parents && prevA ? prevA.zone : '') || pick(Object.keys(R50_Z));
  o = Object.assign({}, o, { country: 'FR', city: null, dep: null, reg: null, royal: false, noble: false });
  R50_NEXT = { zone }; let r;
  try { r = orig(o); } finally { R50_NEXT = null; }
  const p = S.p;
  p.apo = { zone, path: '', rk: 0, xp: 0, rad: R50_Z[zone].rad * 4, mut: [], car: 0, camp: null, rep: 0, carav: 0 };
  r50Fix();
  const mk = !o.parents && dr && dr.mut ? (dr.mut === 'hasard' ? pick(Object.keys(R50_MUT)) : dr.mut) : (o.parents && prevA && prevA.mut.length && chance(.4) ? pick(prevA.mut) : (chance(.12 + R50_Z[zone].rad * .04) ? pick(Object.keys(R50_MUT)) : ''));
  if (mk && R50_MUT[mk]) { r50AddMut(mk); if (!o.parents) say(`Tu nais avec une mutation : ${lc1(R50_MUT[mk].n)}. ${R50_MUT[mk].d}`, 'n', 'Mutation'); }
  if (!o.parents && S.log) for (const x of S.log.flatMap(e => e.l || [])) if (typeof x[0] === 'string' && /^Situation familiale : /.test(x[0])) x[0] = `Situation familiale : ${R50_WEALTH[Math.max(0, Math.min(3, p.wealth || 0))]}.`;
  if (!o.parents) { say('Univers : les Terres Gâchées. Personne ne sait vraiment ce qu\'était la Chute. Il reste des ruines, des radiations et des capsules. Chacun se débrouille.', 'big'); say(R50_Z[zone].d, 'n'); }
  return r;
})(newLife);
r36BirthTxt = (orig => function () { if (!r50U()) return orig.apply(this, arguments); const p = S.p, n = `${p.first} ${p.last}`, y = yearLabel(), z = (r50Now() || { zone: 'fort' }).zone; if (!R50_Z[z].city.includes(p.city)) p.city = pick(R50_Z[z].city); return G(`Tu es né ${r50At(p.city)}, ${R50_IN[z]}, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née ${r50At(p.city)}, ${R50_IN[z]}, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`); })(r36BirthTxt);
R36_BIRTH.apo = ['Ta mère a accouché à l\'arrière d\'un camion de la caravane. Le chauffeur n\'a pas ralenti.', 'Le guérisseur du camp t\'a compté les doigts. Il en a trouvé dix. Tout le monde a applaudi : c\'est rare.', 'Ton premier cri a fait aboyer tous les chiens à deux têtes du camp. Les quatre têtes de chacun.', 'Pour fêter ta naissance, ton père a ouvert une boîte de pêches d\'avant la Chute. Elle était encore bonne. Presque.'];

/* ---------- Création ---------- */
creatorNobleHtml = (orig => d => {
  if (d.uni !== 'apo') return orig(d);
  d.noble = false; d.royal = false;
  if (!d.zone) d.zone = 'fort';
  if (d.mut === undefined) d.mut = '';
  const Z = R50_Z[d.zone], M = d.mut && d.mut !== 'hasard' ? R50_MUT[d.mut] : null;
  return `<div class="idcard"><div class="head"><span>Zone natale</span><span>${esc(R50_ZN[d.zone])}</span></div><div class="chips wrap">${Object.keys(R50_Z).map(k => `<button class="chip-btn" data-zone="${k}" aria-pressed="${d.zone === k}">${esc(R50_ZN[k])}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(Z.d)}</p></div>`
    + `<div class="idcard"><div class="head"><span>Mutation</span><span>${esc(d.mut === 'hasard' ? 'Au hasard' : M ? M.n : 'Aucune')}</span></div><div class="chips wrap"><button class="chip-btn" data-mut="" aria-pressed="${!d.mut}">Aucune</button><button class="chip-btn" data-mut="hasard" aria-pressed="${d.mut === 'hasard'}">Au hasard</button>${Object.keys(R50_MUT).map(k => `<button class="chip-btn" data-mut="${k}" aria-pressed="${d.mut === k}">${esc(R50_MUT[k].n)}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(M ? M.d : d.mut === 'hasard' ? 'Tu découvriras ta mutation à la naissance.' : 'Tu nais sans mutation. Pour l\'instant.')}</p></div>`;
})(creatorNobleHtml);
creatorRoyalHtml = (orig => function (d) { if (d && d.uni === 'apo') return ''; return orig.apply(this, arguments); })(creatorRoyalHtml);
const r50DraftNames = d => { R50_NEXT = { zone: d.zone || 'fort' }; try { draftNames(d); } finally { R50_NEXT = null; } };
wireCreatorRoyal = (orig => (d, paint, keep) => {
  orig(d, paint, keep);
  const H = $('screenHost');
  H.querySelectorAll('[data-zone]').forEach(b => b.onclick = () => { keep(); d.zone = b.dataset.zone; r50DraftNames(d); paint(); });
  H.querySelectorAll('[data-mut]').forEach(b => b.onclick = () => { keep(); d.mut = b.dataset.mut; paint(); });
  H.querySelectorAll('[data-uni]').forEach(b => b.addEventListener('click', () => { if (d.uni === 'apo') { d.zone = d.zone || 'fort'; d.country = 'FR'; r50DraftNames(d); paint(); } }));
})(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'apo') { d.zone = pick(Object.keys(R50_Z)); d.mut = chance(.3) ? 'hasard' : ''; d.country = 'FR'; r50DraftNames(d); } return d; })(randomDraft);

/* ---------- Le monde sans la vieille France ---------- */
const R50_KEEP = new Set(['paysan', 'journalier', 'berger', 'bucheron', 'pecheur', 'forgeron', 'potier', 'tisserand', 'charpentier', 'menuisier', 'cordonnier', 'tailleur', 'tonnelier', 'colporteur', 'aubergiste', 'boulanger', 'boucher', 'cuisinier_old', 'lavandiere', 'barbier', 'porteur_eau', 'macon', 'couvreur', 'barbier_chir', 'apothicaire', 'bourreau', 'musicien', 'montreur', 'fossoyeur', 'o_pleur', 'palefrenier', 'meunier', 'tanneur', 'arracheur', 'troubadour', 'sagefemme', 'nourrice', 'domestique', 'guet']);
function r50Patch() { for (const j of JOBS) { if (j.r50) continue; j.r50 = 1; if (/^ap_/.test(j.id) || R50_KEEP.has(j.id)) continue; const w = j.where; j.where = w ? () => !r50U() && w() : () => !r50U(); } }
setTimeout(r50Patch, 0);
newLife = (orig => (o = {}) => { r50Patch(); return orig(o); })(newLife);
const R50_HIDE = new Set(['bourse', 'specs', 'pol_noble', 'pray', 'hotel', 'emig', 'papiers', 'trip', 'demenager', 'pol_carriere', 'pol_cour', 'timetravel', 'club', 'tryout', 'invent_sport', 'changepos', 'r4_coll', 'foi_pel', 'heist', 'casse']);
activityList = (orig => function () { const L = orig.apply(this, arguments); return r50U() ? L.filter(a => !R50_HIDE.has(a.id)) : L; })(activityList);
ERA_FIX.unshift(
  [/(?<![\p{L}'])le roi(?!\p{L})/gu, () => r50U(), 'le Seigneur des Cendres'], [/(?<![\p{L}'])Le roi(?!\p{L})/gu, () => r50U(), 'Le Seigneur des Cendres'],
  [/(?<![\p{L}'])du roi(?!\p{L})/gu, () => r50U(), 'du Seigneur des Cendres'], [/(?<![\p{L}'])au roi(?!\p{L})/gu, () => r50U(), 'au Seigneur des Cendres'],
  [/(?<![\p{L}'])la reine(?!\p{L})/gu, () => r50U(), 'la Dame des Cendres'], [/(?<![\p{L}'])La reine(?!\p{L})/gu, () => r50U(), 'La Dame des Cendres'],
  [/(?<![\p{L}'])le château(?!\p{L})/gu, () => r50U(), 'le fort'], [/(?<![\p{L}'])du château(?!\p{L})/gu, () => r50U(), 'du fort'], [/(?<![\p{L}'])au château(?!\p{L})/gu, () => r50U(), 'au fort'],
  [/(?<![\p{L}'])le précepteur(?!\p{L})/gu, () => r50U(), 'le vieux qui sait lire'], [/Chez le précepteur/g, () => r50U(), 'Chez le vieux qui sait lire'],
  [/(?<![\p{L}'])la peste(?!\p{L})/gu, () => r50U(), 'la fièvre des cendres'], [/(?<![\p{L}'])des chevaliers(?!\p{L})/gu, () => r50U(), 'des motards de la Horde'], [/(?<![\p{L}'])un chevalier(?!\p{L})/gu, () => r50U(), 'un motard de la Horde']
);
nobleBirth = (orig => function () { if (r50Now()) return null; return orig.apply(this, arguments); })(nobleBirth);

/* ---------- Religions des Terres ---------- */
Object.assign(REL, {
  atome: { uni: 'apo', le: 'le culte des Enfants de l\'Atome', n: 'Enfants de l\'Atome', a: ['Enfant de l\'Atome', 'Enfant de l\'Atome'], lieu: 'le cratère sacré', off: 'la Grande Lueur', jeune: 'le Jeûne du Plomb', fete: 'la Fête du Champignon', pray: 'Prier la Sainte Bombe', ic: 'sun', col: '#c8e65a',
    pel: [['au Cratère Originel, dans la Cuvette', 800, -99999], ['à la Centrale Endormie', 1200, -99999]] },
  avant: { uni: 'apo', le: 'le Culte du Grand Avant', n: 'Culte du Grand Avant', a: ['Fidèle du Grand Avant', 'Fidèle du Grand Avant'], lieu: 'le sanctuaire des reliques', off: 'la Lecture du Catalogue', jeune: 'le Jeûne de la Prise Électrique', fete: 'la Fête du Grille-Pain', pray: 'Prier les Saintes Reliques', ic: 'star', col: '#e6b35a',
    pel: [['au Grand Supermarché en ruine', 900, -99999], ['à la Tour du Signal', 1100, -99999]] }
});
R45_REL.apo = ['atome', 'avant'];
Object.assign(offTxt, {
  atome: ['Pendant la Grande Lueur, les fidèles chantent devant une vieille ogive peinte en doré. Le prêtre dit qu\'elle est désamorcée. Il le dit vite.', 'Le prêtre de l\'Atome t\'a béni avec un compteur Geiger. Il a crépité. Tout le monde a applaudi.'],
  avant: ['La Lecture du Catalogue : le prêtre lit une page d\'un vieux catalogue de vente par correspondance. « Et Il créa la friteuse sans huile. » La foule s\'incline.', 'Tu as touché le Saint Grille-Pain. Il ne marche pas. C\'est ça, le miracle.']
});
R45_RITES.atome = [() => 'À ta naissance, le prêtre de l\'Atome t\'a passé au compteur Geiger. Il a fait un petit bip. C\'est un signe de bénédiction.', () => G('Ta Première Lueur : une nuit au bord du cratère sacré. Tu en reviens bronzé d\'un côté seulement.', 'Ta Première Lueur : une nuit au bord du cratère sacré. Tu en reviens bronzée d\'un côté seulement.')];
R45_RITES.avant = [() => 'À ta naissance, tes parents ont posé ta main sur une télécommande sacrée. Tu as appuyé sur un bouton. Rien ne s\'est passé, comme prévu.', () => 'Ta Première Relique : on te confie un objet d\'avant la Chute à garder toute ta vie. Le tien est un ouvre-boîte. Tu es un peu déçu par le destin.'];
faithFor = (orig => function () { if (r50Now()) return chance(.35) ? 'sans' : chance(.5) ? 'atome' : 'avant'; return orig.apply(this, arguments); })(faithFor);

/* ---------- Mourir et vivre dans les Terres ---------- */
ERA_TXT.old.apo = ['dans ton fauteuil de bus, en regardant le soleil se coucher sur la décharge.', 'paisiblement, une boîte de pêches d\'avant à la main.', 'en racontant une dernière fois comment c\'était, les Années Cendres.'];
ERA_TXT.acc.apo = ['en marchant sur une vieille mine. Elle attendait depuis longtemps.', 'sous les roues d\'un buggy de la Horde Chromée qui ne freinait jamais.', 'après la morsure d\'un rat géant de la décharge.', 'en buvant de l\'eau du mauvais puits.'];
['ma_tournoi'].forEach(id => { const e = EV[id]; if (!e) return; const o = e.if; e.if = (s, c) => !r50U() && (!o || o(s, c)); });
ERA_TXT.child.apo = 'd\'une fièvre des cendres. Le guérisseur n\'avait plus de médicaments d\'avant.';
R45_KIDACC.apo = ['en jouant dans une carcasse de voiture qui s\'est effondrée.', 'en tombant dans un vieux puits de métro.', 'en voulant caresser un chien à deux têtes. L\'une des deux n\'était pas d\'accord.'];
monthFlavor = (orig => function () { if (r50U()) return pickFresh(R50_MONTH, 'm50'); return orig.apply(this, arguments); })(monthFlavor);
const R50_MONTH = ['Tempête de poussière cette semaine. Tout le camp tousse en chœur.', 'Le marchand de pneus est passé. Tout le monde a regardé, personne n\'a acheté.', 'Un convoi de la Compagnie des Routes arrive. Le camp se transforme en marché pour trois jours.', 'Pluie acide légère. On sort les parapluies en tôle.', 'Le puits a donné de l\'eau claire. On a fait la fête toute la nuit.', 'Rumeur au camp : la Horde Chromée rôde. Tout le monde dort avec une barre à mine.'];

/* ---------- Les voies ---------- */
const R50_PATH = {
  pillard: { n: 'Pillard', d: 'Gang, raids et véhicules bricolés', r: [['Petit voyou des routes', 'Petite voyou des routes'], ['Pillard', 'Pillarde'], ['Chef de raid', 'Cheffe de raid'], ['Seigneur de guerre', 'Dame de guerre'], ['Roi des Routes', 'Reine des Routes']] },
  fouilleur: { n: 'Fouilleur', d: 'Explorer les ruines, trouver les trésors d\'avant', r: [['Gamin des ruines', 'Gamine des ruines'], ['Fouilleur', 'Fouilleuse'], ['Fouilleur chevronné', 'Fouilleuse chevronnée'], ['Maître fouilleur', 'Maîtresse fouilleuse'], ['Légende des Ruines', 'Légende des Ruines']] },
  chef: { n: 'Chef de camp', d: 'Bâtir un abri, nourrir et protéger les tiens', r: [['Bricoleur de cabane', 'Bricoleuse de cabane'], ['Chef de hameau', 'Cheffe de hameau'], ['Chef de camp', 'Cheffe de camp'], ['Gouverneur de forteresse', 'Gouverneure de forteresse'], ['Père des Terres', 'Mère des Terres']] },
  marchand: { n: 'Marchand des routes', d: 'Caravanes, troc et capsules', r: [['Colporteur à pied', 'Colporteuse à pied'], ['Marchand des routes', 'Marchande des routes'], ['Maître de caravane', 'Maîtresse de caravane'], ['Baron du troc', 'Baronne du troc'], ['Prince des Capsules', 'Princesse des Capsules']] }
};
const R50_XP = [0, 15, 40, 70, 100];
const r50A = () => S.p && S.p.apo;
const r50T = () => { const a = r50A(); return a && a.path ? gt(R50_PATH[a.path].r[a.rk]) : ''; };
function r50Gain(x) {
  const a = r50A(); a.xp = Math.min(130, a.xp + x); let up = 0;
  while (a.rk < 4 && a.xp >= R50_XP[a.rk + 1]) { a.rk++; up = 1; }
  if (up) say(G(`Te voilà ${lc1(r50T())}. On te salue un peu plus bas dans les Terres.`, `Te voilà ${lc1(r50T())}. On te salue un peu plus bas dans les Terres.`), 'big', 'Terres Gâchées');
}
const r50Rad = n => { const a = r50A(); a.rad = clamp(a.rad + n); };

ACTIVITIES.push({ id: 'r50_vie', cat: 'apo', ic: 'skull', n: () => r50T() || 'Ta vie dans les Terres', d: () => { const a = r50A(); return a ? `${S.p.city}, ${R50_ZN[a.zone]}` : ''; }, w: 'free', ok: p => !!p.apo && p.age >= 6, why: () => 'Univers post-apo', menu: () => r50VieMenu() });
ACTIVITIES.push({ id: 'r50_voie', cat: 'apo', ic: 'bolt', n: () => r50T() || 'Ta voie', d: () => { const a = r50A(); return a && a.path ? R50_PATH[a.path].d : 'Choisis d\'abord une voie'; }, w: 'free', ok: p => !!(p.apo && p.apo.path), why: () => 'Choisis d\'abord une voie', menu: () => r50VoieMenu() });
R43_TAB.apo = ['Terres', 'skull', ['r50_vie', 'r50_voie']];

function r50VieMenu() {
  const p = S.p, a = p.apo, L = [];
  if (!a.path && p.age >= 14) L.push({ n: 'Choisir ta voie', d: 'Pillard, fouilleur, chef de camp, marchand', menu: () => Object.keys(R50_PATH).map(k => ({ n: R50_PATH[k].n, d: R50_PATH[k].d, run: () => { a.path = k; a.rk = 0; a.xp = 0; if (k === 'chef') a.camp = { pop: 4, def: 5, food: 10 }; fx({ happy: 6 }); return [R50_START[k], 'big']; } })) });
  else if (a.path) L.push({ n: 'Changer de voie', d: `Aujourd'hui : ${r50T()}`, run: () => { a.path = ''; a.rk = 0; a.xp = 0; return ['Tu laisses tout tomber. Dans les Terres, on recommence souvent à zéro. C\'est même le principe.', 'n']; } });
  L.push({ n: 'Fouiller une ruine du coin', d: 'Des trouvailles… et des radiations', run: () => r50Fouille(1) });
  L.push({ n: 'Troquer au marché', d: 'Échanger ce que tu as contre ce qu\'il te faut', run: () => { if (lim('r50troc', 2)) return ['Le marché est fermé. Le marchand de rats grillés aussi.', 'x']; const g = EM(rnd(-100, 500)); fx({ money: g, happy: 2 }); return [g > 0 ? pick(['Tu échanges un vieux pneu contre trois boîtes de haricots et un chapeau. Excellente affaire.', 'Tu vends une cuillère tordue à un collectionneur. Il dit qu\'elle est « d\'époque ». Elles le sont toutes.']) : 'Tu échanges ta veste contre une carte au trésor. La carte est un menu de restaurant d\'avant. Tu as froid.', g > 0 ? 'g' : 'b']; } });
  L.push({ n: 'Te faire soigner des radiations', d: `Radiations : ${a.rad}/100 · ${fmt(EM(800))}`, run: () => { const c = EM(800); if (p.money < c) return [`Le guérisseur veut ${fmt(c)}. Tu ne les as pas. Il te conseille de « boire beaucoup d'eau, de la propre si possible ».`, 'x']; fx({ money: -c, health: 4 }); r50Rad(-rnd(15, 30)); return ['Le guérisseur te fait boire une potion orange et te frotte avec de la terre. Ton compteur Geiger se calme. Toi aussi.', 'g']; } });
  L.push({ n: 'Partir vivre ailleurs dans les Terres', d: `Aujourd'hui : ${R50_ZN[a.zone]}`, menu: () => Object.keys(R50_Z).filter(k => k !== a.zone).map(k => ({ n: R50_ZN[k], d: R50_Z[k].d, run: () => { if (lim('r50move', 1)) return ['Tu viens déjà de déménager. Ton baluchon n\'est même pas défait.', 'x']; if (k === 'abri' && chance(.5)) return ['Les gardes de l\'Abri 12 refusent de t\'ouvrir. « Liste d\'attente : quarante ans. » Tu repars.', 'b']; a.zone = k; p.city = pick(R50_Z[k].city); fx({ happy: rnd(-3, 6) }); return [`Tu charges tes affaires sur un chariot et tu pars ${R50_IN[k]}. Nouvelle maison : ${p.city}.`, 'g']; } })) });
  return L;
}
const R50_START = {
  pillard: 'Tu rejoins une bande de pillards. On te donne une veste à clous, un surnom et un vieux buggy sans portières. Bienvenue dans la Horde.',
  fouilleur: 'Tu prends une pelle, une lampe à dynamo et un compteur Geiger fêlé. Les ruines t\'attendent. Elles ont tout leur temps.',
  chef: 'Tu plantes quatre piquets, tu tends une bâche et tu déclares : « Ici, c\'est chez nous. » Trois personnes te suivent déjà. Et un chien.',
  marchand: 'Tu remplis un sac de babioles et tu prends la route. Ta première règle : tout s\'échange. Ta deuxième : surtout la tienne.'
};
const R50_LOOT = [['une boîte de conserve pas trop gonflée', 1], ['un grille-pain d\'avant (il ne marche pas, mais il brille)', 2], ['une cassette de musique d\'avant', 3], ['un pneu presque neuf', 3], ['une trousse de soins scellée', 4], ['un vieux jeu de cartes complet', 2], ['une bouteille d\'eau minérale d\'origine', 5], ['une montre qui donne encore l\'heure', 6], ['une caisse de capsules oubliée', 8], ['un livre d\'avant, entier : « Bien choisir son aspirateur »', 4]];
function r50Fouille(lvl) {
  const p = S.p, a = p.apo;
  if (lim('r50fouille', lvl > 1 ? 1 : 2)) return ['Tu as assez fouillé cette année. Tes poumons demandent une pause.', 'x'];
  const z = R50_Z[a.zone].rad + (lvl > 1 ? 2 : 0), skill = a.path === 'fouilleur' ? a.rk * .06 : 0;
  r50Rad(rnd(1, 4) * (z + 1) - (r50Mut().includes('fer') ? 2 : 0));
  if (chance(.06 * lvl + z * .02 - skill)) { fx({ health: -rnd(8, 20), happy: -4 }); if (S.p.st.health <= 0 && chance(.5)) { die('écrasé·e sous un plafond de ruine qui attendait la moindre excuse.'); return ['…', 'b']; } return [pick(['Le plancher cède. Tu passes un étage sans prendre l\'escalier.', 'Un rat géant défend son territoire. Il gagne aux points.', 'Un piège d\'avant la Chute se déclenche : une alarme hurle pendant une heure. Tu cours encore.']), 'b']; }
  const L0 = pick(R50_LOOT), v = EM(L0[1] * rnd(80, 200) * lvl * (1 + skill * 3));
  fx({ money: v, happy: 3 }); if (a.path === 'fouilleur') r50Gain(lvl > 1 ? 8 : 4);
  if (lvl > 1 && chance(.2)) queue('r50_relique');
  return [`Tu trouves ${L0[0]}. Tu revends ta trouvaille ${fmt(v)}.`, 'g'];
}
function r50VoieMenu() {
  const p = S.p, a = p.apo, L = [];
  if (a.path === 'pillard') {
    L.push({ n: 'Lancer un raid', d: 'Caravanes, dépôts, camps mal gardés', danger: 1, run: () => {
      if (lim('r50raid', 2)) return ['Ta bande a besoin de souffler. Et de réparer le buggy.', 'x'];
      const ok = chance(.4 + a.rk * .07 + a.car * .04 + p.st.health / 600);
      if (ok) { const g = EM(rnd(600, 2500) * (1 + a.rk / 2)); fx({ money: g, happy: 5 }); r50Gain(rnd(6, 10)); a.rep = clamp(a.rep + 3); return [`${pick(['Vous fondez sur une caravane dans un nuage de poussière. Les marchands lèvent les mains. Vous repartez avec les caisses et leur dignité.', 'Raid éclair sur un dépôt de carburant. Vous partez avant même que l\'alarme (un gamin avec une casserole) ne sonne.'])} Butin : ${fmt(g)}.`, 'g']; }
      if (chance(.06)) { die('pendant un raid, quand la caravane s\'est révélée être un convoi de la Compagnie des Routes, très bien armé.'); return ['…', 'b']; }
      fx({ health: -rnd(10, 22), happy: -5 }); if (chance(.3)) { p.record = (p.record || 0) + 1; return ['Le raid tourne mal. Les gardes du camp t\'attrapent et te mettent au pilori une semaine. Les enfants te jettent des tomates (rares, donc ça vexe).', 'b']; }
      return ['Le raid tourne mal : la caravane avait des tourelles. Tu rentres à pied, avec un trou dans ta veste et un autre dans ton ego.', 'b'];
    } });
    L.push({ n: 'Bricoler ton véhicule', d: `Véhicule : ${R50_CAR[a.car]}`, run: () => { if (a.car >= R50_CAR.length - 1) return ['Ton bolide est au maximum. Même la Horde Chromée le jalouse.', 'x']; const c = EM(600 * (a.car + 1)); if (p.money < c) return [`Il te faut ${fmt(c)} de pièces détachées.`, 'x']; fx({ money: -c }); a.car++; return [`Après des semaines de soudure, ton véhicule devient : ${R50_CAR[a.car]}. Tu ne sens plus tes doigts, mais quel bruit !`, 'g']; } });
    L.push({ n: 'Courir la Course des Carcasses', d: 'Une course sans règles, sur la Route Infinie', danger: 1, run: () => { if (lim('r50course', 1)) return ['Une Course des Carcasses par an. Il faut le temps de ramasser les morceaux.', 'x']; if (chance(.25 + a.car * .1)) { const g = EM(rnd(1500, 5000)); fx({ money: g, happy: 10 }); r50Gain(8); p.fame = clamp((p.fame || 0) + 4); return [`Tu franchis la ligne en premier, en flammes mais en premier. La foule hurle ton nom. Prime : ${fmt(g)}.`, 'big']; } fx({ health: -rnd(5, 15) }); return ['Ton moteur explose au troisième virage. Tu finis la course en poussant. Tu termines quand même, sous les applaudissements ironiques.', 'b']; } });
  } else if (a.path === 'fouilleur') {
    L.push({ n: 'Explorer une zone interdite', d: 'Les meilleurs trésors… et les pires radiations', danger: 1, run: () => r50Fouille(3) });
    L.push({ n: 'Cartographier les ruines', d: 'Vendre tes cartes aux autres fouilleurs', run: () => { if (lim('r50carte', 1)) return ['Ta carte de l\'année est déjà vendue. Elle est même un peu juste.', 'x']; const g = EM(rnd(400, 1200) * (1 + a.rk / 3)); fx({ money: g }); r50Gain(5); return [`Tu dessines une carte des Tours Mortes, avec les pièges en rouge et les trésors en bleu. Tu la vends ${fmt(g)}.`, 'g']; } });
  } else if (a.path === 'chef') {
    const c = a.camp || (a.camp = { pop: 4, def: 5, food: 10 });
    L.push({ n: 'Agrandir le camp', d: `${c.pop} habitants · défense ${c.def} · vivres ${c.food}`, run: () => { if (lim('r50camp', 1)) return ['Le camp a déjà grandi cette année. Les gens râlent : il manque des toilettes.', 'x']; const k = EM(400 * (1 + c.pop / 10)); if (p.money < k) return [`Il te faut ${fmt(k)} de tôle et de clous.`, 'x']; fx({ money: -k }); c.pop += rnd(3, 8); r50Gain(6); return [`Nouvelles cabanes, nouveau mur, nouvelles familles. Ton camp compte maintenant ${c.pop} habitants.`, 'g']; } });
    L.push({ n: 'Renforcer les défenses', d: 'Murs, pièges et guetteurs', run: () => { if (lim('r50def', 1)) return ['Les murs sont déjà hérissés de clous. On ne peut plus s\'y adosser.', 'x']; c.def = clamp(c.def + rnd(5, 12)); r50Gain(3); return ['Tu fais planter des pieux, creuser un fossé et poser des boîtes de conserve qui font du bruit. Les pillards vont réfléchir.', 'g']; } });
    L.push({ n: 'Cultiver et élever', d: 'Champignons, cafards et rats géants', run: () => { if (lim('r50food', 1)) return ['Les champignons ont besoin de temps. Les rats aussi.', 'x']; c.food += rnd(8, 18); r50Gain(3); return [pick(['Ta champignonnière produit enfin. Les champignons sont violets, mais nourrissants.', 'L\'élevage de rats géants prospère. Les enfants leur donnent des noms. C\'est un problème le jour du repas.']), 'g']; } });
    L.push({ n: 'Accueillir des réfugiés', d: 'Plus de bras, plus de bouches', run: () => { if (lim('r50ref', 1)) return ['Le camp est plein. Les derniers arrivés dorment dans le bus.', 'x']; queue('r50_refugies'); return ['', 'q']; } });
  } else if (a.path === 'marchand') {
    L.push({ n: 'Monter une expédition', d: 'Une caravane, une route, un pari', danger: 1, run: () => {
      if (lim('r50carav', 2)) return ['Tes bêtes de somme sont épuisées. Tes fesses aussi.', 'x'];
      const mise = EM(500 * (1 + a.rk)); if (p.money < mise) return [`Il te faut ${fmt(mise)} de marchandises pour partir.`, 'x'];
      fx({ money: -mise });
      if (chance(.55 + a.rk * .06)) { const g = Math.round(mise * (1.6 + Math.random() * 1.6)); fx({ money: g, happy: 5 }); r50Gain(rnd(5, 9)); a.carav++; return [`${pick(['Ta caravane traverse la Cuvette sans encombre. À Fort-Rouille, tes boîtes de haricots partent comme des petits pains.', 'Tu vends des parapluies au Marais Fluo juste avant les pluies acides. Coup de génie.'])} Tu reviens avec ${fmt(g)}.`, 'g']; }
      if (chance(.05)) { die('quand ta caravane a croisé la Horde Chromée dans un mauvais jour. Il n\'y a pas de bons jours avec la Horde.'); return ['…', 'b']; }
      fx({ happy: -6 }); return ['Des pillards attaquent ta caravane. Tu sauves ta vie, ton chameau à deux bosses (et trois pattes), mais pas la marchandise.', 'b'];
    } });
    L.push({ n: 'Négocier un droit de passage', d: 'Avec la Horde Chromée', run: () => { if (lim('r50horde', 1)) return ['La Horde ne négocie qu\'une fois par an. Le reste du temps, elle tire.', 'x']; if (chance(.5 + p.st.smarts / 400)) { a.rep = clamp(a.rep + 5); r50Gain(6); return ['Tu offres au chef de la Horde un vrai rétroviseur d\'avant. Il pleure d\'émotion. Tes caravanes passent librement toute l\'année.', 'g']; } fx({ money: -Math.min(p.money, EM(800)) }); return ['La Horde accepte ton cadeau… puis te le reprend, avec ton porte-monnaie. Négociation terminée.', 'b']; } });
  }
  return L;
}
const R50_CAR = ['un vieux vélo', 'une moto bricolée', 'un buggy à pointes', 'un camion blindé lance-flammes', 'un monstre de tôle à six roues'];

/* ---------- Les événements des Terres ---------- */
ev({ id: 'r50_relique', title: 'Une relique d\'avant', if: s => r50U(),
  init: () => ({ i: rnd(0, R50_REL.length - 1) }),
  t: (s, c) => `Au fond d'une ruine, tu trouves ${R50_REL[c.i][0]}. Personne ne sait à quoi ça sert. ${R50_REL[c.i][1]}`,
  c: [['La vendre au Culte du Grand Avant', (s, c) => { const g = EM(rnd(2000, 6000)); fx({ money: g }); return [`Les prêtres du Grand Avant la déclarent « sainte » et te la paient ${fmt(g)}. Elle sera exposée au sanctuaire, sous un drap.`, 'g']; }],
    ['La garder', (s, c) => { fx({ happy: 6 }); S.p.flags.r50rel = (S.p.flags.r50rel || 0) + 1; return ['Tu la poses sur une étagère. Tous les soirs, tu la regardes. Tu te demandes à quoi ressemblait le monde, avant.', 'n']; }]] });
const R50_REL = [['une boîte noire avec des boutons et une antenne', 'Les anciens disent que ça servait à « zapper ».'], ['un objet rond en plastique avec un trou au milieu', 'Ça brille quand on le tourne au soleil. Ça s\'appelait peut-être un « CD ».'], ['une petite statue d\'un homme en costume avec un ballon', 'Elle est marquée « trophée de la meilleure équipe de bureau ».'], ['un appareil avec une poignée qui fait « vrrr » quand on appuie', 'Une perceuse ? Une arme ? Un instrument de musique ? Le débat est ouvert.']];
ev({ id: 'r50_purs', title: 'Les Purs', if: s => r50U() && r50Mut().length > 0,
  t: () => `Une patrouille des Purs, ces fanatiques qui veulent « nettoyer les Terres des mutants », entre ${r50Dans(S.p.city)}. Ils regardent ${lc1(R50_MUT[r50Mut()[0]].n)} avec dégoût, et toi avec.`,
  c: [['Leur tenir tête', () => { if (chance(.45 + S.p.st.health / 400)) { fx({ happy: 8 }); S.p.apo.rep = clamp(S.p.apo.rep + 5); return ['Tu leur fais face. Les gens du camp se rangent derrière toi, un par un. Les Purs repartent. Ce soir-là, on boit à ta santé.', 'big']; } fx({ health: -rnd(10, 20), happy: -6 }); return ['Ils sont cinq, tu es seul·e. Tu te réveilles dans un fossé. Mais vivant·e, et c\'est déjà ça.', 'b']; }],
    ['Te cacher dans le Marais', () => { fx({ happy: -4 }); return ['Tu passes trois jours dans le Marais Fluo. Les mutants du coin te nourrissent et te prêtent une cabane. Les Purs ne s\'y aventurent jamais.', 'n']; }]] });
ev({ id: 'r50_mutation', title: 'Ça pousse', if: s => r50U() && !!s.p.apo,
  init: () => ({ k: pick(Object.keys(R50_MUT).filter(k => !r50Mut().includes(k))) || 'phospho' }),
  t: (s, c) => `Trop de radiations. Un matin, quelque chose a changé : ${lc1(R50_MUT[c.k].n)}. ${R50_MUT[c.k].d}`,
  c: [['L\'accepter', (s, c) => { r50AddMut(c.k); S.p.apo.rad = clamp(S.p.apo.rad - 30); fx({ happy: 2 }); return ['Tu te regardes longtemps dans un bout de miroir. Puis tu hausses les épaules. Dans les Terres, on fait avec ce qu\'on a. Toi, tu as un peu plus.', 'n']; }],
    ['La cacher', (s, c) => { r50AddMut(c.k); S.p.apo.rad = clamp(S.p.apo.rad - 30); fx({ happy: -5 }); return ['Tu portes des manches longues, un bonnet et un air innocent. Personne ne remarque rien. Pour l\'instant.', 'n']; }]] });
ev({ id: 'r50_attaque', title: 'Les pillards attaquent', if: s => r50U() && !!(s.p.apo && s.p.apo.camp),
  t: () => G(`La Horde Chromée fonce sur ton camp, vingt buggies en ligne. Tes ${S.p.apo.camp.pop} habitants te regardent. Tu es le chef.`, `La Horde Chromée fonce sur ton camp, vingt buggies en ligne. Tes ${S.p.apo.camp.pop} habitants te regardent. Tu es la cheffe.`),
  c: [['Défendre le camp', () => { const c = S.p.apo.camp; if (chance(.3 + c.def / 120)) { c.def = clamp(c.def - rnd(2, 6)); r50Gain(10); fx({ happy: 12 }); return ['Les pièges fonctionnent, les murs tiennent, les gamins lancent des boîtes de conserve. La Horde fait demi-tour. Le camp chante jusqu\'à l\'aube.', 'big']; } c.pop = Math.max(2, c.pop - rnd(2, 6)); c.food = Math.max(0, c.food - rnd(5, 15)); fx({ health: -rnd(10, 20), happy: -12 }); return ['Ils passent le mur. Ils prennent les vivres et brûlent trois cabanes. Le camp survit, mais on enterre des amis.', 'b']; }],
    ['Payer le tribut', () => { const k = Math.min(S.p.money, EM(rnd(1000, 3000))); fx({ money: -k, happy: -5 }); return [`Tu paies ${fmt(k)} de tribut. La Horde repart en klaxonnant. Personne n'est mort, mais personne n'est fier.`, 'n']; }]] });
ev({ id: 'r50_refugies', title: 'Des réfugiés', if: s => r50U() && !!(s.p.apo && s.p.apo.camp),
  t: () => 'Une famille de réfugiés se présente à la porte du camp : six personnes, une chèvre et un vieux qui parle aux nuages. Ils n\'ont rien.',
  c: [['Les accueillir', () => { const c = S.p.apo.camp; c.pop += 6; c.food = Math.max(0, c.food - 4); fx({ happy: 6 }); r50Gain(4); return ['Tu leur ouvres la porte. Le vieux qui parle aux nuages se révèle être un excellent mécano. La chèvre, une excellente gardienne.', 'g']; }],
    ['Les refuser', () => { fx({ happy: -6 }); return ['Tu fermes la porte. Ils repartent vers la Cuvette. Le soir, tu n\'arrives pas à manger.', 'b']; }]] });
const R50_NEWS = {
  1: ['Radio Cendres : bonjour aux survivants ! Aujourd\'hui, la météo : gris. Demain : gris. Le week-end : gris foncé.', 'Radio Cendres : un fouilleur a trouvé un ascenseur qui marche dans les Tours Mortes. Il est coincé dedans depuis.', 'Radio Cendres : rappel, l\'eau verte ne se boit pas. Même avec du sucre.'],
  2: ['Radio Cendres : la Horde Chromée a organisé sa première fête. Il y a eu quarante explosions, dont trois prévues.', 'Radio Cendres : la Compagnie des Routes ouvre un relais avec des vraies toilettes. La queue fait trois kilomètres.', 'Radio Cendres : les Purs défilent à Fort-Rouille. Les mutants du Marais ont répondu en brillant plus fort.'],
  3: ['Radio Cendres : Fort-Rouille élit son premier conseil. Le premier vote porte sur l\'interdiction des buggies après minuit.', 'Radio Cendres : on a replanté un vrai arbre au centre de Fort-Rouille. Il a déjà un garde du corps.', 'Radio Cendres : l\'Abri 12 ouvre ses portes pour la première fois. Les habitants découvrent le soleil. Ils ont pris des coups de soleil en vingt minutes.']
};
const R50_SC = ['Un chien à deux têtes s\'est installé devant chez toi. Les deux têtes ne sont pas d\'accord sur toi.', 'Quelqu\'un a peint « LA CHUTE, C\'ÉTAIT MIEUX AVANT » sur le mur du camp. Personne ne comprend la phrase, mais tout le monde approuve.', 'Le vieux du camp raconte qu\'avant la Chute, l\'eau sortait toute seule d\'un tuyau. Les enfants rient. Il insiste.', 'Concours de la meilleure soupe de cafards au camp. Le gagnant refuse de donner sa recette. C\'est sans doute mieux.'];

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead || !r50U() || !p.apo) return; const a = p.apo;
  r50Fix();
  r50Rad(R50_Z[a.zone].rad - 1 - (r50Mut().includes('estomac') ? 1 : 0));
  if (a.rad >= 50) fx({ health: -Math.round((a.rad - 40) / 15) });
  if (p.age >= 6 && chance(.25)) say(pickFresh(R50_NEWS[r50Era()], 'n50_' + r50Era()), 'n', 'Radio Cendres');
  else if (p.age >= 6 && chance(.12)) say(pickFresh(R50_SC, 'n50s'), 'n', 'Terres');
  for (const k of r50Mut()) if (chance(.06)) say(R50_MUTL[k], 'n', 'Mutation');
  if (p.prison) return;
  if (a.camp) { a.camp.food = Math.max(0, a.camp.food + Math.round(a.camp.pop / 4) - Math.round(a.camp.pop / 3)); if (a.camp.food <= 0 && chance(.5)) { a.camp.pop = Math.max(2, a.camp.pop - rnd(1, 4)); say('La famine frappe ton camp. Des familles partent chercher mieux ailleurs. Tu les regardes s\'éloigner sur la route.', 'b', 'Camp'); } if (a.path === 'chef' && a.camp.pop >= 20) fx({ money: EM(a.camp.pop * 40) }); }
  if (a.rad >= 70 && chance(.3)) { queue('r50_mutation'); return; }
  if (r50Mut().length && p.age >= 14 && chance(.06)) { queue('r50_purs'); return; }
  if (a.camp && p.age >= 16 && chance(.12 + (r50Era() === 1 ? .08 : 0))) { queue('r50_attaque'); return; }
})(crimeYear);
const R50_MUTL = { oeil: 'Ton troisième œil a vu quelque chose cette nuit. Tu préfères ne pas en parler.', fer: 'Un moustique s\'est cassé la trompe sur ta peau. Tu as presque eu de la peine pour lui.', branchies: 'Tu as passé l\'après-midi au fond du lac vert. Il y fait frais, et personne ne te demande rien.', bras: 'Ton troisième bras t\'a gratté le dos tout seul pendant que tu dormais. C\'est bien, mais c\'est flippant.', phospho: 'Tu as servi de lampe pendant la panne du camp. On t\'a payé en soupe.', radio: 'Radio Cendres a passé la même chanson onze fois aujourd\'hui. Dans ta tête. Sans pause.', estomac: 'Tu as mangé une boîte de conserve gonflée. Tout le camp a parié sur ta mort. Tu as gagné les paris.', ecailles: 'Tu as mué cette semaine. Tu as rangé ta vieille peau dans un tiroir. Tu ne sais pas pourquoi.' };

/* ---------- Le catalogue des Terres ---------- */
(() => {
  const X = (k, n, p, o) => A(k, n, p, Object.assign({ uni: 'apo', from: 99999 }, o || {}));
  ASSETS.push(
    X('home', 'Carcasse de bus aménagée', [800, 2500], { rent: .05 }), X('home', 'Cabane en tôle avec vue sur la décharge', [500, 1500]), X('home', 'Conteneur avec une vraie fenêtre', [2000, 5000], { rent: .05 }),
    X('home', 'Bunker familial', [15000, 40000], { rent: .04 }), X('home', 'Étage d\'une tour penchée', [6000, 18000], { rent: .05 }), X('home', 'Station-service fortifiée', [60000, 150000], { rent: .06 }), X('home', 'Suite au sommet de l\'Abri 12', [300000, 800000], { rent: .03 }),
    X('land', 'Lopin de terre pas trop irradiée', [1500, 5000], { rent: .05 }), X('land', 'Puits d\'eau pure', [40000, 120000], { rent: .1 }), X('land', 'Élevage de rats géants', [5000, 15000], { rent: .08 }), X('land', 'Décharge à fouiller', [3000, 9000], { rent: .06 }),
    X('car', 'Vélo à trois roues', [80, 300]), X('car', 'Caddie motorisé', [300, 900]), X('car', 'Chien à deux têtes de trait', [600, 2000], { animal: 1 }), X('car', 'Moto bricolée', [2000, 6000]), X('car', 'Buggy à pointes', [6000, 18000]), X('car', 'Camion-citerne blindé', [40000, 120000], { rent: .06 }),
    X('boat', 'Radeau de bidons', [100, 500]), X('boat', 'Péniche rouillée', [8000, 25000], { rent: .05 }),
    X('air', 'ULM en tôle', [15000, 45000]),
    X('lux', 'Grille-pain d\'avant (ne marche pas)', [200, 800], { g: .03, v: .2 }), X('lux', 'Cassette audio scellée', [500, 2000], { g: .05, v: .2 }), X('lux', 'Canette pleine d\'avant la Chute', [1000, 4000], { g: .06, v: .3 }), X('lux', 'Montre qui donne encore l\'heure', [3000, 9000], { g: .04, v: .15 }), X('lux', 'Bouteille d\'eau minérale d\'origine', [8000, 25000], { g: .08, v: .3 })
  );
})();
assetPool = (orig => function (k) { if (r50U()) return ASSETS.filter(a => a.k === k && a.uni === 'apo'); return orig.apply(this, arguments); })(assetPool);

/* ---------- Sports des Terres ---------- */
FK('ap_course', { noAgent: true, n: 'Course des Carcasses', blurb: 'Pas de règles, pas de freins', cat: 'vitesse', from: -99999, start: 14, peak: [20, 32], ret: 40, de: 'de la Course des Carcasses',
  art: 'la Course des Carcasses', clubLbl: 'Garage', club: () => 'le garage de la Route Infinie', unit: ['course', 'courses'], per: [3, 6], prize: [150, 500],
  join: 'On te donne un volant, un casque fêlé et un conseil : « Ne regarde jamais derrière. » Tu regardes derrière. Tu comprends pourquoi.',
  train: ['Tu passes l\'hiver à souder des pointes sur ton pare-chocs.', 'Tu t\'entraînes à conduire avec de la poussière plein les yeux. C\'est le cas tous les jours.'],
  winL: ['Tu passes la ligne en flammes, mais en tête.', 'Victoire ! Ton adversaire a perdu une roue. Puis deux. Puis la course.'],
  loseL: ['Ton moteur a explosé au premier virage. Tu as fini à pied, sous les rires.', 'Un buggy de la Horde t\'a poussé dans le fossé. C\'est autorisé, il n\'y a pas de règles.'],
  ranks: () => [['Petit pilote', 'Petite pilote'], ['Pilote de carcasse', 'Pilote de carcasse'], 'Champion·ne de la Route', 'Terreur de l\'asphalte', 'Légende de la Course des Carcasses'],
  big: { n: () => 'la Grande Course de la Route Infinie', need: 63, prize: 700, pal: 'Vainqueur de la Grande Course', txt: 'tu traverses toute la Route Infinie, trois jours sans dormir, et tu arrives premier·e au Péage. On te couronne avec un pneu en or.' },
  death: [.012, 'pendant la Course des Carcasses, dans une gerbe d\'étincelles que tout le monde a trouvée magnifique.'],
  inj: [['côtes cassées', 1, 3], ['brûlures', 1, 2]] });
FK('ap_cage', { noAgent: true, n: 'Combat de la Cage de Tôle', blurb: 'Deux entrent, deux sortent (en général)', cat: 'combat', from: -99999, start: 14, peak: [20, 30], ret: 36, de: 'de la Cage de Tôle',
  art: 'le combat de la Cage de Tôle', clubLbl: 'Cage', club: () => 'la cage de tôle du camp', unit: ['combat', 'combats'], per: [4, 8], prize: [80, 300],
  join: 'La Cage de Tôle est un vieux conteneur sans toit. Le public crie dessus, au sens propre : il est assis sur le toit.',
  train: ['Tu tapes dans un sac rempli de sable radioactif. Tes poings brillent un peu.', 'Tu t\'entraînes contre un mutant à trois bras. Tu perds par trois K.-O. en même temps.'],
  winL: ['Tu mets ton adversaire K.-O. d\'un coup de tête. Le conteneur résonne comme une cloche.', 'Victoire aux points. Les points, c\'est le nombre de dents qui restent.'],
  loseL: ['Ton adversaire avait la peau de fer. Ta main s\'en souvient.', 'Tu glisses sur une flaque d\'huile au premier round. Défaite et honte.'],
  ranks: () => [['Petit cogneur', 'Petite cogneuse'], ['Cogneur de la Cage', 'Cogneuse de la Cage'], 'Champion·ne du camp', 'Terreur de la Cage', 'Légende de la Cage de Tôle'],
  big: { n: () => 'le Tournoi des Cinq Camps', need: 63, prize: 600, pal: 'Vainqueur du Tournoi des Cinq Camps', txt: 'tu bats les champions des cinq camps, un par un. On te porte en triomphe autour de la cantine.' },
  inj: [['nez cassé', 1, 2], ['épaule démise', 1, 3]] });
const R50_SP = new Set(['ap_course', 'ap_cage']);
spAllowed = (orig => function (id) { if (r50U() || UNI_VIEW === 'apo') return R50_SP.has(id) && orig.apply(this, arguments); if (/^ap_/.test(id)) return false; return orig.apply(this, arguments); })(spAllowed);

/* ---------- Les métiers des Terres ---------- */
JOB_CATS.terres = 'Métiers des Terres';
const r50J = f => () => r50U() && (!f || f());
JOBS.push(
  J('ap_ferraille', 'terres', 7000, L([['Ramasseur de ferraille', 'Ramasseuse de ferraille'], 1], [['Roi de la ferraille', 'Reine de la ferraille'], 2]), { age: 12, where: r50J() }),
  J('ap_rats', 'terres', 6000, L([['Éleveur de rats géants', 'Éleveuse de rats géants'], 1], [['Baron du rat', 'Baronne du rat'], 2]), { age: 12, where: r50J() }),
  J('ap_mur', 'terres', 9000, L([['Garde du mur', 'Garde du mur'], 1], [['Capitaine du mur', 'Capitaine du mur'], 1.8]), { age: 16, minH: 45, where: r50J() }),
  J('ap_meca', 'terres', 11000, L([['Apprenti mécano', 'Apprentie mécano'], .8], [['Mécano de buggies', 'Mécano de buggies'], 1.3], [['Sorcier du moteur', 'Sorcière du moteur'], 2.4]), { age: 14, where: r50J() }),
  J('ap_gnole', 'terres', 8000, ['Distillateur de gnôle radioactive', 'Distillatrice de gnôle radioactive'], { age: 16, where: r50J() }),
  J('ap_soin', 'terres', 14000, L([['Guérisseur des radiations', 'Guérisseuse des radiations'], 1], [['Grand Guérisseur des Terres', 'Grande Guérisseuse des Terres'], 2]), { age: 18, minS: 55, where: r50J() }),
  J('ap_conteur', 'terres', 5000, ['Conteur de l\'Avant', 'Conteuse de l\'Avant'], { age: 16, where: r50J() }),
  J('ap_cafards', 'terres', 6000, ['Cuisinier de cafards', 'Cuisinière de cafards'], { age: 14, where: r50J() }),
  J('ap_eau', 'terres', 12000, ['Gardien du puits d\'eau pure', 'Gardienne du puits d\'eau pure'], { age: 18, minH: 45, where: r50J() }),
  J('ap_radio', 'terres', 10000, L([['Technicien de Radio Cendres', 'Technicienne de Radio Cendres'], 1], [['Voix de Radio Cendres', 'Voix de Radio Cendres'], 2.5]), { age: 18, where: r50J() }),
  J('ap_chiens', 'terres', 7000, ['Dresseur de chiens à deux têtes', 'Dresseuse de chiens à deux têtes'], { age: 14, where: r50J() }),
  J('ap_convoi', 'terres', 13000, ['Chauffeur de convoi', 'Chauffeuse de convoi'], { age: 18, where: r50J() }),
  J('ap_reacteur', 'terres', 18000, L([['Technicien du réacteur', 'Technicienne du réacteur'], 1], [['Ingénieur en chef de l\'Abri', 'Ingénieure en chef de l\'Abri'], 2.2]), { age: 20, minS: 60, where: r50J(() => S.p.apo && S.p.apo.zone === 'abri') }),
  J('ap_plongeur', 'terres', 9000, ['Plongeur du lac vert', 'Plongeuse du lac vert'], { age: 16, where: r50J(() => r50Mut().includes('branchies')) }),
  J('ap_lampe', 'terres', 6000, ['Lampe vivante du camp', 'Lampe vivante du camp'], { age: 12, where: r50J(() => r50Mut().includes('phospho')) })
);

/* ---------- Statut, fiche, légende ---------- */
status = (orig => () => { const r = orig(); const p = S.p; if (r50U() && p && p.apo && !S.dead && !p.prison) { const i = r.lastIndexOf(' · '); if (i > 0) return `${r.slice(0, i)} · ☢️ ${p.city}`; } return r; })(status);
r43Info = (orig => function () {
  const p = S.p, a = p && p.apo; if (!r50U() || !a) return orig.apply(this, arguments);
  const E = UNI_ERAS.apo[r50Era() - 1];
  return `<div class="card kv">${kv('Zone', esc(R50_ZN[a.zone]))}${kv('Ville', esc(p.city))}${kv('Ère', esc(E.n))}${kv('Ta voie', esc(a.path ? r50T() : p.age < 14 ? 'Trop jeune pour choisir' : 'Aucune pour l\'instant'))}${kv('Mutations', esc(a.mut.length ? a.mut.map(k => R50_MUT[k].n).join(', ') : 'Aucune'))}${a.camp ? kv('Ton camp', esc(`${a.camp.pop} habitants`)) : ''}${barKV(`Radiations (${a.rad})`, a.rad, '--bad')}</div>`;
})(r43Info);
ribbon = (orig => function () { const p = S.p, a = p && p.apo; if (a && a.path && a.rk >= 4) return r50T(); if (a && a.mut.length >= 3) return G('Mutant de légende', 'Mutante de légende'); return orig.apply(this, arguments); })(ribbon);
