/* ===== GALÈRE — Défis et records : progression entre les vies ===== */
const META_KEY = 'galere-meta-v1';
const Meta = { done: {}, rec: { richest: 0, longest: 0, kids: 0, countries: 0, fame: 0 }, loaded: false };
function metaLoad() {
  if (Meta.loaded) return;
  Meta.loaded = true;
  try {
    const t = localStorage.getItem(META_KEY);
    if (t) { const d = JSON.parse(t); if (d) { Meta.done = d.done || {}; Meta.rec = Object.assign({ richest: 0, longest: 0, kids: 0, countries: 0, fame: 0 }, d.rec || {}); } }
  } catch (e) { }
}
function metaSave() { try { localStorage.setItem(META_KEY, JSON.stringify({ done: Meta.done, rec: Meta.rec })); } catch (e) { } }

const CHALLENGES = [
  { cat: 'Argent & Carrière', id: 'million', n: 'Premier million', d: 'Atteindre un patrimoine net d\'1 000 000 €', ok: p => netWorth() >= 1000000 },
  { cat: 'Argent & Carrière', id: 'multimillion', n: 'Multimillionnaire', d: 'Atteindre un patrimoine net de 10 000 000 €', ok: p => netWorth() >= 10000000 },
  { cat: 'Argent & Carrière', id: 'magnat', n: 'Magnat', d: 'Faire grossir une entreprise jusqu\'à en faire un empire', ok: p => !!p.flags.magnat },
  { cat: 'Argent & Carrière', id: 'rebond', n: 'Phénix', d: 'Faire faillite, puis rebondir avec plus de 500 000 € de patrimoine', ok: p => !!p.flags.failli && netWorth() >= 500000 },
  { cat: 'Argent & Carrière', id: 'diplome', n: 'Tête bien pleine', d: 'Décrocher un master, une école de commerce ou la médecine', ok: p => EDU_RANK[p.degree] >= 4 },
  { cat: 'Argent & Carrière', id: 'serial', n: 'Entrepreneur en série', d: 'Fonder au moins 3 entreprises dans sa vie', ok: p => (p.cos || []).length >= 3 },
  { cat: 'Famille & Amour', id: 'nombreuse', n: 'Famille nombreuse', d: 'Avoir au moins 6 enfants', ok: p => rels('kid').length >= 6 },
  { cat: 'Famille & Amour', id: 'clan', n: 'Clan au complet', d: 'Avoir au moins 15 proches vivants dans sa famille', ok: p => rels('parent|sib|gp|au|cousin|kid|spouse|inlaw').length >= 15 },
  { cat: 'Famille & Amour', id: 'amour25', n: 'Amour increvable', d: 'Rester marié·e au·à la même personne pendant 25 ans', ok: p => { const s = rels('spouse')[0]; return !!s && s.yrs >= 25; } },
  { cat: 'Famille & Amour', id: 'artichaut', n: 'Cœur d\'artichaut', d: 'Avoir eu au moins 6 amoureux·ses dans sa vie', ok: p => p.lovers >= 6 },
  { cat: 'Famille & Amour', id: 'dynastie', n: 'Dynastie', d: 'Atteindre la 3e génération d\'une même lignée (« Refaire cette vie »)', ok: p => p.gen >= 3 },
  { cat: 'Monde', id: 'globetrotteur', n: 'Globe-trotteur', d: 'Avoir vécu dans au moins 5 pays différents', ok: p => p.lived.length >= 5 },
  { cat: 'Monde', id: 'tourdumonde', n: 'Tour du monde', d: 'Avoir vécu dans au moins 15 pays différents', ok: p => p.lived.length >= 15 },
  { cat: 'Monde', id: 'polyglotte', n: 'Polyglotte', d: 'Parler au moins 4 langues', ok: p => p.langs.length >= 4 },
  { cat: 'Monde', id: 'doublenat', n: 'Double nationalité', d: 'Avoir au moins 2 nationalités', ok: p => p.cits.length >= 2 },
  { cat: 'Monde', id: 'citoyendumonde', n: 'Citoyen du monde', d: 'Avoir au moins 4 nationalités', ok: p => p.cits.length >= 4 },
  { cat: 'Pouvoir & Crime', id: 'monarque', n: 'Couronné·e', d: 'Devenir toi-même monarque régnant', ok: p => typeof isMonarch === 'function' && isMonarch() },
  { cat: 'Pouvoir & Crime', id: 'sangbleu', n: 'Sang bleu', d: 'Appartenir à une famille royale', ok: p => typeof isRoyal === 'function' && isRoyal() },
  { cat: 'Pouvoir & Crime', id: 'putsch', n: 'Putschiste', d: 'Prendre le pouvoir par un coup d\'État', ok: p => !!p.flags.coupOk },
  { cat: 'Pouvoir & Crime', id: 'parrain', n: 'Parrain', d: 'Devenir le·la parrain·marraine d\'une organisation criminelle', ok: p => !!p.flags.parrain },
  { cat: 'Pouvoir & Crime', id: 'baron', n: 'Baron de la drogue', d: 'Prendre la tête d\'un réseau de trafic', ok: p => !!p.flags.baron },
  { cat: 'Pouvoir & Crime', id: 'chefetat', n: 'Chef d\'État', d: 'Accéder au sommet d\'une carrière politique', ok: p => p.pol && p.pol.maxL >= 7 },
  { cat: 'Corps & Esprit', id: 'centenaire', n: 'Centenaire', d: 'Atteindre 100 ans', ok: p => p.age >= 100 },
  { cat: 'Corps & Esprit', id: 'cerveau', n: 'Cerveau', d: 'Combiner un diplôme supérieur et une grande intelligence', ok: p => EDU_RANK[p.degree] >= 4 && p.st.smarts > 80 },
  { cat: 'Corps & Esprit', id: 'legende', n: 'Légende du sport', d: 'Devenir une légende dans sa discipline sportive', ok: p => !!p.flags.legend },
  { cat: 'Corps & Esprit', id: 'bienheureux', n: 'Bienheureux·se', d: 'Atteindre 85 de bonheur', ok: p => p.st.happy > 85 },
  { cat: 'Fun & Absurde', id: 'artiste', n: 'Artiste culte', d: 'Devenir une référence artistique (réputation 80+)', ok: p => p.art && p.art.rep >= 80 },
  { cat: 'Fun & Absurde', id: 'resistant', n: 'Résistant·e', d: 'Entrer dans la résistance en temps de guerre', ok: p => !!p.flags.resistant },
  { cat: 'Fun & Absurde', id: 'ballondor', n: 'Ballon d\'or', d: 'Remporter la plus haute distinction du foot', ok: p => !!p.flags.ballon },
  { cat: 'Fun & Absurde', id: 'tempsvoyage', n: 'Voyageur·se temporel·le', d: '???', ok: p => !!p.flags.tj }
];

function checkChallenges() {
  metaLoad();
  const p = S && S.p; if (!p) return [];
  const newly = [];
  for (const c of CHALLENGES) {
    if (Meta.done[c.id]) continue;
    try { if (c.ok(p)) { Meta.done[c.id] = 1; newly.push(c); } } catch (e) { }
  }
  if (newly.length) metaSave();
  return newly;
}
function updateRecords() {
  metaLoad();
  const p = S && S.p; if (!p) return;
  const w = netWorth(), r = Meta.rec;
  let changed = false;
  if (w > r.richest) { r.richest = w; changed = true; }
  if (p.age > r.longest) { r.longest = p.age; changed = true; }
  const k = rels('kid').length; if (k > r.kids) { r.kids = k; changed = true; }
  if (p.lived.length > r.countries) { r.countries = p.lived.length; changed = true; }
  if ((p.fame || 0) > r.fame) { r.fame = p.fame || 0; changed = true; }
  if (changed) metaSave();
}
