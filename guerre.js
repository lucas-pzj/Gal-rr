/* ===== GALÈRE v4.0 — les guerres (2/3) : la guerre à hauteur d'homme ===== */
/* p.mil = { n, war, pend (ordre reçu, choix pas encore fait), m (mois restants : service, levée, contrat), legion, g }
   g = { arm, rk, mor, glo, bat: [{ n, y, r }], wnd, med: [], pos: front|arriere|hosp|pow|perm, hosp, perm, tr, ace, side, done: {}, end, emb, until }
   p.vet = { wars: [{ id, n, y0, y1, rk, med, bat, wnd, res }], tr, gc, amp, ace, gen, top, med: [] } : ce qui reste après la guerre */
const ym = () => S.date.y * 12 + S.date.m;
const YM = a => a[0] * 12 + a[1];
const warOn = (W, t = ym()) => !!W && t >= YM(W.from) && t <= YM(W.to);
const wGet = id => WDX[id] || (S && S.dw && S.dw[id]) || null;
const ccOK = (W, cc) => W.cc === 'ALL' || W.cc === cc;
function warsNow(cc = S.p.country) { return WD.filter(W => ccOK(W, cc) && warOn(W)).concat(Object.values(S.dw || {}).filter(W => ccOK(W, cc) && warOn(W))); }
const activeWar = () => warsNow().find(W => !W.neutral) || null;
const wSty = (W, y = yearNow()) => (W && W.sty) || (y < -3000 ? 'pre' : y < -52 ? 'ant' : y < 476 ? 'rom' : y < 1494 ? 'med' : y < 1860 ? 'mod' : y < 1946 ? 'ind' : y < 2040 ? 'now' : 'fut');
const gfix = t => S.p.gender === 'F' ? t.replace(/\b(gazé|fusillé|sabré|noyé|tombé|rongé|emporté|fauché|abattu|pulvérisé|transpercé|déporté|exécuté)\b/g, '$1e').replace(/\babattue\b/, 'abattue') : t;
const gp = a => G(a[0], a[1] || a[0]);
const curW = () => (S.p.mil && S.p.mil.war ? wGet(S.p.mil.war) : null);
const sideOf = W => (W && W.civ ? (S.p.mil && S.p.mil.g && S.p.mil.g.side) || W.civ.side(S.p) : null);
const foeOf = (W, side = sideOf(W)) => (W.civ ? (side === 'b' ? W.civ.fb || W.civ.a : W.civ.fa || W.civ.b) : W.foe || 'l\'ennemi');
const campOf = (W, side = sideOf(W)) => (W.civ ? (side === 'b' ? W.civ.b : W.civ.a) : '');
const resOf = (W, r, side = sideOf(W)) => (W.civ && side === 'b' ? ({ w: 'l', l: 'w', d: 'd' })[r] : r);
const frArmy = W => W && (W.cc === 'FR' || ['ww1_sn', 'ww2_sn', 'goums'].includes(W.id));

/* ---------- Grades ---------- */
const RANKS = {
  pre: [['Guerrier', 'Guerrière'], ['Chef de bande', 'Cheffe de bande'], ['Chef de guerre', 'Cheffe de guerre']],
  ant: [['Guerrier', 'Guerrière'], ['Champion', 'Championne'], ['Chef de guerre', 'Cheffe de guerre']],
  rom: [['Légionnaire'], ['Optio'], ['Centurion'], ['Primipile'], ['Tribun militaire'], ['Légat']],
  med: [['Homme d\'armes', 'Femme d\'armes'], ['Sergent', 'Sergente'], ['Capitaine'], ['Maréchal', 'Maréchale']],
  mod: [['Soldat', 'Soldate'], ['Caporal', 'Caporale'], ['Sergent', 'Sergente'], ['Lieutenant', 'Lieutenante'], ['Capitaine'], ['Colonel', 'Colonelle'], ['Général', 'Générale'], ['Maréchal', 'Maréchale']],
  ind: [['Soldat de 2e classe'], ['Caporal', 'Caporale'], ['Sergent', 'Sergente'], ['Adjudant', 'Adjudante'], ['Sous-lieutenant', 'Sous-lieutenante'], ['Lieutenant', 'Lieutenante'], ['Capitaine'], ['Commandant', 'Commandante'], ['Colonel', 'Colonelle'], ['Général', 'Générale']],
  fut: [['Opérateur', 'Opératrice'], ['Caporal-opérateur', 'Caporale-opératrice'], ['Sergent augmenté', 'Sergente augmentée'], ['Lieutenant', 'Lieutenante'], ['Capitaine'], ['Commandant', 'Commandante'], ['Amiral de flotte', 'Amirale de flotte']],
  nav: [['Matelot'], ['Quartier-maître'], ['Second maître'], ['Premier maître'], ['Enseigne de vaisseau'], ['Lieutenant de vaisseau'], ['Capitaine de frégate'], ['Capitaine de vaisseau'], ['Amiral', 'Amirale']]
};
RANKS.now = RANKS.ind;
const RK_OFF = { pre: 9, ant: 9, rom: 2, med: 2, mod: 3, ind: 4, now: 4, fut: 3, nav: 4 };
const RK_NEED = [0, 12, 30, 55, 85, 125, 175, 240, 320, 420];
const rkKey = (g = warG(), W = curW()) => (g && g.arm === 'nav' && ['mod', 'ind', 'now'].includes(wSty(W)) ? 'nav' : wSty(W));
const rkList = (g, W) => RANKS[rkKey(g, W)];
const rkOff = (g, W) => RK_OFF[rkKey(g, W)];
const rkName = (g = warG(), W = curW()) => { const L = rkList(g, W); return gp(L[Math.min(g.rk, L.length - 1)]); };
/* Devenir officier : la naissance, l'argent ou l'instruction, selon l'époque */
function milOffOK() {
  const p = S.p, W = curW(), s = wSty(W), y = yearNow();
  if (s === 'pre' || s === 'ant') return true;
  if (s === 'rom') return !!p.lit;
  if (s === 'med') return p.wealth >= 2 || isNoble();
  if (s === 'mod') { if (W && ['revol', 'empire'].includes(W.id)) return true; if (y < 1789 || (p.country === 'GB' && y < 1871)) return p.wealth >= 2 || isNoble(); return p.st.smarts >= 50 || !!p.lit; }
  return p.st.smarts >= 55 || EDU_RANK[p.degree] >= 2;
}
function warPromote(force) {
  const g = warG(), L = rkList(g), off = rkOff(g);
  if (g.rk >= L.length - 1) return '';
  if (!force && g.glo < RK_NEED[Math.min(g.rk + 1, RK_NEED.length - 1)] * (g.rk + 1 >= off ? 1.2 : 1)) return '';
  if (g.rk + 1 >= off && g.rk < off && !milOffOK() && !force) return '';
  if (!force && !chance(.6)) return '';
  g.rk++; milName();
  return ` Tu es ${G('promu', 'promue')} ${lc1(rkName(g))}${g.rk === off ? ' : te voilà officier' : ''}.`;
}

/* ---------- Les armes ---------- */
const ARMS = {
  inf: { r: 1, g: 1, de: 'd\'infanterie', n: s => ({ pre: 'À la lance', ant: 'Guerrier à pied', rom: 'Infanterie de la légion', med: 'Piétaille et piquiers', mod: 'Infanterie de ligne', ind: 'Infanterie', now: 'Infanterie', fut: 'Fantassin en exosquelette' })[s] },
  art: { r: .5, g: .7, de: 'd\'artillerie', n: s => ({ pre: 'Au propulseur à sagaies', ant: 'Frondeurs', rom: 'Archers auxiliaires', med: S.p.country === 'GB' ? 'Archers' : 'Arbalétriers', mod: 'Artillerie', ind: 'Artillerie', now: 'Artillerie', fut: 'Artillerie orbitale' })[s] },
  cav: { r: 1.1, g: 1.2, de: 'de cavalerie', n: s => ({ ant: 'Cavaliers', rom: 'Cavalerie auxiliaire', med: 'Cavalerie', mod: 'Cavalerie (hussards, dragons, cuirassiers)', ind: 'Cavalerie' })[s] },
  gen: { r: .8, g: .8, de: 'du génie', n: s => (s === 'mod' ? 'Génie (sapeurs et pontonniers)' : 'Génie') },
  med: { r: .65, g: 1, de: 'du service de santé', n: s => ({ pre: 'Porteur de blessés', ant: 'Guérisseur', rom: 'Médecin des légions', med: 'Barbier-chirurgien', mod: S.p.gender === 'F' ? 'Cantinière et infirmière' : 'Chirurgien militaire', ind: S.p.gender === 'F' ? 'Infirmière militaire' : 'Brancardier et infirmier', now: 'Service de santé', fut: 'Médecin de combat' })[s] },
  nav: { r: .7, g: .9, de: 'de marine', n: s => ({ med: 'Sur les nefs', mod: 'Marine (vaisseaux de ligne)', ind: 'Marine', now: 'Marine', fut: 'Flotte orbitale' })[s] },
  air: { r: 1.2, g: 1.5, de: 'de l\'aviation', n: s => (s === 'now' ? 'Armée de l\'air' : 'Aviation') },
  tank: { r: .85, g: 1.1, de: 'des chars', n: s => (s === 'now' ? 'Blindés' : 'Chars d\'assaut') },
  para: { r: 1.25, g: 1.4, de: 'parachutiste', n: () => 'Parachutistes et commandos' },
  drone: { r: .2, g: .6, de: 'des drones', n: () => 'Pilote de drones' },
  mecha: { r: .9, g: 1.3, de: 'des mechas', n: () => 'Pilote de mecha' },
  cyber: { r: .05, g: .5, de: 'de la cyberdéfense', n: () => 'Cybercombattant' }
};
const armName = (g = warG(), W = curW()) => (ARMS[g.arm] || ARMS.inf).n(wSty(W)) || ARMS.inf.n(wSty(W));
const armRisk = { inf: 'risque élevé', art: 'risque moyen', cav: 'risque élevé, gloire', gen: 'risque moyen', med: 'risque moyen, utile', nav: 'risque moyen', air: 'très risqué, gloire', tank: 'risque élevé', para: 'très risqué, gloire', drone: 'risque faible', mecha: 'risque élevé, gloire', cyber: 'risque très faible' };
/* Les armes possibles pour toi dans cette guerre */
function armsFor(W) {
  const p = S.p, s = wSty(W), y = yearNow(), F = p.gender === 'F', hasNav = W.bat.some(b => b.k === 'naval');
  const fOK = !F || ['pre', 'ant', 'fut'].includes(s) || y >= 1975 || (W.id === 'civil_es' && y <= 1937);
  if (F && !fOK) return ['med'];
  const L = ['inf'];
  if (s === 'pre') return ['inf', 'art'];
  if (['ant', 'rom', 'med'].includes(s)) { L.push('art'); if (p.wealth >= 2 || isNoble() || s === 'rom') L.push('cav'); if (s === 'med' && hasNav) L.push('nav'); if (p.st.smarts >= 55 || s === 'rom') L.push('med'); return L.slice(0, 4); }
  if (s === 'mod') { L.push('art', 'cav'); if (hasNav || p.country === 'GB') L.push('nav'); else if (y >= 1700) L.push('gen'); return L; }
  if (s === 'fut') return ['inf', 'drone', 'mecha', 'cyber'];
  if (s === 'ind') {
    if (y >= 1917 && y < 1946) L.push('tank'); else if (y < 1918) L.push('cav');
    L.push('art');
    if (y >= 1914 && (p.st.smarts >= 50 || EDU_RANK[p.degree] >= 2)) L.push('air'); else if (hasNav) L.push('nav'); else L.push('med');
    return L.slice(0, 4);
  }
  L.push(y >= 1946 ? 'para' : 'art'); if (p.st.smarts >= 55 || EDU_RANK[p.degree] >= 2) L.push('air'); else L.push('tank'); L.push(hasNav ? 'nav' : 'med');
  return L.slice(0, 4);
}

