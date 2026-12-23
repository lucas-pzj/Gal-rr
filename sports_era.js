/* ===== GALÈRE v3.1 — des sports pour chaque époque : réels, régionaux et inventés ===== */
/* Moteur commun « folk » : les sports d'époque se décrivent par des données (rangs, épreuves, primes, protecteurs,
   grand rendez-vous de l'année, titre de légende, risques). Les sports marqués fake: true sont inventés. */
const RANK_AT = [0, 20, 40, 60, 80];
const SP_CATS = [['equipe', 'Sports d\'équipe'], ['combat', 'Combat et lutte'], ['raquette', 'Raquettes et pelotes'], ['precision', 'Adresse et précision'], ['vitesse', 'Vitesse, chevaux et machines'], ['endurance', 'Course et endurance'], ['glisse', 'Glisse et montagne'], ['arene', 'Jeux, arènes et tournois'], ['futur', 'Sports du futur']];
Object.entries({ foot: 'equipe', basket: 'equipe', rugby: 'equipe', hand: 'equipe', tennis: 'raquette', boxe: 'combat', mma: 'combat', motor: 'vitesse', velo: 'endurance', athle: 'endurance', glad: 'arene', char: 'arene', joute: 'arene', olymp: 'arene' }).forEach(([id, c]) => { SP[id].cat = c; });
Object.assign(SP.glad, { blurb: 'Le glaive, la foule, et parfois la mort' });
Object.assign(SP.char, { blurb: 'Quatre chevaux, une faction, zéro freins' });
Object.assign(SP.joute, { blurb: 'Lance, armure et rançons (noblesse)' });
Object.assign(SP.olymp, { blurb: 'Nu, huilé, couronné d\'olivier' });
Object.assign(SP.motor, { blurb: 'Le pilote paie, jusqu\'à la F1' });
Object.assign(SP.mma, { blurb: 'Légal en France depuis 2020' });

function FK(id, o) {
  SP[id] = Object.assign({ kind: 'folk', to: 99999, start: 10, peak: [22, 30], ret: 36, per: [3, 6], unit: ['épreuve', 'épreuves'], diff: 45, prize: [100, 400] }, o);
  SP[id].proFrom = o.pro ? o.pro.from : 99999;
}
function folkRankIdx(sp) { const r = (sp && sp.rp) || 0; let i = 0; RANK_AT.forEach((t, k) => { if (r >= t) i = k; }); return i; }
function folkRank(sp) { const D = SP[sp.id]; if (D.legendRank && S.p.flags['lg_' + sp.id]) return gx(fv(D.legendRank)); const R0 = fv(D.ranks) || ['Débutant']; return gx(R0[Math.min(folkRankIdx(sp), R0.length - 1)]); }
const deN = D => D.de || (/^[aeiouyéèêâîôûœ]/i.test(D.n) ? 'd\'' : 'de ') + lc1(D.n);
const spInv = id => !!(SP[id] && SP[id].fake);

function folkSeason(sp) {
  const p = S.p, D = SP[sp.id], y = yearNow(), tag = D.tag || D.n;
  if (sp.stage === 'free' || sp.stage === 'formation') sp.stage = 'amateur';
  const pro = sp.stage === 'pro';
  if (D.cc && !D.cc.includes(p.country)) { sp.form = clamp(sp.form - 12); say(`Personne ne pratique ${D.art || 'ton sport'} ici. Tu t'entraînes seul${G('', 'e')}, en rêvant du pays.`, 'n', tag); return; }
  if (D.only && !D.only(p)) { sp.stage = 'ret'; sp.con = null; say(fv(D.onlyTxt) || 'Tu ne remplis plus les conditions pour concourir. Fin de carrière.', 'n', tag); return; }
  if (p.age < (D.comp || D.start + 2)) { say(`Année d'apprentissage. ${pick(fv(D.train))}`, 'n', tag); return; }
  if (D.hook) { D.hook(sp, y); if (S.dead || !p.sport) return; }
  const perf = perfOf(sp), K = folkPay(y), r0 = folkRankIdx(sp);
  const n = rnd(D.per[0], D.per[1]); let w = 0, gain = 0;
  for (let i = 0; i < n; i++) {
    const opp = D.diff + (sp.rp || 0) * .42 + rnd(-6, 8);
    if (chance(1 / (1 + Math.exp(-((perf - opp) / 7))))) { w++; sp.rp = clamp((sp.rp || 0) + rnd(2, 5)); gain += rnd(D.prize[0], D.prize[1]) * (pro ? 1 : .4); }
    else { sp.rp = clamp((sp.rp || 0) - rnd(2, 5)); if (D.loss) gain -= rnd(D.loss[0], D.loss[1]); }
  }
  sp.rec.w += w; sp.rec.l += n - w; sp.stats.tot += n; sp.stats.wins += w;
  /* Le risque de mourir dépend des défaites de la saison (au plus trois comptées) */
  const dth = fv(D.death); if (dth && n > w && chance(dth[0] * Math.min(3, n - w) * (1.25 - hid('luck') / 200))) { die(dth[1]); return; }
  gain = Math.round(gain * K);
  const r1 = folkRankIdx(sp); sp.lvl = r1;
  const good = w * 2 >= n, U = fv(D.unit);
  say(`Saison ${deN(D)} : ${w} victoire${w > 1 ? 's' : ''} en ${n} ${n > 1 ? U[1] : U[0]}. ${pick(fv(good ? D.winL : D.loseL) || [''])}${gain > 0 ? ` Gains : ${fmt(gain)}.` : gain < 0 ? ` Pertes : ${fmt(-gain)}.` : ''}`, good ? 'g' : 'n', tag);
  if (gain) fx({ money: gain });
  if (r1 > r0) { say(`Tu deviens ${lc1(folkRank(sp))} !`, 'g', tag); fx({ happy: 5 }); }
  if (!pro) p.fame = clamp(p.fame + r1 * 2);
  /* Le grand rendez-vous de l'année */
  const B = D.big;
  if (B && (!B.when || B.when(y)) && r1 >= (B.minRank != null ? B.minRank : 1)) {
    if (B.ev) { const e = EV[B.ev]; if (e && (!e.if || e.if(S))) queue(B.ev); }
    else if (perf >= B.need - 12) {
      const bn = fv(B.n);
      if (perf >= B.need && chance(Math.min(.6, .22 + (perf - B.need) / 45))) {
        const pr = Math.round((fv(B.prize) || 0) * K * (.8 + R() * .4)), pn = gx(fv(B.pal)), nb = sp.pal.filter(x => x.startsWith(pn + ' ')).length + 1;
        sp.pal.push(`${pn} ${palY(y)}`); p.fame = clamp(p.fame + 8); fx({ happy: nb > 1 ? 8 : 15, money: pr });
        const again = nb > 1 ? pick([`tu gagnes encore ! C'est ton ${nb}e titre. ${pick(['Tes rivaux commencent à te détester.', 'Le public scande ton nom avant même la fin.', 'Tu ne sais plus où ranger les trophées.', 'On parle d\'une dynastie.'])}`, `${nb}e victoire. Tu fais ça les yeux fermés, ou presque.`]) : fv(B.txt);
        say(`${cap1(bn)} : ${again}${pr ? ` Prime : ${fmt(pr)}.` : ''}`, 'big', tag);
        if (B.after && EV[B.after]) queue(B.after);
      } else say(`${cap1(bn)} : ${pick(fv(B.lose) || ['tu sors dès le premier tour', 'tu tombes en demi-finale', 'tu perds la finale, à un cheveu', 'tu finis dans le ventre mou du classement'])}.`, 'n', tag);
    }
  }
  /* Le titre de légende (une fois par vie) */
  const Lg = D.legend;
  if (Lg && (!Lg.when || Lg.when(y)) && !p.flags['lg_' + sp.id] && sp.rp >= 85 && perf >= Lg.need && chance(.5)) {
    if (Lg.ev) { if (EV[Lg.ev] && !S.queue.some(q => q.id === Lg.ev)) queue(Lg.ev); }
    else { p.flags['lg_' + sp.id] = 1; sp.pal.push(`${gx(fv(Lg.pal))} ${palY(y)}`); p.flags.legend = 1; p.fame = 100; fx({ happy: 25, money: Math.round((Lg.prize || 0) * K) }); say(fv(Lg.txt), 'big', tag); }
  }
  if (D.oly && D.oly(y) && r1 >= 2 && p.age >= 15 && p.age <= 42 && perf >= 70) {
    const gn = D.olyName ? D.olyName(y) : `Jeux olympiques de ${olympicCity(y)}`;
    const med = perf >= 90 ? pick(['or', 'or', 'argent']) : perf >= 84 ? pick(['argent', 'bronze', null]) : perf >= 78 ? pick(['bronze', null, null]) : null;
    if (med) { sp.pal.push(`Médaille ${medDe(med)} olympique ${y}`); p.fame = clamp(p.fame + 15); fx({ happy: 20 }); say(`${gn} : MÉDAILLE ${medDe(med).toUpperCase()} !${D.olyTxt ? ' ' + fv(D.olyTxt) : ''}`, 'big', tag); }
    else say(`${gn} : tu termines ${pick(['au pied du podium', 'en quart de finale', 'dès le premier tour'])}.`, 'n', tag);
  }
  if (D.nat) natCall(sp, perf, 76);
  /* Protecteurs, employeurs, contrats */
  const P = D.pro;
  if (P && !pro && y >= P.from && p.age >= D.start + 3 && p.age <= D.peak[1] + 4 && perf >= P.need - 3 && chance(.4) && !S.queue.some(q => q.id === 'sp_offers')) {
    const o = makeOffers(sp.id, perf); if (o.length) { sp.offers = o; queue('sp_offers', { why: fv(P.why) || 'Ta réputation a fait du bruit' }); }
  }
  if (pro && sp.con) {
    if (D.rankSal) sp.con.sal = Math.round(Math.max(D.rankSal[r1], p.flags['lg_' + sp.id] ? D.rankSal[4] * 1.5 : 0) * K / 100) * 100;
    if (!D.noExpire && --sp.con.y <= 0) {
      const o = P ? makeOffers(sp.id, perf) : [];
      if (P && perf >= P.need - 6) o.unshift({ club: sp.con.club, lvl: 0, comp: gx(fv(P.comp)), sal: Math.round(Math.max(folkSal(D, perf, sp) * 1.05, Math.min(sp.con.sal, folkSal(D, perf, sp) * 1.3)) / 100) * 100, y: rnd(1, 3), fee: 0, renew: true, lab: fv(P.lab), zero: P.zero });
      sp.offers = o;
      if (o.length) queue('sp_offers', { why: 'Ton engagement arrive à son terme' });
      else { const c0 = sp.con.club; sp.stage = 'amateur'; sp.con = null; say(`Fin de ton engagement avec ${c0}. Personne ne te reprend : tu redeviens amateur, ce qui veut dire « pauvre ».`, 'b', tag); }
    }
  }
  if (D.evs) for (const [eid, pr] of D.evs) { const e = EV[eid]; if (e && chance(pr) && (!e.if || e.if(S)) && !S.queue.some(q => q.id === eid)) { queue(eid); break; } }
}

/* Menus : tous les sports ouverts, rangés par famille (ton sport en premier) */
function sportMenu() {
  const p = S.p, sp = p.sport, mineId = sp && sp.stage !== 'ret' ? sp.id : null;
  const rank = id => id === mineId ? -1 : SP_CATS.findIndex(c => c[0] === SP[id].cat);
  return Object.keys(SP).filter(id => sportOpen(id)).sort((a, b) => rank(a) - rank(b) || SP[a].n.localeCompare(SP[b].n, 'fr')).map(id => {
    const D = SP[id], mine = id === mineId, cat = SP_CATS.find(c => c[0] === D.cat);
    const lvl = mine ? `${stageLabel(sp)} · niveau ${p.skills[id] || 0}/100` : `Ton niveau : ${p.skills[id] || 0}/100${p.gift === id ? ' · ton don' : ''}`;
    return { g: mine ? 'Ton sport' : cat ? cat[1] : 'Autres', n: D.n, d: p.age < D.start ? `Dès ${D.start} ans${D.blurb ? ' · ' + D.blurb : ''}` : `${!mine && D.blurb ? D.blurb + (D.fake ? ' (sport inventé)' : '') + ' · ' : ''}${lvl}`, dis: p.age < D.start, run: () => trainSport(id) };
  });
}
function tryoutIds() {
  const y = yearNow();
  return Object.keys(SP).filter(id => { const D = SP[id]; if (!sportOpen(id)) return false; return D.kind === 'folk' ? !!(D.pro && y >= D.pro.from) : ['team', 'cycling'].includes(D.kind) && y >= D.proFrom; });
}

/* ================= PRÉHISTOIRE ================= */
const CLANS = ['le clan du Grand Cerf', 'le clan des Bisons', 'le clan de la Rivière', 'le clan des Hyènes rieuses', 'le clan de la Falaise rouge'];
FK('propul', { n: 'Lancer au propulseur', blurb: 'La sagaie, l\'arme de pointe du Magdalénien', cat: 'precision', from: -22000, to: -3001, start: 7, peak: [20, 30], ret: 40,
  art: 'le lancer au propulseur', clubLbl: 'Clan', club: 'le campement du clan', unit: ['concours', 'concours'], per: [2, 4], prize: [200, 600],
  join: 'Ton oncle te taille un propulseur en bois de renne, décoré d\'un bouquetin. Tu le lances. Il revient dans ta figure.',
  train: ['Tu vises une peau de bête tendue entre deux arbres. Tu tues un buisson.', 'Mille lancers sur une souche. Ton épaule hurle.', 'Tu t\'entraînes sur des lapins. Les lapins gagnent.'],
  winL: ['Ta sagaie siffle et se plante pile au centre. Les anciens hochent la tête.', 'Tu bats un chasseur deux fois plus vieux. Il fait semblant d\'avoir le soleil dans les yeux.'],
  loseL: ['Ta sagaie part dans les fourrés. On ne l\'a jamais retrouvée.', 'Un gamin du clan voisin te bat. Il a huit ans.'],
  ranks: [['Gamin qui lance des cailloux', 'Gamine qui lance des cailloux'], ['Lanceur', 'Lanceuse'], 'Fine sagaie', 'Œil-de-Faucon', 'Légende des clans'],
  big: { n: 'le Grand Rassemblement des clans', need: 64, prize: 900, pal: 'Gagnant·e du Rassemblement des clans', txt: 'tu plantes ta sagaie dans la cible de peau à cinquante pas. Cinq clans hurlent ton nom. On t\'offre la plus belle fourrure et trois demandes en union.' },
  legend: { need: 86, pal: ['Celui qui abat les mammouths à cent pas', 'Celle qui abat les mammouths à cent pas'], txt: 'Ta légende dépasse les montagnes : on peint ta silhouette et ton propulseur sur la paroi de la grotte sacrée. Dans 20 000 ans, des archéologues se disputeront sur ton cas.' },
  pro: { from: -22000, need: 62, sal: [1500, 3000, 6000], who: () => CLANS, lab: 'Rejoindre', comp: ['Lanceur attitré du chef', 'Lanceuse attitrée du chef'], seek: 'Proposer tes services à un autre clan', why: 'Des clans voisins ont vu tes lancers' },
  inj: [['épaule démise à force de lancer', 1, 3], ['doigt écrasé par un caillou', 1, 1], ['coup de corne d\'aurochs pendant une démonstration', 2, 4]],
  master: ['Maître des sagaies', 'Maîtresse des sagaies'], evs: [['sp_mammouth', .25]] });

FK('lutteclan', { n: 'Lutte du clan', blurb: 'Corps à corps autour du feu', cat: 'combat', from: -40000, to: -3001, start: 8, peak: [20, 28], ret: 34,
  art: 'la lutte du clan', clubLbl: 'Clan', club: 'le cercle de pierres du clan', unit: ['corps-à-corps', 'corps-à-corps'], per: [3, 6], prize: [150, 500],
  join: 'Tu entres dans le cercle de pierres pour la première fois. Un grand costaud te soulève et te pose dans les orties. Bienvenue.',
  train: ['Tu luttes avec un jeune ours mort pour t\'entraîner. Il se défend mal, mais il pue.', 'Tu soulèves des pierres jusqu\'à ce que tes bras tremblent.', 'Tu apprends la prise du sanglier : tête baissée, on fonce.'],
  winL: ['Tu fais toucher les épaules à ton adversaire dans la boue. Le clan tape sur des os en rythme.', 'Tu soulèves ton rival et tu le jettes hors du cercle. Il atterrit dans le repas.'],
  loseL: ['Tu manges de la terre. Beaucoup de terre.', 'Ton adversaire t\'a mordu·e. Ce n\'était pas interdit.'],
  ranks: [['Petit teigneux', 'Petite teigneuse'], ['Lutteur', 'Lutteuse'], 'Brise-côtes', ['Ours du clan', 'Ourse du clan'], ['Fils du Tonnerre', 'Fille du Tonnerre']],
  big: { n: 'la grande lutte du solstice', need: 64, prize: 600, pal: 'Gagnant·e de la lutte du solstice', txt: 'tu bats les champions de trois clans pendant la nuit la plus longue. Tu as droit au cœur du renne, cru, devant tout le monde.' },
  legend: { need: 87, pal: ['Invaincu du Tonnerre', 'Invaincue du Tonnerre'], txt: 'Plus personne n\'ose entrer dans le cercle contre toi. Les mères disent aux enfants : « Mange ta soupe de racines, sinon le Tonnerre viendra. » C\'est de toi qu\'elles parlent.' },
  death: [.003, 'la nuque brisée dans un corps-à-corps qui a dégénéré. Le clan a gardé ton crâne en souvenir.'],
  inj: [['côtes enfoncées', 1, 3], ['oreille arrachée à moitié', 1, 1], ['épaule démise', 1, 3]], evs: [['sp_chef', .12]] });

FK('traque', { n: 'Course de la grande traque', blurb: 'Courir après un cerf jusqu\'à ce qu\'il abandonne', cat: 'endurance', from: -40000, to: -3001, start: 8, peak: [22, 32], ret: 40,
  art: 'la course de traque', clubLbl: 'Clan', club: 'les pistes autour du campement', unit: ['course', 'courses'], per: [3, 5], prize: [150, 450],
  join: 'Les chasseurs t\'emmènent pour ta première traque : courir des heures derrière une antilope jusqu\'à ce qu\'elle s\'effondre de fatigue. Tu t\'effondres avant elle.',
  train: ['Tu cours jusqu\'à la rivière et retour, trois fois. Tes pieds sont en cuir maintenant.', 'Tu cours sous le soleil sans boire. Le chaman dit que c\'est bon pour l\'âme. Ton âme n\'est pas d\'accord.'],
  winL: ['Tu épuises un cerf en une demi-journée. Il se couche, tu te couches à côté.', 'Tu arrives premier·e au rocher des messagers. Les autres arrivent à la nuit.'],
  loseL: ['Tu t\'es perdu·e dans la forêt. On t\'a retrouvé·e trois jours plus tard, en train de parler à un champignon.', 'Le cerf a gagné. Il t\'a même attendu·e pour se moquer.'],
  ranks: ['Petites jambes', ['Coureur', 'Coureuse'], 'Pied-Léger', 'Souffle-Long', ['Celui qui épuise les cerfs', 'Celle qui épuise les cerfs']],
  big: { n: 'la course des messagers entre les clans', need: 63, prize: 600, pal: ['Messager le plus rapide des clans', 'Messagère la plus rapide des clans'], txt: 'tu portes le bâton de message d\'un campement à l\'autre en une seule journée. On te donne un collier de coquillages percés, la monnaie la plus chère du monde.' },
  pro: { from: -40000, need: 60, sal: [1200, 2500, 5000], who: () => CLANS, lab: 'Courir pour', comp: ['Messager des clans', 'Messagère des clans'], seek: 'Devenir messager·ère', why: 'Les chefs cherchent un messager rapide' },
  inj: [['épine dans la plante du pied', 1, 1], ['cheville tordue dans un terrier', 1, 2], ['coup de chaleur', 1, 1]] });

FK('crane', { n: 'Balle-crâne', fake: true, blurb: 'Un crâne d\'aurochs, deux clans, une grotte', cat: 'equipe', from: -12000, to: -3001, start: 8, peak: [20, 28], ret: 33,
  art: 'la balle-crâne', clubLbl: 'Équipe', club: 'l\'équipe de balle-crâne du clan', unit: ['partie', 'parties'], per: [3, 6], prize: [200, 600],
  join: 'Règles de la balle-crâne : deux clans, un crâne d\'aurochs, et le but est de le rapporter dans sa propre grotte. Tout est permis, sauf mordre le chaman. (Sport inventé, mais franchement crédible.)',
  train: ['Tu t\'entraînes à courir avec un crâne sous le bras. Il te regarde.', 'Le capitaine t\'apprend la feinte du mammouth : tu fais semblant de tomber, puis tu tombes vraiment.'],
  winL: ['Tu marques en plongeant dans la grotte avec le crâne. Tu as fait peur à une famille de chauves-souris.', 'Ton clan gagne, et le chaman déclare que les esprits sont satisfaits. Il dit ça à chaque fois.'],
  loseL: ['Le clan d\'en face a caché le crâne sous une peau d\'ours. Personne ne l\'a vu venir.', 'Défaite. Ton capitaine boude dans un coin de la grotte.'],
  ranks: [['Ramasseur de crâne', 'Ramasseuse de crâne'], ['Joueur', 'Joueuse'], ['Porte-crâne', 'Porte-crâne'], ['Capitaine du clan', 'Capitaine du clan'], ['Dieu vivant du crâne', 'Déesse vivante du crâne']],
  big: { n: 'la Coupe du Grand Crâne des solstices', need: 64, prize: 800, pal: 'Coupe du Grand Crâne', txt: 'ton clan rapporte le Grand Crâne, un vieux crâne de rhinocéros laineux poli par des générations de mains sales. Fête jusqu\'à l\'aube et danse autour du feu.' },
  pro: { from: -12000, need: 60, sal: [1200, 2500, 6000], who: () => ['les Mangeurs de Moelle', 'les Crânes Fendus', 'les Fils du Bison', 'les Hyènes de la Rivière'], lab: 'Rejoindre', comp: 'Ligue des clans', seek: 'Chercher un autre clan', why: 'Des clans rivaux veulent te débaucher' },
  death: [.003, 'd\'un coup de crâne d\'aurochs en pleine tempe. Ironique.'],
  inj: [['nez cassé par une corne', 1, 2], ['clavicule fêlée dans une mêlée', 1, 3]], evs: [['sp_crane', .2]] });

/* ================= ANTIQUITÉ ================= */
FK('heraia', { noAgent: true, n: 'Jeux Héraia', blurb: 'La course des jeunes filles à Olympie', cat: 'endurance', from: -600, to: 393, sex: 'F', start: 10, peak: [14, 19], ret: 22, comp: 12,
  art: 'la course des Héraia', clubLbl: 'Gymnase', club: 'le gymnase des jeunes filles', unit: ['course', 'courses'], per: [3, 5], prize: [200, 500], de: 'de course',
  join: 'Tu t\'entraînes pour les Héraia, les jeux réservés aux jeunes filles en l\'honneur d\'Héra. Seize femmes d\'Élis organisent tout et tissent une robe neuve pour la déesse.',
  train: ['Tu cours sur le stade, cheveux lâchés. Les garçons n\'ont pas le droit de regarder. Ils regardent quand même.', 'Tu travailles ton départ : la course est un peu plus courte que celle des hommes, d\'environ un sixième.'],
  winL: ['Tu gagnes la course des filles de ton âge. Ta mère fait des sacrifices à Héra pendant une semaine.', 'Tu dépasses toutes les autres dans la dernière ligne droite.'],
  loseL: ['Tu t\'emmêles dans ta tunique au départ.', 'Une fille de Sparte te dépasse sans même transpirer.'],
  ranks: ['Fillette du gymnase', 'Coureuse', 'Pied-de-biche', 'Favorite d\'Héra', 'Couronnée d\'Héra'],
  big: { n: 'les Héraia d\'Olympie', when: y => ((y % 4) + 4) % 4 === 2, need: 62, prize: 500, pal: 'Couronne d\'olivier des Héraia', txt: 'tu cours les cheveux lâchés, la tunique au-dessus du genou et l\'épaule droite nue, comme le veut la tradition. Tu gagnes ! Couronne d\'olivier, une part de la vache sacrifiée à Héra, et le droit de faire peindre ton portrait dans son temple.' },
  only: p => !rels('spouse').length, onlyTxt: 'Te voilà mariée : les Héraia sont réservées aux jeunes filles. Tu suspends ta tunique de course dans le temple.',
  inj: [['cheville tordue sur le stade', 1, 2], ['claquage', 1, 2]] });

