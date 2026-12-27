/* ===== GALÈRE v6.07 — le monde des super-héros devient un univers à part entière.
   Une histoire 100 % inventée en cinq ères, avec son calendrier (« An X de l'Éveil ») et ses événements datés :
   l'Éveil, l'Âge des Masques, la Guerre des Ligues, le Grand Recensement, l'Ère Ouverte. Plus d'histoire terrestre réelle.
   L'Institut Prométhée pour jeunes métahumains, des métiers liés aux pouvoirs, les lois et la politique des pouvoirs,
   l'actualité du monde chaque année. Et tu peux naître sans pouvoir. ===== */
UNI_ERAS.hero = [
  { id: 'h1', n: 'L\'Éveil', ic: 'bolt', col: '#f6c343', from: 1938, to: 1959, def: 1945, blurb: 'Les premiers humains à pouvoirs apparaissent. Personne ne comprend rien. On les admire, on les craint, on les enferme.' },
  { id: 'h2', n: 'L\'Âge des Masques', ic: 'star', col: '#5ec8ff', from: 1960, to: 1984, def: 1970, blurb: 'Les héros masqués deviennent des stars. Premières ligues, premières affiches, premiers produits dérivés.' },
  { id: 'h3', n: 'La Guerre des Ligues', ic: 'fire', col: '#ff6b6b', from: 1985, to: 1999, def: 1990, blurb: 'Les ligues de héros se déchirent. Des villes entières sont détruites. Le public commence à avoir peur.' },
  { id: 'h4', n: 'Le Grand Recensement', ic: 'shield', col: '#8a7cff', from: 2000, to: 2024, def: 2008, blurb: 'Une loi oblige chaque métahumain à se déclarer. Ceux qui refusent sont traqués. Les masques deviennent illégaux.' },
  { id: 'h5', n: 'L\'Ère Ouverte', ic: 'globe', col: '#3ecf8e', from: 2025, to: 2100, def: 2030, blurb: 'Les métahumains ont des droits, des syndicats et des émissions de téléréalité. Les menaces, elles, sont plus grandes que jamais.' }
];
delete UNI_MIN.hero;
const r37Era = (y = yearNow()) => y < 1960 ? 1 : y < 1985 ? 2 : y < 2000 ? 3 : (y < 2025 && !(S && S.r38abol && y >= S.r38abol)) ? 4 : 5;
const uniNoHist = () => !!(S && (S.uni === 'space' || S.uni === 'fantasy' || S.uni === 'apo' || S.uni === 'hero'));
historyTick = (orig => () => { if (uniNoHist()) return; return orig(); })(historyTick);
warsNow = (orig => function () { if (uniNoHist()) return []; return orig.apply(this, arguments); })(warsNow);
yearLabel = (orig => (y = yearNow(), m) => { const u = UNI_VIEW !== null ? UNI_VIEW : (S && S.uni) || ''; if (u === 'hero' && y >= 1938) return `${orig(y, m)} (An ${y - 1937} de l'Éveil)`; return orig(y, m); })(yearLabel);

/* ---------- Pouvoir ou pas ---------- */
newLife = (orig => (o = {}) => { const r = orig(o); if (S.uni === 'hero') { S.p.flags.r37pow = chance(.55) ? 1 : 0; if (!o.parents) say(S.p.flags.r37pow ? 'Dans ce monde, une personne sur cent naît avec un pouvoir. Ta mère dit que tu as « un drôle de regard ». Elle a peut-être raison.' : 'Dans ce monde, une personne sur cent naît avec un pouvoir. Les autres vivent avec. Et parfois, ils en ont marre.', 'n', 'Pouvoirs'); } return r; })(newLife);
r29Year = (orig => () => { const p = S.p; if (p && S.uni === 'hero' && p.flags.r37pow === 0 && !p.hero) { r37Year(); return; } orig(); r37Year(); })(r29Year);

