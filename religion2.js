/* ===== GALÈRE v5.93 — les religions approfondies (1/2) : les carrières religieuses en vraies carrières (curé, religieuse,
   pasteur, rabbin, imam, prêtre orthodoxe, moine, bonze, pandit), la vie de foi (doutes, prières exaucées, couple mixte,
   éducation des enfants) et ta communauté (bénévolat, fêtes, chorale, ragots, entraide, conflits).
   Ton respectueux : on rit des situations et des gens, jamais des croyances. ===== */
Object.assign(PRO_JOBS, { cure: 'clerg', pasteur: 'clerg', rabbin: 'clerg', imam: 'clerg', pope_ortho: 'clerg', moine: 'clerg', bonze: 'clerg', pandit: 'clerg' });
PRO_MULT.clerg = [1, 1.2, 1.5, 2, 2.6];
const isClerg = s => !!(s.p.job && proOf(s.p.job) === 'clerg');
const r24PC = () => S.p.job ? proEnsure(S.p.job) : { rep: 0, vocations: 0, sermons: 0, fid: 0 };
PRO_INIT.clerg = j => ({ fid: rnd(40, 120), sermons: 0, vocations: 0, rep: [12, 35, 70][j.lvl || 0] || 12 });
const R24_T = {
  cure: [[['Vicaire', 'Novice'], ['Curé', 'Religieuse'], ['Doyen', 'Prieure'], ['Vicaire général', 'Mère supérieure'], ['Évêque', 'Abbesse générale']]],
  pasteur: [[['Pasteur stagiaire', 'Pasteure stagiaire'], ['Pasteur', 'Pasteure'], ['Pasteur d\'une grande paroisse', 'Pasteure d\'une grande paroisse'], ['Président du consistoire', 'Présidente du consistoire'], ['Président de l\'Église protestante', 'Présidente de l\'Église protestante']]],
  rabbin: [[['Étudiant rabbinique', 'Étudiante rabbinique'], ['Rabbin', 'Rabbin'], ['Rabbin d\'une grande communauté', 'Rabbin d\'une grande communauté'], ['Grand-rabbin régional', 'Grande-rabbine régionale'], ['Grand-rabbin du pays', 'Grande-rabbine du pays']]],
  imam: [[['Étudiant en sciences islamiques', 'Étudiante en sciences islamiques'], ['Imam de quartier', 'Prédicatrice'], ['Imam d\'une grande mosquée', 'Théologienne reconnue'], ['Recteur de mosquée', 'Professeure de théologie islamique'], ['Mufti', 'Grande théologienne']]],
  pope_ortho: [[['Diacre', 'Novice'], ['Prêtre orthodoxe', 'Moniale orthodoxe'], ['Archiprêtre', 'Moniale ancienne'], ['Higoumène', 'Higoumène'], ['Métropolite', 'Higoumène d\'un grand monastère']]],
  moine: [[['Novice', 'Novice'], ['Moine copiste', 'Moniale copiste'], ['Prieur', 'Prieure'], ['Abbé', 'Abbesse'], ['Abbé général de l\'ordre', 'Abbesse générale de l\'ordre']]],
  bonze: [[['Novice', 'Novice'], ['Moine bouddhiste', 'Nonne bouddhiste'], ['Moine enseignant', 'Nonne enseignante'], ['Abbé du monastère', 'Abbesse du monastère'], ['Grand maître vénéré', 'Grande maîtresse vénérée']]],
  pandit: [[['Élève brahmane', 'Élève brahmane'], ['Pandit', 'Pandit'], ['Pandit renommé', 'Pandit renommée'], ['Grand prêtre du temple', 'Grande prêtresse du temple'], ['Maître spirituel vénéré', 'Maîtresse spirituelle vénérée']]]
};
PRO_TITLES.clerg = (j, r) => {
  const p = S.p;
  if (j.id === 'cure' && p.flags.pape) return 'Pape';
  if (j.id === 'cure' && p.flags.cardinal) return 'Cardinal';
  return gt((R24_T[j.id] || R24_T.cure)[0][r]);
};
PRO_ROWS.clerg = (j, pc) => kv('Fidèles', fmtN(pc.fid)) + kv('Sermons marquants', pc.sermons) + (pc.vocations ? kv('Vocations suscitées', pc.vocations) : '');
const r24Lieu = () => believer() ? RF().lieu : 'le lieu de culte';
const r24Fid = (pc, n) => { pc.fid = Math.max(5, Math.round(pc.fid + n)); pc.rep = clamp(pc.rep + n / 10); };

