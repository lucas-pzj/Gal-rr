/* ===== GALÈRE v5.8 — le théâtre : pièces, représentations en série et troupe (carrière à part) ===== */
/* On ne joue pas au théâtre comme on peint : ici, une pièce montée ne se vend pas une fois, elle tient l'affiche
   plusieurs semaines — la critique du soir de la première décide de tout — et en parallèle existe un vrai métier
   salarié : intégrer une troupe (jusqu'à la Comédie-Française) pour jouer le répertoire des autres, grade après grade.
   p.theatre = { y0, tal, insp, works: [{id,n,y,q,status}], runs: [{id,n,y,weeks,box,tier}], company: {rank,rankN,n,sal,until}|null,
     fans, rep, prizes: [], nid, earned, last, ret } */
const theatPay = () => polPay();
const theatSk = (p = S.p) => p.skills.art_theatre || 0;
const THEAT_BASE = 2500;
function theatTitleGen() {
  const p = S.p, m = p.theatre, used = new Set(m.works.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(AT.theatre).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{P\}/g, p.first).replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, ''));
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `Pièce n° ${m.works.length + 1}`;
}
function theatStartItem() {
  return { n: 'Te lancer dans le théâtre', d: 'Écrire, monter des pièces, intégrer une troupe', ic: 'mask', c: '#c77dff', rt: '›', fn: () => run(theatStart, 'Théâtre') };
}
function theatStart() {
  const p = S.p, y = yearNow();
  if (p.theatre && !p.theatre.ret) return ['Tu as déjà une carrière théâtrale.', 'x'];
  if (p.art && p.art.d === 'theatre' && !p.art.ret) return ['Tu es déjà au théâtre (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_theatre) p.skills.art_theatre = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + ((hid('charm') - 50) + (p.st.looks - 50)) / 12);
  p.theatre = { y0: y, tal, insp: 70, works: [], runs: [], company: null, fans: 0, rep: 0, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  const w = gt(ART.theatre.who(y));
  return [`Te voilà ${lc1(w)}. ${pick(y < 1500 ? ['Ta troupe dort à la belle étoile, un soir sur deux.'] : ['Ta famille pense que c\'est une phase.', 'Ton père demande si c\'est un vrai métier.'])}`, 'big'];
}
function theatWrite() {
  const p = S.p, m = p.theatre;
  if (lim('th_write', 3)) return ['Il te faut du temps pour que les répliques viennent.', 'x'];
  const sk = theatSk(), q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10);
  m.insp = clamp(m.insp - rnd(10, 20));
  const gg = Math.max(1, Math.round(rnd(1, 3) * (p.age < 25 ? 1.3 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_theatre = clamp(sk + gg);
  m.works.push({ id: m.nid++, n: theatTitleGen(), y: yearNow(), q, status: 'atelier' });
  if (m.works.length > 60) m.works.splice(0, 1);
  return [`${pick(['Des nuits à noircir des pages de dialogue.', 'Les répliques te sont venues d\'un coup.', 'Une pièce de plus dans ton tiroir.'])} « ${m.works[m.works.length - 1].n} » (technique +${gg})`, 'g'];
}
const TH_TIER = ['Un four complet', 'Un accueil tiède', 'Une belle série', 'Un succès qui dure', 'Un triomphe, prolongé de force'];
function theatStage() {
  const p = S.p, m = p.theatre, y = yearNow();
  if (lim('th_stage', 2)) return ['Pas de nouvelle mise en scène possible cette année : les salles sont déjà réservées.', 'x'];
  const w = m.works.filter(w0 => w0.status === 'atelier').sort((a, b) => b.q - a.q)[0];
  if (!w) return ['Il te faut d\'abord écrire une pièce.', 'x'];
  const s = clamp(w.q * .55 + m.rep * .2 + (m.company ? m.company.rank * 4 : 0) + rnd(-25, 22) + luck() * 10);
  const t = s < 25 ? 0 : s < 45 ? 1 : s < 65 ? 2 : s < 85 ? 3 : 4;
  const weeks = [1, 2, 6, 14, 30][t];
  const box = Math.round(THEAT_BASE * theatPay() * weeks * .35 * Math.pow((m.rep + 15) / 30, 1.7) * (1 + luck() * .2) / 10) * 10;
  w.status = 'monté'; m.runs.push({ id: m.nid++, n: w.n, y, weeks, box, tier: t }); if (m.runs.length > 40) m.runs.splice(0, 1);
  m.rep = clamp(m.rep + [-5, -1, 4, 9, 14][t] * (1 - m.rep / 115)); m.fans += Math.round([2, 10, 50, 200][Math.min(t, 3)] * Math.pow(10, m.rep / 40));
  fx({ money: Math.max(0, box), happy: [-6, 0, 6, 11, 16][t] }); m.earned += box; m.last = y; p.fame = clamp((p.fame || 0) + [0, 0, 1, 3, 6][t]);
  return [`« ${w.n} » monte sur scène : ${TH_TIER[t].toLowerCase()}. ${weeks} semaine${weeks > 1 ? 's' : ''} à l'affiche, ${fmt(box)} de recette.`, t >= 3 ? 'big' : t >= 1 ? 'g' : 'b'];
}
const THEAT_REP = { pre: ['une tragédie antique', 'une farce grecque'], moy: ['un mystère religieux', 'une farce de foire'], classic: ['du Molière', 'du Racine', 'du Corneille'], mod: ['du Shakespeare', 'du théâtre contemporain', 'du Tchekhov'] };
function theatRepertoire() {
  const p = S.p, m = p.theatre, y = yearNow();
  if (lim('th_rep', 3)) return ['Tu as déjà assez tourné dans le répertoire cette année.', 'x'];
  const bucket = y < 476 ? 'pre' : y < 1450 ? 'moy' : y < 1850 ? 'classic' : 'mod', piece = pick(THEAT_REP[bucket]);
  const s = clamp(theatSk() * .45 + m.tal * .25 + (m.company ? m.company.rank * 6 : 0) + rnd(-20, 20) + luck() * 8);
  const gain = Math.round(THEAT_BASE * theatPay() * .6 * Math.max(.3, s / 60) * (m.company ? 1.3 : 1) / 10) * 10;
  m.rep = clamp(m.rep + (s > 65 ? 3 : s > 40 ? 1 : -1)); fx({ money: gain, happy: s > 55 ? 6 : -2 }); m.earned += gain; m.last = y;
  return [s > 70 ? `Tu incarnes un rôle dans ${piece} et la salle se souvient de toi longtemps. ${fmt(gain)}.` : s > 40 ? `Tu joues ${piece} honorablement. ${fmt(gain)}.` : `${cap1(piece)}, sans relief ce soir. ${fmt(gain)}.`, s > 70 ? 'big' : s > 40 ? 'g' : 'n'];
}
function theatCompanyMenu() {
  const p = S.p, m = p.theatre, y = yearNow();
  const fr = p.country === 'FR';
  if (lim('th_comp', 1)) return [{ n: 'Le prochain concours a lieu l\'an prochain', dis: 1, run: () => ['…', 'x'] }];
  if (fr && y >= 1680) return [{ n: m.company ? 'Viser l\'échelon supérieur' : 'Auditionner pour la Comédie-Française', d: m.company ? m.company.rankN : 'La maison de Molière', ic: 'star', c: '#c77dff', run: () => theatRankUp(true) }];
  return [{ n: m.company ? 'Viser l\'échelon supérieur' : 'Rejoindre une troupe permanente', d: m.company ? m.company.rankN : 'Un emploi stable, loin du vedettariat', ic: 'star', c: '#c77dff', run: () => theatRankUp(false) }];
}
const TH_RANKS_GENERIC = ['Comédien·ne de troupe', 'Second rôle permanent', 'Tête d\'affiche de la troupe'];
function theatRankUp(prestige) {
  const p = S.p, m = p.theatre, y = yearNow();
  const R = prestige ? AR_RANKS.theatre : TH_RANKS_GENERIC, N = prestige ? AR_NEED.theatre : [20, 42, 62];
  const next = m.company ? m.company.rank : 0;
  if (next >= R.length) return ['Tu es déjà au sommet de la hiérarchie.', 'x'];
  const sk = theatSk();
  if (sk < N[next] - 5 || !chance(.35 + (sk - N[next]) / 40 + luck() * .2)) { fx({ happy: -4 }); return [prestige ? `L'administrateur t'a ${G('écouté', 'écoutée')} poliment. C'est non, cette année.` : 'Refusé cette fois. Retente l\'an prochain.', 'b']; }
  const rankN0 = typeof R[next] === 'function' ? R[next](G) : R[next];
  m.company = { rank: next + 1, rankN: rankN0, n: prestige ? 'la Comédie-Française' : pick(['une troupe régionale', 'un théâtre municipal']), sal: Math.round(THEAT_BASE * (1 + next) * theatPay() / 10) * 10, until: y + 50 };
  m.rep = clamp(m.rep + 6 + next * 2); fx({ happy: 12 });
  return [`Te voilà : ${lc1(rankN0)}. ${prestige && next >= 1 ? 'Tu deviens copropriétaire de la maison de Molière.' : 'Un échelon de plus.'}`, 'big'];
}
function theatNetwork() {
  const p = S.p, m = p.theatre;
  if (lim('th_net', 1)) return ['Tu as déjà fait assez de mondanités cette année.', 'x'];
  m.rep = clamp(m.rep + rnd(0, 2)); m.fans += rnd(3, 25);
  if (chance(.22)) { m.rep = clamp(m.rep + 4); return [`Un ${pick(['metteur en scène influent', 'critique respecté', 'directeur de théâtre'])} te remarque.`, 'g']; }
  return [pick(['Un pot après la représentation, et des compliments polis.', 'Tu discutes technique avec d\'autres comédiens jusqu\'à l\'aube.']), 'n'];
}
function theatBoheme() {
  const p = S.p, m = p.theatre;
  if (lim('th_boh', 1)) return ['Tu as déjà assez traîné en coulisses cette année.', 'x'];
  m.insp = clamp(m.insp + rnd(20, 40)); fx({ happy: rnd(4, 8), health: -rnd(2, 6) });
  if (chance(.4)) vBump('alcool', rnd(4, 9));
  return [pick(['Une nuit en coulisses avec toute la troupe, à refaire le monde entre deux scènes.', 'Un after interminable après la première, dans un bar qui ferme à l\'aube.']) + ' (inspiration +)', 'g'];
}
function theatRetire() { const m = S.p.theatre; m.ret = 1; m.company = null; return [pick(['Tu quittes les planches, pour de bon, pour l\'instant.', 'Dernière représentation, derniers saluts.']), 'n']; }
function theatComeback() { const m = S.p.theatre; m.ret = 0; m.insp = 80; m.rep = clamp(m.rep * .75); return ['Retour sur scène, salle comble pour l\'occasion.', 'big']; }
function theatActions() {
  const p = S.p, m = p.theatre, L = [];
  if (m.ret) return [{ n: 'Remonter sur les planches', ic: 'star', run: () => theatComeback() }];
  L.push({ n: 'Écrire une pièce', d: `Inspiration ${m.insp}/100`, ic: 'mask', run: () => theatWrite() });
  L.push({ n: 'Monter la pièce', d: `${m.works.filter(w => w.status === 'atelier').length} texte(s) en réserve`, ic: 'mask', run: () => theatStage() });
  L.push({ n: 'Jouer un grand rôle du répertoire', d: 'Jouer le texte d\'un autre, sans pièce à toi', ic: 'star', run: () => theatRepertoire() });
  L.push({ n: m.company ? 'Ta troupe' : 'Intégrer une troupe', d: m.company ? `${m.company.rankN} · ${fmt(m.company.sal)}/an` : 'Un emploi stable, grade après grade', ic: 'users', menu: () => theatCompanyMenu() });
  L.push({ n: 'Réseauter', d: 'Metteurs en scène, critiques, directeurs', ic: 'users', run: () => theatNetwork() });
  L.push({ n: 'Vivre la bohème', d: 'Inspiration en hausse, santé en baisse', ic: 'glass', run: () => theatBoheme() });
  L.push({ n: 'Voir tes pièces', d: `${m.works.length} texte(s) · ${m.runs.length} mise(s) en scène${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => theatWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => theatRetire() });
  return L;
}
function theatWorksMenu() {
  const m = S.p.theatre;
  const items = m.runs.slice().reverse().slice(0, 30).map(r => ({ n: `🎭 « ${r.n} »`, d: `${yearLabel(r.y, 0)} · ${r.weeks} semaine${r.weeks > 1 ? 's' : ''} · ${fmt(r.box)}${r.pz ? ` · ${r.pz}` : ''}`, dis: 1, ic: r.tier >= 3 ? 'star' : 'mask', run: () => ['…', 'x'] }));
  return items.length ? items : [{ n: 'Aucune pièce montée pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
/* ---------- Prix ---------- */
const TH_PRIZES = [{ n: 'Molière du meilleur auteur', from: 1987, cc: ['FR'], need: 35, p: .18 }, { n: 'Tony Award', from: 1947, cc: ['US'], need: 45, p: .1 }];
function theatPrizes() {
  const p = S.p, m = p.theatre, y = yearNow();
  const best = m.runs.filter(r0 => r0.y >= y - 1 && r0.tier >= 3 && !r0.pz)[0]; if (!best) return;
  for (const P of TH_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || m.rep < P.need || !chance(P.p * (1 + (m.rep - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.rep = clamp(m.rep + 8); p.fame = clamp((p.fame || 0) + 6); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » !`, 'big', 'Théâtre'); break;
  }
}
function theatYear() {
  const p = S.p, m = p.theatre; if (!m || S.dead) return;
  const y = yearNow();
  let inc = 0;
  if (m.company) { inc += m.company.sal; }
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; }
  if (m.ret) return;
  m.insp = clamp(m.insp + rnd(10, 20));
  if (m.last == null || y - m.last >= 2) m.rep = clamp(m.rep - rnd(1, 4));
  if (p.age < 25) p.skills.art_theatre = clamp(theatSk() + rnd(0, 2));
  theatPrizes();
  theatLiberation();
  if (chance(.26)) { const L0 = ['th_critique', 'th_rival'].concat(m.runs.length ? ['th_trou'] : [], yearNow() >= 1941 && yearNow() <= 1942 && p.country === 'FR' && m.rep >= 25 ? ['th_occupation'] : []); queue(pick(L0)); }
}
ev({ id: 'th_critique', title: 'Critique assassine', keep: 1,
  t: s => { const r0 = s.p.theatre.runs[s.p.theatre.runs.length - 1]; return `Un critique démolit ${r0 ? `« ${r0.n} »` : 'ta dernière pièce'} : « ${pick(['Interminable', 'Prétentieux', 'Un four annoncé'])}. »`; },
  c: [
    ['Répondre dans la presse', s => { if (chance(.5)) { s.p.theatre.rep = clamp(s.p.theatre.rep + 3); return ['Ta repartie fait mouche.', 'g']; } s.p.theatre.rep = clamp(s.p.theatre.rep - 3); return ['Ta réponse sonne aigrie.', 'b']; }],
    ['Retourner à l\'écriture', s => { s.p.theatre.insp = clamp(s.p.theatre.insp + 10); return ['Tu transformes ta colère en travail.', 'n']; }]
  ] });
ev({ id: 'th_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 20, 55); c.n = `${x.first} ${x.last}`; } return `${c.n} monte sa pièce dans la salle d'à côté, le même soir que la tienne.`; },
  c: [
    ['Avancer la première', s => { if (chance(.5)) { s.p.theatre.rep = clamp(s.p.theatre.rep + 4); return ['Tu dégaines le premier. La presse vient chez toi.', 'g']; } return ['Précipitée, ta première est bâclée.', 'b']; }],
    ['Laisser faire', () => ['Que le meilleur gagne.', 'n']]
  ] });
ev({ id: 'th_trou', title: 'Trou de mémoire', keep: 1,
  t: () => 'En pleine représentation, le texte t\'échappe complètement. Un silence interminable.',
  c: [
    ['Improviser', s => { if (chance(.5)) { s.p.theatre.rep = clamp(s.p.theatre.rep + 2); return ['Ton improvisation est si bonne que personne ne remarque rien.', 'g']; } fx({ happy: -5 }); return ['Le souffleur te sauve in extremis, mais le public a vu.', 'b']; }],
    ['Appeler le souffleur', () => ['Le souffleur te souffle le texte. Sauvé·e de justesse.', 'n']]
  ] });
ev({ id: 'th_occupation', title: 'Le théâtre sous l\'Occupation', keep: 1,
  t: () => 'La censure allemande exige des coupes dans ta prochaine pièce — ou une tournée officielle en Allemagne.',
  c: [
    ['Refuser', s => { s.p.theatre.resist = 1; fx({ happy: -4 }); return ['Tu refuses. On te programme moins. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter la tournée', s => { s.p.theatre.collab = 1; const m0 = Math.round(THEAT_BASE * 2 * theatPay()); fx({ money: m0 }); return [`Tu pars en tournée (${fmt(m0)}).`, 'b']; }]
  ] });
function theatLiberation() { const p = S.p, m = p.theatre; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.th_lib) return; p.flags.th_lib = 1; if (m.collab) { m.rep = clamp(m.rep - 25); say('À la Libération, ta tournée sous l\'Occupation te rattrape.', 'b', 'Théâtre'); } else if (m.resist) { m.rep = clamp(m.rep + 8); say('On salue ton attitude pendant l\'Occupation.', 'g', 'Théâtre'); } }
/* ---------- Héritage ---------- */
function theatLegacy(old) {
  const m = old.theatre; if (!m || !m.runs.length) return;
  const v = Math.round(m.runs.reduce((t0, r0) => t0 + Math.pow(r0.tier / 2.5, 2), 0) * THEAT_BASE * .3 * polPay() * (1 + m.rep / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(`Les droits d'auteur de ${old.first} ${old.last} continuent de tomber à chaque reprise de ses pièces : ${fmt(v)} pour la famille.`, 'big', 'Théâtre');
}
/* ---------- Interface ---------- */
function theatSection() {
  const p = S.p, m = p.theatre, y = yearNow();
  let h = kv('Statut', esc(cap1(m.ret ? `${lc1(gt(ART.theatre.who(y)))} retraité${p.gender === 'F' ? 'e' : ''}` : lc1(gt(ART.theatre.who(y))))));
  h += barKV(`Réputation (${Math.round(m.rep)})`, m.rep, '--warn') + barKV(`Technique (${theatSk()})`, theatSk(), '--good');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Répertoire', `${m.works.length} pièce(s) · ${m.runs.length} mise(s) en scène`);
  if (m.company) h += kv('Troupe', `${esc(m.company.rankN)} (${esc(m.company.n)}) · <span class="num">${fmt(m.company.sal)}</span>/an`);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce au théâtre', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière théâtrale', html: `<div class="card kv">${h}</div>`, items: mapActs(theatActions(), 'Théâtre', 'mask', '#c77dff') };
}
