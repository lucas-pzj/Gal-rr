/* ===== GALÈRE v5.94 — les religions approfondies (2/2) : les sectes (l'embrigadement, l'emprise, la sortie), fonder ta propre
   religion (et ses dérives), de grands moments de l'histoire des religions dans le monde entier, la sainteté et l'héritage.
   Ton critique sur les sectes : on montre la manipulation et l'arnaque, jamais on ne les glorifie. ===== */
const R25_SECTES = ['l\'Ordre de la Lumière intérieure', 'la Fraternité de l\'Éveil cosmique', 'l\'Église de la Vibration universelle', 'le Cercle des Âmes anciennes', 'la Communauté du Nouveau Souffle'];
const r25S = () => S.p.r25secte || null;
const r25G = () => S.p.r25gourou || null;

/* ================= L'EMBRIGADEMENT ================= */
faithYear = (orig => function () {
  orig(); const p = S.p; if (!p || S.dead) return; const y = yearNow(), s = r25S(), g = r25G();
  p.flags.r25bien = (p.flags.r25bien || 0) + ((S.yr && S.yr.r24benev) || 0);
  if (s && s.on) { s.yrs++; s.em = clamp(s.em + rnd(4, 10)); const don = Math.round(Math.max(0, p.money) * s.em / 400); if (don > 0) { p.money -= don; s.dons += don; } p.rels.filter(r => r.alive && ['parent', 'sib', 'friend'].includes(r.type)).forEach(r => r.rel = clamp(r.rel - rnd(2, 6))); queue(pick(['r25_emprise', 'r25_emprise', 'r25_proches'])); return; }
  if (!s && y >= 1950 && p.age >= 17 && p.age <= 60 && !p.prison && (p.st.happy < 45 || chance(.3)) && chance(.06)) { queue('r25_recrut'); return; }
  if (g && g.on) r25GYear();
  if (p.age >= 70 && !p.flags.r25saint && believer() && faith().f >= 80 && (p.flags.r25bien >= 8 || (p.job && proOf(p.job) === 'clerg' && p.job.pc && p.job.pc.rank >= 3)) && chance(.15)) queue('r25_saint');
})(faithYear);
ev({ id: 'r25_recrut', title: 'Une rencontre', keep: true, if: s => !r25S(),
  init: () => ({ n: pick(R25_SECTES) }),
  t: (s, c) => `À la sortie d'un stage de « développement personnel », un homme souriant t'aborde. Il t'a écouté·e parler de tes difficultés. Il connaît un groupe, ${c.n}, où « tout le monde s'aime et personne ne juge ». La première soirée est gratuite.`,
  c: [['Y aller, juste pour voir', (s, c) => { if (chance(.55)) { s.p.r25secte = { n: c.n, on: 1, em: 25, yrs: 0, dons: 0 }; fx({ happy: 10 }); return ['Tout le monde est si gentil avec toi. On t\'écoute, on te prend dans les bras, on te dit que tu es spécial·e. Tu reviens la semaine suivante. Et la suivante.', 'n']; } return ['Il y a quelque chose de bizarre : tout le monde sourit trop, et on te demande ton numéro de compte dès la deuxième heure. Tu ne reviens pas.', 'g']; }],
    ['Refuser poliment', () => ['Tu refuses. Il insiste un peu, puis te laisse sa carte. Tu la jettes en rentrant.', 'g']]] });
ev({ id: 'r25_emprise', title: 'Le groupe', keep: true, if: s => !!r25S() && r25S().on,
  t: s => pick([`Le « guide » de ${r25S().n} t'explique que ta famille « bloque ton évolution spirituelle ». Il te conseille de ne plus la voir.`, `${cap1(r25S().n)} te demande de faire un « don d'engagement » : un mois de salaire, pour accéder au niveau supérieur.`, `Tu travailles maintenant gratuitement pour ${r25S().n} tous les week-ends. On appelle ça du « service ». Tu dors quatre heures par nuit.`]),
  c: [['Obéir, le groupe sait ce qui est bon pour toi', s => { const se = r25S(); se.em = clamp(se.em + 10); fx({ money: -Math.round(Math.max(0, s.p.money) * .15), happy: 4, health: -3 }); return ['Tu obéis. Tu te sens à ta place. Tu ne remarques pas que tu n\'as plus d\'amis en dehors du groupe, ni d\'économies.', 'n']; }],
    ['Poser des questions', s => { const se = r25S(); se.em = clamp(se.em - 12); if (se.em < 30) return r25Sortie('doute'); return ['Tu poses une question. Le guide te regarde longtemps, puis te dit que « le doute est le signe d\'une âme malade ». Tout le monde baisse les yeux.', 'n']; }]] });
