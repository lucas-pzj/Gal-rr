/* ===== GALÈRE v6.24 — Les Terres Gâchées, en profondeur.
   Cinq factions à rejoindre (Horde Chromée, Compagnie des Routes, les Purs, l'Abri 12, les Mutants du Marais) avec grades,
   missions et rivalités. Des missions spéciales et un grand final pour chaque voie. Des compagnons (chien à deux têtes,
   robot d'avant, ami mutant, vautour apprivoisé). De nouveaux événements, et des mutations qui servent enfin à quelque chose. ===== */

const r51Has = k => r50U() && r50Mut().includes(k);

/* ---------- Les factions ---------- */
const R51_FAC = {
  horde: { n: 'la Horde Chromée', N: 'Horde Chromée', d: 'Les rois de la route : moteurs, pointes et klaxons. La loi du plus rapide.', r: [['Graisseur', 'Graisseuse'], ['Motard de la Horde', 'Motarde de la Horde'], ['Capitaine de meute', 'Capitaine de meute'], ['Main droite du Boss', 'Main droite du Boss']], ok: () => true, foe: 'compagnie' },
  compagnie: { n: 'la Compagnie des Routes', N: 'Compagnie des Routes', d: 'Les marchands organisés : caravanes, relais et contrats. Tout a un prix, même la paix.', r: [['Commis de relais', 'Commise de relais'], ['Convoyeur', 'Convoyeuse'], ['Chef de relais', 'Cheffe de relais'], ['Associé de la Compagnie', 'Associée de la Compagnie']], ok: () => true, foe: 'horde' },
  purs: { n: 'les Purs', N: 'Purs', d: 'Des fanatiques qui veulent des Terres « propres », sans mutants. Bien organisés, mal intentionnés.', r: [['Aspirant', 'Aspirante'], ['Gardien de la Pureté', 'Gardienne de la Pureté'], ['Inquisiteur', 'Inquisitrice'], ['Haut Purificateur', 'Haute Purificatrice']], ok: () => !r50Mut().length, why: 'Les Purs ne prennent pas les mutants. Évidemment.', foe: 'marais' },
  abri: { n: 'l\'Abri 12', N: 'Abri 12', d: 'Les gens d\'en bas : propres, polis, organisés, persuadés d\'être les derniers civilisés.', r: [['Résident probatoire', 'Résidente probatoire'], ['Résident', 'Résidente'], ['Superviseur de niveau', 'Superviseuse de niveau'], ['Membre du Conseil de l\'Abri', 'Membre du Conseil de l\'Abri']], ok: () => S.p.apo.zone === 'abri' || S.p.st.smarts >= 60, why: 'L\'Abri ne recrute que ses habitants ou les têtes bien faites.', foe: '' },
  marais: { n: 'les Mutants du Marais', N: 'Mutants du Marais', d: 'Une communauté de mutants libres. On y partage tout, surtout la lumière.', r: [['Ami du Marais', 'Amie du Marais'], ['Frère de boue', 'Sœur de boue'], ['Lueur du Marais', 'Lueur du Marais'], ['Grand Ancien du Marais', 'Grande Ancienne du Marais']], ok: () => r50Mut().length > 0 || S.p.apo.zone === 'marais', why: 'Le Marais accueille les mutants, ou ceux qui y vivent déjà.', foe: 'purs' }
};
const R51_FXP = [0, 20, 50, 85];
const r51F = () => { const a = r50A(); return a && a.fac ? R51_FAC[a.fac] : null; };
const r51FT = () => { const a = r50A(), F = r51F(); return F ? gt(F.r[a.frk || 0]) : ''; };
function r51FGain(x) {
  const a = r50A(); a.fxp = Math.min(120, (a.fxp || 0) + x); let up = 0;
  while ((a.frk || 0) < 3 && a.fxp >= R51_FXP[(a.frk || 0) + 1]) { a.frk = (a.frk || 0) + 1; up = 1; }
  if (up) say(`Promotion chez ${R51_FAC[a.fac].n} : te voilà ${lc1(r51FT())}.`, 'big', R51_FAC[a.fac].N);
}
const R51_MIS = {
  horde: [
    ['Escorter le Boss jusqu\'au rassemblement', 'Tu roules devant le Boss pendant trois jours. Personne n\'ose vous doubler. Il te fait un signe de tête. C\'est énorme, chez la Horde.', 'Tu crèves un pneu au milieu du convoi. Tout le monde te klaxonne dessus pendant deux heures.'],
    ['Racketter un relais de la Compagnie', 'Le gérant du relais te tend la caisse en tremblant. Tu lui laisses de quoi manger. La Horde trouve ça « un peu mou ». Toi, tu dors bien.', 'Le relais avait des gardes. Tu repars sans butin, avec un trou dans le réservoir.']
  ],
  compagnie: [
    ['Ouvrir une nouvelle route commerciale', 'Tu traces une route entre deux camps qui ne se parlaient plus. Le premier convoi passe. Les deux chefs s\'échangent des cadeaux. Grâce à toi.', 'La route passe par un nid de scorpions géants. Retour à la case départ, avec une piqûre.'],
    ['Négocier un contrat d\'eau', 'Tu obtiens le contrat d\'eau de Fort-Rouille pour dix ans. La Compagnie t\'offre un vrai stylo d\'avant. C\'est une décoration.', 'Le chef du puits te fait boire sa gnôle pendant la négociation. Tu signes n\'importe quoi. La Compagnie n\'est pas contente.']
  ],
  purs: [
    ['Patrouiller aux portes du Marais', 'Ta patrouille ne trouve personne. Les mutants brillent au loin et vous font des grimaces. Tu commences à douter de ce que tu fais là.', 'Les mutants vous attendaient. Tu rentres couvert·e de boue fluorescente. Tu brilles pendant une semaine. L\'ironie ne t\'échappe pas.'],
    ['Prêcher la Pureté au marché', 'Ton discours attire une petite foule. Puis un vieux te demande si sa verrue compte comme une mutation. Tu ne sais pas quoi répondre.', 'On te lance des cafards. Beaucoup de cafards.']
  ],
  abri: [
    ['Réparer le purificateur d\'air', 'Tu passes quarante heures dans les gaines d\'aération. L\'air de l\'Abri sent de nouveau le désinfectant. On t\'applaudit à la cantine.', 'Tu inverses deux tuyaux. Tout l\'Abri sent la soupe au chou pendant un mois.'],
    ['Partir en expédition à la surface', 'Tu remontes avec des graines, des pièces et un coup de soleil. Le Conseil inscrit ton nom au registre des « Braves de la Surface ».', 'Tu remontes avec une toux et une peur panique des pigeons. Le Conseil prend note.']
  ],
  marais: [
    ['Guider des réfugiés mutants jusqu\'au Marais', 'Tu ramènes douze mutants chassés par les Purs. Le Marais brille plus fort ce soir-là. On te fait une couronne de roseaux lumineux.', 'Une patrouille des Purs vous repère. Vous vous dispersez dans la nuit. Tout le monde arrive, mais par petits bouts.'],
    ['Organiser la Fête de la Lueur', 'La Fête de la Lueur est magnifique : des centaines de mutants qui brillent ensemble sur l\'eau. Même les Purs, de loin, ont regardé.', 'Il pleut de l\'acide pendant la fête. Tout le monde reste quand même. Mais personne ne brille vraiment.']
  ]
};
ACTIVITIES.push({ id: 'r51_fac', cat: 'apo', ic: 'users', n: () => r51F() ? r51FT() : 'Factions', d: () => r51F() ? r51F().N : 'Rejoindre un camp dans les Terres', w: 'free', ok: p => !!p.apo && p.age >= 15, why: () => 'Univers post-apo, dès 15 ans', menu: () => r51FacMenu() });
function r51FacMenu() {
  const p = S.p, a = p.apo, L = [];
  if (!a.fac) {
    for (const k of Object.keys(R51_FAC)) { const F = R51_FAC[k]; L.push({ n: `Rejoindre ${F.n}`, d: F.d, run: () => { if (!F.ok()) return [F.why, 'x']; a.fac = k; a.frk = 0; a.fxp = 0; fx({ happy: 5 }); return [R51_JOIN[k], 'big']; } }); }
    return L;
  }
  const F = r51F(), M = R51_MIS[a.fac];
  M.forEach((m, i) => L.push({ n: m[0], d: `${F.N} · ${r51FT()}`, danger: 1, run: () => {
    if (lim('r51mis', 2)) return ['Deux missions par an, c\'est la règle. Même chez les fous.', 'x'];
    const bonus = (a.frk || 0) * .06 + (r51Has('radio') && a.fac === 'horde' ? .1 : 0) + (r51Has('bras') && a.fac === 'abri' ? .1 : 0) + (r51Has('phospho') && a.fac === 'marais' ? .1 : 0);
    if (chance(.5 + bonus)) { r51FGain(rnd(8, 14)); fx({ happy: 5, money: EM(rnd(300, 1200) * (1 + (a.frk || 0) / 2)) }); return [m[1], 'g']; }
    fx({ happy: -4, health: -rnd(0, 8) }); return [m[2], 'b'];
  } }));
  if ((a.frk || 0) >= 3 && !p.flags.r51ffin) L.push({ n: 'Le grand moment de ta faction', d: 'Une seule chance', danger: 1, run: () => { queue('r51_facfin'); return ['', 'q']; } });
  L.push({ n: `Quitter ${F.n}`, d: 'Rendre ton insigne', run: () => { const n = F.n; a.fac = ''; a.frk = 0; a.fxp = 0; fx({ happy: -3 }); return [`Tu quittes ${n}. On te regarde partir. Certains crachent par terre. D'autres te font un petit signe.`, 'n']; } });
  return L;
}
const R51_JOIN = {
  horde: 'Tu rejoins la Horde Chromée. Le rituel d\'entrée : boire un verre d\'huile de moteur et hurler le nom de ton buggy. Tu n\'as pas de buggy. Tu hurles quand même.',
  compagnie: 'Tu signes ton contrat avec la Compagnie des Routes. Il fait quarante pages. Article 1 : « La Compagnie a toujours raison. » Tu ne lis pas la suite.',
  purs: 'Tu rejoins les Purs. On t\'examine de la tête aux pieds, on compte tes doigts, on te donne un brassard blanc. Tu te sens un peu bizarre.',
  abri: 'Tu deviens membre de l\'Abri 12. On te donne une combinaison bleue, un numéro et un emploi du temps à la minute près. Tu as une douche. Une vraie.',
  marais: 'Les Mutants du Marais t\'accueillent dans l\'eau tiède, sous les roseaux qui brillent. On t\'appelle « frère » ou « sœur » dès le premier soir.'
};
const R51_FIN = {
  horde: ['Le Boss de la Horde est vieux et malade. Il te désigne comme successeur… mais deux capitaines veulent le trône de chrome.', 'Tu les défies à la course, sur la Route Infinie. Tu gagnes. Te voilà Boss de la Horde Chromée. Le klaxon officiel est à toi.', 'Ils trichent : de l\'huile sur la route. Tu finis dans le fossé, vivant·e, mais la Horde a un nouveau Boss. Ce n\'est pas toi.'],
  compagnie: ['Le conseil de la Compagnie des Routes cherche un nouveau Grand Associé. Ton nom est sur la liste, à côté de deux requins.', 'Tu présentes ton plan : relier tous les camps des Terres. Le conseil vote pour toi. Te voilà Grand Associé, et ta signature vaut de l\'or.', 'Tes rivaux achètent les voix. Tu perds d\'une voix, celle du gars qui dormait. Il dit qu\'il s\'est trompé de main.'],
  purs: ['Le Haut Purificateur prépare une grande « purge » du Marais. Il te confie le commandement. Tu as vu les mutants de près. Tu hésites.', 'Tu refuses l\'ordre, devant tout le monde. La moitié des Purs te suit. Le mouvement se brise. La purge n\'aura jamais lieu. On te traite de traître. Le Marais te remercie en silence.', 'Tu obéis, mais tu préviens le Marais en secret. La purge tombe dans le vide. Les Purs te soupçonnent. Tu passes le reste de ta vie à regarder derrière toi.'],
  abri: ['Le Conseil de l\'Abri 12 doit décider : rouvrir les portes au monde, ou les sceller pour toujours. Ta voix est décisive.', 'Tu votes pour l\'ouverture. Les portes s\'ouvrent sur le soleil. Les gens de l\'Abri et ceux des Terres se regardent, longtemps. Puis quelqu\'un offre une soupe.', 'Tu votes pour l\'ouverture, mais tu es seul·e. Les portes restent fermées. Tu remontes à la surface, sans retour possible.'],
  marais: ['Les Anciens du Marais te demandent de parler au nom de tous les mutants devant les chefs des Terres réunis à Fort-Rouille.', 'Ton discours fait taire la salle. Pour la première fois, les chefs signent un pacte : les mutants sont des habitants des Terres comme les autres.', 'Les Purs sabotent la réunion. Rien n\'est signé. Mais des centaines de gens t\'ont entendu, et ça, personne ne peut l\'effacer.']
};
ev({ id: 'r51_facfin', title: 'Le grand moment', if: s => r50U() && !!(s.p.apo && s.p.apo.fac),
  t: () => R51_FIN[S.p.apo.fac][0],
  c: [['Saisir ta chance', () => { const a = S.p.apo, R = R51_FIN[a.fac]; S.p.flags.r51ffin = 1; if (chance(.5 + a.rep / 300)) { S.p.flags.r51top = a.fac; fx({ happy: 20, money: EM(10000) }); S.p.fame = clamp((S.p.fame || 0) + 15); return [R[1], 'big']; } fx({ happy: -8 }); return [R[2], 'b']; }],
    ['Laisser passer', () => { S.p.flags.r51ffin = 1; return ['Tu laisses la place à quelqu\'un d\'autre. Tu n\'as jamais aimé les trônes. Ils sont froids et tout le monde les veut.', 'n']; }]] });
