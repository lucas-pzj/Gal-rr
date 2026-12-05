/* ===== GALÈRE v5.10 — la photographie : reportages à risque et chambre noire (carrière à part) ===== */
/* On ne fait pas de la photo comme des autres arts : le cœur du métier, c'est le reportage — choisir un degré
   de danger (fait divers tranquille jusqu'à la zone de conflit), et prendre le risque réel de rentrer blessé,
   expulsé, ou de ne jamais rentrer, contre une paye et un cliché qui peut, des années plus tard, devenir une
   image iconique. Aucune autre discipline ne met en jeu ta vie dans l'action même qui te fait progresser.
   p.photo = { y0, tal, insp, series: [{id,n,y,q,status:'portfolio'|'publié'}], assignments: [{id,n,y,tier,danger,
     fee,wounded,iconicPending,iconic,yrsOut}], agency: {n,sal,until}|null, fans, rep, prizes: [], nid, earned,
     last, ret } */
const photoPay = () => polPay();
const photoSk = (p = S.p) => p.skills.art_photo || 0;
const PHOTO_BASE = 2000;
function photoTitleGen() {
  const p = S.p, m = p.photo, y = yearNow(), used = new Set(m.series.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(AT.photo).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, '')).replace(/\{Y\}/g, y);
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `Série n° ${m.series.length + 1}`;
}
function photoStartItem() {
  return { n: 'Te lancer dans la photographie', d: 'Reportages, séries personnelles, expositions', ic: 'frame', c: '#a3a9bd', rt: '›', fn: () => run(photoStart, 'Photographie') };
}
function photoStart() {
  const p = S.p, y = yearNow();
  if (p.photo && !p.photo.ret) return ['Tu as déjà une carrière de photographe.', 'x'];
  if (p.art && p.art.d === 'photo' && !p.art.ret) return ['Tu es déjà photographe (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_photo) p.skills.art_photo = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + (p.st.smarts - 50) / 8);
  p.photo = { y0: y, tal, insp: 70, series: [], assignments: [], agency: null, fans: 0, rep: 0, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  return [`Te voilà photographe. ${pick(['Ton premier appareil t\'a coûté toutes tes économies.', 'Ta famille se demande pourquoi tu ne fais pas « un vrai métier ».'])}`, 'big'];
}
function photoSeries() {
  const p = S.p, m = p.photo;
  if (lim('ph_series', 2)) return ['Il te faut du temps pour construire une vraie série.', 'x'];
  const sk = photoSk(), q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10);
  m.insp = clamp(m.insp - rnd(10, 20));
  const gg = Math.max(1, Math.round(rnd(1, 3) * (p.age < 30 ? 1.2 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_photo = clamp(sk + gg);
  m.series.push({ id: m.nid++, n: photoTitleGen(), y: yearNow(), q, status: 'portfolio' });
  if (m.series.length > 60) m.series.splice(0, 1);
  return [`${pick(['Des semaines à arpenter la ville, pellicule après pellicule.', 'Une série personnelle, enfin bouclée.', 'Tu choisis tes meilleurs tirages pour la série.'])} « ${m.series[m.series.length - 1].n} » (technique +${gg})`, 'g'];
}
function photoPublish() {
  const p = S.p, m = p.photo, y = yearNow();
  if (lim('ph_pub', 2)) return ['Pas de nouvelle publication possible cette année.', 'x'];
  const w = m.series.filter(w0 => w0.status === 'portfolio').sort((a, b) => b.q - a.q)[0];
  if (!w) return ['Il te faut d\'abord réaliser une série.', 'x'];
  const s = clamp(w.q * .6 + m.rep * .2 + rnd(-20, 18) + luck() * 10);
  const t = s < 25 ? 0 : s < 45 ? 1 : s < 68 ? 2 : s < 87 ? 3 : 4;
  const gain = Math.round(PHOTO_BASE * photoPay() * .4 * (1 + t * .6) / 10) * 10;
  w.status = 'publié'; fx({ money: gain, happy: [-4, 1, 6, 11, 16][t] }); m.earned += gain; m.last = y; m.rep = clamp(m.rep + [-3, 0, 3, 7, 11][t]);
  m.fans += Math.round([2, 10, 60, 300][Math.min(t, 3)] * Math.pow(10, m.rep / 40)); p.fame = clamp((p.fame || 0) + [0, 0, 1, 2, 5][t]);
  return [`« ${w.n} » ${['passe inaperçue.', 'est publiée sans grand écho.', 'est bien reçue par la critique.', 'fait sensation.', 'devient un évènement photographique.'][t]} ${fmt(gain)}.`, t >= 3 ? 'big' : t >= 1 ? 'g' : 'b'];
}
const PHOTO_ASSIGN = [
  { id: 'local', n: 'Un fait divers local', d: 'Sûr, mais peu payé', danger: .015, mult: .5, pres: .4, from: 1839 },
  { id: 'national', n: 'Un évènement national', d: 'Correctement payé, risque limité', danger: .04, mult: 1, pres: 1, from: 1839 },
  { id: 'catastrophe', n: 'Une catastrophe naturelle', d: 'Dangereux, bien payé', danger: .12, mult: 2, pres: 1.6, from: 1839 },
  { id: 'conflit', n: 'Une zone de conflit', d: 'Très dangereux, très bien payé', danger: .22, mult: 2.8, pres: 2.2, from: 1853 }
];
function photoAssignMenu() {
  const y = yearNow();
  return PHOTO_ASSIGN.filter(A => avail(A, y)).map(A => ({ n: `Partir en reportage : ${A.n.toLowerCase()}`, d: A.d, ic: 'frame', c: '#a3a9bd', run: () => photoAssign(A.id) }));
}
function photoAssign(aid) {
  const p = S.p, m = p.photo, y = yearNow(), A = PHOTO_ASSIGN.find(x => x.id === aid);
  if (lim('ph_assign', 3)) return ['Pas de nouveau reportage possible cette année : tu reviens tout juste.', 'x'];
  const s = clamp(photoSk() * .5 + m.tal * .3 + rnd(-15, 15) + luck() * 10);
  const t = s < 25 ? 0 : s < 45 ? 1 : s < 68 ? 2 : s < 87 ? 3 : 4;
  let fee = Math.round(PHOTO_BASE * photoPay() * A.mult * (1 + t * .4) / 10) * 10;
  const asn = { id: m.nid++, n: photoTitleGen(), y, tier: t, danger: A.id, fee, wounded: 0, iconicPending: 0, iconic: 0, yrsOut: 0 };
  if (chance(A.danger)) {
    if (A.id === 'conflit' && chance(.1)) { m.assignments.push(asn); die(pick(['tué·e par un tir perdu, en plein reportage sur une ligne de front.', 'tué·e dans l\'explosion d\'un engin, en couvrant un conflit.', 'porté·e disparu·e en zone de guerre, jamais retrouvé·e.'])); return ['…', 'x']; }
    asn.wounded = 1; const sev = Math.round(rnd(10, 30) * (A.id === 'conflit' ? 1.6 : A.id === 'catastrophe' ? 1.3 : 1));
    fee = Math.round(fee * .3); asn.fee = fee;
    fx({ health: -sev, happy: -rnd(6, 14), money: fee }); m.earned += fee; m.last = y;
    m.assignments.push(asn); if (m.assignments.length > 50) m.assignments.splice(0, 1);
    m.rep = clamp(m.rep + 2); p.fame = clamp((p.fame || 0) + 1);
    return [`${pick(['Tu rentres blessé·e, le matériel en partie détruit.', 'Un éclat te touche en pleine couverture de l\'évènement.', 'Expulsé·e et malmené·e par les autorités locales, tu rentres amoché·e.'])} (santé -${sev}) ${fmt(fee)}.`, 'b'];
  }
  if (t >= 3 && A.danger >= .1) asn.iconicPending = 1;
  m.assignments.push(asn); if (m.assignments.length > 50) m.assignments.splice(0, 1);
  fx({ money: fee, happy: [-4, 1, 6, 11, 16][t] }); m.earned += fee; m.last = y;
  m.rep = clamp(m.rep + [-3, 0, 4 * A.pres, 8 * A.pres, 13 * A.pres][t]); m.fans += Math.round([2, 10, 60, 300][Math.min(t, 3)] * A.pres * Math.pow(10, m.rep / 40));
  p.fame = clamp((p.fame || 0) + [0, 0, 1, 2, 5][t]);
  return [`Reportage ${['raté', 'correct', 'remarqué', 'salué', 'exceptionnel'][t]} : « ${asn.n} ». ${fmt(fee)}.`, t >= 3 ? 'big' : t >= 1 ? 'g' : 'b'];
}
function photoAgency() {
  const p = S.p, m = p.photo, y = yearNow();
  if (m.agency) {
    if (y < m.agency.until) return [`Ton contrat avec ${m.agency.n} court encore jusqu'en ${yearLabel(m.agency.until)}.`, 'x'];
    return ['Ton contrat précédent est arrivé à échéance. Tu peux en signer un nouveau.', 'x'];
  }
  if (lim('ph_agence', 1)) return ['Pas de nouvelle négociation possible cette année.', 'x'];
  if (m.rep < 15 || !chance(Math.max(.1, Math.min(.85, .3 + (m.rep - 15) / 80)))) { fx({ happy: -3 }); return ['Aucune agence ne te propose de contrat pour l\'instant.', 'x']; }
  const sal = Math.round(PHOTO_BASE * (1 + m.rep / 40) * photoPay() / 10) * 10;
  m.agency = { n: pick(['une grande agence photo', 'une coopérative de photographes', 'une agence de presse']), sal, until: y + rnd(2, 4) };
  fx({ happy: 8 });
  return [`Tu signes avec ${m.agency.n} : ${fmt(sal)} par an, matériel et missions fournis.`, 'big'];
}
function photoDarkroom() {
  const p = S.p, m = p.photo, y = yearNow();
  if (lim('ph_dark', 1)) return ['Tu as déjà passé assez de temps en post-production cette année.', 'x'];
  m.insp = clamp(m.insp + rnd(20, 40)); fx({ happy: rnd(2, 6) });
  return [(y < 1990 ? pick(['Des heures dans le rouge de la chambre noire, les mains qui sentent le révélateur.', 'Tirage après tirage, jusqu\'à trouver le bon contraste.']) : pick(['Des nuits à retoucher tes clichés, écran allumé.', 'Tu retravailles la lumière de tes photos jusqu\'à l\'aube.'])) + ' (inspiration +)', 'g'];
}
function photoRetire() { const m = S.p.photo; m.ret = 1; m.agency = null; return [pick(['Tu ranges les appareils. Pour de bon, pour l\'instant.', 'Dernier reportage, dernier tirage.']), 'n']; }
function photoComeback() { const m = S.p.photo; m.ret = 0; m.insp = 80; m.rep = clamp(m.rep * .75); return ['Un retour salué, une rétrospective t\'est même consacrée.', 'big']; }
function photoActions() {
  const p = S.p, m = p.photo, L = [];
  if (m.ret) return [{ n: 'Reprendre l\'appareil', ic: 'frame', run: () => photoComeback() }];
  L.push({ n: 'Réaliser une série', d: `Inspiration ${m.insp}/100`, ic: 'frame', run: () => photoSeries() });
  L.push({ n: 'Publier une série', d: `${m.series.filter(w => w.status === 'portfolio').length} série(s) prête(s)`, ic: 'frame', run: () => photoPublish() });
  L.push({ n: 'Partir en reportage', d: 'Choisis le degré de risque', ic: 'frame', menu: () => photoAssignMenu() });
  L.push({ n: m.agency ? 'Ton agence' : 'Signer avec une agence', d: m.agency ? `${m.agency.n} · ${fmt(m.agency.sal)}/an` : 'Un revenu stable, contre de l\'exclusivité', ic: 'users', run: () => photoAgency() });
  L.push({ n: 'Chambre noire / post-production', d: 'Inspiration en hausse', ic: 'moon', run: () => photoDarkroom() });
  L.push({ n: 'Voir ton travail', d: `${m.series.length} série(s) · ${m.assignments.length} reportage(s)${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => photoWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => photoRetire() });
  return L;
}
function photoWorksMenu() {
  const m = S.p.photo;
  const items = m.assignments.slice().reverse().slice(0, 30).map(a => ({ n: `📷 « ${a.n} »`, d: `${yearLabel(a.y, 0)} · ${a.wounded ? 'blessé·e en mission' : ['Raté', 'Correct', 'Remarqué', 'Salué', 'Exceptionnel'][a.tier]}${a.iconic ? ' · devenue une image iconique' : ''}${a.pz ? ` · ${a.pz}` : ''} · ${fmt(a.fee)}`, dis: 1, ic: a.iconic ? 'star' : 'frame', run: () => ['…', 'x'] }));
  return items.length ? items : [{ n: 'Aucun reportage pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
/* ---------- Prix ---------- */
const PHOTO_PRIZES = [{ n: 'Prix Niépce', from: 1955, cc: ['FR'], need: 35, p: .15 }, { n: 'World Press Photo of the Year', from: 1955, cc: null, need: 45, p: .08 }, { n: 'Prix Pulitzer de la photographie', from: 1942, cc: ['US'], need: 45, p: .1 }];
function photoPrizes() {
  const p = S.p, m = p.photo, y = yearNow();
  const best = m.assignments.filter(a0 => a0.y >= y - 1 && a0.tier >= 3 && !a0.wounded && !a0.pz)[0]; if (!best) return;
  for (const P of PHOTO_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || m.rep < P.need || !chance(P.p * (1 + (m.rep - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.rep = clamp(m.rep + 9); p.fame = clamp((p.fame || 0) + 7); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » !`, 'big', 'Photographie'); break;
  }
}
function photoYear() {
  const p = S.p, m = p.photo; if (!m || S.dead) return;
  const y = yearNow();
  let inc = 0;
  if (m.agency) { inc += m.agency.sal; if (y >= m.agency.until) m.agency = null; }
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; }
  for (const a of m.assignments) {
    if (!a.iconicPending) continue;
    a.yrsOut++;
    if (chance(Math.max(0, Math.min(.3, .1 + (a.tier - 3) * .08)))) {
      a.iconic = 1; a.iconicPending = 0; m.rep = clamp(m.rep + 10); p.fame = clamp((p.fame || 0) + 8); fx({ happy: 10 });
      say(`« ${a.n} » est aujourd'hui reconnue comme une image iconique de son époque.`, 'big', 'Photographie');
    } else if (a.yrsOut >= 6) { a.iconicPending = 0; }
  }
  if (m.ret) return;
  m.insp = clamp(m.insp + rnd(10, 20));
  if (m.last == null || y - m.last >= 2) m.rep = clamp(m.rep - rnd(1, 4));
  if (p.age < 30) p.skills.art_photo = clamp(photoSk() + rnd(0, 2));
  photoPrizes();
  photoLiberation();
  if (chance(.24)) { const L0 = ['ph_critique', 'ph_rival'].concat(m.assignments.length ? ['ph_vol'] : [], yearNow() >= 1941 && yearNow() <= 1942 && p.country === 'FR' && m.rep >= 20 ? ['ph_occupation'] : []); queue(pick(L0)); }
}
ev({ id: 'ph_critique', title: 'Critique assassine', keep: 1,
  t: s => { const a0 = [...s.p.photo.assignments].reverse()[0]; return `Un critique démolit ${a0 ? `« ${a0.n} »` : 'ton dernier travail'} : « ${pick(['Complaisant', 'Sans point de vue', 'Du déjà-vu'])}. »`; },
  c: [
    ['Répondre dans la presse', s => { if (chance(.5)) { s.p.photo.rep = clamp(s.p.photo.rep + 3); return ['Ta repartie fait mouche.', 'g']; } s.p.photo.rep = clamp(s.p.photo.rep - 3); return ['Ta réponse sonne aigrie.', 'b']; }],
    ['Retourner sur le terrain', s => { s.p.photo.insp = clamp(s.p.photo.insp + 10); return ['Tu transformes ta colère en travail.', 'n']; }]
  ] });
ev({ id: 'ph_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 22, 55); c.n = `${x.first} ${x.last}`; } return `${c.n} couvre le même évènement que toi, au même moment.`; },
  c: [
    ['Prendre des risques pour le meilleur angle', s => { if (chance(.45)) { s.p.photo.rep = clamp(s.p.photo.rep + 4); return ['Ton cliché fait la une, pas le sien.', 'g']; } fx({ health: -rnd(5, 15) }); return ['Tu te blesses légèrement en te précipitant, pour rien : son cliché l\'emporte.', 'b']; }],
    ['Rester prudent·e', () => ['Que le meilleur gagne.', 'n']]
  ] });
ev({ id: 'ph_vol', title: 'Matériel volé', keep: 1,
  t: () => 'On te vole ton appareil et tes pellicules en pleine rue, juste après un reportage.',
  c: [
    ['Essayer de courir après le voleur', s => { if (chance(.3)) { return ['Tu récupères ton matériel, essoufflé·e mais soulagé·e.', 'g']; } fx({ health: -rnd(3, 10), happy: -5 }); return ['Tu trébuches et abandonnes. Tout est perdu.', 'b']; }],
    ['Laisser filer, prévenir la police', s => { const l = Math.round(PHOTO_BASE * .4 * photoPay()); fx({ money: -l, happy: -4 }); return [`Matériel à racheter : ${fmt(l)}.`, 'b']; }]
  ] });
ev({ id: 'ph_occupation', title: 'La photographie sous l\'Occupation', keep: 1,
  t: () => 'La censure allemande exige de voir tes pellicules avant toute publication — ou on te propose un poste au service de propagande.',
  c: [
    ['Refuser, photographier clandestinement', s => { s.p.photo.resist = 1; fx({ happy: -4 }); return ['Tu caches ton travail. On te publie moins. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter le poste', s => { s.p.photo.collab = 1; const m0 = Math.round(PHOTO_BASE * 2 * photoPay()); fx({ money: m0 }); return [`Tu travailles pour eux (${fmt(m0)}).`, 'b']; }]
  ] });
function photoLiberation() { const p = S.p, m = p.photo; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.ph_lib) return; p.flags.ph_lib = 1; if (m.collab) { m.rep = clamp(m.rep - 25); say('À la Libération, ton poste sous l\'Occupation te rattrape.', 'b', 'Photographie'); } else if (m.resist) { m.rep = clamp(m.rep + 8); say('On salue ton attitude pendant l\'Occupation.', 'g', 'Photographie'); } }
/* ---------- Héritage ---------- */
function photoLegacy(old) {
  const m = old.photo; if (!m || !m.assignments.length) return;
  const v = Math.round(m.assignments.reduce((t0, a0) => t0 + (a0.iconic ? 10 : a0.tier), 0) * PHOTO_BASE * .2 * polPay() * (1 + m.rep / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(`Les tirages de ${old.first} ${old.last} se vendent encore en galerie et aux enchères : ${fmt(v)} pour la famille.`, 'big', 'Photographie');
}
/* ---------- Interface ---------- */
function photoSection() {
  const p = S.p, m = p.photo;
  let h = kv('Statut', esc(cap1(m.ret ? `Photographe retraité${p.gender === 'F' ? 'e' : ''}` : 'Photographe')));
  h += barKV(`Réputation (${Math.round(m.rep)})`, m.rep, '--warn') + barKV(`Technique (${photoSk()})`, photoSk(), '--good');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Travail', `${m.series.length} série(s) · ${m.assignments.length} reportage(s)`);
  const icon = m.assignments.filter(a => a.iconic).length; if (icon) h += kv('Images iconiques', icon);
  const wound = m.assignments.filter(a => a.wounded).length; if (wound) h += kv('Fois blessé·e en mission', wound);
  if (m.agency) h += kv('Agence', `${esc(m.agency.n)} · <span class="num">${fmt(m.agency.sal)}</span>/an`);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce à la photographie', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière de photographe', html: `<div class="card kv">${h}</div>`, items: mapActs(photoActions(), 'Photographie', 'frame', '#a3a9bd') };
}
