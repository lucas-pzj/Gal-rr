/* ===== GALÈRE v5.69 — nouvelles activités : sorties, plans foireux, loisirs, réseaux sociaux (adaptées à chaque époque) ===== */
ACT_CATS.splice(ACT_CATS.findIndex(c => c[0] === 'fun') + 1, 0, ['foireux', 'Plans foireux'], ['loisirs', 'Loisirs'], ['reseaux', 'Réseaux sociaux']);
const a2Y = () => yearNow();
const a2Pay = k => pay(EM(k), `Ça coûte ${fmt(EM(k))}. Tu n'as pas ça.`);
const a2Fol = () => { const f = S.p.flags; f.rsUse = 1; return f.rsFol = f.rsFol || 0; };
const a2Gain = n => { const f = S.p.flags; f.rsFol = Math.max(0, (f.rsFol || 0) + n); if (S.p.inf && n > 0) S.p.inf.fol = (S.p.inf.fol || 0) + Math.round(n / 2); return f.rsFol; };
const a2Num = n => n.toLocaleString('fr-FR');
const a2Friend = () => (rels('friend').sort((a, b) => b.rel - a.rel)[0] || null);
const a2Net = () => a2Y() >= 2010 ? 'les réseaux' : 'Internet';

/* ================= SORTIES & SOIRÉES ================= */
ACTIVITIES.push(
  { id: 'a2_boite', cat: 'fun', ic: 'disco', from: 1600, n: () => a2Y() < 1800 ? 'Bal masqué' : a2Y() < 1920 ? 'Bal musette' : a2Y() < 1960 ? 'Dancing' : 'Boîte de nuit', d: 'Danser, draguer, finir dehors', w: 'free', ...ageReq(16), run: () => {
    if (lim('a2_boite', 3)) return ['Tes pieds refusent de danser une fois de plus cette année.', 'x'];
    const e = a2Pay(25); if (e) return [e, 'x'];
    queue('a2_boite'); return ['', 'q'];
  } },
  { id: 'a2_fest', cat: 'fun', ic: 'ticket', n: () => a2Y() >= 1969 ? 'Festival de musique' : a2Y() >= 1850 ? 'Fête foraine' : 'Foire', d: 'Musique, boue et souvenirs flous', w: 'free', ...ageReq(10), run: () => {
    if (lim('a2_fest', 2)) return ['Tu as eu ta dose de foule pour cette année.', 'x'];
    const e = a2Pay(a2Y() >= 1969 ? 120 : 15); if (e) return [e, 'x'];
    const y = a2Y();
    if (chance(.15)) { fx({ health: -5, happy: -2 }); return [y >= 1969 ? 'Trois jours sous la pluie. Ta tente s\'est envolée, tes bottes sont restées dans la boue, et tu as attrapé une angine.' : y >= 1850 ? 'Tu as fait quatre tours de chenille après une gaufre. La gaufre est ressortie au troisième.' : 'Un montreur d\'ours t\'a volé ta bourse pendant que tu regardais l\'ours. L\'ours avait l\'air complice.', 'b']; }
    fx({ happy: rnd(6, 12), health: -rnd(0, 3) });
    return [y >= 1969 ? pick(['Tu as dansé devant la grande scène à 3 h du matin avec 40 000 inconnus. Tu les aimes tous.', 'Tu as perdu tes potes le premier soir et tu les as retrouvés le dernier. Entre-temps, tu t\'es fait d\'autres potes.', 'Bracelet de festival au poignet pendant six mois. Tu refuses de le couper.']) : y >= 1850 ? pick(['Tu as gagné une peluche géante au tir à la carabine. Tu as dû la porter toute la soirée.', 'Barbe à papa, auto-tamponneuses et train fantôme. Tu as crié comme un·e enfant.']) : pick(['Jongleurs, cracheurs de feu et un marchand qui vendait une potion contre tout. Tu en as acheté deux.', 'Tu as vu un veau à deux têtes. Personne ne t\'a cru·e en rentrant.']), 'g'];
  } },
  { id: 'a2_resto', cat: 'fun', ic: 'glass', from: 1500, n: () => a2Y() < 1780 ? 'Festin à l\'auberge' : 'Resto chic', d: 'Bien manger, payer cher', w: 'free', ...ageReq(16), run: () => {
    if (lim('a2_resto', 3)) return ['Ton estomac et ton compte en banque demandent une pause.', 'x'];
    queue('a2_resto'); return ['', 'q'];
  } },
  { id: 'a2_karaoke', cat: 'fun', ic: 'mic', from: 1985, n: 'Karaoké', d: 'Chanter faux devant tout le monde', w: 'free', ...ageReq(12), run: () => {
    if (lim('a2_karaoke', 3)) return ['Ta voix est cassée. Tes amis sont soulagés.', 'x'];
    const x = R();
    if (x < .25) { fx({ happy: -4 }); return [pick(['Tu as choisi une chanson de Céline Dion. Tu n\'avais pas la voix de Céline Dion. Le silence à la fin était terrible.', 'Les paroles défilaient trop vite. Tu as inventé un couplet entier. Personne n\'a applaudi.']), 'b']; }
    if (x < .35 && a2Y() >= 2010) { fx({ happy: 3 }); a2Fol(); a2Gain(rnd(50, 400)); return ['Quelqu\'un a filmé ta prestation et l\'a postée. Elle tourne. Tu es « la personne qui hurle sur du Johnny ».', 'n']; }
    fx({ happy: rnd(5, 10) }); return [pick(['Tu as fait un duo avec un·e inconnu·e. Vous avez fini en larmes dans les bras l\'un de l\'autre.', 'Le bar entier a repris le refrain avec toi. Tu as vécu ta minute de star.', 'Tu as chanté Les Lacs du Connemara. Tout le monde s\'est levé. C\'est la loi.']), 'g'];
  } },
  { id: 'a2_fete', cat: 'fun', ic: 'home', n: () => a2Y() < 1800 ? 'Donner un banquet chez toi' : a2Y() < 1960 ? 'Recevoir chez toi' : 'Organiser une soirée chez toi', d: 'Inviter du monde, prier pour l\'appart', w: 'free', ok: p => p.age >= 16 && !p.prison, why: () => 'Dès 16 ans', run: () => {
    if (lim('a2_fete', 2)) return ['Tes voisins ont encore les nerfs de la dernière fois.', 'x'];
    const e = a2Pay(60); if (e) return [e, 'x'];
    queue('a2_fete'); return ['', 'q'];
  } }
);

