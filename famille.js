/* ===== GALÈRE v5.33 — couple & famille : vie de couple, mariage selon l'époque, divorce et partage, élever ses enfants, famille élargie ===== */
/* Branchements : relActions / relDies / birth / roleLabel sont enveloppés ici (chargé après content1.js et engine2.js),
   famYear() est appelé chaque année par engine.js, famKV(r) ajoute des lignes à la fiche d'un proche (ui2.js). */
const famPt = () => partner();
const famIl = r => ag(r, 'il', 'elle'), famIL = r => ag(r, 'Il', 'Elle');
const famPhone = () => yearNow() >= 1995 ? 'son téléphone' : yearNow() >= 1700 ? 'son courrier' : 'ses affaires';
const famMinors = r => rels('kid').filter(k => k.age < 18 && (!k.par || !r || k.par === r.id));
const sameSexIllegal = r => r && r.gender === S.p.gender && !marryOk(r);

/* ---------- Styles d'éducation et caractères ---------- */
const EDU_STYLES = {
  strict: { n: 'Strict·e', d: 'Discipline +, bonheur −', fx: { disc: 3, happy: -2 }, rel: -1 },
  cool: { n: 'Cool', d: 'Bonheur +, relation +', fx: { happy: 2 }, rel: 1 },
  laxiste: { n: 'Laxiste', d: 'Bonheur +, discipline −−', fx: { happy: 2, disc: -3 }, rel: 1 },
  helico: { n: 'Parent hélicoptère', d: 'Intellect +, bonheur −', fx: { smarts: 2, happy: -2, disc: 1 }, rel: 0 },
  absent: { n: 'Absent·e', d: 'Tout le monde en pâtit', fx: { happy: -1, smarts: -1, disc: -1 }, rel: -3 }
};
const KID_TRAITS = {
  intello: [['Intello', 'Intello'], 'lit sous la couette avec une lampe torche'], sportif: [['Sportif', 'Sportive'], 'ne tient pas en place'], rebelle: [['Rebelle', 'Rebelle'], 'conteste tout, par principe'],
  ange: [['Petit ange', 'Petit ange'], 'est trop sage pour être honnête'], glandeur: [['Glandeur', 'Glandeuse'], 'a fait du canapé sa discipline olympique'], artiste: [['Artiste', 'Artiste'], 'dessine sur tous les murs'], anxieux: [['Anxieux', 'Anxieuse'], 'stresse pour tout et pour rien']
};
const trN = r => KID_TRAITS[r.trait][0][r.gender === 'F' ? 1 : 0];
const gTxt = (r, s) => s.replace(/·(ve|se|e)\b/g, (m, x) => r.gender === 'F' ? x : '');
function kidTrait(r) {
  const d = kidDev(r);
  if (d.disc < 35 && d.smarts < 45) return 'glandeur';
  if (d.disc < 35) return 'rebelle';
  if (d.smarts >= 62) return 'intello';
  if (d.health >= 62) return 'sportif';
  if (d.happy < 38) return 'anxieux';
  if (d.disc >= 60 && d.happy >= 55) return 'ange';
  return pick(['artiste', 'sportif', 'intello', 'artiste']);
}
function kidPath(r) {
  const d = kidDev(r), y = yearNow(), avg = (d.happy + d.health + d.smarts + d.disc) / 4, t = r.trait;
  if (d.disc < 25 && chance(.35)) return ['prison', 'a fini en détention après une série de mauvaises décisions', 'b'];
  if (y < 1880) {
    if (d.smarts > 65 && r.rw >= 2) return ['etudes', r.gender === 'F' ? 'entre au couvent pour y étudier' : 'part étudier le droit à la ville', 'g'];
    return pick([['apprenti', `entre en apprentissage chez un ${pick(['forgeron', 'tailleur', 'boulanger', 'menuisier'])}`, 'n'], ['ferme', 'reprend le travail à la ferme', 'n'], ['armee', 's\'engage dans l\'armée', 'n']]);
  }
  if (t === 'glandeur' || (avg < 40 && chance(.5))) return ['tanguy', 'reste vivre chez toi, sans projet précis, mais avec un abonnement à tous les services de streaming', 'b'];
  if (d.smarts >= 70) return ['grande', `intègre ${y >= 1950 ? 'une grande école' : 'l\'université'}. Tu le répètes à tout le monde`, 'big'];
  if (d.smarts >= 50) return ['fac', `part à la fac. ${famIL(r)} reviendra le week-end avec son linge sale`, 'g'];
  if (t === 'sportif' && chance(.4)) return ['sport', 'tente une carrière sportive. Ses genoux ne sont pas d\'accord', 'n'];
  return ['boulot', `trouve un ${y >= 1980 ? 'job en alternance' : 'travail'} direct après l'école`, 'n'];
}

/* ---------- Partage des biens ---------- */
function famSplit(share) {
  const p = S.p, net = Math.max(0, p.money) + p.assets.reduce((t, a) => t + Math.max(0, a.value - (a.loan || 0)), 0);
  let owe = Math.round(net * share); const total = owe, lost = [];
  const fromCash = Math.min(Math.max(0, p.money), owe); fx({ money: -fromCash }); owe -= fromCash;
  const A = p.assets.slice().sort((a, b) => (b.value - (b.loan || 0)) - (a.value - (a.loan || 0)));
  for (const a of A) { if (owe <= 0) break; const eq = Math.max(0, a.value - (a.loan || 0)); if (!eq) continue; p.assets.splice(p.assets.indexOf(a), 1); lost.push(lc1(a.n || 'un bien')); if (eq > owe) fx({ money: eq - owe }); owe -= eq; }
  return { total, lost };
}

