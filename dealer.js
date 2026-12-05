/* ===== GALÈRE v5.31 — le mode dealer : du guetteur au baron (territoires, équipe, produits, filières, blanchiment, flics achetés) ===== */
/* Se greffe sur le réseau existant (crime.js : p.deal, rôles par époque, dettes, rivaux, balances) sans le remplacer.
   Version jeu, narrative : aucune « recette », tout est abstrait en marges, risques et réputation.
   p.deal.(ajouts) = { team: [{n, nick, role, loy, sk}], terr: [{n, pts, cont}], prods: [ids], cut, routes: [{id, y}], lab, fronts: [{id, n}], flics, lawyer, wars, baron } */
const DL_NICKS = ['« Le Hibou »', '« Petit Prince »', '« Tonton »', '« La Fouine »', '« Biscotte »', '« Grand Sourire »', '« Le Chimiste »', '« Mamadou la Science »', '« Kiki »', '« Le Comptable »', '« P\'tit Loup »', '« La Mule »', '« Bébé »', '« Le Docteur »', '« Zizou »', '« Rambo »'];
const DL_ROLES = { guet: 'guetteur', vend: 'vendeur', nour: 'nourrice', lieut: 'lieutenant', chim: 'chimiste', compt: 'comptable', porte: 'porteur' };
const dlPointEra = () => { const K = dealKind(); return !!K && K.from >= 1970; };
const dlTerrW = () => dlPointEra() ? 'quartier' : 'route';
function dlTerrName() {
  const p = S.p, v = p.city.replace(/ \(.*\)$/, '');
  if (dlPointEra()) return pick([`la cité des ${pick(['Tilleuls', 'Lilas', 'Peupliers', 'Bleuets', 'Mimosas', 'Pyramides', 'Courtillières', 'Musiciens'])}`, `le quartier de la Gare`, `le centre-ville de ${v}`, `les tours ${pick(['Nord', 'Sud', 'Aillaud', 'du Parc'])}`, `la Zup de ${v}`, `le quartier ${pick(['Saint-Jean', 'Pasteur', 'Jaurès', 'des Halles', 'du Canal'])}`, `les bars de nuit de ${v}`]);
  return pick(['le col de montagne', 'le sentier des douaniers', 'la route de la côte', 'le passage de la rivière', 'les auberges de la vallée', 'le port de pêche', `les faubourgs de ${v}`]);
}
const DL_PRODS = [
  { id: 'herbe', n: 'Cannabis', from: 1970, mg: 1, h: 1, od: 0 },
  { id: 'hero', n: 'Héroïne', from: 1970, to: 2005, mg: 1.6, h: 1.5, od: .12 },
  { id: 'coke', n: 'Cocaïne', from: 1975, mg: 1.8, h: 1.6, od: .05 },
  { id: 'ecsta', n: 'Ecstasy', from: 1990, mg: 1.4, h: 1.2, od: .04 },
  { id: 'crack', n: 'Crack', from: 1990, mg: 1.5, h: 1.9, od: .1 },
  { id: 'synth', n: 'Drogues de synthèse', from: 2010, mg: 1.7, h: 1.4, od: .1 },
  { id: 'patch', n: 'Patchs de bonheur', from: 2040, mg: 1.5, h: 1.2, od: .05 }
];
const DL_ROUTES = [
  { id: 'gofast', n: 'Go-fast depuis l\'Espagne', from: 1985, cost: 120000, vol: 1, risk: .18 },
  { id: 'port', n: 'Conteneurs par le port', from: 1975, cost: 300000, vol: 2.5, risk: .14 },
  { id: 'mules', n: 'Mules à l\'aéroport', from: 1975, cost: 80000, vol: .6, risk: .25 },
  { id: 'voilier', n: 'Voilier depuis les Antilles', from: 1975, cost: 200000, vol: 1.6, risk: .16 },
  { id: 'drone', n: 'Drones de livraison', from: 2030, cost: 250000, vol: 1.4, risk: .1 }
];
const DL_FRONTS = [
  { id: 'kebab', n: 'un snack-kebab', from: 1985, cost: 60000, cap: 50000 }, { id: 'laverie', n: 'une laverie automatique', from: 1970, cost: 50000, cap: 40000 },
  { id: 'barber', n: 'un salon de coiffure', from: 1950, cost: 45000, cap: 35000 }, { id: 'chicha', n: 'un bar à chicha', from: 2000, cost: 90000, cap: 80000 },
  { id: 'garage', n: 'un garage auto', from: 1930, cost: 120000, cap: 100000 }, { id: 'sci', n: 'une société immobilière', from: 1960, cost: 400000, cap: 350000 },
  { id: 'crypto', n: 'des plateformes crypto', from: 2015, cost: 250000, cap: 300000 }, { id: 'auberge', n: 'une auberge', from: 1600, to: 1949, cost: 30000, cap: 25000 },
  { id: 'bistrot', n: 'un bistrot', from: 1850, to: 1990, cost: 40000, cap: 30000 }
];
function dlEnsure(d) {
  if (!d) return d;
  d.team = d.team || []; d.terr = d.terr || []; d.prods = d.prods || (dlPointEra() ? ['herbe'] : []); d.cut = d.cut || 'normale';
  d.routes = d.routes || []; d.fronts = d.fronts || []; d.flics = d.flics || 0; d.wars = d.wars || 0;
  /* l'équipe nommée suit le compteur d.crew du réseau d'origine */
  while (d.team.length < d.crew) d.team.push(dlNewMember(d.lvl >= 2 && d.team.length === 0 ? 'lieut' : null));
  if (d.team.length > d.crew) d.team.length = d.crew;
  /* les points de deal se rangent dans des territoires */
  const tot = d.terr.reduce((t, x) => t + x.pts, 0), want = d.lvl >= 2 ? (d.pts || 1) : 0;
  if (want > tot) { if (!d.terr.length) d.terr.push({ n: dlTerrName(), pts: 0, cont: 60 }); d.terr[0].pts += want - tot; }
  return d;
}
function dlNewMember(role) {
  const x = npc(pick(['M', 'M', 'M', 'F']), 15, 35), used = new Set((S.p.deal && S.p.deal.team || []).map(m => m.nick));
  const nick = DL_NICKS.find(n => !used.has(n) && chance(.3)) || pick(DL_NICKS);
  return { n: x.first, nick, role: role || pick(dlPointEra() ? ['guet', 'vend', 'vend', 'porte'] : ['porte', 'porte', 'vend']), loy: rnd(45, 80), sk: rnd(20, 70) };
}
const dlProd = id => DL_PRODS.find(x => x.id === id);
function dlMult(d) {
  dlEnsure(d);
  let m = 1;
  if (d.prods.length) m *= d.prods.reduce((t, id) => t + (dlProd(id) ? dlProd(id).mg : 1), 0) / Math.max(1, d.prods.length) * (1 + (d.prods.length - 1) * .25);
  m *= d.cut === 'pure' ? .85 : d.cut === 'coupee' ? 1.25 : 1;
  if (d.terr.length) m *= .7 + d.terr.reduce((t, x) => t + x.cont, 0) / d.terr.length / 200;
  m *= 1 + d.routes.length * .35 + (d.lab ? .3 : 0);
  return m;
}
function dlHeatMult(d) {
  let h = d.prods.length ? Math.max(...d.prods.map(id => dlProd(id) ? dlProd(id).h : 1)) : 1;
  return h * (1 + d.routes.length * .15) * (d.lab ? 1.2 : 1);
}
const dlLoyAvg = d => d.team.length ? Math.round(d.team.reduce((t, m) => t + m.loy, 0) / d.team.length) : 0;