ev({ id: 'r25_proches', title: 'Tes proches s\'inquiètent', keep: true, if: s => !!r25S() && r25S().on,
  t: s => `Ta famille ne te reconnaît plus. ${S.p.rels.some(r => r.alive && r.type === 'parent') ? 'Ta mère' : 'Un vieil ami'} t'attend devant chez toi, les larmes aux yeux : « Tu as donné ${fmt(r25S().dons)} à ces gens. Reviens. »`,
  c: [['L\'écouter vraiment', s => { const se = r25S(); se.em = clamp(se.em - 25); if (se.em < 35 || chance(.4)) return r25Sortie('famille'); return ['Tu l\'écoutes. Ses mots restent dans ta tête plusieurs jours. Quelque chose commence à se fissurer.', 'n']; }],
    ['Refuser : personne ne comprend', s => { r25S().em = clamp(r25S().em + 8); s.p.rels.filter(r => r.alive && ['parent', 'sib'].includes(r.type)).forEach(r => r.rel = clamp(r.rel - 15)); return ['Tu repousses tout le monde. Le guide te félicite pour ta « force ». Tu pleures dans ta voiture, sans savoir pourquoi.', 'b']; }]] });
function r25Sortie(k) {
  const p = S.p, se = r25S(); se.on = 0; se.out = yearNow();
  fx({ happy: -10 }); faith().f = clamp(faith().f - 10);
  p.rels.filter(r => r.alive && ['parent', 'sib'].includes(r.type)).forEach(r => r.rel = clamp(r.rel + 10));
  return [k === 'famille' ? `Tu quittes ${se.n}. Ta famille t'accueille sans un reproche. Les premiers mois sont durs : tu as honte, tu as perdu ${fmt(se.dons)}, et ils t'appellent jour et nuit. Une association d'aide aux victimes t'aide à te reconstruire, et à porter plainte.` : `Tu quittes ${se.n}, un matin, avec un sac et ta tête. Les premiers mois sont durs : tu as honte, tu as perdu ${fmt(se.dons)}, et ils t'appellent jour et nuit. Une association d'aide aux victimes t'aide à te reconstruire, et à porter plainte.`, 'big'];
}

/* ================= FONDER TA PROPRE RELIGION ================= */
ACTIVITIES.push({ id: 'r25_fonder', cat: 'foi', ic: 'spark', from: 1800, n: () => r25G() && r25G().on ? `Ton mouvement : ${r25G().n}` : 'Fonder ta propre religion', d: () => r25G() && r25G().on ? `${fmtN(r25G().disc)} disciples` : 'Une révélation, des disciples, et beaucoup de tentations', w: 'free', ok: p => p.age >= 25 && !p.prison && !(r25S() && r25S().on), why: p => p.age < 25 ? 'Dès 25 ans' : 'Impossible pour l\'instant', menu: () => {
  const p = S.p, g = r25G();
  if (!g || !g.on) return [{ n: 'Annoncer ta révélation', d: 'Choisir ton message', run: () => { queue('r25_revelation'); return ['', 'q']; } }];
  return [
    { n: 'Prêcher en public', d: 'Gagner des disciples', run: () => { if (lim('r25prech', 3)) return ['Ta voix est cassée.', 'x']; const n = Math.round(rnd(2, 20) * (1 + (hid('charm') - 50) / 60) * (g.sinc ? 1 : 1.4)); g.disc += n; return [pick([`Tu parles sur la place du marché. ${n} personnes t'écoutent jusqu'au bout et te suivent.`, `Ta conférence affiche complet. ${n} nouveaux disciples, et une vieille dame qui voulait juste s'asseoir.`]), 'g']; } },
    { n: 'Collecter les dons', d: g.sinc ? 'Pour les œuvres du mouvement' : 'Pour toi, surtout', danger: !g.sinc, run: () => { if (lim('r25don', 1)) return ['Une collecte par an.', 'x']; const d = rcost(g.disc * (g.sinc ? 20 : 120)); if (g.sinc) { g.oeuvres = (g.oeuvres || 0) + d; fx({ happy: 5 }); return [`Les dons (${fmt(d)}) financent une soupe populaire et une école. Tu ne gardes rien.`, 'g']; } fx({ money: d }); g.cash = (g.cash || 0) + d; g.risk = (g.risk || 0) + 2; return [`Tu collectes ${fmt(d)}. Officiellement pour « le temple ». Officieusement, ta nouvelle voiture est très belle.`, 'n']; } },
    { n: 'Dissoudre le mouvement', d: 'Rendre leur liberté à tes disciples', run: () => { g.on = 0; return ['Tu dissous ton mouvement. Certains disciples pleurent, d\'autres respirent. Tu reprends une vie normale.', 'n']; } }];
} });
ev({ id: 'r25_revelation', title: 'La révélation', keep: true, if: () => true,
  t: () => 'Une nuit, tu as une intuition qui te bouleverse. Tu es sûr·e d\'avoir quelque chose à transmettre au monde. Reste à choisir ce que tu en fais.',
  c: [['Un message de sagesse et de partage', s => r25Start(1)], ['Un mouvement où tu es le centre de tout', s => r25Start(0)]] });