/* ---------- L'état du soldat ---------- */
function warG(M = S.p.mil) { if (!M) return null; if (!M.g) M.g = { arm: 'inf', rk: 0, mor: 55 + Math.round((hid('will') - 50) / 5), glo: 0, bat: [], wnd: 0, med: [], pos: 'front', hosp: 0, perm: 0, tr: 0, ace: 0, side: null, done: {}, end: 0, emb: 0, y0: yearNow() }; return M.g; }
function milName() { const M = S.p.mil; if (!M) return; const g = warG(), W = curW(); if (!W) return; M.n = `${rkName(g, W)} · ${lc1(armName(g, W))}`; }
const milPay = () => { const M = S.p.mil; if (!M) return 0; const g = M.g; return 1500 * (1 + (g ? g.rk * .45 : 0)) * (M.merc ? 2 : 1); };
/* Ordre reçu : on est soldat en attendant ta réponse (pour que les batailles de l'année te trouvent) */
function warPend(W, o = {}) {
  const p = S.p; p.mil = { n: W.sold || 'soldat', war: W.id, pend: 1 };
  const g = warG(); g.side = o.side || (W.civ ? W.civ.side(p) : null); if (o.rk) g.rk = o.rk;
  if (o.m) p.mil.m = o.m;
  return p.mil;
}
/* Partir pour de bon */
function warJoin(W, arm, o = {}) {
  const p = S.p; if (!p.mil || p.mil.war !== W.id) warPend(W, o);
  const M = p.mil, g = warG(); M.pend = 0; g.arm = arm || g.arm || 'inf'; if (o.side) g.side = o.side; if (o.m) M.m = o.m; if (o.merc) M.merc = 1;
  const mob = W.mob && W.mob.m; if (mob && M.m == null && !o.vol) M.m = Math.max(1, Math.round(rnd(mob[0], mob[1]) / 12));
  if (p.job && !p.job.paused) { p.job.paused = true; p.flags.jobWar = 1; }
  milName(); fx({ happy: -8 });
  p.flags.served = (p.flags.served || 0) + 1;
  p.flags['war_' + W.id] = yearNow();
  return M;
}
function warDodge() { const p = S.p; p.mil = null; }

/* ---------- Mobilisation, levée, conscription ---------- */
function mobFor(W) { const side = W.civ ? W.civ.side(S.p) : null; return W.civ && side === 'b' && W.civ.mobB ? W.civ.mobB : W.mob; }
function warMob(W) {
  const p = S.p; if (p.mil || p.prison || S.dead || W.neutral && !W.mob) return;
  if (isRoyal() || (p.pol && p.pol.off && OFF_ALL()[p.pol.off.id] && OFF_ALL()[p.pol.off.id].lvl >= 5)) return;
  const mob = mobFor(W); if (!mob) return;
  if (mob.from && ym() < YM(mob.from)) return;
  if (!(mob.s === 'all' || p.gender === mob.s) || p.age < mob.a[0] || p.age > mob.a[1]) return;
  const k = 'war_' + W.id, last = p.flags[k];
  if (last && !(mob.p && yearNow() - last >= 3)) return;
  if (mob.p && !chance(mob.p / 12)) return;
  p.flags[k] = yearNow();
  const side = W.civ ? W.civ.side(p) : null;
  warPend(W, { side }); queue('mobilisation', { w: W.id, arms: W.neutral ? ['inf'] : armsFor(W), side });
}
const mobText = c => {
  const W = wGet(c.w), s = wSty(W), y = yearNow(), p = S.p, lev = W.mob && W.mob.p;
  if (W.id === 'ww1') return 'L\'ordre de mobilisation générale est arrivé. Il faut rejoindre ton régiment avec deux jours de vivres. Sur les quais de gare, on chante pour se donner du courage.';
  if (W.id === 'ww2') return 'Mobilisation générale. Ton fascicule de mobilisation t\'envoie vers la ligne Maginot. On t\'a dit qu\'elle était imprenable.';
  if (W.neutral) return `${cap1(W.n)} : ${W.id === 'mob_ch1' ? 'la guerre éclate tout autour du pays' : 'l\'Europe s\'embrase à nouveau'}. L'armée suisse rappelle ses soldats pour garder les frontières. Ton fusil t'attend, il est rangé dans ton placard.`;
  if (W.civ) return `${cap1(W.n)} déchire le pays : ${W.civ.a} contre ${W.civ.b}. Ici, à ${p.city}, on est du côté ${deArt(campOf(W, c.side))}. Les recruteurs passent de maison en maison.`;
  if (s === 'pre') return `${cap1(foeOf(W))} rôde autour du territoire. Le clan rassemble ses guerriers autour du feu.`;
  if (s === 'med' && lev) return `${WAR_OPEN.med} Cette fois, ton nom est sur la liste. Contre ${foeOf(W)}.`;
  if (W.id === 'vietnam' && y >= 1969) return 'Le tirage au sort de la conscription passe à la télévision : une boule par date de naissance. La tienne sort parmi les premières. Ta lettre de convocation arrive une semaine plus tard.';
  return `${cap1(W.n)} : ${WAR_OPEN[s] || ''} Contre ${foeOf(W)}, l'armée a besoin de ${s === 'fut' ? 'monde' : 'bras'}, et ton nom est sur la liste.`;
};
const joinTxt = (W, arm) => {
  const s = wSty(W), y = yearNow();
  if (W.id === 'ww1') return arm === 'air' ? 'Tu rejoins l\'aviation naissante. Des avions en toile et en bois, des moteurs qui crachent l\'huile, et une espérance de vie que personne n\'ose calculer.' : 'Tu montes dans le train avec une fleur au fusil. Tout le monde dit que tu seras rentré pour Noël.'.replace('rentré', G('rentré', 'rentrée'));
  if (W.neutral) return 'Tu rejoins ta compagnie. On te confie la garde d\'un pont dans le Jura. Le pont ne bougera pas, toi non plus.';
  if (arm === 'med') return s === 'mod' && S.p.gender === 'F' ? 'Tu suis le régiment avec ta charrette : tu vends de l\'eau-de-vie, tu raccommodes, et tu soignes ceux qui tombent.' : 'Tu rejoins le service de santé. Tu vas voir de près ce que la guerre fait aux corps.';
  return ({ pre: 'Tu peins ton visage à l\'ocre et tu prends ta lance. Le chaman crache sur ta tête pour te porter chance.', ant: 'Tu prends ton épée, ton bouclier et ton plus beau torque. Les femmes du village chantent pour les guerriers.', rom: 'Tu prêtes le serment militaire devant les aigles. Ton centurion te regarde comme une mule qu\'on vient d\'acheter.',
    med: 'Tu rejoins la bannière de ton seigneur avec une pique, un casque cabossé et la bénédiction du curé.', mod: 'On te donne un uniforme trop grand, un fusil trop lourd et des chaussures qui font mal. Le sergent te promet la gloire.',
    ind: 'Tu reçois ton barda, ton fusil et ta plaque d\'identité. Tu embrasses ta famille sur le quai de la gare.', now: 'Treillis, gilet pare-balles, et un briefing en PowerPoint. Le vol de nuit vers le théâtre d\'opérations dure huit heures.', fut: 'On te greffe un module de visée dans l\'œil et on t\'enfile un exosquelette qui sent le neuf.' })[s];
};
ev({ id: 'mobilisation', title: 'Mobilisation', keep: true,
  t: (s, c) => mobText(c),
  c: [0, 1, 2, 3].map(i => [(s, c) => `${W_JOIN(c)} : ${lc1(ARMS[c.arms[i]].n(wSty(wGet(c.w))) || 'infanterie')}${wGet(c.w).neutral ? '' : ` (${armRisk[c.arms[i]]})`}`, (s, c) => mobJoin(c, c.arms[i]), (s, c) => !!(c.arms && c.arms[i]) && !!wGet(c.w)]).concat([
    [(s, c) => `Rejoindre plutôt ${wGet(c.w).civ[c.side === 'b' ? 'a' : 'b']}`, (s, c) => { c.side = c.side === 'b' ? 'a' : 'b'; return mobJoin(c, 'inf'); }, (s, c) => !!wGet(c.w) && !!wGet(c.w).civ],
    ['Rester à l\'usine (affecté spécial)', () => { warDodge(); return [`Ton usine fabrique des obus : tu es « affecté spécial ». Certains te traitent d'embusqué, mais tu es ${G('vivant', 'vivante')}.`, 'n']; }, s => s.p.job && ['industrie', 'btp'].includes(s.p.job.cat) && yearNow() >= 1914],
    [() => yearNow() < 1500 ? `Payer l'écuage pour ne pas servir (${fmt(remplCost())})` : S.p.country === 'US' ? `Payer les 300 dollars d'exemption (${fmt(remplCost())})` : `Payer un remplaçant (${fmt(remplCost())})`, () => { fx({ money: -remplCost() }); warDodge(); return [yearNow() < 1500 ? 'Tu paies l\'écuage. Le seigneur engagera un mercenaire avec ton argent. Tout le monde y gagne, sauf le mercenaire.' : 'Un pauvre bougre part à ta place. Ça s\'achète, la vie, à cette époque.', 'n']; }, (s, c) => { const W = wGet(c.w), y = yearNow(); return !!W && !['pre', 'ant', 'rom'].includes(wSty(W)) && !W.neutral && (y < 1872 || (s.p.country === 'US' && y < 1866)) && s.p.money >= remplCost(); }],
    ['Te faire déclarer inapte', (s, c) => { const p = s.p; if (chance((p.st.health < 45 ? .7 : .1) + luck() / 5 + (hid('charm') - 50) / 400)) { warDodge(); return [`${G('Déclaré inapte', 'Déclarée inapte')}. Tu ressens un soulagement immense, et un peu de honte.`, 'n']; } fx({ happy: -6 }); return mobJoin(c, 'inf', 'Le médecin militaire te déclare « bon pour le service ». Il en a vu d\'autres. '); }, (s, c) => !!wGet(c.w) && ['mod', 'ind', 'now', 'fut'].includes(wSty(wGet(c.w)))],
    ['Te déclarer objecteur de conscience', (s, c) => { if (chance(.5)) { warDodge(); fx({ happy: -4 }); return ['Le tribunal accepte ton objection : tu feras un service civil, loin des armes, sous les regards en coin.', 'n']; } warDodge(); s.p.record++; s.p.recordList.push({ y: yearNow(), q: 'insoumission' }); jail(rnd(6, 18)); return ['Le tribunal rejette ton objection. Prison.', 'b']; }, (s, c) => !!wGet(c.w) && ((s.p.country === 'GB' && yearNow() >= 1916) || (s.p.country === 'US' && yearNow() >= 1940) || yearNow() >= 2040)],
    ['Fuir au Canada', () => { warDodge(); exileTo('CA'); S.p.flags.draftdodge = 1; fx({ happy: -5 }); return ['Tu brûles ta convocation et tu passes la frontière en bus, avec un sac et un vinyle de Dylan. À Toronto, des milliers de jeunes Américains ont fait pareil.', 'n']; }, (s, c) => c.w === 'vietnam'],
    [(s, c) => ['pre', 'ant', 'med'].includes(wSty(wGet(c.w))) ? 'Te cacher dans les bois' : 'Déserter', (s, c) => mobDesert(c), (s, c) => !!wGet(c.w) && !wGet(c.w).neutral]
  ]) });
const W_JOIN = c => { const W = wGet(c.w), s = wSty(W); return W.neutral ? 'Rejoindre ta compagnie' : s === 'pre' ? 'Prendre les armes' : W.civ ? `Rejoindre ${campOf(W, c.side)}` : 'Partir'; };
function mobJoin(c, arm, pre = '') {
  const W = wGet(c.w); if (!W) { warDodge(); return ['La guerre est déjà finie. Tu ranges ton paquetage.', 'n']; }
  warJoin(W, arm, { side: c.side });
  return [pre + joinTxt(W, arm), 'n'];
}
function mobDesert(c) {
  const W = wGet(c.w), s = wSty(W), p = S.p;
  if (chance(.45 + luck() / 4)) { warDodge(); p.flags.fugitive = 1; p.flags.insoumis = 1; heat(25, copName()); return [s === 'pre' || s === 'ant' ? 'Tu te caches dans les bois jusqu\'à la fin des combats. Au retour, personne ne te parle, mais tu es entier.'.replace('entier', G('entier', 'entière')) : `Tu te caches dans le grenier d'une tante. Tu entends les ${s === 'med' ? 'sergents du seigneur' : 'gendarmes'} passer deux fois par mois.`, 'b']; }
  if (W.id === 'ww1' && chance(.15)) { die(gfix('fusillé pour l\'exemple, après un conseil de guerre expédié en dix minutes.')); return ['…', 'x']; }
  warDodge(); return arrest(s === 'mod' || s === 'med' ? 3 : 5, `${s === 'med' ? 'Les sergents du seigneur' : 'Les gendarmes'} te retrouvent dans une grange.`, 'désertion');
}
const remplCost = () => Math.round(30000 * crimeScale() * 2);

