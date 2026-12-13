/* ===== GALÈRE v5.92 — le commerce en vraie carrière : vendeur·se en magasin, caissier·ère, commercial·e terrain,
   agent immobilier. Le quotidien (clients, soldes, Black Friday, inventaire, démarchage, visites), la progression
   (objectifs, primes, concours de vente, jusqu'à directeur régional ou directeur commercial), les galères (vols, braquage,
   objectifs intenables, plan social, burn-out, crise de l'immobilier) et ton propre commerce. ===== */
Object.assign(PRO_JOBS, { vendeur: 'com', caisse: 'com', commercial: 'com', immo: 'com' });
PRO_MULT.com = [1, 1.2, 1.5, 2, 3];
const r23PC = () => { const j = S.p.job; return j && proOf(j) === 'com' ? proEnsure(j) : null; };
const isCom = s => !!(s.p.job && proOf(s.p.job) === 'com');
const r23Is = id => !!(S.p.job && S.p.job.id === id);
PRO_INIT.com = j => ({ ventes: 0, obj: 10, primes: 0, own: null, vols: 0, rep: [12, 30, 50][j.lvl || 0] || 12 });
const R23_T = {
  vendeur: [['Vendeur', 'Vendeuse'], ['Vendeur confirmé', 'Vendeuse confirmée'], ['Chef de rayon', 'Cheffe de rayon'], ['Directeur de magasin', 'Directrice de magasin'], ['Directeur régional', 'Directrice régionale']],
  caisse: [['Caissier', 'Caissière'], ['Caissier principal', 'Caissière principale'], ['Responsable des caisses', 'Responsable des caisses'], ['Chef de secteur', 'Cheffe de secteur'], ['Directeur de magasin', 'Directrice de magasin']],
  commercial: [['Commercial junior', 'Commerciale junior'], ['Commercial', 'Commerciale'], ['Commercial grands comptes', 'Commerciale grands comptes'], ['Responsable des ventes', 'Responsable des ventes'], ['Directeur commercial', 'Directrice commerciale']],
  immo: [['Négociateur immobilier', 'Négociatrice immobilière'], ['Agent immobilier', 'Agente immobilière'], ['Agent immobilier confirmé', 'Agente immobilière confirmée'], ['Responsable d\'agence', 'Responsable d\'agence'], ['Directeur de réseau', 'Directrice de réseau']]
};
PRO_TITLES.com = (j, r) => j.pc && j.pc.own ? G(`Gérant de ${j.pc.own}`, `Gérante de ${j.pc.own}`) : gt((R23_T[j.id] || R23_T.vendeur)[r]);
PRO_ROWS.com = (j, pc) => kv(j.id === 'immo' ? 'Biens vendus cette année' : j.id === 'commercial' ? 'Contrats signés cette année' : 'Ventes notables cette année', `${pc.ventes} / ${pc.obj} (objectif)`) + (pc.primes ? kv('Primes touchées', fmt(pc.primes)) : '') + (pc.own ? kv('Ton commerce', esc(pc.own)) : '');
const r23Sale = (pc, n, prime) => { pc.ventes += n; pc.rep = clamp(pc.rep + n); if (prime) { const g = EM(prime); fx({ money: g }); pc.primes += g; } };

