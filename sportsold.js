/* ===== GALÈRE v5.85 — judo, escrime, natation, ski, surf et e-sport approfondis : titres mondiaux plus durs,
   numéro 1 mondial daté, nouveaux grands rendez-vous, records et exploits, moments propres à chaque sport. ===== */
const R16_IDS = ['judo', 'escrime', 'natation', 'ski', 'surf'];
/* Titres mondiaux plus durs, comme pour les autres sports */
Object.entries({ judo: 80, escrime: 80, natation: 80, ski: 82, surf: 80 }).forEach(([id, n]) => { if (SP[id] && SP[id].big) SP[id].big.need = n; });
/* Ajouter des événements à la liste de chaque sport */
const r16Add = (id, L) => { SP[id].evs = (SP[id].evs || []).concat(L); };
r16Add('judo', [['r16_judo_paris', .3], ['r16_judo_serie', .12], ['r16_judo_shido', .2]]);
r16Add('escrime', [['r16_esc_video', .2], ['r16_esc_equipe', .25]]);
r16Add('natation', [['r16_nat_record', .2], ['r16_nat_combi', .15], ['r16_nat_relais', .25]]);
r16Add('ski', [['r16_ski_kitz', .3], ['r16_ski_fart', .2]]);
r16Add('surf', [['r16_surf_teahupoo', .25], ['r16_surf_requin', .1], ['r16_surf_local', .2]]);
/* La liste n'en déclenche qu'un par saison : on la mélange pour varier */
folkSeason = (orig => function (sp) { const D = SP[sp.id]; if (D && D.evs && R16_IDS.includes(sp.id)) D.evs.sort(() => R() - .5); orig(sp); })(folkSeason);

/* Numéro 1 mondial : au sommet du classement, avec sa période */
folkSeason = (orig => function (sp) {
  orig(sp); if (S.p.sport !== sp || !R16_IDS.includes(sp.id)) return;
  const rp = sp.rp || 0, R = sp.reigns && sp.reigns.n1, pro = sp.stage === 'pro';
  if (pro && rp >= 88 && !R) { rgStart(sp, 'n1', G('Numéro 1 mondial', 'Numéro 1 mondiale')); say(G('Tu deviens numéro 1 mondial. Ton nom en haut du classement, ta photo sur le site de la fédération.', 'Tu deviens numéro 1 mondiale. Ton nom en haut du classement, ta photo sur le site de la fédération.'), 'big', SP[sp.id].n); }
  else if (R && (rp < 82 || !pro)) { rgEnd(sp, 'n1'); say(G('Tu perds ta place de numéro 1 mondial. Quelqu\'un de plus jeune et de plus affamé est passé devant.', 'Tu perds ta place de numéro 1 mondiale. Quelqu\'un de plus jeune et de plus affamée est passé devant.'), 'b', SP[sp.id].n); }
})(folkSeason);
const r16Hi = (s, id, rp) => spIs(s, id) && (s.p.sport.rp || 0) >= rp;
const r16Win = (s, gain) => { s.p.sport.rp = clamp((s.p.sport.rp || 0) + gain); };

/* ---------- Judo ---------- */
ev({ id: 'r16_judo_paris', title: 'Le Tournoi de Paris', keep: true, if: s => r16Hi(s, 'judo', 55) && yearNow() >= 1971,
  t: () => 'Le Tournoi de Paris, le plus prestigieux du circuit après les JO et les Mondiaux. 15 000 personnes dans la salle, et elles crient pour les Français.',
  c: [['Tout donner devant ton public', s => { if (winVs(76)) { spPal(G('Vainqueur du Tournoi de Paris', 'Vainqueure du Tournoi de Paris')); r16Win(s, 5); s.p.fame = clamp(s.p.fame + 8); fx({ happy: 15 }); return ['Ippon en finale ! La salle se lève, ton sensei pleure dans les tribunes.', 'big']; } return ['Tu perds en demi-finale sur un contre. Le public t\'applaudit quand même.', 'n']; }],
    ['Le faire en préparation, sans forcer', s => { s.p.sport.form = clamp(s.p.sport.form + 3); return ['Tu combats sans te mettre la pression. Cinquième place, et aucune blessure.', 'n']; }]] });
