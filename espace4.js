/* ===== GALÈRE v6.11 — les sports galactiques.
   Dans le Space opera, les sports terriens laissent la place à un système à part : gravball, course de vaisseaux,
   boxe en apesanteur, surf des anneaux, et les vieux sports des ancêtres en version galactique (football, tennis).
   Ligue de ta planète, Coupe des Cinq Mondes, Jeux Galactiques tous les quatre ans. Transferts entre planètes,
   sponsors, célébrité, blessures, neuro-stimulants, matchs truqués, et la reconversion en coach. ===== */
const R41_SP = {
  gravball: { n: 'Gravball', team: 1, d: 'Le sport roi de la galaxie : deux équipes, un ballon, et une sphère géante sans gravité.', fame: 'ta carrière de gravball' },
  course: { n: 'Course de vaisseaux', d: 'Un rallye à travers les champs d\'astéroïdes, à des vitesses qui décoiffent les casques.', fame: 'tes courses de vaisseaux' },
  boxe: { n: 'Boxe en apesanteur', d: 'Deux boxeurs dans une cage sans gravité. On frappe, on tourne, on vomit parfois.', fame: 'tes combats de boxe en apesanteur' },
  surf: { n: 'Surf des anneaux', d: 'De la glisse sur les anneaux de glace d\'une planète géante. Beau, rapide, et très froid.', fame: 'tes exploits en surf des anneaux' },
  foot: { n: 'Football galactique', team: 1, d: 'Le vieux sport des ancêtres, joué sur des terrains en gravité artificielle.', fame: 'ta carrière de football galactique' },
  tennis: { n: 'Tennis galactique', d: 'Le tennis des ancêtres, avec des balles qui rebondissent en trois dimensions.', fame: 'ta carrière de tennis galactique' }
};
const R41_CLUBS = {
  lyon: ['Néons de Lyrae', 'Spires FC', 'Lyrae Electric'], kessar: ['Scorpions de Kessar', 'Dune-Rouge United', 'Ferrailleurs FC'],
  thalassa: ['Requins de Thalassa', 'Corail Athletic', 'Vagues de Perle-Haute'], brume: ['Mineurs de Brume-Noire', 'Galerie 7 Sporting', 'Foreuses du Dôme'],
  aurelia: ['Impériaux d\'Aurélia', 'Soleils Dorés', 'Garde Royale AC']
};
const R41_GIFT = { foot: 'foot', tennis: 'tennis', boxe: 'boxe', mma: 'boxe', judo: 'boxe', lutte: 'boxe', karate: 'boxe', motor: 'course', velo: 'course', surf: 'surf', ski: 'surf', snow: 'surf', skate: 'surf', basket: 'gravball', hand: 'gravball', volley: 'gravball', rugby: 'gravball', hockey: 'gravball', nfl: 'gravball', athle: 'surf' };
const R41_LVL = ['Amateur', 'Ligue planétaire', 'Pro', 'Star', 'Légende'];
const r41G = () => S.p && S.p.gsp;
const r41On = () => r39Sp() && S.p && S.p.sp;

/* ---------- Les sports terriens n'existent pas dans la galaxie ---------- */
['club', 'tryout', 'invent_sport', 'changepos'].forEach(k => R39_HIDE.add(k));
sportYear = (orig => function () { if (r39Sp()) { if (S.p.sport) S.p.sport = null; return; } return orig.apply(this, arguments); })(sportYear);
EV.sp_spotted.if = (o => s => !r39Sp() && o(s))(EV.sp_spotted.if);

/* ---------- Commencer ---------- */
ev({ id: 'r41_choix', title: 'Les sports galactiques', keep: true, if: r41On,
  t: () => 'Le prof de sport de ton école te fait essayer tous les sports de la galaxie. À toi de choisir celui qui te fait vibrer.',
  c: Object.keys(R41_SP).map(k => [R41_SP[k].n, () => r41Start(k)]) });
