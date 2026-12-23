/* ===== GALÈRE v3.4 — pouvoir (6) : la politique en détail ===== */
/* Résultats d'élections avec adversaires et deux tours, parrainages, primaires, portefeuilles ministériels, vie parlementaire,
   carrière dans le parti, sondages, grands votes historiques et leurs conséquences, événements de mandat, cumul, reconversion. */
const PARL = ['depute', 'depute_rev', 'senateur', 'g_depute', 'depute_eu', 'pair', 'senat_emp', 'senat_r', 'etats_g'];
const MINI = ['ministre', 'g_ministre', 'secr_etat', 'controleur'];
const HEADS = ['president', 'president2', 'president3', 'g_pres', 'g_head', 'pm', 'pdc', 'principal', 'directeur', 'g_dict', 'vergobret', 'chef', 'maire_palais'];
/* L'ambassade et le Conseil constitutionnel, ouverts aux anciens ministres */
Object.assign(OFF, {
  ambassadeur: { n: ['Ambassadeur', 'Ambassadrice'], lvl: 4, el: 'app', age: 30, term: 4, sal: 160000, from: 1500 },
  conseil_const: { n: ['Membre du Conseil constitutionnel', 'Membre du Conseil constitutionnel'], lvl: 5, el: 'app', age: 40, term: 9, sal: 180000, from: 1959, need: 4 }
});
_offAll = null;
['ancien', 'constituante', 'convention', 'directoire', 'consulat', 'empire', 'restauration', 'juillet', 'rep2', 'empire2', 'rep3', 'vichy', 'rep4', 'rep5', 'alt_abs', 'alt_const', 'alt_dict', 'alt_rep', 'g_court', 'g_parl'].forEach(k => { if (REG_OFFICES[k] && !REG_OFFICES[k].includes('ambassadeur')) REG_OFFICES[k].push('ambassadeur'); });
REG_OFFICES.rep5.push('conseil_const');
/* Le cens : sous la Restauration et la monarchie de Juillet, seuls les riches sont éligibles, et les députés ne sont pas payés */
OFF.depute.sal = y => y < 1848 ? 0 : 90000;
OFF.depute.wealth = y => y >= 1815 && y < 1848 ? 2 : 0;
/* ---------- Libellés ---------- */
const PORTS = [
  ['la Guerre', -1, 1946], ['la Marine', 1600, 1946], ['les Affaires étrangères', 1589], ['l\'Intérieur', 1790], ['la Justice', 1790], ['les Finances', 1790], ['l\'Instruction publique', 1828, 1931], ['l\'Éducation nationale', 1932],
  ['l\'Agriculture', 1881], ['le Commerce', 1812, 1980], ['les Colonies', 1894, 1946], ['les Travaux publics', 1830, 1966], ['les Postes et Télégraphes', 1879, 1959], ['le Travail', 1906], ['la Santé', 1920], ['les Sports', 1936],
  ['le Ravitaillement', 1916, 1949], ['la Reconstruction', 1944, 1958], ['les Armées', 1947], ['la Culture', 1959], ['l\'Environnement', 1971, 2016], ['la Transition écologique', 2017], ['le Numérique', 2014], ['l\'Espace', 2040], ['l\'Intelligence artificielle', 2035]
];
const PORTS_AR = ['la Guerre', 'la Marine', 'les Affaires étrangères', 'la Maison du roi'];
const portsNow = (y = yearNow()) => y < 1790 ? PORTS_AR.slice() : PORTS.filter(([, a, b]) => y >= (a < 0 ? -9999 : a) && (b == null || y <= b)).map(x => x[0]);
function offLabel(off = S.p.pol && S.p.pol.off) {
  if (!off) return '';
  let n = offName(off.id);
  if (off.port) n = off.id === 'secr_etat' ? `${n} ${aArt(off.port)}` : off.port === 'la Justice' && yearNow() >= 1790 ? `Garde des Sceaux, ${lc1(n)} de la Justice` : `${n} ${deArt(off.port)}`;
  const cu = S.p.pol.cumul; if (cu && cu.off) { const c = cu.off.id; n = ['depute', 'senateur'].includes(off.id) && ['maire', 'maire_app'].includes(c) ? `${n}-${G('maire', 'maire')}` : `${n}, ${lc1(offName(c))}`; }
  return n;
}
const PRK = [['Militant', 'Militante'], ['Secrétaire de section', 'Secrétaire de section'], ['Membre du bureau national', 'Membre du bureau national'], ['Porte-parole', 'Porte-parole']];
function leaderTitle(pid = POL().party, g = S.p.gender) {
  const b = (pid || '').replace(/\d+$/, ''), F = g === 'F';
  if (['ps', 'sfio'].includes(b)) return F ? 'Première secrétaire' : 'Premier secrétaire';
  if (['pcf', 'sfic'].includes(b)) return F ? 'Secrétaire générale' : 'Secrétaire général';
  if (['eelv', 'ecolo', 'verts', 'grune', 'greens'].includes(b)) return F ? 'Secrétaire nationale' : 'Secrétaire national';
  if (['jacobins', 'cordeliers', 'feuillants', 'montagne', 'girondins'].includes(b)) return F ? 'Présidente du club' : 'Président du club';
  return F ? 'Présidente du parti' : 'Président du parti';
}
const prkName = (k = POL().prk || 0) => k >= 4 ? leaderTitle() : gx(PRK[k] || PRK[0]);
/* ---------- Ton propre parti ---------- */
const PERSO_A = ['Mouvement', 'Rassemblement', 'Union', 'Alliance', 'Renouveau', 'Debout', 'Front', 'Parti'], PERSO_B = ['pour la France', 'des citoyens', 'populaire', 'républicain', 'du bon sens', 'national', 'du peuple', 'pour demain', 'des gens normaux'];
function foundParty(bloc) {
  const p = S.p, pol = POL(), y = yearNow();
  if (pol.perso) return ['Tu as déjà fondé ton parti.', 'x'];
  const n = chance(.25) ? `Les Amis de ${p.first} ${p.last}` : `${pick(PERSO_A)} ${pick(PERSO_B)}`;
  pol.perso = { n, b: bloc, cc: p.country, y }; Object.assign(pol, { party: 'perso', partyN: n, bloc, prk: 4, loy: 100 });
  pol.pop = clamp(pol.pop + 4); fx({ money: -Math.round(20000 * polPay()) });
  return [`Tu fondes ${n}. Siège social : ta cuisine. Militants : toi, ta mère et un cousin qui voulait surtout un badge. Les médias parlent d'un « ovni politique ».`, 'big'];
}
/* ---------- Élections : adversaires, deux tours, proportionnelle ---------- */
const OLD_RIVALS = y => y < 476 ? ['un riche affranchi', 'le fils d\'un sénateur', 'un ancien centurion', 'un marchand de garum'] : y < 1789 ? ['un riche drapier', 'le neveu du curé', 'un notaire ambitieux', 'un marchand de vin', 'un maître des corporations'] : ['un notable sans étiquette', 'un ancien maire', 'le pharmacien du bourg'];
const pc = (x, d) => d ? x.toFixed(1).replace('.', ',') + ' %' : Math.round(x) + ' %';
function rivals(k) {
  const p = S.p, y = yearNow(), pol = POL(), L = polParties().filter(x => x.id !== pol.party).sort((a, b) => b.s - a.s), out = [];
  const fem = y >= ((POL_CC[p.country] || {}).fem || 1945);
  const minor = y >= 1965 ? ['divers gauche', 'divers droite', 'Lutte ouvrière', 'régionaliste', 'sans étiquette', 'animaliste'] : y >= 1900 ? ['divers gauche', 'divers droite', 'sans étiquette', 'républicain indépendant'] : ['sans étiquette', 'républicain indépendant', 'radical dissident'], names = new Set([S.p.first + ' ' + S.p.last]);
  for (let i = 0; i < k; i++) {
    let x, g, t = 0; do { g = fem && chance(y >= 2000 ? .45 : .2) ? 'F' : 'M'; x = npc(g, 30, 68); } while (names.has(`${x.first} ${x.last}`) && t++ < 8); names.add(`${x.first} ${x.last}`);
    const pt = L[i];
    out.push(pt ? { n: `${x.first} ${x.last}`, pt: shortParty(pt.n), w: pt.s * (.6 + R() * .8) } : L.length ? { n: `${x.first} ${x.last}`, pt: minor[(i - L.length) % minor.length], w: .015 + R() * .03 } : { n: `${x.first} ${x.last}`, pt: pick(OLD_RIVALS(y)), w: .1 + R() * .3 });
  }
  return out;
}
function turnout(id, y = yearNow()) {
  if (y < 1848) return 0;
  const pres = ['president', 'g_pres'].includes(id);
  return clamp(pres ? (y < 2000 ? rnd(78, 86) : rnd(72, 80)) : y < 1900 ? rnd(72, 82) : y < 1990 ? rnd(70, 82) : y < 2010 ? rnd(55, 65) : rnd(44, 56));
}
function spread(arr, total, cap) { const s = arr.reduce((t, x) => t + x.w, 0) || 1; arr.forEach(x => x.v = total * x.w / s); if (cap) { let over = 0; arr.forEach(x => { if (x.v > cap) { over += x.v - cap; x.v = cap - R(); } }); return over; } return 0; }
function electionReport(id, win, pct, s, thr) {
  const p = S.p, y = yearNow(), o = OFF_ALL()[id], pol = POL(), cc = p.country, me = `toi${pol.party ? ` (${shortParty(pol.partyN)})` : ''}`, tp = turnout(id, y);
  const part = tp ? ` Participation : ${tp} %.` : '';
  if (o.el === 'ind') {
    const tot = id === 'president3' ? rnd(850, 930) : id === 'maire' ? rnd(15, 49) : id === 'senateur' ? rnd(900, 2400) : id === 'vergobret' ? rnd(60, 200) : rnd(80, 700), mine = Math.round(tot * pct / 100);
    return ` ${id === 'president3' ? 'Au Congrès de Versailles, tu' : 'Tu'} obtiens ${mine} voix sur ${tot}${win ? '' : `, contre ${tot - mine - rnd(0, Math.max(1, Math.round(tot / 30)))} pour ton adversaire`}.`;
  }
  if (isProp(id)) {
    const seats = id === 'conseil_m' ? pick([15, 19, 23, 27, 29, 33, 39, 45, 49]) : id === 'conseil_r' ? rnd(41, 209) : id === 'depute_eu' ? (y < 2019 ? rnd(72, 81) : 79) : id === 'conseil_d' ? rnd(30, 80) : rnd(12, 40);
    const R0 = rivals(rnd(2, 4)); spread(R0, 100 - pct);
    const mySeats = Math.max(win ? 1 : 0, Math.round(seats * pct / 100 + (win && id === 'conseil_m' && y >= 1983 && pct > 30 ? seats / 4 : 0)));
    R0.sort((a, b) => b.v - a.v);
    return ` Ta liste fait ${pct} % (${mySeats} siège${mySeats > 1 ? 's' : ''} sur ${seats}). ${R0.slice(0, 3).map(x => `Liste ${x.n.split(' ').slice(-1)[0]} (${x.pt}) : ${pc(x.v)}`).join(' · ')}.${part}`;
  }
  const two = cc === 'FR' && ((id === 'depute' && depMode(y) === 'two') || id === 'conseil_d' || (id === 'president' && y >= 1965));
  const big = ['president', 'g_pres'].includes(id);
  const R0 = rivals(big ? rnd(5, 9) : o.lvl >= 4 ? rnd(3, 5) : rnd(2, 3));
  const pct2 = pct + rnd(0, 9) / 10;
  if (!two) {
    const cap = win ? pct - 1 : null; spread(R0, 100 - pct, cap);
    if (!win) { R0.sort((a, b) => b.w - a.w); if (R0[0].v <= pct) { const d = pct + rnd(2, 9) - R0[0].v; R0[0].v += d; R0.slice(1).forEach(x => x.v = Math.max(1, x.v - d / Math.max(1, R0.length - 1))); } }
    R0.sort((a, b) => b.v - a.v);
    return ` Résultats : ${me} ${pc(pct)} · ${R0.slice(0, 4).map(x => `${x.n} (${x.pt}) ${pc(x.v)}`).join(' · ')}.${part}`;
  }
  /* scrutin à deux tours */
  const elim = !win && s - thr < -.12;
  let p1 = win ? (chance(.12) && pct > 55 ? pct + rnd(0, 4) : Math.max(big ? 12 : 18, Math.min(49, pct - rnd(6, 22)))) : elim ? rnd(big ? 2 : 4, big ? 14 : 16) : Math.max(big ? 12 : 16, Math.min(45, pct - rnd(4, 14)));
  R0.sort((a, b) => b.w - a.w);
  if (p1 > 50) { spread(R0, 100 - p1, p1 - 1); R0.sort((a, b) => b.v - a.v); return ` Dès le premier tour, avec ${pc(p1)} ! Derrière : ${R0.slice(0, 3).map(x => `${x.n} (${x.pt}) ${pc(x.v)}`).join(' · ')}.${part}`; }
  const A = R0[0];
  if (elim) { const B = R0[1] || rivals(1)[0]; if (!R0.includes(B)) R0.push(B); A.v = p1 + rnd(9, 20); B.v = p1 + rnd(1, 8); const rest = R0.filter(x => x !== A && x !== B); const over = spread(rest, Math.max(0, 100 - p1 - A.v - B.v), B.v - .5) + (rest.length ? 0 : Math.max(0, 100 - p1 - A.v - B.v)); if (over > .5) R0.push({ n: 'divers', pt: 'autres candidats', v: over }); }
  else { A.v = Math.min(100 - p1 - 1, win ? Math.max(8, chance(.2) ? p1 + rnd(1, 4) : p1 - rnd(2, 15)) : p1 + rnd(1, 10)); const rest = R0.slice(1), cap = Math.min(p1, A.v) - .5; const over = spread(rest, Math.max(0, 100 - p1 - A.v), cap) + (rest.length ? 0 : Math.max(0, 100 - p1 - A.v)); if (over > .5) R0.push({ n: 'divers', pt: 'autres candidats', v: over }); }
  const dv0 = R0.find(x => x.n === 'divers'), named = [{ n: me, v: p1 }].concat(R0.filter(x => x.v >= 1 && x.n !== 'divers')).sort((a, b) => b.v - a.v), shown = named.slice(0, big ? 6 : 4), hidden = named.slice(shown.length).reduce((t, x) => t + x.v, 0) + (dv0 ? dv0.v : 0);
  const list = shown.map(x => x.pt ? `${x.n} (${x.pt}) ${pc(x.v)}` : `${x.n} ${pc(x.v)}`).join(' · ') + (hidden >= 1 ? ` · autres candidats ${pc(hidden)}` : '');
  if (elim) return ` 1er tour : ${list}. Tu es ${G('éliminé', 'éliminée')} dès le premier tour.${part}`;
  return ` 1er tour : ${list}. 2nd tour : ${win ? `${me} ${pc(pct2, 1)} contre ${A.n} ${pc(100 - pct2, 1)}` : `${A.n} ${pc(100 - pct2 + 0, 1)} contre toi ${pc(pct2, 1)}`}.${part}`;
}
/* ---------- Parrainages et primaires ---------- */
function parrainages() {
  const pol = POL(), y = yearNow(), need = y < 1976 ? 100 : 500;
  const sig = Math.max(0, Math.round(60 + partyStr() * 3000 + pol.pop * 5 + pol.maxL * 40 + (pol.prk || 0) * 60 + rnd(-90, 90)));
  return { need, sig, ok: sig >= need };
}
ev({ id: 'pol_primaire', title: 'La primaire', keep: 1,
  t: s => `Avant la présidentielle, ${s.p.pol.partyN} organise une primaire ouverte. ${rnd(3, 6)} candidats, trois débats télévisés, et des électeurs qui paient deux euros pour voter.`,
  c: [
    ['Jouer la carte du rassemblement', (s, c) => primaire(c, .02)],
    ['Taper fort sur ton principal rival', (s, c) => primaire(c, chance(.5) ? .08 : -.06)],
    ['Promettre un programme radical', (s, c) => primaire(c, (POL().loy || 60) < 50 ? .1 : .04)]
  ] });
