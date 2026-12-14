/* ===== GALÈRE v6.01 — l'école de magie, suite : nouveaux cours (divination, runes, alchimie, langage des créatures),
   profs bizarres, bal de l'hiver, Tournoi des Trois Écoles, plus de missions pour chaque carrière, et l'amour chez les
   sorciers : crush à l'Académie, philtre d'amour (une manipulation qui finit mal), couple sorcier et Sans-Don, mariage
   sorcier dans la forêt de Brocéliande. ===== */
R31_COURS.push(
  { t: 'Cours de divination. La professeure lit l\'avenir dans les feuilles de thé. Dans les tiennes, elle voit « un grand malheur ». Elle voit ça dans toutes les tasses.', c: [
    ['Prendre la prédiction au sérieux', .6, 'Tu interprètes tes feuilles avec tant de conviction que la prof en pleure. Tu prédis la météo du lendemain. Elle est juste.', 'Tu prédis la fin du monde pour jeudi. Jeudi, il ne se passe rien. La prof est déçue.'],
    ['Inventer un avenir génial', .5, 'Tu prédis à ton voisin qu\'il trouvera un trésor. Il trouve dix pièces sous son lit. La prof te met la note maximale.', 'Tu en fais trop. La prof te prédit à toi une semaine de retenue. Elle a raison.']] },
  { t: 'Cours de runes anciennes. Il faut traduire une pierre gravée trouvée près de Carnac. Les symboles bougent quand on ne les regarde pas.', c: [
    ['Traduire patiemment, symbole par symbole', .65, 'Tu déchiffres le texte : c\'est une recette de crêpes vieille de trois mille ans. Le professeur est bouleversé.', 'Tu traduis de travers et tu invoques par erreur un petit nuage de pluie au-dessus de ta tête. Il te suit toute la journée.'],
    ['Copier sur la Chouette d\'à côté', .45, 'Elle a tout bon, et toi aussi. Ta conscience, elle, a un moins.', 'Elle avait tout faux. Vous avez tous les deux traduit une liste de courses.']] },
  { t: 'Cours d\'alchimie. Le but : transformer du plomb en or. Personne n\'y est jamais arrivé, mais le professeur y croit encore.', c: [
    ['Suivre la formule à la lettre', .55, 'Ton plomb devient doré pendant trois secondes. Le professeur crie de joie, puis ça redevient du plomb. C\'est quand même un record.', 'Ton plomb devient du fromage. Le professeur le goûte, pensif. « Intéressant. »'],
    ['Improviser', .35, 'Tu obtiens une pépite d\'or minuscule. Le professeur s\'évanouit. La pépite est exposée dans la vitrine de l\'Académie.', 'Ton chaudron fond, la table fond, et un peu le plancher aussi.']] },
  { t: 'Cours de langage des créatures. Aujourd\'hui, il faut discuter avec un vieux crapaud philosophe qui ne parle qu\'en énigmes.', c: [
    ['Répondre par une autre énigme', .5, 'Le crapaud rit, ce qui est rare et assez dégoûtant. Il te révèle trois secrets du château.', 'Ton énigme est mauvaise. Le crapaud te tourne le dos et refuse de te parler jusqu\'à Noël.'],
    ['L\'écouter sans rien dire', .65, 'Le crapaud parle pendant une heure. Tu apprends plus qu\'en un an de cours. Il te nomme « petit sage ».', 'Il parle pendant une heure. Tu t\'endors. Il le prend très mal.']] }
);
R31_TRAV.veilleur.push({ t: 'Une secte de Cendreux recrute des adolescents dans un camp de vacances, en Ardèche.', c: [['Infiltrer le camp comme moniteur', .5, 'Tu animes des veillées le jour et tu démantèles la secte la nuit. Les ados rentrent chez eux, sains et saufs, et un peu meilleurs en chants scouts.', 'Les Cendreux te reconnaissent dès le premier feu de camp. Tu t\'enfuis en canoë.'], ['Donner l\'assaut à l\'aube', .55, 'Assaut éclair, zéro blessé. Les Cendreux sont arrêtés en pyjama. Les ados trouvent ça « trop stylé ».', 'L\'assaut tourne mal. Les Cendreux s\'enfuient par un portail, il faudra recommencer.']] });
R31_TRAV.bureau.push({ t: 'Un dragon a été aperçu au-dessus de l\'autoroute A7, un jour de grands départs. Trois cents témoins, et autant de téléphones.', c: [['Lancer un sortilège de brouillard sur toute la vallée', .5, 'Le brouillard couvre tout. Les témoins se souviennent d\'un « gros nuage bizarre ». Ton chef t\'offre un café.', 'Le brouillard provoque un carambolage de caravanes. Il faut maintenant effacer aussi l\'accident.'], ['Annoncer un lâcher de montgolfières', .55, 'Tu organises un vrai lâcher de montgolfières le lendemain pour couvrir l\'histoire. Les gens adorent.', 'Personne ne croit à une montgolfière qui crache du feu. Le dossier remonte jusqu\'au Grand Chancelier.']] });
R31_TRAV.prof.push({ t: 'C\'est le jour de l\'inspection. L\'inspecteur des Arcanes s\'assied au fond de ta classe et sort un carnet.', c: [['Faire ton meilleur cours', .6, 'Ton cours est brillant. L\'inspecteur range son carnet et te demande s\'il peut revenir, juste pour le plaisir.', 'Un élève transforme l\'inspecteur en lapin. Il est très mécontent, même une fois redevenu humain.'], ['Ensorceler discrètement le carnet', .4, 'Le carnet n\'écrit que des compliments. Tu obtiens la meilleure note de l\'histoire de l\'Académie.', 'L\'inspecteur remarque le sortilège. Il note : « Créatif, mais malhonnête. »']] });
R31_TRAV.potion.push({ t: 'Une épidémie de grippe des dragons touche les sorciers de Rennes. Il faut une potion de guérison, et vite.', c: [['Travailler jour et nuit', .6, 'Trois nuits blanches, mille fioles. L\'épidémie s\'arrête. La ville te remet la clé de la cité magique.', 'Tu travailles si dur que tu attrapes la grippe des dragons. Tu éternues du feu pendant une semaine.'], ['Tester une recette expérimentale', .45, 'Ta recette guérit en une heure. Tu deviens célèbre dans tout le monde magique.', 'Ta potion guérit la grippe, mais rend les cheveux roses. Toute la ville de Rennes est rose pendant un mois.']] });
R31_TRAV.journal.push({ t: 'Tu obtiens une interview exclusive avec une célèbre joueuse de Volée qui vient de prendre sa retraite.', c: [['Poser les vraies questions', .55, 'Elle te révèle les matchs truqués de la ligue. Ton article fait scandale, et il est cité pendant des années.', 'Elle se vexe et quitte l\'interview. Tu publies un article sur sa coupe de cheveux.'], ['Rester gentil et léger', .7, 'Elle se détend et raconte des anecdotes hilarantes. Les lecteurs adorent.', 'L\'article est si gentil que ton rédacteur en chef le juge « publireportage ». Retour aux chiens écrasés.']] });
R31_TRAV.crea.push({ t: 'Un hippogriffe de ta réserve refuse de se laisser approcher depuis qu\'un visiteur l\'a insulté.', c: [['Lui faire la révérence pendant une heure', .6, 'Au bout d\'une heure, il incline la tête à son tour. Vous êtes amis pour la vie.', 'Il te mord le chapeau. Tu continues la révérence, sans chapeau.'], ['Le soudoyer avec des furets séchés', .5, 'Il adore les furets séchés. Il te laisse même le monter.', 'Il prend les furets séchés et il part. Il est malin.']] });
EV.r31_travail.init = () => ({ i: rnd(0, R31_TRAV[r31M().voie].length - 1) });
EV.r31_travail.t = (s, c) => (R31_TRAV[r31M().voie][c.i || 0] || R31_TRAV[r31M().voie][0]).t;
EV.r31_travail.c = [0, 1].map(k => [(s, c) => (R31_TRAV[r31M().voie][c.i || 0] || R31_TRAV[r31M().voie][0]).c[k][0], (s, c) => {
  const m = r31M(), ch = (R31_TRAV[m.voie][c.i || 0] || R31_TRAV[m.voie][0]).c[k]; const was = Math.floor(m.vrep / 20);
  if (chance(ch[1] + m.niv / 300)) { m.vrep = clamp(m.vrep + rnd(3, 7)); fx({ happy: 3 }); const now = Math.floor(m.vrep / 20); if (now > was && now <= 4) say(`PROMOTION : tu deviens ${lc1(r31VoieT())}.`, 'big', 'Magie'); return [ch[2], 'g']; }
  m.vrep = clamp(m.vrep - 2); fx({ happy: -3 }); return [ch[3], 'b'];
}]);