/* ---------- Le service militaire en temps de paix (France) ---------- */
const svcMonths = (y = yearNow()) => y < 1889 ? 48 : y < 1905 ? 36 : y < 1913 ? 24 : y < 1921 ? 36 : y < 1923 ? 24 : y < 1928 ? 18 : y < 1935 ? 12 : y < 1946 ? 24 : y < 1950 ? 12 : y < 1955 ? 18 : y < 1963 ? 28 : y < 1970 ? 16 : y < 1992 ? 12 : 10;
function callUp() {
  const p = S.p, y = S.date.y, born = y - p.age;
  if (S.dead || p.country !== 'FR' || p.gender !== 'M' || p.mil || p.prison || p.flags.called) return;
  if (y >= 1688 && y <= 1790 && p.age === 20 && !rels('spouse').length) { p.flags.called = 1; queue('milice'); }
  else if (y >= 1798 && y <= 1871 && p.age === 20) { p.flags.called = 1; queue('tirage'); }
  else if (y >= 1872 && born < 1979 && p.age === (y >= 1970 ? 19 : 20)) { p.flags.called = 1; queue('service'); }
}
/* Partir sous les drapeaux : en pleine guerre, tu y vas pour de vrai */
function serve(m, n, risk) {
  const y = Math.max(1, Math.round(m / 12));
  const W = activeWar();
  if (W && (W.pro || W.mob) && W.cc === 'FR') { warJoin(W, 'inf', { m: y }); return true; }
  S.p.mil = { n, m: y, risk: risk || 0 }; return false;
}
ev({ id: 'milice', title: 'La milice du roi', keep: true,
  t: () => 'Le subdélégué de l\'intendant réunit les garçons célibataires de la paroisse pour le tirage au sort de la milice. Celui qui tire le billet noir part servir le roi.',
  c: [
    ['Tirer ton billet', s => { if (chance(.18)) { fx({ happy: -10 }); return [serve(36, 'milicien du roi', .002) ? 'Billet noir. Et le royaume est en guerre : tu pars directement rejoindre l\'armée.' : 'Billet noir. Tu pars à la milice. Ta mère a pleuré, tes voisins ont soufflé.', 'b']; } fx({ happy: 5 }); return ['Billet blanc ! Tu restes au village. Tu as payé à boire à toute la paroisse.', 'g']; }],
    ['Te marier en vitesse (les hommes mariés sont exemptés)', s => { const n = npc(s.p.gender === 'M' ? 'F' : 'M', 16, 26); addRel(Object.assign(n, { type: 'spouse', rel: rnd(30, 60) })); s.p.lovers++; return [`Tu épouses ${n.first} en trois semaines. Le curé n'a jamais vu autant de mariages qu'avant un tirage de la milice.`, 'n']; }, s => !partner()],
    ['Fuir dans les bois', s => { if (chance(.6)) { heat(15, copName()); return ['Tu passes des mois dans la forêt. La maréchaussée a fini par oublier ton nom.', 'n']; } return arrest(1, 'Les archers de la maréchaussée te retrouvent dans une grange.', 'insoumission'); }]
  ] });
ev({ id: 'tirage', title: 'Le tirage au sort', keep: true,
  t: () => 'Tu as vingt ans : c\'est le jour du tirage au sort à la mairie du canton. Un bon numéro, et tu restes chez toi. Un mauvais, et tu pars des années à l\'armée.',
  c: [['Plonger la main dans l\'urne', s => { if (chance(.3)) { queue('bad_number'); return ['Mauvais numéro. Tu le regardes sans y croire. Les copains ont arrêté de chanter.', 'b']; } fx({ happy: 8 }); return ['Bon numéro ! Tu as acheté un ruban et un litron, et tu as fait la fête toute la nuit avec les « bons numéros » du canton.', 'g']; }]] });
ev({ id: 'bad_number', title: 'Mauvais numéro', keep: true,
  t: () => `Tu dois partir sous les drapeaux. Mais la loi permet de payer un remplaçant, un pauvre bougre qui partira à ta place, pour environ ${fmt(remplCost())}.`,
  c: [
    ['Partir servir', s => { fx({ happy: -10 }); return [serve(yearNow() < 1832 ? 60 : yearNow() < 1855 ? 84 : 60, 'conscrit', .002) ? 'Tu pars à la caserne, et de là droit à la guerre. Le shako te gratte.' : 'Tu pars à la caserne. Le shako te gratte et la soupe est tiède.', 'n']; }],
    [() => `Payer un remplaçant (${fmt(remplCost())})`, s => { fx({ money: -remplCost() }); return ['Un fils de journalier part à ta place. Tu n\'oses pas lui demander son nom.', 'n']; }, s => s.p.money >= remplCost()],
    ['Déserter', s => { if (chance(.5)) { heat(20, copName()); s.p.flags.fugitive = 1; return [`Tu disparais dans la montagne. Tu es ${G('insoumis', 'insoumise')}, ${G('recherché', 'recherchée')} par les gendarmes.`, 'b']; } return arrest(2, 'Les gendarmes te cueillent chez ta mère.', 'insoumission'); }]
  ] });
ev({ id: 'service', title: 'Le service militaire', keep: true,
  t: () => { const y = yearNow(), W = activeWar(); return `Tu reçois ta convocation : conseil de révision, puis ${ans(Math.max(1, Math.round(svcMonths() / 12)))} de service militaire${W && W.cc === 'FR' ? `, en pleine ${W.n.replace(/^les? |^la |^l'/, '')}` : ''}.${y >= 1955 && y <= 1962 ? ' Les appelés partent en Algérie.' : y < 1914 ? ' Les plus riches arrivent encore à s\'arranger.' : ' Ta mère a déjà préparé un colis de saucisson.'}`; },
  c: [
    ['Faire ton service', s => { fx({ happy: -6 }); const w = serve(svcMonths(), 'service militaire', .001); return [w ? `Coupe à ras et paquetage : direction ${lc1(curW().n)}.` : pick(['Coupe à ras, rangers trop grandes, lit au carré. Bienvenue à l\'armée.', 'Premier jour à la caserne : un adjudant t\'a hurlé dessus pour une chaussette.']), 'n']; }],
    ['Tenter de te faire réformer', s => { const p = s.p, c = (p.st.health < 45 ? .7 : .12) + (hid('charm') - 50) / 300 + luck() / 5; if (chance(c)) { fx({ happy: 8 }); return [pick([`${G('Réformé', 'Réformée')} P4 ! Tu as joué le dépressif avec un talent qui t'a ${G('surpris', 'surprise')} toi-même.`, `${G('Réformé', 'Réformée')} pour « pieds plats ». Tes pieds ont enfin servi à quelque chose.`]), 'g']; } serve(svcMonths(), 'service militaire', .001); fx({ happy: -10 }); return ['Le médecin militaire t\'a déclaré « apte, bon pour le service ». Il avait vu ton numéro mille fois.', 'b']; }],
    ['Objecteur de conscience (service civil, deux fois plus long)', s => { s.p.mil = { n: 'objecteur de conscience en service civil', m: Math.max(1, Math.round(svcMonths() * 2 / 12)) }; fx({ happy: -3 }); return ['Tu refuses de porter les armes. Tu passeras ton service dans une association, deux fois plus longtemps.', 'n']; }, () => yearNow() >= 1963],
    ['Coopérant à l\'étranger', s => { s.p.mil = { n: 'coopérant en Afrique', m: Math.max(1, Math.round((svcMonths() + 4) / 12)) }; fx({ happy: 6 }); return ['Tu pars enseigner les maths dans un lycée de Dakar. Le service militaire le plus exotique de ta promo.', 'g']; }, s => yearNow() >= 1963 && EDU_RANK[s.p.degree] >= 3]
  ] });

