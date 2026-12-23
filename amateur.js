/* ===== GALÈRE v5.88 — sport amateur, une vraie carrière qui se cumule avec tout le reste : club du dimanche
   (divisions, montées, troisième mi-temps), foot à cinq entre potes, salle de sport (jusqu'aux compétitions de force),
   défis perso (marathon, Ironman, Mont-Blanc…). Et les anciens sports « simples » sont rendus plus durs. ===== */

/* ---------- Équilibrage : progression plus lente et titres plus durs dans les sports « simples » ---------- */
Object.values(SP).forEach(D => { if (D.kind === 'folk' && D.big && D.big.need < 78) D.big.need = Math.min(84, D.big.need + 10); });
folkSeason = (orig => function (sp) { const b = sp.rp || 0; orig(sp); if (sp.rp > b) sp.rp = Math.round(b + (sp.rp - b) * .6); })(folkSeason);

/* ---------- Données ---------- */
ACT_CATS.splice(ACT_CATS.findIndex(c => c[0] === 'sport') + 1, 0, ['amateur', 'Sport amateur']);
const r19A = () => S.p.amat || (S.p.amat = { pal: [] });
const r19Pal = t => r19A().pal.push(`${t} (${yearNow()})`);
const r19City = () => S.p.city || pick(placeInfo().cities);
const R19_SPORTS = { foot: 'Football', basket: 'Basket', rugby: 'Rugby', hand: 'Handball', volley: 'Volley-ball' };
const R19_DIV = y => y >= 1990 ? ['District 4', 'District 3', 'District 2', 'District 1', 'Régional 3', 'Régional 2', 'Régional 1', 'National 3'] : ['Promotion de 3e division', 'Promotion de 2e division', 'Promotion de 1re division', 'Promotion d\'honneur', 'Division d\'honneur régionale', 'Division d\'honneur', 'Championnat de France amateur'];
const r19Club = () => r19A().club;
const r19Lvl = c => (S.p.skills[c.sp] || 20) * .7 + c.fit * .3;

/* ---------- Club du dimanche : une saison par an ---------- */
function r19Season() {
  const p = S.p, c = r19Club(); if (!c || p.prison) return;
  const D = R19_DIV(yearNow()); c.div = Math.min(c.div, D.length - 1);
  const need = 30 + c.div * 7, me = r19Lvl(c) + rnd(-10, 10), team = c.team + rnd(-8, 8);
  const score = (me * .4 + team * .6) - need, rank = Math.max(1, Math.min(12, Math.round(6.5 - score / 2.5 + rnd(-2, 2))));
  c.yrs++; c.fit = clamp(c.fit - 6 + (c.trained || 0) * 4); c.trained = 0; p.skills[c.sp] = clamp((p.skills[c.sp] || 20) + rnd(0, 2));
  const role = me >= need + 6 ? G('le meilleur joueur de l\'équipe', 'la meilleure joueuse de l\'équipe') : me >= need - 4 ? 'titulaire' : G('remplaçant, souvent', 'remplaçante, souvent');
  const T = 'Club du dimanche';
  say(rank === 1 ? `Saison avec ${c.n} en ${D[c.div]} : vous finissez premiers ! Tu es ${role}.` : `Saison avec ${c.n} en ${D[c.div]} : vous finissez à la ${rank}e place. Tu es ${role}.`, rank <= 3 ? 'g' : rank >= 10 ? 'b' : 'n', T);
  if (rank === 1) { r19Pal(G(`Champion de ${D[c.div]} avec ${c.n}`, `Championne de ${D[c.div]} avec ${c.n}`)); fx({ happy: 15 }); if (c.div < D.length - 1) { c.div++; c.team = clamp(c.team + 4); say(`Le club monte en ${D[c.div]} ! Fête au club-house jusqu'à 5 heures du matin.`, 'big', T); } else say('Vous êtes champions au plus haut niveau amateur !', 'big', T); }
  else if (rank >= 11 && c.div > 0) { c.div--; fx({ happy: -6 }); say(`Le club descend en ${D[c.div]}. Le président parle de « projet de reconstruction ».`, 'b', T); }
  if (chance(.1)) { r19Pal(`Coupe locale avec ${c.n}`); say('Et vous gagnez la coupe locale ! Le trophée dort au bar du club.', 'g', T); fx({ happy: 8 }); }
  if (yearNow() >= 1930 && c.sp === 'foot' && c.div >= 3 && chance(.25)) queue('r19_coupe');
  const evs = ['r19_3mt', 'r19_arbitre', 'r19_benevole', 'r19_derby'].filter(id => EV[id].if(S));
  if (evs.length && chance(.6)) queue(pick(evs));
  if (p.age >= 36 && chance(.15)) queue('r19_vieux');
}
function r19Year() {
  const p = S.p, a = p.amat; if (!a) return;
  r19Season();
  if (a.gym && a.gym.sub) { const c = EM(a.gym.coach ? 1400 : 360); p.money -= c; a.gym.m = clamp(a.gym.m - (a.gym.ses ? 0 : 6)); a.gym.ses = 0; if (p.money < 0 && chance(.5)) { a.gym.sub = 0; say('Tu résilies ton abonnement à la salle. Tes muscles résilient aussi.', 'n', 'Salle de sport'); } }
  if (a.end) a.end = Math.max(0, a.end - 8);
}
crimeYear = (orig => () => { orig(); r19Year(); })(crimeYear);

