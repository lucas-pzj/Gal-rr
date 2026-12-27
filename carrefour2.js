/* ===== GALÈRE v6.30 — Le Carrefour en profondeur.
   Le Carrefour devient vivant : Raymond le contrôleur, la buvette où se croisent des gens de tous les mondes, le panneau des
   départs, les objets trouvés. Des mondes cachés (le Royaume des Chats, le Pays des Chaussettes perdues, le Monde où c'est
   toujours lundi…), des quêtes du Voyageur à travers plusieurs mondes, des reliques rares à combiner, et après le Néant,
   un nouveau méchant : Monsieur Gomme, inspecteur de l'Administration des Mondes, qui efface tout ce qui n'est pas conforme. ===== */

function r57M() { const M = r56Meta(); if (!M.hid) M.hid = []; if (!M.qd) M.qd = []; if (M.stamps == null) M.stamps = 0; return M; }

/* ---------- Les reliques rares ---------- */
Object.assign(R56_REL, {
  x_couronne: ['La couronne du Roi des Chats', 'Les chats te respectent. Les humains, un peu moins.', { happy: 3 }],
  x_chaussette: ['La Chaussette Légendaire', 'Celle qui n\'a jamais été perdue. Elle porte chance.', { money: 500 }],
  x_cafe: ['Une tasse de café éternel', 'Elle ne se vide jamais. Tu ne dors plus beaucoup.', { smarts: 3 }],
  x_miroir: ['Le miroir de ton double', 'Ton reflet te donne des conseils. Parfois bons.', { smarts: 2, happy: 1 }],
  x_tampon: ['Un tampon officiel de l\'Administration', 'Il rend tout document « conforme ». Même ta liste de courses.', { money: 300 }],
  x_graine: ['Une graine de Gérard', 'Elle pousse un peu chaque année. Il y a un monde dedans.', { happy: 3, health: 1 }],
  x_valise: ['La valise sans fond du Voyageur', 'Tu y trouves toujours quelque chose. Souvent de l\'argent. Parfois un pigeon.', { money: 700 }],
  x_medaille: ['La médaille du Coursier des Mondes', 'Décernée pour livraison sans ouverture. Rare.', { happy: 2 }],
  x_bparl: ['La boussole parlante', 'Une boussole qui indique ce que tu désires, et qui te le dit à voix haute. En plusieurs langues.', { smarts: 3, money: 400 }],
  x_cocktail: ['Le cocktail du Parrain', 'Potion de soin et whisky d\'avant. Ça soigne tout, sauf la gueule de bois.', { health: 4, happy: 2 }],
  x_bradio: ['La baguette radioactive', 'Une baguette qui brille dans le noir. Ses sorts sont plus forts, et un peu verts.', { smarts: 3, health: -1 }],
  x_tel: ['Le téléphone qui capte tous les mondes', 'Il a du réseau partout. Même chez les chats.', { happy: 4 }]
});
const R57_COMBO = [['pirate', 'space', 'x_bparl'], ['mafia', 'fantasy', 'x_cocktail'], ['magie', 'apo', 'x_bradio'], ['', 'x_chaussette', 'x_tel']];
r56BagMenu = (orig => function () {
  const L = orig.apply(this, arguments), R = S.p.relics || [];
  const ok = R57_COMBO.filter(c => R.includes(c[0]) && R.includes(c[1]) && !R.includes(c[2]));
  if (ok.length) L.unshift({ n: 'Combiner des reliques', d: `Combinaisons possibles : ${ok.length}`, menu: () => ok.map(c => ({ n: R56_REL[c[2]][0], d: `${R56_REL[c[0]][0]} + ${R56_REL[c[1]][0]}`, run: () => {
    const Rl = S.p.relics; S.p.relics = Rl.filter(k => k !== c[0] && k !== c[1]); S.p.relics.push(c[2]); fx({ happy: 6 });
    return [`Tu attaches ${lc1(R56_REL[c[0]][0])} à ${lc1(R56_REL[c[1]][0])} avec du scotch et beaucoup d'espoir. Ça fait des étincelles, de la fumée, et une odeur de cramé. Quand la fumée se dissipe, tu as ${lc1(R56_REL[c[2]][0])}.`, 'big'];
  } })) });
  return L;
})(r56BagMenu);
function r57Give(k) { const L = r56Rel(); if (L.includes(k)) return ''; L.push(k); return ` Tu repars avec ${lc1(R56_REL[k][0])}.`; }

