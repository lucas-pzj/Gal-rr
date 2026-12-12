/* ===== GALÈRE v5.73 — biens, étape 2 : immobilier (le banquier et ton crédit, galères de proprio, faire construire,
   marchand de biens) et argent (découvert et surendettement, impôts et contrôle fiscal, prêts entre proches, arnaques). ===== */
const r5Cost = k => Math.round(k * crimeScale());
const r5Find = id => S.p.assets.find(a => a.id === id);
const r5Homes = () => S.p.assets.filter(a => a.k === 'home');

/* ================= IMMOBILIER ================= */
/* Le rendez-vous chez le banquier, à chaque achat immobilier à crédit */
buy = (orig => (it, how) => { const n0 = S.p.assets.length, r = orig(it, how); if (how === 'credit' && (it.k === 'home' || it.k === 'land') && S.p.assets.length > n0 && yearNow() >= 1950) queue('r5_banquier', { id: S.p.assets[S.p.assets.length - 1].id }); return r; })(buy);
ev({ id: 'r5_banquier', title: 'Le rendez-vous à la banque',
  t: (s, c) => { const a = r5Find(c.id); return a ? `Pour ${a.n}, ton conseiller bancaire te reçoit dans un bureau qui sent le café froid. Il te propose un taux « exceptionnel », une assurance emprunteur « indispensable » et un compte « premium » dont tu n'as pas besoin.` : 'La banque.'; },
  c: [
    ['Tout signer sans lire', (s, c) => { const a = r5Find(c.id); if (a) a.pay = Math.round(a.pay * 1.12); fx({ happy: 2 }); return ['Tu as signé quarante pages. Tu as maintenant une carte gold, une assurance pour ton chat, et des mensualités 12 % plus chères.', 'n']; }],
    ['Négocier sec', (s, c) => { const a = r5Find(c.id); if (chance(.5 + (S.p.st.smarts - 50) / 200)) { if (a) a.pay = Math.round(a.pay * .9); fx({ happy: 5 }); return ['Tu as sorti trois offres concurrentes. Le conseiller a transpiré, puis a baissé le taux. Mensualités en baisse de 10 %.', 'g']; } return ['Le conseiller a souri poliment et n\'a rien lâché. « Ce sont les conditions du marché. »', 'n']; }],
    ['Passer par un courtier', (s, c) => { const a = r5Find(c.id); const f = r5Cost(1500); if (S.p.money < f) return ['Le courtier coûte trop cher pour toi. Tu signes l\'offre de base.', 'n']; fx({ money: -f }); if (a) a.pay = Math.round(a.pay * .85); return [`Le courtier a pris ${fmt(f)}, mais il t'a trouvé un taux bien meilleur. Mensualités en baisse de 15 %.`, 'g']; }, () => yearNow() >= 1985]
  ] });