ev({ id: 'r16_judo_serie', title: 'L\'invincible', keep: true, if: s => r16Hi(s, 'judo', 82) && !s.p.sport.pal.some(x => x.startsWith('Série de')),
  t: () => 'Ça fait des années que tu n\'as pas perdu un combat. Les journalistes comptent : tu approches des cent victoires de suite. Chaque adversaire veut être celui qui te battra.',
  c: [['Continuer la série', s => { if (winVs(82)) { spPal('Série de cent victoires d\'affilée'); s.p.fame = clamp(s.p.fame + 12); s.p.flags.legend = 1; fx({ happy: 15 }); return ['Cent victoires d\'affilée. Plus personne n\'ose dire qu\'il te battra.', 'big']; } fx({ happy: -8 }); return ['Ta série s\'arrête sur une pénalité dans les dernières secondes. Toute la salle se tait.', 'b']; }],
    ['Prendre une saison de repos', s => { fx({ health: 6 }); return ['Tu te reposes. La série reste en suspens, ton corps te remercie.', 'n']; }]] });
ev({ id: 'r16_judo_shido', title: 'Les pénalités', keep: true, if: s => r16Hi(s, 'judo', 30),
  t: () => 'Finale. Il reste trente secondes, vous êtes à égalité. Ton adversaire a déjà deux pénalités (shidos). Une de plus et il perd.',
  c: [['Attaquer pour marquer', s => { if (winVs(66)) { r16Win(s, 3); return ['Tu places un mouvement dans la dernière seconde. Waza-ari, victoire.', 'g']; } return ['Il te contre au moment où tu attaques. Ippon pour lui.', 'b']; }],
    ['Le pousser à la faute', s => { if (chance(.6)) { r16Win(s, 2); return ['Tu bouges, tu attaques en faux, il recule. Troisième shido, il est éliminé. Pas glorieux, mais victoire.', 'n']; } return ['L\'arbitre te pénalise toi pour passivité. Golden score, et tu perds.', 'b']; }]] });

/* ---------- Escrime ---------- */
ev({ id: 'r16_esc_video', title: 'L\'arbitrage vidéo', keep: true, if: s => r16Hi(s, 'escrime', 40) && yearNow() >= 2012,
  t: () => 'Touche décisive en finale. L\'arbitre la donne à ton adversaire. Toi, tu es sûr·e que ta lame est arrivée avant. Il te reste un appel vidéo.',
  c: [['Demander la vidéo', s => { if (chance(.5)) { r16Win(s, 3); return ['La vidéo te donne raison. L\'arbitre change sa décision, tu gagnes la finale.', 'g']; } return ['La vidéo confirme : sa lame était avant. Tu as perdu ton appel et le match.', 'b']; }],
    ['Laisser passer et rester concentré·e', s => { if (winVs(64)) return ['Tu ne contestes pas. Tu restes calme et tu remportes les deux touches suivantes.', 'g']; return ['Tu restes calme, mais lui aussi. Défaite d\'une touche.', 'n']; }]] });
ev({ id: 'r16_esc_equipe', title: 'Le relais par équipes', keep: true, if: s => r16Hi(s, 'escrime', 55) && yearNow() >= 1930,
  t: () => 'Finale par équipes. Tes coéquipiers t\'ont laissé avec cinq touches de retard. Tu tires le dernier relais.',
  c: [['Attaquer à chaque touche', s => { if (winVs(76)) { spPal(G('Champion du monde par équipes', 'Championne du monde par équipes')); r16Win(s, 4); fx({ happy: 18 }); return ['Tu remontes les cinq touches. La dernière se joue au centimètre. Victoire, toute l\'équipe te soulève.', 'big']; } return ['Tu remontes trois touches, pas cinq. Médaille d\'argent par équipes.', 'n']; }],
    ['Jouer la défense et la contre-attaque', s => { if (winVs(72)) { spPal(G('Champion du monde par équipes', 'Championne du monde par équipes')); fx({ happy: 15 }); return ['Ta défense le rend fou. Il attaque, tu contres, encore et encore. Victoire !', 'big']; } return ['Il ne tombe pas dans le piège. Défaite.', 'n']; }]] });

