/* ===== GALÈRE v6.27 — UNIVERS SPÉCIAUX, 7 : la Mafia des années 30.
   Les vraies villes de la Prohibition (Chicago, New York, Atlantic City, Detroit, La Nouvelle-Orléans) et le milieu français
   (Marseille, Paris). La vraie histoire, du début de la Prohibition à la guerre. Quatre voies : gangster, flic ou agent
   fédéral, bootlegger, patron de club de jazz. Le racket, les descentes, les bars clandestins, la chaleur de la police,
   les procès, les familles, les stars du jazz et les chaussures en ciment. ===== */

UNIVERSES.push(['mafia', 'Mafia', 'Les années 30 : Chicago, New York, Marseille, Paris. Prohibition, gangsters, flics, alcool clandestin et clubs de jazz.', 1925]);
UNI_ERAS.mafia = [
  { id: 'mf1', n: 'Les Années folles', ic: 'disco', col: '#d8a440', from: 1900, to: 1925, def: 1915, blurb: 'Le jazz arrive, les jupes raccourcissent, et l\'Amérique interdit l\'alcool. Tout le monde a soif, et quelqu\'un va devoir servir.' },
  { id: 'mf2', n: 'La Prohibition', ic: 'glass', col: '#b0413e', from: 1926, to: 1933, def: 1926, blurb: 'Bars clandestins, guerres des gangs et flics achetés. Les années les plus folles, et les plus dangereuses, de la pègre.' },
  { id: 'mf3', n: 'Après la Prohibition', ic: 'gavel', col: '#5a7fa8', from: 1934, to: 1960, def: 1936, blurb: 'L\'alcool est de nouveau légal. La pègre se reconvertit : jeux, racket, syndicats. Et en Europe, la guerre approche.' }
];
ACT_CATS.push(['mafia', 'La ville']);
const r54U = () => !!(S && S.uni === 'mafia');
const r54Era = (y = yearNow()) => y < 1926 ? 1 : y <= 1933 ? 2 : 3;
const r54Proh = (y = yearNow()) => y >= 1920 && y <= 1933;

/* ---------- Les villes ---------- */
const R54_CITY = {
  chicago: { n: 'Chicago', nat: 'us', city: ['le South Side', 'Little Italy', 'le Loop', 'les abattoirs', 'Greektown'], d: 'La ville des vents, des abattoirs et des gangsters. Ici, les guerres des gangs font la une tous les matins.' },
  newyork: { n: 'New York', nat: 'us', city: ['Little Italy', 'Harlem', 'le Lower East Side', 'Brooklyn', 'Hell\'s Kitchen'], d: 'La plus grande ville du monde. Des milliers de bars clandestins, des clubs de jazz à Harlem et cinq grandes familles.' },
  atlantic: { n: 'Atlantic City', nat: 'us', city: ['le Boardwalk', 'le port', 'le front de mer', 'le quartier nord'], d: 'La station balnéaire où l\'alcool arrive par bateau, la nuit. Ici, même la police boit.' },
  detroit: { n: 'Detroit', nat: 'us', city: ['Hastings Street', 'les quais de la rivière', 'Corktown', 'le quartier des usines'], d: 'La ville des voitures. En face, de l\'autre côté de la rivière, le Canada, où l\'alcool est légal. Quelle coïncidence.' },
  nola: { n: 'La Nouvelle-Orléans', nat: 'us', city: ['le Vieux Carré', 'Tremé', 'le port', 'le quartier du Bayou'], d: 'La ville où est né le jazz. Ça sent le café, la friture et le rhum de contrebande.' },
  marseille: { n: 'Marseille', nat: 'fr', city: ['le Panier', 'la Joliette', 'le Vieux-Port', 'Belsunce', 'l\'Estaque'], d: 'Le grand port du Sud, ses dockers, ses clans et ses bateaux pour l\'Amérique. Le milieu marseillais ne plaisante pas.' },
  paris: { n: 'Paris', nat: 'fr', city: ['Pigalle', 'Montmartre', 'Belleville', 'les Halles', 'Montparnasse'], d: 'Les cabarets de Pigalle, les apaches de Belleville et les artistes de Montparnasse. Et l\'absinthe, interdite, qui coule quand même.' }
};
const R54_NAMES = {
  us: { m: ['Tony', 'Sal', 'Johnny', 'Frankie', 'Mickey', 'Louie', 'Vito', 'Eddie', 'Jimmy', 'Abe', 'Patrick', 'Sam'], f: ['Rose', 'Mae', 'Lucy', 'Dolores', 'Betty', 'Ruth', 'Mary', 'Connie', 'Ida', 'Gloria'], l: ['Moretti', 'O\'Malley', 'Rossi', 'Kowalski', 'Goldberg', 'Murphy', 'Esposito', 'Callahan', 'Russo', 'Schultz', 'Kelly', 'Bianchi'] },
  fr: { m: ['Marius', 'Paul', 'Lucien', 'Jo', 'Ange', 'Toussaint', 'Marcel', 'René', 'Gaston', 'Dédé'], f: ['Paulette', 'Simone', 'Germaine', 'Lucienne', 'Yvette', 'Odette', 'Ginette', 'Marcelle', 'Fernande', 'Josette'], l: ['Santucci', 'Bonnefoy', 'Mattei', 'Lefèvre', 'Rinaldi', 'Dumas', 'Orsini', 'Castelli', 'Moreau', 'Ferri'] }
};
let R54_NEXT = null;
const r54Now = () => { if (R54_NEXT) return R54_NEXT; if (UNI_VIEW !== null) return UNI_VIEW === 'mafia' && typeof draft !== 'undefined' && draft ? { c: draft.mcity || 'chicago' } : null; return r54U() && S.p && S.p.maf ? { c: S.p.maf.c } : null; };
const r54US = () => { const n = r54Now(); return !!(n && R54_CITY[n.c].nat === 'us'); };
namesFor = (orig => function () { const n = r54Now(); if (n) return R54_NAMES[R54_CITY[n.c].nat]; return orig.apply(this, arguments); })(namesFor);
curAt = (orig => function (y, cc) { const r = orig.apply(this, arguments); if ((cc == null || cc === 'FR') && r54US()) return Object.assign({}, r, { u: 'dollars', sym: '$', old: false, f: (r.f || 1) / 7.5 }); return r; })(curAt);
placeInfo = (orig => function (cc) { const r = orig.apply(this, arguments), n = r54Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R54_CITY[n.c].n, f: R54_CITY[n.c].nat === 'us' ? '🇺🇸' : '🇫🇷', cities: R54_CITY[n.c].city }); return r; })(placeInfo);
econOf = (orig => function (cc) { const r = orig.apply(this, arguments), n = r54Now(); if (n && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R54_CITY[n.c].n, f: R54_CITY[n.c].nat === 'us' ? '🇺🇸' : '🇫🇷', cities: R54_CITY[n.c].city }); return r; })(econOf);
const R54_PJ = [
  [['docker', 'blanchisseuse'], ['ouvrier des abattoirs', 'ouvrière d\'usine'], ['cireur de chaussures', 'marchande de journaux'], ['manœuvre', 'couturière à domicile']],
  [['chauffeur de taxi', 'vendeuse de grand magasin'], ['boucher', 'standardiste'], ['garagiste', 'serveuse de café'], ['facteur', 'coiffeuse']],
  [['patron de restaurant', 'institutrice'], ['commissaire de quartier', 'infirmière'], ['journaliste', 'secrétaire de direction'], ['avocat', 'patronne de pension']],
  [['banquier', 'héritière'], ['propriétaire d\'hôtels', 'veuve de banquier'], ['juge', 'mécène'], ['armateur', 'actrice de cinéma']]
];
parentJob = (orig => function (w, g) { if (R54_NEXT) { const j = pick(R54_PJ[Math.max(0, Math.min(3, w))]); return g === 'F' ? j[1] : j[0]; } return orig.apply(this, arguments); })(parentJob);
const r54Fix = () => { const p = S.p, a = p && p.maf; if (!a) return; const C0 = R54_CITY[a.c].city; if (!C0.includes(p.city)) p.city = pick(C0); p.dep = null; p.reg = null; };
const R54_WEALTH = ['famille d\'immigrés sans le sou', 'famille d\'ouvriers', 'petite bourgeoisie du quartier', 'grande famille de la haute société'];
nobleBirth = (orig => function () { if (r54Now()) return null; return orig.apply(this, arguments); })(nobleBirth);
faithFor = (orig => function () { const n = r54Now(); if (n) { if (R54_CITY[n.c].nat === 'fr') return chance(.12) ? 'sans' : 'catholique'; return pick(['catholique', 'catholique', 'catholique', 'protestant', 'protestant', 'juif', 'sans']); } return orig.apply(this, arguments); })(faithFor);

