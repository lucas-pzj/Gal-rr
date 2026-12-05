/* ===== GALÈRE v3.3 — pouvoir (2/4) : le mode royal (histoire alternative) et l'art de gouverner ===== */
/* S.realm  : ta lignée (dynastie, monarque en place, règnes de l'histoire alternative, état du royaume).
   S.alt    : pays dont l'Histoire politique réelle s'efface, pour de bon (ta lignée règne, ou tu as pris le pouvoir).
   S.altReg : régime de l'histoire alternative quand ta lignée ne règne plus ('rep') ou après ton coup d'État ('dict').
   S.gov    : le pays (ou le clan) que tu gouvernes quand tu es élu·e ou nommé·e à la tête de l'exécutif. */
const RESTORED = { FR: { mon: ['roi des Français', 'reine des Français'], heir: ['prince royal', 'princesse royale'], kid: ['prince d\'Orléans', 'princesse d\'Orléans'], realm: 'le royaume de France', res: 'le palais des Tuileries' },
  def: { mon: ['roi', 'reine'], heir: ['prince héritier', 'princesse héritière'], kid: ['prince', 'princesse'], realm: 'le royaume', res: 'le palais royal' } };
const ELITE_LBL = { clan: 'Anciens du clan', tribu: 'Guerriers', rome: 'Légions', abs: 'Noblesse', const: 'Parlement', parl: 'Gouvernement', emir: 'Grandes familles', dict: 'Armée', rep: 'Parlement', loc: 'Notables' };
const POW_LBL = { clan: 'Pouvoir du chef', tribu: 'Royauté guerrière', rome: 'Pouvoir impérial', abs: 'Monarchie absolue', const: 'Monarchie constitutionnelle', parl: 'Monarchie parlementaire (rôle surtout symbolique)', emir: 'Émirat', dict: 'Pouvoir personnel', rep: 'République' };
const JP_ERAS = ['Kōmyō', 'Shinsei', 'Eiwa', 'Taian', 'Seika', 'Reigen'];
const EXIL = { FR: ['GB', 'BE', 'CH', 'ES'], GB: ['FR', 'BE'], ES: ['PT', 'FR'], PT: ['BR', 'ES', 'FR'], DE: ['CH', 'BE', 'GB'], BE: ['FR', 'GB', 'CH'], BR: ['PT', 'FR'], JP: ['US', 'GB'], TH: ['GB', 'FR'], MA: ['FR', 'ES'], SN: ['FR', 'MA'], AE: ['GB', 'FR'], CH: ['FR'] };
const lcT = t => /^(César|Augusta|Madame|Kronprinz)/.test(t) ? t : lc1(t);
const inRes = r => /^(un|une) /.test(r) || /hutte|maison ronde|halle/.test(r) ? 'dans ' + r : aArt(r);
function royalAvail(cc, y) {
  if (!reachable(cc, y)) return { ok: false, why: 'Ce pays est hors d\'atteinte à cette date.' };
  const D = dynAt(cc, y);
  if (!D) return { ok: false, why: cc === 'CH' ? 'La Suisse n\'a jamais eu de roi. Elle a des cantons, des banques et un chocolat excellent.' : ['US', 'CA', 'AU'].includes(cc) ? 'Pas de famille royale dans ce pays.' : 'Aucune famille régnante ici à cette date.' };
  if (D.closed) return { ok: false, why: D.closed };
  return { ok: true, D, pre: !!D.pre };
}
function rDyn() { const R = S && S.realm; if (!R) return null; if (R.cust) return R.cust; const D = (DYN[R.cc] || [])[R.dk]; return R.restored ? Object.assign({}, D, RESTORED[R.cc] || RESTORED.def) : D; }
function rT(key, g, y = yearNow()) { const D = rDyn(); if (!D || !D[key]) return ''; const t = D[key], pair = Array.isArray(t) ? t : [t, t]; return dv(g === 'F' ? pair[1] : pair[0], y); }
const monName = m => !m ? '' : m.num ? rn(m.n, m.num, m.f) : m.n;
const noNum = D => !D || D.nonum || D.list === 'ROME' || ['clan', 'tribu'].includes(dv(D.pow));
function regnalNext(n) {
  const R = S.realm, D = rDyn(); if (noNum(D)) return 0;
  const L = KINGS[D && D.list ? D.list : R.cc] || [];
  let mx = 0;
  const nm = s => s.replace(/s$/, '');
  for (const k of L) if (nm(k.n) === nm(n) && k.a < R.y0) mx = Math.max(mx, k.num);
  for (const c of R.chain) if (nm(c.n) === nm(n) && c.num) mx = Math.max(mx, c.num);
  return mx + 1;
}
const isRoyal = () => !!(S && S.p.royal && !S.p.royal.renounced && S.realm);
const isMonarch = () => !!(isRoyal() && S.realm.mon && S.realm.mon.who === 'player');
const famRules = () => !!(S.realm && !S.realm.pre && S.realm.cc === S.p.country);
const majority = () => S.realm && S.realm.cc === 'FR' ? 13 : 18;
/* Ordre de succession : loi salique (hommes seuls), primogéniture masculine, ou absolue */
function lawOrder(L, law) { return L.filter(x => law !== 'salic' || x.gender === 'M').sort((a, b) => (law === 'male' && a.gender !== b.gender ? (a.gender === 'M' ? -1 : 1) : 0) || b.age - a.age); }
function royalRank() {
  const R = S.realm, p = S.p; if (!isRoyal() || p.royal.abdic) return null;
  if (R.mon.who === 'player') return 0;
  if (R.mon.who === 'kid') return null;
  const L = [{ me: 1, gender: p.gender, age: p.age }].concat(rels('sib').filter(r => !(R.mon.who === 'rel' && r.id === R.mon.rid)));
  const i = lawOrder(L, R.law).findIndex(x => x.me); return i < 0 ? null : i + 1 + (R.mon.who === 'npc' ? 1 : 0);
}
function royalTitle() {
  const p = S.p, R = S.realm; if (!p.royal || !R) return '';
  if (p.royal.renounced) return G('Ancien prince', 'Ancienne princesse');
  if (p.royal.abdic) return G('Ancien ', 'Ancienne ') + rT('mon', p.gender);
  let T;
  if (R.mon.who === 'player') T = rT('mon', p.gender) + (R.regent ? ' (sous régence)' : '');
  else if (royalRank() === 1) T = rT('heir', p.gender);
  else T = p.royal.apan || rT('kid', p.gender);
  if (R.fell) T += p.country !== R.cc ? ' (en exil)' : ' (sans couronne)';
  return T;
}
const monRel = () => S.realm && ['rel', 'kid'].includes(S.realm.mon.who) ? S.p.rels.find(r => r.id === S.realm.mon.rid) : null;
function monarchLine() {
  const R = S.realm; if (!R) return ''; const m = R.mon, r = monRel();
  if (m.who === 'player') return `Toi, ${monName(m)}`;
  const who = r ? (r.type === 'parent' ? (m.f ? 'ta mère' : 'ton père') : r.type === 'kid' ? (m.f ? 'ta fille' : 'ton fils') : (m.f ? 'ta sœur' : 'ton frère')) : m.nev ? (m.f ? 'ta nièce' : 'ton neveu') : (m.f ? 'une cousine' : 'un cousin');
  return `${monName(m)} (${who})`;
}
/* ---------- Naissance royale ---------- */
function royalBirth(o) {
  const p = S.p, y = yearNow(), cc = p.country, A = royalAvail(cc, y); if (!A.ok) return false;
  const D = A.D, dk = DYN[cc].indexOf(D), sur = dv(D.sur, y), pow = dv(D.pow, y);
  const dad = rels('parent').find(r => r.gender === 'M'), mom = rels('parent').find(r => r.gender === 'F'); if (!dad || !mom) return false;
  const K = D.pre ? null : realKing(cc, y, D), qr = !!(K && K.f), mr = qr ? mom : dad, consort = qr ? dad : mom;
  const pickN = f => pick(f ? (D.namesF || D.names) : D.names);
  if (D.numOnly) mr.first = D.names[0]; else if (K) mr.first = K.n; else if (D.names) mr.first = pickN(qr);
  if (D.names && !qr && consort.gender === 'F' && D.namesF) consort.first = pick(D.namesF);
  if (sur) { dad.last = sur; mom.last = sur; p.last = sur; rels('sib').forEach(s => s.last = sur); }
  /* le plus souvent, tu es l'aîné·e de la fratrie (ou du moins le premier dans l'ordre de succession) */
  const law0 = dv(D.law, y);
  if (o.sibs == null && chance(.75) && !(law0 === 'salic' && p.gender === 'F')) { const ord = lawOrder([{ me: 1, gender: p.gender, age: p.age }].concat(rels('sib')), law0), i = ord.findIndex(x => x.me); const out = ord.slice(0, i); p.rels = p.rels.filter(r => !out.includes(r)); }
  if (D.names && !D.numOnly) rels('sib').forEach(s => { s.first = pickN(s.gender === 'F'); });
  if (!o.first && D.names && !D.numOnly) p.first = pickN(p.gender === 'F');
  if (mr.age < 22) mr.age = rnd(22, 40);
  S.realm = { cc, dk, y0: y, h: dv(D.h, y), pre: !!D.pre, pow, law: dv(D.law, y), chain: [], war: null, ref: {}, restored: false, cust: null, regent: false, fell: null,
    mon: { who: 'rel', rid: mr.id, n: mr.first, num: 0, f: qr, since: y - rnd(0, 12) },
    st: { pop: rnd(40, 70), elite: rnd(45, 75), fin: rnd(35, 70), stab: rnd(45, 75) } };
  S.realm.mon.num = K ? K.num : D.pre ? 0 : regnalNext(mr.first);
  if (!D.pre) S.alt = cc;
  S.altReg = null;
  p.wealth = 3; p.royal = { pop: rnd(45, 70), apan: null, renounced: false };
  mr.job = rT('mon', mr.gender);
  consort.job = qr ? (pow === 'clan' ? 'compagnon de la cheffe' : 'prince consort') : pow === 'clan' ? 'compagne du chef' : D.pre ? 'épouse du prétendant' : rT('mon', 'F');
  if (royalRank() !== 1 && D.appanage && p.gender === 'M') p.royal.apan = pick(D.appanage);
  /* résidence, ou exil pour les prétendants */
  const exile = D.exile || (cc === 'FR' && D.pre && y >= 1886 && y <= 1949 ? 'BE' : null);
  if (exile && reachable(exile, y)) { p.country = exile; p.city = pick(placeInfo(exile, y).cities); p.dep = null; p.depOf = null; if (!p.lived.includes(exile)) p.lived.push(exile); p.permit = { type: 'famille', long: true }; }
  else if (cc === 'FR' && y >= 476 && !D.pre) { const v = y >= 1682 && y < 1790; p.city = v ? 'Versailles' : 'Paris'; p.dep = v ? '78' : '75'; p.depOf = p.city; }
  else if (cc === 'FR' && y > -28 && y < 476) { p.city = 'Lugdunum'; p.dep = null; p.depOf = null; }
  const res = dv(D.res, y), when = y < -3000 ? `, ${yearLabel(y)}` : `, en ${yearLabel(y)}`;
  say(`Tu es ${G('né', 'née')} ${inRes(res)}${when}${/\.$/.test(when) ? '' : '.'} Tu t'appelles ${p.first}${sur ? ' ' + sur : ''}, et tu es ${lcT(royalTitle())}.`, 'big', 'Naissance royale');
  say(D.pre ? `Ton père, ${mr.first}, est ${mr.job} : ta famille n'a plus de trône, seulement des souvenirs, des portraits et des partisans.${exile ? ' Elle vit en exil.' : ''}`
    : `${qr ? 'Ta mère' : 'Ton père'} règne : ${monName(S.realm.mon)}, ${mr.job}. ${qr ? 'Ton père' : 'Ta mère'}, ${consort.first}, est ${consort.job}. ${pow === 'clan' ? 'Ta famille dirige le clan.' : `Dynastie : ${S.realm.h}.`}`, 'n', 'Naissance royale');
  say(pick(pow === 'clan' ? ['Le chaman a dansé toute la nuit pour ta naissance. Il a fini par tomber dans le feu.', 'Tu as droit à la peau de bête la plus chaude de la grotte. Privilège de naissance.']
    : D.pre ? ['Ta famille attend son retour au pouvoir depuis des générations. Elle attend en buvant du thé.', 'Des fidèles viennent baiser ta petite main. Tu leur vomis dessus.']
      : y < 1800 ? ['Toute la cour a assisté à l\'accouchement, comme le veut la tradition. Ta mère n\'a pas apprécié.', 'Les canons tirent cent un coups pour ta naissance. Tu pleures cent une fois.', 'On t\'a donné une nourrice, un précepteur et douze serviteurs avant ton premier mois.']
        : ['Les journalistes campent devant la maternité. Ta première photo fait la une.', 'Des milliers de cartes de félicitations arrivent au palais. Ton père n\'en lit aucune.']), 'n', 'Naissance royale');
  if (!D.pre && y >= 476) say(`À partir de ta naissance, l'Histoire politique réelle ${deArt(dv(D.realm, y))} s'efface : c'est celle de ta lignée qui s'écrit.`, 'n', 'Histoire alternative');
  return true;
}
/* ---------- Succession ---------- */
function reignEnds(m, y = yearNow()) { S.realm.chain.push({ n: m.n, num: m.num, f: m.f, from: m.since, to: y }); }
const jpEra = () => S.realm.cc === 'JP' && noNum(rDyn());
function npcMon(rel) { const D = rDyn(), n = jpEra() ? pick(JP_ERAS) : D && D.names ? pick(D.names) : npc('M', 20, 40).first; return { who: 'npc', n, num: regnalNext(n), f: false, since: yearNow(), age: rnd(18, 45), nev: !!rel }; }
function succession(why) {
  const R = S.realm, p = S.p, y = yearNow(), old = R.mon;
  reignEnds(old, y);
  if (old.who === 'kid') {
    const h = lawOrder(rels('kid').filter(k => k.id !== old.rid), R.law)[0];
    R.mon = h ? { who: 'kid', rid: h.id, n: h.first, num: regnalNext(h.first), f: h.gender === 'F', since: y } : npcMon();
    say(`${why || ''}${h ? `${ag(h, 'Ton fils', 'Ta fille')} ${h.first} devient ${monName(R.mon)}.` : `La couronne passe à une branche cousine : ${monName(R.mon)}.`}`, 'big', 'Couronne');
    return;
  }
  /* un frère ou une sœur qui régnait laisse souvent des enfants */
  if (old.who === 'rel' && old.sib && (old.age || 30) >= 25 && chance(.6)) { R.mon = npcMon(true); say(`${why || ''}${old.f ? 'Sa fille' : 'Son fils'} ${R.pre ? 'devient chef de la maison' : 'monte sur le trône'} : ${monName(R.mon)}, ${R.mon.f ? 'ta nièce' : 'ton neveu'}.`, 'big', 'Couronne'); return; }
  const L = [];
  if (!p.royal.renounced && !p.royal.abdic && !S.dead) L.push({ me: 1, gender: p.gender, age: p.age });
  rels('sib').forEach(r => { if (!(old.who === 'rel' && r.id === old.rid)) L.push(r); });
  const nx = lawOrder(L, R.law)[0];
  if (nx && nx.me) return becomeMonarch(why);
  if (nx) {
    const rn0 = jpEra() ? pick(JP_ERAS) : nx.first;
    R.mon = { who: 'rel', sib: 1, rid: nx.id, n: rn0, num: regnalNext(rn0), f: nx.gender === 'F', since: y, age: nx.age };
    const how = R.pre ? `devient chef de la maison${monName(R.mon) !== nx.first ? ` (${monName(R.mon)} pour ses partisans)` : ''}` : monName(R.mon) !== nx.first ? `monte sur le trône sous le nom de ${monName(R.mon)}` : `devient ${lcT(rT('mon', nx.gender))}`;
    say(`${why || ''}${ag(nx, 'Ton frère', 'Ta sœur')} ${nx.first} ${how}. Toi, tu ${royalRank() === 1 ? `deviens ${lcT(rT('heir', p.gender))}` : 'restes dans son ombre'}.`, 'big', 'Couronne');
  } else {
    R.mon = npcMon();
    say(`${why || ''}Aucun héritier possible dans ta branche${R.law === 'salic' && p.gender === 'F' ? ' (la loi salique écarte les femmes)' : ''} : ${R.pre ? 'la tête de la maison' : 'la couronne'} passe à un cousin, ${monName(R.mon)}.`, 'big', 'Couronne');
  }
}
function becomeMonarch(why) {
  const R = S.realm, p = S.p, y = yearNow();
  R.mon = { who: 'player', n: p.first, num: 0, f: p.gender === 'F', since: y };
  R.regent = p.age < majority();
  if (why) say(`${why}${R.pre ? 'Te voilà chef de la maison.' : R.pow === 'clan' ? 'Te voilà à la tête du clan.' : 'Le trône est à toi.'}`, 'big', 'Couronne');
  queue('roy_couronne');
}
/* ---------- La vie du royaume, année après année ---------- */
function realmDrift(G0, y) {
  const st = G0.st;
  st.pop = clamp(st.pop + (50 - st.pop) * .08 + rnd(-5, 4) - (G0.war ? 2 : 0));
  st.elite = clamp(st.elite + (55 - st.elite) * .06 + rnd(-4, 4));
  st.fin = clamp(st.fin + rnd(-6, 4) - (G0.war ? 8 : 0) + (G0.pow === 'parl' || G0.kind === 'rep' ? 2 : 0));
  st.stab = clamp(st.stab + (55 - st.stab) * .08 + rnd(-4, 4) - (st.fin < 15 ? 6 : 0));
  if (G0.war) {
    const onFront = !!(G0.war.wid && S.p.mil && S.p.mil.war === G0.war.wid);
    const hadYear = (G0.war.y || 0) > 0;
    G0.war.y = (G0.war.y || 0) + 1;
    /* Tant que tu es toi-même au front, la guerre se joue en vrai (guerre.js) : pas de couperet statistique qui te sort du combat */
    if (onFront) { stDelta(G0, { fin: -5 }); }
    else if (hadYear) {
      const pw = .4 + (st.elite - 50) / 180 + (st.fin - 50) / 300 + luck() * .2 + (G0.war.lead ? .1 : 0);
      if (chance(pw)) { stDelta(G0, { pop: 12, stab: 6 }); say(`Victoire contre ${G0.war.foe} ! ${pick(['Les cloches sonnent dans tout le pays.', 'Le peuple acclame ses soldats, du moins ceux qui reviennent.', 'Tu gagnes une province, un traité et une statue équestre.'])}`, 'big', 'Guerre'); if (chance(.6)) { say(`Paix signée avec ${G0.war.foe}.`, 'g', 'Guerre'); closeRulerWar(G0); } }
      else { stDelta(G0, { pop: -12, fin: -8, stab: -8 }); say(`Défaite face ${aArt(G0.war.foe)}. ${pick(['Les veuves défilent devant le palais.', 'Une province est perdue. Les caricaturistes s\'en donnent à cœur joie.', 'L\'armée recule en désordre, les impôts avancent en bon ordre.'])}`, 'b', 'Guerre'); if (chance(.4)) { say(`Paix humiliante avec ${G0.war.foe}.`, 'b', 'Guerre'); closeRulerWar(G0); stDelta(G0, { pop: -5 }); } }
    }
  }
}
function revolutionRisk(G0, y) {
  const st = G0.st, base = y < 1700 ? .004 : y < 1789 ? .012 : y < 1871 ? .035 : y < 1950 ? .02 : .008;
  const m = { const: .5, parl: .12, abs: 1, rome: 1.4, clan: .5, tribu: .7, emir: .4, dict: 1.6, rep: .15 }[G0.pow || G0.kind] || 1;
  return base * m * (1 + Math.max(0, 50 - st.pop) / 12) * (st.fin < 20 ? 1.6 : 1) * (st.stab < 30 ? 1.5 : 1);
}
function royalYear() {
  const p = S.p, R = S.realm, y = yearNow(); if (!R || !p.royal || S.dead || p.royal.renounced) return;
  /* le monarque en place est-il toujours vivant ? */
  if (R.mon.who === 'rel' || R.mon.who === 'kid') { const r = monRel(); if (!r || !r.alive) succession(`${monName(R.mon)} est mort${R.mon.f ? 'e' : ''}. `); else R.mon.age = r.age; }
  else if (R.mon.who === 'npc') { R.mon.age = (R.mon.age || 40) + 1; if (chance(R.mon.age > 70 ? .15 : R.mon.age > 55 ? .06 : .02)) succession(`${monName(R.mon)} est mort${R.mon.f ? 'e' : ''}. `); }
  if (S.dead) return;
  if (R.regent && p.age >= majority() && R.mon.who === 'player') { R.regent = false; say(`Tu es ${G('majeur', 'majeure')} : fin de la régence. Tu gouvernes enfin ${G('seul', 'seule')}. Le régent fait la tête.`, 'big', 'Couronne'); }
  if (p.age >= 17 && p.age <= 35 && !rels('spouse|lover').length && y > -3000 && chance(.2)) queue('roy_mariage');
  if (R.pre) { if (p.age >= 18 && chance(.08)) queue('roy_fideles'); return; }
  realmDrift(R, y);
  const mN = monName(R.mon);
  if (R.mon.who !== 'player' && famRules() && chance(.15)) say(pick(y < 1850 ? [`${mN} a levé un nouvel impôt. Le peuple grince.`, `${mN} a donné une fête somptueuse. Le trésor grince.`, `La cour murmure que ${mN} a ${R.mon.f ? 'un nouveau favori' : 'une nouvelle favorite'}.`, `${mN} a fait pendre trois braconniers pour l'exemple.`]
    : [`${mN} a inauguré un pont. Le ruban a résisté aux ciseaux pendant une minute entière.`, `Les journaux à scandale prêtent à ${mN} ${R.mon.f ? 'un amant' : 'une maîtresse'}. Le palais dément, donc c'est vrai.`, `${mN} a prononcé un discours de Nouvel An. Ta grand-tante s'est endormie devant.`, `${mN} a fêté son anniversaire : vingt et un coups de canon et un gâteau de trois mètres.`]), 'n', 'Cour');
  if (!famRules()) return;
  if (R.mon.who === 'player' && R.regent) { if (chance(.12)) say(pick(['Le régent prend toutes les décisions et toi, on te laisse jouer avec un cerceau.', 'Le conseil de régence s\'est encore disputé devant toi. Tu as tout noté pour plus tard.']), 'n', 'Régence'); return; }
  if (chance(revolutionRisk(R, y))) queue('roy_revolution');
  else if (R.mon.who === 'player' && chance(.035 + (R.pow === 'rome' ? .05 : 0))) queue('roy_assassin');
  if (R.mon.who === 'player' && R.st.fin < 12 && !['clan', 'tribu'].includes(R.pow) && chance(.5)) queue('roy_faillite');
  if (R.mon.who === 'player' && p.age >= 30 && !rels('kid').length && chance(.15)) say(pick(['Toute la cour s\'inquiète : toujours pas d\'héritier. Les ambassadeurs comptent sur leurs doigts.', 'Le clergé, le peuple et ta belle-mère te réclament un héritier. Dans cet ordre.']), 'n', 'Cour');
}
/* ---------- Gouverner (rois, élus et dictateurs) ---------- */
/* De vraies nations, tirées de la carte du monde (worldmap.js) : qui existe à côté de toi, à cette époque précise */
function realFoes(cc = S.p.country, y = yearNow()) {
  if (typeof worldStateAt !== 'function' || typeof WREG === 'undefined' || !WREG_IX[cc]) return null;
  const st = worldStateAt(y), mineCol = (st.own[cc] || ['', ''])[1];
  const clean = n => n.split(/[,(:]/)[0].trim();
  const bad = /peuples premiers|peuples aborig|peuples amérindien|royaumes ouest-africains|royaume du mali|empire du mali|empire songha|tribus|clans?\b/i;
  const names = [...new Set(WREG.map(r => st.own[r.id]).filter(o => o && o[1] !== mineCol).map(o => clean(o[0])))].filter(n => n && !bad.test(n));
  return names.length ? names : null;
}
const FOES = cc => { const y = yearNow(); if (y < -3000) return ['le clan de la Rivière', 'les Mangeurs de Moelle', 'le clan du Grand Cerf'];
  return realFoes(cc, y) || (y < 476 ? ['les tribus voisines', 'les Germains', 'les Parthes', 'les pirates'] : cc !== 'FR' ? (y < 2035 ? ['le royaume voisin', 'l\'empire rival', 'une coalition étrangère'] : ['la colonie martienne rebelle', 'une coalition d\'IA souveraines']) :
    y < 987 ? ['les Saxons', 'les Lombards', 'les Vikings', 'les Avars'] : y < 1454 ? ['le roi d\'Angleterre', 'le comte de Flandre', 'l\'empereur germanique'] : y < 1701 ? ['l\'Espagne des Habsbourg', 'l\'Empire', 'l\'Angleterre', 'la Savoie'] : y < 1816 ? ['l\'Angleterre', 'l\'Autriche', 'la Prusse', 'la Russie'] : y < 1946 ? ['la Prusse', 'l\'Allemagne', 'l\'Autriche', 'l\'Italie'] : y < 2035 ? ['une puissance rivale', 'un régime hostile'] : ['la colonie martienne rebelle', 'une coalition d\'IA souveraines']); };
/* Déclarer une guerre pour de vrai : elle entre dans le même moteur que les guerres historiques (guerre.js),
   avec de vraies escarmouches dès le mois suivant si tu (ou tes soldats de métier) y participez. */
function rulerDeclareWar(G0, foe) {
  const y = S.date.y, m = S.date.m, id = 'ruler_' + y + '_' + Math.floor(Math.random() * 9000 + 1000);
  S.dw = S.dw || {};
  const w = { id, cc: S.p.country, n: `la guerre contre ${foe}`, foe, from: [y, m], to: [y + rnd(2, 6), m],
    sty: wSty(null, y), mob: y >= -3000 ? { s: 'M', a: [18, 45], p: .06 } : undefined, vol: 1, pro: y >= 1100 ? 1 : 0,
    sold: y < -3000 ? 'guerrier' : y < 476 ? 'légionnaire' : y < 1494 ? 'homme d\'armes' : 'soldat',
    ld: .04, br: .028, bg: .0015, bat: [], death: ['au combat, contre ' + foe + '.'], rel: `pendant la guerre contre ${foe}.`, home: {} };
  S.dw[id] = w;
  G0.war = { foe, y: 0, wid: id };
  return w;
}
function closeRulerWar(G0) {
  if (G0.war && G0.war.wid && S.dw && S.dw[G0.war.wid]) { const w = S.dw[G0.war.wid]; w.to = [S.date.y, S.date.m]; }
  G0.war = null;
}
/* Prendre toi-même la tête des troupes : tu rejoins la guerre pour de vrai, au grade de chef suprême des armées.
   À partir de là, le moteur normal des guerres (guerre.js) prend le relais chaque mois : vraies escarmouches, blessures, gloire. */
function rulerLeadFront(G0) {
  const p = S.p; if (!G0.war || !G0.war.wid || !S.dw || !S.dw[G0.war.wid]) return ['Il n\'y a pas de front à prendre pour l\'instant.', 'x'];
  const w = S.dw[G0.war.wid]; G0.war.lead = 1;
  if (p.mil && p.mil.war === w.id) return ['Tu es déjà à la tête de tes troupes, au front.', 'x'];
  /* La date de fin de la guerre a été tirée au hasard à la déclaration (2 à 6 ans) : si tu prends le
     commandement longtemps après, elle peut déjà être dépassée. Sans ça, le moteur te renvoyait chez toi
     dès le mois suivant, sans le moindre combat, et comme la guerre restait « en cours » pour le royaume,
     reprendre la lance rejouait la même scène en boucle. On repousse donc l'échéance pour te laisser vraiment combattre. */
  if (typeof ym === 'function' && typeof YM === 'function' && ym() >= YM(w.to)) w.to = [S.date.y + rnd(2, 6), S.date.m];
  const arm = pick(typeof armsFor === 'function' ? armsFor(w) : ['inf']);
  warJoin(w, arm, { rk: (RANKS[wSty(w)] || RANKS.mod).length - 1 });
  milName();
  return [`Tu pars toi-même à la tête de tes armées, ${lc1(rkName())} en personne. ${pick(['Les soldats n\'en reviennent pas de te voir au front.', 'Les généraux s\'arrachent les cheveux, le peuple t\'acclame.', 'Ton étendard flotte devant les premières lignes.'])}`, 'big'];
}
const REFORMS = [
  { id: 'serfs', t: 'le servage est aboli', n: 'Abolir le servage', a: 1100, b: 1789, pop: 12, elite: -10 }, { id: 'culte', t: 'la liberté de culte est proclamée', n: 'Proclamer la liberté de culte', a: 1550, b: 1789, pop: 5, elite: -5, stab: 5 },
  { id: 'torture', t: 'la torture judiciaire est abolie', n: 'Abolir la torture judiciaire', a: 1700, b: 1788, pop: 4, elite: -2 }, { id: 'esclavage', t: 'l\'esclavage est aboli dans les colonies', n: 'Abolir l\'esclavage dans les colonies', a: 1780, b: 1848, pop: 6, fin: -5, elite: -4 },
  { id: 'suffrage', t: 'le suffrage universel masculin est instauré', n: 'Accorder le suffrage universel masculin', a: 1800, b: 1848, pop: 10, elite: -8 }, { id: 'ecole', t: 'l\'école devient gratuite et obligatoire', n: 'Rendre l\'école gratuite et obligatoire', a: 1830, b: 1882, pop: 8, fin: -8 },
  { id: 'femmes', t: 'les femmes obtiennent le droit de vote', n: 'Donner le droit de vote aux femmes', a: 1880, b: 1944, pop: 7, elite: -3 }, { id: 'conges', t: 'les congés payés sont instaurés', n: 'Instaurer les congés payés', a: 1900, b: 1936, pop: 10, fin: -6, elite: -4 },
  { id: 'secu', t: 'la sécurité sociale est créée', n: 'Créer une sécurité sociale', a: 1900, b: 1945, pop: 12, fin: -12 }, { id: 'peine', t: 'la peine de mort est abolie', n: 'Abolir la peine de mort', a: 1850, b: 1981, pop: -2, elite: 3, stab: 2 },
  { id: 'majorite', t: 'la majorité passe à 18 ans', n: 'Abaisser la majorité à 18 ans', a: 1950, b: 1974, pop: 5 }, { id: 'mariage', t: 'le mariage est ouvert à tous les couples', n: 'Ouvrir le mariage à tous les couples', a: 1990, b: 2013, pop: 3, stab: -2 },
  { id: 'revenu', t: 'le revenu universel est instauré', n: 'Instaurer un revenu universel', a: 2030, b: 99999, pop: 10, fin: -15 }, { id: 'robots', t: 'les robots paient désormais des impôts', n: 'Taxer les robots', a: 2040, b: 99999, fin: 10, elite: -8, pop: 3 }
];
const BUILD = (y, k) => y < -3000 ? 'Peindre une grotte sacrée' : y < -52 ? 'Fortifier l\'oppidum' : y < 476 ? 'Construire des thermes et un aqueduc' : y < 1450 ? 'Bâtir une cathédrale' : y < 1790 ? (k === 'loc' ? 'Paver les rues et bâtir des halles' : 'Bâtir un château somptueux') : y < 1900 ? (k === 'loc' ? 'Construire une mairie et un lavoir' : 'Percer des boulevards et des chemins de fer') : y < 2035 ? (k === 'loc' ? 'Construire une médiathèque et une piscine' : 'Lancer de grands travaux (TGV, autoroutes)') : 'Construire un ascenseur spatial';
const FEAST = y => y < -3000 ? 'Organiser un grand festin de mammouth' : y < 476 ? 'Donner des jeux au cirque (du pain et des jeux)' : y < 1800 ? 'Donner une fête avec feux d\'artifice' : y < 1950 ? 'Organiser un défilé et un bal populaire' : 'Organiser un grand concert gratuit';
function stDelta(G0, o) { const st = G0.st; for (const k of ['pop', 'elite', 'fin', 'stab']) if (o[k]) st[k] = clamp(st[k] + o[k]); }
const ST_N = { pop: 'Peuple', elite: 'Élites', fin: 'Finances', stab: 'Stabilité' };
const dTxt = o => ['pop', 'elite', 'fin', 'stab'].filter(k => o[k]).map(k => `${ST_N[k]} ${o[k] > 0 ? '+' : '−'}${Math.abs(o[k])}`).join(', ');
/* G0 : ce que tu gouvernes (S.realm, S.gov ou ta commune), avec st { pop, elite, fin, stab }, ref, war, pow ou kind */
function govDecrees(G0, local) {
  const y = yearNow(), p = S.p, k = G0.pow || G0.kind, L = [], ok = n => !lim('dec_' + n, n === 'travaux' || n === 'fete' ? 1 : 2);
  const dec = (id, n, d, o, fn, cond = true) => { if (cond) L.push({ n, d: d || dTxt(o), run: () => { if (!ok(id)) return ['Tu as déjà pris cette décision cette année. Le pays a besoin de souffler.', 'x']; if ((k === 'const' || k === 'rep') && !local && chance(.2)) { stDelta(G0, { elite: -3 }); return [k === 'const' ? 'Le Parlement rejette ta proposition. Tu boudes dans ton bureau doré.' : 'L\'Assemblée rejette ton texte. Les chaînes d\'info parlent de « camouflet ».', 'b']; } stDelta(G0, o); const r = fn ? fn() : null; return r || [`Décision prise. ${dTxt(o)}.`, 'g']; } }); };
  if (k === 'clan') {
    dec('chasse', 'Organiser une grande chasse', null, { pop: 6, fin: 10, stab: 2 }, () => { if (chance(.08)) { fx({ health: -12 }); return ['Le mammouth n\'était pas d\'accord. Tu boites, mais le clan mange.', 'n']; } return ['Un mammouth entier ! Le clan mange de la viande jusqu\'à la prochaine lune.', 'big']; });
    dec('festin', FEAST(y), null, { pop: 8, fin: -8 });
    dec('grotte', BUILD(y), null, { pop: 4, elite: 6, fin: -4 }, () => ['Les meilleurs peintres du clan couvrent la grotte de bisons et de mains soufflées. Dans 30 000 ans, des gens paieront pour voir ça.', 'big']);
    dec('partage', 'Partager les réserves', null, { pop: 10, fin: -12 });
    dec('bannir', 'Bannir un rival du clan', null, { stab: 10, pop: -4, elite: -4 }, () => ['Ton rival part seul dans la steppe avec une lance et des insultes. On ne le reverra pas.', 'n']);
    if (!G0.war) L.push({ n: 'Attaquer un clan voisin', d: 'Un vrai conflit, avec de vraies escarmouches dès que tu prends la tête des guerriers.', ic: 'shield', menu: () => FOES(S.p.country).map(f => ({ n: `Attaquer ${f}`, run: () => { if (!ok('guerre')) return ['Les guerriers soignent encore leurs plaies.', 'x']; rulerDeclareWar(G0, f); return [`Tu lances tes guerriers contre ${f}. Cris, sagaies, peintures de guerre.`, 'big']; } })) });
    else { dec('paix', `Faire la paix avec ${G0.war.foe}`, null, { pop: 4, stab: 3 }, () => { const f = G0.war.foe; closeRulerWar(G0); return [`Paix avec ${f}. On échange deux chèvres et une promesse.`, 'g']; });
      L.push({ n: 'Prendre toi-même la lance', d: 'Combats réels, dès ce mois-ci', ic: 'shield', run: () => rulerLeadFront(G0) }); }
    return L;
  }
  if (k === 'parl') {
    dec('discours', y < 1930 ? 'Prononcer un discours au peuple' : 'Discours télévisé de fin d\'année', null, { pop: 4 });
    dec('visite', 'Visite officielle à l\'étranger', null, { pop: 3, stab: 2 });
    dec('charite', 'Patronner une grande œuvre de charité', null, { pop: 5, fin: -1 });
    if (G0 === S.realm) L.push({ n: 'Abdiquer', d: 'Laisser la couronne à ton héritier', danger: 1, run: () => abdicate() });
    return L;
  }
  if (local) {
    dec('travaux', BUILD(y, 'loc'), null, { pop: 7, fin: -14 });
    dec('impots_bas', 'Baisser les impôts locaux', null, { pop: 8, fin: -10 });
    dec('impots_haut', 'Augmenter les impôts locaux', null, { pop: -9, fin: 12 });
    dec('fete', y < 1900 ? 'Organiser la fête patronale' : 'Organiser un festival d\'été', null, { pop: 5, fin: -5 });
    dec('police', y < 1900 ? 'Renforcer le guet' : 'Installer des caméras partout', null, { stab: 6, pop: -2, fin: -4 });
    dec('jumelage', 'Signer un jumelage avec une ville étrangère', null, { pop: 2 }, () => [`Jumelage signé avec ${pick(['une ville bavaroise', 'un village italien', 'une ville du Québec', 'une ville japonaise'])}. Tu as eu droit à un voyage officiel et à un panneau à l'entrée de la ville.`, 'g'], y >= 1950);
    return L;
  }
  dec('impots_bas', 'Baisser les impôts', null, { pop: 10, fin: -12 });
  dec('impots_haut', 'Lever de nouveaux impôts', null, { pop: -10, fin: 15, elite: -3 });
  dec('taxe_nobles', 'Taxer la noblesse et le clergé', null, { fin: 20, elite: -18, pop: 6 }, null, y >= 987 && y < 1790 && k === 'abs');
  dec('fete', FEAST(y), null, { pop: 8, fin: -8 });
  dec('travaux', BUILD(y), null, { fin: -20, pop: 6, elite: 4, stab: 2 });
  if (!G0.war) L.push({ n: 'Déclarer la guerre', d: 'Une vraie nation, un vrai conflit : les combats commencent dès que tu (ou tes soldats de métier) y participez.', ic: 'shield', menu: () => FOES(S.p.country).map(f => ({ n: `Attaquer ${f}`, d: 'Entre en guerre tout de suite', run: () => { if (!ok('guerre')) return ['Une guerre par an, c\'est déjà beaucoup.', 'x']; rulerDeclareWar(G0, f); stDelta(G0, { stab: 4, fin: -5 }); return [`Tu déclares la guerre ${aArt(f)}. ${y < 1900 ? 'On sonne le tocsin et on lève les troupes.' : 'Mobilisation générale, discours martial, drapeaux partout.'}`, 'big']; } })) });
  else {
    dec('paix', `Signer la paix avec ${G0.war.foe}`, null, { pop: 4, stab: 3 }, () => { const f = G0.war.foe; closeRulerWar(G0); return [`Paix signée avec ${f}. Les soldats rentrent, les marchands de canons font la tête.`, 'g']; });
    L.push({ n: 'Prendre la tête de tes troupes', d: 'Combats réels dès ce mois-ci : risque mortel, gloire à la clé.', ic: 'shield', run: () => { stDelta(G0, { elite: 6 }); return rulerLeadFront(G0); } });
  }
  dec('reprimer', 'Réprimer l\'opposition', null, { stab: 12, pop: -8, elite: 3 }, () => [y < 1800 ? 'Lettres de cachet, cachots et pamphlets brûlés en place publique.' : 'Arrestations, censure et charges de police. Le calme revient, la colère reste.', 'n']);
  dec('monnaie', y < 1700 ? 'Rogner les pièces (moins d\'argent dans les écus)' : 'Faire tourner la planche à billets', null, { fin: 15, pop: -5, stab: -5 });
  dec('constitution', 'Accorder une constitution', 'Une assemblée élue partage le pouvoir : beaucoup moins de révolutions', { pop: 12, elite: -6, stab: 6 }, () => { G0.pow = 'const'; return ['Tu accordes une constitution. Une assemblée élue vote désormais les lois et les impôts. Tes conseillers parlent de « fin d\'une époque ».', 'big']; }, G0 === S.realm && ['abs', 'rome', 'emir', 'tribu'].includes(k) && y >= 1600);
  dec('parlementaire', 'Laisser gouverner le Parlement', 'Tu deviens un symbole : presque plus de révolutions, presque plus de pouvoir', { pop: 8, stab: 10 }, () => { G0.pow = 'parl'; return ['Tu laisses le gouvernement aux élus. Désormais, tu inaugures, tu souris et tu signes.', 'big']; }, G0 === S.realm && k === 'const' && y >= 1800);
  dec('salique', 'Abolir la loi salique', 'Tes filles pourront régner', { elite: -4, pop: 3 }, () => { S.realm.law = 'male'; return ['Fin de la loi salique : une femme pourra désormais porter la couronne. Les vieux ducs s\'étranglent avec leur vin.', 'big']; }, G0 === S.realm && S.realm.law === 'salic');
  const ref = REFORMS.filter(r => y >= r.a && !(G0.ref || {})[r.id] && (S.alt === p.country || y < r.b));
  if (ref.length) L.push({ n: 'Grande réforme', d: `${ref.length} réforme${ref.length > 1 ? 's' : ''} possible${ref.length > 1 ? 's' : ''} à ton époque`, ic: 'gavel', menu: () => ref.map(r => ({ n: r.n, d: dTxt(r), run: () => { if (!ok('reforme')) return ['Une grande réforme par an. Le pays n\'est pas un laboratoire.', 'x']; G0.ref = G0.ref || {}; G0.ref[r.id] = y; stDelta(G0, r); return [`Réforme adoptée : ${r.t}. ${pick(['Les manuels d\'histoire retiendront ton nom.', 'La moitié du pays t\'applaudit, l\'autre manifeste.', 'Un éditorialiste parle de « courage historique », un autre de « folie ».'])} (${dTxt(r)})`, 'big']; } })) });
  if (k === 'rep' && y >= 1958) {
    dec('retraites', 'Réformer les retraites', null, { fin: 12, pop: -14, stab: -6 }, () => [pick(['Grève générale : plus de trains, plus de métro, plus de poubelles ramassées. Ta réforme passe quand même.', 'Des millions de manifestants. Ton ministre dit que « la rue ne gouverne pas ».']), 'n']);
    dec('smic', 'Augmenter le salaire minimum', null, { pop: 9, fin: -6, elite: -4 });
    dec('referendum', 'Organiser un référendum', 'Quitte ou double', {}, () => { const w = chance(.3 + G0.st.pop / 150); stDelta(G0, w ? { pop: 8, stab: 6 } : { pop: -12, stab: -8 }); return w ? ['Le « oui » l\'emporte ! Tu savoures ta victoire en direct à la télévision.', 'big'] : ['Le « non » l\'emporte. Les éditorialistes parlent de désaveu personnel. On murmure le mot « démission ».', 'b']; });
    dec('urgence', 'Décréter l\'état d\'urgence', null, { stab: 10, pop: -5 });
  }
  if (G0 === S.realm) L.push({ n: 'Abdiquer', d: 'Laisser la couronne à ton héritier', danger: 1, run: () => abdicate() });
  return L;
}
function abdicate() {
  const R = S.realm, p = S.p, h = lawOrder(rels('kid'), R.law)[0];
  reignEnds(R.mon);
  R.mon = h ? { who: 'kid', rid: h.id, n: h.first, num: regnalNext(h.first), f: h.gender === 'F', since: yearNow() } : npcMon();
  p.royal.abdic = yearNow(); R.regent = false; fx({ happy: 6 });
  return [`Tu abdiques. ${h ? `${ag(h, 'Ton fils', 'Ta fille')} ${h.first} devient ${monName(R.mon)}.` : `Faute d'héritier, la couronne passe à un cousin, ${monName(R.mon)}.`} Tu gardes un palais, une pension et beaucoup de temps libre.`, 'big'];
}
/* ---------- Révolutions, chutes et exils ---------- */
function exileDest(cc, y = yearNow()) { const L = (EXIL[cc] || ['FR', 'GB']).filter(c => c !== cc && reachable(c, y) && COUNTRIES[c]); return L.length ? pick(L) : null; }
function exileTo(dest) { const p = S.p; p.country = dest; p.city = pick(placeInfo(dest).cities); p.dep = null; p.depOf = null; p.visa = null; if (!p.lived.includes(dest)) p.lived.push(dest); if (!p.cits.includes(dest)) p.permit = { type: 'famille', long: true }; if (p.job) p.job = null; p.side = null; if (p.school && p.school.stage === 'sup') p.school = null; }
function realmFall(why, flee, stay) {
  const R = S.realm, p = S.p, y = yearNow(), was = R.mon.who === 'player', mn = monName(R.mon), mf = R.mon.f;
  reignEnds(R.mon, y);
  R.pre = true; R.fell = y; R.war = null; R.regent = false; S.altReg = y >= 1500 ? 'rep' : null;
  if (p.pol && p.pol.off && typeof endOffice === 'function') endOffice(true);
  const execP = flee ? 0 : y < 1800 ? .35 : y < 1950 ? .2 : .03;
  let fate = '';
  if (chance(execP)) {
    if (was) { die(y >= 1789 && y < 1900 ? `${G('guillotiné', 'guillotinée')} devant une foule en liesse. Tes derniers mots : « Je meurs innocent${G('', 'e')} ». Personne n'a écouté.` : y < 1789 ? `${G('massacré', 'massacrée')} par la foule qui a envahi le palais.` : `${G('fusillé', 'fusillée')} à l'aube par un peloton révolutionnaire.`); return ['…', 'x']; }
    const r = monRel(); if (r) relDies(r, y >= 1789 && y < 1900 ? `${ag(r, 'guillotiné', 'guillotinée')} sur la place publique.` : `${ag(r, 'exécuté', 'exécutée')} par les révolutionnaires.`);
  }
  const dest = y >= 1500 ? exileDest(R.cc, y) : null;
  if (dest && !stay) { exileTo(dest); fate += ` Ta famille s'enfuit ${aArt(p.city)} (${countryName(dest)}).`; }
  else if (dest) { const c = pick(placeInfo(dest).cities); fate += ` Ta famille s'enfuit à ${c} (${countryName(dest)}).`; }
  else fate += stay ? '' : ' Ta famille se cache à la campagne, sous un faux nom.';
  fx({ happy: -15 }); p.royal.pop = clamp(p.royal.pop - 10);
  const fall = R.pow === 'clan' ? `Le clan se donne un autre chef : ${mn} est ${was ? G('chassé', 'chassée') : mf ? 'chassée' : 'chassé'}.` : y < 476 ? `Un usurpateur prend la pourpre : ${mn} est ${was ? G('déposé', 'déposée') : mf ? 'déposée' : 'déposé'}.` : y < 1500 ? `Une famille rivale s'empare du trône : ${mn} est ${was ? G('déposé', 'déposée') : mf ? 'déposée' : 'déposé'}.` : `La monarchie est abolie, ${mn} est ${was ? G('déchu', 'déchue') : mf ? 'renversée' : 'renversé'}.`;
  return [`${why} ${fall}${fate} ${y < 1500 ? 'Tes partisans se comptent sur les doigts d\'une main.' : y < 1900 ? 'Le palais est pillé, les meubles vendus aux enchères.' : 'Le palais devient un musée, et la boutique vend des mugs à ton effigie.'}`, 'b'];
}
function revRepress() {
  const R = S.realm, c = .35 + (R.st.elite - 50) / 150 + (R.st.stab - 50) / 250 - (yearNow() >= 1900 ? .1 : 0);
  if (chance(c)) { stDelta(R, { stab: 15, pop: -15, elite: 5 }); return [pick(['La révolte est écrasée. On ne parle plus de toi qu\'à voix basse.', 'La troupe tire, la foule fuit. L\'ordre règne, le silence aussi.']), 'n']; }
  return realmFall('Les soldats refusent de tirer et fraternisent avec la foule.');
}
const UNSTABLE = (y, cc) => cc === 'FR' && ([1814, 1815, 1830, 1870, 1871, 1940, 1944, 1958, 1968].includes(y) || (y >= 1795 && y <= 1799) || (y >= 1848 && y <= 1851));
function assassinated() {
  const y = yearNow();
  if (chance(.55)) { die(S.realm.pow === 'rome' ? `${G('poignardé', 'poignardée')} par ta propre garde prétorienne. À Rome, c'est presque une tradition.` : S.realm.pow === 'clan' ? 'le crâne fracassé d\'un coup de massue pendant ton sommeil.' : y < 1500 ? `${G('poignardé', 'poignardée')} par un moine fanatique, en pleine messe.` : y < 1800 ? `${G('poignardé', 'poignardée')} dans ton carrosse, ${G('coincé', 'coincée')} dans un embouteillage. Comme Henri IV.` : y < 1950 ? 'dans l\'explosion d\'une bombe lancée sur ton cortège.' : `${G('abattu', 'abattue')} lors d'un bain de foule. Le monde entier a vu la scène en direct.`); return ['…', 'x']; }
  fx({ health: -30 }); return [`${G('Blessé', 'Blessée')}, mais ${G('vivant', 'vivante')}. Le peuple, ému, t'acclame à ta première sortie. Ta cote remonte en flèche.`, 'b'];
}
function crown(n) {
  const R = S.realm, p = S.p, num = regnalNext(n); R.mon.n = n; R.mon.num = num; p.royal.regnal = monName(R.mon);
  return [sacreTxt(), 'big'];
}
function sacreTxt() {
  const R = S.realm, y = yearNow(), cc = R.cc, pow = R.pow, nm = monName(R.mon), t = rT('mon', S.p.gender);
  if (R.pre) return `Te voilà chef de la maison ${R.h.replace(/ \(.*\)$/, '')} : pour tes partisans, tu es désormais ${nm}. Pour l'état civil, tu restes ${S.p.first} ${S.p.last}. Tu signes tes lettres d'une couronne dessinée à la main, ça ne coûte rien.`;
  if (pow === 'clan') return `Le clan te hisse sur ses épaules autour du grand feu : tu es ${t}. Le chaman te peint le visage en rouge et te remet la massue du chef.`;
  if (pow === 'tribu') return `Les guerriers t'élèvent sur un bouclier en frappant leurs armes : te voilà ${t}. Un druide sacrifie un taureau blanc, pour la forme.`;
  if (pow === 'rome') return `Les prétoriens t'acclament imperator, le Sénat te vote tous les titres d'un coup (il n'a pas vraiment le choix). Te voilà ${t} : ${nm}.`;
  const lieu = cc === 'FR' ? (y < 816 ? `à Soissons, ${G('élevé', 'élevée')} sur le pavois` : y < 1830 ? 'en la cathédrale de Reims, avec l\'huile de la sainte ampoule' : y < 1950 ? 'devant les Chambres réunies, la main sur la Charte' : 'devant le Parlement, en direct à la télévision')
    : cc === 'GB' ? 'en l\'abbaye de Westminster' : cc === 'ES' ? (y < 1500 ? 'à Tolède' : 'devant les Cortes') : cc === 'DE' ? (y < 1530 ? 'à Aix-la-Chapelle' : y < 1871 ? 'à Königsberg' : 'dans la galerie des Glaces de Versailles, pour narguer les voisins')
      : cc === 'JP' ? 'au palais impérial, devant les trois trésors sacrés (le miroir, le sabre et le joyau)' : cc === 'TH' ? 'au Grand Palais, sous le parasol royal à neuf étages' : cc === 'MA' ? 'devant les oulémas et les notables, qui te prêtent allégeance' : cc === 'BE' ? 'devant les Chambres réunies (en Belgique, on prête serment, on ne se couronne pas)' : cc === 'SN' ? 'au son des tambours royaux' : cc === 'AE' ? 'devant le conseil des cheikhs' : cc === 'BR' ? 'à Rio de Janeiro, sous une pluie de pétales' : 'en grande pompe dans la capitale';
  const trash = R.regent ? ' La couronne est trop grande pour toi : elle te tombe sur les yeux. Un régent gouvernera jusqu\'à ta majorité.' : pick([' Pendant la cérémonie, tu as éternué sur l\'archevêque.', ' Le banquet a duré trois jours, la gueule de bois une semaine.', ' Ton manteau d\'apparat pèse onze kilos. Tu as transpiré comme jamais.']);
  return `Sacre ${lieu} : tu deviens ${nm}, ${t}.${trash}`;
}
function plotStrike() {
  const R = S.realm, p = S.p, y = yearNow(), c = .28 + (p.royal.pop - 50) / 200 + (royalRank() === 1 ? .08 : 0) + luck() * .2 + (R.st.pop < 35 ? .1 : 0);
  if (chance(c)) {
    const old = R.mon, r = monRel(); let fate = '';
    reignEnds(old, y);
    if (r) { if (chance(.4)) relDies(r, y < 1800 ? `${ag(r, 'étranglé', 'étranglée')} dans son lit par tes complices. Officiellement, une indigestion.` : 'd\'une « crise cardiaque » très opportune.'); else { r.job = `${ag(r, 'monarque déchu', 'monarque déchue')}, ${ag(r, 'enfermé', 'enfermée')} ${y < 1800 ? 'dans un monastère' : 'dans un château isolé'}`; fate = ` ${r.first} finira ses jours ${y < 1800 ? 'dans un monastère' : 'dans un château isolé'}.`; } }
    else fate = ` ${monName(old)} part en exil.`;
    becomeMonarch();
    return [`Coup de palais réussi ! ${monName(old)} est ${old.f ? 'renversée' : 'renversé'}.${fate}`, 'big'];
  }
  if (chance(y < 1800 ? .5 : y < 1950 ? .2 : 0)) { die(y < 1800 ? `${G('décapité', 'décapitée')} pour haute trahison, sur ordre de ta propre famille.` : `${G('fusillé', 'fusillée')} pour haute trahison. Le monarque n'a pas signé ta grâce.`); return ['…', 'x']; }
  p.royal.pop = clamp(p.royal.pop - 20);
  return arrest(rnd(5, 15), 'Le complot est éventé.');
}
function restoreTry(b, vote) {
  const R = S.realm, p = S.p, y = yearNow(), D = (DYN[R.cc] || [])[R.dk];
  const c = .06 + p.royal.pop / 300 + (UNSTABLE(y, R.cc) ? .15 : 0) + luck() * .1 + b;
  if (chance(c)) {
    R.pre = false; R.fell = null; R.restored = !R.cust && !!(D && D.pre); R.pow = vote || y >= 1815 ? 'const' : 'abs'; R.st = { pop: rnd(45, 65), elite: rnd(45, 65), fin: rnd(35, 60), stab: rnd(35, 55) };
    S.alt = R.cc; S.altReg = null;
    if (p.country !== R.cc && reachable(R.cc, y)) { exileTo(R.cc); p.permit = null; if (R.cc === 'FR') { p.city = 'Paris'; p.dep = '75'; p.depOf = 'Paris'; } }
    p.royal.pop = clamp(p.royal.pop + 10);
    if (R.mon.who === 'player') queue('roy_couronne');
    const back = R.mon.who === 'player' ? 'Tu rentres au palais sous les vivats.' : `${monName(R.mon)} remonte sur le trône.`;
    return [vote ? `Le « oui » l'emporte au référendum ! La monarchie est restaurée. ${back}` : `Restauration ! Tes partisans prennent la capitale presque sans combat. ${back} Les anciens régicides font profil bas.`, 'big'];
  }
  if (vote) { p.royal.pop = clamp(p.royal.pop - 10); return [`Le « non » l'emporte à ${rnd(55, 78)} %. Les humoristes te surnomment « ${p.first} sans Terre ».`, 'b']; }
  if (chance(.4)) { p.royal.pop = clamp(p.royal.pop - 15); return arrest(rnd(2, 8), 'La tentative de restauration tourne au fiasco.'); }
  p.royal.pop = clamp(p.royal.pop - 8); fx({ happy: -10 });
  return [`Personne ne suit. Tu traverses la capitale à cheval sous les rires, puis tu repars par ${y < 1840 ? 'la première diligence' : 'le premier train'}.`, 'b'];
}
/* ---------- La vie de famille royale ---------- */
function royalActions() {
  const p = S.p, R = S.realm, y = yearNow(), L = [], mon = isMonarch(), rank = royalRank();
  if (!isRoyal()) return L;
  if (mon && famRules() && !R.regent) L.push({ n: 'Gouverner', d: POW_LBL[R.pow] || '', ic: 'crown', c: '#f6c343', menu: () => govDecrees(R) });
  L.push({ n: 'Apparition publique', d: 'Popularité +', ic: 'users', run: () => { if (lim('roy_app', 2)) return ['Tu as déjà assez agité la main cette année.', 'x']; p.royal.pop = clamp(p.royal.pop + rnd(2, 6)); p.fame = clamp(p.fame + 2); if (famRules()) stDelta(R, { pop: 1 }); return [y < -3000 ? 'Tu te tiens debout sur le grand rocher pendant que le clan te regarde. Tu as l\'air important.' : y < 1850 ? pick(['Tu traverses la ville en carrosse et tu jettes des pièces. Une femme s\'évanouit.', 'Tu touches des malades des écrouelles, comme le veut la tradition. Personne ne guérit, mais on t\'adore.']) : pick(['Tu serres des mains derrière une barrière. Une dame te tend un bébé, tu ne sais pas quoi en faire.', 'Bain de foule : on te prend en photo 4 000 fois. Sur 3 999 photos, tu as les yeux fermés.']), 'g']; } });
  if (p.age >= 14) L.push({ n: y < -3000 ? 'Festin du clan' : y < 1900 ? 'Banquet à la cour' : 'Dîner d\'État', d: 'Bonheur +, élites +', ic: 'glass', run: () => { if (lim('roy_banq', 2)) return ['Ton estomac royal demande une trêve.', 'x']; fx({ happy: rnd(3, 7), health: -1 }); if (famRules()) stDelta(R, { elite: 2 }); return [y < -3000 ? 'Une cuisse de mammouth entière rien que pour toi. Les autres regardent.' : pick(['Douze services, un paon rôti et un duc ivre mort sous la table.', 'Tu as dû écouter un ambassadeur parler de la météo pendant trois heures.', 'Un poète a lu une ode à ta gloire. Elle rimait mal.']), 'g']; } });
  if (y < 1960 && y > -3000 && p.age >= 12) L.push({ n: 'Chasse royale', d: 'Bonheur +, petit risque', ic: 'leaf', run: () => { if (lim('roy_chasse', 1)) return ['Les chiens sont fatigués.', 'x']; if (chance(.04)) { fx({ health: -15 }); return ['Ton cheval a refusé un fossé. Pas toi. Clavicule cassée.', 'b']; } fx({ happy: 5, health: 2 }); return ['Chasse à courre dans la forêt royale : un cerf, trois sangliers et un garde-chasse vexé.', 'g']; } });
  if (p.age >= 6 && p.age <= 18 && y > -3000) L.push({ n: y < 1900 ? 'Leçons avec ton précepteur' : 'Cours particuliers', d: 'Intellect +', ic: 'book', run: () => { if (lim('roy_prec', 2)) return ['Ton précepteur est en grève.', 'x']; fx({ smarts: rnd(2, 5), happy: -2 }); return [pick(['Latin, histoire de la dynastie et maintien. Tu bâilles avec élégance.', 'Ton précepteur t\'apprend les généalogies de toutes les cours d\'Europe. Tout le monde est cousin.', 'Leçon de maintien : marcher avec un livre sur la tête. Tu en as fait tomber quarante.']), 'g']; } });
  if (p.age >= 12 && y > -3000) L.push({ n: 'Patronner une œuvre de charité', d: 'Popularité +', ic: 'heart', run: () => { if (lim('roy_char', 1)) return [`Tu as déjà été ${G('généreux', 'généreuse')} cette année.`, 'x']; const c = Math.round(20000 * polPay()); if (p.money < c) return ['Ta cassette personnelle est vide.', 'x']; fx({ money: -c }); p.royal.pop = clamp(p.royal.pop + rnd(4, 8)); return [`Tu finances ${y < 1800 ? 'un hospice pour les pauvres' : y < 1950 ? 'un orphelinat' : 'une fondation pour l\'enfance'} : ${fmt(c)}. On t'aime un peu plus.`, 'g']; } });
  if (p.age >= 16 && !rels('spouse').length && y > -3000) L.push({ n: 'Négocier ton mariage', d: 'Une alliance avec une autre cour', ic: 'heart', run: () => { if (lim('roy_mar', 1)) return ['Les ambassadeurs sont déjà repartis.', 'x']; queue('roy_mariage'); return ['', 'q']; } });
  if (!R.pre && famRules() && !mon && !p.royal.abdic && R.mon.who !== 'kid' && p.age >= 16) L.push({ n: `Comploter contre ${monName(R.mon)}`, d: 'Prendre la couronne… ou finir au cachot', danger: 1, ic: 'mask', run: () => { if (lim('roy_cpl', 1)) return ['Tes complices se font discrets cette année.', 'x']; queue('roy_complot'); return ['', 'q']; } });
  if (R.pre && p.age >= 18 && (rank === 0 || rank === 1)) {
    L.push({ n: 'Publier un manifeste', d: 'Popularité +', ic: 'pen', run: () => { if (lim('roy_man', 1)) return ['Ton imprimeur est en vacances.', 'x']; p.royal.pop = clamp(p.royal.pop + rnd(3, 8)); return [`Ton manifeste « ${pick(['Au peuple', 'Pour le retour de la tradition', 'Lettre à la nation', 'Ce que je ferais si j\'étais sur le trône'])} » ${y < 1950 ? 'circule dans les salons' : 'fait trois passages à la télé et un mème'}.`, 'g']; } });
    L.push({ n: 'Tenter une restauration', d: 'Remonter sur le trône', danger: 1, ic: 'crown', run: () => { if (lim('roy_rest', 1)) return ['Tes partisans ne sont pas prêts.', 'x']; queue('roy_restore'); return ['', 'q']; } });
  }
  if (mon && famRules() && R.pow !== 'parl') L.push({ n: 'Abdiquer', d: 'Laisser le trône', danger: 1, run: () => abdicate() });
  else if (!mon) L.push({ n: 'Renoncer à tes droits', d: `Devenir ${G('un citoyen', 'une citoyenne')} comme les autres`, danger: 1, run: () => { p.royal.renounced = true; return [y >= 1789 && y < 1800 ? 'Tu renonces à tes titres et tu prends un nom de citoyen, comme Philippe Égalité. Les royalistes te crachent dessus, les révolutionnaires se méfient.' : 'Tu renonces à tes droits au trône. Tu gardes ton nom, ta fortune et une très longue liste de cousins vexés.', 'big']; } });
  return L;
}
/* ---------- Transmission à la génération suivante ---------- */
function powerKeep() { return { realm: S.realm || null, alt: S.alt || null, altReg: S.altReg || null, coup: S.coup || null, royal: S.p.royal || null, dict: !!(S.gov && S.gov.kind === 'dict') }; }
function powerInherit(K, kid, old) {
  const p = S.p, y = yearNow();
  S.alt = K.alt; S.altReg = K.altReg; S.coup = K.coup;
  if (K.dict && K.altReg === 'dict') { S.altReg = 'rep'; S.coup = null; say('À la mort du dictateur, la République est rétablie. Ton nom de famille, lui, reste dans les manuels.', 'n', 'Politique'); }
  if (!K.realm) return;
  const R = S.realm = K.realm;
  if (!K.royal || K.royal.renounced) { if (['rel', 'kid'].includes(R.mon.who)) R.mon = Object.assign({}, R.mon, { who: 'npc', age: R.mon.age || 50 }); return; }
  p.royal = { pop: Math.round(K.royal.pop * .6 + 20), apan: null, renounced: false };
  p.wealth = Math.max(p.wealth, 2);
  if (R.mon.who === 'player') {
    const h = lawOrder(old.rels.filter(r => r.type === 'kid' && r.alive), R.law)[0], dead = monName(R.mon), df = R.mon.f;
    reignEnds(R.mon, y);
    if (h && h.id === kid.id) return becomeMonarch(`${dead} est ${df ? 'morte' : 'mort'}. `);
    const sib = h && rels('sib').find(s => s.first === h.first && s.age === h.age);
    R.mon = sib ? { who: 'rel', sib: 1, rid: sib.id, n: sib.first, num: regnalNext(sib.first), f: sib.gender === 'F', since: y, age: sib.age } : npcMon();
    say(`${sib ? `${ag(sib, 'Ton frère', 'Ta sœur')} ${sib.first} hérite de la couronne : ${monName(R.mon)}.` : `La couronne passe à une branche cousine : ${monName(R.mon)}.`}${royalRank() === 1 ? ` Tu es ${lc1(rT('heir', p.gender))}.` : ''}`, 'big', 'Couronne');
  } else if (R.mon.who === 'kid' && R.mon.rid === kid.id) { R.mon.who = 'player'; R.mon.rid = null; }
  else if (R.mon.who === 'kid') { const k0 = old.rels.find(r => r.id === R.mon.rid), sib = k0 && rels('sib').find(s => s.first === k0.first && s.age === k0.age); if (sib) Object.assign(R.mon, { who: 'rel', sib: 1, rid: sib.id }); else R.mon.who = 'npc'; }
  else if (R.mon.who === 'rel') R.mon = Object.assign({}, R.mon, { who: 'npc', age: R.mon.age || 50 });
}
/* L'Histoire politique réelle qui s'efface quand ta lignée (ou ton coup d'État) change le cours des choses */
const ALT_FR = [[476, 8], [496, 11], [800, 11], [1214, 6], [1307, 9], [1337, 4], [1515, 8], [1539, 7], [1598, 3], [1610, 4], [1643, 4], [1682, 4], [1715, 8], [1789, 4], [1789, 6], [1789, 7], [1791, 5], [1792, 8], [1793, 0], [1793, 8], [1793, 9], [1794, 6], [1799, 10], [1804, 11], [1806, 0], [1812, 11], [1815, 5], [1830, 6], [1848, 1], [1852, 11], [1870, 8], [1958, 9]];
HISTORY.forEach(h => { if (h.t && h.cc === 'FR' && ALT_FR.some(([y, m]) => h.y === y && h.m === m)) h.alt = 1; });

/* ---------- Événements de la couronne ---------- */
ev({ id: 'roy_couronne', title: 'Couronnement', keep: 1,
  init: s => { const D = rDyn(), p = s.p, base = D && D.nonum && s.realm.cc === 'JP' ? JP_ERAS.slice() : (D && D.names || []).filter(n => n !== p.first); const nm = []; while (base.length && nm.length < 3) nm.push(base.splice(rnd(0, base.length - 1), 1)[0]); return { names: D && D.numOnly ? D.names.slice() : [p.first].concat(nm) }; },
  t: s => { const R = s.realm; return R.pre ? `Te voilà chef de ta maison, et ${G('prétendant', 'prétendante')} au trône. Sous quel nom tes partisans t'acclameront-ils ?` : `${R.regent ? `Tu es encore ${G('un enfant', 'une enfant')}, mais l` : 'L'}a couronne est à toi. Quel nom de règne choisis-tu ? Il restera dans l'Histoire, enfin, dans la tienne.`; },
  c: [0, 1, 2, 3].map(i => [(s, c) => { const n = c.names[i], num = regnalNext(n); return s.realm.cc === 'JP' && noNum(rDyn()) && JP_ERAS.includes(n) ? `Ère ${n}` : num ? rn(n, num, s.p.gender === 'F') : n; }, (s, c) => crown(c.names[i]), (s, c) => c.names[i] != null]) });
ev({ id: 'roy_revolution', title: 'Révolution',
  if: s => !!(s.realm && !s.realm.pre && s.p.royal && !s.p.royal.renounced && s.realm.cc === s.p.country),
  t: s => { const y = yearNow(), R = s.realm, m = monName(R.mon);
    const why = R.st.fin < 20 ? 'Le trésor est vide et le pain hors de prix.' : R.war ? 'La guerre a saigné le pays.' : R.st.pop < 30 ? 'Le peuple déteste la couronne.' : 'Personne ne sait vraiment comment ça a commencé.';
    const scene = R.pow === 'clan' ? 'Les chasseurs grognent autour du feu : la viande manque, et un jeune costaud veut la place du chef.' : R.pow === 'tribu' ? 'Les guerriers se réunissent sans toi et parlent d\'élire un autre roi.' : y < 476 ? 'Les légions de la frontière proclament un autre empereur et marchent sur la capitale.' : y < 1500 ? 'Les paysans brûlent les châteaux et marchent sur la capitale avec des fourches.' : y < 1789 ? 'Émeutes du pain : la foule pille les greniers et crie « À bas la couronne ! ».' : y < 1914 ? 'Des barricades dans toute la capitale, on chante des chants révolutionnaires sous tes fenêtres.' : y < 2000 ? 'Grève générale, des millions de manifestants, des pavés qui volent. On réclame la République.' : 'Des millions de gens dans la rue, les réseaux sociaux en feu : #DehorsLaCouronne est en tendance mondiale.';
    return `${why} ${scene} ${R.mon.who === 'player' ? 'Le pouvoir vacille. Que fais-tu ?' : `Le trône de ${m} vacille. Et toi ?`}`; },
  c: [
    ['Faire donner la troupe', () => revRepress(), s => s.realm.mon.who === 'player'],
    ['Accorder une constitution', () => { const R = S.realm; R.pow = 'const'; if (chance(.8)) { stDelta(R, { pop: 15, stab: 10, elite: -5 }); return ['Tu lâches une constitution. La foule rentre chez elle, un texte imprimé à la main. Tu gardes la couronne, avec un peu moins de pouvoir dessous.', 'big']; } return realmFall('La foule veut plus qu\'une constitution : elle veut ta tête.'); }, s => s.realm.mon.who === 'player' && !['const', 'parl'].includes(s.realm.pow) && yearNow() >= 1600],
    ['Abdiquer pour sauver la couronne', () => { const r = abdicate(); if (chance(.65)) { stDelta(S.realm, { pop: 15, stab: 10 }); return [r[0] + ' La foule se calme : elle voulait ton départ, pas forcément celui de ton héritier.', 'big']; } return realmFall('Ton abdication ne suffit pas : la foule envahit le palais.'); }, s => s.realm.mon.who === 'player'],
    ['Fuir à l\'étranger', () => realmFall(`Tu fuis de nuit, ${G('déguisé', 'déguisée')}, ${yearNow() < 1900 ? 'dans une berline aux rideaux tirés' : 'dans une voiture banalisée'}.`, true), s => s.realm.mon.who === 'player'],
    ['Te cacher sous ton lit', () => { const R = S.realm; if (chance(.5 + (R.st.elite - 50) / 200)) return ['Tu as passé trois jours sous ton lit avec ton doudou. Quand tu ressors, la révolte est finie.', 'n']; return realmFall('Des inconnus te tirent de sous ton lit et te mettent dans une voiture.', true); }, s => s.realm.mon.who !== 'player' && s.p.age < 14],
    [s => `Défendre ${monName(s.realm.mon)} jusqu'au bout`, () => { const R = S.realm; if (chance(.42 + (R.st.elite - 50) / 300)) { stDelta(R, { stab: 10 }); S.p.royal.pop = clamp(S.p.royal.pop + 10); return ['Tu mènes la garde fidèle et la révolte reflue. Ton nom est sur toutes les lèvres.', 'big']; } if (chance(.15)) { die(`les armes à la main, sur les marches du palais, en défendant ${monName(R.mon)}.`); return ['…', 'x']; } return realmFall('La garde est débordée.'); }, s => s.realm.mon.who !== 'player' && s.p.age >= 14],
    ['Rejoindre les révolutionnaires', () => { const p = S.p; if (chance(.7)) { const r = realmFall('Tu passes du côté du peuple, sous les yeux de ta famille.', false, true); if (S.dead) return r; p.royal.renounced = true; const pol = POL(); pol.pop = clamp(pol.pop + 25); return [`${r[0]} Toi, tu restes : on t'appelle désormais ${G('le citoyen', 'la citoyenne')} ${p.first} Égalité.`, 'big']; } p.royal.renounced = true; return arrest(rnd(5, 15), 'La révolte est écrasée, et ta trahison connue de tous.'); }, s => s.realm.mon.who !== 'player' && s.p.age >= 14],
    ['Fuir avec ta famille', () => realmFall('Ta famille fuit le palais par une porte dérobée.', true), s => s.realm.mon.who !== 'player']
  ] });
ev({ id: 'roy_assassin', title: 'Attentat', if: s => isMonarch() && famRules(),
  t: () => { const y = yearNow(); return S.realm.pow === 'rome' ? 'Ta garde prétorienne murmure. Un tribun a été vu en train d\'aiguiser son glaive en regardant tes appartements.' : S.realm.pow === 'clan' ? 'Un chasseur jaloux rôde autour de ta hutte avec une massue.' : y < 1500 ? 'Un moine au regard fiévreux rôde près de tes appartements, un couteau dans la manche.' : y < 1800 ? 'Ta police a eu vent d\'un complot : un fanatique veut te poignarder dans ton carrosse.' : y < 1950 ? 'Des anarchistes préparent une bombe sur le trajet de ton prochain défilé.' : 'Les services de renseignement signalent un projet d\'attentat contre toi, avec un drone bourré d\'explosifs.'; },
  c: [
    ['Renforcer ta garde', () => { stDelta(S.realm, { fin: -5 }); if (chance(.05)) return assassinated(); return ['Ta garde double ses effectifs. L\'assassin est arrêté à trois mètres de toi. Tu as eu le temps de voir ses yeux.', 'g']; }],
    ['Faire arrêter tous les suspects', () => { stDelta(S.realm, { stab: 6, pop: -6 }); if (chance(.08)) return assassinated(); return ['On arrête trois cents personnes, dont l\'assassin, et deux cent quatre-vingt-dix-neuf innocents.', 'n']; }],
    ['Continuer comme si de rien n\'était', s => { if (chance(.22)) return assassinated(); s.p.royal.pop = clamp(s.p.royal.pop + 5); return ['Tu sors quand même, tête haute. Il ne se passe rien. Le peuple admire ton courage, ou ta bêtise.', 'g']; }]
  ] });
ev({ id: 'roy_faillite', title: 'Banqueroute', if: s => isMonarch() && famRules(),
  t: () => `Ton ${yearNow() < 476 ? 'préfet du trésor' : yearNow() < 1800 ? 'surintendant des finances' : 'ministre des Finances'} entre, livide : le trésor est vide. Les soldats ne sont plus payés, les créanciers font la queue devant le palais.`,
  c: [
    [() => yearNow() < 476 ? 'Faire voter un impôt par le Sénat' : yearNow() < 1302 ? 'Convoquer les grands vassaux' : yearNow() < 1789 ? 'Convoquer les États généraux' : 'Demander de l\'argent au Parlement', () => { const R = S.realm; stDelta(R, { fin: 20, elite: -5 }); if (R.pow === 'abs' && yearNow() >= 1600 && chance(.4)) { R.pow = 'const'; return ['Les députés votent l\'argent… en échange d\'une constitution. Tu as signé en grimaçant.', 'big']; } return ['Les impôts sont votés, après six semaines de discours.', 'n']; }],
    ['Vendre les bijoux de la couronne', () => { stDelta(S.realm, { fin: 12, elite: -4, pop: 2 }); return ['Les diamants partent chez un banquier. Tu portes désormais une couronne en toc. Personne ne voit la différence.', 'n']; }],
    ['Emprunter aux banquiers', () => { stDelta(S.realm, { fin: 18, stab: -3 }); return [`Les banquiers prêtent à ${rnd(8, 15)} %. Le problème est réglé, enfin, reporté.`, 'n']; }],
    ['Faire défaut sur la dette', () => { stDelta(S.realm, { fin: 25, elite: -20, stab: -10 }); return ['Tu refuses de rembourser. Les créanciers ruinés se pendent ou complotent. Plutôt complotent.', 'b']; }]
  ] });
const NF_COURT = ['Marie-Thérèse', 'Anne', 'Isabelle', 'Marguerite', 'Élisabeth', 'Sophie', 'Charlotte', 'Louise', 'Béatrice'], NM_COURT = ['Ferdinand', 'Philippe', 'Charles', 'Frédéric', 'Albert', 'Léopold', 'Maximilien', 'Guillaume', 'Othon'];
const COURTS = (y, cc) => (y < -52 ? ['Éduens', 'Séquanes', 'Helvètes', 'Bituriges', 'Nerviens'] : y < 476 ? ['Parthie', 'Arménie', 'Maurétanie', 'Bretagne', 'Cappadoce'] : y < 568 ? ['Burgondie', 'Wisigothie', 'Ostrogothie', 'Thuringe'] : y < 1000 ? ['Lombardie', 'Bavière', 'Aquitaine', 'Bourgogne', 'Saxe'] : y < 1500 ? ['Angleterre', 'Castille', 'Navarre', 'Bourgogne', 'Hongrie', 'Écosse'] : y < 1800 ? ['Espagne', 'Autriche', 'Savoie', 'Pologne', 'Bavière', 'Portugal', 'France'] : y < 1950 ? ['Belgique', 'Danemark', 'Grèce', 'Italie', 'Bavière', 'Suède', 'Prusse'] : ['Monaco', 'Luxembourg', 'Liechtenstein', 'Danemark', 'Norvège']).filter(c => c !== countryName(cc));
const MAR_TRAIT = g => [g === 'F' ? 'a, dit-on, le menton de sa dynastie' : 'a, dit-on, le menton de sa dynastie', 'parle cinq langues et ne rit jamais', 'adore la chasse et déteste les bains', 'est d\'une beauté renversante, selon un portrait sans doute très retouché', g === 'F' ? 'est connue pour ses colères' : 'est connu pour ses colères', 'collectionne les perroquets', g === 'F' ? 'est très pieuse, voire un peu trop' : 'est très pieux, voire un peu trop'];
ev({ id: 'roy_mariage', title: 'Mariage royal', if: s => isRoyal() && !rels('spouse').length,
  init: s => { const p = s.p, y = yearNow(), g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'), cs = COURTS(y, p.country).slice(), L = [];
    const NF = y < 476 ? (y < -52 ? ['Epona', 'Rosmerta', 'Damona', 'Sirona'] : ['Julia', 'Faustina', 'Domitia', 'Plautilla', 'Cornelia']) : NF_COURT, NM = y < 476 ? (y < -52 ? ['Dumnorix', 'Orgétorix', 'Divico', 'Luern'] : ['Marcus', 'Lucius', 'Tiberius', 'Gnaeus']) : NM_COURT;
    for (let i = 0; i < 3 && cs.length; i++) { const court = cs.splice(rnd(0, cs.length - 1), 1)[0]; L.push({ gender: g, first: pick(g === 'F' ? NF : NM), last: y < -52 ? 'des ' + court : (/^[AEIOUÉÈÊ]/.test(court) ? 'd\'' : 'de ') + court, court, age: clamp(p.age + rnd(-4, 6), 15, 90), trait: pick(MAR_TRAIT(g)), dot: rnd(5, 40) * 20000, al: rnd(2, 8) }); }
    if (y >= 1950) { const n = npc(g, 20, 30); L.push({ gender: g, first: n.first, last: n.last, court: null, age: clamp(p.age + rnd(-3, 4), 18, 90), trait: pick(g === 'F' ? ['star de cinéma', 'championne olympique', 'héritière d\'un empire du luxe', 'influenceuse à vingt millions d\'abonnés'] : ['star de cinéma', 'champion olympique', 'héritier d\'un empire du luxe', 'influenceur à vingt millions d\'abonnés']), dot: rnd(5, 30) * 10000, al: 0 }); }
    return { L }; },
  t: (s, c) => `Les ambassadeurs défilent. On te propose ${c.L.length} partis : ${c.L.map(x => x.court ? `${x.first} ${x.last}, ${x.age} ans, qui ${x.trait}` : `${x.first} ${x.last}, ${x.trait}`).join(' ; ')}.`,
  c: [0, 1, 2, 3].map(i => [(s, c) => `Épouser ${c.L[i].first} ${c.L[i].last}`, (s, c) => { const x = c.L[i], p = s.p, dot = Math.round(x.dot * polPay()); addRel({ type: 'spouse', gender: x.gender, first: x.first, last: x.last, age: x.age, rel: x.court ? rnd(25, 70) : rnd(50, 85) }); p.lovers++; fx({ happy: x.court ? 4 : 10, money: dot }); if (famRules()) stDelta(s.realm, x.court ? { stab: x.al, elite: 3 } : { pop: 6, elite: -6 }); p.royal.pop = clamp(p.royal.pop + (x.court ? 2 : 8));
    return [x.court ? `Mariage en grande pompe avec ${x.first} ${x.last}. La dot : ${fmt(dot)}, un traité d'alliance et douze tapisseries.${yearNow() < 1800 ? ' La nuit de noces s\'est déroulée devant témoins, tradition oblige.' : ''}` : `Tu épouses ${x.first} ${x.last}, ${x.trait}. Mariage du siècle : deux milliards de téléspectateurs, une traîne de dix-huit mètres.`, 'big']; }, (s, c) => !!c.L[i]]).concat([['Refuser : tu veux un mariage d\'amour', s => { if (yearNow() < 1900) { if (famRules()) stDelta(s.realm, { elite: -4 }); return ['La cour s\'étrangle. Un mariage d\'amour ? Et pourquoi pas manger avec les doigts ?', 'n']; } s.p.royal.pop = clamp(s.p.royal.pop + 3); return ['Tu refuses les mariages arrangés. Les magazines adorent.', 'n']; }]]) });
ev({ id: 'roy_complot', title: 'Complot', if: s => isRoyal() && !s.realm.pre && !['player', 'kid'].includes(s.realm.mon.who) && famRules(),
  t: s => { const R = s.realm, y = yearNow(); return `Une poignée ${R.pow === 'clan' ? 'de chasseurs' : R.pow === 'tribu' ? 'de guerriers' : R.pow === 'rome' ? 'de sénateurs et de prétoriens' : y < 1800 ? 'de grands seigneurs' : 'de généraux et de ministres'} mécontents te propose de renverser ${monName(R.mon)}. Ils ont des armes, une liste de noms et un plan griffonné ${y < -3000 ? 'sur un bout d\'écorce' : y < 1500 ? 'sur un parchemin' : 'sur une serviette'}.`; },
  c: [
    ['Frapper cette nuit', () => plotStrike()],
    ['Dénoncer les comploteurs', s => { s.p.royal.pop = clamp(s.p.royal.pop - 5); const r = monRel(); if (r) r.rel = clamp(r.rel + 20); stDelta(s.realm, { stab: 4 }); return ['Tu dénonces tout le monde. Les comploteurs sont arrêtés, la cour te regarde de travers et le monarque t\'adore.', 'n']; }],
    ['Refuser poliment', () => ['Tu fais semblant de n\'avoir rien entendu. Prudence est mère de sûreté, et de longévité.', 'n']]
  ] });
ev({ id: 'roy_fideles', title: 'Les fidèles', if: s => isRoyal() && s.realm.pre,
  t: () => `${yearNow() < 1900 ? 'Un vieux marquis' : 'Un comité monarchiste'} vient te voir en grand secret : « Le pays a besoin de son souverain. » Il t'apporte une bourse et une liste de partisans.`,
  c: [
    ['Accepter l\'argent', () => { const m = Math.round(rnd(20, 80) * 1000 * polPay()); fx({ money: m }); return [`${fmt(m)} pour la cause. La cause, c'est surtout ton train de vie.`, 'g']; }],
    ['Promettre le retour de la couronne', s => { s.p.royal.pop = clamp(s.p.royal.pop + rnd(5, 10)); return ['Tu promets le retour de la monarchie « le moment venu ». Tes partisans pleurent d\'émotion.', 'g']; }],
    ['Leur dire de passer à autre chose', s => { s.p.royal.pop = clamp(s.p.royal.pop - 10); fx({ happy: 3 }); return ['« Le passé est passé. » Le marquis repart vexé. Toi, tu respires.', 'n']; }]
  ] });
ev({ id: 'roy_restore', title: 'Restauration', if: s => isRoyal() && s.realm.pre,
  t: () => { const y = yearNow(); return `${UNSTABLE(y, S.realm.cc) ? 'Le pays est en pleine crise et le gouvernement vacille. ' : ''}Tes partisans sont prêts. ${y < 1900 ? 'Des régiments entiers promettent de se rallier à toi.' : 'Les sondages donnent la monarchie à 18 %. C\'est mieux que l\'an dernier.'} C'est maintenant ou jamais.`; },
  c: [
    ['Marcher sur la capitale', () => restoreTry(0)],
    ['Réclamer un référendum', () => restoreTry(-.04, true), () => yearNow() >= 1900],
    ['Attendre un meilleur moment', () => ['Tu renvoies tes partisans chez eux. Ils maugréent.', 'n']]
  ] });
