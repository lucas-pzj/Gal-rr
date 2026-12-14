/* ===== GALÈRE v6.14 — Space opera : les Gardiens de l'Éther et les Seigneurs de l'Abîme, en profondeur.
   Pouvoirs de l'Éther à débloquer, duels à la lame-lumière (couleur, style de combat), maître et apprenti,
   le Temple, ses épreuves et son Conseil. Une jauge lumière/obscurité, l'Abîme dès seize ans pour les sensibles,
   la Règle des deux (un maître, un apprenti, et la trahison au bout), la rédemption.
   Tout change selon l'ère : âge d'or sous la République, traque sous l'Empire, survivants dans le Chaos. ===== */
const R42_POW = [
  ['pousse', 'Poussée de l\'Éther', 30, 0], ['saut', 'Bond de l\'Éther', 38, 0], ['esprit', 'Suggestion mentale', 48, 0],
  ['soin', 'Soin par l\'Éther', 58, -1], ['vision', 'Vision du futur', 68, 0], ['bouclier', 'Bouclier d\'Éther', 80, -1],
  ['poigne', 'Poigne de l\'Abîme', 45, 1], ['eclair', 'Éclairs de l\'Abîme', 60, 1], ['drain', 'Drain de vie', 78, 1]
];
const R42_STYLE = { ecran: 'Forme de l\'Écran', tempete: 'Forme de la Tempête', vent: 'Forme du Vent' };
const r42O = () => { const s = S.p.sp; return s.eo || (s.eo = { pw: [], col: '', st: '', m: null, a: null, cons: 0, d: [0, 0], sm: null, smd: 0, ref: 0 }); };
const r42G = () => { const s = S.p && S.p.sp; return !!(s && s.path === 'gardien' && r39Sp()); };
const r42Dark = () => r33Path() === 'abime';
const r42Name = g => { const n = npc(g, 30, 60); return `${n.first} ${n.last}`; };
const r42Pow = () => { const s = S.p.sp, o = r42O(); return R42_POW.find(w => !o.pw.includes(w[0]) && w[2] <= s.eth && (w[3] === 0 || (w[3] === 1 ? s.ombre >= 50 : s.ombre < 40))); };
const r42Force = () => { const s = S.p.sp, o = r42O(); return s.eth * .5 + o.pw.length * 4 + s.rep * .2 + (o.st ? 5 : 0); };

/* ---------- La visite selon l'ère, le maître ---------- */
EV.r33_test.t = (o => (s, c) => r39E() === 2 ? G('Une femme en haillons frappe à la porte, de nuit. Elle cache une lame-lumière sous son manteau. « L\'Empire traque les Gardiens. Mais votre fils fait léviter ses jouets, et l\'Ordre caché aimerait le former. En secret. »', 'Une femme en haillons frappe à la porte, de nuit. Elle cache une lame-lumière sous son manteau. « L\'Empire traque les Gardiens. Mais votre fille fait léviter ses jouets, et l\'Ordre caché aimerait la former. En secret. »') : r39E() === 3 ? G('Un vieil homme couvert de poussière frappe à la porte. Il est l\'un des derniers Gardiens de l\'Éther. « Votre fils fait léviter ses jouets. L\'Ordre est en ruines, mais je peux encore le former. »', 'Un vieil homme couvert de poussière frappe à la porte. Il est l\'un des derniers Gardiens de l\'Éther. « Votre fille fait léviter ses jouets. L\'Ordre est en ruines, mais je peux encore la former. »') : o(s, c))(EV.r33_test.t);
EV.r33_test.c[0][1] = (o => function () { const r = o.apply(this, arguments), x = r42O(), g = pick(['M', 'F']); x.m = { n: r42Name(g), g, al: 1 }; say(g === 'F' ? `Ta maîtresse s'appelle ${x.m.n}. Elle parle peu, elle voit tout, et elle te fait porter des pierres pendant des heures.` : `Ton maître s'appelle ${x.m.n}. Il parle peu, il voit tout, et il te fait porter des pierres pendant des heures.`, 'n', 'Galaxie'); return r; })(EV.r33_test.c[0][1]);
EV.r33_voie.c.push(['Chercher un Seigneur de l\'Abîme', () => { const s = r33S(), x = r42O(), g = pick(['M', 'F']); s.path = 'gardien'; s.ombre = 65; s.rep = 5; S.p.flags.r33chute = 1; x.sm = { n: r42Name(g), g, al: 1 }; return [g === 'F' ? `Tu suis les rumeurs jusqu'à une station abandonnée. Une silhouette en noir t'y attend : la Dame de l'Abîme ${x.sm.n}. « La Règle des deux : un maître, un élève. Désormais, tu m'appartiens. Jusqu'au jour où tu voudras ma place. »` : `Tu suis les rumeurs jusqu'à une station abandonnée. Une silhouette en noir t'y attend : le Seigneur de l'Abîme ${x.sm.n}. « La Règle des deux : un maître, un élève. Désormais, tu m'appartiens. Jusqu'au jour où tu voudras ma place. »`, 'big']; }, s => s.p.sp && s.p.sp.eth >= 55 && !s.p.sp.path]);

