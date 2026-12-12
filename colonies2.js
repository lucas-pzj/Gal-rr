/* ===== GALÈRE v5.76 — colonies, étape 1 : les colons. Entreprises coloniales (plantations, comptoirs, mines, forêts,
   compagnies maritimes) avec gestion (agrandir, moderniser, changer de culture, cours mondiaux, gérant) et scènes ;
   la traite comme décision de vie, racontée sérieusement ; le rachat de liberté ; le chemin abolitionniste.
   Règle de ton : l'humour vise les colons, les administrateurs et le système, jamais les personnes asservies.
   Les personnes réduites en esclavage ont un prénom et une histoire ; il n'existe aucun bouton pour en acheter. ===== */
const r7Cost = k => Math.round(k * crimeScale() * C().cost);
const r7Find = id => S.p.assets.find(a => a.id === id);
const r7Biz = () => S.p.assets.filter(a => a.r7);
const r7Slav = (cc = S.p.country) => slaveryIn(cc) > 0;
const r7Cons = d => { const f = S.p.flags; f.r7cons = Math.max(-100, Math.min(100, (f.r7cons || 0) + d)); };
const r7Abol = d => { const f = S.p.flags; f.r7abol = Math.max(0, Math.min(100, (f.r7abol || 0) + d)); };
const R7_NAMES = ['Jean-Baptiste', 'Marie-Rose', 'Rosalie', 'Cyrille', 'Adélaïde', 'Moïse', 'Fanchon', 'Hippolyte', 'Zabeth', 'Toussaint', 'Céleste', 'Augustin', 'Euphrosine', 'Hilaire', 'Mathurine'];

/* ---------- Les produits et leurs cours mondiaux ---------- */
const R7_PROD = {
  sucre: { n: 'Sucre', from: 1600, to: 1975 }, cafe: { n: 'Café', from: 1700, to: 1975 }, cacao: { n: 'Cacao', from: 1660, to: 1975 }, coton: { n: 'Coton', from: 1700, to: 1975 },
  tabac: { n: 'Tabac', from: 1610, to: 1975 }, indigo: { n: 'Indigo', from: 1650, to: 1880 }, vanille: { n: 'Vanille', from: 1850, to: 1975 }, hevea: { n: 'Hévéa (caoutchouc)', from: 1880, to: 1975 },
  arachide: { n: 'Arachide', from: 1840, to: 1975 }, vigne: { n: 'Vigne', from: 1840, to: 1975 }, the: { n: 'Thé', from: 1840, to: 1975 }, banane: { n: 'Banane', from: 1900, to: 1975 },
  or: { n: 'Or', from: 1600, to: 1975, mine: 1 }, diamant: { n: 'Diamants', from: 1870, to: 1975, mine: 1 }, cuivre: { n: 'Cuivre', from: 1880, to: 1975, mine: 1 }, phosphate: { n: 'Phosphate', from: 1890, to: 1975, mine: 1 }, nickel: { n: 'Nickel', from: 1875, to: 1975, mine: 1 },
  bois: { n: 'Bois précieux', from: 1650, to: 1975, wood: 1 }
};
const R7_REG = { GP: ['sucre', 'cafe', 'indigo', 'cacao', 'banane', 'vanille'], MQ: ['sucre', 'cafe', 'cacao', 'banane'], HT: ['sucre', 'cafe', 'indigo', 'coton', 'cacao'], RE: ['sucre', 'cafe', 'vanille'],
  GF: ['sucre', 'cacao', 'or', 'bois'], JM: ['sucre', 'cafe'], BB: ['sucre'], CU: ['sucre', 'tabac', 'cafe'], BR: ['sucre', 'cafe', 'coton', 'or', 'diamant', 'cacao'], US: ['coton', 'tabac', 'sucre', 'indigo'],
  SN: ['arachide'], CI: ['cacao', 'cafe', 'bois', 'banane'], CM: ['cacao', 'cafe', 'bois', 'banane'], GA: ['bois'], CG: ['bois', 'hevea'], CD: ['hevea', 'cuivre', 'diamant', 'bois'], DZ: ['vigne', 'phosphate'],
  MA: ['phosphate', 'vigne'], TN: ['phosphate', 'vigne'], VN: ['hevea', 'the', 'cafe'], KH: ['hevea'], LA: ['bois'], MG: ['vanille', 'cafe', 'sucre'], NC: ['nickel', 'cafe'], ZA: ['or', 'diamant', 'vigne'],
  IN: ['the', 'indigo', 'coton'], LK: ['the', 'cafe'], ID: ['cafe', 'tabac', 'hevea', 'sucre'], ZW: ['tabac', 'or'], KE: ['cafe', 'the'] };
const r7Prods = (cc = S.p.country, y = yearNow()) => (R7_REG[cc] || ['sucre', 'cafe', 'coton', 'bois']).filter(k => R7_PROD[k] && y >= R7_PROD[k].from && y <= R7_PROD[k].to);
const r7Px = k => { const m = S.r7px || (S.r7px = {}); return m[k] || (m[k] = 1); };
function r7Market() {
  const m = S.r7px || (S.r7px = {}), y = yearNow(), L = [];
  for (const k of Object.keys(R7_PROD)) {
    let v = (m[k] || 1) * (1 + (R() - .5) * .3);
    if (y === 1929 || y === 1930) v *= .7;
    if (k === 'hevea' && y >= 1905 && y <= 1910) v *= 1.25; if (k === 'hevea' && y === 1913) v *= .35;
    if (k === 'sucre' && y >= 1880 && y <= 1900) v *= .95; if (k === 'cafe' && y === 1897) v *= .55;
    v = Math.max(.3, Math.min(2.5, v)); if (m[k] && v / m[k] < .7) L.push(R7_PROD[k].n); if (m[k] && v / m[k] > 1.35) L.push('+' + R7_PROD[k].n); m[k] = v;
  }
  return L;
}

