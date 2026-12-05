/* ===== GALÈRE v3.3 — pouvoir (3/4) : carrière politique, partis, élections, mandats, coups d'État ===== */
/* p.pol = { party, partyN, bloc, pop (notoriété politique), off { id, since, until }, cand { id, y }, hist [], scand, mand, maxL, loc (ta commune) } */
const GEN_HEAD_EL = { US: 'dir', SN: 'dir', BR: 'dir' };
const GEN_DEP_N = (y, cc) => ({ GB: 'Député (Chambre des communes)', US: 'Représentant au Congrès', CA: 'Député fédéral', AU: 'Député fédéral', DE: y >= 1949 ? 'Député au Bundestag' : 'Député au Reichstag', ES: 'Député aux Cortes', JP: 'Député à la Diète', PT: 'Député à l\'Assemblée de la République', BE: 'Député à la Chambre' }[cc] || 'Député');
const GEN_OFF = {
  g_cour: { n: ['Courtisan influent', 'Courtisane influente'], lvl: 2, el: 'app', age: 18, term: 99, sal: 20000, wealth: 2 },
  g_conseil: { n: ['Conseiller du souverain', 'Conseillère du souverain'], lvl: 4, el: 'app', age: 25, term: 99, sal: 80000, sex: 'M', sexTo: 1900 },
  g_local: { n: ['Conseiller municipal', 'Conseillère municipale'], lvl: 1, el: 'dir', age: 21, term: 4, sal: 3000 },
  g_maire: { n: ['Maire', 'Maire'], lvl: 2, el: 'dir', age: 21, term: 4, sal: 25000, exec: 'loc' },
  g_depute: { n: (y, cc) => { const m = GEN_DEP_N(y, cc); return [m, m.replace('Député', 'Députée').replace('Représentant', 'Représentante')]; }, lvl: 4, el: 'dir', age: 21, term: 4, sal: 100000 },
  g_ministre: { n: ['Ministre', 'Ministre'], lvl: 5, el: 'app', age: 25, term: 99, sal: 140000 },
  g_head: { n: (y, cc) => (POL_CC[cc] && POL_CC[cc].head) || ['Chef du gouvernement', 'Cheffe du gouvernement'], lvl: 6, el: 'app', age: 35, term: 4, sal: 300000, exec: 'nat', head: 1, need: 4 },
  g_pres: { n: (y, cc) => (POL_CC[cc] && POL_CC[cc].head) || ['Président', 'Présidente'], lvl: 7, el: 'dir', age: 35, term: 4, sal: 400000, exec: 'nat', head: 1, need: 4 },
  g_dict: { n: y => y < 476 ? ['Dictateur', 'Dictatrice'] : y < 1850 ? ['Premier consul', 'Première consule'] : ['Chef de l\'État', 'Cheffe de l\'État'], lvl: 7, el: 'top', age: 18, term: 99, sal: 500000, exec: 'nat', head: 1 }
};
REG_OFFICES.g_court = ['g_cour', 'g_conseil', 'g_ministre'];
REG_OFFICES.g_parl = ['g_local', 'g_maire', 'g_depute', 'g_ministre', 'g_head', 'g_pres'];
REG_OFFICES.alt_rep = ['conseil_m', 'maire', 'conseil_d', 'prefet', 'depute', 'senateur', 'ministre', 'pdc', 'president3'];
REG_OFFICES.alt_dict.push('g_dict');
let _offAll = null;
const OFF_ALL = () => _offAll || (_offAll = Object.assign({}, OFF, GEN_OFF));
function offName(id, g = S.p.gender, y = yearNow(), cc = S.p.country) {
  const o = OFF_ALL()[id]; if (!o) return id || '';
  let n = typeof o.n === 'function' ? o.n(y, cc) : o.n; if (Array.isArray(n)) n = g === 'F' ? n[1] : n[0];
  return n || id || '';
}
const POL = () => S.p.pol || (S.p.pol = { party: null, partyN: null, bloc: null, pop: isRoyal() ? 30 : isNoble() ? 18 : 10, off: null, cand: null, hist: [], scand: 0, mand: 0, maxL: 0, loc: null, prk: 0, loy: 70, lois: 0, disc: 0, votes: [] });
/* ---------- Le régime en place ---------- */
function regimeNow(y = yearNow(), cc = S.p.country) {
  const R = S.realm, rules = R && !R.pre && R.cc === cc && S.alt === cc;
  if (cc === 'FR') {
    if (S.alt === 'FR') {
      if (rules && (y >= 1789 || R.cust)) return ['const', 'parl'].includes(R.pow) ? { id: 'alt_const', n: 'Monarchie constitutionnelle (ta dynastie)', type: 'mon' } : { id: 'alt_abs', n: `${R.pow === 'rome' ? 'Empire' : 'Monarchie absolue'} (ta dynastie)`, type: 'mon' };
      if (!rules && S.altReg === 'dict') return { id: 'alt_dict', n: (S.coup && S.coup.reg) || 'Dictature', type: 'dict' };
      if (!rules && S.altReg === 'rep') return y >= 1958 ? { id: 'rep5', n: 'République (histoire alternative)', type: 'rep' } : { id: 'alt_rep', n: 'République (histoire alternative)', type: 'rep' };
    }
    const r = REG_FR.find(x => y >= x[0] && y <= x[1]) || REG_FR[REG_FR.length - 1];
    return { id: r[2], n: r[3], type: r[4] };
  }
  if (y < -3000) return { id: 'clan', n: 'Clan', type: 'chef' };
  if (S.alt === cc && !rules && S.altReg === 'dict') return { id: 'alt_dict', n: (S.coup && S.coup.reg) || 'Dictature', type: 'dict' };
  if (rules && !['const', 'parl'].includes(R.pow)) return { id: 'g_court', n: 'Monarchie absolue (ta dynastie)', type: 'mon' };
  const K = POL_CC[cc];
  if (!K || y < K.rep || (K.off || []).some(([a, b]) => y >= a && y <= b)) return { id: 'g_court', n: K && y >= K.rep ? 'Régime autoritaire' : 'Pouvoir sans élections', type: 'dict' };
  return { id: 'g_parl', n: K.hos === null ? 'Démocratie parlementaire' : 'Démocratie', type: 'rep' };
}
const regOffices = (reg = regimeNow()) => (REG_OFFICES[reg.id] || []).filter(id => avail(OFF_ALL()[id]) && (id === 'g_pres' ? !!GEN_HEAD_EL[S.p.country] : id === 'g_head' ? !GEN_HEAD_EL[S.p.country] : true));
const regKind = reg => ({ chef: 'clan', tribu: 'tribu', rome: 'rome', mon: 'abs', rep: 'rep', dict: 'dict' })[reg.type] || 'rep';
/* ---------- Conditions d'accès à un mandat ---------- */
function electYears(id) { const o = OFF_ALL()[id]; let s = o.sched; if (typeof s === 'string') s = OFF_ALL()[s].sched; return s || null; }
function nextElection(id, from = yearNow() + 1) {
  const o = OFF_ALL()[id], s = electYears(id), t = Math.max(1, Math.min(fv(o.term, from), 99));
  if (s) {
    const n = s.find(x => x >= from), last = s[s.length - 1];
    if (n != null && (!S.alt || n - from <= 8)) return n;
    if (from > last) { let x = last; while (x < from) x += t >= 99 ? 1 : t; return x; }
    if (!S.alt) return null;
  }
  if (t >= 99) return from;
  let x = from; while (x % t !== 0) x++; return x;
}
function offOK(id) {
  const p = S.p, y = yearNow(), o = OFF_ALL()[id], pol = POL(), K = POL_CC[p.country];
  if (!o) return 'Inconnu';
  if (pol.off && pol.off.id === id) return 'Tu occupes déjà ce poste';
  if (p.prison) return 'Pas depuis une cellule';
  if (p.age < fv(o.age, y)) return `Dès ${fv(o.age, y)} ans`;
  if (p.gender === 'F') {
    if (o.sex === 'M' && (!o.sexTo || y <= o.sexTo)) return y < 1789 ? 'Réservé aux hommes à ton époque' : 'Interdit aux femmes à ton époque';
    if (id.startsWith('g_') && K && o.el !== 'top' && y < (o.el === 'app' ? Math.max(K.fem, 1900) : K.fem)) return 'Interdit aux femmes à ton époque';
  }
  if (pol.inelig && y < pol.inelig) return `Inéligible jusqu'en ${pol.inelig}`;
  const w = fv(o.wealth, y); if (w && p.wealth < w && !isRoyal() && !(isNoble() && y < 1789)) return y < 476 ? 'Réservé aux familles riches (le cens)' : y >= 1815 && y < 1848 ? 'Il faut payer le cens (des centaines de francs d\'impôts directs) pour être éligible' : 'Réservé aux familles riches et nobles';
  if (o.need === 'conseil_m' && !(pol.off && pol.off.id === 'conseil_m')) return 'Il faut d\'abord siéger au conseil municipal';
  if (o.need === 'local' && !pol.hist.some(h => (OFF_ALL()[h.id] || {}).lvl <= 3 && (OFF_ALL()[h.id] || {}).el !== 'app')) return 'Il faut un premier mandat local';
  if (typeof o.need === 'number' && pol.maxL < o.need) return `Il faut déjà avoir été ${o.need >= 6 ? 'ministre' : o.need >= 5 ? 'ministre ou sénateur' : 'député ou ministre'}`;
  if (K && K.born && o.head && p.lived[0] !== p.country) return 'Il faut être né dans le pays';
  if (o.el === 'app' && o.lvl - pol.maxL > 3 && !isRoyal() && !(y < 1789 && p.wealth >= 3)) return 'Il te faut d\'abord des mandats plus modestes';
  if (o.head && o.el === 'app' && id === 'g_head' && pol.party && !partyIsBig()) return 'Ton parti est trop petit pour gouverner';
  return '';
}
function partyStr() { const pol = POL(); if (!pol.party) return 0; const pt = polParties().find(x => x.id === pol.party); return pt ? pt.s : 0; }
function partyIsBig() { const L = polParties(); if (!L.length) return true; const mx = Math.max(...L.map(x => x.s)); return partyStr() >= mx * .7; }
/* ---------- Score électoral ---------- */
function polScore(id, bonus = 0, inc = false, est = false) {
  const p = S.p, pol = POL(), o = OFF_ALL()[id], lvl = o.lvl, ps = pol.party ? partyStr() : (lvl <= 2 ? .12 : .04);
  return .5 + (pol.pop - 40) / 100 + (hid('charm') - 50) / 300 + (p.st.looks - 50) / 500 + (p.st.smarts - 50) / 500 + Math.min(p.fame || 0, 60) / 300
    + (ps - .2) * .6 + (pol.prk || 0) * .012 + (inc ? .06 : 0) - pol.scand * .04 + bonus + (est ? 0 : luck() * .12 + rnd(-10, 10) / 100) + (isRoyal() ? .05 : 0);
}
const polThr = id => .45 + OFF_ALL()[id].lvl * .04;
const PROP = ['conseil_m', 'conseil_r', 'depute_eu', 'assemblee', 'etats_g', 'g_local', 'echevin'];
/* Mode de scrutin des législatives : deux tours, ou proportionnelle (1871, 1885, 1919-1924, 1945-1956, 1986) */
const depMode = (y = yearNow()) => (y >= 1945 && y < 1958) || y === 1986 || y === 1885 || y === 1871 || (y >= 1919 && y < 1928) ? 'prop' : (y >= 1852 && y < 1871) || (y >= 1876 && y < 1919) || (y >= 1928 && y < 1945) || y >= 1958 ? 'two' : 'one';
const isProp = id => PROP.includes(id) || (id === 'depute' && S.p.country === 'FR' && depMode() === 'prop');
/* ---------- Prendre et quitter une fonction ---------- */
function takeOffice(id) {
  const p = S.p, pol = POL(), o = OFF_ALL()[id], y = yearNow(), t = fv(o.term, y);
  let cu = null;
  if (pol.off && pol.off.id !== id) { if (cumulOK(pol.off.id, id)) { cu = { off: pol.off, loc: pol.loc }; pol.off = null; pol.loc = null; } else endOffice(true); }
  const until = electYears(id) ? nextElection(id, y + 1) : t >= 99 ? null : y + t;
  pol.off = { id, since: y, until, n: 1, place: id === 'gouv_mars' ? 'Mars' : o.exec === 'loc' || o.lvl <= 2 ? p.city : null };
  pol.hist.push({ id, n: offName(id), a: y, b: null });
  if (cu) pol.hist[pol.hist.length - 1].cum = cu.off.id;
  pol.mand++; pol.maxL = Math.max(pol.maxL, o.lvl); pol.cand = null;
  if (o.exec === 'nat') { const reg = regimeNow(); S.gov = { st: { pop: rnd(45, 65), elite: rnd(40, 65), fin: rnd(35, 65), stab: rnd(40, 65) }, ref: {}, war: null, kind: S.coup && id === 'g_dict' ? 'dict' : regKind(reg), since: y }; }
  if (o.exec === 'loc') pol.loc = { st: { pop: rnd(45, 65), elite: 50, fin: rnd(35, 65), stab: rnd(45, 65) }, kind: 'loc' };
  if (cu) { pol.cumul = cu; pol.loc = cu.loc; say(`Tu gardes ton mandat de ${lc1(offName(cu.off.id))} : te voilà ${lc1(offLabel())}. Le cumul des mandats, c'est la tradition française.`, 'n', 'Politique'); }
  if (['ministre', 'g_ministre', 'secr_etat'].includes(id)) queue('pol_portefeuille');
  if (['president', 'president2', 'president3'].includes(id) && p.country === 'FR' && y >= 1802) { const h = HON(); if (h.lh < 5) { h.lh = 5; h.lhY = y; } }
  p.fame = clamp((p.fame || 0) + o.lvl * 2);
}
function endOffice(silent) {
  const pol = S.p.pol; if (!pol || !pol.off) return;
  const h = pol.hist[pol.hist.length - 1]; if (h && h.b == null) h.b = yearNow();
  const o = OFF_ALL()[pol.off.id], was = pol.off.id;
  if (o && o.exec === 'nat') S.gov = null;
  pol.off = null; pol.loc = null;
  if (was === 'president' && yearNow() >= 1959 && S.p.country === 'FR' && !S.p.flags.ccDroit) { S.p.flags.ccDroit = 1; say('Ancien président de la République, tu deviens membre de droit et à vie du Conseil constitutionnel. Tu gardes aussi un bureau, une voiture et des gardes du corps.', 'n', 'Politique'); }
  if (pol.cumul) { const cu = pol.cumul; pol.cumul = null; pol.off = cu.off; pol.loc = cu.loc; }
}
/* ---------- Revenus du pouvoir (indemnités, liste civile) ---------- */
function powerIncome() {
  const p = S.p; let v = 0; if (p.prison) return 0;
  if (p.pol && p.pol.off) { const o = OFF_ALL()[p.pol.off.id]; if (o) v += (fv(o.sal) || 0) * polPay() * C().tax; }
  if (p.pol && p.pol.cumul) { const o = OFF_ALL()[p.pol.cumul.off.id]; if (o) v += (fv(o.sal) || 0) * .5 * polPay() * C().tax; }
  if (isRoyal() && p.age >= 16) { const R = S.realm, k = royalRank(); v += (R.pre ? 80000 : R.mon.who === 'player' ? (R.regent ? 800000 : R.pow === 'parl' ? 1500000 : 3000000) : k === 1 ? 500000 : 200000) * polPay(); }
  return v;
}
function powerRole() {
  const p = S.p;
  if (isRoyal()) return isMonarch() ? `${monName(S.realm.mon)} · ${cap1(rT('mon', p.gender))}` : cap1(royalTitle());
  if (p.pol && p.pol.off) return cap1(offLabel()) + (p.pol.partyN && OFF_ALL()[p.pol.off.id].lvl >= 3 ? ` (${shortParty(p.pol.partyN)})` : '');
  if (isNoble() && !p.job && !p.school && p.age >= 16) return nobleTitle(p, 1);
  return '';
}
const shortParty = n => n.replace(/ \(.*\)$/, '');
function curGov() { if (isMonarch() && famRules() && !S.realm.regent) return S.realm; const pol = S.p.pol; return S.gov && pol && pol.off && OFF_ALL()[pol.off.id].exec === 'nat' ? S.gov : null; }
/* ---------- L'année politique ---------- */
function polYear() {
  const p = S.p, pol = p.pol; if (!pol || S.dead) return;
  const y = yearNow(), reg = regimeNow();
  if (p.prison && pol.off) { endOffice(true); say('Ton mandat prend fin : difficile de siéger depuis une cellule.', 'b', 'Politique'); }
  pol.pop = clamp(pol.pop + (pol.off ? rnd(-1, 3) : -rnd(1, 3)));
  if (pol.scand > 0 && chance(.3)) pol.scand--;
  /* les partis changent avec les époques */
  if (pol.party && !polParties().some(x => x.id === pol.party)) {
    const L = polParties(), base = pol.party.replace(/\d+$/, ''), nx = L.find(x => x.n === pol.partyN) || L.find(x => x.id.replace(/\d+$/, '') === base) || L.filter(x => x.b === pol.bloc).sort((a, b) => b.s - a.s)[0];
    if (nx) { if (shortParty(nx.n) !== shortParty(pol.partyN)) say(`Ton parti, ${pol.partyN}, n'existe plus sous ce nom : tu suis le mouvement et tu rejoins ${nx.n}.`, 'n', 'Politique'); Object.assign(pol, { party: nx.id, partyN: nx.n, bloc: nx.b }); }
    else { say(`Ton parti, ${pol.partyN}, a disparu. Te voilà sans étiquette.`, 'n', 'Politique'); Object.assign(pol, { party: null, partyN: null, bloc: null }); }
  } else if (pol.party) { const pt = polParties().find(x => x.id === pol.party); if (pt) pol.partyN = pt.n; }
  if (pol.off && !regOffices(reg).includes(pol.off.id)) { const n = offName(pol.off.id); endOffice(true); say(`Changement de régime (${reg.n}) : ta fonction de ${lc1(n)} disparaît avec l'ancien monde.`, 'b', 'Politique'); }
  if (pol.cand && y >= pol.cand.y) {
    const why = offOK(pol.cand.id);
    if (!regOffices(reg).includes(pol.cand.id) || (why && !(pol.off && pol.off.id === pol.cand.id))) { say(`L'élection de ${lc1(offName(pol.cand.id))} n'a pas lieu pour toi : ${why ? lc1(why) : 'le régime a changé'}.`, 'n', 'Politique'); pol.cand = null; }
    else if (pol.cand.prim) { pol.cand.prim = false; queue('pol_primaire', { id: pol.cand.id }); }
    else queue('pol_election', { id: pol.cand.id, inc: !!(pol.off && pol.off.id === pol.cand.id) });
  } else if (pol.off && pol.off.until && y >= pol.off.until) {
    const o = OFF_ALL()[pol.off.id];
    if (o.el === 'dir' || o.el === 'ind') queue('pol_reelect');
    else { const n = offName(pol.off.id); endOffice(true); say(`Fin de ta mission de ${lc1(n)}. On te remercie avec une médaille et un pot de départ.`, 'n', 'Politique'); }
  } else if (pol.off && OFF_ALL()[pol.off.id].el === 'app' && !pol.off.until && chance(OFF_ALL()[pol.off.id].lvl >= 5 ? .18 : .07)) {
    const n = offName(pol.off.id); endOffice(true); pol.pop = clamp(pol.pop - 3);
    say(y < 1789 ? `Disgrâce : on t'a retiré ta charge de ${lc1(n)}. Le roi ne t'adresse plus la parole.` : `Remaniement : tu n'es plus ${lc1(n)}. Tu l'as appris par la radio, comme tout le monde.`.replace('par la radio', y >= 1990 ? 'sur ton téléphone' : y >= 1930 ? 'par la radio' : 'dans le journal'), 'b', 'Politique');
  }
  if (S.gov && pol.off && OFF_ALL()[pol.off.id].exec === 'nat') govYear();
  if (pol.loc && pol.off) { const G0 = pol.loc; G0.st.pop = clamp(G0.st.pop + (50 - G0.st.pop) * .1 + rnd(-5, 4)); G0.st.fin = clamp(G0.st.fin + rnd(-5, 4)); pol.pop = clamp(pol.pop + Math.round((G0.st.pop - 50) / 12)); }
  if (pol.off && chance(.04 + pol.scand * .03 + (p.dirty > 0 ? .05 : 0))) queue('pol_scandale');
  if (!pol.off && !pol.cand && pol.pop >= 45 && p.age >= 21 && chance(.12)) queue('pol_offer');
  if (reg.id === 'convention' && (y === 1793 || y === 1794) && pol.off && chance(.4)) queue('pol_terreur');
}
function govYear() {
  const G0 = S.gov, pol = S.p.pol, y = yearNow();
  realmDrift(G0, y);
  pol.pop = clamp(pol.pop + Math.round((G0.st.pop - 50) / 8));
  if (G0.kind === 'dict' || G0.kind === 'clan' || G0.kind === 'tribu') { if (chance(revolutionRisk(G0, y))) queue('pol_revolte'); }
  else if (G0.st.pop < 25 && chance(.35)) queue('pol_crise');
}
/* ---------- Actions ---------- */
function militer() {
  const p = S.p, pol = POL(), y = yearNow();
  if (lim('pol_mil', 2)) return ['Tu as assez milité cette année. Même tes amis t\'évitent.', 'x'];
  const g = rnd(2, 6) + (pol.party ? 1 : 0) + (pol.off ? 1 : 0); pol.pop = clamp(pol.pop + g); fx({ happy: rnd(-2, 2), health: -1 });
  const t = y < -3000 ? ['Tu parles fort autour du feu. Les anciens hochent la tête, ou dorment.', 'Tu offres ta plus belle peau de bête à un ancien. Il s\'en souviendra.']
    : y < -52 ? ['Tu offres un banquet à toute la tribu, avec du vin d\'Italie. On parle de toi.', 'Tu récites tes exploits à l\'assemblée des guerriers. Tu en inventes la moitié.']
      : y < 476 ? ['Tu fais campagne au forum, vêtu de ta toge blanchie à la craie : candidatus, littéralement « le blanchi ».', 'Tu paies des gladiateurs pour amuser le peuple. Le peuple t\'aime pour l\'instant.']
        : y < 1789 ? ['Tu fréquentes les notables et tu offres à boire aux échevins. Ça s\'appelle faire de la politique.', 'Tu fais la cour aux puissants dans les antichambres. Tu as mal aux genoux à force de courbettes.']
          : y < 1800 ? ['Tu harangues le club révolutionnaire du quartier. On t\'applaudit, on te surveille.', 'Tu écris un pamphlet incendiaire. Il circule dans tous les cafés.']
            : y < 1914 ? ['Tu fais un discours enflammé dans un banquet républicain. Le gigot était froid, ton discours brûlant.', 'Tu colles des affiches la nuit avec des copains. Tu t\'es collé les doigts.']
              : y < 1990 ? ['Tu tractes au marché le dimanche matin. Une dame t\'a donné un poireau.', 'Tu fais du porte-à-porte. Quatre chiens, trois portes claquées, un café.']
                : ['Tu tractes au marché et tu publies une vidéo face caméra. Elle fait 40 000 vues et 2 000 insultes.', 'Tu lances un fil sur les réseaux sociaux. Il devient viral pour une faute d\'orthographe.'];
  return [`${pick(t)} (notoriété +${g})`, 'g'];
}
function joinParty(pt) { const pol = POL(); if (pol.party === pt.id) return ['Tu en fais déjà partie.', 'x']; const was = pol.partyN; Object.assign(pol, { party: pt.id, partyN: pt.n, bloc: pt.b }); if (was) pol.pop = clamp(pol.pop - 4); return [was ? `Tu quittes ${was} pour ${pt.n}. Tes anciens camarades te traitent de girouette.` : `Tu prends ta carte : ${pt.n} (${BLOC_N[pt.b]}). ${pick(['On t\'a offert un stylo et un autocollant.', 'Ta première réunion a duré quatre heures pour décider de la date de la suivante.', 'Tu as déjà un ennemi dans la section locale.'])}`, 'g']; }
function runFor(id) {
  const pol = POL(), y = yearNow(), why = offOK(id); if (why) return [why, 'x'];
  const e = nextElection(id); if (e == null) return ['Aucune élection prévue pour ce mandat.', 'x'];
  const prev = pol.cand && pol.cand.id !== id ? ` Du coup, tu retires ta candidature au poste de ${lc1(offName(pol.cand.id))}.` : '';
  let extra = '';
  if (id === 'president' && y >= 1962 && S.p.country === 'FR' && !S.alt) { const P0 = parrainages(); if (!P0.ok) return [`Tu n'as récolté que ${P0.sig} parrainages d'élus sur les ${P0.need} nécessaires. Candidature impossible. Tu dénonces « un système verrouillé ».`, 'b']; extra = ` ${P0.sig} parrainages d'élus validés par le Conseil constitutionnel.`; }
  pol.cand = { id, y: e, prim: id === 'president' && y >= 2010 && S.p.country === 'FR' && pol.party && pol.party !== 'perso' && partyIsBig() };
  if (pol.cand.prim) extra += ' Mais il faudra d\'abord gagner la primaire de ton camp.';
  return [`Candidature déposée : ${lc1(offName(id))}. ${e === y + 1 ? 'Élection l\'an prochain.' : `Élection en ${yearLabel(e)}.`} ${pick(['Tu as commandé tes affiches. Ta photo est retouchée à 40 %.', 'Ta famille est fière, ou fait semblant.', 'Ton slogan tient en trois mots, dont un verbe.'])}${extra}${prev}`, 'g'];
}
function askPost(id) {
  const p = S.p, pol = POL(), o = OFF_ALL()[id], why = offOK(id); if (why) return [why, 'x'];
  if (lim('app_' + id, 1)) return ['Tu as déjà demandé cette année. Insister ferait mauvais genre.', 'x'];
  const gap = o.lvl - pol.maxL, c = clamp(Math.round(100 * (.45 - Math.max(0, gap - 1) * .18 + (pol.pop - 40) / 200 + (p.wealth - 1) * .06 + (isRoyal() ? .15 : 0) + (isNoble() && yearNow() < 1848 ? .06 + p.noble.r * .02 : 0) + (p.st.smarts - 50) / 400 + (pol.party && partyIsBig() ? .1 : 0))), 1, 95) / 100;
  if (chance(c)) { takeOffice(id); return [`Nommé${G('', 'e')} ${lc1(offName(id)).replace(/ \(nommée?\)/, '')} ! ${appTxt(id)}`, 'big']; }
  pol.pop = clamp(pol.pop - 1);
  return [pick(['On te répond que « ton profil est très intéressant ». C\'est non.', 'Le poste est allé au neveu de quelqu\'un.', 'Ta candidature a été égarée. Trois fois.']), 'b'];
}
function appTxt(id) {
  const y = yearNow();
  return ({ ministre: y >= 1958 ? 'Voiture avec chauffeur, gyrophare et une pile de dossiers que tu ne liras pas.' : 'Tu as un bureau sous les ors de la République et un huissier à chaîne.', prefet: 'Tu as un bel uniforme brodé, un képi et une résidence avec jardin.', pm: 'Matignon ! Tu dors quatre heures par nuit et on te hue partout.', pdc: 'Président du Conseil : la moyenne de durée d\'un gouvernement est de six mois. Profite.', principal: 'Tu gouvernes le royaume au nom du roi. Comme Richelieu, en moins rouge.', cons_roi: 'Tu siègeras au Conseil, debout, pendant que le roi est assis.', controleur: 'Tu tiens les finances du royaume. Elles sont dans un état lamentable.', senat_r: 'Tu portes la toge à bande pourpre. Tes voisins t\'appellent « Père conscrit ».', gouv_prov: 'Une province entière à gouverner, et surtout à pressurer.', comte_f: 'Le roi te confie un comté. Tu y rends la justice et lèves les troupes.', maire_palais: 'Tu es le vrai patron du royaume. Le roi, lui, se promène en char à bœufs.', g_head: 'Tu diriges le gouvernement. Les éditorialistes te donnent six mois.' })[id] || pick(['Tu as eu droit à un bureau et un tampon à ton nom.', 'La nouvelle fait trois lignes dans la gazette locale.']);
}
function winTxt(id) {
  const y = yearNow();
  return ({ conseil_m: 'Tu vas pouvoir passer tes soirées à débattre de l\'emplacement d\'un rond-point.', maire: 'Tu ceins l\'écharpe tricolore. Premier dossier : le chien du voisin qui aboie.', maire_c: 'Tu as les clés de la ville et le droit de porter une robe rouge.', maire_rev: 'Tu ceins l\'écharpe tricolore toute neuve. Le curé te regarde de travers.',
    depute: y >= 1950 ? 'Tu découvres l\'Assemblée, ses fauteuils rouges et sa buvette subventionnée.' : 'Tu siégeras au Palais-Bourbon en redingote. Tes discours dureront trois heures.', depute_rev: 'Tu vas écrire l\'Histoire. Et peut-être finir guillotiné·e, on verra.'.replace('guillotiné·e', G('guillotiné', 'guillotinée')),
    senateur: 'Tu entres au palais du Luxembourg, réputé pour son jardin et ses siestes.', president: 'Le soir de l\'élection, tu fêtes ça dans une brasserie chic. Les photos te suivront tout le mandat.', g_pres: 'Discours de victoire sous les confettis. Demain, tu découvres les dossiers secrets, et tu regrettes un peu.', president3: 'Tu as le droit d\'inaugurer les chrysanthèmes. C\'est à peu près tout.', president2: 'Le premier président élu au suffrage universel ! Ne prends pas trop goût au pouvoir.',
    edile: 'Tu t\'occupes des marchés, des égouts et des jeux. Surtout des jeux.', duumvir: 'Tu gouvernes la cité avec ton collègue, que tu détestes déjà.', vergobret: 'Tu as droit de vie et de mort sur la tribu, mais seulement pour un an.', etats_g: 'Tu as un cahier de doléances sous le bras et un long voyage devant toi.', depute_eu: 'Tu découvres Strasbourg, Bruxelles et les notes de frais.', conseil_d: 'Tu vas parler routes départementales pendant six ans. Passionnant.', conseil_r: 'Tu vas voter des budgets pour des lycées et des TER en retard.', g_head: 'Tu diriges le pays. Les sondages, eux, se dirigent vers le bas.' })[id] || 'Tes partisans t\'ont porté·e en triomphe. Ton dos s\'en souvient.'.replace('porté·e', G('porté', 'portée'));
}
function polActions() {
  const p = S.p, pol = POL(), y = yearNow(), reg = regimeNow(), L = [], offs = regOffices(reg), A = OFF_ALL();
  const elect = offs.filter(id => ['dir', 'ind'].includes(A[id].el)), appt = offs.filter(id => A[id].el === 'app'), parties = polParties();
  const G0 = S.gov && pol.off && OFF_ALL()[pol.off.id].exec === 'nat' ? S.gov : pol.loc && pol.off ? pol.loc : null;
  if (G0) L.push({ n: G0 === pol.loc ? (y < 1789 ? 'Administrer la ville' : 'Gérer ta commune') : 'Gouverner', d: G0 === pol.loc ? 'Travaux, impôts, fêtes' : `${reg.n}`, ic: 'gavel', c: '#f6c343', menu: () => govDecrees(G0, G0 === pol.loc) });
  L.push({ n: y < -3000 ? 'Te faire respecter du clan' : y < 476 ? 'Faire campagne' : y < 1789 ? 'Te faire des relations' : 'Militer', d: 'Notoriété politique +', ic: 'mic', run: militer });
  if (parties.length && p.age >= 16) L.push({ n: pol.party ? `Ton parti : ${shortParty(pol.partyN)}` : 'Adhérer à un parti', d: pol.party ? 'Changer de parti, ou le quitter' : `${parties.length} partis à ton époque`, ic: 'users',
    menu: () => parties.map(pt => ({ g: cap1(BLOC_N[pt.b]), n: pt.n, d: `${pt.id === pol.party ? 'Ton parti · ' : ''}Poids électoral ${Math.round(pt.s * 100)} %`, dis: pt.id === pol.party, run: () => joinParty(pt) })).concat(pol.party ? [{ g: 'Sans étiquette', n: 'Rendre ta carte', d: 'Redevenir sans étiquette', run: () => { const n = pol.partyN; Object.assign(pol, { party: null, partyN: null, bloc: null }); return [`Tu rends ta carte de ${n}. Personne ne te retient.`, 'n']; } }] : []) });
  pol2Menus().forEach(x => L.push(x));
  if (elect.length && p.age >= 16) L.push({ n: 'Se présenter à une élection', d: pol.cand ? `En campagne : ${lc1(offName(pol.cand.id))} (${yearLabel(pol.cand.y)})` : `${elect.length} mandat${elect.length > 1 ? 's' : ''} électif${elect.length > 1 ? 's' : ''}`, ic: 'chart',
    menu: () => elect.map(id => { const why = offOK(id), e = nextElection(id), sc = polScore(id, 0, false, true) - polThr(id); return { g: A[id].lvl <= 3 ? 'Local et régional' : A[id].lvl <= 4 ? 'National' : 'Sommet', n: cap1(offName(id)), d: why || (e == null ? 'Pas d\'élection prévue' : `Élection ${e === y + 1 ? 'l\'an prochain' : 'en ' + yearLabel(e)} · ${sc > .08 ? 'bien parti' + G('', 'e') : sc > -.06 ? 'serré' : sc > -.2 ? 'difficile' : 'mission impossible'}`), dis: !!why || e == null, run: () => runFor(id) }; }) });
  if (appt.length && p.age >= 18) L.push({ n: y < 1789 ? 'Briguer une charge' : 'Demander un poste', d: 'Nominations : relations, rang, réputation', ic: 'briefcase',
    menu: () => appt.map(id => { const why = offOK(id); return { g: A[id].lvl <= 3 ? 'Postes' : 'Hautes fonctions', n: cap1(offName(id)), d: why || (A[id].lvl - pol.maxL > 2 ? 'Très ambitieux pour ton rang' : 'Tente ta chance'), dis: !!why, run: () => askPost(id) }; }) });
  if (reg.id === 'clan' && !isRoyal() && p.age >= 16 && !(pol.off && pol.off.id === 'chef')) L.push({ n: 'Défier le chef du clan', d: 'Prendre sa place… ou y laisser ta peau', ic: 'fire', danger: 1, run: () => { if (lim('pol_defi', 1)) return ['Une fois par an, c\'est la règle.', 'x']; queue('pol_defi'); return ['', 'q']; } });
  if (coupOK()) L.push({ n: 'Tenter un coup d\'État', d: 'Tout ou rien', ic: 'shield', danger: 1, run: () => { if (lim('pol_coup', 1)) return ['Tes complices ont besoin de temps.', 'x']; queue('pol_coup'); return ['', 'q']; } });
  if (pol.off) L.push({ n: 'Démissionner', d: `Quitter ta fonction de ${lc1(offName(pol.off.id))}`, danger: 1, run: () => { const n = offName(pol.off.id); endOffice(); pol.pop = clamp(pol.pop - 5); return [`Tu démissionnes de ta fonction de ${lc1(n)}. ${pick(['Tu dis vouloir « passer plus de temps avec ta famille ». Ta famille est inquiète.', 'Tes adversaires sabrent le champagne.'])}`, 'n']; } });
  return L;
}
const MILJOB = /officier|général|colonel|capitaine|maréchal|légat|centurion|commandant|lieutenant/i;
function coupOK() {
  const p = S.p, pol = POL(), reg = regimeNow();
  if (p.age < 25 || p.prison || isRoyal() || reg.id === 'clan' || (pol.off && OFF_ALL()[pol.off.id].head)) return false;
  return pol.maxL >= 4 || (p.job && MILJOB.test(p.job.title)) || (yearNow() < 1800 && p.wealth >= 3 && pol.pop >= 40);
}
/* ---------- Coup d'État et nouveaux régimes ---------- */
function coupTry(how) {
  const p = S.p, pol = POL(), y = yearNow(), mil = p.job && MILJOB.test(p.job.title);
  const c = (how === 'army' ? .2 + (mil ? .2 : 0) : .12 + pol.pop / 250) + (UNSTABLE(y, p.country) ? .15 : 0) + pol.pop / 400 + luck() * .15 - (y >= 1960 ? .1 : 0) + (S.gov && S.gov.st.stab < 30 ? .1 : 0);
  if (chance(c)) { queue('pol_coup_ok'); return [how === 'army' ? 'Les blindés encerclent le palais, la radio passe de la musique militaire en boucle : le pouvoir est à toi.'.replace('Les blindés', y < 1900 ? 'Les grenadiers' : 'Les blindés').replace(', la radio passe de la musique militaire en boucle', y < 1920 ? ', les tambours battent' : ', la radio passe de la musique militaire en boucle') : 'La foule envahit les ministères et te porte en triomphe. Le gouvernement s\'enfuit par les jardins.', 'big']; }
  if (y < 1981 && chance(.35)) { die(`${G('fusillé', 'fusillée')} après l'échec de ton coup d'État. Tu as refusé le bandeau sur les yeux, par panache.`); return ['…', 'x']; }
  if (chance(.3)) { const d = exileDest(p.country, y); if (d) { if (pol.off) endOffice(true); exileTo(d); pol.pop = clamp(pol.pop - 15); return [`Le coup d'État tourne court. Tu t'enfuis de justesse et tu te retrouves en exil ${aArt(p.city)}. Tu publies des communiqués que personne ne lit.`, 'b']; } }
  if (pol.off) endOffice(true); pol.pop = clamp(pol.pop - 20);
  return arrest(rnd(8, 20), 'Ton coup d\'État a échoué : tes complices t\'ont dénoncé·e au premier interrogatoire.'.replace('dénoncé·e', G('dénoncé', 'dénoncée')));
}
function foundDynasty(kind) {
  const p = S.p, pol = POL(), y = yearNow(), cc = p.country, fr = cc === 'FR', emp = kind === 'emp';
  const ctry = countryName(cc), adj = fr ? 'des Français' : /^(États|Émirats|Pays-Bas)/.test(ctry) ? 'des ' + ctry : /^[AEIOUÉÈÊÎ]/.test(ctry) ? `d'${ctry}` : `de ${ctry}`;
  const cust = { h: `maison ${p.last}`, sur: p.last, pow: 'abs', law: 'male', realm: emp ? (fr ? 'l\'Empire français' : `l'Empire (${ctry})`) : (fr ? 'le royaume de France' : `le royaume (${ctry})`),
    mon: emp ? [`empereur ${adj}`, `impératrice ${adj}`] : [`roi ${adj}`, `reine ${adj}`], heir: emp ? ['prince impérial', 'princesse impériale'] : ['prince royal', 'princesse royale'], kid: ['prince', 'princesse'],
    res: fr ? 'le palais des Tuileries' : 'le palais présidentiel, rebaptisé palais impérial', names: [p.first].concat(NM_COURT.slice(0, 3)), namesF: NF_COURT.slice(0, 4) };
  if (pol.off) endOffice(true);
  S.realm = { cc, dk: -1, y0: y, h: cust.h, pre: false, pow: 'abs', law: 'male', chain: [], war: null, ref: {}, restored: false, cust, regent: false, fell: null,
    mon: { who: 'player', n: p.first, num: 0, f: p.gender === 'F', since: y }, st: { pop: rnd(45, 65), elite: rnd(40, 60), fin: rnd(35, 60), stab: rnd(35, 55) } };
  p.royal = { pop: clamp(pol.pop + 10), apan: null, renounced: false };
  S.alt = cc; S.altReg = null; S.coup = null; S.gov = null; p.wealth = 3; p.flags.coupOk = 1;
  queue('roy_couronne');
  return [emp ? `Tu te fais sacrer ${G('empereur', 'impératrice')}${fr ? ' à Notre-Dame, et tu poses la couronne toi-même sur ta tête' : ''}. Une nouvelle dynastie commence : la maison ${p.last}.` : `Tu te proclames ${G('roi', 'reine')}. Les héraldistes te dessinent un blason en une nuit : la maison ${p.last} est née.`, 'big'];
}
/* ---------- Événements politiques ---------- */
ev({ id: 'pol_election', title: 'Élection', keep: 1,
  t: (s, c) => { const id = c.id, o = OFF_ALL()[id], y = yearNow(), sc = polScore(id, 0, c.inc, true) - polThr(id);
    return `${o.el === 'ind' ? (id === 'president3' ? 'Le Parlement se réunit à Versailles pour élire le président.' : id === 'maire' ? 'Le conseil municipal se réunit pour élire le maire.' : 'Les grands électeurs vont voter.') : y < 476 ? 'Jour de vote : les citoyens défilent devant les urnes, tablette de cire à la main.' : y < 1789 ? 'Jour d\'élection : les bourgeois de la ville se réunissent pour désigner leurs représentants.' : y < 1914 ? 'Jour d\'élection : les électeurs défilent dans l\'isoloir improvisé de la mairie.' : 'Dernière ligne droite avant le scrutin.'} Mandat visé : ${lc1(offName(id))}. Les pronostics te disent ${sc > .08 ? 'favori' + G('', 'te') : sc > -.06 ? 'au coude-à-coude' : 'largement distancé' + G('', 'e')}. Un dernier effort ?`; },
  c: [
    [() => yearNow() < 476 ? 'Haranguer la foule au forum' : yearNow() < 1990 ? 'Multiplier les meetings' : 'Tout miser sur les réseaux sociaux', (s, c) => { fx({ health: -2 }); return electionResult(c, .04); }, (s, c) => OFF_ALL()[c.id].el === 'dir'],
    ['Débat télévisé', (s, c) => { const b = (s.p.st.smarts + hid('charm') - 100) / 300 + rnd(-6, 6) / 100; return electionResult(c, b, b > .03 ? pick(['Ta petite phrase assassine tourne en boucle le lendemain.', 'Ton adversaire a perdu ses fiches. Tu l\'as achevé.']) : b < -.03 ? pick(['Tu as confondu deux pays d\'Afrique en direct.', 'Tu as transpiré à grosses gouttes. Le maquilleur a démissionné.']) : 'Match nul. Personne ne se souvient de rien.'); }, (s, c) => yearNow() >= 1960 && OFF_ALL()[c.id].lvl >= 4 && OFF_ALL()[c.id].el === 'dir'],
    ['Promettre la lune', (s, c) => { POL().scand += 1; return electionResult(c, .06, 'Baisse d\'impôts, hausse des salaires, et du soleil le week-end.'); }],
    [(s, c) => OFF_ALL()[c.id].el === 'ind' ? 'Faire la tournée des électeurs un par un' : 'Serrer des mains au marché', (s, c) => { fx({ happy: -2 }); return electionResult(c, .03, chance(.2) ? 'Un électeur mécontent t\'a lancé un œuf. Belle visibilité.' : ''); }],
    ['Acheter des voix', (s, c) => { const cost = Math.round(OFF_ALL()[c.id].lvl * 15000 * polPay()); if (s.p.money < cost) return electionResult(c, 0, 'Tu voulais acheter des voix, mais tes caisses sont vides.'); fx({ money: -cost }); if (chance(yearNow() < 1900 ? .08 : .25)) { POL().scand += 2; const r = electionResult(c, -.1, 'Le scandale éclate en pleine campagne : on t\'a filmé·e distribuant des enveloppes.'.replace('filmé·e', yearNow() < 1900 ? 'surpris' + G('', 'e') : 'filmé' + G('', 'e'))); if (yearNow() >= 1900 && chance(.35)) { queue('trial', { y: rnd(1, 3), why: 'Fraude électorale', q: null, org: false }); } return r; } return electionResult(c, .1, yearNow() < 1900 ? 'Une tournée générale dans toutes les auberges du canton. C\'était l\'usage.' : 'Des enveloppes, des promesses de logement, des places en crèche. Personne n\'a rien vu.'); }],
    ['Laisser faire le destin', (s, c) => electionResult(c, 0)]
  ] });
