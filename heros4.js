/* ===== GALÈRE v6.08 — Super-héros : les ligues, la Résistance et l'Institut.
   Trois ligues rivales avec une montée en grade (recrue, membre, capitaine, leader), des missions et des rivalités.
   La Résistance des Masques pendant le Grand Recensement : recruter, saboter, libérer des prisonniers, faire tomber la loi.
   Plus de vie à l'Institut Prométhée. ===== */
const R38_LG = [
  { id: 'hexa', n: 'Ligue Hexagonale', from: 1961, off: 1 },
  { id: 'sud', n: 'Sentinelles du Sud', from: 1972 },
  { id: 'nuit', n: 'Brigade Nocturne', from: 1980 }
];
const r38Hero = () => !!(S && S.uni === 'hero' && S.p && S.p.hero);
const r38L = () => { const h = S.p.hero; if (!h || !h.league || !h.lg) { if (h) { h.lg = ''; h.lrank = 0; } return null; } return R38_LG.find(l => l.id === h.lg) || null; };

/* ---------- Les ligues ---------- */
ev({ id: 'r38_ligues', title: 'Les ligues de héros', keep: true, if: r38Hero,
  t: () => yearNow() >= 1980 ? 'Trois ligues recrutent cette année : la Ligue Hexagonale, officielle et très médiatique, les Sentinelles du Sud, basées à Marseille, et la Brigade Nocturne, des justiciers aux méthodes discutables.' : yearNow() >= 1972 ? 'Deux ligues recrutent cette année : la Ligue Hexagonale, officielle et très médiatique, et les Sentinelles du Sud, basées à Marseille.' : 'La Ligue Hexagonale, la seule ligue officielle du pays, organise ses épreuves de recrutement.',
  c: [['Postuler à la Ligue Hexagonale', () => r38Join('hexa'), () => yearNow() >= 1961],
    ['Postuler chez les Sentinelles du Sud', () => r38Join('sud'), () => yearNow() >= 1972],
    ['Postuler à la Brigade Nocturne', () => r38Join('nuit'), () => yearNow() >= 1980],
    ['Rester en solo', () => ['Tu préfères travailler seul. Pas de réunions, pas de chef, pas de badge. Pas de cantine non plus.', 'n']]] });
function r38Join(id) {
  const h = S.p.hero;
  if (id === 'hexa' && r37Era() === 4 && h.hors) return ['La Ligue Hexagonale vérifie ton bracelet de recensement. Tu n\'en as pas. On te raccompagne vers la sortie, très poliment, avant d\'appeler la police.', 'b'];
  if (!chance(.45 + h.lvl / 200 + h.ren / 300)) { h.ren = clamp(h.ren - 2); return [{ hexa: 'Tu rates l\'épreuve de la Ligue Hexagonale devant les caméras. Le replay tourne en boucle toute la semaine.', sud: 'Les Sentinelles du Sud te font passer l\'épreuve sous un soleil de plomb. Tu t\'évanouis. Ils te disent de revenir l\'an prochain, avec une casquette.', nuit: 'La Brigade Nocturne te teste dans une ruelle, à trois heures du matin. Tu as peur du noir. Ils le voient.' }[id], 'b']; }
  h.lg = id; h.league = R38_LG.find(l => l.id === id).n; h.lrank = 0; h.lmis = 0; h.ren = clamp(h.ren + 6);
  return [{ hexa: 'Tu entres à la Ligue Hexagonale comme recrue. On te donne un badge, un casier et un planning de conférences de presse.', sud: 'Tu entres chez les Sentinelles du Sud comme recrue. Ton premier briefing se fait au bord de la piscine.', nuit: 'Tu entres à la Brigade Nocturne comme recrue. On te donne un masque noir et un numéro de téléphone qui change chaque semaine.' }[id], 'big'];
}
const R38_MIS = [
  'Ta ligue est appelée sur une prise d\'otages dans une banque de Lille. Les braqueurs ont un métahumain qui crache de l\'acide.',
  'Un barrage menace de céder dans les Alpes. Ta ligue a quarante minutes pour évacuer la vallée.',
  'Un super-vilain a pris le contrôle d\'un TGV et fonce vers Paris. Ta ligue doit l\'arrêter avant la gare de Lyon.',
  'Un incendie géant ravage une forêt des Landes. Ta ligue est envoyée en renfort des pompiers.'
];
ev({ id: 'r38_mission', title: 'Mission de ligue', keep: true, if: s => r38Hero() && !!r38L(),
  init: () => ({ i: rnd(0, R38_MIS.length - 1) }),
  t: (s, c) => R38_MIS[c.i],
  c: [['Suivre les ordres', () => r38Mis(.62)], ['Improviser', () => r38Mis(.45, 1)]] });