function r25Start(sinc) {
  const p = S.p, n = sinc ? pick(['le Chemin de la Simplicité', 'la Maison du Partage', 'le Mouvement de la Paix intérieure']) : pick([`l'Église de ${p.first}`, `la Révélation de ${p.first}`, `les Enfants de ${p.first}`]);
  p.r25gourou = { n, on: 1, sinc, disc: rnd(3, 12), cash: 0, risk: 0, y0: yearNow() };
  return [sinc ? `Tu fondes ${n}. Pas de dogme compliqué, pas d'argent : des rencontres, du silence, de l'entraide. Quelques personnes te rejoignent.` : `Tu fondes ${n}. Tu te fais appeler « Maître ». Tes premiers disciples te donnent leur temps, puis leur argent.`, 'big'];
}
function r25GYear() {
  const p = S.p, g = r25G(); g.disc = Math.round(g.disc * (g.sinc ? 1.08 : 1.15));
  if (!g.sinc) { g.risk = (g.risk || 0) + 1 + g.disc / 200; if (chance(Math.min(.45, g.risk / 20))) queue('r25_enquete'); else if (chance(.3)) queue('r25_derive'); }
  else if (g.disc >= 200 && !g.reco && chance(.2)) { g.reco = 1; p.fame = clamp((p.fame || 0) + 6); say(`${cap1(g.n)} est reconnu comme une association spirituelle sérieuse. Des journalistes viennent voir vos actions, et repartent impressionnés.`, 'big', 'Religion'); }
}
ev({ id: 'r25_derive', title: 'La tentation', keep: true, if: () => !!r25G() && r25G().on,
  t: () => 'Tes disciples t\'obéissent en tout. L\'un d\'eux propose de te léguer sa maison. Un autre veut quitter sa famille pour vivre avec le mouvement. Tu sens que tu pourrais tout leur demander.',
  c: [['Refuser et leur rendre leur liberté', () => { const g = r25G(); g.sinc = 1; g.risk = Math.max(0, g.risk - 5); return ['Tu refuses la maison et tu renvoies le disciple chez sa famille. Pour la première fois, tu te sens vraiment à la hauteur de ton message.', 'g']; }],
    ['Accepter, c\'est leur choix', () => { const g = r25G(); fx({ money: rcost(150000) }); g.risk += 6; return ['Tu acceptes la maison. Le disciple coupe les ponts avec sa famille. Sa sœur commence à poser des questions, et à prendre des notes.', 'n']; }]] });
