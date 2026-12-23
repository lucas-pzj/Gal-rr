/* ===== GALÈRE — événements (1/2) : scénarisés, enfance, ado ===== */
const EVENTS = [];
const EV = {};
function ev(o) { EV[o.id] = o; if (o.a) EVENTS.push(o); }

/* --- Scénarisés (jamais tirés au hasard) --- */
ev({ id: 'after_bac', title: 'Et maintenant ?',
  t: s => s.p.degree === 'bac' ? 'Le lycée, c\'est fini. Tes parents te regardent avec un mélange d\'espoir et de résignation. Tu fais quoi ?' : 'Sans le bac, les portes se ferment. Mais il en reste quelques-unes, un peu grinçantes.',
  c: [
    ['La fac', () => startSup('fac'), s => s.p.degree === 'bac'],
    ['École de commerce (12 000 €/an)', () => startSup('commerce'), s => s.p.degree === 'bac'],
    ['Médecine', () => startSup('medecine'), s => s.p.degree === 'bac' && s.p.flags.bac > 58],
    ['Une alternance', () => startSup('alternance')],
    ['Chercher un taf direct', () => ['Tu te lances dans la vie active. Va voir l\'onglet Taf.', 'n']],
    ['Glander chez tes parents', s => { fx({ happy: 8 }); rels('parent').forEach(r => r.rel = clamp(r.rel - 10)); return ['Tu as décidé de « prendre une année pour te trouver ». Tu es surtout sur le canapé.', 'n']; }]
  ] });
ev({ id: 'after_licence', title: 'Licence en poche',
  t: () => 'Tu as ta licence. Le marché du travail te fait un clin d\'œil inquiétant. On continue ?',
  c: [['Enchaîner un master', () => startSup('master')], ['Entrer dans la vie active', () => ['Fini les études. Bienvenue chez les adultes, c\'est nul.', 'n']]] });
ev({ id: 'retire', title: 'La retraite',
  t: s => `Tu as ${s.p.age} ans. Ton patron te regarde avec insistance à chaque réunion. La retraite te tend les bras.`,
  c: [
    ['Prendre ta retraite', s => { const p = s.p; p.pension = Math.round(p.job.salary * 0.5); p.job = null; p.retired = true; fx({ happy: 15 }); return [`Retraite ! Pot de départ avec chips premier prix. Pension : ${fmt(p.pension)} par an.`, 'g']; }],
    ['Continuer à bosser', () => { fx({ happy: -5 }); return ['Tu continues. Tes collègues ont arrêté d\'organiser des pots pour toi.', 'n']; }]
  ] });
/* L'événement date_app lui-même est défini dans events_era.js (version unique, adaptée à toutes les époques). */
const DATE_BIOS = ['Passionné·e de voyages et de brunchs', 'Je cherche pas un plan cul (je cherche un plan cul)', 'Entrepreneur·se dans la crypto', '1m80 parce que apparemment ça compte', 'Ici pour me faire des amis lol', 'Fan de Koh-Lanta et de randonnée', 'Mon chat passe avant toi'];

/* --- Enfance --- */
ev({ id: 'kidfact', a: [2, 7], w: 4, auto: () => [pick([
  'Tu as mangé du sable au parc. Délicieux, selon toi.', 'Tu as dessiné sur le mur du salon au feutre indélébile. Une œuvre.',
  'Tu as demandé à une dame dans le bus pourquoi elle était grosse.', 'Tu as mis le chat dans la machine à laver. Il va bien. Il te hait.',
  famXmas() ? 'Tu as appris un gros mot à la télé et tu l\'as répété au repas de Noël.' : 'Tu as appris un gros mot à la télé et tu l\'as répété au grand repas de famille.', 'Tu as fait une crise de 40 minutes parce que ton yaourt était « trop blanc ».']), 'n'] });