/* ---------- Les actions ---------- */
PRO_ACTS.com = (j, pc) => {
  const L = [], y = yearNow(), id = j.id;
  if (id === 'vendeur' || id === 'caisse') {
    L.push({ n: id === 'caisse' ? 'Faire ta journée en caisse' : 'Faire ta journée en magasin', d: 'Clients, imprévus, coups de rush', ic: 'clock', run: () => { if (lim('r23jour', 4)) return ['Tes pieds réclament un jour de repos.', 'x']; queue('r23_client'); return proAct(pc, ['', 'q']); } });
    L.push({ n: y >= 2013 ? 'Les soldes et le Black Friday' : 'Les soldes', d: 'La cohue, deux fois par an', ic: 'bag2', run: () => { if (lim('r23soldes', 1)) return ['Les soldes, c\'est déjà fait cette année. Ton dos s\'en souvient.', 'x']; queue('r23_soldes'); return proAct(pc, ['', 'q']); } });
    L.push({ n: 'Faire l\'inventaire', d: 'Compter chaque article, jusqu\'à minuit', ic: 'book', run: () => { if (lim('r23inv', 1)) return ['L\'inventaire, c\'est une fois par an. Heureusement.', 'x']; pc.rep = clamp(pc.rep + 2); fx({ happy: -3 }); return proAct(pc, [pick(['Inventaire jusqu\'à 1 heure du matin. Il manque 47 paires de chaussettes. Personne ne sait où elles sont.', 'Tu comptes 3 000 articles. Le logiciel en compte 3 012. Tu recomptes. Il en compte 3 008.', 'L\'inventaire révèle un carton de produits de 2009 au fond de la réserve. Personne ne savait.']), 'n']); } });
  }
  if (id === 'commercial') {
    L.push({ n: y >= 1990 ? 'Démarcher un client' : 'Faire ta tournée de représentant', d: 'Le rendez-vous, le pitch, la signature (ou pas)', ic: 'briefcase', run: () => { if (lim('r23demarche', 4)) return ['Ton carnet de rendez-vous est plein. Ton estomac aussi, des repas d\'affaires.', 'x']; queue('r23_prospect'); return proAct(pc, ['', 'q']); } });
    if (pc.rank >= 2) L.push({ n: 'Négocier un grand compte', d: 'Le contrat de l\'année', ic: 'star', danger: 1, run: () => { if (lim('r23gc', 1)) return ['Un grand compte par an, c\'est déjà énorme.', 'x']; queue('r23_grandcompte'); return proAct(pc, ['', 'q']); } });
  }
  if (id === 'immo') {
    L.push({ n: 'Faire visiter un bien', d: 'Des acheteurs, un appartement, ta commission', ic: 'home', run: () => { if (lim('r23visite', 4)) return ['Plus de visites cette année, tes clés sont toutes rangées.', 'x']; queue('r23_visite'); return proAct(pc, ['', 'q']); } });
    L.push({ n: 'Décrocher un mandat', d: 'Convaincre un propriétaire de vendre avec toi', ic: 'gavel', run: () => { if (lim('r23mandat', 3)) return ['Tous les propriétaires du quartier ont déjà reçu ta carte.', 'x']; if (chance(.4 + pc.rep / 250)) { pc.rep = clamp(pc.rep + 3); return proAct(pc, [pick(['Le propriétaire signe un mandat exclusif. Tu lui as promis une vente en trois mois. Tu l\'espères aussi.', 'Une vieille dame te confie la vente de sa maison, parce que tu lui rappelles son petit-fils. Tu acceptes le compliment.']), 'g']); } return proAct(pc, ['Le propriétaire préfère l\'agence d\'en face, qui lui promet un prix délirant.', 'n']); } });
  }
  if (id === 'vendeur' || id === 'commercial') L.push({ n: 'Participer au concours de vente', d: 'Le voyage au soleil pour le meilleur', ic: 'trophy', run: () => { if (lim('r23concours', 1)) return ['Un concours par an.', 'x']; if (chance(.15 + pc.ventes / 60 + pc.rep / 300)) { fx({ happy: 15 }); pc.rep = clamp(pc.rep + 5); return proAct(pc, [y >= 1970 ? 'Tu gagnes le concours de vente ! Une semaine à Marrakech, tout compris, avec les autres gagnants et le directeur.' : 'Tu gagnes le concours de vente ! Une montre en or, remise par le patron en personne.', 'big']); } return proAct(pc, ['Tu finis troisième du concours. Le premier a vendu à sa propre famille. Tout le monde le sait.', 'n']); } });
  if (pc.rank >= 3 && !pc.own && y >= 1900) L.push({ n: id === 'immo' ? 'Ouvrir ta propre agence' : id === 'commercial' ? 'Monter ta boîte de distribution' : 'Ouvrir ta propre boutique', d: `Ta mise : ${fmt(EM(80000))}`, ic: 'home', danger: 1, run: () => {
    const c = EM(80000); if (S.p.money < c) return [`Il te faut ${fmt(c)}.`, 'x'];
    fx({ money: -c }); const n = id === 'immo' ? `Agence ${S.p.last} Immobilier` : id === 'commercial' ? `${S.p.last} Distribution` : `Boutique ${S.p.last}`;
    pc.own = n; addAsset({ k: 'biz', n, value: c, cost: c, margin: .12 + pc.rep / 800 }); proRetitle(j); fx({ happy: 12 });
    return proAct(pc, [`Tu ouvres ${n}. Ton nom sur la vitrine, tes clés dans ta poche, et toutes les factures sur ton bureau.`, 'big']); } });
  return L;
};

