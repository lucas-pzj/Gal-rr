/* ===== GALÈRE v5.77 — colonies, étape 2 : les personnes réduites en esclavage (veillées, pécule et rachat, familles
   séparées, résistance, marronnage, soulèvement, l'après-abolition), les colonisés (indigénat, capitation, travail forcé,
   école coloniale, ascension, guerres mondiales, lutte pour l'indépendance) et les métis (entre deux mondes, statut).
   Ton sérieux pour l'esclavage ; l'ironie vise le système et ses administrateurs, jamais les victimes. ===== */
const isMetis = () => coloSt() === 'metis';
const r8Col = () => { const c = colonyOf(S.p.country); return c && c.emp; };
const r8Cost = k => Math.round(k * crimeScale() * C().cost);
const r8Sol = d => { const f = S.p.flags; f.r8sol = Math.max(0, Math.min(100, (f.r8sol || 0) + d)); };
activityList = (orig => () => { const L0 = orig(); if (!S.p) return L0; const L = L0.filter(a => { const A = ACTIVITIES.find(x => x.id === a.id); return !(A && A.r8e && !isEnslaved()) && !(a.id === 'r8_ascension' && !isColonise() && !isMetis() && !S.p.flags.r8asc); }); if (!isEnslaved()) return L; const add = ACTIVITIES.filter(a => a.r8e && avail(a) && (!a.ok || a.ok(S.p)) && !L.some(x => x.id === a.id)).map(a => Object.assign({}, a, { n: typeof a.n === 'function' ? a.n() : a.n, d: typeof a.d === 'function' ? a.d() : a.d })); return L.concat(add); })(activityList);

