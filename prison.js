/* ===== GALÈRE v5.49 — la prison, en vrai : codétenu, gardiens, gangs de prison, trafics en cellule,
   évasion préparée (tunnel, complices, hélicoptère), réinsertion et aménagements de peine. ===== */

const PJ = () => { const p = S.p; return p.jailInfo || (p.jailInfo = { behav: 50, total: p.prison, served: 0, resp: 0, kind: 'prison' }); };
const jailModern = () => ['prison', 'cef', 'correction'].includes(PJ().kind || 'prison');

/* ---------- Le codétenu ---------- */
const CELL_TRAITS = [
  { k: 'bavard', n: 'bavard', d: 'Il ne s\'arrête jamais de parler' },
  { k: 'violent', n: 'colérique', d: 'Il a déjà cassé deux codétenus' },
  { k: 'philo', n: 'philosophe', d: 'Il cite Sénèque en se brossant les dents' },
  { k: 'escroc', n: 'arnaqueur', d: 'Il essaie de te vendre ta propre couverture' },
  { k: 'banquier', n: 'ancien banquier', d: 'Il connaît tous les paradis fiscaux', from: 1800 },
  { k: 'boss', n: 'caïd', d: 'Toute la prison lui obéit' },
  { k: 'ronfleur', n: 'ronfleur', d: 'Il ronfle comme un moteur de cargo' },
  { k: 'mystique', n: 'mystique', d: 'Il parle aux murs, et les murs lui répondent' },
  { k: 'evade', n: 'roi de l\'évasion', d: 'Il s\'est déjà évadé trois fois' },
  { k: 'cuistot', n: 'cuistot', d: 'Il fait des miracles avec une plaque chauffante', from: 1900 },
  { k: 'balance', n: 'balance', d: 'On dit qu\'il parle aux gardiens' }
];
const CELL_CRIMES = () => yearNow() < 1800 ? ['vol de pain', 'braconnage', 'contrebande de sel', 'insulte au seigneur', 'vol de cheval', 'fausse monnaie', 'rixe à la taverne']
  : ['braquage', 'escroquerie', 'trafic de stupéfiants', 'vol de voitures', 'fraude fiscale', 'bagarre qui a mal tourné', 'cambriolages en série', 'faux billets'];
const NICKS = ['le Frigo', 'la Belette', 'le Prof', 'Tonton', 'Bouboule', 'la Fouine', 'le Baron', 'Petit Louis', 'le Toubib', 'Gros Momo', 'la Tremblote'];
function newCellmate() {
  const y = yearNow(), n = npc(S.p.gender === 'F' ? 'F' : 'M', 19, 60), T = pick(CELL_TRAITS.filter(t => !t.from || y >= t.from));
  return { first: n.first, nick: pick(NICKS), t: T.k, crime: pick(CELL_CRIMES()), yrs: rnd(1, 15), rel: rnd(25, 50) };
}
const cellTrait = c => CELL_TRAITS.find(t => t.k === c.t) || CELL_TRAITS[0];
const cellMate = () => { const J = PJ(); if (!J.cell && jailModern()) J.cell = newCellmate(); return J.cell; };
const cellName = c => `${c.first}, dit « ${c.nick} »`;

/* ---------- Gangs de prison ---------- */
const PGANGS = () => { const y = yearNow(); return y < 1850 ? ['la Confrérie du Préau', 'les Gueux du Bâtiment Nord', 'les Fils de la Paille'] : y < 1970 ? ['les Caïds de la Centrale', 'la Bande à Jojo', 'les Corses du 3e étage'] : ['les Rois du Bâtiment B', 'la Famille du Quartier Est', 'les Tatoués', 'le Clan des Cantines']; };
const PG_RANKS = ['Recrue', 'Soldat', 'Lieutenant', 'Chef de bâtiment'];

/* ---------- Plan d'évasion ---------- */
const plan = () => { const J = PJ(); return J.plan || (J.plan = { tool: 0, map: 0, mate: 0, guard: 0, dig: 0, out: 0 }); };
function planScore() { const P = plan(); return (P.tool ? 1 : 0) + (P.map ? 1 : 0) + (P.mate ? 1 : 0) + (P.guard ? 1 : 0) + (P.out ? 1 : 0); }

