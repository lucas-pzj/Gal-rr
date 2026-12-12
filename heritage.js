/* ===== GALÈRE v5.51 — le vrai héritage : l'enfant reprend la carrière du parent (automatiquement),
   hérite des vrais biens et des animaux, porte le nom (piston, casier, rivaux), et la succession
   suit un testament et les droits de succession de l'époque. ===== */

/* ---------- Testament ---------- */
const reserveLaw = () => S.p.country === 'FR' && yearNow() >= 1804;
const quotite = k => k <= 1 ? .5 : k === 2 ? 1 / 3 : .25;
function willShare(will, heir, kids) {
  const k = kids.length || 1;
  if (!will || will.mode === 'eq' || k === 1 && will.mode !== 'charity') return 1 / k;
  const R = reserveLaw(), q = quotite(k);
  if (will.mode === 'charity') return R ? (1 - q) / k : .4 / k;
  if (will.mode === 'fav') { const fav = will.id === heir.id; return R ? (1 - q) / k + (fav ? q : 0) : fav ? .7 : .3 / Math.max(1, k - 1); }
  if (will.mode === 'dis') {
    if (will.id === heir.id) return R ? (1 - q) / k : 0;
    const dShare = R ? (1 - q) / k : 0; return (1 - dShare) / Math.max(1, k - 1);
  }
  return 1 / k;
}
function successionTax(v) {
  const y = yearNow(), c = S.p.country;
  if (v <= 0) return 0;
  if (c === 'FR') {
    if (y < 1901) return Math.round(v * .01);
    if (y < 1959) return Math.round(Math.max(0, v - 20000) * .1);
    const t = Math.max(0, v - 100000); return Math.round(Math.min(t, 500000) * .2 + Math.max(0, t - 500000) * .4);
  }
  if (c === 'GB' && y >= 1894) return Math.round(Math.max(0, v - 325000) * .4);
  if (c === 'US' && y >= 1916) return Math.round(Math.max(0, v - 5000000) * .4);
  if (y >= 1900) return Math.round(Math.max(0, v - 100000) * .1);
  return 0;
}
function willMenu() {
  const p = S.p, kids = rels('kid').filter(r => r.alive), w = p.will;
  const R = reserveLaw(), L = [];
  L.push({ n: 'Partage égal', d: 'Tous tes enfants reçoivent la même part', run: () => { p.will = { mode: 'eq' }; return ['Ton testament est simple : parts égales. Le notaire t\'a félicité·e pour ta sagesse. Il était un peu déçu, ça rapporte moins de disputes.', 'g']; } });
  kids.forEach(k => {
    L.push({ n: `Avantager ${k.first}`, d: R ? 'La loi protège la part des autres (réserve héréditaire)' : 'La plus grosse part pour lui ou elle', run: () => { p.will = { mode: 'fav', id: k.id }; kids.filter(x => x !== k).forEach(x => x.rel = clamp(x.rel - rnd(5, 15))); k.rel = clamp(k.rel + 10); return [`Tu avantages ${k.first} dans ton testament.${R ? ' Le notaire te rappelle que les autres garderont leur réserve héréditaire.' : ''} Les autres l'apprendront. Ils l'apprennent toujours.`, 'n']; } });
    L.push({ n: `Déshériter ${k.first}`, danger: 1, d: R ? 'Impossible en entier : la réserve héréditaire' : 'Rayé·e du testament', run: () => { p.will = { mode: 'dis', id: k.id }; k.rel = clamp(k.rel - 25); return [R ? `Tu veux déshériter ${k.first}. Le notaire soupire : en France, un enfant garde sa réserve héréditaire. Tu peux seulement réduire sa part au minimum.` : `${k.first} est rayé·e du testament. Le notaire ne dit rien, mais il prend des notes.`, 'n']; } });
  });
  L.push({ n: 'Tout léguer à une association', d: 'Pour la protection des pigeons, par exemple', run: () => { p.will = { mode: 'charity' }; kids.forEach(x => x.rel = clamp(x.rel - 10)); return [R ? 'Tu lègues tout ce que la loi permet à l\'Association de protection des pigeons. Tes enfants gardent leur réserve, et une rancune tenace.' : 'Tu lègues l\'essentiel à l\'Association de protection des pigeons. Tes enfants ont appris la nouvelle par le facteur.', 'n']; } });
  return L;
}
ACTIVITIES.push({ id: 'testament', cat: 'papiers', ic: 'book', from: -500, n: 'Rédiger ton testament', d: 'Choisir qui hérite de quoi', w: 'free',
  ok: p => p.age >= 18 && rels('kid').some(r => r.alive), why: () => 'Il te faut au moins un enfant',
  menu: () => willMenu() });

