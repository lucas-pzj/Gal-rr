/* ===== GALÈRE v6.00 — UNIVERS SPÉCIAUX, 2 : l'école de magie. Un monde de sorciers caché dans le nôtre.
   L'Académie de Brocéliande, quatre maisons (Salamandre, Hermine, Chouette, Renard), le Vieux Chêne qui répartit,
   baguettes, familiers, sorts, potions, la Volée (le sport sur balais), créatures du folklore, examens, coupe des maisons,
   rival de couloir, le secret face aux Sans-Don, le Mage Cendre et ses Cendreux contre les Veilleurs, puis six carrières
   de sorcier adulte. Tout est inventé : noms, lieux, règles. Drôle au quotidien, épique dans les grands moments. ===== */
UNIVERSES.push(['magie', 'École de magie', 'Notre monde, avec un monde de sorciers caché dedans. À 11 ans, une lettre t\'attend. Les gens normaux, les Sans-Don, ne doivent jamais savoir.', 1700]);
const r31M = () => S.p && S.p.mage;
newLife = (orig => (o = {}) => { const r = orig(o); if (S.uni === 'magie' && !o.parents) say(G('Univers : le monde caché des sorciers. Tu es né dans une famille qui connaît la magie. À onze ans, un corbeau viendra frapper à ta fenêtre.', 'Univers : le monde caché des sorciers. Tu es née dans une famille qui connaît la magie. À onze ans, un corbeau viendra frapper à ta fenêtre.'), 'big'); return r; })(newLife);
const R31_MAISONS = { salamandre: ['Salamandre', 'l\'audace et le feu'], hermine: ['Hermine', 'la loyauté et le cœur'], chouette: ['Chouette', 'le savoir et la curiosité'], renard: ['Renard', 'la ruse et l\'ambition'] };
const R31_SORTS = [['lum', 'Lumière', 0], ['lev', 'Lévitation', 5], ['clef', 'Déverrouillage', 12], ['bouclier', 'Bouclier', 20], ['desarm', 'Désarmement', 28], ['soin', 'Soin des blessures', 36], ['metam', 'Métamorphose', 45], ['illu', 'Illusion', 55], ['foudre', 'Foudre', 65], ['oubli', 'Effacement de mémoire', 72], ['gardien', 'Esprit gardien', 82], ['tempete', 'Tempête', 92]];
const R31_VOIES = {
  veilleur: ['Veilleur', [['Apprenti veilleur', 'Apprentie veilleuse'], ['Veilleur', 'Veilleuse'], ['Veilleur confirmé', 'Veilleuse confirmée'], ['Capitaine des Veilleurs', 'Capitaine des Veilleurs'], ['Grand Veilleur de France', 'Grande Veilleuse de France']], 42000],
  bureau: ['Bureau des Arcanes', [['Gratte-parchemin au Bureau des Arcanes', 'Gratte-parchemin au Bureau des Arcanes'], ['Agent du Bureau des Arcanes', 'Agente du Bureau des Arcanes'], ['Chef de service aux Arcanes', 'Cheffe de service aux Arcanes'], ['Sous-directeur des Arcanes', 'Sous-directrice des Arcanes'], ['Grand Chancelier des Arcanes', 'Grande Chancelière des Arcanes']], 38000],
  prof: ['Académie', [['Assistant à l\'Académie', 'Assistante à l\'Académie'], ['Professeur à l\'Académie', 'Professeure à l\'Académie'], ['Directeur de maison', 'Directrice de maison'], ['Directeur adjoint de l\'Académie', 'Directrice adjointe de l\'Académie'], ['Directeur de l\'Académie de Brocéliande', 'Directrice de l\'Académie de Brocéliande']], 34000],
  potion: ['Potions', [['Apprenti potionniste', 'Apprentie potionniste'], ['Potionniste', 'Potionniste'], ['Maître potionniste', 'Maîtresse potionniste'], ['Potionniste de renom', 'Potionniste de renom'], ['Grand alchimiste', 'Grande alchimiste']], 36000],
  journal: ['L\'Écho du Chaudron', [['Pigiste à L\'Écho du Chaudron', 'Pigiste à L\'Écho du Chaudron'], ['Reporter à L\'Écho du Chaudron', 'Reporter à L\'Écho du Chaudron'], ['Grand reporter', 'Grande reporter'], ['Rédacteur en chef', 'Rédactrice en chef'], ['Plume la plus redoutée du monde magique', 'Plume la plus redoutée du monde magique']], 30000],
  crea: ['Créatures', [['Soigneur de créatures', 'Soigneuse de créatures'], ['Dresseur de créatures', 'Dresseuse de créatures'], ['Gardien de réserve magique', 'Gardienne de réserve magique'], ['Dompteur de dragons', 'Dompteuse de dragons'], ['Légende des créatures magiques', 'Légende des créatures magiques']], 32000]
};
ACT_CATS.push(['magie', 'Magie']);

/* ---------- La lettre ---------- */
ev({ id: 'r31_lettre', title: 'La lettre', keep: true, if: s => !s.p.mage,
  t: () => uniOf() === 'magie' || S.p.flags.r31herit ? G('Le matin de tes onze ans, un corbeau tape au carreau de la cuisine. Il tient une lettre scellée de cire verte : « Académie de Brocéliande. Vous êtes attendu à la rentrée. » Ta famille fait comme si c\'était normal. Pour eux, ça l\'est.', 'Le matin de tes onze ans, un corbeau tape au carreau de la cuisine. Il tient une lettre scellée de cire verte : « Académie de Brocéliande. Vous êtes attendue à la rentrée. » Ta famille fait comme si c\'était normal. Pour eux, ça l\'est.') : G('Le matin de tes onze ans, un corbeau tape au carreau de la cuisine. Il tient une lettre scellée de cire verte : « Académie de Brocéliande. Vous êtes attendu à la rentrée. » Tes parents pensent à une arnaque. Le corbeau, lui, attend ta réponse.', 'Le matin de tes onze ans, un corbeau tape au carreau de la cuisine. Il tient une lettre scellée de cire verte : « Académie de Brocéliande. Vous êtes attendue à la rentrée. » Tes parents pensent à une arnaque. Le corbeau, lui, attend ta réponse.'),
  c: [['Partir pour l\'Académie', () => { const p = S.p; p.mage = { an: 1, maison: '', niv: 3, pot: 0, pts: 0, notes: 0, sorts: ['lum'], fam: '', wand: '', camp: '', voie: '', vrep: 0, ren: 0, cup: 0, diplo: 0, rival: '', secret: 0, born: uniOf() === 'magie' ? 1 : 0 }; fx({ happy: 15 }); queue('r31_baguette'); return ['Tu fais ta valise. Le premier septembre, tu passes par un vieux menhir, au fond d\'un champ breton, et tu te retrouves dans un autre monde.', 'big']; }],
    ['Jeter la lettre à la poubelle', () => { S.p.flags.r31refus = 1; return ['Tu jettes la lettre. Le lendemain, il y en a trois. Puis dix. Puis le corbeau s\'installe sur le toit. Tu tiens bon. Tu ne sauras jamais.', 'n']; }]] });
