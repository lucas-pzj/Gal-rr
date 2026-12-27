/* ===== GALÈRE v6.22 — La galaxie, un monde à part entière.
   Six espèces jouables (humain, Rokh, Kriss, Vaporien, Gloub, Sérak), chacune avec ses noms, sa durée de vie,
   ses talents, ses métiers et sa façon de vivre. Les planètes se jalousent, le spécisme existe, chaque monde a ses
   petites scènes. Et le Néant comme les portails touchent maintenant la galaxie aussi. ===== */

const R49_ESP = {
  humain: { n: ['Humain', 'Humaine'], d: 'L\'espèce la plus répandue de la galaxie, et la plus bavarde. Elle ne se souvient plus d\'où elle vient.', life: null, st: {},
    m: null, f: null, l: null },
  rokh: { n: ['Rokh', 'Rokh'], d: 'Géant de pierre philosophe. Vit des siècles, parle très lentement, ne court jamais.', life: { old: 400, k: .004, cap: 650 }, st: { health: 8, looks: -6, smarts: 3 },
    m: ['Grondak', 'Basalte', 'Ourmoul', 'Tasseck', 'Granok', 'Mollasse', 'Obsidor', 'Gravelon'], f: ['Ardoisa', 'Silexa', 'Marbrelle', 'Craïa', 'Calcaire', 'Ourmala', 'Gneissa', 'Tufaïa'], l: ['du Mont-Lent', 'Roc-Patient', 'Pierre-Qui-Pense', 'du Grand Éboulis', 'Sous-la-Mousse', 'des Mille Strates'] },
  kriss: { n: ['Kriss', 'Kriss'], d: 'Insecte marchand à six bras. Négocie tout, même sa naissance. Vit vite et compte encore plus vite.', life: { old: 45, k: .05, cap: 75 }, st: { smarts: 6, looks: -4 },
    m: ['Tikkik', 'Zarrix', 'Klakk', 'Mandibor', 'Chitix', 'Zzork', 'Krikkel', 'Tarsik'], f: ['Kliksa', 'Mandibel', 'Zirra', 'Tikka', 'Chitira', 'Antenna', 'Kessix', 'Zzala'], l: ['Six-Bras', 'Bonne-Affaire', 'du Comptoir', 'Pince-Dorée', 'Mille-Pattes', 'Marge-Nette'] },
  vapo: { n: ['Vaporien', 'Vaporienne'], d: 'Être de brume télépathe. Lit tes pensées sans le faire exprès, s\'excuse souvent.', life: { old: 160, k: .012, cap: 260 }, st: { smarts: 5, health: -5 },
    m: ['Lumé', 'Sorr', 'Vahl', 'Brumel', 'Nébel', 'Ouaté', 'Siffl', 'Évanel'], f: ['Eïa', 'Nuée', 'Vapora', 'Halène', 'Rosée', 'Brumia', 'Ondéa', 'Soupira'], l: ['Sans-Contour', 'de la Haute Nuée', 'Pensée-Douce', 'Fond-de-Brume', 'Vent-Léger', 'Trouble'] },
  gloub: { n: ['Gloub', 'Gloub'], d: 'Créature gélatineuse joyeuse. Adore les câlins, change de couleur selon son humeur, ne sait pas mentir.', life: { old: 70, k: .02, cap: 120 }, st: { happy: 12, smarts: -4 },
    m: ['Blop', 'Glin', 'Plic', 'Splotch', 'Gloubi', 'Floc', 'Bouloum', 'Pataf'], f: ['Moumou', 'Plouf', 'Glinette', 'Bloubi', 'Flaqua', 'Mimolle', 'Gélia', 'Tremblotte'], l: ['Gélatine', 'Câlin-Fort', 'Rose-Bonbon', 'du Grand Bol', 'Tremblant', 'Toute-Molle'] },
  serak: { n: ['Sérak', 'Sérak'], d: 'Guerrier reptilien obsédé par l\'honneur. Provoque en duel quiconque le vexe, c\'est-à-dire tout le monde.', life: { old: 65, k: .03, cap: 110 }, st: { health: 6, happy: -5 },
    m: ['Kesh', 'Varrak', 'Dzokh', 'Sszar', 'Khrul', 'Tazzek', 'Ghorr', 'Vessik'], f: ['Ithra', 'Ssylla', 'Kazha', 'Vexxa', 'Zhira', 'Tessha', 'Khora', 'Ishka'], l: ['Croc-d\'Honneur', 'Écaille-Rouge', 'Sang-Froid', 'du Clan Vharr', 'Griffe-Longue', 'Mille-Duels'] }
};
let R49_NEXT = null;
const r49Sp = () => !!(S && S.uni === 'space');
const r49E = () => { if (R49_NEXT) return R49_NEXT; if (UNI_VIEW === 'space' && typeof draft !== 'undefined' && draft) return draft.esp || 'humain'; return S && S.uni === 'space' && S.p && S.p.sp ? S.p.sp.esp || 'humain' : 'humain'; };
const r49N = (e, g) => R49_ESP[e].n[g === 'F' ? 1 : 0];

