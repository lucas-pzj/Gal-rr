/* ===== GALÈRE v6.10 — l'École de magie devient un monde à part entière.
   Les vraies dates, vues côté sorciers : une histoire magique datée qui se mêle à la nôtre, et L'Écho du Chaudron chaque année.
   Le secret est total : les Sans-Don ne savent rien. La monnaie des sorciers (les griffons d'or) et la Banque des Korrigans.
   Des métiers de sorciers dans l'onglet Taf, le Conseil des Arcanes et sa politique. Et tu peux naître sans don. ===== */
const r40U = () => !!(S && S.uni === 'magie');
const r40Mage = () => r40U() && !!S.p.mage && S.p.mage.an > 7;
const r40MageD = () => r40Mage() && !!S.p.mage.diplo;
const r40World = () => r40Mage() || (r40U() && S.p.flags.r40sd === 'mage' && S.p.age >= 17);
const r40Per = (y = yearNow()) => y < 1900 ? 0 : y < 2000 ? 1 : 2;

/* ---------- La monnaie des sorciers ---------- */
CUR_NAME.griffons = 'Griffons d\'or';
let R40_CTX = 0; /* > 0 pendant un événement, un menu ou une carrière du monde magique */
curAt = (orig => function (y, cc) { const r = orig.apply(this, arguments); if (UNI_VIEW === null && R40_CTX > 0 && r40U() && S.p && S.p.flags.r40sd !== 'sd' && (cc == null || cc === S.p.country)) return Object.assign({}, r, { u: 'griffons', sym: '' }); return r; })(curAt);

/* ---------- Naître sans don ---------- */
newLife = (orig => (o = {}) => { const r = orig(o); if (S.uni === 'magie') { S.p.flags.r40nomag = chance(.2) ? 1 : 0; if (!o.parents) say('Chez les sorciers, on ne compte pas en euros mais en griffons d\'or. Les Sans-Don, eux, ne savent rien de tout ça. Et ils ne doivent jamais savoir.', 'n', 'Magie'); } return r; })(newLife);
ev({ id: 'r40_pasdelettre', title: 'Pas de lettre', keep: true, if: r40U,
  t: () => G('Le matin de tes onze ans, tu attends le corbeau à la fenêtre. Il ne vient pas. Ni ce jour-là, ni les suivants. Ta mère finit par te serrer dans ses bras : tu es né sans don, dans une famille de sorciers.', 'Le matin de tes onze ans, tu attends le corbeau à la fenêtre. Il ne vient pas. Ni ce jour-là, ni les suivants. Ta mère finit par te serrer dans ses bras : tu es née sans don, dans une famille de sorciers.'),
  c: [['Rester dans le monde des sorciers quand même', () => { S.p.flags.r40sd = 'mage'; fx({ happy: -6 }); return ['Tu restes. Tu ne feras jamais léviter une cuillère, mais tu connais ce monde par cœur. Et il y a des métiers de sorciers qui n\'ont pas besoin de baguette.', 'n']; }],
    ['Vivre chez les Sans-Don et garder le secret', () => { S.p.flags.r40sd = 'sd'; fx({ happy: -3 }); return ['Tu vas au collège avec les Sans-Don. Tu gardes le secret de ta famille. Le dimanche, chez tes parents, la vaisselle se lave toute seule, et tu fais semblant de trouver ça normal.', 'n']; }],
    ['En vouloir à la terre entière', () => { fx({ happy: -15 }); S.p.flags.r40sd = 'mage'; return ['Tu claques des portes pendant un an. À la main, évidemment. Tes cousins sorciers, eux, les claquent à distance.', 'b']; }]] });
ev({ id: 'r40_tardif', title: 'L\'étincelle', keep: true, if: r40U,
  t: () => 'Un soir, en colère, tu claques des doigts. Toutes les bougies de la maison s\'allument d\'un coup. Ta mère lâche son assiette. Le don s\'est réveillé, en retard, mais il est là.',
  c: [['Partir enfin pour l\'Académie', () => { const p = S.p; p.flags.r40nomag = 0; p.flags.r31refus = 0; p.flags.r40sd = ''; queue('r31_lettre'); return ['Le lendemain matin, un corbeau très essoufflé frappe à ta fenêtre. Il s\'excuse pour le retard.', 'big']; }]] });