/* ---------- Actions du clergé ---------- */
PRO_ACTS.clerg = (j, pc) => {
  const L = [], y = yearNow(), mon = ['moine', 'bonze'].includes(j.id);
  L.push({ n: mon ? 'Enseigner aux novices' : j.id === 'imam' ? 'Faire le prêche du vendredi' : j.id === 'rabbin' ? 'Faire le sermon du shabbat' : 'Prêcher', d: 'Choisir ton message', ic: 'book', run: () => { if (lim('r24sermon', 3)) return ['Ta voix a besoin de repos, et tes fidèles aussi.', 'x']; queue('r24_sermon'); return proAct(pc, ['', 'q']); } });
  L.push({ n: 'Accompagner les fidèles', d: 'Mariages, naissances, deuils, confidences', ic: 'users', run: () => { if (lim('r24fid', 3)) return ['Ton agenda est plein jusqu\'à l\'an prochain.', 'x']; queue('r24_fidele'); return proAct(pc, ['', 'q']); } });
  L.push({ n: 'Gérer la communauté', d: 'Le toit qui fuit, les comptes, les conflits', ic: 'home', run: () => { if (lim('r24gest', 2)) return ['Le conseil de la communauté ne se réunit pas tous les jours, heureusement.', 'x']; queue('r24_gestion'); return proAct(pc, ['', 'q']); } });
  L.push({ n: 'Étudier les textes sacrés', d: 'La sagesse, une page après l\'autre', ic: 'book', run: () => { if (lim('r24etude', 3)) return ['Tes yeux se ferment tout seuls.', 'x']; pc.rep = clamp(pc.rep + 2); S.p.st.smarts = clamp(S.p.st.smarts + 1); faith().f = clamp(faith().f + 3); return proAct(pc, [pick(['Tu passes la nuit sur un passage difficile. À l\'aube, tu crois enfin comprendre. Au petit-déjeuner, tu n\'es plus sûr·e.', 'Tu relis un texte que tu connais par cœur, et tu y découvres quelque chose de nouveau. Ça t\'arrive à chaque fois.', 'Tu débats d\'un verset avec un vieux collègue jusqu\'à minuit. Vous n\'êtes pas d\'accord. C\'était merveilleux.']), 'g']); } });
  if (y >= 1960 && pc.rank >= 2) L.push({ n: 'Parler dans les médias', d: 'Radio, télé, et un jour les réseaux', ic: 'mic', run: () => { if (lim('r24media', 1)) return ['Une intervention par an, ton évêque ou ton conseil y tient.', 'x']; queue('r24_media'); return proAct(pc, ['', 'q']); } });
  return L;
};
PRO_YEAR.clerg = (j, pc) => {
  const p = S.p, y = yearNow();
  if (j.id === 'cure') { j.lvl = pc.rank >= 3 ? 2 : pc.rank >= 1 ? 1 : 0; if (p.flags.pape) j.salary = Math.round(pc.base * 6 / 100) * 100; }
  pc.fid = Math.round(pc.fid * (y >= 1960 && ['cure', 'pasteur', 'pope_ortho'].includes(j.id) && ['FR', 'BE', 'NL', 'GB', 'DE', 'SE', 'NO', 'DK'].includes(p.country) ? .97 : 1.01));
  if (chance(.35)) queue(pick(['r24_doute_clerc', 'r24_vocation', 'r24_argent', y >= 1990 ? 'r24_media_crise' : 'r24_vocation']));
};