/* ---------- Actions supplémentaires sur un proche ---------- */
function famRelActs(r, base) {
  const p = S.p, y = yearNow(), L = [];
  const tag = k => lim('f' + r.id + k, 1);
  if (!r.alive || r.type === 'pet') return base;
  let out = base;
  if (r.type === 'lover' || r.type === 'spouse') {
    L.push({ n: 'Surprise romantique', d: 'Peut marcher… ou tomber à plat', run: () => {
      if (tag('surp')) return ['Une surprise par an, sinon ce n\'est plus une surprise.', 'x'];
      const c = Math.round(150 * crimeScale()); const e = pay(c); if (e) return [e, 'x'];
      const ok = chance(.6 + (hid('charm') - 50) / 200);
      r.rel = clamp(r.rel + (ok ? rnd(8, 16) : rnd(-6, 0))); fx({ happy: ok ? 5 : -2 });
      return [ok ? pick([`Pétales de rose, bougies, playlist parfaite : ${r.first} pleure de joie.`, `Tu as ${y >= 1950 ? 'loué un bateau' : 'fait venir un violoniste'} pour ${r.first}. Ça a marché, et le voisin a applaudi.`])
        : pick([`Tu as organisé un dîner surprise… le soir de son match de ${y >= 1950 ? 'foot' : 'quilles'}. Ambiance.`, `Les bougies ont mis le feu aux rideaux. ${r.first} a apprécié l'intention, moins les pompiers.`]), ok ? 'g' : 'b'];
    } });
    L.push({ n: `Fouiller ${famPhone()}`, danger: 1, d: 'La confiance, c\'est surfait', run: () => {
      if (tag('fouille')) return ['Tu as déjà fouillé. Tu deviens parano.', 'x'];
      if (r.aff) { const who = r.aff; r.aff = null; r.rel = clamp(r.rel - 25); fx({ happy: -15 }); queue('fam_trompe', { rid: r.id, who, found: 1 }); return [`Ce que tu trouves dans ${famPhone()} te glace le sang : ${r.first} voit ${who} en cachette.`, 'b']; }
      if (chance(.3)) { r.rel = clamp(r.rel - 15); return [`${r.first} te surprend en train de fouiller. Tu n'as rien trouvé, mais maintenant c'est toi le suspect.`, 'b']; }
      return [pick(['Rien de suspect. Juste 4 000 photos de son chat et des recettes de lasagnes.', 'Rien. Tu culpabilises un peu. Un tout petit peu.']), 'n'];
    } });
    L.push({ n: 'Lancer un débat sur les tâches ménagères', danger: 1, run: () => {
      if (tag('menage')) return ['Le sujet est encore brûlant.', 'x'];
      queue('fam_dispute', { rid: r.id, k: 'menage' }); return ['', 'q'];
    } });
  }
  if (r.type === 'lover' && marryOk(r)) {
    out = out.filter(a => !/^Demander (sa main|en mariage)/.test(a.n));
    L.push({ n: y < 1800 ? 'Demander sa main' : `Demander en mariage (bague ${fmt(1500)})`, run: () => {
      const c = y < 1800 ? 0 : 1500;
      if (p.money < c) return ['Pas de quoi payer la bague. Une bague en bonbon ?', 'x'];
      fx({ money: -c });
      if (chance(r.rel / 110 + (r.yrs > 1 ? .1 : -.2))) { fx({ happy: 15 }); queue('fam_wed', { rid: r.id }); return ['', 'q']; }
      fx({ happy: -15 }); r.rel = clamp(r.rel - 15); return [y < 1800 ? 'Ses parents t\'ont claqué la porte au nez. Pas assez de terres.' : `${r.first} a dit non. Devant tout le restaurant. Le serveur a remballé le gâteau.`, 'b'];
    } });
  }
  if (r.type === 'spouse' && divorceOk()) {
    out = out.filter(a => a.n !== 'Divorcer');
    L.push({ n: 'Divorcer', danger: 1, d: r.contrat === 'sep' ? 'Séparation de biens : tu gardes ce qui est à toi' : 'Communauté de biens : on partage tout', run: () => { queue('fam_divorce', { rid: r.id }); return ['', 'q']; } });
  }
  if (r.type === 'kid' && r.age < 18) {
    const st = EDU_STYLES[r.edu || 'cool'];
    L.push({ n: `Style d'éducation : ${gTxt(p, st.n)}`, d: 'Change ta façon de l\'élever', menu: () => Object.entries(EDU_STYLES).map(([k, s]) => ({ n: gTxt(p, s.n) + (r.edu === k || (!r.edu && k === 'cool') ? ' ✓' : ''), d: s.d, run: () => { r.edu = k; return [`Nouvelle approche avec ${r.first} : ${lc1(gTxt(p, s.n))}. ${({ strict: 'Couvre-feu à 19 h, y compris le samedi.', cool: 'Tu dis « on en parle » au lieu de « non ».', laxiste: 'Bonbons au petit-déjeuner, c\'est validé.', helico: 'Tu as installé une appli de localisation. Et une deuxième, au cas où.', absent: 'Tu verras bien ce que ça donne. De loin.' })[k]}`, 'n']; } })) });
    if (r.age >= 13) L.push({ n: 'Lire son journal intime', danger: 1, run: () => {
      if (tag('journal')) return ['Tu l\'as déjà lu. Et relu.', 'x'];
      if (chance(.4)) { r.rel = clamp(r.rel - 30); kidDev(r).happy = clamp(kidDev(r).happy - 8); return [`${r.first} t'a surpris·e. Cri, porte claquée, cadenas acheté le lendemain. Tu es ${G('le pire père', 'la pire mère')} du monde, c'est écrit dedans.`, 'b']; }
      return [pick([`Tu apprends que ${r.first} est amoureux${ag(r, '', 'se')} de quelqu'un de sa classe et te trouve « gênant·e ». Normal.`, `Page 12 : « Mes parents sont nuls. » Page 13 : « Mais je les aime bien quand même. » Tu refermes, ému·e.`]), 'n'];
    } });
  }
  if (r.type === 'kid' && r.age >= 18) {
    L.push({ n: 'Lui demander des petits-enfants', run: () => {
      if (tag('pk')) return ['Tu as déjà posé la question au dernier repas. Et à l\'avant-dernier.', 'x'];
      r.rel = clamp(r.rel - rnd(2, 8)); return [pick([`« Maman/Papa, on en a déjà parlé. » ${r.first} change de sujet.`, `${r.first} soupire si fort que le chien sursaute.`]).replace('Maman/Papa', G('Papa', 'Maman')), 'n'];
    } });
    if (r.path === 'tanguy') L.push({ n: 'Le/la mettre à la porte', danger: 1, run: () => { r.path = 'boulot'; r.rel = clamp(r.rel - 20); kidDev(r).disc = clamp(kidDev(r).disc + 10); return [`Tu poses les valises de ${r.first} sur le palier. ${famIL(r)} a trouvé un boulot en trois semaines. Comme quoi.`, 'n']; } });
  }
  if (r.type === 'inlaw') L.push({ n: 'Lui dire ses quatre vérités', danger: 1, run: () => {
    if (tag('verite')) return ['Tu as déjà vidé ton sac.', 'x'];
    const sp = rels('spouse')[0]; r.rel = clamp(r.rel - rnd(15, 30)); if (sp) sp.rel = clamp(sp.rel - rnd(5, 12)); fx({ happy: rnd(3, 8) });
    return [`Tu dis enfin à ${r.first} ce que tu penses de ${pick(['sa cuisine', 'ses conseils', 'ses visites surprises', 'ses remarques sur ton poids'])}. Ça fait un bien fou. ${sp ? `${sp.first}, moins.` : ''}`, 'n'];
  } });
  return out.concat(L);
}
relActions = (orig => r => famRelActs(r, orig(r)))(relActions);

/* ---------- Naissances : on retient l'autre parent ; petits-enfants ---------- */
birth = (orig => () => { const by = S.p.preg && S.p.preg.by, n = S.p.rels.length; orig(); const k = S.p.rels.slice(n).find(r => r.type === 'kid'); if (k) { k.par = by; k.edu = 'cool'; } })(birth);
roleLabel = (orig => r => r.type === 'gkid' ? ag(r, 'Petit-fils', 'Petite-fille') : orig(r))(roleLabel);

/* ---------- Héritage disputé ---------- */
relDies = (orig => (r, how) => {
  const p = S.p;
  if (r.type === 'parent' && p.wealth > 0 && rels('sib').length && chance(.5)) {
    const w = p.wealth, sibs = rels('sib').length + 1, inh = Math.round([0, 8000, 60000, 900000][w] * (0.5 + R()) / sibs);
    p.wealth = 0; orig(r, how); p.wealth = w;
    queue('fam_herit', { dead: r.first, inh, sib: pick(rels('sib')).id }); return;
  }
  orig(r, how);
})(relDies);

/* ---------- Fiche d'un proche ---------- */
function famKV(r) {
  let h = '';
  if (r.type === 'spouse' && r.contrat) h += kv('Contrat de mariage', r.contrat === 'sep' ? 'Séparation de biens' : 'Communauté de biens');
  if (r.type === 'kid' && r.age < 18) h += kv('Éducation', gTxt(S.p, EDU_STYLES[r.edu || 'cool'].n));
  if (r.type === 'kid' && r.trait) h += kv('Caractère', `${trN(r)} : ${KID_TRAITS[r.trait][1]}`);
  if (r.type === 'kid' && r.pathTxt) h += kv('Parcours', cap1(r.pathTxt.split('.')[0]));
  return h;
}