function electionResult(c, bonus, note = '') {
  const id = c.id, p = S.p, pol = POL(), o = OFF_ALL()[id], s = polScore(id, bonus, c.inc), thr = polThr(id), win = s >= thr;
  pol.cand = null;
  const prop = isProp(id), pct = prop ? clamp(Math.round(18 + (s - thr) * 70 + rnd(-2, 2)), 4, 62) : win ? clamp(Math.round(51 + (s - thr) * 30 + rnd(0, 3)), 51, 76) : clamp(Math.round(49 + (s - thr) * 50 - rnd(0, 3)), 6, 49);
  const score = electionReport(id, win, pct, s, thr);
  const lead = note ? note + ' ' : '';
  if (win) { const was = pol.off && pol.off.id === id; if (was) { pol.off.n = (pol.off.n || 1) + 1; pol.off.until = electYears(id) ? nextElection(id, yearNow() + 1) : yearNow() + fv(o.term, yearNow()); pol.pop = clamp(pol.pop + 3); } else takeOffice(id); pol.pop = clamp(pol.pop + 4); fx({ happy: 12 });
    return [`${lead}${was ? 'Réélu' + G('', 'e') : 'Élu' + G('', 'e')} : ${lc1(offName(id))} !${score} ${was ? 'Tu rempiles pour un nouveau mandat.' : winTxt(id)}`, 'big']; }
  if (c.inc) { const n = offName(id); endOffice(true); }
  pol.pop = clamp(pol.pop - 3); fx({ happy: -10 });
  return [`${lead}${c.inc ? 'Battu' + G('', 'e') + ' : tu perds ton siège.' : 'Battu' + G('', 'e') + '.'}${score} ${pick(['Ton discours de défaite tremble un peu. Tes militants pleurent dans les gobelets.', 'Tu félicites ton adversaire du bout des lèvres. Les caméras ont tout vu.', 'Tu annonces que « le combat continue ». Il continue surtout au bar.'])}`, 'b'];
}
const termCap = () => { const p = S.p, o = p.pol.off, y = yearNow(); return o && ((o.id === 'president' && y >= 2008) || (o.id === 'g_pres' && p.country === 'US' && y >= 1951)) && (o.n || 1) >= 2; };
ev({ id: 'pol_reelect', title: 'Fin de mandat', if: s => !!(s.p.pol && s.p.pol.off),
  t: s => termCap() ? `Ton second mandat de ${lc1(offName(s.p.pol.off.id))} s'achève, et la Constitution t'interdit d'en briguer un troisième. Tu fais tes cartons.` : `Ton mandat de ${lc1(offName(s.p.pol.off.id))} arrive à son terme. On te demande partout : « Tu y retournes ? »`,
  c: [
    ['Te représenter', s => { queue('pol_election', { id: s.p.pol.off.id, inc: true }); return ['', 'q']; }, () => !termCap()],
    ['Écrire tes mémoires', s => { const n = offName(s.p.pol.off.id); endOffice(); const m = Math.round(rnd(3, 9) * 100000 * polPay()); fx({ money: m, happy: 5 }); return [`Fin de ton mandat de ${lc1(n)}. Tes mémoires, « ${pick(['Le pouvoir et la vie', 'Ce que j\'ai vu', 'Les leçons du pouvoir', 'Rien ne s\'est passé comme prévu'])} », se vendent bien : ${fmt(m)}. Tu donnes des conférences à prix d'or.`, 'g']; }, () => termCap()],
    ['Raccrocher', s => { const n = offName(s.p.pol.off.id); endOffice(); fx({ happy: 4 }); return [`Tu ne te représentes pas. Fin de ton mandat de ${lc1(n)}. Tu découvres les dimanches.`, 'n']; }]
  ] });
