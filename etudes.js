/* ===== GALÈRE v5.35 — études & voyages : examens interactifs (bac, code, partiels), vie étudiante, voyages à étapes, Erasmus, Grand Tour, tour du monde ===== */
/* Les examens réutilisent l'écran des mini-jeux (minijeux.js). C'est toi qui réponds, sans aide : l'intellect du perso n'y change rien. */

/* ---------- Banque de questions ---------- */
const QZ = (q, a, w) => ({ q, a, w });
const QUIZ_G = [
  QZ('Quelle est la capitale de l\'Australie ?', 'Canberra', ['Sydney', 'Melbourne', 'Perth']),
  QZ('En quelle année a eu lieu la prise de la Bastille ?', '1789', ['1792', '1776', '1815']),
  QZ('Combien de côtés a un hexagone ?', '6', ['5', '7', '8']),
  QZ('Qui a écrit « Les Misérables » ?', 'Victor Hugo', ['Émile Zola', 'Gustave Flaubert', 'Alexandre Dumas']),
  QZ('Quel est le plus long fleuve de France ?', 'La Loire', ['La Seine', 'Le Rhône', 'La Garonne']),
  QZ('Quelle planète est surnommée la planète rouge ?', 'Mars', ['Vénus', 'Jupiter', 'Mercure']),
  QZ('Combien font 7 × 8 ?', '56', ['54', '48', '64']),
  QZ('Quel est le symbole chimique de l\'or ?', 'Au', ['Or', 'Ag', 'Go']),
  QZ('Qui a peint « La Joconde » ?', 'Léonard de Vinci', ['Michel-Ange', 'Raphaël', 'Botticelli']),
  QZ('Quel océan borde la côte ouest de la France ?', 'L\'Atlantique', ['Le Pacifique', 'L\'océan Indien', 'L\'Arctique']),
  QZ('En quelle année a commencé la Première Guerre mondiale ?', '1914', ['1912', '1918', '1939']),
  QZ('Combien y a-t-il de continents habituellement comptés en France ?', '5', ['4', '6', '7']),
  QZ('Quel est le participe passé du verbe « résoudre » ?', 'Résolu', ['Résout', 'Résoudu', 'Résolvé']),
  QZ('Quelle est la racine carrée de 81 ?', '9', ['8', '7', '18']),
  QZ('Qui était le premier empereur des Français ?', 'Napoléon Ier', ['Louis XIV', 'Charlemagne', 'Napoléon III']),
  QZ('Quel gaz les plantes absorbent-elles pour la photosynthèse ?', 'Le dioxyde de carbone', ['L\'oxygène', 'L\'azote', 'L\'hélium']),
  QZ('Dans quelle ville se trouve le Colisée ?', 'Rome', ['Athènes', 'Naples', 'Istanbul']),
  QZ('Combien de joueurs compte une équipe de football sur le terrain ?', '11', ['10', '12', '9']),
  QZ('Quel est le plus grand océan du monde ?', 'Le Pacifique', ['L\'Atlantique', 'L\'océan Indien', 'L\'Arctique']),
  QZ('Qui a écrit « Le Petit Prince » ?', 'Antoine de Saint-Exupéry', ['Jules Verne', 'Albert Camus', 'Marcel Pagnol']),
  QZ('Quel est l\'organe qui pompe le sang ?', 'Le cœur', ['Le foie', 'Les poumons', 'Les reins']),
  QZ('À combien de degrés l\'eau bout-elle au niveau de la mer ?', '100 °C', ['90 °C', '120 °C', '80 °C']),
  QZ('Quelle est la capitale du Canada ?', 'Ottawa', ['Toronto', 'Montréal', 'Vancouver']),
  QZ('Combien de minutes y a-t-il dans 3 heures ?', '180', ['160', '200', '120']),
  QZ('Qui a formulé la théorie de la relativité ?', 'Albert Einstein', ['Isaac Newton', 'Marie Curie', 'Galilée']),
  QZ('Quel roi de France était surnommé le Roi-Soleil ?', 'Louis XIV', ['Louis XVI', 'François Ier', 'Henri IV']),
  QZ('Quelle est la monnaie du Japon ?', 'Le yen', ['Le yuan', 'Le won', 'Le baht']),
  QZ('Combien de pattes a une araignée ?', '8', ['6', '10', '12']),
  QZ('Quel pays a la forme d\'une botte ?', 'L\'Italie', ['La Grèce', 'Le Portugal', 'La Croatie']),
  QZ('Quel est le plus haut sommet des Alpes ?', 'Le mont Blanc', ['Le Cervin', 'Le mont Rose', 'La Meije']),
  QZ('Combien font 15 % de 200 ?', '30', ['15', '20', '35']),
  QZ('Quelle langue parle-t-on principalement au Brésil ?', 'Le portugais', ['L\'espagnol', 'Le brésilien', 'L\'italien']),
  QZ('Qui a découvert la pénicilline ?', 'Alexander Fleming', ['Louis Pasteur', 'Robert Koch', 'Claude Bernard']),
  QZ('Quel est le pluriel de « cheval » ?', 'Chevaux', ['Chevals', 'Chevaus', 'Chevails']),
  QZ('En quelle année l\'homme a-t-il marché sur la Lune pour la première fois ?', '1969', ['1965', '1972', '1957']),
  QZ('Quel est le plus petit nombre premier ?', '2', ['1', '3', '0']),
  QZ('Quelle mer sépare l\'Europe de l\'Afrique ?', 'La Méditerranée', ['La mer Noire', 'La mer Rouge', 'La Baltique']),
  QZ('Qui a composé « La Flûte enchantée » ?', 'Mozart', ['Beethoven', 'Bach', 'Vivaldi']),
  QZ('Quel est l\'animal terrestre le plus rapide ?', 'Le guépard', ['Le lion', 'L\'antilope', 'Le lévrier']),
  QZ('Combien de départements compte la France métropolitaine ?', '96', ['95', '101', '100']),
  QZ('Quel est l\'auteur des « Fables » avec le Corbeau et le Renard ?', 'Jean de La Fontaine', ['Molière', 'Charles Perrault', 'Racine']),
  QZ('Quelle est la formule chimique de l\'eau ?', 'H₂O', ['CO₂', 'O₂H', 'H₂O₂']),
  QZ('Dans quel pays se trouvent les pyramides de Gizeh ?', 'L\'Égypte', ['Le Mexique', 'Le Soudan', 'La Jordanie']),
  QZ('Combien de secondes dans une minute ?', '60', ['100', '30', '90']),
  QZ('Quel est le contraire de « prolixe » ?', 'Concis', ['Bavard', 'Prolifique', 'Confus']),
  QZ('Quelle est la capitale de l\'Espagne ?', 'Madrid', ['Barcelone', 'Séville', 'Valence']),
  QZ('Qui a écrit « Roméo et Juliette » ?', 'William Shakespeare', ['Molière', 'Goethe', 'Dante']),
  QZ('Quel métal est liquide à température ambiante ?', 'Le mercure', ['Le plomb', 'L\'étain', 'Le zinc']),
  QZ('Combien d\'années dans un siècle ?', '100', ['1 000', '10', '50']),
  QZ('Quelle ville est surnommée la Ville lumière ?', 'Paris', ['Lyon', 'New York', 'Las Vegas']),
  QZ('Quel est l\'angle d\'un triangle équilatéral ?', '60°', ['90°', '45°', '30°']),
  QZ('Quel fleuve traverse Londres ?', 'La Tamise', ['La Seine', 'Le Danube', 'Le Rhin']),
  QZ('Qui a été la première femme à recevoir un prix Nobel ?', 'Marie Curie', ['Simone Veil', 'Rosalind Franklin', 'Ada Lovelace']),
  QZ('Combien de cordes a une guitare classique ?', '6', ['4', '5', '7']),
  QZ('Quel est le plus grand désert chaud du monde ?', 'Le Sahara', ['Le désert de Gobi', 'Le Kalahari', 'L\'Atacama']),
  QZ('Quelle est la capitale de la Belgique ?', 'Bruxelles', ['Anvers', 'Liège', 'Bruges']),
  QZ('Quel est le résultat de 2 puissance 10 ?', '1 024', ['1 000', '512', '2 048']),
  QZ('Qui a peint « Les Nymphéas » ?', 'Claude Monet', ['Édouard Manet', 'Paul Cézanne', 'Auguste Renoir']),
  QZ('Quelle est la plus grande planète du système solaire ?', 'Jupiter', ['Saturne', 'Neptune', 'La Terre']),
  QZ('Quel mot est un adverbe ?', 'Rapidement', ['Rapide', 'Rapidité', 'Rapider'])
];
const QUIZ_CODE = [
  QZ('Au feu orange fixe, tu dois :', 'T\'arrêter, sauf si c\'est dangereux', ['Accélérer pour passer', 'Passer si personne ne vient', 'Klaxonner']),
  QZ('Vitesse maximale en agglomération (sauf indication) :', '50 km/h', ['30 km/h', '70 km/h', '60 km/h']),
  QZ('Sur autoroute par temps sec, la vitesse maximale est de :', '130 km/h', ['110 km/h', '120 km/h', '150 km/h']),
  QZ('Un panneau triangulaire à bord rouge signale :', 'Un danger', ['Une interdiction', 'Une obligation', 'Une indication']),
  QZ('Le panneau STOP impose :', 'Un arrêt complet', ['De ralentir', 'De céder le passage sans s\'arrêter', 'De klaxonner']),
  QZ('À une intersection sans signalisation, la priorité est :', 'À droite', ['À gauche', 'Au plus gros véhicule', 'Au plus rapide']),
  QZ('Un panneau rond à fond bleu indique :', 'Une obligation', ['Une interdiction', 'Un danger', 'Un parking']),
  QZ('Une ligne blanche continue :', 'Ne doit pas être franchie', ['Peut être franchie pour doubler', 'Indique une piste cyclable', 'Peut être chevauchée']),
  QZ('Dans un rond-point signalé « cédez le passage », la priorité est à :', 'Ceux qui sont déjà dans l\'anneau', ['Ceux qui entrent', 'Ceux qui viennent de droite', 'Personne']),
  QZ('Les feux de croisement servent :', 'La nuit, pour ne pas éblouir', ['Uniquement sur autoroute', 'Quand il fait beau', 'À signaler un dépassement']),
  QZ('Pour un jeune conducteur, la vitesse sur autoroute est limitée à :', '110 km/h', ['130 km/h', '90 km/h', '100 km/h']),
  QZ('Le taux d\'alcool maximal autorisé pour un conducteur confirmé est de :', '0,5 g/L de sang', ['0,8 g/L', '0,2 g/L', '1 g/L']),
  QZ('Avant de changer de file, il faut :', 'Regarder les rétroviseurs et clignoter', ['Accélérer fort', 'Klaxonner', 'Freiner brusquement']),
  QZ('Un panneau rond à bord rouge indique :', 'Une interdiction', ['Une obligation', 'Une direction', 'Un danger']),
  QZ('Sur route mouillée, la distance de freinage :', 'Augmente', ['Diminue', 'Ne change pas', 'Dépend de la couleur de la voiture']),
  QZ('Les feux de détresse s\'utilisent :', 'En cas d\'arrêt d\'urgence ou de danger', ['Pour se garer en double file', 'Pour dire merci', 'Quand il pleut un peu'])
];
const qShuffle = a => a.slice().sort(() => R() - .5);
function quizPick(bank, n) { return qShuffle(bank).slice(0, n).map(x => ({ q: x.q, a: x.a, o: qShuffle([x.a, ...x.w]) })); }