/* Actions sur un logement */
assetActions = (orig => a => {
  const L = orig(a), p = S.p, y = yearNow();
  if ((a.k === 'home' || a.k === 'land') && a.loan > 0 && y >= 1975) {
    if (!a.r5reneg || y - a.r5reneg >= 5) L.push({ n: 'Renégocier ton prêt', ic: 'cal', d: 'Les taux ont peut-être baissé', run: () => {
      a.r5reneg = y;
      if (loanRate() < .04 && chance(.65)) { a.pay = Math.round(a.pay * .85); fx({ happy: 5 }); return ['Ta banque a cédé, de peur que tu partes à la concurrence. Mensualités en baisse de 15 %.', 'g']; }
      return ['Ton banquier a ri, puis s\'est excusé d\'avoir ri. Pas de renégociation cette fois.', 'n'];
    } });
    L.push({ n: `Rembourser par anticipation`, ic: 'coin', d: `Reste ${fmt(a.loan)} à rembourser`, run: () => {
      const m = Math.min(p.money, a.loan); if (m < 1000) return ['Tu n\'as pas de quoi rembourser quoi que ce soit.', 'x'];
      const pen = Math.round(m * .03); fx({ money: -m }); a.loan -= m - pen; if (a.loan <= 0) { a.loan = 0; a.pay = 0; fx({ happy: 12 }); return [`Crédit soldé ! ${a.n} est entièrement à toi. La banque t'a quand même facturé ${fmt(pen)} de pénalités, pour le plaisir.`, 'big']; }
      a.pay = Math.round(a.pay * (a.loan / (a.loan + m - pen))); return [`Tu rembourses ${fmt(m)} d'un coup. Il reste ${fmt(a.loan)}. Ton banquier est triste.`, 'g'];
    } });
  }
  if (a.r5flip && a.cond < 80) L.push({ n: 'Retaper le bien', ic: 'gear', d: 'Marchand de biens : rénover pour revendre', run: () => {
    if (lim('r5ret' + a.id, 1)) return ['Les artisans sont déjà sur le chantier cette année. Patience.', 'x'];
    queue('r5_retape', { id: a.id }); return ['', 'q'];
  } });
  if (a.r5flip && a.cond >= 80) L.push({ n: 'Revendre avec plus-value', ic: 'coin', d: 'Le moment de vérité', run: () => { const m = 1.15 + R() * .35 - (y >= 2008 && y <= 2012 ? .2 : 0); fx({ happy: 6 }); return sell(a, m); } });
  return L;
})(assetActions);

/* Marchand de biens */
ACTIVITIES.push({ id: 'r5_flip', cat: 'maison', ic: 'home', from: 1950, n: 'Acheter un bien à retaper', d: 'Acheter pas cher, rénover, revendre cher', w: 'free', ok: p => p.age >= 21 && !p.prison, why: () => 'Dès 21 ans', run: () => {
  if (lim('r5_flip', 1)) return ['Un projet à la fois par an. Ton banquier insiste.', 'x'];
  const c = r5Cost(rnd(40000, 90000)); if (S.p.money < c) return [`Même la pire ruine coûte ${fmt(c)}. Tu n'as pas ça.`, 'x'];
  fx({ money: -c }); const n = pick(yearNow() >= 1990 ? ['Maison de ville « à rafraîchir »', 'Appartement « avec potentiel »', 'Longère « dans son jus »'] : ['Maison de ville « à rafraîchir »', 'Ferme « à restaurer »']);
  const a = addAsset({ k: 'home', n, value: Math.round(c * .9), cost: c, cond: rnd(10, 30) }); a.r5flip = 1;
  return [`Tu achètes : ${n}, pour ${fmt(c)}. « À rafraîchir », ça voulait dire : plus de toit, des fils qui pendent et un pigeon qui vit dans la salle de bain.`, 'n'];
} });
ev({ id: 'r5_retape', title: 'Le chantier',
  t: (s, c) => { const a = r5Find(c.id); return a ? `Chantier de ${a.n}. Ton artisan te regarde : « Bon, on a un petit souci. » Derrière lui, un mur entier vient de tomber.` : 'Le chantier.'; },
  c: [
    ['Payer un pro pour tout refaire', (s, c) => { const a = r5Find(c.id); if (!a) return ['Bon.', 'n']; const f = Math.round(a.cost * .25); if (S.p.money < f) return [`Il faudrait ${fmt(f)}. Tu ne les as pas.`, 'x']; fx({ money: -f }); a.cond = Math.min(100, a.cond + rnd(40, 60)); a.value = Math.round(a.value * 1.3); return [`Les pros ont tout refait. Ça a coûté ${fmt(f)}, mais c'est magnifique. Le pigeon a été relogé.`, 'g']; }],
    ['Le faire toi-même', (s, c) => { const a = r5Find(c.id); if (!a) return ['Bon.', 'n']; const f = Math.round(a.cost * .08); fx({ money: -f, health: -rnd(2, 8) }); if (chance(.35)) { a.cond = Math.min(100, a.cond + 10); return ['Tu as percé une canalisation, puis tu t\'es coincé le dos. Les vidéos de tutos t\'ont menti. Petits progrès.', 'b']; } a.cond = Math.min(100, a.cond + rnd(30, 45)); a.value = Math.round(a.value * 1.2); return ['Six mois de week-ends, des ampoules aux mains, mais tu l\'as fait. Tu regardes ton mur comme une œuvre d\'art.', 'g']; }],
    ['Engager un artisan au black', (s, c) => { const a = r5Find(c.id); if (!a) return ['Bon.', 'n']; const f = Math.round(a.cost * .12); fx({ money: -f }); if (chance(.4)) return [`L'artisan a pris l'acompte de ${fmt(f)} et a disparu. Son numéro n'existe plus. Le mur est toujours par terre.`, 'b']; a.cond = Math.min(100, a.cond + rnd(35, 50)); a.value = Math.round(a.value * 1.25); return ['Pas de facture, pas de garantie, mais un travail correct. Tu croises les doigts pour que rien ne casse.', 'n']; }]
  ] });

