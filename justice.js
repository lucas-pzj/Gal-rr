/* ===== GALÈRE v5.30 — avocat·e et juge : affaires à plaider (procès interactif), cabinet, concours de la magistrature, verdicts ===== */
const isLaw = s => !!(s.p.job && proOf(s.p.job) === 'law');
const isJudge = s => !!(s.p.job && proOf(s.p.job) === 'judge');
PRO_INIT.law = () => ({ wins: 0, losses: 0, deals: 0, cab: false, offers: null, offY: null, big: [] });
PRO_TRAIN.law = j => j.id === 'avocat' && yearNow() >= 1941 ? { yrs: 1, n: ['Élève avocat', 'Élève avocate'], pay: .4 } : null;
PRO_TRAIN.lawExam = j => chance(.55 + (S.p.st.smarts - 50) / 120) ? 'Certificat d\'aptitude (CAPA) en poche, tu prêtes serment' : false;
PRO_TITLES.law = (j, r) => j.id === 'avocat_old' ? gt([['Avocat débutant au Parlement', 'Avocate débutante'], ['Avocat au Parlement', 'Avocate'], ['Avocat réputé', 'Avocate réputée'], ['Grand avocat du Parlement', 'Grande avocate'], ['Bâtonnier de l\'ordre', 'Bâtonnière de l\'ordre']][r])
  : gt([['Avocat collaborateur', 'Avocate collaboratrice'], ['Avocat', 'Avocate'], ['Avocat réputé', 'Avocate réputée'], [j.pc.cab ? 'Avocat à la tête de son cabinet' : 'Associé du cabinet', j.pc.cab ? 'Avocate à la tête de son cabinet' : 'Associée du cabinet'], ['Ténor du barreau', 'Ténor du barreau']][r]);