ev({ id: 'r31_baguette', title: 'La baguette', keep: true, if: s => !!s.p.mage,
  t: () => 'Chez le vieux fabricant de baguettes de la rue cachée de Vannes, des milliers de boîtes poussiéreuses. Il t\'en tend trois. « La baguette choisit le sorcier. Enfin, en général. »',
  c: [['Chêne et crin de licorne', () => r31Wand('chêne', 'Des étincelles dorées jaillissent. Le vieux sourit : « Solide et loyale. Comme vous, j\'espère. »')],
    ['Houx et plume de phénix', () => r31Wand('houx', 'La vitrine explose. Le vieux applaudit : « Puissante ! Et un peu caractérielle. »')],
    ['Sureau et écaille de dragon', () => r31Wand('sureau', 'La pièce devient glaciale, puis tout redevient normal. Le vieux te regarde longtemps : « Faites-en bon usage. »')]] });
function r31Wand(w, t) { S.p.mage.wand = w; if (w === 'sureau') S.p.mage.niv += 3; queue('r31_maison'); return [t, 'big']; }
ev({ id: 'r31_maison', title: 'La répartition', keep: true, if: s => !!s.p.mage,
  t: () => 'Dans la grande salle, un chêne millénaire pousse au milieu des tables. Il répartit les nouveaux élèves dans les quatre maisons en leur parlant à l\'oreille. Ta voix tremble quand tu poses la main sur son écorce. « Hmm… Tu as une préférence ? »',
  c: Object.keys(R31_MAISONS).map(k => [`Maison ${R31_MAISONS[k][0]}`, () => r31House(k)]).concat([['Laisser le chêne décider', () => r31House(pick(Object.keys(R31_MAISONS)), 1)]]) });
function r31House(k, chene) {
  const m = S.p.mage; m.maison = k; m.rival = pick(['Aymeric', 'Gonzague', 'Tristan', 'Enguerrand', 'Hugues']);
  const H = R31_MAISONS[k][0];
  return [chene ? `Le chêne réfléchit longtemps, puis annonce d'une voix de tonnerre : « ${H} ! » Toute la table de ta nouvelle maison se lève pour t'applaudir.` : `« ${H}, donc. C'est ton choix, et c'est un bon choix. » Ta nouvelle maison t'accueille avec des cris de joie.`, 'big'];
}