/* ---------- Fonder une entreprise ---------- */
const R7_TYPES = {
  plant: { n: 'Plantation', ok: () => r7Prods().some(k => !R7_PROD[k].mine && !R7_PROD[k].wood), c: 60000, base: .1 },
  comptoir: { n: 'Maison de négoce', ok: () => yearNow() >= 1600, c: 40000, base: .09 },
  mine: { n: 'Concession minière', ok: () => r7Prods().some(k => R7_PROD[k].mine), c: 150000, base: .13 },
  foret: { n: 'Exploitation forestière', ok: () => r7Prods().some(k => R7_PROD[k].wood), c: 35000, base: .09 },
  navire: { n: 'Compagnie maritime', ok: () => yearNow() >= 1650, c: 120000, base: .08 }
};
ACTIVITIES.push({ id: 'r7_fonder', cat: 'argent', ic: 'briefcase', from: 1600, to: 1975, n: 'Fonder une entreprise coloniale', d: 'Plantation, négoce, mine, bois, navires', w: 'free',
  ok: p => p.age >= 18 && isColon() && inColony(), why: () => S.p.age < 18 ? 'Dès 18 ans' : 'Réservé aux colons, dans une colonie',
  menu: () => Object.entries(R7_TYPES).filter(([k, t]) => t.ok()).map(([k, t]) => ({ n: `${t.n} (${fmt(r7Cost(t.c))})`, d: k === 'plant' ? r7Prods().filter(x => !R7_PROD[x].mine && !R7_PROD[x].wood).map(x => R7_PROD[x].n).join(', ') : k === 'mine' ? r7Prods().filter(x => R7_PROD[x].mine).map(x => R7_PROD[x].n).join(', ') : '', run: () => r7Found(k) })) });
function r7Found(k) {
  const p = S.p, t = R7_TYPES[k], c = r7Cost(t.c); if (p.money < c) return [`Il te faut ${fmt(c)} pour te lancer.`, 'x'];
  const L = r7Prods(), prod = k === 'plant' ? L.find(x => !R7_PROD[x].mine && !R7_PROD[x].wood) : k === 'mine' ? L.find(x => R7_PROD[x].mine) : k === 'foret' ? 'bois' : null;
  fx({ money: -c });
  const place = colonyOf(p.country) ? colonyOf(p.country).n : countryName(p.country);
  const a = addAsset({ k: 'biz', n: `${t.n} (${place})`, value: c, cost: c, margin: t.base });
  a.r7 = k; a.r7prod = prod; a.r7size = 1; a.r7mod = []; a.r7ger = 0; a.r7cc = p.country;
  if (r7Slav() && (k === 'plant' || k === 'mine')) { a.r7slav = 1; a.r7ppl = [pick(R7_NAMES), pick(R7_NAMES)].filter((x, i, s) => s.indexOf(x) === i); }
  r7Margin(a);
  const pn = prod ? R7_PROD[prod].n.toLowerCase() : '';
  const txt = { plant: `Tu achètes des terres pour une plantation : ${pn}.`, comptoir: 'Tu ouvres une maison de négoce sur le port : entrepôts, registres, et des caisses qui sentent la cannelle.', mine: `Tu obtiens une concession minière : ${pn}. Le géologue jure qu'il y a un filon. Il jure beaucoup.`, foret: 'Tu obtiens une concession forestière. Des arbres centenaires, et des scieries à construire.', navire: 'Tu fondes une compagnie maritime avec un premier navire. Le capitaine a un œil de verre et beaucoup d\'histoires.' }[k];
  return [txt + (a.r7slav ? ' ' + `Sur ce domaine vivent et travaillent des personnes réduites en esclavage, dont ${a.r7ppl.join(', ')}. Désormais, leur sort dépend aussi de tes décisions.` : ''), 'big'];
}
function r7Margin(a) {
  const t = R7_TYPES[a.r7]; let m = t.base * (a.r7prod ? r7Px(a.r7prod) : 1) * (1 + (a.r7mod || []).length * .12);
  if (a.r7 === 'navire' && yearNow() >= 1869) m *= 1.15;
  if (a.r7ger) m *= .85; if (a.r7free) m *= .8; if (a.r7burn) m *= .4;
  a.margin = Math.round(m * 1000) / 1000;
}