FK('harpastum', { n: 'Harpastum', blurb: 'Le ballon des légionnaires romains', cat: 'equipe', from: -100, to: 475, sex: 'M', start: 12, peak: [21, 29], ret: 34, de: 'de harpastum',
  art: 'l\'harpastum', clubLbl: 'Équipe', club: y => y < -52 ? 'le terrain derrière le camp romain' : 'la cour des thermes', unit: ['partie', 'parties'], per: [4, 8], prize: [300, 900],
  join: 'Tu découvres l\'harpastum : une petite balle dure, un terrain de terre battue, des passes, des feintes et beaucoup de plaquages. Le médecin Galien recommande ce jeu pour la santé. Il n\'a jamais joué.',
  train: ['Tu travailles tes passes contre le mur des thermes. Un sénateur se plaint du bruit.', 'Plaquages au sol avec des légionnaires. Tu sens le cuir et l\'ail.'],
  winL: ['Tu marques en dribblant trois légionnaires. Le centurion parie sur toi la prochaine fois.', 'Victoire ! Tu fêtes ça aux thermes, dans le bassin chaud.'],
  loseL: ['Un Germain de deux mètres t\'a écrasé·e contre une colonne.', 'Défaite. Ton équipe accuse l\'arbitre, qui est aussi le cuisinier.'],
  ranks: ['Recrue des thermes', 'Joueur de harpastum', 'Terreur du champ de Mars', 'Favori de la légion', 'Légende des thermes'],
  big: { n: 'le tournoi des Saturnales', need: 64, prize: 3000, pal: 'Vainqueur du tournoi des Saturnales', txt: 'ton équipe gagne le tournoi de décembre. Pendant les Saturnales, les esclaves sont servis par leurs maîtres et toi, on te sert du vin de Falerne.' },
  pro: { from: -100, need: 60, sal: [3000, 6000, 15000], who: y => y < -52 ? ['un riche marchand de Massalia', 'un tribun romain de passage', 'la garnison de Narbo Martius'] : ['la garnison de Lugdunum', 'les thermes de Lutèce', 'la IIe légion Augusta', 'un riche sénateur gaulois'], lab: 'Jouer pour', comp: 'Joueur d\'harpastum', seek: 'Chercher un riche protecteur', why: 'Des notables veulent une équipe qui gagne' },
  inj: [['nez cassé par un plaquage', 1, 2], ['cheville tordue sur les pavés', 1, 2], ['épaule démise dans une mêlée', 2, 3]] });

FK('lugnasad', { n: 'Jeux de Lugnasad', blurb: 'Lancer de pierre, course et lutte chez les Celtes', cat: 'arene', from: -500, to: 300, sex: 'M', cc: ['FR', 'BE', 'CH', 'GB', 'DE', 'ES'], start: 12, peak: [22, 30], ret: 38, de: 'des jeux de Lugnasad',
  art: 'les jeux celtes', clubLbl: 'Tribu', club: 'la clairière de la tribu', unit: ['épreuve', 'épreuves'], per: [3, 5], prize: [300, 900],
  join: 'Au début du mois d\'août, la tribu fête le dieu Lug : marché, mariages, procès et surtout concours de force. Tu t\'inscris au lancer de pierre. La pierre est plus lourde que toi.',
  train: ['Tu soulèves la pierre du champion devant les vaches. Elles ne sont pas impressionnées.', 'Tu cours dans la forêt avec un sanglier sur le dos. Le druide dit que c\'est sacré. Le sanglier, lui, est mort.'],
  winL: ['Tu lances la pierre plus loin que le fils du chef. Le chef fait la grimace.', 'Tu gagnes la course autour de l\'oppidum. On te tend une corne d\'hydromel.'],
  loseL: ['Ta pierre est retombée sur ton pied.', 'Tu as perdu la lutte contre un forgeron. Il sent le charbon et la victoire.'],
  ranks: ['Jeune braillard', 'Concurrent', 'Champion du village', 'Champion de la tribu', 'Héros chanté par les bardes'],
  big: { n: y => y < -52 ? 'la grande fête de Lug' : 'la fête du 1er août à Lugdunum', need: 64, prize: 2500, pal: 'Champion de la fête de Lug', txt: 'tu remportes la pierre, la course et la lutte. Les bardes composent une chanson sur toi. Elle est longue. Très longue.' },
  pro: { from: -500, need: 60, sal: [3000, 6000, 12000], who: y => y < -52 ? ['un chef arverne', 'un noble éduen', 'le roi des Parisii', 'un chef des Volques'] : ['un notable gallo-romain', 'un riche aristocrate éduen', 'le sanctuaire de Lugdunum'], lab: 'Entrer au service de', comp: 'Champion de la tribu', seek: 'Chercher un chef à servir', why: 'Les chefs aiment s\'entourer de champions' },
  inj: [['hernie après la pierre du champion', 2, 3], ['épaule démise à la lutte', 1, 3]] });

/* ================= HAUT MOYEN ÂGE ================= */
FK('francisque', { n: 'Lancer de francisque', fake: true, blurb: 'La hache de jet des Francs, en concours', cat: 'precision', from: 450, to: 900, sex: 'M', cc: ['FR', 'BE', 'DE', 'CH'], start: 12, peak: [22, 32], ret: 40, de: 'de lancer de francisque',
  art: 'le lancer de francisque', clubLbl: 'Clan', club: 'le champ derrière la grande maison du chef', unit: ['concours', 'concours'], per: [3, 5], prize: [200, 700],
  join: 'Les guerriers francs lancent leur francisque, une petite hache de jet, sur des troncs. Toi, tu en fais un concours. (Le concours est inventé, la hache est réelle.)',
  train: ['Tu lances ta hache sur un tronc toute la journée. Le tronc perd.', 'Tu t\'entraînes sur une porte de grange. Le propriétaire te poursuit avec une fourche.'],
  winL: ['Ta francisque se plante pile entre deux nœuds du bois. On te tape dans le dos à te décrocher l\'épaule.', 'Tu bats un leude du roi. Il te propose de boire dans sa corne.'],
  loseL: ['Ta hache a rebondi sur le tronc et a failli décapiter le juge.', 'Défaite. Tu accuses le manche, puis le vent, puis ta mère.'],
  ranks: ['Gamin à la hachette', 'Lanceur', 'Bras de fer', 'Hache du roi', 'Légende des Francs'],
  big: { n: 'le grand concours du Champ de Mars', need: 64, prize: 2000, pal: 'Vainqueur du Champ de Mars', txt: 'à l\'assemblée de printemps des guerriers francs, ta francisque fend la cible devant le roi. Il t\'offre un bracelet en or et une ferme. Enfin, une ferme avec des serfs dedans.' },
  pro: { from: 450, need: 60, sal: [3000, 6000, 12000], who: () => ['un comte du roi', 'un leude mérovingien', 'un évêque qui a besoin de gardes', 'le maire du palais'], lab: 'Entrer au service de', comp: 'Garde d\'élite', seek: 'Chercher un seigneur', why: 'Les puissants recrutent des bras sûrs' },
  inj: [['entaille au pied (rebond)', 1, 2], ['tendinite du coude', 1, 3]] });

/* ================= MOYEN ÂGE ================= */
FK('soule', { noAgent: true, n: 'Soule', blurb: 'L\'ancêtre ultra-violent du rugby', cat: 'equipe', from: 1150, to: 1913, sex: 'M', cc: ['FR'], start: 12, peak: [20, 30], ret: 40,
  art: 'la soule', clubLbl: 'Paroisse', club: () => `la paroisse ${deArt(S.p.city)}`, unit: ['partie', 'parties'], per: [2, 4], prize: [150, 600], diff: 44,
  join: 'Mardi gras : la paroisse affronte celle d\'à côté. Le but est de ramener la soule, une boule de cuir bourrée de son, dans son village. Il y a deux cents joueurs, pas de règles et pas d\'arbitre.',
  train: ['Tu t\'entraînes à traverser des haies en courant. Les haies gagnent souvent.', 'Tu cours dans la boue avec un sac de son sous le bras. Les poules te regardent bizarrement.', 'Les mariés affrontent les célibataires. Tu es célibataire : tu prends cher.'],
  winL: ['Tu rapportes la soule sous le porche de l\'église. Le curé fait semblant de ne pas être content.', 'La paroisse d\'en face rentre chez elle en boitant. Toi, tu as perdu une chaussure et gagné une réputation.'],
  loseL: ['Tu as passé deux heures au fond d\'une mêlée, la tête dans le fumier.', 'La soule est partie dans l\'étang. Tu l\'as suivie. Tu ne sais pas nager.'],
  ranks: ['Gamin de la paroisse', 'Souleur', 'Pilier de la mêlée', 'Terreur du canton', 'Légende de la soule'],
  big: { n: 'la grande soule du Mardi gras', need: 64, prize: 1500, pal: 'Vainqueur de la soule du Mardi gras', txt: 'après six heures de mêlée dans les champs, les haies et la rivière, tu rapportes la soule dans ta paroisse. On te porte en triomphe jusqu\'à la taverne. Il te manque une dent.' },
  legend: { need: 86, pal: 'Roi de la soule', txt: 'Trente ans plus tard, on parle encore de toi à la veillée : celui qui a traversé la rivière avec la soule entre les dents et trois gars accrochés aux jambes.' },
  death: [.002, 'étouffé sous une mêlée de soixante paysans, la soule serrée contre ton ventre.'],
  inj: [['côtes cassées dans la mêlée', 1, 3], ['œil au beurre noir (et un peu crevé)', 1, 2], ['jambe cassée en traversant une haie', 3, 5], ['quasi-noyade dans la rivière', 1, 1]],
  master: 'Vieux souleur', evs: [['sp_soule_ban', .18]] });

FK('paume', { n: 'Jeu de paume', blurb: 'L\'ancêtre du tennis, le sport des rois', cat: 'raquette', from: 1200, start: 8, peak: [24, 32], ret: 40,
  art: 'le jeu de paume', clubLbl: 'Tripot', club: y => y < 1500 ? 'le cloître du monastère' : 'un tripot du quartier', unit: ['partie', 'parties'], per: [4, 8], prize: [200, 900],
  join: y => y < 1500 ? 'Tu frappes une balle de laine contre les murs du cloître, à main nue. Les moines y jouent aussi, en cachette de l\'abbé. Ta paume devient rouge.' : 'Tu entres dans un tripot, une salle couverte où l\'on joue à la paume. On te prête une raquette en boyau et on t\'apprend à crier « Tenez ! » avant de servir.',
  train: y => y < 1500 ? ['Mille frappes à main nue contre le mur. Tu ne sens plus ta main.', 'Tu enfiles un gant de cuir. Tu te sens invincible.'] : ['Tu travailles ton service sur le toit en pente de la galerie.', 'Le maître paumier te fait viser la grille. Tu vises le maître paumier.'],
  winL: ['Tu gagnes en visant la grille. Le marqueur annonce la chasse. Les spectateurs, à la galerie, parient sur la suivante.', 'Victoire en trois sets. On boit à ta santé, et à tes paris.'],
  loseL: ['La balle t\'a frappé·e en plein œil. Elle est rembourrée de poils de chien, c\'est quand même dur.', 'Tu perds contre un chanoine. Il triche, mais c\'est un chanoine.'],
  ranks: [['Ramasseur de balles', 'Ramasseuse de balles'], ['Joueur de paume', 'Joueuse de paume'], 'Fine raquette', ['Grand paumier', 'Grande paumière'], 'Légende des tripots'],
  big: { n: y => y < 1600 ? 'le grand défi des tripots de Paris' : 'le grand tournoi des maîtres paumiers', need: 64, prize: 3000, pal: 'Gagnant·e du grand défi des tripots', txt: 'tu bats le meilleur paumier de la ville en cinq sets. Les nobles de la galerie te jettent leurs bourses.' },
  legend: { need: 87, pal: y => y >= 1740 ? 'Champion·ne du monde de courte paume' : ['Meilleur paumier du royaume', 'Meilleure paumière du royaume'], txt: y => y >= 1740 ? 'Tu deviens champion·ne du monde de courte paume. Le titre existe depuis 1740 et c\'est un Français, Clergé, qui l\'a porté le premier. C\'est le plus vieux championnat du monde de l\'histoire du sport.' : 'On dit que personne n\'a jamais tenu une raquette comme toi. Même le roi veut jouer contre toi. Tu le laisses gagner un set. Pas deux.' },
  pro: { from: 1300, need: 62, sal: [4000, 9000, 25000], who: y => y < 1500 ? ['le tripot du Louvre', 'un tripot de la rue Saint-Denis', 'la maison du duc de Bourgogne'] : y < 1789 ? ['le tripot du Louvre', 'un tripot de la rue Mazarine', 'la maison du prince de Condé', y >= 1686 ? 'le jeu de paume de Versailles' : 'le jeu de paume du château de Fontainebleau'] : ['le Jeu de Paume de la rue Lauriston (Paris)', 'le jeu de paume de Fontainebleau', 'un club de Londres', 'un club de Boston'], lab: 'Devenir maître paumier chez', comp: ['Maître paumier', 'Maîtresse paumière'], seek: 'Chercher une place de maître paumier', why: 'Les tripots cherchent un maître qui gagne' },
  oly: y => y === 1908, olyName: () => 'Jeux olympiques de Londres (jeu de paume, au programme une seule fois)',
  hook: (sp, y) => { if (y === 1789 && sp.stage === 'pro' && /Versailles/.test(sp.club || '')) say('20 juin 1789 : des députés du tiers état, chassés de leur salle, envahissent ton jeu de paume. Ils jurent de ne pas se séparer avant d\'avoir donné une Constitution à la France. Toi, tu voulais juste refaire le marquage.', 'big', 'Jeu de paume'); },
  inj: [['balle dans l\'œil', 1, 2], ['poignet foulé', 1, 3], ['épaule usée', 2, 4]],
  master: ['Maître paumier', 'Maîtresse paumière'], evs: [['sp_paume_bet', .22]] });

FK('arc', { noAgent: true, n: 'Tir à l\'arc', blurb: 'Compagnies d\'archers et tir du papegai', cat: 'precision', from: 1300, sex: 'M', fFrom: 1900, start: 10, peak: [25, 40], ret: 60,
  art: 'le tir à l\'arc', clubLbl: 'Compagnie', club: () => `la compagnie d'arc ${deArt(S.p.city)}`, unit: ['tir', 'tirs'], per: [3, 6], prize: [150, 500], de: 'de tir à l\'arc',
  join: y => y < 1789 ? 'Tu entres dans la compagnie d\'archers de la ville. Serment devant saint Sébastien, patron des archers, et première volée de flèches dans le jardin d\'arc.' : 'Tu prends ta licence au club de tir à l\'arc. On te prête un arc trop dur, et un protège-bras.',
  train: ['Tu tires cent flèches au jardin d\'arc. Quatre-vingt-dix finissent dans la haie.', 'Tu travailles ta respiration. Inspirer, viser, rater.', 'Tu tires à 50 mètres sous la pluie. Ta corde est trempée, toi aussi.'],
  winL: ['Tu places trois flèches dans le noir de la cible. Le capitaine te paie un pot.', 'Tu gagnes le concours de la Saint-Sébastien.'],
  loseL: ['Ta flèche a fini dans le chapeau d\'un spectateur. Il le portait.', 'Tu as tremblé au moment de lâcher. Tout le monde l\'a vu.'],
  legendRank: () => S.p.flags.papEmp ? ['Empereur de l\'arc', 'Impératrice de l\'arc'] : 'Légende de l\'arc',
  ranks: y => y < 1900 ? [['Apprenti archer', 'Apprentie archère'], ['Archer', 'Archère'], 'Chevalier de l\'arc', ['Lieutenant de la compagnie', 'Lieutenante de la compagnie'], ['Capitaine de la compagnie', 'Capitaine de la compagnie']] : [['Archer débutant', 'Archère débutante'], ['Archer classé', 'Archère classée'], 'Champion·ne régional·e', 'Champion·ne de France', 'Légende de l\'arc'],
  big: { ev: 'sp_papegai', when: y => y < 1990, minRank: 1 },
  legend: { need: 88, when: y => y >= 1900, pal: ['Recordman de France', 'Recordwoman de France'], txt: 'Tu fends une flèche avec une autre flèche, devant toute la compagnie. On encadre les deux.' },
  oly: y => [1900, 1904, 1908, 1920].includes(y) || (y >= 1972 && olympicYear(y)), nat: 'Équipe de France', natFrom: 1900,
  inj: [['corde qui claque sur l\'avant-bras', 1, 1], ['épaule usée', 1, 3]], master: ['Maître archer', 'Maîtresse archère'] });

FK('gouren', { noAgent: true, n: 'Gouren (lutte bretonne)', blurb: 'On gagne un mouton, pour de vrai', cat: 'combat', from: 600, sex: 'M', fFrom: 1985, cc: ['FR'], start: 10, peak: [22, 30], ret: 38, de: 'de gouren',
  art: 'le gouren', clubLbl: 'Club', club: y => y >= 1930 ? 'le club de gouren du canton' : 'le pré du pardon', unit: ['combat', 'combats'], per: [4, 8], prize: [80, 300],
  join: 'Avant chaque combat de gouren, on se serre la main et on jure de lutter loyalement. Il faut faire tomber l\'adversaire sur les deux épaules : c\'est le lamm, la victoire parfaite.',
  train: ['Tu apprends le kliked, le croc-en-jambe. Ton cousin sert de cobaye.', 'Tu luttes en chemise de lin dans la sciure. Tu en as partout.'],
  winL: ['Lamm ! Ton adversaire touche des deux épaules. Le pré entier applaudit.', 'Tu gagnes aux points après un combat de sanglier.'],
  loseL: ['Un fils de meunier t\'a soulevé·e comme un sac de farine.', 'Défaite. Tu as glissé sur une bouse. C\'est ta version.'],
  ranks: y => y >= 1930 ? [['Lutteur poussin', 'Lutteuse poussine'], ['Lutteur', 'Lutteuse'], 'Champion·ne du Finistère', 'Champion·ne de Bretagne', 'Légende du gouren'] : [['Petit lutteur', 'Petite lutteuse'], ['Lutteur de pardon', 'Lutteuse de pardon'], 'Champion·ne du pays', 'Terreur des pardons', 'Légende du gouren'],
  big: { n: y => y >= 1930 ? 'le championnat de Bretagne' : 'le grand tournoi du pardon', need: 63, prize: 500, pal: 'Gagnant·e du maout', after: 'sp_maout', txt: 'tu bats tous les champions du pays. Le prix est vivant, il a des cornes et il bêle : c\'est le maout, le bélier du vainqueur.' },
  inj: [['épaule démise', 1, 3], ['genou tordu', 1, 3]] });

/* ================= RENAISSANCE ================= */
FK('escrime', { n: 'Escrime', blurb: 'Salles d\'armes, assauts et duels', cat: 'combat', from: 1500, sex: 'M', fFrom: 1900, start: 9, peak: [24, 32], ret: 38,
  art: 'l\'escrime', clubLbl: 'Salle', club: y => y < 1900 ? 'la salle d\'armes du quartier' : 'le cercle d\'escrime du coin', unit: ['assaut', 'assauts'], per: [5, 10], prize: [200, 700],
  pos: y => y < 1850 ? ['Rapière', 'Épée de cour', 'Dague et rapière'] : ['Fleuret', 'Épée', 'Sabre'],
  join: y => y < 1900 ? 'Tu entres dans une salle d\'armes. Le maître te fait faire la garde pendant une heure sans bouger. Puis il te touche au ventre : « Mort. » Première leçon.' : 'Tu enfiles ta première veste blanche et ton masque grillagé. Le maître d\'armes crie « En garde ! Prêts ? Allez ! » et tu te prends une touche.',
  train: ['Fentes, parades, ripostes : mille fois. Tes cuisses brûlent.', 'Le maître te fait travailler la parade de quarte. Tu rêves de quarte.', 'Assauts libres contre un prévôt. Il te touche onze fois. Tu le touches une fois. Tu es fier·e.'],
  winL: ['Tu touches ton adversaire d\'un coup droit parfait. Le maître a souri, une demi-seconde.', 'Tu gagnes la poule sans perdre un assaut.'],
  loseL: ['Tu as été touché·e sur une flèche que tu n\'as pas vue venir.', 'Défaite à la dernière touche. Tu jettes ton masque. Le maître te punit : vingt minutes de garde.'],
  ranks: y => y < 1900 ? [['Élève de salle', 'Élève de salle'], ['Prévôt d\'armes', 'Prévôte d\'armes'], ['Fine lame', 'Fine lame'], ['Maître d\'armes', 'Maîtresse d\'armes'], 'Légende des salles d\'armes'] : [['Poussin de club', 'Poussine de club'], ['Tireur classé', 'Tireuse classée'], 'Champion·ne de France', 'Escrimeur·se international·e', 'Légende de l\'escrime'],
  big: { n: y => y >= 1921 ? 'les Championnats du monde' : y >= 1896 ? 'le grand tournoi international de Paris' : 'le grand assaut public de la ville', need: 66, prize: 3000, pal: y => y >= 1921 ? 'Champion·ne du monde' : 'Gagnant·e du grand assaut', txt: 'tu gagnes tous tes assauts en finale. On t\'appelle « la lame » dans les journaux.' },
  pro: { from: 1567, need: 62, sal: [5000, 14000, 45000], who: y => y < 1789 ? ['la salle d\'armes du Louvre', 'un maître d\'armes de la rue Saint-Honoré', 'la maison du duc de Guise', 'le régiment des Gardes françaises'] : y < 1950 ? ['le cercle d\'escrime de l\'Opéra', 'l\'École de Joinville', 'un cercle de jeu de la haute société', 'une salle d\'armes de Lyon'] : ['le Levallois Sporting Club', 'le cercle d\'escrime de Melun', 'le pôle France de l\'INSEP', 'un club de Budapest'], lab: y => y < 1950 ? 'Enseigner chez' : 'Rejoindre', comp: y => y < 1950 ? ['Prévôt d\'armes', 'Prévôte d\'armes'] : ['Escrimeur de haut niveau', 'Escrimeuse de haut niveau'], seek: y => y < 1950 ? 'Chercher une salle où enseigner' : 'Chercher un club de haut niveau', why: 'Les salles d\'armes s\'arrachent les bonnes lames' },
  oly: y => olympicYear(y), nat: 'Équipe de France', natFrom: 1896,
  inj: [['lame cassée dans l\'avant-bras', 1, 2], ['cheville tordue en fente', 1, 2], ['tendinite du poignet', 1, 3]],
  master: ['Maître d\'armes', 'Maîtresse d\'armes'], evs: [['sp_duel', .2]] });

