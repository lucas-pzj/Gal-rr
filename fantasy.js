/* ===== GALÈRE v6.04 — UNIVERS SPÉCIAUX, 4 : le médiéval fantasy. Le continent inventé d'Aldaron.
   Cinq races au choix (humain, elfe, nain, orc, halfelin), chacune avec ses atouts et son royaume. Quatre voies :
   aventurier (quêtes, donjons, compagnons, le dragon), mage (grimoires, apprentis, pacte démoniaque), voleur
   (Guilde du Rat, casses, contrats), paysan ambitieux (seigneur, baron, duc, jusqu'à la couronne). La Horde du Roi-Liche
   menace tout le continent. Tout est inventé. Drôle au quotidien, épique dans les grands moments. ===== */
UNIVERSES.push(['fantasy', 'Médiéval fantasy', 'Le continent d\'Aldaron : royaumes, forêts elfiques, montagnes naines, terres orques et dragons. Choisis ta race, et ta légende.', 500]);
const R35_RACES = {
  humain: ['Humain', 'Humaine', 'Débrouillard et ambitieux. Né dans le royaume de Valcorne.', 'Valcorne'],
  elfe: ['Elfe', 'Elfe', 'Gracieux, savant, un peu hautain. Né dans la forêt de Sylvaë.', 'Sylvaë'],
  nain: ['Nain', 'Naine', 'Solide, têtu, forgeron dans l\'âme. Né sous les montagnes de Grimmholt.', 'Grimmholt'],
  orc: ['Orc', 'Orque', 'Fort, franc, mal compris. Né dans les Terres Brûlées.', 'les Terres Brûlées'],
  halfelin: ['Halfelin', 'Halfeline', 'Petit, chanceux, gourmand. Né dans les Collines Rondes.', 'les Collines Rondes']
};
const R35_PATH = {
  aventurier: [['Écuyer', 'Écuyère'], ['Aventurier', 'Aventurière'], ['Chevalier errant', 'Chevalière errante'], ['Champion du royaume', 'Championne du royaume'], ['Héros légendaire d\'Aldaron', 'Héroïne légendaire d\'Aldaron']],
  mage: [['Apprenti mage', 'Apprentie mage'], ['Mage', 'Mage'], ['Mage de bataille', 'Mage de bataille'], ['Archimage', 'Archimage'], ['Grand Archimage d\'Aldaron', 'Grande Archimage d\'Aldaron']],
  voleur: [['Tire-laine', 'Tire-laine'], ['Voleur', 'Voleuse'], ['Maître voleur', 'Maîtresse voleuse'], ['Lame de la Guilde du Rat', 'Lame de la Guilde du Rat'], ['Roi des voleurs', 'Reine des voleurs']],
  noble: [['Paysan ambitieux', 'Paysanne ambitieuse'], ['Seigneur de village', 'Dame de village'], ['Baron', 'Baronne'], ['Duc', 'Duchesse'], ['Roi d\'Aldaron', 'Reine d\'Aldaron']]
};
const r35F = () => S.p && S.p.fy;
const r35Rank = () => { const f = r35F(); return f ? Math.min(4, Math.floor(f.rep / 20)) : 0; };
const r35T = () => { const f = r35F(); return f && f.path ? gt(R35_PATH[f.path][r35Rank()]) : ''; };
const r35Race = () => { const f = r35F(); return f ? G(R35_RACES[f.race][0], R35_RACES[f.race][1]) : ''; };
ACT_CATS.push(['fantasy', 'Aventure']);

