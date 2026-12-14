/* ===== GALÈRE v6.02 — UNIVERS SPÉCIAUX, 3 : le space opera. Le futur lointain : l'humanité a colonisé la galaxie.
   L'Empire Solaire contre l'Alliance de l'Aube. Quatre voies : Gardien de l'Éther à lame-lumière (côté lumineux ou
   Abîme), contrebandier et chasseur de primes avec ton vaisseau, pilote de l'Empire ou de l'Alliance, politicien au
   Sénat galactique. Tout est inventé : planètes, ordres, armes, noms. Drôle au quotidien, épique dans les grands moments. ===== */
UNIVERSES.push(['space', 'Space opera', 'Une galaxie lointaine et des mondes inventés. République, puis Empire, puis chaos. Chevaliers à lame-lumière, contrebandiers et sénateurs véreux.', 2100]);
const R33_PL = { lyon: ['Lyrae', 'Tu nais sur Lyrae, une planète-ville où il pleut des publicités.'], kessar: ['Kessar', 'Tu nais sur Kessar, une planète désertique aux deux soleils, pleine de ferrailleurs.'], thalassa: ['Thalassa', 'Tu nais sur Thalassa, une planète-océan où l\'on vit sur des cités flottantes.'], brume: ['Brume-Noire', 'Tu nais sur Brume-Noire, une station minière accrochée à un astéroïde.'], aurelia: ['Aurélia', 'Tu nais sur Aurélia, la capitale dorée de la galaxie.'] };
const R33_PATH = {
  gardien: [['Initié de l\'Ordre', 'Initiée de l\'Ordre'], ['Apprenti Gardien', 'Apprentie Gardienne'], ['Gardien de l\'Éther', 'Gardienne de l\'Éther'], ['Maître Gardien', 'Maîtresse Gardienne'], ['Grand Maître de l\'Ordre', 'Grande Maîtresse de l\'Ordre']],
  abime: [['Disciple de l\'Abîme', 'Disciple de l\'Abîme'], ['Disciple de l\'Abîme', 'Disciple de l\'Abîme'], ['Lame de l\'Abîme', 'Lame de l\'Abîme'], ['Seigneur de l\'Abîme', 'Dame de l\'Abîme'], ['Seigneur Noir de l\'Abîme', 'Dame Noire de l\'Abîme']],
  contre: [['Petit contrebandier', 'Petite contrebandière'], ['Contrebandier', 'Contrebandière'], ['Contrebandier réputé', 'Contrebandière réputée'], ['Chasseur de primes redouté', 'Chasseuse de primes redoutée'], ['Légende des contrebandiers', 'Légende des contrebandiers']],
  pE: [['Cadet de l\'Empire', 'Cadette de l\'Empire'], ['Pilote de l\'Empire', 'Pilote de l\'Empire'], ['Lieutenant de l\'Empire', 'Lieutenante de l\'Empire'], ['Commandant de l\'Empire', 'Commandante de l\'Empire'], ['Amiral de la flotte impériale', 'Amirale de la flotte impériale']],
  pA: [['Cadet de l\'Alliance', 'Cadette de l\'Alliance'], ['Pilote de l\'Alliance', 'Pilote de l\'Alliance'], ['Lieutenant de l\'Alliance', 'Lieutenante de l\'Alliance'], ['Commandant de l\'Alliance', 'Commandante de l\'Alliance'], ['Amiral de la flotte de l\'Aube', 'Amirale de la flotte de l\'Aube']],
  senat: [['Délégué planétaire', 'Déléguée planétaire'], ['Sénateur', 'Sénatrice'], ['Sénateur influent', 'Sénatrice influente'], ['Chef du Sénat', 'Cheffe du Sénat'], ['Chancelier galactique', 'Chancelière galactique']]
};
const r33S = () => S.p && S.p.sp;
const r33Rank = () => { const s = r33S(); return s ? Math.min(4, Math.floor(s.rep / 20)) : 0; };
const r33Path = () => { const s = r33S(); return s ? (s.path === 'gardien' && s.ombre >= 60 ? 'abime' : s.path) : ''; };
const r33TP = () => { const s = r33S(), k = r33Path(); return k === 'pilote' ? (s.side === 'empire' ? 'pE' : 'pA') : k; };
const r33T = () => { const s = r33S(); if (!s || !s.path) return ''; return gt(((typeof r39Ladder === 'function' && r39Ladder(r33TP())) || R33_PATH[r33TP()])[r33Rank()]); };
const r33Gal = () => S.gal || (S.gal = { emp: 60, arme: 0, fin: 0 });
ACT_CATS.push(['espace', 'Galaxie']);

