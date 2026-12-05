/* ===== GALÈRE v3.9 — la santé et les addictions ===== */
/* Les vices de chaque époque (alcool, tabac, opium, cocaïne, haschisch, écrans, jeu…), la dépendance qui s'installe sans prévenir,
   le sevrage et les rechutes ; les maladies chroniques qui avancent par stades, et les traitements de chaque époque, de la saignée aux nanorobots.
   p.hp = { v: { [vice]: { d, mx, n, y0, ly, yu, h, cl, q, tries, dep } }, c: [ { id, k, s, y, kn, tr, hold, sub } ], fam: {}, hist: [[année, texte]], low, f: {} } */
const DEP = 45; /* au-delà : dépendance (consommation subie chaque année) */
function HP(p = S.p) {
  if (p.hp) return p.hp;
  const h = p.hp = { v: {}, c: [], fam: {}, hist: [], low: 0, f: {}, cid: 0 };
  if ((p.gen || 1) === 1) { const b = yearNow() - p.age; if (chance(.14)) h.fam.alcool = 1; if (b > 1650 && chance(.1)) h.fam.tabac = 1; if (chance(.06)) h.fam.cancer = 1; if (chance(.06)) h.fam.coeur = 1; if (chance(.04)) h.fam.diabete = 1; }
  if (p.addict > 0) { const v = h.v.alcool = vNew(); v.d = v.mx = p.addict; v.n = 5; v.y0 = yearNow(); }
  return h;
}
const vNew = () => ({ d: 0, mx: 0, n: 0, y0: 0, ly: 0, yu: 0, h: 0, cl: null, q: null, tries: 0 });
const vSt = k => { const H = HP(); return H.v[k] || (H.v[k] = vNew()); };
const vOf = k => (S.p.hp && S.p.hp.v[k]) || null;
const vDep = k => { const v = vOf(k); return !!v && v.d >= DEP; };
const vPrice = b => Math.max(1, Math.round(b * polPay()));
const usProhib = (y = yearNow()) => S.p.country === 'US' && y >= 1920 && y <= 1933;