/* ---------- Le menu de la détention, en plus riche ---------- */
function prisonSecs() {
  const p = S.p, J = PJ(), y = yearNow(), modern = jailModern(), c = cellMate(), secs = [];
  /* Ta cellule */
  const cellItems = [];
  if (c) {
    const T = cellTrait(c);
    cellItems.push({ n: 'Discuter avec ton codétenu', d: `${cellName(c)} · ${T.n}`, run: () => {
      if (lim('cellchat', 2)) return ['Vous n\'avez plus rien à vous dire. Vous regardez le plafond.', 'x'];
      c.rel = clamp(c.rel + rnd(6, 14));
      const L = { bavard: ['Il t\'a raconté sa vie de la maternelle à son arrestation. Trois fois.'], violent: ['Il t\'a parlé de ses « mauvaises périodes ». Tu dors avec un œil ouvert.'], philo: ['Il t\'a expliqué que la prison n\'est qu\'un état d\'esprit. Les barreaux, eux, sont en acier.'], escroc: ['Il t\'a proposé d\'investir dans une mine d\'or au Pérou. Depuis la cellule.'], banquier: ['Il t\'a expliqué comment il a fait disparaître 40 millions. Tu prends des notes.'], boss: ['Il t\'a parlé de « ses gars » dehors. Tu préfères être son ami.'], ronfleur: ['Il était charmant. Puis la nuit est tombée, et il a ronflé.'], mystique: ['Il t\'a lu les lignes de la main. Tu vas sortir « quand la lune sera rousse ».'], evade: ['Il t\'a raconté ses trois évasions. Il dessine des plans sur le mur avec du dentifrice.'], cuistot: ['Il t\'a préparé un gâteau au chocolat avec un radiateur et des barres chocolatées. Un chef.'], balance: ['Il t\'a posé beaucoup de questions. Peut-être trop.'] }[c.t];
      fx({ happy: 3 }); return [pick(L), 'g'];
    } });
    cellItems.push({ n: 'Lui rendre service', d: 'Il s\'en souviendra', run: () => {
      if (lim('cellhelp', 1)) return ['Tu lui as déjà rendu service cette année.', 'x'];
      c.rel = clamp(c.rel + rnd(12, 22)); J.behav = clamp(J.behav + 2);
      return [pick(['Tu lui as écrit une lettre pour sa fiancée. Elle a répondu « oui ».', 'Tu as fait le guet pendant qu\'il cachait son téléphone.', 'Tu lui as prêté ta ration de café. Il te regarde comme un frère.']), 'g'];
    } });
    if (c.t === 'balance') cellItems.push({ n: 'Lui faire payer sa trahison', danger: 1, run: () => {
      if (lim('cellpunish', 1)) return ['Il se tient à carreau, maintenant.', 'x'];
      J.resp = clamp((J.resp || 0) + 12); J.behav = clamp(J.behav - 15);
      if (chance(.5)) { J.cell = newCellmate(); return ['Le lendemain, il a demandé à changer de cellule. On ne l\'a plus revu. Ton respect grimpe.', 'g']; }
      p.prison += 1; J.total += 1; return ['Il a couru se plaindre aux gardiens. Mitard, et un an de plus.', 'b'];
    } });
    cellItems.push({ n: 'Demander à changer de cellule', d: 'Nouveau codétenu, au hasard', run: () => {
      if (lim('cellswap', 1)) return ['La direction a déjà refusé ta demande cette année.', 'x'];
      if (chance(.55)) { J.cell = newCellmate(); return [`Demande acceptée. Ton nouveau codétenu : ${cellName(J.cell)}, ${cellTrait(J.cell).n}, tombé pour ${J.cell.crime}.`, 'n']; }
      return ['Demande refusée. « La prison n\'est pas un hôtel. » Merci, on avait remarqué.', 'b'];
    } });
  }
  if (y >= 1700) cellItems.push({ n: J.guard ? 'Un gardien est dans ta poche' : 'Corrompre un gardien', d: J.guard ? 'Il ferme les yeux sur beaucoup de choses' : `Une enveloppe de ${fmt(Math.round(2000 * crimeScale()))}`, dis: !!J.guard, danger: J.guard ? 0 : 1, run: () => {
    const m = Math.round(2000 * crimeScale()); if (p.money < m) return ['Tu n\'as pas de quoi graisser la patte d\'un gardien.', 'x'];
    if (lim('bribeguard', 1)) return ['Les gardiens se méfient de toi cette année.', 'x'];
    fx({ money: -m });
    if (chance(.55 + (J.resp || 0) / 300)) { J.guard = 1; plan().guard = 1; return [pick(['Le surveillant Gérard a pris l\'enveloppe sans un mot. Il ne fouille plus ta cellule.', 'Le gardien de nuit est maintenant ton meilleur ami. Il t\'apporte même des croissants.']), 'g']; }
    J.behav = clamp(J.behav - 20); if (chance(.4)) { p.prison += 1; J.total += 1; return ['Le gardien était honnête et il a fait un rapport. Un an de plus pour tentative de corruption.', 'b']; }
    return ['Le gardien a pris l\'argent et t\'a ignoré·e ensuite. Arnaqué·e en prison, c\'est un comble.', 'b'];
  } });
  secs.push({ h: 'Ta cellule', items: mapActs(cellItems, 'Prison', 'lock', '#f2802b') });

  /* Gang de prison */
  const gItems = [];
  if (!J.pg) gItems.push({ n: 'Rejoindre un gang de prison', d: 'Protection et respect, mais pas gratuit', menu: () => PGANGS().map(n => ({ n, d: 'Une cérémonie, un tatouage, une famille', run: () => {
    J.pg = { n, rank: 0, rep: 10 }; J.resp = clamp((J.resp || 0) + 10); J.behav = clamp(J.behav - 8); fx({ happy: 4 });
    return [`Tu rejoins ${n}. Un tatouage maison, un serment sur un rouleau de papier toilette, et te voilà ${PG_RANKS[0].toLowerCase()}.`, 'g'];
  } })) });
  else {
    const G = J.pg;
    gItems.push({ n: 'Rendre un service au gang', d: `${G.n} · ${PG_RANKS[G.rank]}`, run: () => {
      if (lim('pgjob', 2)) return ['Le chef te dit de te faire oublier un peu.', 'x'];
      if (chance(.7)) {
        G.rep = clamp(G.rep + rnd(10, 18)); J.resp = clamp((J.resp || 0) + 5); J.behav = clamp(J.behav - 4);
        const r0 = G.rank; G.rank = [25, 55, 85].filter(t => G.rep >= t).length;
        return [`${pick(['Tu as fait passer un message au bâtiment C, caché dans un pot de yaourt.', 'Tu as fait le guet pendant une transaction dans les douches.', 'Tu as « convaincu » un mauvais payeur de régler sa dette en timbres.'])}${G.rank > r0 ? ` Te voilà ${PG_RANKS[G.rank].toLowerCase()}.` : ''}`, 'g'];
      }
      J.behav = clamp(J.behav - 15); p.prison += 1; J.total += 1; return ['Pris sur le fait par les gardiens. Mitard, rapport, et un an de plus.', 'b'];
    } });
    if (G.rank >= 2) gItems.push({ n: 'Déclencher une guerre de gangs', danger: 1, d: 'Prendre le contrôle de la prison', run: () => {
      if (lim('pgwar', 1)) return ['Une guerre par an, c\'est déjà beaucoup.', 'x'];
      J.behav = clamp(J.behav - 25);
      if (chance(.5)) { G.rep = 100; G.rank = 3; J.resp = 100; return [`${G.n} contrôle toute la prison. Même la cantine te sert en premier.`, 'big']; }
      fx({ health: -rnd(10, 25) }); G.rep = clamp(G.rep - 30); G.rank = [25, 55, 85].filter(t => G.rep >= t).length; return ['La guerre a mal tourné. Infirmerie, mitard, et une réputation en miettes.', 'b'];
    } });
    gItems.push({ n: 'Quitter le gang', danger: 1, run: () => {
      J.pg = null;
      if (chance(.5)) { fx({ health: -rnd(8, 20) }); return ['On ne quitte pas la famille comme ça. Tu as eu droit à une « discussion » dans les douches.', 'b']; }
      return ['Le chef t\'a laissé partir. « Tu nous dois quand même un service. » Tu n\'as pas fini de payer.', 'n'];
    } });
  }
  secs.push({ h: 'Gang de prison', items: mapActs(gItems, 'Prison', 'users', '#e05d5d') });

  /* Trafics */
  const tItems = [];
  const trade = (key, n, d, from, g, risk, okT, koT) => { if (from && y < from) return; tItems.push({ n, d, run: () => {
    if (lim('tr' + key, 2)) return ['Le marché est saturé pour cette année.', 'x'];
    const r = risk * (J.guard ? .5 : 1) * (J.pg ? .8 : 1);
    if (chance(r)) { J.behav = clamp(J.behav - 15); if (chance(.5)) { p.prison += 1; J.total += 1; return [`${pick(koT)} Un an de plus.`, 'b']; } return [`${pick(koT)} Tout est confisqué.`, 'b']; }
    const m = Math.round(rnd(g[0], g[1]) * crimeScale()); fx({ money: m }); J.behav = clamp(J.behav - 3); if (J.pg) J.pg.rep = clamp(J.pg.rep + 3);
    return [`${pick(okT)} Bénéfice : ${fmt(m)}.`, 'g'];
  } }); };
  trade('cig', y < 1700 ? 'Revendre du tabac et du vin' : 'Revendre des cigarettes', 'La monnaie de la prison', 1500, [50, 400], .12,
    ['Tu es le buraliste officieux du bâtiment. Les cigarettes s\'échangent contre des timbres, des yaourts et des services.', 'Ton stock de tabac est caché dans un rouleau de papier toilette. Les affaires tournent.'],
    ['Fouille de cellule : ton stock de tabac est saisi.', 'Un gardien a trouvé ta cachette dans le matelas.']);
  if (y < 1500) trade('cig', 'Revendre tes rations', 'Pain et soupe', 0, [20, 150], .08, ['Tu revends ton pain contre des faveurs. Tu as faim, mais tu es riche.'], ['Le geôlier t\'a vu faire. Il a mangé ton pain.']);
  trade('phone', 'Faire entrer des téléphones', 'Par drone ou par parloir', 1995, [300, 2500], .2,
    ['Un drone a déposé trois téléphones sur le toit du bâtiment. Ils sont vendus avant la nuit.', 'Des téléphones grands comme un pouce passent au parloir. Tout le monde veut appeler sa mère.'],
    ['Le drone a atterri dans la cour, devant le directeur.', 'Le téléphone a sonné pendant la fouille. Sonnerie : La Marseillaise.']);
  trade('gnole', 'Distiller de l\'alcool en cellule', 'Fruits pourris et sucre', 1800, [100, 800], .14,
    ['Ton « pruneau » maison fermente dans un sac plastique. Le bâtiment entier est pompette.', 'Ta gnôle de cantine a un goût de chaussette, mais elle s\'arrache.'],
    ['L\'odeur a trahi ta distillerie. Le gardien a failli s\'évanouir.', 'Ton sac de fermentation a explosé pendant la nuit. Ta cellule sent la prune pour dix ans.']);
  trade('drug', 'Faire du trafic dans les couloirs', 'Gros gains, gros risques', 1970, [500, 4000], .25,
    ['Ton petit commerce tourne entre la buanderie et l\'atelier. Tu es le dealer du bâtiment.', 'Une livraison passée dans une boîte de cassoulet. Bénéfice record.'],
    ['Les chiens renifleurs ont fait une visite surprise. Ils ont tout trouvé.', 'Ton client t\'a balancé·e pour un parloir de plus.']);
  trade('cuisine', 'Cuisiner pour les autres', 'Pâtes au radiateur, gâteaux en cellule', 1900, [30, 300], .04,
    ['Tes pâtes carbonara cuites dans une bouilloire font le tour du bâtiment. Tu prends les commandes.', 'Ton tiramisu de cellule est une légende. Même un gardien en a commandé.'],
    ['Ta plaque chauffante artisanale a fait sauter les plombs du quartier.']);
  secs.push({ h: 'Trafics', items: mapActs(tItems, 'Prison', 'coin', '#ffb23e') });

  /* Évasion préparée */
  const P = plan(), eItems = [];
  eItems.push({ n: P.tool ? 'Outil : prêt' : y < 1850 ? 'Te procurer une lime' : 'Fabriquer un outil', d: P.tool ? 'Bien caché dans ton matelas' : 'Une cuillère aiguisée, une lime, un tournevis', dis: !!P.tool, run: () => {
    if (lim('etool', 1)) return ['Les fouilles sont trop fréquentes en ce moment.', 'x'];
    if (chance(.6 + (J.guard ? .2 : 0))) { P.tool = 1; return [pick(['Une cuillère aiguisée pendant des semaines contre le mur. Elle couperait du béton, presque.', 'Une lime cachée dans un gâteau apporté au parloir. Un classique, mais il marche.']), 'g']; }
    J.behav = clamp(J.behav - 10); return ['Fouille de cellule. Ton outil est confisqué, et toi, tu es noté·e.', 'b'];
  } });
  eItems.push({ n: P.map ? 'Plan de la prison : prêt' : 'Voler le plan de la prison', d: P.map ? 'Tu connais chaque couloir' : 'Les rondes, les angles morts', dis: !!P.map, run: () => {
    if (lim('emap', 1)) return ['Tu as déjà tenté ta chance cette année.', 'x'];
    if (chance(.5 + (c && c.t === 'evade' ? .3 : 0))) { P.map = 1; return [c && c.t === 'evade' ? `${c.first} t'a dessiné le plan de mémoire, avec les horaires des rondes.` : 'Tu as recopié le plan d\'évacuation affiché dans le bureau du chef. Merci la sécurité incendie.', 'g']; }
    return ['Un gardien est entré au mauvais moment. Tu as fait semblant de lire les consignes incendie.', 'n'];
  } });
  if (c) eItems.push({ n: P.mate ? `Complice : ${c.first}` : 'Recruter ton codétenu', d: P.mate ? 'Il vient avec toi' : `Relation : ${c.rel}/100`, dis: !!P.mate || c.rel < 60, run: () => {
    if (c.t === 'balance') { J.behav = clamp(J.behav - 30); P.tool = 0; P.map = 0; return [`${c.first} a tout raconté aux gardiens. Fouille complète, plan à la poubelle. Une balance, on te l'avait dit.`, 'b']; }
    P.mate = 1; return [`${c.first} est partant·e. « J'attendais que tu le proposes. »`, 'g'];
  } });
  if (y >= 1900 && modern) eItems.push({ n: P.out ? 'Complice dehors : prêt' : 'Organiser un complice dehors', d: P.out ? 'Une voiture attendra' : `Une voiture, une planque (${fmt(Math.round(5000 * crimeScale()))})`, dis: !!P.out, run: () => {
    const m = Math.round(5000 * crimeScale()); if (p.money < m) return ['Pas assez d\'argent pour payer un chauffeur.', 'x'];
    fx({ money: -m }); P.out = 1; return ['Un ami d\'ami attendra avec une voiture et une planque. Il a juré sur sa mère.', 'g'];
  } });
  if (y >= 1700) eItems.push({ n: P.dig >= 100 ? 'Tunnel terminé' : 'Creuser un tunnel', d: `Avancement : ${P.dig}/100`, dis: P.dig >= 100, run: () => {
    if (lim('edig', 2)) return ['Tes mains saignent. Repos.', 'x'];
    if (!P.tool) return ['Avec les ongles ? Il te faut un outil.', 'x'];
    if (chance(.12 * (J.guard ? .4 : 1))) { P.dig = 0; J.behav = clamp(J.behav - 25); p.prison += 1; J.total += 1; return ['Le gardien a soulevé ton poster. Derrière, il y avait ton tunnel. Un an de plus et un poster confisqué.', 'b']; }
    P.dig = Math.min(100, P.dig + rnd(15, 30)); fx({ health: -1 });
    return [P.dig >= 100 ? 'Le tunnel débouche de l\'autre côté du mur ! Il ne reste plus qu\'à choisir la nuit.' : pick(['Tu as creusé toute la nuit avec ta cuillère. Tu évacues la terre dans tes chaussettes, en promenade.', 'Le tunnel avance. Tu caches l\'entrée derrière un poster de vacances aux Maldives.']), P.dig >= 100 ? 'big' : 'g'];
  } });
  eItems.push({ n: 'Passer à l\'action', d: `Préparation : ${planScore()}/5${P.dig >= 100 ? ' · tunnel prêt' : ''}`, danger: 1, run: () => {
    if (lim('evasion', 1)) return ['Une tentative par an, les gardiens ont l\'œil sur toi.', 'x'];
    if (P.dig >= 100) {
      if (chance(.75 + planScore() * .04)) return escapeWin('Tu te glisses dans le tunnel au milieu de la nuit et tu ressors de l\'autre côté du mur, couvert·e de terre. LIBRE !');
      return escapeFail('Le tunnel s\'est effondré à mi-chemin. Les gardiens t\'ont sorti·e par les pieds.');
    }
    S.escB = planScore(); setTimeout(mgEscape, 0); return ['', 'q'];
  } });
  if (y >= 1980 && modern) eItems.push({ n: 'Évasion en hélicoptère', d: `Le grand classique (${fmt(Math.round(250000 * crimeScale()))})`, danger: 1, dis: p.money < 250000 * crimeScale(), run: () => {
    if (lim('evasion', 1)) return ['Une tentative par an, les gardiens ont l\'œil sur toi.', 'x'];
    fx({ money: -Math.round(250000 * crimeScale()) });
    if (chance(.45 + (P.out ? .15 : 0) + (J.guard ? .1 : 0))) return escapeWin('Un hélicoptère se pose dans la cour de promenade. Tu montes, tu fais coucou aux miradors. Les chaînes d\'info tournent en boucle sur les images.');
    return escapeFail('Le pilote a paniqué et s\'est posé dans le potager du directeur. Tout le monde est arrêté.');
  } });
  secs.push({ h: 'Évasion', items: mapActs(eItems, 'Prison', 'key', '#3fd18b') });

  /* Réinsertion */
  const rItems = [];
  if (modern && y >= 1950) rItems.push({ n: J.trade ? `Formation : ${J.trade}` : 'Suivre une formation pro', d: J.trade ? 'Un métier pour la sortie' : 'Cuisine, menuiserie, mécanique, informatique', dis: !!J.trade, menu: () => [['Cuisine', 'cuisinier', 'cuisine'], ['Menuiserie', 'menuisier', 'menuisier'], ...(y >= 1990 ? [['Informatique', 'développeur', 'dev']] : []), ['Espaces verts', 'jardinier', 'jardin']].map(([n, job, id]) => ({ n, run: () => {
    J.trade = n; J.tradeJob = job; J.tradeId = id; J.behav = clamp(J.behav + 8); fx({ smarts: 2, happy: 4 });
    return [`Tu suis la formation « ${n} ». Le formateur dit que tu as « un vrai potentiel ». Tu ne savais pas que tu en avais.`, 'g'];
  } })) });
  if (modern && y >= 1945) rItems.push({ n: 'Travailler au service général', d: 'Cuisine, buanderie, entretien', run: () => {
    if (lim('svcgen', 1)) return ['Tu es déjà inscrit·e au planning.', 'x'];
    J.behav = clamp(J.behav + rnd(8, 14)); fx({ money: Math.round(rnd(100, 400) * crimeScale()) });
    return [pick(['Tu distribues les repas dans les coursives. Tout le monde est gentil avec celui qui tient la louche.', 'Tu travailles à la buanderie. Tu connais maintenant les secrets de tout le monde, par leurs chaussettes.']), 'g'];
  } });
  rItems.push({ n: 'Demander un parloir', d: 'Voir un proche', run: () => {
    const r = pick(rels('parent|sib|lover|spouse|kid|friend|gp')); if (!r) return ['Personne n\'est venu. Tu as regardé les autres familles.', 'b'];
    if (lim('parloir', 2)) return ['Ton quota de parloirs est atteint.', 'x'];
    r.rel = clamp(r.rel + rnd(6, 14)); fx({ happy: rnd(4, 9) });
    return [pick([`${r.first} est venu·e au parloir. Vous avez parlé une heure à travers une table en formica.`, `${r.first} t'a apporté du linge propre et des nouvelles du dehors. Tu as fait semblant de ne pas pleurer.`]), 'g'];
  } });
  const pt = typeof partner === 'function' ? partner() : null;
  if (pt && modern && y >= 2003) rItems.push({ n: 'Unité de vie familiale', d: `Quelques heures en intimité avec ${pt.first}`, run: () => {
    if (lim('uvf', 1)) return ['Une seule UVF par an.', 'x'];
    pt.rel = clamp(pt.rel + rnd(10, 20)); fx({ happy: rnd(8, 14) });
    return [`Un petit appartement dans l'enceinte de la prison, une nappe à carreaux, ${pt.first}. Presque une vie normale, pendant quelques heures.`, 'g'];
  } });
  if (modern && y >= 1997 && p.prison <= 2) rItems.push({ n: 'Demander un bracelet électronique', d: 'Finir ta peine à la maison', run: () => {
    if (J.brac) return ['Le juge a déjà dit non cette année.', 'x'];
    J.brac = 1;
    if (chance((J.behav - 30) / 70)) { const left = p.prison; release(); p.bracelet = left * 12; return ['Accordé ! Tu finis ta peine chez toi, avec un bracelet à la cheville et un couvre-feu à 20 h.', 'big']; }
    return ['Refusé. Le juge trouve que ton dossier « manque de garanties ».', 'b'];
  } });
  if (modern && y >= 1951 && p.prison <= 3) rItems.push({ n: 'Demander la semi-liberté', d: 'Travailler dehors, dormir dedans', run: () => {
    if (J.semi) return ['Demande déjà en cours d\'examen.', 'x'];
    J.semi = 1;
    if (chance((J.behav - 25) / 70) && J.trade) { J.behav = clamp(J.behav + 10); fx({ money: Math.round(rnd(3000, 9000) * crimeScale()), happy: 10 }); if (p.prison > 1) p.prison -= 1; return [`Semi-liberté accordée ! Tu travailles comme ${J.tradeJob} la journée et tu rentres dormir en prison le soir. Ta peine raccourcit d'un an.`, 'big']; }
    return [J.trade ? 'Refusé. « Revenez l\'an prochain avec un meilleur comportement. »' : 'Refusé. Il te faudrait une formation pour prouver ton projet de sortie.', 'b'];
  } });
  rItems.push({ n: 'Voir l\'aumônier', d: 'Parler, réfléchir, se repentir', run: () => {
    if (lim('aumon', 1)) return ['L\'aumônier passe une fois par mois.', 'x'];
    J.behav = clamp(J.behav + rnd(3, 8)); fx({ happy: rnd(3, 7) });
    return [pick(['L\'aumônier t\'a écouté·e pendant une heure sans t\'interrompre. Personne n\'avait fait ça depuis longtemps.', 'Tu as parlé de ta vie avec l\'aumônier. Il a dit que tout le monde mérite une seconde chance. Même toi.']), 'g'];
  } });
  secs.push({ h: 'Réinsertion', items: mapActs(rItems, 'Prison', 'book', '#5aa9ff') });
  return secs;
}
function escapeWin(t) { const p = S.p; p.flags.fugitive = 1; p.prison = 0; p.jailInfo = null; p.flags.escapes = (p.flags.escapes || 0) + 1; fx({ happy: 20 }); return [t, 'big']; }
function escapeFail(t) { const p = S.p, J = PJ(), add = rnd(1, 3); p.prison += add; J.total += add; J.behav = clamp(J.behav - 30); J.plan = null; fx({ health: -rnd(3, 10), happy: -10 }); return [`${t} ${add} an${add > 1 ? 's' : ''} de plus.`, 'b']; }