/* ---------- Chaque année ---------- */
function dealerYear(d) {
  const p = S.p; dlEnsure(d);
  const y = yearNow(), cs = crimState();
  /* flics achetés et avocat : la pression retombe */
  if (d.flics) { cs.heat = Math.max(0, cs.heat - d.flics * 4); cs.enq = Math.max(0, cs.enq - d.flics * 3); const c = Math.round(d.flics * 15000 * crimeScale()); payDirtyFirst(c); }
  if (d.lawyer) payDirtyFirst(Math.round(25000 * crimeScale()));
  /* flic ripou : le joueur est lui-même dans la police */
  if (p.job && proOf(p.job) === 'cop') { cs.heat = Math.max(0, cs.heat - 10); const pc = proEnsure(p.job); if (chance(.25)) { pc.corrupt = (pc.corrupt || 0) + 1; } if (chance(.15)) queue('cop_ripou'); }
  /* blanchiment */
  let wash = 0;
  for (const f of d.fronts) { const F = DL_FRONTS.find(x => x.id === f.id); const l = Math.min(p.dirty || 0, Math.round(F.cap * crimeScale())); if (l > 0) { p.dirty -= l; wash += Math.round(l * .85); } }
  if (wash) { fx({ money: wash }); say(`Tes commerces ont « blanchi » ${fmt(wash)} cette année : de l'argent sale devenu propre, déclaré au fisc comme des kebabs et des coupes de cheveux.`, 'n', 'Réseau'); }
  if (d.fronts.length && y >= 1990 && chance(.06 * d.fronts.length)) queue('audit');
  /* filières d'import */
  for (const r of d.routes) { const R0 = DL_ROUTES.find(x => x.id === r.id); if (chance(R0.risk - d.flics * .02)) { queue('deal_cargo', { n: R0.n }); break; } }
  /* labo clandestin */
  if (d.lab && chance(.08)) queue('deal_labo');
  /* équipe : la loyauté s'use, surtout quand l'argent rentre mal ou qu'on prend des risques */
  for (const m of d.team) m.loy = clamp(m.loy + rnd(-8, 4) + (d.cut === 'coupee' ? -1 : 0));
  const weak = d.team.filter(m => m.loy < 30);
  if (weak.length && chance(.35)) queue('deal_trahison', { i: d.team.indexOf(pick(weak)) });
  /* territoires : les rivaux tâtent les quartiers mal tenus */
  for (const t of d.terr) t.cont = clamp(t.cont + rnd(-6, 3) + Math.min(6, d.team.filter(m => m.role === 'lieut').length * 3));
  const soft = d.terr.filter(t => t.cont < 40);
  if (soft.length && chance(.4)) queue('deal_war', { n: pick(soft).n });
  /* surdoses : coupe et produits durs */
  const od = d.prods.reduce((t, id) => t + (dlProd(id) ? dlProd(id).od : 0), 0) * (d.cut === 'coupee' ? 1.6 : d.cut === 'pure' ? .6 : 1);
  if (od && chance(od / 3)) queue('deal_od');
  if (d.lvl >= 4 && chance(.12)) queue('deal_cartel');
  if (d.flics && chance(.12)) queue('deal_indic');
}
function dealerRows(d) {
  dlEnsure(d);
  let h = '';
  if (d.terr.length) h += kv(dlPointEra() ? 'Territoires' : 'Routes', esc(d.terr.map(t => `${t.n} (${t.pts} pt${t.pts > 1 ? 's' : ''}, contrôle ${t.cont})`).join(' · ')));
  if (d.team.length) h += kv('Loyauté de l\'équipe', `${dlLoyAvg(d)}/100${d.team.some(m => m.role === 'lieut') ? ` · lieutenant : ${esc(d.team.find(m => m.role === 'lieut').nick)}` : ''}`);
  if (d.prods.length) h += kv('Produits', esc(d.prods.map(id => dlProd(id) ? dlProd(id).n : id).join(', ')) + ` · ${d.cut === 'pure' ? 'qualité premium' : d.cut === 'coupee' ? 'très coupé' : 'coupe normale'}`);
  if (d.routes.length) h += kv('Filières d\'import', esc(d.routes.map(r => DL_ROUTES.find(x => x.id === r.id).n).join(', ')));
  if (d.lab) h += kv('Labo clandestin', 'en activité');
  if (d.fronts.length) h += kv('Commerces de façade', esc(d.fronts.map(f => f.n).join(', ')));
  if (d.flics) h += kv('Flics achetés', d.flics);
  if (d.lawyer) h += kv('Avocat du réseau', esc(d.lawyer));
  if (d.baron) h += kv('Statut', '<b>Baron</b>');
  return h;
}

