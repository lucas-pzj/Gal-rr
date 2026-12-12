/* ===== GALÈRE v5.78 — boxe et MMA crédibles : vrai classement, adversaires nommés avec palmarès et niveau croissant
   (tu plafonnes à ton vrai niveau), ceintures gagnées UNIQUEMENT en combat de championnat (France → Europe → Monde ;
   organisation régionale → UFC), défenses obligatoires, pesée et coupe de poids, décisions volées, business et
   gros combats d'argent, le combat de trop, la retraite, le come-back et la reconversion. ===== */
const r9Bel = sp => sp.belts || (sp.belts = {});
const R9_BELT = { fr: 'Titre de champion de France', eu: 'Titre de champion d\'Europe', wd: 'Titre mondial', reg: 'Ceinture régionale', ufc: 'Ceinture UFC' };
const R9_LVL = { fr: 50, eu: 64, wd: 80, reg: 42, ufc: 82 };
const r9Mma = sp => sp.id === 'mma';
const r9UFC = sp => sp.club === 'UFC' || sp.club === 'PFL';
const r9Pay = k => Math.round(k * sportPay());
const r9Opp = (lvl) => { const o = npc(S.p.gender, 21, 34), w = Math.max(3, Math.round(lvl / 3 + rnd(-4, 8))), l = Math.max(0, Math.round(rnd(0, 6) - lvl / 30)); return { n: `${o.first} ${o.last}`, rec: `${w}-${l}`, lvl, st: pick(['puncheur', 'technicien', 'roc']) }; };

/* ---------- Le statut affiché : un classement, et des ceintures réellement gagnées ---------- */
combatTier = function (sp) {
  if (sp.stage !== 'pro') return 'Amateur';
  const rp = sp.rp || 0, B = r9Bel(sp);
  if ((sp.pal || []).some(x => x.startsWith('Ceinture mondiale')) && !sp.r9mig) { sp.r9mig = 1; if (r9Mma(sp)) B.ufc = 1; else B.wd = sp.belt || 'WBC'; }
  if (r9Mma(sp)) {
    if (B.ufc) return G('Champion UFC', 'Championne UFC');
    if (r9UFC(sp)) return rp >= 75 ? `${sp.club} · top 5` : rp >= 62 ? `${sp.club} · top 15` : `${sp.club} · non classé`;
    if (B.reg) return G(`Champion ${B.reg}`, `Championne ${B.reg}`);
    return rp >= 30 ? 'Circuit européen' : 'Circuit régional';
  }
  if (B.wd) return G(`Champion du monde ${B.wd}`, `Championne du monde ${B.wd}`);
  if (B.eu) return G('Champion d\'Europe', 'Championne d\'Europe');
  if (B.fr) return G('Champion de France', 'Championne de France');
  return rp >= 75 ? 'Top 5 mondial' : rp >= 62 ? 'Classé mondial' : rp >= 50 ? 'Classé en Europe' : rp >= 35 ? 'Classé en France' : rp >= 20 ? 'Boxeur régional' : 'Espoir pro';
};