/* ---------- Naissance ---------- */
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead, prevA = S && S.p && S.p.maf;
  const uni = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  if (uni !== 'mafia') return orig(o);
  const dr = typeof draft !== 'undefined' && draft && draft.uni === 'mafia' ? draft : null;
  const c = (!o.parents && dr && dr.mcity) || (o.parents && prevA ? prevA.c : '') || pick(Object.keys(R54_CITY));
  o = Object.assign({}, o, { country: 'FR', city: null, dep: null, reg: null, royal: false, noble: false });
  R54_NEXT = { c }; let r;
  try { r = orig(o); } finally { R54_NEXT = null; }
  const p = S.p;
  p.maf = { c, path: '', rk: 0, xp: 0, heat: 0, resp: 0, cops: 0, still: 0, car: 0, club: 0, fam: '', corrupt: 0, stash: 0 };
  r54Fix();
  if (!o.parents && S.log) for (const x of S.log.flatMap(e => e.l || [])) if (typeof x[0] === 'string' && /^Situation familiale : /.test(x[0])) x[0] = `Situation familiale : ${R54_WEALTH[Math.max(0, Math.min(3, p.wealth || 0))]}.`;
  if (!o.parents) { say('Univers : les années de la Prohibition. L\'alcool est interdit en Amérique, les gangs se disputent les villes, et à Marseille comme à Paris, le milieu a ses propres règles.', 'big'); say(R54_CITY[c].d, 'n'); }
  return r;
})(newLife);
r36BirthTxt = (orig => function () { if (!r54U()) return orig.apply(this, arguments); const p = S.p, n = `${p.first} ${p.last}`, c = (r54Now() || { c: 'chicago' }).c, P = R54_CITY[c]; if (!P.city.includes(p.city)) p.city = pick(P.city); return G(`Tu es né à ${P.n} (${p.city}), en ${yearLabel()}. Tu t'appelles ${n}. Dans le quartier, on te regarde déjà comme un futur client.`, `Tu es née à ${P.n} (${p.city}), en ${yearLabel()}. Tu t'appelles ${n}. Dans le quartier, on te regarde déjà comme une future cliente.`); })(r36BirthTxt);
R36_BIRTH.mafia = ['Le jour de ta naissance, il y a eu une fusillade dans la rue. Ton père a dit que c\'étaient des pétards. Personne ne l\'a cru.', 'Ta mère a accouché dans l\'arrière-salle d\'un bar clandestin. Le patron a offert une tournée. Illégale, évidemment.', 'Ton premier biberon a été livré par un camion de lait qui transportait aussi autre chose.', 'Le parrain du quartier a envoyé des fleurs pour ta naissance. Ta famille ne sait pas si c\'est un cadeau ou une menace.'];