/* ---------- Actions ---------- */
function dealerActions(d) {
  const p = S.p, y = yearNow(), L = []; dlEnsure(d);
  const cash = () => p.money + (p.dirty || 0);
  const buy = c => { if (cash() < c) return `Il te faut ${fmt(c)}.`; payDirtyFirst(c); return null; };
  if (d.lvl >= 2) L.push({ n: dlPointEra() ? 'Tes territoires' : 'Tes routes', d: `${d.terr.length} ${dlTerrW()}${d.terr.length > 1 ? 's' : ''} · renforcer, attaquer`, ic: 'globe', menu: () => {
    const M = d.terr.map(t => ({ n: `Renforcer ${t.n}`, d: `Contrôle ${t.cont}/100 · ${fmt(Math.round(15000 * crimeScale()))}`, ic: 'shield', run: () => {
      if (lim('dl_renf', 2)) return ['Tes gars ont déjà assez tourné cette année.', 'x'];
      const e = buy(Math.round(15000 * crimeScale())); if (e) return [e, 'x'];
      t.cont = clamp(t.cont + rnd(12, 25)); heat(3, dealCops()); return [`Plus de monde, plus de guetteurs, des horaires carrés : ${t.n} est bien tenu.`, 'g'];
    } }));
    M.push({ n: dlPointEra() ? 'Prendre un nouveau quartier' : 'Ouvrir une nouvelle route', d: 'À une équipe rivale. Ça peut très mal finir', danger: 1, ic: 'skull', run: () => {
      if (lim('dl_war', 1)) return ['Une guerre par an, c\'est déjà une de trop.', 'x'];
      const force = d.team.length * 6 + d.team.reduce((t, m) => t + m.sk, 0) / 10 + d.rep / 2;
      d.wars++; heat(12, dealCops());
      if (chance(Math.min(.85, .25 + force / 150))) { const n = dlTerrName(); d.terr.push({ n, pts: 1, cont: rnd(35, 55) }); d.pts = (d.pts || 1) + 1; d.rep = clamp(d.rep + 8); return [`Tu prends ${n}. L'équipe d'en face a plié bagage. Ton nom circule.`, 'big']; }
      if (d.team.length && chance(.4)) { const m = d.team.splice(rnd(0, d.team.length - 1), 1)[0]; d.crew = d.team.length; return [`L'attaque tourne mal : ${m.nick} y reste. Ton équipe t'en veut, la police aussi.`, 'b']; }
      if (chance(.08)) { die('lors d\'une guerre de territoire.'); return ['…', 'b']; }
      fx({ health: -rnd(10, 25) }); return ['Repoussé·e. Tu repars avec des points de suture et une réputation entamée.', 'b'];
    } });
    return M;
  } });
  if (d.team.length) L.push({ n: 'Ton équipe', d: `${d.team.length} personne${d.team.length > 1 ? 's' : ''} · loyauté ${dlLoyAvg(d)}/100`, ic: 'users', menu: () => d.team.map(m => ({ n: `${m.nick} (${m.n})`, d: `${DL_ROLES[m.role]} · loyauté ${m.loy} · talent ${m.sk}`, ic: 'users', menu: () => [
    { n: 'Augmenter sa part', d: fmt(Math.round(5000 * crimeScale())), run: () => { const e = buy(Math.round(5000 * crimeScale())); if (e) return [e, 'x']; m.loy = clamp(m.loy + rnd(15, 25)); return [`${m.nick} empoche sa prime avec un grand sourire. Il ou elle est à toi… pour l'instant.`, 'g']; } },
    m.role !== 'lieut' ? { n: 'En faire ton lieutenant', d: 'Tient les points, calme les rivaux', run: () => { d.team.filter(x => x.role === 'lieut').forEach(x => { x.role = 'vend'; x.loy = clamp(x.loy - 20); }); m.role = 'lieut'; m.loy = clamp(m.loy + 15); return [`${m.nick} devient ton bras droit.${d.team.length > 1 ? ' L\'ancien lieutenant fait la tête.' : ''}`, 'n']; } } : null,
    dlPointEra() && y >= 1990 && m.role !== 'chim' ? { n: 'Lui confier le labo', d: 'Si tu en montes un', run: () => { m.role = 'chim'; return [`${m.nick} sera ton « chimiste ».`, 'n']; } } : null,
    { n: 'L\'écarter du réseau', danger: 1, run: () => { d.team.splice(d.team.indexOf(m), 1); d.crew = d.team.length; if (m.loy < 35 && chance(.4)) { heat(15, dealCops()); return [`${m.nick} part fâché·e… et va tout raconter aux enquêteurs.`, 'b']; } return [`${m.nick} est écarté·e. Le reste de l'équipe a compris le message.`, 'n']; } }
  ].filter(Boolean) })) });
  if (dlPointEra() && d.lvl >= 1) L.push({ n: 'Tes produits', d: d.prods.map(id => dlProd(id) ? dlProd(id).n : id).join(', ') || 'Aucun', ic: 'bag2', menu: () => {
    const M = DL_PRODS.filter(x => y >= x.from && (!x.to || y <= x.to)).map(x => ({ n: `${d.prods.includes(x.id) ? 'Arrêter' : 'Ajouter'} : ${x.n}`, d: `marge ×${x.mg} · pression ×${x.h}${x.od >= .1 ? ' · surdoses fréquentes' : ''}`, run: () => {
      if (d.prods.includes(x.id)) { if (d.prods.length === 1) return ['Il faut bien vendre quelque chose.', 'x']; d.prods = d.prods.filter(z => z !== x.id); return [`Tu arrêtes : ${x.n.toLowerCase()}.`, 'n']; }
      if (d.prods.length >= 1 + Math.floor(d.lvl / 2)) return ['Ton réseau n\'est pas assez gros pour plus de produits.', 'x'];
      d.prods.push(x.id); return [`Ton réseau se met à la ${x.n.toLowerCase()}. Plus d'argent, plus d'attention.`, 'n'];
    } }));
    M.push({ n: 'Qualité de la marchandise', d: 'Premium, normale ou très coupée', menu: () => [
      { n: 'Qualité premium', d: 'Moins de marge, clients fidèles, moins de drames', run: () => { d.cut = 'pure'; d.rep = clamp(d.rep + 3); return ['Ta marchandise a la réputation d\'être « la meilleure de la ville ».', 'g']; } },
      { n: 'Coupe normale', run: () => { d.cut = 'normale'; return ['Ni plus ni moins que les autres.', 'n']; } },
      { n: 'Très coupée', d: 'Marge énorme, clients furieux, surdoses', danger: 1, run: () => { d.cut = 'coupee'; d.rep = clamp(d.rep - 4); return ['Tu coupes au maximum. Les billets s\'empilent, les plaintes aussi.', 'n']; } }] });
    return M;
  } });
  if (dlPointEra() && d.lvl >= 4) L.push({ n: 'Filières d\'import', d: d.routes.length ? `${d.routes.length} active(s)` : 'Faire venir la marchandise toi-même', ic: 'boat', menu: () => DL_ROUTES.filter(r => y >= r.from && !d.routes.some(x => x.id === r.id)).map(r => ({ n: r.n, d: `${fmt(Math.round(r.cost * crimeScale()))} · volume ×${r.vol} · risque de saisie ${Math.round(r.risk * 100)} %/an`, ic: 'boat', run: () => {
    const e = buy(Math.round(r.cost * crimeScale())); if (e) return [e, 'x'];
    d.routes.push({ id: r.id, y }); heat(8, dealCops()); return [`Nouvelle filière : ${lc1(r.n)}. Tu ne dépends plus des grossistes, et tu joues désormais dans la cour des grands.`, 'big'];
  } })) });
  if (dlPointEra() && d.lvl >= 3 && y >= 1990 && !d.lab) L.push({ n: 'Monter un labo clandestin', d: `${fmt(Math.round(150000 * crimeScale()))} · marge en hausse, risques aussi`, ic: 'fire', danger: 1, run: () => { const e = buy(Math.round(150000 * crimeScale())); if (e) return [e, 'x']; d.lab = 1; heat(10, dealCops()); return ['Un hangar loué sous un faux nom, des ventilateurs, des fenêtres masquées. Ton labo tourne.', 'big']; } });
  if (d.lvl >= 2) L.push({ n: 'Blanchir ton argent', d: d.fronts.length ? `${d.fronts.length} commerce(s) de façade` : 'Acheter des commerces de façade', ic: 'coin', menu: () => DL_FRONTS.filter(f => y >= f.from && (!f.to || y <= f.to) && !d.fronts.some(x => x.id === f.id)).map(f => ({ n: `Racheter ${f.n}`, d: `${fmt(Math.round(f.cost * crimeScale()))} · blanchit jusqu'à ${fmt(Math.round(f.cap * crimeScale()))}/an`, ic: 'coin', run: () => {
    const e = buy(Math.round(f.cost * crimeScale())); if (e) return [e, 'x']; d.fronts.push({ id: f.id, n: f.n }); return [`Tu rachètes ${f.n} via un prête-nom. Officiellement, tu es commerçant·e.`, 'g'];
  } })) });
  if (d.lvl >= 2) L.push({ n: 'Acheter un flic', d: `${d.flics} acheté(s) · ${fmt(Math.round(40000 * crimeScale()))} + une enveloppe chaque année`, ic: 'shield', run: () => {
    if (lim('dl_flic', 1)) return ['Tu as déjà approché quelqu\'un cette année. Prudence.', 'x'];
    const e = buy(Math.round(40000 * crimeScale())); if (e) return [e, 'x'];
    if (chance(.2)) { heat(25, dealCops()); return arrest(dealRole(d).y, 'Le policier que tu voulais acheter portait un micro. Tentative de corruption, et tout le reste.', 'corruption'); }
    d.flics++; return [pick(['Un brigadier endetté accepte de « regarder ailleurs » et de te prévenir des descentes.', 'Un enquêteur des stups te renseignera désormais. Ça coûte cher, mais ça rapporte gros.']), 'n'];
  } });
  if (d.lvl >= 2 && !d.lawyer) L.push({ n: 'Payer un avocat du réseau', d: `${fmt(Math.round(25000 * crimeScale()))}/an · un ténor si tu tombes`, ic: 'gavel', run: () => { const n = `Maître ${npc(null, 40, 70).last}`; d.lawyer = n; return [`${n} devient l'avocat attitré du réseau. Si quelqu'un tombe, il sera là, tarif « tout compris ».`, 'g']; } });
  return L;
}