function r51FacYear() {
  const p = S.p, a = p.apo; if (!a || !a.fac || p.prison) return;
  fx({ money: EM([200, 600, 1500, 3500][a.frk || 0]) });
  const F = R51_FAC[a.fac];
  if (F.foe && chance(.1)) say(pick([`Accrochage entre ${F.n} et ${R51_FAC[F.foe].n}. Tu t'en sors avec un bleu et une histoire à raconter.`, `${cap1(R51_FAC[F.foe].n)} a tagué votre emblème à l'envers sur un mur. La guerre des tags fait rage.`]), 'n', F.N);
  if (a.fac === 'purs' && r50Mut().length) { a.fac = ''; a.frk = 0; say('Les Purs découvrent ta mutation. Tu es chassé·e de la faction à coups de bâton. Tu t\'y attendais un peu.', 'b', 'Purs'); }
}

/* ---------- Missions spéciales et grand final par voie ---------- */
const R51_PM = {
  pillard: [{ id: 'r51_convoi', t: 'Un indic te parle du Convoi d\'Or : trois camions blindés de la Compagnie qui transportent l\'eau pure de tout un trimestre.', c: [['Attaquer de front', .35, 'Vous foncez, pointes en avant. Le blindage cède. Le Convoi d\'Or est à vous. Tu deviens une légende des routes.', 'Le blindage tient. Les tourelles aussi. Tu rentres à pied, en boitant, sans ta bande.'], ['Le piéger dans un défilé', .55, 'Un éboulement bien placé, et le Convoi s\'arrête net. Personne n\'est blessé. Tout le monde est riche.', 'L\'éboulement tombe sur ton propre buggy. Tu as compris la leçon : on ne bricole pas les explosifs avec du scotch.']] },
    { id: 'r51_trone', fin: 1, t: 'Le Seigneur des Cendres, le plus grand chef de guerre des Terres, te provoque en duel pour le titre de Roi des Routes. Tout le monde regarde.', c: [['Duel en buggy', .45, 'Vous foncez l\'un vers l\'autre. Il dévie au dernier moment. Toi, non. Tu es le nouveau Roi des Routes. Ta couronne est un enjoliveur doré.', 'Il ne dévie pas non plus. Vous vous réveillez tous les deux à l\'infirmerie. Match nul. Personne n\'est roi.'], ['Lui proposer une alliance', .5, 'Il rit, puis accepte. Ensemble, vous tenez toutes les routes des Terres. Tu partages la couronne. Elle est grande.', 'Il fait semblant d\'accepter, puis te vole ta bande pendant la nuit. Tu repars de zéro.']] }],
  fouilleur: [{ id: 'r51_signal', t: 'Au sommet de la Tour du Signal, une lumière clignote depuis cent ans. Personne n\'est jamais monté. Les escaliers sont effondrés.', c: [['Grimper par l\'extérieur', .4, 'Tu grimpes huit cents mètres à mains nues. En haut, une salle intacte, pleine de cartes et de machines d\'avant. Tu vends tout. Tu es riche.', 'À mi-hauteur, une poutre lâche. Tu te rattrapes de justesse et tu redescends, tremblant·e. La lumière continue de clignoter.'], ['Chercher un autre passage', .55, 'Tu trouves un vieil ascenseur de service et tu le remets en marche à la main. En haut, un trésor de pièces d\'avant.', 'Tu tournes en rond pendant trois jours dans les sous-sols. Tu ressors avec une collection de rats et rien d\'autre.']] },
    { id: 'r51_coeur', fin: 1, t: 'Les légendes parlent du Cœur de la Ville Morte : une salle au fond des Tours où dormirait tout le savoir d\'avant. Tu as enfin la carte complète.', c: [['Descendre seul·e', .4, 'Tu trouves le Cœur : des milliers de livres, intacts, et une machine qui parle encore. Tu remontes avec de quoi reconstruire des écoles pour un siècle.', 'Le Cœur est inondé, tout est pourri. Mais au fond, tu trouves une boîte de pêches. Tu la manges en pleurant un peu.'], ['Monter une expédition avec d\'autres fouilleurs', .55, 'À douze, vous remontez des tonnes de livres et de plans. Le Cœur devient la première bibliothèque des Terres. Ton nom est sur la porte.', 'Les autres fouilleurs te trahissent et partent avec tout. Tu gardes un seul livre : « Bien choisir son aspirateur ». Encore lui.']] }],
  chef: [{ id: 'r51_hiver', t: 'Le Grand Hiver arrive : six mois de neige grise. Ton camp n\'a pas assez de vivres pour tout le monde.', c: [['Rationner tout le monde', .55, 'Une soupe par jour, pour tout le monde, toi compris. Le camp tient. Au printemps, tout le monde est maigre, mais vivant.', 'Des disputes éclatent. Une partie du camp part chercher mieux ailleurs. Le printemps revient sur un camp à moitié vide.'], ['Partir chercher des vivres dans la neige', .4, 'Tu reviens après trois semaines avec un traîneau plein de conserves. On te porte en triomphe autour du feu.', 'Tu reviens avec les doigts gelés et rien d\'autre. Mais le camp s\'est serré les coudes en t\'attendant.']] },
    { id: 'r51_alliance', fin: 1, t: 'Les chefs de tous les camps des Terres se réunissent chez toi. Ils veulent s\'unir. Il faut quelqu\'un pour les mener.', c: [['Prendre la tête de l\'Alliance', .5, 'Ils votent pour toi à main levée. L\'Alliance des Camps est née. Pour la première fois depuis la Chute, les Terres ont un vrai gouvernement. Il est bruyant, mais il existe.', 'Deux chefs claquent la porte. L\'Alliance naît bancale. Mais elle naît, et c\'est grâce à toi.'], ['Proposer un conseil sans chef', .5, 'Le conseil des Camps se réunit chaque saison. Personne ne commande, tout le monde décide. Ça marche, à la surprise générale.', 'Le conseil passe trois réunions à choisir la couleur du drapeau. Puis il se dissout. Mais les camps continuent à commercer.']] }],
  marchand: [{ id: 'r51_sel', t: 'Une rumeur : au-delà de la Cuvette, il y a une mine de sel pur. Le sel, c\'est la conservation, donc la survie, donc une fortune.', c: [['Y aller avec ta caravane', .45, 'Tu trouves la mine. Ta caravane revient chargée de sel blanc comme la neige. Ta route du sel fait de toi quelqu\'un d\'important.', 'La mine existe, mais un gang la tient déjà. Tu repars avec un sac de sel et un œil au beurre noir.'], ['Envoyer des éclaireurs d\'abord', .6, 'Tes éclaireurs reviennent avec une carte et un accord avec les gens du coin. La route du sel s\'ouvre en douceur.', 'Tes éclaireurs ne reviennent jamais. Tu décides que le sel, finalement, ce n\'est pas si important.']] },
    { id: 'r51_bourse', fin: 1, t: 'Tu as assez de capsules, de contacts et de routes pour fonder la Bourse des Terres : un grand marché où tous les camps échangent librement.', c: [['Fonder la Bourse', .5, 'La Bourse des Terres ouvre à Fort-Rouille. Des caravanes viennent de partout. Les capsules circulent, la faim recule. On t\'appelle le Prince des Capsules, et ce n\'est plus une blague.', 'La Bourse ouvre, puis la Horde la pille dès la première semaine. Tu la rebâtis. Elle tiendra, cette fois.'], ['Vendre tes routes et prendre ta retraite', .7, 'Tu vends tout et tu t\'installes dans une station-service fortifiée avec une piscine (vide). Tu es riche et tranquille.', 'Ton acheteur te paie en capsules contrefaites. Tu gardes la station-service. Sans piscine.']] }]
};
for (const path of Object.keys(R51_PM)) for (const M of R51_PM[path]) {
  ev({ id: M.id, title: M.fin ? 'Le grand final' : 'Mission spéciale', if: s => r50U() && !!(s.p.apo && s.p.apo.path === path), t: () => M.t,
    c: M.c.map(o => [o[0], () => { const a = S.p.apo, bonus = a.rk * .05 + (r51Comp() ? .05 : 0) + (path === 'fouilleur' && r51Has('oeil') ? .1 : 0) + (path === 'pillard' && r51Has('radio') ? .08 : 0) + (path === 'chef' && r51Has('bras') ? .08 : 0);
      S.p.flags[M.id] = 1;
      if (chance(o[1] + bonus)) { fx({ happy: M.fin ? 20 : 10, money: EM(rnd(3000, 9000) * (M.fin ? 3 : 1)) }); r50Gain(M.fin ? 0 : 15); a.rep = clamp(a.rep + (M.fin ? 20 : 8)); if (M.fin) { S.p.flags.r51pfin = path; S.p.fame = clamp((S.p.fame || 0) + 15); } return [o[2], 'big']; }
      fx({ happy: -6, health: -rnd(0, 12) }); return [o[3], 'b']; }]) });
}
function r51PathYear() {
  const p = S.p, a = p.apo; if (!a || !a.path || p.prison || p.age < 16) return false;
  const M = R51_PM[a.path];
  if (a.rk >= 2 && !p.flags[M[0].id] && chance(.25)) { queue(M[0].id); return true; }
  if (a.rk >= 4 && p.flags[M[0].id] && !p.flags[M[1].id] && chance(.3)) { queue(M[1].id); return true; }
  return false;
}

