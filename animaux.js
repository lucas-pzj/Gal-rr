/* ===== GALÈRE v5.55 — les Animaux : beaucoup plus d'espèces (dont des fauves, à tes risques et périls), un caractère
   et des bêtises pour chaque animal, les soins (nourrir, promener, toilettage, concours), les portées à vendre ou à garder,
   les courses de chevaux, l'adoption au refuge, et les métiers des animaux. ===== */

/* [espèce, prix, depuis, jusqu'à] — les fauves et bêtes interdites sont marqués dans PET_WILD */
PETS.push(
  ['Cheval', 3000, -3000], ['Poney', 1200, 1700], ['Âne', 400, -3000], ['Poules', 30, -6000], ['Chèvre naine', 150, 1950], ['Tortue', 60, 1700], ['Paon', 500, 1500],
  ['Cochon nain', 400, 2000], ['Axolotl', 80, 2005], ['Iguane', 250, 1990], ['Mygale', 120, 1990], ['Fennec', 2500, 1980],
  ['Bébé tigre', 15000, 1700], ['Lionceau', 12000, 1700], ['Crocodile du Nil', 5000, 1800], ['Ours dansant', 2000, 1100, 1900], ['Singe capucin', 4000, 1950], ['Python géant', 1500, 1970], ['Loutre', 3000, 2010]
);
const PET_WILD = { 'Bébé tigre': 3, 'Lionceau': 3, 'Crocodile du Nil': 3, 'Ours dansant': 2, 'Singe capucin': 1, 'Python géant': 2, 'Fennec': 1, 'Loutre': 1, 'Mygale': 0 };
const PET_LIFE = { Chien: 13, Chat: 16, Cheval: 28, Poney: 30, 'Âne': 35, Tortue: 80, Perroquet: 50, Hamster: 3, "Cochon d'Inde": 6, 'Lapin nain': 9, 'Poisson rouge': 10, Canari: 10, Serpent: 20, Furet: 8, Poules: 8, Paon: 20, 'Chèvre naine': 15, 'Cochon nain': 15, Axolotl: 12, Iguane: 18, Mygale: 20, Fennec: 12,
  'Bébé tigre': 18, Lionceau: 15, 'Crocodile du Nil': 60, 'Ours dansant': 25, 'Singe capucin': 25, 'Python géant': 25, Loutre: 12, 'Chien-robot': 40, 'Mammouth nain cloné': 60, 'Faucon de chasse': 15, 'Corbeau apprivoisé': 15, 'Petit singe en habit': 20 };
const petLife = r => { for (const k in PET_LIFE) if ((r.species || '').startsWith(k)) return PET_LIFE[k]; return 14; };
function petDeath(r) { const L = petLife(r); if (r.age < L * .7) return .01; return Math.min(.6, (r.age - L * .7) / (L * .3) * .35); }
const isWild = r => PET_WILD[r.species] != null && PET_WILD[r.species] > 0;
const petKind = r => { const s = r.species || ''; return /Chien|Louveteau/.test(s) ? 'chien' : /Chat/.test(s) ? 'chat' : /Cheval|Poney|Âne/.test(s) ? 'cheval' : /Perroquet|Canari|Corbeau|Faucon|Paon|Poules/.test(s) ? 'oiseau' : isWild(r) ? 'fauve' : 'autre'; };

/* ---------- Caractère ---------- */
const PET_PERSO = { calin: 'Pot de colle', glouton: 'Glouton', fugueur: 'Fugueur', destructeur: 'Destructeur', peureux: 'Trouillard', genie: 'Petit génie', paresseux: 'Paresseux', jaloux: 'Jaloux', star: 'Diva' };
function petPerso(r) { if (!r.perso) r.perso = pick(Object.keys(PET_PERSO).filter(k => !(k === 'fugueur' && petKind(r) === 'autre'))); return r.perso; }
const PERSO_D = { calin: 'Ne te lâche pas d\'une semelle, même aux toilettes.', glouton: 'Mangerait le frigo, puis le frigo du voisin.', fugueur: 'Toujours un œil sur la porte ouverte.', destructeur: 'Considère les meubles comme des jouets.', peureux: 'A peur de l\'aspirateur, des orages et des pigeons.', genie: 'Ouvre les portes et apprend tout du premier coup.', paresseux: 'Dort 20 heures par jour. Les 4 autres, il somnole.', jaloux: 'Boude dès que tu regardes quelqu\'un d\'autre.', star: 'Prend la pose dès qu\'on sort un appareil photo.' };