ev({ id: 'r19_3mt', title: 'La troisième mi-temps', keep: true, if: s => !!r19Club(),
  t: () => pick(['Après la victoire, tout le monde finit au bar du club. Le président offre la première tournée, puis la deuxième. Quelqu\'un a ramené un karaoké.', 'Après la victoire, tout le monde finit au bar du club. Le président offre la première tournée, puis la deuxième. Le gardien est déjà debout sur une table.', 'Après la victoire, tout le monde finit au bar du club. Le président offre la première tournée, puis la deuxième. Un vétéran propose un concours de pompes.']),
  c: [['Rester jusqu\'au bout', s => { fx({ happy: 10, health: -4 }); if (chance(.2)) { fx({ money: -EM(120) }); return [`Tu te réveilles sur le banc de touche à 9 heures, avec un maillot qui n'est pas le tien. Il manque ${fmt(EM(120))} dans ton portefeuille.`, 'n']; } return ['Tu chantes l\'hymne du club debout sur une chaise. Meilleure soirée de l\'année.', 'g']; }],
    ['Un verre et au lit', () => { fx({ happy: 3 }); return ['Tu bois un verre, tu serres des mains, tu rentres. Le lendemain, tu es le seul à te souvenir de tout.', 'n']; }]] });
ev({ id: 'r19_arbitre', title: 'L\'arbitre', keep: true, if: s => !!r19Club(),
  t: () => 'Dernière minute, l\'arbitre bénévole siffle un penalty imaginaire contre vous. Il a 67 ans et il a oublié ses lunettes.',
  c: [['Lui dire ce que tu penses', s => { const c = r19Club(); if (chance(.5)) { c.fit = clamp(c.fit - 10); fx({ happy: -4 }); return ['Carton rouge, rapport au district : quatre matchs de suspension. Le club paie l\'amende et te la fait rembourser.', 'b']; } return ['Il fait semblant de ne pas entendre. Il entend tout, il est juste fatigué.', 'n']; }],
    ['Calmer tes coéquipiers', s => { fx({ happy: 2 }); return ['Tu empêches ton défenseur central de courir vers l\'arbitre. À la buvette, l\'arbitre te paie un café.', 'g']; }]] });
