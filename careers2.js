/* ===== GALÈRE v3 — actions d'école et de taf, selon l'époque ===== */
const schoolAge = (y = yearNow()) => y < 1882 ? 0 : y < 1936 ? 13 : y < 1959 ? 14 : 16;
const modernTxt = (y = yearNow()) => y >= 1990;
function study() {
  if (lim('study', 3)) return ['Ton cerveau fume. Pause obligatoire.', 'x'];
  S.p.school.grades = clamp(S.p.school.grades + rnd(3, 8) + Math.round((hid('disc') - 50) / 25)); fx({ smarts: rnd(1, 3), happy: -2 });
  const y = yearNow();
  return [pick(y < 1900 ? ['Tu as recopié tes déclinaisons latines à la chandelle.', 'Tu as appris par cœur trois pages de catéchisme. Et une de géographie.', 'Le maître t\'a donné un bon point. Tu le gardes comme un trésor.', 'Tu as récité ta leçon sans trébucher. Le maître a hoché la tête, presque content.', 'Tu as recopié ta leçon dix fois pour qu\'elle rentre. Ça a fini par rentrer.', 'Tu as planché sur un problème de géométrie à la lueur d\'une bougie qui coulait partout.']
    : y < 1990 ? ['Tu as révisé jusqu\'à minuit sous ta couette avec une lampe de poche.', 'Fiches bristol et stylo quatre couleurs : tu es une machine.', 'Tu as compris les équations. Tu as pleuré de joie.', 'Tu as potassé à la bibliothèque jusqu\'à la fermeture.', 'Tu as fait un résumé parfait. Le prof a mis un A+ dans la marge.', 'Tu as relu tes cours en marchant dans la cour, lèvres qui bougent toutes seules.']
      : ['Tu as révisé jusqu\'à 2 h du matin avec du Red Bull.', 'Fiches bristol, surligneurs fluo : tu es une machine.', 'Tu as regardé un tuto de 3 heures à vitesse ×2. Tout est clair.', 'Tu as fait des exercices sur une appli jusqu\'à débloquer un badge en or.', 'Groupe de révision sur un appel vidéo. Deux personnes ont vraiment révisé.', 'Tu as demandé à une IA de t\'expliquer le cours. Elle a fait mieux que le prof.']), 'g'];
}
function skipClass() {
  if (lim('skip', 3)) return ['Même sécher, ça fatigue.', 'x'];
  const y = yearNow();
  S.p.school.grades = clamp(S.p.school.grades - rnd(4, 9)); fx({ happy: rnd(3, 7) });
  if (chance(.15)) { rels('parent').forEach(r => r.rel = clamp(r.rel - 8)); return [y < 1960 ? 'Tu as fait l\'école buissonnière. Le maître est passé voir tes parents. Ta fessée est historique.' : 'Tu as séché. Le CPE a appelé tes parents. Ambiance au dîner.', 'b']; }
  return [pick(y < 1960 ? ['École buissonnière : tu as passé la journée à pêcher des grenouilles.', 'Tu as séché pour aller voir passer le train. Il est passé.', 'Tu as fait semblant d\'être malade. Ta mère y a presque cru.', 'Journée à grimper aux arbres au lieu du catéchisme. Aucun regret.'] : y < 1990 ? ['Tu as séché pour aller à la salle d\'arcade.', 'Après-midi au parc au lieu de l\'histoire-géo. Napoléon attendra.', 'Tu as fait croire à une extinction de voix. Convaincant.', 'Tu as traîné au centre commercial toute la journée. La fuite parfaite.'] : ['Tu as séché pour aller au McDo. Aucun regret.', 'Après-midi au parc au lieu de l\'histoire-géo. Napoléon attendra.', 'Tu as falsifié un mot d\'absence. Signature approximative, ça a marché.', 'Tu as prétexté un rendez-vous médical imaginaire. Journée libre.']), 'n'];
}
function clown() {
  if (lim('clown', 2)) return ['Le prof t\'a déjà à l\'œil. Calme-toi.', 'x'];
  const y = yearNow();
  if (chance(.5)) { fx({ happy: 6 }); return [y < 1960 ? 'Tu as imité le maître pendant qu\'il écrivait au tableau. Toute la classe a pouffé.' : 'Imitation du prof de maths. La classe a explosé de rire. Lui aussi, à l\'intérieur.', 'g']; }
  S.p.school.grades = clamp(S.p.school.grades - 3); fx({ happy: -3 });
  return [y < 1960 ? 'Le maître t\'a mis le bonnet d\'âne et envoyé au coin. Tu as fait le clown au coin aussi.' : 'Deux heures de colle. Tu as fait le clown en colle aussi.', 'b'];
}
function quitSchool() {
  const p = S.p, a = schoolAge();
  if (a && p.age < a && p.school.stage !== 'sup') return [`L'école est obligatoire jusqu'à ${a} ans à ton époque. Désolé.`, 'x'];
  p.school = null; fx({ happy: 5 });
  return [yearNow() < 1900 ? 'Tu arrêtes les études. Ton père dit qu\'il y a du travail aux champs, de toute façon.' : 'Tu as arrêté les études. Ta mère pleure dans la cuisine.', 'b'];
}
function workHard(key = 'job') {
  if (lim('work' + key, 3)) return ['Tu as déjà fait trop d\'heures sup non payées.', 'x'];
  S.p[key].perf = clamp(S.p[key].perf + rnd(5, 12) + Math.round((hid('disc') - 50) / 20)); fx({ happy: -2, health: -1 });
  const y = yearNow();
  return [pick(y < 1800 ? ['Tu as trimé du lever au coucher du soleil. Ton maître a hoché la tête.', 'Tu as fait le travail de deux compagnons. Ils ne t\'ont pas remercié.', 'Tu as réparé un outil que personne d\'autre ne savait réparer.', 'Tu as travaillé sans te plaindre, même sous la pluie. Ça a été remarqué.']
    : y < 1990 ? ['Tu es resté·e tard au bureau. Ton chef l\'a remarqué en partant.', 'Tu as fait le boulot de deux collègues. Ils ont pris le crédit.', 'Tu es arrivé·e avant tout le monde. Même avant le concierge.', 'Tu as résolu un problème que personne n\'arrivait à régler depuis des semaines.', 'Tu as proposé une idée en réunion. Ton chef l\'a reprise comme si c\'était la sienne.']
      : ['Tu as répondu à des mails à 23 h. Ton patron a mis un pouce.', 'Tu as fait le boulot de deux collègues. Ils ont pris le crédit.', 'Tu es arrivé·e avant tout le monde. Même avant la femme de ménage.', 'Tu as pris en charge un dossier que personne ne voulait.', 'Tu as enchaîné les réunions sans boire ni manger. Une légende de l\'open space.', 'Tu as réécrit le rapport de quelqu\'un d\'autre à 2 h du matin pour sauver la deadline.']), 'g'];
}
function askRaise() {
  if (lim('raise', 1)) return ['Une demande par an. Ton patron a de la mémoire.', 'x'];
  const j = S.p.job, y = yearNow();
  if (j.perf > 60 && chance(.5 + (hid('charm') - 50) / 300)) { j.salary = Math.round(j.salary * 1.08 / 100) * 100; fx({ happy: 8 }); return [`Augmentation accordée : ${fmt(j.salary)} par an. ${y < 1800 ? 'Ton maître a grogné en comptant les pièces.' : 'Ton patron a grimacé en signant.'}`, 'g']; }
  j.perf = clamp(j.perf - 10); fx({ happy: -6 }); return [y < 1800 ? 'Refusé. Ton maître t\'a rappelé que beaucoup voudraient ta place.' : 'Refusé. Ton patron a ri, puis t\'a filé un dossier en plus.', 'b'];
}
function quitJob(key = 'job') {
  const t = S.p[key].title; S.p[key] = null; fx({ happy: 6 });
  return [`Démission de ton poste de ${t}. ${yearNow() < 1900 ? 'Tu as rendu ton tablier.' : 'Tu as claqué la porte. Elle s\'est rouverte toute seule.'}`, 'n'];
}
/* ---------- Un peu de vie au boulot : anecdotes par secteur, avertissement avant le licenciement, risque de burn-out ---------- */
const JOB_FLAVOR = {
  clan: [j => [`Grâce à toi, le clan mange à sa faim ce soir. On te garde la meilleure part autour du feu.`, 'g', { perf: 6, happy: 3 }],
    j => [`Un autre ${lc1(j.title)} conteste ta place devant tout le clan. Tu as dû hausser le ton pour ne pas perdre la face.`, 'b', { perf: -5, happy: -3 }]],
  terre: [j => [`Belle récolte cette année. Le seigneur en prend sa part, mais il t'en reste pour tenir l'hiver.`, 'g', { perf: 4, happy: 3, money: Math.round(j.salary * .04) }],
    j => [`La grêle a saccagé une partie du champ. Nuit blanche à réparer les dégâts.`, 'b', { perf: -4, health: -3 }]],
  artisan: [j => [`Une pièce que tu as fabriquée fait l'admiration du quartier. On vient te voir, toi, ${lc1(j.title)}.`, 'g', { perf: 6, happy: 4 }],
    j => [`Une commande ratée, du bois (ou du métal) gâché pour rien. Le client est reparti furieux.`, 'b', { perf: -6, money: -Math.round(j.salary * .03) }]],
  commerce: [j => [`Un gros client te passe une commande inattendue. Ton patron t'offre presque un sourire.`, 'g', { perf: 5, money: Math.round(j.salary * .03) }],
    j => [`Un client exécrable t'a fait une scène pour un rien devant tout le monde. Tu as dû sourire quand même.`, 'b', { perf: -3, happy: -5 }]],
  resto: [j => [`Service du siècle : la salle (ou l'auberge) t'a applaudi·e en cuisine. Le patron paie une tournée.`, 'g', { perf: 6, happy: 5 }],
    j => [`Coup de feu infernal, un plat est parti en retard, un client a hurlé. Classique soirée de ${lc1(j.title)}.`, 'b', { perf: -5, health: -2 }]],
  service: [j => [`Un de tes clients réguliers a vanté ton travail à tout le voisinage. Ta réputation grimpe.`, 'g', { perf: 5, happy: 3 }],
    j => [`Une journée interminable, du sale boulot que personne ne voit jamais, et pas un merci.`, 'b', { perf: -4, happy: -4 }]],
  transport: [j => [`Une livraison impossible menée à bien dans les temps. Même les collègues ont été impressionnés.`, 'g', { perf: 6, happy: 2 }],
    j => [`Panne, embouteillage monstre, retard général : une journée à ne jamais vouloir revivre.`, 'b', { perf: -4, health: -2 }]],
  industrie: [j => [`Ta cadence a tenu toute la semaine sans un accroc. Le chef d'atelier a noté ton nom.`, 'g', { perf: 6, happy: 2 }],
    j => [`Un incident sur la chaîne, du retard à rattraper, et une sirène qui a sonné pour rien de bon.`, 'b', { perf: -5, health: -3 }]],
  btp: [j => [`Le chantier avance plus vite que prévu grâce à toi. Le chef de chantier t'a tapé dans le dos.`, 'g', { perf: 6, happy: 3 }],
    j => [`Un accident évité de peu sur le chantier t'a filé une sacrée frousse. La journée s'est arrêtée là.`, 'b', { perf: -3, health: -4, happy: -4 }]],
  sante: [j => [`Tu as sauvé la situation sur un cas compliqué. Les collègues t'en parlent encore à la pause.`, 'g', { perf: 7, happy: 4 }],
    j => [`Une garde interminable, un patient difficile, et pas une minute pour respirer entre deux urgences.`, 'b', { perf: -4, health: -4, happy: -3 }]],
  savoir: [j => [`Un de tes élèves (ou fidèles) a eu un déclic grâce à toi. Ce genre de moment qui justifie tout.`, 'g', { perf: 6, happy: 5 }],
    j => [`Une classe (ou une assemblée) ingérable, et une hiérarchie qui ne t'a pas soutenu·e une seconde.`, 'b', { perf: -4, happy: -4 }]],
  droit: [j => [`Un dossier gagné contre toute attente. Ton nom circule dans les couloirs pour les bonnes raisons.`, 'g', { perf: 6, happy: 3 }],
    j => [`Montagne de paperasse, procédure qui traîne, et un supérieur qui te met la pression pour rien.`, 'b', { perf: -4, happy: -3 }]],
  finance: [j => [`Un dossier que tu as monté rapporte gros. Ta direction a remarqué, pour une fois.`, 'g', { perf: 6, money: Math.round(j.salary * .02) }],
    j => [`Une erreur de calcul découverte trop tard t'a valu une réunion glaciale avec la direction.`, 'b', { perf: -6, happy: -4 }]],
  tech: [j => [`Tu as sauvé un projet en catastrophe à la dernière minute. Le reste de l'équipe t'en doit une.`, 'g', { perf: 6, happy: 3 }],
    j => [`Une mise en prod qui a mal tourné, des heures à corriger un bug introuvable, et une astreinte gâchée.`, 'b', { perf: -5, health: -2, happy: -3 }]],
  securite: [j => [`Une intervention bien menée t'a valu les félicitations de la hiérarchie.`, 'g', { perf: 6, happy: 3 }],
    j => [`Une garde éprouvante, des tensions sur le terrain, et une nuit sans sommeil à la caserne (ou au poste).`, 'b', { perf: -4, health: -3, happy: -3 }]],
  crea: [j => [`Une de tes créations a tapé dans l'œil de qui il fallait. On commence à parler de toi.`, 'g', { perf: 6, happy: 5 }],
    j => [`Un four complet devant un public clairsemé. Le silence après, pire que les sifflets.`, 'b', { perf: -5, happy: -5 }]],
  rue: [j => [`Une bonne journée dans la rue : les passants ont été généreux, pour une fois.`, 'g', { perf: 4, happy: 3, money: Math.round((j.salary || 8000) * .03) }],
    j => [`La police (ou la maréchaussée) t'a chassé·e de ton coin habituel. Tu recommences ailleurs, encore.`, 'b', { perf: -3, happy: -4 }]],
  divers: [j => [`Une journée particulièrement réussie dans ton drôle de métier de ${lc1(j.title)}.`, 'g', { perf: 5, happy: 3 }],
    j => [`Personne ne comprend vraiment ce que tu fais, encore moins aujourd'hui. Journée frustrante.`, 'b', { perf: -4, happy: -3 }]]
};
function jobFlavor(j) {
  const L = JOB_FLAVOR[j.cat] || JOB_FLAVOR.divers;
  return pick(L)(j);
}
function makeFriend() {
  const p = S.p; if (lim('friend', 2)) return ['Tu as assez de potes pour l\'instant. Enfin, deux.', 'x'];
  const n = npc(null, Math.max(4, p.age - 3), Math.max(6, p.age + 3));
  if (chance(.62 + (hid('charm') - 50) / 250)) { addRel(Object.assign(n, { type: 'friend', rel: rnd(40, 70) })); fx({ happy: 4 }); return [`Nouveau pote : ${n.first}. Vous détestez les mêmes gens, c'est la base.`, 'g']; }
  fx({ happy: -3 }); return [`Tu as tenté de sympathiser avec ${n.first}. ${ag(n, 'Il', 'Elle')} a ${yearNow() >= 2000 ? 'fait semblant de recevoir un appel' : 'soudain eu quelque chose sur le feu'}.`, 'b'];
}
