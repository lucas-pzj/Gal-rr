/* ===== GALÈRE v5.75 — le fast-food en vraie carrière : enseignes inventées, postes (cuisine, caisse, drive, salle, frites),
   rushs et clients relous, l'équipe, le planning, les galères, et la progression : équipier → formateur → manager →
   premier assistant → directeur, puis franchisé·e (ton propre resto) OU le siège (jusqu'à PDG de l'enseigne). ===== */
PRO_JOBS.fastfood = 'ff';
PRO_MULT.ff = [1, 1.1, 1.35, 1.7, 2.3];
const R6_BRANDS = [
  { n: 'Burger Royal', from: 1979, k: 'burger', star: 'le Big Royal', side: 'les frites Royal' },
  { n: 'Chicken Rocket', from: 1980, k: 'poulet', star: 'le seau de 30 ailes', side: 'les potatoes' },
  { n: 'Pizza Turbo', from: 1985, k: 'pizza', star: 'la Turbo 4 fromages', side: 'les pains à l\'ail' },
  { n: 'Tacos Mania', from: 2008, k: 'tacos', star: 'le tacos XXL trois viandes', side: 'la sauce fromagère' }
];
const r6Brand = pc => R6_BRANDS.find(b => b.n === pc.brand) || R6_BRANDS[0];
const R6_POSTES = { cuisine: 'Cuisine', caisse: 'Caisse', drive: 'Drive', salle: 'Salle', frites: 'Frites' };
const r6Cost = k => Math.round(k * crimeScale());
const r6PC = () => { const j = S.p.job; return j && proOf(j) === 'ff' ? proEnsure(j) : null; };
const isFF = s => !!(s.p.job && proOf(s.p.job) === 'ff');

PRO_INIT.ff = j => { const L = R6_BRANDS.filter(b => yearNow() >= b.from); return { brand: null, poste: 'cuisine', shifts: 0, rushs: 0, siege: 0, opts: L.map(b => b.n), hire: 1, rep: [12, 25, 45, 65, 85][j.lvl || 0] || 12 }; };
PRO_TITLES.ff = (j, r) => {
  const pc = j.pc;
  if (pc.siege) return gt([null, ['Consultant opérations', 'Consultante opérations'], ['Directeur régional', 'Directrice régionale'], ['Directeur général France', 'Directrice générale France'], ['PDG', 'PDG']][pc.siege]) + (pc.siege === 4 ? ` de ${pc.brand}` : '');
  return gt([['Équipier polyvalent', 'Équipière polyvalente'], ['Formateur', 'Formatrice'], ['Manager', 'Manageuse'], ['Premier assistant', 'Première assistante'], ['Directeur de restaurant', 'Directrice de restaurant']][r]);
};
PRO_ROWS.ff = (j, pc) => (pc.brand ? kv('Enseigne', esc(pc.brand)) : '') + (pc.siege ? '' : kv('Poste habituel', R6_POSTES[pc.poste] || 'Cuisine')) + kv('Shifts mémorables', pc.shifts) + (pc.rushs ? kv('Rushs survécus', pc.rushs) : '');

/* ---------- Le premier jour : choisir son enseigne ---------- */
ev({ id: 'r6_embauche', title: 'Premier jour', if: isFF,
  t: () => 'Ton premier jour dans un fast-food. Trois enseignes t\'ont répondu. On te tend une casquette, un badge à ton prénom et une vidéo de formation de 2003. Tu signes où ?',
  c: [0, 1, 2, 3].map(i => [(s, c) => { const pc = r6PC(); return pc && pc.opts[i] ? pc.opts[i] : '—'; }, () => { const pc = r6PC(); if (!pc) return ['Bon.', 'n']; pc.brand = pc.opts[i]; pc.hire = 0; S.p.job.title = PRO_TITLES.ff(S.p.job, pc.rank); const b = r6Brand(pc); return [`Bienvenue chez ${pc.brand} ! Ton badge dit « ${S.p.first} », ton manager dit « le nouveau », et ${b.star} est la star de la carte. Tu sens déjà la friture, et tu la sentiras pour toujours.`, 'g']; }, () => { const pc = r6PC(); return !!(pc && pc.opts[i]); }]) });