ev({ id: 'r25_enquete', title: 'L\'enquête', keep: true, if: () => !!r25G() && r25G().on,
  t: () => `${yearNow() >= 2002 ? 'La Miviludes, la mission de lutte contre les dérives sectaires,' : 'La police'} ouvre une enquête sur ton mouvement. Des anciens disciples témoignent : abus de faiblesse, argent extorqué, familles brisées. Les journalistes sont devant chez toi.`,
  c: [['Tout nier', s => { const g = r25G(); g.on = 0; s.p.fame = clamp((s.p.fame || 0) + 10); return arrest(rnd(3, 8), 'Condamné·e pour abus de faiblesse et escroquerie en bande organisée. Ton mouvement est dissous.', 'escroquerie'); }],
    ['Reconnaître et rembourser les victimes', s => { const g = r25G(); g.on = 0; fx({ money: -Math.round((g.cash || 0) * 1.2), happy: -10 }); if (chance(.5)) return arrest(rnd(1, 3), 'Condamné·e pour abus de faiblesse, avec une peine réduite pour avoir reconnu les faits.', 'escroquerie'); return ['Tu reconnais tout, tu rembourses. Le tribunal te condamne avec sursis. Tes anciens disciples reconstruisent leur vie, lentement.', 'b']; }]] });

/* ================= SAINTETÉ ET HÉRITAGE ================= */
ev({ id: 'r25_saint', title: 'Une vie au service des autres', keep: true, if: s => believer(),
  t: () => 'Dans ta ville, on dit de toi que tu es quelqu\'un de « saint ». Des gens viennent te demander conseil, parfois de loin. Un journaliste veut écrire ton portrait.',
  c: [['Rester humble et continuer', s => { s.p.flags.r25saint = 1; fx({ happy: 10 }); return ['Tu refuses le portrait et tu continues ton chemin. Ta réputation grandit d\'elle-même, sans que tu la cherches.', 'big']; }],
    ['Accepter le portrait, pour inspirer d\'autres gens', s => { s.p.flags.r25saint = 1; s.p.fame = clamp((s.p.fame || 0) + 8); return ['Le portrait paraît. Des centaines de personnes t\'écrivent. Certaines te disent que ton exemple a changé leur vie.', 'big']; }]] });
die = (orig => function (cause) {
  const p = S.p, saint = !S.dead && p.flags && p.flags.r25saint && believer();
  orig(cause);
  if (saint) { const r = faith().r; say(r === 'catholique' ? 'Après ta mort, ton diocèse ouvre un procès en béatification. Des fidèles prient sur ta tombe, et on parle déjà de miracles.' : r === 'musulman' ? 'Après ta mort, ta tombe devient un lieu de recueillement. On y vient de loin pour prier.' : r === 'bouddhiste' ? 'Après ta mort, tes disciples conservent tes enseignements. Un petit stupa est élevé en ta mémoire.' : 'Après ta mort, ta communauté donne ton nom à une école et à une salle de prière. On parle encore de toi des générations plus tard.', 'big', 'Religion'); }
})(die);
ribbon = (orig => function () { const p = S.p; if (p.flags && p.flags.r25saint) return faith().r === 'catholique' ? G('Vénérable', 'Vénérable') : G('Saint homme', 'Sainte femme'); if (p.r25gourou && !p.r25gourou.sinc && p.r25gourou.disc > 50) return 'Gourou'; return orig(); })(ribbon);