ev({ id: 'tooth', a: [6, 8], once: true, auto: () => { if (chance(.5)) { fx({ money: 2 }); return [`La petite souris t'a laissé ${fmt(2)}. L'inflation, ça la touche pas.`, 'g']; } return ['La petite souris n\'est pas passée. Tes parents ont « oublié ».', 'b']; } });
ev({ id: 'santa', a: [6, 9], once: true, title: 'Révélation', if: () => famXmas(),
  init: () => npc(null, 9, 13), t: (s, c) => ag(c, `Ton cousin ${c.first} t'annonce, très fier, que le Père Noël n'existe pas.`, `Ta cousine ${c.first} t'annonce, très fière, que le Père Noël n'existe pas.`),
  c: [
    ['Pleurer toutes les larmes de ton corps', () => { fx({ happy: -10 }); return ['Tu as pleuré si fort que la voisine a appelé pour demander si tout allait bien.', 'b']; }],
    ['Lui mettre un coup de pied', () => { fx({ happy: 4 }); return ['Coup de pied dans le tibia. Tu as été puni·e mais ça valait le coup.', 'n']; }],
    ['Revendre l\'info aux petits de la cour', () => { fx({ money: 8, smarts: 2 }); return ['Tu as vendu le secret 50 centimes par tête. Un génie du commerce est né.', 'g']; }]
  ] });
ev({ id: 'bully', a: [6, 15], w: 3, title: 'Le caïd de la cour',
  init: () => npc('M', 8, 15), t: (s, c) => `${c.first}, le caïd de ta classe, te pique ton goûter tous les jours depuis deux semaines. Aujourd'hui c'est ton Kinder Délice.`,
  c: [
    ['Lui coller une baffe', (s, c) => { if (chance(.45)) { fx({ happy: 10 }); return [`${c.first} a pleuré devant toute la cour. Respect éternel.`, 'g']; } fx({ health: -8, happy: -6 }); return [`${c.first} t'a démonté·e. Tu as goûté au bitume.`, 'b']; }],
    ['Le dire à la maîtresse', () => { if (chance(.5)) { fx({ happy: 3 }); return ['La maîtresse l\'a puni. Tu as gagné, mais à quel prix.', 'n']; } fx({ happy: -6 }); return ['La maîtresse a dit « réglez ça entre vous ». Merci du soutien.', 'b']; }],
    ['Lui donner ton goûter, pour toujours', () => { fx({ happy: -5 }); return ['Tu as accepté ton destin. Tu manges des tartines sèches en silence.', 'b']; }]
  ] });
ev({ id: 'petask', a: [5, 12], once: true, title: 'Le rêve',
  t: () => 'Tu veux absolument un animal. Tu as fait un PowerPoint pour convaincre tes parents.',
  c: [
    ['Supplier pour un chien', () => { if (chance(.5)) { addRel({ type: 'pet', species: 'Chien', gender: 'M', first: pick(PET_NAMES), last: '', age: 0, rel: 90 }); fx({ happy: 15 }); return ['Ils ont cédé ! Un chiot qui fait pipi partout.', 'g']; } fx({ happy: -8 }); return ['Refusé. « Tu vas pas t\'en occuper. » Ils ont raison.', 'b']; }],
    ['Te contenter d\'un poisson rouge', () => { addRel({ type: 'pet', species: 'Poisson rouge', gender: 'M', first: pick(PET_NAMES), last: '', age: 0, rel: 60 }); fx({ happy: 4 }); return ['Un poisson rouge. Il a l\'air déçu de te voir aussi.', 'n']; }]
  ] });
ev({ id: 'divorce', a: [3, 16], once: true, w: 1, if: s => rels('parent').length === 2, auto: () => { fx({ happy: -15 }); return [famXmas() ? 'Tes parents divorcent. Tu as désormais deux Noëls et deux fois plus de disputes.' : 'Tes parents divorcent. Tu as désormais deux maisons et deux fois plus de disputes.', 'b']; } });
ev({ id: 'fam_elargie', a: [4, 10], once: true, w: 4, if: s => rels('parent').length >= 1 && !s.p.flags.famEl, auto: () => { genExtendedFamily(); return null; } });
ev({ id: 'classtrip', a: [8, 14], w: 2, title: 'Classe verte',
  t: () => 'Classe verte dans le Jura. Le dortoir sent les pieds. Ce soir, tout le monde complote.',
  c: [
    ['Faire le mur avec les autres', () => { if (chance(.6)) { fx({ happy: 10 }); return ['Bataille de polochons historique. On en parlera encore à ton mariage.', 'g']; } fx({ happy: -5 }); return ['Le prof vous a chopés. Retour anticipé et lettre aux parents.', 'b']; }],
    ['Dormir comme un·e sage', () => { fx({ health: 3 }); return ['Tu as dormi. Quelqu\'un t\'a dessiné une moustache au feutre.', 'n']; }],
    ['Balancer les autres au prof', () => { fx({ happy: -4, smarts: 1 }); return ['Le prof t\'a remercié·e. Plus personne ne te parle. Plus jamais.', 'b']; }]
  ] });