function r41Start(k) {
  const p = S.p, gift = R41_GIFT[p.gift] === k;
  p.gsp = { id: k, lvl: 0, club: '', skill: clamp(p.ath * .3 + rnd(10, 25) + (gift ? 15 : 0)), form: 60, inj: 0, ban: 0, pal: [], spons: 0, dope: 0, yrs: 0, ret: 0, coach: 0 };
  if (gift) say('Ton coach comprend vite : tu as un don. Les autres enfants aussi, et ils te jalousent un peu.', 'g', 'Sport');
  return [r41StartTxt(k), 'g'];
}
function r41StartTxt(k) {
  const T = { gravball: 'Tu commences le gravball. La première fois, tu flottes à l\'envers pendant tout le match. Tu adores.', course: 'Tu commences la course de vaisseaux, sur un vieux module d\'entraînement. Tu frôles ton premier astéroïde et tu hurles de joie.', boxe: 'Tu commences la boxe en apesanteur. Au premier coup, tu pars en tournoyant jusqu\'au plafond de la cage.', surf: 'Tu commences le surf des anneaux, avec une combinaison chauffante trois tailles trop grande.', foot: 'Tu commences le football galactique, le sport de tes lointains ancêtres. Le ballon rebondit drôlement en gravité artificielle.', tennis: 'Tu commences le tennis galactique. Ta première balle part en orbite. Littéralement.' }[k];
  return T;
}

/* ---------- Matchs, transferts, coups durs ---------- */
const R41_MATCH = {
  gravball: 'Match décisif contre l\'équipe rivale. Il reste trente secondes, le ballon flotte vers toi au milieu de la sphère.',
  foot: 'Dernière minute du match au sommet. Coup franc. Toute la tribune retient son souffle, sur trois planètes en direct.',
  course: 'Dernier tour du grand rallye. Ton rival est juste devant, et un champ d\'astéroïdes vous attend.',
  boxe: 'Dernier round. Ton adversaire tourne autour de toi en apesanteur, et vous êtes tous les deux à bout de forces.',
  surf: 'La grande vague de glace se forme sur l\'anneau extérieur. Elle ne passe qu\'une fois par an.',
  tennis: 'Balle de match. Ton adversaire sert une balle qui rebondit sur trois murs à la fois.'
};
ev({ id: 'r41_match', title: 'Le grand moment', keep: true, if: s => !!(r41On() && s.p.gsp),
  t: s => R41_MATCH[s.p.gsp.id],
  c: [['Tenter le geste fou', () => r41Res(.4, 1)], ['Jouer la sécurité', () => r41Res(.6, 0)]] });
function r41Res(b, fou) {
  const g = r41G(); if (chance(b + g.skill / 300 + (g.form - 60) / 300)) { g.skill = clamp(g.skill + 1); g.form = clamp(g.form + 6); S.p.fame = clamp((S.p.fame || 0) + (fou ? 5 : 2)); fx({ happy: 8 }); return [fou ? 'Le geste le plus fou de l\'année. Les holo-journaux le repassent en boucle pendant une semaine. Ton nom est sur toutes les lèvres.' : 'Pas de risque, mais pas d\'erreur non plus. Victoire. Ton coach t\'embrasse sur le front.', 'g']; }
  g.form = clamp(g.form - 6); fx({ happy: -6 }); if (fou && chance(.35)) { g.inj = rnd(1, 2); fx({ health: -12 }); return ['Le geste fou tourne au désastre. Tu finis à l\'infirmerie, et le match est perdu.', 'b']; }
  return ['Raté. Le public siffle. Tu ne dors pas de la nuit, en revoyant l\'action.', 'b'];
}
ev({ id: 'r41_transfert', title: 'Le mercato galactique', keep: true, if: s => !!(r41On() && s.p.gsp),
  init: () => { const s = S.p.sp; return { k: pick(Object.keys(R33_PL).filter(x => x !== s.pl)) }; },
  t: (s, c) => `Un club de ${R33_PL[c.k][0]} veut te recruter. Meilleur salaire, plus de lumière. Mais il faut déménager sur une autre planète.`,
  c: [['Accepter et déménager', (s, c) => { const g = r41G(); s.p.sp.pl = c.k; r39Fix(); if (R41_SP[g.id].team) g.club = pick(R41_CLUBS[c.k]); g.spons += 1; g.form = clamp(g.form + 4); fx({ happy: 6 }); return [`Tu fais tes valises pour ${R33_PL[c.k][0]}. Les supporters de ton ancien club brûlent ton maillot. Tes nouveaux supporters en achètent mille.`, 'big']; }],
    ['Rester fidèle à ton club', () => { const g = r41G(); S.p.fame = clamp((S.p.fame || 0) + 2); g.form = clamp(g.form + 3); return ['Tu restes. Les supporters chantent ton nom pendant tout le match suivant. Ça vaut tous les salaires de la galaxie. Presque.', 'g']; }]] });