/* ---------- La vie à l'Académie ---------- */
const R31_COURS = [
  { t: 'Cours de potions. Ta mixture devait être bleu ciel. Elle est vert vomi, et elle fait des bulles inquiétantes.', c: [
    ['Ajouter une pincée de poudre de lune', .5, 'La potion vire au bleu ciel parfait. Le professeur hausse un sourcil impressionné. Dix points pour ta maison.', 'La potion explose. Ton voisin a désormais les sourcils verts. Pour une semaine.'],
    ['Tout recommencer depuis le début', .7, 'Tu recommences calmement. Ta potion est parfaite, juste avant la sonnerie.', 'Tu n\'as pas le temps de finir. Le professeur goûte ta potion à moitié faite et devient tout bleu.']] },
  { t: 'Cours de lévitation : il faut faire voler une plume. Ton rival, lui, fait déjà voler son bureau.', c: [
    ['Te concentrer très fort', .6, 'Ta plume s\'élève doucement, puis fait trois loopings. La classe applaudit. Ton rival fait la tête.', 'Ta plume reste collée à la table. Par contre, le professeur, lui, s\'envole.'],
    ['Faire voler le bureau de ton rival', .4, 'Son bureau s\'envole par la fenêtre. Tout le monde rit, même le professeur. Cinq points de pénalité, ça valait le coup.', 'Ton sort ricoche et c\'est toi qui finis au plafond.']] },
  { t: 'Premier cours de vol sur balai. Ton balai est vieux, tordu, et il a l\'air de te détester.', c: [
    ['Monter dessus avec assurance', .55, 'Tu décolles comme une flèche. Le capitaine de l\'équipe de Volée de ta maison te repère.', 'Le balai part tout seul. Tu t\'y accroches d\'une main. Tu atterris dans le lac.'],
    ['Lui parler gentiment avant', .6, 'Tu lui chuchotes des mots doux. Il ronronne presque. Vous faites un vol parfait.', 'Il t\'ignore. Les autres élèves t\'ignorent aussi, mais ils rigolent.']] },
  { t: 'Cours de défense contre les forces obscures. Le professeur lâche un épouvantail ensorcelé dans la salle.', c: [
    ['Le combattre de front', .5, 'Ton sort le réduit en paille. Le professeur te note quelque chose dans son carnet, avec un petit sourire.', 'L\'épouvantail te poursuit dans tout le château. Il te poursuit encore dans tes cauchemars.'],
    ['Protéger tes camarades', .65, 'Tu dresses un bouclier devant toute la classe. Le professeur parle de toi en réunion des enseignants.', 'Ton bouclier tient deux secondes. C\'est déjà ça.']] },
  { t: 'Cours de botanique magique dans les serres. La plante du jour mord, crie, et elle a faim.', c: [
    ['La rempoter avec des gants épais', .7, 'Tu la rempotes sans perdre un doigt. Elle te fait même un petit câlin avec ses feuilles.', 'Elle te mord le gant, puis la main, puis le coude. Tu passes l\'après-midi à l\'infirmerie.'],
    ['Lui chanter une berceuse', .45, 'Elle s\'endort, bercée. Le professeur n\'avait jamais vu ça. Vingt points pour ta maison.', 'Elle déteste ta voix. Elle crie plus fort que toi. Toute la serre est en ébullition.']] },
  { t: 'Cours d\'astronomie, à minuit, en haut de la plus haute tour. Il fait froid et tu as sommeil.', c: [
    ['Cartographier les étoiles sérieusement', .7, 'Ta carte du ciel est la plus belle de la classe. Elle est affichée dans le couloir.', 'Tu t\'endors sur ton télescope. Ta carte du ciel représente surtout ta joue.'],
    ['Inventer des constellations', .4, 'Tu inventes « la Grande Raclette ». Le professeur rit si fort qu\'il te met une bonne note.', 'Le professeur ne rit pas. Il te fait recopier tout le ciel, étoile par étoile.']] }
];
const R31_NUIT = [
  { t: 'La nuit, tu explores la tour interdite, celle où les élèves n\'ont pas le droit d\'aller. Une porte grince au bout du couloir.', c: [
    ['Ouvrir la porte', .5, 'Derrière la porte, une bibliothèque secrète pleine de grimoires oubliés. Tu repars avec un sort que personne n\'enseigne plus.', 'Derrière la porte, le concierge. Avec son chat. Une semaine de retenue à récurer les chaudrons.'],
    ['Faire demi-tour', .9, 'Tu rentres te coucher. Tu ne sauras jamais ce qu\'il y avait derrière. Tu y penses tous les soirs.', 'En rentrant, tu croises un fantôme qui te suit jusqu\'au dortoir en racontant sa vie.']] },
  { t: 'Une fête secrète dans la salle commune d\'une autre maison. Il y a de la bièraubeurre de contrebande et de la musique ensorcelée.', c: [
    ['Danser jusqu\'à l\'aube', .55, 'Tu danses toute la nuit. Tu te fais des amis dans toutes les maisons. Tu dors en cours d\'histoire de la magie, comme tout le monde.', 'Un professeur débarque à 2 h du matin. Retenue pour tout le monde, et trente points en moins.'],
    ['Préparer une farce géante', .5, 'Le lendemain, toutes les armures du château chantent l\'hymne de ta maison. C\'est une légende instantanée.', 'Ta farce rate : ce sont les armures de ta propre maison qui chantent l\'hymne des autres.']] },
  { t: 'Une créature rôde dans la forêt qui borde l\'Académie. Les korrigans disent qu\'elle a volé leur trésor.', c: [
    ['Aller l\'affronter', .45, 'C\'était un jeune dragon perdu. Tu le ramènes à sa mère, et les korrigans te couvrent d\'or. Ou de chocolat, c\'est difficile à dire.', 'C\'était un ours-garou. Tu cours plus vite que tu ne l\'as jamais fait.'],
    ['Prévenir un professeur', .8, 'Le professeur s\'en occupe. Il te remercie d\'avoir été raisonnable. Les autres te trouvent rasoir, mais tu es en vie.', 'Le professeur ne te croit pas. Le lendemain, la serre est saccagée.']] }
];
function r31Res(ch) {
  const m = r31M(); if (!m) return ['…', 'n'];
  const [, pp, ok, ko, tone] = ch; if (tone) return [ok, tone];
  if (chance(Math.min(.92, pp + m.niv / 300))) { m.niv = clamp(m.niv + rnd(1, 3)); m.pts += rnd(5, 20); fx({ happy: 3 }); return [ok, 'g']; }
  m.pts -= rnd(5, 15); fx({ happy: -3 }); return [ko, 'b'];
}
function r31Ev(id, title, tab) {
  ev({ id, title, keep: true, if: s => !!s.p.mage,
    init: () => ({ i: rnd(0, tab.length - 1) }),
    t: (s, c) => tab[c.i].t,
    c: [0, 1, 2].map(k => [(s, c) => tab[c.i].c[k][0], (s, c) => r31Res(tab[c.i].c[k]), (s, c) => !!tab[c.i].c[k]]) });
}
r31Ev('r31_cours', 'En cours', R31_COURS);
r31Ev('r31_nuit', 'La nuit au château', R31_NUIT);