const SCANDALS = () => { const y = yearNow(); return y < 476 ? ['On t\'accuse d\'avoir détourné l\'argent des jeux du cirque.', 'Un rival affirme que tu as acheté les voix de toute une tribu avec du vin.'] : y < 1789 ? ['On t\'accuse d\'avoir détourné les impôts de la ville.', 'Un pamphlet anonyme raconte tes soirées. Tout Paris le lit sous le manteau.']
  : y < 1914 ? ['Tu figures sur la liste des « chéquards » d\'une affaire de canal mal financé.', 'Un journal t\'accuse d\'avoir vendu des décorations à des industriels.'] : y < 1990 ? ['Un hebdomadaire satirique révèle que tu as accepté des diamants d\'un dictateur ami.', 'On découvre que tu as fait repeindre ta maison de campagne aux frais de l\'État.']
    : ['Un journal révèle que ta famille entière était payée comme assistants parlementaires.', 'On apprend que des costumes de luxe t\'ont été offerts par un « ami ».', 'Une vidéo de toi en train d\'insulter un électeur fait 10 millions de vues.']; };
ev({ id: 'pol_scandale', title: 'Scandale', if: s => !!(s.p.pol && s.p.pol.off),
  init: () => ({ t: pick(SCANDALS()) }),
  t: (s, c) => `${c.t} Les journalistes campent devant chez toi.`,
  c: [
    ['Nier en bloc', s => { const pol = s.p.pol; if (chance(.5 - pol.scand * .08 + luck() * .2)) { pol.pop = clamp(pol.pop - 3); return ['« Je n\'ai rien à me reprocher. » L\'affaire s\'essouffle. Pour cette fois.', 'n']; } pol.pop = clamp(pol.pop - 15); pol.scand += 2; if (yearNow() >= 1900 && chance(.25)) { endOffice(true); return arrest(rnd(1, 4), 'Mis' + G('', 'e') + ' en examen, puis condamné' + G('', 'e') + '.'); } return ['Les preuves s\'accumulent. Ta cote s\'effondre, tes amis politiques ne répondent plus au téléphone.', 'b']; }],
    ['Démissionner', s => { const n = offName(s.p.pol.off.id); endOffice(); s.p.pol.scand = 0; s.p.pol.pop = clamp(s.p.pol.pop - 6); return [`Tu démissionnes de ta fonction de ${lc1(n)} « pour te consacrer à ta défense ». Dans deux ans, tout le monde aura oublié.`, 'n']; }],
    ['Dénoncer un complot des juges et des médias', s => { const pol = s.p.pol; if (chance(.45)) { pol.pop = clamp(pol.pop + 4); return ['Ta base électorale fait bloc derrière toi. Tes adversaires sont furieux, tes partisans encore plus.', 'g']; } pol.pop = clamp(pol.pop - 12); pol.scand++; return ['Personne ne te croit, même pas ta mère.', 'b']; }]
  ] });