/* ---------- Actions ---------- */
PRO_ACTS.ff = (j, pc) => {
  const L = [], y = yearNow(), p = S.p;
  if (!pc.brand) { L.push({ n: 'Choisir ton enseigne', ic: 'briefcase', run: () => { queue('r6_embauche'); return ['', 'q']; } }); return L; }
  if (!pc.siege) {
    L.push({ n: 'Faire ton shift', d: `Poste : ${R6_POSTES[pc.poste]}. Rushs, clients, imprévus`, ic: 'clock', run: () => {
      if (lim('r6shift', 4)) return ['Tu as assez de shifts dans les pattes cette année. Tes pieds ont déposé un préavis de grève.', 'x'];
      queue('r6_shift'); return proAct(pc, ['', 'q']);
    } });
    L.push({ n: 'Changer de poste', d: `Actuellement : ${R6_POSTES[pc.poste]}`, ic: 'gear', menu: () => Object.entries(R6_POSTES).filter(([k]) => k !== pc.poste).map(([k, n]) => ({ n, d: R6_POSTE_D[k], run: () => { pc.poste = k; return [R6_POSTE_TXT[k], 'n']; } })) });
    L.push({ n: 'Une journée au boulot (mini-jeu)', d: 'Les commandes s\'enchaînent, en 15 secondes', ic: 'spark', run: () => { const r = jobGame(); if (r[1] === 'q') { pc.rep = clamp(pc.rep + 2); return proAct(pc, r); } return r; } });
    L.push({ n: 'Gérer ton planning', d: 'Heures, week-ends, fermetures, échanges', ic: 'cal', menu: () => r6Planning(pc) });
    if (pc.rank >= 2) L.push({ n: 'Gérer l\'équipe', d: 'Recruter, recadrer, motiver', ic: 'users', run: () => { if (lim('r6manage', 2)) return ['L\'équipe a besoin de souffler. Toi aussi.', 'x']; queue('r6_manage'); return proAct(pc, ['', 'q']); } });
    if (pc.rank >= 4 && y >= 1975) {
      L.push({ n: 'Ouvrir ta propre franchise', d: G('Devenir le patron de ton propre resto', 'Devenir la patronne de ton propre resto'), ic: 'home', danger: 1, run: () => r6Franchise(j, pc) });
      L.push({ n: 'Postuler au siège', d: 'Quitter le terrain pour les bureaux', ic: 'up', run: () => { if (lim('r6siege', 1)) return ['Ta candidature est déjà sur le bureau de quelqu\'un. Quelque part.', 'x']; queue('r6_siege', { lv: 1 }); return proAct(pc, ['', 'q']); } });
    }
  } else {
    L.push({ n: 'Visiter les restaurants', d: 'Inspections surprises, poignées de main, frites froides', ic: 'eye', run: () => { if (lim('r6visit', 2)) return ['Tu as déjà fait le tour des restos cette année.', 'x']; queue('r6_visite'); return proAct(pc, ['', 'q']); } });
    if (pc.siege < 4) L.push({ n: 'Viser plus haut', d: pc.siege === 3 ? 'La présidence de l\'enseigne' : 'Le poste au-dessus', ic: 'up', run: () => { if (lim('r6siege', 1)) return ['Le comité ne se réunit qu\'une fois par an.', 'x']; if (pc.rep < 60) return ['Ta réputation au siège n\'est pas encore assez solide. Fais tes preuves.', 'x']; queue('r6_siege', { lv: pc.siege + 1 }); return proAct(pc, ['', 'q']); } });
    L.push({ n: 'Lancer un nouveau produit', d: 'Le burger qui fera ta légende (ou ta honte)', ic: 'spark', run: () => { if (lim('r6prod', 1)) return ['Un lancement par an, sinon le marketing fait une crise.', 'x']; queue('r6_produit'); return proAct(pc, ['', 'q']); } });
  }
  return L;
};
const R6_POSTE_D = { cuisine: 'Le grill, la chaleur, le bip des minuteurs', caisse: 'Le sourire obligatoire face au public', drive: 'Le casque, le chrono, les voix qui grésillent', salle: 'Plateaux, tables, et toilettes (courage)', frites: 'La friteuse, ta meilleure ennemie' };
const R6_POSTE_TXT = { cuisine: 'Tu passes en cuisine. Bienvenue dans la chaleur, les bips et la sauce qui colle aux chaussures.', caisse: 'Tu passes en caisse. Ton sourire va être mis à rude épreuve.', drive: 'Tu passes au drive. Casque sur la tête, chrono qui tourne, et des clients qui commandent sans regarder le menu.', salle: 'Tu passes en salle. Tables, plateaux, et les toilettes. Surtout les toilettes.', frites: 'Tu passes aux frites. Tu sentiras l\'huile pendant trois jours après chaque shift.' };
function r6Planning(pc) {
  const j = S.p.job;
  return [
    { n: 'Demander plus d\'heures', d: 'Plus d\'argent, moins de vie', run: () => { if (lim('r6h', 1)) return ['Tu as déjà demandé cette année.', 'x']; if (chance(.6)) { const g = Math.round(j.salary * .12); fx({ money: g, health: -3, happy: -2 }); pc.rep = clamp(pc.rep + 2); return [`Ton manager t'a donné toutes les heures que personne ne voulait. ${fmt(g)} de plus cette année. Tu dors au resto, presque.`, 'g']; } return ['« Pas d\'heures en plus, on est en sous-effectif de budget. » Tu ne sais pas ce que ça veut dire. Lui non plus.', 'n']; } },
    { n: 'Poser tes week-ends', d: 'La quête impossible', run: () => { if (lim('r6we', 1)) return ['Tu as déjà tenté ta chance cette année.', 'x']; if (chance(.3)) { fx({ happy: 8 }); return ['Miracle : ton week-end est validé sur l\'appli de planning. Tu as fait une capture d\'écran au cas où.', 'g']; } fx({ happy: -4 }); return ['Refusé. « Le week-end, c\'est le rush, tu comprends. » Tu comprends. Tu n\'es pas d\'accord, mais tu comprends.', 'b']; } },
    { n: 'Échanger un shift avec un collègue', d: 'Le marché noir des horaires', run: () => { if (lim('r6ech', 2)) return ['Tes collègues ne veulent plus échanger avec toi. Tu as trop abusé.', 'x']; if (chance(.7)) { fx({ happy: 5 }); return [pick(['Tu as échangé ton samedi contre son mardi soir. Tu lui dois une fermeture et un tacos.', 'Échange validé. Tu vas pouvoir aller à l\'anniversaire. Ton collègue, lui, va rater le sien.']), 'g']; } fx({ happy: -3 }); return ['Le collègue a accepté, puis a oublié de venir. C\'est toi qu\'on a appelé à 7 h du matin.', 'b']; } },
    { n: 'Prendre toutes les fermetures', d: 'Le manager t\'adorera, ton sommeil moins', run: () => { if (lim('r6ferm', 1)) return ['Tu as déjà donné tes nuits cette année.', 'x']; pc.rep = clamp(pc.rep + 5); fx({ health: -5, happy: -3 }); return ['Fermetures à 2 h du matin toute l\'année : nettoyage du grill, des friteuses, et du sol qui colle. Le manager t\'appelle « mon pilier ». Tu rentres en Uber de nuit.', 'n']; } }
  ];
}