/* ---------- Profs bizarres, bal, tournoi ---------- */
ev({ id: 'r32_prof', title: 'Un drôle de prof', keep: true, if: s => !!s.p.mage,
  init: () => ({ k: pick(['dort', 'fantome', 'mort', 'chat']) }),
  t: (s, c) => ({ dort: 'Le professeur Morvan s\'endort en plein cours depuis 1974. Personne n\'ose le réveiller. Les élèves font cours eux-mêmes, en chuchotant.', fantome: 'Ton professeur d\'histoire de la magie est un fantôme. Il est mort il y a deux siècles, mais il ne s\'en est pas rendu compte. Personne n\'a osé lui dire.', mort: 'La professeure de divination prédit ta mort chaque semaine, à chaque cours, avec beaucoup d\'émotion. Tu es toujours là.', chat: 'Le nouveau professeur de métamorphose passe la moitié de ses cours sous forme de chat. Il dit que c\'est « pédagogique ». Il dort surtout sur le radiateur.' })[c.k],
  c: [['En profiter', (s, c) => { const m = r31M(); m.notes = clamp(m.notes - 3); fx({ happy: 5 }); return [({ dort: 'Tu organises un tournoi de cartes au fond de la classe. Le professeur ronfle en rythme.', fantome: 'Tu sèches son cours. Il ne s\'en rend pas compte non plus.', mort: 'Tu paries avec tes amis sur la façon dont elle va te tuer cette semaine. Tu gagnes souvent.', chat: 'Tu lui grattes le menton. Il ronronne. Tu as un vingt.' })[c.k], 'g']; }],
    ['Essayer de l\'aider', (s, c) => { const m = r31M(); m.niv = clamp(m.niv + 2); m.pts += 10; return [({ dort: 'Tu lui glisses une potion de réveil dans son thé. Il se réveille, regarde la date, et pleure. Puis il fait le meilleur cours de l\'année.', fantome: 'Tu lui annonces doucement qu\'il est mort. Il réfléchit, hausse les épaules, et continue son cours. Au moins, il est au courant.', mort: 'Tu lui prédis à ton tour une longue vie heureuse. Elle pleure de joie et arrête de prédire des morts. Pendant une semaine.', chat: 'Tu lui achètes un coussin. Il le prend très bien, et il t\'enseigne la métamorphose en chat. Tu réussis l\'oreille gauche.' })[c.k], 'g']; }]] });
