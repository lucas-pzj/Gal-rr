/* ===== GALÈRE v5.30 — médecin : internat, spécialité, gardes, diagnostics, bloc opératoire, recherche, épidémies ===== */
const MED_SPECS = {
  gen: { n: ['Médecin généraliste', 'Médecin généraliste'], pay: 1, risk: .8, from: 1900 },
  chir: { n: ['Chirurgien', 'Chirurgienne'], pay: 1.6, risk: 1.4, op: 1, from: 1900 },
  ped: { n: ['Pédiatre', 'Pédiatre'], pay: 1.1, risk: .9, from: 1900 },
  psy: { n: ['Psychiatre', 'Psychiatre'], pay: 1.1, risk: .6, from: 1900 },
  urg: { n: ['Urgentiste', 'Urgentiste'], pay: 1.2, risk: 1.2, from: 1960 },
  card: { n: ['Cardiologue', 'Cardiologue'], pay: 1.5, risk: 1.1, op: 1, from: 1930 },
  onco: { n: ['Oncologue', 'Oncologue'], pay: 1.4, risk: 1, from: 1950 }
};
const medOld = j => j.id === 'medecin_old' || j.id === 'barbier_chir' || yearNow() < 1800;
const medCanOp = (j, pc) => j.id === 'chir' || j.id === 'barbier_chir' || (pc.spec && MED_SPECS[pc.spec].op);
PRO_INIT.med = j => ({ spec: j.id === 'chir' ? 'chir' : null, saved: 0, lost: 0, err: 0, disc: [], ops: 0, hum: 0, cab: false, gardes: 0 });
PRO_TRAIN.med = j => (j.id === 'medecin' || j.id === 'chir') && yearNow() >= 1900 ? { yrs: yearNow() >= 1960 ? 3 : 2, n: ['Interne des hôpitaux', 'Interne des hôpitaux'], pay: .35 } : null;
PRO_TRAIN.medExam = j => 'Thèse soutenue, internat terminé';
PRO_TITLES.med = (j, r) => {
  const y = yearNow();
  if (j.id === 'barbier_chir') return gt([['Barbier-chirurgien', 'Barbière-chirurgienne'], ['Barbier-chirurgien', 'Barbière-chirurgienne'], ['Maître chirurgien', 'Maîtresse chirurgienne'], ['Chirurgien de la ville', 'Chirurgienne de la ville'], ['Premier chirurgien du roi', 'Première chirurgienne de la reine']][r]);
  if (medOld(j)) return gt([['Médecin de quartier', 'Guérisseuse'], ['Médecin', 'Médecin'], ['Médecin réputé', 'Médecin réputée'], ['Médecin des grandes familles', 'Médecin des grandes familles'], [y >= 1590 && y < 1792 ? 'Premier médecin du roi' : 'Médecin de l\'empereur', 'Médecin de la cour']][r]);
  const sp = j.pc.spec ? gt(MED_SPECS[j.pc.spec].n) : (j.id === 'chir' ? G('Chirurgien', 'Chirurgienne') : 'Médecin');
  return [r ? sp : `${sp} débutant${G('', 'e')}`, sp, `${sp} réputé${G('', 'e')}`, `${G('Chef', 'Cheffe')} de service (${lc1(sp)})`, `${G('Professeur', 'Professeure')} de médecine, sommité`][r];
};
PRO_ROWS.med = (j, pc) => kv('Patients sauvés', pc.saved) + (pc.lost ? kv('Patients perdus', pc.lost) : '') + (pc.err ? kv('Erreurs médicales', `<span style="color:var(--bad)">${pc.err}</span>`) : '') + (pc.ops ? kv('Opérations', pc.ops) : '') + (pc.disc.length ? kv('Découvertes', esc(pc.disc.join(' · '))) : '') + (pc.cab ? kv('Exercice', yearNow() >= 1950 ? 'Ta propre clinique' : 'Ton propre cabinet') : '');