/* ---------- Noms ---------- */
namesFor = (orig => function () { const e = R49_NEXT; if (e && e !== 'humain') { const E = R49_ESP[e]; return { m: E.m, f: E.f, l: E.l }; } return orig.apply(this, arguments); })(namesFor);
const r49DraftNames = d => { R39_NEXT = d.pl; R49_NEXT = d.esp || 'humain'; try { draftNames(d); } finally { R39_NEXT = null; R49_NEXT = null; } d.r39n = 1; };

/* ---------- Naissance ---------- */
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead, prevSp = S && S.p && S.p.sp;
  const uni = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  if (uni !== 'space') return orig(o);
  const dr = typeof draft !== 'undefined' && draft && draft.uni === 'space' ? draft : null;
  const esp = o.esp || (!o.parents && dr && dr.esp) || (o.parents && prevSp ? prevSp.esp : '') || 'humain';
  R49_NEXT = esp; let r;
  try { r = orig(o); } finally { R49_NEXT = null; }
  const p = S.p; if (p.sp) p.sp.esp = esp;
  if (esp !== 'humain') {
    const T = R49_ESP[esp].st; for (const k in T) p.st[k] = clamp(p.st[k] + T[k]);
    p.rels.forEach(x => { if (['parent', 'sib', 'gp'].includes(x.type)) x.esp = esp; });
    if (!o.parents) say(R49_BIRTH[esp], 'n');
  }
  return r;
})(newLife);
const R49_BIRTH = {
  rokh: 'Tu nais Rokh, sous la forme d\'un petit caillou tiède. Ta mère a mis trois semaines à remarquer que tu étais là.',
  kriss: 'Tu nais Kriss, avec six petits bras. Le premier mot que tu prononces est « combien ? ».',
  vapo: 'Tu nais Vaporien, dans un nuage rose. Ton premier pleur a fait pleurer tout le service, par télépathie.',
  gloub: 'Tu nais Gloub, dans une flaque très joyeuse. Tu as déjà changé trois fois de couleur avant midi.',
  serak: 'Tu nais Sérak, et tu mords la sage-femme. Chez les Sérak, c\'est bon signe : tu as de l\'honneur.'
};
addRel = (orig => function (o) { const r = orig.apply(this, arguments); if (r49Sp() && S.p && S.p.sp && !r.esp && r.type === 'kid') { const e = S.p.sp.esp || 'humain', pt = partner(); r.esp = pt && pt.esp && R49_ESP[pt.esp] && chance(.5) ? pt.esp : e; if (r.esp !== 'humain' && R49_ESP[r.esp]) r.first = pick(R49_ESP[r.esp][r.gender === 'F' ? 'f' : 'm']); } return r; })(addRel);

