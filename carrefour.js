/* ===== GALÈRE v6.29 — Le Carrefour des Mondes.
   Tous les univers sont reliés. Le Voyageur, un drôle de type à la valise couverte d'autocollants, apparaît dans tous les
   mondes et d'une vie à l'autre : il te donne un ticket pour le Carrefour des Mondes, d'où tu peux sauter où tu veux.
   Tu ramènes des reliques d'un monde à l'autre, un compagnon d'ailleurs peut te suivre, ta lignée se souvient de tes vies
   passées, et tu rassembles des Clés pour affronter le Cœur du Néant. Avec des trophées pour les voyageurs des mondes. ===== */

/* ---------- La mémoire des mondes (gardée d'une vie à l'autre) ---------- */
const R56_KEY = 'galere-mondes';
let R56_M = null;
function r56Meta() {
  if (R56_M) return R56_M;
  let d = null; try { d = JSON.parse(localStorage.getItem(R56_KEY) || 'null'); } catch (e) { d = null; }
  R56_M = Object.assign({ seen: {}, lives: [], voy: 0, keys: [], fin: 0, hops: 0, voyU: '' }, d && typeof d === 'object' ? d : {});
  if (!Array.isArray(R56_M.lives)) R56_M.lives = []; if (!Array.isArray(R56_M.keys)) R56_M.keys = []; if (!R56_M.seen || typeof R56_M.seen !== 'object') R56_M.seen = {};
  return R56_M;
}
function r56Save() { try { localStorage.setItem(R56_KEY, JSON.stringify(r56Meta())); } catch (e) { } }
const R56_UN = { '': 'la Terre', hero: 'le monde des héros', magie: 'le monde des sorciers', fantasy: 'Aldaron', space: 'la Galaxie', apo: 'les Terres Gâchées', pirate: 'les Caraïbes des pirates', mafia: 'les années 30' };
const r56Un = u => R56_UN[u in R56_UN ? u : ''];
const R56_DE = { '': 'de la Terre', hero: 'du monde des héros', magie: 'du monde des sorciers', fantasy: 'd\'Aldaron', space: 'de la Galaxie', apo: 'des Terres Gâchées', pirate: 'des Caraïbes des pirates', mafia: 'des années 30' };
const R56_IN = { '': 'sur la Terre', hero: 'dans le monde des héros', magie: 'dans le monde des sorciers', fantasy: 'en Aldaron', space: 'dans la Galaxie', apo: 'dans les Terres Gâchées', pirate: 'dans les Caraïbes des pirates', mafia: 'dans les années 30' };
const R56_TO = { '': 'Rentrer sur Terre', hero: 'Sauter vers le monde des héros', magie: 'Sauter vers le monde des sorciers', fantasy: 'Sauter en Aldaron', space: 'Sauter dans la Galaxie', apo: 'Sauter dans les Terres Gâchées', pirate: 'Sauter dans les Caraïbes des pirates', mafia: 'Sauter dans les années 30' };
const r56De = u => R56_DE[u in R56_DE ? u : ''], r56In = u => R56_IN[u in R56_IN ? u : ''];
const R56_DEST = {
  fantasy: 'Royaumes, elfes, nains, dragons et tavernes. Ça sent le feu de bois et la bière tiède.',
  space: 'Des planètes, des vaisseaux, des espèces bizarres et des publicités géantes pour des yaourts.',
  apo: 'Sable, rouille, mutants et buggies à pointes. Prévois de l\'eau. Beaucoup d\'eau.',
  pirate: 'Mer turquoise, rhum, abordages et légendes qui sont peut-être vraies.',
  mafia: 'Jazz, chapeaux mous, bars clandestins et voitures noires. Garde tes chaussures loin du ciment.'
};