/* ---------- L'histoire du monde : événements datés ---------- */
const R37_HIST = [
  [1938, 'L\'Éveil : un homme soulève un autobus à mains nues à Lyon pour sauver des enfants. La photo fait le tour du monde. Le mot « métahumain » apparaît dans les journaux.'],
  [1941, 'Pendant la guerre, des escadrons de métahumains combattent dans les deux camps. Un soldat qui vole abat seul une escadrille entière.'],
  [1947, 'Création du Bureau des Phénomènes Inexpliqués. Officiellement, il n\'existe pas. Il a pourtant un standard téléphonique.'],
  [1953, 'Le procès de Docteur Ombre, premier super-vilain jugé publiquement. Il se défend seul et fait rire le tribunal. Il prend perpétuité quand même.'],
  [1961, 'Fondation de la Ligue Hexagonale à Paris. Ses six membres posent en costume devant la tour Eiffel. Les ventes de capes explosent.'],
  [1969, 'Une héroïne qui respire dans le vide accompagne la mission lunaire. Elle plante un drapeau, puis fait une roue.'],
  [1977, 'Premier dessin animé officiel de la Ligue Hexagonale. Les enfants de France se mettent à sauter du haut des armoires.'],
  [1983, 'Scandale : un héros célèbre vendait ses sauvetages à des sponsors. La confiance du public commence à se fissurer.'],
  [1986, 'La Ligue Hexagonale se déchire en deux camps. La bataille du pont de Normandie dure trois jours. Le pont, lui, ne survit pas.'],
  [1991, 'Marseille est à moitié détruite par un affrontement entre deux ligues rivales. L\'opinion bascule : les héros font peur.'],
  [1998, 'Un super-vilain prend le contrôle de toutes les télévisions pendant la finale de la Coupe du monde. Les supporters ne lui pardonnent pas.'],
  [2001, 'Vote de la loi de Grand Recensement : tout métahumain doit se déclarer et porter un bracelet de suivi. Les masques sont interdits.'],
  [2006, 'Ouverture du Pénitencier de l\'Atlantique, une prison sous-marine pour métahumains. Les cellules sont en verre blindé. Les poissons regardent.'],
  [2013, 'La Résistance des Masques, un réseau clandestin de héros non déclarés, sauve un avion de ligne. Le gouvernement nie leur existence.'],
  [2020, 'Les héros clandestins sortent de l\'ombre pendant une catastrophe mondiale. Le public les acclame. La loi de recensement vacille.'],
  [2025, 'Abolition du Grand Recensement. Les métahumains obtiennent des droits. Premier ministre métahumain : il lit dans les pensées, ce qui complique les conseils des ministres.'],
  [2031, 'Lancement de « Super Loft », la première téléréalité de métahumains. Un candidat met le feu à la piscine. Audience record.'],
  [2040, 'Une menace venue de l\'espace frappe la Terre. Toutes les ligues du monde s\'unissent pour la première fois.']
];
const R37_NEWS = {
  1: ['Actualité : un enfant de Bordeaux aurait fait léviter son école. Les scientifiques parlent d\'« hystérie collective ».', 'Actualité : des lettres anonymes accusent un voisin d\'avoir « des pouvoirs ». La police perquisitionne, ne trouve qu\'un chat.'],
  2: ['Actualité : nouveau record de ventes pour les figurines de la Ligue Hexagonale. Les héros touchent des droits d\'auteur.', 'Actualité : un héros masqué arrête une inondation. Il signe ensuite trois cents autographes.'],
  3: ['Actualité : nouvel affrontement entre ligues dans le centre-ville. Les assurances refusent désormais de couvrir les « dégâts héroïques ».', 'Actualité : sondage, 62 % des Français pensent que les héros causent plus de dégâts qu\'ils n\'en évitent.'],
  4: ['Actualité : la police des pouvoirs a arrêté douze métahumains non déclarés cette semaine. Les associations dénoncent une « chasse aux sorcières ».', 'Actualité : un héros clandestin sauve un immeuble en feu, puis disparaît avant l\'arrivée de la police des pouvoirs.'],
  5: ['Actualité : les métahumains réclament des places de parking adaptées « pour ceux qui atterrissent ».', 'Actualité : le syndicat des héros menace de faire grève. Les vilains se frottent les mains.']
};
function r37Year() {
  const p = S.p; if (!p || S.dead || S.uni !== 'hero') return; const y = yearNow(), E = r37Era(y);
  for (const [hy, t] of R37_HIST) if (hy === y && p.age >= 4 && !(hy === 2025 && S.r38abol)) say(t, 'big', 'Histoire');
  if (p.age >= 6 && chance(.3)) say(pickFresh(R37_NEWS[E], 'n37_' + E), 'n', 'Actualité');
  const h = p.hero;
  if (h && E === 4 && !h.decl && p.age >= 16 && !p.flags.r37decl && chance(.5)) { p.flags.r37decl = 1; queue('r37_recense'); return; }
  if (h && h.hors && E === 4 && chance(.15)) { queue('r37_traque'); return; }
  if (E === 4 && y >= 2025) { /* jamais : garde-fou */ }
  if (y === 2025 && h && h.hors) { h.hors = 0; say('Avec l\'abolition du Grand Recensement, tu n\'es plus hors-la-loi. Tu peux enfin dormir sans regarder par la fenêtre.', 'big', 'Pouvoirs'); }
  if (p.age >= 16 && !p.prison && chance(.12)) queue('r37_politique');
  if (h && p.age >= 11 && p.age <= 17 && !h.inst && !p.flags.r37inst && chance(.6)) { p.flags.r37inst = 1; queue('r37_institut'); return; }
  if (h && h.inst && p.age >= 18) { h.inst = 0; say('Tu quittes l\'Institut Prométhée avec ton diplôme de maîtrise des pouvoirs. Le directeur te serre la main sans l\'écraser : c\'est un progrès pour lui.', 'big', 'Pouvoirs'); h.lvl = clamp(h.lvl + 5); }
}