/* ---------- La saison pro ---------- */
combatSeason = (orig => function (sp) {
  if (sp.stage !== 'pro') return orig(sp);
  const p = S.p, D = SP[sp.id], y = yearNow(), mma = r9Mma(sp), B = r9Bel(sp);
  const n = Object.keys(B).length ? rnd(1, 2) : rnd(2, 4); let w = 0, ko = 0, purse = 0; const lines = [];
  const PR = mma ? [[0, 500, 3000], [30, 2000, 8000], [48, 12000, 24000], [62, 50000, 150000], [75, 150000, 500000]] : [[0, 300, 1500], [20, 2000, 6000], [35, 5000, 15000], [50, 15000, 45000], [62, 40000, 200000], [75, 150000, 1000000]];
  const row = PR.filter(r => (sp.rp || 0) >= r[0]).pop();
  for (let i = 0; i < n; i++) {
    const o = r9Opp(Math.min(95, (sp.rp || 0) * .85 + 14 + rnd(-6, 6))), perf = perfOf(sp), d = perf - o.lvl;
    let base = rnd(row[1], row[2]) * sportPay(y);
    if (chance(1 / (1 + Math.exp(-d / 6)))) {
      w++; sp.rec.w++; const isKo = chance(.35 + Math.max(0, d) / 60); if (isKo) { ko++; sp.rec.ko++; }
      sp.rp = clamp((sp.rp || 0) + rnd(2, 5) + (isKo ? 1 : 0));
      lines.push(isKo ? `Victoire contre ${o.n} (${o.rec}) par KO au ${rnd(1, mma ? 3 : 10)}e round.` : pick([`Victoire contre ${o.n} (${o.rec}) aux points.`, `Victoire contre ${o.n} (${o.rec}) par décision unanime.`, `Victoire contre ${o.n} (${o.rec}) par décision partagée.`]));
    } else {
      sp.rec.l++; sp.rp = clamp((sp.rp || 0) - rnd(4, 8));
      const close = Math.abs(d) < 4;
      lines.push(close ? `Défaite contre ${o.n} (${o.rec}) par décision partagée.` : chance(.5) ? `Défaite contre ${o.n} (${o.rec}) par KO.` : `Défaite contre ${o.n} (${o.rec}) aux points.`);
      if (chance(.35)) { sp.cte = (sp.cte || 0) + 1; sp.inj = Math.max(sp.inj, 1); fx({ health: -6 }); }
      if (close && chance(.35) && !S.queue.some(q => q.id === 'r9_vol')) queue('r9_vol', { o: o.n });
    }
    purse += base;
  }
  purse = Math.round(purse * .8 * .97); fx({ money: purse });
  lines.forEach(l => say(l, l.startsWith('Victoire') ? 'g' : 'b', D.n));
  say(`Bilan de la saison : ${w} victoire(s) sur ${n} combat(s). Palmarès : ${sp.rec.w}-${sp.rec.l}. Bourses après ton manager : ${fmt(purse)}. Statut : ${combatTier(sp)}.`, w >= n - w ? 'g' : 'b', D.n);
  r9TitleCheck(sp);
  if (mma && !r9UFC(sp) && sp.rp >= 30 && sp.rec.w - sp.rec.l >= 4 && chance(.4)) queue('sp_ufc');
  if (chance(.2)) queue('r9_pesee');
  if (sp.rp >= 45 && chance(.18)) queue('r9_business');
  if (p.age >= (D.ret || 36) - 1 && sp.rec.l >= 3 && chance(.35)) queue('r9_tropde');
  if ((sp.cte || 0) >= 4 && !p.flags.cteWarn) { p.flags.cteWarn = 1; say('Ton neurologue fronce les sourcils devant ton scanner. Les KO à répétition laissent des traces.', 'b', D.n); }
})(combatSeason);
function r9TitleCheck(sp) {
  if (S.queue.some(q => q.id === 'r9_title')) return;
  const B = r9Bel(sp), rp = sp.rp || 0;
  if (r9Mma(sp)) {
    if (r9UFC(sp)) { if (B.reg) r9End(sp, 'reg'); if (B.ufc) { queue('r9_title', { k: 'ufc', def: 1 }); } else if (rp >= 78 && chance(.35)) queue('r9_title', { k: 'ufc' }); }
    else if (B.reg) { queue('r9_title', { k: 'reg', def: 1, org: B.reg }); }
    else if (rp >= 30 && chance(.45)) queue('r9_title', { k: 'reg', org: pick(MMA_ORGS()) });
    return;
  }
  const top = B.wd ? 'wd' : B.eu ? 'eu' : B.fr ? 'fr' : null;
  if (!B.wd && rp >= 72 && chance(.35)) return queue('r9_title', { k: 'wd' });
  if (!B.eu && !B.wd && rp >= 58 && chance(.4)) return queue('r9_title', { k: 'eu' });
  if (!B.fr && !B.eu && !B.wd && rp >= 42 && chance(.5)) return queue('r9_title', { k: 'fr' });
  if (top) queue('r9_title', { k: top, def: 1 });
}

