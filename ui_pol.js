/* ===== GALÈRE v3.3 — pouvoir (4/4) : interface de la couronne et de la politique ===== */
function royalSection() {
  const p = S.p, R = S.realm, rank = royalRank(), mon = R.mon.who === 'player';
  let h = kv('Titre', esc(cap1(royalTitle()))) + kv(R.pow === 'clan' ? 'Famille' : 'Dynastie', esc(cap1(R.h)));
  h += kv(R.pre ? (R.fell ? 'Couronne perdue' : 'Chef de la maison') : 'Sur le trône', esc(monarchLine()));
  if (!mon && rank && !p.royal.renounced) h += kv('Succession', rank === 1 ? `${G('Premier', 'Première')} dans l'ordre` : `${rank}e dans l'ordre`);
  if (!p.royal.renounced) h += barKV(`Popularité (${p.royal.pop})`, p.royal.pop, '--good');
  const inc = isRoyal() && p.age >= 16 ? powerIncome() - (p.pol && p.pol.off ? (fv(OFF_ALL()[p.pol.off.id].sal) || 0) * polPay() * C().tax : 0) : 0;
  if (inc > 0) h += kv(R.pre ? 'Rente des partisans' : 'Liste civile', `<span class="num">${fmt(inc)}</span>/an`);
  if (mon && famRules() && !R.pre) {
    h += kv('Régime', esc(POW_LBL[R.pow] || '')) + (R.regent ? kv('Régence', `jusqu'à tes ${majority()} ans`) : '')
      + barKV(`Peuple (${R.st.pop})`, R.st.pop, '--good') + barKV(`${ELITE_LBL[R.pow] || 'Élites'} (${R.st.elite})`, R.st.elite, '--warn')
      + barKV(`${R.pow === 'clan' ? 'Réserves' : 'Finances'} (${R.st.fin})`, R.st.fin, '--good') + barKV(`Stabilité (${R.st.stab})`, R.st.stab, '--good') + kv('Guerre', R.war ? `contre ${esc(R.war.foe)}` : 'Paix');
  }
  if (R.chain.length) h += kv('Ta lignée', esc(R.chain.slice(-4).map(c => `${monName(c)} (${yearLabel(c.from, 0)}–${yearLabel(c.to, 0)})`).join(', ')));
  if (S.alt === R.cc) h += kv('Histoire', 'Alternative : ta lignée a changé le cours des choses');
  return { h: R.pre ? (R.fell ? 'Ta maison, sans couronne' : 'Ta maison') : mon ? (R.pow === 'clan' ? 'Le clan' : 'Ton royaume') : 'La couronne', html: `<div class="card kv">${h}</div>`, items: mapActs(royalActions(), 'Couronne', 'crown', '#f6c343') };
}
function polSection() {
  const p = S.p, pol = p.pol, reg = regimeNow(), A = OFF_ALL();
  let h = kv('Régime', esc(reg.n));
  if (polParties().length || pol.party) h += kv('Parti', pol.party ? esc(pol.partyN) : 'Sans étiquette');
  if (pol.party) h += kv('Dans le parti', esc(prkName()));
  h += kv('Fonction', pol.off ? esc(cap1(offLabel())) + (pol.off.place ? ` · ${esc(pol.off.place)}` : '') : 'Aucune');
  if (pol.cumul) h += kv('Mandat cumulé', `${esc(cap1(offName(pol.cumul.off.id)))}${pol.cumul.off.place ? ' · ' + esc(pol.cumul.off.place) : ''}`);
  if (pol.off) h += pol.off.until ? kv('Mandat', `jusqu'en ${esc(yearLabel(pol.off.until, 0))}`) : kv('Depuis', esc(yearLabel(pol.off.since, 0)));
  if (pol.off && fv(A[pol.off.id].sal)) h += kv('Indemnité', `<span class="num">${fmt(fv(A[pol.off.id].sal) * polPay() * C().tax)}</span>/an`);
  if (pol.cand) h += kv('Candidature', `${esc(cap1(offName(pol.cand.id)))} · ${esc(yearLabel(pol.cand.y, 0))}`);
  h += barKV(`Notoriété politique (${pol.pop})`, pol.pop, '--warn');
  if (pol.cote != null) h += barKV(`Cote de popularité (${pol.cote} %)`, pol.cote, '--good');
  if (pol.off && PARL.includes(pol.off.id) || pol.lois) h += kv('Lois adoptées', `${pol.lois || 0}`) + kv('Interventions', `${pol.disc || 0}`);
  if (pol.party && pol.loy != null && pol.loy < 100) h += barKV(`Loyauté envers ton camp (${pol.loy})`, pol.loy, '--warn');
  if (pol.scand) h += kv('Casseroles', `${pol.scand}`);
  if (pol.inelig && yearNow() < pol.inelig) h += kv('Inéligible', `jusqu'en ${pol.inelig}`);
  const nat = S.gov && pol.off && A[pol.off.id].exec === 'nat', G0 = nat ? S.gov : pol.off ? pol.loc : null;
  if (G0) h += nat ? barKV(`Peuple (${G0.st.pop})`, G0.st.pop, '--good') + barKV(`${ELITE_LBL[G0.kind] || 'Élites'} (${G0.st.elite})`, G0.st.elite, '--warn') + barKV(`${G0.kind === 'clan' ? 'Réserves' : 'Finances'} (${G0.st.fin})`, G0.st.fin, '--good') + barKV(`Stabilité (${G0.st.stab})`, G0.st.stab, '--good') + kv('Guerre', G0.war ? `contre ${esc(G0.war.foe)}` : 'Paix')
    : barKV(`Satisfaction des habitants (${G0.st.pop})`, G0.st.pop, '--good') + barKV(`Budget (${G0.st.fin})`, G0.st.fin, '--good');
  if (pol.hist.length) h += kv('Parcours', esc(pol.hist.slice(-5).map(x => `${x.n} (${x.a}${x.b == null ? '–' : x.b !== x.a ? '–' + x.b : ''})`).join(', ')));
  if ((pol.votes || []).length) h += kv('Grands votes', esc(pol.votes.slice(-4).map(v => `${v.y} : ${v.v}`).join(' · ')));
  return { h: 'Politique', html: `<div class="card kv">${h}</div>`, items: mapActs(polActions(), 'Politique', 'mic', '#f6c343') };
}
function nobleSection() {
  const p = S.p, n = isNoble() ? p.noble : null, h0 = p.hon || {}, y = yearNow();
  let h = '';
  if (n) {
    h += kv('Titre', esc(nobleTitle())) + (n.terre ? kv('Terre', esc(n.terre)) : '');
    h += kv('Origine', esc(({ lettres: 'Lettres d\'anoblissement', charge: 'Charge de secrétaire du roi', adoubement: 'Adoubement', cloche: 'Noblesse de cloche', robe: 'Noblesse de robe', militaire: 'Noblesse militaire', empire: 'Noblesse d\'Empire', pairie: 'Pairie', érection: 'Lettres patentes', mariage: 'Par mariage', pape: 'Titre pontifical', faux: 'Titre de fantaisie', honneur: 'Distinction royale', cens: 'Cens équestre', sénat: 'Ordre sénatorial', naissance: 'De naissance', patriciat: 'Patriciat' })[n.how] || 'Ancienne lignée'));
    h += kv('Ancienneté', n.gen > 1 ? `${n.gen}e génération` : 'Toute fraîche');
    if (!n.r && n.how === 'naissance' && !n.terre) h += kv('Rang', `${G('Cadet', 'Cadette')} : la particule, sans le titre`);
    if (n.arms) h += kv('Armoiries', esc(n.arms)) + kv('Devise', `« ${esc(n.motto)} »`);
    if (p.country === 'FR' && y < 1789 && !n.fake) h += kv('Privilèges', 'Exemption de la taille, port de l\'épée, banc à l\'église');
    if (titlesAbolished()) h += kv('Statut', 'Titres abolis par la loi');
    if (n.fake) h += kv('Statut', 'Titre de fantaisie (chut)');
  } else if (p.terre) h += kv('Seigneurie', esc(p.terre)) + kv('Statut', 'Roturier possédant un fief'.replace('Roturier', G('Roturier', 'Roturière')));
  if (h0.lh) h += kv('Légion d\'honneur', cap1(LH[h0.lh]));
  if (h0.gb) h += kv('Ordre britannique', h0.gb);
  if (h0.acad) h += kv('Académie française', `depuis ${h0.acad}`);
  return { h: n ? 'Noblesse et honneurs' : 'Honneurs', html: `<div class="card kv">${h}</div>`, items: mapActs(nobleActions(), 'Noblesse', 'crown', '#c77dff') };
}
/* Créateur : naître dans la famille royale */
function creatorRoyalHtml(d) {
  const A = royalAvail(d.country, d.year), D = A.ok ? A.D : null, y = d.year, F = d.gender === 'F';
  if (!A.ok) d.royal = false;
  const h = D ? dv(D.h, y) : '', sur = D ? dv(D.sur, y) : null;
  const desc = !A.ok ? A.why : d.royal ? (A.pre ? `Ta famille (${h}) a perdu son trône et rêve d'y remonter.` : `Dynastie : ${h}. Dès ta naissance, l'Histoire politique réelle s'efface : c'est ta lignée qui l'écrit.`) : `Naître dans la famille régnante de ton époque${A.ok && A.pre ? ', ici des prétendants au trône' : ''}.`;
  return `<div class="idcard"><div class="head"><span>Sang royal</span><span>${d.royal ? 'Activé' : A.ok ? 'Désactivé' : 'Indisponible'}</span></div>
    <button class="godtoggle" id="royT" aria-pressed="${!!d.royal}"${A.ok ? '' : ' disabled'}><span class="ibub" style="--c:#c77dff">${ic('crown')}</span><span class="tx"><b>${d.royal ? (A.pre ? (F ? 'Prétendante au trône' : 'Prétendant au trône') : 'Famille royale') : 'Naître dans la famille royale'}</b><small>${esc(desc)}</small></span><span class="sw2"><i></i></span></button>
    ${d.royal ? `<p class="fine" style="margin-top:8px">${sur ? `Ton nom deviendra « ${esc(sur)} ». ` : ''}Tu naîtras dans la résidence de la famille, quel que soit le lieu choisi. Ton rang dépend de tes frères et sœurs${dv(D.law, y) === 'salic' ? ', et la loi salique écarte les filles du trône' : ''}.</p>` : ''}</div>`;
}
function wireCreatorRoyal(d, paint, keep) { if ($('royT')) $('royT').onclick = () => { keep(); d.royal = !d.royal; if (d.royal) d.noble = false; paint(); }; if ($('nobT')) $('nobT').onclick = () => { keep(); d.noble = !d.noble; if (d.noble) d.royal = false; paint(); }; }
/* Créateur : naître noble */
function creatorNobleHtml(d) {
  const ok = nobleBirthOK(d.country, d.year) && !d.royal, y = d.year, rome = y >= -27 && y < 476;
  if (!ok) d.noble = false;
  const why = d.royal ? 'Tu as déjà le sang royal.' : `Pas de noblesse ${y < -27 ? 'à cette époque' : 'dans ce pays à cette époque'}.`;
  const desc = !ok ? why : rome ? 'Naître dans l\'ordre équestre, voire chez les patriciens si ta famille est très riche.' : `Naître avec une particule et un blason. Le titre, lui, revient à l'aîné${y < 1789 ? ' (et aux garçons)' : ''}. Choisis une famille riche pour un titre plus haut.`;
  return `<div class="idcard"><div class="head"><span>Sang bleu</span><span>${d.noble ? 'Activé' : ok ? 'Désactivé' : 'Indisponible'}</span></div>
    <button class="godtoggle" id="nobT" aria-pressed="${!!d.noble}"${ok ? '' : ' disabled'}><span class="ibub" style="--c:#7aa2ff">${ic('shield')}</span><span class="tx"><b>${d.noble ? (rome ? 'Famille de l\'élite romaine' : 'Famille noble') : 'Naître dans la noblesse'}</b><small>${esc(desc)}</small></span><span class="sw2"><i></i></span></button></div>`;
}
/* ---------- Métiers insolites (v3.5) ---------- */
function carnetItem() { return { n: 'Ouvrir le carnet de découvertes', d: `${discCount()} sur ${DISC.length}${S.disc && S.disc.frag ? ` · Chronoscope ${Math.min(3, S.disc.frag)}/3` : ''}`, ic: 'book', c: '#38d9f5', rt: '›', fn: () => pushSheet(viewCarnet) }; }
function oddSection() {
  const p = S.p, j = p.job, D = oddDef(), o = oddSt(), Dc = S.disc, y = yearNow();
  let h = barKV(`Expertise (${o.xp})`, o.xp, '--good');
  if (D.inv) { const I = invNow(), nx = nextEra(); h += barKV(`${esc(cap1(I.big))} (${o.prog} %)`, o.prog, '--warn') + kv('Si tu réussis', nx ? `Le monde passe directement à l'époque « ${esc(nx.n)} »` : 'Ta famille pourra voyager dans le temps'); }
  else if (D.chrono) h += kv('Missions temporelles', `${o.mt || 0}`) + kv('Employeur', 'Agence de régulation temporelle, an 2187');
  else h += kv('Missions', `${o.n}`);
  h += kv('Carnet de découvertes', `${discCount()} sur ${DISC.length}`);
  if (Dc && Dc.frag && !Dc.tt) h += kv('Chronoscope', `${Dc.frag} fragment${Dc.frag > 1 ? 's' : ''} sur 3`);
  if (Dc && Dc.tt) h += kv('Voyage dans le temps', Dc.tt.how === 'machine' ? `Machine inventée en ${esc(yearLabel(Dc.tt.y, 0))}` : 'Le Chronoscope est complet');
  return { h: D.inv ? 'L\'atelier' : D.chrono ? 'L\'Agence temporelle' : 'Métier insolite', html: `<div class="card kv">${h}</div>`, items: mapActs(oddActions(), 'Insolite', 'star', '#38d9f5').concat([carnetItem()]) };
}
function viewCarnet() {
  const Dc = discState(), y = yearNow();
  let h = kv('Découvertes', `${discCount()} sur ${DISC.length}`) + kv('Chronoscope', Dc.tt && Dc.tt.how === 'chronoscope' ? 'Complet' : `${Math.min(3, Dc.frag)} fragment${Dc.frag > 1 ? 's' : ''} sur 3`);
  if (Dc.tt) h += kv('Voyage dans le temps', Dc.tt.how === 'machine' ? `Machine inventée en ${esc(yearLabel(Dc.tt.y, 0))}` : `Chronoscope assemblé en ${esc(yearLabel(Dc.tt.y, 0))}`);
  if (Dc.jumps) h += kv('Sauts dans le temps', `${Dc.jumps}`);
  if (Dc.leaps.length) h += kv('Histoire alternative', esc(Dc.leaps.slice(-4).map(l => `${cap1(l.n)} : ${yearLabel(l.from, 0)} → ${yearLabel(l.to, 0)}`).join(' · ')));
  const secs = Object.entries(DISC_CAT).map(([c, n]) => {
    const L = DISC.filter(d => d.cat === c), f = L.filter(d => Dc.f[d.id]);
    const rows = L.map(d => { const x = Dc.f[d.id]; return x ? kv(esc(d.n), `<span class="fine">${esc(yearLabel(x.y, 0))} · ${esc(x.who)}</span>`) : kv('???', `<span class="fine">${esc(discHint(d))}</span>`); }).join('');
    return { h: `${n} (${f.length}/${L.length})`, html: `<div class="card kv">${rows}</div>` };
  });
  return { title: 'Carnet de découvertes', hero: `<div class="card kv">${h}</div>`, intro: 'Le carnet suit ta famille de génération en génération. Les métiers insolites, les inventeurs et les voyageurs du temps le remplissent.', secs };
}
function discHint(d) {
  let t = '';
  if (d.cat === 'chrono') t = FRAGS.includes(d.id) ? 'N\'importe quelle trouvaille' : d.id === 'c_machine' ? 'Un savant fou du futur' : 'Une mission temporelle';
  else { const id = Object.keys(ODD).find(k => (ODD[k].pool || []).includes(d.id)) || Object.keys(INV).map(k => INV[k].small.includes(d.id) ? k : null).find(Boolean); const jd = id && (ODD[id] ? JOBS.find(j => j.id === id) : null); t = jd ? `${gt(jd.t)} · ${eraOf(Math.max(d.from ?? -40000, jd.from ?? -40000)).n}` : id && INV[id] ? `Un inventeur · ${ERAS.find(e => e.id === id).n}` : ''; }
  return t || 'Quelque part dans l\'Histoire';
}