/* ================= L'HISTOIRE DES RELIGIONS DANS LE MONDE ================= */
REL_HIST.push(
  { id: 'r25_clovis', y: [496, 508], c: ['FR', 'BE'], a: [14, 70], p: .4 },
  { id: 'r25_andalus', y: [711, 720], c: ['ES', 'PT'], a: [14, 70], p: .5 },
  { id: 'r25_reconq', y: [1085, 1248], c: ['ES', 'PT'], r: ['musulman', 'juif'], a: [14, 75], p: .1 },
  { id: 'r25_califes', y: [632, 661], c: ['SA', 'IQ', 'SY', 'EG', 'JO', 'PS', 'IL'], a: [14, 75], p: .3 },
  { id: 'r25_henri8', y: [1534, 1540], c: ['GB'], r: ['catholique'], a: [14, 80], p: .5 },
  { id: 'r25_lourdes', y: [1858, 1862], c: ['FR'], r: ['catholique'], a: [8, 90], p: .25 },
  { id: 'r25_jp2', y: [1979, 1979], c: ['PL'], r: ['catholique'], a: [8, 95], p: .8 },
  { id: 'r25_iran', y: [1978, 1980], c: ['IR'], a: [14, 90], p: .8 },
  { id: 'r25_ashoka', y: [-260, -232], c: ['IN', 'NP', 'BD'], a: [14, 75], p: .3 },
  { id: 'r25_partition', y: [1947, 1947], c: ['IN', 'PK', 'BD'], a: [5, 95], p: 1 },
  { id: 'r25_revcult', y: [1966, 1976], c: ['CN'], a: [12, 90], p: .3 },
  { id: 'r25_missions', y: [1520, 1600], c: ['MX', 'PE', 'BO', 'GT', 'EC', 'CO'], a: [10, 80], p: .3 },
  { id: 'r25_boiscaiman', y: [1791, 1791], c: ['HT'], a: [14, 80], p: .8 },
  { id: 'r25_mlk', y: [1963, 1965], c: ['US'], a: [14, 90], p: .3 },
  { id: 'r25_evangel', y: [1990, 2015], c: ['BR', 'NG', 'GH', 'KE', 'GT', 'CI'], r: ['catholique', 'protestant', 'ancestral'], a: [16, 90], p: .1 }
);
const r25H = (id, title, t, c) => ev({ id, title, keep: true, t, c });
r25H('r25_clovis', 'Le baptême de Clovis', () => 'Clovis, le roi des Francs, s\'est fait baptiser à Reims. Toute sa cour suit. Ton village va-t-il garder ses vieux dieux ?',
  [['Te faire baptiser toi aussi', s => { S.p.faith = { r: 'catholique', f: rnd(40, 70), prat: 0, conv: (faith().conv || 0) + 1 }; return ['Tu reçois le baptême dans une rivière glacée. Le prêtre parle latin. Tu ne comprends rien, mais tu fais comme le roi.', 'n']; }],
    ['Garder les dieux de tes ancêtres', () => { fx({ happy: 2 }); return ['Tu gardes tes dieux, discrètement. Ta grand-mère t\'approuve d\'un signe de tête.', 'n']; }]]);
r25H('r25_andalus', 'Les nouveaux maîtres', () => 'Des armées venues d\'Afrique du Nord ont traversé le détroit. En quelques années, presque toute la péninsule passe sous leur pouvoir. Chrétiens et juifs peuvent garder leur foi, en payant un impôt.',
  [['Garder ta foi et payer l\'impôt', () => { fx({ money: -rcost(200) }); return ['Tu paies la jizya et tu gardes ta religion. Dans ta ville, on entend désormais l\'appel à la prière et les cloches.', 'n']; }],
    ['Te convertir à l\'islam', () => { S.p.faith = { r: 'musulman', f: rnd(30, 60), prat: 0, conv: (faith().conv || 0) + 1 }; return ['Tu te convertis. Plus d\'impôt, et des portes qui s\'ouvrent. Ta famille est partagée.', 'n']; }]]);
r25H('r25_reconq', 'La Reconquista', () => 'Les royaumes chrétiens du Nord avancent. Ta ville vient d\'être prise. Les nouveaux maîtres promettent de respecter ta foi. Pour l\'instant.',
  [['Rester et vivre sous leur loi', () => { fx({ happy: -5 }); return ['Tu restes. On t\'appelle « mudéjar ». Tu continues ta vie, sous un autre drapeau.', 'n']; }],
    ['Partir vers le sud', () => { fx({ money: -Math.round(Math.max(0, S.p.money) * .4), happy: -8 }); return ['Tu pars vers Grenade avec ta famille, en laissant ta maison derrière toi.', 'b']; }]]);
r25H('r25_califes', 'Après le Prophète', () => 'Le Prophète est mort. La communauté se demande qui doit la guider. Les débats sont vifs, et ils marqueront l\'islam pour des siècles.',
  [['Suivre le calife choisi par les compagnons', () => { faith().f = clamp(faith().f + 5); return ['Tu suis le calife reconnu par la majorité. La communauté s\'étend à une vitesse incroyable.', 'n']; }],
    ['Soutenir Ali, le cousin du Prophète', () => { faith().f = clamp(faith().f + 5); return ['Tu soutiens Ali et sa famille. Ce choix, d\'autres le feront après toi pendant des siècles.', 'n']; }]]);