/* ---------- Le Carrefour vivant ---------- */
const R57_PANNEAU = ['Le panneau des départs affiche : « Aldaron, voie 3 : retardé pour cause de dragon sur la voie. »', 'Le panneau des départs affiche : « Galaxie, voie 7 : supprimé. Le vaisseau a été vendu à un Kriss. »', 'Le panneau des départs affiche : « Caraïbes, voie 2 : à l\'heure. Le capitaine est ivre, mais à l\'heure. »', 'Le panneau des départs affiche : « Années 30, voie 5 : en attente. Le conducteur règle une affaire de famille. »', 'Le panneau des départs affiche : « Terres Gâchées, voie 9 : prévoir de l\'eau, un casque et une bonne raison d\'y aller. »', 'Le panneau des départs affiche : « Monde de Gérard : voie condamnée. » Quelqu\'un a dessiné un petit cœur à côté.'];
const R57_BUV = [
  'À la buvette, un pirate et un droïde se disputent pour savoir qui a le plus beau perroquet. Le droïde n\'a pas de perroquet. Il a perdu quand même.',
  'À la buvette, un mafieux en costume joue aux cartes avec une elfe. L\'elfe gagne toutes les parties. Le mafieux pense qu\'elle triche. Elle a 900 ans d\'entraînement.',
  'À la buvette, un mutant des Terres Gâchées goûte sa première pâtisserie. Il pleure. Tout le monde l\'applaudit.',
  'À la buvette, un super-héros à la retraite raconte ses exploits à un sorcier qui n\'écoute pas. Le sorcier a transformé sa bière en jus d\'orange. Il est furieux.',
  'À la buvette, un nain et un Gloub font un concours de boisson. Le nain perd. Le Gloub change de couleur à chaque verre. Il finit à carreaux.',
  'À la buvette, quelqu\'un vend des cartes postales de mondes qui n\'existent pas. Ou plus. Ou pas encore.'
];
const R57_HID = {
  chats: ['Le Royaume des Chats', 'Un monde où les chats règnent et les humains sont des animaux de compagnie. Plutôt bien traités, cela dit.'],
  chaussettes: ['Le Pays des Chaussettes perdues', 'Là où finissent toutes les chaussettes qui disparaissent dans les machines à laver. Toutes.'],
  lundi: ['Le Monde où c\'est toujours lundi', 'Un monde où c\'est lundi matin pour l\'éternité. Les habitants sont fatigués, mais polis.'],
  miroir: ['Le Monde Miroir', 'Un monde où tout est à l\'envers, y compris toi. Ton double y mène la vie inverse de la tienne.'],
  admin: ['L\'Administration des Mondes', 'Un immense bâtiment beige, plein de guichets, où l\'on gère les formulaires de tous les univers.'],
  gerard: ['Gérard', 'Le monde du Voyageur. Ou ce qu\'il en reste.']
};
function r57Discover(k) { const M = r57M(); if (M.hid.includes(k)) return ''; M.hid.push(k); r56Save(); return ` Une nouvelle porte apparaît au Carrefour : ${R57_HID[k][0]}.`; }
const r57NextHid = () => { const M = r57M(); const L = ['chats', 'chaussettes', 'lundi', 'miroir', 'admin'].filter(k => !M.hid.includes(k)); return L.length ? pick(L) : ''; };
r56HubMenu = (orig => function () {
  const L = orig.apply(this, arguments), M = r57M();
  L.push({ n: 'La buvette du Carrefour', d: 'Des gens de tous les mondes', run: () => {
    if (lim('r57buv', 2)) return ['Raymond a fermé la buvette. Il dit que tu as assez bu pour trois univers.', 'x'];
    fx({ money: -EM(15), happy: 5 });
    if (chance(.35)) { const k = r57NextHid(); if (k) return [`${pick(R57_BUV)} Avant de partir, un vieux voyageur te glisse un papier : un plan griffonné, avec une porte cachée.${r57Discover(k)}`, 'big']; }
    if (M.v2 === 1 && chance(.15)) { M.stamps++; r56Save(); return [`${pick(R57_BUV)} Un fonctionnaire en fuite de l'Administration te glisse un tampon officiel. « Pour votre réclamation. Je n'ai rien vu. » Tampons : ${M.stamps}/3.`, 'big']; }
    return [pick(R57_BUV), 'g'];
  } });
  L.push({ n: 'Parler à Raymond, le contrôleur', d: 'Mille ans de service', run: () => { if (lim('r57ray', 1)) return ['Raymond fait sa sieste. Il a un panneau « Sieste » qu\'il a fabriqué lui-même.', 'x']; queue('r57_raymond'); return ['', 'q']; } });
  L.push({ n: 'Regarder le panneau des départs', d: 'Retards, suppressions et mystères', run: () => [pickFresh(R57_PANNEAU, 'r57pan'), 'n'] });
  L.push({ n: 'Fouiller les objets trouvés', d: fmt(EM(800)), run: () => {
    if (lim('r57obj', 1)) return ['Raymond a déjà fermé le bureau des objets trouvés. Il a perdu la clé.', 'x'];
    if (S.p.money < EM(800)) return [`Raymond demande ${fmt(EM(800))} pour « frais de garde ». Tu ne les as pas.`, 'x'];
    fx({ money: -EM(800) });
    const all = Object.keys(R56_REL).filter(k => !k.startsWith('x_') && !r56Rel().includes(k));
    if (all.length && chance(.6)) { const k = pick(all); r56Rel().push(k); return [`Dans un carton marqué « Perdu entre deux mondes », tu trouves ${lc1(R56_REL[k][0])}. Raymond hausse les épaules : « Personne ne l'a réclamé depuis trois siècles. »`, 'g']; }
    return [pick(['Tu trouves un parapluie, une dent de dragon et une lettre d\'amour jamais envoyée. Rien d\'utile. Tu lis quand même la lettre.', 'Tu trouves une chaussette. Raymond te regarde gravement : « Elle vient du Pays des Chaussettes perdues. Remets-la où tu l\'as trouvée. »']), 'n'];
  } });
  for (const k of M.hid) L.push({ n: `La porte cachée : ${R57_HID[k][0]}`, d: R57_HID[k][1], danger: 1, run: () => { if (lim('r57hid', 1)) return ['Une seule porte cachée par an. Raymond dit que ça fatigue les gonds.', 'x']; queue('r57_h_' + k); return ['', 'q']; } });
  if (M.v2 === 1 && M.stamps >= 3) L.unshift({ n: 'Déposer une réclamation contre Monsieur Gomme', d: `${M.stamps} tampons officiels`, danger: 1, run: () => { queue('r57_gomme'); return ['', 'q']; } });
  return L;
})(r56HubMenu);
ev({ id: 'r57_raymond', title: 'Raymond, le contrôleur', if: s => !!s.p,
  init: () => ({ i: rnd(0, 3) }),
  t: (s, c) => ['Raymond poinçonne des tickets imaginaires pour passer le temps. « Tu sais combien de mondes j\'ai vus passer ? Moi non plus. J\'ai arrêté de compter au millième. »', 'Raymond te montre son escargot de compagnie, Gustave. « Il vient du Monde où c\'est toujours lundi. Il est un peu déprimé. »', 'Raymond rêve de prendre sa retraite. « Mais qui tiendra le guichet ? Le Néant ? » Il rit. Puis il réfléchit. Puis il ne rit plus.', 'Raymond a perdu ses lunettes. Elles sont sur sa tête. Tu ne dis rien pendant dix minutes, pour voir.'][c.i],
  c: [['Lui tenir compagnie', (s, c) => { fx({ happy: 5 }); if (chance(.3)) { const k = r57NextHid(); if (k) return [`Raymond te raconte des histoires de mondes oubliés. À la fin, il baisse la voix : « Il y a une porte que personne n'utilise. Je te la montre, mais tu ne dis rien. »${r57Discover(k)}`, 'big']; } return [pick(['Vous restez assis sur le banc du quai sans rien dire. C\'est agréable. Raymond dit que c\'est la meilleure conversation qu\'il a eue depuis un siècle.', 'Raymond t\'apprend à poinçonner un ticket en forme d\'étoile. C\'est sa seule fierté.']), 'g']; }],
    ['Lui offrir un café de la buvette', () => { fx({ money: -EM(5), happy: 3 }); return ['Raymond boit son café en fermant les yeux. « Le dernier qui m\'a offert un café, c\'était un roi. Il est mort depuis. Rien à voir avec le café. »', 'g']; }]] });