/* ---------- L'écran d'examen ---------- */
function mgQuiz(title, sub, qs, end) {
  const st = { i: 0, ok: 0, lock: false };
  const paint = () => {
    const Q = qs[st.i];
    const box = mgOpen(`<h2>${esc(title)}</h2><div class="sub">${esc(sub)}</div>
      <div class="lbl">Question ${st.i + 1} sur ${qs.length} · ${st.ok} bonne${st.ok > 1 ? 's' : ''} réponse${st.ok > 1 ? 's' : ''}</div><div class="meter"><b style="width:${Math.round(st.i / qs.length * 100)}%"></b></div>
      <div class="big" style="font-size:20px;text-align:left;line-height:1.3">${esc(Q.q)}</div>
      <div class="btns" style="grid-template-columns:1fr">${Q.o.map((o, i) => `<button class="b" data-i="${i}" style="text-align:left">${esc(o)}</button>`).join('')}</div>`);
    box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      if (st.lock) return; st.lock = true;
      const pickd = Q.o[+b.dataset.i], good = pickd === Q.a; if (good) st.ok++;
      box.querySelectorAll('[data-i]').forEach(x => { const t = Q.o[+x.dataset.i]; if (t === Q.a) x.classList.add('g'); else if (x === b) { x.style.background = '#e5484d'; x.style.color = '#fff'; } });
      setTimeout(() => { st.lock = false; st.i++; if (st.i >= qs.length) end(st.ok, qs.length); else paint(); }, good ? 550 : 1100);
    });
  };
  paint();
}