/* ---------- Les reliques ---------- */
const R56_REL = {
  '': ['Ton vieux téléphone (sans réseau)', 'Plein de photos de ta vie d\'avant. Ça remonte le moral.', { happy: 2 }],
  hero: ['Une cape de héros un peu usée', 'Elle ne donne aucun pouvoir, mais tu te tiens plus droit·e.', { health: 2 }],
  magie: ['Une baguette de secours', 'Elle ne lance qu\'un seul sort : allumer les bougies. C\'est déjà ça.', { smarts: 2 }],
  fantasy: ['Une fiole de potion de soin', 'Une gorgée par an, et ça repart.', { health: 3 }],
  space: ['Un traducteur universel', 'Il traduit tout, même les grognements de ton voisin.', { smarts: 2 }],
  apo: ['Un compteur Geiger qui joue de la musique', 'Il bipe en rythme. On s\'y attache.', { happy: 2 }],
  pirate: ['Une boussole qui indique ce que tu désires', 'En général, elle indique la cuisine.', { money: 300 }],
  mafia: ['Le briquet en or d\'un parrain', 'Quand tu l\'allumes, les gens deviennent plus polis.', { money: 400 }]
};
const r56Rel = () => (S.p.relics || (S.p.relics = []));
function r56TakeRelic(u) {
  const R = R56_REL[u in R56_REL ? u : '']; if (!R) return '';
  const L = r56Rel(); if (L.includes(u in R56_REL ? u : '')) return '';
  L.push(u in R56_REL ? u : '');
  return `Avant de partir, tu fourres dans ta poche un souvenir ${r56De(u)} : ${lc1(R[0])}.`;
}
function r56RelYear() {
  const L = S.p.relics; if (!L || !L.length) return;
  for (const k of L) { const R = R56_REL[k]; if (!R || !chance(.35)) continue; const e = Object.assign({}, R[2]); if (e.money) e.money = EM(e.money); fx(e); }
  if (chance(.12)) { const k = pick(L); say(pick([`Ta relique ${r56De(k)}, ${lc1(R56_REL[k][0])}, se met à briller toute seule pendant le dîner. Tout le monde fait semblant de ne pas avoir vu.`, `Quelqu'un te demande d'où vient ${lc1(R56_REL[k][0])}. Tu réponds « d'un autre monde ». Il rit. Tu ne ris pas.`]), 'n', 'Reliques');
  }
}

/* ---------- Les compagnons d'ailleurs ---------- */
const R56_COMP = {
  '': [['un livreur de pizza très perdu', 'Kévin', 'M'], ['une mamie qui ne s\'étonne de rien', 'Mamie Jo', 'F']],
  hero: [['un acolyte sans aucun pouvoir', 'Super-Gérard', 'M']],
  magie: [['un chat qui parle (beaucoup)', 'Moustache', 'M']],
  fantasy: [['un nain grognon', 'Borin', 'M'], ['une elfe qui juge tout le monde', 'Lyriel', 'F']],
  space: [['un droïde dépressif', 'Z-8', 'M'], ['une pilote extraterrestre à six bras', 'Xa\'li', 'F']],
  apo: [['un chien à deux têtes', 'Pif et Paf', 'M'], ['une mécano borgne', 'Rouille', 'F']],
  pirate: [['un perroquet qui jure dans quatre langues', 'Capitaine Plume', 'M'], ['une vieille matelote', 'Grand-Mère Sabre', 'F']],
  mafia: [['un chauffeur en costume trois-pièces', 'Sal', 'M'], ['une chanteuse de cabaret', 'Lili', 'F']]
};
const R56_CLINE = {
  M: ['%s découvre la vie %s. Sa première réaction : « Mais c\'est n\'importe quoi, ici. » Sa deuxième : « J\'adore. »', '%s essaie de s\'intégrer %s. Ça se passe mal, puis très bien, puis de nouveau mal.', '%s a raconté à tout le monde, %s, d\'où il vient. Personne ne le croit. Il s\'en fiche.', '%s a le mal du pays. Tu lui cuisines un plat de chez lui. C\'est raté. Il pleure quand même.', '%s s\'est fait des amis %s. Des amis bizarres. Mais des amis.'],
  F: ['%s découvre la vie %s. Sa première réaction : « Mais c\'est n\'importe quoi, ici. » Sa deuxième : « J\'adore. »', '%s essaie de s\'intégrer %s. Ça se passe mal, puis très bien, puis de nouveau mal.', '%s a raconté à tout le monde, %s, d\'où elle vient. Personne ne la croit. Elle s\'en fiche.', '%s a le mal du pays. Tu lui cuisines un plat de chez elle. C\'est raté. Elle pleure quand même.', '%s s\'est fait des amis %s. Des amis bizarres. Mais des amis.']
};
const r56C = () => S.p && S.p.c56;
function r56TakeComp(u) {
  const p = S.p; if (p.c56) return '';
  const L = R56_COMP[u in R56_COMP ? u : '']; if (!L || !chance(.5)) return '';
  const c = pick(L); p.c56 = { d: c[0], n: c[1], g: c[2], from: u, loy: 60, y: yearNow() };
  return c[2] === 'F' ? `Au moment de sauter, tu sens quelqu'un s'accrocher à ta veste : ${c[1]}, ${c[0]}. « Je viens avec toi. Je m'ennuie, ici. » Elle te suit dans le portail.` : `Au moment de sauter, tu sens quelqu'un s'accrocher à ta veste : ${c[1]}, ${c[0]}. « Je viens avec toi. Je m'ennuie, ici. » Il te suit dans le portail.`;
}
function r56CompYear() {
  const c = r56C(); if (!c) return;
  if (chance(.2)) { const L = R56_CLINE[c.g === 'F' ? 'F' : 'M'], i = rnd(0, L.length - 1); say(i === 3 ? L[i].replace('%s', c.n) : L[i].replace('%s', c.n).replace('%s', r56In(S.uni)), 'n', c.n); }
  if (chance(.15)) fx({ happy: 3 });
}