function r38Mis(b, solo) {
  const h = S.p.hero;
  if (chance(b + h.lvl / 250)) { h.lmis = (h.lmis || 0) + 1; h.ren = clamp(h.ren + (solo ? 6 : 3)); h.lvl = clamp(h.lvl + 1); fx({ happy: 5 }); return [solo ? 'Ton idée de dernière minute sauve tout le monde. Ton chef fait semblant que c\'était son plan.' : 'L\'équipe fonctionne parfaitement. Mission réussie, zéro victime. Le soir, la ligue fête ça autour d\'une pizza.', 'g']; }
  fx({ health: -rnd(5, 15), happy: -4 }); h.ren = clamp(h.ren - 3);
  return [solo ? 'Tu improvises, et ça tourne mal. Ton chef te crie dessus pendant vingt minutes, en direct à la télévision.' : 'La mission tourne mal. Il y a des dégâts partout, et la presse vous tombe dessus.', 'b'];
}
function r38Promo() {
  const h = S.p.hero, r = h.lrank || 0, need = (r + 1) * 2;
  if ((h.lmis || 0) < need) return ['Ton chef te répond que tu n\'as pas encore fait assez de missions. Il te tend le planning des gardes de nuit.', 'x'];
  if (r === 2 && h.ren < 60) return ['Pour devenir leader, il faut que le public connaisse ton nom. Pour l\'instant, il le prononce mal.', 'x'];
  if (!chance(.55 + h.lvl / 300)) return ['Ta demande de promotion est refusée. On te dit d\'être « plus patient ». Le chef qui te dit ça a été promu à vingt ans.', 'b'];
  h.lrank = r + 1; h.lmis = 0; h.ren = clamp(h.ren + 5);
  return [['', 'Tu passes membre à part entière. On grave ton nom de code sur un casier, et tu as enfin le droit de toucher la machine à café.', 'Tu deviens capitaine. Tu commandes ta propre escouade de quatre héros, dont un qui ne sait pas voler mais qui insiste pour essayer.', 'Tu deviens leader de ta ligue. Ton visage est sur les affiches, et ton téléphone ne s\'arrête plus de sonner.'][h.lrank], 'big'];
}
ev({ id: 'r38_rivale', title: 'Ligue rivale', keep: true, if: s => r38Hero() && !!r38L(),
  t: () => 'Une ligue rivale débarque sur ton terrain en pleine intervention. Les deux équipes se regardent en chiens de faïence. La foule sort les téléphones.',
  c: [['Leur laisser la gloire', () => { const h = S.p.hero; h.ren = clamp(h.ren - 2); return ['Tu recules. Ils sauvent tout le monde et posent pour les photos. Ton chef ne te parle pas de la semaine.', 'n']; }],
    ['Les défier', () => { const h = S.p.hero; if (chance(.45 + h.lvl / 200)) { h.ren = clamp(h.ren + 6); return ['Tu les doubles sur le terrain et tu finis le travail avant eux. Ta ligue chante ton nom dans le vestiaire.', 'g']; } fx({ health: -rnd(5, 12) }); h.ren = clamp(h.ren - 4); return ['Le défi tourne à la bagarre entre héros, en direct. Les deux ligues sont condamnées à payer les dégâts.', 'b']; }],
    ['Proposer une alliance', () => { const h = S.p.hero; if (chance(.5)) { h.ren = clamp(h.ren + 4); return ['Les deux ligues travaillent ensemble pour la première fois depuis des années. Les journaux parlent d\'un « moment historique ».', 'g']; } return ['Ils rient de ta proposition. Puis ils repartent avec la gloire et les caméras.', 'n']; }]] });