/* ---------- Événements ---------- */
const dlOn = s => !!s.p.deal && !s.p.prison;
ev({ id: 'deal_trahison', title: 'Trahison', if: dlOn,
  t: (s, c) => { const m = s.p.deal.team[c.i]; return m ? `${m.nick} se comporte bizarrement : la caisse est souvent courte, et on l'a vu·e parler avec ${pick(['un inconnu en civil', 'l\'équipe rivale', 'un journaliste'])}.` : 'Quelqu\'un dans ton équipe joue double jeu.'; },
  c: [
    ['Le confronter', (s, c) => { const d = s.p.deal, m = d.team[c.i]; if (!m) return ['Fausse alerte.', 'n']; if (chance(.5)) { m.loy = clamp(m.loy + 25); return [`${m.nick} jure sur sa mère, rend l'argent et reprend son poste. Plus droit qu'avant.`, 'n']; } d.team.splice(c.i, 1); d.crew = d.team.length; heat(18, dealCops()); return [`${m.nick} disparaît dans la nuit… et ton nom apparaît dans un procès-verbal le lendemain.`, 'b']; }],
    ['L\'acheter (grosse prime)', (s, c) => { const d = s.p.deal, m = d.team[c.i]; if (!m) return ['Fausse alerte.', 'n']; payDirtyFirst(Math.round(15000 * crimeScale())); m.loy = clamp(m.loy + 35); return [`Une grosse enveloppe, et ${m.nick} redevient fidèle. Pour combien de temps ?`, 'n']; }],
    ['L\'écarter sans bruit', (s, c) => { const d = s.p.deal, m = d.team[c.i]; if (!m) return ['Fausse alerte.', 'n']; d.team.splice(c.i, 1); d.crew = d.team.length; d.team.forEach(x => x.loy = clamp(x.loy + 5)); return [`${m.nick} est mis·e à l'écart. Le reste de l'équipe filera droit un moment.`, 'n']; }]
  ] });