/* ---------- Le Carrefour des Mondes ---------- */
ACT_CATS.push(['mondes', 'Entre les mondes']);
const r56HubOk = p => !!(p && p.age >= 14 && (p.flags.r56ticket || r56Meta().hub) && !p.prison);
ACTIVITIES.push({ id: 'r56_hub', cat: 'mondes', ic: 'globe', n: () => 'Le Carrefour des Mondes', d: () => r47Away() ? `Tu es loin de chez toi, ${r56In(S.uni)}` : 'Le ticket du Voyageur ouvre toutes les portes', w: 'free', ok: r56HubOk, why: () => 'Il te faut le ticket du Voyageur', menu: () => r56HubMenu() });
ACTIVITIES.push({ id: 'r56_bag', cat: 'mondes', ic: 'bag', n: () => 'Tes souvenirs des mondes', d: () => { const n = (S.p.relics || []).length; return `${n} relique${n > 1 ? 's' : ''}${r56C() ? ` · ${r56C().n}` : ''}`; }, w: 'free', ok: p => !!((p.relics && p.relics.length) || p.c56 || r56Meta().lives.length), why: () => 'Rien pour l\'instant', menu: () => r56BagMenu() });
function r56HubMenu() {
  const p = S.p, L = [], away = r47Away(), M = r56Meta();
  for (const k of Object.keys(R56_DEST)) {
    if (k === S.uni) continue;
    if (away && p.portal.from === k) continue;
    L.push({ n: R56_TO[k], d: R56_DEST[k], run: () => r56Travel(k) });
  }
  if (away) L.unshift({ n: 'Rentrer chez toi', d: `Là où tout a commencé, ${r56In(p.portal.from)}`, run: () => { if (lim('r56hop', 1)) return ['Le Carrefour est fermé pour la saison. Le panneau dit : « Revenez l\'an prochain, et essuyez vos pieds. »', 'x']; S.queue = []; return r47Back(false); } });
  if (M.keys.length >= 3 && M.voy >= 3 && !M.fin) L.unshift({ n: 'Ouvrir la porte du Cœur du Néant', d: `${M.keys.length} clés dans ta poche`, danger: 1, run: () => { queue('r56_coeur'); return ['', 'q']; } });
  return L;
}
function r56Leave() {
  const u = S.uni || '', t = [r56TakeRelic(u), r56TakeComp(u)].filter(Boolean);
  return t.join(' ');
}
function r56Travel(dest) {
  const p = S.p;
  if (lim('r56hop', 1)) return ['Le Carrefour est fermé pour la saison. Le panneau dit : « Revenez l\'an prochain, et essuyez vos pieds. »', 'x'];
  const pre = r56Leave();
  S.queue = [];
  const money = p.money, M = r56Meta();
  M.hops = (M.hops || 0) + 1; p.flags.r56hops = (p.flags.r56hops || 0) + 1;
  let r;
  if (r47Away()) {
    const P = p.portal;
    delete p.fy; delete p.sp; delete p.apo; delete p.pir; delete p.maf; delete S.gOff;
    r = r47Go(P.type, dest);
    p.portal = Object.assign({}, P, { dest });
  } else {
    const H = { fy: p.fy, sp: p.sp, apo: p.apo, pir: p.pir, maf: p.maf, gOff: S.gOff };
    r = r47Go('hub', dest);
    p.portal.home56 = H;
  }
  p.money = Math.max(p.money, Math.round(money * .6));
  r56Seen();
  if (pre) say(pre, 'n', 'Carrefour');
  return ['Tu tends ton ticket au guichet du Carrefour des Mondes, une petite gare en bois au milieu de nulle part, tenue par un contrôleur qui a l\'air de s\'ennuyer depuis mille ans. Il poinçonne ton ticket. Une porte s\'ouvre. Derrière toi, le Carrefour attendra ton retour.', 'big'];
}
r47Back = (orig => function (withLove) {
  const P = S.p && S.p.portal, H = P && P.home56;
  const pre = P ? r56Leave() : '';
  const r = orig.apply(this, arguments);
  if (H) { for (const k of ['fy', 'sp', 'apo', 'pir', 'maf']) if (H[k]) S.p[k] = H[k]; if (H.gOff != null) S.gOff = H.gOff; }
  if (pre) say(pre, 'n', 'Carrefour');
  r56Seen();
  return r;
})(r47Back);
function r56Seen() { const M = r56Meta(), u = S.uni || ''; if (!M.seen[u]) { M.seen[u] = 1; r56Save(); } }