ev({ id: 'pol_offer', title: 'Proposition', if: s => !!(s.p.pol && !s.p.pol.off),
  init: () => { const L = regOffices().filter(id => !offOK(id) && OFF_ALL()[id].lvl <= POL().maxL + 2); return { id: L.length ? pick(L) : null }; },
  t: (s, c) => c.id ? `${s.p.pol.party ? `Les dirigeants de ${s.p.pol.partyN}` : 'Des notables influents'} te proposent ${OFF_ALL()[c.id].el === 'app' ? 'un poste' : 'une investiture'} : ${lc1(offName(c.id))}.` : 'On te propose de prendre la tête d\'une association de pêcheurs à la ligne. Ce n\'est pas exactement le pouvoir.',
  c: [
    ['Accepter', (s, c) => { if (!c.id) { fx({ happy: 3 }); return ['Te voilà président·e d\'honneur de « La Truite joyeuse ». Tu as droit à une canne gravée.'.replace('président·e', G('président', 'présidente')), 'n']; } if (OFF_ALL()[c.id].el === 'app') { takeOffice(c.id); return [`${cap1(offName(c.id))} ! ${appTxt(c.id)}`, 'big']; } const e = nextElection(c.id); if (e == null) return ['Finalement, l\'élection est annulée. Dommage.', 'n']; POL().cand = { id: c.id, y: e }; POL().pop = clamp(POL().pop + 5); return [`Tu es ${G('investi', 'investie')} pour l'élection de ${yearLabel(e)}. Avec l'appareil du parti derrière toi.`, 'g']; }],
    ['Refuser', () => ['Tu refuses poliment. On ne te le proposera peut-être plus.', 'n']]
  ] });