/* ---------- Création ---------- */
creatorNobleHtml = (orig => d => {
  let h = orig(d);
  if (d.uni === 'space') {
    if (!d.esp) d.esp = 'humain';
    const E = R49_ESP[d.esp];
    h += `<div class="idcard"><div class="head"><span>Espèce</span><span>${esc(r49N(d.esp, d.gender))}</span></div><div class="chips wrap">${Object.keys(R49_ESP).map(k => `<button class="chip-btn" data-esp="${k}" aria-pressed="${d.esp === k}">${esc(r49N(k, d.gender))}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(E.d)}</p></div>`;
  }
  return h;
})(creatorNobleHtml);
wireCreatorRoyal = (orig => (d, paint, keep) => {
  orig(d, paint, keep);
  const H = $('screenHost');
  H.querySelectorAll('[data-esp]').forEach(b => b.onclick = () => { keep(); d.esp = b.dataset.esp; r49DraftNames(d); paint(); });
  if (d.uni === 'space') H.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { keep(); d.pl = b.dataset.pl; r49DraftNames(d); paint(); });
})(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'space') { d.esp = chance(.5) ? 'humain' : pick(Object.keys(R49_ESP)); r49DraftNames(d); } return d; })(randomDraft);

/* ---------- Durées de vie ---------- */
const r49Life = () => r49Sp() && S.p && S.p.sp ? R49_ESP[S.p.sp.esp || 'humain'].life : null;
lifeAt = (orig => function () { const L = orig.apply(this, arguments), X = r49Life(); return X ? Object.assign({}, L, X, { acc: L.acc * Math.min(1, 80 / X.old) }) : L; })(lifeAt);
relLife = (orig => function (r, L) { if (r49Sp() && r && r.esp) { const X = R49_ESP[r.esp] && R49_ESP[r.esp].life; return X ? X.old : (L.old || 80); } return orig.apply(this, arguments); })(relLife);
evAge = (orig => function (p) { if (r49Sp() && p && p.sp && p.age > 20) { const X = R49_ESP[p.sp.esp || 'humain'].life; if (X) return Math.round(20 + (p.age - 20) * (60 / (X.old - 20))); } return orig.apply(this, arguments); })(evAge);
const r49Slow = () => { const X = r49Life(); return X ? Math.min(1, 80 / X.old) : 1; };
const r49AsAge = fn => { const p = S.p, a = p.age, e = evAge(p); if (e === a) return fn(); p.age = e; AGE_REAL = a; try { return fn(); } finally { p.age = a; AGE_REAL = null; } };
/* les maladies chroniques suivent l'âge ressenti (un Rokh de 200 ans n'a pas Alzheimer), mais on meurt à son vrai âge */
healthYear = (orig => function () { const p = S.p; if (p && AGE_REAL == null && evAge(p) !== p.age) { const L = r49Life() || (p.fy && R46_LIFE[p.fy.race]); if (L && !chance(Math.min(1, 80 / L.old))) return; return r49AsAge(() => orig.apply(this, arguments)); } return orig.apply(this, arguments); })(healthYear);
ERA_FIX.unshift([/devant le journal de 20 h/g, () => r49Sp(), 'devant les holo-infos du soir']);
die = (orig => function () { const p = S.p; if (AGE_REAL != null && p) { const e = p.age; p.age = AGE_REAL; try { return orig.apply(this, arguments); } finally { p.age = e; } } return orig.apply(this, arguments); })(die);
sickYear = (orig => function () { const f = r49Slow(); if (f < 1 && !S.p.sick && !chance(f)) return; return f < 1 ? r49AsAge(() => orig.apply(this, arguments)) : orig.apply(this, arguments); })(sickYear);
yearStart = (orig => function () { const f = r49Slow(), lk = S.p.st.looks; const r = orig.apply(this, arguments); if (f < 1 && S.p.st.looks < lk && !chance(f)) S.p.st.looks = lk; return r; })(yearStart);
checkDeath = (orig => function () { if (r49Slow() < 1 && S.p.st.health <= 0) return r49AsAge(() => orig.apply(this, arguments)); return orig.apply(this, arguments); })(checkDeath);
function r49AgeWord() {
  const p = S.p, X = r49Life(), old = X ? X.old : 80, a = p.age;
  return a < 14 ? 'Enfant' : a < 20 ? 'Jeune' : a < old * .45 ? 'Dans la force de l\'âge' : a < old ? 'Mûr' : G('Ancien', 'Ancienne');
}

/* ---------- Statut et fiche ---------- */
status = (orig => () => { const r = orig(); const p = S.p; if (r49Sp() && p && p.sp && p.sp.esp && p.sp.esp !== 'humain' && !S.dead && !p.prison) { const i = r.lastIndexOf(' · 🪐'); if (i > 0) return `${r.slice(0, i)} · ${r49N(p.sp.esp, p.gender)}${r.slice(i)}`; } return r; })(status);
r43Info = (orig => function () {
  const h = orig.apply(this, arguments), p = S.p;
  if (!r49Sp() || !p.sp) return h;
  return h + `<div class="card kv">${kv('Espèce', esc(r49N(p.sp.esp || 'humain', p.gender)))}${kv('Âge', esc(r49AgeWord()))}</div>`;
})(r43Info);

/* ---------- Métiers par espèce ---------- */
const r49J = L => () => r49Sp() && (!L || L.includes((S.p.sp && S.p.sp.esp) || 'humain'));
JOBS.push(
  J('gx_archiv', 'galaxie', 30000, L([['Archiviste du Temps Long', 'Archiviste du Temps Long'], 1], [['Mémoire vivante de la galaxie', 'Mémoire vivante de la galaxie'], 2.5]), { age: 40, minS: 50, where: r49J(['rokh']) }),
  J('gx_pilier', 'galaxie', 26000, ['Pilier de pont spatial', 'Pilier de pont spatial'], { age: 30, where: r49J(['rokh']) }),
  J('gx_negoc', 'galaxie', 42000, L([['Négociateur interstellaire', 'Négociatrice interstellaire'], 1], [['Grand Courtier des Cinq Mondes', 'Grande Courtière des Cinq Mondes'], 2.6]), { age: 16, minS: 50, where: r49J(['kriss']) }),
  J('gx_jongl', 'galaxie', 20000, ['Jongleur de comptoir à six bras', 'Jongleuse de comptoir à six bras'], { age: 10, where: r49J(['kriss']) }),
  J('gx_telep', 'galaxie', 38000, L([['Télépathe de bord', 'Télépathe de bord'], 1], [['Télépathe de l\'Amirauté', 'Télépathe de l\'Amirauté'], 2.2]), { age: 18, where: r49J(['vapo']) }),
  J('gx_reves', 'galaxie', 24000, ['Interprète de rêves', 'Interprète de rêves'], { age: 18, where: r49J(['vapo']) }),
  J('gx_calin', 'galaxie', 22000, L([['Câlinothérapeute', 'Câlinothérapeute'], 1], [['Maître câlineur diplômé', 'Maîtresse câlineuse diplômée'], 1.8]), { age: 16, where: r49J(['gloub']) }),
  J('gx_lampe', 'galaxie', 15000, ['Veilleuse vivante pour enfants', 'Veilleuse vivante pour enfants'], { age: 14, where: r49J(['gloub']) }),
  J('gx_armes', 'galaxie', 36000, L([['Maître d\'armes Sérak', 'Maîtresse d\'armes Sérak'], 1], [['Champion des Mille Duels', 'Championne des Mille Duels'], 2.4]), { age: 18, minH: 55, where: r49J(['serak']) }),
  J('gx_garde', 'galaxie', 28000, ['Garde du corps d\'honneur', 'Garde du corps d\'honneur'], { age: 18, minH: 50, where: r49J(['serak']) }),
  J('gx_livreur', 'galaxie', 19000, ['Livreur hyperspatial', 'Livreuse hyperspatiale'], { age: 16, where: r49J() }),
  J('gx_guide', 'galaxie', 21000, ['Guide pour touristes humains', 'Guide pour touristes humains'], { age: 18, where: r49J(['rokh', 'kriss', 'vapo', 'gloub', 'serak']) }),
  J('gx_vers', 'galaxie', 25000, ['Dresseur de vers des sables', 'Dresseuse de vers des sables'], { age: 18, minH: 45, where: () => r49Sp() && S.p.sp && S.p.sp.pl === 'kessar' }),
  J('gx_plongeur', 'galaxie', 27000, ['Plongeur des grands fonds', 'Plongeuse des grands fonds'], { age: 18, minH: 45, where: () => r49Sp() && S.p.sp && S.p.sp.pl === 'thalassa' }),
  J('gx_pub', 'galaxie', 23000, ['Laveur de publicités volantes', 'Laveuse de publicités volantes'], { age: 16, where: () => r49Sp() && S.p.sp && S.p.sp.pl === 'lyon' }),
  J('gx_courtisan', 'galaxie', 48000, ['Courtisan impérial', 'Courtisane impériale'], { age: 20, where: () => r49Sp() && S.p.sp && S.p.sp.pl === 'aurelia' && r39E() === 2 }),
  J('gx_foreur', 'galaxie', 29000, ['Foreur de noyau', 'Foreuse de noyau'], { age: 18, minH: 50, where: () => r49Sp() && S.p.sp && S.p.sp.pl === 'brume' })
);

['gx_archiv', 'gx_pilier', 'gx_negoc', 'gx_jongl', 'gx_telep', 'gx_reves', 'gx_calin', 'gx_lampe', 'gx_armes', 'gx_garde', 'gx_livreur', 'gx_guide', 'gx_vers', 'gx_plongeur', 'gx_pub', 'gx_courtisan', 'gx_foreur'].forEach(id => R39_KEEP.add(id));

/* ---------- La vie selon ton espèce ---------- */
const R49_EVT = {
  rokh: ['Tu as fait une sieste. Elle a duré onze jours. Personne n\'a osé te réveiller.', 'Un enfant humain te demande si tu es un rocher. Tu mets quatre heures à répondre « oui, et non ». Il est parti depuis longtemps.', 'Tu as enfin fini de lire le livre que ton grand-père t\'a offert. Il est mort il y a deux siècles. Tu as trouvé la fin un peu facile.'],
  kriss: ['Tu as négocié le prix de ton café pendant une heure. Tu as gagné deux centimes. Tu jubiles comme jamais.', 'Ton voisin humain te serre la main. Les six. Il ne savait pas par laquelle commencer.', 'Tu as vendu un parapluie à un Vaporien. Il n\'en a pas besoin. Tu t\'offres une médaille en chocolat.'],
  vapo: ['Tu as entendu par erreur les pensées de ton patron. Tu sais maintenant ce qu\'il pense de ta coupe de cheveux. Tu n\'as pas de cheveux.', 'Il y a eu du vent toute la journée. Tu as passé la soirée à te rassembler.', 'Tu t\'excuses auprès d\'un inconnu pour ce que tu as lu dans sa tête. Il ne comprend pas. C\'est mieux comme ça.'],
  gloub: ['Tu as fait un câlin à un Sérak. Il t\'a défié en duel. Tu lui as fait un autre câlin. Il a abandonné.', 'Tu as viré au bleu toute la journée. Tout le monde t\'a demandé si ça allait. C\'était juste la fatigue.', 'Un enfant t\'a pris pour un dessert. Tu lui as pardonné. Tu as encore la marque de ses dents.'],
  serak: ['Tu as provoqué en duel un distributeur automatique qui t\'avait volé ta monnaie. Tu as gagné. Il ne rendra plus jamais la monnaie à personne.', 'Ton voisin t\'a dit « bonjour » sans te regarder dans les yeux. Vous vous battez à l\'aube.', 'Tu as perdu un duel de regards contre un Rokh. Ça a duré trois jours. Tu ne t\'en remets pas.']
};
const R49_PLV = {
  lyon: ['Une pub géante pour un shampoing s\'est collée à ta fenêtre. Elle ne veut plus partir. Elle te parle la nuit.', 'Panne générale des écrans du quartier. Les gens se regardent dans les yeux. Certains pleurent.'],
  kessar: ['Une tempête de sable a ensablé ta porte. Tu sors par la fenêtre, comme tout le monde. C\'est normal ici.', 'Les deux soleils se sont couchés en même temps. Tout Kessar a applaudi. Il ne se passe pas grand-chose, ici.'],
  thalassa: ['Ta cité flottante a dérivé de trente kilomètres pendant la nuit. Ton travail est maintenant à six heures de bateau.', 'Un poisson géant a mangé le ponton de ton quartier. Il est reparti avec le marchand de glaces.'],
  brume: ['Coupure d\'oxygène dans ton secteur pendant dix minutes. Tout le monde a retenu son souffle. Littéralement.', 'La Guilde des mineurs organise un bal au fond du puits. La musique résonne pendant trois jours.'],
  aurelia: ['Un garde impérial t\'a demandé de te pousser parce que ton ombre gênait la statue de l\'Empereur.', 'Défilé militaire sous tes fenêtres. Tu vas acheter du pain en passant entre deux chars. Personne ne dit rien.']
};
ev({ id: 'r49_speciste', title: 'Interdit aux…', if: s => r49Sp() && !!(s.p.sp && s.p.sp.esp),
  init: () => ({ e: S.p.sp.esp === 'humain' ? pick(['gloub', 'serak', 'kriss']) : S.p.sp.esp }),
  t: (s, c) => c.e === S.p.sp.esp ? `Sur la porte d'une cantina chic, un panneau : « Interdit aux ${R49_PL_N[c.e]} ». Le videur te regarde de haut en bas, puis de bas en haut.` : `Sur la porte de ta cantina préférée, un nouveau panneau : « Interdit aux ${R49_PL_N[c.e]} ». Ton pote ${R49_ONE[c.e]} reste dehors, tout triste.`,
  c: [['Faire un scandale', () => { if (chance(.55)) { fx({ happy: 8 }); S.p.fame = clamp((S.p.fame || 0) + 3); return ['Tu fais un tel scandale que les holo-infos en parlent. Le panneau disparaît le lendemain. La cantina offre un verre à tout le monde pour se faire pardonner.', 'g']; } fx({ happy: -4 }); return ['Le videur te jette dehors. Tu atterris dans une poubelle à compost. Un Gloub t\'aide à te relever.', 'b']; }],
    ['Aller boire ailleurs', () => ['Tu vas boire ailleurs. La cantina d\'en face accepte tout le monde. Elle est sale, mais la musique est meilleure.', 'n']]] });