/* ---------- Gérer son entreprise ---------- */
const R7_MOD = [
  { id: 'moulin', n: 'Moulin à vapeur', from: 1830, c: 30000, t: ['plant'] }, { id: 'rail', n: 'Voie ferrée privée', from: 1860, c: 60000, t: ['plant', 'mine', 'foret'] },
  { id: 'entrepot', n: 'Entrepôts sur le port', from: 1650, c: 20000, t: ['comptoir', 'navire'] }, { id: 'vapeur', n: 'Navire à vapeur', from: 1840, c: 80000, t: ['navire', 'comptoir'] },
  { id: 'machines', n: 'Machines modernes', from: 1900, c: 50000, t: ['plant', 'mine', 'foret'] }, { id: 'camions', n: 'Camions', from: 1920, c: 30000, t: ['plant', 'mine', 'foret', 'comptoir'] },
  { id: 'telegraphe', n: 'Télégraphe vers la métropole', from: 1870, c: 15000, t: ['comptoir', 'navire'] }
];
assetActions = (orig => a => {
  const L = orig(a); if (!a.r7) return L;
  const y = yearNow(), p = S.p;
  L.unshift({ n: 'Gérer ton entreprise', ic: 'briefcase', d: `Taille ${a.r7size}/5${a.r7prod ? ` · ${R7_PROD[a.r7prod].n} (cours ${Math.round(r7Px(a.r7prod) * 100)})` : ''}${a.r7ger ? ' · gérant' : ''}`, menu: () => {
    const M = [];
    if (a.r7size < 5) { const c = Math.round(a.value * .4); M.push({ n: `Agrandir (${fmt(c)})`, d: 'Plus de terres, plus de bras, plus de profits', run: () => { if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); a.r7size++; a.value += Math.round(c * .9); r7Margin(a); return [a.r7 === 'navire' ? 'Un navire de plus rejoint ta flotte. Le capitaine borgne a un cousin, capitaine lui aussi.' : 'Ton domaine s\'agrandit. Les registres aussi, et ton comptable a des cernes.', 'g']; } }); }
    R7_MOD.filter(m => y >= m.from && m.t.includes(a.r7) && !(a.r7mod || []).includes(m.id)).forEach(m => { const c = r7Cost(m.c); M.push({ n: `${m.n} (${fmt(c)})`, d: 'Moderniser', run: () => { if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); a.r7mod.push(m.id); a.value += Math.round(c * .7); r7Margin(a); return [`${m.n} : installé. Le rendement grimpe. Les autres colons viennent voir et repartent jaloux.`, 'g']; } }); });
    if (a.r7 === 'plant' || a.r7 === 'mine') { const opts = r7Prods(a.r7cc).filter(k => (a.r7 === 'mine') === !!R7_PROD[k].mine && !R7_PROD[k].wood && k !== a.r7prod); opts.forEach(k => M.push({ n: `${a.r7 === 'mine' ? 'Exploiter' : 'Cultiver'} : ${R7_PROD[k].n}`, d: `Cours actuel : ${Math.round(r7Px(k) * 100)}`, run: () => { const c = Math.round(a.value * .2); if (p.money < c) return [`La reconversion coûte ${fmt(c)}.`, 'x']; fx({ money: -c }); a.r7prod = k; r7Margin(a); return [`Tu arraches tout et tu replantes. Trois ans de récoltes maigres en perspective, mais tu suis le marché.`, 'n']; } })); }
    M.push({ n: a.r7ger ? 'Reprendre la gestion toi-même' : 'Confier à un gérant', d: a.r7ger ? 'Plus de profits, plus de soucis' : 'Moins d\'effort, plus de risques', run: () => { a.r7ger = a.r7ger ? 0 : 1; r7Margin(a); return [a.r7ger ? 'Tu embauches un gérant. Il a de bonnes références. Toutes signées de sa main.' : 'Tu reprends les rênes. Le gérant part avec une valise un peu trop lourde.', 'n']; } });
    if (a.r7slav && !a.r7free) M.push({ n: 'Affranchir les personnes du domaine', d: 'Les libérer toutes. Ton profit baisse, ta conscience respire', run: () => { queue('r7_affr_dom', { id: a.id }); return ['', 'q']; } });
    return M;
  } });
  L.unshift({ n: 'Passer la journée sur place', ic: 'eye', d: 'Voir de tes yeux ce qui s\'y passe', run: () => { if (lim('r7see' + a.id, 1)) return ['Tu y es déjà allé·e cette année.', 'x']; queue('r7_scene', { id: a.id }); return ['', 'q']; } });
  return L;
})(assetActions);

/* ---------- Scènes de l'entreprise ---------- */
const R7_ABOL_EMP = { FR: 1848, GB: 1834, US: 1865, NL: 1863, ES: 1886, PT: 1869, BR: 1888, DK: 1848, SE: 1847 };
function r7SK(c, a) { if (c.k) return c.k; const y = yearNow(); const L = R7_SCENES[a.r7].filter(k => (k !== 'commandeur' && k !== 'marronnage') || (a.r7slav && !a.r7free)).filter(k => k !== 'requis' || (y >= 1900 && y <= 1946 && !a.r7slav)); return c.k = pick(L); }
const R7_SCENES = {
  plant: ['cyclone', 'commandeur', 'marronnage', 'recolte'],
  comptoir: ['douane', 'concurrent', 'fraude'],
  mine: ['filon', 'accident', 'requis'],
  foret: ['chantier', 'fievre'],
  navire: ['naufrage', 'route', 'mutinerie']
};
ev({ id: 'r7_scene', title: 'Ton entreprise',
  t: (s, c) => { const a = r7Find(c.id); if (!a) return 'Ton entreprise.'; r7SK(c, a); const nm = (a.r7ppl || [])[0] || pick(R7_NAMES);
    return ({
      cyclone: 'Un cyclone ravage l\'île en une nuit. Les champs sont couchés, le toit du moulin est parti, et l\'eau monte dans les cases.',
      commandeur: `Ton commandeur veut « augmenter les cadences » pour la récolte. Il parle de ${nm} comme d'un outil qui s'use trop vite. ${nm}, à côté, ne baisse pas les yeux.`,
      marronnage: `Au petit matin, plusieurs personnes ont disparu du domaine, dont ${nm}. Partis marrons, dans les mornes. Ton voisin planteur te conseille de prévenir la maréchaussée.`,
      recolte: 'La récolte est exceptionnelle. Les négociants du port se battent pour ta production. Tu peux vendre maintenant, ou stocker et parier sur une hausse.',
      douane: 'Un douanier inspecte ta cargaison avec un zèle suspect. Il laisse entendre qu\'un « geste » accélérerait les choses.',
      concurrent: `Une maison de négoce ${pick(['anglaise', 'hollandaise', 'portugaise', 'américaine'])} s'installe juste en face et casse les prix.`,
      fraude: 'Ton comptable a « arrangé » les registres pour payer moins de taxes. Il te fait un clin d\'œil complice.',
      filon: 'Ton géologue arrive en courant, couvert de poussière : « Un filon ! Un vrai ! » Il faut investir dans une nouvelle galerie.',
      accident: 'Une galerie s\'effondre. Des ouvriers sont coincés sous les gravats. Tout le monde te regarde.',
      requis: 'L\'administration coloniale te propose des travailleurs « réquisitionnés » dans les villages : le travail forcé, légal et gratuit. Il suffit de signer.',
      chantier: 'Le chantier forestier avance dans la forêt profonde. Un chef de village vient protester : vous abattez la forêt sacrée de ses ancêtres.',
      fievre: 'La fièvre jaune frappe le chantier. Les ouvriers tombent malades les uns après les autres. Le médecin le plus proche est à trois jours de pirogue.',
      naufrage: `Ton navire ${pick(['La Belle-Hélène', 'Le Fortuné', 'La Providence', 'L\'Espérance'])} est porté disparu au large. Pas de nouvelles depuis deux mois.`,
      route: 'Un armateur te propose de partager une nouvelle route commerciale vers l\'Asie. Risqué, mais les profits pourraient être énormes.',
      mutinerie: 'Mutinerie à bord ! L\'équipage refuse de repartir : salaire de misère, nourriture avariée, et un capitaine qui boit.'
    })[c.k]; },
  c: [
    [(s, c) => r7Lab(c, 0), (s, c) => r7SceneRes(c, 0)],
    [(s, c) => r7Lab(c, 1), (s, c) => r7SceneRes(c, 1)]
  ] });
