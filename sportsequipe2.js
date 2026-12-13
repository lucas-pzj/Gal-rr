/* ===== GALÈRE v5.84 — équipe et endurance : volley-ball, water-polo, triathlon, lutte. ===== */
SP.volley = { n: 'Volley-ball', kind: 'team', cat: 'equipe', blurb: 'Manchettes, smashs, et des genouillères', from: 1895, proFrom: 1987, start: 8, peak: [25, 31], ret: 35, fee: .4, gear: 'tes genouillères', nat: 'Équipe de France', natFrom: 1948,
  pos: ['Passeur', 'Attaquant (pointu)', 'Réceptionneur-attaquant', 'Central', 'Libéro'],
  academies: ['Centre national de volley-ball (CNVB)', 'Pôle France de Montpellier', 'Centre de formation du Tours VB'], acaFrom: 1985,
  clubs0: ['le club de volley du lycée', 'l\'équipe de volley de ta ville'],
  join: 'Premier entraînement de volley. Ta première manchette part dans le plafond du gymnase, la deuxième dans la tête du coach. Tes avant-bras sont tout rouges. Tu reviens le lendemain.',
  train: ['Séance de réception : le coach t\'envoie cent services flottants. Tes avant-bras sont violets.', 'Travail du smash avec le passeur. Tu touches le filet une fois sur deux.', 'Exercices de pliométrie : tu sautes, tu sautes, tu sautes. Tu dors bien.'],
  inj: [['entorse de la cheville en retombant sur un pied adverse', 1, 3], ['tendinite rotulienne (le genou du sauteur)', 1, 4], ['épaule usée par les smashs', 2, 4], ['doigt luxé au contre', 1, 1]],
  tiers: { M: [
    T({ n: 'Ligue B', lvl: 0, need: 46, sal: [8000, 20000, 45000], clubs: () => ['Saint-Nazaire VBA', 'Cambrai Volley', 'Martigues Volley', 'Rennes Volley 35', 'Saint-Quentin Volley', 'Mende Volley'], from: 1987 }),
    T({ n: y => y >= 2019 ? 'Marmara SpikeLigue' : y >= 1987 ? 'Ligue A' : 'Nationale 1', lvl: 1, need: 58, sal: [20000, 50000, 150000], clubs: () => ['Tours Volley-Ball', 'Montpellier Volley', 'Chaumont VB 52', 'Paris Volley', 'Arago de Sète', 'Narbonne Volley', 'Spacer\'s Toulouse', 'Poitiers Volley', 'Nice Volley-Ball', 'Plessis-Robinson Volley'], from: 1937 }),
    T({ n: y => y >= 2008 ? 'SuperLega italienne' : 'Série A1 italienne', lvl: 2, need: 70, sal: [60000, 250000, 1000000], clubs: () => ['Sir Safety Perugia', 'Itas Trentino', 'Cucine Lube Civitanova', 'Allianz Milano', 'Modena Volley', 'Piacenza Volley'], from: 1946 }),
    T({ n: 'Superliga russe et polonaise', lvl: 3, need: 80, sal: [200000, 600000, 2000000], clubs: () => ['Zenit Kazan', 'ZAKSA Kędzierzyn-Koźle', 'Jastrzębski Węgiel', 'Dynamo Moscou', 'Projekt Varsovie'], from: 1992 })],
    F: [
    T({ n: 'Élite féminine', lvl: 0, need: 44, sal: [5000, 12000, 30000], clubs: () => ['Terville Florange', 'Le Cannet', 'Évreux VB', 'Quimper Volley 29', 'Paris Saint-Cloud'], from: 1987 }),
    T({ n: y => y >= 2021 ? 'Saforelle Power 6' : 'Ligue AF', lvl: 1, need: 56, sal: [15000, 35000, 90000], clubs: () => ['Volero Le Cannet', 'Mulhouse Alsace', 'Béziers Volley', 'Nantes Volley', 'Pays d\'Aix Venelles', 'Marcq-en-Barœul'], from: 1987 }),
    T({ n: 'Série A1 italienne', lvl: 2, need: 70, sal: [50000, 180000, 700000], clubs: () => ['Imoco Volley Conegliano', 'Vero Volley Milano', 'Savino Del Bene Scandicci', 'Igor Gorgonzola Novara'], from: 1946 }),
    T({ n: 'Sultanlar Ligi turque', lvl: 3, need: 80, sal: [150000, 500000, 1500000], clubs: () => ['VakıfBank Istanbul', 'Fenerbahçe', 'Eczacıbaşı', 'Galatasaray'], from: 1984 })] },
  teamHook: (sp, t, perf) => { const y = yearNow(), p = S.p; if (t.lvl >= 2 && y >= 1960 && perf >= 80 && chance(.12 + (perf - 80) / 80)) { sp.pal.push(`Ligue des champions ${y}`); p.fame = clamp(p.fame + 10); fx({ happy: 18 }); say(`Vous gagnez la Ligue des champions de volley ! Tu fais le dernier point d'un smash dans les trois mètres.`, 'big', 'Volley-ball'); } } };