/* ---------- Le sac des souvenirs ---------- */
function r56BagMenu() {
  const p = S.p, L = [], M = r56Meta();
  for (const k of p.relics || []) { const R = R56_REL[k]; if (R) L.push({ n: R[0], d: R[1], run: () => [pick([`Tu sors ${lc1(R[0])} et tu le regardes longtemps. Tu repenses à ta vie ${r56In(k)}. Ça te fait quelque chose.`, `Tu montres ${lc1(R[0])} à des inconnus. Personne ne te croit quand tu dis d'où ça vient.`]), 'n'] }); }
  const c = r56C();
  if (c) L.push({ n: c.n, d: `${cap1(c.d)}, venu·e ${r56De(c.from)}`, menu: () => [
    { n: 'Passer du temps ensemble', d: 'Il ou elle est loin de chez soi', run: () => { if (lim('r56comp', 2)) return [`${c.n} a besoin d'un peu d'espace. Même les gens d'un autre monde ont besoin d'espace.`, 'x']; c.loy = clamp(c.loy + 8); fx({ happy: 6 }); return [pick([`Avec ${c.n}, vous comparez vos mondes. Chez toi, il y a la pizza. Chez ${c.g === 'F' ? 'elle' : 'lui'}, il y a autre chose. Vous tombez d'accord : la pizza gagne.`, `${c.n} t'apprend un jeu de cartes ${r56De(c.from)}. Les règles changent à chaque partie. ${c.g === 'F' ? 'Elle' : 'Il'} gagne toujours.`]), 'g']; } },
    { n: 'Le renvoyer chez lui', d: 'Par le Carrefour', run: () => { const n = c.n; p.c56 = null; fx({ happy: -6 }); return [`Tu raccompagnes ${n} au guichet du Carrefour. Vous vous serrez dans les bras. Le contrôleur soupire et poinçonne le ticket. Tu ne le reverras jamais. Peut-être.`, 'n']; } }
  ] });
  if (M.lives.length) L.push({ n: 'L\'arbre des mondes', d: `Vies passées : ${M.lives.length}`, run: () => { const T = M.lives.slice(-6).reverse().map(l => `${l.n}, ${l.a} ans, ${r56In(l.u)}`); return [`Tu fermes les yeux et tu revois tes vies passées : ${T.join(' ; ')}. Tu ne sais pas comment tu le sais. Tu le sais.`, 'n']; } });
  return L;
}

