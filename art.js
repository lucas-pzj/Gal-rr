/* ===== GALÈRE v3.8 — les arts : peinture, sculpture, musique, théâtre, cinéma, littérature, danse, humour, photographie ===== */
/* p.art = { d, g (genre musical), y0, rep (renommée), tal (talent caché), fans, insp, works: [{ n, y, q, s, t }], prizes: [], ctr: { n, sal, until }, mec: { n, pen }, rank, rome (fin de la Villa Médicis), ret, earned, last } */
const W = (s, pl, g) => ({ s, pl, g });
const ART = {
  peinture: { n: 'Peinture', ic: 'frame', c: '#ff7a2e', from: -40000, age: 8, base: 2500, st: ['smarts'], who: y => y < -3000 ? ['Peintre des grottes', 'Peintre des grottes'] : y < 1400 ? ['Peintre et enlumineur', 'Peintre et enlumineuse'] : ['Peintre', 'Peintre'], work: y => y < -3000 ? W('paroi peinte', 'parois peintes', 'f') : y < 1300 ? W('enluminure', 'enluminures', 'f') : W('tableau', 'tableaux', 'm'), make: y => y < -3000 ? 'Peindre une paroi' : y < 1300 ? 'Enluminer un manuscrit' : 'Peindre un tableau' },
  sculpture: { n: 'Sculpture', ic: 'gem', c: '#c98a4b', from: -40000, age: 12, base: 3000, st: ['smarts', 'ath'], who: () => ['Sculpteur', 'Sculptrice'], work: y => y < -3000 ? W('statuette', 'statuettes', 'f') : W('sculpture', 'sculptures', 'f'), make: y => y < -3000 ? 'Sculpter une statuette en ivoire' : 'Sculpter une œuvre' },
  musique: { n: 'Musique', ic: 'note', c: '#ff2e74', from: -40000, age: 6, base: 3000, st: ['smarts', 'charm'], who: y => artGenre().who, work: y => artGenre().w, make: y => artGenre().mk },
  theatre: { n: 'Théâtre', ic: 'mask', c: '#c77dff', from: -500, age: 10, base: 2500, st: ['looks', 'charm'], who: y => y >= 476 && y < 1550 ? ['Comédien ambulant', 'Comédienne ambulante'] : ['Comédien', 'Comédienne'], work: () => W('pièce', 'pièces', 'f'), make: () => 'Écrire une pièce' },
  cinema: { n: 'Cinéma', ic: 'film', c: '#f6c343', from: 1895, age: 8, base: 9000, st: ['looks', 'charm'], who: () => ['Acteur', 'Actrice'], work: () => W('film', 'films', 'm'), make: () => 'Réaliser un film' },
  lettres: { n: 'Littérature', ic: 'book', c: '#4fa8ff', from: -800, age: 12, lit: 1, base: 2200, st: ['smarts'], who: y => y < 1500 ? ['Poète', 'Poétesse'] : ['Écrivain', 'Écrivaine'], work: y => y < 1450 ? W('poème', 'poèmes', 'm') : W('livre', 'livres', 'm'), make: y => y < 1450 ? 'Composer un poème' : 'Écrire un livre' },
  danse: { n: 'Danse', ic: 'disco', c: '#3fe0a0', from: -40000, age: 6, base: 2000, st: ['ath', 'looks'], who: () => ['Danseur', 'Danseuse'], work: y => y < 1581 ? W('danse', 'danses', 'f') : W('ballet', 'ballets', 'm'), make: y => y < 1581 ? 'Créer une danse' : 'Créer un ballet' },
  humour: { n: 'Humour', ic: 'mask', c: '#ffcc3d', from: -400, age: 12, base: 2500, st: ['charm', 'smarts'], who: y => y < 1550 ? ['Bouffon', 'Bouffonne'] : y < 1960 ? ['Comique', 'Comique'] : ['Humoriste', 'Humoriste'], work: y => y < 1550 ? W('farce', 'farces', 'f') : W('spectacle', 'spectacles', 'm'), make: y => y < 1550 ? 'Inventer une farce' : 'Écrire un spectacle' },
  photo: { n: 'Photographie', ic: 'frame', c: '#a3a9bd', from: 1839, age: 12, base: 2000, st: ['smarts'], who: () => ['Photographe', 'Photographe'], work: () => W('série de photos', 'séries de photos', 'f'), make: () => 'Réaliser une série de photos' }
};
/* Les genres musicaux de chaque époque */
const MG = (id, n, from, to, who, w, mk) => ({ id, n, from, to, who, w, mk });
const MGENRES = [
  MG('rituel', 'Musique rituelle', null, -3001, ['Joueur de flûte en os', 'Joueuse de flûte en os'], W('chant rituel', 'chants rituels', 'm'), 'Composer un chant rituel'),
  MG('lyre', 'Lyre et chant', -3000, 475, ['Joueur de lyre', 'Joueuse de lyre'], W('hymne', 'hymnes', 'm'), 'Composer un hymne'),
  MG('jongleur', 'Chansons de jongleur', 476, 1500, ['Jongleur', 'Jongleuse'], W('chanson', 'chansons', 'f'), 'Composer une chanson'),
  MG('troubadour', 'Chant courtois', 1100, 1400, ['Troubadour', 'Trobairitz'], W('chanson courtoise', 'chansons courtoises', 'f'), 'Composer une chanson courtoise'),
  MG('luth', 'Luth et madrigaux', 1450, 1650, ['Luthiste', 'Luthiste'], W('madrigal', 'madrigaux', 'm'), 'Composer un madrigal'),
  MG('opera', 'Opéra', 1600, null, ['Compositeur', 'Compositrice'], W('opéra', 'opéras', 'm'), 'Composer un opéra'),
  MG('classique', 'Musique classique', 1700, null, ['Compositeur', 'Compositrice'], W('symphonie', 'symphonies', 'f'), 'Composer une symphonie'),
  MG('virtuose', 'Piano virtuose', 1800, null, ['Pianiste virtuose', 'Pianiste virtuose'], W('concerto', 'concertos', 'm'), 'Composer un concerto'),
  MG('cafconc', 'Café-concert', 1850, 1914, ['Chanteur de café-concert', 'Chanteuse de café-concert'], W('chanson', 'chansons', 'f'), 'Écrire une chanson'),
  MG('realiste', 'Chanson réaliste', 1895, 1960, ['Chanteur réaliste', 'Chanteuse réaliste'], W('chanson', 'chansons', 'f'), 'Écrire une chanson'),
  MG('jazz', 'Jazz', 1917, null, ['Jazzman', 'Jazzwoman'], W('disque', 'disques', 'm'), 'Enregistrer un disque'),
  MG('chanson', 'Chanson française', 1940, null, ['Auteur-compositeur', 'Autrice-compositrice'], W('album', 'albums', 'm'), 'Enregistrer un album'),
  MG('yeye', 'Yéyé', 1959, 1972, ['Chanteur yéyé', 'Chanteuse yéyé'], W('45 tours', '45 tours', 'm'), 'Enregistrer un 45 tours'),
  MG('rock', 'Rock', 1955, null, ['Rockeur', 'Rockeuse'], W('album', 'albums', 'm'), 'Enregistrer un album'),
  MG('punk', 'Punk', 1976, 1995, ['Punk', 'Punk'], W('album', 'albums', 'm'), 'Enregistrer un album'),
  MG('rap', 'Rap', 1984, null, ['Rappeur', 'Rappeuse'], W('album', 'albums', 'm'), 'Enregistrer un album'),
  MG('electro', 'Électro', 1990, null, ['DJ producteur', 'DJ productrice'], W('EP', 'EP', 'm'), 'Produire un EP'),
  MG('pop', 'Pop', 1980, null, ['Pop star', 'Pop star'], W('album', 'albums', 'm'), 'Enregistrer un album'),
  MG('holo', 'Pop holographique', 2050, null, ['Idole holographique', 'Idole holographique'], W('album', 'albums', 'm'), 'Enregistrer un album')
];
const artGenre = (p = S.p) => MGENRES.find(g => g.id === (p.art && p.art.g)) || MGENRES[0];
const CLASSIC = ['opera', 'classique', 'virtuose'];
const LIVE = ['theatre', 'musique', 'danse', 'humour'];
const artSk = (p = S.p) => p.skills['art_' + p.art.d] || 0;
const artD = () => ART[S.p.art.d];
const artWork = (y = yearNow()) => artD().work(y);
const artRankN = rep => rep < 15 ? ['débutant', 'débutante'] : rep < 35 ? ['qui monte', 'qui monte'] : rep < 55 ? ['reconnu', 'reconnue'] : rep < 75 ? ['célèbre', 'célèbre'] : rep < 90 ? ['star', 'star'] : ['de légende', 'de légende'];
function artTitle(p = S.p) { const a = p.art, y = yearNow(), w = gt(ART[a.d].who(y)); if (a.ret) return `${w} ${G('retraité', 'retraitée')}`; if (a.rank && a.rankN) return a.rankN; return `${w} ${gt(artRankN(a.rep))}`; }
const fansW = (y = yearNow()) => y < 1950 ? 'admirateurs' : y < 2008 ? 'fans' : 'abonnés';
const fmtN = n => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.', ',').replace(',0', '')} million${n >= 2e6 ? 's' : ''}` : n >= 1000 ? `${Math.round(n / 100) / 10}`.replace('.', ',') + ' k' : String(Math.round(n));
/* ---------- Les titres des œuvres ---------- */
const AW = { m: ['cochon', 'facteur', 'misanthrope', 'menteur', 'bourgeois', 'chat', 'cosmonaute', 'notaire', 'vampire', 'boulanger', 'printemps', 'silence'], pl: ['chiens', 'précieuses', 'bourgeois', 'zombies', 'dentistes', 'cousins', 'fantômes', 'sardines', 'voisins', 'mouettes'], f: ['pluie', 'nuit', 'colère', 'liberté', 'mélancolie', 'baguette', 'vengeance', 'tempête'], obj: ['pommes', 'poisson', 'violon', 'chapeau', 'crâne', 'citron', 'perroquet', 'cafetière', 'chaussettes'], qui: ['ma mère', 'un inconnu', 'la marquise', 'mon chien', 'un banquier', 'ma voisine', 'mon ex', 'un fantôme'] };
const AT = {
  peinture: ['Nature morte aux {obj}', 'Portrait de {qui}', '{V} au crépuscule', 'La Femme au {m}', 'Le Déjeuner des {pl}', 'Composition n° {n}', 'Autoportrait en {m}', 'Sans titre ({n})', 'La {f} sur {V}', 'Le Radeau des {pl}'],
  sculpture: ['Le {m} pensif', 'Vénus au {m}', 'Le Baiser des {pl}', 'Buste de {qui}', 'L\'Homme qui marche (encore)', 'La {f} en bronze', 'Monument aux {pl}', 'Sans titre n° {n}'],
  musique: ['{F} sous la pluie', 'Ma {f}', 'Le Slow du {m}', '{P} forever', 'Chanson pour {qui}', 'Plus jamais de {f}', 'Danse avec les {pl}', 'L\'Hymne des {pl}', 'Requiem pour un {m}'],
  rap: ['{L} Gang', 'Zone {n}', 'Bendo de {V}', 'Pas de sentiments', 'Dans ma {f}', 'Mode {m}', 'Validé par les {pl}'],
  theatre: ['Le {m} imaginaire', '{P} ou la {f}', 'Les {pl} savantes', 'Le {m} de {V}', 'En attendant les {pl}', 'Huis clos chez les {pl}', 'La Cantatrice {f}'],
  cinema: ['Les {pl} contre-attaquent', 'La Nuit des {pl}', 'Un {m} à {V}', 'Le Retour du {m}', '{P} et moi', 'Mortel {m} {n}', 'Les {pl} de {V}', 'Le Grand {m}'],
  lettres: ['Le {m} de {V}', 'Mémoires d\'un {m}', 'À la recherche du {m} perdu', 'Les {pl} de {L}', '{P} et le {m}', 'L\'Été des {pl}', 'Le Rouge et le {m}'],
  poeme: ['Ballade des {pl}', 'Complainte du {m}', 'Ode à {qui}', 'Le Lai du {m}', 'Chanson de {P}'],
  danse: ['Le Lac des {pl}', 'La Belle au {m} dormant', 'Le Sacre du {m}', 'Giselle et les {pl}', 'Casse-{m}', 'Boléro pour {qui}'],
  humour: ['{P} s\'énerve', '{P} en vrai', 'Tout le monde déteste {P}', '{P} a {n} ans', 'Même pas peur des {pl}', 'La Farce du {m}'],
  photo: ['{V}, {Y}', 'Visages de {V}', 'Les {pl} de la nuit', 'Instants de {f}', 'Gens de {V}'],
  pre: ['Grand taureau noir', 'Mains négatives', 'Chevaux au galop', 'Bison blessé', 'Le Mammouth qui rit', 'Danse du feu', 'Vénus aux grosses joues', 'Chant du lever de soleil', 'Lion des cavernes']
};
function artTitleGen() {
  const p = S.p, a = p.art, y = yearNow();
  let L = y < -3000 ? AT.pre : a.d === 'lettres' && y < 1450 ? AT.poeme : a.d === 'musique' && a.g === 'rap' ? AT.rap : AT[a.d] || AT.peinture;
  const used = new Set(a.works.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(L).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{F\}/g, () => cap1(pick(AW.f))).replace(/\{obj\}/g, () => pick(AW.obj)).replace(/\{qui\}/g, () => pick(AW.qui))
      .replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, '')).replace(/\{P\}/g, p.first).replace(/\{L\}/g, p.last.replace(/^(von|de|du|des|d') /i, '')).replace(/\{n\}/g, () => rnd(2, 99)).replace(/\{Y\}/g, y);
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ').replace(/\bau ([aeiouéè])/g, 'à l\'$1');
    if (!used.has(t)) return t;
  }
  return `${cap1(artWork().s)} n° ${a.works.length + 1}`;
}