/* ---------- Actions sur un animal ---------- */
relActions = (orig => r => {
  let L = orig(r); if (!r.alive || r.type !== 'pet' || S.p.prison) return L;
  const p = S.p, y = yearNow(), k = petKind(r), tag = t => lim('pa' + r.id + t, 1);
  petPerso(r);
  L.unshift({ n: `Caractère : ${PET_PERSO[r.perso]}`, d: PERSO_D[r.perso], run: () => [pick([`${r.first} te regarde comme s'il lisait dans ton âme.`, `${r.first} bâille longuement. Le message est clair.`, `${r.first} fait exactement ce qu'on attend de son caractère.`]), 'n'] });
  L.push({ n: 'Le nourrir', d: 'Croquettes premium ou restes du dîner', menu: () => [
    { n: y < 1900 ? 'Les restes du repas' : 'Croquettes du supermarché', d: 'Pas cher', run: () => { if (tag('food')) return [`${r.first} a déjà mangé. Enfin, il dit que non.`, 'x']; r.rel = clamp(r.rel + 2); r.hp = clamp((r.hp || 60) - 2); return [`${r.first} mange en trente secondes. ${r.perso === 'glouton' ? 'Puis réclame en hurlant.' : 'Puis s\'endort.'}`, 'n']; } },
    { n: y < 1900 ? 'De la viande du boucher' : 'Pâtée bio de luxe', d: () => fmt(rcost(40)), run: () => { if (tag('food')) return [`${r.first} a déjà mangé. Enfin, il dit que non.`, 'x']; const e = pay(rcost(40)); if (e) return [e, 'x']; r.rel = clamp(r.rel + 6); r.hp = clamp((r.hp || 60) + 8); return [`${r.first} déguste comme un critique gastronomique. Son poil brille déjà.`, 'g']; } }] });
  if (k === 'chien' || k === 'cheval' || k === 'fauve') L.push({ n: k === 'cheval' ? 'Le monter' : 'Le promener', run: () => { if (tag('walk')) return [`${r.first} est encore fatigué de la dernière sortie.`, 'x']; fx({ health: 2, happy: 3 }); r.rel = clamp(r.rel + 5);
    if (k === 'fauve') { if (chance(.4)) { fx({ happy: -4 }); return [`Promener ${r.first} en laisse dans la rue a provoqué trois évanouissements et un appel à la police.`, 'b']; } return [`Tout le quartier s'écarte quand tu promènes ${r.first}. Tu as enfin de la place sur le trottoir.`, 'g']; }
    if (r.perso === 'fugueur' && chance(.3)) { queue('pet_fugue', { rid: r.id }); return ['', 'q']; }
    return [pick(k === 'cheval' ? [`Une belle balade à cheval avec ${r.first}. Le vent, la campagne, et une mouche dans l'œil.`, `${r.first} a décidé de brouter au milieu du chemin. Vous êtes restés là vingt minutes.`] : [`Grande promenade avec ${r.first}. Il a reniflé chaque arbre de la ville, un par un.`, `${r.first} a rencontré un autre chien. Vous avez discuté avec son maître pendant une heure. Nouvel ami ?`]), 'g']; } });
  if (y >= 1900 && ['chien', 'chat', 'cheval'].includes(k)) L.push({ n: 'Toilettage', d: () => fmt(rcost(60)), run: () => { if (tag('toil')) return [`${r.first} est encore tout beau.`, 'x']; const e = pay(rcost(60)); if (e) return [e, 'x']; r.look = clamp((r.look || 50) + 15); r.rel = clamp(r.rel + (r.perso === 'star' ? 8 : -2));
    return [r.perso === 'star' ? `${r.first} sort du toiletteur en marchant au ralenti, comme dans une pub pour shampoing.` : `${r.first} sort du toilettage avec un nœud sur la tête. Il ne te le pardonnera pas.`, 'g']; } });
  if (['chien', 'chat', 'cheval', 'oiseau'].includes(k) && p.age >= 8) L.push({ n: k === 'cheval' && y >= 1750 ? 'Le faire courir à l\'hippodrome' : 'L\'inscrire à un concours', d: 'Gloire, médailles et prix', run: () => { if (tag('conc')) return ['Un concours par an, sinon il prend la grosse tête.', 'x'];
    const sc = r.rel * .4 + (r.look || 50) * .3 + (r.tricks || 0) * 8 + (r.hp || 60) * .2 + (r.perso === 'star' ? 15 : r.perso === 'paresseux' ? -15 : 0) + rnd(-20, 20);
    if (k === 'cheval' && y >= 1750) { if (sc > 85) { const g = rcost(rnd(2000, 9000)); fx({ money: g, happy: 12 }); r.wins = (r.wins || 0) + 1; p.fame = Math.min(100, (p.fame || 0) + 2); return [`${r.first} remporte la course d'une tête ! ${fmt(g)} de gains, et ta photo dans le journal hippique.`, 'big']; } if (sc > 62) return [`${r.first} finit troisième. Une belle course, une petite prime, et beaucoup d'espoir.`, 'g']; return [`${r.first} s'est arrêté au milieu de la piste pour brouter. Le public a beaucoup ri.`, 'b']; }
    if (sc > 85) { const g = rcost(rnd(200, 1200)); fx({ money: g, happy: 10 }); r.wins = (r.wins || 0) + 1; return [`Premier prix pour ${r.first} ! Une coupe, une rosette, ${fmt(g)}, et des regards jaloux de tous les autres maîtres.`, 'big']; }
    if (sc > 60) { fx({ happy: 3 }); return [`${r.first} obtient une mention honorable. Il a surtout séduit le jury en léchant la main du président.`, 'g']; }
    fx({ happy: -3 }); return [pick([`${r.first} a mordu le juge. Disqualifié, mais remarqué.`, `${r.first} s'est endormi pendant le défilé. Dernier, mais reposé.`]), 'b']; } });
  if (!isWild(r) && r.age >= 2 && r.age <= petLife(r) * .6 && ['chien', 'chat', 'cheval', 'autre'].includes(k) && !/robot|cloné|Poisson|Mygale|Axolotl|Tortue/.test(r.species)) L.push({ n: 'Faire naître une portée', d: 'Des petits à vendre ou à garder', run: () => { if (tag('litter') || r.lit >= 3) return [`${r.first} a besoin de repos. Beaucoup de repos.`, 'x']; r.lit = (r.lit || 0) + 1; queue('pet_litter', { rid: r.id, n: k === 'cheval' ? 1 : rnd(2, 7) }); return ['', 'q']; } });
  if (isWild(r)) L.push({ n: 'Le confier à une réserve', d: 'Avant que ça tourne mal', run: () => { r.alive = false; r.type = 'gone'; fx({ happy: -5 }); return [`Tu confies ${r.first} à une réserve animalière. Il a maintenant des hectares et des congénères. Tu reçois une photo de lui chaque Noël.`, 'g']; } });
  return L;
})(relActions);
/* les tours appris comptent pour les concours */
relActions = (orig => r => { const L = orig(r); if (r.type === 'pet' && r.alive) L.forEach(a => { if (a.run && /^(Lui apprendre|Le dresser)/.test(a.n)) { const f = a.run; a.run = () => { const res = f(); if (res && res[1] === 'g') r.tricks = (r.tricks || 0) + 1; return res; }; } }); return L; })(relActions);

