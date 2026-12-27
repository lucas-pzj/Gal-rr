/* ===== GALÈRE v6.05 — chaque univers a sa propre timeline. L'univers se choisit en premier, à la création.
   Vie normale : toutes nos époques. Super-héros (dès 1900) et École de magie (dès 1700) : nos vraies dates.
   Space opera : trois ères galactiques et le calendrier de l'Ère galactique. Médiéval fantasy : trois âges d'Aldaron
   et leur calendrier. ===== */
var UNI_VIEW = null;
function uniFict() { return !!(S && (S.uni === 'space' || S.uni === 'fantasy' || S.uni === 'apo')); }
const UNI_ERAS = {
  space: [
    { id: 'sp1', n: 'Ère de la République', ic: 'globe', col: '#5ec8ff', from: 1, to: 700, def: 350, blurb: 'La République galactique gouverne les cinq mondes depuis son Sénat. Élections, lobbys et corruption. Personne ne se souvient de la Terre.' },
    { id: 'sp2', n: 'Ère de l\'Empire Solaire', ic: 'crown', col: '#f6c343', from: 701, to: 1500, def: 1100, blurb: 'Le chancelier s\'est couronné empereur. L\'Empire Solaire règne depuis Aurélia, et le Sénat n\'est plus qu\'un décor. L\'Alliance de l\'Aube se prépare dans l\'ombre.' },
    { id: 'sp3', n: 'Ère du Chaos', ic: 'bolt', col: '#ff6b6b', from: 1501, to: 2300, def: 1900, blurb: 'La Grande Guerre entre l\'Empire et l\'Alliance déchire la galaxie. Seigneurs de guerre, corporations et pirates se partagent les ruines.' }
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
  if (S.uni === 'space' && !o.parents) { const E = r39E(); S.gal = { emp: E === 1 ? 40 : E === 2 ? 60 : 75, arme: 0, fin: 0 }; }
  return r;
})(newLife);

/* ---------- Les calendriers ---------- */
yearLabel = (orig => (y = yearNow(), m) => {
  const u = UNI_VIEW !== null ? UNI_VIEW : (S && S.uni) || '';
  if (u === 'space') { const g = r39GLabelYear(y); if (g != null) return `An ${g} de l'Ère galactique`; }
  if (u === 'apo' && y >= 1300 && y <= 1600) return `An ${y - 1299} après la Chute`;
  if (u === 'fantasy' && y >= 500 && y <= 1600) return y < 900 ? `An ${y - 499} de l'Âge des Dragons` : y < 1300 ? `An ${y - 899} de l'Âge des Couronnes` : `An ${y - 1299} de l'Âge sombre`;
  return orig(y, m);
})(yearLabel);

/* ---------- L'âge sombre réveille plus vite la Horde ---------- */
r35Year = (orig => () => { orig(); const p = S.p; if (p && p.fy && !S.dead && !p.prison && yearNow() >= 1300 && p.age >= 18 && !p.flags.r35horde && chance(.05)) queue('r35_horde'); })(r35Year);
showSlots = (orig => function () { UNI_VIEW = null; return orig.apply(this, arguments); })(showSlots);

/* ---------- Space opera et fantasy : pas d'histoire terrestre (événements historiques, guerres réelles, histoire religieuse) ---------- */
historyTick = (orig => () => { if (uniFict()) return; return orig(); })(historyTick);
warsNow = (orig => function () { if (uniFict()) return []; return orig.apply(this, arguments); })(warsNow);
['ma_croisade', 'ma_routiers', 'ma_sorciere', 'ar_gabelle', 'ma_dime', 'ro_barb', 'ga_caesar', 'ro_census'].forEach(id => { const e = EV[id]; if (!e) return; const o = e.if; e.if = (s, c) => !uniFict() && !(S && S.uni === 'hero') && (!o || o(s, c)); });

/* ---------- Naissance sans la Terre : on réécrit l'acte de naissance et la première anecdote ---------- */
rites = (orig => function () { if (uniFict()) return; return orig.apply(this, arguments); })(rites);
const R36_BIRTH = {
  space: ['Ton premier cri a été enregistré par le droïde de la maternité orbitale. Il l\'a noté « acceptable ».', 'Ta naissance a eu lieu en apesanteur. Les infirmiers ont dû te rattraper au plafond.', 'Tes parents ont reçu un message de félicitations du gouvernement galactique. Avec une facture.'],
  fantasy: ['Une vieille guérisseuse a béni ton berceau avec trois herbes et un crachat. C\'est la coutume.', 'Un barde de passage a composé une chanson pour ta naissance. Elle est nulle, mais elle est à toi.', 'Une chouette s\'est posée sur le toit le jour de ta naissance. La sage-femme dit que c\'est un présage. Elle ne sait pas de quoi.']
};
function r36BirthTxt() {
  const p = S.p, y = yearLabel(), n = `${p.first} ${p.last}`;
  if (S.uni === 'space') { const k = p.sp ? p.sp.pl : 'lyon'; return { lyon: G(`Tu es né sur Lyrae, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née sur Lyrae, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), kessar: G(`Tu es né sur Kessar, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née sur Kessar, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), thalassa: G(`Tu es né sur Thalassa, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née sur Thalassa, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), brume: G(`Tu es né sur Brume-Noire, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née sur Brume-Noire, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), aurelia: G(`Tu es né sur Aurélia, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née sur Aurélia, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`) }[k]; }
  const k = p.fy ? p.fy.race : 'humain';
  return { humain: G(`Tu es né dans le royaume de Valcorne, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née dans le royaume de Valcorne, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), elfe: G(`Tu es né dans la forêt de Sylvaë, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née dans la forêt de Sylvaë, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), nain: G(`Tu es né sous les montagnes de Grimmholt, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née sous les montagnes de Grimmholt, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), orc: G(`Tu es né dans les Terres Brûlées, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née dans les Terres Brûlées, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`), halfelin: G(`Tu es né dans les Collines Rondes, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`, `Tu es née dans les Collines Rondes, en ${y}. Tu t'appelles ${n}. Personne ne t'a demandé ton avis.`) }[k];
}
newLife = (orig => (o = {}) => {
  const r = orig(o);
  if (uniFict() && S.log) {
    const BL = birthLines(), lines = S.log.flatMap(e => e.l || []);
    for (const x of lines) {
      if (typeof x[0] !== 'string') continue;
      if (/^Tu es née? /.test(x[0]) && /Tu t'appelles/.test(x[0])) x[0] = r36BirthTxt();
      else if (BL.includes(x[0])) x[0] = pick(R36_BIRTH[S.uni]);
    }
  }
  return r;
})(newLife);