/* ---------- Les vices, époque par époque ---------- */
const VX = {
  alcool: { s: 'Alcool', ic: 'glass', c: '#ff9f43', from: -9000, age: 14, k: .75, hu: [0, 2], hp: .9, perf: 6, rel: 5, yc: 1200, cost: 8,
    n: () => 'l\'alcool', t: y => y < -3000 ? 'Boissons fermentées' : 'Boire',
    d: y => usProhib(y) ? 'Gnôle de contrebande : c\'est la Prohibition' : y < -3000 ? 'Des fruits oubliés qui pétillent' : y < -600 ? 'Hydromel et cervoise' : y < 476 ? 'Vin coupé d\'eau et cervoise' : y < 1500 ? 'Cervoise, hypocras et vin' : y < 1850 ? 'Vin, cidre et eau-de-vie' : y < 1915 ? 'Absinthe, vin et eau-de-vie' : y < 1932 ? 'Gros rouge et apéritifs' : y < 1975 ? 'Gros rouge et pastis' : y < 2040 ? 'Bière, vin et shots' : 'Cocktails de synthèse',
    a1: () => 'Boire un verre ou deux', a2: y => y < 1900 ? 'Boire jusqu\'à rouler sous la table' : 'Se mettre une mine',
    u1: y => pick(y < -3000 ? ['Tu bois le jus de baies oublié au fond d\'une outre. Le monde devient doux et un peu penché.'] : y < 476 ? ['Une coupe de vin au miel, allongée d\'eau comme il se doit chez les gens civilisés.', 'Une corne de cervoise tiède. Tu chantes plus fort que d\'habitude.'] : y < 1500 ? ['Une chope de cervoise à la taverne. Un moine à la table d\'à côté boit trois fois plus que toi.', 'Un gobelet d\'hypocras épicé. Tu te sens soudain très noble.'] : y < 1850 ? ['Un pichet de vin au cabaret. Le vin est aigre, la compagnie aussi.', 'Une goutte d\'eau-de-vie « pour la digestion ». Tu digères très bien.'] : y < 1915 ? ['Une absinthe à l\'heure verte : le sucre, la cuillère, l\'eau qui trouble. Tu te sens poète.', 'Un petit verre au comptoir du zinc. Le patron raconte ses barricades pour la centième fois.'] : y < 1975 ? ['Un ballon de rouge au comptoir, debout, comme un vrai.', 'Un pastis en terrasse. Tu refais le monde avec le voisin.'] : y < 2040 ? ['Deux bières en terrasse. Le soleil, les potes, l\'addition qui pique.', 'Un verre de vin « pour accompagner le fromage ». Puis un deuxième pour accompagner le premier.'] : ['Un cocktail de synthèse « sans gueule de bois garantie ». Garantie non contractuelle.']),
    u2: y => pick(y < 476 ? ['Banquet arrosé jusqu\'au bout de la nuit. Tu as déclamé des vers à une amphore.'] : y < 1500 ? ['Tu as bu comme un templier. Réveil dans la paille, avec un cochon pour oreiller.'] : y < 1900 ? [`Tu as roulé sous la table du cabaret. On t'a ${G('ramené', 'ramenée')} chez toi dans une brouette.`, 'Une nuit à l\'eau-de-vie : tu as provoqué un garde en duel et embrassé un cheval.'] : y < 2000 ? ['Soirée qui dégénère : tu as dansé sur le comptoir et chanté du Sardou à des inconnus.', 'Tu as fini la bouteille de whisky de ton oncle. Il ne le sait pas encore.'] : ['Tu as enchaîné les shots. Tes stories de la nuit sont un document historique.', 'Réveil dans une baignoire, en tenue de soirée, avec un plot de chantier.']),
    bad: [
      y => { fx({ health: -12, happy: -4 }); return [y < 1900 ? `Tu t'es ${G('effondré', 'effondrée')} dans le caniveau. Les passants t'ont ${G('enjambé', 'enjambée')} sans s'arrêter.` : 'Coma éthylique. Réveil aux urgences, avec une perfusion dans le bras et beaucoup de honte.', 'b']; },
      y => { fx({ health: -8 }); return [y < 1900 ? 'Une bagarre a éclaté pour une histoire de cochon. Tu as pris une chope sur le crâne.' : 'Une bagarre a éclaté pour un regard de travers. Tu as pris un tabouret.', 'b']; },
      y => { fx({ happy: -7 }); return [y < 1950 ? 'Tu as insulté le curé devant tout le village. Il s\'en souviendra à confesse.' : y < 2005 ? 'Tu as appelé ton ex à 3 h du matin depuis une cabine. Tu as pleuré. Lui aussi, mais de rire.' : 'Tu as envoyé un message vocal de douze minutes à ton ex. Il a été écouté.', 'b']; },
      y => { if (y < 1910 || S.p.age < 18) { fx({ health: -6 }); return ['Tu es tombé dans l\'escalier en rentrant. L\'escalier n\'a rien.'.replace('tombé', G('tombé', 'tombée')), 'b']; } if (y >= 1978 && chance(.5)) { const m = vPrice(750); fx({ money: -m, happy: -6 }); return [`Tu as voulu rentrer en voiture. Contrôle d'alcoolémie : permis suspendu et ${fmt(m)} d'amende.`, 'b']; } fx({ health: -10, money: -vPrice(1500) }); return ['Tu as voulu rentrer en voiture. Tu as embouti un lampadaire. Le lampadaire va mieux que toi.', 'b']; }
    ],
    yr: y => y < 1900 ? 'Tu bois tous les jours. Au cabaret, ta chaise a pris la forme de ton derrière, et tes mains tremblent jusqu\'au premier verre.' : y < 1975 ? 'Le ballon de rouge du matin, l\'apéro de midi, la bouteille du soir. Tes mains tremblent jusqu\'au premier verre.' : 'Tu bois tous les soirs, « pour décompresser ». Le caviste t\'appelle par ton prénom et tes mains tremblent le matin.',
    stop: () => 'Tu ne bois plus une goutte.', lim: 'Ton foie a déposé une plainte. Repos.' },
  tabac: { s: 'Tabac', ic: 'fire', c: '#b08968', from: 1560, age: 12, k: 1.25, hu: [0, 1], hp: .5, perf: 0, rel: 0, yc: 2200, cost: 6, jail: 1,
    n: y => y < 2040 ? 'le tabac' : 'la nicotine', t: y => y < 1840 ? 'Tabac' : y < 2040 ? 'Fumer' : 'Vapeur de nicotine',
    d: y => y < 1700 ? 'Pipe et tabac à priser, la « poudre à la reine »' : y < 1840 ? 'Pipe, prise et chique' : y < 1900 ? 'Cigares et premières cigarettes' : y < 1960 ? 'Cigarettes : même les médecins fument' : y < 2010 ? 'Cigarettes' : y < 2040 ? 'Cigarettes ou vapoteuse' : 'Vapeur de nicotine aromatisée',
    a1: y => y < 1840 ? 'Une pipe ou une prise' : y < 2040 ? 'Fumer de temps en temps' : 'Tirer sur ta vapoteuse', a2: y => y < 1840 ? 'Fumer la pipe du matin au soir' : 'Fumer comme un pompier',
    u1: y => pick(y < 1700 ? ['Une prise de tabac, comme à la cour. Tu éternues avec beaucoup d\'élégance.', 'Ta première pipe : tu tousses, tu verdis, mais tu te trouves très à la mode.'] : y < 1900 ? ['Une pipe en terre au coin du feu. Ça sent le vieux loup de mer.', 'Une chique de tabac. Tu craches dans le crachoir du café, et tu le rates.'] : y < 1960 ? [`Une cigarette roulée, ${G('adossé', 'adossée')} au mur. Tu te prends pour une vedette de cinéma.`, 'Une cigarette avec le café. Ton médecin fume la même marque.'] : y < 2010 ? ['Une clope à la pause. C\'est là que se racontent tous les potins.', 'Une cigarette au fond du jardin, en cachette. Tes vêtements te trahissent.'] : y < 2040 ? ['Une clope dehors, sous la pluie, avec les autres exilés du trottoir.', 'Ta vapoteuse goût « mangue givrée » fait un nuage digne d\'une locomotive.'] : ['Une bouffée de nicotine à la fraise lunaire. Ton robot ménager tousse par solidarité.']),
    u2: y => y < 1840 ? 'Tu fumes ta pipe du matin au soir. Les rideaux de la maison sont devenus marron.' : 'Un paquet dans la journée. Tes doigts jaunissent, ta voix descend et ton souffle file.',
    bad: [y => { fx({ health: -6, money: -vPrice(200) }); return [y < 1900 ? `Tu t'es ${G('endormi', 'endormie')} avec ta pipe : ta paillasse a pris feu.` : `Tu t'es ${G('endormi', 'endormie')} avec ta cigarette : le matelas a pris feu.`, 'b']; },
      () => { fx({ happy: -3, health: -2 }); return ['Quinte de toux interminable devant tout le monde. Quelqu\'un t\'a tendu un mouchoir avec dégoût.', 'b']; }],
    yr: y => y < 1840 ? 'Ta pipe ne quitte plus ta bouche. Tes dents ont pris la couleur de ta pipe.' : y < 2040 ? 'Un paquet par jour. Tu tousses le matin, tu sens le cendrier et tu cours après ton souffle.' : 'Ta vapoteuse ne te quitte plus. Tu fais des nuages même en dormant.',
    stop: y => y < 1840 ? 'Tu as rangé ta pipe pour de bon.' : 'Tu as écrasé ta dernière cigarette.', lim: 'Tu as déjà assez enfumé tout le monde.' },
  cannabis: { s: 'Cannabis', ic: 'leaf', c: '#7bc96f', from: 1840, age: 15, k: .55, hu: [0, 1], hp: .4, perf: 5, rel: 2, yc: 1500, cost: 12,
    n: y => y < 1960 ? 'le haschisch' : 'le cannabis', t: y => y < 1960 ? 'Haschisch' : y < 2040 ? 'Cannabis' : 'Herbe légale',
    d: y => y < 1916 ? 'La « confiture verte » des poètes' : y < 1960 ? 'Le haschisch, vice de dandy' : y < 2040 ? 'Joints, fous rires et paranoïa' : 'En vente au distributeur, entre les sodas',
    a1: y => y < 1960 ? 'Goûter la confiture verte' : 'Fumer un joint', a2: y => y < 1960 ? 'Une cuillerée de trop' : 'Fumer jusqu\'à oublier ton prénom',
    u1: y => pick(y < 1916 ? ['Une cuillerée de « dawamesk » au club des Haschischins, sur l\'île Saint-Louis. Un poète te regarde rire pendant une heure.'] : y < 1960 ? ['Un peu de haschisch rapporté d\'Orient. Tu trouves le papier peint absolument fascinant.'] : y < 2040 ? ['Un joint qui tourne en soirée. Tu ris pendant dix minutes à cause du mot « pamplemousse ».', 'Un joint sur le balcon. Tu as une théorie sur l\'univers. Tu l\'as déjà oubliée.'] : ['Un joint légal, livré par drone, avec le ticket de caisse.']),
    u2: y => y < 1960 ? 'Une cuillerée de trop : tu as cru toute la nuit que ta main appartenait à quelqu\'un d\'autre.' : 'Tu as passé six heures à regarder le plafond. Il était passionnant, et il le sait.',
    bad: [() => { fx({ happy: -6 }); return ['Grosse parano : tu as cru que la police écoutait par le grille-pain. Tu as débranché le grille-pain.', 'b']; },
      () => { fx({ happy: -8, health: -3 }); return [`Bad trip : cœur qui s'emballe, sueurs froides et la certitude de mourir. Tu n'es pas ${G('mort', 'morte')}.`, 'b']; }],
    yr: () => 'Tu fumes tous les soirs. Tu avais des projets ; tu les feras demain.', stop: () => 'Tu ne fumes plus. Tes souvenirs reviennent, même les gênants.', lim: 'Tu as assez plané pour cette année.' },
  opiace: { s: 'Opiacés', ic: 'moon', c: '#9b8cff', from: 1660, age: 18, k: 1.6, hu: [1, 4], hp: 2.4, perf: 12, rel: 6, yc: 12000, cost: 25, hard: 1, od: [.04, 1 / 1200],
    n: y => y < 1850 ? 'le laudanum' : y < 1898 ? 'l\'opium' : y < 1960 ? 'la morphine' : y < 2040 ? 'l\'héroïne' : 'les opioïdes de synthèse', t: y => y < 1850 ? 'Laudanum' : y < 1916 ? 'Opium' : y < 1960 ? 'Morphine' : y < 2040 ? 'Héroïne' : 'Opioïdes de synthèse',
    d: y => y < 1916 ? 'En vente libre chez l\'apothicaire' : 'Dépendance éclair, overdose possible',
    a1: y => y < 1850 ? 'Quelques gouttes de laudanum' : y < 1916 ? 'Une pipe d\'opium à la fumerie' : 'En prendre une fois', a2: y => y < 1916 ? 'Une nuit entière à la fumerie' : 'Plonger pour de bon',
    u1: y => y < 1850 ? 'Quelques gouttes de laudanum dans un verre de vin, « pour les nerfs ». Le médecin en prescrit même aux bébés qui pleurent.' : y < 1916 ? 'Une pipe d\'opium dans une fumerie tendue de soie. Le temps s\'arrête, tes soucis aussi.' : y < 1960 ? 'Une piqûre de morphine. Une chaleur immense, puis plus rien n\'a d\'importance.' : y < 2040 ? 'Une chaleur immense, puis plus rien n\'a d\'importance. C\'est exactement ça, le piège.' : 'Un patch d\'opioïde de synthèse. Douceur garantie, facture différée.',
    u2: y => y < 1916 ? `Une nuit entière ${G('allongé', 'allongée')} sur les nattes de la fumerie. Tu en sors à midi, gris de teint et vide de poches.` : 'Tu as disparu trois jours. Personne ne sait où tu étais, toi non plus.',
    yr: y => y < 1916 ? 'Tu ne peux plus te passer de ta dose quotidienne. Ton apothicaire te salue avec un grand sourire.' : 'Ta journée tourne autour d\'une seule chose : la prochaine dose. Tout le reste passe après.',
    stop: () => 'Tu es sorti de l\'enfer de la dépendance. Tu revis.'.replace('sorti', G('sorti', 'sortie')), lim: 'Même ton corps te supplie d\'arrêter pour cette année.' },
  coke: { s: 'Cocaïne', ic: 'spark', c: '#e9ecf5', from: 1860, age: 18, k: 1.15, hu: [0, 3], hp: 1.6, perf: 6, rel: 4, yc: 15000, cost: 60, hard: 1, od: [.025, 1 / 3000],
    n: y => y < 2040 ? 'la cocaïne' : 'les neurostimulants', t: y => y < 2040 ? 'Cocaïne' : 'Neurostimulants',
    d: y => y < 1916 ? 'Vin Mariani et « coco » de pharmacie' : y < 1980 ? 'La « coco » des noctambules' : y < 2040 ? 'Euphorie hors de prix' : 'La concentration, en pilule',
    a1: y => y < 1916 ? 'Un verre de vin Mariani' : y < 2040 ? 'Une ligne' : 'Un neurostimulant', a2: y => y < 2040 ? 'Une nuit blanche à la cocaïne' : 'Trois jours sans dormir',
    u1: y => y < 1916 ? 'Un verre de vin Mariani, « le vin tonique des artistes ». Même le pape en boit. Tu te sens capable de tout.' : y < 1980 ? 'Une prise de « coco » dans les toilettes d\'un cabaret. Tu parles très vite à des gens très riches.' : y < 2040 ? 'Une ligne aux toilettes. Pendant vingt minutes, tu es la personne la plus intéressante du monde. Selon toi.' : 'Un neurostimulant : tu as rangé ton appartement, écrit un roman et appelé ta mère. En une heure.',
    u2: y => y < 1980 ? 'Une nuit à la « coco » dans les cabarets. Tu as les mâchoires serrées jusqu\'au surlendemain.' : 'Une nuit blanche à parler de ton projet de start-up à des inconnus. Au matin, tu n\'as plus de projet, ni d\'argent.',
    bad: [() => { fx({ health: -12 }); return ['Ton cœur s\'emballe à 180. Tu finis aux urgences avec un électrocardiogramme qui fait peur à l\'interne.', 'b']; },
      () => { fx({ happy: -5 }); return ['Saignement de nez en plein dîner. Tout le monde a compris.', 'b']; }],
    yr: () => 'Tu en prends tous les week-ends, puis tous les jours. Ton nez et ton compte en banque saignent.', stop: () => 'Tu ne touches plus à la poudre. Tes nuits redeviennent des nuits.', lim: 'Ta cloison nasale demande une trêve.' },
  hallu: { s: 'Hallucinogènes', ic: 'eye', c: '#ff6fd8', from: -40000, age: 14, k: .15, hu: [0, 2], hp: .2, perf: 2, rel: 0, yc: 200, cost: 10,
    ok: y => y < 476 || y >= 1950,
    n: y => y < 476 ? 'les champignons sacrés' : y < 1966 ? 'le LSD' : 'les hallucinogènes', t: y => y < 476 ? 'Champignons sacrés' : 'Hallucinogènes',
    d: y => y < 476 ? 'Le chaman en garde un panier' : y < 1966 ? 'Le LSD, encore légal et étudié par les psychiatres' : 'Champignons et buvards',
    a1: () => 'Un petit voyage', a2: () => 'Le grand voyage',
    u1: y => y < -3000 ? 'Le chaman te tend un champignon. Les peintures de la grotte se mettent à galoper.' : y < 476 ? 'Une coupe d\'un breuvage sacré pendant une cérémonie secrète. Tu as vu une déesse. Elle t\'a fait un clin d\'œil.' : y < 1966 ? 'Un buvard de LSD dans un laboratoire, « pour la science ». Tu entends les couleurs.' : 'Des champignons dans une forêt, entre amis. Les arbres respirent. Tu leur fais un câlin.',
    u2: () => pick(['Le grand voyage : tu as parlé à ton radiateur pendant six heures. Il avait des choses à dire.', 'Tu as compris l\'univers entier pendant une seconde. Puis tu as oublié.']),
    bad: [() => { fx({ happy: -10 }); return [`Bad trip. Pendant huit heures, tu étais ${G('persuadé', 'persuadée')} d'être une chaise.`, 'b']; }],
    yr: () => 'Tu pars en « voyage » tous les week-ends. Tes amis ne savent plus très bien où tu vis.', stop: () => 'Tu ne voyages plus qu\'en train.', lim: 'Ton cerveau a besoin de revenir de vacances.' },
  pilules: { s: 'Ecstasy', ic: 'disco', c: '#38d9f5', from: 1985, age: 18, k: .6, hu: [1, 3], hp: 1.1, perf: 4, rel: 2, yc: 2000, cost: 15, od: [.012, 0],
    n: y => y < 2040 ? 'l\'ecstasy' : 'les pilules de synthèse', t: y => y < 2040 ? 'Ecstasy' : 'Pilules de synthèse',
    d: () => 'Câlins, techno et descente du lundi', a1: () => 'Un cachet en soirée', a2: y => y < 2040 ? 'Toute la nuit en rave' : 'Une rave holographique de 48 heures',
    u1: () => pick(['Un cachet en soirée : tu aimes tout le monde, même le videur. Surtout le videur.', 'Tu as dansé quatre heures sans t\'arrêter et dit « je t\'aime » à onze inconnus.']),
    u2: () => 'Rave dans un hangar jusqu\'au lever du soleil. Le mardi, tu as pleuré devant une pub pour du yaourt. La descente.',
    bad: [() => { fx({ health: -10 }); return [`Coup de chaleur au milieu de la piste. Tu finis ${G('allongé', 'allongée')} à l'infirmerie de la rave, une bouteille d'eau sur le front.`, 'b']; },
      () => { fx({ happy: -10 }); return ['La descente du lundi : un trou noir de trois jours. Tout te semble gris, même le ciel bleu.', 'b']; }],
    yr: () => 'Tous les week-ends en soirée. Les lundis sont devenus des gouffres.', stop: () => 'Fini les cachets en soirée. Tu danses toujours, mais tu t\'en souviens.', lim: 'Tes neurones réclament une pause.' },
  ecrans: { s: 'Écrans', ic: 'pad', c: '#5aa9ff', from: 1960, age: 6, k: .5, hu: [0, 1], hp: 0, perf: 3, rel: 2, yc: 0, cost: 0,
    n: y => y < 1985 ? 'la télé' : y < 2008 ? 'les écrans' : y < 2040 ? 'ton téléphone' : 'le casque neural', t: y => y < 1985 ? 'Télé' : y < 2008 ? 'Écrans' : y < 2040 ? 'Scroller' : 'Casque neural',
    d: y => y < 1985 ? 'Le poste, du générique à la mire' : y < 2008 ? 'Télé, console et ordinateur' : y < 2040 ? 'Vidéos courtes, notifications, encore une' : 'Une réalité bien meilleure que la vraie',
    a1: y => y < 1985 ? 'Regarder la télé' : y < 2008 ? 'Une soirée devant l\'écran' : y < 2040 ? 'Scroller une heure' : 'Brancher le casque une heure',
    a2: y => y < 1985 ? `Rester ${G('scotché', 'scotchée')} jusqu'à la mire` : y < 2008 ? 'Une nuit blanche sur la console' : y < 2040 ? 'Scroller jusqu\'à 4 h du matin' : 'Ne plus débrancher le casque',
    u1: y => pick(y < 1985 ? ['Une soirée devant le poste. Toute la famille regarde le même programme, parce qu\'il n\'y en a qu\'un.', 'Tu as regardé un jeu télévisé où une vachette renverse un maire. Grand moment.'] : y < 2008 ? ['Une soirée devant l\'écran. Tu as zappé quatre cents fois et rien regardé.'] : y < 2040 ? ['Une heure de vidéos courtes : un chat, une recette, un drame, un chat. Tu ne te souviens de rien.', 'Tu as lu tous les commentaires d\'une dispute entre inconnus. Tu as pris parti.'] : ['Une heure dans le casque : tu as été dragon, puis dauphin, puis milliardaire.']),
    u2: y => y < 1985 ? `Tu es ${G('resté', 'restée')} devant le poste jusqu'à la mire de fin des programmes. Elle t'a regardé en silence.` : y < 2008 ? 'Nuit blanche sur la console. Tu as sauvé le royaume ; personne n\'a sauvé ta journée du lendemain.' : y < 2040 ? 'Il est 4 h du matin et tu regardes un monsieur repeindre une barrière. Tu ne sais plus pourquoi.' : 'Tu n\'as pas débranché le casque depuis deux jours. Ton robot ménager s\'inquiète.',
    yr: y => y < 1985 ? 'La télé est allumée du matin au soir. Tu connais les speakerines par leur prénom.' : y < 2008 ? 'Huit heures d\'écran par jour. Tu as les yeux rouges et le pouce musclé.' : y < 2040 ? `Ton téléphone t'annonce ${rnd(7, 11)} h de temps d'écran par jour en moyenne. Tu as fait défiler l'équivalent de trois tours Eiffel.` : 'Tu passes plus de temps dans le casque que dans la réalité. Ta plante verte est morte.',
    stop: y => y < 2008 ? 'Tu as éteint le poste. Tu as redécouvert les nuages.' : 'Ton temps d\'écran a fondu. Tu as redécouvert les nuages.', lim: 'Tes yeux demandent grâce.' },
  cafe: { s: 'Café', ic: 'drop', c: '#c08552', from: 1670, age: 12, k: .5, hu: [0, 1], hp: .3, perf: 0, rel: 0, yc: 300, cost: 1,
    n: y => y < 2040 ? 'le café' : 'la caféine de synthèse', t: y => y < 2040 ? 'Café' : 'Caféine de synthèse', d: y => y < 1789 ? 'La boisson à la mode des salons' : 'Le carburant de la nation',
    a1: () => 'Un petit noir', a2: () => 'Toute la cafetière',
    u1: y => y < 1789 ? `Une tasse dans un café à la mode, au milieu des philosophes. Tu te sens soudain très ${G('éclairé', 'éclairée')}.` : y < 1950 ? 'Un petit noir au comptoir. Ça réveillerait un mort.' : y < 2040 ? pick(['Un café, puis un autre. Ton cœur fait des claquettes.', 'Un expresso serré pour survivre à la réunion de 9 h.']) : 'Une gélule de caféine de synthèse. Goût : rien.',
    u2: () => 'Toute la cafetière. Tu entends les couleurs et ta paupière gauche danse toute seule.',
    bad: [() => { fx({ health: -2, happy: -2 }); return ['Palpitations : tu as cru faire une crise cardiaque. C\'était le sixième café.', 'b']; }],
    yr: () => 'Huit cafés par jour. Tu ne dors plus, mais tu es très efficace pour ne rien faire.', stop: () => 'Tu ne bois plus de café. Tu es calme, et un peu endormi.'.replace('endormi', G('endormi', 'endormie')), lim: 'Ton cœur bat déjà assez vite comme ça.' },
  jeu: { s: 'Jeux d\'argent', ic: 'dice', c: '#f5c518', from: -3000, age: 16, k: .7, hp: 0, perf: 3, rel: 5, yc: 0, cost: 0, notile: 1,
    n: () => 'les jeux d\'argent', yr: () => '', stop: () => 'Tu ne joues plus. Ton banquier t\'a envoyé des fleurs.' },
  cachets: { s: 'Cachets', ic: 'pill', c: '#a3a9bd', from: 1955, age: 14, k: .8, hp: .4, perf: 3, rel: 1, yc: 80, cost: 0, notile: 1,
    n: y => y < 1965 ? 'les tranquillisants' : 'les anxiolytiques', yr: () => 'Tu ne dors plus sans ton cachet, ni ne te lèves sans le suivant.', stop: () => 'Tu dors sans cachet. Mal, mais sans.' }
};
const VX_KEYS = Object.keys(VX);
const SANS = { alcool: 'boire une goutte', tabac: 'fumer', cannabis: 'fumer', jeu: 'jouer', ecrans: 'te noyer dans les écrans', cafe: 'boire un café' };
const vAvail = (k, y = yearNow()) => { const D = VX[k]; return !!D && avail(D, y) && (!D.ok || D.ok(y)); };
/* Ce qui est interdit, où et quand */
function vIllegal(k, y = yearNow(), cc = S.p.country) {
  if (k === 'alcool') return usProhib(y);
  if (k === 'opiace' || k === 'coke') return y >= (cc === 'US' ? 1914 : cc === 'FR' ? 1916 : cc === 'GB' ? 1920 : 1925);
  if (k === 'cannabis') { if (y >= 2040) return false; if ((cc === 'CA' && y >= 2018) || (cc === 'US' && y >= 2014) || (cc === 'DE' && y >= 2024) || (cc === 'TH' && y >= 2022)) return false; return y >= (cc === 'US' ? 1937 : cc === 'FR' ? 1916 : cc === 'GB' ? 1928 : 1925); }
  if (k === 'hallu') return y >= 1966;
  return k === 'pilules';
}
const vMult = k => { const p = S.p; return (1.45 - hid('will') / 100) * (HP().fam[k] ? 1.35 : 1) * (p.age < 18 ? 1.3 : 1) * (monthly() ? .35 : 1); };
function vCross(k, was) {
  const v = vOf(k), y = yearNow(); if (!v) return; v.mx = Math.max(v.mx, v.d);
  if (was < DEP && v.d >= DEP && !v.dep) { v.dep = 1; HP().hist.push([y, `Dépendance : ${lc1(VX[k].s)}`]); say(`Ça devient un besoin : tu es désormais ${G('dépendant', 'dépendante')} ${aArt(VX[k].n(y))}.`, 'b', 'Addiction'); }
  S.p.addict = vAgg();
}
const vAgg = () => { const H = S.p.hp; if (!H) return 0; let m = 0; for (const k in H.v) m = Math.max(m, H.v[k].d * (k === 'cafe' ? .3 : k === 'ecrans' ? .5 : k === 'jeu' ? .6 : 1)); return Math.round(m); };
/* Une consommation qui ne passe pas par une action « Excès » (bar, fête, casino, jeux vidéo, vie de bohème…) */
function vBump(k, n) {
  if (!VX[k] || !vAvail(k) || S.dead) return;
  const v = vSt(k), y = yearNow(), was = v.d;
  if (v.cl != null && v.mx < 30) v.cl = null;
  if (v.cl != null) { v.cl = null; v.d = Math.max(v.d, 30); HP().hist.push([y, `Rechute : ${lc1(VX[k].s)}`]); say(k === 'jeu' ? 'Une petite mise, « juste pour le plaisir », et tout revient. Rechute.' : k === 'alcool' ? 'Un verre, juste un, et tout revient. Rechute.' : k === 'ecrans' ? 'Une partie, juste une, et tu y as passé la nuit. Rechute.' : 'Juste une fois, et tout revient. Rechute.', 'b', 'Rechute'); }
  if (v.q) { v.q = null; v.tries++; }
  v.d = clamp(v.d + n * vMult(k)); v.n++; v.yu++; v.ly = y; if (!v.y0) v.y0 = y;
  vCross(k, was);
}