/* Faire construire */
ACTIVITIES.push({ id: 'r5_build', cat: 'maison', ic: 'home', from: 1920, n: () => S.p.flags.r5b ? 'Ton chantier de construction' : 'Faire construire ta maison', d: () => S.p.flags.r5b ? `Démarré en ${S.p.flags.r5b.y0}` : 'Terrain, permis, chantier interminable', w: 'free', ok: p => p.age >= 21 && !p.prison, why: () => 'Dès 21 ans', run: () => {
  const b = S.p.flags.r5b;
  if (b) return [`Ton chantier avance à son rythme : ${b.step}/4. Le chef de chantier dit « fin de mois ». Il ne précise pas lequel.`, 'n'];
  queue('r5_build_plan'); return ['', 'q'];
} });
ev({ id: 'r5_build_plan', title: 'Faire construire',
  t: () => 'Tu as trouvé un terrain. Il faut choisir les plans de ta future maison. Chaque architecte te jure que ce sera prêt dans un an.',
  c: [
    [() => `Maison simple (${fmt(r5Cost(120000))})`, () => r5BuildStart('simple', r5Cost(120000))],
    [() => `Maison familiale avec jardin (${fmt(r5Cost(220000))})`, () => r5BuildStart('famille', r5Cost(220000))],
    [() => `Villa d'architecte (${fmt(r5Cost(600000))})`, () => r5BuildStart('archi', r5Cost(600000))]
  ] });
