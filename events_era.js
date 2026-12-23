/* ===== GALÈRE v3 — événements d'époque : de la grotte au futur ===== */
/* --- Dates d'apparition des événements modernes --- */
const EV_YEARS = { santa: [1900], tooth: [1900], bully: [1975], petask: [1990], divorce: [1884], classtrip: [1955], school_kid: [1882], acne: [1960], phone: [2005], teenparty: [1990],
  cheat: [1882], dropout: [1960], fight: [2008], viral: [2018], permis: [1922], leavehome: [1970], propose: [1985], baby: [1970], cheated: [2008], coworker: [1970], tax: [1914],
  wedding: [1990], crypto: [2013, 2039], mlm: [2010], wallet: [1900], mugging: [1995], afterwork: [1990], burnout: [1990], midlife: [1960], reunion: [2008], kidtrouble: [2000],
  parentgift: [1970], jury: [2021], neighbor: [2015], scratch: [1990], scam: [2005], oldfall: [1950], grandkids: [2008], seniorclub: [1930], kidfact: [1960] };
for (const [k, [f, t]] of Object.entries(EV_YEARS)) if (EV[k]) { EV[k].from = f; if (t) EV[k].to = t; }
const E = (o) => ev(Object.assign({ w: 2 }, o));
const pre = () => yearNow() < -3000;