ev({ id: 'a2_boite', title: 'Devant l\'entrée',
  t: () => a2Y() >= 1960 ? 'Devant la boîte, le videur te regarde de haut en bas. Longtemps. « Pas ce soir. » Derrière toi, la file ricane.' : 'À l\'entrée du bal, le maître de cérémonie détaille ta tenue. Il fronce un sourcil. « Ce n\'est pas une tenue convenable. »',
  c: [
    ['Insister poliment', () => { if (chance(.35)) { fx({ happy: 8 }); if (!partner() && chance(.3)) queue('date_app'); return ['Il soupire et te laisse passer. À l\'intérieur, tu danses comme si ta vie en dépendait.', 'g']; } fx({ happy: -5 }); return [a2Y() >= 1960 ? 'Il ne bouge pas. Tu rentres à pied à 1 h du matin en mangeant un kebab tout·e seul·e.' : 'On te reconduit à la porte. Tu entends la musique depuis la rue toute la soirée.', 'b']; }],
    [() => `Glisser un billet (${fmt(EM(50))})`, () => { const e = a2Pay(50); if (e) return [e, 'x']; fx({ happy: 10, health: -2 }); if (!partner() && chance(.35)) queue('date_app'); return [a2Y() >= 1960 ? 'Le billet disparaît. Toi aussi, à l\'intérieur, jusqu\'à 6 h du matin. Tu as dansé sur une enceinte.' : 'La pièce disparaît dans sa poche. Tu valses toute la nuit, et quelqu\'un te dit que tu as « une belle allure ».', 'g']; }],
    ['Faire un scandale', () => { if (chance(.4)) { fx({ health: -8, happy: -6 }); return [a2Y() >= 1960 ? 'Le videur t\'a soulevé·e comme un sac de linge et posé·e sur le trottoir. Sans douceur.' : 'Deux laquais t\'ont jeté·e dans le caniveau. Ta perruque, elle, est restée à l\'intérieur.', 'b']; } fx({ happy: 2 }); return ['Tu as hurlé tellement fort qu\'on t\'a laissé passer pour avoir la paix. Victoire par K.-O. sonore.', 'n']; }],
    ['Aller ailleurs', () => { fx({ happy: 4 }); return ['Tu finis dans un petit bar où il n\'y a personne. C\'était finalement la meilleure soirée de l\'année.', 'g']; }]
  ] });

ev({ id: 'a2_resto', title: 'L\'addition',
  init: () => ({ bill: EM(rnd(80, 220)) }),
  t: (s, c) => a2Y() < 1780 ? `Le festin était royal : chapon, pâté en croûte et trois pichets de vin. L'aubergiste pose l'ardoise devant toi : ${fmt(c.bill)}.` : `Le chef est passé à ta table, tu as eu des petites assiettes avec des points de sauce dessus. L'addition arrive : ${fmt(c.bill)}.`,
  c: [
    ['Payer avec le sourire', (s, c) => { if (S.p.age >= 18 && S.p.money < c.bill) { fx({ happy: -6 }); return ['Carte refusée. Devant tout le monde. Tu appelles un·e ami·e pour venir payer. Tu lui dois une vie.', 'b']; } fx({ money: -c.bill, happy: rnd(5, 9), health: 1 }); return ['Tu as payé. C\'était délicieux. Tu manges des pâtes jusqu\'à la fin du mois, mais quel souvenir.', 'g']; }],
    ['Partir sans payer', (s, c) => { if (chance(.45)) { const f = Math.round(c.bill * 2); fx({ money: -f, happy: -6 }); return [a2Y() < 1780 ? `L'aubergiste t'a rattrapé·e avec un gourdin. Tu as payé le double : ${fmt(f)}, plus une bosse.` : `Le serveur t'a rattrapé·e au feu rouge. Police, plainte, amende : ${fmt(f)} au total.`, 'b']; } fx({ happy: 6 }); return ['Tu as couru comme jamais. Le meilleur repas de ta vie, et il était gratuit. Tu ne pourras plus jamais passer dans cette rue.', 'g']; }],
    ['Proposer de faire la vaisselle', () => { fx({ happy: -2, health: -1 }); return ['Le patron a éclaté de rire, puis il t\'a tendu un tablier. Quatre heures de plonge. Tu connais maintenant tous les secrets de la cuisine. Tu ne mangeras plus jamais là.', 'n']; }]
  ] });