ev({ id: 'r19_benevole', title: 'Le club a besoin de toi', keep: true, if: s => { const c = r19Club(); return !!c && c.yrs >= 2 && !c.role; },
  t: s => `Le président de ${r19Club().n} te prend à part : il n'y a plus personne pour entraîner les petits le mercredi, ni pour tenir la buvette. Il compte sur toi.`,
  c: [['Entraîner les petits', s => { const c = r19Club(); c.role = 'coach'; fx({ happy: 10 }); return ['Tous les mercredis, tu entraînes quinze gamins de huit ans. Ils courent tous après le ballon en même temps. Tu adores ça.', 'g']; }],
    ['Devenir capitaine', s => { const c = r19Club(); c.role = 'cap'; c.team = clamp(c.team + 3); r19Pal(/^[AEIOUÉ]/.test(c.n) ? `Capitaine d'${c.n}` : `Capitaine de ${c.n}`); return ['On te confie le brassard. C\'est toi qui fais le discours dans le vestiaire. Tu as préparé des fiches.', 'g']; }],
    ['Dire non, tu n\'as pas le temps', () => ['Tu dis non. Le président soupire, il demandera à quelqu\'un d\'autre. Il n\'y a personne d\'autre.', 'n']]] });
ev({ id: 'r19_derby', title: 'Le derby du village', keep: true, if: s => !!r19Club(),
  t: () => 'Derby contre le club du village voisin. Depuis des générations, une sombre histoire de terrain volé oppose les deux clubs. Tout le monde est venu, même le maire.',
  c: [['Jouer avec le cœur', s => { if (chance(.5 + (r19Lvl(r19Club()) - 50) / 100)) { fx({ happy: 12 }); return ['Vous gagnez le derby ! Le village fait la fête, le maire t\'offre une bouteille de vin local.', 'g']; } fx({ happy: -6 }); return ['Défaite. Le village voisin klaxonne devant le club-house jusqu\'à minuit.', 'b']; }],
    ['Provoquer le capitaine adverse', s => { if (chance(.5)) { fx({ health: -6 }); return ['Bagarre générale à la 60e minute. Le match est arrêté. Les deux villages ne se parlent plus pour dix ans de plus.', 'b']; } fx({ happy: 6 }); return ['Ton adversaire craque et se fait expulser. Vous gagnez à onze contre dix.', 'g']; }]] });
ev({ id: 'r19_coupe', title: 'La Coupe de France', keep: true, if: s => !!r19Club() && r19Club().sp === 'foot',
  init: () => ({ o: pick(['l\'Olympique de Marseille', 'le Paris Saint-Germain', 'l\'Olympique lyonnais', 'le LOSC', 'le Stade rennais', 'l\'OGC Nice']) }),
  t: (s, c) => `Coupe de France : ton petit club se qualifie pour les 32es de finale et tire ${c.o}. Le match a lieu dans ton stade, avec des tribunes louées pour l'occasion. Les caméras sont là.`,
  c: [['Jouer le match de ta vie', (s, c) => { if (chance(.12)) { r19Pal(`Exploit en Coupe de France contre ${c.o}`); fx({ happy: 25 }); s.p.fame = clamp(s.p.fame + 8); return [`Vous éliminez ${c.o} ! Le petit poucet fait la une de L'Équipe. Le village entier envahit le terrain.`, 'big']; } fx({ happy: 8 }); return ['Défaite 4-0, mais tu as échangé ton maillot avec un international. Tu le feras encadrer.', 'g']; }]] });
ev({ id: 'r19_vieux', title: 'Les vétérans', keep: true, if: s => !!r19Club(),
  t: () => 'Tes genoux craquent dans l\'escalier. Les jeunes de l\'équipe t\'appellent « l\'ancien ». La section vétérans te fait les yeux doux : un match le dimanche matin, et un barbecue après.',
  c: [['Passer chez les vétérans', s => { const c = r19Club(); c.n = `${c.n} (vétérans)`; c.div = 0; fx({ happy: 6, health: 2 }); return ['Tu rejoins les vétérans. Le niveau est bas, le barbecue est excellent.', 'g']; }],
    ['Continuer avec les jeunes', s => { fx({ health: -3 }); return ['Tu continues. Tu mets trois jours à récupérer de chaque match, mais tu tiens.', 'n']; }],
    ['Raccrocher les crampons', s => { const c = r19Club(); r19Pal(`${ans(c.yrs)} au club ${c.n}`); r19A().club = null; fx({ happy: -2 }); return ['Tu raccroches. Le club t\'offre un maillot encadré avec ton nom. Tu reviendras voir les matchs, au bord du terrain.', 'n']; }]] });