ACTIVITIES.push({ id: 'r31_magie', cat: 'magie', ic: 'spark', n: () => r31M() && r31M().an <= 7 ? 'L\'Académie de Brocéliande' : 'Ta vie de sorcier', d: () => { const m = r31M(); return m ? `${m.sorts.length} sorts · Maîtrise ${m.niv}/100` : ''; }, w: 'free', ok: p => !!p.mage && !!p.mage.maison, why: () => 'Il te faut une lettre', menu: () => r31Menu() });
function r31Menu() {
  const p = S.p, m = p.mage, L = [], school = m.an <= 7;
  if (school) {
    L.push({ n: 'Aller en cours', d: 'Potions, lévitation, balai, botanique…', run: () => { if (lim('r31cours', 3)) return ['Tes professeurs ont besoin de vacances. Toi aussi.', 'x']; queue('r31_cours'); return ['', 'q']; } });
    L.push({ n: 'Réviser tes examens', d: `Ton niveau en classe : ${m.notes}/100`, run: () => { if (lim('r31rev', 2)) return ['Tes yeux refusent de lire un grimoire de plus.', 'x']; m.notes = clamp(m.notes + rnd(6, 12)); m.niv = clamp(m.niv + 1); return [pick(['Tu passes la soirée à la bibliothèque, entre deux piles de grimoires qui chuchotent.', 'Tu révises avec des amis de ta maison. Vous faites surtout des batailles de boules de neige ensorcelées, mais un peu de révisions aussi.']), 'g']; } });
    L.push({ n: 'Sortir la nuit en douce', d: 'Tours interdites, fêtes secrètes, forêt', danger: 1, run: () => { if (lim('r31nuit', 1)) return ['Le concierge t\'a à l\'œil cette année.', 'x']; queue('r31_nuit'); return ['', 'q']; } });
    if (m.an >= 2) L.push({ n: 'Jouer un match de Volée', d: 'Le sport sur balais de l\'Académie', run: () => { if (lim('r31volee', 1)) return ['La saison est finie.', 'x']; queue('r31_volee'); return ['', 'q']; } });
    if (m.rival) L.push({ n: `Défier ${m.rival} en duel`, d: 'Ton rival de couloir', danger: 1, run: () => { if (lim('r31duel', 1)) return ['Un duel par an, sinon c\'est le renvoi.', 'x']; queue('r31_duel'); return ['', 'q']; } });
  } else if (!m.voie && p.age >= 17) L.push({ n: 'Choisir ta voie', d: 'Ta carrière dans le monde magique', run: () => { queue('r31_voie'); return ['', 'q']; } });
  else if (m.voie) {
    L.push({ n: 'Faire ton travail', d: r31VoieT(), run: () => { if (lim('r31trav', 3)) return ['Tu as assez travaillé cette année. Même les sorciers ont droit aux vacances.', 'x']; queue('r31_travail'); return ['', 'q']; } });
    L.push({ n: 'Changer de voie', d: 'Une nouvelle carrière magique', run: () => { m.voie = ''; m.vrep = 0; return ['Tu rends ton badge. Une nouvelle vie commence, quelque part dans le monde magique.', 'n']; } });
  }
  const nx = R31_SORTS.find(s => !m.sorts.includes(s[0]) && s[2] <= m.niv);
  L.push({ n: nx ? `Apprendre le sort : ${nx[1]}` : 'T\'entraîner aux sorts', d: `Maîtrise : ${m.niv}/100`, run: () => {
    if (lim('r31sort', 2)) return ['Ta baguette fume. Repos.', 'x'];
    if (nx && chance(.6 + m.niv / 300)) { m.sorts.push(nx[0]); m.niv = clamp(m.niv + 2); return [`Après des heures d'entraînement, tu maîtrises le sort « ${nx[1]} ». Tu as un peu brûlé tes rideaux au passage.`, 'g']; }
    m.niv = clamp(m.niv + rnd(1, 3)); return [pick(['Tu t\'entraînes dans ta chambre. Ton lit lévite, puis retombe. Ton voisin du dessous tape au plafond.', 'Ton sort part de travers et transforme ta lampe en grenouille. C\'est un progrès, d\'une certaine manière.']), 'n'];
  } });
  if (!m.fam && (school || p.age < 40)) L.push({ n: 'Adopter un familier', d: 'Un compagnon magique', run: () => { queue('r31_familier'); return ['', 'q']; } });
  L.push({ n: 'Préparer une potion', d: `Talent en potions : ${m.pot}/100`, run: () => { if (lim('r31pot', 2)) return ['Ton chaudron a besoin d\'un bon récurage.', 'x']; queue('r31_potion'); return ['', 'q']; } });
  if (!school && p.age >= 18) L.push({ n: 'Utiliser la magie devant des Sans-Don', d: 'Impressionner, tricher, frimer', danger: 1, run: () => { if (lim('r31sd', 1)) return ['Une fois par an, c\'est déjà trop.', 'x']; queue('r31_sansdon'); return ['', 'q']; } });
  return L;
}
const r31VoieT = () => { const m = r31M(); if (!m || !m.voie) return ''; const r = Math.min(4, Math.floor(m.vrep / 20)); return gt(R31_VOIES[m.voie][1][r]); };

/* ---------- Événements de l'école ---------- */
ev({ id: 'r31_familier', title: 'Le familier', keep: true, if: s => !!s.p.mage,
  t: () => 'À la ménagerie magique du marché caché, des yeux brillent dans toutes les cages. Lequel te choisit ?',
  c: [['Un chat noir qui parle (un peu trop)', () => r31Fam('chat', 'Ton chat parle. Surtout pour critiquer ta façon de t\'habiller.')],
    ['Un corbeau qui porte le courrier', () => r31Fam('corbeau', 'Ton corbeau livre tes lettres. Et celles des autres, qu\'il lit en chemin.')],
    ['Un crapaud qui porte bonheur', () => r31Fam('crapaud', 'Ton crapaud porte bonheur, paraît-il. Il porte surtout une odeur de marais.')],
    ['Un furet qui vole des trucs', () => r31Fam('furet', 'Ton furet vole des choses dans les poches des autres élèves. Tu ne lui as jamais appris. Enfin, pas beaucoup.')]] });
function r31Fam(k, t) { S.p.mage.fam = k; fx({ happy: 8 }); return [t, 'g']; }
ev({ id: 'r31_volee', title: 'La Volée', keep: true, if: s => !!s.p.mage,
  t: () => `Match de Volée contre une autre maison. Six joueurs par équipe sur des balais, trois anneaux en l'air, une balle qui mord. Les tribunes hurlent le nom de ta maison.`,
  c: [['Jouer collectif', () => { const m = r31M(); if (chance(.55 + m.niv / 400)) { m.pts += 30; fx({ happy: 8 }); return [G('Passe, passe, anneau ! Ta maison gagne le match. Tu es porté en triomphe jusqu\'au dortoir.', 'Passe, passe, anneau ! Ta maison gagne le match. Tu es portée en triomphe jusqu\'au dortoir.'), 'big']; } m.pts -= 10; return [G('Vous perdez de peu. La balle qui mord t\'a mordu, en plus.', 'Vous perdez de peu. La balle qui mord t\'a mordue, en plus.'), 'b']; }],
    ['Tenter la figure du faucon en piqué', () => { const m = r31M(); if (chance(.35 + m.niv / 300)) { m.pts += 50; m.ren += 5; fx({ happy: 12 }); return ['Tu plonges en piqué, tu redresses au dernier moment, tu marques. La tribune explose. On en parlera pendant des années.', 'big']; } fx({ health: -12 }); return ['Tu plonges en piqué. Tu redresses trop tard. Trois semaines à l\'infirmerie, avec un plâtre qui chante.', 'b']; }]] });
ev({ id: 'r31_duel', title: 'Le duel', keep: true, if: s => !!s.p.mage,
  t: () => `Dans le couloir des armures, ${r31M().rival} t'attend, baguette levée. Toute l'Académie est venue voir. « On règle ça maintenant. »`,
  c: [['Attaquer en premier', () => r31Duel(.5, 'Ton sort part comme une flèche. Ton rival vole à l\'autre bout du couloir. Les élèves t\'acclament. Un professeur arrive juste après, évidemment.', 'Ton rival était plus rapide. Tu passes la soirée avec des oreilles de lapin.')],
    ['Te défendre et attendre la faute', () => r31Duel(.55, 'Tu pares tout, puis tu désarmes ton rival d\'un geste. Sa baguette finit dans ta main. Le silence est total.', 'Tu attends, tu attends… et ton rival te fait danser la gigue pendant dix minutes.')],
    ['Lui proposer de faire la paix', () => { const m = r31M(); if (chance(.35)) { m.rival = ''; fx({ happy: 6 }); return ['Ton rival baisse sa baguette, surpris. Vous finissez par rire ensemble. Vous serez amis pour la vie.', 'big']; } return ['Ton rival te traite de lâche devant tout le monde. Tu ranges ta baguette, la tête haute. Enfin, à peu près haute.', 'n']; }]] });