/* ---------- Le bac interactif ---------- */
bacExam = () => queue('exam_bac');
function bacRun(bonus) {
  const p = S.p; if (!p.school) return;
  p.school.grades = clamp(p.school.grades + bonus);
  /* reprise exacte de l'ancien calcul (engine2.js) */
  const sc = p.school, s = sc.grades * 0.6 + p.st.smarts * 0.4 + rnd(-12, 12) + (hid('disc') - 50) / 10;
  p.flags.bac = s; p.school = null;
  if (s >= 46) { p.degree = 'bac'; const m = s > 80 ? ' mention très bien' : s > 70 ? ' mention bien' : s > 60 ? ' mention assez bien' : ''; fx({ happy: 15 }); queue('after_bac'); return [`BAC OBTENU${m.toUpperCase()}. ${yearNow() < 1960 ? `Tu fais partie des rares ${G('bacheliers', 'bachelières')} de ta génération.` : 'Tu as hurlé devant le tableau d\'affichage.'}`, 'big']; }
  fx({ happy: -15 }); queue('after_bac'); return ['Bac raté. Tu as cherché ton nom trois fois. Il n\'y était pas.', 'b'];
}
ev({ id: 'exam_bac', title: 'Le jour du bac', keep: true,
  t: () => `${yearNow() >= 1990 ? 'Salle d\'examen, odeur de stress et de surligneur. Le sujet est retourné sur ta table.' : 'Grande salle, plumes qui grattent, surveillant qui fait les cent pas.'} Tu passes les épreuves toi-même, ou tu laisses ta moyenne de l'année décider ?`,
  c: [
    ['Passer les épreuves (8 questions)', () => { setTimeout(() => mgQuiz(yearNow() < 1960 ? 'Le baccalauréat' : S.uni === 'space' ? 'Le certificat de fin de cycle' : 'Le bac', 'Culture générale, français, maths, histoire. Concentre-toi.', quizPick(QUIZ_G, 8), (ok, n) => mgFinish(() => { const r = bacRun((ok - 4) * 7); return [`${ok}/${n} bonnes réponses aux épreuves. ${r[0]}`, r[1]]; }, 'Diplôme')), 0); return ['', 'q']; }],
    ['Laisser ta moyenne décider', () => bacRun(0)]
  ] });

/* ---------- Permis : le code ---------- */
function codeQuiz() {
  if (lim('permis_q', 1)) return ['Un seul passage par an, l\'inspecteur a d\'autres candidats.', 'x'];
  const c = Math.round(800 * C().cost); const e = pay(c); if (e) return [e, 'x'];
  setTimeout(() => mgQuiz('Le code de la route', 'Il faut au moins 5 bonnes réponses sur 6.', quizPick(QUIZ_CODE, 6), (ok, n) => mgFinish(() => {
    if (ok < 5) { fx({ happy: -6 }); return [`Code raté : ${ok}/${n}. Il en fallait 5. L'auto-école te propose « quelques heures de plus ».`, 'b']; }
    if (chance(.7)) { S.p.flags.permis = 1; fx({ happy: 10 }); return [`Code réussi (${ok}/${n}), puis conduite : PERMIS OBTENU ! L'inspecteur a juste noté que tu tiens le volant comme une baguette.`, 'big']; }
    fx({ happy: -5 }); return [`Code réussi (${ok}/${n}), mais recalé${G('', 'e')} à la conduite : tu as calé trois fois dans une côte, sous les klaxons.`, 'b'];
  }, 'Permis')), 0);
  return ['', 'q'];
}