/* ---------- La lame-lumière ---------- */
ev({ id: 'r42_lame', title: 'Ta lame-lumière', keep: true, if: r42G,
  t: () => r42Dark() ? 'Dans les grottes de cristal, tu fais saigner le cristal par ta colère. Il ne peut prendre qu\'une couleur : le rouge. Reste à choisir ta façon de te battre.' : 'Dans les grottes de cristal, ton cristal s\'illumine. Sa couleur te ressemble. Reste à choisir ta façon de te battre.',
  c: [['Forme de l\'Écran : la défense parfaite', () => r42Lame('ecran')], ['Forme de la Tempête : l\'attaque sans pitié', () => r42Lame('tempete')], ['Forme du Vent : l\'acrobatie', () => r42Lame('vent')]] });
function r42Lame(st) {
  const o = r42O(), s = S.p.sp; o.st = st; o.col = r42Dark() ? 'rouge' : pick(['bleue', 'verte', 'violette', 'jaune']); if (st === 'tempete') s.ombre = clamp(s.ombre + 5);
  return [{ rouge: 'Ta lame s\'allume, rouge sang. Elle gronde comme un animal.', bleue: 'Ta lame s\'allume, bleue comme un ciel d\'été. Ton maître sourit.', verte: 'Ta lame s\'allume, verte comme une forêt. Ton maître sourit.', violette: 'Ta lame s\'allume, violette. C\'est rare. Ton maître hausse un sourcil.', jaune: 'Ta lame s\'allume, jaune doré. Les gardiens du Temple en ont une comme ça.' }[o.col], 'big'];
}
ev({ id: 'r42_rouge', title: 'Ta lame change', keep: true, if: r42G,
  t: () => 'Un matin, en allumant ta lame, tu sursautes : elle est devenue rouge. L\'Abîme a gagné ton cristal.',
  c: [['L\'accepter', () => { r42O().col = 'rouge'; return ['Tu regardes la lueur rouge sans trembler. Elle te va bien. Trop bien.', 'n']; }]] });

/* ---------- Duels ---------- */
const R42_DUEL = {
  rival: 'Duel d\'entraînement contre un apprenti rival, dans la salle des Échos. Toute ta promotion regarde.',
  chasseur: 'Un Chasseur de l\'Empereur te coince dans un hangar. Il porte trois lames-lumière volées à des Gardiens morts, comme des trophées.',
  abime: 'Un Seigneur de l\'Abîme t\'attend sur une passerelle au-dessus du vide. Sa lame rouge s\'allume dans un sifflement.',
  gardien: 'Un Gardien de l\'Éther se dresse sur ta route. Sa lame bleue éclaire ton visage. « Il n\'est pas trop tard pour revenir. »',
  pirate: 'Des pillards ont volé une lame-lumière et se prennent pour des chevaliers. Leur chef te défie au milieu des ruines.'
};
ev({ id: 'r42_duel', title: 'Le duel', keep: true, if: r42G,
  init: () => { const E = r39E(), d = r42Dark(); return { k: d ? pick(['gardien', 'rival']) : E === 2 ? pick(['chasseur', 'abime', 'rival']) : E === 3 ? pick(['pirate', 'abime']) : pick(['rival', 'abime']) }; },
  t: (s, c) => R42_DUEL[c.k],
  c: [['Attaquer avec ton style de combat', (s, c) => r42Duel(c, 0)],
    [() => r42Dark() ? 'Le foudroyer d\'éclairs' : 'Utiliser tes pouvoirs de l\'Éther', (s, c) => r42Duel(c, 1), () => r42O().pw.length >= 2],
    [() => r42Dark() ? 'Le provoquer pour le faire craquer' : 'Tenter de le raisonner', (s, c) => { if (chance(.35)) { S.p.sp.rep = clamp(S.p.sp.rep + 4); return [c.k === 'gardien' ? 'Tes mots le troublent. Il éteint sa lame et s\'en va, en doutant de tout.' : 'Le combat n\'a pas lieu. Ton adversaire baisse sa lame. Parfois, les mots coupent mieux que les lames.', 'g']; } return r42Duel(c, 0, -.1); }]] });