/* ================= LES PERSONNES RÉDUITES EN ESCLAVAGE ================= */
ACTIVITIES.push(
  { id: 'r8_jardin', r8e: 1, cat: 'papiers', ic: 'leaf', n: 'Le jardin et le marché du dimanche', d: () => `Ton pécule : ${fmt(S.p.flags.r8pec || 0)}`, w: 'free', ok: p => isEnslaved() && p.age >= 10, why: () => 'Dès 10 ans', run: () => {
    if (lim('r8_jardin', 2)) return ['Tu as déjà travaillé ton lopin jusqu\'à l\'épuisement cette année.', 'x'];
    const p = S.p, g = r8Cost(rnd(20, 60));
    if (chance(.12)) { p.flags.r8pec = Math.round((p.flags.r8pec || 0) / 2); fx({ happy: -8 }); return ['Le commandeur a découvert ta cachette. La moitié de ton pécule a disparu dans sa poche. Tu recommences.', 'b']; }
    p.flags.r8pec = (p.flags.r8pec || 0) + g; fx({ happy: 3, health: -1 });
    return [pick([`Le dimanche, tu cultives ton petit jardin, puis tu vends ignames et piments au marché du bourg. ${fmt(g)} de plus, cachés dans une boîte sous la terre battue.`, `Au marché, tu vends tes paniers tressés. Les gens reconnaissent ton travail. ${fmt(g)} de plus vers ta liberté.`]), 'g'];
  } },
  { id: 'r8_rachat', r8e: 1, cat: 'papiers', ic: 'key', n: 'Racheter une liberté', d: 'La tienne, ou celle d\'un proche', w: 'free', ok: p => isEnslaved() && p.age >= 14, why: () => 'Dès 14 ans', menu: () => {
    const p = S.p, me = r8Cost(1500 + p.age * 30), L = [{ n: `Ta liberté (${fmt(me)})`, d: `Ton pécule : ${fmt(p.flags.r8pec || 0)}`, run: () => {
      if ((p.flags.r8pec || 0) < me) return [`Il te manque ${fmt(me - (p.flags.r8pec || 0))}. Encore des dimanches, encore des années.`, 'x'];
      if (chance(.25)) { return ['Ton maître a pris l\'argent… puis a « oublié » de signer. Il en veut davantage. Tu serres les poings et tu recommences à compter.', 'b']; }
      p.flags.r8pec -= me; p.colo.st = 'colonise'; p.flags.freed = 1; fx({ happy: 30 }); return ['Le notaire signe l\'acte d\'affranchissement. Tu tiens ce papier comme on tient sa propre vie. Tu sors dans la rue, et pour la première fois, personne n\'a le droit de te dire où aller.', 'big'];
    } }];
    rels('kid|parent|sib|lover|spouse').filter(r => !r.r8free).slice(0, 3).forEach(r => { const c = r8Cost(1200); L.push({ n: `La liberté de ${r.first} (${fmt(c)})`, run: () => { if ((p.flags.r8pec || 0) < c) return [`Il te manque ${fmt(c - (p.flags.r8pec || 0))}.`, 'x']; p.flags.r8pec -= c; r.r8free = 1; r.rel = clamp(r.rel + 25); fx({ happy: 20 }); return [`Tu as racheté la liberté de ${r.first}. Toi, tu restes dans les champs. Mais ce soir, quelqu'un que tu aimes dort libre.`, 'big']; } }); });
    return L;
  } },
  { id: 'r8_veillee', r8e: 1, cat: 'esprit', ic: 'moon', n: 'La veillée', d: 'Contes, tambours, chants : ce qu\'on ne peut pas t\'enlever', w: 'free', ok: p => isEnslaved() && p.age >= 6, why: () => 'Dès 6 ans', run: () => {
    if (lim('r8_veillee', 2)) return ['Les veillées sont surveillées de près en ce moment. Il faut attendre.', 'x'];
    queue('r8_veillee'); return ['', 'q'];
  } },
  { id: 'r8_resist', r8e: 1, cat: 'papiers', ic: 'fire', n: 'Résister', d: () => `Solidarité entre vous : ${S.p.flags.r8sol || 0}/100`, w: 'free', ok: p => isEnslaved() && p.age >= 14, why: () => 'Dès 14 ans', menu: () => {
    const p = S.p, L = [
      { n: 'Ralentir le travail en douce', d: 'La résistance de tous les jours', run: () => { if (lim('r8ral', 1)) return ['On vous surveille de près. Pas cette année.', 'x']; r8Sol(5); if (chance(.2)) { fx({ health: -8, happy: -6 }); return ['Le commandeur a compris le manège. La sanction est tombée, sur toi et sur d\'autres.', 'b']; } fx({ happy: 4 }); return ['Outils « cassés », gestes lents, cannes oubliées : la récolte prend du retard. Personne ne peut prouver quoi que ce soit.', 'g']; } },
      { n: 'Tisser un réseau de solidarité', d: 'Messages, entraide, mots de passe', run: () => { if (lim('r8res', 1)) return ['Le réseau doit se faire discret.', 'x']; r8Sol(10); return ['Des plantations voisines, des messages passent par les chants, les marchés et les veillées. Vous n\'êtes pas seuls.', 'g']; } }];
    if ((p.flags.r8sol || 0) >= 40) L.push({ n: 'Préparer un soulèvement', d: 'Tout risquer pour la liberté', danger: 1, run: () => { if (lim('r8rev', 1)) return ['Il faut du temps pour tout préparer.', 'x']; queue('r8_soulevement'); return ['', 'q']; } });
    return L;
  } }
);
ev({ id: 'r8_veillee', title: 'La veillée',
  t: () => 'La nuit tombe sur les cases. On allume un petit feu. Les enfants s\'approchent, les anciens se taisent, quelqu\'un sort un tambour caché sous la paille.',
  c: [
    ['Raconter une histoire de Compère Lapin', () => { fx({ happy: 7 }); r8Sol(4); return ['Compère Lapin, petit et rusé, roule une fois de plus le gros Compère Tigre. Les enfants rient. Tout le monde comprend qui est le lapin et qui est le tigre.', 'g']; }],
    ['Jouer du tambour', () => { r8Sol(6); if (chance(.25)) { fx({ happy: -4 }); return ['Le tambour est interdit. Le maître l\'a entendu de la grande case. Le tambour a été brûlé. On en fabriquera un autre.', 'b']; } fx({ happy: 9 }); return ['Le rythme monte dans la nuit. Les corps dansent, la fatigue s\'en va un moment. Le tambour parle une langue que les maîtres ne comprennent pas.', 'g']; }],
    ['Prier en secret les esprits des ancêtres', () => { fx({ happy: 6 }); r8Sol(3); return ['Devant le maître, il faut prier son dieu. La nuit, tu parles aux tiens, ceux d\'avant, ceux de l\'autre côté de l\'océan. Ils t\'écoutent.', 'g']; }]
  ] });
ev({ id: 'r8_separation', a: [8, 60], w: 2, if: s => isEnslaved() && rels('kid|parent|sib|lover|spouse').length > 0, title: 'La vente',
  init: () => { const r = pick(rels('kid|parent|sib|lover|spouse')); return { id: r.id }; },
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.id); return r ? `Le maître a des dettes. Il annonce qu'il va vendre ${r.first} à un planteur d'une autre île. Le départ est dans trois jours.` : 'Une vente.'; },
  c: [
    ['Supplier le maître', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (chance(.2)) { fx({ happy: 5 }); return ['Le maître a changé d\'avis, sans explication. Peut-être un autre acheteur, peut-être un reste de honte. Vous restez ensemble. Pour l\'instant.', 'n']; } if (r) { r.alive = false; r.type = 'gone'; } fx({ happy: -25 }); return ['Il n\'a même pas levé les yeux de ses registres. Le bateau est parti au petit matin. Tu as couru jusqu\'au bout du quai.', 'b']; }],
    ['Préparer une fuite ensemble', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (chance(.35)) { S.p.colo.st = 'colonise'; S.p.flags.marron = 1; S.p.flags.freed = 1; fx({ happy: 20 }); return ['La nuit avant la vente, vous partez ensemble dans les mornes. Des jours de marche, la faim, la peur. Puis une communauté marronne vous accueille. Vous êtes libres, et ensemble.', 'big']; } if (r) { r.alive = false; r.type = 'gone'; } fx({ health: -15, happy: -20 }); return ['Les chiens vous ont rattrapés au bout d\'une nuit. La vente a eu lieu quand même. Tu portes les marques de cette nuit, et l\'absence.', 'b']; }],
    ['Promettre de se retrouver', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (r) { r.r8lost = 1; r.alive = false; r.type = 'gone'; } fx({ happy: -18 }); S.p.flags.r8promise = r ? r.first : 'toi'; return ['Vous vous êtes promis de vous retrouver, un jour, libres. Tu gardes un petit objet en souvenir. Tu le serres chaque nuit.', 'b']; }]
  ] });