ev({ id: 'r24_sermon', title: 'Le sermon', keep: true, if: isClerg,
  t: () => `${cap1(r24Lieu())} est plein. Les fidèles attendent ta parole. Tu as préparé trois sermons différents, et tu dois en choisir un.`,
  c: [['Parler de l\'amour du prochain et du pardon', () => { const pc = r24PC(); r24Fid(pc, rnd(3, 10)); pc.sermons++; return ['Tu parles du pardon. Au fond, deux frères brouillés depuis dix ans se serrent la main à la sortie. Tu fais semblant de ne pas avoir vu.', 'g']; }],
    ['Secouer les consciences sur l\'actualité', () => { const pc = r24PC(); pc.sermons++; if (chance(.55)) { r24Fid(pc, rnd(8, 20)); return ['Ton sermon engagé fait parler toute la ville. Le journal local le cite. De nouveaux fidèles viennent t\'écouter.', 'big']; } r24Fid(pc, -rnd(5, 15)); return ['Ton sermon divise. Trois familles changent de lieu de culte. Le président du conseil te demande de « rester dans ton rôle ».', 'b']; }],
    ['Faire court, c\'est jour de match', () => { const pc = r24PC(); r24Fid(pc, rnd(1, 4)); return ['Tu fais court. Personne ne s\'en plaint. Certains te remercient même en partant, discrètement.', 'n']; }]] });
ev({ id: 'r24_fidele', title: 'Un fidèle', keep: true, if: isClerg,
  t: () => pick(['Un jeune couple veut se marier chez toi dans trois semaines. Ils ne sont jamais venus. La mère de la mariée insiste beaucoup.', 'Une famille en deuil te demande de célébrer les obsèques de leur grand-père, qui détestait la religion.', 'Un homme vient te voir le soir, en larmes. Il a perdu son travail et n\'ose pas le dire à sa famille.', 'Une adolescente te pose une question sur Dieu que personne ne t\'a jamais posée. Tu n\'as pas la réponse.']),
  c: [['Prendre le temps qu\'il faut', () => { const pc = r24PC(); r24Fid(pc, rnd(2, 6)); fx({ happy: 5 }); faith().f = clamp(faith().f + 3); return [pick(['Tu écoutes, longtemps. Tu n\'as pas de solution miracle, mais la personne repart plus légère. C\'est pour ça que tu fais ce métier.', 'Tu trouves les mots justes. La famille te remercie d\'avoir parlé de lui comme il était, avec ses défauts.']), 'g']; }],
    ['Appliquer les règles à la lettre', () => { const pc = r24PC(); pc.rep = clamp(pc.rep + 1); r24Fid(pc, -rnd(1, 4)); return ['Tu appliques les règles. C\'est juste, mais un peu froid. La personne repart sans avoir trouvé ce qu\'elle cherchait.', 'n']; }]] });
