/* ===== GALÈRE v5.7 — la peinture : atelier, Salon, galeries et marché de l'art (carrière à part) ===== */
/* On ne peint pas comme on sculpte : ici, le cœur du jeu, c'est le MARCHÉ — un tableau est un objet unique qui peut être
   refusé à l'exposition, vendu en privé ou aux enchères (quitte à décevoir l'estimation), et dont la cote grimpe ou
   s'effondre avec ta réputation, jusqu'à l'entrée (rarissime) dans un grand musée.
   p.peinture = { y0, tal, insp, works: [{id,n,y,q,status,buyer,price,ySold,musee}], cote, fans, gallery: {n,cut,until},
     prizes: [], nid, earned, last, ret } */
const peintPay = () => polPay();
const peintSk = (p = S.p) => p.skills.art_peinture || 0;
const PEINT_BASE = 2500;
function peintTitleGen() {
  const p = S.p, m = p.peinture, y = yearNow(), L = y < -3000 ? AT.pre : AT.peinture, used = new Set(m.works.map(w => w.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(L).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{obj\}/g, () => pick(AW.obj)).replace(/\{qui\}/g, () => pick(AW.qui))
      .replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, '')).replace(/\{n\}/g, () => rnd(2, 99));
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `Sans titre n° ${m.works.length + 1}`;
}
function peintStartItem() {
  return { n: 'Te lancer dans la peinture', d: 'Atelier, Salon, galeries, collectionneurs et marché de l\'art', ic: 'frame', c: '#ff7a2e', rt: '›', fn: () => run(peintStart, 'Peinture') };
}
function peintStart() {
  const p = S.p, y = yearNow();
  if (p.peinture && !p.peinture.ret) return ['Tu as déjà une carrière de peintre.', 'x'];
  if (p.art && p.art.d === 'peinture' && !p.art.ret) return ['Tu es déjà dans la peinture (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_peinture) p.skills.art_peinture = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + (p.st.smarts - 50) / 8);
  p.peinture = { y0: y, tal, insp: 70, works: [], cote: 0, fans: 0, gallery: null, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  const w = gt(ART.peinture.who(y));
  return [`Te voilà ${lc1(w)}. ${pick(y < -3000 ? ['Le chef du clan grogne : peindre, ça ne nourrit personne.'] : y < 1800 ? ['Ta famille pense que c\'est une phase.', 'Ton père soupire : « Un barbouilleur dans la famille… »'] : ['Ta famille pense que c\'est une phase.', 'Ton père demande si c\'est un vrai métier.'])}`, 'big'];
}
function peintPaint() {
  const p = S.p, m = p.peinture;
  if (lim('pt_paint', 4)) return ['Tes mains ont besoin de repos.', 'x'];
  const sk = peintSk(), q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10);
  m.insp = clamp(m.insp - rnd(10, 20));
  const gg = Math.max(1, Math.round(rnd(1, 4) * (S.p.age < 25 ? 1.3 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_peinture = clamp(sk + gg);
  m.works.push({ id: m.nid++, n: peintTitleGen(), y: yearNow(), q, status: 'atelier', buyer: null, price: 0, ySold: null, musee: null });
  if (m.works.length > 80) m.works.splice(0, 1);
  return [`${pick(['Des heures devant la toile, et voilà.', 'La lumière était bonne aujourd\'hui : tu en as profité.', 'Un nouveau tableau quitte ton atelier, encore odorant de térébenthine.'])} « ${m.works[m.works.length - 1].n} » (technique +${gg})`, 'g'];
}
const PT_TIER = ['Refusé sans discussion', 'Accroché dans un coin', 'Bien reçu', 'Un triomphe du Salon', 'La toile dont on parle partout'];
function peintExpose() {
  const p = S.p, m = p.peinture, y = yearNow();
  if (lim('pt_expo', 2)) return ['Pas de nouvelle exposition possible cette année : les jurys ont déjà statué.', 'x'];
  const w = m.works.filter(w0 => w0.status === 'atelier').sort((a, b) => b.q - a.q)[0];
  if (!w) return ['Il te faut d\'abord peindre un tableau.', 'x'];
  const s = clamp(w.q * .5 + m.cote * .3 + rnd(-22, 20) + luck() * 8);
  if (s < 30) { fx({ happy: -5 }); return [`Le jury du Salon refuse « ${w.n} ». ${pick(['« Trop audacieux », paraît-il.', '« Pas assez académique. »', 'Même pas une explication.'])}`, 'b']; }
  const t = s < 45 ? 1 : s < 65 ? 2 : s < 85 ? 3 : 4;
  w.status = 'expo'; m.cote = clamp(m.cote + [0, 1, 3, 7, 12][t] * (1 - m.cote / 115)); m.fans += Math.round([2, 8, 30, 100][Math.min(t, 3)] * Math.pow(10, m.cote / 40));
  fx({ happy: [0, 2, 6, 10, 15][t] }); p.fame = clamp((p.fame || 0) + [0, 0, 1, 2, 4][t]);
  return [`« ${w.n} » est accepté${y < 1900 ? ' au Salon' : ' en galerie'} : ${PT_TIER[t].toLowerCase()}.`, t >= 3 ? 'big' : t >= 1 ? 'g' : 'n'];
}
function peintSellPrivate() {
  const p = S.p, m = p.peinture, y = yearNow();
  if (lim('pt_sell', 3)) return ['Tu as déjà vendu assez de toiles cette année.', 'x'];
  const w = m.works.filter(w0 => w0.status !== 'vendu' && w0.status !== 'musee').sort((a, b) => b.q - a.q)[0];
  if (!w) return ['Il ne te reste aucune œuvre à vendre.', 'x'];
  const expoBonus = w.status === 'expo' ? 1.6 : 1;
  const price = Math.round(PEINT_BASE * peintPay() * (.3 + w.q / 70) * (1 + m.cote / 45) * expoBonus * (.7 + R() * .6) / 10) * 10;
  w.status = 'vendu'; w.price = price; w.ySold = y; w.buyer = pick(['un médecin amateur d\'art', 'un industriel', 'une galerie privée', 'un couple de notaires', 'un collectionneur discret']);
  fx({ money: price, happy: 4 }); m.earned += price; m.last = y;
  return [`« ${w.n} » trouve preneur auprès d'${w.buyer} : ${fmt(price)}.`, 'g'];
}
function peintAuction() {
  const p = S.p, m = p.peinture, y = yearNow();
  if (y < 1700) return ['Les salles de vente n\'existent pas encore à ton époque.', 'x'];
  if (lim('pt_auc', 1)) return ['Une seule vente aux enchères par an : il faut laisser le marché respirer.', 'x'];
  const w = m.works.filter(w0 => w0.status === 'expo').sort((a, b) => b.q - a.q)[0];
  if (!w) return ['Seule une œuvre déjà exposée peut passer en salle des ventes.', 'x'];
  const estimate = Math.round(PEINT_BASE * peintPay() * (.5 + w.q / 55) * (1 + m.cote / 35) / 10) * 10;
  const roll = clamp(w.q * .4 + m.cote * .4 + rnd(-30, 35));
  const mult = roll < 30 ? rnd(.2, .5) : roll < 55 ? rnd(.6, .95) : roll < 80 ? rnd(1, 1.6) : rnd(1.8, 4);
  const price = Math.round(estimate * mult / 10) * 10;
  w.status = 'vendu'; w.price = price; w.ySold = y; w.buyer = 'salle des ventes';
  fx({ money: price, happy: mult >= 1 ? 8 : -6 }); m.earned += price; m.last = y;
  m.cote = clamp(m.cote + (mult >= 1.8 ? 6 : mult < .5 ? -4 : 0));
  const txt = mult >= 1.8 ? `s'envole bien au-delà de l'estimation (${fmt(estimate)}) : adjugé ${fmt(price)} ! La presse en parle.` : mult < .5 ? `part pour une bouchée de pain, loin sous l'estimation (${fmt(estimate)}) : ${fmt(price)}. Mauvaise pub.` : `part autour de son estimation : ${fmt(price)}.`;
  return [`« ${w.n} » ${txt}`, mult >= 1.8 ? 'big' : mult < .5 ? 'b' : 'g'];
}
function peintGallery() {
  const p = S.p, m = p.peinture, y = yearNow();
  if (lim('pt_gal', 1)) return ['Tu as déjà fait le tour des galeries cette année.', 'x'];
  if (m.gallery) return [`Tu es déjà représenté·e par ${m.gallery.n}.`, 'x'];
  if (m.cote < 12) return ['Aucune galerie ne veut encore de toi (cote 12 requise).', 'x'];
  if (!chance(.3 + m.cote / 120)) return ['La galerie a décliné. « Revenez quand votre cote aura grimpé. »', 'b'];
  const n = y < 1870 ? pick(['un marchand de tableaux', 'un mécène local']) : pick(['une galerie de quartier', 'une galerie reconnue', 'une galerie internationale']);
  m.gallery = { n, cut: pick([.3, .4, .5]), until: y + rnd(2, 4) };
  return [`${cap1(n)} accepte de te représenter, contre ${Math.round(m.gallery.cut * 100)} % sur chaque vente — mais ils poussent ton travail auprès de leurs clients.`, 'big'];
}
function peintNetwork() {
  const p = S.p, m = p.peinture;
  if (lim('pt_net', 1)) return ['Tu as déjà fait assez de vernissages cette année.', 'x'];
  m.cote = clamp(m.cote + rnd(0, 2)); m.fans += rnd(3, 25);
  if (chance(.22)) { const P = pick(['un critique d\'art influent', 'un grand collectionneur', 'un conservateur de musée']); m.cote = clamp(m.cote + 4); return [`Tu te lies avec ${P}. Il parle de toi, et ça compte.`, 'g']; }
  return [pick(['Un vernissage, du vin tiède, et des gens qui commentent ton travail sans te regarder.', 'Tu passes la soirée à expliquer ta démarche à des gens qui n\'écoutent pas vraiment.']), 'n'];
}
function peintBoheme() {
  const p = S.p, m = p.peinture;
  if (lim('pt_boh', 1)) return ['Tu as déjà assez traîné dans les cafés d\'artistes cette année.', 'x'];
  m.insp = clamp(m.insp + rnd(20, 40)); fx({ happy: rnd(4, 8), health: -rnd(2, 6) });
  if (chance(.4)) vBump(yearNow() >= 1900 && chance(.3) ? 'tabac' : 'alcool', rnd(4, 9));
  return [pick(['Une nuit au café avec d\'autres peintres à refaire l\'histoire de l\'art en gueulant.', 'Tu dors à l\'atelier, entouré de toiles encore fraîches, une bouteille vide à tes pieds.']) + ' (inspiration +)', 'g'];
}
function peintRetire() { const m = S.p.peinture; m.ret = 1; m.gallery = null; return [pick(['Tu ranges tes pinceaux. « Je continuerai pour moi, plus pour le marché », dis-tu.', 'Dernière exposition, dernière vente. Tu te retires de la scène, pour de bon, pour l\'instant.']), 'n']; }
function peintComeback() { const m = S.p.peinture; m.ret = 0; m.insp = 80; m.cote = clamp(m.cote * .75); return ['Retour à la peinture, avec une nouvelle série déjà très attendue.', 'big']; }
function peintActions() {
  const p = S.p, m = p.peinture, y = yearNow(), L = [];
  if (m.ret) return [{ n: 'Reprendre les pinceaux', ic: 'star', run: () => peintComeback() }];
  L.push({ n: ART.peinture.make(y), d: `Inspiration ${m.insp}/100`, ic: 'frame', run: () => peintPaint() });
  L.push({ n: y < 1900 ? 'Soumettre au Salon' : 'Exposer en galerie', d: `${m.works.filter(w => w.status === 'atelier').length} œuvre(s) en atelier`, ic: 'frame', run: () => peintExpose() });
  L.push({ n: 'Vendre à un·e collectionneur·rice', d: 'Vente privée, sans risque', ic: 'coin', run: () => peintSellPrivate() });
  if (y >= 1700) L.push({ n: 'Passer en salle des ventes', d: 'Risqué : peut flamber ou flopper', ic: 'coin', run: () => peintAuction() });
  L.push({ n: 'Trouver une galerie', d: m.gallery ? `Représenté·e par ${m.gallery.n}` : 'Un marchand qui pousse ton travail', ic: 'briefcase', run: () => peintGallery() });
  L.push({ n: 'Fréquenter les collectionneurs', d: 'Vernissages, critiques, mécènes', ic: 'users', run: () => peintNetwork() });
  L.push({ n: 'Vivre la bohème', d: 'Inspiration en hausse, santé en baisse', ic: 'glass', run: () => peintBoheme() });
  L.push({ n: 'Voir tes œuvres', d: `${m.works.length} tableau(x)${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => peintWorksMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => peintRetire() });
  return L;
}
function peintWorksMenu() {
  const m = S.p.peinture;
  const items = m.works.slice().reverse().slice(0, 30).map(w => ({ n: `${w.status === 'musee' ? '🏛️' : w.status === 'vendu' ? '💰' : w.status === 'expo' ? '🖼️' : ''} « ${w.n} »`, d: `${yearLabel(w.y, 0)}${w.ySold ? ` · vendu ${fmt(w.price)} (${w.ySold})` : w.status === 'expo' ? ' · exposé' : ' · en atelier'}${w.musee ? ` · ${w.musee}` : ''}`, dis: 1, ic: w.q >= 80 ? 'star' : 'frame', run: () => ['…', 'x'] }));
  return items.length ? items : [{ n: 'Aucune œuvre pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
/* ---------- Prix et musées ---------- */
const PT_PRIZES = [
  { n: 'Prix de Rome', from: 1663, to: 1968, cc: ['FR'], need: 30, p: .22 }, { n: 'Médaille d\'or du Salon', from: 1667, to: 1968, cc: ['FR'], need: 40, p: .18 }, { n: 'Turner Prize', from: 1984, cc: ['GB'], need: 45, p: .1 }
];
const PT_MUSEES = { FR: 'entre au Louvre', US: 'entre au MoMA', GB: 'entre à la Tate Modern', def: 'entre dans un grand musée national' };
function peintPrizes() {
  const p = S.p, m = p.peinture, y = yearNow();
  const best = m.works.filter(w0 => w0.y >= y - 1 && w0.q >= 65 && !w0.pz)[0]; if (!best) return;
  for (const P of PT_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || m.cote < P.need || !chance(P.p * (1 + (m.cote - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.cote = clamp(m.cote + 8); p.fame = clamp((p.fame || 0) + 6); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » !`, 'big', 'Peinture'); break;
  }
  if (m.cote >= 85 && best.q >= 88 && best.status !== 'musee' && chance(.05)) {
    best.musee = PT_MUSEES[p.country] || PT_MUSEES.def; best.status = 'musee'; m.prizes.push(`Acquisition musée ${y}`); m.cote = clamp(m.cote + 10); p.fame = clamp((p.fame || 0) + 10); fx({ happy: 20, money: Math.round(PEINT_BASE * 4 * peintPay()) });
    say(`Consécration : « ${best.n} » ${best.musee}. Ton nom entre dans l'histoire de l'art.`, 'big', 'Peinture');
  }
}
function peintYear() {
  const p = S.p, m = p.peinture; if (!m || S.dead) return;
  const y = yearNow();
  let inc = 0;
  if (m.gallery) { inc += Math.round(m.cote * 20 * peintPay()); if (y >= m.gallery.until) { const ok = m.works.slice(-5).some(w0 => w0.status !== 'atelier'); if (ok && chance(.55)) { m.gallery.until = y + rnd(2, 4); say(`${cap1(m.gallery.n)} renouvelle ton contrat de représentation.`, 'g', 'Peinture'); } else { say(`${cap1(m.gallery.n)} ne te représente plus.`, 'b', 'Peinture'); m.gallery = null; } } }
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; }
  if (m.ret) return;
  m.insp = clamp(m.insp + rnd(10, 20));
  if (m.last == null || y - m.last >= 3) m.cote = clamp(m.cote - rnd(1, 3));
  if (p.age < 25) p.skills.art_peinture = clamp(peintSk() + rnd(0, 2));
  peintPrizes();
  peintLiberation();
  if (chance(.26)) { const L0 = ['pt_critique', 'pt_rival'].concat(m.cote >= 25 ? ['pt_faux'] : [], m.works.some(w0 => w0.status !== 'atelier') ? ['pt_vol'] : [], y >= 1941 && y <= 1942 && p.country === 'FR' && m.cote >= 25 ? ['pt_occupation'] : []); queue(pick(L0)); }
}
ev({ id: 'pt_critique', title: 'Critique assassine', keep: 1,
  t: s => { const w = s.p.peinture.works[s.p.peinture.works.length - 1]; return `Un critique démolit ${w ? `« ${w.n} »` : 'ton travail'} : « ${pick(['Du barbouillage', 'Déjà vu mille fois', 'Un talent gâché', 'À fuir'])}. »`; },
  c: [
    ['Répondre dans la presse', s => { if (chance(.5)) { s.p.peinture.cote = clamp(s.p.peinture.cote + 3); return ['Ta repartie fait mouche. Le critique se tait.', 'g']; } s.p.peinture.cote = clamp(s.p.peinture.cote - 3); return ['Ta réponse sonne aigrie.', 'b']; }],
    ['Retourner à l\'atelier', s => { s.p.peinture.insp = clamp(s.p.peinture.insp + 10); return ['Tu transformes ta colère en travail.', 'n']; }]
  ] });
ev({ id: 'pt_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 20, 55); c.n = `${x.first} ${x.last}`; } return `${c.n}, peintre comme toi, répète partout que ton style est « dépassé » — ou pire, « copié sur le sien ».`; },
  c: [
    ['Répondre par une toile encore plus audacieuse', s => { s.p.peinture.insp = clamp(s.p.peinture.insp + 15); return ['Tu transformes la rivalité en carburant créatif.', 'g']; }],
    ['Ignorer', () => ['Tu laisses dire.', 'n']]
  ] });
ev({ id: 'pt_faux', title: 'Des faux circulent', keep: 1,
  t: () => 'Des faux signés de ton nom circulent sur le marché. Certains se vendent même plus cher que tes vrais.',
  c: [
    ['Dénoncer publiquement', s => { if (chance(.6)) { s.p.peinture.cote = clamp(s.p.peinture.cote + 2); return ['L\'affaire fait grand bruit. Tes œuvres authentiques gagnent en valeur.', 'g']; } s.p.peinture.cote = clamp(s.p.peinture.cote - 2); return ['Personne ne te croit vraiment. Le doute s\'installe sur tout ton catalogue.', 'b']; }],
    ['Laisser faire', () => ['Après tout, c\'est un hommage, en un sens.', 'n']]
  ] });
ev({ id: 'pt_vol', title: 'Une toile volée', keep: 1,
  t: s => { const w = s.p.peinture.works.filter(w0 => w0.status !== 'atelier')[0]; return `« ${w ? w.n : 'une de tes œuvres'} » a été volée dans une galerie. La presse en parle beaucoup.`; },
  c: [
    ['Se réjouir de la publicité', s => { s.p.peinture.cote = clamp(s.p.peinture.cote + 4); return ['Un vol fait toujours vendre. Ta cote grimpe.', 'g']; }],
    ['Être simplement furieux·se', () => { fx({ happy: -6 }); return ['Tu es surtout dévasté·e. L\'œuvre ne sera probablement jamais retrouvée.', 'b']; }]
  ] });
ev({ id: 'pt_occupation', title: 'L\'art sous l\'Occupation', keep: 1,
  t: () => 'Un marchand lié à l\'occupant propose de racheter en bloc plusieurs de tes toiles, à bon prix.',
  c: [
    ['Refuser', s => { s.p.peinture.resist = 1; fx({ happy: -4 }); return ['Tu refuses. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Vendre', s => { s.p.peinture.collab = 1; const m0 = Math.round(PEINT_BASE * 3 * peintPay()); fx({ money: m0 }); return [`Tu vends (${fmt(m0)}). Tu ne sais pas où partent vraiment ces toiles.`, 'b']; }]
  ] });
function peintLiberation() { const p = S.p, m = p.peinture; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.pt_lib) return; p.flags.pt_lib = 1; if (m.collab) { m.cote = clamp(m.cote - 25); say('À la Libération, tes ventes à des marchands liés à l\'occupant te rattrapent.', 'b', 'Peinture'); } else if (m.resist) { m.cote = clamp(m.cote + 8); say('On salue ton attitude pendant l\'Occupation.', 'g', 'Peinture'); } }
/* ---------- Héritage ---------- */
function peintLegacy(old) {
  const m = old.peinture; if (!m || !m.works.length) return;
  const unsold = m.works.filter(w0 => w0.status === 'atelier' || w0.status === 'expo');
  const geniuses = m.works.filter(w0 => w0.q >= 80), unk = m.cote < 40 && geniuses.length;
  const v = Math.round((unsold.reduce((t0, w0) => t0 + Math.pow(w0.q / 50, 3), 0) * (unk ? 6 : 1.5)) * PEINT_BASE * polPay() * (1 + m.cote / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(unk ? `Après la mort de ${old.first} ${old.last}, on redécouvre son œuvre : génie méconnu de son vivant, ses toiles s'arrachent à prix d'or à titre posthume. ${fmt(v)} pour la famille.` : `L'atelier de ${old.first} ${old.last} est liquidé : les toiles restantes se vendent ${fmt(v)} au total.`, 'big', 'Peinture');
}
/* ---------- Interface ---------- */
function peintSection() {
  const p = S.p, m = p.peinture, y = yearNow();
  let h = kv('Statut', esc(cap1(m.ret ? `${lc1(gt(ART.peinture.who(y)))} retraité${p.gender === 'F' ? 'e' : ''}` : lc1(gt(ART.peinture.who(y))))));
  h += barKV(`Cote (${Math.round(m.cote)})`, m.cote, '--warn') + barKV(`Technique (${peintSk()})`, peintSk(), '--good');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Atelier', `${m.works.length} œuvre${m.works.length > 1 ? 's' : ''} · ${m.works.filter(w => w.status === 'vendu').length} vendue(s)`);
  if (m.gallery) h += kv('Galerie', `${esc(m.gallery.n)} (${Math.round(m.gallery.cut * 100)} % de commission)`);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce à ta peinture', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière de peintre', html: `<div class="card kv">${h}</div>`, items: mapActs(peintActions(), 'Peinture', 'frame', '#ff7a2e') };
}
