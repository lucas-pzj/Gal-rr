/* ===== GALÈRE — événements (2/2) : adulte, vieux, prison ===== */
ev({ id: 'leavehome', a: [19, 35], w: 5, if: s => s.p.home === 'parents' && !s.p.school, title: 'Dehors',
  t: s => `Tu as ${s.p.age} ans et tu vis encore chez tes parents. Ce matin, ta valise était devant la porte. Avec un mot : « Bon courage ».`,
  c: [
    ['Prendre une coloc', s => { s.p.home = 'loc'; fx({ happy: 6 }); return ['Coloc avec deux inconnus. L\'un mange ton fromage, l\'autre joue du djembé.', 'n']; }],
    ['Vivre dans un van', s => { s.p.home = 'van'; fx({ happy: 3, health: -3 }); return ['Tu vis dans un Trafic aménagé. Tu dis « vanlife » pour que ça sonne bien.', 'n']; }],
    ['Négocier pour rester', s => { if (chance(.4)) { rels('parent').forEach(r => r.rel = clamp(r.rel - 10)); return ['Ils ont cédé. Tu fais la vaisselle en guise de loyer.', 'n']; } s.p.home = 'loc'; fx({ happy: -8 }); return ['Négociation ratée. Tu dors sur le canapé d\'un pote, puis tu trouves un studio miteux.', 'b']; }]
  ] });
ev({ id: 'propose', a: [20, 60], w: 3, if: s => { const l = partner(); return l && l.type === 'lover' && l.yrs >= 2 && l.rel > 55; }, title: 'Le genou à terre',
  init: () => ({ id: partner().id }), t: () => { const l = partner(); return `${l.first} a mis un genou à terre au milieu du Buffalo Grill. Tout le monde vous regarde. Une bague brille.`; },
  c: [
    ['Oui !', () => { const l = partner(); l.type = 'spouse'; fx({ happy: 20 }); return [`Fiançailles puis mariage avec ${l.first}. Ton oncle a fait un discours gênant.`, 'big']; }],
    ['Non', () => { const l = partner(); l.type = 'ex'; l.rel = clamp(l.rel - 50); fx({ happy: -8 }); return [`${l.first} est sorti${ag(l, '', 'e')} en courant. Le serveur a gardé la bague.`, 'b']; }]
  ] });
ev({ id: 'baby', a: [20, 44], w: 2, if: s => !!partner() && !s.p.preg && rels('kid').length < 6 && (partner().gender !== s.p.gender || yearNow() >= 2013), title: 'Nouvelle',
  t: () => { const l = partner(); return l.gender === S.p.gender ? `${l.first} veut adopter un enfant. Le dossier est prêt, il manque ta signature.` : `${l.first} te regarde avec un test de grossesse à la main. Il est positif.`; },
  c: [
    ['Accueillir le bébé', () => { const l = partner(), ad = l.gender === S.p.gender; startPreg(l, ad); fx({ happy: 10 }); return [ad ? 'Adoption lancée : l\'enfant arrive dans 6 mois. Tu achètes déjà des bodies.' : 'Un bébé arrive dans 9 mois. Tu ne dormiras plus jamais.', 'big']; }],
    ['Paniquer et fuir', () => { const l = partner(); l.type = 'ex'; l.rel = clamp(l.rel - 60); fx({ happy: -10 }); return [`Tu as fui à Andorre pendant 3 semaines. ${l.first} t'a quitté${G('', 'e')}.`, 'b']; }]
  ] });
ev({ id: 'cheated', a: [20, 75], w: 1, if: s => !!partner(), title: 'Trahison',
  init: () => npc(null, 20, 50), t: (s, c) => `Tu as vu un message sur le téléphone de ${partner().first}. De la part de « ${c.first} Boulot ». Avec des cœurs.`,
  c: [
    ['Tout casser', () => { const l = partner(); l.type = 'ex'; l.rel = 5; fx({ happy: -12 }); return [`Tu as jeté ses affaires par la fenêtre. Sa PS5 n'a pas survécu. C'est fini avec ${l.first}.`, 'b']; }],
    ['Pardonner', () => { const l = partner(); l.rel = clamp(l.rel - 15); fx({ happy: -8 }); return ['Tu pardonnes. Tu regardes son téléphone tous les soirs maintenant.', 'n']; }],
    ['Faire semblant de rien', () => { fx({ happy: -12 }); return ['Tu souris. À l\'intérieur, tu hurles.', 'b']; }]
  ] });