ev({ id: 'r24_gestion', title: 'La vie de la communauté', keep: true, if: isClerg,
  t: () => pick([`Le toit de ${r24Lieu()} fuit. Le devis des travaux est énorme, et la caisse est presque vide.`, 'Deux familles influentes de la communauté se disputent la présidence de l\'association. Chacune vient te voir pour avoir ton soutien.', 'Le bénévole qui tient les comptes depuis trente ans veut s\'arrêter. Personne ne veut le remplacer, et personne ne comprend ses classeurs.']),
  c: [['Organiser une grande collecte', () => { const pc = r24PC(); if (chance(.6)) { r24Fid(pc, 5); return ['Kermesse, loterie, gâteaux maison : la communauté se mobilise. L\'objectif est atteint, et tout le monde s\'est bien amusé.', 'g']; } return ['La collecte rapporte la moitié de ce qu\'il faut. On mettra des seaux sous les fuites, en attendant.', 'n']; }],
    ['Rester neutre et laisser faire', () => { const pc = r24PC(); if (chance(.5)) return ['Les choses se règlent d\'elles-mêmes, avec un peu de temps et beaucoup de café.', 'n']; r24Fid(pc, -8); return ['Le conflit s\'envenime. Une partie de la communauté part ailleurs.', 'b']; }],
    ['Trancher toi-même', () => { const pc = r24PC(); pc.rep = clamp(pc.rep + 3); if (chance(.6)) return ['Tu tranches avec autorité et bienveillance. On te reproche un peu, puis on te remercie beaucoup.', 'g']; r24Fid(pc, -5); return ['Ta décision fait des mécontents. Ils écrivent à ta hiérarchie.', 'b']; }]] });
ev({ id: 'r24_media', title: 'Les médias', keep: true, if: isClerg,
  t: () => 'Une grande émission t\'invite à débattre de la place de la religion dans la société, face à un philosophe très médiatique et très sûr de lui.',
  c: [['Accepter et défendre tes convictions', s => { const pc = r24PC(); if (chance(.55)) { pc.rep = clamp(pc.rep + 8); s.p.fame = clamp((s.p.fame || 0) + 6); return ['Tu es calme, drôle et profond. Le philosophe perd son sourire. On parle de toi dans les journaux le lendemain.', 'big']; } pc.rep = clamp(pc.rep - 3); return ['Il te coupe la parole toute l\'émission. Tu as été bon·ne, mais on ne retiendra que ses formules.', 'n']; }],
    ['Refuser, ta place est auprès des fidèles', () => { r24Fid(r24PC(), 3); return ['Tu refuses. Tes fidèles apprécient. Le philosophe débat avec quelqu\'un d\'autre.', 'n']; }]] });
ev({ id: 'r24_doute_clerc', title: 'La nuit du doute', keep: true, if: isClerg,
  t: () => 'Après un enterrement d\'enfant, tu rentres chez toi et tu n\'arrives plus à prier. Pour la première fois, tu doutes de tout, même de ta vocation.',
  c: [['En parler à un ancien, ton guide spirituel', () => { faith().f = clamp(faith().f + 8); fx({ happy: 6 }); return ['Le vieux sage t\'écoute sans te juger. « Le doute fait partie de la foi », te dit-il. Tu repars plus fort·e, avec tes questions.', 'g']; }],
    ['Partir en retraite spirituelle', () => { faith().f = clamp(faith().f + 12); fx({ happy: 8 }); return ['Deux semaines de silence dans un monastère. Tu ne trouves pas toutes les réponses, mais tu retrouves la paix.', 'g']; }],
    ['Quitter le clergé', s => { s.p.job = null; faith().f = clamp(faith().f - 20); fx({ happy: -6 }); return ['Tu quittes tes fonctions. Ta communauté est triste, mais te comprend. Tu commences une autre vie, à tâtons.', 'n']; }]] });
ev({ id: 'r24_vocation', title: 'Une vocation', keep: true, if: isClerg,
  t: () => 'Un jeune de ta communauté vient te voir : il pense avoir une vocation religieuse. Ses parents, eux, rêvaient qu\'il devienne médecin.',
  c: [['L\'encourager à prendre son temps', () => { const pc = r24PC(); if (pc) { pc.vocations++; pc.rep = clamp(pc.rep + 3); } return ['Tu lui conseilles d\'étudier, de réfléchir, de vivre un peu. Cinq ans plus tard, il revient, et il est sûr. Tu es fier·ère de lui.', 'g']; }],
    ['L\'orienter vers ses études', () => ['Tu lui conseilles de finir ses études. Il devient médecin, et il vient toujours aux offices. Ses parents t\'envoient des chocolats.', 'n']]] });