/* ---------- Après la sortie : la formation paie ---------- */
release = (orig => () => {
  const p = S.p, J = p.jailInfo || {}, trade = J.tradeJob, id = J.tradeId;
  orig();
  if (trade && chance(.6)) queue('reinsert', { job: trade, id });
})(release);
ev({ id: 'reinsert', title: 'Une seconde chance', keep: true,
  t: (s, c) => `Un patron qui travaille avec le service de réinsertion te propose un poste de ${c.job}. Il connaît ton passé. Il s'en fiche.`,
  c: [
    ['Accepter', (s, c) => { const j = allJobs().find(x => x.id === c.id); if (!j || !avail(j)) return ['Le poste a finalement été supprimé. Le patron s\'excuse platement.', 'b']; startJob(j); fx({ happy: 12 }); return [`Tu commences lundi comme ${c.job}. Le premier jour, tu arrives une heure en avance.`, 'big']; }],
    ['Refuser', () => ['Tu refuses. Tu as d\'autres projets. Pas forcément légaux.', 'n']]
  ] });

/* ---------- Le temps passe en cellule ---------- */
jailYear = (orig => () => {
  const p = S.p, J = p.jailInfo;
  if (J) {
    J.brac = 0; J.semi = 0;
    if (J.cell) { J.cell.yrs--; if (J.cell.yrs <= 0) { const old = J.cell.first; J.cell = newCellmate(); say(`${old} est libéré·e. Ton nouveau codétenu : ${cellName(J.cell)}, ${cellTrait(J.cell).n}.`, 'n', 'Prison'); } }
    if (J.pg) { J.resp = clamp((J.resp || 0) + J.pg.rank * 2); }
    if (J.trade && J.behav < 95) J.behav = clamp(J.behav + 2);
  }
  orig();
})(jailYear);

