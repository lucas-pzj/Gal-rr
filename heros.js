/* ===== GALÈRE v5.98 — UNIVERS SPÉCIAUX, 1 : les super-héros. Notre monde, mais avec des gens à pouvoirs.
   À la création : « Vie normale » ou « Monde des super-héros » (tout le monde peut développer un pouvoir à l'adolescence).
   En vie normale, un accident très rare (araignée, labo, météorite…) peut aussi te donner un pouvoir.
   Pouvoirs qui évoluent, héros ou vilain (et la bascule), nom de code et costume, identité secrète, presse, némésis,
   ligue, sponsors, factures de dégâts, forces spéciales. Drôle au quotidien, épique dans les grands moments. ===== */
const UNIVERSES = [['', 'Vie normale', 'Le monde tel qu\'il est. Ou presque : il paraît qu\'il arrive des choses bizarres, parfois.', -99999], ['hero', 'Super-héros', 'Notre monde, mais avec des gens à pouvoirs. Le tien se réveillera à l\'adolescence. Héros, vilain, ou juste quelqu\'un qui vole pour éviter les bouchons.', 1900]];
const uniOf = () => (S && S.uni) || '';
const R29_POW = { vol: 'Vol', force: 'Super-force', vitesse: 'Super-vitesse', feu: 'Contrôle du feu', glace: 'Contrôle de la glace', foudre: 'Maîtrise de l\'électricité', telepath: 'Télépathie', telek: 'Télékinésie', invis: 'Invisibilité', regen: 'Régénération', meta: 'Métamorphose', son: 'Cri sonique' };
const R29_DISC = {
  vol: 'Un matin, tu te réveilles collé au plafond de ta chambre. Tu sais voler.',
  force: 'En voulant ouvrir un pot de cornichons, tu arraches la porte du frigo. Tu as une force surhumaine.',
  vitesse: 'Tu rates ton bus, tu cours après… et tu arrives à l\'arrêt suivant avant lui. Tu es super-rapide.',
  feu: 'En colère contre ta sœur, tu mets le feu aux rideaux. Avec tes mains. Tu contrôles le feu.',
  glace: 'Tu touches ta boisson, elle gèle instantanément. Ton haleine fait du givre en plein été. Tu contrôles la glace.',
  foudre: 'Chaque fois que tu t\'énerves, les ampoules de la maison explosent. Tu maîtrises l\'électricité.',
  telepath: 'En plein cours, tu entends les pensées de tes voisins. Elles ne sont pas toutes flatteuses. Tu es télépathe.',
  telek: 'Ta brosse à dents vient toute seule jusqu\'à ta main. Puis la télé. Puis le chien. Tu fais bouger les objets par la pensée.',
  invis: 'Ta famille passe une journée entière à te chercher. Tu étais dans le salon, invisible.',
  regen: 'Tu tombes de vélo, ton genou s\'ouvre… et se referme sous tes yeux. Tu te régénères.',
  meta: 'Tu te regardes dans le miroir et c\'est ton prof de maths qui te regarde. Tu peux changer d\'apparence.',
  son: 'Tu cries parce que ton frère a fini les céréales. Toutes les vitres de la rue explosent. Tu as un cri sonique.'
};
const R29_ORIG = ['Une araignée bizarre, échappée d\'un laboratoire, te mord la main.', 'Un orage te frappe de plein fouet pendant une randonnée. Tu te relèves sans une égratignure.', 'Une météorite tombe dans ton jardin. Tu la touches. Elle est encore tiède.', 'Un accident dans l\'usine chimique du coin t\'asperge d\'un liquide vert fluo.', 'Tu bois par erreur un liquide inconnu dans le frigo d\'un voisin chercheur.'];
const R29_ALIAS = { vol: ['Faucon', 'Zénith', 'Stratos'], force: ['Titan', 'Bélier', 'Colosse'], vitesse: ['Fulgur', 'Mach', 'Comète'], feu: ['Brasier', 'Pyros', 'Phénix'], glace: ['Givre', 'Blizzard', 'Banquise'], foudre: ['Volt', 'Tonnerre', 'Orage'], telepath: ['Écho', 'Psyché', 'Oracle'], telek: ['Gravité', 'Poltergeist', 'Atlas'], invis: ['Spectre', 'Fantôme', 'Mirage'], regen: ['Hydre', 'Increvable', 'Lazare'], meta: ['Caméléon', 'Protée', 'Mimique'], son: ['Sirène', 'Banshee', 'Décibel'] };
const R29_DUMB = ['Le Pigeon Masqué', 'La Chose du Parking', 'Le Truc Volant', 'Capitaine Machin'];
const R29_NEM_V = ['Docteur Ombre', 'Madame Venin', 'Krakov', 'Le Comptable', 'Néon Noir', 'La Veuve de Fer', 'Professeur Chaos', 'Brutus Magma'];
const R29_NEM_H = ['Capitaine Aurore', 'L\'Aigle Bleu', 'Titania', 'Le Paladin', 'Sentinelle', 'Miss Tempête'];
const r29H = () => S.p && S.p.hero;
const r29Side = () => (r29H() || {}).side || '';
const r29Pw = () => (r29H() || { pw: [] }).pw.map(k => R29_POW[k]).join(', ');
ACT_CATS.push(['heros', 'Super-pouvoirs']);