function r42Duel(c, pw, malus = 0) {
  const s = S.p.sp, o = r42O(), f = r42Force() + (pw ? 6 : 0) + (o.st === 'tempete' ? 4 : 0);
  const opp = { rival: 30, chasseur: 45, abime: 55, gardien: 50, pirate: 25 }[c.k];
  if (pw && !r42Dark()) s.ombre = Math.max(0, s.ombre - 2); if (pw && r42Dark()) s.ombre = clamp(s.ombre + 4);
  if (chance(Math.min(.9, Math.max(.1, .5 + (f - opp) / 60 + malus)))) { o.d[0]++; s.rep = clamp(s.rep + rnd(4, 8)); fx({ happy: 8 }); return [o.st === 'ecran' ? 'Tu pares chaque coup sans bouger d\'un pas, jusqu\'à ce que ton adversaire s\'épuise. Victoire.' : o.st === 'vent' ? 'Tu bondis, tu tournoies, tu passes par-dessus sa garde. Il ne t\'a jamais vu venir. Victoire.' : 'Tu frappes encore et encore, sans lui laisser respirer. Sa lame vole. Victoire.', 'g']; }
  o.d[1]++; fx({ health: -rnd(10, 25), happy: -6 }); s.rep = clamp(s.rep - 3);
  if (c.k === 'chasseur' && S.p.st.health < 25 && chance(.4)) { die('sous la lame d\'un Chasseur de l\'Empereur, en protégeant ton secret jusqu\'au bout.'); return ['…', 'x']; }
  return ['Ton adversaire est plus fort. Ta lame t\'échappe et tu t\'enfuis avec une brûlure en travers du bras. Elle laissera une cicatrice.', 'b'];
}

/* ---------- Le Temple, les épreuves, le Conseil ---------- */
const R42_EP = [
  { t: 'L\'Épreuve du Courage : on t\'enferme dans une grotte avec tes pires peurs, rendues réelles par l\'Éther.', c: [['Les affronter une par une', .55], ['Méditer jusqu\'à ce qu\'elles s\'effacent', .5]] },
  { t: 'L\'Épreuve de l\'Esprit : un Maître te pose une énigme. Il attend la réponse depuis trois cents ans.', c: [['Réfléchir longtemps', .5], ['Répondre avec ton cœur', .5]] },
  { t: 'L\'Épreuve de la Compassion : un ennemi blessé te supplie de l\'aider. C\'est peut-être un piège.', c: [['L\'aider', .6], ['Le laisser', .35]] }
];
ev({ id: 'r42_epreuve', title: 'Les Épreuves du Temple', keep: true, if: r42G,
  init: () => ({ i: rnd(0, R42_EP.length - 1) }),
  t: (s, c) => R42_EP[c.i].t,
  c: [0, 1].map(k => [(s, c) => R42_EP[c.i].c[k][0], (s, c) => { const s0 = S.p.sp; if (c.i === 2 && k === 1) s0.ombre = clamp(s0.ombre + 8); if (c.i === 2 && k === 0) s0.ombre = Math.max(0, s0.ombre - 5); if (chance(R42_EP[c.i].c[k][1] + s0.eth / 300)) { s0.rep = clamp(s0.rep + 10); fx({ happy: 10 }); return ['Épreuve réussie. Les Maîtres s\'inclinent devant toi. Ton rang dans l\'Ordre s\'élève.', 'big']; } fx({ happy: -6 }); return ['Épreuve ratée. Tu devras la repasser. Ton maître ne dit rien, mais il soupire très fort.', 'b']; }]) });
const R42_CONS = [
  { t: 'Le Conseil de l\'Ordre débat : la République demande aux Gardiens de mener ses armées. Accepter, c\'est devenir des soldats.', c: [['Refuser : nous sommes des gardiens, pas des généraux', 0, 'Le Conseil te suit. La République est vexée, mais l\'Ordre garde son âme.'], ['Accepter : la galaxie a besoin de nous', 6, 'Le Conseil te suit. Les Gardiens partent en guerre. Certains ne reviendront pas, d\'autres reviendront changés.']] },
  { t: 'Le Conseil de l\'Ordre débat : un enfant très puissant, mais déjà plein de colère, demande à entrer au Temple.', c: [['L\'accepter et le guider', 0, 'L\'enfant entre au Temple. Tu le surveilleras de près. Très près.'], ['Le refuser, trop dangereux', 3, 'L\'enfant repart, furieux. Tu te demandes longtemps si tu n\'as pas créé un futur ennemi.']] },
  { t: 'Le Conseil de l\'Ordre débat : un Gardien a disparu près d\'une planète où l\'on sent l\'Abîme.', c: [['Y aller toi-même', 0, 'Tu le retrouves, vivant, dans une prison secrète de l\'Abîme. Tu le ramènes. Le Conseil t\'en est reconnaissant.'], ['Envoyer quelqu\'un d\'autre', 2, 'Le Gardien envoyé ne revient pas non plus. Le Conseil se tait longuement.']] }
];
ev({ id: 'r42_conseil', title: 'Le Conseil de l\'Ordre', keep: true, if: r42G,
  init: () => ({ i: rnd(0, R42_CONS.length - 1) }),
  t: (s, c) => R42_CONS[c.i].t,
  c: [0, 1].map(k => [(s, c) => R42_CONS[c.i].c[k][0], (s, c) => { const ch = R42_CONS[c.i].c[k], s0 = S.p.sp; s0.ombre = clamp(s0.ombre + ch[1]); s0.rep = clamp(s0.rep + 4); return [ch[2], 'n']; }]) });