/* ---------- Le mois qui passe, à la guerre ---------- */
const QUIET_WARS = ['ww1', 'ww1_be', 'ww1_gb', 'ww1_de', 'ww2', 'ww2_gb', 'fl'];
function warTick() {
  const p = S.p; if (S.dead) return;
  S.wseen = S.wseen || {};
  const t = ym();
  for (const W of warsNow()) {
    if (!S.wseen[W.id]) { S.wseen[W.id] = 1; if (p.age >= 6 && YM(W.from) >= t - 1 && !QUIET_WARS.includes(W.id)) say(warOpenTxt(W), 'big', 'Guerre'); }
    warMob(W); if (S.dead) return;
    warAbsorb(W);
    warDeploy(W);
    warRelatives(W); if (S.dead) return;
    if (!p.mil && typeof warHome === 'function') warHome(W);
  }
  warRelHome();
  if (p.mil) milMonth();
}
const warOpenTxt = W => W.civ ? `Guerre civile : ${W.n} commence. ${cap1(W.civ.a)} contre ${W.civ.b}. Les familles se déchirent, les voisins se dénoncent.` : W.neutral ? `${cap1(W.n)} : la guerre éclate chez les voisins. Le pays reste neutre, mais rappelle ses soldats.` : `${cap1(W.n)} commence : ${S.p.country === 'FR' || W.cc === 'ALL' ? 'la France' : 'le pays'} entre en guerre contre ${W.foe}.`;
/* Déjà sous les drapeaux (service militaire de paix) quand la guerre éclate : basculement vers le front */
function warAbsorb(W) {
  const p = S.p;
  if (!p.mil || p.mil.war || p.mil.pend || p.mil.legion || S.dead || p.prison || W.neutral) return;
  if (!ccOK(W, p.country) || !(W.pro || W.mob)) return;
  const k = 'absorb_' + W.id; if (p.flags[k]) return;
  p.flags[k] = 1;
  const m = p.mil.m;
  warJoin(W, pick(armsFor(W)), { m: m != null ? m : undefined });
  say(`${cap1(W.n)} éclate : ton service militaire bascule directement vers le front. ${joinTxt(W, warG().arm)}`, 'big', 'Guerre');
}
/* Les militaires de carrière partent avec leur régiment */
const MILJOBS = ['guerrier', 'legion', 'chevalier', 'sergent_armes', 'mousquetaire', 'soldat_roi', 'armee'];
function warDeploy(W) {
  const p = S.p; if (p.prison || S.dead || W.neutral) return;
  if (p.mil && p.mil.legion && !p.mil.war && (W.legion || W.pro) && W.cc === 'FR' && !p.mil.pend) { p.mil.war = W.id; const g = warG(); g.end = 0; g.pos = 'front'; g.done = {}; milName(); say(`La Légion part en campagne : ${W.n}, contre ${W.foe}. Képi blanc, chant de marche, et « Legio patria nostra ».`, 'big', 'Légion'); return; }
  if (p.mil || !p.job || !MILJOBS.includes(p.job.id) || p.flags['dep_' + W.id] || !(W.pro || W.mob || W.vol)) return;
  if (!chance(.3)) return;
  p.flags['dep_' + W.id] = 1;
  const lv = p.job.lvl || 0, s = wSty(W), off = RK_OFF[s] || 4, rk = Math.min(RANKS[s].length - 2, lv === 0 ? 0 : lv === 1 ? Math.min(2, off - 1) : off + (lv - 2) * 2);
  warPend(W, { rk }); queue('gu_deploy', { w: W.id, arms: armsFor(W) });
}
ev({ id: 'gu_deploy', title: 'Ordre de départ', keep: true,
  t: (s, c) => { const W = wGet(c.w); return `${cap1(W.n)} : ton régiment reçoit l'ordre de partir contre ${foeOf(W)}. ${S.p.job ? `Tu es ${lc1(S.p.job.title)}, c'est ton métier.` : ''}`; },
  c: [0, 1, 2, 3].map(i => [(s, c) => `Partir avec ton régiment : ${lc1(ARMS[c.arms[i]].n(wSty(wGet(c.w))))}`, (s, c) => { const W = wGet(c.w); if (!W) { warDodge(); return ['Contrordre : on reste à la caserne.', 'n']; } warJoin(W, c.arms[i]); return [joinTxt(W, c.arms[i]), 'n']; }, (s, c) => !!(c.arms && c.arms[i]) && !!wGet(c.w)]).concat([
    ['Démissionner plutôt que partir', s => { warDodge(); const t = s.p.job ? s.p.job.title : ''; s.p.job = null; fx({ happy: -4 }); return [`Tu rends ton uniforme de ${lc1(t)}. Tes anciens camarades partent sans toi, et sans te dire au revoir.`, 'b']; }]]) });

/* Les tiens au front */
function warRelatives(W) {
  const p = S.p, mob = W.mob || (W.civ && W.civ.mobB); if (W.neutral) return;
  if (mob && (!mob.from || ym() >= YM(mob.from))) {
    const L = rels('sib|kid|spouse|lover|parent|friend').filter(r => !r.front && !(r.wf || {})[W.id] && (mob.s === 'all' || r.gender === mob.s) && r.age >= mob.a[0] && r.age <= mob.a[1] && (!mob.p || chance(mob.p / 12)));
    const go = [];
    for (const r of L) { r.wf = r.wf || {}; r.wf[W.id] = 1; if (mob.p && chance(.5)) continue; r.front = W.id; go.push(r); }
    if (go.length && p.age >= 6) say(`${go.length > 1 ? 'Partent au front' : 'Part au front'} : ${go.slice(0, 4).map(r => `${ag(r, 'ton', 'ta')} ${roleLabel(r).toLowerCase()} ${r.first}`).join(', ')}${go.length > 4 ? '…' : ''}.`, 'b', 'Guerre');
  }
  for (const r of rels('sib|kid|spouse|lover|parent|friend')) if (r.front === W.id && chance(W.ld * .1 + W.bg)) { r.front = null; relDies(r, gfixR(r, W.rel || 'au front.')); if (S.dead) return; }
}
const gfixR = (r, t) => r.gender === 'F' ? t.replace(/\b(gazé|fusillé|tombé)\b/g, '$1e') : t;
function warRelHome() {
  const L = rels('sib|kid|spouse|lover|parent|friend').filter(r => r.front && !warOn(wGet(r.front)));
  if (!L.length) return;
  for (const r of L) r.front = null;
  if (S.p.age < 4) return;
  const many = L.length > 1, f = !many && L[0].gender === 'F';
  const tail = pick(many ? ['Maigres, silencieux, mais vivants.', 'Avec des médailles, des cicatrices et des silences.'] : f ? ['Maigre, silencieuse, mais vivante.', 'Elle ne parle pas de ce qu\'elle a vu.'] : ['Maigre, silencieux, mais vivant.', 'Il ne parle pas de ce qu\'il a vu. Il ne dort plus dans le noir.', 'Avec une médaille, une cicatrice et une toux qui ne partira pas.']);
  say(`${many ? 'Rentrent du front' : 'Rentre du front'} : ${L.slice(0, 4).map(r => `${ag(r, 'ton', 'ta')} ${roleLabel(r).toLowerCase()} ${r.first}`).join(', ')}. ${tail}`, 'g', 'Retour');
}

/* ---------- Le soldat, mois par mois ---------- */
const POW_DEATH = ['de maladie dans un camp de prisonniers.', 'd\'épuisement dans un kommando de travail.', 'de faim, en captivité.'];
function milMonth() {
  const p = S.p, M = p.mil;
  if (M.war === 'pow' || M.war === 'sto') return legacyTick(M);
  const W = M.war ? wGet(M.war) : null, g = warG();
  if (!W) {
    if (M.legion && M.m != null && p.month === 1 && --M.m <= 0) { endService('fin'); return; }
    if (!M.legion && M.m != null && p.month === 1 && --M.m <= 0) { p.mil = null; demob(M); }
    return;
  }
  if (M.pend || g.end) return;
  const over = ym() > YM(W.to);
  if (over) { if (g.pos === 'pow' && g.until && ym() < g.until) { if (chance(.0015)) die(gfix(pick(POW_DEATH))); return; } endService('paix'); return; }
  if (M.m != null && p.month === 1 && --M.m <= 0 && !M.legion) { endService('fin'); return; }
  if (g.pos === 'hosp') { if (--g.hosp <= 0) { g.pos = 'front'; say(pick(['Tu sors de l\'hôpital. Direction : le front, encore.', 'Guéri, ou presque. On te renvoie en première ligne avec un nouveau paquetage.']), 'n', 'Guerre'); } return; }
  if (g.pos === 'perm') { if (--g.perm <= 0) g.pos = 'front'; return; }
  if (g.pos === 'pow') { if (chance(W.bg * 2 + .0008)) die(gfix(pick(POW_DEATH))); return; }
  const A = ARMS[g.arm] || ARMS.inf;
  if (W.bg && chance(W.bg * Math.sqrt(A.r) * (g.pos === 'arriere' ? .3 : 1) * (1.2 - hid('luck') / 250))) { mpf(W); die(gfix(pick(W.death.length ? W.death : ['au front.']))); return; }
  for (let i = 0; i < W.bat.length; i++) {
    const b = W.bat[i]; if (b.y !== S.date.y || b.m !== S.date.m || g.done[i]) continue;
    g.done[i] = 1;
    if (chance(batPP(b, g))) queue('gu_bat', { w: W.id, b: i });
    else if (b.pp >= .5 || !b.pp) say(`${cap1(b.n)}. ${b.t} Ton unité n'est pas engagée : tu entends le canon au loin.`.replace('le canon', wSty(W) === 'pre' || wSty(W) === 'ant' || wSty(W) === 'rom' || wSty(W) === 'med' ? 'le fracas' : 'le canon'), 'n', 'Guerre');
  }
  if (!W.neutral && chance(W.br * engMult(g))) queue('gu_bat', { w: W.id, b: -1, k: pick(ENG_KIND[wSty(W)] || ENG_KIND.ind) });
  if (W.neutral && chance(.04)) say(pick(['Garde au pont. Il ne se passe rien. Tu as compté les vaches qui passent : quarante-trois.', 'Un avion étranger a survolé la frontière. Tout le monde l\'a regardé passer, et l\'a salué.', 'Manœuvres dans la neige. Tu as perdu un gant et ta bonne humeur.']), 'n', 'Armée');
}
function batPP(b, g) {
  const a = g.arm, k = b.k;
  let pp = b.pp || .65;
  if (k === 'naval') pp = a === 'nav' ? .85 : a === 'air' && b.y >= 1940 ? .5 : 0;
  else if (k === 'air') pp = a === 'air' || a === 'drone' ? .9 : a === 'art' ? .3 : .12;
  else if (k === 'cyber') pp = a === 'cyber' ? .95 : .3;
  else if (a === 'nav') pp = k === 'debarq' ? .6 : .1;
  if (g.pos === 'arriere') pp *= .15;
  return pp;
}
const engMult = g => (g.pos === 'arriere' ? .15 : 1) * ({ nav: .4, air: .6, cyber: .3, art: .8, drone: .7 }[g.arm] || 1);
const ENG_KIND = {
  pre: ['une embuscade près du gué', 'l\'attaque du camp ennemi', 'un combat dans la forêt', 'un raid sur les troupeaux du clan ennemi'],
  ant: ['une escarmouche dans les bois', 'le pillage d\'un village ennemi', 'une embuscade sur la route'],
  rom: ['une escarmouche sur la frontière', 'l\'attaque d\'un convoi', 'la défense du camp fortifié'],
  med: ['une chevauchée dans les campagnes', 'l\'assaut d\'un château', 'une embuscade dans un bois'],
  mod: ['une escarmouche aux avant-postes', 'l\'attaque d\'un convoi de ravitaillement', 'un combat de village'],
  ind: ['un coup de main sur la tranchée d\'en face', 'un bombardement sur ta position', 'une patrouille qui tourne mal', 'une contre-attaque ennemie à l\'aube'],
  now: ['une embuscade sur une piste', 'une patrouille qui tourne mal', 'une attaque de ton poste avancé', 'un engin explosif au bord de la route'],
  fut: ['un essaim de drones en approche', 'une attaque de robots de combat', 'un piratage de ton exosquelette']
};
/* La fin du service ou de la guerre : un événement, pour que les batailles de l'année se jouent d'abord */
function endService(why) { const p = S.p, M = p.mil, g = warG(); if (!M || g.end) return; g.end = 1; queue('gu_retour', { w: M.war, why }); }
function legacyTick(M) {
  if (M.risk && chance(M.risk / 12)) { if (chance(.5)) { die(gfix(M.war === 'pow' ? pick(POW_DEATH) : 'd\'épuisement dans une usine du Reich, sous les bombardements.')); return; } fx({ health: -rnd(10, 25) }); }
  if (M.m != null && --M.m <= 0) { S.p.mil = null; demob(M); }
}
function demob(M) {
  const t = M.war === 'pow' ? `${G('Libéré', 'Libérée')} par les Alliés ! Tu rentres par le centre d'accueil de la gare d'Orsay, maigre comme un clou. Ta famille ne t'a pas ${G('reconnu', 'reconnue')} tout de suite.` : M.war === 'sto' ? 'Le STO, c\'est fini. Tu rentres d\'Allemagne avec quinze kilos en moins.'
    : yearNow() >= 1950 ? 'La quille ! Fin du service militaire. Tu rentres avec une coupe en brosse et des souvenirs de corvée de pluches.' : 'Fin de ton temps sous les drapeaux. Tu rentres au pays avec ta paie et tes histoires.';
  say(t, M.war ? 'big' : 'g', 'Armée'); fx({ happy: 10 });
}
/* « Mort pour la France » et ses équivalents */
function mpf(W) { const p = S.p; p.flags.kia = W.id; if (frArmy(W) || (p.mil && p.mil.legion)) p.flags.mpf = 1; }

/* ---------- La bataille ---------- */
const STY = {
  tete: { d: 2, w: 1.1, c: .5, g: 12, x: .32 }, mener: { d: 1.4, w: 1, c: .7, g: 9, x: .28 }, suivre: { d: 1, w: 1, c: 1, g: 5, x: .1 },
  sauver: { d: 1.3, w: 1.1, c: .6, g: 9, x: .3 }, feu: { d: .7, w: .8, c: .6, g: 5, x: .14 }, duel: { d: 1.8, w: .7, c: .4, g: 13, x: .38 },
  poste: { d: 1, w: .9, c: .5, g: 5, x: .12 }, tenir: { d: .6, w: .8, c: 1.2, g: 3, x: .05 }, planque: { d: .3, w: .45, c: 1.6, g: -6, x: 0 },
  rendre: { d: .25, w: .3, c: 7, g: -4, x: 0 }, fuir: { d: .5, w: .5, c: .6, g: -8, x: 0 }
};
const STY_ORDER = ['tete', 'mener', 'duel', 'sauver', 'feu', 'poste', 'suivre', 'tenir', 'planque', 'rendre', 'fuir'];
function batCtx(c) { const p = S.p, M = p.mil, W = wGet(c.w), g = M && M.g; const b = W && c.b >= 0 ? W.bat[c.b] : null; return { p, M, W, g, b, s: wSty(W), k: b ? b.k : 'esc' }; }
const batMode = c => { const { M, W, g } = batCtx(c); return !M || !W || !g || M.war !== c.w || g.end || ['hosp', 'pow', 'perm'].includes(g.pos) ? 'news' : 'fight'; };
function batStyles(c) {
  const { W, g, b, s, k } = batCtx(c), a = g.arm, L = [], off = rkOff(g), def = k === 'def' || k === 'siege' && b && b.r !== 'w';
  if (k === 'naval') { if (a === 'nav') L.push('tete', 'poste'); else if (a === 'air') L.push('duel', 'tenir'); else L.push('suivre'); return L; }
  if (k === 'cyber' && a === 'cyber') return ['tete', 'suivre', 'tenir'];
  if (a === 'air' || a === 'drone') L.push('duel', 'tenir');
  else if (a === 'art') L.push('feu', 'tenir', 'tete');
  else if (a === 'med') L.push('sauver', 'tenir');
  else if (a === 'nav') L.push('poste', 'tenir');
  else { L.push('tete'); if (g.rk >= 1) L.push('mener'); L.push('suivre', 'tenir'); if (g.rk < off && a !== 'tank' && a !== 'mecha') L.push('planque'); }
  if (s === 'pre' || s === 'ant' || s === 'med' || s === 'rom') { if (!L.includes('fuir') && g.rk < off) L.push('fuir'); }
  else if (b && resOf(W, b.r) === 'l' && a !== 'air') L.push('rendre');
  return L.filter((x, i) => L.indexOf(x) === i).slice(0, 5);
}
function styLabel(c, st) {
  const { W, g, b, s, k } = batCtx(c), a = g.arm, att = ['att', 'debarq', 'guerilla', 'esc'].includes(k) || (k === 'siege' && !!b && resOf(W, b.r) === 'w');
  const off = g.rk >= rkOff(g);
  switch (st) {
    case 'tete':
      if (a === 'nav') return s === 'mod' || s === 'med' ? 'Monter à l\'abordage en premier' : 'Servir la pièce la plus exposée du pont';
      if (a === 'art') return s === 'pre' ? 'Avancer au contact avec ta lance' : 'Pousser ta pièce en première ligne';
      if (a === 'cyber') return 'Attaquer les serveurs ennemis de front';
      if (k === 'debarq') return s === 'fut' ? 'Sauter le premier de la navette' : 'Sauter le premier de la barge';
      if (s === 'pre') return 'Charger en hurlant, la lance en avant';
      if (s === 'ant') return 'Te jeter dans la mêlée en première ligne';
      if (s === 'rom') return 'Te porter au premier rang de la cohorte';
      if (s === 'med') return a === 'cav' ? 'Charger au premier rang, la lance couchée' : 'Te jeter dans la mêlée au premier rang';
      if (s === 'mod') return a === 'cav' ? 'Charger sabre au clair, en tête de l\'escadron' : att ? 'Marcher en tête de la colonne, baïonnette au canon' : 'Contre-attaquer à la baïonnette';
      if (a === 'tank' || a === 'mecha') return 'Foncer en tête avec ton blindé';
      if (a === 'cav') return 'Charger sabre au clair';
      if (s === 'fut') return 'Lancer ton exosquelette en tête';
      return att ? (W.grp === 'ww1' ? 'Sortir le premier de la tranchée au coup de sifflet' : 'Monter à l\'assaut en tête') : 'Contre-attaquer en tête';
    case 'mener': return off ? (s === 'med' ? 'Mener tes hommes à la bataille' : 'Commander l\'assaut de tes hommes') : s === 'pre' || s === 'ant' ? 'Entraîner ta bande derrière toi' : s === 'rom' ? 'Entraîner ta centurie' : s === 'mod' ? 'Entraîner ton escouade' : 'Entraîner ta section';
    case 'duel': return a === 'drone' ? 'Lancer ton essaim de drones à l\'attaque' : s === 'ind' && yearNow() < 1919 ? 'Engager le duel aérien' : k === 'naval' ? 'Plonger sur les navires ennemis' : 'Engager les chasseurs ennemis';
    case 'sauver': return s === 'pre' ? 'Traîner les blessés à l\'abri' : s === 'med' || s === 'ant' || s === 'rom' ? 'Soigner les blessés au milieu de la mêlée' : 'Aller chercher les blessés sous le feu';
    case 'feu': return ({ pre: 'Lancer tes sagaies au propulseur', ant: 'Tirer à la fronde', rom: 'Tirer des volées de flèches', med: S.p.country === 'GB' ? 'Tirer volée sur volée à l\'arc long' : 'Tirer carreau sur carreau', fut: 'Déclencher un tir orbital' })[s] || 'Pilonner les lignes ennemies';
    case 'poste': return 'Tenir ton poste de combat';
    case 'suivre': return a === 'nav' ? 'Faire ton travail sans lever la tête' : att ? 'Avancer avec les autres' : 'Tenir ta place dans la ligne';
    case 'tenir': return a === 'air' || a === 'drone' ? 'Rester en couverture, en altitude' : a === 'med' ? 'Soigner à l\'abri du poste de secours' : att ? 'Rester en soutien, à couvert' : 'Tirer depuis ta position, à couvert';
    case 'planque': return ({ pre: 'Te cacher derrière un rocher', ant: 'Rester à l\'arrière avec les chariots', rom: 'Te cacher derrière les bagages', med: 'Rester à l\'arrière avec les bagages', mod: 'Faire semblant d\'être blessé', fut: 'Simuler une panne de ton exosquelette', now: 'Rester planqué dans le véhicule' })[s] || (W.grp === 'ww1' ? 'Te terrer dans un trou d\'obus' : 'Te terrer dans un trou');
    case 'rendre': return 'Lever les mains et te rendre';
    case 'fuir': return s === 'pre' ? 'T\'enfuir dans la forêt' : 'Jeter tes armes et fuir';
  }
  return st;
}
const STY_HINT = { tete: 'très risqué, gloire', mener: 'risqué, gloire', duel: 'très risqué, gloire', sauver: 'risqué, héroïque', feu: 'risque moyen', poste: 'risque moyen', suivre: 'risque moyen', tenir: 'risque modéré', planque: 'risque faible, honte', rendre: 'captivité', fuir: 'honte, et pas sans risque' };
function batText(c) {
  const { p, M, W, g, b, s } = batCtx(c);
  if (!W) return 'La guerre est finie avant que tu aies tiré un coup de feu.';
  if (batMode(c) === 'news') {
    const where = !M || M.war !== c.w ? 'es loin de tout ça' : g.pos === 'hosp' ? 'es à l\'hôpital' : g.pos === 'pow' ? 'croupis en captivité' : g.pos === 'perm' ? 'es en permission' : 'rentres chez toi';
    return b ? `Pendant que tu ${where}, ton ancienne unité se bat ${b.at}. ${b.t}` : `Pendant que tu ${where}, tes camarades subissent ${c.k || 'un accrochage'}. Tu apprends les noms des morts par une lettre.`;
  }
  const head = b ? `${cap1(b.n)}, ${yearLabel(b.y, 0)}. ${b.t}` : `${cap1(c.k || 'un accrochage')}. ${engIntro(s)}`;
  const role = s === 'pre' || s === 'ant' ? (g.rk >= 1 ? ` Tu mènes ta bande, ${lc1(rkName(g))}.` : '') : ` Tu y es ${lc1(rkName(g))} ${ARMS[g.arm] ? ARMS[g.arm].de : ''}${W.civ ? `, avec ${campOf(W)}` : ''}.`;
  return `${head}${role}${g.mor < 25 ? ' Tu n\'as plus le moral : tes mains tremblent.' : ''}`;
}
const engIntro = s => pick(({ pre: ['Des cris dans les fourrés, puis des pierres qui volent.', 'L\'ennemi surgit à l\'aube, le visage peint en blanc.'], ant: ['Des guerriers sortent du bois en hurlant.', 'Des trompes de guerre résonnent dans la vallée.'], rom: ['Les barbares attaquent par surprise, au milieu de la marche.'], med: ['Des cavaliers ennemis surgissent au galop.', 'Le tocsin sonne : l\'ennemi est aux portes.'], mod: ['Des coups de feu éclatent dans le brouillard.', 'Un tambour ennemi bat la charge, tout près.'], ind: ['Des fusées éclairantes illuminent le no man\'s land.', 'Les obus commencent à tomber, de plus en plus près.', 'Des sifflets retentissent de l\'autre côté.'], now: ['Le premier véhicule saute. Des tirs partent des collines.', 'La radio grésille : contact, contact.'], fut: ['Ton radar affiche une centaine de signatures hostiles.', 'Tous tes écrans virent au rouge en même temps.'] })[s] || ['Le combat commence.']);
ev({ id: 'gu_bat', title: 'Au combat', if: s => !!s.p.mil && !s.p.mil.pend,
  t: (s, c) => batText(c),
  c: STY_ORDER.map(st => [(s, c) => `${styLabel(c, st)} (${STY_HINT[st]})`, (s, c) => batResolve(c, st), (s, c) => batMode(c) === 'fight' && batStyles(c).includes(st)])
    .concat([['Suivre les nouvelles', (s, c) => { const { b } = batCtx(c); if (b && S.p.mil && S.p.mil.g) S.p.mil.g.bat.push({ n: b.n, y: yearNow(), r: 'x' }); return ['Tu lis les communiqués et tu comptes les absents.', 'n']; }, (s, c) => batMode(c) === 'news']]) });

/* Les conséquences, pour toi */
const DEATH_STY = { pre: () => [`${G('transpercé', 'transpercée')} par une sagaie.`, 'd\'un coup de hache de pierre.'], ant: () => ['d\'un coup d\'épée en pleine mêlée.', 'sous une volée de javelots.'], rom: () => ['sous une volée de pilums.', 'd\'un coup de francisque.'],
  med: () => ['d\'un carreau d\'arbalète en pleine poitrine.', 'sous les sabots de la cavalerie.', 'd\'un coup de masse d\'armes.'], mod: () => [`${G('emporté', 'emportée')} par un boulet de canon.`, 'd\'une balle de mousquet en plein cœur.', 'à la baïonnette.'],
  ind: () => [`${G('fauché', 'fauchée')} par une mitrailleuse.`, 'sous un obus.', 'd\'une balle en pleine tête.'], now: () => ['d\'une rafale de fusil d\'assaut.', 'sur un engin explosif.', 'sous un tir de mortier.'], fut: () => [`${G('pulvérisé', 'pulvérisée')} par un drone kamikaze.`, 'd\'une décharge de plasma.'] };
const AIR_DEATH = () => ['abattu en flammes.', 'aux commandes de ton avion, en vrille.'];
const WOUND_L = { pre: ['Une sagaie t\'a entaillé la cuisse. Le chaman mâche des herbes et crache dans la plaie.'], ant: ['Un coup d\'épée t\'a ouvert le bras. On cautérise au fer rouge.'], rom: ['Un javelot t\'a traversé l\'épaule. Un médecin grec recoud la plaie avec du fil de lin et du vin.'],
  med: ['Un carreau d\'arbalète s\'est fiché dans ton épaule. Le barbier l\'arrache avec une tenaille.', 'Un coup de masse a cabossé ton casque, et ta tête avec.'], mod: ['Une balle de mousquet dans la jambe. Le chirurgien parle d\'amputer, puis se ravise.', 'Un éclat de mitraille t\'a entaillé le visage.'],
  ind: ['Un éclat d\'obus dans l\'épaule. On t\'évacue vers une ambulance de l\'arrière.', 'Une balle dans la jambe. Tu boiteras un peu, toute ta vie.', 'Un shrapnel t\'a arraché un bout d\'oreille.'], now: ['Une balle a traversé ton gilet au niveau de l\'épaule. Évacuation en hélicoptère.', 'Le souffle d\'une explosion t\'a projeté contre un mur.'],
  fut: ['Ton exosquelette a absorbé l\'essentiel du choc. L\'essentiel, pas tout.', 'Une décharge de plasma t\'a brûlé le bras.'] };
const EXPLOIT = { pre: ['Tu as abattu le champion du clan ennemi d\'un seul coup.', 'Tu as ramené trois prisonniers et un bison.'], ant: ['Tu as tué le chef ennemi en combat singulier, devant les deux armées.'], rom: ['Tu as sauvé un citoyen romain au milieu de la mêlée.', 'Tu as été le premier à franchir le rempart ennemi.'],
  med: ['Tu as capturé un chevalier ennemi : sa rançon vaut une ferme.', 'Tu as tenu la brèche seul pendant que les autres reculaient.'], mod: ['Tu as pris un drapeau ennemi au milieu de la fumée.', 'Tu as enlevé une batterie de canons ennemie avec trois camarades.'],
  ind: ['Tu as fait taire un nid de mitrailleuses à la grenade.', 'Tu as ramené vingt prisonniers à toi seul.', 'Tu as tenu ta position seul toute une nuit.'], now: ['Tu as sorti trois camarades blessés d\'un véhicule en flammes, sous le feu.', 'Tu as repéré l\'embuscade avant tout le monde et sauvé ta section.'],
  fut: ['Tu as pris le contrôle d\'un robot ennemi et tu l\'as retourné contre les siens.', 'Tu as détruit un croiseur ennemi avec un seul missile.'] };
function batResolve(c, st) {
  const { p, M, W, g, b, s, k } = batCtx(c), A = ARMS[g.arm] || ARMS.inf, S0 = STY[st], y = yearNow(), r = b ? resOf(W, b.r) : 'd', off = rkOff(g);
  const rf = b ? (r === 'l' ? 1.35 : r === 'd' ? 1.1 : .85) : .45, kf = { att: 1.15, def: .9, siege: 1, naval: 1, air: 1, debarq: 1.3, guerilla: .8, cyber: .3 }[k] || 1;
  const vet = Math.min(.3, g.bat.length * .03);
  const pd = W.ld * rf * kf * S0.d * A.r * (1.2 - hid('luck') / 250) * (g.rk >= off ? .75 : 1) * (g.pos === 'arriere' ? .4 : 1) * (1 - vet) * (st === 'feu' && g.arm !== 'art' ? 1.4 : 1);
  const pw = Math.min(.55, pd * 3 * S0.w + .03), pc = (b && r === 'l' ? .06 : .015) * S0.c;
  const xp = S0.x * (.6 + (p.st.health - 50) / 160 + ((p.ath || 50) - 50) / 200 + (hid('will') - 50) / 220 + luck() * .4 + (g.mor - 50) / 250);
  const bn = b ? b.n : c.k || 'un accrochage';
  g.bat.push({ n: bn, y, r: b ? r : 'e' });
  g.tr += (b ? 2 : 1) + (st === 'tete' || st === 'mener' || st === 'sauver' ? 1 : 0);
  g.mor = clamp(g.mor - rnd(2, 7) * (r === 'l' ? 1.4 : r === 'w' ? .6 : 1) + (r === 'w' && b ? 4 : 0));
  const head = styHead(c, st);
  const outcome = b ? (r === 'w' ? 'Victoire.' : r === 'l' ? 'Défaite.' : 'Le soir, personne n\'a vraiment gagné.') : '';
  /* La mort */
  if (chance(pd)) { mpf(W); g.died = 1; const at = b ? b.at : ''; die(gfix(`${at ? at + ', ' : ''}${pick(g.arm === 'air' && (k === 'air' || st === 'duel') ? AIR_DEATH() : (DEATH_STY[s] || DEATH_STY.ind)())}`)); return [`${head} Puis plus rien.`, 'x']; }
  /* La capture */
  if (chance(pc) && st !== 'fuir') { g.pos = 'pow'; g.cap = (g.cap || 0) + 1; fx({ happy: -15 }); g.mor = clamp(g.mor - 15); return [`${head} ${outcome} ${powTxt(s, W)}`.replace('  ', ' '), 'b']; }
  /* La fuite et la planque */
  if (st === 'fuir' || st === 'planque') {
    g.glo = Math.max(0, g.glo + S0.g); g.emb++;
    if (chance(st === 'fuir' ? .45 : .28)) {
      g.mor = clamp(g.mor - 8); g.glo = Math.max(0, g.glo - 10);
      if (W.grp === 'ww1' && y <= 1917 && chance(.05)) { die(gfix('fusillé pour l\'exemple, pour abandon de poste devant l\'ennemi.')); return [`${head} Ton sergent t'a vu. Conseil de guerre.`, 'x']; }
      return [`${head} ${outcome} ${s === 'pre' || s === 'ant' ? 'Les autres guerriers t\'ont vu. Au feu du soir, on ne te passe plus la viande.' : 'Ton sergent t\'a vu. Corvées, mépris, et menace de conseil de guerre.'}`, 'b'];
    }
    if (chance(pw * .6)) { warWound(W, s, false); return [`${head} ${outcome} Ça ne t'a pas protégé de tout : ${lc1(pick(WOUND_L[s] || WOUND_L.ind))}`, 'b']; }
    return [`${head} ${outcome} Tu t'en sors sans une égratignure. Personne ne sait ce que tu as fait, sauf toi.`, 'n'];
  }
  if (st === 'rendre') { g.pos = 'pow'; g.cap = (g.cap || 0) + 1; fx({ happy: -12 }); return [`${head} ${powTxt(s, W)}`, 'b']; }
  /* La blessure */
  let txt = `${head} ${outcome}`, tone = r === 'w' ? 'g' : r === 'l' ? 'b' : 'n';
  if (chance(pw)) { const wt = warWound(W, s, chance(.35)); txt += ` ${wt}`; tone = 'b'; if (g.ref) return [txt, 'b']; }
  /* Le coup d'éclat */
  let gl = S0.g * A.g * (b ? 1 : .5) * (r === 'w' ? 1.2 : 1);
  if (g.pos !== 'hosp' && chance(xp)) {
    gl += 18; g.mor = clamp(g.mor + 10); fx({ happy: 8 }); p.fame = clamp((p.fame || 0) + 2);
    if (g.arm === 'air' && (st === 'duel')) { g.ace++; txt += ` Tu as abattu un appareil ennemi.${g.ace >= 5 && !g.aceSaid ? ' Cinq victoires : tu es un as. Les journaux publient ta photo.' : ''}`; if (g.ace >= 5) { g.aceSaid = 1; p.fame = clamp(p.fame + 6); } }
    else txt += ` ${pick(EXPLOIT[s] || EXPLOIT.ind)}`;
    if (chance(.6)) txt += warMedal(W, chance(.25) ? 3 : chance(.5) ? 2 : 1);
    if (g.rk < off - 1 || (g.rk < rkList(g).length - 1 && chance(.4))) { if (chance(.3)) txt += warPromote(true); }
    tone = 'big';
  } else if (tone !== 'b') txt += ` ${pick(SURVIVE[s] || SURVIVE.ind)}`;
  g.glo = Math.max(0, g.glo + gl);
  if (!txt.includes('promu')) txt += warPromote();
  if (g.pos === 'front' && !S.dead && chance(.3)) { const tw = twistFor(c); if (tw) queue('gu_twist', { w: c.w, b: c.b, k: tw }); }
  return [txt.replace(/  +/g, ' '), tone];
}
const SURVIVE = { pre: ['Tu rentres au camp couvert de boue et du sang des autres.'], ant: ['Tu t\'en sors avec ton bouclier fendu et tes deux bras.'], rom: ['Le soir, tu nettoies ton glaive en silence.'], med: ['Tu t\'en sors avec des bleus partout sous ta cotte de mailles.'],
  mod: ['Tu t\'en sors noir de poudre, la voix cassée d\'avoir crié.', 'Le soir, tu manges ta soupe sans pouvoir arrêter de trembler.'], ind: ['Tu t\'en sors sans une égratignure. Tes mains tremblent encore le soir.', 'Tu as perdu ton casque et deux copains. Pas la vie.'], now: ['Tout le monde rentre. Cette fois.', 'Le debriefing dure trois heures. Tu ne dors pas de la nuit.'], fut: ['Ton exosquelette affiche 34 % d\'intégrité. Toi, à peu près autant.'] };
function styHead(c, st) {
  const { s, g } = batCtx(c);
  return ({ tete: s === 'ind' || s === 'now' ? 'Tu pars le premier, en hurlant pour te donner du courage.' : 'Tu t\'élances au premier rang, en hurlant.', mener: 'Tu te lèves et tu entraînes tes hommes derrière toi.', duel: 'Tu plonges sur l\'ennemi, le doigt sur la détente.',
    sauver: 'Tu vas chercher les blessés un par un, sous le feu.', feu: 'Tu tires sans relâche jusqu\'à ne plus rien entendre.', poste: 'Tu restes à ton poste pendant que tout tremble autour de toi.', suivre: 'Tu avances avec les autres, la peur au ventre.',
    tenir: 'Tu restes à couvert et tu fais ton travail.', planque: 'Tu te fais tout petit pendant que les autres se battent.', rendre: 'Tu lèves les mains.', fuir: 'Tu cours sans te retourner.' })[st].replace('tout petit', G('tout petit', 'toute petite'));
}
const powTxt = (s, W) => ({ pre: 'Le clan ennemi te garde ligoté à un arbre. On parle de t\'échanger contre des peaux.', ant: 'Te voilà prisonnier, promis à l\'esclavage. On te vendra peut-être sur un marché de Rome.', rom: 'Les barbares te gardent en vie : un légionnaire, ça s\'échange.', med: 'Fait prisonnier. Si ta famille paie une rançon, tu rentreras. Sinon…',
  mod: 'Fait prisonnier. On te parque dans une église avec des centaines d\'autres.', ind: 'Encerclé. Tu dois te rendre. Direction un camp de prisonniers, derrière les barbelés.', now: 'Capturé. Tes ravisseurs filment une vidéo avec toi.', fut: 'Ton exosquelette est désactivé à distance. Tu es prisonnier.' })[s].replace(/prisonnier\b/g, G('prisonnier', 'prisonnière')).replace(/Fait\b/, G('Fait', 'Faite')).replace(/Encerclé\b/, G('Encerclé', 'Encerclée')).replace(/Capturé\b/, G('Capturé', 'Capturée')).replace(/ligoté\b/, G('ligoté', 'ligotée'));
/* Les blessures : de l'éraflure à la gueule cassée */
function warWound(W, s, heavy) {
  const p = S.p, g = warG(), y = yearNow();
  g.wnd++; g.mor = clamp(g.mor - 6); g.tr += heavy ? 3 : 1;
  let t = pick(WOUND_L[s] || WOUND_L.ind);
  fx({ health: -(heavy ? rnd(20, 34) : rnd(8, 15)), happy: -5 });
  g.pos = 'hosp'; g.hosp = heavy ? rnd(3, 8) : rnd(1, 2);
  if (heavy && (s === 'ind' || s === 'now' || s === 'mod')) {
    const V = p.vet = p.vet || { wars: [] };
    const gas = W.grp === 'ww1' && y >= 1915 && W.cc !== 'US' && chance(.35);
    if (gas) { t = 'Les gaz t\'ont brûlé les poumons. Tu tousses du sang pendant des semaines, aveugle sous tes bandages.'; if (typeof hpNew === 'function' && !(p.hp && p.hp.c.some(c => c.k === 'poumons'))) { hpNew('poumons'); const c = HP().c[HP().c.length - 1]; if (c && !c.kn) { c.kn = true; c.dy = y; } } }
    else if (s === 'ind' && y < 1950 && chance(.3)) { V.gc = 1; fx({ looks: -30 }); t = 'Un éclat t\'a emporté une partie du visage. Des chirurgiens te reconstruisent avec des greffes et du courage. Tu fais désormais partie des « gueules cassées ».'; }
    else if (chance(.25)) { V.amp = pick(['jambe', 'bras']); t = V.amp === 'jambe' ? 'Ta jambe gauche n\'a pas pu être sauvée. Tu apprends à marcher avec une jambe de bois.' : 'Ton bras droit n\'a pas pu être sauvé. Tu apprends à écrire de la main gauche.'; }
    if (chance(.35) || V.amp || V.gc) { g.ref = 1; endService('blesse'); return `${t} Tu es ${G('réformé', 'réformée')} : pour toi, la guerre est finie.`; }
  }
  if (p.country === 'US' && y >= 1917 && !g.med.includes('le Purple Heart')) g.med.push('le Purple Heart');
  return `${t} ${heavy ? `Plusieurs mois d'hôpital.` : 'Quelques semaines à l\'hôpital.'}`;
}
/* Les décorations, selon l'époque et le pays */
function medalName(W, tier) {
  const p = S.p, y = yearNow(), s = wSty(W), cc = W.cc === 'ALL' ? p.country : frArmy(W) ? 'FR' : W.cc, g = warG(), off = g.rk >= rkOff(g);
  if (s === 'fut') return ['un badge holographique de bravoure', 'l\'étoile de l\'Union', 'la Comète d\'or'][tier - 1];
  if (s === 'pre') return ['une parure de dents de loup', 'un collier de griffes d\'ours', 'la peau du lion des cavernes'][tier - 1];
  if (s === 'ant') return ['un bracelet de bronze', 'un torque d\'or', 'les honneurs du chef, devant toute la tribu'][tier - 1];
  if (s === 'rom') return ['des phalères d\'argent', 'des bracelets d\'honneur', 'la couronne civique'][tier - 1];
  if (s === 'med') return ['une part du butin', 'la rançon d\'un chevalier capturé', 'l\'adoubement sur le champ de bataille'][tier - 1];
  if (cc === 'FR') {
    if (y < 1792) return ['une gratification du roi', 'une pension royale', off && y >= 1693 ? 'la croix de Saint-Louis' : 'les félicitations du roi en personne'][tier - 1];
    if (y < 1802) return ['une citation à l\'ordre de l\'armée', 'un fusil d\'honneur', 'un sabre d\'honneur'][tier - 1];
    const cg = y >= 1915 && y <= 1918 ? 'la croix de guerre' : y >= 1939 && y <= 1945 ? 'la croix de guerre 39-45' : (y >= 1956 && y <= 1962) || y >= 1993 ? 'la croix de la Valeur militaire' : y >= 1921 && y < 1956 ? 'la croix de guerre des théâtres d\'opérations extérieurs' : 'une citation à l\'ordre de l\'armée';
    if (tier === 3) return W.id === 'fl' && chance(.4) ? 'la croix de la Libération' : 'la Légion d\'honneur';
    if (tier === 2) return !off && y >= 1852 ? 'la Médaille militaire' : cg === 'une citation à l\'ordre de l\'armée' ? 'la Légion d\'honneur' : `${cg} avec palme`;
    return cg;
  }
  if (cc === 'GB' || cc === 'CA' || cc === 'AU') return [y >= 1914 ? 'une citation dans les dépêches' : 'une mention dans les dépêches', y >= 1914 ? (off ? 'la Military Cross' : 'la Military Medal') : 'une médaille de campagne', y >= 1856 ? 'la Victoria Cross' : 'les félicitations du duc de Wellington'][tier - 1];
  if (cc === 'US') return ['une citation', y >= 1932 ? 'la Silver Star' : y >= 1918 ? 'la Distinguished Service Cross' : 'une citation du Congrès', y >= 1862 ? 'la Medal of Honor' : 'le Badge du mérite militaire'][tier - 1];
  if (cc === 'DE') return y >= 1813 ? ['une citation', 'la croix de fer de 2e classe', 'la croix de fer de 1re classe'][tier - 1] : ['une gratification', 'une médaille de bravoure', off ? 'l\'ordre Pour le Mérite' : 'une médaille d\'or de bravoure'][tier - 1];
  if (cc === 'JP') return ['une citation', 'une médaille de bravoure', y >= 1890 && y <= 1947 ? 'l\'ordre du Milan d\'or' : 'la plus haute décoration militaire'][tier - 1];
  if (cc === 'ES') return ['une citation', 'une médaille de bravoure', 'la Laureada de San Fernando'][tier - 1];
  if (cc === 'BE') return ['une citation', y >= 1915 ? 'la croix de guerre belge' : 'une médaille de bravoure', 'l\'ordre de Léopold'][tier - 1];
  return ['une citation', 'une médaille de bravoure', 'la plus haute décoration militaire du pays'][tier - 1];
}
function warMedal(W, tier) {
  const p = S.p, g = warG(), m = medalName(W, tier), y = yearNow();
  if (g.med.includes(m)) { if (tier > 1) return warMedal(W, tier - 1); g.glo += 4; return ''; }
  g.med.push(m); g.glo += tier * 6; p.fame = clamp((p.fame || 0) + tier * 3); fx({ happy: 4 + tier * 2 });
  if (m === 'la Légion d\'honneur') { const h = p.hon = p.hon || {}; if (!h.lh) { h.lh = 1; h.lhY = y; } }
  if (m === 'l\'adoubement sur le champ de bataille' && p.gender === 'M' && !isNoble() && typeof grantNoble === 'function') { grantNoble(1, 'adoubement', null); return ' Ton seigneur te touche l\'épaule du plat de son épée : te voilà chevalier, et noble.'; }
  if (tier === 3) { p.vet = p.vet || { wars: [] }; p.vet.top = 1; }
  return ` On te décerne ${m}.`;
}

/* ---------- Les rebondissements ---------- */
function twistFor(c) {
  const { W, g, s, b } = batCtx(c), y = yearNow(), off = rkOff(g), L = ['cam', 'ennemi', 'ami'];
  if (g.rk < off && s !== 'fut') L.push('chef');
  if ((s === 'mod' || s === 'med' || s === 'rom') && b) L.push('drapeau');
  if (W.grp === 'ww1' && y >= 1915 && g.arm !== 'air' && g.arm !== 'nav') L.push('gaz', 'gaz');
  if (s === 'ind' || s === 'now') L.push('prison');
  if (s !== 'fut' && s !== 'now') L.push('butin');
  if (W.id === 'algerie' && y >= 1957) L.push('torture');
  if (g.mor < 40) L.push('deserteur');
  return pick(L);
}
const tName = () => npc('M', 18, 30).first;
ev({ id: 'gu_twist', title: 'Dans la bataille', if: s => !!s.p.mil && !!s.p.mil.g && s.p.mil.g.pos === 'front' && !s.p.mil.g.end,
  init: () => ({}),
  t: (s, c) => { c.nm = c.nm || tName(); const W = wGet(c.w), st = wSty(W); return ({
    cam: st === 'ind' ? `Ton copain ${c.nm} est tombé dans le no man's land, à vingt mètres. Il t'appelle par ton prénom.` : `${c.nm}, ton camarade de toujours, est à terre au milieu des combats. Il t'appelle.`,
    ennemi: st === 'pre' ? 'Un guerrier ennemi blessé rampe vers toi, désarmé. Il te regarde sans rien dire.' : `Un soldat ennemi blessé te supplie dans une langue que tu ne comprends pas. Il a l'âge de ton petit frère.`,
    ami: `${c.nm} meurt dans tes bras en te donnant l'adresse de sa mère.`,
    chef: st === 'pre' || st === 'ant' ? 'Le chef de guerre est tombé. Les guerriers hésitent et regardent autour d\'eux.' : 'Ton officier vient de tomber. Personne ne donne plus d\'ordres, et l\'ennemi avance.',
    drapeau: st === 'rom' ? 'L\'aigle de la légion est tombée dans la boue, au milieu des ennemis. Perdre l\'aigle, c\'est le déshonneur absolu.' : 'Le porte-drapeau est tombé. Le drapeau du régiment traîne dans la boue, l\'ennemi s\'en approche.',
    gaz: 'Une odeur de chlore et de moutarde. Le nuage jaune glisse vers ta tranchée. « Les gaz ! Les gaz ! »',
    prison: 'Un sergent veut abattre les prisonniers qu\'on vient de faire, « parce qu\'on n\'a pas le temps de s\'en occuper ».',
    butin: st === 'pre' ? 'Le camp ennemi est à vous : des peaux, des silex, des réserves de viande séchée.' : 'Le village ennemi est pris. Autour de toi, les autres commencent à piller les maisons.',
    torture: 'Ton capitaine veut qu\'on fasse parler un prisonnier « par tous les moyens ». Il te regarde.',
    deserteur: `${c.nm} te prend à part : il veut déserter cette nuit. Il te propose de venir avec lui.`
  })[c.k]; },
  c: [
    ['Aller le chercher sous le feu', (s, c) => twCam(c, 1), (s, c) => c.k === 'cam'], ['Rester à couvert', (s, c) => twCam(c, 0), (s, c) => c.k === 'cam'],
    ['Lui donner à boire', () => { const g = warG(); g.tr = Math.max(0, g.tr - 1); fx({ happy: 3 }); return ['Tu lui tends ta gourde. Il te montre la photo de sa fiancée. Vous restez là un moment, sans vous comprendre, et en vous comprenant très bien.', 'n']; }, (s, c) => c.k === 'ennemi'],
    ['Le faire prisonnier', () => { const g = warG(); g.glo += 4; return ['Tu le ramènes dans tes lignes. Il te remercie à chaque pas.', 'n']; }, (s, c) => c.k === 'ennemi'],
    ['Passer ton chemin', () => { warG().tr += 1; return ['Tu passes ton chemin. Son regard, lui, ne passera pas.', 'n']; }, (s, c) => c.k === 'ennemi'],
    ['Écrire à sa mère', (s, c) => { fx({ happy: -4 }); warG().tr += 1; return [`Tu écris à la mère de ${c.nm}. Tu lui dis qu'il n'a pas souffert. Ce n'est pas vrai.`, 'n']; }, (s, c) => c.k === 'ami'],
    ['Garder sa montre en souvenir', (s, c) => { warG().tr += 2; return [`Tu gardes la montre de ${c.nm}. Elle s'est arrêtée à l'heure de sa mort. Tu ne la remonteras jamais.`, 'n']; }, (s, c) => c.k === 'ami'],
    ['Prendre le commandement', (s, c) => twChef(c, 1), (s, c) => c.k === 'chef'], ['Attendre les ordres', (s, c) => twChef(c, 0), (s, c) => c.k === 'chef'],
    ['Sauver le drapeau', (s, c) => twDrap(c, 1), (s, c) => c.k === 'drapeau'], ['Sauver ta peau', (s, c) => twDrap(c, 0), (s, c) => c.k === 'drapeau'],
    ['Enfiler ton masque à gaz en vitesse', (s, c) => twGaz(c, 1), (s, c) => c.k === 'gaz' && yearNow() >= 1916], ['Plaquer un mouchoir mouillé sur ton nez', (s, c) => twGaz(c, 0), (s, c) => c.k === 'gaz'],
    ['T\'interposer', () => { const g = warG(); if (chance(.75)) { g.tr = Math.max(0, g.tr - 2); return ['Tu te plantes devant les prisonniers. Le sergent te fixe longtemps, puis baisse son arme. Tu as fait ce qu\'il fallait.', 'g']; } g.glo = Math.max(0, g.glo - 8); return ['Tu t\'interposes. Les prisonniers sont épargnés, mais le sergent te fait payer ton insolence pendant des mois.', 'n']; }, (s, c) => c.k === 'prison'],
    ['Détourner les yeux', () => { warG().tr += 4; fx({ happy: -6 }); return ['Tu regardes ailleurs. Les coups de feu, tu les entendras toute ta vie.', 'b']; }, (s, c) => c.k === 'prison'],
    ['Piller avec les autres', () => { const m = Math.round(rnd(200, 1500) * crimeScale()); fx({ money: m }); warG().tr += 1; return [`Tu remplis ton sac comme les autres : ${fmt(m)} de butin. Une vieille femme te regarde faire depuis sa porte.`, 'n']; }, (s, c) => c.k === 'butin'],
    ['Refuser de piller', () => { fx({ happy: 2 }); return ['Tu laisses les autres faire. Tu partages ton pain avec une famille terrée dans sa cave.', 'g']; }, (s, c) => c.k === 'butin'],
    ['Refuser', () => { const g = warG(); g.glo = Math.max(0, g.glo - 8); g.tr = Math.max(0, g.tr - 2); return ['Tu refuses. Ton capitaine te traite de mauviette devant tout le monde. Ta conscience, elle, te laisse dormir.', 'n']; }, (s, c) => c.k === 'torture'],
    ['Obéir', () => { warG().tr += 7; fx({ happy: -10 }); return ['Tu obéis. Tu ne raconteras jamais cette nuit-là, à personne. Elle, elle te racontera à toi, toutes les nuits.', 'b']; }, (s, c) => c.k === 'torture'],
    ['Partir avec lui', () => { const r = deserter(); return r; }, (s, c) => c.k === 'deserteur'],
    ['Le laisser partir seul', (s, c) => [chance(.5) ? `${c.nm} disparaît dans la nuit. Tu ne sauras jamais s'il est arrivé quelque part.` : `${c.nm} est repris à l'aube. Tu fais semblant de ne pas le connaître.`, 'n'], (s, c) => c.k === 'deserteur'],
    ['Le dénoncer', (s, c) => { const g = warG(); g.glo += 3; g.tr += 2; return [`Tu préviens le sergent. ${c.nm} est arrêté avant d'avoir franchi le parapet. Il ne te regarde plus.`, 'n']; }, (s, c) => c.k === 'deserteur']
  ] });