/* ---------- Les mondes cachés ---------- */
const r57Hid = (k, t, c) => ev({ id: 'r57_h_' + k, title: R57_HID[k][0], if: s => !!s.p, t, c });
r57Hid('chats', () => 'Tu passes la porte et tu rétrécis. Ou bien les chats grandissent. Un chat géant en robe de chambre te soulève par la peau du cou et t\'emmène au palais. Le Roi des Chats veut un nouvel animal de compagnie.',
  [['Jouer le parfait animal de compagnie', () => { fx({ happy: 10 }); return [`Tu ronronnes, tu fais des câlins, tu ramènes la balle. Le Roi des Chats est conquis. À ton départ, il te tend sa couronne de rechange avec un air ennuyé.${r57Give('x_couronne')}`, 'big']; }],
    ['Faire tomber un verre de la table', () => { fx({ happy: 6 }); return ['Tu pousses un verre du bout du doigt, en regardant le Roi dans les yeux. Silence total. Puis toute la cour applaudit. Tu es fait citoyen d\'honneur. On te raccompagne à la porte, mais avec respect.', 'g']; }]]);
r57Hid('chaussettes', () => 'Derrière la porte : des montagnes de chaussettes, à perte de vue. Des rayées, des trouées, des chaussettes de Noël. Elles vivent en tribus. La tribu des Dépareillées te regarde avec méfiance.',
  [['Rendre ses chaussettes à la tribu', () => { fx({ happy: 8 }); return [`Tu enlèves tes chaussettes et tu les offres à la tribu. Ovation. Le chef te remet en échange la Chaussette Légendaire, celle qui n'a jamais été perdue. Tu rentres pieds nus, mais riche en sagesse.${r57Give('x_chaussette')}`, 'big']; }],
    ['Chercher ta chaussette perdue de 2009', () => { if (chance(.5)) { fx({ happy: 12 }); return ['Après trois heures de fouille, tu la retrouves : ta chaussette préférée, perdue il y a des années. Elle a vieilli. Toi aussi. Vous rentrez ensemble.', 'big']; } return ['Tu trouves quarante chaussettes qui lui ressemblent, mais pas la tienne. Une vieille chaussette te dit qu\'elle est partie « refaire sa vie ». Tu respectes son choix.', 'n']; }]]);
