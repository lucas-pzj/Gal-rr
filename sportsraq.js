/* ===== GALÈRE v5.81 — raquettes : badminton, tennis de table, padel. Classement mondial, grands tournois, JO,
   championnats du monde, numéro 1 mondial avec sa période, et des moments propres à chaque sport. ===== */
FK('badminton', { n: 'Badminton', blurb: 'Le volant le plus rapide du monde (et les Asiatiques en face)', cat: 'raquette', from: 1934, start: 7, peak: [23, 29], ret: 33,
  art: 'le badminton', clubLbl: 'Club', club: 'le club de badminton du gymnase', unit: ['tournoi', 'tournois'], per: [6, 12], prize: [300, 2500],
  pos: ['Simple', 'Double', 'Double mixte'],
  join: 'Tu prends ta première raquette de badminton. Tu croyais que c\'était un sport de plage. Au premier smash à 300 km/h, tu changes d\'avis.',
  train: ['Déplacements en étoile pendant une heure. Tes cuisses brûlent.', 'Mille amortis au filet. Ton coach compte à voix haute, il ne se lasse jamais.', 'Séance de smashs : tu casses trois volants et une ampoule du gymnase.'],
  winL: ['Tu gagnes en deux sets, avec un smash final qui fait trembler le filet.', 'Victoire en trois sets, 23-21 au troisième. Tu t\'allonges sur le terrain.'],
  loseL: ['Tu perds contre un joueur indonésien qui renvoie tout. Absolument tout.', 'Défaite 21-8, 21-6. Tu n\'as pas vu le volant de la journée.'],
  ranks: ['Joueur·se de club', 'Classé·e national·e', 'Membre du circuit BWF', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 1977 ? 'les Championnats du monde' : 'le tournoi All England', need: 82, prize: 40000, pal: y => y >= 1977 ? 'Champion·ne du monde de badminton' : 'Vainqueur·e de l\'All England', txt: 'tu gagnes la finale sur un dernier smash en pleine ligne. Le public asiatique, qui ne te connaissait pas, scande ton nom.' },
  pro: { from: 1979, need: 62, sal: [8000, 30000, 250000], who: () => ['l\'INSEP', 'un club de Bundesliga', 'Yonex', 'Victor'], lab: 'Signer avec', comp: 'Joueur·se professionnel·le', seek: 'Chercher un sponsor', why: 'Ton classement intéresse les équipementiers' },
  oly: y => y >= 1992 && olympicYear(y), nat: 'Équipe de France', natFrom: 1950,
  inj: [['rupture du tendon d\'Achille', 8, 12], ['entorse de la cheville', 1, 2], ['tendinite de l\'épaule', 1, 3]],
  evs: [['r12_bad_asie', .25], ['r12_bad_volant', .15]] });

FK('pingpong', { n: 'Tennis de table', blurb: 'Ping-pong, mais en sérieux : effets, réflexes et Chinois imbattables', cat: 'raquette', from: 1926, start: 6, peak: [22, 30], ret: 40,
  art: 'le tennis de table', clubLbl: 'Club', club: 'le club de ping de la salle des fêtes', unit: ['tournoi', 'tournois'], per: [6, 14], prize: [200, 2000],
  pos: ['Attaquant', 'Défenseur', 'Prise porte-plume'],
  join: 'Tu joues ton premier match de ping au camping. Le vieux d\'en face te met 11-0 avec un effet que tu n\'as jamais compris. Tu décides de devenir meilleur que lui.',
  train: ['Panier de balles : le coach t\'en envoie 400 en dix minutes. Tu en rates 380.', 'Travail du top spin coup droit jusqu\'à ce que ton bras parte tout seul.', 'Service, service, service. Tu caches ta balle derrière ta main, comme les Chinois.'],
  winL: ['Tu gagnes 4 sets à 2 avec un contre-top spin à quatre mètres de la table.', 'Victoire sur un service que ton adversaire n\'a jamais réussi à lire.'],
  loseL: ['Tu perds contre un adolescent chinois de quinze ans. Il n\'a pas transpiré.', 'Défaite à la belle, 12-10. Tu as jeté ta raquette, elle a rebondi et t\'a touché.'],
  ranks: ['Joueur·se de club', 'Classé·e national·e', 'Membre du circuit WTT', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: 'les Championnats du monde', need: 84, prize: 30000, pal: 'Champion·ne du monde de tennis de table', txt: 'tu bats un Chinois en finale. Toute la Chine est sous le choc. En France, ça passe à 23 h sur une chaîne du câble, mais ta mère a enregistré.' },
  pro: { from: 1960, need: 60, sal: [6000, 25000, 200000], who: () => ['un club de Pro A', 'un club de Bundesliga', 'un club chinois de Super League', 'Butterfly'], lab: 'Signer avec', comp: 'Pongiste professionnel·le', seek: 'Chercher un club', why: 'Ton classement a fait réagir les clubs' },
  oly: y => y >= 1988 && olympicYear(y), nat: 'Équipe de France', natFrom: 1926,
  inj: [['tendinite du coude', 1, 3], ['lumbago', 1, 2], ['entorse du poignet', 1, 2]],
  evs: [['r12_ping_chine', .2], ['r12_ping_camping', .15]] });