const R49_ONE = { gloub: 'gloub', serak: 'sérak', kriss: 'kriss', rokh: 'rokh', vapo: 'vaporien' };
const R49_PL_N = { gloub: 'Gloubs', serak: 'Séraks', kriss: 'Kriss', rokh: 'Rokhs', vapo: 'Vaporiens' };
ev({ id: 'r49_rivalite', title: 'La guerre des planètes', if: s => r49Sp() && !!s.p.sp,
  init: () => ({ o: pick(Object.keys(R33_PL).filter(k => k !== S.p.sp.pl)) }),
  t: (s, c) => `Grosse rivalité entre ${R33_PL[S.p.sp.pl][0]} et ${R33_PL[c.o][0]}. Sur les holo-réseaux, chacun se moque de l'autre. Ton cousin a fait une vidéo qui tourne partout. Elle est très méchante, et très drôle.`,
  c: [['Partager la vidéo', () => { fx({ happy: 4 }); return [pick(['Ta vidéo fait trois milliards de vues. Une planète entière te déteste. Ta planète t\'adore.', 'La vidéo déclenche une semaine de guerre de mèmes. Personne n\'est mort. Quelques réputations, si.']), 'g']; }],
    ['Calmer le jeu', () => { fx({ happy: 1 }); return ['Tu écris un message de paix. On te traite de traître des deux côtés. Mais un Rokh t\'envoie un « bien » qui met trois jours à arriver.', 'n']; }]] });

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead || !r49Sp() || !p.sp || p.prison) return;
  const e = p.sp.esp || 'humain';
  if (e !== 'humain' && p.age >= 6 && chance(.14)) say(pickFresh(R49_EVT[e], 'n49_' + e), 'n', r49N(e, p.gender));
  if (p.age >= 6 && chance(.1)) say(pickFresh(R49_PLV[p.sp.pl], 'n49p_' + p.sp.pl), 'n', R33_PL[p.sp.pl][0]);
  if (p.age >= 16 && chance(.05)) queue('r49_speciste');
  else if (p.age >= 14 && chance(.05)) queue('r49_rivalite');
})(crimeYear);