FK('pelote', { n: 'Pelote basque', blurb: 'La balle la plus rapide du monde', cat: 'raquette', from: 1500, sex: 'M', fFrom: 1980, cc: ['FR', 'ES'], start: 8, peak: [23, 31], ret: 37,
  art: 'la pelote basque', clubLbl: 'Fronton', club: 'le fronton du village', unit: ['partie', 'parties'], per: [5, 10], prize: [200, 800], de: 'de pelote',
  pos: y => y >= 1890 ? ['Main nue', 'Chistera', 'Cesta punta', 'Pala'] : y >= 1857 ? ['Main nue', 'Chistera'] : ['Main nue', 'Gant de cuir'],
  join: y => y >= 1857 ? 'Tu frappes ta première pelote contre le fronton, à côté de l\'église. On te prête un chistera, un grand gant d\'osier inventé en 1857 par un jeune Basque, Gantchiki.' : 'Tu frappes la pelote à main nue contre le mur de l\'église. Le curé dit que ça porte malheur. Il y joue le dimanche.',
  train: ['Tu frappes la pelote contre le mur jusqu\'au coucher du soleil. Ta main est violette.', 'Tu travailles le coup du chistera : attraper, garder, relancer. Tu attrapes surtout des courbatures.'],
  winL: ['Tu gagnes 40 à 32 devant tout le village. On te paie un verre d\'Izarra.', 'Ta pelote revient si vite que ton adversaire ne la voit pas.'],
  loseL: ['La pelote t\'a frôlé la tempe. Tu as entendu le vent.', 'Défaite. Ton adversaire était un gamin de quinze ans avec un bras de catapulte.'],
  ranks: ['Petit pelotari', 'Pelotari', 'Champion·ne du canton', 'Champion·ne du Pays basque', 'Légende des frontons'],
  big: { n: y => y >= 1921 ? 'le championnat de France' : 'le grand défi des frontons', need: 64, prize: 3000, pal: 'Champion·ne de France de pelote', txt: 'tu gagnes la finale devant 3 000 personnes en béret. Ton village organise une fête qui dure quatre jours.' },
  pro: { from: 1860, need: 62, sal: [5000, 12000, 50000], who: y => y >= 1926 ? ['le fronton de Miami (jai-alai)', 'le Frontón México', 'le fronton Euskal Jai de Biarritz', y < 1960 ? 'le palais des Cris de La Havane' : 'le fronton de Tampa (jai-alai)'] : y >= 1900 ? ['le palais des Cris de La Havane', 'le fronton de Buenos Aires', 'le fronton de Saint-Jean-de-Luz'] : ['le fronton de Buenos Aires', 'le fronton de Saint-Jean-de-Luz', 'un riche Basque d\'Argentine'], lab: 'Signer au', comp: 'Pelotari professionnel·le', seek: 'Chercher un fronton professionnel', why: 'Les frontons professionnels paient bien les bons bras' },
  oly: y => y === 1900, olyName: () => 'Jeux olympiques de Paris 1900 (pelote basque, au programme une seule fois)',
  inj: [['main gonflée comme une courge', 1, 2], ['pelote à 250 km/h dans la tempe', 1, 3], ['tendinite du coude', 1, 3]], master: 'Professeur·e de pelote' });

/* ================= GRAND SIÈCLE ET LUMIÈRES ================= */
FK('jockey', { n: 'Courses hippiques', blurb: 'Jockey : 52 kilos et une cravache', cat: 'vitesse', from: 1651, sex: 'M', fFrom: 1972, start: 14, peak: [22, 36], ret: 45, fee: 4,
  art: 'les courses', clubLbl: 'Écurie', club: y => y < 1834 ? 'les écuries d\'un grand seigneur' : 'une écurie de Chantilly', unit: ['course', 'courses'], per: [8, 16], prize: [400, 1800], diff: 46,
  join: y => y < 1775 ? 'Les nobles commencent à parier sur des courses de chevaux, à l\'anglaise. On te prend comme garçon d\'écurie parce que tu es petit·e et léger·ère.' : 'Tu entres comme apprenti·e dans une écurie de courses. Réveil à 5 heures, galops du matin, et une balance qui te surveille.',
  train: ['Galop du matin dans la brume. Ton cheval veut te tuer, poliment.', 'Tu ne manges qu\'une pomme pour rester léger·ère. Tu rêves de pain.', 'Tu travailles les départs. Le cheval part, toi un peu après.'],
  winL: ['Tu gagnes d\'une encolure dans la dernière ligne droite.', 'Tu t\'envoles à l\'intérieur et tu passes le poteau seul·e. Le propriétaire pleure de joie, son parieur aussi.'],
  loseL: ['Ton cheval s\'est arrêté pour brouter au milieu de la course.', 'Enfermé·e à la corde, sans passage. Tu finis septième en hurlant.'],
  ranks: y => y < 1834 ? ['Garçon d\'écurie', 'Postillon de course', ['Jockey d\'un duc', 'Jockey d\'une duchesse'], 'Premier jockey du royaume', 'Légende des courses'] : ['Lad', ['Apprenti jockey', 'Apprentie jockey'], 'Jockey', y >= 1950 ? 'Cravache d\'or' : 'Premier jockey de France', 'Légende des hippodromes'],
  big: { n: y => y >= 1920 ? 'le Prix de l\'Arc de Triomphe à Longchamp' : y >= 1836 ? 'le Prix du Jockey Club à Chantilly' : y >= 1775 ? 'la grande course de la plaine des Sablons' : 'un pari de course entre deux ducs', need: 68, prize: 25000, pal: y => y >= 1920 ? 'Prix de l\'Arc de Triomphe' : y >= 1836 ? 'Prix du Jockey Club' : 'Grande course des Sablons', txt: 'tu gagnes la plus grande course de l\'année. Le propriétaire t\'offre 10 % de la prime, comme le veut l\'usage, et une montre en or.' },
  pro: { from: 1700, need: 60, sal: [4000, 10000, 80000], who: y => y < 1834 ? ['l\'écurie du comte d\'Artois', 'l\'écurie du duc d\'Orléans', 'un lord anglais installé à Paris'] : y < 1950 ? ['l\'écurie Rothschild', 'l\'écurie Boussac', 'une écurie de Maisons-Laffitte', 'une écurie de Chantilly'] : ['une grande écurie de Chantilly', 'l\'écurie Wertheimer', 'les haras de l\'Aga Khan', 'une écurie du Golfe'], lab: 'Monter pour', comp: ['Jockey attitré', 'Jockey attitrée'], seek: 'Chercher une écurie', why: 'Les propriétaires ont repéré ta main' },
  death: [.0015, 'd\'une chute dans le dernier virage, sous les sabots du peloton.'],
  inj: [['clavicule cassée après une chute', 1, 3], ['dos en miettes après un refus d\'obstacle', 3, 6], ['coup de sabot dans le genou', 1, 3]],
  master: ['Entraîneur de chevaux', 'Entraîneuse de chevaux'], evs: [['sp_pesee', .2]] });

FK('chaises', { n: 'Course de chaises à porteurs', fake: true, blurb: 'Porter un marquis plus vite que les autres', cat: 'endurance', from: 1640, to: 1788, sex: 'M', cc: ['FR'], start: 15, peak: [20, 30], ret: 40, de: 'de courses de chaises',
  art: 'la course de chaises à porteurs', clubLbl: 'Équipe', club: 'les porteurs de la rue Saint-Honoré', unit: ['course', 'courses'], per: [4, 8], prize: [300, 1200],
  join: 'À Paris, on se fait porter en chaise par deux costauds. Les nobles, qui s\'ennuient, parient sur des courses de chaises entre Versailles et le Palais-Royal. Tu deviens porteur. (Sport inventé, chaises bien réelles.)',
  train: ['Tu portes un tonneau de vin dans une chaise vide pour t\'entraîner. Tu en bois un peu pour l\'alléger.', 'Sprint sur les pavés de la rue Saint-Antoine. Un fiacre manque de te renverser.'],
  winL: ['Tu doubles la chaise du duc dans la côte de Sèvres. Ta marquise hurle de joie et perd sa perruque.', 'Victoire ! Ton client gagne 300 louis et te jette un écu. Un seul.'],
  loseL: ['Ton coéquipier a glissé dans le crottin. La duchesse est tombée sur le pavé, son chien aussi.', 'Défaite. Ton client te traite de « maraud », de « faquin », puis de « coquin ». Il a un bon vocabulaire.'],
  ranks: ['Porteur de seconde main', 'Porteur', 'Bras-de-Fer', 'Champion des pavés', 'Légende de la galerie des Glaces'],
  big: { n: 'la Grande Course de Versailles', need: 64, prize: 4000, pal: 'Vainqueur de la Grande Course de Versailles', txt: 'tu portes ta marquise de la grille de Versailles au Palais-Royal en un temps record. On en parle dans tous les salons, sans jamais citer ton nom.' },
  legend: { need: 86, pal: 'Porteur du roi', txt: 'Le roi lui-même veut que tu le portes jusqu\'à Marly. Il est lourd, très lourd, mais tu arrives premier. On te donne une pension et un surnom : « le Cheval ».' },
  pro: { from: 1643, need: 58, sal: [3000, 6000, 14000], who: () => ['une marquise qui parie gros', 'un duc qui parie tout', 'un fermier général', 'la maison d\'un prince du sang'], lab: 'Porter pour', comp: 'Porteur attitré', seek: 'Chercher un riche client', why: 'Les parieurs de la Cour veulent les meilleurs porteurs' },
  inj: [['dos bloqué', 1, 3], ['pieds en sang sur les pavés', 1, 1], ['hernie', 2, 4]], evs: [['sp_chaise', .25]] });

FK('joutenaut', { noAgent: true, n: 'Joutes nautiques', blurb: 'À Sète, depuis 1666, on se pousse à l\'eau', cat: 'combat', from: 1666, sex: 'M', fFrom: 1990, cc: ['FR'], start: 12, peak: [22, 32], ret: 40, de: 'de joutes',
  art: 'la joute nautique', clubLbl: 'Société', club: 'la société des jouteurs de Sète', unit: ['joute', 'joutes'], per: [4, 8], prize: [150, 600],
  join: 'Tu montes sur la tintaine, la plateforme à l\'arrière de la barque. Dix rameurs, un hautbois, un tambour, une lance et un pavois. En face, un autre jouteur fonce sur toi. Le but : le faire tomber à l\'eau.',
  train: ['Tu t\'entraînes à encaisser des coups de lance dans le pavois. Ton bras gauche n\'existe plus.', 'Tu tombes à l\'eau vingt fois. Le canal a un goût de gasoil et de poisson.'],
  winL: ['Ton adversaire part en arrière dans un grand plouf. Le quai entier applaudit.', 'Tu restes debout trois passes de suite. Le hautbois joue plus fort.'],
  loseL: ['Tu as fini dans le canal, avec ta dignité.', 'Ta lance a glissé sur son pavois. Toi, tu as glissé dans l\'eau.'],
  ranks: [['Minot du port', 'Minote du port'], ['Jouteur', 'Jouteuse'], 'Lance de la Société', 'Terreur du canal', 'Légende de la Saint-Louis'],
  big: { n: 'le Grand Prix de la Saint-Louis à Sète', need: 68, prize: 2500, pal: 'Gagnant·e de la Saint-Louis', txt: 'au son du hautbois et du tambour, tu envoies ton dernier adversaire dans le canal Royal. Tu gagnes la Saint-Louis : ton nom rejoint ceux des légendes de Sète.' },
  death: [.001, 'noyé·e dans le canal après une chute, assommé·e par ton propre pavois.'],
  inj: [['côtes fêlées par un coup de lance', 1, 2], ['chute ratée entre les deux barques', 1, 3]] });

FK('pedestre', { n: 'Pédestrianisme', blurb: 'Marcher des centaines de kilomètres pour un pari', cat: 'endurance', from: 1760, to: 1913, sex: 'M', fFrom: 1876, start: 14, peak: [26, 38], ret: 50,
  art: 'le pédestrianisme', clubLbl: 'Patron', club: 'les routes autour de chez toi', unit: ['défi', 'défis'], per: [2, 4], prize: [800, 3500], de: 'de pédestrianisme',
  join: y => y < 1850 ? 'Des aristocrates parient des fortunes sur des marcheurs et des coureurs, à la mode anglaise. Tu t\'inscris à ton premier défi : aller à Versailles et revenir avant le coucher du soleil.' : 'Les courses de six jours remplissent les salles : on tourne en rond sur une piste pendant 144 heures, devant un public qui parie. Tu t\'y mets.',
  train: ['Tu marches 60 kilomètres dans la journée. Tes chaussures se décollent.', 'Tu dors trois heures et tu repars. Ton soigneur te frotte les jambes au whisky.'],
  winL: ['Tu bats le temps prévu d\'une heure. Les parieurs t\'embrassent sur le front.', 'Tu tiens 800 kilomètres en six jours. Le public t\'acclame. Tu ne sais plus comment tu t\'appelles.'],
  loseL: ['Tu t\'es endormi·e debout et tu es rentré·e dans un platane.', 'Abandon au quatrième jour. Tes pieds ressemblent à des tomates.'],
  ranks: ['Coureur de village', ['Marcheur de défi', 'Marcheuse de défi'], ['Champion des grandes routes', 'Championne des grandes routes'], ['Roi des six jours', 'Reine des six jours'], 'Légende des routes'],
  big: { n: y => y >= 1878 ? 'la grande course des six jours' : 'le grand pari de Paris à Lyon à pied', need: 64, prize: 8000, pal: 'Gagnant·e de la grande épreuve pédestre', txt: 'tu bats tout le monde, épuisé·e mais debout. On te porte jusqu\'à ton hôtel, où tu dors deux jours.' },
  pro: { from: 1760, need: 58, sal: [3000, 8000, 22000], who: y => y < 1850 ? ['un lord anglais qui parie gros', 'le duc de Chartres', 'un banquier de la rue Vivienne'] : ['un grand journal parisien', 'un promoteur américain des six jours', 'un cirque itinérant'], lab: 'Marcher pour', comp: ['Marcheur professionnel', 'Marcheuse professionnelle'], seek: 'Chercher un parieur qui te finance', why: 'Les parieurs veulent miser sur toi' },
  inj: [['pieds en charpie', 1, 2], ['tendinite d\'Achille', 2, 4], ['épuisement total', 1, 2]], evs: [['sp_barclay', .18]] });

/* ================= RÉVOLUTION ET XIXe SIÈCLE ================= */
FK('savate', { n: 'Savate (boxe française)', blurb: 'Poings et pieds, née dans les rues de Paris', cat: 'combat', from: 1800, sex: 'M', fFrom: 1975, start: 10, peak: [24, 31], ret: 37, de: 'de savate',
  art: 'la savate', clubLbl: 'Salle', club: y => y < 1900 ? 'une salle de savate du faubourg' : 'le club de boxe française du coin', unit: ['assaut', 'assauts'], per: [4, 8], prize: [200, 1200],
  join: y => y < 1850 ? 'Dans les faubourgs de Paris, on se bat à coups de pied : c\'est la savate. Un ancien de la barrière te montre le chassé et le fouetté. Et la canne, pour les jours de pluie.' : 'Tu enfiles des gants et des chaussures de boxe française. On frappe avec les poings et avec les pieds, mais pas n\'importe comment : c\'est un art, et ton prof y tient.',
  train: ['Fouettés dans le sac jusqu\'à ce que le sac demande grâce.', 'Le prof t\'apprend le chassé bas. Tu l\'essaies sur ton frère.'],
  winL: ['Un fouetté figure, net, propre. L\'arbitre lève ton bras.', 'Tu gagnes l\'assaut aux points, sans une égratignure.'],
  loseL: ['Un chassé en plein ventre. Tu as revu tout ton déjeuner.', 'Défaite. Ton adversaire avait des jambes de girafe.'],
  ranks: y => y < 1900 ? ['Gamin des barrières', 'Tireur de faubourg', 'Professeur de savate', 'Terreur des boulevards', 'Légende de la canne et du chausson'] : [['Gant bleu', 'Gant bleu'], ['Gant rouge', 'Gant rouge'], 'Champion·ne de France', 'Champion·ne d\'Europe', 'Champion·ne du monde'],
  big: { n: y => y >= 1985 ? 'les Championnats du monde de savate' : y >= 1920 ? 'les Championnats de France' : y >= 1852 ? 'un assaut de gala au Cirque d\'Hiver' : 'un défi public sur les boulevards', need: 66, prize: 3000, pal: y => y >= 1985 ? 'Champion·ne du monde de savate' : y >= 1920 ? 'Champion·ne de France de savate' : 'Gagnant·e du grand assaut', txt: 'tu domines la finale avec un fouetté dont on parlera longtemps.' },
  pro: { from: 1830, need: 62, sal: [3000, 8000, 20000], who: y => y < 1914 ? ['la salle Lecour', 'la salle Charlemont', 'un cercle de jeunes bourgeois', 'l\'École de Joinville'] : ['un club de Saint-Denis', 'un club de Marseille', 'un club parisien'], lab: y => y < 1914 ? 'Enseigner à' : 'Signer dans', comp: y => y < 1914 ? ['Professeur de boxe française', 'Professeure de boxe française'] : ['Tireur de haut niveau', 'Tireuse de haut niveau'], seek: 'Chercher une salle', why: 'Les salles cherchent un nom qui attire les élèves' },
  inj: [['tibia fendu', 1, 3], ['nez cassé', 1, 2], ['genou tordu', 1, 3]], master: ['Professeur de savate', 'Professeure de savate'], evs: [['sp_anglais', .2]] });

FK('lutteforaine', { n: 'Lutte de foire', blurb: 'Hercules, défis et bonimenteurs', cat: 'combat', from: 1840, to: 1932, sex: 'M', fFrom: 1880, start: 15, peak: [24, 32], ret: 40, de: 'de lutte',
  art: 'la lutte de foire', clubLbl: 'Baraque', club: 'une baraque de lutte de la foire du Trône', unit: ['combat', 'combats'], per: [6, 12], prize: [150, 700],
  join: 'Devant la baraque, le bonimenteur hurle : « Approchez ! Venez voir les plus grands lutteurs du monde ! » Tu en fais partie, en maillot rayé et moustache cirée.',
  train: ['Tu soulèves des haltères à boules devant les badauds. Une dame s\'évanouit.', 'Tu travailles la ceinture arrière. Ton partenaire atterrit sur le bonimenteur.'],
  winL: ['Tu plaques le champion de Bordeaux en quatre minutes. La foule jette des pièces sur l\'estrade.', 'Victoire par tombé. Tu fais rouler tes muscles. Les dames rougissent, les messieurs aussi.'],
  loseL: ['Un colosse turc t\'a cloué·e au tapis. Il était peut-être d\'Aubervilliers.', 'Défaite. Le patron retient la moitié de ta paie.'],
  ranks: [['Apprenti lutteur', 'Apprentie lutteuse'], ['Lutteur de baraque', 'Lutteuse de baraque'], ['Hercule de foire', 'Hercule de foire'], 'Champion·ne de France de lutte', ['Colosse invaincu', 'Colosse invaincue']],
  big: { n: y => y >= 1890 ? 'le grand tournoi des Folies Bergère' : 'le grand tournoi de la salle Montesquieu', need: 66, prize: 6000, pal: 'Gagnant·e du grand tournoi de lutte', txt: 'tu bats tous les colosses d\'Europe, un par un. Les affiches portent ton nom en lettres rouges.' },
  pro: { from: 1840, need: 58, sal: [4000, 10000, 30000], who: () => ['une baraque de la foire du Trône', 'un cirque itinérant', 'un music-hall parisien', 'une troupe de lutteurs en tournée'], lab: 'Rejoindre', comp: ['Lutteur professionnel', 'Lutteuse professionnelle'], seek: 'Chercher une baraque', why: 'Les patrons de baraque cherchent des têtes d\'affiche' },
  inj: [['oreille en chou-fleur', 1, 1], ['côtes fêlées', 1, 2], ['épaule luxée', 2, 3]], evs: [['sp_defi_foire', .3]] });

FK('rodeo', { n: 'Rodéo', blurb: 'Huit secondes sur un taureau', cat: 'vitesse', from: 1883, cc: ['US', 'CA', 'AU', 'BR'], start: 12, peak: [22, 30], ret: 36,
  art: 'le rodéo', clubLbl: 'Ranch', club: 'le ranch du coin', unit: ['monte', 'montes'], per: [8, 16], prize: [400, 2500],
  pos: ['Monte de taureau', 'Monte de cheval sauvage', 'Course de barils'],
  join: 'Règle simple : tenir huit secondes sur un animal qui veut ta mort, une seule main sur la corde. L\'autre main en l\'air, pour le style.',
  train: ['Tu montes un tonneau suspendu à des cordes que tes potes secouent. Le tonneau gagne.', 'Tu tombes vingt fois dans la poussière. Ton chapeau aussi.'],
  winL: ['Huit secondes, la main en l\'air, et une note de 89. Le public tire en l\'air. Enfin, pas tous.', 'Tu tiens sur un taureau que personne n\'avait jamais tenu. La sonnerie retentit, tu sautes, tu cours.'],
  loseL: ['Tu as tenu 3,4 secondes. Le taureau t\'a ensuite poursuivi·e jusqu\'aux barrières.', 'Le cheval sauvage t\'a envoyé·e dans le décor au premier saut.'],
  ranks: [['Garçon de ranch', 'Fille de ranch'], ['Cow-boy de rodéo', 'Cow-girl de rodéo'], 'Qualifié·e des finales nationales', 'Champion·ne du circuit', 'Légende du rodéo'],
  big: { n: y => y >= 1985 ? 'les National Finals Rodeo à Las Vegas' : y >= 1959 ? 'les National Finals Rodeo' : y >= 1912 ? 'le Calgary Stampede' : 'le grand rodéo de Prescott', need: 68, prize: 40000, pal: 'Champion·ne des grandes finales', txt: 'tu remportes la plus grande compétition de l\'année et une boucle de ceinture en argent grosse comme une assiette.' },
  pro: { from: 1888, need: 60, sal: [2000, 9000, 400000], who: y => y >= 1992 ? ['la PBR (Professional Bull Riders)', 'le circuit PRCA', 'une équipe texane'] : y >= 1912 ? ['le circuit des rodéos du Texas', 'le Calgary Stampede', 'un ranch qui monte un show'] : ['le Wild West Show de Buffalo Bill', 'un show itinérant', 'le circuit des rodéos du Texas'], lab: 'Signer avec', comp: 'Rodéo professionnel', seek: 'Chercher un circuit pro', why: 'Les organisateurs veulent ton nom sur l\'affiche' },
  death: [.002, 'encorné·e par un taureau de 900 kilos qui s\'appelait, sans ironie, « Gentil Bob ».'],
  inj: [['côtes broyées sous un taureau', 2, 4], ['épaule arrachée par la corde', 2, 4], ['commotion après une chute', 1, 2]], evs: [['sp_taureau', .3]] });

/* ================= BELLE ÉPOQUE ET XXe SIÈCLE ================= */
FK('aviation', { n: 'Courses aériennes', blurb: 'Meetings, records et traversées', cat: 'vitesse', from: 1909, to: 2019, sex: 'M', fFrom: 1910, start: 17, peak: [25, 38], ret: 48,
  wealth: y => y < 1930 ? 2 : 0, poor: 'Un avion coûte le prix d\'une maison. Ta famille n\'a même pas de vélo.', fee: 25,
  art: 'l\'aviation sportive', clubLbl: 'Hangar', club: y => y < 1930 ? 'un hangar du camp de Châlons' : 'un aéroclub', unit: ['meeting', 'meetings'], per: [3, 6], prize: [3000, 15000], diff: 46,
  join: y => y < 1919 ? 'Tu achètes un aéroplane en bois et en toile, avec un moteur qui crache de l\'huile de ricin. Tu décolles. Tu atterris. Tout le monde est surpris, toi le premier.' : 'Tu passes ton brevet de pilote et tu attaques la voltige : boucles, tonneaux, et ton petit-déjeuner qui remonte.',
  train: ['Tu tournes autour d\'un clocher pour t\'entraîner. Le curé te maudit.', 'Tu répares ton moteur avec du fil de fer. Il tient, plus ou moins.'],
  winL: ['Tu gagnes la course de vitesse devant 50 000 spectateurs. Les dames agitent des ombrelles.', 'Nouveau record d\'altitude ! Tu as eu si froid que tu ne sens plus ton nez.'],
  loseL: ['Panne de moteur à 30 mètres. Atterrissage dans un champ de betteraves.', 'Tu as capoté au décollage. Ton avion ressemble à un parapluie cassé.'],
  ranks: y => y < 1940 ? ['Mécano de hangar', ['Aviateur breveté', 'Aviatrice brevetée'], 'As des meetings', 'Héros des journaux', 'Légende de l\'air'] : ['Pilote du dimanche', 'Pilote de voltige', 'Pilote de course', 'Champion·ne de voltige', 'Légende de l\'air'],
  big: { n: y => y < 1921 ? 'la coupe Gordon Bennett' : y < 1937 ? 'la coupe Deutsch de la Meurthe' : y >= 2003 ? 'la Red Bull Air Race' : y >= 1964 ? 'les courses aériennes de Reno' : 'le grand meeting aérien de l\'année', need: 70, prize: 40000, pal: y => y < 1921 ? 'Coupe Gordon Bennett' : y < 1937 ? 'Coupe Deutsch de la Meurthe' : 'Gagnant·e de la grande course aérienne', txt: 'tu bats tous les records de vitesse sur le circuit. Ton nom fait la une de tous les journaux.' },
  pro: { from: 1909, need: 60, sal: [6000, 20000, 100000], who: y => y < 1919 ? ['les aéroplanes Blériot', 'les frères Voisin', 'les avions Farman', 'la société Antoinette'] : y < 1940 ? ['les avions Caudron', 'les avions Potez', 'les avions Morane-Saulnier'] : ['une équipe de la Red Bull Air Race', 'une patrouille de voltige privée', 'un milliardaire excentrique'], lab: 'Piloter pour', comp: 'Pilote de course', seek: 'Chercher un constructeur', why: 'Les constructeurs ont besoin d\'un pilote qui gagne (et qui survit)' },
  death: y => [y < 1920 ? .03 : y < 1950 ? .012 : .003, 'quand ton appareil s\'est désintégré en plein virage devant des milliers de spectateurs.'],
  inj: [['jambes cassées après un crash', 3, 6], ['brûlures après un incendie moteur', 2, 5], ['commotion après un capotage', 1, 3]],
  master: ['Instructeur de vol', 'Instructrice de vol'], evs: [['sp_traversee', .25]] });