/* ---------- L'année : objectifs, primes, galères ---------- */
PRO_YEAR.com = (j, pc) => {
  const y = yearNow(), id = j.id;
  if (pc.ventes >= pc.obj) { const g = Math.round(j.salary * (.05 + (pc.ventes - pc.obj) / pc.obj * .1)); fx({ money: g, happy: 6 }); pc.primes += g; pc.rep = clamp(pc.rep + 5); say(`Objectif atteint : ${pc.ventes} sur ${pc.obj}. Prime de fin d'année : ${fmt(g)}.`, 'g', 'Commerce'); }
  else if (pc.ventes < pc.obj / 2) { pc.rep = clamp(pc.rep - 6); say(`Objectif raté : ${pc.ventes} sur ${pc.obj}. Ton chef te convoque pour un « point ».`, 'b', 'Commerce'); }
  pc.obj = Math.max(6, Math.round(pc.obj * (pc.ventes >= pc.obj ? 1.15 : 1))); pc.ventes = 0;
  const L = [];
  if (id === 'vendeur' || id === 'caisse') { L.push('r23_vol'); if (y >= 1950) L.push('r23_braquage'); if (y >= 2015 && id === 'caisse') L.push('r23_automate'); }
  if (id === 'commercial') L.push('r23_objectifs');
  if (id === 'immo' && (y === 2008 || y === 2009 || y === 1991 || y === 2023)) L.push('r23_crise');
  if (y >= 1980 && !pc.own && chance(.35)) L.push('r23_plan');
  if (pc.obj >= 14) L.push('r23_burnout');
  if (L.length && chance(.35)) queue(pick(L));
};

/* ---------- Événements : le quotidien ---------- */
ev({ id: 'r23_client', title: 'Un client', keep: true, if: isCom,
  init: () => ({ k: pick(['relou', 'pressé', 'gentil', 'remboursement']) }),
  t: (s, c) => r23Is('caisse') ? ({ relou: 'Une cliente conteste le prix d\'un paquet de pâtes en promo depuis dix minutes. Il y a vingt personnes derrière elle.', pressé: 'Un client pose ses trois articles sur le tapis de la caisse « moins de 10 articles » avec un chariot plein derrière lui.', gentil: 'Une petite mamie te raconte sa semaine en sortant ses pièces une par une. Personne derrière elle, pour une fois.', remboursement: 'Un client veut se faire rembourser un rôti. Il l\'a mangé. Il reste l\'os.' })[c.k] : ({ relou: 'Un client essaie quinze paires de chaussures, puis dit qu\'il les achètera sur internet.', pressé: 'Une cliente entre à 19 h 58, deux minutes avant la fermeture, et veut « juste regarder ».', gentil: 'Un client hésite entre deux vestes. Il te demande ton avis, et il a l\'air de vraiment l\'écouter.', remboursement: 'Une cliente veut rendre une robe portée à un mariage. L\'étiquette est recollée avec du scotch.' })[c.k],
  c: [['Rester pro et souriant·e', (s, c) => { const pc = r23PC(); r23Sale(pc, c.k === 'gentil' ? 2 : 1, 0); fx({ happy: c.k === 'gentil' ? 4 : -2 }); return [c.k === 'gentil' ? 'Tu prends le temps. Il repart content, avec deux articles au lieu d\'un, et il demande ton prénom pour le dire à ton chef.' : 'Tu gardes ton sourire, même s\'il est un peu crispé. Le client repart, et ton chef note ta patience.', 'g']; }],
    ['Lui dire gentiment ce que tu penses', (s, c) => { const pc = r23PC(); if (chance(.5)) { fx({ happy: 5 }); return ['Tu lui dis les choses, poliment mais fermement. Il se calme. Les autres clients t\'applaudissent presque.', 'g']; } pc.rep = clamp(pc.rep - 4); return ['Il demande à voir ton responsable. Il écrit un avis une étoile en sortant, avec ton prénom.', 'b']; }],
    ['Appeler ton responsable', () => ['Tu appelles ton responsable. Il arrive dix minutes plus tard, en mangeant un sandwich.', 'n']]] });