ev({ id: 'a2_fete', title: 'La soirée chez toi',
  t: () => a2Y() < 1960 ? 'Minuit passé, on chante à tue-tête chez toi. On frappe : c\'est le voisin, en chemise de nuit, avec une bougie. Il menace d\'aller chercher le guet.' : 'Il est 1 h du matin. Trente personnes chez toi, dont vingt que tu ne connais pas. On sonne : c\'est le voisin, en caleçon. « J\'appelle les flics. »',
  c: [
    ['Baisser la musique', () => { fx({ happy: 3 }); return ['La soirée continue en chuchotant. Ça devient une soirée chuchotée. C\'était étonnamment cool.', 'n']; }],
    ['Inviter le voisin', () => { if (chance(.6)) { fx({ happy: 10 }); return ['Le voisin est revenu en jean avec une bouteille. À 4 h, il dansait sur ta table. Vous êtes amis maintenant.', 'g']; } fx({ happy: -3 }); return ['Le voisin est entré, a mangé tout le buffet et a dragué ta grand-mère. Il est parti à 5 h.', 'n']; }],
    ['Monter le son', () => { if (chance(.5)) { const f = EM(135); fx({ money: -f, happy: -4 }); return [a2Y() < 1960 ? `Le guet est venu. Tapage nocturne : ${fmt(f)} d'amende et tous tes invités dispersés dans la rue.` : `La police est venue. Tapage nocturne : ${fmt(f)} d'amende, et un invité a vomi sur la voiture de patrouille.`, 'b']; } fx({ happy: 9, health: -3 }); return ['Le voisin a abandonné. Légende. Ta soirée est encore racontée dans le quartier.', 'g']; }]
  ] });

/* ================= PLANS FOIREUX ================= */
ACTIVITIES.push(
  { id: 'a2_pari', cat: 'foireux', ic: 'dice', n: 'Pari débile avec les potes', d: 'Gagner le respect, perdre ta dignité', w: 'both', ...ageReq(10), run: () => {
    if (lim('a2_pari', 3)) return ['Plus personne ne veut parier avec toi cette année.', 'x'];
    const y = a2Y(), x = R();
    const dares = y >= 1950 ? ['manger un piment entier', 'boire un litre de lait d\'un coup', 'sauter dans la fontaine de la mairie', 'aller au boulot en pyjama'] : y >= 1500 ? ['manger un oignon cru comme une pomme', 'sauter dans l\'abreuvoir des chevaux', 'sonner les cloches de l\'église à minuit'] : ['manger un ver vivant', 'traverser la rivière à la nage en hiver', 'voler un œuf sous une oie'];
    const d = pick(dares);
    if (x < .3) { fx({ health: -rnd(3, 8), happy: -3 }); return [`Pari : ${d}. Tu l'as fait. Ton corps, lui, n'était pas d'accord. Tu as passé la soirée malade.`, 'b']; }
    if (x < .45) { fx({ happy: -4 }); return [`Pari : ${d}. Au dernier moment, tu t'es dégonflé·e. On t'appellera « la poule » pendant des années.`, 'n']; }
    fx({ happy: rnd(5, 9) }); const f = a2Friend(); if (f) f.rel = clamp(f.rel + 5);
    return [`Pari : ${d}. Tu l'as fait sans broncher. Tes potes t'ont porté·e en triomphe. Tu es une légende locale.`, 'g'];
  } },
  { id: 'a2_incruste', cat: 'foireux', ic: 'heart', n: 'T\'incruster à un mariage', d: 'Buffet gratuit, risque maximal', w: 'free', ...ageReq(16), run: () => {
    if (lim('a2_incruste', 1)) return ['Tout le monde commence à reconnaître ta tête dans les mariages.', 'x'];
    queue('a2_incruste'); return ['', 'q'];
  } },
  { id: 'a2_mlm', cat: 'foireux', ic: 'trend', from: 1950, n: () => a2Y() >= 2015 ? 'Business en ligne « 100 % passif »' : 'Vente à domicile pyramidale', d: 'Devenir riche, ou presque pas', w: 'free', ...ageReq(18), run: () => {
    if (lim('a2_mlm', 1)) return ['Ton « mentor » ne répond plus à tes messages.', 'x'];
    queue('a2_mlm'); return ['', 'q'];
  } },
  { id: 'a2_broc', cat: 'foireux', ic: 'bag', from: 1850, n: () => a2Y() >= 1960 ? 'Chiner au vide-grenier' : 'Fouiller chez le chiffonnier', d: 'Trouver un trésor parmi les vieilleries', w: 'free', ...ageReq(10), run: () => {
    if (lim('a2_broc', 3)) return ['Tu as déjà fouillé tous les cartons de la région.', 'x'];
    const e = a2Pay(10); if (e) return [e, 'x'];
    const x = R();
    if (x < .04) { const g = EM(rnd(4000, 15000)); fx({ money: g, happy: 20 }); return [a2Y() >= 1960 ? `Un vieux tableau à 2 € avec un cadre moche. Un expert l'a estimé : ${fmt(g)}. Tu as revendu le cadre aussi.` : `Une vieille montre au fond d'un carton. Elle est en or. Tu la revends ${fmt(g)}.`, 'g']; }
    if (x < .25) { const g = EM(rnd(40, 200)); fx({ money: g, happy: 5 }); return [`Tu as acheté un lot de vieux bidules et tu les as revendus ${fmt(g)}. Business.`, 'g']; }
    fx({ happy: rnd(1, 3) }); return [pick(a2Y() >= 1960 ? ['Tu as acheté une lampe en forme de canard. Elle ne marche pas. Tu l\'adores.', 'Tu repars avec une cassette VHS d\'aérobic et un service à fondue incomplet.', 'Tu as négocié un pot de fleurs de 3 € à 2,50 €. Tu te sens comme un loup de Wall Street.'] : ['Tu repars avec une bottine dépareillée et un chapeau qui sent le chien mouillé.', 'Tu as acheté un portrait d\'un inconnu moustachu. Tu l\'accroches chez toi. Il te juge.']), 'n'];
  } },
  { id: 'a2_pale', cat: 'foireux', ic: 'pill', n: 'Te faire porter pâle', d: 'Un jour de repos volé', w: 'free', ok: p => p.age >= 16 && !!p.job && !p.job.paused, why: () => 'Il te faut un travail', run: () => {
    if (lim('a2_pale', 2)) return ['Ton patron commence à trouver que tu as une santé très fragile.', 'x'];
    const p = S.p, y = a2Y();
    if (chance(y >= 2010 ? .3 : .15)) { p.job.perf = clamp(p.job.perf - 15); fx({ happy: -6 }); return [y >= 2010 ? 'Tu as posté une story à la plage avec « journée parfaite ☀️ ». Ton patron te suit. Retour au boulot très, très gênant.' : 'Ton patron t\'a croisé·e au marché, en pleine forme, avec un panier de fraises. Il n\'a rien dit. Son regard a tout dit.', 'b']; }
    fx({ happy: rnd(6, 10), health: 2 }); return [pick(['Tu as dormi jusqu\'à midi et regardé des émissions débiles. Une journée de rêve.', 'Tu as pris ta voix la plus mourante au téléphone. Puis tu as passé la journée en terrasse.']), 'g'];
  } }
);