/* ---------- Consommer ---------- */
function vUse(k, lvl, o = {}) {
  const p = S.p, D = VX[k], y = yearNow(), v = vSt(k), H = HP();
  if (!vAvail(k)) return ['Introuvable à ton époque.', 'x'];
  if (!o.free && lim('vx_' + k, 4)) return [D.lim || 'Tu as assez donné pour cette année.', 'x'];
  const ill = vIllegal(k), old = y < 1916 && (k === 'opiace' || k === 'coke');
  const price = o.free || (p.deal && ill) ? 0 : vPrice(D.cost * (lvl === 2 ? 3 : 1) * (ill ? 1.6 : 1) * (old ? .4 : 1));
  if (price) { const e = pay(price, `Pas les moyens : il faut ${fmt(price)}.`); if (e) return [e, 'x']; }
  let pre = '';
  if (v.cl != null && v.mx < 30) v.cl = null;
  if (v.q) { v.q = null; v.tries++; pre = 'Tu craques : ton sevrage s\'arrête là. '; }
  if (v.cl != null) { pre = v.cl >= 1 ? `Après ${v.cl} an${v.cl > 1 ? 's' : ''} sans y toucher, tu replonges. ` : 'Tu replonges. '; v.cl = null; v.d = Math.max(v.d, 32); H.hist.push([y, `Rechute : ${lc1(D.s)}`]); }
  const was = v.d, first = !v.n;
  v.d = clamp(v.d + D.k * (lvl === 2 ? 8 : 3.5) * vMult(k)); v.n++; v.yu++; v.ly = y; if (!v.y0) v.y0 = y;
  const tol = Math.max(.25, 1 - v.d / 120);
  fx({ happy: Math.max(1, Math.round((lvl === 2 ? rnd(6, 11) : rnd(2, 5)) * tol)), health: -(D.hu ? D.hu[lvl - 1] : 0) });
  if (k === 'hallu' && p.art && !p.art.ret) p.art.insp = clamp((p.art.insp || 0) + 15);
  if (k === 'cafe' && chance(.25)) fx({ smarts: 1 });
  if (ill && !o.free && !p.deal && chance((lvl === 2 ? .06 : .03) * ((p.fame || 0) >= 40 ? 1.5 : 1))) { vCross(k, was); return vBust(k, pre); }
  if (lvl === 2 && D.od) { const r = vOD(k, pre); if (r) { vCross(k, was); return r; } }
  if (lvl === 2 && D.bad && chance(.15)) { const r = pick(D.bad)(y); vCross(k, was); return [pre + r[0], r[1]]; }
  vCross(k, was);
  const tip = first && D.hard ? ' Une petite voix te dit de ne pas recommencer.' : first && k === 'tabac' && y >= 1950 && y < 2040 ? ' Tu tousses comme un vieux moteur. Tu recommenceras quand même.' : '';
  return [pre + (o.txt || (lvl === 2 ? D.u2(y) : D.u1(y))) + tip, pre ? 'b' : 'n'];
}
/* Overdose pendant un excès */
function vOD(k, pre = '', force) {
  const v = vOf(k), D = VX[k], y = yearNow();
  if (!force && !chance(D.od[0] + v.d * D.od[1])) return null;
  const surv = (k === 'opiace' ? (y < 1971 ? .55 : .8) : k === 'coke' ? .72 : .88) + (hid('luck') - 50) / 400;
  if (chance(surv)) { fx({ health: -20, happy: -8 }); HP().hist.push([y, `Overdose (${lc1(D.s)})`]); return [pre + (k === 'pilules' ? `Malaise au milieu de la rave. Les secouristes t'ont ${G('évacué', 'évacuée')} sur une civière, sous les stroboscopes.` : y < 1916 ? 'Une dose de trop : tu as sombré dans un sommeil dont on a cru que tu ne reviendrais pas. Le médecin t\'a fait boire du café et marcher toute la nuit.' : y < 1971 ? `Overdose. Ton cœur a failli s'arrêter. Un ami t'a ${G('traîné', 'traînée')} jusqu'à l'hôpital.` : 'Overdose. Tu te réveilles aux urgences, un masque sur le visage. Le médecin te dit que tu as eu une chance énorme.'), 'b']; }
  die(vODCause(k)); return [pre + 'Ton cœur s\'arrête au milieu de la nuit.', 'death'];
}
function vODCause(k) {
  const p = S.p, y = yearNow();
  if (p.art && p.art.d === 'musique' && p.age === 27) return 'd\'une overdose à 27 ans. Tu rejoins le « club des 27 », pile à l\'âge réglementaire.';
  return k === 'coke' ? 'd\'un arrêt cardiaque, en pleine nuit blanche.' : k === 'pilules' ? 'd\'un coup de chaleur au milieu d\'une rave.' : y < 1916 ? 'd\'une dose d\'opium de trop.' : 'd\'une overdose.';
}
/* Se faire prendre avec un produit interdit */
function vBust(k, pre = '') {
  const p = S.p, y = yearNow(), fr = p.country === 'FR';
  if (p.age < 18) { fx({ happy: -6 }); return [`${pre}La police te ramène chez tes parents. Ta mère te regarde comme si tu avais braqué une banque.`, 'b']; }
  if (k === 'alcool') { const m = vPrice(100); fx({ money: -m, happy: -4 }); return [`${pre}Descente de police dans le bar clandestin ! Tu files par la porte de derrière, mais pas assez vite : ${fmt(m)} d'amende.`, 'b']; }
  if (fr && y >= 2020 && chance(.8)) { const m = vPrice(200); fx({ money: -m, happy: -3 }); return [`${pre}Contrôle de police : amende forfaitaire de ${fmt(m)}. Le policier te souhaite une bonne soirée.`, 'b']; }
  if (chance(p.country === 'US' ? .5 : .3)) return arrest(.25, `${pre}Contrôle de police : tu avais de quoi consommer sur toi.`, 'usage de stupéfiants');
  fx({ happy: -6 }); return [`${pre}${y < 1970 ? 'Un agent te surprend avec ta marchandise. Amende et grand sermon.' : 'Garde à vue, puis rappel à la loi. Ton nom est maintenant dans un fichier.'}`, 'b'];
}
QUALIF['usage de stupéfiants'] = 1;
function vMenu(k) {
  const D = VX[k], y = yearNow(), ill = vIllegal(k), p = S.p, v = vOf(k);
  const pr = l => p.deal && ill ? 'gratuit (tu te sers dans ta marchandise)' : D.cost ? fmt(vPrice(D.cost * (l === 2 ? 3 : 1) * (ill ? 1.6 : 1) * (y < 1916 && (k === 'opiace' || k === 'coke') ? .4 : 1))) : 'gratuit';
  const L = [{ n: D.a1(y), d: `${cap1(pr(1))}${ill ? ' · illégal' : ''}`, run: () => vUse(k, 1) },
    { n: D.a2(y), d: `${cap1(pr(2))} · bonheur ++, santé −−${D.od ? ' · overdose possible' : ''}`, danger: D.hard ? 1 : 0, run: () => vUse(k, 2) }];
  if (v && (v.d >= 15 || v.q)) L.push({ n: 'Arrêter', d: v.q ? 'Sevrage en cours' : 'Sevrage, aide, cure', menu: () => vQuitMenu(k) });
  return L;
}

/* ---------- Arrêter ---------- */
const QM = {
  seul: { n: () => 'À la dure, tout seul', p: .2, cost: 0, go: () => 'Tu jettes tout et tu serres les dents.' },
  chaman: { n: () => 'Le rituel du chaman', to: -3001, p: .2, cost: 0, go: () => 'Le chaman te fait boire une décoction amère et danse autour de toi trois nuits durant.' },
  dieux: { n: y => y < 476 ? 'Un vœu solennel aux dieux' : 'Un pèlerinage et un vœu', from: -3000, to: 1899, p: .2, cost: 20, go: y => y < 476 ? 'Tu fais le vœu solennel de ne plus y toucher, devant l\'autel et un prêtre qui bâille.' : 'Tu fais un pèlerinage à pied et tu jures devant la statue du saint de ne plus y toucher.' },
  thermes: { n: y => y < 476 ? 'Une cure aux thermes' : 'Une cure aux eaux', from: -100, to: 1950, p: .22, cost: 300, only: ['alcool', 'opiace', 'tabac', 'cafe'], go: () => 'Trois semaines aux eaux : bains, massages, et pas une goutte de quoi que ce soit.' },
  temp: { n: () => 'Signer la promesse de tempérance', from: 1835, to: 1960, p: .25, cost: 0, only: ['alcool'], go: () => 'Tu signes la promesse de tempérance devant toute la société. On t\'offre un insigne et un verre de sirop.' },
  maison: { n: () => 'Cure en maison de santé', from: 1850, to: 1969, p: .35, cost: 1500, not: ['ecrans', 'cafe', 'jeu'], go: () => 'Tu entres dans une maison de santé : murs blancs, douches froides et infirmières inflexibles.' },
  groupe: { n: (y, k) => k === 'alcool' ? 'Les Alcooliques anonymes' : k === 'jeu' ? 'Les Joueurs anonymes' : 'Un groupe de parole', from: 1950, p: .33, cost: 0, not: ['cafe'], go: (y, k) => k === 'alcool' ? `« Bonjour, je m'appelle ${S.p.first} et je suis ${G('alcoolique', 'alcoolique')}. » Tout le monde répond « Bonjour ${S.p.first} ».` : 'Tu rejoins un groupe de parole. Chaque semaine, des chaises en cercle, du café tiède et des histoires qui ressemblent à la tienne.' },
  cure: { n: (y, k) => k === 'ecrans' ? 'Stage de déconnexion' : 'Cure de désintox', from: 1970, p: .45, cost: 2500, not: ['cafe'], go: (y, k) => k === 'ecrans' ? 'Dix jours sans réseau dans un gîte : randonnée, jeux de société et crises de manque devant le paysage.' : 'Cure de désintox : trois semaines de poterie, de sport et de larmes.' },
  patch: { n: () => 'Patchs et gommes à la nicotine', from: 1992, p: .35, cost: 250, only: ['tabac'], go: () => 'Tu colles un patch sur ton bras et tu mâches des gommes comme une vache.' },
  vape: { n: () => 'Passer à la vapoteuse', from: 2010, to: 2039, p: .3, cost: 100, only: ['tabac'], go: () => 'Tu passes à la vapoteuse et tu souffles des nuages goût fraise comme une locomotive.' },
  subst: { n: () => 'Traitement de substitution', from: 1995, p: .5, cost: 300, only: ['opiace'], go: () => 'Un médecin te prescrit un traitement de substitution. Un comprimé chaque matin, et le manque se calme.' },
  hypno: { n: () => 'Hypnose', from: 1980, p: .18, cost: 300, not: ['opiace'], go: () => `Un hypnotiseur te fait fixer un pendule. Tu t'es surtout ${G('endormi', 'endormie')}.` },
  interdit: { n: y => y < 1990 ? 'Te faire interdire de casino' : 'Te faire interdire de jeux', from: 1950, p: .45, cost: 0, only: ['jeu'], go: () => 'Tu te fais inscrire sur la liste des interdits de jeux. Ta photo est affichée à l\'entrée de tous les casinos du pays.' },
  detox: { n: () => 'Supprimer toutes les applis', from: 2008, to: 2039, p: .3, cost: 0, only: ['ecrans'], go: () => 'Tu supprimes toutes les applis et tu passes ton téléphone en noir et blanc. Il est devenu triste comme une calculatrice.' },
  the: { n: () => 'Passer au thé', from: 1650, p: .45, cost: 0, only: ['cafe'], go: () => 'Tu passes au thé. C\'est comme le café, mais triste.' },
  implant: { n: () => 'Implant anti-envie', from: 2045, p: .8, cost: 8000, go: () => 'Un implant dans le cortex efface l\'envie. Tu as un peu mal à la tête, c\'est tout.' }
};
const qmOk = (m, k) => { const M = QM[m]; return avail(M) && (!M.only || M.only.includes(k)) && (!M.not || !M.not.includes(k)); };
const qmChance = (m, k) => { const v = vOf(k) || vNew(), M = QM[m]; return Math.max(.03, Math.min(.92, M.p + (hid('will') - 50) / 150 - Math.max(0, v.d - DEP) / 200 + Math.min(.12, (v.tries || 0) * .03) + (v.d < DEP ? .25 : 0))); };
function vQuitMenu(k) {
  const y = yearNow(), v = vOf(k);
  if (v && v.q) return [{ n: 'Sevrage en cours', d: `${QM[v.q.m].n(y, k)} · on verra l'an prochain si ça tient`, dis: true, run: () => ['', 'x'] }];
  return Object.keys(QM).filter(m => qmOk(m, k)).map(m => { const c = medCost(QM[m].cost); return { n: QM[m].n(y, k), d: `${c ? fmt(c) : 'Gratuit'}${c && covered() ? ' après remboursement' : ''} · ${chanceLbl(qmChance(m, k))}`, run: () => vQuit(k, m) }; });
}
function vQuit(k, m) {
  const p = S.p, D = VX[k], M = QM[m], v = vSt(k), y = yearNow();
  if (v.q) return ['Tu es déjà en plein sevrage. Tiens bon.', 'x'];
  if (v.d < 10) return ['Pas besoin : ce n\'est pas (encore) un problème.', 'x'];
  const cost = medCost(M.cost), e = pay(cost, `Il faut ${fmt(cost)}. Tu ne les as pas.`); if (e) return [e, 'x'];
  v.q = { m, y, b: 0 };
  let w = '';
  if (v.d >= DEP) {
    const hardOp = k === 'opiace' && m !== 'subst' && m !== 'implant';
    fx(hardOp ? { happy: -12, health: -8 } : { happy: -6, health: -2 });
    w = k === 'opiace' ? (hardOp ? ' Le manque te tord le ventre : sueurs, tremblements, nuits blanches.' : ' Le manque se tient à distance.') : k === 'alcool' ? ' Les mains qui tremblent, les sueurs, les nuits agitées : ton corps proteste.' : k === 'tabac' ? ' Tu es irritable comme un chat mouillé et tu mâchonnes des crayons.' : k === 'jeu' ? ' Chaque ticket à gratter t\'appelle par ton prénom.' : ' Le manque se fait sentir.';
  }
  return [`${M.go(y, k)}${w} On verra dans un an si ça tient.`, 'n'];
}