ev({ id: 'r8_soulevement', title: 'Le soulèvement',
  t: () => 'Tout est prêt. Le signal passera de case en case à minuit. Des plantations voisines doivent suivre. Vous savez ce que vous risquez. Vous savez aussi ce que vous vivez.',
  c: [
    ['Donner le signal', () => { const p = S.p, x = R() - (p.flags.r8sol || 0) / 400;
      if (x < .3) { p.colo.st = 'colonise'; p.flags.marron = 1; p.flags.freed = 1; p.fame = clamp((p.fame || 0) + 10); fx({ happy: 25 }); return ['La révolte a embrasé trois plantations. Vous avez gagné les mornes, des dizaines d\'hommes et de femmes libres. Les colons parleront de cette nuit pendant des générations. Vous aussi, autrement.', 'big']; }
      if (x < .55) { fx({ happy: -5 }); p.flags.r8sol = Math.round((p.flags.r8sol || 0) / 2); return ['Quelqu\'un a parlé. La milice était prête. Le soulèvement a échoué avant même de commencer, et d\'autres ont payé à ta place. La colère, elle, reste.', 'b']; }
      if (chance(.4)) { die('dans le soulèvement, en combattant pour la liberté des tiens.'); return ['…', 'x']; }
      fx({ health: -20, happy: -15 }); p.flags.r8sol = Math.round((p.flags.r8sol || 0) / 2); return ['La révolte a été écrasée. Tu as survécu, de justesse. Les noms des tombés, vous les répéterez aux veillées.', 'b']; }],
    ['Attendre encore', () => { r8Sol(-5); return ['Pas encore. Pas cette nuit. Le signal ne passe pas. Mais il passera.', 'n']; }]
  ] });
ev({ id: 'r8_commandeur', a: [12, 60], w: 2, if: () => isEnslaved(), title: 'Le commandeur',
  t: () => 'Le nouveau commandeur veut se faire remarquer du maître. Cadences doublées, repos supprimé, et des coups pour celles et ceux qui ralentissent.',
  c: [
    ['Tenir, et protéger les plus faibles', () => { fx({ health: -6 }); r8Sol(6); return ['Tu prends sur toi une partie du travail de la vieille Mathurine, qui ne tient plus debout. Le soir, elle te bénit à voix basse.', 'n']; }],
    ['Saboter discrètement', () => { r8Sol(4); if (chance(.3)) { fx({ health: -10 }); return ['Tu as été pris·e. Tu portes la sanction, et tu ne regrettes rien.', 'b']; } return ['Les outils s\'émoussent, les mules boitent, le moulin tombe en panne. Le commandeur passe pour un incapable. Il est renvoyé avant la fin de la saison.', 'g']; }]
  ] });
ev({ id: 'r8_marrons', a: [10, 80], w: 2, if: s => !!s.p.flags.marron && !isEnslaved() && slaveryIn(s.p.country) > 0, title: 'Dans les mornes',
  t: () => 'La vie chez les marrons : des cases cachées dans la forêt, des jardins sur des pentes impossibles, des sentinelles jour et nuit. Un guetteur annonce qu\'une troupe de la milice monte vers le camp.',
  c: [
    ['Tendre une embuscade', () => { if (chance(.55)) { fx({ happy: 8 }); r8Sol(10); return ['La milice ne connaît pas la forêt. Vous, si. Elle redescend en désordre. Le camp est sauf, et votre réputation grandit dans toutes les plantations.', 'g']; } fx({ health: -15 }); return ['Le combat est rude. Le camp doit être abandonné. Vous repartez plus haut, plus loin, encore libres.', 'b']; }],
    ['Déplacer le camp', () => { fx({ happy: -3 }); return ['Vous démontez tout en une nuit et disparaissez plus haut dans la montagne. La milice ne trouve que des cendres froides.', 'n']; }]
  ] });