FK('padel', { n: 'Padel', blurb: 'Le sport de raquette qui pousse partout, avec des murs', cat: 'raquette', from: 1969, cc: ['ES', 'AR', 'FR', 'IT', 'PT', 'MX', 'BE', 'SE', 'US', 'BR'], start: 12, peak: [25, 34], ret: 42,
  art: 'le padel', clubLbl: 'Club', club: 'le complexe de padel de la zone commerciale', unit: ['tournoi', 'tournois'], per: [6, 12], prize: [300, 3000],
  pos: ['Côté droit (drive)', 'Côté gauche (revés)'],
  join: 'Un collègue t\'emmène faire un padel « pour essayer ». Tu prends la balle sur la vitre, tu ne sais pas quoi faire, tu la renvoies quand même. Tu es accro.',
  train: ['Travail de la bandeja pendant une heure. Ton épaule comprend enfin le geste.', 'Tu apprends à jouer la vitre du fond. Tu te prends la vitre du fond.', 'Séance avec ton partenaire : vous apprenez à vous parler sans vous engueuler. C\'est le plus dur.'],
  winL: ['Victoire avec une víbora qui sort par la porte du court. Le public espagnol hurle.', 'Tu gagnes avec ton partenaire en super tie-break. Accolade, puis vous vous engueulez sur un point du premier set.'],
  loseL: ['Défaite contre une paire argentine qui joue ensemble depuis l\'enfance.', 'Tu perds, et ton partenaire dit à tout le monde que c\'est ta faute.'],
  ranks: ['Joueur·se du dimanche', 'Classé·e national·e', 'Membre du circuit Premier Padel', 'Top 10 mondial', ['Numéro 1 mondial', 'Numéro 1 mondiale']],
  big: { n: y => y >= 2022 ? 'les finales de Premier Padel' : y >= 2013 ? 'le Master Final du World Padel Tour' : 'les Championnats du monde', need: 80, prize: 50000, pal: y => y >= 2022 ? 'Vainqueur·e des finales Premier Padel' : y >= 2013 ? 'Vainqueur·e du Master Final' : 'Champion·ne du monde de padel', txt: 'vous gagnez la finale sur un smash par 3, la balle sort du court. Ton partenaire t\'embrasse sur le front, puis il te rappelle que c\'est lui qui a fait le travail.' },
  pro: { from: 2005, need: 60, sal: [10000, 40000, 400000], who: () => ['une équipe de Premier Padel', 'Bullpadel', 'Head', 'Adidas Padel'], lab: 'Signer avec', comp: 'Joueur·se professionnel·le de padel', seek: 'Chercher un sponsor', why: 'Ta paire commence à gagner' },
  nat: 'Équipe de France', natFrom: 1992,
  inj: [['tennis-elbow', 1, 3], ['entorse de la cheville contre la vitre', 1, 2], ['mollet claqué', 1, 2]],
  evs: [['r12_padel_partenaire', .3], ['r12_padel_club', .12]] });