/* ---------- L'histoire, vue côté sorciers ---------- */
const R40_HIST = [
  [1707, 'Fondation du Bureau des Arcanes à Paris, dans les caves d\'une boulangerie. Le pain y est étrangement bon.'],
  [1715, 'Mort de Louis XIV. Les sorciers de la cour, qui le maintenaient en forme depuis des années, partent enfin à la retraite.'],
  [1750, 'Le Conseil des Arcanes vote la Loi du Voile : il est interdit de révéler la magie aux Sans-Don, sous peine de prison.'],
  [1789, 'Pendant la Révolution, les sorciers de Versailles fuient déguisés en pots de fleurs. La plupart s\'en sortent. Les vrais pots de fleurs, moins.'],
  [1804, 'Napoléon cherche un sorcier pour l\'aider à conquérir l\'Europe. Le Conseil des Arcanes refuse. Il se débrouillera tout seul, puis plus du tout.'],
  [1832, 'Épidémie de choléra à Paris : les potionnistes soignent en secret des milliers de Sans-Don, en faisant passer leurs potions pour du bouillon.'],
  [1889, 'Le Bureau des Arcanes glisse un sort de protection dans les poutres de la tour Eiffel. C\'est pour ça qu\'elle tient debout.'],
  [1914, 'Grande Guerre : des sorciers servent comme brancardiers. On raconte qu\'ils ramenaient les blessés plus vite que l\'éclair.'],
  [1940, 'Occupation : le Bureau des Arcanes entre dans la clandestinité. Des sorciers rejoignent la Résistance et effacent la mémoire des patrouilles.'],
  [1944, 'Libération de Paris : un sorcier fait sonner toutes les cloches de la ville en même temps. Personne ne sait comment.'],
  [1968, 'Mai 68 : les élèves de Brocéliande manifestent pour le droit de faire de la magie pendant les vacances. Ils obtiennent le droit au thé.'],
  [1969, 'Les Sans-Don marchent sur la Lune. Une vieille sorcière qui y fait pousser des champignons depuis 1953 trouve ça très envahissant.'],
  [1998, 'Coupe du monde : un sorcier jure qu\'il n\'a rien ensorcelé du tout. Le Conseil des Arcanes ouvre quand même une enquête.'],
  [2000, 'Le bug de l\'an 2000 n\'arrive pas. Les sorciers, qui n\'ont pas d\'ordinateurs, ne comprennent pas de quoi tout le monde parlait.'],
  [2007, 'Les téléphones avec caméra se répandent. Le Bureau des Arcanes recrute cent Effaceurs de mémoire en urgence.'],
  [2020, 'Confinement : les cours de Brocéliande se font à distance, par miroir enchanté. Les élèves coupent le son de leur reflet.'],
  [2035, 'Le Conseil des Arcanes débat d\'une révélation de la magie au monde. Le vote est reporté. Comme chaque année depuis 1750.']
];
const R40_NEWS = [
  ['L\'Écho du Chaudron : un dragon s\'est échappé d\'une réserve des Pyrénées. Les Sans-Don parlent d\'un gros orage.', 'L\'Écho du Chaudron : un sorcier de Rouen est condamné pour avoir vendu des potions frelatées. Ses clients ont des oreilles d\'âne.', 'L\'Écho du Chaudron : les korrigans augmentent leurs taux. Ils appellent ça « la tradition ».'],
  ['L\'Écho du Chaudron : la Volée bat des records d\'audience. Le Bureau des Arcanes envisage une retransmission par miroir.', 'L\'Écho du Chaudron : un Effaceur de mémoire s\'est trompé de sort. Toute une ville croit qu\'on est mardi.', 'L\'Écho du Chaudron : un balai de course atteint les trois cents kilomètres à l\'heure. Son pilote ne sent plus ses fesses.'],
  ['L\'Écho du Chaudron : une vidéo floue de balai volant fait le buzz chez les Sans-Don. Le Bureau des Arcanes parle d\'un drone.', 'L\'Écho du Chaudron : un sorcier influenceur est suspendu pour avoir fait léviter son chat en direct.', 'L\'Écho du Chaudron : grève des korrigans à la banque. Plus personne ne peut retirer son or.']
];