ev({ id: 'a2_incruste', title: 'Le mariage des inconnus',
  t: () => `Tu es au mariage de deux personnes que tu n'as jamais vues. Buffet à volonté. Puis une tante s'approche, un verre à la main : « Et vous, vous êtes du côté de qui ? »`,
  c: [
    [() => G('« Le cousin du marié »', '« La cousine du marié »'), () => { if (chance(.55)) { fx({ happy: 10, health: -1 }); return ['La tante hoche la tête. Tu as mangé trois parts de pièce montée, dansé la chenille et fini dans la photo de groupe.', 'g']; } fx({ happy: -6 }); return ['« Le marié est fils unique et n\'a pas de cousins. » Silence. Le père de la mariée te raccompagne à la sortie, une main sur l\'épaule.', 'b']; }],
    ['Prendre le micro pour un discours', () => { if (chance(.4)) { fx({ happy: 14 }); return ['Ton discours sur « l\'amour qui triomphe de tout » a fait pleurer toute la salle. La mariée t\'a serré·e dans ses bras. Personne ne sait qui tu es.', 'g']; } fx({ happy: -8 }); return ['Tu as appelé la mariée par le mauvais prénom. Trois fois. On t\'a sorti·e par la cuisine.', 'b']; }],
    ['Avouer et proposer d\'aider', () => { fx({ happy: 5 }); return ['La tante éclate de rire et te met au service du vin. Tu as passé une super soirée en travaillant gratuitement.', 'n']; }]
  ] });

ev({ id: 'a2_mlm', title: 'L\'opportunité de ta vie',
  t: () => a2Y() >= 2015 ? `Un ancien camarade de classe t'écrit : « Salut ! Ça te dirait d'être ton propre patron ? » Il faut acheter un « pack de démarrage » à ${fmt(EM(500))} et recruter des gens. Il conduit une voiture de location qu'il dit être la sienne.` : `Une voisine t'invite à une « réunion » chez elle. Il faut acheter un stock de boîtes en plastique pour ${fmt(EM(500))} et organiser à ton tour des réunions chez toi.`,
  c: [
    ['Investir et recruter ta famille', () => { const e = a2Pay(500); if (e) return [e, 'x']; rels('parent|sib|famille').forEach(r => r.rel = clamp(r.rel - 6)); if (chance(.15)) { const g = EM(rnd(1500, 4000)); fx({ money: g, happy: 8 }); return [`Contre toute attente, ça marche ! Tu as gagné ${fmt(g)}. Ta famille ne te parle plus, mais tu as un badge « Diamant ».`, 'g']; } fx({ happy: -8 }); return ['Tu as vendu deux produits, les deux à ta mère. Il te reste 300 articles dans le garage. Toute ta famille te bloque.', 'b']; }],
    ['Lui demander combien il gagne vraiment', () => { fx({ happy: 3, smarts: 1 }); return ['Il met longtemps à répondre. « C\'est pas une question d\'argent, c\'est un état d\'esprit. » Ah. D\'accord.', 'n']; }],
    ['Le bloquer', () => { fx({ happy: 2 }); return ['Bloqué. Une semaine plus tard, il t\'écrit depuis un autre compte. Tu le bloques encore.', 'n']; }]
  ] });

