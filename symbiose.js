/* ===== GALÈRE v6.20 — Les mondes au sérieux (3/4) : la symbiose.
   Héros sans pouvoir : le monde des héros te tombe dessus même sans cape (dégâts, sauvetages, otages, fan-clubs),
   le pouvoir peut se réveiller très tard, tu peux devenir l'acolyte d'un héros ou chasseur de métahumains.
   Des portails vers Aldaron s'ouvrent dans le monde normal, chez les héros et chez les sorciers : certains te ramènent,
   d'autres se referment derrière toi. Et le Néant, une chose venue d'ailleurs, grignote les mondes un par un. ===== */

const r47Hero = () => !!(S && S.uni === 'hero');
const r47De = n => /^Le /.test(n) ? 'du ' + n.slice(3) : /^La /.test(n) ? 'de la ' + n.slice(3) : /^L'/.test(n) ? 'de l\'' + n.slice(2) : /^[AEIOUYÉ]/.test(n) ? 'd\'' + n : 'de ' + n;
const r47A = n => /^Le /.test(n) ? 'au ' + n.slice(3) : /^La /.test(n) ? 'à la ' + n.slice(3) : /^L'/.test(n) ? 'à l\'' + n.slice(2) : 'à ' + n;
const r47Nop = () => r47Hero() && S.p && !S.p.hero;

/* ---------- Le monde des héros partout : la vie des gens sans pouvoir ---------- */
ev({ id: 'r47_degats', title: 'Dégâts héroïques', if: s => r47Hero(),
  init: () => ({ h: pick(R29_NEM_H), v: pick(R29_NEM_V), what: rnd(0, 2) }),
  t: (s, c) => [`${c.h} et ${c.v} se sont battus dans ta rue cette nuit. Ta voiture est maintenant encastrée dans un lampadaire, à quatre mètres de haut.`, `Un combat entre ${c.h} et ${c.v} a traversé ton immeuble. Littéralement. Ta cuisine a maintenant une fenêtre sur le voisin du dessus.`, `${c.v} a lancé ${c.h} à travers ta boutique préférée. Ta commande est sous les décombres, avec la caissière (elle va bien, elle est furieuse).`][c.what],
  c: [['Faire jouer l\'assurance', () => { if (chance(.35)) { fx({ money: EM(rnd(800, 3000)), happy: 3 }); return ['Miracle : ton assurance rembourse. L\'expert a écrit « catastrophe héroïque » dans la case « catastrophe naturelle ». Personne n\'a relu.', 'g']; } fx({ happy: -5 }); return ['Refus de l\'assurance : « Les dégâts héroïques sont exclus du contrat, article 47, alinéa cape. »', 'b']; }],
    ['Porter plainte contre le héros', (s, c) => { if (chance(.4)) { fx({ money: EM(rnd(1500, 6000)), happy: 6 }); return [`Après deux ans de procédure, le tribunal condamne ${c.h} à te rembourser. Il te tend le chèque en évitant ton regard.`, 'g']; } fx({ money: -EM(rnd(300, 900)), happy: -4 }); return [`L'avocat de ${c.h} plaide « l'état de nécessité héroïque ». Tu perds, et tu paies les frais.`, 'b']; }],
    ['Vendre les photos à la presse', () => { if (chance(.6)) { fx({ money: EM(rnd(300, 1500)), happy: 4 }); return ['Le « Masque Hebdo » t\'achète tes photos floues. En une, ton lampadaire tordu. Tu le fais encadrer.', 'g']; } return ['Toutes tes photos sont floues. Sur la meilleure, on distingue ton pouce.', 'n']; }]] });
ev({ id: 'r47_sauve', title: 'Sauvé·e par un héros', if: s => r47Hero(),
  init: () => ({ h: pick(R29_NEM_H) }),
  t: (s, c) => G(`Un échafaudage s'effondre au-dessus de toi. Une seconde plus tard, tu es dans les bras ${r47De(c.h)}, à vingt mètres du sol. « Ça va, citoyen ? » Ton cœur bat à cent à l'heure.`, `Un échafaudage s'effondre au-dessus de toi. Une seconde plus tard, tu es dans les bras ${r47De(c.h)}, à vingt mètres du sol. « Ça va, citoyenne ? » Ton cœur bat à cent à l'heure.`),
  c: [['Demander un selfie', (s, c) => { fx({ happy: 8 }); S.p.fame = clamp((S.p.fame || 0) + 3); return [`Le selfie fait le tour des réseaux. Toi, les cheveux en pétard, et ${c.h} qui fait un clin d'œil. Tu passes à la télé du soir.`, 'g']; }],
    ['Lui crier dessus : tu avais tout sous contrôle', (s, c) => { fx({ happy: 2 }); return [`${c.h} te repose par terre, un peu vexé. Tu as gardé ta dignité. Tu as perdu ta chaussure gauche dans l'affaire.`, 'n']; }],
    ['Tomber amoureux·se, sur le coup', (s, c) => { fx({ happy: 5 }); return [`Tu écris des lettres ${r47A(c.h)} pendant six mois. Tu reçois un autographe imprimé et un porte-clés de la Ligue. C'est un début.`, 'n']; }]] });
ev({ id: 'r47_otage', title: 'Pris·e en otage', if: s => r47Hero() && !s.p.prison,
  init: () => ({ v: pick(R29_NEM_V), where: rnd(0, 2) }),
  t: (s, c) => `${c.v} prend en otage ${['ton bus', 'ta banque', 'le supermarché où tu fais tes courses'][c.where]}. Il exige « un milliard, un hélicoptère et des excuses publiques de sa mère ». Tu es au premier rang.`,
  c: [['Faire profil bas', () => { fx({ happy: -4 }); return ['Trois heures assis·e par terre. Un héros finit par défoncer le plafond. Tu as gagné un traumatisme et un bon de réduction.', 'n']; }],
    ['Tenter de le raisonner', (s, c) => { if (chance(.35 + S.p.st.smarts / 400)) { fx({ happy: 10 }); S.p.fame = clamp((S.p.fame || 0) + 6); return [`Tu parles à ${c.v} de sa mère pendant quarante minutes. Il fond en larmes et se rend. La presse t'appelle « le Négociateur ». Tu acceptes le surnom.`, 'big']; } fx({ health: -8, happy: -6 }); return [`${c.v} te colle au plafond avec un rayon. Tu y restes jusqu'à l'assaut. Tu vois tout le monde d'en haut. Ce n'est pas mieux.`, 'b']; }],
    ['L\'assommer avec un extincteur', (s, c) => { if (chance(.3 + S.p.st.health / 500)) { fx({ happy: 12 }); S.p.fame = clamp((S.p.fame || 0) + 8); return [`BONG. ${c.v} s'effondre. Un héros arrive trente secondes trop tard, très gêné. Ta photo avec l'extincteur devient un mème national.`, 'big']; } fx({ health: -15 }); return ['L\'extincteur rebondit sur sa tête. Il te regarde, déçu. Tu te réveilles à l\'hôpital.', 'b']; }]] });
