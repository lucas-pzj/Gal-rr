/* ===== GALÈRE v3 — sport (2/2) : le moteur des carrières ===== */
const spStageName = { amateur: 'Amateur', formation: 'En formation', pro: 'Pro', free: 'Sans contrat', ret: 'Retraité' };
/* Profil physique attendu par poste/spécialité : 0 = très technique, 1 = très physique.
   Choisir (ou garder) une spécialité qui colle à son gabarit donne un vrai bonus à l'entraînement et en match.
   Vaut pour tous les sports qui ont une notion de spécialité : postes (collectifs), rôles (cyclisme),
   profils (arène), disciplines (athlétisme) et catégories de poids (combat, via wcTarget ci-dessous). */
const POS_PHYS = {
  foot: { 'Gardien': .5, 'Défenseur central': .8, 'Latéral': .6, 'Milieu défensif': .7, 'Milieu offensif': .3, 'Ailier': .4, 'Avant-centre': .55 },
  basket: { 'Meneur': .25, 'Arrière': .4, 'Ailier': .5, 'Ailier fort': .7, 'Pivot': .85 },
  rugby: { 'Pilier': .9, 'Talonneur': .85, 'Deuxième ligne': .85, 'Troisième ligne': .7, 'Demi de mêlée': .35, 'Demi d\'ouverture': .3, 'Centre': .55, 'Ailier': .4, 'Arrière': .45 },
  hand: { 'Gardien': .5, 'Ailier': .4, 'Arrière': .6, 'Demi-centre': .3, 'Pivot': .85 },
  velo: { 'Sprinteur': .85, 'Puncheur': .65, 'Rouleur': .5, 'Grimpeur': .3 },
  glad: { 'mirmillon': .75, 'hoplomaque': .8, 'secutor': .7, 'thrace': .45, 'rétiaire': .3 },
  athle: { 'Sprinteur': .9, 'Sprinteur long': .8, 'Demi-fondeur': .6, 'Marathonien': .3, 'Sauteur': .75, 'Lanceur': .55 }
};
/* Mot et genre pour désigner la spécialité selon le type de sport (texte des événements/actions) */
const SPEC_WORD = { combat: ['catégorie', 'f'], cycling: ['rôle', 'm'], arena: ['profil', 'm'], athletics: ['discipline', 'f'] };
function specWord(id) { return SPEC_WORD[SP[id].kind] || ['poste', 'm']; }
/* Liste des spécialités possibles pour un sport donné, ou null s'il n'en a pas */
function specOptions(id, y = yearNow(), g = S.p.gender) {
  const D = SP[id]; if (!D) return null;
  if (D.kind === 'team' && D.pos) return typeof D.pos === 'function' ? D.pos(y) : D.pos;
  if (D.kind === 'cycling' && D.roles) return D.roles;
  if (D.kind === 'arena' && D.types) return D.types;
  if (D.kind === 'combat') return g === 'F' ? WC_F : WC_M;
  if (D.kind === 'athletics') return ATHLE.map(a => a.spec);
  return null;
}
/* Cible physique (0-1) d'une catégorie de poids, la plus légère étant la plus exigeante en ath, par interpolation sur la liste */
function wcTarget(wc, g) {
  const L = g === 'F' ? WC_F : WC_M, i = L.indexOf(wc); if (i < 0) return .6;
  return .85 - (i / (L.length - 1)) * .5;
}
/* Adéquation spécialité/gabarit, de -3 (contre-emploi) à +8 (idéal pour son physique) */
function posFit(sp) {
  if (!sp) return 0;
  const D = SP[sp.id]; if (!D) return 0;
  let need;
  if (D.kind === 'combat' && sp.wc) need = wcTarget(sp.wc, S.p.gender) * 100;
  else { const tbl = POS_PHYS[sp.id]; if (!sp.pos || !tbl || tbl[sp.pos] == null) return 0; need = tbl[sp.pos] * 100; }
  return Math.max(-3, Math.min(8, 8 - Math.abs(S.p.ath - need) / 10));
}
/* Un sport est-il pratiquable ? Époque, pays (sports régionaux), sexe (et date d'ouverture aux femmes), fortune. */
function spAllowed(id, y, g, cc, w) {
  const D = SP[id]; if (!D) return false;
  if (y < D.from || (D.to != null && y > D.to)) return false;
  if (cc && D.cc && !D.cc.includes(cc)) return false;
  if (g) {
    if (D.sex === 'F' && g !== 'F') return false;
    if (D.sex === 'M' && g === 'F' && !(id === 'glad' && y < 200) && !(D.fFrom != null && y >= D.fFrom)) return false;
    if (g === 'F' && D.fpro && y < D.fpro) return false;
  }
  if (w != null) { const need = typeof D.wealth === 'function' ? D.wealth(y) : D.wealth; if (need && w < need) return false; }
  return true;
}
function sportOpen(id, y = yearNow()) {
  const p = S && S.p; if (!p) return spAllowed(id, y);
  const mine = !!(p.sport && p.sport.id === id);
  return spAllowed(id, y, p.gender, mine ? null : p.country, mine ? null : p.wealth);
}
function stageLabel(sp) {
  const D = SP[sp.id], k = D.kind, G2 = S.p.gender === 'F';
  if (sp.stage === 'ret') return G2 ? 'Retraitée' : 'Retraité';
  if (k === 'arena') return sp.stage === 'formation' ? 'Recrue au ludus' : sp.stage === 'pro' ? `Gladiateur ${sp.pos || ''}`.trim() : 'Hors de l\'arène';
  if (k === 'chariot') return sp.stage === 'pro' ? `Aurige pour ${sp.club}` : 'Apprenti aurige';
  if (k === 'joust') return sp.stage === 'pro' ? (sp.rp >= 70 ? 'Champion des lices' : 'Chevalier de tournoi') : 'Écuyer';
  if (k === 'olympic') return sp.pal.some(x => /Olympi/.test(x)) ? 'Olympionique' : 'Athlète de la cité';
  if (k === 'tennis' && sp.stage === 'pro') return `Pro · ${sp.rank}e mondial${G2 ? ' (WTA)' : ' (ATP)'}`;
  if (k === 'combat' && sp.stage === 'pro') return `Pro · ${combatTier(sp)}`;
  if (k === 'motor') return sp.stage === 'pro' ? 'Pilote de F1' : MOTOR[sp.lvl || 0].n(yearNow());
  if (k === 'athletics' && sp.stage !== 'amateur') return ATHLE_TIERS[sp.lvl || 0] ? nm(ATHLE_TIERS[sp.lvl || 0].n) : 'Élite';
  if (k === 'folk') return folkRank(sp);
  return spStageName[sp.stage] || sp.stage;
}
const nm = (n, y = yearNow()) => typeof n === 'function' ? n(y) : n;
function tiersFor(id, g = S.p.gender, y = yearNow()) {
  const D = SP[id]; if (!D.tiers) return [];
  return (D.tiers[g] || D.tiers.M).filter(t => y >= t.from && y <= t.to);
}
function tierOf(sp) { if (!sp.con || sp.con.lvl == null || sp.con.lvl < 0) return null; return tiersFor(sp.id).find(t => t.lvl === sp.con.lvl) || null; }
function tierName(sp) {
  const D = SP[sp.id], k = D.kind;
  if (sp.con && sp.con.abroad && sp.con.comp) return sp.con.comp;
  if (k === 'team') { const t = tierOf(sp); return t ? nm(t.n) : (sp.stage === 'formation' ? 'Équipe réserve' : ''); }
  if (k === 'cycling') { const L = S.p.gender === 'F' ? VELO_TIERS_F : VELO_TIERS; return nm(L[sp.lvl || 0].n); }
  if (k === 'motor') return MOTOR[sp.lvl || 0].n(yearNow());
  if (k === 'athletics') return nm(ATHLE_TIERS[sp.lvl || 0].n);
  if (k === 'combat') return combatTier(sp);
  if (k === 'folk') return folkRank(sp);
  return '';
}
const tierComp = sp => tierName(sp);
function ensurePot(id) {
  const p = S.p; p.pot = p.pot || {};
  if (p.pot[id] == null) p.pot[id] = clamp(p.ath * .45 + rnd(15, 45) + (p.gift === id ? 28 : 0) + (hid('disc') - 50) / 8, 15, 100);
  return p.pot[id];
}
function newSport(id, stage = 'amateur') {
  const p = S.p, D = SP[id];
  p.sport = { id, stage, club: null, pos: null, con: null, spons: 0, form: 65, inj: 0, ban: 0, pal: [], rec: { w: 0, l: 0, ko: 0 }, rank: null, best: null, caps: 0, offers: [], yrs: 0, lvl: 0, rp: 0, cte: 0, aca: null, agent: false, coach: false, dope: 0, stats: { tot: 0, wins: 0 }, disc: null, sl: 0 };
  const sp = p.sport;
  if (D.pos) { const P = typeof D.pos === 'function' ? D.pos(yearNow()) : D.pos; sp.pos = P && P.length ? pick(P) : null; }
  if (D.kind === 'cycling') sp.pos = pick(D.roles);
  if (D.kind === 'arena') sp.pos = pick(D.types);
  if (D.kind === 'athletics') { const d = pick(ATHLE); sp.disc = d.id; sp.pos = d.spec; }
  if (D.kind === 'combat') { sp.wc = combatWeight(); sp.pos = sp.wc; }
  ensurePot(id);
  if (!p.skills[id]) p.skills[id] = rnd(5, 15);
  return sp;
}
function migrateSport(o) {
  const map = { foot: 'foot', basket: 'basket', boxe: 'boxe', mma: 'mma', tennis: 'tennis' };
  const id = map[o.id] || 'foot';
  const sp = { id, stage: o.lvl >= 1 ? 'pro' : 'amateur', club: o.club || null, pos: null, con: null, spons: o.spons || 0, form: 65, inj: o.inj || 0, ban: 0, pal: [], rec: { w: o.w || 0, l: o.l || 0, ko: o.ko || 0 }, rank: null, best: null, caps: 0, offers: [], yrs: o.yrs || 0, lvl: 0, rp: 0, cte: 0, aca: null, agent: false, coach: false, dope: 0, stats: { tot: o.tot || 0, wins: 0 }, disc: null, sl: 0 };
  if (SP[id].pos) sp.pos = pick(SP[id].pos);
  if (sp.stage === 'pro' && SP[id].kind === 'team') sp.con = { club: o.club || 'un club', lvl: Math.max(0, Math.min(3, (o.lvl || 1) - 1)), sal: o.sal || 30000, y: 2 };
  if (SP[id].kind === 'tennis' && sp.stage === 'pro') sp.rank = 300;
  if (SP[id].kind === 'combat') { sp.wc = 'Poids moyens'; sp.rp = (o.lvl || 0) * 15; }
  return sp;
}
function trainGain(id, mult = 1) {
  const p = S.p, pot = ensurePot(id), sk = p.skills[id] || 0;
  const fit = p.sport && p.sport.id === id ? posFit(p.sport) : 0;
  let g = rnd(2, 6) * (0.5 + p.ath / 100) * (0.75 + hid('disc') / 200) * mult * (1 + fit / 20);
  if (sk >= pot) g = chance(.3) ? 1 : 0; else if (sk > pot - 8) g = Math.min(g, 2);
  p.skills[id] = clamp(sk + Math.round(g)); return Math.round(g);
}