/* ================= LOISIRS ================= */
ACTIVITIES.push(
  { id: 'a2_cuisine', cat: 'loisirs', ic: 'fire', n: 'Cuisiner pour tes proches', d: 'Régaler, ou empoisonner', w: 'free', ...ageReq(10), run: () => {
    if (lim('a2_cuisine', 3)) return ['Tes proches ont demandé un peu de répit.', 'x'];
    const y = a2Y(), dish = y >= 1980 ? pick(['des lasagnes maison', 'un poulet basquaise', 'un tajine', 'des burgers maison']) : y >= 1800 ? pick(['un pot-au-feu', 'une blanquette', 'un gratin dauphinois']) : y >= 500 ? pick(['un ragoût de mouton', 'une soupe aux choux', 'un pâté de lapin']) : pick(['un cuissot de cerf rôti', 'une bouillie d\'épeautre']);
    const p = S.p, sk = (p.flags.cuis = (p.flags.cuis || 0) + 1);
    if (chance(Math.max(.05, .3 - sk * .03))) { fx({ happy: -4 }); rels('parent|sib|lover|spouse|friend').slice(0, 3).forEach(r => r.rel = clamp(r.rel - 2)); return [`Tu as fait ${dish}. C'était cramé dessous et cru dessus. Tout le monde a « bien mangé » par politesse. Puis tout le monde a été malade.`, 'b']; }
    fx({ happy: rnd(4, 8) }); rels('parent|sib|lover|spouse|friend').slice(0, 3).forEach(r => r.rel = clamp(r.rel + 3));
    return [sk > 6 ? `Tu as fait ${dish}. C'est devenu ta spécialité, une légende familiale. On te la réclame à chaque occasion.` : `Tu as fait ${dish}. Tout le monde s'est resservi. Quelqu'un a même demandé la recette.`, 'g'];
  } },
  { id: 'a2_jardin', cat: 'loisirs', ic: 'leaf', n: 'Jardiner', d: 'Calme, terre sous les ongles', w: 'free', ...ageReq(6), run: () => {
    if (lim('a2_jardin', 3)) return ['Ton jardin n\'a plus besoin de toi pour l\'instant.', 'x'];
    if (chance(.2)) { fx({ happy: -3 }); return [pick(['Les limaces ont mangé toutes tes salades en une nuit. Tu as perdu la guerre.', 'Tes tomates ont attrapé une maladie. Tu les as soignées comme tes enfants. Elles sont mortes quand même.']), 'b']; }
    fx({ happy: rnd(3, 6), health: rnd(1, 3) });
    return [pick(['Tu as fait pousser une courgette de cinq kilos. Tu la montres à tout le monde comme un trophée.', 'Une heure à arracher les mauvaises herbes. Ton dos crie, ton esprit est zen.', 'Tu parles à tes plantes. Tes plantes ne répondent pas. C\'est ça qui est bien.']), 'g'];
  } },
  { id: 'a2_peche', cat: 'loisirs', ic: 'boat', n: 'Aller à la pêche', d: 'Silence, patience, moustiques', w: 'free', ...ageReq(6), run: () => {
    if (lim('a2_peche', 3)) return ['Les poissons ont prévenu leurs copains. Plus rien ne mord.', 'x'];
    const x = R();
    if (x < .1) { fx({ happy: 10 }); return ['Un brochet énorme ! Tu l\'as pris en photo sous tous les angles. À chaque fois que tu racontes l\'histoire, il grandit de dix centimètres.', 'g']; }
    if (x < .25) { fx({ happy: -2 }); return ['Tu es tombé·e dans l\'eau en voulant récupérer ton hameçon dans un arbre. Seul témoin : un héron, qui avait l\'air de se moquer de toi.', 'b']; }
    fx({ happy: rnd(3, 6) }); return [pick(['Six heures au bord de l\'eau. Rien pris. Journée parfaite.', 'Tu as attrapé une vieille botte, puis un petit gardon. Tu l\'as relâché par pitié.', 'Un vieux pêcheur t\'a raconté sa vie. Elle était passionnante.']), 'g'];
  } },
  { id: 'a2_jeux', cat: 'loisirs', ic: 'dice', n: () => a2Y() >= 1935 ? 'Soirée jeux de société' : a2Y() >= 1400 ? 'Partie de cartes' : 'Partie de dés', d: 'Amitiés mises à rude épreuve', w: 'free', ...ageReq(8), run: () => {
    if (lim('a2_jeux', 3)) return ['Plus personne ne veut jouer avec toi cette année.', 'x'];
    queue('a2_jeux'); return ['', 'q'];
  } },
  { id: 'a2_rando', cat: 'loisirs', ic: 'sun', n: () => a2Y() >= 1850 ? 'Randonnée' : 'Marche dans les montagnes', d: 'Nature, ampoules, panorama', w: 'free', ...ageReq(10), run: () => {
    if (lim('a2_rando', 2)) return ['Tes ampoules ont des ampoules. Repos.', 'x'];
    if (chance(.6)) { fx({ health: rnd(3, 6), happy: rnd(4, 8) }); return [pick(['Après quatre heures de montée, la vue au sommet t\'a coupé le souffle. Enfin, c\'est surtout la montée.', 'Tu as croisé un chamois, puis une marmotte, puis un randonneur en sandales. Les trois t\'ont regardé·e de la même façon.']), 'g']; }
    queue('a2_rando'); return ['', 'q'];
  } }
);