ev({ id: 'r24_argent', title: 'Les comptes', if: isClerg,
  t: () => 'En vérifiant les comptes, tu découvres que le trésorier de ta communauté a « emprunté » une grosse somme dans la caisse des dons. Il dit qu\'il comptait la rendre.',
  c: [['Porter plainte', () => { const pc = r24PC(); pc.rep = clamp(pc.rep + 4); r24Fid(pc, -5); return ['La justice s\'en mêle. Une partie de la communauté te reproche d\'avoir « lavé le linge sale en public ».', 'n']; }],
    ['Régler ça en interne, avec un remboursement', () => { const pc = r24PC(); if (chance(.6)) { r24Fid(pc, 2); return ['Il rembourse tout, en pleurant, sur deux ans. Il ne touchera plus jamais aux comptes.', 'g']; } pc.rep = clamp(pc.rep - 8); return ['Il ne rembourse rien et l\'histoire sort dans la presse. On te reproche d\'avoir couvert l\'affaire.', 'b']; }]] });
ev({ id: 'r24_media_crise', title: 'La tempête médiatique', keep: true, if: isClerg,
  t: () => 'Une vidéo de ton sermon, coupée et sortie de son contexte, circule sur les réseaux. On te prête des propos que tu n\'as jamais tenus.',
  c: [['Publier la vidéo complète', () => { const pc = r24PC(); if (chance(.65)) { pc.rep = clamp(pc.rep + 2); return ['La vidéo complète montre la vérité. L\'affaire retombe, et plusieurs médias s\'excusent.', 'g']; } return ['Personne ne regarde la vidéo complète, elle dure quarante minutes. La polémique continue un temps, puis s\'éteint.', 'n']; }],
    ['Ne rien dire', () => { r24Fid(r24PC(), -4); return ['Tu te tais. Tes fidèles te connaissent et te soutiennent. Les autres oublieront.', 'n']; }]] });

/* ---------- La vie de foi ---------- */
faithYear = (orig => function () {
  orig(); const p = S.p; if (!p || S.dead || p.age < 14) return; const y = yearNow();
  const L = [];
  if (believer()) { L.push('r24_doute', 'r24_exauce'); const sp = typeof rels === 'function' ? rels('spouse')[0] : null; if (sp && typeof spouseFaith === 'function' && spouseFaith(sp) !== faith().r) L.push('r24_mixte'); if (p.rels.some(r => r.alive && r.type === 'kid' && r.age >= 5 && r.age <= 16)) L.push('r24_enfants'); }
  else if (y >= 1850) L.push('r24_athee');
  if (L.length && chance(.18)) queue(pick(L));
})(faithYear);
ev({ id: 'r24_doute', title: 'Le doute', keep: true, if: s => believer(),
  t: () => pick(['Une épreuve dans ta vie te fait douter : si Dieu existe, pourquoi tout ça ?', 'Un ami très cultivé démonte tes croyances une par une pendant un dîner. Tu n\'as rien su répondre.', 'Tu lis un livre qui remet tout en question. Tu ne dors pas de la nuit.']),
  c: [['Chercher des réponses auprès d\'un guide', () => { faith().f = clamp(faith().f + 6); fx({ happy: 3 }); return ['Tu en parles longuement avec un homme de foi. Il n\'a pas toutes les réponses, mais il a de bonnes questions. Ta foi en sort mûrie.', 'g']; }],
    ['Laisser le doute s\'installer', () => { faith().f = clamp(faith().f - 15); return ['Tu laisses les questions sans réponse. Tu vas un peu moins aux offices. Tu ne sais plus très bien où tu en es.', 'n']; }],
    ['Faire confiance malgré tout', () => { faith().f = clamp(faith().f + 3); fx({ happy: 2 }); return ['Tu ne comprends pas tout, et tu acceptes de ne pas tout comprendre. C\'est peut-être ça, la foi.', 'g']; }]] });