/* ---------- Création : la race ---------- */
creatorNobleHtml = (orig => d => {
  let h = orig(d);
  if (d.uni === 'fantasy') {
    if (!d.race) d.race = 'humain';
    const R = R35_RACES[d.race];
    h += `<div class="idcard"><div class="head"><span>Race</span><span>${esc(d.gender === 'F' ? R[1] : R[0])}</span></div><div class="chips wrap">${Object.keys(R35_RACES).map(k => `<button class="chip-btn" data-race="${k}" aria-pressed="${d.race === k}">${esc(d.gender === 'F' ? R35_RACES[k][1] : R35_RACES[k][0])}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(R[2])}</p></div>`;
  }
  return h;
})(creatorNobleHtml);
wireCreatorRoyal = (orig => (d, paint, keep) => { orig(d, paint, keep); $('screenHost').querySelectorAll('[data-race]').forEach(b => b.onclick = () => { keep(); d.race = b.dataset.race; paint(); }); })(wireCreatorRoyal);
newLife = (orig => (o = {}) => {
  const old = S && S.p, prevFy = old && old.fy;
  const race = o.race || (typeof draft !== 'undefined' && draft && draft.uni === 'fantasy' && draft.race) || (prevFy && o.parents ? prevFy.race : '') || pick(Object.keys(R35_RACES));
  const r = orig(o);
  if (S.uni === 'fantasy') {
    const p = S.p; p.fy = { race, path: '', rep: 0, lvl: 5, gold: 0, comp: 0, pacte: 0, guilde: 0, dragon: 0 };
    const B = { elfe: { looks: 8, smarts: 6 }, nain: { health: 8 }, orc: { health: 10, looks: -6 }, halfelin: { happy: 8 }, humain: {} }[race];
    for (const k in B) p.st[k] = clamp(p.st[k] + B[k]);
    if (!o.parents) say(({ humain: G('Univers : le continent d\'Aldaron. Tu nais humain, dans une ferme du royaume de Valcorne. Ton père dit que tu feras de grandes choses. Ton père dit ça à toutes les vaches.', 'Univers : le continent d\'Aldaron. Tu nais humaine, dans une ferme du royaume de Valcorne. Ton père dit que tu feras de grandes choses. Ton père dit ça à toutes les vaches.'), elfe: 'Univers : le continent d\'Aldaron. Tu nais elfe, dans la forêt de Sylvaë. Ton berceau est une feuille géante, et ta première berceuse dure trois jours.', nain: G('Univers : le continent d\'Aldaron. Tu nais nain, sous les montagnes de Grimmholt. On te met un marteau dans la main avant ton premier biberon. De bière.', 'Univers : le continent d\'Aldaron. Tu nais naine, sous les montagnes de Grimmholt. On te met un marteau dans la main avant ton premier biberon. De bière.'), orc: G('Univers : le continent d\'Aldaron. Tu nais orc, dans les Terres Brûlées. Ta mère te mord l\'oreille, en signe d\'amour. Ça commence bien.', 'Univers : le continent d\'Aldaron. Tu nais orque, dans les Terres Brûlées. Ta mère te mord l\'oreille, en signe d\'amour. Ça commence bien.'), halfelin: G('Univers : le continent d\'Aldaron. Tu nais halfelin, dans les Collines Rondes. Ton premier mot est « deuxième petit-déjeuner ».', 'Univers : le continent d\'Aldaron. Tu nais halfeline, dans les Collines Rondes. Ton premier mot est « deuxième petit-déjeuner ».') })[race], 'big');
  }
  return r;
})(newLife);

/* ---------- La voie ---------- */
ev({ id: 'r35_voie', title: 'Ta voie', keep: true, if: s => !!s.p.fy,
  t: () => 'Tu as seize ans. À la taverne du village, un barde chante les exploits des héros. Un vieux mage cherche un apprenti. Un type louche te propose « un petit boulot ». Et le seigneur du coin recrute. Quelle sera ta voie ?',
  c: [['Aventurier : quêtes et donjons', () => r35Voie('aventurier', 'Tu prends l\'épée rouillée de ton grand-père, une miche de pain et une carte approximative. L\'aventure t\'attend.')],
    ['Mage : grimoires et sortilèges', () => r35Voie('mage', 'Le vieux mage t\'accepte comme apprenti. Ta première mission : balayer sa tour. Elle fait trois cents marches.')],
    ['Voleur : la Guilde du Rat', () => r35Voie('voleur', 'Le type louche te mène à la Guilde du Rat, sous les égouts de la capitale. On te donne une cape noire et un surnom : « Petit Doigt ».')],
    ['Paysan ambitieux : un jour, la couronne', () => r35Voie('noble', 'Tu retournes ta terre, tu économises chaque sou, et tu rêves de couronne. Les vaches te regardent avec scepticisme.')]] });
function r35Voie(k, t) { const f = r35F(); f.path = k; f.rep = 3; return [t, 'big']; }

/* ---------- Scènes par voie (chaque choix = [libellé, chance, réussite, échec]) ---------- */
const R35_SC = {
  aventurier: [
    { t: 'Un village est terrorisé par un troll sous son pont. Il réclame un péage de trois moutons par jour.', c: [['Le défier en combat', .45, 'Tu l\'assommes avec le plat de ton épée. Le troll se met à pleurer : il avait juste faim. Le village l\'embauche comme gardien du pont, payé en moutons.', 'Le troll t\'utilise comme massue pour taper sur ton propre cheval. Tu repars à pied.'], ['Lui poser des énigmes', .55, 'Les trolls adorent les énigmes et sont nuls pour y répondre. Il perd, et il part, vexé, vers une autre rivière.', 'Il répond à toutes tes énigmes. Puis il te pose la sienne. Tu y réfléchis encore.']] },
    { t: 'Un donjon abandonné, plein de pièges et de trésors. Ton compagnon dit qu\'il a « un mauvais pressentiment ».', c: [['Foncer vers le trésor', .45, 'Tu évites trois pièges par chance et tu trouves un coffre plein d\'or. Ton compagnon n\'en revient pas.', 'Une dalle s\'enfonce. Une boule géante roule vers toi. Tu cours. Tu cours très vite.'], ['Avancer prudemment', .65, 'Tu désamorces chaque piège. Le trésor est plus petit que prévu, mais vous êtes vivants, et ça, c\'est déjà beaucoup.', 'Tu avances si prudemment que des gobelins te rattrapent par derrière.']] },
    { t: 'La princesse de Valcorne a été enlevée. Le roi promet une récompense. Il y a déjà quarante aventuriers sur le coup.', c: [['Suivre la piste des ravisseurs', .4, 'Tu retrouves la princesse dans une tour. En fait, elle s\'était enfuie pour ne pas épouser un vieux duc. Tu l\'aides à partir. Le roi ne te paie pas, mais tu as gagné une amie.', 'Tu suis la mauvaise piste et tu tombes sur un camp de bandits. Tu repars en caleçon.'], ['Laisser les quarante autres se battre', .7, 'Pendant qu\'ils se battent entre eux, tu fais une sieste. L\'un d\'eux ramène la princesse. Tu te contentes de l\'applaudir.', 'Tu rates l\'aventure de l\'année. Le barde de la taverne chante l\'exploit d\'un autre. Tous les soirs.']] }
  ],
  mage: [
    { t: 'Ton maître te confie sa tour pendant une semaine. « Ne touche surtout pas au grimoire rouge. »', c: [['Ne pas y toucher', .7, 'Tu ne touches à rien. Ton maître revient, vérifie, et sourit : « Tu as de la sagesse. Tu iras loin. »', 'Tu n\'y touches pas, mais le grimoire, lui, te touche. Il te mord la main.'], ['Y jeter juste un œil', .4, 'Tu découvres un sort oublié depuis mille ans. Ton maître le remarque, soupire, et t\'apprend à t\'en servir correctement.', 'Tu invoques par erreur un démon mineur. Il refuse de partir et squatte la cuisine.']] },
    { t: 'Un tournoi de mages à la capitale. Ton adversaire en finale lance des boules de feu grosses comme des charrettes.', c: [['Le contrer avec un sort de glace', .5, 'Ta glace éteint son feu dans un nuage de vapeur. Le public hurle. Tu gagnes le tournoi.', 'Ta glace fond avant d\'arriver. Ta robe, elle, prend feu.'], ['Utiliser une illusion', .5, 'Il lance ses boules de feu sur dix faux toi. Pendant ce temps, le vrai toi l\'assomme avec un tabouret. Victoire, peu élégante.', 'Il voit à travers ton illusion et te met une boule de feu. Tu perds, et ta frange aussi.']] },
    { t: 'Le roi te demande de faire pleuvoir sur ses terres, frappées par la sécheresse.', c: [['Faire un grand rituel', .55, 'Tu danses trois heures sous le soleil en récitant des formules. Il pleut. Le roi te couvre d\'or.', 'Il pleut… des crapauds. Le roi n\'est pas content. Les crapauds non plus.'], ['Négocier avec un esprit du ciel', .45, 'L\'esprit accepte, contre une chanson par an. Il pleut pendant dix ans au bon moment.', 'L\'esprit est de mauvaise humeur. Il envoie la grêle, et un éclair sur ton chapeau.']] }
  ],
  voleur: [
    { t: 'La Guilde du Rat te confie un casse : la collection de bijoux d\'une comtesse très riche et très méfiante.', c: [['Passer par les toits', .5, 'Tu glisses de toit en toit sous la lune. Les bijoux sont à toi avant le chant du coq.', 'Une tuile cède. Tu atterris dans la chambre de la comtesse, qui hurle. Tu repars en courant, les mains vides.'], ['Te faire engager comme domestique', .55, 'Trois semaines à faire le ménage. Puis, un soir, tu repars avec tout. La comtesse pleure, mais elle avait vraiment trop de bijoux.', 'La gouvernante te démasque le deuxième jour. Elle était voleuse, avant. Elle reconnaît les siens.']] },
    { t: 'On te propose un contrat sur un marchand qui escroque les pauvres. La Guilde veut qu\'il « disparaisse ».', c: [['Le faire disparaître… de la ville', .5, 'Tu lui voles tout et tu lui fais si peur qu\'il quitte le royaume. Personne n\'est mort, et les pauvres récupèrent leur argent.', 'Il t\'échappe et engage des gardes. La Guilde est déçue de ta « douceur ».'], ['Refuser le contrat', .7, 'Tu refuses. La Guilde respecte, en grinçant. Il y a des lignes que tu ne franchis pas.', 'Tu refuses. La Guilde te met à l\'épreuve pendant des mois. Ta réputation en prend un coup.']] },
    { t: 'Concours de pickpockets sur la grande foire de Valcorne. Le gagnant devient la nouvelle légende de la Guilde.', c: [['Viser la bourse du capitaine de la garde', .4, 'Tu prends sa bourse, sa montre et son badge. Il ne s\'en rend compte qu\'au dîner. La Guilde t\'acclame.', 'Il t\'attrape par le poignet. Tu passes la nuit au cachot, et la Guilde rit de toi.'], ['Rester sur des proies faciles', .65, 'Vingt bourses en une heure. Pas de gloire, mais beaucoup d\'or.', 'Ta proie « facile » est un mage. Il te transforme en grenouille pour la journée.']] }
  ],
  noble: [
    { t: 'Le seigneur du coin organise un tournoi. Le vainqueur obtiendra une terre. Tu n\'as ni cheval, ni armure.', c: [['Concourir avec un âne et une poêle', .3, 'Tu gagnes, par miracle et par ruse. Le seigneur, hilare, te donne la terre promise. Le chemin vers la couronne commence.', 'Ton âne refuse d\'avancer. Le public rit. Toi aussi, à la fin, parce qu\'il vaut mieux.'], ['Soigner le cheval du favori', .6, 'Tu soignes son cheval blessé. Le favori gagne et te fait engager comme intendant. Tu montes, discrètement.', 'Le cheval guérit, mais te mord. Le favori te remercie d\'un sou.']] },
    { t: 'Tu as des terres et des paysans. Une famine menace. Le duc exige quand même son impôt.', c: [['Payer l\'impôt et rationner', .5, 'Ton village survit, de justesse. Le duc te remarque pour ta loyauté.', 'Ton village souffre. Tes paysans grondent, et certains partent.'], ['Refuser de payer et nourrir ton peuple', .45, 'Ton peuple t\'adore. Le duc envoie ses hommes, mais tes paysans se battent pour toi. Tu deviens une légende locale.', 'Le duc t\'emprisonne trois mois. À ta sortie, ton peuple t\'accueille en héros.']] },
    { t: 'Le roi organise un grand bal. Tous les nobles d\'Aldaron y seront. C\'est le moment de te faire des alliés.', c: [['Séduire la cour par ton esprit', .5, 'Tes bons mots font rire le roi. On parle de toi dans tous les salons. Les portes s\'ouvrent.', 'Ta blague tombe à plat. Un silence glacial. Le roi te tourne le dos.'], ['Comploter dans l\'ombre', .45, 'Tu échanges trois secrets contre deux alliances. Tu repars du bal avec plus de pouvoir qu\'à l\'arrivée.', 'Ton complot est découvert. Tu dois fuir le bal par une fenêtre, en tenue de soirée.']] }
  ]
};
function r35Res(ch) {
  const f = r35F(); if (!f) return ['…', 'n'];
  const [, pp, ok, ko] = ch, w = r35Rank();
  const bonus = { aventurier: f.race === 'nain' || f.race === 'orc' ? .05 : 0, mage: f.race === 'elfe' ? .07 : 0, voleur: f.race === 'halfelin' ? .07 : 0, noble: f.race === 'humain' ? .05 : 0 }[f.path] || 0;
  if (chance(Math.min(.9, pp + bonus + f.rep / 400 + (f.path === 'mage' ? f.lvl / 400 : 0)))) {
    f.rep = clamp(f.rep + rnd(3, 7)); fx({ happy: 4 });
    const g = EM(rnd(200, 2000) * (1 + w)); fx({ money: g });
    if (r35Rank() > w) say(`PROMOTION : tu deviens ${lc1(r35T())}.`, 'big', 'Aventure');
    return [ok, 'g'];
  }
  f.rep = clamp(f.rep - 3); fx({ happy: -4, health: -rnd(0, 10) });
  return [ko, 'b'];
}
ev({ id: 'r35_mission', title: 'L\'aventure', keep: true, if: s => !!(s.p.fy && s.p.fy.path),
  init: () => { const k = r35F().path; return { k, i: rnd(0, R35_SC[k].length - 1) }; },
  t: (s, c) => R35_SC[c.k][c.i].t,
  c: [0, 1].map(j => [(s, c) => R35_SC[c.k][c.i].c[j][0], (s, c) => r35Res(R35_SC[c.k][c.i].c[j])]) });

/* ---------- Le menu ---------- */
ACTIVITIES.push({ id: 'r35_aventure', cat: 'fantasy', ic: 'shield', n: () => r35T() || 'Ta vie à Aldaron', d: () => r35Race(), w: 'free', ok: p => !!p.fy && p.age >= 6, why: () => 'Univers médiéval fantasy uniquement', menu: () => r35Menu() });
function r35Menu() {
  const p = S.p, f = p.fy, L = [], k = f.path;
  if (!k && p.age >= 16) L.push({ n: 'Choisir ta voie', d: 'Aventurier, mage, voleur, paysan ambitieux', run: () => { queue('r35_voie'); return ['', 'q']; } });
  if (k) L.push({ n: { aventurier: 'Partir en quête', mage: 'Accomplir une mission de mage', voleur: 'Accepter un travail de la Guilde', noble: 'Grimper dans la hiérarchie' }[k], d: r35T(), danger: 1, run: () => { if (lim('r35mis', 3)) return ['Assez d\'aventures pour cette année. Tes bottes sont trouées.', 'x']; queue('r35_mission'); return ['', 'q']; } });
  if (k === 'aventurier') {
    if (f.comp < 3) L.push({ n: 'Recruter un compagnon d\'aventure', d: 'À la taverne, évidemment', run: () => { if (lim('r35comp', 1)) return ['La taverne est vide. Tout le monde est déjà en quête.', 'x']; queue('r35_compagnon'); return ['', 'q']; } });
    if (f.rep >= 60 && !f.dragon) L.push({ n: 'Affronter le dragon de la Montagne Noire', d: 'La quête de toute une vie', danger: 1, run: () => { queue('r35_dragon'); return ['', 'q']; } });
  }
  if (k === 'mage') {
    L.push({ n: 'Étudier tes grimoires', d: `Puissance magique : ${f.lvl}/100`, run: () => { if (lim('r35etu', 2)) return ['Tes yeux brûlent. Tes grimoires aussi, un peu.', 'x']; f.lvl = clamp(f.lvl + rnd(3, 6) + (f.race === 'elfe' ? 1 : 0)); return [pick(['Une nuit entière dans ta tour, à la chandelle. Tu maîtrises un nouveau sortilège. Ton chat a désormais des ailes, par accident.', 'Tu déchiffres un grimoire en langue ancienne. Il parle surtout de recettes de soupe. Mais il y a un sort à la fin.']), 'g']; } });
    if (!f.pacte) L.push({ n: 'Conclure un pacte avec un démon', d: 'Une puissance immense, à un prix terrible', danger: 1, run: () => { queue('r35_pacte'); return ['', 'q']; } });
  }
  if (k === 'voleur' && r35Rank() >= 3 && !f.guilde) L.push({ n: 'Prendre la tête de la Guilde du Rat', d: 'Devenir le roi des voleurs', danger: 1, run: () => { queue('r35_guilde'); return ['', 'q']; } });
  if (k === 'noble' && r35Rank() >= 3 && !p.flags.r35roi) L.push({ n: 'Prendre la couronne', d: 'Le trône d\'Aldaron', danger: 1, run: () => { queue('r35_couronne'); return ['', 'q']; } });
  L.push({ n: 'Passer la soirée à la taverne', d: 'Bière, chansons et bagarres', run: () => { if (lim('r35tav', 2)) return ['Le tavernier t\'a coupé le robinet.', 'x']; queue('r35_taverne'); return ['', 'q']; } });
  if (k && p.age >= 18) L.push({ n: 'Changer de voie', d: 'Une nouvelle légende', run: () => { f.path = ''; f.rep = 0; return ['Tu tournes la page. Aldaron est vaste, et toutes les voies restent ouvertes.', 'n']; } });
  return L;
}

/* ---------- Événements ---------- */
ev({ id: 'r35_taverne', title: 'La taverne', keep: true, if: s => !!s.p.fy,
  init: () => ({ k: pick(['bagarre', 'barde', 'pari', 'mystere']) }),
  t: (s, c) => ({ bagarre: 'Un nain et un elfe se disputent sur la meilleure façon de cuire un sanglier. En dix secondes, toute la taverne se bat. Un tabouret vole vers toi.', barde: 'Un barde chante une chanson sur un héros ridicule qui a perdu son pantalon dans un marais. Tu reconnais l\'histoire. C\'est la tienne.', pari: 'Un orc te défie au bras de fer. Il paraît que personne ne l\'a jamais battu. La moitié de la taverne parie contre toi.', mystere: 'Un vieil homme encapuchonné te glisse une carte au trésor et disparaît. Le tavernier dit qu\'il fait ça tous les soirs, à quelqu\'un de différent.' })[c.k],
  c: [['Te lancer dedans', (s, c) => { const f = r35F(); if (chance(.5 + (f.race === 'orc' || f.race === 'nain' ? .15 : 0))) { fx({ happy: 8 }); if (c.k === 'pari' || c.k === 'mystere') fx({ money: EM(rnd(100, 800)) }); return [({ bagarre: 'Tu esquives le tabouret, tu en renvoies trois, et tu finis la soirée à chanter avec le nain et l\'elfe réconciliés.', barde: 'Tu montes sur la table et tu chantes la suite, en pire. La taverne est hilare. Le barde t\'engage pour sa tournée.', pari: 'Tu gagnes au bras de fer. L\'orc pleure de joie : enfin un adversaire à sa taille. Vous devenez amis. Tu ramasses les paris.', mystere: 'La carte mène à un vrai trésor, caché sous un moulin. Le vieil homme avait raison, pour une fois.' })[c.k], 'g']; } fx({ happy: -3, health: -rnd(2, 8) }); return [({ bagarre: 'Le tabouret t\'atteint en plein front. Tu te réveilles le lendemain sous une table, avec un elfe qui te tient la main.', barde: 'Tu montes sur la table pour te défendre. La table casse. La chanson gagne un nouveau couplet.', pari: 'L\'orc te plie le bras comme une brindille. Tu paies une tournée générale pour te faire pardonner.', mystere: 'La carte mène à un trou. Dans le trou, un autre vieil homme encapuchonné, qui te tend une autre carte.' })[c.k], 'b']; }],
    ['Rester discret', () => ['Tu restes dans ton coin avec ta bière. Tu regardes la soirée comme un spectacle. C\'est le meilleur spectacle d\'Aldaron.', 'n']]] });
ev({ id: 'r35_compagnon', title: 'Un compagnon', keep: true, if: s => !!s.p.fy,
  init: () => ({ k: pick(Object.keys(R35_RACES).filter(x => x !== r35F().race)), g: pick(['M', 'F']) }),
  t: (s, c) => ({ humain: 'Un ancien soldat humain, cynique et drôle, cherche du travail. Il dit qu\'il a « tout vu ». Il a peur des poules.', elfe: 'Une archère elfe, silencieuse et précise, te propose de t\'accompagner. Elle trouve les mortels « charmants, parfois ».', nain: 'Un forgeron nain, barbe tressée et hache à deux mains, veut « cogner des trucs ». Il est parfait.', orc: 'Une guerrière orque, plus grande que la porte, cherche un groupe qui ne la regarde pas de travers. Toi, tu la regardes avec admiration.', halfelin: 'Un halfelin cuisinier propose de vous suivre « pour les repas ». Ses tartes sont magiques. Littéralement.' })[c.k],
  c: [['L\'engager', (s, c) => { const f = r35F(); const n = { humain: 'Garrick', elfe: 'Sylwen', nain: 'Thorbek', orc: 'Ghazra', halfelin: 'Pippo' }[c.k]; const g = { humain: 'M', elfe: 'F', nain: 'M', orc: 'F', halfelin: 'M' }[c.k]; const r = addRel({ type: 'friend', gender: g, first: n, last: `(${R35_RACES[c.k][g === 'F' ? 1 : 0]})`, age: rnd(20, 120), rel: 60 }); r.race = c.k; f.comp++; f.rep = clamp(f.rep + 3); fx({ happy: 6 }); return [`${n} rejoint ta compagnie. Désormais, vous partez à l'aventure ensemble. Et vous vous disputez pour savoir qui porte les sacs.`, 'g']; }],
    ['Continuer en solitaire', () => ['Tu refuses poliment. Voyager en solitaire, c\'est plus simple. Plus triste aussi, le soir, au coin du feu.', 'n']]] });