/* ---------- Le shift : une scène selon le poste ---------- */
const R6_SHIFT = {
  cuisine: [
    { t: b => `Rush de midi. L'écran des commandes est rouge, il y a 34 ${b.k === 'pizza' ? 'pizzas' : b.k === 'tacos' ? 'tacos' : 'burgers'} en attente, et le grill vient de tomber en panne.`, c: [['Réparer le grill toi-même', 'fix'], ['Hurler « J\'AI BESOIN DE RENFORT ! »', 'help'], ['Assembler à la vitesse de la lumière', 'speed']] },
    { t: () => 'Le manager te demande de « finir le stock » : de la viande qui a l\'air d\'avoir connu une autre époque.', c: [['Refuser et la jeter', 'honest'], ['Obéir sans discuter', 'obey'], ['La garder pour les clients pénibles', 'trash']] }
  ],
  caisse: [
    { t: () => 'Un client hurle depuis cinq minutes parce qu\'il manque une sauce dans son sac. Il veut parler « au responsable du responsable ». Derrière lui, quinze personnes attendent.', c: [['Lui donner dix sauces et un sourire', 'calm'], ['Appeler le manager', 'help'], ['Lui répondre sur le même ton', 'clash']] },
    { t: () => `Ta caisse a ${fmt(r6Cost(20))} de moins que prévu. Ton manager te regarde comme si tu avais braqué une banque.`, c: [['Recompter calmement', 'honest'], ['Accuser le collègue du matin', 'clash'], ['Compléter de ta poche', 'pay']] }
  ],
  drive: [
    { t: () => 'Au drive, une voiture avec six ados commande « un menu de chaque ». Il est 23 h 59. Le chrono affiché sur l\'écran tourne. Ton manager regarde le chrono.', c: [['Gérer comme un·e pro', 'speed'], ['Dire que la cuisine est fermée', 'honest'], ['Faire semblant que le casque ne marche pas', 'trash']] },
    { t: () => 'Un client arrive au drive… à cheval. Ou en trottinette. Ou à pied. Il refuse de passer en salle.', c: [['Le servir quand même', 'calm'], ['Appliquer le règlement', 'obey'], ['Filmer pour les réseaux', 'film']] }
  ],
  salle: [
    { t: () => 'Un enfant a vomi dans l\'aire de jeux. Ses parents sont partis. Tout le monde te regarde avec ton seau.', c: [['Nettoyer sans broncher', 'obey'], ['Négocier avec un collègue', 'help'], ['Mettre un panneau « Fermé » et fuir', 'trash']] },
    { t: () => 'Une bande s\'est installée depuis trois heures avec une seule boisson pour six. Ils mettent de la musique à fond.', c: [['Leur demander poliment de partir', 'calm'], ['Appeler la sécurité', 'help'], ['Leur proposer un menu pour les faire consommer', 'sell']] }
  ],
  frites: [
    { t: () => 'La friteuse crache de l\'huile comme un volcan. Le minuteur sonne, le deuxième aussi, et quelqu\'un vient de crier « RUPTURE DE FRITES ! ».', c: [['Gérer les deux bacs en même temps', 'speed'], ['Prendre ton temps, sécurité d\'abord', 'honest'], ['Servir les frites un peu molles', 'trash']] }
  ]
};
ev({ id: 'r6_shift', title: 'Ton shift', if: isFF,
  init: () => { const pc = r6PC(); const L = R6_SHIFT[(pc && pc.poste) || 'cuisine']; return { i: rnd(0, L.length - 1) }; },
  t: (s, c) => { const pc = r6PC(); if (!pc) return 'Un shift.'; const sc = R6_SHIFT[pc.poste][c.i] || R6_SHIFT[pc.poste][0]; return sc.t(r6Brand(pc)); },
  c: [0, 1, 2].map(k => [(s, c) => { const pc = r6PC(); const sc = pc && (R6_SHIFT[pc.poste][c.i] || R6_SHIFT[pc.poste][0]); return sc && sc.c[k] ? sc.c[k][0] : '—'; }, (s, c) => { const pc = r6PC(); if (!pc) return ['Bon.', 'n']; const sc = R6_SHIFT[pc.poste][c.i] || R6_SHIFT[pc.poste][0]; return r6ShiftRes(pc, sc.c[k][1]); }, (s, c) => { const pc = r6PC(); const sc = pc && (R6_SHIFT[pc.poste][c.i] || R6_SHIFT[pc.poste][0]); return !!(sc && sc.c[k]); }]) });