/* L'abolition : libre, sans terre ni argent */
ev({ id: 'r8_apres', title: 'Libre, et après ?',
  t: () => ['GP', 'MQ', 'RE', 'GF'].includes(S.p.country) ? 'Tu es libre. L\'officier d\'état civil t\'attribue un nom de famille, choisi par lui. Certains en ont reçu de ridicules, ou d\'humiliants. Mais tu n\'as ni terre, ni argent, ni maison. L\'ancien maître propose de te payer pour faire le même travail, au même endroit.' : 'Tu es libre. Mais tu n\'as ni terre, ni argent, ni maison. L\'ancien maître propose de te payer pour faire le même travail, au même endroit.',
  c: [
    ['Rester, mais payé·e', () => { fx({ money: r8Cost(300), happy: 2 }); return ['Même champ, même chaleur, même maître. Mais le soir, tu rentres chez toi, et personne ne peut te vendre. Ce n\'est pas rien. Ce n\'est pas assez.', 'n']; }],
    ['Partir en ville', () => { fx({ happy: 6 }); return [G('Tu pars vers le bourg avec un baluchon. Tu deviens portefaix, puis journalier : n\'importe quoi, du moment que c\'est ton choix.', 'Tu pars vers le bourg avec un baluchon. Tu deviens blanchisseuse, puis marchande : n\'importe quoi, du moment que c\'est ton choix.'), 'g']; }],
    ['Défricher un lopin dans les mornes', () => { fx({ happy: 8, health: -3 }); addAsset({ k: 'land', n: 'Lopin défriché dans les mornes', value: r8Cost(400), cost: 0 }); return ['Tu défriches un bout de terre que personne ne réclame. C\'est petit, c\'est dur, c\'est à toi. Tes enfants mangeront ce que tu as planté.', 'big']; }]
  ] });

/* ================= LES COLONISÉS ================= */
const r8ColEv = (o, cond) => ev(Object.assign({ w: 2, if: s => isColonise() && !isEnslaved() && !!colonyOf(s.p.country) && (!cond || cond(s)) }, o));
r8ColEv({ id: 'r8_indigenat', a: [14, 80], from: 1881, to: 1946, title: 'Le code de l\'indigénat',
  t: () => 'L\'administrateur te convoque. Motif : « attitude irrespectueuse » envers un agent de l\'administration. Tu n\'as pas salué assez vite. Sous le code de l\'indigénat, il peut te punir sans procès.',
  c: [
    ['Payer l\'amende sans discuter', () => { const f = r8Cost(rnd(50, 150)); fx({ money: -f, happy: -5 }); return [`${fmt(f)} d'amende, pour un salut trop lent. Le même jour, un colon a giflé un enfant dans la rue. Personne ne l'a convoqué.`, 'n']; }],
    ['Demander à être jugé·e', () => { if (chance(.6)) { fx({ happy: -8 }); return ['« Il n\'y a pas de procès pour ça. » Quinze jours de travaux forcés sur la route. L\'administrateur ne lève même pas les yeux.', 'b']; } S.p.indep = Math.min(100, (S.p.indep || 0) + 5); return ['Un avocat de passage a pris ton affaire. L\'administrateur, gêné, a classé le dossier. Une petite victoire, qui fait le tour du village.', 'g']; }]
  ] }, s => (r8Col() || '') === 'FR');
r8ColEv({ id: 'r8_capitation', a: [16, 80], from: 1890, to: 1960, title: 'L\'impôt de capitation',
  t: () => `Le chef de canton passe dans le village : chaque adulte doit payer l'impôt de capitation, ${fmt(r8Cost(60))} par tête, en argent. Mais personne n'a d'argent : il faut vendre la récolte, ou partir travailler pour les colons.`,
  c: [
    ['Vendre ta récolte à bas prix', () => { fx({ money: -r8Cost(60), happy: -4 }); return ['Le commerçant colon fixe le prix. Ton grenier est vide avant l\'hiver, mais l\'impôt est payé.', 'n']; }],
    ['Partir travailler sur un chantier', () => { fx({ money: r8Cost(30), health: -5 }); return ['Trois mois sur un chantier de route, loin des tiens, pour un salaire de misère. Juste assez pour l\'impôt.', 'n']; }],
    ['Refuser de payer', () => { if (chance(.5)) { fx({ happy: -8, health: -4 }); return ['Les gardes sont venus prendre tes chèvres, et ont frappé ton père qui protestait. Le village a tout vu.', 'b']; } S.p.indep = Math.min(100, (S.p.indep || 0) + 6); return ['Tout le village a refusé avec toi. Le chef de canton est reparti les mains vides. L\'administration enverra la troupe, plus tard.', 'g']; }]
  ] });