/* ---------- Nouveaux événements en détention ---------- */
ev({ id: 'jail_search', a: [10, 120], jail: true, w: 3, title: 'Fouille de cellule',
  t: () => 'Six heures du matin, la porte s\'ouvre : fouille générale. Les gardiens retournent tout.',
  c: [
    ['Rester calme', s => { const J = PJ(); if (J.plan && (J.plan.tool || J.plan.dig) && !J.guard && chance(.5)) { J.plan.tool = 0; J.plan.dig = 0; J.behav = clamp(J.behav - 15); return ['Ils ont trouvé ton outil et l\'entrée du tunnel. Tout est à refaire.', 'b']; } J.behav = clamp(J.behav + 3); return ['Ils n\'ont rien trouvé. Ou rien cherché.', 'g']; }],
    ['Protester bruyamment', s => { const J = PJ(); J.behav = clamp(J.behav - 10); J.resp = clamp((J.resp || 0) + 6); return ['Tu as hurlé au « harcèlement ». Le bâtiment t\'a applaudi. Le directeur, moins.', 'n']; }]
  ] });
ev({ id: 'jail_mitard', a: [10, 120], jail: true, w: 2, if: s => PJ().behav < 40, title: 'Le mitard',
  auto: () => { const J = PJ(); J.behav = clamp(J.behav + 10); fx({ happy: -10, health: -3 }); return [pick(['Quinze jours au mitard. Une cellule vide, une lumière qui ne s\'éteint jamais. Tu as compté les fissures du plafond : 412.', 'Mitard. Tu as parlé à une araignée pendant deux semaines. Elle s\'appelle Josiane.']), 'b']; } });