/* ---------- S'inscrire, s'entraîner, faire des essais ---------- */
function trainSport(id) {
  const p = S.p, D = SP[id], y = yearNow();
  if (lim('club' + id, 3)) return ['Ton entraîneur t\'a dit de rentrer chez toi.', 'x'];
  const wNeed = typeof D.wealth === 'function' ? D.wealth(y) : D.wealth;
  if (wNeed && p.wealth < wNeed && !(p.sport && p.sport.id === id)) return [D.poor || 'Les joutes, c\'est pour les nobles. Ton père est meunier.', 'x'];
  const cost = ANCIENT[D.kind] || y < 1900 ? 0 : Math.round(40 * C().cost * (D.fee != null ? D.fee : D.kind === 'motor' ? 25 : D.kind === 'tennis' ? 3 : 1));
  if (cost) { const e = pay(cost, D.kind === 'motor' ? `Une journée de karting coûte ${fmt(cost)}. Tes parents ont dit non.` : D.fee >= 5 ? `Une séance coûte ${fmt(cost)}. Tes parents ont dit non.` : null); if (e) return [e, 'x']; }
  const sp = p.sport;
  if (!sp || sp.stage === 'ret' || (sp.id !== id && sp.stage === 'amateur' && p.age < 25)) {
    const was = sp && sp.stage !== 'ret' && sp.id !== id ? SP[sp.id].n : null;
    const n = newSport(id, 'amateur');
    n.club = D.kind === 'folk' ? fv(D.club, y) : ANCIENT[D.kind] ? (D.kind === 'arena' ? pick(D.ludi) : D.kind === 'chariot' ? 'l\'écurie du quartier' : D.kind === 'joust' ? 'la cour du château' : 'le gymnase de la cité') : D.kind === 'combat' ? pick(D.gyms) : D.kind === 'motor' ? 'le circuit de karting du coin' : D.clubs0 ? pick(D.clubs0) : localClub(id);
    trainGain(id); fx({ health: rnd(1, 3), happy: rnd(2, 4) });
    const specs = specOptions(id, y); if (specs && specs.length) queue('choose_pos', { sportId: id, positions: specs, word: specWord(id), change: false });
    return [`${was ? `Tu laisses tomber : ${was.toLowerCase()}. ` : ''}${clubJoinLine(id, n.club)}`, 'g'];
  }
  const g = trainGain(id, sp.id === id ? 1 : .7); fx({ health: rnd(1, 3), happy: rnd(1, 3) }); if (sp.id === id) sp.form = clamp(sp.form + rnd(2, 6) + Math.round(posFit(sp) / 3));
  return [`Entraînement (${D.n.toLowerCase()}), niveau +${g}. ${trainLine(D.kind, id)}`, 'g'];
}
function localClub(id) {
  const c = S.p.city, y = yearNow();
  const pre = { foot: ['US', 'AS', 'FC', 'Stade', 'Olympique'], basket: ['BC', 'ES', 'Union'], rugby: ['RC', 'US', 'Stade'], hand: ['HBC', 'Handball Club de', 'AS'], tennis: ['Tennis Club de', 'TC'], velo: ['Vélo Club de', 'UC', 'Cyclo-Club de'], athle: ['Athlétic Club de', 'EA', 'Stade athlétique de'] }[id] || ['Club de'];
  const p0 = pick(pre), c0 = c.replace(/^(le|la|les|l') ?/i, ''); return /de$/.test(p0) ? `${p0.slice(0, -3)} ${deArt(c)}` : `${p0} ${/^(le|la|les) /i.test(c) ? cap1(c0) : c}${y < 1950 && id === 'foot' ? ' (patronage)' : ''}`;
}
function clubJoinLine(id, club) {
  const D = SP[id];
  if (D.join) return fv(D.join);
  return { arena: `Tu t'entraînes au ${club} avec des glaives en bois. Le lanista t'observe en mâchant une olive.`, chariot: 'Tu nettoies les chevaux et tu apprends à tenir les rênes d\'un bige. Tu tombes. Souvent.', joust: 'Tu deviens écuyer : tu portes la lance de ton maître et tu cires ses bottes. Un jour, ce sera toi.', olympic: 'Tu t\'entraînes nu au gymnase, comme le veut la tradition. Il fait froid.' }[D.kind]
    || `Inscription au ${D.n.toLowerCase()} : ${club}. ${pick(['Le coach t\'a regardé·e de haut en bas, puis a soupiré.', 'Tu as reçu un maillot trop grand.', 'Tu commences tout en bas, avec les plots.'])}`;
}
const trainLine = (k, id) => (id && SP[id] && SP[id].train) ? pick(fv(SP[id].train)) : pick({ team: ['Le coach a crié ton nom. Dans le bon sens.', 'Tu as fini à quatre pattes.', 'Toros, conditions physiques, frappes : ta séance de la semaine.'], tennis: ['Mille revers croisés. Ton coude grince.', 'Ton coach a lancé 400 balles. Tu en as renvoyé 12.'], combat: ['Dix rounds de sparring. Tu vois des étoiles.', 'Corde à sauter, sac, pattes d\'ours : ton cardio te remercie.'], motor: ['Tu as grappillé trois dixièmes dans le virage du fond.', 'Simulateur, kart, préparation physique : tu ne sens plus ta nuque.'], cycling: ['Sortie de 180 km avec 3 000 m de dénivelé. Tu manges une barre de céréales en pleurant.', 'Fractionné dans la côte du coin. Les mamies te dépassent en voiture.'], athletics: ['Séance de piste : tu as vomi derrière le sautoir.', 'Fractionné, gainage, technique : ton coach a presque souri.'], arena: ['Tu frappes le pieu de bois pendant des heures.', 'Le doctor t\'a appris à tomber. Ça servira.'], chariot: ['Tour de piste sans chute. Un exploit.', 'Tu as parlé à tes chevaux. Ils t\'ont ignoré·e.'], joust: ['Tu as frappé la quintaine sans tomber.', 'Tu as porté l\'armure toute la journée. Tu sens le fer rouillé.'], olympic: ['Course en armes sous le soleil. Tu sens l\'huile d\'olive.', 'Lutte dans le sable : tu en as partout.'] }[k] || ['Bonne séance.']);
function tryoutSport(id) {
  const p = S.p, D = SP[id];
  if (lim('tryout', 1)) return ['Une seule session d\'essais par saison.', 'x'];
  if (yearNow() < D.proFrom) return ['Le sport n\'est pas encore professionnel à ton époque. On joue pour l\'honneur.', 'x'];
  const sp = p.sport && p.sport.id === id ? p.sport : null;
  const perf = (p.skills[id] || 0) + rnd(-8, 8) + luck() * 8;
  const offers = makeOffers(id, perf, { tryout: true });
  if (!offers.length) { fx({ happy: -6 }); return [`Essais ratés. ${pick(['Le recruteur a regardé son téléphone tout du long.', 'Tu as glissé sur le premier ballon. Le reste a suivi.', 'On t\'a dit « on te rappellera ». Personne ne rappelle.'])}`, 'b']; }
  if (!sp) { newSport(id, 'free'); p.sport.club = null; const specs = specOptions(id); if (specs && specs.length) queue('choose_pos', { sportId: id, positions: specs, word: specWord(id), change: false }); }
  p.sport.offers = offers; queue('sp_offers', { why: 'Après tes essais' });
  return ['Les essais se sont bien passés : un ou plusieurs clubs veulent te parler.', 'q'];
}

/* ---------- Offres et contrats ---------- */
function salFor(t, perf, y = yearNow(), id) {
  const S0 = t.salOld && y < 2026 ? t.salOld : t.sal, [mn, md, mx] = S0, r = (perf - t.need) / 12;
  let v = md * Math.exp(r * .9) * (.85 + R() * .3);
  v = Math.max(mn, Math.min(mx, v)) * sportPay(y);
  if (id && y < SP[id].proFrom) v = Math.min(v, rnd(800, 4000));
  if (S.p.sport && S.p.sport.agent) v *= 1.12;
  return Math.max(0, Math.round(v / 100) * 100);
}
function makeOffers(id, perf, o = {}) {
  const D = SP[id], y = yearNow(), p = S.p, sp = p.sport && p.sport.id === id ? p.sport : null, cur = sp && sp.con ? sp.con.club : null;
  const out = [];
  if (D.kind === 'team') {
    const T0 = tiersFor(id); if (!T0.length) return out;
    let best = -1; T0.forEach((t, i) => { if (perf >= t.need - 6) best = i; });
    if (best < 0) return out;
    const n = o.tryout ? 1 : rnd(1, 3);
    for (let i = 0; i < n; i++) {
      const ti = Math.max(0, best - (i && chance(.5) ? 1 : 0)), t = T0[ti];
      let cl = t.clubs(y).filter(c => c !== cur && !out.some(x => x.club === c));
      if (sp && sp.targetLeague) { const tgt = LEAGUES_TOP5.find(L => L.id === sp.targetLeague); if (tgt) { const cl2 = cl.filter(c => tgt.clubs.includes(c)); if (cl2.length && chance(.7)) cl = cl2; } }
      if (!cl.length) continue;
      const club = pick(cl), yrs = p.age < 24 ? rnd(2, 5) : p.age < 30 ? rnd(1, 4) : rnd(1, 2);
      out.push({ club, lvl: t.lvl, comp: nm(t.n), sal: salFor(t, perf, y, id), y: yrs, fee: sp && sp.con && sp.con.y > 0 ? Math.round(salFor(t, perf, y, id) * rnd(2, 8) / 1000) * 1000 : 0 });
    }
  } else if (D.kind === 'cycling') {
    const L = p.gender === 'F' ? VELO_TIERS_F : VELO_TIERS, teams = p.gender === 'F' ? VELO_TEAMS_F : byYear(VELO_TEAMS, y);
    let best = -1; L.forEach((t, i) => { if (i >= 1 && perf >= t.need - 6) best = i; });
    if (best < 1) return out;
    const n = o.tryout ? 1 : rnd(1, 2);
    for (let i = 0; i < n; i++) {
      const ti = Math.max(1, best - (i && chance(.5) ? 1 : 0)), t = L[ti];
      const pool = teams.filter(([nm0, l]) => (ti >= 3 ? l === 2 : ti === 2 ? l <= 2 : true) && nm0 !== cur).map(x => x[0]);
      const club = ti === 1 ? pick(['Équipe continentale ' + pick(['Bretagne', 'Saint-Michel', 'Nice Métropole', 'Philippe Wagner', 'Pays de la Loire']), 'Équipe continentale de développement']) : pick(pool.length ? pool : teams.map(x => x[0]));
      if (out.some(x => x.club === club)) continue;
      out.push({ club, lvl: ti, comp: nm(t.n), sal: salFor(t, perf, y, id), y: rnd(1, 3), fee: 0 });
    }
  } else if (D.kind === 'folk' && D.pro) {
    const P = D.pro; if (y < P.from || perf < P.need - 6) return out;
    const pool = shuffle(fv(P.who, y).filter(c => c !== cur)), n = o.tryout ? 1 : rnd(1, Math.min(3, pool.length));
    for (let i = 0; i < n && i < pool.length; i++) {
      out.push({ club: pool[i], lvl: 0, comp: gx(fv(P.comp, y)), sal: folkSal(D, perf, sp), y: D.noExpire ? 99 : rnd(1, 3), fee: 0, lab: fv(P.lab, y), zero: P.zero });
    }
  }
  return out;
}
/* Salaire d'un sport d'époque : médiane du métier, modulée par le niveau, bornée, puis convertie à l'époque et au pays */
function folkSal(D, perf, sp, y = yearNow()) {
  if (D.rankSal) return Math.round(D.rankSal[sp ? folkRankIdx(sp) : 0] * folkPay(y) / 100) * 100;
  const [mn, md, mx] = D.pro.sal, r = (perf - D.pro.need) / 12;
  const v = Math.max(mn, Math.min(mx, md * Math.exp(r * .9) * (.85 + R() * .3))) * folkPay(y) * (sp && sp.agent ? 1.12 : 1);
  return Math.round(v / 100) * 100;
}
function signOffer(o) {
  const p = S.p, sp = p.sport, D = SP[sp.id], wasClub = sp.con && sp.con.club;
  sp.con = { club: o.club, lvl: o.lvl, sal: o.sal, y: o.y }; sp.club = o.club; sp.stage = 'pro'; sp.offers = [];
  if (wasClub !== o.club) sp.rivalClub = null;
  if (D.kind === 'cycling') sp.lvl = o.lvl;
  if (p.job && !p.retired) { say(`Tu quittes ton poste de ${p.job.title} pour te consacrer au sport.`, 'n', 'Taf'); p.job = null; }
  if (p.school && p.school.stage === 'sup' && o.sal > 30000) { say('Tu mets tes études entre parenthèses. Tes parents serrent les dents.', 'n', 'Études'); p.school = null; }
  fx({ happy: 12 });
  const fee = o.fee ? ` Montant du transfert : ${fmt(o.fee * sportPay())}.` : '', y = yearNow();
  const deal = y < 1700 ? 'Accord scellé' : D.kind === 'folk' && y < 1900 ? 'Engagement conclu' : 'Contrat signé';
  const pay0 = o.sal ? `${fmt(o.sal)} par an` : (o.zero || 'pas un sou');
  const dur0 = o.y >= 50 ? 'sans limite de durée' : `pendant ${ans(o.y)}`;
  const bye = wasClub && wasClub !== o.club ? (y < 1880 ? ` Tes anciens protecteurs, ${wasClub}, te maudissent sur trois générations.` : ` Tes anciens supporters ${deArt(wasClub)} brûlent ton maillot.`) : '';
  if (D.kind === 'team' && wasClub !== o.club) {
    const reloc = clubRelocate(o.club);
    if (reloc) say(reloc[0], reloc[1] === 'big' ? 'n' : reloc[1], 'Déménagement');
  }
  return [`${deal} avec ${o.club} (${o.comp}) : ${pay0}, ${dur0}.${fee}${bye}`, 'big'];
}

/* ---------- La saison, sport par sport ---------- */
function perfOf(sp) {
  const p = S.p, D = SP[sp.id], sk = p.skills[sp.id] || 0, [a0, a1] = D.peak;
  const ageAdj = p.age < a0 ? -(a0 - p.age) * .8 : p.age > a1 ? -(p.age - a1) * 1.6 : 0;
  return sk + (sp.form - 60) / 6 + ageAdj + luck() * 8 + rnd(-7, 7) - (sp.inj ? 8 : 0) + (sp.dope ? 7 : 0) + posFit(sp);
}
function sportGrow(sp) {
  const p = S.p, D = SP[sp.id], pot = ensurePot(sp.id), sk = p.skills[sp.id] || 0, a = p.age;
  const train = { formation: 4, pro: 2, amateur: 1 }[sp.stage] || 0;
  let g;
  if (a < D.peak[0]) g = rnd(1, 3) + train + (hid('disc') - 50) / 25;
  else if (a <= D.peak[1]) g = rnd(-1, 2) + (train > 1 ? 1 : 0);
  else g = -rnd(1, 4) - (a - D.peak[1]) / 3 + (hid('genes') - 50) / 40;
  if (sp.light && g > 0) g *= .5;
  if (sk >= pot && g > 0) g = Math.min(g, rnd(0, 1));
  p.skills[sp.id] = clamp(sk + Math.round(g));
}
function injuryRoll(sp) {
  const p = S.p, D = SP[sp.id], k = D.kind;
  const L = fv(D.inj) || INJ[sp.id === 'rugby' ? 'rugby' : sp.id === 'basket' ? 'basket' : k === 'team' ? 'team' : k] || INJ.team;
  const pr = (sp.stage === 'pro' ? .3 : .12) + (p.st.health < 50 ? .1 : 0) + (p.age > D.peak[1] ? .06 : 0) - luck() * .15 - (hid('genes') - 50) / 400 - (sp.mental ? .05 : 0) - (sp.light ? .08 : 0);
  if (!sp.inj && chance(pr)) { const [n, a, b] = pick(L), m = rnd(a, b), y = Math.max(1, Math.round(m / 12)); sp.inj = y; fx({ health: -Math.min(20, 3 + m * 1.5) }); say(`Blessure : ${n}. ${ans(y)} d'arrêt.`, 'b', D.n); if (/commotion/.test(n)) sp.cte = (sp.cte || 0) + 1; }
}
function sportMonth() {
  const p = S.p, sp = p.sport; if (!sp) return;
  if (p.month !== 1) return;
  if (sp.inj > 0 && --sp.inj === 0) say('Blessure guérie. Tu peux retourner te faire mal.', 'g', SP[sp.id].n);
  if (sp.ban > 0 && --sp.ban === 0) say('Fin de ta suspension. Tu as le droit de rejouer.', 'g', SP[sp.id].n);
}
function sportIncome() {
  const p = S.p, sp = p.sport; if (!sp || p.prison) return 0;
  let v = 0, K = C();
  if (['pro', 'formation'].includes(sp.stage) && sp.con && !sp.ban) v += sp.con.sal * (K.tax || .77) * (sp.agent ? .9 : 1);
  if (sp.stage !== 'ret' && sp.spons) v += sp.spons * .7;
  if (sp.id === 'tennis' && sp.stage === 'pro') v -= Math.round((40000 + (sp.coach ? 70000 : 0)) * sportPay());
  return Math.round(v);
}
function sportYear() {
  const p = S.p, sp = p.sport;
  if (!sp) { if (p.gift && p.age >= 7 && p.age <= 13 && sportOpen(p.gift) && !p.flags.spotted && chance(.35)) { p.flags.spotted = 1; queue('sp_spotted'); } return; }
  const D = SP[sp.id]; if (!D) { p.sport = null; return; }
  if (sp.stage === 'ret') { retiredYear(sp); return; }
  if (!sportOpen(sp.id) && D.to && yearNow() > D.to) { sp.stage = 'ret'; say(`Ton sport, ${D.n.toLowerCase()}, a été interdit. Fin de carrière forcée.`, 'b', D.n); return; }
  sp.yrs++; sportGrow(sp);
  sp.form = clamp(sp.form * .5 + 32 + rnd(-8, 10) + (p.st.health - 60) / 4 + (hid('disc') - 50) / 10);
  if (sp.dope) dopeCheck(sp); if (!p.sport) return;
  if (sp.mental) sp.mental--;
  if (sp.ban >= 1) { say(`Suspendu${G('', 'e')} toute la saison. Tu regardes les matchs à la télé, en jogging.`, 'b', D.n); sp.form = clamp(sp.form - 15); return; }
  injuryRoll(sp);
  const fn = { team: teamSeason, tennis: tennisSeason, combat: combatSeason, cycling: veloSeason, athletics: athleSeason, motor: motorSeason, arena: gladSeason, chariot: charSeason, joust: jousteSeason, olympic: olympSeason, folk: folkSeason }[D.kind];
  if (fn) fn(sp);
  if (!p.sport || S.dead) return;
  fameUpdate(sp);
  if (sp.stage !== 'ret' && !p.flags.spRetQ && (p.age >= D.ret || (p.age >= D.peak[1] + 2 && (p.skills[sp.id] || 0) < 45))) { p.flags.spRetQ = 1; queue('sp_retire'); }
}
function fameUpdate(sp) {
  const p = S.p, D = SP[sp.id];
  const tierBoost = sp.stage === 'pro' ? ((sp.con && sp.con.lvl != null ? sp.con.lvl : sp.lvl || 0) + 1) * 7 : sp.stage === 'formation' ? 3 : 0;
  p.fame = clamp(p.fame * .82 + tierBoost + Math.min(30, (sp.caps || 0) / 3) + (sp.pal.length ? Math.min(25, sp.pal.length * 4) : 0) + (hid('charm') - 50) / 12);
  if (sp.stage === 'pro' && p.fame >= 30 && yearNow() >= 1920) sp.spons = Math.round(800 * Math.exp(p.fame / 10.5) * (.6 + p.st.looks / 250 + hid('charm') / 250) * sportPay() * (D.spons != null ? D.spons : D.kind === 'folk' ? .05 : 1) / 100) * 100;
  else if (sp.stage !== 'pro') sp.spons = 0;
}
/* Pays avec un nom pluriel (« des États-Unis », « aux Pays-Bas ») : deArt() seul ne gère pas bien ces cas */
const CC_PLURAL = { US: 1, NL: 1, AE: 1 };
const ccDe = cc => { const n = countryName(cc); return CC_PLURAL[cc] ? `des ${n}` : deArt(n); };
/* Vrais surnoms des sélections nationales (hors France, déjà gérée par SP[id].nat) : [surnom, nom officiel] */
const NAT_REAL = {
  foot: {
    DE: ['la Mannschaft', 'équipe d\'Allemagne'], BR: ['la Seleção', 'équipe du Brésil'], AR: ['l\'Albiceleste', 'équipe d\'Argentine'],
    ES: ['la Roja', 'équipe d\'Espagne'], IT: ['les Azzurri', 'équipe d\'Italie'], GB: ['les Three Lions', 'équipe d\'Angleterre'],
    PT: ['a Seleção', 'équipe du Portugal'], NL: ['Oranje', 'équipe des Pays-Bas'], BE: ['les Diables Rouges', 'équipe de Belgique'],
    US: ['les Stars and Stripes', 'équipe des États-Unis'], MA: ['les Lions de l\'Atlas', 'équipe du Maroc'], SN: ['les Lions de la Teranga', 'équipe du Sénégal'],
    CI: ['les Éléphants', 'équipe de Côte d\'Ivoire'], CM: ['les Lions Indomptables', 'équipe du Cameroun'], JP: ['les Samouraïs Bleus', 'équipe du Japon'],
    KR: ['les Guerriers Taeguk', 'équipe de Corée du Sud'], MX: ['el Tri', 'équipe du Mexique'], UY: ['la Celeste', 'équipe d\'Uruguay'],
    HR: ['les Vatreni', 'équipe de Croatie'], PL: ['les Aigles Blancs', 'équipe de Pologne'], CH: ['la Nati', 'équipe de Suisse'],
    DZ: ['les Fennecs', 'équipe d\'Algérie'], TN: ['les Aigles de Carthage', 'équipe de Tunisie'], EG: ['les Pharaons', 'équipe d\'Égypte'],
    NG: ['les Super Eagles', 'équipe du Nigeria'], GH: ['les Black Stars', 'équipe du Ghana'], RU: ['la Sbornaïa', 'équipe de Russie'],
    AT: ['das Team', 'équipe d\'Autriche'], SE: ['Blågult', 'équipe de Suède'], DK: ['les Danish Dynamite', 'équipe du Danemark'],
    AU: ['les Socceroos', 'équipe d\'Australie'], CA: ['les Rouges', 'équipe du Canada'], NZ: ['les All Whites', 'équipe de Nouvelle-Zélande'],
    ZA: ['Bafana Bafana', 'équipe d\'Afrique du Sud'] },
  rugby: {
    NZ: ['les All Blacks', 'équipe de Nouvelle-Zélande'], AU: ['les Wallabies', 'équipe d\'Australie'], ZA: ['les Springboks', 'équipe d\'Afrique du Sud'],
    GB: ['le XV de la Rose', 'équipe d\'Angleterre'], IE: ['le XV du Trèfle', 'équipe d\'Irlande'], AR: ['les Pumas', 'équipe d\'Argentine'],
    IT: ['les Azzurri', 'équipe d\'Italie'], FJ: ['les Flying Fijians', 'équipe des Fidji'] },
  basket: {
    US: ['la Dream Team', 'équipe des États-Unis'], ES: ['la Roja', 'équipe d\'Espagne'], AR: ['la Generación Dorada', 'équipe d\'Argentine'],
    AU: ['les Boomers', 'équipe d\'Australie'], CA: ['les Rouges', 'équipe du Canada'] },
  hand: {
    DE: ['die Mannschaft', 'équipe d\'Allemagne'], DK: ['les Danish Dynamite', 'équipe du Danemark'], ES: ['los Hispanos', 'équipe d\'Espagne'] }
};
/* Nom de la sélection nationale réellement représentée (choisie parmi les nationalités du joueur) */
function natTeamName(sp) {
  const cc = sp.natCC || S.p.country, D = SP[sp.id];
  if (cc === 'FR') return D.nat;
  const R0 = NAT_REAL[sp.id] && NAT_REAL[sp.id][cc];
  if (R0) return `${R0[0]} (l'${R0[1]})`;
  return `l'équipe nationale ${ccDe(cc)}`;
}
function natCall(sp, perf, need) {
  const p = S.p, D = SP[sp.id], y = yearNow();
  if (!D.nat || y < (D.natFrom || 0) || p.age < 18 || p.age > 36 || perf < need) return false;
  if (!sp.natCC) {
    if (sp.natChoices) return false;
    const elig = [...new Set(p.cits)];
    if (elig.length > 1) { sp.natChoices = elig.slice(0, 4); queue('sp_natchoice'); return false; }
    sp.natCC = elig[0] || p.country;
  }
  const natLabel = natTeamName(sp);
  const first = !sp.caps; sp.caps += D.kind === 'team' ? rnd(3, 9) : 1;
  if (first) say(`Première sélection avec ${natLabel}${sp.natCC !== 'FR' ? ` (ta sélection nationale)` : ''} ! ${pick(['Tu as chanté l\'hymne faux, mais avec le cœur.', 'Ta mère a pleuré devant la télé.', 'Tu as dormi avec le maillot.'])}`, 'big', D.n);
  const big = bigTournament(sp.id, y);
  if (big) {
    const key = `${sp.id}_${p.gender}_${y}`;
    S.sportAlt = S.sportAlt || {};
    const H = S.sportAlt[key] !== undefined ? S.sportAlt[key] : (sp.natCC === 'FR' ? (NAT_HISTORY[sp.id] && NAT_HISTORY[sp.id][p.gender] && NAT_HISTORY[sp.id][p.gender][y]) : null);
    const res = H || (chance(.12 + (perf - need) / 200) ? (p.gender === 'F' ? 'Championne' : 'Champion') + ` (${big.replace(/^(les |la |le |l')/, '')})` : null);
    if (res) {
      sp.pal.push(`${res} ${y}`); fx({ happy: 15 }); p.fame = clamp(p.fame + 10);
      if (S.sportAlt[key] !== res) { S.sportAlt[key] = res; addSportHistory(sp, big, res, y); }
      say(`${cap1(big)} : ${res.toLowerCase()} avec ${natLabel} ! ${/Champion|Vainqueur|Grand Chelem/.test(res) ? 'Liesse dans tout le pays, bus à impériale et klaxons jusqu\'au matin.' : 'Une grande aventure.'}`, 'big', natLabel);
    }
    else say(`${cap1(big)} avec ${natLabel} : élimination ${pick(['en quart de finale', 'en huitième de finale', 'en phase de groupes', 'en demi-finale'])}. Le pays entier refait le match.`, 'n', natLabel);
  }
  return true;
}

/* --- Sports collectifs --- */
const TEAM_STATS = {
  foot: { games: [38, 34, 38, 38, 50], line: (sp, g, r) => { const ps = sp.pos; if (ps === 'Gardien') return `${g} matchs, ${Math.round(g * (.25 + r / 100))} clean sheets`; const gr = { 'Défenseur central': .04, 'Latéral': .04, 'Milieu défensif': .06, 'Milieu offensif': .22, 'Ailier': .3, 'Avant-centre': .55 }[ps] || .1, ar = { 'Latéral': .12, 'Milieu offensif': .25, 'Ailier': .2, 'Avant-centre': .12 }[ps] || .05; const goals = Math.max(0, Math.round(g * gr * (1 + r / 25) + rnd(-2, 2))); sp.stats.tot += goals; return `${g} matchs, ${goals} but${goals > 1 ? 's' : ''}, ${Math.max(0, Math.round(g * ar * (1 + r / 25)))} passes décisives`; } },
  basket: { games: [34, 34, 38, 82], line: (sp, g, r) => { const pts = Math.max(2, Math.min(36, 5 + (r + 12) * .7 + rnd(-2, 3))); const rb = { 'Pivot': 2.2, 'Ailier fort': 1.8 }[sp.pos] || .8, as = { 'Meneur': 1.8, 'Arrière': .9 }[sp.pos] || .4; return `${g} matchs, ${pts.toFixed(1).replace('.', ',')} points, ${(pts * rb / 4).toFixed(1).replace('.', ',')} rebonds et ${(pts * as / 4).toFixed(1).replace('.', ',')} passes par match`; } },
  rugby: { games: [22, 30, 26], line: (sp, g, r) => { if (sp.pos === 'Demi d\'ouverture') return `${g} matchs, ${Math.max(0, Math.round(g * (5 + r / 6)))} points au pied`; const tr = ['Ailier', 'Arrière', 'Centre'].includes(sp.pos) ? .32 : .08; const t = Math.max(0, Math.round(g * tr * (1 + r / 25) + rnd(-1, 2))); sp.stats.tot += t; return `${g} matchs, ${t} essai${t > 1 ? 's' : ''}`; } },
  hand: { games: [26, 30, 16], line: (sp, g, r) => sp.pos === 'Gardien' ? `${g} matchs, ${Math.max(22, Math.min(42, 31 + r / 3))} % d'arrêts` : `${g} matchs, ${Math.max(0, Math.round(g * ({ 'Pivot': 3, 'Demi-centre': 3.6 }[sp.pos] || 4.6) * (1 + r / 30)))} buts` }
};
function teamSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), perf = perfOf(sp);
  if (sp.stage === 'amateur') {
    if (y < D.proFrom || !tiersFor(sp.id).length) { if (perf > 55) natCall(sp, perf, 70); say(`Saison au ${sp.club || 'club'} : ${pick(['tu es la star du dimanche', 'tu joues pour l\'honneur et la buvette', 'le journal local a écrit ton nom, avec une faute'])}.`, 'n', D.n); return; }
    const sk = p.skills[sp.id] || 0, a = p.age;
    if (a >= 12 && a <= 17 && y >= (D.acaFrom || 1970) && !sp.aca && sk >= 30 + (a - 12) * 5 && chance(.5)) { queue('sp_detect'); return; }
    if (a >= 17 && a <= 26 && perf >= (tiersFor(sp.id)[0] || { need: 50 }).need - 3 && chance(.45)) { const o = makeOffers(sp.id, perf); if (o.length) { sp.offers = o; queue('sp_offers', { why: 'Des recruteurs t\'ont vu jouer' }); } }
    return;
  }
  if (sp.stage === 'formation') {
    const g = rnd(16, 28); say(`Saison avec la réserve (${sp.club}) : ${g} matchs, ${pick(['tu progresses vite', 'le coach des pros est venu te voir jouer', 'tu as marqué contre l\'équipe première à l\'entraînement'])}.`, 'n', D.n);
    sp.con.y--; if (p.age >= (sp.id === 'foot' ? 18 : 19) || sp.con.y <= 0) queue('sp_firstpro');
    return;
  }
  if (sp.stage === 'free') {
    if (perf >= (tiersFor(sp.id)[0] || { need: 99 }).need - 4 && chance(.6)) { const o = makeOffers(sp.id, perf); if (o.length) { sp.offers = o; queue('sp_offers', { why: 'Tu es libre comme l\'air' }); return; } }
    say('Une saison sans club. Tu t\'entraînes seul·e au parc, avec un gilet fluo.', 'b', D.n); fx({ happy: -6 }); return;
  }
  const t = tierOf(sp); if (!t) { sp.stage = 'free'; return; }
  const r = perf - t.need, st = TEAM_STATS[sp.id] || TEAM_STATS.foot;
  const pct = r >= 8 ? .9 : r >= 0 ? .75 : r >= -8 ? .45 : .15;
  const g = Math.max(0, Math.round((st.games[t.lvl] || 30) * pct * (1 - Math.min(sp.inj || 0, 1))));
  const role = r >= 8 ? 'titulaire indiscutable' : r >= 0 ? 'titulaire' : r >= -8 ? 'dans la rotation' : 'souvent sur le banc';
  const club = sp.con.club, comp = nm(t.n), finish = Math.max(1, Math.min(18, Math.round(rnd(1, 18) - r / 3)));
  sp.leagueFinish = finish; sp.leagueTier = t.lvl; sp.leagueClubs = t.clubs(y);
  say(`Saison avec ${club} (${comp}) : ${st.line(sp, g, r)}. Tu es ${role}. Le club termine ${finish === 1 ? '1er' : finish + 'e'}.`, r >= 0 ? 'g' : 'n', D.n);
  if (finish === 1 && y >= D.proFrom) { sp.pal.push(`${comp} ${y}`); say(`CHAMPION${G('', 'NE')} ! ${club} remporte le titre. Tu as fini le vestiaire en caleçon sur la table.`, 'big', D.n); fx({ happy: 15 }); }
  if (sp.id === 'foot' && domCup(sp) && chance(.05 + (t.lvl >= 2 ? .05 : 0))) { const cup = domCup(sp); sp.pal.push(`${cap1(cup.replace(/^(la |le |l')/, ''))} ${y}`); say(cup === 'la Coupe de France' ? 'Tu soulèves la Coupe de France au Stade de France. Le président de la République t\'a serré la main mollement.' : `Tu soulèves ${cup} ! Tout le stade chante ton nom, avec l'accent.`, 'big', D.n); }
  natCall(sp, perf, (p.gender === 'F' ? 70 : 78) + (sp.id === 'rugby' ? -2 : 0));
  const aw = AWARDS[sp.id];
  if (aw && y >= (p.gender === 'F' ? (aw.fromF || 9999) : aw.from) && t.lvl >= (p.gender === 'F' ? (aw.lvlF ?? aw.lvl) : aw.lvl) && perf >= aw.need && chance(.35)) {
    const an = p.gender === 'F' && aw.nF ? aw.nF : aw.n; sp.pal.push(`${an} ${y}`); p.fame = 100; if (sp.id === 'foot') p.flags.ballon = 1;
    say(`${an.toUpperCase()} ${y} ! Tu montes sur scène en costume trop serré et tu remercies ta mère, ton agent et Dieu, dans cet ordre.`, 'big', D.n); fx({ happy: 20 });
  } else if (sp.id === 'foot' && y >= 2003 && p.age <= 21 && t.lvl >= 2 && perf >= 80 && chance(.25)) { sp.pal.push(`Golden Boy ${y}`); say('Tu reçois le Golden Boy, le trophée du meilleur jeune d\'Europe.', 'big', D.n); }
  if (t.cap && y >= 2010 && sp.con.sal > 400000 * sportPay() && chance(.12)) queue('sp_cap');
  if (sp.id === 'foot' && y >= 2023 && p.age >= 28 && t.lvl >= 2 && perf >= 72 && chance(.15)) queue('sp_saudi');
  if (D.teamHook) D.teamHook(sp, t, perf, r);
  if (sp.id === 'basket' && t.lvl < 3 && tiersFor('basket').some(x => x.draft) && p.age >= 19 && p.age <= 22 && perf >= 78 && !sp.drafted && chance(.5)) queue('sp_draft');
  sp.con.y--;
  if (sp.con.y <= 0) { const o = makeOffers(sp.id, perf); if (r >= -6) o.unshift({ club, lvl: t.lvl, comp, sal: salFor(t, perf, y, sp.id), y: p.age < 30 ? rnd(2, 4) : rnd(1, 2), fee: 0, renew: true }); sp.offers = o; if (o.length) queue('sp_offers', { why: 'Ton contrat arrive à son terme' }); else { sp.stage = 'free'; sp.con = null; say(`Fin de contrat. ${club} ne te garde pas. Tu es libre, et c\'est moins drôle que ça en a l\'air.`, 'b', D.n); } }
  else if (r >= 7 && chance(.45)) { const o = makeOffers(sp.id, perf).filter(x => x.lvl > t.lvl || x.sal > sp.con.sal * 1.3); if (o.length) { sp.offers = o; queue('sp_offers', { why: 'Mercato : ta saison a tapé dans l\'œil' }); } }
  else if (r <= -12 && chance(.5)) queue('sp_loan');
}

