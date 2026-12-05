/* ===== GALÈRE v3 — reconversions sportives : des vraies secondes carrières, pas des jobs génériques ===== */
const fansFmt = n => n >= 1000000 ? `${(n / 1000000).toFixed(1).replace('.', ',').replace(',0', '')} M` : n >= 1000 ? `${Math.round(n / 1000)} k` : `${Math.round(n)}`;

/* ---------- Entraîneur : une vraie mini-carrière, jusqu'à la sélection nationale ---------- */
const tierClubs = (t, y = yearNow()) => { const c = typeof t.clubs === 'function' ? t.clubs(y) : t.clubs; return c && c.length ? c : []; };
function coachInit(sportId, p) {
  const tiers = SP[sportId] ? tiersFor(sportId, 'M') : [];
  if (!tiers.length) return { sportId, tier: 0, club: 'club du quartier', w: 0, l: 0, d: 0, season: 0, nat: false, rep: Math.round(25 + p.fame / 3) };
  const idx = Math.max(0, Math.min(tiers.length - 2, Math.round((p.fame / 100) * (tiers.length - 1)) - 1));
  const t = tiers[idx] || tiers[0];
  const clubs = tierClubs(t);
  return { sportId, tier: t.lvl, club: clubs.length ? pick(clubs) : 'club amateur', w: 0, l: 0, d: 0, season: 0, nat: false, rep: Math.round(30 + p.fame / 3), warned: 0 };
}
const COACH_EVENTS = [
  rc => [`Ta pépite de l'effectif signe chez un concurrent sans prévenir. Le vestiaire grogne.`, 'b', { rep: -4, happy: -4 }],
  rc => [`Exploit en coupe : ${rc.club} élimine un cador. La ville ne parle plus que de ça.`, 'g', { rep: 6, happy: 6 }],
  rc => [`Clash en conférence de presse avec un journaliste. Le clip tourne en boucle.`, 'b', { rep: -3, happy: -3 }],
  rc => [`Un joueur cadre règle ses comptes en public avec toi. Tu dois gérer le vestiaire.`, 'b', { rep: -5 }],
  rc => [`Un jeune que tu as fait éclore impressionne tout le monde. Ton flair est salué.`, 'g', { rep: 5, happy: 3 }],
  rc => [`Une série de blessures dans l'effectif complique ta saison, sans que ce soit de ta faute.`, 'n', { rep: -2 }],
  rc => [`Le président te félicite en public pour l'ambiance instaurée dans le groupe.`, 'g', { rep: 4, happy: 4 }]
];
function coachYear(j) {
  const p = S.p, rc = j.rc, D0 = SP[rc.sportId], y = yearNow();
  if (rc.nat) {
    const ok = chance(.55 + (rc.rep - 50) / 200);
    if (ok) { rc.rep = clamp(rc.rep + 4, 0, 100); fx({ happy: 6 }); say(`Qualification en poche avec ${(D0 && D0.nat) || 'la sélection'}. Le pays entier te porte, pour l'instant.`, 'g', 'Taf'); }
    else { rc.rep = clamp(rc.rep - 10, 0, 100); fx({ happy: -8 }); if (rc.rep < 25 && chance(.4)) { p.job = null; say(`La fédération te démet de tes fonctions de sélectionneur. L'aventure nationale s'arrête là.`, 'b', 'Taf'); fx({ happy: -14 }); return; } say(`Élimination douloureuse avec ${(D0 && D0.nat) || 'la sélection'}. La presse sportive réclame ta tête.`, 'b', 'Taf'); }
    return;
  }
  const tiers = D0 ? tiersFor(rc.sportId, 'M') : []; if (!tiers.length) return;
  /* Les divisions disponibles dépendent de l'année et leurs niveaux ne se suivent pas forcément (ex. rugby avant la Pro D2) :
     on raisonne donc en position dans la liste, jamais en « niveau + 1 ». */
  let ti = tiers.findIndex(x => x.lvl === rc.tier);
  if (ti < 0) { ti = 0; tiers.forEach((x, k) => { if (x.lvl <= rc.tier) ti = k; }); rc.tier = tiers[ti].lvl; }
  const t = tiers[ti];
  const games = 30, skill = rc.rep + (j.yrs * 1.2) + rnd(-15, 15);
  const winRate = clamp(50 + (skill - t.need), 8, 88) / 100;
  rc.w = Math.round(games * winRate * (0.75 + R() * .5)); rc.l = Math.round(games * (1 - winRate) * (0.75 + R() * .5)); rc.d = Math.max(0, games - rc.w - rc.l);
  rc.season++;
  const pct = rc.w / games;
  if (pct >= .58) {
    rc.rep = clamp(rc.rep + 8, 0, 100); rc.warned = 0; fx({ happy: 8 });
    const top = tiers[tiers.length - 1];
    if (ti < tiers.length - 1 && chance(.5)) {
      const nt = tiers[ti + 1], clubs = tierClubs(nt, y); rc.tier = nt.lvl;
      if (clubs.length) rc.club = pick(clubs); j.title = `Entraîneur${G('', 'e')} de ${rc.club}`; j.salary = Math.round((nt.sal[1] || j.salary) * .55 / 100) * 100;
      say(`Saison superbe (${rc.w}V-${rc.d}N-${rc.l}D) : tu es promu${G('', 'e')} sur le banc de ${rc.club}, en ${nm(nt.n)}. Salaire : ${fmt(j.salary)} par an.`, 'big', 'Taf');
    } else say(`Excellente saison sur le banc de ${rc.club} (${rc.w}V-${rc.d}N-${rc.l}D). Le président t'offre une prime.`, 'g', 'Taf');
    if (D0.nat && rc.tier === top.lvl && rc.rep >= 85 && chance(.1)) {
      rc.nat = true; j.title = `Sélectionneur${G('', 'e')} de ${D0.nat}`; j.salary = Math.round(j.salary * 1.8 / 100) * 100;
      say(`Consécration absolue : la fédération t'appelle pour devenir ${lc1(j.title)}. Toute ta carrière de coach mène à ça.`, 'big', 'Taf'); fx({ happy: 15 });
    }
  } else if (pct <= .3) {
    rc.rep = clamp(rc.rep - 10, 0, 100); fx({ happy: -6 });
    if (rc.warned) { p.job = null; say(`Limogé${G('', 'e')} de ${rc.club} après une saison catastrophique (${rc.w}V-${rc.d}N-${rc.l}D). On t'avait prévenu${G('', 'e')}.`, 'b', 'Taf'); fx({ happy: -14 }); return; }
    rc.warned = 1; say(`Saison catastrophique sur le banc de ${rc.club} (${rc.w}V-${rc.d}N-${rc.l}D). Le président te laisse une dernière chance.`, 'b', 'Taf');
  } else { rc.warned = 0; say(pick([`Saison sans relief avec ${rc.club} (${rc.w}V-${rc.d}N-${rc.l}D). Le maintien, sans trembler.`, `${rc.club} termine dans le ventre mou (${rc.w}V-${rc.d}N-${rc.l}D). Ni gloire, ni drame.`]), 'n', 'Taf'); }
  if (!rc.nat && chance(.25)) { const e = pick(COACH_EVENTS)(rc); rc.rep = clamp(rc.rep + (e[2].rep || 0), 0, 100); if (e[2].happy) fx({ happy: e[2].happy }); say(e[0], e[1], 'Taf'); }
}
function coachActions(j) {
  const p = S.p, rc = j.rc, L = [];
  if (rc.nat) { L.push({ n: 'Démissionner de la sélection', danger: 1, run: () => { p.job = null; fx({ happy: -4 }); return ['Tu rends ton brassard de sélectionneur. La fédération entame une recherche de successeur.', 'n']; } }); return L; }
  L.push({ n: 'Séance tactique intensive', d: 'Prépare la saison à venir', run: () => { if (lim('coachtrain', 2)) return ['L\'effectif est déjà sur les rotules.', 'x']; rc.rep = clamp(rc.rep + rnd(2, 5), 0, 100); fx({ happy: -1 }); return ['Vidéos, tableau blanc, travail tactique : l\'équipe est fin prête.', 'g']; } });
  L.push({ n: 'Recruter un renfort', d: fmt(Math.round(20000 * (S.p.fame / 50 + 1))), run: () => { if (lim('coachsign', 1)) return ['Le mercato de ton club est déjà clos.', 'x']; const cost = Math.round(20000 * (S.p.fame / 50 + 1)); const e = pay(cost); if (e) return [e, 'x']; rc.rep = clamp(rc.rep + rnd(3, 8), 0, 100); return [`Tu fais signer un renfort pour ${fmt(cost)}. L'effectif de ${rc.club} prend de l'épaisseur.`, 'g']; } });
  L.push({ n: 'Conférence de presse', d: 'Notoriété en jeu, risque de dérapage', run: () => { if (lim('coachpc', 1)) return ['Tu as assez parlé aux journalistes cette année.', 'x']; if (chance(.65 + (hid('charm') - 50) / 300)) { p.fame = clamp(p.fame + rnd(2, 6)); return ['Tu te montres posé·e et inspirant·e devant la presse. Bel exercice de communication.', 'g']; } rc.rep = clamp(rc.rep - 5, 0, 100); return ['Une phrase maladroite enflamme les réseaux. Ton président n\'a pas apprécié.', 'b']; } });
  L.push({ n: 'Démissionner', danger: 1, run: () => { p.job = null; fx({ happy: -2 }); return [`Tu quittes ${rc.club} de ton plein gré. Tu attendras la prochaine opportunité.`, 'n']; } });
  return L;
}