ev({ id: 'r35_dragon', title: 'Le dragon', keep: true, if: s => !!s.p.fy,
  t: () => 'Au sommet de la Montagne Noire, sur une montagne d\'or, dort Vorthax le Rouge, le plus vieux dragon d\'Aldaron. Il ouvre un œil. Il t\'attendait.',
  c: [['Le combattre', () => r35Dragon(.3, 'Le combat dure toute une nuit. À l\'aube, Vorthax s\'effondre. Ton nom sera chanté pendant mille ans, et tu es riche à jamais.')],
    ['Lui parler', () => r35Dragon(.35, 'Vous parlez toute la nuit. Vorthax s\'ennuyait depuis trois siècles. Il accepte de laisser le royaume en paix, en échange de ta visite, une fois par an. Et il te donne un peu d\'or, pour la route.')],
    ['Lui voler une pièce d\'or et fuir', () => { const f = r35F(); f.dragon = 1; if (chance(.6 + (f.race === 'halfelin' ? .2 : 0))) { fx({ money: EM(5000), happy: 10 }); f.rep = clamp(f.rep + 10); return ['Tu prends une seule pièce et tu files. Vorthax se rendort en souriant. Les petits voleurs l\'amusent. Ta pièce vaut une fortune.', 'big']; } fx({ health: -30 }); return ['Vorthax se réveille. Tu cours comme jamais. Tu t\'en sors, mais ta cape, tes sourcils et ta fierté sont restés là-haut.', 'b']; }]] });