function r6ShiftRes(pc, k) {
  pc.shifts++;
  const ok = chance(.55 + (S.p.st.smarts - 50) / 300 + (hid('disc') - 50) / 300);
  switch (k) {
    case 'fix': if (ok) { pc.rep = clamp(pc.rep + 6); pc.rushs++; return ['Un coup de tournevis, un coup de pied, et le grill repart. Toute la cuisine t\'applaudit. Le manager note ton prénom.', 'g']; } fx({ health: -6 }); return ['Tu t\'es brûlé·e la main sur la plaque. Infirmerie, pommade, et le grill toujours en panne.', 'b'];
    case 'help': pc.rep = clamp(pc.rep + 1); return ['Les renforts arrivent. Le rush passe. Personne ne se souviendra de toi, mais personne ne t\'en voudra.', 'n'];
    case 'speed': if (ok) { pc.rep = clamp(pc.rep + 7); pc.rushs++; fx({ happy: 5 }); return ['Tu as atteint un état de transe. Les commandes partent toutes seules. Meilleur chrono du mois affiché en salle de pause.', 'g']; } pc.rep = clamp(pc.rep - 3); return ['Trop vite : tu as mis du ketchup dans un milkshake et oublié trois steaks. Le client a renvoyé son plateau.', 'b'];
    case 'honest': pc.rep = clamp(pc.rep + (ok ? 4 : -1)); return ok ? ['Tu as fait les choses dans les règles. Le directeur l\'a appris et t\'a félicité·e devant tout le monde.', 'g'] : ['Tu as bien fait, mais le manager t\'a regardé·e de travers toute la journée. Ça arrive.', 'n'];
    case 'obey': fx({ happy: -3 }); pc.rep = clamp(pc.rep + 2); return ['Tu as fait ce qu\'on te demandait. Tu as perdu un peu de ta dignité, mais gagné un bon point.', 'n'];
    case 'trash': if (chance(.35)) { pc.rep = clamp(pc.rep - 10); fx({ happy: -5 }); return ['Le manager t\'a vu·e. Convocation dans le bureau, avertissement écrit, et regard très déçu.', 'b']; } fx({ happy: 4 }); return ['Personne n\'a rien vu. Tu as économisé de l\'énergie et un peu de ta santé mentale.', 'n'];
    case 'calm': if (ok) { pc.rep = clamp(pc.rep + 5); fx({ happy: 2 }); return ['Ton calme a désamorcé la situation. Le client est reparti avec un merci. Tes collègues te surnomment maintenant « l\'ambassade ».', 'g']; } fx({ happy: -4 }); return ['Ça n\'a pas suffi. Le client a laissé un avis une étoile qui te cite par ton prénom.', 'b'];
    case 'clash': if (chance(.4)) { pc.rep = clamp(pc.rep - 8); return ['La scène a été filmée. Le siège a appelé le directeur. Le directeur t\'a appelé·e. Personne n\'était content.', 'b']; } fx({ happy: 6 }); return ['Tu lui as répondu. Il s\'est tu. La file derrière lui a applaudi. Moment de gloire.', 'n'];
    case 'pay': fx({ money: -20, happy: -3 }); pc.rep = clamp(pc.rep + 1); return [`Tu as remis ${fmt(r6Cost(20))} de ta poche. Le lendemain, on a retrouvé le billet coincé sous le tiroir. Personne ne te l'a rendu.`, 'n'];
    case 'film': fx({ happy: 5 }); if (yearNow() >= 2008) { S.p.flags.rsUse = 1; S.p.flags.rsFol = (S.p.flags.rsFol || 0) + rnd(100, 3000); } return ['Ta vidéo fait le tour d\'Internet. Le client aussi est content : il est devenu une légende.', 'g'];
    case 'sell': if (ok) { pc.rep = clamp(pc.rep + 5); return ['Ils ont pris six menus, des desserts et sont partis contents. Le manager t\'a regardé·e avec des étoiles dans les yeux.', 'g']; } return ['Ils ont refusé, ri, et sont restés deux heures de plus.', 'n'];
  }
  return ['Shift terminé.', 'n'];
}