/* ---------- Consultant médias : de la radio locale à la voix de l'antenne ---------- */
const TV_CHANS = ['Canal+', 'beIN Sports', 'L\'Équipe', 'DAZN', 'France Télévisions'];
const tvLevel = rc => rc.audience >= 78 ? 2 : rc.audience >= 42 ? 1 : 0;
/* Démarre au palier qui correspond au titre donné à l'embauche (chaîne nationale ou simple radio), pour que titre et audience racontent la même chose */
function tvInit(p, j) {
  const m = j && /^Consultante? (.+)$/.exec(j.title), chan = m && TV_CHANS.includes(m[1]) ? m[1] : null;
  const rc = { audience: chan ? clamp(46 + p.fame / 5, 46, 66) : clamp(18 + p.fame / 3, 5, 41), polemiques: 0 };
  if (chan) rc.chan = chan;
  rc.lv = tvLevel(rc); return rc;
}
function tvTitle(D0, rc, y) {
  const lv = tvLevel(rc);
  if (lv === 2) return `Voix de l'antenne${D0 ? ` (${D0.n.toLowerCase()})` : ''}`;
  if (lv === 1) return y >= 1990 ? `Consultant${G('', 'e')} ${rc.chan || (rc.chan = pick(TV_CHANS))}` : `Consultant${G('', 'e')} vedette à la radio`;
  return y >= 1990 ? 'Consultant·e local' : 'Consultant·e radio';
}
function tvYear(j) {
  const rc = j.rc, sp = S.p.sport, D0 = sp ? SP[sp.id] : null;
  const lv0 = rc.lv == null ? tvLevel(rc) : rc.lv;
  rc.audience = clamp(rc.audience + rnd(-4, 3), 0, 100);
  const lv = rc.lv = tvLevel(rc);
  j.salary = Math.round((40000 + rc.audience * 2500) / 100) * 100;
  if (lv !== lv0) j.title = tvTitle(D0, rc, yearNow());
  if (lv > lv0) say(`Ta cote grimpe : tu deviens ${lc1(j.title)}. Salaire : ${fmt(j.salary)} par an.`, 'big', 'Taf');
  else if (lv < lv0) say(`Ton audience s'effrite : te voilà ${lc1(j.title)}. Salaire : ${fmt(j.salary)} par an.`, 'b', 'Taf');
  if (chance(.3)) say(pick([`Un extrait de ton analyse fait le tour des réseaux pour les bonnes raisons.`, `Une émission sans relief, mais l'audience ne bouge pas.`, `Un ancien coéquipier te taquine à l'antenne. Bonne ambiance plateau.`]), 'n', 'Taf');
}
function tvActions(j) {
  const p = S.p, rc = j.rc, L = [];
  L.push({ n: 'Donner un avis tranché', d: 'Audience en jeu, risque de polémique', run: () => {
    if (lim('tvtake', 2)) return ['Tu as déjà pris assez de risques à l\'antenne cette année.', 'x'];
    if (chance(.6 + (hid('charm') - 50) / 300)) { rc.audience = clamp(rc.audience + rnd(5, 10), 0, 100); p.fame = clamp(p.fame + 3); return ['Ton analyse fait mouche. Le lendemain, tout le monde en parle.', 'g']; }
    rc.audience = clamp(rc.audience - rnd(4, 8), 0, 100); rc.polemiques++; fx({ happy: -5 }); return ['Ta sortie fait polémique pendant trois jours. Ton employeur t\'a appelé.', 'b'];
  } });
  L.push({ n: 'Clasher un ancien rival à l\'antenne', d: 'Buzz garanti, gros risque', danger: 1, run: () => {
    if (lim('tvclash', 1)) return ['Tu as déjà clashé quelqu\'un cette année. Ça suffit.', 'x'];
    if (chance(.45 + (p.fame - 50) / 300)) { rc.audience = clamp(rc.audience + rnd(10, 18), 0, 100); p.fame = clamp(p.fame + 6); return ['Clash mémorable. Les extraits tournent partout, ta cote explose.', 'big']; }
    rc.audience = clamp(rc.audience - rnd(8, 14), 0, 100); fx({ happy: -8 }); return ['Le clash tombe à plat et te fait passer pour mesquin·e. Mauvaise image.', 'b'];
  } });
  L.push({ n: 'Rester consensuel·le', d: 'Progression lente, aucun risque', run: () => { rc.audience = clamp(rc.audience + rnd(1, 3), 0, 100); return ['Tu restes mesuré·e. Pas de vague, pas de gloire non plus.', 'n']; } });
  L.push({ n: 'Démissionner', danger: 1, run: () => { S.p.job = null; fx({ happy: -2 }); return ['Tu raccroches le micro. On te souhaite bonne chance pour la suite.', 'n']; } });
  return L;
}