/* ---------- Ce qui se transmet ---------- */
function legacyCapture(old) {
  const L = { first: old.first, gender: old.gender, gen: old.gen || 1 };
  if (old.job && !old.job.paused && old.job.id !== 'ceo' && !(old.job.id || '').startsWith('reconv_')) { const d = jobDef(old.job.id, 'job'); if (d) L.job = { id: d.id, lvl: old.job.lvl || 0, title: old.job.title, cat: d.cat }; }
  if (old.pol && (old.pol.off || old.pol.party)) L.pol = { party: old.pol.party, partyN: old.pol.partyN, bloc: old.pol.bloc, pop: old.pol.pop || 0, off: old.pol.off ? old.pol.off.id : null };
  if (old.gang && old.gang.rank >= 1) L.gang = Object.assign({}, old.gang);
  if (old.deal && old.deal.lvl >= 1) L.deal = Object.assign({}, old.deal);
  if (old.ill) L.ill = Object.assign({}, old.ill);
  if (old.sport && ['pro', 'ret'].includes(old.sport.stage)) L.sport = { id: old.sport.id };
  L.record = old.record || 0; L.crimRep = old.crim ? old.crim.rep || 0 : 0; L.fame = old.fame || 0;
  L.foes = (old.rels || []).filter(r => r.alive && r.foe && !['parent', 'kid', 'sib', 'spouse', 'lover', 'gp'].includes(r.type)).map(r => r.first).slice(0, 3);
  return L;
}
function legacyTake() {
  const p = S.p, L = p.legacy; if (!L || L.done) return;
  const who = `${L.gender === 'F' ? 'ta mère' : 'ton père'}`, out = [];
  /* le sport */
  if (L.sport && !L.sportDone && SP[L.sport.id] && p.age >= 6) {
    L.sportDone = 1; ensurePot(L.sport.id); p.pot[L.sport.id] = clamp(p.pot[L.sport.id] + 15, 15, 100);
    if (!p.sport && p.age <= 30) { newSport(L.sport.id); out.push(`${L.gender === 'F' ? 'Ta mère' : 'Ton père'} t'a mis${p.gender === 'F' ? 'e' : ''} au sport familial dès le berceau. Les recruteurs connaissent déjà ton nom.`); }
    else out.push(`Les recruteurs connaissent ton nom : on attend de toi que tu sois aussi doué${p.gender === 'F' ? 'e' : ''} que ${who}.`);
  }
  /* le métier */
  if (L.job && !L.jobDone && !p.prison) {
    const d = jobDef(L.job.id, 'job');
    const old = p.job && p.job.id !== L.job.id ? jobDef(p.job.id, 'job') : null;
    if (d && avail(d) && p.age >= Math.max(d.age || 16, minWorkAge()) && (!p.job || old && (old.s || 0) < d.s)) {
      const ok = jobOk(d), noDeg = !ok && (d.spec ? p.degree !== d.spec : EDU_RANK[p.degree] < (d.deg || 0));
      if (ok) {
        L.jobDone = 1; p.job = null; startJob(d); const lvl = Math.max(0, Math.min((d.ladder ? d.ladder.length - 1 : 0), L.job.lvl - 1));
        if (d.ladder && lvl > 0) { const Lr = d.ladder[lvl]; p.job.lvl = lvl; p.job.title = gt(Lr.t); p.job.salary = Math.round(d.s * Lr.x * C().sal / 100) * 100; }
        p.job.perf = 60; out.push(`Tu reprends la place de ${who} : te voilà ${p.job.title.toLowerCase()}. Les clients t'appellent par son prénom pendant six mois.`);
      } else if (!noDeg || p.age >= 25) {
        L.jobDone = 1; const m = Math.round(d.s * C().sal * 1.5); fx({ money: m }); p.flags.pistonCat = d.cat;
        out.push(`La place de ${who} te revenait, mais tu n'as pas le niveau requis pour l'occuper. La famille revend tout (clientèle, parts, matériel) pour ${fmt(m)}. Il te reste un carnet d'adresses en or.`);
      }
    }
  }
  /* la politique */
  if (L.pol && !L.polDone && p.age >= 18) {
    L.polDone = 1; const pol = POL();
    if (L.pol.party && !pol.party) { pol.party = L.pol.party; pol.partyN = L.pol.partyN; pol.bloc = L.pol.bloc; }
    pol.pop = Math.max(pol.pop || 0, Math.round(L.pol.pop * .5));
    const o = L.pol.off && OFF_ALL()[L.pol.off];
    if (o && (o.exec === 'loc' || o.lvl <= 2) && !pol.off) { try { takeOffice(L.pol.off); out.push(`Le conseil te désigne pour succéder à ${who} : te voilà ${offName(L.pol.off).toLowerCase()}. Une vraie dynastie locale.`); } catch (e) { out.push(`Le parti de ${who} t'accueille à bras ouverts. Le nom fait la moitié du travail.`); } }
    else out.push(`Le parti de ${who} t'accueille à bras ouverts. Le nom fait la moitié de la campagne.`);
  }
  /* le milieu */
  if (L.gang && !L.gangDone && p.age >= 16 && !p.gang) {
    L.gangDone = 1; p.gang = Object.assign({}, L.gang, { rank: Math.max(0, L.gang.rank - 1), loyal: Math.max(40, (L.gang.loyal || 60) - 10), y: yearNow() });
    out.push(`${L.gang.name} t'attendait. Tu reprends la place de ${who} dans la bande. Les anciens te jaugent, les jeunes t'obéissent.`);
  }
  if (L.deal && !L.dealDone && p.age >= 15 && !p.deal) {
    L.dealDone = 1; p.deal = Object.assign({}, L.deal, { lvl: Math.max(0, L.deal.lvl - 1), debt: 0, debtY: 0, y: yearNow() });
    out.push(`Le réseau de ${who} te revient : les fournisseurs, les points de vente, et les dettes qu'on préfère oublier.`);
  }
  if (L.ill && !L.illDone && ILL[L.ill.k] && avail(ILL[L.ill.k]) && p.age >= ILL[L.ill.k].age && !p.ill) {
    L.illDone = 1; const C0 = ILL[L.ill.k]; p.ill = { k: L.ill.k, rep: Math.round((L.ill.rep || 10) * .7), n: 0, y: yearNow(), rank: 0 }; p.ill.rank = illRank(p.ill);
    out.push(`On vient te chercher : « ${L.gender === 'F' ? 'Ta mère' : 'Ton père'} était ${C0.n.toLowerCase()}. À ton tour. » Te voilà ${C0.ranks[p.ill.rank].toLowerCase()}.`);
  }
  const jd = jobDef(L.job ? L.job.id : '', 'job'), illC = L.ill && ILL[L.ill.k];
  if (L.job && !L.jobDone && (!jd || (jd.to && yearNow() > jd.to) || p.age >= 40)) L.jobDone = 1;
  if (L.ill && !L.illDone && (!illC || (illC.to && yearNow() > illC.to) || p.age >= 50)) L.illDone = 1;
  if (L.gang && !L.gangDone && (p.gang || p.age >= 40)) L.gangDone = 1;
  if (L.deal && !L.dealDone && (p.deal || p.age >= 40)) L.dealDone = 1;
  if ((L.sportDone || !L.sport) && (L.jobDone || !L.job) && (L.polDone || !L.pol) && (L.gangDone || !L.gang) && (L.dealDone || !L.deal) && (L.illDone || !L.ill)) L.done = 1;
  out.forEach(t => say(t, 'big', 'Héritage'));
}