r57Hid('lundi', () => 'C\'est lundi. Il est 7 h 42. Tout le monde a l\'air fatigué. Un habitant te tend un café et te dit « courage ». Il te le dit depuis quatre siècles, à tout le monde.',
  [['Organiser un vendredi', () => { if (chance(.5)) { fx({ happy: 12 }); return [`Tu sors une radio, tu mets de la musique et tu annonces : « C'est vendredi ! » Une seconde de silence. Puis tout le monde danse. Pour la première fois depuis des siècles, c'est vendredi. En remerciement, on t'offre une tasse de café éternel.${r57Give('x_cafe')}`, 'big']; } fx({ happy: -4 }); return ['Personne ne te croit. Un fonctionnaire te répond : « Les vendredis, c\'est une légende pour faire rêver les enfants. » Tu rentres déprimé·e. C\'est lundi en toi, maintenant.', 'b']; }],
    ['Boire le café et repartir', () => { fx({ smarts: 3 }); return ['Le café est le meilleur que tu aies jamais bu. Tu repars avec une énergie folle et l\'envie bizarre de remplir des tableaux.', 'g']; }]]);
r57Hid('miroir', () => 'Dans le Monde Miroir, tout est inversé. Tu croises ton double, qui mène exactement la vie inverse de la tienne. Il te regarde avec le même air surpris, mais de l\'autre côté.',
  [['Échanger des conseils avec ton double', () => { fx({ smarts: 4, happy: 6 }); return [`Ton double te donne tous les conseils qu'il aurait aimé recevoir. Tu lui donnes les tiens. Vous vous serrez la main gauche. En partant, il te glisse un petit miroir.${r57Give('x_miroir')}`, 'big']; }],
    ['Lui proposer d\'échanger de vie pour un an', () => { if (chance(.4)) { fx({ happy: 10, money: EM(rnd(2000, 6000)) }); return ['Vous échangez. Ton double gère ta vie mieux que toi, et toi la sienne. Au bout d\'un an, vous rentrez chacun chez vous, plus riches et un peu vexés.', 'big']; } fx({ happy: -8, money: -Math.min(S.p.money, EM(3000)) }); return ['Ton double a vidé ton compte en banque pendant ton absence et s\'est teint les cheveux en vert. Il s\'excuse dans un mot écrit à l\'envers.', 'b']; }]]);
r57Hid('admin', () => 'L\'Administration des Mondes : un couloir infini de guichets beiges. Au-dessus de chaque guichet, un panneau : « Formulaires des naissances », « Réclamations des dragons », « Changements de réalité ». Une file d\'attente de trois siècles.',
  [['Faire la queue', () => { const M = r57M(); fx({ happy: -4 }); if (M.v2 === 1) { M.stamps++; r56Save(); } return [`Tu fais la queue pendant ce qui semble être des années. Au guichet, une fonctionnaire te tamponne la main sans lever les yeux. « Suivant. »${r57Give('x_tampon')}${M.v2 === 1 ? ` Tampons pour ta réclamation : ${M.stamps}/3.` : ''}`, 'big']; }],
    ['Te faufiler par la porte du personnel', () => { if (chance(.5)) { fx({ smarts: 5, happy: 6 }); return ['Tu te retrouves dans les archives de tous les mondes. Tu lis ton propre dossier. Il fait trois mille pages. Il y a une coquille dans ton prénom depuis ta naissance.', 'big']; } fx({ happy: -6 }); return ['Un vigile en costume beige t\'attrape et te fait remplir un formulaire d\'intrusion en sept exemplaires. Tu rentres trois jours plus tard, avec une crampe à la main.', 'b']; }]]);