/* ---------- Chaque année ---------- */
function famYear() {
  const p = S.p, y = yearNow();
  if (p.pension) {
    const P = p.pension;
    if (y >= P.until) { say(`Fini la pension alimentaire pour ${P.to || 'ton ex'}. Ton banquier sourit pour la première fois depuis des années.`, 'g', 'Famille'); p.pension = null; }
    else { fx({ money: -P.amt }); if (chance(.15)) say(`Pension alimentaire versée à ${P.to || 'ton ex'} : ${fmt(P.amt)}. Comme chaque année. Comme pour toujours.`, 'n', 'Famille'); }
  }
  for (const k of rels('kid')) {
    const d = kidDev(k);
    if (k.age < 18 && k.age >= 2) { const st = EDU_STYLES[k.edu || 'cool']; for (const [s, v] of Object.entries(st.fx)) d[s] = clamp(d[s] + v + rnd(-1, 1)); k.rel = clamp(k.rel + st.rel); }
    if (k.age === 12 && !k.trait) { k.trait = kidTrait(k); say(`${k.first} a maintenant un caractère bien à ${ag(k, 'lui', 'elle')} : ${lc1(trN(k))}. ${famIL(k)} ${KID_TRAITS[k.trait][1]}.`, 'n', 'Famille'); }
    if (k.age === 18 && !k.path) { if (!k.trait) k.trait = kidTrait(k); const [id, txt, tone] = kidPath(k); k.path = id; k.pathTxt = txt; say(`${k.first} a 18 ans et ${txt}.`, tone, 'Famille'); }
    if (k.path === 'tanguy' && k.age >= 18) { const c = Math.round(1500 * crimeScale()); fx({ money: -c }); if (k.age >= 30 && chance(.3)) { k.path = 'boulot'; say(`À ${k.age} ans, ${k.first} quitte enfin la maison. Tu fais une fête. Seul·e.`, 'g', 'Famille'); } }
    if (k.age >= 22 && k.love === 'marié' && !k.wed && chance(.5)) { k.wed = 1; queue('fam_kidwed', { rid: k.id }); }
    if (k.age >= 24 && (k.love === 'marié' || k.love === 'couple') && (k.gk || 0) < 3 && chance(.12)) { k.gk = (k.gk || 0) + 1; const g = addRel(Object.assign(npc(null, 0, 0, k.gender === 'M' ? k.last : null), { type: 'gkid', rel: 70, cit: k.cit })); say(`${k.first} t'annonce une naissance : ${g.first}. Tu es ${G('grand-père', 'grand-mère')}${k.gk > 1 ? ' encore une fois' : ''} ! Tu te sens ${G('vieux', 'vieille')} et ${G('heureux', 'heureuse')} en même temps.`, 'big', 'Famille'); fx({ happy: 10 }); }
  }
  const pt = famPt();
  if (pt && !pt.aff && chance(Math.max(.01, (55 - pt.rel) / 300))) pt.aff = npc(pt.gender === 'M' ? 'F' : 'M', Math.max(18, pt.age - 10), pt.age + 5).first;
  if (pt && pt.aff && chance(.25)) { const who = pt.aff; pt.aff = null; queue('fam_trompe', { rid: pt.id, who }); }
}

/* ---------- Événements : couple ---------- */
const DISPUTES = {
  menage: r => `« C'est TOUJOURS moi qui fais la vaisselle ! » ${yearNow() < 1985 ? `${r.first} a sorti un carnet des tâches ménagères tenu au crayon.` : S.uni === 'space' ? `${r.first} a projeté un tableau holographique des tâches ménagères.` : `${r.first} a sorti un tableau Excel des tâches ménagères.`} Tu es largement dans le rouge.`,
  argent: r => `${r.first} a vu tes relevés de compte. « ${fmt(Math.round(300 * crimeScale()))} chez ${yearNow() >= 2000 ? 'un site de baskets' : 'le marchand de vin'} ?! » La dispute du siècle commence.`,
  famille: r => `${r.first} trouve que tu passes trop de temps avec ta famille. Ou pas assez avec la sienne. Ce n'est pas très clair, mais c'est grave.`,
  vacances: r => `Vacances : ${r.first} veut ${pick(['la montagne', 'le camping', 'aller chez sa mère'])}, toi ${pick(['la plage', 'rester au lit', 'n\'importe où sauf chez sa mère'])}. Personne ne lâche.`,
  rien: r => `Dispute pour une histoire de ${pick(['tube de dentifrice ouvert', 'chaussettes au milieu du salon', 'série regardée sans l\'autre', 'lunette des toilettes'])}. C'est parti en vrille en quatre minutes.`
};
ev({ id: 'fam_dispute', a: [18, 90], w: 2, title: 'Scène de ménage', if: s => !!famPt(),
  init: () => ({ rid: famPt() && famPt().id, k: pick(Object.keys(DISPUTES)) }),
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? DISPUTES[c.k](r) : 'Une dispute éclate.'; },
  c: [
    ['T\'excuser platement', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + rnd(2, 6)); fx({ happy: -2 }); return ['Tu t\'excuses, même si tu as raison. Surtout parce que tu as raison, en fait. La paix revient.', 'n']; }],
    ['Tenir tête jusqu\'au bout', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; if (chance(.4)) { r.rel = clamp(r.rel + 3); return [`${r.first} finit par admettre que tu n'as pas tort. Moment historique, à encadrer.`, 'g']; } r.rel = clamp(r.rel - rnd(8, 15)); return ['Trois jours de silence total. Vous communiquez par post-it.', 'b']; }],
    [() => yearNow() >= 1900 ? 'Partir dormir chez ta mère' : 'Aller dormir à l\'auberge', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel - rnd(3, 8)); fx({ happy: -3 }); return [`Tu pars avec ton oreiller sous le bras. ${yearNow() >= 1900 ? 'Ta mère t\'accueille avec un « je te l\'avais dit ».' : 'Le lit de l\'auberge a des puces.'} Tu rentres le lendemain, penaud·e.`, 'n']; }],
    ['Lancer une assiette', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel - rnd(15, 25)); return [pick(['L\'assiette rate sa cible et brise le vase de mamie. Tout le monde se tait. Puis vous éclatez de rire. Puis vous vous remettez à crier.', 'Le service de mariage y passe. Vos voisins prennent des notes.']), 'b']; }]
  ] });
ev({ id: 'fam_jal', a: [18, 80], w: 1, title: 'Jalousie', if: s => !!famPt(),
  init: () => ({ rid: famPt() && famPt().id, who: npc(null, 20, 50).first }),
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? `${r.first} est persuadé${ag(r, '', 'e')} que tu as un faible pour ${c.who}, ${pick(['ton collègue', 'ta collègue', 'le voisin', 'la voisine', 'ton ou ta prof de sport'])}. ${yearNow() >= 2005 ? `${famIL(r)} a vu que tu « likais » ses photos.` : `${famIL(r)} t'a vu·e lui sourire.`}` : 'Crise de jalousie.'; },
  c: [
    ['Le/la rassurer avec tendresse', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + rnd(3, 8)); return ['Câlins, mots doux, promesses. La crise passe. Jusqu\'à la prochaine.', 'g']; }],
    ['Rendre la pareille : c\'est lui/elle qui est louche', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel - rnd(5, 12)); if (r.aff) { const w = r.aff; r.aff = null; queue('fam_trompe', { rid: r.id, who: w, found: 1 }); return [`Tu attaques au hasard… et ${r.first} se met à bafouiller. Tu viens de mettre le doigt sur quelque chose.`, 'b']; } return ['Vous vous accusez mutuellement pendant une heure. Personne n\'a rien fait. Tout le monde est vexé.', 'b']; }],
    ['Couper les ponts avec ' + 'cette personne', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + 5); fx({ happy: -3 }); return [`Tu ne parles plus à ${c.who}. ${c.who} ne comprend pas pourquoi tu changes de couloir en ${G('le', 'la')} voyant.`, 'n']; }]
  ] });