/* ---------- Adopter au refuge ---------- */
ACTIVITIES.push({ id: 'refuge', cat: 'animaux', ic: 'heart', from: 1900, n: 'Adopter au refuge', d: 'Un animal qui attend une deuxième chance', w: 'free', ok: p => p.age >= 16, why: () => 'Dès 16 ans', run: () => {
  if (lim('refuge', 1)) return ['Tu es déjà passé·e au refuge cette année. Ton cœur ne tiendra pas une deuxième visite.', 'x'];
  const sp = pick(['Chien', 'Chien', 'Chat', 'Chat', 'Lapin nain']), r = addRel({ type: 'pet', species: sp, gender: pick(['M', 'F']), first: petName(), last: '', age: rnd(2, 8), rel: 90 });
  petPerso(r); fx({ happy: 10 });
  return [`Au refuge, ${r.first} (${sp.toLowerCase()}, ${r.age} ans) t'a regardé·e à travers les barreaux. C'était fini. Tu repars avec lui, et il ne te quitte plus des yeux.`, 'g']; } });

/* ---------- La vie de l'animal, année après année ---------- */
function petYear() {
  const p = S.p; if (!p || S.dead || p.prison) return; const y = yearNow();
  for (const r of rels('pet')) {
    petPerso(r);
    if (isWild(r)) {
      const lvl = PET_WILD[r.species] || 1;
      if (y >= 1976 && !p.flags['wild' + r.id] && chance(.25 * lvl / 3 + .05)) { p.flags['wild' + r.id] = 1; queue('pet_saisie', { rid: r.id }); return; }
      if (r.age >= 2 && chance(.08 * lvl)) { queue('pet_attaque', { rid: r.id }); return; }
    }
    if (chance(.18)) { queue('pet_betise', { rid: r.id }); return; }
    if (chance(.04) && r.age >= 3) { queue('pet_malade', { rid: r.id }); return; }
  }
}
crimeYear = (orig => () => { orig(); petYear(); })(crimeYear);