/* ---------- Naissance dans les étoiles ---------- */
newLife = (orig => (o = {}) => {
  const old = S && S.p, prevSp = old && old.sp;
  const r = orig(o);
  if (S.uni === 'space') {
    const k = (typeof R39_NEXT !== 'undefined' && R39_NEXT) || pick(Object.keys(R33_PL));
    S.p.sp = { pl: k, eth: clamp(rnd(5, 70) + (prevSp && o.parents ? Math.round(prevSp.eth * .5) : 0)), path: '', rep: 0, side: '', ombre: 0, ship: null, debt: 0, wanted: 0, droide: '', lame: 0 };
    if (!o.parents) { say(r39Intro(), 'big'); say(R33_PL[k][1], 'n'); }
  }
  return r;
})(newLife);

/* ---------- Le test de l'Ordre, la voie ---------- */
ev({ id: 'r33_test', title: 'La visite', keep: true, if: s => !!s.p.sp,
  t: () => G('Une femme en longue robe grise frappe à la porte. Elle porte une lame-lumière éteinte à la ceinture. « Je suis une Gardienne de l\'Éther. Votre fils fait léviter ses jouets depuis qu\'il marche. L\'Ordre aimerait le former. »', 'Une femme en longue robe grise frappe à la porte. Elle porte une lame-lumière éteinte à la ceinture. « Je suis une Gardienne de l\'Éther. Votre fille fait léviter ses jouets depuis qu\'elle marche. L\'Ordre aimerait la former. »'),
  c: [['Partir avec la Gardienne', () => { const s = r33S(); s.path = 'gardien'; s.rep = 5; fx({ happy: 8 }); return ['Tu dis au revoir à ta famille sur le quai du spatioport. Le vaisseau de l\'Ordre décolle. Par le hublot, ta planète devient une petite bille. Ta nouvelle vie commence.', 'big']; }],
    ['Rester avec ta famille', () => { S.p.flags.r33refus = 1; return ['Tu refuses. La Gardienne s\'incline et repart. Parfois, la nuit, tu sens encore l\'Éther vibrer autour de toi.', 'n']; }]] });
ev({ id: 'r33_voie', title: 'Ta voie', keep: true, if: s => !!s.p.sp,
  t: () => 'Tu as seize ans. Le spatioport est plein de recruteurs, de marchands douteux et de vaisseaux qui partent vers les étoiles. Que vas-tu faire de ta vie ?',
  c: [['Contrebandier, avec ton propre vaisseau', () => { const s = r33S(); s.path = 'contre'; s.ship = { n: pick(['Le Fer à Repasser', 'La Brouette Céleste', 'Le Dernier Espoir (bis)', 'La Comète Rouillée']), lvl: 1 }; s.debt = EM(20000); return [`Tu achètes ${s.ship.n}, un vaisseau d'occasion qui fume au décollage, avec un prêt de Madame Krell, la reine du marché noir de Kessar. Elle sourit beaucoup. Trop.`, 'big']; }],
    ['Pilote de l\'Empire Solaire', () => r33Pilote('empire')],
    ['Pilote de l\'Alliance de l\'Aube', () => r33Pilote('aube')],
    ['Politicien, jusqu\'au Sénat galactique', () => { const s = r33S(); s.path = 'senat'; s.rep = 5; return ['Tu te présentes à l\'élection de délégué de ta planète. Tu promets des routes spatiales gratuites. Tu gagnes. Bienvenue en politique.', 'big']; }]] });
function r33Pilote(side) { const s = r33S(); s.path = 'pilote'; s.side = side; s.rep = 3; return [side === 'empire' ? 'Tu t\'engages dans la flotte impériale. Uniforme blanc impeccable, discipline de fer, et une cantine étonnamment bonne.' : 'Tu rejoins l\'Alliance de l\'Aube dans une base secrète cachée dans un astéroïde. Uniformes dépareillés, vaisseaux rafistolés, et un moral d\'acier.', 'big']; }