r8ColEv({ id: 'r8_corvee', a: [16, 55], from: 1900, to: 1946, title: 'Le travail forcé',
  t: () => `L'administration réquisitionne les hommes valides du village pour ${pick(['construire le chemin de fer Congo-Océan', 'tracer une route à travers la forêt', 'récolter le caoutchouc pour une compagnie concessionnaire', 'porter les bagages d\'une colonne militaire'])}. On parle de milliers de morts sur ces chantiers.`,
  c: [
    ['Partir, pour protéger ta famille', () => { if (chance(.12)) { die('sur un chantier du travail forcé, loin des tiens.'); return ['…', 'x']; } fx({ health: -15, happy: -10 }); return ['Deux ans de chantier. La faim, les fièvres, les coups. Tu reviens maigre et vieilli. Beaucoup ne sont pas revenus.', 'b']; }, s => s.p.gender === 'M'],
    ['Fuir en brousse', () => { if (chance(.6)) { fx({ happy: 4 }); S.p.indep = Math.min(100, (S.p.indep || 0) + 4); return ['Tu disparais en brousse le temps que la réquisition passe. Des villages entiers se vident ainsi. L\'administration parle de « population fuyante ».', 'g']; } fx({ health: -8 }); return ['Rattrapé·e. Tu fais le chantier quand même, avec une punition en plus.', 'b']; }],
    ['Voir partir les hommes du village', () => { fx({ happy: -10 }); return ['Ton mari, tes frères, tes voisins partent encadrés par des gardes. Le village reste aux femmes, aux enfants et aux anciens. Il faudra tout faire, en attendant.', 'n']; }, s => s.p.gender === 'F']
  ] });
r8ColEv({ id: 'r8_ecole', a: [6, 12], once: true, from: 1880, title: 'L\'école coloniale',
  t: () => `Premier jour à l'école coloniale. Le maître fait répéter : « ${r8Col() === 'FR' ? 'Nos ancêtres les Gaulois avaient les cheveux blonds et les yeux bleus' : 'Notre roi est le plus grand roi du monde'}. » Un camarade parle dans votre langue : on lui accroche au cou « le symbole », un objet humiliant qu'il devra garder jusqu'à ce qu'il dénonce un autre élève.`,
  c: [
    ['Apprendre pour mieux t\'en servir', () => { S.p.st.smarts = clamp(S.p.st.smarts + 5); return ['Tu apprends tout, plus vite que les autres. Tu ne crois pas un mot des Gaulois, mais tu retiens chaque leçon. Un jour, tu sauras t\'en servir.', 'g']; }],
    ['Parler ta langue quand même', () => { fx({ happy: 4 }); S.p.indep = Math.min(100, (S.p.indep || 0) + 3); return ['Tu as hérité du symbole. Tu l\'as gardé une semaine sans dénoncer personne. Les autres élèves s\'en souviennent encore.', 'n']; }]
  ] });
r8ColEv({ id: 'r8_ville', a: [14, 70], from: 1860, title: 'La ville coupée en deux',
  t: () => 'D\'un côté, la ville européenne : avenues, électricité, cafés réservés. De l\'autre, ton quartier : pas d\'eau courante, rues en terre. Aujourd\'hui, tu dois traverser pour une démarche, et le gardien du square te barre le passage.',
  c: [
    ['Faire le tour', () => { fx({ happy: -3 }); return ['Tu fais le grand tour, en silence. Tu arrives en retard. Le fonctionnaire te reproche ton retard.', 'n']; }],
    ['Passer quand même', () => { if (chance(.4)) { fx({ health: -5, happy: -3 }); return ['Le gardien a appelé un agent. On t\'a ramené·e de « ton » côté, sans douceur.', 'b']; } S.p.indep = Math.min(100, (S.p.indep || 0) + 3); return ['Tu passes, tête haute. Le gardien hésite, puis te laisse. Des enfants de ton quartier t\'ont vu·e. Ils retiendront.', 'g']; }]
  ] });

/* L'ascension malgré tout */
ACTIVITIES.push({ id: 'r8_ascension', cat: 'esprit', ic: 'up', from: 1880, to: 1975, n: 'Viser plus haut', d: () => ['Décrocher une bourse', 'Réussir tes études en métropole', 'Faire carrière', 'Faire carrière'][S.p.flags.r8asc || 0], w: 'free',
  ok: p => p.age >= 16 && (isColonise() || isMetis()) && !isEnslaved() && (!!colonyOf(p.country) || !!p.flags.r8asc), why: () => 'Pour les colonisés, dès 16 ans',
  run: () => { if (lim('r8asc', 1)) return ['Une étape à la fois. L\'an prochain.', 'x']; const st = S.p.flags.r8asc || 0; queue(['r8_bourse', 'r8_metropole', 'r8_carriere', 'r8_carriere'][st]); return ['', 'q']; } });
ev({ id: 'r8_bourse', title: 'La bourse',
  t: () => 'L\'administration accorde chaque année quelques bourses pour étudier en métropole. Une poignée de places pour toute la colonie. L\'examinateur te regarde comme une curiosité.',
  c: [['Tout donner à l\'examen', () => { const p = S.p; if (chance(.25 + p.st.smarts / 200)) { p.flags.r8asc = 1; fx({ happy: 15 }); const emp = r8Col() || (p.colo && p.colo.emp) || 'FR'; moveTo(emp, pick(placeInfo(emp).cities), 'voyage'); return ['Reçu·e ! Une bourse, un billet de bateau, une valise en carton. Tu pars pour la métropole. Ta mère pleure sur le quai, de fierté et de peur.', 'big']; } return ['Recalé·e. La place est allée au fils d\'un notable « bien vu de l\'administration ». Tu retenteras.', 'b']; }]] });