/* ---------- Natation ---------- */
const R16_NAT = ['100 m nage libre', '200 m papillon', '100 m brasse', '400 m quatre nages', '200 m dos'];
ev({ id: 'r16_nat_record', title: 'Le record du monde', keep: true, if: s => r16Hi(s, 'natation', 75),
  init: () => ({ d: pick(R16_NAT) }),
  t: (s, c) => `Finale du ${c.d}. Au dernier virage, le panneau affiche que tu es sous le record du monde. Il te reste vingt-cinq mètres.`,
  c: [['Tout donner, sans respirer', (s, c) => { if (winVs(80, 5)) { spPal(`Record du monde du ${c.d}`); s.p.fame = clamp(s.p.fame + 12); s.p.flags.legend = 1; fx({ happy: 22, money: Math.round(50000 * sportPay()) }); return ['Tu touches le mur. RECORD DU MONDE ! Une ligne rouge s\'allume sur l\'écran géant avec ton nom.', 'big']; } return ['Tu craques dans les dix derniers mètres. Victoire, mais le record tient, de quatre centièmes.', 'n']; }],
    ['Gérer pour assurer la victoire', () => ['Tu gères. Victoire, sans record. Le public espérait plus.', 'n']]] });
ev({ id: 'r16_nat_combi', title: 'La combinaison miracle', keep: true, if: s => spIs(s, 'natation') && yearNow() >= 2008 && yearNow() <= 2009,
  t: () => 'Une marque sort une combinaison en polyuréthane qui fait flotter comme un bouchon. Tout le monde bat des records avec. Ton équipementier, lui, n\'en a pas.',
  c: [['Changer d\'équipementier pour la combinaison', s => { r16Win(s, 6); return ['Tu enfiles la combinaison miracle. Tu nages deux secondes plus vite. En 2010, elle sera interdite.', 'g']; }],
    ['Rester fidèle à ton sponsor', s => { r16Win(s, -3); fx({ happy: 2 }); return ['Tu restes fidèle. Tu te fais battre par des nageurs plus lents que toi.', 'n']; }]] });
ev({ id: 'r16_nat_relais', title: 'Le relais', keep: true, if: s => r16Hi(s, 'natation', 50),
  t: () => 'Finale du relais 4 × 100 m. Tu nages le dernier relais. Quand tu plonges, tu as une demi-longueur de retard sur l\'Américain.',
  c: [['Partir vite et tenir', s => { if (winVs(74)) { spPal('Relais 4 × 100 m'); fx({ happy: 20 }); return ['Tu le rattrapes aux 75 mètres et tu le passes à la touche. Tes coéquipiers hurlent sur le plot.', 'big']; } return ['Tu pars trop vite, tu exploses aux 75 mètres. Deuxième place.', 'n']; }],
    ['Partir en dedans et finir fort', s => { if (winVs(70)) { spPal('Relais 4 × 100 m'); fx({ happy: 18 }); return ['Tu restes dans son sillage puis tu accélères. Victoire d\'un centième.', 'big']; } return ['Ton retour est trop tardif. Médaille de bronze.', 'n']; }]] });

/* ---------- Ski ---------- */
ev({ id: 'r16_ski_kitz', title: 'La Streif', keep: true, if: s => r16Hi(s, 'ski', 50) && yearNow() >= 1931,
  t: () => 'Descente de Kitzbühel, la Streif : la piste la plus dangereuse du monde. Au départ, tu vois le « Mausefalle », un saut de 80 mètres où des champions se sont blessés.',
  c: [['Attaquer tout schuss', s => { if (winVs(78)) { spPal(G('Vainqueur de Kitzbühel', 'Vainqueure de Kitzbühel')); r16Win(s, 5); s.p.fame = clamp(s.p.fame + 10); fx({ happy: 18, money: Math.round(100000 * sportPay()) }); return ['Tu passes tout à fond. Victoire sur la Streif ! On te donne une télécabine à ton nom.', 'big']; } if (chance(.3)) { s.p.sport.inj = Math.max(s.p.sport.inj, 2); fx({ health: -20 }); return ['Chute au Mausefalle. Hélicoptère, genou en miettes.', 'b']; } return ['Tu finis au milieu du classement. Tu es vivant·e.', 'n']; }],
    ['Skier en sécurité', () => ['Tu skies prudemment. Quinzième, mais entier.', 'n']]] });
