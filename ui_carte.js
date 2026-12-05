/* ===== GALÈRE — interface : carte du monde ===== */
let _wmYear = null, _wmSel = null;
function wmSnapIx(y) { let i = 0; for (let k = 0; k < WSNAP.length; k++) if (WSNAP[k].y <= y) i = k; return i; }
function worldSvg(state, sel) {
  const regs = WREG.map(r => {
    const o = state.own[r.id] || ['Terre inconnue', '#30343c'];
    const on = sel === r.id;
    return `<ellipse data-r="${r.id}" cx="${r.x}" cy="${r.y}" rx="${r.rx}" ry="${r.ry}" fill="${o[1]}" fill-opacity="${on ? .97 : .82}" stroke="${on ? '#fff' : 'rgba(255,255,255,.35)'}" stroke-width="${on ? 2.5 : 1}" style="cursor:pointer"/>`;
  }).join('');
  return `<svg viewBox="0 0 1000 520" style="width:100%;border-radius:14px;background:#0c1222;display:block" role="img" aria-label="Carte du monde">
    <rect x="0" y="0" width="1000" height="520" fill="#0c1222"/>${regs}</svg>`;
}
function viewWorld() {
  const y = _wmYear != null ? _wmYear : yearNow(), st = worldStateAt(y), ix = wmSnapIx(y);
  const sel = _wmSel && WREG_IX[_wmSel] ? _wmSel : null;
  const wars = worldWarsAt(y).slice(0, 4);
  const selInfo = sel ? (() => { const o = st.own[sel] || ['Terre inconnue', '#30343c']; return `<div class="card" style="margin-top:10px"><div class="eraHead" style="--c:${o[1]}">${ic('globe')}<b>${esc(WM_NAMES[sel] || sel)}</b></div><p class="fine" style="margin:6px 0 0">${esc(o[0])}</p></div>`; })() : '';
  const chips = WSNAP.map((s, i) => ({ n: `${yearLabel(s.y, 0)}`, on: i === ix, fn: () => { _wmYear = s.y; refreshSheet(); } }));
  return { title: 'Carte du monde',
    hero: `<div class="card"><div class="eraHead" style="--c:#38d9f5">${ic('globe')}<b>${esc(st.label)}</b><span class="fine" style="margin-left:auto">${esc(yearLabel(st.y, 0))}</span></div><p class="fine" style="margin:6px 0 12px">${esc(st.blurb)}</p>${worldSvg(st, sel)}<p class="fine" style="margin-top:8px">Touche une région pour savoir qui la contrôle à cette époque.</p></div>${selInfo}`,
    secs: [
      { h: 'Grandes périodes', chips },
      wars.length ? { h: 'Conflits en cours vers cette date', items: wars.map(w => ({ n: capF(w.n), d: w.foe ? `Contre ${w.foe}` : '', ic: 'shield', c: '#7e8a6a', fn: () => { } })) } : null,
      y !== yearNow() ? { items: [{ n: 'Revenir à ton époque', ic: 'hourglass', c: '#ffb23e', d: yearLabel(yearNow(), 0), fn: () => { _wmYear = null; _wmSel = null; refreshSheet(); } }] } : null
    ].filter(Boolean),
    mount(host) {
      host.querySelectorAll('[data-r]').forEach(el => el.onclick = () => { _wmSel = el.dataset.r === _wmSel ? null : el.dataset.r; refreshSheet(); });
    } };
}
const WM_NAMES = {
  FR: 'France métropolitaine', AQ: 'Aquitaine / Guyenne', ALS: 'Alsace-Moselle', GB: 'Îles britanniques', BE: 'Belgique', DE: 'Allemagne', CH: 'Suisse',
  ES: 'Espagne', PT: 'Portugal', IT: 'Italie', AT: 'Autriche (-Hongrie)', PL: 'Pologne', SCA: 'Scandinavie', RU: 'Russie', OT: 'Anatolie / Turquie',
  MA: 'Maroc', AFN: 'Algérie-Tunisie', SN: 'Sénégal / Afrique de l\'Ouest', US: 'États-Unis', CA: 'Canada', BR: 'Brésil',
  JP: 'Japon', CN: 'Chine', TH: 'Thaïlande / Siam', VN: 'Vietnam / Indochine', AF: 'Afghanistan', AU: 'Australie'
};