ev({ id: 'jail_newmate', a: [10, 120], jail: true, w: 2, if: s => jailModern(), title: 'Nouveau codétenu',
  auto: () => { const J = PJ(); J.cell = newCellmate(); const c = J.cell; return [`On t'impose un nouveau codétenu : ${cellName(c)}, ${cellTrait(c).n}, tombé pour ${c.crime}. ${cellTrait(c).d}.`, 'n']; } });
ev({ id: 'jail_mateprotect', a: [10, 120], jail: true, w: 2, if: s => { const c = PJ().cell; return c && c.rel >= 70 && ['boss', 'violent'].includes(c.t); }, title: 'Sous protection',
  auto: () => { const J = PJ(); J.resp = clamp((J.resp || 0) + 15); return [`Un type t'a cherché en promenade. ${J.cell.first} s'est levé. Le type s'est rassis. Plus personne ne t'embête.`, 'g']; } });
ev({ id: 'jail_riot2', a: [10, 120], jail: true, w: 1, from: 1800, title: 'L\'émeute',
  t: () => 'Le bâtiment s\'embrase : des détenus ont pris le contrôle de l\'étage. Les matelas brûlent, les gardiens reculent.',
  c: [
    ['Rester dans ta cellule', s => { const J = PJ(); J.behav = clamp(J.behav + 10); return ['Tu as attendu, porte fermée. Après l\'émeute, la direction a noté ton calme.', 'g']; }],
    ['Participer', s => { const J = PJ(); J.resp = clamp((J.resp || 0) + 15); J.behav = clamp(J.behav - 25); if (chance(.35)) { S.p.prison += 2; J.total += 2; return ['Tu étais sur le toit, filmé·e par les hélicoptères de la télé. Deux ans de plus.', 'b']; } return ['Tu as lancé des yaourts sur les CRS. Le bâtiment te considère comme un héros.', 'n']; }],
    ['En profiter pour t\'évader', s => chance(.25) ? escapeWin('Dans la fumée et le chaos, tu passes par une porte restée ouverte. Personne ne remarque ton absence avant le lendemain. LIBRE !') : escapeFail('Tu as couru droit dans un mur de boucliers.')]
  ] });