ev({ id: 'fam_trompe', title: 'Trahison', keep: true,
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? (c.found ? `${r.first} et ${c.who}. Ça dure depuis des mois. Que fais-tu ?` : `${pick([`Un ticket de restaurant pour deux, un soir où ${r.first} était « au travail ».`, yearNow() >= 1995 ? `Un message s'affiche sur le téléphone de ${r.first} : « Tu me manques déjà ❤️ — ${c.who} ».` : `Une lettre parfumée signée « ${c.who} » dans la poche de ${r.first}.`, `Ta meilleure amie a vu ${r.first} avec ${c.who}, main dans la main.`])} ${r.first} te trompe.`) : 'Trahison.'; },
  c: [
    ['Pardonner', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r || !r.alive) return ['Bon.', 'n']; r.rel = clamp(r.rel + rnd(0, 10)); fx({ happy: -10 }); return [`Tu pardonnes à ${r.first}. ${famIL(r)} jure que c'est fini. Tu vérifies quand même ${famPhone()} tous les soirs.`, 'n']; }],
    ['Le/la quitter sur-le-champ', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r || !r.alive) return ['Bon.', 'n']; fx({ happy: -8 }); if (r.type === 'spouse' && divorceOk()) { queue('fam_divorce', { rid: r.id, faute: 1 }); return ['', 'q']; } r.type = 'ex'; r.rel = clamp(r.rel - 40); return [`Tu jettes les affaires de ${r.first} par la fenêtre. ${yearNow() >= 1960 ? 'Sa console aussi.' : 'Son chapeau aussi.'} Fin de l'histoire.`, 'b']; }],
    ['Te venger : le/la tromper à ton tour', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r || !r.alive) return ['Bon.', 'n']; fx({ happy: rnd(-2, 6) }); r.rel = clamp(r.rel - 10); return [`Œil pour œil. Tu te sens mieux pendant exactement une soirée. Votre couple est maintenant un champ de ruines très bien décoré.`, 'n']; }],
    [(s, c) => `Aller régler ça avec ${c.who}`, (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r || !r.alive) return ['Bon.', 'n']; r.rel = clamp(r.rel - 5); if (chance(.3)) { heat(5); fx({ health: -rnd(3, 10) }); return [`Tu débarques chez ${c.who}. Ça finit en bagarre dans l'escalier, devant tout l'immeuble. ${yearNow() >= 2010 ? 'La vidéo tourne déjà.' : 'Le quartier en parle encore.'}`, 'b']; } return [`Tu dis à ${c.who} tout ce que tu penses. ${c.who} disparaît de vos vies. Tu as gagné. Tu crois.`, 'n']; }]
  ] });
ev({ id: 'fam_anniv', a: [20, 85], w: 1, title: 'Le trou de mémoire', if: s => { const r = famPt(); return !!r && r.yrs >= 1; },
  init: () => ({ rid: famPt() && famPt().id }),
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? `${r.first} est sur son trente-et-un et te tend un cadeau emballé. « Joyeux anniversaire de rencontre, mon amour. » Tu avais complètement oublié.` : 'Trou de mémoire.'; },
  c: [
    ['Bluffer : « Ton cadeau arrive, c\'est une surprise »', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; const e = Math.round(400 * crimeScale()); fx({ money: -e }); if (chance(.6)) { r.rel = clamp(r.rel + 4); return [`Tu cours ${yearNow() >= 1990 ? 'commander en livraison express' : 'chez le bijoutier avant la fermeture'}. Ça passe, de justesse. ${fmt(e)} de panique.`, 'g']; } r.rel = clamp(r.rel - 12); return [`Le « cadeau surprise » est un bouquet de station-service. ${r.first} n'est pas dupe.`, 'b']; }],
    ['Avouer et implorer le pardon', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel - rnd(3, 8)); return ['Tu avoues. Tu dors sur le canapé, mais avec ta dignité. Une partie.', 'n']; }],
    ['Prétendre que c\'est demain', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel - rnd(10, 18)); return [`« Non, c'est demain. » ${r.first} sort la preuve : ${yearNow() >= 2005 ? 'une capture d\'écran de votre premier message' : 'le billet de votre premier bal'}. Défaite totale.`, 'b']; }]
  ] });
ev({ id: 'fam_belle', a: [22, 75], w: 2, title: 'La belle-famille débarque', if: s => rels('spouse').length && rels('inlaw').length,
  init: () => ({ iid: pick(rels('inlaw')).id }),
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.iid); return r ? `${ag(r, 'Ton beau-père', 'Ta belle-mère')} ${r.first} annonce qu'${famIl(r)} va « passer quelques jours » chez vous ${pick(['le temps des travaux chez lui', 'parce qu\'il s\'ennuie', 'pour vous aider avec la maison'])}. ${famIL(r)} est arrivé${ag(r, '', 'e')} avec quatre valises et ${pick(['son chien', 'sa machine à pain', 'ses opinions'])}.`.replace('chez lui', ag(r, 'chez lui', 'chez elle')).replace('il s\'ennuie', ag(r, 'il s\'ennuie', 'elle s\'ennuie')) : 'La belle-famille débarque.'; },
  c: [
    ['Sourire et supporter', (s, c) => { const r = S.p.rels.find(x => x.id === c.iid), sp = rels('spouse')[0]; if (r) r.rel = clamp(r.rel + 6); if (sp) sp.rel = clamp(sp.rel + 6); fx({ happy: -8 }); return ['Trois semaines de placards réorganisés et de commentaires sur chaque repas. Ton conjoint t\'aime encore plus. Toi, tu as pris dix ans.', 'n']; }],
    ['Fixer une date de départ', (s, c) => { const r = S.p.rels.find(x => x.id === c.iid), sp = rels('spouse')[0]; if (r) r.rel = clamp(r.rel - 6); if (sp) sp.rel = clamp(sp.rel - 3); return ['« Dimanche, on te raccompagne à la gare. » Ambiance glaciale au dîner, mais ça marche.', 'n']; }],
    ['Le/la faire fuir en douce', (s, c) => { const r = S.p.rels.find(x => x.id === c.iid), sp = rels('spouse')[0]; if (r) r.rel = clamp(r.rel - 15); if (chance(.35) && sp) { sp.rel = clamp(sp.rel - 15); return [`Tu as « oublié » de réparer le chauffage et mis du piment dans tout. ${sp.first} a compris ton manège. Ça va chauffer, enfin.`, 'b']; } fx({ happy: 5 }); return ['Chauffage coupé, réveil à 5 h avec perceuse : il ou elle repart au bout de trois jours en se plaignant de « l\'ambiance ». Victoire.', 'g']; }]
  ] });