/* ---------- Foot à cinq ---------- */
const R19_FIVE = ['Les Pieds Carrés', 'Real Madrague', 'Inter Minable', 'Olympique de Mes Couilles', 'Bayern de Munichois', 'AS Pas Monaco', 'Les Galactiques du Jeudi', 'FC Genoux Fragiles'];
function r19FiveMatch() {
  const p = S.p, a = r19A(); if (!a.five) a.five = { n: pick(R19_FIVE), w: 0, l: 0, lvl: 0 };
  const f = a.five;
  const x = R();
  if (x < .1) { fx({ health: -6 }); return [pick(['Tu te tords la cheville sur un contrôle raté. Tu finis le match dans les buts, en boitant.', 'Choc de genoux avec ton propre coéquipier. Vous vous excusez pendant dix minutes.', 'Tu glisses sur le synthétique. Brûlure sur toute la cuisse.']), 'b']; }
  if (x < .2) { queue('r19_embrouille'); return ['', 'q']; }
  const win = chance(.45 + ((p.skills.foot || 20) - 30) / 150 + f.lvl / 40);
  if (win) { f.w++; f.lvl = Math.min(10, f.lvl + .3); fx({ happy: rnd(4, 8), health: 2 }); }
  else { f.l++; fx({ happy: 1, health: 2 }); }
  if (f.w >= 10 && f.w % 10 === 0 && !f.tq) { f.tq = 1; queue('r19_tournoi'); }
  if (f.w % 10 !== 0) f.tq = 0;
  return [win ? pick([`${f.n} gagne 12-9. Tu as marqué un but de l'extérieur du pied et tu en parles depuis.`, `Victoire de ${f.n} sur un but en or à la dernière minute du créneau. Le gérant éteint les lumières pendant que tu cries.`]) : pick([`Défaite de ${f.n} 15-6. L'équipe d'en face avait un ancien joueur de National. Ce n'est pas juste.`, `${f.n} perd. Votre gardien a passé le match au téléphone.`]), win ? 'g' : 'n'];
}
ev({ id: 'r19_embrouille', title: 'L\'embrouille du five', keep: true, if: () => true,
  t: () => 'Main ou pas main ? Le ballon a touché le bras de ton pote. L\'équipe d\'en face crie au penalty. Il n\'y a pas d\'arbitre, juste dix mecs très sûrs d\'eux.',
  c: [['Défendre ton pote', () => { if (chance(.3)) { fx({ health: -4 }); return ['Ça monte, ça pousse. Le gérant vous sépare et vous interdit de terrain pendant un mois.', 'b']; } return ['Après dix minutes de débat, vous tirez à pile ou face. Vous gagnez le pile ou face.', 'g']; }],
    ['Accorder le penalty pour calmer', () => { fx({ happy: 2 }); return ['Tu accordes le penalty. Ils le ratent. La justice existe.', 'g']; }]] });
ev({ id: 'r19_tournoi', title: 'Le tournoi du five', keep: true, if: () => true,
  t: () => `Le complexe organise un tournoi de foot à cinq : 32 équipes, ${fmt(EM(500))} pour les vainqueurs, et un trophée en plastique doré. ${r19A().five.n} est inscrit.`,
  c: [['Tout donner', s => { const f = r19A().five; if (chance(.3 + f.lvl / 30)) { r19Pal(`Tournoi de foot à cinq avec ${f.n}`); fx({ money: EM(500), happy: 15 }); return ['Vous gagnez le tournoi ! Le trophée trône dans ton salon. Ta famille ne comprend pas pourquoi.', 'big']; } return ['Élimination en quart de finale contre une équipe en maillots identiques. Ils s\'entraînent, eux.', 'n']; }]] });