r57Hid('gerard', () => r57M().fin ? 'Le monde de Gérard repousse. Là où il n\'y avait que du vide, il y a maintenant une petite colline, un arbre, et un panneau en bois qui dit « Bienvenue à Gérard (en travaux) ». Le Voyageur est là, en train de planter des fleurs.' : 'Derrière la porte, il n\'y a presque rien : du vide, un panneau « Gérard » à moitié effacé, et le Voyageur assis par terre, qui regarde le néant en silence.',
  [['Aider le Voyageur', () => { fx({ happy: 10 }); return [r57M().fin ? `Tu plantes des fleurs avec lui toute la journée. Le soir, il te tend une graine. « Pour que Gérard pousse aussi un peu chez toi. »${r57Give('x_graine')}` : 'Tu t\'assois à côté de lui, sans rien dire. Au bout d\'un moment, il pose sa tête sur ton épaule. Vous restez là longtemps.', 'big']; }],
    ['Lui laisser un peu d\'intimité', () => ['Tu refermes doucement la porte. Certaines choses ne regardent que lui.', 'n']]]);

/* ---------- Les quêtes du Voyageur ---------- */
const R57_DESTS = () => Object.keys(R56_DEST);
const r57OtherW = () => pick(R57_DESTS().filter(k => k !== S.uni));
ev({ id: 'r57_quete', title: 'Une mission du Voyageur', if: s => !!s.p && !r57M().q,
  init: () => { const M = r57M(); const L = ['valise', 'colis', 'gerard'].filter(k => !M.qd.includes(k)); return { k: L.length ? pick(L) : 'colis' }; },
  t: (s, c) => ({ valise: 'Le Voyageur débarque, essoufflé et sans valise. « On me l\'a volée ! Ma valise ! Avec tous mes autocollants ! » Il a l\'air sur le point de pleurer. Il a une piste, quelque part dans un autre monde.', colis: 'Le Voyageur te tend un colis emballé dans du papier kraft. Il fait tic-tac. « Il faut le livrer dans un autre monde. Surtout, ne l\'ouvre pas. Ne le secoue pas. Ne lui parle pas. »', gerard: 'Le Voyageur a l\'air grave. « Quand le Néant a mangé Gérard, des morceaux sont tombés dans d\'autres mondes. Des fragments. Si on en retrouve trois, peut-être… » Il n\'ose pas finir sa phrase.' })[c.k],
  c: [['Accepter la mission', (s, c) => { const M = r57M(); M.q = { k: c.k, step: 0, w: c.k === 'gerard' ? '' : r57OtherW(), got: [] }; r56Save(); return [c.k === 'gerard' ? 'Tu promets de chercher les fragments. Ils peuvent être dans n\'importe quel monde. Ouvre l\'œil.' : `Tu acceptes. La piste mène ${r56In(M.q.w)}. Il va falloir y aller, par le Carrefour.`, 'big']; }],
    ['Refuser poliment', () => ['« Pas de souci. » Il a l\'air très déçu. Il te le fera sentir pendant des années, avec des cartes postales tristes.', 'n']]] });
ev({ id: 'r57_qstep', title: 'Mission du Voyageur', if: s => !!s.p && !!r57M().q,
  t: () => { const q = r57M().q;
    if (q.k === 'valise') return q.step === 0 ? `${cap1(r56In(S.uni))}, tu retrouves la piste de la valise du Voyageur : un vendeur ambulant jure l'avoir échangée contre un sandwich. L'acheteur est parti ${r56In(q.w2 || (q.w2 = r57OtherW()))}.` : 'Tu retrouves enfin la valise du Voyageur, posée au milieu d\'un marché, entourée de gens qui n\'osent pas l\'ouvrir. Elle fait des bruits. Plusieurs bruits.';
    if (q.k === 'colis') return `Tu arrives à l'adresse ${r56In(S.uni)} : une petite maison avec une boîte aux lettres en forme de horloge. Le colis fait tic-tac de plus en plus vite.`;
    return `${cap1(r56In(S.uni))}, au fond d'un tiroir, d'une grotte ou d'une poche, tu trouves un petit éclat de lumière qui chante une chanson triste. Un fragment de Gérard.`; },
  c: [[() => { const q = r57M().q; return q.k === 'valise' ? (q.step === 0 ? 'Suivre la piste' : 'Rendre la valise sans l\'ouvrir') : q.k === 'colis' ? 'Livrer le colis' : 'Ramasser le fragment'; }, () => r57Step(1)],
    [() => { const q = r57M().q; return q.k === 'valise' ? (q.step === 0 ? 'Abandonner' : 'Jeter un œil dedans') : q.k === 'colis' ? 'Ouvrir le colis' : 'Le laisser où il est'; }, () => r57Step(0)]] });