ev({ id: 'fam_ultim', a: [22, 45], w: 2, title: 'L\'ultimatum', if: s => { const r = famPt(); return !!r && r.yrs >= 2 && !rels('kid').length && !S.p.preg; },
  init: () => ({ rid: famPt() && famPt().id }),
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? `${r.first} pose les choses à plat : « ${r.type === 'lover' && marryOk(r) ? 'Ça fait des années. Soit on se marie, soit j\'arrête de perdre mon temps.' : 'Je veux un enfant. Maintenant. Avec toi ou sans toi.'} »` : 'Ultimatum.'; },
  c: [
    ['Accepter', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; if (r.type === 'lover' && marryOk(r)) { queue('fam_wed', { rid: r.id }); return ['', 'q']; } if (r.gender !== S.p.gender) { startPreg(r, false); r.rel = clamp(r.rel + 10); return ['Vous vous lancez. Neuf mois plus tard, la vie ne sera plus jamais la même.', 'big']; } r.rel = clamp(r.rel + 10); return ['Vous lancez les démarches. Le dossier fait la taille d\'un annuaire.', 'g']; }],
    ['Demander encore du temps', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel - rnd(8, 15)); return [`${r.first} t'accorde un an. Pas un jour de plus. Il ou elle a mis un rappel.`, 'n']; }],
    ['Refuser net', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; if (chance(.6)) { r.type = 'ex'; r.rel = clamp(r.rel - 30); fx({ happy: -10 }); return [`${r.first} fait ses valises le soir même. Au moins, c'était clair.`, 'b']; } r.rel = clamp(r.rel - 20); return [`${r.first} reste, mais quelque chose s'est cassé.`, 'b']; }]
  ] });

/* ---------- Mariage selon l'époque ---------- */
function famDot(r) { const y = yearNow(); if (y >= 1900) return 0; return Math.round([300, 2000, 15000, 120000][clamp(r.rw != null ? r.rw : S.p.wealth, 0, 3)] * crimeScale() * (0.7 + R() * .6)); }
ev({ id: 'fam_wed', title: 'Le mariage', keep: true,
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return 'Le mariage.'; const y = yearNow(), d = famDot(r); return `${r.first} a dit oui ! Reste à organiser la noce. ${d ? (S.p.gender === 'F' ? `Coutume oblige, ta famille doit verser une dot de ${fmt(d)}.` : `La famille de ${r.first} t'apporte une dot de ${fmt(d)}. On ne refuse pas une dot.`) : ''} ${y < 1792 ? 'Le curé attend vos bans.' : ''}`; },
  c: [
    ['Petite cérémonie intime', (s, c) => famWed(c, 'petit')],
    [() => `Grand mariage (${fmt(Math.round(15000 * crimeScale()))})`, (s, c) => famWed(c, 'grand'), s => s.p.money >= Math.round(15000 * crimeScale())],
    ['Mariage express à Las Vegas', (s, c) => famWed(c, 'vegas'), () => yearNow() >= 1950],
    ['Se marier en secret, sans prévenir les familles', (s, c) => famWed(c, 'secret')]
  ] });
function famWed(c, k) {
  const p = S.p, r = p.rels.find(x => x.id === c.rid), y = yearNow(); if (!r) return ['Bon.', 'n'];
  const old = rels('lover|spouse').filter(x => x !== r); old.forEach(o => { o.type = 'ex'; o.rel = clamp(o.rel - 30); });
  r.type = 'spouse'; r.wedY = y; genInLaws(r);
  const d = famDot(r); if (d) { if (p.gender === 'F') rels('parent').forEach(x => x.rel = clamp(x.rel - 3)); else fx({ money: d }); }
  let t;
  if (k === 'petit') { fx({ money: -Math.round(1500 * crimeScale()), happy: 12 }); t = `Mairie, quinze invités, un buffet. ${pick(['Ton témoin a perdu les alliances dans une bouche d\'égout.', 'Simple et parfait. Sauf la tante Josiane qui a pleuré pendant toute la cérémonie.'])}`; }
  else if (k === 'grand') { fx({ money: -Math.round(15000 * crimeScale()), happy: 20 }); r.rel = clamp(r.rel + 10); t = `${y < 1900 ? 'Trois jours de banquet, tout le village ivre mort, un cochon à la broche.' : '250 invités, château, DJ, lâcher de colombes.'} ${pick(['Ton oncle a fait un discours sur ton ex. Pendant douze minutes.', 'Une colombe a fait sa vie sur la robe. Porte-bonheur, paraît-il.', 'Ton cousin a fini dans la pièce montée. Ce sera dans les annales.'])}`; }
  else if (k === 'vegas') { fx({ money: -Math.round(800 * crimeScale()), happy: 14 }); rels('parent').forEach(x => x.rel = clamp(x.rel - 8)); t = 'Un sosie d\'Elvis vous marie dans une chapelle à néon. Vos parents l\'apprennent par carte postale.'; }
  else { fx({ happy: 10 }); rels('parent|inlaw').forEach(x => x.rel = clamp(x.rel - 15)); t = y < 1850 ? 'Vous vous mariez à l\'aube, dans une chapelle de campagne, avec un curé payé en jambon. Les familles hurlent au scandale.' : 'Mariage en douce, deux témoins, zéro famille. Les deux mères ne vous adressent plus la parole.'; }
  if (y >= 1804) queue('fam_contrat', { rid: r.id });
  return [`Mariage${d ? ` (dot : ${fmt(d)}${p.gender === 'F' ? ', payée par ta famille' : ', pour toi'})` : ''} avec ${r.first} ! ${t}`, 'big'];
}
ev({ id: 'fam_contrat', title: 'Chez le notaire', keep: true,
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? `Le notaire vous reçoit. ${r.first} te regarde. Communauté de biens (tout est à vous deux) ou séparation de biens (chacun garde ses affaires, et ses dettes) ?` : 'Contrat de mariage.'; },
  c: [
    ['Communauté de biens', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (r) { r.contrat = 'com'; r.rel = clamp(r.rel + 4); } return ['Tout ce qui est à toi est à vous. Romantique. Risqué, aussi.', 'n']; }],
    ['Séparation de biens', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (r) { r.contrat = 'sep'; r.rel = clamp(r.rel - 6); } return [`${r ? r.first : 'Ton conjoint'} signe en te lançant un regard qui veut dire « tu prévois déjà le divorce ? ». Un peu, oui.`, 'n']; }]
  ] });
ev({ id: 'fam_arrange', a: [15, 24], once: true, w: 4, title: 'Un beau parti', if: s => (yearNow() < 1850 || !!s.p.noble) && !famPt() && rels('parent').length > 0,
  init: s => { const p = s.p, g = p.gender === 'M' ? 'F' : 'M', n = npc(g, Math.max(14, p.age - 3), p.age + (g === 'M' ? 15 : 4)); n.rw = clamp(p.wealth + rnd(0, 1), 0, 3); n.tare = pick(['il ou elle a un rire de chèvre', 'il ou elle collectionne les insectes morts', 'il ou elle n\'a pas prononcé un mot depuis 1820', 'il ou elle a trois dents', 'il ou elle est charmant·e, en fait']); return n; },
  t: (s, c) => `Tes parents t'annoncent qu'ils t'ont trouvé un parti : ${c.first} ${c.last}, ${c.age} ans, d'une famille ${['modeste mais honnête', 'respectable', 'aisée', 'très riche'][c.rw]}. Les familles se sont déjà serré la main. On murmure que ${c.tare.replace('il ou elle', c.gender === 'F' ? 'elle' : 'il').replace('charmant·e', c.gender === 'F' ? 'charmante' : 'charmant')}.`,
  c: [
    ['Accepter : on apprendra à s\'aimer', (s, c) => { const r = addRel({ type: 'lover', gender: c.gender, first: c.first, last: c.last, age: c.age, rel: rnd(30, 60), rw: c.rw }); rels('parent').forEach(x => x.rel = clamp(x.rel + 10)); queue('fam_wed', { rid: r.id }); return ['', 'q']; }],
    ['Refuser : tu épouseras qui tu veux', (s, c) => { rels('parent').forEach(x => x.rel = clamp(x.rel - 20)); fx({ happy: 4 }); return [`Ton père a cassé une chaise. Ta mère ne te parle plus. La famille ${c.last} raconte partout que vous êtes des gens de peu de parole.`, 'b']; }],
    ['Fuguer en pleine nuit', (s, c) => { rels('parent').forEach(x => x.rel = clamp(x.rel - 35)); fx({ happy: 8, health: -3 }); return ['Tu files par la fenêtre avec un baluchon. Trois villages plus loin, tu es libre, sans un sou, et déshérité·e en pensée.', 'n']; }]
  ] });