const prR = c => S.p.rels.find(x => x.id === c.rid);
const BETISES = {
  destructeur: ['%s a transformé ton canapé en nid. Il y a de la mousse jusque dans la cuisine.', '%s a mangé un pied de la table. La table penche, ta patience aussi.'],
  glouton: ['%s a volé le rôti du dimanche sur la table. Toute la famille mange des pâtes.', '%s a mangé tout le gâteau d\'anniversaire. Sauf les bougies. Enfin, presque.'],
  fugueur: ['%s a disparu depuis deux jours. Les voisins ont un avis sur la question.'],
  jaloux: ['%s a fait pipi sur les chaussures de ton invité. Message reçu.', '%s boude depuis que tu as caressé le chien du voisin. Il ne te regarde plus.'],
  star: ['%s a sauté sur la table pendant le dîner avec les beaux-parents, et a pris la pose. Ils ont applaudi, puis vomi un peu.'],
  peureux: ['%s a eu peur de l\'orage et s\'est caché dans le lave-linge. Tu l\'as cherché pendant trois heures.'],
  genie: ['%s a appris à ouvrir le frigo. Ta vie ne sera plus jamais la même.', '%s a ouvert le portail et emmené toute la basse-cour du voisin en promenade.'],
  paresseux: ['%s n\'a pas bougé du canapé depuis quatre jours. Tu vérifies régulièrement qu\'il respire.'],
  calin: ['%s a dormi sur ta tête toute la nuit. Tu t\'es réveillé·e avec une moustache de poils.'],
  oiseau: ['%s a répété devant ta belle-mère le mot que tu dis quand tu te cognes le pied.', '%s a imité la sonnerie du téléphone toute la nuit.'],
  chat: ['%s t\'a apporté une souris morte sur l\'oreiller. Un cadeau. Avec amour.', '%s a fait tomber tous les objets de l\'étagère, un par un, en te regardant dans les yeux.'],
  chien: ['%s a creusé un trou dans le potager du voisin et y a enterré ta chaussure gauche.', '%s a aboyé contre le facteur. Le facteur ne passe plus chez toi.']
};
ev({ id: 'pet_betise', title: 'Une bêtise', keep: true,
  t: (s, c) => { const r = prR(c); if (!r) return 'Rien.'; if (!c.txt) { const k = petKind(r), L = (BETISES[r.perso] || []).concat(BETISES[k] || []); c.txt = pick(L.length ? L : BETISES.destructeur); c.fug = c.txt.includes('disparu'); } return c.txt.replace('%s', r.first).replace(/·e\b/g, S.p.gender === 'F' ? 'e' : ''); },
  c: [
    [(s, c) => c.fug ? 'Coller des affiches partout' : 'Le gronder', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; if (c.fug) { if (chance(.75)) { r.rel = clamp(r.rel + 5); return [`Une voisine a reconnu ${r.first} sur l'affiche. Il était chez elle, en train de manger du jambon. Il revient, pas désolé du tout.`, 'g']; } r.alive = false; r.type = 'gone'; fx({ happy: -12 }); return [`Malgré les affiches, ${r.first} n'est jamais revenu. Tu aimes penser qu'il vit une grande aventure quelque part.`, 'b']; } r.rel = clamp(r.rel - 5); return [`${r.first} baisse les oreilles. Pendant trois secondes. Puis recommence.`, 'n']; }],
    [(s, c) => c.fug ? 'Attendre qu\'il revienne' : 'En rire et prendre une photo', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; if (c.fug) { if (chance(.55)) return [`${r.first} revient au bout d'une semaine, maigre et fier, avec une histoire qu'il ne racontera jamais.`, 'g']; r.alive = false; r.type = 'gone'; fx({ happy: -12 }); return [`${r.first} n'est jamais revenu. La gamelle est restée pleine longtemps.`, 'b']; } fx({ happy: 3 }); r.rel = clamp(r.rel + 3); return [yearNow() >= 2008 ? `La photo de la bêtise de ${r.first} fait 50 000 vues sur internet.` : `La photo de la bêtise de ${r.first} fait rire toute la famille pendant des années.`, 'g']; }],
    [(s, c) => c.fug ? 'Le remplacer en douce' : 'Payer les dégâts et soupirer', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; if (c.fug) { fx({ happy: -6 }); return ['Tu as hésité à le remplacer par un sosie. Tu ne l\'as pas fait. Tu attends toujours.', 'n']; } const m = rcost(rnd(80, 600)); fx({ money: -m }); return [`Les dégâts te coûtent ${fmt(m)}. ${r.first} te regarde payer, la conscience tranquille.`, 'n']; }]
  ] });