ev({ id: 'r38_chef', title: 'Diriger ta ligue', keep: true, if: s => r38Hero() && !!r38L() && s.p.hero.lrank === 3,
  t: () => 'Être leader, ce n\'est pas que des combats. Ce matin, la trésorière t\'annonce que le budget de la ligue est à sec, que le quartier général fuit et que deux membres ne se parlent plus.',
  c: [['Signer avec un gros sponsor', () => { const g = EM(rnd(40, 120) * 1000); fx({ money: g }); S.p.hero.ren = clamp(S.p.hero.ren - 3); return [`Une marque de soda paie tout. Ta prime de leader : ${fmt(g)}. En échange, ta ligue doit boire leur soda en direct après chaque mission.`, 'g']; }],
    ['Recruter des jeunes de l\'Institut', () => { const h = S.p.hero; h.ren = clamp(h.ren + 3); h.lmis = (h.lmis || 0) + 1; return ['Tu recrutes trois jeunes diplômés de l\'Institut Prométhée. Ils sont motivés, rapides, et ils t\'appellent « le vieux ».', 'g']; }],
    ['Réconcilier tes deux membres', () => { if (chance(.55)) { fx({ happy: 4 }); return ['Tu les enfermes dans une salle de réunion jusqu\'à ce qu\'ils se parlent. Ils en sortent amis. Ou presque.', 'g']; } fx({ happy: -4 }); return ['La réunion finit en duel de pouvoirs. Il faut repeindre la salle. Et la remplacer.', 'b']; }]] });

/* ---------- La Résistance des Masques ---------- */
const r38Res = () => { const h = S.p.hero; return !!(h && h.res && r37Era() === 4); };
ev({ id: 'r38_op', title: 'Opération de la Résistance', keep: true, if: s => r38Hero() && r38Res(),
  init: () => ({ i: rnd(0, 2) }),
  t: (s, c) => ['Cette nuit, la Résistance veut saboter les détecteurs de métahumains installés dans les gares. Il faut entrer, couper les câbles et sortir sans être vu.', 'La Résistance a trouvé où est stocké le fichier du Grand Recensement. Si vous l\'effacez, des milliers de métahumains disparaissent des listes.', 'La police des pouvoirs prépare une grande rafle dans un quartier de Lyon. La Résistance doit prévenir les familles et faire diversion.'][c.i],
  c: [['Y aller en douce', () => r38Op(.6, 0)], ['Y aller en force', () => r38Op(.45, 1)]] });
function r38Op(b, force) {
  const h = S.p.hero;
  if (chance(b + h.lvl / 250)) { h.resOp = (h.resOp || 0) + 1; h.ren = clamp(h.ren + (force ? 6 : 3)); if (force) h.wanted = (h.wanted || 0) + 1; fx({ happy: 5 }); return [force ? 'Vous frappez fort et vite. L\'opération est un succès, et tout le pays en parle le lendemain matin. La police des pouvoirs est furieuse.' : 'Personne ne vous voit entrer, personne ne vous voit sortir. Le lendemain, la police des pouvoirs ne comprend pas ce qui s\'est passé.', 'g']; }
  if (chance(.5)) { h.resN = Math.max(0, (h.resN || 0) - 1); return arrest(rnd(2, 6), 'C\'était un piège. La police des pouvoirs vous attendait. Direction le Pénitencier de l\'Atlantique.', null); }
  fx({ health: -rnd(8, 18), happy: -4 }); h.resN = Math.max(0, (h.resN || 0) - 1);
  return ['L\'opération échoue. Vous vous enfuyez de justesse, mais un camarade est arrêté. Tu ne dors pas de la nuit.', 'b'];
}
ev({ id: 'r38_evasion', title: 'Le Pénitencier de l\'Atlantique', keep: true, if: s => r38Hero() && r38Res(),
  t: () => 'Des dizaines de métahumains non déclarés croupissent dans le Pénitencier de l\'Atlantique, la prison sous-marine. La Résistance prépare la plus grande évasion de son histoire.',
  c: [['Un plan minutieux, au millimètre', () => r38Eva(.45)], ['Un assaut massif', () => r38Eva(.35, 1)]] });