/* ---------- Le Voyageur ---------- */
const r56Past = () => { const L = r56Meta().lives; for (let i = L.length - 1; i >= 0; i--) if ((L[i].u || '') !== (S.uni || '')) return L[i]; return L[L.length - 1] || null; };
ev({ id: 'r56_voy', title: 'Le Voyageur', if: s => !!(s.p && !s.p.prison),
  init: () => ({ ch: r56Meta().voy }),
  t: (s, c) => {
    const M = r56Meta(), past = r56Past(), mem = past ? ` Il te regarde en plissant les yeux : « Toi, je te connais. Tu me rappelles ${past.n}, que j'ai croisé ${r56In(past.u)}. Tu as ses yeux. Et son air un peu perdu. »` : '';
    if (c.ch === 0) return `Un drôle de type s'assoit à côté de toi. Long manteau, chapeau cabossé, et une valise couverte d'autocollants : « Aldaron », « Galaxie », « Caraïbes », « Chicago 1928 »… Il connaît ton prénom.${mem} Il te tend un vieux ticket jauni : « Carrefour des Mondes. Aller simple, ou pas. »`;
    if (c.ch === 1) return `Le Voyageur réapparaît, ${r56In(S.uni)} cette fois, en train de vendre des porte-clés « Souvenir du Néant ». Il range vite son étal en te voyant. « Le Néant mange les mondes, un par un. Pour l'arrêter, il me faut des Clés. Une Clé apparaît chaque fois qu'un monde se souvient de toi pour quelque chose de grand. Il m'en faut trois. »`;
    if (c.ch === 2) return `Le Voyageur t'attend devant chez toi, assis sur sa valise. Il a l'air fatigué. « Je viens d'un monde qui s'appelait Gérard. Un monde entier, appelé Gérard. Il y avait des montagnes, des fêtes, et des gens qui m'aimaient bien. Le Néant l'a mangé un mardi. Depuis, je voyage. » Tu as ${M.keys.length} Clé${M.keys.length > 1 ? 's' : ''}.`;
    return `Le Voyageur passe te dire bonjour. Il a une nouvelle valise, avec de nouveaux autocollants. Sur le dernier, il y a ton nom.`;
  },
  c: [[(s, c) => c.ch === 0 ? 'Prendre le ticket' : c.ch === 1 ? 'Accepter la mission' : c.ch === 2 ? 'Le réconforter' : 'Lui offrir un café', (s, c) => {
      const M = r56Meta();
      if (c.ch === 0) { M.voy = 1; M.hub = 1; M.voyU = S.uni || ''; S.p.flags.r56ticket = 1; r56Save(); fx({ happy: 8 }); return ['Tu prends le ticket. Il est chaud, comme s\'il respirait. Le Voyageur sourit, soulève son chapeau, et disparaît derrière un lampadaire. Il n\'y a rien derrière le lampadaire. (Le Carrefour des Mondes est maintenant dans tes activités.)', 'big']; }
      if (c.ch === 1) { M.voy = 2; r56Save(); fx({ happy: 4 }); return ['« Parfait. » Il te serre la main, puis essaie de te vendre un porte-clés. Tu refuses. Il te le donne quand même. Il pèse étrangement lourd.', 'big']; }
      if (c.ch === 2) { M.voy = 3; r56Save(); fx({ happy: 6 }); return ['Tu lui poses une main sur l\'épaule. Il ne dit rien pendant longtemps. Puis il renifle : « Bon. On va le botter, ce Néant. » Quand tu auras trois Clés, le Carrefour te montrera une porte que personne n\'a jamais ouverte.', 'big']; }
      fx({ happy: 5 }); return ['Vous buvez un café ensemble en regardant passer les gens. Il te raconte un monde où les chats sont présidents. Tu ne sais jamais s\'il ment.', 'g'];
    }],
    [(s, c) => c.ch === 0 ? 'Lui acheter un souvenir à la place' : c.ch === 1 ? G('Demander combien tu es payé', 'Demander combien tu es payée') : c.ch === 2 ? 'Lui demander s\'il ment' : 'Lui demander où il va', (s, c) => {
      const M = r56Meta();
      if (c.ch === 0) { fx({ money: -EM(20) }); return ['Tu lui achètes une boule à neige avec une galaxie dedans. Il range le ticket, l\'air déçu. « Je repasserai. » Il repassera.', 'n']; }
      if (c.ch === 1) { M.voy = 2; r56Save(); fx({ money: EM(500) }); return ['« Payé ? » Il réfléchit, fouille dans sa valise, et te tend une poignée de pièces de huit mondes différents. Elles ne valent rien ici. Enfin, presque rien.', 'n']; }
      if (c.ch === 2) { M.voy = 3; r56Save(); return ['« Toujours un peu. » Il sourit. « Mais pas pour Gérard. » Quand tu auras trois Clés, le Carrefour te montrera une porte.', 'n']; }
      return ['« Partout. Nulle part. À la boulangerie, d\'abord. » Il disparaît en direction de la boulangerie.', 'n'];
    }]] });