ev({ id: 'r42_traque', title: 'La traque', keep: true, if: r42G,
  t: () => 'Les Chasseurs de l\'Empereur ont retrouvé ta trace. Ils fouillent ta rue, maison par maison, avec un détecteur d\'Éther.',
  c: [['Te cacher en effaçant ta présence dans l\'Éther', () => { if (chance(.4 + S.p.sp.eth / 200)) return ['Tu te fonds dans le silence de l\'Éther. Le détecteur passe sur toi sans rien sentir.', 'g']; return r42Duel({ k: 'chasseur' }, 0); }],
    ['Les affronter', () => r42Duel({ k: 'chasseur' }, r42O().pw.length >= 2 ? 1 : 0)],
    ['Fuir sur une autre planète', () => { const s = S.p.sp, k = pick(Object.keys(R33_PL).filter(x => x !== s.pl)); s.pl = k; r39Fix(); fx({ happy: -5 }); return [`Tu pars dans la nuit, sans dire au revoir. Te voilà sur ${R33_PL[k][0]}, sous un faux nom.`, 'n']; }]] });
ev({ id: 'r42_refonder', title: 'Refonder l\'Ordre', keep: true, if: r42G,
  t: () => 'Le Temple est en ruines depuis des siècles. Mais dans la galaxie en chaos, des enfants sensibles à l\'Éther naissent toujours. Quelqu\'un doit les former.',
  c: [['Refonder l\'Ordre des Gardiens', () => { const o = r42O(), s = S.p.sp; if (chance(.45 + s.rep / 250)) { o.ref = 1; s.rep = clamp(s.rep + 20); fx({ happy: 20 }); return ['Sur une lune oubliée, tu relèves les pierres du Temple une par une. Douze enfants arrivent la première année. L\'Ordre renaît.', 'big']; } fx({ happy: -8 }); return ['Les seigneurs de guerre brûlent ton premier temple. Tu recommenceras ailleurs. Plus tard.', 'b']; }],
    ['Pas encore', () => ['Le moment n\'est pas venu. Tu repousses ce rêve à plus tard.', 'n']]] });

/* ---------- Maître et apprenti ---------- */
ev({ id: 'r42_maitre', title: 'Ton maître', keep: true, if: s => r42G() && !!(r42O().m && r42O().m.al),
  t: () => { const m = r42O().m; return m.g === 'F' ? `Ta maîtresse ${m.n} t'emmène sur une montagne de glace pour une leçon. « La lame n'est qu'un outil. L'Éther, lui, est partout. Ferme les yeux. »` : `Ton maître ${m.n} t'emmène sur une montagne de glace pour une leçon. « La lame n'est qu'un outil. L'Éther, lui, est partout. Ferme les yeux. »`; },
  c: [['Écouter et méditer', () => { const s = S.p.sp; s.eth = clamp(s.eth + 4); s.ombre = Math.max(0, s.ombre - 6); return ['Tu fermes les yeux. Tu sens la montagne respirer. Quand tu les rouvres, tu as compris quelque chose que tu ne sais pas encore dire.', 'g']; }],
    ['Lui demander une technique de combat', () => { const s = S.p.sp; s.rep = clamp(s.rep + 3); s.ombre = clamp(s.ombre + 3); return ['Ton maître soupire, puis te montre une parade. Tu l\'apprends vite. Trop vite, peut-être.', 'n']; }]] });