PRO_ROWS.law = (j, pc) => kv('Affaires gagnées', `${pc.wins} sur ${pc.wins + pc.losses + pc.deals}`) + (pc.deals ? kv('Accords négociés', pc.deals) : '') + (pc.big.length ? kv('Grandes affaires', esc(pc.big.slice(-3).join(' · '))) : '') + (pc.cab ? kv('Cabinet', 'Le tien') : '');
const lawLv = pc => clamp(35 + pc.rep * .5 + (S.p.st.smarts - 50) / 3 + (hid('charm') - 50) / 5);
const LAW_CASES = () => {
  const y = yearNow();
  return [
    { q: 'vol avec effraction', who: () => pick(['un jeune du quartier', 'un cambrioleur récidiviste', 'une mère de famille aux abois']), ev: [40, 65], fee: .05 },
    { q: 'escroquerie', who: () => pick(['un homme d\'affaires flamboyant', 'un faux comte', 'un vendeur de remèdes miracles']), ev: [45, 70], fee: .12 },
    { q: 'meurtre', who: () => pick(['une épouse accusée d\'avoir empoisonné son mari', 'un ouvrier accusé d\'avoir tué son contremaître', 'un notable au-dessus de tout soupçon']), ev: [55, 80], fee: .2, big: 1 },
    { q: 'braquage à main armée', who: () => pick(['un braqueur célèbre', 'un ancien légionnaire', 'le chef présumé d\'un gang']), ev: [55, 78], fee: .16, from: 1900 },
    { q: 'trafic de stupéfiants', who: () => pick(['un « petit » dealer', 'un baron de la drogue', 'un rappeur à la mode']), ev: [50, 75], fee: .15, from: 1916 },
    { q: 'fraude fiscale', who: () => pick(['un footballeur international', 'un grand patron', 'une star de la chanson']), ev: [50, 72], fee: .3, from: 1920, big: 1 },
    { q: 'corruption', who: () => pick(['un ministre', 'un maire de grande ville', 'un député influent']), ev: [55, 80], fee: .35, from: 1880, big: 1 },
    { q: 'harcèlement en ligne', who: () => pick(['un influenceur', 'un anonyme démasqué', 'une star de la téléréalité']), ev: [45, 70], fee: .1, from: 2010 }
  ].filter(c => !c.from || y >= c.from);
};
function lawOffers(pc) {
  const y = yearNow();
  if (pc.offY === y && pc.offers) return pc.offers;
  const L = LAW_CASES().sort(() => R() - .5).slice(0, 3);
  pc.offers = L.map(c => { const e = rnd(c.ev[0], c.ev[1]); return { q: c.q, who: c.who(), ev: e, fee: Math.round(pc.base * c.fee * (1 + pc.rep / 60) / 10) * 10, big: !!c.big }; });
  pc.offY = y; return pc.offers;
}
const lawDiff = e => e >= 70 ? 'dossier accablant' : e >= 58 ? 'dossier solide' : e >= 48 ? 'dossier contestable' : 'dossier fragile';
function lawCaseEnd(c, res) {
  const p = S.p, j = p.job; if (!j || !j.pc || proOf(j) !== 'law') return ['Le procès se termine sans toi.', 'n'];
  const pc = j.pc, cab = pc.cab ? 1.6 : 1;
  pc.act = 1;
  if (res === 'deal') { pc.deals++; const g = Math.round(c.fee * .8 * cab); fx({ money: g }); pc.rep = clamp(pc.rep + 1); return [`Tu obtiens un accord : ${c.who} écope d'une peine réduite. Honoraires : ${fmt(g)}.`, 'n']; }
  if (res === 'win') {
    pc.wins++; const g = Math.round(c.fee * 1.3 * cab); fx({ money: g, happy: 10 }); pc.rep = clamp(pc.rep + (c.big ? 8 : 4)); if (c.big) { pc.big.push(`${cap1(c.who)} (${yearLabel(yearNow(), 0)})`); p.fame = clamp(p.fame + 5); }
    const guilty = chance(.25) ? ' Sur les marches du palais, ton client te glisse un clin d\'œil. Tu préfères ne pas savoir.' : '';
    return [`${c.pl || ''} ${cap1(courtJury())} revient : ACQUITTEMENT ! ${cap1(c.who)} ressort libre. Honoraires : ${fmt(g)}.${guilty}`.trim(), 'big'];
  }
  pc.losses++; const g = Math.round(c.fee * .5 * cab); fx({ money: g, happy: -6 }); pc.rep = clamp(pc.rep - (c.big ? 5 : 2));
  return [`${c.pl || ''} Verdict : coupable. ${cap1(c.who)} part en prison sous tes yeux. Honoraires : ${fmt(g)}, et un goût amer.`.trim(), 'b'];
}
PRO_ACTS.law = (j, pc) => {
  const y = yearNow(), L = [];
  L.push({ n: 'Prendre une affaire', d: 'Choisis ton client, puis plaide tout le procès', ic: 'gavel', menu: () => lawOffers(pc).map((o, i) => ({ n: `${cap1(o.who)} · ${o.q}`, d: `${lawDiff(o.ev)} · honoraires ${fmt(o.fee)}${o.big ? ' · affaire médiatique' : ''}`, ic: 'gavel', run: () => {
    if (lim('law_case', 3)) return ['Ton agenda d\'audiences est plein pour l\'année.', 'x'];
    pc.offers = pc.offers.filter(x => x !== o);
    return proAct(pc, courtStart({ mode: 'def', who: o.who, q: o.q, ev: o.ev, lv: lawLv(pc), fee: o.fee, big: o.big }));
  } })) });
  L.push({ n: y >= 1791 ? 'Défendre un démuni (commis d\'office)' : 'Défendre un pauvre bougre', d: 'Peu d\'argent, de la réputation et une bonne conscience', ic: 'heart', run: () => {
    if (lim('law_offi', 1)) return ['Tu as déjà fait ta part cette année.', 'x'];
    const ok = chance(.45 + lawLv(pc) / 250); pc.rep = clamp(pc.rep + (ok ? 3 : 1)); fx({ happy: ok ? 6 : -2 }); if (ok) pc.wins++; else pc.losses++;
    return proAct(pc, [ok ? 'Tu obtiens la relaxe d\'un SDF accusé d\'un vol qu\'il n\'a pas commis. Il pleure dans tes bras.' : 'Tu fais de ton mieux pour un jeune paumé. Le juge est pressé, ton client prend six mois.', ok ? 'g' : 'n']);
  } });
  if (!pc.cab && pc.rep >= 45) { const cost = Math.round(pc.base * 1 / 100) * 100; L.push({ n: 'Ouvrir ton propre cabinet', d: `${fmt(cost)} · honoraires ×1,6`, ic: 'home', run: () => { const e = pay(cost); if (e) return [e, 'x']; pc.cab = true; proRetitle(j, true); return proAct(pc, [`Ton nom sur une plaque de cuivre, rue du Palais. Cabinet ouvert : les honoraires grimpent.`, 'big']); } }); }
  if (y >= 1791 && j.id === 'avocat') L.push({ n: 'Passer le concours de la magistrature', d: S.p.age > 50 ? 'Trop tard pour toi' : 'Devenir juge', dis: S.p.age > 50, ic: 'gavel', run: () => {
    if (lim('law_enm', 1)) return ['Le concours n\'a lieu qu\'une fois par an.', 'x'];
    if (!chance(.25 + (S.p.st.smarts - 50) / 120 + pc.rep / 400)) return ['Recalé·e au concours. Les épreuves de culture générale t\'ont achevé·e.', 'b'];
    const old = j.title; S.p.job = { id: 'magistrat', title: G('Magistrat', 'Magistrate'), salary: Math.round(55000 * C().sal / 100) * 100, perf: 60, yrs: 0, lvl: 0, lvlYrs: 0, cat: 'droit' };
    proEnsure(S.p.job); S.p.job.pc.rep = clamp(pc.rep * .6);
    return [`Concours réussi ! Tu quittes le barreau (${lc1(old)}) pour la magistrature.${yearNow() >= 1958 ? ' Direction l\'École nationale de la magistrature.' : ''}`, 'big'];
  } });
  return L;
};
PRO_YEAR.law = (j, pc) => {
  const y = yearNow();
  if (chance(.25)) queue(pick(['law_mafia', 'law_secret', pc.rep >= 55 ? 'law_siecle' : 'law_secret']));
  if (y >= 1897 && y <= 1899 && S.p.country === 'FR' && !S.p.flags.dreyfus) { S.p.flags.dreyfus = 1; queue('law_dreyfus'); }
};
ev({ id: 'law_mafia', title: 'Un client très particulier', if: isLaw,
  t: () => 'Un homme en costume impeccable dépose une valise de billets sur ton bureau. Son patron est jugé la semaine prochaine. Il voudrait qu\'une pièce du dossier… disparaisse.',
  c: [
    ['Prendre la valise', s => { const pc = s.p.job.pc, g = Math.round(pc.base * 1.2); fx({ money: g }); s.p.dirty = (s.p.dirty || 0) + Math.round(g / 2); if (chance(.3)) { s.p.job = null; return arrest(rnd(2, 5), 'La pièce disparue est retrouvée dans ton coffre. Tu es arrêté·e pour subornation et entrave à la justice.', 'corruption'); } return [`${fmt(g)} en liquide. La pièce s'égare. Le parrain est relaxé, et il se souviendra de toi. C'est bien ça le problème.`, 'n']; }],
    ['Refuser et le mettre dehors', s => { s.p.job.pc.rep = clamp(s.p.job.pc.rep + 3); if (chance(.15)) { fx({ health: -10 }); return ['Tu refuses. Le lendemain, tes pneus sont crevés et ton chien a disparu. Il revient trois jours plus tard, mais le message est passé.', 'b']; } return ['Tu le raccompagnes à la porte. Il sourit : « Dommage. » Tu dors mal pendant un mois.', 'n']; }]
  ] });
