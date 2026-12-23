/* ===== GALÈRE v5.72 — biens, étape 1 : véhicules (galères de bagnole, tuning, courses de rue, occasion)
   et luxe (contrefaçons, collections, cambriolages et assurance, frime et faux amis). ===== */
const r4Motor = a => a.k === 'car' && !(assetDef(a) || {}).animal && !/Bicyclette|Vélocipède|Trottinette|Hoverboard|Charrette|Char gaulois|Carrosse|Chaise à porteurs|Calèche/.test(a.n);
const r4Cars = () => S.p.assets.filter(r4Motor);
const r4Cost = k => Math.round(k * crimeScale());
const r4Find = id => S.p.assets.find(a => a.id === id);
const r4Net = () => yearNow() >= 2008 ? 'les réseaux' : yearNow() >= 1960 ? 'la ville' : 'le village';

/* ================= Actions sur un bien ================= */
assetActions = (orig => a => {
  const L = orig(a), p = S.p, y = yearNow();
  if (r4Motor(a) && y >= 1950) {
    L.push({ n: 'Customiser', ic: 'spark', d: a.tun ? `Déjà ${a.tun} modif${a.tun > 1 ? 's' : ''}` : 'Ta caisse, ton style', menu: () => R4_TUNING.filter(t => y >= t.from).map(t => ({ n: `${t.n} (${fmt(r4Cost(t.c))})`, d: t.d, run: () => r4Tune(a, t) })) });
    if (p.age >= 16) L.push({ n: 'Course de rue', ic: 'bolt', danger: 1, d: 'Adrénaline, flics, et carrosserie', run: () => {
      if (lim('r4course' + a.id, 1)) return ['Une course par an. Ton cœur et ta carrosserie ne tiendront pas plus.', 'x'];
      queue('r4_course', { id: a.id }); return ['', 'q'];
    } });
    L.push({ n: y >= 2000 ? 'Vendre sur internet' : 'Vendre par petite annonce', ic: 'coin', d: 'Plus cher qu\'au garage, plus de galères', run: () => { queue('r4_vente', { id: a.id }); return ['', 'q']; } });
  }
  if (a.k === 'lux' && y >= 1900 && !a.r4auth && !a.r4coll) L.push({ n: 'Faire authentifier', ic: 'eye', d: 'Et si c\'était un faux ?', run: () => {
    const c = r4Cost(150); if (p.money < c) return [`L'expert demande ${fmt(c)}.`, 'x']; fx({ money: -c }); a.r4auth = 1;
    if (a.fake) { a.value = Math.max(10, Math.round(a.value * .03)); fx({ happy: -12 }); return [`L'expert pose sa loupe et soupire. ${a.n} est un faux. Une copie grossière. Valeur réelle : ${fmt(a.value)}. Tu as été eu·e.`, 'b']; }
    a.value = Math.round(a.value * 1.08); fx({ happy: 4 }); return [`Authentique ! L'expert a même eu l'air jaloux. Avec le certificat, ${a.n} vaut maintenant ${fmt(a.value)}.`, 'g'];
  } });
  if ((a.k === 'lux' || r4Motor(a) || a.k === 'boat') && p.age >= 14) L.push({ n: y >= 2008 ? 'Frimer sur les réseaux' : 'Parader en ville', ic: 'star', d: 'Envie, jalousie, et faux amis', run: () => {
    if (lim('r4frime', 2)) return ['Tu as assez frimé cette année. Même toi, tu t\'agaces.', 'x'];
    p.flags.r4frime = (p.flags.r4frime || 0) + 1; fx({ happy: rnd(4, 8) }); p.fame = Math.min(100, (p.fame || 0) + 1);
    if (chance(.25)) { a.r4cible = 1; return [y >= 2008 ? `Ta photo avec ${a.n} a fait 2 000 likes. Et la géolocalisation était activée. Quelqu'un a pris des notes.` : (y >= 1960 ? `Toute la ville a vu passer ${a.n}. Y compris des gens mal intentionnés.` : `Tout le village a vu passer ${a.n}. Y compris des gens mal intentionnés.`), 'n']; }
    if (chance(.3)) { p.flags.r4faux = 1; return ['Soudain, tout le monde veut être ton ami. Des gens que tu n\'as pas vus depuis le collège t\'écrivent. Bizarre.', 'n']; }
    return [y >= 2008 ? pick([`Photo avec ${a.n}, filtre doré, légende « Le travail paie ». Tes anciens profs ont liké.`, `Tu as posé à côté de ${a.n} comme dans un clip. Les commentaires sont partagés entre « respect » et « crédit sur 84 mois ».`]) : `Tu as fait trois fois le tour de la place avec ${a.n}. Les voisins ont fait semblant de ne pas regarder.`, 'g'];
  } });
  return L;
})(assetActions);