FK('petanque', { noAgent: true, n: 'Pétanque', blurb: 'Pastis, cochonnet et mauvaise foi', cat: 'precision', from: 1907, cc: ['FR', 'BE', 'CH', 'MA', 'SN', 'TH', 'CA'], start: 8, peak: [28, 50], ret: 75,
  art: 'la pétanque', clubLbl: 'Boulodrome', club: 'le boulodrome de la place', unit: ['concours', 'concours'], per: [4, 8], prize: [60, 400], diff: 44,
  pos: ['Pointeur', 'Milieu', 'Tireur'],
  join: 'La pétanque est née en 1907 à La Ciotat, quand un vieux joueur aux jambes fatiguées a décidé de lancer « pieds tanqués », sans élan. Tu prends tes premières boules. Un retraité te regarde et soupire.',
  train: ['Tu pointes cent boules sur un cochonnet. Un pigeon le pousse.', 'Tu travailles le carreau sur place. Ta voisine applaudit depuis son balcon.', 'Tu mesures un point au mètre ruban pendant dix minutes. Tout le monde s\'énerve.'],
  winL: ['Carreau sur place à la dernière mène ! Le boulodrome entier hurle.', 'Tu gagnes 13 à 7. Tu offres la tournée de pastis, c\'est la règle.'],
  loseL: ['Tu as perdu en accusant le terrain, le soleil et le mistral.', 'Ta boule a tapé un platane et elle est partie dans la fontaine.'],
  ranks: [['Pointeur du dimanche', 'Pointeuse du dimanche'], ['Tireur de boulodrome', 'Tireuse de boulodrome'], 'Champion·ne du département', 'Champion·ne de France', 'Légende du boulodrome'],
  big: { n: y => y >= 1962 ? 'le Mondial La Marseillaise à pétanque' : 'le grand concours de La Ciotat', need: 66, prize: 3000, pal: y => y >= 1962 ? 'Gagnant·e du Mondial La Marseillaise' : 'Gagnant·e du concours de La Ciotat', txt: 'tu remportes le plus grand concours de pétanque du monde, devant 10 000 joueurs et autant de cigales.' },
  legend: { need: 86, pal: y => y >= 1959 ? 'Champion·ne du monde de pétanque' : 'Légende de la Provence', txt: 'Tu deviens une légende : on te demande des autographes sur des boîtes de boules. Un boulodrome porte ton nom.' },
  pro: { from: 1999, need: 66, sal: [3000, 7000, 20000], who: () => ['une équipe des Masters de Pétanque', 'une triplette sponsorisée par une marque de pastis', 'une équipe de Marseille'], lab: 'Rejoindre', comp: ['Joueur de pétanque pro', 'Joueuse de pétanque pro'], seek: 'Chercher une triplette pro', why: 'Les meilleures triplettes te veulent' },
  inj: [['boule sur le pied', 1, 1], ['lumbago en ramassant le cochonnet', 1, 2], ['insolation au boulodrome', 1, 1]],
  acts: [{ n: 'Un pastis avant la partie', d: 'Tir +, précision −, ambiance ++', run: sp => { if (lim('pastis', 2)) return ['Le patron du bar te coupe : « Ça suffit, champion. »', 'x']; sp.form = clamp(sp.form + rnd(-6, 8)); fx({ happy: 4, health: -1 }); return [pick(['Tu as la main plus sûre, et la voix plus forte.', 'Ton pointage tremble un peu, mais ton tir est magique.']), 'n']; } }],
  evs: [['sp_fanny', .22]] });

FK('ski', { n: 'Ski alpin', blurb: 'Descente, slalom et Kitzbühel', cat: 'glisse', from: 1931, cc: ['FR', 'CH', 'DE', 'CA', 'US', 'JP'], start: 6, peak: [23, 30], ret: 34, fee: 4,
  art: 'le ski alpin', clubLbl: 'Club', club: 'le ski-club de la station', unit: ['course', 'courses'], per: [6, 12], prize: [800, 4000],
  pos: ['Descente', 'Super-G', 'Géant', 'Slalom'],
  join: 'Tu chausses tes premiers skis et tu passes ton Ourson à l\'école de ski. Puis ta Flocon. Puis tes étoiles. Puis tu découvres les piquets.',
  train: ['Tu enchaînes les piquets de slalom jusqu\'à la fermeture des pistes.', 'Préparation physique d\'été : vélo, gainage et chaise contre le mur pendant dix minutes. Tu pleures.'],
  winL: ['Tu passes la ligne avec deux dixièmes d\'avance. Tu tapes dans les mains de tous les bénévoles.', 'Victoire dans le géant ! Tu lèves tes skis vers le ciel pour les photographes.'],
  loseL: ['Tu enfourches un piquet dès la troisième porte.', 'Faute de carre en pleine vitesse. Tu finis dans les filets, à l\'envers.'],
  ranks: ['Ourson', ['Coureur de club', 'Coureuse de club'], ['Coureur de Coupe d\'Europe', 'Coureuse de Coupe d\'Europe'], ['Coureur de Coupe du monde', 'Coureuse de Coupe du monde'], 'Légende de la descente'],
  big: { n: y => y >= 1967 ? 'la Coupe du monde (globe de cristal)' : 'les Championnats du monde', need: 72, prize: 60000, pal: y => y >= 1967 ? 'Globe de cristal' : 'Champion·ne du monde de ski', txt: y => y >= 1967 ? 'tu remportes le gros globe de cristal, la Coupe du monde. Il pèse neuf kilos et ne rentre dans aucune valise.' : 'tu deviens champion·ne du monde. Toute la vallée descend t\'accueillir aux flambeaux.' },
  pro: { from: 1960, need: 62, sal: [3000, 15000, 300000], who: () => ['l\'équipe de France de ski', 'un équipementier de skis', 'un grand sponsor de la station'], lab: 'Signer avec', comp: 'Coureur·se du circuit mondial', seek: 'Chercher un sponsor', why: 'Les équipementiers ont vu tes chronos' },
  oly: y => y === 1936 || (y >= 1948 && y <= 1992 && y % 4 === 0) || (y >= 1994 && (y - 1994) % 4 === 0),
  olyName: y => `Jeux olympiques d'hiver ${deArt(String(({ 1936: 'Garmisch-Partenkirchen', 1948: 'Saint-Moritz', 1952: 'Oslo', 1956: 'Cortina d\'Ampezzo', 1960: 'Squaw Valley', 1964: 'Innsbruck', 1968: 'Grenoble', 1972: 'Sapporo', 1976: 'Innsbruck', 1980: 'Lake Placid', 1984: 'Sarajevo', 1988: 'Calgary', 1992: 'Albertville', 1994: 'Lillehammer', 1998: 'Nagano', 2002: 'Salt Lake City', 2006: 'Turin', 2010: 'Vancouver', 2014: 'Sotchi', 2018: 'Pyeongchang', 2022: 'Pékin', 2026: 'Milan-Cortina', 2030: 'les Alpes françaises', 2034: 'Salt Lake City' })[y] || y))}`,
  nat: 'Équipe de France', natFrom: 1936,
  death: [.002, 'dans une chute à 130 km/h dans la descente de Kitzbühel.'],
  inj: [['rupture des ligaments croisés', 7, 10], ['fracture du tibia', 4, 7], ['épaule luxée dans les filets', 1, 3]] });

FK('catch', { n: 'Catch', blurb: 'Le spectacle avant tout (et des chaises)', cat: 'combat', from: 1933, sex: 'M', fFrom: 1960, start: 16, peak: [26, 36], ret: 45,
  art: 'le catch', clubLbl: 'Fédération', club: 'une école de catch de banlieue', unit: ['combat', 'combats'], per: [10, 25], prize: [150, 900],
  pos: ['Gentil (face)', 'Méchant (heel)', 'Masqué'],
  join: 'Le catch arrive en France en 1933. On t\'apprend à tomber, à crier et à faire semblant de souffrir. Le plus dur : faire semblant pour de vrai.',
  train: ['Tu travailles ta chute du haut des cordes. Sur un vieux matelas.', 'Tu répètes ta grimace de méchant devant un miroir. Tu fais peur au miroir.'],
  winL: ['Tu gagnes avec ta prise de finition. La salle hurle ton nom.', 'Une grand-mère t\'a frappé·e avec son parapluie à la sortie. C\'est le plus beau compliment du métier.'],
  loseL: ['Tu as perdu, comme prévu par le scénario. Mais tu as raté ta chute, ce qui n\'était pas prévu.', 'Le promoteur trouve que ton personnage « manque de méchanceté ».'],
  ranks: y => y < 1990 ? [['Figurant', 'Figurante'], ['Catcheur de salle', 'Catcheuse de salle'], 'Vedette de la salle Wagram', 'Star de la télé', 'Légende du catch'] : [['Figurant', 'Figurante'], ['Catcheur de circuit', 'Catcheuse de circuit'], 'Tête d\'affiche', 'Champion·ne du monde (scénarisé·e)', 'Légende du catch'],
  big: { n: y => y >= 1985 ? 'le plus grand gala de l\'année' : y >= 1960 ? 'le grand gala du Palais des Sports' : 'le grand gala de la salle Wagram', need: 64, prize: 8000, pal: 'Main event du grand gala', txt: 'tu es la tête d\'affiche. Entrée en musique, pyrotechnie, et une victoire que le scénariste t\'a promise depuis six mois.' },
  pro: { from: 1933, need: 58, sal: [3000, 9000, 600000], who: y => y >= 2002 ? ['la WWE', y >= 2019 ? 'la AEW' : 'la TNA', 'un circuit européen', 'une fédération japonaise'] : y >= 1980 ? ['la WWF', 'la WCW', 'une fédération japonaise', 'un circuit européen'] : ['l\'organisation de la salle Wagram', 'une tournée en province', 'le gala du Palais des Sports', 'une tournée au Japon'], lab: 'Signer chez', comp: ['Catcheur professionnel', 'Catcheuse professionnelle'], seek: 'Chercher une fédération', why: 'Les promoteurs cherchent de nouvelles gueules' },
  inj: [['chute ratée du haut des cordes', 1, 4], ['chaise pliante sur le crâne (prévue, mais mal prévue)', 1, 2], ['genou en vrac', 2, 5]],
  acts: [{ n: 'Faire une promo au micro', d: 'Insulter ton rival, notoriété +', ok: sp => sp.stage === 'pro', run: () => { if (lim('promo', 2)) return ['Le micro est coupé. Tu as trop parlé.', 'x']; S.p.fame = clamp(S.p.fame + rnd(2, 6)); return [pick(['« Ta mère est tellement lente qu\'elle se fait doubler par des escargots ! » La salle hurle.', 'Tu promets de manger ton rival. Tu ne le feras pas. Personne ne le sait.']), 'g']; } }],
  evs: [['sp_catch_role', .25]] });

FK('surf', { n: 'Surf', blurb: 'De Biarritz 1956 aux vagues géantes de Nazaré', cat: 'glisse', from: 1956, cc: ['FR', 'US', 'AU', 'BR', 'PT', 'ES', 'MA', 'SN', 'JP'], start: 7, peak: [21, 30], ret: 38,
  art: 'le surf', clubLbl: 'Spot', club: 'le spot de la plage', unit: ['compétition', 'compétitions'], per: [4, 8], prize: [500, 3000],
  join: 'Le surf arrive en France en 1956, à Biarritz, dans les bagages d\'un scénariste américain. Tu prends ta première planche. Tu prends surtout ta première vague dans la figure.',
  train: ['Tu rames contre le courant pendant deux heures. Tes bras sont en coton.', 'Tu travailles tes manœuvres sur des petites vagues. Un dauphin te regarde, perplexe.'],
  winL: ['Un tube parfait, la note de la journée. Tu sors de l\'eau en héros.', 'Tu gagnes la finale en enchaînant trois manœuvres aériennes.'],
  loseL: ['L\'océan était plat comme une crêpe. Tu as attendu une vague pendant toute la série.', 'Tu as raté ton take-off. Le jury a noté ta chute : 1,5.'],
  ranks: ['Grom', ['Surfeur de spot', 'Surfeuse de spot'], 'Qualifié·e du circuit pro', ['Surfeur de l\'élite mondiale', 'Surfeuse de l\'élite mondiale'], 'Légende du surf'],
  big: { n: y => y >= 1971 ? 'le Pipe Masters à Hawaï' : 'les championnats de Biarritz', need: 70, prize: 40000, pal: y => y >= 1971 ? 'Gagnant·e du Pipe Masters' : 'Champion·ne de Biarritz', txt: 'tu remportes la compétition la plus prestigieuse du monde, sur des vagues qui cassent sur du corail.' },
  pro: { from: 1976, need: 62, sal: [3000, 15000, 900000], who: () => ['Quiksilver', 'Rip Curl', 'Billabong', 'une marque de boissons énergisantes'], lab: 'Signer avec', comp: ['Surfeur pro', 'Surfeuse pro'], seek: 'Chercher un sponsor', why: 'Les marques de surf veulent ton visage sur leurs affiches' },
  oly: y => y >= 2021 && olympicYear(y),
  death: [.002, 'aspiré·e par une vague de vingt mètres à Nazaré.'],
  inj: [['coupure sur le récif', 1, 2], ['épaule luxée par une vague', 1, 3], ['commotion contre ta propre planche', 1, 1]], evs: [['sp_nazare', .15]] });

/* ================= SPORTS RÉGIONAUX ================= */
FK('sumo', { n: 'Sumo', blurb: 'Le banzuke, du jonokuchi au yokozuna', cat: 'combat', from: 700, sex: 'M', cc: ['JP'], start: 15, peak: [24, 30], ret: 34, de: 'de sumo',
  art: 'le sumo', clubLbl: 'Écurie (heya)', club: y => y >= 1684 ? 'une écurie de sumo de Tokyo' : 'le sanctuaire du village', unit: ['combat', 'combats'], per: [10, 15], prize: [200, 800], diff: 46,
  join: y => y >= 1684 ? 'Tu entres dans une écurie de sumo à 15 ans. Lever à 5 heures, entraînement à jeun, chanko-nabe à midi, sieste. Les plus jeunes servent les aînés. Tu es le plus jeune.' : 'Tu luttes au sanctuaire pendant les fêtes des récoltes, pour plaire aux dieux. Les dieux ont l\'air contents. Ton dos, moins.',
  train: ['Shiko : tu lèves la jambe et tu frappes le sol, cinq cents fois.', 'Tu pousses un poteau de bois pendant une heure. Le poteau ne bouge pas. Toi non plus.', 'Tu manges trois bols de chanko-nabe et tu fais la sieste. C\'est aussi de l\'entraînement.'],
  winL: ['Kachi-koshi : plus de victoires que de défaites dans le tournoi. Tu montes au banzuke.', 'Tu pousses ton adversaire hors du cercle en trois secondes. Le sel vole.'],
  loseL: ['Make-koshi : plus de défaites que de victoires. Tu descends au banzuke.', 'Un adversaire de 190 kilos t\'a assis dans le public.'],
  legendRank: 'Yokozuna',
  ranks: y => y >= 1684 ? ['Jonokuchi', 'Makushita', 'Jūryō', 'Maegashira', 'Ōzeki'] : ['Lutteur de village', 'Lutteur de sanctuaire', 'Champion de province', 'Lutteur de la cour', 'Légende de l\'arène'],
  rankSal: [0, 0, 24000, 30000, 50000], noAgent: true, noExpire: true,
  hook: sp => { const p = S.p; if (p.flags.lg_sumo && perfOf(sp) < 74 && !p.flags.spRetQ) { p.flags.spRetQ = 1; say('Un yokozuna qui perd doit se retirer : la presse et l\'Association de sumo te le font comprendre.', 'b', 'Sumo'); queue('sp_retire'); } },
  big: { n: y => y >= 1909 ? 'le tournoi du Kokugikan' : y >= 1684 ? 'le grand tournoi du sanctuaire de Tomioka Hachiman' : 'la lutte de la cour impériale', need: 72, minRank: 3, prize: 17000, pal: 'Yūshō (victoire de tournoi)', txt: y => y >= 1926 ? 'tu remportes le tournoi ! On te remet la coupe de l\'Empereur, si lourde que deux assistants t\'aident à la porter.' : 'tu remportes le tournoi. Le public jette ses coussins sur le ring, ce qui est un compliment.' },
  legend: { need: 88, ev: 'sp_yokozuna' },
  pro: { from: 1684, need: 50, sal: [0, 0, 0], who: () => ['l\'écurie Miyagino', 'l\'écurie Isegahama', 'l\'écurie Sadogatake', 'l\'écurie Dewanoumi'], lab: 'Entrer à', comp: 'Rikishi', zero: 'nourri, logé, pas payé avant le jūryō', seek: 'Chercher une écurie', why: 'Un maître d\'écurie est venu te voir' },
  inj: [['genou détruit', 3, 6], ['épaule luxée', 1, 3], ['orteil cassé sur le bord du cercle', 1, 1]],
  acts: [{ n: 'Manger du chanko-nabe', d: 'Prendre du poids : force +, santé −', run: sp => { if (lim('chanko', 2)) return ['Ton estomac a démissionné pour la saison.', 'x']; S.p.skills.sumo = clamp((S.p.skills.sumo || 0) + 1); sp.form = clamp(sp.form + 4); fx({ health: -3, happy: 3 }); return [`Six bols de ragoût, une montagne de riz, et une sieste. Tu prends ${rnd(3, 8)} kilos.`, 'g']; } }],
  dopeSub: ['un diurétique'] });

FK('muaythai', { noAgent: true, n: 'Muay thaï', blurb: 'L\'art des huit membres', cat: 'combat', from: 1500, sex: 'M', fFrom: 1990, cc: ['TH'], start: 8, peak: [18, 25], ret: 30, de: 'de muay thaï',
  art: 'le muay thaï', clubLbl: 'Camp', club: y => y >= 1930 ? 'un camp d\'entraînement de Bangkok' : 'le temple du village', unit: ['combat', 'combats'], per: [6, 14], prize: [150, 1500],
  join: 'Avant chaque combat, tu danses le wai khru ram muay pour honorer ton maître, au son de la flûte et des tambours. Puis tu frappes avec les poings, les pieds, les genoux et les coudes.',
  train: ['Tu frappes un tronc de bananier avec tes tibias pour les endurcir. Le bananier tient bon.', 'Footing à l\'aube, trois heures de sac, clinch avec les grands. Tu as 12 ans.'],
  winL: ['Un coup de genou au troisième round et c\'est fini. Les parieurs hurlent.', 'Tu gagnes aux points après cinq rounds de guerre.'],
  loseL: ['Un coude t\'a ouvert l\'arcade. Douze points de suture.', 'Défaite. Les parieurs te regardent comme une mauvaise action en Bourse.'],
  ranks: y => y >= 1945 ? ['Gamin du camp', 'Combattant de province', 'Classé au stade Rajadamnern', 'Champion du stade Lumpinee', 'Légende du muay thaï'] : ['Gamin du temple', 'Combattant de village', 'Champion de province', 'Combattant du roi', 'Légende du muay'],
  big: { n: y => y >= 1956 ? 'le combat pour la ceinture du stade Lumpinee' : 'le grand combat devant le roi', need: 68, prize: 8000, pal: y => y >= 1956 ? 'Ceinture du stade Lumpinee' : 'Champion du roi', txt: 'tu remportes le combat de l\'année. Ton camp organise une fête et ton portrait est accroché à l\'entrée.' },
  pro: { from: 1930, need: 56, sal: [3000, 8000, 60000], who: () => ['le camp Sor Thanikul', 'le camp Sitmonchai', 'le camp Petchyindee', 'un camp de Pattaya'], lab: 'Rejoindre le', comp: 'Nak muay professionnel', seek: 'Chercher un camp', why: 'Les promoteurs de Bangkok veulent te voir combattre' },
  inj: [['arcade ouverte par un coude', 1, 1], ['tibia fêlé', 2, 3], ['côtes cassées', 1, 2]], master: 'Kru (entraîneur)', evs: [['sp_muay_pari', .2]] });

FK('laamb', { n: 'Lutte sénégalaise', blurb: 'Le laamb : lutte, frappe et gris-gris', cat: 'combat', from: 1500, sex: 'M', cc: ['SN'], start: 12, peak: [26, 33], ret: 40, de: 'de lutte',
  art: 'le laamb', clubLbl: 'Écurie', club: 'une écurie de lutte du quartier', unit: ['combat', 'combats'], per: [2, 4], prize: [800, 6000],
  join: 'Tu entres dans l\'arène de sable au son des tam-tams. Les griots chantent, tu danses, on t\'asperge de potions. Puis tu luttes. Depuis les années 1920, on a même le droit de frapper.',
  train: ['Tu soulèves des sacs de sable sur la plage de Yoff jusqu\'au coucher du soleil.', 'Tu fais ton bakk, la danse de défi. Ton marabout trouve que tu manques de conviction.'],
  winL: ['Tu fais tomber ton adversaire sur le dos. L\'arène explose, les griots t\'inventent une chanson.', 'Un seul coup et ton rival touche le sable. Combat terminé en douze secondes.'],
  loseL: ['Tu as mis un genou à terre. C\'est fini, et c\'est humiliant.', 'Défaite. Ton marabout accuse celui d\'en face.'],
  ranks: ['Mbër de quartier', 'Lutteur de sable', 'Tête d\'affiche du stade', 'Roi des arènes', 'Légende du laamb'],
  big: { n: y => y >= 2018 ? 'le combat royal à l\'Arène nationale' : y >= 1950 ? 'le combat royal au stade Demba Diop' : 'le grand combat de la saison sèche', need: 68, prize: y => y >= 1990 ? 120000 : 20000, pal: 'Combat royal', txt: 'tu remportes le combat le plus attendu de l\'année. Dakar entier fait la fête. Ton cachet ferait pâlir un footballeur.' },
  pro: { from: 1920, need: 58, sal: [2000, 12000, 300000], who: () => ['un grand promoteur de Dakar', 'une écurie de Pikine', 'une écurie de Guédiawaye', 'une écurie de Rufisque'], lab: 'Signer avec', comp: 'Lutteur avec frappe', seek: 'Chercher un promoteur', why: 'Les promoteurs veulent organiser ton prochain combat' },
  inj: [['arcade ouverte par une frappe', 1, 1], ['genou démoli dans le sable', 2, 4]], master: 'Chef d\'écurie', evs: [['sp_marabout', .3]] });

FK('capoeira', { noAgent: true, n: 'Capoeira', blurb: 'Combat dansé, né des esclaves du Brésil', cat: 'combat', from: 1600, sex: 'M', fFrom: 1930, cc: ['BR'], start: 8, peak: [22, 35], ret: 50,
  art: 'la capoeira', clubLbl: 'Groupe', club: y => y >= 1932 ? 'une académie de capoeira de Salvador' : 'la roda du quartier', unit: ['roda', 'rodas'], per: [6, 12], prize: [100, 500],
  join: y => y < 1890 ? 'Née chez les Africains réduits en esclavage au Brésil, la capoeira se pratique en cachette, déguisée en danse, au son du berimbau.' : y < 1937 ? 'La capoeira est interdite par le Code pénal de 1890. Tu entres quand même dans la roda, en surveillant la rue.' : 'Tu entres dans la roda au son du berimbau. Ginga, esquives, coups de pied circulaires : c\'est un combat qui ressemble à une danse, ou l\'inverse.',
  train: ['Tu travailles la ginga, le balancement de base, jusqu\'au vertige.', 'Tu apprends le berimbau. Ton voisin apprend la patience.'],
  winL: ['Tu fais passer ta jambe à deux centimètres du nez de ton adversaire. La roda applaudit.', 'Ta meia-lua de compasso a fait le tour de Salvador.'],
  loseL: ['Tu as pris une rasteira, un balayage, et tu as fini les quatre fers en l\'air.', 'Le vieux mestre de 70 ans t\'a ridiculisé·e sans transpirer.'],
  ranks: ['Iniciante', 'Capoeirista', ['Formado', 'Formada'], ['Contramestre', 'Contramestra'], ['Mestre', 'Mestra']],
  big: { n: 'la grande roda du Pelourinho', need: 66, prize: 1500, pal: 'Grande roda du Pelourinho', txt: 'tu brilles dans la plus grande roda de Salvador. Les mestres te regardent avec respect, et un peu de jalousie.' },
  pro: { from: 1937, need: 62, sal: [3000, 9000, 30000], who: y => y >= 1975 ? ['une académie de Salvador', 'un groupe de capoeira à Paris', 'une académie de Rio', 'un groupe de capoeira à New York'] : ['une académie de Salvador', 'une académie de Rio'], lab: 'Enseigner pour', comp: 'Professeur·e de capoeira', seek: 'Ouvrir ou rejoindre une académie', why: 'Des élèves veulent apprendre avec toi' },
  inj: [['cheville tordue', 1, 2], ['coup de talon dans la mâchoire', 1, 2]], master: ['Mestre de capoeira', 'Mestra de capoeira'], evs: [['sp_capo_police', .3]] });