function r38Eva(b, force) {
  const h = S.p.hero;
  if (chance(b + h.lvl / 250 + Math.min(.15, (h.resN || 0) / 100))) { const n = rnd(4, 9); h.resN = (h.resN || 0) + n; h.resOp = (h.resOp || 0) + 2; h.ren = clamp(h.ren + 10); h.wanted = (h.wanted || 0) + 2; fx({ happy: 10 }); return [force ? 'L\'assaut fait trembler l\'océan. Les cellules de verre explosent, et vous remontez à la surface avec tous les prisonniers. La moitié rejoint la Résistance.' : 'Le plan se déroule sans un bruit. Au matin, les gardiens trouvent les cellules vides et un petit mot de remerciement. La moitié des évadés rejoint la Résistance.', 'big']; }
  fx({ health: -rnd(10, 25) });
  return arrest(rnd(5, 12), 'L\'évasion tourne à la catastrophe. Les portes se referment sur toi. Tu voulais entrer au Pénitencier : c\'est fait.', null);
}
ev({ id: 'r38_loi', title: 'Faire tomber la loi', keep: true, if: s => r38Hero() && r38Res() && s.p.hero.res === 3,
  t: () => 'La Résistance est prête. Si vous frappez maintenant, le Grand Recensement peut tomber. Mais si vous échouez, la répression sera terrible.',
  c: [['Révéler les dossiers secrets du Recensement', () => r38Loi(.4 + S.p.hero.ren / 300, 'Vous publiez les dossiers secrets : expériences illégales, enfants fichés, agents corrompus. Le scandale est énorme. Le gouvernement tombe en une semaine.')],
    ['Organiser une grande manifestation nationale', () => r38Loi(.35 + (S.p.hero.resN || 0) / 200, 'Un million de personnes descendent dans la rue, métahumains et humains ensemble. Des milliers de bracelets sont jetés dans la Seine. Le gouvernement cède.')],
    ['Sauver une ville entière sous les caméras', () => r38Loi(.3 + S.p.hero.lvl / 200, 'Un tsunami frappe la côte. La Résistance, à visage découvert, sauve toute la ville en direct. Le lendemain, plus personne n\'ose défendre la loi.')]] });
function r38Loi(b, ok) {
  const h = S.p.hero;
  if (chance(b)) { S.r38abol = yearNow() + 1; h.ren = clamp(h.ren + 20); fx({ happy: 15 }); return [ok, 'big']; }
  h.wanted = (h.wanted || 0) + 2; h.resN = Math.max(0, (h.resN || 0) - rnd(3, 6)); fx({ happy: -10 });
  return ['L\'opération échoue. La police des pouvoirs frappe partout en même temps. Des dizaines de membres sont arrêtés, et ton visage est sur tous les écrans.', 'b'];
}
ev({ id: 'r38_raid', title: 'La planque est découverte', keep: true, if: s => r38Hero() && r38Res(),
  t: () => 'La police des pouvoirs a trouvé une de vos planques. Les camions arrivent. Il vous reste deux minutes.',
  c: [['Évacuer tout le monde', () => { if (chance(.6)) return ['Tout le monde sort par les égouts. Les agents ne trouvent qu\'une cafetière encore chaude.', 'g']; const h = S.p.hero; h.resN = Math.max(0, (h.resN || 0) - rnd(1, 3)); return ['Vous évacuez presque tout le monde. Presque. Des camarades sont arrêtés, et tu te le reproches.', 'b']; }],
    ['Résister', () => { const h = S.p.hero; if (chance(.4 + h.lvl / 250)) { h.ren = clamp(h.ren + 5); h.wanted = (h.wanted || 0) + 1; return ['Vous repoussez l\'assaut. Les agents battent en retraite. La vidéo de la bataille fait le tour des réseaux.', 'g']; } return arrest(rnd(3, 8), 'Vous êtes submergés. On te passe des menottes anti-pouvoirs.', null); }]] });