function r35Dragon(pp, ok) { const f = r35F(); f.dragon = 1; if (chance(pp + f.rep / 300 + f.comp * .05)) { f.rep = 100; fx({ money: EM(200000), happy: 25 }); S.p.flags.r35dragon = 1; return [ok, 'big']; } fx({ health: -40, happy: -10 }); if (S.p.st.health < 20 && chance(.5)) { die('dans les flammes de Vorthax le Rouge, au sommet de la Montagne Noire. Les bardes en font une chanson triste et magnifique.'); return ['…', 'x']; } return [G('Vorthax te souffle hors de la montagne. Tu dévales la pente en flammes jusqu\'à un lac providentiel. Tu es vivant. C\'est déjà une légende.', 'Vorthax te souffle hors de la montagne. Tu dévales la pente en flammes jusqu\'à un lac providentiel. Tu es vivante. C\'est déjà une légende.'), 'b']; }
ev({ id: 'r35_pacte', title: 'Le pacte', keep: true, if: s => !!s.p.fy,
  t: () => 'Dans un cercle de bougies noires, un démon aux yeux de braise apparaît. « Je t\'offre une puissance que nul mage n\'a jamais eue. En échange… je reviendrai réclamer quelque chose. Un jour. »',
  c: [['Signer', () => { const f = r35F(); f.pacte = 1; f.lvl = clamp(f.lvl + 30); f.rep = clamp(f.rep + 15); return ['Tu signes avec ton sang. Une puissance brûlante t\'envahit. Quelque part, une horloge commence à tourner.', 'big']; }],
    ['Le renvoyer en enfer', () => { const f = r35F(); if (chance(.5 + f.lvl / 200)) { f.rep = clamp(f.rep + 8); return ['Tu brises le cercle d\'un sort. Le démon hurle et disparaît. Les autres mages en parleront longtemps.', 'big']; } fx({ health: -20 }); return ['Le démon rit, te griffe la joue, et disparaît en promettant de revenir. Tu garderas la cicatrice.', 'b']; }]] });