ev({ id: 'fam_interdit', a: [16, 70], w: 3, title: 'Un amour interdit', if: s => sameSexIllegal(famPt()) && yearNow() >= 1500,
  init: () => ({ rid: famPt() && famPt().id }),
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid), y = yearNow(); return r ? `${y < 1791 ? 'Un voisin' : 'Une concierge'} vous a vus, ${r.first} et toi, d'un peu trop près. À ton époque, ${y < 1791 ? 'ça peut mener au bûcher' : y < 1982 ? 'ça peut te coûter ton travail et ta réputation' : 'ça reste mal vu'}. Les rumeurs courent.` : 'Amour interdit.'; },
  c: [
    ['Faire profil bas, se voir en secret', (s, c) => { fx({ happy: -6 }); return ['Rendez-vous discrets, lettres codées, sorties séparées. Vous vous aimez dans l\'ombre.', 'n']; }],
    ['Assumer face au monde', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (r) r.rel = clamp(r.rel + 15); rels('parent').forEach(x => x.rel = clamp(x.rel - rnd(5, 30))); fx({ happy: 6 }); if (yearNow() < 1791 && chance(.25)) return arrest(3, 'Dénoncé·e par le voisinage pour « crime contre nature ».', null); if (S.p.job && chance(.3)) { quitJob('job'); return ['Tu assumes. Ton patron te renvoie le lendemain. Mais tu marches la tête haute.', 'b']; } return ['Tu assumes. Certains changent de trottoir, d\'autres te serrent la main en secret. Tu as été courageux·se avant l\'heure.', 'g']; }],
    ['Faire un mariage de façade', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (r) r.rel = clamp(r.rel - 20); const g = S.p.gender === 'M' ? 'F' : 'M', n = npc(g, S.p.age - 5, S.p.age + 5); addRel({ type: 'spouse', gender: g, first: n.first, last: n.last, age: n.age, rel: 45, contrat: 'com' }); fx({ happy: -10 }); return [`Tu épouses ${n.first} pour faire taire les rumeurs. ${r ? `${r.first} est ton « meilleur ami » officiel.` : ''} Ça tient. Ça pèse.`, 'n']; }]
  ] });

/* ---------- Divorce, partage, garde ---------- */
ev({ id: 'fam_divorce', title: 'Le divorce', keep: true,
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? `C'est fini avec ${r.first}. ${r.contrat === 'sep' ? 'Vous êtes en séparation de biens : chacun garde ce qui est à lui, en théorie.' : 'Vous êtes en communauté de biens : tout se partage, maison comprise.'} ${c.faute ? 'Avec l\'adultère, tu as un argument en or devant le juge.' : ''} Comment veux-tu mener ça ?` : 'Divorce.'; },
  c: [
    ['À l\'amiable, chez le notaire', (s, c) => famDiv(c, 'amiable')],
    [() => `Guerre totale avec un avocat requin (${fmt(Math.round(8000 * crimeScale()))})`, (s, c) => famDiv(c, 'guerre'), s => s.p.money >= Math.round(8000 * crimeScale())],
    ['Tout lui laisser et partir avec ta dignité', (s, c) => famDiv(c, 'tout')]
  ] });
function famDiv(c, k) {
  const p = S.p, r = p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n'];
  r.type = 'ex'; r.rel = clamp(r.rel - (k === 'guerre' ? 50 : k === 'tout' ? 10 : 25)); fx({ happy: -10 });
  let share = r.contrat === 'sep' ? .1 : .5, txt;
  if (k === 'guerre') { fx({ money: -Math.round(8000 * crimeScale()) }); const win = chance(.45 + (c.faute ? .25 : 0)); share = win ? share * .4 : Math.min(.75, share * 1.4); txt = win ? 'Ton avocat déchiquette la partie adverse. Le juge te donne presque tout.' : `L'avocat de ${r.first} était encore plus requin que le tien. Tu perds sur toute la ligne.`; }
  else if (k === 'tout') { share = .85; fx({ happy: 4 }); txt = `Tu laisses à ${r.first} la maison, les meubles et le chat. Tu pars avec un sac de sport et ta fierté.`; }
  else txt = 'Signature chez le notaire, poignée de main froide, chacun repart de son côté.';
  const S0 = famSplit(share);
  const kids = famMinors(r);
  if (kids.length) queue('fam_garde', { rid: r.id });
  return [`Divorce prononcé avec ${r.first}. ${txt} ${S0.total ? `Partage : ${fmt(S0.total)} pour ${ag(r, 'lui', 'elle')}${S0.lost.length ? `, dont ${S0.lost.join(', ')}` : ''}.` : 'Il n\'y avait rien à partager, ce qui simplifie tout.'}`, k === 'guerre' && share < .3 ? 'g' : 'b'];
}
ev({ id: 'fam_garde', title: 'La garde des enfants', keep: true,
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid), ks = famMinors(r); return `Reste la question des enfants : ${ks.map(k => k.first).join(', ')}. Le juge aux affaires familiales vous écoute.`; },
  c: [
    ['Garde alternée', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); famMinors(r).forEach(k => { k.rel = clamp(k.rel - 4); kidDev(k).happy = clamp(kidDev(k).happy - 4); }); return ['Une semaine chez toi, une semaine chez l\'autre. Les enfants ont deux brosses à dents et un planning de ministre.', 'n']; }],
    ['Réclamer la garde exclusive', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid), ks = famMinors(r); if (chance(.5)) { ks.forEach(k => k.rel = clamp(k.rel + 5)); if (r) r.rel = clamp(r.rel - 20); const amt = Math.round(2400 * crimeScale() * ks.length); fx({ money: amt }); return [`Le juge te confie les enfants. ${r ? r.first : 'L\'autre parent'} te versera une pension (${fmt(amt)} cette année). Il ou elle te déteste officiellement.`, 'g']; } return famPension(r, ks, 'Le juge confie la garde à l\'autre parent. Tu as les enfants un week-end sur deux.'); }],
    ['Lui laisser la garde', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return famPension(r, famMinors(r), 'Tu laisses la garde. Les enfants le prennent mal.', 1); }]
  ] });
function famPension(r, ks, txt, hurt) {
  const p = S.p, amt = Math.round(2400 * crimeScale() * ks.length * (p.job ? 1.2 : .6)), youngest = Math.min(...ks.map(k => k.age));
  ks.forEach(k => { k.rel = clamp(k.rel - (hurt ? 20 : 8)); kidDev(k).happy = clamp(kidDev(k).happy - (hurt ? 8 : 4)); });
  p.pension = { to: r ? r.first : 'ton ex', amt, until: yearNow() + (18 - youngest) };
  return [`${txt} Pension alimentaire : ${fmt(amt)} par an jusqu'aux 18 ans du plus jeune.`, 'b'];
}

