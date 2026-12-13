/* ===== GALÈRE v5.83 — glisse et urbain : snowboard, skateboard, BMX, escalade. X Games, JO, coupe du monde,
   vidéos et sponsors, la culture de la rue, numéro 1 mondial daté, et des moments propres à chaque sport. ===== */
FK('snowboard', { n: 'Snowboard', blurb: 'Pipe, slopestyle et poudreuse, avec un bonnet', cat: 'glisse', from: 1977, start: 8, peak: [20, 28], ret: 33,
  art: 'le snowboard', clubLbl: 'Station', club: 'le club de glisse de la station', unit: ['contest', 'contests'], per: [4, 9], prize: [500, 5000],
  pos: ['Halfpipe', 'Slopestyle', 'Snowboardcross', 'Big air'],
  join: 'Première descente en snowboard. Tu passes la journée sur les fesses, puis sur les genoux, puis sur les fesses. Le dernier jour, tu fais un virage. Tu es accro.',
  train: ['Toute la journée au snowpark. Tu tentes le même saut quarante fois.', 'Trampoline et airbag : tu apprends le double cork sans te casser le cou.', 'Hors-piste avec les locaux. Tu as de la neige jusqu\'à la taille, et le sourire.'],
  winL: ['Tu poses un double cork 1440 en finale. Le speaker hurle dans son micro.', 'Victoire en slopestyle avec un run propre du premier au dernier module.'],
  loseL: ['Tu tombes sur ton dernier saut, à deux mètres de l\'arrivée.', 'Les juges ont préféré un Japonais de seize ans qui tourne comme une toupie.'],
  ranks: ['Rideur·se de station', 'Rideur·se sponsorisé·e', 'Membre du circuit de coupe du monde', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 1997 ? 'les X Games d\'Aspen' : 'l\'US Open de snowboard', need: 80, prize: 50000, pal: y => y >= 1997 ? 'Médaille d\'or aux X Games' : 'Vainqueur·e de l\'US Open', txt: 'tu envoies ton run parfait sous les projecteurs. Le public lance des bonnets. Tu repars avec une médaille et un contrat vidéo.' },
  pro: { from: 1985, need: 60, sal: [5000, 30000, 600000], who: () => ['Burton', 'Rossignol', 'Red Bull', 'Monster Energy'], lab: 'Signer avec', comp: 'Rideur·se professionnel·le', seek: 'Chercher un sponsor', why: 'Tes vidéos tournent sur internet' },
  oly: y => y >= 1998 && (y - 1998) % 4 === 0, olyName: y => `Jeux olympiques d'hiver de ${({ 1998: 'Nagano', 2002: 'Salt Lake City', 2006: 'Turin', 2010: 'Vancouver', 2014: 'Sotchi', 2018: 'Pyeongchang', 2022: 'Pékin', 2026: 'Milan-Cortina', 2030: 'les Alpes françaises' })[y] || 'l\'hiver'}`, nat: 'Équipe de France', natFrom: 1998,
  inj: [['clavicule cassée', 2, 3], ['commotion sur la réception', 1, 2], ['rupture des ligaments croisés', 7, 10], ['poignet cassé', 1, 2]],
  evs: [['r14_avalanche', .15], ['r14_video', .25]] });

FK('skate', { n: 'Skateboard', blurb: 'La rue, les rampes, les bleus et les JO depuis 2021', cat: 'glisse', from: 1963, start: 8, peak: [17, 26], ret: 32,
  art: 'le skate', clubLbl: 'Spot', club: 'le skatepark du quartier', unit: ['contest', 'contests'], per: [4, 10], prize: [300, 3000],
  pos: ['Street', 'Park', 'Bowl', 'Vert'],
  join: 'Tu poses le pied sur ta première planche. Elle part toute seule, toi tu restes sur place, sur le dos. Les grands du skatepark applaudissent. C\'est le baptême.',
  train: ['Tu tentes ton kickflip deux cents fois. Il passe une fois. Tu cries dans le vide.', 'Session au skatepark jusqu\'à la nuit. La police municipale vient te demander de partir.', 'Tu travailles ton slide sur le muret de la mairie. Le gardien te connaît par ton prénom.'],
  winL: ['Tu gagnes avec un trick que personne n\'avait jamais posé en compétition.', 'Run parfait en bowl, la foule tape sur la rampe pour toi.'],
  loseL: ['Tu rates ton dernier trick trois fois de suite. Ta planche finit dans le public.', 'Les juges ont préféré un gamin de quatorze ans. Il a l\'air d\'en avoir onze.'],
  ranks: ['Skateur·se de quartier', 'Skateur·se sponsorisé·e', 'Membre du circuit pro', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 2010 ? 'la Street League' : y >= 1995 ? 'les X Games' : 'le grand contest de Californie', need: 80, prize: 40000, pal: y => y >= 2010 ? 'Vainqueur·e de la Street League' : y >= 1995 ? 'Médaille d\'or aux X Games' : 'Vainqueur·e du grand contest de Californie', txt: 'tu poses ton dernier trick sous les cris. Le sponsor te tend un chèque géant. Tu ne sais pas où le ranger.' },
  pro: { from: 1975, need: 58, sal: [3000, 25000, 500000], who: () => ['Nike SB', 'Vans', 'Element', 'une marque de planches de Los Angeles'], lab: 'Signer avec', comp: 'Skateur·se professionnel·le', seek: 'Chercher un sponsor', why: 'Ta part vidéo a fait le tour des skateshops' },
  oly: y => y >= 2021 && (y === 2021 || olympicYear(y)), olyName: y => y === 2021 ? 'Jeux olympiques de Tokyo' : `Jeux olympiques de ${olympicCity(y)}`,
  inj: [['entorse de la cheville', 1, 2], ['poignet cassé', 1, 3], ['coccyx fêlé', 1, 2], ['tibia ouvert sur un rail', 1, 2]],
  evs: [['r14_rue', .25], ['r14_marque', .15]] });

