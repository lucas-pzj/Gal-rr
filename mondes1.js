/* ===== GALÈRE v6.18 — Les mondes au sérieux (1/4) : zéro incohérence =====
   Chaque monde garde sa propre logique. Pas de Noël dans la galaxie, pas de curé en Aldaron, pas de griffons
   chez les Sans-Don, pas de marquis sur Lyrae. Religions et fêtes inventées, morts et saisons propres à chaque
   monde, catalogue galactique, calendrier des héros en vraie année + Éveil, onglets d'univers jamais vides,
   et moins de répétitions. ===== */

/* ---------- L'univers en cours de création (S.uni n'est posé qu'après la naissance) ---------- */
let R45_NU = null;
function r45Uni() { return R45_NU != null ? R45_NU : (S && S.uni) || ''; }
const r45Sp = () => !!(S && S.uni === 'space'), r45Fy = () => !!(S && S.uni === 'fantasy'), r45Ap = () => !!(S && S.uni === 'apo'), r45Md = () => r45Fy() || r45Ap(), r45Fi = () => r45Sp() || r45Fy() || r45Ap();
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead;
  R45_NU = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  let r; try { r = orig(o); } finally { R45_NU = null; }
  if (S && S.p && !o.parents && (S.uni === 'space' || S.uni === 'fantasy' || S.uni === 'apo')) S.p.faith = null;
  return r;
})(newLife);
/* pas de marquis ni de comtesse dans la galaxie */
nobleBirth = (orig => function () { if (r45Uni() === 'space' || r45Uni() === 'apo') return null; return orig.apply(this, arguments); })(nobleBirth);

/* ---------- Moins de répétitions : on évite de resservir les mêmes lignes ---------- */
function pickFreshIdx(n, key, mem) {
  if (n <= 1) return 0;
  const F = S.fresh || (S.fresh = {}), seen = F[key] || (F[key] = []), keep = Math.min(n - 1, mem || Math.max(1, Math.floor(n * .6)));
  const L = []; for (let i = 0; i < n; i++) if (!seen.includes(i)) L.push(i);
  const i = L.length ? pick(L) : rnd(0, n - 1);
  seen.push(i); while (seen.length > keep) seen.shift();
  return i;
}
function pickFresh(arr, key, mem) { return arr[pickFreshIdx(arr.length, key, mem)]; }