/* ---------- Scènes par voie (chaque choix = [libellé, chance, réussite, échec]) ---------- */
const R33_SC = {
  gardien: [
    { t: 'L\'Ordre t\'envoie apaiser une guerre de clans sur Thalassa. Les deux chefs se détestent depuis trois générations à cause d\'un filet de pêche.', c: [['Négocier par la sagesse', .55, 'Tu les écoutes pendant trois jours. Ils finissent par partager le filet. Et leurs repas. L\'Ordre est fier de toi.', 'Ils se mettent d\'accord… pour te jeter à la mer. Tu nages jusqu\'au vaisseau.'], ['Montrer ta lame-lumière', .45, 'Tu allumes ta lame. Le silence se fait. Les deux chefs se serrent la main très vite.', 'Ta lame s\'allume, puis s\'éteint. Batterie faible. Le ridicule ne tue pas, mais presque.']] },
    { t: 'Un enfant sensible à l\'Éther est retenu par un marchand d\'esclaves sur Kessar. L\'Ordre interdit de s\'en mêler : « hors juridiction ».', c: [['Désobéir et libérer l\'enfant', .55, 'Tu libères l\'enfant et tous les autres captifs. Le Conseil te sermonne pendant une heure. Puis le Grand Maître te fait un clin d\'œil.', 'Tu libères l\'enfant, mais le Conseil te suspend pour un an. Tu ne regrettes rien.'], ['Racheter sa liberté', .7, 'Tu vides tes économies et tu rachètes la liberté de l\'enfant. Personne ne devrait avoir de prix. Tu le ramènes chez lui.', 'Le marchand double le prix au dernier moment. Tu repars sans l\'enfant, et ça te hante.']] },
    { t: 'Duel d\'entraînement contre ton maître, dans la salle des Échos. Il n\'a pas perdu un duel depuis quarante ans.', c: [['Attaquer avec fougue', .35, 'Tu le touches à l\'épaule. Il te regarde, surpris, puis éclate de rire. « Enfin. »', 'Il te désarme en un geste, sans même se lever de sa chaise.'], ['Lire ses mouvements dans l\'Éther', .5, 'Tu anticipes chaque coup. Le duel dure une heure. Match nul. Il s\'incline devant toi.', 'Tu lis ses mouvements, mais il les change. Il lit les tiens, lui.']] }
  ],
  abime: [
    { t: 'Ton maître de l\'Abîme t\'ordonne de détruire un village qui a caché des Gardiens.', c: [['Obéir', .7, 'Le village brûle. Ton pouvoir grandit. Tu ne te regardes plus dans les miroirs.', 'Les villageois résistent plus que prévu. Tu repars en sang, et ton maître est déçu.'], ['Épargner le village en secret', .4, 'Tu fais croire que le village est détruit. Quelque part au fond de toi, une lumière s\'est rallumée.', 'Ton maître découvre ta pitié. Il te punit d\'une façon que tu n\'oublieras jamais.']] }
  ],
  contre: [
    { t: 'Livraison de « pièces détachées » pour Madame Krell. Une patrouille impériale te fait signe de t\'arrêter pour un contrôle.', c: [['Bluffer au contrôle', .55, '« Des pièces de machine à laver, officier. » L\'officier hoche la tête et te laisse passer. Tu ne respires qu\'une fois en hyperespace.', 'L\'officier ouvre une caisse. Ce ne sont pas des pièces de machine à laver. Course-poursuite dans un champ d\'astéroïdes.'], ['Passer en force par le champ d\'astéroïdes', .45, 'Tu slalomes entre les rochers. La patrouille abandonne. Ton vaisseau a trois bosses de plus, mais la cargaison est livrée.', 'Un astéroïde t\'arrache un réacteur. Tu largues la cargaison pour t\'échapper. Madame Krell ne va pas aimer ça.']] },
    { t: 'Une prime : ramener vivant « Le Moustique », un pickpocket qui a volé la couronne d\'un gouverneur. Il se cache dans les bas-fonds de Lyrae.', c: [['Le traquer dans les bas-fonds', .5, 'Tu le retrouves dans un bar à karaoké, en train de chanter. Tu attends la fin de sa chanson, puis tu l\'emmènes. Prime touchée.', 'Il te vole ton portefeuille pendant que tu le cherches. Puis il disparaît.'], ['Lui proposer de partager la prime', .45, 'Il accepte : il se rend, tu touches la prime, il s\'évade la semaine suivante, et vous partagez. Le business du futur.', 'Il accepte, puis il te dénonce au gouverneur pour complicité. Bien joué.']] },
    { t: 'Ta cargaison du jour : quarante chèvres de l\'espace, pour un festival sur Aurélia. Elles mangent tout. Même les câbles.', c: [['Les nourrir en route', .6, 'Les chèvres arrivent en pleine forme. Le client t\'offre un fromage de chèvre de l\'espace. Il brille dans le noir.', 'Elles mangent le tableau de bord. Tu atterris à l\'instinct, au milieu des chèvres.'], ['Les enfermer dans la soute', .5, 'Calme total dans la soute. Livraison parfaite.', 'Elles mangent la porte de la soute. Puis la soute. Puis une partie du vaisseau.']] }
  ],
  pilote: [
    { t: 'Ton escadron doit escorter un convoi à travers la nébuleuse de Vesper. L\'ennemi y cache des chasseurs.', c: [['Ouvrir la voie en tête', .5, 'Tu repères l\'embuscade et tu la brises. Le convoi passe sans une égratignure. Ton commandant te cite à l\'ordre du jour.', 'Tu fonces dans l\'embuscade. Ton chasseur est touché. Tu t\'éjectes et tu attends les secours en chantant.'], ['Rester au contact du convoi', .65, 'Tu protèges le convoi coque contre coque. Tout le monde rentre. Personne ne parle de toi, mais tout le monde est vivant.', 'Les chasseurs ennemis te contournent. Deux cargos sont perdus.']] },
    { t: 'Grande bataille au-dessus de Brume-Noire. Le ciel est plein d\'explosions, de lasers et de cris dans la radio.', c: [['Attaquer le vaisseau amiral ennemi', .35, 'Tu passes sous ses boucliers et tu touches le réacteur. Le vaisseau amiral explose. La bataille bascule. Ton nom est sur toutes les ondes.', 'Ses canons te touchent. Tu te réveilles dans une capsule de survie, à la dérive, avec un mal de crâne galactique.'], ['Couvrir tes équipiers', .6, 'Tu sauves trois de tes équipiers. Ce soir, au mess, c\'est toi qui ne paies pas tes verres.', 'Tu en sauves deux. Le troisième ne rentre pas. Tu gardes son insigne dans ta poche.']] },
    { t: 'On t\'ordonne de bombarder une ville qui « abrite des ennemis ». Ce sont surtout des civils.', c: [['Refuser l\'ordre', .5, 'Tu refuses. Ton commandant te regarde longtemps, puis annule l\'ordre. Certains officiers ont encore une conscience.', 'Tu refuses. Cour martiale, et six mois de cachot. Tu dors bien, malgré tout.'], ['Tirer à côté, exprès', .6, 'Tu tires dans le désert. Le rapport dit « cible manquée ». La ville est intacte.', 'L\'enregistreur de vol te trahit. On t\'accuse d\'incompétence. Tu préfères ça.']] }
  ],
  senat: [
    { t: 'Débat au Sénat galactique : faut-il taxer les vaisseaux de plus de dix ans ? Ta planète en est pleine.', c: [['Faire un grand discours', .5, 'Ton discours fait pleurer la moitié du Sénat. La taxe est rejetée. Ta planète t\'adore.', 'Ton micro coupe au moment clé. Un sénateur rival en profite pour faire passer la taxe.'], ['Négocier dans les couloirs', .6, 'Trois dîners, deux promesses, un échange de votes. La taxe est enterrée. C\'est ça, la politique.', 'Tu promets trop de choses à trop de gens. Tout le monde te déteste un peu.']] },
    { t: 'Un lobbyiste de la Guilde minière te propose une « contribution » pour voter une loi qui détruirait une planète-forêt.', c: [['Refuser et le dénoncer', .5, 'Le scandale éclate. Trois sénateurs tombent. Toi, tu montes.', 'Ta dénonciation se retourne contre toi : on t\'accuse de mentir. Tu passes des mois à te défendre.'], ['Accepter l\'argent', .7, 'Tu votes la loi. Ton compte est bien rempli. La planète-forêt est rasée. Tu changes de sujet quand on t\'en parle.', 'Un journaliste a tout filmé. Tu passes en direct dans tous les systèmes, en train de compter les billets.']] }
  ]
};
function r33Res(ch, k) {
  const s = r33S(); if (!s) return ['…', 'n'];
  const [, pp, ok, ko] = ch, w = r33Rank();
  if (chance(Math.min(.9, pp + s.rep / 400))) {
    s.rep = clamp(s.rep + rnd(3, 7)); fx({ happy: 4 });
    if (s.path === 'contre') { const g = EM(rnd(3, 15) * 1000 * (1 + (s.ship ? s.ship.lvl - 1 : 0) * .4)); fx({ money: g }); say(`Paiement : ${fmt(g)}.`, 'g', 'Galaxie'); }
    if (s.path === 'senat' && k === 1 && ch[0].startsWith('Accepter')) { const g = EM(80000); fx({ money: g }); s.ombre += 5; }
    if (s.path === 'pilote') { const gal = r33Gal(); gal.emp = clamp(gal.emp + (s.side === 'empire' ? 2 : -2)); }
    if (r33Rank() > w) say(`PROMOTION : tu deviens ${lc1(r33T())}.`, 'big', 'Galaxie');
    return [ok, 'g'];
  }
  s.rep = clamp(s.rep - 3); fx({ happy: -4, health: -rnd(0, 8) }); if (s.path === 'contre') s.wanted++;
  return [ko, 'b'];
}
ev({ id: 'r33_mission', title: 'Mission', keep: true, if: s => !!(s.p.sp && s.p.sp.path),
  init: () => { const L = R33_SC[r33Path()] || R33_SC.contre; return { i: rnd(0, L.length - 1), p: r33Path() }; },
  t: (s, c) => (R33_SC[c.p] || R33_SC.contre)[c.i].t,
  c: [0, 1].map(k => [(s, c) => (R33_SC[c.p] || R33_SC.contre)[c.i].c[k][0], (s, c) => r33Res((R33_SC[c.p] || R33_SC.contre)[c.i].c[k], k)]) });