ev({ id: 'r42_mortmaitre', title: 'La perte', keep: true, if: s => r42G() && !!(r42O().m && r42O().m.al),
  t: () => { const m = r42O().m; return m.g === 'F' ? `Ta maîtresse ${m.n} tombe en protégeant des réfugiés. Avant de disparaître dans l'Éther, elle te sourit : « À toi, maintenant. »` : `Ton maître ${m.n} tombe en protégeant des réfugiés. Avant de disparaître dans l'Éther, il te sourit : « À toi, maintenant. »`; },
  c: [['Honorer sa mémoire', () => { const s = S.p.sp; r42O().m.al = 0; s.rep = clamp(s.rep + 8); s.ombre = Math.max(0, s.ombre - 5); fx({ happy: -15 }); return ['Tu brûles sa robe sur un bûcher, selon la tradition. Tu sens sa présence dans l\'Éther, parfois, quand tu doutes.', 'big']; }],
    ['Jurer de le venger', () => { const s = S.p.sp; r42O().m.al = 0; s.ombre = clamp(s.ombre + 20); s.eth = clamp(s.eth + 5); fx({ happy: -15 }); return ['Tu jures vengeance. Ta colère est immense, et l\'Abîme l\'entend.', 'b']; }]] });
ev({ id: 'r42_apprenti', title: 'Un apprenti', keep: true, if: r42G,
  init: () => ({ g1: pick(['M', 'F']), g2: pick(['M', 'F']), n1: r42Name('M'), n2: r42Name('F') }),
  t: () => r42Dark() ? 'Selon la Règle des deux, un Seigneur de l\'Abîme doit former un seul apprenti. Deux candidats sont devant toi.' : 'Le Conseil te confie un apprenti. Deux enfants sensibles à l\'Éther attendent ta décision.',
  c: [[(s, c) => `${c.n1}, puissant mais impulsif`, (s, c) => r42App(c.n1, 'M', 1)], [(s, c) => `${c.n2}, calme et réfléchie`, (s, c) => r42App(c.n2, 'F', 0)]] });
function r42App(n, g, fou) { const o = r42O(); o.a = { n, g, lvl: 10, dark: r42Dark() ? 1 : 0, fou }; fx({ happy: 8 }); return [g === 'F' ? `${n} devient ton apprentie. Elle t'appelle « Maître » avec un sérieux qui te fait un peu peur.` : `${n} devient ton apprenti. Il t'appelle « Maître » avec un sérieux qui te fait un peu peur.`, 'big']; }
ev({ id: 'r42_chute', title: 'L\'apprenti vacille', keep: true, if: s => r42G() && !!r42O().a,
  t: () => { const a = r42O().a; return a.g === 'F' ? `Ton apprentie ${a.n} fait des cauchemars. Elle entend une voix qui lui promet le pouvoir. Ses yeux changent parfois de couleur.` : `Ton apprenti ${a.n} fait des cauchemars. Il entend une voix qui lui promet le pouvoir. Ses yeux changent parfois de couleur.`; },
  c: [['Le guider avec patience', () => { const a = r42O().a; if (chance(.55)) { a.lvl += 10; return [a.g === 'F' ? 'Des nuits entières de méditation ensemble. La voix se tait. Ton apprentie te serre dans ses bras.' : 'Des nuits entières de méditation ensemble. La voix se tait. Ton apprenti te serre dans ses bras.', 'g']; } a.dark = 1; return [a.g === 'F' ? 'Malgré tous tes efforts, ton apprentie disparaît une nuit. On la revoit, des mois plus tard, avec une lame rouge.' : 'Malgré tous tes efforts, ton apprenti disparaît une nuit. On le revoit, des mois plus tard, avec une lame rouge.', 'b']; }],
    ['Le confier au Conseil', () => { const o = r42O(); o.a = null; return ['Le Conseil s\'en charge. Vos chemins se séparent. Tu ne sauras jamais si tu as bien fait.', 'n']; }]] });
ev({ id: 'r42_trahison', title: 'La Règle des deux', keep: true, if: s => r42G() && !!r42O().a,
  t: () => { const a = r42O().a; return a.g === 'F' ? `Ton apprentie ${a.n} allume sa lame rouge dans ton dos. La Règle des deux s'accomplit : elle veut ta place.` : `Ton apprenti ${a.n} allume sa lame rouge dans ton dos. La Règle des deux s'accomplit : il veut ta place.`; },
  c: [['Te battre', () => { const o = r42O(), a = o.a; if (chance(Math.min(.85, .45 + (r42Force() - a.lvl) / 80))) { o.a = null; S.p.sp.rep = clamp(S.p.sp.rep + 5); return [a.g === 'F' ? 'Tu brises sa lame d\'un seul coup. Ton apprentie s\'enfuit dans la nuit. Tu as gagné, mais te voilà sans personne.' : 'Tu brises sa lame d\'un seul coup. Ton apprenti s\'enfuit dans la nuit. Tu as gagné, mais te voilà sans personne.', 'big']; } die('de la main de ton propre apprenti, comme le veut la Règle des deux.'); return ['…', 'x']; }],
    ['Lui tendre la main', () => { const o = r42O(), s = S.p.sp; if (chance(.3)) { o.a.dark = 0; s.ombre = 30; S.p.flags.r33chute = 0; fx({ happy: 15 }); return [o.a.g === 'F' ? 'Tu éteins ta lame. « Arrêtons ça. » Ton apprentie hésite, longtemps, puis éteint la sienne. Vous quittez l\'Abîme ensemble.' : 'Tu éteins ta lame. « Arrêtons ça. » Ton apprenti hésite, longtemps, puis éteint la sienne. Vous quittez l\'Abîme ensemble.', 'big']; } die('en tendant la main à ton apprenti, qui ne l\'a pas prise.'); return ['…', 'x']; }]] });