ev({ id: 'r23_soldes', title: 'La cohue', keep: true, if: isCom,
  t: () => yearNow() >= 2013 ? 'Black Friday : à 8 h, cinq cents personnes attendent devant le rideau. Les télés à moitié prix sont au fond du magasin. Ton chef te donne un talkie-walkie.' : 'Premier jour des soldes : la foule attend devant le rideau depuis l\'aube. Ton chef te donne un rouleau d\'étiquettes et sa bénédiction.',
  c: [['Gérer la foule avec autorité', () => { const pc = r23PC(); if (chance(.6)) { r23Sale(pc, 4, 300); return ['Tu canalises la foule comme un agent de la circulation. Record de chiffre d\'affaires, et zéro blessé. Ton chef t\'offre un café.', 'big']; } fx({ health: -5 }); return ['La foule te passe dessus. Tu retrouves ton badge sous un présentoir, et ta dignité un peu plus loin.', 'b']; }],
    ['Te réfugier à la réserve', () => { const pc = r23PC(); pc.rep = clamp(pc.rep - 2); return ['Tu « ranges la réserve » pendant quatre heures. Tes collègues ne t\'oublieront pas.', 'n']; }]] });
ev({ id: 'r23_prospect', title: 'Le rendez-vous', keep: true, if: isCom,
  init: () => ({ k: pick(['une PME de plomberie', 'une boulangerie industrielle', 'un garage', 'une mairie', 'une clinique vétérinaire']) }),
  t: (s, c) => `Rendez-vous avec le patron d'${c.k} pour lui vendre ${yearNow() >= 1995 ? 'une solution logicielle' : yearNow() >= 1960 ? 'des photocopieurs' : 'des machines à écrire'}. Il a vingt minutes, et l'air de ne pas vouloir acheter.`,
  c: [['Le pitch à l\'américaine, plein d\'énergie', () => { const pc = r23PC(); if (chance(.45 + pc.rep / 300)) { r23Sale(pc, 2, 400); return ['Ton énergie le convainc. Il signe, en disant : « Vous, vous irez loin. » Il a raison.', 'g']; } return ['Il te coupe au bout de cinq minutes : « Laissez-moi votre plaquette. » Tu sais ce que ça veut dire.', 'n']; }],
    ['Écouter ses vrais problèmes d\'abord', () => { const pc = r23PC(); if (chance(.55 + pc.rep / 300)) { r23Sale(pc, 2, 300); return ['Tu poses des questions, tu écoutes, tu proposes ce dont il a vraiment besoin. Il signe, et il te recommande à son beau-frère.', 'g']; } return ['Il te raconte sa vie pendant une heure. Il ne signe rien. Tu connais tout de son divorce.', 'n']; }],
    ['Lui promettre une remise que tu n\'as pas le droit de faire', () => { const pc = r23PC(); r23Sale(pc, 2, 0); if (chance(.4)) { pc.rep = clamp(pc.rep - 8); return ['Il signe. Ton chef découvre la remise. Le contrat est validé, ton entretien annuel, beaucoup moins.', 'b']; } return ['Il signe. Personne ne remarque la remise. Pour cette fois.', 'n']; }]] });
ev({ id: 'r23_grandcompte', title: 'Le grand compte', keep: true, if: isCom,
  t: () => 'Appel d\'offres d\'une grande entreprise : le contrat de l\'année pour toute ta boîte. Trois concurrents, et un acheteur qui ne sourit jamais. La négociation finale, c\'est demain.',
  c: [['Baisser les prix pour gagner', () => { const pc = r23PC(); if (chance(.6)) { r23Sale(pc, 5, 3000); return ['Contrat gagné ! La marge est fine, mais ton nom circule au siège. Le directeur t\'appelle pour te féliciter.', 'big']; } return ['Tu baisses, tes concurrents aussi. Le contrat part chez le moins cher : pas toi.', 'n']; }],
    ['Défendre la qualité, sans baisser', () => { const pc = r23PC(); if (chance(.4 + pc.rep / 250)) { r23Sale(pc, 5, 5000); return ['L\'acheteur choisit ta qualité. Gros contrat, belle marge, et une prime à cinq chiffres.', 'big']; } pc.rep = clamp(pc.rep - 3); return ['L\'acheteur part chez un concurrent moins cher. Ta direction te demande pourquoi tu n\'as pas baissé.', 'b']; }]] });