/* ---------- Le menu ---------- */
ACTIVITIES.push({ id: 'r33_galaxie', cat: 'espace', ic: 'globe', n: () => r33T() || 'Ta vie dans la galaxie', d: () => { const s = r33S(); return s ? `Planète natale : ${R33_PL[s.pl][0]}` : ''; }, w: 'free', ok: p => !!p.sp && p.age >= 6, why: () => 'Univers space opera uniquement', menu: () => r33Menu() });
function r33Menu() {
  const p = S.p, s = p.sp, L = [], path = s.path;
  if (!path && p.age >= 16) L.push({ n: 'Choisir ta voie', d: 'Contrebandier, pilote, politicien', run: () => { queue('r33_voie'); return ['', 'q']; } });
  if (path && p.age >= (path === 'gardien' ? 8 : 16)) L.push({ n: { gardien: 'Partir en mission pour l\'Ordre', contre: 'Accepter un contrat', pilote: 'Partir en mission avec ton escadron', senat: 'Siéger au Sénat' }[path] || 'Mission', d: r33T(), danger: path !== 'senat' ? 1 : 0, run: () => { if (lim('r33mis', 3)) return ['Assez d\'aventures pour cette année.', 'x']; queue('r33_mission'); return ['', 'q']; } });
  if (path === 'gardien') {
    L.push({ n: 'Méditer dans l\'Éther', d: `Sensibilité : ${s.eth}/100`, run: () => { if (lim('r33med', 2)) return ['Ton esprit a besoin de repos.', 'x']; s.eth = clamp(s.eth + rnd(2, 5)); s.ombre = Math.max(0, s.ombre - 5); fx({ happy: 3 }); return [pick(['Tu médites des heures dans le jardin du temple. Tu sens chaque être vivant autour de toi. Même le moustique.', 'Les yeux fermés, tu fais léviter vingt pierres. Puis tu éternues. Vingt pierres tombent.']), 'g']; } });
    L.push({ n: 'Laisser parler ta colère', d: 'Plus de pouvoir, plus vite', danger: 1, run: () => { if (lim('r33col', 1)) return ['Ta colère est retombée, pour cette année.', 'x']; s.ombre = clamp(s.ombre + rnd(10, 20)); s.eth = clamp(s.eth + 6); s.rep = clamp(s.rep + 4); if (s.ombre >= 60 && !p.flags.r33chute) { p.flags.r33chute = 1; say('Tes yeux ont changé de couleur. L\'Abîme t\'a pris. Les Gardiens ne te reconnaissent plus.', 'big', 'Galaxie'); } return ['Tu laisses ta rage exploser. Ta puissance est immense. Le sol se fissure sous tes pieds. Une petite voix te dit que ce n\'est pas toi. Tu ne l\'écoutes pas.', 'n']; } });
    if (!s.lame && p.age >= 12) L.push({ n: 'Construire ta lame-lumière', d: 'Le rite de passage de l\'Ordre', run: () => { s.lame = 1; s.rep = clamp(s.rep + 5); return ['Tu passes trois jours dans les grottes de cristal. Ta lame s\'allume enfin, d\'une couleur qui n\'appartient qu\'à toi. Ton maître hoche la tête.', 'big']; } });
    if (s.ombre >= 60) L.push({ n: 'Revenir vers la lumière', d: 'Le chemin le plus dur', run: () => { if (lim('r33ret', 1)) return ['Ce chemin se fait pas à pas. Un par an.', 'x']; if (chance(.35)) { s.ombre = 30; p.flags.r33chute = 0; fx({ happy: 10 }); return ['Tu éteins ta lame rouge sang et tu t\'agenouilles devant le temple. Les Gardiens t\'ouvrent la porte. La rédemption est possible.', 'big']; } return [G('L\'Abîme te retient. Tu n\'es pas encore prêt à le quitter.', 'L\'Abîme te retient. Tu n\'es pas encore prête à le quitter.'), 'b']; } });
  }
  if (path === 'contre' && s.ship) {
    L.push({ n: `Améliorer ${s.ship.n}`, d: `Niveau ${s.ship.lvl} · ${fmt(EM(15000 * s.ship.lvl))}`, run: () => { const c = EM(15000 * s.ship.lvl); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; if (s.ship.lvl >= 5) return ['Ton vaisseau est déjà le plus rapide de la galaxie. Enfin, presque.', 'x']; fx({ money: -c }); s.ship.lvl++; return [pick(['Nouveaux réacteurs, nouveaux boucliers. Le vaisseau ne fume plus au décollage. Enfin, moins.', 'Tu installes un hyperpropulseur de contrebande. Il est illégal dans douze systèmes. Il est génial.']), 'g']; } });
    if (s.debt > 0) L.push({ n: 'Rembourser Madame Krell', d: `Dette : ${fmt(s.debt)}`, run: () => { const c = Math.min(p.money, s.debt); if (!c) return ['Tu n\'as pas un crédit.', 'x']; fx({ money: -c }); s.debt -= c; return [s.debt > 0 ? 'Tu rembourses une partie. Madame Krell sourit. Ce sourire te glace toujours autant.' : 'Dette remboursée ! Madame Krell te serre la main. Elle te propose déjà un nouveau prêt.', 'g']; } });
  }
  if (path === 'pilote' && r33Rank() >= 1) L.push({ n: s.side === 'empire' ? 'Déserter pour l\'Alliance' : 'Trahir pour l\'Empire', d: 'Changer de camp', danger: 1, run: () => { s.side = s.side === 'empire' ? 'aube' : 'empire'; s.rep = Math.round(s.rep / 2); return [s.side === 'aube' ? 'Tu voles un chasseur impérial et tu files vers la base de l\'Alliance. Ils te reçoivent avec méfiance, puis avec des accolades.' : 'Tu livres les coordonnées d\'une base à l\'Empire. Une médaille, un grade, et beaucoup de fantômes la nuit.', 'big']; } });
  if (path === 'senat' && r33Rank() >= 3 && !p.flags.r33coup) L.push({ n: 'Préparer un coup d\'État', d: 'Le pouvoir absolu', danger: 1, run: () => { queue('r33_coup'); return ['', 'q']; } });
  if (!s.droide && p.age >= 10) L.push({ n: 'Acheter un droïde', d: fmt(EM(2000)), run: () => { const c = EM(2000); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c, happy: 6 }); s.droide = pick(['Boulon', 'Tic-Tac', 'K-Rouille', 'Gamelle']); return [`Tu achètes ${s.droide}, un droïde d'occasion qui parle trop, sauf quand on lui pose une question utile. Tu l'adores déjà.`, 'g']; } });
  if (path && p.age >= 17) L.push({ n: 'Changer de voie', d: 'Une nouvelle vie dans les étoiles', run: () => { s.path = ''; s.rep = 0; s.side = ''; return ['Tu tournes la page. La galaxie est grande, et tu as encore le temps.', 'n']; } });
  return L;
}