ev({ id: 'a2_jeux', title: 'La partie qui dégénère',
  t: () => a2Y() >= 1935 ? 'Troisième heure de Monopoly. Ton beau-frère a quatre hôtels et un sourire insupportable. Tu le vois prendre un billet dans la banque.' : 'La partie dure depuis des heures. Ton adversaire gagne toujours. Tu le vois cacher une carte dans sa manche.',
  c: [
    ['L\'accuser devant tout le monde', () => { if (chance(.5)) { fx({ happy: 6 }); return ['Il nie, puis un billet tombe de sa manche. Tout le monde le hue. Justice est faite.', 'g']; } fx({ happy: -5 }); return ['Il a juré sur sa mère. Tout le monde l\'a cru. C\'est toi le paranoïaque de la soirée.', 'b']; }],
    ['Tricher aussi', () => { if (chance(.5)) { fx({ happy: 8 }); return ['Vous trichez tous les deux en vous regardant dans les yeux. Tu gagnes. Il ne peut rien dire.', 'g']; } fx({ happy: -4 }); return ['Pris·e la main dans le sac. Le tricheur t\'accuse de tricher. L\'ironie est totale.', 'b']; }],
    ['Renverser le plateau', () => { fx({ happy: 4 }); rels('sib|friend|famille').slice(0, 2).forEach(r => r.rel = clamp(r.rel - 4)); return ['Les petites maisons volent dans toute la pièce. On en retrouvera encore sous le canapé dans dix ans. Plus de jeux de société en famille.', 'n']; }]
  ] });

ev({ id: 'a2_rando', title: 'Perdu·e en montagne',
  t: () => `Le sentier a disparu. Le brouillard tombe, la nuit aussi. ${a2Y() >= 2000 ? 'Il te reste 8 % de batterie.' : 'Tu n\'as plus qu\'un bout de pain et une gourde à moitié vide.'}`,
  c: [
    ['Suivre la rivière', () => { if (chance(.65)) { fx({ happy: 5, health: -2 }); return ['La rivière t\'a mené·e à un village. Un berger t\'a offert une soupe. Meilleure soupe de ta vie.', 'g']; } fx({ health: -10, happy: -4 }); return ['Tu as glissé sur un rocher mouillé. Cheville tordue. Tu es redescendu·e à cloche-pied pendant trois heures.', 'b']; }],
    ['Appeler les secours', () => { fx({ happy: -3 }); return ['Hélicoptère. Les secouristes sont gentils mais te regardent comme quelqu\'un qui est parti en baskets. Tu étais parti·e en baskets.', 'n']; }, () => a2Y() >= 1990],
    ['Dormir sur place', () => { if (chance(.5)) { fx({ happy: 6, health: -3 }); return ['Tu as dormi sous un rocher en grelottant. Au réveil, un lever de soleil incroyable. Tu as compris le sens de la vie, puis tu l\'as oublié.', 'g']; } fx({ health: -8 }); return ['Nuit glaciale. Tu as attrapé une bronchite et une grosse frayeur à cause d\'un bruit qui était sans doute un sanglier.', 'b']; }]
  ] });

/* ================= RÉSEAUX SOCIAUX ================= */
ACTIVITIES.push(
  { id: 'a2_post', cat: 'reseaux', ic: 'chat', from: 1997, n: () => a2Y() >= 2010 ? 'Poster une story' : a2Y() >= 2003 ? 'Poster sur ton blog' : 'Poster sur un forum', d: 'Abonnés, buzz ou bad buzz', w: 'free', ...ageReq(11), run: () => {
    if (lim('a2_post', 6)) return ['Même ta mère a arrêté de liker. Pause.', 'x'];
    const p = S.p, f0 = a2Fol(), x = R(), y = a2Y();
    if (x < .06) { const n = a2Num(a2Gain(rnd(5000, 60000))); fx({ happy: 15 }); p.fame = Math.min(100, (p.fame || 0) + 4); return [y >= 2010 ? pick([`BUZZ ! La vidéo de ton chat qui tombe du canapé est devenue virale. Te voilà à ${n} abonnés. Ton téléphone n'arrête plus de vibrer.`, `BUZZ ! Ta story où tu rates une marche est devenue virale. Te voilà à ${n} abonnés. Ton téléphone n'arrête plus de vibrer.`, `BUZZ ! Ton coup de gueule contre le prix des tacos est devenu viral. Te voilà à ${n} abonnés. Ton téléphone n'arrête plus de vibrer.`]) : `BUZZ ! Ton message a fait le tour d'Internet. Te voilà à ${n} lecteurs. Ta boîte mail déborde.`, 'g']; }
    if (x < .18) { a2Gain(-Math.round(f0 * .2)); fx({ happy: -8 }); rels('parent').forEach(r => r.rel = clamp(r.rel - 3)); return [pick([y >= 2010 ? 'Bad buzz. Ton post a été mal compris, puis capturé, puis partagé. Ton nom est en tendance. Pour de mauvaises raisons.' : 'Bad buzz. Ton message a été mal compris, puis copié, puis partagé. Tout le forum te tombe dessus.', 'Tu as posté un truc à 3 h du matin. Tu n\'aurais pas dû. Même ta tante a commenté « on en parle en famille ».']), 'b']; }
    a2Gain(rnd(3, 40)); fx({ happy: rnd(1, 4) });
    return [pick(['Une photo de ton assiette. Quatre likes, dont ta grand-mère.', 'Un selfie avec un filtre chien. Classique, efficace.', 'Une citation inspirante sur fond de coucher de soleil. Tu te sens profond·e.', 'Tu as posté ton avis sur un film. Trois personnes ne sont pas d\'accord, avec beaucoup d\'énergie.']), 'n'];
  } },
  { id: 'a2_live', cat: 'reseaux', ic: 'film', from: 2016, n: 'Lancer un live', d: 'En direct, sans filet', w: 'free', ...ageReq(13), run: () => {
    if (lim('a2_live', 3)) return ['Ton téléphone a chauffé à 80 °C. Pause.', 'x'];
    a2Fol(); queue('a2_live'); return ['', 'q'];
  } },
  { id: 'a2_defi', cat: 'reseaux', ic: 'bolt', from: 2014, n: 'Faire un challenge viral', d: 'Le défi à la mode, avec ou sans tes os', w: 'free', ...ageReq(12), run: () => {
    if (lim('a2_defi', 2)) return ['Tu as déjà fait assez de défis débiles cette année.', 'x'];
    a2Fol(); const d = pick(['le défi du seau d\'eau glacée', 'le défi de la cuillère de cannelle', 'le défi du mannequin immobile', 'le défi de danse à la mode', 'le défi de sauter par-dessus une poubelle']);
    if (chance(.25)) { fx({ health: -rnd(5, 12), happy: -3 }); a2Gain(rnd(100, 2000)); return [`Tu as fait ${d}. Tu as fini aux urgences, et ta chute a fait plus de vues que tous les autres. Petite victoire.`, 'b']; }
    a2Gain(rnd(20, 500)); fx({ happy: rnd(4, 8) }); return [`Tu as fait ${d}. Tu as nommé trois potes. Aucun ne l'a fait. Traîtres.`, 'g'];
  } },
  { id: 'a2_clash', cat: 'reseaux', ic: 'pen', from: 1700, n: () => a2Y() >= 2006 ? 'Clasher en commentaires' : a2Y() >= 1995 ? 'Clasher sur un forum' : 'Écrire au courrier des lecteurs', d: 'Avoir raison contre des inconnus', w: 'free', ...ageReq(12), run: () => {
    if (lim('a2_clash', 3)) return ['Tu as assez débattu avec des inconnus cette année.', 'x'];
    if (a2Y() >= 1995) a2Fol(); queue('a2_clash'); return ['', 'q'];
  } },
  { id: 'a2_stalk', cat: 'reseaux', ic: 'eye', from: 2006, n: 'Stalker ton ex', d: 'Une très mauvaise idée', w: 'free', ok: p => p.age >= 13 && rels('ex').length > 0, why: () => 'Il te faut un·e ex', run: () => {
    if (lim('a2_stalk', 2)) return ['Ça suffit. Pose ce téléphone.', 'x'];
    const r = rels('ex').sort((a, b) => b.rel - a.rel)[0]; a2Fol(); queue('a2_stalk', { n: r.first, g: r.gender, id: r.id }); return ['', 'q'];
  } }
);