/* ---------- Les compagnons ---------- */
const R51_COMP = {
  chien: { n: 'Chien à deux têtes', names: ['Gauche et Droite', 'Pif et Paf', 'Ketchup et Mayo', 'Avant et Arrière'], d: 'Deux têtes, quatre oreilles, une seule loyauté.', line: ['%s a aboyé sur un Pur. Les deux têtes en même temps. Le Pur est parti.', 'Les deux têtes de %s se disputent un os. Tu arbitres.', '%s dort contre toi, une tête de chaque côté. Tu n\'as jamais eu aussi chaud.'] },
  robot: { n: 'Robot d\'avant', names: ['B-0B', 'Grille-Pain 3000', 'R-OUILLE', 'Monsieur Ménage'], d: 'Un robot domestique d\'avant la Chute. Il cherche toujours à passer l\'aspirateur.', line: ['%s a passé l\'aspirateur sur la décharge. Toute la nuit.', '%s t\'a demandé : « Souhaitez-vous programmer la machine à laver ? » Tu n\'as pas de machine à laver.', '%s a retrouvé un vieux message dans sa mémoire : « Bonne fête, maman. » Vous restez silencieux un moment.'] },
  mutant: { n: 'Ami mutant', names: ['Trois-Bras', 'Lueur', 'Grosse Écaille', 'Petit Phare'], d: 'Un mutant qui t\'a pris en affection. Fidèle, fort, et il brille un peu.', line: ['%s t\'a porté sur son dos pendant toute une tempête. Il dit que c\'était léger.', '%s a appris à lire avec toi. Il lit des panneaux à voix haute, tout le temps.', 'Des Purs ont insulté %s. Il les a juste regardés. Ils sont partis en courant.'] },
  vautour: { n: 'Vautour apprivoisé', names: ['Croque-Mort', 'Gustave', 'Plume-Grise', 'Madame Bec'], d: 'Il voit tout d\'en haut et te prévient du danger. Il attend aussi un peu ta mort, par habitude.', line: ['%s tourne au-dessus de toi en criant. Une patrouille approchait. Merci, %s.', '%s t\'a rapporté un doigt. Tu ne poses pas de questions.', '%s s\'est posé sur ton épaule pendant le marché. Les gens s\'écartent. Pratique.'] }
};
const r51Comp = () => { const a = r50A(); return a && a.comp && a.comp.alive ? a.comp : null; };
const r51CN = c => c.name;
ev({ id: 'r51_compagnon', title: 'Une rencontre', if: s => r50U() && !!s.p.apo && !r51Comp(),
  init: () => { const k = pick(Object.keys(R51_COMP)); return { k, name: pick(R51_COMP[k].names) }; },
  t: (s, c) => ({ chien: `Un chien à deux têtes te suit depuis le marché. Il est maigre, sale, et ses deux têtes te regardent avec le même espoir. Tu l'appellerais bien « ${c.name} ».`, robot: `Au fond d'une ruine, un vieux robot domestique se rallume quand tu passes. « Bonjour. Je m'appelle ${c.name}. Souhaitez-vous un café ? » Il n'a pas de café.`, mutant: `Un mutant blessé est caché derrière les poubelles du camp. Les Purs le cherchent. Il dit s'appeler ${c.name}. Il te supplie du regard.`, vautour: `Un bébé vautour est tombé du nid sur ton toit. Il est moche, chauve et furieux. Tu as envie de l'appeler ${c.name}.` })[c.k],
  c: [['L\'adopter', (s, c) => { S.p.apo.comp = { k: c.k, name: c.name, loyal: 50, alive: 1, y: yearNow() }; fx({ happy: 8 }); return [`${c.name} fait maintenant partie de ta vie. ${R51_COMP[c.k].d}`, 'g']; }],
    ['Passer ton chemin', () => ['Tu passes ton chemin. Tu te retournes une fois. Puis tu te dis que dans les Terres, on ne peut pas sauver tout le monde.', 'n']]] });