/* ---------- Les religions inventées ---------- */
Object.assign(REL, {
  etoiles: { uni: 'space', le: 'le Culte des Étoiles', n: 'Culte des Étoiles', a: ['Fidèle des Étoiles', 'Fidèle des Étoiles'], lieu: 'le sanctuaire stellaire', off: 'la veillée des étoiles', jeune: 'le Jeûne de l\'Éclipse', fete: 'la Fête des Cinq Mondes', pray: 'Méditer face aux étoiles', ic: 'star', col: '#9ad0f5',
    pel: [['Lyrae, sous le Grand Observatoire', 2500, -99999], ['Thalassa, aux Récifs chantants', 3500, -99999], ['Brume-Noire, au Puits de lumière', 1800, -99999]] },
  aube: { uni: 'fantasy', le: 'la Foi de l\'Aube', n: 'Foi de l\'Aube', a: ['Fidèle de l\'Aube', 'Fidèle de l\'Aube'], lieu: 'le temple de l\'Aube', off: 'l\'office de l\'aube', jeune: 'le Jeûne des Cendres', fete: 'la Fête de l\'Aube', pray: 'Prier le Soleil levant', ic: 'sun', col: '#f6c343',
    pel: [['Valcorne, au grand temple de l\'Aube', 600, -99999], ['Solmont, là où le soleil se lève en premier', 1200, -99999]] },
  foret: { uni: 'fantasy', le: 'le culte de la Mère-Forêt', n: 'Culte de la Mère-Forêt', a: ['Fidèle de la Mère-Forêt', 'Fidèle de la Mère-Forêt'], lieu: 'le bosquet sacré', off: 'le chant des feuilles', jeune: 'le Jeûne de la Sève', fete: 'la Nuit des Lucioles', pray: 'Chanter pour la Mère-Forêt', ic: 'leaf', col: '#7bc47f',
    pel: [['Sylvaë, au pied de l\'Arbre-Monde', 1500, -99999]] },
  forge: { uni: 'fantasy', le: 'le culte du Forge-Père', n: 'Culte du Forge-Père', a: ['Fidèle du Forge-Père', 'Fidèle du Forge-Père'], lieu: 'la grande forge', off: 'le serment de l\'enclume', jeune: 'le Jeûne de la Pierre', fete: 'la Fête du Premier Lingot', pray: 'Prier le Forge-Père', ic: 'fire', col: '#ff9f43',
    pel: [['Grimmholt, à la Forge Éternelle', 1200, -99999]] },
  totems: { uni: 'fantasy', le: 'le culte des Esprits des Ancêtres', n: 'Esprits des Ancêtres', a: ['Fidèle des Esprits', 'Fidèle des Esprits'], lieu: 'le cercle des totems', off: 'le chant des ancêtres', jeune: 'le Jeûne du Guerrier', fete: 'la Grande Chasse', pray: 'Invoquer les ancêtres', ic: 'moon', col: '#d4a373',
    pel: [['Kar-Drûm, au pied du Grand Totem', 800, -99999]] },
  recoltes: { uni: 'fantasy', le: 'le culte de la Dame des Récoltes', n: 'Dame des Récoltes', a: ['Fidèle de la Dame des Récoltes', 'Fidèle de la Dame des Récoltes'], lieu: 'l\'autel des moissons', off: 'la bénédiction des récoltes', jeune: null, fete: 'la Fête des Moissons', pray: 'Remercier la Dame des Récoltes', ic: 'sun', col: '#e0c35a',
    pel: [['Rondval, au Champ de la Première Graine', 400, -99999]] }
});
const R45_REL = { space: ['etoiles'], fantasy: ['aube', 'foret', 'forge', 'totems', 'recoltes'] };
const R45_RACE_REL = { humain: 'aube', elfe: 'foret', nain: 'forge', orc: 'totems', halfelin: 'recoltes' };
Object.assign(offTxt, {
  etoiles: ['La veillée des étoiles a duré toute la nuit. Le prêtre a nommé chaque constellation. Tu as compté trois étoiles filantes et deux ronfleurs.', 'Au sanctuaire stellaire, on a chanté l\'hymne des Cinq Mondes. Tu ne connais toujours pas le troisième couplet.'],
  aube: ['L\'office de l\'aube commence avant le lever du soleil. Tu as bâillé pendant tout le chant. Le soleil, lui, s\'est levé à l\'heure.', 'Le prêtre de l\'Aube a béni les champs, les bêtes et ton voisin, qui en avait bien besoin.'],
  foret: ['Le chant des feuilles a duré trois heures. Les elfes appellent ça « un office court ».', 'Tu as posé ta main sur l\'écorce du vieux chêne sacré. Il était tiède. Tu jures qu\'il a bougé.'],
  forge: ['Au serment de l\'enclume, chaque fidèle frappe le métal une fois. Le bruit résonne dans toute la montagne. Tu as mal aux oreilles et le cœur plein.', 'Le prêtre du Forge-Père a béni ton marteau. Tu ne savais pas que tu avais besoin d\'un marteau béni. Maintenant, si.'],
  totems: ['Autour du cercle des totems, le clan a chanté pour les ancêtres jusqu\'à l\'aube. Ta voix a cassé au milieu. Les ancêtres ont dû rire.', 'Le chaman a lu l\'avenir dans les braises : une grande chasse t\'attend. Il dit ça à tout le monde, mais tu y crois.'],
  recoltes: ['La bénédiction des récoltes s\'est terminée par un repas. Puis par un deuxième. La Dame des Récoltes est une déesse qui comprend les choses.', 'Tu as déposé ta plus belle courge sur l\'autel des moissons. Ton voisin a déposé la sienne, plus grosse. Vous ne vous parlez plus.']
});
/* chacun naît dans la foi de son monde (et de son peuple, en Aldaron) */
faithFor = (orig => function (c, y) {
  const u = r45Uni();
  if (u === 'space') return chance(.3) ? 'sans' : 'etoiles';
  if (u === 'fantasy') return chance(.05) ? 'sans' : R45_RACE_REL[S && S.p && S.p.fy ? S.p.fy.race : 'humain'] || 'aube';
  return orig.apply(this, arguments);
})(faithFor);
faith = (orig => function () {
  const p = S.p, u = S.uni;
  if ((u === 'space' || u === 'fantasy' || u === 'apo') && p.faith && p.faith.r !== 'sans' && !R45_REL[u].includes(p.faith.r)) p.faith = null;
  return orig.apply(this, arguments);
})(faith);
convMenu = (orig => function () {
  if (!r45Fi()) { const L = orig.apply(this, arguments), bad = new Set(Object.keys(REL).filter(r => REL[r].uni).map(r => REL[r].n)); return L.filter(it => !bad.has(it.n)); }
  const F = faith(), L = R45_REL[S.uni].filter(r => r !== F.r).map(r => ({ n: relName(r), d: 'Une nouvelle foi', run: () => convert(r) }));
  if (F.r !== 'sans') L.push({ n: 'Prendre tes distances avec la religion', d: 'Devenir sans religion', run: () => convert('sans') });
  return L;
})(convMenu);
convRisk = (orig => function () { if (r45Fi()) return 0; return orig.apply(this, arguments); })(convRisk);
/* les rites de passage de chaque foi inventée */
const R45_RITES = {
  etoiles: [() => 'À ta naissance, tes parents ont fait inscrire ton nom sur la Carte des Étoiles. Une étoile lointaine porte maintenant ton prénom. Elle ne le sait pas.',
    () => G('Ta première veillée des étoiles : une nuit entière à regarder le ciel en silence. Tu t\'es endormi à trois heures, la tête sur l\'épaule d\'un inconnu.', 'Ta première veillée des étoiles : une nuit entière à regarder le ciel en silence. Tu t\'es endormie à trois heures, la tête sur l\'épaule d\'une inconnue.')],
  aube: [() => G('À ta naissance, le prêtre de l\'Aube t\'a présenté au soleil levant. Tu as éternué. Tout le monde a dit que c\'était un signe.', 'À ta naissance, le prêtre de l\'Aube t\'a présentée au soleil levant. Tu as éternué. Tout le monde a dit que c\'était un signe.'),
    () => G('Ta Première Aube : une nuit de veille au temple, puis le premier rayon du soleil sur ton front. Tu es un adulte aux yeux des dieux. Tes parents, eux, ne sont pas d\'accord.', 'Ta Première Aube : une nuit de veille au temple, puis le premier rayon du soleil sur ton front. Tu es une adulte aux yeux des dieux. Tes parents, eux, ne sont pas d\'accord.')],
  foret: [() => 'Pour ta naissance, ta famille a planté un jeune arbre dans le bosquet sacré. Il grandira avec toi. Il vivra sans doute plus longtemps.',
    () => G('Le Chant de la Sève : une nuit seul dans la forêt, à écouter les arbres. Ils ne t\'ont rien dit. Tu as quand même pleuré.', 'Le Chant de la Sève : une nuit seule dans la forêt, à écouter les arbres. Ils ne t\'ont rien dit. Tu as quand même pleuré.')],
  forge: [() => 'Pour ta naissance, ton père a forgé une petite pièce de métal à ton nom et l\'a scellée dans la roche. Chez les nains, chaque vie commence par un lingot.',
    () => 'Ton Premier Serment devant l\'enclume du temple : trois coups de marteau sur le métal. Au troisième, tu t\'écrases le pouce. Les anciens hochent la tête : c\'est exactement comme ça que ça doit se passer.'],
  totems: [() => 'Le chaman a peint le signe de ton clan sur ton front avec de la cendre. Tu as hurlé. Le chaman a dit que tu avais une voix de guerrier.',
    () => G('Ta Première Chasse : trois jours seul dans les Terres Brûlées. Tu reviens avec un lapin et une immense fierté. Tu ne parleras jamais des deux nuits à pleurer.', 'Ta Première Chasse : trois jours seule dans les Terres Brûlées. Tu reviens avec un lapin et une immense fierté. Tu ne parleras jamais des deux nuits à pleurer.')],
  recoltes: [() => 'Pour ta naissance, tes parents ont enterré une graine sous l\'autel des moissons. Puis ils ont fait un banquet en six repas. C\'est la tradition.',
    () => 'Ta première bénédiction des récoltes : tu portes le panier sacré jusqu\'à l\'autel. Tu en as mangé la moitié en chemin. Personne n\'est surpris.']
};
rites = (orig => function (p, F, y) {
  if (!r45Fi()) return orig.apply(this, arguments);
  const R = R45_RITES[F.r]; if (!R) return;
  if (p.age === 1 && !p.flags.rite0) { p.flags.rite0 = 1; say(R[0](), 'n', 'Religion'); }
  if (p.age === 12 && !p.flags.rite12u) { p.flags.rite12u = 1; fx({ happy: 4 }); say(R[1](), 'n', 'Religion'); }
})(rites);
/* le clergé de chaque monde */
const r45FyJob = () => !!(S && S.uni === 'fantasy');
JOBS.push(
  J('sp_pretre', 'galaxie', 23000, L([['Novice du Culte des Étoiles', 'Novice du Culte des Étoiles'], .8], [['Prêtre des Étoiles', 'Prêtresse des Étoiles'], 1.2], [['Grand Prêtre des Étoiles', 'Grande Prêtresse des Étoiles'], 2]), { age: 18, where: r39Sp }),
  J('fy_aube', 'savoir', 9000, L([['Novice de l\'Aube', 'Novice de l\'Aube'], .8], [['Prêtre de l\'Aube', 'Prêtresse de l\'Aube'], 1.3], [['Grand Prêtre de l\'Aube', 'Grande Prêtresse de l\'Aube'], 2.2]), { age: 16, where: r45FyJob }),
  J('fy_foret', 'savoir', 8000, L([['Apprenti druide de la Mère-Forêt', 'Apprentie druidesse de la Mère-Forêt'], .8], [['Druide de la Mère-Forêt', 'Druidesse de la Mère-Forêt'], 1.3], [['Grand Druide de Sylvaë', 'Grande Druidesse de Sylvaë'], 2.2]), { age: 16, where: r45FyJob }),
  J('fy_forge', 'savoir', 10000, L([['Apprenti du Forge-Père', 'Apprentie du Forge-Père'], .8], [['Gardien de la grande forge', 'Gardienne de la grande forge'], 1.3], [['Haut Prêtre de la Forge', 'Haute Prêtresse de la Forge'], 2.2]), { age: 16, where: r45FyJob }),
  J('fy_totems', 'savoir', 6000, L([['Apprenti chaman', 'Apprentie chamane'], .8], [['Chaman du clan', 'Chamane du clan'], 1.3], [['Grand Chaman des Terres Brûlées', 'Grande Chamane des Terres Brûlées'], 2.2]), { age: 16, where: r45FyJob }),
  J('fy_recoltes', 'savoir', 7000, L([['Servant de la Dame', 'Servante de la Dame'], .8], [['Prêtre des Moissons', 'Prêtresse des Moissons'], 1.3], [['Grand Prêtre des Moissons', 'Grande Prêtresse des Moissons'], 2.2]), { age: 16, where: r45FyJob })
);
Object.assign(JOB_FAITH, { sp_pretre: ['etoiles'], fy_aube: ['aube'], fy_foret: ['foret'], fy_forge: ['forge'], fy_totems: ['totems'], fy_recoltes: ['recoltes'] });