ev({ id: 'coworker', a: [20, 64], w: 1, if: s => !!s.p.job, title: 'À la machine à café',
  init: s => npc(s.p.pref === 'B' ? null : (s.p.pref || (s.p.gender === 'M' ? 'F' : 'M')), 22, 55), t: (s, c) => `${c.first}, de la compta, te fait clairement du charme à la machine à café.`,
  c: [
    ['Tenter ta chance', (s, c) => {
      if (!chance(.45)) { fx({ happy: -6 }); if (s.p.job) s.p.job.perf = clamp(s.p.job.perf - 10); return [`Râteau. Tout l'open space est au courant. Même le stagiaire.`, 'b']; }
      const old = partner(); if (old) { old.type = 'ex'; old.rel = clamp(old.rel - 50); }
      addRel({ type: 'lover', gender: c.gender, first: c.first, last: c.last, age: c.age, rel: 65 }); s.p.lovers++; fx({ happy: 10 });
      return [`Toi et ${c.first}, c'est officiel.${old ? ` ${old.first} a trouvé ses affaires dans des sacs Ikea.` : ''}`, 'g'];
    }],
    ['Rester pro', () => ['Tu restes pro. Tu parles météo. C\'est triste mais sûr.', 'n']]
  ] });
ev({ id: 'tax', a: [22, 80], w: 1, if: s => !!s.p.job && s.p.money > 2000, auto: s => { const m = Math.round(s.p.money * rnd(5, 15) / 100); fx({ money: -m, happy: -5 }); return [`Redressement fiscal : ${fmt(m)}. Ta déclaration « approximative » n'est pas passée.`, 'b']; } });
ev({ id: 'wedding', a: [22, 50], w: 2, title: 'Faire-part',
  init: () => npc(null, 22, 45), t: (s, c) => `${c.first}, un·e pote du lycée, se marie. Liste de mariage : un voyage à Bali. Participation conseillée : ${fmt(150)}.`,
  c: [
    [() => `Y aller et participer (${fmt(150)})`, s => { if (s.p.money < 150) return [`Tu as mis ${fmt(5)} et un mot gentil. Personne n'a été dupe.`, 'b']; fx({ money: -150, happy: 8 }); return ['Mariage génial. Tu as dansé la chenille et pleuré pendant les discours.', 'g']; }],
    ['Prétexter une gastro', () => { fx({ happy: 2 }); return ['Tu as évité le mariage. Tu as vu les photos. Ça avait l\'air super, en fait.', 'n']; }]
  ] });
ev({ id: 'crypto', a: [18, 65], w: 2, title: 'Opportunité',
  init: () => npc('M', 20, 40), t: (s, c) => `${c.first}, ton pote qui porte des lunettes de soleil en intérieur, te parle du $KEBABCOIN. « Ça va x100, frérot. »`,
  c: [
    ['Investir 1 000 €', s => crypto(s, 1000)], ['Investir 10 000 €', s => crypto(s, 10000)],
    ['Refuser poliment', () => ['Tu as refusé. Il t\'a traité de « boomer ».', 'n']]
  ] });
function crypto(s, m) {
  if (s.p.money < m) return ['Tu n\'as pas cet argent. Il t\'a proposé un crédit. Tu as fui.', 'b'];
  fx({ money: -m });
  if (chance(.15)) { const g = m * rnd(5, 40); fx({ money: g, happy: 20 }); return [`Le $KEBABCOIN a explosé. Tu revends pour ${fmt(g)}. Tu dis « to the moon » maintenant.`, 'big']; }
  fx({ happy: -10 }); return ['Le $KEBABCOIN vaut 0. Le fondateur est aux Bahamas avec ton argent.', 'b'];
}
ev({ id: 'mlm', a: [20, 60], w: 1, title: 'Une ancienne camarade',
  init: () => npc('F', 20, 50), t: (s, c) => `${c.first}, perdue de vue depuis le collège, t'écrit : « Coucou toi !! Ça te dirait d'être ta propre patronne ? »`,
  c: [
    ['Rejoindre le « business »', s => { const m = Math.min(Math.max(s.p.money, 0), 800); fx({ money: -m, happy: -6 }); return [`Tu as acheté ${fmt(m)} de compléments alimentaires. Tu en as vendu un. À ta mère.`, 'b']; }],
    ['Bloquer', () => ['Bloquée. Elle t\'a ajouté sur un autre compte.', 'n']]
  ] });