/* ---------- La continuation avec un enfant ---------- */
continueAs = (orig => (kid, god) => {
  const old = S.p, kids = old.rels.filter(r => r.type === 'kid' && r.alive), k = kids.length || 1;
  const share = willShare(old.will, kid, kids), keepAssets = share >= 1 / k - 1e-6;
  const assets = keepAssets ? old.assets.slice() : [];
  const assetVal = assets.reduce((t, a) => t + a.value - (a.loan || 0), 0);
  if (keepAssets) old.assets = [];
  const pets = old.rels.filter(r => r.type === 'pet' && r.alive);
  const L = legacyCapture(old);
  const res = orig(kid, god);
  const p = S.p;
  /* testament : la part de l'enfant joué */
  const before = p.money; p.money = Math.max(0, Math.round(p.money * share * k));
  if (Math.abs(share * k - 1) > .01) say(`Après le testament, ta part réelle de l'argent est de ${fmt(p.money)}.`, share * k > 1 ? 'g' : 'b', 'Héritage');
  /* les vrais biens */
  if (assets.length) {
    assets.forEach(a => { a.main = false; a.rented = a.rented || false; p.assets.push(a); });
    const home = assets.find(a => a.k === 'home');
    if (home && p.age >= 16) { home.main = true; p.home = 'own'; }
    const names = assets.slice(0, 4).map(a => a.n).join(', ');
    say(`Tu hérites des biens de ${L.gender === 'F' ? 'ta mère' : 'ton père'} : ${names}${assets.length > 4 ? ` et ${assets.length - 4} autre${assets.length > 5 ? 's' : ''}` : ''}.${assets.some(a => a.loan) ? ' Avec les crédits qui vont avec.' : ''}`, 'g', 'Héritage');
  }
  pets.forEach(pt => { pt.rel = Math.max(40, (pt.rel || 60) - 10); p.rels.push(pt); });
  if (pets.length) say(pets.length > 1 ? `${pets.map(x => x.first).join(', ')} viennent vivre avec toi. Ils te regardent comme si c'était ta faute.` : `${pets[0].first} vient vivre avec toi. Il te regarde comme si c'était ta faute.`, 'n', 'Héritage');
  /* droits de succession */
  const tax = Math.min(p.money, successionTax(p.money + assetVal));
  if (tax > 0) { p.money -= tax; say(`Droits de succession : ${fmt(tax)} pour l'État. Le fisc a présenté ses condoléances, puis sa facture.`, 'b', 'Héritage'); }
  /* le testament et la fratrie */
  const w = old.will;
  if (w && w.mode !== 'eq' && kids.length > 1) {
    if (w.mode === 'fav' && w.id === kid.id) say('Le testament t\'avantage. Tes frères et sœurs l\'ont appris chez le notaire. Le repas qui a suivi était très silencieux.', 'n', 'Héritage');
    else if (w.mode === 'dis' && w.id === kid.id) say(reserveLaw() ? 'Le testament t\'a réduit·e au minimum légal. Heureusement que la loi existe, parce que tes parents, eux, ne t\'aimaient pas assez.' : 'Le testament t\'a déshérité·e. Le notaire t\'a tendu un mouchoir et une facture.', 'b', 'Héritage');
    else if (w.mode === 'charity') say('Une grosse part de l\'héritage part à l\'Association de protection des pigeons. Les pigeons de la place ont l\'air reconnaissants.', 'n', 'Héritage');
    p.rels.filter(r => r.type === 'sib' && r.alive).forEach(s => { s.rel = clamp(s.rel - rnd(10, 30)); });
    if (chance(.6)) queue('heritage_war', { w: w.mode, me: w.id === kid.id });
  } else if (kids.length > 1 && before + assetVal > 200000 && chance(.3)) queue('heritage_war', { w: 'eq', me: false });
  /* le nom et la réputation */
  p.legacy = L;
  if (L.record >= 2 || L.crimRep >= 40 || L.gang || L.ill) { const c = crimState(); c.heat = clamp((c.heat || 0) + 10); c.rep = clamp((c.rep || 0) + Math.round(Math.max(L.crimRep, 30) * .4)); p.flags.crimName = 1; }
  if (L.job) p.flags.pistonCat = L.job.cat;
  if (L.foes.length) queue('legacy_foe', { who: pick(L.foes), g: L.gender });
  /* la carrière, reprise automatiquement (maintenant ou quand l'âge le permettra) */
  legacyTake();
  if (!L.done) { const nexts = []; if (L.job && !L.jobDone) nexts.push('le métier'); if (L.gang && !L.gangDone) nexts.push('la bande'); if (L.deal && !L.dealDone) nexts.push('le réseau'); if (L.ill && !L.illDone) nexts.push('le « métier »'); if (L.pol && !L.polDone) nexts.push('la politique');
    if (nexts.length) say(`Quand tu seras en âge, tu reprendras ${nexts.join(', ')} de ${L.gender === 'F' ? 'ta mère' : 'ton père'}. La famille y compte.`, 'n', 'Héritage'); }
  save(); return res;
})(continueAs);