/* ================= MODERNE (grands sports olympiques encore absents) ================= */
FK('natation', { n: 'Natation', blurb: 'Bassins, chronos et bonnets siliconés', cat: 'endurance', from: 1870, sex: 'M', fFrom: 1912, start: 6, peak: [17, 24], ret: 30,
  art: 'la natation', clubLbl: 'Club', club: y => y < 1950 ? 'le bassin municipal' : 'le club de natation du coin', unit: ['meeting', 'meetings'], per: [6, 12], prize: [150, 600],
  join: y => y < 1950 ? 'Tu apprends à nager dans le bassin municipal, à l\'eau glaciale et aux lignes d\'eau approximatives.' : 'Tu rejoins le club : bonnet, lunettes qui fuient, et un entraîneur qui chronomètre tout, même tes pauses pipi.',
  train: ['Dix mille mètres avant le petit-déjeuner. Tu sens encore le chlore à l\'heure du dîner.', 'Travail des virages : tu avales de l\'eau à chaque coulée. Ton coach dit que ça forme le caractère.', 'Séance de musculation à sec. Tes bras ne te pardonneront jamais.'],
  winL: ['Tu touches le mur en tête, d\'un dixième de seconde. Le jury de touche a dû vérifier trois fois.', 'Record personnel battu. Ton entraîneur esquisse un sourire, un vrai, le deuxième de l\'année.'],
  loseL: ['Un faux départ, et c\'est fini avant d\'avoir commencé.', 'Tu avales de l\'eau au virage et tu finis dernier·ère de ta série.'],
  ranks: ['Nageur·se de club', 'Nageur·se classé·e', 'Champion·ne régional·e', 'Champion·ne de France', 'Légende des bassins'],
  big: { n: y => y >= 1896 ? 'les Championnats du monde' : 'le grand meeting national', need: 68, prize: 4000, pal: 'Champion·ne du monde', txt: 'tu touches le mur en tête devant les caméras du monde entier. Ton nom s\'affiche en lettres géantes sur le tableau d\'affichage.' },
  pro: { from: 1968, need: 62, sal: [8000, 25000, 150000], who: () => ['la Fédération française de natation', 'un club pro de Melbourne', 'le Cercle des nageurs de Marseille', 'une marque d\'équipement de natation'], lab: 'Nager pour', comp: 'Nageur·se de haut niveau', seek: 'Chercher un sponsor', why: 'Tes chronos ont tapé dans l\'œil des recruteurs' },
  oly: y => olympicYear(y), nat: 'Équipe de France', natFrom: 1900,
  inj: [['épaule du nageur (coiffe des rotateurs)', 1, 3], ['otite du baigneur', 1, 1], ['surentraînement chronique', 1, 2]] });

FK('judo', { n: 'Judo', blurb: 'La voie de la souplesse, tatami et kimono blanc', cat: 'combat', from: 1935, sex: 'M', fFrom: 1980, start: 6, peak: [22, 30], ret: 36,
  art: 'le judo', clubLbl: 'Dojo', club: 'le dojo du quartier', unit: ['tournoi', 'tournois'], per: [5, 10], prize: [150, 500],
  join: 'Tu entres au dojo pieds nus, tu salues le tatami, et ton sensei t\'apprend ta première chute avant même ta première prise. Tu tombes très bien, pour l\'instant.',
  train: ['Randori interminables. Tu connais le plafond du dojo par cœur, vu d\'en bas.', 'Ton sensei corrige ta garde pour la centième fois. « Encore. » Toujours « encore ».', 'Travail des chutes (ukemi) jusqu\'à ce que tomber ne te fasse plus peur. Presque.'],
  winL: ['Ippon ! Un seul mouvement, et ton adversaire regarde le plafond à son tour.', 'Victoire aux shidos. Pas glorieux, mais une victoire reste une victoire.'],
  loseL: ['Ippon contre toi, en deux secondes. Ton sensei note quelque chose. Tu n\'es pas sûr·e de vouloir savoir quoi.', 'Tu perds sur une immobilisation que tu n\'as pas su casser à temps.'],
  ranks: ['Ceinture blanche', 'Ceinture marron', 'Ceinture noire', 'Champion·ne de France', 'Légende du tatami'],
  big: { n: y => y >= 1956 ? 'les Championnats du monde' : 'le grand tournoi national', need: 70, prize: 4500, pal: 'Champion·ne du monde', txt: 'tu places un ippon en finale devant un tatami plein à craquer. Ton sensei, enfin, sourit sans se cacher.' },
  pro: { from: 1964, need: 64, sal: [6000, 20000, 90000], who: () => ['l\'Institut national du judo', 'un club pro de Paris', 'la Fédération française de judo', 'un sponsor d\'équipement de combat'], lab: 'Combattre pour', comp: 'Judoka de haut niveau', seek: 'Chercher un sponsor', why: 'Ton niveau a fini par intéresser les bonnes personnes' },
  oly: y => y >= 1964 && olympicYear(y), nat: 'Équipe de France', natFrom: 1964,
  inj: [['épaule disloquée sur une projection', 1, 3], ['doigts tordus en garde', 1, 2], ['genou tordu sur une immobilisation', 1, 3]], master: ['Sensei', 'Sensei'] });

FK('gymnastique', { n: 'Gymnastique', blurb: 'Barres, poutre et anneaux, en justaucorps', cat: 'precision', from: 1873, sex: 'M', fFrom: 1928, start: 5, peak: [16, 24], ret: 28,
  art: 'la gymnastique', clubLbl: 'Club', club: 'le club de gym du coin', unit: ['compétition', 'compétitions'], per: [5, 10], prize: [150, 550],
  join: 'Première séance au club : roulades, pont, grand écart. Ton corps proteste, ton moniteur t\'assure que « ça viendra ». Tu veux bien le croire.',
  train: ['Barres asymétriques jusqu\'à ce que tes mains ne ressentent plus rien. C\'est voulu.', 'Travail de la poutre, dix centimètres de large et beaucoup d\'orgueil en jeu.', 'Souplesse forcée : ton moniteur pousse, tu grimaces, le grand écart se rapproche.'],
  winL: ['Enchaînement parfait, réception stabilisée : les notes tombent, toutes excellentes.', 'Tu décroches la meilleure note de la compétition sur un salto que tu ratais encore la semaine dernière.'],
  loseL: ['Une réception ratée, un pas de trop, et les dixièmes s\'envolent.', 'Chute à la poutre devant tout le public. Tu te relèves, tu termines, tu pleures après seulement.'],
  ranks: ['Gymnaste de club', 'Gymnaste classé·e', 'Champion·ne régional·e', 'Champion·ne de France', 'Légende du justaucorps'],
  big: { n: y => y >= 1903 ? 'les Championnats du monde' : 'le grand concours national', need: 70, prize: 4000, pal: 'Champion·ne du monde', txt: 'tu signes le meilleur enchaînement de ta carrière devant un jury qui n\'en revient pas. Les notes s\'affichent, parfaites.' },
  pro: { from: 1984, need: 64, sal: [5000, 18000, 80000], who: () => ['la Fédération française de gymnastique', 'un club pro de Melun', 'l\'INSEP', 'une marque d\'équipement sportif'], lab: 'Représenter', comp: 'Gymnaste de haut niveau', seek: 'Chercher un sponsor', why: 'Tes notes ont fini par attirer l\'attention' },
  oly: y => olympicYear(y), nat: 'Équipe de France', natFrom: 1896,
  inj: [['tendinite du poignet', 1, 3], ['cheville tordue à la réception', 1, 2], ['dos bloqué à force de ponts', 1, 2]] });

/* ================= FUTUR (sports inventés) ================= */
FK('mecha', { n: 'Combat de mechas', fake: true, blurb: 'Piloter un robot géant de 40 tonnes', cat: 'futur', from: 2040, start: 14, peak: [22, 34], ret: 42, fee: 10,
  art: 'le combat de mechas', clubLbl: 'Team', club: 'un hangar de mechas amateurs', unit: ['combat', 'combats'], per: [4, 8], prize: [1500, 8000],
  join: 'Tu prends place dans le cockpit d\'un mecha de 12 mètres. Joystick, pédales, casque neural. Ton premier coup de poing défonce un mur. Ce n\'était pas l\'adversaire.',
  train: ['Six heures de simulateur. Tu vois des écrans quand tu fermes les yeux.', 'Tu recalibres ton bras hydraulique avec ton mécano. Il te tutoie, le bras.'],
  winL: ['Uppercut de 40 tonnes ! Le mecha adverse s\'effondre dans un nuage d\'étincelles.', 'Victoire par arrachage de bras. Le public scande ton nom en trois langues.'],
  loseL: ['Ton réacteur a lâché au deuxième round. Tu as fini à genoux, en métal.', 'L\'adversaire t\'a balancé·e hors de l\'arène. Tu as atterri sur un food-truck.'],
  ranks: ['Pilote de simulateur', 'Pilote de mecha', 'Gladiateur·rice d\'acier', 'Champion·ne de la Mega Robo League', 'Légende de la ferraille'],
  big: { n: 'la finale de la Mega Robo League', need: 70, prize: 120000, pal: 'Champion·ne de la Mega Robo League', txt: 'tu démontes le champion en titre dans un stade de 80 000 personnes. Ton mecha est exposé dans un musée.' },
  pro: { from: 2040, need: 58, sal: [8000, 40000, 1500000], who: () => ['Titan Dynamics', 'Kurogane Corp', 'la Team Ferraille de Clermont', 'Hyperion Mechworks'], lab: 'Piloter pour', comp: 'Mega Robo League', seek: 'Chercher une team', why: 'Les constructeurs de mechas cherchent des pilotes' },
  death: [.004, 'quand ton mecha a pris un uppercut de 40 tonnes et que l\'éjection n\'a pas marché.'],
  inj: [['coup du lapin dans le cockpit', 1, 3], ['brûlure de retour neural', 1, 2]], evs: [['sp_neural', .2]] });

FK('aero', { n: 'Formule Aéro', fake: true, blurb: 'Grand Prix de voitures volantes', cat: 'futur', from: 2038, start: 14, peak: [24, 34], ret: 42, fee: 25,
  art: 'la course de voitures volantes', clubLbl: 'Écurie', club: 'une piste de drones de course', unit: ['Grand Prix', 'Grands Prix'], per: [8, 16], prize: [1000, 6000], diff: 46,
  join: 'Tu commences par les drones de course, puis tu montes dans ta première voiture volante de compétition. Le circuit est en trois dimensions. Ton oreille interne démissionne.',
  train: ['Simulateur 3D pendant huit heures. Tu vomis en trois dimensions.', 'Tu travailles le virage en piqué. Ton ingénieur ferme les yeux.'],
  winL: ['Tu passes sous l\'arche d\'arrivée avec 0,3 seconde d\'avance.', 'Dépassement par le dessus dans le dernier virage. Le public décroche sa mâchoire.'],
  loseL: ['Batterie à plat au 12e tour. Tu finis en planant jusqu\'aux stands.', 'Collision avec un drone de livraison qui s\'était perdu sur le circuit.'],
  ranks: ['Pilote de drone', 'Pilote de Formule Aéro 3', 'Pilote de Formule Aéro 2', 'Pilote de Formule Aéro 1', 'Légende du ciel'],
  big: { n: 'le Grand Prix aérien de Monaco', need: 72, prize: 150000, pal: 'Grand Prix aérien de Monaco', txt: 'tu gagnes au-dessus de la mer, entre les yachts et les falaises. Champagne à 200 mètres d\'altitude.' },
  pro: { from: 2038, need: 60, sal: [15000, 100000, 8000000], who: () => ['Volta Sky Racing', 'Scuderia Cielo', 'Nuage Racing', 'Hyperloop Aero Team'], lab: 'Piloter pour', comp: 'Formule Aéro 1', seek: 'Chercher un baquet', why: 'Une écurie te propose un baquet' },
  death: [.004, 'en percutant un drone de livraison à 400 km/h au-dessus de Monaco.'],
  inj: [['vertèbres tassées après un crash', 2, 4], ['commotion après un crash', 1, 2]] });

FK('zerog', { n: 'Zéro-G ball', fake: true, blurb: 'Le football en apesanteur des stations orbitales', cat: 'futur', from: 2048, start: 12, peak: [22, 30], ret: 35,
  art: 'le zéro-G ball', clubLbl: 'Club', club: 'le club orbital amateur', unit: ['match', 'matchs'], per: [8, 16], prize: [800, 4000],
  join: 'Un terrain sphérique, aucune gravité, six joueurs par équipe et une balle aimantée. Ton premier match : tu flottes, tu tournes, tu vomis. Tu adores.',
  train: ['Tu travailles le rebond sur paroi. Tu rebondis surtout sur toi-même.', 'Musculation obligatoire : en apesanteur, tes os fondent comme du sucre.'],
  winL: ['Tu marques d\'une reprise en double vrille. Les caméras t\'adorent.', 'Victoire ! Tu célèbres en flottant tête en bas devant les supporters.'],
  loseL: ['Tu as raté ta poussée et tu as dérivé hors du jeu pendant trois minutes.', 'L\'équipe martienne joue plus lourd. Littéralement.'],
  ranks: [['Terrien en apesanteur', 'Terrienne en apesanteur'], ['Joueur orbital', 'Joueuse orbitale'], ['Titulaire de la Ligue orbitale', 'Titulaire de la Ligue orbitale'], 'Star de la Ligue orbitale', 'Légende de la Lune'],
  big: { n: 'la Coupe du Système solaire', need: 72, prize: 90000, pal: 'Coupe du Système solaire', txt: 'tu soulèves la Coupe du Système solaire. Enfin, tu la fais flotter au-dessus de ta tête.' },
  pro: { from: 2050, need: 60, sal: [10000, 50000, 2000000], who: () => ['les Lunar Lions', 'Orbital FC', 'les Martiens de Valles Marineris', 'Station Gagarine FC'], lab: 'Signer chez', comp: 'Ligue orbitale', seek: 'Chercher un club orbital', why: 'Des clubs orbitaux veulent te faire monter' },
  death: [.002, 'éjecté·e par un sas mal fermé pendant une célébration de but.'],
  inj: [['perte osseuse (trop longtemps en apesanteur)', 2, 4], ['collision à 40 km/h avec un coéquipier', 1, 3], ['mal de l\'espace chronique', 1, 2]] });

FK('cyber', { n: 'Athlétisme augmenté', fake: true, blurb: 'Courir plus vite avec des implants', cat: 'futur', from: 2045, start: 14, peak: [24, 34], ret: 45,
  art: 'l\'athlétisme augmenté', clubLbl: 'Labo', club: 'un labo de sport augmenté', unit: ['meeting', 'meetings'], per: [5, 10], prize: [800, 5000],
  join: 'Aux Jeux augmentés, les implants sont autorisés : jambes en carbone, cœur assisté, yeux zoom. Les « purs », sans implants, ont leur propre ligue. Toi, tu as signé la décharge.',
  train: ['Mise à jour logicielle de tes mollets. Pendant 20 minutes, tu ne peux plus marcher.', 'Tu cours sur tapis à 50 km/h. Ton coach regarde des graphiques.'],
  winL: ['Tu cours le 100 mètres en 7,8 secondes. Ton genou gauche chauffe un peu.', 'Victoire et nouveau record du monde augmenté. Ton labo envoie un communiqué.'],
  loseL: ['Ton implant a redémarré au milieu de la course pour une mise à jour.', 'Défaite face à un concurrent qui avait plus de budget, donc plus de pièces.'],
  ranks: ['Humain de série', 'Athlète augmenté·e', 'Prototype de labo', 'Star des Jeux augmentés', 'Légende cybernétique'],
  big: { n: 'les Jeux augmentés', need: 72, prize: 90000, pal: 'Médaille d\'or des Jeux augmentés', txt: 'tu écrases la finale. Les journaux se demandent si tu es encore humain·e. Toi aussi.' },
  pro: { from: 2045, need: 60, sal: [8000, 40000, 1000000], who: () => ['NeuroStride Labs', 'Carbon Legs Inc.', 'le labo BioNova', 'Exo Athletics'], lab: 'Signer avec', comp: 'Athlète de labo', seek: 'Chercher un labo sponsor', why: 'Un labo veut tester ses prototypes sur toi' },
  inj: [['rejet d\'implant', 2, 4], ['surchauffe du genou bionique', 1, 2]],
  acts: [{ n: 'Installer un nouvel implant', d: y => `Niveau +, santé −, ${fmt(15000)}`, danger: 1, run: sp => { if (lim('implant', 1)) return ['Ton chirurgien refuse : un implant par an, c\'est la loi.', 'x']; const e = pay(15000); if (e) return [e, 'x']; S.p.skills.cyber = clamp((S.p.skills.cyber || 0) + rnd(4, 8)); S.p.pot.cyber = clamp((S.p.pot.cyber || 60) + 3); fx({ health: -rnd(5, 10) }); S.p.flags.implants = (S.p.flags.implants || 0) + 1; return [pick(['Nouveau tendon en fibre de carbone. Tu sautes par-dessus une voiture, sans le faire exprès.', 'Cœur assisté de troisième génération. Il bat à 40 au repos et fait un léger bruit de ventilateur.']), 'g']; } }] });

/* ================= ESPORT (sport d'équipe, vrais noms) ================= */
SP.esport = { n: 'Esport', kind: 'team', cat: 'equipe', blurb: 'De Counter-Strike à League of Legends', from: 1997, proFrom: 2000, start: 10, peak: [18, 23], ret: 27, fee: .5, gear: 'ta souris',
  pos: y => y >= 2010 ? ['Toplaner', 'Jungler', 'Midlaner', 'ADC', 'Support'] : ['Entry fragger', 'Sniper', 'Support', 'Capitaine'],
  academies: ['Karmine Corp Blue', 'Vitality.Bee', 'BDS Academy'], acaFrom: 2019,
  acaTxt: 'Gaming house, coach, analyste, psychologue et une salle de sport que personne n\'utilise.', acaSign: 'Tu emménages dans une gaming house avec quatre ados qui ne dorment jamais.',
  clubs0: ['l\'équipe de ton lycée', 'une équipe de potes sur Discord', 'l\'association esport de ta ville'],
  join: 'Tu montes une équipe avec des potes. Nom de l\'équipe : voté à 3 heures du matin, regretté à 9 heures.',
  train: ['Douze heures de parties classées. Ta mère a coupé le wifi deux fois.', 'Revue de replays avec le coach. Il met pause à chaque fois que tu meurs. Il met beaucoup pause.', 'Entraînement de réflexes sur un logiciel de visée. Tes yeux font des petits bruits.'],
  inj: [['tendinite du poignet', 1, 3], ['syndrome du canal carpien', 2, 4], ['burn-out', 2, 5], ['dos en vrac à force de chaise gaming', 1, 2]],
  dopeSub: ['de l\'Adderall', 'un stimulant sans ordonnance'],
  tiers: { M: [
    T({ n: y => y >= 2019 ? 'Division 2 de la LFL' : 'Tournois LAN', lvl: 0, need: 46, sal: [3000, 12000, 30000], clubs: () => ['Team Raclette', 'Les Croissants Gaming', 'Nexus Rouen', 'Phoenix Toulouse', 'Lyon Galaxy'], from: 1997 }),
    T({ n: y => y >= 2019 ? 'LFL' : y >= 2011 ? 'Ligue nationale' : 'Ligue pro', lvl: 1, need: 58, sal: [18000, 40000, 120000], clubs: y => y >= 2019 ? ['Solary', 'GameWard', 'Team GO', 'LDLC OL', 'Vitality.Bee', 'Karmine Corp Blue', 'Gentle Mates', 'BK ROG Esports'] : ['Team aAa', 'Millenium', 'Team LDLC', 'Team Vitality', 'GamersOrigin'], from: 2000 }),
    T({ n: y => y >= 2019 ? 'LEC' : y >= 2013 ? 'EU LCS' : 'Grand circuit européen', lvl: 2, need: 70, sal: [60000, 250000, 1500000], clubs: y => y >= 2019 ? ['G2 Esports', 'Fnatic', 'Team Vitality', 'Karmine Corp', 'Team BDS', 'Team Heretics', 'Movistar KOI', 'SK Gaming', 'GIANTX', 'Natus Vincere'] : y >= 2013 ? ['Fnatic', 'G2 Esports', 'Origen', 'Misfits', 'H2K', 'Splyce', 'Team Vitality', 'Unicorns of Love'] : ['Fnatic', 'SK Gaming', 'mousesports', 'Millenium', 'Team aAa'], from: 2005 }),
    T({ n: 'LCK coréenne', lvl: 3, need: 82, sal: [150000, 800000, 6000000], clubs: () => ['T1', 'Gen.G', 'Hanwha Life Esports', 'KT Rolster', 'Dplus KIA'], from: 2012 })] },
  teamHook: (sp, t, perf) => { const y = yearNow(), p = S.p;
    if (t.lvl >= 2 && y >= 2011 && perf >= 80 && chance(t.lvl >= 3 ? .12 + (perf - 82) / 60 : .03 + (perf - 80) / 120)) { sp.pal.push(`${gx('Champion·ne du monde (Worlds)')} ${y}`); p.fame = 100; p.flags.legend = 1; fx({ happy: 25 }); say(`CHAMPION${G('', 'NE')} DU MONDE AUX WORLDS ${y} ! Tu soulèves la Coupe de l'Invocateur dans un stade plein à craquer. Des millions de personnes regardent en ligne. Ta mère ne comprend toujours pas ton métier.`, 'big', 'Esport'); }
    else if (t.lvl >= 2 && y >= 2011 && perf >= 72 && chance(.4)) say(`Worlds ${y} : ${pick(['élimination en quart de finale contre une équipe coréenne', 'sortie en phase de groupes', 'demi-finale perdue au cinquième match'])}. Les réseaux sociaux sont impitoyables.`, 'n', 'Esport');
    if (chance(.12)) queue('sp_cheat'); },
  acts: [{ n: 'Streamer tes parties', d: 'Argent et notoriété, sommeil −', ok: (sp, y) => y >= 2011, run: sp => { if (lim('stream', 2)) return ['Ta voix est cassée. Pas de live ce soir.', 'x']; const g = Math.round(rnd(200, 1500) * (1 + S.p.fame / 15)); fx({ money: g, health: -2 }); S.p.fame = clamp(S.p.fame + rnd(1, 4)); return [`Live de 9 heures. ${pick(['Un viewer t\'a offert 50 abonnements.', 'Tu as rage-quit en direct. Le clip fait un million de vues.', 'Le chat t\'a appris trois nouvelles insultes.'])} Gains : ${fmt(g)}.`, 'g']; } }] };
/* Plafond des sponsors : une légende de la pétanque n'est pas Mbappé */
Object.entries({ esport: .15, ski: .3, surf: .3, catch: .3, aviation: .2, jockey: .1, rodeo: .1, petanque: .02, mecha: .5, aero: .6, zerog: .4, cyber: .3, sumo: .08, muaythai: .02, laamb: .1, capoeira: .02, savate: .02, escrime: .04, arc: .01, gouren: .01, joutenaut: .01, pelote: .03, paume: .01, lutteforaine: .02, natation: .25, judo: .12, gymnastique: .22 }).forEach(([id, v]) => { SP[id].spons = v; });
TEAM_STATS.esport = { games: [30, 36, 36, 40], line: (sp, g, r) => { if (yearNow() < 2010) { const f = Math.max(0, Math.round(g * (12 + r / 2) + rnd(-20, 20))); return `${g} matchs, ${f} frags`; } const k = Math.max(.6, 2.6 + r / 10 + rnd(-5, 5) / 10); return `${g} matchs, KDA de ${k.toFixed(1).replace('.', ',')}`; } };