/* ---------- Manager : gérer l'équipe ---------- */
ev({ id: 'r6_manage', title: 'Ton équipe', if: isFF,
  init: () => ({ k: pick(['retard', 'recrue', 'vol', 'conflit']), n: npc(null, 17, 25).first }),
  t: (s, c) => ({ retard: `${c.n} arrive en retard pour la cinquième fois ce mois-ci. Excuse du jour : « mon chat a mangé mes clés ».`, recrue: `Entretien d'embauche avec ${c.n}, 17 ans, qui cherche son premier job. À la question « vos qualités ? », la réponse est : « je sais pas, j'aime bien manger ».`, vol: `Il manque des nuggets dans le stock. Beaucoup de nuggets. Et ${c.n} a de la sauce barbecue au coin des lèvres.`, conflit: `Deux équipiers s'engueulent en pleine cuisine pour savoir qui a « volé » le poste de la friteuse. ${c.n} a jeté une louche.` })[c.k],
  c: [
    ['Être compréhensif·ve', (s, c) => { const pc = r6PC(); if (!pc) return ['Bon.', 'n']; if (chance(.55)) { pc.rep = clamp(pc.rep + 4); return [`Tu as pris le temps de parler avec ${c.n}. Depuis, c'est l'équipier modèle. Le management bienveillant, ça marche (parfois).`, 'g']; } pc.rep = clamp(pc.rep - 3); return [`${c.n} a compris que tu étais sympa. ${c.n} en profite maintenant tous les jours.`, 'b']; }],
    ['Recadrer fermement', (s, c) => { const pc = r6PC(); if (!pc) return ['Bon.', 'n']; pc.rep = clamp(pc.rep + 3); fx({ happy: -1 }); return [c.k === 'recrue' ? `Tu as recalé ${c.n}. Embauche le lendemain chez le concurrent d'en face, et photo au tableau « employé du mois » la semaine d'après.` : `Recadrage dans le bureau. ${c.n} file droit. Pendant une semaine, au moins.`, 'n']; }],
    ['Laisser couler', (s, c) => { const pc = r6PC(); if (!pc) return ['Bon.', 'n']; pc.rep = clamp(pc.rep - 4); return ['Tu as laissé couler. Le directeur l\'a remarqué : « Un manager, ça manage. »', 'b']; }]
  ] });

/* ---------- Franchise et siège ---------- */
function r6Franchise(j, pc) {
  const p = S.p, c = r6Cost(400000), down = Math.round(c * .3);
  if (p.money < down) return [`Ouvrir une franchise ${pc.brand} coûte environ ${fmt(c)}. La banque veut au moins ${fmt(down)} d'apport. Tu ne les as pas.`, 'x'];
  fx({ money: -down });
  const city = S.p.city || pick(placeInfo().cities);
  const a = addAsset({ k: 'biz', n: `Franchise ${pc.brand} de ${city}`, value: c, cost: c, margin: .14 }); a.loan = c - down; a.pay = Math.round(a.loan * (1 + loanRate() * 10) / 20); a.r6ff = pc.brand;
  p.flags.r6fr = { brand: pc.brand, y: yearNow(), id: a.id };
  p.job = null; fx({ happy: 15 }); p.fame = Math.min(100, (p.fame || 0) + 2);
  return [G(`Tu signes le contrat de franchise. Te voilà patron de ${a.n}. Le premier jour, tu as fait toi-même les frites. Le deuxième aussi. Le troisième, tu as embauché.`, `Tu signes le contrat de franchise. Te voilà patronne de ${a.n}. Le premier jour, tu as fait toi-même les frites. Le deuxième aussi. Le troisième, tu as embauché.`), 'big'];
}
ev({ id: 'r6_siege', title: 'Le comité de direction',
  t: (s, c) => c.lv === 4 ? 'Dernier entretien : la présidence de l\'enseigne. Le conseil d\'administration au complet, une table de vingt mètres, et des verres d\'eau que personne ne touche. « Pourquoi vous ? »' : 'Entretien au siège pour un poste plus haut. Salle vitrée, costumes gris, et un PowerPoint de 80 slides sur « la vision ». Un directeur te demande : « Qu\'est-ce que vous apporteriez à la marque ? »',
  c: [
    ['Parler de ton expérience du terrain', (s, c) => r6SiegeRes(c.lv, .55, 'Tu as parlé des rushs, des clients, des friteuses. Ils ont été émus. « Enfin quelqu\'un qui connaît le vrai métier. »')],
    ['Sortir tous les mots à la mode', (s, c) => r6SiegeRes(c.lv, .45, '« Synergie, agilité, expérience client omnicanale. » Tu ne sais pas ce que tu as dit. Eux non plus, mais ils ont adoré.')],
    ['Promettre de doubler les profits', (s, c) => r6SiegeRes(c.lv, .35, 'Tu as promis de doubler les profits. Personne ne t\'a demandé comment. Tu ne le sais pas non plus.')]
  ] });