ev({ id: 'r47_fan', title: 'La convention des capes', if: s => r47Hero() && s.p.age >= 12,
  t: () => 'La Convention nationale des super-héros débarque dans ta ville : cosplay, dédicaces, et des figurines à des prix indécents.',
  c: [['Y aller déguisé·e', () => { fx({ happy: 8, money: -EM(rnd(60, 200)) }); return [pick(['Tu te déguises en Capitaine Aurore. Il y en a quatre cents autres. Tu gagnes quand même le prix du « costume le plus courageux ».', 'Ton costume maison de Titan fait rire un vrai héros. Il te signe le torse au feutre. Tu ne te laves pas pendant trois jours.']), 'g']; }],
    ['Vendre des fausses reliques', () => { if (chance(.65)) { fx({ money: EM(rnd(400, 1500)) }); return ['Tu vends des « vrais fragments de la cape de L\'Aigle Bleu ». C\'est un vieux rideau. Rupture de stock à midi.', 'g']; } fx({ money: -EM(rnd(200, 600)) }); return ['Un fan reconnaît ton rideau. Il hurle. La sécurité te raccompagne dehors avec ton stock.', 'b']; }],
    ['Rester chez toi', () => ['Tu restes chez toi. Ton voisin passe devant ta fenêtre en costume de pigeon. Tu ne poses pas de questions.', 'n']]] });
const R47_DAILY = ['r47_degats', 'r47_sauve', 'r47_otage', 'r47_fan'];

/* ---------- Le pouvoir tardif ---------- */
const R47_LATE = [
  'En faisant un créneau, tu soulèves la voiture de devant pour te garer. À ton âge. Ton pouvoir s\'est réveillé : %s.',
  'Pendant une réunion interminable, tu t\'énerves et toute la salle se met à léviter. Ton pouvoir s\'est réveillé, enfin : %s.',
  'Au repas de famille, ton beau-frère raconte encore ses vacances. Et là, quelque chose se réveille en toi : %s. Il ne finira jamais son histoire.',
  'Tu as passé ta vie à te croire normal·e. Un mardi matin, sous la douche, tout change : %s.'
];
ev({ id: 'r47_tardif', title: 'Le pouvoir, enfin', if: s => r47Nop(),
  init: () => ({ k: r29NewPow(), i: rnd(0, R47_LATE.length - 1) }),
  t: (s, c) => R47_LATE[c.i].replace('%s', lc1(R29_POW[c.k])),
  c: [['Le garder pour toi', (s, c) => { S.p.flags.r37pow = 1; const h = r29Gain(c.k); h.lvl = 12; fx({ happy: 12 }); return ['Tu n\'en parles à personne. Le soir, dans ton garage, tu t\'entraînes comme un ado. Tes genoux craquent. Ton pouvoir, lui, grandit.', 'big']; }],
    ['L\'annoncer à tout le monde', (s, c) => { S.p.flags.r37pow = 1; const h = r29Gain(c.k); h.lvl = 12; h.known = 3; h.ren = 5; fx({ happy: 14 }); S.p.fame = clamp((S.p.fame || 0) + 5); return [G(`Le journal local titre : « Éveillé à ${S.p.age} ans ! » Tu deviens le symbole de tous ceux qui attendaient encore. Des inconnus t'arrêtent dans la rue pour te toucher le bras.`, `Le journal local titre : « Éveillée à ${S.p.age} ans ! » Tu deviens le symbole de tous ceux qui attendaient encore. Des inconnus t'arrêtent dans la rue pour te toucher le bras.`), 'big']; }]] });