/* ---------- Les fêtes de famille, selon la foi et le monde ---------- */
const R45_XMAS_NO = new Set(['IN', 'NP', 'CN', 'JP', 'KR', 'KP', 'TH', 'VN', 'LA', 'KH', 'MM', 'MN', 'BT', 'LK', 'IL']);
function famXmas() {
  if (!S || !S.p) return true;
  if (S.uni === 'space' || S.uni === 'fantasy' || S.uni === 'apo') return false;
  const y = yearNow(); if (y < 300) return false;
  const r = faith().r;
  if (r === 'catholique' || r === 'protestant' || r === 'orthodoxe') return true;
  if (r !== 'sans') return false;
  const c = S.p.country; return y >= 1900 && !R_MUSL.has(c) && !R_BUDD.has(c) && !R45_XMAS_NO.has(c);
}
const R45_MEAL = { juif: 'Repas de Pessa\'h', musulman: 'Repas de l\'Aïd', bouddhiste: 'Repas du Nouvel An', hindou: 'Repas de Diwali', romain: 'Banquet des Saturnales', celte: 'Festin de Samain', nordique: 'Festin de Jól', ancestral: 'Festin des moissons',
  etoiles: 'Repas de la Fête des Cinq Mondes', aube: 'Banquet de la Fête de l\'Aube', foret: 'Banquet de la Nuit des Lucioles', forge: 'Banquet du Premier Lingot', totems: 'Festin de la Grande Chasse', recoltes: 'Repas de la Fête des Moissons' };
function famMeal() {
  if (famXmas()) return 'Repas de Noël';
  const r = faith().r; if (R45_MEAL[r]) return R45_MEAL[r];
  return S.uni === 'space' ? 'Repas de la Fête des Cinq Mondes' : S.uni === 'fantasy' ? 'Banquet de la Fête de l\'Hiver' : S.uni === 'apo' ? 'Festin du Jour du Ciel Propre' : 'Grand repas de famille';
}
function famSecrets() {
  const y = yearNow(), fy = S.uni === 'fantasy', modern = !r45Fi() && y >= 2000;
  return [modern ? 'tonton n\'est pas le vrai père de cousin Kevin' : 'tonton n\'est pas le vrai père de ton cousin',
    modern ? 'mamie a un amant depuis 1987' : 'mamie a un amant depuis des années',
    fy || y < 1700 ? 'l\'héritage de papi a été perdu aux dés' : 'l\'héritage de papi a été dépensé au casino'];
}