/* ---------- Le diagnostic : un vrai petit jeu ---------- */
const MED_CASES = [
  { s: 'fièvre, toux grasse, sueurs nocturnes, amaigrissement depuis des mois', ok: 'Tuberculose', bad: ['Grippe', 'Indigestion chronique'], to: 1960 },
  { s: 'douleur en bas à droite du ventre, fièvre, vomissements', ok: 'Appendicite', bad: ['Gastro-entérite', 'Colique néphrétique'], from: 1880 },
  { s: 'soif intense, urines abondantes, fatigue, perte de poids', ok: 'Diabète', bad: ['Angine', 'Surmenage'], from: 1900 },
  { s: 'douleur dans la poitrine qui irradie dans le bras gauche, sueurs froides', ok: 'Infarctus', bad: ['Crise d\'angoisse', 'Reflux gastrique'], from: 1910 },
  { s: 'nuque raide, forte fièvre, la lumière lui fait mal', ok: 'Méningite', bad: ['Migraine', 'Torticolis'], from: 1880 },
  { s: 'pustules sur tout le corps, forte fièvre', ok: 'Variole', bad: ['Rougeole', 'Gale'], to: 1979 },
  { s: 'diarrhée violente, déshydratation en quelques heures', ok: 'Choléra', bad: ['Intoxication alimentaire', 'Fièvre typhoïde'], from: 1817, to: 1960 },
  { s: 'bubons noirs sous les aisselles, fièvre, délire', ok: 'Peste', bad: ['Furoncles', 'Fièvre quarte'], to: 1720 },
  { s: 'perte du goût et de l\'odorat, toux sèche, fièvre', ok: 'Covid', bad: ['Rhume', 'Angine blanche'], from: 2020 },
  { s: 'pâleur, essoufflement au moindre effort, fatigue écrasante', ok: 'Anémie', bad: ['Paresse', 'Asthme'], from: 1850 },
  { s: 'mal de tête brutal, « le pire de sa vie », vomissements', ok: 'Hémorragie cérébrale', bad: ['Migraine', 'Gueule de bois'], from: 1900 },
  { s: 'enfant brûlant de fièvre, taches blanches dans la bouche, éruption rouge', ok: 'Rougeole', bad: ['Varicelle', 'Coup de soleil'] },
  { s: 'gencives qui saignent, dents qui se déchaussent, retour d\'un long voyage en mer', ok: 'Scorbut', bad: ['Rage de dents', 'Empoisonnement'], to: 1900 },
  { s: 'toux qui siffle, crises d\'étouffement la nuit', ok: 'Asthme', bad: ['Tuberculose', 'Bronchite'], from: 1880 },
  { s: 'tremblements, sueurs, hallucinations, trois jours après avoir arrêté de boire', ok: 'Délirium tremens', bad: ['Possession démoniaque', 'Fièvre cérébrale'] }
];
function medCase() {
  const y = yearNow(), L = MED_CASES.filter(c => (c.from == null || y >= c.from) && (c.to == null || y <= c.to));
  const c = pick(L), npcP = npc(null, 5, 80), opts = [c.ok].concat(c.bad).sort(() => R() - .5);
  return { s: c.s, ok: c.ok, opts, who: `${npcP.first} ${npcP.last}`, age: npcP.age };
}
function medResult(good, c) {
  const p = S.p, j = p.job, pc = j.pc, y = yearNow();
  if (good) { pc.saved++; pc.rep = clamp(pc.rep + rnd(2, 5)); fx({ happy: 4 }); return [`Bon diagnostic : ${lc1(c.ok)}. ${pick(['Le traitement fait effet, ' + c.who + ' te remercie les larmes aux yeux.', c.who + ' sort guéri·e. La famille t\'apporte un gâteau.', 'Tes collègues saluent ton flair.'])}`, 'g']; }
  const dead = chance(.3 * (pc.spec ? MED_SPECS[pc.spec].risk : 1));
  if (dead) { pc.lost++; pc.err++; pc.rep = clamp(pc.rep - rnd(5, 9)); fx({ happy: -10 }); if (y >= 1950 && chance(.45)) queue('med_plainte', { who: c.who }); return [`Mauvais diagnostic : c'était ${lc1(c.ok)}. ${c.who} ne s'en remet pas. Tu y repenses toutes les nuits.`, 'b']; }
  pc.rep = clamp(pc.rep - 2); return [`Mauvaise piste : c'était ${lc1(c.ok)}. Un confrère rattrape le coup de justesse.`, 'b'];
}
ev({ id: 'med_case', title: 'Un cas difficile', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  init: () => medCase(),
  t: (s, c) => `${c.who}, ${c.age} ans : ${c.s}. ${yearNow() < 1800 ? 'La famille attend ton verdict, un cierge à la main.' : 'Les examens de base ne disent rien de clair. Ton diagnostic ?'}`,
  c: [0, 1, 2].map(i => [(s, c) => c.opts[i], (s, c) => medResult(c.opts[i] === c.ok, c)])
    .concat([
      [() => 'Demander des examens complémentaires', (s, c) => { const pc = s.p.job.pc; if (chance(.5 + pc.rep / 250 + (s.p.st.smarts - 50) / 250)) return medResult(true, c); return medResult(false, c); }, () => yearNow() >= 1900],
      [() => 'Saigner le patient, au cas où', (s, c) => { if (chance(.2)) return medResult(true, c); return medResult(false, c); }, () => yearNow() < 1850]
    ]) });