function r6SiegeRes(lv, base, txt) {
  const pc = r6PC(), j = S.p.job; if (!pc) return ['Bon.', 'n'];
  if (!chance(base + (pc.rep - 60) / 200)) { pc.rep = clamp(pc.rep - 3); fx({ happy: -6 }); return [`${txt} Puis ils ont choisi quelqu'un d'autre. « Votre profil est très intéressant. » Retour au terrain.`, 'b']; }
  pc.siege = lv; pc.base = Math.round(pc.base * [1, 1.6, 1.8, 2.2, 3][lv]); pc.rep = Math.max(pc.rep, 55); proRetitle(j, true); fx({ happy: 12 }); S.p.fame = Math.min(100, (S.p.fame || 0) + lv * 2);
  const tt = /^PDG/.test(j.title) ? j.title : lc1(j.title);
  return [txt + ' ' + G(`Tu es pris ! Te voilà ${tt}, avec ${fmt(j.salary)} par an.`, `Tu es prise ! Te voilà ${tt}, avec ${fmt(j.salary)} par an.`) + ' ' + (lv === 4 ? G('Le gamin qui faisait les frites dirige maintenant toute l\'enseigne.', 'La gamine qui faisait les frites dirige maintenant toute l\'enseigne.') : 'Tu as un badge pour le parking du siège.'), 'big'];
}
ev({ id: 'r6_visite', title: 'Visite surprise', if: isFF,
  t: () => 'Tu débarques sans prévenir dans un restaurant de ton secteur. Le directeur te voit arriver, pâlit, et fait des grands gestes à l\'équipe derrière son dos.',
  c: [
    ['Inspecter tout, jusqu\'aux frigos', () => { const pc = r6PC(); if (pc) pc.rep = clamp(pc.rep + 5); return [pick(['Frigo à 9 °C, dates dépassées, toilettes « en panne » depuis un mois. Tu as tout noté. Le directeur pleure.', 'Tout était parfait. Trop parfait. Tu as découvert plus tard qu\'un équipier t\'avait vu·e arriver sur le parking.']), 'n']; }],
    ['Mettre la main à la pâte', () => { const pc = r6PC(); if (pc) pc.rep = clamp(pc.rep + 3); fx({ happy: 6 }); return ['Tu as pris un poste en cuisine pendant le rush. Les équipiers n\'en reviennent pas. Tu as encore les réflexes.', 'g']; }]
  ] });
ev({ id: 'r6_produit', title: 'Le nouveau produit', if: isFF,
  init: () => ({ n: pick(['le burger raclette-chorizo', 'le menu « XXL Box »', 'les nuggets au fromage qui coule', 'le dessert géant à la pâte à tartiner', 'le burger végétarien qui a le goût de rien']) }),
  t: (s, c) => `Tu lances ${c.n} dans tous les restaurants de l'enseigne. Campagne de pub, affiches géantes, influenceurs payés. Le jour J arrive.`,
  c: [['Croiser les doigts', (s, c) => { const pc = r6PC(); if (chance(.5)) { if (pc) pc.rep = clamp(pc.rep + 10); S.p.fame = Math.min(100, (S.p.fame || 0) + 3); fx({ happy: 12 }); return [`Carton plein ! ${cap1(c.n)} est en rupture partout. Les gens font la queue sur le trottoir. Ton nom circule au siège.`, 'big']; } if (pc) pc.rep = clamp(pc.rep - 8); fx({ happy: -8 }); return [`Flop. ${cap1(c.n)} finit en mème sur les réseaux. Il est retiré au bout de deux semaines. Personne au siège ne te regarde dans les yeux.`, 'b']; }]] });

/* ---------- Galères et événements de l'année ---------- */
ev({ id: 'r6_hygiene', title: 'Contrôle d\'hygiène', if: isFF,
  t: () => 'Contrôle sanitaire surprise. L\'inspecteur sort une lampe torche et regarde sous la friteuse. Tout le monde arrête de respirer.',
  c: [
    ['Tout montrer, rien cacher', () => { const pc = r6PC(); if (chance(.6)) { if (pc) pc.rep = clamp(pc.rep + 4); return ['L\'inspecteur ne trouve rien de grave. Le resto passe. Le directeur paie sa tournée de sodas.', 'g']; } if (pc) pc.rep = clamp(pc.rep - 2); return ['L\'inspecteur trouve une famille de cafards qui vit sous la friteuse depuis 2014. Fermeture administrative trois jours.', 'b']; }],
    ['Le distraire pendant que les autres nettoient', () => { const pc = r6PC(); if (chance(.5)) { if (pc) pc.rep = clamp(pc.rep + 6); return ['Tu lui as parlé de son chien pendant vingt minutes. Derrière, l\'équipe a tout récuré. Contrôle réussi. Tu es un héros secret.', 'g']; } if (pc) pc.rep = clamp(pc.rep - 4); return ['Il a vu le collègue passer avec trois sacs-poubelle derrière toi. Le rapport est sévère.', 'b']; }]
  ] });
ev({ id: 'r6_client_mystere', title: 'Le client mystère', if: isFF,
  t: () => 'Un client commande un menu, regarde sa montre, note quelque chose, prend une photo de son burger et chronomètre la file. Tout le monde a compris : c\'est le client mystère.',
  c: [
    ['Tout donner pour lui', () => { const pc = r6PC(); if (pc) pc.rep = clamp(pc.rep + 5); return [`Service parfait, burger photogénique, sourire XXL. Le restaurant a eu 98/100. Tu as eu une prime de ${fmt(r6Cost(30))}. Énorme.`, 'g']; }],
    ['Le traiter comme tout le monde', () => { const pc = r6PC(); if (chance(.5)) { if (pc) pc.rep = clamp(pc.rep + 3); return ['C\'était un vrai client. Juste très bizarre. Il a laissé un pourboire, ce qui n\'arrive jamais.', 'n']; } if (pc) pc.rep = clamp(pc.rep - 4); return ['C\'était bien le client mystère. Note : 61/100. « Sourire insuffisant. » Réunion d\'équipe obligatoire.', 'b']; }]
  ] });