/* ---------- Création : le choix de l'univers ---------- */
creatorNobleHtml = (orig => d => {
  const U = UNIVERSES.filter(u => d.year >= u[3]); if (!U.find(u => u[0] === (d.uni || ''))) d.uni = '';
  const cur = UNIVERSES.find(u => u[0] === (d.uni || ''));
  const card = U.length > 1 ? `<div class="idcard"><div class="head"><span>Univers</span><span>${esc(cur[1])}</span></div><div class="chips wrap">${U.map(u => `<button class="chip-btn" data-uni="${u[0]}" aria-pressed="${(d.uni || '') === u[0]}">${esc(u[1])}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(cur[2])}</p></div>` : '';
  return orig(d) + card;
})(creatorNobleHtml);
wireCreatorRoyal = (orig => (d, paint, keep) => { orig(d, paint, keep); $('screenHost').querySelectorAll('[data-uni]').forEach(b => b.onclick = () => { keep(); d.uni = b.dataset.uni; paint(); }); })(wireCreatorRoyal);
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead;
  const uni = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  const r = orig(o);
  if (uni) { S.uni = uni; if (!o.parents && uni === 'hero') say('Univers : le monde des super-héros. Dans ce monde-là, certains enfants se réveillent un matin avec un pouvoir. Toi aussi, peut-être. Sûrement.', 'big'); }
  return r;
})(newLife);

/* ---------- L'éveil ---------- */
function r29Gain(k) { const h = S.p.hero || (S.p.hero = { pw: [], lvl: 8, side: '', alias: '', sec: 1, ren: 0, nem: null, league: '', wanted: 0, spons: 0, y0: yearNow() }); if (!h.pw.includes(k)) h.pw.push(k); return h; }
function r29NewPow() { const h = r29H(); const L = Object.keys(R29_POW).filter(k => !h || !h.pw.includes(k)); return pick(L); }
ev({ id: 'r29_eveil', title: 'Le pouvoir', keep: true, if: s => !s.p.hero,
  init: () => { if (uniOf() !== 'hero') { say(pick(R29_ORIG), 'n', 'Pouvoirs'); say('Quelques jours plus tard, tout change.', 'n', 'Pouvoirs'); } return { k: r29NewPow() }; },
  t: (s, c) => R29_DISC[c.k],
  c: [['Le cacher à tout le monde', (s, c) => { r29Gain(c.k); fx({ happy: 8 }); return ['Tu gardes ton secret. Le soir, dans ta chambre, tu t\'entraînes en silence. Le monde ne sait pas encore ce qui l\'attend.', 'big']; }],
    ['Le montrer à tes parents', (s, c) => { const h = r29Gain(c.k); h.known = 1; fx({ happy: 5 }); return [pick(['Ta mère s\'évanouit. Ton père dit « je le savais » et va chercher l\'appareil photo. Personne ne sait ce qu\'il savait.', 'Tes parents te regardent longtemps. Puis ta mère dit : « Tant que tu ranges ta chambre. »']), 'big']; }],
    ['Frimer devant tes potes', (s, c) => { const h = r29Gain(c.k); h.known = 3; h.ren += 3; fx({ happy: 10 }); return ['Tes potes hurlent. Le lendemain, tout le collège est au courant. Le surlendemain, le directeur te convoque pour « usage de pouvoirs dans la cour ».', 'big']; }]] });

/* ---------- Les actions ---------- */
ACTIVITIES.push({ id: 'r29_pouvoirs', cat: 'heros', ic: 'bolt', n: () => r29H() && r29H().alias ? `${r29H().alias} : ta double vie` : 'Tes pouvoirs', d: () => r29Pw(), w: 'free', ok: p => !!p.hero && p.age >= 10, why: () => 'Il te faut un pouvoir', menu: () => r29Menu() });
function r29Menu() {
  const p = S.p, h = p.hero, L = [], side = h.side, y = yearNow();
  L.push({ n: 'T\'entraîner', d: `Puissance : ${h.lvl}/100`, run: () => {
    if (lim('r29entr', 2)) return ['Tu as assez cassé de choses cette année.', 'x'];
    const g = rnd(2, 4) + (p.age < 30 ? 1 : 0); h.lvl = clamp(h.lvl + g); r29Level(h);
    if (chance(.15)) { const c = Math.min(p.money, EM(rnd(300, 3000))); fx({ money: -c }); const f = fmt(c); return [pick([`Entraînement trop réussi : tu détruis le garage. Facture : ${f}.`, `Entraînement trop réussi : tu détruis la cabane du jardin. Facture : ${f}.`, `Entraînement trop réussi : tu détruis la voiture du voisin. Facture : ${f}.`, `Entraînement trop réussi : tu détruis un lampadaire. Facture : ${f}.`]), 'n']; }
    return [pick(['Tu t\'entraînes dans un terrain vague, la nuit. Tu progresses. Un chien t\'observe, très inquiet.', 'Des heures d\'exercice. Tu sens ton pouvoir grandir, comme un muscle qui chauffe.', 'Tu repousses tes limites. Tes voisins pensent qu\'il y a beaucoup d\'orages dans ta rue.']), 'g'];
  } });
  if (p.age >= 16 && !side) L.push({ n: 'Choisir ton camp', d: 'Héros, vilain, ou vie tranquille', run: () => { queue('r29_camp'); return ['', 'q']; } });
  if (side === 'civil') L.push({ n: 'Enfiler un costume, finalement', d: 'Le monde t\'appelle', run: () => { h.side = ''; queue('r29_camp'); return ['', 'q']; } });
  if ((side === 'hero' || side === 'vilain') && !h.alias) L.push({ n: 'Créer ton nom de code et ton costume', d: 'Le plus dur, c\'est le nom', run: () => { queue('r29_alias'); return ['', 'q']; } });
  if (side === 'hero' && h.alias) {
    L.push({ n: 'Patrouiller la nuit', d: 'Braquages, incendies, chats dans les arbres', run: () => { if (lim('r29pat', 3)) return ['Tu as besoin de dormir. Même les héros dorment.', 'x']; queue('r29_patrouille'); return ['', 'q']; } });
    if (!h.league && h.ren >= 30) L.push({ n: 'Rejoindre la Ligue Hexagonale', d: 'L\'équipe de héros du pays', run: () => { queue('r29_ligue'); return ['', 'q']; } });
    if (h.ren >= 40 && y >= 1950 && !h.sec) L.push({ n: 'Signer un contrat de sponsoring', d: 'Ton logo sur la cape', run: () => { if (lim('r29spons', 1)) return ['Ton agent négocie déjà les contrats de l\'année.', 'x']; const g = EM(rnd(20, 80) * 1000 * (1 + h.ren / 50)); fx({ money: g }); h.spons = 1; const f = fmt(g); return [pick([`Une marque de céréales met son logo sur ta cape. Tu touches ${f}. Les puristes hurlent au scandale.`, `Une marque de déodorant met son logo sur ta cape. Tu touches ${f}. Les puristes hurlent au scandale.`, `Une marque de voitures met son logo sur ta cape. Tu touches ${f}. Les puristes hurlent au scandale.`]), 'g']; } });
    L.push({ n: 'Passer du côté obscur', d: 'Le crime paie mieux', danger: 1, run: () => { h.side = 'vilain'; h.ren = Math.round(h.ren / 2); h.league = ''; fx({ happy: -2 }); return [`${h.alias} change de camp. La presse titre : « La trahison ». Tes anciens collègues de la Ligue ne te le pardonneront jamais.`, 'big']; } });
  }
  if (side === 'vilain' && h.alias) {
    L.push({ n: 'Commettre un méfait', d: 'Braquages, rançons, prototypes volés', danger: 1, run: () => { if (lim('r29mef', 3)) return ['Même les vilains prennent des vacances.', 'x']; queue('r29_mefait'); return ['', 'q']; } });
    if (!h.league && h.ren >= 30) L.push({ n: 'Rejoindre le Syndicat du Chaos', d: 'L\'alliance des pires', danger: 1, run: () => { queue('r29_ligue'); return ['', 'q']; } });
    L.push({ n: 'Chercher la rédemption', d: 'Redevenir quelqu\'un de bien', run: () => { if (chance(.5 + (h.wanted > 5 ? -.25 : 0))) { h.side = 'hero'; h.wanted = Math.max(0, h.wanted - 3); h.league = ''; h.ren = Math.round(h.ren / 2); return [`${h.alias} sauve un bus scolaire en direct. Le public hésite, puis applaudit. La rédemption commence.`, 'big']; } return ['Tu tends la main aux héros. Ils te tirent dessus. La rédemption, ce n\'est pas pour cette année.', 'b']; } });
  }
  if (h.nem && (side === 'hero' || side === 'vilain')) L.push({ n: `Affronter ${h.nem.n}`, d: `Ta némésis · ${h.nem.w} victoire(s) sur 3`, danger: 1, run: () => { if (lim('r29nem', 1)) return ['Un grand combat par an. Il faut le temps de reconstruire la ville.', 'x']; queue('r29_combat'); return ['', 'q']; } });
  if (h.alias && h.sec && (side === 'hero' || side === 'vilain')) L.push({ n: 'Révéler ton identité au monde', d: 'Plus de masque, plus de secret', danger: 1, run: () => { h.sec = 0; queue('r29_revele'); return ['', 'q']; } });
  if (side === 'hero' || side === 'vilain') L.push({ n: 'Raccrocher le costume', d: 'Fin de carrière', run: () => { h.side = 'retraite'; h.league = ''; fx({ happy: 4 }); return [`${h.alias || 'Ton alter ego'} prend sa retraite. Le costume finit au fond d'un placard. Il sent encore la fumée.`, 'n']; } });
  return L;
}
function r29Level(h) {
  if (h.lvl >= 50 && h.pw.length < 2 || h.lvl >= 85 && h.pw.length < 3) { const k = r29NewPow(); h.pw.push(k); say(`Nouveau pouvoir débloqué : ${R29_POW[k]} !`, 'big', 'Pouvoirs'); }
}

