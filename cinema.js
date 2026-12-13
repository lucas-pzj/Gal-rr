/* ===== GALÈRE v5.6 — le cinéma : castings, tournages, box-office et festivals (carrière à part, distincte de la musique) ===== */
/* On ne tourne pas un film comme on fait de la musique : ici, il faut d'abord DÉCROCHER un rôle (casting, ça peut rater),
   puis le TOURNER (le tournage a ses propres aléas), pour aboutir à DEUX notes séparées — bankability (le public) et
   prestige (la critique) — qui peuvent diverger complètement (un four critique peut être un carton, et inversement),
   avec franchises/suites, festivals (Cannes, Venise) à part des prix, et des contrats de studio.
   p.cinema = { y0, tal, insp, films: [{id,n,y,role,budget,box,crit,fest,pz}], fr: [{id,n,films,active}],
     bank, prestige, fans, contract: {n,sal,until}, pending: {budget} | null, prizes: [], nid, earned, last, ret } */
const CIN_ERA = y => y < 1927 ? 'muet' : y < 2013 ? 'studio' : 'stream';
const cinemaPay = () => polPay();
const cinemaSk = (p = S.p) => p.skills.art_cinema || 0;
const CIN_BASE = 9000;
const CIN_TIERS = [
  { id: 'indie', n: 'Film indépendant', from: 1960, bankW: .3, prestW: 1, pay: .5 },
  { id: 'genre', n: 'Film de genre', from: 1920, bankW: .7, prestW: .5, pay: 1 },
  { id: 'blockbuster', n: 'Blockbuster', from: 1975, bankW: 1.3, prestW: .3, pay: 3.5 },
  { id: 'franchise', n: 'Suite de franchise', from: 1977, bankW: 1.6, prestW: .2, pay: 5.5, seq: 1 },
  { id: 'streaming', n: 'Film pour plateforme', from: 2013, bankW: .9, prestW: .4, pay: 1.8 },
  { id: 'serietv', n: 'Série télé', from: 1960, bankW: .8, prestW: .3, pay: 1.2 },
  { id: 'serie', n: 'Série pour plateforme', from: 2013, bankW: 1, prestW: .6, pay: 2.5 }
];
function cinemaTitleGen() {
  const p = S.p, m = p.cinema, used = new Set(m.films.map(f => f.n));
  for (let k = 0; k < 8; k++) {
    let t = pick(AT.cinema).replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{obj\}/g, () => pick(AW.obj)).replace(/\{qui\}/g, () => pick(AW.qui))
      .replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, '')).replace(/\{P\}/g, p.first).replace(/\{n\}/g, () => rnd(2, 9));
    t = t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ');
    if (!used.has(t)) return t;
  }
  return `Film sans titre ${m.films.length + 1}`;
}
function cinemaStartItem() {
  return { n: 'Te lancer dans le cinéma', d: 'Castings, tournages, box-office, tapis rouge et Palme d\'or', ic: 'film', c: '#f6c343', rt: '›', fn: () => run(cinemaStart, 'Cinéma') };
}
function cinemaStart() {
  const p = S.p, y = yearNow();
  if (y < 1895) return ['Le cinéma n\'existe pas encore à ton époque.', 'x'];
  if (p.cinema && !p.cinema.ret) return ['Tu as déjà une carrière au cinéma.', 'x'];
  if (p.art && p.art.d === 'cinema' && !p.art.ret) return ['Tu es déjà dans le cinéma (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_cinema) p.skills.art_cinema = clamp(rnd(5, 15));
  const tal = clamp(rnd(15, 85) + ((hid('charm') - 50) + (p.st.looks - 50)) / 12);
  p.cinema = { y0: y, tal, insp: 70, films: [], fr: [], bank: 0, prestige: 0, fans: 0, contract: null, pending: null, prizes: [], nid: 1, earned: 0, last: null, ret: 0 };
  fx({ happy: 6 });
  return [`Te voilà ${lc1(gt(['Acteur', 'Actrice']))}. ${pick(['Ta famille pense que c\'est une phase.', 'Ton père demande si c\'est un vrai métier.', 'Ta mère a déjà prévenu toute la famille que tu seras célèbre.', 'Tu t\'inscris dans un cours de théâtre miteux, par où tout commence.'])}`, 'big'];
}
function cinemaTierOpen(T, y) { return y >= T.from && (!T.seq || cinemaFranchiseReady()); }
function cinemaFranchiseReady() { const m = S.p.cinema; return m && m.fr.some(f => f.active); }
function cinemaAuditionMenu() {
  const p = S.p, m = p.cinema, y = yearNow();
  if (m.pending) return [{ n: 'Tu as déjà un rôle en main', d: 'Il faut d\'abord le tourner.', dis: 1, run: () => ['…', 'x'] }];
  if (lim('cin_aud', 3)) return [{ n: 'Assez de castings pour cette année', d: 'Les directeurs de casting commencent à te reconnaître, et pas en bien.', dis: 1, run: () => ['…', 'x'] }];
  const opts = CIN_TIERS.filter(T => cinemaTierOpen(T, y));
  return opts.map(T => ({ n: T.n, d: T.seq ? 'Suite d\'une franchise active' : `Dès ${T.from}`, ic: 'film', c: '#f6c343', run: () => cinemaAudition2(T.id) }));
}
function cinemaAudition2(tid) {
  const p = S.p, m = p.cinema, T = CIN_TIERS.find(x => x.id === tid);
  const diff = { indie: 20, genre: 35, streaming: 30, blockbuster: 55, franchise: 45, serietv: 25, serie: 40 }[tid];
  const score = clamp(cinemaSk() * .4 + m.tal * .3 + m.bank * .2 + m.prestige * .1 + rnd(-20, 20) + luck() * 10);
  if (score < diff) { fx({ happy: -3 }); return [pick(['« On vous rappellera. » On ne t\'a jamais rappelé.', 'Le rôle part à quelqu\'un de plus connu que toi.', 'Le réalisateur cherchait « autre chose ». Sans préciser quoi.']), 'b']; }
  m.pending = { budget: tid, y: yearNow() };
  return [`Tu décroches le rôle${T.seq ? ' dans la suite' : ''} ! Le tournage commence ${pick(['dans trois semaines', 'le mois prochain', 'dès que le financement est bouclé'])}.`, 'g'];
}
const CIN_ONSET = ['Le réalisateur refait la même scène vingt-trois fois.', 'Une tempête retarde le tournage de quatre jours.', 'Tu deviens ami·e avec ton partenaire de scène.', 'Le cascadeur se blesse, tout le monde retient son souffle.', 'Le budget dérape, la production panique.', 'Une improvisation dans une scène devient LA scène dont tout le monde parlera.'];
function cinemaShoot() {
  const p = S.p, m = p.cinema, y = yearNow();
  if (!m.pending) return ['Il te faut d\'abord décrocher un rôle (passe un casting).', 'x'];
  const T = CIN_TIERS.find(x => x.id === m.pending.budget);
  const sk = cinemaSk(), base = clamp(sk * .45 + m.tal * .3 + rnd(-18, 18) + luck() * 8);
  const bankS = clamp(base * .6 + m.bank * .25 + rnd(-15, 20) * T.bankW);
  const critS = clamp(base * .7 + m.prestige * .2 + rnd(-18, 18) * (2 - T.bankW));
  const gg = Math.max(1, Math.round(rnd(1, 3) * (1 - sk / 130)));
  p.skills.art_cinema = clamp(sk + gg);
  const f = { id: m.nid++, n: cinemaTitleGen(), y, role: T.n, budget: T.id, box: null, crit: critS, fest: null, pz: null };
  const era = CIN_ERA(y);
  let boxTxt;
  if (era === 'muet') { f.box = Math.round([5e4, 2e5, 1e6, 3e6, 2e6][Math.min(4, Math.round(bankS / 22))] * (1 + m.bank / 60)); boxTxt = `${fmtN(f.box)} entrées en salle.`; }
  else { const mult = T.id === 'streaming' || T.id === 'serie' ? 8e6 : 1; f.box = Math.round([3e5, 4e6, 4e7, 2e8, 3e8][Math.min(4, Math.round(bankS / 22))] * (T.pay / 2) * mult * cinemaPay() * (1 + m.bank / 70) / 1000) * 1000; boxTxt = T.id === 'streaming' || T.id === 'serie' ? `${fmtN(f.box)} heures vues le premier mois.` : T.id === 'serietv' ? `${fmtN(Math.max(300000, Math.round(f.box / 8)))} téléspectateurs en moyenne par épisode.` : `${fmt(f.box)} de recettes.`; }
  m.films.push(f); if (m.films.length > 60) m.films.splice(0, 1);
  m.bank = clamp(m.bank + (bankS - 50) / 10 * T.bankW); m.prestige = clamp(m.prestige + (critS - 50) / 12 * T.prestW);
  const gain = Math.round(CIN_BASE * cinemaPay() * T.pay * Math.pow((m.bank + m.prestige + 20) / 40, 1.9) / 10) * 10;
  fx({ money: gain, happy: bankS > 60 || critS > 60 ? 10 : -4 }); m.earned += gain; m.last = y; p.fame = clamp((p.fame || 0) + (bankS > 70 ? 5 : 2));
  m.fans = Math.round(m.fans + Math.max(0, bankS - 40) * Math.pow(10, m.bank / 30));
  const critTxt = critS >= 80 ? 'La critique est dithyrambique.' : critS >= 60 ? 'Bons retours de la critique.' : critS >= 40 ? 'Avis partagés.' : 'La critique est assassine.';
  const bankTxt = bankS >= 80 ? pick(['Carton absolu au box-office.', 'Le public se presse dans les salles.']) : bankS >= 55 ? 'Bonne performance en salle.' : bankS >= 35 ? 'Résultats discrets.' : 'Flop au box-office.';
  let seqTxt = '';
  if (bankS >= 70 && T.id !== 'franchise' && chance(.35) && !m.fr.some(fr0 => fr0.name === f.n)) { m.fr.push({ id: m.nid++, name: f.n, active: true }); seqTxt = ' Le studio annonce déjà une suite.'; }
  else if (T.id === 'franchise') { const fr0 = m.fr.find(x => x.active); if (fr0 && bankS < 40) { fr0.active = false; seqTxt = ' La franchise s\'arrête là.'; } }
  m.pending = null;
  if ((T.id === 'serie' || T.id === 'serietv') && bankS >= 55 && typeof queue === 'function') queue('r21_saison', { n: f.n });
  return [`« ${f.n} » : ${pick(CIN_ONSET)} ${bankTxt} ${boxTxt} ${critTxt}${seqTxt} Cachet : ${fmt(gain)}.`, bankS >= 70 || critS >= 70 ? 'big' : bankS < 35 && critS < 35 ? 'b' : 'g'];
}
function cinemaFestival() {
  const p = S.p, m = p.cinema, y = yearNow();
  if (lim('cin_fest', 1)) return ['Un festival par an, pas plus.', 'x'];
  const best = m.films.filter(f0 => f0.y >= y - 1 && !f0.fest).sort((a, b) => b.crit - a.crit)[0];
  if (!best) return ['Aucun film récent à présenter.', 'x'];
  if (best.crit < 45) return [`« ${best.n} » n\'a pas été retenu${y < 1939 ? ' au festival' : ' en sélection'}.`, 'x'];
  const fests = [{ n: 'Cannes', min: 1946, prize: 'Palme d\'or' }, { n: 'Venise', min: 1932, prize: 'Lion d\'or' }, { n: 'Sundance', min: 1985, prize: 'Grand Prix du jury' }].filter(F => y >= F.min);
  if (!fests.length) return ['Pas de festival de cette ampleur à ton époque.', 'x'];
  const F = pick(fests);
  best.fest = F.n; m.prestige = clamp(m.prestige + 4); p.fame = clamp((p.fame || 0) + 3);
  if (best.crit >= 72 && chance(.12 + (best.crit - 72) / 90)) {
    best.pz = F.prize; m.prizes.push(`${F.prize} ${y}`); m.prestige = clamp(m.prestige + 20); p.fame = clamp((p.fame || 0) + 15); fx({ happy: 20 });
    return [`« ${best.n} » remporte ${F.prize === 'Palme d\'or' || F.prize === 'Lion d\'or' ? 'la' : 'le'} ${F.prize} à ${F.n} ! Tu montes les marches, ovation debout.`, 'big'];
  }
  return [`« ${best.n} » est sélectionné à ${F.n}. ${pick(['Standing ovation, mais pas de prix.', 'Beau succès d\'estime.', 'Les photographes se battent pour un cliché de toi sur le tapis.'])}`, 'g'];
}
function cinemaContract() {
  const p = S.p, m = p.cinema, y = yearNow();
  if (lim('cin_ctr', 1)) return ['Ton agent a déjà fait le tour des studios cette année.', 'x'];
  if (m.contract) return [`Tu es déjà sous contrat avec ${m.contract.n}.`, 'x'];
  if (m.bank + m.prestige < 25) return ['Aucun studio ne te propose de contrat pour l\'instant (bankability + prestige : 25 requis).', 'x'];
  if (!chance(.25 + (m.bank + m.prestige) / 180)) return ['Les négociations n\'ont rien donné.', 'b'];
  const n = y < 1950 ? pick(['une major hollywoodienne', 'un grand studio']) : y < 2013 ? pick(['un studio de production', 'une major du cinéma']) : pick(['une plateforme de streaming', 'un studio indépendant']);
  m.contract = { n, sal: Math.round(CIN_BASE * 1.6 * cinemaPay() * Math.pow((m.bank + m.prestige + 10) / 40, 1.6) / 10) * 10, until: y + rnd(2, 5) };
  return [`Tu signes avec ${n} : ${fmt(m.contract.sal)} par an, pour ${m.contract.until - y} ans.`, 'big'];
}
function cinemaNetwork() {
  const p = S.p, m = p.cinema, y = yearNow();
  if (lim('cin_net', 1)) return ['Tu as déjà fait assez de mondanités cette année.', 'x'];
  m.bank = clamp(m.bank + rnd(0, 1)); m.prestige = clamp(m.prestige + rnd(0, 1));
  if (chance(.22)) { const P = pick(['un producteur influent', 'un directeur de casting', 'un critique respecté']); m.prestige = clamp(m.prestige + 3); return [`Tu te lies avec ${P}. Ça ouvre des portes.`, 'g']; }
  return [pick(['Une avant-première interminable, du champagne tiède, et des gens qui font semblant de te reconnaître.', 'Un dîner avec des producteurs qui parlent fort et écoutent peu.']), 'n'];
}
function cinemaBoheme() {
  const p = S.p, m = p.cinema, y = yearNow();
  if (lim('cin_strass', 1)) return ['Ton emploi du temps déborde déjà de mondanités.', 'x'];
  m.insp = clamp(m.insp + rnd(15, 30)); fx({ happy: rnd(4, 9), health: -rnd(2, 5) });
  if (chance(.4)) vBump('alcool', rnd(4, 9));
  return [pick(['Une soirée de gala qui finit à l\'aube, entre strass et paparazzis.', 'Une after-party dans une villa que tu ne reverras jamais.', 'Un tapis rouge, mille flashs, et une migraine carabinée le lendemain.']), 'n'];
}
function cinemaRetire() { const m = S.p.cinema; m.ret = 1; m.contract = null; m.pending = null; return [pick(['Tu annonces ta retraite des plateaux. « J\'ai envie d\'autre chose », dis-tu en interview.', 'Dernier tournage, dernière avant-première. Tu raccroches la caméra pour de bon, pour l\'instant.']), 'n']; }
function cinemaComeback() { const m = S.p.cinema; m.ret = 0; m.insp = 80; m.bank = clamp(m.bank * .7); m.prestige = clamp(m.prestige * .85); return ['Grand retour sur les écrans. La presse people s\'emballe.', 'big']; }
function cinemaActions() {
  const p = S.p, m = p.cinema, y = yearNow(), L = [];
  if (m.ret) return [{ n: 'Faire ton grand retour', d: 'Revenir sur les plateaux', ic: 'star', run: () => cinemaComeback() }];
  if (m.pending) { const T = CIN_TIERS.find(x => x.id === m.pending.budget); L.push({ n: 'Tourner le film', d: T.n, ic: 'film', run: () => cinemaShoot() }); }
  else L.push({ n: 'Passer un casting', d: `Bankability ${Math.round(m.bank)} · Prestige ${Math.round(m.prestige)}`, ic: 'film', menu: () => cinemaAuditionMenu() });
  L.push({ n: 'Présenter en festival', d: 'Cannes, Venise, Sundance…', ic: 'star', run: () => cinemaFestival() });
  L.push({ n: 'Signer avec un studio', d: m.contract ? `Sous contrat : ${m.contract.n}` : 'Un salaire garanti', ic: 'briefcase', run: () => cinemaContract() });
  L.push({ n: 'Réseauter à Hollywood', d: 'Avant-premières, dîners, plateaux', ic: 'users', run: () => cinemaNetwork() });
  L.push({ n: 'Vivre la vie de strass', d: 'Inspiration en hausse, santé en baisse', ic: 'glass', run: () => cinemaBoheme() });
  L.push({ n: 'Voir ta filmographie', d: `${m.films.length} film(s)${m.prizes.length ? ` · ${m.prizes.length} prix` : ''}`, ic: 'book', menu: () => cinemaFilmoMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => cinemaRetire() });
  return L;
}
function cinemaFilmoMenu() {
  const m = S.p.cinema;
  const items = m.films.slice().reverse().slice(0, 25).map(f => ({ n: `🎬 « ${f.n} »`, d: `${yearLabel(f.y, 0)} · ${f.role}${f.fest ? ` · ${f.fest}` : ''}${f.pz ? ` · ${f.pz}` : ''}`, dis: 1, ic: f.crit >= 70 ? 'star' : 'film', run: () => ['…', 'x'] }));
  return items.length ? items : [{ n: 'Aucun film pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
/* ---------- Prix ---------- */
const CIN_PRIZES = [
  { n: 'César', from: 1976, cc: ['FR'], need: 35, p: .16 }, { n: 'Oscar', from: 1929, need: 55, p: .07 }
];
function cinemaPrizes() {
  const p = S.p, m = p.cinema, y = yearNow();
  const best = m.films.filter(f0 => f0.y >= y - 1 && f0.crit >= 65 && !f0.pz)[0]; if (!best) return;
  for (const P of CIN_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || m.prestige < P.need || !chance(P.p * (1 + (m.prestige - P.need) / 40))) continue;
    best.pz = P.n; m.prizes.push(`${P.n} ${y}`); m.prestige = clamp(m.prestige + 8); p.fame = clamp((p.fame || 0) + 8); fx({ happy: 18 });
    say(`${P.n} pour « ${best.n} » ! ${pick(['Tu montes sur scène, la gorge serrée.', 'Ton discours dépasse le temps imparti, la musique te coupe.', 'Standing ovation dans toute la salle.'])}`, 'big', 'Cinéma');
    break;
  }
}
function cinemaYear() {
  const p = S.p, m = p.cinema; if (!m || S.dead) return;
  const y = yearNow();
  let inc = 0;
  if (m.contract) { inc += m.contract.sal; if (y >= m.contract.until) { const ok = m.films.slice(-3).some(f0 => f0.crit >= 55 || (f0.box || 0) > 0 && m.bank >= 40); if (ok && chance(.55)) { m.contract.until = y + rnd(2, 5); m.contract.sal = Math.round(m.contract.sal * (1.1 + R() * .3)); say(`${cap1(m.contract.n)} renouvelle ton contrat : ${fmt(m.contract.sal)} par an.`, 'g', 'Cinéma'); } else { say(`${cap1(m.contract.n)} ne renouvelle pas ton contrat.`, 'b', 'Cinéma'); m.contract = null; } } }
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; say(`Ton contrat de studio te rapporte ${fmt(inc)} cette année.`, 'g', 'Cinéma'); }
  if (m.ret) { m.fans = Math.round(m.fans * .9); return; }
  m.insp = clamp(m.insp + rnd(8, 18));
  if (m.last == null || y - m.last >= 2) { m.bank = clamp(m.bank - rnd(1, 3)); m.prestige = clamp(m.prestige - rnd(0, 2)); }
  if (p.age < 25) p.skills.art_cinema = clamp(cinemaSk() + rnd(0, 2));
  m.fans = Math.round(m.fans * (y - (m.last || y) >= 3 ? .92 : .99));
  cinemaPrizes();
  cinemaHistory();
  if (chance(.26)) { const L0 = ['cin_critique', 'cin_rival'].concat(m.bank >= 25 ? ['cin_cascade'] : [], y >= 1920 && m.bank >= 20 ? ['cin_hollywood'] : [], y >= 2015 && (m.bank + m.prestige) >= 20 ? ['cin_reseaux'] : []); queue(pick(L0)); }
}
function cinemaHistory() {
  const p = S.p, m = p.cinema, y = yearNow(), fr = p.country === 'FR', f = p.flags;
  const once = (k, cond, fn) => { if (cond && !f[k]) { f[k] = 1; fn(); } };
  once('ch_parlant', y === 1927, () => { if (chance(.3)) { m.bank = clamp(m.bank - 15); say('Le cinéma parlant arrive. Ta voix ne passe pas à l\'écran : les studios te boudent un temps.', 'b', 'Cinéma'); } else say('Le cinéma parlant révolutionne tout. Tu t\'adaptes, d\'autres non.', 'n', 'Cinéma'); });
  once('ch_occup', fr && y >= 1941 && y <= 1942 && (m.bank + m.prestige) >= 25, () => queue('cin_occupation'));
  once('ch_netflix', y >= 2013 && y <= 2015, () => { m.fans = Math.round(m.fans * 1.2); say('Le streaming change la donne : certains films sortent directement sur plateforme, sans salle.', 'n', 'Cinéma'); });
  once('ch_covid', y === 2020, () => { fx({ money: -Math.round(CIN_BASE * cinemaPay()) }); say('Les salles ferment, les tournages s\'arrêtent, ta sortie en salle est repoussée d\'un an.', 'b', 'Cinéma'); });
}
ev({ id: 'cin_critique', title: 'Critique assassine', keep: 1,
  t: s => { const f0 = s.p.cinema.films[s.p.cinema.films.length - 1]; return `Un critique démolit ${f0 ? `« ${f0.n} »` : 'ton dernier film'} : « ${pick(['Interprétation en bois', 'Un ratage complet', 'À éviter absolument', 'Beaucoup de bruit pour rien'])}. »`; },
  c: [
    ['Répondre en interview', s => { if (chance(.5)) { s.p.cinema.prestige = clamp(s.p.cinema.prestige + 2); return ['Ta répartie fait le tour des réseaux. Le critique se fait discret.', 'g']; } s.p.cinema.prestige = clamp(s.p.cinema.prestige - 2); return ['Ta réponse sonne aigrie. Le critique en remet une couche.', 'b']; }],
    ['Ignorer et passer le prochain casting', () => ['Tu tournes la page. Au suivant.', 'n']]
  ] });
ev({ id: 'cin_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const x = npc(null, 20, 55); c.n = `${x.first} ${x.last}`; } return `${c.n} décroche systématiquement les rôles pour lesquels tu auditionnes. La presse adore comparer vos carrières.`; },
  c: [
    ['Nourrir la rivalité publiquement', s => { s.p.cinema.bank = clamp(s.p.cinema.bank + 3); s.p.fame = clamp((s.p.fame || 0) + 2); return ['Vos piques dans la presse people font vendre des magazines. Vous détestez ça, et ça marche.', 'g']; }],
    ['Lui proposer de partager l\'affiche', s => { if (chance(.5)) { s.p.cinema.bank = clamp(s.p.cinema.bank + 5); s.p.cinema.prestige = clamp(s.p.cinema.prestige + 3); return ['Le duo fonctionne à l\'écran. Un joli coup pour vos deux carrières.', 'g']; } return ['Le tournage est tendu du début à la fin. Plus jamais ça.', 'b']; }]
  ] });
ev({ id: 'cin_cascade', title: 'Cascade ratée', keep: 1,
  t: () => 'Sur le tournage, une cascade part mal. Tu t\'en sors, mais la production est sous le choc.',
  c: [
    ['Insister pour la refaire toi-même', s => { if (chance(.6)) { s.p.cinema.bank = clamp(s.p.cinema.bank + 4); fx({ happy: 8 }); return ['Tu la refais, impeccable cette fois. L\'équipe t\'acclame.', 'g']; } fx({ health: -12, happy: -8 }); return ['Deuxième tentative, et c\'est pire : quelques semaines de repos obligatoires.', 'b']; }],
    ['Laisser un cascadeur professionnel s\'en charger', () => { fx({ happy: -2 }); return ['Plus sage. Un peu moins impressionnant à l\'écran, mais tu rentres entier·ère.', 'n']; }]
  ] });
ev({ id: 'cin_hollywood', title: 'Hollywood t\'appelle', keep: 1,
  t: () => 'Un studio américain propose de t\'intégrer à un gros projet, loin de chez toi.',
  c: [
    ['Foncer à Hollywood', s => { s.p.cinema.bank = clamp(s.p.cinema.bank + 12); const g0 = Math.round(CIN_BASE * 2.5 * cinemaPay()); fx({ money: g0, happy: 5 }); return [`Tu pars tourner aux États-Unis. ${fmt(g0)}, et une visibilité mondiale.`, 'big']; }],
    ['Rester au pays', s => { s.p.cinema.prestige = clamp(s.p.cinema.prestige + 3); return ['Tu préfères construire ta carrière chez toi, loin des paillettes américaines.', 'n']; }]
  ] });
ev({ id: 'cin_reseaux', title: 'Les réseaux s\'emparent de toi', keep: 1,
  t: () => pick(['Une scène de ton dernier film devient un mème. Tout le monde la reprend.', 'Une interview maladroite de toi devient virale pour de mauvaises raisons.']),
  c: [
    ['Surfer sur le buzz', s => { s.p.cinema.fans = Math.round(s.p.cinema.fans * 1.4); s.p.cinema.bank = clamp(s.p.cinema.bank + 3); return ['Tu joues le jeu des réseaux. Nouvelle audience, nouveaux fans.', 'g']; }],
    ['Laisser passer', () => ['Tu laisses le buzz vivre sa vie, sans toi.', 'n']]
  ] });
ev({ id: 'cin_occupation', title: 'Le cinéma sous l\'Occupation', keep: 1,
  t: () => 'La Continental, société de production allemande, te propose un rôle dans un film de prestige. Refuser peut te coûter ta carrière.',
  c: [
    ['Refuser', s => { s.p.cinema.resist = 1; fx({ happy: -4 }); s.p.cinema.bank = clamp(s.p.cinema.bank - 3); return ['Tu refuses. On te propose moins de rôles. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter le rôle', s => { s.p.cinema.collab = 1; const m0 = Math.round(CIN_BASE * 2 * cinemaPay()); fx({ money: m0 }); return [`Tu tournes pour la Continental (${fmt(m0)}). Les photos des mondanités avec les officiers allemands circulent.`, 'b']; }],
    ['Accepter, mais aider la Résistance en secret', s => { s.p.cinema.resist = 1; s.p.flags.resistant = 1; if (chance(.15)) return arrest(rnd(1, 3), 'La Gestapo découvre des documents cachés dans ta loge.'); return ['Tu tournes le jour, tu caches des messages dans ta loge la nuit.', 'g']; }]
  ] });
function cinemaLiberation() { const p = S.p, m = p.cinema; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.ch_lib) return; p.flags.ch_lib = 1; if (m.collab) { m.bank = clamp(m.bank - 30); fx({ happy: -15 }); say('À la Libération, ton rôle pour la Continental te rattrape : interdiction de tourner pendant un an.', 'b', 'Cinéma'); } else if (m.resist) { m.bank = clamp(m.bank + 8); m.prestige = clamp(m.prestige + 8); say('On salue ton attitude pendant l\'Occupation. Les rôles affluent.', 'g', 'Cinéma'); } }
/* ---------- Héritage ---------- */
function cinemaLegacy(old) {
  const m = old.cinema; if (!m || !m.films.length) return;
  const classics = m.films.filter(f0 => f0.crit >= 78), unk = m.prestige < 40 && classics.length;
  const v = Math.round(m.films.reduce((t0, f0) => t0 + Math.pow(f0.crit / 50, 2.5) * (1 + (f0.box || 0) / 5e7), 0) * CIN_BASE * .4 * polPay() * (unk ? 3 : 1) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(unk ? `Après la mort de ${old.first} ${old.last}, ses films sont redécouverts : culte tardif, rétrospectives, hommages. ${fmt(v)} pour la famille.` : `Les films de ${old.first} ${old.last} continuent de rapporter en rediffusion et en droits : ${fmt(v)} pour la famille.`, 'big', 'Cinéma');
}
/* ---------- Interface ---------- */
function cinemaSection() {
  const p = S.p, m = p.cinema, y = yearNow();
  let h = kv('Statut', esc(cap1(m.ret ? `${lc1(gt(['Acteur', 'Actrice']))} retraité${p.gender === 'F' ? 'e' : ''}` : lc1(gt(['Acteur', 'Actrice'])))));
  h += barKV(`Bankability (${Math.round(m.bank)})`, m.bank, '--good') + barKV(`Prestige (${Math.round(m.prestige)})`, m.prestige, '--warn');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Filmographie', `${m.films.length} film${m.films.length > 1 ? 's' : ''}`);
  if (m.fr.some(fr0 => fr0.active)) h += kv('Franchise active', esc(m.fr.filter(fr0 => fr0.active).map(fr0 => fr0.name).join(', ')));
  if (m.contract) h += kv('Contrat', `${esc(m.contract.n)} · <span class="num">${fmt(m.contract.sal)}</span>/an`);
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce au cinéma', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière cinéma', html: `<div class="card kv">${h}</div>`, items: mapActs(cinemaActions(), 'Cinéma', 'film', '#f6c343') };
}