/* ---------- Salle de sport ---------- */
const R19_COMP = ['la compétition régionale de force athlétique', 'le championnat de France de force athlétique', 'le championnat d\'Europe de force athlétique', 'le championnat du monde de force athlétique'];
const R19_COMPA = ['à la compétition régionale de force athlétique', 'au championnat de France de force athlétique', 'au championnat d\'Europe de force athlétique', 'au championnat du monde de force athlétique'];
const R19_COMPW = [['Vainqueur de la compétition régionale de force athlétique', 'Vainqueure de la compétition régionale de force athlétique'], ['Champion de France de force athlétique', 'Championne de France de force athlétique'], ['Champion d\'Europe de force athlétique', 'Championne d\'Europe de force athlétique'], ['Champion du monde de force athlétique', 'Championne du monde de force athlétique']];
function r19GymMenu() {
  const p = S.p, a = r19A(), g = a.gym || (a.gym = { sub: 0, m: 0, ses: 0, comp: 0, coach: 0 });
  if (!g.sub) return [{ n: 'Prendre un abonnement', d: `${fmt(EM(30))} par mois`, run: () => { g.sub = 1; return ['Tu signes un abonnement d\'un an. Le commercial te serre la main trop fort. Tu iras trois fois par semaine, promis.', 'g']; } }];
  const L = [
    { n: 'Faire ta séance', d: `Muscle : ${g.m}/100`, run: () => { if (lim('r19gym', 4)) return ['Tes muscles demandent grâce.', 'x']; g.ses++; const gain = rnd(2, 5) + (g.coach ? 2 : 0); g.m = clamp(g.m + gain); fx({ health: 2, looks: 1 }); if (chance(.06)) { fx({ health: -8 }); return ['Tu as voulu soulever trop lourd. Ton dos a dit non.', 'b']; } return [pick([`Séance pecs. Tu as du mal à lever les bras pour te coiffer. Muscle +${gain}.`, `Séance jambes. Tu descends l'escalier en marche arrière. Muscle +${gain}.`, `Séance dos. Le miroir te regarde avec respect. Muscle +${gain}.`]), 'g']; } },
    { n: g.coach ? 'Arrêter ton coach' : 'Prendre un coach perso', d: g.coach ? 'Économie' : `${fmt(EM(90))} par mois, gains doublés`, run: () => { g.coach = !g.coach; return [g.coach ? 'Ton coach s\'appelle Kevin. Il crie « allez allez allez » et il a raison.' : 'Tu arrêtes Kevin. Il t\'envoie un message triste.', 'n']; } },
    { n: 'Prise de masse', d: 'Manger beaucoup, soulever lourd', run: () => { if (lim('r19masse', 1)) return ['Une prise de masse par an, c\'est déjà beaucoup.', 'x']; g.m = clamp(g.m + 6); fx({ looks: -2, money: -EM(200) }); return ['Six repas par jour, des pots de protéines au goût de vanille chimique. Tu prends huit kilos, dont trois de muscle.', 'n']; } },
    { n: 'Sèche', d: 'Perdre le gras, garder le muscle', run: () => { if (lim('r19seche', 1)) return ['Ton corps réclame du pain.', 'x']; fx({ looks: 5, happy: -4 }); return ['Riz, poulet, brocolis. Pendant trois mois. Tes abdos apparaissent. Ta bonne humeur disparaît.', 'n']; } },
    ...(yearNow() >= 2010 ? [{ n: 'Selfie dans le miroir', d: 'Pour la motivation', run: () => { if (lim('r19self', 2)) return ['Le miroir est occupé.', 'x']; fx({ happy: 3 }); if (S.p.flags.rsUse) a2Gain(rnd(10, 200)); return ['Pompe, contracté, filtre, publié. Dix-sept likes, dont ta mère.', 'g']; } }] : []),
    { n: 'Résilier l\'abonnement', d: 'Fin des prélèvements', run: () => { g.sub = 0; g.coach = 0; return ['Tu résilies. Il faut envoyer une lettre recommandée, au siège, à l\'autre bout du pays.', 'n']; } }];
  if (g.m >= 45 + g.comp * 15 && g.comp < R19_COMP.length && yearNow() >= 1965) L.splice(1, 0, { n: 'Faire une compétition', d: cap1(R19_COMP[g.comp]), run: () => { if (lim('r19comp', 1)) return ['Une compétition par an.', 'x']; queue('r19_force'); return ['', 'q']; } });
  return L;
}
ev({ id: 'r19_force', title: 'La compétition de force', keep: true, if: () => true,
  t: () => `Tu es inscrit·e ${R19_COMPA[r19A().gym.comp]}. Squat, développé couché, soulevé de terre : trois essais par mouvement. Pour ton dernier soulevé de terre, tu peux tenter ton record.`,
  c: [['Tenter ton record', s => { const g = r19A().gym; if (chance(.35 + (g.m - 45 - g.comp * 15) / 60)) { r19Pal(G(...R19_COMPW[g.comp])); g.comp++; fx({ happy: 18 }); return ['La barre monte, tes jambes tremblent, l\'arbitre lève trois drapeaux blancs. Tu gagnes !', 'big']; } fx({ health: -4 }); return ['La barre ne décolle pas. Tu finis quatrième. Tu reviendras l\'an prochain.', 'n']; }],
    ['Assurer ton essai', s => { if (chance(.25)) { const g = r19A().gym; g.comp++; return ['Tu assures, les autres ratent. Tu gagnes au total, sans record. Ça compte quand même.', 'g']; } return ['Tu assures, mais d\'autres ont osé. Podium, sans victoire.', 'n']; }]] });