ev({ id: 'law_secret', title: 'Le secret professionnel', if: isLaw,
  t: () => 'Ton client, accusé de vol, t\'avoue en privé qu\'il est aussi l\'auteur d\'un meurtre pour lequel un innocent croupit en prison.',
  c: [
    ['Garder le secret : c\'est la loi', s => { fx({ happy: -6 }); return ['Tu te tais. C\'est ton devoir, c\'est ta prison à toi.', 'n']; }],
    ['Le convaincre de se dénoncer', s => { const pc = s.p.job.pc; if (chance(.35 + (hid('charm') - 50) / 150)) { pc.rep = clamp(pc.rep + 8); s.p.fame = clamp(s.p.fame + 4); return ['Après des semaines, il craque et avoue. L\'innocent est libéré. Les journaux parlent de toi.', 'big']; } return ['Il refuse, et change d\'avocat. Tu n\'as rien pu faire.', 'b']; }],
    ['Le dénoncer anonymement', s => { const pc = s.p.job.pc; if (chance(.4)) { pc.rep = clamp(pc.rep - 20); s.p.job = null; return ['La fuite remonte jusqu\'à toi. Violation du secret professionnel : tu es radié·e du barreau. L\'innocent, lui, est libéré.', 'b']; } return ['Une lettre anonyme, une enquête rouverte, un innocent libéré. Personne ne sait. Toi, si.', 'g']; }]
  ] });