ev({ id: 'r41_blessure', title: 'La blessure', keep: true, if: s => !!(r41On() && s.p.gsp),
  t: () => 'Choc violent à l\'entraînement. Le médecin de l\'équipe regarde ton scanner en grimaçant : « Six mois de repos. Ou alors, il y a la chirurgie bionique. »',
  c: [['Te reposer six mois', () => { const g = r41G(); g.inj = 1; g.form = clamp(g.form - 10); return ['Six mois de canapé et de rééducation. Tu reviens plus lent, mais entier.', 'n']; }],
    ['Jouer malgré la douleur', () => { const g = r41G(); if (chance(.5)) { g.form = clamp(g.form + 4); return [G('Tu serres les dents et tu joues. Ça tient. Les supporters te surnomment « le Blindé ».', 'Tu serres les dents et tu joues. Ça tient. Les supporters te surnomment « la Blindée ».'), 'g']; } g.inj = 2; g.skill = clamp(g.skill - 6); fx({ health: -15 }); return [G('Ta blessure s\'aggrave. Tu es arrêté pour toute la saison, et tu ne seras plus jamais tout à fait le même.', 'Ta blessure s\'aggrave. Tu es arrêtée pour toute la saison, et tu ne seras plus jamais tout à fait la même.'), 'b']; }],
    ['Tenter la chirurgie bionique', () => { const g = r41G(), c = Math.min(S.p.money, EM(30000)); fx({ money: -c }); if (chance(.6)) { g.skill = clamp(g.skill + 4); return ['On te pose une articulation bionique. Tu reviens plus fort qu\'avant. Certains crient à la triche. Tu t\'en fiches.', 'g']; } g.inj = 1; fx({ health: -8 }); return ['La pièce bionique est défectueuse. Elle grince à chaque mouvement, et il faut la changer. Encore six mois.', 'b']; }]] });
ev({ id: 'r41_paris', title: 'Une proposition louche', keep: true, if: s => !!(r41On() && s.p.gsp),
  t: () => 'Un parieur de Kessar t\'attend à la sortie du vestiaire. Il te propose une fortune pour perdre ton prochain match. « Personne ne saura. »',
  c: [['Accepter', () => { const g = r41G(), m = EM(rnd(40, 120) * 1000); if (chance(.7)) { fx({ money: m }); S.p.dirty = (S.p.dirty || 0) + Math.round(m / 2); g.form = clamp(g.form - 8); return [`Tu perds le match, de façon pas très naturelle. Tu touches ${fmt(m)}. Tu évites ton reflet dans le miroir.`, 'n']; } g.ban = 3; S.p.fame = clamp((S.p.fame || 0) - 15); fx({ happy: -15 }); return [G('Le parieur était surveillé par la police des jeux. Scandale de match truqué : tu es suspendu trois ans. Ta carrière est en lambeaux.', 'Le parieur était surveillé par la police des jeux. Scandale de match truqué : tu es suspendue trois ans. Ta carrière est en lambeaux.'), 'b']; }],
    ['Refuser', () => ['Tu refuses. Il hausse les épaules et s\'en va. Tu joues le match suivant comme jamais.', 'g']],
    ['Le dénoncer à la ligue', () => { S.p.fame = clamp((S.p.fame || 0) + 4); fx({ happy: 5 }); return ['Tu le dénonces. Le réseau de paris truqués tombe. Les holo-journaux parlent de toi comme d\'un exemple. Tu reçois aussi des menaces.', 'g']; }]] });