function r5BuildStart(t, c) {
  const p = S.p, down = Math.round(c * .3);
  if (p.money < down) return [`Il faut au moins ${fmt(down)} d'apport pour lancer le chantier.`, 'x'];
  if (p.money < c && !hasIncome()) return ['La banque refuse de financer le reste : pas de revenus réguliers.', 'x'];
  const cash = Math.min(p.money, c); fx({ money: -cash }); p.flags.r5b = { t, c, loan: c - cash, y0: yearNow(), step: 0 };
  return [`Premier coup de pelleteuse ! ${c - cash > 0 ? `La banque finance ${fmt(c - cash)}. ` : ''}Le chef de chantier te serre la main : « Dans un an, vous dormez dedans. »`, 'g'];
}
const R5_NAMES = { simple: 'Maison neuve de plain-pied', famille: 'Maison familiale avec jardin', archi: 'Villa d\'architecte' };
function r5BuildYear() {
  const p = S.p, b = p.flags.r5b; if (!b) return;
  const x = R();
  if (b.step === 0 && x < .3) { say(yearNow() >= 1950 ? 'Ton permis de construire est bloqué : un voisin a fait un recours parce que ta maison « gâche sa vue sur le transformateur ». Le chantier est à l\'arrêt.' : 'L\'administration réclame encore des papiers. Le chantier attend.', 'b', 'Chantier'); return; }
  if (x < .5 && b.step > 0) { queue('r5_build_ev'); return; }
  b.step++;
  if (b.step >= 4) {
    const a = addAsset({ k: 'home', n: R5_NAMES[b.t], value: Math.round(b.c * 1.1), cost: b.c, cond: 100 });
    if (b.loan) { a.loan = b.loan; a.pay = Math.round(b.loan * (1 + loanRate() * 10) / 20); }
    p.assets.forEach(x => x.main = false); a.main = true; p.home = 'own'; p.flags.r5b = null; fx({ happy: 15 });
    say(`Remise des clés ! ${a.n} est enfin terminée, ${yearNow() - b.y0} ans après le premier coup de pelleteuse. Tu y emménages. Il manque encore les poignées de porte.`, 'big', 'Chantier');
  } else say(['', 'Les fondations sont coulées. Tu passes le week-end à regarder du béton sécher. C\'est fascinant.', 'Les murs sont montés ! Tu te promènes dans ce qui sera ton salon en imaginant le canapé.', 'Le toit est posé. Tu peux enfin dire « ma maison ». Sans les fenêtres, mais quand même.'][b.step], 'g', 'Chantier');
}
ev({ id: 'r5_build_ev', title: 'Le chantier patine',
  init: () => ({ k: pick(['disparu', 'malfacon', 'surcout']) }),
  t: (s, c) => c.k === 'disparu' ? 'Le plombier a disparu. Plus de réponse, plus de camionnette. Il a laissé une clé à molette et un sandwich entamé.' : c.k === 'malfacon' ? 'En visitant le chantier, tu remarques que l\'escalier mène… au plafond. Il n\'y a pas d\'étage.' : `Le chef de chantier t'annonce un « léger dépassement » : ${fmt(r5Cost(15000))} de plus. Il ne te regarde pas dans les yeux.`,
  c: [
    ['Hausser le ton', (s, c) => { const b = S.p.flags.r5b; if (chance(.5)) { if (b) b.step++; fx({ happy: 3 }); return ['Tu as crié, tapé du poing, menacé d\'avocat. Le lendemain, trois ouvriers étaient sur le chantier. Ça marche, parfois.', 'g']; } fx({ happy: -4 }); return ['Le chef de chantier s\'est vexé. Il a mis ton chantier « en pause technique ». Personne ne sait ce que ça veut dire.', 'b']; }],
    ['Payer et prendre ton mal en patience', (s, c) => { const f = c.k === 'surcout' ? r5Cost(15000) : r5Cost(4000); fx({ money: -f }); const b = S.p.flags.r5b; if (b) b.step++; return [`Tu as payé ${fmt(f)} de plus. Le chantier repart. Tu commences à comprendre pourquoi tes parents n'ont jamais fait construire.`, 'n']; }]
  ] });

/* Galères de proprio */
ev({ id: 'r5_dessous', a: [22, 90], w: 1, from: 1950, if: s => r5Homes().some(a => a.main), title: 'Le voisin du dessous',
  t: () => 'Ton voisin du dessous sonne, furieux, une serpillière à la main : il pleut dans sa cuisine. La fuite vient de chez toi. Ton lave-linge a choisi la liberté.',
  c: [
    ['Faire jouer l\'assurance', () => { const a = r5Homes().find(x => x.main); if (a && a.ins) return ['Constat dégât des eaux, expert, formulaires. Six mois plus tard, tout est réglé. Ton voisin te dit bonjour à nouveau.', 'g']; const f = r5Cost(rnd(1500, 4000)); fx({ money: -f }); return [`Pas assuré·e pour ça. Tu paies la cuisine du voisin : ${fmt(f)}. Il en a profité pour choisir un plan de travail en marbre.`, 'b']; }],
    ['Accuser la tuyauterie de l\'immeuble', () => { if (chance(.4)) return ['Le syndic a validé : c\'est la colonne d\'eau commune. C\'est la copro qui paie. Victoire de mauvaise foi.', 'g']; const f = r5Cost(rnd(2000, 5000)); fx({ money: -f, happy: -4 }); return [`Le plombier a retrouvé le tuyau de ta machine, arraché. Tu paies tout, avec les frais d'expertise : ${fmt(f)}.`, 'b']; }]
  ] });