/* ---------- Le camp, le nom ---------- */
ev({ id: 'r29_camp', title: 'Ton camp', keep: true, if: s => !!s.p.hero,
  t: () => 'Tes pouvoirs sont prêts. Le monde a besoin de héros. Mais il y a aussi beaucoup d\'argent à se faire du côté des méchants.',
  c: [['Devenir un héros', () => { S.p.hero.side = 'hero'; fx({ happy: 6 }); return ['Tu jures de protéger les innocents. Tu le jures devant ton miroir, avec une serviette en guise de cape. C\'est un début.', 'big']; }],
    ['Devenir un vilain', () => { S.p.hero.side = 'vilain'; fx({ happy: 6 }); return ['Tu choisis le côté obscur. Tu travailles ton rire diabolique. Pour l\'instant, il ressemble à une quinte de toux.', 'big']; }],
    ['Vivre une vie normale', () => { S.p.hero.side = 'civil'; return ['Tu gardes tes pouvoirs pour toi. Tu t\'en sers uniquement pour attraper le bus et ouvrir les pots de confiture.', 'n']; }]] });
ev({ id: 'r29_alias', title: 'Ton nom de code', keep: true, if: s => !!s.p.hero,
  init: () => { const h = S.p.hero, k = h.pw[0]; return { a: (R29_ALIAS[k] || R29_ALIAS.vol).slice() }; },
  t: () => 'Il te faut un nom de code et un costume. Tu passes trois nuits sur ta machine à coudre, et trois autres à chercher un nom qui claque.',
  c: [0, 1, 2].map(i => [(s, c) => c.a[i], (s, c) => r29Alias(c.a[i])]).concat([['Laisser la presse te trouver un nom', () => r29Alias(pick(R29_DUMB), 1)]]) });