ev({ id: 'r32_bal', title: 'Le bal de l\'hiver', keep: true, if: s => !!s.p.mage,
  t: () => 'Le bal de l\'hiver approche. La grande salle sera couverte de neige magique, un orchestre de fantômes jouera jusqu\'à minuit, et tout le monde cherche un cavalier ou une cavalière.',
  c: [[s => s.p.rels.some(r => r.alive && r.type === 'lover') ? 'Y aller avec ton amoureux ou ton amoureuse' : 'Inviter la personne qui te plaît', () => { const lv = S.p.rels.find(r => r.alive && r.type === 'lover'); if (lv) { lv.rel = clamp(lv.rel + 10); fx({ happy: 10 }); return [`Vous dansez toute la nuit sous la neige magique. Au dernier slow, ${lv.first} te dit que c'est la plus belle soirée de sa vie.`, 'big']; } if (chance(.45 + (S.p.st.looks - 50) / 200)) { r32NewLove('bal'); fx({ happy: 12 }); return ['La personne dit oui ! Vous ouvrez le bal, très mal, en vous marchant sur les pieds. Personne ne vous oubliera. Au dernier slow, vous ne dites plus rien.', 'big']; } fx({ happy: -6 }); return ['La personne y va déjà avec quelqu\'un d\'autre. De ta maison rivale. Tu y vas quand même, avec ton fantôme préféré.', 'b']; }],
    ['Y aller avec un ami', () => { fx({ happy: 6 }); return ['Vous y allez en amis, vous dansez n\'importe comment, et vous finissez dans les cuisines avec les elfes de service à manger de la bûche. La meilleure soirée possible.', 'g']; }],
    ['Rester au dortoir', () => ['Tu restes au dortoir avec un livre. Tu entends la musique au loin. Tu te dis que tu iras l\'an prochain.', 'n']]] });