const R7_LAB = [{ cyclone: 'Tout reconstruire tout de suite', commandeur: 'Refuser et alléger le travail', marronnage: 'Ne rien faire', recolte: 'Vendre tout de suite', douane: 'Refuser de payer', concurrent: 'Baisser tes prix aussi', fraude: 'Refuser la fraude', filon: 'Creuser la galerie', accident: 'Descendre aider', requis: 'Refuser', chantier: 'Épargner la forêt sacrée', fievre: 'Faire venir un médecin', naufrage: 'Attendre des nouvelles', route: 'Accepter', mutinerie: 'Augmenter les salaires' },
  { cyclone: 'Laisser le gérant s\'en charger', commandeur: 'Laisser faire', marronnage: 'Prévenir la maréchaussée', recolte: 'Stocker et attendre', douane: 'Payer le « geste »', concurrent: 'Miser sur la qualité', fraude: 'Laisser faire', filon: 'Vendre la concession', accident: 'Faire reprendre le travail', requis: 'Signer', chantier: 'Abattre quand même', fievre: 'Fermer le chantier', naufrage: 'Toucher l\'assurance', route: 'Refuser', mutinerie: 'Faire appel à la troupe' }];
function r7Lab(c, i) { const a = r7Find(c.id); if (!a) return '—'; return R7_LAB[i][r7SK(c, a)] || '—'; }
function r7SceneRes(c, i) {
  const a = r7Find(c.id), p = S.p; if (!a) return ['Bon.', 'n'];
  const V = v => { a.value = Math.max(1000, Math.round(a.value * v)); };
  switch (c.k + i) {
    case 'cyclone0': { const f = Math.round(a.value * .15); fx({ money: -f }); return [`Tu as tout reconstruit en trois mois : ${fmt(f)}. ${a.r7slav ? 'Ce sont les personnes asservies du domaine qui ont rebâti les cases et le moulin, sous la pluie. Tu ne l\'oublies pas.' : 'Les ouvriers ont travaillé jour et nuit.'}`, 'n']; }
    case 'cyclone1': V(.8); return ['Le gérant a « géré ». La moitié des réparations n\'ont jamais été faites, mais la facture, si. Ton domaine a perdu de sa valeur.', 'b'];
    case 'commandeur0': r7Cons(10); a.margin = Math.max(.02, a.margin - .01); return ['Tu as dit non au commandeur. Il te regarde comme un fou. La récolte sera un peu moins grosse. Le domaine, un peu moins dur.', 'g'];
    case 'commandeur1': r7Cons(-15); a.margin += .015; p.flags.r7rev = (p.flags.r7rev || 0) + 1; return ['Tu as laissé faire. La récolte sera grosse. Le soir, tu évites de passer près des cases. La colère monte, et tu le sais.', 'b'];
    case 'marronnage0': r7Cons(8); V(.95); return ['Tu n\'as prévenu personne. Les marrons sont libres dans les mornes. Les autres planteurs te soupçonnent de faiblesse.', 'n'];
    case 'marronnage1': r7Cons(-12); return ['La maréchaussée est partie dans les mornes. Tu ne veux pas savoir la suite. Tu la sauras quand même.', 'b'];
    case 'recolte0': { const g = Math.round(a.value * .1); fx({ money: g }); return [`Vendu ${fmt(g)}. Un bon prix, sans risque.`, 'g']; }
    case 'recolte1': if (chance(.5)) { const g = Math.round(a.value * .22); fx({ money: g }); return [`Les prix ont flambé. Tu revends ton stock ${fmt(g)}. Spéculateur de génie.`, 'g']; } return ['Les prix se sont effondrés et ton stock a pourri dans l\'entrepôt. Les rats ont fait la fête.', 'b'];
    case 'douane0': if (chance(.5)) return ['Tu as refusé. Ta cargaison est restée bloquée deux semaines, puis est passée. Principe sauf.', 'n']; V(.95); return ['Ta cargaison a « mystérieusement » pris l\'eau sur le quai. Message reçu.', 'b'];
    case 'douane1': fx({ money: -r7Cost(800) }); return ['Le geste a fait des miracles : ta cargaison passe en tête de file. Le douanier a une nouvelle montre.', 'n'];
    case 'concurrent0': a.margin = Math.max(.02, a.margin - .02); return ['Guerre des prix. Vous perdez tous les deux de l\'argent, mais tu tiens.', 'n'];
    case 'concurrent1': if (chance(.5)) { V(1.1); return ['Tes clients préfèrent ta qualité. Le concurrent repart au bout d\'un an.', 'g']; } V(.85); return ['Les clients ont choisi le moins cher. Tu perds une partie du marché.', 'b'];
    case 'fraude0': return ['Tu as remis les registres en ordre. Ton comptable te trouve d\'une naïveté touchante.', 'n'];
    case 'fraude1': fx({ money: r7Cost(3000) }); if (chance(.3)) { const f = r7Cost(12000); fx({ money: -f }); return [`L'inspection des finances a tout trouvé. Amende : ${fmt(f)}. Le comptable a disparu avec le reste.`, 'b']; } return ['Des milliers d\'économies. Le fisc colonial n\'y voit que du feu. Pour l\'instant.', 'n'];
    case 'filon0': { const f = Math.round(a.value * .15); fx({ money: -f }); if (chance(.55)) { V(1.6); fx({ happy: 12 }); return [`Le filon est énorme. Ta concession vaut maintenant ${fmt(a.value)}.`, 'big']; } return ['La galerie n\'a donné que des cailloux. Le géologue a pris un bateau pour l\'Australie.', 'b']; }
    case 'filon1': return sell(a, 1.3);
    case 'accident0': r7Cons(8); fx({ health: -5 }); return ['Tu es descendu·e toi-même déblayer à mains nues. Tout le monde est sorti vivant. Les ouvriers ne te regardent plus pareil.', 'g'];
    case 'accident1': r7Cons(-12); a.margin += .005; return ['Le travail a repris dès le lendemain. Personne ne prononce plus les noms de ceux qui sont restés en bas. Toi non plus.', 'b'];
    case 'requis0': r7Cons(8); return ['Tu as refusé le travail forcé. L\'administrateur te trouve « trop sentimental ». Tu paies des ouvriers, et ça te coûte plus cher.', 'g'];
    case 'requis1': r7Cons(-15); a.margin += .02; return ['Des hommes arrivent des villages, encadrés par des gardes. Ils ne sont pas payés. Ils ne sont pas volontaires. Ton rendement grimpe.', 'b'];
    case 'chantier0': r7Cons(5); V(.95); return ['Tu épargnes la forêt sacrée. Le chef du village t\'invite à sa table. Ton chef de chantier boude.', 'g'];
    case 'chantier1': r7Cons(-6); V(1.05); return ['Les arbres sacrés tombent. Le village se tait. Le silence a quelque chose de menaçant.', 'n'];
    case 'fievre0': { const f = r7Cost(3000); fx({ money: -f }); r7Cons(4); return [`Le médecin arrive après dix jours, avec de la quinine. ${fmt(f)} bien dépensés : la plupart des malades guérissent.`, 'g']; }
    case 'fievre1': V(.85); return ['Le chantier est fermé pendant six mois. Les arbres attendent. Les créanciers, moins.', 'n'];
    case 'naufrage0': if (chance(.4)) { fx({ happy: 10 }); return ['Le navire est rentré au port, démâté mais entier ! Le capitaine raconte une tempête qui grandit à chaque verre.', 'g']; } V(.75); return ['Le navire ne rentrera jamais. Les familles des marins viennent frapper à ta porte.', 'b'];
    case 'naufrage1': if (a.ins) { fx({ money: Math.round(a.value * .2) }); return ['L\'assurance paie. Les familles des marins, elles, n\'ont rien reçu.', 'n']; } V(.75); return ['Pas assuré. La perte est sèche.', 'b'];
    case 'route0': if (chance(.5)) { V(1.4); return ['La nouvelle route est une mine d\'or. Ta compagnie double de taille en deux ans.', 'big']; } V(.75); return ['Typhons, pirates et ports fermés. La route a coûté une fortune pour rien.', 'b'];
    case 'route1': return ['Tu restes prudent·e. L\'armateur fait fortune sans toi. Tu l\'apprends en lisant le journal.', 'n'];
    case 'mutinerie0': a.margin = Math.max(.02, a.margin - .01); return ['Salaires augmentés, nourriture correcte, capitaine remplacé. L\'équipage repart en chantant.', 'g'];
    case 'mutinerie1': r7Cons(-6); return ['La troupe est montée à bord. L\'équipage est reparti, la peur au ventre. Au prochain port, la moitié a déserté.', 'b'];
  }
  return ['Bon.', 'n'];
}
ev({ id: 'r7_affr_dom', title: 'Affranchir',
  t: (s, c) => { const a = r7Find(c.id); return a ? `Tu réunis toutes les personnes du domaine devant la maison. ${(a.r7ppl || [])[0] || 'Quelqu\'un'} te regarde, sans comprendre. Tu tiens des actes d'affranchissement à la main. Les planteurs voisins te prennent pour un fou.` : 'Affranchir.'; },
  c: [
    ['Leur rendre la liberté', (s, c) => { const a = r7Find(c.id); if (!a) return ['Bon.', 'n']; a.r7free = 1; r7Margin(a); r7Cons(30); r7Abol(20); S.p.flags.r7paria = (S.p.flags.r7paria || 0) + 1; const n = (a.r7ppl || [])[0];
      if (n) addRel(Object.assign(npc(null, 20, 40), { first: n, type: 'friend', rel: 75 }));
      fx({ happy: 15 }); return [`Les actes sont signés. Certains partent le jour même, d'autres restent, désormais payés. ${n ? `${n} te serre la main sans un mot. ` : ''}Les autres colons ne t'invitent plus nulle part. Tu dors très bien.`, 'big']; }],
    ['Renoncer', () => { r7Cons(-5); return ['Tu ranges les actes dans un tiroir. Ils y resteront longtemps.', 'n']; }]
  ] });