/* ---------- Mourir dans son monde ---------- */
Object.assign(ERA_TXT.old, {
  space: ['dans une capsule de repos, face aux étoiles, avec un dernier sourire.', 'pendant la veillée des étoiles, paisiblement. Personne n\'a osé interrompre la prière.', 'en refusant pour la dixième fois un nouvel organe imprimé. « J\'ai assez vécu », disait la note.', 'au milieu d\'une partie de cartes holographiques, avec une main gagnante.', 'dans un fauteuil d\'apesanteur, en regardant passer les cargos du port spatial.'],
  fantasy: ['au coin du feu, en racontant une dernière fois la légende des dragons.', 'paisiblement, pendant la sieste, sous un vieux chêne.', 'pendant la fête du village, un gobelet d\'hydromel à la main. Une belle fin.', 'dans un grand lit de plumes, après une dernière soupe et la bénédiction des anciens.', 'en écoutant un barde chanter une très longue ballade. Beaucoup trop longue.']
});
Object.assign(ERA_TXT.acc, {
  space: ['dans un sas mal fermé. Le vide ne pardonne pas.', 'quand le pilote automatique d\'un taxi volant a choisi de sauver un droïde.', 'en caressant une créature des sables de Kessar. Elle n\'aimait pas les caresses.', 'dans l\'explosion du réacteur d\'un vieux cargo.', 'pendant une tempête solaire, au mauvais endroit de la station.', 'en tombant d\'une passerelle de la cité flottante, un soir de grande marée.'],
  fantasy: ['sous la massue d\'un troll en colère.', 'en voulant caresser un griffon. Le griffon a gagné.', 'dans l\'effondrement d\'une vieille mine naine.', 'en goûtant un champignon des marais « qui avait l\'air comestible ».', 'd\'une flèche perdue pendant un tournoi.', 'en traversant la forêt sans escorte, une nuit de pleine lune.']
});
Object.assign(ERA_TXT.child, { space: 'd\'une fièvre spatiale rarissime. Une injustice absolue.', fantasy: 'd\'une fièvre des marais, malgré les herbes de la guérisseuse.' });
const R45_KIDACC = { space: ['en jouant trop près d\'un sas de décompression.', 'en tombant d\'une passerelle de la station.', 'en voulant chevaucher un robot de chantier.'],
  fantasy: ['en tombant d\'un pommier, en volant des pommes.', 'en jouant trop près de la rivière en crue.', 'en voulant apprivoiser un loup des collines.'] };
kidAcc = (orig => function () { return r45Fi() ? R45_KIDACC[S.uni] : orig.apply(this, arguments); })(kidAcc);

/* ---------- Les saisons de chaque monde ---------- */
const R45_MONTH = {
  space: ['Pluie de météorites prévue cette semaine. Les assurances de vaisseaux tremblent.', 'Le Sénat galactique a voté une nouvelle taxe sur l\'oxygène. Tout le monde respire plus lentement, par principe.', 'La Fête des Cinq Mondes approche. Les cinq hymnes passent en boucle dans tous les ports spatiaux.', 'Éclipse double ce mois-ci : les deux lunes se croisent. Les amoureux s\'embrassent, les marins rentrent au port.', 'Le cargo de ravitaillement a trois semaines de retard. Il n\'y a plus de café dans tout le quartier.', 'Une nouvelle mode venue d\'Aurélia : les cheveux phosphorescents. Ta mère a essayé.', 'Embouteillage de taxis volants au-dessus du centre. Les klaxons s\'entendent jusqu\'en orbite.', 'Grande saison des courses de capsules : tout le monde a un pronostic, personne n\'a raison.'],
  fantasy: { hiver: ['La neige bloque le col. Les marchands nains ne passeront pas avant le printemps.', 'La Fête de l\'Hiver approche. Tout le village décore la grande salle avec des branches de houx.'], printemps: ['Les dragons migrent vers le nord. Une ombre géante passe sur les champs. Les vaches refusent de donner du lait.', 'Le printemps revient. Les fées des prés ont recommencé à voler les rubans des enfants.'],
    été: ['Il fait si chaud que même les orcs se plaignent.', 'Les baladins sont de retour sur la grand-route. Le village entier s\'attroupe autour de leur roulotte.'], automne: ['Les vendanges de Valcorne : tout le monde a les pieds violets et le sourire.', 'Les nuits rallongent. Les anciens racontent des histoires de liches au coin du feu.'] }
};
monthFlavor = (orig => function (m = S ? S.date.m : 0) {
  if (r45Sp()) return pickFresh(R45_MONTH.space, 'm45sp');
  if (r45Fy()) return pick(R45_MONTH.fantasy[SEASONS[m]]);
  return orig.apply(this, arguments);
})(monthFlavor);