function r29Alias(n, dumb) {
  const h = S.p.hero; h.alias = n; h.ren += 5;
  return [dumb ? `Tu attends que la presse te baptise. Elle t'appelle « ${n} ». Tu ne t'en remettras jamais.` : `Le monde entend parler de ${n} pour la première fois. Ton costume gratte, mais il a de l'allure.`, dumb ? 'n' : 'big'];
}

/* ---------- Patrouilles et méfaits (chaque choix = [libellé, chance, réussite, échec]) ---------- */
const R29_PAT = [
  { t: 'Un braquage en cours à la banque du centre-ville. Trois hommes armés, des otages, et une foule de curieux derrière les barrières.', c: [
    ['Foncer dans le tas', .5, 'Trois secondes, trois braqueurs au sol. Les otages t\'applaudissent. Un enfant te demande un autographe, tu signes avec ton vrai nom par réflexe. Heureusement, il ne sait pas lire.', 'Tu fonces, tu rates la porte vitrée, tu la traverses. Les braqueurs s\'enfuient pendant que tu ramasses tes dents.'],
    ['Négocier avec les braqueurs', .55, 'Tu parles calmement. Le chef des braqueurs finit par pleurer sur ton épaule et se rend. Il avait des dettes de jeu.', 'Ils ne veulent rien entendre. La police donne l\'assaut pendant que tu parles encore.'],
    ['Protéger les otages en attendant la police', .75, 'Personne n\'est blessé. La police arrête les braqueurs, et le commissaire te fait un petit signe de tête.', 'La police met une heure à arriver. Les braqueurs sont partis, mais les otages vont bien.']] },
  { t: 'Un chat coincé tout en haut d\'un arbre. Une petite fille pleure en bas. Ce n\'est pas le grand méchant de la semaine, mais c\'est ton quartier.', c: [
    ['Sauver le chat avec style', .8, 'Le chat te griffe, la petite fille te donne un dessin. Meilleure mission de l\'année.', 'Tu sauves le chat, mais tu casses une branche, une gouttière et le pare-brise du voisin.'],
    ['Laisser faire les pompiers', .9, 'Les pompiers arrivent en dix minutes. Ils te regardent d\'un air bizarre. Toi, tu fais semblant de surveiller le ciel.', 'Les pompiers sont en grève. Tu y vas quand même, de mauvaise humeur.']] },
  { t: 'Un immeuble en feu. Des gens sont bloqués au cinquième étage, et la grande échelle est trop courte.', c: [
    ['Entrer dans les flammes', .55, 'Tu ressors avec une famille entière dans les bras. Le lendemain, ta silhouette floue fait la une du journal.', 'Tu sauves tout le monde, mais la fumée te met à terre. Tu te réveilles à l\'hôpital, sous un faux nom.'],
    ['Organiser l\'évacuation par le toit', .7, 'Méthodique et efficace : tout le monde est sauvé. Les pompiers veulent te recruter.', 'L\'évacuation est lente. Tout le monde s\'en sort, de justesse, toussant et noir de suie.']] },
  { t: 'Un chauffard fonce à toute vitesse vers un marché bondé.', c: [
    ['Arrêter la voiture à mains nues', .45, 'La voiture s\'écrase contre toi comme contre un mur. Le chauffard sort en tremblant et réclame sa mère.', 'Tu arrêtes la voiture, mais tu fais un vol plané dans un étal de melons. La photo fait la une.'],
    ['Faire dévier la voiture', .6, 'La voiture finit dans une fontaine, sous les applaudissements du marché. Le chauffard est trempé, et dégrisé.', 'Elle dévie… vers le stand de fromages. Il n\'y a pas de blessés, mais il y a du camembert partout.']] },
  { t: 'Un super-vilain de seconde zone, « Le Démolisseur », attaque un fourgon blindé. Il a un marteau-piqueur à la place du bras.', c: [
    ['L\'affronter', .5, 'Tu le mets K.-O. en trois coups. En garde à vue, il pleure : il voulait juste payer son loyer.', 'Il te met une raclée. Tu repars en boitant, et lui repart avec le fourgon.'],
    ['Le raisonner', .35, 'Tu lui parles. Il pose son marteau-piqueur. Il s\'inscrit à une formation de cariste.', 'Il t\'écoute poliment. Puis il démolit le fourgon, et ton moral avec.']] }
];
const R29_MEF = [
  { t: 'La banque centrale. Des millions dans le coffre, des gardes, et des alarmes partout.', c: [
    ['Entrer par la grande porte', .5, 'Tu ressors avec les sacs, sous les yeux de la police impuissante. Ton rire diabolique résonne dans toute la ville. Tu l\'as répété des semaines.', 'Un héros débarque. Tu t\'enfuis les mains vides, et ta cape reste coincée dans la porte tournante.'],
    ['Passer par les égouts', .6, 'Discret et efficace. Tu sens l\'égout, mais tu sens surtout l\'argent.', 'Tu te perds dans les égouts pendant six heures. Tu ressors dans une piscine municipale.']] },
  { t: 'Ton plan : menacer toute la ville. Une rançon, ou tu la plonges dans le noir.', c: [
    ['Couper le courant pour montrer que tu ne plaisantes pas', .5, 'La ville est dans le noir. Le maire paie en une heure. Les gens allument des bougies et se mettent à discuter. Tu as presque rendu service.', 'La centrale a un groupe électrogène de secours. Ta menace tombe à plat.'],
    ['Bluffer', .4, 'Le maire a peur. Il paie. Tu n\'avais rien préparé du tout.', 'Le maire ne te croit pas. Il a raison, et toute la ville se moque de toi.']] },
  { t: 'Un prototype d\'armure ultra-secrète dort dans un laboratoire militaire.', c: [
    ['T\'infiltrer en silence', .55, 'Tu entres et tu ressors avec le prototype sous le bras. Tu le revends à prix d\'or à une puissance étrangère.', 'Une alarme au laser. Tu sautes, tu trébuches, tu déclenches toutes les autres.'],
    ['Tout casser', .45, 'Tu rases un mur, tu prends le prototype, tu repars. Efficace, mais pas discret.', 'L\'armée est mieux équipée que prévu. Tu repars bredouille, avec des fesses roussies.']] },
  { t: 'Il te faut des hommes de main pour tes prochains coups. Le monde du crime manque de personnel, comme partout.', c: [
    ['Passer une petite annonce', .6, 'Trois candidats se présentent. L\'un d\'eux a même un CV. Tu embauches tout le monde.', 'Le seul candidat est un policier infiltré. Tu le repères à ses chaussures réglementaires.'],
    ['Recruter en prison', .5, 'Tu fais évader quatre gros bras. Ils te sont fidèles, tant que tu les paies.', 'Les gardiens t\'attendent. Tu repars en courant, sans personne.']] }
];
function r29Res(ch, vil) {
  const h = S.p.hero; if (!h) return ['…', 'n'];
  const [, pp, ok, ko] = ch;
  if (chance(Math.min(.92, pp + h.lvl / 250))) {
    h.ren = clamp(h.ren + rnd(2, 5)); h.lvl = clamp(h.lvl + 1); r29Level(h); fx({ happy: 4 });
    if (vil) { const g = EM(rnd(10, 60) * 1000 * (1 + h.lvl / 60)); fx({ money: g }); S.p.dirty = (S.p.dirty || 0) + Math.round(g / 2); h.wanted++; say(`Butin : ${fmt(g)}.`, 'g', 'Pouvoirs'); }
    return [ok, 'g'];
  }
  fx({ health: -rnd(4, 14), happy: -3 }); h.ren = clamp(h.ren - 2); if (vil) h.wanted++;
  return [ko, 'b'];
}
function r29Ev(id, title, tab, vil) {
  ev({ id, title, keep: true, if: s => !!s.p.hero,
    init: () => ({ i: rnd(0, tab.length - 1) }),
    t: (s, c) => tab[c.i].t,
    c: [0, 1, 2].map(k => [(s, c) => tab[c.i].c[k][0], (s, c) => r29Res(tab[c.i].c[k], vil), (s, c) => !!tab[c.i].c[k]]) });
}
r29Ev('r29_patrouille', 'La patrouille', R29_PAT, 0);
r29Ev('r29_mefait', 'Le méfait', R29_MEF, 1);