ev({ id: 'a2_live', title: 'En direct',
  init: () => ({ v: rnd(12, 900) }),
  t: (s, c) => `Tu es en live devant ${c.v} personnes. Dans le chat, quelqu'un écrit en majuscules : « FAIS UN TRUC DE FOU ». Tout le monde reprend.`,
  c: [
    ['Manger une cuillère de wasabi', (s, c) => { fx({ health: -2, happy: 6 }); const n = a2Gain(rnd(50, 600)); return [`Tes yeux ont pleuré pendant dix minutes. Le chat a adoré. Te voilà à ${a2Num(n)} abonnés.`, 'g']; }],
    ['Appeler ton ex en direct', () => { if (chance(.4)) { fx({ happy: 8 }); a2Gain(rnd(500, 3000)); return ['Ton ex a décroché, compris la situation et t\'a clashé en direct. Le live a fait 40 000 vues. Ta dignité, zéro.', 'n']; } fx({ happy: -6 }); a2Gain(rnd(20, 100)); return ['Ça a sonné dans le vide pendant une minute. Le chat a écrit « malaise » 300 fois.', 'b']; }],
    ['Couper le live', () => { fx({ happy: -1 }); return ['Tu coupes. Le lendemain, quelqu\'un a fait une compilation de tes silences gênés. Elle a plus de vues que ton live.', 'n']; }]
  ] });

ev({ id: 'a2_clash', title: 'Le clash',
  init: () => ({ n: npc(null, 25, 70).first }),
  t: (s, c) => a2Y() >= 1995 ? `Un certain « ${c.n + rnd(60, 99)} » a écrit une énormité sur un sujet que tu connais. Il a tort. Complètement tort. Il est 2 h du matin.` : `Un monsieur ${c.n} a publié dans le journal une lettre pleine d'âneries. Ta plume te démange.`,
  c: [
    ['Écrire un pavé argumenté', () => { if (chance(.5)) { fx({ happy: 7, smarts: 1 }); if (a2Y() >= 1995) a2Gain(rnd(5, 60)); return [a2Y() >= 1995 ? 'Ton pavé a reçu 300 likes. L\'autre a supprimé son commentaire. Tu as gagné Internet pour la nuit.' : 'Le journal a publié ta réponse en première page du courrier des lecteurs. Ton père l\'a découpée et encadrée.', 'g']; } fx({ happy: -5 }); return [a2Y() >= 1995 ? 'Trois heures à écrire. Il t\'a répondu « ok boomer ». Tu ne t\'en remettras jamais.' : 'Le journal n\'a pas publié ta lettre. Mais il a publié la nouvelle lettre de ton adversaire, qui se moque de toi.', 'b']; }],
    ['L\'insulter', () => { if (chance(.35)) { fx({ happy: -6 }); a2Gain(-rnd(5, 50)); return [a2Y() >= 1995 ? 'Il a fait une capture d\'écran. Tu es maintenant l\'exemple de « ce qui ne va pas avec Internet ». Ton compte a été suspendu.' : 'Il t\'a provoqué·e en duel. Tu as présenté tes excuses par écrit, très vite.', 'b']; } fx({ happy: 4 }); return ['Ça soulage. Pas très glorieux, mais ça soulage.', 'n']; }],
    ['Laisser tomber et aller dormir', () => { fx({ happy: 2, health: 1 }); return ['Sage décision. Tu as dormi. Il a toujours tort, mais toi tu as dormi.', 'g']; }]
  ] });