ev({ id: 'r8_metropole', title: 'Étudiant·e en métropole',
  t: () => yearNow() >= 1930 && yearNow() <= 1960 ? 'Paris, une chambre de bonne glaciale, et des cours où l\'on t\'explique ta propre histoire de travers. Au café, tu rencontres d\'autres étudiants des colonies. On y parle de poésie, de fierté, d\'un mot nouveau : la négritude.' : 'Une ville grise, une chambre glaciale, des regards insistants dans le métro. Et les cours, où l\'on t\'explique ta propre histoire de travers.',
  c: [
    ['Bûcher jusqu\'au diplôme', () => { const p = S.p; p.flags.r8asc = 2; p.st.smarts = clamp(p.st.smarts + 8); fx({ happy: 8 }); return ['Diplôme en poche, avec mention. Ton professeur, étonné, te dit que tu es « une exception ». Tu lui réponds que non : juste quelqu\'un à qui on a enfin donné une chance.', 'big']; }],
    ['Te lancer dans la politique étudiante', () => { const p = S.p; p.flags.r8asc = 2; p.indep = Math.min(100, (p.indep || 0) + 15); p.fame = clamp((p.fame || 0) + 4); return ['Journaux étudiants, réunions enfumées, manifestes. Tu décroches ton diplôme quand même, et une fiche à ton nom dans les dossiers de la police.', 'g']; }]
  ] });
ev({ id: 'r8_carriere', title: 'Faire carrière',
  t: () => 'Diplôme en main, deux chemins s\'ouvrent. Mais même avec le même diplôme, on te propose un salaire inférieur à celui d\'un collègue venu de métropole.',
  c: [
    ['Ouvrir ton cabinet au pays', () => { const p = S.p; p.flags.r8asc = 3; fx({ money: r8Cost(6000), happy: 10 }); p.fame = clamp((p.fame || 0) + 5); return [`Tu ouvres ton cabinet ${pick(['d\'avocat', 'de médecin'])} au pays. La file d'attente déborde dans la rue. Les gens viennent de loin pour voir « l'un des nôtres ».`, 'big']; }],
    ['Te présenter à la députation', () => { const p = S.p; p.flags.r8asc = 3; if (yearNow() >= 1914 && chance(.45 + (p.fame || 0) / 200)) { p.fame = clamp((p.fame || 0) + 15); fx({ happy: 15 }); return ['Élu·e ! Tu montes à la tribune de l\'Assemblée, en métropole. Certains députés ricanent. Ton discours les fait taire.', 'big']; } return ['Battu·e, par un candidat soutenu par l\'administration et quelques urnes bien remplies. Tu retiens la leçon. Et les noms.', 'b']; }]
  ] });

/* Guerres mondiales vues des colonies */
r8ColEv({ id: 'r8_ww1', a: [18, 40], once: true, from: 1914, to: 1918, title: 'La Grande Guerre', if: s => isColonise() && !!colonyOf(s.p.country) && s.p.gender === 'M',
  t: () => 'Les recruteurs arrivent au village. La métropole est en guerre et réclame des soldats : la « force noire ». On promet la citoyenneté, des médailles, une pension. Les chefs doivent fournir un quota d\'hommes.',
  c: [
    ['Partir au front', () => { if (chance(.18)) { die('dans la boue de Verdun, à des milliers de kilomètres de chez toi.'); return ['…', 'x']; } const p = S.p; fx({ health: -12, happy: -6 }); p.flags.r8vet = 1; p.fame = clamp((p.fame || 0) + 3); return ['Verdun, le Chemin des Dames, le froid que tu n\'avais jamais connu. Tu reviens avec une médaille et une pension trois fois plus petite que celle de tes camarades de métropole.', 'b']; }],
    ['Te cacher pour échapper au recrutement', () => { if (chance(.5)) return ['Tu passes la guerre caché en brousse. Le village a dû fournir un autre homme à ta place. Tu le sais.', 'n']; return ['Retrouvé et enrôlé de force. Tu pars quand même, encadré par des gardes.', 'b']; }]
  ] });
r8ColEv({ id: 'r8_ww2', a: [18, 40], once: true, from: 1939, to: 1945, title: 'La Seconde Guerre mondiale', if: s => isColonise() && !!colonyOf(s.p.country) && s.p.gender === 'M',
  t: () => 'La guerre recommence. Les tirailleurs sont envoyés défendre la France, puis la libérer. On te promet que cette fois, après la victoire, tout changera.',
  c: [['Partir', () => { if (chance(.12)) { die('en combattant pour la libération d\'un pays qui n\'était pas le tien.'); return ['…', 'x']; } const p = S.p; p.flags.r8vet = 2; fx({ health: -10 }); p.indep = Math.min(100, (p.indep || 0) + 10); return ['Débarquement de Provence, la remontée vers le Rhin. Puis, à l\'approche de la victoire, on te retire de ton unité et on te renvoie chez toi : les photos de la Libération doivent montrer des soldats blancs. Tu ne l\'oublieras pas.', 'b']; }]] });