/* ---------- Création ---------- */
creatorNobleHtml = (orig => d => {
  if (d.uni !== 'mafia') return orig(d);
  d.noble = false; d.royal = false; if (!d.mcity) d.mcity = 'chicago';
  const P = R54_CITY[d.mcity];
  return `<div class="idcard"><div class="head"><span>Ville natale</span><span>${esc(P.n)}</span></div><div class="chips wrap">${Object.keys(R54_CITY).map(k => `<button class="chip-btn" data-mcity="${k}" aria-pressed="${d.mcity === k}">${esc(R54_CITY[k].n)}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(P.d)}</p></div>`;
})(creatorNobleHtml);
creatorRoyalHtml = (orig => function (d) { if (d && d.uni === 'mafia') return ''; return orig.apply(this, arguments); })(creatorRoyalHtml);
const r54DraftNames = d => { R54_NEXT = { c: d.mcity || 'chicago' }; try { draftNames(d); } finally { R54_NEXT = null; } };
wireCreatorRoyal = (orig => (d, paint, keep) => {
  orig(d, paint, keep);
  const H = $('screenHost');
  H.querySelectorAll('[data-mcity]').forEach(b => b.onclick = () => { keep(); d.mcity = b.dataset.mcity; r54DraftNames(d); paint(); });
  H.querySelectorAll('[data-uni]').forEach(b => b.addEventListener('click', () => { if (d.uni === 'mafia') { d.mcity = d.mcity || 'chicago'; d.country = 'FR'; r54DraftNames(d); paint(); } }));
  if (d.uni === 'mafia') ['fCountry', 'fCity', 'fReg', 'fDep', 'fCom', 'fComX'].forEach(id => { const el = $(id); if (!el) return; const box = el.closest('.row2') || el.closest('.field'); if (box) box.style.display = 'none'; });
})(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'mafia') { d.mcity = pick(Object.keys(R54_CITY)); d.country = 'FR'; r54DraftNames(d); } return d; })(randomDraft);

/* ---------- Un monde à part ---------- */
uniFict = (orig => function () { return r54U() || orig.apply(this, arguments); })(uniFict);
const R54_HIDE = new Set(['pol_noble', 'pol_cour', 'emig', 'papiers', 'trip', 'demenager', 'timetravel', 'pvt', 'carnet']);
activityList = (orig => function () { const L = orig.apply(this, arguments); return r54U() ? L.filter(a => !R54_HIDE.has(a.id)) : L; })(activityList);
spAllowed = (orig => function (id) { if (r54U() || UNI_VIEW === 'mafia') return id === 'boxe' && orig.apply(this, arguments); return orig.apply(this, arguments); })(spAllowed);
ERA_FIX.unshift(
  [/(?<![\p{L}'])le bac(?!\p{L})/gu, () => r54U() && r54US(), 'le diplôme du lycée'], [/(?<![\p{L}'])ton bac(?!\p{L})/gu, () => r54U() && r54US(), 'ton diplôme du lycée'],
  [/Fichage à la Banque de France, lettres recommandées, huissier/g, () => r54U() && r54US(), 'Les créanciers frappent à ta porte'],
  [/(?<![\p{L}'])à la mairie(?!\p{L})/gu, () => r54U() && r54US(), 'à l\'hôtel de ville'],
  [/(?<![\p{L}'])le préfet(?!\p{L})/gu, () => r54U() && r54US(), 'le maire'],
  [/faire ton tour de France/g, () => r54U() && r54US(), 'traverser l\'Amérique'], [/ton tour de France/g, () => r54U() && r54US(), 'ta traversée de l\'Amérique']
);

/* ---------- La vraie histoire, et le journal ---------- */
const R54_HIST = [
  [1920, 'La Prohibition commence aux États-Unis : il est désormais interdit de fabriquer, vendre ou transporter de l\'alcool. Les bars ferment. Des milliers de bars clandestins ouvrent le lendemain.'],
  [1924, 'Le FBI de l\'époque, qui s\'appelle encore le Bureau of Investigation, change de chef. Le nouveau directeur, J. Edgar Hoover, restera en poste presque cinquante ans.'],
  [1927, '« Le Chanteur de jazz » sort au cinéma : c\'est le premier grand film parlant. Les gens crient dans la salle quand l\'acteur se met à parler.'],
  [1929, 'Le 14 février, à Chicago, sept hommes d\'un gang sont abattus dans un garage. La presse l\'appelle « le massacre de la Saint-Valentin ». L\'Amérique est choquée.'],
  [1929, 'En octobre, la Bourse de New York s\'effondre. C\'est le krach de Wall Street. La Grande Dépression commence, et des millions de gens perdent tout.'],
  [1931, 'Al Capone, le plus célèbre gangster de Chicago, est condamné à onze ans de prison. Pas pour ses crimes : pour fraude fiscale.'],
  [1933, 'Fin de la Prohibition. L\'alcool redevient légal aux États-Unis. Les bootleggers ont perdu leur métier en une nuit.'],
  [1934, 'À Paris, l\'affaire Stavisky, un immense scandale d\'escroquerie, éclabousse des ministres. Des émeutes éclatent place de la Concorde.'],
  [1936, 'En France, le Front populaire obtient les premiers congés payés. Pour la première fois, les ouvriers partent en vacances à la mer.'],
  [1939, 'La guerre éclate en Europe. À Marseille et à Paris, on mobilise. En Amérique, on écoute la radio, inquiet.']
];
const R54_NEWS = {
  1: ['Le Crieur du Soir : un bar clandestin s\'est installé dans une église. Le prêtre jure qu\'il n\'était pas au courant. Il a quand même un nouveau manteau.', 'Le Crieur du Soir : record de ventes pour le « jus de raisin à ne surtout pas laisser fermenter ». Le mode d\'emploi est très précis.', 'Le Crieur du Soir : le charleston est déclaré « danse dangereuse pour les genoux » par un médecin. Les jeunes dansent encore plus.'],
  2: ['Le Crieur du Soir : la police a vidé mille bouteilles dans les égouts. Les rats du quartier sont introuvables depuis.', 'Le Crieur du Soir : un gangster a offert la soupe populaire à tout son quartier. Les gens le remercient. La police aussi : elle a mangé gratuitement.', 'Le Crieur du Soir : le maire jure que sa ville est « propre ». Il l\'a dit depuis un bar clandestin.', 'Le Crieur du Soir : course-poursuite record dans la nuit. Deux voitures, quarante policiers, une vache. La vache s\'en sort bien.'],
  3: ['Le Crieur du Soir : maintenant que l\'alcool est légal, les anciens bootleggers ouvrent des bars tout à fait normaux. Ils gardent quand même les portes secrètes, par habitude.', 'Le Crieur du Soir : la radio diffuse du jazz toute la nuit. Les voisins des clubs de Harlem dorment enfin : ils écoutent la même chose chez eux.', 'Le Crieur du Soir : un ancien parrain publie ses mémoires. Les avocats de la moitié de la ville en lisent chaque page.']
};

/* ---------- Les voies ---------- */
const R54_PATH = {
  gangster: { n: 'Gangster', d: 'Du racket au fauteuil de parrain', r: [['Petit voyou', 'Petite voyoute'], ['Homme de main', 'Femme de main'], ['Lieutenant', 'Lieutenante'], ['Bras droit du Parrain', 'Bras droit du Parrain'], ['Parrain', 'Marraine']] },
  flic: { n: 'Flic ou agent fédéral', d: 'Traquer les gangs, ou te faire acheter', r: [['Agent en uniforme', 'Agente en uniforme'], ['Inspecteur', 'Inspectrice'], ['Détective de la brigade', 'Détective de la brigade'], ['Capitaine de police', 'Capitaine de police'], ['Chef de la brigade spéciale', 'Cheffe de la brigade spéciale']] },
  bootleg: { n: 'Bootlegger', d: 'Alcool clandestin, alambics et courses de nuit', r: [['Porteur de caisses', 'Porteuse de caisses'], ['Chauffeur de nuit', 'Chauffeuse de nuit'], ['Distillateur clandestin', 'Distillatrice clandestine'], ['Roi du quartier', 'Reine du quartier'], ['Baron de l\'alcool', 'Baronne de l\'alcool']] },
  club: { n: 'Patron de club de jazz', d: 'Musique, stars et argent sale', r: [['Plongeur', 'Plongeuse'], ['Serveur', 'Serveuse'], ['Chef de salle', 'Cheffe de salle'], ['Patron de club', 'Patronne de club'], ['Roi de la nuit', 'Reine de la nuit']] }
};
const R54_XP = [0, 15, 40, 70, 100];
const r54A = () => S.p && S.p.maf;
const r54T = () => { const a = r54A(); return a && a.path ? gt(R54_PATH[a.path].r[a.rk]) : ''; };
function r54Gain(x) {
  const a = r54A(); a.xp = Math.min(130, a.xp + x); let up = 0;
  while (a.rk < 4 && a.xp >= R54_XP[a.rk + 1]) { a.rk++; up = 1; }
  if (up) say(`Te voilà ${lc1(r54T())}. Dans le quartier, on baisse la voix quand tu passes.`, 'big', 'La ville');
}
const r54Heat = d => { const a = r54A(); a.heat = clamp(a.heat + d - (d > 0 ? Math.min(d - 1, a.cops * 2) : 0)); };
const R54_FAM = { us: [['moretti', 'la famille Moretti', 'La vieille famille sicilienne du quartier : respect, silence et spaghettis le dimanche'], ['omalley', 'le gang O\'Malley', 'Les Irlandais du port : bagarres, whisky et chansons tristes'], ['kid', 'la bande du Kid', 'Des jeunes loups sans pitié qui veulent tout, tout de suite']], fr: [['panier', 'le clan du Panier', 'Le milieu marseillais à l\'ancienne : on règle tout entre soi, sur le port'], ['pigalle', 'la bande de Pigalle', 'Les rois des cabarets et des nuits parisiennes'], ['apaches', 'les Apaches de Belleville', 'Des voyous à casquette, rapides avec un couteau et encore plus avec leur langue']] };
const r54Nat = () => R54_CITY[r54A().c].nat;
const r54FamN = () => { const a = r54A(); const f = a && a.fam && [...R54_FAM.us, ...R54_FAM.fr].find(x => x[0] === a.fam); return f ? f[1] : ''; };
const R54_STAR = { us: ['Big Mama Jackson', 'Dizzy Malone et son orchestre', 'le Quartet du Bayou', 'Sweet Lou Parker', 'la petite Hazel au piano'], fr: ['la Môme Caramel', 'Jo Bastia et son orchestre musette', 'Lili des Halles', 'le Trio Manouche du canal', 'Mademoiselle Zaza'] };

ACTIVITIES.push({ id: 'r54_vie', cat: 'mafia', ic: 'glass', n: () => r54T() || 'Ta vie en ville', d: () => { const a = r54A(); return a ? `${S.p.city}, ${R54_CITY[a.c].n}` : ''; }, w: 'free', ok: p => !!p.maf && p.age >= 6, why: () => 'Univers mafia', menu: () => r54VieMenu() });
ACTIVITIES.push({ id: 'r54_voie', cat: 'mafia', ic: 'mask', n: () => r54T() || 'Ta voie', d: () => { const a = r54A(); return a && a.path ? R54_PATH[a.path].d : 'Choisis d\'abord une voie'; }, w: 'free', ok: p => !!(p.maf && p.maf.path), why: () => 'Choisis d\'abord une voie', menu: () => r54VoieMenu() });
R43_TAB.mafia = ['Ville', 'glass', ['r54_vie', 'r54_voie']];

function r54VieMenu() {
  const p = S.p, a = p.maf, L = [];
  if (!a.path && p.age >= 15) L.push({ n: 'Choisir ta voie', d: 'Gangster, flic, bootlegger, patron de club', menu: () => Object.keys(R54_PATH).map(k => ({ n: R54_PATH[k].n, d: R54_PATH[k].d, run: () => r54Start(k) })) });
  else if (a.path) L.push({ n: 'Changer de voie', d: `Aujourd'hui : ${r54T()}`, run: () => { if (a.path === 'gangster' && a.rk >= 2) return ['On ne quitte pas la famille. Sauf les pieds devant. Ou avec des chaussures en ciment.', 'x']; a.path = ''; a.rk = 0; a.xp = 0; return ['Tu ranges ton chapeau et tu tournes la page. Le quartier t\'observe. Il a l\'habitude des gens qui changent de vie.', 'n']; } });
  L.push({ n: r54US() && r54Proh() ? 'Entrer dans un bar clandestin' : 'Passer la soirée au cabaret', d: 'Mot de passe, jazz et alcool douteux', run: () => {
    if (lim('r54bar', 2)) return ['Le portier ne te laisse plus entrer. Tu as déjà donné trois fois le mauvais mot de passe.', 'x'];
    fx({ money: -EM(rnd(20, 60)), happy: 6 });
    if (r54Proh() && r54US() && chance(.12)) { queue('r54_descente_bar'); return ['', 'q']; }
    return [pick(r54US() && !r54Proh() ? ['Tu passes la nuit dans un club de jazz enfumé. Le saxophoniste joue si longtemps que le barman s\'endort debout.', 'Tu danses le swing jusqu\'à l\'aube avec une inconnue qui danse mieux que toi. Elle te le fait remarquer, gentiment, toute la nuit.', 'Le whisky est enfin légal. Il a exactement le même goût que celui d\'avant, servi dans la même tasse à café, par habitude.'] : r54US() ? ['Tu frappes trois coups. Une petite fenêtre s\'ouvre. « Le mot de passe ? » « Espadon. » « Entre. » Dedans : de la fumée, un orchestre et un gin qui pique les yeux.', 'Le bar clandestin est caché derrière une fausse boucherie. Tu bois un whisky qui a le goût de pneu en écoutant la meilleure trompette de ta vie.', 'Tu danses le charleston jusqu\'à trois heures du matin. Tes chaussures sont mortes. Toi, presque.'] : ['Tu passes la nuit dans un cabaret enfumé. Une chanteuse en robe à paillettes chante si fort que les verres tremblent.', 'Un accordéoniste joue la java toute la nuit. Tu danses avec une inconnue qui te vole ton portefeuille. Elle te le rend en partant : il était vide.', 'Tu bois un verre de fée verte en cachette. L\'absinthe est interdite, mais le patron dit que c\'est « du sirop de menthe ». Très fort, le sirop.']), 'g'];
  } });
  L.push({ n: 'Parier sur un combat de boxe', d: 'Dans un entrepôt du port', run: () => { if (lim('r54boxe', 1)) return ['Ton bookmaker ne prend plus tes paris. Il dit que tu portes malheur.', 'x']; const m = Math.min(p.money, EM(200)); if (m <= 0) return ['Tu n\'as rien à parier.', 'x']; if (chance(.45)) { fx({ money: m, happy: 6 }); return [`Ton boxeur encaisse pendant neuf rounds, puis met l'autre K.-O. d'un seul coup. Tu gagnes ${fmt(m)}.`, 'g']; } fx({ money: -m, happy: -4 }); return [pick(['Ton boxeur tombe au premier round. Il ne s\'est même pas fait toucher. Le combat était truqué. Pas dans ton sens.', 'Ton boxeur gagne, mais le bookmaker a filé par la fenêtre avec la caisse.']), 'b']; } });
  if (p.age >= 16) L.push({ n: 'Faire profil bas', d: `Chaleur de la police : ${a.heat}/100`, run: () => { if (lim('r54low', 1)) return ['Tu fais déjà profil bas. Encore plus bas, et tu disparais.', 'x']; r54Heat(-rnd(10, 20)); fx({ happy: -2 }); return ['Tu restes chez toi, tu vas à la messe, tu salues les voisins. La police finit par t\'oublier un peu.', 'n']; } });
  L.push({ n: 'Changer de ville', d: `Aujourd'hui : ${R54_CITY[a.c].n}`, menu: () => Object.keys(R54_CITY).filter(k => k !== a.c).map(k => ({ n: R54_CITY[k].n, d: R54_CITY[k].d, run: () => { if (lim('r54move', 1)) return ['Tu viens déjà de déménager. Tes valises ne sont même pas défaites.', 'x']; const far = R54_CITY[k].nat !== R54_CITY[a.c].nat; fx({ money: -EM(far ? 600 : 150), happy: rnd(-2, 6) }); a.c = k; p.city = pick(R54_CITY[k].city); a.heat = Math.round(a.heat / 2); a.fam = ''; return [far ? `Tu traverses l'Atlantique en troisième classe sur un paquebot. Dix jours de mal de mer plus tard, tu débarques à ${R54_CITY[k].n}, ${p.city}.` : `Tu prends le train de nuit et tu débarques à ${R54_CITY[k].n}, ${p.city}. Ici, personne ne te connaît. Pour l'instant.`, 'g']; } })) });
  return L;
}
function r54Start(k) {
  const a = r54A(); a.path = k; a.rk = 0; a.xp = 0; fx({ happy: 6 });
  if (k === 'flic') { a.heat = 0; return [r54US() ? 'Tu prêtes serment. On te donne un insigne, un sifflet, une matraque et un conseil : « Ne fais confiance à personne, surtout pas à tes collègues. »' : 'Tu entres dans la police. On te donne un képi, une pèlerine et un vélo. Le vélo, c\'est pour poursuivre les voitures.', 'big']; }
  if (k === 'bootleg') { a.still = 0; return [r54US() ? 'Un vieux du quartier te confie ta première mission : livrer douze caisses de « lait » dans un camion. Le lait fait gling-gling dans les virages.' : 'Un cousin te propose de transporter de l\'absinthe interdite dans des bouteilles de limonade. Et de charger des caisses de cognac sur des bateaux pour l\'Amérique. Tout ça est très, très rentable.', 'big']; }
  if (k === 'club') return ['Tu commences tout en bas, à laver les verres dans un club de jazz. Le patron te dit : « Ici, tu ne vois rien, tu n\'entends rien, et tu souris. » Ça va être facile, il y a beaucoup de fumée.', 'big'];
  return ['Le caïd du quartier te met une pièce dans la main. « Va dire au boulanger qu\'il me doit sa protection. » Le boulanger te regarde, toi, gamin·e, et il paie. Tu viens d\'entrer dans le milieu.', 'big'];
}
function r54VoieMenu() {
  const p = S.p, a = p.maf, L = [];
  const win = (base, extra) => chance(base + a.rk * .06 + p.st.health / 700 + p.st.smarts / 900 + (extra || 0));
  if (a.path === 'gangster') {
    if (!a.fam) L.push({ n: 'Rejoindre une famille', d: 'Être protégé, et obéir', menu: () => R54_FAM[r54Nat()].map(f => ({ n: cap1(f[1]), d: f[2], run: () => { a.fam = f[0]; a.resp = clamp(a.resp + 5); r54Gain(4); return [`Tu entres dans ${f[1]}. On te présente au chef. Il te regarde longtemps, puis dit : « Si tu trahis, on te retrouvera. Si tu es loyal, on te retrouvera aussi, mais pour te donner de l'argent. »`, 'big']; } })) });
    L.push({ n: 'Racketter un commerce', d: 'La protection, ça se paie', danger: 1, run: () => {
      if (lim('r54rack', 2)) return ['Tous les commerçants du quartier ont déjà payé cette année. Certains deux fois, par peur.', 'x'];
      if (win(.6)) { const g = EM(rnd(300, 1200) * (1 + a.rk / 2)); fx({ money: g }); r54Heat(rnd(4, 8)); a.resp = clamp(a.resp + 3); r54Gain(rnd(5, 8)); return [`${pick(['Le boucher te tend une enveloppe sans même lever les yeux. Il ajoute un saucisson. « Pour la famille. »', 'Le patron du restaurant fait semblant de ne pas te voir, puis paie en tremblant. Tu lui laisses un pourboire. Il ne sait plus quoi penser.', 'Le blanchisseur refuse de payer. Tu reviens le lendemain avec deux amis. Il paie, et il repasse tes chemises gratuitement.'])} Tu récupères ${fmt(g)}.`, 'g']; }
      fx({ health: -rnd(8, 18), happy: -4 }); r54Heat(6); return [pick(['Le commerçant a un cousin dans la police. Et un fusil sous le comptoir. Tu repars en courant.', 'Le commerçant était déjà protégé par un autre gang. Ils viennent t\'expliquer la situation, à coups de poing.']), 'b'];
    } });
    if (a.rk >= 1) L.push({ n: 'Braquer une banque', d: 'Gros coup, gros risque', danger: 1, run: () => {
      if (lim('r54braq', 1)) return ['Toutes les banques du coin ont doublé leurs gardes. Laisse refroidir.', 'x'];
      if (win(.35)) { const g = EM(rnd(4000, 12000) * (1 + a.rk / 3)); fx({ money: g, happy: 10 }); r54Heat(rnd(18, 30)); a.resp = clamp(a.resp + 8); r54Gain(rnd(8, 12)); return [`${pick(['Chapeaux, imperméables et mitraillettes. Quatre minutes chrono. Vous ressortez avec des sacs pleins, sans un coup de feu.', 'Le directeur ouvre le coffre en pleurant. Ton complice lui offre un mouchoir. C\'est le braquage le plus poli de l\'année.'])} Ta part : ${fmt(g)}.`, 'big']; }
      if (chance(.08)) { die('dans un braquage qui a mal tourné, sous les balles de la police, ton chapeau toujours sur la tête.'); return ['…', 'b']; }
      r54Heat(25); if (chance(.5)) { const y = jail(rnd(24, 72)); return [`La police vous attendait à la sortie. On te passe les menottes devant les journalistes. ${y} ans de prison.`, 'b']; } fx({ health: -rnd(10, 25) }); return ['L\'alarme se déclenche. Vous fuyez à pied, poursuivis par la moitié de la police de la ville. Tu t\'en sors de justesse.', 'b'];
    } });
    L.push({ n: 'Arroser un flic du quartier', d: `Protection achetée : ${a.cops}`, run: () => { const c = EM(400 * (1 + a.cops)); if (p.money < c) return [`Il te faut ${fmt(c)} pour l'enveloppe.`, 'x']; fx({ money: -c }); a.cops = Math.min(5, a.cops + 1); a.heat = clamp(a.heat - 15); return [pick(['Tu glisses une enveloppe dans le journal du sergent. Il le replie sans rien dire. Désormais, il regarde ailleurs quand tu passes.', 'L\'inspecteur prend l\'enveloppe, compte les billets, et te dit : « Je n\'ai rien vu. Je ne vois jamais rien, d\'ailleurs. »']), 'n']; } });
    if (a.rk >= 2) L.push({ n: 'Prendre le contrôle d\'un quartier', d: 'Bars, paris, et tout le reste', danger: 1, run: () => { if (lim('r54quart', 1)) return ['Un quartier par an. Même les grands parrains prennent des vacances.', 'x']; if (win(.45, a.fam ? .1 : 0)) { a.stash += EM(2000); fx({ money: EM(rnd(2000, 5000)) }); r54Heat(10); a.resp = clamp(a.resp + 10); r54Gain(10); return ['Les bars, les salles de jeux et les marchands de journaux du quartier travaillent maintenant pour toi. Chaque mois, des enveloppes arrivent toutes seules.', 'big']; } queue('r54_fusillade'); return ['', 'q']; } });
  } else if (a.path === 'flic') {
    L.push({ n: 'Patrouiller', d: 'Sifflet et matraque', run: () => { if (lim('r54patr', 2)) return ['Tes semelles sont trouées. Le commissariat ne rembourse pas les chaussures.', 'x']; fx({ money: EM(rnd(100, 400)) }); r54Gain(rnd(4, 7)); return [pick(['Tu arrêtes un pickpocket, un ivrogne et un cheval échappé. Une journée normale.', 'Tu fais traverser des écoliers, tu sépares deux bagarreurs et tu reçois un sandwich gratuit. La belle vie.', 'Un gamin te vole ton sifflet. Tu le poursuis sur trois rues. Il siffle pendant toute la course.']), 'n']; } });
    if (r54Proh() || !r54US()) L.push({ n: r54US() ? 'Faire une descente dans un bar clandestin' : 'Faire une descente dans un cabaret à absinthe', d: 'Haches et bouteilles cassées', danger: 1, run: () => { if (lim('r54desc', 2)) return ['Le chef dit que tu casses trop de bouteilles. Ça coûte cher en paperasse.', 'x']; if (win(.55)) { fx({ money: EM(rnd(300, 900)), happy: 5 }); r54Gain(rnd(7, 11)); return [pick(['Vous défoncez la porte à la hache. Dedans : quarante clients, un orchestre et un juge. Le juge fait semblant de ne pas te reconnaître.', 'Tu vides cent bouteilles dans le caniveau. Tout le quartier sent le whisky pendant trois jours. Les chats titubent.']), 'g']; } fx({ health: -rnd(8, 18) }); return ['Le bar a été prévenu. Quand vous entrez, il n\'y a plus qu\'une salle vide et un vieux qui boit du lait. Et une bouteille vous tombe sur la tête en sortant.', 'b']; } });
    L.push({ n: 'Enquêter sur un gang', d: 'Indics, filatures et planques', run: () => { if (lim('r54enq', 1)) return ['Ton enquête avance. Lentement. Comme toutes les enquêtes.', 'x']; queue('r54_enquete'); return ['', 'q']; } });
    L.push({ n: 'Accepter une enveloppe', d: 'Tout le monde le fait, non ?', danger: 1, run: () => { if (lim('r54env', 1)) return ['Même les flics pourris ont des limites. Une par an.', 'x']; const g = EM(rnd(800, 2500) * (1 + a.rk / 2)); fx({ money: g }); a.corrupt++; return [`Un homme en costume te glisse une enveloppe : ${fmt(g)}. Tu n'as rien à faire. Juste à ne pas regarder certaines rues certains soirs.`, 'n']; } });
    if (a.rk >= 2) L.push({ n: 'Arrêter un gros bonnet', d: 'Le coup de ta carrière', danger: 1, run: () => { if (lim('r54boss', 1)) return ['Les gros bonnets, ça ne s\'arrête pas tous les jours.', 'x']; if (win(.35, -a.corrupt * .05)) { fx({ money: EM(3000), happy: 15 }); S.p.fame = clamp((S.p.fame || 0) + 6); r54Gain(15); return ['Six mois de filatures, trois indics, et un matin, à l\'aube, tu passes les menottes au boss lui-même, en pyjama. Ta photo fait la une de tous les journaux.', 'big']; } if (chance(.06)) { die('dans une fusillade, en essayant d\'arrêter un parrain. Toute la police de la ville a suivi ton enterrement.'); return ['…', 'b']; } fx({ health: -rnd(10, 20), happy: -8 }); return ['Le boss avait été prévenu par un de tes collègues. Quand tu arrives, il prend son petit-déjeuner en souriant, avec son avocat.', 'b']; } });
  } else if (a.path === 'bootleg') {
    L.push({ n: 'Distiller de l\'alcool', d: a.still ? `${a.still} alambic${a.still > 1 ? 's' : ''}` : 'Il te faut un alambic', run: () => { if (!a.still) return ['Sans alambic, tu ne peux faire que de la soupe.', 'x']; if (lim('r54dist', 2)) return ['Tes alambics chauffent trop. La moitié de l\'immeuble se plaint de l\'odeur.', 'x']; if (chance(.8)) { const g = EM(rnd(400, 900) * a.still); fx({ money: g }); r54Heat(rnd(3, 6)); r54Gain(rnd(5, 8)); return [`${pick(r54US() ? ['Ta baignoire est pleine de gin. Tu te laves chez le voisin. Ce gin te rapporte une fortune.', 'Ton whisky de maïs est si fort qu\'il fait fondre le bouchon. Les clients adorent.'] : ['Ton absinthe est d\'un vert parfait. Les artistes de Montmartre se l\'arrachent.', 'Ton pastis maison fait fureur sur le Vieux-Port. Les dockers en commandent par caisses.'])} Tu en tires ${fmt(g)}.`, 'g']; } fx({ health: -rnd(10, 20) }); return ['Ton alambic explose. Tu perds tes sourcils, une partie de ta cuisine, et l\'estime de tes voisins.', 'b']; } });
    L.push({ n: r54US() ? 'Livrer de nuit' : 'Charger un bateau pour l\'Amérique', d: 'Phares éteints, pied au plancher', danger: 1, run: () => { if (lim('r54liv', 2)) return ['Ton camion a besoin de pneus. Et toi de sommeil.', 'x']; if (chance(.25)) { queue('r54_course'); return ['', 'q']; } const g = EM(rnd(600, 1800) * (1 + a.rk / 2)); fx({ money: g }); r54Heat(rnd(4, 8)); r54Gain(rnd(6, 9)); return [`${pick(r54US() ? ['Tu livres quarante caisses dans un hôtel chic. Le portier te donne un pourboire. Le chef de la police de la ville était au bar.', 'Tu traverses le pont avec ta cargaison cachée sous des choux. Le douanier inspecte un chou. Ça passe.'] : ['Tu charges cent caisses de cognac sur un cargo pour Saint-Pierre-et-Miquelon, l\'île française au large du Canada. De là, elles finiront à New York. Tout est légal de ton côté. Presque.', 'Tu fais passer des bonbonnes d\'absinthe dans une charrette de melons. Les gendarmes contrôlent un melon. Ça passe.'])} Bénéfice : ${fmt(g)}.`, 'g']; } });
    if (a.still < 5) L.push({ n: 'Acheter un alambic', d: fmt(EM(1500 * (a.still + 1))), run: () => { const c = EM(1500 * (a.still + 1)); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); a.still++; return [pick(['Un plombier te monte un alambic dans une cave, derrière un faux mur. Il ne pose pas de questions. Il veut juste une bouteille par mois.', 'Tu installes un nouvel alambic dans une ferme abandonnée. Les vaches deviennent étrangement joyeuses.']), 'g']; } });
    if (a.car < 3) L.push({ n: 'Acheter une voiture plus rapide', d: ['Une vieille camionnette', 'Une berline gonflée', 'Un bolide de course'][a.car], run: () => { const c = EM(2500 * (a.car + 1)); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); a.car++; return [['Tu achètes une camionnette de livraison. Le moteur tousse, mais le double fond est spacieux.', 'Ta nouvelle berline a un moteur gonflé et des plaques interchangeables. Les flics n\'ont jamais vu une voiture changer de numéro aussi vite.', 'Tu as maintenant la voiture la plus rapide de la ville. Même les motards de la police te font un signe quand tu les doubles.'][a.car - 1], 'g']; } });
  } else if (a.path === 'club') {
    if (a.rk >= 3 && !a.club) L.push({ n: 'Ouvrir ton propre club', d: fmt(EM(8000)), run: () => { const c = EM(8000); if (p.money < c) return [`Il te faut ${fmt(c)} pour la salle, le piano et les premières enveloppes.`, 'x']; fx({ money: -c, happy: 10 }); a.club = 1; return [`Tu ouvres ton club : le « ${S.p.last} Club ». Une porte discrète, une salle rouge et dorée, un piano qui a déjà vécu. Le premier soir, c'est plein.`, 'big']; } });
    if (a.club && a.club < 3) L.push({ n: 'Agrandir ton club', d: fmt(EM(12000 * a.club)), run: () => { const c = EM(12000 * a.club); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c, happy: 8 }); a.club++; return [a.club === 2 ? 'Tu rachètes l\'étage du dessus et tu ajoutes une piste de danse. Les gens font la queue jusqu\'au coin de la rue.' : 'Ton club devient le plus chic de la ville : deux orchestres, un escalier en marbre et un salon privé où les maires et les parrains jouent aux cartes ensemble.', 'big']; } });
    L.push({ n: 'Organiser une grande soirée', d: 'Musique jusqu\'au matin', run: () => { if (lim('r54soir', 2)) return ['Ton orchestre a les lèvres en sang. Laisse-le se reposer.', 'x']; const star = pick(R54_STAR[r54Nat()]); const g = EM(rnd(500, 1500) * (1 + a.club)); fx({ money: a.club ? g : Math.round(g / 3), happy: 8 }); a.resp = clamp(a.resp + 3); r54Gain(rnd(6, 9)); if (r54Proh() && r54US()) r54Heat(rnd(3, 6)); return [`${star} joue toute la nuit. ${pick(['À deux heures du matin, toute la salle danse sur les tables.', 'Un millionnaire pleure au premier rang. Il laisse un pourboire énorme.', 'Un gangster et un juge dansent ensemble. Ils font semblant de ne pas se connaître.'])} ${a.club ? `Recette : ${fmt(g)}.` : `Ton pourboire : ${fmt(Math.round(g / 3))}.`}`, 'g']; } });
    L.push({ n: 'Engager une star', d: 'Le public suivra', run: () => { if (lim('r54star', 1)) return ['Tu as déjà ta star cette année. Elle est jalouse.', 'x']; if (!a.club && a.rk < 3) return ['C\'est le patron qui engage les stars. Pas toi. Pas encore.', 'x']; queue('r54_star'); return ['', 'q']; } });
    L.push({ n: 'Payer la protection', d: 'Sinon, ça casse', run: () => { const c = EM(600 * (1 + a.club)); if (p.money < c) return [`La protection coûte ${fmt(c)}. Tu ne les as pas.`, 'x']; fx({ money: -c }); a.prot = yearNow(); return ['Le gars du gang compte les billets, hoche la tête et te tapote la joue. « Ton club est en sécurité. Pour cette année. »', 'n']; } });
  }
  return L;
}