function r31Duel(pp, ok, ko) { const m = r31M(); if (chance(pp + (m.niv - 40) / 200)) { m.ren += 4; m.pts -= 10; fx({ happy: 8 }); return [ok, 'g']; } m.pts -= 10; fx({ happy: -6 }); return [ko, 'b']; }
ev({ id: 'r31_potion', title: 'Le chaudron', keep: true, if: s => !!s.p.mage,
  t: () => 'Ton chaudron bouillonne. Dans ton grimoire, trois recettes : une potion de chance, un philtre de beauté, et une potion de vérité. Laquelle tu tentes ?',
  c: [['La potion de chance', () => r31Pot(.45, () => { fx({ happy: 8 }); S.p.hid.luck = clamp(S.p.hid.luck + 5); return 'Ta potion est dorée et pétillante. Pendant une semaine, tout te réussit. Tu trouves même une place de parking en centre-ville.'; }, 'Ta potion est grise et elle sent les chaussettes. Pendant une semaine, tout te rate. Ton chat te fuit.')],
    ['Le philtre de beauté', () => r31Pot(.55, () => { fx({ looks: 4 }); return 'Ta peau brille, tes cheveux brillent, tout brille. Un peu trop, même : on te voit de loin la nuit.'; }, 'Le philtre te donne des boutons verts. Ils chantent.')],
    ['La potion de vérité', () => r31Pot(.5, () => { const g = EM(rnd(300, 1500)); fx({ money: g }); return `Tu vends ta potion de vérité à un notaire sorcier très méfiant. Tu touches ${fmt(g)}.`; }, 'Tu goûtes pour vérifier. Pendant une heure, tu dis toute la vérité à tout le monde. Tu perds deux amis.')]] });
function r31Pot(pp, ok, ko) { const m = r31M(); if (chance(pp + m.pot / 200)) { m.pot = clamp(m.pot + rnd(3, 6)); return [ok(), 'g']; } m.pot = clamp(m.pot + 1); fx({ happy: -3 }); return [ko, 'b']; }

/* ---------- Le secret, les créatures ---------- */
ev({ id: 'r31_sansdon', title: 'Devant les Sans-Don', keep: true, if: s => !!s.p.mage,
  t: () => G('Une soirée chez des amis Sans-Don. Personne ne sait que tu es sorcier. Ta baguette est dans ta poche, et ça te démange.', 'Une soirée chez des amis Sans-Don. Personne ne sait que tu es sorcière. Ta baguette est dans ta poche, et ça te démange.'),
  c: [['Faire un « tour de magie »', () => { if (chance(.6)) { fx({ happy: 6 }); return ['Tu fais léviter le saladier. Tout le monde croit à un tour de passe-passe. On te demande ton secret. « Un bon magicien ne révèle jamais ses trucs. »', 'g']; } r31Secret(); return ['Tu fais léviter le saladier, puis la table, puis le chien. Quelqu\'un crie. Le lendemain, deux agents du Bureau des Arcanes effacent la mémoire de tout le monde. Et ils te collent une amende.', 'b']; }],
    ['Tricher au poker', () => { const m = r31M(); if (chance(.55 + m.niv / 300)) { const g = EM(rnd(100, 800)); fx({ money: g }); return [`Tu gagnes ${fmt(g)} au poker. Tes cartes changent toutes seules. Tu culpabilises un peu.`, 'n']; } r31Secret(); return ['Un as apparaît dans la main de ton voisin. Puis un cinquième. Puis un lapin. La partie finit mal, et le Bureau des Arcanes aussi.', 'b']; }],
    ['Rester normal', () => ['Tu laisses ta baguette dans ta poche. Tu manges des chips comme un humain ordinaire. C\'est reposant, finalement.', 'n']]] });
function r31Secret() { const m = r31M(); m.secret++; const c = Math.min(S.p.money, EM(500 * m.secret)); fx({ money: -c, happy: -4 }); if (m.secret >= 3) { m.vrep = Math.max(0, m.vrep - 15); say('Troisième infraction au secret magique : ta baguette est confisquée pendant six mois. Tu dois tout faire à la main, comme un Sans-Don.', 'b', 'Magie'); } }
ev({ id: 'r31_creature', title: 'La créature', keep: true, if: s => !!s.p.mage,
  init: () => ({ k: pick(['dragon', 'licorne', 'korrigan', 'kelpie']) }),
  t: (s, c) => ({ dragon: 'Un jeune dragon s\'est échappé d\'une réserve et s\'est caché dans une grange bretonne. L\'agriculteur Sans-Don croit à un incendie de foin, pour l\'instant.', licorne: 'Une licorne blessée se cache dans la forêt de Paimpont. Des braconniers la traquent pour sa corne.', korrigan: 'Une bande de korrigans a envahi ta cave. Ils dansent toute la nuit, boivent ton cidre et refusent de partir.', kelpie: 'Un cheval d\'eau ensorcelé attire les promeneurs au bord du lac pour les noyer. La police Sans-Don parle de noyades accidentelles.' })[c.k],
  c: [['T\'en occuper toi-même', (s, c) => { const m = r31M(); if (chance(.45 + m.niv / 200)) { m.ren += 5; m.vrep += m.voie === 'crea' || m.voie === 'veilleur' ? 6 : 2; fx({ happy: 8 }); return [({ dragon: 'Tu endors le dragon avec une berceuse de dragonnier et tu le ramènes à sa réserve. Il te lèche la joue en partant. Ça brûle un peu.', licorne: 'Tu soignes la licorne et tu effraies les braconniers avec une illusion de loup géant. Elle repart dans la forêt, en te regardant une dernière fois.', korrigan: 'Tu défies le chef des korrigans à la danse. Tu gagnes. Ils partent, mais ils t\'invitent à leur prochaine fête.', kelpie: 'Tu passes une bride enchantée au cheval d\'eau. Il redevient un poney de mer inoffensif, un peu vexé.' })[c.k], 'big']; } fx({ health: -10 }); return [({ dragon: 'Le dragon éternue. Tes sourcils disparaissent, et la grange aussi.', licorne: 'La licorne prend peur et te met un coup de sabot. Les braconniers s\'enfuient quand même, en riant de toi.', korrigan: 'Les korrigans t\'attachent avec tes lacets et finissent ton cidre. Tu passes la nuit par terre, dans ta propre cave.', kelpie: G('Le cheval d\'eau t\'entraîne au fond du lac. Tu ressors trempé, glacé, et humilié.', 'Le cheval d\'eau t\'entraîne au fond du lac. Tu ressors trempée, glacée, et humiliée.') })[c.k], 'b']; }],
    ['Prévenir le Bureau des Arcanes', () => ['Le Bureau des Arcanes envoie une équipe. Ils règlent le problème en remplissant onze formulaires. Toi, tu en remplis deux.', 'n']]] });