ev({ id: 'r32_tournoi', title: 'Le Tournoi des Trois Écoles', keep: true, if: s => !!s.p.mage,
  t: () => 'Cette année, l\'Académie accueille le Tournoi des Trois Écoles : l\'Institut glaciaire de Tromsø et la Scola dei Venti de Venise envoient leurs meilleurs élèves. Un champion par école. Tu poses ta candidature ?',
  c: [['Poser ta candidature', () => { const m = r31M(); if (chance(.3 + m.niv / 200)) { m.tour = { n: 1, sc: 0 }; queue('r32_epreuve'); return [G('Le Vieux Chêne prononce ton nom. Tu es le champion de Brocéliande ! La grande salle explose. Ton estomac aussi.', 'Le Vieux Chêne prononce ton nom. Tu es la championne de Brocéliande ! La grande salle explose. Ton estomac aussi.'), 'big']; } return ['Le Vieux Chêne choisit quelqu\'un d\'autre. Tu supporteras ton champion depuis les tribunes, avec un bonnet aux couleurs de l\'Académie.', 'n']; }],
    ['Regarder depuis les tribunes', () => { fx({ happy: 4 }); return ['Tu suis le tournoi depuis les tribunes, avec du chocolat chaud. Brocéliande finit deuxième. Les Vénitiens font la fête toute la nuit.', 'n']; }]] });
const R32_EPR = [
  { t: 'Première épreuve : récupérer un œuf d\'or gardé par une vouivre, le serpent ailé des légendes.', c: [['Voler autour d\'elle sur un balai', .5], ['L\'endormir avec une berceuse', .55]] },
  { t: 'Deuxième épreuve : traverser le labyrinthe de brume de la forêt de Paimpont, où les illusions prennent le visage de tes peurs.', c: [['Fermer les yeux et suivre ton instinct', .5], ['Dissiper les illusions une par une', .55]] },
  { t: 'Épreuve finale : un duel contre les champions de Tromsø et de Venise, sous le regard de tout le monde magique.', c: [['Attaquer avec tout ce que tu as', .45], ['Jouer la défense et la ruse', .5]] }
];
ev({ id: 'r32_epreuve', title: 'Le Tournoi', keep: true, if: s => !!(s.p.mage && s.p.mage.tour),
  t: () => R32_EPR[r31M().tour.n - 1].t,
  c: [0, 1].map(k => [() => R32_EPR[r31M().tour.n - 1].c[k][0], () => {
    const m = r31M(), t = m.tour, e = R32_EPR[t.n - 1]; const ok = chance(e.c[k][1] + m.niv / 250);
    if (ok) t.sc++; else fx({ health: -rnd(5, 12) });
    const txt = ok ? ['Tu réussis l\'épreuve sous les acclamations. Les autres champions te regardent différemment.', 'Tu sors du labyrinthe en premier, les mains tremblantes. Le public scande ton nom.', 'Tu désarmes les deux autres champions. Le silence, puis le tonnerre des applaudissements.'][t.n - 1] : ['L\'épreuve tourne mal. Tu t\'en sors, mais sans sourcils et sans l\'œuf.', 'Tu te perds dans la brume pendant des heures. On vient te chercher avec une lanterne.', 'Tu perds le duel. Le champion de Tromsø te tend la main pour te relever. Respect.'][t.n - 1];
    if (t.n < 3) { t.n++; queue('r32_epreuve'); return [txt, ok ? 'g' : 'b']; }
    const sc = t.sc; m.tour = null;
    if (sc >= 2) { m.ren += 25; m.pts += 100; fx({ happy: 20 }); say(G('Tu remportes le Tournoi des Trois Écoles ! Ton nom est gravé sur la coupe, et tu deviens le héros de toute l\'Académie.', 'Tu remportes le Tournoi des Trois Écoles ! Ton nom est gravé sur la coupe, et tu deviens l\'héroïne de toute l\'Académie.'), 'big', 'Magie'); }
    else say('Le Tournoi s\'achève. Tu ne gagnes pas, mais tu as tenu jusqu\'au bout. On t\'applaudit quand même, debout.', 'n', 'Magie');
    return [txt, ok ? 'g' : 'b'];
  }]) });