/* ---------- Les événements ---------- */
ev({ id: 'r54_descente_bar', title: 'Descente de police !', if: s => r54U() && !!s.p.maf,
  t: () => 'Un coup de sifflet. « POLICE ! » La porte vole en éclats. Les clients jettent leurs verres sous les tables, l\'orchestre continue de jouer par réflexe.',
  c: [['Sortir par la porte secrète', () => { if (chance(.65)) return ['Tu files par la porte cachée derrière les toilettes, tu traverses une cuisine, deux cours et un poulailler. Tu es dehors. Avec une plume sur le chapeau.', 'g']; fx({ money: -EM(100) }); return ['La porte secrète était fermée à clé. On t\'embarque avec tout le monde. Amende, et une nuit au poste avec un saxophoniste qui chante.', 'b']; }],
    ['Faire semblant de boire du thé', () => { if (chance(.5)) { fx({ happy: 6 }); return ['Tu bois ta tasse de « thé » avec l\'air le plus innocent du monde. Le policier sent ta tasse, te regarde, et passe son chemin. Il sourit.', 'g']; } fx({ money: -EM(150) }); return ['Le policier goûte ton thé. Il tousse pendant une minute. Tu prends une amende, lui prend ta tasse.', 'b']; }]] });
ev({ id: 'r54_fusillade', title: 'Fusillade', if: s => r54U() && !!s.p.maf,
  t: () => 'Tu manges tranquillement des pâtes au restaurant quand trois voitures noires s\'arrêtent devant la vitrine. Les vitres se baissent. Le patron hurle « À terre ! ».',
  c: [['Plonger sous la table', () => { if (chance(.75)) { fx({ happy: -8 }); return ['Tu plonges sous la table. Les balles passent au-dessus de toi. Quand c\'est fini, il ne reste plus une vitre intacte, mais tes pâtes sont toujours chaudes.', 'n']; } fx({ health: -rnd(20, 35) }); if (S.p.st.health <= 0) { die('dans une fusillade au restaurant, la fourchette encore à la main.'); return ['…', 'b']; } return ['Une balle te touche à l\'épaule. Tu passes trois semaines à l\'hôpital. Le médecin ne pose pas de questions. Il a l\'habitude.', 'b']; }],
    ['Riposter', () => { if (S.p.maf.path !== 'gangster' && S.p.maf.path !== 'flic') { fx({ health: -rnd(15, 30) }); return ['Tu lances ta fourchette. C\'est tout ce que tu as. Tu prends une balle dans la jambe pour ta peine.', 'b']; } if (chance(.45 + S.p.maf.rk * .06)) { S.p.maf.resp = clamp(S.p.maf.resp + 12); fx({ happy: 8 }); return ['Tu renverses la table et tu tires. Les voitures repartent en trombe. Le lendemain, tout le quartier sait que tu ne recules jamais.', 'big']; } fx({ health: -rnd(20, 40) }); if (S.p.st.health <= 0) { die('dans une fusillade, en ripostant seul·e contre trois voitures. Le quartier en parle encore.'); return ['…', 'b']; } return ['Tu tires, ils tirent plus. Tu te réveilles à l\'hôpital, avec deux balles en moins dans le corps et une rancune en plus.', 'b']; }]] });