/* ---------- Ligue, némésis, combat ---------- */
ev({ id: 'r29_ligue', title: 'L\'équipe', keep: true, if: s => !!s.p.hero,
  t: () => r29Side() === 'vilain' ? 'Le Syndicat du Chaos t\'invite dans son repaire sous-marin. Il y a une table ronde, des fauteuils en cuir et un requin dans un aquarium. Ils veulent voir ce que tu vaux.' : 'La Ligue Hexagonale t\'invite à son quartier général, sous la tour Montparnasse. Il y a une table ronde, une machine à café et beaucoup d\'ego. Ils veulent te tester.',
  c: [['Passer l\'épreuve', () => { const h = S.p.hero; if (chance(.4 + h.lvl / 200)) { h.league = h.side === 'vilain' ? 'Syndicat du Chaos' : 'Ligue Hexagonale'; h.ren = clamp(h.ren + 10); return [h.side === 'vilain' ? 'Tu passes l\'épreuve. On te remet une bague en forme de crâne et les codes du Wi-Fi du repaire.' : 'Tu passes l\'épreuve. On te remet un badge, une carte de cantine et ton propre casier.', 'big']; } h.ren = clamp(h.ren - 3); return ['Tu rates l\'épreuve devant tout le monde. On te raccompagne poliment vers la sortie. Tu as envie de disparaître.', 'b']; }],
    ['Préférer rester en solo', () => ['Tu refuses. Le travail en solo, c\'est ton style. Et puis, ils ont l\'air de beaucoup se disputer.', 'n']]] });
ev({ id: 'r29_nemesis', title: 'La némésis', keep: true, if: s => !!s.p.hero && !s.p.hero.nem,
  init: () => ({ n: r29Side() === 'vilain' ? pick(R29_NEM_H) : pick(R29_NEM_V) }),
  t: (s, c) => r29Side() === 'vilain' ? `${c.n} a juré de t'arrêter. Chaque coup que tu prépares, ${c.n} le déjoue. Ça devient personnel.` : `${c.n} a fait son apparition dans ta ville. Ses crimes portent une signature : un message pour toi. Ça devient personnel.`,
  c: [['Accepter le défi', (s, c) => { S.p.hero.nem = { n: c.n, lvl: rnd(30, 60) + Math.round(S.p.hero.lvl / 4), w: 0 }; return [`${c.n} devient ta némésis. Quelque part, tu sais que l'un de vous deux finira par tomber.`, 'big']; }]] });