ev({ id: 'r35_dette', title: 'Le démon revient', keep: true, if: s => !!(s.p.fy && s.p.fy.pacte === 1),
  t: () => 'Le démon est revenu, comme promis. Il est assis dans ton fauteuil, les pieds sur ta table. « L\'heure est venue de payer. Je veux… ton nom. Tout le monde t\'oubliera. »',
  c: [['Payer', () => { const f = r35F(); f.pacte = 2; f.rep = 5; S.p.fame = 0; fx({ happy: -20 }); return ['Tu paies. Le lendemain, plus personne ne te reconnaît. Ni tes amis, ni tes apprentis, ni ta mère. Tu as toute ta puissance, et personne pour la voir.', 'b']; }],
    ['Le combattre', () => { const f = r35F(); f.pacte = 2; if (chance(.25 + f.lvl / 250)) { f.rep = clamp(f.rep + 20); fx({ happy: 15 }); return ['Le combat ravage ta tour. À la fin, le démon gît dans un cercle de sel, vaincu. Tu as gardé ta puissance, et ton nom.', 'big']; } fx({ health: -40 }); if (S.p.st.health < 15) { die('en combattant un démon venu réclamer son dû. Ta tour brûle encore.'); return ['…', 'x']; } f.lvl = clamp(f.lvl - 30); return ['Le démon te reprend ta puissance de force. Tu survis, mais tu repars de zéro.', 'b']; }],
    ['Ruser avec le contrat', () => { const f = r35F(); f.pacte = 2; if (chance(.4)) return ['Tu relis le contrat. Il dit « ton nom ». Tu lui donnes ton deuxième prénom, que personne n\'utilise. Le démon fulmine, mais c\'est légal.', 'big']; f.rep = clamp(f.rep - 20); return ['Le démon avait prévu ta ruse. Il prend ton nom ET ta barbe.', 'b']; }]] });