/* ---------- Défis perso ---------- */
const R19_DEFIS = [
  { id: 'dix', n: 'Courir un 10 km', pal: 'Un 10 km couru', need: 15, from: 1900, cost: 20, win: 'Tu passes la ligne d\'arrivée en levant les bras. Tu mets ta médaille de finisher sur ton frigo.', fail: 'Point de côté au kilomètre 6. Tu finis en marchant, derrière un monsieur déguisé en banane.' },
  { id: 'semi', n: 'Courir un semi-marathon', pal: 'Un semi-marathon couru', need: 30, from: 1950, cost: 40, win: 'Vingt et un kilomètres ! Tu passes la ligne en levant les bras. Ta médaille va sur le frigo.', fail: 'Le mur au kilomètre 15. Tes jambes ne répondent plus. Abandon.' },
  { id: 'mara', n: 'Courir un marathon', pal: 'Un marathon couru', need: 50, from: 1976, cost: 120, win: 'Quarante-deux kilomètres ! Tu passes la ligne en pleurant. Tu boites pendant une semaine, avec fierté.', fail: 'Le mur au trentième kilomètre. Tes jambes ne répondent plus. Abandon.' },
  { id: 'tri', n: 'Finir un triathlon', pal: 'Un triathlon fini', need: 50, from: 1980, cost: 150, win: 'Natation, vélo, course : tu passes la ligne d\'arrivée. Tu es triathlète.', fail: 'Crampe à la sortie du vélo. Tu t\'assois sur le trottoir. Abandon.' },
  { id: 'trail', n: 'Finir l\'Ultra-Trail du Mont-Blanc', pal: 'L\'Ultra-Trail du Mont-Blanc fini', need: 75, from: 2003, cost: 300, win: '170 kilomètres autour du Mont-Blanc, deux nuits blanches, et l\'arrivée à Chamonix sous les applaudissements. Légendaire.', fail: 'Abandon en pleine nuit, au deuxième col. Un bénévole te donne une soupe. La meilleure soupe de ta vie.' },
  { id: 'iron', n: 'Finir un Ironman', pal: 'Un Ironman fini', need: 80, from: 1978, cost: 600, win: 'Le speaker hurle ton nom : « You are an Ironman ! » Tu t\'effondres de bonheur.', fail: 'Abandon pendant le marathon final. Ton corps a dit stop.' },
  { id: 'mb', n: 'Gravir le Mont-Blanc', pal: 'Le Mont-Blanc gravi', need: 55, from: 1900, cost: 500, win: 'Au sommet, à 4 808 mètres, tu pleures dans ton masque.', fail: 'Le mal des montagnes t\'arrête à 600 mètres du sommet. Le guide te fait redescendre.' },
  { id: 'kili', n: 'Gravir le Kilimandjaro', pal: 'Le Kilimandjaro gravi', need: 50, from: 1960, cost: 3000, win: 'Au lever du soleil sur l\'Afrique, au sommet, tu oublies toute la fatigue.', fail: 'Le mal des montagnes t\'arrête à quelques heures du sommet.' },
  { id: 'manche', n: 'Traverser la Manche à la nage', pal: 'La Manche traversée à la nage', need: 85, from: 1950, cost: 3500, win: 'Tu touches les galets de Wissant après des heures dans l\'eau froide. Tu as traversé la Manche.', fail: 'Les méduses et le courant ont eu raison de toi. Le bateau d\'assistance te repêche.' }];
