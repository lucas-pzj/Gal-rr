/* ===== GALÈRE v5.8 — la danse : chorégraphies, galas, troupe et risque de blessure (carrière à part) ===== */
/* On ne danse pas comme on écrit : ici le corps est l'instrument, et s'entraîner plus dur peut te briser autant
   que te faire progresser. Une vraie mécanique de blessure accompagne l'entraînement et la scène, en plus de la
   chorégraphie et d'une échelle de grade en compagnie (jusqu'à danseur étoile à l'Opéra).
   p.danse = { y0, tal, insp, pieces: [{id,n,y,q,status}], perfs: [{id,n,y,tier,box}], company: {rank,rankN,n,sal,until}|null,
     injury, fans, rep, prizes: [], nid, earned, last, ret } */
const dansePay = () => polPay();
const danseSk = (p = S.p) => p.skills.art_danse || 0;
const DANSE_BASE = 2000;
function danseTitleGen() {
  const p = S.p, m = p.danse, used = new Set(m.pieces.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(AT.danse).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{qui\}/g, () => pick(AW.qui)).replace(/\{P\}/g, p.first).replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, ''));
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `${yearNow() < 1581 ? 'Danse' : 'Ballet'} n° ${m.pieces.length + 1}`;
}
function danseStartItem() {
  return { n: 'Te lancer dans la danse', d: 'Chorégraphier, te produire, intégrer une compagnie', ic: 'disco', c: '#3fe0a0', rt: '›', fn: () => run(danseStart, 'Danse') };
}
function danseStart() {
  const p = S.p, y = yearNow();
  if (p.danse && !p.danse.ret) return ['Tu as déjà une carrière de danseur·se.', 'x'];
  if (p.art && p.art.d === 'danse' && !p.art.ret) return ['Tu danses déjà (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_danse) p.skills.art_danse = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + ((p.st.ath - 50) + (p.st.looks - 50)) / 10);
  p.danse = { y0: y, tal, insp: 70, pieces: [], perfs: [], company: null, injury: 0, fans: 0, rep: 0, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  const w = gt(ART.danse.who());
  return [`Te voilà ${lc1(w)}. ${pick(['Les cours commencent à l\'aube, à la barre.', 'Tes pieds souffriront autant que ton cœur dansera.'])}`, 'big'];
}
function danseChoreo() {
  const p = S.p, m = p.danse;
  if (lim('dn_choreo', 3)) return ['Il te faut du temps pour composer les enchaînements.', 'x'];
  const sk = danseSk(), q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10);
  m.insp = clamp(m.insp - rnd(10, 20));
  const gg = Math.max(1, Math.round(rnd(1, 3) * (p.age < 22 ? 1.3 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_danse = clamp(sk + gg);
  m.pieces.push({ id: m.nid++, n: danseTitleGen(), y: yearNow(), q, status: 'studio' });
  if (m.pieces.length > 60) m.pieces.splice(0, 1);
  return [`${pick(['Des heures en studio à répéter les mêmes huit comptes.', 'L\'enchaînement prend enfin forme.', 'Une chorégraphie de plus, couchée sur le papier.'])} « ${m.pieces[m.pieces.length - 1].n} » (technique +${gg})`, 'g'];
}
const DN_TIER = ['Un passage oublié', 'Une prestation correcte', 'Une ovation polie', 'Un triomphe', 'La salle debout, en larmes'];
function danseTrain() {
  const p = S.p, m = p.danse;
  if (lim('dn_train', 3)) return ['Ton corps a besoin de repos avant le prochain entraînement intensif.', 'x'];
  if (m.injury >= 70) return ['Impossible de t\'entraîner sérieusement avec une blessure pareille. Soigne-toi d\'abord.', 'x'];
  const intensity = m.injury > 30 ? 'prudent' : 'intensif';
  const riskBase = .05 + m.injury / 300 + (intensity === 'intensif' ? .05 : 0);
  if (chance(riskBase)) {
    const sev = Math.round(rnd(10, 35) * (intensity === 'intensif' ? 1.3 : .8));
    m.injury = clamp(m.injury + sev); fx({ happy: -8, health: -Math.round(sev / 3) });
    return [pick(['Une douleur sèche au tendon, en pleine répétition.', 'Ta cheville lâche sur une réception.', 'Un claquage, net, qui te coupe le souffle.']) + ` (blessure +${sev})`, 'b'];
  }
  const gg = Math.max(1, Math.round(rnd(1, 3) * (p.age < 20 ? 1.4 : p.age < 30 ? 1 : .6) * (.5 + m.tal / 125) * (1 - danseSk() / 125)));
  p.skills.art_danse = clamp(danseSk() + gg); m.injury = clamp(m.injury - rnd(0, 3));
  return [`${pick(['À la barre, des heures à corriger un détail.', 'Un travail technique exigeant, mais payant.'])} (technique +${gg})`, 'n'];
}
function danseRest() {
  const p = S.p, m = p.danse;
  if (lim('dn_rest', 1)) return ['Tu as déjà pris du repos cette année.', 'x'];
  const heal = Math.round(rnd(25, 45)); m.injury = clamp(m.injury - heal); fx({ happy: 4, health: 5 });
  return [m.injury > 0 ? `Kinésithérapie et repos forcé. Blessure réduite de ${heal}.` : 'Ton corps est enfin remis.', 'g'];
}
function dansePerform() {
  const p = S.p, m = p.danse, y = yearNow();
  if (lim('dn_perf', 2)) return ['Pas de nouvelle date de scène possible cette année : le calendrier est déjà plein.', 'x'];
  if (m.injury >= 85) return ['Impossible de monter sur scène dans cet état. Il faut te soigner.', 'x'];
  const w = m.pieces.filter(w0 => w0.status === 'studio').sort((a, b) => b.q - a.q)[0];
  const usingOwn = !!w;
  const base = usingOwn ? w.q : clamp(danseSk() * .5 + m.tal * .3);
  const penalty = m.injury > 0 ? m.injury / 2.2 : 0;
  const s = clamp(base * .6 + m.rep * .2 + (m.company ? m.company.rank * 5 : 0) - penalty + rnd(-20, 18) + luck() * 10);
  const t = s < 25 ? 0 : s < 45 ? 1 : s < 65 ? 2 : s < 85 ? 3 : 4;
  const box = Math.round(DANSE_BASE * dansePay() * .5 * Math.pow((m.rep + 15) / 30, 1.6) * (1 + luck() * .2) / 10) * 10;
  if (usingOwn) w.status = 'dansé';
  m.perfs.push({ id: m.nid++, n: usingOwn ? w.n : (y < 1581 ? 'Danse improvisée' : 'Soirée de répertoire'), y, tier: t, box });
  if (m.perfs.length > 40) m.perfs.splice(0, 1);
  m.rep = clamp(m.rep + [-5, -1, 4, 9, 14][t] * (1 - m.rep / 115)); m.fans += Math.round([2, 10, 50, 200][Math.min(t, 3)] * Math.pow(10, m.rep / 40));
  fx({ money: Math.max(0, box), happy: [-6, 0, 6, 11, 16][t], health: -rnd(1, 4) });
  if (chance(.05 + m.injury / 400)) { const sev = Math.round(rnd(8, 25)); m.injury = clamp(m.injury + sev); fx({ happy: -5 }); }
  m.earned += box; m.last = y; p.fame = clamp((p.fame || 0) + [0, 0, 1, 3, 6][t]);
  return [`${DN_TIER[t]}${usingOwn ? ` pour « ${w.n} »` : ''}. ${fmt(box)} de cachet.`, t >= 3 ? 'big' : t >= 1 ? 'g' : 'b'];
}
function danseCompanyMenu() {
  const p = S.p, m = p.danse, y = yearNow();
  const fr = p.country === 'FR';
  if (lim('dn_comp', 1)) return [{ n: 'Le prochain concours a lieu l\'an prochain', dis: 1, run: () => ['…', 'x'] }];
  if (fr) return [{ n: m.company ? 'Viser l\'échelon supérieur' : 'Passer le concours de l\'Opéra de Paris', d: m.company ? m.company.rankN : 'Du petit rat à l\'étoile', ic: 'star', c: '#3fe0a0', run: () => danseRankUp(true) }];
  return [{ n: m.company ? 'Viser l\'échelon supérieur' : 'Rejoindre une compagnie permanente', d: m.company ? m.company.rankN : 'Un emploi stable, loin du vedettariat', ic: 'star', c: '#3fe0a0', run: () => danseRankUp(false) }];
}
const DN_RANKS_GENERIC = ['Danseur·se de compagnie', 'Soliste', 'Danseur·se principal·e'];
function danseRankUp(prestige) {
  const p = S.p, m = p.danse, y = yearNow();
  const R = prestige ? AR_RANKS.danse : DN_RANKS_GENERIC, N = prestige ? AR_NEED.danse : [15, 40, 65];
  const next = m.company ? m.company.rank : 0;
  if (next >= R.length) return ['Tu es déjà au sommet de la hiérarchie.', 'x'];
  if (prestige && next === 0 && p.age > 13) return ['L\'école de danse de l\'Opéra prend les élèves entre 8 et 13 ans. Trop tard pour toi.', 'x'];
  if (m.injury >= 60) return ['Impossible de passer un concours dans cet état physique.', 'x'];
  const sk = danseSk();
  if (sk < N[next] - 5 || !chance(.35 + (sk - N[next]) / 40 + luck() * .2 - m.injury / 300)) { fx({ happy: -4 }); return [prestige ? 'Le jury t\'a regardé danser poliment. C\'est non, cette année.' : 'Refusé cette fois. Retente l\'an prochain.', 'b']; }
  const rankN0 = typeof R[next] === 'function' ? R[next](G) : R[next];
  m.company = { rank: next + 1, rankN: rankN0, n: prestige ? 'l\'Opéra de Paris' : pick(['une compagnie régionale', 'un ballet municipal']), sal: Math.round(DANSE_BASE * (1 + next) * dansePay() / 10) * 10, until: y + 50 };
  m.rep = clamp(m.rep + 6 + next * 2); fx({ happy: 12 });
  return [`Te voilà : ${lc1(rankN0)}. ${prestige && next >= 4 ? 'Ton nom s\'affiche désormais en tête des programmes.' : 'Un échelon de plus.'}`, 'big'];
}
function danseNetwork() {
  const p = S.p, m = p.danse;
  if (lim('dn_net', 1)) return ['Tu as déjà fait assez de mondanités cette année.', 'x'];
  m.rep = clamp(m.rep + rnd(0, 2)); m.fans += rnd(3, 25);
  if (chance(.22)) { m.rep = clamp(m.rep + 4); return [`Un ${pick(['chorégraphe influent', 'directeur de ballet', 'critique de danse'])} te remarque.`, 'g']; }
  return [pick(['Un pot après la représentation, les jambes encore tremblantes.', 'Tu discutes technique avec d\'autres danseurs jusqu\'à l\'aube.']), 'n'];
}
function danseRetire() { const m = S.p.danse; m.ret = 1; m.company = null; return [pick(['Le corps dit stop. Tu raccroches les pointes.', 'Dernière révérence, derniers saluts.']), 'n']; }
function danseComeback() { const m = S.p.danse; m.ret = 0; m.insp = 80; m.injury = clamp(m.injury * .5); m.rep = clamp(m.rep * .75); return ['Retour sur scène, salle comble pour l\'occasion.', 'big']; }
function danseActions() {
  const p = S.p, m = p.danse, L = [];
  if (m.ret) return [{ n: 'Remonter sur les planches', ic: 'star', run: () => danseComeback() }];
  L.push({ n: 'Créer une chorégraphie', d: `Inspiration ${m.insp}/100`, ic: 'disco', run: () => danseChoreo() });
  L.push({ n: 'S\'entraîner', d: m.injury > 30 ? 'Risque de blessure accru' : 'Technique en hausse', ic: 'bolt', run: () => danseTrain() });
  if (m.injury > 0) L.push({ n: 'Se soigner / se reposer', d: `Blessure actuelle : ${m.injury}/100`, ic: 'heart', run: () => danseRest() });
  L.push({ n: 'Se produire sur scène', d: `${m.pieces.filter(w => w.status === 'studio').length} chorégraphie(s) prête(s)`, ic: 'disco', run: () => dansePerform() });
  L.push({ n: m.company ? 'Ta compagnie' : 'Intégrer une compagnie', d: m.company ? `${m.company.rankN} · ${fmt(m.company.sal)}/an` : 'Un emploi stable, grade après grade', ic: 'users', menu: () => danseCompanyMenu() });
  L.push({ n: 'Réseauter', d: 'Chorégraphes, directeurs, critiques', ic: 'users', run: () => danseNetwork() });
  L.push({ n: 'Voir tes créations', d: `${m.pieces.length} chorégraphie(s) · ${m.perfs.length} représentation(s)${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => danseWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => danseRetire() });
  return L;
}
function danseWorksMenu() {
  const m = S.p.danse;
  const items = m.perfs.slice().reverse().slice(0, 30).map(r => ({ n: `💃 « ${r.n} »`, d: `${yearLabel(r.y, 0)} · ${DN_TIER[r.tier]} · ${fmt(r.box)}${r.pz ? ` · ${r.pz}` : ''}`, dis: 1, ic: r.tier >= 3 ? 'star' : 'disco', run: () => ['…', 'x'] }));
  return items.length ? items : [{ n: 'Aucune représentation pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
/* ---------- Prix ---------- */
const DN_PRIZES = [{ n: 'Benois de la Danse', from: 1992, cc: null, need: 40, p: .14 }, { n: 'Prix Nijinski', from: 1971, cc: null, need: 45, p: .1 }];
function dansePrizes() {
  const p = S.p, m = p.danse, y = yearNow();
  const best = m.perfs.filter(r0 => r0.y >= y - 1 && r0.tier >= 3 && !r0.pz)[0]; if (!best) return;
  for (const P of DN_PRIZES) {
    if (!avail(P, y) || m.rep < P.need || !chance(P.p * (1 + (m.rep - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.rep = clamp(m.rep + 8); p.fame = clamp((p.fame || 0) + 6); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » !`, 'big', 'Danse'); break;
  }
}
function danseYear() {
  const p = S.p, m = p.danse; if (!m || S.dead) return;
  const y = yearNow();
  let inc = 0;
  if (m.company) inc += m.company.sal;
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; }
  if (m.ret) { m.injury = clamp(m.injury - rnd(5, 10)); return; }
  m.insp = clamp(m.insp + rnd(10, 20));
  if (p.age >= 35) m.injury = clamp(m.injury + rnd(0, 3));
  if (m.last == null || y - m.last >= 2) m.rep = clamp(m.rep - rnd(1, 4));
  if (p.age < 22) p.skills.art_danse = clamp(danseSk() + rnd(0, 2));
  dansePrizes();
  danseLiberation();
  if (chance(.26)) { const L0 = ['dn_critique', 'dn_rival'].concat(m.injury < 50 ? ['dn_blessure'] : [], yearNow() >= 1941 && yearNow() <= 1942 && p.country === 'FR' && m.rep >= 25 ? ['dn_occupation'] : []); queue(pick(L0)); }
}
ev({ id: 'dn_critique', title: 'Critique assassine', keep: 1,
  t: s => { const r0 = s.p.danse.perfs[s.p.danse.perfs.length - 1]; return `Un critique démolit ${r0 ? `« ${r0.n} »` : 'ta dernière prestation'} : « ${pick(['Raide', 'Sans âme', 'Techniquement correct, artistiquement vide'])}. »`; },
  c: [
    ['Répondre dans la presse', s => { if (chance(.5)) { s.p.danse.rep = clamp(s.p.danse.rep + 3); return ['Ta repartie fait mouche.', 'g']; } s.p.danse.rep = clamp(s.p.danse.rep - 3); return ['Ta réponse sonne aigrie.', 'b']; }],
    ['Retourner en studio', s => { s.p.danse.insp = clamp(s.p.danse.insp + 10); return ['Tu transformes ta colère en travail.', 'n']; }]
  ] });
ev({ id: 'dn_rival', title: 'La rivale', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 18, 40); c.n = `${x.first} ${x.last}`; } return `${c.n} vise le même rôle principal que toi pour la prochaine saison.`; },
  c: [
    ['Redoubler d\'entraînement', s => { if (chance(.5)) { s.p.danse.rep = clamp(s.p.danse.rep + 4); return ['Le rôle est à toi.', 'g']; } const sev = Math.round(rnd(10, 25)); s.p.danse.injury = clamp(s.p.danse.injury + sev); return [`Tu te blesses à force de forcer (blessure +${sev}), et le rôle lui échappe.`, 'b']; }],
    ['Laisser faire', () => ['Que la meilleure gagne.', 'n']]
  ] });