/* ---------- L'Institut Prométhée : la vie de l'école ---------- */
ev({ id: 'r38_i_rival', title: 'À l\'Institut', keep: true, if: s => r38Hero() && !!s.p.hero.inst,
  t: () => 'Un élève de ta promo, qui contrôle le métal, a décidé que tu étais son rival. Il le dit à tout le monde, tous les jours, à la cantine.',
  c: [['Le défier en duel d\'entraînement', () => { const h = S.p.hero; if (chance(.5 + h.lvl / 200)) { h.lvl = clamp(h.lvl + 2); fx({ happy: 5 }); return ['Tu gagnes le duel. Il te serre la main, puis te propose de devenir amis. Bizarre, mais d\'accord.', 'g']; } fx({ happy: -5 }); return ['Tu perds devant toute l\'école. Il fait un discours de victoire beaucoup trop long.', 'b']; }],
    ['L\'ignorer', () => ['Tu l\'ignores complètement. Ça le rend fou. C\'est encore mieux qu\'un duel.', 'n']]] });
ev({ id: 'r38_i_perte', title: 'À l\'Institut', keep: true, if: s => r38Hero() && !!s.p.hero.inst,
  t: () => 'En plein repas, une élève perd le contrôle de son pouvoir. Les plateaux volent, les tables gèlent, tout le monde panique.',
  c: [['L\'aider à se calmer', () => { if (chance(.6)) { S.p.hero.ren = clamp(S.p.hero.ren + 3); fx({ happy: 5 }); return ['Tu lui parles doucement jusqu\'à ce que tout redescende. Le directeur te remercie devant toute l\'école.', 'g']; } fx({ health: -6 }); return ['Tu t\'approches, et tu te prends un plateau gelé en pleine tête. Infirmerie.', 'b']; }],
    ['Te mettre à l\'abri', () => ['Tu plonges sous une table avec la moitié de l\'école. Ça finit par se calmer. Le dessert, lui, est perdu.', 'n']]] });
ev({ id: 'r38_i_sortie', title: 'À l\'Institut', keep: true, if: s => r38Hero() && !!s.p.hero.inst,
  t: () => 'Des élèves organisent une sortie nocturne en ville, en douce. C\'est strictement interdit, évidemment.',
  c: [['Faire le mur avec eux', () => { if (chance(.55)) { fx({ happy: 8 }); return ['Vous passez la nuit en ville, à manger des kebabs sur un toit. Personne ne vous voit rentrer. Meilleure nuit de l\'année.', 'g']; } fx({ happy: -4 }); return ['Le surveillant de nuit voit dans le noir. Vous êtes tous collés pendant un mois.', 'b']; }],
    ['Rester dans ta chambre', () => ['Tu restes sagement. Le lendemain, tout le monde parle de la meilleure nuit de l\'année. Sans toi.', 'n']]] });
ev({ id: 'r38_i_ligue', title: 'À l\'Institut', keep: true, if: s => r38Hero() && !!s.p.hero.inst,
  t: () => 'Un recruteur de la Ligue Hexagonale visite l\'Institut pour repérer les futurs talents. Tout le monde veut briller.',
  c: [['Faire une démonstration spectaculaire', () => { const h = S.p.hero; if (chance(.5 + h.lvl / 200)) { h.ren = clamp(h.ren + 8); return ['Le recruteur note ton nom. Il le souligne deux fois.', 'g']; } return ['Ta démonstration rate. Le recruteur note quelque chose, puis le rature.', 'b']; }],
    ['Rester naturel', () => { S.p.hero.ren = clamp(S.p.hero.ren + 3); return ['Le recruteur te pose des questions simples. Tu réponds bien. Il te laisse sa carte.', 'g']; }]] });