ev({ id: 'r42_regle', title: 'Défier ton maître', keep: true, if: s => r42G() && !!(r42O().sm && r42O().sm.al),
  t: () => { const m = r42O().sm; return m.g === 'F' ? `Ta maîtresse ${m.n} te tourne le dos, dans la salle du trône. C'est le moment. Selon la Règle des deux, l'apprenti doit un jour détruire son maître.` : `Ton maître ${m.n} te tourne le dos, dans la salle du trône. C'est le moment. Selon la Règle des deux, l'apprenti doit un jour détruire son maître.`; },
  c: [['Attaquer', () => { const o = r42O(), s = S.p.sp; if (chance(Math.min(.85, .3 + r42Force() / 120))) { o.sm.al = 0; o.smd = 1; s.rep = Math.max(s.rep, 80); s.ombre = clamp(s.ombre + 10); fx({ happy: 10 }); say(o.sm.g === 'F' ? 'Ta lame traverse la nuit. Ta maîtresse tombe en souriant : « Enfin. »' : 'Ta lame traverse la nuit. Ton maître tombe en souriant : « Enfin. »', 'big', 'Galaxie'); return [G('Tu es désormais le Seigneur Noir de l\'Abîme. Il te faudra un apprenti. Et un jour, il te trahira.', 'Tu es désormais la Dame Noire de l\'Abîme. Il te faudra une apprentie. Et un jour, elle te trahira.'), 'big']; } fx({ health: -30 }); return [r42O().sm.g === 'F' ? 'Ta maîtresse se retourne avant même que ta lame soit allumée. Elle te frappe, puis te laisse vivre. « Pas encore. »' : 'Ton maître se retourne avant même que ta lame soit allumée. Il te frappe, puis te laisse vivre. « Pas encore. »', 'b']; }],
    ['Attendre encore', () => [r42O().sm.g === 'F' ? 'Tu attends. Ta maîtresse le sait, et sourit.' : 'Tu attends. Ton maître le sait, et sourit.', 'n']]] });
ev({ id: 'r42_redemption', title: 'Une main tendue', keep: true, if: s => r42G() && r42Dark(),
  t: () => 'Ton propre enfant vient te trouver, seul, sans arme. « Je sais qu\'il reste du bien en toi. Reviens. »',
  c: [['Éteindre ta lame', () => { const s = S.p.sp; s.ombre = 20; S.p.flags.r33chute = 0; S.p.flags.r42red = 1; r42O().col = 'blanche'; fx({ happy: 20 }); return ['Tu éteins ta lame rouge, pour toujours. Tes mains tremblent. Ton enfant te serre dans ses bras. La lumière revient, doucement.', 'big']; }],
    ['Le repousser', () => { S.p.sp.ombre = clamp(S.p.sp.ombre + 5); fx({ happy: -10 }); return ['Tu le repousses. Il part en pleurant. Cette nuit-là, pour la première fois depuis des années, tu ne dors pas.', 'b']; }]] });