function r57Step(good) {
  const M = r57M(), q = M.q, p = S.p;
  const done = reward => { M.qd.push(q.k); M.q = null; if (M.v2 === 1) M.stamps++; r56Save(); p.flags.r57q = (p.flags.r57q || 0) + 1; return reward; };
  if (q.k === 'valise') {
    if (q.step === 0) { if (!good) { M.q = null; r56Save(); return ['Tu abandonnes la piste. Le Voyageur t\'envoie une carte postale triste, avec un dessin de valise.', 'n']; } q.step = 1; q.w = q.w2; r56Save(); return [`Direction ${r56In(q.w).replace(/^(dans|en|sur) /, '')}. La valise y est, quelque part.`, 'g']; }
    if (good) return done([`Tu rapportes la valise au Voyageur, sans l'ouvrir. Il la serre dans ses bras comme un vieux chien. Puis il fouille dedans et te tend une autre valise, plus petite. « Elle n'a pas de fond. Fais-en bon usage. »${r57Give('x_valise')}${M.v2 === 1 ? ` (Et un tampon pour ta réclamation : ${M.stamps}/3.)` : ''}`, 'big']);
    fx({ health: -rnd(5, 15) }); return done(['Tu ouvres la valise. Il en sort : un pigeon, trois parapluies, un petit nuage et un monsieur en pyjama qui te demande l\'heure. Le Voyageur récupère sa valise en soupirant. « Je t\'avais dit de ne pas l\'ouvrir. » Il ne t\'avait rien dit.', 'b']);
  }
  if (q.k === 'colis') {
    if (good) { fx({ happy: 8, money: EM(rnd(1000, 3000)) }); return done([`Une vieille dame ouvre, prend le colis et sourit : « Ah, mon réveil ! » C'était un réveil. Juste un réveil. Elle te donne un pourboire et une médaille en chocolat. Puis une vraie médaille.${r57Give('x_medaille')}${M.v2 === 1 ? ` (Et un tampon pour ta réclamation : ${M.stamps}/3.)` : ''}`, 'big']); }
    fx({ health: -rnd(10, 20), happy: -5 }); M.q = null; r56Save(); return ['Tu ouvres le colis. C\'était un réveil. Il sonne. Très fort. Pendant trois jours. Rien ne l\'arrête. La vieille dame à qui il était destiné refuse de le prendre : « Il est ouvert, maintenant. »', 'b'];
  }
  if (!good) return ['Tu laisses le fragment chanter tout seul. La chanson te reste dans la tête pendant des semaines.', 'n'];
  q.got.push(S.uni || ''); r56Save();
  if (q.got.length >= 3) { const t = r57Discover('gerard'); return done([`Le troisième fragment se met à briller avec les deux autres. Ils chantent ensemble, et la chanson devient une porte.${t} Le Voyageur, quand tu lui montres, ne dit rien. Il pleure, simplement.${M.v2 === 1 ? ` (Et un tampon pour ta réclamation : ${M.stamps}/3.)` : ''}`, 'big']); }
  return [`Tu ranges le fragment dans ta poche. Il est tiède. Fragments trouvés : ${q.got.length}/3. Les autres sont dans d'autres mondes.`, 'g'];
}
function r57QuestYear() {
  const M = r57M(), q = M.q, u = S.uni || '';
  if (!q) { if (M.voy >= 2 && r56HubOk(S.p) && chance(.06)) { queue('r57_quete'); return true; } return false; }
  if (q.k === 'gerard') { if (u && !q.got.includes(u) && chance(.25)) { queue('r57_qstep'); return true; } return false; }
  if (q.w === u && chance(.5)) { queue('r57_qstep'); return true; }
  return false;
}