/* ---------- Le Mage Cendre ---------- */
const r31MN = () => S.mn || (S.mn = { pow: rnd(5, 15), fin: 0, won: 0 });
ev({ id: 'r31_recrut', title: 'Les Cendreux', keep: true, if: s => !!s.p.mage && !s.p.mage.camp,
  t: () => 'Un soir, une silhouette en cape grise t\'aborde dans une ruelle. Elle porte la marque des Cendreux, les fidèles du Mage Cendre. « Le maître a besoin de sorciers puissants. Le monde des Sans-Don va bientôt nous obéir. Tu es avec nous ? »',
  c: [['Refuser et rejoindre les Veilleurs', () => { const m = r31M(); m.camp = 'lumiere'; m.ren += 3; return ['Tu craches par terre. Le lendemain, tu frappes à la porte des Veilleurs, ceux qui combattent le Mage Cendre. Ils t\'accueillent avec une tasse de thé et une liste de missions.', 'big']; }],
    ['Accepter', () => { const m = r31M(); m.camp = 'ombre'; m.ren += 3; r31MN().pow += 5; return ['Tu acceptes. Une marque grise apparaît sur ton poignet, brûlante. Tu ne pourras jamais l\'effacer.', 'big']; }],
    ['Faire semblant d\'accepter, pour espionner', () => { const m = r31M(); m.camp = 'espion'; return ['Tu acceptes, avec un sourire. Le soir même, tu envoies un corbeau aux Veilleurs. Tu viens de commencer la vie la plus dangereuse qui soit.', 'big']; }]] });
ev({ id: 'r31_attaque', title: 'L\'attaque', keep: true, if: s => !!s.p.mage,
  t: () => r31M().camp === 'ombre' ? 'Le Mage Cendre ordonne une attaque contre un village de sorciers qui refuse de se soumettre. Tu fais partie de l\'escouade.' : 'Les Cendreux attaquent le marché caché de Vannes. Des sorts fusent dans tous les sens, des familles courent se mettre à l\'abri.',
  c: [[s => r31M().camp === 'ombre' ? 'Obéir aux ordres' : 'Combattre', () => { const m = r31M(), mn = r31MN(); if (m.camp === 'ombre') { mn.pow += 6; m.ren += 4; fx({ happy: -6 }); return ['Le village tombe. Tu reçois les félicitations du maître en personne. Cette nuit-là, tu ne dors pas.', 'n']; } if (chance(.4 + m.niv / 200)) { mn.pow = Math.max(0, mn.pow - 6); m.ren += 6; fx({ happy: 6 }); return ['Tu tiens la ligne avec trois Veilleurs. Les Cendreux reculent, puis s\'enfuient. Une petite fille te serre la main sans rien dire.', 'big']; } fx({ health: -18, happy: -6 }); return ['Un sort te touche en pleine poitrine. Tu te réveilles à l\'infirmerie de Brocéliande, des semaines plus tard. Le marché a brûlé.', 'b']; }],
    [s => r31M().camp === 'ombre' ? 'Saboter l\'attaque en secret' : 'Mettre les familles à l\'abri', () => { const m = r31M(); if (m.camp === 'ombre') { if (chance(.5)) { m.camp = 'espion'; return ['Tu préviens le village une heure avant. Tout le monde s\'enfuit. Le maître cherche le traître. Tu fais très attention à ta respiration.', 'big']; } fx({ health: -15 }); return [G('Le maître découvre ta trahison. Ses sorts te laissent pour mort dans un fossé. Tu survis, de justesse, et tu n\'as plus de camp.', 'Le maître découvre ta trahison. Ses sorts te laissent pour morte dans un fossé. Tu survis, de justesse, et tu n\'as plus de camp.'), 'b']; } m.ren += 4; fx({ happy: 4 }); return ['Tu fais passer les familles par une porte cachée. Personne ne te voit, personne ne saura. Mais eux sont vivants.', 'g']; }]] });
ev({ id: 'r31_bataille', title: 'La bataille de Brocéliande', keep: true, if: s => !!s.p.mage && !(s.mn && s.mn.fin),
  t: () => 'Le Mage Cendre et toute son armée marchent sur l\'Académie de Brocéliande. Le ciel est noir, les arbres de la forêt se battent aux côtés des défenseurs. C\'est la nuit qui décidera de tout.',
  c: [[s => r31M().camp === 'ombre' ? 'Combattre pour le maître' : 'Affronter le Mage Cendre en personne', () => r31Final(0)],
    [s => r31M().camp === 'ombre' ? 'Trahir le maître au dernier moment' : 'Protéger les élèves', () => r31Final(1)]] });