ev({ id: 'r29_combat', title: 'Le grand combat', keep: true, if: s => !!(s.p.hero && s.p.hero.nem),
  t: () => `${S.p.hero.nem.n} t'attend au sommet de la plus haute tour, sous l'orage. La ville retient son souffle.`,
  c: [['Combattre de toutes tes forces', () => r29Fight(0)],
    [() => r29Side() === 'vilain' ? 'Lui proposer une alliance' : 'Ramener ta némésis vers la lumière', () => { const h = S.p.hero, n = h.nem.n; if (chance(.25)) { h.nem = null; h.ren = clamp(h.ren + 10); return [h.side === 'vilain' ? `${n} hésite, longtemps. Puis accepte. Ta némésis devient ton alliée. La ville n'est pas prête.` : `${n} baisse les bras, sous la pluie. Le combat est fini. Des années plus tard, vous boirez des cafés en riant de tout ça.`, 'big']; } return r29Fight(-.1); }],
    ['Fuir pour mieux revenir', () => { const h = S.p.hero; h.ren = clamp(h.ren - 6); return [`Tu prends la fuite. ${h.nem.n} rit dans l'orage. La presse parle d'une « humiliation ».`, 'b']; }]] });
function r29Fight(b) {
  const h = S.p.hero, n = h.nem.n, p = S.p;
  if (chance(Math.max(.1, Math.min(.85, .45 + (h.lvl - h.nem.lvl) / 120 + b)))) {
    h.nem.w++; h.ren = clamp(h.ren + 8); h.lvl = clamp(h.lvl + 2); r29Level(h); fx({ happy: 10, health: -rnd(3, 10) });
    if (h.nem.w >= 3) { h.nem = null; h.ren = clamp(h.ren + 15); return [`Troisième victoire. ${n} est hors d'état de nuire pour de bon, et la ville fête ton nom jusqu'à l'aube. Tu rentres chez toi, et tu dors deux jours.`, 'big']; }
    h.nem.lvl += rnd(3, 8); return [`Tu l'emportes. ${n} s'enfuit dans la nuit en criant : « Ce n'est pas fini ! » Ça ne l'est jamais.`, 'big'];
  }
  fx({ health: -rnd(15, 30), happy: -8 }); h.ren = clamp(h.ren - 5);
  if (p.st.health < 12 && chance(.4)) { die(`au sommet d'une tour, sous l'orage, face à ${n}. La ville entière est venue à l'enterrement.`); return ['…', 'x']; }
  return [`${n} te projette à travers trois immeubles. Tu te réveilles dans une benne, des semaines de convalescence devant toi.`, 'b'];
}

/* ---------- L'identité secrète ---------- */
ev({ id: 'r29_revele', title: 'Démasqué', keep: true, if: s => !!s.p.hero,
  t: () => yearNow() >= 1955 ? `Ton visage passe en boucle à la télévision. Tout le monde sait maintenant qui se cache derrière ${S.p.hero.alias}.` : `Ton visage fait la une de tous les journaux. Tout le monde sait maintenant qui se cache derrière ${S.p.hero.alias}.`,
  c: [['Assumer', () => { const h = S.p.hero, p = S.p; h.sec = 0; p.fame = clamp((p.fame || 0) + 30); if (h.side === 'vilain') { h.wanted += 3; fx({ happy: -4 }); return [G('Ta mère apprend aux infos que son fils est un super-vilain. Elle appelle pour demander si tu manges bien.', 'Ta mère apprend aux infos que sa fille est une super-vilaine. Elle appelle pour demander si tu manges bien.'), 'n']; } fx({ happy: 6 }); return ['Tes voisins font la queue pour des selfies. Ta boulangère te fait une réduction. Ton patron veut une augmentation… de tes heures.', 'g']; }]] });
ev({ id: 'r29_presse', title: 'La journaliste', keep: true, if: s => !!(s.p.hero && s.p.hero.sec),
  t: () => `Une journaliste enquête sur l'identité de ${S.p.hero.alias}. Elle a une photo floue de toi en train de te changer derrière une benne à ordures. Elle frappe à ta porte.`,
  c: [[() => G('Faire l\'innocent', 'Faire l\'innocente'), () => { if (chance(.6)) return ['« Moi ? Un super-héros ? Je fais de l\'asthme. » Tu tousses pour faire bonne mesure. Elle repart, pas convaincue, mais sans preuve.', 'n']; queue('r29_revele'); return ['Tu en fais trop. Elle te regarde, sourit, et prend une photo. Le lendemain, c\'est la une.', 'b']; }],
    ['Lui accorder une interview masquée', () => { const h = S.p.hero; h.ren = clamp(h.ren + 6); return ['Tu lui donnes rendez-vous sur un toit, masqué. L\'article fait un tabac. Elle garde ton secret, en échange de l\'exclusivité.', 'g']; }],
    [() => r29Side() === 'vilain' ? 'L\'intimider' : 'Lui faire oublier', () => { if (chance(.5)) return [r29Side() === 'vilain' ? 'Elle déchire la photo devant toi. Elle tremble. Tu n\'en tires aucune gloire, mais tu es tranquille.' : 'Tu trouves un moyen de brouiller sa mémoire. Le lendemain, elle écrit un article sur les jardins partagés.', 'n']; queue('r29_revele'); return ['Ça rate. Elle publie tout, avec ta photo, ton adresse et tes horaires de travail.', 'b']; }]] });