ev({ id: 'r5_merule', a: [25, 90], w: 1, from: 1900, once: true, if: s => r5Homes().length > 0, title: 'Un champignon dans les murs',
  init: () => ({ id: pick(r5Homes()).id }),
  t: (s, c) => { const a = r5Find(c.id); return a ? `Une odeur de cave et des taches brunes dans ${a.n}. Le diagnostiqueur pâlit : « C'est de la mérule. Le champignon qui mange les maisons. »` : 'Un champignon.'; },
  c: [
    ['Tout traiter tout de suite', (s, c) => { const a = r5Find(c.id); if (!a) return ['Bon.', 'n']; const f = Math.round(a.value * .1); fx({ money: -f }); return [`Traitement complet : ${fmt(f)}. Ta maison est sauvée. Ton compte en banque, un peu moins.`, 'n']; }],
    ['Repeindre par-dessus', (s, c) => { const a = r5Find(c.id); if (!a) return ['Bon.', 'n']; a.cond = Math.max(0, a.cond - 40); a.value = Math.round(a.value * .7); return ['Un coup de peinture, et on n\'y voit plus rien. Pendant six mois. Puis le plancher a cédé. La maison a perdu 30 % de sa valeur.', 'b']; }],
    ['Vendre vite, sans rien dire', (s, c) => { const a = r5Find(c.id); if (!a) return ['Bon.', 'n']; if (chance(.4)) { const f = r5Cost(20000); fx({ money: -f }); S.p.assets = S.p.assets.filter(x => x !== a); return [`Vendu… puis l'acheteur a découvert la mérule. Procès pour vice caché : tu lui verses ${fmt(f)}.`, 'b']; } return sell(a, .85); }]
  ] });

/* ================= ARGENT ================= */
/* Découvert et surendettement */
function r5MoneyYear() {
  const p = S.p, y = yearNow(); if (p.age < 18 || y < 1950) return;
  if (p.money < 0) {
    p.flags.r5neg = (p.flags.r5neg || 0) + 1;
    const ag = Math.round(-p.money * .16 + r5Cost(80)); fx({ money: -ag });
    if (p.flags.r5neg === 1) queue('r5_decouvert');
    else if (p.flags.r5neg === 3 && y >= 1990 && !p.flags.r5surend) queue('r5_surendet');
    else say(`Agios et frais de découvert : ${fmt(ag)}. Ta banque gagne de l'argent sur l'argent que tu n'as pas.`, 'b', 'Banque');
  } else if (p.flags.r5neg) { p.flags.r5neg = 0; if (p.flags.r5interdit) { p.flags.r5interdit = 0; say('Tu es sorti·e du rouge. Ton interdiction bancaire est levée. Ton banquier te rappelle même en souriant.', 'g', 'Banque'); } }
}
ev({ id: 'r5_decouvert', title: 'Dans le rouge',
  t: () => `Ton compte est à ${fmt(S.p.money)}. Ton conseiller t'appelle, la voix grave : « Il faudrait qu'on parle. » En fond, tu l'entends calculer les agios.`,
  c: [
    ['Promettre de te serrer la ceinture', () => { S.p.flags.lifestyle = Math.max(0, (S.p.flags.lifestyle || 0) - 2000); fx({ happy: -4 }); return ['Pâtes, plus de sorties, plus de livraisons. Tu as découvert que tu sais cuisiner trois plats. Tous à base de pâtes.', 'n']; }],
    ['Demander un crédit pour boucher le trou', () => { if (!hasIncome()) return ['« Sans revenus, je ne peux rien pour vous. » Il raccroche. Tu restes dans le rouge.', 'b']; const m = Math.round(-S.p.money + r5Cost(500)); fx({ money: m }); const b = bk(); b.debt = (b.debt || 0) + Math.round(m * 1.1); b.rate = b.rate || .09; return [`La banque te prête ${fmt(m)} pour combler le découvert. Tu as remplacé un trou par un autre trou, mais avec des mensualités.`, 'n']; }],
    ['Ignorer ses appels', () => { S.p.flags.r5interdit = 1; fx({ happy: -2 }); return ['Tu ne décroches plus. Lettre recommandée : interdit bancaire. Plus de chéquier, plus de carte, et un regard très froid au guichet.', 'b']; }]
  ] });