function r31Final(alt) {
  const m = r31M(), mn = r31MN(); mn.fin = 1;
  if (m.camp === 'ombre' && !alt) {
    if (chance(.35)) { mn.won = 1; m.ren += 20; m.vrep += 20; return [G('L\'Académie tombe. Le Mage Cendre règne sur le monde magique, et tu es assis à sa droite. Tu as tout ce que tu voulais. Tu n\'as plus personne.', 'L\'Académie tombe. Le Mage Cendre règne sur le monde magique, et tu es assise à sa droite. Tu as tout ce que tu voulais. Tu n\'as plus personne.'), 'big']; }
    fx({ health: -25 }); return arrest(rnd(15, 30), 'Le Mage Cendre est vaincu. Ses fidèles sont arrêtés un par un, toi compris. Direction la prison des sorciers, sur une île au large de Brest.', null);
  }
  const p = chance(Math.min(.8, .3 + m.niv / 180 + (alt ? .1 : 0)));
  if (p) { mn.won = 0; m.ren += alt ? 20 : 40; m.vrep += 15; if (!alt) S.p.flags.r31heros = 1; fx({ happy: 20 }); return [alt ? 'Tu protèges les plus jeunes élèves toute la nuit, dans la grande salle, sous le Vieux Chêne. À l\'aube, le Mage Cendre est vaincu. Les élèves que tu as sauvés graveront ton nom sur l\'écorce.' : 'Face à face, sous le Vieux Chêne. Vos sorts se percutent dans un éclair qui illumine toute la Bretagne. Quand la lumière retombe, le Mage Cendre n\'est plus. Le monde magique hurle ton nom.', 'big']; }
  if (S.p.st.health < 40 && chance(.5)) { die('pendant la bataille de Brocéliande, en défendant l\'Académie. Ton nom est gravé dans l\'écorce du Vieux Chêne.'); return ['…', 'x']; }
  fx({ health: -30, happy: -15 }); mn.won = chance(.3) ? 1 : 0;
  return [mn.won ? 'L\'Académie tombe. Tu t\'échappes de justesse avec une poignée de survivants. Le Mage Cendre règne. La résistance commence.' : G('Tu tombes au combat, gravement blessé. À ton réveil, la bataille est gagnée, mais sans toi. On te raconte. Tu aurais aimé voir ça.', 'Tu tombes au combat, gravement blessée. À ton réveil, la bataille est gagnée, mais sans toi. On te raconte. Tu aurais aimé voir ça.'), 'b'];
}

/* ---------- Les voies adultes ---------- */
ev({ id: 'r31_voie', title: 'Ta voie', keep: true, if: s => !!s.p.mage,
  init: () => ({ alt: chance(.5) ? 'journal' : 'crea' }),
  t: () => 'Le monde magique t\'ouvre ses portes. Que veux-tu faire de ta vie ?',
  c: [['Veilleur : chasser les mages noirs', () => r31Voie('veilleur')], ['Bureau des Arcanes : servir l\'administration magique', () => r31Voie('bureau')], [s => r31M().diplo ? 'Enseigner à l\'Académie' : 'Potionniste', () => r31Voie(r31M().diplo ? 'prof' : 'potion')], [(s, c) => c.alt === 'journal' ? 'Journaliste à L\'Écho du Chaudron' : 'Soigner les créatures magiques', (s, c) => r31Voie(c.alt || 'crea')]] });
function r31Voie(v) { const m = r31M(); m.voie = v; m.vrep = m.diplo ? 10 : 0; return [`Tu commences ta carrière : ${lc1(r31VoieT())}. Ta mère encadre ta première fiche de paie. Elle est en parchemin.`, 'big']; }
const R31_TRAV = {
  veilleur: [{ t: 'Mission : un mage noir se cache dans un manoir abandonné de la Creuse. Il a piégé chaque porte.', c: [['Entrer par la grande porte', .45, 'Tu désamorces les pièges un par un et tu l\'arrêtes dans sa cave, en pyjama. Belle prise.', 'Le premier piège te transforme en chèvre pour une journée. Ton équipe l\'arrête sans toi, en riant.'], ['Attendre qu\'il sorte', .6, 'Trois jours de planque, des sandwichs tièdes, puis il sort acheter du pain. Tu l\'arrêtes devant la boulangerie.', 'Il ne sort jamais. Il s\'était téléporté dès le premier jour.']] }],
  bureau: [{ t: 'Un Sans-Don a filmé un balai volant au-dessus de Lyon. La vidéo commence à circuler.', c: [['Effacer la mémoire de tout le monde', .5, 'Tu retrouves les quarante-trois témoins en une journée. Ils pensent tous avoir vu un drone. Ton chef te félicite.', 'Tu en oublies un. Il passe à la télé. Ton chef t\'oublie, toi, pour la promotion.'], ['Faire passer ça pour une pub', .55, 'Tu fais croire à une campagne de pub pour un aspirateur. L\'aspirateur se vend très bien.', 'Personne n\'y croit. Il faut tout effacer quand même, avec trois semaines de retard.']] }],
  prof: [{ t: 'Ta classe de première année a transformé la salle en jungle. Un élève a disparu dans une liane.', c: [['Garder ton calme', .65, 'Tu retrouves l\'élève, tu ramènes la salle à la normale, et tu donnes une leçon sur les plantes grimpantes. Brillant.', 'Tu gardes ton calme. La jungle, elle, ne le garde pas. Le directeur passe la tête et repart sans un mot.'], ['Hurler très fort', .5, 'Ton cri fait trembler les murs. La jungle rétrécit d\'un coup. Les élèves ne bougeront plus jamais dans ton cours.', 'Tu hurles. Les lianes hurlent plus fort. Il faut appeler le professeur de botanique.']] }],
  potion: [{ t: 'Un riche client commande une potion de jeunesse éternelle. Elle n\'existe pas, mais il paie très cher.', c: [['Lui dire la vérité', .6, 'Tu lui vends une potion de bonne mine à la place. Il est ravi, et il revient chaque mois.', 'Il part, vexé, chez un charlatan. Il revient trois mois plus tard, avec des écailles.'], ['Lui vendre de l\'eau colorée', .5, 'Il se sent rajeunir. L\'effet placebo est la plus vieille magie du monde.', 'Il porte plainte au Bureau des Arcanes. Tu dois rembourser, et ta réputation en prend un coup.']] }],
  journal: [{ t: 'Un informateur te parle d\'un scandale : le Grand Chancelier des Arcanes aurait vendu des dragons à l\'étranger.', c: [['Enquêter à fond', .5, 'Six mois d\'enquête. Ton article fait tomber le Grand Chancelier. Tu reçois des menaces, et un prix.', 'Ton informateur t\'a menti. Tu publies une fausse info. Tu passes un an à écrire l\'horoscope.'], ['Publier tout de suite', .35, 'Coup de chance : c\'était vrai. Le scandale éclate, et ton nom avec.', 'Le Grand Chancelier porte plainte. Ton journal paie, et ton chef te le fait payer.']] }],
  crea: [{ t: 'Une dragonne de ta réserve couve un œuf, mais elle refuse de manger depuis une semaine.', c: [['Dormir à côté d\'elle pour la rassurer', .6, 'Tu passes cinq nuits contre son flanc tiède. Le sixième jour, l\'œuf éclot. La dragonne te laisse toucher son petit.', 'La dragonne te repousse d\'un coup de queue. Tu dors dans le foin, avec des côtes en moins.'], ['Lui préparer son plat préféré', .55, 'Trois moutons rôtis aux herbes. Elle mange tout et elle ronronne comme un volcan.', 'Elle n\'aime pas les herbes. Elle te le fait savoir en brûlant ton chapeau.']] }]
};
ev({ id: 'r31_travail', title: 'Au travail', keep: true, if: s => !!(s.p.mage && s.p.mage.voie),
  t: () => R31_TRAV[r31M().voie][0].t,
  c: [0, 1].map(k => [() => R31_TRAV[r31M().voie][0].c[k][0], () => { const m = r31M(), ch = R31_TRAV[m.voie][0].c[k]; const was = Math.floor(m.vrep / 20); if (chance(ch[1] + m.niv / 300)) { m.vrep = clamp(m.vrep + rnd(3, 7)); fx({ happy: 3 }); const now = Math.floor(m.vrep / 20); if (now > was && now <= 4) say(`PROMOTION : tu deviens ${lc1(r31VoieT())}.`, 'big', 'Magie'); return [ch[2], 'g']; } m.vrep = clamp(m.vrep - 2); fx({ happy: -3 }); return [ch[3], 'b']; }]) });