ev({ id: 'wallet', a: [8, 90], w: 2, title: 'Trouvaille',
  t: () => `Tu trouves un portefeuille par terre. Dedans : ${fmt(240)} et la photo d'un chat.`,
  c: [
    ['Le rendre au commissariat', () => { fx({ happy: 5 }); return ['Tu l\'as rendu. Le policier t\'a regardé comme une licorne.', 'g']; }],
    ['Garder l\'argent', () => { fx({ money: 240 }); return [`${fmt(240)} de plus. Le chat de la photo te juge.`, 'n']; }]
  ] });
ev({ id: 'mugging', a: [16, 85], w: 1, if: s => s.p.prison === 0, title: 'Mauvaise rencontre',
  t: () => 'Dans une ruelle, un type te bloque le passage : « Ton téléphone, ton portefeuille. »',
  c: [
    ['Obéir', s => { const m = Math.min(Math.max(s.p.money, 0), rnd(20, 300)); fx({ money: -m, happy: -6 }); return ['Il est parti avec ton téléphone. Et ta dignité.', 'b']; }],
    ['Se battre', s => { if (chance(.4 + (s.p.st.health - 60) / 200)) { fx({ happy: 12 }); return ['Tu l\'as mis KO. Un passant a applaudi.', 'g']; } fx({ health: -20, happy: -8 }); return ['Mauvaise idée. Trois jours à l\'hôpital.', 'b']; }],
    ['Hurler comme un·e malade', () => { if (chance(.6)) return ['Il a eu peur et s\'est enfui. Tes cordes vocales aussi.', 'g']; fx({ health: -6 }); return ['Il n\'a pas eu peur. Tu as pris une claque en plus.', 'b']; }]
  ] });
ev({ id: 'afterwork', a: [20, 64], w: 2, if: s => !!s.p.job, title: 'Soirée d\'entreprise',
  t: () => 'Séminaire d\'entreprise à Center Parcs. Open bar. Le DRH est déjà sur la piste.',
  c: [
    ['Boire comme si demain n\'existait pas', s => { if (chance(.4)) { s.p.job.perf = clamp(s.p.job.perf - 25); fx({ happy: 5 }); return ['Tu as dit au patron ce que tu pensais vraiment de lui. Ambiance glaciale lundi.', 'b']; } fx({ happy: 10 }); s.p.job.perf = clamp(s.p.job.perf + 5); return ['Tu as mis le feu au karaoké. Le patron t\'adore.', 'g']; }],
    ['Rester sobre et réseauter', s => { s.p.job.perf = clamp(s.p.job.perf + 8); fx({ happy: -2 }); return ['Tu as parlé de KPI toute la soirée. Promotion en vue, âme en moins.', 'n']; }]
  ] });
ev({ id: 'burnout', a: [25, 62], w: 1, if: s => s.p.job && s.p.job.perf > 60, auto: s => { fx({ health: -10, happy: -15 }); return ['Burn-out. Tu as pleuré devant l\'imprimante. Arrêt maladie de 3 mois.', 'b']; } });
ev({ id: 'midlife', a: [40, 55], once: true, title: 'Crise de la quarantaine',
  t: () => 'Tu te regardes dans le miroir. Qui est ce vieux truc ? Il faut faire quelque chose.',
  c: [
    [() => `Acheter une moto (${fmt(15000)})`, s => { if (s.p.money < 15000) return ['Pas les moyens. Tu as acheté un blouson en cuir. C\'est pareil.', 'n']; fx({ money: -15000, happy: 12 }); addAsset({ k: 'car', n: 'Harley de la crise de la quarantaine', value: 15000 }); return ['Harley achetée. Tu dis « bécane » maintenant.', 'g']; }],
    ['Te faire tatouer un loup', () => { fx({ happy: 6, looks: -3 }); return ['Un loup qui hurle à la lune. Sur le mollet. Il ressemble à un chihuahua.', 'n']; }],
    ['Tout plaquer pour élever des chèvres', s => { s.p.job = null; fx({ happy: 15 }); return ['Tu élèves des chèvres dans le Larzac. Tu as jamais été aussi heureux·se.', 'g']; }]
  ] });
