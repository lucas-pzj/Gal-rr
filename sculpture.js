/* ===== GALÈRE v5.7 — la sculpture : atelier, matériaux et appels d'offres publics (carrière à part) ===== */
/* On ne sculpte pas comme on peint : ici, le gros du jeu passe par la COMMANDE PUBLIQUE — répondre à un appel d'offres
   pour un monument de ville, choisir un matériau (plâtre bon marché ou bronze/marbre prestigieux et coûteux à avancer),
   risquer cette avance en cas d'échec, et voir ta statue trôner pour de bon sur une place si tu l'emportes.
   p.sculpture = { y0, tal, insp, works: [{id,n,y,q,material,status,price,ySold}], landmarks: [{n,city,y,material}],
     cote, fans, patron: {n,sal,until}, prizes: [], nid, earned, last, ret } */
const sculptPay = () => polPay();
const sculptSk = (p = S.p) => p.skills.art_sculpture || 0;
const SCULPT_BASE = 3000;
const SC_MAT = [
  { id: 'argile', n: 'Argile/plâtre', art: 'l\'', cost: 0, mult: .5, prestige: .6 }, { id: 'pierre', n: 'Pierre', art: 'la ', cost: .4, mult: 1, prestige: 1 },
  { id: 'bronze', n: 'Bronze', art: 'le ', cost: 1, mult: 1.8, prestige: 1.5 }, { id: 'marbre', n: 'Marbre', art: 'le ', cost: 1.4, mult: 2.4, prestige: 2 }
];
function sculptTitleGen() {
  const p = S.p, m = p.sculpture, y = yearNow(), L = y < -3000 ? AT.pre : AT.sculpture, used = new Set(m.works.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(L).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{qui\}/g, () => pick(AW.qui)).replace(/\{n\}/g, () => rnd(2, 99));
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `Sans titre n° ${m.works.length + 1}`;
}
function sculptStartItem() {
  return { n: 'Te lancer dans la sculpture', d: 'Atelier, matériaux, commandes publiques et monuments', ic: 'gem', c: '#c98a4b', rt: '›', fn: () => run(sculptStart, 'Sculpture') };
}
function sculptStart() {
  const p = S.p, y = yearNow();
  if (p.sculpture && !p.sculpture.ret) return ['Tu as déjà une carrière de sculpteur·rice.', 'x'];
  if (p.art && p.art.d === 'sculpture' && !p.art.ret) return ['Tu es déjà dans la sculpture (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_sculpture) p.skills.art_sculpture = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + ((p.st.smarts - 50) + (p.ath - 50)) / 12);
  p.sculpture = { y0: y, tal, insp: 70, works: [], landmarks: [], cote: 0, fans: 0, patron: null, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  return [`Te voilà ${lc1(gt(['Sculpteur', 'Sculptrice']))}. ${pick(y < -3000 ? ['Le clan trouve que sculpter l\'ivoire ne remplit pas le ventre.'] : y < 1800 ? ['Ta famille pense que c\'est une phase.', 'Ton père demande qui va payer le marbre.'] : ['Ta famille pense que c\'est une phase.', 'Ton père demande si c\'est un vrai métier.'])}`, 'big'];
}
function sculptWork() {
  const p = S.p, m = p.sculpture;
  if (lim('sc_work', 3)) return ['Tes bras ont besoin de repos.', 'x'];
  const sk = sculptSk(), q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10);
  m.insp = clamp(m.insp - rnd(10, 20));
  const gg = Math.max(1, Math.round(rnd(1, 3) * (S.p.age < 25 ? 1.3 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_sculpture = clamp(sk + gg);
  m.works.push({ id: m.nid++, n: sculptTitleGen(), y: yearNow(), q, material: 'argile', status: 'atelier', price: 0, ySold: null });
  if (m.works.length > 60) m.works.splice(0, 1);
  return [`${pick(['Le ciseau, le maillet, et des heures de poussière.', 'Une pièce de plus quitte ton atelier.', 'Tu en as eu mal aux mains, mais c\'est fait.'])} « ${m.works[m.works.length - 1].n} » (technique +${gg})`, 'g'];
}
function sculptSell() {
  const p = S.p, m = p.sculpture, y = yearNow();
  if (lim('sc_sell', 3)) return ['Tu as déjà vendu assez de pièces cette année.', 'x'];
  const w = m.works.filter(w0 => w0.status === 'atelier').sort((a, b) => b.q - a.q)[0];
  if (!w) return ['Il ne te reste aucune pièce à vendre.', 'x'];
  const price = Math.round(SCULPT_BASE * sculptPay() * (.3 + w.q / 70) * (1 + m.cote / 45) * (.7 + R() * .6) / 10) * 10;
  w.status = 'vendu'; w.price = price; w.ySold = y; fx({ money: price, happy: 4 }); m.earned += price; m.last = y; m.cote = clamp(m.cote + 1);
  return [`« ${w.n} » trouve preneur auprès ${pick(['d\'un amateur', 'd\'une galerie', 'd\'un particulier'])} : ${fmt(price)}.`, 'g'];
}
function sculptBidMenu() {
  const p = S.p, m = p.sculpture, y = yearNow();
  if (lim('sc_bid', 1)) return [{ n: 'Un seul appel d\'offres par an', dis: 1, run: () => ['…', 'x'] }];
  const mats = SC_MAT.filter(M0 => M0.id !== 'bronze' || y >= -3300).filter(M0 => M0.id !== 'marbre' || y >= -600);
  return mats.map(M0 => ({ n: `Miser sur ${M0.art}${M0.n.toLowerCase()}`, d: M0.cost ? `Avance à ta charge : ${fmt(Math.round(SCULPT_BASE * sculptPay() * M0.cost))}` : 'Gratuit, mais peu impressionnant', ic: 'gem', c: '#c98a4b', run: () => sculptBid(M0.id) }));
}
function sculptBid(mid) {
  const p = S.p, m = p.sculpture, y = yearNow(), M0 = SC_MAT.find(x => x.id === mid);
  const advance = Math.round(SCULPT_BASE * sculptPay() * M0.cost);
  if (advance && S.p.money < advance) return ['Tu n\'as pas de quoi avancer le matériau pour ce projet.', 'x'];
  if (advance) fx({ money: -advance });
  const score = clamp(sculptSk() * .4 + m.tal * .25 + m.cote * .25 + rnd(-20, 25) + M0.prestige * 8);
  const city = pick([S.p.city.replace(/ \(.*\)$/, ''), countryName(S.p.country)]);
  if (score < 48) { m.cote = clamp(m.cote - 1); return [`Appel d\'offres perdu${advance ? `, ${fmt(advance)} d'avance envolés` : ''}. Le projet part à ${pick(['un rival mieux introduit', 'une grande agence', 'quelqu\'un de plus connu'])}.`, 'b']; }
  const payout = Math.round(SCULPT_BASE * sculptPay() * M0.mult * Math.pow((m.cote + 20) / 35, 1.7) / 10) * 10;
  const w = { id: m.nid++, n: sculptTitleGen(), y, material: M0.id, status: 'landmark', price: payout, ySold: y };
  m.works.push(w); m.landmarks.push({ n: w.n, city, y, material: M0.id });
  m.cote = clamp(m.cote + M0.prestige * 5); fx({ money: payout, happy: 15 }); m.earned += payout; m.last = y; p.fame = clamp((p.fame || 0) + Math.round(M0.prestige * 3));
  return [`Appel d\'offres remporté ! « ${w.n} » en ${M0.n.toLowerCase()} ornera désormais ${city} pour de bon. Paiement : ${fmt(payout)}.`, 'big'];
}
function sculptPatron() {
  const p = S.p, m = p.sculpture, y = yearNow();
  if (lim('sc_pat', 1)) return ['Tu as déjà cherché un mécène cette année.', 'x'];
  if (m.patron) return [`Tu es déjà soutenu·e par ${m.patron.n}.`, 'x'];
  if (m.cote < 12) return ['Aucun mécène ne s\'intéresse encore à toi (cote 12 requise).', 'x'];
  if (!chance(.3 + m.cote / 120)) return ['Le mécène potentiel a décliné.', 'b'];
  const n = y < 1800 ? pick(['un riche seigneur', 'une confrérie de marchands', 'un prince mécène']) : pick(['un riche collectionneur', 'une fondation d\'art', 'une municipalité']);
  m.patron = { n, sal: Math.round(SCULPT_BASE * 1.3 * sculptPay() * Math.pow((m.cote + 10) / 30, 1.5) / 10) * 10, until: y + rnd(2, 4) };
  return [`${cap1(n)} accepte de te soutenir : ${fmt(m.patron.sal)} par an.`, 'big'];
}
function sculptNetwork() {
  const p = S.p, m = p.sculpture;
  if (lim('sc_net', 1)) return ['Tu as déjà fait assez de visites d\'atelier cette année.', 'x'];
  m.cote = clamp(m.cote + rnd(0, 2)); m.fans += rnd(3, 20);
  if (chance(.2)) { m.cote = clamp(m.cote + 4); return [`Un ${pick(['architecte', 'édile', 'critique'])} influent visite ton atelier et en parle autour de lui.`, 'g']; }
  return [pick(['Tu visites l\'atelier d\'un confrère, en jaugeant discrètement son travail.', 'Une soirée entre sculpteurs à comparer les blessures aux mains.']), 'n'];
}
function sculptRetire() { const m = S.p.sculpture; m.ret = 1; m.patron = null; return [pick(['Tu ranges tes outils pour de bon, pour l\'instant.', 'Dernière commande, dernier ciseau. Tu te retires.']), 'n']; }
function sculptComeback() { const m = S.p.sculpture; m.ret = 0; m.insp = 80; m.cote = clamp(m.cote * .75); return ['Retour à l\'atelier, avec un projet déjà en tête.', 'big']; }
function sculptActions() {
  const p = S.p, m = p.sculpture, L = [];
  if (m.ret) return [{ n: 'Reprendre le ciseau', ic: 'star', run: () => sculptComeback() }];
  L.push({ n: ART.sculpture.make(yearNow()), d: `Inspiration ${m.insp}/100`, ic: 'gem', run: () => sculptWork() });
  L.push({ n: 'Vendre une pièce d\'atelier', d: `${m.works.filter(w => w.status === 'atelier').length} en réserve`, ic: 'coin', run: () => sculptSell() });
  L.push({ n: 'Répondre à un appel d\'offres', d: m.landmarks.length ? `${m.landmarks.length} monument(s) déjà en place` : 'Une commande publique, à ton risque', ic: 'gem', c: '#c98a4b', menu: () => sculptBidMenu() });
  L.push({ n: 'Chercher un mécène', d: m.patron ? `Soutenu·e par ${m.patron.n}` : 'Un revenu garanti', ic: 'briefcase', run: () => sculptPatron() });
  L.push({ n: 'Réseauter', d: 'Visites d\'ateliers, critiques, édiles', ic: 'users', run: () => sculptNetwork() });
  L.push({ n: 'Voir tes œuvres', d: `${m.works.length} pièce(s)${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => sculptWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => sculptRetire() });
  return L;
}
function sculptWorksMenu() {
  const m = S.p.sculpture;
  const items = m.works.slice().reverse().slice(0, 30).map(w => ({ n: `${w.status === 'landmark' ? '🗿' : w.status === 'vendu' ? '💰' : ''} « ${w.n} »`, d: `${yearLabel(w.y, 0)} · ${w.material}${w.price ? ` · ${fmt(w.price)}` : ''}${w.status === 'landmark' ? ' · monument permanent' : ''}`, dis: 1, ic: w.q >= 80 ? 'star' : 'gem', run: () => ['…', 'x'] }));
  return items.length ? items : [{ n: 'Aucune œuvre pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
/* ---------- Prix ---------- */
const SC_PRIZES = [{ n: 'Prix de Rome (sculpture)', from: 1663, to: 1968, cc: ['FR'], need: 30, p: .2 }, { n: 'Médaille d\'or du Salon', from: 1667, to: 1968, cc: ['FR'], need: 40, p: .16 }];
function sculptPrizes() {
  const p = S.p, m = p.sculpture, y = yearNow();
  const best = m.works.filter(w0 => w0.y >= y - 1 && w0.q >= 65 && !w0.pz)[0]; if (!best) return;
  for (const P of SC_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || m.cote < P.need || !chance(P.p * (1 + (m.cote - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.cote = clamp(m.cote + 8); p.fame = clamp((p.fame || 0) + 6); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » !`, 'big', 'Sculpture'); break;
  }
}
function sculptYear() {
  const p = S.p, m = p.sculpture; if (!m || S.dead) return;
  const y = yearNow();
  let inc = 0;
  if (m.patron) { inc += m.patron.sal; if (y >= m.patron.until) { const ok = m.works.slice(-5).some(w0 => w0.status !== 'atelier'); if (ok && chance(.55)) { m.patron.until = y + rnd(2, 4); say(`${cap1(m.patron.n)} renouvelle son soutien.`, 'g', 'Sculpture'); } else { say(`${cap1(m.patron.n)} retire son soutien.`, 'b', 'Sculpture'); m.patron = null; } } }
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; }
  if (m.ret) return;
  m.insp = clamp(m.insp + rnd(10, 20));
  if (m.last == null || y - m.last >= 3) m.cote = clamp(m.cote - rnd(1, 3));
  if (p.age < 25) p.skills.art_sculpture = clamp(sculptSk() + rnd(0, 2));
  sculptPrizes();
  sculptLiberation();
  if (chance(.24)) { const L0 = ['sc_critique', 'sc_rival'].concat(m.landmarks.length ? ['sc_degrade'] : [], y >= 1941 && y <= 1942 && p.country === 'FR' && m.cote >= 25 ? ['sc_occupation'] : []); queue(pick(L0)); }
}
ev({ id: 'sc_critique', title: 'Critique assassine', keep: 1,
  t: s => { const w = s.p.sculpture.works[s.p.sculpture.works.length - 1]; return `Un critique démolit ${w ? `« ${w.n} »` : 'ton travail'} : « ${pick(['Des formes sans âme', 'Du déjà-vu', 'Un travail bâclé'])}. »`; },
  c: [
    ['Répondre', s => { if (chance(.5)) { s.p.sculpture.cote = clamp(s.p.sculpture.cote + 3); return ['Ta répartie calme le critique.', 'g']; } s.p.sculpture.cote = clamp(s.p.sculpture.cote - 3); return ['Ta réponse sonne aigrie.', 'b']; }],
    ['Retourner à l\'atelier', s => { s.p.sculpture.insp = clamp(s.p.sculpture.insp + 10); return ['Tu transformes ta colère en travail.', 'n']; }]
  ] });
ev({ id: 'sc_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 20, 55); c.n = `${x.first} ${x.last}`; } return `${c.n} rafle systématiquement les commandes publiques pour lesquelles tu te présentes.`; },
  c: [
    ['Soumissionner encore plus fort', s => { s.p.sculpture.insp = clamp(s.p.sculpture.insp + 15); return ['La concurrence te pousse à viser plus haut.', 'g']; }],
    ['Laisser filer', () => ['Tu laisses passer celle-là.', 'n']]
  ] });
ev({ id: 'sc_degrade', title: 'Monument dégradé', keep: 1,
  t: s => { const L0 = s.p.sculpture.landmarks[s.p.sculpture.landmarks.length - 1]; return `« ${L0.n} », ton monument à ${L0.city}, a été ${pick(['tagué', 'endommagé lors d\'une manifestation', 'abîmé par les intempéries'])}.`; },
  c: [
    ['Financer la restauration', s => { const c0 = Math.round(SCULPT_BASE * sculptPay() * .6); if (S.p.money >= c0) { fx({ money: -c0, happy: 4 }); s.p.sculpture.cote = clamp(s.p.sculpture.cote + 2); return [`Tu finances la restauration (${fmt(c0)}). Le monument retrouve son éclat.`, 'g']; } return ['Tu n\'as pas les moyens de payer la restauration toi-même.', 'x']; }],
    ['Laisser la ville s\'en charger', () => ['La mairie s\'en occupera, un jour, peut-être.', 'n']]
  ] });
ev({ id: 'sc_occupation', title: 'L\'art sous l\'Occupation', keep: 1,
  t: () => 'On te commande un buste officiel pour une administration contrôlée par l\'occupant.',
  c: [
    ['Refuser', s => { s.p.sculpture.resist = 1; fx({ happy: -4 }); return ['Tu refuses. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter la commande', s => { s.p.sculpture.collab = 1; const m0 = Math.round(SCULPT_BASE * 2 * sculptPay()); fx({ money: m0 }); return [`Tu l'exécutes (${fmt(m0)}). Le buste sera démonté dès 1944.`, 'b']; }]
  ] });
function sculptLiberation() { const p = S.p, m = p.sculpture; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.sc_lib) return; p.flags.sc_lib = 1; if (m.collab) { m.cote = clamp(m.cote - 25); say('À la Libération, ta commande officielle sous l\'Occupation te rattrape.', 'b', 'Sculpture'); } else if (m.resist) { m.cote = clamp(m.cote + 8); say('On salue ton attitude pendant l\'Occupation.', 'g', 'Sculpture'); } }
/* ---------- Héritage ---------- */
function sculptLegacy(old) {
  const m = old.sculpture; if (!m || !m.works.length) return;
  const unsold = m.works.filter(w0 => w0.status === 'atelier');
  const geniuses = m.works.filter(w0 => w0.q >= 80), unk = m.cote < 40 && geniuses.length;
  const v = Math.round((unsold.reduce((t0, w0) => t0 + Math.pow(w0.q / 50, 3), 0) * (unk ? 6 : 1.5)) * SCULPT_BASE * polPay() * (1 + m.cote / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(unk ? `Après la mort de ${old.first} ${old.last}, on redécouvre son œuvre : ses pièces s'arrachent à prix d'or à titre posthume. ${fmt(v)} pour la famille.` : `L'atelier de ${old.first} ${old.last} est liquidé : les pièces restantes se vendent ${fmt(v)} au total.`, 'big', 'Sculpture');
  if (m.landmarks.length) say(`${m.landmarks.length > 1 ? 'Ses monuments restent' : 'Son monument reste'} debout : ${m.landmarks.map(l0 => `« ${l0.n} » à ${l0.city}`).join(', ')}.`, 'n', 'Sculpture');
}
/* ---------- Interface ---------- */
function sculptSection() {
  const p = S.p, m = p.sculpture;
  let h = kv('Statut', esc(cap1(m.ret ? `${lc1(gt(['Sculpteur', 'Sculptrice']))} retraité${p.gender === 'F' ? 'e' : ''}` : lc1(gt(['Sculpteur', 'Sculptrice'])))));
  h += barKV(`Cote (${Math.round(m.cote)})`, m.cote, '--warn') + barKV(`Technique (${sculptSk()})`, sculptSk(), '--good');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Atelier', `${m.works.length} pièce${m.works.length > 1 ? 's' : ''}`);
  if (m.landmarks.length) h += kv('Monuments', esc(m.landmarks.map(l0 => `« ${l0.n} » (${l0.city})`).join(', ')));
  if (m.patron) h += kv('Mécène', `${esc(m.patron.n)} · <span class="num">${fmt(m.patron.sal)}</span>/an`);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce à ta sculpture', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière de sculpteur', html: `<div class="card kv">${h}</div>`, items: mapActs(sculptActions(), 'Sculpture', 'gem', '#c98a4b') };
}