ev({ id: 'r41_controle', title: 'Contrôle antidopage', keep: true, if: s => !!(r41On() && s.p.gsp),
  t: () => 'Contrôle antidopage surprise après le match. Un droïde médical te tend un gobelet et attend, très poliment.',
  c: [['Faire le test', () => { const g = r41G(); if (g.dope && chance(.6)) { g.ban = 2; g.dope = 0; S.p.fame = clamp((S.p.fame || 0) - 10); fx({ happy: -12 }); return [G('Positif aux neuro-stimulants. Suspendu deux ans. Ton sponsor te lâche le soir même.', 'Positive aux neuro-stimulants. Suspendue deux ans. Ton sponsor te lâche le soir même.'), 'b']; } g.dope = 0; return ['Test négatif. Tu repars la tête haute.', 'g']; }],
    ['Fuir le contrôle', () => { const g = r41G(); g.ban = 1; g.dope = 0; S.p.fame = clamp((S.p.fame || 0) - 6); return [G('Fuir un contrôle, c\'est comme être positif. Suspendu un an. Et tout le monde se pose des questions.', 'Fuir un contrôle, c\'est comme être positive. Suspendue un an. Et tout le monde se pose des questions.'), 'b']; }]] });
ev({ id: 'r41_jeux', title: 'Les Jeux Galactiques', keep: true, if: s => !!(r41On() && s.p.gsp),
  t: () => 'Les Jeux Galactiques ont lieu cette année, comme tous les quatre ans. Les cinq mondes s\'affrontent. Tu représentes ta planète.',
  c: [['Tout donner', () => r41Jeux(.05)], ['Rester concentré sur ta technique', () => r41Jeux(0)]] });
function r41Jeux(b) {
  const g = r41G(), p = g.skill / 100 * .7 + (g.form - 50) / 300 + b + rnd(-10, 10) / 100;
  if (p >= .67) { g.pal.push(['or', yearNow()]); S.p.fame = clamp((S.p.fame || 0) + 12); fx({ happy: 20 }); return ['Médaille d\'or aux Jeux Galactiques ! Ta planète entière fait la fête. On donne ton nom à une rue, puis à un astéroïde.', 'big']; }
  if (p >= .57) { g.pal.push(['argent', yearNow()]); S.p.fame = clamp((S.p.fame || 0) + 6); fx({ happy: 10 }); return ['Médaille d\'argent aux Jeux Galactiques. Si près de l\'or. Tu souris sur le podium, et tu pleures dans le vestiaire.', 'g']; }
  if (p >= .47) { g.pal.push(['bronze', yearNow()]); S.p.fame = clamp((S.p.fame || 0) + 3); fx({ happy: 6 }); return ['Médaille de bronze aux Jeux Galactiques. Elle est petite, mais elle brille très fort.', 'g']; }
  fx({ happy: -6 }); return ['Pas de médaille cette fois. Tu rentres sur ta planète sans rien, mais avec l\'envie de revenir dans quatre ans.', 'n'];
}
ev({ id: 'r41_coach', title: 'Sur le banc', keep: true, if: s => !!(r41On() && s.p.gsp && s.p.gsp.coach),
  t: () => 'Ton équipe joue un match crucial. À la mi-temps, tes joueurs ont la tête basse. Tout le monde attend ton discours.',
  c: [['Hurler un discours enflammé', () => { if (chance(.5)) { S.p.gsp.cw = (S.p.gsp.cw || 0) + 1; fx({ happy: 8 }); return ['Ton discours fait trembler le vestiaire. Ton équipe revient et gagne. Les holo-journaux parlent de « la remontada du siècle ».', 'g']; } return ['Tu hurles tellement fort que tu perds ta voix. Ton équipe perd aussi.', 'b']; }],
    ['Changer de tactique', () => { if (chance(.55)) { S.p.gsp.cw = (S.p.gsp.cw || 0) + 1; fx({ happy: 6 }); return ['Ton changement tactique surprend tout le monde. Victoire. On parle de toi comme d\'un génie.', 'g']; } return ['Ta tactique surprend surtout tes propres joueurs. Défaite.', 'b']; }]] });