/* ---------- L'amour chez les sorciers ---------- */
function r32NewLove(src) {
  const p = S.p, o = npc(prefG(), Math.max(12, p.age - 1), p.age + 1); o.age = clamp(o.age, Math.max(12, p.age - 1), p.age + 1);
  amNewLover(o, 60);
  const rr = p.rels.filter(x => x.first === o.first && x.type === 'lover').pop();
  if (rr) { rr.sorc = 1; rr.maison = pick(Object.keys(R31_MAISONS)); }
  return rr;
}
ev({ id: 'r32_crush', title: 'Le crush', keep: true, if: s => !!s.p.mage,
  init: () => { const o = npc(prefG(), S.p.age, S.p.age); return { first: o.first, last: o.last, g: o.gender, h: pick(Object.keys(R31_MAISONS).filter(k => k !== (r31M() || {}).maison)) }; },
  t: (s, c) => ag({ gender: c.g }, `Depuis la rentrée, tu ne regardes plus que ${c.first}, de la maison ${R31_MAISONS[c.h][0]}. Il est assis deux rangs devant toi en potions. Tu rates toutes tes potions.`, `Depuis la rentrée, tu ne regardes plus que ${c.first}, de la maison ${R31_MAISONS[c.h][0]}. Elle est assise deux rangs devant toi en potions. Tu rates toutes tes potions.`),
  c: [['Te déclarer', (s, c) => { if (chance(.4 + (S.p.st.looks - 50) / 200)) { const r = addRel({ type: 'lover', gender: c.g, first: c.first, last: c.last, age: S.p.age, rel: 65 }); r.sorc = 1; r.maison = c.h; fx({ happy: 12 }); if (chance(.4)) queue('r32_jaloux', { id: r.id }); return [`${c.first} rougit jusqu'aux oreilles et dit oui. Vous vous promenez main dans la main autour du lac. Toute l'Académie est au courant avant le dîner.`, 'big']; } fx({ happy: -8 }); return [`${c.first} te dit gentiment non. Tu passes la soirée à pleurer dans la tour d'astronomie. Le fantôme de service te tend un mouchoir.`, 'b']; }],
    ['Lui envoyer un mot anonyme par corbeau', (s, c) => { if (chance(.3)) { const r = addRel({ type: 'lover', gender: c.g, first: c.first, last: c.last, age: S.p.age, rel: 55 }); r.sorc = 1; r.maison = c.h; fx({ happy: 10 }); return [`${c.first} mène l'enquête, trouve l'auteur du mot, et vient te voir : « C'était toi ? Moi aussi. »`, 'big']; } return [`${c.first} lit ton mot à voix haute dans la grande salle, en riant. Personne ne sait que c'était toi. Heureusement.`, 'n']; }],
    ['Garder ça pour toi', () => ['Tu gardes ton secret. Tu écris son prénom dans la marge de ton grimoire, et tu l\'effaces avec un sort. Plusieurs fois par jour.', 'n']]] });
ev({ id: 'r32_jaloux', title: 'Entre maisons', keep: true, if: s => !!s.p.mage,
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id); return r ? `Ta maison ne voit pas d'un bon œil ta relation avec ${r.first}, de la maison ${R31_MAISONS[r.maison || 'chouette'][0]}. On te traite de traître dans la salle commune. Les ragots vont bon train.` : 'Bon.'; },
  c: [['Assumer devant tout le monde', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel + 10); fx({ happy: 4 }); return [r && ag(r, 'Tu embrasses ton amoureux au milieu de la grande salle. Les deux maisons applaudissent. La rivalité, c\'est pour la Volée.', 'Tu embrasses ton amoureuse au milieu de la grande salle. Les deux maisons applaudissent. La rivalité, c\'est pour la Volée.') || 'Bon.', 'big']; }],
    ['Vous cacher', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel - 8); return ['Vous vous voyez en cachette dans la bibliothèque. C\'est romantique, mais un peu fatigant.', 'n']; }]] });
ev({ id: 'r32_philtre', title: 'Le philtre d\'amour', keep: true, if: s => !!s.p.mage,
  t: () => 'Dans un vieux grimoire, la recette d\'un philtre d\'amour. Quelqu\'un ne te regarde pas, et tu voudrais qu\'il ou elle te regarde. Il suffirait de quelques gouttes dans son jus de citrouille.',
  c: [['Le verser dans son verre', () => { const r = r32NewLove('philtre'); if (r) { r.philtre = 1; r.rel = 90; } fx({ happy: 6 }); return ['Ça marche. Le lendemain, cette personne ne te lâche plus, te dit des mots doux et te suit partout. Ce n\'est pas de l\'amour. Tu le sais. C\'est un sortilège, et tu as choisi pour elle.', 'n']; }],
    ['Brûler la recette', () => { fx({ happy: 4 }); return ['Tu brûles la page. Un amour forcé, ce n\'est pas de l\'amour. Tu préfères un vrai non qu\'un faux oui.', 'g']; }]] });