/* ---------- Se lancer ---------- */
function artOpen(d, y = yearNow()) { const D = ART[d]; return y >= D.from; }
function artStartMenu() {
  const p = S.p, y = yearNow();
  return Object.entries(ART).filter(([d]) => artOpen(d) && d !== 'musique' && d !== 'cinema' && d !== 'peinture' && d !== 'sculpture' && d !== 'theatre' && d !== 'danse' && d !== 'lettres' && d !== 'humour' && d !== 'photo').map(([d, D]) => {
    const why = p.age < D.age ? `Dès ${D.age} ans` : D.lit && !p.lit ? 'Il faut savoir lire et écrire' : '';
    return { n: D.n, d: why || artBlurb(d), ic: D.ic, c: D.c, dis: !!why, menu: d === 'musique' ? () => MGENRES.filter(g => avail(g)).map(g => ({ n: g.n, d: gt(g.who), run: () => artStart(d, g.id) })) : null, run: d === 'musique' ? null : () => artStart(d) };
  });
}
function artBlurb(d, y = yearNow()) {
  return ({ peinture: y < -3000 ? 'Ocre, charbon et parois de grottes' : y < 1500 ? 'Enluminures, retables et fresques d\'église' : y < 1850 ? 'Portraits, mécènes et Salon de l\'Académie' : y < 1950 ? 'Avant-garde, ateliers et vie de bohème' : 'Galeries, cotes délirantes et art contemporain',
    sculpture: y < -3000 ? 'Vénus en ivoire et bisons en argile' : y < 1500 ? 'Statues de temples et de cathédrales' : 'Marbre, bronze, et un peu de scandale',
    musique: 'Choisis ton genre, de la flûte en os au rap',
    theatre: y < 476 ? 'Tragédies, comédies et masques' : y < 1550 ? 'Mystères sur les parvis et farces de foire' : y < 1880 ? 'Troupes, cour du roi et Comédie-Française' : 'Planches, rappels et trous de mémoire',
    cinema: y < 1930 ? 'Le muet, les studios et les pellicules qui brûlent' : 'Castings, tournages, festivals et tapis rouge',
    lettres: y < 1450 ? 'Poèmes, ballades et chansons de geste' : y < 1900 ? 'Romans, censure et salons littéraires' : 'Manuscrits, éditeurs, prix littéraires',
    danse: y < 1581 ? 'Danses de fête et danses de cour' : y < 1900 ? 'Ballet de cour, Opéra et petits rats' : 'Ballets, compagnies et battles',
    humour: y < 1550 ? 'Bouffon du seigneur, farces et grimaces' : y < 1960 ? 'Cabaret, music-hall et gags' : 'Stand-up, plateaux télé et tournées',
    photo: y < 1900 ? 'Plaques de verre et poses interminables' : 'Reportages, expositions et grands photographes' })[d];
}
function artStart(d, g) {
  const p = S.p, D = ART[d], y = yearNow();
  if (p.art && !p.art.ret) return ['Tu as déjà une carrière artistique.', 'x'];
  const sk = 'art_' + d;
  if (!p.skills[sk]) p.skills[sk] = clamp(rnd(5, 15) + (d === 'musique' ? (p.skills.music || 0) * .6 : 0));
  const tal = clamp(rnd(15, 85) + D.st.reduce((t, k) => t + ((k === 'ath' ? p.ath : k === 'charm' ? hid('charm') : p.st[k]) - 50) / 6, 0));
  p.art = { d, g: g || null, y0: y, rep: 0, tal, fans: 0, insp: 70, works: [], prizes: [], ctr: null, mec: null, rank: 0, rankN: null, rome: 0, ret: 0, earned: 0, last: null };
  fx({ happy: 6 });
  const w = gt(D.who(y));
  const gn = g ? artGenre().n.toLowerCase() : '', showG = g && !w.toLowerCase().includes(gn.slice(0, 4));
  return [`Te voilà ${lc1(w)}${showG ? ` (${gn})` : ''}. ${pick(y < -3000 ? ['Le chef du clan grogne : peindre ou chanter, ça ne nourrit personne.', 'Les anciens trouvent que tu ferais mieux de chasser.'] : y < 1800 ? ['Ta famille pense que c\'est une phase.', 'Ton père soupire : « Un saltimbanque dans la famille… »', 'Ta mère prie pour toi.'] : ['Ta famille pense que c\'est une phase.', 'Ton père demande si c\'est un vrai métier.', 'Ta mère a déjà prévenu toute la famille que tu seras célèbre.'])}`, 'big'];
}