/* ---------- Élever ses enfants : crises ---------- */
const ADO_CRISES = [
  { t: k => `${k.first} rentre avec un tatouage ${pick(['d\'un dauphin tribal', 'du prénom de son ou sa crush', 'en chinois qui veut dire « soupe »'])}. Sur la nuque.`, from: 1970 },
  { t: k => `Coup de fil du ${yearNow() >= 1900 ? 'commissariat' : 'guet'} à 2 h du matin : ${k.first} a été ramassé${ag(k, '', 'e')} ${pick(['en train de taguer un abribus', 'ivre sur un rond-point', 'avec des copains louches'])}.`, from: 1800 },
  { t: k => `${k.first} annonce qu'${famIl(k)} arrête l'école pour devenir ${yearNow() >= 2010 ? 'influenceur·se crypto' : yearNow() >= 1960 ? 'rockstar' : 'saltimbanque'}.`, from: 1700 },
  { t: k => `${k.first} a fugué. Un mot sur la table : « Vous comprenez rien. » Retrouvé${ag(k, '', 'e')} le soir même chez ${pick(['sa grand-mère', 'un copain', 'au fast-food du coin'])}.`, from: -3000 },
  { t: k => `Tu trouves ${yearNow() >= 1960 ? 'des cigarettes et un briquet' : 'une pipe et du tabac'} dans la chambre de ${k.first}. ${famIL(k)} jure que c'est « à un copain ».`, from: 1600 },
  { t: k => `${k.first} te présente son « grand amour » : ${pick(['un ou une gothique de 19 ans', 'un ou une joueur·se de jeux vidéo qui ne parle pas', 'quelqu\'un qui t\'appelle « mon pote »'])}. Ils veulent vivre ensemble.`, from: -3000 },
  { t: k => `Le bulletin de ${k.first} est arrivé. ${pick(['« Élève absent même quand il est présent. »', '« Brillant, quand il daigne venir. »', 'Moyenne : 4/20. Mention « bavarde ».'])}`, from: 1880 }
];
ev({ id: 'fam_ado', a: [28, 75], w: 4, title: 'Crise d\'ado', if: s => rels('kid').some(k => k.age >= 13 && k.age < 18),
  init: () => { const k = pick(rels('kid').filter(x => x.age >= 13 && x.age < 18)), L = ADO_CRISES.map((c, i) => i).filter(i => yearNow() >= ADO_CRISES[i].from); return { kid: k && k.id, i: pick(L) }; },
  t: (s, c) => { const k = S.p.rels.find(x => x.id === c.kid); return k ? ADO_CRISES[c.i].t(k) : 'Crise d\'ado.'; },
  c: [
    ['Sévir : privé·e de tout', (s, c) => famAdo(c, 'sevir')],
    ['Dialoguer calmement', (s, c) => famAdo(c, 'parler')],
    ['Laisser couler, c\'est de son âge', (s, c) => famAdo(c, 'laisser')],
    ['Lui raconter tes propres bêtises', (s, c) => famAdo(c, 'avouer')]
  ] });
function famAdo(c, k) {
  const r = S.p.rels.find(x => x.id === c.kid); if (!r) return ['Bon.', 'n'];
  const d = kidDev(r), reb = r.trait === 'rebelle' || d.disc < 40;
  if (k === 'sevir') { d.disc = clamp(d.disc + 6); if (reb && chance(.5)) { r.rel = clamp(r.rel - 18); d.happy = clamp(d.happy - 6); return [`Privé${ag(r, '', 'e')} de sortie. ${r.first} fait le mur dès le premier soir. Escalade.`, 'b']; } r.rel = clamp(r.rel - 6); return [`${r.first} râle, claque la porte, mais obéit. Pour l'instant.`, 'n']; }
  if (k === 'parler') { if (chance(.55 + (r.edu === 'cool' ? .15 : 0))) { r.rel = clamp(r.rel + 8); d.disc = clamp(d.disc + 3); return [`Longue discussion dans la cuisine. ${r.first} finit par t'expliquer. Tu comprends. Un peu. C'est déjà beaucoup.`, 'g']; } r.rel = clamp(r.rel - 2); return [`« Tu peux pas comprendre. » Fin de la discussion. ${r.first} remet son casque.`, 'n']; }
  if (k === 'laisser') { r.rel = clamp(r.rel + 4); d.disc = clamp(d.disc - 6); d.happy = clamp(d.happy + 3); return [`Tu laisses faire. ${r.first} est ravi${ag(r, '', 'e')}. Ses profs, moins.`, 'n']; }
  if (chance(.5)) { r.rel = clamp(r.rel + 10); return [`Tu racontes la fois où tu ${pick(['as volé la voiture de ton père', 'as dormi dans un fossé après une fête', 'as redoublé deux fois'])}. ${r.first} te regarde enfin comme un être humain.`, 'g']; }
  d.disc = clamp(d.disc - 5); return [`${r.first} retient surtout que toi aussi tu l'as fait. Et s'en servira contre toi pendant dix ans.`, 'b'];
}
ev({ id: 'fam_kidwed', title: 'Le mariage de ton enfant', keep: true,
  t: (s, c) => { const k = S.p.rels.find(x => x.id === c.rid); return k ? `${k.first} se marie ! Tu es invité${G('', 'e')}, évidemment. On attend de toi un discours… et une participation aux frais.` : 'Un mariage.'; },
  c: [
    [() => `Payer une grosse part (${fmt(Math.round(8000 * crimeScale()))})`, (s, c) => { const k = S.p.rels.find(x => x.id === c.rid); fx({ money: -Math.round(8000 * crimeScale()), happy: 8 }); if (k) k.rel = clamp(k.rel + 15); return ['Ta générosité est saluée par toute la salle. Ton banquier, lui, a pleuré.', 'g']; }, s => s.p.money >= Math.round(8000 * crimeScale())],
    ['Faire un discours émouvant', (s, c) => { const k = S.p.rels.find(x => x.id === c.rid); if (chance(.6)) { if (k) k.rel = clamp(k.rel + 10); return ['Ton discours fait pleurer toute la salle, y compris le traiteur.', 'g']; } if (k) k.rel = clamp(k.rel - 8); return [`Tu racontes une anecdote d'enfance de ${k ? k.first : 'ton enfant'} sur le pot. Silence glacial. La belle-famille prend des notes.`, 'b']; }],
    ['Critiquer le choix du conjoint', (s, c) => { const k = S.p.rels.find(x => x.id === c.rid); if (k) k.rel = clamp(k.rel - 20); fx({ happy: 2 }); return ['Tu glisses « on verra combien de temps ça dure » au mauvais moment, au micro. Tu es sur la liste noire pour Noël.', 'b']; }]
  ] });