/* --- Tennis --- */
const fftClass = sk => sk < 20 ? '40' : sk < 30 ? '30/2' : sk < 38 ? '30' : sk < 45 ? '15/4' : sk < 50 ? '15/1' : sk < 55 ? '15' : sk < 60 ? '5/6' : sk < 64 ? '3/6' : sk < 68 ? '0' : sk < 72 ? '−2/6' : '−15';
function tennisSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), perf = perfOf(sp), sk = p.skills.tennis || 0;
  if (sp.stage !== 'pro') {
    say(`Saison de tournois FFT : tu es classé${G('', 'e')} ${fftClass(sk)}.`, 'n', 'Tennis');
    if (p.age >= 12 && p.age <= 15 && sp.stage === 'amateur' && y >= D.acaFrom && sk >= 40 + (p.age - 12) * 4 && chance(.5)) { queue('sp_detect'); return; }
    if (p.age >= 16 && p.age <= 24 && sk >= 52 && chance(.5)) queue('sp_gopro');
    return;
  }
  const rank = Math.max(1, Math.round(Math.pow(10, (100 - perf) / 14) * (.85 + R() * .3)));
  const prev = sp.rank; sp.rank = rank;
  const W = y >= 1968, sp2 = sportPay(y);
  let prize = rank <= 1 ? 12e6 : rank <= 3 ? 8e6 : rank <= 10 ? 4e6 : rank <= 20 ? 2e6 : rank <= 50 ? 1e6 : rank <= 100 ? 500000 : rank <= 150 ? 200000 : rank <= 200 ? 120000 : rank <= 300 ? 60000 : rank <= 500 ? 25000 : rank <= 1000 ? 8000 : 2000;
  prize = Math.round(prize * (.75 + R() * .5) * sp2 * (W ? 1 : .05));
  const slams = [['l\'Open d\'Australie', 1905], ['Roland-Garros', 1925], ['Wimbledon', 1877], ['l\'US Open', 1881]].filter(([, f]) => y >= f);
  const RR = ['premier tour', 'deuxième tour', 'troisième tour', 'huitième de finale', 'quart de finale', 'demi-finale', 'finale', 'victoire'];
  const RG = [78000, 117000, 168000, 265000, 440000, 690000, 1275000, 2550000];
  let best = null, slamLines = [];
  if (rank <= 250) for (const [sn] of slams) {
    if (rank > 104 && !chance(.35)) continue;
    let rr = 0; while (rr < 7 && chance(1 / (1 + Math.exp(-((perf - (62 + rr * 4.5)) / 5))))) rr++;
    slamLines.push(`${sn} : ${RR[rr]}`); if (best == null || rr > best[1]) best = [sn, rr];
    if (rr === 7) { sp.pal.push(`${sn.replace(/^l'/, '')} ${y}`); fx({ happy: 20 }); p.fame = clamp(p.fame + 15); say(`TU GAGNES ${sn.toUpperCase()} ! Tu croques le trophée devant les photographes. Il a un goût de métal.`, 'big', 'Tennis'); }
    if (sn === 'Roland-Garros' && W) prize += Math.round(RG[rr] * sp2 * .6);
  }
  const titles = Math.max(0, Math.round((perf - 70) / 6 + rnd(-1, 1)));
  if (titles) sp.stats.wins += titles;
  fx({ money: prize });
  say(`Saison ${W ? (p.gender === 'F' ? 'WTA' : 'ATP') : 'de tennis'} : ${rank}e mondial${prev ? ` (${rank < prev ? 'en hausse' : rank > prev ? 'en baisse' : 'stable'})` : ''}${titles ? `, ${titles} titre${titles > 1 ? 's' : ''}` : ''}. Gains en tournois : ${fmt(prize)}.${slamLines.length ? ' ' + slamLines.join(' · ') + '.' : ''}`, rank <= 100 ? 'g' : 'n', 'Tennis');
  if (rank === 1 && !sp.pal.includes('Numéro 1 mondial')) { sp.pal.push('Numéro 1 mondial'); say('Tu deviens NUMÉRO 1 MONDIAL. Ton nom en haut du classement, ta tête sur les panneaux publicitaires.', 'big', 'Tennis'); p.flags.legend = 1; }
  if (rank > 400 && p.age >= 23 && chance(.25)) say(`Avec tes frais de voyage et ${sp.coach ? 'ton coach' : 'tes cordages'}, tu perds de l'argent à chaque tournoi. Sous le top 150, le tennis coûte plus qu'il ne rapporte.`, 'b', 'Tennis');
  if (rank <= 30) natCall(sp, perf, 0);
  if (olympicYear(y) && y >= 1988 && rank <= 40 && chance(.3)) { const med = rank <= 5 ? pick(['or', 'argent', 'bronze']) : pick(['bronze', null, null]); if (med) { sp.pal.push(`Médaille ${medDe(med)} olympique ${y}`); say(`Jeux olympiques de ${olympicCity(y)} : médaille ${medDe(med)} !`, 'big', 'Tennis'); } }
}