/* ---------- Pratiquer, créer, montrer ---------- */
function artPractice() {
  const p = S.p, a = p.art, sk = 'art_' + a.d;
  if (lim('art_prac', 3)) return ['Tes doigts, ta voix ou tes pieds demandent grâce. Repos.', 'x'];
  const g = Math.max(1, Math.round(rnd(2, 6) * (p.age < 25 ? 1.3 : p.age > 50 ? .6 : 1) * (.5 + a.tal / 125) * (1 - p.skills[sk] / 125)));
  p.skills[sk] = clamp(p.skills[sk] + g); fx({ happy: rnd(-1, 2) });
  const y = yearNow(), d = a.d;
  const L = { peinture: ['Tu as peint la même pomme trois cents fois. La trois-centième est presque ronde.', 'Des heures à copier les maîtres. Tu commences à comprendre la lumière.'], sculpture: ['Tu as raté quatre blocs de pierre. Le cinquième a une forme.', 'Tes mains sont couvertes d\'ampoules, mais ton drapé ressemble enfin à un drapé.'], musique: ['Gammes, gammes et re-gammes. Tes voisins connaissent tout ton répertoire.', 'Tu as travaillé ton chant jusqu\'à l\'extinction de voix.'], theatre: ['Tu as appris trois rôles par cœur, et tu les récites sous la douche.', 'Exercices de diction : « Les chaussettes de l\'archiduchesse… » Cent fois.'], cinema: ['Tu as répété devant ton miroir. Ton miroir est ému.', 'Cours d\'art dramatique : tu as pleuré sur commande. Et pour de vrai après.'], lettres: ['Tu as écrit dix pages. Tu en as gardé une ligne.', 'Tu as lu tous les classiques. Tu les trouves un peu longs.'], danse: [y < 1600 ? 'Pas de bourrée, pas de basse danse : tu ne marches plus, tu danses.' : 'Barre, pointes, grands écarts : tes pieds saignent, ton jeté vole.', 'Huit heures de répétition. Ton corps proteste, ton cœur danse.'], humour: ['Tu as testé tes blagues sur ta famille. Ta grand-mère a ri, une fois.', 'Tu as réécrit ta chute vingt fois. Elle est enfin drôle.'], photo: ['Tu as raté cent photos. La cent-unième est nette.', 'Tu as passé la nuit dans ta chambre noire. Tu as les doigts qui sentent le révélateur.'] }[d];
  return [`${pick(L)} (technique +${g})`, 'g'];
}
const TIER = ['Un four', 'Accueil mitigé', 'Un succès', 'Un triomphe', 'Un chef-d\'œuvre'];
function artCreate(kind) {
  const p = S.p, a = p.art, D = artD(), y = yearNow();
  const n = kind === 'role' ? 2 : a.d === 'cinema' || a.d === 'lettres' || a.d === 'humour' ? 1 : a.d === 'musique' && y >= 1900 ? 1 : 2;
  if (lim('art_make' + (kind || ''), n)) return [`Tu as déjà assez créé cette année. L'inspiration, ça se ménage.`, 'x'];
  if (kind === 'real') { const c = Math.round(D.base * 6 * artPay()); if (a.rep < 30) return ['Aucun producteur ne te confie un film : il te faut plus de renommée (30).', 'x']; if (p.money < c * .3) return [`Il te faut au moins ${fmt(Math.round(c * .3))} pour monter le film.`, 'x']; fx({ money: -Math.round(c * .3) }); }
  const sk = artSk(), q = clamp(sk * .5 + a.tal * .35 + a.insp * .15 + rnd(-15, 15) + luck() * 10);
  a.insp = clamp(a.insp - rnd(15, 30));
  return artShow(artTitleGen(), q, kind);
}
/* Le public, la critique, la caisse */
function artShow(title, q, kind) {
  const p = S.p, a = p.art, y = yearNow(), D = artD();
  const s = clamp(q * .55 + a.rep * .2 + rnd(-25, 22) + (a.ctr ? 5 : 0) + (a.mec ? 3 : 0) + (p.fame || 0) / 25);
  const t = s < 25 ? 0 : s < 45 ? 1 : s < 65 ? 2 : s < 85 ? 3 : 4;
  const w = { n: title, y, q, s, t, k: kind || null };
  a.works.push(w); if (a.works.length > 60) a.works.splice(0, 1);
  const dr = [-4, 0, 3, 6, 10][t] * (1 - a.rep / 115) + (t === 0 && a.rep > 60 ? -2 : 0);
  a.rep = clamp(a.rep + dr);
  const gain = Math.round(D.base * artPay() * [.15, .6, 1, 2, 4][t] * Math.pow((a.rep + 10) / 30, 2.2) * (kind === 'role' ? .7 : 1) / 10) * 10;
  a.fans = Math.round(a.fans * (t === 0 ? .92 : 1) + [0, 1, 4, 12, 30][t] * Math.pow(10, 1 + a.rep / 25) * (y < 1800 ? .05 : y < 1950 ? .3 : 1));
  if (gain > 0) { fx({ money: gain, happy: [-6, 0, 5, 10, 15][t] }); a.earned += gain; } else fx({ happy: -6 });
  a.last = y; p.fame = clamp((p.fame || 0) + [0, 0, 1, 3, 5][t]);
  const wk = artWork(y), art_ = wk.g === 'f' ? 'Ta' : 'Ton', what = kind === 'role' ? `${a.d === 'theatre' ? 'La pièce' : 'Le film'} « ${title} », où tu tiens ${pick(['le premier rôle', 'un second rôle remarqué', 'le rôle du méchant'])}` : `${art_} ${wk.s} « ${title} »`;
  return [`${what} : ${TIER[t].toLowerCase()}. ${artReview(t, kind)} ${gain ? `Tu y gagnes ${fmt(gain)}.` : ''}`, ['b', 'n', 'g', 'big', 'big'][t]];
}
const artPay = () => polPay();
function artReview(t, kind) {
  const y = yearNow(), d = S.p.art.d;
  if (y < -3000) return pick([['Le clan regarde, ne dit rien, et retourne manger.', 'Un enfant dit que ça ressemble à une chèvre malade.'], ['Le clan hoche la tête. Le chef a fait « hmm ».', 'Quelques-uns reviennent voir le lendemain.'], ['Le clan est impressionné. On t\'offre la meilleure part du mammouth.'], ['Les clans voisins viennent de loin pour voir ça.'], ['Le chaman dit que les esprits eux-mêmes sont venus regarder. On parlera de toi pendant des générations.']][t]);
  const crit = y < 1750 ? 'Les connaisseurs' : y < 1950 ? 'La critique' : y < 2010 ? 'Les critiques' : 'Internet';
  const bad = y < 1750 ? 'Les connaisseurs ricanent.' : y < 1950 ? 'La critique te descend en flammes.' : y < 2010 ? 'Les critiques te descendent en flammes.' : 'Internet te démolit à coups de mèmes.';
  const mid = y < 1750 ? 'Les connaisseurs hésitent.' : y < 1950 ? 'La critique hésite.' : y < 2010 ? 'Les critiques hésitent.' : 'Internet hésite entre le génie et le malaise.';
  return pick([[bad, 'Le public est parti avant la fin. Ceux qui sont restés dormaient.', 'Même ta mère a trouvé ça « particulier ».'],
    ['Quelques bonnes idées, beaucoup de longueurs.', `${mid} Toi aussi, un peu.`, 'Ça plaît à un petit cercle d\'initiés.'],
    ['Le public adore, la critique suit.', 'On en parle dans les salons, puis dans la rue.', 'Les ventes sont bonnes et ton banquier sourit.'],
    ['Triomphe ! On fait la queue pour en profiter.', 'La critique s\'emballe : « Le talent de sa génération ».', 'Tout le monde en parle, même ceux qui n\'y connaissent rien.'],
    ['Un chef-d\'œuvre. On l\'étudiera encore dans deux cents ans.', 'Le choc artistique de l\'année. Certains pleurent, d\'autres crient au génie.', 'Une œuvre immense. Tes rivaux arrêtent le métier par dépit.']][t]);
}
function artLive() {
  const p = S.p, a = p.art, y = yearNow(), D = artD();
  if (lim('art_live', 2)) return ['Tu as assez tourné cette année. Ta voix et tes valises sont fatiguées.', 'x'];
  const v = artVenue(), s = clamp(artSk() * .5 + a.rep * .3 + a.tal * .2 + rnd(-20, 20));
  const g = Math.round(D.base * .5 * artPay() * Math.pow((a.rep + 10) / 30, 2) * (s / 50) / 10) * 10;
  a.fans = Math.round(a.fans + (s > 50 ? (s - 40) * Math.pow(10, a.rep / 30) * (y < 1950 ? .2 : 1) : 0));
  if (s < 30) { a.rep = clamp(a.rep - 2); fx({ happy: -5, money: Math.round(g / 3) }); return [`${cap1(v)} : ${pick(['salle à moitié vide', 'tu as un trou de mémoire', 'le public te jette des tomates', 'un ivrogne t\'interrompt toute la soirée'])}. Recette : ${fmt(Math.round(g / 3))}.`, 'b']; }
  a.rep = clamp(a.rep + (s > 75 ? 2 : s > 55 ? 1 : 0)); fx({ happy: 6, money: g }); a.earned += g;
  return [`${cap1(v)} : ${s > 80 ? pick(['rappels interminables, le public ne veut plus te laisser partir', 'standing ovation, des inconnus pleurent dans les premiers rangs']) : pick(['belle soirée, le public est conquis', 'ambiance du tonnerre'])}. Cachet : ${fmt(g)}.`, 'g'];
}
function artVenue(p = S.p) {
  const a = p.art, y = yearNow(), r = a.rep, fr = p.country === 'FR', d = a.d;
  if (y < -3000) return r < 50 ? 'autour du feu du clan' : 'devant tous les clans de la vallée réunis';
  if (y < 476) return r < 40 ? 'sur la place du marché' : r < 70 ? 'au théâtre de la cité' : 'devant le gouverneur et toute la ville';
  if (y < 1600) return r < 35 ? 'dans une taverne' : r < 65 ? 'au château du seigneur' : 'à la cour du roi';
  if (y < 1850) return r < 35 ? 'dans un salon bourgeois' : r < 65 ? (d === 'musique' || d === 'danse' ? 'à l\'Opéra' : 'dans un grand théâtre') : 'devant le roi et toute la cour';
  if (y < 1950) return r < 35 ? (d === 'humour' ? 'dans un cabaret' : 'dans un café-concert') : r < 65 ? (fr && y >= 1893 ? 'à l\'Olympia' : 'dans un grand music-hall') : (fr ? 'à l\'Opéra Garnier' : 'dans la plus grande salle du pays');
  if (y < 1984) return r < 30 ? 'dans un bar' : r < 60 ? (fr ? 'à l\'Olympia' : 'dans une grande salle') : (fr ? 'au Palais des sports' : 'dans un stade');
  return r < 30 ? 'dans un bar' : r < 50 ? (fr ? 'à La Cigale' : 'dans une salle moyenne') : r < 75 ? (fr ? 'au Zénith' : 'dans une grande salle') : r < 90 ? (fr ? 'à Bercy' : 'dans une immense arène') : (fr && y >= 1998 ? 'au Stade de France' : 'dans un stade plein à craquer');
}
function artExpo() {
  const p = S.p, a = p.art, y = yearNow(), fr = p.country === 'FR';
  if (lim('art_expo', 1)) return ['Une exposition par an, il faut le temps de produire.', 'x'];
  if (!a.works.length) return ['Il faut d\'abord des œuvres à montrer.', 'x'];
  const where = y < -3000 ? (a.rep < 50 ? 'dans la grotte du clan' : 'dans la grande grotte où se réunissent les clans') : y < 476 ? (a.rep < 50 ? 'dans un temple' : 'sur le forum') : y < 1500 ? (a.rep < 50 ? 'dans l\'église du village' : 'dans la cathédrale') : y < 1667 ? 'chez un riche amateur' : fr && y < 1880 ? (a.rep < 30 ? 'dans une petite galerie' : 'au Salon de l\'Académie') : y < 1950 ? (a.rep < 40 ? 'dans une galerie de Montmartre' : 'dans une grande galerie') : fr && y >= 1977 && a.rep >= 75 ? 'au Centre Pompidou' : a.rep >= 85 ? 'dans un grand musée' : 'dans une galerie du Marais';
  const best = a.works.slice(-6).reduce((m, w) => Math.max(m, w.q), 0), s = clamp(best * .5 + a.rep * .3 + rnd(-20, 25));
  if (fr && y >= 1667 && y < 1880 && a.rep >= 30 && s < 40 && chance(.5)) { a.flagRef = 1; fx({ happy: -8 }); return ['Le jury du Salon refuse tes œuvres. « Trop audacieux », « pas assez fini ». Tu fulmines dans les cafés.', 'b']; }
  const g = Math.round(artD().base * artPay() * (s / 40) * Math.pow((a.rep + 10) / 30, 2) / 10) * 10;
  a.rep = clamp(a.rep + (s > 65 ? 3 : s > 45 ? 1 : -1)); fx({ money: g, happy: s > 50 ? 6 : 0 }); a.earned += g;
  return [`Exposition ${where} : ${s > 70 ? (y < 1630 ? 'une foule émerveillée, et tout est vendu' : 'foule, critiques élogieuses et toutes tes œuvres vendues') : s > 45 ? (y < 1630 ? 'quelques acheteurs et beaucoup de compliments' : 'de bonnes ventes et quelques articles') : 'quelques visiteurs, surtout tes amis'}. ${y < -3000 ? 'Échanges' : 'Ventes'} : ${fmt(g)}.`, s > 45 ? 'g' : 'n'];
}
function artCasting() {
  const p = S.p, a = p.art;
  if (lim('art_cast', 3)) return ['Tu as déjà passé assez de castings cette année.', 'x'];
  const c = (artSk() * .4 + p.st.looks * .3 + hid('charm') * .2 + a.rep * .3) / 100 + luck() * .2 - .25;
  if (!chance(Math.max(.08, Math.min(.85, c)))) { fx({ happy: -3 }); return [pick(['« On vous rappellera. » Personne ne t\'a rappelé.', 'Recalé. Trop grand, trop petit, trop toi.', 'Le réalisateur a pris son neveu.']), 'b']; }
  const q = clamp(artSk() * .5 + a.tal * .3 + rnd(-10, 25) + luck() * 10);
  return artShow(artTitleGen(), q, 'role');
}
/* Mécènes, contrats et institutions */
function artPatron() {
  const p = S.p, a = p.art, y = yearNow();
  if (lim('art_mec', 1)) return ['Tes lettres aux puissants restent sans réponse cette année.', 'x'];
  if (a.mec) return [`Tu as déjà un mécène : ${a.mec.n}.`, 'x'];
  if (!chance(.2 + a.rep / 150 + (hid('charm') - 50) / 200)) return ['Les grands seigneurs ont d\'autres protégés. Tu repasseras.', 'b'];
  const n = y < 476 ? pick(['un riche sénateur', 'un affranchi millionnaire', 'le gouverneur de la province']) : y < 1500 ? pick(['le duc', 'un évêque', 'le comte du pays']) : y < 1789 ? pick(['un prince du sang', 'une duchesse', 'un fermier général', 'le cardinal']) : y < 1900 ? pick(['un banquier', 'une riche veuve américaine', 'un industriel du textile']) : pick(['une fondation privée', 'un milliardaire du luxe', 'un collectionneur excentrique']);
  a.mec = { n, pen: Math.round(artD().base * 1.2 * artPay() * (1 + a.rep / 30) / 10) * 10 };
  return [`${cap1(n)} devient ton mécène : une pension de ${fmt(a.mec.pen)} par an, contre quelques œuvres à sa gloire et ta présence à ses dîners.`, 'big'];
}
function artContract() {
  const p = S.p, a = p.art, y = yearNow(), d = a.d;
  if (lim('art_ctr', 1)) return ['Ton agent a déjà fait le tour des bureaux cette année.', 'x'];
  if (a.ctr) return [`Tu es déjà sous contrat avec ${a.ctr.n}.`, 'x'];
  if (a.rep < 20) return ['Personne ne veut signer un inconnu. Il te faut un peu de renommée (20).', 'x'];
  if (!chance(.25 + a.rep / 120)) return ['Ils ont écouté, regardé, lu. Ils ont dit non.', 'b'];
  const n = { musique: y < 1950 ? 'une maison de disques' : pick(['une major du disque', 'un label indépendant']), cinema: pick(['un grand studio', 'une société de production']), theatre: 'une grande troupe', lettres: 'une grande maison d\'édition', peinture: 'une galerie réputée', sculpture: 'une galerie réputée', danse: 'une grande compagnie', humour: 'une société de production', photo: 'une agence photo' }[d];
  a.ctr = { n, sal: Math.round(artD().base * 1.5 * artPay() * Math.pow((a.rep + 10) / 30, 1.6) / 10) * 10, until: y + rnd(2, 4) };
  return [`Tu signes avec ${n} : ${fmt(a.ctr.sal)} par an pendant ${a.ctr.until - y} ans, plus des droits sur tes succès.`, 'big'];
}
function artRome() {
  const p = S.p, a = p.art, y = yearNow();
  if (lim('art_rome', 1)) return ['Le concours n\'a lieu qu\'une fois par an.', 'x'];
  if (p.age > 30) return ['Le Prix de Rome est réservé aux artistes de moins de 30 ans.', 'x'];
  const c = (artSk() - 45) / 60 + a.tal / 300 + luck() * .15;
  if (!chance(Math.max(.03, Math.min(.6, c)))) { fx({ happy: -5 }); return [pick(['Tu termines en loge, épuisé, et le jury te classe dans les derniers.', 'Second prix. Personne ne se souvient des seconds prix.', 'Le jury préfère un candidat plus académique. Tu claques la porte.']).replace('épuisé', G('épuisé', 'épuisée')), 'b']; }
  a.rome = y + (a.d === 'musique' ? 3 : 4); a.rep = clamp(a.rep + 15); a.prizes.push(`Prix de Rome ${y}`); p.fame = clamp((p.fame || 0) + 8); fx({ happy: 20 });
  return [`Premier grand Prix de Rome ! Tu pars ${a.d === 'musique' ? 'trois' : 'quatre'} ans à la Villa Médicis, à Rome, aux frais de l'État : jardins, fresques et pâtes al dente.${p.gender === 'F' ? ' Une femme lauréate : la presse en parle autant que de ton œuvre.' : ''}`, 'big'];
}
const AR_RANKS = { danse: ['Élève de l\'école de danse (petit rat)', 'Quadrille', 'Coryphée', 'Sujet', G => G('Premier danseur', 'Première danseuse'), G => G('Danseur étoile', 'Danseuse étoile')], theatre: [G => G('Pensionnaire de la Comédie-Française', 'Pensionnaire de la Comédie-Française'), G => G('Sociétaire de la Comédie-Française', 'Sociétaire de la Comédie-Française'), G => G('Doyen de la Comédie-Française', 'Doyenne de la Comédie-Française')] };
const AR_NEED = { danse: [0, 40, 55, 66, 78, 88], theatre: [55, 68, 80] };
function artRankUp() {
  const p = S.p, a = p.art, y = yearNow(), R = AR_RANKS[a.d], N = AR_NEED[a.d];
  if (lim('art_rank', 1)) return ['Le prochain concours a lieu l\'an prochain.', 'x'];
  const next = a.rank; if (next >= R.length) return ['Tu es déjà au sommet.', 'x'];
  const sk = artSk();
  if (a.d === 'danse' && next === 0 && p.age > 13) return ['L\'école de danse de l\'Opéra prend les élèves entre 8 et 13 ans. Trop tard pour toi.', 'x'];
  if (sk < N[next] - 5 || !chance(.35 + (sk - N[next]) / 40 + luck() * .2)) { fx({ happy: -4 }); return [a.d === 'danse' ? pick(['Une chute pendant ta variation. Le jury ne lève même pas les yeux.', 'Tu es classé dans la moyenne. La moyenne, à l\'Opéra, c\'est l\'échec.']).replace('classé', G('classé', 'classée')) : `L'administrateur de la Comédie-Française t'a ${G('écouté', 'écoutée')} poliment. C'est non, cette année.`, 'b']; }
  a.rank = next + 1; const r = R[next]; a.rankN = typeof r === 'function' ? r(G) : r; a.rep = clamp(a.rep + 6 + next * 2); fx({ happy: 12 });
  a.ctr = { n: a.d === 'danse' ? 'l\'Opéra de Paris' : 'la Comédie-Française', sal: Math.round(artD().base * (1 + next) * artPay() / 10) * 10, until: y + 50 };
  return [`Te voilà : ${lc1(a.rankN)}. ${a.d === 'danse' ? (a.rank >= 6 ? 'Le directeur te nomme étoile sur scène, après le spectacle. La salle se lève.' : 'Un échelon de plus dans la hiérarchie la plus stricte du monde.') : (a.rank >= 2 ? 'Tu deviens copropriétaire de la maison de Molière.' : 'Tu entres dans la maison de Molière. Tu salues son fauteuil en passant.')}`, 'big'];
}
function artBoheme() {
  const p = S.p, a = p.art, y = yearNow();
  if (lim('art_boh', 1)) return ['Ton foie te supplie de faire une pause bohème.', 'x'];
  a.insp = clamp(a.insp + rnd(20, 40)); fx({ happy: rnd(4, 8), health: -rnd(2, 6) });
  if (chance(.5)) vBump(y >= 1840 && y < 1916 && chance(.3) ? pick(['opiace', 'cannabis']) : y >= 1960 && chance(.25) ? 'cannabis' : 'alcool', rnd(5, 10));
  return [pick(y < 1500 ? ['Une nuit de fête à la taverne avec des jongleurs et des étudiants : tu as composé trois chansons et perdu ton manteau.'] : y < 1830 ? ['Une nuit dans les cabarets avec des poètes fauchés : tu rentres à l\'aube, plein d\'idées et sans un sou.'] : y < 1920 ? ['Absinthe, débats enflammés et modèles qui posent pour rien : une nuit de bohème à Montmartre. Tu as la tête pleine d\'idées et vide d\'autre chose.'] : y < 1960 ? ['Une nuit dans les caves de Saint-Germain-des-Prés à refaire le monde en écoutant du jazz.'] : y < 2000 ? ['Une nuit blanche en studio, des musiciens partout, des idées folles. Tu as dormi sur un ampli.'] : ['Une nuit dans un squat d\'artistes, des idées géniales et une gueule de bois géniale aussi.']) + ' (inspiration +)', 'g'];
}
function artNetwork() {
  const p = S.p, a = p.art, y = yearNow();
  if (lim('art_net', 1)) return ['Tu as serré assez de mains et bu assez de mauvais vin cette année.', 'x'];
  a.rep = clamp(a.rep + rnd(0, 2)); a.fans += rnd(5, 40) * (y < 1900 ? 1 : 10);
  if (chance(.25)) { const P = pick(y < 1700 ? ['un poète de la cour', 'un riche marchand amateur d\'art'] : y < 1900 ? ['un critique influent', 'un éditeur', 'une salonnière célèbre'] : y < 1990 ? ['un producteur', 'un critique influent', 'un directeur de festival'] : ['un influenceur culturel', 'un producteur', 'une directrice de festival']); a.rep = clamp(a.rep + 4); return [`Tu sympathises avec ${P}, qui parle de toi partout. Ça aide.`, 'g']; }
  return [pick(y < 1900 ? ['Un salon littéraire, des discussions jusqu\'à minuit : tu te fais quelques amis utiles.'] : ['Vernissages, avant-premières, soirées : tu serres beaucoup de mains et tu mémorises zéro prénom.']), 'n'];
}
function artRetire() {
  const a = S.p.art; a.ret = 1; a.ctr = null;
  return [pick(['Tu raccroches. Tu donnes une dernière interview où tu dis que « l\'art, c\'est fini pour toi ». Personne n\'y croit.', 'Tu prends ta retraite. Ton matériel prend la poussière, tes souvenirs non.']), 'n'];
}
function artComeback() {
  const a = S.p.art; a.ret = 0; a.insp = 80; a.rep = clamp(a.rep * .8);
  return ['Grand retour ! Tu annonces ton come-back en conférence de presse. Les fans de la première heure pleurent, les autres demandent qui tu es.', 'big'];
}
function artActions() {
  const p = S.p, a = p.art, y = yearNow(), d = a.d, L = [], fr = p.country === 'FR';
  if (a.ret) return [{ n: 'Faire ton grand retour', d: 'Les come-backs, ça marche toujours. Ou pas.', ic: 'star', run: () => artComeback() }];
  L.push({ n: 'Travailler ton art', d: `Technique ${artSk()}/100`, ic: 'trend', run: () => artPractice() });
  if (d === 'cinema') { L.push({ n: 'Passer un casting', d: 'Décrocher un rôle', ic: 'film', run: () => artCasting() }); L.push({ n: 'Réaliser un film', d: a.rep < 30 ? 'Renommée 30 requise' : 'Ton film, ta vision, ton argent', ic: 'film', run: () => artCreate('real') }); }
  else L.push({ n: artD().make(y), d: `Inspiration ${a.insp}/100`, ic: artD().ic, run: () => artCreate() });
  if (d === 'theatre' && y >= -500) L.push({ n: 'Jouer dans une pièce', d: 'Monter sur les planches', ic: 'mask', run: () => artCasting() });
  if (LIVE.includes(d)) L.push({ n: d === 'musique' ? 'Donner un concert' : d === 'humour' ? (y < 1550 ? 'Faire rire le seigneur' : 'Jouer ton spectacle') : d === 'danse' ? 'Danser en représentation' : 'Partir en tournée', d: cap1(artVenue()), ic: 'mic', run: () => artLive() });
  if (['peinture', 'sculpture', 'photo'].includes(d)) L.push({ n: 'Exposer tes œuvres', d: 'Vendre et se faire connaître', ic: 'eye', run: () => artExpo() });
  if (y < 1900 && y >= -800) L.push({ n: 'Chercher un mécène', d: a.mec ? `Mécène : ${a.mec.n}` : 'Une pension contre quelques flatteries', ic: 'crown', run: () => artPatron() });
  if (y >= 1850 || d === 'lettres' && y >= 1500) L.push({ n: d === 'lettres' ? 'Chercher un éditeur' : 'Signer un contrat', d: a.ctr ? `Sous contrat : ${a.ctr.n}` : 'Un salaire et un réseau', ic: 'briefcase', run: () => artContract() });
  if (fr && ((['peinture', 'sculpture'].includes(d) && y >= 1663 && y <= 1968) || (d === 'musique' && CLASSIC.includes(a.g) && y >= 1803 && y <= 1968)) && p.age <= 30 && !a.rome && !(p.gender === 'F' && y < (d === 'musique' ? 1903 : 1903))) L.push({ n: 'Concourir pour le Prix de Rome', d: 'Quatre ans à la Villa Médicis pour le vainqueur', ic: 'star', run: () => artRome() });
  if (fr && d === 'danse' && y >= 1713 && a.rank < 6) L.push({ n: a.rank === 0 ? 'Entrer à l\'école de danse de l\'Opéra' : 'Passer le concours de promotion', d: a.rank ? `Actuellement : ${a.rankN}` : 'Les petits rats de l\'Opéra', ic: 'star', run: () => artRankUp() });
  if (fr && d === 'theatre' && y >= 1680 && a.rank < 3) L.push({ n: a.rank === 0 ? 'Auditionner pour la Comédie-Française' : 'Viser l\'échelon supérieur', d: a.rank ? a.rankN : 'La maison de Molière', ic: 'star', run: () => artRankUp() });
  L.push({ n: 'Fréquenter le milieu', d: y < 1700 ? 'Cours, salons et tavernes' : y < 1950 ? 'Salons, cafés et vernissages' : 'Soirées, avant-premières et vernissages', ic: 'users', run: () => artNetwork() });
  L.push({ n: 'Vivre la vie de bohème', d: 'Inspiration en hausse, santé en baisse', ic: 'glass', run: () => artBoheme() });
  L.push({ n: 'Voir tes œuvres', d: `${a.works.length} ${a.works.length > 1 ? artWork().pl : artWork().s}${a.prizes.length ? ` · ${a.prizes.length} prix` : ''}`, ic: 'book', menu: () => artWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => artRetire() });
  return L;
}
function artWorksMenu() {
  const a = S.p.art;
  if (!a.works.length) return [{ n: 'Aucune œuvre pour l\'instant', d: 'Il faut bien commencer', dis: 1, run: () => ['…', 'x'] }];
  return a.works.slice().reverse().slice(0, 30).map(w => ({ n: `« ${w.n} »`, d: `${yearLabel(w.y, 0)} · ${TIER[w.t]}${w.pz ? ` · ${w.pz}` : ''}`, dis: 1, ic: w.t >= 3 ? 'star' : 'note', run: () => ['…', 'x'] }));
}