/* ================= Les décisions propres à chaque sport ================= */
const spIs = (s, id) => !!(s.p.sport && s.p.sport.id === id && s.p.sport.stage !== 'ret');
const spPerf = () => perfOf(S.p.sport);
const winVs = (opp, k = 7) => chance(1 / (1 + Math.exp(-((spPerf() - opp) / k))));
const spPal = t => { S.p.sport.pal.push(`${gx(t)} ${palY()}`); };

ev({ id: 'sp_mammouth', title: 'Le mammouth', keep: true, if: s => spIs(s, 'propul'),
  t: () => 'Un mammouth isolé broute près du campement. Le chef te regarde, puis regarde ton propulseur : « Toi. Maintenant. »',
  c: [
    ['Lancer depuis cinquante pas', s => { if (winVs(62)) { fx({ happy: 15, money: rnd(300, 900) }); s.p.fame = clamp(s.p.fame + 15); spPal(['Tueur de mammouth', 'Tueuse de mammouth']); return ['Ta sagaie se plante derrière l\'oreille. Le mammouth s\'écroule. Le clan mangera tout l\'hiver et on te garde les meilleurs morceaux de graisse.', 'big']; } if (chance(.1)) { die('chargé·e par un mammouth que ta sagaie avait seulement chatouillé.'); return ['…', 'x']; } s.p.sport.inj = Math.max(s.p.sport.inj, 1); fx({ health: -15 }); return ['Ta sagaie rebondit sur la fourrure. Le mammouth te charge. Tu survis en plongeant dans un buisson de ronces.', 'b']; }],
    ['Attendre que les autres l\'encerclent', () => { fx({ happy: 4 }); return ['Le clan l\'encercle, tu lances en dernier. Tu as droit à un morceau de trompe. C\'est caoutchouteux.', 'n']; }],
    ['Faire semblant d\'avoir mal au pied', s => { s.p.fame = clamp(s.p.fame - 6); return ['Tu boites de façon peu convaincante. Le chef retient ton visage. Il a une très bonne mémoire.', 'b']; }]
  ] });

ev({ id: 'sp_chef', title: 'Défier le chef', keep: true, if: s => spIs(s, 'lutteclan') && !s.p.flags.chefClan && s.p.age >= 18,
  t: () => 'Le chef du clan vieillit. Les anciens murmurent que tu pourrais le battre. Le défier, c\'est prendre sa place… ou finir au fond du ravin.',
  c: [
    ['Le défier au corps-à-corps', s => { if (winVs(66)) { s.p.flags.chefClan = 1; spPal(['Chef du clan', 'Cheffe du clan']); s.p.fame = clamp(s.p.fame + 25); fx({ happy: 20 }); return [`Tu le fais toucher des épaules devant tout le clan. Il te tend son collier de dents d'ours : tu es ${G('le nouveau chef', 'la nouvelle cheffe')}. Première décision : plus de racines au repas.`, 'big']; } if (chance(.08)) { die('jeté·e dans le ravin par un chef qui n\'était pas si vieux que ça.'); return ['…', 'x']; } fx({ health: -20, happy: -12 }); s.p.fame = clamp(s.p.fame - 8); return ['Le vieux t\'a retourné·e comme une galette de glands. Il te laisse la vie, et beaucoup de bleus.', 'b']; }],
    ['Lui jurer fidélité', () => { fx({ happy: 2 }); return ['Tu poses ton front contre le sien. Il grogne de satisfaction. Tu auras le deuxième meilleur morceau du renne.', 'n']; }]
  ] });

ev({ id: 'sp_crane', title: 'Le crâne maudit', keep: true, if: s => spIs(s, 'crane'),
  t: () => 'Le chaman annonce que le crâne d\'aurochs de la balle-crâne est maudit. Il propose de le remplacer par le crâne de ton grand-père, « pour la chance ».',
  c: [
    ['Accepter : la tradition, c\'est sacré', s => { s.p.sport.form = clamp(s.p.sport.form + 10); fx({ happy: -5 }); return ['Ton grand-père aurait été fier. Ou horrifié. Ton équipe gagne trois parties d\'affilée.', 'n']; }],
    ['Proposer une vessie de bison gonflée', s => { s.p.fame = clamp(s.p.fame + 6); return ['Tu gonfles une vessie de bison et tu la lances. Elle rebondit. Tout le monde te regarde. Tu viens peut-être d\'inventer le ballon. On ne te remerciera que dans 15 000 ans.', 'g']; }],
    ['Voler le crâne maudit et le vendre au clan d\'en face', s => { if (chance(.6)) { fx({ money: rnd(100, 400) }); return ['Le clan d\'en face te l\'achète contre trois peaux de renard. Ils perdent toutes leurs parties de la saison. La malédiction marche.', 'g']; } fx({ health: -12 }); s.p.fame = clamp(s.p.fame - 10); return ['Le chaman t\'a vu·e. Il t\'a frappé·e avec son bâton à plumes, longtemps.', 'b']; }]
  ] });

ev({ id: 'sp_soule_ban', title: 'La soule interdite', keep: true, if: s => spIs(s, 'soule'),
  t: () => { const y = yearNow(); return y >= 1319 && y < 1400 ? `${y >= 1369 ? 'Une ordonnance du roi Charles V' : 'Une ordonnance du roi Philippe V'} interdit la soule et les jeux de balle : le roi veut que ses sujets s'entraînent plutôt au tir à l'arc, pour la guerre contre les Anglais.` : 'Le seigneur et le curé interdisent la soule cette année : l\'an dernier, il y a eu deux morts, une grange brûlée et un âne disparu.'; },
  c: [
    ['Jouer quand même, en cachette', s => { if (chance(.35)) { const f = Math.round(rnd(100, 400) * folkPay()); fx({ money: -f }); return [`Les hommes du seigneur vous surprennent dans le pré. Amende : ${fmt(f)}. Vous avez quand même fini la partie.`, 'b']; } fx({ happy: 8 }); s.p.sport.form = clamp(s.p.sport.form + 6); return ['Partie clandestine à l\'aube, dans les marais. Personne ne vous a vus, sauf les grenouilles.', 'g']; }],
    ['Te mettre au tir à l\'arc', s => { const o = newSport('arc', 'amateur'); o.club = fv(SP.arc.club); s.p.skills.arc = clamp((s.p.skills.arc || 0) + 5); return ['Tu échanges la soule contre un arc. Le roi est content. Toi, tu trouves que les cibles ne se défendent pas assez.', 'n']; }, s => spAllowed('arc', yearNow(), s.p.gender, s.p.country)],
    ['Obéir et rester à la taverne', () => { fx({ happy: -4 }); return ['Tu obéis. Tu passes le Mardi gras à boire du cidre en regardant la pluie.', 'n']; }]
  ] });

ev({ id: 'sp_paume_bet', title: 'Un gros pari', keep: true, if: s => spIs(s, 'paume'),
  init: () => { const y = yearNow(); return { who: pick(y < 1789 ? ['un marquis', 'un duc ruiné', 'un riche drapier', 'un évêque'] : ['un banquier', 'un lord anglais', 'un industriel du textile']), stake: Math.round(rnd(3000, 9000) * folkPay() / 10) * 10 }; },
  t: (s, c) => `${cap1(c.who)} parie ${fmt(c.stake)} sur toi contre le meilleur joueur du quartier, et te promet le tiers des gains. Le camp d'en face, lui, t'offre la moitié de cette somme pour perdre.`,
  c: [
    ['Jouer pour gagner', (s, c) => { if (winVs(60 + (s.p.sport.rp || 0) * .3)) { const g = Math.round(c.stake / 3); fx({ money: g, happy: 8 }); s.p.fame = clamp(s.p.fame + 5); return [`Victoire en cinq sets ! ${cap1(c.who)} t'embrasse sur les deux joues et te paie ta part : ${fmt(g)}.`, 'g']; } fx({ happy: -6 }); return [`Défaite. ${cap1(c.who)} te regarde comme si tu lui avais volé sa bourse. Techniquement, c'est le cas.`, 'b']; }],
    ['Perdre exprès contre l\'argent', (s, c) => { fx({ money: Math.round(c.stake / 2) }); if (chance(.3)) { fx({ health: -15 }); s.p.fame = clamp(s.p.fame - 15); return [`${cap1(c.who)} a compris la combine. Ses laquais t'ont bastonné·e dans une ruelle.`, 'b']; } return ['Tu rates une balle facile, puis deux. Personne ne remarque rien. Ta bourse est lourde, ta conscience aussi.', 'n']; }],
    ['Refuser : tu ne joues pas pour les parieurs', () => { fx({ happy: 2 }); return ['Tu refuses. On dit de toi que tu es honnête. Dans un tripot, c\'est presque une insulte.', 'n']; }]
  ] });

ev({ id: 'sp_papegai', title: 'Le tir du papegai', keep: true, if: s => spIs(s, 'arc'),
  t: () => { const y = yearNow(), p = S.p, k = p.flags.papLast === y - 1 ? (p.flags.papRow || 0) : 0; return `Premier dimanche de mai : tir du papegai. Un oiseau de bois est perché en haut d'un mât. Celui qui l'abat devient roi de la compagnie pour un an${y < 1789 ? ', avec le droit de vendre du vin sans payer de taxe' : ''}. Trois victoires d'affilée, et c'est l'empire.${k ? ` Tu es ${G('roi', 'reine')} depuis ${ans(k)} : tout le monde te regarde.` : ''}`; },
  c: [
    ['Viser le cœur de l\'oiseau', s => { const p = s.p, y = yearNow();
      if (winVs(58 + (p.sport.rp || 0) * .25)) { const row = p.flags.papLast === y - 1 ? (p.flags.papRow || 0) + 1 : 1; p.flags.papRow = row; p.flags.papLast = y; const g = Math.round(rnd(800, 2500) * folkPay()); fx({ money: g, happy: 15 }); p.fame = clamp(p.fame + 8);
        if (row >= 3 && !p.flags.lg_arc) { p.flags.lg_arc = 1; p.flags.papEmp = 1; p.flags.legend = 1; p.fame = 100; spPal(['Empereur de l\'arc', 'Impératrice de l\'arc']); return [`Ta flèche fait voler l'oiseau en éclats. Troisième année d'affilée : tu deviens ${G('EMPEREUR', 'IMPÉRATRICE')} de la compagnie, un titre à vie. On grave ton nom dans le jardin d'arc.`, 'big']; }
        spPal(['Roi du papegai', 'Reine du papegai']); return [`L'oiseau tombe ! Tu es ${G('roi', 'reine')} de la compagnie pour un an : collier d'argent, défilé en ville et banquet${y < 1789 ? ', plus le vin sans taxe' : ''}. Gains : ${fmt(g)}.`, 'big']; }
      p.flags.papRow = 0; return [pick(['Ta flèche passe à un pouce de l\'oiseau. Le pouce le plus long de ta vie.', 'Tu touches le mât. Le mât s\'en fiche.']), 'n']; }],
    [() => yearNow() < 1789 ? 'Laisser gagner le fils du seigneur' : 'Laisser gagner le maire', s => { const g = Math.round(rnd(300, 900) * folkPay()); fx({ money: g }); s.p.fame = clamp(s.p.fame - 2); s.p.flags.papRow = 0; return [`Tu vises volontairement un peu à gauche. ${yearNow() < 1789 ? 'Le fils du seigneur' : 'Le maire'} devient roi et te glisse une bourse : ${fmt(g)}.`, 'n']; }]
  ] });

ev({ id: 'sp_maout', title: 'Le maout', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'gouren',
  t: () => `On te remet le maout : un bélier avec un ruban autour des cornes, le prix traditionnel du gouren. On t'appelle désormais « ${G('paotr ar maout', 'plac\'h ar maout')} ». Qu'est-ce que tu en fais ?`,
  c: [
    ['Le garder comme animal de compagnie', () => { addRel({ type: 'pet', species: 'Bélier de champion', gender: 'M', first: pick(['Maout', 'Gwenn', 'Korrigan', 'Bigoudi']), last: '', age: 2, rel: 70 }); fx({ happy: 8 }); return ['Ton bélier te suit partout et broute les géraniums des voisins. Tu l\'adores.', 'g']; }],
    ['Le vendre au marché', () => { const g = Math.round(rnd(200, 500) * folkPay()); fx({ money: g }); return [`Tu le vends ${fmt(g)} au marché. Il te regarde partir avec reproche.`, 'n']; }],
    ['Le faire rôtir pour tout le village', s => { fx({ happy: 10 }); s.p.fame = clamp(s.p.fame + 5); return ['Méchoui géant après le tournoi. On danse la gavotte jusqu\'à l\'aube. Tu es le héros du canton.', 'g']; }]
  ] });

ev({ id: 'sp_duel', title: 'Une affaire d\'honneur', keep: true, if: s => spIs(s, 'escrime') && yearNow() < 1900 && s.p.age >= 16,
  init: () => npc('M', 20, 45),
  t: (s, c) => { const y = yearNow(); return `${c.first} ${c.last} t'a insulté${G('', 'e')} en public, et tout le monde sait que tu tiens une épée. Il t'attend demain à l'aube, derrière ${pick(['le couvent des Carmes', 'les fossés de la ville', 'le Pré-aux-Clercs', 'le vieux moulin'])}.${y >= 1626 && y < 1789 ? ' Problème : depuis l\'édit de 1626, le duel est puni de mort. Le comte de Bouteville a été décapité en 1627 pour l\'avoir oublié.' : ''}`; },
  c: [
    ['Se battre au premier sang', (s, c) => { if (winVs(58)) { s.p.fame = clamp(s.p.fame + 10); fx({ happy: 8 }); return [`Tu touches ${c.first} au bras à la deuxième passe. Il salue, l'honneur est sauf. On parle de toi dans tous les salons.`, 'big']; } if (chance(.06)) { die(`à l'aube, d'un coup d'épée de ${c.first} ${c.last} qui devait seulement t'égratigner.`); return ['…', 'x']; } fx({ health: -15 }); return [`${c.first} t'ouvre la joue. Tu porteras la cicatrice toute ta vie. Certains trouvent ça romantique.`, 'b']; }],
    ['Se battre à mort', (s, c) => { const y = yearNow(); if (winVs(62)) { s.p.fame = clamp(s.p.fame + 18); fx({ happy: 4 }); if (y >= 1626 && y < 1789 && chance(.2)) { die('décapité·e en place de Grève pour duel, comme le comte de Bouteville en 1627.'); return ['…', 'x']; } return [`Tu as tué ${c.first} ${c.last}. Plus personne ne t'insultera. Plus personne ne t'invitera non plus.`, 'b']; } if (chance(.5)) { die(`transpercé·e par la rapière de ${c.first} ${c.last}, à l'aube, pour une histoire de chapeau.`); return ['…', 'x']; } fx({ health: -30 }); return ['Une lame dans le flanc. Tu survis par miracle, après trois mois au lit et deux saignées inutiles.', 'b']; }],
    ['Refuser et passer pour un lâche', s => { s.p.fame = clamp(s.p.fame - 10); fx({ happy: -8 }); return ['Tu ne viens pas. On murmure « couard » sur ton passage, même dans ta propre salle d\'armes.', 'b']; }]
  ] });

ev({ id: 'sp_pesee', title: 'La pesée', keep: true, if: s => spIs(s, 'jockey'),
  t: () => 'Pesée avant la course : avec la selle, tu as 1,5 kilo de trop. Le règlement ne plaisante pas, ton entraîneur non plus.',
  c: [
    ['Sauna, pas d\'eau et pas de repas', () => { fx({ health: -6 }); return [pick(['Deux heures au sauna en combinaison. Tu passes pile au poids, livide.', 'Tu ne bois rien pendant 24 heures. Tu fais le poids, mais tu vois double.']), 'n']; }],
    ['Monter avec un surpoids', s => { s.p.sport.form = clamp(s.p.sport.form - 8); return ['Ton cheval porte 1,5 kilo de trop. Ça ne se voit pas, ça se sent dans la dernière ligne droite.', 'n']; }],
    ['Laisser ta monte à un autre jockey', s => { fx({ happy: -6 }); s.p.sport.rp = clamp((s.p.sport.rp || 0) - 3); return ['Ton remplaçant gagne la course avec ton cheval. Tu manges une salade, seul·e.', 'b']; }]
  ] });

ev({ id: 'sp_chaise', title: 'Plus vite, maraud !', keep: true, if: s => spIs(s, 'chaises'),
  init: () => ({ who: pick(['une marquise', 'une duchesse', 'un vieux duc', 'un abbé de cour']), louis: rnd(100, 500) }),
  t: (s, c) => `${cap1(c.who)} a parié ${c.louis} louis que tu ${/^une /.test(c.who) ? 'la' : 'le'} porterais de Versailles au Palais-Royal avant la chaise d'un rival. Il pleut, la route est un marécage, et on te crie « Plus vite, maraud ! » à chaque ornière.`,
  c: [
    ['Prendre le raccourci par les marais', (s, c) => { if (chance(.5)) { const g = Math.round(rnd(400, 1500) * folkPay()); fx({ money: g, happy: 8 }); s.p.fame = clamp(s.p.fame + 5); return [`Raccourci génial : tu arrives avec dix minutes d'avance. Pourboire royal : ${fmt(g)}.`, 'g']; } fx({ health: -6 }); s.p.fame = clamp(s.p.fame - 6); return [`Tu t'enfonces dans la vase jusqu'aux genoux. ${/^une /.test(c.who) ? 'Ta passagère' : 'Ton passager'} aussi, jusqu'au cou. Tu es renvoyé sur-le-champ.`, 'b']; }],
    ['Courir à fond sur la route royale', () => { fx({ health: -5 }); if (winVs(55)) { const g = Math.round(rnd(300, 1000) * folkPay()); fx({ money: g }); return [`Tu doubles le rival dans la côte de Sèvres. Victoire ! Pourboire : ${fmt(g)}.`, 'g']; } return ['Ton coéquipier lâche à mi-chemin. Vous arrivez deuxièmes, sous une pluie d\'insultes en latin.', 'n']; }],
    ['Ralentir : le rival t\'a payé', s => { const g = Math.round(rnd(500, 1500) * folkPay()); fx({ money: g }); s.p.fame = clamp(s.p.fame - 4); return [`Tu fais semblant de te tordre la cheville. Le rival gagne, et sa bourse est pour toi : ${fmt(g)}.`, 'n']; }]
  ] });

ev({ id: 'sp_barclay', title: 'Mille milles en mille heures', keep: true, if: s => spIs(s, 'pedestre'),
  init: () => ({ stake: Math.round(rnd(8000, 25000) * folkPay() / 10) * 10 }),
  t: (s, c) => `Un riche parieur met ${fmt(c.stake)} sur la table : il paie si tu marches mille milles en mille heures, c'est-à-dire un mille toutes les heures, jour et nuit, pendant six semaines.${yearNow() >= 1809 ? ' Un capitaine écossais, Robert Barclay, l\'a réussi en 1809.' : ''}`,
  c: [
    ['Relever le défi', (s, c) => { fx({ health: -15 }); if (chance(.3 + (spPerf() - 50) / 80 + (s.p.st.health - 60) / 200)) { const g = Math.round(c.stake * .4); fx({ money: g, happy: 15 }); s.p.fame = clamp(s.p.fame + 20); spPal('Mille milles en mille heures'); return [`Six semaines sans dormir plus d'une heure d'affilée. Tu boucles le dernier mille sous les vivats. Ta part : ${fmt(g)}.`, 'big']; } fx({ health: -10, happy: -10 }); return ['Abandon au 27e jour : tu t\'endors en marchant et tu finis dans un fossé. Le parieur pleure son argent.', 'b']; }],
    ['Refuser', () => ['Tu refuses. Tu tiens à dormir de temps en temps.', 'n']]
  ] });

ev({ id: 'sp_anglais', title: 'Le défi', keep: true, if: s => spIs(s, 'savate'),
  t: () => yearNow() >= 2010 ? 'Un influenceur de MMA explique dans une vidéo que la savate, « c\'est de la danse avec des chaussures ». Il te défie en combat filmé.' : yearNow() < 1950 ? 'Un boxeur anglais, fraîchement débarqué de Londres, se moque de la savate : « Les pieds, c\'est pour marcher. » Il te défie, poings contre pieds, devant tout le quartier.' : 'Un karatéka du quartier dit que la boxe française est démodée. Il te défie dans son dojo.',
  c: [
    ['Accepter le défi', s => { if (winVs(60)) { const g = Math.round(rnd(300, 1500) * folkPay()); fx({ money: g, happy: 10 }); s.p.fame = clamp(s.p.fame + 12); return [`Fouetté figure au deuxième round. Ton adversaire découvre que les pieds, ça sert aussi à ça. Paris empochés : ${fmt(g)}.`, 'big']; } fx({ health: -14 }); s.p.fame = clamp(s.p.fame - 6); return ['Un crochet du gauche que tu n\'as pas vu venir. Tu te réveilles sur le dos, entouré·e de visages inquiets.', 'b']; }],
    ['Refuser poliment', () => ['Tu refuses. On te traite de poule mouillée. Tu ignores, avec dignité.', 'n']]
  ] });

ev({ id: 'sp_defi_foire', title: 'Qui veut défier le champion ?', keep: true, if: s => spIs(s, 'lutteforaine'),
  t: () => 'Le bonimenteur hurle : « Une grosse prime à qui tiendra cinq minutes contre le champion ! » Un forgeron de deux mètres monte sur l\'estrade. Le patron te glisse à l\'oreille : « Fais durer, ça vend des billets. » Le forgeron est peut-être un compère du patron. Peut-être pas.',
  c: [
    ['Le plaquer en dix secondes', s => { if (winVs(56)) { s.p.fame = clamp(s.p.fame + 6); fx({ happy: 6, money: -Math.round(100 * folkPay()) }); return ['Tombé en dix secondes. La foule adore, le patron beaucoup moins : il retient une amende sur ta paie pour « spectacle trop court ».', 'n']; } fx({ health: -12 }); return ['Le forgeron était un vrai forgeron. Tu as tenu dix secondes, toi aussi, mais à l\'envers.', 'b']; }],
    ['Faire durer le spectacle', () => { const g = Math.round(rnd(200, 600) * folkPay()); fx({ money: g, happy: 4 }); return [`Tu le laisses espérer quatre minutes et demie, puis tu le plaques. Recette record. Prime : ${fmt(g)}.`, 'g']; }],
    ['Le laisser gagner (le patron a parié contre toi)', s => { const g = Math.round(rnd(800, 2000) * folkPay()); fx({ money: g }); s.p.fame = clamp(s.p.fame - 8); return [`Tu te couches à la quatrième minute. Le patron empoche les paris et te glisse ta part : ${fmt(g)}. Ta réputation en prend un coup.`, 'n']; }]
  ] });

ev({ id: 'sp_taureau', title: 'Le tirage des taureaux', keep: true, if: s => spIs(s, 'rodeo'),
  init: () => ({ bull: pick(['Gentil Bob', 'Pique-Nique', 'Dynamite', 'Belle-Maman', 'Le Comptable']), kg: rnd(750, 950) }),
  t: (s, c) => `Tirage au sort des taureaux : tu tombes sur ${c.bull}, ${c.kg} kilos, réputé pour n'avoir jamais été monté huit secondes. Si tu tiens, la note va être énorme.`,
  c: [
    ['Monter quand même', (s, c) => { if (winVs(64)) { const g = Math.round(rnd(5000, 20000) * folkPay()); fx({ money: g, happy: 15 }); s.p.fame = clamp(s.p.fame + 12); spPal(`Monte de ${c.bull}`); return [`Huit secondes ! Note de 93. Tu sautes, tu cours, ${c.bull} te rate de peu. Prime : ${fmt(g)}.`, 'big']; } if (chance(.05)) { die(`piétiné·e par ${c.bull}, ${c.kg} kilos de mauvaise humeur.`); return ['…', 'x']; } s.p.sport.inj = Math.max(s.p.sport.inj, 1); fx({ health: -15 }); return [`${c.bull} t'a éjecté·e au bout de deux secondes, puis il est revenu pour vérifier.`, 'b']; }],
    ['Déclarer forfait', s => { s.p.fame = clamp(s.p.fame - 4); return ['Tu déclares forfait. Les autres te regardent sans rien dire. C\'est pire.', 'n']; }]
  ] });

