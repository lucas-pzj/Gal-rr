/* ===== GALÈRE v5.82 — précision : golf, fléchettes, billard (snooker). Circuit mondial, majeurs, numéro 1 mondial daté,
   Ryder Cup, neuf fléchettes parfaites, break maximum de 147, et des moments propres à chaque sport. ===== */
FK('golf', { n: 'Golf', blurb: 'Des greens, un caddie, et des millions au bout du putt', cat: 'precision', from: 1860, start: 8, peak: [27, 36], ret: 50,
  art: 'le golf', clubLbl: 'Club', club: 'le golf municipal', unit: ['tournoi', 'tournois'], per: [8, 20], prize: [500, 8000],
  join: 'Ton oncle t\'emmène au practice. Ta première balle part à dix mètres sur la droite et touche une voiturette. Le jardinier te regarde mal. Tu es mordu·e.',
  train: ['Trois cents balles au practice. Tes mains sont couvertes d\'ampoules.', 'Une heure de putting sur le green d\'entraînement. Tu rates les putts d\'un mètre, comme tout le monde.', 'Tu travailles les bunkers. Tu as du sable jusque dans les chaussettes.'],
  winL: ['Tu gagnes le tournoi avec un birdie au 18. Le public applaudit poliment, comme au golf.', 'Victoire après un play-off de trois trous. Ton caddie pleure plus que toi.'],
  loseL: ['Tu manques le cut d\'un coup. Week-end à l\'hôtel devant la télé.', 'Un double bogey au 17, et la victoire s\'envole avec ta balle dans l\'eau.'],
  ranks: ['Golfeur·se amateur', 'Joueur·se du Challenge Tour', 'Membre du DP World Tour', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 1934 ? pick(['le Masters d\'Augusta', 'l\'US Open', 'l\'Open britannique', 'le championnat de la PGA']) : 'l\'Open britannique', need: 82, prize: 2000000, pal: 'Vainqueur·e d\'un tournoi majeur', txt: 'tu rentres le dernier putt devant des milliers de personnes. Ton nom entre dans l\'histoire du golf. Ton caddie te soulève dans les airs.' },
  pro: { from: 1901, need: 62, sal: [15000, 80000, 1500000], who: () => ['Titleist', 'TaylorMade', 'Callaway', 'Ping'], lab: 'Signer avec', comp: 'Golfeur·se professionnel·le', seek: 'Chercher un sponsor', why: 'Tes cartes de score commencent à se voir' },
  oly: y => y >= 2016 && olympicYear(y),
  inj: [['mal de dos du golfeur', 1, 3], ['tendinite du poignet', 1, 2], ['genou en vrac', 2, 4]],
  evs: [['r13_ryder', .25], ['r13_caddie', .15], ['r13_saoudien', .12]] });

FK('flechettes', { n: 'Fléchettes', blurb: 'Trois fléchettes, une bière, et 501 points à zéro', cat: 'precision', from: 1927, start: 14, peak: [28, 45], ret: 60,
  art: 'les fléchettes', clubLbl: 'Pub', club: 'le bar-tabac du coin', unit: ['tournoi', 'tournois'], per: [10, 25], prize: [200, 3000],
  join: 'Au bar du coin, tu lances tes premières fléchettes. La première touche le mur, la deuxième la cible, la troisième le pied du patron. Tu reviens le lendemain.',
  train: ['Deux heures sur le double 20. Ta main tremble, tu bois un café, elle tremble plus.', 'Tu enchaînes les 180 dans ton garage. Le voisin compte avec toi à travers le mur.', 'Travail des finitions : 170, la grande finition. Tu la réussis une fois sur cent.'],
  winL: ['Victoire 6-3 avec une finition à 121. La salle chante ton nom en chœur.', 'Tu gagnes la belle sur le double 16, sous les déguisements du public.'],
  loseL: ['Tu rates neuf fléchettes de finition au double 1. Tout le monde a vu.', 'Défaite contre un Néerlandais qui a une moyenne de 105.'],
  ranks: ['Joueur·se de bar', 'Champion·ne régional·e', 'Membre du circuit PDC', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 1994 ? 'le championnat du monde PDC à l\'Alexandra Palace' : y >= 1978 ? 'le championnat du monde au Lakeside' : 'le grand tournoi des pubs anglais', need: 80, prize: 500000, pal: 'Champion·ne du monde de fléchettes', txt: 'tu finis sur le double 20. L\'Alexandra Palace explose, 3 000 personnes déguisées en bananes et en nonnes chantent ton nom. Tu soulèves le trophée Sid Waddell.' },
  pro: { from: 1975, need: 60, sal: [5000, 30000, 600000], who: () => ['Target Darts', 'Winmau', 'Unicorn', 'un promoteur de la PDC'], lab: 'Signer avec', comp: 'Joueur·se professionnel·le de fléchettes', seek: 'Chercher un sponsor', why: 'Tes 180 font du bruit' },
  inj: [['tendinite du coude', 1, 2], ['yips (ton bras se bloque au moment de lancer)', 1, 3]],
  evs: [['r13_neuf', .18], ['r13_walkon', .2]] });

