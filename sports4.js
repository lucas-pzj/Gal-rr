/* ===== GALÈRE v5.79 — règnes datés partout : palmarès regroupé par période (Ligue 1 avec le PSG (2019-2021, 2023)),
   titres avec ton club, capitanat en club et en sélection, meilleur buteur / marqueur, numéro 1 mondial avec sa période. ===== */
function rgStart(sp, k, n) { const y = yearNow(); sp.reigns = sp.reigns || {}; if (sp.reigns[k]) return; sp.pal.push(`${n} (depuis ${y})`); sp.reigns[k] = { i: sp.pal.length - 1, n, y, d: 0 }; }
function rgEnd(sp, k) { const r = sp.reigns && sp.reigns[k], y = yearNow(); if (!r) return; if (sp.pal[r.i] !== undefined) sp.pal[r.i] = r.y === y ? `${r.n} (${y})` : `${r.n} (${r.y}-${y})`; delete sp.reigns[k]; }
/* Regroupe « Titre 2019 », « Titre 2020 », « Titre 2023 » en « Titre (2019-2020, 2023) » */
function palGroup(L) {
  const out = [], at = {};
  for (const t of L) {
    const m = /^(.*\S) (\d{3,4})$/.exec(t);
    if (!m) { out.push(t); continue; }
    if (at[m[1]] === undefined) { at[m[1]] = out.length; out.push({ n: m[1], ys: [] }); }
    out[at[m[1]]].ys.push(+m[2]);
  }
  return out.map(o => {
    if (typeof o === 'string') return o;
    const ys = [...new Set(o.ys)].sort((a, b) => a - b), parts = [];
    for (let i = 0; i < ys.length; i++) { let j = i; while (j + 1 < ys.length && ys[j + 1] === ys[j] + 1) j++; parts.push(j > i ? `${ys[i]}-${ys[j]}` : `${ys[i]}`); i = j; }
    return `${o.n} (${parts.join(', ')})`;
  });
}
const R10_TOP = { foot: ['Meilleur buteur', 'Meilleure buteuse'], hand: ['Meilleur buteur', 'Meilleure buteuse'], basket: ['Meilleur marqueur', 'Meilleure marqueuse'], rugby: ['Meilleur marqueur', 'Meilleure marqueuse'] };
teamSeason = (orig => function (sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), before = sp.pal.length;
  orig(sp);
  if (!p.sport || sp.stage !== 'pro' || !sp.con) return;
  const club = sp.con.club, t = tierOf(sp);
  /* titres : on ajoute le club */
  for (let i = before; i < sp.pal.length; i++) { const m = /^(.*\S) (\d{3,4})$/.exec(sp.pal[i]); if (m && club && !/^(Champion|Finaliste|Médaille|Grand Chelem|Ballon|Golden|MVP|Meilleur|Trophée|Moment)/.test(m[1])) sp.pal[i] = `${m[1]} avec ${club} ${m[2]}`; }
  if (!t) return;
  const r = perfOf(sp) - t.need;
  /* capitanat en club */
  const cc = sp.reigns && sp.reigns.capc;
  if (cc && cc.club !== club) rgEnd(sp, 'capc');
  else if (cc && r < -6 && chance(.4)) { rgEnd(sp, 'capc'); say(`Le coach donne le brassard à un autre. Tu n'es plus capitaine à ${club}.`, 'b', D.n); }
  else if (!cc && p.age >= 24 && r >= 2 && chance(.18)) { rgStart(sp, 'capc', /^[aeiouyéèêâîôûhAEIOUYÉÈÊÂÎÔÛH]/.test(club) ? `Capitaine d'${club}` : `Capitaine de ${club}`); sp.reigns.capc.club = club; say(`Le coach te confie le brassard de capitaine à ${club}. Les discours d'avant-match, c'est toi maintenant.`, 'g', D.n); }
  /* capitanat en sélection */
  const cn = sp.reigns && sp.reigns.capn;
  if (cn && (p.age >= 35 || r < -4 || chance(.08))) { rgEnd(sp, 'capn'); say('Tu rends le brassard de la sélection. Un plus jeune prend la relève.', 'n', D.n); }
  else if (!cn && sp.natCC && (sp.caps || 0) >= 25 && p.age >= 25 && r >= 4 && chance(.15)) { rgStart(sp, 'capn', sp.natCC === 'FR' ? 'Capitaine de l\'équipe de France' : `Capitaine de la sélection : ${countryName(sp.natCC)}`); say('Le sélectionneur t\'annonce que tu seras capitaine de la sélection. Tu chantes l\'hymne avec le brassard au bras.', 'big', D.n); }
  /* meilleur buteur / marqueur */
  const lab = R10_TOP[sp.id];
  if (lab && y >= D.proFrom && r >= 8 && chance(.14)) { sp.pal.push(`${G(lab[0], lab[1])} en ${nm(t.n)} ${y}`); p.fame = clamp((p.fame || 0) + 5); say(`${G(lab[0], lab[1])} de la saison en ${nm(t.n)}, c'est toi ! Ton nom en haut du classement, ton maillot en rupture de stock.`, 'big', D.n); }
})(teamSeason);
/* numéro 1 mondial : une période au sommet */
sportYear = (orig => function () {
  orig(); const sp = S.p.sport; if (!sp || typeof sp.rank !== 'number' || sp.stage !== 'pro') return;
  if (sp.rank === 1) rgStart(sp, 'n1', G('Numéro 1 mondial', 'Numéro 1 mondiale'));
  else if (sp.reigns && sp.reigns.n1) { rgEnd(sp, 'n1'); say(G(`Tu perds ta place de numéro 1 mondial. Tu redescends au rang ${sp.rank}.`, `Tu perds ta place de numéro 1 mondiale. Tu redescends au rang ${sp.rank}.`), 'b', SP[sp.id].n); }
})(sportYear);
retireSport = (orig => function () { const sp = S.p.sport; if (sp && sp.reigns) Object.keys(sp.reigns).forEach(k => rgEnd(sp, k)); return orig.apply(this, arguments); })(retireSport);