/* ---------- L'Institut Prométhée ---------- */
ev({ id: 'r37_institut', title: 'L\'Institut Prométhée', keep: true, if: s => !!s.p.hero,
  t: () => r37Era() === 4 ? 'Une lettre officielle arrive : en tant que métahumain mineur, tu dois suivre ta scolarité à l\'Institut Prométhée, sous surveillance de l\'État. Tes parents ont le droit de refuser… en théorie.' : 'Un homme en costume gris sonne à la porte. Il représente l\'Institut Prométhée, une école secrète pour jeunes métahumains, cachée dans les Alpes. Il te propose une place.',
  c: [['Partir à l\'Institut', () => { const h = S.p.hero; h.inst = 1; h.lvl = clamp(h.lvl + 4); fx({ happy: 8 }); return ['Tu arrives à l\'Institut, perché dans la montagne. Ton coloc de chambre traverse les murs pendant son sommeil. Les cours commencent demain.', 'big']; }],
    ['Rester à ton école normale et cacher ton pouvoir', () => { fx({ happy: -2 }); return ['Tu restes avec tes potes. Tu caches ton pouvoir en cours, en gym, à la cantine. C\'est épuisant, mais c\'est ta vie.', 'n']; }]] });
const R37_COURS = [
  { t: 'Cours de maîtrise : il faut utiliser ton pouvoir pour attraper un œuf cru sans le casser. Ton voisin en est à son douzième œuf.', c: [['Te concentrer', .6, 'Tu attrapes l\'œuf avec une délicatesse inattendue. Le prof applaudit. Le voisin pleure, couvert de jaune.', 'L\'œuf explose. Puis ceux de toute la classe. Le prof soupire et va chercher une serpillière.'], ['Tricher avec les mains', .5, 'Personne ne voit rien. Tu as un vingt. Ta conscience, un zéro.', 'Le prof est télépathe. Il savait avant même que tu triches.']] },
  { t: 'Cours d\'éthique métahumaine : « Ai-je le droit d\'utiliser mes pouvoirs pour gagner au loto ? » Débat houleux.', c: [['Défendre que non', .65, 'Ton argument convainc toute la classe. Le prof te cite en exemple. Le soir, tu regardes quand même les résultats du loto.', 'On te traite de « fayot » pendant une semaine.'], ['Défendre que oui', .45, 'Ton argument est si bien construit que le prof hésite. Tu gagnes le débat, et la réputation d\'un futur vilain.', 'Le prof te met une colle « pour te laisser réfléchir ».']] },
  { t: 'Exercice de sauvetage simulé : un faux immeuble en feu, de faux otages, et un vrai prof qui chronomètre.', c: [['Foncer', .5, 'Tu sauves tous les faux otages en un temps record. Ton nom est affiché dans le hall.', 'Tu sauves un mannequin et tu casses trois murs. Le chrono est bon, la facture moins.'], ['Travailler en équipe', .65, 'Ton équipe fonctionne comme une horloge. Le prof parle de vous comme de « la future Ligue ».', 'Ton équipe se dispute sur qui commande. L\'immeuble en carton brûle complètement.']] }
];
ev({ id: 'r37_cours', title: 'À l\'Institut', keep: true, if: s => !!(s.p.hero && s.p.hero.inst),
  init: () => ({ i: rnd(0, R37_COURS.length - 1) }),
  t: (s, c) => R37_COURS[c.i].t,
  c: [0, 1].map(k => [(s, c) => R37_COURS[c.i].c[k][0], (s, c) => { const h = S.p.hero, ch = R37_COURS[c.i].c[k]; if (chance(ch[1] + h.lvl / 300)) { h.lvl = clamp(h.lvl + rnd(2, 4)); fx({ happy: 3 }); return [ch[2], 'g']; } fx({ happy: -3 }); return [ch[3], 'b']; }]) });