/* ---------- Le menu ---------- */
r33Menu = (orig => () => {
  const L = orig(), p = S.p, s = p.sp; if (!r42G()) return L;
  const o = r42O(), d = r42Dark(), E = r39E(), rk = r33Rank();
  const i = L.findIndex(it => it.n === 'Construire ta lame-lumière'); if (i >= 0) { const run = L[i].run; L[i].run = () => { const r = run(); queue('r42_lame'); return r; }; }
  L.push({ n: d ? 'Jauge de l\'Éther : côté obscur' : 'Jauge de l\'Éther : côté lumineux', d: `Lumière ${100 - s.ombre} · Obscurité ${s.ombre}`, run: () => [s.ombre >= 60 ? 'L\'Abîme coule dans tes veines. La lumière n\'est plus qu\'un souvenir lointain.' : s.ombre >= 40 ? 'Tu marches sur une ligne fine. Un pas de travers, et l\'Abîme t\'avale.' : 'La lumière te guide. Pour l\'instant.', 'x'] });
  const nx = r42Pow();
  if (p.age >= 10) L.push({ n: nx ? `Apprendre un pouvoir : ${nx[1]}` : 'Perfectionner tes pouvoirs', d: o.pw.length ? `${o.pw.length} pouvoir(s) maîtrisé(s)` : 'Aucun pouvoir pour l\'instant', run: () => { if (lim('r42pow', 1)) return ['Ton esprit a besoin de repos.', 'x']; if (!nx) { s.eth = clamp(s.eth + 2); return ['Tu affines ce que tu sais déjà. Aucun nouveau pouvoir ne se révèle, il te faut plus de sensibilité à l\'Éther.', 'n']; } if (chance(.55 + s.eth / 300)) { o.pw.push(nx[0]); if (nx[3] === 1) s.ombre = clamp(s.ombre + 6); return [{ pousse: 'Tu repousses un rocher sans le toucher. Puis ton maître. Pardon.', saut: 'Tu bondis jusqu\'au toit du Temple. Pour redescendre, c\'est une autre histoire.', esprit: '« Tu vas me laisser passer. » Le garde te laisse passer. Tu te sens un peu coupable.', soin: 'Tu poses la main sur une plaie. Elle se referme. Tu pleures de joie, en silence.', vision: 'Tu fermes les yeux et tu vois demain. Ce n\'est pas toujours une bonne nouvelle.', bouclier: 'Une bulle d\'Éther t\'entoure. Les tirs de blaster rebondissent dessus comme des gouttes de pluie.', poigne: 'Tu serres le poing, et l\'objet à l\'autre bout de la pièce se froisse. Tu aimes cette sensation. C\'est ça, le problème.', eclair: 'Des éclairs jaillissent de tes doigts. Ils sentent le métal brûlé. Ta colère n\'a jamais été aussi utile.', drain: 'Tu aspires la force d\'une plante. Elle se fane. Toi, tu te sens jeune. Terriblement jeune.' }[nx[0]], 'big']; } return ['Tu essaies des heures. Rien. L\'Éther se moque un peu de toi aujourd\'hui.', 'b']; } });
  if (s.lame) L.push({ n: 'Duel à la lame-lumière', d: o.st ? `${R42_STYLE[o.st]} · ${o.d[0]} victoire(s)` : `${o.d[0]} victoire(s)`, danger: 1, run: () => { if (lim('r42duel', 1)) return ['Ton bras a besoin de repos. Ta lame aussi.', 'x']; if (!o.st) queue('r42_lame'); queue('r42_duel'); return ['', 'q']; } });
  if (!d && rk >= 1) L.push({ n: 'Passer les Épreuves du Temple', d: E === 2 ? 'Dans un Temple caché' : E === 3 ? 'Dans les ruines du Temple' : 'Monter en grade dans l\'Ordre', run: () => { if (lim('r42ep', 1)) return ['Les Maîtres ne font passer qu\'une épreuve par an.', 'x']; queue('r42_epreuve'); return ['', 'q']; } });
  if (!d && rk >= 3 && E !== 3) L.push({ n: E === 2 ? 'Siéger au Conseil caché' : 'Siéger au Conseil de l\'Ordre', d: 'Les grandes décisions de l\'Ordre', run: () => { if (lim('r42cons', 1)) return ['Le Conseil ne se réunit qu\'une fois par an.', 'x']; queue('r42_conseil'); return ['', 'q']; } });
  if (!d && rk >= 3 && E === 3 && !o.ref) L.push({ n: 'Refonder l\'Ordre des Gardiens', d: 'Relever le Temple en ruines', run: () => { if (lim('r42ref', 1)) return ['Un rêve aussi grand ne se tente qu\'une fois par an.', 'x']; queue('r42_refonder'); return ['', 'q']; } });
  if (rk >= 3 && !o.a && p.age >= 25 && (!d || o.smd)) L.push({ n: 'Prendre un apprenti', d: d ? 'La Règle des deux' : 'Transmettre ce que tu sais', run: () => { queue('r42_apprenti'); return ['', 'q']; } });
  if (o.a) L.push({ n: `Former ${o.a.n}`, d: `Niveau ${o.a.lvl}/100`, run: () => { if (lim('r42form', 2)) return ['Ton apprenti a besoin de digérer tout ça.', 'x']; o.a.lvl = clamp(o.a.lvl + rnd(4, 9)); if (o.a.dark) s.ombre = clamp(s.ombre + 2); return [o.a.g === 'F' ? `Tu entraînes ${o.a.n} jusqu'à la nuit. Elle progresse vite. Elle te rappelle toi, à son âge.` : `Tu entraînes ${o.a.n} jusqu'à la nuit. Il progresse vite. Il te rappelle toi, à son âge.`, 'g']; } });
  if (d && o.sm && o.sm.al && rk >= 2) L.push({ n: 'Défier ton maître', d: 'La Règle des deux', danger: 1, run: () => { if (lim('r42regle', 1)) return ['Ton maître se méfie déjà. Attends ton heure.', 'x']; queue('r42_regle'); return ['', 'q']; } });
  return L;
})(r33Menu);