ev({ id: 'r35_guilde', title: 'La Guilde du Rat', keep: true, if: s => !!s.p.fy,
  t: () => 'Le vieux chef de la Guilde du Rat est mourant. Trois prétendants veulent sa place. Tu es l\'un d\'eux.',
  c: [['Gagner les voleurs à ta cause', () => { const f = r35F(); f.guilde = 1; if (chance(.5)) { f.rep = 100; fx({ happy: 15 }); return [G('Les voleurs votent pour toi. Tu deviens le Roi des voleurs. Désormais, chaque bourse volée à Aldaron te rapporte une pièce.', 'Les voleurs votent pour toi. Tu deviens la Reine des voleurs. Désormais, chaque bourse volée à Aldaron te rapporte une pièce.'), 'big']; } return ['Un autre prétendant a mieux payé. Tu restes une lame de la Guilde. Il faudra attendre.', 'n']; }],
    ['Éliminer la concurrence par la ruse', () => { const f = r35F(); f.guilde = 1; if (chance(.4)) { f.rep = 100; return [G('Tu fais arrêter tes deux rivaux par la garde, avec de fausses preuves. Tu deviens le Roi des voleurs. Personne n\'ose te regarder dans les yeux.', 'Tu fais arrêter tes deux rivales par la garde, avec de fausses preuves. Tu deviens la Reine des voleurs. Personne n\'ose te regarder dans les yeux.'), 'big']; } return arrest(rnd(2, 5), 'Ta ruse se retourne contre toi : c\'est toi que la garde arrête.', null); }]] });