ev({ id: 'r54_ciment', title: 'Les chaussures en ciment', if: s => r54U() && !!s.p.maf && s.p.maf.path === 'gangster',
  t: () => 'Deux types de la famille t\'invitent à « faire une balade au port ». Sur le quai, un seau de ciment frais t\'attend. Quelqu\'un pense que tu as trop parlé.',
  c: [['Jurer que tu n\'as rien dit', () => { if (chance(.4 + S.p.maf.resp / 250)) { S.p.maf.resp = clamp(S.p.maf.resp + 5); return ['Tu parles, tu jures sur ta mère, sur la Vierge et sur ton chien. Ils se regardent. Ils te croient. Ils vident le seau dans la mer. Tu respires.', 'big']; } die('au fond du port, les pieds dans le ciment. Les poissons ne parlent pas non plus.'); return ['…', 'b']; }],
    ['Sauter dans l\'eau avant', () => { if (chance(.5)) { S.p.maf.fam = ''; r54Heat(10); return ['Tu sautes dans le port avant qu\'ils ne comprennent. Tu nages sous l\'eau jusqu\'à un bateau de pêche. Tu dois changer de famille. Et de ville, peut-être.', 'big']; } die('noyé·e dans le port en essayant d\'échapper aux chaussures en ciment. Ironique.'); return ['…', 'b']; }],
    ['Leur proposer de l\'argent', () => { const g = Math.min(S.p.money, EM(3000)); if (g < EM(1000)) { die('au fond du port. Tu n\'avais pas assez d\'argent pour acheter ta vie.'); return ['…', 'b']; } fx({ money: -g }); return [`Tu leur proposes ${fmt(g)}. Ils comptent, se regardent, et rangent le seau. « On dira au patron que t'es tombé à l'eau tout seul, mais qu'on t'a repêché. »`, 'n']; }]] });
