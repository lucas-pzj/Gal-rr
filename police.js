/* ===== GALÈRE v5.30 — policier·ère / gendarme / archer du guet : patrouilles, enquêtes (petit jeu de déduction), unités, infiltration, bavures ===== */
const isCop = s => !!(s.p.job && proOf(s.p.job) === 'cop');
PRO_INIT.cop = () => ({ solved: 0, wrong: 0, arrests: 0, bav: 0, corrupt: 0, unit: null, inf: null, hero: 0 });
PRO_TRAIN.cop = j => j.id !== 'guet' && yearNow() >= 1900 ? { yrs: 1, n: j.id === 'gendarme' ? ['Élève gendarme', 'Élève gendarme'] : ['Élève gardien de la paix', 'Élève gardienne de la paix'], pay: .7 } : null;
PRO_TRAIN.copExam = () => 'Sortie d\'école, tu reçois ta carte';
PRO_TITLES.cop = (j, r) => {
  if (j.id === 'guet') return gt([['Archer du guet', 'Archère du guet'], ['Sergent du guet', 'Sergente du guet'], ['Lieutenant du guet', 'Lieutenante du guet'], ['Capitaine du guet', 'Capitaine du guet'], ['Chevalier du guet', 'Chevalière du guet']][r]);
  if (j.id === 'gendarme') return gt([['Gendarme', 'Gendarme'], ['Brigadier', 'Brigadière'], ['Adjudant', 'Adjudante'], ['Capitaine de gendarmerie', 'Capitaine de gendarmerie'], ['Colonel de gendarmerie', 'Colonelle de gendarmerie']][r]);
  const y = yearNow(), u = j.pc.unit ? ` (${COP_UNITS[j.pc.unit].n})` : '';
  return gt(y < 1900 ? [['Sergent de ville', 'Sergente de ville'], ['Inspecteur de la Sûreté', 'Inspectrice de la Sûreté'], ['Inspecteur principal', 'Inspectrice principale'], ['Chef de la Sûreté', 'Cheffe de la Sûreté'], ['Préfet de police', 'Préfète de police']][r]
    : [['Gardien de la paix', 'Gardienne de la paix'], ['Brigadier', 'Brigadière'], ['Lieutenant de police', 'Lieutenante de police'], ['Commandant', 'Commandante'], ['Commissaire divisionnaire', 'Commissaire divisionnaire']][r]) + u;
};
const COP_UNITS = {
  pj: { n: 'brigade criminelle', from: 1907, rep: 25, d: 'Meurtres, enlèvements, grosses enquêtes' },
  stups: { n: 'brigade des stups', from: 1950, rep: 25, d: 'Trafics, planques, saisies record' },
  bac: { n: 'BAC', from: 1990, rep: 20, d: 'Interpellations musclées, nuits agitées', g: 'police' },
  elite: { n: yearNow => 'unité d\'élite', from: 1974, rep: 55, d: 'Prises d\'otages, assauts, terrorisme' },
  cyber: { n: 'cybercriminalité', from: 2005, rep: 30, d: 'Hackers, arnaques en ligne, dark web' }
};
COP_UNITS.elite.n = 'unité d\'élite';
PRO_ROWS.cop = (j, pc) => kv('Enquêtes résolues', pc.solved) + (pc.wrong ? kv('Innocents arrêtés', `<span style="color:var(--bad)">${pc.wrong}</span>`) : '') + kv('Interpellations', pc.arrests) + (pc.bav ? kv('Bavures', `<span style="color:var(--bad)">${pc.bav}</span>`) : '') + (pc.inf ? kv('Infiltration', `${ans(pc.inf.y)} sous couverture · couverture ${pc.inf.cover}/100`) : '') + (pc.hero ? kv('Actes de bravoure', pc.hero) : '');