ev({ id: 'r32_reveil', title: 'L\'effet se dissipe', keep: true, if: s => !!s.p.mage,
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id); return r ? `Un matin, ${r.first} se réveille et te regarde comme on regarde un inconnu. L'effet du philtre s'est dissipé. Et ${r.first} a tout compris.` : 'Bon.'; },
  c: [['Avouer et demander pardon', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) { r.type = 'ex'; r.rel = 5; r.philtre = 0; } const m = r31M(); if (m) { m.vrep = Math.max(0, m.vrep - 10); m.ren = Math.max(0, m.ren - 10); } fx({ happy: -15 }); return ['Tu avoues tout. Il n\'y a pas de pardon possible, et c\'est normal. Le Bureau des Arcanes t\'inflige une amende et un stage obligatoire sur le consentement magique. Tu l\'as mérité.', 'b']; }],
    ['Nier', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) { r.type = 'ex'; r.rel = 0; r.philtre = 0; } const m = r31M(); if (m) m.ren = Math.max(0, m.ren - 20); fx({ happy: -18 }); return ['Tu nies. On retrouve la fiole vide dans ta chambre. Tout le monde sait. Ton nom reste associé à ça pendant des années.', 'b']; }]] });
ev({ id: 'r32_sansdon', title: 'Le secret à deux', keep: true, if: s => !!(s.p.mage && partner()),
  t: () => { const pt = partner(); return `${pt.first} commence à se poser des questions. Pourquoi le balai de la cuisine bouge tout seul ? Pourquoi un corbeau t'apporte ton courrier ? Pourquoi tu ne fais jamais la vaisselle, mais qu'elle est toujours faite ?`; },
  c: [['Tout lui révéler', () => { const pt = partner(); if (chance(.6 + pt.rel / 300)) { pt.sait = 1; pt.rel = clamp(pt.rel + 12); fx({ happy: 8 }); return [`Tu fais léviter une tasse devant ${pt.first}. Un long silence, puis : « Tu peux faire léviter le canapé ? Il faut passer l'aspirateur dessous. » Votre couple n'a jamais été aussi solide.`, 'big']; } pt.rel = clamp(pt.rel - 25); fx({ happy: -10 }); return [`${pt.first} panique, crie, et passe la nuit chez sa mère. Le Bureau des Arcanes te rappelle que les révélations doivent être déclarées. Avec un formulaire.`, 'b']; }],
    ['Inventer des excuses', () => { const pt = partner(); pt.rel = clamp(pt.rel - 5); return ['« Le balai ? Un courant d\'air. Le corbeau ? Il m\'aime bien. La vaisselle ? Je la fais la nuit. » Ça passe. Pour l\'instant.', 'n']; }]] });
const _famWedC = EV.fam_wed && EV.fam_wed.c;
if (_famWedC) _famWedC.push(['Mariage sorcier dans la forêt de Brocéliande', (s, c) => { famWed(c, 'petit'); fx({ happy: 8 }); return ['Vous vous dites oui sous le Vieux Chêne, au cœur de la forêt. Les arbres s\'inclinent, des milliers de lucioles dessinent vos initiales dans le ciel, et les korrigans s\'incrustent au buffet. Même ta belle-famille Sans-Don pleure.', 'big']; }, s => !!s.p.mage]);

/* ---------- L'année ---------- */
r31Year = (orig => () => {
  orig(); const p = S.p, m = p && p.mage; if (!m || S.dead) return;
  const lv = p.rels.find(r => r.alive && r.philtre && (r.type === 'lover' || r.type === 'spouse'));
  if (lv && chance(.4)) { queue('r32_reveil', { id: lv.id }); return; }
  if (m.an <= 7 && m.maison) {
    const L = ['r32_prof'];
    if (p.age >= 13 && !p.rels.some(r => r.alive && r.type === 'lover')) L.push('r32_crush');
    if (m.an >= 4) L.push('r32_bal');
    if (m.an >= 5 && !m.tourDone) { m.tourDone = chance(.5) ? 1 : 0; if (m.tourDone) { queue('r32_tournoi'); return; } }
    if (p.age >= 14 && !m.philtreSeen && chance(.15)) { m.philtreSeen = 1; queue('r32_philtre'); return; }
    if (chance(.5)) queue(pick(L));
  } else {
    const pt = partner(); if (pt && !pt.sorc && !pt.sait && chance(.25)) queue('r32_sansdon');
  }
})(r31Year);