function twCam(c, go) {
  const g = warG(), W = wGet(c.w);
  if (!go) { g.tr += 2; g.mor = clamp(g.mor - 5); return [`Tu restes à couvert. Les appels de ${c.nm} s'arrêtent à l'aube.`, 'b']; }
  if (chance(W.ld * 1.5)) { mpf(W); die(gfix(`en allant chercher ${c.nm}, un camarade blessé, sous le feu ennemi.`)); return ['…', 'x']; }
  g.glo += 12; g.mor = clamp(g.mor + 6);
  const fr = addRel(Object.assign(npc('M', S.p.age - 3, S.p.age + 3), { first: c.nm, type: 'friend', rel: 85 }));
  return [`Tu rampes sous les balles et tu ramènes ${c.nm} sur ton dos. Il te doit la vie, et il ne l'oubliera jamais.${warMedal(W, chance(.3) ? 2 : 1)}`, 'big'];
}
function twChef(c, go) {
  const g = warG(), W = wGet(c.w);
  if (!go) return ['Tu attends les ordres. Ils n\'arrivent pas. On recule en désordre.', 'n'];
  if (chance(W.ld * 1.2)) { mpf(W); die(gfix('en prenant le commandement après la mort de ton officier.')); return ['…', 'x']; }
  g.glo += 14; return [`Tu te lèves, tu cries des ordres, et ils te suivent. La position tient.${warPromote(true)}`, 'big'];
}
function twDrap(c, go) {
  const g = warG(), W = wGet(c.w);
  if (!go) { g.glo = Math.max(0, g.glo - 4); return ['Tu sauves ta peau. Le drapeau, lui, est perdu. Le régiment ne te le pardonnera pas.', 'b']; }
  if (chance(W.ld * 1.6)) { mpf(W); die(gfix('en sauvant le drapeau du régiment, au milieu des ennemis.')); return ['…', 'x']; }
  g.glo += 16; return [`Tu arraches le drapeau aux mains ennemies et tu le ramènes, déchiré, troué, mais sauvé.${warMedal(W, 2)}`, 'big'];
}
function twGaz(c, mask) {
  const p = S.p;
  if (chance(mask ? .8 + luck() / 5 : .5)) return [mask ? 'Le masque tient. Tu respires ton propre souffle, les yeux qui piquent, pendant des heures.' : 'Ça pique, ça brûle, mais ça passe. Tu craches tes poumons pendant deux jours.', 'n'];
  const W = wGet(c.w), t = warWound(W, 'ind', false);
  if (typeof hpNew === 'function' && !(p.hp && p.hp.c.some(x => x.k === 'poumons'))) { hpNew('poumons'); const x = HP().c[HP().c.length - 1]; if (x && !x.kn) { x.kn = true; x.dy = yearNow(); } }
  return [`${G('Gazé', 'Gazée')}. Les yeux brûlés, les poumons en feu. ${t}`, 'b'];
}