function r56VoyYear() {
  const p = S.p, M = r56Meta(); if (p.prison || p.age < 12) return false;
  if (M.fin) { if (chance(.02)) { queue('r56_voy', { ch: 4 }); return true; } return false; }
  if (M.voy === 0 && chance(.03)) { queue('r56_voy', { ch: 0 }); return true; }
  if (M.voy === 1 && ((S.uni || '') !== M.voyU || p.flags.r56hops) && chance(.06)) { queue('r56_voy', { ch: 1 }); return true; }
  if (M.voy === 2 && M.keys.length >= 1 && chance(.08)) { queue('r56_voy', { ch: 2 }); return true; }
  return false;
}
/* les Clés : quand un monde se souvient de toi pour quelque chose de grand */
const r56Feat = p => { const f = p.flags; return !!(f.r47tueur || f.r48legend || f.r51pfin || f.r51top || f.r53pfin || f.r53top || f.r55pfin || f.r55roi || f.r54fin && p.maf && p.maf.rk >= 4 || (p.fame || 0) >= 85); };
function r56KeyYear() {
  const p = S.p, M = r56Meta(), u = S.uni || '';
  if (M.voy < 2 || M.fin || M.keys.includes(u) || p.flags.r56key) return;
  if (!r56Feat(p)) return;
  M.keys.push(u); p.flags.r56key = 1; r56Save();
  say(`Ce matin, dans ta poche, il y a une clé que tu n'avais jamais vue. Elle est froide, lourde, et gravée d'un seul mot : ton nom. Ce monde se souviendra de toi. Clés rassemblées : ${M.keys.length}/3.`, 'big', 'Le Voyageur');
}
ev({ id: 'r56_coeur', title: 'Le Cœur du Néant', if: s => !!(s.p && !r56Meta().fin),
  t: () => 'Au fond du Carrefour, derrière le guichet, il y a une porte que personne n\'a jamais ouverte. Tes trois Clés entrent dans les trois serrures. Derrière : le noir absolu, et au milieu, une petite boule sombre qui palpite. Le Cœur du Néant. Le Voyageur est derrière toi, son chapeau à la main.',
  c: [['L\'affronter avec tout ce que tu as rapporté des mondes', () => r56Final(.35 + (S.p.relics || []).length * .06 + (r56C() ? .1 : 0) + r47Pow() / 300)],
    ['Lui faire un câlin', () => r56Final(.45, 'calin')],
    ['Lui proposer un emploi stable', () => r56Final(.3, 'emploi')],
    ['Refermer la porte, pas aujourd\'hui', () => ['Tu refermes doucement la porte. Le Voyageur hoche la tête : « Personne n\'est jamais prêt. Reviens quand tu veux. » La porte attendra.', 'n']]] });