ev({ id: 'r5_surendet', title: 'Surendettement',
  t: () => 'Trois ans dans le rouge. Les relances s\'empilent sur la table de la cuisine. Une assistante sociale te parle du dossier de surendettement à la Banque de France.',
  c: [
    ['Déposer un dossier', () => { const p = S.p; p.flags.r5surend = 1; const b = bk(); b.debt = Math.round((b.debt || 0) * .6); p.money = Math.max(p.money, 0); p.flags.r5neg = 0; fx({ happy: 4 }); return ['Dossier accepté. Une partie des dettes est effacée, le reste étalé sur des années. Tu es fiché·e, mais tu respires enfin.', 'g']; }],
    ['Tout vendre pour rembourser', () => { const p = S.p, A = p.assets.filter(a => a.k !== 'place').sort((a, b) => b.value - a.value); let n = 0; while (p.money < 0 && A.length) { const a = A.shift(); sell(a, .8); n++; } fx({ happy: -6 }); return [n ? `Tu as vendu ${n} bien${n > 1 ? 's' : ''} à la va-vite pour combler le trou. Tu repars de zéro. Léger, au moins.` : 'Tu n\'avais rien à vendre. Tu restes dans le rouge.', n ? 'n' : 'b']; }]
  ] });

/* Impôts */
ev({ id: 'r5_impots', a: [20, 85], w: 2, from: 1960, if: s => !!(s.p.job || s.p.retired) && !s.p.prison, title: 'La déclaration d\'impôts',
  t: () => `C'est la saison de la déclaration d'impôts. ${yearNow() >= 2010 ? 'Le site plante une fois sur deux' : 'Le formulaire fait douze pages'}, et une case mystérieuse te demande tes « revenus fonciers non professionnels exceptionnels ».`,
  c: [
    ['Tout déclarer honnêtement', () => { fx({ happy: -1 }); return [pick(['Tout est déclaré. Tu paies ce que tu dois. Tu te sens honnête et pauvre à la fois.', 'Déclaration envoyée à 23 h 58, deux minutes avant la limite. Tu fêtes ça comme une victoire.']), 'n']; }],
    ['Payer un conseiller pour optimiser', () => { const f = r5Cost(800), g = r5Cost(rnd(500, 3000)); fx({ money: g - f }); return [`Le conseiller a trouvé des niches fiscales dont tu ignorais l'existence. Coût : ${fmt(f)}. Économie : ${fmt(g)}. ${g > f ? 'Bien joué.' : 'Bon, le calcul n\'est pas génial.'}`, g > f ? 'g' : 'n']; }, () => yearNow() >= 1975],
    ['« Oublier » quelques revenus', () => { const g = r5Cost(rnd(1000, 4000)); fx({ money: g, happy: 2 }); S.p.flags.r5fraude = (S.p.flags.r5fraude || 0) + 1; return [`Tu as « oublié » quelques revenus. Ça fait ${fmt(g)} de gagné. Pour l'instant. Le fisc a une très bonne mémoire.`, 'n']; }]
  ] });