/* ---------- L'acolyte d'un héros ---------- */
const R47_ACO_N = [['Le Petit %s', 'La Petite %s'], ['%s Junior', '%s Junior'], ['L\'Ombre de %s', 'L\'Ombre de %s']];
const r47Aco = () => S.p && S.p.aco;
ACTIVITIES.push({ id: 'r47_aco', cat: 'heros', ic: 'shield', n: () => r47Aco() ? `Acolyte ${r47De(r47Aco().h)}` : 'Devenir acolyte', d: () => r47Aco() ? `${r47Aco().nom} · ${r47Aco().mis} mission${r47Aco().mis > 1 ? 's' : ''}` : 'Pas de pouvoir ? Il te reste le courage', w: 'free', ok: p => r47Hero() && p.age >= 16 && (!p.hero || !!p.aco) && !p.chas, why: () => 'Dans le monde des héros, dès 16 ans, sans pouvoir', menu: () => r47AcoMenu() });
function r47AcoMenu() {
  const p = S.p, a = p.aco, L = [];
  if (!a) {
    for (const h of R29_NEM_H.slice(0, 4)) L.push({ n: `Postuler chez ${h}`, d: 'Entretien d\'embauche dans un QG secret', run: () => {
      if (lim('r47aco', 1)) return ['Un seul entretien par an. Les héros sont très occupés.', 'x'];
      if (chance(.3 + (p.st.health + p.st.smarts) / 400)) {
        const base = pick(R47_ACO_N), sh = h.replace(/^(Le |La |L')/, '');
        p.aco = { h, nom: G(base[0], base[1]).replace('%s', sh), lvl: 10, mis: 0, rel: 50 };
        fx({ happy: 12 });
        return [`${h} t'engage. Tu reçois un costume (trop grand), un nom de code (« ${p.aco.nom} », pas ton choix) et un badge marqué « STAGIAIRE ». Ta vie vient de changer.`, 'big'];
      }
      fx({ happy: -4 });
      return [pick([`${h} te fait passer un test : rattraper un piano qui tombe. Tu t'écartes. Recalé·e.`, `${h} trouve ton CV « prometteur mais très normal ». Il garde ta photo, au cas où.`]), 'b'];
    } });
    return L;
  }
  L.push({ n: 'Partir en mission', d: `Niveau ${a.lvl}/100`, danger: 1, run: () => {
    if (lim('r47mis', 2)) return [`${a.h} te laisse au QG. « Repos, ${a.nom}. » Tu ranges les capes.`, 'x'];
    a.mis++; const ok = chance(.45 + a.lvl / 250 + p.st.health / 600);
    if (ok) { a.lvl = clamp(a.lvl + rnd(3, 6)); a.rel = clamp(a.rel + 4); fx({ happy: 6, money: EM(rnd(200, 800)) });
      return [pick([`Tu distrais ${pick(R29_NEM_V)} en lui parlant de ses impôts. ${a.h} en profite pour le neutraliser. Travail d'équipe.`, `Tu évacues tout un immeuble pendant que ${a.h} se bat. Personne ne te remarque. Toi, tu sais.`, `Tu pirates l'ordinateur du repaire ${r47De(pick(R29_NEM_V))} avec le mot de passe « 1234 ». Les vilains ne changent jamais rien.`]), 'g']; }
    if (chance(.08)) { die('en mission, en couvrant la retraite de ton héros. Ton costume trop grand est exposé au QG, sous une plaque en bronze.'); return ['…', 'b']; }
    fx({ health: -rnd(8, 18), happy: -4 }); a.rel = clamp(a.rel - 3);
    return [pick([`Tu te fais capturer dès la première minute. ${a.h} doit te sauver avant de sauver la ville. Il soupire très fort.`, 'Tu te prends un camion volant. Côtes fêlées. Ton costume, lui, est intact.']), 'b'];
  } });
  L.push({ n: 'Entretenir le QG', d: 'Capes, gadgets, aquarium du héros', run: () => {
    if (lim('r47qg', 1)) return ['Le QG brille déjà. Même le requin de l\'aquarium a l\'air propre.', 'x'];
    fx({ money: EM(rnd(600, 1500)) }); a.rel = clamp(a.rel + 2);
    return [pick(['Tu repasses quarante capes. Tu en brûles une. Tu la caches derrière la machine à café.', 'Tu nourris le requin du QG. Il te regarde comme un dessert.', 'Tu réponds au courrier des fans. Une lettre te demande si tu es « le chien du héros ». Tu ne réponds pas.']), 'n'];
  } });
  L.push({ n: 'Réclamer du respect', d: `Relation : ${a.rel}/100`, run: () => {
    if (lim('r47resp', 1)) return ['Tu as déjà fait ta crise cette année.', 'x'];
    if (a.lvl >= 50 && chance(.6)) { a.rel = clamp(a.rel + 10); a.lvl = clamp(a.lvl + 5); return [`${a.h} t'écoute, puis te tend un vrai costume, à ta taille. « Tu le mérites. » Tu pleures un peu dans les toilettes du QG.`, 'big']; }
    a.rel = clamp(a.rel - 8); return [`${a.h} répond : « On en reparle quand tu sauras voler. » Tu ne sauras jamais voler.`, 'b'];
  } });
  L.push({ n: 'Rendre ton costume', d: 'Fin de carrière d\'acolyte', run: () => { const h = a.h; p.aco = null; fx({ happy: -2 }); return [`Tu rends ton costume ${r47A(h)}. Il te serre la main. Le soir même, il présente ton remplaçant à la presse. Il a ton âge et des abdos.`, 'n']; } });
  return L;
}
function r47AcoYear() {
  const p = S.p, a = p.aco; if (!a || p.prison) return;
  if (chance(.12)) say(pick([`Le journal du soir titre : « ${a.h} sauve la ville ». Sur la photo, on voit ton coude.`, `${a.h} accorde une interview de trois pages. Il ne te cite pas. Tu es mentionné·e dans les remerciements, entre son coiffeur et son chien.`, 'Les enfants du quartier jouent aux héros. Personne ne veut être toi. Sauf un petit, au fond. Tu le salues.']), 'n', 'Acolyte');
  if (a.mis >= 12 && !p.flags.r47acoBig && chance(.25)) { p.flags.r47acoBig = 1; queue('r47_acogrand'); }
}
ev({ id: 'r47_acogrand', title: 'Seul·e face au danger', if: s => !!s.p.aco,
  t: () => `${S.p.aco.h} est capturé par ${pick(R29_NEM_V)}. Toute la ligue est coincée à l'autre bout du pays. Il n'y a que toi.`,
  c: [['Y aller, sans pouvoir et sans plan', () => { const a = S.p.aco; if (chance(.35 + a.lvl / 200)) { a.lvl = clamp(a.lvl + 15); a.rel = 100; fx({ happy: 20 }); S.p.fame = clamp((S.p.fame || 0) + 15); return [`Tu entres par le conduit d'aération, avec un tournevis et un sandwich. Tu libères ${a.h}. Le lendemain, en une : « ${a.nom} sauve son héros ». Tu as enfin ton propre costume.`, 'big']; } fx({ health: -25, happy: -10 }); return ['Tu te fais repérer dans le conduit d\'aération. Ta chaussure dépassait. La ligue arrive à temps, mais tu as passé une très mauvaise soirée.', 'b']; }],
    ['Appeler la police', () => ['La police met quatre heures à arriver. Ton héros s\'est libéré seul entre-temps. Il dit que c\'était « une bonne décision ». Il le pense à moitié.', 'n']]] });

/* ---------- Le chasseur de métahumains ---------- */
const r47Chas = () => S.p && S.p.chas;
ACTIVITIES.push({ id: 'r47_chas', cat: 'heros', ic: 'eye', n: () => r47Chas() ? 'Chasseur de métahumains' : 'Devenir chasseur de métahumains', d: () => r47Chas() ? `${r47Chas().prises} prise${r47Chas().prises > 1 ? 's' : ''} · gadgets niveau ${r47Chas().gad}` : 'Des gadgets, des primes, et zéro pouvoir', w: 'free', ok: p => r47Hero() && p.age >= 18 && !p.hero && !p.aco, why: () => 'Dans le monde des héros, dès 18 ans, sans pouvoir', menu: () => r47ChasMenu() });
function r47ChasMenu() {
  const p = S.p, c = p.chas, L = [];
  if (!c) return [{ n: 'Te lancer', d: `Premier équipement : ${fmt(EM(1500))}`, run: () => { const k = EM(1500); if (p.money < k) return [`Il te faut ${fmt(k)} pour ton premier équipement. Un filet, une lampe et une bombe au poivre ne sont pas gratuits.`, 'x']; fx({ money: -k }); p.chas = { gad: 1, prises: 0, prime: 0 }; return ['Tu achètes un filet renforcé, des lunettes infrarouges et un gilet trop serré. Tu as une carte de visite : « Chasseur de métahumains. Discrétion assurée. » Le numéro est faux, tu l\'as mal imprimé.', 'big']; } }];
  L.push({ n: 'Traquer un vilain', d: 'Prime à la clé', danger: 1, run: () => {
    if (lim('r47tr', 2)) return ['Tu as déjà deux traques cette année. Ton gilet a besoin d\'un lavage.', 'x'];
    const v = pick(R29_NEM_V), pp = .3 + c.gad * .08 + p.st.smarts / 500;
    if (chance(pp)) { c.prises++; const g = EM(rnd(2000, 8000) * (1 + c.gad / 3)); c.prime += g; fx({ money: g, happy: 8 }); return [`${pick([`Tu attends ${v} pendant six heures devant son repaire. Il sort chercher une pizza. Filet. Prime.`, `Tu pièges ${v} avec un faux casting de téléréalité. Il est venu en costume, ravi. Il l'est moins maintenant.`, `${v} t'envoie un rayon. Tu l'esquives avec ton miroir de poche. Le rayon revient. Il s'assomme tout seul.`])} Prime : ${fmt(g)}.`, 'g']; }
    if (chance(.07)) { die(`en traquant ${v}. Ton filet renforcé ne l'était pas assez.`); return ['…', 'b']; }
    fx({ health: -rnd(10, 22), happy: -5 }); return [`${v} t'a repéré·e de loin. Il t'a suspendu·e à un pont par le gilet. Une heure entière. Les passants t'ont pris·e en photo.`, 'b'];
  } });
  L.push({ n: 'Améliorer tes gadgets', d: `Niveau ${c.gad}`, run: () => { if (c.gad >= 8) return ['Tes gadgets sont au top. Ton grappin fait même café.', 'x']; const k = EM(1200 * c.gad); if (p.money < k) return [`Il te faut ${fmt(k)} pour ce gadget.`, 'x']; fx({ money: -k }); c.gad++; return [pick(['Nouveau gadget : un grappin. Tu le testes dans ton salon. Le lustre ne survit pas.', 'Nouveau gadget : un brouilleur de télépathie. Il donne aussi la radio, mais seulement de l\'accordéon.', 'Nouveau gadget : des menottes anti-force. Tu t\'en mets une pour essayer. Tu cherches la clé pendant une heure.']), 'g']; } });
  if (r37Era() === 4) L.push({ n: 'Traquer un héros non déclaré', d: 'La loi te paie. Ta conscience, moins.', danger: 1, run: () => {
    if (lim('r47tr2', 1)) return ['Une traque de ce genre par an, c\'est déjà beaucoup trop.', 'x'];
    if (chance(.45 + c.gad * .05)) { c.prises++; const g = EM(rnd(4000, 10000)); fx({ money: g, happy: -6 }); return [`Tu livres un héros clandestin au Bureau. Il sauvait des chats dans les arbres. Prime : ${fmt(g)}. Tu ne dors pas très bien.`, 'n']; }
    fx({ health: -12 }); return ['La Résistance des Masques t\'attendait. Tu te réveilles ligoté·e devant le commissariat, avec un mot : « Pas très héroïque. »', 'b'];
  } });
  L.push({ n: 'Raccrocher le filet', d: `${c.prises} prises en carrière`, run: () => { p.chas = null; return ['Tu ranges ton filet au grenier. Parfois, la nuit, tu entends quelqu\'un voler au-dessus du toit. Tu ne te lèves plus.', 'n']; } });
  return L;
}
function r47ChasYear() {
  const p = S.p, c = p.chas; if (!c || p.prison) return;
  if (c.prises >= 3 && chance(.12)) { const v = pick(R29_NEM_V); say(`${v}, que tu as fait arrêter, s'est évadé. Il a laissé un dessin de toi sur le mur de sa cellule. Le dessin est ressemblant, et ça fait peur.`, 'b', 'Chasse'); }
  if (chance(.1)) say(pick(['Le Bureau des Phénomènes Inexpliqués t\'envoie une carte de vœux. Officiellement, il n\'existe pas.', 'Un héros t\'arrête dans la rue pour te dire que tu es « un danger ». Tu lui rappelles qu\'il a détruit trois ponts ce mois-ci.']), 'n', 'Chasse');
}
R43_TAB.hero[2].push('r47_aco', 'r47_chas');

/* ---------- Les portails vers Aldaron ---------- */
const R47_PORTAL_T = {
  '': ['En sortant les poubelles, tu tombes sur un cercle de lumière bleue entre deux conteneurs. Une odeur de forêt et de feu de camp en sort. Au loin, on entend un dragon. Ou un scooter.', 'Dans le fond de ton placard, derrière les vieux manteaux, il y a… une prairie. Avec deux lunes dans le ciel.'],
  hero: ['Pendant un combat entre deux ligues, une explosion déchire l\'air au-dessus du parking. Par la fissure, tu vois des châteaux, des griffons, et un nain qui te fait coucou.', 'Un vilain raté a ouvert un portail en voulant ouvrir une boîte de conserve. Le portail est toujours là. Le vilain, non.'],
  magie: ['Au fond de la bibliothèque de l\'Académie, un vieux grimoire s\'ouvre tout seul sur une carte : « Aldaron ». La page se met à briller comme une porte.', 'Un korrigan te glisse à l\'oreille qu\'il y a un passage, sous le Vieux Chêne, vers un autre monde. « Pas cher, l\'aller. Le retour, ça dépend. »']
};
const R47_PORTAL_SP = {
  '': 'En sortant les poubelles, tu tombes sur un rond de lumière entre deux conteneurs. Dedans, des étoiles, un vaisseau qui passe, et une publicité géante pour un yaourt à la nébuleuse.',
  hero: 'Un vilain a raté son rayon de téléportation. Il reste un trou dans le ciel au-dessus du parking. Dedans, on voit des planètes, des vaisseaux, et quelqu\'un en armure qui fait un selfie.',
  magie: 'Au fond de la tour d\'astronomie de l\'Académie, un télescope enchanté ne montre plus les étoiles : il montre une porte, grande ouverte, vers une autre galaxie.'
};
const R47_PORTAL_PI = {
  '': 'Dans la baignoire, l\'eau se met à tourner toute seule. Au fond, il y a… la mer. Une vraie mer turquoise, avec un trois-mâts au loin et un perroquet qui crie ton prénom.',
  hero: 'Un vilain a raté son rayon temporel. Il reste un trou qui sent le sel et la poudre à canon. Dedans : des voiles, des canons et un pirate qui te fait un clin d\'œil.',
  magie: 'Une vieille bouteille à la mer échoue à l\'Académie. Quand tu enlèves le bouchon, une porte d\'eau s\'ouvre vers une mer chaude pleine de navires.'
};
const R47_PORTAL_MA = {
  '': 'Dans une vieille cabine téléphonique, le combiné sonne tout seul. Quand tu décroches, tu entends un orchestre de jazz, une sirène de police et quelqu\'un qui chuchote « T\'es en retard, la livraison est prête. » Le sol de la cabine s\'ouvre.',
  hero: 'Un vilain a raté son rayon temporel. Il reste un trou qui sent le cigare et le gin. Dedans : des voitures noires, des chapeaux mous et un type avec un étui à violon qui te fait signe.',
  magie: 'Un vieux gramophone enchanté de l\'Académie se met à jouer un air de jazz. Le pavillon du gramophone s\'agrandit, s\'agrandit, jusqu\'à devenir une porte qui sent la fumée de cigarette.'
};
const R47_PORTAL_AP = {
  '': 'Dans ta cave, derrière la chaudière, l\'air tremble. De l\'autre côté : un ciel gris, du sable, une carcasse de bus et un panneau rouillé « BIENVENUE ». Ça sent l\'essence brûlée.',
  hero: 'Un vilain a fait exploser une machine temporelle dans le parking. Le trou montre un monde en ruines, des buggies à pointes et un type en armure de pneus qui te fait signe.',
  magie: 'Une page du grimoire interdit montre un monde gris et brûlé. Quand tu poses la main dessus, elle devient chaude comme du sable au soleil.'
};
const r47Away = () => !!(S && S.p && S.p.portal && !S.p.portal.closed);
ev({ id: 'r47_portail', title: 'Un portail', if: s => !r47Away() && S.uni !== 'fantasy' && S.uni !== 'space' && S.uni !== 'apo' && S.uni !== 'pirate' && S.uni !== 'mafia' && !s.p.prison,
  init: () => ({ stable: chance(.6), i: rnd(0, 1), dest: pick(['fantasy', 'fantasy', 'space', 'apo', 'pirate', 'mafia']) }),
  t: (s, c) => `${c.dest === 'mafia' ? R47_PORTAL_MA[S.uni in R47_PORTAL_MA ? S.uni : ''] : c.dest === 'pirate' ? R47_PORTAL_PI[S.uni in R47_PORTAL_PI ? S.uni : ''] : c.dest === 'apo' ? R47_PORTAL_AP[S.uni in R47_PORTAL_AP ? S.uni : ''] : c.dest === 'space' ? R47_PORTAL_SP[S.uni in R47_PORTAL_SP ? S.uni : ''] : R47_PORTAL_T[S.uni in R47_PORTAL_T ? S.uni : ''][c.i]} ${c.stable ? 'Le portail brille d\'un bleu calme et régulier. On dirait qu\'il se rouvrira un jour.' : 'Le portail crépite, rouge et instable. S\'il se referme derrière toi, ce sera pour de bon.'}`,
  c: [['Sauter dedans', (s, c) => r47Go(c.stable ? 'retour' : 'simple', c.dest)],
    ['Jeter un caillou dedans', () => { const r = rnd(0, 2); if (r === 0) { fx({ money: EM(rnd(300, 1200)) }); return ['Le portail te renvoie ton caillou… et une pièce d\'or gravée d\'un dragon. Un bijoutier te l\'achète sans poser de questions.', 'g']; } if (r === 1) { fx({ health: -5 }); return ['Le portail te renvoie le caillou. Plus fort. En plein front.', 'b']; } return ['Le caillou disparaît. Quelques secondes plus tard, quelqu\'un crie de l\'autre côté : « Qui a fait ça ?! » Le portail se referme, vexé.', 'n']; }],
    ['Faire comme si de rien n\'était', () => ['Tu passes ton chemin. Le lendemain, le portail a disparu. Tu y repenses pendant des années.', 'n']]] });
function r47Go(type, dest) {
  const p = S.p; dest = dest || 'fantasy';
  p.portal = { type, dest, from: S.uni || '', y: S.date.y, cc: p.country, city: p.city, dep: p.dep, reg: p.reg, money: p.money, assets: p.assets || [], rels: p.rels, lovers: p.lovers, job: p.job, side: p.side, school: p.school, home: p.home, faith: p.faith, sport: p.sport, gang: p.gang, n: 0, back: type === 'retour' ? rnd(2, 6) : 0 };
  p.country = 'FR'; p.dep = null; p.reg = null; p.assets = []; p.rels = []; p.lovers = []; p.job = null; p.side = null; p.school = null; p.sport = null; p.gang = null; p.home = null;
  p.money = EM(rnd(800, 2500));
  p.faith = { r: 'sans', f: 0, prat: 0 };
  p.flags.r47isekai = (p.flags.r47isekai || 0) + 1;
  if (dest === 'mafia') {
    S.uni = 'mafia'; S.date.y = rnd(1922, 1932);
    const mc = pick(['chicago', 'newyork', 'marseille', 'paris']);
    p.maf = { c: mc, path: '', rk: 0, xp: 0, heat: 0, resp: 0, cops: 0, still: 0, car: 0, club: 0, fam: '', corrupt: 0, stash: 0, isekai: 1 };
    p.city = pick(R54_CITY[mc].city);
    p.money = EM(rnd(800, 2500));
    say(`Tu sautes. Tout tourne. Tu atterris sur un trottoir mouillé de ${R54_CITY[mc].n}, ${p.city}, en ${yearLabel()}. Une voiture noire passe en klaxonnant, un vendeur de journaux crie les nouvelles et un type en chapeau mou te demande : « T'es nouveau, toi ? » Tes poches contiennent ${fmt(p.money)} (tu ne sais pas comment).`, 'big', 'Ailleurs');
  } else if (dest === 'pirate') {
    S.uni = 'pirate'; S.date.y = rnd(1695, 1725);
    const pt = pick(['tortuga', 'nassau', 'portroyal', 'stpierre']);
    p.pir = { port: pt, path: '', rk: 0, xp: 0, ship: -1, crew: 50, nat: R52_PORTS[pt].nat, lettre: '', cache: 0, curse: 0, wanted: 0, rep: 0, isekai: 1 };
    p.city = pick(R52_PORTS[pt].city);
    say(`Tu sautes. Tout tourne. Tu atterris dans l'eau tiède du port de ${R52_PORTS[pt].n}, en ${yearLabel()}. Un pirate te repêche, te regarde de haut en bas et demande : « T'as volé ces habits à qui ? » Tes poches contiennent ${fmt(p.money)} (tu ne sais pas comment).`, 'big', 'Ailleurs');
  } else if (dest === 'apo') {
    S.uni = 'apo'; S.date.y = rnd(1340, 1450);
    const z = pick(['fort', 'fort', 'route', 'tours', 'marais']);
    p.apo = { zone: z, path: '', rk: 0, xp: 0, rad: 10, mut: [], car: 0, camp: null, rep: 0, carav: 0, isekai: 1 };
    p.city = pick(R50_Z[z].city);
    say(`Tu sautes. Tout tourne. Tu atterris dans le sable, ${r50At(p.city)}, ${R50_IN[z]}, en ${yearLabel()}. Le ciel est gris, ton téléphone n'a plus de réseau, et un chien à deux têtes te renifle. Tes poches contiennent ${fmt(p.money)} (tu ne sais pas comment).`, 'big', 'Ailleurs');
  } else if (dest === 'space') {
    S.uni = 'space'; S.date.y = 2120 + rnd(0, 40); S.gOff = rnd(300, 1700) - S.date.y;
    const pl = pick(Object.keys(R33_PL));
    p.sp = { pl, eth: rnd(5, 40), path: '', rep: 0, side: '', ombre: 0, ship: null, debt: 0, wanted: 0, droide: '', lame: 0, esp: 'humain', isekai: 1 };
    p.city = pick(R39_PLX[pl].city);
    say(`Tu sautes. Tout tourne, longtemps. Tu atterris dans une ruelle de ${p.city}, sur ${R33_PL[pl][0]}, en ${yearLabel()}. Un droïde te scanne et te déclare « humain, modèle ancien ». Tes poches contiennent ${fmt(p.money)} (tu ne sais pas comment).`, 'big', 'Ailleurs');
  } else {
    S.uni = 'fantasy'; S.date.y = rnd(1000, 1250);
    const rl = pick(['valcorne', 'valcorne', 'portfranc', 'hautemarche', 'marches', 'collines']);
    p.fy = { race: 'humain', path: '', rep: 0, lvl: 5, gold: 0, comp: 0, pacte: 0, guilde: 0, dragon: 0, rl, isekai: 1 };
    p.city = pick(R46_RL[rl].city);
    say(`Tu sautes. Tout tourne. Tu atterris dans la boue, à ${p.city} (${R46_RL[rl].n}), en ${yearLabel()}. Tes poches contiennent ${fmt(p.money)} de monnaie locale (tu ne sais pas comment), et ton téléphone n'a plus de réseau.`, 'big', 'Ailleurs');
  }
  if (p.hero) say(dest === 'space' ? 'Tes pouvoirs ont fait le voyage avec toi. Ici, on te prend pour un Gardien de l\'Éther mal formé.' : 'Tes pouvoirs ont fait le voyage avec toi. Ici, personne ne sait ce qu\'est un super-héros : on t\'appelle « le mage bizarre ».', 'n', 'Ailleurs');
  else if (p.mage) say(dest === 'space' ? 'Ta baguette marche encore. Les douaniers la classent comme « arme de poing artisanale ».' : 'Ta baguette marche encore. Ici, les mages ont des barbes de deux mètres et te prennent pour un enfant.', 'n', 'Ailleurs');
  return [type === 'retour' ? 'Derrière toi, le portail bleu brille encore faiblement. Il se rouvrira peut-être un jour.' : 'Derrière toi, le portail rouge crépite une dernière fois et s\'éteint. C\'est fini, l\'ancien monde.', 'big'];
}
ev({ id: 'r47_retour', title: 'Le portail se rouvre', if: s => r47Away() && s.p.portal.type === 'retour',
  t: () => { const P = S.p.portal; return `Un matin, une lumière bleue familière s'allume ${P.dest === 'space' ? 'au fond de la soute' : P.dest === 'apo' ? 'au fond de ta carcasse de bus' : P.dest === 'pirate' ? 'au fond de la cale' : P.dest === 'mafia' ? 'dans la cabine téléphonique du coin de la rue' : 'au fond de la grange'}. Le portail. Derrière, tu entends ${P.from === 'magie' ? 'la cloche de l\'Académie' : P.from === 'hero' ? 'des sirènes et un héros qui crie « Pas mon costume ! »' : 'un klaxon et quelqu\'un qui râle'}. Ton ancienne vie t'attend, ${P.n} an${P.n > 1 ? 's' : ''} plus tard.`; },
  c: [['Rentrer chez toi', () => r47Back(false)],
    ['Rentrer avec ta moitié', () => r47Back(true), () => !!partner()],
    ['Rester en Aldaron pour de bon', () => { S.p.portal.closed = 1; fx({ happy: 4 }); return ['Tu regardes le portail se refermer. Tu as une vie ici, maintenant. Quelque part, ta famille croit que tu as été enlevé·e par une secte. Ce n\'est pas complètement faux.', 'big']; }]] });
function r47Back(withLove) {
  const p = S.p, P = p.portal, n = P.n, lov = withLove ? partner() : null;
  const left = p.rels.filter(r => r.alive && r !== lov && r.type !== 'pet').length;
  const fyMoney = p.money;
  S.uni = P.from; S.date.y = P.y + n;
  p.country = P.cc; p.city = P.city; p.dep = P.dep; p.reg = P.reg;
  p.assets = P.assets; p.lovers = P.lovers || []; p.job = null; p.side = null; p.school = null; p.home = P.home; p.faith = P.faith; p.sport = null; p.gang = P.gang;
  p.rels = P.rels; if (lov) p.rels.forEach(r => { if (r.alive && (r.type === 'lover' || r.type === 'spouse')) r.type = 'ex'; });
  const gone = [];
  for (const r of p.rels) { if (!r.alive || r.type === 'pet') continue; r.age += n; r.yrs += n; const L = lifeAt(); if (r.age > L.old - 5 && chance(Math.min(.9, n * .12))) { r.alive = false; gone.push(r.first); } }
  if (lov) p.rels.push(lov);
  p.money = P.money + Math.round(fyMoney * .3);
  delete p.fy; delete p.sp; delete p.apo; delete p.pir; delete p.maf; delete S.gOff; p.portal = null;
  say(G(`Tu repasses le portail. Tu atterris exactement là où tu étais parti, ${n} an${n > 1 ? 's' : ''} plus tard. Tes proches te croyaient mort. Ta mère crie, ton chat t'ignore.`, `Tu repasses le portail. Tu atterris exactement là où tu étais partie, ${n} an${n > 1 ? 's' : ''} plus tard. Tes proches te croyaient morte. Ta mère crie, ton chat t'ignore.`), 'big', 'Retour');
  if (P.job) say(`Ton ancien patron t'a viré pour « abandon de poste ». Ton dossier dit : « absence injustifiée de ${n} an${n > 1 ? 's' : ''} ».`, 'b', 'Retour');
  if (gone.length) say(`Pendant ton absence, tu as perdu ${gone.join(', ')}. Tu arrives trop tard pour les adieux.`, 'b', 'Retour');
  if (lov) say(`${lov.first} te suit, regarde une voiture passer et crie « Démon ! ». Ça va être long.`, 'n', 'Retour');
  else if (left) say('Tu laisses derrière toi tous ceux que tu as connus là-bas. Tu ne leur as pas dit au revoir.', 'n', 'Retour');
  return [P.dest === 'mafia' ? 'Tu revends tes vieux billets et ton chapeau mou à un antiquaire. Il te demande si tu as « connu des gangsters ». Tu dis non. Bienvenue chez toi. Enfin, à peu près.' : P.dest === 'pirate' ? 'Tu revends tes pièces de huit à un antiquaire. Il te propose le triple si tu as « d\'autres trésors de pirates ». Bienvenue chez toi. Enfin, à peu près.' : P.dest === 'apo' ? 'Tu revends tes capsules à un collectionneur. Il croit que ce sont des bouchons de bière. Il a raison. Bienvenue chez toi. Enfin, à peu près.' : P.dest === 'space' ? 'Tu revends tes pièces galactiques à un collectionneur de bizarreries. Il croit que c\'est du toc. Bienvenue chez toi. Enfin, à peu près.' : 'Tu revends ta monnaie d\'Aldaron au poids chez un bijoutier. Bienvenue chez toi. Enfin, à peu près.', 'g'];
}
function r47PortalYear() {
  const p = S.p; if (!p || S.dead) return;
  if (r47Away()) {
    const P = p.portal; P.n++;
    if (P.type === 'retour' && P.n >= P.back && chance(.6)) { queue('r47_retour'); return; }
    if (chance(.15)) say(pick(P.dest === 'space' ? ['Tu rêves de ton ancien monde : de l\'herbe, de la pluie normale, des frites. Tu te réveilles dans ta capsule, avec un droïde qui te regarde dormir.', 'Tu essaies d\'expliquer le vélo à la cantina. On te paie un verre pour que tu arrêtes.', 'Tu as fait découvrir la raclette à un Gloub. Il est devenu orange de bonheur. Tu te sens un peu responsable.', 'Ton vieux téléphone intéresse un musée. Ils le classent « technologie préhistorique ».'] : ['Tu rêves de ton ancien monde : des voitures, de l\'eau chaude, des frites. Tu te réveilles sur ta paillasse, avec une poule sur le ventre.', 'Tu essaies d\'expliquer Internet à la taverne. On te paie à boire pour que tu arrêtes.', 'Tu as inventé le mot « ok » en Aldaron. Tout le village le dit maintenant. Tu te sens un peu responsable.', 'Ton téléphone est mort depuis longtemps. Tu le gardes quand même, comme une relique. Un prêtre veut le bénir.']), 'n', 'Ailleurs');
    return;
  }
  if (S.uni === 'fantasy' || S.uni === 'space' || p.prison || p.age < 12 || p.age > 70) return;
  const base = S.uni === 'magie' ? (p.mage ? .015 : .005) : S.uni === 'hero' ? .008 : .0025;
  const boost = S.neant && S.neant.on && !S.neant.dead ? .01 : 0;
  if (chance(base + boost)) queue('r47_portail');
}

/* ---------- Le Néant ---------- */
const R47_NUNI = () => S && ['hero', 'magie', 'fantasy', 'space', 'apo', 'pirate', 'mafia'].includes(S.uni);
const R47_NINTRO = {
  hero: 'Actualité : une tache noire est apparue au-dessus de l\'Atlantique. Elle ne reflète rien, ne fait aucun bruit, et grossit. La Ligue Hexagonale l\'a frappée. Elle a avalé le poing de Titan. Les scientifiques l\'appellent « le Néant ».',
  magie: 'L\'Écho du Chaudron : les étoiles s\'éteignent une à une au-dessus de Brocéliande. Les vieux mages parlent à voix basse d\'une chose venue d\'ailleurs, qui mange les mondes. Ils l\'appellent le Néant.',
  mafia: 'Le Crieur du Soir : une tache noire est apparue au-dessus du port. Elle ne fait aucun bruit et elle avale la lumière des réverbères. Les gangsters l\'ont mitraillée. Elle a gardé les balles. Les journaux l\'appellent « le Néant ».',
  pirate: 'La Gazette des Îles : au large des Bahamas, la mer a un trou. Un vrai trou, noir, où l\'eau tombe sans fin. Les vieux marins l\'appellent « le Néant ». Les jeunes vont voir, et ne reviennent pas.',
  apo: 'Radio Cendres : on a un problème, les amis. Un trou noir est apparu au-dessus de la Cuvette. Pas un nuage : un trou. Il avale la poussière, les vautours et la lumière. Les anciens l\'appellent « le Néant ». Les jeunes l\'appellent « le truc ».',
  space: 'Infos galactiques : une étoile entière vient de disparaître dans la bordure extérieure. Pas explosée : disparue. Les astronomes parlent d\'une tache qui mange la lumière. Les vieux Rokhs l\'appellent « le Néant ».',
  fantasy: 'Crieur public : une tache noire est apparue dans le ciel des Marches Sauvages. Les elfes les plus vieux pleurent en la voyant. Ils disent que c\'est le Néant, la chose qui a déjà mangé d\'autres mondes.'
};
const R47_NNEWS = {
  hero: ['Actualité : le Néant a avalé une île déserte. Le propriétaire réclame un dédommagement. À qui, personne ne sait.', 'Actualité : un vilain a proposé de s\'allier au Néant. Le Néant l\'a mangé. Le reste des vilains reste prudent.', 'Actualité : le Néant a grossi cette semaine. Les ventes de capes noires explosent : « c\'est la tendance de la fin du monde ».', 'Actualité : un influenceur a filmé le Néant en direct. Son téléphone a disparu. Lui aussi, à moitié.'],
  magie: ['L\'Écho du Chaudron : les sorts de lumière s\'affaiblissent partout. Le Conseil des Arcanes conseille d\'acheter des bougies.', 'L\'Écho du Chaudron : un dragon a refusé de s\'approcher du Néant. Pour la première fois de l\'histoire, un dragon a eu peur.', 'L\'Écho du Chaudron : les Cendreux et les Veilleurs ont signé une trêve « le temps de régler le problème du Néant ». La trêve tient. Pour l\'instant.'],
  mafia: ['Le Crieur du Soir : le Néant a avalé un bar clandestin entier, avec ses clients. La police ne sait pas si elle doit enquêter ou fermer le dossier.', 'Le Crieur du Soir : deux familles rivales ont signé une trêve « le temps de régler cette histoire de Néant ». Elles se méfient quand même.', 'Le Crieur du Soir : un bootlegger a essayé de vendre du whisky au Néant. Le Néant a pris le whisky, et le camion.', 'Le Crieur du Soir : le maire déclare que le Néant est « sous contrôle ». Le Néant a avalé son discours.'],
  pirate: ['La Gazette des Îles : le Néant a avalé un galion espagnol, son or et son capitaine. L\'Espagne accuse l\'Angleterre, par habitude.', 'La Gazette des Îles : même le Hollandais volant fuit le Néant. On l\'a vu passer à toute vitesse, voiles gonflées.', 'La Gazette des Îles : les pirates de Nassau ont voté : on ne pille plus près du Néant. C\'est la première loi de leur république.', 'La Gazette des Îles : un prêtre de Port Royal dit que le Néant est la punition des pécheurs. Toute la ville s\'inquiète.'],
  apo: ['Radio Cendres : le Néant a avalé la moitié de la décharge Nord. Les fouilleurs sont furieux, il y avait encore des trucs bien.', 'Radio Cendres : la Horde Chromée a foncé sur le Néant à pleine vitesse. On attend toujours de leurs nouvelles.', 'Radio Cendres : les Enfants de l\'Atome disent que le Néant est « un signe ». Ils ne disent pas de quoi.', 'Radio Cendres : les Purs accusent les mutants d\'avoir attiré le Néant. Les mutants accusent les Purs d\'être pénibles.'],
  space: ['Infos galactiques : le Néant a avalé une lune de vacances. Les touristes demandent un remboursement.', 'Infos galactiques : l\'Empire envoie une flotte contre le Néant. La flotte ne répond plus. Le Néant non plus.', 'Infos galactiques : les Kriss proposent de vendre des assurances « anti-Néant ». Elles ne couvrent pas le Néant.', 'Infos galactiques : un Gloub a fait un câlin au Néant. Le Néant a reculé d\'un mètre. Les scientifiques étudient le phénomène.'],
  fantasy: ['Crieur public : le Néant a avalé une tour de mage dans les Marches. Le mage était dedans. Il ne répond plus aux lettres.', 'Crieur public : les nains de Grimmholt ont creusé un tunnel pour échapper au Néant. Il y était déjà.', 'Crieur public : la Horde du Roi-Liche a fui le Néant. Même les morts-vivants en ont peur.', 'Crieur public : un barde chante que le Néant a peur des chansons à boire. On teste. Pour l\'instant, ça ne marche pas.']
};
const r47N = () => S.neant || (S.neant = { on: 0, lvl: 0, dead: 0 });
const r47Pow = () => { const p = S.p; let v = 0; if (p.hero) v = Math.max(v, p.hero.lvl || 0); if (p.mage) v = Math.max(v, (p.mage.niv || 0) * 8); if (p.fy) v = Math.max(v, (p.fy.lvl || 0) * 4, p.fy.rep || 0); if (p.sp) v = Math.max(v, p.sp.path === 'gardien' ? p.sp.eth || 0 : 0, p.sp.rep || 0); return Math.min(100, v); };
ev({ id: 'r47_fissure', title: 'Une fissure du Néant', if: s => R47_NUNI() && r47N().on && !r47N().dead,
  init: () => ({ i: rnd(0, 2) }),
  t: (s, c) => [`Une fissure noire s'ouvre ${S.uni === 'fantasy' ? 'au milieu de la place du marché' : S.uni === 'space' ? 'en plein milieu du spatioport' : S.uni === 'apo' ? 'au milieu du camp' : S.uni === 'pirate' ? 'au milieu du port' : S.uni === 'mafia' ? 'au milieu du carrefour' : 'au milieu de ta rue'}. Elle aspire lentement tout ce qui l'entoure : un banc, deux pigeons, un chapeau. Elle chuchote ton nom. Comment elle le connaît, mystère.`, `Le Néant ouvre une fissure ${S.uni === 'fantasy' ? 'dans la taverne' : S.uni === 'magie' ? 'dans la salle de potions' : S.uni === 'space' ? 'dans la cantina' : S.uni === 'apo' ? 'dans la cantine du camp' : S.uni === 'pirate' ? 'dans la taverne du port' : S.uni === 'mafia' ? 'dans le bar clandestin' : 'dans ton supermarché'}. Tout le monde court. Sauf toi, qui as les pieds collés au sol par la peur.`, `Une fissure du Néant s'ouvre pile au-dessus de ton lit. Tu te réveilles en lévitant à moitié. Ta couverture a déjà disparu.`][c.i],
  c: [['Te battre', () => { const pw = r47Pow(), N = r47N(); if (!pw) { fx({ health: -12 }); return ['Tu donnes un coup de poing dans la fissure. Ta main revient. Ta montre, non. Ni ta dignité.', 'b']; } if (chance(.25 + pw / 160)) { N.lvl = Math.max(0, N.lvl - rnd(6, 12)); fx({ happy: 10 }); S.p.fame = clamp((S.p.fame || 0) + 4); if (S.p.hero) S.p.hero.ren = clamp((S.p.hero.ren || 0) + 6); return [pick(['Tu concentres tout ce que tu as. La fissure hurle, se tord… et se referme. Il reste une odeur de pneu brûlé et une flaque noire qui sèche.', 'Tu frappes la fissure de toutes tes forces. Elle recule. Les gens applaudissent depuis leurs fenêtres. Le Néant, quelque part, prend note de ton nom.']), 'big']; } fx({ health: -rnd(15, 25), happy: -6 }); return ['Le Néant aspire ton attaque comme un spaghetti. Il te recrache contre un mur. Tu sens qu\'il se moque de toi.', 'b']; }],
    ['Jeter des trucs dedans', () => { const r = rnd(0, 3), N = r47N(); if (r === 0) { N.lvl = Math.max(0, N.lvl - 3); return ['Tu jettes ta belle-mère dedans. Non. Tu jettes le grille-pain de ta belle-mère dedans. La fissure tousse et rétrécit. Elle n\'aime pas le pain brûlé.', 'g']; } if (r === 1) { fx({ money: EM(rnd(200, 900)) }); return ['Tu jettes une chaussette. La fissure te renvoie une bourse pleine de pièces d\'un autre monde. Tu ne poses pas de questions.', 'g']; } if (r === 2) return ['Tu jettes une chaise. La fissure te renvoie une chèvre. La chèvre te regarde. Tu as maintenant une chèvre.', 'n']; fx({ happy: -3 }); return ['Tu jettes ton téléphone par réflexe. Tu le regrettes immédiatement. La fissure aussi : elle a reçu quarante notifications.', 'b']; }],
    ['Sauter dedans', () => S.uni === 'fantasy' || S.uni === 'space' || S.uni === 'apo' || S.uni === 'pirate' || S.uni === 'mafia' ? ['Tu sautes. Le Néant te recrache aussitôt, couvert·e d\'une gelée noire. Apparemment, tu n\'es pas à son goût.', 'n'] : r47Go(chance(.5) ? 'retour' : 'simple'), () => !r47Away() && S.uni !== 'fantasy' && S.uni !== 'space' && S.uni !== 'apo' && S.uni !== 'pirate' && S.uni !== 'mafia' && S.p.age >= 14],
    ['Courir', () => { fx({ happy: -2 }); return ['Tu cours plus vite que jamais. Tu ne savais pas que tu pouvais courir comme ça. La fissure se referme toute seule, déçue.', 'n']; }]] });
ev({ id: 'r47_final', title: 'Le Néant attaque', if: s => R47_NUNI() && !r47N().dead,
  t: () => ({ hero: 'Le Néant descend sur le monde. Le ciel devient noir à midi. Toutes les ligues se réunissent devant la tour Eiffel, qui commence à disparaître par le haut. Quelqu\'un te tend une oreillette : « On a besoin de tout le monde. »', magie: 'Le Néant avale le ciel de Brocéliande. Le Vieux Chêne perd ses feuilles d\'un coup. La directrice de l\'Académie rassemble tous les sorciers, les Veilleurs et même les Cendreux. Elle te regarde : « Toi aussi. »', mafia: 'Le Néant descend sur la ville. Les réverbères s\'éteignent un par un. Gangsters, flics, bootleggers et musiciens de jazz se retrouvent côte à côte sur le grand pont, armés de tout ce qu\'ils ont. Un vieux parrain te tend un chapeau : « Ce soir, il n\'y a plus de familles. Juste la ville. »', pirate: 'Le Néant s\'ouvre au milieu de la mer des Caraïbes. Pirates, corsaires, marines anglaise, française et espagnole se retrouvent côte à côte, canons tournés vers le même trou noir. Un vieux capitaine borgne te tend une longue-vue : « Pour une fois, on est tous du même côté. Profites-en. »', apo: 'Le Néant descend sur les Terres Gâchées. Pillards, marchands, Purs, mutants et même les gens de l\'Abri 12 se retrouvent côte à côte sur le mur de Fort-Rouille. Un chef de la Horde te tend une barre à mine : « T\'as rien de mieux à faire ? Non ? Alors viens. »', space: 'Le Néant avale les étoiles une par une. La République, l\'Empire, les contrebandiers et les Gardiens de l\'Éther se retrouvent pour la première fois dans la même salle, sans se tirer dessus. Un amiral Sérak te tend un casque : « Tu pilotes, ou tu pleures ? »', fantasy: 'Le Néant descend sur Aldaron. Les cinq rois, pour la première fois, se tiennent côte à côte sur les remparts de Hautemarche. Un elfe, un nain et un orc te tendent une épée. « Il en manque un. Toi. »' })[S.uni],
  c: [['Affronter le Néant en première ligne', () => { const pw = r47Pow(), N = r47N(); if (chance(.15 + pw / 140)) { N.dead = 1; N.on = 0; fx({ happy: 30, money: EM(20000) }); S.p.fame = clamp((S.p.fame || 0) + 30); S.p.flags.r47tueur = 1; return [G('Tu plonges au cœur du Néant. Il n\'y a rien. Puis il y a toi. Tu lui fais une chose qu\'il n\'avait jamais vue : tu lui ris au nez. Le Néant se replie, se tord et disparaît. Le ciel revient. On t\'appelle désormais « Celui qui a fait reculer le Rien ».', 'Tu plonges au cœur du Néant. Il n\'y a rien. Puis il y a toi. Tu lui fais une chose qu\'il n\'avait jamais vue : tu lui ris au nez. Le Néant se replie, se tord et disparaît. Le ciel revient. On t\'appelle désormais « Celle qui a fait reculer le Rien ».'), 'big']; } fx({ health: -40, happy: -15 }); if (S.p.st.health <= 0) { die('au cœur du Néant, en lui faisant un doigt d\'honneur. Les témoins disent que ça l\'a vexé.'); return ['…', 'b']; } N.lvl = Math.max(30, N.lvl - 20); return ['Le Néant te traverse comme un courant d\'air glacé. Tu te réveilles trois jours plus tard, avec des cheveux blancs et une peur des placards. Mais il a reculé. Un peu.', 'b']; }],
    ['Soutenir la grande alliance depuis l\'arrière', () => { const N = r47N(); if (chance(.55)) { N.dead = 1; N.on = 0; fx({ happy: 18, money: EM(3000) }); S.p.fame = clamp((S.p.fame || 0) + 8); return ['Tu portes des seaux, des potions, des blessés, des sandwichs. Au bout de trois jours, l\'alliance repousse le Néant hors du monde. Ton nom est sur la liste des remerciements, entre « le boulanger » et « un chien très courageux ».', 'big']; } fx({ happy: -8 }); N.lvl = Math.max(30, N.lvl - 10); return ['L\'alliance tient, mais ne gagne pas. Le Néant recule, juste assez pour qu\'on respire. Il reviendra.', 'n']; }],
    ['Fuir le plus loin possible', () => { fx({ happy: -12 }); return ['Tu fuis. Tu regardes la bataille de loin, depuis une colline. Personne ne te le reprochera jamais. Toi, si.', 'b']; }]] });
function r47NeantYear() {
  const p = S.p; if (!p || S.dead || !R47_NUNI()) return; const N = r47N(); if (N.dead) return;
  if (!N.on) { if (p.age >= 10 && chance(.025)) { N.on = 1; N.lvl = 5; say(R47_NINTRO[S.uni], 'big', 'Le Néant'); } return; }
  N.lvl = Math.min(100, N.lvl + rnd(1, 4));
  if (chance(.3)) say(pickFresh(R47_NNEWS[S.uni], 'n47_' + S.uni), 'n', 'Le Néant');
  if (p.prison) return;
  if (N.lvl >= 55 && p.age >= 18 && !p.flags.r47fin && chance(.3)) { p.flags.r47fin = 1; queue('r47_final'); return; }
  if (p.age >= 12 && chance(.1)) queue('r47_fissure');
}

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead) return;
  r47PortalYear(); r47NeantYear();
  if (p.prison) return;
  if (r47Hero()) {
    r47AcoYear(); r47ChasYear();
    if (!p.hero && p.age >= 18 && p.age <= 65 && p.flags.r37pow === 0 && chance(.006)) queue('r47_tardif');
    else if (!p.hero && p.age >= 6 && chance(.14)) queue(pick(R47_DAILY));
  }
})(crimeYear);

/* ---------- L'onglet : une fiche pour les sans-pouvoir et les voyageurs ---------- */
r43Info = (orig => function () {
  const h = orig.apply(this, arguments), p = S.p, N = S.neant, extra = [];
  if (p.portal && !p.portal.closed) extra.push(kv('Venu·e d\'un autre monde', esc(p.portal.type === 'retour' ? 'Le portail se rouvrira peut-être' : 'Le portail s\'est refermé')));
  if (N && N.on && !N.dead && R47_NUNI()) extra.push(barKV(`Le Néant (${N.lvl}/100)`, N.lvl, '--bad'));
  if (N && N.dead) extra.push(kv('Le Néant', 'Repoussé hors du monde'));
  if (!extra.length) return h;
  return h + `<div class="card kv">${extra.join('')}</div>`;
})(r43Info);