/* ---------- Monsieur Gomme ---------- */
const R57_GNEWS = ['Ce matin, la boulangerie du coin a disparu. À sa place : un formulaire beige, tamponné « CLASSÉ SANS SUITE ».', 'Un arbre du parc s\'est effacé pendant la nuit. Il reste une odeur de gomme et une petite étiquette « Non conforme ».', 'Les couleurs du coucher de soleil ont été « simplifiées ». Le ciel est beige, maintenant. Les gens pleurent un peu.', 'Un chanteur a perdu sa voix. Littéralement. Elle a été « archivée pour usage abusif ».', 'Un bâtiment entier a été remplacé par une pancarte : « Ce bâtiment a été jugé inutile. Merci de votre compréhension. »'];
ev({ id: 'r57_gomme_intro', title: 'Monsieur Gomme', if: s => !!s.p,
  t: () => 'Le Voyageur débarque en courant, son chapeau à moitié effacé. « Le Néant est parti, mais l\'Administration des Mondes a envoyé un inspecteur. Monsieur Gomme. Il trouve que les mondes sont trop bordéliques, trop bruyants, trop… vivants. Alors il les efface, un morceau à la fois. Pour le faire arrêter, il faut une réclamation officielle, avec trois tampons. »',
  c: [['Trouver trois tampons', () => { r57M().v2 = 1; r56Save(); return ['Tu promets. Les tampons se trouvent à l\'Administration des Mondes, dans les quêtes du Voyageur, ou auprès des fonctionnaires en fuite qui traînent à la buvette du Carrefour.', 'big']; }],
    ['Demander si on peut juste le frapper', () => { r57M().v2 = 1; r56Save(); return ['« On peut essayer, dit le Voyageur. Mais il a une gomme géante, et il efface tout ce qui le frappe. » Va pour les tampons. (Il en faut trois.)', 'n']; }]] });
ev({ id: 'r57_effacement', title: 'L\'effacement', if: s => !!s.p && r57M().v2 === 1,
  t: () => 'Un petit homme en costume beige, avec un chapeau beige et une gomme grosse comme une valise, est en train d\'effacer ta rue, maison par maison. Il consulte une liste. Ton nom est dessus.',
  c: [['Lui demander son formulaire', () => { if (chance(.5 + S.p.st.smarts / 400)) { fx({ happy: 6 }); return ['Tu lui demandes l\'autorisation d\'effacement en trois exemplaires. Il fouille sa serviette, rougit, et repart chercher le bon formulaire. Ta rue est sauvée pour cette année.', 'g']; } fx({ happy: -8 }); return ['Il sort le formulaire, en trois exemplaires, tamponnés. Il efface ta boîte aux lettres, ton paillasson et ta plante verte. Puis il passe à la maison suivante.', 'b']; }],
    ['Lui faire une grimace', () => { if (chance(.4)) { fx({ happy: 8 }); return ['Tu lui fais la pire grimace de ta vie. Il cligne des yeux, deux fois. Il n\'a jamais vu ça. Il note « grimace » dans son carnet et s\'en va, troublé.', 'g']; } fx({ health: -6 }); return ['Il efface ta grimace. Pendant une semaine, ton visage reste parfaitement neutre. Même au cinéma.', 'b']; }],
    ['Lui jeter une relique', () => { const L = S.p.relics || []; if (!L.length) return ['Tu n\'as rien à jeter. Tu lui jettes ta chaussure. Il l\'efface.', 'b']; const k = pick(L); S.p.relics = L.filter(x => x !== k); fx({ happy: 4 }); return [`Tu lui lances ${lc1(R56_REL[k][0])}. Il l'efface, mais sa gomme fume et il doit rentrer à l'Administration pour la changer. Tu as perdu une relique, mais gagné du temps.`, 'n']; }, () => !!(S.p.relics && S.p.relics.length)]] });
ev({ id: 'r57_gomme', title: 'La réclamation', if: s => !!s.p && !r57M().fin2,
  t: () => 'Au guichet des réclamations de l\'Administration, tu poses ta réclamation et tes trois tampons. Le guichetier appelle Monsieur Gomme. Il arrive, sa gomme sous le bras, et te regarde comme une tache sur une nappe. « Vous contestez mes effacements ? Très bien. Défendez-vous. »',
  c: [['Le noyer sous la paperasse', () => r57GFin(.35 + S.p.st.smarts / 250, 'papier')],
    ['Le faire rire', () => r57GFin(.4 + S.p.st.happy / 400, 'rire')],
    ['Appeler ton vieux pote le Néant', () => r57GFin(.7, 'neant'), () => !!r56Meta().fin],
    ['Lui voler sa gomme', () => r57GFin(.3 + ((S.p.relics || []).length) * .05, 'gomme')]] });