FK('bmx', { n: 'BMX', blurb: 'Race ou freestyle : des petits vélos et des grands sauts', cat: 'vitesse', from: 1974, start: 7, peak: [20, 28], ret: 34,
  art: 'le BMX', clubLbl: 'Club', club: 'la piste de BMX de la ville', unit: ['course', 'courses'], per: [6, 14], prize: [300, 3000],
  pos: ['Race', 'Freestyle park', 'Flatland'],
  join: 'Tu prends le départ de ta première course de BMX. La grille tombe, tu pédales comme un fou, tu tombes au premier virage. Le coach t\'aide à te relever : « La prochaine fois, tu freines. »',
  train: ['Départs sur la grille, encore et encore. Tes cuisses tremblent.', 'Tu travailles le backflip dans la fosse à mousse. Tu atterris sur la tête, mais dans la mousse.', 'Séance de pumptrack : tu avances sans pédaler, juste en poussant sur les bosses.'],
  winL: ['Tu passes en tête au premier virage et tu ne lâches plus rien.', 'Victoire en freestyle avec un tailwhip qui fait lever le public.'],
  loseL: ['Accrochage au premier virage. Tu finis la course en poussant ton vélo.', 'Ta roue avant touche la bosse. Tu fais un vol plané. Pas dans le bon sens.'],
  ranks: ['Pilote de club', 'Pilote national·e', 'Membre du circuit de coupe du monde', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: 'les Championnats du monde UCI', need: 80, prize: 30000, pal: 'Champion·ne du monde de BMX', txt: 'tu franchis la ligne en tête avec une roue d\'avance. Tu enfiles le maillot arc-en-ciel. Tu le portes toute l\'année, même pour faire les courses.' },
  pro: { from: 1982, need: 60, sal: [5000, 20000, 250000], who: () => ['une équipe d\'usine', 'Red Bull', 'Monster Energy', 'la Fédération française de cyclisme'], lab: 'Rouler pour', comp: 'Pilote professionnel·le', seek: 'Chercher une équipe', why: 'Tes résultats ont fait parler' },
  oly: y => y >= 2008 && olympicYear(y), nat: 'Équipe de France', natFrom: 1990,
  inj: [['clavicule cassée', 2, 3], ['commotion après une chute', 1, 2], ['épaule luxée', 2, 3]],
  evs: [['r14_bmx_grille', .2]] });

