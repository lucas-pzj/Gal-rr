/* ===== GALÈRE v3.2 — interface des lieux : chercher une commune, parcourir régions et départements, déménager ===== */
const comSize = e => e.f.includes('d') || e.f.includes('a') ? 'ancienne commune' : e.p >= 100000 ? 'grande ville' : e.p >= 10000 ? 'ville' : e.p >= 2000 ? 'bourg' : 'village';
const plural = (n, w) => `${n.toLocaleString('fr-FR')} ${w}${n > 1 ? 's' : ''}`;
const _regCount = {};
function regCount(r, y) { const k = r + ':' + y; if (_regCount[k] == null) _regCount[k] = regDeps(r, y).reduce((t, d) => t + frAvail(d.c, y).length, 0); return _regCount[k]; }
const depName = (c, y = yearNow()) => y >= 1790 ? `${depLabel(c, y)}${isOv(c) ? '' : ` (${c})`}` : `${FR_DEP[c].n}${isOv(c) ? '' : ` (${c})`}`;
/* Champ de recherche + résultats, branchés après l'affichage (sheet ou créateur) */
const searchBox = (id, ph) => `<div class="field" style="margin:4px 0 10px"><input id="${id}" type="search" placeholder="${esc(ph)}" autocomplete="off" enterkeyhint="search"></div><div class="items" id="${id}_res"></div>`;
function wireSearch(root, id, find, onPick) {
  const inp = root.querySelector('#' + id), box = root.querySelector('#' + id + '_res'); if (!inp || !box) return;
  let res = [];
  const draw = () => {
    res = find(inp.value);
    box.innerHTML = res.length ? res.map((r, i) => `<button class="item" data-k="${i}"><span class="ibub" style="--c:#3fd18b">${ic('home')}</span><span class="tx"><b>${esc(r.n)}</b><small>${esc(yearNow() < 1790 && !isOv(r.d) ? `${regionLabel(r.d)} · aujourd'hui ${FR_DEP[r.d].n} (${r.d})` : depName(r.d) + ' · ' + regionLabel(r.d))}</small></span></button>`).join('')
      : inp.value.trim().length >= 2 ? '<p class="fine">Aucune commune de ce nom à ton époque.</p>' : '';
    box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => onPick(res[+b.dataset.k]));
  };
  inp.oninput = draw;
}
/* Déménager en France */
function moveCost() { return Math.round(900 * C().cost * Math.max(.2, livingMult())); }
function askMove(n, d) {
  const p = S.p, same = frDepOf(p) === d, cost = moveCost();
  const lose = p.job && !same ? ` Tu quittes ton poste de ${lc1(p.job.title)}.` : '';
  confirmBox(`T'installer à ${n} (${depName(d)}) ? Déménagement : ${fmt(cost)}.${lose}`, 'Déménager', () => { closeSheet(); run(() => moveInFR(n, d), 'Déménagement'); });
}
function moveInFR(n, d) {
  const p = S.p, y = yearNow(), same = frDepOf(p) === d;
  if (p.city === n && p.dep === d) return ['Tu vis déjà ici.', 'x'];
  const e = pay(moveCost()); if (e) return [e, 'x'];
  const was = p.city, lines = [];
  p.city = n; p.dep = d; p.depOf = n;
  if (p.job && !same) { lines.push(`adieu ton poste de ${lc1(p.job.title)}`); p.job = null; p.side = null; }
  if (p.school && p.school.stage === 'sup' && !same) lines.push('tu changes de fac');
  if (p.home === 'parents' && p.age >= 18) { p.home = 'loc'; lines.push('tu quittes enfin le nid'); }
  if (p.sport && p.sport.stage === 'amateur' && !same) p.sport.club = null;
  fx({ happy: rnd(2, 6) });
  const where = placeLine(p, y);
  const vibe = y < 1800 ? pick(['Tu fais le trajet à pied, ton baluchon sur l\'épaule.', 'Tu voyages en charrette, coincé·e entre deux cochons.']) : y < 1950 ? pick(['Le train à vapeur t\'emmène avec une malle en osier.', 'Tu arrives avec une valise en carton.']) : pick(['Le camion de déménagement a cassé ta lampe préférée.', 'Tes potes t\'ont aidé·e à porter le canapé, contre des pizzas.', 'Tu découvres que ton nouveau voisin joue de la trompette.']);
  return [`Tu quittes ${was} pour ${n}${where ? `, ${where}` : ''}. ${vibe}${lines.length ? ' Au passage : ' + lines.join(', ') + '.' : ''}`, 'g'];
}
function viewMoveFR() {
  const p = S.p, y = yearNow(), regs = frRegsOn(y);
  const item = r => { const ds = regDeps(r.c, y); return { n: r.n, ic: 'globe', c: r.z === 'metro' ? '#4fa8ff' : '#38d9f5', d: `${plural(ds.length, 'département')} · ${plural(regCount(r.c, y), 'commune')}`, rt: '›', fn: () => pushSheet(() => viewMoveReg(r.c)) }; };
  const metro = regs.filter(r => r.z === 'metro'), ov = regs.filter(r => r.z !== 'metro');
  return { title: y < 1500 ? 'Partir vivre ailleurs' : 'Déménager',
    hero: `<div class="card kv">${kv('Tu vis', esc(p.city))}${frDepOf(p) ? kv(regionKind(), esc(placeLine(p))) : ''}${kv('Coût', `<span class="num">${fmt(moveCost())}</span>`)}</div>`,
    intro: `Toutes les communes de France, rangées par région puis par département${y < 2016 ? ' (les régions d\'aujourd\'hui, pour s\'y retrouver ; le jeu affiche ensuite le découpage de ton époque)' : ''}. Changer de département te fait perdre ton travail.`,
    secs: [{ h: 'Chercher une commune', html: searchBox('mvAll', 'Nom de la ville ou du village…') }, { h: 'Métropole', items: metro.map(item) }, { h: 'Outre-mer', items: ov.map(item) }],
    mount: host => wireSearch(host, 'mvAll', q => frSearch(q, y), r => askMove(r.n, r.d)) };
}
function viewMoveReg(rc) {
  const y = yearNow(), R0 = FR_REGS.find(r => r.c === rc), ds = regDeps(rc, y);
  return { title: R0.n, intro: ds.length > 1 ? 'Choisis un département, ou cherche directement une commune de la région.' : '',
    secs: [{ html: searchBox('mvReg', `Une commune en ${R0.n}…`) }, { h: 'Départements', items: ds.map(d => { const L = frAvail(d.c, y); return { n: depName(d.c, y), ic: 'home', c: '#ffb23e', d: `${plural(L.length, 'commune')} · ${L.slice(0, 3).map(e => eraName(e.n, y)).join(', ')}`, rt: '›', fn: () => pushSheet(() => viewMoveDep(d.c)) }; }) }],
    mount: host => wireSearch(host, 'mvReg', q => frSearch(q, y, rc), r => askMove(r.n, r.d)) };
}
function viewMoveDep(dc) {
  const y = yearNow(), L = frAvail(dc, y).slice().sort((a, b) => eraName(a.n, y).localeCompare(eraName(b.n, y), 'fr'));
  const big = frAvail(dc, y).slice(0, 8);
  return { title: depName(dc, y), intro: `${plural(L.length, 'commune')} · ${regionLabel(dc, y)}`,
    secs: [{ html: searchBox('mvDep', 'Chercher dans le département…') },
      { h: 'Les plus grandes', items: big.map(e => ({ n: eraName(e.n, y), d: comSize(e), fn: () => askMove(eraName(e.n, y), dc) })) },
      { h: 'Toutes les communes, de A à Z', items: L.map(e => ({ n: eraName(e.n, y), d: comSize(e), fn: () => askMove(eraName(e.n, y), dc) })) }],
    mount: host => wireSearch(host, 'mvDep', q => frSearch(q, y, null, dc, 20), r => askMove(r.n, r.d)) };
}
/* Créateur : région, département, commune (recherche) */
function creatorPlaceHtml(d) {
  const y = d.year, regs = frRegsOn(y);
  if (d.reg && !regs.some(r => r.c === d.reg)) { d.reg = ''; d.dep = ''; d.city = ''; }
  if (d.dep && !depOn(d.dep, y)) { d.dep = ''; d.city = ''; }
  const deps = d.reg ? regDeps(d.reg, y) : [];
  const opt = (v, n, on) => `<option value="${v}"${on ? ' selected' : ''}>${esc(n)}</option>`;
  const grp = (h, L) => L.length ? `<optgroup label="${h}">${L.map(r => opt(r.c, r.n, r.c === d.reg)).join('')}</optgroup>` : '';
  return `<div class="row2"><div class="field"><label for="fReg">Région</label><select id="fReg">${opt('', 'Au hasard', !d.reg)}${grp('Métropole', regs.filter(r => r.z === 'metro'))}${grp('Outre-mer', regs.filter(r => r.z !== 'metro'))}</select></div>
    <div class="field"><label for="fDep">Département</label><select id="fDep"${d.reg ? '' : ' disabled'}>${opt('', d.reg ? 'Au hasard' : 'Choisis une région', !d.dep)}${deps.map(x => opt(x.c, `${x.n}${isOv(x.c) ? '' : ` (${x.c})`}`, x.c === d.dep)).join('')}</select></div></div>
    <div class="field"><label for="fCom">Ville ou village</label>${d.city ? `<div class="chips wrap"><button class="chip-btn" aria-pressed="true" id="fComX">${esc(d.city)} · ${esc(depName(d.dep, y))} ✕</button></div>` : `<input id="fCom" type="search" placeholder="Au hasard, ou tape un nom…" autocomplete="off"><div class="items" id="fCom_res"></div>`}</div>
    <p class="fine" style="margin-top:-4px">${plural(d.dep ? frAvail(d.dep, y).length : d.reg ? regCount(d.reg, y) : regs.reduce((t, r) => t + regCount(r.c, y), 0), 'commune')} possibles à cette date${y < 2016 ? ` · affichage d'époque : ${regionKind(y).toLowerCase()}` : ''}.</p>`;
}
function wireCreatorPlace(d, paint, keep) {
  const H = $('screenHost');
  if ($('fReg')) $('fReg').onchange = e => { keep(); d.reg = e.target.value; d.dep = ''; d.city = ''; paint(); };
  if ($('fDep')) $('fDep').onchange = e => { keep(); d.dep = e.target.value; d.city = ''; paint(); };
  if ($('fComX')) $('fComX').onclick = () => { keep(); d.city = ''; paint(); };
  wireSearch(H, 'fCom', q => frSearch(q, d.year, d.reg || null, d.dep || null, 8), r => { keep(); d.city = r.n; d.dep = r.d; d.reg = FR_DEP[r.d].r; paint(); });
}