ev({ id: 'jail_hunger', a: [10, 120], jail: true, w: 1, from: 1900, title: 'Grève de la faim',
  t: () => 'Les conditions sont indignes : douches froides, cellules surpeuplées. Le bâtiment lance une grève de la faim.',
  c: [
    ['La suivre jusqu\'au bout', s => { fx({ health: -rnd(8, 15) }); PJ().resp = clamp((PJ().resp || 0) + 10); return chance(.5) ? ['Au bout de douze jours, la direction cède : eau chaude et télé dans les cellules. Tu as gagné, et perdu six kilos.', 'g'] : ['La direction n\'a rien cédé. Tu as perdu six kilos et ta patience.', 'b']; }],
    ['Manger en cachette', s => { if (chance(.4)) { PJ().resp = clamp((PJ().resp || 0) - 15); return ['On t\'a vu·e manger un yaourt sous ta couette. Traître·sse.', 'b']; } return ['Tu as mangé en douce des biscuits. Personne n\'a rien vu, sauf ta conscience.', 'n']; }]
  ] });
ev({ id: 'jail_pen', a: [16, 120], jail: true, w: 1, title: 'Une correspondante',
  t: () => `Une personne inconnue t'écrit : « J'ai vu votre histoire dans le journal. Je crois que vous êtes quelqu'un de bien. »`,
  c: [
    ['Lui répondre', s => { fx({ happy: 8 }); if (chance(.3) && !partner()) { const n = npc(S.p.gender === 'F' ? 'M' : 'F', S.p.age - 8, S.p.age + 8); addRel({ type: 'lover', first: n.first, last: n.last, age: n.age, gender: S.p.gender === 'F' ? 'M' : 'F', rel: 70 }); return [`Vous vous écrivez chaque semaine. ${n.first} vient te voir au parloir. C'est officiel : vous êtes ensemble.`, 'big']; } return ['Vous vous écrivez chaque semaine. Ses lettres sentent la lavande. C\'est le meilleur moment de ta semaine.', 'g']; }],
    ['Ignorer', () => ['Tu as rangé la lettre sous ton matelas. Tu la relis parfois.', 'n']]
  ] });