ev({ id: 'r24_exauce', title: 'Une prière exaucée ?', keep: true, if: s => believer(),
  t: () => pick(['Tu avais prié toute la nuit pour qu\'un proche guérisse. Les médecins ne comprennent pas : il va beaucoup mieux.', 'Tu avais prié pour trouver du travail. Le lendemain, un inconnu t\'aborde dans la rue avec une offre d\'emploi.', 'Tu avais prié pour un signe. Le matin, un oiseau se pose sur ta fenêtre et te regarde longtemps.']),
  c: [['Y voir un signe', () => { faith().f = clamp(faith().f + 12); fx({ happy: 10 }); return ['Tu remercies le ciel. Ta foi n\'a jamais été aussi forte. Tu racontes l\'histoire à tout le monde, même au boulanger.', 'g']; }],
    ['Y voir une coïncidence heureuse', () => { fx({ happy: 6 }); return ['Coïncidence ou pas, tu es heureux·se. Tu gardes la question pour plus tard.', 'n']; }]] });
ev({ id: 'r24_mixte', title: 'Deux fois deux traditions', keep: true, if: s => believer(),
  t: () => 'Ton couple vit avec deux religions différentes. Pour les fêtes, les deux familles veulent vous voir le même jour, et chacune pense que sa tradition est la bonne.',
  c: [['Célébrer les deux', () => { fx({ happy: 8 }); return ['Vous faites les deux fêtes. Double repas, double famille, double digestion. Les enfants adorent avoir deux fois des cadeaux.', 'g']; }],
    ['Alterner chaque année', () => { fx({ happy: 3 }); return ['Une année chez l\'un, une année chez l\'autre. Personne n\'est totalement content, donc c\'est juste.', 'n']; }],
    ['Créer votre propre tradition', () => { fx({ happy: 6 }); const sp = rels('spouse')[0]; if (sp) sp.rel = clamp(sp.rel + 5); return ['Vous inventez votre fête à vous, avec un peu des deux. Les deux familles râlent, puis finissent par venir.', 'g']; }]] });
ev({ id: 'r24_enfants', title: 'L\'éducation religieuse', keep: true, if: s => believer(),
  t: () => 'Ton enfant te demande pourquoi il doit aller au catéchisme, à l\'école religieuse ou aux cours, alors que ses copains jouent au foot.',
  c: [['L\'obliger, c\'est important', () => { faith().f = clamp(faith().f + 2); const k = S.p.rels.find(r => r.alive && r.type === 'kid' && r.age >= 5 && r.age <= 16); if (k) k.rel = clamp(k.rel - 4); return ['Il y va en traînant les pieds. Plus tard, il te remerciera peut-être. Ou pas.', 'n']; }],
    ['Lui expliquer et le laisser choisir', () => { const k = S.p.rels.find(r => r.alive && r.type === 'kid' && r.age >= 5 && r.age <= 16); if (k) k.rel = clamp(k.rel + 5); return ['Tu lui expliques ce que ta foi représente pour toi. Il décide d\'essayer. Il a apprécié qu\'on lui demande son avis.', 'g']; }]] });
ev({ id: 'r24_athee', title: 'Une question de sens', keep: true, if: s => !believer(),
  t: () => 'À un enterrement, en écoutant les prières, tu te surprends à envier ceux qui croient. Une amie croyante te propose de l\'accompagner un jour.',
  c: [['L\'accompagner, par curiosité', () => { fx({ happy: 4 }); if (chance(.25)) { S.p.faith = { r: faithFor(S.p.country, yearNow()) === 'sans' ? 'catholique' : faithFor(S.p.country, yearNow()), f: 40, prat: 0, conv: (faith().conv || 0) + 1 }; return ['Tu y vas une fois, puis deux. Quelque chose te parle. Petit à petit, tu trouves la foi.', 'big']; } return ['Tu y vas. C\'est beau, c\'est apaisant, mais ce n\'est pas pour toi. Tu remercies ton amie.', 'n']; }],
    ['Rester comme tu es', () => { fx({ happy: 2 }); return ['Tu trouves ton sens ailleurs : dans les gens que tu aimes, dans ce que tu fais. Ça te suffit.', 'n']; }]] });