/* --- Boxe et MMA --- */
const WC_M = ['Poids mouches', 'Poids coqs', 'Poids plumes', 'Poids légers', 'Poids welters', 'Poids moyens', 'Poids mi-lourds', 'Poids lourds'];
const WC_F = ['Poids pailles', 'Poids mouches', 'Poids coqs', 'Poids plumes', 'Poids légers'];
const combatWeight = () => pick(S.p.gender === 'F' ? WC_F : WC_M);
function combatTier(sp) {
  const rp = sp.rp || 0, mma = sp.id === 'mma', y = yearNow();
  if (sp.stage !== 'pro') return 'Amateur';
  if (mma) return rp >= 90 ? 'Champion UFC' : rp >= 75 ? 'UFC · top 5' : rp >= 62 ? 'UFC · top 15' : rp >= 48 ? (y >= 1993 ? 'UFC' : 'Grande organisation') : rp >= 30 ? 'Circuit européen' : 'Circuit régional';
  return rp >= 88 ? `Champion du monde ${sp.belt || ''}`.trim() : rp >= 72 ? 'Classé mondial' : rp >= 58 ? 'Champion d\'Europe' : rp >= 42 ? 'Champion de France' : rp >= 25 ? 'Classé en France' : 'Espoir pro';
}
const MMA_ORGS = () => yearNow() >= 2020 ? ['ARES FC', 'Hexagone MMA', 'Cage Warriors', 'Oktagon MMA', 'KSW', 'UAE Warriors'] : ['Cage Warriors', 'KSW', 'M-1 Global', 'Pride (Japon)'];
function combatSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), mma = sp.id === 'mma';
  if (sp.stage !== 'pro') {
    const n = rnd(4, 9); let w = 0; for (let i = 0; i < n; i++) if (chance(1 / (1 + Math.exp(-((perfOf(sp) - 50) / 7))))) w++;
    sp.am = sp.am || { w: 0, l: 0 }; sp.am.w += w; sp.am.l += n - w;
    say(`Saison amateur : ${w} victoire${w > 1 ? 's' : ''} en ${n} combats. Bilan amateur : ${sp.am.w}-${sp.am.l}.`, w > n / 2 ? 'g' : 'n', D.n);
    if (!mma && olympicYear(y) && y >= 1904 && (p.gender === 'M' || y >= 2012) && perfOf(sp) >= 72 && p.age <= 32) { const med = chance(.4) ? pick(['or', 'argent', 'bronze', 'bronze']) : null; if (med) { sp.pal.push(`Médaille ${medDe(med)} olympique ${y}`); say(`Jeux olympiques de ${olympicCity(y)} : médaille ${medDe(med)} en boxe !`, 'big', D.n); p.fame = clamp(p.fame + 12); } }
    if (p.age >= 18 && p.age <= 30 && (p.skills[sp.id] || 0) >= 45 && sp.am.w >= 8 && chance(.5)) queue('sp_propro');
    return;
  }
  const n = sp.rp >= 70 ? rnd(1, 3) : rnd(2, 4); let w = 0, ko = 0, purse = 0;
  const PR = mma ? [[0, 500, 3000], [30, 2000, 8000], [48, 12000, 12000], [62, 50000, 150000], [75, 150000, 500000], [90, 500000, 5000000]] : [[0, 300, 1500], [25, 2000, 6000], [42, 5000, 15000], [58, 15000, 45000], [72, 100000, 2000000], [88, 1000000, 30000000]];
  const row = PR.filter(r => (sp.rp || 0) >= r[0]).pop();
  for (let i = 0; i < n; i++) {
    const opp = (sp.rp || 0) * .5 + 40 + rnd(-6, 8);
    let base = rnd(row[1], row[2]) * sportPay(y);
    if (chance(1 / (1 + Math.exp(-((perfOf(sp) - opp) / 7))))) {
      w++; sp.rec.w++; const isKo = chance(.45); if (isKo) { ko++; sp.rec.ko++; }
      if (mma && sp.rp >= 48) { base *= 2; if (chance(.18)) { base += (y >= 2026 ? 100000 : 50000) * sportPay(y); say(`Bonus « Performance of the Night » : ${fmt((y >= 2026 ? 100000 : 50000) * sportPay(y))} !`, 'g', 'MMA'); } else if (isKo && y >= 2026) base += 25000; }
      sp.rp = clamp((sp.rp || 0) + rnd(4, 9));
    } else { sp.rec.l++; sp.rp = clamp((sp.rp || 0) - rnd(5, 12)); if (chance(.4)) { sp.cte = (sp.cte || 0) + 1; sp.inj = Math.max(sp.inj, 1); fx({ health: -6 }); } }
    purse += base;
  }
  purse = Math.round(purse * .8 * .97); fx({ money: purse });
  say(`Saison : ${n} combat${n > 1 ? 's' : ''}, ${w} victoire${w > 1 ? 's' : ''}${ko ? ` dont ${ko} avant la limite` : ''}. Palmarès : ${sp.rec.w}-${sp.rec.l}. Bourses après ton manager : ${fmt(purse)}. Statut : ${combatTier(sp)}.`, w >= n - w ? 'g' : 'b', D.n);
  if (sp.rp >= 88 && !sp.pal.some(x => x.startsWith('Ceinture mondiale'))) { sp.belt = mma ? 'UFC' : y >= 1988 ? pick(['WBC', 'WBA', 'IBF', 'WBO']) : y >= 1963 ? pick(['WBC', 'WBA']) : ''; sp.pal.push(`Ceinture mondiale ${sp.belt} ${y}`.replace('  ', ' ')); p.flags.legend = 1; say(mma ? 'CHAMPION·NE UFC ! Le président de l\'organisation te passe la ceinture en te parlant de chiffres de vente.' : 'CHAMPION·NE DU MONDE ! La ceinture pèse trois kilos et brille plus que ton avenir.', 'big', D.n); fx({ happy: 25 }); }
  if (mma && sp.rp >= 30 && sp.rp < 48 && sp.rec.w - sp.rec.l >= 4 && chance(.45)) queue('sp_ufc');
  if (mma && chance(.15)) queue('sp_weight');
  if ((sp.cte || 0) >= 4 && !p.flags.cteWarn) { p.flags.cteWarn = 1; say('Ton neurologue fronce les sourcils devant ton scanner. Les KO à répétition laissent des traces.', 'b', D.n); }
}