/* ---------- L'année ---------- */
crimeYear = (orig => () => { orig(); r31Year(); })(crimeYear);
function r31Year() {
  const p = S.p; if (!p || S.dead) return; const y = yearNow();
  if (!p.mage) {
    if (p.age === 11 && !p.flags.r31refus && (uniOf() === 'magie' || p.flags.r31herit || (y >= 1700 && chance(.01)))) queue('r31_lettre');
    return;
  }
  const m = p.mage;
  if (m.an <= 7 && m.maison) {
    const g = clamp(m.notes * .6 + m.niv * .7 + rnd(-10, 15));
    const fin = m.an === 7; say(g >= 75 ? (fin ? 'Examens de fin d\'études : mention Excellent. Tes parents font encadrer ton bulletin.' : 'Examens de fin d\'année : mention Excellent. Tes parents font encadrer ton bulletin.') : g >= 50 ? (fin ? 'Examens de fin d\'études : mention Correct. Ni gloire, ni honte.' : 'Examens de fin d\'année : mention Correct. Ni gloire, ni honte.') : (fin ? 'Examens de fin d\'études : mention Lamentable. Ta mère reçoit une lettre qui hurle.' : 'Examens de fin d\'année : mention Lamentable. Ta mère reçoit une lettre qui hurle.'), g >= 50 ? 'g' : 'b', 'Magie');
    if (m.pts >= 40 && chance(.25 + m.pts / 400)) { m.cup++; fx({ happy: 10 }); say(`La maison ${R31_MAISONS[m.maison][0]} remporte la coupe des maisons ! La grande salle se pare de ses couleurs. Tu y es pour quelque chose.`, 'big', 'Magie'); }
    m.pts = 0; m.notes = Math.round(m.notes * .7);
    if (m.an === 7) { m.diplo = g >= 45 ? 1 : 0; say(m.diplo ? 'Tu obtiens ton Diplôme des Arcanes. Tu lances ton chapeau en l\'air, il se transforme en colombe. Fin de tes années à Brocéliande.' : 'Tu rates ton Diplôme des Arcanes. Tu quittes Brocéliande sans parchemin, mais avec tes souvenirs.', m.diplo ? 'big' : 'b', 'Magie'); }
    m.an++;
  }
  const mn = r31MN();
  if (p.age >= 13 && !mn.fin) { mn.pow = clamp(mn.pow + rnd(2, 7)); if (chance(.3)) say(pick(['L\'Écho du Chaudron : les Cendreux ont incendié une bibliothèque de sorciers à Carnac.', 'L\'Écho du Chaudron : le Bureau des Arcanes nie toute « résurgence » du Mage Cendre. Personne ne le croit.', 'L\'Écho du Chaudron : trois familles de sorciers ont disparu en Bretagne. On a retrouvé des traces de cendres.']), 'n', 'Magie'); }
  if (p.age >= 16 && !m.camp && !mn.fin && mn.pow >= 30 && chance(.4)) { queue('r31_recrut'); return; }
  if (p.age >= 17 && !mn.fin && mn.pow >= 85 && chance(.6)) { queue('r31_bataille'); return; }
  const L = [];
  if (!mn.fin && mn.pow >= 40 && p.age >= 15) L.push('r31_attaque');
  if (p.age >= 13) L.push('r31_creature');
  if (L.length && chance(.35)) queue(pick(L));
  if (m.voie && m.an > 7) { const r = Math.min(4, Math.floor(m.vrep / 20)); const sal = EM(Math.round(R31_VOIES[m.voie][2] * [1, 1.3, 1.7, 2.3, 3.2][r] * (p.age >= 65 ? .5 : 1))); fx({ money: sal }); p.earned = (p.earned || 0) + sal; }
}

/* ---------- Statut, ruban, héritage ---------- */
powerRole = (orig => () => { const r = orig(); if (r) return r; const p = S.p, m = p && p.mage; if (!m || p.job) return r; if (m.an <= 7 && m.maison) return G(`Élève sorcier · Maison ${R31_MAISONS[m.maison][0]}`, `Élève sorcière · Maison ${R31_MAISONS[m.maison][0]}`); if (m.voie) return r31VoieT(); return r; })(powerRole);
ribbon = (orig => function () { const p = S.p, m = p && p.mage; if (m) { if (p.flags.r31heros) return G('Vainqueur du Mage Cendre', 'Vainqueure du Mage Cendre'); if (m.voie && m.vrep >= 80) return r31VoieT(); } return orig.apply(this, arguments); })(ribbon);
continueAs = (orig => function (kid) { const old = S.p, wasMage = !!(old && old.mage); const res = orig.apply(this, arguments); if (wasMage && chance(.75)) S.p.flags.r31herit = 1; return res; })(continueAs);