/* ---------- La Loi du Voile ---------- */
ev({ id: 'r40_voile', title: 'La Loi du Voile', keep: true, if: s => !!s.p.mage,
  t: () => 'Un journaliste sans-don enquête sur « les phénomènes étranges » de ton quartier. Il frappe à ta porte avec une caméra et beaucoup trop de questions.',
  c: [['Lui effacer la mémoire', () => { const m = r31M(); if (m.sorts.includes('oubli') || chance(.2)) { m.vrep = clamp(m.vrep + 2); return ['Un petit sort, et le journaliste repart en se demandant pourquoi il a sonné chez toi. Il écrira un article sur les pigeons.', 'g']; } r31Secret(); return ['Tu rates ton sort. Le journaliste oublie son propre prénom, mais pas toi. Le Bureau des Arcanes doit envoyer deux Effaceurs, et ils te facturent le déplacement.', 'b']; }],
    ['Lui raconter n\'importe quoi', () => { if (chance(.55)) return ['Tu lui expliques que les lumières bizarres viennent de ton voisin, collectionneur de guirlandes de Noël. Il te croit. Le voisin, lui, reçoit des journalistes pendant un mois.', 'g']; r31Secret(); return ['Ton histoire ne tient pas debout. Le journaliste revient le lendemain avec un collègue. Le Bureau des Arcanes doit intervenir.', 'b']; }],
    ['Lui claquer la porte au nez', () => ['Tu claques la porte. Il reste devant pendant deux heures, puis il s\'en va. Tu laisses les rideaux fermés pendant une semaine.', 'n']]] });

/* ---------- La politique magique ---------- */
ev({ id: 'r40_debat', title: 'Le Conseil des Arcanes', keep: true, if: r40U,
  init: () => ({ e: r40Per() }),
  t: (s, c) => ['Le Conseil des Arcanes débat : faut-il punir les sorciers qui soignent des Sans-Don en secret pendant les épidémies ?', 'Le Conseil des Arcanes débat : faut-il autoriser les balais en ville, maintenant que les Sans-Don ont des avions ?', 'Le Conseil des Arcanes débat : faut-il révéler la magie au monde, maintenant que tout le monde filme tout ?'][c.e],
  c: [['Être pour', (s, c) => { fx({ happy: 2 }); return [['Tu défends la loi dans les tavernes. Certains te traitent de vieux grincheux. D\'autres te paient un verre.', 'Tu défends les balais en ville. Le Conseil vote contre, mais ton nom circule.', 'Tu défends la révélation. La moitié de ta famille ne te parle plus. L\'autre moitié t\'admire.'][c.e], 'n']; }],
    ['Être contre', (s, c) => { fx({ happy: 1 }); return [['Tu défends les guérisseurs. Le Conseil finit par fermer les yeux, comme d\'habitude.', 'Tu défends le ciel tranquille. Les fabricants de balais te détestent, mais les pigeons te remercient.', 'Tu défends le secret. Le Conseil vote dans ton sens. Le Voile tiendra encore un peu.'][c.e], 'n']; }],
    ['T\'en ficher complètement', () => ['La politique magique, très peu pour toi. Tu retournes à ton chaudron.', 'n']]] });
ev({ id: 'r40_election', title: 'L\'élection', keep: true, if: s => !!s.p.mage,
  t: () => 'Tu te présentes au Conseil des Arcanes. Pour gagner, il te faut une promesse qui frappe les esprits. Littéralement, chez certains électeurs.',
  c: [['Promettre de protéger le Voile', () => r40Elu(.45, G('Ta campagne rassure les vieux sorciers. Tu es élu au Conseil des Arcanes, avec une confortable avance.', 'Ta campagne rassure les vieux sorciers. Tu es élue au Conseil des Arcanes, avec une confortable avance.'))],
    ['Promettre des droits pour les créatures', () => r40Elu(.35, G('Les lutins, les korrigans et un troll très bavard votent pour toi. Tu es élu au Conseil des Arcanes.', 'Les lutins, les korrigans et un troll très bavard votent pour toi. Tu es élue au Conseil des Arcanes.'))],
    ['Promettre de révéler la magie au monde', () => r40Elu(.2, G('Tout le monde dit que tu es fou. Tout le monde vote pour toi quand même. Tu es élu au Conseil des Arcanes, et le Bureau des Arcanes te surveille.', 'Tout le monde dit que tu es folle. Tout le monde vote pour toi quand même. Tu es élue au Conseil des Arcanes, et le Bureau des Arcanes te surveille.'))]] });