ev({ id: 'r5_redress', title: 'Contrôle fiscal',
  t: () => 'Une lettre du fisc, avec un tampon rouge : « Avis de vérification ». Un inspecteur viendra examiner tes déclarations des trois dernières années. Il a l\'air d\'aimer son travail.',
  c: [
    ['Tout reconnaître', () => { const p = S.p, f = r5Cost(4000) * (p.flags.r5fraude || 1); fx({ money: -f, happy: -6 }); p.flags.r5fraude = 0; return [`Tu as tout avoué. Redressement : ${fmt(f)}, avec les pénalités. L'inspecteur t'a serré la main. Toi, tu n'avais pas envie.`, 'b']; }],
    ['Contester avec un avocat fiscaliste', () => { const p = S.p, av = r5Cost(3000); fx({ money: -av }); if (chance(.4)) { p.flags.r5fraude = 0; return [`L'avocat a trouvé un vice de procédure. Contrôle annulé. Ses honoraires : ${fmt(av)}. Tu ne sais pas si tu as gagné.`, 'g']; } const f = r5Cost(6000) * (p.flags.r5fraude || 1); fx({ money: -f }); p.flags.r5fraude = 0; return [`Contestation rejetée. Redressement majoré : ${fmt(f)}, plus l'avocat. La leçon coûte cher.`, 'b']; }]
  ] });

/* Prêter de l'argent à un proche */
relActions = (orig => r => {
  const L = orig(r), p = S.p; if (!r.alive || p.age < 18 || !['friend', 'sib', 'cousin', 'kid', 'au', 'parent', 'coloc'].includes(r.type) || r.age < 18) return L;
  if (r.r5owe) L.push({ n: `Réclamer ton argent (${fmt(r.r5owe.m)})`, d: `Prêté en ${r.r5owe.y}`, run: () => { if (lim('r5rec' + r.id, 1)) return ['Tu as déjà réclamé cette année. Ça devient gênant.', 'x']; queue('r5_reclame', { id: r.id }); return ['', 'q']; } });
  else L.push({ n: 'Lui prêter de l\'argent', d: 'Entre proches, ça se rembourse… non ?', menu: () => [500, 2000, 10000].map(k => r5Cost(k)).map(m => ({ n: `Prêter ${fmt(m)}`, run: () => {
    if (p.money < m) return ['Tu n\'as pas cette somme.', 'x']; fx({ money: -m }); r.r5owe = { m, y: yearNow() }; r.rel = clamp(r.rel + 6);
    return [`Tu prêtes ${fmt(m)} à ${r.first}. « Je te rends ça le mois prochain, promis. » Tu as entendu ça quelque part.`, 'n'];
  } })) });
  return L;
})(relActions);
ev({ id: 'r5_reclame', title: 'L\'argent prêté',
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.id); return r && r.r5owe ? ag(r, `Tu abordes le sujet avec ${r.first} : les ${fmt(r.r5owe.m)} prêtés en ${r.r5owe.y}. ${r.first} est soudain très intéressé par ses chaussures.`, `Tu abordes le sujet avec ${r.first} : les ${fmt(r.r5owe.m)} prêtés en ${r.r5owe.y}. ${r.first} est soudain très intéressée par ses chaussures.`) : 'L\'argent prêté.'; },
  c: [
    ['Insister gentiment', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (!r || !r.r5owe) return ['Bon.', 'n']; if (chance(.45)) { fx({ money: r.r5owe.m, happy: 6 }); r.r5owe = null; return [`${r.first} te rembourse tout, avec un mot d'excuse. Tu avais fini par oublier. Enfin, non.`, 'g']; } r.rel = clamp(r.rel - 4); return [`« Le mois prochain, promis. » Tu l'as déjà entendue, celle-là.`, 'n']; }],
    ['Exiger un échéancier', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (!r || !r.r5owe) return ['Bon.', 'n']; const h = Math.round(r.r5owe.m / 2); fx({ money: h }); r.r5owe.m -= h; r.rel = clamp(r.rel - 8); return [`${r.first} te rembourse la moitié, en grimaçant. L'ambiance est un peu froide maintenant. Mais tu as ${fmt(h)}.`, 'n']; }],
    ['Effacer la dette', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (!r || !r.r5owe) return ['Bon.', 'n']; r.r5owe = null; r.rel = clamp(r.rel + 12); fx({ happy: 3 }); return [`« Laisse tomber, c'est cadeau. » ${r.first} t'a serré dans ses bras. Ça valait peut-être le prix.`, 'g']; }]
  ] });