/* ---------- Événements de l'année ---------- */
ev({ id: 'r7_revolte', title: 'Révolte',
  init: () => { const L = r7Biz().filter(a => a.r7slav && !a.r7free); return { id: L.length ? pick(L).id : null }; },
  t: () => 'La nuit tombe, et le ciel rougit au-dessus des champs. Les tambours résonnent. Les personnes asservies du domaine se sont soulevées, et les champs de canne brûlent.',
  c: [
    ['Fuir vers la ville', (s, c) => { const a = r7Find(c.id); if (a) { a.r7burn = 1; a.value = Math.round(a.value * .5); r7Margin(a); } fx({ happy: -10 }); return ['Tu as fui en pleine nuit. Le domaine a brûlé. Les révoltés ont gagné les mornes. Tu comprends, trop tard, qu\'ils n\'avaient rien à perdre.', 'b']; }],
    ['Promettre la liberté', (s, c) => { const a = r7Find(c.id); if (!a) return ['Bon.', 'n']; if ((S.p.flags.r7cons || 0) > 10 && chance(.6)) { a.r7free = 1; r7Margin(a); r7Cons(20); r7Abol(15); return ['Tu as promis la liberté, et tu l\'as tenue. Les actes d\'affranchissement sont signés à l\'aube. Personne n\'est mort cette nuit.', 'g']; } a.r7burn = 1; a.value = Math.round(a.value * .5); r7Margin(a); fx({ health: -10 }); return ['Personne ne t\'a cru. Après tant d\'années, pourquoi te croire ? Tu t\'en sors blessé·e. Le domaine, lui, n\'est plus qu\'un champ de cendres.', 'b']; }]
  ] });