/* ---------- Les prix ---------- */
const ART_PRIZES = [
  { d: ['cinema'], n: 'César', from: 1976, cc: ['FR'], need: 40, p: .25 }, { d: ['cinema'], n: 'Palme d\'or', from: 1946, need: 60, p: .08, real: 1 }, { d: ['cinema'], n: 'Oscar', from: 1929, need: 68, p: .07 }, { d: ['cinema'], n: 'Lion d\'or', from: 1949, need: 60, p: .06, real: 1 },
  { d: ['musique'], n: 'Victoire de la musique', from: 1985, cc: ['FR'], need: 40, p: .15 }, { d: ['musique'], n: 'Grammy Award', from: 1959, need: 68, p: .07 }, { d: ['musique'], n: 'Disque d\'or', from: 1950, need: 35, p: .3 },
  { d: ['musique', 'lettres'], n: 'Couronne des Jeux capitolins', from: 86, to: 400, need: 25, p: .2 },
  { d: ['lettres'], n: 'Prix Goncourt', from: 1903, cc: ['FR'], need: 40, p: .15 }, { d: ['lettres'], n: 'Prix Renaudot', from: 1926, cc: ['FR'], need: 35, p: .15 }, { d: ['lettres'], n: 'Prix Nobel de littérature', from: 1901, need: 85, p: .06, once: 1 },
  { d: ['lettres'], n: 'Violette d\'or des Jeux floraux de Toulouse', from: 1324, to: 1900, cc: ['FR'], need: 20, p: .2 },
  { d: ['theatre'], n: 'Molière', from: 1987, cc: ['FR'], need: 40, p: .2 }, { d: ['theatre'], n: 'Tony Award', from: 1947, cc: ['US'], need: 45, p: .2 },
  { d: ['peinture', 'sculpture'], n: 'Médaille d\'or du Salon', from: 1667, to: 1914, cc: ['FR'], need: 30, p: .2 }, { d: ['peinture', 'sculpture'], n: 'Grand prix de la Biennale de Venise', from: 1895, need: 72, p: .06 },
  { d: ['peinture', 'sculpture', 'photo'], n: 'Turner Prize', from: 1984, cc: ['GB'], need: 50, p: .2 }, { d: ['peinture', 'sculpture'], n: 'Prix Marcel-Duchamp', from: 2000, cc: ['FR'], need: 45, p: .15 },
  { d: ['humour'], n: 'Molière de l\'humour', from: 2014, cc: ['FR'], need: 45, p: .25 }, { d: ['photo'], n: 'World Press Photo', from: 1955, need: 45, p: .12 }, { d: ['photo'], n: 'Prix Niépce', from: 1955, cc: ['FR'], need: 40, p: .15 },
  { d: ['danse'], n: 'Prix Benois de la danse', from: 1991, need: 65, p: .15 }
];
function artPrizes() {
  const p = S.p, a = p.art, y = yearNow(), best = a.works.filter(w => w.y >= y - 1 && w.t >= 3 && !w.pz).sort((x, z) => z.s - x.s)[0];
  if (!best) return;
  for (const P of ART_PRIZES) {
    if (!P.d.includes(a.d) || !avail(P, y) || (P.cc && !P.cc.includes(p.country)) || a.rep < P.need || (P.real && best.k === 'role') || (P.once && a.prizes.some(x => x.startsWith(P.n)))) continue;
    if (!chance(P.p * (1 + (a.rep - P.need) / 40) * (best.t === 4 ? 2 : 1))) continue;
    const lbl = `${P.n} ${y}`; a.prizes.push(lbl); best.pz = P.n; a.rep = clamp(a.rep + 6); p.fame = clamp((p.fame || 0) + 6); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » ! ${pick(['Tu montes sur scène, tu oublies ton discours, tu remercies ta mère deux fois.', 'Ton discours dure huit minutes. L\'orchestre finit par jouer par-dessus.', 'Tu brandis ton trophée en pleurant. Les photos font le tour du monde.', 'Tu restes digne. Pendant trois secondes.'])}`, 'big', 'Arts');
    break;
  }
}

/* ---------- L'année de l'artiste ---------- */
function artYear() {
  const p = S.p, a = p.art; if (!a || S.dead) return;
  const y = yearNow(), D = ART[a.d];
  artLiberation();
  /* droits d'auteur et ventes : à partir de Beaumarchais (1777) pour le théâtre, de la Sacem (1851) pour la musique */
  const roy = (a.d === 'theatre' || a.d === 'lettres') && y >= 1777 || a.d === 'musique' && y >= 1851 || a.d === 'cinema' || (a.d === 'lettres' && y >= 1710 && p.country === 'GB');
  let inc = 0;
  if (roy) inc += Math.round(a.fans * .02 * artPay() * (y < 1950 ? 3 : 1));
  if (a.mec) inc += a.mec.pen;
  if (a.ctr) { inc += a.ctr.sal; if (y >= a.ctr.until) { const ok = a.works.slice(-3).some(w => w.t >= 2); if (ok && chance(.6)) { a.ctr.until = y + rnd(2, 4); a.ctr.sal = Math.round(a.ctr.sal * (1.1 + R() * .3)); say(`${cap1(a.ctr.n)} renouvelle ton contrat, et l'augmente : ${fmt(a.ctr.sal)} par an.`, 'g', 'Arts'); } else { say(`${cap1(a.ctr.n)} ne renouvelle pas ton contrat. « Les chiffres ne suivent pas. »`, 'b', 'Arts'); a.ctr = null; } } }
  if (inc > 0) { fx({ money: inc }); a.earned += inc; p.earned += inc; const li = a.lastInc || 0; if (Math.abs(inc - li) > li * .3) { a.lastInc = inc; say(`${li ? (inc > li ? 'Tes revenus artistiques augmentent' : 'Tes revenus artistiques baissent') : 'Tes premiers revenus artistiques réguliers'} : ${fmt(inc)} par an${roy ? ', droits d\'auteur compris' : ''}.`, inc >= li ? 'g' : 'b', 'Arts'); } }
  if (a.mec && chance(.08)) { const fem = /^(une|la) /.test(a.mec.n); say(`Brouille avec ton mécène, ${a.mec.n}, qui n'a pas aimé ${a.d === 'peinture' ? `que tu ${fem ? 'la' : 'le'} peignes avec un nez pareil` : `ta dernière œuvre, qu'${fem ? 'elle' : 'il'} a crue dirigée contre ${fem ? 'elle' : 'lui'}`}. Fin de la pension.`, 'b', 'Arts'); a.mec = null; }
  if (a.ret) { a.fans = Math.round(a.fans * .9); return; }
  a.insp = clamp(a.insp + rnd(10, 22));
  if (a.rome && y < a.rome) { p.skills['art_' + a.d] = clamp(artSk() + rnd(3, 6)); a.insp = clamp(a.insp + 10); if (y === a.rome - 1) say('Dernière année à la Villa Médicis. Tu rentres avec des carnets pleins, un bronzage italien et des souvenirs plein la tête.', 'n', 'Arts'); }
  if (a.last == null || y - a.last >= 2) a.rep = clamp(a.rep - rnd(1, 4) * (a.rep > 85 ? .5 : 1));
  else if (a.rep > 45) a.rep = clamp(a.rep - rnd(1, 3) * (a.rep > 85 ? .5 : 1));
  if (p.age < 25) p.skills['art_' + a.d] = clamp(artSk() + rnd(0, 2));
  a.fans = Math.round(a.fans * (y - (a.last || y) >= 3 ? .9 : .98));
  artPrizes();
  /* la danse use le corps : retraite à 42 ans à l'Opéra */
  if (a.d === 'danse' && p.age >= 42 && a.rank && !p.flags.danse42) { p.flags.danse42 = 1; queue('art_danse42'); }
  artHistory();
  if (chance(.3)) { const L = ['art_critique', 'art_panne', 'art_rival'].concat(a.rep >= 25 ? ['art_plagiat'] : [], !partner() && p.age >= 16 ? ['art_muse'] : [], a.d === 'peinture' && a.rep >= 45 ? ['art_faux'] : [], a.d === 'peinture' && a.rep >= 60 && y >= 1700 ? ['art_vol'] : [], ['musique', 'humour'].includes(a.d) && y >= 1950 && a.rep >= 30 ? ['art_tournee'] : [], a.d === 'cinema' && y >= 1920 && p.country !== 'US' && a.rep >= 55 ? ['art_hollywood'] : [], a.d === 'musique' && y >= 1956 && a.rep >= 25 && a.rep < 85 && !CLASSIC.includes(a.g) ? ['art_eurovision'] : []); queue(pick(L)); }
}
function artHistory() {
  const p = S.p, a = p.art, y = yearNow(), fr = p.country === 'FR', f = p.flags;
  const once = (k, cond, fn) => { if (cond && !f[k]) { f[k] = 1; fn(); } };
  once('ah_hernani', fr && y === 1830 && ['theatre', 'lettres'].includes(a.d), () => queue('art_hernani'));
  once('ah_refuses', fr && y === 1863 && a.d === 'peinture', () => queue('art_refuses'));
  once('ah_sacre', fr && y === 1913 && ['musique', 'danse'].includes(a.d), () => queue('art_sacre'));
  once('ah_occup', fr && y >= 1941 && y <= 1942 && a.rep >= 30, () => queue('art_occupation'));
  once('ah_vague', fr && y >= 1959 && y <= 1962 && a.d === 'cinema', () => { a.rep = clamp(a.rep + 5); say('La Nouvelle Vague déferle : caméra à l\'épaule, tournages dans la rue, acteurs inconnus. Le vieux cinéma tremble, et toi tu en profites.', 'g', 'Arts'); });
  once('ah_fete', fr && y === 1982 && a.d === 'musique', () => { a.fans += 500; say('Première Fête de la musique : tout le monde joue dans la rue, même ceux qui ne devraient pas. Toi, tu fais un tabac au coin de ta rue.', 'g', 'Arts'); });
  once('ah_napster', y >= 2000 && y <= 2003 && a.d === 'musique', () => { a.fans = Math.round(a.fans * 1.3); say('Le téléchargement illégal explose : tout le monde a ta musique, personne ne la paie. Tes ventes de disques s\'effondrent.', 'b', 'Arts'); });
  once('ah_covid', y === 2020 && LIVE.includes(a.d), () => { fx({ money: -Math.round(artD().base * artPay()) }); say('Confinement : salles fermées, tournée annulée. Tu fais des lives depuis ta cuisine pour cent personnes.', 'b', 'Arts'); });
  once('ah_ia', y >= 2030 && y <= 2036, () => queue('art_ia'));
}

/* ---------- Événements ---------- */
const artOn = s => !!(s.p.art && !s.p.art.ret);
const lastW = s => { const a = s.p.art; return a.works.length ? a.works[a.works.length - 1] : null; };
ev({ id: 'art_critique', title: 'Critique assassine', keep: 1,
  t: s => { const w = lastW(s), y = yearNow(); return `${y < 1750 ? 'Un connaisseur influent' : y < 1950 ? 'Un critique redouté' : y < 2010 ? 'Le critique le plus craint du pays' : 'Un vidéaste à deux millions d\'abonnés'} démolit ${w ? `« ${w.n} »` : 'ton travail'} : « ${pick(['Prétentieux et vide', 'Un talent gâché par un ego démesuré', 'J\'ai vu des choses plus inspirées sur un mur de toilettes', 'À éviter, même gratuitement'])}. »`; },
  c: [
    ['Répondre par une lettre ouverte', s => { const a = s.p.art; if (chance(.5)) { a.rep = clamp(a.rep + 3); return ['Ta réponse est si cinglante qu\'on la cite partout. Le critique se fait discret.', 'g']; } a.rep = clamp(a.rep - 3); return ['Ta réponse sent la vexation. Le critique en rajoute une couche.', 'b']; }],
    [() => yearNow() < 1900 ? 'Le provoquer en duel' : 'Lui renverser un verre sur la tête', s => { const a = s.p.art; a.rep = clamp(a.rep + 2); s.p.fame = clamp((s.p.fame || 0) + 3); if (yearNow() < 1900 && chance(.1)) { fx({ health: -20 }); return ['Duel au petit matin : il te touche à l\'épaule. Tu es blessé, mais tout Paris parle de toi.'.replace('blessé', G('blessé', 'blessée')), 'b']; } return ['Scandale ! Le lendemain, tout le monde veut voir ton œuvre, ne serait-ce que pour juger.', 'g']; }],
    ['Ignorer et travailler', s => { s.p.art.insp = clamp(s.p.art.insp + 10); return ['Tu transformes ta rage en énergie. Ta prochaine œuvre sera meilleure.', 'n']; }]
  ] });
ev({ id: 'art_panne', title: 'La page blanche', keep: 1,
  t: () => `Plus rien ne vient. Tu fixes ${['ta toile', 'ta feuille', 'ton instrument'][rnd(0, 2)]} pendant des heures. L'inspiration t'a quitté${G('', 'e')}.`,
  c: [
    [() => { const y = yearNow(); return y < -3000 ? 'Marcher seul dans la montagne'.replace('seul', G('seul', 'seule')) : y < 1500 ? 'Partir en pèlerinage' : y < 1850 ? 'Voyager en Italie' : y < 1950 ? 'Partir à Tahiti, comme les grands' : y < 2000 ? 'Partir en Inde chercher l\'illumination' : 'Faire une retraite sans téléphone'; }, s => { const m = Math.round(artD().base * .5 * artPay()); fx({ money: -m, happy: 6 }); s.p.art.insp = 100; return [`Le voyage te coûte ${fmt(m)}, mais tu reviens avec mille idées.`, 'g']; }],
    ['Te forcer à travailler', s => { s.p.art.insp = clamp(s.p.art.insp + 15); fx({ happy: -4 }); return ['Tu travailles sans envie. Petit à petit, ça revient.', 'n']; }],
    ['Tout arrêter quelques mois', s => { s.p.art.insp = clamp(s.p.art.insp + 30); s.p.art.rep = clamp(s.p.art.rep - 3); return ['Tu jardines, tu dors, tu oublies. L\'envie revient doucement.', 'n']; }]
  ] });
ev({ id: 'art_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 20, 50); c.n = `${x.first} ${x.last}`; } const y = yearNow(); return `${c.n}, ${gt(artD().who(y)).toLowerCase()} comme toi, dit partout que tu lui as « tout volé ». ${y < -3000 ? 'Tout le clan adore les disputes.' : y < 1630 ? 'Toute la ville adore les querelles.' : y < 2005 ? 'La presse adore les rivalités.' : 'Les réseaux sociaux adorent les clashs.'}`; },
  c: [
    ['Le clash public', s => { const a = s.p.art; a.rep = clamp(a.rep + 3); a.fans = Math.round(a.fans * 1.1); s.p.fame = clamp((s.p.fame || 0) + 2); return [`Vos piques font le bonheur ${yearNow() < 1630 ? 'des commères' : yearNow() < 2005 ? 'des gazettes' : 'des réseaux'}. On parle de vous deux partout.`, 'g']; }],
    ['Lui proposer une collaboration', s => { const a = s.p.art; if (chance(.5)) { a.rep = clamp(a.rep + 6); return ['Votre œuvre commune est un succès. Vous vous détestez toujours, mais avec respect.', 'g']; } return ['La collaboration tourne au pugilat. Vous ne vous parlez plus.', 'b']; }],
    ['Faire comme s\'il n\'existait pas', () => ['Tu ne le cites jamais. Ça le rend fou.', 'n']]
  ] });
ev({ id: 'art_plagiat', title: 'Plagiat !', keep: 1,
  t: s => { const w = lastW(s); return chance(.5) ? `On t'accuse d'avoir copié ${w ? `« ${w.n} »` : 'ta dernière œuvre'} sur un artiste obscur. Les ressemblances sont… troublantes.` : `Un inconnu vend une copie à peine maquillée de ${w ? `« ${w.n} »` : 'ta dernière œuvre'}. Et ça marche, en plus.`; },
  c: [
    ['Attaquer en justice', s => { const m = Math.round(artD().base * artPay()); if (chance(.55)) { fx({ money: m }); return [`Tu gagnes ton procès : ${fmt(m)} de dommages et intérêts.`, 'g']; } fx({ money: -Math.round(m / 2) }); s.p.art.rep = clamp(s.p.art.rep - 3); return ['Tu perds. Le juge trouve que « tout a déjà été fait ».', 'b']; }],
    ['Parler d\'« hommage »', s => { s.p.art.rep = clamp(s.p.art.rep - 1); return ['« C\'est un hommage. » Personne n\'y croit, mais l\'affaire se tasse.', 'n']; }]
  ] });
ev({ id: 'art_muse', title: 'Une muse', keep: 1, if: s => !partner(),
  t: (s, c) => { if (!c.first) { const g = s.p.pref === 'B' ? pick(['M', 'F']) : s.p.pref || (s.p.gender === 'M' ? 'F' : 'M'), x = npc(g, Math.max(18, s.p.age - 8), s.p.age + 8); Object.assign(c, { first: x.first, last: x.last, g, age: x.age }); } return `${c.first}, ${c.g === 'F' ? 'une inconnue' : 'un inconnu'} croisé${c.g === 'F' ? 'e' : ''} dans un café, te bouleverse. Tu ne penses plus qu'à ${c.g === 'F' ? 'elle' : 'lui'}, et toutes tes idées ont son visage.`; },
  c: [
    ['En faire ta muse (et plus si affinités)', (s, c) => { addRel({ type: 'lover', gender: c.g, first: c.first, last: c.last, age: c.age, rel: rnd(60, 85) }); s.p.lovers++; s.p.art.insp = 100; fx({ happy: 12 }); return [`${c.first} devient ta muse, puis ton grand amour. Ton travail n'a jamais été aussi inspiré.`, 'big']; }],
    [() => `Rester ${G('concentré', 'concentrée')} sur ton art`, s => { s.p.art.insp = clamp(s.p.art.insp + 20); return ['Tu préfères souffrir en silence. Ça nourrit au moins ton œuvre.', 'n']; }]
  ] });
ev({ id: 'art_faux', title: 'Des faux', keep: 1,
  t: () => `Des faussaires vendent des « ${S.p.first} ${S.p.last} » sur le marché. Tu en as vu un : il est presque mieux que les tiens.`,
  c: [
    ['Porter plainte', s => { s.p.art.rep = clamp(s.p.art.rep + 2); return ['Le réseau est démantelé. La presse parle de toi : ta cote monte.', 'g']; }],
    ['Laisser faire : c\'est de la publicité', s => { s.p.art.fans = Math.round(s.p.art.fans * 1.15); s.p.art.rep = clamp(s.p.art.rep - 2); return ['Les faux circulent. Plus personne ne sait ce qui est vrai, mais tout le monde connaît ton nom.', 'n']; }],
    ['Signer les faux contre une commission', s => { const m = Math.round(artD().base * 2 * artPay()); fx({ money: m }); if (chance(.25)) return arrest(rnd(1, 3), 'Escroquerie : tu authentifiais des faux de toi-même.'); return [`Tu signes les faux et tu touches ${fmt(m)}. Moralement discutable, financièrement imbattable.`, 'n']; }]
  ] });
ev({ id: 'art_vol', title: 'Ton tableau a été volé', keep: 1,
  t: s => { const w = s.p.art.works.filter(x => x.t >= 2).pop() || lastW(s); return `Coup de tonnerre : « ${w ? w.n : 'ton tableau le plus connu'} » a été volé dans le musée où il était exposé. La police n'a aucune piste.`; },
  c: [['Passer à la télé pour en parler', s => { s.p.art.rep = clamp(s.p.art.rep + 8); s.p.fame = clamp((s.p.fame || 0) + 8); return ['Le vol fait la une partout. Ton tableau devient le plus célèbre du monde, maintenant qu\'on ne peut plus le voir.', 'big']; }], ['Rester digne', s => { s.p.art.rep = clamp(s.p.art.rep + 5); return ['Tu refuses les interviews. Ton silence fait encore plus parler.', 'g']; }]] });
ev({ id: 'art_tournee', title: 'En tournée', keep: 1,
  t: () => pick(['Ta tournée tourne au grand n\'importe quoi : bus en panne, salles pleines et nuits blanches.', 'Après le concert, ton équipe a saccagé la chambre d\'hôtel. Le directeur te présente la facture.', 'Des fans te suivent de ville en ville. Certains dorment devant ton hôtel.']),
  c: [
    ['Payer et rester pro', s => { const m = Math.round(artD().base * .5 * artPay()); fx({ money: -m }); s.p.art.rep = clamp(s.p.art.rep + 2); return [`Tu règles les dégâts (${fmt(m)}) et tu finis la tournée en beauté.`, 'n']; }],
    ['Faire la fête jusqu\'au bout', s => { fx({ happy: 8, health: -6 }); s.p.art.fans = Math.round(s.p.art.fans * 1.1); s.p.fame = clamp((s.p.fame || 0) + 2); return ['Ta légende de fêtard grandit. Ton foie, lui, rapetisse.'.replace('fêtard', G('fêtard', 'fêtarde')), 'g']; }]
  ] });
ev({ id: 'art_hollywood', title: 'Hollywood t\'appelle', keep: 1,
  t: () => 'Un grand studio d\'Hollywood te propose un contrat de plusieurs films. Le cachet est délirant. Il faudrait partir vivre en Californie.',
  c: [
    ['Partir à Hollywood', s => { const a = s.p.art, m = Math.round(artD().base * 8 * artPay()); if (reachable('US')) exileTo('US'); s.p.city = 'Los Angeles'; fx({ money: m, happy: 10 }); a.rep = clamp(a.rep + 8); a.ctr = { n: 'un grand studio d\'Hollywood', sal: Math.round(m / 2), until: yearNow() + 3 }; s.p.fame = clamp((s.p.fame || 0) + 8); return [`Tu signes : ${fmt(m)} à la signature. Piscine, palmiers, et un agent qui t'appelle « baby ».`, 'big']; }],
    ['Refuser : tu restes fidèle au cinéma d\'ici', s => { s.p.art.rep = clamp(s.p.art.rep + 2); return ['Tu refuses Hollywood. Ta fierté est intacte, ton compte en banque aussi, à peu près.', 'n']; }]
  ] });
ev({ id: 'art_eurovision', title: 'L\'Eurovision', keep: 1,
  t: () => `On te propose de représenter ${countryName(S.p.country)} au concours Eurovision de la chanson. Paillettes, chorégraphie improbable et des millions de téléspectateurs.`,
  c: [
    ['Y aller et tout donner', s => { const a = s.p.art, r = rnd(1, 26), win = r === 1 || (r <= 3 && chance(a.rep / 100)); if (win) { a.rep = clamp(a.rep + 15); a.prizes.push(S.uni === 'space' ? `Galactovision ${r39GY()}` : `Eurovision ${yearNow()}`); s.p.fame = clamp((s.p.fame || 0) + 15); fx({ happy: 20 }); return ['TU GAGNES L\'EUROVISION ! Ta chanson passe en boucle dans toute l\'Europe, même en Moldavie.', 'big']; } if (r >= 24) { a.rep = clamp(a.rep - 5); fx({ happy: -8 }); return [`${r}e sur 26. Zéro point de la plupart des jurys. Tu deviens un mème pour dix ans.`, 'b']; } a.rep = clamp(a.rep + 3); return [`${r}e sur 26. Honorable. Ton costume à paillettes a fait plus parler que ta chanson.`, 'n']; }],
    ['Refuser poliment', () => ['Tu laisses ta place. Le candidat choisi finit avant-dernier. Tu as bien fait.', 'n']]
  ] });
ev({ id: 'art_danse42', title: 'La retraite à 42 ans', keep: 1,
  t: () => 'À l\'Opéra, les danseurs partent à la retraite à 42 ans. Ton corps est d\'accord, ton cœur pas du tout.',
  c: [
    ['Devenir chorégraphe', s => { s.p.art.rank = 0; s.p.art.rankN = G('Chorégraphe', 'Chorégraphe'); s.p.art.ctr = null; return ['Tu passes de l\'autre côté : désormais, ce sont tes ballets que les autres dansent.', 'g']; }],
    ['Enseigner aux petits rats', s => { s.p.art.ret = 1; s.p.art.ctr = null; fx({ happy: 4 }); return ['Tu deviens professeur. Tes élèves te craignent et t\'adorent.'.replace('professeur', G('professeur', 'professeure')), 'n']; }]
  ] });
ev({ id: 'art_hernani', title: 'La bataille d\'Hernani', keep: 1,
  t: () => 'Février 1830 : à la Comédie-Française, la première d\'Hernani, le drame romantique de Victor Hugo, tourne à l\'émeute. Les classiques sifflent, les jeunes romantiques en gilet rouge hurlent leur enthousiasme. Ton camp ?',
  c: [['Les romantiques, gilet rouge sur le dos', s => { s.p.art.rep = clamp(s.p.art.rep + 5); return ['Tu applaudis à tout rompre et tu te bats au parterre. Tu es du côté de l\'avenir.', 'g']; }], ['Les classiques : l\'alexandrin est sacré', s => { s.p.art.rep = clamp(s.p.art.rep - 2); return ['Tu siffles chaque vers. Dans vingt ans, tu passeras pour un vieux schnock.', 'n']; }]] });
ev({ id: 'art_refuses', title: 'Le Salon des refusés', keep: 1,
  t: () => 'Le jury du Salon a refusé des milliers d\'œuvres. Pour calmer la colère, l\'empereur ouvre un « Salon des refusés ». Le public vient surtout pour rire, mais on y voit un Déjeuner sur l\'herbe très scandaleux.',
  c: [['Exposer chez les refusés', s => { s.p.art.rep = clamp(s.p.art.rep + (chance(.5) ? 8 : -2)); return ['Les bourgeois ricanent devant tes toiles. Mais quelques jeunes peintres te regardent avec admiration : l\'avant-garde, c\'est toi.', 'g']; }], ['Rester sagement académique', () => ['Tu préfères le Salon officiel. Tu dormiras tranquille, et tu seras vite oublié.'.replace('oublié', G('oublié', 'oubliée')), 'n']]] });
ev({ id: 'art_sacre', title: 'Le Sacre du printemps', keep: 1,
  t: () => 'Mai 1913, théâtre des Champs-Élysées : la première du Sacre du printemps de Stravinsky tourne au scandale. Rythmes sauvages, danseurs qui piétinent, le public hurle et se bat dans les loges.',
  c: [['Applaudir le génie', s => { s.p.art.rep = clamp(s.p.art.rep + 4); return ['Tu applaudis debout au milieu des sifflets. Tu as compris avant les autres que la musique venait de changer.', 'g']; }], ['Siffler avec la foule', () => ['Tu siffles. Dans dix ans, tu prétendras avoir adoré.', 'n']]] });
ev({ id: 'art_occupation', title: 'Les artistes sous l\'Occupation', keep: 1,
  t: () => 'L\'occupant invite des artistes français à une tournée en Allemagne « pour l\'amitié des peuples ». La propagande adorerait ta participation. Refuser peut coûter cher.',
  c: [
    ['Refuser', s => { s.p.art.resist = 1; fx({ happy: -4 }); s.p.art.rep = clamp(s.p.art.rep - 3); return ['Tu refuses. On te fait moins travailler. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter la tournée', s => { s.p.art.collab = 1; const m = Math.round(artD().base * 2 * artPay()); fx({ money: m }); return [`Tu pars en tournée (${fmt(m)}). Les photos de toi souriant aux officiers circulent partout.`, 'b']; }],
    ['Continuer, mais aider la Résistance en secret', s => { s.p.art.resist = 1; s.p.flags.resistant = 1; if (chance(.15)) return arrest(rnd(1, 3), 'La Gestapo découvre que tu cachais des tracts dans tes décors.'); return ['Tu joues le jeu le jour et tu caches des résistants la nuit. Tes coulisses servent de boîte aux lettres.', 'g']; }]
  ] });
ev({ id: 'art_ia', title: 'L\'IA copie ton style', keep: 1,
  t: () => 'Une intelligence artificielle produit des œuvres « dans le style de » toi à la chaîne. Des milliers par jour. Certaines se vendent mieux que les tiennes.',
  c: [['Attaquer l\'entreprise en justice', s => { if (chance(.4)) { const m = Math.round(artD().base * 3 * artPay()); fx({ money: m }); return [`Tu gagnes un procès historique : ${fmt(m)} et une jurisprudence à ton nom.`, 'big']; } return ['Le procès traîne. L\'IA, elle, ne dort jamais.', 'n']; }], ['Collaborer avec l\'IA', s => { s.p.art.fans = Math.round(s.p.art.fans * 1.3); s.p.art.rep = clamp(s.p.art.rep - 4); return ['Tu signes ce que l\'IA fabrique. Tes fans sont partagés, ton compte en banque non.', 'n']; }], ['Revenir au fait main, revendiqué', s => { s.p.art.rep = clamp(s.p.art.rep + 5); return ['« 100 % humain » : ton slogan cartonne. L\'imperfection devient un luxe.', 'g']; }]] });
/* À la Libération */
function artLiberation() { const p = S.p, a = p.art; if (!a || p.country !== 'FR' || yearNow() !== 1945 || p.flags.ah_lib) return; p.flags.ah_lib = 1; if (a.collab) { a.rep = clamp(a.rep - 30); fx({ happy: -15 }); say('À la Libération, ta tournée en Allemagne te rattrape : comité d\'épuration, interdiction de travailler pendant un an, et le public qui te tourne le dos.', 'b', 'Arts'); } else if (a.resist) { a.rep = clamp(a.rep + 10); say('À la Libération, on salue ton attitude pendant l\'Occupation. Les portes s\'ouvrent.', 'g', 'Arts'); } }

/* ---------- Héritage et postérité ---------- */
function artLegacy(old) {
  const a = old.art; if (!a || !a.works.length) return;
  const geniuses = a.works.filter(w => w.q >= 80), unk = a.rep < 45 && geniuses.length;
  const v = Math.round(a.works.reduce((t, w) => t + Math.pow(w.q / 50, 3), 0) * ART[a.d].base * polPay() * (unk ? 4 : 1) * (1 + a.rep / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(unk ? `Après la mort de ${old.first} ${old.last}, ses œuvres sont redécouvertes : génie incompris de son vivant, ${old.gender === 'F' ? 'elle' : 'il'} est soudain partout. Les ventes rapportent ${fmt(v)} à la famille.` : `Les œuvres de ${old.first} ${old.last} continuent de se vendre après sa mort : ${fmt(v)} pour la famille, droits d'auteur compris.`, 'big', 'Arts');
}

/* ---------- Interface ---------- */
function artSection() {
  const p = S.p, a = p.art, D = ART[a.d], y = yearNow(), wk = artWork(y);
  let h = kv('Discipline', esc(D.n + (a.g ? ` · ${artGenre().n}` : ''))) + kv('Statut', esc(cap1(artTitle())));
  h += barKV(`Renommée (${Math.round(a.rep)})`, a.rep, '--warn') + barKV(`Technique (${artSk()})`, artSk(), '--good');
  if (!a.ret) h += barKV(`Inspiration (${a.insp})`, a.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(a.fans)) + kv(cap1(wk.pl), `${a.works.length}${a.works.length ? ` · meilleure : « ${esc(a.works.slice().sort((x, z) => z.s - x.s)[0].n)} »` : ''}`);
  if (a.ctr) h += kv('Contrat', `${esc(a.ctr.n)} · <span class="num">${fmt(a.ctr.sal)}</span>/an`);
  if (a.mec) h += kv('Mécène', `${esc(a.mec.n)} · <span class="num">${fmt(a.mec.pen)}</span>/an`);
  if (a.rome && y < a.rome) h += kv('Villa Médicis', `jusqu'en ${a.rome}`);
  if (a.prizes.length) h += kv('Prix', esc(a.prizes.slice(-4).join(' · ')) + (a.prizes.length > 4 ? ` (+${a.prizes.length - 4})` : ''));
  if (a.earned) h += kv('Gagné grâce à ton art', `<span class="num">${fmt(a.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${a.tal}/100`);
  return { h: 'Carrière artistique', html: `<div class="card kv">${h}</div>`, items: mapActs(artActions(), D.n, D.ic, D.c) };
}
function artStartItem() {
  return { n: 'Te lancer dans une carrière artistique', d: Object.entries(ART).filter(([d]) => artOpen(d) && d !== 'musique' && d !== 'cinema' && d !== 'peinture' && d !== 'sculpture' && d !== 'theatre' && d !== 'danse' && d !== 'lettres' && d !== 'humour' && d !== 'photo').map(([, D]) => D.n.toLowerCase()).join(', '), ic: 'note', c: '#ff2e74', rt: '›', fn: () => pushSheet(() => ({ title: 'Les arts', intro: 'Choisis ta discipline. Tu pourras créer des œuvres, monter sur scène, trouver des mécènes, décrocher des prix… ou mourir incompris et devenir célèbre après.', secs: [{ items: mapActs(artStartMenu(), 'Arts', 'note', '#ff2e74') }] })) };
}