/* ---------- Le menu ---------- */
ACTIVITIES.push({ id: 'r41_sport', cat: 'sport', ic: 'trophy', n: () => { const g = r41G(); return g ? R41_SP[g.id].n : 'Sports galactiques'; }, d: () => { const g = r41G(); if (!g) return 'Gravball, course de vaisseaux, boxe en apesanteur…'; if (g.coach) return 'Coach'; if (g.ret) return G('Retraité des terrains', 'Retraitée des terrains'); return `${R41_LVL[g.lvl]} · Niveau ${g.skill}/100`; }, w: 'free', ok: p => r41On() && p.age >= 6, why: () => 'Univers space opera uniquement', menu: () => r41Menu() });
function r41Menu() {
  const p = S.p, g = p.gsp, L = [];
  if (!g) { L.push({ n: 'Commencer un sport', d: 'Six sports au choix', run: () => { queue('r41_choix'); return ['', 'q']; } }); return L; }
  if (g.ret) {
    if (!g.coach && p.age < 70) L.push({ n: 'Devenir coach', d: `${R41_SP[g.id].n}`, run: () => { g.coach = 1; fx({ happy: 8 }); return ['Tu deviens coach. Tu portes un costume, tu cries au bord du terrain, et tu comprends enfin ce que ton premier coach endurait.', 'big']; } });
    if (g.coach) L.push({ n: 'Diriger un match', d: 'Le discours, la tactique', run: () => { if (lim('r41coach', 1)) return ['La saison est finie. Même les coachs dorment.', 'x']; queue('r41_coach'); return ['', 'q']; } });
    return L;
  }
  if (g.ban > 0) { L.push({ n: 'Purger ta suspension', d: `Encore ${g.ban} an(s)`, run: () => ['Tu regardes les matchs depuis ton canapé. C\'est long. Très long.', 'x'] }); return L; }
  L.push({ n: 'T\'entraîner', d: `Niveau : ${g.skill}/100 · Forme : ${g.form}/100`, run: () => { if (lim('r41ent', 2)) return ['Ton corps dit stop. Écoute-le, pour une fois.', 'x']; if (g.inj) return [G('Tu es blessé. Le médecin t\'interdit l\'entraînement.', 'Tu es blessée. Le médecin t\'interdit l\'entraînement.'), 'x']; const up = p.age < 25 ? rnd(1, 3) : p.age < 31 ? rnd(0, 2) : rnd(0, 1); g.skill = clamp(g.skill + up); g.form = clamp(g.form + 3); if (chance(.06)) { g.inj = 1; fx({ health: -6 }); return ['Tu forces trop. Claquage. Le médecin te met au repos.', 'b']; } return [pick(['Séance intense. Tu sens tes progrès dans chaque mouvement.', 'Tu t\'entraînes jusqu\'à la nuit. Le gardien du centre doit éteindre les lumières pour te faire partir.']), 'g']; } });
  if (g.lvl === 0 && p.age >= 14) L.push({ n: 'Passer des essais en ligue', d: 'Ligue de ta planète', run: () => { if (lim('r41ess', 1)) return ['Les essais n\'ont lieu qu\'une fois par an.', 'x']; if (chance(Math.min(.9, (g.skill - 30) / 50))) { g.lvl = 1; if (R41_SP[g.id].team) g.club = pick(R41_CLUBS[p.sp.pl]); fx({ happy: 12 }); return [R41_SP[g.id].team ? G(`Tu es pris ! Tu signes ton premier contrat avec les ${g.club}. Ta mère pleure, ton père fait semblant de ne pas pleurer.`, `Tu es prise ! Tu signes ton premier contrat avec les ${g.club}. Ta mère pleure, ton père fait semblant de ne pas pleurer.`) : G('Tu es pris ! Tu entres dans la ligue de ta planète. Ta mère pleure, ton père fait semblant de ne pas pleurer.', 'Tu es prise ! Tu entres dans la ligue de ta planète. Ta mère pleure, ton père fait semblant de ne pas pleurer.'), 'big']; } fx({ happy: -6 }); return [G('Recalé. « Pas encore le niveau. » Tu repars avec ton sac et ta rage.', 'Recalée. « Pas encore le niveau. » Tu repars avec ton sac et ta rage.'), 'b']; } });
  if (g.lvl >= 1) {
    L.push({ n: 'Jouer un grand match', d: 'Le moment qui fait les légendes', run: () => { if (lim('r41match', 2)) return ['Ton calendrier est plein. Repos forcé.', 'x']; if (g.inj) return [G('Tu es blessé. Tu regardes depuis le banc.', 'Tu es blessée. Tu regardes depuis le banc.'), 'x']; queue('r41_match'); return ['', 'q']; } });
    L.push({ n: 'Demander un transfert', d: 'Partir jouer sur une autre planète', run: () => { if (lim('r41tr', 1)) return ['Le mercato est fermé jusqu\'à l\'an prochain.', 'x']; if (chance(.35 + g.skill / 250)) { queue('r41_transfert'); return ['', 'q']; } return ['Ton agent appelle tous les clubs de la galaxie. Personne ne répond. Pour l\'instant.', 'n']; } });
  }
  if (g.lvl >= 2) L.push({ n: 'Chercher un sponsor', d: 'Ton visage sur des holo-affiches', run: () => { if (lim('r41sp', 1)) return ['Ton agent négocie déjà les contrats de l\'année.', 'x']; const m = EM(rnd(20, 60) * 1000 * (1 + g.lvl)); fx({ money: m }); g.spons++; S.p.fame = clamp((S.p.fame || 0) + 2); return [pick([`Une marque de boisson énergisante te signe. Tu touches ${fmt(m)}. Tu dois sourire en buvant un truc vert fluo.`, `Une marque de combinaisons spatiales te signe. Tu touches ${fmt(m)}. Ta tête est sur toutes les stations.`]), 'g']; } });
  if (g.lvl >= 1) L.push({ n: 'Prendre des neuro-stimulants', d: 'Plus fort, plus vite… et interdit', danger: 1, run: () => { if (lim('r41dop', 1)) return ['Même ton dealer trouve que ça suffit.', 'x']; g.dope = 1; g.form = clamp(g.form + 15); fx({ health: -5 }); return ['Tu te sens invincible. Ton cœur bat un peu trop vite, et tu ne dors plus. Mais tu vas tout casser.', 'n']; } });
  if (g.lvl === 0) L.push({ n: 'Changer de sport', d: 'Essayer autre chose', run: () => { p.gsp = null; queue('r41_choix'); return ['', 'q']; } });
  if (p.age >= 26) L.push({ n: 'Prendre ta retraite sportive', d: 'Raccrocher les crampons', run: () => { g.ret = 1; fx({ happy: 4 }); return ['Tu fais tes adieux au public. Tout le monde se lève. Tu pleures. Tout le monde pleure. Même le droïde de la buvette.', 'big']; } });
  return L;
}