r29Menu = (orig => () => { const L = orig(), h = S.p.hero; if (h && h.inst) L.unshift({ n: 'Aller en cours à l\'Institut', d: 'Maîtrise, éthique, sauvetage', run: () => { if (lim('r37cours', 3)) return ['Les profs de l\'Institut ont besoin de récupérer. Toi aussi.', 'x']; queue('r37_cours'); return ['', 'q']; } }); if (h && r37Era() === 4 && !h.decl && S.p.age >= 16) L.push({ n: 'Te déclarer au Recensement', d: 'Bracelet de suivi, mais plus de traque', run: () => { h.decl = 1; h.hors = 0; h.sec = 0; return ['Tu te déclares. On te pose un bracelet électronique à la cheville. Ton nom est dans le fichier, mais tu peux respirer.', 'n']; } }); return L; })(r29Menu);
powerRole = (orig => () => { const p = S.p, h = p && p.hero; if (h && h.inst && !p.job && p.age < 18) return G('Élève de l\'Institut Prométhée', 'Élève de l\'Institut Prométhée'); return orig(); })(powerRole);

/* ---------- Le Grand Recensement ---------- */
ev({ id: 'r37_recense', title: 'Le Grand Recensement', keep: true, if: s => !!s.p.hero,
  t: () => 'La loi est claire : tout métahumain doit se déclarer, porter un bracelet de suivi et renoncer au masque. Ceux qui refusent deviennent des criminels. Tu as trente jours.',
  c: [['Te déclarer', () => { const h = S.p.hero; h.decl = 1; h.sec = 0; fx({ happy: -6 }); return ['Tu fais la queue trois heures à la préfecture, entre un homme qui gèle tout ce qu\'il touche et une mamie qui lévite. On te pose ton bracelet. Ton nom est dans le fichier.', 'n']; }],
    ['Refuser et passer dans la clandestinité', () => { const h = S.p.hero; h.hors = 1; h.wanted = (h.wanted || 0) + 2; fx({ happy: 2 }); return ['Tu refuses. Tu rejoins la Résistance des Masques, un réseau de héros clandestins. Désormais, tu vis la nuit, et tu changes souvent d\'adresse.', 'big']; }],
    ['Cacher ton pouvoir et faire comme si de rien n\'était', () => { const h = S.p.hero; h.hors = 1; return ['Tu ne te déclares pas, et tu n\'utilises plus ton pouvoir en public. Tant que personne ne te dénonce, tout va bien.', 'n']; }]] });
ev({ id: 'r37_traque', title: 'La police des pouvoirs', keep: true, if: s => !!s.p.hero,
  t: () => 'Des agents de la police des pouvoirs frappent chez ton voisin. Puis chez toi. Ils ont un détecteur de métahumains qui bipe de plus en plus fort.',
  c: [['Fuir par la fenêtre', () => { if (chance(.6)) return ['Tu t\'enfuis par les toits. Le détecteur bipe dans le vide. Tu dors chez un ami de la Résistance pendant un mois.', 'big']; return arrest(rnd(2, 6), 'Ils t\'attendaient en bas. Direction le Pénitencier de l\'Atlantique, la prison sous-marine.', null); }],
    ['Te rendre et te déclarer', () => { const h = S.p.hero; h.hors = 0; h.decl = 1; fx({ happy: -8 }); return ['Tu te rends. Tu paies une amende énorme, on te pose ton bracelet, et ton nom passe aux infos. Mais tu es libre.', 'n']; }]] });