ev({ id: 'r38_i_exam', title: 'L\'examen final', keep: true, if: s => r38Hero() && !!s.p.hero.inst,
  t: () => 'L\'examen de fin d\'études de l\'Institut : une simulation de catastrophe, devant un jury de vrais héros.',
  c: [['Tout donner', () => { const h = S.p.hero; if (chance(.5 + h.lvl / 200)) { h.lvl = clamp(h.lvl + 5); h.ren = clamp(h.ren + 5); fx({ happy: 10 }); return ['Mention très bien. Le jury se lève pour applaudir. Un des jurés pleure, mais il est un peu sensible.', 'big']; } fx({ happy: -5 }); return ['Tu paniques au pire moment. Tu as ton diplôme, mais de justesse.', 'b']; }],
    ['Jouer la sécurité', () => { if (chance(.75)) return ['Tu fais tout proprement, sans prendre de risque. Diplôme validé, mention assez bien.', 'g']; return ['Trop prudent : la simulation se termine avant que tu aies fini. Tu passes au rattrapage.', 'b']; }]] });

/* ---------- L'année ---------- */
function r38Year() {
  const p = S.p, h = p && p.hero; if (!h || S.dead || S.uni !== 'hero' || p.prison) return;
  const y = yearNow(), E = r37Era(y);
  if (S.r38abol === y) { say('Grâce à la Résistance des Masques, le Grand Recensement est aboli avec des années d\'avance. Les bracelets sont retirés dans tout le pays. Les métahumains obtiennent enfin des droits.', 'big', 'Histoire'); if (h.hors) h.hors = 0; }
  if (E === 5 && h.hors) h.hors = 0;
  if (h.inst) { if (p.age === 17 && !p.flags.r38exam) { p.flags.r38exam = 1; queue('r38_i_exam'); return; } if (chance(.45)) { const L = ['r38_i_rival', 'r38_i_perte', 'r38_i_sortie']; if (y >= 1961) L.push('r38_i_ligue'); queue(pick(L)); return; } }
  if (r38Res()) {
    if (h.res === 1 && (h.resOp || 0) >= 2) { h.res = 2; say('La Résistance te nomme lieutenant. Tu as maintenant ta propre cellule, et un nom de code que même ta mère ne connaît pas.', 'big', 'Pouvoirs'); }
    else if (h.res === 2 && (h.resOp || 0) >= 5 && (h.resN || 0) >= 12) { h.res = 3; say('Le vieux chef de la Résistance des Masques te passe le flambeau. Tu diriges désormais tout le réseau clandestin du pays.', 'big', 'Pouvoirs'); }
    if (chance(.12)) { queue('r38_raid'); return; }
  }
  if (r38L() && (h.side === 'hero') && chance(.18)) { queue('r38_rivale'); return; }
}
r29Year = (orig => () => { orig(); r38Year(); })(r29Year);