ev({ id: 'a2_stalk', title: 'Le stalk',
  t: (s, c) => `Il est minuit. Tu fais défiler le profil de ${c.n}. Photos de vacances, nouvelle coupe, peut-être quelqu'un de nouveau dans sa vie… Et là, ton pouce glisse : tu viens de liker une photo d'il y a six ans.`,
  c: [
    ['Retirer le like vite fait', (s, c) => { if (chance(.5)) { fx({ happy: -2 }); return ['Retiré en une seconde. Tu ne sauras jamais s\'il y a eu une notification. Tu ne dormiras pas de la nuit.', 'n']; } fx({ happy: -6 }); return [`Trop tard. ${c.n} t'envoie : « Tu cherchais quelque chose ? 😂 ». Tu veux disparaître.`, 'b']; }],
    ['Assumer et envoyer un message', (s, c) => { const r = S.p.rels.find(x => x.id === c.id); if (r && chance(.35)) { r.rel = clamp(r.rel + 15); fx({ happy: 8 }); return [`${c.n} te répond. Vous parlez jusqu'à 3 h du matin. Ça faisait du bien. Rien de plus… pour l'instant.`, 'g']; } if (r) r.rel = clamp(r.rel - 8); fx({ happy: -5 }); return [`Vu à 0 h 14. Pas de réponse. ${c.n} t'a bloqué·e le lendemain.`, 'b']; }],
    ['Supprimer ton compte', () => { S.p.flags.rsFol = 0; fx({ happy: 3 }); return ['Compte supprimé. Plus de preuve, plus de honte. Tu repars de zéro abonné, l\'esprit libre.', 'n']; }]
  ] });

/* ---------- Les embrouilles en ligne qui tombent toutes seules ---------- */
ev({ id: 'a2_vieux_post', a: [16, 60], w: 2, from: 2008, once: true, if: () => !!S.p.flags.rsUse, title: 'Ton vieux post ressort',
  t: () => 'Quelqu\'un a retrouvé un de tes vieux posts, écrit quand tu avais 14 ans. Fautes d\'orthographe, avis très gênants, une photo avec une mèche. Ça circule.',
  c: [
    ['En rire publiquement', () => { fx({ happy: 5 }); a2Gain(rnd(20, 300)); return ['Tu as reposté avec « RIP ma mèche ». Les gens ont adoré ton autodérision.', 'g']; }],
    ['Tout supprimer en panique', () => { fx({ happy: -4 }); return ['Tu as supprimé 600 posts en une nuit. Quelqu\'un avait déjà fait des captures. Elles sont éternelles.', 'b']; }]
  ] });
ev({ id: 'a2_harcel', a: [13, 50], w: 1, from: 2006, once: true, if: () => (S.p.flags.rsFol || 0) > 500, title: 'Un compte qui te harcèle',
  t: () => 'Un compte anonyme commente toutes tes publications. Des messages méchants, tous les jours, depuis des semaines.',
  c: [
    ['Bloquer et signaler', () => { fx({ happy: 3 }); return ['Bloqué, signalé. Il revient avec deux autres comptes, puis se lasse. Tu respires enfin.', 'g']; }],
    ['Lui répondre', () => { fx({ happy: -6 }); return ['Tu lui as répondu. Il n\'attendait que ça. C\'est pire. Ne nourris pas le troll.', 'b']; }],
    ['En parler à un proche', () => { fx({ happy: 6 }); const f = a2Friend(); if (f) f.rel = clamp(f.rel + 5); return [f ? `${f.first} t'a écouté·e et t'a aidé·e à tout signaler. Ça va mieux.` : 'En parler a fait du bien. Tu n\'es pas seul·e.', 'g']; }]
  ] });
ev({ id: 'a2_ex_post', a: [16, 45], w: 1, from: 2010, once: true, if: () => !!S.p.flags.rsUse && rels('ex').length > 0, title: 'Ton ex poste sur toi',
  init: () => ({ n: rels('ex')[0].first }),
  t: (s, c) => `${c.n} a publié un long texte sur « une relation toxique ». Ton prénom n'y est pas. Mais tout le monde sait que c'est toi.`,
  c: [
    ['Répondre avec ta version', (s, c) => { if (chance(.45)) { fx({ happy: 4 }); return ['Ta version, calme et avec des captures d\'écran, a retourné l\'opinion. Les gens choisissent leur camp. Tu gagnes ce round.', 'g']; } fx({ happy: -8 }); return [`Ta réponse a eu l'air jalouse. Tout le monde est de l'avis de ${c.n}. On t'a même désabonné·e au boulot.`, 'b']; }],
    ['Ne rien dire', () => { fx({ happy: -2 }); return ['Tu n\'as rien dit. Deux semaines après, plus personne n\'en parle. Le silence, c\'est parfois la classe.', 'n']; }]
  ] });