function r40Elu(b, ok) {
  const m = r31M(); if (chance(Math.min(.85, b + m.ren / 200 + m.vrep / 300))) { m.cons = 1; m.crep = 0; fx({ happy: 10 }); return [ok, 'big']; }
  fx({ happy: -6 }); return ['Tu perds l\'élection. Ton adversaire a promis des chaudrons gratuits. Personne ne résiste à des chaudrons gratuits.', 'b'];
}
const R40_SEANCE = [
  { t: 'Séance du Conseil : un projet de loi veut obliger chaque baguette à être enregistrée, avec photo.', c: [['Voter pour', .55, 'La loi passe. Les baguettiers font la queue au Bureau des Arcanes pour photographier des baguettes, qui ne sont pas photogéniques.', 'La loi passe, mais personne ne l\'applique. Tout le monde se moque de ta naïveté.'], ['Voter contre', .55, 'La loi est rejetée. Les sorciers de la campagne t\'envoient des paniers de champignons pour te remercier.', 'La loi passe malgré toi. Ta voix est la seule contre, et tout le monde le remarque.']] },
  { t: 'Séance du Conseil : un dragon a mangé trois vaches en Auvergne. Les éleveurs sans-don sont furieux et ne comprennent pas.', c: [['Faire payer les vaches en secret', .6, 'Les éleveurs trouvent de l\'or dans leur boîte aux lettres. Ils ne posent pas de questions. Le dragon, lui, est mis au régime.', 'L\'or est faux : un sort mal lancé. Les éleveurs portent plainte contre X.'], ['Faire déménager le dragon', .45, 'Le dragon part vivre dans une réserve en Islande. Il t\'envoie une carte postale, un peu brûlée.', 'Le dragon refuse de partir. Il s\'installe dans la salle du Conseil. Séance suspendue.']] },
  { t: 'Séance du Conseil : les korrigans de la banque exigent un jour férié rien que pour eux, le jour de la pleine lune.', c: [['Accepter', .6, 'Les korrigans dansent toute la nuit. La banque est fermée, mais les korrigans t\'adorent.', 'Les korrigans prennent aussi le lendemain. Et le surlendemain. Le Conseil te le reproche.'], ['Refuser', .4, 'Les korrigans acceptent un compromis : une demi-journée et des crêpes. Tout le monde est content.', 'Les korrigans font grève. Plus personne ne peut retirer son or pendant un mois. Tout le monde te déteste.']] }
];
ev({ id: 'r40_seance', title: 'Au Conseil des Arcanes', keep: true, if: s => !!(s.p.mage && s.p.mage.cons),
  init: () => ({ i: rnd(0, R40_SEANCE.length - 1) }),
  t: (s, c) => R40_SEANCE[c.i].t,
  c: [0, 1].map(k => [(s, c) => R40_SEANCE[c.i].c[k][0], (s, c) => { const m = r31M(), ch = R40_SEANCE[c.i].c[k]; if (chance(ch[1])) { m.crep = (m.crep || 0) + rnd(6, 12); fx({ happy: 3 }); return [ch[2], 'g']; } m.crep = Math.max(0, (m.crep || 0) - 4); fx({ happy: -3 }); return [ch[3], 'b']; }]) });
