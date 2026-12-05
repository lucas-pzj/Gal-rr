/* ===== GALÈRE v5.9 — la littérature : manuscrits, éditeurs et droits d'auteur qui courent (carrière à part) ===== */
/* On n'écrit pas un livre comme on monte une pièce ou on sort un single : ici, chaque texte publié mène sa
   propre vie après coup. Un manuscrit doit d'abord passer le filtre d'un éditeur (refus possibles, à répétition),
   puis le livre publié rapporte des droits d'auteur qui s'étalent sur plusieurs années et s'essoufflent avec le
   temps — sauf la poignée de titres qui, avec de la chance, deviennent des classiques et continuent de rapporter
   indéfiniment. C'est la bibliothèque qui travaille pour toi, pas le dernier coup d'éclat.
   p.litterature = { y0, tal, insp, works: [{id,n,y,q,status:'tiroir'|'publié', pub, peak, yrsOut, active, classic}],
     rejections, fans, rep, prizes: [], nid, earned, last, ret } */
const litPay = () => polPay();
const litSk = (p = S.p) => p.skills.art_lettres || 0;
const LIT_BASE = 2200;
function litTitleGen() {
  const p = S.p, m = p.litterature, y = yearNow(), L = y < 1450 ? AT.poeme : AT.lettres, used = new Set(m.works.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(L).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{qui\}/g, () => pick(AW.qui)).replace(/\{P\}/g, p.first).replace(/\{L\}/g, p.last.replace(/^(von|de|du|des|d') /i, '')).replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, ''));
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `${y < 1450 ? 'Poème' : 'Manuscrit'} n° ${m.works.length + 1}`;
}
function litStartItem() {
  const p = S.p;
  if (!p.lit) return { n: 'Te lancer dans la littérature', d: 'Il faut savoir lire et écrire', ic: 'book', c: '#4fa8ff', dis: 1, run: () => ['…', 'x'] };
  return { n: 'Te lancer dans la littérature', d: 'Écrire, te faire publier, vivre de tes droits d\'auteur', ic: 'book', c: '#4fa8ff', rt: '›', fn: () => run(litStart, 'Littérature') };
}
function litStart() {
  const p = S.p, y = yearNow();
  if (p.litterature && !p.litterature.ret) return ['Tu as déjà une carrière littéraire.', 'x'];
  if (p.art && p.art.d === 'lettres' && !p.art.ret) return ['Tu écris déjà (via ta carrière artistique en cours).', 'x'];
  if (!p.lit) return ['Il faut savoir lire et écrire pour ça.', 'x'];
  if (!p.skills.art_lettres) p.skills.art_lettres = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + (p.st.smarts - 50) / 8);
  p.litterature = { y0: y, tal, insp: 70, works: [], rejections: 0, fans: 0, rep: 0, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  const w = gt(ART.lettres.who(y));
  return [`Te voilà ${lc1(w)}. ${pick(['Une pile de pages blanches, et toi.', 'Ta famille se demande de quoi tu vas vivre.'])}`, 'big'];
}
function litWrite() {
  const p = S.p, m = p.litterature, y = yearNow();
  if (lim('lit_write', 2)) return ['Il te faut du temps pour que les mots viennent.', 'x'];
  const sk = litSk(), q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10);
  m.insp = clamp(m.insp - rnd(10, 25));
  const gg = Math.max(1, Math.round(rnd(1, 3) * (p.age < 30 ? 1.2 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_lettres = clamp(sk + gg);
  m.works.push({ id: m.nid++, n: litTitleGen(), y, q, status: 'tiroir', pub: null, peak: 0, yrsOut: 0, active: 0, classic: 0 });
  if (m.works.length > 80) m.works.splice(0, 1);
  return [`${pick(['Des mois à noircir des pages.', 'Un manuscrit de plus, terminé.', 'Le point final, enfin.'])} « ${m.works[m.works.length - 1].n} » (technique +${gg})`, 'g'];
}
const LIT_PUB = [
  { id: 'compte', n: 'À compte d\'auteur', d: 'Tu payes, mais tu es publié, c\'est sûr', diff: -25, adv: 0, mult: .35, pres: .3 },
  { id: 'indep', n: 'Une maison indépendante', d: 'Accueil incertain, mais un vrai suivi éditorial', diff: 0, adv: 1, mult: 1, pres: 1 },
  { id: 'grande', n: 'Une grande maison d\'édition', d: 'Très sélectif, mais une vraie diffusion', diff: 22, adv: 3.5, mult: 1.7, pres: 1.9 }
];
function litSubmitMenu() {
  const m = S.p.litterature;
  const best = m.works.filter(w => w.status === 'tiroir').sort((a, b) => b.q - a.q)[0];
  if (!best) return [{ n: 'Aucun manuscrit prêt à soumettre', dis: 1, run: () => ['…', 'x'] }];
  return LIT_PUB.map(P => ({ n: P.id === 'compte' ? P.n : `Soumettre à ${P.n.toLowerCase()}`, d: P.d, ic: 'book', c: '#4fa8ff', run: () => litSubmit(P.id) }));
}
function litSubmit(pid) {
  const p = S.p, m = p.litterature, y = yearNow(), P = LIT_PUB.find(x => x.id === pid);
  if (lim('lit_sub', 2)) return ['Pas de nouvelle soumission possible cette année.', 'x'];
  const best = m.works.filter(w => w.status === 'tiroir').sort((a, b) => b.q - a.q)[0];
  if (!best) return ['Il te faut d\'abord écrire quelque chose.', 'x'];
  const s = clamp(best.q - P.diff + m.rep * .15 + rnd(-20, 15) + luck() * 10);
  if (pid !== 'compte' && (s < 38 || !chance(.3 + (s - 38) / 60))) {
    m.rejections++;
    return [`${pick(['« Ne correspond pas à notre ligne éditoriale. »', '« Le marché n\'est pas prêt pour ce texte. »', 'Une lettre type, signée d\'un stagiaire.'])} ${m.rejections >= 10 ? `(refus n° ${m.rejections} — certains grands auteurs en ont connu bien plus)` : `(refus n° ${m.rejections})`}`, 'b'];
  }
  const t = s < 30 ? 0 : s < 50 ? 1 : s < 70 ? 2 : s < 88 ? 3 : 4;
  const adv = Math.round(LIT_BASE * litPay() * P.adv * (1 + t * .5) / 10) * 10;
  best.status = 'publié'; best.pub = P.n; best.peak = t; best.yrsOut = 0; best.active = 1; best.classic = 0;
  fx({ money: adv, happy: [-4, 2, 8, 13, 18][t] }); m.earned += adv; m.last = y; m.rep = clamp(m.rep + [-3, 0, 3, 7, 12][t]);
  m.fans += Math.round([2, 15, 80, 400][Math.min(t, 3)] * Math.pow(10, m.rep / 40)); p.fame = clamp((p.fame || 0) + [0, 0, 1, 3, 6][t]);
  return [`Publié${p.gender === 'F' ? 'e' : ''} chez ${lc1(P.n)} ! Avance : ${fmt(adv)}. ${['Un accueil glacial.', 'Quelques critiques remarquées.', 'De bonnes ventes.', 'Un vrai succès.', 'Un phénomène.'][t]}`, t >= 3 ? 'big' : t >= 1 ? 'g' : 'b'];
}
function litWorksMenu() {
  const m = S.p.litterature;
  const items = m.works.slice().reverse().slice(0, 30).map(w => ({
    n: `📖 « ${w.n} »`,
    d: w.status === 'tiroir' ? 'Dans le tiroir, pas encore soumis' : `${lc1(w.pub)} · ${w.classic ? 'devenu un classique, rapporte toujours' : w.active ? `droits en cours (an ${w.yrsOut})` : 'droits épuisés'}${w.pz ? ` · ${w.pz}` : ''}`,
    dis: 1, ic: w.classic ? 'star' : 'book', run: () => ['…', 'x']
  }));
  return items.length ? items : [{ n: 'Rien d\'écrit pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
function litTour() {
  const p = S.p, m = p.litterature, y = yearNow();
  if (lim('lit_tour', 1)) return ['Tu as déjà fait ta tournée de dédicaces cette année.', 'x'];
  const pub = m.works.some(w => w.status === 'publié'); if (!pub) return ['Il te faut d\'abord être publié·e quelque part.', 'x'];
  const gain = Math.round(LIT_BASE * litPay() * .4 * Math.max(.3, (m.rep + 10) / 60) / 10) * 10;
  m.rep = clamp(m.rep + rnd(1, 4)); m.fans += rnd(10, 60); fx({ money: gain, happy: rnd(2, 6) }); m.earned += gain; m.last = y;
  return [pick(['Salon du livre, dédicaces en série, la main qui fatigue.', 'Une tournée de librairies en librairies, un public fidèle.']) + ` ${fmt(gain)}.`, 'g'];
}
function litNetwork() {
  const p = S.p, m = p.litterature;
  if (lim('lit_net', 1)) return ['Tu as déjà fait assez de mondanités cette année.', 'x'];
  m.rep = clamp(m.rep + rnd(0, 2)); m.fans += rnd(3, 20);
  if (chance(.22)) { m.rep = clamp(m.rep + 4); return [`Un·e ${pick(['critique influent·e', 'éditeur·rice reconnu·e', 'autre écrivain·e célèbre'])} te remarque dans un salon littéraire.`, 'g']; }
  return [pick(['Un dîner d\'éditeurs, poli et sans suite.', 'Tu discutes littérature jusqu\'à l\'aube dans un café.']), 'n'];
}
function litRecluse() {
  const p = S.p, m = p.litterature;
  if (lim('lit_recl', 1)) return ['Tu as déjà pris ta retraite d\'écriture cette année.', 'x'];
  m.insp = clamp(m.insp + rnd(25, 45)); fx({ happy: -rnd(1, 4) });
  return [pick(['Des semaines coupé·e du monde, juste toi et le texte.', 'Tu débranches tout pour écrire. Le silence t\'inspire.']) + ' (inspiration +)', 'g'];
}
function litRetire() { const m = S.p.litterature; m.ret = 1; return [pick(['Tu poses la plume. Pour de bon, pour l\'instant.', 'Plus rien à dire, ou plus envie de le dire.']), 'n']; }
function litComeback() { const m = S.p.litterature; m.ret = 0; m.insp = 80; m.rep = clamp(m.rep * .75); return ['Un retour en librairie, salué par la presse.', 'big']; }
function litActions() {
  const p = S.p, m = p.litterature, L = [];
  if (m.ret) return [{ n: 'Reprendre la plume', ic: 'book', run: () => litComeback() }];
  L.push({ n: 'Écrire', d: `Inspiration ${m.insp}/100`, ic: 'book', run: () => litWrite() });
  L.push({ n: 'Soumettre à un éditeur', d: `${m.works.filter(w => w.status === 'tiroir').length} manuscrit(s) dans le tiroir${m.rejections ? ` · ${m.rejections} refus au compteur` : ''}`, ic: 'book', menu: () => litSubmitMenu() });
  L.push({ n: 'Salon du livre / dédicaces', d: 'Rencontrer tes lecteurs', ic: 'users', run: () => litTour() });
  L.push({ n: 'Réseauter', d: 'Éditeurs, critiques, autres auteurs', ic: 'users', run: () => litNetwork() });
  L.push({ n: 'Se retirer pour écrire', d: 'Inspiration en hausse', ic: 'moon', run: () => litRecluse() });
  L.push({ n: 'Voir ta bibliographie', d: `${m.works.length} texte(s)${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => litWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => litRetire() });
  return L;
}
/* ---------- Prix ---------- */
const LIT_PRIZES = [{ n: 'Prix Goncourt', from: 1903, cc: ['FR'], need: 35, p: .14 }, { n: 'Prix Pulitzer', from: 1917, cc: ['US'], need: 40, p: .1 }, { n: 'Prix Nobel de littérature', from: 1901, cc: null, need: 65, p: .03 }];
function litPrizes() {
  const p = S.p, m = p.litterature, y = yearNow();
  const best = m.works.filter(w0 => w0.status === 'publié' && w0.y >= y - 1 && w0.peak >= 3 && !w0.pz)[0]; if (!best) return;
  for (const P of LIT_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || m.rep < P.need || !chance(P.p * (1 + (m.rep - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.rep = clamp(m.rep + 10); p.fame = clamp((p.fame || 0) + 8); fx({ happy: 16 });
    say(`${P.n} pour « ${best.n} » !`, 'big', 'Littérature'); break;
  }
}
function litYear() {
  const p = S.p, m = p.litterature; if (!m || S.dead) return;
  const y = yearNow();
  let inc = 0;
  for (const w of m.works) {
    if (w.status !== 'publié') continue;
    if (w.classic) { inc += Math.round(LIT_BASE * litPay() * .4 * (1 + m.rep / 60) / 10) * 10; continue; }
    if (!w.active) continue;
    const roy = Math.round(LIT_BASE * litPay() * [0, .3, 1, 2.5, 6][w.peak] * Math.pow(.65, w.yrsOut) / 10) * 10;
    inc += roy;
    if (w.yrsOut >= 3 && w.q >= 55 && !w.classic && chance(Math.max(0, Math.min(.35, (w.q - 60) / 100 + (w.peak >= 3 ? .04 : 0))))) {
      w.classic = 1; m.rep = clamp(m.rep + 6); p.fame = clamp((p.fame || 0) + 3); say(`« ${w.n} » entre dans les classiques : on le lira encore dans cent ans.`, 'big', 'Littérature');
    } else if (w.active && w.peak >= 2 && chance(.02 + w.peak * .01)) {
      const bump = Math.round(LIT_BASE * litPay() * .8 / 10) * 10; fx({ money: bump }); inc += 0; w.yrsOut = Math.max(0, w.yrsOut - 2);
      say(`« ${w.n} » ${pick(['est adapté au cinéma', 'est redécouvert par une nouvelle génération', 'revient en librairie, réédité'])} : un coup de pouce inattendu (${fmt(bump)}).`, 'g', 'Littérature');
    }
    w.yrsOut++;
    if (roy < 5 && w.yrsOut > 2) w.active = 0;
  }
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; }
  if (m.ret) return;
  m.insp = clamp(m.insp + rnd(10, 25));
  if (m.last == null || y - m.last >= 3) m.rep = clamp(m.rep - rnd(1, 3));
  if (p.age < 30) p.skills.art_lettres = clamp(litSk() + rnd(0, 2));
  litPrizes();
  litLiberation();
  if (chance(.24)) { const L0 = ['lit_critique', 'lit_rival'].concat(m.works.some(w => w.status === 'publié') ? ['lit_plagiat'] : [], yearNow() >= 1941 && yearNow() <= 1942 && p.country === 'FR' && m.rep >= 25 ? ['lit_occupation'] : []); queue(pick(L0)); }
}
ev({ id: 'lit_critique', title: 'Critique assassine', keep: 1,
  t: s => { const w0 = [...s.p.litterature.works].reverse().find(x0 => x0.status === 'publié'); return `Un critique démolit ${w0 ? `« ${w0.n} »` : 'ton dernier livre'} : « ${pick(['Prétentieux', 'Mal construit', 'Un style qui se regarde écrire'])}. »`; },
  c: [
    ['Répondre dans la presse', s => { if (chance(.5)) { s.p.litterature.rep = clamp(s.p.litterature.rep + 3); return ['Ta repartie fait mouche.', 'g']; } s.p.litterature.rep = clamp(s.p.litterature.rep - 3); return ['Ta réponse sonne aigrie.', 'b']; }],
    ['Retourner à l\'écriture', s => { s.p.litterature.insp = clamp(s.p.litterature.insp + 10); return ['Tu transformes ta colère en travail.', 'n']; }]
  ] });
ev({ id: 'lit_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 22, 60); c.n = `${x.first} ${x.last}`; } return `${c.n} publie, presque le même jour que toi, un livre sur un sujet très proche du tien.`; },
  c: [
    ['Avancer la sortie', s => { if (chance(.5)) { s.p.litterature.rep = clamp(s.p.litterature.rep + 4); return ['Tu sors en premier. La presse vient à toi.', 'g']; } return ['Précipitée, ta sortie est bâclée.', 'b']; }],
    ['Laisser faire', () => ['Que le meilleur gagne.', 'n']]
  ] });
ev({ id: 'lit_plagiat', title: 'Accusation de plagiat', keep: 1,
  t: () => 'Un internaute affirme que des passages entiers de ton dernier livre sont « très inspirés » d\'un auteur obscur.',
  c: [
    ['Nier en bloc', s => { if (chance(.5)) return ['L\'affaire retombe, faute de preuve.', 'n']; s.p.litterature.rep = clamp(s.p.litterature.rep - 8); fx({ happy: -6 }); return ['Les comparaisons côte à côte circulent partout. Difficile à nier.', 'b']; }],
    ['Reconnaître une influence assumée', s => { s.p.litterature.rep = clamp(s.p.litterature.rep - 2); return ['Une réponse honnête, qui désamorce l\'essentiel.', 'n']; }]
  ] });
ev({ id: 'lit_occupation', title: 'La littérature sous l\'Occupation', keep: 1,
  t: () => 'Un grand éditeur, aligné sur les autorités d\'occupation, te propose de publier chez lui — à condition de rester sage.',
  c: [
    ['Refuser, publier clandestinement', s => { s.p.litterature.resist = 1; fx({ happy: -4 }); return ['Tu publies sous le manteau. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter', s => { s.p.litterature.collab = 1; const m0 = Math.round(LIT_BASE * 2 * litPay()); fx({ money: m0 }); return [`Tu publies chez eux (${fmt(m0)}).`, 'b']; }]
  ] });
function litLiberation() { const p = S.p, m = p.litterature; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.lit_lib) return; p.flags.lit_lib = 1; if (m.collab) { m.rep = clamp(m.rep - 25); say('À la Libération, ta publication sous l\'Occupation te rattrape.', 'b', 'Littérature'); } else if (m.resist) { m.rep = clamp(m.rep + 8); say('On salue ton attitude pendant l\'Occupation.', 'g', 'Littérature'); } }
/* ---------- Héritage ---------- */
function litLegacy(old) {
  const m = old.litterature; if (!m || !m.works.some(w => w.status === 'publié')) return;
  const v = Math.round(m.works.filter(w => w.status === 'publié').reduce((t0, w0) => t0 + (w0.classic ? 8 : w0.peak), 0) * LIT_BASE * .25 * polPay() * (1 + m.rep / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(`Les livres de ${old.first} ${old.last} continuent de se vendre en librairie : ${fmt(v)} de droits d'auteur pour la famille.`, 'big', 'Littérature');
}
/* ---------- Interface ---------- */
function litSection() {
  const p = S.p, m = p.litterature, y = yearNow();
  let h = kv('Statut', esc(cap1(m.ret ? `${lc1(gt(ART.lettres.who(y)))} retraité${p.gender === 'F' ? 'e' : ''}` : lc1(gt(ART.lettres.who(y))))));
  h += barKV(`Réputation (${Math.round(m.rep)})`, m.rep, '--warn') + barKV(`Technique (${litSk()})`, litSk(), '--good');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Bibliographie', `${m.works.filter(w => w.status === 'publié').length} publié(s) · ${m.works.filter(w => w.status === 'tiroir').length} dans le tiroir`);
  if (m.rejections) h += kv('Refus essuyés', m.rejections);
  const classics = m.works.filter(w => w.classic).length; if (classics) h += kv('Classiques', classics);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce à l\'écriture', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière littéraire', html: `<div class="card kv">${h}</div>`, items: mapActs(litActions(), 'Littérature', 'book', '#4fa8ff') };
}