Object.entries({ badminton: .12, pingpong: .08, padel: .15 }).forEach(([id, v]) => { SP[id].spons = v; });

/* Numéro 1 mondial : une période au sommet, pour les sports au classement */
const R12_N1 = ['badminton', 'pingpong', 'padel'];
folkSeason = (orig => function (sp) {
  orig(sp); if (S.p.sport !== sp || !R12_N1.includes(sp.id)) return;
  const top = folkRankIdx(sp) >= 4 && sp.stage === 'pro', R = sp.reigns && sp.reigns.n1;
  if (top && !R) { rgStart(sp, 'n1', G('Numéro 1 mondial', 'Numéro 1 mondiale')); say(G('Tu deviens numéro 1 mondial. Ton nom en haut du classement, ta photo sur le site de la fédération.', 'Tu deviens numéro 1 mondiale. Ton nom en haut du classement, ta photo sur le site de la fédération.'), 'big', SP[sp.id].n); }
  else if (!top && R) { rgEnd(sp, 'n1'); say(G('Tu perds ta place de numéro 1 mondial. Quelqu\'un de plus jeune et de plus affamé est passé devant.', 'Tu perds ta place de numéro 1 mondiale. Quelqu\'un de plus jeune et de plus affamée est passé devant.'), 'b', SP[sp.id].n); }
})(folkSeason);

/* ---------- Badminton ---------- */
ev({ id: 'r12_bad_asie', title: 'La tournée asiatique', keep: true, if: s => spIs(s, 'badminton') && (s.p.sport.rp || 0) >= 35,
  t: () => 'La tournée asiatique commence : Indonésie, Malaisie, Chine, Japon. Là-bas, le badminton est une religion. À Jakarta, 15 000 personnes regardent ton premier tour.',
  c: [['Tout jouer, à fond', s => { const sp = s.p.sport; fx({ health: -6 }); if (winVs(62)) { sp.rp = clamp((sp.rp || 0) + 6); s.p.fame = clamp(s.p.fame + 5); fx({ money: Math.round(rnd(5000, 30000) * sportPay()) }); return ['Tu atteins une finale à Jakarta. Les fans locaux t\'offrent des cadeaux à l\'hôtel. Tu reviens avec quinze peluches et des points au classement.', 'g']; } sp.rp = clamp((sp.rp || 0) - 2); return ['Décalage horaire, chaleur, piments : tu perds au premier tour à chaque fois. Tu reviens avec trois kilos en moins.', 'b']; }],
    ['Choisir deux tournois et récupérer', s => { s.p.sport.form = clamp(s.p.sport.form + 5); return ['Tu choisis tes tournois. Moins de points, mais tu restes frais pour les Mondiaux.', 'n']; }]] });
ev({ id: 'r12_bad_volant', title: 'Plumes ou plastique', keep: true, if: s => spIs(s, 'badminton'),
  t: () => 'Ton club n\'a plus de budget pour les volants en plumes d\'oie. Le président propose des volants en plastique pour toute la saison.',
  c: [['Payer tes volants toi-même', s => { const c = Math.round(600 * sportPay()); fx({ money: -c }); s.p.sport.form = clamp(s.p.sport.form + 3); return [`Tu achètes tes boîtes de volants en plumes. ${fmt(c)} la saison. Chaque volant tient trois échanges.`, 'n']; }],
    ['Accepter le plastique', s => { s.p.sport.form = clamp(s.p.sport.form - 4); return ['Le volant en plastique ne vole pas pareil. Au premier tournoi avec des plumes, tu envoies tout dehors.', 'b']; }]] });