/* --- Cyclisme --- */
function veloSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), perf = perfOf(sp);
  if (sp.stage === 'amateur' || sp.stage === 'formation') {
    const w = Math.max(0, Math.round((perf - 45) / 6 + rnd(-1, 2)));
    say(`Saison chez ${sp.club || 'les amateurs'} : ${w} victoire${w > 1 ? 's' : ''} sur les courses régionales.`, 'n', D.n);
    if (sp.stage === 'amateur' && p.age >= 15 && p.age <= 18 && y >= D.acaFrom && perf >= 48 && chance(.4)) { queue('sp_detect'); return; }
    if (p.age >= 19 && p.age <= 26 && perf >= 52 && chance(.5)) { const o = makeOffers('velo', perf); if (o.length) { sp.offers = o; queue('sp_offers', { why: 'Les directeurs sportifs ont remarqué tes résultats' }); } }
    return;
  }
  if (sp.stage === 'free') { const o = makeOffers('velo', perf); if (o.length && chance(.6)) { sp.offers = o; queue('sp_offers', { why: 'Une équipe cherche un coureur' }); } else say('Sans équipe cette saison. Tu roules seul·e sous la pluie, avec ta propre bidon.', 'b', D.n); return; }
  const lvl = sp.lvl || sp.con.lvl || 1, L = p.gender === 'F' ? VELO_TIERS_F : VELO_TIERS, t = L[lvl], r = perf - t.need;
  const days = rnd(55, 85), lead = perf >= 85, role = sp.pos;
  let wins = Math.max(0, Math.round((r + (role === 'Sprinteur' ? 6 : role === 'Puncheur' ? 3 : 0)) / 4 + rnd(-1, 1)));
  if (!lead && r < 5) wins = Math.min(wins, 1);
  sp.stats.wins += wins;
  let gt = '';
  const tdf = p.gender === 'F' ? y >= 2022 : tourYear(y);
  if (lvl >= 2 && tdf && perf >= t.need + 2 && chance(.7)) {
    const name = p.gender === 'F' ? 'le Tour de France Femmes' : 'le Tour de France';
    if (lead && role !== 'Sprinteur') { const pos = Math.max(1, Math.round(rnd(1, 15) - (perf - 88) / 1.5)); gt = ` Sur ${name}, tu finis ${pos === 1 ? '1er' : pos + 'e'} au classement général.`; if (pos === 1) { sp.pal.push(`Maillot jaune ${y}`); p.flags.legend = 1; fx({ money: Math.round(500000 * .2 * sportPay(y)), happy: 25 }); say('MAILLOT JAUNE À PARIS ! Tu bois du champagne sur le vélo, sur les Champs-Élysées. Les équipiers se partagent la prime, comme le veut la tradition.', 'big', D.n); } }
    else { const st = chance((perf - 70) / 40) ? rnd(1, 2) : 0; gt = st ? ` Sur ${name}, tu gagnes ${st} étape${st > 1 ? 's' : ''} !` : ` Sur ${name}, tu bosses pour ton leader et tu ramènes des bidons.`; if (st) { sp.pal.push(`Étape du Tour ${y}`); fx({ money: Math.round(11000 * st * sportPay(y) * .3) }); } }
  }
  say(`Saison chez ${sp.con.club} (${nm(t.n)}) : ${days} jours de course, ${wins} victoire${wins > 1 ? 's' : ''}. Rôle : ${role.toLowerCase()}${lead ? ', leader' : ''}.${gt}`, wins ? 'g' : 'n', D.n);
  natCall(sp, perf, 80);
  sp.con.y--;
  if (sp.con.y <= 0) { const o = makeOffers('velo', perf); if (r >= -5) o.unshift({ club: sp.con.club, lvl, comp: nm(t.n), sal: salFor(t, perf, y), y: rnd(1, 3), fee: 0, renew: true }); sp.offers = o; if (o.length) queue('sp_offers', { why: 'Ton contrat se termine' }); else { sp.stage = 'free'; sp.con = null; say('Ton équipe ne te garde pas. Le vélo est un monde dur.', 'b', D.n); } }
}