/* ---------- Grands moments ---------- */
ev({ id: 'r33_krell', title: 'Madame Krell', keep: true, if: s => !!s.p.sp,
  t: () => `Deux gros bras de Madame Krell t'attendent à côté de ton vaisseau. « Madame s'inquiète pour sa dette. ${fmt(r33S().debt)}. Elle aimerait être rassurée. Maintenant. »`,
  c: [['Payer ce que tu peux', () => { const s = r33S(); const c = Math.min(S.p.money, s.debt); fx({ money: -c }); s.debt -= c; return [s.debt > 0 ? 'Tu paies ce que tu peux. Ils repartent, mais ils reviendront. Ils reviennent toujours.' : 'Tu paies tout. Ils ont l\'air presque déçus.', 'n']; }],
    ['Leur proposer un service', () => { const s = r33S(); s.debt = Math.round(s.debt * .6); s.wanted += 2; return ['Tu acceptes de livrer « un colis » pour Madame Krell. Le colis respire. Tu ne poses pas de question. Ta dette diminue.', 'n']; }],
    ['Décoller en catastrophe', () => { const s = r33S(); if (chance(.5)) { s.debt = Math.round(s.debt * 1.3); return ['Tu décolles sous leurs tirs. Ta dette augmente de 30 %, « pour le dérangement ».', 'b']; } fx({ health: -15 }); return ['Ils te rattrapent. Tu te réveilles dans une benne de Kessar, avec deux côtes cassées et un message : « Prochaine fois, c\'est le vaisseau. »', 'b']; }]] });