ev({ id: 'pol_terreur', title: 'La Terreur', if: s => !!(s.p.pol && s.p.pol.off),
  t: () => 'Le Comité de salut public dresse des listes. Chaque matin, des collègues disparaissent de l\'Assemblée et réapparaissent sur la charrette. Ton nom circule.',
  c: [
    ['Dénoncer un collègue pour te couvrir', s => { if (chance(.85)) { s.p.pol.pop = clamp(s.p.pol.pop - 5); fx({ happy: -8 }); return ['Tu dénonces un député girondin. Il est guillotiné le lendemain. Toi, tu respires, mais tu dors mal.', 'n']; } die(`${G('guillotiné', 'guillotinée')} place de la Révolution, dénoncé${G('', 'e')} à ton tour par celui que tu croyais ton ami.`); return ['…', 'x']; }],
    ['Te faire tout petit', s => { if (chance(.75)) return ['Tu ne prends plus la parole, tu votes comme la majorité, tu changes de trottoir. Ça marche.', 'n']; die(`${G('guillotiné', 'guillotinée')} : ton silence a été jugé « suspect ».`); return ['…', 'x']; }],
    ['Prendre la défense des accusés', s => { if (chance(.45)) { s.p.pol.pop = clamp(s.p.pol.pop + 15); return ['Ton discours courageux sauve trois têtes et fait de toi une légende. Tu as eu de la chance.', 'big']; } die(`${G('guillotiné', 'guillotinée')}, comme ceux que tu défendais. L'Histoire te rendra hommage. Toi, tu ne le sauras pas.`); return ['…', 'x']; }]
  ] });