ev({ id: 'law_siecle', title: 'L\'affaire du siècle', if: isLaw,
  init: () => ({ who: pick(['un ancien président', 'une star planétaire', 'un milliardaire accusé de meurtre', 'un savant accusé de trahison']), q: pick(['meurtre', 'haute trahison', 'corruption', 'empoisonnement']) }),
  t: (s, c) => `On te propose de défendre ${c.who}, accusé·e de ${c.q}. Le monde entier va regarder. Si tu gagnes, tu entres dans l'Histoire. Si tu perds, aussi.`,
  c: [
    ['Accepter', (s, c) => { const pc = s.p.job.pc; return courtStart({ mode: 'def', who: c.who, q: c.q, ev: rnd(60, 80), lv: lawLv(pc) + 5, fee: Math.round(pc.base * .8), big: 1 }); }],
    ['Refuser : trop de pression', () => ['Tu déclines. L\'avocat qui accepte à ta place devient une star. Tu regardes ça à la télé.', 'n']]
  ] });
ev({ id: 'law_dreyfus', title: 'L\'Affaire', if: isLaw,
  t: () => 'La France se déchire autour du capitaine Dreyfus, condamné pour trahison sur la base d\'un bordereau douteux. On cherche des avocats prêts à rouvrir le dossier.',
  c: [
    ['S\'engager pour la révision', s => { const pc = s.p.job.pc; pc.rep = clamp(pc.rep + 10); s.p.fame = clamp(s.p.fame + 8); pc.big.push('Révision de l\'affaire Dreyfus'); fx({ happy: 6 }); if (chance(.2)) { fx({ health: -12 }); return ['Tu plaides pour la révision. On te crache dessus dans la rue, un fanatique t\'agresse. Mais en 1906, Dreyfus sera réhabilité, et ton nom sera du bon côté de l\'Histoire.', 'big']; } return ['Tu rejoins les dreyfusards. Des amis te tournent le dos, mais en 1906, Dreyfus sera réhabilité, et ton nom sera du bon côté de l\'Histoire.', 'big']; }],
    ['Rester à l\'écart', s => { s.p.job.pc.rep = clamp(s.p.job.pc.rep - 2); return ['Tu restes prudent·e. Plus tard, on te demandera « Et toi, tu étais où ? »', 'n']; }]
  ] });