ev({ id: 'r33_abime', title: 'La tentation', keep: true, if: s => !!s.p.sp,
  t: () => 'Une voix glisse dans tes rêves. Celle d\'un Seigneur de l\'Abîme. « Ton Ordre te bride. Avec moi, tu aurais le pouvoir de sauver tous ceux que tu aimes. Et de punir les autres. »',
  c: [['Le repousser', () => { const s = r33S(); s.ombre = Math.max(0, s.ombre - 10); s.rep = clamp(s.rep + 5); return ['Tu te réveilles en sueur, mais libre. Ton maître te regarde au petit déjeuner et te dit simplement : « Bien. »', 'g']; }],
    ['L\'écouter, juste un peu', () => { const s = r33S(); s.ombre = clamp(s.ombre + 25); s.eth = clamp(s.eth + 8); return ['Tu l\'écoutes. Il a des arguments. Ta lame te paraît soudain plus lourde, et plus froide.', 'n']; }]] });
ev({ id: 'r33_arme', title: 'Le Marteau Solaire', keep: true, if: s => !!s.p.sp && !r33Gal().fin,
  t: () => 'L\'Empire a terminé le Marteau Solaire, une station capable de détruire une planète entière. Il vise Thalassa. L\'Alliance lance tout ce qu\'elle a dans une dernière attaque.',
  c: [[s => r33S().path === 'pilote' && r33S().side === 'empire' ? 'Défendre la station' : 'Attaquer la station', () => r33Final(0)],
    [s => r33S().path === 'pilote' && r33S().side === 'empire' ? 'Saboter la station de l\'intérieur' : 'Évacuer les civils de Thalassa', () => r33Final(1)]] });