function primaire(c, b) {
  const pol = POL(), sc = .5 + (pol.pop - 50) / 80 + (pol.prk || 0) * .05 + b + luck() * .15 + rnd(-10, 10) / 100;
  if (sc >= .5) { queue('pol_election', { id: c.id, inc: false }); return [`Tu remportes la primaire avec ${pc(clamp(52 + (sc - .5) * 60, 51, 72) + rnd(0, 9) / 10, 1)} au second tour. Ton rival te serre la main en grinçant des dents. Place à la vraie campagne.`, 'big']; }
  pol.cand = null; pol.pop = clamp(pol.pop - 5);
  return [`Battu${G('', 'e')} à la primaire, avec ${pc(clamp(48 - (.5 - sc) * 60, 12, 49), 0)}. Tu appelles à « soutenir le candidat de notre famille politique » d'une voix blanche.`, 'b'];
}
/* ---------- Portefeuilles ministériels ---------- */
ev({ id: 'pol_portefeuille', title: 'Le remaniement', keep: 1, if: s => !!(s.p.pol && s.p.pol.off && ['ministre', 'g_ministre', 'secr_etat'].includes(s.p.pol.off.id)),
  init: () => { const L = portsNow(); const out = []; while (L.length && out.length < 3) out.push(L.splice(rnd(0, L.length - 1), 1)[0]); return { L: out }; },
  t: s => `${yearNow() < 1790 ? 'Le roi' : 'Le chef du gouvernement'} te reçoit pour attribuer les portefeuilles. Trois ministères sont encore libres. Lequel veux-tu ?`,
  c: [0, 1, 2].map(i => [(s, c) => cap1(c.L[i]), (s, c) => { s.p.pol.off.port = c.L[i]; const h = s.p.pol.hist[s.p.pol.hist.length - 1]; if (h) h.n = offLabel(); return [`Te voilà ${lc1(offLabel())}. ${portTxt(c.L[i])}`, 'big']; }, (s, c) => !!c.L[i]]) });