ev({ id: 'r40_chancelier', title: 'Grand Chancelier', keep: true, if: s => !!(s.p.mage && s.p.mage.cons === 2),
  t: () => 'Le Grand Chancelier des Arcanes prend sa retraite. Le Conseil doit élire son successeur. Ton nom circule dans tous les couloirs.',
  c: [['Te présenter', () => { const m = r31M(); if (chance(.4 + m.crep / 300)) { m.cons = 3; fx({ happy: 15 }); return [G('Tu es élu Grand Chancelier des Arcanes. Tu diriges désormais tout le monde magique du pays. Le Voile, les dragons, les korrigans : tout est ton problème.', 'Tu es élue Grande Chancelière des Arcanes. Tu diriges désormais tout le monde magique du pays. Le Voile, les dragons, les korrigans : tout est ton problème.'), 'big']; } fx({ happy: -5 }); return ['Tu perds de trois voix. Un des conseillers jure qu\'il a voté pour toi. Sa plume, elle, a écrit autre chose.', 'b']; }],
    ['Laisser la place', () => ['Tu laisses la place. Diriger le monde magique, c\'est beaucoup de réunions. Et les réunions de sorciers durent des siècles, parfois littéralement.', 'n']]] });

/* ---------- La Banque des Korrigans ---------- */
const r40B = () => S.p.r40 || (S.p.r40 = { c: 0, d: 0 });
ACTIVITIES.push({ id: 'r40_banque', cat: 'magie', ic: 'coin', n: 'La Banque des Korrigans', d: () => { const b = r40B(); return b.d ? `Coffre : ${fmt(b.c)} · Dette : ${fmt(b.d)}` : `Coffre : ${fmt(b.c)}`; }, w: 'free', ok: p => r40U() && (!!p.mage || p.flags.r40sd === 'mage') && p.age >= 17, why: () => 'Monde des sorciers uniquement', menu: () => r40BankMenu() });
function r40BankMenu() {
  const p = S.p, b = r40B(), L = [];
  L.push({ n: 'Déposer la moitié de ton or au coffre', d: 'Les korrigans versent un petit intérêt chaque année', run: () => { const c = Math.floor(p.money / 2); if (c <= 0) return ['Tu n\'as pas d\'or à déposer. Le korrigan te regarde avec pitié.', 'x']; fx({ money: -c }); b.c += c; return ['Un korrigan t\'emmène dans les galeries sous la forêt, sur un chariot qui va beaucoup trop vite. Ton or est à l\'abri, au fond de ton coffre.', 'g']; } });
  if (b.c > 0) L.push({ n: 'Retirer ton or du coffre', d: fmt(b.c), run: () => { fx({ money: b.c }); b.c = 0; return ['Le korrigan compte ton or pièce par pièce, deux fois, en grognant. Tu repars les poches pleines.', 'g']; } });
  if (!b.d) L.push({ n: 'Emprunter aux korrigans', d: `${fmt(EM(20000))}, à rembourser avec intérêts`, danger: 1, run: () => { const c = EM(20000); fx({ money: c }); b.d = Math.round(c * 1.2); return ['Le korrigan te tend l\'or et un contrat de quatorze pages, écrit en tout petit. Tu signes sans lire. Tout le monde signe sans lire.', 'n']; } });
  else L.push({ n: 'Rembourser les korrigans', d: `Dette : ${fmt(b.d)}`, run: () => { const c = Math.min(p.money, b.d); if (c <= 0) return ['Tu n\'as pas un griffon à leur donner.', 'x']; fx({ money: -c }); b.d -= c; return [b.d > 0 ? 'Tu rembourses une partie. Le korrigan note tout dans un registre qui sent le champignon.' : 'Dette remboursée ! Le korrigan te serre la main. Sa main est froide et un peu humide.', 'g']; } });
  return L;
}
ev({ id: 'r40_korrigans', title: 'Les korrigans', keep: true, if: s => !!(s.p.r40 && s.p.r40.d > 0),
  t: () => 'Trois korrigans t\'attendent dans ta cuisine, assis sur la table. Ta dette a trop grossi. Ils sont venus « discuter ».',
  c: [['Leur donner tout ce que tu as', () => { const b = r40B(), c = Math.min(S.p.money, b.d); fx({ money: -c }); b.d -= c; return [b.d > 0 ? 'Tu leur donnes tout ton or. Ils repartent, mais ils reviendront. Ils reviennent toujours.' : 'Tu paies tout. Ils repartent en chantant. Tu ne les reverras plus. Enfin, tu espères.', 'n']; }],
    ['Danser avec eux jusqu\'à l\'aube', () => { const b = r40B(); b.d = Math.round(b.d * .5); fx({ health: -12, happy: -4 }); return ['Selon la vieille coutume, tu danses avec les korrigans toute la nuit. Au matin, ils effacent la moitié de ta dette. Tes jambes ne t\'obéissent plus pendant une semaine.', 'n']; }],
    ['Les mettre dehors', () => { fx({ happy: -12 }); return ['Tu les mets dehors. Le lendemain, ton lait tourne, tes chaussettes disparaissent et ton miroir te fait des grimaces. La malédiction des korrigans commence.', 'b']; }]] });