ev({ id: 'sp_traversee', title: 'La traversée', keep: true, if: s => spIs(s, 'aviation') && yearNow() <= 1927 && !s.p.flags.travAv,
  init: () => { const y = yearNow(); return { what: y < 1910 ? 'la Manche' : y < 1914 ? 'la Méditerranée' : 'l\'Atlantique', prize: Math.round((y < 1914 ? 30000 : 120000) * folkPay() / 100) * 100 }; },
  t: (s, c) => `Un grand journal offre ${fmt(c.prize)} au premier aviateur qui traversera ${c.what} sans escale. Ton avion est fait de bois, de toile et de fil de fer. ${c.what === 'l\'Atlantique' ? 'Il faudra tenir plus de 30 heures.' : 'Si le moteur tousse au-dessus de l\'eau, tu nages.'}`,
  c: [
    ['Tenter la traversée', (s, c) => { s.p.flags.travAv = 1; const ch = (c.what === 'l\'Atlantique' ? .25 : .5) + (spPerf() - 60) / 100 + luck() * .2; if (chance(ch)) { fx({ money: c.prize, happy: 25 }); s.p.fame = 100; s.p.flags.legend = 1; spPal(`Traversée de ${c.what}`); return [`Tu te poses de l'autre côté, épuisé·e, gelé·e et immortel·le. Tu fais la une de tous les journaux du monde. Chèque : ${fmt(c.prize)}.`, 'big']; } if (chance(.45)) { die(`englouti·e par ${c.what} avec ton aéroplane. On n'a retrouvé qu'une roue.`); return ['…', 'x']; } fx({ health: -15, happy: -10 }); return ['Panne de moteur. Tu amerris et un bateau de pêche te repêche, furieux d\'avoir perdu son filet.', 'b']; }],
    ['Laisser un autre tenter sa chance', () => ['Tu laisses passer. Un concurrent s\'élance. Tu lis la suite dans le journal.', 'n']]
  ] });

ev({ id: 'sp_fanny', title: 'Fanny', keep: true, if: s => spIs(s, 'petanque'),
  t: () => 'Défaite 13 à 0. Au fond du boulodrome, le portrait de Fanny attend, jupe relevée. La tradition est formelle : quand on perd sans marquer un seul point, on embrasse les fesses de Fanny.',
  c: [
    ['Embrasser les fesses de Fanny', () => { fx({ happy: -3 }); return ['Tout le boulodrome applaudit. Ton honneur est lavé, tes lèvres un peu moins.', 'n']; }],
    ['Payer une tournée générale pour y échapper', () => { const g = Math.round(rnd(40, 120) * folkPay()); fx({ money: -g }); return [`Tournée générale : ${fmt(g)}. Tu échappes à Fanny, mais pas aux moqueries.`, 'n']; }],
    ['Accuser le terrain', s => { s.p.fame = clamp(s.p.fame - 3); return ['« Ce terrain est une honte ! » Le retraité qui l\'entretient depuis 40 ans ne te parlera plus jamais.', 'b']; }]
  ] });

ev({ id: 'sp_catch_role', title: 'Un nouveau personnage', keep: true, if: s => spIs(s, 'catch'),
  t: s => `Le promoteur veut changer ton personnage. Actuellement : ${lc1(s.p.sport.pos || 'Gentil (face)')}. « Le public adore détester les méchants, et les masques font vendre. »`,
  c: [
    ['Devenir le méchant (heel)', s => { s.p.sport.pos = 'Méchant (heel)'; s.p.fame = clamp(s.p.fame + 8); return ['Tu triches dans le dos de l\'arbitre et tu insultes la salle. Une grand-mère t\'a frappé·e avec son parapluie. Le promoteur double ton cachet.', 'g']; }],
    ['Porter un masque', s => { const n = pick(['le Moine Noir', 'le Spectre de Saint-Ouen', 'Mister Cassoulet', 'la Panthère de Pantin', 'l\'Exorciste']); s.p.sport.pos = 'Masqué'; s.p.fame = clamp(s.p.fame + 5); return [`Tu deviens ${n}. Personne ne connaît ton visage, même pas ta boulangère.`, 'g']; }],
    ['Rester le gentil (face)', s => { s.p.sport.pos = 'Gentil (face)'; fx({ happy: 3 }); return ['Tu restes le gentil. Les enfants t\'adorent, ta mère aussi.', 'n']; }]
  ] });

ev({ id: 'sp_nazare', title: 'La vague géante', keep: true, if: s => spIs(s, 'surf') && yearNow() >= 2011,
  t: () => 'Alerte houle : des vagues de plus de 20 mètres sont annoncées à Nazaré, au Portugal. Les meilleurs surfeurs du monde y vont, tractés par des jet-skis.',
  c: [
    ['Y aller', s => { if (winVs(66)) { s.p.fame = clamp(s.p.fame + 15); fx({ happy: 15 }); spPal('Vague géante de Nazaré'); return ['Tu dévales un mur d\'eau de la taille d\'un immeuble. La photo fait le tour du monde.', 'big']; } if (chance(.06)) { die('aspiré·e par une vague de vingt mètres à Nazaré.'); return ['…', 'x']; } s.p.sport.inj = Math.max(s.p.sport.inj, 1); fx({ health: -15 }); return ['La vague t\'a gardé·e sous l\'eau 40 secondes. Le jet-ski t\'a récupéré·e à moitié noyé·e.', 'b']; }],
    ['Rester sur ta plage', () => ['Tu regardes les images sur ton téléphone. Tu as la chair de poule, et les cheveux secs.', 'n']]
  ] });

ev({ id: 'sp_yokozuna', title: 'La corde blanche', keep: true, if: s => spIs(s, 'sumo') && !s.p.flags.lg_sumo,
  t: () => `Tu as enchaîné les victoires de tournoi au rang d'ōzeki. ${yearNow() >= 1950 ? 'Le Conseil de délibération des yokozuna se réunit et te propose' : 'Les maîtres du sumo te proposent'} le rang suprême : yokozuna, avec la corde blanche tressée. Un yokozuna ne peut jamais être rétrogradé : quand il commence à perdre, il doit prendre sa retraite.`,
  c: [
    ['Accepter la corde blanche', s => { const p = s.p; p.flags.lg_sumo = 1; p.flags.legend = 1; p.fame = 100; spPal('Yokozuna'); if (p.sport.con) p.sport.con.sal = Math.round(72000 * folkPay() / 100) * 100; fx({ happy: 25 }); return [`Tu deviens YOKOZUNA. Cérémonie au ${yearNow() >= 1920 ? 'sanctuaire Meiji' : 'sanctuaire'}, corde blanche autour de la taille, et des millions de Japonais qui connaissent ton nom.`, 'big']; }],
    ['Refuser par humilité', s => { s.p.fame = clamp(s.p.fame + 6); return ['Tu refuses. Personne ne comprend. Ta modestie fait la une des journaux.', 'n']; }]
  ] });

ev({ id: 'sp_muay_pari', title: 'Les parieurs', keep: true, if: s => spIs(s, 'muaythai'),
  init: () => ({ g: Math.round(rnd(800, 3000) * folkPay()) }),
  t: (s, c) => `Au stade, les parieurs misent pendant les rounds en faisant de grands gestes avec les doigts. L'un d'eux te fait passer un message : ${fmt(c.g)} si tu tombes au troisième round.`,
  c: [
    ['Gagner quand même', s => { if (winVs(60)) { s.p.fame = clamp(s.p.fame + 6); fx({ happy: 8 }); if (chance(.3)) { fx({ health: -8 }); return ['Tu gagnes par KO au quatrième. Le parieur et ses copains t\'attendent à la sortie. Tu cours plus vite qu\'eux.', 'n']; } return ['Tu gagnes d\'un coup de coude. Le parieur fait une tête de six pieds de long.', 'g']; } fx({ health: -8 }); return ['Tu perds pour de vrai, sans même toucher l\'argent. Double peine.', 'b']; }],
    ['Te coucher au troisième round', (s, c) => { fx({ dirty: c.g }); s.p.fame = clamp(s.p.fame - 8); return [`Tu tombes sur un coup qui ne t'a pas touché·e. Le public siffle. Tu touches ${fmt(c.g)} en liquide.`, 'n']; }],
    ['Prévenir les organisateurs', s => { s.p.fame = clamp(s.p.fame + 3); return ['Les organisateurs te remercient et te mettent en tête d\'affiche du mois.', 'g']; }]
  ] });

ev({ id: 'sp_marabout', title: 'Le marabout', keep: true, if: s => spIs(s, 'laamb'),
  init: () => ({ cost: Math.round(rnd(800, 3000) * folkPay() / 10) * 10 }),
  t: (s, c) => `Avant ton prochain combat, ton marabout réclame ${fmt(c.cost)} et un taureau pour préparer tes gris-gris et ton bain mystique. On dit que ton adversaire a déjà payé deux marabouts.`,
  c: [
    ['Payer le marabout', (s, c) => { const e = pay(c.cost); if (e) return [e, 'x']; s.p.sport.form = clamp(s.p.sport.form + 12); fx({ happy: 5 }); return ['Bain de racines à minuit, gris-gris autour des bras et des reins. Tu te sens invincible.', 'g']; }],
    ['Compter sur tes muscles', s => { if (chance(.5)) { s.p.sport.form = clamp(s.p.sport.form - 6); return ['Toute l\'écurie te regarde comme si tu étais déjà à terre. Le doute s\'installe.', 'n']; } return ['Tu rigoles. Tes muscles, eux, n\'ont pas besoin de gris-gris.', 'n']; }],
    ['Payer un deuxième marabout pour « attacher » l\'adversaire', (s, c) => { const e = pay(c.cost * 2); if (e) return [e, 'x']; s.p.sport.form = clamp(s.p.sport.form + rnd(0, 20)); return ['Deux marabouts, deux bains et un poulet sacrifié de plus. Ton adversaire a, paraît-il, de la fièvre.', 'n']; }]
  ] });

ev({ id: 'sp_capo_police', title: 'La police', keep: true, if: s => spIs(s, 'capoeira') && yearNow() >= 1890 && yearNow() < 1937,
  t: () => 'Le Code pénal de 1890 fait de la capoeira un délit. La police montée débarque en pleine roda.',
  c: [
    ['Fuir par les ruelles', () => { if (chance(.65)) { fx({ happy: 4 }); return ['Tu files par les ruelles du Pelourinho en faisant des saltos. Les chevaux ne suivent pas.', 'g']; } return arrest(.5, 'Un policier t\'attrape par la chemise.', 'pratique de la capoeira'); }],
    ['Transformer la roda en fête de quartier', () => { if (chance(.5)) { fx({ happy: 6 }); return ['Tu changes de rythme au berimbau, tout le monde se met à danser. Les policiers repartent en fredonnant.', 'g']; } fx({ health: -6 }); return ['Les policiers ne sont pas dupes. Coups de matraque pour tout le monde.', 'b']; }],
    ['Affronter les policiers', s => { s.p.fame = clamp(s.p.fame + 10); if (chance(.6)) return arrest(1, 'Tu as mis deux policiers au sol avant que les autres te maîtrisent.', 'pratique de la capoeira'); return ['Tu mets trois policiers au sol à coups de balayages et tu disparais. Tu deviens une légende du quartier.', 'big']; }]
  ] });

ev({ id: 'sp_neural', title: 'Implant neural', keep: true, if: s => spIs(s, 'mecha') && !s.p.flags.neural,
  t: () => 'Ta team propose de te poser un implant neural de nouvelle génération : ton mecha réagira à ta pensée. Effets secondaires possibles : migraines, rêves de métal, perte de l\'odorat.',
  c: [
    ['Accepter l\'implant', s => { s.p.flags.neural = 1; s.p.skills.mecha = clamp((s.p.skills.mecha || 0) + 8); s.p.pot.mecha = clamp((s.p.pot.mecha || 60) + 5); fx({ health: -10 }); return ['Opération réussie. Ton mecha bouge avant même que tu le décides. Tu ne sens plus l\'odeur des croissants le matin.', 'g']; }],
    ['Refuser : tu gardes ton cerveau d\'origine', () => ['Tu refuses. Ton manager soupire et parle de « vision à long terme ».', 'n']]
  ] });

ev({ id: 'sp_cheat', title: 'Un petit logiciel', keep: true, if: s => spIs(s, 'esport'),
  t: () => 'Un inconnu te propose un « petit logiciel » qui vise à ta place, soi-disant indétectable. Il jure que « tout le monde en utilise ».',
  c: [
    ['Refuser et le signaler', s => { s.p.fame = clamp(s.p.fame + 2); return ['Tu bloques le type et tu envoies les captures aux organisateurs. Ton équipe est fière de toi.', 'g']; }],
    ['L\'essayer en match officiel', s => { if (chance(.55)) { s.p.sport.ban = 2; s.p.fame = clamp(s.p.fame - 25); fx({ happy: -20 }); return ['Le logiciel anti-triche te détecte au bout de deux matchs. Bannissement de deux ans, et la vidéo fait le tour du monde. Le logiciel n\'était pas si indétectable.', 'b']; } s.p.sport.form = clamp(s.p.sport.form + 10); return ['Personne ne remarque rien. Pour l\'instant. Tu joues avec une boule au ventre.', 'n']; }]
  ] });

/* ================= INVENTER UN SPORT (création par le joueur) =================
   Un nouveau sport inventé par le·la joueur·se s'enregistre comme n'importe quel
   sport « folk » (via FK), mais ses données sont stockées dans localStorage,
   hors des sauvegardes de parties : une fois inventé, un sport existe pour de bon,
   dans toutes les parties futures, à partir de son année de création — même si
   cette année est dans plusieurs décennies. Réécrire l'Histoire, littéralement. */