/* ---------- Juge ---------- */
PRO_INIT.judge = () => ({ cases: 0, errs: 0, ok: 0, corrupt: 0, sev: 50 });
PRO_TRAIN.judge = j => yearNow() >= 1958 ? { yrs: 2, n: ['Auditeur de justice', 'Auditrice de justice'], pay: .6 } : null;
PRO_TRAIN.judgeExam = () => 'Sortie de l\'École nationale de la magistrature';
PRO_TITLES.judge = (j, r) => gt([['Juge débutant', 'Juge débutante'], ['Juge', 'Juge'], ['Juge d\'instruction réputé', 'Juge d\'instruction réputée'], ['Président de chambre', 'Présidente de chambre'], ['Haut magistrat à la Cour de cassation', 'Haute magistrate à la Cour de cassation']][r]);
PRO_ROWS.judge = (j, pc) => kv('Affaires jugées', pc.cases) + (pc.errs ? kv('Erreurs judiciaires', `<span style="color:var(--bad)">${pc.errs}</span>`) : '') + kv('Réputation de sévérité', pc.sev >= 65 ? 'Juge sévère' : pc.sev <= 35 ? 'Juge clément' : 'Juge équilibré');
const JUDGE_CASES = [
  { q: 'un vol à l\'étalage', who: 'une étudiante', clues: ['les caméras sont floues', 'elle avait l\'argent sur elle'], g: .45 },
  { q: 'des violences conjugales', who: 'un homme bien sous tous rapports', clues: ['des voisins ont entendu des cris', 'la victime retire sa plainte en pleurant'], g: .8 },
  { q: 'un incendie criminel', who: 'un agriculteur ruiné', clues: ['il touchera l\'assurance', 'il était au bistrot ce soir-là, selon trois témoins'], g: .35 },
  { q: 'un trafic de drogue', who: 'un jeune de 19 ans', clues: ['on a trouvé 2 kg chez sa grand-mère', 'il jure qu\'il gardait un sac « pour un pote »'], g: .7 },
  { q: 'un meurtre', who: 'le gendre de la victime', clues: ['son ADN est sur l\'arme', 'il avait un alibi solide… fourni par sa propre femme'], g: .65, big: 1 },
  { q: 'une fraude aux subventions', who: 'un élu local', clues: ['des factures douteuses', 'il dénonce un complot politique'], g: .7 },
  { q: 'un cambriolage', who: 'un multirécidiviste', clues: ['ses empreintes sont sur la fenêtre', 'il dit qu\'il était passé « réparer le volet » la veille'], g: .55 }
];
ev({ id: 'judge_case', title: 'À toi de juger', if: isJudge,
  init: () => { const c = pick(JUDGE_CASES); return { q: c.q, who: c.who, clues: c.clues, guilty: chance(c.g), big: !!c.big, more: 0 }; },
  t: (s, c) => `Tu dois juger ${c.who}, poursuivi·e pour ${c.q}. Éléments : ${c.clues.join(' ; ')}.${c.more ? ` Complément d'enquête : ${c.guilty ? 'un nouveau témoin l\'accable' : 'une piste sérieuse mène vers quelqu\'un d\'autre'}.` : ''}`,
  c: [
    ['Relaxer', (s, c) => judgeRule(c, 0)],
    ['Condamner à une peine légère', (s, c) => judgeRule(c, 1)],
    ['Condamner lourdement', (s, c) => judgeRule(c, 2)],
    ['Ordonner un complément d\'enquête', (s, c) => { c.more = 1; queue('judge_case', c); s.p.job.pc.rep = clamp(s.p.job.pc.rep - 1); return ['Tu renvoies le dossier aux enquêteurs. L\'audience reprendra plus tard, avec plus d\'éléments.', 'n']; }, (s, c) => !c.more]
  ] });