SP.waterpolo = { n: 'Water-polo', kind: 'team', cat: 'equipe', blurb: 'Du handball dans l\'eau, avec des coups sous la surface', from: 1888, proFrom: 1990, start: 8, peak: [25, 31], ret: 35, fee: .4, gear: 'ton bonnet', nat: 'Équipe de France', natFrom: 1900,
  pos: ['Gardien', 'Pointe', 'Ailier', 'Défenseur', 'Arrière'],
  academies: ['Pôle France de water-polo (Marseille)', 'Centre de formation du Cercle des nageurs de Marseille'], acaFrom: 1990,
  clubs0: ['le club de natation de ta ville', 'l\'équipe de water-polo de la piscine municipale'],
  join: 'Premier match de water-polo. Tu passes l\'heure à essayer de ne pas couler. Ton adversaire te tire le maillot sous l\'eau, l\'arbitre ne voit rien. Tu as compris le sport.',
  train: ['Deux heures de « batteur » : tu fais du sur-place, bras en l\'air. Tes jambes sont mortes.', 'Tirs au but avec un ballon mouillé. Le gardien rigole.', 'Natation pure : cinq kilomètres en crawl avant même de toucher un ballon.'],
  inj: [['épaule abîmée par les tirs', 2, 4], ['coup de coude dans l\'œil', 1, 1], ['tympan percé', 1, 2], ['doigt cassé', 1, 2]],
  tiers: { M: [
    T({ n: y => y >= 2008 ? 'Nationale 1' : 'Nationale 2', lvl: 0, need: 46, sal: [2000, 8000, 25000], clubs: () => ['Montpellier Water-Polo', 'Douai', 'Strasbourg', 'Aix-en-Provence', 'Team Strasbourg', 'Tourcoing'], from: 1900 }),
    T({ n: y => y >= 2008 ? 'Pro A' : 'Nationale 1 élite', lvl: 1, need: 58, sal: [15000, 35000, 90000], clubs: () => ['Cercle des nageurs de Marseille', 'Pays d\'Aix Natation', 'Noisy-le-Sec', 'Nice', 'Sète'], from: 1900 }),
    T({ n: 'Ligue des champions (clubs européens)', lvl: 2, need: 74, sal: [60000, 200000, 600000], clubs: () => ['Pro Recco', 'Ferencváros', 'Olympiacos', 'Barceloneta', 'Novi Beograd', 'Jadran Split'], from: 1963 })],
    F: [
    T({ n: 'Nationale 1 féminine', lvl: 0, need: 44, sal: [0, 3000, 12000], clubs: () => ['Lille UC', 'Nancy', 'Bordeaux', 'Grand Nancy'], from: 1980 }),
    T({ n: 'Pro A féminine (haut de tableau)', lvl: 1, need: 56, sal: [3000, 10000, 30000], clubs: () => ['Lille UC', 'Nice', 'Rouen'], from: 1980 }),
    T({ n: 'Ligue européenne féminine', lvl: 2, need: 72, sal: [20000, 60000, 150000], clubs: () => ['CN Sabadell', 'Olympiacos', 'CN Mataró', 'Orizzonte Catania'], from: 1988 })] },
  teamHook: (sp, t, perf) => { const y = yearNow(), p = S.p; if (chance(.1)) queue('r15_sousleau'); const li = sp.pal.length - 1; if (t.lvl >= 2 && li >= 0 && sp.pal[li] === `${nm(t.n)} ${y}`) say('Tout le club saute dans le bassin tout habillé pour fêter le titre.', 'big', 'Water-polo'); } };