function portTxt(port) {
  return ({ 'l\'Intérieur': 'Tu as les préfets, la police et des nuits très courtes.', 'les Finances': 'Ton bureau donne sur la Seine, ton budget sur le gouffre.', 'la Guerre': 'Tu passes les troupes en revue et tu comprends rien aux cartes.', 'les Armées': 'Tu passes les troupes en revue en gilet pare-balles.', 'les Affaires étrangères': 'Ton passeport sera bientôt plein. Ton foie aussi, avec tous ces dîners officiels.', 'la Justice': 'Tu gardes les sceaux de la République dans un coffre, et les dossiers sensibles dans un autre.', 'les Sports': 'Tu vas devoir faire semblant de connaître les règles du handball.', 'la Culture': 'Tu vas aller à l\'opéra trois fois par semaine. Courage.', 'la Santé': 'Les syndicats de médecins t\'attendent déjà avec des pancartes.', 'la Marine': 'Tu as le mal de mer, mais personne ne doit le savoir.', 'l\'Agriculture': 'Ton premier rendez-vous : le Salon de l\'agriculture, où tu dois caresser des vaches pendant dix heures.' })[port] || pick(['Tu découvres ton bureau : moquette épaisse, tableaux prêtés par un musée, et une pile de dossiers.', 'Ton directeur de cabinet a 27 ans et te parle comme à un enfant.']);
}
function minActions() {
  const p = S.p, pol = POL(), off = pol.off, y = yearNow(), port = off.port || '', L = [];
  L.push({ n: 'Présenter un projet de loi', d: 'Il portera ton nom, si ça passe', ic: 'gavel', run: () => { if (lim('min_loi', 1)) return ['Ton cabinet est déjà sous l\'eau avec ta dernière réforme.', 'x']; if (chance(.55 + pol.pop / 400)) { pol.lois = (pol.lois || 0) + 1; pol.pop = clamp(pol.pop + 6); p.fame = clamp((p.fame || 0) + 3); return [`Adoptée ! Les journaux parlent déjà de « la loi ${p.last.split(' ')[0]} » sur ${lawTopic(port)}. Tu entres dans les manuels de droit.`, 'big']; } pol.pop = clamp(pol.pop - 4); return [`Ton projet de loi sur ${lawTopic(port)} est taillé en pièces par ${y >= 1958 ? 'l\'Assemblée' : 'les Chambres'}. Il n'en reste que le titre.`, 'b']; } });
  L.push({ n: 'Te rendre sur le terrain', d: 'Notoriété +, un peu de risque', ic: 'users', run: () => { if (lim('min_terrain', 2)) return ['Ton agenda est plein jusqu\'à la fin de l\'année.', 'x']; if (chance(.15)) { pol.pop = clamp(pol.pop - 4); return [pick(['Tu te fais huer par une foule en colère, en direct au journal de 20 heures.', 'Un retraité t\'interpelle pendant dix minutes. La vidéo fait le tour du pays.']), 'b']; } pol.pop = clamp(pol.pop + rnd(2, 5)); return [pick(['Tu serres des mains, tu goûtes des fromages, tu promets un rond-point.', 'Visite d\'usine, casque de chantier sur la tête, sourire de circonstance.']), 'g']; } });
  if (y >= 1974) L.push({ n: 'Répondre aux questions au gouvernement', d: 'Le mardi, à l\'Assemblée', ic: 'mic', run: () => { if (lim('min_qag', 2)) return ['Ton collègue répondra à ta place cette fois.', 'x']; if (chance(.2)) { pol.pop = clamp(pol.pop - 3); return ['Tu lis la mauvaise fiche et tu réponds à côté. L\'opposition hurle de rire.', 'b']; } pol.pop = clamp(pol.pop + 2); return ['Réponse cinglante à un député d\'opposition. Ta majorité tape sur les pupitres.', 'g']; } });
  const sp = PORT_ACT.find(x => x[0].test(port));
  if (sp) L.push({ n: sp[1], d: sp[2], ic: 'star', run: () => { if (lim('min_sp', 1)) return ['Une fois par an, ça suffit.', 'x']; return sp[3](); } });
  return L;
}
function lawTopic(port) { const y = yearNow(); return ({ 'l\'Intérieur': 'la sécurité dans les transports', 'les Finances': 'la fiscalité des yachts', 'la Justice': 'la réforme des prud\'hommes', 'la Santé': 'le prix des médicaments', 'l\'Éducation nationale': 'la semaine de quatre jours', 'l\'Agriculture': 'le bien-être des poules pondeuses', 'la Culture': 'le prix unique du livre', 'les Sports': 'la sécurité dans les stades', 'le Travail': 'le travail du dimanche', 'l\'Instruction publique': 'l\'enseignement de la gymnastique', 'la Marine': 'la construction de cuirassés' })[port] || pick(y < 1900 ? ['les chemins vicinaux', 'le prix du sel', 'les octrois'] : ['la simplification administrative', 'les trottinettes électriques', 'le logement étudiant']); }
const PORT_ACT = [
  [/Intérieur/, 'Envoyer les forces de l\'ordre', 'Stabilité +, popularité incertaine', () => { const p = S.p, pol = POL(); if (chance(.5)) { pol.pop = clamp(pol.pop + 3); return ['Les forces de l\'ordre rétablissent le calme. Tu fais une déclaration martiale devant une préfecture.', 'g']; } pol.pop = clamp(pol.pop - 6); return ['L\'intervention dégénère. Les images tournent en boucle et on réclame ta démission.', 'b']; }],
  [/Finances|Économie/, 'Présenter le budget', 'Le grand oral de l\'année', () => { const pol = POL(); if (chance(.6)) { pol.pop = clamp(pol.pop + 4); return ['Ton budget est adopté. Tu as promis de réduire le déficit, comme tous tes prédécesseurs, et comme eux tu ne le feras pas.', 'g']; } pol.pop = clamp(pol.pop - 5); return ['La Cour des comptes juge ton budget « insincère ». Le mot fait la une.', 'b']; }],
  [/Guerre|Armées|Marine/, 'Visiter les troupes', 'Prestige +', () => { POL().pop = clamp(POL().pop + 4); return [yearNow() < 1900 ? 'Tu passes en revue un régiment de cuirassiers. Un cheval te marche sur le pied.' : 'Tu visites une base avancée, en treillis tout neuf. Les soldats t\'appellent « le touriste ».', 'g']; }],
  [/Affaires étrangères/, 'Partir en tournée diplomatique', 'Fatigue, prestige, gaffes possibles', () => { fx({ health: -3 }); if (chance(.2)) { POL().pop = clamp(POL().pop - 5); return ['Incident diplomatique : tu as confondu deux capitales dans ton discours officiel.', 'b']; } POL().pop = clamp(POL().pop + 4); S.p.fame = clamp((S.p.fame || 0) + 2); return ['Douze pays en dix jours, trente dîners officiels, un traité signé. Tu ne sais plus quel jour on est.', 'g']; }],
  [/Éducation|Instruction/, 'Réformer le baccalauréat', 'La réforme de trop ?', () => { if (chance(.45)) { POL().pop = clamp(POL().pop + 5); return ['Ta réforme du bac passe. Les lycéens défilent quand même, par principe.', 'g']; } POL().pop = clamp(POL().pop - 6); return ['Les lycéens bloquent leurs établissements, les profs font grève, les parents t\'écrivent. Tu recules.', 'b']; }],
  [/Santé/, 'Lancer une grande campagne de prévention', 'Popularité +', () => { POL().pop = clamp(POL().pop + 3); return [yearNow() < 1950 ? 'Affiches dans toutes les mairies : « L\'alcool tue lentement ». On répond : « On n\'est pas pressés ».' : 'Spots télé, slogans, influenceurs : ta campagne est partout. Ton slogan est détourné en mème.', 'g']; }],
  [/Culture/, 'Inaugurer un musée', 'Prestige +', () => { POL().pop = clamp(POL().pop + 3); S.p.fame = clamp((S.p.fame || 0) + 2); return ['Tu coupes un ruban tricolore devant un musée flambant neuf. Les ciseaux étaient émoussés, tu as dû t\'y reprendre à trois fois.', 'g']; }],
  [/Sports/, 'Promettre des médailles', 'Quitte ou double', () => { if (chance(.5)) { POL().pop = clamp(POL().pop + 6); return ['Tu avais promis trente médailles, il y en a trente-trois. Tu poses sur toutes les photos de podium.', 'big']; } POL().pop = clamp(POL().pop - 5); return ['Tu avais promis trente médailles, il y en a douze. Les humoristes s\'en donnent à cœur joie.', 'b']; }],
  [/Agriculture/, 'Faire le tour du Salon de l\'agriculture', 'Dix heures de vaches et de fromages', () => { fx({ health: -2 }); POL().pop = clamp(POL().pop + 5); return ['Tu as caressé 214 vaches, goûté 60 fromages et bu un verre de cidre à chaque stand. Ton foie demande l\'asile politique.', 'g']; }],
  [/Justice/, 'Proposer une réforme pénale', 'Clivant', () => { if (chance(.5)) { POL().pop = clamp(POL().pop + 4); return ['Ta réforme passe, après des semaines de débats houleux.', 'g']; } POL().pop = clamp(POL().pop - 4); return ['Les magistrats manifestent en robe sur les marches du palais de justice. Ta réforme est enterrée.', 'b']; }],
  [/Maison du roi/, 'Organiser une fête à la cour', 'Le roi adore les fêtes', () => { POL().pop = clamp(POL().pop + 5); return ['Feux d\'artifice, comédie-ballet et souper de 200 couverts. Le roi a souri deux fois. Ta carrière est faite.', 'big']; }]
];
/* ---------- La vie parlementaire ---------- */
const LAW_IDEAS = y => y < 1800 ? ['l\'abolition du droit de chasse des seigneurs', 'la liberté de la presse', 'l\'uniformisation des poids et mesures', 'la création de départements'] : y < 1900 ? ['l\'interdiction du travail des enfants de moins de huit ans', 'l\'éclairage au gaz des villes', 'la protection des chiens de trait', 'la réforme des octrois'] : y < 1980 ? ['les congés payés pour les chanteurs de bal', 'la limitation de vitesse à 90 km/h', 'le droit à un apéritif par jour pour les mineurs de fond', 'la protection des haies bocagères'] : y < 2030 ? ['l\'interdiction des trottinettes sur les trottoirs', 'l\'inscription du fromage au patrimoine national', 'le droit à la déconnexion le week-end', 'l\'étiquetage des croissants industriels', 'la fin des pigeons en ville'] : ['les droits des robots domestiques', 'la taxe sur les drones bruyants', 'la sieste obligatoire en cas de canicule', 'le droit de vote des intelligences artificielles'];
function parlActions() {
  const p = S.p, pol = POL(), y = yearNow(), L = [], lt = p.last.split(' ')[0];
  pol.loy = pol.loy == null ? 70 : pol.loy;
  L.push({ n: 'Déposer une proposition de loi', d: `Lois adoptées : ${pol.lois || 0}`, ic: 'pen', run: () => { if (lim('parl_loi', 1)) return ['Ta proposition est encore en commission. Patience.', 'x']; const t = pick(LAW_IDEAS(y)); if (chance(.12 + pol.pop / 400 + (partyIsBig() ? .1 : 0) + (pol.prk || 0) * .03)) { pol.lois = (pol.lois || 0) + 1; pol.pop = clamp(pol.pop + 6); p.fame = clamp((p.fame || 0) + 3); return [`Ta proposition de loi sur ${t} est adoptée ! On l'appelle déjà « la loi ${lt} ».`, 'big']; } pol.pop = clamp(pol.pop + 1); return [`Ta proposition de loi sur ${t} est enterrée en commission, entre une étude d'impact et un café froid.`, 'n']; } });
  L.push({ n: y < 1900 ? 'Monter à la tribune' : 'Prendre la parole dans l\'hémicycle', d: `Interventions : ${pol.disc || 0}`, ic: 'mic', run: () => { if (lim('parl_disc', 2)) return ['Le président de séance t\'a déjà coupé la parole deux fois cette année.', 'x']; pol.disc = (pol.disc || 0) + 1; if (chance(.12)) { const good = chance(.5 + (p.st.smarts - 50) / 150); pol.pop = clamp(pol.pop + (good ? 9 : -8)); return [good ? (y < 1900 ? 'Ton discours de trois heures, sans notes, fait pleurer les tribunes. On le publie dans tous les journaux.' : 'Ta petite phrase fait mouche : elle tourne en boucle sur toutes les chaînes.') : (y < 1900 ? 'Tu t\'emmêles dans tes périodes et la Chambre éclate de rire. Un caricaturiste en fait sa une.' : 'Ta petite phrase malheureuse devient un mème. Tu ne peux plus sortir sans qu\'on te la répète.'), good ? 'g' : 'b']; } pol.pop = clamp(pol.pop + rnd(1, 4)); return [pick(['Tu parles devant un hémicycle aux trois quarts vide. Les présents lisent leur journal.', 'Discours solide sur le budget. Personne ne s\'en souviendra, mais c\'était solide.']), 'g']; } });
  if (y >= 1974 && ['depute', 'senateur'].includes(pol.off.id)) L.push({ n: 'Poser une question au gouvernement', d: 'Deux minutes de gloire télévisée', ic: 'chat', run: () => { if (lim('parl_qag', 2)) return ['Ton groupe a déjà utilisé tout son temps de parole.', 'x']; pol.pop = clamp(pol.pop + rnd(2, 4)); return [pick(['Tu poses une question piège au ministre, qui lit une fiche sans rapport. Ton groupe applaudit debout.', 'Ta question sur la fermeture de la maternité de ta circonscription fait le journal régional.']), 'g']; } });
  L.push({ n: 'Voter contre ton camp', d: `Loyauté envers ton groupe : ${pol.loy}`, ic: 'bolt', run: () => { if (lim('parl_frond', 1)) return ['Ton groupe te surveille de près, attends un peu.', 'x']; pol.loy = clamp(pol.loy - 20); pol.pop = clamp(pol.pop + 3); if (pol.party && pol.loy < 30 && pol.party !== 'perso' && chance(.4)) { const n = pol.partyN; Object.assign(pol, { party: null, partyN: null, bloc: null, prk: 0 }); return [`Tu votes contre ton propre gouvernement, encore. ${n} t'exclut de ses rangs. Te voilà ${G('député non inscrit', 'députée non inscrite')}, assis${G('', 'e')} tout en haut à côté de la sortie.`, 'b']; } return ['Tu votes contre ton camp. Les journaux te qualifient de « frondeur ».'.replace('frondeur', G('frondeur', 'frondeuse')), 'n']; } });
  if (y >= 1958) L.push({ n: 'Faire de l\'obstruction', d: 'Déposer des milliers d\'amendements', ic: 'pen', run: () => { if (lim('parl_obst', 1)) return ['Tes stagiaires ont la tendinite.', 'x']; pol.loy = clamp(pol.loy + 10); pol.pop = clamp(pol.pop + rnd(-2, 4)); return [`Tu déposes ${rnd(3, 20)} 000 amendements, dont un pour remplacer « et » par « ainsi que ». Les débats durent trois semaines de plus.`, 'n']; } });
  L.push({ n: 'Rejoindre une commission d\'enquête', d: 'Auditionner, convoquer, faire trembler', ic: 'eye', run: () => { if (lim('parl_ce', 1)) return ['Une commission par an, c\'est déjà beaucoup.', 'x']; p.fame = clamp((p.fame || 0) + 3); if (chance(.3)) { pol.pop = clamp(pol.pop + 8); return ['Ton interrogatoire d\'un grand patron devient culte. « Je ne me souviens plus » est sa réponse la plus fréquente.', 'big']; } pol.pop = clamp(pol.pop + 2); return ['Six mois d\'auditions, un rapport de 400 pages, zéro conséquence. Mais tu étais à la télé.', 'g']; } });
  L.push({ n: 'Sécher la séance', d: 'Bonheur +, attention aux photos', ic: 'moon', run: () => { if (lim('parl_seche', 2)) return ['Ton siège vide commence à se voir.', 'x']; fx({ happy: 4 }); if (chance(.2)) { pol.pop = clamp(pol.pop - 5); return ['Un photographe prend l\'hémicycle vide pendant un vote important. Ton siège est entouré en rouge dans le journal.', 'b']; } return [pick(['Tu passes l\'après-midi à la buvette de l\'Assemblée. Le café y est subventionné.', 'Tu vas au marché de ta circonscription. C\'est aussi du travail, non ?']), 'n']; } });
  return L;
}
/* ---------- Carrière dans le parti ---------- */
function partyActions() {
  const p = S.p, pol = POL(), y = yearNow(), L = [];
  if (pol.party) {
    if ((pol.prk || 0) < 4 && pol.party !== 'perso') L.push({ n: 'Briguer un poste dans le parti', d: `Actuellement : ${prkName()} · prochain : ${(pol.prk || 0) + 1 >= 4 ? leaderTitle() : gx(PRK[(pol.prk || 0) + 1])}`, ic: 'users', run: () => {
      if (lim('prk', 1)) return ['Le prochain congrès n\'a lieu que l\'an prochain.', 'x'];
      const k = pol.prk || 0, c = .55 - k * .1 + (pol.pop - 40) / 250 + ((pol.loy == null ? 70 : pol.loy) - 50) / 300 + luck() * .1;
      if (chance(c)) { pol.prk = k + 1; pol.pop = clamp(pol.pop + 3 + k * 2); return [k + 1 >= 4 ? `Congrès triomphal : tu es ${G('élu', 'élue')} ${lc1(leaderTitle())} avec ${pc(rnd(51, 78))} des voix des militants. Tu as maintenant les clés du siège, et la responsabilité des défaites.` : `Te voilà ${lc1(gx(PRK[k + 1]))}. ${pick(['Tu as un badge plus gros et des réunions plus longues.', 'On t\'invite enfin aux dîners qui comptent.'])}`, 'big']; }
      pol.pop = clamp(pol.pop - 2); return [pick(['Battu au vote des militants. La synthèse s\'est faite sans toi, et contre toi.', 'Ta motion arrive troisième sur quatre. On te remercie « pour ta contribution au débat ».']).replace('Battu', G('Battu', 'Battue')), 'b'];
    } });
    if ((pol.prk || 0) >= 2 && pol.party !== 'perso') L.push({ n: 'Déposer ta propre motion au congrès', d: 'Tout ou rien face à la direction', ic: 'pen', danger: 1, run: () => { if (lim('prk_mot', 1)) return ['Ta motion attendra le prochain congrès.', 'x']; if (chance(.25 + pol.pop / 300)) { pol.prk = 4; pol.pop = clamp(pol.pop + 8); return [`Ta motion arrive en tête : tu prends la tête du parti. L'ancienne direction parle d'un « hold-up ».`, 'big']; } pol.prk = Math.max(0, (pol.prk || 0) - 1); pol.loy = clamp((pol.loy || 70) - 15); return ['Ta motion est écrasée. La direction te retire tes responsabilités et te place au fond de la salle.', 'b']; } });
  }
  if (!pol.perso && p.age >= 21 && (y >= 1901 || (y >= 1789 && y < 1800)) && polParties().length) L.push({ n: y < 1800 ? 'Fonder ton propre club' : 'Fonder ton propre parti', d: 'Partir de zéro, avec ton nom sur l\'affiche', ic: 'star', menu: () => Object.entries(BLOC_N).filter(([b]) => b !== 'extreme' || y >= 1900).map(([b, n]) => ({ n: `Un parti ${n === 'gauche' ? 'de gauche' : n === 'droite' ? 'de droite' : n === 'centre' ? 'du centre' : n === 'extrême droite' ? 'd\'extrême droite' : 'écologiste'}`, run: () => foundParty(b) })) });
  return L;
}
/* ---------- Sondages ---------- */
function pollYear() {
  const p = S.p, pol = p.pol, y = yearNow(), fy = p.country === 'FR' ? 1938 : 1936;
  if (!pol || y < fy || !(pol.maxL >= 4 || (pol.off && OFF_ALL()[pol.off.id].lvl >= 4))) { if (pol) pol.cote = null; return; }
  const g = S.gov && pol.off && OFF_ALL()[pol.off.id].exec === 'nat' ? S.gov.st.pop : 30 + pol.pop / 4;
  pol.cote = Math.max(3, Math.min(85, Math.round(pol.pop * .5 + g * .45 + rnd(-6, 6))));
  if (pol.off && HEADS.includes(pol.off.id) && pol.cote <= 18 && chance(.5)) say(`Sondage : ta cote de confiance tombe à ${pol.cote} %. ${pick(['Un record d\'impopularité depuis que les sondages existent.', 'Même ta famille hésite.', 'Les éditorialistes se demandent si tu vas finir ton mandat.'])}`, 'b', 'Sondage');
  if (pol.off && HEADS.includes(pol.off.id) && pol.cote >= 65 && chance(.4)) say(`Sondage : ${pol.cote} % d'opinions favorables. État de grâce !`, 'g', 'Sondage');
}
/* ---------- Les grands votes de l'Histoire ---------- */
const isParl = (id = (S.p.pol && S.p.pol.off && S.p.pol.off.id)) => PARL.includes(id);
const HVOTES = {
  jeu_paume: { y: 1789, who: () => S.p.pol.off && S.p.pol.off.id === 'etats_g', t: '20 juin 1789 : la salle des États est fermée. Les députés du tiers se réunissent dans la salle du Jeu de paume et jurent de ne pas se séparer avant d\'avoir donné une constitution à la France.', c: [['Lever la main et prêter le serment', 'gauche', 10, 'Tu prêtes le serment, debout sur une chaise pour qu\'on te voie. Un peintre est déjà en train de croquer la scène.'], ['Rester à l\'écart, prudemment', 'droite', -3, 'Tu restes au fond de la salle. L\'Histoire ne retiendra pas ton nom, ce qui a ses avantages.']] },
  mort_roi: { y: 1793, who: () => S.p.pol.off && ['depute_rev', 'cps'].includes(S.p.pol.off.id), t: 'Janvier 1793 : la Convention juge Louis XVI. Chaque député monte à la tribune et donne son vote à voix haute, devant des tribunes déchaînées.', c: [['« La mort »', 'gauche', 5, 'Tu votes la mort. Les tribunes applaudissent. Te voilà régicide, pour le meilleur et pour le pire.', 'regicide'], ['« La détention, puis le bannissement »', 'centre', -2, 'Tu votes la détention. Les tribunes te sifflent et notent ton nom.'], ['« L\'appel au peuple »', 'droite', -4, 'Tu proposes de faire juger le roi par le peuple. Les Montagnards te regardent comme un traître.']] },
  cent_jours: { y: 1815, who: () => !!S.p.pol.off, t: 'Mars 1815 : Napoléon s\'est échappé de l\'île d\'Elbe et marche sur Paris. Louis XVIII s\'enfuit à Gand. Les fonctionnaires doivent choisir.', c: [['Rallier l\'Empereur', 'gauche', 4, 'Tu prêtes serment à l\'Empereur revenu. Le drapeau tricolore flotte à nouveau sur ta mairie.', 'centJours'], ['Rester fidèle au roi', 'droite', 2, 'Tu restes fidèle au roi en fuite. Tu caches le drapeau blanc dans ton grenier, au cas où.']] },
  coup1851: { y: 1851, who: () => (S.p.pol.maxL || 0) >= 1, t: '2 décembre 1851 : Louis-Napoléon Bonaparte dissout l\'Assemblée par un coup d\'État. Des barricades se dressent dans le faubourg Saint-Antoine. Un député s\'y fait tuer en lançant : « Vous allez voir comment on meurt pour vingt-cinq francs par jour ! »', c: [['Monter sur les barricades', 'gauche', 8, 'Tu montes sur les barricades. La troupe tire. Tu t\'en sors, mais ton nom est sur la liste des proscrits.', 'proscrit'], ['Te rallier au prince-président', 'droite', -2, 'Tu te rallies. Le prince-président a besoin de gens comme toi : obéissants.'], ['Rentrer chez toi et attendre', 'centre', -1, 'Tu fermes tes volets. Demain, il y aura un empereur.']] },
  dreyfus: { y: 1898, who: () => (S.p.pol.pop || 0) >= 15, t: 'L\'affaire Dreyfus déchire la France. Zola publie « J\'accuse… ! ». Les familles se disputent à table. Il faut choisir ton camp.', c: [['Dreyfusard : il est innocent', 'gauche', 3, 'Tu signes la pétition des intellectuels. Ton club te raye de ses membres.', 'dreyfusard'], ['Antidreyfusard : l\'honneur de l\'armée', 'droite', 3, 'Tu défends l\'état-major. Tes amis dreyfusards ne te saluent plus.', 'antidreyfusard'], ['Te taire prudemment', 'centre', -2, 'Tu ne dis rien, ce qui ne plaît à personne.']] },
  separation: { y: 1905, who: () => isParl(), t: 'Décembre 1905 : la Chambre vote la loi de séparation des Églises et de l\'État. Les curés tonnent en chaire, les instituteurs sabrent le champagne.', c: [['Voter pour (la République laïque)', 'gauche', 4, 'Tu votes pour. L\'évêque de ton département t\'excommunie presque.'], ['Voter contre (fidèle à l\'Église)', 'droite', 4, 'Tu votes contre. Le curé te bénit, l\'instituteur te boude.']] },
  pleins_pouvoirs: { y: 1940, who: () => S.p.pol.off && ['depute', 'senateur'].includes(S.p.pol.off.id), t: '10 juillet 1940, au casino de Vichy. Les parlementaires sont appelés à voter les pleins pouvoirs au maréchal Pétain. La République va disparaître. Quelques-uns seulement osent dire non.', c: [['Voter oui', 'droite', 0, 'Tu votes oui, comme l\'immense majorité. La IIIe République se suicide dans un casino.', 'pp_oui'], ['Voter non', 'gauche', 12, 'Tu votes non. Vous êtes quatre-vingts. L\'Histoire retiendra vos noms.', 'pp_non'], ['T\'abstenir', 'centre', 0, 'Tu t\'abstiens. Ni héroïsme ni complicité : juste de la prudence.']] },
  mai68: { y: 1968, who: () => (S.p.pol.pop || 0) >= 15, t: 'Mai 1968 : barricades au Quartier latin, usines occupées, dix millions de grévistes. Il n\'y a plus d\'essence dans les stations.', c: [['Soutenir les étudiants', 'gauche', 4, 'Tu défiles avec les étudiants. Tu as reçu un pavé sur le pied, mais tu l\'as gardé en souvenir.'], ['Défendre l\'ordre', 'droite', 4, 'Tu défiles sur les Champs-Élysées avec la majorité silencieuse, qui finalement crie très fort.'], ['Partir en week-end', 'centre', -2, 'Tu essaies de partir en week-end. Il n\'y a plus d\'essence. Tu restes.']] },
  veil: { y: 1974, who: () => S.p.pol.off && S.p.pol.off.id === 'depute', t: 'Novembre 1974 : la loi Veil sur l\'interruption volontaire de grossesse est débattue à l\'Assemblée, dans un climat d\'une violence verbale inouïe.', c: [['Voter pour', 'gauche', 3, 'Tu votes pour. La loi passe, grâce aux voix de la gauche et d\'une partie de la majorité.'], ['Voter contre', 'droite', 3, 'Tu votes contre. La loi passe quand même.']] },
  peine_mort: { y: 1981, who: () => S.p.pol.off && ['depute', 'senateur'].includes(S.p.pol.off.id), t: 'Septembre 1981 : le garde des Sceaux défend l\'abolition de la peine de mort devant l\'Assemblée. Une majorité de Français y est encore opposée.', c: [['Voter l\'abolition', 'gauche', 3, 'Tu votes l\'abolition. La guillotine part au musée.'], ['Voter contre', 'droite', 3, 'Tu votes contre. La loi passe quand même, 363 voix contre 117.']] },
  maastricht: { y: 1992, who: () => (S.p.pol.pop || 0) >= 20, t: 'Référendum sur le traité de Maastricht : la France doit dire si elle veut une monnaie unique européenne. Le pays se coupe en deux.', c: [['Faire campagne pour le oui', 'centre', 3, 'Le oui l\'emporte de justesse, avec 51 % des voix. Tu as eu chaud.'], ['Faire campagne pour le non', 'droite', 3, 'Le non perd de justesse. Tu dénonces l\'« Europe des technocrates » pendant les dix années suivantes.']] },
  avril2002: { y: 2002, who: () => (S.p.pol.pop || 0) >= 15, t: '21 avril 2002 : séisme. L\'extrême droite est au second tour de la présidentielle. Des centaines de milliers de lycéens descendent dans la rue.', c: [['Appeler à faire barrage', 'centre', 4, 'Tu appelles à voter contre l\'extrême droite. Le score final est sans appel.'], ['Ne donner aucune consigne', 'droite', -3, 'Tu ne donnes aucune consigne. Les éditorialistes te le reprocheront longtemps.']] },
  tce: { y: 2005, who: () => (S.p.pol.pop || 0) >= 20, t: 'Référendum sur le traité constitutionnel européen. Le texte fait 448 articles. Tout le monde a un avis, personne ne l\'a lu.', c: [['Faire campagne pour le oui', 'centre', -2, 'Le non l\'emporte avec près de 55 %. Ton camp a perdu.'], ['Faire campagne pour le non', 'gauche', 5, 'Le non l\'emporte avec près de 55 %. Tu fêtes ça dans un café, puis tu découvres que le traité reviendra sous un autre nom.']] },
  mariage_tous: { y: 2013, who: () => S.p.pol.off && ['depute', 'senateur'].includes(S.p.pol.off.id), t: 'Le Parlement débat du mariage pour les couples de même sexe. Cent trente-six heures de débats, des manifestations géantes dans les deux camps.', c: [['Voter pour', 'gauche', 3, 'Tu votes pour. La loi est adoptée et les premiers mariages ont lieu en mai.'], ['Voter contre', 'droite', 3, 'Tu votes contre. La loi est adoptée quand même.']] },
  retraites23: { y: 2023, who: () => S.p.pol.off && S.p.pol.off.id === 'depute', t: 'Le gouvernement fait passer la réforme des retraites sans vote, au 49.3. Une motion de censure transpartisane est déposée.', c: [['Voter la censure', 'gauche', 3, 'Tu votes la censure. Elle échoue à neuf voix près. Neuf !'], ['Ne pas la voter', 'centre', 1, 'Tu ne votes pas la censure. Le gouvernement est sauvé à neuf voix près.']] }
};
ev({ id: 'pol_hist', title: 'Un vote historique', keep: 1,
  t: (s, c) => HVOTES[c.k].t,
  c: [0, 1, 2].map(i => [(s, c) => HVOTES[c.k].c[i][0], (s, c) => histVote(c.k, i), (s, c) => !!HVOTES[c.k].c[i]]) });