/* ---------- Le bloc ---------- */
ev({ id: 'med_op', title: 'Au bloc', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  init: () => { const x = npc(null, 4, 85); return { who: `${x.first} ${x.last}`, op: pick(yearNow() < 1846 ? ['une amputation de la jambe', 'l\'extraction d\'une balle', 'une opération de la pierre (calculs)'] : yearNow() < 1950 ? ['une appendicectomie', 'une amputation', 'l\'ablation d\'une tumeur'] : ['un triple pontage', 'l\'ablation d\'une tumeur au cerveau', 'une greffe de rein', 'la réparation d\'une rate éclatée']) }; },
  t: (s, c) => `${c.who} doit subir ${c.op}. ${yearNow() < 1846 ? 'Pas d\'anesthésie : quatre gaillards le tiennent, il a mordu dans un bâton.' : 'Le bloc est prêt, l\'équipe attend ton signal.'}`,
  c: [
    ['Technique prudente, éprouvée', (s, c) => medOp(c, .72, 2)],
    ['Technique audacieuse, plus rapide', (s, c) => medOp(c, .5, 7)],
    ['Refuser d\'opérer : trop risqué', (s, c) => { s.p.job.pc.rep = clamp(s.p.job.pc.rep - 1); return [`Tu refuses. ${c.who} est transféré·e ailleurs. Prudence ou lâcheté ? La question te travaille.`, 'n']; }]
  ] });
function medOp(c, base, gain) {
  const p = S.p, pc = p.job.pc, y = yearNow();
  pc.ops++;
  const sk = (pc.rep - 40) / 200 + (p.st.smarts - 50) / 300 + (y < 1846 ? -.15 : y < 1900 ? -.07 : 0);
  if (chance(base + sk)) { pc.saved++; pc.rep = clamp(pc.rep + gain); fx({ happy: 6, money: Math.round(pc.base * .04) }); return [`Opération réussie. ${gain > 4 ? 'Ta technique audacieuse fait parler d\'elle dans tout l\'hôpital.' : 'Propre, sans complication.'} ${c.who} se réveille.`, gain > 4 ? 'big' : 'g']; }
  if (chance(.45)) { pc.lost++; pc.err++; pc.rep = clamp(pc.rep - gain - 3); fx({ happy: -12 }); if (y >= 1950 && chance(.5)) queue('med_plainte', { who: c.who }); return [`Complication en pleine opération. ${c.who} meurt sur la table. Tu restes longtemps seul·e dans le vestiaire.`, 'b']; }
  pc.rep = clamp(pc.rep - 2); return ['Complication, mais tu rattrapes le coup. Le patient s\'en sortira, avec une longue convalescence.', 'n'];
}