Object.assign(TEAM_STATS, {
  volley: { games: [22, 26, 30, 30], line: (sp, g, r) => sp.pos === 'Libéro' ? `${g} matchs, ${Math.max(40, Math.min(75, Math.round(55 + r)))} % de réception positive` : sp.pos === 'Passeur' ? `${g} matchs, ${Math.max(0, Math.round(g * (9 + r / 3)))} passes décisives` : `${g} matchs, ${Math.max(0, Math.round(g * (12 + r / 2)))} points marqués` },
  waterpolo: { games: [18, 22, 16], line: (sp, g, r) => sp.pos === 'Gardien' ? `${g} matchs, ${Math.max(30, Math.min(65, Math.round(48 + r)))} % d'arrêts` : `${g} matchs, ${Math.max(0, Math.round(g * (1.5 + r / 8)))} buts` }
});
Object.entries({ volley: .08, waterpolo: .04 }).forEach(([id, v]) => { SP[id].spons = v; });
bigTournament = (orig => (id, y = yearNow()) => (id === 'volley' || id === 'waterpolo') ? (olympicYear(y) && y >= (id === 'volley' ? 1964 : 1900) ? `les Jeux olympiques de ${olympicCity(y)}` : y % 2 === 1 && y >= 1949 ? 'le Championnat du monde' : y >= 1950 ? 'le Championnat d\'Europe' : null) : orig(id, y))(bigTournament);
R10_TOP.volley = ['Meilleur marqueur', 'Meilleure marqueuse']; R10_TOP.waterpolo = ['Meilleur buteur', 'Meilleure buteuse'];

ev({ id: 'r15_sousleau', title: 'Sous la surface', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'waterpolo' && s.p.sport.stage !== 'ret',
  t: () => 'Ton défenseur te tire le maillot sous l\'eau depuis le début du match. Il te griffe, il te pince, il te tient la cheville. L\'arbitre, lui, ne voit que la surface.',
  c: [['Rendre les coups, discrètement', s => { if (chance(.6)) { s.p.sport.form = clamp(s.p.sport.form + 4); return ['Un petit coup de talon sous l\'eau, et il te laisse tranquille. Tu marques deux buts dans le quart-temps.', 'g']; } fx({ health: -3 }); return ['L\'arbitre ne voit que ton coup à toi. Exclusion pour vingt secondes. Ton adversaire te fait un clin d\'œil.', 'b']; }],
    ['Rester propre et provoquer la faute', s => { if (winVs(60)) return ['Tu te laisses couler au bon moment. L\'arbitre siffle penalty. Tu le marques.', 'g']; return ['Tu restes propre. Il continue, et tu bois la tasse tout le match.', 'n']; }]] });

/* ---------- Triathlon ---------- */
FK('triathlon', { n: 'Triathlon', blurb: 'Nager, pédaler, courir, et ne pas mourir', cat: 'endurance', from: 1974, start: 12, peak: [26, 34], ret: 42,
  art: 'le triathlon', clubLbl: 'Club', club: 'le club de triathlon de ta ville', unit: ['course', 'courses'], per: [5, 10], prize: [300, 3000],
  pos: ['Courte distance', 'Ironman (longue distance)'],
  join: 'Ton premier triathlon : 750 mètres de natation, 20 km de vélo, 5 km de course. Dans l\'eau, quelqu\'un te nage dessus. Sur le vélo, tu crèves. En courant, tu marches. Tu finis, et tu pleures de joie.',
  train: ['Réveil à 5 heures : piscine. Midi : vélo. Soir : course à pied. Ta vie sociale n\'existe plus.', 'Enchaînement vélo-course pour habituer tes jambes. Tes jambes ne s\'habituent pas.', 'Sortie vélo de 150 km. Tu manges six barres de céréales et une tartelette dans une boulangerie.'],
  winL: ['Tu sors de l\'eau en tête, tu creuses l\'écart à vélo, et tu finis en courant à l\'aise.', 'Victoire au sprint final après deux heures de course. Tu t\'effondres sur la ligne.'],
  loseL: ['Tu rates ta transition : ta combinaison reste coincée sur ton talon pendant une minute.', 'Crampe au kilomètre 30 du marathon. Tu finis en marchant.'],
  ranks: ['Triathlète du dimanche', 'Triathlète de niveau national', 'Membre du circuit mondial', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 1978 ? 'l\'Ironman d\'Hawaï' : 'le grand triathlon de San Diego', need: 82, prize: 100000, pal: 'Vainqueur·e de l\'Ironman d\'Hawaï', txt: 'tu cours le marathon final sous la chaleur de Kona, sur les champs de lave. Tu passes la ligne en tête, après huit heures d\'effort. On te pose un collier de fleurs autour du cou.' },
  pro: { from: 1982, need: 62, sal: [8000, 30000, 400000], who: () => ['une équipe de triathlon pro', 'un fabricant de vélos de contre-la-montre', 'une marque de combinaisons', 'Red Bull'], lab: 'Signer avec', comp: 'Triathlète professionnel·le', seek: 'Chercher un sponsor', why: 'Tes chronos ont fait parler' },
  oly: y => y >= 2000 && olympicYear(y), nat: 'Équipe de France', natFrom: 1989,
  inj: [['fracture de fatigue au tibia', 2, 4], ['chute à vélo', 1, 3], ['tendinite d\'Achille', 2, 4]],
  evs: [['r15_crevaison', .25]] });