/* --- Athlétisme --- */
const athleDef = sp => ATHLE.find(a => a.id === sp.disc) || ATHLE[0];
function athleVal(sp, perf) { const d = athleDef(sp), [w, b] = d[S.p.gender] || d.M, k = Math.max(0, Math.min(1, perf / 100)); return w - (w - b) * Math.pow(k, 1.5); }
function athleFmt(sp, v) {
  const d = athleDef(sp);
  if (d.unit === 'm') return `${v.toFixed(2).replace('.', ',')} m`;
  if (v >= 3600) { const h = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60), s = Math.round(v % 60); return `${h} h ${String(m).padStart(2, '0')} min ${String(s).padStart(2, '0')} s`; }
  if (v >= 60) { const m = Math.floor(v / 60), s = v - m * 60; return `${m} min ${s.toFixed(2).replace('.', ',').padStart(5, '0')}`; }
  return `${v.toFixed(2).replace('.', ',')} s`;
}
const athleBetter = (sp, a, b) => athleDef(sp).unit === 'm' ? a > b : a < b;
function athleSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), perf = perfOf(sp), d = athleDef(sp), v = athleVal(sp, perf);
  const pb = sp.best == null || athleBetter(sp, v, sp.best); if (pb) sp.best = v;
  const tier = [...ATHLE_TIERS].reverse().find(t => perf >= t.need) || ATHLE_TIERS[0];
  if (sp.stage !== 'amateur' || tier.lvl >= 1) sp.lvl = Math.max(sp.lvl || 0, tier.lvl);
  say(`Saison de ${d.n} : meilleure perf ${athleFmt(sp, v)}${pb ? ' (record personnel !)' : ''}. Niveau : ${nm(tier.n)}.`, pb ? 'g' : 'n', D.n);
  const wr = (d[p.gender] || d.M)[2];
  if (athleBetter(sp, v, wr) && !sp.pal.includes(`Record du monde du ${d.n}`)) { sp.pal.push(`Record du monde du ${d.n}`); p.flags.legend = 1; p.fame = 100; fx({ happy: 30, money: Math.round(100000 * sportPay(y)) }); say(`RECORD DU MONDE DU ${d.n.toUpperCase()} : ${athleFmt(sp, v)} ! Le stade entier se lève. Tu fais l'avion jusqu'au virage.`, 'big', D.n); }
  if (tier.lvl >= 1 && chance(.5)) { sp.pal.push(`Champion${G('', 'ne')} de France ${y}`); say(`Champion${G('', 'ne')} de France du ${d.n} !`, 'g', D.n); }
  if (olympicYear(y) && tier.lvl >= 2 && p.age <= 36) {
    const med = perf >= 92 ? pick(['or', 'or', 'argent']) : perf >= 86 ? pick(['argent', 'bronze', null]) : perf >= 80 ? pick(['bronze', null, null, null]) : null;
    if (med) { sp.pal.push(`Médaille ${medDe(med)} olympique ${y}`); const prime = { or: 80000, argent: 40000, bronze: 20000 }[med]; if (y >= 1984) fx({ money: Math.round(prime * sportPay(y)) }); fx({ happy: 20 }); p.fame = clamp(p.fame + 15); say(`Jeux olympiques de ${olympicCity(y)} : MÉDAILLE ${medDe(med).toUpperCase()} au ${d.n} !${y >= 1984 ? ` Prime de l'État : ${fmt(prime * sportPay(y))}.` : ''}`, 'big', D.n); }
    else say(`Jeux olympiques de ${olympicCity(y)} : tu termines ${pick(['en finale, au pied du podium', 'en demi-finale', 'en séries'])}. Tu as pleuré dans la zone mixte.`, 'n', D.n);
  }
  if (y >= 1985 && tier.lvl >= 3) { const wins = Math.max(0, Math.round((perf - 84) / 3 + rnd(-1, 1))); const pr = wins * (y >= 2025 && chance(.3) ? 20000 : 10000) * sportPay(y); if (wins) { fx({ money: Math.round(pr) }); say(`${nm(ATHLE_TIERS[3].n)} : ${wins} victoire${wins > 1 ? 's' : ''} en meeting, ${fmt(pr)} de primes.`, 'g', D.n); } }
  if (tier.lvl >= 2 && y >= 1981 && !sp.con && chance(.6)) queue('sp_deal');
  if (sp.con && tier.lvl >= 2) sp.con.sal = Math.max(sp.con.sal, Math.round(rnd(tier.deal[0], tier.deal[1]) * sportPay(y)));
  if (sp.stage === 'amateur' && p.age >= 14 && p.age <= 18 && tier.lvl >= 1 && chance(.4)) queue('sp_detect');
  natCall(sp, perf, 74);
}

/* --- Sport automobile (le pilote paie jusqu'en F1) --- */
function motorBudget() { const p = S.p; return Math.max(0, p.money) + [0, 15000, 120000, 1500000][p.wealth] + (p.sport && p.sport.spBudget || 0); }
function motorTeams(y = yearNow()) { return byYear(F1_TEAMS, y); }
function motorSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), perf = perfOf(sp), M0 = MOTOR[sp.lvl || 0];
  if (y < M0.from) { sp.lvl = Math.max(0, MOTOR.findIndex(m => y >= m.from)); }
  const S2 = MOTOR[sp.lvl || 0];
  if (sp.stage === 'amateur' && (sp.lvl || 0) === 0) {
    const pos = Math.max(1, Math.round(rnd(1, 20) - (perf - 50) / 2.5));
    say(`Saison de karting : ${pos === 1 ? 'champion·ne régional·e' : pos + 'e du championnat régional'}. ${pick(['Tes parents dorment dans le camion à chaque course.', 'Tu as mangé des sandwichs au jambon sur 14 parkings de circuit.'])}`, pos <= 3 ? 'g' : 'n', D.n);
    if (pos === 1) sp.pal.push(`Champion de karting ${y}`);
    if (p.age >= 13 && p.age <= 17 && perf >= 50) queueSeat(sp, 1);
    return;
  }
  const field = sp.stage === 'pro' ? 22 : S2.field;
  let car = 2; if (sp.stage === 'pro') { const team = motorTeams(y).find(x => x[0] === sp.con.club); car = team ? team[1] : 1; }
  const score = perf + (sp.stage === 'pro' ? (car - 2) * 9 : 0) + (sp.aca ? 2 : 0);
  const pos = Math.max(1, Math.min(field, Math.round(field / 2 - (score - (sp.stage === 'pro' ? 82 : 55 + (sp.lvl || 0) * 6)) / 1.6 + rnd(-3, 3))));
  const races = sp.stage === 'pro' ? f1Races(y) : S2.races, PTS = motorPts(y);
  const wins = Math.max(0, Math.round((PTS.length - pos + 1) / PTS.length * races * (pos === 1 ? .45 : pos <= 3 ? .15 : .03) + rnd(-1, 1)));
  const podiums = Math.max(wins, Math.round(wins * 1.8 + (pos <= 5 ? rnd(1, 4) : 0)));
  const pts = Math.round(races * (PTS[pos - 1] || 0) * .7 + wins * 4);
  sp.stats.wins += wins;
  say(`Saison de ${sp.stage === 'pro' ? 'Formule 1 avec ' + sp.con.club : S2.n(y) + (sp.club ? ' avec ' + sp.club : '')} : ${pos === 1 ? 'CHAMPION·NE' : pos + 'e du championnat'}, ${pts} points, ${wins} victoire${wins > 1 ? 's' : ''}, ${podiums} podium${podiums > 1 ? 's' : ''}.`, pos <= 3 ? 'g' : 'n', D.n);
  if (pos === 1) { sp.pal.push(`${sp.stage === 'pro' ? 'Champion du monde de F1' : 'Champion de ' + S2.n(y)} ${y}`); if (sp.stage === 'pro') { p.flags.legend = 1; p.fame = 100; say('CHAMPION·NE DU MONDE DE FORMULE 1 ! Tu bois du champagne dans ta chaussure. C\'est une tradition, apparemment.', 'big', D.n); } fx({ happy: 20 }); }
  if (y >= 2016 && sp.stage !== 'pro') { const sl = { f2: [40, 40, 40, 30, 20, 10, 8, 6, 4, 3], f3: [30, 25, 20, 15, 12, 9, 7, 5, 3, 1], freca: [25, 20, 15, 10, 7, 5, 3, 2, 1, 0], f4: [12, 10, 7, 5, 3, 2, 1, 0, 0, 0] }[S2.id]; if (sl) sp.sl = Math.min(80, (sp.sl || 0) + (sl[pos - 1] || 0)); }
  if (sp.stage === 'pro') {
    sp.con.y--;
    if (sp.con.y <= 0) { const o = f1Offers(perf, true); sp.offers = o; if (o.length) queue('sp_f1'); else { sp.stage = 'free'; sp.con = null; say('Plus de baquet en F1. Tu deviens pilote de réserve, ce qui veut dire : simulateur et sourires.', 'b', D.n); } }
    return;
  }
  if (!sp.aca && pos <= 5 && p.age <= 20 && chance(.4)) { const A = ACADEMIES.filter(a => y >= a[1]); if (A.length) { sp.acaOffer = nm(pick(A)[0]); queue('sp_academy'); } }
  if (S2.id === 'f2' || (y < 1980 && S2.id === 'f3')) { if ((pos <= 3 || perf >= 80) && (y < 2016 || (sp.sl || 0) >= 40)) { const o = f1Offers(perf); if (o.length) { sp.offers = o; queue('sp_f1'); return; } } }
  if (pos <= 8 || perf >= 58 + (sp.lvl || 0) * 6) queueSeat(sp, Math.min(4, (sp.lvl || 0) + 1));
  else if (chance(.5)) queueSeat(sp, sp.lvl || 1);
  else say('Aucun baquet pour la saison prochaine. Ton manager parle de « s\'orienter vers l\'endurance ».', 'b', D.n);
}
function queueSeat(sp, lvl) {
  const y = yearNow(); let M2 = MOTOR[lvl]; if (!M2 || y < M2.from) return;
  const team = pick(MOTOR_TEAMS[M2.id] || ['une petite écurie']);
  const cost = sp.aca ? Math.round(rnd(M2.cost[0], M2.cost[1]) * .15) : rnd(M2.cost[0], M2.cost[1]);
  sp.seat = { lvl, team, cost: Math.round(cost * sportPay(y) / 1000) * 1000, n: M2.n(y) }; queue('sp_seat');
}
function f1Offers(perf, renew) {
  const p = S.p, sp = p.sport, y = yearNow(), T0 = motorTeams(y), out = [];
  const tier = perf >= 88 ? 3 : perf >= 78 ? 2 : 1;
  const pool = T0.filter(t => t[1] <= tier + (chance(.2) ? 1 : 0) && (!sp.con || t[0] !== sp.con.club || renew));
  for (const t of pool.sort(() => R() - .5).slice(0, rnd(1, 2))) out.push({ club: t[0], lvl: 5, comp: 'Formule 1', sal: Math.round((t[1] === 3 ? rnd(8, 35) : t[1] === 2 ? rnd(3, 13) : rnd(.5, 3)) * 1e6 * sportPay(y) / 1e5) * 1e5, y: rnd(1, 3), fee: 0 });
  return out;
}

