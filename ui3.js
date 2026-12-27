/* ===== GALÈRE v3 — interface (3/3) : actions, émigration, profil, frise, créateur, mode Dieu, démarrage ===== */
UI.cat = 'all';
/* Un menu d'action : une seule liste, ou des sections si les entrées portent un groupe (g) */
function menuSecs(list, tag) {
  const secs = [];
  list.forEach(m => { const h = m.g || ''; let sc = secs.find(x => x.h === h); if (!sc) secs.push(sc = { h, items: [] }); sc.items.push({ n: m.n, d: m.d, dis: m.dis, danger: m.danger, ic: m.ic, c: m.danger ? 'var(--bad)' : m.c, rt: m.menu || m.fn ? '›' : null,
    fn: () => m.fn ? m.fn() : m.menu ? pushSheet(() => ({ title: m.n, secs: menuSecs(m.menu(), tag) })) : m.danger ? confirmBox(`${m.n} ?`, 'Confirmer', () => run(m.run, tag)) : run(m.run, tag) }); });
  return secs.length ? secs.map(x => x.h ? x : { items: x.items }) : [{ items: [] }];
}
function viewActs() {
  const p = S.p, list = activityList();
  const cats = ACT_CATS.filter(([k]) => list.some(a => a.cat === k));
  if (UI.cat !== 'all' && !cats.some(([k]) => k === UI.cat)) UI.cat = 'all';
  const shown = list.filter(a => UI.cat === 'all' || a.cat === UI.cat);
  const tiles = shown.map(a => { const ok = a.ok(p); return { n: a.n, d: ok ? a.d : (a.why ? a.why(p) : 'Pas dispo'), ic: a.ic, c: CAT_COLOR[a.cat], dis: !ok,
    fn: () => a.ui === 'health' ? pushSheet(viewHealth) : a.ui === 'emig' ? pushSheet(viewEmig) : a.ui === 'move' ? pushSheet(viewMoveFR) : a.ui === 'papiers' ? pushSheet(viewPapers) : a.ui === 'bourse' ? pushSheet(viewBourse) : a.ui === 'carnet' ? pushSheet(viewTravelLog) : a.menu ? pushSheet(() => ({ title: a.n, secs: menuSecs(a.menu(), a.n) })) : run(a.run, a.n) }; });
  return { title: p.prison ? 'Actions en prison' : 'Actions', intro: p.age < 6 ? 'Tu es tout petit. Le choix est limité, comme ta motricité.' : '',
    secs: [{ chips: [{ n: 'Tout', on: UI.cat === 'all', fn: () => { UI.cat = 'all'; refreshSheet(); } }].concat(cats.map(([k, n]) => ({ n, on: UI.cat === k, fn: () => { UI.cat = k; refreshSheet(); } }))), tiles }] };
}

/* ---------- Émigration ---------- */
const mult = v => '×' + v.toFixed(2).replace('.', ',').replace(/0$/, '');
const flagsOf = L => L.map(c => flagOf(c)).join(' ');
function viewEmig() {
  const p = S.p, K = C(), y = yearNow();
  const best = cc => { const o = visaOptions(cc).filter(v => v.ok); return o.length ? Math.max(...o.map(v => ['libre', 'retour', 'voyage'].includes(v.id) ? 2 : v.ch)) : 0; };
  const items = Object.keys(COUNTRIES).filter(cc => cc !== p.country).map(cc => ({ cc, X: econOf(cc), b: best(cc), ok: reachable(cc) }))
    .sort((a, b) => b.ok - a.ok || b.b - a.b).map(({ cc, X, b, ok }) => ok ? { av: `<span class="flag">${X.f}</span>`, n: X.n, d: `Salaires ${mult(X.sal)} · vie ${mult(X.cost)}${y >= 1500 ? ` · ${LANG_NAME[X.lang]}${speaks(p, X) ? ' ✓' : ''}` : ''}`,
      rt: `<span class="pill ${b > 1 ? 'good' : b >= .4 ? '' : 'bad'}">${b > 1 ? (y < 1914 ? 'Ouvert' : 'Libre') : b ? Math.round(b * 100) + ' %' : 'Fermé'}</span>`, fn: () => pushSheet(() => viewCountry(cc)) }
      : { av: '<span class="flag">❔</span>', n: X.n, d: 'Terre inconnue de tes contemporains', dis: true, fn: () => { } });
  return { title: y < -3000 ? 'Partir ailleurs' : 'Émigrer', hero: `<div class="card kv">${kv('Tu vis', `${K.f} ${esc(p.city)}${frDepOf(p) ? `<span class="fine" style="display:block">${esc(placeLine(p))}</span>` : ''}`)}${kv(y < 1914 ? 'Origines' : 'Nationalité', flagsOf(p.cits))}${y >= 1500 ? kv('Langues', p.langs.map(l => LANG_NAME[l]).join(', ')) : ''}${kv('En cours', p.visa ? `${flagOf(p.visa.cc)} ${p.visa.id === 'voyage' ? 'arrivée' : 'réponse'} dans ${ans(Math.max(1, p.visa.m))}` : 'Rien')}</div>`,
    intro: y < 1914 ? 'Pas de visa à ton époque : il suffit de payer le voyage, et de survivre au trajet.' : 'Les pourcentages indiquent ta meilleure chance d\'obtenir un visa aujourd\'hui. Règles simplifiées, inspirées du réel et de l\'époque.', secs: [{ h: 'Destinations', items }] };
}
function viewCountry(cc) {
  const p = S.p, y = yearNow(), X = econOf(cc), opts = visaOptions(cc);
  return { title: `${X.f} ${X.n}`, intro: esc(y < 1914 ? (y < -3000 ? 'Des terres où personne de ton clan n\'est jamais allé.' : 'Pas de frontières fermées, pas de visa : juste la route, ou la mer.') : X.note),
    hero: `<div class="card kv">${kv('Salaires', mult(X.sal))}${kv('Coût de la vie', mult(X.cost))}${kv('Net après impôts', Math.round(X.tax * 100) + ' % du brut')}${y >= 1500 ? kv('Langue', `${capF(LANG_NAME[X.lang])} ${speaks(p, X) ? '✓' : '✗'}`) : ''}${kv('Justice', X.jail > 1.2 ? 'Très sévère' : X.jail > 1 ? 'Sévère' : 'Classique')}${kv('Lieux', esc(X.cities.slice(0, 4).join(', ')) + (X.cities.length > 4 ? '…' : ''))}</div>`,
    secs: [{ h: 'Options', items: opts.map(o => { const dy = ans(Math.max(1, Math.round(o.m / 12))); return { n: o.n, ic: 'passport', c: '#38d9f5', dis: !o.ok,
      d: o.ok ? (o.id === 'voyage' ? `${o.d} Coût ${fmt(o.fee)} · trajet ${dy}${seaRisk(p.country, cc) ? ' · traversée risquée' : ''}` : `${o.d} Chances : ${Math.round(o.ch * 100)} %${o.fee ? ` · frais ${fmt(o.fee)}` : ''} · délai ${dy}`) : `${o.d} Condition : ${o.req}`,
      fn: () => confirmBox(o.id === 'voyage' ? `Partir pour ${X.n} ? Voyage : ${fmt(o.fee)}, ${dy} de trajet.` : `${o.n} pour ${X.n} ? ${o.fee ? `Frais : ${fmt(o.fee)}. ` : ''}${['retour', 'libre'].includes(o.id) ? 'Départ immédiat.' : `Réponse dans ${dy}.`}`, o.id === 'voyage' || o.id === 'retour' || o.id === 'libre' ? 'Partir' : 'Envoyer le dossier', () => { UI.stack = [viewActs]; run(() => applyVisa(cc, o), 'Émigration'); }) }; }),
      empty: 'Aucune option pour l\'instant.' }] };
}