function histVote(k, i) {
  const p = S.p, pol = POL(), [lab, side, pts, txt, flag] = HVOTES[k].c[i];
  const aligned = !pol.bloc || side === 'centre' || pol.bloc === side || (pol.bloc === 'extreme' && side === 'droite') || (pol.bloc === 'ecolo' && side === 'gauche');
  pol.pop = clamp(pol.pop + (aligned ? pts : Math.round(pts / 2) - 2)); if (!aligned) pol.loy = clamp((pol.loy == null ? 70 : pol.loy) - 10);
  (pol.votes = pol.votes || []).push({ y: yearNow(), k, v: lab.replace(/[«»]/g, '').trim() });
  if (flag) p.flags[flag] = yearNow();
  return [txt, pts >= 8 ? 'big' : 'n'];
}
/* ---------- Les événements de mandat ---------- */
function offCat(id) { const o = OFF_ALL()[id] || {}; return HEADS.includes(id) ? 'head' : MINI.includes(id) ? 'min' : PARL.includes(id) ? 'parl' : o.exec === 'loc' ? 'loc' : ['edile', 'duumvir', 'decurion'].includes(id) ? 'rome' : yearNow() < 1789 && o.el === 'app' ? 'robe' : 'loc'; }
const MANDS = {
  coq: { who: 'loc', y0: 1950, t: 'De nouveaux habitants exigent que tu fasses taire le coq du voisin, qui chante à cinq heures du matin.', c: [['Défendre le coq, patrimoine rural', () => polPop(6, 'Tu prends un arrêté faisant du coq un « élément du patrimoine sonore de la commune ». La presse nationale adore.')], ['Prendre un arrêté anti-coq', () => polPop(-5, 'Tu interdis au coq de chanter avant 8 h. Le coq n\'a pas lu l\'arrêté. Tout le village se moque de toi.')]] },
  rondpoint: { who: 'loc', y0: 1975, t: 'Il faut décorer le nouveau rond-point de l\'entrée de la ville.', c: [['Une sculpture d\'art contemporain', () => polPop(-3, 'Une sculpture en acier rouillé à 200 000 €. Les habitants l\'ont surnommée « le trombone ».')], ['Un vieux tracteur repeint en rouge', () => polPop(5, 'Un tracteur rouge sur le rond-point. Les touristes s\'arrêtent pour faire des photos. Succès total.')], ['Des fleurs, comme tout le monde', () => polPop(1, 'Des géraniums. Personne n\'en parle, c\'est parfait.')]] },
  promoteur: { who: 'loc', y0: 1950, t: 'Un promoteur te glisse une enveloppe épaisse pour obtenir un permis de construire en zone inondable.', c: [['Prendre l\'enveloppe', () => bribe()], ['Refuser et le dénoncer', () => polPop(5, 'Tu le dénonces au procureur. Les journaux locaux te font une haie d\'honneur.')], ['Refuser poliment', () => polPop(0, 'Tu refuses. Il repart avec son enveloppe et te promet de « s\'en souvenir ».')]] },
  crue: { who: 'loc', t: 'Une crue historique noie la moitié de la commune. Les caves sont pleines, les vaches nagent.', c: [['Diriger les secours, bottes aux pieds', () => { fx({ health: -3 }); return polPop(8, 'Tu passes trois nuits sans dormir à sortir les gens de chez eux en barque. On te photographie dans l\'eau jusqu\'à la taille.'); }], ['Gérer la crise depuis ton bureau', () => polPop(-6, 'Tu gères la crise au sec. Les sinistrés ont remarqué tes chaussures propres.')]] },
  fusion: { who: 'loc', y0: 1971, t: 'La préfecture pousse ta commune à fusionner avec sa voisine, qu\'elle déteste depuis la Révolution.', c: [['Accepter la fusion', () => polPop(-6, 'Fusion actée. Les anciens des deux villages ne se parlent toujours pas, mais maintenant c\'est à la même mairie.')], ['Refuser au nom de l\'identité locale', () => polPop(6, 'Tu refuses. Le village organise une fête pour célébrer son indépendance.')]] },
  peage: { who: 'loc', y1: 1789, t: 'Les marchands se plaignent des péages et octrois qui étranglent le commerce de la ville.', c: [['Réduire l\'octroi', () => polPop(5, 'Tu réduis l\'octroi. Les marchands te bénissent, le trésor de la ville pleure.')], ['Augmenter l\'octroi', () => polPop(-5, 'Tu augmentes l\'octroi. On te maudit à chaque porte de la ville.')]] },
  lobby: { who: 'parl', y0: 1900, t: 'Un lobbyiste t\'invite dans un restaurant étoilé pour « échanger » sur un amendement favorable à ses clients.', c: [['Y aller et voter son amendement', () => bribe()], ['Y aller, bien manger, et voter contre', () => { fx({ happy: 5 }); return polPop(2, 'Homard, grand cru, et tu votes contre son amendement. Il ne t\'invitera plus.'); }], ['Décliner', () => polPop(0, 'Tu déclines. Tu manges un sandwich à la buvette.')]] },
  tag: { who: 'parl', y0: 1950, t: 'Ta permanence parlementaire a été taguée cette nuit. Le message est peu flatteur, et plein de fautes.', c: [['Porter plainte', () => polPop(-1, 'Tu portes plainte. L\'enquête n\'aboutira jamais.')], ['Offrir un café aux tagueurs', () => polPop(4, 'Tu proposes un café aux tagueurs. La vidéo de la rencontre fait le buzz.')]] },
  assistant: { who: 'parl', y0: 1975, t: 'Ton assistant parlementaire, mécontent, menace de tout raconter à la presse sur tes notes de frais.', c: [['Augmenter son salaire', () => { fx({ money: -Math.round(15000 * polPay()) }); return polPop(0, 'Tu l\'augmentes. Il se tait. Pour l\'instant.'); }], ['Le licencier', () => { if (chance(.4)) { POL().scand++; return polPop(-6, 'Il raconte tout à un hebdomadaire satirique. Ta photo fait la une.'); } return polPop(0, 'Tu le licencies. Il part en claquant la porte, puis écrit un livre que personne ne lit.'); }], ['Tout avouer avant lui', () => { POL().scand = 0; return polPop(-3, 'Tu publies toi-même tes notes de frais. Les gens découvrent que tu manges beaucoup de sushis.'); }]] },
  duel_dep: { who: 'parl', y0: 1800, y1: 1914, t: 'À la tribune, un député t\'a traité de « girouette » et de « vendu ». L\'honneur exige réparation.', c: [['Lui envoyer tes témoins', () => duel()], ['Répondre par un bon mot', () => polPop(4, 'Tu réponds d\'une phrase si cinglante que la Chambre entière éclate de rire. Il n\'insiste pas.')], ['Encaisser en silence', () => polPop(-3, 'Tu encaisses. On te trouve un peu mou.')]] },
  greve: { who: 'min', y0: 1900, t: 'Les agents de ton ministère sont en grève. Les syndicats réclament ta démission sur des banderoles très créatives.', c: [['Négocier', () => polPop(2, 'Tu négocies toute la nuit. Accord à 4 h du matin, croissants à 5 h.')], ['Tenir bon', () => polPop(-4, 'Tu ne cèdes rien. La grève dure trois semaines. Ton nom est sur toutes les pancartes.')], ['Céder sur tout', () => polPop(3, 'Tu cèdes sur tout. Les grévistes rentrent, Bercy hurle.')]] },
  cour_comptes: { who: 'min', y0: 1807, t: 'La Cour des comptes publie un rapport assassin sur la gestion de ton ministère.', c: [['Contester le rapport', () => polPop(-3, 'Tu contestes. Les magistrats publient un second rapport, encore pire.')], ['Promettre une réforme', () => polPop(1, 'Tu promets une grande réforme. On en reparlera dans dix ans.')]] },
  micro: { who: 'min|head', y0: 1960, t: 'Un micro resté ouvert t\'a enregistré en train de te moquer d\'une région entière. L\'extrait tourne partout.', c: [['Présenter des excuses', () => polPop(-2, 'Tu t\'excuses, tu vas manger une spécialité régionale devant les caméras. Ça passe à moitié.')], ['Assumer, c\'était de l\'humour', () => polPop(chance(.4) ? 3 : -7, 'Tu assumes. La moitié du pays trouve ça drôle, l\'autre moitié pas du tout.')]] },
  sommet: { who: 'head', y0: 1945, t: 'Sommet international : tu poses pour la photo de famille avec les dirigeants du monde entier.', c: [['Jouer des coudes pour être au centre', () => { S.p.fame = clamp((S.p.fame || 0) + 3); return polPop(2, 'Tu es au centre de la photo. Les commentateurs parlent de « leadership ».'); }], ['Négocier un accord historique', () => { if (S.gov) stDelta(S.gov, { stab: 5 }); return polPop(4, 'Accord signé au petit matin. Tu as dormi deux heures, mais tu entres dans l\'Histoire.'); }], ['Faire une sieste pendant la plénière', () => { fx({ happy: 5 }); return polPop(-4, 'Un photographe t\'a surpris endormi pendant le discours d\'un chef d\'État. La photo fait le tour du monde.'); }]] },
  catastrophe: { who: 'head', t: 'Une catastrophe frappe le pays : tempête, inondations, des milliers de sinistrés.', c: [['Te rendre immédiatement sur place', () => polPop(6, 'Tu arrives le jour même, en bottes. Les sinistrés t\'en sauront gré.')], ['Coordonner depuis le palais', () => polPop(-6, 'Tu restes au palais. On te reproche de ne pas être venu.'.replace('venu', G('venu', 'venue')))]] },
  grace: { who: 'head', y0: 1870, t: 'Un condamné demande la grâce présidentielle. L\'opinion est profondément divisée.', c: [['Accorder la grâce', () => polPop(chance(.5) ? 4 : -4, 'Tu accordes la grâce. La moitié du pays applaudit, l\'autre moitié écrit au courrier des lecteurs.')], ['Refuser la grâce', () => polPop(chance(.5) ? 3 : -3, 'Tu refuses. Les avocats parlent d\'une « justice sans cœur ».')]] },
  attentat_chef: { who: 'head', y0: 1800, t: 'Des tireurs embusqués ouvrent le feu sur ta voiture, à un carrefour de banlieue.', c: [['« Accélérez ! »', () => { if (chance(.08)) { die(`${G('abattu', 'abattue')} dans un attentat contre ton cortège.`); return ['…', 'x']; } return polPop(10, 'Ton chauffeur fonce, la voiture est criblée de balles, les pneus crevés. Tu sors sans une égratignure et tu lâches une phrase qui deviendra célèbre.'); }], ['Te jeter au sol', () => polPop(5, 'Tu te jettes au sol, la tête sous le siège. Tu survis. Tes gardes du corps, eux, ne s\'en remettent pas.')]] },
  entartage: { who: 'any', y0: 1985, t: 'À la sortie d\'un meeting, un entarteur t\'écrase une tarte à la crème en plein visage, devant toutes les caméras.', c: [['Lécher la crème en souriant', () => polPop(6, 'Tu lèches la crème et tu dis « un peu trop sucrée ». Les réseaux sociaux t\'adorent.')], ['Porter plainte', () => polPop(-3, 'Tu portes plainte, la crème encore dans les sourcils. Les humoristes se régalent.')]] },
  oeuf: { who: 'any', y0: 1850, t: 'En plein bain de foule, un manifestant te lance un œuf. Il te touche à l\'épaule.', c: [['Continuer comme si de rien n\'était', () => polPop(3, 'Tu continues à serrer des mains avec un jaune d\'œuf sur l\'épaule. Classe absolue.')], ['Interpeller le lanceur', () => polPop(-2, 'Tu engueules le lanceur devant les caméras. Mauvaise idée.')]] },
  jeux: { who: 'rome', t: 'Le peuple réclame des jeux. Les caisses de la cité sont vides.', c: [['Payer les jeux de ta poche', () => { fx({ money: -Math.round(30000 * polPay()) }); return polPop(10, 'Tu offres cent paires de gladiateurs et une chasse aux fauves. Le peuple scande ton nom.'); }], ['Une course de chars au rabais', () => polPop(2, 'Quatre chars, deux chevaux boiteux. Le peuple rit, c\'est déjà ça.')], ['Refuser', () => polPop(-8, 'Pas de jeux. On écrit des insultes sur les murs de ta maison.')]] },
  favorite: { who: 'robe', t: 'Une favorite du roi te demande une place pour son cousin, un incapable notoire.', c: [['Accorder la place', () => polPop(5, 'Tu nommes le cousin. La favorite te sourit, le roi aussi.')], ['Refuser', () => polPop(-5, 'Tu refuses. La favorite ne t\'oubliera pas. Le roi non plus.')]] }
};
function polPop(d, txt) { const pol = POL(); pol.pop = clamp(pol.pop + d); return [txt, d > 4 ? 'g' : d < -3 ? 'b' : 'n']; }
function bribe() { const p = S.p, m = Math.round(rnd(20, 80) * 1000 * polPay()); p.dirty = (p.dirty || 0) + m; POL().scand += 1; if (chance(.2)) { POL().scand += 2; return polPop(-8, `Tu prends ${fmt(m)} en liquide. Trois mois plus tard, un juge d'instruction s'intéresse à toi.`); } return [`Tu prends ${fmt(m)} en liquide. Personne n'a rien vu. Pour l'instant.`, 'n']; }
ev({ id: 'pol_mand', title: 'Dans l\'exercice de tes fonctions', keep: 1,
  init: s => { const pol = s.p.pol, cat = offCat(pol.off.id), y = yearNow(), L = Object.keys(MANDS).filter(k => { const m = MANDS[k]; return (m.who === 'any' || m.who.split('|').includes(cat)) && (m.y0 == null || y >= m.y0) && (m.y1 == null || y <= m.y1); }); return { k: L.length ? pick(L) : 'oeuf' }; },
  t: (s, c) => MANDS[c.k].t,
  c: [0, 1, 2].map(i => [(s, c) => MANDS[c.k].c[i][0], (s, c) => MANDS[c.k].c[i][1](), (s, c) => !!MANDS[c.k].c[i]]) });