ev({ id: 'r35_couronne', title: 'La couronne', keep: true, if: s => !!s.p.fy,
  t: () => 'Le vieux roi d\'Aldaron est mort sans héritier. Les ducs se disputent le trône. Tu as des terres, des alliés et une armée. C\'est maintenant ou jamais.',
  c: [['Marcher sur la capitale', () => { const f = r35F(); S.p.flags.r35roi = 1; if (chance(.4 + f.rep / 400)) { f.rep = 100; fx({ happy: 25 }); return [G('Ton armée entre dans la capitale sous les acclamations. On pose la couronne sur ta tête. Le paysan qui parlait aux vaches est devenu roi d\'Aldaron.', 'Ton armée entre dans la capitale sous les acclamations. On pose la couronne sur ta tête. La paysanne qui parlait aux vaches est devenue reine d\'Aldaron.'), 'big']; } fx({ health: -20 }); f.rep = 40; return ['Ton armée est battue aux portes de la capitale. Tu t\'enfuis dans la forêt. Un autre duc devient roi. Il ne t\'oubliera pas.', 'b']; }],
    ['Te faire élire par le conseil des ducs', () => { const f = r35F(); S.p.flags.r35roi = 1; if (chance(.3 + f.rep / 300)) { f.rep = 100; fx({ happy: 20 }); return ['Trois jours de négociations, de promesses et de dîners. Le conseil te choisit. Tu montes sur le trône sans verser une goutte de sang.', 'big']; } f.rep = 50; return ['Le conseil choisit un autre duc. Tu restes duc, et tu prépares déjà la suite.', 'n']; }]] });