ev({ id: 'r7_crise', title: 'Les cours s\'effondrent',
  t: (s, c) => `Mauvaise nouvelle de la Bourse : le cours s'effondre pour ce produit : ${c.n}. Tes revenus vont fondre cette année.`,
  c: [['Serrer les dents', () => { fx({ happy: -4 }); return ['Tu réduis les dépenses et tu attends des jours meilleurs. Le marché, c\'est une marée.', 'n']; }]] });
ev({ id: 'r7_boom', title: 'Les cours s\'envolent',
  t: (s, c) => `Ruée sur le marché : le cours s'envole pour ce produit : ${c.n}. Tes revenus vont exploser cette année.`,
  c: [['Ouvrir le champagne', () => { fx({ happy: 8 }); return ['Champagne au cercle des colons. Ton banquier t\'appelle « cher ami ».', 'g']; }]] });
ev({ id: 'r7_indemnite', title: 'L\'abolition',
  t: (s, c) => `L'esclavage est aboli. Les personnes de ton domaine sont libres. ${c.fr ? 'L\'État décide d\'indemniser… les propriétaires. Pas les anciens esclaves : eux ne recevront rien, ni terre, ni argent.' : 'Les anciens propriétaires réclament des compensations à grands cris.'}`,
  c: [
    ['Accepter l\'indemnité', (s, c) => { const g = r7Cost(15000) * (c.n || 1); fx({ money: g }); r7Cons(-5); return [`Tu touches ${fmt(g)} d'indemnité. Les personnes qui ont travaillé sans salaire toute leur vie repartent les mains vides. Tu le sais.`, 'n']; }, (s, c) => !!c.fr],
    ['Partager avec les anciens esclaves', (s, c) => { const g = r7Cost(15000) * (c.n || 1); if (c.fr) fx({ money: Math.round(g * .3) }); r7Cons(25); r7Abol(10); fx({ happy: 10 }); return ['Tu distribues des terres et de l\'argent à celles et ceux qui ont fait tourner ton domaine. Les autres colons crient au scandale. Toi, tu as la conscience un peu moins lourde.', 'big']; }]
  ] });

/* ---------- La traite : une décision de vie, racontée sérieusement ---------- */
const R7_PORTS = { FR: 'Nantes', GB: 'Liverpool', NL: 'Middelbourg', PT: 'Lisbonne', ES: 'Cadix', DK: 'Copenhague', US: 'Newport' };
ev({ id: 'r7_traite', a: [22, 60], w: 2, once: true, from: 1650, to: 1830, if: s => !isEnslaved() && s.p.money >= r7Cost(8000) && (!!R7_PORTS[s.p.country] || isColon()), title: 'Une proposition d\'armateur',
  t: () => { const port = R7_PORTS[S.p.country] || R7_PORTS[S.p.colo ? S.p.colo.emp : 'FR'] || 'Nantes'; return `À ${port}, un armateur respecté te propose de prendre des parts dans une expédition « vers la côte d'Afrique ». Il parle d'« ébène », de « pièces d'Inde », de rendements à 40 %. Derrière ces mots : des êtres humains, achetés, entassés dans une cale, et vendus aux Amériques. Beaucoup ne survivent pas à la traversée. Toute la bonne société de la ville a des parts.`; },
  c: [
    ['Investir', () => { const p = S.p, m = r7Cost(8000); fx({ money: -m }); p.flags.r7traite = (p.flags.r7traite || 0) + 1; r7Cons(-40); later('traite', 2, { m }); return ['Tu signes. L\'armateur te serre la main. Le navire part avec ton argent, et revient avec des chaînes vides et une odeur que l\'équipage n\'arrive jamais à laver. Tu ne descends jamais sur le quai.', 'b']; }],
    ['Refuser poliment', () => { r7Cons(8); return ['Tu refuses. L\'armateur hausse les épaules : « D\'autres prendront votre place. » Il a raison. Ça ne te donne pas tort.', 'n']; }],
    ['Le dénoncer publiquement', () => { r7Cons(15); r7Abol(15); S.p.flags.r7paria = (S.p.flags.r7paria || 0) + 1; return ['Tu écris une lettre ouverte contre la traite. Les négociants de la ville te ferment leur porte. Mais quelques lecteurs t\'écrivent : tu n\'es pas seul·e.', 'g']; }]
  ] });