/* ---------- Tennis de table ---------- */
ev({ id: 'r12_ping_chine', title: 'Un stage en Chine', keep: true, if: s => spIs(s, 'pingpong') && (s.p.sport.rp || 0) >= 30,
  t: () => 'Un club chinois t\'invite à un stage de trois mois. Six heures d\'entraînement par jour, face à des gamins de douze ans qui jouent mieux que toi.',
  c: [['Y aller', s => { const sp = s.p.sport; fx({ health: -4, happy: -3 }); s.p.skills.pingpong = clamp((s.p.skills.pingpong || 0) + rnd(3, 6)); return ['Trois mois d\'humilité. Tu reviens avec un nouveau service et une technique de coup droit réparée. Et une passion pour les raviolis.', 'g']; }],
    ['Refuser, trop dur', () => ['Tu restes en France. Ton coach soupire : les meilleurs y sont tous passés.', 'n']]] });
ev({ id: 'r12_ping_camping', title: 'Le pari du camping', keep: true, if: s => spIs(s, 'pingpong') && s.p.sport.stage === 'pro',
  t: () => `En vacances au camping, un vacancier en tongs défie « n'importe qui » à la table de ping, ${fmt(50)} la partie. Il ne sait pas qui tu es.`,
  c: [['Jouer et le plumer', s => { fx({ money: 150, happy: 5 }); return ['Tu le bats trois fois de suite à 11-0, avec la main gauche la troisième fois. Il te reconnaît en partant et demande une photo.', 'g']; }],
    ['Le laisser gagner une fois', () => { fx({ happy: 6 }); return ['Tu perds exprès la première partie. Il se pavane pendant toute la semaine. Ses enfants, eux, ont compris.', 'n']; }]] });

/* ---------- Padel ---------- */
ev({ id: 'r12_padel_partenaire', title: 'Ton partenaire', keep: true, if: s => spIs(s, 'padel') && (s.p.sport.rp || 0) >= 20,
  t: () => pick(['Au padel, tout se joue à deux. Ton partenaire te reproche chaque balle ratée. Il faut décider.', 'Au padel, tout se joue à deux. Ton partenaire veut changer de côté. Il faut décider.', 'Au padel, tout se joue à deux. Ton partenaire a reçu une offre d\'un joueur mieux classé. Il faut décider.']),
  c: [['Garder ta paire et vous parler', s => { s.p.sport.form = clamp(s.p.sport.form + 4); fx({ happy: 3 }); return ['Longue discussion au bar du club. Vous repartez plus soudés. Au tournoi suivant, vous ne vous engueulez qu\'une fois.', 'g']; }],
    ['Changer pour un·e meilleur·e partenaire', s => { const sp = s.p.sport; if (chance(.55)) { sp.rp = clamp((sp.rp || 0) + 6); return ['Ta nouvelle paire est plus forte. Vous montez au classement. L\'ancienne ne te dit plus bonjour au club.', 'g']; } sp.rp = clamp((sp.rp || 0) - 4); return ['Ça ne colle pas : vous vous rentrez dedans sur chaque balle au milieu. Retour à la case départ.', 'b']; }]] });
ev({ id: 'r12_padel_club', title: 'Ouvrir un club de padel', keep: true, if: s => spIs(s, 'padel') && s.p.age >= 26 && !s.p.assets.some(a => a.r12pad),
  t: () => `Un promoteur te propose d'ouvrir un club de padel à ton nom dans une zone commerciale. Quatre terrains couverts, un bar, une boutique. Mise de départ : ${fmt(Math.round(120000 * sportPay()))}.`,
  c: [['Investir', s => { const c = Math.round(120000 * sportPay()); if (s.p.money < c) return [`Il te faut ${fmt(c)}. Tu n'as pas assez.`, 'x']; fx({ money: -c }); const a = addAsset({ k: 'biz', n: `Club de padel « ${s.p.last} Padel »`, value: c, cost: c, margin: .14 }); a.r12pad = 1; return ['Ton club ouvre. Les terrains sont réservés trois semaines à l\'avance, par des cadres qui découvrent le sport. Le padel est une mine d\'or.', 'big']; }],
    ['Refuser', () => ['Tu préfères te concentrer sur le circuit. Le promoteur ouvre le club avec un autre joueur.', 'n']]] });