FK('escalade', { n: 'Escalade', blurb: 'Bloc, difficulté, vitesse, et des doigts en acier', cat: 'endurance', from: 1985, start: 8, peak: [20, 30], ret: 36,
  art: 'l\'escalade', clubLbl: 'Salle', club: 'la salle d\'escalade du quartier', unit: ['compétition', 'compétitions'], per: [4, 9], prize: [300, 3000],
  pos: ['Bloc', 'Difficulté', 'Vitesse'],
  join: 'Première fois en salle d\'escalade. Tu montes jusqu\'en haut du mur facile, puis tu regardes en bas. Tu restes accroché·e dix minutes. Quelqu\'un te parle très doucement pour te faire descendre.',
  train: ['Poutre d\'entraînement : tu te suspends par le bout des doigts. Tes avant-bras sont en feu.', 'Tu travailles un bloc pendant deux heures. Tu le réussis à la trente-deuxième tentative.', 'Sortie en falaise le week-end. Le rocher est froid, la vue est magnifique.'],
  winL: ['Tu fais le top de la voie de finale. Personne d\'autre n\'y arrive.', 'Tu réussis les quatre blocs de la finale. La salle crie à chaque mouvement.'],
  loseL: ['Tu glisses sur la dernière prise. Tes doigts ont lâché à un centimètre du top.', 'Tu ne trouves pas la méthode du troisième bloc. Les autres l\'ont trouvée.'],
  ranks: ['Grimpeur·se de salle', 'Grimpeur·se de niveau national', 'Membre du circuit de coupe du monde', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: 'les Championnats du monde', need: 80, prize: 25000, pal: 'Champion·ne du monde d\'escalade', txt: 'tu fais le top de la voie de finale sous les applaudissements. En bas, tes adversaires viennent te prendre dans leurs bras. L\'escalade, c\'est ça.' },
  pro: { from: 1990, need: 60, sal: [4000, 18000, 200000], who: () => ['Petzl', 'La Sportiva', 'Black Diamond', 'The North Face'], lab: 'Signer avec', comp: 'Grimpeur·se professionnel·le', seek: 'Chercher un sponsor', why: 'Tes vidéos en falaise font le tour des réseaux' },
  oly: y => y >= 2021 && (y === 2021 || olympicYear(y)), olyName: y => y === 2021 ? 'Jeux olympiques de Tokyo' : `Jeux olympiques de ${olympicCity(y)}`, nat: 'Équipe de France', natFrom: 1990,
  inj: [['poulie du doigt cassée', 1, 3], ['épaule luxée', 2, 3], ['cheville cassée en tombant du bloc', 2, 3]],
  evs: [['r14_falaise', .25]] });

Object.entries({ snowboard: .25, skate: .25, bmx: .12, escalade: .12 }).forEach(([id, v]) => { SP[id].spons = v; });
R12_N1.push('snowboard', 'skate', 'bmx', 'escalade');

/* ---------- Snowboard ---------- */
ev({ id: 'r14_avalanche', title: 'Le hors-piste', keep: true, if: s => spIs(s, 'snowboard'),
  t: () => 'Le photographe de ton sponsor veut des images dans une pente vierge, hors-piste. Le risque d\'avalanche est marqué 4 sur 5. La lumière est parfaite.',
  c: [['Y aller', s => { if (chance(.15)) { if (chance(.25)) { die('emporté·e par une avalanche pendant un tournage hors-piste.'); return ['…', 'x']; } fx({ health: -25 }); s.p.sport.inj = Math.max(s.p.sport.inj, 2); return ['La plaque se détache sous ta planche. Tu es enseveli·e quatre minutes. Ton ami te sort avec sa pelle. Tu ne remonteras pas avant longtemps.', 'b']; } s.p.fame = clamp(s.p.fame + 8); fx({ money: Math.round(rnd(5000, 20000) * sportPay()) }); return ['La photo fait la couverture d\'un magazine de glisse. Ton sponsor double ta prime.', 'g']; }],
    ['Refuser, trop dangereux', () => { fx({ happy: -2 }); return ['Tu refuses. Le photographe soupire. Le lendemain, une avalanche part dans cette pente. Tu as bien fait.', 'n']; }]] });
ev({ id: 'r14_video', title: 'Ta part vidéo', keep: true, if: s => (spIs(s, 'snowboard') || spIs(s, 'skate')) && (s.p.sport.rp || 0) >= 30,
  t: s => s.p.sport.id === 'skate' ? 'Ton sponsor finance une vidéo. Tu as un mois pour filmer ta « part », trois minutes de tes meilleurs tricks. Il te faut un trick de fin énorme, sur un spot de rue célèbre.' : 'Ton sponsor finance une vidéo. Tu as un mois pour filmer ta « part », trois minutes de tes meilleurs tricks. Il te faut un saut de fin énorme, dans un vrai backcountry.',
  c: [['Tenter le trick de fin le plus dur', s => { if (winVs(66)) { s.p.fame = clamp(s.p.fame + 12); s.p.sport.rp = clamp((s.p.sport.rp || 0) + 5); spPal('Part vidéo culte'); return ['Tu le poses à la vingtième tentative. La vidéo sort, ta part tourne partout. Les gamins essaient de refaire ton trick.', 'big']; } fx({ health: -12 }); s.p.sport.inj = Math.max(s.p.sport.inj, 1); return ['Trente tentatives, trente chutes, et une cheville en vrac. Ta part sort sans trick de fin. Personne ne la remarque.', 'b']; }],
    ['Rester sur ce que tu maîtrises', s => { s.p.fame = clamp(s.p.fame + 3); return ['Ta part est propre et stylée. Pas révolutionnaire, mais ton sponsor est content.', 'n']; }]] });