function r19DefiMenu() {
  const p = S.p, a = r19A(), done = a.defis || (a.defis = []);
  const L = [{ n: 'T\'entraîner pour un défi', d: `Endurance : ${a.end || 0}/100`, run: () => { if (lim('r19end', 4)) return ['Tes jambes refusent d\'aller courir une fois de plus.', 'x']; a.end = clamp((a.end || 0) + rnd(5, 10)); fx({ health: 3, happy: 1 }); return [pick(['Sortie longue du dimanche : deux heures à petite allure. Tu as croisé trois chiens et zéro motivation.', 'Fractionné sur la piste du stade. Tu as vu tes poumons.', 'Séance de côtes. Tu détestes les côtes.']), 'g']; } }];
  for (const d of R19_DEFIS) if (yearNow() >= d.from) L.push({ n: d.n, d: done.includes(d.id) ? `Déjà réussi · endurance conseillée : ${d.need} · ${fmt(EM(d.cost))}` : `Endurance conseillée : ${d.need} · ${fmt(EM(d.cost))}`, run: () => {
    if (p.age < 16 && d.need > 15) return ['Dès 16 ans.', 'x'];
    if (lim('r19defi', 2)) return ['Deux défis par an, c\'est déjà énorme.', 'x'];
    const e = pay(EM(d.cost)); if (e) return [e, 'x'];
    const lvl = (a.end || 0) + (p.st.health - 60) / 3 - Math.max(0, p.age - 50) / 2;
    if (!chance(1 / (1 + Math.exp(-(lvl - d.need) / 8)))) { fx({ health: -rnd(4, 12), happy: -5 }); return [d.fail, 'b']; }
    if (!done.includes(d.id)) done.push(d.id); r19Pal(d.pal);
    fx({ happy: 15 + d.need / 5, health: -3 }); a.end = Math.max(0, (a.end || 0) - 10);
    return [d.win, 'big'];
  } });
  return L;
}