/* ---------- Les traces de la Terre, effacées des mondes inventés ---------- */
ERA_FIX.unshift(
  /* la galaxie ne se souvient pas de la Terre */
  [/Classe verte dans le Jura\./g, r45Sp, 'Classe verte sur la lune de ta planète.'],
  [/Aujourd'hui c'est ton Kinder Délice\./g, r45Sp, 'Aujourd\'hui c\'est ton gâteau au miel de Kessar.'],
  [/Liste de mariage : un voyage à Bali\./g, r45Sp, 'Liste de mariage : une croisière sur les récifs de Thalassa.'],
  [/Mais tu reçois une carte postale de Bali\./g, r45Sp, 'Mais tu reçois une carte holographique de Thalassa.'],
  [/Tu as filmé une vidéo débile pour TikTok\./g, r45Sp, 'Tu as filmé une vidéo débile pour le Holonet.'],
  [/Tu as dit que tu étais « dans la tech, à Dubaï »\./g, r45Sp, 'Tu as dit que tu étais « dans la tech, sur Aurélia ».'],
  [/Tu as stalké les photos sur Facebook toute la soirée\./g, r45Sp, 'Tu as stalké les photos sur le Holonet toute la soirée.'],
  [/dossier de surendettement à la Banque de France\./g, r45Sp, 'dossier de surendettement à la Banque centrale galactique.'],
  [/Permis obtenu\. La France\./g, r45Sp, 'Permis obtenu. La galaxie.'],
  [/Tu as proposé un Twix\./g, r45Sp, 'Tu as proposé une barre de nougat de Lyrae.'],
  [/^Exiger le dernier iPhone$/g, r45Sp, 'Exiger le dernier holophone'],
  [/^iPhone obtenu\. /g, r45Sp, 'Holophone obtenu. '],
  [/Tes parents ont ri, puis t'ont donné un vieux Nokia\./g, r45Sp, 'Tes parents ont ri, puis t\'ont donné un vieux communicateur à clapet.'],
  [/^Accepter le vieux Samsung de ton oncle$/g, r45Sp, 'Accepter le vieux communicateur de ton oncle'],
  [/^Hollywood t'appelle$/g, r45Sp, 'Aurélia t\'appelle'],
  [/Un studio américain propose de t'intégrer à un gros projet, loin de chez toi\./g, r45Sp, 'Un grand studio d\'Aurélia propose de t\'intégrer à un gros projet, loin de chez toi.'],
  [/^Foncer à Hollywood$/g, r45Sp, 'Foncer sur Aurélia'],
  [/^Rester au pays$/g, r45Sp, 'Rester sur ta planète'],
  [/Tu pars tourner aux États-Unis\./g, r45Sp, 'Tu pars tourner sur Aurélia.'],
  [/loin des paillettes américaines\./g, r45Sp, 'loin des paillettes d\'Aurélia.'],
  [/^Le mirage de Dubaï$/g, r45Sp, 'Le mirage de Thalassa'],
  [/Une agence te propose de t'installer à Dubaï : pas d'impôts, des contrats en or, une villa avec piscine\./g, r45Sp, 'Une agence te propose de t\'installer sur Thalassa : pas d\'impôts, des contrats en or, une villa sur pilotis.'],
  [/^L'Eurovision$/g, r45Sp, 'La Galactovision'],
  [/On te propose de représenter .{2,40}? au concours Eurovision de la chanson\./g, r45Sp, 'On te propose de représenter ta planète au concours Galactovision de la chanson.'],
  [/TU GAGNES L'EUROVISION ! Ta chanson passe en boucle dans toute l'Europe, même en Moldavie\./g, r45Sp, 'TU GAGNES LA GALACTOVISION ! Ta chanson passe en boucle sur les cinq mondes, même à Brume-Noire.'],
  [/Dernière date de la tournée mondiale : (le Stade de France|le stade de Wembley|le plus grand stade du pays),/g, r45Sp, 'Dernière date de la tournée galactique : le Grand Dôme d\'Aurélia,'],
  [/au grand gala de charité de l'année, à New York\./g, r45Sp, 'au grand gala de charité de l\'année, sur Aurélia.'],
  [/^Le jour du bac$/g, r45Sp, 'Le jour du certificat'],
  [/BAC OBTENU/g, r45Sp, 'CERTIFICAT OBTENU'],
  [/Bac raté\./g, r45Sp, 'Certificat raté.'],
  [/Sans le bac, les portes se ferment\./g, r45Sp, 'Sans certificat, les portes se ferment.'],
  [/aux Restos du cœur/g, r45Sp, 'à une association caritative'],
  [/Tu te glisses au fond de l'église\./g, r45Sp, 'Tu te glisses au fond du sanctuaire.'],
  [/aux Restos du cœur/g, r45Md, 'aux pauvres du village'],
  /* les dieux d'Aldaron et les Étoiles remplacent Dieu */
  [/Même Dieu trouve que ça suffit\./g, r45Sp, 'Même les Étoiles trouvent que ça suffit.'],
  [/Même Dieu trouve que ça suffit\./g, r45Md, 'Même les dieux trouvent que ça suffit.'],
  [/et un peu pour ton équipe de foot\./g, r45Sp, 'et un peu pour ton équipe de gravball.'],
  [/si Dieu existe, pourquoi tout ça \?/g, r45Sp, 'si les Étoiles veillent sur nous, pourquoi tout ça ?'],
  [/si Dieu existe, pourquoi tout ça \?/g, r45Md, 'si les dieux existent, pourquoi tout ça ?'],
  [/pourquoi il doit aller au catéchisme, à l'école religieuse ou aux cours, alors que ses copains jouent au foot\./g, r45Sp, 'pourquoi il doit aller aux leçons du sanctuaire, alors que ses copains jouent au gravball.'],
  [/pourquoi il doit aller au catéchisme, à l'école religieuse ou aux cours, alors que ses copains jouent au foot\./g, r45Md, 'pourquoi il doit aller aux leçons du temple, alors que ses copains jouent dans les champs.'],
  [/Demander le jugement de Dieu \(ordalie\)/g, r45Md, 'Demander le jugement des dieux (ordalie)'],
  [/: Dieu t'a déclaré(e?) innocent(e?)\./g, r45Md, ': les dieux t\'ont déclaré$1 innocent$2.'],
  [/Un moine t'apprend à lire dans un psautier\./g, r45Md, 'Un vieux scribe t\'apprend à lire dans un grimoire usé.'],
  [/Tu sais lire le latin, citer Cicéron et t'ennuyer avec élégance\./g, r45Md, 'Tu sais lire les runes anciennes, citer les vieux sages et t\'ennuyer avec élégance.'],
  [/Un mystère de la Passion sur le parvis de la cathédrale\. Trois jours de spectacle, des diables et des feux d'artifice\./g, r45Md, 'Une troupe de baladins joue la légende du Roi-Dragon sur la grand-place. Trois jours de spectacle, des démons en carton et des feux d\'artifice.'],
  [/la fête de la Saint-Jean/g, r45Md, 'la fête du Solstice'],
  [/Sur le parvis de l'église après la messe/g, r45Md, 'Sur le parvis du temple après l\'office'],
  [/l'extrême-onction/g, r45Md, 'la dernière bénédiction'],
  [/Le (curé|prêtre) t'a baptisé(·e|e)? le jour même, au cas où\./g, r45Md, 'Le prêtre t\'a béni$2 le jour même, au cas où.'],
  [/Un moine fait le signe de croix/g, r45Md, 'Un moine trace un signe de protection'],
  [/a fait le signe de croix\./g, r45Md, 'a fait un signe de protection.'],
  [/Il t'accuse de commerce avec le diable\./g, r45Md, 'Il t\'accuse de commerce avec les démons.'],
  [/dans une chapelle de campagne/g, r45Md, 'dans un petit temple de campagne'],
  [/(?<![\p{L}'])à l'église/gu, r45Md, 'au temple'], [/(?<![\p{L}'])À l'église/gu, r45Md, 'Au temple'], [/(?<![\p{L}'])de l'église/gu, r45Md, 'du temple'],
  [/(?<![\p{L}'])l'église/gu, r45Md, 'le temple'], [/(?<![\p{L}'])L'église/gu, r45Md, 'Le temple'], [/(?<![\p{L}'])une église/gu, r45Md, 'un temple'],
  [/(?<![\p{L}'])à la messe(?!\p{L})/gu, r45Md, 'à l\'office'], [/(?<![\p{L}'])de la messe(?!\p{L})/gu, r45Md, 'de l\'office'], [/(?<![\p{L}'])la messe(?!\p{L})/gu, r45Md, 'l\'office'], [/(?<![\p{L}'])La messe(?!\p{L})/gu, r45Md, 'L\'office'],
  [/(?<![\p{L}'])au curé(?!\p{L})/gu, r45Md, 'au prêtre'], [/(?<![\p{L}'])du curé(?!\p{L})/gu, r45Md, 'du prêtre'], [/(?<![\p{L}'])le curé(?!\p{L})/gu, r45Md, 'le prêtre'], [/(?<![\p{L}'])Le curé(?!\p{L})/gu, r45Md, 'Le prêtre'], [/(?<![\p{L}'])un curé(?!\p{L})/gu, r45Md, 'un prêtre'],
  [/(?<![\p{L}'])un cierge(?!\p{L})/gu, r45Md, 'une bougie'],
  [/(?<![\p{L}'])Un évêque(?!\p{L})/gu, r45Md, 'Un grand prêtre'], [/(?<![\p{L}'])un évêque(?!\p{L})/gu, r45Md, 'un grand prêtre'], [/en cachette de l'abbé\./g, r45Md, 'en cachette du grand prêtre.']
);
/* les époques anciennes aussi (et donc Aldaron) */
ERA_FIX.push(
  [/surtout quand ton collègue mangeait des chips à côté de toi/g, y => y < 1850, 'surtout quand ton voisin mangeait du lard à côté de toi'],
  [/et un peu pour ton équipe de foot\./g, y => y < 1870, 'et un peu pour la prochaine récolte.']
);
evText = (orig => q => { const r = orig(q); if (r && typeof r.title === 'string' && r45Fi()) r.title = eraFix(r.title); return r; })(evText);
/* les événements qui n'ont aucun sens loin de la Terre */
const R45_BLOCK = { space: ['rel_porte', 'santa', 'ma_compostelle'], fantasy: ['rel_porte', 'santa', 'ma_compostelle'] };
for (const u in R45_BLOCK) for (const id of R45_BLOCK[u]) { const e = EV[id]; if (!e) continue; const o = e.if; e.if = (s, c) => !(S && S.uni === u) && (!o || o(s, c)); }
/* ce qui ne s'achète, ne se fait ou ne se demande pas loin de la Terre */
['pray', 'r19_club', 'r19_five'].forEach(id => R39_HIDE.add(id));
const R45_FY_HIDE = new Set(['pray', 'hotel', 'emig', 'papiers', 'permis_conduire', 'carnet', 'trip', 'demenager', 'pol_carriere', 'pol_cour', 'timetravel', 'colo_commerce', 'r7_abol', 'tdm', 'pvt']);
activityList = (orig => function () { const L = orig.apply(this, arguments); return r45Md() ? L.filter(a => !R45_FY_HIDE.has(a.id)) : L; })(activityList);
(() => { const A = ACTIVITIES.find(a => a.id === 'theatre'); if (A) { const on = A.n; A.n = () => r45Md() ? 'Spectacle de baladins' : typeof on === 'function' ? on() : on; } })();
dateLieux = (orig => function () { const L = orig.apply(this, arguments); return r45Md() ? L.map(x => x[0] === 'Le parvis de l\'église' ? ['Le parvis du temple', x[1], x[2]] : x) : L; })(dateLieux);
(() => { const c = R4_COLL.find(x => x.id === 'cartes'); if (c) Object.defineProperty(c, 'n', { get: () => r45Sp() ? 'Collection de cartes holographiques' : 'Collection de cartes Pokémon' }); })();
/* l'examen de fin d'études galactique */
examHook = (orig => () => {
  const p = S.p; if (!r45Sp() || !p.school || p.flags['exam' + p.age]) return orig();
  const sc = p.school, n = sc.stage === 'collège' && p.age === 14 ? 'Le brevet stellaire' : sc.stage === 'lycée' && p.age === 17 ? 'Le certificat de fin de cycle' : null;
  if (n) { p.flags['exam' + p.age] = 1; queue('exam_prep', { n }); }
})(examHook);

/* ---------- Le catalogue galactique ---------- */
(() => {
  const X = (k, n, p, o) => A(k, n, p, Object.assign({ uni: 'space', from: 99999 }, o || {}));
  const SP = [
    X('home', 'Capsule de 9 m² dans une tour de Lyrae', [40000, 90000], { rent: .06 }), X('home', 'Appartement avec vue sur les anneaux', [180000, 420000], { rent: .05 }), X('home', 'Module d\'habitation sur une station orbitale', [120000, 300000], { rent: .05 }),
    X('home', 'Maison troglodyte climatisée à Kessar', [60000, 150000], { rent: .04 }), X('home', 'Cabane flottante sur les lagons de Thalassa', [150000, 380000], { rent: .06 }), X('home', 'Loft dans une ancienne galerie de mine à Brume-Noire', [70000, 160000], { rent: .04 }),
    X('home', 'Villa sous dôme avec jardin terraformé', [900000, 2500000], { rent: .04 }), X('home', 'Penthouse au sommet d\'une tour d\'Aurélia', [2500000, 8000000], { rent: .04 }), X('home', 'Palais d\'un ancien gouverneur', [20000000, 60000000], { rent: .02 }),
    X('land', 'Parcelle de désert à Kessar (titre de propriété douteux)', [5000, 20000]), X('land', 'Ferme hydroponique', [200000, 600000], { rent: .06 }), X('land', 'Récif à perles sur Thalassa', [400000, 1200000], { rent: .07 }),
    X('land', 'Concession minière sur un astéroïde', [800000, 3000000], { rent: .08 }), X('land', 'Petite lune privée', [30000000, 90000000], { rent: .02 }),
    X('car', 'Hoverboard d\'occasion', [300, 1200]), X('car', 'Monocycle gyroscopique', [800, 2500]), X('car', 'Lézard de selle de Kessar', [2000, 8000], { animal: 1 }), X('car', 'Glisseur urbain', [9000, 22000]),
    X('car', 'Speeder des sables', [15000, 45000]), X('car', 'Taxi volant reconditionné', [25000, 60000], { rent: .08 }), X('car', 'Aéroglisseur familial', [30000, 70000]), X('car', 'Bolide de course antigravité', [250000, 900000]), X('car', 'Limousine blindée d\'Aurélia', [1200000, 3000000]),
    X('boat', 'Barque à voile solaire', [3000, 9000]), X('boat', 'Sous-marin de poche pour les récifs', [600000, 1500000]), X('boat', 'Yacht flottant de Thalassa', [2500000, 7000000], { rent: .05 }), X('boat', 'Cité-bateau privée', [60000000, 150000000], { rent: .03 }),
    X('air', 'Navette de seconde main (rouille comprise)', [40000, 120000]), X('air', 'Cargo léger', [400000, 1200000], { rent: .08 }), X('air', 'Intercepteur de course', [1500000, 4000000]), X('air', 'Croiseur de plaisance avec piscine', [25000000, 80000000], { rent: .03 }),
    X('lux', 'Montre holographique', [800, 3000], { g: .02, v: .1 }), X('lux', 'Fragment de météorite rare', [5000, 20000], { g: .05, v: .2 }), X('lux', 'Perle noire des récifs de Thalassa', [20000, 80000], { g: .05, v: .1 }),
    X('lux', 'Robot majordome de collection', [60000, 200000], { g: -.05, v: .1 }), X('lux', 'Toile d\'un grand peintre d\'Aurélia', [300000, 3000000], { g: .05, v: .3 }), X('lux', 'Couronne d\'un ancien gouverneur', [2000000, 8000000], { g: .04, v: .15 }),
    X('biz', 'Stand de nouilles orbitales', [20000, 60000], { margin: .2 }), X('biz', 'Cantina du port spatial', [150000, 400000], { margin: .15 }), X('biz', 'Atelier de réparation de droïdes', [90000, 250000], { margin: .15 }),
    X('biz', 'Salle de jeux holographiques', [200000, 600000], { margin: .14 }), X('biz', 'Compagnie de taxis volants', [1500000, 4000000], { margin: .1 }), X('biz', 'Chantier naval spatial', [20000000, 60000000], { margin: .08 }),
    X('place', 'Livret d\'épargne galactique', null, { g: .02, v: 0 }), X('place', 'Actions de la Bourse d\'Aurélia', null, { g: .06, v: .18 }), X('place', 'Lingots de métal stellaire', null, { g: .03, v: .12 }),
    X('place', 'Obligations du Sénat galactique', null, { g: .03, v: .03 }), X('place', 'Cryptocrédits', null, { g: .2, v: .7 }), X('place', 'Parts d\'une expédition minière', null, { g: .15, v: .6 })
  ];
  const n0 = ASSETS.length; SP.forEach((a, i) => { a.id = 'sp' + a.k + (n0 + i); ASSETS.push(a); });
})();
assetPool = (orig => function (k) { if (r45Sp()) return ASSETS.filter(a => a.k === k && a.uni === 'space'); return orig.apply(this, arguments); })(assetPool);
Object.defineProperty(ASSET_CATS.find(c => c[0] === 'air'), 1, { get: () => r45Sp() ? 'Vaisseaux spatiaux' : 'Aviation' });
/* dans la galaxie, les années des palmarès sont galactiques */
viewCareer = (orig => function () {
  const v = orig.apply(this, arguments); if (!r45Sp() || !v) return v;
  const fix = t => typeof t === 'string' ? t.replace(/\b(2[1-9]\d\d)\b/g, m => String(r39GY(+m))) : t;
  (v.secs || []).forEach(s => { s.h = fix(s.h); s.html = fix(s.html); (s.items || []).forEach(it => { it.n = fix(it.n); it.d = fix(it.d); }); });
  return v;
})(viewCareer);

/* ---------- Les griffons, seulement dans le monde magique ---------- */
const R45_MGEV = /^r(31|32|40)_/;
const r45Mg = fn => function () { R40_CTX++; try { return fn.apply(this, arguments); } finally { R40_CTX--; } };
evText = (orig => q => q && S && S.uni === 'magie' && R45_MGEV.test(q.id) ? r45Mg(orig)(q) : orig(q))(evText);
evChoices = (orig => q => q && S && S.uni === 'magie' && R45_MGEV.test(q.id) ? r45Mg(orig)(q) : orig(q))(evChoices);
resolve = (orig => i => { const q = S && S.queue && S.queue[0]; return q && S.uni === 'magie' && R45_MGEV.test(q.id) ? r45Mg(orig)(i) : orig(i); })(resolve);
const r45MgMenu = L => (L || []).map(it => Object.assign({}, it, it.run ? { run: r45Mg(it.run) } : {}, it.menu ? { menu: r45Mg(() => r45MgMenu(it.menu())) } : {}));
['r31_magie', 'r40_banque'].forEach(id => { const a = ACTIVITIES.find(x => x.id === id); if (!a) return;
  if (typeof a.d === 'function') a.d = r45Mg(a.d);
  if (a.menu) { const m = a.menu; a.menu = r45Mg(function () { return r45MgMenu(m.apply(this, arguments)); }); }
  if (a.run) a.run = r45Mg(a.run); });
viewCareer = (orig => function () { const p = S.p; return S.uni === 'magie' && p && (p.job && /^mg_/.test(p.job.id) || p.mage && p.mage.voie) ? r45Mg(orig).apply(this, arguments) : orig.apply(this, arguments); })(viewCareer);

/* ---------- Les onglets d'univers ne sont jamais vides ---------- */
r43Info = (orig => function () {
  const p = S.p; if (!p) return orig.apply(this, arguments);
  if (S.uni === 'hero') {
    const h = r29H(), E = UNI_ERAS.hero[r37Era() - 1];
    const pw = h && h.pw.length ? r29Pw() : p.age < 13 && p.flags.r37pow ? 'Pas encore éveillé' : 'Aucun pour l\'instant';
    const side = !h || !h.side ? '—' : h.side === 'hero' ? G('Héros', 'Héroïne') : h.side === 'vilain' ? G('Vilain', 'Vilaine') : h.side === 'retraite' ? G('Retraité', 'Retraitée') : 'Civil';
    return `<div class="card kv">${kv('Ère', esc(E ? E.n : ''))}${kv('Pouvoirs', esc(pw))}${kv('Camp', esc(side))}${h && h.alias ? kv('Nom de code', esc(h.alias)) : ''}${h && h.league ? kv('Ligue', esc(h.league)) : ''}${h ? barKV(`Renommée (${h.ren})`, h.ren, '--good') : ''}</div>`;
  }
  if (S.uni === 'magie') {
    const m = r31M(), st = m ? (m.an <= 7 && !m.diplo ? `${m.an}e année à l'Académie` : G('Sorcier', 'Sorcière')) : p.flags.r40sd === 'sd' ? 'Sans-Don' : p.age < 11 ? 'En attente de ta lettre' : 'Pas de lettre (pour l\'instant)';
    R40_CTX++; let bank = ''; try { const b = p.r40; if (b && (b.c || b.d)) bank = kv('Coffre chez les korrigans', `<span class="num">${fmt(b.c || 0)}</span>`); } finally { R40_CTX--; }
    return `<div class="card kv">${kv('Statut', esc(st))}${m && m.maison ? kv('Maison', esc(R31_MAISONS[m.maison][0])) : ''}${m && m.voie ? kv('Ta voie', esc(r31VoieT())) : ''}${bank}</div>`;
  }
  if (S.uni === 'fantasy') {
    const f = r35F(); if (!f) return orig.apply(this, arguments);
    const R = R35_RACES[f.race];
    return `<div class="card kv">${kv('Peuple', esc(p.gender === 'F' ? R[1] : R[0]))}${kv('Terre natale', esc(cap1(R[3])))}${kv('Ta voie', esc(f.path ? r35T() : p.age < 14 ? 'Trop jeune pour choisir' : 'Aucune pour l\'instant'))}${barKV(`Réputation (${f.rep})`, f.rep, '--good')}</div>`;
  }
  return orig.apply(this, arguments);
})(r43Info);

/* ---------- Plus de scènes de vie, et moins de redites ---------- */
R34_VIE.lyon.push('Lyrae : un concert géant entre deux tours. Le son rebondit sur trois kilomètres de verre. Tu n\'entends plus rien pendant deux jours.', 'Lyrae : le métro aérien est tombé en panne entre deux tours. Trois heures au-dessus du vide, avec quarante inconnus et un chien.', 'Lyrae : les publicités holographiques de ton quartier ont changé de langue pendant la nuit. Personne ne sait laquelle.', 'Lyrae : on a ouvert un parc au trois-centième étage. Un vrai arbre. Il y a une file d\'attente pour le toucher.');
R34_VIE.kessar.push('Kessar : la nuit, le désert chante. Les anciens disent que ce sont les morts. Les savants disent que c\'est le sable. Personne ne dort.', 'Kessar : une caravane de ferrailleurs s\'installe devant chez toi. Elle repart avec ta boîte aux lettres.', 'Kessar : canicule record. Même les lézards ont demandé à entrer.', 'Kessar : la course de speeders illégale passe dans ta rue à minuit. Tes voisins parient sur le gagnant depuis leurs fenêtres.');
R34_VIE.thalassa.push('Thalassa : un banc de méduses lumineuses entoure la cité. Toute la ville éteint ses lumières pour les regarder.', 'Thalassa : un poisson de neuf mètres s\'est échoué sur le quai. Personne ne sait si c\'est un festin ou un mauvais présage.', 'Thalassa : les plongeurs de perles font grève. Le prix des bijoux double en une journée.', 'Thalassa : la cité voisine s\'est amarrée à la vôtre pour la fête des marées. Trois jours de musique sur l\'eau.');
R34_VIE.brume.push('Brume-Noire : un éboulement dans les galeries du nord. Toute la ville descend aider. On remonte tout le monde. On boit jusqu\'au matin.', 'Brume-Noire : les lampes publiques s\'éteignent une heure par jour pour économiser. Les gens se tiennent la main dans le noir.', 'Brume-Noire : un mineur a trouvé un cristal qui chante. Le gouvernement l\'a confisqué en vingt minutes.', 'Brume-Noire : la brume est si épaisse aujourd\'hui que tu as salué un lampadaire. Il ne t\'a pas répondu.');
R34_VIE.aurelia.push('Aurélia : la parade de la flotte passe au-dessus de la ville. Le ciel est noir de vaisseaux pendant une heure.', 'Aurélia : un nouveau décret impose de saluer les statues officielles. Tu en salues quarante pour aller au travail.', 'Aurélia : le grand marché aux épices ouvre ses portes. Tu reviens avec des épices dont tu ignores le nom, et un mal de tête.', 'Aurélia : un orateur crie sur la grand-place que la fin est proche. Il le crie depuis vingt ans. Il a ses fans.');
EV.r34_planete.init = () => ({ i: pickFreshIdx(R34_VIE[S.p.sp.pl].length, 'r34' + S.p.sp.pl) });
EV.r43_vie.init = () => ({ i: pickFreshIdx(R43_VIE.length, 'r43vie') });
EV.r35_taverne.init = () => ({ k: pickFresh(['bagarre', 'barde', 'pari', 'mystere'], 'r35tav', 2) });