/* --- Rencontres selon l'époque (remplace l'appli quand elle n'existe pas) --- */
const ERA_BIOS = {
  prehist: ['Meilleur·e lanceur·se de sagaie de la vallée', 'Possède trois peaux d\'ours et un sourire', 'Sait faire du feu en moins d\'une lune', 'A survécu à deux hivers et un mammouth'],
  antiq: ['Citoyen·ne romain·e, et ça se voit', 'Fréquente les thermes tous les jours', 'Possède deux esclaves et un chien', 'Supporte les Verts au Circus Maximus'],
  moyen: ['Possède deux vaches et toutes ses dents', 'Enfant du meunier, donc de la farine à vie', 'Sait lire, ce qui est très louche', 'A survécu à la peste, c\'est déjà ça'],
  ancien: ['Dot de 500 livres et un trousseau brodé', 'Perruque poudrée tous les dimanches', 'Danse le menuet comme un dieu', 'Cousin·e éloigné·e d\'un marquis, paraît-il'],
  xix: ['Bonne situation à la manufacture', 'Joue du piano et récite Lamartine', 'Moustache cirée ou chignon impeccable', 'Économise pour une bicyclette'],
  xx: ['Danse le swing comme personne', 'A une Vespa et des lunettes de soleil', 'Écoute Johnny en boucle', 'Travaille aux PTT, place stable'],
  y2k: ['Pseudo MSN : « ange_du_69 »', 'Fan de Star Academy', 'A un Nokia 3310 indestructible', 'Cherche quelqu\'un pour regarder Friends']
};
function dateScene(y = yearNow()) {
  if (y < -3000) return ['Pendant la fête du solstice, autour du feu', 'prehist'];
  if (y < 476) return [y < -52 ? 'Au banquet du village, entre deux sangliers' : 'Aux thermes', 'antiq'];
  if (y < 1500) return [pick(['À la fête de la Saint-Jean', 'Sur le parvis de l\'église après la messe', 'À la foire du bourg']), 'moyen'];
  if (y < 1800) return [pick(['Au bal du village', 'Dans un salon où l\'on joue aux cartes', 'À la sortie de la messe']), 'ancien'];
  if (y < 1920) return [pick(['Au bal du 14 Juillet', 'À la guinguette du bord de Marne', 'Au bal musette']), 'xix'];
  if (y < 1995) return [pick(['Au bal du samedi soir', 'À la fête foraine', 'En boîte de nuit']), 'xx'];
  if (y < 2012) return [pick(['Sur un site de rencontre', 'Sur MSN, via un ami d\'ami', 'En soirée chez un pote']), 'y2k'];
  return ['Sur l\'appli', null];
}
ev({ id: 'date_app', title: 'Une rencontre',
  init: s => { const p = s.p; const g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'); const n = npc(g, Math.max(yearNow() < 1900 ? 15 : 18, p.age - 6), p.age + 6); const [w, k] = dateScene(); n.scene = w; n.bio = pick(k ? ERA_BIOS[k] : DATE_BIOS); n.looks = rnd(10, 95); return n; },
  t: (s, c) => s.p.pref ? `${c.scene}, tu croises ${c.first}, ${c.age} ans. ${yearNow() >= 2012 ? 'Bio' : 'Réputation'} : « ${c.bio} ». Physique : ${c.looks > 70 ? 'à tomber' : c.looks > 40 ? 'correct' : yearNow() >= 2012 ? 'les photos datent de 2011' : 'il manque quelques dents'}.` : 'Avant tout : tu es attiré·e par qui ?',
  c: [
    ['Les hommes', s => { s.p.pref = 'M'; queue('date_app'); return ['', 'q']; }, s => !s.p.pref],
    ['Les femmes', s => { s.p.pref = 'F'; queue('date_app'); return ['', 'q']; }, s => !s.p.pref],
    ['Les deux', s => { s.p.pref = 'B'; queue('date_app'); return ['', 'q']; }, s => !s.p.pref],
    [() => yearNow() < 1900 ? 'Lui faire la cour' : 'Proposer un rendez-vous', (s, c) => {
      if (chance(.3 + (s.p.st.looks - 50) / 150 + (hid('charm') - 50) / 200)) {
        const old = partner(); if (old) { old.type = 'ex'; old.rel = clamp(old.rel - 40); }
        addRel({ type: 'lover', gender: c.gender, first: c.first, last: c.last, age: c.age, rel: rnd(50, 75) }); s.p.lovers++; fx({ happy: 10 });
        return [`Ça marche avec ${c.first}. Vous êtes ensemble.${old ? ` ${old.first} l'a appris ${yearNow() >= 2010 ? 'sur Instagram' : 'par la commère du village'}.` : ''}`, 'g'];
      }
      fx({ happy: -5 }); return [pick([`${c.first} t'a posé un lapin.`, `${c.first} a éclaté de rire et s'est éloigné${ag(c, '', 'e')}.`, `${c.first} préfère quelqu'un d'autre. Quelqu'un avec ${yearNow() < 1900 ? 'plus de terres' : 'une voiture'}.`]), 'b'];
    }, s => !!s.p.pref],
    ['Passer ton chemin', () => ['Tu passes ton chemin. Tu mérites mieux. Peut-être.', 'n'], s => !!s.p.pref]
  ] });

/* --- Après le lycée ou le précepteur --- */
ev({ id: 'after_bac', title: 'Et maintenant ?',
  t: s => (yearNow() < 1808 || (s.p.gender === 'F' && yearNow() < 1861 && s.p.degree !== 'bac') ? 'Tes études sont finies. Tu sais lire, écrire et réciter tes classiques. Que faire de tout ça ?' : s.p.degree === 'bac' ? 'Le lycée, c\'est fini. Tes parents te regardent avec un mélange d\'espoir et de résignation. Tu fais quoi ?' : 'Sans le bac, les portes se ferment. Mais il en reste quelques-unes, un peu grinçantes.') + (supWhy('fac') && supOk('fac') ? ` ${supWhy('fac')}.` : ''),
  c: [
    [() => cap1(supName('fac')), () => startSup('fac'), s => !supWhy('fac') && (s.p.degree === 'bac' || (yearNow() < 1808 && s.p.lit))],
    [() => `École de commerce (${fmt(SUP.commerce.cost * C().cost)}/an)`, () => startSup('commerce'), s => !supWhy('commerce') && s.p.degree === 'bac'],
    [() => cap1(supName('medecine')), () => startSup('medecine'), s => !supWhy('medecine') && ((s.p.degree === 'bac' && s.p.flags.bac > 58) || (yearNow() < 1808 && s.p.lit && s.p.st.smarts > 55))],
    [() => cap1(supName('alternance')), () => startSup('alternance'), () => !supWhy('alternance')],
    ['Entrer dans les ordres', s => { const j = allJobs().find(x => x.id === 'cure'); if (!j) return ['Le séminaire est complet.', 'b']; startJob(j); return [s.p.gender === 'F' ? 'Tu entres au couvent comme novice. Voile, prières à l\'aube et vœu de chasteté. Ta mère est fière, ton cœur un peu moins.' : 'Tu entres au séminaire. Soutane, latin et vœu de chasteté. Ta mère est fière, ton cœur un peu moins.', 'n']; }, s => yearNow() >= 600 && yearNow() < 1960 && s.p.age >= 16],
    ['Chercher un travail', () => ['Tu te lances dans la vie active. Va voir l\'onglet Carrière.', 'n']],
    ['Glander chez tes parents', s => { fx({ happy: 8 }); rels('parent').forEach(r => r.rel = clamp(r.rel - 10)); return ['Tu as décidé de « prendre une année pour te trouver ». Tu es surtout sur le canapé.', 'n']; }]
  ] });

/* --- Apprentissage d'autrefois --- */
function startJob(j, appr) {
  const p = S.p;
  p.job = { id: j.id, title: jobTitle(j), salary: Math.round(j.s * C().sal * (appr ? .4 : 1) * (0.9 + R() * 0.2) / 100) * 100, perf: 50, yrs: 0, lvl: 0, lvlYrs: 0, cat: j.cat, appr: appr ? 3 : 0 };
  return p.job;
}
ev({ id: 'apprenti', title: 'Apprendre un métier', keep: true, if: s => !s.p.job && !s.p.prison,
  init: s => {
    const ok = allJobs().filter(j => avail(j) && (APPRENTI.includes(j.id) || ['terre', 'rue', 'artisan'].includes(j.cat)) && !j.wealth && (j.age || 16) <= Math.max(s.p.age, 12) + 2 && !j.minS);
    return { opts: shuffle(ok).slice(0, 3).map(j => j.id) };
  },
  t: s => `Tu as ${s.p.age} ans. À ton époque, il est temps d'apprendre un métier. ${s.p.wealth >= 2 ? 'Ton père a fait jouer ses relations.' : 'Ton père a demandé autour de lui, en échange d\'un jambon.'}`,
  c: [0, 1, 2].map(i => [(s, c) => { const j = allJobs().find(x => x.id === c.opts[i]); return `Apprenti${G('', 'e')} ${jobTitle(j).toLowerCase().replace(/^(une? )/, '')}`; },
    (s, c) => { const j = allJobs().find(x => x.id === c.opts[i]); startJob(j, true); fx({ happy: 3 }); return [`Tu entres en apprentissage : ${jobTitle(j).toLowerCase()}. Ton maître est dur mais juste, surtout dur. Trois ans à balayer l'atelier avant de toucher un outil.`, 'g']; },
    (s, c) => !!c.opts[i]]).concat([['Aider à la maison', () => { fx({ happy: -2 }); return ['Tu restes aider tes parents. Les poules, le bois, la soupe. L\'aventure attendra.', 'n']; }]]) });

/* --- Rite de passage (préhistoire) --- */
ev({ id: 'rite', title: 'Le rite de passage',
  t: s => `Tu as ${s.p.age} ans. Le chaman annonce que l'heure est venue de devenir ${G('un homme', 'une femme')} du clan. Il faut prouver ta valeur.`,
  c: [
    ['Chasser seul·e un grand cerf', s => { if (chance(.45 + (s.p.st.health - 60) / 150 + (s.p.ath - 50) / 200)) { fx({ happy: 15, health: 2 }); s.p.fame = clamp(s.p.fame + 10); return ['Tu reviens avec un cerf sur les épaules. Le clan chante ton nom toute la nuit. Les anciens t\'offrent un collier de dents.', 'big']; } if (chance(.08)) { die('pendant ton rite de passage, encorné·e par un cerf qui n\'était pas d\'accord.'); return ['…', 'x']; } fx({ health: -15, happy: -8 }); return ['Le cerf t\'a envoyé·e dans un buisson de ronces. Tu rentres bredouille et en lambeaux.', 'b']; }],
    ['Peindre l\'esprit du bison dans la grotte sacrée', s => { if (chance(.4 + (s.p.st.smarts - 50) / 120)) { fx({ smarts: 4, happy: 10 }); return ['Ton bison est si beau que le chaman a pleuré. Dans 17 000 ans, des touristes feront la queue pour le voir.', 'big']; } fx({ happy: -5 }); return ['Ton bison ressemble à une patate avec des cornes. Le chaman a soupiré.', 'b']; }],
    ['Passer trois nuits seul·e dans la forêt', s => { if (chance(.35 + hid('will') / 120)) { fx({ happy: 12 }); return ['Trois nuits sans feu, avec les loups qui hurlent. Tu reviens changé·e. Personne n\'ose plus te contredire.', 'big']; } fx({ health: -8, happy: -6 }); return ['Tu es revenu·e en courant au bout de la première nuit. On en rira longtemps autour du feu.', 'b']; }]
  ] });

/* --- Mariages arrangés, bébés et départs d'autrefois --- */
E({ id: 'arranged', a: [15, 30], w: 3, from: 476, to: 1913, title: 'Un beau parti', if: s => !partner() && !s.p.royal && !s.p.prison && rels('parent').length > 0 && s.p.age >= (s.p.gender === 'M' ? 19 : 15),
  init: s => { const g = s.p.gender === 'M' ? 'F' : 'M'; const n = npc(g, s.p.age - 2, s.p.age + (g === 'M' ? 15 : 4)); n.dot = pick(['deux vaches et un champ', 'une jolie dot', 'trois coffres de linge brodé', 'un moulin', 'des dettes, mais un beau nom']); return n; },
  t: (s, c) => `Tes parents t'ont trouvé ${ag(c, 'un mari', 'une femme')} : ${c.first} ${c.last}, ${c.age} ans. ${ag(c, 'Il', 'Elle')} apporte ${c.dot}. Tu ${ag(c, 'l\'', 'l\'')}as vu${ag(c, '', 'e')} deux fois, à la messe.`,
  c: [
    ['Accepter', (s, c) => { addRel({ type: 'spouse', gender: c.gender, first: c.first, last: c.last, age: c.age, rel: rnd(30, 70) }); s.p.lovers++; rels('parent').forEach(r => r.rel = clamp(r.rel + 10)); fx({ happy: 4 }); return [`Mariage avec ${c.first}. Tout le village est venu, surtout pour le banquet.`, 'big']; }],
    ['Refuser net', s => { rels('parent').forEach(r => r.rel = clamp(r.rel - 20)); fx({ happy: 2 }); return ['Tu refuses. Ton père ne t\'adresse plus la parole pendant un mois. Ta mère prie pour toi.', 'b']; }]
  ] });
E({ id: 'baby_old', a: [16, 44], w: 3, to: 1969, title: 'Une nouvelle bouche à nourrir', if: s => { const l = partner(); return !!l && l.type === 'spouse' && l.gender !== s.p.gender && !s.p.preg && !rels('kid').some(k => k.age < 2) && rels('kid').length < 12 && chance(.3 + hid('fert') / 150); },
  t: s => s.p.gender === 'F' ? 'Tu es enceinte. Encore. La sage-femme du village dit que ce sera un garçon, elle dit ça à tout le monde.' : `${partner().first} est enceinte. La sage-femme du village dit que ce sera un garçon, elle dit ça à tout le monde.`,
  c: [['Se réjouir', () => { startPreg(partner(), false); fx({ happy: 6 }); return ['Un enfant de plus. Tu rallonges la table et la soupe.', 'g']; }], ['Prier pour que ça se passe bien', () => { startPreg(partner(), false); fx({ happy: 2 }); return ['Tu allumes un cierge. Tu en allumes deux, par précaution.', 'n']; }]] });
E({ id: 'leave_old', a: [16, 25], w: 3, from: -52, to: 1969, if: s => s.p.home === 'parents' && !s.p.school && !s.p.prison && !s.p.mil, title: 'Quitter la maison',
  t: () => 'La maison est trop petite. Tes parents te font comprendre qu\'il est temps de faire ta vie.',
  c: [
    ['Louer une chambre en ville', s => { s.p.home = 'loc'; fx({ happy: 6 }); return ['Une chambre sous les toits. Pas de chauffage, mais de la liberté.', 'g']; }],
    [s => `Partir chercher fortune à ${yearNow() < 476 ? 'Lutèce' : 'Paris'}`, s => { s.p.home = 'loc'; s.p.city = yearNow() < 476 ? 'Lutèce' : 'Paris'; fx({ happy: 8 }); return ['Tu pars à pied avec un baluchon. La capitale t\'avale tout cru, et tu adores ça.', 'g']; }, s => s.p.country === 'FR' && yearNow() >= -52 && s.p.city !== 'Paris' && s.p.city !== 'Lutèce'],
    ['Rester aider à la ferme', s => { fx({ happy: -3 }); return ['Tu restes. Ta chambre est aussi celle de tes trois frères et d\'une chèvre.', 'n']; }]
  ] });

/* --- Préhistoire --- */
E({ id: 'ph_mammoth', a: [14, 45], to: -10000, title: 'La grande chasse',
  t: () => 'Un troupeau de mammouths traverse la vallée. Le chef réunit tous les chasseurs. Il y aura de la viande pour tout l\'hiver, ou des funérailles.',
  c: [
    ['Charger en première ligne', s => { if (chance(.55 + (s.p.st.health - 60) / 150)) { fx({ happy: 12 }); s.p.fame = clamp(s.p.fame + 8); return ['Ta sagaie a touché juste. Le clan mangera tout l\'hiver et tu as droit au meilleur morceau.', 'big']; } if (chance(.15)) { die('piétiné·e par un mammouth, en héros.'); return ['…', 'x']; } fx({ health: -20 }); return ['Un coup de défense et tu voles dans les airs. Tu atterris vivant·e, c\'est déjà ça.', 'b']; }],
    ['Rabattre le troupeau en criant', () => { fx({ happy: 4, health: -2 }); return ['Tu as hurlé et agité des torches pendant trois heures. Mission accomplie, voix perdue.', 'g']; }],
    ['Rester garder le feu', () => { fx({ happy: -3 }); return ['Tu as gardé le feu. Personne ne te remercie, mais personne n\'a froid.', 'n']; }]
  ] });
E({ id: 'ph_wolf', a: [6, 60], to: -3001, once: true, title: 'Un louveteau',
  t: () => 'Tu trouves un louveteau orphelin près de la rivière. Il te regarde avec de grands yeux et mord ta sandale.',
  c: [['L\'apprivoiser', () => { addRel({ type: 'pet', species: 'Loup apprivoisé', gender: 'M', first: pick(['Croc', 'Brume', 'Silex', 'Ombre', 'Gribouille']), last: '', age: 0, rel: 85 }); fx({ happy: 10 }); return ['Tu l\'as nourri avec des restes. Il ne te quitte plus. Tu viens peut-être d\'inventer le chien.', 'big']; }], ['Le laisser', () => ['Tu le laisses. Il te suit pendant deux jours, puis abandonne.', 'n']]] });
E({ id: 'ph_berries', a: [4, 70], to: -3001, title: 'Des baies inconnues',
  t: () => 'Tu trouves un buisson couvert de baies violettes très appétissantes. Personne au clan ne les connaît.',
  c: [['Goûter « pour voir »', () => { if (chance(.3)) { fx({ health: -15 }); return ['Trois jours à vomir derrière un rocher. Le clan sait désormais qu\'il ne faut pas les manger. Merci pour la science.', 'b']; } fx({ health: 3, happy: 4 }); return ['Délicieuses ! Tu deviens la référence baies du clan.', 'g']; }], ['Les donner à goûter à ton frère', () => ['Ton frère a été malade. Toi non. Tu as découvert le principe du cobaye.', 'n']], ['Ne pas y toucher', () => ['Sage décision. Tu vivras peut-être jusqu\'à 30 ans.', 'n']]] });
E({ id: 'ph_clan', a: [14, 50], to: -3001, title: 'Un autre clan',
  init: s => npc(s.p.gender === 'M' ? 'F' : 'M', s.p.age - 4, s.p.age + 4),
  t: (s, c) => `Un clan inconnu s'installe près de la rivière. Parmi eux, ${c.first} te regarde avec insistance par-dessus le feu.`,
  c: [
    ['Échanger des silex contre des coquillages', () => { fx({ money: rnd(5, 20), happy: 3 }); return ['Bon échange. Tu viens d\'inventer le commerce international.', 'g']; }],
    [(s, c) => `Approcher ${c.first}`, (s, c) => { if (!partner() && chance(.5 + (s.p.st.looks - 50) / 150)) { addRel({ type: 'spouse', gender: c.gender, first: c.first, last: c.last, age: c.age, rel: rnd(55, 80) }); s.p.lovers++; fx({ happy: 12 }); return [`${c.first} rejoint ton clan pour vivre avec toi. Le chaman a béni votre union en crachant dans le feu.`, 'big']; } fx({ happy: -4 }); return [`${c.first} t'a montré les dents. Ce n'était pas un sourire.`, 'b']; }],
    ['Les chasser de la vallée', () => { if (chance(.5)) { fx({ happy: 5 }); return ['Ils sont partis. La rivière est à vous. Pour l\'instant.', 'g']; } fx({ health: -15 }); return ['Ils étaient plus nombreux. Retraite stratégique dans les buissons.', 'b']; }]
  ] });
E({ id: 'ph_winter', a: [2, 90], to: -3001, auto: () => { fx({ health: -rnd(2, 8), happy: -3 }); return [pick(['Hiver terrible : le clan mâchouille des peaux pour tromper la faim.', 'Il neige depuis deux lunes. Tout le monde dort serré contre tout le monde.', 'L\'hiver est si froid que même l\'ours de la grotte d\'à côté est venu se réchauffer. Ambiance.']), 'b', 'Hiver']; } });
E({ id: 'ph_move', a: [4, 80], w: 1, to: -6001, if: s => placeInfo(s.p.country).cities.some(x => x !== s.p.city), auto: s => { const c = placeInfo(s.p.country).cities.filter(x => x !== s.p.city); s.p.city = pick(c); return [`Les rennes partent vers le sud, le clan les suit. Vous voilà dans un nouveau territoire : ${s.p.city}.`, 'n', 'Migration']; } });
E({ id: 'neo_megalith', a: [14, 50], from: -5000, to: -2000, title: 'Le menhir',
  t: () => 'Le chef veut dresser un menhir de six mètres en l\'honneur des ancêtres. Il faut tout le village pour tirer la pierre sur des rondins.',
  c: [['Tirer avec les autres', () => { if (chance(.05)) { fx({ health: -25 }); return ['Le rondin a roulé sur ton pied. Ton pied a perdu.', 'b']; } fx({ happy: 6, health: -3 }); return ['Le menhir est debout ! Dans 7 000 ans, un Gaulois en livrera un en BD.', 'g']; }], ['Faire semblant d\'avoir mal au dos', () => { fx({ happy: 2 }); return ['Tu as « supervisé ». Personne n\'est dupe.', 'n']; }]] });

/* --- Gaule et Rome --- */
E({ id: 'ga_gui', a: [8, 70], from: -600, to: -53, auto: () => { fx({ happy: 4 }); return ['Fête du gui : le druide grimpe au chêne avec sa serpe d\'or. Tout le village applaudit, puis on mange du sanglier.', 'g', 'Fête']; } });
E({ id: 'ga_caesar', a: [16, 50], from: -58, to: -53, once: true, title: 'Les légions de César',
  t: () => 'Jules César et ses légions envahissent la Gaule, tribu après tribu. Ton village doit choisir son camp.',
  c: [
    ['Prendre les armes', s => { if (chance(.25)) { die('face aux légions de César, l\'épée à la main.'); return ['…', 'x']; } fx({ happy: 8, health: -10 }); s.p.flags.resistant = 1; return ['Tu as combattu les Romains. Tu as perdu, mais avec panache.', 'n']; }],
    ['Commercer avec les Romains', () => { fx({ money: rnd(200, 2000) }); return ['Tu vends du vin et des sangliers aux légionnaires. Ils paient en sesterces, un jour ça vaudra quelque chose.', 'g']; }],
    ['Te cacher dans la forêt', () => { fx({ happy: -4 }); return ['Tu as passé l\'invasion dans un arbre creux. Tu en ressors parlant latin, va savoir comment.', 'n']; }]
  ] });
E({ id: 'ro_thermes', a: [6, 90], from: -52, to: 475, auto: () => { fx({ health: rnd(1, 3), happy: rnd(2, 5) }); return [pick(['Après-midi aux thermes : tiède, chaud, froid, potins, massage. La belle vie romaine.', 'Aux thermes, un sénateur t\'a raconté sa vie en grec. Tu n\'as rien compris.', 'Tu t\'es fait épiler aux thermes. Tu as crié en latin.']), 'g', 'Thermes']; } });
E({ id: 'ro_circus', a: [12, 80], from: -52, to: 475, title: 'Course de chars',
  t: () => 'Course de chars à l\'amphithéâtre. Les Verts contre les Bleus. Tout le monde parie.',
  c: [['Parier sur les Verts', () => rome_bet()], ['Parier sur les Bleus', () => rome_bet()], ['Juste regarder', () => { fx({ happy: 5 }); return ['Trois chars se sont renversés au premier virage. Le public a adoré.', 'g']; }]] });
function rome_bet() { const m = Math.round(rnd(50, 400) * crimeScale()); if (S.p.money < m) return ['Tu n\'as pas de quoi parier. Tu cries quand même.', 'n']; if (chance(.48)) { fx({ money: m, happy: 6 }); return [`Ton aurige a gagné ! Tu empoches ${fmt(m)}.`, 'g']; } fx({ money: -m, happy: -4 }); return [`Ton aurige a fini sous ses chevaux. Tu perds ${fmt(m)}.`, 'b']; }
E({ id: 'ro_census', a: [18, 90], w: 1, from: -27, to: 475, auto: s => { const m = Math.round(Math.max(0, s.p.money) * .08); fx({ money: -m }); return [`Recensement impérial : un fonctionnaire compte tes chèvres et ta famille. Impôt : ${fmt(m)}.`, 'b', 'Impôt']; } });
E({ id: 'ro_barb', a: [10, 80], from: 250, to: 475, title: 'Les Barbares',
  t: () => 'Des Barbares franchissent le Rhin et pillent la région. La cité ferme ses portes.',
  c: [['Te réfugier derrière les remparts', () => { fx({ happy: -4 }); return ['Tu attends derrière les murs, avec 4 000 personnes et pas de toilettes.', 'n']; }], ['Fuir à la campagne', () => { if (chance(.2)) { fx({ health: -20 }); return ['Tu es tombé·e sur les Barbares en chemin. Tu as tout perdu, sauf la vie.', 'b']; } return ['Tu te caches dans une ferme isolée. Les Barbares passent sans te voir.', 'n']; }]] });

/* --- Moyen Âge --- */
E({ id: 'ma_corvee', a: [12, 70], from: 800, to: 1789, w: 3, if: s => s.p.wealth <= 1 && !(s.p.noble && !s.p.noble.lost), title: 'La corvée',
  t: () => 'Le seigneur exige trois jours de corvée : réparer la route du château et curer les fossés.',
  c: [['Obéir', () => { fx({ health: -3, happy: -4 }); return ['Trois jours à curer des fossés. Le seigneur est passé à cheval, il t\'a éclaboussé·e.', 'n']; }], ['Te faire porter pâle', () => { if (chance(.5)) return ['Tu as toussé très fort devant le régisseur. Il a eu peur de la peste.', 'g']; fx({ money: -Math.round(80 * crimeScale()) }); return ['Le régisseur ne t\'a pas cru. Amende et deux jours de plus.', 'b']; }]] });
E({ id: 'ma_dime', a: [18, 90], from: 585, to: 1789, w: 1, auto: s => { const m = Math.round(Math.max(0, s.p.money) * .1); fx({ money: -m }); return [`Le curé prélève la dîme : un dixième de ta récolte, soit ${fmt(m)}. Il te bénit, c\'est compris dans le prix.`, 'b', 'Dîme']; } });
E({ id: 'ma_foire', a: [8, 80], from: 1000, to: 1700, title: 'La foire',
  t: () => 'C\'est jour de foire : jongleurs, montreurs d\'ours, marchands d\'épices et arracheurs de dents.',
  c: [['Acheter des épices', () => { const m = Math.round(150 * crimeScale()); fx({ money: -m, happy: 5 }); return ['Du poivre ! Ta soupe a enfin un goût. Tu le gardes sous ton lit.', 'g']; }], ['Te faire arracher une dent', () => { fx({ health: 4, happy: -3, looks: -1 }); return ['L\'arracheur a tiré avec une tenaille devant toute la foule. Ils ont applaudi.', 'n']; }], ['Regarder le montreur d\'ours', () => { fx({ happy: 4 }); return ['L\'ours a dansé. Un peu. Il avait l\'air de détester sa vie.', 'g']; }]] });
E({ id: 'ma_croisade', a: [16, 40], from: 1095, to: 1270, once: true, if: s => s.p.gender === 'M' && faith().r === 'catholique', title: 'La croisade',
  t: () => 'Un moine prêche la croisade sur la place du marché. Il promet le pardon de tous tes péchés et la gloire à Jérusalem.',
  c: [['Prendre la croix', s => { if (chance(.35)) { die('en croisade, loin de chez toi, de dysenterie surtout.'); return ['…', 'x']; } const m = Math.round(rnd(500, 8000) * crimeScale()); fx({ money: m, health: -12 }); s.p.fame = clamp(s.p.fame + 10); return [`Tu reviens de croisade trois ans plus tard, maigre, avec ${fmt(m)} et des histoires que personne ne croit.`, 'big']; }], ['Rester au village', () => ['Tu restes. Tes péchés aussi.', 'n']]] });
E({ id: 'ma_compostelle', a: [16, 70], from: 950, to: 1700, once: true, w: 1, title: 'Le pèlerinage', if: s => !uniFict() && S.uni !== 'hero' && faith().r === 'catholique' && ['FR', 'ES', 'PT', 'IT', 'BE', 'CH', 'DE', 'AT', 'NL', 'GB', 'IE', 'PL', 'LU'].includes(s.p.country),
  t: () => 'Tout le village parle de Saint-Jacques-de-Compostelle. Des mois de marche, une coquille et le salut de ton âme.',
  c: [['Partir à pied', () => { if (chance(.1)) { fx({ health: -15 }); return ['Des brigands t\'ont dépouillé·e dans les Pyrénées. Tu termines quand même, pieds nus.', 'b']; } fx({ happy: 12, health: -4 }); return ['Tu arrives à Compostelle avec des ampoules grosses comme des noix. Tu te sens lavé·e de tout.', 'big']; }], ['Prier depuis chez toi', () => ['Tu pries dans ta cuisine. C\'est moins de marche pour le même prix, espères-tu.', 'n']]] });
E({ id: 'ma_famine', a: [1, 90], from: 476, to: 1710, w: 1, if: s => !(s.p.flags.famY > yearNow() - 8), auto: s => { s.p.flags.famY = yearNow(); fx({ health: -rnd(4, 10), happy: -6 }); return [pick(['Mauvaise récolte et famine : on mange de la soupe d\'orties et de l\'écorce.', 'Les blés ont pourri sur pied. Le prix du pain a triplé.']), 'b', 'Famine']; } });
E({ id: 'ma_routiers', a: [4, 90], from: 1337, to: 1453, w: 1, auto: s => { const m = Math.round(Math.max(0, s.p.money) * .3); fx({ money: -m, happy: -6 }); return [`Guerre de Cent Ans : une bande de routiers pille le village. Ils emportent ${fmt(m)} et toutes les poules.`, 'b', 'Guerre']; } });
E({ id: 'ma_sorciere', a: [20, 80], from: 1430, to: 1680, w: 1, if: s => s.p.gender === 'F' || chance(.25), title: 'Accusation',
  t: () => 'Une voisine affirme que tu as rendu sa vache malade avec un regard. Le curé et le juge veulent t\'entendre.',
  c: [['Prouver ta bonne foi', s => { if (chance(.55 + (s.p.st.smarts - 50) / 150 + (s.p.wealth >= 2 ? .2 : 0))) return ['Tu as récité le Notre Père sans une faute devant tout le monde. On te laisse tranquille. La vache, elle, va mieux.', 'g']; return arrest(15, 'Le tribunal t\'accuse de sorcellerie.', 'sorcellerie'); }], ['Fuir la région', () => banish('Tu pars de nuit avec un baluchon.')]] });
E({ id: 'ma_tournoi', a: [8, 80], from: 1100, to: 1559, auto: () => { fx({ happy: 4 }); return [pick(['Grand tournoi au château : des chevaliers se jettent les uns sur les autres avec des lances. Tu as hurlé de joie.', 'Tournoi : un chevalier est tombé de cheval dans la boue. La foule n\'a jamais autant ri.']), 'g', 'Tournoi']; } });

/* --- Renaissance et Ancien Régime --- */
E({ id: 'ar_gabelle', a: [18, 90], from: 1341, to: 1790, w: 1, auto: s => { const m = Math.round(rnd(20, 120) * crimeScale()); fx({ money: -m }); return [`La gabelle : tu es obligé·e d'acheter ton sel au grenier du roi, ${fmt(m)} le minot. Le faux-saunier du coin le vend trois fois moins cher…`, 'b', 'Impôt']; } });
E({ id: 'ar_duel', a: [18, 50], from: 1500, to: 1789, w: 1, if: s => s.p.gender === 'M' && s.p.wealth >= 1, init: () => npc('M', 18, 45), title: 'Une question d\'honneur',
  t: (s, c) => `${c.first} ${c.last} a insulté ta famille devant tout le monde. Il te jette son gant au visage. Un duel à l'aube ?${yearNow() >= 1626 ? ' (Les duels sont interdits par édit royal depuis 1626.)' : ''}`,
  c: [['Relever le gant', s => { if (chance(.12)) { die('en duel, à l\'aube, pour une histoire d\'honneur.'); return ['…', 'x']; } if (chance(.4)) { fx({ health: -15 }); return ['Une estafilade au bras. L\'honneur est sauf, ta chemise moins.', 'n']; } if (yearNow() >= 1626 && chance(.15)) return arrest(3, 'Le duel est parvenu aux oreilles du roi.', null); fx({ happy: 10 }); s.p.fame = clamp(s.p.fame + 6); return ['Tu as touché ton adversaire à l\'épaule. Il s\'excuse. On parle de toi dans tous les salons.', 'big']; }], ['Présenter des excuses', () => { fx({ happy: -8 }); return ['Tu t\'excuses. On murmure « lâche » sur ton passage pendant des années.', 'b']; }]] });
E({ id: 'ar_versailles', a: [16, 70], from: 1682, to: 1789, w: 1, if: s => s.p.wealth >= 2 && !s.p.royal, title: 'Une invitation à Versailles',
  t: () => 'Tu es invité·e à la cour de Versailles. Perruque obligatoire, révérences à l\'infini, et pas de toilettes.',
  c: [['Y aller', s => { const m = Math.round(4000 * crimeScale()); fx({ money: -m, happy: 10 }); s.p.fame = clamp(s.p.fame + 5); return [`Tu as vu le roi manger, à trois mètres. Ta tenue t'a coûté ${fmt(m)}. Tu en parleras jusqu'à ta mort.`, 'big']; }], ['Décliner poliment', () => ['Tu restes chez toi, au chaud, loin des intrigues. Sage.', 'n']]] });
E({ id: 'ar_inoc', a: [1, 60], from: 1760, to: 1800, once: true, w: 2, title: 'L\'inoculation',
  t: () => 'Un médecin propose d\'inoculer la petite vérole : une égratignure avec un peu de pus d\'un malade, pour ne plus jamais l\'attraper. Ça paraît fou.',
  c: [['Accepter', s => { if (chance(.02)) { die('des suites d\'une inoculation qui a mal tourné.'); return ['…', 'x']; } s.p.flags.variole = 1; fx({ health: -3 }); return ['Quelques jours de fièvre, puis plus rien. Tu ne craindras plus la variole.', 'g']; }], ['Refuser, c\'est contre nature', () => ['Tu refuses. Le médecin hausse les épaules et note ton nom.', 'n']]] });
E({ id: 'ar_cafe', a: [16, 80], from: 1686, to: 1800, once: true, auto: () => { fx({ happy: 4, health: -1 }); return ['Tu goûtes ton premier café dans un établissement à la mode. Tu n\'as pas dormi pendant deux jours, et tu as écrit un poème.', 'g', 'Café']; } });
E({ id: 'ar_gevaudan', a: [6, 80], from: 1764, to: 1767, once: true, auto: () => ['Tout le pays ne parle que de la Bête du Gévaudan, un monstre qui rôde dans les forêts. Tu dors avec une fourche.', 'n', 'Rumeur'] });

/* --- XIXe et Belle Époque --- */
E({ id: 'xix_usine', a: [8, 65], from: 1820, to: 1913, w: 2, if: s => s.p.job && s.p.job.cat === 'industrie', title: 'À l\'usine',
  t: () => 'Le contremaître annonce des journées de quatorze heures pour la même paie. Des ouvriers parlent de grève.',
  c: [['Faire grève', s => { if (chance(.4)) { s.p.job.salary = Math.round(s.p.job.salary * 1.08); fx({ happy: 8 }); return ['Après trois semaines de grève, le patron cède un peu. Victoire, et faim.', 'g']; } if (chance(.4)) { s.p.job = null; fx({ happy: -12 }); return ['Le patron a renvoyé tous les meneurs. Toi compris·e.', 'b']; } fx({ happy: -4 }); return ['La grève s\'essouffle. Tout le monde retourne au travail, la tête basse.', 'n']; }], ['Courber l\'échine', s => { fx({ health: -3, happy: -5 }); s.p.job.perf = clamp(s.p.job.perf + 5); return ['Quatorze heures par jour. Tu dors debout entre deux machines.', 'n']; }]] });
E({ id: 'xix_accident', a: [8, 65], from: 1820, to: 1939, w: 1, if: s => s.p.job && s.p.job.cat === 'industrie', auto: () => { fx({ health: -rnd(8, 20) }); return [pick(['Ta manche s\'est prise dans une courroie de transmission. Tu as perdu un bout de doigt et une demi-journée de paie.', 'Coup de grisou à la mine. Tu t\'en sors avec les poumons pleins de poussière.']), 'b', 'Accident']; } });
E({ id: 'xix_train', a: [6, 80], from: 1837, to: 1900, once: true, title: 'Le chemin de fer',
  t: () => 'La ligne de chemin de fer arrive dans ta ville. Un médecin affirme dans le journal qu\'aller à 40 km/h rend fou.',
  c: [['Monter dans le train', () => { fx({ happy: 10 }); return ['Quarante kilomètres à l\'heure ! Tu as eu de la suie dans les yeux et des étoiles dans le cœur.', 'big']; }], ['Rester sur le quai, prudent·e', () => ['Tu regardes le train partir. Ton cerveau est sauf, d\'après le médecin.', 'n']]] });
E({ id: 'xix_photo', a: [4, 90], from: 1850, to: 1913, once: true, auto: () => ['Tu poses pour ton premier portrait photographique. Il faut rester immobile très longtemps : tu as l\'air d\'un cadavre très digne.', 'n', 'Photographie'] });
E({ id: 'xix_absinthe', a: [16, 70], from: 1850, to: 1914, title: 'La fée verte',
  t: () => 'Au café, tout le monde boit de l\'absinthe. Les poètes disent que la fée verte ouvre les portes de l\'imagination.',
  c: [['Goûter la fée verte', s => { vBump('alcool', 8); fx({ happy: 8, health: -3 }); return ['Tu as vu des couleurs qui n\'existent pas et récité du Baudelaire à un réverbère.', 'n']; }], ['Prendre un sirop d\'orgeat', () => { fx({ health: 1 }); return ['Un sirop d\'orgeat. Le garçon de café t\'a regardé avec pitié.', 'n']; }]] });
E({ id: 'xix_velo', a: [12, 60], from: 1890, to: 1913, once: true, auto: () => { fx({ happy: 6, health: 2 }); return ['La bicyclette est la grande mode. Tu en essaies une et tu finis dans une haie, ravi·e.', 'g', 'Bicyclette']; } });
E({ id: 'xix_guinguette', a: [16, 40], from: 1870, to: 1960, w: 2, if: s => !partner(), auto: () => { queue('date_app'); return ['Dimanche à la guinguette : on danse la java et on boit du vin blanc. Quelqu\'un te regarde…', 'n', 'Bal']; } });

/* --- XXe siècle --- */
E({ id: 'xx_tsf', a: [6, 90], from: 1923, to: 1950, once: true, auto: () => { fx({ happy: 5 }); return ['Ton père a acheté un poste de TSF. Toute la famille écoute la radio en silence, comme à la messe.', 'g', 'Radio']; } });
E({ id: 'xx_marche_noir', a: [14, 80], from: 1940, to: 1949, title: 'Les tickets de rationnement',
  t: () => 'Avec les tickets de rationnement, on a droit à 250 grammes de viande par semaine. Un voisin propose du beurre « sans ticket ».',
  c: [['Acheter au marché noir', s => { fx({ money: -Math.round(200 * crimeScale()), happy: 6, health: 2 }); if (chance(.08)) return arrest(1, 'Contrôle des prix : on t\'a vu avec un panier suspect.', null); return ['Du beurre ! Du vrai ! Tu l\'as mangé à la cuillère.', 'g']; }], ['Faire la queue avec tes tickets', () => { fx({ happy: -3, health: -2 }); return ['Trois heures de queue pour un rutabaga. Tu détestes les rutabagas pour toujours.', 'n']; }]] });
E({ id: 'xx_tele', a: [4, 90], from: 1950, to: 1970, once: true, auto: () => { fx({ happy: 6 }); return ['Premier poste de télévision dans la rue : tous les voisins viennent regarder la mire chez vous.', 'g', 'Télé']; } });
E({ id: 'xx_yeye', a: [12, 25], from: 1960, to: 1969, once: true, auto: () => { fx({ happy: 6 }); return ['Tu lis Salut les copains en cachette et tu colles des posters de chanteurs yéyé partout. Tes parents trouvent ça « vulgaire ».', 'g', 'Yéyé']; } });
E({ id: 'xx_minitel', a: [10, 80], from: 1983, to: 2005, once: true, auto: () => { fx({ happy: 3, money: -30 }); return ['Le Minitel est arrivé. Tu as passé deux heures sur le 3615 quelque chose, et la facture de téléphone a fait hurler tes parents.', 'n', 'Minitel']; } });
E({ id: 'xx_walkman', a: [10, 30], from: 1980, to: 1995, once: true, auto: () => { fx({ happy: 5 }); return ['Tu as un walkman ! Tu rembobines tes cassettes au crayon pour économiser les piles.', 'g', 'Walkman']; } });
E({ id: 'xx_tamago', a: [6, 16], from: 1997, to: 1999, once: true, auto: () => { fx({ happy: 3 }); return ['Ton Tamagotchi est mort pendant le cours de maths. Tu as porté le deuil toute la récré.', 'n', 'Tamagotchi']; } });
E({ id: 'xx_y2k', a: [6, 90], from: 1999, to: 1999, once: true, auto: () => ['Tout le monde parle du bug de l\'an 2000. Ton oncle a stocké 40 kilos de pâtes dans la cave.', 'n', 'An 2000'] });

/* --- Futur --- */
E({ id: 'fu_robot', a: [6, 90], from: 2040, auto: () => [pick(['Ton robot domestique a refusé de faire la vaisselle. Il dit qu\'il « se cherche ».', 'Ton IA personnelle t\'a conseillé de rompre. Elle avait raison, c\'est vexant.', 'Ton frigo a commandé des légumes tout seul. Il te juge.']), 'n', 'Futur'] });
E({ id: 'fu_heat', a: [1, 90], from: 2040, w: 1, auto: () => { fx({ health: -rnd(2, 6) }); return ['Canicule de septembre : 46 °C à l\'ombre. Les pigeons marchent pour économiser leur énergie.', 'b', 'Climat']; } });