ACTIVITIES.push({ id: 'r51_comp', cat: 'apo', ic: 'paw', n: () => r51Comp() ? r51Comp().name : 'Compagnon', d: () => r51Comp() ? `${R51_COMP[r51Comp().k].n} · loyauté ${r51Comp().loyal}/100` : 'Personne ne te suit encore', w: 'free', ok: p => !!(p.apo && p.apo.comp && p.apo.comp.alive), why: () => 'Pas encore de compagnon', menu: () => r51CompMenu() });
function r51CompMenu() {
  const c = r51Comp(), L = [];
  L.push({ n: c.k === 'robot' ? 'Le réparer' : 'Prendre soin de lui', d: `Loyauté ${c.loyal}/100`, run: () => { if (lim('r51care', 2)) return [`${c.name} va bien. Il a juste besoin que tu le laisses tranquille, là.`, 'x']; c.loyal = clamp(c.loyal + rnd(6, 12)); fx({ happy: 4 }); return [{ chien: `Tu brosses les deux têtes de ${c.name}. Chacune réclame son tour.`, robot: `Tu resserres les boulons de ${c.name}. Il te remercie : « Satisfaction client : excellente. »`, mutant: `Tu partages ton repas avec ${c.name}. Il mange tout, même l'assiette en fer.`, vautour: `Tu donnes à ${c.name} un rat bien mûr. Il pousse un cri de joie affreux.` }[c.k], 'g']; } });
  L.push({ n: 'L\'emmener en expédition', d: 'Il t\'aide, tu l\'aides', danger: 1, run: () => { if (lim('r51exp', 1)) return ['Une grande sortie par an, c\'est déjà beaucoup pour vous deux.', 'x']; if (chance(.6 + c.loyal / 300)) { const g = EM(rnd(500, 2000)); fx({ money: g, happy: 5 }); c.loyal = clamp(c.loyal + 5); return [`${{ chien: `${c.name} flaire une cache de conserves sous une dalle`, robot: `${c.name} ouvre une porte d'avant avec un vieux code d'usine`, mutant: `${c.name} soulève un bloc de béton qui bloquait une réserve`, vautour: `${c.name} repère d'en haut un camion abandonné plein de matériel` }[c.k]}. Vous repartez avec ${fmt(g)}.`, 'g']; } fx({ health: -rnd(5, 12) }); return [`L'expédition tourne mal. ${c.name} te ramène à moitié inconscient·e jusqu'au camp. Sans lui, tu ne serais pas rentré·e.`, 'b']; } });
  L.push({ n: 'Lui rendre sa liberté', d: 'Adieu', run: () => { const n = c.name; S.p.apo.comp = null; fx({ happy: -8 }); return [`Tu dis adieu à ${n}. Il hésite, puis s'en va. Tu le regardes partir jusqu'à ce qu'il ne soit plus qu'un point.`, 'n']; } });
  return L;
}
function r51CompYear() {
  const c = r51Comp(); if (!c) return;
  if (chance(.18)) say(pick(R51_COMP[c.k].line).replace(/%s/g, c.name), 'n', c.name);
  const age = yearNow() - c.y, maxA = { chien: 14, robot: 60, mutant: 45, vautour: 30 }[c.k];
  if (age > maxA * .7 && chance(.15)) { c.alive = 0; fx({ happy: -15 }); say({ chien: `${c.name} est mort, les deux têtes posées sur tes genoux. Tu l'enterres près du mur, avec son os préféré. Les deux.`, robot: `${c.name} s'éteint. Sa dernière phrase : « Merci d'avoir utilisé nos services. » Tu le gardes dans un coin, au cas où.`, mutant: `${c.name} est mort. Tout le Marais brille pour lui cette nuit-là. Tu n'as jamais vu une lumière aussi triste.`, vautour: `${c.name} s'est envolé une dernière fois et n'est pas revenu. Tu regardes encore le ciel, parfois.` }[c.k], 'b', c.name); }
}

/* ---------- Plus d'événements (et des mutations qui servent) ---------- */
ev({ id: 'r51_tempete', title: 'Tempête radioactive', if: s => r50U() && !!s.p.apo,
  t: () => 'Une tempête radioactive s\'abat sur la zone. Le ciel devient vert. Ton compteur Geiger panique. Tu as une minute pour te mettre à l\'abri.',
  c: [['Courir au bunker', () => { if (chance(.7)) return ['Tu arrives au bunker juste avant le pire. Trois jours serrés à quarante, avec un type qui ronfle. Mais vivant·e.', 'n']; r50Rad(rnd(8, 16)); fx({ health: -6 }); return ['La porte est bloquée. Tu attends dehors, couché·e dans un fossé. Ta peau picote pendant une semaine.', 'b']; }],
    ['Respirer sous l\'eau du lac', () => { r50Rad(2); fx({ happy: 4 }); return ['Tu plonges dans le lac et tu attends la fin de la tempête avec tes branchies. Au fond, il fait calme. Un poisson à trois yeux te tient compagnie.', 'g']; }, () => r51Has('branchies')],
    ['Encaisser avec ta peau de fer', () => { r50Rad(4); return ['Tu restes debout dans la tempête, les bras croisés. Ta peau de fer encaisse tout. Les gens te regardent depuis le bunker comme un fou.', 'g']; }, () => r51Has('fer')]] });
ev({ id: 'r51_bete', title: 'La bête', if: s => r50U() && !!s.p.apo,
  init: () => ({ b: pick(['un ours à six pattes', 'un scorpion de la taille d\'un buggy', 'un sanglier lumineux', 'une limace géante très rapide (pour une limace)']) }),
  t: (s, c) => `En sortant du camp, tu tombes nez à nez avec ${c.b}. Il a faim. Il te regarde comme un menu.`,
  c: [['Fuir', () => { if (chance(.65)) return ['Tu cours plus vite que tu ne l\'as jamais fait. La bête abandonne. Tu reviens au camp en sueur et en héros (dans ta tête).', 'n']; fx({ health: -rnd(10, 20) }); return ['La bête te rattrape. Tu t\'en sors, mais avec une morsure et une nouvelle peur.', 'b']; }],
    ['Te battre', (s, c) => { if (chance(.35 + S.p.st.health / 300 + (r51Comp() && r51Comp().k !== 'vautour' ? .15 : 0))) { const g = EM(rnd(400, 1200)); fx({ money: g, happy: 8 }); return [`Tu abats la bête${r51Comp() ? ` avec l'aide de ${r51Comp().name}` : ''}. Le camp mange de la viande pendant une semaine. Tu vends la peau ${fmt(g)}.`, 'big']; } fx({ health: -rnd(15, 28) }); if (S.p.st.health <= 0) { die(`dévoré·e par ${c.b}, à cinquante mètres du camp.`); return ['…', 'b']; } return ['La bête gagne le premier round. Tu rentres en rampant.', 'b']; }],
    ['L\'éblouir avec ta lumière', () => ['Tu brilles de toutes tes forces. La bête, aveuglée, s\'enfuit en couinant. Les enfants du camp t\'appellent « le phare » pendant un mois.', 'g'], () => r51Has('phospho')],
    ['La voir venir avec ton troisième œil', () => ['Ton troisième œil t\'a prévenu·e une seconde avant. Tu fais un pas de côté. La bête passe à côté de toi et file droit dans un ravin.', 'g'], () => r51Has('oeil')]] });
ev({ id: 'r51_conserve', title: 'La conserve douteuse', if: s => r50U() && !!s.p.apo,
  t: () => 'Un vieux marchand te vend « la dernière boîte de ravioli d\'avant la Chute ». Elle est bombée comme un ballon. Il jure qu\'elle est bonne.',
  c: [['La manger', () => { if (r51Has('estomac')) { fx({ happy: 8, health: 3 }); return ['Ton estomac d\'acier ne bronche pas. Ces raviolis sont les meilleurs de ta vie. Tout le marché te regarde, horrifié et admiratif.', 'g']; } if (chance(.4)) { fx({ happy: 6 }); return ['Miracle : c\'est bon. Un peu acide, un peu métallique, mais bon. Tu as goûté au monde d\'avant.', 'g']; } fx({ health: -rnd(12, 25) }); return ['Trois jours malade. Tu as vu des couleurs qui n\'existent pas. Le marchand a disparu.', 'b']; }],
    ['La revendre plus cher', () => { const g = EM(rnd(100, 400)); fx({ money: g }); return [`Tu la revends ${fmt(g)} à un collectionneur. Il ne l'ouvrira jamais. Tout le monde est content.`, 'g']; }]] });
ev({ id: 'r51_duel', title: 'Duel au soleil couchant', if: s => r50U() && !!s.p.apo && s.p.age >= 16,
  t: () => 'Un étranger en long manteau t\'accuse d\'avoir volé sa place au puits. Il veut un duel, au coucher du soleil, devant tout le camp. Avec des clés à molette.',
  c: [['Accepter le duel', () => { if (chance(.45 + S.p.st.health / 400)) { fx({ happy: 8 }); S.p.apo.rep = clamp(S.p.apo.rep + 5); return ['Clang. Clang. CLANG. L\'étranger lâche sa clé et s\'incline. Le camp applaudit. On te paie à boire toute la soirée.', 'big']; } fx({ health: -rnd(8, 18) }); return ['Il frappe plus vite que toi. Tu te réveilles sous le puits. Il a pris ta place. Et ta clé à molette.', 'b']; }],
    ['Lui proposer un concours de crachat à la place', () => { fx({ happy: 4 }); return ['Il accepte, surpris. Tu gagnes d\'un mètre. Vous finissez la soirée à boire ensemble. Il s\'appelle Gérard. Il est gentil, en fait.', 'g']; }],
    ['L\'impressionner avec ton bras en plus', () => { fx({ happy: 6 }); return ['Tu sors ta clé à molette. Puis une deuxième. Puis une troisième, avec ton troisième bras. L\'étranger recule, et quitte la zone.', 'g']; }, () => r51Has('bras')]] });
ev({ id: 'r51_concert', title: 'Le concert de Radio Cendres', if: s => r50U() && !!s.p.apo,
  t: () => 'Radio Cendres organise son premier concert en vrai, sur le toit d\'un supermarché en ruine. Il y a un groupe, une batterie en bidons et trois cents survivants.',
  c: [['Y aller', () => { fx({ happy: 12 }); return [pick(['Le groupe joue la seule chanson que tout le monde connaît. Trois cents survivants chantent ensemble. Pendant trois minutes, personne n\'a peur.', 'Le toit du supermarché s\'effondre à moitié pendant le rappel. Tout le monde survit. Tout le monde dit que c\'était le meilleur concert de sa vie.']), 'big']; }],
    ['Monter sur scène', () => { if (chance(.5)) { fx({ happy: 15 }); S.p.fame = clamp((S.p.fame || 0) + 5); return ['Tu prends le micro et tu chantes. Faux, mais avec le cœur. La foule hurle. Radio Cendres te réinvite l\'année prochaine.', 'big']; } fx({ happy: -5 }); return ['Le micro grésille, ta voix aussi. On te jette une boîte de conserve. Vide, heureusement.', 'b']; }],
    ['Le diffuser directement depuis ta tête', () => { fx({ happy: 10 }); S.p.fame = clamp((S.p.fame || 0) + 4); return ['Tu captes le concert dans ta tête et tu le racontes en direct à ceux qui n\'ont pas pu venir. Tu deviens la radio des malades et des vieux du camp.', 'g']; }, () => r51Has('radio')]] });
ev({ id: 'r51_enfant', title: 'L\'enfant perdu', if: s => r50U() && !!s.p.apo && s.p.age >= 16,
  t: () => 'Une petite fille erre seule près du camp, avec une poupée sans tête et un sac à dos d\'avant. Elle ne dit pas d\'où elle vient.',
  c: [['La recueillir', () => { const k = addRel({ type: 'kid', gender: 'F', first: pick(R50_NAMES.f), last: S.p.last, age: rnd(5, 9), rel: 70, adopt: true }); fx({ happy: 10 }); return [`Tu la prends chez toi. Elle s'appelle ${k.first}. Le premier soir, elle dort avec sa poupée et ton vieux pull. Tu as une fille, maintenant.`, 'big']; }],
    ['La confier au camp', () => { fx({ happy: 2 }); return ['Le camp l\'accueille. Elle grandit entre la cantine et le mur. Elle te fait un signe chaque fois que tu passes.', 'n']; }],
    ['L\'emmener au Marais, chez les tiens', () => { fx({ happy: 6 }); return ['Elle a une petite écaille sur la main. Au Marais, personne ne la regardera de travers. Elle te serre fort en partant.', 'g']; }, () => r51Has('ecailles')]] });
ev({ id: 'r51_cache', title: 'Une cache', if: s => r50U() && !!s.p.apo,
  t: () => 'Sous une dalle du vieux parking, tu trouves une trappe. Dessous : une cache d\'avant la Chute, à moitié inondée.',
  c: [['Plonger dans la partie inondée', () => { const g = EM(rnd(2000, 6000)); fx({ money: g, happy: 8 }); return [`Tu plonges avec tes branchies. Au fond, des caisses intactes : outils, médicaments, conserves. Tu remontes ${fmt(g)} de trésor.`, 'big']; }, () => r51Has('branchies')],
    ['Fouiller la partie sèche', () => { const g = EM(rnd(300, 1500)); fx({ money: g }); r50Rad(rnd(2, 6)); return [`Tu trouves quelques boîtes et une lampe qui marche. Tu revends le tout ${fmt(g)}.`, 'g']; }],
    ['Prévenir le camp', () => { fx({ happy: 5 }); S.p.apo.rep = clamp(S.p.apo.rep + 4); return ['Tu préviens tout le camp. La cache est partagée entre toutes les familles. On se souviendra de ton geste.', 'g']; }]] });
const R51_EVT = ['r51_tempete', 'r51_bete', 'r51_conserve', 'r51_duel', 'r51_concert', 'r51_enfant', 'r51_cache'];

/* ---------- Les mutations aident aussi à fouiller ---------- */
r50Fouille = (orig => function (lvl) {
  if (r51Has('oeil') && chance(.25)) { const r = orig.apply(this, arguments); if (r[1] === 'b') { fx({ health: 6 }); r[0] += ' Ton troisième œil t\'a fait éviter le pire.'; } return r; }
  const r = orig.apply(this, arguments);
  if (r[1] === 'g' && r51Has('branchies') && chance(.3)) { const g = EM(rnd(300, 900)); fx({ money: g }); r[0] += ` Avec tes branchies, tu explores aussi la cave inondée : ${fmt(g)} de plus.`; }
  if (r[1] === 'g' && r51Comp() && r51Comp().k === 'robot' && chance(.3)) { const g = EM(rnd(200, 700)); fx({ money: g }); r[0] += ` ${r51Comp().name} ouvre un vieux coffre à code : ${fmt(g)} de plus.`; }
  return r;
})(r50Fouille);

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead || !r50U() || !p.apo || p.prison) return;
  r51FacYear(); r51CompYear();
  if (r51PathYear()) return;
  if (!r51Comp() && p.age >= 8 && chance(.06)) { queue('r51_compagnon'); return; }
  if (p.age >= 8 && chance(.22)) queue(pick(R51_EVT));
})(crimeYear);
R43_TAB.apo[2].push('r51_fac', 'r51_comp');
r43Info = (orig => function () {
  const h = orig.apply(this, arguments), p = S.p, a = p && p.apo; if (!r50U() || !a) return h;
  const x = [];
  if (a.fac) x.push(kv('Faction', esc(`${R51_FAC[a.fac].N} · ${r51FT()}`)));
  if (r51Comp()) x.push(kv('Compagnon', esc(`${r51Comp().name} (${R51_COMP[r51Comp().k].n})`)));
  return x.length ? h + `<div class="card kv">${x.join('')}</div>` : h;
})(r43Info);
ribbon = (orig => function () { const f = S.p && S.p.flags; if (f && f.r51pfin) return { pillard: G('Roi des Routes', 'Reine des Routes'), fouilleur: G('Gardien du Cœur', 'Gardienne du Cœur'), chef: G('Fondateur de l\'Alliance', 'Fondatrice de l\'Alliance'), marchand: G('Prince des Capsules', 'Princesse des Capsules') }[f.r51pfin]; if (f && f.r51top) return { horde: G('Boss de la Horde', 'Boss de la Horde'), compagnie: G('Grand Associé', 'Grande Associée'), purs: G('Le Pur qui a dit non', 'La Pure qui a dit non'), abri: G('Celui qui a ouvert l\'Abri', 'Celle qui a ouvert l\'Abri'), marais: G('Voix des Mutants', 'Voix des Mutants') }[f.r51top]; return orig.apply(this, arguments); })(ribbon);