/* ---------- Tuning ---------- */
const R4_TUNING = [
  { id: 'jantes', from: 1950, n: 'Jantes chromées', d: 'Ça brille, ça coûte', c: 900, v: 1.02 },
  { id: 'peinture', from: 1950, n: 'Peinture flashy', d: 'Vert fluo ou rose bonbon', c: 1500, v: .9 },
  { id: 'son', from: 1975, n: 'Gros système son', d: 'Les vitres vibrent, les voisins aussi', c: 1200, v: .97 },
  { id: 'kit', from: 1985, n: 'Kit carrosserie et aileron', d: 'Spoiler : ça ralentit', c: 2500, v: .92 },
  { id: 'neons', from: 1995, n: 'Néons sous la caisse', d: 'Style boîte de nuit roulante', c: 600, v: .95 },
  { id: 'moteur', from: 1960, n: 'Préparation moteur', d: 'Plus de chevaux, plus de risques', c: 3500, v: 1.1 }
];
function r4Tune(a, t) {
  const p = S.p, c = r4Cost(t.c); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x'];
  a.mods = a.mods || []; if (a.mods.includes(t.id)) return ['C\'est déjà fait sur cette voiture.', 'x'];
  fx({ money: -c, happy: rnd(4, 8) }); a.mods.push(t.id); a.tun = a.mods.length; a.value = Math.round(a.value * t.v); if (t.id === 'moteur') a.r4fast = 1;
  const txt = { jantes: 'Jantes chromées posées. Tu passes plus de temps à les regarder qu\'à conduire.', peinture: `Peinture ${pick(['vert fluo', 'rose bonbon', 'violet pailleté', 'orange mécanique'])}. On te voit arriver à trois kilomètres. Les acheteurs aussi, et ils fuient.`, son: 'Gros son installé. Quand tu passes, les alarmes des voitures se déclenchent. Victoire.', kit: 'Kit carrosserie et aileron géant. Tu as l\'air de sortir d\'un film de course. Ta voiture est 10 km/h plus lente.', neons: 'Néons bleus sous la caisse. De nuit, on dirait un OVNI. Les gendarmes ont un avis là-dessus.', moteur: 'Préparation moteur. Ta voiture hurle comme une bête. Ton assureur aussi.' }[t.id];
  if (t.id === 'neons' && chance(.3)) { const f = r4Cost(135); fx({ money: -f }); return [`${txt} Contrôle de police dès la première sortie : ${fmt(f)} d'amende.`, 'n']; }
  return [txt, 'g'];
}

/* ---------- Course de rue ---------- */
ev({ id: 'r4_course', title: 'Course de rue',
  t: (s, c) => { const a = r4Find(c.id); return a ? `Minuit, sur une zone industrielle. Un type en ${yearNow() >= 1990 ? 'Subaru' : 'Simca'} gonflée te provoque. Le pari : ${fmt(r4Cost(500))}. Au feu vert, c'est parti.` : 'Une course.'; },
  c: [
    ['Foncer pied au plancher', (s, c) => { const a = r4Find(c.id); if (!a) return ['Bon.', 'n']; const x = R() - (a.r4fast ? .15 : 0);
      if (x < .2) { a.cond = Math.max(0, a.cond - rnd(30, 60)); fx({ health: -rnd(5, 15), happy: -6 }); return [`Tu as raté le virage. ${a.n} a fini dans un rond-point fleuri. Toi, avec une minerve.`, 'b']; }
      if (x < .35 && yearNow() >= 1960) { const f = r4Cost(750); fx({ money: -f, happy: -5 }); S.p.flags.permis = 0; return [`Gyrophares à l'arrivée. Excès de vitesse, course illégale : ${fmt(f)} d'amende et suspension de permis. Il faudra le repasser.`, 'b']; }
      if (x < .65) { fx({ money: r4Cost(500), happy: 12 }); S.p.flags.r4course = (S.p.flags.r4course || 0) + 1; return [`Victoire d'un capot ! Tu empoches ${fmt(r4Cost(500))}. Le type en ${yearNow() >= 1990 ? 'Subaru' : 'Simca'} jette sa casquette par terre.`, 'g']; }
      fx({ money: -r4Cost(500), happy: -4 }); return [`Il t'a mis trois longueurs. Tu paies le pari : ${fmt(r4Cost(500))}. Il repart en faisant crisser ses pneus, juste pour t'humilier.`, 'b']; }],
    ['Jouer la prudence', (s, c) => { if (chance(.35)) { fx({ money: r4Cost(500), happy: 6 }); return ['Il a calé au départ. Tu as gagné en roulant à 70. La victoire la plus nulle et la plus belle de ta vie.', 'g']; } fx({ money: -r4Cost(500), happy: -3 }); return [`Tu as perdu, mais ta voiture est entière. Pari payé : ${fmt(r4Cost(500))}.`, 'n']; }],
    ['Te dégonfler', () => { fx({ happy: -4 }); return ['Tu as fait demi-tour. Les spectateurs ont fait le bruit de la poule. Toute la zone industrielle.', 'n']; }]
  ] });