ev({ id: 'r23_visite', title: 'La visite', keep: true, if: isCom,
  init: () => ({ k: pick(['un deux-pièces sombre au rez-de-chaussée', 'une maison avec « du potentiel » (traduction : à refaire)', 'un loft magnifique, mais au-dessus d\'un bar de nuit', 'un studio de 18 m² « optimisé »']) }),
  t: (s, c) => `Visite d'${c.k}. Un jeune couple, très motivé, te pose plein de questions. Ils te demandent si c'est calme le soir.`,
  c: [['Dire toute la vérité', (s, c) => { const pc = r23PC(); if (chance(.45)) { r23Sale(pc, 1, 2500); return ['Ils apprécient ta franchise et achètent quand même, en connaissance de cause. Ils te recommandent à leurs amis.', 'g']; } return ['Ils te remercient pour ton honnêteté. Ils n\'achètent pas.', 'n']; }],
    ['Enjoliver un peu les choses', (s, c) => { const pc = r23PC(); if (chance(.65)) { r23Sale(pc, 1, 3500); if (chance(.3)) { pc.rep = clamp(pc.rep - 6); return ['Ils achètent. Trois mois plus tard, ils t\'écrivent un long message furieux, et un avis public très détaillé.', 'b']; } return ['« C\'est d\'un calme… » Ils achètent. Belle commission.', 'g']; } return ['Ils sentent l\'arnaque et partent. Ils visiteront avec l\'agence d\'en face.', 'n']; }]] });

/* ---------- Événements : les galères ---------- */
ev({ id: 'r23_vol', title: 'Le vol à l\'étalage', keep: true, if: isCom,
  t: () => pick(['Tu vois une cliente glisser du parfum dans son sac. Elle se dirige tranquillement vers la sortie.', 'Un adolescent remplit son sac à dos de barres chocolatées, très mal discrètement.', 'Un homme en costume sort avec un téléviseur sous le bras, sans passer en caisse, en souriant à tout le monde.']),
  c: [['L\'arrêter à la sortie', () => { const pc = r23PC(); pc.vols++; if (chance(.7)) { pc.rep = clamp(pc.rep + 3); return ['Tu l\'interpelles poliment à la sortie. L\'alarme sonne au même moment. La sécurité prend le relais.', 'g']; } fx({ health: -5 }); return ['Il te bouscule et s\'enfuit en courant. Tu as un bleu au bras et un rapport à remplir.', 'b']; }],
    ['Prévenir la sécurité', () => ['Tu préviens la sécurité. Le vigile arrive en courant. Trop tard, mais il est arrivé.', 'n']],
    ['Faire semblant de ne pas voir', () => { const pc = r23PC(); if (chance(.3)) { pc.rep = clamp(pc.rep - 5); return ['La caméra de surveillance montre que tu as tout vu. Ton chef n\'est pas content.', 'b']; } return ['Tu regardes ailleurs. Ce n\'est pas ton magasin, c\'est ton salaire.', 'n']; }]] });
ev({ id: 'r23_braquage', title: 'Le braquage', keep: true, if: isCom,
  t: () => 'Un homme cagoulé entre dans le magasin à la fermeture et pointe une arme vers toi. « La caisse. Vite. »',
  c: [['Donner la caisse sans discuter', () => { fx({ happy: -12 }); return ['Tu donnes tout. Il part. Tes mains tremblent pendant une heure. La direction te propose un psychologue. Tu acceptes.', 'n']; }],
    ['Appuyer discrètement sur l\'alarme', () => { const pc = r23PC(); if (chance(.6)) { pc.rep = clamp(pc.rep + 6); return ['L\'alarme silencieuse prévient la police, qui l\'arrête au coin de la rue. Tu fais la une du journal local.', 'g']; } fx({ health: -15, happy: -10 }); return ['Il voit ton geste. Il te frappe avant de partir avec la caisse. Tu passes la nuit aux urgences.', 'b']; }]] });