ev({ id: 'r54_proces', title: 'Le procès', if: s => r54U() && !!s.p.maf,
  t: () => 'Le procureur a enfin un dossier contre toi. Ton procès fait la une : les journalistes se battent pour une place, et ton avocat porte son plus beau costume.',
  c: [['Acheter le jury', () => { const c = EM(rnd(3000, 6000)); if (S.p.money < c) { const y = jail(rnd(36, 96)); return [`Tu n'as pas assez pour acheter le jury. Il te condamne à ${y} ans. Il était honnête, en plus.`, 'b']; } fx({ money: -c }); if (chance(.7)) { S.p.maf.heat = 20; return [`Ça coûte ${fmt(c)}, mais les douze jurés te déclarent innocent·e à l'unanimité. L'un d'eux te fait un clin d'œil en sortant.`, 'big']; } const y = jail(rnd(24, 60)); return [`Un juré a parlé au juge. Tu prends ${y} ans, et une enquête pour corruption.`, 'b']; }],
    ['Payer le meilleur avocat', () => { const c = EM(2000); fx({ money: -Math.min(S.p.money, c) }); if (chance(.45)) { S.p.maf.heat = 30; return ['Ton avocat fait pleurer le jury en parlant de ta grand-mère. Tu sors libre. Tu n\'as jamais eu de grand-mère.', 'big']; } const y = jail(rnd(24, 72)); return [`Malgré ton avocat, tu es condamné·e à ${y} ans. Il te dit « On fera appel. » Il dit ça à tout le monde.`, 'b']; }],
    ['Balancer tes complices', () => { S.p.maf.heat = 0; S.p.maf.fam = ''; S.p.maf.snitch = 1; fx({ happy: -10 }); return ['Tu racontes tout au procureur. Tu sors libre, avec un nouveau nom et un billet de train. Mais désormais, toute la pègre te cherche.', 'b']; }]] });