/* ---------- Vendre d'occasion ---------- */
ev({ id: 'r4_vente', title: 'L\'acheteur',
  t: (s, c) => { const a = r4Find(c.id); if (!a) return 'Une vente.'; c.k = c.k || pick(['radin', 'arnaque', 'serieux']); return c.k === 'radin' ? `Un acheteur pour ${a.n}. Il fait le tour trois fois, tapote les pneus, renifle l'intérieur. « Je vous en donne la moitié. Cash. Maintenant. »` : c.k === 'arnaque' ? `Un acheteur très pressé pour ${a.n}. Il ne veut même pas l'essayer. Il propose de payer par ${yearNow() >= 2000 ? 'virement « déjà envoyé, regardez la capture d\'écran »' : 'chèque de banque'}. Il a l'air très, très sympa.` : `Un acheteur sérieux pour ${a.n}. Il a lu l'annonce, vérifié les papiers, et propose un prix correct.`; },
  c: [
    ['Accepter son offre', (s, c) => { const a = r4Find(c.id); if (!a) return ['Bon.', 'n']; if (c.k === 'arnaque') { S.p.assets = S.p.assets.filter(x => x !== a); fx({ happy: -15 }); return ['Le paiement n\'est jamais arrivé. La capture d\'écran était fausse, le chèque aussi. Ta voiture est partie, toi tu restes, avec rien.', 'b']; } return sell(a, c.k === 'radin' ? .5 : 1.12); }],
    ['Négocier', (s, c) => { const a = r4Find(c.id); if (!a) return ['Bon.', 'n']; if (c.k === 'arnaque') { fx({ happy: 4 }); return ['Tu as posé des questions. L\'acheteur a disparu d\'un coup, sans répondre. Tu viens d\'éviter une arnaque.', 'g']; } if (chance(.55)) { fx({ happy: 4 }); return sell(a, c.k === 'radin' ? .85 : 1.2); } return ['Il est parti vexé. L\'annonce reste en ligne, ta voiture aussi.', 'n']; }],
    ['Refuser', () => ['Tu gardes ta voiture. Tu remets l\'annonce. Tu reçois un message à 3 h du matin : « toujours dispo ? »', 'n']]
  ] });