ev({ id: 'deal_war', title: 'Guerre de territoire', if: dlOn,
  t: (s, c) => `Une équipe rivale veut ${c.n}. Coups de pression, guetteurs agressés, rumeurs de représailles.`,
  c: [
    ['Riposter', (s, c) => { const d = s.p.deal, t = d.terr.find(x => x.n === c.n); heat(12, dealCops()); if (chance(.35 + d.team.length * .04 + d.rep / 300)) { if (t) t.cont = clamp(t.cont + 25); d.rep = clamp(d.rep + 6); return [`Tu tiens ${c.n}. Les rivaux reculent.`, 'g']; } if (t) { d.terr = d.terr.filter(x => x !== t); d.pts = Math.max(1, (d.pts || 1) - t.pts); } if (d.team.length && chance(.35)) { const m = d.team.pop(); d.crew = d.team.length; return [`Tu perds ${c.n}, et ${m.nick} dans la bataille.`, 'b']; } return [`Tu perds ${c.n}.`, 'b']; }],
    ['Négocier un partage', (s, c) => { const d = s.p.deal, t = d.terr.find(x => x.n === c.n); if (t) { t.pts = Math.max(1, t.pts - 1); t.cont = 50; } d.rep = clamp(d.rep - 5); return ['Vous coupez le secteur en deux. Ton équipe te trouve mou ou molle.', 'n']; }],
    ['Lâcher ce territoire', (s, c) => { const d = s.p.deal, t = d.terr.find(x => x.n === c.n); if (t) { d.terr = d.terr.filter(x => x !== t); d.pts = Math.max(1, (d.pts || 1) - t.pts); } d.rep = clamp(d.rep - 8); return [`Tu abandonnes ${c.n}. Moins de risques, moins d'argent.`, 'n']; }]
  ] });