/* ---------- L'enquête : trois suspects, des indices, un coupable ---------- */
const COP_CRIMES = [
  { c: 'Un bijoutier a été cambriolé en pleine nuit.', clue: 'des traces de peinture verte sur le coffre', tells: ['repeint sa boutique en vert la semaine dernière', 'travaille dans une banque', 'tient un salon de coiffure'] },
  { c: 'Un riche négociant a été empoisonné pendant un dîner.', clue: 'le poison venait d\'une fiole d\'apothicaire', tells: ['a fait des études de pharmacie', 'est arrivé après le dessert', 'est allergique au vin'] },
  { c: 'Une recette de banque a disparu entre la caisse et le coffre.', clue: 'le coffre n\'a pas été forcé', tells: ['connaît la combinaison du coffre', 'était en vacances ce jour-là', 'a été embauché hier'] },
  { c: 'Un homme a été retrouvé assommé dans une ruelle.', clue: 'un témoin a vu quelqu\'un boiter en s\'enfuyant', tells: ['s\'est foulé la cheville le soir même', 'est champion régional de course à pied', 'était au cinéma avec dix amis'] },
  { c: 'Une voiture de luxe a été volée sur un parking.', clue: 'la voiture a été démarrée sans clé, en quelques secondes', tells: ['a un passé de mécanicien et de voleur de voitures', 'ne sait pas conduire', 'possède déjà la même voiture'] },
  { c: 'Des milliers d\'euros ont été siphonnés sur des comptes en ligne.', clue: 'l\'attaque venait d\'un ordinateur du quartier, à 3 h du matin', tells: ['est un informaticien insomniaque', 'n\'a pas internet', 'travaille de nuit à l\'hôpital, badge à l\'appui'], from: 2000 }
];
function copCase() {
  const y = yearNow(), L = COP_CRIMES.filter(c => !c.from || y >= c.from), k = pick(L), names = [npc(null, 18, 65), npc(null, 18, 65), npc(null, 18, 65)].map(x => `${x.first} ${x.last}`);
  const order = [0, 1, 2].sort(() => R() - .5);
  return { c: k.c, clue: k.clue, sus: order.map(i => ({ n: names[i], t: k.tells[i], g: i === 0 })), dug: 0 };
}
ev({ id: 'cop_case', title: 'L\'enquête', if: isCop,
  init: () => copCase(),
  t: (s, c) => `${c.c} Indice principal : ${c.clue}. Tes suspects :\n${c.sus.map(x => `• ${x.n}, qui ${x.t}`).join('\n')}${c.dug ? `\nTu as creusé : ${c.sus.find(x => x.out).n} est mis·e hors de cause.` : ''}`,
  c: [0, 1, 2].map(i => [(s, c) => `Arrêter ${c.sus[i].n}`, (s, c) => copAccuse(c, i), (s, c) => !c.sus[i].out])
    .concat([['Creuser encore (interrogatoires, vérifications)', (s, c) => { const inn = c.sus.filter(x => !x.g && !x.out); if (inn.length) pick(inn).out = 1; c.dug = 1; queue('cop_case', c); return ['Tu passes des jours à vérifier les alibis. Une piste tombe.', 'n']; }, (s, c) => !c.dug]]) });
function copAccuse(c, i) {
  const p = S.p, pc = p.job.pc, x = c.sus[i]; pc.act = 1;
  if (x.g) { pc.solved++; pc.arrests++; pc.rep = clamp(pc.rep + (c.dug ? 4 : 6)); fx({ happy: 6 }); return [`${x.n} craque en garde à vue et avoue tout. Affaire résolue : ton commissaire te serre la main devant toute la brigade.`, 'big']; }
  pc.wrong++; pc.rep = clamp(pc.rep - 8); fx({ happy: -8 });
  return [`${x.n} est relâché·e au bout de 48 heures : innocent·e. Le vrai coupable, lui, court toujours. ${yearNow() >= 1950 ? 'La presse parle d\'acharnement policier.' : 'On jase dans le quartier.'}`, 'b'];
}