const INV_KEY = 'galere-sports-v1';
const InvSports = { list: [], loaded: false };
function invSub(s, n) { return s.replace(/\{N\}/g, n).replace(/\bde ([AEIOUYÉÈÊÂÎÔaeiouyéèêâîô])/g, 'd\'$1'); }
const INV_WORDS = {
  equipe: { a: ['Choc', 'Fusion', 'Collectif', 'Tempo', 'Synchro', 'Rafale'], b: ['Ball', 'League', 'Clash', 'Tactik', 'Arena'] },
  combat: { a: ['Choc', 'Frappe', 'Riposte', 'Fureur', 'Garde', 'Impact'], b: ['Combat', 'Duel', 'Cage', 'Poing', 'Krav'] },
  raquette: { a: ['Rebond', 'Smash', 'Volée', 'Spin', 'Rythme'], b: ['Pad', 'Court', 'Raquette', 'Set', 'Filet'] },
  precision: { a: ['Visée', 'Cible', 'Trajectoire', 'Précision', 'Plume'], b: ['Tir', 'Fléchette', 'Dard', 'Point', 'Mire'] },
  vitesse: { a: ['Éclair', 'Turbo', 'Fulgur', 'Comète', 'Vertige'], b: ['Course', 'Vitesse', 'Piste', 'Sprint', 'Chrono'] },
  endurance: { a: ['Horizon', 'Souffle', 'Odyssée', 'Marathon', 'Sentier'], b: ['Trail', 'Traversée', 'Défi', 'Épreuve', 'Raid'] },
  glisse: { a: ['Dérive', 'Vague', 'Flow', 'Glisse', 'Poudreuse'], b: ['Ride', 'Board', 'Surf', 'Carve', 'Piste'] },
  futur: { a: ['Néon', 'Quantique', 'Orbital', 'Cyber', 'Holo'], b: ['Sphère', 'Grid', 'Protocole', 'Système', 'Pulse'] }
};
function invNameCandidates(cat) {
  const W = INV_WORDS[cat] || INV_WORDS.equipe, city = cap1((S.p.city || '').replace(/ ?\(.*\)$/, ''));
  const makers = [() => pick(W.a) + pick(W.b), () => `${pick(W.a)}-${pick(W.b)}`, () => `${city} ${pick(W.b)}`, () => `${pick(W.b)} ${pick(['Pro', 'Prime', 'Max', 'One', 'Élite'])}`];
  const out = new Set(); let tries = 0;
  while (out.size < 3 && tries++ < 40) out.add(pick(makers)());
  return [...out];
}
const INV_GENRES = {
  equipe: { genreNoun: 'sport d\'équipe', start: 10, peak: [20, 28], ret: 34, prize: [100, 400], unit: ['match', 'matchs'], per: [15, 25],
    bigNeed: 64, bigPrize: 6000, legNeed: 82, proSal: [4000, 12000, 40000], proNeed: 58,
    blurb: 'Un sport collectif inventé de toutes pièces', club: 'une bande de copains motivés, qui te servent d\'équipe',
    gearOpts: ['un ballon ovale, lesté d\'un côté pour rouler en courbe', 'un disque souple qui rebondit deux fois plus haut que prévu', 'une balle à grelots, pour qu\'on l\'entende venir', 'un sac de sable cousu main, qui perd un peu de sable à chaque match'],
    venueOpts: ['un terrain rectangulaire tracé à la chaux sur un parking', 'un gymnase désaffecté, avec un panier de basket toujours accroché au mur', 'un pré communal, chèvres comprises', 'un toit d\'immeuble grillagé, filets anti-chute obligatoires'],
    ruleOpts: ['un but ne compte double qu\'après la dixième minute', 'on ne peut marquer qu\'en touchant le sol avant le ballon', 'chaque équipe perd un joueur toutes les cinq minutes, jusqu\'au dernier debout', 'les mains sont interdites, sauf pour le gardien, qui doit porter un chapeau'],
    join: 'Tu réunis une bande de copains sur un terrain vague et tu leur expliques les règles de {N}, que tu viens d\'inventer. Personne ne comprend encore comment on compte les points. Toi non plus, un peu.',
    train: ['Entraînement tactique autour d\'un café, avec des miettes de pain en guise de joueurs sur la table.', 'Vous rodez encore les règles de {N} ; ça finit en engueulade amicale sur un hors-jeu qui n\'existe peut-être pas.'],
    winL: ['Victoire qui fait taire les derniers sceptiques de {N}.', 'Vous gagnez sur une combinaison que personne n\'avait prévue, toi non plus.'],
    loseL: ['Défaite sur une règle que vous aviez changée la semaine dernière.', 'Vous perdez, mais l\'arbitre — un bénévole — admet ne pas avoir tout compris non plus.'],
    bigN: 'le premier championnat officiel de {N}', bigPal: 'Champion·ne fondateur·rice de {N}', bigTxt: 'tu soulèves le tout premier trophée de {N}, une coupe en plastique repeinte à la bombe dorée. Les journaux locaux en parlent.',
    legPal: 'Légende fondatrice de {N}', legTxt: 'Ton nom est gravé comme premier·ère champion·ne de l\'histoire de {N}. Dans un siècle, des enfants apprendront encore ta légende en cours de sport.',
    proWho: ['une marque de sport qui veut sponsoriser {N}', 'une chaîne sportive qui veut diffuser {N} le dimanche après-midi', 'une fédération amateur qui veut professionnaliser {N}'],
    proComp: 'Pionnier·ère professionnel·le de {N}', proLab: 'Signer avec', proSeek: 'Chercher un sponsor', proWhy: 'Ta petite ligue improvisée commence à faire parler d\'elle',
    inj: [['entorse à la cheville en plein match', 1, 2], ['claquage dans le money-time', 1, 3]] },
  combat: { genreNoun: 'sport de combat', start: 12, peak: [22, 30], ret: 36, prize: [100, 450], unit: ['combat', 'combats'], per: [4, 8],
    bigNeed: 66, bigPrize: 8000, legNeed: 84, proSal: [4500, 13000, 50000], proNeed: 60,
    blurb: 'Une discipline de combat inventée de toutes pièces', club: 'un garage aménagé avec deux tatamis récupérés',
    gearOpts: ['des gants rembourrés, cousus dans de vieux coussins', 'un bâton léger, pour frapper sans casser', 'un plastron matelassé maison, taillé dans un matelas', 'des mitaines cloutées de feutrine, pour l\'effet sonore surtout'],
    venueOpts: ['un cercle de craie tracé à même le sol', 'un ring de fortune, cordes en corde à linge', 'un tatami improvisé en tapis de sol recousus', 'une cour d\'école à l\'heure où personne ne regarde'],
    ruleOpts: ['trois touches franches suffisent pour gagner, pas besoin de faire mal', 'on combat à genoux, pour limiter la casse', 'toucher le dos de l\'adversaire trois fois d\'affilée met fin au combat', 'chaque round dure jusqu\'à ce que l\'un des deux tombe, abandonne, ou rigole trop pour continuer'],
    join: 'Tu poses les premières règles de {N} sur un cahier à spirale : ce qui est interdit, ce qui rapporte des points, ce qui envoie direct à l\'infirmerie. Ton premier partenaire d\'entraînement finit avec un bleu et beaucoup de questions.',
    train: ['Séance de mise au point des règles de {N} : trois nouvelles interdictions ajoutées après l\'incident de la semaine dernière.', 'Tu travailles tes enchaînements devant un miroir. Le miroir ne dit jamais que c\'est nul, c\'est son seul avantage.'],
    winL: ['Victoire nette : même tes détracteurs de {N} admettent que ça tient debout.', 'Tu places une technique que tu as inventée la veille. Ton adversaire ne l\'a pas vue venir. Toi non plus, au fond.'],
    loseL: ['Défaite sur une prise que tu n\'avais pas encore classée « interdite ». C\'est fait, maintenant.', 'Tu perds aux points. L\'arbitre — toi, en fait, ce jour-là — a été impitoyable.'],
    bigN: 'le premier gala de {N}', bigPal: 'Champion·ne inaugural·e de {N}', bigTxt: 'tu domines la carte principale du premier gala jamais organisé de {N}. La salle est à moitié vide, mais elle hurle comme si elle était pleine.',
    legPal: 'Légende fondatrice de {N}', legTxt: 'On raconte encore comment tu as inventé, puis dominé, {N}, dans ce garage avec deux tatamis récupérés.',
    proWho: ['une salle de sport qui veut ouvrir une section dédiée', 'un promoteur de galas qui sent le bon filon', 'une chaîne de streaming spécialisée en sports de combat'],
    proComp: 'Combattant·e professionnel·le de {N}', proLab: 'Combattre pour', proSeek: 'Chercher un promoteur', proWhy: 'Les vidéos de tes combats commencent à tourner',
    inj: [['arcade ouverte', 1, 2], ['côte fêlée sur une prise mal maîtrisée', 1, 3]] },
  raquette: { genreNoun: 'sport de raquette', start: 8, peak: [22, 30], ret: 36, prize: [100, 380], unit: ['match', 'matchs'], per: [8, 14],
    bigNeed: 62, bigPrize: 5000, legNeed: 80, proSal: [4000, 11000, 38000], proNeed: 56,
    blurb: 'Un sport de raquette inventé de toutes pièces', club: 'un mur d\'usine désaffectée qui fait très bien l\'affaire',
    gearOpts: ['une raquette en contreplaqué, cordée avec de la ficelle de cuisine', 'une balle en liège recouverte de chatterton', 'une raquette à deux manches, une par main', 'un volant fait maison, lesté avec une capsule de bouteille'],
    venueOpts: ['un mur d\'usine désaffectée, strié de lignes à la craie', 'une cour intérieure, filet tendu entre deux balcons', 'une allée de jardin, deux chaises en guise de poteaux', 'un parking souterrain, résonance garantie'],
    ruleOpts: ['un point ne compte que s\'il touche le mur avant le sol', 'chaque joueur doit changer de main toutes les trois frappes', 'un smash réussi vaut deux points, un filet en vaut zéro et fait rire tout le monde', 'la partie se joue en un seul échange interminable, sans début ni fin clairs'],
    join: 'Tu bricoles les premières raquettes de {N} avec ce que tu as sous la main, tu traces des lignes à la craie, et tu expliques les règles à un public qui demande surtout où est le filet.',
    train: ['Tu rallies mille échanges contre le mur d\'usine. Le mur gagne toujours, mais il ne le dit jamais.', 'Tu ajustes une règle de {N} après une dispute sur une balle « limite ». Il n\'y a toujours pas de juge de ligne.'],
    winL: ['Victoire au point décisif, sous les applaudissements de trois spectateurs et un chien.', 'Tu gagnes un échange que personne n\'avait vu venir, y compris toi.'],
    loseL: ['Défaite sur une balle qui a touché une fissure du mur. Règle à revoir.', 'Tu perds le point décisif. Le public — toujours les mêmes trois personnes — en redemande.'],
    bigN: 'le premier tournoi officiel de {N}', bigPal: 'Vainqueur·e du premier tournoi de {N}', bigTxt: 'tu remportes la toute première coupe de {N}, gravée à la main la veille au soir faute de temps.',
    legPal: 'Légende fondatrice de {N}', legTxt: 'Ton nom devient la référence absolue de {N}, cité à chaque nouvelle génération de joueurs.',
    proWho: ['un centre sportif qui veut installer des courts dédiés', 'un fabricant d\'équipement qui veut sponsoriser le matériel officiel', 'une fédération amateur en quête d\'un sport à développer'],
    proComp: 'Numéro un mondial de {N}', proLab: 'Représenter', proSeek: 'Chercher un sponsor matériel', proWhy: 'Ton niveau de jeu commence à intriguer du monde',
    inj: [['tennis elbow carabiné', 1, 2], ['cheville tordue sur un appui', 1, 2]] },
  precision: { genreNoun: 'sport de précision', start: 8, peak: [24, 38], ret: 55, prize: [80, 350], unit: ['concours', 'concours'], per: [4, 8],
    bigNeed: 62, bigPrize: 4500, legNeed: 82, proSal: [3500, 10000, 34000], proNeed: 55,
    blurb: 'Un sport d\'adresse et de précision inventé de toutes pièces', club: 'le fond d\'un jardin transformé en pas de tir improvisé',
    gearOpts: ['des fléchettes maison, lestées avec des clous', 'un lance-pierre calibré au millimètre', 'des palets en bois tourné, un peu de travers', 'une sarbacane en tuyau de PVC récupéré'],
    venueOpts: ['le fond d\'un jardin, cible plantée devant la haie du voisin', 'une cave aménagée, cible éclairée à la lampe de poche', 'une cour de ferme, entre les bottes de foin', 'un terrain vague, cible accrochée à un arbre mort'],
    ruleOpts: ['le centre de la cible vaut dix points, tout le reste n\'en vaut qu\'un', 'chaque tir raté coûte un point au tireur suivant', 'on tire les yeux fermés au dernier essai, par tradition', 'la cible recule d\'un mètre après chaque série réussie'],
    join: 'Tu plantes une cible au fond du jardin et tu poses les règles de {N} : distance, points, pénalités. Ton voisin se plaint, mais vient quand même regarder par-dessus la clôture.',
    train: ['Tu enchaînes les essais, cible après cible. Ton voisin commente chaque raté.', 'Tu affines une règle de {N} après un essai qui a presque fini dans les géraniums.'],
    winL: ['Série parfaite : même ton voisin arrête de commenter, un instant.', 'Tu gagnes sur un dernier essai qui ne devait, statistiquement, pas rentrer.'],
    loseL: ['Un essai qui termine dans les géraniums, encore. Ton voisin exulte.', 'Défaite d\'un point, sur une règle de départage que tu as inventée la veille — et que tu regrettes déjà.'],
    bigN: 'le premier championnat officiel de {N}', bigPal: 'Champion·ne inaugural·e de {N}', bigTxt: 'tu signes un sans-faute historique à {N}. Le voisin, converti, prend des notes pour l\'année prochaine.',
    legPal: 'Légende fondatrice de {N}', legTxt: 'Ta précision à {N} devient un mythe local, puis national, puis carrément exagéré d\'une génération à l\'autre.',
    proWho: ['un club de tir qui veut une section dédiée', 'une marque d\'équipement de précision cherchant une égérie', 'une chaîne spécialisée dans les sports de niche'],
    proComp: 'Référence nationale de {N}', proLab: 'Représenter', proSeek: 'Chercher un sponsor', proWhy: 'Ta régularité a fini par se faire remarquer',
    inj: [['crampe à la main qui ne lâche plus', 1, 1], ['dos bloqué à force de viser penché', 1, 2]] },
  vitesse: { genreNoun: 'sport de vitesse', start: 12, peak: [20, 28], ret: 34, prize: [100, 420], unit: ['course', 'courses'], per: [6, 12],
    bigNeed: 65, bigPrize: 7000, legNeed: 83, proSal: [4200, 12500, 42000], proNeed: 58,
    blurb: 'Un sport de vitesse inventé de toutes pièces', club: 'un parking vide transformé en piste improvisée',
    gearOpts: ['un kart bricolé avec des roues de poussette', 'des patins montés sur des semelles de running', 'une planche à roulettes customisée, sans frein par principe', 'un chronomètre de cuisine, vaillant mais pas très précis'],
    venueOpts: ['un parking vide, circuit tracé à la bombe de peinture', 'une descente de colline, cônes de chantier en guise de balises', 'une rue fermée le dimanche matin', 'un parcours improvisé entre les hangars d\'une zone industrielle'],
    ruleOpts: ['le meilleur temps sur trois tours l\'emporte, le pire est éliminé', 'toucher un cône ajoute deux secondes au chrono', 'les concurrents partent à dix secondes d\'intervalle, chacun son tour', 'un dépassement raté coûte un tour de pénalité'],
    join: 'Tu traces un circuit à la bombe de peinture sur un parking vide et tu annonces les règles de {N} à qui veut bien t\'écouter. Le gardien du parking t\'écoute surtout pour te dire d\'arrêter.',
    train: ['Tu chronomètres chaque tour au téléphone. Le téléphone a vu de meilleurs jours.', 'Tu retouches une règle de {N} après un incident impliquant un cône de chantier et ta fierté.'],
    winL: ['Nouveau record du circuit improvisé. Le gardien du parking, malgré lui, applaudit.', 'Tu gagnes sur la dernière ligne, à un souffle de cône de chantier près.'],
    loseL: ['Tu perds le contrôle dans le seul virage qui compte. Le cône de chantier, lui, s\'en sort très bien.', 'Défaite sur un chrono raté de deux dixièmes. Le téléphone n\'a rien vu venir non plus.'],
    bigN: 'le premier grand prix de {N}', bigPal: 'Vainqueur·e du premier grand prix de {N}', bigTxt: 'tu remportes le tout premier grand prix de {N}, sous les yeux d\'un gardien de parking devenu, sans le vouloir, ton premier fan.',
    legPal: 'Légende fondatrice de {N}', legTxt: 'Ton record originel à {N} tiendra des décennies, cité comme la référence absolue par tous ceux qui viendront après toi.',
    proWho: ['une écurie amateur qui cherche une discipline à sponsoriser', 'une marque d\'équipement sportif en quête de nouveauté', 'une chaîne spécialisée dans les sports extrêmes'],
    proComp: 'Pilote de référence de {N}', proLab: 'Piloter pour', proSeek: 'Chercher une écurie', proWhy: 'Tes chronos ont fini par circuler',
    inj: [['brûlure au contact du bitume', 1, 2], ['foulure après une sortie de piste', 1, 3]] },
  endurance: { genreNoun: 'épreuve d\'endurance', start: 12, peak: [26, 34], ret: 46, prize: [90, 360], unit: ['épreuve', 'épreuves'], per: [3, 6],
    bigNeed: 63, bigPrize: 5500, legNeed: 82, proSal: [3800, 11000, 36000], proNeed: 56,
    blurb: 'Une épreuve d\'endurance inventée de toutes pièces', club: 'un sentier de forêt que tu as toi-même balisé',
    gearOpts: ['des chaussures rafistolées au scotch, pour tenir la distance', 'un sac à dos lesté de bouteilles d\'eau', 'un bâton de marche taillé dans une branche', 'un dossard en carton, numéro écrit au marqueur'],
    venueOpts: ['un sentier de forêt balisé à la rubalise', 'un tour de quartier complet, trottoirs compris', 'une plage à marée basse, sable mou garanti', 'un parcours de collines, improvisé au fil des rues'],
    ruleOpts: ['un ravitaillement raté coûte cinq minutes de pénalité', 'il faut toucher chaque balise dans l\'ordre, sous peine de recommencer', 'le dernier kilomètre se court à l\'aveugle, les yeux bandés', 'abandonner avant la moitié du parcours disqualifie pour l\'année'],
    join: 'Tu balises un sentier dans la forêt avec des bouts de rubalise et tu fixes les règles de {N} : distance, obstacles, ravitaillement — un sac de bonbons partagé entre tous les participants.',
    train: ['Sortie longue sur ton propre parcours. Tu te perds une fois, par principe.', 'Tu ajoutes un obstacle au tracé de {N}. Tes genoux, eux, n\'ont rien demandé.'],
    winL: ['Tu franchis la ligne en tête, sur ton propre parcours, devant un public de trois randonneurs surpris.', 'Tu bats ton propre record, sur ta propre épreuve. Ça ne compte peut-être pour personne d\'autre, mais ça compte pour toi.'],
    loseL: ['Tu abandonnes à mi-parcours, trahi par un faux départ et une crampe de trop.', 'Défaite : quelqu\'un connaît déjà mieux que toi le sentier que tu as toi-même balisé.'],
    bigN: 'la première grande épreuve de {N}', bigPal: 'Vainqueur·e de la première édition de {N}', bigTxt: 'tu franchis en tête la ligne d\'arrivée de la toute première édition officielle de {N}. Le sac de bonbons du ravitaillement est entièrement vide.',
    legPal: 'Légende fondatrice de {N}', legTxt: 'Ton nom reste associé pour toujours au tout premier tracé de {N}, celui que tu as balisé toi-même à la rubalise.',
    proWho: ['une marque d\'équipement outdoor en quête d\'un·e ambassadeur·rice', 'un office du tourisme qui veut faire de {N} un événement annuel', 'une chaîne spécialisée dans les sports d\'endurance'],
    proComp: 'Référence de {N}', proLab: 'Représenter', proSeek: 'Chercher un sponsor outdoor', proWhy: 'Ton endurance a fini par impressionner les bonnes personnes',
    inj: [['tendinite carabinée', 1, 3], ['épuisement total en fin de parcours', 1, 2]] },
  glisse: { genreNoun: 'sport de glisse', start: 10, peak: [18, 27], ret: 34, prize: [100, 400], unit: ['compétition', 'compétitions'], per: [5, 9],
    bigNeed: 63, bigPrize: 6500, legNeed: 82, proSal: [4000, 12000, 40000], proNeed: 57,
    blurb: 'Un sport de glisse inventé de toutes pièces', club: 'une pente ou une vague qui n\'attendait que toi',
    gearOpts: ['une planche taillée dans du contreplaqué marin', 'des patins récupérés, roulements graissés maison', 'un parachute de poche pour les figures ambitieuses', 'une combinaison rapiécée, increvable à force de rustines'],
    venueOpts: ['une pente herbeuse, glissante après la pluie', 'un spot de vagues connu des seuls initiés', 'une rampe de skatepark construite à la main', 'un parking en pente, bordures en guise de rampes'],
    ruleOpts: ['une chute pendant une figure annule les points, même réussie', 'chaque figure doit être annoncée à voix haute avant d\'être tentée', 'la meilleure des trois tentatives compte, les deux autres sont oubliées', 'toucher le sol avec autre chose que les pieds met fin au run'],
    join: 'Tu testes tes premières figures de {N} devant des amis à moitié convaincus, qui filment surtout pour le cas où tu tomberais.',
    train: ['Tu travailles une figure de {N} qui finit, neuf fois sur dix, en chute. La dixième compte double.', 'Séance improvisée : tu ajustes une règle de {N} après un désaccord sur ce qui compte comme une vraie réception.'],
    winL: ['Tu enchaînes une figure que personne n\'avait tentée avant toi à {N}. La vidéo tourne dès le soir.', 'Victoire sur un run presque parfait. Les amis qui filmaient n\'en reviennent toujours pas.'],
    loseL: ['Chute spectaculaire, filmée, partagée, commentée. Au moins, {N} fait parler.', 'Défaite sur une réception ratée que même l\'arbitre — un ami improvisé — refuse de valider.'],
    bigN: 'la première grande compétition de {N}', bigPal: 'Vainqueur·e de la première édition de {N}', bigTxt: 'tu domines la toute première compétition officielle de {N}, devant un public venu filmer pour les réseaux et resté pour le spectacle.',
    legPal: 'Légende fondatrice de {N}', legTxt: 'Tes premières figures à {N} sont désormais enseignées comme des classiques à tous les débutants qui s\'y essaient.',
    proWho: ['une marque de sport outdoor en quête d\'un visage neuf', 'un spot connu qui veut organiser un événement officiel', 'une chaîne spécialisée dans les sports de glisse'],
    proComp: 'Rider de référence de {N}', proLab: 'Rider pour', proSeek: 'Chercher un sponsor', proWhy: 'Tes vidéos ont fini par circuler plus loin que prévu',
    inj: [['chute sur le dur', 1, 3], ['épaule déboîtée en pleine figure', 1, 2]] },
  futur: { genreNoun: 'sport du futur', start: 12, peak: [22, 32], ret: 42, prize: [300, 1500], unit: ['démonstration', 'démonstrations'], per: [3, 6],
    bigNeed: 68, bigPrize: 60000, legNeed: 85, proSal: [6000, 30000, 600000], proNeed: 62,
    blurb: 'Un sport encore inimaginable, qui existera un jour', club: 'un laboratoire improvisé, entre prototype et bricolage',
    gearOpts: ['une combinaison à capteurs, bricolée avec des LED de récupération', 'un casque à réalité augmentée, prototype qui bugue un jour sur trois', 'une balle magnétique qui change de trajectoire au contact', 'des gants à retour de force, câblés à la main'],
    venueOpts: ['un hangar reconverti en laboratoire improvisé', 'une arène modulable, murs repositionnables à la volée', 'un simulateur grandeur nature, construit en carton et en espoir', 'un parking souterrain équipé de projecteurs et de capteurs de mouvement'],
    ruleOpts: ['chaque capteur touché change les règles en temps réel', 'la technologie peut tomber en panne en plein match, et ça compte dans le score', 'un point ne vaut que s\'il est validé par le système, qui se trompe parfois', 'les règles elles-mêmes évoluent d\'un match à l\'autre, selon les retours des joueurs'],
    join: 'Tu poses les premières règles de {N} sur un cahier, en imaginant la technologie qui n\'existe pas encore mais qui, un jour, les rendra possibles. Tes proches te regardent avec un mélange d\'admiration et d\'inquiétude.',
    train: ['Tu simules les règles de {N} avec des maquettes en carton, faute de mieux. L\'avenir attendra.', 'Tu détailles un protocole technique de {N} que personne, pour l\'instant, n\'a les moyens de construire.'],
    winL: ['Première démonstration réussie des règles de {N}, même en version maquette. Les sceptiques en sont presque convaincus.', 'Tu prouves, sur un prototype de fortune, que {N} peut vraiment fonctionner un jour.'],
    loseL: ['Ton prototype s\'effondre en pleine démonstration de {N}. Retour à la planche à dessin.', 'Personne ne comprend encore {N}. C\'est normal : son époque n\'est pas encore arrivée.'],
    bigN: 'la présentation officielle de {N} devant les premiers investisseurs', bigPal: 'Visionnaire fondateur·rice de {N}', bigTxt: 'les premiers investisseurs valident le concept de {N}. Ce n\'est qu\'un début, mais c\'est déjà un début historique.',
    legPal: 'Légende visionnaire de {N}', legTxt: 'Des générations entières grandiront en pratiquant {N}, sans jamais savoir qu\'une seule personne a, un jour, tout inventé sur un cahier.',
    proWho: ['un laboratoire de recherche en quête d\'un concept à développer', 'un fonds d\'investissement spécialisé dans les sports émergents', 'une chaîne spécialisée dans les technologies de demain'],
    proComp: 'Pionnier·ère officiel·le de {N}', proLab: 'Développer', proSeek: 'Chercher un investisseur', proWhy: 'Ton concept a fini par intriguer les bonnes personnes',
    inj: [['bug de synchronisation en pleine démonstration', 1, 2], ['surchauffe d\'un prototype mal réglé', 1, 3]] }
};
const invTpl = cat => INV_GENRES[cat] || INV_GENRES.equipe;
function registerInvented(entry) {
  const T = invTpl(entry.cat), N = entry.n, sub = s => invSub(s, N);
  const de = (/^[aeiouyéèêâîôûœ]/i.test(N) ? 'd\'' : 'de ') + N;
  const gear = entry.gear || pick(T.gearOpts), venue = entry.venue || pick(T.venueOpts), rule = entry.rule || pick(T.ruleOpts);
  FK(entry.id, {
    n: N, de, fake: true, custom: true, founder: entry.founder, foundedY: entry.foundedY, gear, venue, rule,
    blurb: cap1(gear), cat: entry.cat, from: entry.from, start: T.start, peak: T.peak, ret: T.ret,
    art: N, clubLbl: 'Club', club: sub(T.club), unit: T.unit, per: T.per, prize: T.prize,
    join: sub(T.join), train: T.train.map(sub), winL: T.winL.map(sub), loseL: T.loseL.map(sub),
    ranks: ['Débutant·e', 'Pratiquant·e régulier·ère', 'Figure locale', sub('Star de {N}'), sub('Légende de {N}')],
    big: { n: sub(T.bigN), need: T.bigNeed, prize: T.bigPrize, pal: sub(T.bigPal), txt: sub(T.bigTxt) },
    legend: { need: T.legNeed, pal: sub(T.legPal), txt: sub(T.legTxt) },
    pro: { from: entry.from, need: T.proNeed, sal: T.proSal, who: T.proWho.map(sub), lab: T.proLab, comp: sub(T.proComp), seek: T.proSeek, why: sub(T.proWhy) },
    inj: T.inj
  });
}
function invLoad() {
  if (InvSports.loaded) return;
  InvSports.loaded = true;
  try { const t = localStorage.getItem(INV_KEY); if (t) { const d = JSON.parse(t); if (Array.isArray(d)) InvSports.list = d; } } catch (e) { }
  InvSports.list.forEach(e => { try { registerInvented(e); } catch (e2) { } });
}
function invSave() { try { localStorage.setItem(INV_KEY, JSON.stringify(InvSports.list)); } catch (e) { } }
function inventSport(cat, name, gear, venue, rule, fromYear) {
  const p = S.p, y = yearNow(), id = 'inv_' + uid(), T = invTpl(cat);
  const entry = { id, n: name, cat, gear, venue, rule, from: fromYear, founder: `${p.first} ${p.last}`, foundedY: y };
  registerInvented(entry); InvSports.list.push(entry); invSave();
  p.flags.invented = 1; p.fame = clamp(p.fame + rnd(10, 18)); fx({ happy: rnd(8, 14), smarts: rnd(1, 3) });
  const future = fromYear > y, de = deN(SP[id]);
  let t = `Tu rédiges, noir sur blanc, le tout premier règlement officiel ${de} : un ${T.genreNoun}, inventé de toutes pièces, avec tout ce qu'il faut pour que ce soit un vrai sport et pas juste une excuse pour s'agiter.`
    + ` Le matériel ? ${cap1(gear)}. On y joue sur ${venue}. Et la règle qui change tout, celle que personne d'autre n'a : ${rule}.`;
  if (future) t += ` Problème : tu es en avance sur ton temps. Le règlement complet restera plié dans un tiroir jusqu'en ${fromYear} — mais ton nom, lui, est déjà inscrit en haut de la première page, comme fondateur·rice. Tu viens de réécrire l'Histoire du sport, avec plusieurs décennies d'avance sur elle.`;
  else {
    const was = p.sport && p.sport.stage !== 'ret' && p.sport.id !== id ? SP[p.sport.id].n : null;
    newSport(id, 'amateur'); p.sport.club = venue;
    t += ` ${was ? `Tu laisses tomber ${lc1(was)} pour ça. ` : ''}Dès cette année, on peut y jouer — et tu es officiellement ${G('le', 'la')} premier·ère pratiquant·e ${de} au monde, règlement fait maison en poche.`;
  }
  return [t, 'big'];
}
ev({ id: 'inv_genre', title: 'Un nouveau sport', keep: true,
  t: () => 'Tu as décidé de te lancer : pas seulement pratiquer un sport, en INVENTER un, avec son règlement et son matériel. Encore faut-il choisir dans quelle famille il rentre.',
  c: SP_CATS.filter(c => INV_GENRES[c[0]]).map(c => [c[1], (s, cx) => { queue('inv_name', { cat: c[0], names: invNameCandidates(c[0]) }); return ['', 'q']; }])
    .concat([['Finalement, non', () => ['Tu ranges l\'idée dans un coin de ta tête. Pour l\'instant.', 'n']]]) });
ev({ id: 'inv_name', title: 'Le nom de ton sport', keep: true,
  t: (s, c) => `Tu inventes un ${invTpl(c.cat).genreNoun} tout neuf. Reste à lui trouver un nom qui claque.`,
  c: [0, 1, 2].map(i => [(s, c) => `« ${c.names[i]} »`, (s, c) => { queue('inv_gear', { cat: c.cat, name: c.names[i] }); return ['', 'q']; }, (s, c) => !!c.names[i]])
    .concat([
      ['Proposer d\'autres noms', (s, c) => { queue('inv_name', { cat: c.cat, names: invNameCandidates(c.cat) }); return ['', 'q']; }],
      ['Finalement, non', () => ['Tu ranges l\'idée dans un coin de ta tête. Pour l\'instant.', 'n']]
    ]) });
ev({ id: 'inv_gear', title: 'Le matériel', keep: true,
  t: (s, c) => `« ${c.name} » : avec quoi est-ce qu'on y joue ?`,
  c: [0, 1, 2, 3].map(i => [(s, c) => cap1(invTpl(c.cat).gearOpts[i]), (s, c) => { queue('inv_venue', { cat: c.cat, name: c.name, gear: invTpl(c.cat).gearOpts[i] }); return ['', 'q']; }])
    .concat([['Finalement, non', () => ['Tu ranges l\'idée dans un coin de ta tête. Pour l\'instant.', 'n']]]) });
ev({ id: 'inv_venue', title: 'Le terrain', keep: true,
  t: (s, c) => `« ${c.name} », ${c.gear} en main : reste à savoir où ça se joue.`,
  c: [0, 1, 2, 3].map(i => [(s, c) => cap1(invTpl(c.cat).venueOpts[i]), (s, c) => { queue('inv_rule', { cat: c.cat, name: c.name, gear: c.gear, venue: invTpl(c.cat).venueOpts[i] }); return ['', 'q']; }])
    .concat([['Finalement, non', () => ['Tu ranges l\'idée dans un coin de ta tête. Pour l\'instant.', 'n']]]) });
ev({ id: 'inv_rule', title: 'La règle signature', keep: true,
  t: (s, c) => `« ${c.name} » prend forme : un terrain (${c.venue}), du matériel (${c.gear}). Il manque la règle qui rend ce sport unique, celle que personne d'autre n'a.`,
  c: [0, 1, 2, 3].map(i => [(s, c) => cap1(invTpl(c.cat).ruleOpts[i]), (s, c) => { queue('inv_era', { cat: c.cat, name: c.name, gear: c.gear, venue: c.venue, rule: invTpl(c.cat).ruleOpts[i] }); return ['', 'q']; }])
    .concat([['Finalement, non', () => ['Tu ranges l\'idée dans un coin de ta tête. Pour l\'instant.', 'n']]]) });
ev({ id: 'inv_era', title: 'À quelle époque ?', keep: true,
  t: (s, c) => `« ${c.name} » est prêt sur le papier : ${c.gear}, ${c.venue}, et une règle maison (${c.rule}). Il ne reste plus qu'à décider quand ce ${invTpl(c.cat).genreNoun} doit exister.`,
  c: [
    ['Maintenant, tout de suite', (s, c) => inventSport(c.cat, c.name, c.gear, c.venue, c.rule, yearNow())],
    ['Dans quelques décennies', (s, c) => inventSport(c.cat, c.name, c.gear, c.venue, c.rule, yearNow() + rnd(15, 35))],
    ['Dans un futur lointain', (s, c) => inventSport(c.cat, c.name, c.gear, c.venue, c.rule, yearNow() + rnd(60, 150))],
    ['Finalement, non', () => ['Tu ranges l\'idée dans un coin de ta tête. Pour l\'instant.', 'n']]
  ] });
invLoad();