ev({ id: 'deal_cargo', title: 'La cargaison', if: dlOn,
  t: (s, c) => `Ton contact t'appelle, paniqué : la livraison par ${lc1(c.n)} est bloquée. Les douaniers ont peut-être été renseignés.`,
  c: [
    ['Tout abandonner tout de suite', (s, c) => { const d = s.p.deal, loss = Math.round(dealRole(d).inc * .3 * crimeScale()); d.debt += loss; d.debtY = d.debtY || yearNow(); return [`Tu laisses la marchandise. Pas d'arrestation, mais ${fmt(loss)} de dette envers tes fournisseurs.`, 'b']; }],
    ['Tenter de la récupérer', (s, c) => { const d = s.p.deal; if (chance(.5)) { fx({ dirty: Math.round(dealRole(d).inc * .25 * crimeScale()) }); return ['Ton équipe récupère tout au nez et à la barbe des douaniers.', 'big']; } heat(25, dealCops()); d.routes = d.routes.filter(r => DL_ROUTES.find(x => x.id === r.id).n !== c.n); return ['Saisie record au journal de 20 h. La filière est grillée et les enquêteurs remontent la piste.', 'b']; }]
  ] });
ev({ id: 'deal_labo', title: 'Le labo', if: s => dlOn(s) && !!s.p.deal.lab,
  t: () => 'Une odeur suspecte autour de ton hangar. Les voisins se plaignent, et ton « chimiste » a l\'air nerveux.',
  c: [
    ['Fermer et déménager le labo', s => { s.p.deal.lab = 0; heat(-5); return ['Tu démontes tout en une nuit. Il faudra en remonter un ailleurs.', 'n']; }],
    ['Continuer comme si de rien n\'était', s => { if (chance(.35)) { s.p.deal.lab = 0; heat(30, dealCops()); fx({ health: -15 }); return ['Le hangar prend feu. Pompiers, police, presse. Tu t\'enfuis, brûlé·e aux mains.', 'b']; } return ['Fausse alerte. Pour cette fois.', 'n']; }]
  ] });