r25H('r25_henri8', 'Le roi contre le pape', () => 'Le roi Henri VIII rompt avec Rome pour pouvoir divorcer. Il se proclame chef de l\'Église d\'Angleterre. Les monastères sont fermés, leurs biens saisis.',
  [['Rester fidèle à Rome, en secret', () => { if (chance(.15)) return arrest(rnd(1, 4), 'Arrêté·e pour avoir refusé de reconnaître le roi comme chef de l\'Église.', 'trahison'); fx({ happy: -4 }); return ['Tu pratiques en cachette. Un prêtre passe parfois, la nuit, par la porte de derrière.', 'n']; }],
    ['Suivre l\'Église du roi', () => { S.p.faith = { r: 'protestant', f: rnd(30, 60), prat: 0, conv: (faith().conv || 0) + 1 }; return ['Tu suis le roi. Plus simple, plus sûr. Ta messe est maintenant en anglais.', 'n']; }]]);
r25H('r25_lourdes', 'Les apparitions', () => 'À Lourdes, une jeune fille, Bernadette, dit avoir vu la Vierge dans une grotte. Des foules s\'y pressent. On parle de guérisons.',
  [['Aller à la grotte', () => { faith().f = clamp(faith().f + 12); fx({ happy: 8 }); return ['Tu marches des jours pour voir la grotte. Il y a des milliers de personnes, des malades, des curieux. Tu en reviens bouleversé·e.', 'g']; }],
    ['Rester sceptique', () => ['Tu restes chez toi, sceptique. Quelques années plus tard, Lourdes devient l\'un des plus grands pèlerinages du monde.', 'n']]]);
r25H('r25_jp2', 'Le pape polonais', () => 'Jean-Paul II, le premier pape polonais, revient dans son pays communiste. Des millions de personnes viennent l\'écouter. Il dit : « N\'ayez pas peur. »',
  [['Aller l\'écouter', () => { faith().f = clamp(faith().f + 10); fx({ happy: 12 }); return ['Tu es dans la foule immense à Varsovie. Le régime tremble. Tu sens que quelque chose commence.', 'big']; }],
    ['Rester prudent·e', () => ['Tu restes chez toi, la police surveille. Tu suis la messe à la radio, le volume au minimum.', 'n']]]);
r25H('r25_iran', 'La révolution islamique', () => 'Le chah est tombé. L\'ayatollah Khomeini rentre d\'exil, acclamé par des millions de personnes. Une République islamique est proclamée. Les règles changent vite.',
  [['Soutenir la révolution', () => { fx({ happy: 4 }); return ['Tu descends dans la rue avec la foule. Tu crois à un monde plus juste. Les années suivantes seront plus dures que tu ne l\'imaginais.', 'n']; }],
    ['Quitter le pays', s => { const dest = pick(['FR', 'US', 'DE', 'GB'].filter(c => COUNTRIES[c])); fx({ money: -Math.round(Math.max(0, s.p.money) * .5), happy: -8 }); moveTo(dest, pick(COUNTRIES[dest].cities)); return ['Tu pars avec deux valises. Tu ne reverras peut-être jamais Téhéran.', 'b']; }]]);
r25H('r25_ashoka', 'Le roi Ashoka', () => 'L\'empereur Ashoka, horrifié par les massacres de sa propre guerre, se tourne vers le bouddhisme. Il fait graver des édits de paix et de tolérance dans tout l\'empire.',
  [['Suivre l\'enseignement du Bouddha', () => { S.p.faith = { r: 'bouddhiste', f: rnd(40, 70), prat: 0, conv: (faith().conv || 0) + 1 }; fx({ happy: 5 }); return ['Tu adoptes la voie du Bouddha. Les édits du roi parlent de respect, même pour les animaux.', 'g']; }],
    ['Garder tes dieux', () => ['Tu gardes tes dieux. Les édits demandent de respecter toutes les croyances : on te laisse tranquille.', 'n']]]);
r25H('r25_partition', 'La Partition', () => 'L\'Inde devient indépendante, mais elle est coupée en deux : l\'Inde et le Pakistan. Des millions de personnes doivent fuir d\'un côté ou de l\'autre de la nouvelle frontière, selon leur religion. Les violences sont terribles.',
  [['Partir de l\'autre côté de la frontière', s => { fx({ money: -Math.round(Math.max(0, s.p.money) * .7), happy: -15, health: -8 }); return ['Tu pars dans un train bondé, avec ta famille. Le voyage est terrible. Tu arrives vivant·e, sans rien, dans un pays tout neuf.', 'b']; }],
    ['Rester et cacher des voisins menacés', () => { fx({ happy: -6 }); if (chance(.15)) { die('pendant les violences de la Partition, en protégeant des voisins.'); return ['…', 'x']; } return ['Tu caches une famille voisine pendant des semaines. Ils survivent. Ils t\'écriront chaque année, toute ta vie.', 'big']; }]]);
