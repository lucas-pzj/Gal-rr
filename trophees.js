/* ===== GALÈRE v5.59 — Trophées et défis : une soixantaine de nouveaux trophées (sérieux ou trash) pour tous les systèmes,
   des défis de vie à choisir pendant l'enfance, et des défis du jour et de la semaine. ===== */

const pal = () => (S.p.sport && S.p.sport.pal) || [];
const hasPal = re => pal().some(x => re.test(x));
const petsAlive = () => rels('pet');
const deadBy = re => !!(S.dead && re.test(S.dead.cause || ''));
const TROPH = [
  /* Religion */
  ['Foi & Héritage', 'pape', 'Habemus papam', 'Être élu pape au conclave', p => !!p.flags.pape],
  ['Foi & Héritage', 'cardinal', 'En pourpre', 'Devenir cardinal', p => !!p.flags.cardinal],
  ['Foi & Héritage', 'hajji', 'Hajji', 'Accomplir le pèlerinage à La Mecque', p => !!p.flags.hajji],
  ['Foi & Héritage', 'pelerin', 'Pèlerin infatigable', 'Faire 3 pèlerinages dans une même vie', p => Object.keys(p.flags).filter(k => k.startsWith('pel_')).reduce((t, k) => t + p.flags[k], 0) >= 3],
  ['Foi & Héritage', 'convers', 'Girouette spirituelle', 'Changer de religion 3 fois', p => p.faith && (p.faith.conv || 0) >= 3],
  ['Foi & Héritage', 'juste', 'Juste parmi les nations', 'Cacher une famille persécutée jusqu\'à la Libération', p => !!p.flags.juste],
  ['Foi & Héritage', 'heritier', 'Fils ou fille de', 'Reprendre la carrière de ton parent', p => !!(p.legacy && (p.legacy.jobDone || p.legacy.gangDone || p.legacy.illDone || p.legacy.polDone) && (p.job || p.gang || p.ill || p.pol))],
  ['Foi & Héritage', 'dynastie5', 'Lignée éternelle', 'Atteindre la 5e génération d\'une même famille', p => p.gen >= 5],
  /* Amour */
  ['Amour & Ruptures', 'donjuan', 'Don Juan', 'Avoir eu 12 amoureux·ses dans sa vie', p => p.lovers >= 12],
  ['Amour & Ruptures', 'exs', 'Collectionneur d\'ex', 'Avoir 5 ex en même temps dans tes contacts', p => rels('ex').length >= 5],
  ['Amour & Ruptures', 'star', 'Couple glamour', 'Sortir avec une star', p => p.rels.some(r => r.star && ['lover', 'spouse', 'ex'].includes(r.type))],
  ['Amour & Ruptures', 'libre', 'Libre comme l\'air', 'Vivre en couple libre', p => p.rels.some(r => r.open && r.alive)],
  ['Amour & Ruptures', 'vieuxcouple', 'Noces d\'or', 'Rester marié·e 50 ans à la même personne', p => { const s = rels('spouse')[0]; return !!s && s.yrs >= 50; }],
  /* Voyages, animaux, maison */
  ['Voyages & Maison', 'routard', 'Routard', 'Remplir ton carnet de voyage avec 10 destinations', p => p.carnet && p.carnet.t.length >= 10],
  ['Voyages & Maison', 'lune', 'Petit pas pour l\'homme', 'Passer un week-end sur la Lune', p => p.carnet && p.carnet.t.some(t => /Lune|Mars/.test(t.n))],
  ['Voyages & Maison', 'voyagedenfer', 'Vacances de l\'enfer', 'Rentrer d\'un voyage avec un moral sous 25', p => p.carnet && p.carnet.t.some(t => t.m < 25)],
  ['Voyages & Maison', 'zoo', 'Arche de Noé', 'Avoir 6 animaux vivants en même temps', p => petsAlive().length >= 6],
  ['Voyages & Maison', 'fauve', 'Dompteur du dimanche', 'Adopter un fauve', p => p.rels.some(r => r.type === 'pet' && PET_WILD[r.species] >= 2)],
  ['Voyages & Maison', 'tigresaisi', 'Mais il était gentil !', 'Te faire saisir un animal interdit par la police', p => Object.keys(p.flags).some(k => k.startsWith('wild') && p.flags[k] === 2)],
  ['Voyages & Maison', 'concours', 'Meilleur ami primé', 'Gagner 3 concours ou courses avec le même animal', p => p.rels.some(r => (r.wins || 0) >= 3)],
  ['Voyages & Maison', 'baron_immo', 'Marchand de sommeil… honnête', 'Avoir 3 biens en location en même temps', p => p.assets.filter(a => a.rented && !a.main).length >= 3],
  ['Voyages & Maison', 'ile', 'Robinson de luxe', 'Posséder une île privée', p => p.assets.some(a => /Île privée/.test(a.n))],
  ['Voyages & Maison', 'renovateur', 'Roi du chantier', 'Faire 4 rénovations sur une même maison', p => p.assets.some(a => (a.upg || []).length >= 4)],
  /* Sport */
  ['Sport mondial', 'ldc', 'Grande oreille', 'Gagner la Ligue des champions', () => hasPal(/^Ligue des champions \d/)],
  ['Sport mondial', 'liberta', 'Gloria eterna', 'Gagner la Copa Libertadores', () => hasPal(/Libertadores/)],
  ['Sport mondial', 'can', 'Roi d\'Afrique', 'Gagner la Coupe d\'Afrique des nations', () => hasPal(/Coupe d'Afrique des nations/)],
  ['Sport mondial', 'mondial', 'Champion du monde', 'Gagner la Coupe du monde avec ta sélection', () => hasPal(/^Champion(ne)? \(Coupe du monde\)|Champion du monde/)],
  ['Sport mondial', 'clubmonde', 'Maître du monde (des clubs)', 'Gagner la Coupe du monde des clubs', () => hasPal(/Coupe du monde des clubs/)],
  ['Sport mondial', 'doublecoupe', 'Collectionneur de coupes', 'Avoir 10 lignes à ton palmarès', () => pal().length >= 10],
  ['Sport mondial', 'nba', 'Rêve américain', 'Jouer en NBA', p => p.sport && p.sport.con && /NBA/.test(String(tierName(p.sport)))],
  /* Crime & prison */
  ['Crime & Prison', 'evade', 'La grande évasion', 'S\'évader de prison', p => (p.flags.escapes || 0) >= 1],
  ['Crime & Prison', 'evade3', 'Insaisissable', 'S\'évader 3 fois', p => (p.flags.escapes || 0) >= 3],
  ['Crime & Prison', 'casier', 'Casier XXL', 'Avoir 5 condamnations', p => (p.record || 0) >= 5],
  ['Crime & Prison', 'pirate', 'Capitaine Crochet', 'Devenir capitaine pirate', p => p.ill && p.ill.k === 'pirate' && p.ill.rank >= 3],
  ['Crime & Prison', 'blanc', 'Blanc comme neige', 'Atteindre 80 ans avec un casier vierge', p => p.age >= 80 && !p.record],
  /* Travail & mini-jeux */
  ['Travail & Mini-jeux', 'parfait', 'Employé·e du mois', 'Réussir une journée parfaite au boulot', p => !!p.flags.jgPerfect],
  ['Travail & Mini-jeux', 'major', 'Major de promo', 'Faire 5/5 aux révisions d\'un examen', p => !!p.flags.exam5],
  ['Travail & Mini-jeux', 'triche', 'Pris la main dans le sac', 'Te faire prendre avec une antisèche', p => !!p.flags.cheatCaught],
  ['Travail & Mini-jeux', 'entretien', 'Embauché·e haut la main', 'Réussir un entretien sans faute', p => !!p.flags.ivPerfect],
  /* Fins de vie */
  ['Fins mémorables', 'mortcroisade', 'Deus vult… pas', 'Mourir en croisade', () => deadBy(/croisade/)],
  ['Fins mémorables', 'mortpelerin', 'Le chemin, pas la destination', 'Mourir sur la route d\'un pèlerinage', () => deadBy(/sur la route de/)],
  ['Fins mémorables', 'mortnaufrage', 'Titanic', 'Mourir dans un naufrage', () => deadBy(/naufrage/)],
  ['Fins mémorables', 'mortjeune', 'Vis vite', 'Mourir avant 30 ans', () => !!S.dead && S.dead.age < 30],
  ['Fins mémorables', 'mortriche', 'On ne l\'emporte pas avec soi', 'Mourir avec plus de 100 millions', () => !!S.dead && S.dead.worth >= 1e8]
];
TROPH.forEach(([cat, id, n, d, ok]) => CHALLENGES.push({ cat, id, n, d, ok }));

/* ---------- Drapeaux posés par les autres systèmes ---------- */
jobGameEnd = (orig => (sc, mx) => { if (sc / mx >= .9) S.p.flags.jgPerfect = 1; return orig(sc, mx); })(jobGameEnd);
examEnd = (orig => (c, ok, N) => { if (ok >= N) S.p.flags.exam5 = 1; return orig(c, ok, N); })(examEnd);
(() => { const E = EV.exam_prep; if (!E) return; const f = E.c[1][1]; E.c[1][1] = (s, c) => { const r = f(s, c); if (r[1] === 'b') s.p.flags.cheatCaught = 1; return r; }; })();
(() => { const E = EV.pet_saisie; if (!E) return; E.c.forEach(ch => { const f = ch[1]; ch[1] = (s, c) => { const r = f(s, c); s.p.flags['wild' + c.rid] = 2; return r; }; }); })();
mgInterview = (orig => (j, o, stu) => orig(j, (jj, ss) => { if ((S.p._iv || 0) >= .3) S.p.flags.ivPerfect = 1; return o(jj, ss); }, stu))(mgInterview);

/* ---------- Défis de vie ---------- */
const MISSIONS = [
  ['riche40', 'Devenir millionnaire avant 40 ans', 40, p => netWorth() >= 1e6],
  ['marie25', 'Te marier avant 25 ans', 25, p => rels('spouse').length > 0],
  ['enfants3', 'Avoir 3 enfants avant 45 ans', 45, p => rels('kid').length >= 3],
  ['pays3', 'Vivre dans 3 pays avant 50 ans', 50, p => p.lived.length >= 3],
  ['voyages5', 'Faire 5 voyages avant 40 ans', 40, p => p.carnet && p.carnet.t.length >= 5],
  ['proprio30', 'Être propriétaire avant 30 ans', 30, p => ownsHome()],
  ['celebre', 'Devenir célèbre (célébrité 60) avant 50 ans', 50, p => (p.fame || 0) >= 60],
  ['nonprison', 'Atteindre 60 ans sans jamais aller en prison', 60, p => p.age >= 60 && !p.record],
  ['vieux90', 'Vivre jusqu\'à 90 ans', 90, p => p.age >= 90],
  ['animaux4', 'Avoir 4 animaux en même temps avant 50 ans', 50, p => rels('pet').length >= 4],
  ['diplome', 'Décrocher un diplôme supérieur avant 30 ans', 30, p => EDU_RANK[p.degree] >= 3],
  ['chef', 'Diriger une entreprise avant 45 ans', 45, p => (p.cos || []).length > 0 || (p.job && /PDG|Directeur|Directrice|CEO/.test(p.job.title))],
  ['champion', 'Gagner un titre sportif avant 35 ans', 35, p => pal().length > 0],
  ['elu', 'Être élu·e avant 50 ans', 50, p => !!(p.pol && p.pol.off)],
  ['pape', 'Devenir pape', 85, p => !!p.flags.pape, p => p.gender === 'M' && p.faith && p.faith.r === 'catholique' && yearNow() >= 1059]
];
const missionDef = id => MISSIONS.find(m => m[0] === id);
ev({ id: 'defi_vie', title: 'Un rêve pour ta vie', keep: true,
  init: () => { const L = shuffle(MISSIONS.filter(m => !m[4] || m[4](S.p))).slice(0, 3); return { ids: L.map(m => m[0]) }; },
  t: () => 'Allongé·e dans l\'herbe, tu rêves à ce que tu feras de ta vie. Un défi te tente plus que les autres. Lequel ?'.replace('Allongé·e', G('Allongé', 'Allongée')),
  c: [0, 1, 2].map(i => [(s, c) => { const m = missionDef(c.ids[i]); return m ? m[1] : ''; }, (s, c) => { const m = missionDef(c.ids[i]); s.p.mission = { id: m[0], until: m[2] }; return [`Défi de vie : ${m[1]}. Tu l'as écrit dans ton journal intime, avec trois points d'exclamation.`, 'g']; }, (s, c) => !!missionDef(c.ids[i])])
    .concat([['Ne rien te promettre', s => { s.p.mission = { id: null }; return ['Pas de défi : tu vivras ta vie comme elle vient. Ça te va très bien.', 'n']; }]])
});
function missionYear() {
  const p = S.p; if (!p || S.dead) return;
  if (p.age === 12 && !p.mission && !p.flags.defiAsk) { p.flags.defiAsk = 1; queue('defi_vie'); return; }
  const M = p.mission; if (!M || !M.id || M.done || M.fail) return; const m = missionDef(M.id); if (!m) return;
  if (m[3](p)) { M.done = 1; metaLoad(); Meta.missions = (Meta.missions || 0) + 1; metaSave(); fx({ happy: 20, money: Math.round(5000 * crimeScale() * C().sal) }); say(`DÉFI DE VIE ACCOMPLI : ${m[1]} ! Tu as tenu la promesse que tu t'étais faite enfant. Tu reçois une belle récompense.`, 'big', 'Défi'); return; }
  if (p.age > M.until) { M.fail = 1; fx({ happy: -6 }); say(`Défi de vie raté : ${m[1]}. L'enfant que tu étais aurait été déçu. Ou pas : les enfants oublient vite.`, 'b', 'Défi'); }
}

/* ---------- Défis du jour et de la semaine (les mêmes pour tout le monde, selon la vraie date) ---------- */
const DAILY = [
  ['Adopter un animal', p => rels('pet').length > 0], ['Partir en voyage', p => p.carnet && p.carnet.t.length > 0], ['Être en couple', p => !!partner()],
  ['Avoir un travail', p => !!p.job], ['Être propriétaire', p => ownsHome()], ['Avoir 3 amis', p => rels('friend').length >= 3],
  ['Avoir un enfant', p => rels('kid').length > 0], ['Gagner un concours avec ton animal', p => p.rels.some(r => r.wins)], ['Réussir une journée parfaite au boulot', p => !!p.flags.jgPerfect],
  ['Être pratiquant·e d\'une religion', p => p.faith && p.faith.f >= 55], ['Atteindre 100 000 de patrimoine', p => netWorth() >= 1e5], ['Avoir un bien en location', p => p.assets.some(a => a.rented && !a.main)]
];
const WEEKLY = [
  ['Devenir millionnaire', p => netWorth() >= 1e6], ['Gagner un titre sportif', p => pal().length > 0], ['Faire 5 voyages dans une même vie', p => p.carnet && p.carnet.t.length >= 5],
  ['Vivre jusqu\'à 90 ans', p => p.age >= 90], ['Avoir 5 enfants', p => rels('kid').length >= 5], ['Être élu·e à un mandat', p => !!(p.pol && p.pol.off)],
  ['S\'évader de prison', p => (p.flags.escapes || 0) >= 1], ['Avoir 4 animaux en même temps', p => rels('pet').length >= 4], ['Accomplir ton défi de vie', p => !!(p.mission && p.mission.done)],
  ['Rester marié·e 25 ans', p => { const s = rels('spouse')[0]; return !!s && s.yrs >= 25; }]
];
const dayKey = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const weekKey = () => { const d = new Date(), j = new Date(d.getFullYear(), 0, 1); return `${d.getFullYear()}-W${Math.ceil(((d - j) / 864e5 + j.getDay() + 1) / 7)}`; };
const hashK = k => [...k].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const todayDef = () => DAILY[hashK(dayKey()) % DAILY.length], weekDef = () => WEEKLY[hashK(weekKey()) % WEEKLY.length];
function dailyCheck() {
  metaLoad(); const p = S && S.p; if (!p) return; Meta.daily = Meta.daily || {}; let ch = false;
  const d = todayDef(), w = weekDef(), dk = 'd' + dayKey(), wk = 'w' + weekKey();
  try { if (!Meta.daily[dk] && d[1](p)) { Meta.daily[dk] = 1; ch = true; Meta.dailyN = (Meta.dailyN || 0) + 1; say(`Défi du jour réussi : ${d[0]} !`, 'big', 'Défi'); } } catch (e) { }
  try { if (!Meta.daily[wk] && w[1](p)) { Meta.daily[wk] = 1; ch = true; Meta.weeklyN = (Meta.weeklyN || 0) + 1; say(`Défi de la semaine réussi : ${w[0]} !`, 'big', 'Défi'); } } catch (e) { }
  if (ch) metaSave();
}
/* la sauvegarde des méta-données garde aussi les défis */
metaSave = (orig => () => { try { localStorage.setItem(META_KEY, JSON.stringify({ done: Meta.done, rec: Meta.rec, daily: Meta.daily || {}, dailyN: Meta.dailyN || 0, weeklyN: Meta.weeklyN || 0, missions: Meta.missions || 0 })); } catch (e) { orig(); } })(metaSave);
metaLoad = (orig => () => { const was = Meta.loaded; orig(); if (!was) { try { const d = JSON.parse(localStorage.getItem(META_KEY) || '{}'); Meta.daily = d.daily || {}; Meta.dailyN = d.dailyN || 0; Meta.weeklyN = d.weeklyN || 0; Meta.missions = d.missions || 0; } catch (e) { } } })(metaLoad);

/* ---------- Chaque année : trophées débloqués en direct, défis ---------- */
crimeYear = (orig => () => { orig(); if (!S.p || S.dead) return; missionYear(); dailyCheck(); const nw = checkChallenges(); nw.forEach(c => say(`Trophée débloqué : ${c.n} ! ${c.d}.`, 'big', 'Trophée')); })(crimeYear);

/* ---------- L'écran des défis ---------- */
viewChallenges = (orig => () => { const v = orig(); dailyCheck(); const p = S.p, d = todayDef(), w = weekDef(), D = Meta.daily || {};
  const M = p && p.mission && p.mission.id ? missionDef(p.mission.id) : null;
  v.secs.splice(1, 0, { h: 'Défis du moment', items: [
    { n: `Défi du jour : ${d[0]}`, d: D['d' + dayKey()] ? 'Réussi ! Reviens demain.' : 'Réussis-le dans n\'importe quelle vie, aujourd\'hui', ic: D['d' + dayKey()] ? 'trophy' : 'clock', c: D['d' + dayKey()] ? '#ffd23e' : '#38d9f5', rt: D['d' + dayKey()] ? '✓' : '', fn: () => { } },
    { n: `Défi de la semaine : ${w[0]}`, d: D['w' + weekKey()] ? 'Réussi ! Un nouveau défi arrive lundi.' : 'Tu as toute la semaine', ic: D['w' + weekKey()] ? 'trophy' : 'cal', c: D['w' + weekKey()] ? '#ffd23e' : '#c77dff', rt: D['w' + weekKey()] ? '✓' : '', fn: () => { } },
    { n: M ? `Ton défi de vie : ${M[1]}` : 'Ton défi de vie', d: !M ? (p && p.age < 12 ? 'Tu le choisiras à 12 ans' : 'Pas de défi pour cette vie') : p.mission.done ? 'Accompli !' : p.mission.fail ? 'Raté…' : `Avant ${M[2]} ans`, ic: 'star', c: '#ff2e74', rt: M && p.mission.done ? '✓' : '', fn: () => { } },
    { n: 'Ton palmarès de défis', d: `${Meta.dailyN || 0} défis du jour · ${Meta.weeklyN || 0} défis de la semaine · ${Meta.missions || 0} défis de vie`, ic: 'trophy', c: '#ffd23e', fn: () => { } }] });
  return v; })(viewChallenges);