ev({ id: 'pol_crise', title: 'Crise politique', if: s => !!(S.gov && s.p.pol && s.p.pol.off),
  t: s => { const o = OFF_ALL()[s.p.pol.off.id]; return o.head ? `Ta cote de popularité est au plus bas. ${yearNow() >= 1960 ? 'Des centaines de milliers de manifestants défilent, les chaînes d\'info tournent en boucle.' : 'Les journaux réclament ta tête, les députés aussi.'}` : `L'opposition dépose une motion de censure contre ton gouvernement. Ça va voter.`; },
  c: [
    ['Négocier avec les groupes parlementaires', s => { if (chance(.55)) { stDelta(S.gov, { stab: 5, fin: -5 }); return ['Tu as promis une gare, deux ponts et un secrétariat d\'État. La motion échoue de quatre voix.', 'g']; } const n = offName(s.p.pol.off.id); endOffice(); s.p.pol.pop = clamp(s.p.pol.pop - 8); return [`La motion passe. Ton gouvernement tombe. Tu n'es plus ${lc1(n)}.`, 'b']; }, s => !OFF_ALL()[s.p.pol.off.id].head],
    ['Dégainer le 49.3', s => { stDelta(S.gov, { pop: -8, stab: -4 }); return ['Le texte passe sans vote. L\'opposition hurle au déni de démocratie et envahit les plateaux télé.', 'n']; }, s => yearNow() >= 1958 && s.p.country === 'FR' && ['pm'].includes(s.p.pol.off.id)],
    ['Dissoudre l\'Assemblée', s => { if (chance(.4 + S.gov.st.pop / 200)) { stDelta(S.gov, { pop: 10, stab: 8 }); return ['Les électeurs te donnent une majorité. Pari gagné, tu fanfaronnes.', 'big']; } stDelta(S.gov, { pop: -6, stab: -10 }); s.p.pol.pop = clamp(s.p.pol.pop - 10); return ['La dissolution tourne au désastre : ton camp perd les élections. Tu vas devoir cohabiter avec tes ennemis.', 'b']; }, s => OFF_ALL()[s.p.pol.off.id].head && yearNow() >= 1870],
    ['Changer de gouvernement', s => { stDelta(S.gov, { pop: 8 }); return ['Tu sacrifies ton Premier ministre. Il part avec une poignée de main et une rancune éternelle.', 'n']; }, s => OFF_ALL()[s.p.pol.off.id].head],
    ['Tenir bon', s => { stDelta(S.gov, { pop: -4, stab: -6 }); return ['Tu ne cèdes rien. Ça finira par se calmer. Ou pas.', 'n']; }],
    ['Démissionner', s => { const n = offName(s.p.pol.off.id); endOffice(); return [`Tu démissionnes. Fin de ta fonction de ${lc1(n)}. Tu pars sous les huées et tu reviens dans cinq ans sous les applaudissements, c'est souvent comme ça.`, 'n']; }]
  ] });