function r57GFin(chn, how) {
  const M = r57M(), p = S.p;
  if (chance(chn)) {
    M.fin2 = 1; M.v2 = 2; r56Save(); p.flags.r57fin = 1; fx({ happy: 30, money: EM(15000) }); p.fame = clamp((p.fame || 0) + 20);
    return [{ papier: 'Tu sors des formulaires. Des centaines. Demande de dérogation, recours gracieux, annexe 4-B, certificat de non-effacement. Monsieur Gomme pâlit, puis blêmit, puis devient beige. Au bout de six heures, il signe tout et démissionne. L\'Administration te nomme « Usager de l\'Année ».', rire: 'Tu lui racontes la meilleure blague de tous les mondes réunis. Monsieur Gomme se retient, se retient… puis éclate de rire, pour la première fois de sa vie. Un rire énorme, qui fait trembler les guichets. Il pose sa gomme. « Bon. Je crois que je n\'aime pas mon métier. » Il ouvre un club de comédie.', neant: 'Tu siffles. Le Néant, qui traîne au Carrefour depuis que tu l\'as vaincu, arrive avec une lampe torche. Il regarde Monsieur Gomme. Monsieur Gomme le regarde. Puis le Néant ouvre la bouche, et la gomme disparaît dedans. Plus de gomme. Monsieur Gomme repart en pleurant. Le Néant fait un clin d\'œil. Tu ne savais pas qu\'il avait des yeux.', gomme: 'Tu lui arraches sa gomme des mains et tu effaces son chapeau, sa cravate et son tampon. Sans tout ça, il n\'est plus qu\'un petit monsieur tout timide. Il s\'excuse et part vivre au Monde où c\'est toujours lundi. Il s\'y plaît beaucoup.' }[how], 'big'];
  }
  fx({ health: -rnd(10, 25), happy: -10 });
  return [{ papier: 'Monsieur Gomme répond à chacun de tes formulaires par un formulaire plus gros. Tu repars avec une pile de papier plus haute que toi et un refus motivé.', rire: 'Monsieur Gomme ne rit pas. Il note ta blague, la classe « non conforme », et efface ton sens de l\'humour pour un mois.', neant: 'Le Néant arrive, voit la gomme, et s\'enfuit en hurlant. Il a peur des gommes, apparemment. Personne ne le savait.', gomme: 'Tu essaies de lui prendre sa gomme. Il t\'efface un sourcil. Tu repars, un sourcil en moins et la honte en plus.' }[how] + ' Il faudra recommencer, avec de nouveaux tampons.', 'b'];
}
/* les tampons perdus après un échec */
const r57GRetry = () => { const M = r57M(); if (M.v2 === 1 && !M.fin2) M.stamps = Math.min(M.stamps, 1); };
EV.r57_gomme.c.forEach(c => { const f = c[1]; c[1] = (s, x) => { const r = f(s, x); if (r && r[1] === 'b') { r57GRetry(); r56Save(); } return r; }; });

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead) return;
  const M = r57M();
  if (M.v2 === 1 && p.age >= 6 && chance(.25)) say(pickFresh(R57_GNEWS, 'r57g'), 'n', 'Monsieur Gomme');
  if (S.queue.length || p.prison || p.age < 14) return;
  if (M.fin && !M.v2 && chance(.08)) { queue('r57_gomme_intro'); return; }
  if (M.v2 === 1 && chance(.1)) { queue('r57_effacement'); return; }
  r57QuestYear();
})(crimeYear);
ribbon = (orig => function () { const f = S.p && S.p.flags; if (f && f.r57fin) return G('Celui qui a gommé la Gomme', 'Celle qui a gommé la Gomme'); return orig.apply(this, arguments); })(ribbon);

/* ---------- Trophées ---------- */
[
  ['Entre les mondes', 'm57_hid3', 'Explorateur des portes cachées', 'Découvrir 3 mondes cachés', p => r57M().hid.length >= 3],
  ['Entre les mondes', 'm57_q2', 'Coursier des mondes', 'Réussir 2 missions du Voyageur', p => r57M().qd.length >= 2],
  ['Entre les mondes', 'm57_combo', 'Bricoleur interdimensionnel', 'Combiner deux reliques', p => (p.relics || []).some(k => ['x_bparl', 'x_cocktail', 'x_bradio', 'x_tel'].includes(k))],
  ['Entre les mondes', 'm57_gomme', 'Réclamation acceptée', 'Venir à bout de Monsieur Gomme', p => !!r57M().fin2],
  ['Entre les mondes', 'm57_chats', 'Animal de compagnie royal', 'Recevoir la couronne du Roi des Chats', p => (p.relics || []).includes('x_couronne')]
].forEach(([cat, id, n, d, ok]) => CHALLENGES.push({ cat, id, n, d, ok }));