r8ColEv({ id: 'r8_thiaroye', a: [20, 50], once: true, from: 1944, to: 1944, title: 'Thiaroye', if: s => s.p.country === 'SN' && !!s.p.flags.r8vet,
  t: () => 'Camp de Thiaroye, près de Dakar. Les tirailleurs démobilisés réclament leur solde et leurs primes, promises depuis des mois. Le 1er décembre au matin, la troupe encercle le camp.',
  c: [['Rester avec tes camarades', () => { if (chance(.3)) { die('à Thiaroye, le 1er décembre 1944, en réclamant la solde qui t\'était due.'); return ['…', 'x']; } const p = S.p; fx({ happy: -20 }); p.indep = Math.min(100, (p.indep || 0) + 20); return ['La troupe a tiré sur les tirailleurs. Des dizaines de morts, peut-être des centaines : le chiffre restera longtemps caché. Tu as survécu. Tu passeras ta vie à raconter ce matin-là.', 'b']; }]] });
r8ColEv({ id: 'r8_citoyen', a: [5, 99], once: true, from: 1946, to: 1946, title: 'Citoyen·ne', if: s => isColonise() && r8Col() === 'FR',
  t: () => 'La loi Lamine Guèye proclame que tous les habitants des territoires d\'outre-mer sont désormais citoyens français. Le code de l\'indigénat est aboli. Sur le papier.',
  c: [['Y croire, un peu', () => { fx({ happy: 10 }); return ['Tu as des droits, enfin écrits noir sur blanc. Dans la réalité, les colons votent encore dans un autre collège électoral que toi. Mais la porte est entrouverte.', 'g']; }]] });

/* La lutte pour l'indépendance */
r8ColEv({ id: 'r8_repression', a: [16, 80], from: 1920, title: 'La répression', if: s => isColonise() && !!colonyOf(s.p.country) && (s.p.indep || 0) >= 30,
  t: () => 'La police coloniale a ton nom sur une liste. Des inspecteurs fouillent ta maison, interrogent tes voisins, et proposent de l\'argent à qui te dénoncera.',
  c: [
    ['Passer dans la clandestinité', () => { const p = S.p; p.indep = Math.min(100, (p.indep || 0) + 10); fx({ happy: -6 }); return ['Faux papiers, planques, messages codés. Tu ne dors jamais deux nuits au même endroit. Le mouvement grandit autour de toi.', 'n']; }],
    ['Assumer publiquement ton combat', () => { const p = S.p; p.fame = clamp((p.fame || 0) + 6); if (chance(.45)) return arrest(rnd(1, 4), 'Arrêté·e pour « atteinte à la souveraineté ».'); p.indep = Math.min(100, (p.indep || 0) + 8); return ['Tu parles à visage découvert. Ton arrestation ferait trop de bruit : l\'administration hésite. Ta voix porte plus loin que jamais.', 'g']; }]
  ] });
r8ColEv({ id: 'r8_negoce', a: [20, 80], once: true, from: 1945, title: 'La table des négociations', if: s => { const c = colonyOf(s.p.country); return isColonise() && !!c && c.to - yearNow() <= 3 && c.to - yearNow() >= 0 && (s.p.indep || 0) >= 50; },
  t: () => 'Ton nom compte désormais dans le mouvement. La métropole propose des négociations. Certains de tes camarades veulent continuer la lutte jusqu\'au bout ; d\'autres disent qu\'il faut signer.',
  c: [
    ['Négocier', () => { const p = S.p; p.indep = Math.min(100, (p.indep || 0) + 15); p.fame = clamp((p.fame || 0) + 10); return ['Des semaines de discussions, de nuits blanches et de compromis. Tu obtiens la date de l\'indépendance. Certains te reprochent d\'avoir trop cédé. L\'Histoire jugera.', 'big']; }],
    ['Continuer la lutte', () => { const p = S.p; if (chance(.15)) { die('dans les derniers mois de la lutte, si près du but.'); return ['…', 'x']; } p.indep = Math.min(100, (p.indep || 0) + 20); p.fame = clamp((p.fame || 0) + 8); return ['Tu refuses de signer tant que tout n\'est pas obtenu. Les derniers mois sont terribles. Mais quand l\'indépendance arrive, personne ne peut dire qu\'on vous l\'a donnée : vous l\'avez prise.', 'big']; }]
  ] });
ev({ id: 'r8_ministre', title: 'Le nouveau pays',
  t: () => 'Le premier gouvernement de ton pays indépendant se forme. On te propose un ministère. Tout est à construire : écoles, hôpitaux, routes, et une administration à inventer.',
  c: [
    ['Accepter', () => { const p = S.p; p.fame = clamp((p.fame || 0) + 15); fx({ happy: 12, money: r8Cost(10000) }); p.flags.r8min = 1; return ['Te voilà ministre. Le premier jour, tu découvres que les colons sont partis avec les archives, les clés et les machines à écrire. Vous commencez avec des cahiers d\'écolier. Et une énorme fierté.', 'big']; }],
    ['Refuser et rester libre', () => { fx({ happy: 6 }); return ['Tu refuses. Tu as fait ta part. Tu préfères garder ta voix libre, pour dire aux nouveaux puissants ce que tu disais aux anciens.', 'n']; }]
  ] });