ev({ id: 'pol_revolte', title: 'Révolte', if: s => !!(S.gov && s.p.pol && s.p.pol.off),
  t: () => 'Le peuple se soulève contre ton pouvoir. Les rues se couvrent de barricades, une partie de l\'armée hésite.',
  c: [
    ['Réprimer', s => { if (chance(.4 + (S.gov.st.elite - 50) / 150)) { stDelta(S.gov, { stab: 15, pop: -15 }); return ['La révolte est écrasée. Le silence revient, la peur aussi.', 'n']; } return govFall(); }],
    ['Organiser des élections libres', s => { endOffice(); if (S.altReg === 'dict') { S.altReg = 'rep'; S.coup = null; } s.p.pol.pop = clamp(s.p.pol.pop + 15); return ['Tu rends le pouvoir au peuple. Les livres d\'histoire seront presque indulgents.', 'big']; }, () => yearNow() >= 1800],
    ['Fuir à l\'étranger', s => { const d = exileDest(s.p.country); endOffice(); if (S.altReg === 'dict') { S.altReg = 'rep'; S.coup = null; } if (d) { exileTo(d); return [`Tu fuis avec les caisses de l'État. Exil doré ${aArt(s.p.city)}.`, 'b']; } return ['Tu te caches dans une ferme, sous un faux nom.', 'b']; }]
  ] });