FK('billard', { n: 'Billard (snooker)', blurb: 'Le snooker : nœud papillon, silence et break de 147', cat: 'precision', from: 1927, start: 10, peak: [25, 40], ret: 55,
  art: 'le snooker', clubLbl: 'Salle', club: 'la salle de billard du centre-ville', unit: ['tournoi', 'tournois'], per: [6, 15], prize: [400, 5000],
  pos: ['Snooker', 'Billard américain', 'Billard français'],
  join: 'Tu entres dans une salle de billard enfumée. Un vieux te montre comment tenir la queue. Ta première bille saute par-dessus la table. Il rigole, il te montre encore.',
  train: ['Trois heures sur la même série de rouges. Ta nuque est en béton.', 'Travail des effets rétro. La bille blanche revient vers toi comme un boomerang, une fois sur deux.', 'Exercice de sécurités : cacher la blanche derrière une bille de couleur. Ton adversaire imaginaire est furieux.'],
  winL: ['Tu gagnes la dernière manche sur la noire. Le silence, puis les applaudissements.', 'Victoire 6-2 avec un break de 112. L\'arbitre en gants blancs hoche la tête.'],
  loseL: ['Tu rates une rouge facile au milieu de la table. Ton adversaire nettoie tout.', 'Défaite sur la dernière noire, après trois heures de bataille.'],
  ranks: ['Joueur·se de salle', 'Champion·ne régional·e', 'Membre du circuit mondial', 'Top 16 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 1977 ? 'le championnat du monde au Crucible de Sheffield' : 'le championnat du monde', need: 82, prize: 500000, pal: 'Champion·ne du monde de snooker', txt: 'tu empoches la dernière noire au Crucible, après dix-sept jours de tournoi. Tu embrasses le trophée. Ton nœud papillon est de travers.' },
  pro: { from: 1968, need: 62, sal: [5000, 30000, 500000], who: () => ['un sponsor de paris sportifs', 'un promoteur de snooker', 'une marque de queues de billard', 'un club de Sheffield'], lab: 'Signer avec', comp: 'Joueur·se professionnel·le de snooker', seek: 'Chercher un sponsor', why: 'Tes breaks se remarquent' },
  inj: [['nuque bloquée', 1, 2], ['yeux fatigués', 1, 2], ['mal de dos', 1, 3]],
  evs: [['r13_147', .15], ['r13_arnaque', .2]] });

Object.entries({ golf: .4, flechettes: .1, billard: .1 }).forEach(([id, v]) => { SP[id].spons = v; });
R12_N1.push('golf', 'flechettes', 'billard');

/* ---------- Golf ---------- */
ev({ id: 'r13_ryder', title: 'La Ryder Cup', keep: true, if: s => spIs(s, 'golf') && (s.p.sport.rp || 0) >= 70 && yearNow() >= 1927 && yearNow() % 2 === 0 && s.p.gender === 'M',
  t: () => 'Tu es sélectionné pour la Ryder Cup : l\'Europe contre les États-Unis. Pas d\'argent en jeu, juste l\'honneur. Au premier départ, 40 000 personnes chantent. Tes mains tremblent.',
  c: [['Jouer pour l\'équipe', s => { if (winVs(78)) { spPal('Vainqueur de la Ryder Cup'); s.p.fame = clamp(s.p.fame + 10); fx({ happy: 20 }); return ['Tu rentres le putt qui donne la victoire à l\'Europe. Tes coéquipiers t\'aspergent de champagne sur le green.', 'big']; } fx({ happy: -6 }); return ['Tu perds ton simple du dimanche, et l\'Europe perd la Ryder Cup. Le capitaine te tape dans le dos. Ça ne console pas.', 'n']; }],
    ['Laisser ta place à un plus jeune', () => ['Tu cèdes ta place. Le capitaine te remercie, et tu regardes la Ryder Cup depuis ton canapé.', 'n']]] });
ev({ id: 'r13_caddie', title: 'Ton caddie', keep: true, if: s => spIs(s, 'golf') && s.p.sport.stage === 'pro',
  t: () => 'Ton caddie te conseille un fer 7 au 16. Toi, tu sens plutôt le fer 6. La victoire du tournoi se joue peut-être là.',
  c: [['Écouter ton caddie', s => { if (chance(.6)) { s.p.sport.rp = clamp((s.p.sport.rp || 0) + 3); fx({ money: Math.round(rnd(20000, 120000) * sportPay()) }); return ['Fer 7, balle à un mètre du drapeau. Tu gagnes le tournoi. Tu offres une prime à ton caddie.', 'g']; } return ['Fer 7, balle dans le lac. Tu fusilles ton caddie du regard pendant deux trous.', 'b']; }],
    ['Suivre ton instinct', s => { if (winVs(70)) { s.p.sport.rp = clamp((s.p.sport.rp || 0) + 3); return ['Fer 6, balle sur le green. Ton caddie hoche la tête : « J\'aurais dit fer 6 aussi. » Menteur.', 'g']; } return ['Fer 6, balle derrière le green, dans les spectateurs. Un monsieur a ta balle dans son sandwich.', 'b']; }],
    ['Changer de caddie', () => { fx({ happy: -2 }); return ['Tu vires ton caddie. Le nouveau ne parle presque pas. Au moins, tu ne peux t\'en prendre qu\'à toi.', 'n']; }]] });
ev({ id: 'r13_saoudien', title: 'Le circuit saoudien', keep: true, if: s => spIs(s, 'golf') && yearNow() >= 2022 && (s.p.sport.rp || 0) >= 65,
  init: () => ({ cash: Math.round(rnd(20e6, 150e6) * sportPay() / 1e6) * 1e6 }),
  t: (s, c) => `Le circuit LIV Golf, financé par l'Arabie saoudite, t'offre ${fmt(c.cash)} pour rejoindre ses tournois. Le circuit historique menace de te suspendre. La presse parle de « sportswashing ».`,
  c: [['Signer', (s, c) => { fx({ money: c.cash }); s.p.fame = clamp(s.p.fame - 5); s.p.sport.rp = clamp((s.p.sport.rp || 0) - 8); return ['Tu signes. Ton compte en banque explose. Tu perds des points au classement mondial et des amis sur le circuit.', 'n']; }],
    ['Refuser', s => { s.p.fame = clamp(s.p.fame + 4); fx({ happy: 3 }); return ['Tu refuses. Les fans saluent ta loyauté. Ton agent, lui, ne te parle plus pendant une semaine.', 'g']; }]] });

/* ---------- Fléchettes ---------- */
ev({ id: 'r13_neuf', title: 'Neuf fléchettes', keep: true, if: s => spIs(s, 'flechettes') && (s.p.sport.rp || 0) >= 45,
  t: () => 'Tu viens d\'enchaîner deux 180. Il te reste 141 points. Treble 20, treble 19, double 12 : trois fléchettes pour réussir le « neuf fléchettes », la partie parfaite. La salle retient son souffle.',
  c: [['Viser le treble 20', s => { if (winVs(72, 5)) { spPal('Neuf fléchettes parfaites'); s.p.fame = clamp(s.p.fame + 10); fx({ happy: 20, money: Math.round(25000 * sportPay()) }); return ['Treble 20. Treble 19. Double 12. NEUF FLÉCHETTES ! La salle explose, ton adversaire vient te serrer la main. Le clip fait le tour du monde.', 'big']; } return ['Treble 20, treble 19… et la dernière tape le fil du double 12. Un « oooooh » de 3 000 personnes. Tu finis au coup d\'après.', 'n']; }],
    ['Jouer la sécurité', () => ['Tu joues la sécurité et tu finis en quatre fléchettes. Le public siffle un peu. Tu as gagné la manche quand même.', 'n']]] });
ev({ id: 'r13_walkon', title: 'Ta musique d\'entrée', keep: true, if: s => spIs(s, 'flechettes') && s.p.sport.stage === 'pro',
  t: () => 'Aux fléchettes, chaque joueur a sa musique d\'entrée et son surnom. Le promoteur veut que tu choisisses enfin les tiens.',
  c: [['Un tube des années 80 et « le Bulldozer »', s => { s.p.fame = clamp(s.p.fame + 5); return ['Ton entrée sur un tube des années 80 fait chanter toute la salle. On t\'appelle le Bulldozer, même ta mère.', 'g']; }],
    ['De la musique classique et « le Professeur »', s => { s.p.fame = clamp(s.p.fame + 3); return ['Tu entres sur du Mozart avec des lunettes. Le public anglais adore. Tu es le Professeur.', 'g']; }],
    ['Pas de surnom, pas de musique', s => { s.p.fame = clamp(s.p.fame - 2); return ['Tu entres en silence. Le public s\'ennuie avant même ta première fléchette.', 'n']; }]] });

/* ---------- Billard ---------- */
ev({ id: 'r13_147', title: 'Le break maximum', keep: true, if: s => spIs(s, 'billard') && (s.p.sport.rp || 0) >= 45,
  t: () => 'Quinze rouges, quinze noires, et tu n\'as rien raté. Il reste les couleurs. Si tu les empoches toutes, c\'est un 147, le break maximum.',
  c: [['Finir le 147', s => { if (winVs(72, 5)) { spPal('Break maximum de 147'); s.p.fame = clamp(s.p.fame + 10); fx({ happy: 20, money: Math.round(40000 * sportPay()) }); return ['Jaune, vert, marron, bleue, rose… et la noire. 147 ! Ton adversaire se lève pour t\'applaudir. L\'arbitre en gants blancs aussi.', 'big']; } return ['Tu rates la rose de deux millimètres. Le silence est terrible. 120 points, c\'est très bien, mais ce n\'est pas 147.', 'n']; }],
    ['Assurer la manche sans prendre de risque', () => ['Tu joues la sécurité sur la rose. Tu gagnes la manche. Le public, qui voulait un 147, applaudit mollement.', 'n']]] });
ev({ id: 'r13_arnaque', title: 'Le pigeon du bar', keep: true, if: s => spIs(s, 'billard'),
  t: () => `Dans un bar, un type sûr de lui propose une partie de billard américain à ${fmt(200)} la manche. Il a l'air nul. Il a surtout l'air de faire semblant d'être nul.`,
  c: [['Accepter et jouer franchement', s => { if (winVs(55)) { fx({ money: 600 }); return [`Il était vraiment nul. Tu gagnes trois manches et tu repars avec ${fmt(600)}. Il voulait une revanche, tu as dit non.`, 'g']; } fx({ money: -600 }); return [`C'était un arnaqueur. Il t'a laissé gagner la première, puis il a tout empoché les yeux fermés. Tu perds ${fmt(600)}.`, 'b']; }],
    ['Faire semblant d\'être nul toi aussi', s => { if (chance(.55)) { fx({ money: 800 }); return [G(`Deux arnaqueurs à la même table. Mais tu étais meilleur. Tu repars avec ${fmt(800)} et son respect.`, `Deux arnaqueurs à la même table. Mais tu étais meilleure. Tu repars avec ${fmt(800)} et son respect.`), 'g']; } fx({ money: -400 }); return ['Il t\'a percé à jour dès ton premier coup. Il a joué sérieusement, toi aussi, et il était meilleur.', 'b']; }],
    ['Refuser', () => ['Tu refuses poliment. Un autre client accepte. Tu regardes l\'arnaque se dérouler en buvant ton verre.', 'n']]] });