ev({ id: 'r16_ski_fart', title: 'Le fartage', keep: true, if: s => r16Hi(s, 'ski', 30),
  t: () => 'Il neige depuis l\'aube. Ton technicien hésite sur le fart : celui pour la neige froide, ou celui pour la neige humide ?',
  c: [['Fart neige froide', s => { if (chance(.5)) { r16Win(s, 3); return ['Le soleil ne sort pas. Tes skis volent. Podium.', 'g']; } return ['Le soleil sort à 11 heures. Tes skis collent comme du chewing-gum.', 'b']; }],
    ['Fart neige humide', s => { if (chance(.5)) { r16Win(s, 3); return ['La neige se réchauffe, ton fart était parfait. Podium.', 'g']; } return ['Il fait de plus en plus froid. Tu glisses moins que tout le monde.', 'b']; }]] });

/* ---------- Surf ---------- */
ev({ id: 'r16_surf_teahupoo', title: 'Teahupo\'o', keep: true, if: s => r16Hi(s, 'surf', 55) && yearNow() >= 1999,
  t: () => 'Teahupo\'o, à Tahiti : une vague qui casse sur un récif à cinquante centimètres sous l\'eau. Le tube est parfait, la chute est terrible.',
  c: [['Prendre la plus grosse', s => { if (winVs(76)) { spPal(G('Vainqueur à Teahupo\'o', 'Vainqueure à Teahupo\'o')); r16Win(s, 5); s.p.fame = clamp(s.p.fame + 8); fx({ happy: 18 }); return ['Tu entres dans le tube et tu ressors dans le souffle. Le jury donne 10. Victoire.', 'big']; } if (chance(.3)) { fx({ health: -15 }); s.p.sport.inj = Math.max(s.p.sport.inj, 1); return ['La vague te projette sur le récif. Ton dos ressemble à une carte de géographie.', 'b']; } return ['Tu restes trop haut, la vague te ferme dessus. Éliminé·e.', 'n']; }],
    ['Choisir des vagues plus sûres', () => ['Tu prends des vagues moyennes. Quart de finale, et la peau intacte.', 'n']]] });
ev({ id: 'r16_surf_requin', title: 'Un aileron', keep: true, if: s => spIs(s, 'surf'),
  t: () => 'Pendant ta série, quelqu\'un crie sur la plage. Un aileron passe à vingt mètres de toi.',
  c: [['Rentrer vite, à plat ventre', () => { fx({ happy: -4 }); return ['Tu rames comme jamais. Sur la plage, tu trembles pendant une heure. Série annulée.', 'n']; }],
    ['Rester immobile', s => { if (chance(.85)) { s.p.fame = clamp(s.p.fame + 4); return ['L\'aileron passe et s\'en va. Tu reprends ta série. Les images font le tour du monde.', 'g']; } fx({ health: -25 }); return ['Le requin heurte ta planche. Tu t\'en sors avec une morsure à la jambe et une histoire pour la vie.', 'b']; }]] });
ev({ id: 'r16_surf_local', title: 'Le localisme', keep: true, if: s => spIs(s, 'surf') && (s.p.sport.rp || 0) < 60,
  t: () => 'Sur un spot réputé, les surfeurs du coin te font comprendre que les étrangers ne prennent pas leurs vagues.',
  c: [['Prendre ta vague quand même', s => { if (chance(.5)) { s.p.sport.form = clamp(s.p.sport.form + 4); return ['Tu prends une belle vague. Un local te fait un signe de tête : tu es accepté·e, à moitié.', 'g']; } fx({ health: -5 }); return ['Ils te coupent la route sur chaque vague, et ta voiture a un pneu crevé en sortant.', 'b']; }],
    ['Respecter les règles', s => { s.p.sport.form = clamp(s.p.sport.form + 2); return ['Tu attends ton tour. Le lendemain, un local te laisse une vague. Le respect, ça paie.', 'n']; }]] });