ev({ id: 'r54_enquete', title: 'L\'enquête', if: s => r54U() && !!s.p.maf && s.p.maf.path === 'flic',
  init: () => ({ g: pick(R54_FAM[R54_CITY[S.p.maf.c].nat])[1] }),
  t: (s, c) => `Ton indic, un cireur de chaussures qui entend tout, te souffle que ${c.g} prépare une grosse livraison au port, cette nuit.`,
  c: [['Monter une planque', (s, c) => { if (chance(.5 + S.p.maf.rk * .05)) { fx({ happy: 10, money: EM(rnd(500, 1500)) }); r54Gain(12); return ['Toute la nuit dans une voiture froide, avec un café encore plus froid. À quatre heures, le camion arrive. Vous les cueillez tous. Ton capitaine te serre la main.', 'big']; } fx({ happy: -5 }); return ['Personne ne vient. Ton indic t\'a vendu de fausses informations. Le lendemain, tu le vois avec des chaussures neuves.', 'b']; }],
    ['Prévenir le gang contre une enveloppe', (s, c) => { S.p.maf.corrupt += 2; fx({ money: EM(rnd(1500, 3000)) }); return [`Tu passes un coup de fil à ${c.g}. Le lendemain, une grosse enveloppe t'attend dans ta boîte aux lettres. Tu es maintenant un flic pourri. Un flic pourri riche.`, 'n']; }]] });
ev({ id: 'r54_course', title: 'Course-poursuite', if: s => r54U() && !!s.p.maf,
  t: () => 'Des phares s\'allument derrière toi. Une sirène. Ta voiture est pleine de caisses qui font gling-gling. La police te prend en chasse.',
  c: [['Accélérer', () => { const a = S.p.maf; if (chance(.4 + a.car * .15)) { fx({ happy: 8, money: EM(rnd(800, 2000)) }); r54Gain(8); return [pick(['Pied au plancher, tu prends un virage sur deux roues, tu traverses un marché et tu disparais dans une ruelle. Les caisses sont intactes. Une seule bouteille est cassée : tu la bois.', 'Tu passes sous un train qui arrive, avec dix centimètres d\'avance. La police, elle, attend que le train passe. Bien joué.']), 'big']; } r54Heat(15); if (chance(.4)) { const y = jail(rnd(12, 36)); return [`Tu finis dans un poteau. Les policiers sortent de leur voiture en souriant. ${y} an${y > 1 ? 's' : ''} de prison.`, 'b']; } fx({ health: -rnd(10, 22) }); return ['Tu finis dans le fossé. Tu t\'enfuis à pied dans les champs, mais tu as perdu toute la cargaison.', 'b']; }],
    ['Jeter les caisses par la fenêtre', () => { fx({ happy: -4 }); return ['Tu jettes les caisses une par une. La police s\'arrête pour les ramasser. Tu t\'en sors, mais tu as perdu la livraison. La police, elle, fait la fête ce soir.', 'n']; }]] });
ev({ id: 'r54_star', title: 'La star', if: s => r54U() && !!s.p.maf,
  init: () => ({ n: pick(R54_STAR[R54_CITY[S.p.maf.c].nat]) }),
  t: (s, c) => `${c.n} accepte de jouer dans ton club. Il y a juste une condition : un cachet énorme, une loge avec un piano blanc et un perroquet qui parle français.`,
  c: [['Accepter toutes les conditions', (s, c) => { const k = EM(2500); if (S.p.money < k) return [`Tu n'as pas ${fmt(k)}. ${c.n} part jouer chez ton concurrent.`, 'b']; fx({ money: -k, happy: 10 }); S.p.maf.star = c.n; S.p.maf.resp = clamp(S.p.maf.resp + 8); r54Gain(8); return [`${c.n} joue chez toi tous les vendredis. Le club ne désemplit plus. Le perroquet parle surtout anglais, mais personne ne se plaint.`, 'big']; }],
    ['Négocier', (s, c) => { if (chance(.5)) { S.p.maf.star = c.n; fx({ happy: 6 }); return [`Après trois heures et deux bouteilles, ${c.n} accepte la moitié du cachet. Sans le perroquet.`, 'g']; } return [`${c.n} se lève, met son chapeau et sort sans un mot. Le lendemain, il joue chez ton concurrent.`, 'b']; }]] });
ev({ id: 'r54_impots', title: 'Le fisc', if: s => r54U() && !!s.p.maf && s.p.money > EM(5000),
  t: () => 'Un petit homme à lunettes, avec une serviette en cuir, vient te voir. Il est du fisc. Il ne s\'intéresse pas à tes crimes. Juste à tes impôts. C\'est bien plus dangereux.',
  c: [['Payer tes impôts', () => { const g = Math.round(S.p.money * .3); fx({ money: -g, happy: -6 }); return [`Tu paies ${fmt(g)}. Le petit homme range ses papiers en souriant. Tu viens de faire la chose la plus honnête de ta carrière.`, 'n']; }],
    ['Lui proposer une enveloppe', () => { if (chance(.4)) { fx({ money: -EM(1500) }); return ['Il prend l\'enveloppe, la pèse, et la range. « Votre dossier est perdu. Ça arrive, les dossiers perdus. »', 'n']; } const y = jail(rnd(36, 84)); return [`Il était incorruptible. Tu prends ${y} ans pour fraude fiscale et tentative de corruption. Comme les plus grands.`, 'b']; }],
    ['Prétendre que tu es pauvre', () => { if (chance(.3)) return ['Tu reçois le contrôleur dans une chambre vide, en vieux pyjama, avec une soupe aux choux. Il repart ému. Il te laisse même une pièce.', 'g']; const y = jail(rnd(24, 60)); return [`Il a vu ta voiture garée devant. ${y} ans pour fraude fiscale.`, 'b']; }]] });