function r33Final(alt) {
  const s = r33S(), gal = r33Gal(), emp = s.path === 'pilote' && s.side === 'empire'; gal.fin = 1;
  if (emp && !alt) { if (chance(.4)) { gal.emp = 100; s.rep = clamp(s.rep + 25); return ['L\'attaque de l\'Alliance échoue. Le Marteau Solaire frappe. Thalassa n\'est plus qu\'un souvenir. On te décore. Tu jettes ta médaille dans un recycleur, le soir même.', 'big']; } gal.emp = 20; fx({ health: -20 }); return ['La station explose derrière toi. Tu t\'en sors dans un chasseur en flammes. L\'Empire vient de perdre la guerre.', 'b']; }
  const ok = chance(Math.min(.8, .35 + s.rep / 200 + (alt ? .15 : 0)));
  if (ok) { gal.emp = alt && emp ? 15 : 10; s.rep = clamp(s.rep + (alt ? 20 : 35)); S.p.flags.r33heros = 1; fx({ happy: 20 }); return [alt ? (emp ? 'Tu sabotes le réacteur central. La station implose avant de tirer. Personne ne saura que c\'est un officier impérial qui a sauvé Thalassa. Toi, tu sais.' : 'Tu fais évacuer des milliers de civils de Thalassa. La station est détruite par l\'Alliance. Sur une cité flottante, on baptise une école à ton nom.') : 'Tu plonges dans la tranchée de la station, sous un déluge de tirs. Un seul tir, au bon endroit. Le Marteau Solaire explose dans une lumière blanche. Toute la galaxie a vu ça.', 'big']; }
  if (S.p.st.health < 35 && chance(.5)) { die('aux commandes de ton vaisseau, pendant l\'attaque du Marteau Solaire. Ton nom est gravé sur le mémorial de l\'Alliance.'); return ['…', 'x']; }
  fx({ health: -25, happy: -10 }); gal.emp = chance(.5) ? 80 : 30; return [gal.emp > 50 ? 'L\'attaque échoue. Tu t\'échappes de justesse. L\'Empire est plus fort que jamais.' : G('Tu es touché et tu t\'éjectes. D\'autres réussissent là où tu as échoué : la station explose. La guerre est presque gagnée.', 'Tu es touchée et tu t\'éjectes. D\'autres réussissent là où tu as échoué : la station explose. La guerre est presque gagnée.'), 'b'];
}
ev({ id: 'r33_coup', title: 'Le coup d\'État', keep: true, if: s => !!s.p.sp,
  t: () => 'Tu as les votes, les généraux et les médias. Il suffit d\'un mot, et le Chancelier tombe. Le Sénat deviendrait une formalité. La galaxie serait à toi.',
  c: [['Passer à l\'action', () => { const s = r33S(); S.p.flags.r33coup = 1; if (chance(.4)) { s.rep = 100; s.ombre += 30; S.p.flags.r33emp = 1; fx({ happy: 15 }); return [G('Le Chancelier est arrêté en pleine séance. Le lendemain, tu te proclames Empereur de la galaxie. La foule applaudit. Certains par peur.', 'Le Chancelier est arrêté en pleine séance. Le lendemain, tu te proclames Impératrice de la galaxie. La foule applaudit. Certains par peur.'), 'big']; } return arrest(rnd(10, 25), G('Un de tes généraux te trahit. Tu es arrêté devant le Sénat, sous les huées.', 'Un de tes généraux te trahit. Tu es arrêtée devant le Sénat, sous les huées.'), null); }],
    ['Renoncer', () => { S.p.flags.r33coup = 1; const s = r33S(); s.rep = clamp(s.rep + 5); return ['Tu renonces. La démocratie est lente, bête et pénible. Mais c\'est la seule qui te laisse dormir.', 'n']; }]] });