/* --- Sports antiques et médiévaux --- */
function gladSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow();
  if (sp.stage === 'amateur') { if (p.age >= 17 && p.age <= 32 && (p.wealth <= 1 || chance(.2)) && chance(.3)) queue('sp_auctor'); return; }
  if (sp.stage === 'formation') { sp.yrs >= 1 ? (sp.stage = 'pro', say(`Ta formation au ${sp.club} est terminée. Le lanista t'inscrit aux prochains jeux, comme ${sp.pos}.`, 'big', 'Arène')) : say('Un an d\'entraînement au ludus : bouillie d\'orge, coups de bâton et massages à l\'huile.', 'n', 'Arène'); return; }
  const n = rnd(2, 3);
  for (let i = 0; i < n && !S.dead; i++) {
    const arena = y >= 80 && chance(.15) ? 'au Colisée' : pick(['dans les arènes de Nîmes', 'à l\'amphithéâtre des Trois Gaules', 'dans les arènes d\'Arles', 'dans l\'amphithéâtre de Lutèce']);
    if (chance(1 / (1 + Math.exp(-((perfOf(sp) - 58) / 7))))) { sp.rec.w++; sp.rp = clamp((sp.rp || 0) + 8); const pr = Math.round(rnd(400, 3000) * (1 + sp.rec.w / 5)); fx({ money: pr, happy: 6 }); say(`Combat ${arena} : victoire ! La foule scande ton nom. Prime : ${fmt(pr)}.`, 'g', 'Arène'); }
    else {
      sp.rec.l++; fx({ health: -rnd(8, 20) });
      if (chance(.82 - (p.fame < 30 ? .1 : 0))) say(`Combat ${arena} : défaite. À terre, tu lèves le doigt. L'éditeur des jeux regarde la foule… missio ! On t'épargne.`, 'b', 'Arène');
      else { die(`égorgé·e ${arena}, après une défaite. La foule a baissé le pouce. Tu as eu une belle épitaphe gravée par tes camarades.`); return; }
    }
  }
  if (sp.rec.w >= 10 && !sp.pal.includes('Rudis')) queue('sp_rudis');
}
function charSeason(sp) {
  const p = S.p, y = yearNow(), perf = perfOf(sp);
  if (sp.stage === 'amateur') { if (p.age >= 15 && perf >= 40 && chance(.5)) { sp.acaOffer = pick(SP.char.factions); queue('sp_faction'); } else say('Tu tournes autour de la piste avec un vieux bige. Les chevaux te méprisent.', 'n', 'Courses'); return; }
  const races = rnd(20, 45), w = Math.max(0, Math.round(races * Math.max(0, (perf - 45)) / 120 + rnd(-2, 2)));
  sp.rec.w += w; sp.stats.tot += races;
  const pr = Math.round(w * rnd(500, 1500) * (y >= -52 ? 1 : .5)); fx({ money: pr });
  say(`Saison au cirque pour ${sp.club} : ${races} courses, ${w} victoires (${sp.rec.w} en carrière). Gains : ${fmt(pr)}.`, w > 5 ? 'g' : 'n', 'Courses');
  if (chance(.12)) { if (chance(.12)) { die('dans un naufragium : ton char s\'est fracassé contre la spina et tes chevaux t\'ont traîné·e sur la piste.'); return; } sp.inj = Math.max(sp.inj, 1); fx({ health: -18 }); say('Naufragium ! Ton char s\'est retourné dans le virage. Tu as coupé les rênes à temps avec ta dague.', 'b', 'Courses'); }
  if (sp.rec.w >= 1000 && !sp.pal.includes('Miliarius')) { sp.pal.push('Miliarius'); p.flags.legend = 1; say('MILLE VICTOIRES : tu deviens miliarius, la légende du cirque. On grave ton nom dans le marbre.', 'big', 'Courses'); }
}
function jousteSeason(sp) {
  const p = S.p, perf = perfOf(sp);
  if (sp.stage !== 'pro') { if (p.age >= 18 && chance(.6)) { sp.stage = 'pro'; say(`Tu es adoubé${G('', 'e')} chevalier : un coup d\'épée sur l\'épaule, une nuit de prière, et te voilà dans les lices.`, 'big', 'Tournoi'); } else say('Tu cires l\'armure de ton seigneur. Il dit que ton tour viendra.', 'n', 'Tournoi'); return; }
  const n = rnd(3, 6); let w = 0, gain = 0;
  for (let i = 0; i < n; i++) { if (chance(1 / (1 + Math.exp(-((perf - 55) / 7))))) { w++; gain += rnd(1500, 9000); } else { gain -= rnd(1000, 6000); if (chance(.03)) { die('dans les lices, la lance adverse ayant traversé ta visière. Comme le roi Henri II.'); return; } } }
  sp.rec.w += w; sp.rec.l += n - w; sp.rp = clamp((sp.rp || 0) + (w * 2 - n) * 4);
  fx({ money: gain });
  say(`Saison de tournois : ${w} victoire${w > 1 ? 's' : ''} en ${n} joutes. ${gain >= 0 ? `Rançons empochées (chevaux et armures des vaincus) : ${fmt(gain)}.` : `Tu as dû racheter ton cheval et ton armure : ${fmt(-gain)}.`}`, gain >= 0 ? 'g' : 'b', 'Tournoi');
}
function olympSeason(sp) {
  const p = S.p, y = yearNow(), perf = perfOf(sp);
  const olyY = y % 4 === 0;
  if (!olyY) { say('Entraînement au gymnase de la cité. Les prochains jeux d\'Olympie approchent.', 'n', 'Jeux'); return; }
  const ev0 = sp.pos || pick(SP.olymp.events); sp.pos = ev0;
  if (perf >= 70 && chance((perf - 60) / 40)) { sp.pal.push(`Olympionique (${ev0}) ${y < 0 ? -y + ' av. J.-C.' : y}`); p.fame = 100; p.flags.legend = 1; fx({ happy: 30, money: rnd(2000, 8000) }); say(`TU GAGNES ${ev0.toUpperCase()} À OLYMPIE ! Couronne d'olivier, statue dans ta cité, repas gratuits à vie.`, 'big', 'Jeux'); }
  else say(`Jeux d'Olympie : tu concours au ${ev0}. Tu repars sans couronne, mais bronzé·e.`, 'n', 'Jeux');
}
function retiredYear(sp) {
  const p = S.p;
  if (p.flags.lifestyle && p.money < 0 && !p.flags.broke) { p.flags.broke = 1; queue('sp_broke'); }
}

/* ---------- Dopage ---------- */
function dopeCheck(sp) {
  const p = S.p, y = yearNow(), D = SP[sp.id];
  sp.dope = Math.max(0, sp.dope - 1);
  if (y < 1966 || ANCIENT[D.kind]) return;
  const pr = y >= 2004 ? .3 : y >= 1999 ? .2 : .1;
  if (!chance(pr)) return;
  queue('sp_positive');
}

/* ---------- Actions de carrière ---------- */
function retireSport() {
  const p = S.p, sp = p.sport, D = SP[sp.id];
  sp.stage = 'ret'; sp.con = null; sp.offers = [];
  fx({ happy: 5 });
  queue('sp_reconv');
  return [`Tu prends ta retraite sportive après ${ans(sp.yrs)}. ${sp.pal.length ? `Palmarès : ${sp.pal.slice(-3).join(', ')}.` : 'Personne n\'a vraiment remarqué.'}`, 'n'];
}
function sportActions() {
  const p = S.p, sp = p.sport, D = SP[sp.id], k = D.kind, y = yearNow(), pro = sp.stage === 'pro', L = [];
  if (sp.stage === 'ret') {
    L.push({ n: 'Match des légendes', d: 'Pour la nostalgie', run: () => { if (lim('legend', 1)) return ['Ton genou dit non.', 'x']; fx({ happy: 6, health: -2 }); return ['Match des anciennes gloires : tu as couru 12 minutes et fait 200 selfies.', 'g']; } });
    if (y >= 1950 && p.fame >= 40 && !p.job) L.push({ n: 'Devenir consultant·e TV', d: 'Commenter ce que tu ne fais plus', run: () => reconv('tv') });
    return L;
  }
  L.push({ n: 'Entraînement intensif', d: 'Niveau en hausse, corps en compote', run: () => {
    if (sp.inj) return ['Tu es blessé·e. Le kiné t\'interdit de bouger.', 'x'];
    if (lim('sptrain', 3)) return ['Ton coach t\'oblige à te reposer.', 'x'];
    const g = trainGain(sp.id); sp.form = clamp(sp.form + rnd(3, 8)); fx({ health: -2, happy: 1 });
    return [`Séance d'enfer, niveau +${g}. ${trainLine(k, sp.id)}`, 'g'];
  } });
  if (!ANCIENT[k] && y >= 1980) L.push({ n: 'Stage de préparation mentale', d: `${fmt(Math.round(12000 * sportPay()))}, moins de pression et de blessures cette saison`, run: () => {
    if (lim('mental', 1)) return ['Ton psychologue du sport est déjà complet cette année.', 'x'];
    const e = pay(Math.round(12000 * sportPay())); if (e) return [e, 'x'];
    sp.mental = 2; fx({ happy: 5 });
    return ['Respiration, visualisation, gestion du stress : tu sors de ce stage avec la tête plus légère et les épaules moins crispées.', 'g'];
  } });
  L.push({ n: sp.light ? 'Repartir à fond' : 'Lever le pied cette saison', d: sp.light ? 'Retour à une préparation normale' : 'Moins de progression, bien moins de risque de blessure', run: () => { sp.light = !sp.light; return [sp.light ? 'Tu lèves le pied. Ton corps dit merci, ta progression un peu moins.' : 'Tu repars à fond, sans filet.', 'n']; } });
  if (k === 'folk' && D.pro && y >= D.pro.from && !pro && p.age >= D.start + 3) L.push({ n: fv(D.pro.seek, y) || 'Chercher un employeur', d: `Vivre ${D.art ? deArt(D.art) : 'de ton sport'}`, run: () => {
    if (lim('seek', 1)) return ['Tu as déjà fait le tour de tout le monde cette année.', 'x'];
    const o = makeOffers(sp.id, perfOf(sp)); if (!o.length) return [`Personne ne veut de toi pour l'instant. Rang actuel : ${lc1(folkRank(sp))}. Il faut monter encore.`, 'b'];
    sp.offers = o; queue('sp_offers', { why: 'Après avoir frappé à quelques portes' }); return ['', 'q'];
  } });
  (D.acts || []).filter(a => !a.ok || a.ok(sp, y)).forEach(a => L.push({ n: a.n, d: fv(a.d, y), danger: a.danger, run: () => a.run(sp, y) }));
  if (sp.stage === 'free' && (k === 'team' || k === 'cycling')) L.push({ n: 'Chercher un club', d: 'Ton agent (ou ta mère) passe des coups de fil', run: () => {
    if (lim('seek', 1)) return ['Tout le monde a déjà ton numéro.', 'x'];
    const o = makeOffers(sp.id, perfOf(sp) + (sp.agent ? 5 : 0)); if (!o.length) return ['Aucune réponse. Ton téléphone ne sonne que pour des promos de forfait.', 'b'];
    sp.offers = o; queue('sp_offers', { why: 'Après quelques coups de fil' }); return ['', 'q'];
  } });
  if (pro && k === 'team') L.push({ n: 'Demander un transfert', d: 'Forcer un départ', run: () => {
    if (lim('transfer', 1)) return ['Ton président ne répond plus à tes messages.', 'x'];
    const o = makeOffers(sp.id, perfOf(sp) + (sp.agent ? 4 : 0)); if (!o.length) return ['Aucun club n\'est intéressé. Ton agent a soudain beaucoup de réunions.', 'b'];
    sp.offers = o; queue('sp_offers', { why: 'Tu as demandé à partir' }); return ['', 'q'];
  } });
  if ((sp.stage === 'amateur' || sp.stage === 'formation') && ['tennis', 'combat', 'athletics'].includes(k) && p.age >= 16 && y >= D.proFrom) L.push({ n: 'Passer pro', d: 'Vivre de ton sport, ou essayer', run: () => { queue(k === 'combat' ? 'sp_propro' : k === 'athletics' ? 'sp_deal' : 'sp_gopro'); return ['', 'q']; } });
  if (k === 'tennis' && pro) L.push({ n: sp.coach ? 'Virer ton coach' : 'Engager un coach', d: sp.coach ? `Économiser ${fmt(70000 * sportPay())} par an` : `${fmt(70000 * sportPay())} par an, progression +`, run: () => { sp.coach = !sp.coach; if (sp.coach) { sp.form = clamp(sp.form + 10); return ['Tu engages un coach réputé. Il commence par critiquer ta façon de lacer tes chaussures.', 'g']; } return ['Tu te sépares de ton coach. Il garde ta raquette fétiche.', 'n']; } });
  if (pro && y >= 1960 && !ANCIENT[k] && k !== 'motor' && !D.noAgent) L.push({ n: sp.agent ? 'Te séparer de ton agent' : 'Prendre un agent', d: sp.agent ? 'Il prend 10 % de ton salaire' : 'Meilleurs contrats, 10 % de commission', run: () => { sp.agent = !sp.agent; return [sp.agent ? 'Tu signes avec un agent. Il a des lunettes de soleil à l\'intérieur et trois téléphones.' : 'Tu te passes d\'agent. Tu lis tes contrats toi-même, en diagonale.', 'n']; } });
  if (pro && sp.rival) L.push({ n: `Chercher la revanche sur ${sp.rival}`, d: 'Buzz garanti, forme en jeu', run: () => {
    if (lim('rivalmatch', 1)) return ['Vous ne vous affrontez pas deux fois la même saison.', 'x'];
    const win = chance(.5 + (p.fame - 50) / 300 + (hid('charm') - 50) / 400);
    p.fame = clamp(p.fame + (win ? 8 : 3));
    sp.form = clamp(sp.form + (win ? 4 : -6));
    return [win ? `Tu bats ${sp.rival} dans un choc attendu par tout le pays. La presse s'enflamme.` : `${sp.rival} prend le dessus cette fois. Tu ravales ta fierté devant les caméras.`, win ? 'g' : 'b'];
  } });
  if (pro && (k === 'combat')) L.push({ n: 'Camp d\'entraînement', d: `Forme +, ${fmt(8000 * sportPay())}`, run: () => { if (lim('camp', 1)) return ['Ton camp est déjà en cours.', 'x']; const e = pay(Math.round(8000 * sportPay())); if (e) return [e, 'x']; sp.form = clamp(sp.form + 18); fx({ health: 2 }); return ['Six semaines de camp à la montagne : footing à l\'aube, sparring, poulet-brocolis.', 'g']; } });
  if (pro && k === 'combat') L.push({ n: 'Clasher ton prochain adversaire', d: 'Buzz garanti, risque de mandale', run: () => { if (lim('clash', 1)) return ['La conférence de presse est déjà finie.', 'x']; p.fame = clamp(p.fame + rnd(3, 8)); if (chance(.3)) { fx({ health: -5 }); return ['Il t\'a giflé·e en pleine conférence de presse. La vidéo fait le tour du monde.', 'b']; } return ['Tu as traité sa mère de « moule à gaufres ». Ventes de billets +40 %.', 'g']; } });
  if (k === 'motor' && sp.stage !== 'pro') L.push({ n: 'Chercher des sponsors', d: `Budget sponsors : ${fmt(sp.spBudget || 0)}`, run: () => { if (lim('spons', 1)) return ['Tu as déjà fait le tour des PME de la région.', 'x']; const g = Math.round(rnd(5000, 60000) * (0.5 + p.fame / 60 + hid('charm') / 120) * sportPay()); sp.spBudget = (sp.spBudget || 0) + g; return [`Tu as convaincu ${pick(['un concessionnaire du coin', 'une marque de pneus', 'le fabricant de cuisines de ton oncle', 'une start-up de crypto un peu louche'])} : ${fmt(g)} de budget en plus.`, 'g']; } });
  if (pro && !ANCIENT[k] && y >= 1950) L.push({ n: 'Soigner ton image', d: 'Notoriété et sponsors en hausse', run: () => { if (lim('img', 2)) return ['Ton community manager est en burn-out.', 'x']; p.fame = clamp(p.fame + rnd(2, 6)); fx({ happy: 3 }); return [y >= 2008 ? pick(['Vidéo d\'entraînement torse nu : 400 000 likes.', 'Pub pour une marque de chips. Tu n\'en manges pas.', 'Tu as lancé ta propre ligne de chaussettes.']) : pick(['Interview dans L\'Équipe avec photo en survêtement.', 'Tu poses pour une pub de rasoir.']), 'g']; } });
  if (pro && !ANCIENT[k] && y >= 1960) L.push({ n: 'Donner une interview exclusive', d: 'Notoriété en jeu, risque de dérapage', run: () => {
    if (lim('interview', 1)) return ['Tu as déjà fait assez de presse cette année.', 'x'];
    if (chance(.72 + (hid('charm') - 50) / 300)) { p.fame = clamp(p.fame + rnd(4, 10)); fx({ happy: 3 }); return [pick(['Tu te montres touchant·e et drôle. Le clip devient viral.', 'Interview intime et sincère : le public te découvre sous un nouveau jour.', 'Tu racontes tes débuts avec simplicité. Tout le monde s\'attendrit.']), 'g']; }
    p.fame = clamp(p.fame - rnd(3, 9)); return [pick(['Une phrase sortie de son contexte fait polémique pendant une semaine.', 'Tu critiques un coéquipier sans le vouloir. L\'ambiance au vestiaire se glace.', 'Tu bafouilles pendant dix minutes. Le clip est très partagé, pour de mauvaises raisons.']), 'b'];
  } });
  if (pro && sp.con && sp.con.y > 1 && (k === 'team' || k === 'cycling' || k === 'rugby' || k === 'hand' || k === 'basket')) L.push({ n: 'Renégocier ton contrat', d: 'Risque de tension avec le club', run: () => {
    if (lim('renego', 1)) return ['Ton président ne veut plus en entendre parler cette année.', 'x'];
    const ok = chance(.4 + (perfOf(sp) - 60) / 200 + (sp.agent ? .15 : 0));
    if (ok) { sp.con.sal = Math.round(sp.con.sal * (1.15 + R() * .2) / 100) * 100; fx({ happy: 5 }); return ['Le club cède : nouvelle grille salariale. Ton agent exulte, ou toi, à défaut d\'agent.', 'g']; }
    sp.form = clamp(sp.form - 5); return ['Le président refuse net et te rappelle que tu es « sous contrat, point final ».', 'b'];
  } });
  if (sp.stage === 'pro' && p.age >= D.ret - 4 && !ANCIENT[k]) L.push({ n: 'Préparer ta reconversion', d: 'Formation en parallèle de ta carrière', run: () => {
    if (lim('reconvprep', 1)) return ['Tu as déjà entamé une formation cette année.', 'x'];
    sp.reconvReady = 1; fx({ happy: 2 });
    return ['Tu passes tes soirées à préparer un diplôme d\'entraîneur ou de consultant, en plus des entraînements. Un œil sur le terrain, un œil sur l\'après.', 'n'];
  } });
  if (pro && !ANCIENT[k] && (sp.con && sp.con.sal > 200000 || sp.spons > 100000)) L.push({ n: p.flags.lifestyle ? 'Calmer ton train de vie' : 'Mener la vie de star', d: p.flags.lifestyle ? `Tu dépenses ${fmt(p.flags.lifestyle)} par an` : 'Voitures, villas, entourage : bonheur +, compte −', run: () => {
    if (p.flags.lifestyle) { p.flags.lifestyle = 0; return ['Tu vends deux voitures et tu congédies ton « chargé d\'ambiance ». Ton conseiller financier pleure de joie.', 'g']; }
    p.flags.lifestyle = Math.round(((sp.con ? sp.con.sal : 0) + sp.spons) * .45); fx({ happy: 10 }); return ['Tu achètes une montre plus chère qu\'une maison et tu emmènes 12 potes à Dubaï. Tous les ans.', 'n'];
  } });
  if (pro && !ANCIENT[k] && y >= 1950 && !sp.dope) L.push({ n: 'Se doper', d: y < 1966 ? 'Ce n\'est pas encore interdit' : 'Gros boost, gros risque', danger: 1, run: () => { sp.dope = 2; fx({ happy: 3 }); return [pick(['Une petite « cure de vitamines » avec un médecin à la sacoche bien remplie.', 'Ton préparateur t\'a donné des pilules sans étiquette. Tu cours comme un guépard.']), 'n']; } });
  if (k === 'arena' && sp.stage === 'pro') L.push({ n: 'Haranguer la foule', d: 'Notoriété +, la missio devient plus probable', run: () => { if (lim('crowd', 1)) return ['Tu as déjà bombé le torse cette année.', 'x']; p.fame = clamp(p.fame + rnd(5, 12)); return ['Tu as fait le tour de l\'arène en levant ton glaive. Les femmes de sénateurs t\'envoient des fleurs.', 'g']; } });
  if (k === 'joust' && sp.stage === 'pro') L.push({ n: 'Faire forger une armure neuve', d: fmt(6000), run: () => { const e = pay(6000); if (e) return [e, 'x']; sp.form = clamp(sp.form + 15); return ['Une armure de Milan, ajustée au millimètre. Tu brilles comme une casserole neuve.', 'g']; } });
  L.push({ n: k === 'arena' ? 'Réclamer ta liberté' : 'Prendre ta retraite sportive', danger: 1, dis: k === 'arena' && sp.rec.w < 5, d: k === 'arena' && sp.rec.w < 5 ? 'Il faut au moins 5 victoires' : '', run: () => k === 'arena' ? (queue('sp_rudis'), ['', 'q']) : retireSport() });
  return L;
}
function reconv(kind) {
  const p = S.p, y = yearNow(), f = p.fame;
  const D0 = SP[p.sport.id];
  const J = { tv: [y >= 1990 ? `Consultant${G('', 'e')} ${pick(['Canal+', 'beIN Sports', 'L\'Équipe', 'DAZN', 'France Télévisions'])}` : 'Consultant·e radio', 40000 + f * 2500], coach: [D0.master ? gx(D0.master) : `Entraîneur${G('', 'e')} (${D0.n.toLowerCase()})`, 35000 + f * 1500], agent: [`Agent sportif`, 30000 + f * 3000], influ: ['Influenceur·se « ancien·ne pro »', 20000 + f * 4000] }[kind];
  const ready = p.sport.reconvReady;
  p.job = { id: 'reconv_' + kind, title: J[0], salary: Math.round(J[1] * (ready ? 1.15 : 1) * Math.max(.2, sportPay(y)) / 100) * 100, perf: 60, yrs: 0, lvl: 0, lvlYrs: 0, cat: 'crea' };
  fx({ happy: 6 });
  return [`Reconversion : tu deviens ${J[0].toLowerCase()} pour ${fmt(p.job.salary)} par an.${ready ? ' Ton diplôme préparé pendant ta carrière a fait la différence.' : ''} ${kind === 'tv' ? 'Tu dis « il faut mettre de l\'impact » toutes les trois phrases.' : kind === 'coach' ? (y < 1900 ? 'Tu prends des élèves. Tu cries enfin sur les autres.' : 'Tu passes tes diplômes d\'entraîneur. Tu cries enfin sur les autres.') : kind === 'agent' ? 'Tu prends 10 % sur des gamins de 17 ans. Le cycle continue.' : 'Tu fais des vidéos « je réagis à mes anciens matchs ».'}`, 'g'];
}