/* ---------- Vie étudiante ---------- */
const inSup = () => S.p.school && S.p.school.stage === 'sup';
const SPES = { fac: ['Droit', 'Psycho', 'Histoire', 'Biologie', 'Lettres', 'Économie', 'Informatique', 'Sociologie'], master: ['Finance', 'Marketing', 'Recherche', 'Ressources humaines', 'Data'], commerce: ['Finance', 'Marketing', 'Luxe', 'Entrepreneuriat'], medecine: ['Chirurgie', 'Pédiatrie', 'Psychiatrie', 'Médecine générale', 'Dermatologie'] };
const COLOCS = { fetard: ['Le fêtard', 'Soirées tous les soirs, frigo vide, ambiance garantie'], maniaque: ['La maniaque du ménage', 'Planning des tâches plastifié, post-it partout'], fantome: ['Le fantôme', 'Tu ne l\'as jamais vu. Sa vaisselle, si'], couple: ['Le couple fusionnel', 'Ils s\'aiment fort. Les murs sont fins'] };
function etuActs() {
  const p = S.p, y = yearNow(), sc = p.school, L = [];
  if (!inSup() || p.abroad) return L;
  L.push({ n: 'Passer les partiels (quiz)', d: '6 questions : ta moyenne en dépend', ic: 'book', run: () => {
    if (lim('partiels', 1)) return ['Une session de partiels par an. Heureusement.', 'x'];
    setTimeout(() => mgQuiz('Les partiels', `${cap1(supName(sc.kind))} · amphi glacial, trois heures, interdiction de parler.`, quizPick(QUIZ_G, 6), (ok, n) => mgFinish(() => { const d = (ok - 3) * 6; if (S.p.school) S.p.school.grades = clamp(S.p.school.grades + d); return [`Partiels : ${ok}/${n}. ${ok >= 5 ? 'Tu cartonnes. Tes camarades te demandent tes fiches.' : ok >= 3 ? 'Ça passe, sans briller.' : 'Catastrophe. Tu envisages une reconversion dans l\'élevage de chèvres.'}`, ok >= 4 ? 'g' : ok >= 3 ? 'n' : 'b']; }, 'Études')), 0);
    return ['', 'q'];
  } });
  L.push({ n: y >= 1960 ? 'Soirée étudiante' : 'Banquet d\'étudiants', d: 'Bonheur ++, moyenne −, dignité −−', ic: 'spark', run: () => {
    if (lim('soiree_etu', 2)) return ['Ton foie demande un week-end de repos.', 'x'];
    sc.grades = clamp(sc.grades - rnd(2, 5)); fx({ happy: rnd(6, 12), health: -rnd(1, 4) });
    if (chance(.15)) { const g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'); if (!partner()) { const n = npc(g, p.age - 2, p.age + 2); addRel({ type: 'lover', gender: g, first: n.first, last: n.last, age: n.age, rel: rnd(50, 70) }); p.lovers++; return [`Soirée mémorable : tu finis la nuit à parler avec ${n.first} jusqu'à l'aube. Vous sortez ensemble.`, 'big']; } }
    return [pick(y >= 1990 ? ['Soirée « années 80 » : tu t\'es réveillé·e dans la baignoire de quelqu\'un que tu ne connais pas.', 'Beer-pong, karaoké, et une vidéo de toi qui tourne déjà sur le groupe de la promo.', 'Tu as dansé sur la table. La table n\'a pas survécu.'] : ['Chants paillards jusqu\'à l\'aube et retour en cours avec une cravate sur la tête.', 'Tu as fini la nuit dans la fontaine de la place. En pleine forme, à part le rhume.']), 'g'];
  } });
  if (!p.coloc) L.push({ n: 'Trouver une coloc', d: 'Loyer ÷ 2, galères × 2', ic: 'home', menu: () => Object.entries(COLOCS).map(([k, [n, d]]) => ({ n, d, run: () => { p.coloc = { k, n: npc(k === 'maniaque' ? 'F' : k === 'couple' ? null : 'M', p.age - 2, p.age + 3).first }; return [`Tu emménages en coloc avec ${p.coloc.n}, ${lc1(n)}. ${d}.`, 'n']; } })) });
  else L.push({ n: `Quitter la coloc (${p.coloc.n})`, ic: 'home', danger: 1, run: () => { const n = p.coloc.n; p.coloc = null; return [`Tu quittes la coloc. ${n} garde ta casserole préférée en otage.`, 'n']; } });
  if (!sc.asso) L.push({ n: y >= 1950 ? 'Rejoindre le BDE ou une asso' : 'Rejoindre une société d\'étudiants', d: 'Réseau +, temps libre −', ic: 'users', run: () => { sc.asso = pick(y >= 1950 ? ['le BDE', 'l\'asso de théâtre', 'le club d\'œnologie', 'l\'asso humanitaire', 'le club e-sport'] : ['la société de débats', 'la fanfare', 'le cercle de poésie']); fx({ happy: 5 }); hidAdd('charm', 2); return [`Tu rejoins ${sc.asso}. Tu as maintenant des réunions le mardi soir et un sweat moche.`, 'g']; } });
  if (y >= 1968) L.push({ n: 'Bloquer la fac', d: 'Pour une cause, ou pour sécher', ic: 'flag', danger: 1, run: () => { if (lim('blocus', 1)) return ['Le mouvement s\'essouffle.', 'x']; sc.grades = clamp(sc.grades - 4); fx({ happy: 6 }); if (chance(.2)) { heat(4); return ['Tu bloques l\'amphi avec des tables. Les CRS débarquent à 6 h. Garde à vue, puis libération. Tu es une légende de la promo.', 'n']; } return [`Assemblée générale, banderoles, chaises empilées devant l'entrée. ${pick(['Vous obtenez un nouveau distributeur de café. Victoire historique.', 'Le président de la fac cède sur rien du tout. Mais quelle ambiance.'])}`, 'n']; } });
  if (!sc.spe && SPES[sc.kind] && (sc.left || 0) <= Math.max(1, SUP[sc.kind].yrs - 1)) L.push({ n: 'Choisir ta spécialité', ic: 'star', menu: () => SPES[sc.kind].map(s => ({ n: s, run: () => { sc.spe = s; fx({ smarts: 2 }); return [`Spécialité choisie : ${lc1(s)}. Tu sais enfin quoi répondre aux tantes au repas de Noël.`, 'g']; } })) });
  if (y >= 1987 && !sc.eras && (sc.left || 0) >= 1) L.push({ n: 'Partir en Erasmus', d: 'Un an à l\'étranger, une langue, des souvenirs', ic: 'plane', menu: () => ERASMUS.map(([city, cc, lang]) => ({ n: city, d: LANG_NAME[lang] ? cap1(LANG_NAME[lang]) : '', run: () => { sc.eras = city; return abroadStart({ k: 'erasmus', place: city, cc, lang, cost: 2500 }); } })) });
  return L;
}
const hidAdd = (k, n) => { const p = S.p; if (p.hid && p.hid[k] != null) p.hid[k] = clamp(p.hid[k] + n); };
const ERASMUS = [['Barcelone', 'ES', 'es'], ['Berlin', 'DE', 'de'], ['Dublin', 'IE', 'en'], ['Rome', 'IT', 'it'], ['Lisbonne', 'PT', 'pt'], ['Cracovie', 'PL', 'pl'], ['Stockholm', 'SE', 'sv'], ['Prague', 'CZ', 'cz']];

/* Événements de fac */
ev({ id: 'etu_bizut', a: [17, 26], w: 4, title: 'Le bizutage', if: s => inSup() && !s.p.school.biz && !s.p.abroad,
  init: s => { s.p.school.biz = 1; return {}; },
  t: () => yearNow() >= 1998 ? 'Week-end d\'intégration : les deuxièmes années t\'ont préparé un « petit parcours ». Le bizutage est interdit depuis 1998. Officiellement.' : 'Les anciens t\'attendent pour le bizutage : farine, œufs et chansons humiliantes au programme.',
  c: [
    ['Jouer le jeu à fond', () => { fx({ happy: 5, health: -3 }); hidAdd('charm', 2); return ['Tu as rampé dans la boue en chantant l\'hymne de la fac. Tu es adopté·e par toute la promo.', 'g']; }],
    ['Refuser poliment', () => { fx({ happy: -2 }); return ['Tu refuses. Quelques anciens te snobent pendant un mois. Puis tout le monde oublie.', 'n']; }],
    ['Dénoncer à la direction', () => { fx({ happy: -4 }); return ['La direction ouvre une enquête. Tu as gagné le respect de la direction, et la haine éternelle des anciens.', 'n']; }]
  ] });
ev({ id: 'etu_coloc', a: [17, 30], w: 3, title: 'La coloc', if: s => !!s.p.coloc,
  t: s => { const c = s.p.coloc; return ({ fetard: `${c.n} a invité quarante personnes un mardi soir. Tu as partiel demain matin.`, maniaque: `${c.n} a scotché un planning des tâches sur ton front pendant que tu dormais. « Juste pour que tu le voies. »`, fantome: `${c.n} n'a pas payé sa part de loyer depuis deux mois. Et tu ne l'as toujours jamais croisé·e.`, couple: `Le couple de ta coloc se dispute à 3 h du matin, puis se réconcilie. Bruyamment. Très bruyamment.` })[c.k]; },
  c: [
    ['Prendre sur toi', () => { fx({ happy: -4 }); return ['Bouchons d\'oreilles, sourire crispé. La vie en coloc, c\'est l\'école de la patience.', 'n']; }],
    ['Convoquer une réunion de coloc', s => { if (chance(.55)) { fx({ happy: 3 }); return ['Réunion au sommet autour de la table basse. Nouvelles règles votées à l\'unanimité. Elles tiendront une semaine.', 'g']; } return ['La réunion tourne au règlement de comptes. Quelqu\'un a parlé de la cuillère disparue de 2019.', 'b']; }],
    ['Te venger en douce', s => { if (chance(.5)) { fx({ happy: 5 }); return ['Sel dans le café, réveil caché qui sonne à 4 h. Justice est faite. Discrètement.', 'g']; } const n = s.p.coloc.n; s.p.coloc = null; return [`${n} t'a démasqué·e. Tu cherches une nouvelle coloc dans l'urgence.`, 'b']; }]
  ] });
ev({ id: 'etu_redac', a: [18, 30], w: 2, title: 'La fraude', if: s => inSup() && yearNow() >= 1950 && !s.p.abroad,
  t: () => yearNow() >= 2023 ? 'Ton mémoire est à rendre demain. Une IA pourrait l\'écrire en dix minutes. Ton prof utilise un détecteur… peut-être.' : yearNow() >= 2000 ? 'Ton mémoire est à rendre demain. Un site propose des mémoires « déjà écrits » contre un peu d\'argent.' : 'Ton mémoire est à rendre demain. Un étudiant de l\'an dernier te propose le sien, contre une caisse de bière.',
  c: [
    ['Nuit blanche, à l\'ancienne', s => { s.p.school.grades = clamp(s.p.school.grades + 4); fx({ health: -4, smarts: 1 }); return ['Six cafés, une nuit sans sommeil, un mémoire bancal mais à toi. Fierté.', 'g']; }],
    ['Tricher', s => { if (chance(.3)) { s.p.school.grades = clamp(s.p.school.grades - 25); fx({ happy: -10 }); return ['Détecté. Convocation en conseil de discipline, zéro et blâme. Tes parents l\'ont appris par recommandé.', 'b']; } s.p.school.grades = clamp(s.p.school.grades + 6); return ['Ça passe. Ton prof écrit « travail remarquable » en marge. Tu culpabilises trente secondes.', 'n']; }],
    ['Demander un délai', s => { if (chance(.5)) return ['Ton prof t\'accorde une semaine. Héros.', 'g']; s.p.school.grades = clamp(s.p.school.grades - 6); return ['« Non. » Tu rends un brouillon de quatre pages.', 'b']; }]
  ] });

/* ---------- Partir un an : Erasmus, Grand Tour, tour du monde, PVT ---------- */
const ABROAD = {
  erasmus: { n: 'Erasmus', end: 'Ton année Erasmus est finie.', evs: [
    c => `Ta coloc à ${c.place} compte six nationalités, zéro règle et une seule casserole. C'est l'auberge espagnole.`,
    c => `Soirée internationale à ${c.place} : tu as appris à dire « encore une bière » dans onze langues.`,
    c => `Le prof de ${c.place} ne parle que la langue locale. Tu comprends un mot sur dix. Le mot « examen ».`] },
  grandtour: { n: 'Grand Tour', end: 'Ton Grand Tour s\'achève.', evs: [
    c => 'À Venise, tu as dépensé une fortune en masques et en gondoles. Ton précepteur prend des notes pour ton père.',
    c => 'À Rome, tu as fait peindre ton portrait devant les ruines, l\'air pensif. Tu ne pensais à rien.',
    c => 'À Naples, tu as grimpé sur le Vésuve. Il fumait. Toi aussi, de peur.'] },
  tdm: { n: 'Tour du monde', end: 'Ton tour du monde est terminé.', evs: [
    c => 'Bangkok : un tuk-tuk t\'a « fait visiter » quatre boutiques de costumes avant le temple. Tu as acheté un costume.',
    c => 'Tu as dormi sur une plage en Australie. Un kangourou t\'a volé ton sandwich. C\'est ton meilleur souvenir.',
    c => 'Bus de nuit en Amérique du Sud, 22 heures de route, une poule sur tes genoux. Tu as grandi.'] },
  pvt: { n: 'PVT en Australie', end: 'Ton visa vacances-travail expire.', evs: [
    c => 'Tu ramasses des mangues dans une ferme du Queensland. Payé correctement, piqué par tout ce qui vit.',
    c => 'Serveur·se dans un bar de surfeurs : pourboires généreux, coups de soleil gratuits.',
    c => 'Tu as acheté un van pourri avec trois Allemands. Il a tenu 3 000 km. Puis il a pris feu.'] }
};
function abroadStart(o) {
  const p = S.p, c = Math.round((o.cost || 0) * crimeScale()); const e = pay(c); if (e) return [e, 'x'];
  if (o.quit && p.job) quitJob('job');
  p.abroad = { k: o.k, place: o.place, cc: o.cc, lang: o.lang, end: yearNow() + 1 };
  fx({ happy: 10 });
  return [({ erasmus: `Départ pour ${o.place} ! Valise trop lourde, adieux larmoyants, et une promesse de « revenir changé·e ».`, grandtour: 'Tu pars pour le Grand Tour : Paris, les Alpes, puis l\'Italie, avec un précepteur et trois malles. Toute jeune personne bien née se doit de l\'avoir fait.', tdm: 'Sac à dos, billet ouvert, carnet de voyage vierge. Tu pars faire le tour du monde.', pvt: 'Visa vacances-travail en poche, tu t\'envoles pour l\'Australie. Un an pour bosser, voyager et voir des araignées grosses comme ta main.' })[o.k], 'big'];
}
function etuYear() {
  const p = S.p, A = p.abroad, y = yearNow();
  if (A) {
    if (y < A.end) { queue('abroad_ev'); return; }
    const D = ABROAD[A.k]; p.abroad = null;
    let txt = D.end;
    if (A.lang && !p.langs.includes(A.lang)) { p.langs.push(A.lang); txt += ` Tu reviens en parlant ${LANG_NAME[A.lang] || 'une nouvelle langue'}${A.k === 'erasmus' ? ', avec un accent que tu garderas trois semaines pour frimer' : ''}.`; }
    if (A.k === 'grandtour') { fx({ smarts: 4 }); p.flags.grandTour = 1; txt += ' Tu as vu Rome, tu cites Virgile à table : tu es désormais un esprit cultivé, du moins en société.'; }
    if (A.k === 'tdm') { fx({ happy: 10, smarts: 2 }); txt += ' Tu as changé. Tu dis « quand j\'étais au Laos » toutes les cinq minutes.'; }
    if (A.k === 'pvt') { const m = Math.round(rnd(4000, 12000) * crimeScale()); fx({ money: m }); txt += ` Tu reviens bronzé·e avec ${fmt(m)} d'économies.`; }
    if (A.k === 'erasmus' && p.school) p.school.grades = clamp(p.school.grades + rnd(-8, 4));
    p.trips = (p.trips || 0) + 1;
    say(txt, 'g', 'Voyage');
  }
}
ev({ id: 'abroad_ev', title: 'Loin de chez toi', keep: true, if: s => !!s.p.abroad,
  init: s => ({ i: rnd(0, 2) }),
  t: (s, c) => { const A = S.p.abroad; return A ? ABROAD[A.k].evs[c.i](A) : 'Loin de chez toi.'; },
  c: [
    ['En profiter à fond', s => { fx({ happy: rnd(5, 10), health: -rnd(0, 4) }); return [pick(['Tu dis oui à tout. Ta mère reçoit des photos inquiétantes.', 'Meilleure année de ta vie, et tu le sais déjà.']), 'g']; }],
    ['Tomber amoureux·se sur place', s => { const A = s.p.abroad; if (!A || partner()) { fx({ happy: 3 }); return ['Un regard, un flirt… mais tu es déjà pris·e. Tu gardes ça pour tes souvenirs.', 'n']; } const p = s.p, g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'), n = npc(g, p.age - 3, p.age + 4, null, A.cc && COUNTRIES[A.cc] ? A.cc : null); addRel({ type: 'lover', gender: g, first: n.first, last: n.last, age: n.age, rel: rnd(60, 80), cit: n.cit }); p.lovers++; return [`Tu rencontres ${n.first}. Coup de foudre ${A.place ? 'à ' + A.place : 'au bout du monde'}. Reste à savoir ce que deviendra cette histoire au retour.`, 'big']; }],
    ['Rentrer plus tôt, le mal du pays', s => { const A = s.p.abroad; s.p.abroad = null; fx({ happy: -6 }); return ['Tu rentres avant la fin. Le saucisson te manquait trop. Personne ne t\'en veut, mais tout le monde en parle.', 'n']; }]
  ] });

/* ---------- Voyages à étapes ---------- */
const TRIP_STEPS = {
  old: [
    { t: d => `En route, la diligence casse un essieu en pleine forêt. La nuit tombe, on entend des loups.`, c: [['Marcher jusqu\'à l\'auberge la plus proche', () => { fx({ health: -3 }); return ['Trois lieues à pied dans la boue. L\'aubergiste te sert une soupe tiède et une facture brûlante.', 'n']; }], ['Attendre avec les autres voyageurs', () => { if (chance(.3)) { const m = Math.round(rnd(50, 200) * crimeScale()); fx({ money: -m }); return [`Des brigands surgissent à l'aube. Ils prennent ${fmt(m)} et ton chapeau.`, 'b']; } return ['Feu de camp, histoires de fantômes, un marchand qui joue du violon. Une nuit étrange et belle.', 'g']; }]] },
    { t: d => `À l'auberge, en chemin, on te propose de partager le lit avec un inconnu qui ronfle. C'est l'usage.`, c: [['Accepter', () => { fx({ health: -2 }); return ['Il ronfle, il gigote, il a des puces. Tu dors deux heures.', 'n']; }], ['Payer une chambre seule', () => { const m = Math.round(30 * crimeScale()); fx({ money: -m, happy: 3 }); return ['Une chambre rien qu\'à toi. Le luxe absolu. Les puces, elles, sont venues quand même.', 'g']; }]] },
    { t: d => `Sur place, un marchand te propose une « relique authentique » : un os de saint, garanti.`, c: [['L\'acheter', () => { fx({ money: -Math.round(80 * crimeScale()) }); return ['C\'est un os de poulet. Mais il porte peut-être bonheur.', 'n']; }], ['Négocier, puis refuser', () => ['Il te traite de mécréant. Tu repars avec ton argent et ta conscience.', 'n']]] },
    { t: d => `Une fièvre te cloue au lit en plein voyage. Le médecin local propose une saignée.`, c: [['Accepter la saignée', () => { fx({ health: -6 }); return ['Tu perds un litre de sang et toute ta bonne humeur. Tu guéris malgré lui.', 'b']; }], ['Te soigner à la tisane', () => { fx({ health: chance(.6) ? 2 : -5 }); return ['Thym, miel et repos. La nature fait son œuvre, plus ou moins.', 'n']; }]] }
  ],
  modern: [
    { t: d => `À l'arrivée, le chauffeur de taxi « n'a pas de compteur » et annonce un prix délirant.`, c: [['Payer, tu es fatigué·e', () => { fx({ money: -Math.round(80 * crimeScale()) }); return ['Tu as payé le triple. Il t\'a quand même fait un clin d\'œil.', 'n']; }], ['Négocier ferme', () => chance(.6) ? ['Tu divises le prix par trois. Il t\'appelle « mon ami » à la fin.', 'g'] : ['Il te dépose au milieu de nulle part. À deux kilomètres de l\'hôtel.', 'b']], ['Prendre les transports', () => ['Bus, métro, tram : tu arrives deux heures plus tard, mais tu connais déjà la ville.', 'g']]] },
    { t: d => `Ta valise n'est jamais arrivée. La compagnie « la cherche ».`, c: [['Acheter des vêtements sur place', () => { fx({ money: -Math.round(200 * crimeScale()), happy: 2 }); return ['Tu passes tes vacances habillé·e en local. Tu as un style fou, paraît-il.', 'n']; }], ['Porter les mêmes habits toute la semaine', () => { fx({ happy: -3 }); return ['Lavage dans le lavabo, séchage sur le balcon. Ta valise arrive le jour du départ.', 'b']; }]] },
    { t: d => `Un local sympa propose de te faire découvrir « le vrai coin, loin des touristes ».`, c: [['Le suivre', d => chance(.7) ? (fx({ happy: 8 }), ['Petit resto caché, fête de quartier, coucher de soleil secret. Le meilleur moment du voyage.', 'big']) : (fx({ money: -Math.round(150 * crimeScale()) }), ['Le « vrai coin », c\'était la boutique de son cousin. Tu repars avec un tapis.', 'b'])], ['Refuser, méfiance', () => ['Tu restes sur les sentiers battus. Photo devant le monument, comme tout le monde.', 'n']]] },
    { t: d => `Tu as goûté la spécialité de rue du coin. Ton estomac a des choses à te dire.`, c: [['Rester au lit', () => { fx({ health: -4 }); return ['Deux jours entre le lit et la salle de bain. Tu connais chaque fissure du plafond.', 'b']; }], ['Serrer les dents et visiter', () => { fx({ health: -6, happy: 3 }); return ['Tu as vu les plus beaux monuments en repérant les toilettes les plus proches.', 'n']; }]] },
    { t: d => `Coup de soleil monumental dès le deuxième jour. Tu ressembles à un homard qui a mal tourné.`, c: [['Crème et ombre', () => ['Tu passes la journée sous un parasol. Tu bronzes quand même, en rouge.', 'n']], ['Retourner à la plage, on est en vacances', () => { fx({ health: -4, happy: 2 }); return ['Tu pèles pendant un mois. Mais tu as vu le plus beau coucher de soleil de ta vie.', 'n']; }]] },
    { t: d => `Dans une fête, quelqu'un te regarde avec insistance et te sourit.`, c: [['Aller lui parler', () => { const p = S.p; if (!partner() && chance(.4)) { const g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'), n = npc(g, p.age - 6, p.age + 6); addRel({ type: 'lover', gender: g, first: n.first, last: n.last, age: n.age, rel: rnd(50, 70) }); p.lovers++; return [`Tu passes la soirée avec ${n.first}. Un amour de vacances… qui te suit au retour.`, 'big']; } fx({ happy: 4 }); return ['Une belle conversation, un rire, des numéros échangés. Un souvenir.', 'g']; }], ['Faire semblant de ne pas voir', () => ['Tu regardes ton verre. Tu regretteras ça dans l\'avion.', 'n']]] }
  ]
};
const SOUVENIRS = { old: ['une médaille bénite', 'un flacon d\'eau miraculeuse', 'une gravure de la ville', 'un rhume tenace'], modern: ['un magnet pour le frigo', 'un t-shirt « I ❤ » trop petit', '400 photos floues', 'un bronzage inégal', 'une coque de téléphone locale', 'un dessous-de-plat folklorique'] };
function tripStart(n, c, l) {
  if (lim('trip', 2)) return ['Tu viens à peine de rentrer.', 'x'];
  if (S.p.money < c) return ['Pas assez d\'argent. Va voir la rivière du coin.', 'x'];
  fx({ money: -c });
  const dest = n.replace(/^(Voyage (à|aux|en)|Pèlerinage (à|au)|Séjour (aux|à)|Week-end (à|en)|Vacances (à|en)) /i, '').replace(/^(Grand Tour en|Congés à la|Camping au bord de la|Bains de mer à) /, '');
  queue('trip_step', { n, dest, l, i: 0, c, k: -1 }); return ['', 'q'];
}
ev({ id: 'trip_step', title: 'En voyage', keep: true,
  t: (s, c) => { const P = TRIP_STEPS[yearNow() < 1900 ? 'old' : 'modern']; if (c.k < 0) { c.used = c.used || []; const L = P.map((x, i) => i).filter(i => !c.used.includes(i)); c.k = pick(L); c.used.push(c.k); } return `${c.i === 0 ? `${cap1(c.n)}. ` : ''}${P[c.k].t(c.dest)}`; },
  c: [0, 1, 2].map(j => [(s, c) => { const P = TRIP_STEPS[yearNow() < 1900 ? 'old' : 'modern']; const ch = P[c.k] && P[c.k].c[j]; return ch ? ch[0] : null; }, (s, c) => {
    const P = TRIP_STEPS[yearNow() < 1900 ? 'old' : 'modern'], r = P[c.k].c[j][1](c.dest);
    if (c.i < 1) { queue('trip_step', Object.assign({}, c, { i: c.i + 1, k: -1 })); return r; }
    const p = S.p, sv = pick(SOUVENIRS[yearNow() < 1900 ? 'old' : 'modern']); p.trips = (p.trips || 0) + 1; fx({ happy: Math.round(4 + Math.log10(Math.max(10, c.c)) * 2) });
    return [`${r[0]} ${c.l} Tu rapportes ${sv}.`, r[1] === 'b' ? 'n' : 'g'];
  }, (s, c) => { const P = TRIP_STEPS[yearNow() < 1900 ? 'old' : 'modern']; return !!(P[c.k] && P[c.k].c[j]); }])
});

/* ---------- Activités ---------- */
const ETU_ACTS = [
  { id: 'grandtour', cat: 'voyage', ic: 'plane', from: 1660, to: 1840, n: 'Faire le Grand Tour', d: 'Un an en Italie, comme toute la jeunesse dorée', w: 'free', ok: p => p.age >= 16 && p.age <= 28 && p.wealth >= 2 && !p.abroad && !p.flags.grandTour, why: p => p.flags.grandTour ? 'Déjà fait' : p.wealth < 2 ? 'Réservé aux familles aisées' : 'Entre 16 et 28 ans', run: () => abroadStart({ k: 'grandtour', place: 'Italie', cc: 'IT', lang: 'it', cost: 15000 }) },
  { id: 'tdm', cat: 'voyage', ic: 'plane', from: 1960, n: 'Tour du monde sac à dos', d: () => S.p.job ? 'Un an de voyage (tu quittes ton job)' : 'Un an de voyage', w: 'free', ok: p => p.age >= 18 && p.age <= 45 && !p.abroad && !p.school, why: p => p.abroad ? 'Déjà à l\'étranger' : p.school ? 'Termine d\'abord tes études' : 'Entre 18 et 45 ans', run: () => abroadStart({ k: 'tdm', place: 'le monde', cc: null, lang: chance(.5) ? 'en' : 'es', cost: 9000, quit: 1 }) },
  { id: 'pvt', cat: 'voyage', ic: 'plane', from: 2004, n: 'PVT en Australie', d: 'Un an à bosser et voyager', w: 'free', ok: p => p.age >= 18 && p.age <= 30 && !p.abroad && !p.school && !p.flags.pvt, why: p => p.flags.pvt ? 'Une seule fois dans la vie' : p.school ? 'Termine d\'abord tes études' : 'Entre 18 et 30 ans', run: () => { S.p.flags.pvt = 1; return abroadStart({ k: 'pvt', place: 'Australie', cc: 'AU', lang: 'en', cost: 2500, quit: 1 }); } }
];

ACTIVITIES.push(...ETU_ACTS);