/* ---------- Famille élargie ---------- */
ev({ id: 'fam_herit', title: 'L\'héritage', keep: true,
  t: (s, c) => { const sb = S.p.rels.find(x => x.id === c.sib); return `Chez le notaire, pour la succession de ${c.dead}. Ta part : ${fmt(c.inh)}. Mais ${sb ? `${ag(sb, 'ton frère', 'ta sœur')} ${sb.first}` : 'la fratrie'} conteste : « C'est moi qui me suis occupé${sb ? ag(sb, '', 'e') : ''} des parents, pas toi ! » Et il y a cette maison, et ces bijoux…`; },
  c: [
    ['Partager équitablement', (s, c) => { const sb = S.p.rels.find(x => x.id === c.sib); fx({ money: c.inh }); if (sb) sb.rel = clamp(sb.rel + 5); return [`Tu touches ${fmt(c.inh)}. La famille reste unie, autour d'un repas un peu tendu.`, 'g']; }],
    [() => `Contester en justice (${fmt(Math.round(5000 * crimeScale()))})`, (s, c) => { const sb = S.p.rels.find(x => x.id === c.sib); fx({ money: -Math.round(5000 * crimeScale()) }); if (sb) sb.rel = clamp(sb.rel - 40); if (chance(.5)) { fx({ money: Math.round(c.inh * 1.8) }); return [`Procès gagné. Tu récupères ${fmt(Math.round(c.inh * 1.8))}. ${sb ? sb.first : 'Ta fratrie'} ne te parlera plus jamais. Tu dors bien quand même.`, 'g']; } return ['Procès perdu. Les avocats ont tout mangé. Plus d\'argent, plus de famille. Bravo.', 'b']; }],
    ['Embarquer les bijoux en douce', (s, c) => { const sb = S.p.rels.find(x => x.id === c.sib); fx({ money: Math.round(c.inh * .6) }); if (chance(.4)) { if (sb) sb.rel = clamp(sb.rel - 30); fx({ money: Math.round(c.inh * .2) }); return ['Tu files avec la boîte à bijoux. Repéré·e. La guerre de succession durera trois générations.', 'b']; } fx({ money: Math.round(c.inh * .6) }); return [`Les bijoux de famille dorment maintenant dans ta poche. Plus ta part. Personne n'a rien vu. Mamie, de là-haut, si.`, 'n']; }],
    ['Tout laisser à la fratrie', (s, c) => { const sb = S.p.rels.find(x => x.id === c.sib); if (sb) sb.rel = clamp(sb.rel + 25); fx({ happy: 5 }); return ['Tu renonces à ta part. Ta fratrie est émue aux larmes. Ton conjoint, beaucoup moins.', 'n']; }]
  ] });
ev({ id: 'fam_repas', a: [16, 90], w: 2, title: 'Le repas de famille', if: s => rels('parent|sib|gp|au|cousin|inlaw').length >= 3,
  init: () => { const L = rels('au|cousin|inlaw|sib|gp'); return { who: L.length ? pick(L).id : null }; },
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.who), y = yearNow(); return `${y >= 300 ? famMeal() : 'Grand festin du clan'}. Tout le monde est là. Au moment du ${y >= 1700 ? 'fromage' : 'dessert'}, ${r ? `${ag(r, 'ton', 'ta')} ${roleLabel(r).toLowerCase()} ${r.first}` : 'quelqu\'un'} lance : « ${pick([`Alors, toujours pas ${G('marié', 'mariée')} ? Tic-tac !`, 'Et ton travail, ça rapporte au moins ?', 'Moi, à ton âge, j\'avais déjà une maison.', y >= 1950 ? 'Bon, on parle politique ?' : 'Bon, on parle du roi ?'])} »`; },
  c: [
    [() => famXmas() ? 'Sourire et reprendre de la bûche' : 'Sourire et reprendre du dessert', (s, c) => { fx({ happy: -2 }); return ['Tu souris, tu manges. Le repas dure six heures. Tu survis.', 'n']; }],
    ['Répondre du tac au tac', (s, c) => { const r = S.p.rels.find(x => x.id === c.who); if (r) r.rel = clamp(r.rel - rnd(8, 15)); fx({ happy: 4 }); return ['Ta réplique fait rire la moitié de la table. L\'autre moitié boude jusqu\'au café.', 'n']; }],
    ['Balancer un secret de famille', (s, c) => { rels('parent|sib|gp|au|cousin|inlaw').forEach(x => x.rel = clamp(x.rel - rnd(3, 12))); fx({ happy: rnd(-5, 8) }); return [`« Puisqu'on y est : ${pick(famSecrets())}. » Silence de mort. Puis tout le monde crie en même temps. ${famXmas() ? 'Le meilleur Noël de ta vie.' : 'La meilleure fête de famille de ta vie.'}`, 'big']; }],
    ['Lancer un débat politique', (s, c) => { rels('au|cousin|inlaw').forEach(x => x.rel = clamp(x.rel - rnd(0, 8))); return ['Deux heures de cris, une chaise renversée, tonton qui part en claquant la porte. Rendez-vous l\'année prochaine, même heure.', 'b']; }]
  ] });
const FAM_SECRETS = [
  { t: () => 'En rangeant le grenier, tu tombes sur une lettre jaunie : ton père a eu un enfant avec une autre femme avant ta naissance. Tu as un demi-frère ou une demi-sœur quelque part.', half: 1 },
  { t: () => yearNow() < 1900 || S.uni === 'fantasy' ? 'Ta grand-mère, sur son lit de mort, te confie un secret : la famille n\'est pas d\'ici. Vous avez changé de nom il y a deux générations pour échapper à des créanciers.' : 'Ta grand-mère, sur son lit d\'hôpital, te confie un secret : la famille n\'est pas d\'ici. Vous avez changé de nom il y a deux générations pour échapper à des créanciers.', fun: 1 },
  { t: () => 'Un test ADN offert pour rire révèle que tu es apparenté·e à 30 % à… ton voisin. Tes parents évitent ton regard au téléphone.', from: 2010, fun: 1 },
  { t: () => 'Un notaire t\'écrit : un arrière-grand-oncle dont personne ne parlait a laissé un petit pécule. Et une malle pleine de lettres compromettantes.', money: 1 }
];
ev({ id: 'fam_secret', a: [18, 70], once: true, w: 2, title: 'Le secret de famille',
  init: () => { const L = FAM_SECRETS.map((s, i) => i).filter(i => !FAM_SECRETS[i].from || yearNow() >= FAM_SECRETS[i].from); return { i: pick(L) }; },
  t: (s, c) => FAM_SECRETS[c.i].t(),
  c: [
    ['Enquêter jusqu\'au bout', (s, c) => { const F = FAM_SECRETS[c.i]; if (F.half) { const n = npc(null, Math.max(18, S.p.age - 10), S.p.age + 8); const r = addRel(Object.assign(n, { type: 'sib', rel: rnd(25, 60), half: 1 })); return [`Après des mois de recherches, tu retrouves ${r.first}. Vous avez le même nez. Premier café gêné, puis une vraie complicité.`, 'big']; } if (F.money) { const m = Math.round(rnd(2000, 15000) * crimeScale()); fx({ money: m }); return [`Tu touches ${fmt(m)}. Les lettres révèlent que tonton était ${pick(['espion', 'contrebandier', 'bigame dans trois villes'])}. Tu en fais un livre, dans ta tête.`, 'g']; } fx({ happy: 3 }); return ['Tu remontes l\'arbre généalogique. La vérité est plus drôle que dramatique. Tu as de quoi animer les repas pour dix ans.', 'g']; }],
    ['Garder ça pour toi', () => { fx({ happy: -2 }); return ['Tu refermes la boîte. Certains secrets dorment mieux au grenier.', 'n']; }],
    ['Tout raconter à la famille', () => { rels('parent|sib|gp|au').forEach(x => x.rel = clamp(x.rel - rnd(2, 10))); return ['Réunion de crise au salon. Ta mère pleure, ton oncle dit qu\'il « le savait ». Plus personne ne se regarde pareil.', 'b']; }]
  ] });