/* ---------- Skate ---------- */
ev({ id: 'r14_rue', title: 'Le spot interdit', keep: true, if: s => spIs(s, 'skate'),
  t: () => 'Le meilleur spot de la ville, c\'est l\'escalier de marbre devant la préfecture. Interdit au skate, surveillé par un vigile. Tes potes filment.',
  c: [['Sauter l\'escalier', s => { if (chance(.4)) { const f = Math.round(135 * sportPay()); fx({ money: -f }); return [`Le vigile t'attrape avant le troisième essai. Amende : ${fmt(f)}. Tes potes ont filmé ta course-poursuite, ça fait plus de vues que le trick.`, 'n']; } s.p.fame = clamp(s.p.fame + 6); s.p.sport.form = clamp(s.p.sport.form + 4); return ['Tu poses le trick au deuxième essai, puis vous filez avant que le vigile arrive. Le clip est partout.', 'g']; }],
    ['Aller au skatepark', () => ['Tu vas au skatepark. C\'est légal, c\'est sûr, et il y a vingt gamins en trottinette.', 'n']]] });
ev({ id: 'r14_marque', title: 'Ta propre marque', keep: true, if: s => spIs(s, 'skate') && s.p.age >= 22 && (s.p.sport.rp || 0) >= 55 && !s.p.assets.some(a => a.r14brand),
  t: () => `Tu peux lancer ta propre marque de planches et de vêtements. Mise de départ : ${fmt(Math.round(40000 * sportPay()))}. Beaucoup de skateurs l'ont fait. Peu ont réussi.`,
  c: [['Lancer la marque', s => { const c = Math.round(40000 * sportPay()); if (s.p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); const a = addAsset({ k: 'biz', n: `Marque de skate « ${s.p.last} Skateboards »`, value: c, cost: c, margin: .08 + Math.min(.2, s.p.fame / 400) }); a.r14brand = 1; return ['Tu lances ta marque. Les premiers modèles partent en une semaine, surtout ceux avec ton nom dessus.', 'big']; }],
    ['Rester rideur pour un sponsor', () => ['Tu restes chez ton sponsor. Moins de risques, moins de liberté.', 'n']]] });

/* ---------- BMX ---------- */
ev({ id: 'r14_bmx_grille', title: 'La finale', keep: true, if: s => spIs(s, 'bmx') && (s.p.sport.rp || 0) >= 35,
  t: () => 'Finale de coupe du monde. Huit pilotes sur la grille, une piste de 400 mètres, 40 secondes de course. Au premier virage, tu as le choix.',
  c: [['Passer à l\'intérieur, au contact', s => { if (winVs(66)) { s.p.sport.rp = clamp((s.p.sport.rp || 0) + 5); fx({ money: Math.round(rnd(3000, 15000) * sportPay()), happy: 10 }); return ['Tu plonges à l\'intérieur, tu passes en tête. Personne ne te rattrape. Victoire !', 'g']; } fx({ health: -10 }); return ['Accrochage à l\'intérieur. Quatre pilotes au sol, dont toi.', 'b']; }],
    ['Prendre l\'extérieur, plus long mais plus sûr', s => { s.p.sport.rp = clamp((s.p.sport.rp || 0) + 1); return ['Tu restes debout pendant que les autres tombent. Troisième place. Un podium, c\'est un podium.', 'n']; }]] });

/* ---------- Escalade ---------- */
ev({ id: 'r14_falaise', title: 'La voie mythique', keep: true, if: s => spIs(s, 'escalade') && (s.p.sport.rp || 0) >= 40 && !s.p.sport.pal.some(x => x.startsWith('Réussite d')),
  t: () => 'Il existe une voie en falaise que très peu de grimpeurs au monde ont réussie, cotée 9a. Tu y passes tes week-ends depuis des mois. Aujourd\'hui, la météo est parfaite.',
  c: [['Faire l\'essai de ta vie', s => { if (winVs(74, 5)) { spPal('Réussite d\'une voie en 9a'); s.p.fame = clamp(s.p.fame + 10); fx({ happy: 20 }); return ['Tu enchaînes la voie sans tomber. En haut, tu cries. En bas, tes amis crient aussi. Ton nom entre dans le petit carnet des légendes du rocher.', 'big']; } fx({ happy: -3 }); return ['Tu tombes au dernier mouvement, comme les trente fois d\'avant. Tu reviendras.', 'n']; }],
    ['Te reposer et revenir plus fort', s => { s.p.sport.form = clamp(s.p.sport.form + 5); return ['Tu prends une semaine de repos. Tes doigts te remercient.', 'n']; }]] });