/* la reprise se déclenche dès que l'âge le permet */
crimeYear = (orig => () => { orig(); const p = S.p; if (p.legacy && !p.legacy.done) legacyTake(); })(crimeYear);

/* le piston : le nom ouvre les portes du même secteur */
hireChance = (orig => j => { const p = S.p, b = orig(j); return p.flags && p.flags.pistonCat && j && j.cat === p.flags.pistonCat ? Math.min(.98, b + .2) : b; })(hireChance);

/* ---------- Événements liés au nom ---------- */
ev({ id: 'heritage_war', title: 'La guerre de l\'héritage', keep: true,
  t: (s, c) => c.w === 'eq' ? 'Parts égales sur le papier, mais personne n\'est d\'accord sur qui garde la maison de famille et l\'argenterie. Ta fratrie s\'écharpe par avocats interposés.'
    : c.me ? 'Tes frères et sœurs contestent le testament qui t\'avantage. Ils parlent d\'« abus de faiblesse » et ont pris un avocat.' : 'Tu trouves le testament injuste. Tu pourrais le contester devant le tribunal.',
  c: [
    ['Aller au tribunal', (s, c) => { const m = Math.round(8000 * crimeScale()); fx({ money: -m }); s.p.rels.filter(r => r.type === 'sib').forEach(r => r.rel = clamp(r.rel - 20)); if (chance(.5)) { const g = Math.round(rnd(10000, 60000) * crimeScale()); fx({ money: g }); return [`Quatre ans de procédure, ${fmt(m)} d'avocats, et le juge te donne raison : ${fmt(g)} de plus. Ta fratrie ne te parle plus.`, 'g']; } return [`Quatre ans de procédure, ${fmt(m)} d'avocats, et tu perds. Le seul gagnant, c'est l'avocat.`, 'b']; }],
    ['Trouver un arrangement', s => { s.p.rels.filter(r => r.type === 'sib').forEach(r => r.rel = clamp(r.rel + 10)); return ['Un déjeuner, beaucoup de vin, et un partage à l\'amiable. Personne n\'est content, donc c\'est équitable.', 'g']; }],
    ['Laisser tomber', s => { fx({ happy: -4 }); return ['Tu laisses tomber. Tu gardes ta dignité et une rancune pour les fêtes de famille.', 'n']; }]
  ] });
