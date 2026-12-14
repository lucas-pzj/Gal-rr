/* ===== GALÈRE v6.05 — chaque univers a sa propre timeline. L'univers se choisit en premier, à la création.
   Vie normale : toutes nos époques. Super-héros (dès 1900) et École de magie (dès 1700) : nos vraies dates.
   Space opera : trois ères galactiques et le calendrier de l'Ère galactique. Médiéval fantasy : trois âges d'Aldaron
   et leur calendrier. ===== */
var UNI_VIEW = null;
const UNI_ERAS = {
  space: [
    { id: 'sp1', n: 'Ère de la Colonisation', ic: 'globe', col: '#5ec8ff', from: 2100, to: 2159, def: 2120, blurb: 'Les premières colonies s\'installent sur Kessar, Thalassa et Brume-Noire. Tout est à construire, tout est à prendre.' },
    { id: 'sp2', n: 'Ère de l\'Empire Solaire', ic: 'crown', col: '#f6c343', from: 2160, to: 2239, def: 2190, blurb: 'L\'Empire Solaire règne sur la galaxie depuis Aurélia. L\'Alliance de l\'Aube commence à gronder.' },
    { id: 'sp3', n: 'Ère de la Grande Guerre', ic: 'bolt', col: '#ff6b6b', from: 2240, to: 2300, def: 2260, blurb: 'L\'Empire et l\'Alliance se déchirent. Le Marteau Solaire est en construction.' }
  ],
  fantasy: [
    { id: 'fy1', n: 'Âge des Dragons', ic: 'fire', col: '#ff8a3d', from: 500, to: 899, def: 700, blurb: 'Les dragons règnent sur le ciel d\'Aldaron. Les royaumes sont jeunes, les forêts immenses et les cartes pleines de blancs.' },
    { id: 'fy2', n: 'Âge des Couronnes', ic: 'crown', col: '#c9a227', from: 900, to: 1299, def: 1100, blurb: 'Les cinq peuples bâtissent leurs royaumes. Tournois, intrigues de cour et guildes de voleurs.' },
    { id: 'fy3', n: 'Âge sombre', ic: 'skull', col: '#8a7cff', from: 1300, to: 1500, def: 1400, blurb: 'Au nord, la Horde du Roi-Liche se réveille. Les temps sont durs, et les héros rares.' }
  ]
};
const UNI_MIN = { hero: 1900, magie: 1700 };
function uniEras(d) {
  const u = d.uni || '';
  if (UNI_ERAS[u]) return UNI_ERAS[u];
  const m = UNI_MIN[u];
  if (!m) return ERAS;
  return ERAS.filter(e => e.to >= m).map(e => e.from >= m ? e : Object.assign({}, e, { from: m, def: Math.max(e.def, m) }));
}
function uniCardHtml(d) {
  const cur = UNIVERSES.find(u => u[0] === (d.uni || '')) || UNIVERSES[0];
  return `<div class="idcard"><div class="head"><span>Univers</span><span>${esc(cur[1])}</span></div><div class="chips wrap">${UNIVERSES.map(u => `<button class="chip-btn" data-uni="${u[0]}" aria-pressed="${(d.uni || '') === u[0]}">${esc(u[1])}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(cur[2])}</p></div>`;
}
function uniApply(d) {
  const UE = uniEras(d);
  if (!UE.find(e => e.id === d.eraId) || d.year < UE[0].from || d.year > UE[UE.length - 1].to) { const e = UNI_ERAS[d.uni] ? UE[0] : (UE.find(x => x.id === 'num') || UE[UE.length - 1]); d.eraId = e.id; d.year = e.def; }
  else { const e = UE.find(x => x.id === d.eraId); if (d.year < e.from) d.year = e.def; }
  if (!reachable(d.country, d.year)) d.country = 'FR';
  d.city = ''; draftNames(d);
}
wireCreatorRoyal = (orig => (d, paint, keep) => { orig(d, paint, keep); $('screenHost').querySelectorAll('[data-uni]').forEach(b => b.onclick = () => { keep(); d.uni = b.dataset.uni; uniApply(d); paint(); }); })(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (old && old.uni) { d.uni = old.uni; d.race = old.race; const UE = uniEras(d), e = pick(UE); d.eraId = e.id; d.year = rnd(e.from, Math.min(e.to, 2300)); if (!reachable(d.country, d.year)) d.country = 'FR'; draftNames(d); } return d; })(randomDraft);
newLife = (orig => (o = {}) => {
  const r = orig(o); UNI_VIEW = null;
  if (S.uni === 'space' && !o.parents) { const y = yearNow(); S.gal = { emp: y < 2160 ? 40 : y < 2240 ? 60 : 75, arme: 0, fin: 0 }; }
  return r;
})(newLife);

/* ---------- Les calendriers ---------- */
yearLabel = (orig => (y = yearNow(), m) => {
  const u = UNI_VIEW !== null ? UNI_VIEW : (S && S.uni) || '';
  if (u === 'space' && y >= 2100) return `An ${y + 1000} de l'Ère galactique`;
  if (u === 'fantasy' && y >= 500 && y <= 1600) return y < 900 ? `An ${y - 499} de l'Âge des Dragons` : y < 1300 ? `An ${y - 899} de l'Âge des Couronnes` : `An ${y - 1299} de l'Âge sombre`;
  return orig(y, m);
})(yearLabel);

/* ---------- L'âge sombre réveille plus vite la Horde ---------- */
r35Year = (orig => () => { orig(); const p = S.p; if (p && p.fy && !S.dead && !p.prison && yearNow() >= 1300 && p.age >= 18 && !p.flags.r35horde && chance(.05)) queue('r35_horde'); })(r35Year);
showSlots = (orig => function () { UNI_VIEW = null; return orig.apply(this, arguments); })(showSlots);