/* ---------- Les règnes : un titre a un début et une fin, affichés au palmarès (2019-2021) ---------- */
function r9Name(sp, k) { const B = r9Bel(sp); return { fr: G('Champion de France', 'Championne de France'), eu: G('Champion d\'Europe', 'Championne d\'Europe'), wd: G(`Champion du monde ${B.wd}`, `Championne du monde ${B.wd}`), reg: G(`Champion ${B.reg}`, `Championne ${B.reg}`), ufc: G('Champion UFC', 'Championne UFC') }[k]; }
function r9Start(sp, k) { const y = yearNow(), n = r9Name(sp, k); sp.reigns = sp.reigns || {}; sp.pal.push(`${n} (depuis ${y})`); sp.reigns[k] = { i: sp.pal.length - 1, n, y, d: 0 }; }
function r9End(sp, k) {
  const r = sp.reigns && sp.reigns[k], y = yearNow();
  if (r && sp.pal[r.i] !== undefined) sp.pal[r.i] = r.y === y ? `${r.n} (${y})` : `${r.n} (${r.y}-${y})`;
  if (sp.reigns) delete sp.reigns[k]; if (sp.belts) delete sp.belts[k];
}
const r9EndAll = sp => Object.keys(sp.belts || {}).forEach(k => r9End(sp, k));
retireSport = (orig => function () { const sp = S.p.sport; if (sp && SP[sp.id] && SP[sp.id].kind === 'combat') r9EndAll(sp); return orig.apply(this, arguments); })(retireSport);

/* ---------- Le combat de championnat : un plan, une décision ---------- */
const R9_STYLE = { puncheur: 'un gros frappeur, dangereux dans les premiers rounds, mais qui s\'essouffle', technicien: 'un technicien insaisissable, qui gagne aux points en te faisant rater', roc: 'un roc qui encaisse tout et avance sans jamais reculer' };
const R9_PLAN = { distance: { puncheur: 7, technicien: -3, roc: 2 }, pression: { puncheur: -4, technicien: 7, roc: -2 }, contre: { puncheur: 4, technicien: -2, roc: 6 }, ko: { puncheur: 0, technicien: 0, roc: 0 } };
const r9TitleName = c => { const sp = S.p.sport, wc = (sp && sp.wc) || ''; return { fr: `Championnat de France des ${lc1(wc)}`, eu: `Championnat d'Europe des ${lc1(wc)}`, wd: `Championnat du monde des ${lc1(wc)}`, reg: `Ceinture ${c.org || 'régionale'} des ${lc1(wc)}`, ufc: `Ceinture UFC des ${lc1(wc)}` }[c.k]; };
ev({ id: 'r9_title', title: 'Combat pour le titre', keep: true, if: s => !!s.p.sport && SP[s.p.sport.id].kind === 'combat' && s.p.sport.stage === 'pro',
  init: () => ({}),
  t: (s, c) => { if (!c.o) { c.o = r9Opp(R9_LVL[c.k] + rnd(-4, 6)); if (c.k === 'wd' && !c.belt) c.belt = yearNow() >= 1988 ? pick(['WBC', 'WBA', 'IBF', 'WBO']) : yearNow() >= 1963 ? pick(['WBC', 'WBA']) : 'mondial'; }
    return `${r9TitleName(c)}. ${c.def ? 'Tu remets ta ceinture en jeu' : 'Ta chance pour la ceinture'} face à ${c.o.n} (${c.o.rec}), ${R9_STYLE[c.o.st]}. Ton entraîneur attend ton plan de combat.`; },
  c: [
    ['Boxer à distance, au jab', (s, c) => r9Fight(c, 'distance')],
    ['Mettre la pression du premier au dernier round', (s, c) => r9Fight(c, 'pression')],
    ['Attendre son erreur et contrer', (s, c) => r9Fight(c, 'contre')],
    ['Chercher le KO d\'entrée', (s, c) => r9Fight(c, 'ko')]
  ] });