/* ---------- Actions ---------- */
PRO_ACTS.cop = (j, pc) => {
  const y = yearNow(), L = [];
  L.push({ n: j.id === 'guet' ? 'Faire la ronde de nuit' : 'Patrouiller', d: 'Interpellations, courses-poursuites, imprévus', ic: 'shield', run: () => {
    if (lim('cop_pat', 3)) return ['Tu as usé assez de semelles cette année.', 'x'];
    const r = R();
    if (r < .15) { queue('cop_force'); return proAct(pc, ['', 'q']); }
    if (r < .45) { pc.arrests++; pc.rep = clamp(pc.rep + 2); return proAct(pc, [pick(j.id === 'guet' ? ['Tu surprends un coupeur de bourses sur le pont. Au cachot !', 'Une rixe de taverne : tu ramènes les deux ivrognes au poste.'] : ['Course-poursuite à pied dans les escaliers d\'une cité : tu rattrapes le voleur de sac.', 'Contrôle routier : le conducteur avait 2 g d\'alcool et un coffre plein de contrefaçons.', 'Tu interpelles un cambrioleur en flagrant délit.']), 'g']); }
    if (r < .55) { pc.hero++; pc.rep = clamp(pc.rep + 5); p_fame(3); return proAct(pc, [pick(['Tu sors une famille d\'un immeuble en flammes avant les pompiers.', 'Tu rattrapes un enfant au bord d\'un quai. La vidéo fait le tour du pays.']), 'big']); }
    return proAct(pc, [pick(['Ronde calme. Un chat perché, deux touristes perdus.', 'Huit heures de patrouille, une contravention, un café tiède.']), 'n']);
  } });
  L.push({ n: 'Mener une enquête', d: 'Trois suspects, un seul coupable', ic: 'eye', run: () => { if (lim('cop_enq', 2)) return ['Ton bureau croule déjà sous les dossiers.', 'x']; queue('cop_case'); return proAct(pc, ['', 'q']); } });
  if (j.id === 'police' && y >= 1907) L.push({ n: pc.unit ? `Changer d'unité (${COP_UNITS[pc.unit].n})` : 'Rejoindre une unité spécialisée', d: 'Brigade criminelle, stups, BAC, élite…', ic: 'star', menu: () => Object.entries(COP_UNITS).filter(([k, u]) => y >= u.from && k !== pc.unit).map(([k, u]) => ({ n: cap1(u.n), d: `${u.d} · réputation ${u.rep}`, dis: pc.rep < u.rep, run: () => { if (!chance(.5 + (pc.rep - u.rep) / 80)) return ['Ta candidature est refusée. Le chef d\'unité veut quelqu\'un de plus expérimenté.', 'b']; pc.unit = k; proRetitle(j, true); return proAct(pc, [`Tu rejoins la ${u.n}. Nouvelle équipe, nouveaux risques.`, 'big']); } })) });
  if (y >= 1900 && !pc.inf && pc.rep >= 30) L.push({ n: 'Infiltrer un gang', d: 'Des années sous couverture. Gros coup ou cercueil.', ic: 'mask', danger: 1, run: () => { pc.inf = { y: 0, cover: rnd(60, 80) }; return proAct(pc, ['Nouvelle identité, nouveau look, nouveau passé. Tu commences à fréquenter les bars du gang. Personne ne doit savoir.', 'big']); } });
  if (pc.inf) L.push({ n: 'Faire tomber le réseau', d: pc.inf.y < 2 ? 'Trop tôt : il faut plus de preuves' : 'Déclencher le coup de filet', dis: pc.inf.y < 2, ic: 'gavel', run: () => {
    const ok = chance(.45 + pc.inf.cover / 200); pc.inf = null;
    if (ok) { pc.rep = clamp(pc.rep + 20); pc.arrests += rnd(8, 25); pc.solved++; p_fame(8); fx({ happy: 15 }); return proAct(pc, ['Coup de filet à l\'aube : vingt interpellations, des armes, des millions saisis. Ton nom (le vrai) est cité au journal télévisé.', 'big']); }
    pc.rep = clamp(pc.rep - 5); fx({ health: -15 }); return proAct(pc, ['Le coup de filet foire : quelqu\'un a parlé. Le chef s\'enfuit, et tu prends une balle dans l\'épaule.', 'b']);
  } });
  if (pc.rank < 4 && y >= 1880) L.push({ n: 'Passer un concours interne', d: 'Monter en grade plus vite', ic: 'book', run: () => {
    if (lim('cop_conc', 1)) return ['Le concours n\'a lieu qu\'une fois par an.', 'x'];
    if (chance(.3 + (S.p.st.smarts - 50) / 120 + pc.rep / 300)) { pc.rep = clamp(pc.rep + 12); return proAct(pc, ['Concours réussi ! On te confie plus de responsabilités.', 'g']); }
    return ['Recalé·e. L\'épreuve de procédure pénale t\'a achevé·e.', 'b'];
  } });
  return L;
};
const p_fame = n => { S.p.fame = clamp((S.p.fame || 0) + n); };
PRO_YEAR.cop = (j, pc) => {
  const y = yearNow();
  if (pc.inf) {
    pc.inf.y++; pc.inf.cover = clamp(pc.inf.cover - rnd(5, 15));
    if (chance((100 - pc.inf.cover) / 300)) {
      pc.inf = null;
      if (chance(.25)) { die('démasqué·e par le gang que tu infiltrais.'); return; }
      fx({ health: -25 }); pc.rep = clamp(pc.rep - 8); say('Ta couverture saute : le gang te tend un piège. Tu t\'en sors de justesse, à l\'hôpital, et l\'opération est morte.', 'b', 'Police'); return;
    }
    if (chance(.3)) queue('cop_inf');
  }
  if (pc.bav + pc.corrupt >= 2 && chance(.3)) { queue('cop_igpn'); return; }
  if (y >= 1970 && chance(.12)) { queue('cop_reseau'); return; }
  if (chance(.25)) queue(pick(['cop_bribe', 'cop_force', (y >= 1968 && y <= 1968) || (y >= 2018 && y <= 2019) || chance(.3) ? 'cop_manif' : 'cop_bribe']));
};