/* ---------- Le menu de sorcier : le Conseil ---------- */
const R40_CONS = [null, ['Conseiller des Arcanes', 'Conseillère des Arcanes'], ['Doyen du Conseil des Arcanes', 'Doyenne du Conseil des Arcanes'], ['Grand Chancelier des Arcanes', 'Grande Chancelière des Arcanes']];
r31Menu = (orig => () => {
  const L = orig(), p = S.p, m = p.mage; if (!r40U() || !m || m.an <= 7 || p.age < 25) return L;
  if (!m.cons) L.push({ n: 'Te présenter au Conseil des Arcanes', d: 'La politique du monde magique', run: () => { if (lim('r40elec', 1)) return ['Les élections n\'ont lieu qu\'une fois par an.', 'x']; queue('r40_election'); return ['', 'q']; } });
  else L.push({ n: 'Siéger au Conseil des Arcanes', d: G(R40_CONS[m.cons][0], R40_CONS[m.cons][1]), run: () => { if (lim('r40seance', 2)) return ['Le Conseil est en vacances. Il en a bien besoin.', 'x']; queue('r40_seance'); return ['', 'q']; } });
  return L;
})(r31Menu);
powerRole = (orig => () => { const p = S.p, m = p && p.mage; if (r40U() && m && m.cons && !p.job) return G(R40_CONS[m.cons][0], R40_CONS[m.cons][1]); if (r40U() && p && !m && p.flags.r40sd === 'mage' && p.age >= 11 && p.age < 17 && !p.job) return G('Né sans don, chez les sorciers', 'Née sans don, chez les sorciers'); return orig(); })(powerRole);

/* ---------- Métiers de sorciers ---------- */
JOB_CATS.sorcier = 'Métiers de sorciers';
JOBS.push(
  J('mg_baguette', 'sorcier', 30000, L([['Apprenti fabricant de baguettes', 'Apprentie fabricante de baguettes'], .8], [['Fabricant de baguettes', 'Fabricante de baguettes'], 1], [['Maître baguettier', 'Maîtresse baguettière'], 2]), { from: 1700, age: 18, where: r40MageD }),
  J('mg_briseur', 'sorcier', 48000, L([['Briseur de malédictions', 'Briseuse de malédictions'], 1], [['Briseur de malédictions renommé', 'Briseuse de malédictions renommée'], 2.2]), { from: 1700, age: 20, minS: 60, where: r40MageD }),
  J('mg_guerisseur', 'sorcier', 52000, L([['Guérisseur à l\'Hospice des Sortilèges', 'Guérisseuse à l\'Hospice des Sortilèges'], 1], [['Chef guérisseur', 'Cheffe guérisseuse'], 1.8]), { from: 1700, age: 22, minS: 60, where: r40MageD }),
  J('mg_effaceur', 'sorcier', 40000, ['Effaceur de mémoire au Bureau des Arcanes', 'Effaceuse de mémoire au Bureau des Arcanes'], { from: 1707, age: 20, clean: true, where: r40MageD }),
  J('mg_runes', 'sorcier', 44000, ['Traducteur de runes anciennes', 'Traductrice de runes anciennes'], { from: 1700, age: 22, minS: 65, where: r40MageD }),
  J('mg_balais', 'sorcier', 28000, ['Fabricant de balais de course', 'Fabricante de balais de course'], { from: 1700, age: 18, where: r40Mage }),
  J('mg_herbo', 'sorcier', 24000, ['Herboriste magique', 'Herboriste magique'], { from: 1700, age: 18, where: r40Mage }),
  J('mg_taverne', 'sorcier', 26000, ['Tenancier de taverne magique', 'Tenancière de taverne magique'], { from: 1700, age: 18, where: r40Mage }),
  J('mg_grimoires', 'sorcier', 23000, ['Libraire de grimoires', 'Libraire de grimoires'], { from: 1700, age: 18, where: r40Mage }),
  J('mg_volee', 'sorcier', 35000, L([['Remplaçant dans une équipe de Volée', 'Remplaçante dans une équipe de Volée'], .7], [['Joueur professionnel de Volée', 'Joueuse professionnelle de Volée'], 1.5], [['Capitaine de l\'équipe de France de Volée', 'Capitaine de l\'équipe de France de Volée'], 4]), { from: 1700, age: 18, minH: 60, where: r40Mage }),
  J('mg_korrigan', 'sorcier', 22000, ['Commis à la Banque des Korrigans', 'Commis à la Banque des Korrigans'], { from: 1700, age: 17, where: r40World }),
  J('mg_concierge', 'sorcier', 20000, ['Concierge de l\'Académie de Brocéliande', 'Concierge de l\'Académie de Brocéliande'], { from: 1700, age: 18, where: r40World })
);