/* ---------- Agent sportif : un portefeuille de talents à faire fructifier ---------- */
const AGENT_NAMES = ['Nathan', 'Yanis', 'Lucas', 'Enzo', 'Rayan', 'Kylian', 'Sofia', 'Amara', 'Léa', 'Chloé', 'Inès', 'Nour'];
function agentInit(p) { return { clients: [], deals: 0, rep: Math.round(25 + p.fame / 3) }; }
function agentTitle(rc) { return rc.deals >= 15 ? 'Super-agent·e' : rc.deals >= 5 ? 'Agent·e reconnu·e' : 'Agent·e débutant·e'; }
function agentYear(j) {
  const rc = j.rc, p = S.p;
  const nt = agentTitle(rc); if (nt !== j.title) { j.title = nt; say(`Ta réputation d'agent change de dimension : on te présente désormais comme ${lc1(j.title)}.`, 'g', 'Taf'); }
  j.salary = Math.round((22000 + rc.deals * 2800 + rc.rep * 300) / 100) * 100;
  if (rc.clients.length && chance(.2)) {
    const c = pick(rc.clients);
    if (chance(.5)) { rc.clients = rc.clients.filter(x => x !== c); fx({ happy: -3 }); say(`${c.name} te quitte pour un agent concurrent. Le milieu est sans pitié.`, 'b', 'Taf'); }
    else { c.level = clamp(c.level + rnd(3, 8), 0, 100); say(`${c.name} progresse bien et commence à se faire un nom.`, 'n', 'Taf'); }
  }
}
function agentActions(j) {
  const p = S.p, rc = j.rc, L = [];
  L.push({ n: 'Scouter un jeune talent', d: 'Agrandir ton portefeuille', run: () => {
    if (lim('agentscout', 2)) return ['Tu as déjà fait le tour des terrains cette année.', 'x'];
    if (!chance(.6 + (rc.rep - 50) / 300)) return ['Le gamin repéré a finalement signé avec un concurrent. Il te snobe déjà sur les réseaux.', 'x'];
    const n = { name: pick(AGENT_NAMES), sport: p.sport ? p.sport.id : null, level: rnd(25, 55) };
    rc.clients.push(n); return [`Tu repères ${n.name}, un talent brut. Il te fait confiance pour gérer sa carrière.`, 'g'];
  } });
  L.push({ n: 'Négocier un transfert', d: rc.clients.length ? 'Pour ton meilleur client' : 'Il te faut d\'abord un client', dis: !rc.clients.length, run: () => {
    if (lim('agentdeal', 2)) return ['Les clubs ne décrochent plus leurs téléphones avec toi cette année.', 'x'];
    if (!rc.clients.length) return ['Tu n\'as encore aucun client à placer.', 'x'];
    const c = rc.clients.reduce((a, b) => b.level > a.level ? b : a);
    if (chance(.4 + (rc.rep + c.level - 100) / 200)) { const g = Math.round(c.level * rnd(900, 2200)); fx({ money: g }); rc.rep = clamp(rc.rep + 4, 0, 100); rc.deals++; return [`Transfert bouclé pour ${c.name} ! Commission : ${fmt(g)}.`, 'big']; }
    rc.rep = clamp(rc.rep - 3, 0, 100); return [`Le transfert de ${c.name} tombe à l'eau au dernier moment. Journée gâchée.`, 'b'];
  } });
  L.push({ n: 'Courtiser une vedette établie', d: 'Risqué, mais lucratif', danger: 1, dis: rc.rep < 55, run: () => {
    if (lim('agentstar', 1)) return ['Tu as déjà une tentative de ce genre en cours cette année.', 'x'];
    if (chance(.25 + (rc.rep - 55) / 200)) { const n = { name: pick(AGENT_NAMES), sport: p.sport ? p.sport.id : null, level: rnd(70, 95) }; rc.clients.push(n); rc.rep = clamp(rc.rep + 10, 0, 100); return [`Coup de maître : ${n.name}, une vraie star, signe avec toi. Le milieu en parle.`, 'big']; }
    rc.rep = clamp(rc.rep - 6, 0, 100); fx({ happy: -4 }); return ['Humiliation : la star choisit un agent plus établi. Tu ravales ta fierté.', 'b'];
  } });
  L.push({ n: 'Démissionner', danger: 1, run: () => { S.p.job = null; fx({ happy: -2 }); return ['Tu raccroches et laisses ton portefeuille de clients à un confrère.', 'n']; } });
  return L;
}