function r9Fight(c, plan) {
  const p = S.p, sp = p.sport, B = r9Bel(sp), mma = r9Mma(sp); if (!sp) return ['Bon.', 'n'];
  const o = c.o || r9Opp(R9_LVL[c.k]); let perf = perfOf(sp) + R9_PLAN[plan][o.st] - (sp.r9cut ? 5 : 0); sp.r9cut = 0;
  if (plan === 'ko') perf += rnd(-14, 14);
  const win = chance(1 / (1 + Math.exp(-(perf - o.lvl) / 5))), rounds = mma ? 5 : 12, rd = rnd(1, rounds);
  const purse = r9Pay({ fr: 25000, eu: 80000, wd: 600000, reg: 15000, ufc: 500000 }[c.k] * (c.def ? 1.2 : 1));
  const name = r9TitleName(c);
  if (win) {
    sp.rec.w++; const isKo = plan === 'ko' ? chance(.75) : chance(.35); if (isKo) sp.rec.ko++;
    sp.rp = clamp((sp.rp || 0) + rnd(4, 8)); fx({ money: purse, happy: c.def ? 10 : 22 }); p.fame = clamp((p.fame || 0) + ({ fr: 4, eu: 7, wd: 15, reg: 3, ufc: 15 }[c.k]) * (c.def ? .5 : 1));
    let vac = '';
    if (!c.def) {
      const low = { eu: ['fr'], wd: ['fr', 'eu'], ufc: ['reg'] }[c.k] || []; if (low.some(k => B[k])) vac = 1; low.forEach(k => B[k] && r9End(sp, k));
      if (c.k === 'reg') B.reg = c.org || 'régionale'; else if (c.k === 'wd') B.wd = c.belt || 'mondial'; else B[c.k] = 1; r9Start(sp, c.k); if (c.k === 'wd' || c.k === 'ufc') p.flags.legend = 1;
      if (vac) say('Tu laisses ton ancienne ceinture vacante : on ne garde pas deux étages à la fois.', 'n', SP[sp.id].n);
    } else if (sp.reigns && sp.reigns[c.k]) sp.r9def = ++sp.reigns[c.k].d;
    const how = isKo ? `par KO au ${rd}e round` : pick(['par décision unanime', 'par décision partagée, après un dernier round irrespirable']);
    return [c.def ? `Ceinture conservée ${how} face à ${o.n}. ${sp.r9def >= 3 ? `C'est ta ${sp.r9def}e défense : on commence à parler de règne.` : 'Le public scande ton nom.'} Bourse : ${fmt(purse)}.` : `${name} : TU GAGNES ${how} face à ${o.n} ! L'arbitre lève ton bras, on te passe la ceinture autour de la taille. Bourse : ${fmt(purse)}.`, 'big'];
  }
  sp.rec.l++; sp.rp = clamp((sp.rp || 0) - rnd(6, 12)); fx({ money: Math.round(purse * .6), happy: -12 });
  if (chance(.45)) { sp.cte = (sp.cte || 0) + 1; sp.inj = Math.max(sp.inj, 1); fx({ health: -10 }); }
  if (c.def) r9End(sp, c.k);
  const how = plan === 'ko' && chance(.6) ? `Tu as tout donné d'entrée, il a encaissé, puis il t'a cueilli au ${rd}e round.` : chance(.5) ? `Défaite aux points. ${plan === 'distance' && o.st !== 'puncheur' ? 'Ton jab ne l\'a jamais gêné.' : plan === 'pression' && o.st === 'puncheur' ? 'En avançant, tu as foncé droit dans ses crochets.' : 'Il a été meilleur ce soir-là.'}` : `Arrêt de l'arbitre au ${rd}e round.`;
  return [`${name} : ${how} ${c.def ? `Ta ceinture part avec ${o.n}.` : `${o.n} repart avec la ceinture.`} Bourse : ${fmt(Math.round(purse * .6))}.`, 'b'];
}

/* ---------- Pesée, décisions volées, business, fin de carrière ---------- */
ev({ id: 'r9_pesee', title: 'La pesée', keep: true, if: s => !!s.p.sport && SP[s.p.sport.id].kind === 'combat' && s.p.sport.stage === 'pro',
  t: () => `Pesée demain matin. Il te reste ${pick(['1,8', '2,5', '3,2'])} kilos de trop. Ton entraîneur te tend un sac poubelle et pointe le sauna.`,
  c: [
    ['Sauna, crachats et zéro eau', s => { const sp = s.p.sport; fx({ health: -8 }); sp.r9cut = 1; if (chance(.75)) return ['Tu passes pile au poids, livide. Tu ne sens plus tes jambes. Le combat sera dur.', 'n']; fx({ money: -r9Pay(3000) }); return ['Raté de 300 grammes. Amende de 20 % de ta bourse, et ton adversaire te nargue sur la balance.', 'b']; }],
    ['Monter d\'une catégorie', s => { const sp = s.p.sport, L = s.p.gender === 'F' ? WC_F : WC_M, i = L.indexOf(sp.wc); if (i >= 0 && i < L.length - 1) { sp.wc = L[i + 1]; sp.pos = sp.wc; } r9EndAll(sp); sp.rp = clamp((sp.rp || 0) - 8); return [`Tu montes en ${lc1(sp.wc)}. Fini les régimes de la mort, mais tes ceintures restent dans l'ancienne catégorie, et en face, ils sont plus lourds.`, 'n']; }],
    ['Annuler le combat', s => { const sp = s.p.sport; sp.rp = clamp((sp.rp || 0) - 4); s.p.fame = clamp((s.p.fame || 0) - 2); return ['Combat annulé. Les promoteurs râlent, les fans te traitent de lâche sur les réseaux. Ta santé te dit merci.', 'n']; }]
  ] });
ev({ id: 'r9_vol', title: 'Décision volée', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'pro',
  t: (s, c) => `Contre ${c.o}, tout le monde t'a vu gagner. Les juges, non : décision partagée pour lui. Dans la salle, le public siffle pendant dix minutes. Un des juges a dîné avec le promoteur adverse la veille.`,
  c: [
    ['Exiger une revanche immédiate', s => { const sp = s.p.sport; if (chance(.5)) { sp.rec.w++; sp.rp = clamp((sp.rp || 0) + 6); fx({ happy: 12, money: r9Pay(20000) }); return ['Revanche accordée. Cette fois, pas besoin des juges : tu l\'as mis KO au cinquième round. La salle s\'est levée.', 'big']; } sp.rec.l++; fx({ happy: -6 }); return ['Revanche accordée… et perdue, à la régulière cette fois. Parfois les juges avaient raison.', 'b']; }],
    ['Porter réclamation à la fédération', s => { if (chance(.3)) { const sp = s.p.sport; sp.rec.l--; sp.rec.w++; sp.rp = clamp((sp.rp || 0) + 6); return ['La fédération a annulé le verdict. Victoire sur tapis vert. Le juge a été suspendu. Justice, pour une fois.', 'g']; } return ['La fédération a « pris note ». Six mois plus tard, toujours rien. Le juge, lui, officie toujours.', 'n']; }],
    ['Exploser en conférence de presse', s => { s.p.fame = clamp((s.p.fame || 0) + 5); fx({ money: -r9Pay(2000) }); return ['Ta colère en conférence de presse fait des millions de vues. Amende de la fédération pour « propos déplacés ». Ça valait le coup.', 'n']; }]
  ] });
ev({ id: 'r9_business', title: 'Une offre en or', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'pro',
  init: () => ({ k: pick(['superfight', 'youtubeur', 'tele']), cash: r9Pay(rnd(150000, 900000)) }),
  t: (s, c) => ({ superfight: `Un promoteur te propose un combat contre une star de la catégorie au-dessus. Aucun titre en jeu, juste ${fmt(c.cash)} de bourse. Tout le monde sait que tu vas souffrir.`, youtubeur: `Un youtubeur célèbre, qui n'a jamais vraiment combattu, veut t'affronter en exhibition. ${fmt(c.cash)} garantis. Les puristes vont te détester.`, tele: `Une chaîne de télé veut l'exclusivité de tes trois prochains combats, avec documentaire sur ta vie. ${fmt(c.cash)} à la signature.` })[c.k],
  c: [
    ['Prendre l\'argent', (s, c) => { const sp = s.p.sport; fx({ money: c.cash }); if (c.k === 'superfight') { if (chance(.3)) { sp.rec.w++; sp.rp = clamp((sp.rp || 0) + 10); s.p.fame = clamp((s.p.fame || 0) + 12); return ['Contre toute attente, tu l\'as battu. Le monde entier parle de toi. Et ton compte en banque a changé de dimension.', 'big']; } sp.rec.l++; fx({ health: -12 }); sp.cte = (sp.cte || 0) + 1; return ['Tu as pris cher pendant douze rounds, mais tu es resté debout. La bourse fait passer les maux de tête. Presque.', 'n']; } if (c.k === 'youtubeur') { s.p.fame = clamp((s.p.fame || 0) + 8); return ['Tu l\'as mis KO en un round devant 2 millions de spectateurs en ligne. Les puristes crient au scandale. Ton banquier crie de joie.', 'g']; } s.p.fame = clamp((s.p.fame || 0) + 6); return ['Le documentaire cartonne. On te reconnaît dans la rue, même ta grand-mère a regardé.', 'g']; }],
    ['Rester concentré·e sur les titres', () => { fx({ happy: 2 }); return ['Tu refuses. Ton entraîneur approuve. Ton comptable pleure.', 'n']; }]
  ] });
ev({ id: 'r9_tropde', title: 'Le combat de trop', keep: true, if: s => !!s.p.sport && SP[s.p.sport.id].kind === 'combat' && s.p.sport.stage === 'pro',
  t: () => 'Dans les vestiaires, tu as mis du temps à te souvenir du nom de ton adversaire. Ton entraîneur, qui te connaît depuis tes débuts, te demande doucement : « Tu es sûr·e de vouloir continuer ? »',
  c: [
    ['Raccrocher les gants', () => { const r = retireSport(); fx({ happy: 5 }); return [`${r[0]} Tu sors du ring sous les applaudissements, avec ta tête encore en état. C'est la plus belle victoire.`, 'big']; }],
    ['Un dernier combat', s => { const sp = s.p.sport; if (chance(.4)) { sp.rec.w++; fx({ happy: 15 }); return ['Un dernier combat, et une dernière victoire. Tu pars sur un sourire. Peu de combattants ont cette chance.', 'big']; } sp.rec.l++; sp.cte = (sp.cte || 0) + 2; fx({ health: -15, happy: -10 }); return ['Le combat de trop. Tu as pris une raclée devant un public silencieux. Tu raccroches le lendemain.', 'b']; }]
  ] });

/* ---------- Actions : changer de catégorie, come-back, ouvrir sa salle ---------- */
sportActions = (orig => function () {
  const L = orig(), p = S.p, sp = p.sport; if (!sp) return L; const D = SP[sp.id];
  if (D.kind === 'combat' && sp.stage === 'pro') {
    const B = r9Bel(sp), held = Object.keys(B);
    L.push({ n: 'Ta situation au classement', d: `${combatTier(sp)} · ${sp.rec.w}-${sp.rec.l}${held.length ? ` · ceinture${held.length > 1 ? 's' : ''} : ${held.map(k => k === 'reg' ? B.reg : k === 'wd' ? `${B.wd}` : k === 'ufc' ? 'UFC' : k === 'eu' ? 'Europe' : 'France').join(', ')}` : ''}`, run: () => [r9Next(sp), 'n'] });
  }
  if (D.kind === 'combat' && sp.stage === 'ret' && p.age < 46 && !sp.r9cb) L.push({ n: 'Faire ton come-back', d: 'Le retour du roi… ou le combat de trop', danger: 1, run: () => { sp.r9cb = 1; sp.stage = 'pro'; sp.rp = Math.max(10, Math.round((sp.rp || 30) * .6)); sp.belts = {}; fx({ happy: 8 }); p.fame = clamp((p.fame || 0) + 4); return ['Tu remets les gants. Conférence de presse, regards sceptiques, et un premier adversaire choisi avec soin par ton promoteur. La salle est pleine.', 'big']; } });
  if (D.kind === 'combat' && sp.stage === 'ret' && !p.assets.some(a => a.r9gym)) L.push({ n: 'Ouvrir ta salle', d: `Devenir entraîneur·e (${fmt(r9Pay(60000))})`, run: () => { const c = r9Pay(60000); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c, happy: 10 }); const a = addAsset({ k: 'biz', n: `Salle de ${sp.id === 'mma' ? 'MMA' : 'boxe'} « ${p.last} Fight Club »`, value: c, cost: c, margin: .1 + Math.min(.15, (p.fame || 0) / 400) }); a.r9gym = 1; return ['Tu ouvres ta salle. Les gamins du quartier débarquent pour voir « le champion ». Certains n\'ont jamais mis de gants. L\'un d\'eux a un crochet du gauche qui te rappelle quelqu\'un.', 'big']; } });
  return L;
})(sportActions);
function r9Next(sp) {
  const B = r9Bel(sp), rp = sp.rp || 0;
  if (r9Mma(sp)) { if (!r9UFC(sp)) return B.reg ? `Tu détiens la ceinture ${B.reg}. Continue à gagner : l'UFC regarde les champions des organisations régionales.` : rp >= 30 ? 'Tu es dans le radar : un combat pour la ceinture d\'une organisation régionale peut tomber cette saison.' : 'Accumule les victoires sur le circuit régional pour te faire remarquer.'; return B.ufc ? 'Tu détiens la ceinture UFC. Chaque défense sera plus dure que la précédente.' : rp >= 78 ? 'Tu es dans le top 5. Un combat pour la ceinture peut tomber à tout moment.' : rp >= 62 ? 'Tu figures au classement. Encore quelques victoires contre le top 15 pour viser le titre.' : 'Tu es à l\'UFC, pas encore au classement. Chaque combat compte.'; }
  if (B.wd) return 'Tu détiens une ceinture mondiale. Elle sera remise en jeu, et tout le monde veut ta place.';
  if (rp >= 72) return 'Tu figures au classement mondial. Un championnat du monde peut tomber cette saison.';
  if (B.eu || rp >= 58) return B.eu ? 'Tu détiens le titre européen. Le monde est la prochaine marche, mais elle est haute.' : 'Tu peux prétendre au championnat d\'Europe. Continue à gagner.';
  if (B.fr || rp >= 42) return B.fr ? 'Tu détiens le titre de France. L\'Europe te tend les bras si tu continues à gagner.' : 'Tu peux prétendre au championnat de France cette saison.';
  return 'Encore des victoires à aller chercher avant de pouvoir prétendre à un titre. Patience : on ne devient pas champion en deux saisons.';
}