/* ---------- Cumul des mandats (avant 2017) ---------- */
const LOCAL_CUMUL = ['maire', 'maire_app', 'conseil_m', 'conseil_d'], NAT_CUMUL = ['depute', 'senateur', 'depute_eu'];
const cumulOK = (oldId, newId) => S.p.country === 'FR' && yearNow() < 2017 && LOCAL_CUMUL.includes(oldId) && NAT_CUMUL.includes(newId) && !S.p.pol.cumul;
ev({ id: 'pol_noncumul', title: 'Le non-cumul', keep: 1, if: s => !!(s.p.pol && s.p.pol.cumul && s.p.pol.off),
  t: s => `La loi sur le non-cumul des mandats entre en vigueur : tu dois choisir entre ${lc1(offName(s.p.pol.off.id))} et ${lc1(offName(s.p.pol.cumul.off.id))}.`,
  c: [
    [s => `Garder ton mandat de ${lc1(offName(s.p.pol.off.id))}`, s => { const n = offName(s.p.pol.cumul.off.id); s.p.pol.cumul = null; s.p.pol.loc = null; return [`Tu lâches ton mandat de ${lc1(n)}. Ton premier adjoint a déjà fait refaire la plaque de son bureau.`, 'n']; }],
    [s => `Garder ton mandat de ${lc1(offName(s.p.pol.cumul.off.id))}`, s => { const pol = s.p.pol, n = offName(pol.off.id), cu = pol.cumul; pol.cumul = null; endOffice(true); pol.off = cu.off; pol.loc = cu.loc; return [`Tu quittes ton mandat de ${lc1(n)} pour te consacrer à ta ville. « Le terrain, c'est la vraie politique », dis-tu.`, 'n']; }]
  ] });