ev({ id: 'r35_racisme', title: 'Entre les races', keep: true, if: s => !!s.p.fy,
  t: () => ({ humain: 'Dans une ville naine, on te sert ta bière dans un dé à coudre et on t\'appelle « le grand dadais ».', elfe: 'Dans une taverne humaine, on se moque de tes oreilles pointues. Quelqu\'un accroche une chaussette au bout.', nain: 'À la cour des elfes, on te propose un tabouret « adapté à ta taille ». Tu as envie de le casser. Avec ta tête.', orc: 'Les gardes d\'une ville humaine te refusent l\'entrée : « Pas d\'orcs. » Tu n\'as rien fait. Tu n\'as jamais rien fait.', halfelin: 'Des humains te prennent pour un enfant et veulent te ramener à tes parents. Tu as quarante-deux ans.' })[r35F().race],
  c: [['Répondre avec humour', () => { fx({ happy: 3 }); return ['Ta réplique fait rire tout le monde, même ceux qui se moquaient. La glace est brisée. Pour cette fois.', 'g']; }],
    ['Leur tenir tête', () => { if (chance(.5)) { fx({ happy: 6 }); return ['Tu tiens tête, calmement. Quelqu\'un dans la foule prend ta défense. Puis un autre. Le monde change, un peu.', 'g']; } fx({ happy: -6 }); return ['Ça dégénère. Tu repars sous les insultes. Ça fait mal, et ce n\'est pas juste.', 'b']; }],
    ['Passer ton chemin', () => { fx({ happy: -4 }); return ['Tu passes ton chemin. Tu as l\'habitude. Tu ne devrais pas avoir à l\'avoir.', 'n']; }]] });
ev({ id: 'r35_horde', title: 'La Horde du Roi-Liche', keep: true, if: s => !!s.p.fy,
  t: () => 'La Horde du Roi-Liche, une armée de morts-vivants, déferle depuis le nord. Humains, elfes, nains, orcs et halfelins doivent s\'unir pour la première fois depuis mille ans. La bataille finale aura lieu dans la plaine de Cendrevaux.',
  c: [['Combattre en première ligne', () => r35Horde(0)], ['Unir les races avant la bataille', () => r35Horde(1)]] });
function r35Horde(alt) { const f = r35F(); S.p.flags.r35horde = 1; if (chance(Math.min(.8, .35 + f.rep / 250 + (alt ? .1 : 0)))) { f.rep = clamp(f.rep + 25); S.p.flags.r35sauveur = 1; fx({ happy: 20 }); return [alt ? 'Tu parles devant les cinq peuples réunis. Les nains acceptent de combattre aux côtés des elfes, les humains aux côtés des orcs. Unis, ils écrasent la Horde. Aldaron ne sera plus jamais pareil.' : 'Tu tiens la ligne pendant toute la nuit. À l\'aube, le Roi-Liche s\'effondre en poussière. Les cinq peuples t\'acclament ensemble, pour la première fois de l\'histoire.', 'big']; } if (S.p.st.health < 30 && chance(.5)) { die('dans la plaine de Cendrevaux, face à la Horde du Roi-Liche. Les cinq peuples ont gravé ton nom sur la même pierre.'); return ['…', 'x']; } fx({ health: -25 }); return ['La bataille est perdue, mais les survivants se replient dans les montagnes naines. La résistance s\'organise. Tu en fais partie.', 'b']; }

/* ---------- L'année ---------- */
crimeYear = (orig => () => { orig(); r35Year(); })(crimeYear);
function r35Year() {
  const p = S.p, f = p && p.fy; if (!f || S.dead || p.prison) return;
  if (f.pacte === 1 && chance(.15)) { queue('r35_dette'); return; }
  if (p.age >= 20 && !p.flags.r35horde && chance(.03)) { queue('r35_horde'); return; }
  if (chance(.2)) say(pickFresh(['Crieur public : un dragon a été aperçu au-dessus des Collines Rondes. Les halfelins ont caché leurs tartes.', 'Crieur public : le roi de Valcorne épouse une princesse elfe. Les nains boycottent le mariage.', 'Crieur public : une épidémie de verrues magiques touche la capitale. Les mages accusent les sorcières. Les sorcières accusent les mages.', 'Crieur public : les orcs des Terres Brûlées proposent un traité de paix. Ils l\'ont écrit avec du sang. Par tradition, disent-ils.'], 'n35'), 'n', 'Aventure');
  if (p.age >= 12 && chance(.2)) queue(pick(['r35_racisme', 'r35_taverne']));
  if (f.path && p.age >= 16) { const sal = EM(Math.round({ aventurier: 3000, mage: 5000, voleur: 4000, noble: 6000 }[f.path] * [1, 1.6, 3, 6, 15][r35Rank()])); fx({ money: sal }); p.earned = (p.earned || 0) + sal; }
}

/* ---------- Statut, ruban ---------- */
powerRole = (orig => () => { const r = orig(); if (r) return r; const p = S.p, f = p && p.fy; if (!f || p.job) return r; if (f.path && p.age >= 16) return r35T(); return r; })(powerRole);
status = (orig => () => { const r = orig(); const p = S.p; if (S.uni === 'fantasy' && p && p.fy && !S.dead && !p.prison) { const i = r.lastIndexOf(' · '); if (i > 0) return `${r.slice(0, i)} · ${r35Race()}`; } return r; })(status);
ribbon = (orig => function () { const p = S.p, f = p && p.fy; if (f) { if (p.flags.r35sauveur) return G('Sauveur d\'Aldaron', 'Sauveuse d\'Aldaron'); if (p.flags.r35dragon) return G('Tueur de dragon', 'Tueuse de dragon'); if (f.path && r35Rank() >= 4) return r35T(); } return orig.apply(this, arguments); })(ribbon);