/* ---------- L'année ---------- */
function r42Year() {
  const p = S.p, s = p && p.sp; if (!r42G() || S.dead || p.prison || p.age < 8) return;
  const o = r42O(), E = r39E(), d = r42Dark();
  if (d && !o.sm && !o.smd) { const g = pick(['M', 'F']); o.sm = { n: r42Name(g), g, al: 1 }; say(g === 'F' ? `Une Dame de l'Abîme, ${o.sm.n}, sent ta chute et vient te chercher. « La Règle des deux : un maître, un élève. Désormais, tu m'appartiens. »` : `Un Seigneur de l'Abîme, ${o.sm.n}, sent ta chute et vient te chercher. « La Règle des deux : un maître, un élève. Désormais, tu m'appartiens. »`, 'big', 'Galaxie'); return; }
  if (d && o.col && o.col !== 'rouge') { queue('r42_rouge'); return; }
  if (!d && o.col === 'rouge' && s.ombre < 40) { o.col = 'blanche'; say('Ton cristal, purifié par des années de lumière, a changé de couleur. Ta lame-lumière brille désormais d\'un blanc pur.', 'big', 'Galaxie'); }
  if (o.a) { o.a.lvl = clamp(o.a.lvl + rnd(1, 4)); if (o.a.lvl >= 80 && !o.a.done) { o.a.done = 1; say(o.a.g === 'F' ? `${o.a.n} a fini sa formation. Elle part sur son propre chemin. Ta fierté est immense, plus que tu ne l'avoueras jamais.` : `${o.a.n} a fini sa formation. Il part sur son propre chemin. Ta fierté est immense, plus que tu ne l'avoueras jamais.`, 'big', 'Galaxie'); o.a = null; } }
  if (o.a && !o.a.dark && chance(o.a.fou ? .08 : .03)) { queue('r42_chute'); return; }
  if (o.a && (o.a.dark || d) && p.age >= 45 && chance(.08)) { queue('r42_trahison'); return; }
  if (d && p.age >= 40 && !p.flags.r42red && rels('kid').length && chance(.06)) { queue('r42_redemption'); return; }
  if (E === 2 && !d && p.age >= 14 && chance(.12)) { queue('r42_traque'); return; }
  if (o.m && o.m.al && p.age >= 22 && chance(E === 2 ? .1 : .04)) { queue('r42_mortmaitre'); return; }
  const L = [];
  if (o.m && o.m.al && p.age <= 25) L.push('r42_maitre');
  if (s.lame && p.age >= 14) L.push('r42_duel');
  if (L.length && chance(.3)) queue(pick(L));
}
r33Year = (orig => () => { orig(); r42Year(); })(r33Year);
powerRole = (orig => () => { const p = S.p, s = p && p.sp, o = s && s.eo; if (r42G() && o && o.ref && !r42Dark() && !p.job) return G('Fondateur du nouvel Ordre', 'Fondatrice du nouvel Ordre'); return orig(); })(powerRole);

/* ---------- Création : ta sensibilité à l'Éther (v6.15) ---------- */
const r42EthTxt = v => v >= 55 ? 'Sensible à l\'Éther : la Gardienne viendra te chercher à tes huit ans' : v >= 35 ? 'Un peu sensible : pas assez pour que l\'Ordre te repère' : 'Pas sensible à l\'Éther';
creatorNobleHtml = (orig => d => {
  let h = orig(d);
  if (d.uni === 'space') {
    if (d.eth == null) d.eth = rnd(5, 70);
    h += `<div class="idcard"><div class="head"><span>Sensibilité à l'Éther</span><span id="ethV">${d.eth}/100</span></div><div class="gs"><input type="range" id="fEth" min="0" max="100" step="1" value="${d.eth}"></div><p class="fine" id="ethT" style="margin-top:8px">${esc(r42EthTxt(d.eth))}</p></div>`;
  }
  return h;
})(creatorNobleHtml);
wireCreatorRoyal = (orig => (d, paint, keep) => {
  orig(d, paint, keep);
  const e = $('fEth'); if (e) e.oninput = () => { d.eth = +e.value; $('ethV').textContent = `${d.eth}/100`; $('ethT').textContent = r42EthTxt(d.eth); };
})(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'space') d.eth = rnd(5, 70); return d; })(randomDraft);
newLife = (orig => (o = {}) => { const r = orig(o); if (S.uni === 'space' && S.p.sp && !o.parents && typeof draft !== 'undefined' && draft && draft.uni === 'space' && draft.eth != null) S.p.sp.eth = clamp(draft.eth); return r; })(newLife);