/* ---------- Influenceur « ancien·ne pro » : des abonnés à faire grossir ---------- */
function influInit(p) { return { followers: Math.round(800 + p.fame * 400), sponsors: 0 }; }
function influTitle(rc) { return rc.followers >= 1000000 ? 'Mégastar des réseaux' : rc.followers >= 100000 ? 'Influenceur·se « ancien·ne pro »' : 'Micro-influenceur·se sportif'; }
function influYear(j) {
  const rc = j.rc;
  const nt = influTitle(rc); if (nt !== j.title) { j.title = nt; say(`Tu passes un palier : on te décrit maintenant comme ${lc1(j.title)}.`, 'g', 'Taf'); }
  rc.followers = Math.max(200, Math.round(rc.followers * (1 + rnd(-8, 4) / 100)));
  j.salary = Math.round((8000 + rc.followers * .08 + rc.sponsors * 6000) / 100) * 100;
  if (chance(.25)) say(pick([`Une ancienne vidéo ressort et refait le tour des réseaux.`, `L'algorithme t'a oublié·e cette semaine. Portée en berne.`, `Un autre ancien pro te taquine en commentaire. Les abonnés adorent.`]), 'n', 'Taf');
}
function influActions(j) {
  const p = S.p, rc = j.rc, L = [];
  L.push({ n: 'Poster du contenu', d: 'Croissance lente et sûre', run: () => {
    if (lim('influpost', 3)) return ['Ton téléphone a besoin de charger, et toi aussi.', 'x'];
    if (chance(.12)) { const g = Math.round(rc.followers * rnd(15, 40) / 100); rc.followers += g; fx({ happy: 6 }); return [`Vidéo virale ! +${fansFmt(g)} abonnés en quelques heures.`, 'big']; }
    if (chance(.15)) { rc.followers = Math.max(200, rc.followers - Math.round(rc.followers * rnd(3, 8) / 100)); return ['Contenu plat, personne n\'a accroché. Les statistiques font grise mine.', 'b']; }
    rc.followers += Math.round(rc.followers * rnd(2, 6) / 100) + 50; return ['Contenu du jour posté. Quelques nouveaux abonnés, tranquillement.', 'n'];
  } });
  L.push({ n: 'Signer un partenariat', d: rc.followers >= 10000 ? 'Argent facile, image en jeu' : 'Il te faut au moins 10 k abonnés', dis: rc.followers < 10000, run: () => {
    if (lim('infludeal', 2)) return ['Ton agence de placement de produit t\'a déjà assez sollicité·e cette année.', 'x'];
    const g = Math.round(rc.followers * rnd(15, 45) / 1000 / 100) * 100;
    fx({ money: g }); rc.sponsors++;
    if (chance(.2)) { rc.followers = Math.max(200, Math.round(rc.followers * .92)); return [`Partenariat signé (${fmt(g)}), mais les abonnés critiquent le côté « vendu ». Tu en perds quelques-uns.`, 'n']; }
    return [`Partenariat signé avec une marque : ${fmt(g)}. Tes abonnés n'y voient que du contenu sympa.`, 'g'];
  } });
  L.push({ n: 'Lancer un clash', d: 'Buzz garanti, risque d\'image', danger: 1, run: () => {
    if (lim('influclash', 1)) return ['Tu as déjà fait assez de bruit sur les réseaux cette année.', 'x'];
    if (chance(.45)) { const g = Math.round(rc.followers * rnd(20, 50) / 100); rc.followers += g; return [`Le clash buzze énormément. +${fansFmt(g)} abonnés en quelques jours.`, 'big']; }
    rc.followers = Math.max(200, Math.round(rc.followers * .85)); fx({ happy: -6 }); return ['Le clash se retourne contre toi. Vague de désabonnements.', 'b'];
  } });
  L.push({ n: 'Démissionner (fermer le compte pro)', danger: 1, run: () => { S.p.job = null; fx({ happy: -2 }); return ['Tu arrêtes de monétiser le compte. Il devient un souvenir figé dans le temps.', 'n']; } });
  return L;
}