ev({ id: 'school_kid', a: [6, 17], w: 2, if: s => !!s.p.school, auto: s => { const g = s.p.school.grades; return g > 70 ? [pick(['Bulletin : « Élève brillant·e. » Ta mère l\'a encadré.', 'Félicitations du conseil de classe. Les autres te détestent.']), 'g'] : g < 35 ? [pick(['Bulletin : « Ne fait rien, mais le fait bien. »', 'Le prof a écrit « catastrophe » en rouge et l\'a souligné deux fois.']), 'b'] : ['Bulletin : « Peut mieux faire. » Comme chaque année.', 'n']; } });

/* --- Ado --- */
ev({ id: 'acne', a: [12, 17], once: true, auto: () => { fx({ looks: -rnd(3, 8), happy: -4 }); return ['Ton visage est un champ de boutons. Tu as un nom : la Pizza.', 'b']; } });
ev({ id: 'phone', a: [11, 14], once: true, title: 'Le téléphone',
  t: () => 'Tout le monde a un téléphone sauf toi. Tu vis dans une grotte, socialement.',
  c: [
    ['Exiger le dernier iPhone', s => { if (s.p.wealth >= 2 || chance(.2)) { fx({ happy: 12 }); return ['iPhone obtenu. Tu as maintenant 400 notifications par jour.', 'g']; } fx({ happy: -6 }); return ['Tes parents ont ri, puis t\'ont donné un vieux Nokia.', 'b']; }],
    ['Accepter le vieux Samsung de ton oncle', () => { fx({ happy: 3 }); return ['Écran fissuré, batterie de 8 minutes. Mais c\'est un téléphone.', 'n']; }]
  ] });
ev({ id: 'teenparty', a: [14, 17], w: 3, title: 'Soirée sans parents',
  init: () => npc(null, 14, 17), t: (s, c) => `${c.first} organise une soirée : ses parents sont à Center Parcs. Il y aura « de l'alcool et des gens ».`,
  c: [
    ['Y aller et tout donner', () => { const x = R(); if (x < .25) { fx({ health: -8, happy: -4 }); return ['Tu as vomi dans un pot de fleurs. Une vidéo circule.', 'b']; } fx({ happy: 10 }); return ['Soirée de légende. Tu as dansé sur la table basse, elle a cédé.', 'g']; }],
    ['Rester réviser', () => { fx({ smarts: 2, happy: -3 }); if (S.p.school) S.p.school.grades = clamp(S.p.school.grades + 4); return ['Tu as révisé. Tu as raté la soirée de l\'année. Ton 14/20 ne t\'aime pas en retour.', 'n']; }],
    ['Prévenir ses parents', (s, c) => { fx({ happy: -2 }); return [`Soirée annulée. ${c.first} sait que c'est toi. Dors avec un œil ouvert.`, 'b']; }]
  ] });
ev({ id: 'cheat', a: [12, 17], w: 2, if: s => !!s.p.school, title: 'Le contrôle',
  init: () => npc(null, 12, 17), t: (s, c) => `${c.first} a les réponses du contrôle de maths. Prix : ${fmt(10)}, ou ton âme.`,
  c: [
    ['Acheter les réponses', s => { if (chance(.7)) { s.p.school.grades = clamp(s.p.school.grades + 10); return ['18/20. Le prof te regarde bizarrement.', 'g']; } s.p.school.grades = clamp(s.p.school.grades - 10); return ['C\'étaient les réponses d\'un autre contrôle. 2/20.', 'b']; }],
    ['Réviser comme un·e honnête citoyen·ne', s => { s.p.school.grades = clamp(s.p.school.grades + rnd(-2, 6)); fx({ smarts: 1 }); return ['Tu as révisé. Note correcte. La vertu, c\'est surfait mais ça marche.', 'n']; }],
    ['Le dénoncer', () => { fx({ happy: -3 }); return ['Il est exclu trois jours. Tu as un nouvel ennemi juré.', 'n']; }]
  ] });