ev({ id: 'reunion', a: [28, 60], w: 1, title: 'Soirée des anciens',
  t: () => 'Soirée des 10 ans du lycée. Tout le monde va comparer sa vie.',
  c: [
    ['Y aller et mentir sur ta vie', s => { fx({ happy: 6 }); return ['Tu as dit que tu étais « dans la tech, à Dubaï ». Personne n\'a vérifié.', 'n']; }],
    ['Y aller et assumer', s => { const ok = s.p.job && s.p.job.salary > 40000; fx({ happy: ok ? 10 : -6 }); return ok ? ['Tu as écrasé tout le monde. Ton ex était là. Victoire.', 'g'] : ['Tout le monde a mieux réussi que toi. Même le mec qui mangeait de la colle.', 'b']; }],
    ['Rester chez toi', () => ['Tu as stalké les photos sur Facebook toute la soirée.', 'n']]
  ] });
ev({ id: 'kidtrouble', a: [25, 80], w: 2, if: s => rels('kid').some(k => k.age >= 6 && k.age <= 17), title: 'Appel de l\'école',
  init: () => ({ id: pick(rels('kid').filter(k => k.age >= 6 && k.age <= 17)).id }),
  t: (s, c) => { const k = s.p.rels.find(r => r.id === c.id); return `L'école appelle : ${k.first} a ${pick(['vendu des Pokémon contrefaits dans la cour', 'repeint les toilettes en bleu', 'traité la prof de « boomeuse »', 'organisé un tournoi de poker clandestin'])}.`; },
  c: [
    ['L\'engueuler', (s, c) => { const k = s.p.rels.find(r => r.id === c.id); k.rel = clamp(k.rel - 10); return [`Tu as crié. ${k.first} a levé les yeux au ciel et mis ses écouteurs.`, 'n']; }],
    ['Le défendre devant la directrice', (s, c) => { const k = s.p.rels.find(r => r.id === c.id); k.rel = clamp(k.rel + 12); fx({ happy: 3 }); return [`Tu as dit à la directrice que ${k.first} était « un·e entrepreneur·se ». Ton enfant t'adore.`, 'g']; }]
  ] });
ev({ id: 'parentgift', a: [20, 50], w: 1, if: s => s.p.wealth >= 2 && rels('parent').length > 0, auto: s => { const m = rnd(2, 20) * [0, 0, 500, 5000][s.p.wealth]; fx({ money: m }); return [`Tes parents t'ont fait un « petit virement » de ${fmt(m)}. Merci papa, merci maman.`, 'g']; } });
ev({ id: 'jury', a: [25, 70], w: 1, once: true, title: 'Convocation',
  t: () => 'Tu es tiré·e au sort comme juré d\'assises. L\'accusé a volé 400 rouleaux de PQ pendant le confinement.',
  c: [
    ['Coupable !', () => { fx({ smarts: 1 }); return ['Coupable. Le PQ a été restitué à la société.', 'n']; }],
    ['Non coupable, c\'était la panique', () => { fx({ happy: 3 }); return ['Acquitté. Il t\'a fait un clin d\'œil en sortant.', 'n']; }]
  ] });
ev({ id: 'neighbor', a: [20, 90], w: 2, if: s => s.p.home !== 'parents', title: 'Le voisin',
  t: () => 'Ton voisin perce des trous dans le mur. Tous les dimanches. À 8h. Depuis 6 mois.',
  c: [
    ['Aller lui parler poliment', () => { if (chance(.5)) return ['Il s\'est excusé. Maintenant il perce à 8h30.', 'n']; fx({ happy: -4 }); return ['Il t\'a claqué la porte au nez. La guerre est déclarée.', 'b']; }],
    ['Mettre du Jul à fond à 3h du mat', () => { fx({ happy: 6 }); return ['Vengeance accomplie. Vous ne vous dites plus bonjour, mais tu dors mieux.', 'g']; }],
    ['Déménager', s => { fx({ money: -1500, happy: 4 }); return ['Tu as déménagé. Le nouveau voisin fait de la batterie.', 'n']; }]
  ] });