ev({ id: 'r6_braquage', title: 'Braquage', if: isFF,
  t: () => 'Fermeture, 1 h du matin. Deux types cagoulés entrent par la porte de derrière et demandent le coffre. Le manager tremble. Tous les regards sont sur toi.',
  c: [
    ['Garder ton calme et obéir', () => { fx({ happy: -10 }); const pc = r6PC(); if (pc) pc.rep = clamp(pc.rep + 3); return ['Ils sont repartis avec le coffre. Personne n\'est blessé. La police est arrivée 40 minutes plus tard. Tu as fait des cauchemars pendant des semaines.', 'n']; }],
    ['Déclencher l\'alarme en douce', () => { if (chance(.5)) { const pc = r6PC(); if (pc) pc.rep = clamp(pc.rep + 10); S.p.fame = Math.min(100, (S.p.fame || 0) + 2); fx({ happy: 8 }); return [G('L\'alarme a fait fuir les braqueurs les mains vides. Tu passes au journal local : « L\'équipier héroïque ». Le siège t\'envoie un mail de félicitations.', 'L\'alarme a fait fuir les braqueurs les mains vides. Tu passes au journal local : « L\'équipière héroïque ». Le siège t\'envoie un mail de félicitations.'), 'g']; } fx({ health: -12, happy: -10 }); return ['Ils t\'ont vu·e faire. Un coup de crosse, et tu te réveilles à l\'hôpital. Arrêt de travail d\'un mois.', 'b']; }]
  ] });
ev({ id: 'r6_greve', title: 'Grève', if: s => isFF(s) && yearNow() >= 1995,
  t: () => 'L\'équipe veut faire grève : pas de prime depuis deux ans, des plannings donnés la veille, et la clim en panne en plein été. Tes collègues te demandent si tu es avec eux.',
  c: [
    ['Rejoindre la grève', () => { const pc = r6PC(); fx({ money: -r6Cost(300), happy: 6 }); if (chance(.5)) return [`Trois jours de piquet de grève devant le resto. Victoire : une prime de ${fmt(r6Cost(200))} et la clim réparée. Tu as pris des photos historiques.`, 'g']; if (pc) pc.rep = clamp(pc.rep - 6); return ['La direction n\'a rien lâché. Tu as perdu trois jours de salaire, et le manager a noté ton nom.', 'b']; }, s => !(r6PC() || {}).rank || r6PC().rank < 3],
    ['Rester neutre', () => { fx({ happy: -2 }); return ['Tu as continué à bosser, gêné·e, en évitant le regard de tes collègues dehors. Ambiance glaciale pendant des semaines.', 'n']; }],
    ['Négocier avec la direction pour l\'équipe', () => { const pc = r6PC(); if (chance(.55)) { if (pc) pc.rep = clamp(pc.rep + 6); fx({ happy: 6 }); return ['Tu as servi d\'intermédiaire. Accord trouvé : plannings une semaine à l\'avance et clim réparée. Tout le monde t\'aime, des deux côtés.', 'g']; } return ['Personne n\'a voulu t\'écouter. Ni l\'équipe, ni la direction. C\'est ça, être au milieu.', 'n']; }]
  ] });
ev({ id: 'r6_burnout', title: 'Au bout du rouleau', if: s => isFF(s) && s.p.st.health < 45,
  t: () => 'Dos en compote, sommeil en miettes, odeur de friture permanente. Ce matin, en mettant ta casquette, tu t\'es mis·e à pleurer sans raison.',
  c: [
    ['Prendre un arrêt maladie', () => { fx({ health: 10, happy: 6 }); const pc = r6PC(); if (pc) pc.rep = clamp(pc.rep - 3); return ['Trois semaines d\'arrêt. Tu as dormi, marché, vu tes proches. Tu reviens plus calme, et ça se voit.', 'g']; }],
    ['Tenir le coup', () => { fx({ health: -8, happy: -6 }); const pc = r6PC(); if (pc) pc.rep = clamp(pc.rep + 2); return ['Tu as serré les dents. Le manager te remercie. Ton corps, lui, ne te remercie pas du tout.', 'b']; }],
    ['Démissionner sur un coup de tête', () => { S.p.job = null; fx({ happy: 10 }); return ['Tu as posé ta casquette sur le comptoir et tu es sorti·e. Dehors, l\'air sentait autre chose que la friture. Pour la première fois depuis longtemps.', 'n']; }]
  ] });