ev({ id: 'ch_traite', title: 'Le retour du navire',
  t: () => 'Le navire est revenu. L\'armateur te remet ta part, dans une bourse lourde. Il glisse, en passant, qu\'un tiers de la « cargaison » est morte pendant la traversée, et qu\'il y a eu une révolte à bord, réprimée.',
  c: [
    ['Prendre l\'argent', (s, c) => { const g = Math.round((c.m || r7Cost(8000)) * 1.6); fx({ money: g }); r7Cons(-10); return [`Tu prends ${fmt(g)}. Ta fortune grandit. Pendant des années, tu fais le même rêve : une cale, dans le noir, et des voix.`, 'b']; }],
    ['Refuser cet argent et tout arrêter', (s, c) => { r7Cons(25); r7Abol(10); return ['Tu laisses la bourse sur la table et tu sors. Tu ne rachèteras jamais ces vies. Mais tu ne mettras plus jamais un sou dans ce commerce, et tu le diras.', 'n']; }]
  ] });
ev({ id: 'r7_traite_proces', a: [30, 90], w: 3, once: true, from: 1831, if: s => !!s.p.flags.r7traite, title: 'Le passé remonte',
  t: () => 'La traite est désormais interdite. Un journaliste a retrouvé les registres de l\'armateur. Ton nom y figure. Tout le monde le lit au petit-déjeuner.',
  c: [
    ['Assumer et demander pardon', () => { r7Cons(15); S.p.fame = clamp((S.p.fame || 0) + 3); fx({ happy: -8 }); return ['Tu reconnais publiquement. Certains crachent sur ton passage, d\'autres saluent ton honnêteté tardive. Ton nom restera taché, mais pas menteur.', 'n']; }],
    ['Nier', () => { fx({ happy: -10 }); S.p.fame = clamp((S.p.fame || 0) + 5); return ['Tu nies. Les preuves sont là. Le scandale dure des mois. Tes petits-enfants en entendront encore parler.', 'b']; }]
  ] });

/* ---------- Racheter la liberté de quelqu'un ---------- */
ACTIVITIES.push({ id: 'r7_rachat', cat: 'papiers', ic: 'hand', from: 1600, to: 1890, n: 'Racheter la liberté de quelqu\'un', d: 'Payer un maître pour affranchir une personne', w: 'free',
  ok: p => p.age >= 18 && !isEnslaved() && r7Slav(), why: () => 'Seulement là où l\'esclavage existe encore',
  run: () => { if (lim('r7_rachat', 1)) return ['Il te faut le temps de réunir l\'argent et les papiers. L\'an prochain.', 'x']; queue('r7_rachat'); return ['', 'q']; } });
ev({ id: 'r7_rachat', title: 'Racheter une liberté',
  init: () => { const o = npc(null, 8, 45); o.first = pick(R7_NAMES); const k = pick(['mere', 'vieux', 'artisan', 'enfant']); return { o, k, p: r7Cost(k === 'artisan' ? 4000 : k === 'vieux' ? 900 : 2500) }; },
  t: (s, c) => ({ mere: `${c.o.first} travaille sur une plantation voisine. Elle a réuni pendant dix ans de quoi racheter sa fille, mais il lui en manque encore beaucoup pour elle-même. Son maître exige ${fmt(c.p)}.`, vieux: `${c.o.first}, un vieil homme, a passé cinquante ans dans les champs. Son maître veut « s'en débarrasser » contre ${fmt(c.p)}.`, artisan: `${c.o.first} est forgeron, le meilleur de la région. Son maître le loue et garde tout. Il demande ${fmt(c.p)} pour son affranchissement.`, enfant: `${c.o.first} a douze ans et va être séparé de sa mère, vendu à un planteur d'une autre île. Son maître accepte de le céder pour ${fmt(c.p)}.` })[c.k],
  c: [
    ['Payer et l\'affranchir', (s, c) => { const p = S.p; if (p.money < c.p) return [`Tu n'as pas ${fmt(c.p)}.`, 'x']; fx({ money: -c.p, happy: 12 }); r7Cons(15); r7Abol(8); p.flags.r7rach = (p.flags.r7rach || 0) + 1; p.flags.r7paria = (p.flags.r7paria || 0) + (chance(.5) ? 1 : 0);
      addRel(Object.assign(c.o, { type: 'friend', rel: 85, age: c.k === 'enfant' ? 12 : c.k === 'vieux' ? 65 : c.o.age }));
      return [({ mere: `Tu paies. ${c.o.first} tient son acte de liberté comme on tient un nouveau-né. Elle te dit qu'elle continuera à économiser pour sa fille. Tu lui dis que ce n'est plus la peine : tu t'en occupes.`, vieux: `${c.o.first} est libre, à son âge. Il s'assoit sous un arbre et regarde le ciel un long moment. Puis il te dit : « Merci. Mais ce n'était pas à toi de me vendre ma liberté. » Il a raison.`, artisan: `${c.o.first} ouvre sa propre forge. Les clients affluent. Il garde enfin ce qu'il gagne.`, enfant: `${c.o.first} ne sera pas séparé de sa mère. Ce soir-là, elle te serre dans ses bras sans un mot.` })[c.k], 'big']; }],
    ['Ne pas en avoir les moyens', () => { fx({ happy: -4 }); return ['Tu repars. Le prix d\'un être humain, affiché comme celui d\'un cheval. Tu n\'arrives pas à oublier ce chiffre.', 'n']; }]
  ] });