/* ---------- Les maladies chroniques ---------- */
const CANCER_SUB = () => { const p = S.p, t = vOf('tabac'), a = vOf('alcool'); if (t && t.h > 8 && chance(.55)) return pick(['du poumon', 'du poumon', 'de la gorge', 'de la vessie']); if (a && a.h > 6 && chance(.5)) return pick(['du foie', 'de la gorge', 'de l\'œsophage']); return pick(['du côlon', 'de la peau', 'du sang', 'du pancréas', 'de l\'estomac', 'des os', p.gender === 'F' ? 'du sein' : 'de la prostate', p.gender === 'F' ? 'du sein' : 'de la prostate']); };
const CHR = {
  cancer: { max: 4, drain: [0, 2, 5, 9], die: [0, 0, .04, .35], fam: 1,
    lb: (y, c) => y < 1850 ? 'Tumeur' : `Cancer ${c.sub}`, n: (y, c) => y < 1850 ? 'une tumeur' : `un cancer ${c.sub}`,
    dx: (y, c) => y < -3000 ? 'Une grosseur dure pousse sous ta peau. Le chaman fronce les sourcils et ne dit rien.' : y < 1850 ? 'Une boule dure a poussé, et elle grossit. Le médecin parle d\'un « squirrhe », le mal que les Grecs appelaient « le crabe ».' : y < 1950 ? `Le diagnostic tombe : ${c.sub ? 'un cancer ' + c.sub : 'un cancer'}. Le médecin baisse les yeux.` : `Le diagnostic tombe après une biopsie : un cancer ${c.sub}. Le cancérologue te parle de « protocole » et de « chances ».`,
    prog: () => .45, cause: (y, c) => y < 1850 ? 'd\'une tumeur que les médecins appelaient « le crabe ».' : c.sub === 'du poumon' && vOf('tabac') && vOf('tabac').h > 8 ? `d'un cancer du poumon. ${y >= 2003 ? 'C\'était pourtant écrit en gros sur le paquet.' : 'Le tabac a fini par présenter l\'addition.'}` : `d'un cancer ${c.sub}, après un long combat.` },
  coeur: { max: 4, drain: [0, 1, 3, 6], die: [0, 0, 0, .2], fam: 1,
    lb: y => y < 1900 ? 'Cœur fatigué' : 'Maladie cardiaque', n: y => y < 1900 ? 'un cœur fatigué' : 'une maladie cardiaque',
    dx: y => y < 1900 ? 'Tu t\'essouffles dans l\'escalier et ton cœur cogne comme un tambour. Le médecin parle d\'un « cœur fatigué ».' : 'Une douleur serre ta poitrine dès que tu montes un escalier. Le cardiologue parle d\'artères bouchées.',
    prog: () => (vDep('tabac') || vDep('coke') ? .25 : .15), cause: y => y < 1900 ? 'd\'un cœur qui a lâché d\'un coup.' : y < 1950 ? 'd\'une crise cardiaque.' : 'd\'une crise cardiaque devant le journal de 20 h.' },
  diabete: { max: 4, drain: [0, 1, 3, 6], die: [0, 0, .03, .35], fam: 1,
    lb: y => y < 1900 ? 'Maladie du sucre' : 'Diabète', n: y => y < 1900 ? 'la maladie du sucre' : 'du diabète',
    dx: y => y < 1900 ? 'Tu as tout le temps soif et tu cours sans arrêt au pot de chambre. Le médecin goûte ton urine : elle est sucrée. C\'est la maladie du sucre.' : 'Prise de sang : ton taux de sucre crève le plafond. Diabète.',
    prog: (c, y) => y < 1922 ? .35 : .2, cause: y => y < 1922 ? 'du diabète, sans insuline à ton époque.' : 'de complications du diabète.' },
  foie: { max: 4, drain: [1, 3, 5, 9], die: [0, 0, .05, .4],
    lb: y => y < 1819 ? 'Foie malade' : 'Cirrhose', n: y => y < 1819 ? 'un foie malade' : 'une cirrhose',
    dx: y => `Ton teint vire au jaune et ton ventre gonfle. Le médecin palpe ton foie : il est dur comme une pierre. ${y >= 1819 ? 'Cirrhose.' : 'Trop de boisson, dit-il.'}`,
    prog: () => (vDep('alcool') ? .28 : .05), cause: y => y >= 1819 ? 'd\'une cirrhose. L\'apéro a gagné.' : 'd\'un foie ruiné par la boisson.' },
  poumons: { max: 4, drain: [1, 2, 4, 7], die: [0, 0, .03, .25],
    lb: () => 'Bronchite chronique', n: () => 'une bronchite chronique obstructive',
    dx: () => 'Tu tousses tous les matins et tu t\'essouffles au moindre effort. Le médecin écoute tes poumons et soupire longuement.',
    prog: () => (vDep('tabac') ? .2 : .05), cause: y => y < 1960 ? 'd\'une bronchite chronique qui a fini par t\'étouffer.' : 'd\'une insuffisance respiratoire, sous oxygène.' },
  alzheimer: { max: 4, drain: [0, 1, 2, 4], die: [0, 0, .05, .3], fam: 1,
    lb: y => y < 1906 ? 'Sénilité' : 'Maladie d\'Alzheimer', n: y => y < 1906 ? 'la sénilité' : 'la maladie d\'Alzheimer',
    dx: y => y < 1906 ? 'Tu oublies les prénoms, puis le chemin de la maison. On dit que tu « retombes en enfance ».' : 'Tu as rangé tes clés dans le frigo. Deux fois. Le neurologue te fait dessiner une horloge. Alzheimer.',
    prog: () => .33, cause: y => y < 1906 ? 'de vieillesse, l\'esprit parti bien avant le corps.' : 'de la maladie d\'Alzheimer. Tu ne te souvenais plus de grand-chose, mais tu souriais.' },
  arthrose: { max: 3, drain: [0, 0, 1], felt: 1,
    lb: y => y < 1900 ? 'Rhumatismes' : 'Arthrose', n: y => y < 1900 ? 'des rhumatismes' : 'de l\'arthrose',
    dx: y => `Tes genoux grincent comme une vieille porte et tu sais prédire la pluie. ${y < 1900 ? 'Rhumatismes.' : 'Arthrose.'}`, prog: () => .12 },
  depr: { max: 3, drain: [0, 0, 1], felt: 1, mental: 1,
    lb: y => y < 1850 ? 'Mélancolie' : y < 1950 ? 'Neurasthénie' : 'Dépression', n: y => y < 1850 ? 'la mélancolie' : y < 1950 ? 'une neurasthénie' : 'une dépression',
    dx: y => y < 1850 ? 'Une tristesse lourde ne te quitte plus. Le médecin parle de « mélancolie », un excès de bile noire.' : y < 1950 ? `Tu es ${G('épuisé', 'épuisée')}, tout te pèse, rien ne te fait plaisir. Le médecin parle de « neurasthénie ».` : 'Tu n\'arrives plus à te lever le matin et rien ne te fait plaisir. Ton médecin parle de dépression, et te dit que ça se soigne.',
    prog: () => (S.p.st.happy < 30 ? .2 : 0), rec: () => (S.p.st.happy >= 45 ? .25 : .08) },
  vih: { max: 4, drain: [0, 1, 4, 8], die: [0, 0, .05, .45], from: 1981,
    lb: y => y < 1996 ? 'Sida' : 'VIH', n: y => y < 1996 ? 'le sida' : 'le VIH',
    dx: y => y < 1985 ? 'Fièvres, infections à répétition, épuisement. Les médecins parlent d\'une nouvelle maladie qui fait peur à tout le monde : le sida.' : `Le test est positif : VIH. ${y < 1996 ? 'À ton époque, il n\'existe pas encore de vrai traitement.' : 'Le médecin t\'explique qu\'avec le traitement, on vit normalement.'}`,
    prog: (c, y) => (y < 1996 ? .3 : .25), cause: () => 'du sida, comme tant d\'autres dans ces années-là.' }
};
const STAGES = { cancer: y => y < 1850 ? ['Débutante', 'Installée', 'Avancée', 'Terminale'] : y < 1950 ? ['Débutant', 'Installé', 'Avancé', 'Terminal'] : ['Stade 1 : localisé', 'Stade 2', 'Stade 3 : étendu', 'Stade 4 : métastases'], depr: () => ['Légère', 'Modérée', 'Sévère'], arthrose: () => ['Légère', 'Gênante', 'Invalidante'] };
const stageLbl = c => (STAGES[c.k] || (() => ['Débutant', 'Installé', 'Avancé', 'Terminal']))(yearNow())[c.s - 1];
const hpConds = (kn = true) => (S.p.hp ? S.p.hp.c.filter(c => !kn || c.kn) : []);
function hpNew(k) {
  const H = HP(), y = yearNow(), c = { id: ++H.cid, k, s: 1, y, kn: !!CHR[k].felt };
  if (k === 'cancer') c.sub = CANCER_SUB();
  H.c.push(c); if (c.kn) hpDiag(c);
}
function hpDiag(c) { const y = yearNow(); c.kn = true; c.dy = y; HP().hist.push([y, cap1(CHR[c.k].lb(y, c))]); fx({ happy: -6 }); say(CHR[c.k].dx(y, c), 'b', 'Santé'); }
function hpRemove(c, txt) { const H = HP(); H.c = H.c.filter(x => x !== c); H.hist.push([yearNow(), `Guérison : ${lc1(CHR[c.k].lb(yearNow(), c))}`]); if (txt) say(txt, 'g', 'Santé'); }
/* Qui tombe malade de quoi, cette année */
function hpOnset() {
  const p = S.p, a = p.age, y = yearNow(), H = HP(), has = k => H.c.some(c => c.k === k);
  const hv = k => (H.v[k] ? H.v[k].h : 0), F = k => (H.fam[k] ? 1.7 : 1), gm = 1.3 - hid('genes') / 166;
  const add = (k, r) => { if (!has(k) && avail(CHR[k]) && chance(r * gm)) hpNew(k); };
  if (a >= 25) add('cancer', .00018 * (a - 22) * (1 + hv('tabac') * .03 + hv('alcool') * .015) * F('cancer') * (y < 1850 ? .6 : 1));
  if (a >= 38) add('coeur', .00021 * (a - 33) * (1 + hv('tabac') * .03 + hv('coke') * .1 + (p.st.health < 40 ? .5 : 0)) * F('coeur'));
  if (a >= 30) add('diabete', (.0009 + .00005 * (a - 30)) * F('diabete') * (y >= 1960 ? 1.4 : 1));
  if (hv('alcool') >= 6 && vDep('alcool')) add('foie', .005 + hv('alcool') * .001);
  if (hv('tabac') >= 18) add('poumons', .004 + (hv('tabac') - 18) * .0012);
  if (a >= 62) add('alzheimer', .0004 * (a - 58) * F('alzheimer'));
  if (a >= 45) add('arthrose', .012);
  if (a >= 12) { if ((H.low || 0) >= 2) add('depr', .45); else if (['coke', 'opiace', 'pilules', 'cannabis', 'cachets'].some(vDep)) add('depr', .03); }
  if (y >= 1981 && y <= 2005 && vDep('opiace')) add('vih', y < 1988 ? .05 : .015);
}
/* Comment les maladies avancent */
function hpProgress() {
  const p = S.p, y = yearNow(), H = HP();
  for (const c of H.c.slice()) {
    if (S.dead) return;
    const D = CHR[c.k], T = c.tr && TRX[c.tr];
    if (T && T.mode === 'stab') {
      const cost = medCost(T.yc || T.cost);
      if (p.age >= 18 && p.money < cost) { c.tr = null; say(`Tu n'as plus les moyens de payer ton traitement (${lc1(T.n(y))}). Il s'arrête.`, 'b', 'Santé'); }
      else { if (p.age >= 18) { p.money -= cost; S.acc.out += cost; } p.st.health = clamp(p.st.health - D.drain[0]); continue; }
    }
    if (c.hold !== y - 1 && c.hold !== y && chance(D.prog(c, y)) && c.s < D.max) {
      c.s++;
      if (!c.kn && c.s >= 2) hpDiag(c);
      else if (c.kn) say(`${cap1(D.lb(y, c))} : ça s'aggrave (${lc1(stageLbl(c))}).`, 'b', 'Santé');
    }
    if (D.rec && chance(D.rec(c))) { if (c.s > 1) { c.s--; continue; } hpRemove(c, `${cap1(D.lb(y, c))} : tu vas mieux. Tu te remets à rire, à manger, à faire des projets.`); continue; }
    p.st.health = clamp(p.st.health - D.drain[c.s - 1]);
    if (c.k === 'depr') { p.st.happy = clamp(p.st.happy - 3 * c.s); if (p.job) p.job.perf = clamp(p.job.perf - 4 * c.s); }
    if (c.k === 'alzheimer') { p.st.smarts = clamp(p.st.smarts - 3 * c.s); if (c.kn && c.s >= 2 && chance(.4)) say(pick(['Tu as raconté la même histoire quatre fois au repas de famille. Elle était bien, à chaque fois.', 'Tu as cherché tes lunettes pendant une heure. Elles étaient sur ton nez.', 'Tu as appelé ton petit-fils par le nom du chien. Il a trouvé ça drôle.']), 'n', 'Santé'); }
    if (c.k === 'arthrose') p.st.happy = clamp(p.st.happy - 1);
    if (c.k === 'coeur' && c.s >= 2 && chance(.03 * c.s)) {
      const sv = (y < 1960 ? .45 : y < 1990 ? .65 : .82) + (c.tr ? .08 : 0) + (hid('luck') - 50) / 400;
      if (chance(sv)) { p.st.health = clamp(p.st.health - 15); H.hist.push([y, 'Crise cardiaque']); if (!c.kn) c.kn = true; say(y < 1950 ? 'Crise cardiaque ! Une douleur te broie le bras et la poitrine. Tu t\'en sors, de justesse, cloué au lit pour des semaines.'.replace('cloué', G('cloué', 'clouée')) : `Crise cardiaque ! ${y >= 1968 ? 'Le SAMU arrive en huit minutes et te ramène à la vie.' : 'Une ambulance arrive à temps.'} Tu t'en sors, avec une cicatrice et une peur bleue.`, 'b', 'Santé'); }
      else { die(D.cause(y, c)); return; }
    }
    if (D.die && chance(D.die[c.s - 1] * (c.tr ? .5 : 1))) { die(D.cause(y, c)); return; }
  }
}
/* La cause de la mort quand la santé tombe à zéro */
function hpCause() {
  const p = S.p, H = p.hp; if (!H) return null; const y = yearNow();
  const c = H.c.filter(c => CHR[c.k].cause).sort((a, b) => b.s - a.s)[0];
  if (c && c.s >= 2) return CHR[c.k].cause(y, c);
  const v = Object.keys(H.v).filter(k => H.v[k].d >= 60 && ['alcool', 'opiace', 'coke', 'pilules'].includes(k)).sort((a, b) => H.v[b].d - H.v[a].d)[0];
  if (v === 'alcool') return 'd\'épuisement. L\'alcool a fini le travail.';
  if (v === 'opiace' || v === 'coke' || v === 'pilules') return `d'épuisement, ${y < 1916 ? 'rongé par la drogue' : 'détruit par la drogue'}.`.replace(/(rongé|détruit)/, m => G(m, m + 'e'));
  return c ? CHR[c.k].cause(y, c) : null;
}