function judgeRule(c, v) {
  const p = S.p, pc = p.job.pc; pc.cases++; pc.act = 1;
  pc.sev = clamp(pc.sev + (v - 1) * 6);
  const right = c.guilty ? v >= 1 : v === 0;
  if (right) { pc.ok++; pc.rep = clamp(pc.rep + (c.big ? 6 : 3)); return [pick(['Décision confirmée en appel : ton jugement fait jurisprudence.', 'La presse salue un jugement équilibré.', 'Justice est rendue. Tu rentres chez toi la tête haute.']), 'g']; }
  if (!c.guilty && v === 2) { pc.errs++; pc.rep = clamp(pc.rep - 12); fx({ happy: -10 }); if (chance(.5)) { p.fame = clamp(p.fame + 3); return ['Des années plus tard, le vrai coupable avoue. ERREUR JUDICIAIRE : ton nom est cité dans tous les journaux.', 'b']; } return ['Tu as un doute, après coup. Un très gros doute. Il ne te quittera plus.', 'b']; }
  if (c.guilty && v === 0) { pc.rep = clamp(pc.rep - 6); return ['Six mois plus tard, l\'homme que tu as relaxé récidive. Le ministre de la Justice parle de « laxisme ».', 'b']; }
  pc.rep = clamp(pc.rep - 1); return ['Ta décision est jugée bancale en appel. Ni scandale, ni gloire.', 'n'];
}
PRO_ACTS.judge = (j, pc) => [
  { n: 'Juger une affaire', d: 'Les éléments, ton intime conviction, et un verdict', ic: 'gavel', run: () => { if (lim('judge_case', 3)) return ['Tu as déjà épuisé ton rôle d\'audience de l\'année.', 'x']; queue('judge_case'); return proAct(pc, ['', 'q']); } },
  { n: 'Instruire un dossier sensible', d: 'Puissants, politiques, argent sale', ic: 'eye', run: () => { if (lim('judge_inst', 1)) return ['Tu as déjà un gros dossier sur le feu.', 'x']; queue('judge_pression'); return proAct(pc, ['', 'q']); } }
];
PRO_YEAR.judge = (j, pc) => { if (chance(.2)) queue(pick(['judge_pression', 'judge_bribe'])); };
ev({ id: 'judge_pression', title: 'Un dossier qui dérange', if: isJudge,
  init: () => ({ who: pick(['un ministre en exercice', 'le patron d\'un grand groupe', 'un proche du président', 'un footballeur adoré du pays']) }),
  t: (s, c) => `Tu enquêtes sur ${c.who}. Un coup de fil « amical » te suggère de classer l'affaire. Ta promotion pourrait en dépendre.`,
  c: [
    ['Aller jusqu\'au bout', (s, c) => { const pc = s.p.job.pc; if (chance(.55)) { pc.rep = clamp(pc.rep + 12); s.p.fame = clamp(s.p.fame + 6); return [`Mise en examen ${courtDe(c.who)}. Le pays découvre ton nom : on t'appelle « le ou la juge qui n'a peur de personne ».`, 'big']; } pc.rep = clamp(pc.rep - 4); return ['On te dessaisit du dossier « pour raisons de service ». Mutation dans une petite juridiction de province.', 'b']; }],
    ['Classer l\'affaire', s => { const pc = s.p.job.pc; pc.corrupt++; pc.rep = clamp(pc.rep + (chance(.5) ? 4 : -8)); return ['Non-lieu. Ton téléphone se tait. Ta promotion arrive bizarrement vite… ou un journaliste fouine.', 'n']; }]
  ] });
ev({ id: 'judge_bribe', title: 'Une enveloppe', if: isJudge,
  t: () => 'L\'avocat d\'un prévenu fortuné te fait comprendre qu\'une « marque de gratitude » t\'attendrait en cas de relaxe.',
  c: [
    ['Accepter', s => { const pc = s.p.job.pc, g = Math.round(pc.base * .8); fx({ money: g }); pc.corrupt++; if (chance(.3)) { s.p.job = null; return arrest(rnd(2, 6), 'L\'enquête de l\'inspection des services judiciaires remonte jusqu\'à toi. Juge corrompu·e : la chute est brutale.', 'corruption'); } return [`${fmt(g)} sur un compte au Luxembourg. Relaxe. La justice est aveugle, paraît-il.`, 'n']; }],
    ['Refuser et signaler', s => { s.p.job.pc.rep = clamp(s.p.job.pc.rep + 5); return ['Tu signales la tentative. L\'avocat est poursuivi, toi félicité·e.', 'g']; }]
  ] });