/* ================= LES MÉTIS ================= */
ev({ id: 'r8_pere', a: [6, 18], w: 4, once: true, if: () => isMetis(), title: 'Le père',
  t: () => 'Ton père est un colon. Il ne t\'a jamais vraiment reconnu·e, mais il passe parfois devant la maison de ta mère. Aujourd\'hui, il s\'arrête et te regarde longtemps.',
  c: [
    ['Aller lui parler', () => { const p = S.p; if (chance(.4)) { p.flags.r8recon = 1; fx({ happy: 12, money: r8Cost(800) }); p.st.smarts = clamp(p.st.smarts + 3); return ['Il te reconnaît officiellement, devant le notaire. Tu portes désormais son nom, et il paie ton école. Sa famille légitime, en métropole, n\'en saura rien.', 'big']; } fx({ happy: -10 }); return ['Il a détourné les yeux et il est reparti sans un mot. Tu as compris que tu n\'existerais jamais pour lui.', 'b']; }],
    ['Lui tourner le dos', () => { fx({ happy: 3 }); return ['Tu lui tournes le dos et tu rentres chez ta mère. C\'est elle, ta famille. Lui, c\'est un inconnu qui passe.', 'n']; }]
  ] });
ev({ id: 'r8_metis', a: [12, 60], w: 2, if: () => isMetis() && !!colonyOf(S.p.country), title: 'Entre deux mondes',
  t: () => pick(['Au cercle des colons, on te sert, mais personne ne te parle. Au village de ta mère, on t\'appelle « le petit blanc ». Tu n\'es chez toi nulle part, ou partout.', 'Une loi coloniale décide quels métiers te sont permis, quels vêtements tu peux porter, et si tu peux hériter de ton père. Une autre loi, l\'an prochain, dira peut-être le contraire.']),
  c: [
    ['Choisir le camp de ta mère', () => { const p = S.p; p.indep = Math.min(100, (p.indep || 0) + 6); fx({ happy: 5 }); return ['Tu choisis le monde de ta mère : sa langue, sa famille, ses combats. Ton père ne te le pardonne pas. Ta mère sourit.', 'g']; }],
    ['Jouer des deux mondes', () => { fx({ money: r8Cost(500), happy: 2 }); return ['Tu parles aux deux, tu sers d\'intermédiaire, d\'interprète, de passeur. Tout le monde a besoin de toi. Personne ne te fait confiance.', 'n']; }],
    ['Tracer ta propre route', () => { fx({ happy: 6 }); S.p.st.smarts = clamp(S.p.st.smarts + 2); return ['Ni l\'un, ni l\'autre : toi. Tu te forges une identité à toi, et elle te va très bien.', 'g']; }]
  ] });
ev({ id: 'r8_couleur', a: [10, 99], once: true, from: 1792, to: 1833, if: () => isMetis() && r8Col() === 'FR', title: 'Libres de couleur',
  t: () => yearNow() < 1802 ? 'Un décret de Paris accorde l\'égalité des droits aux libres de couleur. Les colons blancs sont furieux. Toi, tu relis le texte trois fois.' : 'Les droits accordés aux libres de couleur sont remis en cause. On te rappelle ta « place ». Il faudra attendre 1833 pour qu\'ils te soient rendus.',
  c: [['Te battre pour tes droits', () => { const p = S.p; p.fame = clamp((p.fame || 0) + 4); fx({ happy: 3 }); return [G('Pétitions, réunions, procès : tu ne lâches rien. Tu fais partie de ceux qui obligent la loi à tenir ses promesses.', 'Pétitions, réunions, procès : tu ne lâches rien. Tu fais partie de celles qui obligent la loi à tenir ses promesses.'), 'g']; }]] });

/* ---------- Moteur annuel ---------- */
function r8Year() {
  const p = S.p; if (!p || S.dead) return;
  if (p.flags.freed && !p.flags.r8apres && slaveryIn(p.country) === 0 && !p.flags.marron) { p.flags.r8apres = 1; queue('r8_apres'); }
  if (p.flags.indepHero && !p.flags.r8min && !p.flags.r8minAsk) { p.flags.r8minAsk = 1; queue('r8_ministre'); }
  if (isEnslaved() && p.flags.r8promise && chance(.04)) { const n = p.flags.r8promise; p.flags.r8promise = null; fx({ happy: 15 }); say(`Au marché du bourg, une silhouette familière. C'est ${n}. Des années ont passé. Vous vous êtes reconnus au premier regard.`, 'big', 'Retrouvailles'); }
}
crimeYear = (orig => () => { orig(); r8Year(); })(crimeYear);