/* ---------- Acheter d'occasion ---------- */
ACTIVITIES.push({ id: 'r4_occaz', cat: 'argent', ic: 'car', from: 1950, n: () => yearNow() >= 2000 ? 'Acheter une voiture d\'occasion en ligne' : 'Acheter une voiture d\'occasion', d: 'La bonne affaire… ou pas', w: 'free', ok: p => p.age >= 18 && !p.prison, why: () => 'Dès 18 ans', run: () => {
  if (lim('r4_occaz', 1)) return ['Tu as assez écumé les annonces cette année.', 'x'];
  queue('r4_occaz'); return ['', 'q'];
} });
const R4_OCCAZ = () => { const y = yearNow(); if (S && S.uni === 'space') return ['Glisseur urbain « jamais sorti de l\'atmosphère »', 'Aéroglisseur « première main »', 'Taxi volant « dort au hangar »']; return y >= 2010 ? ['Clio 3 « jamais accidentée »', 'Golf 5 « première main »', 'Peugeot 308 « dort au garage »'] : y >= 1985 ? ['Renault 5 « état collection »', 'Peugeot 205 « moteur refait »', 'Golf GTI « jamais roulé sous la pluie »'] : y >= 1970 ? ['Renault 4L « increvable »', 'Citroën 2CV « comme neuve »', 'Simca 1000 « vendue par un retraité »'] : ['Citroën Traction « ayant appartenu à un notaire »', 'Renault 4CV « jamais en panne »', 'Peugeot 203 « soignée »']; };
ev({ id: 'r4_occaz', title: 'Les petites annonces',
  init: () => { const L = R4_OCCAZ(); return { n1: L[0], n2: L[1], p: r4Cost(rnd(2500, 6000)) }; },
  t: (s, c) => `Deux annonces retiennent ton attention. La première : « ${c.n1} », ${fmt(Math.round(c.p * .5))}, « urgent, départ à l'étranger ». La seconde : « ${c.n2} », ${fmt(c.p)}, chez un garagiste du coin.`,
  c: [
    [(s, c) => `La bonne affaire à ${fmt(Math.round(c.p * .5))}`, (s, c) => { const pr = Math.round(c.p * .5); if (S.p.money < pr) return ['Même à ce prix-là, tu n\'as pas l\'argent.', 'x']; fx({ money: -pr }); const x = R();
      if (x < .3) { fx({ happy: -12 }); return [yearNow() >= 2000 ? 'Tu as payé un acompte par virement. Le vendeur a disparu, l\'annonce aussi. La voiture n\'a jamais existé.' : 'Tu as payé en liquide. La voiture avait été volée. La police l\'a saisie une semaine plus tard. Et ton argent avec.', 'b']; }
      const a = addAsset({ k: 'car', n: c.n1.replace(/ «.*$/, ''), value: pr, cost: pr, cond: x < .7 ? rnd(15, 35) : rnd(60, 85) });
      if (x < .7) { fx({ happy: -4 }); return [`Tu as ta voiture. Elle a fait 300 mètres avant de tousser. Compteur trafiqué, joint de culasse mort. « Jamais en panne », qu'ils disaient.`, 'b']; }
      fx({ happy: 10 }); return [`Contre toute attente, c'était vraiment une bonne affaire. ${a.n} roule comme une horloge. Tu le racontes à tout le monde.`, 'g']; }],
    [(s, c) => `Celle du garagiste à ${fmt(c.p)}`, (s, c) => { if (S.p.money < c.p) return ['Tu n\'as pas cette somme.', 'x']; fx({ money: -c.p, happy: 6 }); addAsset({ k: 'car', n: c.n2.replace(/ «.*$/, ''), value: Math.round(c.p * .9), cost: c.p, cond: rnd(70, 90) }); return ['Le garagiste t\'a tout expliqué, avec garantie six mois. Pas de surprise. Ennuyeux et parfait.', 'g']; }],
    ['Laisser tomber', () => ['Tu fermes les annonces. Ton vieux bus de 7 h 12 t\'attend.', 'n']]
  ] });