/* ---------- Reconversion ---------- */
ev({ id: 'pol_reconv', title: 'Une seconde vie', keep: 1, if: s => !!(s.p.pol && !s.p.pol.off),
  t: () => 'Tu n\'as plus de mandat, mais ton carnet d\'adresses est plein. Les propositions affluent.',
  c: [
    ['Entrer au conseil d\'administration d\'un grand groupe', s => { const p = s.p, sal = Math.round(rnd(25, 60) * 10000 * polPay()); p.job = { id: 'pantouflage', title: G('Administrateur de grand groupe', 'Administratrice de grand groupe'), salary: sal, perf: 60, yrs: 0, lvl: 0, lvlYrs: 0, cat: 'finance' }; POL().pop = clamp(POL().pop - 4); return [`Tu « pantoufles » : ${fmt(sal)} par an pour quatre réunions et un dîner. Tes anciens électeurs grincent des dents.`, 'g']; }, () => yearNow() >= 1950],
    ['Devenir ambassadeur', s => { if (offOK('ambassadeur')) return ['Le Quai d\'Orsay te répond qu\'il n\'y a pas de poste libre.', 'b']; takeOffice('ambassadeur'); return [`${G('Nommé', 'Nommée')} ${lc1(offName('ambassadeur'))} ${pick(['à Rome', 'à Lisbonne', 'au Vatican', 'à Ottawa', 'à Tokyo', 'à Dakar', 'à Canberra'])}. Résidence avec piscine, chef cuisinier et réceptions à la pyramide de chocolats.`, 'big']; }, () => yearNow() >= 1500],
    ['Donner des conférences', s => { const m = Math.round(rnd(5, 20) * 10000 * polPay()); fx({ money: m }); return [`Une tournée de conférences sur « le leadership » : ${fmt(m)}. Tu racontes trois anecdotes, toujours les mêmes.`, 'g']; }],
    ['Préparer ton grand retour', s => { POL().pop = clamp(POL().pop + 8); return ['Tu publies un livre-programme et tu fais le tour des marchés. On parle de « retour gagnant ».', 'n']; }]
  ] });