ev({ id: 'r54_journaliste', title: 'Le journaliste', if: s => r54U() && !!s.p.maf && s.p.age >= 18,
  t: () => 'Un journaliste au chapeau mou veut écrire ton portrait pour la une du Crieur du Soir. Il promet de te rendre célèbre.',
  c: [['Accepter l\'interview', () => { S.p.fame = clamp((S.p.fame || 0) + 6); S.p.maf.resp = clamp(S.p.maf.resp + 5); r54Heat(8); return ['Ta photo fait la une, avec ton plus beau sourire et ton plus beau chapeau. Tout le monde te reconnaît dans la rue. La police aussi.', 'big']; }],
    ['Lui fermer la porte au nez', () => ['Il écrit l\'article quand même, avec un portrait-robot où tu ressembles à une poire. Tu es vexé·e, mais tranquille.', 'n']]] });
ev({ id: 'r54_absinthe', title: 'La fée verte', if: s => r54U() && !!s.p.maf && !r54US() && s.p.age >= 18,
  t: () => 'Dans l\'arrière-salle d\'un café, un vieux poète te sert un verre d\'absinthe interdite, avec un sucre sur une cuillère trouée. « Bois. Tu verras la fée verte. »',
  c: [['Boire', () => { if (chance(.6)) { fx({ happy: 10 }); return ['Tu vois la fée verte. Elle a une moustache et elle te dit des choses très profondes sur les escargots. Tu ne te souviens de rien le lendemain, mais c\'était magnifique.', 'g']; } fx({ health: -8, happy: -4 }); return ['Tu vois la fée verte. Elle est furieuse et elle te poursuit dans tout Montmartre. Tu te réveilles dans une fontaine.', 'b']; }],
    ['Laisser le poète boire ton verre', () => { fx({ happy: 4 }); return ['Le poète boit ton verre, puis le sien, puis te récite trois heures de poèmes. L\'un d\'eux parle de toi. Il est très beau, et un peu faux.', 'n']; }]] });
const R54_EVT = ['r54_fusillade', 'r54_journaliste', 'r54_absinthe', 'r54_impots'];
const R54_SC = ['Un gamin qui vend des journaux crie si fort « Édition spéciale ! » que tu en achètes trois. C\'est la même édition.', 'Un cireur de chaussures te dit qu\'il sait tout ce qui se passe dans le quartier. Pour une pièce, il te le dit. Pour deux, il oublie.', 'Il pleut si fort que les caniveaux débordent. On dit que c\'est le whisky que la police a vidé hier.', 'Une voiture noire passe lentement devant chez toi. Puis repasse. Puis s\'arrête. C\'était un livreur de fleurs perdu.', 'Le gramophone du voisin joue le même disque de jazz depuis trois jours. Tu connais le solo de trompette par cœur.'];

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead || !r54U() || !p.maf) return; const a = p.maf, y = yearNow();
  r54Fix();
  for (const [hy, t] of R54_HIST) if (hy === y && p.age >= 6) say(t, 'big', 'Histoire');
  if (y === 1934 && a.path === 'bootleg' && r54US() && !p.flags.r54fin) { p.flags.r54fin = 1; say('La Prohibition est finie. Ton alcool est maintenant légal, et ton métier ne sert plus à rien. Tu peux ouvrir une distillerie honnête, ou trouver autre chose à faire passer.', 'big', 'La ville'); }
  if (p.age >= 6 && chance(.25)) say(pickFresh(R54_NEWS[r54Era()], 'n54_' + r54Era()), 'n', 'Le Crieur du Soir');
  else if (p.age >= 6 && chance(.12)) say(pickFresh(R54_SC, 'n54s'), 'n', 'La ville');
  if (p.prison) return;
  a.heat = clamp(a.heat - 3 - a.cops);
  if (a.club) { fx({ money: EM(800 * a.club) }); if (a.prot !== y - 1 && a.prot !== y && chance(.25)) say('Le gang du quartier est passé « parler » à ton club pendant la nuit. Tu as perdu deux tables, un miroir et ton barman préféré, qui a démissionné.', 'b', 'Ton club'); }
  if (a.path === 'flic' && a.corrupt >= 3 && chance(.12)) { queue('r54_proces'); return; }
  if (a.path !== 'flic' && a.heat >= 60 && chance(.3)) { queue('r54_proces'); return; }
  if (a.path === 'gangster' && a.rk >= 1 && chance(.05)) { queue('r54_ciment'); return; }
  if (a.snitch && chance(.12)) { queue('r54_ciment'); return; }
  if (p.age >= 16 && chance(.22)) queue(pick(R54_EVT));
})(crimeYear);

/* ---------- Métiers de l'époque ---------- */
JOB_CATS.ville30 = 'Métiers de la ville';
const r54J = () => r54U();
JOBS.push(
  J('mf_cireur', 'ville30', 3000, ['Cireur de chaussures', 'Cireuse de chaussures'], { age: 10, where: r54J }),
  J('mf_crieur', 'ville30', 3500, ['Crieur de journaux', 'Crieuse de journaux'], { age: 10, where: r54J }),
  J('mf_taxi', 'ville30', 8000, ['Chauffeur de taxi', 'Chauffeuse de taxi'], { age: 18, where: r54J }),
  J('mf_musicien', 'ville30', 9000, L([['Musicien de jazz', 'Musicienne de jazz'], 1], [['Chef d\'orchestre', 'Cheffe d\'orchestre'], 2]), { age: 16, where: r54J }),
  J('mf_chant', 'ville30', 9000, L([['Chanteur de cabaret', 'Chanteuse de cabaret'], 1], [['Vedette de la nuit', 'Vedette de la nuit'], 2.5]), { age: 16, where: r54J }),
  J('mf_danse', 'ville30', 7000, ['Danseur de charleston', 'Danseuse de charleston'], { age: 16, minH: 50, where: r54J }),
  J('mf_journ', 'ville30', 11000, L([['Reporter de faits divers', 'Reporter de faits divers'], 1], [['Grand reporter', 'Grande reporter'], 1.8]), { age: 20, minS: 55, where: r54J }),
  J('mf_detect', 'ville30', 12000, ['Détective privé', 'Détective privée'], { age: 22, minS: 50, where: r54J }),
  J('mf_avocat', 'ville30', 20000, ['Avocat des gangs', 'Avocate des gangs'], { age: 25, minS: 65, where: r54J }),
  J('mf_barman', 'ville30', 7500, ['Barman de bar clandestin', 'Barmaid de bar clandestin'], { age: 18, where: r54J }),
  J('mf_garage', 'ville30', 8500, ['Mécanicien de voitures rapides', 'Mécanicienne de voitures rapides'], { age: 16, where: r54J }),
  J('mf_docker', 'ville30', 6000, ['Docker', 'Docker'], { age: 16, minH: 45, where: r54J })
);

/* ---------- Statut, fiche, légende ---------- */
status = (orig => () => { const r = orig(); const p = S.p; if (r54U() && p && p.maf && !S.dead && !p.prison) { const i = r.lastIndexOf(' · '); if (i > 0) return `${r.slice(0, i)} · 🎩 ${R54_CITY[p.maf.c].n}`; } return r; })(status);
r43Info = (orig => function () {
  const p = S.p, a = p && p.maf; if (!r54U() || !a) return orig.apply(this, arguments);
  const E = UNI_ERAS.mafia[r54Era() - 1];
  return `<div class="card kv">${kv('Ville', esc(R54_CITY[a.c].n))}${kv('Quartier', esc(p.city))}${kv('Époque', esc(E.n))}${kv('Ta voie', esc(a.path ? r54T() : p.age < 15 ? 'Trop jeune pour choisir' : 'Aucune pour l\'instant'))}${a.fam ? kv('Famille', esc(cap1(r54FamN()))) : ''}${a.still ? kv('Alambics', String(a.still)) : ''}${a.club ? kv('Ton club', esc(`${S.p.last} Club`)) : ''}${a.star ? kv('Ta star', esc(a.star)) : ''}${a.cops ? kv('Flics achetés', String(a.cops)) : ''}${barKV(`Respect (${a.resp})`, a.resp, '--good')}${barKV(`Chaleur de la police (${a.heat})`, a.heat, '--bad')}</div>`;
})(r43Info);
ribbon = (orig => function () { const p = S.p, a = p && p.maf; if (a && a.path && a.rk >= 4) return r54T(); if (a && a.snitch) return G('La Balance', 'La Balance'); return orig.apply(this, arguments); })(ribbon);