ev({ id: 'legacy_foe', title: 'Un vieux compte à régler', keep: true,
  t: (s, c) => `${c.who}, un vieil ennemi de ${c.g === 'F' ? 'ta mère' : 'ton père'}, s'est présenté à l'enterrement. « Ses dettes envers moi sont maintenant les tiennes », dit-il en souriant.`,
  c: [
    ['Payer pour avoir la paix', s => { const m = Math.round(rnd(2000, 10000) * crimeScale()); fx({ money: -m }); return [`Tu as payé ${fmt(m)}. Il a déchiré la reconnaissance de dette devant toi. Il en avait une photocopie.`, 'n']; }],
    ['L\'envoyer promener', s => { if (chance(.5)) return ['Il a ri, puis il est parti. Tu ne l\'as plus jamais revu. Tu vérifies quand même tes freins.', 'g']; fx({ happy: -6 }); return ['Il a ruiné ta réputation dans tout le quartier. Le nom de ta famille ne vaut plus grand-chose ici.', 'b']; }],
    ['Lui proposer d\'enterrer la hache de guerre', s => chance(.5) ? ['Il a accepté un verre. Il t\'a raconté des souvenirs de ton parent que tu ne connaissais pas. Bizarre, mais touchant.', 'g'] : ['Il a refusé. « Les dettes ne meurent pas avec les gens. »', 'n']]
  ] });
ev({ id: 'legacy_name', a: [8, 40], w: 2, title: 'Le poids du nom', if: s => !!s.p.legacy && s.p.legacy.gen >= 1,
  t: s => { const L = s.p.legacy; return S.p.flags.crimName ? `Un policier lit ton nom et lève un sourcil. « ${S.p.last}… de la famille de ${L.first} ${S.p.last} ? On a un dossier épais comme ça sur ta famille. »` : `Partout où tu vas, on te parle de ${L.first}. « Tu lui ressembles tellement. Tu feras aussi bien ? »`; },
  c: [
    ['Assumer fièrement', s => { fx({ happy: 4 }); if (S.p.flags.crimName) { crimState().heat = clamp(crimState().heat + 5); return ['« Oui, et alors ? » Le policier note ton nom dans un carnet. Le milieu, lui, apprécie.', 'n']; } return ['Tu réponds que tu feras mieux. Tout le monde rit. Toi, tu es sérieux·se.', 'g']; }],
    ['Te faire un prénom', s => { fx({ smarts: 1 }); return ['Tu réponds que tu n\'es pas ton parent. C\'est la première fois que tu le dis à voix haute. Ça fait du bien.', 'g']; }]
  ] });