/* ---------- L'année ---------- */
function r40Year() {
  const p = S.p; if (!p || S.dead || !r40U()) return; const y = yearNow(), m = p.mage;
  if (p.flags.r40sd !== 'sd') { for (const [hy, t] of R40_HIST) if (hy === y && p.age >= 6) say(t, 'big', 'Monde magique'); if (p.age >= 8 && chance(.22)) say(pickFresh(R40_NEWS[r40Per(y)], 'n40_' + r40Per(y)), 'n', 'Monde magique'); }
  const b = p.r40; if (b) { if (b.c > 0) b.c = Math.round(b.c * 1.03); if (b.d > 0) { b.d = Math.min(Math.round(b.d * 1.15), Math.max(b.d, EM(80000))); if (b.d > EM(40000) && chance(.35)) { queue('r40_korrigans'); return; } } }
  if (p.prison) return;
  if (!m && p.flags.r40sd && p.age >= 12 && p.age <= 16 && !p.flags.r40tard && chance(.04)) { p.flags.r40tard = 1; queue('r40_tardif'); return; }
  if (m && m.an > 7 && p.age >= 18 && chance(.08)) { queue('r40_voile'); return; }
  if (m && m.cons === 1 && (m.crep || 0) >= 30) { m.cons = 2; say(G('Tes pairs t\'élisent Doyen du Conseil des Arcanes. Tu as droit à un fauteuil plus grand et à une barbe de cérémonie, même si tu n\'en as pas.', 'Tes pairs t\'élisent Doyenne du Conseil des Arcanes. Tu as droit à un fauteuil plus grand et à un chapeau de cérémonie très pointu.'), 'big', 'Magie'); }
  else if (m && m.cons === 2 && (m.crep || 0) >= 60 && chance(.3)) { queue('r40_chancelier'); return; }
  if (m && m.cons && !p.job) { const sal = EM([0, 45000, 60000, 90000][m.cons]); fx({ money: sal }); p.earned = (p.earned || 0) + sal; }
  if ((m || p.flags.r40sd === 'mage') && p.age >= 16 && chance(.08)) queue('r40_debat');
}
r31Year = (orig => () => {
  const p = S.p;
  if (p && !S.dead && r40U() && !p.mage && p.age === 11 && p.flags.r40nomag && !p.flags.r40pdl) { p.flags.r40pdl = 1; p.flags.r31refus = 1; queue('r40_pasdelettre'); r40Year(); return; }
  orig(); r40Year();
})(r31Year);
netWorth = (orig => function () { const b = S && S.p && S.p.r40; return orig.apply(this, arguments) + (b ? (b.c || 0) - (b.d || 0) : 0); })(netWorth);