ev({ id: 'deal_cartel', title: 'Le cartel', if: s => dlOn(s) && s.p.deal.lvl >= 4,
  t: () => 'Un émissaire d\'un grand cartel étranger te propose une alliance : leurs volumes, ton réseau. En échange, tu leur appartiens un peu.',
  c: [
    ['Accepter l\'alliance', s => { const d = s.p.deal; d.baron = 1; s.p.flags.baron = 1; d.rep = clamp(d.rep + 15); fx({ dirty: Math.round(dealRole(d).inc * .5 * crimeScale()) }); heat(15, dealCops()); return ['Tu deviens leur homme ou leur femme en Europe. Te voilà baron. Il n\'y a plus de marche arrière possible.', 'big']; }],
    ['Refuser poliment', s => { if (chance(.2)) { fx({ health: -20 }); return ['On ne dit pas non au cartel. Ta voiture explose au démarrage. Tu étais à dix mètres.', 'b']; } return ['L\'émissaire repart en souriant. Tu regardes par-dessus ton épaule pendant des mois.', 'n']; }]
  ] });
ev({ id: 'deal_indic', title: 'Un coup de fil', if: s => dlOn(s) && s.p.deal.flics > 0,
  t: () => 'Ton flic acheté t\'appelle d\'une cabine : une descente est prévue chez toi dans 48 heures.',
  c: [['Tout vider et faire le ménage', s => { const cs = crimState(); cs.heat = Math.max(0, cs.heat - 25); cs.enq = Math.max(0, cs.enq - 25); return ['Le jour J, les enquêteurs trouvent un appartement impeccable et une plante verte. Rien d\'autre.', 'g']; }]] });