/* ---------- Le vote des citoyens ---------- */
function canVote(p = S.p, y = yearNow()) {
  if (p.country === 'FR') { if (y < 1848) return y >= 1815 && p.wealth >= 3 && p.gender === 'M' && p.age >= 30; if (p.gender === 'F' && y < 1945) return false; return p.age >= (y < 1974 ? 21 : 18); }
  const K = POL_CC[p.country]; if (!K || y < K.rep || (K.off || []).some(([a, b]) => y >= a && y <= b)) return false;
  return (p.gender === 'M' || y >= K.fem) && p.age >= (y < 1970 ? 21 : 18);
}
ev({ id: 'vote_citoyen', title: 'Jour de vote', keep: 1,
  init: () => { const L = polParties().sort((a, b) => b.s - a.s).slice(0, 4); return { L: L.map(x => [x.id, x.n, x.s]) }; },
  t: () => { const y = yearNow(); return y < 1914 ? 'Jour d\'élection. À la mairie, tu glisses ton bulletin dans l\'urne sous l\'œil sévère du maire et du curé.' : y < 1990 ? 'Dimanche d\'élection. File d\'attente devant l\'école, isoloir à rideau, et ce bruit unique de l\'enveloppe qui tombe dans l\'urne. « A voté ! »' : 'Dimanche d\'élection. Tu fais la queue derrière une dame qui a oublié sa carte d\'électeur. « A voté ! »'; },
  c: [0, 1, 2, 3].map(i => [(s, c) => `Voter ${c.L[i][1]}`, (s, c) => citizenVote(c, i), (s, c) => !!c.L[i]]).concat([['Voter blanc', () => ['Tu votes blanc. Il n\'est pas compté. Tu le savais, mais ça soulage.', 'n']], ['Aller à la pêche', () => { fx({ happy: 3 }); return ['Tu vas à la pêche. Trois gardons, zéro remords.', 'n']; }]]) });