ev({ id: 'dn_blessure', title: 'Petite alerte', keep: 1,
  t: () => 'Une douleur sourde persiste depuis l\'entraînement. Continuer ou lever le pied ?',
  c: [
    ['Continuer comme si de rien n\'était', s => { if (chance(.4)) { const sev = Math.round(rnd(15, 35)); s.p.danse.injury = clamp(s.p.danse.injury + sev); return [`La douleur empire brutalement (blessure +${sev}).`, 'b']; } return ['Finalement, ça passe.', 'n']; }],
    ['Lever le pied quelques jours', s => { s.p.danse.injury = clamp(s.p.danse.injury - rnd(10, 20)); return ['Prudence récompensée.', 'g']; }]
  ] });
ev({ id: 'dn_occupation', title: 'La danse sous l\'Occupation', keep: 1,
  t: () => 'On te propose de danser lors d\'un gala officiel organisé par les autorités d\'occupation.',
  c: [
    ['Refuser', s => { s.p.danse.resist = 1; fx({ happy: -4 }); return ['Tu refuses. On te programme moins. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter', s => { s.p.danse.collab = 1; const m0 = Math.round(DANSE_BASE * 2 * dansePay()); fx({ money: m0 }); return [`Tu danses au gala (${fmt(m0)}).`, 'b']; }]
  ] });
function danseLiberation() { const p = S.p, m = p.danse; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.dn_lib) return; p.flags.dn_lib = 1; if (m.collab) { m.rep = clamp(m.rep - 25); say('À la Libération, ton gala sous l\'Occupation te rattrape.', 'b', 'Danse'); } else if (m.resist) { m.rep = clamp(m.rep + 8); say('On salue ton attitude pendant l\'Occupation.', 'g', 'Danse'); } }
/* ---------- Héritage ---------- */
function danseLegacy(old) {
  const m = old.danse; if (!m || !m.perfs.length) return;
  const v = Math.round(m.perfs.reduce((t0, r0) => t0 + Math.pow((r0.tier + 1) / 3, 2), 0) * DANSE_BASE * .2 * polPay() * (1 + m.rep / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(`Les films de scène et photographies de ${old.first} ${old.last} se vendent encore : ${fmt(v)} pour la famille.`, 'big', 'Danse');
}
/* ---------- Interface ---------- */
function danseSection() {
  const p = S.p, m = p.danse, y = yearNow();
  let h = kv('Statut', esc(cap1(m.ret ? `${lc1(gt(ART.danse.who()))} retraité${p.gender === 'F' ? 'e' : ''}` : lc1(gt(ART.danse.who())))));
  h += barKV(`Réputation (${Math.round(m.rep)})`, m.rep, '--warn') + barKV(`Technique (${danseSk()})`, danseSk(), '--good');
  if (!m.ret) { h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy'); h += barKV(`Blessure (${m.injury})`, m.injury, m.injury > 50 ? '--bad' : '--warn'); }
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Répertoire', `${m.pieces.length} chorégraphie(s) · ${m.perfs.length} représentation(s)`);
  if (m.company) h += kv('Compagnie', `${esc(m.company.rankN)} (${esc(m.company.n)}) · <span class="num">${fmt(m.company.sal)}</span>/an`);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce à la danse', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière de danseur·se', html: `<div class="card kv">${h}</div>`, items: mapActs(danseActions(), 'Danse', 'disco', '#3fe0a0') };
}