/* ---------- Championnat & club : classement, derby, transferts, identité ---------- */
const DERBIES = {
  'Olympique de Marseille': 'Paris Saint-Germain', 'Paris Saint-Germain': 'Olympique de Marseille',
  'Olympique lyonnais': 'AS Saint-Étienne', 'AS Saint-Étienne': 'Olympique lyonnais',
  'Real Madrid': 'FC Barcelone', 'FC Barcelone': 'Real Madrid',
  'Manchester United': 'Manchester City', 'Manchester City': 'Manchester United',
  'Arsenal': 'Tottenham', 'Tottenham': 'Arsenal',
  'AC Milan': 'Inter Milan', 'Inter Milan': 'AC Milan',
  'AS Rome': 'Lazio Rome', 'Lazio Rome': 'AS Rome',
  'Boston Celtics': 'Los Angeles Lakers', 'Los Angeles Lakers': 'Boston Celtics',
  'LDLC ASVEL': 'JDA Dijon'
};
function clubRivalName(sp) {
  if (sp.rivalClub !== undefined && sp.rivalClub !== null) return sp.rivalClub;
  const club = sp.con && sp.con.club; if (!club) return null;
  let riv = DERBIES[club];
  if (!riv) { const pool = (sp.leagueClubs || []).filter(c => c !== club); riv = pool.length ? pick(pool) : null; }
  sp.rivalClub = riv || null; return sp.rivalClub;
}
function leagueTableFor(sp) {
  const t = tierOf(sp), club = sp.con && sp.con.club;
  const base = (sp.leagueClubs && sp.leagueClubs.length ? sp.leagueClubs : (t ? t.clubs(yearNow()) : [])).slice();
  if (club && !base.includes(club)) base.unshift(club);
  if (!base.length) return [];
  const finish = Math.max(1, Math.min(base.length, sp.leagueFinish || Math.ceil(base.length / 2)));
  const others = shuffle(base.filter(c => c !== club));
  const out = []; let pts = 20 + (base.length - finish) * 3 + rnd(0, 4);
  for (let i = 1; i <= base.length; i++) {
    const c = i === finish ? club : others.shift();
    if (c) out.push({ club: c, pts: Math.max(0, pts), me: c === club });
    pts = Math.max(0, pts - rnd(1, 4));
  }
  return out;
}
const RUMOR_T = (a, b) => pick([
  `${a} discute avec un agent pour faire venir un renfort en provenance de ${b}.`,
  `Rumeur : ${a} viserait un crack formé à ${b}.`,
  `${b} dément tout contact avec ${a} au sujet de son capitaine.`,
  `Le président de ${a} active ses réseaux pour un joueur de ${b}, selon la presse locale.`,
  `${a} et ${b} négocieraient un échange surprise, d'après une rumeur non confirmée.`
]);
function transferRumors(sp) {
  const club = sp.con && sp.con.club, clubs = (sp.leagueClubs || []).filter(c => c !== club);
  if (clubs.length < 2) return [];
  const pool = shuffle(clubs), n = Math.min(4, pool.length);
  const out = [];
  for (let i = 0; i < n; i++) { const a = pool[i], b = pick(pool.filter(c => c !== a)) || club; out.push(RUMOR_T(a, b)); }
  return out;
}
const CLUB_COLORS = ['rouge et blanc', 'bleu et blanc', 'vert et blanc', 'noir et jaune', 'bleu marine', 'grenat et bleu', 'orange et noir', 'violet', 'bleu ciel'];
const CLUB_NICK = ['les Lions', 'les Diables', 'les Canaris', 'les Aiglons', 'les Sang et Or', 'les Vert et Blanc', 'les Rouge et Bleu', 'les Guerriers'];
function clubIdentity(club) {
  const h = hashStr(club);
  return { founded: 1890 + (h % 110), nick: CLUB_NICK[h % CLUB_NICK.length], colors: CLUB_COLORS[(h >> 3) % CLUB_COLORS.length], fans: 5000 + (h % 60000) };
}
function playDerby(sp, riv) {
  const p = S.p;
  if (lim('derby', 1)) return ['Le choc de la saison est déjà passé.', 'x'];
  const win = chance(.5 + (perfOf(sp) - 60) / 150 + (hid('charm') - 50) / 400);
  p.fame = clamp(p.fame + (win ? 10 : 4)); sp.form = clamp(sp.form + (win ? 5 : -5));
  return [win ? `DERBY GAGNÉ contre ${riv} ! Le stade est en folie, tu es porté${p.gender === 'F' ? 'e' : ''} en triomphe.` : `Derby perdu contre ${riv}. Les ultras ne te parlent plus pendant une semaine.`, win ? 'big' : 'b'];
}