/* ---------- Ta communauté ---------- */
ACTIVITIES.push({ id: 'r24_comm', cat: 'foi', ic: 'users', n: 'Ta communauté', d: 'Bénévolat, fêtes, chorale, entraide', w: 'free', ok: p => p.age >= 10 && believer(), why: () => 'Il faut avoir une religion', menu: () => {
  const p = S.p, F = faith(), L = [];
  L.push({ n: 'Faire du bénévolat', d: 'Distribution de repas, visites aux malades', run: () => { if (lim('r24benev', 3)) return ['Tu as déjà donné beaucoup de ton temps cette année.', 'x']; fx({ happy: rnd(4, 8) }); F.f = clamp(F.f + 3); return [pick(['Tu sers des repas chauds à cinquante personnes. Un vieux monsieur te raconte la guerre. Tu restes deux heures de plus.', 'Tu rends visite à des personnes âgées seules. Une dame te prend pour son petit-fils. Tu ne la détrompes pas.', 'Tu aides à trier des vêtements pour les familles dans le besoin. Tu trouves un manteau de 1974 en parfait état.']), 'g']; } });
  L.push({ n: 'Organiser la fête de la communauté', d: 'Repas, musique, tombola', run: () => { if (lim('r24fete', 1)) return ['La grande fête, c\'est une fois par an.', 'x']; fx({ happy: rnd(6, 12) }); if (chance(.3)) queue('r24_ragot'); return [pick(['Repas partagé, chacun apporte un plat. Il y a onze desserts et une seule salade. Fête parfaite.', 'Tu organises la tombola. Le premier prix, un vélo, est gagné par la femme du président. Les ragots commencent.']), 'g']; } });
  L.push({ n: 'Chanter dans la chorale', d: 'Répétitions le jeudi soir', run: () => { if (lim('r24chorale', 2)) return ['Ta voix demande grâce.', 'x']; fx({ happy: rnd(3, 6) }); return [pick(['Tu chantes faux, mais tu chantes fort. Le chef de chœur t\'a placé·e au fond, « pour l\'équilibre ».', 'Votre chorale chante pour la grande fête. Une vieille dame pleure au premier rang. Toi aussi, un peu.']), 'g']; } });
  if (p.money < 2000) L.push({ n: 'Demander de l\'aide à la communauté', d: 'Quand tout va mal', run: () => { if (lim('r24aide', 1)) return ['La communauté t\'a déjà aidé·e cette année.', 'x']; const g = rcost(rnd(400, 1500)); fx({ money: g, happy: 4 }); return [`La communauté se mobilise pour toi : ${fmt(g)}, des courses, et quelqu'un qui garde tes enfants. Tu ne l'oublieras pas.`, 'g']; } });
  return L;
} });
ev({ id: 'r24_ragot', title: 'Les ragots', keep: true, if: s => believer(),
  t: () => pick(['On raconte dans la communauté que tu as été vu·e en train de faire tes courses pendant l\'office. C\'est vrai.', 'Une rumeur dit que la fille du président va épouser un garçon « pas de la communauté ». On te demande ton avis.']),
  c: [['Assumer et en rire', () => { fx({ happy: 3 }); return ['Tu en ris ouvertement. Les ragots perdent tout leur intérêt quand ils ne font pas peur.', 'g']; }],
    ['Remettre les commères à leur place', () => { if (chance(.5)) return ['Tu dis ce que tu penses. On t\'évite une semaine, puis on t\'invite au prochain repas.', 'n']; fx({ happy: -4 }); return ['Ça empire. Maintenant, les ragots parlent aussi de toi.', 'b']; }]] });