ev({ id: 'r37_politique', title: 'La politique des pouvoirs', keep: true, if: s => s.p.age >= 16,
  init: () => ({ e: r37Era() }),
  t: (s, c) => ({ 1: 'Le Parlement débat d\'une loi pour « interner les métahumains dangereux ». Une manifestation de soutien passe sous ta fenêtre. Une contre-manifestation aussi.', 2: 'Une pétition circule pour donner la Légion d\'honneur à toute la Ligue Hexagonale. Tes collègues la signent en souriant.', 3: 'Après la destruction de Marseille, un parti propose d\'interdire les ligues de héros. Le débat déchire les familles, y compris la tienne.', 4: 'Une manifestation contre le Grand Recensement est organisée devant la préfecture. Des métahumains y retirent leurs bracelets en public.', 5: 'Élections : un candidat métahumain promet de « voler au secours des services publics ». Son adversaire l\'accuse de lire dans les pensées des électeurs.' })[c.e],
  c: [['Prendre parti pour les métahumains', s => { fx({ happy: 3 }); if (s.p.hero && s.p.hero.ren != null) s.p.hero.ren = clamp(s.p.hero.ren + 2); return ['Tu défends les métahumains, à table, dans la rue, sur les réseaux. Certains te remercient. D\'autres te bloquent.', 'g']; }],
    ['Prendre parti contre', () => { fx({ happy: -1 }); return ['Tu soutiens les restrictions. Tu dis que c\'est « pour la sécurité ». Un ami métahumain ne te parle plus.', 'n']; }],
    ['Rester en dehors de tout ça', () => ['Tu ne prends pas parti. Le débat continue sans toi, très fort, partout.', 'n']]] });

/* ---------- Métiers liés aux pouvoirs ---------- */
JOB_CATS.meta = 'Métahumains';
const r37Hero = () => S.uni === 'hero';
JOBS.push(
  J('agent_dam', 'meta', 36000, L([['Agent stagiaire aux Affaires métahumaines', 'Agente stagiaire aux Affaires métahumaines'], .8], [['Agent aux Affaires métahumaines', 'Agente aux Affaires métahumaines'], 1], [['Commissaire aux métahumains', 'Commissaire aux métahumains'], 2]), { from: 1947, age: 21, deg: 2, where: r37Hero }),
  J('avocat_meta', 'meta', 62000, L([['Avocat des métahumains', 'Avocate des métahumains'], 1], [['Ténor du barreau des héros', 'Ténor du barreau des héros'], 2.4]), { from: 1953, age: 24, deg: 4, minS: 65, clean: true, where: r37Hero }),
  J('expert_degats', 'meta', 34000, L([['Expert en dégâts héroïques', 'Experte en dégâts héroïques'], 1], [['Directeur des sinistres métahumains', 'Directrice des sinistres métahumains'], 1.8]), { from: 1961, age: 22, deg: 2, where: r37Hero }),
  J('journal_heros', 'meta', 30000, L([['Journaliste spécialisé super-héros', 'Journaliste spécialisée super-héros'], 1], [['Rédacteur en chef du « Masque Hebdo »', 'Rédactrice en chef du « Masque Hebdo »'], 2]), { from: 1960, age: 21, deg: 3, where: r37Hero }),
  J('chercheur_meta', 'meta', 55000, L([['Chercheur en génétique métahumaine', 'Chercheuse en génétique métahumaine'], 1], [['Directeur de laboratoire métahumain', 'Directrice de laboratoire métahumain'], 2]), { from: 1950, age: 25, deg: 4, minS: 70, where: r37Hero }),
  J('costumier', 'meta', 26000, ['Costumier de super-héros', 'Costumière de super-héros'], { from: 1960, age: 18, where: r37Hero }),
  J('agent_star', 'meta', 45000, ['Agent artistique de super-héros', 'Agente artistique de super-héros'], { from: 1965, age: 22, deg: 2, where: r37Hero }),
  J('gardien_meta', 'meta', 29000, ['Gardien au Pénitencier de l\'Atlantique', 'Gardienne au Pénitencier de l\'Atlantique'], { from: 2006, age: 20, clean: true, where: r37Hero })
);