function r56Final(chn, how) {
  const M = r56Meta(), p = S.p;
  if (chance(chn)) {
    M.fin = 1; r56Save(); p.flags.r56fin = 1; const N = r47N(); N.dead = 1; N.on = 0;
    fx({ happy: 30, money: EM(20000) }); p.fame = clamp((p.fame || 0) + 25);
    return [how === 'calin' ? 'Tu t\'approches et tu prends le Cœur du Néant dans tes bras. Il se débat, puis se calme. Il était juste seul, depuis des milliards d\'années. Il rétrécit, rétrécit, et devient une petite pierre noire et tiède. Le Néant ne mangera plus jamais de monde. Le Voyageur pleure à chaudes larmes. « Gérard aurait adoré. »' : how === 'emploi' ? 'Tu proposes au Néant un CDI de gardien de nuit au Carrefour des Mondes, avec tickets-restaurant. Il réfléchit très, très longtemps. Puis accepte. Il ne mange plus les mondes : il surveille les portes. Il est très bon, en plus. Le Voyageur n\'en revient pas.' : 'Tu lances tout ce que tu as rapporté des mondes contre le Cœur du Néant. Les reliques brillent toutes en même temps. Le Cœur se fissure, puis explose en un milliard d\'étoiles. Dans tous les mondes, au même moment, le ciel s\'éclaire. Le Voyageur te serre dans ses bras. « Merci. Pour Gérard. »', 'big'];
  }
  fx({ health: -rnd(20, 35), happy: -10 });
  if (p.st.health <= 0) { die('au cœur du Néant, en essayant de sauver tous les mondes à la fois. Le Voyageur a gardé ton ticket.'); return ['…', 'b']; }
  return [how === 'calin' ? 'Le Cœur du Néant te mord. Tu ne savais pas qu\'il avait des dents. Le Voyageur te tire en arrière et claque la porte. « On réessaiera. Dans cette vie ou dans une autre. »' : how === 'emploi' ? 'Le Néant lit le contrat, le mange, puis essaie de te manger. Le Voyageur te tire en arrière et claque la porte. « Il n\'aime pas les contrats. Note-le. »' : 'Le Cœur du Néant aspire tout ce que tu lui lances, et te recrache contre la porte. Tu as les cheveux blancs d\'un côté. « On réessaiera. Dans cette vie ou dans une autre. »', 'b'];
}

/* ---------- La lignée des mondes ---------- */
ev({ id: 'r56_ancetre', title: 'Un ancêtre d\'ailleurs', if: s => !!(s.p && r56Past()),
  init: () => { const L = r56Past(); return { n: L.n, u: L.u || '', a: L.a }; },
  t: (s, c) => `En rangeant le grenier, tu trouves une malle que personne n'a jamais ouverte. Dedans, une lettre signée ${c.n}, qui raconte une vie entière ${r56In(c.u)}, jusqu'à ${c.a} ans. Et à la fin : « À celui ou celle qui viendra après moi : on se ressemble plus que tu ne crois. »`,
  c: [['Garder la lettre précieusement', (s, c) => { fx({ happy: 10 }); S.p.flags.r56anc = 1; const k = c.u in R56_REL ? c.u : '', R = R56_REL[k], had = r56Rel().includes(k); if (!had) r56Rel().push(k); return [had ? 'Tu gardes la lettre sous ton oreiller. Parfois, tu rêves de ce monde que tu n\'as jamais vu.' : `Tu gardes la lettre sous ton oreiller. Au fond de la malle, il y a aussi ${lc1(R[0])}. Parfois, tu rêves de ce monde que tu n'as jamais vu.`, 'big']; }],
    ['La lire à toute la famille', (s, c) => { fx({ happy: 6 }); S.p.flags.r56anc = 1; return [`Tu lis la lettre à voix haute pendant le repas. Ta famille croit à un roman. Toi, tu sais que ${c.n} a vraiment existé.`, 'g']; }]] });