/* ---------- E-sport ---------- */
const r16esHook = SP.esport.teamHook;
SP.esport.teamHook = (sp, t, perf, r) => {
  r16esHook(sp, t, perf, r); const y = yearNow();
  if (t.lvl >= 2 && y >= 2013 && chance(.3) && !S.queue.some(q => q.id === 'r16_es_major')) queue('r16_es_major');
  if (t.lvl >= 1 && y >= 2015 && chance(.12)) queue('r16_es_transfer');
  if (chance(.15)) queue('r16_es_tilt');
};
ev({ id: 'r16_es_major', title: 'Le Major', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'esport' && s.p.sport.stage === 'pro',
  t: () => `${yearNow() >= 2010 ? 'Le MSI, le tournoi international du printemps' : 'Un Major international'} : finale devant 20 000 personnes dans une arène, et des millions en ligne. Cinquième manche décisive.`,
  c: [['Jouer agressif et forcer le combat', s => { if (winVs(78)) { spPal(G('Vainqueur d\'un tournoi international', 'Vainqueure d\'un tournoi international')); r16Win(s, 4); s.p.fame = clamp(s.p.fame + 10); fx({ happy: 18, money: Math.round(rnd(50000, 300000) * sportPay()) }); return ['Tu lances le combat décisif et tu fais un « penta-kill ». Le commentateur hurle, l\'arène explose.', 'big']; } return ['Tu engages trop tôt. L\'adversaire te punit. Défaite 3-2.', 'n']; }],
    ['Jouer patient et attendre l\'erreur', s => { if (winVs(74)) { spPal(G('Vainqueur d\'un tournoi international', 'Vainqueure d\'un tournoi international')); fx({ happy: 15 }); return ['Ils font l\'erreur à la 38e minute. Victoire !', 'big']; } return ['Ils ne font aucune erreur. Défaite.', 'n']; }]] });
ev({ id: 'r16_es_transfer', title: 'Un rachat de contrat', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'esport' && s.p.sport.stage === 'pro',
  init: () => ({ team: pick(['T1', 'G2 Esports', 'Fnatic', 'Karmine Corp', 'Team Vitality', 'Gen.G']), sal: Math.round(rnd(200000, 1500000) * sportPay() / 1000) * 1000 }),
  t: (s, c) => `${c.team} veut racheter ton contrat. Salaire proposé : ${fmt(c.sal)} par an. Ton équipe actuelle ne veut pas te lâcher.`,
  c: [['Forcer le départ', (s, c) => { if (s.p.sport.con && s.p.sport.con.club === c.team) return ['Tu y es déjà.', 'n']; s.p.fame = clamp(s.p.fame - 2); return signOffer({ club: c.team, lvl: Math.max(2, (s.p.sport.con && s.p.sport.con.lvl) || 2), comp: 'LEC', sal: c.sal, y: 2, fee: 0 }); }],
    ['Rester fidèle', s => { s.p.fame = clamp(s.p.fame + 4); fx({ happy: 3 }); return ['Tu restes. Les fans de ton équipe font une banderole avec ton visage.', 'g']; }]] });
ev({ id: 'r16_es_tilt', title: 'Le tilt', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'esport' && s.p.sport.stage !== 'ret',
  t: () => 'Trois défaites d\'affilée en classé, et ton coéquipier te traite de nul dans le micro. Tu sens la colère monter : tu « tiltes ».',
  c: [['Faire une pause et marcher dehors', s => { fx({ happy: 4, health: 2 }); s.p.sport.form = clamp(s.p.sport.form + 3); return ['Tu sors faire un tour. Le soleil existe. Tu reviens plus calme et tu gagnes la suivante.', 'g']; }],
    ['Continuer à jouer jusqu\'à 4 heures', s => { fx({ health: -4, happy: -4 }); s.p.sport.form = clamp(s.p.sport.form - 4); return ['Tu perds huit parties de plus. Tu te couches à 5 heures, en colère contre le monde entier.', 'b']; }]] });