ev({ id: 'jail_talent', a: [12, 120], jail: true, w: 1, from: 1960, title: 'Le spectacle de Noël',
  t: () => famXmas() ? 'La prison organise un spectacle de Noël. Il manque un numéro.' : 'La prison organise un spectacle de fin d\'année. Il manque un numéro.',
  c: [
    ['Chanter', s => { fx({ happy: 8 }); return chance(.5) ? ['Tu as chanté « Ne me quitte pas ». Même le directeur a sorti un mouchoir.', 'g'] : ['Tu as chanté faux du début à la fin. Le bâtiment t\'appelle maintenant « la Sirène ».', 'n']; }],
    ['Faire un sketch sur les gardiens', s => { PJ().resp = clamp((PJ().resp || 0) + 10); PJ().behav = clamp(PJ().behav - 6); return ['Ton imitation du surveillant-chef a fait pleurer de rire tout le monde. Sauf le surveillant-chef.', 'n']; }],
    ['Refuser', () => ['Tu regardes le spectacle du fond de la salle. Le numéro de jonglage avec des oranges était raté.', 'n']]
  ] });
ev({ id: 'jail_guarddeal', a: [16, 120], jail: true, w: 1, from: 1800, if: s => !PJ().guard, title: 'Un gardien véreux',
  t: () => 'Un gardien te glisse à voix basse : « Pour le bon prix, je peux te rendre la vie plus facile. »',
  c: [
    ['Accepter', s => { const m = Math.round(1500 * crimeScale()); if (S.p.money < m) return ['Tu n\'as pas les moyens. Il hausse les épaules et s\'éloigne.', 'n']; fx({ money: -m }); PJ().guard = 1; plan().guard = 1; return [`${fmt(m)} plus tard, tu as un gardien dans ta poche. Il oublie de fouiller ta cellule.`, 'g']; }],
    ['Le dénoncer à la direction', s => { const J = PJ(); J.behav = clamp(J.behav + 15); J.resp = clamp((J.resp || 0) - 20); return ['La direction te remercie. Les autres détenus t\'appellent « l\'indic ». Pas sûr que ce soit une bonne affaire.', 'n']; }],
    ['Faire semblant de ne pas comprendre', () => ['Il te regarde longuement, puis s\'éloigne. Tu n\'as rien entendu, rien vu.', 'n']]
  ] });