r25H('r25_revcult', 'La Révolution culturelle', () => 'Les Gardes rouges détruisent les temples, brûlent les livres anciens et humilient les religieux en public. Pratiquer une religion devient dangereux.',
  [['Cacher une statue sacrée chez toi', () => { if (chance(.25)) { fx({ happy: -15, health: -10 }); return ['Ta statue est découverte. Tu es humilié·e en public et envoyé·e à la campagne pour être « rééduqué·e ».', 'b']; } return ['Tu caches la statue sous ton plancher pendant dix ans. Elle est toujours là, intacte.', 'g']; }],
    ['Faire profil bas', () => { faith().f = clamp(faith().f - 15); return ['Tu ne dis plus rien, tu ne pries plus en public. Tu attends que la tempête passe.', 'n']; }]]);
r25H('r25_missions', 'Les missionnaires', () => 'Des missionnaires espagnols construisent une église sur les ruines du temple de ton peuple. On t\'ordonne de recevoir le baptême.',
  [['Accepter le baptême', () => { S.p.faith = { r: 'catholique', f: rnd(20, 50), prat: 0, conv: (faith().conv || 0) + 1 }; return ['Tu reçois le baptême. Mais le soir, chez toi, tu continues de parler aux dieux de tes ancêtres, en mélangeant les deux.', 'n']; }],
    ['Fuir dans les montagnes', () => { fx({ happy: -6, health: -5 }); return ['Tu fuis dans les montagnes avec ta famille, pour garder ta liberté et tes dieux.', 'n']; }]]);
r25H('r25_boiscaiman', 'La cérémonie du Bois-Caïman', () => 'Une nuit d\'août, dans la forêt, une cérémonie vaudou réunit des centaines d\'esclaves. On y jure de se libérer. Quelques jours plus tard, la révolte éclate.',
  [['Rejoindre la révolte', () => { if (chance(.15)) { die('pendant l\'insurrection de Saint-Domingue, en combattant pour ta liberté.'); return ['…', 'x']; } fx({ happy: 15 }); return ['Tu rejoins les insurgés. Le combat sera long, mais il mènera à la première république noire du monde.', 'big']; }],
    ['Rester caché·e', () => { fx({ happy: -4 }); return ['Tu restes caché·e. Autour de toi, le monde change à toute vitesse.', 'n']; }]]);
r25H('r25_mlk', 'Le pasteur et le rêve', () => 'Le pasteur Martin Luther King mène la marche sur Washington pour les droits civiques. Dans les églises, on chante, on prie, et on s\'organise.',
  [['Marcher avec eux', () => { fx({ happy: 12 }); return ['Tu marches parmi 250 000 personnes. Tu entends « I have a dream » en direct. Tu ne l\'oublieras jamais.', 'big']; }],
    ['Soutenir de loin', () => ['Tu suis les événements à la radio. Tu donnes un peu d\'argent à l\'église qui organise les bus.', 'n']]]);
r25H('r25_evangel', 'Le grand réveil', () => 'Une immense église évangélique ouvre dans ton quartier, dans un ancien cinéma. Musique, guérisons annoncées, et un pasteur qui promet la prospérité à ceux qui donnent.',
  [['Y aller', () => { if (chance(.5)) { S.p.faith = { r: 'protestant', f: rnd(50, 80), prat: 0, conv: (faith().conv || 0) + 1 }; fx({ happy: 8, money: -rcost(300) }); return ['Tu rejoins l\'église. Tu y trouves une communauté chaleureuse. Tu donnes un peu trop, mais tu ne regrettes pas.', 'n']; } return ['Tu y vas une fois. Le pasteur parle plus d\'argent que de Dieu. Tu n\'y retournes pas.', 'n']; }],
    ['Rester dans ta tradition', () => ['Tu restes fidèle à ta tradition. Le cinéma, lui, ne désemplit pas.', 'n']]]);