/* ---------- L'année ---------- */
const R41_LIGUE = { lyon: 'la ligue de Lyrae', kessar: 'la ligue de Kessar', thalassa: 'la ligue de Thalassa', brume: 'la ligue de Brume-Noire', aurelia: 'la ligue d\'Aurélia' };
function r41Year() {
  const p = S.p, g = p && p.gsp; if (!g || S.dead || !r41On() || p.prison) return;
  if (g.coach) { const sal = EM(45000 + (g.cw || 0) * 3000); fx({ money: sal }); p.earned = (p.earned || 0) + sal; if (chance(.25)) queue('r41_coach'); return; }
  if (g.ret) return;
  if (g.ban > 0) { g.ban--; return; }
  if (g.inj > 0) g.inj--;
  g.yrs++; if (p.age >= 31) g.skill = clamp(g.skill - rnd(1, 3)); g.form = clamp(g.form + rnd(-6, 6));
  if (p.age >= 38 && chance(.4)) { g.ret = 1; say('Ton corps ne suit plus. Tu prends ta retraite sportive, sous les applaudissements. Une page se tourne.', 'big', 'Sport'); return; }
  if (g.lvl >= 1) {
    const sal = EM([0, 18000, 60000, 180000, 450000][g.lvl]); fx({ money: sal }); p.earned = (p.earned || 0) + sal;
    const perf = g.skill * .6 + g.form * .25 + rnd(-15, 15) - (g.inj ? 20 : 0) + (g.dope ? 10 : 0);
    if (perf >= 64 && chance(.3)) { g.pal.push(['ligue', yearNow()]); p.fame = clamp((p.fame || 0) + 4); say(R41_SP[g.id].team ? `Champions de ${R41_LIGUE[p.sp.pl]} ! Les ${g.club} soulèvent le trophée, et tu es au centre de la photo.` : `Tu remportes ${R41_LIGUE[p.sp.pl]} ! Le trophée est presque aussi grand que toi.`, 'big', 'Sport'); }
    if (g.lvl >= 2 && perf >= 72 && chance(.25)) { g.pal.push(['coupe', yearNow()]); p.fame = clamp((p.fame || 0) + 8); say('Victoire en Coupe des Cinq Mondes ! Les cinq planètes regardaient. Ce soir, la tienne ne dort pas.', 'big', 'Sport'); }
    const titles = g.pal.length;
    if (g.lvl === 1 && g.skill >= 62 && chance(.5)) { g.lvl = 2; say('Tu passes pro. Contrat, agent, holo-interviews : ta vie change d\'un coup.', 'big', 'Sport'); }
    else if (g.lvl === 2 && g.skill >= 78 && titles >= 2 && chance(.4)) { g.lvl = 3; say('Tu deviens une star de la galaxie. Des enfants sur cinq planètes portent ton maillot.', 'big', 'Sport'); }
    else if (g.lvl === 3 && titles >= 5 && chance(.3)) { g.lvl = 4; say('Les holo-journaux t\'appellent désormais « la Légende ». On parlera encore de toi dans mille ans.', 'big', 'Sport'); }
  }
  if (g.lvl >= 2 && yearNow() % 4 === 0) { queue('r41_jeux'); return; }
  if (g.dope && chance(.5)) { queue('r41_controle'); return; }
  const L = [];
  if (g.lvl >= 1) L.push('r41_blessure', 'r41_paris', 'r41_match');
  if (g.lvl >= 1 && g.skill >= 55) L.push('r41_transfert');
  if (L.length && chance(.3)) queue(pick(L));
}
r33Year = (orig => () => { orig(); r41Year(); })(r33Year);