/* ---------- Lutte ---------- */
FK('lutte', { n: 'Lutte', blurb: 'Gréco-romaine ou libre : le plus vieux sport du monde', cat: 'combat', from: 1896, start: 8, peak: [23, 30], ret: 34, sex: 'M', fFrom: 1987,
  art: 'la lutte', clubLbl: 'Club', club: 'le club de lutte du quartier', unit: ['tournoi', 'tournois'], per: [5, 10], prize: [150, 800],
  pos: ['Gréco-romaine', 'Lutte libre'],
  join: 'Premier entraînement de lutte. Ton partenaire te plaque au sol en trois secondes. Tu ne savais pas qu\'un corps humain pouvait plier comme ça. Le tien, si.',
  train: ['Séance de ponts : tu te tiens sur la tête et les pieds pendant une minute. Ta nuque proteste.', 'Combats d\'entraînement avec plus lourd que toi. Tu apprends à respirer sous 90 kilos.', 'Tu coupes du poids pour la pesée : sauna, footing en K-way, zéro dessert.'],
  winL: ['Tu fais tomber ton adversaire les deux épaules au sol. Tombé, victoire immédiate.', 'Tu gagnes aux points avec une projection à cinq points dans la dernière minute.'],
  loseL: ['Ton adversaire te fait passer par-dessus sa hanche. Tu vois le plafond, puis le tapis.', 'Défaite aux points contre un Iranien qui ne lâche jamais ta jambe.'],
  ranks: ['Lutteur·se de club', 'Champion·ne de France', 'Membre de l\'équipe de France', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: 'les Championnats du monde', need: 82, prize: 15000, pal: 'Champion·ne du monde de lutte', txt: 'tu fais tomber ton adversaire en finale dans les dernières secondes. L\'arbitre lève ton bras. Ton coach saute sur le tapis.' },
  pro: { from: 1960, need: 62, sal: [5000, 15000, 80000], who: () => ['l\'INSEP', 'l\'Armée de Champions', 'un club de Bundesliga allemande', 'un club de lutte de Turquie'], lab: 'Combattre pour', comp: 'Lutteur·se de haut niveau', seek: 'Chercher un club', why: 'Tes résultats ont fait réagir la fédération' },
  oly: y => y >= 1896 && olympicYear(y), nat: 'Équipe de France', natFrom: 1900,
  inj: [['oreille en chou-fleur', 1, 1], ['épaule luxée', 2, 3], ['côtes fêlées', 1, 2], ['genou abîmé', 2, 4]],
  evs: [['r15_pesee', .25]] });

Object.entries({ triathlon: .12, lutte: .03 }).forEach(([id, v]) => { SP[id].spons = v; });
R12_N1.push('triathlon', 'lutte');

ev({ id: 'r15_crevaison', title: 'Crevaison', keep: true, if: s => spIs(s, 'triathlon') && (s.p.sport.rp || 0) >= 25,
  t: () => 'Kilomètre 60 du parcours vélo : ta roue arrière crève. Tu es en tête. Tu as une chambre à air et une cartouche de CO2.',
  c: [['Réparer vite et repartir à fond', s => { if (winVs(64)) { s.p.sport.rp = clamp((s.p.sport.rp || 0) + 4); return ['Réparation en 2 minutes 30. Tu recolles au groupe en tête, et tu gagnes la course à pied.', 'g']; } fx({ health: -4 }); return ['Ta cartouche de CO2 gèle, ta valve casse. Abandon au bord de la route, sous le soleil.', 'b']; }],
    ['Rouler sur la jante jusqu\'au parc', s => { s.p.sport.rp = clamp((s.p.sport.rp || 0) - 2); return ['Tu roules sur la jante pendant 20 km, dans un bruit horrible. Tu finis, loin, mais tu finis.', 'n']; }]] });
ev({ id: 'r15_pesee', title: 'La pesée', keep: true, if: s => spIs(s, 'lutte') && (s.p.sport.rp || 0) >= 20,
  t: () => 'Pesée demain matin. Il te reste deux kilos à perdre pour rester dans ta catégorie.',
  c: [['Sauna et footing en K-way', s => { fx({ health: -6 }); if (chance(.8)) return ['Tu passes au poids, à 100 grammes près. Tu combats livide, mais tu combats.', 'n']; s.p.sport.rp = clamp((s.p.sport.rp || 0) - 4); return ['Raté de 200 grammes. Disqualifié·e avant même d\'avoir combattu.', 'b']; }],
    ['Monter d\'une catégorie', s => { s.p.sport.rp = clamp((s.p.sport.rp || 0) - 3); fx({ health: 3 }); return ['Tu montes d\'une catégorie. Tu manges enfin à ta faim. En face, ils sont plus grands.', 'n']; }]] });