/* ---------- Les galères de bagnole (chaque année) ---------- */
function r4CarYear() {
  const p = S.p, y = yearNow(), C = r4Cars(); if (!C.length || p.prison) return;
  const a = pick(C);
  const x = R();
  if (x < .07 && y >= 1960) { const f = r4Cost(rnd(150, 280)); fx({ money: -f }); say(`Fourrière ! Tu avais garé ${a.n} « juste deux minutes » devant une sortie de garage. ${fmt(f)} pour la récupérer, dans un hangar au bout du monde.`, 'b', 'Véhicules'); return; }
  if (x < .14 && y >= 1950) { const f = r4Cost(rnd(35, 135)); fx({ money: -f }); say(pick([`PV sur le pare-brise : ${fmt(f)}. Le parcmètre était en panne. L'agent n'a rien voulu savoir.`, `Flashé à 56 au lieu de 50. ${fmt(f)} d'amende et une photo où tu as l'air d'un suspect.`]), 'b', 'Véhicules'); return; }
  if (x < .2 && y >= 1990 && a.cond < 60) { const f = r4Cost(rnd(400, 1200)); fx({ money: -f }); a.cond = Math.min(100, a.cond + 25); say(`Contrôle technique raté pour ${a.n} : freins, pneus, et « un bruit inquiétant ». Réparations : ${fmt(f)}.`, 'b', 'Véhicules'); return; }
  if (x < .26 && y >= 1950) { queue('r4_accroc', { id: a.id }); return; }
  if (x < .3 && y >= 1950 && a.cond < 50) { const f = r4Cost(rnd(150, 400)); fx({ money: -f, happy: -3 }); say(`Panne sur ${y >= 1960 ? 'l\'autoroute' : 'la route'}, sous la pluie. Dépanneuse : ${fmt(f)}. Le dépanneur t'a parlé de sa vie pendant tout le trajet.`, 'b', 'Véhicules'); return; }
}
ev({ id: 'r4_accroc', title: 'L\'accrochage',
  t: (s, c) => { const a = r4Find(c.id); return `Petit accrochage sur un parking. ${a ? 'Ton rétro est par terre. ' : ''}L'autre conducteur sort en hurlant que c'est entièrement ta faute. Ce n'est pas entièrement ta faute.`; },
  c: [
    ['Remplir un constat calmement', (s, c) => { const a = r4Find(c.id); if (a && a.ins) return ['Constat rempli, assurances prévenues. Tu as gardé ton calme. L\'autre a crié tout seul pendant vingt minutes.', 'g']; const f = r4Cost(rnd(200, 600)); fx({ money: -f }); return [`Constat rempli. Sans bonne assurance, la réparation est pour toi : ${fmt(f)}.`, 'n']; }],
    ['Lui répondre sur le même ton', () => { if (chance(.4)) { fx({ health: -5, happy: -4 }); return ['Ça a fini en bousculade. Quelqu\'un a filmé. Vous êtes ridicules tous les deux, mais toi plus.', 'b']; } fx({ happy: 3 }); return ['Tu as crié plus fort. Il est remonté dans sa voiture et il est parti. Tu n\'as pas de constat, mais tu as gagné.', 'n']; }],
    ['Partir discrètement', (s, c) => { if (chance(.35)) { const f = r4Cost(rnd(300, 900)); fx({ money: -f, happy: -6 }); return [`Il avait noté ta plaque. Délit de fuite : ${fmt(f)} d'amende et un dossier à l'assurance.`, 'b']; } return ['Tu es parti·e. Personne n\'a rien vu. Ta conscience, si.', 'n']; }]
  ] });

/* ================= LUXE ================= */
/* Contrefaçons : un achat de luxe peut être un faux */
buy = (orig => (it, how) => { const n0 = S.p.assets.length, r = orig(it, how); if (it.k === 'lux' && S.p.assets.length > n0 && yearNow() >= 1900 && chance(it.price < 20000 ? .08 : .04)) S.p.assets[S.p.assets.length - 1].fake = 1; return r; })(buy);
ACTIVITIES.push({ id: 'r4_sauvette', cat: 'foireux', ic: 'gem', from: 1970, n: () => yearNow() >= 1990 && !(S && S.uni === 'space') ? 'Acheter une « Rolex » à la sauvette' : 'Acheter une montre « en or » à la sauvette', d: 'Le luxe à prix cassé (très cassé)', w: 'free', ...ageReq(14), run: () => {
  if (lim('r4_sauvette', 1)) return ['Le vendeur a disparu. Les flics aussi le cherchent.', 'x'];
  const c = r4Cost(rnd(40, 120)); const e = pay(c); if (e) return [e, 'x'];
  const a = addAsset({ k: 'lux', n: yearNow() >= 1990 && S.uni !== 'space' ? 'Montre « Rolex » (à la sauvette)' : 'Montre « en or » (à la sauvette)', value: c, cost: c }); a.fake = 1;
  if (chance(.35)) { a.value = 1; return ['Le bracelet t\'a laissé une trace verte au poignet dès le lendemain. Et elle retarde de deux heures par jour.', 'b']; }
  fx({ happy: 4 }); return [`Tu as payé ${fmt(c)} pour une montre qui « vaut 10 000 ». Le vendeur t'a juré sur la tête de sa mère. Elle brille. Pour l'instant.`, 'n'];
} });