/* ---------- Statut, célébrité ---------- */
powerRole = (orig => () => {
  const p = S.p, g = p && p.gsp;
  if (g && r41On() && !p.job && p.age >= 14) {
    if (g.coach) return { gravball: 'Coach de gravball', course: G('Directeur d\'écurie de course', 'Directrice d\'écurie de course'), boxe: 'Coach de boxe en apesanteur', surf: 'Coach de surf des anneaux', foot: 'Coach de football galactique', tennis: 'Coach de tennis galactique' }[g.id];
    if (!g.ret && g.lvl >= 1) {
      if (g.id === 'gravball') return G(`Joueur de gravball · ${g.club}`, `Joueuse de gravball · ${g.club}`);
      if (g.id === 'foot') return G(`Footballeur galactique · ${g.club}`, `Footballeuse galactique · ${g.club}`);
      return { course: G('Pilote de course de vaisseaux', 'Pilote de course de vaisseaux'), boxe: G('Boxeur en apesanteur', 'Boxeuse en apesanteur'), surf: G('Surfeur des anneaux', 'Surfeuse des anneaux'), tennis: G('Joueur de tennis galactique', 'Joueuse de tennis galactique') }[g.id];
    }
  }
  return orig();
})(powerRole);
ribbon = (orig => function () { const g = S.p && S.p.gsp; if (g && g.lvl >= 4) return G('Légende du sport galactique', 'Légende du sport galactique'); if (g && g.pal.some(x => x[0] === 'or')) return G('Champion des Jeux Galactiques', 'Championne des Jeux Galactiques'); return orig.apply(this, arguments); })(ribbon);
fameSources = (orig => function () { const L = orig.apply(this, arguments), g = S.p && S.p.gsp; if (g && g.lvl >= 1) { L.push([R41_SP[g.id].fame, [0, 15, 35, 60, 85][g.lvl]]); L.sort((a, b) => b[1] - a[1]); } return L; })(fameSources);

/* ---------- Les activités des autres univers ne s'affichent plus en grisé ---------- */
const R41_UNIACT = { r29_pouvoirs: 'hero', r31_magie: 'magie', r40_banque: 'magie', r41_sport: 'space', r33_galaxie: 'space', r35_aventure: 'fantasy' };
activityList = (orig => function () { const L = orig.apply(this, arguments), u = (S && S.uni) || ''; return L.filter(a => !(R41_UNIACT[a.id] && u !== R41_UNIACT[a.id] && !a.ok(S.p))); })(activityList);