function r5LoanYear() { for (const r of S.p.rels) if (r.alive && r.r5owe && chance(.15)) { fx({ money: r.r5owe.m }); say(`${r.first} t'a remboursé les ${fmt(r.r5owe.m)} sans que tu demandes. Il existe encore des gens bien.`, 'g', 'Argent'); r.r5owe = null; } }

/* Arnaques */
ev({ id: 'r5_arnaque', a: [18, 90], w: 2, from: 1900, if: s => !s.p.prison && s.p.money > r5Cost(1000), title: 'Une offre en or',
  init: () => { const y = yearNow(); return { k: y >= 2012 ? pick(['banque', 'crypto', 'prince']) : y >= 1998 ? pick(['prince', 'ponzi']) : pick(['ponzi', 'heritage']) }; },
  t: (s, c) => ({
    banque: 'Ton téléphone sonne. « Bonjour, service fraude de votre banque. Des paiements suspects sont en cours. Pour les bloquer, donnez-moi le code que vous allez recevoir par SMS. »',
    crypto: 'Une célébrité (enfin, sa photo) te recommande une cryptomonnaie qui « fait x100 en un mois, garanti ». Il suffit d\'envoyer de l\'argent sur une plateforme au nom imprononçable.',
    prince: 'Un mail d\'un prince en exil : il doit sortir 18 millions de son pays et a besoin de ton compte. Contre 30 %. Il te faut juste avancer les « frais de dossier ».',
    ponzi: 'Un conseiller très élégant te propose un placement à 20 % par an, « sans aucun risque ». Tous ses clients sont ravis. Ceux qui sont arrivés en premier, surtout.',
    heritage: 'Une lettre d\'un notaire inconnu : un lointain parent t\'a légué une fortune. Il faut juste régler les « droits de succession » d\'avance, en liquide.'
  })[c.k],
  c: [
    ['Foncer', (s, c) => { const p = S.p, m = Math.min(Math.max(0, p.money), r5Cost(rnd(2000, 12000))); if (c.k === 'ponzi' && chance(.3)) { fx({ money: Math.round(m * .4), happy: 6 }); return ['Les premiers intérêts arrivent, énormes. Tu en parles à tes amis. Puis le conseiller disparaît. Tu as eu de la chance : tu étais arrivé·e tôt, tu as récupéré un peu.', 'n']; } fx({ money: -m, happy: -15 }); return [`Envolés : ${fmt(m)}. ${c.k === 'banque' ? 'Le « service fraude », c\'était la fraude.' : c.k === 'crypto' ? 'La plateforme a fermé du jour au lendemain. La célébrité n\'en avait jamais entendu parler.' : c.k === 'prince' ? 'Le prince a demandé d\'autres frais, puis d\'autres. Puis plus rien.' : c.k === 'ponzi' ? 'Le conseiller élégant est parti au soleil avec l\'argent de tout le monde.' : 'Le notaire n\'existait pas. Le parent non plus.'}`, 'b']; }],
    ['Flairer l\'arnaque', (s, c) => { if (chance(.85)) { fx({ happy: 4 }); return [c.k === 'banque' ? 'Tu as raccroché et appelé ta vraie banque. « Surtout ne donnez jamais ce code. » Arnaque évitée.' : 'Tu as senti l\'embrouille à des kilomètres. Signalé, supprimé. Tu te sens très fort·e.', 'g']; } return ['Tu as hésité longtemps, puis tu as laissé tomber. Dans le doute.', 'n']; }]
  ] });

/* ---------- Moteur annuel ---------- */
function r5Year() {
  const p = S.p; if (!p || S.dead) return;
  r5BuildYear(); r5MoneyYear(); r5LoanYear();
  if (p.flags.r5fraude && chance(.12 * p.flags.r5fraude)) queue('r5_redress');
}
crimeYear = (orig => () => { orig(); r5Year(); })(crimeYear);