/* Collections */
const R4_COLL = [
  { id: 'pieces', from: -500, n: 'Collection de pièces anciennes', u: 'pièces', c: 120, g: .03 },
  { id: 'timbres', from: 1850, n: 'Collection de timbres', u: 'timbres', c: 60, g: .02 },
  { id: 'montres', from: 1900, n: 'Collection de montres', u: 'montres', c: 1500, g: .05 },
  { id: 'vinyles', from: 1955, n: 'Collection de vinyles', u: 'vinyles', c: 40, g: .04 },
  { id: 'sneakers', from: 1985, n: 'Collection de sneakers', u: 'paires', c: 250, g: .06 },
  { id: 'cartes', from: 1999, n: 'Collection de cartes Pokémon', u: 'cartes', c: 80, g: .07 }
];
ACTIVITIES.push({ id: 'r4_coll', cat: 'loisirs', ic: 'gem', n: 'Enrichir ta collection', d: 'Chiner, négocier, compléter', w: 'free', ...ageReq(10), ok: p => p.age >= 10 && R4_COLL.some(c => yearNow() >= c.from), run: () => {
  if (lim('r4_coll', 3)) return ['Tu as assez chiné cette année. Ta collection doit respirer.', 'x'];
  const L = R4_COLL.filter(c => yearNow() >= c.from), mine = S.p.assets.find(a => a.r4coll);
  if (mine) return r4CollBuy(mine, R4_COLL.find(c => c.id === mine.r4coll));
  queue('r4_coll_start', { opts: L.slice(-3).map(c => c.id) }); return ['', 'q'];
} });
ev({ id: 'r4_coll_start', title: 'Ta collection',
  t: () => 'Tu as décidé de te lancer dans une collection. Il faut choisir : ce sera ta passion, ta fierté, et le cauchemar de tes proches quand il faudra déménager.',
  c: [0, 1, 2].map(i => [(s, c) => { const d = R4_COLL.find(x => x.id === c.opts[i]); return d ? d.n : '—'; }, (s, c) => { const d = R4_COLL.find(x => x.id === c.opts[i]); if (!d) return ['Bon.', 'n']; const a = addAsset({ k: 'lux', n: d.n, value: 0, cost: 0 }); a.r4coll = d.id; a.g = d.g; a.v = .15; a.pcs = 0; return r4CollBuy(a, d); }, (s, c) => !!c.opts[i]]) });
function r4CollBuy(a, d) {
  const c = r4Cost(d.c * rnd(5, 15) / 10), p = S.p; if (p.age >= 18 && p.money < c) return [`Une nouvelle pièce coûte environ ${fmt(c)}. Ton compte dit non.`, 'x'];
  if (p.age >= 18) fx({ money: -c }); a.pcs = (a.pcs || 0) + 1; a.cost += c;
  const x = R();
  if (x < .08) { const v = r4Cost(d.c * rnd(20, 60)); a.value += v; fx({ happy: 15 }); return [`PÉPITE ! Dans un lot sans valeur, tu trouves une pièce rarissime pour ta collection. Estimée à ${fmt(v)}. Tu as crié dans la boutique.`, 'g']; }
  if (x < .18) { fx({ happy: -6 }); return [`Tu as acheté une pièce « rare » pour ta collection. C'était une réédition sans valeur. Le vendeur, lui, avait l'air ravi.`, 'b']; }
  a.value += Math.round(c * (.8 + R() * .5)); fx({ happy: rnd(3, 6) });
  if (a.pcs === 10 && !a.r4full) { a.r4full = 1; a.value = Math.round(a.value * 1.5); fx({ happy: 10 }); return [`${d.n} : complète ! ${a.pcs} pièces parfaitement rangées. Les collectionneurs t'écrivent. Sa valeur bondit à ${fmt(a.value)}.`, 'big']; }
  return [`${d.n} : une pièce de plus, ${a.pcs} au total. Tu les as regardées pendant une heure, en silence, avec amour.`, 'g'];
}