ev({ id: 'jail_famous', a: [14, 120], jail: true, w: 1, from: 1850, title: 'Un codétenu célèbre',
  t: () => `On murmure qu'un ancien ${pick(['ministre', 'footballeur international', 'chanteur à succès', 'PDG du CAC 40', 'présentateur télé'])} vient d'arriver dans ton bâtiment.`,
  c: [
    ['Devenir son ami', s => { fx({ happy: 5 }); if (chance(.5)) { fx({ money: Math.round(rnd(2000, 10000) * crimeScale()) }); return ['Il t\'a pris sous son aile. À sa sortie, il t\'envoie un virement « pour ta protection ». Tu ne l\'as jamais protégé de rien.', 'g']; } return ['Il t\'a parlé de lui pendant six mois. Exclusivement de lui.', 'n']; }],
    ['Le racketter', s => { const J = PJ(); J.behav = clamp(J.behav - 15); if (chance(.55)) { fx({ money: Math.round(rnd(1000, 8000) * crimeScale()) }); return ['Il a payé sans discuter. Ses avocats sont chers, ta tranquillité aussi.', 'g']; } S.p.prison += 1; J.total += 1; return ['Il a tout raconté à ses avocats, puis à la presse. Un an de plus.', 'b']; }],
    ['Vendre l\'info aux journaux', s => { if (chance(.6)) { fx({ money: Math.round(rnd(500, 4000) * crimeScale()) }); return ['Un magazine t\'a payé pour des photos de lui en jogging dans la cour. Scoop.', 'g']; } PJ().behav = clamp(PJ().behav - 15); return ['La direction a découvert ton téléphone en même temps que l\'article.', 'b']; }]
  ] });
ev({ id: 'jail_wedding', a: [18, 120], jail: true, w: 1, from: 1950, if: s => { const pt = partner(); return pt && pt.type === 'lover'; }, title: 'Se marier en prison',
  t: () => `${partner().first} te propose de vous marier ici, en prison. Le maire peut venir célébrer à la chapelle.`,
  c: [
    ['Dire oui', s => { const pt = partner(); pt.type = 'spouse'; pt.rel = clamp(pt.rel + 15); fx({ happy: 15 }); return [`Mariage à la chapelle de la prison. Deux témoins, un gardien qui pleure, un gâteau de la cantine. ${pt.first} et toi, c'est pour la vie.`, 'big']; }],
    ['Attendre la sortie', s => { const pt = partner(); pt.rel = clamp(pt.rel - 8); return ['Tu préfères une vraie fête, dehors. ' + pt.first + ' comprend. À peu près.', 'n']; }]
  ] });

/* ---------- Le menu de la carrière en prison affiche ces sections ---------- */