ev({ id: 'r29_double', title: 'La double vie', keep: true, if: s => !!(s.p.hero && partner()),
  t: () => { const pt = partner(); return `Tu as encore planté ${pt.first} au restaurant pour aller sauver le monde. C'est la troisième fois ce mois-ci. Sa patience est à bout.`; },
  c: [['Inventer une excuse', () => { const pt = partner(); if (chance(.5)) { pt.rel = clamp(pt.rel - 6); return ['« Urgence au travail. » Ça passe. De justesse. Encore une fois.', 'n']; } pt.rel = clamp(pt.rel - 20); return [`${pt.first} ne croit plus à tes urgences. Il y a de l'orage dans ton couple, et ce n'est pas toi qui l'as provoqué.`, 'b']; }],
    ['Lui révéler ton secret', () => { const pt = partner(), h = S.p.hero; h.known = (h.known || 0) + 1; if (chance(.65)) { pt.rel = clamp(pt.rel + 15); return [`Tu lui montres ton pouvoir. ${pt.first} reste sans voix longtemps, puis éclate de rire : « Ça explique tellement de choses. » Vous êtes plus proches que jamais.`, 'big']; } pt.rel = clamp(pt.rel - 25); return [`${pt.first} a peur. De toi, de ce que tu caches, de ce qui pourrait arriver. La confiance est cassée.`, 'b']; }]] });
ev({ id: 'r29_kidnap', title: 'L\'enlèvement', keep: true, if: s => !!(s.p.hero && s.p.hero.nem),
  init: () => { const L = S.p.rels.filter(r => r.alive && ['lover', 'spouse', 'parent', 'kid', 'sib', 'friend'].includes(r.type)); const r = L.length ? pick(L) : null; return { id: r ? r.id : 0 }; },
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id); const n = s.p.hero.nem.n; return r ? G(`${n} a enlevé ${r.first}. Un message t'attend : « Viens seul, au vieux port, à minuit. »`, `${n} a enlevé ${r.first}. Un message t'attend : « Viens seule, au vieux port, à minuit. »`) : `${n} menace de faire sauter un hôpital. Un message t'attend : « À minuit, au vieux port. »`; },
  c: [[s => G('Y aller seul', 'Y aller seule'), (s, c) => r29Rescue(c, 0)],
    [s => s.p.hero.league ? 'Appeler ton équipe' : 'Appeler la police', (s, c) => r29Rescue(c, s.p.hero.league ? .2 : -.1)],
    ['Céder à ses exigences', (s, c) => { const h = s.p.hero; h.nem.lvl += 15; h.ren = clamp(h.ren - 8); return [`Tu cèdes. Tout le monde est relâché, sain et sauf. Mais ${h.nem.n} est plus dangereux que jamais, et tout le monde le sait.`, 'n']; }]] });
function r29Rescue(c, b) {
  const h = S.p.hero, r = S.p.rels.find(x => x.id === c.id);
  if (chance(Math.min(.9, .45 + h.lvl / 200 + b))) { h.ren = clamp(h.ren + 10); if (r) r.rel = clamp(r.rel + 20); fx({ happy: 10 }); return [r ? ag(r, `Tu arrives à minuit pile. Le combat est bref, brutal. Tu ramènes ${r.first} sain et sauf, enroulé dans ta cape.`, `Tu arrives à minuit pile. Le combat est bref, brutal. Tu ramènes ${r.first} saine et sauve, enroulée dans ta cape.`) : 'Tu arrives à minuit pile. Le combat est bref, brutal. L\'hôpital est sauvé.', 'big']; }
  fx({ health: -15, happy: -15 }); if (r) r.rel = clamp(r.rel - 15); return [r ? `C'est un piège. Tu t'en sors, ${r.first} aussi, de justesse. Mais quelque chose s'est cassé : ${r.first} sait maintenant que t'aimer est dangereux.` : 'C\'est un piège. L\'hôpital est évacué à temps, mais toi, tu finis dans le port.', 'b'];
}

/* ---------- L'année ---------- */
crimeYear = (orig => () => { orig(); r29Year(); })(crimeYear);
function r29Year() {
  const p = S.p; if (!p || S.dead) return; const y = yearNow();
  if (!p.hero) {
    if (uniOf() === 'hero' && p.age >= 11 && p.age <= 17 && (chance(.3) || p.age === 17)) { queue('r29_eveil'); return; }
    if (uniOf() !== 'hero' && y >= 1938 && p.age >= 10 && p.age <= 35 && chance(.003)) queue('r29_eveil');
    if (uniOf() === 'hero' && chance(.25)) say(pick(['Aux infos : un héros masqué a arrêté un train fou à mains nues. Le conducteur a démissionné dans la foulée.', 'Aux infos : un super-vilain réclame une rançon en chocolat. Les autorités hésitent.', 'Aux infos : la Ligue Hexagonale s\'est disputée en direct sur la couleur de son nouveau logo.', 'Aux infos : le prix des assurances contre les « dégâts métahumains » augmente encore.']), 'n', 'Actualité');
    return;
  }
  const h = p.hero;
  if (p.age >= 55) h.lvl = clamp(h.lvl - rnd(1, 3));
  if (p.prison) return;
  const act = h.side === 'hero' || h.side === 'vilain';
  if (act && h.side === 'vilain' && h.wanted >= 4 && chance(.08 * h.wanted / 2)) { queue('r29_assaut'); return; }
  const L = [];
  if (act && h.alias && !h.nem && h.ren >= 20) L.push('r29_nemesis');
  if (act && h.nem) L.push('r29_kidnap');
  if (act && h.sec && h.ren >= 30) L.push('r29_presse');
  if (act && partner() && h.sec) L.push('r29_double');
  if (h.side === 'hero' && h.alias) L.push('r29_degats');
  if (act && h.alias && h.ren >= 15) L.push('r29_crise');
  if (L.length && chance(.45)) queue(pick(L));
}
ev({ id: 'r29_degats', title: 'La facture', keep: true, if: s => !!s.p.hero,
  t: () => pick(['La mairie t\'envoie la facture des dégâts de ton dernier sauvetage : trois voitures, un abribus et la statue du fondateur de la ville.', 'La mairie t\'envoie la facture des dégâts de ton dernier sauvetage : trois voitures, un abribus et la fontaine de la place.', 'La mairie t\'envoie la facture des dégâts de ton dernier sauvetage : trois voitures, un abribus et le kiosque à musique.']),
  c: [['Payer', () => { const c = Math.min(S.p.money, EM(rnd(5, 25) * 1000)); fx({ money: -c, happy: -4 }); return [`Tu paies ${fmt(c)}. Sauver le monde coûte cher. Surtout au monde.`, 'n']; }],
    ['Envoyer la facture à ta némésis', () => ['Tu fais suivre la facture à ta némésis avec un mot : « C\'est toi qui as commencé. » La mairie classe le dossier, par lassitude.', 'n']],
    [s => s.p.hero.spons ? 'La faire payer par ton sponsor' : 'Lancer une cagnotte', () => { if (chance(.6)) return [S.p.hero.spons ? 'Ton sponsor paie, en échange d\'une pub où tu manges ses céréales en costume.' : 'Les habitants que tu as sauvés remplissent la cagnotte en deux jours. Tu en as les larmes aux yeux.', 'g']; S.p.hero.ren = clamp(S.p.hero.ren - 4); return ['La polémique enfle : « Un héros qui demande de l\'argent ? » Tu paies de ta poche, et de ta réputation.', 'b']; }]] });