ev({ id: 'pet_fugue', title: 'Il s\'est échappé !', keep: true,
  t: (s, c) => { const r = prR(c); return r ? `En pleine promenade, ${r.first} a vu un chat, une biche ou un fantôme, et il est parti en courant. Plus personne au bout de la laisse.` : 'Rien.'; },
  c: [
    ['Courir après lui', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; fx({ health: 2 }); if (chance(.7)) return [`Deux kilomètres de course. Tu retrouves ${r.first} assis devant une boulangerie, comme si de rien n'était.`, 'g']; r.alive = false; r.type = 'gone'; fx({ happy: -12 }); return [`Tu as couru jusqu'à la nuit. ${r.first} n'est jamais revenu.`, 'b']; }],
    ['L\'appeler avec sa friandise préférée', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; if (chance(r.perso === 'glouton' ? .95 : .6)) return [`Il a suffi d'agiter le paquet. ${r.first} revient au galop. L'amour, c'est bien ; les friandises, c'est mieux.`, 'g']; return [`${r.first} t'ignore et disparaît derrière une haie. Il revient le soir même, couvert de boue et très content de lui.`, 'n']; }]
  ] });
ev({ id: 'pet_malade', title: 'Animal malade', keep: true,
  t: (s, c) => { const r = prR(c); return r ? `${r.first} ne mange plus, dort tout le temps et te regarde avec des yeux tristes. Il est malade.` : 'Rien.'; },
  c: [
    [() => yearNow() < 1850 ? 'Appeler le rebouteux' : 'Aller chez le vétérinaire', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; const m = rcost(rnd(100, 900)); fx({ money: -m }); if (chance(.8)) { r.rel = clamp(r.rel + 10); r.hp = 70; return [`${fmt(m)} plus tard, ${r.first} est guéri. Il te remercie en mangeant ta chaussette.`, 'g']; } r.alive = false; fx({ happy: -12 }); return [`Malgré les soins, ${r.first} s'est éteint doucement, la tête sur tes genoux.`, 'b']; }],
    ['Le soigner à la maison', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; if (chance(.5)) return [`Bouillon, couverture et câlins : ${r.first} se remet sur pattes. Ta grand-mère avait raison.`, 'g']; r.alive = false; fx({ happy: -12 }); return [`${r.first} ne s'en est pas remis. Tu t'en voudras longtemps.`, 'b']; }]
  ] });
ev({ id: 'pet_litter', title: 'Une portée !', keep: true,
  t: (s, c) => { const r = prR(c); return r ? `${r.first} a eu ${c.n > 1 ? `${c.n} petits` : 'un petit'}. ${c.n > 1 ? 'Ils sont minuscules, bruyants et adorables.' : 'Il tient à peine debout et il est magnifique.'} Que fais-tu ?` : 'Rien.'; },
  c: [
    ['Les vendre', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; const k = petKind(r), unit = rcost(k === 'cheval' ? rnd(1500, 6000) : rnd(150, 700)), m = unit * c.n; fx({ money: m }); return [`Tu as vendu toute la portée pour ${fmt(m)}. Chaque acheteur a juré de les aimer. Tu as vérifié leurs têtes.`, 'g']; }],
    ['En garder un', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; const b = addRel({ type: 'pet', species: r.species, gender: pick(['M', 'F']), first: petName(), last: '', age: 0, rel: 85 }); petPerso(b); fx({ happy: 8 }); const rest = c.n - 1; if (rest > 0) fx({ money: rcost(rnd(100, 400)) * rest }); return [rest > 0 ? `Tu gardes ${b.first}, le plus maladroit de la portée. Les autres partent dans de bonnes familles.` : `Tu gardes ${b.first}. Il est maladroit, bruyant et parfait.`, 'g']; }],
    ['Les donner à des amis', (s, c) => { fx({ happy: 5 }); return ['Tes amis sont ravis. Tu reçois des photos tous les mois. Tu les gardes toutes.', 'g']; }]
  ] });