/* ---------- Profil, frise et réglages ---------- */
const HID_LBL = [['disc', 'Discipline'], ['luck', 'Chance'], ['genes', 'Génétique'], ['fert', 'Fertilité'], ['charm', 'Charme'], ['will', 'Volonté']];
const VIS_LBL = [['happy', 'Bonheur'], ['health', 'Santé'], ['smarts', 'Intellect'], ['looks', 'Physique']];
function natCard(p) {
  const rows = p.cits.map(cc => kv(esc(countryName(cc)), `${flagOf(cc)}${cc === p.country ? ' <span class="fine">· résidence</span>' : ''}`));
  return `<div class="card kv">${rows.join('') || kv('Statut', 'Apatride')}</div>`;
}
function permitCard(p) {
  if (p.cits.includes(p.country)) return `<div class="card kv">${kv('Statut', `Chez toi : ${esc(countryName(p.country))}`)}${kv('Permis', 'Aucun nécessaire')}</div>`;
  if (p.permit) {
    const fast = natuFast(), thresh = fast ? 3 : 5, left = Math.max(0, thresh - p.resYears);
    const vname = (VISAS[p.permit.type] && VISAS[p.permit.type].n) || cap1(p.permit.type);
    return `<div class="card kv">${kv('Titre de séjour', esc(vname))}${kv('Validité', p.permit.long ? 'Permanent' : p.permit.m ? `encore ${ans(p.permit.m)}` : 'Temporaire')}${p.permit.noWork ? kv('Droit de travail', 'Non') : ''}${kv('Résidence', ans(p.resYears))}${kv('Naturalisable', left > 0 ? `dans ${ans(left)}${fast ? ' · conjoint·e local·e' : ''}` : 'Dès maintenant')}</div>`;
  }
  if (p.visa) return `<div class="card kv">${kv('Dossier en cours', `${flagOf(p.visa.cc)} ${esc(countryName(p.visa.cc))}`)}${kv('Réponse', `dans ${ans(Math.max(1, p.visa.m))}`)}</div>`;
  return `<div class="card kv">${kv('Statut', 'Aucun permis actif')}</div>`;
}
function viewPapers() {
  const p = S.p;
  const secs = [{ h: yearNow() < 1914 ? 'Origines' : 'Nationalités', html: natCard(p) }, { h: 'Permis & titre de séjour', html: permitCard(p) }];
  if (natuEligible(p)) secs.push({ items: [{ n: 'Demander la nationalité', ic: 'passport', c: '#3fe0a0', d: `Passer l'entretien de naturalisation ${C().f}`, fn: () => run(tryNatu, 'Naturalisation') }] });
  else if (!p.cits.includes(p.country) && !p.permit && !p.visa) secs.push({ items: [{ n: 'Émigrer', ic: 'plane', c: '#38d9f5', d: 'Trouver un visa ou un titre de séjour', rt: '›', fn: () => pushSheet(viewEmig) }] });
  return { title: 'Tes papiers', secs };
}
function viewPalmares() {
  const p = S.p, sp = p.sport, D = SP[sp.id];
  const kvs = [kv('Discipline', esc(D.n) + (sp.pos ? ` · ${esc(sp.pos)}` : ''))];
  if (sp.caps) kvs.push(kv('Sélections', sp.caps));
  if (sp.natCC) kvs.push(kv('Sélection nationale', `${flagOf(sp.natCC)} ${esc(countryName(sp.natCC))}`));
  if (sp.rec && (sp.rec.w || sp.rec.l)) kvs.push(kv('Bilan', `${sp.rec.w} V · ${sp.rec.l} D${sp.rec.ko ? ` · ${sp.rec.ko} KO` : ''}`));
  if (sp.best != null) kvs.push(kv('Record perso', esc(athleFmt(sp, sp.best))));
  const pal = palGroup(sp.pal || []).reverse();
  const mk = t => ({ ic: 'trophy', c: '#ffd23e', n: t, d: '', fn: () => { } });
  const natRe = /^Champion(?:ne)?\s*\(/, contRe = /Ligue des champions|Coupe des clubs champions|Grand club européen|EuroLeague|Coupe d'Europe des clubs champions|EHF Champions League|Coupe d'Europe\b/, indivRe = /^(Ballon d'Or|Golden Boy|MVP de la (NBA|WNBA|NFL|MLB|PWHL)|Trophée Hart|Meilleur joueur du monde|Meilleure? (buteu|marqueu)|Capitaine|Numéro 1)/;
  const nat = pal.filter(t => natRe.test(t)), cont = pal.filter(t => !natRe.test(t) && contRe.test(t)), indiv = pal.filter(t => !natRe.test(t) && !contRe.test(t) && indivRe.test(t)), dom = pal.filter(t => !natRe.test(t) && !contRe.test(t) && !indivRe.test(t));
  const secs = [];
  if (nat.length) secs.push({ h: `Sélection nationale (${nat.length})`, items: nat.map(mk) });
  if (cont.length) secs.push({ h: `Titres continentaux (${cont.length})`, items: cont.map(mk) });
  if (dom.length) secs.push({ h: `Titres de club & nationaux (${dom.length})`, items: dom.map(mk) });
  if (indiv.length) secs.push({ h: `Distinctions individuelles (${indiv.length})`, items: indiv.map(mk) });
  if (!secs.length) secs.push({ h: '0 titre et distinction', items: [], empty: 'Pas encore de trophée. Ça viendra.' });
  return { title: 'Palmarès sportif', hero: `<div class="card kv">${kvs.join('')}</div>`, secs };
}
function viewClub() {
  const p = S.p, sp = p.sport, D = SP[sp.id], club = sp.con && sp.con.club;
  if (!club) return { title: 'Championnat & club', secs: [{ items: [], empty: 'Pas de club pour le moment.' }] };
  const table = leagueTableFor(sp);
  const t = tierOf(sp);
  const standHtml = table.length ? `<div class="card kv">${table.map((r, i) => kv(`${i + 1}${r.me ? ' ·' : ''}`, `${esc(r.club)}${r.me ? ' <b>(toi)</b>' : ''} · ${r.pts} pts`)).join('')}</div>` : '';
  const id0 = clubIdentity(club);
  const idHtml = `<div class="card kv">${kv('Fondé en', id0.founded)}${kv('Surnom des supporters', esc(id0.nick))}${kv('Couleurs', esc(id0.colors))}${kv('Taille du kop', nf(id0.fans))}</div>`;
  const rumors = transferRumors(sp);
  const riv = clubRivalName(sp);
  const secs = [];
  if (table.length) secs.push({ h: `Classement · ${esc(t ? nm(t.n) : '')}`, html: standHtml });
  secs.push({ h: 'Identité du club', html: idHtml });
  if (riv) secs.push({ h: 'Rivalité', items: [{ n: `Jouer le derby contre ${riv}`, ic: 'fire', c: '#ff5d73', d: 'Match à enjeu particulier, une fois par saison', fn: () => run(() => playDerby(sp, riv), D.n) }] });
  secs.push({ h: 'Marché des transferts', items: rumors.map(t2 => ({ ic: 'briefcase', c: '#f6c343', n: t2, d: '', fn: () => { } })), empty: 'Marché calme pour l\'instant.' });
  return { title: 'Championnat & club', hero: `<div class="hero"><div><b>${esc(club)}</b><span>${esc(t ? nm(t.n) : '')}</span></div></div>`, secs };
}
function viewLeagues() {
  const p = S.p, sp = p.sport;
  const items = LEAGUES_TOP5.map(L => ({
    ic: 'shield', c: sp.targetLeague === L.id ? '#3fd18b' : '#8e7dff',
    n: `${flagOf(L.cc)} ${L.n}`,
    d: sp.targetLeague === L.id ? 'Championnat visé actuellement · voir les clubs' : `${L.clubs.length} clubs · voir les clubs`,
    rt: '›', fn: () => pushSheet(() => viewLeagueDetail(L.id))
  }));
  return { title: 'Championnats européens', hero: `<div class="card kv">${kv('Sport', esc(SP[sp.id].n))}${kv('Objectif', sp.targetLeague ? esc(LEAGUES_TOP5.find(L => L.id === sp.targetLeague).n) : 'Aucun pour le moment')}</div>`,
    secs: [{ h: 'Le Top 5 européen', items }] };
}
function viewLeagueDetail(id) {
  const L = LEAGUES_TOP5.find(x => x.id === id), p = S.p, sp = p.sport, targeted = sp.targetLeague === L.id;
  const clubItems = L.clubs.map(c => ({ ic: 'shield', c: '#38d9f5', n: c, d: sp.con && sp.con.club === c ? 'Ton club actuel' : '', fn: () => { } }));
  const canTarget = sp.id === 'foot' && sp.stage !== 'ret';
  const actItems = canTarget ? (targeted
    ? [{ n: 'Laisser tomber cet objectif', ic: 'down', c: '#ff5d73', d: 'Tu ne vises plus ce championnat en particulier', fn: () => run(() => { sp.targetLeague = null; return ['Tu laisses tomber cet objectif précis. Ton agent respire.', 'n']; }, 'Objectif') }]
    : [{ n: `Viser ${L.n}`, ic: 'star', c: '#3fd18b', d: 'Ton agent privilégiera les offres venant de ce championnat', fn: () => run(() => { sp.targetLeague = L.id; return [`Nouvel objectif : percer en ${L.n}. Ton agent passe des coups de fil.`, 'n']; }, 'Objectif') }]) : [];
  return { title: `${flagOf(L.cc)} ${L.n}`, hero: `<div class="hero"><div><b>${esc(L.n)}</b><span>${esc(countryName(L.cc))} · ${L.clubs.length} clubs</span></div></div>`,
    secs: [...(actItems.length ? [{ h: 'Objectif de carrière', items: actItems }] : []), { h: 'Clubs du championnat', items: clubItems }] };
}
function viewProfile() {
  const p = S.p, b = S.date.y - p.age, pl = placeInfo(p.country);
  const kvs = [kv('Âge', ans(p.age)), kv(G('Né en', 'Née en'), esc(yearLabel(b, 0))), kv('Époque', esc(eraOf().n)), kv('Pays', `${pl.f} ${esc(pl.n)}`), kv(yearNow() < 1500 ? 'Lieu' : 'Ville', esc(p.city)), ...(frDepOf(p) ? [kv(regionKind(), esc(placeLine(p)))] : []),
    kv('Langues', p.langs.map(l => LANG_NAME[l]).join(', ')), kv('Instruction', esc(eduName(p.degree))), kv('Logement', HOME_NAME[ownsHome() ? 'own' : p.home]), kv('Patrimoine', `<span class="num">${fmt(netWorth())}</span>`),
    kv('Casier', p.record ? `${p.record} condamnation${p.record > 1 ? 's' : ''}` : 'Vierge'), kv('Santé', esc(hpProfile())), kv('Célébrité', p.fame ? `${Math.round(p.fame)}/100` : G('Inconnu', 'Inconnue')), kv('Génération', p.gen), kv('Pays habités', flagsOf(p.lived))];
  { const V = HP().v, D = Object.keys(V).filter(k => V[k].d >= 20).sort((a, b) => V[b].d - V[a].d); if (D.length) kvs.push(kv('Dépendances', esc(D.map(k => `${VX[k].s} (${vLabel(V[k])})`).join(', ')))); }
  const secs = [{ html: `<div class="card kv">${kvs.join('')}</div>`, items: [
    { n: 'Défis & records', ic: 'trophy', c: '#ffd23e', d: `${Object.keys((metaLoad(), Meta.done)).length}/${CHALLENGES.length} défis complétés`, rt: '›', fn: () => pushSheet(viewChallenges) },
    { n: 'Ta vie dans l\'Histoire', ic: 'hourglass', c: '#ffb23e', d: 'La frise des époques et ce que tu as vécu', rt: '›', fn: () => pushSheet(viewTimeline) },
    { n: 'La carte du monde', ic: 'globe', c: '#38d9f5', d: 'Les territoires et leurs évolutions, au fil des guerres', rt: '›', fn: () => pushSheet(viewWorld) },
    { n: 'Ton dossier médical', ic: 'stetho', c: '#ff5d73', d: hpSummary(), rt: '›', fn: () => pushSheet(viewHealth) },
    { n: 'Changer de look', ic: 'scissors', c: '#c77dff', d: 'Coiffeur, coloration, lunettes, barbe', rt: '›', fn: () => { UI.cat = 'look'; pushSheet(viewActs); } }] }];
  if (p.god) secs.push({ h: 'Stats cachées · mode Dieu', html: `<div class="card kv">${HID_LBL.map(([k, n]) => barKV(`${n} (${hid(k)})`, hid(k), '--hot')).join('')}${barKV(`Athlétisme (${p.ath})`, p.ath, '--good')}${kv('Don', p.gift && SP[p.gift] ? esc(SP[p.gift].n) : 'Aucun')}</div>` });
  return { title: 'Ton profil', hero: `<div class="hero">${playerPf()}<div><b>${esc(p.first + ' ' + p.last)}</b><span>${esc(status())}</span></div></div>`, secs };
}
function viewTimeline() {
  const p = S.p, E = eraOf(), L = lifeAt(), cur = curAt(), y = yearNow();
  const facts = [kv('Années', `${esc(yearLabel(E.from, 0))} → ${E.to >= 2300 ? '…' : esc(yearLabel(E.to, 0))}`), kv('Monnaie', esc(CUR_NAME[cur.u] || cap1(cur.u))), kv('Vieillesse', `vers ${L.old} ans`), kv('Mortalité infantile', L.child > .02 ? 'Terrible' : L.child > .005 ? 'Élevée' : 'Faible'),
    kv('Travail des enfants', y < -3000 ? 'Dès qu\'on tient debout' : `Dès ${minWorkAge()} ans`), kv('École', y < 1882 ? 'Pour les riches' : `Obligatoire jusqu'à ${schoolAge()} ans`)];
  const lived = histOfLife().slice().reverse();
  return { title: 'La frise du temps', hero: `<div class="card"><div class="eraHead" style="--c:${E.col}">${ic(E.ic)}<b>${esc(E.n)}</b></div><p class="fine" style="margin:6px 0 12px">${esc(E.blurb)}</p><div class="kv">${facts.join('')}</div></div>`,
    secs: [{ h: 'Ta vie dans l\'Histoire', items: lived.map(h => ({ ic: 'hourglass', c: E.col, n: `${yearLabel(h.y, h.m)} · ${h.tag}`, d: h.t, fn: () => { } })), empty: 'Rien de notable pour l\'instant. L\'Histoire attend son heure.' },
      { h: 'Les époques', items: ERAS.map(e => ({ ic: e.ic, c: e.col, n: e.n, d: `${yearLabel(e.from, 0)} → ${e.to >= 2300 ? '…' : yearLabel(e.to, 0)} · ${e.blurb}`, rt: e === E ? '<span class="pill hot">Tu es ici</span>' : '', fn: () => { } })) }] };
}
function viewChallenges() {
  metaLoad(); updateRecords(); checkChallenges();
  const done = Meta.done, r = Meta.rec, cats = [];
  for (const c of CHALLENGES) { let g = cats.find(x => x.h === c.cat); if (!g) { g = { h: c.cat, items: [] }; cats.push(g); } g.items.push(c); }
  const n = Object.keys(done).length, tot = CHALLENGES.length;
  const recKv = [kv('Patrimoine le plus haut', `<span class="num">${fmt(r.richest)}</span>`), kv('Vie la plus longue', r.longest ? `${r.longest} ans` : '—'), kv('Plus d\'enfants', r.kids || 0), kv('Plus de pays visités', r.countries || 0), kv('Célébrité maximale', r.fame ? `${Math.round(r.fame)}/100` : '—')];
  const secs = [{ h: 'Tes records, toutes vies confondues', html: `<div class="card kv">${recKv.join('')}</div>` }];
  cats.forEach(g => secs.push({ h: `${g.h} (${g.items.filter(c => done[c.id]).length}/${g.items.length})`,
    items: g.items.map(c => ({ n: c.n, d: c.d, ic: done[c.id] ? 'trophy' : 'lock', c: done[c.id] ? '#ffd23e' : '#6b7280', rt: done[c.id] ? '✓' : '', fn: () => { } })) }));
  return { title: 'Défis & records', hero: `<div class="hero"><div>${ic('trophy')}</div><div><b>${n}/${tot} défis complétés</b><span>Ils se débloquent en jouant, vie après vie</span></div></div>`, secs };
}
function viewSettings() {
  return { title: 'Réglages', secs: [
    { h: 'Apparence', items: [
      { n: 'Sombre', ic: 'moon', c: '#c77dff', d: 'Toujours en mode sombre', rt: Theme.mode === 'dark' ? '✓' : '', fn: () => { setTheme('dark'); refreshSheet(); } },
      { n: 'Clair', ic: 'sun', c: '#ffb23e', d: 'Toujours en mode clair', rt: Theme.mode === 'light' ? '✓' : '', fn: () => { setTheme('light'); refreshSheet(); } },
      { n: 'Automatique', ic: 'contrast', c: '#5aa9ff', d: 'Suit les réglages de ton appareil', rt: Theme.mode === 'auto' ? '✓' : '', fn: () => { setTheme('auto'); refreshSheet(); } }] },
    { h: 'Sauvegarde', html: saveCard(), items: [
      { n: 'Sauvegarder maintenant', ic: 'save', c: '#3fe0a0', d: Saves.cur != null ? `Emplacement ${Saves.cur + 1}` : '', fn: async () => { const ok = await Saves.flushNow(); toast(ok ? (Saves.mode === 'cloud' ? 'Sauvegardé dans ton compte Claude.' : 'Sauvegardé sur cet appareil.') : 'La sauvegarde en ligne n\'a pas marché. Ta partie reste gardée sur cet appareil.'); refreshSheet(); renderTop(); } },
      { n: 'Mes sauvegardes', ic: 'cloud', c: '#5aa9ff', d: `Changer de vie, ${SLOTS} emplacements`, rt: '›', fn: async () => { await Saves.flushNow(); closeSheet(); showSlots(); } }] },
    { h: 'Le jeu', items: [{ n: 'Défis & records', ic: 'trophy', c: '#ffd23e', d: `${Object.keys((metaLoad(), Meta.done)).length}/${CHALLENGES.length} défis complétés`, rt: '›', fn: () => pushSheet(viewChallenges) },
      { n: 'La frise du temps', ic: 'hourglass', c: '#ffb23e', d: `${ERAS.length} époques, de la préhistoire au futur`, rt: '›', fn: () => pushSheet(viewTimeline) },
      { n: 'La carte du monde', ic: 'globe', c: '#38d9f5', d: `${WSNAP.length} grandes périodes, ${WREG.length} territoires`, rt: '›', fn: () => pushSheet(viewWorld) },
      { n: 'Notes de mise à jour', ic: 'spark', c: '#ff2e74', d: `Version ${VERSION}`, rt: '›', fn: () => pushSheet(viewPatch) },
      { n: 'Commencer une nouvelle vie ici', danger: 1, d: `Remplace la vie de l'emplacement ${(Saves.cur ?? 0) + 1}`, fn: () => confirmBox('Abandonner cette vie et repartir de zéro dans cet emplacement ? Pour la garder, prends un emplacement libre depuis « Mes sauvegardes ».', 'Recommencer ici', () => { closeSheet(); showStart(Saves.cur); }) }] }] };
}
const PATCHES = [
  { v: '6.30', name: 'Le Carrefour en profondeur', date: '27 décembre 2026', items: () => [
    'Le Carrefour est vivant : Raymond le contrôleur (et son escargot Gustave), la buvette où se croisent des gens de tous les mondes, le panneau des départs et les objets trouvés',
    'Six mondes cachés : le Royaume des Chats, le Pays des Chaussettes perdues, le Monde où c\'est toujours lundi, le Monde Miroir, l\'Administration des Mondes, et Gérard',
    'Les missions du Voyageur à travers plusieurs mondes (la valise perdue, le colis qui fait tic-tac, les fragments de Gérard), des reliques rares, et des reliques à combiner',
    'Après le Néant, un nouveau méchant : Monsieur Gomme, inspecteur de l\'Administration des Mondes, qui efface tout ce qui n\'est pas conforme. Rassemble trois tampons et dépose ta réclamation'
  ] },
  { v: '6.29', name: 'Le Carrefour des Mondes', date: '27 décembre 2026', items: () => [
    'Tous les mondes sont reliés : le Voyageur, un drôle de type à la valise couverte d\'autocollants, apparaît dans tous les univers et d\'une vie à l\'autre. Il te donne le ticket du Carrefour des Mondes',
    'Le Carrefour : saute librement vers Aldaron, la Galaxie, les Terres Gâchées, les Caraïbes des pirates ou les années 30, puis rentre chez toi quand tu veux',
    'Ramène des reliques de chaque monde, et un compagnon d\'ailleurs peut s\'accrocher à ta veste (un droïde dépressif, un nain grognon, un perroquet qui jure…). Tes enfants en héritent',
    'Ta lignée se souvient de tes vies passées, et tu rassembles des Clés pour affronter le Cœur du Néant. Plus neuf trophées « Entre les mondes »'
  ] },
  { v: '6.28', name: 'La Mafia en profondeur', date: '27 décembre 2026', items: () => [
    'Fonde ta propre famille : recrute un consigliere, un bras droit, une gâchette, un comptable, un chauffeur et un indic, avec leur loyauté… et les mouchards',
    'La guerre des gangs quartier par quartier contre un rival juré : attaques, trêves au restaurant, empoisonnement, fusion ou règlement de comptes final',
    'Tes affaires : salle de jeu, paris sur les courses, syndicat des dockers, laverie pour blanchir et grand casino',
    'Des missions et un grand final pour chaque voie, la romance de film noir, la prison où tu continues tes affaires (ou tu t\'évades), Hollywood et la vieillesse du parrain (héritier, Floride ou Corse, mémoires)'
  ] },
  { v: '6.27', name: 'La Mafia des années 30', date: '27 décembre 2026', items: () => [
    'Nouvel univers : la Mafia des années 30. Chicago, New York, Atlantic City, Detroit, La Nouvelle-Orléans, et le milieu de Marseille et de Paris, avec dollars ou francs selon la ville',
    'Quatre voies : gangster (familles, racket, braquages, prendre un quartier), flic ou agent fédéral (descentes, planques, enveloppes…), bootlegger (alambics, livraisons de nuit, voitures rapides, absinthe en France) et patron de club de jazz (soirées, stars, protection)',
    'La chaleur de la police, les flics achetés, les procès (jury, avocat, ou tu balances), le fisc, les fusillades, les courses-poursuites et les chaussures en ciment',
    'La vraie histoire, de la Prohibition au krach de 1929, à la fin de la Prohibition et aux congés payés, et un grand récit : le Diamant de la Veuve Noire',
    'Les portails peuvent mener aux années 30, et le Néant s\'en prend aussi à la ville'
  ] },
  { v: '6.26', name: 'Les Caraïbes en profondeur', date: '27 décembre 2026', items: () => [
    'Ton équipage : recrute un second, un canonnier, un chirurgien, une vigie, un cuisinier et un quartier-maître, avec leur nom, leur loyauté… et leurs trahisons',
    'Batailles navales en plusieurs tours : bordées de canons, manœuvres pour prendre le vent, abordage, pavillon qui fait peur et fuite',
    'Explore des îles : épaves, volcans, ruines anciennes, tortues géantes, habitants des îles et l\'île qui n\'existe pas',
    'Ta légende : réputation, prime sur ta tête, avis de recherche raté, chasseurs de primes, chansons et ton propre pavillon',
    'Des missions et un grand final pour chaque voie, ton repaire sur une île (taverne, chantier, canons, entrepôt secret) et cinq confréries à rejoindre',
    'Nouvelles légendes : feu de Saint-Elme, Manman Dlo, le capitaine sans tête, le perroquet qui sait, le serpent de mer et la mer des Sargasses'
  ] },
  { v: '6.25', name: 'Les Caraïbes des pirates', date: '27 décembre 2026', items: () => [
    'Nouvel univers : les pirates, dans les vraies Caraïbes vers 1700. Huit ports (Tortuga, Nassau, Port Royal, La Havane, Carthagène, Saint-Pierre, Petit-Goâve, Willemstad), trois époques et la vraie histoire de l\'âge d\'or de la piraterie',
    'Quatre voies : pirate (abordages, trésors enterrés, code des pirates, pardon du roi), officier de marine (chasse aux pirates, tribunal), corsaire (lettre de marque, et quand la paix est signée…) et marchand ou contrebandier',
    'Ton navire, de la chaloupe au vaisseau de ligne, ton équipage et sa loyauté, les mutineries, le scorbut et la corde si tu te fais prendre',
    'Les légendes sont vraies : le Hollandais volant, les sirènes, le trésor maudit de l\'île aux Crânes et le kraken. Et un grand récit, le Galion des Âmes',
    'Les portails peuvent mener aux Caraïbes, et le Néant s\'ouvre aussi en pleine mer'
  ] },
  { v: '6.24', name: 'Les Terres en profondeur', date: '27 décembre 2026', items: () => [
    'Cinq factions à rejoindre : la Horde Chromée, la Compagnie des Routes, les Purs, l\'Abri 12 et les Mutants du Marais. Chacune a ses grades, ses missions, ses ennemis et un grand moment qui peut changer les Terres',
    'Une mission spéciale et un grand final pour chaque voie : le Convoi d\'Or et le trône des Routes, la Tour du Signal et le Cœur de la Ville Morte, le Grand Hiver et l\'Alliance des Camps, la route du sel et la Bourse des Terres',
    'Des compagnons : un chien à deux têtes, un robot d\'avant, un ami mutant ou un vautour apprivoisé, qui t\'aident en expédition et vieillissent avec toi',
    'Sept nouveaux événements (tempête radioactive, bêtes mutantes, conserve douteuse, duel à la clé à molette, concert de Radio Cendres, enfant perdu, cache inondée), et des mutations qui débloquent des choix spéciaux',
    'Les capsules valent maintenant de vraies sommes : fini les « moins d\'une capsule »'
  ] },
  { v: '6.23', name: 'Les Terres Gâchées', date: '27 décembre 2026', items: () => [
    'Nouvel univers : le post-apo. Les Terres Gâchées, longtemps après la Chute, avec six zones (Fort-Rouille, les Tours Mortes, la Cuvette, le Marais Fluo, la Route Infinie, l\'Abri 12), trois ères et des capsules en guise de monnaie',
    'Quatre voies : pillard (raids, véhicule à bricoler, Course des Carcasses), fouilleur (ruines, reliques d\'avant, zones interdites), chef de camp (bâtir, nourrir, défendre contre la Horde Chromée) et marchand des routes (caravanes, troc, droits de passage)',
    'Les mutations : choisis la tienne à la naissance (troisième œil, peau de fer, branchies, phosphorescence…) ou attrape-la en fouillant trop. Gare aux Purs, qui détestent les mutants',
    'Radio Cendres, les Enfants de l\'Atome et le Culte du Grand Avant, des métiers des Terres, deux sports (Course des Carcasses et Cage de Tôle), un grand récit (l\'Abri Zéro), un rival, un mentor et ta légende',
    'Les portails peuvent aussi mener dans les Terres Gâchées, et le Néant les attaque'
  ] },
  { v: '6.22', name: 'La galaxie à part entière', date: '27 décembre 2026', items: () => [
    'Six espèces jouables dans la galaxie : humain, Rokh, Kriss, Vaporien, Gloub et Sérak, chacune avec ses noms, sa naissance, ses talents et sa durée de vie (un Rokh peut dépasser quatre cents ans, un Kriss brûle sa vie en cinquante)',
    'Des métiers par espèce et par planète : négociateur Kriss, télépathe de bord, câlinothérapeute Gloub, maître d\'armes Sérak, dresseur de vers des sables sur Kessar, plongeur sur Thalassa…',
    'La vie galactique : petites scènes de chaque planète et de chaque espèce, spécisme dans les cantinas, guerres de mèmes entre planètes',
    'Le Néant attaque aussi la galaxie, et certains portails mènent maintenant dans l\'espace au lieu d\'Aldaron',
    'Les maladies suivent l\'âge ressenti des peuples qui vivent longtemps : fini les elfes de 150 ans avec Alzheimer'
  ] },
  { v: '6.21', name: 'Des vies qui deviennent des légendes', date: '27 décembre 2026', items: () => [
    'Un grand récit en quatre chapitres dans chaque monde : l\'Affaire Prométhée chez les héros, la Prophétie du Vieux Chêne chez les sorciers, la Couronne Brisée en Aldaron et le Signal dans la galaxie. Tes choix décident de la fin',
    'Un rival et un mentor qui te suivent toute ta vie : défis, réconciliations, derniers conseils, et un dernier face-à-face sur un banc quand vous êtes vieux',
    'Ta légende : à ta mort, un texte raconte ce que les mondes retiendront de toi, avec de nouveaux titres (Celui qui a fait reculer le Rien, Héros d\'une légende, Voyageur des mondes, Acolyte légendaire…)',
    'Plus d\'actualités et de petites scènes de vie dans les quatre mondes, pour que chaque année ait sa surprise'
  ] },
  { v: '6.20', name: 'Les mondes se rencontrent', date: '27 décembre 2026', items: () => [
    'Le monde des héros, même sans cape : combats qui pulvérisent ta voiture, sauvetages en direct, prises d\'otages, conventions de fans',
    'Le pouvoir tardif : si tu es né sans pouvoir, il peut quand même se réveiller, à 30, 45 ou 60 ans',
    'Deviens l\'acolyte d\'un héros (missions, QG, requin à nourrir) ou chasseur de métahumains (gadgets, primes, et des vilains rancuniers)',
    'Des portails vers Aldaron s\'ouvrent dans le monde normal, chez les héros et chez les sorciers. Les bleus te ramènent un jour, les rouges se referment pour toujours',
    'Le Néant, une chose venue d\'ailleurs, grignote les mondes des héros, des sorciers et d\'Aldaron. Fissures, actualités inquiétantes, et une bataille finale où tout le monde s\'allie'
  ] },
  { v: '6.19', name: 'Aldaron, un monde à part entière', date: '27 décembre 2026', items: () => [
    'Fini la France déguisée : Aldaron a cinq royaumes (Valcorne, Sylvaë, Grimmholt, les Terres Brûlées, les Collines Rondes), deux cités libres (Port-Franc et Hautemarche) et les Marches Sauvages, chacun avec ses villes, ses fiefs et sa monnaie',
    'Chaque peuple a ses prénoms et ses noms. À la création, tu choisis ta terre natale, et tu peux naître loin des tiens',
    'Les peuples ne vivent pas aussi longtemps : les elfes traversent les siècles (une année par tour), les nains vivent deux fois plus que les humains, les orcs brûlent leur vie plus vite',
    'Talents et métiers par peuple : forgeron runique chez les nains, archer de la garde sylvestre et enchanteur chez les elfes, chevalier de Valcorne, guerrier du clan, cuisinier des Collines, et une vingtaine de métiers d\'Aldaron (chasseur de primes, dresseur de griffons, alchimiste, barde, tueur de monstres…)',
    'Tensions et alliances : les royaumes se déclarent la guerre et signent des traités. On peut t\'enrôler, tu peux payer un remplaçant ou fuir vers une cité libre, et les couples mixtes font jaser',
    'Politique et trônes : cour royale, grand conseil des clans, conseil des Anciens ou échevins des cités libres, guildes à rejoindre, et une couronne propre à chaque royaume',
    'Les jeux d\'Aldaron : joute de griffons, lancer de nains, tir à l\'arc, bras de fer, concours de tartes, échecs runiques et course de wyvernes, jusqu\'au Grand Tournoi des Cinq Peuples. Et deux vraies carrières sportives : la lutte des Cinq Peuples et la course de griffons'
  ] },
  { v: '6.18', name: 'Les mondes au sérieux', date: '23 décembre 2026', items: () => [
    'Fin des incohérences entre les mondes : pas de Noël dans la galaxie, pas de curé en Aldaron, pas de marquis sur Lyrae, pas d\'iPhone ni de Bali chez des gens qui ne se souviennent même plus de la Terre',
    'Religions inventées : le Culte des Étoiles dans la galaxie, et en Aldaron une foi par peuple (la Foi de l\'Aube, la Mère-Forêt des elfes, le Forge-Père des nains, les Esprits des Ancêtres des orcs, la Dame des Récoltes des halfelins), avec leurs fêtes, leurs rites, leurs pèlerinages et leur clergé',
    'Chaque monde meurt à sa façon : sas mal fermés et tempêtes solaires dans la galaxie, trolls, griffons et champignons douteux en Aldaron. Et les saisons ont leurs propres petites nouvelles',
    'La galaxie a son propre catalogue : capsules à Lyrae, cabanes flottantes sur Thalassa, speeders, navettes, croiseurs et petites lunes privées',
    'École de magie : les griffons ne servent plus que dans le monde des sorciers (banque des korrigans, carrières, événements magiques). Chez les Sans-Don, on paie en euros ou en francs',
    'Super-héros : la date affiche la vraie année et l\'année de l\'Éveil. Les onglets Pouvoirs, Magie et Aventure ont toujours une fiche, même sans pouvoir ni lettre',
    'Moins de répétitions : les actualités, les scènes de vie des planètes et la taverne évitent de resservir les mêmes lignes, et le coach galactique se fait plus discret',
    'Corrections : le procès sans chef d\'accusation, les « depuis 1987 » au Moyen Âge, les téléphones avant les portables, « Ta ennemi juré », « Les Républicains l\'emporte », les parents de 17 ans députés, et bien d\'autres'
  ] },
  { v: '6.17', name: 'Cent pouvoirs', date: '23 décembre 2026', items: () => [
    'Super-héros : un curseur de potentiel de pouvoir à la création, comme pour l\'Éther. À partir de 55, un pouvoir se réveille à l\'adolescence. En dessous, une vie ordinaire dans un monde de héros',
    'Le pouvoir est tiré au hasard parmi cent pouvoirs possibles : arrêter le temps, portails, immortalité, transformation en dragon… et quelques pouvoirs bien nuls, comme le ronflement sismique'
  ] },
  { v: '6.16', name: 'Symbiose : la galaxie, c\'est ta vie', date: '14 décembre 2026', items: () => [
    'Symbiose, Space opera d\'abord : un nouvel onglet Galaxie dans la barre du bas. Il regroupe ta planète, ton ère, ta voie, ta jauge d\'Éther, ta lame, tes missions, tes pouvoirs et ton sport, au lieu d\'être caché dans les Actions',
    'La vie quotidienne galactique s\'invite dans le fil chaque année (droïdes détraqués, pannes de gravité, embouteillages spatiaux, voisins extraterrestres…), et les événements terriens de base se font plus rares',
    'Tes proches ont leur rôle dans la galaxie : pilotes, contrebandiers, sénateurs, Gardiens de l\'Éther. Ils réagissent à ta voie, te font faire un tour dans leur vaisseau ou méditent avec toi',
    'Ta voie compte comme ton métier : elle apparaît dans l\'onglet Carrière, et choisir ta voie te fait quitter ton ancien boulot'
  ] },
  { v: '6.15', name: 'Sensible à l\'Éther ?', date: '14 décembre 2026', items: () => [
    'Space opera : à la création, un curseur de sensibilité à l\'Éther de 0 à 100. À partir de 55, tu es sensible : la Gardienne de l\'Éther vient te chercher à tes huit ans, à coup sûr. En dessous, l\'Ordre ne te repère pas',
    'Correction : l\'option « Naître dans la noblesse » (chevaliers et patriciens romains) n\'apparaît plus dans la création d\'un perso du Space opera'
  ] },
  { v: '6.14', name: 'Les Gardiens et l\'Abîme', date: '14 décembre 2026', items: () => [
    'Space opera : les Gardiens de l\'Éther et les Seigneurs de l\'Abîme passent en version complète',
    'Neuf pouvoirs de l\'Éther à débloquer : poussée, bond, suggestion mentale, soin, vision du futur, bouclier… et, côté obscur, la poigne, les éclairs et le drain de vie',
    'Ta lame-lumière a sa couleur et ton style de combat (Écran, Tempête ou Vent). Des duels contre des rivaux, des chasseurs, des Seigneurs de l\'Abîme ou des Gardiens',
    'Ton maître te forme, puis tu prends ton propre apprenti. Les Épreuves du Temple, le Conseil de l\'Ordre, et dans le Chaos, tu peux refonder l\'Ordre',
    'Une jauge lumière/obscurité. Avec assez d\'Éther, tu peux rejoindre l\'Abîme dès seize ans. La Règle des deux : défier ton maître pour devenir Seigneur Noir, en sachant que ton apprenti te trahira un jour. La rédemption reste possible',
    'Tout dépend de l\'ère : âge d\'or sous la République, traque par les Chasseurs de l\'Empereur sous l\'Empire, derniers survivants dans le Chaos'
  ] },
  { v: '6.13', name: 'Des ères qui durent des siècles', date: '14 décembre 2026', items: () => [
    'Space opera : les ères durent enfin des siècles. La République va de l\'an 1 à l\'an 700, l\'Empire Solaire de 701 à 1500, et l\'Ère du Chaos de 1501 à 2300. Tu peux naître à n\'importe quelle année de cette frise',
    'L\'histoire de la galaxie est étalée sur ces deux mille ans : fondation de la République, couronnement de l\'Empereur, naissance de l\'Alliance de l\'Aube, Grande Guerre, chute de l\'Empire…'
  ] },
  { v: '6.12', name: 'Une seule frise du temps', date: '14 décembre 2026', items: () => [
    'Création de personnage, univers spéciaux : la frise de l\'année de naissance couvre maintenant toute l\'histoire de l\'univers (par exemple de l\'an 3100 à l\'an 3300 de l\'Ère galactique). Quand tu fais glisser le curseur, l\'ère change toute seule',
    'Changer d\'ère ne change plus ton prénom dans les univers spéciaux'
  ] },
  { v: '6.11', name: 'Sports galactiques', date: '14 décembre 2026', items: () => [
    'Sports galactiques : dans le Space opera, les sports terriens laissent la place à six sports de la galaxie : gravball, course de vaisseaux, boxe en apesanteur, surf des anneaux, et le football et le tennis des ancêtres en version galactique',
    'Commence tout petit, passe des essais en ligue, deviens pro, star puis légende. Ligue de ta planète, Coupe des Cinq Mondes et Jeux Galactiques tous les quatre ans',
    'Transferts entre planètes (tu déménages avec ton club), sponsors et célébrité, blessures et chirurgie bionique',
    'Le côté sombre : neuro-stimulants et contrôles antidopage, parieurs et matchs truqués',
    'La retraite sportive, puis la reconversion en coach',
    'Les activités des autres univers ne s\'affichent plus en grisé dans ta vie normale'
  ] },
  { v: '6.10', name: 'École de magie : un monde à part', date: '14 décembre 2026', items: () => [
    'L\'École de magie devient un monde à part : les vraies dates, vues côté sorciers. Une histoire magique datée se mêle à la nôtre (la Loi du Voile, la Révolution, la tour Eiffel, Mai 68…), et L\'Écho du Chaudron donne l\'actualité chaque année',
    'Le secret est total : les Sans-Don ne savent rien. Gare aux journalistes trop curieux, à qui il faudra peut-être effacer la mémoire',
    'La monnaie des sorciers, les griffons d\'or, et la Banque des Korrigans : coffre avec intérêts, prêts et korrigans très insistants quand la dette grossit',
    'Douze métiers de sorciers dans l\'onglet Taf : fabricant de baguettes, briseur de malédictions, guérisseur, effaceur de mémoire, joueur pro de Volée…',
    'Le Conseil des Arcanes : présente-toi aux élections, siège, deviens doyen puis Grand Chancelier. Et des débats sur les lois magiques',
    'Tu peux naître sans don dans une famille de sorciers : rester dans le monde magique, vivre chez les Sans-Don, ou peut-être voir ton don se réveiller en retard'
  ] },
  { v: '6.09', name: 'Space opera : un monde à part', date: '14 décembre 2026', items: () => [
    'Le Space opera devient un monde à part : que des mondes inventés, la Terre n\'est plus qu\'une légende. Tu choisis ta planète natale à la création',
    'Chaque planète a ses quartiers, ses prénoms et sa monnaie : néocrédits sur Lyrae, écailles sur Kessar, perles sur Thalassa, jetons sur Brume-Noire, soleils sur Aurélia',
    'La politique change selon l\'ère : la République et son Sénat, puis l\'Empire Solaire, puis le chaos des seigneurs de guerre. Ta carrière politique suit l\'ère, avec des titres différents',
    'Une histoire galactique datée (de la fondation de la République à l\'effondrement de l\'Empire) et l\'actualité de la galaxie chaque année',
    'L\'école de la galaxie (crèche orbitale, collège orbital, lycée stellaire), l\'Académie spatiale (pilote, officier, ingénieur), l\'Université galactique et la xénomédecine',
    'Plus de métiers terriens : place aux métiers de la galaxie (mineur d\'astéroïdes, cuisinier orbital, avocat galactique, terraformeur, médecin de bord…) et aux carrières de la flotte'
  ] },
  { v: '6.08', name: 'Ligues et Résistance', date: '14 décembre 2026', items: () => [
    'Trois ligues rivales chez les super-héros : la Ligue Hexagonale, les Sentinelles du Sud et la Brigade Nocturne. Tu postules, tu pars en mission et tu montes en grade : recrue, membre, capitaine, puis leader',
    'Rivalités entre ligues sur le terrain, et en tant que leader, la gestion de ta ligue : sponsors, recrues, egos',
    'La Résistance des Masques pendant le Grand Recensement : recruter des héros clandestins, saboter la police des pouvoirs, libérer les prisonniers du Pénitencier de l\'Atlantique',
    'Deviens lieutenant puis chef de la Résistance, et tente de faire tomber la loi avant l\'heure',
    'Plus de vie à l\'Institut Prométhée : rival de promo, élève qui perd le contrôle, sorties en douce, visite d\'un recruteur et examen final'
  ] },
  { v: '6.07', name: 'Super-héros : un monde à part', date: '14 décembre 2026', items: () => [
    'Super-héros devient un univers à part : une histoire 100 % inventée en cinq ères (l\'Éveil, l\'Âge des Masques, la Guerre des Ligues, le Grand Recensement, l\'Ère Ouverte), avec son calendrier « An X de l\'Éveil » et des événements datés qui changent selon l\'ère',
    'Plus d\'histoire terrestre réelle dans cet univers : à la place, l\'actualité du monde des héros chaque année',
    'Tu peux naître sans pouvoir et vivre en humain normal dans un monde de héros. Avec un pouvoir, l\'Institut Prométhée (école pour jeunes métahumains) te propose une place',
    'Le Grand Recensement : te déclarer avec un bracelet, ou passer dans la clandestinité avec la Résistance des Masques et la police des pouvoirs aux trousses. Débats et manifs sur les lois des pouvoirs',
    'Huit métiers propres à cet univers : agent aux Affaires métahumaines, avocat des métahumains, expert en dégâts héroïques, journaliste super-héros, chercheur en génétique métahumaine, costumier, agent de stars, gardien de prison sous-marine'
  ] },
  { v: '6.06', name: 'Des univers sans la Terre', date: '14 décembre 2026', items: () => [
    'Space opera et Médiéval fantasy n\'ont plus d\'histoire terrestre : plus d\'événements historiques réels, de guerres réelles (Guerre de Cent Ans, croisades…), d\'histoire religieuse ni de baptêmes ou communions',
    'Ton acte de naissance se passe dans ton univers (« Tu es né sur Kessar, en An 3120 de l\'Ère galactique »), avec des anecdotes de naissance adaptées (droïde de maternité, barde de passage…)'
  ] },
  { v: '6.05', name: 'Une timeline par univers', date: '14 décembre 2026', items: () => [
    'Chaque univers a maintenant sa propre timeline : à la création, l\'univers se choisit en premier, tout en haut',
    'Space opera : trois ères à lui (Colonisation, Empire Solaire, Grande Guerre) et son propre calendrier (« An 3150 de l\'Ère galactique »). Plus l\'ère est tardive, plus l\'Empire est puissant',
    'Médiéval fantasy : trois âges (Âge des Dragons, Âge des Couronnes, Âge sombre) et le calendrier d\'Aldaron (« An 412 de l\'Âge des Couronnes »). Pendant l\'Âge sombre, la Horde du Roi-Liche arrive plus vite',
    'Super-héros et École de magie gardent nos vraies époques (dès 1900 pour les héros, dès 1700 pour la magie). « Tout relancer » garde ton univers'
  ] },
  { v: '6.04', name: 'Univers spéciaux : le médiéval fantasy', date: '14 décembre 2026', items: () => [
    'Nouvel univers spécial : le Médiéval fantasy ! Le continent inventé d\'Aldaron (dès l\'an 500). À la création, choisis ta race : humain, elfe, nain, orc ou halfelin, chacune avec ses atouts et son royaume',
    'Aventurier : troll sous le pont, donjons piégés, princesse « enlevée », compagnons d\'aventure de toutes les races, et Vorthax le Rouge, le dragon de la Montagne Noire (le combattre, lui parler, ou lui voler une pièce)',
    'Mage : grimoires, tournoi de mages, faire pleuvoir pour le roi, et un pacte avec un démon… qui revient un jour réclamer son dû',
    'Voleur de la Guilde du Rat, jusqu\'à devenir Roi des voleurs. Ou paysan ambitieux : tournoi avec un âne et une poêle, famine, bal à la cour, jusqu\'au trône d\'Aldaron',
    'La taverne (bagarres, bras de fer contre un orc, barde moqueur, carte au trésor), les préjugés entre les races, et la Horde du Roi-Liche qui oblige les cinq peuples à s\'unir'
  ] },
  { v: '6.03', name: 'Space opera : aliens et planètes', date: '14 décembre 2026', items: () => [
    'Space opera : de nouvelles missions pour chaque voie (sécheresse sur une lune, voix dans les mines, course de modules, œuf mystère, crash sur une lune glacée, voltige, sommet de paix, journaliste gênante)',
    'Cinq espèces extraterrestres : les Rokhs (géants de pierre lents), les Kriss (insectes marchands), les Vaporiens (brume télépathe), les Gloubs (gelée câline) et les Séraks (guerriers reptiliens). Copilotes, mentors, voisins, amours, et belles-familles très spéciales',
    'Premier contact : une espèce inconnue arrive, et c\'est toi qui dois l\'accueillir (musique, crêpes, ou patience)',
    'Voyage sur les autres planètes, ou déménage sur Kessar, Thalassa, Nouvelle-Lyon, Brume-Noire ou Aurélia : chacune a sa vie et ses galères'
  ] },
  { v: '6.02', name: 'Univers spéciaux : le space opera', date: '14 décembre 2026', items: () => [
    'Nouvel univers spécial : le Space opera ! Dans le futur lointain (dès 2100), l\'humanité a colonisé la galaxie. Tu nais sur Kessar, Thalassa, Nouvelle-Lyon, Brume-Noire ou Aurélia, en pleine guerre entre l\'Empire Solaire et l\'Alliance de l\'Aube',
    'Gardien de l\'Éther : si tu es sensible, l\'Ordre vient te chercher à 8 ans. Médite, construis ta lame-lumière, pars en mission… ou laisse parler ta colère et bascule dans l\'Abîme (avec un chemin de retour possible)',
    'Contrebandier et chasseur de primes : ton vaisseau d\'occasion à améliorer, les livraisons douteuses, les primes, la dette chez Madame Krell, les contrôles impériaux',
    'Pilote de l\'Empire ou de l\'Alliance : convois, grandes batailles, ordres immoraux à refuser, désertion, et l\'assaut final contre le Marteau Solaire. Ou politicien au Sénat galactique, jusqu\'au coup d\'État',
    'Un droïde de compagnie à acheter, les infos galactiques chaque année, et des titres de légende (Grand Maître de l\'Ordre, Empereur de la galaxie, héros de la galaxie)'
  ] },
  { v: '6.01', name: 'École de magie : la suite', date: '14 décembre 2026', items: () => [
    'École de magie : nouveaux cours (divination, runes anciennes, alchimie, langage des créatures) et des profs bizarres (le prof qui dort depuis 1974, le fantôme qui ne sait pas qu\'il est mort, la prof qui prédit ta mort chaque semaine)',
    'Le bal de l\'hiver, et le Tournoi des Trois Écoles contre Tromsø et Venise : trois épreuves (la vouivre, le labyrinthe de brume, le duel final)',
    'Deux missions par carrière de sorcier adulte, avec des promotions à la clé',
    'L\'amour chez les sorciers : crush à l\'Académie et jalousie entre maisons, philtre d\'amour (une manipulation, et ça finit mal), couple avec un Sans-Don qui finit par se poser des questions, et mariage sous le Vieux Chêne'
  ] },
  { v: '6.00', name: 'Univers spéciaux : l\'école de magie', date: '14 décembre 2026', items: () => [
    'Nouvel univers spécial : l\'École de magie ! Un monde de sorciers caché dans le nôtre (dès 1700). À onze ans, un corbeau t\'apporte ta lettre pour l\'Académie de Brocéliande. En vie normale, ça peut aussi arriver, rarement',
    'Les années d\'école : baguette, répartition par le Vieux Chêne dans quatre maisons (Salamandre, Hermine, Chouette, Renard), cours de potions, de lévitation, de balai, de botanique et d\'astronomie, sorties nocturnes, matchs de Volée, duels contre ton rival, examens et coupe des maisons',
    'Sorts et créatures : douze sorts à apprendre, des familiers (chat qui parle, corbeau, crapaud, furet), des potions, des dragons, licornes, korrigans et chevaux d\'eau. Et attention au secret devant les Sans-Don',
    'Le Mage Cendre monte en puissance : rejoins les Veilleurs, deviens un Cendreux ou joue les espions, jusqu\'à la bataille de Brocéliande',
    'Carrières de sorcier : Veilleur, Bureau des Arcanes, prof à l\'Académie, potionniste, journaliste à L\'Écho du Chaudron, soigneur de créatures. Tes enfants peuvent hériter de la magie'
  ] },
  { v: '5.99', name: 'Super-héros : pouvoirs et dynasties', date: '14 décembre 2026', items: () => [
    'Super-héros : 7 nouveaux pouvoirs (téléportation, contrôle du temps, des animaux, des plantes, vision laser, vision à rayons X, élasticité)',
    'Nouvelles missions : train fou, manifestation qui dégénère, fourmis géantes dans le métro, pont qui s\'effondre. Côté vilain : gala de charité, piratage des écrans de la ville, guerre de territoire contre « Le Baron »',
    'Dynasties : tes enfants peuvent hériter d\'un pouvoir, une fois sur deux, et pas forcément le même que toi. En tant que parent, gère le pouvoir qui se réveille et le spectacle de fin d\'année que tu rates pour sauver un pont',
    'Joue l\'enfant d\'un héros ou d\'un vilain : les vieux ennemis de ton parent, le poids du nom, la statue sur la grand-place, et reprends son nom de code (« Brasier II »)'
  ] },
  { v: '5.98', name: 'Univers spéciaux : les super-héros', date: '14 décembre 2026', items: () => [
    'Nouveaux univers spéciaux ! À la création d\'une vie, choisis ton univers : « Vie normale » ou « Super-héros » (dès 1900). D\'autres univers arrivent : école de magie, space opera, zombies, médiéval fantasy, pirates, cyberpunk',
    'Super-héros : ton pouvoir se réveille à l\'adolescence (vol, super-force, feu, glace, télépathie, invisibilité… douze en tout), puis d\'autres se débloquent en t\'entraînant. En vie normale, une araignée bizarre ou une météorite peut aussi te changer, très rarement',
    'Héros ou vilain : choisis ton camp, ton nom de code et ton costume (ou laisse la presse t\'appeler « Le Pigeon Masqué »). Patrouilles et sauvetages côté héros, braquages et rançons côté vilain. Tu peux basculer, ou chercher la rédemption',
    'Identité secrète, journaliste qui enquête, couple qui ne croit plus à tes « urgences », némésis à vaincre trois fois, enlèvements, Ligue Hexagonale ou Syndicat du Chaos, sponsors, factures de dégâts, et forces spéciales pour les vilains'
  ] },
  { v: '5.97', name: 'Potes et ex', date: '14 décembre 2026', items: () => [
    'Les potes : tente ta chance avec un pote (même s\'il est en couple, ou si c\'est le meilleur pote de ton ex), propose un plan entre potes, le dérapage dans la cuisine à 3 h du matin, ou le pote qui t\'avoue qu\'il est amoureux de toi',
    'Quand ça foire : l\'amitié peut casser (nouveau groupe « Anciens potes », avec réconciliation possible), le groupe de potes jase, et tu peux tenter de redevenir juste potes',
    'Les ex : propose à ton ex de se revoir « juste une nuit », réponds (ou pas) au « tu dors ? » de 2 h du matin, et ton ex devenu plan peut te demander de réessayer pour de vrai',
    'Si tu es en couple et que tu revois ton ex, ton couple peut l\'apprendre. Et ça, c\'est pire qu\'une simple tromperie'
  ] },
  { v: '5.96', name: 'Santé en vraie carrière', date: '14 décembre 2026', items: () => [
    'La santé en vraie carrière : infirmier, aide-soignant, aide à domicile, kiné, pharmacien, dentiste et vétérinaire ont chacun leurs grades (de débutant jusqu\'à directeur des soins, kiné d\'équipe nationale ou ponte de l\'implantologie)',
    'Le quotidien : la sonnette de la chambre 12, le sous-effectif, le chariot de médicaments, la broche dans la boîte à sucre, le patient qui veut qu\'on lui « fasse craquer » le dos, le hamster qui ne bouge plus, le vêlage à 3 h du matin. Plus les gardes de nuit et la pharmacie de garde',
    'La fatigue compte : à force de tirer sur la corde, c\'est le burn-out. Pose tes congés… si on te laisse',
    'Infirmier : spécialisation au bloc, en anesthésie ou en puériculture. Kiné : soigne des sportifs jusqu\'aux clubs pros. Grèves, fermetures de service, et la vague Covid en 2020',
    'Te mettre à ton compte : infirmier libéral, cabinet de kiné ou dentaire, clinique vétérinaire, officine, ou ta boîte d\'aide à domicile',
    'Les dérapages : erreur de soin (déclarer ou cacher), actes gonflés à la Sécu et contrôle, ordonnances falsifiées, testament douteux, maltraitance à signaler, agressions'
  ] },
  { v: '5.95', name: 'Plans sans prise de tête', date: '14 décembre 2026', items: () => [
    'Les relations sans prise de tête, réservées aux adultes : cherche un coup d\'un soir (appli, soirée, boîte, vacances, ou bal et taverne selon l\'époque), avec ou sans protection. Ça coupe toujours avant la scène, et le lendemain est souvent gênant (le coloc en caleçon, la mère dans la cuisine, le perroquet)',
    'Les plans réguliers : un nouveau groupe « Plans » dans tes relations. Le message à 23 h, le dépistage à deux, proposer de passer au sérieux, ou tout arrêter',
    'Plusieurs plans en même temps : les croisements à la porte, les notifications qui rendent jaloux',
    'Le plan qui devient sérieux : quand l\'autre tombe amoureux, ou quand c\'est toi',
    'Les conséquences : IST si tu ne te protèges pas (à soigner), grossesse surprise (garder l\'enfant et l\'élever sans être en couple, ou pas), et si tu es en couple, le risque de te faire griller'
  ] },
  { v: '5.94', name: 'Sectes, Histoire et sainteté', date: '13 décembre 2026', items: () => [
    'Les sectes, sans les glorifier : l\'embrigadement (la soirée gratuite où tout le monde est si gentil), l\'emprise (couper ta famille, les « dons d\'engagement », le « service » gratuit), tes proches qui s\'inquiètent, et la sortie difficile, avec l\'aide aux victimes',
    'Fonde ta propre religion : un message de sagesse et de partage, ou un mouvement où tu es le centre de tout. Prêche, collecte les dons, et résiste (ou pas) à la tentation. Les dérives mènent à l\'enquête, au procès et à la dissolution',
    'Quinze grands moments de l\'histoire des religions dans le monde : baptême de Clovis, Al-Andalus, la Reconquista, la succession du Prophète, Henri VIII, Lourdes, Jean-Paul II en Pologne, la révolution iranienne, Ashoka, la Partition de l\'Inde, la Révolution culturelle, les missionnaires aux Amériques, le Bois-Caïman, Martin Luther King, le grand réveil évangélique',
    'Sainteté et héritage : une vie de foi et de dévouement peut faire de toi un saint de ton vivant, et après ta mort, un procès en béatification, une tombe de pèlerinage ou une école à ton nom'
  ] },
  { v: '5.93', name: 'Religions : carrières, foi et communauté', date: '13 décembre 2026', items: () => [
    'Les carrières religieuses deviennent de vraies carrières : curé ou religieuse (jusqu\'à évêque, cardinal et pape), pasteur, rabbin, imam ou prédicatrice, prêtre orthodoxe, moine, bonze et pandit, chacun avec ses propres grades',
    'Le quotidien du clergé : choisir ton sermon, accompagner les fidèles (mariages, deuils, confidences), gérer la communauté (toit qui fuit, conflits, trésorier indélicat), étudier les textes, débattre dans les médias, la nuit du doute et les vocations',
    'La vie de foi pour tous : les doutes, les prières qui semblent exaucées, le couple avec deux religions, l\'éducation religieuse des enfants, et pour les non-croyants, la question du sens',
    'Nouvelle activité « Ta communauté » : bénévolat, fête de la communauté, chorale, l\'entraide quand tout va mal, et les ragots'
  ] },
  { v: '5.92', name: 'Le commerce en vraie carrière', date: '13 décembre 2026', items: () => [
    'Le commerce devient une vraie carrière, avec quatre métiers : vendeur en magasin (jusqu\'à directeur régional), caissier (jusqu\'à directeur de magasin), commercial terrain (jusqu\'à directeur commercial) et agent immobilier (jusqu\'à directeur de réseau)',
    'Le quotidien : les clients relous (le rôti mangé qu\'on veut rembourser), les soldes et le Black Friday, l\'inventaire jusqu\'à minuit, le démarchage et le pitch, les grands comptes, les visites où tu choisis de dire la vérité ou d\'enjoliver, et les mandats',
    'La progression : un objectif chaque année, une prime si tu l\'atteins, un « point » avec ton chef si tu le rates, et le concours de vente avec le voyage à Marrakech',
    'Les galères : vol à l\'étalage, braquage, caisses automatiques, objectifs intenables, crise de l\'immobilier, plan social et burn-out',
    'Ton propre commerce : ouvre ta boutique, ton agence ou ta boîte de distribution, et deviens gérant'
  ] },
  { v: '5.91', name: 'Influence, télé-réalité et musique', date: '13 décembre 2026', items: () => [
    'La télé-réalité (dès 2001) : passe un casting, puis pendant le tournage choisis ton rôle (le clasheur, l\'histoire d\'amour ou rester toi-même). Ça te lance dans l\'influence, avec des abonnés et de la célébrité',
    'Influence : signe avec une agence (des contrats chaque année, mais des placements douteux à accepter ou refuser), fais des lives (qui peuvent déraper), gère les dramas avec d\'autres créateurs, et fais vivre ta marque (rupture de stock, produit défectueux, rachat par un grand groupe)',
    'Musique : la vie en tournée (voix cassée, bus en panne, fan sur scène, after-party qui dégénère) et le concert final de la tournée mondiale dans un stade',
    'Les suites de tes featurings, les galères et les coups de ton propre label, la chute quand plus personne n\'écoute, et le vieux tube qui redevient viral pour ton come-back'
  ] },
  { v: '5.90', name: 'La vie de star et les séries', date: '13 décembre 2026', items: () => [
    'La vie de star, dès que tu es célèbre : les paparazzis cachés dans ta haie, le fan qui connaît le nom de ton chat, l\'entourage qui vit sur ton dos, les rumeurs de la presse people, les grands galas et ta tenue, et la pression qui peut te mener en cure',
    'Nouvelle activité « La vie de star » : garde du corps, chirurgie esthétique, autobiographie, villa à Los Angeles et gala de charité',
    'Cinéma : les séries télé (dès 1960) et les séries pour plateforme (dès 2013). Si ta série marche, la chaîne hésite pour la saison suivante : tu négocies ton cachet, tu signes pour trois saisons, ou tu pars au sommet',
    'Réalise ton propre film (auteur, comédie ou action), avec le prix de la mise en scène à la clé, et ton discours sur scène quand tu remportes un César ou un Oscar'
  ] },
  { v: '5.89', name: 'Flic et gendarme à fond', date: '13 décembre 2026', items: () => [
    'Carrière de flic et de gendarme approfondie. Le quotidien : les plaintes à l\'accueil (le coq qui chante faux), les gardes à vue où tu choisis ta méthode (pression, gentil flic ou bluff), la paperasse qui s\'accumule jusqu\'au vice de procédure, et ton binôme',
    'Les unités d\'élite : tente la sélection du RAID, de la BRI ou du GIGN (cinq pris sur cent), puis les assauts et les prises d\'otages, où tu choisis entre l\'assaut et le négociateur',
    'La gendarmerie à fond : choisis ton affectation (brigade de village, motards d\'autoroute, PSIG ou peloton de haute montagne), avec des interventions propres à chacune, et la vie en caserne',
    'La progression jusqu\'au sommet : général de gendarmerie, puis directeur général de la gendarmerie ou de la police nationale',
    'Les galères : la première affectation en Seine-Saint-Denis, les refus d\'obtempérer, la vidéo virale sans contexte, le chef qui te lâche, le syndicat, les heures sup et le burn-out'
  ] },
  { v: '5.88', name: 'Sport amateur et équilibrage', date: '13 décembre 2026', items: () => [
    'Le sport amateur, une vraie carrière qui se cumule avec ton boulot et même avec une carrière de sportif pro. Nouvelle catégorie « Sport amateur » dans les activités',
    'Le club du dimanche (foot, basket, rugby, hand ou volley) : une saison par an dans les divisions de district ou de ligue, les montées et les descentes, la coupe locale, la troisième mi-temps, l\'arbitre bénévole sans lunettes, le derby du village, le brassard ou les petits à entraîner, les vétérans, et peut-être un exploit en Coupe de France contre un club pro',
    'Le foot à cinq entre potes le jeudi soir, avec le nom d\'équipe, les embrouilles sur les mains, les blessures bêtes et les tournois du complexe',
    'L\'abonnement à la salle : séances, coach perso, prise de masse et sèche, selfie dans le miroir, et des compétitions de force athlétique jusqu\'au championnat du monde',
    'Les défis perso : 10 km, semi-marathon, marathon, triathlon, Ultra-Trail du Mont-Blanc, Ironman, Mont-Blanc, Kilimandjaro et traversée de la Manche à la nage. Il faut t\'entraîner avant',
    'Ton palmarès amateur, regroupé par années',
    'Équilibrage : dans les sports « simples » déjà présents, tu progresses moins vite et les grands titres sont plus durs à gagner'
  ] },
  { v: '5.87', name: 'Blessures et après-carrière', date: '13 décembre 2026', items: () => [
    'Carrière sportive plus profonde, partie 2. Les blessures : tu choisis ton traitement (le chirurgien star, le repos et la kiné, ou une infiltration pour rejouer tout de suite, au risque de rechuter plus tard), puis ta rééducation (bosser à fond, revenir trop tôt ou suivre le programme)',
    'La peur de rejouer après une grosse blessure : préparateur mental, serrer les dents ou en parler à tes proches',
    'Le come-back : après ta retraite, tu peux remettre les crampons, une dernière fois',
    'L\'après-carrière : tes saisons sur le banc comme entraîneur (beau jeu, défense ou les jeunes), l\'appel pour devenir sélectionneur, les clashs en direct comme consultant télé, et la présidence d\'un club ou de ta fédération avec son mercato',
    'Le vide après la gloire, et le conseiller financier qui te propose un placement « garanti » à Dubaï'
  ] },
  { v: '5.86', name: 'Sponsors, image et dopage', date: '13 décembre 2026', items: () => [
    'Carrière sportive plus profonde, partie 1, pour tous les sports modernes. Les contrats pub : une marque veut faire de toi son visage (rasoirs, voitures, fast-food, montres, paris sportifs selon l\'époque). Tu signes, tu négocies ou tu refuses, et tu retrouves tous tes contrats dans « Tes sponsors »',
    'Ton image : poster sur les réseaux, gérer un bad buzz (vieux message, vidéo qui tourne, photos en boîte de nuit), et lancer ta propre marque à ton nom',
    'Le dopage : un médecin ou un coéquipier te propose un programme (amphétamines, stéroïdes, EPO ou micro-doses selon l\'époque). Tu acceptes, tu refuses ou tu le dénonces',
    'Les contrôles inopinés à 6 heures du matin (trois contrôles manqués, c\'est la suspension), la descente de police à l\'hôtel de l\'équipe, et l\'après-suspension : avouer à la télé, nier jusqu\'au bout ou écrire un livre'
  ] },
  { v: '5.85', name: 'Les anciens sports approfondis', date: '13 décembre 2026', items: () => [
    'Le judo, l\'escrime, la natation, le ski, le surf et l\'e-sport sont approfondis. Les titres mondiaux sont plus durs à aller chercher, comme dans les autres sports',
    'Numéro 1 mondial pour le judo, l\'escrime, la natation, le ski et le surf, avec sa période au palmarès, et tu peux le perdre',
    'De nouveaux grands rendez-vous : le Tournoi de Paris en judo, les championnats par équipes en escrime, le relais 4 × 100 m en natation, la Streif à Kitzbühel en ski, Teahupo\'o à Tahiti en surf, et les Majors et le MSI en e-sport',
    'Des records et des exploits : record du monde en natation, une série de cent victoires d\'affilée en judo',
    'Des moments propres à chaque sport : les shidos en judo, l\'arbitrage vidéo en escrime, la combinaison miracle de 2009 en natation, le fartage en ski, le requin et le localisme en surf, le rachat de contrat et le tilt en e-sport'
  ] },
  { v: '5.84', name: 'Équipe et endurance : volley, water-polo, triathlon, lutte', date: '13 décembre 2026', items: () => [
    'Deux nouveaux sports d\'équipe avec une vraie carrière : le volley-ball et le water-polo, des championnats français jusqu\'à l\'Italie, la Turquie, la Pologne ou la Ligue des champions. Avec l\'équipe de France, les Mondiaux, l\'Euro et les JO',
    'Deux nouveaux sports individuels : le triathlon, jusqu\'à l\'Ironman d\'Hawaï et aux JO, et la lutte (gréco-romaine ou libre), jusqu\'aux Championnats du monde et aux JO',
    'Des moments propres à chaque sport : les coups sous l\'eau au water-polo, la crevaison en tête au triathlon, la pesée en lutte'
  ] },
  { v: '5.83', name: 'Glisse et urbain : snowboard, skate, BMX, escalade', date: '13 décembre 2026', items: () => [
    'Quatre nouveaux sports avec une vraie carrière : le snowboard, le skateboard, le BMX et l\'escalade. Tu montes de la station, du skatepark, de la piste ou de la salle jusqu\'au circuit mondial, au top 10 et à la place de numéro 1',
    'Les grands rendez-vous : les X Games, la Street League, les Championnats du monde UCI de BMX et ceux d\'escalade, et les JO (d\'hiver pour le snowboard, et depuis Tokyo 2021 pour le skate et l\'escalade)',
    'La culture de la glisse : ta part vidéo financée par ton sponsor, le hors-piste quand le risque d\'avalanche est fort, le spot interdit devant la préfecture, et ta propre marque de skate à lancer',
    'Des moments propres à chaque sport : la finale de BMX et le choix au premier virage, la voie mythique en 9a en falaise'
  ] },
  { v: '5.82', name: 'Précision : golf, fléchettes, billard', date: '13 décembre 2026', items: () => [
    'Trois nouveaux sports de précision avec une vraie carrière : le golf, les fléchettes et le billard (snooker, billard américain ou français). Tu montes du club ou du bar jusqu\'au circuit mondial, au top 10 et à la place de numéro 1',
    'Les grands rendez-vous : les tournois majeurs du golf (Masters, US Open, Open britannique), le championnat du monde de fléchettes à l\'Alexandra Palace, et celui de snooker au Crucible de Sheffield',
    'Des exploits rares, gardés au palmarès : neuf fléchettes parfaites, le break maximum de 147, la Ryder Cup',
    'Des moments propres à chaque sport : ton caddie et son fer 7, l\'offre du circuit saoudien, ta musique d\'entrée et ton surnom aux fléchettes, l\'arnaqueur du bar au billard'
  ] },
  { v: '5.81', name: 'Raquettes : badminton, ping-pong, padel', date: '13 décembre 2026', items: () => [
    'Trois nouveaux sports de raquette avec une vraie carrière : le badminton, le tennis de table et le padel. Tu montes du club au circuit mondial (BWF, WTT, Premier Padel), avec un classement jusqu\'au top 10 et à la place de numéro 1',
    'Les grands rendez-vous : Championnats du monde, All England, finales de Premier Padel, et les JO pour le badminton et le ping. Les titres mondiaux sont durs à aller chercher',
    'Numéro 1 mondial : chaque passage au sommet est daté au palmarès, et tu peux le perdre',
    'Des moments propres à chaque sport : la tournée asiatique et les volants en plumes au badminton, le stage en Chine et le pari du camping au ping, les embrouilles avec ton partenaire et ton propre club de padel à ouvrir'
  ] },
  { v: '5.80', name: 'Sports US : NFL, MLB, NHL et catch', date: '13 décembre 2026', items: () => [
    'Trois nouveaux sports avec une vraie carrière : le football américain, le baseball et le hockey sur glace. Tu commences en France (Élite, Division Élite, Ligue Magnus), puis tu passes par l\'Europe, l\'université américaine ou les ligues mineures',
    'La draft : ton téléphone sonne le soir de la draft, au premier tour ou au septième, et tu choisis de partir aux États-Unis ou d\'attendre',
    'Les ligues majeures (NFL, MLB, NHL, et la PWHL pour le hockey féminin), avec les vraies franchises, des stats propres à chaque poste (yards, home runs, buts, % d\'arrêts) et le titre de MVP',
    'La bague : Super Bowl, World Series ou Coupe Stanley, avec défilé en bus et visite à la Maison-Blanche',
    'Des moments propres à chaque sport : le protocole commotion en NFL, jeter les gants au hockey, les séances de dédicaces au baseball. Le hockey a aussi l\'équipe de France, les Mondiaux et les JO d\'hiver',
    'Le catch façon WWE : les scénaristes te font changer de camp (gentil ou méchant), te donnent la ceinture ou te la reprennent (avec ses dates au palmarès), et le saut de l\'échelle à WrestleMania'
  ] },
  { v: '5.79', name: 'Règnes datés partout', date: '13 décembre 2026', items: () => [
    'Ton palmarès est enfin lisible : les titres répétés sont regroupés avec leurs années, comme « Top 14 avec le Stade rochelais (2012-2013, 2016) », au lieu d\'une liste interminable',
    'Les titres de club portent le nom du club avec lequel tu les as gagnés',
    'Le capitanat : en club, le coach peut te confier le brassard, puis te le reprendre si tu baisses ou si tu pars. En sélection aussi. Ton palmarès affiche la période, comme « Capitaine de l\'équipe de France (2017-2022) »',
    'Meilleur buteur ou meilleur marqueur de ton championnat (foot, hand, basket, rugby), daté au palmarès',
    'Numéro 1 mondial : chaque passage au sommet devient une période, comme « Numéro 1 mondial (2014-2015) », et tu peux le perdre'
  ] },
  { v: '5.78', name: 'Boxe et MMA crédibles', date: '13 décembre 2026', items: () => [
    'Boxe et MMA refaits à zéro. Fini le titre de champion offert au bout de deux saisons : tu as maintenant un vrai classement (espoir pro, boxeur régional, classé en France, en Europe, mondial, top 5), et des adversaires nommés, avec leur palmarès, de plus en plus forts à mesure que tu montes',
    'Les ceintures se gagnent uniquement en combat de championnat : France, puis Europe, puis Monde (WBC, WBA, IBF, WBO selon l\'époque). En MMA : ceinture d\'une organisation régionale, puis l\'UFC',
    'Combat pour le titre : on te présente ton adversaire (gros frappeur, technicien ou roc) et tu choisis ton plan, comme boxer à distance, mettre la pression, contrer ou chercher le KO. Le bon plan contre le bon style fait la différence',
    'Les titres ont des règnes : tu dois défendre ta ceinture chaque saison, et si tu perds, elle part. Ton palmarès affiche les périodes, comme « Champion de France (2019-2021) »',
    'La pesée et la coupe de poids, les décisions volées par les juges (revanche, réclamation, ou clash en conférence de presse), les offres en or (superfight, combat contre un youtubeur, contrat télé)',
    'Fin de carrière : le combat de trop, raccrocher les gants, le come-back, ou ouvrir ta propre salle'
  ] },
  { v: '5.77', name: 'Colonies : colonisés, esclaves, métis', date: '12 décembre 2026', items: () => [
    'Colonies, étape 2. Si ton perso est réduit en esclavage : le jardin et le marché du dimanche pour économiser un pécule, racheter ta liberté ou celle d\'un proche, les veillées (contes de Compère Lapin, tambour, prières aux ancêtres), la résistance au quotidien, un réseau de solidarité, et le soulèvement',
    'Les familles séparées par une vente, le commandeur, la vie chez les marrons dans les mornes, et l\'après-abolition : libre, mais sans terre ni argent',
    'Si ton perso est colonisé : le code de l\'indigénat, l\'impôt de capitation, le travail forcé, l\'école coloniale et « nos ancêtres les Gaulois », la ville coupée en deux. Et l\'ascension malgré tout : bourse, études en métropole, cabinet ou députation',
    'Les guerres mondiales vues des colonies (la force noire, Verdun, la Libération, Thiaroye), la citoyenneté de 1946, la répression des mouvements, les négociations, et un ministère dans le nouveau pays indépendant',
    'Si ton perso est métis : le père colon qui te reconnaît (ou pas), entre deux mondes, et le statut des libres de couleur'
  ] },
  { v: '5.76', name: 'Colonies : les colons', date: '12 décembre 2026', items: () => [
    'Colonies, étape 1 (les colons) : fonde une entreprise coloniale dans ta colonie : plantation (sucre, café, cacao, hévéa, vanille, arachide… selon le territoire), maison de négoce, concession minière, exploitation forestière ou compagnie maritime',
    'Gestion : agrandis, modernise (moulin à vapeur, voie ferrée, navires à vapeur, télégraphe…), change de culture selon les cours mondiaux qui montent et s\'effondrent, ou confie tout à un gérant (pas toujours honnête)',
    'Des scènes sur place : cyclones, récoltes, douaniers, filons, accidents de mine, travail forcé, forêts sacrées, naufrages, mutineries. Avant l\'abolition, les personnes réduites en esclavage sur ton domaine ont un prénom, et tes choix pèsent sur leur sort : révoltes, marronnage, affranchissement',
    'La traite existe dans le jeu comme dans l\'Histoire : un armateur peut te proposer d\'investir. C\'est une décision de vie, racontée sérieusement, avec ses conséquences (conscience, scandale, procès après l\'interdiction). Tu peux refuser ou dénoncer',
    'Racheter la liberté de quelqu\'un, et le chemin abolitionniste : pamphlets, discours, sociétés abolitionnistes, aide aux fuites en secret, menaces des planteurs… et la reconnaissance le jour de l\'abolition'
  ] },
  { v: '5.75', name: 'Carrière fast-food', date: '12 décembre 2026', items: () => [
    'Le fast-food devient une vraie carrière : choisis ton enseigne (Burger Royal, Chicken Rocket, Pizza Turbo, Tacos Mania) et grimpe les échelons : équipier polyvalent, formateur, manager, premier assistant, directeur de restaurant',
    'Les postes : cuisine, caisse, drive, salle, frites, chacun avec ses scènes (rush de midi, client qui hurle pour une sauce, six ados au drive à 23 h 59, enfant qui vomit dans l\'aire de jeux, friteuse en éruption)',
    'Le planning : demander plus d\'heures, poser ses week-ends (bonne chance), échanger un shift, prendre toutes les fermetures. Et en manager, gérer l\'équipe (retards, recrues, vol de nuggets, embrouilles)',
    'Les galères : contrôle d\'hygiène, client mystère, braquage à la fermeture, grève, burn-out, et une romance près de la chambre froide',
    'Au sommet : ouvre ta propre franchise (patron de ton resto, avec le siège et les concurrents sur le dos) OU monte au siège jusqu\'à devenir PDG de l\'enseigne et lancer tes propres produits'
  ] },
  { v: '5.74', name: 'Mise à jour automatique', date: '12 décembre 2026', items: () => [
    'Mise à jour automatique : quand tu rouvres le jeu depuis ton écran d\'accueil, il vérifie s\'il existe une nouvelle version et se recharge tout seul (ta partie est sauvegardée avant). Plus besoin d\'actualiser à la main'
  ] },
  { v: '5.73', name: 'Immobilier & argent', date: '12 décembre 2026', items: () => [
    'Crédit immobilier : à chaque achat à crédit, rendez-vous chez le banquier (tout signer, négocier sec ou passer par un courtier). Tu peux ensuite renégocier ton prêt ou rembourser par anticipation',
    'Galères de proprio : la fuite chez le voisin du dessous, la mérule qui mange ta maison (traiter, repeindre par-dessus ou vendre en douce)',
    'Faire construire ta maison : plans, permis bloqué par un voisin, plombier disparu, escalier qui mène au plafond… jusqu\'à la remise des clés',
    'Marchand de biens : achète un bien à retaper, rénove-le (pro, toi-même ou au black) et revends-le avec plus-value',
    'Argent : le découvert, les agios, l\'interdit bancaire et le dossier de surendettement. La déclaration d\'impôts (honnête, optimisée ou « oublieuse »), et le contrôle fiscal qui finit par tomber',
    'Prêter de l\'argent à tes proches, puis réclamer (ou effacer la dette). Et les arnaques : faux conseiller bancaire, crypto miracle, prince en exil, placement à 20 %, faux héritage'
  ] },
  { v: '5.72', name: 'Véhicules & luxe', date: '12 décembre 2026', items: () => [
    'Galères de bagnole : fourrière, PV et radars, contrôle technique raté, panne sur l\'autoroute, et l\'accrochage avec un relou (constat, embrouille ou délit de fuite)',
    'Tuning : jantes chromées, peinture flashy, gros son, kit carrosserie, néons, préparation moteur. Ta caisse a du style… et perd de la valeur',
    'Courses de rue : un pari, une zone industrielle, et trois issues possibles (la gloire, le rond-point ou les gyrophares)',
    'Occasion : achète une voiture d\'occasion (la bonne affaire qui cache un piège, ou le garagiste honnête) et vends la tienne en ligne (acheteur radin, arnaque au faux virement, acheteur sérieux)',
    'Luxe : les objets de luxe peuvent être des contrefaçons (fais-les authentifier), la « Rolex » à la sauvette, les collections à compléter (timbres, vinyles, sneakers, cartes Pokémon…), les cambriolages avec déclaration honnête ou gonflée à l\'assurance, et la frime sur les réseaux qui attire voleurs et faux amis'
  ] },
  { v: '5.71', name: 'Potes & famille', date: '12 décembre 2026', items: () => [
    'Ennemi juré : un jour, quelqu\'un devient ton pire ennemi (le gamin de l\'école, un collègue, le voisin ou ton ex). Il frappe régulièrement : tu ripostes, tu te venges, ou tu proposes la paix. Le rival d\'enfance peut revenir des années plus tard',
    'Ta bande : monte ta bande de potes avec un nom, organise des soirées (road trips, restos, révélations à 3 h du matin), gère les trahisons et les potes perdus de vue, et fête les 20 ans de la bande',
    'Coloc : prends une coloc (ou on t\'en propose une quand tu fais des études), avec des colocs bordéliques, fêtards, radins ou trop parfaits',
    'Potes : partir en vacances ensemble, leur présenter quelqu\'un',
    'Famille élargie : parler politique avec ton oncle, comparer ta vie à celle du cousin parfait, écouter les histoires des grands-parents, te faire couvrir par ton frère ou ta sœur, cadeau commun pour les parents',
    'Grandes fêtes : la fête religieuse de ta famille (Noël, l\'Aïd, Pessa\'h…) qui part en débat politique, le baptême et le choix du parrain ou de la marraine, les enterrements, et les 80 ans de mamie'
  ] },
  { v: '5.70', name: 'Couple & enfants', date: '12 décembre 2026', items: () => [
    'Vie à deux : emménager ensemble, partir en vacances en amoureux (qui tournent mal), thérapie de couple, renouveler vos vœux après dix ans de mariage',
    'Mariage plus fou : enterrement de vie de garçon ou de jeune fille avant le grand jour, et une noce qui peut partir en vrille (ton ex au micro, le tonton torse nu, l\'orage)',
    'Tromperies & secrets : tu peux avoir une liaison… et te faire griller, même des années plus tard. Ton couple peut aussi cacher des secrets (dette, ancien mariage, jumeau caché), et la belle-mère peut s\'installer chez toi',
    'Enfants : sorties, aide aux devoirs, leçons de conduite. Et leurs conneries : convocations à l\'école, grosses bêtises, première cuite, fugue, présentation du premier amour, départ de la maison, demandes d\'argent',
    'Petits-enfants : garde-les le week-end, en papy ou mamie gâteau… ou relou'
  ] },
  { v: '5.69', name: 'Nouvelles activités', date: '12 décembre 2026', items: () => [
    'Nouveaux onglets dans Actions : Plans foireux, Loisirs et Réseaux sociaux, avec 20 nouvelles activités adaptées à chaque époque',
    'Sorties : boîte de nuit (ou bal masqué selon l\'époque) avec le videur à convaincre, festival ou foire, resto chic et son addition, karaoké, soirée chez toi qui dégénère',
    'Plans foireux : paris débiles, t\'incruster à un mariage, business pyramidal, vide-grenier (avec un trésor caché, parfois), te faire porter pâle au boulot',
    'Loisirs : cuisine, jardinage, pêche, soirée jeux de société qui finit mal, randonnée où tu peux te perdre',
    'Réseaux sociaux : stories (buzz ou bad buzz), lives, challenges viraux, clashs en commentaires, stalker ton ex. Plus trois embrouilles en ligne qui peuvent tomber toutes seules'
  ] },
  { v: '5.68', name: 'Écran coupé', date: '12 décembre 2026', items: () => [
    'Correctif écran coupé : dans l\'appli Claude, quand le jeu n\'est pas en plein écran, le bas (bouton +1 an et menu) était caché sous le bord. Le jeu mesure maintenant la partie vraiment visible et s\'y adapte'
  ] },
  { v: '5.67', name: 'Correctif zoom', date: '12 décembre 2026', items: () => [
    'Correctif iPhone : l\'écran ne zoome plus quand tu tapes vite plusieurs fois sur un bouton (double-tap) ou en pinçant l\'écran'
  ] },
  { v: '5.66', name: 'La chasse aux incohérences', date: '12 décembre 2026', items: () => [
    'Chasse aux incohérences : plus de 60 anachronismes corrigés (photos au Moyen Âge, téléphone en 1500, télé en 1800, selfies dans les années 60, wifi en 1990, frigo chez les Romains, euros avant l\'euro…)',
    'Accords corrigés partout : les « arrêté·e », « parti·e », « fier·ère » s\'accordent enfin avec ton personnage, et les morts des proches sont racontées à la troisième personne',
    'Plus de détails français hors de France : la police et la garde selon le pays (plus de BRB au Mexique), examens nationaux de chaque pays (Abitur, gaokao, A-levels, SAT…), associations caritatives locales',
    'Moins de prison injuste : le pot-de-vin au permis est moins risqué, les trahisons de complices plus rares, et plusieurs événements de carrière illégale ne tombent plus quand tu as déjà raccroché',
    'Bugs corrigés : plus de duel mortel à 5 ans ni d\'accident de 2CV à 8 ans (accidents adaptés aux enfants), « de vieillesse » au lieu d\'« épuisement » après 70 ans, pension versée à « undefined », plantages de trois événements'
  ] },
  { v: '5.65', name: 'Plus d\'événements', date: '12 décembre 2026', items: () => [
    'Une cinquantaine de nouveaux événements à tous les âges : l\'ami invisible, la cabane, perdu au supermarché, le hamster de la classe, la fête quand les parents sont partis, le groupe de rock du garage, coincé dans l\'ascenseur, le discours de témoin, ton propre enterrement par erreur, la tablette offerte par les petits-enfants, le saut en parachute à 80 ans…',
    'Des choix moraux qui comptent : avouer la vitre cassée, laisser copier, défendre un élève harcelé, l\'erreur de la banque, la rayure sur la voiture, témoigner contre des braqueurs, dénoncer ton entreprise qui pollue, donner un rein, plonger pour sauver un enfant',
    'Des histoires à suites qui reviennent des années plus tard : la capsule temporelle ouverte vingt ans après, le groupe qui se reforme (ou ton ancien guitariste devenu star avec ta chanson), l\'argent prêté à un ami, le demi-frère caché, le procès du lanceur d\'alerte, l\'enfant sauvé qui revient te voir adulte, tes mémoires publiés',
    'L\'Histoire du monde entier, plus seulement de la France : indépendance américaine, Lincoln, Pearl Harbor, Kennedy, Martin Luther King, le Blitz, la reine Victoria, Spoutnik, Gagarine, Tchernobyl, Meiji, Mao, l\'indépendance de l\'Inde, Mandela, les Coupes du monde de chaque pays…'
  ] },
  { v: '5.64', name: 'Les nouveaux métiers', date: '12 décembre 2026', items: () => [
    '35 nouveaux métiers : community manager, game designer, joueur pro d\'e-sport, téléconseiller, barista, coach sportif, podcasteur, maréchal-ferrant, meunier, tanneur, gardien de phare, télégraphiste, projectionniste, arracheur de dents…',
    'Des métiers galère : testeur de matelas, mascotte, dame pipi, homme-sandwich, Père Noël de centre commercial, agent de stationnement, vendeur de churros sur la plage',
    'Des métiers prestigieux avec échelons : diplomate jusqu\'à ambassadeur, sommelier jusqu\'à meilleur sommelier du monde, chef d\'orchestre, nez en parfumerie, commissaire-priseur',
    'Des métiers typiques d\'un pays : geisha au Japon, gaucho en Argentine, sherpa au Népal, chauffeur de tuk-tuk, gondolier à Venise, matador, mariachi, dabbawala à Bombay, guide de safari',
    'Chaque nouveau métier a ses événements de boulot, et 17 ont leur propre mini-jeu (rush du matin au café, coup de rame sous le Rialto, sommet international, cérémonie du thé…), plus 4 nouveaux défis'
  ] },
  { v: '5.63', name: 'Le monde en vrai', date: '12 décembre 2026', items: () => [
    'Nouveaux territoires jouables : Guadeloupe, Martinique, La Réunion, Guyane, Mayotte, Nouvelle-Calédonie, Polynésie, Saint-Pierre-et-Miquelon, Hong Kong, Macao, Porto Rico, Guam, Groenland, Féroé, Curaçao, Aruba, Bermudes, Gibraltar et Jersey, avec leur histoire (colonies, abolition de 1848, départementalisation, rétrocessions) et la nationalité du pays dont ils dépendent',
    'Service militaire dans le monde entier : Tsahal, la naja, la mili, l\'Armée rouge, dix ans en Corée du Nord, le fusil suisse rangé dans le placard, la loterie thaïe… avec service civil ou tentative de réforme',
    'Lois locales : âge légal pour boire (21 ans aux États-Unis, 16 ans en Allemagne), prohibition et bars clandestins, pays où l\'alcool est interdit, âge du permis selon le pays (et interdit aux femmes en Arabie saoudite avant 2018)',
    'Peine de mort pays par pays, avec la vraie date d\'abolition et la façon dont elle était appliquée',
    'La vie ici : 45 événements typiques des pays (karaoké avec le patron au Japon, facture des urgences aux États-Unis, nonna italienne, Carnaval, Songkran, datcha, coupures de courant, ouragans, lancement d\'Ariane en Guyane…)'
  ] },
  { v: '5.62', name: 'Le monde à travers les âges', date: '12 décembre 2026', items: () => [
    'Le monde à travers les âges : plus de 80 pays portent désormais le nom, le drapeau et les villes de leur époque (Empire ottoman, Autriche-Hongrie, Perse, Empire moghol, Empire aztèque, Empire inca, Empire du Mali, Rus\' de Kiev, Saint-Empire, Provinces-Unies…)',
    'Les pays disparus : URSS, Yougoslavie, Tchécoslovaquie, Empire russe, Prusse, République de Weimar, Zaïre, Kampuchéa démocratique, Grande Colombie… et quand ton pays change de nom, tu le vis en direct (révolution russe, chute de l\'URSS, éclatement de la Yougoslavie, révolution iranienne)',
    'Nouveau pays jouable : la RDA (1949-1990). Le Mur, la Stasi qui veut faire de toi un indic, dix ans d\'attente pour une Trabant, passer à l\'Ouest au risque de ta vie, la chute du Mur et la réunification',
    'Les villes changent de nom selon l\'époque : Constantinople, Léningrad, Stalingrad, Bombay, Saïgon, Léopoldville, Batavia, Dantzig, Christiania, Alma-Ata…',
    'Correction : avant 1900, tout le monde portait des prénoms français, même au Brésil ou en Chine. Chaque peuple a maintenant ses prénoms d\'autrefois et d\'aujourd\'hui, et 18 nouveaux jeux de prénoms (Congo, Madagascar, Éthiopie, Géorgie, Arménie, Asie centrale, Philippines, Bangladesh, Polynésie…), plus des prénoms grecs antiques et égyptiens'
  ] },
  { v: '5.61', name: 'Les colonies', date: '12 décembre 2026', items: () => [
    'Nouveau : les colonies. Huit empires (français, britannique, espagnol, portugais, néerlandais, belge, allemand, italien) et plus de 90 territoires, chacun avec ses dates, son nom d\'époque et ses villes',
    'Naître aux colonies : dans une famille de colons, colonisée, métisse, ou réduite en esclavage dans les sociétés esclavagistes. Tes enfants héritent de ta condition',
    'Esclavage traité avec sobriété : fuir et rejoindre les marrons, racheter ta liberté, transmettre les histoires des tiens, puis les abolitions réelles (Saint-Domingue 1793, Jamaïque 1834, États-Unis 1865, Cuba 1886, Brésil 1888)',
    'Partir aux colonies depuis la métropole, ou y rentrer. Métiers coloniaux : planteur, administrateur colonial jusqu\'à gouverneur, missionnaire, négociant de comptoir, tirailleur, interprète, instituteur, ouvrier de plantation',
    'Commerce colonial : arme un navire (épices, sucre, café, thé, cacao, coton, indigo, caoutchouc, arachide), gare aux tempêtes et aux pirates',
    'Jouer le colonisé : discriminations, militantisme (journal clandestin, manifestations, mouvement national, lutte armée), arrestations, et devenir un héros de l\'indépendance',
    'L\'Histoire en marche : Bois-Caïman, révolte des cipayes, Mokrani, Herero et Nama, marche du sel, Yên Bái, Sétif, Madagascar 1947, Mau Mau, Toussaint rouge, Luanda… puis les indépendances : rester ou partir avec ta valise',
    '4 nouveaux défis : Aux colonies, Libre, Père ou mère de l\'indépendance, La valise'
  ] },
  { v: '5.60', name: 'Les CEO', date: '12 décembre 2026', items: () => [
    'Nouveau : devenir CEO. Quatre chemins : gravir les échelons (chargé de mission, manager, directeur, DG adjoint, puis PDG), être recruté par un chasseur de têtes, transformer ta propre boîte en géant, ou hériter de l\'entreprise familiale',
    'Des entreprises de chaque époque : Compagnie des Indes, chemins de fer, houillères, grands magasins, automobile, aéronautique, pétrole, haute couture, télécoms, réseau social, IA, lanceurs spatiaux',
    'Les décisions du patron : nouveau produit, rachat d\'un concurrent, licenciements, délocalisation, dividendes, plan climat, entrée en Bourse, interviews',
    'Le conseil d\'administration te surveille : assemblées générales, fonds activistes, offres de rachat, et révocation avec parachute doré si la confiance s\'effondre',
    'Scandales et médias selon ton secteur (fuite de données, marée noire, manipulation de taux…), grèves, couvertures de magazines. Ta paie suit les résultats : bonus et stock-options'
  ] },
  { v: '5.59', name: 'Trophées et défis', date: '12 décembre 2026', items: () => [
    'Une cinquantaine de nouveaux trophées, sérieux ou trash, pour tous les systèmes : devenir pape, Hajji, Juste parmi les nations, Don Juan, Arche de Noé, Robinson de luxe, Grande oreille, Gloria eterna, La grande évasion… et des fins mémorables (« Mourir en croisade », « Titanic »)',
    'Les trophées se débloquent maintenant en direct pendant la partie, avec une annonce dans ton journal',
    'Défis de vie : à 12 ans, choisis un rêve parmi trois (millionnaire avant 40 ans, te marier avant 25 ans, devenir pape…). Accompli à temps, il te rapporte une récompense',
    'Défis du jour et de la semaine, les mêmes pour tout le monde, à réussir dans n\'importe quelle vie. Ton palmarès de défis est dans Défis & records'
  ] },
  { v: '5.58', name: 'Mini-jeux rapides', date: '12 décembre 2026', items: () => [
    'Les examens se préparent : l\'année avant le certificat d\'études, le brevet ou le bac, révise en mini-jeu (5 questions en 15 secondes), prépare des antisèches à tes risques, ou compte sur la chance',
    'Postuler à un emploi passe par un entretien d\'embauche : trois questions, six secondes pour répondre à chacune. Une bonne réponse augmente tes chances, une mauvaise te coûte le poste',
    'Nouveau mini-jeu « Une journée au boulot », selon ton métier : incisions au bloc, coups de marteau ou tirs au bon moment, commandes à retenir au resto ou à la caisse, meilleure réplique au tribunal ou en réunion. Une journée parfaite peut te rapporter une prime'
  ] },
  { v: '5.57', name: 'Les sports du monde', date: '12 décembre 2026', items: () => [
    'Les sports collectifs s\'adaptent à ton pays : tu joues dans les vrais championnats du pays où tu vis (D1, D2, D3), avec les vrais clubs. Premier League, LaLiga, Serie A, Bundesliga, Liga Portugal, Eredivisie, Brasileirão, Liga Profesional, MLS, Liga MX, Botola Pro, Ligue 1 Mobilis, J1 League, K League, Saudi Pro League, Süper Lig…',
    'Basket, rugby et handball aussi : Liga ACB, Lega A, BBL, NBA G League, NBL, B.League, Premiership, URC, Super Rugby, League One, Handball-Bundesliga, Liga ASOBAL… Et un championnat national pour tous les autres pays',
    'Les coupes nationales de chaque pays : FA Cup, Copa del Rey, Coppa Italia, DFB-Pokal, Coupe du Trône, Coupe d\'Algérie, Coupe de l\'Empereur, Coupe du Roi…',
    'Les coupes continentales des clubs selon ton continent : Ligue des champions, Ligue Europa, Conference League, Copa Libertadores, Copa Sudamericana, Ligue des champions de la CAF et de l\'AFC, Coupe de la CONCACAF… et la Coupe du monde des clubs',
    'En sélection, ton continent décide : Euro et Ligue des nations, Copa América, Coupe d\'Afrique des nations, Coupe d\'Asie, Gold Cup, Rugby Championship, AfroBasket, AmeriCup…'
  ] },
  { v: '5.56', name: 'La Maison', date: '12 décembre 2026', items: () => [
    'Nouvelle catégorie « Maison » : ta maison, tes voisins et des visites de biens à vendre',
    'Visites en mini-jeu : tape sur les murs, monte au grenier, descends à la cave… Chaque vice caché découvert fait baisser le prix. Ceux que tu rates, tu les découvriras après l\'emménagement',
    'Rénove ou agrandis : piscine, véranda, combles, cuisine, orangerie, aile en plus… Le chantier est un mini-jeu : choisis ton artisan et gère les imprévus (artisan disparu, poutre pourrie, trésor enterré…)',
    'Décore ton intérieur selon l\'époque : scandinave, bling-bling, minimaliste, kitsch, ou petit Versailles',
    'Immobilier locatif : des locataires avec leur caractère (fêtard, mauvais payeur, bricoleur, mamie adorable…), hausse de loyer, location touristique, et les cycles du marché immobilier',
    'Biens de grand luxe : château de la Loire, île privée aux Maldives, grand cru à Bordeaux, Ferrari 250 GTO, œuf de Fabergé, station de ski privée…',
    'Tes voisins ont leur personnalité : apéros, services, guerres de haie, fête des voisins et assemblées de copropriété interminables'
  ] },
  { v: '5.55', name: 'Les Animaux', date: '12 décembre 2026', items: () => [
    'Une vingtaine de nouveaux animaux : cheval, poney, âne, poules, tortue, paon, cochon nain, axolotl, mygale… et des fauves (bébé tigre, lionceau, crocodile, ours dansant), à tes risques et périls : griffures, voisins terrifiés et saisie par la police dès 1976',
    'Chaque animal a son caractère (pot de colle, glouton, fugueur, destructeur, diva…) et fait des bêtises qui vont avec : canapé détruit, rôti volé, fugue, perroquet qui répète tes gros mots',
    'S\'en occuper : le nourrir (croquettes ou pâtée de luxe), le promener ou le monter, toilettage, concours de beauté et courses à l\'hippodrome, maladies et vétérinaire',
    'Portées à vendre ou à garder, adoption au refuge, durée de vie selon l\'espèce (une tortue peut te survivre)',
    'Nouveaux métiers : palefrenier, fauconnier, jockey, dompteur de fauves, dresseur de chiens, soigneur animalier, toiletteur, éleveur canin, agent de refuge'
  ] },
  { v: '5.54', name: 'Les Voyages', date: '12 décembre 2026', items: () => [
    'Le voyage devient un vrai mini-jeu : choisis ta destination, avec qui tu pars (seul·e, en amoureux, en famille, entre potes) et ton budget (routard, confort, grand luxe), puis vis trois escales en gérant ton moral et ton budget',
    'Plus de 40 destinations selon l\'époque : Delphes et les Jeux d\'Olympie, les foires de Champagne, Versailles, l\'Orient-Express, les paquebots pour New York, la route des hippies, Ibiza, Bali… jusqu\'à la Lune et Mars',
    'Les galères de voyage : bandits de grand chemin, roues cassées, mal de mer, valise perdue, vol annulé, taxi arnaqueur, hôtel qui ne ressemble pas aux photos, intoxication alimentaire…',
    'Nouveau carnet de voyage : il garde tes destinations, tes compagnons, tes souvenirs et les pays visités'
  ] },
  { v: '5.53', name: 'L\'Amour', date: '12 décembre 2026', items: () => [
    'Le rencard devient un mini-jeu : choisis le lieu (selon l\'époque et ses goûts), ta tenue, tes répliques, et gère les imprévus (verre renversé, ex à la table d\'à côté, carte refusée, averse…)',
    'Nouvelle action « Rencontres » : appli de rencontre à swiper, sites, Minitel 3615, petites annonces, agence matrimoniale, speed dating ou entremetteuse, selon ton époque',
    'La demande en mariage se met en scène : au resto, devant la famille, bague dans le dessert, écran géant du stade, flashmob… Et la rupture aussi : en face, par message, ghosting, post-it sur le frigo',
    'Couple libre possible depuis 1970 : tes nouvelles histoires ne brisent plus ton couple, mais attention à la jalousie',
    'Amours de stars : rencontre une star, gère les paparazzis, les rumeurs de la presse people et les ruptures en une des magazines',
    'Tromperies et ex : détective privé, ex qui revient à 2 h du matin, et vengeances (vendre ses affaires, story énigmatique, devenir une meilleure version de toi…)'
  ] },
  { v: '5.52', name: 'Les religions', date: '13 décembre 2026', items: () => [
    'Les religions arrivent : chaque perso naît avec la religion de son pays et de son époque (catholiques, protestants, orthodoxes, juifs, musulmans, bouddhistes, hindous, dieux romains, celtes ou nordiques, croyances ancestrales, ou sans religion), et la transmet à ses enfants',
    'Nouvelle catégorie « Religion » dans les actions : aller au culte, prier ou méditer, jeûner, célébrer la grande fête, faire un don, partir en pèlerinage (Rome, Compostelle, La Mecque, Jérusalem, Varanasi…) ou changer de religion',
    'Les rites de passage : baptême, première communion, bar et bat-mitsva, premier Ramadan, confirmation, noviciat bouddhiste',
    'Nouvelles carrières religieuses : pasteur, rabbin, imam, moine bouddhiste, prêtre orthodoxe, pandit, gardien des ancêtres. Les évêques peuvent devenir cardinaux, puis être élus pape au conclave',
    'L\'Histoire des religions : croisade des Albigeois, expulsions de 1306 et 1492, Inquisition, Réforme, guerres de Religion, révocation de l\'édit de Nantes, serment des prêtres, Terreur, loi de 1905, persécutions de 1940-1944 et Justes parmi les nations, Vatican II',
    'Correctif : avec une énorme fortune (des milliards de pesetas, par exemple), le montant en haut de l\'écran écrasait ton nom. Les grosses sommes sont maintenant abrégées (« 2,6 Md Pts »)',
    'Correctif iPhone : le jeu ne zoome plus tout seul quand tu tapes un prénom, un nom de ville ou une recherche, et l\'affichage reste à la bonne taille',
    'Couples de deux religions, crises de foi, vocations, repas de famille qui dérapent : la religion vit aussi au quotidien. Elle s\'affiche dans ton profil avec ta ferveur'
  ] },
  { v: '5.51', name: 'Le vrai héritage', date: '12 décembre 2026', items: () => [
    'Quand tu continues avec ton enfant, il reprend automatiquement la carrière de son parent : le même métier un échelon plus bas, la bande, le réseau de deal, la carrière illégale ou le mandat local. S\'il est trop jeune, il la reprendra dès qu\'il aura l\'âge',
    'Sans le diplôme requis, l\'enfant revend le cabinet ou la clientèle et touche l\'argent',
    'Les vrais biens se transmettent : maisons, voitures, terrains et leurs crédits, ainsi que les animaux de compagnie',
    'Nouvelle activité « Rédiger ton testament » (Papiers) : partage égal, avantager ou déshériter un enfant, ou tout léguer à une association. En France après 1804, la réserve héréditaire protège la part de chaque enfant',
    'Droits de succession selon le pays et l\'époque, et guerres d\'héritage entre frères et sœurs quand le partage est inégal',
    'Le nom compte : un parent criminel te suit (police, réputation dans le milieu), un parent connu te donne du piston dans son secteur, et ses vieux ennemis viennent réclamer leurs dettes'
  ] },
  { v: '5.50', name: 'Correctifs pirates', date: '8 décembre 2026', items: () => [
    'Correctif pirate : les abordages et les coups des carrières illégales rapportent enfin des sommes dignes de ce nom avant 1914',
    'Le pardon du corsaire vient de la République, du Premier consul ou de l\'Empereur selon l\'année, et plus seulement du roi',
    'Ta carrière illégale s\'affiche sous ton nom (ex. « Quartier-maître · Pirate ») au lieu de « Sans emploi »',
    'Le bilan de fin d\'année compte aussi l\'argent gagné hors salaire (coups, ventes, cadeaux)',
    'Accepter une lettre de marque fait de toi un vrai corsaire salarié (capitaine corsaire si tu étais capitaine pirate), au lieu de te laisser sans emploi. Pareil pour le hacker recruté par les services secrets'
  ] },
  { v: '5.49', name: 'La prison, en vrai', date: '7 décembre 2026', items: () => [
    'Un codétenu avec sa personnalité (bavard, caïd, philosophe, roi de l\'évasion, balance…) : discuter, lui rendre service, changer de cellule, et il peut te protéger ou te trahir',
    'Corrompre un gardien : moins de fouilles, trafics et évasions plus faciles',
    'Gangs de prison : rejoindre une bande, monter en grade jusqu\'à chef de bâtiment, déclencher une guerre de gangs',
    'Trafics en cellule selon l\'époque : tabac, téléphones par drone, alcool maison, trafic dans les couloirs, cuisine au radiateur',
    'Évasion préparée : outil, plan de la prison, complice en cellule et dehors, tunnel à la cuillère, et même l\'hélicoptère. Plus tu es préparé·e, plus le labyrinthe est facile',
    'Réinsertion : formations pro, service général, parloirs, unités de vie familiale, bracelet électronique, semi-liberté, aumônier, et une offre d\'emploi à la sortie si tu t\'es formé·e',
    'Dix nouveaux événements en détention : fouilles, mitard, émeute, grève de la faim, correspondante, spectacle de Noël, gardien véreux, codétenu célèbre, mariage en prison'
  ] },
  { v: '5.48', name: 'Encore plus d\'illégal', date: '7 décembre 2026', items: () => [
    'Crimes de pouvoir (si tu as un poste, un mandat, une boîte ou un titre) : pot-de-vin, détournement de fonds publics, emplois fictifs, élection truquée, trafic d\'influence, abus de biens sociaux, délit d\'initié, appel d\'offres truqué, paradis fiscal, secrets d\'État, vénalité des charges',
    'Crimes en famille, sur la fiche de chaque proche : lui voler de l\'argent (immunité familiale pour les proches), l\'arnaquer, le faire chanter, le dénoncer à tort, détourner la pension des aînés, et souscrire une assurance-vie sur sa tête',
    'Meurtres : liquider un témoin gênant, assassiner un rival, empoisonner un riche vieillard pour son héritage',
    'Une quarantaine de nouveaux délits : casino, bijouterie, cuivre, pots catalytiques, vélos, pillage, cloches et reliques, faux médicaments, fausse association, vente pyramidale, usurpation d\'identité, faux policier, mule, go-fast, diamants, épices, crypto-minage, streaming pirate, voiture connectée…',
    'Cinq nouvelles carrières illégales : parrain de la mafia, gentleman cambrioleur, contrebandier, escroc international et gourou de secte',
    'Trafiquant d\'armes : quatre nouveaux coups (passage de frontière, salon clandestin, vendre aux deux camps, société écran pour blanchir)',
    'Tout est traduit en anglais'
  ] },
  { v: '5.47', name: 'Toutes les activités illégales', date: '7 décembre 2026', items: () => [
    'Une cinquantaine de nouveaux délits, rangés par famille : arnaques et fraudes, trafics, violence, petits délits, cyber et crimes d\'époque',
    'Arnaques : chaîne de Ponzi, phishing, fausse crypto, fausse cagnotte, arnaque aux sentiments, faux tableaux, testament falsifié, matchs truqués, chantage, fausses reliques et indulgences',
    'Trafics : armes, faux papiers, contrefaçons, animaux exotiques, recel, œuvres volées, gnôle clandestine, whisky de la Prohibition, pillage de tombes, billets au marché noir',
    'Violence : agression, racket, combats clandestins, kidnapping contre rançon, duels, bagarres générales, incendie criminel, recouvrement musclé',
    'Petits délits et cyber : fraude dans les transports, conduite sans permis, rodéo urbain, grivèlerie, squat, travail au noir, rançongiciel, vol de données, deepfake, DDoS, cartes volées',
    'Crimes d\'époque : sorcellerie, tronc de l\'église, déterreurs de cadavres, courses de chars truquées, naufrageurs',
    'Faire disparaître un proche (poison, accident, freins, tueur à gages, poupée vaudou), avec enquête à la clé, et pouvoir lui mettre une droite',
    'Cinq carrières illégales avec rangs et gros coups : hacker, trafiquant d\'armes, faussaire, tueur à gages et pirate (1500-1830)',
    'Les peines encourues suivent le Code pénal pour chaque nouveau délit, et les textes s\'adaptent à l\'époque',
    'Tout est traduit en anglais'
  ] },
  { v: '5.46', name: 'Anglais : vérification complète', date: '6 décembre 2026', items: () => [
    'English check: about 2 300 more texts translated (sentences that had slipped through, parent jobs, titles, places, war, trials, inns)',
    'Sentences built from several pieces are now translated piece by piece',
    'Masculine and feminine forms are now both recognised',
    'Settings button and timeline labels translated too'
  ] },
  { v: '5.45', name: 'Anglais : fin de la traduction', date: '6 décembre 2026', items: () => [
    'In English: politics, elections, royalty, nobility, wars, the world map, countries, time travel and odd jobs are now translated: about 5 000 new texts',
    'The whole game is now playable in English'
  ] },
  { v: '5.44', name: 'Anglais : vague 6', date: '6 décembre 2026', items: () => [
    'In English: health, illnesses, addictions, deaths, childhood, birth, historical events, popularity and life challenges are now translated: about 2 000 new texts',
    'Translation fix: many sentences with a colon now show up in English'
  ] },
  { v: '5.43', name: 'Anglais : vague 5', date: '6 décembre 2026', items: () => [
    'In English: all the arts are now translated (music, bands and labels, film, theatre, dance, painting, sculpture, literature, comedy, photography, patrons, prizes, the Occupation): about 2 000 new texts'
  ] },
  { v: '5.42', name: 'Anglais : vague 4', date: '5 décembre 2026', items: () => [
    'In English: every sport is now translated (football, rugby, basketball, combat sports, motorsport, cycling, ancient and future sports, invented sports, injuries, career changes): about 3 500 new texts'
  ] },
  { v: '5.41', name: 'Anglais : vague 3', date: '5 décembre 2026', items: () => [
    'In English: crime, prison, dealing, mini-games, assets, stock market, family, studies and trips are now translated: about 2 100 new texts'
  ] },
  { v: '5.40', name: 'Anglais : vague 2', date: '5 décembre 2026', items: () => [
    'In English: careers are now translated (jobs and promotions, doctor, lawyer, judge, police, trials, businesses, influencer, coaching): about 2 500 new texts'
  ] },
  { v: '5.39', name: 'Anglais : vague 1', date: '5 décembre 2026', items: () => [
    'In English: everyday life is now translated (childhood, school, relationships, activities, family, love, holidays, random events): about 1 500 new texts',
    'Prochaines vagues : carrières, crime, sport, arts, politique, Histoire, puis les autres langues'
  ] },
  { v: '5.38', name: 'Les langues', date: '5 décembre 2026', items: () => [
    'Le jeu se joue maintenant en français, anglais, espagnol, portugais, italien et allemand : choix de la langue au premier lancement, puis avec le globe sur l\'écran d\'accueil',
    'Première vague : l\'interface, les écrans d\'accueil et de chargement, les mini-jeux sont traduits. Les histoires arrivent par vagues, d\'abord en anglais'
  ] },
  { v: '5.37', name: 'L\'écran de chargement', date: '5 décembre 2026', items: () => [
    'Nouvel écran de chargement : le G qui pulse, un ouvrier qui court en sautant les peaux de banane, une barre de progression aux étapes absurdes et des astuces ou blagues qui défilent'
  ] },
  { v: '5.36', name: 'Le nouveau logo', date: '5 décembre 2026', items: () => [
    'Nouvel écran d\'ouverture : le G entouré de douze personnages en tenue de métier qui bougent. Touche-les pour les faire sauter et parler (chacun a ses répliques), touche le G pour faire sauter tout le monde',
    'Nouvelle icône d\'appli avec les mêmes personnages, en pleine action'
  ] },
  { v: '5.35', name: 'Études & voyages', date: '5 décembre 2026', items: () => [
    'Examens interactifs : le jour du bac, tu peux passer les épreuves toi-même (8 questions de culture G), ou laisser ta moyenne décider. C\'est toi qui réponds, sans aide',
    'Permis : nouveau passage « code puis conduite » avec un vrai quiz du code de la route',
    'Vie étudiante : partiels en quiz, soirées étudiantes, colocs (fêtard, maniaque, fantôme, couple fusionnel), BDE et assos, blocus de la fac, choix de spécialité, bizutage, tentation de la triche',
    'Erasmus (dès 1987) : un an dans une ville d\'Europe, une langue en plus, l\'auberge espagnole',
    'Grand Tour (1660-1840) pour la jeunesse dorée, tour du monde sac à dos (dès 1960) et PVT en Australie (dès 2004)',
    'Les voyages se vivent par étapes : taxis arnaqueurs, valises perdues, diligences en panne, rencontres et souvenirs ramenés'
  ] },
  { v: '5.34', name: 'Argent & placements', date: '5 décembre 2026', items: () => [
    'Une vraie Bourse avec des entreprises inventées selon l\'époque (Compagnie des Épices d\'Orient, Chemins de Fer du Grand Plouc, Pomme Pourrie Computers, FesseBouc…), avec graphique du cours, dividendes, faillites et rachats',
    'Bulles et cryptos : tulipes, Mississippi, Klondike, puis Bitcorne, ÉtherNul, ChienCoin et des memecoins qui naissent et meurent chaque année',
    'Les vrais krachs (1720, 1929, 1987, 2000, 2008, 2022…) mais aussi des krachs et euphories inventés',
    'Banque & épargne : livret qui rapporte (ou banque qui fait faillite avant 1980), argent sous le matelas, crédit à la conso ou usurier avant 1950, huissier si tu ne paies pas',
    'Immobilier locatif poussé : choisis ton locataire (sérieux, étudiant, famille, fêtard, dossier trop beau), fixe le loyer, rénove, gère impayés, dégâts et coups de fil à 23 h, vois ta plus-value'
  ] },
  { v: '5.33', name: 'Couple & famille', date: '5 décembre 2026', items: () => [
    'Vie de couple : scènes de ménage, crises de jalousie, anniversaires oubliés, ultimatums, tromperies à découvrir (fouiller son téléphone…) et à gérer (pardon, rupture, vengeance)',
    'Le mariage se prépare : petite cérémonie, grand mariage, Las Vegas ou en secret, puis contrat chez le notaire (communauté ou séparation de biens)',
    'Selon l\'époque : dot, mariages arrangés par tes parents, amours interdits quand la loi ne les permet pas',
    'Divorce complet : à l\'amiable ou guerre d\'avocats, partage des biens (maison comprise), garde des enfants et pension alimentaire',
    'Élever ses enfants : choisis ton style d\'éducation (strict, cool, laxiste, hélicoptère, absent), leur caractère se forme à 12 ans, crises d\'ado, et leur parcours à 18 ans (fac, grande école, Tanguy…)',
    'Famille élargie : héritages disputés avec la fratrie, repas de famille explosifs, secrets de famille, belle-famille qui s\'incruste, mariage de tes enfants et petits-enfants'
  ] },
  { v: '5.32', name: 'Les mini-jeux', date: '5 décembre 2026', items: () => [
    'Casino jouable pour de vrai : blackjack avec les cartes, roulette qui tourne (rouge, noir, douzaines, numéro plein), machine à sous, passe-dix aux dés. Ce qui est disponible dépend de l\'époque',
    'Évasion de prison en labyrinthe : rejoins la sortie avant l\'aube sans croiser les gardiens (flèches ou glisser du doigt)',
    'Nouveau délit « Monter un braquage » : choisis ta cible, recrute ton équipe (pilote, perceur, gros bras), ton approche, puis ouvre le coffre en arrêtant l\'aiguille dans la zone verte',
    'Nouvelle activité « Draguer quelqu\'un » : une vraie conversation, devine ce qui plaît à l\'autre et fais monter la jauge d\'intérêt'
  ] },
  { v: '5.31', name: 'Le mode dealer', date: '5 décembre 2026', items: () => [
    'Du guetteur au baron : ton réseau a maintenant des territoires (quartiers ou routes de contrebande) à tenir, renforcer et conquérir, avec de vraies guerres de territoire',
    'Une équipe nommée (« Le Hibou », « La Fouine »…) : loyauté, primes, lieutenant, trahisons et balances',
    'Produits selon l\'époque et qualité de la marchandise, filières d\'import, labo clandestin, alliance avec un cartel pour devenir baron',
    'Blanchiment par des commerces de façade (kebab, laverie, garage, société immobilière, crypto…), flics achetés qui te préviennent des descentes, avocat attitré du réseau qui plaide pour toi au procès',
    'Policier et dealer se croisent : un flic peut faire tomber un vrai réseau, ou devenir ripou en dealant lui-même'] },
  { v: '5.30', name: 'Médecin, avocat, juge, policier et influenceur', date: '5 décembre 2026', items: () => [
    'Médecin : internat, choix de la spécialité, gardes, diagnostics à trouver toi-même, opérations au bloc, recherche et découvertes historiques, épidémies, plaintes pour erreur médicale. Avant 1800 : barbier-chirurgien, médecin du roi',
    'Avocat·e : choisis tes clients et plaide tout le procès, ouvre ton cabinet, gère les clients mafieux et le secret professionnel, l\'affaire Dreyfus, puis passe le concours de la magistrature',
    'Juge : rends tes verdicts sur des dossiers où la vérité est cachée, résiste aux pressions et aux enveloppes, gare aux erreurs judiciaires',
    'Policier·ère, gendarme, archer du guet : patrouilles, enquêtes à résoudre parmi trois suspects, unités spécialisées, infiltration de gangs, bavures et police des polices',
    'Influence : de la figure des salons au TikTokeur, en passant par les gazettes, la radio, la télé, les blogs, YouTube et Instagram. Niches, partenariats, bad buzz, ta propre marque',
    'Procès interactif : quand tu es jugé·e, tu peux te battre pied à pied (ouverture, témoin clé, coup de théâtre, plaidoirie) au lieu d\'un simple verdict'] },
  { v: '5.29', name: 'Inventer un style de musique', date: '13 novembre 2026', items: () => [
    'Crée ton propre style : tu lui donnes un nom, tu mélanges deux styles, tu choisis l\'ambiance et l\'instrument signature. Possible dès le lancement de ta carrière ou en cours de route',
    'Ou joue un vrai style avant son heure : du rock en 1920, du rap en 1950… Plus tu es en avance, plus le public décroche, mais si ça prend, c\'est la révolution',
    'Si ton style perce, tu en deviens l\'inventeur officiel : l\'Histoire change, le style existe désormais dès cette année-là, et tes descendants peuvent le jouer',
    'Mort avant d\'être compris ? Tes enregistrements peuvent être redécouverts, et le titre d\'inventeur décerné à titre posthume'] },
  { v: '5.28', name: 'La carrière musicale, en grand', date: '13 novembre 2026', items: () => [
    'Seul·e ou en groupe : monte ton groupe (nom, membres, rôles), gère l\'alchimie, les ego, les départs, le split… et la reformation des années plus tard',
    'Composer, c\'est choisir un thème (amour, révolte, ego-trip, ta ville…) : certains collent à ton style, et chaque année un thème est « dans l\'air du temps »',
    'Renomme toi-même tes titres en réserve et choisis lequel sortir',
    'Concerts : du bar au Stade de France, avec une vraie billetterie (complet ou salle vide), des tournées et des tournées mondiales',
    'Percer selon l\'époque : mécène et salons, music-hall et TSF, télé, clip MTV, MySpace, YouTube, TikTok',
    'Business : manager (fidèle ou requin), contrats de label à comparer (indé, major, « 360 »), ton propre label avec ses artistes, merch et pubs',
    'Charts, n° 1, disques d\'or à diamant, tubes et plus belle salle remplie affichés dans ta fiche, statut d\'inconnu·e à légende',
    'Nouveaux drames : fuite d\'album, paroles qui choquent, vieux tweet, overdose, manager voleur, label qui veut un tube, groupies, festivals (Woodstock, Live Aid, Coachella, Hellfest…), hommage de fin de carrière',
    'Nouveaux prix : Prix de Rome, Charles-Cros, Brit Awards, MTV Video Music Awards'] },
  { v: '5.27', name: 'Se lancer dans un art refonctionne', date: '13 novembre 2026', items: () => [
    'Musique : choisir un genre (opéra, café-concert, rap…) lance enfin ta carrière, au lieu de ne rien faire',
    'Cinéma, peinture, sculpture, théâtre, danse, littérature, humour, photo : le lancement s\'affiche tout de suite, avec son message, et il est bien sauvegardé',
    'Entraîneur·e : correction d\'un plantage qui bloquait l\'année lors d\'une promotion vers une division qui n\'existait pas encore à ton époque (ex. rugby avant la Pro D2)',
    'Consultant·e médias : le titre ne change plus au hasard chaque année, seulement quand ton audience change vraiment de palier'] },
  { v: '5.26', name: 'Mode Dieu disponible en changeant de vie', date: '9 novembre 2026', items: () => [
    'En changeant de vie pour incarner un enfant, tu peux désormais activer le Mode Dieu et régler toi-même ses stats de départ'] },
  { v: '5.25', name: 'Le choix de spécialité étendu à tous les sports concernés', date: '9 novembre 2026', items: () => [
    'Cyclisme : choisis ton rôle (sprinteur, grimpeur, rouleur, puncheur), comme au foot pour le poste',
    'Gladiature : choisis ton profil de combattant (mirmillon, rétiaire, secutor, thrace, hoplomaque)',
    'Athlétisme : choisis ta discipline (100 m, 1 500 m, marathon, saut, lancer...)',
    'Boxe et MMA : choisis ta catégorie de poids plutôt que de la subir',
    'Dans ces 4 sports comme au foot : le choix reste modifiable tant que tu es amateur, et colle (ou pas) à ton physique',
    'Au passage : correction d\'un bug rare qui pouvait planter la partie après une retraite sportive au mauvais moment'] },
  { v: '5.24', name: 'Changer de vie en incarnant un enfant', date: '9 novembre 2026', items: () => [
    'Nouveau bouton « Changer de vie » dans Proches : tu peux prendre la place d\'un de tes enfants encore vivants, à tout moment',
    'Ton ancien personnage ne meurt pas : il continue sa vie en arrière-plan, comme un proche (métier, études, vie amoureuse)',
    'Tes autres enfants deviennent les frères et sœurs de celui ou celle que tu incarnes désormais'] },
  { v: '5.23', name: 'Les reconversions sportives deviennent de vraies carrières', date: '9 novembre 2026', items: () => [
    'Entraîneur·e : une vraie mini-carrière sur le banc, avec bilans de saison, montées et relégations de club en club, jusqu\'à décrocher la sélection nationale',
    'Consultant·e médias : une cote d\'audience à faire grandir, entre avis tranchés, clashs à l\'antenne et prudence',
    'Agent sportif : un portefeuille de jeunes talents à scouter et à placer, avec des commissions sur les transferts',
    'Influenceur·se « ancien·ne pro » : des abonnés et des partenariats à faire fructifier, entre contenu sage et coups d\'éclat',
    'Chacune de ces reconversions a ses propres risques, ses propres événements et son propre lien avec ta carrière sportive passée'] },
  { v: '5.22', name: 'Du relief dans les métiers', date: '9 novembre 2026', items: () => [
    'Chaque secteur (commerce, santé, tech, BTP, armée, arts…) a maintenant ses propres anecdotes de boulot, bonnes et mauvaises, en plus des augmentations et promotions',
    'Avant d\'être viré·e, tu reçois désormais un avertissement : une vraie seconde chance si tu redresses la barre',
    'Risque de burn-out si tu enchaînes les années à fond : la performance s\'écroule, la santé et le moral trinquent'] },
  { v: '5.21', name: 'Choix du poste en sport collectif', date: '9 novembre 2026', items: () => [
    'En football, basket, rugby et handball, tu choisis maintenant ton poste dès que tu t\'inscris, au lieu qu\'il te soit imposé au hasard',
    'Tant que tu es amateur, tu peux changer de poste quand tu veux depuis l\'onglet Sport',
    'Le poste a un vrai impact : un gabarit adapté à son poste progresse plus vite à l\'entraînement, prend mieux la forme et performe mieux en match'] },
  { v: '5.20', name: 'Durées en années (mode BitLife)', date: '9 novembre 2026', items: () => [
    'Prison, bracelet électronique, grossesse, visa, permis, service militaire, blessures et suspensions sportives : toutes les durées se comptent désormais en années pleines, sans compte à rebours interne en mois',
    'Une peine de prison se purge exactement une année par appui, quelle que soit sa longueur, avec remises de peine, mutineries, évasions et appels adaptés'] },
  { v: '5.19', name: 'Suppression du mode mensuel', date: '9 novembre 2026', items: () => [
    'Le mode « 1 mois par appui » a disparu : le jeu n\'avance plus qu\'une année à la fois, fini le réglage « Rythme du temps »',
    'Les dates affichées (naissance, Histoire, batailles…) ne mentionnent plus de mois, juste l\'année'] },
  { v: '5.18', name: 'LDC séparée, championnats jouables et déménagement de club', date: '9 novembre 2026', items: () => [
    'Le palmarès sportif distingue maintenant les titres continentaux (Ligue des champions, EuroLeague, EHF Champions League) des titres de club national, de la sélection nationale et des distinctions individuelles, au lieu d\'un seul tas de trophées',
    'Nouvelle rubrique « Championnats européens » dans la carrière sportive foot : explore le Top 5 (Ligue 1, Premier League, LaLiga, Serie A, Bundesliga) avec leurs clubs, et vise un championnat en particulier pour orienter les offres que ton agent te présente',
    'Quand tu signes dans un club loin de chez toi, tu déménages automatiquement (visa, perte du job/études en cours, effets sur ton couple et tes amis, frais d\'installation) — juste de ville si tu restes dans le même pays, complètement sinon'] },
  { v: '5.17', name: 'Vrais noms des sélections et championnat & club', date: '9 novembre 2026', items: () => [
    'Les sélections nationales étrangères portent maintenant leur vrai nom : la Mannschaft, la Seleção, les Three Lions, l\'Albiceleste, la Roja, Oranje, les Lions de l\'Atlas… une trentaine de surnoms réels selon ton pays et ton sport',
    'Nouvelle rubrique « Championnat & club » dans ta carrière sportive (sports collectifs, en pro) : classement du championnat, derby contre ton rival historique (ou le club qui l\'est devenu), rumeurs du marché des transferts, et identité du club (année de fondation, surnom des supporters, couleurs, taille du kop)'] },
  { v: '5.16', name: 'Carrières sportives : palmarès, sélection nationale et bien plus', date: '8 novembre 2026', items: () => [
    'Nouveau : « Voir tout le palmarès » dans ta carrière sportive liste TOUS les titres, sélections et records remportés durant ta carrière, pas juste les trois derniers',
    'Tu ne joues plus automatiquement pour l\'équipe de France : si tu as plusieurs nationalités, on te demande pour quel pays tu veux porter le maillot, et l\'équipe nationale affichée s\'adapte vraiment à ton choix',
    'Devenir champion·ne avec ta sélection change désormais l\'Histoire du jeu : le titre remplace le vrai palmarès pour les prochaines parties et apparaît dans la frise « Ta vie dans l\'Histoire » de tes descendants',
    'Beaucoup plus d\'interactions dans les carrières sportives : stage de préparation mentale, choix de lever le pied pour ménager ton corps, rivalités qui se construisent au fil des saisons, interviews exclusives, renégociation de contrat en cours de carrière, préparation de ta reconversion, scandale de sponsor'] },
  { v: '5.15', name: 'Coup de polish sur toute l\'interface', date: '25 octobre 2026', items: () => [
    'Fini les confettis : les grandes nouvelles affichent maintenant une bordure dégradée animée, plus classe',
    'Relief partout : en-tête, barre du temps, jauges, cartes, tuiles et feuilles ont gagné de la profondeur (ombres, légers reliefs au survol et au clic)',
    'Petits détails : poignée en haut des feuilles qui remontent, halo pulsant sur le bouton « +1 », lueur derrière les jauges de stats, grain discret en fond, barre de défilement et sélection de texte personnalisées'] },
  { v: '5.14', name: 'Papiers et permis de conduire dans les Actions', date: '25 octobre 2026', items: () => [
    'Nationalité, titre de séjour et naturalisation quittent le profil et deviennent une vraie rubrique « Papiers » dans les Actions, avec la possibilité de demander activement la nationalité dès que tu es éligible (au lieu d\'attendre un événement aléatoire)',
    'Nouveau : le permis de conduire se tente directement depuis les Actions (dès 17 ans, à partir de 1922), normalement ou en soudoyant l\'inspecteur — un essai par an'] },
  { v: '5.13', name: 'Ton profil se détaille : permis et nationalités séparés', date: '25 octobre 2026', items: () => [
    'Le profil affiche maintenant une case dédiée « Nationalités » (toutes tes citoyennetés, drapeaux et pays) et une case « Permis & titre de séjour » (ton statut, sa validité, ton ancienneté de résidence et le temps restant avant de pouvoir demander la nationalité, fast-track mariage inclus)',
    'Monnaie unique mondiale : à partir de 2080, tous les pays basculent sur les Crédits universels, pas seulement la France'] },
  { v: '5.12', name: 'Devises, permis et nationalités en profondeur', date: '25 octobre 2026', items: () => [
    'Monnaie : quasiment tous les pays ont maintenant leur propre devise avec un taux de change crédible (dollars, yens, livres sterling, francs CFA, roupies, roubles…), au lieu d\'afficher des francs ou des euros partout. Les pays passés à l\'euro gardent leur ancienne monnaie avant leur date réelle d\'adoption (deutsche mark, lire, drachme, kuna…)',
    'Permis de travail et visas détaillés pour plus de 80 pays (au lieu d\'une quinzaine), avec leurs propres conditions, délais et frais selon la destination',
    'Nationalité par investissement : dans quelques pays connus pour ça (Malte, Turquie, Vanuatu, Dominique, Antigua, Grenade, Saint-Kitts, Sainte-Lucie), un passeport peut s\'acheter cash, sans jamais devoir y vivre',
    'Naturalisation accélérée : marié·e à un·e citoyen·ne local·e, la nationalité peut s\'obtenir après 3 ans de résidence au lieu de 5, avec un entretien plus facile à réussir'] },
  { v: '5.11', name: 'Amour et famille en profondeur', date: '25 octobre 2026', items: () => [
    'La parentalité compte vraiment : chaque enfant a désormais des stats cachées (bonheur, santé, intelligence, discipline) que tes choix d\'éducation font évoluer, âge par âge — lecture et jeux d\'éveil ou routine stricte pour les tout-petits, activités extrascolaires ou tâches ménagères pour les 6-12 ans, liberté ou cours de soutien pour les ados, financer ses études ou le/la responsabiliser une fois adulte. Le jour où tu incarnes cet enfant (continuer en tant que...), son enfance détermine une partie de ses propres stats de départ',
    'Couple plus riche : la thérapie de couple (ou une bonne discussion avec le curé selon l\'époque) peut sauver une relation qui bat de l\'aile, et à l\'inverse une liaison secrète est désormais possible — avec un vrai risque d\'être surpris·e et de tout perdre. Et parfois, c\'est ton/ta partenaire qui te trompe',
    'Correction : l\'événement de rencontre (bal, site de rencontre, appli...) avait une version fantôme qui ne se déclenchait jamais ; une seule version unifiée, adaptée à toutes les époques, est conservée'] },
  { v: '5.10', name: 'La photographie devient une carrière à part — fin du chantier des arts', date: '25 octobre 2026', items: () => [
    'Dernière étape : la Photographie quitte à son tour le menu générique « Les arts », qui disparaît définitivement (toutes les disciplines ont désormais leur propre carrière, avec leurs propres mécaniques)',
    'Photographie : réaliser des séries personnelles à publier, et surtout partir en reportage en choisissant toi-même le degré de risque — d\'un fait divers local, sûr mais peu payé, jusqu\'à une zone de conflit, très bien payée mais où tu peux revenir blessé·e, expulsé·e… ou ne jamais revenir. Un cliché exceptionnel pris dans le danger peut, des années plus tard, être reconnu comme une image iconique',
    'Les parties déjà en cours dans la photographie via l\'ancien système des Arts continuent normalement',
    'Les 9 disciplines artistiques (peinture, sculpture, musique, cinéma, théâtre, danse, littérature, humour, photographie) ont maintenant chacune leur carrière indépendante et leurs mécaniques propres : le chantier est terminé'] },
  { v: '5.9', name: 'Littérature et Humour deviennent des carrières à part', date: '25 octobre 2026', items: () => [
    'Avant-dernière étape du chantier : la Littérature et l\'Humour quittent à leur tour le menu générique « Les arts » pour devenir deux carrières à part entière',
    'Littérature : écrire des manuscrits puis les soumettre à un éditeur (à compte d\'auteur, maison indépendante ou grande maison — le refus est possible, et s\'accumule), chaque livre publié rapportant ensuite des droits d\'auteur qui s\'étalent sur plusieurs années et s\'essoufflent avec le temps, sauf la poignée de titres qui deviennent des classiques et continuent de rapporter indéfiniment',
    'Humour : écrire des vannes puis monter sur scène, avec un vrai risque de chahut en plein set (une repartie qui fait mouche peut sauver la soirée, ou l\'enfoncer) ; le circuit se gravit tout seul au mérite, des bars jusqu\'aux zéniths, sans concours ni troupe à intégrer, jusqu\'à décrocher un spécial filmé',
    'Les parties déjà en cours dans la littérature ou l\'humour via l\'ancien système des Arts continuent normalement ; seules les nouvelles carrières utilisent les nouveaux systèmes',
    'Ne reste plus que la photographie pour clore ce chantier'] },
  { v: '5.8', name: 'Théâtre et Danse deviennent des carrières à part', date: '25 octobre 2026', items: () => [
    'Suite du chantier : le Théâtre et la Danse quittent à leur tour le menu générique « Les arts » pour devenir deux carrières à part entière',
    'Théâtre : écrire des pièces puis les monter pour toute une série de représentations d\'un coup (la soirée de première décide du nombre de semaines à l\'affiche et de la recette totale), jouer le grand répertoire des autres sans avoir à écrire soi-même, et en parallèle intégrer une troupe permanente jusqu\'à la Comédie-Française (grade après grade, salaire à la clé)',
    'Danse : chorégraphier puis se produire en gala, intégrer une compagnie jusqu\'à l\'Opéra de Paris (du petit rat à l\'étoile, avec la même fenêtre d\'entrée entre 8 et 13 ans que par le passé), et une vraie mécanique de blessure : s\'entraîner dur fait progresser mais expose à se blesser, et il faut alors se soigner avant de remonter sur scène',
    'Les parties déjà en cours dans le théâtre ou la danse via l\'ancien système des Arts continuent normalement ; seules les nouvelles carrières utilisent les nouveaux systèmes',
    'Reste à traiter de la même manière : littérature, humour et photographie'] },
  { v: '5.7', name: 'Peinture et Sculpture deviennent des carrières à part', date: '25 octobre 2026', items: () => [
    'Suite du chantier entamé avec Musique et Cinéma : la Peinture et la Sculpture quittent à leur tour le menu générique « Les arts » pour devenir deux carrières à part entière',
    'Peinture : peindre des toiles puis les soumettre au Salon ou en galerie (le jury peut refuser), les vendre en privé à des collectionneurs ou les passer en salle des ventes (où l\'adjudication peut s\'envoler très au-dessus de l\'estimation… ou s\'effondrer bien en dessous), une cote qui monte et qui descend, une galerie qui te représente, jusqu\'à l\'entrée, rarissime, au Louvre ou au MoMA',
    'Sculpture : répondre à des appels d\'offres pour des commandes publiques en misant sur un matériau (argile gratuite mais peu impressionnante, jusqu\'au marbre prestigieux mais coûteux à avancer — et perdu si l\'appel d\'offres échoue), avec à la clé un monument qui reste debout pour de bon dans la ville si tu l\'emportes',
    'Les parties déjà en cours dans la peinture ou la sculpture via l\'ancien système des Arts continuent normalement ; seules les nouvelles carrières utilisent les nouveaux systèmes',
    'Reste à traiter de la même manière : théâtre, littérature, danse, humour et photographie'] },
  { v: '5.6', name: 'Musique et Cinéma deviennent des carrières à part', date: '25 octobre 2026', items: () => [
    'On ne fait pas de la musique comme on tourne un film : ces deux disciplines quittent le menu générique « Les arts » pour devenir deux carrières à part entière, avec leur propre section et leurs propres mécaniques',
    'Musique : composer des titres puis les sortir en single ou en album (certifications or/platine/diamant, charts, streams selon l\'époque), partir en tournée, enchaîner les featurings, signer avec un label, changer de style musical, avec l\'Eurovision, un clash de rap et l\'Occupation en événements dédiés',
    'Cinéma : passer des castings (ça peut rater), tourner le film décroché, avec deux notes séparées qui peuvent diverger — bankability (le public) et prestige (la critique) —, décrocher des franchises et des suites, présenter ses films à Cannes ou Venise, signer avec un studio, avec Hollywood et l\'Occupation en événements dédiés',
    'Les parties déjà en cours dans la musique ou le cinéma via l\'ancien système des Arts continuent normalement ; seules les nouvelles carrières utilisent les nouveaux systèmes',
    'Première étape d\'un chantier plus large : les 7 autres disciplines artistiques (peinture, sculpture, théâtre, littérature, danse, humour, photographie) suivront le même traitement dans de prochaines mises à jour'] },
  { v: '5.5', name: 'Correction : « Prendre toi-même la lance » te renvoyait aussitôt chez toi', date: '25 octobre 2026', items: () => [
    'Bug corrigé : en tant que chef de clan, roi ou dirigeant élu, choisir de prendre toi-même la tête de tes troupes pouvait te faire rentrer chez toi dès le mois suivant, sans le moindre combat — si tu avais déclaré la guerre puis attendu avant de partir au front, la date de fin (tirée au hasard à la déclaration) pouvait déjà être dépassée',
    'Comme la guerre restait affichée comme en cours, reprendre les armes rejouait la même scène en boucle, indéfiniment. Désormais, prendre le commandement te garantit un vrai temps de guerre'] },
  { v: '5.4', name: 'Correction : la guerre ne t\'oubliait pas, elle te réinitialisait', date: '24 octobre 2026', items: () => [
    'Bug corrigé : si tu faisais ton service militaire (ou partais avec ton régiment) pendant une guerre déjà en cours, tu pouvais ensuite être remobilisé·e dans cette même guerre une fois rentré·e — repartant simple soldat, grade et médailles effacés, comme si rien n\'avait eu lieu',
    'Chaque guerre ne te rappelle plus qu\'une fois : ton grade, tes décorations et ton dossier de vétéran restent acquis'] },
  { v: '5.3', name: 'Nettoyage : fini le doublon « Méditation »', date: '24 octobre 2026', items: () => [
    'Depuis les années 1970, deux activités identiques nommées « Méditation » apparaissaient côte à côte dans Esprit & culture. Supprimé le doublon, tout le contenu est conservé sous une seule entrée'] },
  { v: '5.2', name: 'Tes animaux ont plus à offrir', date: '24 octobre 2026', items: () => [
    'Trois nouvelles actions avec ton animal de compagnie : jouer avec lui, l\'emmener chez le vétérinaire (ou le rebouteux, selon l\'époque), et lui apprendre un tour',
    'Abandonner un animal demande maintenant une confirmation, comme les autres décisions difficiles à vivre'] },
  { v: '5.1', name: 'Gérer ta popularité', date: '24 octobre 2026', items: () => [
    'Dès que tu deviens connu·e (quelle qu\'en soit la raison : sport, politique, art, succès, découvertes…), une nouvelle section « Ta popularité » apparaît dans ta carrière',
    'Quatre actions directes pour entretenir ta notoriété : donner de tes nouvelles au public (interview, passage télé, story, selon l\'époque), monétiser ton image, rencontrer tes fans, répondre aux critiques',
    'Chaque action varie selon ton époque, de la préhistoire aux réseaux sociaux, et comporte sa part de risque : vendre son image peut aussi se retourner contre toi'] },
  { v: '5.0', name: 'Nouveau look, mode clair', date: '24 octobre 2026', items: () => [
    'Grosse update visuelle : en-tête regroupé dans une carte comme le reste de l\'interface, cartes et fenêtres avec plus de relief, coins légèrement plus arrondis',
    'Nouveau mode clair, en plus du mode sombre historique : réglable dans Réglages → Apparence (Sombre, Clair, ou Automatique pour suivre les réglages de ton appareil)',
    'Toutes les couleurs du jeu (jauges, pastilles, boutons, icônes) ont été retravaillées pour rester lisibles et cohérentes dans les deux ambiances'] },
  { v: '4.13', name: 'Invente ton sport', date: '24 octobre 2026', items: () => [
    'Nouvelle activité sport : « Inventer un sport ». Choisis une famille (équipe, combat, raquette, précision, vitesse, endurance, glisse ou futur), un nom généré pour l\'occasion, le matériel utilisé, le terrain où ça se joue, une règle signature qui rend ton sport unique, et une époque — maintenant, ou dans plusieurs décennies : un vrai petit règlement fait maison, pas juste un nom',
    'Une fois inventé, ton sport existe pour de bon, dans cette partie comme dans toutes les parties futures, à partir de son année de création — matériel et règle signature compris',
    'Si tu choisis le futur, tu deviens officiellement fondateur·rice d\'un sport qui n\'existera vraiment que des décennies plus tard : de quoi réécrire un peu l\'Histoire du sport à l\'avance',
    'Trois grands sports olympiques qui manquaient encore ont rejoint le roster : natation, judo et gymnastique, avec leur propre progression, leurs compétitions, leurs sponsors et leurs sélections en équipe de France'] },
  { v: '4.12', name: 'Le monde entier, à toutes les époques', date: '24 octobre 2026', items: () => [
    '77 pays qui n\'étaient accessibles qu\'à partir de 1900 (une bonne partie de l\'Afrique, des Caraïbes, du Pacifique, et quelques micro-États) ont maintenant une vraie date d\'ouverture historique : certains dès la Préhistoire, d\'autres au moment réel où ils sont devenus atteignables',
    'Tu peux donc naître ou émigrer dans beaucoup plus de pays, beaucoup plus tôt dans l\'Histoire, avec un voyage adapté à l\'époque (bateau, traversée risquée, monnaie d\'époque…)'] },
  { v: '4.11', name: 'Mode Dieu pour tes héritiers', date: '24 octobre 2026', items: () => [
    'Quand tu continues en jouant un de tes enfants après ta mort, tu peux maintenant activer le Mode Dieu pour régler ses stats de départ, son athlétisme et son don sportif',
    'L\'héritage et la famille restent déterminés par la vie précédente, seules les stats de départ deviennent réglables'] },
  { v: '4.10', name: 'Du jus', date: '24 octobre 2026', items: () => [
    'Confettis automatiques dès qu\'un grand moment arrive dans ta vie (naissance, consécration, élection…), même sans que tu aies cliqué dessus',
    'Nouveaux caps visuels à 18 ans et 100 ans, avec un badge en or qui pulse',
    'Les gros changements de stats (±15 ou plus) ont un effet flottant plus marqué',
    'Petites retouches sur la frise des années'] },
  { v: '4.9', name: 'Moins de redites', date: '24 octobre 2026', items: () => [
    '« Passer du temps ensemble » et « Se clasher » avec la famille : beaucoup plus de textes différents, pour que ça ne se répète plus après 10 ans',
    'École : réviser, sécher et faire le clown ont aussi de nouvelles variantes',
    'Travail : « bosser plus dur » varie davantage sur une longue carrière'] },
  { v: '4.8', name: 'Défis et records', date: '24 octobre 2026', items: () => [
    'Nouvel onglet « Défis & records » (depuis ton profil ou les réglages) : 30 défis à débloquer, répartis en 6 catégories (argent, famille, monde, pouvoir, corps & esprit, fun)',
    'Les défis se débloquent à travers TOUTES tes vies, ils restent acquis pour toujours même quand tu recommences',
    'Tes records personnels toutes vies confondues sont suivis : patrimoine le plus haut, vie la plus longue, plus d\'enfants, plus de pays visités, célébrité maximale',
    'Un défi mystère attend les plus curieux (bonne chance)'] },
  { v: '4.7', name: 'Toutes les villes (ou presque)', date: '24 octobre 2026', items: () => [
    'Chaque pays jouable passe de 2-6 villes à 15-25 villes (quand elles existent vraiment : certains micro-États n\'ont tout simplement pas plus de deux ou trois localités)',
    'Plus de choix à la naissance, en voyage et à l\'émigration dans les 197 pays du jeu'] },
  { v: '4.6', name: 'Vraiment tous les pays', date: '24 octobre 2026', items: () => [
    'Plus de 120 nouveaux pays : tous les micro-États et petites nations qui manquaient encore (Monaco, Andorre, Saint-Marin, Liechtenstein, Vatican, pays baltes, Balkans, Caraïbes, îles du Pacifique…), ainsi que la quasi-totalité des pays d\'Afrique, du Moyen-Orient et d\'Asie centrale',
    'Le monde du jeu compte désormais 197 pays jouables, soit à peu près tous les États reconnus de la planète',
    'Chacun avec sa fiche (prénoms, économie, fiscalité, justice, villes) et ses propres conditions d\'immigration'] },
  { v: '4.5', name: 'Le monde entier', date: '24 octobre 2026', items: () => [
    'Près de 60 nouveaux pays jouables, sur tous les continents : Italie, Pays-Bas, Autriche, Irlande, Suède, Norvège, Danemark, Finlande, Pologne, République tchèque, Hongrie, Roumanie, Grèce, Russie, Ukraine, Turquie, Mexique, Argentine, Chili, Colombie, Pérou, Venezuela, Cuba, Uruguay, République dominicaine, Jamaïque, Égypte, Algérie, Tunisie, Nigeria, Ghana, Côte d\'Ivoire, Cameroun, RD Congo, Kenya, Éthiopie, Tanzanie, Afrique du Sud, Zimbabwe, Arabie saoudite, Israël, Jordanie, Liban, Irak, Iran, Qatar, Chine, Taïwan, Corée du Sud, Corée du Nord, Inde, Pakistan, Bangladesh, Indonésie, Malaisie, Singapour, Philippines, Vietnam et Nouvelle-Zélande',
    'Chacun avec ses propres prénoms et noms de famille, son économie, sa fiscalité, sa sévérité judiciaire et ses visas',
    'Tu peux maintenant naître n\'importe où dans le monde, et émigrer vers (presque) n\'importe quel pays, à la bonne époque'] },
  { v: '4.4', name: 'Des proches qui ont une vie', date: '24 octobre 2026', items: () => [
    'Chaque proche a maintenant une vraie activité qui évolue dans le temps : études (maternelle, collège, lycée, précepteur selon l\'époque…), métier, ou retraite, visible dans sa fiche et dans la liste',
    'Et une vie amoureuse qui bouge toute seule au fil des ans : célibataire, en couple, marié·e, divorcé·e ou veuf·ve',
    'Nouveau bouton « Passer du temps avec tout le monde » pour prendre des nouvelles de tous tes proches disponibles d\'un coup, sans avoir à cliquer sur chacun'] },
  { v: '4.3', name: 'La famille à fond', date: '24 octobre 2026', items: () => [
    'Famille élargie : vers 4-10 ans, tu découvres tes grands-parents, tontons, tatas et cousins, générés avec un vrai lien de parenté (côté paternel ou maternel)',
    'Belle-famille : te marier ou te pacser te fait désormais rencontrer tes beaux-parents',
    'Nouvel écran « Arbre généalogique », accessible depuis l\'onglet Proches, qui classe toute la tribu par branche',
    'Nouvelle action « Organiser une réunion de famille » qui rassemble tout le monde autour d\'une table — ça peut très bien se passer, ou très mal',
    'Plein de nouvelles interactions selon le lien : conseils (et petits cadeaux) des grands-parents, coups de pouce des oncles et tantes, sorties avec les cousins, rivalité ou nostalgie avec la fratrie, tensions de fêtes avec la belle-famille',
    'Les enfants ont maintenant des interactions qui évoluent avec leur âge : border le soir, aider aux devoirs, la discussion gênante à l\'adolescence, les conseils de vie une fois adultes'] },
  { v: '4.2.1', name: 'Correctif', date: '24 octobre 2026', items: () => [
    'Corrige un bug introduit avec les guerres interactives : le menu « Se présenter à une élection » (et les nominations) affichait « true » au lieu d\'expliquer tes chances, à cause d\'un conflit de nom entre deux fonctions internes'] },
  { v: '4.2', name: 'Déclarer la guerre pour de vrai', date: '24 octobre 2026', items: () => [
    'Quand tu gouvernes (roi, chef de clan, dictateur…) et que tu déclares la guerre, c\'est désormais contre de vraies nations de ton époque, tirées de la carte du monde : le Saint-Empire, l\'Angleterre, l\'Empire ottoman, la Confédération germanique, le Royaume du Siam…',
    'Fini le simple résultat tiré au sort en fin d\'année : « Prendre la tête de tes troupes » t\'envoie pour de vrai sur le front, au grade de chef suprême des armées, avec de vraies escarmouches dès le mois suivant, dans le même moteur de guerre que les conflits historiques',
    'Tant que tu es toi-même au combat, la guerre dure pour de bon (plusieurs années, pas un coup de dé) : blessures, gloire, médailles, captivité possible, comme n\'importe quel soldat',
    'Si tu préfères gouverner à distance, le dénouement (victoire, défaite, paix) reste décidé par tes statistiques de règne, mais seulement après au moins une année complète de conflit'] },
  { v: '4.1', name: 'La carte du monde', date: '24 octobre 2026', items: () => [
    'Nouvel écran « Carte du monde » (depuis ton profil ou les réglages) : une carte schématique de 26 territoires, de la Gaule celtique au monde actuel',
    'Vingt et une grandes périodes bien documentées, et les frontières bougent vraiment : conquête romaine, royaume franc, guerre de Cent Ans (possessions anglaises en Aquitaine), apogée napoléonien, unification allemande de 1871 (et l\'Alsace-Moselle qui change de main quatre fois), empires coloniaux, Occupation, décolonisation, chute du mur… et une anticipation de la guerre des Drones',
    'Touche une période dans la liste pour voir la carte à cette date, touche un territoire pour savoir qui le contrôle et comment on l\'appelait alors',
    'Les conflits mondiaux en cours s\'affichent sous la carte, tous pays confondus, pas seulement les tiens'] },
  { v: '4.0', name: 'Des guerres enfin interactives', date: '24 octobre 2026', items: () => [
    'Fini le décor : les guerres se jouent maintenant à hauteur d\'homme, dans une soixantaine de conflits de la guerre des Gaules à la guerre orbitale de 2150',
    'Mobilisation, conscription et engagement volontaire ou dans la Légion, selon ton époque et ton pays ; tu peux aussi te défiler, payer un remplaçant, déserter ou fuir',
    'Grades et armes (infanterie, artillerie, cavalerie, aviation, chars, marine, drones, mechas...), avec promotions au mérite',
    'Des dizaines de batailles historiques scriptées (Alésia, Azincourt, Austerlitz, Verdun, Camerone, Diên Biên Phu, Bir Hakeim, Daguet…) et des accrochages aléatoires entre elles',
    'Onze façons de te comporter au combat, de la charge héroïque à la reddition, chacune avec son risque et sa gloire propres',
    'Rebondissements dans la bataille : un camarade à terre, un ennemi blessé, un drapeau à sauver, un ordre de déserter, une tentation de piller',
    'Blessures, captivité, décorations (jusqu\'à la Légion d\'honneur), anoblissement sur le champ de bataille, as de l\'aviation, gueules cassées',
    'Conséquences qui durent : statut d\'ancien combattant, traumatismes et stress post-traumatique, et un front intérieur (rationnement, bombardements, occupation, sièges) pour les civils'] },
  { v: '3.10', name: 'Refaire sa vie', date: '24 octobre 2026', items: () => [
    'Sur l\'écran de mort : « Refaire cette vie » renvoie au tout début, même prénom, même famille, même ville, même année, pour refaire tous les choix autrement',
    'Les stats cachées, le physique et le milieu de départ sont conservés à l\'identique ; seul l\'aléa des événements change, pour une vraie seconde chance',
    'Fonctionne autant de fois que tu veux, vie après vie'] },
  { v: '3.9', name: 'La santé et les addictions', date: '19 octobre 2026', items: () => [
    'Touche la jauge Santé (ou « Dossier médical » dans Actions) : ton état, tes maladies, tes dépendances, tes antécédents familiaux et ton carnet de santé',
    'Nouvelle catégorie d\'actions « Excès », avec les vices de chaque époque : hydromel, cervoise, absinthe, gros rouge et shots ; tabac à priser, pipe, cigarettes et vapoteuse ; haschisch des poètes puis joints ; laudanum, fumeries d\'opium, morphine et héroïne ; vin Mariani et cocaïne ; champignons du chaman et LSD ; ecstasy ; télé, console et scroll infini ; café',
    'La dépendance s\'installe sans prévenir, selon ta volonté cachée, ton âge et ta famille. Une fois accro, tu consommes chaque année : ça coûte cher, ça abîme ta santé, ton travail et ton couple. Le bar, les fêtes, le casino, les paris et les jeux vidéo comptent aussi',
    'Pour arrêter : à la dure, pèlerinage, cure aux eaux, promesse de tempérance, maison de santé, Alcooliques anonymes, désintox, patchs, vapoteuse, substitution, interdiction de jeux, implant anti-envie… Chaque tentative ratée rend la suivante plus facile, et les rechutes guettent',
    'Maladies chroniques qui avancent par stades, d\'abord en silence : cancer, maladie cardiaque, diabète, cirrhose, bronchite chronique, Alzheimer, arthrose, dépression, sida. Le tabac et l\'alcool en font grimper le risque, un bilan de santé les repère plus tôt',
    'Les traitements suivent l\'époque : prières, saignées, opération à vif, chirurgie, rayons du radium, chimio, immunothérapie et nanorobots ; insuline dès 1922, pontage, stent, greffes, trithérapie dès 1996. Les soins sont remboursés là où la Sécurité sociale existe, hors de prix aux États-Unis',
    'Événements : tentations en soirée, interventions de la famille, ultimatums de couple, dérapages au travail, overdoses, scandales dans la presse, charlatans (corne de licorne, eau au radium, jus de céleri), Prohibition, interdiction de l\'absinthe, loi Évin, cigarette interdite dans les bars, confinement',
    'Nouveaux titres de fin de vie : Pilier de comptoir, Fumeur invétéré, Flambeur, Rock\'n\'roll, Repenti, Miraculé, Zombie des écrans'
  ] },
  { v: '3.8', name: 'Les carrières artistiques', date: '18 octobre 2026', items: () => [
    'Neuf disciplines dans Carrière, puis « Les arts » : peinture, sculpture, musique, théâtre, cinéma, littérature, danse, humour et photographie, chacune adaptée à son époque (parois des grottes, enluminures, jongleurs et troubadours, bouffons, plaques de verre, cinéma muet…)',
    'La musique se joue par genre, selon l\'époque : flûte en os, lyre, chansons de jongleur, chant courtois, madrigaux, opéra, symphonies, café-concert, chanson réaliste, jazz, yéyé, rock, punk, rap, électro, pop, et même pop holographique',
    'Crée des œuvres avec leurs titres (Nature morte aux crânes, Le Slow du facteur, Les zombies contre-attaquent…), selon ta technique, ton talent caché et ton inspiration. Elles font un four, un succès ou un chef-d\'œuvre, et la critique s\'en mêle',
    'Concerts du bar au Stade de France, expositions de la petite église au Centre Pompidou, castings, réalisation de films, tournées, mécènes, contrats de label, de studio ou d\'éditeur, et droits d\'auteur à partir de Beaumarchais (1777) et de la Sacem (1851)',
    'Les institutions : Prix de Rome et Villa Médicis, école de danse de l\'Opéra (du petit rat à l\'étoile, retraite à 42 ans), Comédie-Française (pensionnaire, sociétaire, doyen)',
    'De vrais prix : César, Palme d\'or, Oscar, Victoires de la musique, Grammy, disque d\'or, Goncourt, Renaudot, Nobel, Jeux floraux de Toulouse, Jeux capitolins, médaille du Salon, Biennale de Venise, Turner Prize, Molière, World Press Photo…',
    'Événements : critiques assassines, page blanche, muses, rivaux, plagiat, faux tableaux, vol au musée, tournées qui dérapent, Hollywood, Eurovision, et l\'Histoire (bataille d\'Hernani, Salon des refusés, Sacre du printemps, Occupation, Nouvelle Vague, Fête de la musique, téléchargement illégal, confinement, IA qui copie ton style)',
    'Après ta mort, tes œuvres continuent de rapporter à ta famille. Et si tu étais un génie incompris, elles sont redécouvertes. Nouveaux titres : Artiste culte et Génie incompris'
  ] },
  { v: '3.7', name: 'La popularité', date: '18 octobre 2026', items: () => [
    'Nouvelle jauge Popularité, à côté du bonheur, de la santé, de l\'intellect et du physique. Elle n\'apparaît que quand ton perso devient un peu connu (25 sur 100), avec un message pour fêter ça',
    'Elle dépend de ce que tu fais : sport, politique, couronne, titre de noblesse, métiers en vue (star de cinéma, influenceur, mannequin, astronaute, favori du roi…), entreprises, découvertes, honneurs, et même ta réputation dans le milieu. Touche la jauge pour savoir pourquoi on te connaît',
    'Elle monte vite quand tu brilles et redescend doucement quand tu arrêtes : on t\'oublie. Les légendes s\'effacent moins vite',
    'Être connu aide : embauche plus facile, entreprises plus rentables, élections plus faciles. Mais il y a des fans envahissants, des rumeurs, des invitations à briller (salon, journal, radio, télé, podcast selon l\'époque), des contrats publicitaires, des chansons sur toi et des bad buzz',
    'Les enfants de gens célèbres héritent d\'un peu de la popularité de leurs parents (« le fils de… »), et ta popularité finale s\'affiche sur ton bilan de vie'
  ] },
  { v: '3.6', name: 'Les entreprises, à toutes les époques', date: '18 octobre 2026', items: () => [
    'Fonde ta boîte, dans Carrière puis « Créer une entreprise » : plus de 70 affaires différentes selon l\'époque, de l\'atelier de taille de silex et de l\'entreprise de menhirs à la fonderie de bronze, la foulerie à l\'urine, l\'école de gladiateurs, la taverne, la banque lombarde, l\'imprimerie, la Compagnie des Indes, le café des philosophes, la filature, la compagnie minière, le cabaret, le studio de cinéma, le 3615, la start-up, la dark kitchen et le promoteur immobilier martien',
    'Chaque entreprise grandit sur cinq niveaux (de la taverne de village à l\'empire hôtelier), avec chiffre d\'affaires, bénéfices, trésorerie, dettes, réputation, qualité et moral des équipes. Dividendes, primes, emprunts, associés, levées de fonds et introduction en Bourse',
    'Une action spéciale par métier : organiser des jeux de gladiateurs, prêter au roi (qui ne rembourse pas toujours), imprimer un pamphlet interdit, armer une flotte pour les Indes, dresser des menhirs, lancer un jeton crypto, produire un film…',
    'La vie d\'un patron : concurrents, grèves, incendies, contrôles du fisc, employés qui piochent dans la caisse, perles rares débauchées, scandales, commandes du siècle, offres de rachat, OPA hostiles, et combines (frauder le fisc, espionner un concurrent)',
    'L\'Histoire s\'en mêle : peste noire, système de Law, Révolution, assignats, abolition des corporations, Blocus continental, crise de 1929, Front populaire, Occupation et Libération, création de la SNCF, nationalisations de 1982, choc pétrolier, bulle internet, subprimes, confinement. Et les métiers disparaissent : gladiateurs en 404, absinthe en 1915, Minitel en 2012… à toi de te reconvertir',
    'Faillite selon l\'époque : prison pour dettes avant 1867, saisie de tes biens, ou fuite à l\'étranger. Les entreprises se transmettent à l\'enfant avec qui tu continues : fais durer la maison familiale sur plusieurs générations. Nouveaux titres à ta mort : Magnat et Failli',
    'Les fonds de commerce à racheter restent dans Biens, pour ceux qui préfèrent toucher sans gérer'
  ] },
  { v: '3.5', name: 'Métiers insolites et voyages dans le temps', date: '18 octobre 2026', items: () => [
    'Une trentaine de métiers insolites, rangés par époque dans « Métiers insolites » : goûteur de champignons du clan, pleureuse professionnelle, goûteur de l\'empereur, alchimiste, marchand de reliques, avocat des animaux, cartographe, marchand de cornes de licorne, porte-coton du roi, aéronaute, déterreur de cadavres, chasseur de rats, médium, homme-canon, archéologue, enquêteur OVNI, testeur de toboggans, goûteur de croquettes, chasseur de tornades, mineur d\'astéroïdes, soigneur de mammouths…',
    'Chaque métier insolite a ses missions, ses risques (poison, bûcher, naufrage, filet raté) et ses découvertes : le Graal (une écuelle à soupe), les rats d\'Autun, la tombe de Toutânkhamon, Roswell, les dents de Waterloo… Plus de 150 trouvailles à réunir dans le carnet de découvertes, qui suit ta famille de génération en génération',
    'Inventeur à toutes les époques : bricole de petites inventions (la roue, les lunettes, le parapluie pliant, le post-it…) et surtout ta grande invention. L\'écriture, l\'imprimerie, la guillotine, l\'ampoule, le smartphone : révèle-la, et le monde bascule d\'un coup dans l\'époque suivante, en histoire alternative',
    'Voyage dans le temps : trois fragments du Chronoscope se cachent dans les trouvailles, l\'Agence de régulation temporelle (an 2187) recrute les meilleurs découvreurs, et le savant fou du futur peut inventer la machine. Pars seul ou en famille dans l\'époque de ton choix, avec Activités, puis Voyages',
    'Agent temporel : missions à Lascaux, Alésia, Marignan, Versailles, la Bastille, le Titanic ou la Lune pour réparer les bêtises des touristes du temps. Attention aux paradoxes : ton prénom peut changer, et tu peux rester coincé dans le passé',
    'Nouveaux titres à ta mort : Voyageur temporel et Génie'
  ] },
  { v: '3.4', name: 'Politique v2 et anoblissement', date: '18 octobre 2026', items: () => [
    'Sang bleu : à la création, coche « Naître dans la noblesse ». Une famille très riche du Moyen Âge ou de l\'Ancien Régime est d\'ailleurs presque toujours noble : particule, blason, devise, et le titre pour l\'aîné (les filles n\'héritent pas en France)',
    'Devenir noble : charge de secrétaire du roi (la « savonnette à vilain »), lettres d\'anoblissement, adoubement, seigneurie achetée, mariage avec une famille titrée ruinée, titre pontifical, et même un faux marquisat acheté dans une officine (gare au généalogiste)',
    'Noblesse de cloche, de robe, militaire (édit de 1750), noblesse d\'Empire avec majorat, pairie de la Restauration, Sir et pairs britanniques, barons belges, marquis espagnols, kazoku japonais, ordres équestre et sénatorial à Rome',
    'Monter en grade : faire ériger ta terre en baronnie, vicomté, comté, marquisat, ou solliciter un titre au XIXe siècle. Présentation à la cour de Versailles (preuves de noblesse exigées), grand train, duels interdits par Richelieu, dérogeance si tu travailles de tes mains',
    'La noblesse suit l\'Histoire : nuit du 4 août, abolition de 1790, émigration à Coblence ou à Londres, retour sous Bonaparte, Charte de 1814, abolitions de 1848, Weimar, la république portugaise, la Seconde République espagnole et Franco, la fin du kazoku en 1947',
    'Honneurs : Légion d\'honneur (de chevalier à grand-croix), ordres britanniques (MBE, OBE, CBE), fauteuil à l\'Académie française. Les titres se transmettent à l\'aîné quand tu continues avec un enfant',
    'Élections détaillées : adversaires nommés avec leur parti, premier et second tour, listes à la proportionnelle avec sièges, voix des grands électeurs, taux de participation',
    'Parrainages des maires pour la présidentielle, primaires des grands partis, portefeuilles ministériels selon l\'époque (Intérieur, Finances, Garde des Sceaux…), cumul des mandats jusqu\'à la loi de 2017',
    'Au Parlement : propose « ta » loi, fais des discours, questions au gouvernement, vote contre ton camp (gare à l\'exclusion), obstruction, commission d\'enquête. Dans ton parti : postes internes, motions de congrès, ou fonde ton propre parti',
    'Les grands votes de l\'Histoire : Serment du Jeu de paume, mort du roi, Cent-Jours, Dreyfus, séparation de l\'Église et de l\'État, pleins pouvoirs à Pétain, loi Veil, abolition de la peine de mort, Maastricht, mariage pour tous… et leurs conséquences (exil des régicides, inéligibilité en 1945)',
    'Sondages et cote de popularité, scandales et affaires de mandat (le coq qui chante trop tôt, l\'entartage, l\'œuf, les rond-points), reconversion après la politique (pantouflage, conférences, ambassade) et vote citoyen aux élections',
    'Corrections : la corvée épargne les nobles, et les phrases de naissance s\'accordent enfin au masculin ou au féminin'
  ] },
  { v: '3.3.1', name: 'Les études réparées, à toutes les époques', date: '18 octobre 2026', items: () => [
    'Avant 1882, l\'université, la faculté de médecine et l\'apprentissage ne se terminaient jamais : les années d\'études avancent maintenant normalement, et on en sort avec son diplôme',
    'Les élèves de la petite école ou du précepteur ne restent plus bloqués à vie : en 1882, ils passent à l\'école de Jules Ferry ou au lycée',
    'Un élève en prison, à l\'armée ou arrivé en cours d\'année ne reste plus coincé dans sa classe : le brevet, le certificat d\'études et le bac ont lieu dès qu\'il a l\'âge',
    'Les enfants qui arrivent en France après 6 ans ou qui ont l\'âge quand l\'école devient obligatoire sont inscrits dans la bonne classe',
    'Les filles de bonne famille d\'avant 1882 vont au couvent des Ursulines au lieu du collège des jésuites, l\'université leur est fermée jusqu\'en 1861 (médecine 1868, écoles de commerce 1916), et les lycées de jeunes filles arrivent avec la loi Camille Sée',
    'Les diplômes portent le nom de leur époque : apprentissage achevé avant le CAP, maîtrise avant le master, BEPC avant le brevet'
  ] },
  { v: '3.3', name: 'Le pouvoir : couronnes, élections et coups d\'État', date: '18 octobre 2026', items: () => [
    'Mode royal : à la création, coche « Sang royal » pour naître dans la famille régnante de ton époque, de la préhistoire (enfant du chef de clan) au futur, en passant par les Mérovingiens, les Capétiens, les Valois, les Bourbons, les Bonaparte et les Orléans',
    'Histoire alternative : dès ta naissance, les grands événements politiques réels de ton pays disparaissent. Tes parents sont les vrais souverains de l\'année, puis c\'est ta lignée qui règne, avec ses propres numéros (Louis XIX, Philippe VII…)',
    'Des dynasties dans 13 pays : France, Royaume-Uni, Espagne, Portugal, Belgique, Allemagne, Japon, Thaïlande, Maroc, Brésil, Sénégal, Émirats, et même la Suisse (chefs helvètes, avant l\'invention des banques). Les souverains encore en vie ne sont jamais utilisés : leurs années sont fermées jusqu\'en 2040',
    'Succession selon la loi de l\'époque (loi salique, préférence masculine ou primogéniture absolue), régence pour les enfants rois, titres d\'époque (Dauphin, prince de Galles, prince des Asturies, Kronprinz…), choix du nom de règne au couronnement',
    'Gouverner son royaume : impôts, fêtes, grands travaux, guerres, répression, constitution, grandes réformes de chaque époque (servage, esclavage, suffrage, Sécu, peine de mort…). Peuple, élites, finances et stabilité à surveiller',
    'Révolutions, attentats, banqueroutes, mariages diplomatiques, complots de palais, exil, prétendants et restaurations',
    'Carrière politique à toutes les époques : conseil des anciens, vergobret gaulois, édile et duumvir romains, échevins, États généraux, Convention, préfets, députés, sénateurs, ministres, présidents… et une centaine de vrais partis politiques : en France de 1789 à aujourd\'hui, et dans 15 autres pays',
    'Vraies dates d\'élections, vrais âges minimums, droit de vote et d\'éligibilité des femmes selon l\'époque, limite de deux mandats présidentiels depuis 2008, campagnes, débats télévisés, achats de voix et scandales',
    'Coups d\'État : deviens Premier consul, empereur ou roi, et fonde ta propre dynastie. Ou rate ton coup et finis devant un peloton',
    'Nouvelle catégorie d\'actions « Pouvoir », couronne sur ton avatar quand tu règnes, écharpe tricolore pour les maires et les présidents'
  ] },
  { v: '3.2', name: 'Toute la France, village par village', date: '18 octobre 2026', items: () => [
    `${FR_DEPS.reduce((t, d) => t + frList(d.c).length, 0).toLocaleString('fr-FR')} lieux : toutes les communes de France (métropole et outre-mer) et les anciennes communes fusionnées, d'après le découpage officiel de l'INSEE`,
    'Classées par région, puis par département : 13 régions de métropole, 5 régions d\'outre-mer et les collectivités du Pacifique et de l\'Atlantique',
    'À la naissance, choisis ta région, ton département et ta ville ou ton village grâce à la recherche, ou laisse le hasard faire (pondéré par la population, avec plus de villageois aux époques rurales)',
    'Nouvelle action « Déménager » : parcours régions, départements et communes, ou cherche un nom. Changer de département te fait perdre ton travail',
    'Le découpage suit l\'époque : royaumes francs (Neustrie, Austrasie…), provinces d\'Ancien Régime, départements avec leurs anciens noms (Seine-Inférieure, Basses-Pyrénées, Seine-et-Oise…), 22 anciennes régions de 1960 à 2015, puis les régions actuelles',
    'Les rattachements sont datés : Savoie et Nice en 1860, Corse en 1768, Alsace en 1648, Roussillon en 1659, Comtat Venaissin en 1791, Alsace-Moselle allemande de 1871 à 1918 ; outre-mer accessible après l\'abolition de l\'esclavage',
    'Noms d\'époque : Cette avant Sète, Boulogne-sur-Seine avant Boulogne-Billancourt, communes nouvelles seulement depuis 2016 et anciennes communes avant leur fusion'
  ] },
  { v: '3.1', name: 'Un sport pour chaque époque', date: '17 octobre 2026', items: () => [
    `${Object.keys(SP).length} sports en tout, dont ${Object.values(SP).filter(D => D.kind === 'folk').length + 1} nouveaux, de la préhistoire au futur`,
    'Préhistoire : lancer au propulseur, lutte du clan, course de la grande traque et balle-crâne (inventée) ; défier le chef, abattre un mammouth',
    'Antiquité : Jeux Héraia pour les jeunes filles d\'Olympie, harpastum des légionnaires, jeux celtes de Lugnasad',
    'Moyen Âge et Renaissance : soule (et ses interdictions royales), jeu de paume, tir du papegai avec roi et empereur de l\'arc, gouren et son bélier, escrime et duels mortels, pelote basque',
    'Grand Siècle et XIXe : courses hippiques, joutes nautiques de Sète, pédestrianisme et défi des mille milles, savate, lutte de foire, course de chaises à porteurs (inventée)',
    'XXe siècle : courses aériennes et grandes traversées, pétanque (et Fanny), ski alpin, catch, surf, et l\'esport avec ses vraies ligues (LFL, LEC, LCK, Worlds)',
    'Sports régionaux selon ton pays : sumo au Japon (jusqu\'à yokozuna), muay thaï en Thaïlande, lutte sénégalaise, capoeira au Brésil, rodéo en Amérique et en Australie',
    'Futur inventé : combat de mechas, Formule Aéro en voitures volantes, zéro-G ball en apesanteur, athlétisme augmenté par implants',
    'Chaque sport a ses rangs, son grand rendez-vous annuel, son titre de légende, ses blessures, ses protecteurs ou employeurs (que tu peux accepter ou refuser) et ses événements à choix',
    'Le menu des sports est rangé par famille, et le don sportif du mode Dieu ne propose que les sports accessibles à ton époque, ton pays et ton sexe'
  ] },
  { v: '3.0', name: 'Le grand voyage dans le temps', date: '17 octobre 2026', items: () => [
    'Une échelle du temps qui commence à la préhistoire : naître en 18 000 av. J.-C., chez les Gaulois, sous Louis XIV, pendant la Belle Époque, en 1968 ou en 2060',
    `${ERAS.length} époques avec leur monnaie (coquillages, sesterces, deniers, livres, francs, euros, crédits), leur calendrier (y compris le républicain), leurs prénoms, leurs villes, leur école et leur espérance de vie`,
    `${HISTORY.filter(h => h.t || h.q).length} moments d'Histoire vécus en direct : peste noire, prise de la Bastille, Terreur, Commune, choléra, grippe espagnole, krach de 1929, Mai 68, Coupe du monde 98, Covid…`,
    'Guerres et conscription : milice du roi, tirage au sort et remplaçants, service militaire, mobilisation de 1914, captivité de 1940, STO, Résistance, Algérie',
    `${JOBS.length} métiers selon l'époque, de chasseur de mammouths à pilote de navette lunaire, avec apprentissage, métiers interdits aux femmes jusqu'à leur ouverture, et retraite d'époque`,
    'Carrières sportives refaites avec les vrais noms : football, basket, rugby, handball, boxe, MMA, tennis, cyclisme, athlétisme, Formule 1, mais aussi gladiateurs, auriges et joutes',
    'Tu choisis de signer ou non : centre de formation, premier contrat pro, mercato avec négociation, draft NBA, promoteurs, UFC, équipementiers, baquets de F1',
    `Biens : ${ASSETS.length} biens d'époque (grotte, villa romaine, château fort, hôtel particulier, 2CV, jet, dôme martien…), location, travaux, assurance, entreprises, placements et krachs historiques`,
    'Crime enrichi : expérience par délit, receleurs, et gros coups à préparer (repérage, équipe, exécution)',
    'Trafic réaliste selon l\'époque : contrebande de tabac, absinthe, marché noir, puis guetteur, vendeur, gérant de point, semi-grossiste, importateur, avec saisies, dettes, balances et règlements de comptes',
    'Mode Dieu à la naissance : règle les stats visibles et cachées (discipline, chance, génétique, fertilité, charme, volonté), l\'athlétisme, le don sportif, la richesse et la fratrie',
    'Tenues d\'époque sur les portraits : peaux de bête, toges, armures, jabots, robes à col montant, uniformes bleu horizon…',
    'Touche la date pour ouvrir la frise des époques et revoir ta vie dans l\'Histoire'] },
  { v: '2.1', name: 'Sauvegardes', date: '14 octobre 2026', items: () => [
    `${SLOTS} emplacements de sauvegarde pour mener plusieurs vies en parallèle`,
    'Tes parties sont sauvegardées dans ton compte Claude : tu les retrouves en rouvrant le jeu, même sur un autre appareil',
    'Sauvegarde automatique après chaque action, plus un bouton « Sauvegarder maintenant » dans les réglages',
    'Écran d\'accueil avec « Continuer », portrait et résumé de chaque vie',
    'Dupliquer une vie vers un autre emplacement, ou la supprimer'] },
  { v: '2.0', name: 'La grosse maj', date: '14 octobre 2026', items: () => [
    'Portraits illustrés pour tout le monde : ils vieillissent, changent d\'humeur avec ton bonheur et de tenue selon ton métier',
    'Créateur de personnage, temps au mois ou à l\'année, jobs étudiants, prison refaite, émigration réaliste',
    'Carrières de sport, de gang et de business illégal', 'Nouvelles activités, grossesse de 9 mois, adoption, week-ends en amoureux'] },
  { v: '1.0', name: 'Le proto', date: '13 octobre 2026', items: () => [
    'Une vie complète de la naissance à la mort, année par année', 'Quatre jauges, argent, école jusqu\'au bac puis études supérieures',
    'Une quarantaine d\'événements trash, crimes et prison', 'Écran de fin avec titre et épitaphe, héritage et continuation avec un enfant'] }
];
function viewPatch() {
  return { title: 'Notes de mise à jour', secs: [{ html: PATCHES.map(P => `<div class="patch"><div class="meta"><span class="pill${P.v === VERSION ? ' hot' : ''}">v${P.v}</span><span class="pill">${P.date}</span></div><h4>${esc(P.name)}</h4><ul>${P.items().map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('') }] };
}
const VIEWS = { career: viewCareer, assets: viewAssets, rels: viewRels, acts: viewActs };

/* ---------- Écran de départ : frise des époques, créateur, mode Dieu ---------- */
let draft = null;
const yearStep = E => E.id === 'prehist' ? 100 : 1;
function draftNames(d) { const N = namesFor(d.country, d.year); d.first = pick(d.gender === 'F' ? N.f : N.m); d.last = femLast(N, pick(N.l)); }
function randomDraft(old) {
  const E = (old && ERAS.find(e => e.id === old.eraId)) || ERAS.find(e => e.id === 'num');
  const year = old ? old.year : E.def, g = pick(['M', 'F']);
  let cc = old ? old.country : 'FR'; if (!reachable(cc, year)) cc = 'FR';
  const d = { gender: g, country: cc, city: '', look: genLook(g), eraId: E.id, year, god: old ? old.god : false,
    st: { happy: 75, health: 90, smarts: 50, looks: 50 }, hid: { disc: 50, luck: 50, genes: 55, fert: 60, charm: 50, will: 50 }, ath: 50, gift: 'rnd', wealth: -1, sibs: -1 };
  if (old && old.god) Object.assign(d, { st: Object.assign({}, old.st), hid: Object.assign({}, old.hid), ath: old.ath, gift: old.gift, wealth: old.wealth, sibs: old.sibs });
  draftNames(d); return d;
}
let START_SLOT = 0;
const godSlider = (k, n, v, grp) => `<div class="gs"><label for="gs_${k}"><span>${n}</span><b class="num" id="gv_${k}">${v}</b></label><input type="range" min="0" max="100" value="${v}" id="gs_${k}" data-g="${grp}" data-k="${k}"></div>`;
function showStart(slot) {
  closeSheet(); closeModal(); UI.screen = 'start';
  if (slot != null) START_SLOT = slot;
  draft = draft || randomDraft();
  const paint = () => {
    const prevScreen = $('screenHost').querySelector('.screen'), scrollKeep = prevScreen ? prevScreen.scrollTop : 0;
    const d = draft; UNI_VIEW = d.uni || ''; const UW = !!UNI_ERAS[d.uni || '']; const UE = uniEras(d), E = UE.find(e => e.id === d.eraId) || UE[0], pl = placeInfo(d.country, d.year);
    const prev = { gender: d.gender, first: d.first || 'X', last: d.last, age: 27, look: d.look };
    const ccs = Object.keys(COUNTRIES).filter(cc => reachable(cc, d.year));
    const frMode = d.country === 'FR' && FR_ON(d.year);
    const ccOpts = ccs.map(cc => { const P = placeInfo(cc, d.year); return `<option value="${cc}"${cc === d.country ? ' selected' : ''}>${P.f} ${esc(P.n)}</option>`; }).join('');
    const spOpen = Object.keys(SP).filter(id => spAllowed(id, d.year, d.gender, d.country)).sort((x, z) => SP[x].n.localeCompare(SP[z].n, 'fr'));
    if (d.gift && d.gift !== 'rnd' && !spOpen.includes(d.gift)) d.gift = 'rnd';
    const bucket = eraBucket(d.year), W = WEALTH_ERA[bucket];
    const god = d.god ? `<div class="godbox">
        <div class="sec" style="margin-top:0">Stats visibles</div>${VIS_LBL.map(([k, n]) => godSlider(k, n, d.st[k], 'st')).join('')}
        <div class="sec">Stats cachées</div><p class="fine" style="margin:-2px 0 8px">Invisibles en jeu, elles pèsent sur toute ta vie : notes, promotions, accidents, maladies, bébés, séduction, addictions.</p>
        ${HID_LBL.map(([k, n]) => godSlider(k, n, d.hid[k], 'hid')).join('')}${godSlider('ath', 'Athlétisme', d.ath, 'ath')}
        <div class="field"><label for="fGift">Don sportif</label><select id="fGift"><option value="rnd"${d.gift === 'rnd' ? ' selected' : ''}>Au hasard</option><option value=""${d.gift === '' ? ' selected' : ''}>Aucun</option>${spOpen.map(id => `<option value="${id}"${d.gift === id ? ' selected' : ''}>${esc(SP[id].n)}${SP[id].fake ? ' (inventé)' : ''}</option>`).join('')}</select></div>
        <div class="field"><span class="lb">Famille</span><div class="chips wrap"><button class="chip-btn" data-w="-1" aria-pressed="${d.wealth === -1}">Au hasard</button>${W.map((w, i) => `<button class="chip-btn" data-w="${i}" aria-pressed="${d.wealth === i}">${['Pauvre', 'Modeste', 'Aisée', 'Très riche'][i]}</button>`).join('')}</div>${d.wealth >= 0 ? `<p class="fine" style="margin-top:6px">${esc(capF(W[d.wealth]))}.</p>` : ''}</div>
        <div class="field"><span class="lb">Frères et sœurs</span><div class="chips wrap"><button class="chip-btn" data-sb="-1" aria-pressed="${d.sibs === -1}">Au hasard</button>${[0, 1, 2, 3, 4, 6].map(n => `<button class="chip-btn" data-sb="${n}" aria-pressed="${d.sibs === n}">${n}</button>`).join('')}</div></div>
      </div>` : '';
    $('screenHost').innerHTML = `<div class="screen"><div class="in">
      <button class="backlink" id="toSlots">‹ Mes sauvegardes</button>
      <h1 class="logo">GALÈRE</h1><p class="tagline">Nouvelle vie dans l'emplacement ${START_SLOT + 1}.</p>
      ${uniCardHtml(d)}<div class="idcard"><div class="head"><span>Ton époque</span><span>${esc(yearLabel(d.year, 0))}</span></div>
        <div class="eras" id="eras">${UE.map(e => `<button class="erachip" data-era="${e.id}" style="--c:${e.col}" aria-pressed="${e.id === d.eraId}">${ic(e.ic)}<span>${esc(e.n)}</span></button>`).join('')}</div>
        <p class="fine erablurb">${esc(E.blurb)}</p>
        <div class="gs"><label for="fYear"><span>Année de naissance</span><b class="num" id="yLbl">${esc(yearLabel(d.year, 0))}</b></label><input type="range" id="fYear" min="${UW ? UE[0].from : E.from}" max="${Math.min(UW ? UE[UE.length - 1].to : E.to, 2300)}" step="${yearStep(E)}" value="${d.year}">${UW ? `<div class="fine" style="display:flex;justify-content:space-between;gap:8px;margin-top:2px;font-size:11px;white-space:nowrap"><span>${esc(yearLabel(UE[0].from, 0))}</span><span>${esc(yearLabel(Math.min(UE[UE.length - 1].to, 2300), 0))}</span></div>` : ''}</div>
      </div>
      <div class="idcard"><div class="head"><span>Acte de naissance</span><span>N° ${hashStr(d.first + d.last) % 9000 + 1000}</span></div>
        <div class="creator"><span class="pf" id="prev">${avatar(prev, { mood: 78, year: d.uni === 'space' ? 2120 : d.year })}</span><div class="cap"><b id="capName">${esc(d.first)} ${esc(d.last)}</b>Toi dans 27 ans, si tout va bien. Spoiler : non.</div></div>
        <div class="row2"><div class="field"><label for="fFirst">Prénom</label><input id="fFirst" value="${esc(d.first)}" maxlength="18" autocomplete="off"></div>
        <div class="field"><label for="fLast">Nom</label><input id="fLast" value="${esc(d.last)}" maxlength="24" autocomplete="off"></div></div>
        <div class="field"><span class="lb">Sexe</span><div class="seg wide"><button id="gM" aria-pressed="${d.gender === 'M'}">Garçon</button><button id="gF" aria-pressed="${d.gender === 'F'}">Fille</button></div></div>
        <div class="field"><span class="lb">Peau</span><div class="swatches">${SKINS.map(([c], i) => `<button class="sw" data-skin="${i}" style="background:${c}" aria-label="Teinte ${i + 1}" aria-pressed="${d.look.skin === i}"></button>`).join('')}</div></div>
        <div class="field"><span class="lb">Coiffure</span><div class="chips wrap">${Object.entries(HAIR_STYLES).filter(([k]) => k !== 'bald').map(([k, n]) => `<button class="chip-btn" data-style="${k}" aria-pressed="${d.look.style === k}">${n}</button>`).join('')}</div></div>
        <div class="field"><span class="lb">Couleur des cheveux</span><div class="swatches">${HAIR_COLORS.map(([c, n], i) => `<button class="sw" data-hc="${i}" style="background:${c}" aria-label="${n}" aria-pressed="${d.look.hc === i}"></button>`).join('')}</div></div>
        ${frMode ? `<div class="field"><label for="fCountry">Terre natale</label><select id="fCountry">${ccOpts}</select></div>${creatorPlaceHtml(d)}` : `<div class="row2"><div class="field"><label for="fCountry">Terre natale</label><select id="fCountry">${ccOpts}</select></div>
        <div class="field"><label for="fCity">Lieu</label><select id="fCity"><option value="">Au hasard</option>${pl.cities.map(c => `<option${c === d.city ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></div></div>`}
        <button class="cta ghost" id="reroll">Tout relancer au hasard</button></div>
      ${creatorRoyalHtml(d)}${creatorNobleHtml(d)}
      <div class="idcard"><div class="head"><span>Mode Dieu</span><span>${d.god ? 'Activé' : 'Désactivé'}</span></div>
        <button class="godtoggle" id="godT" aria-pressed="${d.god}"><span class="ibub" style="--c:#f6c343">${ic('crown')}</span><span class="tx"><b>${d.god ? 'Tu joues à Dieu' : 'Jouer à Dieu'}</b><small>${d.god ? 'Règle tout avant la naissance. Touche pour revenir au hasard.' : 'Choisis toi-même les stats visibles et cachées, le don, la famille.'}</small></span><span class="sw2"><i></i></span></button>
        ${god}</div>
      <button class="cta" id="born">${d.noble && !d.royal ? 'Naître avec une particule, en ' + esc(yearLabel(d.year, 0)) : d.royal ? (d.year < -3000 ? 'Naître fils du chef'.replace('fils', d.gender === 'F' ? 'fille' : 'fils') : 'Naître dans la pourpre, en ' + esc(yearLabel(d.year, 0))) : `Naître ${d.year < -3000 ? 'dans une grotte' : 'en ' + esc(yearLabel(d.year, 0))}`}</button>
      <p class="fine">${d.god ? 'Mode Dieu : tes réglages remplacent le hasard. Le reste de la vie, lui, reste imprévisible.' : 'Tes parents, ton cerveau et ta tête sont tirés au hasard. Comme dans la vraie vie.'}</p></div></div>`;
    const keep = () => { d.first = $('fFirst').value; d.last = $('fLast').value; };
    $('fFirst').oninput = $('fLast').oninput = () => { keep(); $('capName').textContent = `${d.first} ${d.last}`; };
    $('gM').onclick = () => { keep(); if (d.gender !== 'M') { d.gender = 'M'; d.look.beard = pick([0, 0, 1, 2]); draftNames(d); } paint(); };
    $('gF').onclick = () => { keep(); if (d.gender !== 'F') { d.gender = 'F'; d.look.beard = 0; draftNames(d); } paint(); };
    const H = $('screenHost');
    H.querySelectorAll('[data-skin]').forEach(b => b.onclick = () => { keep(); d.look.skin = +b.dataset.skin; paint(); });
    H.querySelectorAll('[data-style]').forEach(b => b.onclick = () => { keep(); d.look.style = b.dataset.style; paint(); });
    H.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { keep(); d.look.hc = +b.dataset.hc; paint(); });
    H.querySelectorAll('[data-era]').forEach(b => b.onclick = () => { const e = UE.find(x => x.id === b.dataset.era); d.eraId = e.id; d.year = e.def; if (!reachable(d.country, d.year)) d.country = 'FR'; d.city = ''; if (!UNI_ERAS[d.uni || '']) draftNames(d); paint(); const el = $('eras').querySelector('[aria-pressed="true"]'); if (el) el.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    const yr = $('fYear');
    yr.oninput = () => { $('yLbl').textContent = yearLabel(+yr.value, 0); if (UNI_ERAS[d.uni || '']) { const v = +yr.value, e = uniEras(d).find(x => v >= x.from && v <= x.to); if (e) $('eras').querySelectorAll('[data-era]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.era === e.id))); } };
    yr.onchange = () => { keep(); const old = namesFor(d.country, d.year); d.year = +yr.value; if (d.year === 0) d.year = 1; if (UNI_ERAS[d.uni || '']) { const e = uniEras(d).find(x => d.year >= x.from && d.year <= x.to); if (e) d.eraId = e.id; d.city = ''; paint(); return; } if (!reachable(d.country, d.year)) d.country = 'FR'; if (namesFor(d.country, d.year) !== old) draftNames(d); d.city = ''; paint(); };
    $('fCountry').onchange = e => { keep(); d.country = e.target.value; d.city = ''; d.reg = ''; d.dep = ''; draftNames(d); paint(); };
    if ($('fCity')) $('fCity').onchange = e => { d.city = e.target.value; };
    if (frMode) wireCreatorPlace(d, paint, keep);
    $('reroll').onclick = () => { draft = randomDraft(d); paint(); };
    $('toSlots').onclick = () => showSlots();
    $('godT').onclick = () => { keep(); d.god = !d.god; paint(); };
    wireCreatorRoyal(d, paint, keep);
    H.querySelectorAll('input[type=range][data-g]').forEach(r => { r.oninput = () => { const k = r.dataset.k, g = r.dataset.g, v = +r.value; if (g === 'ath') d.ath = v; else d[g][k] = v; $('gv_' + k).textContent = v; }; });
    if ($('fGift')) $('fGift').onchange = e => { d.gift = e.target.value; };
    H.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { keep(); d.wealth = +b.dataset.w; paint(); });
    H.querySelectorAll('[data-sb]').forEach(b => b.onclick = () => { keep(); d.sibs = +b.dataset.sb; paint(); });
    $('born').onclick = () => {
      keep(); const t = s => s.trim().replace(/\s+/g, ' ');
      const cfg = { step: (S && S.cfg && S.cfg.step) || 'year' };
      Saves.cur = START_SLOT;
      const o = { gender: d.gender, first: t(d.first) || null, last: t(d.last) || null, country: d.country, city: d.city || null, dep: d.country === 'FR' ? d.dep || null : null, reg: d.country === 'FR' ? d.reg || null : null, look: Object.assign({}, d.look), cfg, year: d.year, royal: !!d.royal, noble: !!d.noble && !d.royal };
      if (d.god) Object.assign(o, { god: true, st: Object.assign({}, d.st), hid: Object.assign({}, d.hid), ath: d.ath, gift: d.gift === 'rnd' ? undefined : (d.gift || null), wealth: d.wealth >= 0 ? d.wealth : undefined, sibs: d.sibs >= 0 ? d.sibs : undefined });
      newLife(o);
      draft = null; save(); Saves.flushNow(); UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); flow();
    };
    const ns = $('screenHost').querySelector('.screen'); if (ns && scrollKeep) ns.scrollTop = scrollKeep;
    requestAnimationFrame(() => {
      const eras = $('eras'), el = eras && eras.querySelector('[aria-pressed="true"]');
      if (el) eras.scrollLeft = Math.max(0, el.offsetLeft - eras.clientWidth / 2 + el.clientWidth / 2);
    });
  };
  paint();
}
function showPatchScreen() {
  UI.screen = 'patch';
  $('screenHost').innerHTML = `<div class="screen"><div class="in"><h1 class="logo" style="font-size:44px">Nouveautés</h1>${viewPatch().secs[0].html}<button class="cta" id="pBack">Retour</button></div></div>`;
  $('pBack').onclick = () => showSlots();
}

/* ---------- Écran de mort ---------- */
const EPITAPHS = {
  Racaille: ['Même au paradis, ils ont fermé les portes à clé.'], 'Gros bonnet': ['L\'argent ne fait pas le bonheur, mais il paie un très beau caveau.'],
  Lapin: ['Laisse derrière toi une petite armée.'], Cerveau: ['Avait réponse à tout, sauf à ça.'], Increvable: ['A enterré tout le monde, puis soi-même.'],
  'Glandeur pro': ['Repose en paix. Comme d\'habitude.'], 'Éphémère': ['Courte, mais intense.'], 'Cœur d\'artichaut': ['Ses ex se disputent le premier rang.'],
  'Légende du sport': ['Son maillot est encadré dans tous les PMU du pays.'], 'Ballon d\'Or': ['Le ballon est en or, le cercueil aussi.'], Parrain: ['On ne parle pas de ce qu\'il y a dans le cercueil.'],
  'Baron de la drogue': ['La laverie est à vendre. Pour une raison inconnue.'], 'Globe-trotteur': ['A vu le monde. Le monde ne l\'a pas vraiment remarqué.'],
  'Résistant': ['Une rue porte son nom. Les pigeons ne le savent pas.'], 'Résistante': ['Une rue porte son nom. Les pigeons ne le savent pas.'],
  'Pilier de comptoir': ['Le bistrot a mis un brassard noir.', 'Son tabouret au comptoir est réservé pour l\'éternité.'], 'Rock\'n\'roll': ['A vécu vite. Est mort pas si jeune.'],
  'Fumeur invétéré': ['Est parti en fumée.'], 'Fumeuse invétérée': ['Est partie en fumée.'], Flambeur: ['A tout misé. A tout perdu. A recommencé.'], Flambeuse: ['A tout misé. A tout perdu. A recommencé.'],
  Repenti: ['A arrêté. Pour de bon, cette fois.'], Repentie: ['A arrêté. Pour de bon, cette fois.'], 'Miraculé': ['A battu le crabe. Pas la vieillesse.'], 'Miraculée': ['A battu le crabe. Pas la vieillesse.'],
  'Zombie des écrans': ['Hors ligne.', 'Temps d\'écran restant : 0 h 00.'], Opiomane: ['Dort enfin, sans pipe.']
};
const EPI_OLD = ['Ici repose quelqu\'un qui n\'a jamais vu une ampoule.', 'A vécu. À cette époque, c\'était déjà un exploit.', 'Enfin au chaud.'];
const EPI_ANY = ['Ne rendra jamais le Tupperware.', 'A vécu. C\'est déjà ça.', 'Avait encore 3 482 notifications non lues.', 'Enfin du calme.', 'Parti·e trop tôt. Ou trop tard. On ne sait pas.'];
function showDeath() {
  closeModal(); closeSheet(); UI.screen = 'death';
  const p = S.p, d = S.dead, y = d.y || S.date.y;
  if (!d.epi) { d.epi = pick((EPITAPHS[d.ribbon] || []).concat(y < 1900 ? EPI_OLD : EPI_ANY)); save(); }
  const kids = p.rels.filter(r => r.type === 'kid' && r.alive);
  const vet = p.vet && p.vet.wars && p.vet.wars.length ? `${G('Ancien', 'Ancienne')} combattant${G('', 'e')}${p.vet.med && p.vet.med.length ? ` (${p.vet.med.length} décoration${p.vet.med.length > 1 ? 's' : ''})` : ''}` : (p.mil && p.mil.n ? capF(p.mil.n) : '');
  const path = [p.sport && SP[p.sport.id] ? `${SP[p.sport.id].n} : ${stageLabel(p.sport)}` : '', p.flags.parrain ? 'Parrain du milieu' : p.gang ? `Milieu : ${gangRank()}` : '', p.flags.baron ? 'Baron du trafic' : '', p.flags.resistant ? G('Résistant', 'Résistante') : '', vet].filter(Boolean).join(' · ');
  $('screenHost').innerHTML = `<div class="screen"><div class="in">
    <p class="rip">R.I.P.</p>
    <div class="tomb">${pf(p, { dead: true })}<div><div style="font-size:21px;font-weight:700">${esc(p.first + ' ' + p.last)}</div><p class="fine">${esc(yearLabel(y - d.age, 0))} – ${esc(yearLabel(y, 0))} · ${ans(d.age)} · ${flagOf(p.country)} ${esc(p.city)} · génération ${p.gen}</p></div></div>
    <div class="ribbon">${esc(d.ribbon)}</div>
    <p class="epitaph">« ${esc(d.epi)} »</p>
    <div class="card kv">${kv('Cause', esc(capF(d.cause.replace(/^d'|^de |^en |^dans /, '').replace(/\.$/, ''))))}${kv('Patrimoine', `<span class="num">${fmt(d.worth)}</span>`)}
      ${kv('Époque', esc(eraOf(y).n))}${kv('Instruction', esc(eduName(p.degree)))}${kv('Enfants', p.rels.filter(r => r.type === 'kid').length)}${kv('Casier', p.record || 'Vierge')}${hpDeathKV(p)}${fameVisible(p) ? kv('Popularité', `${Math.round(p.fame || 0)} sur 100`) : ''}${p.art && p.art.works.length ? kv('Œuvres', esc(`${p.art.works.length}, dont « ${p.art.works.slice().sort((x, z) => z.s - x.s)[0].n} »`)) : ''}${kv('Gagné en bossant', `<span class="num">${fmt(p.earned)}</span>`)}${kv('Pays habités', flagsOf(p.lived))}${path ? kv('Parcours', esc(path)) : ''}${p.god ? kv('Mode Dieu', 'Oui') : ''}</div>
    ${kids.length ? `<div><div class="sec">Continuer en jouant</div><div class="items">${kids.map((k, i) => `<button class="item" data-k="${i}">${pf(k, { mood: 40 })}<span class="tx"><b>${esc(k.first)}</b><small>${roleLabel(k)} · ${ans(k.age)} · hérite d'une part</small></span><span class="rt">›</span></button>`).join('')}</div></div>` : ''}
    ${S.birthSeed ? `<button class="cta" id="redo">Refaire cette vie</button>` : ''}
    <button class="cta${S.birthSeed ? ' ghost' : ''}" id="again">Nouvelle vie ici</button>
    <div class="row2"><button class="cta ghost" id="reread">Relire ma vie</button><button class="cta ghost" id="slotsBtn">Mes sauvegardes</button></div>
    <p class="fine">${S.birthSeed ? `« Refaire cette vie » te fait renaître ${esc(p.first)} ${esc(p.last)}, même famille, même ${esc(yearLabel(y - d.age, 0))}, mais avec le droit de tout choisir autrement. ` : ''}« Nouvelle vie ici » remplace cette vie dans l'emplacement ${(Saves.cur ?? 0) + 1}. Pour la garder, ouvre « Mes sauvegardes » et prends un emplacement libre.</p></div></div>`;
  $('screenHost').querySelectorAll('[data-k]').forEach(b => b.onclick = () => showContinue(kids[+b.dataset.k]));
  if ($('redo')) $('redo').onclick = () => {
    const seed = S.birthSeed; Saves.cur = Saves.cur ?? 0;
    newLife(Object.assign({}, seed.o, { fam: seed.fam }));
    draft = null; save(); Saves.flushNow(); UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); flow();
  };
  $('again').onclick = () => { draft = null; showStart(Saves.cur ?? 0); };
  $('reread').onclick = () => { UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); };
  $('slotsBtn').onclick = async () => { await Saves.flushNow(); showSlots(); };
}
/* ---------- Changer de vie (volontaire) pour un enfant encore vivant, avec option Mode Dieu ---------- */
function showSwitchKid(kid) {
  closeModal(); closeSheet(); UI.screen = 'switchkid';
  const old = S.p, year = S.date.y, country = old.country;
  const god = { on: false, st: { happy: 60, health: 85, smarts: clamp(old.st.smarts * .4 + 35), looks: 50 }, hid: { disc: 50, luck: 50, genes: 55, fert: 60, charm: 50, will: 50 }, ath: clamp(old.ath * .5 + 25), gift: 'rnd' };
  const spOpen = Object.keys(SP).filter(id => spAllowed(id, year, kid.gender, country)).sort((x, z) => SP[x].n.localeCompare(SP[z].n, 'fr'));
  const paint = () => {
    const gbox = god.on ? `<div class="godbox">
        <div class="sec" style="margin-top:0">Stats visibles</div>${VIS_LBL.map(([k, n]) => godSlider(k, n, god.st[k], 'st')).join('')}
        <div class="sec">Stats cachées</div><p class="fine" style="margin:-2px 0 8px">Invisibles en jeu, elles pèsent sur toute la vie : notes, promotions, accidents, maladies, bébés, séduction, addictions.</p>
        ${HID_LBL.map(([k, n]) => godSlider(k, n, god.hid[k], 'hid')).join('')}${godSlider('ath', 'Athlétisme', god.ath, 'ath')}
        <div class="field"><label for="fGift">Don sportif</label><select id="fGift"><option value="rnd"${god.gift === 'rnd' ? ' selected' : ''}>Au hasard</option><option value=""${god.gift === '' ? ' selected' : ''}>Aucun</option>${spOpen.map(id => `<option value="${id}"${god.gift === id ? ' selected' : ''}>${esc(SP[id].n)}${SP[id].fake ? ' (inventé)' : ''}</option>`).join('')}</select></div>
      </div>` : '';
    $('screenHost').innerHTML = `<div class="screen"><div class="in">
      <button class="backlink" id="toBack">‹ Retour</button>
      <h1 class="logo" style="font-size:44px">GALÈRE</h1>
      <div class="idcard"><div class="head"><span>Changer de vie</span><span>${esc(yearLabel(year, 0))}</span></div>
        <div class="creator"><span class="pf">${pf(kid, { mood: 60 })}</span><div class="cap"><b>${esc(kid.first)} ${esc(kid.last)}</b>${ans(kid.age)} · ${esc(roleLabel(kid))}</div></div>
      </div>
      <div class="idcard"><div class="head"><span>Mode Dieu</span><span>${god.on ? 'Activé' : 'Désactivé'}</span></div>
        <button class="godtoggle" id="godT" aria-pressed="${god.on}"><span class="ibub" style="--c:#f6c343">${ic('crown')}</span><span class="tx"><b>${god.on ? 'Tu joues à Dieu' : 'Jouer à Dieu'}</b><small>${god.on ? 'Règle les stats de départ de celui ou celle que tu vas incarner.' : 'Choisis toi-même les stats visibles et cachées, l’athlétisme et le don sportif.'}</small></span><span class="sw2"><i></i></span></button>
        ${gbox}</div>
      <button class="cta" id="goBtn">Changer de vie</button>
      <p class="fine">${god.on ? 'Mode Dieu : tes réglages remplacent l’hérédité pour les stats de départ.' : 'Stats de départ héritées, en partie, de ton enfance et de ta relation avec lui ou elle.'} Ta vie actuelle continue en arrière-plan, en tant que proche.</p>
    </div></div>`;
    $('toBack').onclick = () => { UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); pushSheet(viewSwitchKid); };
    $('godT').onclick = () => { god.on = !god.on; paint(); };
    $('screenHost').querySelectorAll('input[type=range][data-g]').forEach(r => { r.oninput = () => { const k = r.dataset.k, g = r.dataset.g, v = +r.value; if (g === 'ath') god.ath = v; else god[g][k] = v; $('gv_' + k).textContent = v; }; });
    if ($('fGift')) $('fGift').onchange = e => { god.gift = e.target.value; };
    $('goBtn').onclick = () => { switchToChild(kid, god.on ? god : null); Saves.flushNow(); UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); flow(); };
  };
  paint();
}
/* ---------- Continuer en jouant un enfant, avec option Mode Dieu ---------- */
function showContinue(kid) {
  closeModal(); closeSheet(); UI.screen = 'continue';
  const old = S.p, year = S.date.y, country = old.country;
  const god = { on: false, st: { happy: 60, health: 85, smarts: clamp(old.st.smarts * .4 + 35), looks: 50 }, hid: { disc: 50, luck: 50, genes: 55, fert: 60, charm: 50, will: 50 }, ath: clamp(old.ath * .5 + 25), gift: 'rnd' };
  const spOpen = Object.keys(SP).filter(id => spAllowed(id, year, kid.gender, country)).sort((x, z) => SP[x].n.localeCompare(SP[z].n, 'fr'));
  const paint = () => {
    const gbox = god.on ? `<div class="godbox">
        <div class="sec" style="margin-top:0">Stats visibles</div>${VIS_LBL.map(([k, n]) => godSlider(k, n, god.st[k], 'st')).join('')}
        <div class="sec">Stats cachées</div><p class="fine" style="margin:-2px 0 8px">Invisibles en jeu, elles pèsent sur toute la vie : notes, promotions, accidents, maladies, bébés, séduction, addictions.</p>
        ${HID_LBL.map(([k, n]) => godSlider(k, n, god.hid[k], 'hid')).join('')}${godSlider('ath', 'Athlétisme', god.ath, 'ath')}
        <div class="field"><label for="fGift">Don sportif</label><select id="fGift"><option value="rnd"${god.gift === 'rnd' ? ' selected' : ''}>Au hasard</option><option value=""${god.gift === '' ? ' selected' : ''}>Aucun</option>${spOpen.map(id => `<option value="${id}"${god.gift === id ? ' selected' : ''}>${esc(SP[id].n)}${SP[id].fake ? ' (inventé)' : ''}</option>`).join('')}</select></div>
      </div>` : '';
    $('screenHost').innerHTML = `<div class="screen"><div class="in">
      <button class="backlink" id="toDeath">‹ Retour</button>
      <h1 class="logo" style="font-size:44px">GALÈRE</h1>
      <div class="idcard"><div class="head"><span>Continuer en jouant</span><span>${esc(yearLabel(year, 0))}</span></div>
        <div class="creator"><span class="pf">${pf(kid, { mood: 60 })}</span><div class="cap"><b>${esc(kid.first)} ${esc(kid.last)}</b>${ans(kid.age)} · ${esc(roleLabel(kid))} · hérite d'une part</div></div>
      </div>
      <div class="idcard"><div class="head"><span>Mode Dieu</span><span>${god.on ? 'Activé' : 'Désactivé'}</span></div>
        <button class="godtoggle" id="godT" aria-pressed="${god.on}"><span class="ibub" style="--c:#f6c343">${ic('crown')}</span><span class="tx"><b>${god.on ? 'Tu joues à Dieu' : 'Jouer à Dieu'}</b><small>${god.on ? 'Règle les stats de départ de ton héritier·ère.' : 'Choisis toi-même les stats visibles et cachées, l’athlétisme et le don sportif.'}</small></span><span class="sw2"><i></i></span></button>
        ${gbox}</div>
      <button class="cta" id="goBtn">Continuer en jouant</button>
      <p class="fine">${god.on ? 'Mode Dieu : tes réglages remplacent l’hérédité pour les stats de départ. L’héritage et la famille restent déterminés par la vie précédente.' : 'Stats de départ héritées, en partie, de la vie précédente. Comme dans la vraie vie.'}</p>
    </div></div>`;
    $('toDeath').onclick = () => showDeath();
    $('godT').onclick = () => { god.on = !god.on; paint(); };
    $('screenHost').querySelectorAll('input[type=range][data-g]').forEach(r => { r.oninput = () => { const k = r.dataset.k, g = r.dataset.g, v = +r.value; if (g === 'ath') god.ath = v; else god[g][k] = v; $('gv_' + k).textContent = v; }; });
    if ($('fGift')) $('fGift').onchange = e => { god.gift = e.target.value; };
    $('goBtn').onclick = () => { continueAs(kid, god.on ? god : null); Saves.flushNow(); UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); flow(); };
  };
  paint();
}

/* ---------- Démarrage ---------- */
function boot(data) {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (UI.stack.length) closeSheet(); return; }
    const tag = document.activeElement?.tagName;
    if ((e.key === ' ' || e.key === 'Enter') && !UI.modal && !UI.stack.length && !$('screenHost').innerHTML && tag !== 'INPUT' && tag !== 'BUTTON' && tag !== 'SELECT') { e.preventDefault(); onAdvance(); }
  });
  try { UI.seen = localStorage.getItem(SEEN_KEY); localStorage.setItem(SEEN_KEY, VERSION); } catch (e) { }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Saves.flushNow(); });
  window.addEventListener('pagehide', () => Saves.flushNow());
  Saves.onStatus = () => { if (UI.screen === 'slots') showSlots(); else if (S && !UI.screen) renderTop(); if (UI.stack.length) refreshSheet(); };
  const hot = data && data.S && migrate(data.S);
  const loaded = () => { try { window.__galereLoaded && window.__galereLoaded(); } catch (e) { } };
  if (hot && data.slot != null) { S = hot; Saves.cur = data.slot; renderAll(); if (S.dead) showDeath(); else flow(); Saves.init(); loaded(); return; }
  showSlots();
  try { showSplash(); } catch (e) { }
  if (!langGet()) setTimeout(() => showLangPicker(), 2400);
  Saves.init();
  loaded();
}
try { window.claude?.hot?.snapshot?.(() => ({ S, slot: Saves.cur })); } catch (e) { }
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