ev({ id: 'r29_crise', title: 'Sur le toit', keep: true, if: s => !!s.p.hero,
  t: () => r29Side() === 'vilain' ? 'Une nuit, sur un toit désert, tu regardes la ville. Tous ces gens qui ont peur de toi. Tu te demandes si c\'est vraiment ce que tu voulais.' : 'Une nuit, sur un toit désert, tu regardes la ville. Tu sauves des gens tous les soirs, et le lendemain tout recommence. Tu te demandes à quoi ça sert.',
  c: [['Continuer, parce qu\'il le faut', () => { fx({ happy: -2 }); S.p.hero.ren = clamp(S.p.hero.ren + 3); return ['Tu remets ton masque. La ville a besoin de toi, même si elle ne le sait pas toujours.', 'n']; }],
    ['Raccrocher le costume', () => { const h = S.p.hero; h.side = 'retraite'; h.league = ''; fx({ happy: 6 }); return [`${h.alias} disparaît du jour au lendemain. Les journaux font des hypothèses. Toi, tu fais des pâtes et tu dors la nuit.`, 'big']; }],
    [s => r29Side() === 'vilain' ? 'Changer de camp' : 'Basculer du côté obscur', () => { const h = S.p.hero; h.side = h.side === 'vilain' ? 'hero' : 'vilain'; h.league = ''; h.ren = Math.round(h.ren / 2); return [h.side === 'vilain' ? G(`Le lendemain, ${h.alias} braque la banque qu'il protégeait la veille. Le choc est national.`, `Le lendemain, ${h.alias} braque la banque qu'elle protégeait la veille. Le choc est national.`) : `Le lendemain, ${h.alias} sauve une école en flammes. La ville ne sait plus quoi penser de toi. Toi non plus.`, 'big']; }]] });
ev({ id: 'r29_assaut', title: 'L\'assaut', keep: true, if: s => !!s.p.hero,
  t: () => 'Les forces spéciales anti-métahumains encerclent ton repaire. Des projecteurs, des hélicoptères, et un négociateur avec un mégaphone.',
  c: [['Te rendre', () => { const h = S.p.hero; const y = Math.min(30, 3 + h.wanted * 2); h.wanted = 0; h.side = 'retraite'; return arrest(y, 'Tu te rends, les mains sur la tête, sous les flashs. Direction la prison de haute sécurité pour métahumains.', null); }],
    ['Te battre pour t\'échapper', () => { const h = S.p.hero; if (chance(.3 + h.lvl / 250)) { h.wanted += 2; h.ren = clamp(h.ren + 8); return ['Tu perces l\'encerclement dans un fracas de tôle et de béton. Tu es libre. Pour l\'instant. Ta photo est sur tous les murs.', 'big']; } const y = Math.min(40, 6 + h.wanted * 3); h.wanted = 0; h.side = 'retraite'; fx({ health: -20 }); return arrest(y, 'Tu te bats comme un lion, mais ils sont trop nombreux. On te neutralise avec un filet électrifié.', null); }]] });

/* ---------- Statut, ruban ---------- */
powerRole = (orig => () => { const r = orig(); if (r) return r; const p = S.p, h = p && p.hero; return h && h.alias && !h.sec && !p.job && (h.side === 'hero' || h.side === 'vilain') ? (h.side === 'hero' ? G(`${h.alias} · Super-héros`, `${h.alias} · Super-héroïne`) : G(`${h.alias} · Super-vilain`, `${h.alias} · Super-vilaine`)) : r; })(powerRole);
ribbon = (orig => function () { const h = S.p && S.p.hero; if (h && h.alias && h.ren >= 60) return h.side === 'vilain' || (h.side === 'retraite' && h.wanted) ? G('Super-vilain de légende', 'Super-vilaine de légende') : G('Super-héros de légende', 'Super-héroïne de légende'); return orig.apply(this, arguments); })(ribbon);