/* ---------- Événements ---------- */
ev({ id: 'cop_force', title: 'Une seconde pour décider', if: isCop,
  t: () => pick(['Un suspect s\'enfuit en voiture et fonce vers toi au barrage.', 'Un homme agité refuse le contrôle et met la main dans sa poche.', 'Un cambrioleur s\'enfuit par les toits, un sac de bijoux à la main.']),
  c: [
    [() => yearNow() < 1800 ? 'Tirer l\'épée' : 'Faire usage de ton arme', s => { const pc = s.p.job.pc; if (chance(.55)) { pc.arrests++; pc.rep = clamp(pc.rep + 3); return ['Tu neutralises le suspect. Il était armé : l\'enquête conclut à la légitime défense.', 'n']; } pc.bav++; pc.rep = clamp(pc.rep - 12); fx({ happy: -12 }); return ['Le suspect n\'était pas armé. Bavure. La vidéo circule partout, ta hiérarchie te lâche.', 'b']; }],
    ['Le poursuivre, sans arme', s => { const pc = s.p.job.pc; if (chance(.5 + (s.p.st.health - 50) / 200)) { pc.arrests++; pc.rep = clamp(pc.rep + 4); return ['Course folle, plaquage, menottes. Proprement.', 'g']; } fx({ health: -rnd(5, 12) }); return ['Tu chutes en pleine course. Il s\'échappe, toi tu finis aux urgences.', 'b']; }],
    ['Le laisser filer, appeler des renforts', s => { s.p.job.pc.rep = clamp(s.p.job.pc.rep - 1); return ['Tu préfères ne prendre aucun risque. Les renforts le retrouvent… ou pas.', 'n']; }]
  ] });