/* tes enfants héritent de tes reliques et de ton compagnon d'ailleurs */
newLife = (orig => (o = {}) => {
  const prev = o && o.parents && S && S.p ? { relics: S.p.relics, c56: S.p.c56 } : null;
  const r = orig(o);
  if (prev && S && S.p) {
    if (prev.relics && prev.relics.length) { S.p.relics = prev.relics.slice(); say(`Tu hérites des reliques de ta famille : ${prev.relics.map(k => lc1(R56_REL[k] ? R56_REL[k][0] : '')).filter(Boolean).join(', ')}. Personne ne sait vraiment d'où elles viennent.`, 'n', 'Héritage'); }
    if (prev.c56) { S.p.c56 = Object.assign({}, prev.c56, { y: yearNow() }); say(`${prev.c56.n}, venu·e ${r56De(prev.c56.from)}, est toujours là. ${prev.c56.g === 'F' ? 'Elle' : 'Il'} a juré de veiller sur la famille. ${prev.c56.g === 'F' ? 'Elle' : 'Il'} n'a pas vieilli d'un jour.`, 'n', 'Héritage'); }
  }
  try { r56Seen(); } catch (e) { }
  return r;
})(newLife);
die = (orig => function (cause) {
  const was = S.dead; const r = orig.apply(this, arguments);
  if (!was && S.dead && S.p) { try { const M = r56Meta(); let rib = ''; try { rib = ribbon(); } catch (e) { } M.lives.push({ n: `${S.p.first} ${S.p.last}`, u: S.uni || '', a: S.p.age, r: typeof rib === 'string' ? rib : '' }); if (M.lives.length > 40) M.lives = M.lives.slice(-40); r56Save(); } catch (e) { } }
  return r;
})(die);

/* ---------- Le Néant vaincu pour de bon ---------- */
r47NeantYear = (orig => function () { if (r56Meta().fin && S) { const N = r47N(); N.dead = 1; N.on = 0; return; } return orig.apply(this, arguments); })(r47NeantYear);

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead) return;
  r56Seen(); r56RelYear(); r56CompYear(); r56KeyYear();
  if (S.queue.length || p.prison) return;
  if (r56VoyYear()) return;
  if (!p.flags.r56anc && p.age >= 14 && r56Meta().lives.length && chance(.03)) queue('r56_ancetre');
})(crimeYear);
ribbon = (orig => function () { const f = S.p && S.p.flags; if (f && f.r56fin) return G('Celui qui a consolé le Néant', 'Celle qui a consolé le Néant'); return orig.apply(this, arguments); })(ribbon);

/* ---------- Les trophées des mondes ---------- */
const r56SeenN = () => Object.keys(r56Meta().seen).length;
[
  ['Entre les mondes', 'm56_ticket', 'Le ticket jauni', 'Recevoir le ticket du Voyageur', p => !!r56Meta().hub],
  ['Entre les mondes', 'm56_3', 'Touriste des mondes', 'Vivre dans 3 univers différents (toutes vies confondues)', p => r56SeenN() >= 3],
  ['Entre les mondes', 'm56_6', 'Citoyen du multivers', 'Vivre dans 6 univers différents (toutes vies confondues)', p => r56SeenN() >= 6],
  ['Entre les mondes', 'm56_hop', 'Saute-mondes', 'Faire 3 sauts par le Carrefour dans une même vie', p => (p.flags.r56hops || 0) >= 3],
  ['Entre les mondes', 'm56_rel', 'Collectionneur de reliques', 'Avoir 4 reliques de mondes différents', p => (p.relics || []).length >= 4],
  ['Entre les mondes', 'm56_comp', 'Pote d\'un autre monde', 'Avoir un compagnon venu d\'un autre univers', p => !!p.c56],
  ['Entre les mondes', 'm56_key', 'Porte-clés', 'Rassembler 3 Clés du Carrefour', p => r56Meta().keys.length >= 3],
  ['Entre les mondes', 'm56_fin', 'Pour Gérard', 'Venir à bout du Cœur du Néant', p => !!r56Meta().fin],
  ['Entre les mondes', 'm56_lig', 'La lignée des mondes', 'Avoir eu des vies dans 4 univers différents', p => new Set(r56Meta().lives.map(l => l.u || '')).size >= 4]
].forEach(([cat, id, n, d, ok]) => CHALLENGES.push({ cat, id, n, d, ok }));