ev({ id: 'cop_ripou', title: 'Flic ripou', if: s => !!(s.p.deal && s.p.job && proOf(s.p.job) === 'cop'),
  t: () => 'Un collègue te regarde de travers : il a remarqué que tes « tuyaux » profitent toujours au même réseau. Le tien.',
  c: [
    ['Le mettre dans la combine', s => { const pc = proEnsure(s.p.job); pc.corrupt = (pc.corrupt || 0) + 1; payDirtyFirst(Math.round(20000 * crimeScale())); return ['Une enveloppe, une poignée de main. Vous êtes deux maintenant. C\'est deux fois plus de risques.', 'n']; }],
    ['Le faire muter', s => { const pc = proEnsure(s.p.job); if (chance(.5)) return ['Tu glisses un mot au commissaire : le collègue part dans une brigade de province. Ouf.', 'n']; pc.corrupt = (pc.corrupt || 0) + 2; queue('cop_igpn'); return ['Il ne se laisse pas faire et va voir l\'inspection générale.', 'b']; }]
  ] });
/* Côté police : tomber sur un vrai réseau */
ev({ id: 'cop_reseau', title: 'Un réseau dans le viseur', if: s => !!(s.p.job && proOf(s.p.job) === 'cop'),
  init: s => ({ own: !!s.p.deal, n: pick(['le réseau de la cité des Tilleuls', 'le réseau du « Hibou »', 'les frères D.', 'un réseau qui tient trois points de deal']) }),
  t: (s, c) => c.own ? 'Ta brigade remonte une filière… qui mène droit à TON propre réseau. Tes collègues ne savent rien. Pour l\'instant.' : `Écoutes, filatures : ta brigade a de quoi faire tomber ${c.n}.`,
  c: [
    [(s, c) => c.own ? 'Saboter l\'enquête de l\'intérieur' : 'Lancer le coup de filet', (s, c) => { const pc = proEnsure(s.p.job); if (c.own) { if (chance(.6)) { crimState().heat = Math.max(0, crimState().heat - 20); return ['Des scellés égarés, une écoute mal branchée : l\'enquête s\'enlise. Ton réseau respire.', 'n']; } pc.corrupt = (pc.corrupt || 0) + 2; queue('cop_igpn'); return ['Un collègue remarque tes « erreurs » à répétition. L\'inspection générale est saisie.', 'b']; } if (chance(.6 + pc.rep / 300)) { pc.rep = clamp(pc.rep + 12); pc.arrests += rnd(5, 15); pc.solved++; return [`Coup de filet à l'aube : ${c.n} tombe. Saisie record, conférence de presse du procureur.`, 'big']; } pc.rep = clamp(pc.rep - 3); return ['Le coup de filet tombe à plat : ils ont été prévenus. Il y a une taupe quelque part.', 'b']; }],
    [(s, c) => c.own ? 'Laisser faire et prier' : 'Accepter leur enveloppe', (s, c) => { const pc = proEnsure(s.p.job); if (c.own) { heat(20); return ['Tu ne fais rien. L\'enquête avance, et tu regardes ton propre dossier grossir.', 'b']; } pc.corrupt = (pc.corrupt || 0) + 1; fx({ dirty: Math.round(pc.base * .4) }); return ['Une enveloppe épaisse. L\'enquête piétine mystérieusement.', 'n']; }]
  ] });