ev({ id: 'cop_bribe', title: 'L\'enveloppe', if: isCop,
  t: () => pick(['Un dealer du quartier te propose une enveloppe chaque mois pour que tes patrouilles évitent sa rue.', 'Un tenancier de tripot te glisse une liasse pour fermer les yeux sur ses parties clandestines.']),
  c: [
    ['Accepter', s => { const pc = s.p.job.pc, g = Math.round(pc.base * .3); fx({ money: g }); s.p.dirty = (s.p.dirty || 0) + g; pc.corrupt++; return [`${fmt(g)} en liquide, chaque année. Tu ne regardes plus cette rue. Elle, elle te regarde.`, 'n']; }],
    ['Refuser et le faire tomber', s => { const pc = s.p.job.pc; pc.arrests++; pc.rep = clamp(pc.rep + 5); return ['Tu enregistres la proposition. Il prend trois ans pour corruption active.', 'g']; }]
  ] });
ev({ id: 'cop_igpn', title: 'La police des polices', if: isCop,
  t: () => 'L\'inspection générale ouvre une enquête sur toi. Tes bavures et tes « arrangements » remontent à la surface.',
  c: [
    ['Coopérer et tout avouer', s => { const pc = s.p.job.pc; if (pc.corrupt) { s.p.job = null; return arrest(rnd(1, 3), 'L\'enquête interne confirme la corruption. Révocation et poursuites.', 'corruption'); } pc.rep = clamp(pc.rep - 10); pc.bav = 0; return ['Blâme, mutation, mais tu gardes ta carte. Tu repars de zéro.', 'n']; }],
    ['Nier en bloc', s => { const pc = s.p.job.pc; if (chance(.5)) { pc.bav = 0; pc.corrupt = 0; return ['Faute de preuves, le dossier est classé. Tes collègues te tapent dans le dos.', 'n']; } s.p.job = null; return pc.corrupt ? arrest(rnd(2, 4), 'Les preuves sont accablantes. Révocation, garde à vue, procès.', 'corruption') : ['Révoqué·e. Tu rends ta carte et ton arme.', 'b']; }]
  ] });
ev({ id: 'cop_manif', title: 'Maintien de l\'ordre', if: isCop,
  t: () => { const y = yearNow(); return y === 1968 ? 'Mai 68 : les étudiants dépavent le Quartier latin. Ordre est donné de dégager les barricades.' : y >= 2018 && y <= 2019 ? 'Les gilets jaunes envahissent les Champs-Élysées. Ça dégénère.' : y < 1900 ? 'Une émeute de la faim gronde devant l\'hôtel de ville.' : 'Une manifestation tourne à l\'affrontement. Ta compagnie est en première ligne.'; },
  c: [
    ['Charger', s => { const pc = s.p.job.pc; if (chance(.25)) { pc.bav++; pc.rep = clamp(pc.rep - 8); return ['Un manifestant est gravement blessé. Les images font le tour du monde.', 'b']; } pc.rep = clamp(pc.rep + 2); return ['La place est dégagée. Tu rentres couvert·e de bleus et de peinture.', 'n']; }],
    ['Tenir la ligne et désamorcer', s => { const pc = s.p.job.pc; if (chance(.55)) { pc.rep = clamp(pc.rep + 5); return ['Tu parles avec les meneurs, tu tiens tes hommes : la soirée se termine sans blessé grave.', 'g']; } fx({ health: -8 }); return ['Un pavé te touche au casque. La ligne cède, ta hiérarchie te reproche ton manque de fermeté.', 'b']; }]
  ] });
ev({ id: 'cop_inf', title: 'Sous couverture', if: s => isCop(s) && !!s.p.job.pc.inf,
  t: () => pick(['Le chef du gang te demande de prouver ta loyauté : participer à un « petit » braquage.', 'Un membre du gang commence à poser trop de questions sur ton passé.']),
  c: [
    ['Jouer le jeu jusqu\'au bout', s => { const inf = s.p.job.pc.inf; inf.cover = clamp(inf.cover + 15); fx({ happy: -5 }); return ['Tu fais ce qu\'il faut. Le gang te fait confiance, ta conscience un peu moins.', 'n']; }],
    ['Refuser, trouver une excuse', s => { const inf = s.p.job.pc.inf; inf.cover = clamp(inf.cover - 15); return ['Tu te défiles avec une excuse bancale. On te regarde un peu de travers.', 'b']; }]
  ] });