/* Cambriolage et assurance */
ev({ id: 'r4_cambriole', title: 'Cambriolage',
  init: () => { const L = S.p.assets.filter(a => a.k === 'lux' && a.value > 300); const a = pick(L); return { id: a && a.id }; },
  t: (s, c) => { const a = r4Find(c.id); return a ? `En rentrant, la porte est ouverte. Tiroirs vidés, matelas retourné. ${a.n} a disparu.${a.ins ? ' Heureusement, tu es assuré·e.' : ' Et tu n\'es pas assuré·e.'}` : 'Un cambriolage.'; },
  c: [
    ['Déclarer honnêtement', (s, c) => { const a = r4Find(c.id); if (!a) return ['Bon.', 'n']; S.p.assets = S.p.assets.filter(x => x !== a); if (a.ins) { const r = Math.round(a.value * (a.fake ? .03 : .9)); fx({ money: r }); return [a.fake ? `L'expert de l'assurance a découvert que c'était un faux. Remboursement : ${fmt(r)}. Double peine.` : `L'assurance rembourse ${fmt(r)}, après quatre mois et trente-deux formulaires.`, 'n']; } fx({ happy: -10 }); return ['Plainte déposée. La police t\'a dit « on vous rappelle ». Personne n\'a jamais rappelé.', 'b']; }],
    ['Gonfler la déclaration', (s, c) => { const a = r4Find(c.id); if (!a) return ['Bon.', 'n']; S.p.assets = S.p.assets.filter(x => x !== a); if (!a.ins) return ['Sans assurance, il n\'y a rien à gonfler. Tu as quand même déclaré une télé que tu n\'as jamais eue. Pour le principe.', 'n'];
      if (chance(.35)) { const f = r4Cost(3000); fx({ money: -f, happy: -10 }); return [`L'expert a trouvé tes factures « un peu trop fraîches ». Fraude à l'assurance : contrat résilié, ${fmt(f)} d'amende, et plus personne ne veut t'assurer.`, 'b']; }
      const r = Math.round(a.value * 1.6); fx({ money: r, happy: 5 }); return [`Tu as ajouté deux montres et un tableau imaginaires. L'assurance paie ${fmt(r)}. Tu dors moins bien.`, 'n']; }],
    ['Mener l\'enquête toi-même', (s, c) => { const a = r4Find(c.id); if (!a) return ['Bon.', 'n']; if (chance(.2)) { fx({ happy: 12 }); return [yearNow() >= 2005 ? `Tu as retrouvé ${a.n} en vente sur internet. Tu as prévenu la police, qui a cueilli le voleur. Tu te prends pour un détective.` : `Tu as retrouvé ${a.n} chez un brocanteur. Tu as prévenu la police, qui a cueilli le voleur. Tu te prends pour un détective.`, 'g']; } S.p.assets = S.p.assets.filter(x => x !== a); fx({ happy: -6 }); return ['Trois semaines à jouer les détectives. Tu soupçonnes ton voisin, ton facteur et ton beau-frère. Aucune piste.', 'b']; }]
  ] });

/* Frime : les faux amis */
ev({ id: 'r4_fauxami', title: 'Un vieil ami',
  init: () => ({ n: npc(null, Math.max(18, S.p.age - 3), S.p.age + 3).first }),
  t: (s, c) => `${c.n}, que tu n'avais pas vu depuis le collège, débarque avec des fleurs, des souvenirs émus et une proposition : « Un business en or, il me manque juste ${fmt(r4Cost(5000))}. Entre vieux amis… »`,
  c: [
    ['Prêter l\'argent', (s, c) => { const m = r4Cost(5000); if (S.p.money < m) return ['Tu n\'as pas cette somme. Bizarrement, il ne t\'a plus jamais rappelé.', 'n']; fx({ money: -m }); if (chance(.15)) { fx({ money: Math.round(m * 1.3) }); return ['Contre toute attente, il t\'a remboursé avec des intérêts. Il existe encore des gens honnêtes. Tu n\'en reviens pas.', 'g']; } fx({ happy: -10 }); return [`${c.n} a changé de numéro. Puis de ville. Ton argent aussi.`, 'b']; }],
    ['Refuser poliment', (s, c) => { fx({ happy: 2 }); return [`${c.n} est reparti avec ses fleurs. Tu n'as plus jamais eu de nouvelles. C'était donc ça, l'amitié.`, 'n']; }]
  ] });

/* ---------- Moteur annuel ---------- */
function r4Year() {
  const p = S.p; if (!p || S.dead) return;
  r4CarYear();
  const lux = p.assets.filter(a => a.k === 'lux' && a.value > 300);
  if (lux.length && yearNow() >= 1850 && chance(lux.some(a => a.r4cible) ? .25 : .03)) { lux.forEach(a => a.r4cible = 0); queue('r4_cambriole'); }
  if (p.flags.r4faux && chance(.4)) { p.flags.r4faux = 0; queue('r4_fauxami'); }
}
crimeYear = (orig => () => { orig(); r4Year(); })(crimeYear);