/* ---------- Le menu ---------- */
function r19ClubMenu() {
  const p = S.p, a = r19A(), c = a.club;
  if (!c) return Object.entries(R19_SPORTS).filter(([id]) => yearNow() >= (SP[id] ? SP[id].from : 1900)).map(([id, n]) => ({ n, d: `Licence : ${fmt(EM(150))}`, run: () => {
    if (p.sport && p.sport.id === id && p.sport.stage !== 'ret') return ['Tu fais déjà ce sport en club, à un autre niveau.', 'x'];
    const e = pay(EM(150)); if (e) return [e, 'x'];
    const city = r19City(), cn = `${pick(id === 'foot' ? ['FC', 'AS', 'US', 'Stade', 'Entente sportive'] : ['AS', 'US', 'Club', 'Entente'])} ${city}`;
    a.club = { sp: id, n: cn, div: 0, yrs: 0, fit: 40, team: rnd(25, 45), trained: 0 };
    return [`Tu prends ta licence à ${cn}. Le président te donne un maillot trop grand et les clés du local à ballons. Tu joueras en ${R19_DIV(yearNow())[0]}.`, 'g'];
  } }));
  const D = R19_DIV(yearNow());
  return [
    { n: 'Aller à l\'entraînement', d: `${c.n} · ${D[Math.min(c.div, D.length - 1)]}`, run: () => { if (lim('r19train', 3)) return ['Le terrain est fermé, il a trop plu.', 'x']; c.trained++; p.skills[c.sp] = clamp((p.skills[c.sp] || 20) + rnd(0, 2)); fx({ health: 3, happy: 2 }); return [pick(['Entraînement sous la pluie. Le coach fait des tours de terrain, puis des tours de terrain.', 'Tu travailles les coups de pied arrêtés. Tu en mets un dans la lucarne, puis dix dans le grillage.', 'Petit match à la fin. Tout le monde triche, c\'est le meilleur moment.']), 'g']; } },
    { n: 'Ton palmarès amateur', d: a.pal.length > 1 ? `${a.pal.length} lignes` : a.pal.length ? 'Une ligne' : 'Vide', run: () => [a.pal.length ? palGroup(a.pal.map(x => x.replace(/ \((\d{3,4})\)$/, ' $1'))).join(' ; ') + '.' : 'Rien encore. Mais ça viendra.', 'n'] },
    { n: 'Changer de club', d: 'Repartir de zéro', run: () => { a.club = null; return ['Tu quittes le club. Le président te dit qu\'il comprend. Il ne comprend pas.', 'n']; } },
    { n: 'Quitter le club', d: 'Fin de la licence', run: () => { r19Pal(`${ans(c.yrs)} au club ${c.n}`); a.club = null; return ['Tu rends ta licence. Le dimanche matin, tu dors. C\'est bizarre.', 'n']; } }];
}
ACTIVITIES.push(
  { id: 'r19_club', cat: 'amateur', ic: 'ball', from: 1900, n: () => r19Club() ? `Club du dimanche : ${r19Club().n}` : 'Club du dimanche', d: 'Divisions de district, montées, troisième mi-temps', w: 'free', ok: p => p.age >= 8 && !p.prison, why: () => 'Dès 8 ans', menu: () => r19ClubMenu() },
  { id: 'r19_five', cat: 'amateur', ic: 'ball', from: 1990, n: 'Foot à cinq entre potes', d: 'Le jeudi soir, sur synthétique', w: 'free', ok: p => p.age >= 14 && !p.prison, why: () => 'Dès 14 ans', run: () => { if (lim('r19five', 4)) return ['Plus de créneau libre cette année.', 'x']; const e = pay(EM(10)); if (e) return [e, 'x']; return r19FiveMatch(); } },
  { id: 'r19_gym', cat: 'amateur', ic: 'dumbbell', from: 1970, n: 'Abonnement à la salle', d: 'Muscu, coach, compétitions de force', w: 'free', ok: p => p.age >= 14 && !p.prison, why: () => 'Dès 14 ans', menu: () => r19GymMenu() },
  { id: 'r19_defi', cat: 'amateur', ic: 'trophy', from: 1900, n: 'Défis perso', d: 'Marathon, Ironman, Mont-Blanc…', w: 'free', ok: p => p.age >= 12 && !p.prison, why: () => 'Dès 12 ans', menu: () => r19DefiMenu() });
