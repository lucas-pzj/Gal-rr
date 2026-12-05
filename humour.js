/* ===== GALÈRE v5.9 — l'humour : scène, chahut et montée sur le circuit (carrière à part) ===== */
/* On ne fait pas du stand-up comme du théâtre ou de la danse : pas d'examen, pas de troupe à intégrer — on monte
   sur scène, le public peut te chahuter en pleine vanne, et c'est ta capacité à retourner ça (ou pas) qui décide
   du soir. Le circuit se gravit tout seul, salle après salle, au mérite accumulé — des bars jusqu'aux zéniths.
   p.humour = { y0, tal, insp, bits: [{id,n,y,q,status:'carnet'}], sets: [{id,n,y,tier,fee,heckled,turned}],
     specials: [{id,n,y,tier,fee}], circuit, circuitProg, specialY, fans, rep, prizes: [], nid, earned, last, ret } */
const humPay = () => polPay();
const humSk = (p = S.p) => p.skills.art_humour || 0;
const HUM_BASE = 2500;
const HUM_CIRCUIT = ['Scène ouverte', 'Clubs de quartier', 'Théâtres', 'Zéniths et arènes', 'Légende vivante'];
const HUM_NEED = [0, 4, 10, 20, 34];
function humTitleGen() {
  const p = S.p, m = p.humour, used = new Set(m.bits.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(AT.humour).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{P\}/g, p.first).replace(/\{n\}/g, () => rnd(2, 99));
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `Sketch n° ${m.bits.length + 1}`;
}
function humStartItem() {
  return { n: 'Te lancer dans l\'humour', d: 'Écrire des vannes, monter sur scène, gravir le circuit', ic: 'mask', c: '#ffcc3d', rt: '›', fn: () => run(humStart, 'Humour') };
}
function humStart() {
  const p = S.p, y = yearNow();
  if (p.humour && !p.humour.ret) return ['Tu fais déjà carrière dans l\'humour.', 'x'];
  if (p.art && p.art.d === 'humour' && !p.art.ret) return ['Tu fais déjà de l\'humour (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_humour) p.skills.art_humour = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + ((hid('charm') - 50) + (p.st.smarts - 50)) / 12);
  p.humour = { y0: y, tal, insp: 70, bits: [], sets: [], specials: [], circuit: 0, circuitProg: 0, specialY: null, fans: 0, rep: 0, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  const w = gt(ART.humour.who(y));
  return [`Te voilà ${lc1(w)}. ${pick(['Première scène ouverte ce soir, dans l\'arrière-salle d\'un bar.', 'Ta famille ne te trouve pas si drôle que ça, en vrai.'])}`, 'big'];
}
function humWrite() {
  const p = S.p, m = p.humour;
  if (lim('hum_write', 3)) return ['Il te faut du temps pour écrire de nouvelles vannes.', 'x'];
  const sk = humSk(), q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10);
  m.insp = clamp(m.insp - rnd(10, 20));
  const gg = Math.max(1, Math.round(rnd(1, 3) * (p.age < 28 ? 1.3 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_humour = clamp(sk + gg);
  m.bits.push({ id: m.nid++, n: humTitleGen(), y: yearNow(), q, status: 'carnet' });
  if (m.bits.length > 60) m.bits.splice(0, 1);
  return [`${pick(['Des heures à peaufiner une chute.', 'Un nouveau sketch, prêt à être testé.', 'Tu notes une idée griffonnée sur un coin de nappe.'])} « ${m.bits[m.bits.length - 1].n} » (technique +${gg})`, 'g'];
}
const HUM_TIER = ['Un four complet', 'Un accueil poli', 'De bons rires', 'La salle hurle de rire', 'Standing ovation'];
function humStage() {
  const p = S.p, m = p.humour, y = yearNow();
  if (lim('hum_stage', 3)) return ['Pas de nouvelle date possible cette année : le calendrier est plein.', 'x'];
  const b = m.bits.filter(b0 => b0.status === 'carnet').sort((a, b2) => b2.q - a.q)[0];
  const base = clamp((b ? b.q : humSk() * .4) * .5 + humSk() * .3 + m.tal * .2 + m.circuit * 4 + rnd(-15, 15) + luck() * 8);
  const heckleCh = Math.max(.04, Math.min(.45, .4 - m.circuit * .07 - m.rep / 300));
  let s = base, heckled = 0, turned = 0;
  let note = '';
  if (chance(heckleCh)) {
    heckled = 1;
    const comeback = Math.max(.05, Math.min(.9, .35 + (humSk() - 40) / 150 + luck() * .2));
    if (chance(comeback)) { s = clamp(base + rnd(15, 30)); turned = 1; note = ' Un type te chahute, ta repartie assassine met la salle à terre.'; }
    else { s = clamp(base - rnd(20, 40)); note = ' Un chahuteur te déstabilise, et tu ne retombes jamais sur tes pattes.'; }
  }
  const t = s < 20 ? 0 : s < 42 ? 1 : s < 65 ? 2 : s < 85 ? 3 : 4;
  const fee = Math.round(HUM_BASE * humPay() * .25 * (1 + m.circuit * .7) * Math.pow((m.rep + 15) / 30, 1.5) * (1 + luck() * .2) / 10) * 10;
  if (b) b.status = 'joué';
  m.sets.push({ id: m.nid++, n: b ? b.n : 'Impro de scène', y, tier: t, fee, heckled, turned });
  if (m.sets.length > 50) m.sets.splice(0, 1);
  m.rep = clamp(m.rep + [-5, -1, 3, 8, 13][t] * (1 - m.rep / 115)); m.fans += Math.round([2, 10, 50, 220][Math.min(t, 3)] * Math.pow(10, m.rep / 40));
  m.circuitProg += [0, 1, 2, 3, 5][t];
  fx({ money: Math.max(0, fee), happy: [-6, 0, 6, 11, 16][t] }); m.earned += fee; m.last = y; p.fame = clamp((p.fame || 0) + [0, 0, 1, 2, 5][t]);
  let up = '';
  if (m.circuit < HUM_CIRCUIT.length - 1 && m.circuitProg >= HUM_NEED[m.circuit + 1]) { m.circuit++; up = ` Tu passes un cap : te voilà sur le circuit « ${HUM_CIRCUIT[m.circuit]} ».`; }
  return [`${HUM_TIER[t]}.${note}${up} ${fmt(fee)}.`, t >= 3 || up ? 'big' : t >= 1 ? 'g' : 'b'];
}
function humSpecial() {
  const p = S.p, m = p.humour, y = yearNow();
  if (m.circuit < 3) return ['Il te faut d\'abord percer sur les grandes scènes avant de décrocher un spécial.', 'x'];
  if (m.rep < 45) return ['Pas encore assez de réputation pour qu\'on te propose un spécial.', 'x'];
  if (m.specialY != null && y - m.specialY < 4) return ['Pas de nouveau spécial possible avant quelques années.', 'x'];
  const s = clamp(humSk() * .4 + m.tal * .3 + m.rep * .2 + rnd(-15, 15) + luck() * 10);
  const t = s < 40 ? 1 : s < 60 ? 2 : s < 80 ? 3 : 4;
  const fee = Math.round(HUM_BASE * humPay() * 6 * (1 + t) * (1 + m.rep / 80) / 10) * 10;
  m.specialY = y; m.specials.push({ id: m.nid++, n: humTitleGen(), y, tier: t, fee });
  m.rep = clamp(m.rep + [0, 2, 6, 11, 16][t]); p.fame = clamp((p.fame || 0) + [0, 3, 6, 10, 16][t]); m.fans += Math.round([0, 500, 2000, 8000][Math.min(t - 1, 3)] * Math.pow(10, m.rep / 50));
  fx({ money: fee, happy: 14 }); m.earned += fee; m.last = y;
  return [`Ton spécial est filmé et diffusé : ${['', 'accueil correct', 'bien reçu', 'un carton', 'un évènement national'][t]}. ${fmt(fee)}.`, t >= 3 ? 'big' : 'g'];
}
function humNetwork() {
  const p = S.p, m = p.humour;
  if (lim('hum_net', 1)) return ['Tu as déjà fait assez de mondanités cette année.', 'x'];
  m.rep = clamp(m.rep + rnd(0, 2)); m.fans += rnd(3, 25);
  if (chance(.22)) { m.rep = clamp(m.rep + 4); return [`Un·e ${pick(['programmateur·rice de salle', 'producteur·rice télé', 'autre humoriste reconnu·e'])} te remarque.`, 'g']; }
  return [pick(['Un verre avec d\'autres humoristes après le show, à comparer les vannes qui marchent.', 'Tu traînes en coulisses, affûtant ton sens de la repartie.']), 'n'];
}
function humOpenMic() {
  const p = S.p, m = p.humour;
  if (lim('hum_mic', 1)) return ['Tu as déjà pas mal traîné en scène ouverte cette année.', 'x'];
  m.insp = clamp(m.insp + rnd(15, 30)); fx({ happy: rnd(2, 6) });
  return [pick(['Une scène ouverte anonyme, juste pour tester de nouvelles vannes sans pression.', 'Tu testes du nouveau matériel devant trois spectateurs et un barman distrait.']) + ' (inspiration +)', 'g'];
}
function humRetire() { const m = S.p.humour; m.ret = 1; return [pick(['Tu raccroches le micro. Pour de bon, pour l\'instant.', 'Dernier rappel, dernière vanne.']), 'n']; }
function humComeback() { const m = S.p.humour; m.ret = 0; m.insp = 80; m.rep = clamp(m.rep * .75); return ['Retour sur scène, salle comble pour l\'occasion.', 'big']; }
function humActions() {
  const p = S.p, m = p.humour, L = [];
  if (m.ret) return [{ n: 'Remonter sur scène', ic: 'star', run: () => humComeback() }];
  L.push({ n: 'Écrire de nouvelles vannes', d: `Inspiration ${m.insp}/100`, ic: 'mask', run: () => humWrite() });
  L.push({ n: 'Monter sur scène', d: `Circuit : ${HUM_CIRCUIT[m.circuit]}`, ic: 'mask', run: () => humStage() });
  if (m.circuit >= 3) L.push({ n: 'Décrocher un spécial', d: m.rep >= 45 ? 'Filmé, diffusé, à ne pas rater' : 'Pas encore assez de réputation', ic: 'star', run: () => humSpecial() });
  L.push({ n: 'Tester en scène ouverte', d: 'Inspiration en hausse, sans pression', ic: 'moon', run: () => humOpenMic() });
  L.push({ n: 'Réseauter', d: 'Programmateurs, producteurs, autres humoristes', ic: 'users', run: () => humNetwork() });
  L.push({ n: 'Voir ton répertoire', d: `${m.bits.length} sketch(s) · ${m.sets.length} date(s)${m.specials.length ? ` · ${m.specials.length} spécial(aux)` : ''}${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => humWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => humRetire() });
  return L;
}
function humWorksMenu() {
  const m = S.p.humour;
  const items = m.sets.slice().reverse().slice(0, 25).map(r => ({ n: `🎤 « ${r.n} »`, d: `${yearLabel(r.y, 0)} · ${HUM_TIER[r.tier]}${r.turned ? ' · chahut retourné' : r.heckled ? ' · chahuté' : ''} · ${fmt(r.fee)}`, dis: 1, ic: r.tier >= 3 ? 'star' : 'mask', run: () => ['…', 'x'] }));
  const sp = m.specials.slice().reverse().slice(0, 10).map(r => ({ n: `📺 Spécial « ${r.n} »`, d: `${yearLabel(r.y, 0)} · ${fmt(r.fee)}`, dis: 1, ic: 'star', run: () => ['…', 'x'] }));
  const all = sp.concat(items);
  return all.length ? all : [{ n: 'Rien joué pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
/* ---------- Prix ---------- */
const HUM_PRIZES = [{ n: 'Molière de l\'humour', from: 1987, cc: ['FR'], need: 35, p: .16 }, { n: 'Globe de Cristal du meilleur one-man/one-woman show', from: 1999, cc: ['FR'], need: 40, p: .12 }];
function humPrizes() {
  const p = S.p, m = p.humour, y = yearNow();
  const best = m.sets.filter(r0 => r0.y >= y - 1 && r0.tier >= 3 && !r0.pz)[0]; if (!best) return;
  for (const P of HUM_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || m.rep < P.need || !chance(P.p * (1 + (m.rep - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.rep = clamp(m.rep + 8); p.fame = clamp((p.fame || 0) + 6); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » !`, 'big', 'Humour'); break;
  }
}
function humYear() {
  const p = S.p, m = p.humour; if (!m || S.dead) return;
  const y = yearNow();
  if (m.ret) return;
  m.insp = clamp(m.insp + rnd(10, 20));
  if (m.last == null || y - m.last >= 2) m.rep = clamp(m.rep - rnd(1, 4));
  if (p.age < 28) p.skills.art_humour = clamp(humSk() + rnd(0, 2));
  humPrizes();
  humLiberation();
  if (chance(.26)) { const L0 = ['hum_critique', 'hum_rival'].concat(y >= 2005 && m.rep >= 20 ? ['hum_viral'] : [], m.rep >= 30 ? ['hum_bad_buzz'] : [], yearNow() >= 1941 && yearNow() <= 1942 && p.country === 'FR' && m.rep >= 25 ? ['hum_occupation'] : []); queue(pick(L0)); }
}
ev({ id: 'hum_critique', title: 'Critique assassine', keep: 1,
  t: s => { const r0 = s.p.humour.sets[s.p.humour.sets.length - 1]; return `Un critique démonte ${r0 ? `« ${r0.n} »` : 'ton dernier spectacle'} : « ${pick(['Pas drôle', 'Facile', 'Daté'])}. »`; },
  c: [
    ['Répondre dans la presse', s => { if (chance(.5)) { s.p.humour.rep = clamp(s.p.humour.rep + 3); return ['Ta repartie fait mouche.', 'g']; } s.p.humour.rep = clamp(s.p.humour.rep - 3); return ['Ta réponse sonne aigrie.', 'b']; }],
    ['Retourner écrire', s => { s.p.humour.insp = clamp(s.p.humour.insp + 10); return ['Tu transformes ta colère en matière.', 'n']; }]
  ] });
ev({ id: 'hum_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 20, 50); c.n = `${x.first} ${x.last}`; } return `${c.n} sort un spectacle sur un sujet quasi identique au tien, la même saison.`; },
  c: [
    ['Dégainer en premier', s => { if (chance(.5)) { s.p.humour.rep = clamp(s.p.humour.rep + 4); return ['Tu sors avant. La presse vient à toi.', 'g']; } return ['Précipité, ton matériel est bâclé.', 'b']; }],
    ['Laisser faire', () => ['Que le meilleur gagne.', 'n']]
  ] });
ev({ id: 'hum_viral', title: 'Clip viral', keep: 1,
  t: () => 'Un extrait de ton passage, filmé au téléphone par quelqu\'un dans le public, explose sur les réseaux du jour au lendemain.',
  c: [
    ['Surfer dessus', s => { s.p.humour.fans += rnd(2000, 8000); s.p.humour.rep = clamp(s.p.humour.rep + 3); return ['Tu enchaînes les interviews. Les salles se remplissent.', 'g']; }],
    ['Ignorer, rester concentré·e sur le métier', s => { s.p.humour.insp = clamp(s.p.humour.insp + 8); return ['Tu préfères retourner écrire plutôt que courir après le buzz.', 'n']; }]
  ] });
ev({ id: 'hum_bad_buzz', title: 'Vanne qui dérape', keep: 1,
  t: () => 'Une de tes vannes, sortie de son contexte, circule en ligne et déclenche une polémique.',
  c: [
    ['Présenter des excuses', s => { s.p.humour.rep = clamp(s.p.humour.rep - 3); fx({ happy: -4 }); return ['Tu calmes le jeu, au prix d\'un peu de crédibilité.', 'b']; }],
    ['Assumer et persister', s => { if (chance(.45)) { s.p.humour.rep = clamp(s.p.humour.rep + 5); s.p.humour.fans += rnd(500, 3000); return ['Ton culot paie : la controverse te fait connaître.', 'g']; } s.p.humour.rep = clamp(s.p.humour.rep - 10); fx({ happy: -8 }); return ['La polémique enfle. Des dates sont annulées.', 'b']; }]
  ] });
ev({ id: 'hum_occupation', title: 'L\'humour sous l\'Occupation', keep: 1,
  t: () => 'La censure allemande épluche tes textes à la recherche de sous-entendus politiques — ou on te propose un gala officiel, sans risque.',
  c: [
    ['Continuer la satire voilée', s => { s.p.humour.resist = 1; fx({ happy: -4 }); return ['Tu continues de glisser des piques. On te programme moins. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter le gala officiel', s => { s.p.humour.collab = 1; const m0 = Math.round(HUM_BASE * 2 * humPay()); fx({ money: m0 }); return [`Tu montes sur scène au gala (${fmt(m0)}).`, 'b']; }]
  ] });
function humLiberation() { const p = S.p, m = p.humour; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.hum_lib) return; p.flags.hum_lib = 1; if (m.collab) { m.rep = clamp(m.rep - 25); say('À la Libération, ton gala sous l\'Occupation te rattrape.', 'b', 'Humour'); } else if (m.resist) { m.rep = clamp(m.rep + 8); say('On salue ton attitude pendant l\'Occupation.', 'g', 'Humour'); } }
/* ---------- Héritage ---------- */
function humLegacy(old) {
  const m = old.humour; if (!m || (!m.sets.length && !m.specials.length)) return;
  const v = Math.round((m.specials.reduce((t0, s0) => t0 + s0.tier * 3, 0) + m.sets.filter(s0 => s0.tier >= 3).length) * HUM_BASE * .2 * polPay() * (1 + m.rep / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(`Les sketchs et spéciaux de ${old.first} ${old.last} tournent encore en replay : ${fmt(v)} pour la famille.`, 'big', 'Humour');
}
/* ---------- Interface ---------- */
function humSection() {
  const p = S.p, m = p.humour, y = yearNow();
  let h = kv('Statut', esc(cap1(m.ret ? `${lc1(gt(ART.humour.who(y)))} retraité${p.gender === 'F' ? 'e' : ''}` : lc1(gt(ART.humour.who(y))))));
  h += kv('Circuit', HUM_CIRCUIT[m.circuit]);
  h += barKV(`Réputation (${Math.round(m.rep)})`, m.rep, '--warn') + barKV(`Technique (${humSk()})`, humSk(), '--good');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Répertoire', `${m.bits.length} sketch(s) · ${m.sets.length} date(s)`);
  if (m.specials.length) h += kv('Spéciaux', m.specials.length);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce à l\'humour', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière d\'humoriste', html: `<div class="card kv">${h}</div>`, items: mapActs(humActions(), 'Humour', 'mask', '#ffcc3d') };
}