ev({ id: 'scratch', a: [18, 90], w: 1, auto: () => { if (chance(.1)) { const w = rnd(1, 30) * 1000; fx({ money: w, happy: 15 }); return [`Ta tante t'a offert un ticket à gratter. Gagnant : ${fmt(w)} !`, 'g']; } return ['Ta tante t\'a offert un ticket à gratter. Perdant. Comme ta tante.', 'n']; } });
ev({ id: 'scam', a: [65, 110], w: 3, title: 'Coup de fil',
  t: () => '« Allô Mamie ? Allô Papi ? C\'est ton petit-fils, j\'ai eu un accident, envoie-moi 2 000 € en carte cadeau. »',
  c: [
    ['Envoyer l\'argent', s => { const m = Math.min(Math.max(s.p.money, 0), 2000); fx({ money: -m, happy: -8 }); return ['Arnaqué·e. Tu n\'as même pas de petit-fils.', 'b']; }],
    ['L\'insulter copieusement', () => { fx({ happy: 8 }); return ['Tu lui as sorti des insultes de 1962. Il a raccroché, choqué.', 'g']; }]
  ] });
ev({ id: 'oldfall', a: [70, 110], w: 3, auto: () => { fx({ health: -rnd(5, 12) }); return [pick(['Tu as glissé dans la baignoire. Col du fémur.', 'Chute dans l\'escalier. Ton déambulateur a survécu, pas toi... presque.', 'Tu as raté une marche au supermarché. Les urgences te connaissent par ton prénom.']), 'b']; } });
ev({ id: 'grandkids', a: [55, 110], w: 2, if: s => rels('kid').some(k => k.age >= 22), auto: () => { fx({ happy: 6 }); return [pick(['Tes petits-enfants sont venus. Ils ont passé 3h sur leur téléphone. C\'était bien quand même.', 'Tu as appris à tes petits-enfants à tricher au Uno.']), 'g']; } });
ev({ id: 'seniorclub', a: [65, 100], w: 1, if: s => !partner(), title: 'Club des aînés',
  init: s => npc(s.p.gender === 'M' ? 'F' : 'M', s.p.age - 5, s.p.age + 5), t: (s, c) => `${c.first}, du club de belote, t'a gardé une place à côté de ${ag(c, 'lui', 'elle')}. Trois semaines de suite.`,
  c: [
    ['L\'inviter au thé dansant', (s, c) => { addRel({ type: 'lover', gender: c.gender, first: c.first, last: c.last, age: c.age, rel: 70 }); s.p.lovers++; fx({ happy: 15 }); return [`Toi et ${c.first}, l'amour à ${s.p.age} ans. Le club entier jase.`, 'big']; }],
    ['Rester concentré·e sur la belote', () => ['La belote, c\'est sérieux. L\'amour attendra.', 'n']]
  ] });

/* --- Prison --- */
ev({ id: 'jailfight', a: [10, 120], jail: true, w: 3, title: 'Cour de promenade',
  init: () => npc('M', 20, 50), t: (s, c) => `${c.first}, dit « Le Frigo », veut ta place à la cantine. Tout le monde regarde.`,
  c: [
    ['Le défier', (s, c) => { if (chance(.4 + (s.p.st.health - 60) / 200)) { fx({ happy: 10 }); return [`Tu as mis Le Frigo au tapis. Tu es respecté·e. On t'appelle « Le Congélateur ».`, 'g']; } fx({ health: -15 }); return ['Le Frigo t\'a réfrigéré·e. Infirmerie.', 'b']; }],
    ['Lui laisser la place', () => { fx({ happy: -6 }); return ['Tu manges debout maintenant.', 'b']; }]
  ] });
ev({ id: 'jailgang', a: [10, 120], jail: true, w: 2, title: 'Proposition',
  t: () => 'Un gang de la prison te propose de rejoindre leur « famille ». Il y a une cérémonie et des tatouages.',
  c: [
    ['Accepter', () => { fx({ happy: 6, looks: -4 }); S.p.record++; return ['Tu fais partie du gang. Tu as un tatouage de larme. Ta mère va adorer.', 'n']; }],
    ['Refuser', () => { if (chance(.4)) { fx({ health: -10 }); return ['Ils n\'ont pas aimé le refus.', 'b']; } return ['Ils respectent ton choix. Bizarrement.', 'n']; }]
  ] });
ev({ id: 'jaillife', a: [10, 120], jail: true, w: 3, auto: () => [pick(['Ton codétenu ronfle comme une tronçonneuse.', 'Cantine : purée grise et mystère.', 'Tu as appris à faire un tiramisu avec un radiateur.', 'Tu as écrit des lettres que personne ne lit.']), 'n'] });