ev({ id: 'r23_automate', title: 'Les caisses automatiques', keep: true, if: isCom,
  t: () => 'La direction installe huit caisses automatiques. On te demande de « former les clients » à les utiliser. Il ne restera bientôt que deux caisses avec des humains.',
  c: [['Te former au nouveau poste d\'hôte·sse de caisse', () => { const pc = r23PC(); pc.rep = clamp(pc.rep + 3); return ['Tu passes tes journées à répéter « article inattendu dans la zone d\'ensachage ». Mais tu gardes ton poste.', 'n']; }],
    ['Demander une formation pour changer de métier', () => { fx({ happy: 4 }); return ['Tu obtiens une formation de préparateur de commandes. Tu repars de zéro, mais avec un avenir.', 'n']; }]] });
ev({ id: 'r23_objectifs', title: 'Les objectifs', keep: true, if: isCom,
  t: () => 'Ton nouveau directeur augmente tes objectifs de 30 %. Le marché, lui, baisse. Ton bonus en dépend.',
  c: [['Accepter et travailler plus', () => { const pc = r23PC(); fx({ happy: -6, health: -4 }); pc.obj = Math.round(pc.obj * 1.15); return ['Tu acceptes. Tu fais des appels le samedi. Ton entourage te soupçonne d\'avoir une liaison. C\'est avec ton tableur.', 'n']; }],
    ['Négocier des objectifs réalistes', () => { const pc = r23PC(); if (chance(.5)) { pc.obj = Math.max(6, Math.round(pc.obj * .9)); return ['Ton directeur accepte de revoir les chiffres. Tu as gagné son respect, et une année respirable.', 'g']; } pc.rep = clamp(pc.rep - 4); return ['Ton directeur note que tu « manques d\'ambition ». Les objectifs restent.', 'b']; }]] });
ev({ id: 'r23_crise', title: 'La crise de l\'immobilier', keep: true, if: isCom,
  t: () => 'Les banques ne prêtent plus, les acheteurs disparaissent, les prix baissent. Ton agence n\'a rien vendu depuis trois mois.',
  c: [['Tenir bon et attendre la reprise', () => { const pc = r23PC(); fx({ happy: -8, money: -EM(8000) }); return ['Tu tiens, avec tes économies. Les mois sont longs. La reprise arrive, un jour.', 'n']; }],
    ['Te reconvertir dans la location', () => { const pc = r23PC(); r23Sale(pc, 2, 1500); return ['Tu bascules sur la gestion locative. Moins glamour, mais ça paie le loyer, le tien.', 'g']; }]] });
ev({ id: 'r23_plan', title: 'Le plan social', keep: true, if: isCom,
  t: () => 'Ta direction annonce un « plan de sauvegarde de l\'emploi ». Traduction : des licenciements. Ton nom est peut-être sur la liste.',
  c: [['Négocier un départ avec indemnités', s => { const g = Math.round(s.p.job.salary * rnd(8, 15) / 10); fx({ money: g }); s.p.job = null; return [`Tu pars avec ${fmt(g)} d'indemnités. Tu as six mois pour trouver autre chose.`, 'n']; }],
    ['Te battre pour garder ton poste', () => { const pc = r23PC(); if (chance(.55 + pc.rep / 300)) { pc.rep = clamp(pc.rep + 2); return ['Tu restes. Tes collègues partent. Tu fais maintenant le travail de trois personnes.', 'n']; } S.p.job = null; return ['Ton nom était sur la liste. Tu reçois ta lettre en recommandé.', 'b']; }],
    ['Faire grève avec les syndicats', () => { const pc = r23PC(); fx({ happy: 4 }); if (chance(.4)) return ['La grève dure trois semaines. La direction recule et réduit le nombre de licenciements.', 'g']; pc.rep = clamp(pc.rep - 4); return ['La grève ne change rien. Le plan est appliqué.', 'n']; }]] });
ev({ id: 'r23_burnout', title: 'Le burn-out', keep: true, if: isCom,
  t: () => 'Les objectifs, les clients, les réunions, les relances. Un matin, tu n\'arrives plus à sortir de ta voiture sur le parking du travail.',
  c: [['Prendre un arrêt maladie', () => { const pc = r23PC(); pc.obj = Math.max(6, Math.round(pc.obj * .8)); fx({ happy: 12, health: 10 }); return ['Trois mois d\'arrêt. Tu dors, tu marches, tu parles à un psychologue. Au retour, tu poses des limites.', 'g']; }],
    ['Continuer, ça va passer', () => { fx({ happy: -10, health: -12 }); return ['Tu continues. Ça ne passe pas.', 'b']; }]] });