/* ---------- Se soigner ---------- */
const PUB_HEALTH = { FR: 1945, BE: 1945, DE: 1883, GB: 1948, CA: 1966, JP: 1961, PT: 1979, ES: 1986, BR: 1988, TH: 2002, MA: 2005, CH: 1996, AU: 1984, AE: 1971, SN: 2013 };
const covered = () => { const p = S.p, y = yearNow(), c = PUB_HEALTH[p.country]; return !!((c && y >= c) || (p.country === 'US' && p.age >= 65 && y >= 1965) || y >= 2040); };
const medCost = b => (!b ? 0 : Math.max(1, Math.round(b * polPay() * (covered() ? .12 : S.p.country === 'US' && yearNow() >= 1950 ? 2.2 : 1))));
const PRAY = { id: 'priere', n: y => y < -3000 ? 'Supplier les esprits' : y < 476 ? 'Une offrande aux dieux guérisseurs' : y < 1789 ? 'Prier et faire un pèlerinage' : 'Prier très fort', cost: 0, p: [.04, .02, .01, 0], mode: 'down', ok: ['Un matin, ça va mieux. Miracle, hasard, ou les deux.'], ko: ['Le ciel est resté muet. Il a beaucoup de dossiers en cours.'] };
const TR = {
  cancer: [PRAY,
    { id: 'apo', n: y => y < -3000 ? 'Les herbes du guérisseur' : y < 1500 ? 'Onguents et saignées' : 'Les remèdes de l\'apothicaire', to: 1879, cost: 30, p: [.05, .02, .01, 0], mode: 'cure', side: { health: -3 }, ko: ['On t\'a fait boire de l\'arsenic « pour assécher la tumeur ». Elle ne s\'est pas asséchée, toi si.'] },
    { id: 'vif', n: () => 'Opération à vif', from: -400, to: 1846, cost: 200, p: [.3, .15, .03, 0], mode: 'cure', side: { health: -15, happy: -10 }, die: .12, dieTxt: 'sur la table du chirurgien, opéré à vif avec une gorgée d\'eau-de-vie pour tout anesthésiant.', ok: ['Le chirurgien a coupé vite et bien, pendant que quatre gaillards te tenaient. Tu as hurlé, mais c\'est parti.'] },
    { id: 'chir', n: () => 'Chirurgie', from: 1847, cost: 3000, p: [.7, .5, .18, .03], mode: 'cure', side: { health: -8, happy: -4 }, die: y => y < 1900 ? .1 : y < 1950 ? .04 : .01, dieTxt: 'sur la table d\'opération.', ok: ['Le chirurgien a tout retiré. Il sort du bloc en souriant, ce qui est bon signe.'] },
    { id: 'radio', n: y => y < 1950 ? 'Rayons du radium' : 'Radiothérapie', from: 1905, cost: 4000, p: [.55, .45, .25, .05], mode: 'cure', side: { health: -6, looks: -2 } },
    { id: 'chimio', n: () => 'Chimiothérapie', from: 1955, cost: 6000, p: [.6, .55, .35, .08], mode: 'cure', side: { health: -6, looks: -8, happy: -8 }, ok: ['Six mois de chimio. Tu as perdu tes cheveux et dix ans de patience, mais les examens sont propres.'] },
    { id: 'immuno', n: () => 'Immunothérapie', from: 2015, cost: 25000, p: [.8, .7, .5, .18], mode: 'cure', side: { health: -3 } },
    { id: 'nano', n: () => 'Nanorobots chasseurs de tumeurs', from: 2045, cost: 40000, p: [.97, .92, .8, .45], mode: 'cure', ok: ['Des milliards de robots microscopiques ont chassé ta tumeur cellule par cellule. Tu as senti un léger chatouillement.'] },
    { id: 'douce', n: () => 'Médecine douce (citron, granules)', from: 1970, cost: 400, p: [.02, .01, 0, 0], mode: 'cure', ko: ['Ton cancer adore le jus de citron. Les granules, il ne les a même pas remarqués.'] }],
  coeur: [PRAY,
    { id: 'sangsue', n: () => 'Saignées et sangsues', to: 1850, cost: 20, p: [.03, .02, 0, 0], mode: 'down', side: { health: -5 } },
    { id: 'digit', n: () => 'Digitaline (extrait de digitale)', from: 1785, cost: 50, p: [.25, .2, .1, .03], mode: 'down' },
    { id: 'hyg', n: () => 'Régime, marche et repos', from: 1950, cost: 0, p: [.4, .25, .1, 0], mode: 'down', need: () => vDep('tabac') ? 'Le cardiologue refuse de s\'y intéresser tant que tu fumes' : null },
    { id: 'pontage', n: () => 'Pontage coronarien', from: 1967, cost: 15000, p: [.7, .65, .55, .3], mode: 'down2', side: { health: -10 }, die: .03, dieTxt: 'pendant ton pontage, le cœur ouvert.' },
    { id: 'stent', n: () => 'Pose d\'un stent', from: 1986, cost: 8000, p: [.8, .75, .6, .35], mode: 'down2', side: { health: -3 } },
    { id: 'greffe_c', n: () => 'Greffe du cœur', from: 1968, cost: 50000, p: [0, 0, .45, .45], mode: 'cure', side: { health: -12 }, die: y => y < 1985 ? .4 : .12, dieTxt: 'quelques jours après ta greffe du cœur. Ton corps a rejeté le nouveau.' },
    { id: 'coeur3d', n: () => 'Cœur imprimé en 3D', from: 2040, cost: 60000, p: [.95, .95, .9, .85], mode: 'cure' }],
  diabete: [PRAY,
    { id: 'eaux', n: () => 'Une cure aux eaux', to: 1921, cost: 300, p: [.3, .2, .1, 0], mode: 'hold' },
    { id: 'insuline', n: () => 'Insuline', from: 1922, cost: 300, yc: 300, p: [1, 1, .9, .6], mode: 'stab', ok: ['Des piqûres d\'insuline chaque jour. La maladie se tient tranquille.'] },
    { id: 'pancreas', n: () => 'Pancréas artificiel', from: 2032, cost: 20000, p: [.9, .9, .8, .6], mode: 'cure' }],
  foie: [PRAY,
    { id: 'vichy', n: () => 'Une cure à Vichy', from: 1600, to: 1960, cost: 400, p: [.12, .06, 0, 0], mode: 'down' },
    { id: 'greffe_f', n: () => 'Greffe du foie', from: 1985, cost: 50000, p: [0, .6, .55, .45], mode: 'cure', side: { health: -10 }, die: .08, dieTxt: 'des suites d\'une greffe du foie.', need: () => vDep('alcool') || vOf('alcool') && vOf('alcool').q ? 'Les médecins exigent d\'abord que tu arrêtes de boire' : null },
    { id: 'foie3d', n: () => 'Foie imprimé en 3D', from: 2045, cost: 40000, p: [.95, .9, .85, .8], mode: 'cure' }],
  poumons: [PRAY,
    { id: 'sana', n: () => 'Sanatorium à la montagne', from: 1850, to: 1960, cost: 1500, p: [.25, .15, .05, 0], mode: 'down', ok: ['Six mois en chaise longue sous une couverture, face aux sommets. Tu respires mieux.'] },
    { id: 'inhal', n: () => 'Inhalateurs et kiné respiratoire', from: 1960, cost: 300, p: [.8, .6, .4, .2], mode: 'hold' },
    { id: 'greffe_p', n: () => 'Greffe des poumons', from: 1990, cost: 60000, p: [0, .3, .5, .45], mode: 'cure', side: { health: -10 }, die: .1, dieTxt: 'des suites d\'une greffe des poumons.', need: () => vDep('tabac') ? 'Il faut d\'abord arrêter de fumer' : null }],
  alzheimer: [
    { id: 'mots', n: y => y < 1900 ? 'Réciter des prières et des fables' : y < 2000 ? 'Des mots croisés tous les jours' : 'Des applis d\'entraînement cérébral', cost: 0, p: [.3, .2, .1, 0], mode: 'hold' },
    { id: 'anti', n: () => 'Traitement anti-amyloïde', from: 2025, cost: 15000, p: [.7, .5, .3, .1], mode: 'hold' },
    { id: 'neuro', n: () => 'Régénération neuronale', from: 2050, cost: 50000, p: [.9, .8, .6, .3], mode: 'cure' }],
  arthrose: [
    { id: 'therm', n: y => y < 476 ? 'Les thermes' : 'Une cure thermale', from: -100, cost: 400, p: [.3, .2, .1], mode: 'down', ok: ['Trois semaines de boues chaudes et de bains : tes genoux ont rajeuni de dix ans.'] },
    { id: 'rebout', n: () => 'Le rebouteux du village', cost: 30, p: [.15, .05, 0], mode: 'down', ko: ['Le rebouteux t\'a fait craquer de partout. Tes genoux, eux, n\'ont rien senti.'] },
    { id: 'protez', n: () => 'Prothèse de hanche ou de genou', from: 1962, cost: 9000, p: [.9, .85, .8], mode: 'cure', side: { health: -4 } }],
  depr: [
    { id: 'air', n: y => y < 1789 ? 'Changer d\'air à la campagne' : 'Cure de repos au bord de la mer', to: 1950, cost: 300, p: [.35, .25, .15], mode: 'down' },
    { id: 'ellebore', n: () => 'Ellébore et saignées contre la bile noire', to: 1800, cost: 20, p: [.08, .04, .02], mode: 'down', side: { health: -4 } },
    { id: 'psyana', n: y => y < 1970 ? 'Psychanalyse' : 'Psychothérapie', from: 1900, cost: 1500, p: [.35, .3, .2], mode: 'down', ok: ['Des mois à parler, à pleurer, à comprendre. Un matin, le poids est plus léger.'] },
    { id: 'electro', n: () => 'Électrochocs', from: 1938, to: 1975, cost: 300, p: [.4, .4, .35], mode: 'down', side: { smarts: -4, happy: -3 } },
    { id: 'antid', n: () => 'Antidépresseurs', from: 1957, cost: 200, p: [.5, .45, .35], mode: 'down', cach: 1 },
    { id: 'sport', n: () => 'Sport, lumière et amis', from: 1970, cost: 0, p: [.25, .15, .08], mode: 'down' },
    { id: 'stim', n: () => 'Stimulation cérébrale', from: 2040, cost: 8000, p: [.85, .8, .7], mode: 'cure' }],
  vih: [
    { id: 'azt', n: () => 'AZT', from: 1987, to: 1995, cost: 3000, p: [.5, .4, .3, .1], mode: 'hold', side: { health: -5 } },
    { id: 'trith', n: () => 'Trithérapie', from: 1996, cost: 12000, yc: 12000, p: [1, 1, .9, .6], mode: 'stab', ok: ['Trois comprimés chaque jour. Le virus devient indétectable. Tu vas vivre.'] },
    { id: 'vaccin', n: () => 'Vaccin thérapeutique', from: 2045, cost: 20000, p: [.9, .9, .8, .5], mode: 'cure' }]
};
const TRX = {}; for (const k in TR) for (const t of TR[k]) TRX[t.id] = t;
const trChance = (c, t) => (t.p[Math.min(c.s, t.p.length) - 1] || 0) * (c.early && c.s === 1 ? 1.1 : 1);
function hpTreat(id, tid) {
  const p = S.p, H = HP(), c = H.c.find(x => x.id === id), t = TRX[tid], y = yearNow();
  if (!c) return ['Cette maladie ne fait plus partie de ta vie.', 'x'];
  if (c.tr === tid) return ['Tu suis déjà ce traitement.', 'x'];
  const why = t.need && t.need(); if (why) return [why + '.', 'x'];
  if (lim(`tr_${c.id}_${tid}`, 1)) return ['Tu as déjà essayé ce traitement cette année.', 'x'];
  const cost = medCost(t.cost), e = pay(cost, `Ce traitement coûte ${fmt(cost)}. Tu n'as pas cette somme.`); if (e) return [e, 'x'];
  if (t.side) fx(t.side);
  const dp = typeof t.die === 'function' ? t.die(y) : t.die || 0;
  if (dp && chance(dp)) { die(t.dieTxt.replace('opéré', G('opéré', 'opérée'))); return ['Le chirurgien sort du bloc en retirant ses gants, très lentement.', 'death']; }
  if ((tid === 'chir' || tid === 'greffe_c' || tid === 'greffe_f') && y >= 1980 && y <= 1985 && chance(.03) && !H.c.some(x => x.k === 'vih')) hpNew('vih');
  if (t.cach && y >= 1960 && chance(.2)) vBump('cachets', 25);
  const L = CHR[c.k].lb(y, c), ok = chance(trChance(c, t));
  if (!ok) { if (t !== PRAY && chance(.4)) c.hold = y; return [t.ko ? pick(t.ko) : `${cap1(t.n(y))} : rien n'y fait. ${c.hold === y ? 'Au moins, la maladie n\'avance plus pour l\'instant.' : 'Le médecin parle d\'essayer autre chose.'}`, 'b']; }
  const head = t.ok ? pick(t.ok) + ' ' : '';
  if (t.mode === 'stab') { c.tr = tid; return [`${head || cap1(t.n(y)) + ' : ça marche. '}La maladie est stabilisée tant que tu suis le traitement (${fmt(medCost(t.yc))} par an).`, 'g']; }
  if (t.mode === 'hold') { c.hold = y; return [`${head}${head ? 'La maladie' : cap1(t.n(y)) + ' : la maladie'} marque le pas. Ça ne guérit pas, mais ça n'avance plus pour l'instant.`, 'g']; }
  const drop = t.mode === 'cure' ? 9 : t.mode === 'down2' ? 2 : 1;
  if (c.s - drop <= 0 || t.mode === 'cure') {
    if (c.k === 'cancer' && c.s >= 3) H.f.miracle = 1;
    hpRemove(c);
    fx({ happy: 15 });
    return [`${head}${c.k === 'cancer' ? (head ? 'Rémission.' : 'Rémission ! Les examens ne trouvent plus rien. Tu pleures dans le couloir de l\'hôpital, de joie cette fois.') : c.k === 'depr' ? 'Tu remontes à la surface. La vie a de nouveau du goût.' : `${cap1(L)} : guérison. Tu n'en reviens pas.`}`, 'big'];
  }
  c.s -= drop; fx({ happy: 6 });
  return [`${head || cap1(t.n(y)) + ' : ça va mieux. '}${cap1(L)} : ${lc1(stageLbl(c))}.`, 'g'];
}
function hpCheck() {
  const p = S.p, H = HP(), y = yearNow();
  if (lim('hp_check', 1)) return ['Tu as déjà fait ton bilan cette année.', 'x'];
  const cost = medCost(y < 1950 ? 40 : 90), e = pay(cost, `Le bilan coûte ${fmt(cost)}.`); if (e) return [e, 'x'];
  const det = y < -3000 ? .05 : y < 1900 ? .15 : y < 1950 ? .35 : y < 1980 ? .6 : y < 2035 ? .8 : .97;
  const found = H.c.filter(c => !c.kn && chance(Math.min(1, det * (c.s >= 2 ? 1.3 : 1))));
  found.forEach(c => { c.early = c.s === 1; hpDiagQuiet(c); });
  const vx = Object.keys(H.v).filter(k => H.v[k].d >= DEP && VX[k].hp >= .5)[0];
  const tail = vx ? ` Et ${y < 1900 ? 'le médecin' : 'ton médecin'} te parle ${deArt(VX[vx].n(y))} en fronçant les sourcils.` : '';
  if (found.length) { fx({ happy: -5 }); return [`${y < 1950 ? 'Le médecin t\'ausculte longuement, puis se tait.' : 'Prise de sang, radio, scanner : les résultats tombent.'} Verdict : ${found.map(c => CHR[c.k].n(y, c)).join(' et ')}.${found.some(c => c.s === 1) ? ' C\'est pris à temps : les chances sont de ton côté.' : ''}${tail}`, 'b']; }
  fx({ happy: 2 }); return [`${y < -3000 ? 'Le chaman te renifle longuement, puis hoche la tête.' : y < 1900 ? 'Le médecin t\'a regardé la langue et pris le pouls. « Ça ira », dit-il.' : pick(['Prise de sang, tension, électrocardiogramme : rien à signaler.', 'Tous tes résultats sont dans les clous. Le médecin a presque l\'air déçu.'])}${tail}`, 'g'];
}
function hpDiagQuiet(c) { const y = yearNow(); c.kn = true; c.dy = y; HP().hist.push([y, `Dépistage : ${lc1(CHR[c.k].lb(y, c))}`]); }

/* ---------- Chaque année ---------- */
function vYear(k) {
  const p = S.p, y = yearNow(), D = VX[k], v = HP().v[k], H = HP();
  const used = v.yu || 0; v.yu = 0;
  if (v.cl != null && !v.q) {
    v.cl++;
    if ([1, 5, 10, 20].includes(v.cl) && v.mx >= DEP) { fx({ happy: 4 }); say(`${v.cl} an${v.cl > 1 ? 's' : ''} sans ${SANS[k] || 'y toucher'}. ${v.cl >= 10 ? 'C\'est derrière toi.' : 'Tu tiens bon.'}`, 'g', 'Sevrage'); }
    if (v.mx >= 30 && v.cl < 8 && vAvail(k) && !p.prison && chance(.1 * (1 - v.cl / 8) * (p.st.happy < 35 ? 2 : 1) * (1.4 - hid('will') / 100))) queue('vx_rechute', { k });
    return;
  }
  if (v.d <= 0 && !v.q) { v.d = 0; return; }
  const dep = v.d >= DEP;
  /* Introuvable : prison, ou voyage dans une époque qui ne connaît pas ton vice */
  const jailNo = p.prison > 0 && !D.jail && !(k === 'alcool' && used);
  if (!vAvail(k) || jailNo) {
    const was = v.d; v.d = Math.max(0, v.d - (jailNo ? 22 : 35)); v.q = null;
    if (was >= DEP) {
      fx({ happy: -8, health: -3 });
      if (jailNo) say(`Sevrage forcé en cellule : ${k === 'opiace' ? 'trois semaines d\'enfer, sans médecin' : 'des nuits blanches, les mains qui tremblent'}. Les autres détenus ont parié sur ta survie.`, 'b', 'Sevrage');
      else if (!H.f['tt_' + k]) { H.f['tt_' + k] = 1; say(`Personne ne connaît ${D.n(2000)} à ton époque. Sevrage forcé : tu tournes en rond en mâchonnant des brindilles.`, 'b', 'Sevrage'); }
    }
    if (v.d === 0 && was > 0) v.cl = 0;
    return;
  }
  /* Sevrage en cours : ça tient ou pas */
  if (v.q) {
    const c = qmChance(v.q.m, k) + (v.q.b || 0); v.q = null;
    if (chance(c)) { v.d = 0; v.cl = 0; H.hist.push([y, `Arrêt réussi : ${lc1(D.s)}`]); fx({ happy: 10, health: 4 }); say(`Sevrage réussi. ${D.stop(y)}`, 'g', 'Sevrage'); }
    else { v.tries++; fx({ happy: -5 }); say(`Le sevrage a échoué : tu as ${k === 'jeu' ? 'rejoué' : 'replongé'} au bout de quelques semaines. Ce n'est pas fini : chaque tentative compte.`, 'b', 'Sevrage'); }
    return;
  }
  if (!dep) { v.d = Math.max(0, v.d - (4 + hid('will') / 15)); if (used >= 3) v.h += .3; return; }
  /* Dépendance : l'année se passe avec */
  v.h++; v.d = clamp(v.d + rnd(-1, 3)); v.mx = Math.max(v.mx, v.d);
  let cost = 0;
  if (k === 'jeu') { cost = Math.round(Math.max(0, p.money) * rnd(8, 25) / 100 + vPrice(800) * v.d / 60); }
  else if (D.yc) cost = Math.round(D.yc * polPay() * v.d / 60 * (p.deal && vIllegal(k) ? .2 : 1) * (y < 1916 && (k === 'opiace' || k === 'coke') ? .4 : 1) * (p.age < 18 ? .4 : 1));
  if (cost) { p.money -= cost; S.acc.out += cost; }
  p.st.health = clamp(p.st.health - Math.round(D.hp * v.d / 55));
  if (k === 'tabac' && chance(.35)) p.st.looks = clamp(p.st.looks - 1);
  if (k === 'alcool' && chance(.3)) p.st.looks = clamp(p.st.looks - 1);
  if ((k === 'cannabis' && chance(.5)) || k === 'ecrans' || k === 'cachets') p.st.smarts = clamp(p.st.smarts - 1);
  if (k === 'ecrans') p.st.happy = clamp(p.st.happy - 2);
  if (p.job && D.perf) p.job.perf = clamp(p.job.perf - D.perf);
  const pt = partner(); if (pt && D.rel) pt.rel = clamp(pt.rel - rnd(1, D.rel));
  if (k === 'jeu') say(`${y < 1800 ? 'Les dés, les cartes, les paris : tu joues tout ce que tu gagnes.' : y < 1990 ? 'Courses, casino, tripots : tu joues tout ce que tu gagnes, et un peu plus.' : 'Paris en ligne, casino, tickets à gratter : tu joues tout ce que tu gagnes, et un peu plus.'} Perdu cette année : ${fmt(cost)}.${p.money < 0 ? ' Les dettes s\'accumulent.' : ''}`, 'b', 'Addiction');
  else if (!v.said || chance(.3)) { v.said = 1; say(D.yr(y) + (cost >= 10 ? ` Coût de l'année : ${fmt(cost)}.` : ''), 'b', 'Addiction'); }
  /* Les accidents de la dépendance */
  if (D.od && chance((D.od[0] + v.d * D.od[1]) * .5)) {
    const r = vOD(k, '', true); if (S.dead) return; say(r[0], 'b', 'Overdose');
  }
  if (k === 'alcool' && y >= 1910 && p.age >= 18 && chance(.05)) { const r = VX.alcool.bad[3](y); say(r[0], 'b', 'Alcool'); }
}
function vHist() {
  const p = S.p, y = yearNow(), H = HP(), f = H.f, fr = p.country === 'FR', n = k => (H.v[k] ? H.v[k].n : 0);
  const once = (key, cond, txt, tone = 'n') => { if (cond && !f[key]) { f[key] = 1; say(txt, tone, 'Santé publique'); } };
  once('h_absinthe', fr && y >= 1915 && y <= 1917 && p.age >= 16 && n('alcool') > 0, 'L\'absinthe est interdite dans toute la France : on l\'accuse de rendre fou. Tu avais fait des réserves dans ta cave, comme tout le monde.');
  once('h_1916', fr && y >= 1916 && y <= 1918 && (n('opiace') + n('coke') + n('cannabis')) > 0, 'La loi de 1916 interdit l\'opium, la morphine, la cocaïne et le haschisch. Ton fournisseur range ses flacons sous le comptoir, et double ses prix.', 'b');
  once('h_heroine', y >= 1898 && y <= 1902 && n('opiace') > 0, 'Un grand laboratoire allemand commercialise un nouveau sirop contre la toux, à base d\'« héroïne ». Un médicament miracle, paraît-il.');
  if (p.country === 'US' && y >= 1920 && y <= 1922 && p.age >= 16 && !p.prison && !f.h_prohq) { f.h_prohq = 1; queue('vx_prohib'); }
  once('h_proh1', p.country === 'US' && y >= 1933 && y <= 1935 && f.h_prohq, 'Fin de la Prohibition ! Les bars rouvrent au grand jour et les gangsters cherchent un nouveau métier.', 'g');
  once('h_insuline', y >= 1922 && y <= 1926 && H.c.some(c => c.k === 'diabete' && c.kn), 'Grande nouvelle : l\'insuline vient d\'être découverte au Canada. Ta maladie devient soignable.', 'g');
  once('h_reclame', y >= 1946 && y <= 1955 && n('tabac') > 0, `Une réclame affirme que « les médecins préfèrent » une certaine marque de cigarettes. Tu te sens ${G('rassuré', 'rassurée')}.`);
  once('h_1964', y >= 1964 && y <= 1966 && n('tabac') > 0, 'Un rapport officiel américain établit que la cigarette donne le cancer. Tu allumes une cigarette pour te remettre du choc.');
  once('h_seringue', fr && y >= 1987 && y <= 1989 && vDep('opiace'), 'Les seringues sont désormais en vente libre en pharmacie. Moins de partage, moins de sida.', 'g');
  once('h_evin', fr && y >= 1991 && y <= 1993 && (n('tabac') + n('alcool')) > 0 && p.age >= 14, 'Loi Évin : fini les publicités pour l\'alcool et le tabac. Les cow-boys disparaissent des affiches, pas des bistrots.');
  once('h_methadone', fr && y >= 1995 && y <= 1997 && vDep('opiace'), 'Les traitements de substitution arrivent en France. Une porte de sortie s\'ouvre enfin.', 'g');
  once('h_trith', y >= 1996 && y <= 1998 && H.c.some(c => c.k === 'vih' && c.kn), 'Les trithérapies arrivent. Pour la première fois, ton diagnostic n\'est plus une condamnation.', 'g');
  once('h_tue', y >= 2003 && y <= 2005 && vDep('tabac') && (fr || ['BE', 'DE', 'ES', 'PT', 'GB'].includes(p.country)), 'Ton paquet de cigarettes affiche désormais « Fumer tue » en très gros. Tu le ranges à l\'envers dans ta poche.');
  once('h_2008', fr && y >= 2008 && y <= 2010 && vDep('tabac'), 'Interdiction de fumer dans les bars et les restaurants. Tu découvres le trottoir en hiver, et des amis que tu n\'aurais jamais rencontrés autrement.');
  once('h_covid', y >= 2020 && y <= 2021 && p.age >= 12 && (n('alcool') + n('ecrans')) > 0, 'Confinement : apéros en visio, dix heures d\'écran par jour et des pantalons de jogging. Tes mauvaises habitudes ont pris du galon.', 'b');
  if (f.h_covid === 1 && y <= 2021) { f.h_covid = 2; if (n('ecrans')) vBump('ecrans', 8); if (n('alcool')) vBump('alcool', 5); }
}
function healthYear() {
  const p = S.p; if (S.dead || p.age < 1) return;
  const H = HP();
  vHist();
  for (const k of Object.keys(H.v)) { if (S.dead) return; vYear(k); }
  if (S.dead) return;
  p.addict = vAgg();
  hpOnset(); hpProgress(); if (S.dead) return;
  H.low = p.st.happy < 30 ? (H.low || 0) + 1 : 0;
  if (H.hist.length > 40) H.hist = H.hist.slice(-40);
}
function healthInherit(old) {
  const H = HP(), o = old.hp; if (!o) return;
  for (const k in o.v) if (o.v[k].mx >= 55 && !['cafe', 'ecrans'].includes(k)) H.fam[k] = 1;
  for (const c of o.c) if (CHR[c.k] && CHR[c.k].fam) H.fam[c.k] = 1;
  for (const k in o.fam) if (chance(.5)) H.fam[k] = 1;
}

/* ---------- Les excès des autres activités ---------- */
function wrapAct(id, after) {
  const a = ACTIVITIES.find(x => x.id === id); if (!a) return;
  const ok = r => r && r[1] !== 'x';
  if (a.run) { const r0 = a.run; a.run = () => { const r = r0(); if (ok(r)) after(); return r; }; }
  if (a.menu) { const m0 = a.menu; a.menu = () => m0().map(it => it.run ? Object.assign({}, it, { run: () => { const r = it.run(); if (ok(r)) after(); return r; } }) : it); }
}
wrapAct('bar', () => vBump('alcool', 3));
wrapAct('party', () => { if (S.p.age >= 14) vBump('alcool', 3.5); if (S.p.age >= 13 && vOffers().length && chance(.15)) queue('vx_offer'); });
wrapAct('casino', () => vBump('jeu', 4));
wrapAct('bets', () => vBump('jeu', 3));
wrapAct('lotto', () => vBump('jeu', 1.2));
wrapAct('games', () => { if (yearNow() >= 1975) vBump('ecrans', 2); });
{ const i = ACTIVITIES.findIndex(a => a.id === 'rehab'); if (i >= 0) ACTIVITIES.splice(i, 1); }
ACT_CATS.splice(ACT_CATS.findIndex(c => c[0] === 'fun') + 1, 0, ['vice', 'Excès']);
CAT_COLOR.vice = '#e24dff';
for (const k of VX_KEYS) {
  const D = VX[k]; if (D.notile) continue;
  const base = { cat: 'vice', ic: D.ic, w: D.jail ? 'both' : 'free', n: () => D.t(yearNow()), d: () => D.d(yearNow()), ok: p => p.age >= D.age, why: () => `Dès ${D.age} ans`, menu: () => vMenu(k) };
  if (k === 'hallu') { ACTIVITIES.push(Object.assign({ id: 'vx_hallu0', to: 475 }, base), Object.assign({ id: 'vx_hallu1', from: 1950 }, base, { ok: p => p.age >= 18, why: () => 'Dès 18 ans' })); continue; }
  ACTIVITIES.push(Object.assign({ id: 'vx_' + k, from: D.from }, base));
}
ACTIVITIES.push({ id: 'vx_pruno', cat: 'prison', ic: 'glass', w: 'jail', n: 'Gnôle de cellule', d: 'Des fruits pourris fermentés dans un sac', ok: p => p.age >= 16, why: () => 'Dès 16 ans', run: () => vUse('alcool', 1, { free: 1, txt: 'Des épluchures, du sucre et trois semaines sous ton lit : ta gnôle de cellule a le goût d\'une chaussette, mais elle fait effet.' }) });
ACTIVITIES.push({ id: 'dossier', cat: 'sante', ic: 'stetho', ui: 'health', w: 'both', n: 'Dossier médical', d: () => hpSummary(), ok: () => true });
ACTIVITIES.push({ id: 'vx_help', cat: 'sante', ic: 'pill', w: 'free', n: () => 'Arrêter une addiction', d: () => 'Sevrage, cure, groupes de parole', ok: () => VX_KEYS.some(k => { const v = vOf(k); return v && v.d >= 15; }), why: () => 'Seulement si tu as un problème',
  menu: () => VX_KEYS.filter(k => { const v = vOf(k); return v && (v.d >= 15 || v.q); }).flatMap(k => vQuitMenu(k).map(m => Object.assign({ g: VX[k].s }, m))) });
const vOffers = () => { const p = S.p, y = yearNow(), a = p.age, L = []; if (p.prison || p.mil) return L;
  if (y >= 1560 && a >= 12 && !vDep('tabac')) L.push('tabac'); if (y >= 1960 && a >= 15) L.push('cannabis'); if (y < -3000 && a >= 14) L.push('hallu', 'hallu'); if (y >= 1966 && a >= 18) L.push('hallu');
  if (((y >= 1890 && y <= 1930) || y >= 1975) && a >= 18) L.push('coke'); if (y >= 1988 && a >= 16) L.push('pilules'); if (((y >= 1880 && y <= 1915) || y >= 1970) && a >= 18) L.push('opiace');
  return L.filter(k => vAvail(k)); };

/* ---------- Événements ---------- */
ev({ id: 'vx_offer', a: [13, 45], w: 1, title: 'Tentation', if: s => vOffers().length > 0 && yearNow() - (HP().f.off || -1e5) >= 4,
  init: () => { HP().f.off = yearNow(); return { k: pick(vOffers()) }; },
  t: (s, c) => { const y = yearNow(), k = c.k; return k === 'tabac' ? (y < 1900 ? 'Un vieux marin te tend sa pipe : « Goûte donc, ça forme la jeunesse. »' : y < 2010 ? 'Derrière le gymnase, un copain te tend une cigarette : « T\'es pas cap. »' : 'Un copain te tend sa vapoteuse goût barbe à papa : « Vas-y, c\'est rien, c\'est de la vapeur. »')
    : k === 'cannabis' ? 'En soirée, un joint fait le tour du canapé et s\'arrête devant toi. Tout le monde te regarde.'
    : k === 'hallu' ? (y < 0 ? 'Le chaman te tend un champignon séché : « Pour voir le monde des esprits. »' : 'Un ami revient d\'un festival avec des champignons « vraiment tout doux ».')
    : k === 'coke' ? (y < 1940 ? 'Dans un cabaret, une danseuse te propose une prise de « coco » sur le dos de sa main.' : 'Aux toilettes d\'une soirée chic, quelqu\'un te propose une ligne : « Ça te réveillera. »')
    : k === 'pilules' ? 'Dans une rave, une fille aux cheveux bleus te tend un cachet en forme de cœur.'
    : y < 1920 ? 'Un ami dandy t\'emmène dans une fumerie d\'opium tendue de soie. Il te tend une longue pipe.' : 'Une connaissance te propose de « chasser le dragon ». Elle a l\'air très, très fatiguée.'; },
  c: [['Essayer', (s, c) => vUse(c.k, 1, { free: 1 })],
    ['Refuser poliment', () => { fx({ happy: -1 }); return ['Tu refuses. On te traite de rabat-joie, mais tu garderas tes neurones.', 'n']; }],
    ['Faire un sermon sur les dangers', () => { fx({ happy: -3 }); return [`Plus personne ne t'invite. Tu as raison, mais ${G('seul', 'seule')}.`, 'n']; }]] });
ev({ id: 'vx_rechute', title: 'L\'envie', keep: true,
  t: (s, c) => { const y = yearNow(), k = c.k, D = VX[k]; return k === 'alcool' ? (y < 1900 ? 'La fête du village. Le maire en personne te tend un verre : « Allez, un seul, pour la fête ! »' : 'Un pot de départ au bureau. Tout le monde trinque, et on te tend une coupe « juste pour la photo ».')
    : k === 'tabac' ? 'Pause au soleil. Un collègue t\'en tend une. L\'odeur te rappelle tout.'
    : k === 'jeu' ? (y < 1950 ? 'Une partie de cartes s\'organise dans l\'arrière-salle. Il manque un joueur.' : 'Un ticket à gratter traîne sur le comptoir. Il te regarde.')
    : k === 'ecrans' ? 'Tu as réinstallé l\'appli « juste pour vérifier un truc ».'
    : k === 'cafe' ? 'Une odeur de café frais s\'échappe de la boulangerie.'
    : `Mauvaise semaine. Tu sais exactement qui appeler pour retrouver ${D.n(y)}.`; },
  c: [['Craquer, juste cette fois', (s, c) => { const v = vSt(c.k); v.cl = null; v.d = Math.max(v.d, 30 + rnd(0, 15)); v.n++; HP().hist.push([yearNow(), `Rechute : ${lc1(VX[c.k].s)}`]); fx({ happy: 3 }); vCross(c.k, 0); return ['Juste cette fois. Puis une autre. Ton corps se souvient de tout.', 'b']; }],
    ['Appeler quelqu\'un', (s, c) => { if (chance(.8)) { fx({ happy: 3 }); return ['Tu appelles. On parle une heure. L\'envie passe, comme une vague.', 'g']; } const v = vSt(c.k); v.cl = null; v.d = Math.max(v.d, 32); return ['Personne ne répond. Tu craques.', 'b']; }, s => rels('spouse|lover|friend|parent|sib|kid').length > 0],
    ['Tenir bon', (s, c) => { const v = vSt(c.k); if (chance(.5 + (hid('will') - 50) / 150 + v.cl * .04)) { fx({ happy: 2 }); return ['Tu tiens bon. Une victoire de plus, que personne ne voit.', 'g']; } v.cl = null; v.d = Math.max(v.d, 32); HP().hist.push([yearNow(), `Rechute : ${lc1(VX[c.k].s)}`]); return ['Tu as tenu une heure. Puis tu as craqué.', 'b']; }]] });
const vWorst = (o = {}) => { const H = S.p.hp; if (!H) return null; return Object.keys(H.v).filter(k => H.v[k].d >= DEP && !H.v[k].q && (!o.noCafe || k !== 'cafe') && (!o.job || VX[k].perf >= 4)).sort((a, b) => H.v[b].d - H.v[a].d)[0] || null; };
const bestQuit = k => Object.keys(QM).filter(m => qmOk(m, k)).sort((a, b) => QM[b].p - QM[a].p)[0];
ev({ id: 'vx_inter', a: [16, 95], w: 2, title: 'Intervention', if: s => (!s.p.prison && !!vWorst({ noCafe: 1 }) && rels('parent|spouse|kid|sib').length > 0) && yearNow() - (HP().f.inter || -1e5) >= 5,
  init: () => { HP().f.inter = yearNow(); return { k: vWorst({ noCafe: 1 }) }; },
  t: (s, c) => { const y = yearNow(), r = rels('spouse|parent|kid|sib')[0]; return y < -3000 ? `Le clan s'est réuni autour du feu. ${r.first} prend la parole : il faut que ça cesse, avec ${VX[c.k].n(y)}.` : `Ta famille t'attend dans le salon. Il y a des chaises en cercle, des mouchoirs, et une lettre que ${r.first} lit en pleurant. Le sujet : ${VX[c.k].n(y)}.`; },
  c: [['Accepter de te faire aider', (s, c) => { const v = vSt(c.k), m = bestQuit(c.k); v.q = { m, y: yearNow(), b: .1 }; rels('parent|spouse|kid|sib').forEach(r => r.rel = clamp(r.rel + 8)); fx({ happy: 2 }); return [`Tu acceptes. Tout le monde pleure, toi aussi. Direction : ${lc1(QM[m].n(yearNow(), c.k))}.`, 'g']; }],
    ['Promettre d\'arrêter tout seul', (s, c) => { const v = vSt(c.k); v.q = { m: 'seul', y: yearNow(), b: .05 }; return ['Tu promets. Ils veulent te croire. Toi aussi.', 'n']; }],
    ['Les envoyer balader', () => { rels('parent|spouse|kid|sib').forEach(r => r.rel = clamp(r.rel - 15)); fx({ happy: -4 }); return ['Tu claques la porte. Le cercle de chaises reste vide, et toi aussi.', 'b']; }]] });
ev({ id: 'vx_couple', a: [18, 90], w: 2, title: 'Ultimatum', if: s => (!s.p.prison && !!partner() && !!vWorst({ noCafe: 1 })) && yearNow() - (HP().f.coup || -1e5) >= 6,
  init: () => { HP().f.coup = yearNow(); return { k: vWorst({ noCafe: 1 }) }; },
  t: (s, c) => { const pt = partner(), y = yearNow(); return `${pt.first} pose ses valises dans l'entrée : « C'est ${c.k === 'ecrans' && y >= 2008 ? 'ton téléphone' : VX[c.k].n(y)} ou moi. Choisis. »`; },
  c: [['Choisir ton couple et arrêter', (s, c) => { const v = vSt(c.k), pt = partner(); v.q = { m: 'seul', y: yearNow(), b: .15 }; if (pt) pt.rel = clamp(pt.rel + 8); return ['Tu choisis l\'amour. Les valises retournent dans le placard. Maintenant, il faut tenir.', 'n']; }],
    [(s, c) => `Choisir ${VX[c.k].n(yearNow())}`, (s, c) => { const pt = partner(); if (pt) { pt.type = 'ex'; pt.rel = clamp(pt.rel - 40); } fx({ happy: -10 }); return [`${pt ? pt.first + ' est parti' + ag(pt, '', 'e') : 'On est parti'}. Il ne te reste plus que ${VX[c.k].n(yearNow())}.`, 'b']; }],
    ['Promettre, et ne rien changer', () => { const pt = partner(); if (chance(.5) && pt) { pt.rel = clamp(pt.rel - 10); return [`${pt.first} reste. Pour l'instant. Ses valises, elles, restent dans l'entrée.`, 'n']; } if (pt) { pt.type = 'ex'; pt.rel = clamp(pt.rel - 40); } fx({ happy: -10 }); return [`${pt ? pt.first : 'L\'autre'} ne croit plus à tes promesses. Porte claquée.`, 'b']; }]] });
ev({ id: 'vx_boulot', a: [16, 70], w: 2, title: 'Au travail', if: s => !!s.p.job && !!vWorst({ job: 1 }) && yearNow() - (HP().f.bou || -1e5) >= 3,
  auto: s => { HP().f.bou = yearNow(); const p = s.p, k = vWorst({ job: 1 }), y = yearNow(), j = p.job; j.perf = clamp(j.perf - 20);
    const t = k === 'alcool' ? (y < 1900 ? `Ton maître t'a ${G('trouvé', 'trouvée')} ivre dans la grange en pleine journée.` : 'Tu es arrivé au travail avec l\'haleine d\'une distillerie. Ton chef a ouvert la fenêtre en grand.'.replace('arrivé', G('arrivé', 'arrivée')))
      : k === 'cannabis' ? `Tu t'es ${G('endormi', 'endormie')} en réunion, avec un grand sourire.` : k === 'coke' ? 'Tu as fait une présentation de 45 minutes à 300 à l\'heure. Personne n\'a compris, toi non plus.'
      : k === 'opiace' ? `Tu piques du nez à ton poste. Ton chef a cru que tu étais ${G('mort', 'morte')}.` : k === 'jeu' ? `Tu as été ${G('surpris', 'surprise')} à parier en douce pendant tes heures de travail.`
      : k === 'ecrans' ? `Ton chef t'a ${G('surpris', 'surprise')} à regarder des vidéos pendant trois heures.` : 'Lundi matin, la descente : tu as pleuré devant la machine à café.';
    if (chance(.15)) { p.job = null; fx({ happy: -12 }); return [`${t} ${G('Viré', 'Virée')} pour faute grave.`, 'b', 'Taf']; }
    fx({ happy: -3 }); return [`${t} Avertissement.`, 'b', 'Taf']; } });
ev({ id: 'vx_tabloid', a: [16, 90], w: 2, title: 'Scandale', if: s => ((s.p.fame || 0) >= 35 && fameVisible(s.p) && !!vWorst({ noCafe: 1 })) && yearNow() - (HP().f.tab || -1e5) >= 4,
  init: () => { HP().f.tab = yearNow(); return { k: vWorst({ noCafe: 1 }) }; },
  t: () => { const y = yearNow(); return y < 1900 ? 'Un libelle raconte tes excès dans tous les cafés de la ville. Les détails sont exagérés, à peine.' : y < 2005 ? 'Un paparazzi te photographie à la sortie d\'une boîte, les yeux dans le vague. Tu fais la une.' : 'Une vidéo de toi, complètement à l\'ouest, devient virale. Les commentaires sont impitoyables.'; },
  c: [['Annoncer publiquement une cure', (s, c) => { const v = vSt(c.k), m = bestQuit(c.k); v.q = { m, y: yearNow(), b: .1 }; s.p.fame = clamp(s.p.fame + 2); fx({ happy: 2 }); return ['Ton aveu touche le public. On salue ton courage, et on surveille la suite.', 'g']; }],
    ['Tout nier en bloc', s => { if (chance(.5)) return ['Ton démenti passe. Pour cette fois.', 'n']; s.p.fame = clamp(s.p.fame - 4); fx({ happy: -4 }); return ['De nouvelles photos sortent le lendemain. Ton démenti devient une blague nationale.', 'b']; }],
    ['Assumer ton côté rock\'n\'roll', (s, c) => { s.p.fame = clamp(s.p.fame + 3); fx({ happy: 2 }); vBump(c.k, 4); return ['Tu t\'affiches sans complexe. Le public adore les excès… des autres.', 'n']; }]] });
ev({ id: 'vx_parent', a: [7, 15], w: 2, once: 1, title: 'À la maison', if: s => !!HP().fam.alcool && rels('parent').length > 0,
  t: () => { const r = rels('parent')[0], y = yearNow(); return `${r.first} rentre souvent tard ${y < 1880 ? 'de la taverne' : y < 1990 ? 'du bistrot' : 'du bar'}, en chantant faux. À la maison, personne n'en parle.`; },
  c: [['Cacher les bouteilles', () => { fx({ happy: -3 }); return ['Les bouteilles réapparaissent toujours. Mais on a compris que tu savais.', 'n']; }],
    ['En parler à quelqu\'un de confiance', () => { fx({ happy: 3 }); return [`On t'écoute. Ça ne règle pas tout, mais tu n'es plus ${G('seul', 'seule')} avec ça.`, 'g']; }],
    ['Faire comme si de rien n\'était', () => { fx({ happy: -2 }); return ['Tu te promets de ne jamais boire. Une promesse à surveiller.', 'n']; }]] });
ev({ id: 'hp_charlatan', a: [20, 95], w: 1, title: 'Remède miracle', if: s => (hpConds().length > 0 || s.p.st.health < 50) && yearNow() - (HP().f.charl || -1e5) >= 8,
  init: () => { HP().f.charl = yearNow(); return {}; },
  t: () => { const y = yearNow(); return y < -3000 ? 'Un guérisseur d\'un clan voisin vend une dent d\'ours qui guérit « tout, même la mort ».' : y < 476 ? 'Un marchand sur la place vend de la thériaque : soixante-quatre ingrédients, dont de la vipère séchée.' : y < 1500 ? 'Un colporteur vend de la poudre de corne de licorne. Elle ressemble beaucoup à de la craie.' : y < 1800 ? 'Un charlatan juché sur une estrade vend un élixir de longue vie, en petites fioles bleues.' : y < 1918 ? 'Un représentant vend une ceinture électrique qui « régénère les fluides vitaux ».' : y < 1932 ? 'La pharmacie vend de l\'eau au radium : « l\'énergie de l\'atome en bouteille ». Très à la mode.' : y < 1990 ? 'Un magnétiseur passe ses mains au-dessus de toi et affirme sentir « une énergie bloquée ».' : y < 2040 ? 'Un influenceur vend une cure au jus de céleri qui « nettoie tes cellules en profondeur ».' : 'Une publicité ciblée te propose de sauvegarder ta conscience dans le cloud « en cas de pépin ».'; },
  c: [['Acheter', () => { const y = yearNow(), m = vPrice(rnd(50, 300)); fx({ money: -m }); if (y >= 1918 && y < 1932) { fx({ health: -10 }); return ['Tu en as bu une caisse. Tes dents brillent dans le noir. Ce n\'était pas une bonne idée.', 'b']; } if (chance(.3)) { fx({ happy: 3 }); return ['Tu te sens mieux ! Effet placebo, mais c\'est toujours ça.', 'n']; } return [`Effet garanti : ton porte-monnaie est plus léger de ${fmt(m)}.`, 'n']; }],
    ['Passer ton chemin', () => ['Tu passes ton chemin. Ton bon sens te remercie.', 'n']]] });
ev({ id: 'vx_prohib', title: 'La Prohibition', keep: true,
  t: () => 'L\'alcool est interdit dans tout le pays. Évidemment, tout le monde continue à boire, mais en cachette.',
  c: [['Fréquenter un bar clandestin', () => vUse('alcool', 1, { free: 1, txt: 'Un mot de passe chuchoté à travers une porte, et te voilà dans un bar clandestin plein de jazz et de fumée. Tout le monde boit du tord-boyaux dans des tasses à thé.' })],
    ['Distiller de la gnôle dans ta baignoire', () => { if (chance(.25)) return arrest(.5, 'Les agents fédéraux ont trouvé l\'alambic dans ta salle de bains.', 'contrebande'); const m = vPrice(rnd(500, 3000)); fx({ money: m }); return [`Ta gnôle de baignoire se vend comme des petits pains : ${fmt(m)}. Elle rend un peu aveugle, mais personne ne se plaint.`, 'g']; }],
    ['Rester sobre et respecter la loi', () => ['Tu respectes la loi. Tu es bien le seul.'.replace('le seul', G('le seul', 'la seule')), 'n']]] });
ev({ id: 'vx_jeu', a: [18, 90], w: 2, title: 'Le démon du jeu', if: s => vDep('jeu') && s.p.money > 0 && !s.p.prison,
  t: () => { const y = yearNow(); return y < 1900 ? 'Une partie de dés s\'organise dans l\'arrière-salle. Tu as perdu gros la semaine dernière, mais là, tu le sens.' : y < 2010 ? 'Le casino t\'envoie une invitation : buffet gratuit et jetons offerts. Tu sens que c\'est ta soirée.' : 'Une notification : « Bonus de 100 % sur ton prochain dépôt ! » Tu sens que c\'est ton jour.'; },
  c: [['Tout miser pour te refaire', s => { const m = Math.max(0, s.p.money); vBump('jeu', 4); if (chance(.42 + luck() / 10)) { fx({ money: m, happy: 10 }); return [`Tu doubles tout : +${fmt(m)}. Tu ne t'arrêteras plus jamais, évidemment.`, 'g']; } fx({ money: -m, happy: -12 }); return [`Tout perdu : ${fmt(m)}. Tu rentres à pied, en calculant comment te refaire.`, 'b']; }],
    ['Rentrer chez toi', () => { const v = vSt('jeu'); v.d = Math.max(0, v.d - 3); fx({ happy: -1 }); return ['Tu rentres. Le démon du jeu boude, mais il reviendra.', 'n']; }]] });
ev({ id: 'vx_gouter', a: [16, 70], w: 1, title: 'La marchandise', if: s => !!s.p.deal && !s.p.prison && yearNow() >= 1970 && !vDep('coke') && !vDep('cannabis') && yearNow() - (HP().f.gout || -1e5) >= 5,
  init: () => { HP().f.gout = yearNow(); return {}; },
  t: () => 'Ta marchandise est là, sous ton nez, tous les jours. Un client te demande si tu « goûtes au moins ce que tu vends ».',
  c: [['Goûter, pour contrôler la qualité', () => vUse(chance(.5) ? 'cannabis' : 'coke', 1, { free: 1 })], ['Jamais. C\'est la règle numéro un.', () => { fx({ happy: 1 }); return ['Tu ne touches jamais à ta came. Même les gros bonnets respectent ça.', 'n']; }]] });

/* ---------- Le dossier médical ---------- */
const vLabel = v => v.q ? 'en sevrage' : v.cl != null ? `${G('abstinent', 'abstinente')} depuis ${v.cl} an${v.cl > 1 ? 's' : ''}` : v.d >= 70 ? 'addiction sévère' : v.d >= DEP ? 'dépendance' : v.d >= 20 ? 'habitude' : 'occasionnel';
const hpWarn = () => { const H = S.p.hp; return !!H && (Object.values(H.v).some(v => v.d >= DEP && !v.q) || H.c.some(c => c.kn && c.s >= 2)); };
const hpVerdict = h => h >= 85 ? 'Une santé de fer' : h >= 65 ? 'En forme' : h >= 45 ? 'Ça tient' : h >= 25 ? 'Fragile' : 'Au bord du gouffre';
function hpSummary() {
  const c = hpConds().length + (S.p.sick ? 1 : 0), d = S.p.hp ? Object.values(S.p.hp.v).filter(v => v.d >= DEP).length : 0;
  if (!c && !d) return 'Rien à signaler';
  return [c ? `${c} maladie${c > 1 ? 's' : ''}` : '', d ? `${d} dépendance${d > 1 ? 's' : ''}` : ''].filter(Boolean).join(', ');
}
function hpProfile() { const y = yearNow(), L = hpConds().map(c => CHR[c.k].lb(y, c)); if (S.p.sick) L.unshift(cap1(S.p.sick.name)); return L.length ? L.join(', ') : 'Rien à signaler'; }
const hpVices = (p = S.p) => (p.hp ? Object.keys(p.hp.v).filter(k => p.hp.v[k].mx >= DEP).map(k => VX[k].s) : []);
function viewHealth() {
  const p = S.p, H = HP(), y = yearNow(), L = lifeAt();
  const secs = [{ html: `<div class="card kv">${barKV(`Santé (${p.st.health})`, p.st.health, '--s-health')}${kv('Verdict', hpVerdict(p.st.health))}${kv('Vieillesse à ton époque', `vers ${L.old} ans`)}${kv('Soins', covered() ? 'Pris en charge en grande partie' : p.country === 'US' && y >= 1950 ? 'Hors de prix sans assurance' : 'À tes frais')}</div>` }];
  const ill = [];
  if (p.sick) { const doc = ACTIVITIES.find(a => a.id === 'doc'); ill.push({ n: cap1(p.sick.name), d: `${['', 'Bénin', 'Sérieux', 'Grave'][p.sick.sev] || 'Sérieux'} · consulter`, ic: 'stetho', c: '#ff5d73', rt: '›', fn: () => run(doc.run, 'Santé') }); }
  for (const c of hpConds()) ill.push({ n: cap1(CHR[c.k].lb(y, c)), d: `${stageLbl(c)}${c.tr ? ' · sous traitement' : ''} · depuis ${yearLabel(c.dy || c.y, 0)}`, ic: CHR[c.k].mental ? 'moon' : 'cross', c: c.s >= 3 ? 'var(--bad)' : '#ff5d73', rt: '›', fn: () => pushSheet(() => viewCond(c.id)) });
  ill.push({ n: y < -3000 ? 'Se faire examiner par le chaman' : y < 1900 ? 'Se faire examiner par le médecin' : 'Bilan de santé complet', d: `${fmt(medCost(y < 1950 ? 40 : 90))} · ${y < 1950 ? 'les médecins de ton époque voient peu de choses' : 'dépister tôt, soigner mieux'}`, ic: 'eye', c: '#5aa9ff', fn: () => run(hpCheck, 'Santé') });
  secs.push({ h: 'Maladies', items: ill });
  const ks = Object.keys(H.v).filter(k => H.v[k].d > 0 || H.v[k].q || H.v[k].cl != null).sort((a, b) => H.v[b].d - H.v[a].d);
  if (ks.length) secs.push({ h: 'Dépendances', html: `<div class="card kv">${ks.map(k => barKV(`${VX[k].s} · ${vLabel(H.v[k])}`, Math.max(2, H.v[k].d), H.v[k].d >= DEP ? '--bad' : '--warn')).join('')}</div>`,
    items: ks.filter(k => H.v[k].d >= 15 || H.v[k].q).map(k => ({ n: `Arrêter : ${lc1(VX[k].s)}`, d: H.v[k].q ? 'Sevrage en cours' : 'Sevrage, aide, cure', ic: VX[k].ic, c: VX[k].c, rt: '›', fn: () => pushSheet(() => ({ title: `Arrêter : ${lc1(VX[k].s)}`, intro: 'Le résultat se verra l\'an prochain. Ta volonté, les tentatives précédentes et ton niveau de dépendance comptent.', secs: menuSecs(vQuitMenu(k), 'Sevrage') })) })) });
  else secs.push({ h: 'Dépendances', html: '<p class="fine">Aucune. Tu es d\'une sobriété presque suspecte.</p>' });
  const fam = Object.keys(H.fam).map(k => VX[k] ? VX[k].s : CHR[k] ? CHR[k].lb(y, { sub: '' }).replace(/ $/, '') : '').filter(Boolean);
  if (fam.length) secs.push({ h: 'Antécédents familiaux', html: `<div class="card kv">${kv('Dans la famille', esc(fam.join(', ')))}</div><p class="fine" style="margin:8px 4px 0">Ça ne décide pas de ta vie, mais ça pèse un peu sur les dés.</p>` });
  if (H.hist.length) secs.push({ h: 'Carnet de santé', html: `<div class="card kv">${H.hist.slice(-8).reverse().map(([yy, t]) => kv(esc(yearLabel(yy, 0)), esc(t))).join('')}</div>` });
  return { title: 'Dossier médical', secs };
}
function viewCond(id) {
  const H = HP(), c = H.c.find(x => x.id === id), y = yearNow();
  if (!c) return { title: 'Guéri', secs: [{ html: '<p class="fine">Cette maladie ne fait plus partie de ta vie.</p>' }] };
  const D = CHR[c.k], T = TR[c.k].filter(t => avail(t));
  const h = kv('Diagnostic', esc(yearLabel(c.dy || c.y, 0))) + kv('Stade', esc(stageLbl(c))) + (c.tr ? kv('Traitement', esc(cap1(TRX[c.tr].n(y)))) : '') + (c.hold === y ? kv('Cette année', 'La maladie marque le pas') : '');
  const items = T.map(t => { const cost = medCost(t.cost), dp = typeof t.die === 'function' ? t.die(y) : t.die || 0, why = t.need && t.need();
    return { n: cap1(t.n(y)), d: why || `${cost ? fmt(cost) : 'Gratuit'}${cost && covered() ? ' remboursé' : ''} · ${t.mode === 'stab' ? 'stabilise' : t.mode === 'hold' ? 'freine' : chanceLbl(trChance(c, t))}${t.side ? ' · effets secondaires' : ''}${dp ? ' · risqué' : ''}`,
      ic: t === PRAY ? 'moon' : 'cross', c: dp ? 'var(--bad)' : '#ff5d73', dis: !!why || c.tr === t.id, danger: !!dp, fn: () => dp ? confirmBox(`${cap1(t.n(y))} : l'opération peut mal tourner. On y va ?`, 'Y aller', () => run(() => hpTreat(c.id, t.id), 'Santé')) : run(() => hpTreat(c.id, t.id), 'Santé') }; });
  return { title: cap1(D.lb(y, c)), secs: [{ html: `<div class="card kv">${h}</div>` }, { h: 'Traitements de ton époque', items, empty: 'La médecine de ton époque ne peut rien pour toi.' }] };
}
/* Titres de fin de vie liés à la santé */
function hpRibbons() {
  const H = S.p.hp; if (!H) return [];
  const mx = k => (H.v[k] ? H.v[k].mx : 0), many = Object.keys(H.v).filter(k => !['cafe', 'ecrans'].includes(k) && mx(k) >= DEP).length;
  return [[H.f && H.f.miracle, G('Miraculé', 'Miraculée')], [many >= 3, 'Rock\'n\'roll'], [mx('alcool') >= 70 && vDep('alcool'), 'Pilier de comptoir'], [mx('opiace') >= 60 && yearNow() < 1960, 'Opiomane'],
    [mx('jeu') >= 60, G('Flambeur', 'Flambeuse')], [mx('tabac') >= 70 && vDep('tabac'), G('Fumeur invétéré', 'Fumeuse invétérée')], [Object.values(H.v).some(v => v.cl != null && v.cl >= 10 && v.mx >= DEP), G('Repenti', 'Repentie')], [mx('ecrans') >= 70, 'Zombie des écrans']];
}
function hpDeathKV(p) {
  const V = hpVices(p), y = S.dead ? S.dead.y : yearNow(), C0 = p.hp ? p.hp.c.filter(c => c.kn).map(c => CHR[c.k].lb(y, c)) : [];
  return (V.length ? kv('Vices', esc(V.join(', '))) : '') + (C0.length ? kv('Maladies', esc(C0.join(', '))) : '');
}