function citizenVote(c, i) {
  const L = c.L, tot = L.reduce((t, x) => t + x[2], 0), mine = L[i]; let r = R() * tot, w = L[0]; for (const x of L) { r -= x[2]; if (r <= 0) { w = x; break; } }
  S.p.flags.voted = (S.p.flags.voted || 0) + 1;
  const pl = /^(Les|Des) /.test(w[1]) || (/^[^ ]*[sx]( |$)/.test(w[1]) && !/^(Podemos|Vox|Horizons)$/.test(w[1]));
  if (pl) return w[0] === mine[0] ? [`Soirée électorale : ${w[1]} l'emportent ! Tu as l'impression d'avoir gagné personnellement.`, 'g'] : [`Soirée électorale : ${w[1]} l'emportent. Ton camp a perdu. Tu éteins la télé en marmonnant.`, 'n'];
  return w[0] === mine[0] ? [`Soirée électorale : ${w[1]} l'emporte ! Tu as l'impression d'avoir gagné personnellement.`, 'g'] : [`Soirée électorale : ${w[1]} l'emporte. Ton camp a perdu. Tu éteins la télé en marmonnant.`, 'n'];
}
/* ---------- L'année politique détaillée ---------- */
function pol2Year() {
  const p = S.p, y = yearNow(), pol = p.pol, alt = S.alt === p.country;
  if (S.dead || isRoyal()) return;
  /* le citoyen vote */
  if (!(pol && pol.cand && pol.cand.y === y) && canVote() && !p.prison && chance(.3)) {
    const sch = p.country === 'FR' ? (OFF.depute.sched.includes(y) || (OFF.president.sched.includes(y) && y >= 1965)) : y % 4 === 0;
    if (sch && polParties().length >= 2) queue('vote_citoyen');
  }
  if (!pol) return;
  pollYear();
  if (pol.inelig && y >= pol.inelig) { pol.inelig = null; say('Ta peine d\'inéligibilité est terminée. Tu peux de nouveau te présenter.', 'g', 'Politique'); }
  /* les grands votes historiques (France, histoire réelle) */
  if (p.country === 'FR' && !alt) for (const k in HVOTES) { const h = HVOTES[k]; if (h.y === y && !(pol.votes || []).some(v => v.k === k) && !p.flags['hv_' + k] && h.who()) { p.flags['hv_' + k] = 1; queue('pol_hist', { k }); } }
  /* leurs conséquences */
  if (p.country === 'FR' && !alt) {
    if (y >= 1815 && y <= 1816 && p.flags.centJours && pol.off && !p.flags.purge) { p.flags.purge = 1; const n = offName(pol.off.id); endOffice(true); say(`Seconde Restauration : les fonctionnaires qui ont rallié Napoléon pendant les Cent-Jours sont épurés. Tu perds ta fonction de ${lc1(n)}.`, 'b', 'Politique'); }
    if (y >= 1816 && y < 1830 && p.flags.regicide && p.flags.centJours && !p.flags.exil1816 && p.country === 'FR') { p.flags.exil1816 = 1; if (pol.off) endOffice(true); if (reachable('BE')) { exileTo('BE'); p.city = 'Bruxelles'; } say('Loi du 12 janvier 1816 : les régicides qui ont rallié Napoléon pendant les Cent-Jours sont bannis à vie. Tu pars pour Bruxelles, où d\'autres conventionnels t\'attendent au café.', 'b', 'Exil'); }
    if (y >= 1852 && y < 1859 && p.flags.proscrit && !p.flags.exil1851 && p.country === 'FR') { p.flags.exil1851 = 1; if (pol.off) endOffice(true); if (reachable('BE')) { exileTo('BE'); p.city = 'Bruxelles'; } say('Tu es proscrit par le nouveau régime. Exil en Belgique, puis peut-être à Jersey : tu écris des pamphlets contre « Napoléon le Petit ».'.replace('proscrit', G('proscrit', 'proscrite')), 'b', 'Exil'); }
    if (y >= 1859 && p.flags.exil1851 && !p.flags.amn1859 && p.country !== 'FR') { p.flags.amn1859 = 1; say('Amnistie de 1859 : les proscrits peuvent rentrer en France. Certains refusent par principe, et restent sur leur rocher.', 'n', 'Politique'); }
    if (y >= 1906 && p.flags.dreyfusard && !p.flags.dreyf2) { p.flags.dreyf2 = 1; pol.pop = clamp(pol.pop + 8); say('1906 : le capitaine Dreyfus est réhabilité. Tu avais raison, et tout le monde se souvient de quel côté tu étais.', 'g', 'Politique'); }
    if (y >= 1906 && p.flags.antidreyfusard && !p.flags.dreyf2) { p.flags.dreyf2 = 1; pol.pop = clamp(pol.pop - 5); say('1906 : Dreyfus est réhabilité. Tu fais semblant de ne pas avoir lu les journaux.', 'b', 'Politique'); }
    if (y >= 1945 && p.flags.pp_oui && !p.flags.pp45) { p.flags.pp45 = 1; if (p.flags.resistant) say('Le jury d\'honneur te relève de ton vote de 1940 : tes actes de résistance comptent plus que ton bulletin.', 'g', 'Politique'); else { pol.inelig = 1953; if (pol.off) endOffice(true); say('Ordonnance de 1944 : les parlementaires qui ont voté les pleins pouvoirs à Pétain sont frappés d\'inéligibilité. Ta carrière est suspendue.', 'b', 'Politique'); } }
    if (y >= 1945 && p.flags.pp_non && !p.flags.pp45) { p.flags.pp45 = 1; pol.pop = clamp(pol.pop + 20); p.fame = clamp((p.fame || 0) + 10); say('À la Libération, tu fais partie des « 80 » qui ont dit non à Pétain. On te salue dans la rue.', 'big', 'Politique'); }
    if (y === 1920 && ['sfio2', 'sfio'].includes(pol.party) && !p.flags.tours) { p.flags.tours = 1; queue('pol_tours'); }
    if (y >= 2017 && pol.cumul && pol.off && !p.flags.noncumul) { p.flags.noncumul = 1; queue('pol_noncumul'); }
  }
  /* le mandat local cumulé suit son propre calendrier */
  if (pol.cumul && pol.cumul.off.until && y >= pol.cumul.off.until) { const cu = pol.cumul, n = offName(cu.off.id); if (chance(.65)) { cu.off.until = electYears(cu.off.id) ? nextElection(cu.off.id, y + 1) : y + 6; say(`Tu es ${G('réélu', 'réélue')} ${lc1(n)}, en même temps que ton autre mandat. Le cumul, c'est du sport.`, 'g', 'Politique'); } else { pol.cumul = null; pol.loc = null; say(`Tu perds ton mandat de ${lc1(n)} : les électeurs trouvaient que tu n'étais jamais là.`, 'b', 'Politique'); } }
  /* la vie du mandat */
  if (pol.off && !p.prison && chance(.3)) queue('pol_mand');
  if ((pol.prk || 0) >= 2 && chance(.1) && pol.party && pol.party !== 'perso') queue('pol_congres');
  if (!pol.off && pol.maxL >= 5 && p.age >= 40 && !p.job && chance(.15)) queue('pol_reconv');
}
ev({ id: 'pol_tours', title: 'Le congrès de Tours', keep: 1,
  t: () => 'Décembre 1920, congrès de Tours : la majorité de la SFIO veut adhérer à l\'Internationale communiste de Moscou. La minorité refuse et veut « garder la vieille maison ». Le parti se coupe en deux.',
  c: [
    ['Suivre la majorité vers le communisme', s => { const pt = polParties().find(x => x.id === 'pcf0'); if (pt) Object.assign(s.p.pol, { party: pt.id, partyN: pt.n, bloc: pt.b }); return ['Tu rejoins la Section française de l\'Internationale communiste. Tu as désormais un portrait de Lénine au-dessus de ton lit.', 'n']; }],
    ['Garder la vieille maison', s => ['Tu restes à la SFIO, minoritaire mais fidèle. Le journal du parti, lui, part avec les communistes.', 'n']]
  ] });
ev({ id: 'pol_congres', title: 'Le congrès du parti', keep: 1, if: s => !!(s.p.pol && s.p.pol.party),
  t: s => `Congrès de ${s.p.pol.partyN} dans une salle des fêtes de province. Trois motions s'affrontent, la nuit sera longue, la synthèse improbable.`,
  c: [
    ['Soutenir la motion majoritaire', s => { const pol = s.p.pol; pol.loy = clamp((pol.loy == null ? 70 : pol.loy) + 10); return ['Tu votes avec la direction. On te remercie d\'un clin d\'œil et d\'une place au premier rang.', 'g']; }],
    ['Tenter la synthèse à 4 h du matin', s => { if (chance(.5)) { s.p.pol.prk = Math.min(4, (s.p.pol.prk || 0) + 1); return polPop(5, 'Synthèse arrachée au petit matin, sur une nappe en papier. Tu en sors grandi.'.replace('grandi', G('grandi', 'grandie'))); } return polPop(-2, 'Ta synthèse ne satisfait personne. Tout le monde rentre fâché.'); }],
    ['Claquer la porte', s => { const pol = s.p.pol, n = pol.partyN; Object.assign(pol, { party: null, partyN: null, bloc: null, prk: 0 }); return polPop(-3, `Tu quittes ${n} en direct devant les caméras. « Ce n'est plus mon parti. »`); }]
  ] });
/* ---------- Activité « Pouvoir » : les sous-menus détaillés ---------- */
function pol2Menus() {
  const pol = POL(), L = [], off = pol.off;
  if (off && PARL.includes(off.id)) L.push({ n: 'Au Parlement', d: `Lois : ${pol.lois || 0} · interventions : ${pol.disc || 0}`, ic: 'gavel', c: '#f6c343', menu: () => parlActions() });
  if (off && ['ministre', 'g_ministre', 'secr_etat'].includes(off.id)) L.push({ n: off.port ? `Ton ministère (${off.port})` : 'Ton ministère', d: 'Lois, terrain, réformes', ic: 'briefcase', c: '#f6c343', menu: () => minActions() });
  const pa = partyActions(); if (pa.length) L.push({ n: pol.party ? `Dans ton parti : ${prkName()}` : 'Ton propre parti', d: pol.party ? shortParty(pol.partyN) : 'Fonder un mouvement', ic: 'users', menu: () => partyActions() });
  return L;
}