ev({ id: 'r6_amour', title: 'Romance en cuisine', if: s => isFF(s) && !partner() && s.p.age >= 16,
  init: () => { const p = S.p, g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'); const o = npc(g, Math.max(16, p.age - 4), p.age + 4); return { o }; },
  t: (s, c) => c.o.gender === 'F' ? `${c.o.first}, la nouvelle au drive, te sourit à chaque fois que vous vous croisez près de la chambre froide. Hier, elle t'a gardé la dernière portion de frites.` : `${c.o.first}, le nouveau au drive, te sourit à chaque fois que vous vous croisez près de la chambre froide. Hier, il t'a gardé la dernière portion de frites.`,
  c: [
    ['Lui proposer un verre après la fermeture', (s, c) => { if (chance(.6)) { addRel(Object.assign(c.o, { type: 'lover', rel: 65 })); fx({ happy: 12 }); return [`Vous avez parlé jusqu'à 4 h du matin sur le parking, assis sur des caisses de sauce. ${c.o.first} et toi, c'est officiel.`, 'g']; } fx({ happy: -5 }); return [c.o.gender === 'F' ? `${c.o.first} a souri : « Ah non, je suis juste gentille avec tout le monde. » Le drive n'a jamais paru aussi froid.` : `${c.o.first} a souri : « Ah non, je suis juste gentil avec tout le monde. » Le drive n'a jamais paru aussi froid.`, 'b']; }],
    ['Rester pro', () => ['Tu gardes ça pour toi. La chambre froide reste froide.', 'n']]
  ] });
PRO_YEAR.ff = (j, pc) => {
  if (pc.siege) pc.rep = Math.max(pc.rep, 80);
  if (!pc.brand && !S.queue.some(q => q.id === 'r6_embauche')) queue('r6_embauche');
  if (!pc.siege) {
    const x = R();
    if (x < .12) queue('r6_hygiene'); else if (x < .24) queue('r6_client_mystere'); else if (x < .28) queue('r6_braquage'); else if (x < .34) queue('r6_greve'); else if (x < .42) queue('r6_amour');
    if (S.p.st.health < 45 && chance(.3)) queue('r6_burnout');
    if (chance(.2)) { const L = ['Une jeune recrue a confondu le sel et le sucre dans les frites. Personne ne s\'en est rendu compte pendant deux heures.', 'Le manager a installé un tableau « employé du mois ». C\'est toujours le même. C\'est son neveu.', 'Quelqu\'un a commandé 200 nuggets au drive à 2 h du matin. Pour « un anniversaire ». Tu ne poseras pas de questions.', 'La machine à glace est en panne. Depuis le début de l\'année. Les clients ont arrêté de demander.'];
      say(pick(L), 'n', pc.brand || 'Fast-food'); }
  }
};

/* ---------- Le franchisé : la vie de patron ---------- */
ev({ id: 'r6_patron', title: 'Patron de franchise',
  init: () => ({ k: pick(['siege', 'equipe', 'concurrent']) }),
  t: (s, c) => { const f = S.p.flags.r6fr; const b = f ? f.brand : 'ton enseigne'; return c.k === 'siege' ? `Le siège de ${b} t'impose une rénovation complète de ton resto : bornes de commande, nouveau mobilier, nouvelles couleurs. Coût : ${fmt(r6Cost(80000))}. « Obligatoire pour garder la franchise. »` : c.k === 'equipe' ? `Ton meilleur manager t'annonce qu'il part chez le concurrent d'en face, pour ${fmt(r6Cost(100))} de plus par mois.` : `Un ${pick(['tacos', 'kebab', 'fast-food concurrent', 'food truck coréen'])} ouvre juste en face de ton resto. Leur affiche : « Deux fois plus de sauce. Deux fois moins cher. »`; },
  c: [
    ['Investir et assumer', (s, c) => { const f = S.p.flags.r6fr, a = f && S.p.assets.find(x => x.id === f.id); const cst = c.k === 'siege' ? r6Cost(80000) : r6Cost(10000); fx({ money: -cst }); if (a) a.value = Math.round(a.value * 1.08); return [c.k === 'siege' ? 'Rénovation faite. Le resto est magnifique. Les clients disent qu\'il ressemble à un aéroport. Le chiffre d\'affaires monte.' : c.k === 'equipe' ? 'Tu l\'as augmenté pour le garder. Il est resté. Il sait maintenant qu\'il peut te faire le coup chaque année.' : 'Promos, nouvelle carte, livraison : tu as contre-attaqué. Le concurrent d\'en face tient trois mois, puis ferme.', 'g']; }],
    ['Résister', (s, c) => { const f = S.p.flags.r6fr, a = f && S.p.assets.find(x => x.id === f.id); if (a) a.value = Math.round(a.value * .9); fx({ happy: -3 }); return [c.k === 'siege' ? 'Le siège t\'a mis·e sous surveillance. Audits tous les mois. Tu commences à regretter.' : c.k === 'equipe' ? 'Il est parti. Tu as dû faire les fermetures toi-même pendant deux mois.' : 'Tu n\'as rien fait. Ta clientèle de midi est partie en face. Le chiffre baisse.', 'b']; }]
  ] });
function r6Year() {
  const p = S.p; if (!p || S.dead || !p.flags.r6fr) return;
  const a = p.assets.find(x => x.id === p.flags.r6fr.id); if (!a) { p.flags.r6fr = null; return; }
  if (chance(.35)) queue('r6_patron');
}
crimeYear = (orig => () => { orig(); r6Year(); })(crimeYear);