/* ---------- L'année ---------- */
crimeYear = (orig => () => { orig(); r33Year(); })(crimeYear);
function r33Year() {
  const p = S.p, s = p && p.sp; if (!s || S.dead || p.prison) return; const gal = r33Gal();
  if (p.age === 8 && s.eth >= 55 && !s.path && !p.flags.r33refus) { queue('r33_test'); return; }
  if (!gal.fin) { gal.emp = clamp(gal.emp + rnd(-4, 4)); if (yearNow() >= 2160 && chance(.25)) say(pick(['Infos galactiques : l\'Empire Solaire annonce une nouvelle taxe sur l\'oxygène. Les planètes pauvres respirent moins.', 'Infos galactiques : l\'Alliance de l\'Aube a fait sauter un dépôt de carburant impérial. Le prix de l\'hyperespace grimpe.', 'Infos galactiques : un Gardien de l\'Éther a arrêté un astéroïde qui fonçait sur une colonie. À mains nues. Enfin, à esprit nu.', 'Infos galactiques : la course de modules de Kessar a encore fait trois disparus. Les paris sont ouverts pour la prochaine.']), 'n', 'Galaxie'); }
  if (p.age >= 18 && !gal.fin && yearNow() >= 2251 && chance(.08) && s.path) { queue('r33_arme'); return; }
  const L = [];
  if (s.path === 'gardien' && p.age >= 14) L.push('r33_abime');
  if (s.path === 'contre' && s.debt > 0) L.push('r33_krell', 'r33_krell');
  if (s.path === 'contre' && s.wanted >= 5 && chance(.3)) { s.wanted = 0; queue('r33_arrest'); return; }
  if (L.length && chance(.35)) queue(pick(L));
  if (s.path === 'contre' && s.debt > 0) s.debt = Math.round(s.debt * 1.08);
  if (s.path && s.path !== 'contre' && p.age >= 16) { const sal = EM(Math.round({ gardien: 8000, pilote: 30000, senat: 55000 }[s.path] * [1, 1.3, 1.7, 2.3, 3.5][r33Rank()])); fx({ money: sal }); p.earned = (p.earned || 0) + sal; }
}
ev({ id: 'r33_arrest', title: 'Contrôle impérial', keep: true, if: s => !!s.p.sp,
  t: () => 'Ton vaisseau est arraisonné par un croiseur impérial. Ton visage est sur l\'avis de recherche, juste en dessous du mot « RÉCOMPENSE ».',
  c: [['Te rendre', () => arrest(rnd(2, 6), 'Tu te rends. On te transfère dans un pénitencier en orbite autour d\'une géante gazeuse.', null)],
    ['Sauter en hyperespace sans calculer', () => { if (chance(.5)) return ['Tu sautes à l\'aveugle. Tu ressors à l\'autre bout de la galaxie, au milieu d\'un banc de baleines spatiales. Mais tu es libre.', 'big']; fx({ health: -20 }); return arrest(rnd(3, 8), 'Le saut rate. Ton vaisseau s\'écrase sur la lune la plus proche. Les impériaux te ramassent à la petite cuillère.', null); }]] });

/* ---------- Statut, ruban ---------- */
powerRole = (orig => () => { const r = orig(); if (r) return r; const p = S.p, s = p && p.sp; if (!s || p.job) return r; if (p.flags.r33emp) return G('Empereur de la galaxie', 'Impératrice de la galaxie'); if (s.path && (p.age >= 16 || s.path === 'gardien')) return r33T(); return r; })(powerRole);
ribbon = (orig => function () { const p = S.p, s = p && p.sp; if (s) { if (p.flags.r33emp) return G('Empereur de la galaxie', 'Impératrice de la galaxie'); if (p.flags.r33heros) return G('Héros de la galaxie', 'Héroïne de la galaxie'); if (s.path && r33Rank() >= 4) return r33T(); } return orig.apply(this, arguments); })(ribbon);
status = (orig => () => { const r = orig(); const p = S.p; if (S.uni === 'space' && p && p.sp && !S.dead && !p.prison) { const i = r.lastIndexOf(' · '); if (i > 0) return `${r.slice(0, i)} · 🪐 ${p.city}, ${R33_PL[p.sp.pl][0]}`; } return r; })(status);