/* ---------- Découvertes ---------- */
const MED_DISC = [
  { n: 'l\'inoculation contre la variole', y: 1796 }, { n: 'le stéthoscope', y: 1816 }, { n: 'l\'anesthésie à l\'éther', y: 1846 }, { n: 'l\'antisepsie', y: 1867 },
  { n: 'le vaccin contre la rage', y: 1885 }, { n: 'les rayons X en médecine', y: 1896 }, { n: 'les groupes sanguins', y: 1901 }, { n: 'l\'insuline', y: 1921 },
  { n: 'la pénicilline', y: 1928 }, { n: 'la chimiothérapie', y: 1946 }, { n: 'le vaccin contre la polio', y: 1955 }, { n: 'la greffe du cœur', y: 1967 },
  { n: 'la trithérapie contre le sida', y: 1996 }, { n: 'les vaccins à ARN messager', y: 2020 }, { n: 'un traitement contre Alzheimer', y: 2031 }, { n: 'la régénération d\'organes', y: 2045 }
];
function medResearch() {
  const p = S.p, j = p.job, pc = j.pc, y = yearNow();
  if (lim('med_res', 1)) return ['Ton labo a déjà épuisé son budget cette année.', 'x'];
  const next = MED_DISC.find(d => !pc.disc.includes(d.n) && !(S.medDone || {})[d.n] && d.y > y - 25);
  pc.rep = clamp(pc.rep + rnd(0, 2));
  if (!next || !chance(.05 + pc.rep / 600 + (p.st.smarts - 50) / 600 - Math.max(0, next.y - y) / 400)) return [pick(['Des mois de travail, des souris perplexes, aucun résultat probant.', 'Ta publication est refusée par la revue. « Prometteur, mais insuffisant. »', 'Une piste intéressante… qui s\'effondre au dernier essai.']), 'n'];
  pc.disc.push(next.n); S.medDone = S.medDone || {}; S.medDone[next.n] = y;
  pc.rep = clamp(pc.rep + 15); p.fame = clamp(p.fame + 12); fx({ happy: 15 });
  const early = next.y - y;
  if (y >= 1901 && chance(.5)) { p.flags.nobelMed = y; say(`Le prix Nobel de médecine t'est décerné pour ${next.n} !`, 'big', 'Médecine'); }
  return [`DÉCOUVERTE : tu mets au point ${next.n}${early > 0 ? `, ${early} ans avant la date que retiendra l'Histoire` : ''}. Ton nom entre dans les manuels de médecine.`, 'big'];
}

/* ---------- Actions ---------- */
PRO_ACTS.med = (j, pc) => {
  const y = yearNow(), L = [];
  if (!pc.spec && !medOld(j) && y >= 1900) L.push({ n: 'Choisir ta spécialité', d: 'Elle décide de ton salaire et de tes risques', ic: 'star', menu: () => Object.entries(MED_SPECS).filter(([, s]) => y >= s.from).map(([k, s]) => ({ n: gt(s.n), d: `Salaire ×${s.pay}${s.op ? ' · tu opères' : ''}${s.risk > 1.1 ? ' · métier à risques' : ''}`, run: () => { pc.spec = k; pc.base = Math.round(pc.base * s.pay / 100) * 100; proRetitle(j, true); return [`Tu te spécialises : te voilà ${lc1(j.title)}.`, 'g']; } })) });
  L.push({ n: y < 1800 ? 'Faire ta tournée des malades' : 'Prendre des gardes', d: 'Argent et réputation, au prix du sommeil', ic: 'clock', run: () => {
    if (lim('med_garde', 2)) return ['Tu as déjà enchaîné assez de gardes. Ton corps dit stop.', 'x'];
    pc.gardes++; const g = Math.round(pc.base * .06 / 10) * 10; fx({ money: g, health: -rnd(2, 5), happy: -1 }); pc.rep = clamp(pc.rep + rnd(1, 3));
    if (chance(.4)) queue(chance(.6) || !medCanOp(j, pc) ? 'med_case' : 'med_op');
    return proAct(pc, [pick(y < 1800 ? ['Des fièvres, des accouchements, une jambe cassée : la tournée habituelle.'] : ['Garde de 24 heures : trois urgences, un café, zéro sommeil.', 'Nuit calme… jusqu\'à 4 h du matin.', 'Un accident de la route, deux crises cardiaques, un enfant qui a avalé une pile.']) + ` (+${fmt(g)})`, 'n']);
  } });
  L.push({ n: 'Prendre un cas difficile', d: 'Un diagnostic qui peut tout changer', ic: 'stetho', run: () => { if (lim('med_cas', 2)) return ['Tes collègues gardent les cas compliqués pour eux cette année.', 'x']; queue('med_case'); return proAct(pc, ['', 'q']); } });
  if (medCanOp(j, pc)) L.push({ n: 'Opérer', d: y < 1846 ? 'Sans anesthésie. Courage.' : 'Le bloc t\'attend', ic: 'scalpel', run: () => { if (lim('med_opl', 2)) return ['Le planning du bloc est plein.', 'x']; queue('med_op'); return proAct(pc, ['', 'q']); } });
  if (y >= 1800) L.push({ n: 'Faire de la recherche', d: pc.disc.length ? `${pc.disc.length} découverte(s)` : 'Peut-être une découverte historique', ic: 'spark', run: () => proAct(pc, medResearch()) });
  if (!pc.cab && pc.rep >= 40) { const cost = Math.round(pc.base * 1.2 / 100) * 100; L.push({ n: y >= 1950 ? 'Ouvrir ta propre clinique' : 'Ouvrir ton propre cabinet', d: `${fmt(cost)} · salaire ×1,5`, ic: 'home', run: () => { const e = pay(cost); if (e) return [e, 'x']; pc.cab = true; proRetitle(j, true); return proAct(pc, [`Tu ouvres ${y >= 1950 ? 'ta clinique' : 'ton cabinet'}. Ta plaque dorée brille à l'entrée. Salaire : ${fmt(j.salary)} par an.`, 'big']); } }); }
  if (y >= 1971) L.push({ n: 'Partir en mission humanitaire', d: 'Une zone de crise, des mois sans confort', ic: 'globe', run: () => { if (lim('med_hum', 1)) return ['Une mission par an, c\'est déjà énorme.', 'x']; pc.hum++; pc.rep = clamp(pc.rep + rnd(4, 8)); fx({ happy: 8, health: -rnd(3, 8) }); if (chance(.04)) { fx({ health: -25 }); return proAct(pc, ['Ton convoi est pris dans des tirs. Tu t\'en sors, blessé·e, avec des images qui ne te quitteront plus.', 'b']); } return proAct(pc, [pick(['Trois mois dans un hôpital de fortune : tu sauves des dizaines de vies avec presque rien.', 'Épidémie de choléra dans un camp de réfugiés : tu ne dors pas, mais la mortalité chute.']), 'big']); } });
  else if (y < 1900) L.push({ n: 'Soigner les pauvres gratuitement', d: 'Réputation et bonne conscience', ic: 'heart', run: () => { if (lim('med_pauv', 1)) return ['Tu as déjà donné beaucoup cette année.', 'x']; pc.rep = clamp(pc.rep + rnd(2, 4)); fx({ happy: 5 }); return proAct(pc, ['Tu soignes gratuitement dans les quartiers pauvres. On t\'appelle « le bon docteur ».', 'g']); } });
  return L;
};
PRO_YEAR.med = (j, pc) => {
  const y = yearNow();
  if (pc.gardes >= 4 && chance(.3)) { fx({ health: -8, happy: -10 }); pc.rep = clamp(pc.rep - 4); say('Burn-out : trop de gardes, trop de morts, pas assez de sommeil. Tu t\'effondres en plein service.', 'b', 'Médecine'); }
  pc.gardes = 0;
  const epi = (y >= 1918 && y <= 1919) || (y >= 1832 && y <= 1833) || (y >= 2020 && y <= 2021) || (y < 1720 && chance(.05));
  if (epi && !pc['epi' + y]) { pc['epi' + y] = 1; queue('med_epidemie'); return; }
  if (chance(.25)) queue(pick(['med_labo', 'med_vip', y >= 1970 ? 'med_fin' : 'med_vip'].filter(id => id !== 'med_labo' || y >= 1950).concat(y < 1950 ? ['med_charlatan'] : [])));
};

/* ---------- Événements ---------- */
ev({ id: 'med_plainte', title: 'Plainte pour erreur médicale', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  t: (s, c) => `La famille de ${c.who} porte plainte contre toi pour erreur médicale. Les journaux locaux s'emparent de l'affaire.`,
  c: [
    ['Laisser l\'assurance négocier un accord', s => { const pc = s.p.job.pc; pc.rep = clamp(pc.rep - 2); fx({ money: -Math.round(pc.base * .1) }); return ['Accord à l\'amiable, chèque, silence. L\'affaire s\'éteint, ta conscience un peu moins.', 'n']; }],
    ['Aller au tribunal et te défendre', s => { const pc = s.p.job.pc; if (chance(.45 + pc.rep / 250)) { pc.rep = clamp(pc.rep + 3); return ['Le tribunal reconnaît que tu as agi selon les règles de l\'art. Relaxe.', 'g']; } pc.rep = clamp(pc.rep - 10); fx({ money: -Math.round(pc.base * .3), happy: -10 }); if (chance(.25)) { s.p.job = null; return ['Condamnation, et l\'Ordre des médecins te radie. Fin de ta carrière.', 'b']; } return ['Condamnation pour faute : amende lourde et réputation en miettes.', 'b']; }]
  ] });
ev({ id: 'med_labo', title: 'Un labo très généreux', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  t: () => 'Un laboratoire pharmaceutique t\'invite dans un palace « pour un congrès », et te propose de prescrire davantage son nouveau médicament. Contre une belle enveloppe.',
  c: [
    ['Accepter', s => { const pc = s.p.job.pc, g = Math.round(pc.base * .25); fx({ money: g }); if (chance(.25)) { pc.rep = clamp(pc.rep - 15); return [`Tu touches ${fmt(g)}… et le médicament s'avère dangereux. Scandale sanitaire : ton nom est dans tous les journaux.`, 'b']; } return [`${fmt(g)} et un week-end au soleil. Tu prescris. Personne ne vérifie.`, 'n']; }],
    ['Refuser poliment', s => { s.p.job.pc.rep = clamp(s.p.job.pc.rep + 2); return ['Tu refuses. Le délégué médical repart avec sa mallette et son sourire crispé.', 'g']; }]
  ] });
ev({ id: 'med_vip', title: 'Un patient célèbre', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  init: () => ({ who: pick(yearNow() < 1800 ? ['le duc', 'un cardinal', 'une favorite du roi'] : yearNow() < 1950 ? ['un ministre', 'une grande actrice', 'un champion cycliste'] : ['un ministre', 'une star de la chanson', 'un footballeur international', 'une influenceuse star']) }),
  t: (s, c) => `Tu soignes ${c.who}, en toute discrétion. Un journaliste te propose une fortune pour connaître son diagnostic.`,
  c: [
    ['Respecter le secret médical', (s, c) => { const pc = s.p.job.pc; pc.rep = clamp(pc.rep + 5); return [`Tu ne dis rien. ${cap1(c.who)} l'apprend et te recommande à tout son entourage. Ta clientèle explose.`, 'g']; }],
    ['Vendre l\'info', (s, c) => { const pc = s.p.job.pc; fx({ money: Math.round(pc.base * .4) }); if (chance(.5)) { pc.rep = clamp(pc.rep - 25); s.p.job = null; return ['La fuite remonte jusqu\'à toi. Radiation de l\'Ordre. Tu es riche et fini·e.', 'b']; } return ['L\'article fait la une. Personne ne remonte jusqu\'à toi. Pour l\'instant.', 'n']; }]
  ] });
ev({ id: 'med_fin', title: 'Une demande impossible', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  t: () => 'Un patient en phase terminale, qui souffre atrocement, te supplie de l\'aider à partir. Sa famille est d\'accord. La loi, elle, est floue.',
  c: [
    ['Refuser, et soulager au mieux la douleur', s => { fx({ happy: -3 }); s.p.job.pc.rep = clamp(s.p.job.pc.rep + 1); return ['Tu renforces les soins palliatifs. Il part quelques semaines plus tard, apaisé. Tu as fait ce que tu pouvais.', 'n']; }],
    ['Accéder à sa demande', s => { if (chance(.3)) return arrest(rnd(1, 3), 'Une infirmière t\'a dénoncé·e pour avoir aidé un patient à mourir.', 'homicide'); fx({ happy: -5 }); return ['Il part dans son sommeil, la main de sa fille dans la sienne. Personne ne posera de question. Toi, tu t\'en poseras longtemps.', 'n']; }]
  ] });
ev({ id: 'med_charlatan', title: 'Le charlatan', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  t: () => 'Un charlatan s\'installe sur la place et vend un « élixir miracle » qui guérit tout. Tes patients te désertent pour lui.',
  c: [
    ['Le démasquer publiquement', s => { const pc = s.p.job.pc; if (chance(.6)) { pc.rep = clamp(pc.rep + 5); return ['Tu analyses l\'élixir devant la foule : de l\'eau, de l\'alcool et du sucre. Il fuit sous les huées.', 'g']; } pc.rep = clamp(pc.rep - 3); return ['La foule prend sa défense : « Lui au moins, il est gentil ! » Tu rentres bredouille.', 'b']; }],
    ['T\'associer avec lui', s => { const pc = s.p.job.pc; fx({ money: Math.round(pc.base * .3) }); pc.rep = clamp(pc.rep - 6); return ['Tu cautionnes son élixir contre un pourcentage. L\'argent rentre, ta réputation sort.', 'n']; }]
  ] });
ev({ id: 'med_epidemie', title: 'Épidémie', if: s => !!(s.p.job && proOf(s.p.job) === 'med'),
  t: () => { const y = yearNow(); return y >= 2020 ? 'Une pandémie submerge les hôpitaux : services saturés, soignants épuisés, patients sur des brancards dans les couloirs.' : y >= 1918 && y <= 1919 ? 'La grippe espagnole frappe : les malades meurent en quelques jours, les hôpitaux débordent.' : y >= 1832 && y <= 1833 ? 'Le choléra arrive en ville : on ramasse les morts à la charrette.' : 'La peste est aux portes de la ville. Les médecins s\'enfuient les uns après les autres.'; },
  c: [
    ['Rester en première ligne', s => { const pc = s.p.job.pc; pc.rep = clamp(pc.rep + 12); pc.saved += rnd(20, 80); fx({ health: -rnd(5, 12), happy: -4 }); s.p.fame = clamp(s.p.fame + 5); if (chance(yearNow() < 1900 ? .12 : .04)) { fx({ health: -30 }); return ['Tu attrapes la maladie à ton tour. Tu survis de justesse, salué·e comme un·e héros·ïne.', 'big']; } return ['Des semaines sans dormir. Tu sauves des dizaines de vies. La ville ne t\'oubliera pas.', 'big']; }],
    ['Te protéger, limiter les risques', s => { const pc = s.p.job.pc; pc.rep = clamp(pc.rep - 6); return [yearNow() < 1800 ? 'Tu fuis à la campagne comme les autres. Au retour, on te regarde de travers.' : 'Tu restes prudent·e, en retrait. Certains collègues ne te le pardonnent pas.', 'n']; }]
  ] });