/* ---------- La fin de la guerre, pour toi ---------- */
ev({ id: 'gu_retour', title: 'Le retour', keep: true,
  t: (s, c) => retourText(c),
  c: [
    ['Rentrer chez toi', (s, c) => warHomecoming(c, 'home')],
    ['Rester dans l\'armée et en faire ton métier', (s, c) => warHomecoming(c, 'stay'), (s, c) => !!s.p.mil && !!s.p.mil.g && !s.p.mil.g.ref && s.p.age <= 45 && !!wGet(c.w) && !wGet(c.w).neutral && s.p.mil.g.pos !== 'pow' && ['mod', 'ind', 'now'].includes(wSty(wGet(c.w))) && !s.p.mil.legion],
    ['Rengager dans la Légion', (s, c) => warHomecoming(c, 'legion'), (s, c) => !!s.p.mil && !!s.p.mil.legion && s.p.age <= 45],
    ['Écrire tes mémoires de guerre', (s, c) => warHomecoming(c, 'book'), (s, c) => !!s.p.mil && !!s.p.mil.g && s.p.mil.g.glo >= 60 && !!s.p.lit]
  ] });
function retourText(c) {
  const p = S.p, M = p.mil, W = wGet(c.w), g = M && M.g;
  if (!M || !g) return 'Fin de ton service.';
  const r = W ? resOf(W, W.res) : 'd', y = yearNow();
  const end = !W ? (M.legion ? 'Ton contrat avec la Légion arrive à son terme.' : '') : c.why === 'blesse' ? 'Ta blessure te renvoie à la vie civile.' : c.why === 'fin' ? (M.legion ? 'Ton contrat avec la Légion arrive à son terme.' : W.mob && W.mob.p ? 'Ta levée est terminée : on te renvoie chez toi.' : 'Ton temps de service est terminé.') : W.civ ? `${cap1(W.n)} est finie. ${r === 'w' ? `Ton camp, ${campOf(W)}, a gagné.` : `Ton camp, ${campOf(W)}, a perdu.`}` : W.neutral ? 'Le danger est passé. On te renvoie dans tes foyers.' : `${cap1(W.n)} est finie : ${r === 'w' ? 'victoire.' : r === 'l' ? 'défaite.' : 'ni vraiment gagnée, ni vraiment perdue.'}${W.id === 'colonies_pt' ? ' À Lisbonne, les soldats ont mis des œillets dans le canon de leurs fusils : c\'est la révolution des Œillets.' : ''}`;
  const pow = g.pos === 'pow' ? ` Tu sors de captivité, maigre comme un clou.` : '';
  const sum = W && !W.neutral ? ` ${g.bat.filter(x => x.r !== 'x').length} combat${g.bat.length > 1 ? 's' : ''}, ${g.wnd} blessure${g.wnd > 1 ? 's' : ''}${g.med.length ? `, ${g.med.length} décoration${g.med.length > 1 ? 's' : ''}` : ''}. Tu finis ${lc1(rkName(g))}.` : '';
  return `${end}${pow}${sum}`;
}
function warHomecoming(c, how) {
  const p = S.p, M = p.mil; if (!M) return ['Tu rentres.', 'n'];
  const W = wGet(c.w), g = M.g || warG(), y = yearNow();
  if (W && !W.neutral) warVetRecord(W, g);
  let t = '';
  if (how === 'legion') { M.war = null; g.end = 0; g.pos = 'front'; g.done = {}; M.m = 5; M.n = `${rkName(g, null)} de la Légion`; return ['Tu signes pour cinq ans de plus. La Légion est ta seule famille, maintenant.', 'n']; }
  p.mil = null;
  if (how === 'stay') {
    const lv = g.rk >= 8 ? 4 : g.rk >= 5 ? 3 : g.rk >= 2 ? 2 : g.rk >= 1 ? 1 : 0, title = rkName(g, W);
    if (p.job && p.flags.jobWar) { p.job = null; p.flags.jobWar = 0; }
    p.job = { id: 'armee', title, salary: Math.round(24000 * C().sal * (1 + lv * .35) / 100) * 100, perf: 60, yrs: 0, lvl: Math.min(4, lv), lvlYrs: 0, cat: 'securite' };
    fx({ happy: 4 }); return [`Tu restes dans l'armée, avec ton grade de ${lc1(title)}. La guerre est devenue ton métier.`, 'n'];
  }
  if (p.job && p.flags.jobWar) { p.flags.jobWar = 0; if (chance(.65)) { p.job.paused = false; t = ` Tu retrouves ton poste de ${lc1(p.job.title)}.`; } else { t = ` Ton poste de ${lc1(p.job.title)} a été donné à quelqu'un d'autre.`; p.job = null; } }
  fx({ happy: W && resOf(W, W.res) === 'w' ? 14 : 8 });
  warTrauma(g);
  if (how === 'book') { const m = Math.round(rnd(2000, 12000) * polPay()); fx({ money: m }); p.fame = clamp((p.fame || 0) + 8); t += ` Tes souvenirs de guerre se vendent bien : ${fmt(m)}. On t'invite à parler dans les écoles.`; }
  const home = W && W.grp === 'ww1' && W.cc === 'FR' ? 'Tu rentres au village. Il manque des hommes à chaque table. Toi, tu es là, et tu ne sais pas encore quoi en faire.' : W && W.neutral ? 'Tu rends ton fusil à l\'arsenal. Enfin, tu le ramènes dans ton placard.' : pick(['Tu rentres chez toi. Le monde a continué sans toi, et il te regarde bizarrement.', 'Ta famille t\'attend sur le quai. Tu as changé, eux aussi.']);
  return [`${home}${t}`, 'big'];
}
function warVetRecord(W, g) {
  const p = S.p, V = p.vet = p.vet || { wars: [] };
  V.wars.push({ id: W.id, n: W.n, y0: g.y0, y1: yearNow(), rk: rkName(g, W), med: g.med.slice(), bat: g.bat.filter(x => x.r !== 'x').length, wnd: g.wnd, res: resOf(W, W.res), cc: W.cc, grp: W.grp || W.id, emb: g.emb || 0 });
  V.med = (V.med || []).concat(g.med.filter(m => !(V.med || []).includes(m)));
  V.tr = (V.tr || 0) + g.tr; V.ace = Math.max(V.ace || 0, g.ace || 0);
  if (g.rk >= rkList(g, W).length - 2 && rkKey(g, W) !== 'pre') V.gen = 1;
  if (V.med.length >= 3) V.top = 1;
}
/* ---------- Le front intérieur : rationnement, bombardements, occupation, sièges, pillages ---------- */
function warHome(W) {
  const p = S.p, y = yearNow(), H = W.home || {};
  if (p.age < 3 || S.dead) return;
  const inRange = r => r && y >= r[0] && y <= r[1];
  const siege = H.siege && p.city === H.siege.c && ym() >= YM(H.siege.from) && ym() <= YM(H.siege.to);
  if (siege) {
    fx({ happy: -2, health: -1 });
    if (chance(.02)) { die(gfix(pick(['de faim, pendant le siège.', 'sous un obus, en allant chercher de l\'eau.', 'de froid, pendant le siège.']))); return; }
    if (chance(.06) && !lim('ev_siege', 2)) say(pick([`Le siège ${deArt(H.siege.c)} s'éternise. On mange ce qu'on trouve : rats, cuir bouilli, racines.`, `Les bombardements du siège continuent. Tu dors à la cave, par habitude plus que par prudence.`, `La ration du jour : un quignon de pain noir et de l'eau trouble. Tu rêves de pain blanc.`]), 'b', 'Siège');
  }
  const bombed = inRange(H.bomb) && (!H.bombC || H.bombC.includes(p.city));
  if (bombed && chance(.012)) {
    if (chance(.1)) { die(gfix(pick(['sous les bombes, dans l\'effondrement de l\'immeuble.', 'dans un bombardement, en pleine rue.']))); return; }
    fx({ happy: -5, health: -3 });
    if (!lim('ev_bomb', 2)) say(pick([`L'alerte sonne. Tu cours à l'abri pendant que les bombes tombent sur ${p.city}.`, `Un quartier entier a brûlé cette nuit. Tu comptes les voisins qui manquent à l'appel.`, `La nuit, le ciel ${deArt(p.city)} est rouge. Le matin, une rue de moins.`]), 'b', 'Bombardements');
  }
  if (inRange(H.occ) && (!H.occC || H.occC.includes(p.city)) && chance(.02) && !lim('ev_occ', 3))
    say(pick([`Contrôle d'identité, au coin de la rue. Tes papiers sont en règle. Tu respires en repartant.`, `Couvre-feu à 20 h. Les rues ${deArt(p.city)} sont vides, sauf les patrouilles.`, `Tu fais la queue des heures pour un quignon de pain. Le marché noir, lui, ne manque de rien — pour qui peut payer.`, `Des affiches de propagande partout. Tu baisses les yeux en passant devant le poste de contrôle.`]), 'n', 'Occupation');
  if (inRange(H.ration) && chance(.03) && !lim('ev_ration', 3)) { fx({ happy: -2 }); say(pick([`Encore des tickets de rationnement pour le pain. Tu as appris à cuisiner avec presque rien.`, `Le beurre a disparu des étals depuis des mois. On en rêve.`, `Tu fais la queue dès l'aube pour une place dans la file du boucher. Il n'y en aura pas pour tout le monde.`]), 'n', 'Rationnement'); }
  if (inRange(H.pil) && chance(.012) && chance(.3)) { const m = Math.round(rnd(200, 2000) * crimeScale()); fx({ money: -m, happy: -4 }); say(`Une troupe de passage a pillé ${m > 0 ? 'ta réserve' : 'le village'}. Il ne reste rien.`, 'b', 'Pillage'); }
}
/* L'engagement volontaire : partir de son plein gré, sans attendre d'être appelé */
function volWarsFor(cc = S.p.country, y = yearNow()) { return warsNow(cc).filter(W => !W.neutral && (W.vol || W.legion || W.pro)); }
if (typeof ACTIVITIES !== 'undefined') ACTIVITIES.push({
  id: 'gu_engager', cat: 'guerre', ic: 'shield', from: -3000,
  n: () => { const W = volWarsFor()[0]; return W ? `S'engager : ${lc1(W.n)}` : 'S\'engager dans l\'armée'; },
  d: 'Partir au front de ton plein gré, sans attendre d\'être appelé·e',
  w: 'free',
  ok: p => !p.mil && !p.prison && p.age >= 16 && p.age <= 55 && volWarsFor().length > 0,
  why: () => 'Il faut une guerre où s\'engager, et ne pas déjà servir',
  run: () => { const W = volWarsFor()[0]; if (!W) return ['Pas de guerre à rejoindre pour le moment.', 'x']; const arm = pick(armsFor(W)); warJoin(W, arm, { vol: 1 }); return [joinTxt(W, arm), 'n']; }
});
/* Déserter en pleine campagne, repris par son propre camp (différent de l'insoumission en temps de paix) */
function deserter() {
  const p = S.p, W = curW(), g = warG();
  if (!W || !g) { warDodge(); return ['Vous filez tous les deux, sans bruit, loin des lignes.', 'n']; }
  if (W.grp === 'ww1' && chance(.08)) { mpf(W); die(gfix('fusillé pour l\'exemple, repris en pleine désertion.')); return ['…', 'x']; }
  if (chance(.5 + luck() / 4)) {
    p.mil = null; p.flags.fugitive = 1; p.flags.insoumis = 1; heat(20, copName()); g.tr += 3; fx({ happy: -4 });
    return ['Vous filez dans la nuit, loin des lignes. Pour toi, la guerre est finie — mais tu la traînes derrière toi, et les gendarmes aussi.', 'b'];
  }
  g.tr += 2; fx({ happy: -10 });
  return arrest(rnd(1, 3), 'Une patrouille vous rattrape avant d\'avoir passé les lignes. Conseil de guerre pour désertion devant l\'ennemi.', 'désertion militaire');
}
/* Juin 1940 : la débâcle, pour qui est encore sous les drapeaux */
function fall1940(p) {
  if (!p.mil || p.mil.war !== 'ww2' || !p.mil.g) return;
  const g = p.mil.g;
  if (['hosp', 'pow'].includes(g.pos)) return;
  if (chance(.55)) {
    g.pos = 'pow'; g.cap = (g.cap || 0) + 1; g.until = ym() + rnd(10, 58);
    fx({ happy: -15 });
    say(`Débâcle : ton unité est encerclée près ${deArt(pick(['Lille', 'la Somme', 'les Ardennes', 'la Loire', 'Dunkerque']))}. Fait prisonnier, tu pars à pied vers l'Allemagne, dans une colonne de 1,8 million d'hommes.`.replace('Fait prisonnier', G('Fait prisonnier', 'Faite prisonnière')), 'b', 'Guerre');
  } else if (chance(.12)) {
    say(`Débâcle : ton unité se disloque dans la panique générale. Tu te fonds dans l'exode, au milieu de millions de civils sur les routes.`, 'b', 'Guerre');
  } else {
    say(`Débâcle : l'armistice est signé. On te démobilise sur place ; tu rentres par tes propres moyens, dans une France coupée en deux.`, 'n', 'Guerre');
  }
}
/* Ce qui reste dans la tête */
function warTrauma(g) {
  const p = S.p, V = p.vet || {};
  if ((V.tr || 0) >= 12 && !V.ptsd && chance(.5)) {
    V.ptsd = 1;
    const y = yearNow();
    say(y < 1915 ? 'Tu as rapporté la guerre avec toi. Tu sursautes au moindre bruit et tu ne supportes plus la foule. On dit que tu as « le cœur fatigué ».' : y < 1980 ? 'Tu as rapporté la guerre avec toi. Tu sursautes au moindre bruit, tu ne dors plus sans lumière. Les médecins parlent d\'« obusite », ou de nerfs fragiles.' : 'Tu as rapporté la guerre avec toi. Cauchemars, sursauts, colère. Le médecin militaire parle de syndrome de stress post-traumatique.', 'b', 'Séquelles');
    if (typeof hpNew === 'function' && !(p.hp && p.hp.c.some(c => c.k === 'depr')) && chance(.6)) hpNew('depr');
    if (typeof vBump === 'function' && chance(.4)) vBump('alcool', 12);
  }
}