function govFall() {
  const p = S.p, y = yearNow(); endOffice(true); if (S.altReg === 'dict') { S.altReg = 'rep'; S.coup = null; }
  if (chance(y < 1950 ? .4 : .15)) { die(y < -3000 ? 'le crâne fracassé par le nouveau chef du clan.' : `${G('lynché', 'lynchée')} par la foule après la chute de ton régime.`); return ['…', 'x']; }
  return arrest(rnd(10, 30), 'Ton régime s\'effondre. Tu es arrêté' + G('', 'e') + ' en tentant de fuir.');
}
ev({ id: 'pol_coup', title: 'Coup d\'État', if: s => coupOK() || !!(s.p.pol && s.p.pol.maxL >= 4),
  t: () => { const y = yearNow(); return `${UNSTABLE(y, S.p.country) ? 'Le régime est à bout de souffle. ' : ''}Tes complices sont prêts. ${y < 1900 ? 'Quelques régiments te sont fidèles, et la foule gronde.' : 'Quelques généraux te suivent, et les réseaux sociaux bouillonnent.'} Comment frapper ?`; },
  c: [
    ['Avec l\'armée', () => coupTry('army')],
    ['Avec la rue', () => coupTry('street')],
    ['Renoncer au dernier moment', () => ['Tu annules tout. Tes complices te regardent comme une poule mouillée. Ils ont peut-être raison.', 'n']]
  ] });
ev({ id: 'pol_coup_ok', title: 'Le pouvoir', keep: 1,
  t: () => 'Le pouvoir est à toi. Il faut maintenant lui donner un nom. Les juristes attendent, plume à la main.',
  c: [
    [() => `Te proclamer ${G(offName('g_dict', 'M').toLowerCase(), offName('g_dict', 'F').toLowerCase())}`, () => { const p = S.p, y = yearNow(); S.alt = p.country; S.altReg = 'dict'; S.coup = { y, reg: y < 476 ? 'Dictature' : y < 1850 ? 'Consulat' : `Régime de ${p.first} ${p.last}` }; p.flags.coupOk = 1; takeOffice('g_dict'); return [`Te voilà ${lc1(offName('g_dict'))}. ${y < 1850 ? 'On frappe déjà des pièces à ton effigie.' : 'Ton portrait est accroché dans toutes les mairies, les écoles et les commissariats.'}`, 'big']; }],
    [() => `Te faire sacrer ${G('empereur', 'impératrice')}`, () => foundDynasty('emp'), () => yearNow() >= -27],
    [() => `Te proclamer ${G('roi', 'reine')}`, () => foundDynasty('roi'), () => yearNow() >= 476],
    ['Rendre aussitôt le pouvoir au peuple', s => { s.p.pol.pop = clamp(s.p.pol.pop + 25); s.p.flags.coupOk = 1; return ['Tu organises des élections libres dans la foulée. Tu entres dans l\'Histoire comme le putschiste le plus démocrate du monde.', 'big']; }]
  ] });
ev({ id: 'pol_defi', title: 'Le défi', keep: 1,
  t: () => 'Devant tout le clan rassemblé autour du feu, tu défies le chef. Il te toise, se lève, fait craquer ses doigts.',
  c: [
    ['Combat à mains nues', s => defiResult(.2 + (s.p.st.health - 50) / 200 + s.p.ath / 300)],
    ['L\'humilier devant tout le clan', s => defiResult(.18 + (s.p.st.smarts - 50) / 200 + (hid('charm') - 50) / 200)],
    ['Te dégonfler', () => { fx({ happy: -8 }); POL().pop = clamp(POL().pop - 10); return ['Tu bafouilles une excuse. Le clan rit pendant trois lunes.', 'b']; }]
  ] });
function defiResult(c) {
  const pol = POL();
  if (chance(c + pol.pop / 300 + luck() * .15)) { takeOffice('chef'); pol.pop = clamp(pol.pop + 20); return [`Victoire ! Le vieux chef s'enfuit dans la forêt en boitant. Te voilà ${lc1(offName('chef'))}. Tu as droit à la meilleure place près du feu et au plus gros morceau.`, 'big']; }
  if (chance(.25)) { die('le crâne fracassé par le chef du clan, sous les yeux de tous. Les enfants rejoueront la scène pendant des années.'); return ['…', 'x']; }
  fx({ health: -20, happy: -10 }); pol.pop = clamp(pol.pop - 15);
  return ['Le chef t\'a mis une raclée mémorable. Tu passes l\'hiver avec les côtes cassées et la honte.', 'b'];
}
/* ---------- La catégorie « Pouvoir » des actions ---------- */
ACT_CATS.push(['pouvoir', 'Pouvoir']);
CAT_COLOR.pouvoir = '#f6c343';
ACTIVITIES.push(
  { id: 'pol_cour', cat: 'pouvoir', ic: 'crown', n: () => S.realm && S.realm.pow === 'clan' ? 'La famille du chef' : 'La cour', d: () => cap1(royalTitle()), w: 'free', ok: p => p.age >= 3, why: () => 'Trop jeune', menu: () => royalActions(), roy: 1 },
  { id: 'pol_carriere', cat: 'pouvoir', ic: 'mic', n: () => S.p.pol && S.p.pol.off ? cap1(offName(S.p.pol.off.id)) : yearNow() < -3000 ? 'La vie du clan' : 'Politique', d: () => { const pol = S.p.pol; return pol && pol.off ? `${regimeNow().n} · notoriété ${pol.pop}` : pol ? `Notoriété ${pol.pop}${pol.party ? ' · ' + shortParty(pol.partyN) : ''}` : 'Entrer en politique'; }, w: 'free', ok: p => p.age >= 14 && !p.mil, why: p => p.mil ? 'Tu es sous les drapeaux' : 'Dès 14 ans', menu: () => polActions() }
);