/* ---------- Dispatch ---------- */
const RC_KIND = id => (id || '').startsWith('reconv_') ? id.slice(7) : null;
function reconvEnsure(j) {
  if (j.rc) return;
  const p = S.p, kind = RC_KIND(j.id);
  if (kind === 'coach') j.rc = coachInit(p.sport ? p.sport.id : null, p);
  else if (kind === 'tv') j.rc = tvInit(p, j);
  else if (kind === 'agent') j.rc = agentInit(p);
  else if (kind === 'influ') j.rc = influInit(p);
}
function reconvYear(j) {
  reconvEnsure(j);
  const kind = RC_KIND(j.id);
  if (kind === 'coach') coachYear(j);
  else if (kind === 'tv') tvYear(j);
  else if (kind === 'agent') agentYear(j);
  else if (kind === 'influ') influYear(j);
}
function reconvActions(j) {
  reconvEnsure(j);
  const kind = RC_KIND(j.id);
  if (kind === 'coach') return coachActions(j);
  if (kind === 'tv') return tvActions(j);
  if (kind === 'agent') return agentActions(j);
  if (kind === 'influ') return influActions(j);
  return [];
}
function reconvRows(j) {
  reconvEnsure(j);
  const kind = RC_KIND(j.id), rc = j.rc, rows = [];
  if (kind === 'coach') {
    rows.push(kv('Titre', esc(j.title)));
    if (!rc.nat) { rows.push(kv('Club', esc(rc.club))); rows.push(kv('Bilan de la saison', `${rc.w}V · ${rc.d}N · ${rc.l}D`)); }
    rows.push(barKV(`Réputation (${rc.rep})`, rc.rep, rc.warned ? '--bad' : '--good'));
    if (rc.warned) rows.push(kv('Statut', '<span style="color:var(--bad)">Sous pression du président</span>'));
  } else if (kind === 'tv') {
    rows.push(barKV(`Audience (${rc.audience})`, rc.audience, '--good'));
    if (rc.polemiques) rows.push(kv('Polémiques', rc.polemiques));
  } else if (kind === 'agent') {
    rows.push(kv('Portefeuille', rc.clients.length ? rc.clients.map(c => c.name).join(', ') : 'Aucun client pour l\'instant'));
    rows.push(kv('Transferts bouclés', rc.deals));
    rows.push(barKV(`Réputation (${rc.rep})`, rc.rep, '--good'));
  } else if (kind === 'influ') {
    rows.push(kv('Abonnés', fansFmt(rc.followers)));
    if (rc.sponsors) rows.push(kv('Partenariats', rc.sponsors));
  }
  rows.push(kv('Salaire', `<span class="num">${fmt(j.salary)}</span>/an`));
  rows.push(kv('Ancienneté', ans(j.yrs)));
  return rows.join('');
}