ev({ id: 'pet_saisie', title: 'Animal interdit', keep: true,
  t: (s, c) => { const r = prR(c); return r ? `Des agents de la protection animale et la police sonnent chez toi. Quelqu'un a signalé ${r.first}, ton ${r.species.toLowerCase()}. Détenir cet animal est interdit.` : 'Rien.'; },
  c: [
    ['Le leur confier', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; const m = rcost(rnd(1500, 6000)); fx({ money: -m, happy: -8 }); r.alive = false; r.type = 'gone'; return [`${r.first} part dans une réserve. Amende de ${fmt(m)}. Tu reçois une carte postale de la réserve : il a l'air heureux. Plus que toi.`, 'n']; }],
    ['Le cacher dans la salle de bains', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; if (chance(.35)) return [`Les agents n'ont rien trouvé. Ils sont repartis en se demandant pourquoi ta salle de bains rugissait.`, 'g']; r.alive = false; r.type = 'gone'; arrest(rnd(1, 2), 'Arrêté·e pour détention illégale d\'animal sauvage.'); return [`${r.first} a rugi au mauvais moment. Saisie, procès, et une sacrée histoire à raconter.`, 'b']; }]
  ] });
ev({ id: 'pet_attaque', title: 'Coup de griffe', keep: true,
  t: (s, c) => { const r = prR(c); return r ? `${r.first} a grandi. Ce matin, ton ${r.species.toLowerCase()} t'a regardé·e un peu trop longtemps, avec un drôle d'air. Puis il a sauté.`.replace('regardé·e', G('regardé', 'regardée')) : 'Rien.'; },
  c: [
    ['Rester calme et reculer', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; if (chance(.6)) { fx({ happy: -4 }); return [`Tu recules doucement. ${r.first} s'arrête, puis vient se frotter contre toi. Tu as eu la peur de ta vie.`, 'n']; } fx({ health: -rnd(10, 25) }); return [`Une belle griffure et quelques points de suture. ${r.first} avait juste envie de jouer. À sa façon.`, 'b']; }],
    ['Le confier enfin à une réserve', (s, c) => { const r = prR(c); if (!r) return ['Bon.', 'n']; r.alive = false; r.type = 'gone'; fx({ happy: -4 }); return [`Tu as compris le message. ${r.first} vit désormais dans une réserve, avec de l'espace et des congénères. C'est mieux pour tout le monde.`, 'g']; }]
  ] });

/* ---------- Les métiers des animaux ---------- */
JOBS.push(
  J('palefrenier', 'terre', 9000, ['Palefrenier', 'Palefrenière'], { age: 14 }),
  J('fauconnier', 'terre', 12000, ['Fauconnier', 'Fauconnière'], { from: 500, to: 1800, age: 16 }),
  J('jockey', 'terre', 26000, L([['Apprenti jockey', 'Apprentie jockey'], 1], [['Jockey', 'Jockey'], 2], [['Jockey vedette', 'Jockey vedette'], 5]), { from: 1750, age: 16 }),
  J('dompteur', 'crea', 20000, ['Dompteur de fauves', 'Dompteuse de fauves'], { from: 1830, to: 2015, age: 18 }),
  J('dresseur', 'service', 22000, ['Dresseur de chiens', 'Dresseuse de chiens'], { from: 1880, age: 18 }),
  J('soigneur', 'terre', 24000, L([['Soigneur animalier', 'Soigneuse animalière'], 1], [['Responsable des fauves', 'Responsable des fauves'], 1.4]), { from: 1850, age: 18 }),
  J('toiletteur', 'service', 20000, ['Toiletteur canin', 'Toiletteuse canine'], { from: 1950, age: 17 }),
  J('eleveur_canin', 'terre', 28000, ['Éleveur canin', 'Éleveuse canine'], { from: 1870, age: 20 }),
  J('refuge', 'service', 21000, ['Agent de refuge animalier', 'Agente de refuge animalier'], { from: 1900, age: 18 })
);