ev({ id: 'dropout', a: [16, 17], once: true, if: s => s.p.school?.stage === 'lycée' && s.p.school.grades < 45, title: 'Lâcher l\'école ?',
  t: () => 'Tes notes sont dans le ravin. Un pote t\'explique qu\'il gagne « genre trop d\'argent » sans le bac.',
  c: [
    ['Lâcher les cours', s => { s.p.school = null; fx({ happy: 8 }); return ['Tu as quitté le lycée. Liberté ! Enfin, chômage.', 'b']; }],
    ['T\'accrocher', s => { s.p.school.grades = clamp(s.p.school.grades + 8); fx({ happy: -3 }); return ['Tu t\'accroches. Tu sens que ça va le faire. Ou pas.', 'n']; }]
  ] });
ev({ id: 'fight', a: [12, 17], w: 2, title: 'Baston au portail',
  init: () => npc(null, 12, 18), t: (s, c) => `${c.first} t'attend devant le portail. Il paraît que tu as « mal regardé ». Toute l'école est là, téléphones levés.`,
  c: [
    ['Se battre', (s, c) => { if (chance(.5 + (s.p.st.health - 60) / 200)) { fx({ happy: 10 }); return [`Victoire. ${c.first} est reparti${ag(c, '', 'e')} en pleurant. La vidéo fait 30 000 vues.`, 'g']; } fx({ health: -12, happy: -8 }); return ['Défaite humiliante. Tu es devenu·e un meme.', 'b']; }],
    ['S\'excuser platement', () => { fx({ happy: -5 }); return ['Tu t\'es excusé·e. Ta réputation est morte, mais pas toi.', 'n']; }],
    ['Courir. Très vite.', () => { fx({ health: 2 }); return ['Tu as couru 3 km. Record personnel. Ta dignité est restée au portail.', 'n']; }]
  ] });
ev({ id: 'viral', a: [13, 35], w: 2, title: 'Ta vidéo',
  t: () => 'Tu as filmé une vidéo débile pour TikTok. Tu hésites à la poster.',
  c: [
    ['La poster', () => { const x = R(); if (x < .15) { fx({ happy: 20, money: rnd(100, 3000) }); return ['VIRALE. 2 millions de vues. Des marques t\'écrivent.', 'big']; } if (x < .45) { fx({ happy: -10 }); return ['Bad buzz. Des inconnus te traitent de « gênance ambulante ».', 'b']; } return ['14 vues. Dont ta mère, 6 fois.', 'n']; }],
    ['La supprimer', () => ['Sage décision. Personne ne le saura jamais.', 'n']]
  ] });
ev({ id: 'permis', a: [17, 30], once: true, w: 4, title: 'Le permis', if: s => !s.p.flags.permis,
  t: () => 'Le jour du permis. L\'inspecteur a l\'air de détester sa vie, et la tienne.',
  c: [
    ['Le passer normalement', s => { if (chance(.5 + (s.p.st.smarts - 50) / 200)) { s.p.flags.permis = 1; fx({ happy: 10 }); return ['Permis obtenu ! Tu as calé deux fois mais l\'inspecteur avait faim.', 'g']; } s.p.flags['ev_permis'] = 0; fx({ happy: -8 }); return ['Recalé·e. Tu as grillé un stop devant une école.', 'b']; }],
    [() => `Soudoyer l'inspecteur (${fmt(500)})`, s => { if (s.p.money < 500) return [`Tu n'as pas ${fmt(500)}. Tu as proposé ${yearNow() >= 1967 ? 'un Twix' : 'un sucre d\'orge'}.`, 'b']; fx({ money: -500 }); if (chance(.8)) { s.p.flags.permis = 1; return [s.p.country === 'FR' ? 'Il a pris l\'enveloppe. Permis obtenu. La France.' : 'Il a pris l\'enveloppe. Permis obtenu.', 'g']; } return goToJail(.3, 'L\'inspecteur était un flic infiltré.'); }]
  ] });