/* ---------- Le menu des pouvoirs ---------- */
r29Menu = (orig => () => {
  let L = orig(); const p = S.p, h = p.hero; if (S.uni !== 'hero' || !h) return L;
  const y = yearNow(), E = r37Era(y), lg = r38L();
  if (h.side === 'hero') {
    L = L.filter(it => it.n !== 'Rejoindre la Ligue Hexagonale');
    if (h.alias && !lg && h.ren >= 20 && y >= 1961) L.push({ n: 'Postuler dans une ligue', d: 'Ligue Hexagonale, Sentinelles du Sud, Brigade Nocturne', run: () => { if (lim('r38post', 1)) return ['Les ligues ne recrutent qu\'une fois par an.', 'x']; queue('r38_ligues'); return ['', 'q']; } });
    if (lg) {
      L.push({ n: 'Partir en mission avec ta ligue', d: [`Recrue · ${h.lmis || 0} mission(s)`, `Membre · ${h.lmis || 0} mission(s)`, `Capitaine · ${h.lmis || 0} mission(s)`, `Leader · ${h.lmis || 0} mission(s)`][h.lrank || 0], run: () => { if (lim('r38mis', 2)) return ['Ta ligue t\'a mis au repos forcé. Ordre du médecin.', 'x']; queue('r38_mission'); return ['', 'q']; } });
      if ((h.lrank || 0) < 3) L.push({ n: 'Demander une promotion', d: 'Monter en grade dans ta ligue', run: () => { if (lim('r38promo', 1)) return ['Tu as déjà demandé cette année. Ton chef soupire quand il te voit.', 'x']; return r38Promo(); } });
      if (h.lrank === 3) L.push({ n: 'Diriger ta ligue', d: 'Budget, recrues, ego', run: () => { if (lim('r38chef', 1)) return ['Une crise de leader par an, c\'est déjà beaucoup.', 'x']; queue('r38_chef'); return ['', 'q']; } });
      L.push({ n: 'Quitter ta ligue', d: 'Rendre ton badge', run: () => { h.league = ''; h.lg = ''; h.lrank = 0; return ['Tu rends ton badge et tu vides ton casier. Tes collègues font semblant d\'être tristes.', 'n']; } });
    }
  }
  if (h.hors && E === 4 && !h.res && p.age >= 16) L.push({ n: 'Rejoindre la Résistance des Masques', d: 'Le réseau des héros clandestins', danger: 1, run: () => { h.res = 1; h.resN = h.resN || 0; h.resOp = 0; return ['Un contact te donne rendez-vous dans un parking souterrain. On te bande les yeux. Quand on te les débande, tu es dans le QG de la Résistance des Masques.', 'big']; } });
  if (h.res && E === 4) {
    L.push({ n: 'Recruter des héros clandestins', d: `Résistance · ${h.resN || 0} membre(s)`, run: () => { if (lim('r38rec', 2)) return ['Trop de recrutements attirent l\'attention. Fais profil bas.', 'x']; if (chance(.12)) { h.wanted = (h.wanted || 0) + 2; return ['Ta nouvelle recrue était un agent infiltré de la police des pouvoirs. Il disparaît avec la liste de vos planques.', 'b']; } if (chance(.6)) { const n = rnd(1, 3); h.resN = (h.resN || 0) + n; return [n > 1 ? 'Tu convaincs plusieurs métahumains non déclarés de rejoindre la Résistance. Le réseau grandit.' : 'Tu convaincs un métahumain non déclaré de rejoindre la Résistance. Le réseau grandit.', 'g']; } return ['Personne ne veut prendre le risque cette fois. La peur est plus forte.', 'n']; } });
    L.push({ n: 'Opération contre la police des pouvoirs', d: 'Sabotage, fichiers, diversions', danger: 1, run: () => { if (lim('r38op', 2)) return ['Le réseau a besoin de souffler entre deux opérations.', 'x']; queue('r38_op'); return ['', 'q']; } });
    if (h.res >= 2 && (h.resN || 0) >= 5) L.push({ n: 'Libérer les prisonniers du Pénitencier', d: 'La prison sous-marine', danger: 1, run: () => { if (lim('r38eva', 1)) return ['Une évasion par an. Il faut le temps de creuser.', 'x']; queue('r38_evasion'); return ['', 'q']; } });
    if (h.res === 3 && (h.resN || 0) >= 15 && y < 2025) L.push({ n: 'Faire tomber la loi', d: 'Abolir le Grand Recensement', danger: 1, run: () => { if (lim('r38loi', 1)) return ['La Résistance a déjà tenté le grand coup cette année.', 'x']; queue('r38_loi'); return ['', 'q']; } });
  }
  return L;
})(r29Menu);
powerRole = (orig => () => {
  const p = S.p, h = p && p.hero;
  if (h && S.uni === 'hero' && h.alias && !p.job) {
    if (h.res === 3 && r37Era() === 4) return G(`${h.alias} · Chef de la Résistance`, `${h.alias} · Cheffe de la Résistance`);
    const lg = r38L(); if (lg && h.lrank === 3) return { hexa: `${h.alias} · Leader de la Ligue Hexagonale`, sud: `${h.alias} · Leader des Sentinelles du Sud`, nuit: `${h.alias} · Leader de la Brigade Nocturne` }[lg.id];
  }
  return orig();
})(powerRole);
EV.r37_recense.c[1][1] = (orig => function () { const r = orig.apply(this, arguments); const h = S.p.hero; if (h && !h.res) { h.res = 1; h.resN = h.resN || 0; h.resOp = 0; } return r; })(EV.r37_recense.c[1][1]);