/* ---------- Le chemin abolitionniste ---------- */
ACTIVITIES.push({ id: 'r7_abol', cat: 'papiers', ic: 'mic', from: 1760, to: 1890, n: 'Militer contre l\'esclavage', d: () => `Engagement abolitionniste : ${S.p.flags.r7abol || 0}/100`, w: 'free',
  ok: p => p.age >= 16 && !isEnslaved() && (r7Slav() || Object.keys(SLAVE).some(cc => { const c = colonyOf(cc); return slaveryIn(cc) > 0 && ((c && c.emp === p.country) || cc === p.country); }) || ['FR', 'GB', 'US', 'NL', 'ES', 'PT', 'BR', 'CU'].includes(p.country)),
  why: () => 'Seulement à une époque où l\'esclavage existe encore',
  menu: () => { const y = yearNow(), L = [
    { n: 'Écrire un pamphlet', d: 'Ta plume contre les planteurs', run: () => r7Mil(8, .05, 'Ton pamphlet circule dans les salons et les tavernes. Les planteurs le brûlent en public. Il se vend encore mieux.') },
    { n: 'Faire un discours public', d: 'Monter sur une estrade et dire la vérité', run: () => r7Mil(10, .12, 'Tu parles devant une foule. Des sifflets, des insultes, puis des applaudissements. Une femme pleure au premier rang.') }];
    if (y >= 1788) L.push({ n: 'Rejoindre une société abolitionniste', d: y < 1820 ? 'La Société des amis des Noirs' : 'Le combat organisé', run: () => r7Mil(10, .04, y < 1820 ? 'Tu rejoins la Société des amis des Noirs. Autour de la table : des écrivains, des députés, et beaucoup de café. On y prépare la fin d\'un monde.' : 'Tu rejoins une société abolitionniste. Pétitions, collectes, lettres aux députés : le combat s\'organise.') });
    if (y >= 1800) L.push({ n: 'Aider des fuites en secret', d: 'Cacher, nourrir, guider vers la liberté', danger: 1, run: () => { if (lim('r7fuite', 1)) return ['Il faut te faire oublier quelque temps.', 'x']; if (chance(.2)) { r7Abol(10); return arrest(1, 'Tu as été surpris·e en train de cacher des personnes en fuite.', 'aide'); } r7Abol(15); r7Cons(10); fx({ happy: 10 }); return [`Une nuit, ${pick(R7_NAMES)} et sa famille passent par ta cave, puis repartent avant l'aube, vers la liberté. Tu ne sauras jamais s'ils sont arrivés. Tu crois que oui.`, 'g']; } });
    return L; } });
function r7Mil(g, risk, t) {
  if (lim('r7mil', 2)) return ['Tu as déjà beaucoup donné cette année. Repose ta voix.', 'x'];
  r7Abol(g); r7Cons(3); S.p.fame = clamp((S.p.fame || 0) + 2);
  if (chance(risk)) { fx({ health: -6, happy: -4 }); return [`${t} Le lendemain, des hommes de main des planteurs t'attendent devant chez toi. Tu t'en sors avec des bleus et une détermination intacte.`, 'n']; }
  return [t, 'g'];
}
ev({ id: 'r7_menace', a: [16, 90], w: 3, from: 1760, to: 1890, if: s => (s.p.flags.r7abol || 0) >= 30, title: 'Menaces',
  t: () => 'Une lettre glissée sous ta porte, sans signature : « Arrête, ou ta maison brûlera. » Au marché, des colons te regardent en ricanant.',
  c: [
    ['Continuer, plus fort', () => { r7Abol(8); if (chance(.25)) { fx({ health: -8 }); return ['Ils ont mis le feu à ta grange. Tu as tout perdu, sauf la conviction. Tes amis abolitionnistes organisent une collecte pour toi.', 'b']; } return ['Tu as publié la lettre de menace dans le journal. Les menaçants ont eu honte. Un peu.', 'g']; }],
    ['Te faire discret·ète un temps', () => { r7Abol(-5); return ['Tu baisses la tête quelque temps. Le combat continue sans toi. Ça te ronge.', 'n']; }]
  ] });

/* ---------- Le moteur annuel ---------- */
function r7Year() {
  const p = S.p; if (!p || S.dead) return; const y = yearNow();
  const moves = r7Market(), B = r7Biz();
  for (const a of B) {
    if (a.r7slav && !a.r7free && slaveryIn(a.r7cc, y) === 0) { a.r7free = 1; a.r7slav = 0; r7Margin(a); queue('r7_indemnite', { fr: (colonyOf(a.r7cc) || {}).emp === 'FR' || ofAt(a.r7cc) === 'FR', n: a.r7size }); }
    r7Margin(a);
    if (a.r7burn && chance(.3)) a.r7burn = 0;
    if (a.r7ger && chance(.06)) { const f = Math.round(a.value * .1); a.value -= f; say(`Ton gérant de ${a.n} a « oublié » de déclarer une partie des recettes. Il te manque ${fmt(f)}. Il jure que c'est la faute des rats.`, 'b', 'Entreprise'); }
  }
  const mine = B.map(a => a.r7prod).filter(Boolean), down = moves.find(m => m[0] !== '+' && mine.some(k => R7_PROD[k].n === m)), up = moves.find(m => m[0] === '+' && mine.some(k => R7_PROD[k].n === m.slice(1)));
  if (down) queue('r7_crise', { n: down }); else if (up) queue('r7_boom', { n: up.slice(1) });
  if (B.length && chance(.3)) queue('r7_scene', { id: pick(B).id });
  if (B.some(a => a.r7slav && !a.r7free) && chance(.03 + (p.flags.r7rev || 0) * .03 + Math.max(0, -(p.flags.r7cons || 0)) / 1000)) queue('r7_revolte');
  const ab = R7_ABOL_EMP[p.colo ? p.colo.emp : p.country] || (SLAVE[p.country] && SLAVE[p.country][0] + 1);
  if (p.flags.r7abol >= 60 && !p.flags.r7hero && ab && y === ab) { p.flags.r7hero = 1; p.fame = clamp((p.fame || 0) + 10); fx({ happy: 20 }); say('L\'abolition est votée. Dans les rues, on te reconnaît : tu as été de ce combat depuis le début. Des inconnus viennent te serrer la main en pleurant.', 'big', 'Abolition'); }
}
crimeYear = (orig => () => { orig(); r7Year(); })(crimeYear);
