/* ===== GALÈRE v5.47 — toutes les activités illégales : arnaques, trafics, violence, petits délits, cyber, crimes d'époque,
   faire disparaître un proche, et cinq carrières illégales (hacker, trafiquant d'armes, faussaire, tueur à gages, pirate).
   Les mécaniques restent abstraites (choix, risques, conséquences), jamais de mode d'emploi. ===== */

/* ---------- Nouvelles qualifications pénales (peines maximales du Code pénal actuel) ---------- */
Object.assign(QUALIF, {
  'vol avec violence': 7, 'enlèvement avec demande de rançon': 30, 'meurtre': 30, 'assassinat': 99, 'tentative de meurtre': 30,
  'violences volontaires': 3, 'trafic d\'armes': 10, 'faux et usage de faux': 3, 'contrefaçon': 3, 'trafic d\'espèces protégées': 3,
  'recel': 5, 'fraude aux prestations sociales': 5, 'chantage': 5, 'incendie volontaire': 10, 'conduite sans permis': 1,
  'rodéo motorisé': 1, 'grivèlerie': .5, 'fraude dans les transports': .5, 'squat': 3, 'jeux clandestins': 3, 'travail dissimulé': 3,
  'usage de stupéfiants': 1, 'violation de sépulture': 1, 'pillage archéologique': 7, 'piraterie': 20
});

/* ---------- Familles de délits (pour ranger le menu) ---------- */
const CRIME_FAM = { vol: 'Vols', arnaque: 'Arnaques et fraudes', trafic: 'Trafics', violence: 'Violence', petit: 'Petits délits', cyber: 'Cyber', epoque: 'Crimes d\'époque' };
const FAM_OF = { fire: 'epoque', meat: 'epoque', cattle: 'vol', pick: 'vol', shop: 'vol', poach: 'epoque', salt: 'epoque', rob: 'violence', coach: 'violence', burgle: 'vol', scam: 'arnaque', fakecoin: 'arnaque', car: 'vol', tag: 'petit', insur: 'arnaque', tax: 'arnaque', hack: 'cyber' };
CRIMES.forEach(c => { c.fam = FAM_OF[c.id] || 'vol'; });

const NEW_CRIMES = [
  /* Arnaques et fraudes */
  CR('relic', 'Vendre de fausses reliques', 'Un os de poulet, une dent de saint', { fam: 'arnaque', from: 500, to: 1750, age: 14, ch: .6, g: [50, 600], h: 8, y: 2, q: 'escroquerie',
    ok: ['Tu as vendu « un cheveu de saint Jean-Baptiste ». C\'était un poil de ton chien.', 'Un pèlerin repart avec « un clou de la Vraie Croix ». Tu en as encore quarante.'],
    ko: ['Le curé a reconnu son propre os de poulet. Il était furieux, et affamé.', 'Le pèlerin a compté : c\'était le troisième « crâne de saint Pierre » de la semaine.'] }),
  CR('bonneteau', 'Tenir un bonneteau', 'Trois gobelets, une bille, des pigeons', { fam: 'arnaque', from: 1500, age: 13, ch: .65, g: [20, 300], h: 6, y: .5, q: 'escroquerie',
    ok: ['Les touristes ont perdu leur argent avec le sourire. La bille était dans ta manche.', 'Ton complice « gagne » deux fois, la foule se jette dessus. Belle journée.'],
    ko: ['Un vieux monsieur a trouvé la bille trois fois de suite. Tu n\'as pas compris non plus.', 'Ton guetteur s\'est endormi. Les agents, eux, non.'] }),
  CR('potion', 'Vendre un élixir miracle', 'Guérit tout, surtout ton compte en banque', { fam: 'arnaque', from: 1500, to: 1960, age: 15, ch: .6, g: [50, 900], h: 8, y: 2, q: 'escroquerie',
    ok: ['Ton élixir de jouvence (eau, sucre, une goutte de gnôle) se vend comme des petits pains.', 'Une dame jure que ton sirop a guéri sa goutte. Tu ne la contredis pas.'],
    ko: ['Un client a eu la colique pendant trois jours. Il revient avec ses cousins.', 'Le médecin du bourg a goûté ton élixir. Il a porté plainte et il a vomi.'] }),
  CR('ponzi', 'Monter une chaîne de Ponzi', 'Les nouveaux paient les anciens', { fam: 'arnaque', from: 1920, age: 20, ch: .4, g: [5000, 60000], h: 22, y: 8, q: 'escroquerie en bande organisée',
    ok: ['Ton « fonds à rendement garanti » attire même ton dentiste. Les premiers investisseurs sont ravis. Pour l\'instant.', 'Tu promets 20 % par mois. Personne ne pose de question. Tu encaisses.'],
    ko: ['Les nouveaux investisseurs n\'arrivent plus assez vite. Tout s\'écroule en une semaine.', 'Un retraité a fait le calcul sur un coin de nappe. Il a appelé l\'AMF.'] }),
  CR('phishing', 'Envoyer des mails de phishing', '« Votre colis est bloqué »', { fam: 'cyber', from: 2003, age: 14, ch: .55, g: [200, 3000], h: 8, y: 2, q: 'escroquerie',
    ok: ['Ton faux mail de « la Banque » a fonctionné. Des gens ont vraiment cru qu\'un prince voulait leur bien.', 'Des centaines de faux SMS « colis en attente ». Trois personnes ont mordu. C\'est suffisant.'],
    ko: ['Tu as envoyé ton mail de phishing à un enquêteur de la cyberpolice. Lui aussi a cliqué, mais pour une autre raison.', 'Ton faux site avait une faute à « Banque ». Personne n\'est tombé dedans, sauf la police.'] }),
  CR('fakecrypto', 'Lancer une cryptomonnaie bidon', 'Un logo, un influenceur, et tu disparais', { fam: 'arnaque', from: 2017, age: 18, ch: .45, g: [3000, 50000], h: 18, y: 5, q: 'escroquerie en bande organisée',
    ok: ['Le « ChienCoin » prend 4 000 % en une semaine. Tu vends tout et tu supprimes le site.', 'Un influenceur fait la promo de ton jeton. Tu encaisses, il ne sait pas encore qu\'il est complice.'],
    ko: ['Ton jeton s\'effondre en une heure. Les investisseurs ont ton adresse, et la police aussi.', 'Une chaîne YouTube spécialisée t\'a démasqué·e en direct. Deux millions de vues.'] }),
  CR('cagnotte', 'Lancer une fausse cagnotte en ligne', 'Pour une maladie que tu n\'as pas', { fam: 'arnaque', from: 2012, age: 16, ch: .55, g: [500, 8000], h: 10, y: 3, q: 'escroquerie',
    ok: ['Ta cagnotte pour « soigner ton chat » explose. Tu n\'as pas de chat.', 'Des inconnus te donnent de l\'argent avec des cœurs. Tu as un peu honte, mais pas assez.'],
    ko: ['Ton « chat malade » a été reconnu : c\'était une photo de banque d\'images. Internet ne pardonne pas.', 'Un journaliste a enquêté. Ta photo est en une, avec le mot « honteux ».'] }),
  CR('allocs', 'Frauder les allocations', 'Un enfant de plus sur le papier', { fam: 'arnaque', from: 1946, age: 18, ch: .55, g: [800, 6000], h: 8, y: 2, q: 'fraude aux prestations sociales',
    ok: ['Tu as déclaré un enfant de plus. Il s\'appelle « Kévin » et il n\'existe pas.', 'Tu touches le RSA et un salaire au noir. La paperasse ne voit rien.'],
    ko: ['Un contrôleur de la CAF a sonné. Ton enfant imaginaire n\'était pas là.', 'Un voisin jaloux t\'a dénoncé·e. La lettre recommandée arrive vite.'] }),
  CR('fakeart', 'Vendre une fausse toile de maître', 'Un « Rembrandt » de ta cuisine', { fam: 'arnaque', from: 1600, age: 18, ch: .4, g: [2000, 40000], h: 16, y: 4, q: 'faux et usage de faux',
    ok: ['Un collectionneur repart avec un « Corot inédit ». Tu l\'as peint mardi.', 'Ton faux est si bon qu\'un expert l\'a authentifié. Tu as presque envie de signer de ton vrai nom.'],
    ko: ['L\'expert a remarqué que ton « Rembrandt » représentait une trottinette.', 'La peinture était encore fraîche. Le collectionneur a mis un doigt dedans.'] }),
  CR('lovescam', 'Arnaque aux sentiments', 'Un faux militaire en mission, très amoureux', { fam: 'arnaque', from: 2005, age: 18, ch: .5, g: [1000, 15000], h: 10, y: 3, q: 'escroquerie',
    ok: ['Une veuve de Limoges croit que tu es un colonel américain bloqué au Mali. Elle t\'envoie de quoi « rentrer ».', 'Trois mois de messages enflammés, un virement. Tu changes de photo de profil.'],
    ko: ['Ta victime était en fait une autre arnaqueuse. Vous avez perdu trois mois tous les deux.', 'Le fils de ta « fiancée » est gendarme. Il a lu les messages.'] }),
  CR('demarch', 'Faire le faux plombier chez les mamies', 'Démarchage abusif', { fam: 'arnaque', from: 1960, age: 18, ch: .55, g: [300, 3000], h: 10, y: 3, q: 'escroquerie',
    ok: ['Tu as changé un joint à 1 200 €. La dame t\'a offert un café en plus.', 'Ton « contrôle obligatoire de la chaudière » rapporte bien. La chaudière va très bien.'],
    ko: ['La mamie avait une sonnette reliée au commissariat et un petit-fils avocat.', 'Tu as vraiment cassé la chaudière. Et la dame a appelé la police depuis chez la voisine.'] }),
  CR('testament', 'Falsifier un testament', 'Tonton t\'aimait beaucoup, finalement', { fam: 'arnaque', from: 1200, age: 18, ch: .45, g: [2000, 25000], h: 12, y: 4, q: 'faux et usage de faux',
    ok: ['Le notaire a lu « je lègue tout à mon neveu préféré ». Tes cousins ont pâli.', 'Ta fausse signature de grand-tante est parfaite. Tu hérites de la maison et du perroquet.'],
    ko: ['Tu avais daté le testament d\'un jour où tonton était déjà mort. Le notaire a souri.', 'Ta cousine a reconnu ton écriture : tu fais les « a » pareil depuis la maternelle.'] }),
  CR('fix', 'Truquer un match pour les paris', 'Le gardien a « glissé »', { fam: 'arnaque', from: 1880, age: 17, ch: .45, g: [1500, 20000], h: 14, y: 3, q: 'corruption sportive',
    ok: ['Le gardien a plongé du mauvais côté au bon moment. Ta cote à 15 contre 1 est tombée.', 'Le match a fini 0-3 comme prévu. L\'arbitre s\'est acheté une voiture.'],
    ko: ['Les sites de paris ont repéré des mises bizarres. L\'enquête remonte jusqu\'à toi.', 'Le joueur acheté a marqué par erreur. Tu perds tout, et il t\'a balancé.'] }),
  CR('chantage', 'Faire chanter un notable', 'Tu sais des choses', { fam: 'arnaque', from: 1700, age: 18, ch: .5, g: [1000, 15000], h: 14, y: 4, q: 'chantage',
    ok: ['Le maire te paie pour que tu oublies une certaine photo. Tu as beaucoup de mémoire.', 'Le notable a payé sans discuter. Il a même dit merci.'],
    ko: ['Le notable a tout avoué de lui-même à la presse. Et il a porté plainte contre toi.', 'Il a envoyé deux grands types pour discuter. Tu as perdu une dent et l\'envie.'] }),
  CR('indulg', 'Vendre de fausses indulgences', 'Le paradis à prix cassé', { fam: 'epoque', from: 1300, to: 1600, age: 15, ch: .6, g: [50, 500], h: 8, y: 2, q: 'escroquerie',
    ok: ['« Dix ans de purgatoire en moins pour deux sous ! » La file d\'attente fait le tour de la place.', 'Tu as vendu une indulgence « tous péchés compris ». Le client a l\'air très soulagé.'],
    ko: ['Un vrai moine passait par là. Il connaissait le pape, et toi tu ne connaissais pas le latin.', 'Ton sceau papal était dessiné au charbon. L\'évêque a moyennement apprécié.'] }),
  /* Trafics */
  CR('guns', 'Vendre une arme sous le manteau', 'Pas de questions, pas de facture', { fam: 'trafic', from: 1500, age: 17, ch: .5, g: [300, 4000], h: 16, y: 4, q: 'trafic d\'armes',
    ok: ['Une arme vendue dans un parking. L\'acheteur avait une tête de quelqu\'un à qui on ne pose pas de questions.', 'Tu as écoulé ta marchandise. Tu préfères ne pas savoir à qui.'],
    ko: ['L\'acheteur était un policier en civil. Il avait même mis une fausse moustache.', 'Un contrôle routier, un coffre trop lourd. Tu n\'avais pas d\'explication crédible.'] }),
  CR('papers', 'Fabriquer de faux papiers', 'Une nouvelle identité pour un client', { fam: 'trafic', from: 1800, age: 17, ch: .5, g: [400, 5000], h: 14, y: 4, q: 'faux et usage de faux',
    ok: ['Un client repart avec un nouveau nom et une nouvelle date de naissance. Il a l\'air d\'avoir rajeuni.', 'Ton faux passeport est plus beau que le vrai. Tu as même réussi l\'hologramme.'],
    ko: ['Tu avais écrit « République Françase ». La douane, elle, sait écrire.', 'Ton client s\'est fait arrêter et a donné ton adresse en trente secondes.'] }),
  CR('fakebags', 'Vendre des contrefaçons', 'Des sacs « de luxe » sur une couverture', { fam: 'trafic', from: 1950, age: 14, ch: .65, g: [100, 1500], h: 7, y: 1, q: 'contrefaçon',
    ok: ['Tes faux sacs de luxe partent comme des petits pains. Le logo est presque droit.', 'Des touristes ont acheté des « Rolex » à 20 €. Elles donnent l\'heure, parfois.'],
    ko: ['Les douaniers ont tout saisi. Tu repars avec la couverture, et une amende.', 'Une marque de luxe a envoyé ses avocats. Ils coûtent plus cher que tous tes sacs.'] }),
  CR('exotic', 'Trafic d\'animaux exotiques', 'Un perroquet dans la valise', { fam: 'trafic', from: 1700, age: 17, ch: .5, g: [500, 6000], h: 12, y: 3, q: 'trafic d\'espèces protégées',
    ok: ['Un collectionneur repart avec un perroquet rare. Le perroquet t\'a insulté·e en portugais.', 'Tes tortues protégées ont passé la frontière dans une boîte à chaussures. Elles vont bien, elles.'],
    ko: ['Le perroquet a parlé à la douane. Il a dit ton prénom.', 'Le serpent s\'est échappé à l\'aéroport. Les images passent au 20 h.'] }),
  CR('fence', 'Faire le receleur', 'Acheter volé, revendre propre', { fam: 'trafic', from: -500, age: 16, ch: .6, g: [200, 3000], h: 10, y: 3, q: 'recel',
    ok: ['Ton arrière-boutique déborde de télés « tombées du camion ». Tu les revends avec la facture d\'un autre.', 'Tu as racheté des bijoux pour une bouchée de pain. Tu ne poses jamais de questions, c\'est ta force.'],
    ko: ['Tu as racheté le collier volé d\'une juge. Elle l\'a reconnu dans ta vitrine.', 'Un voleur arrêté a donné ton nom pour une remise de peine. La solidarité, ça se perd.'] }),
  CR('stolenart', 'Écouler une œuvre volée', 'Un tableau qui ne peut pas être exposé', { fam: 'trafic', from: 1700, age: 18, ch: .4, g: [5000, 50000], h: 20, y: 6, q: 'recel',
    ok: ['Un milliardaire discret achète le tableau pour sa salle de bains secrète. Payé en liquide.', 'L\'œuvre part à l\'étranger dans une caisse de tomates. Ton compte en banque applaudit.'],
    ko: ['Interpol suivait le tableau depuis des années. Toi, ils te suivent depuis une semaine.', 'L\'acheteur était un agent de l\'Office des biens culturels. Il a même apporté un catalogue.'] }),
  CR('gnole', 'Distiller de la gnôle clandestine', 'Un alambic au fond du jardin', { fam: 'trafic', from: 1800, age: 16, ch: .6, g: [100, 1500], h: 8, y: 1, q: 'contrebande',
    ok: ['Ta gnôle à 70 degrés fait la joie du village. Le facteur en redemande.', 'Ton alambic tourne jour et nuit. Les poules du voisin sont pompettes.'],
    ko: ['Les douaniers ont suivi l\'odeur. Elle se sentait depuis la gare.', 'Ton alambic a explosé. Le voisin a perdu ses sourcils et sa patience.'] }),
  CR('bootleg', 'Faire passer du whisky (Prohibition)', 'L\'alcool est interdit aux États-Unis', { fam: 'epoque', from: 1920, to: 1933, age: 17, ch: .5, g: [800, 8000], h: 14, y: 3, q: 'contrebande',
    ok: ['Ta cargaison de whisky arrive à Chicago dans des caisses de « sirop pour la toux ». Le speakeasy est plein.', 'Tu as fait passer trois camions par la frontière canadienne. Al Capone te fait un signe de tête.'],
    ko: ['Les « Incorruptibles » ont défoncé ton entrepôt à la hache. Le whisky coule dans le caniveau.', 'Un agent fédéral s\'est fait passer pour un client assoiffé. Il l\'était vraiment, d\'ailleurs.'] }),
  CR('tomb', 'Piller une tombe ancienne', 'Les morts n\'ont plus besoin de leur or', { fam: 'trafic', from: -3000, age: 15, ch: .5, g: [200, 5000], h: 10, y: 3, q: 'pillage archéologique',
    ok: ['Tu repars avec une statuette en or et un léger sentiment de malédiction.', 'Le tombeau était intact. Il ne l\'est plus. Les antiquaires adorent.'],
    ko: ['Le gardien du site t\'a pris·e sur le fait, la statuette dans les bras.', 'Le plafond s\'est effondré derrière toi. Tu es sorti·e, mais pas ta lampe, ni ta dignité.'] }),
  CR('tickets', 'Revendre des billets au marché noir', 'La finale à dix fois le prix', { fam: 'trafic', from: 1950, age: 15, ch: .65, g: [100, 2000], h: 6, y: .3, q: null,
    ok: ['Tes places pour la finale partent à dix fois leur prix. Les supporters pleurent en payant.', 'Des billets de concert revendus devant la salle. Tu ne vas jamais aux concerts, tu les vends.'],
    ko: ['Tes billets étaient faux. Tu ne le savais pas. La foule, elle, l\'a découvert à l\'entrée.', 'La police a fait une descente devant le stade. Tu as couru, mais pas assez vite.'] }),
  /* Violence */
  CR('mug', 'Agresser un passant', 'Le portefeuille ou la vie', { fam: 'violence', from: -3000, age: 14, ch: .55, g: [30, 600], h: 14, y: 5, q: 'vol avec violence',
    ok: ['Tu as arraché un sac et couru jusqu\'à l\'autre bout de la ville. Il y avait 12 € et un chewing-gum.', 'Ta victime t\'a donné son portefeuille sans discuter. Tu te sens puissant·e et minable à la fois.'],
    ko: ['Ta « victime » faisait de la boxe thaï. Tu te réveilles sur le trottoir, sans tes chaussures.', 'Tu as agressé un policier en civil. Mauvaise journée pour tous les deux, surtout pour toi.'] }),
  CR('racket', 'Racketter les commerçants', '« C\'est pour ta protection »', { fam: 'violence', from: 1850, age: 16, ch: .55, g: [300, 4000], h: 16, y: 5, q: 'extorsion',
    ok: ['Le boulanger paie sa « cotisation » sans discuter. Il t\'a même donné un croissant.', 'Toute la rue paie. Personne ne te regarde dans les yeux.'],
    ko: ['Le patron du café a refusé, et il avait des cousins. Beaucoup de cousins.', 'Un commerçant a porté plainte, et toute la rue a témoigné.'] }),
  CR('fight', 'Combats clandestins', 'Des billets, du sang, pas d\'arbitre', { fam: 'violence', from: -500, age: 16, ch: .5, g: [100, 3000], h: 10, y: 2, q: 'violences volontaires',
    ok: ['Tu as mis K.-O. le favori dans un entrepôt désaffecté. Les parieurs te portent en triomphe.', 'Trois combats, trois victoires. Tu as mal partout, mais tu es riche, un peu.'],
    ko: ['Tu as pris une raclée devant cent personnes qui avaient parié sur toi. Elles t\'attendent dehors.', 'La police a interrompu le combat. Tu étais au sol, ça t\'a peut-être sauvé·e.'] }),
  CR('kidnap', 'Kidnapping contre rançon', 'Un fils de riche, une rançon, beaucoup de stress', { fam: 'violence', from: -1000, age: 18, ch: .3, g: [10000, 120000], h: 35, y: 15, q: 'enlèvement avec demande de rançon',
    ok: ['La famille a payé. L\'otage est rentré chez lui en se plaignant de la nourriture.', 'La rançon est arrivée dans un sac de sport. L\'otage t\'a laissé un avis cinq étoiles.'],
    ko: ['Les forces de l\'ordre sont entrées par la fenêtre, le plafond et la porte en même temps.', 'Ton otage s\'est échappé pendant que tu allais chercher des pizzas. Il a gardé la pizza.'] }),
  CR('duel', 'Provoquer quelqu\'un en duel', 'Pour l\'honneur, à l\'aube', { fam: 'violence', from: 1500, to: 1900, age: 16, ch: .5, g: [0, 0], h: 12, y: 3, q: 'violences volontaires',
    ok: ['Ton adversaire a raté son tir. Toi, tu lui as écorné l\'oreille. L\'honneur est sauf.', 'Une estafilade au bras de ton rival, et tout le monde rentre déjeuner. Tu es la star des salons.'],
    ko: ['Tu as raté ton tir. Lui, non : une balle dans la cuisse et beaucoup de cris.', 'Le duel a été dénoncé. La maréchaussée vous a cueillis tous les deux, l\'épée à la main.'] }),
  CR('barfight', 'Déclencher une bagarre générale', 'Une chaise vole, puis toutes les autres', { fam: 'violence', from: -3000, age: 15, ch: .6, g: [0, 0], h: 8, y: 1, q: 'violences volontaires',
    ok: ['Une chaise, deux tables, un piano. Tu es sorti·e par la fenêtre en héros.', 'La taverne entière s\'est battue. Personne ne se rappelle pourquoi. Tu as gagné, apparemment.'],
    ko: ['Tu as pris un tabouret dans la tête. Tu te réveilles en cellule, avec le tabouret.', 'Le patron a appelé les forces de l\'ordre avant la fin du premier round.'] }),
  CR('arson', 'Incendier le commerce d\'un concurrent', 'Un briquet, un bidon, une très mauvaise idée', { fam: 'violence', from: -500, age: 17, ch: .45, g: [0, 0], h: 22, y: 8, q: 'incendie volontaire',
    ok: ['Le commerce de ton concurrent part en fumée. Tes affaires reprennent étrangement bien.', 'L\'enquête conclut à un « court-circuit ». Tu as eu chaud, littéralement.'],
    ko: ['Tu as mis le feu à tes propres sourcils et à un tiers de la rue. La police n\'a pas eu à chercher longtemps.', 'Un voisin a tout vu depuis sa fenêtre, y compris ta danse de victoire.'] }),
  CR('debt', 'Récupérer une dette à la manière forte', 'Un petit tour dans le coffre', { fam: 'violence', from: 1800, age: 17, ch: .55, g: [500, 5000], h: 14, y: 5, q: 'extorsion',
    ok: ['Le mauvais payeur a soudain retrouvé l\'argent qu\'il n\'avait pas. Tu prends ta commission.', 'Un simple regard et le type a vidé son compte. Tu ne savais pas que tu faisais aussi peur.'],
    ko: ['Le mauvais payeur avait un chien. Un très gros chien.', 'Il a porté plainte, photos de son œil au beurre noir à l\'appui.'] }),
  /* Petits délits */
  CR('fare', 'Frauder dans les transports', 'Sauter le portique', { fam: 'petit', from: 1900, age: 10, ch: .75, g: [0, 0], h: 2, y: .1, q: 'fraude dans les transports',
    ok: ['Un saut olympique par-dessus le portique. Deux euros d\'économisés, une gloire éternelle.', 'Tu as voyagé un an sans payer. Les contrôleurs te connaissent de vue, mais ne t\'ont jamais attrapé·e.'],
    ko: ['Contrôle à la sortie. Amende de 50 € et un regard de mépris.', 'Tu t\'es coincé·e dans le portique. Un contrôleur t\'a aidé·e à sortir, puis t\'a verbalisé·e.'] }),
  CR('nolicense', 'Conduire sans permis', 'Le code, c\'est surfait', { fam: 'petit', from: 1922, age: 13, ch: .65, g: [0, 0], h: 5, y: .5, q: 'conduite sans permis',
    ok: ['Tu as fait le tour du quartier dans la voiture de ta tante. Tu as même mis ton clignotant, une fois.', 'Un an de conduite sans permis, zéro accident, deux rétroviseurs en moins.'],
    ko: ['Contrôle routier : « Permis, s\'il vous plaît. » Tu as tendu ta carte de bibliothèque.', 'Tu as embouti la voiture du maire. Pas de permis, pas d\'assurance, pas de chance.'] }),
  CR('rodeo', 'Faire un rodéo urbain', 'Une roue, du bruit, des voisins furieux', { fam: 'petit', from: 1975, age: 14, ch: .6, g: [0, 0], h: 8, y: 1, q: 'rodéo motorisé',
    ok: ['Une roue arrière sur toute l\'avenue. Les vidéos tournent sur les réseaux, tu es une star du quartier.', 'Tu as fait hurler ta moto toute la nuit. Les voisins aussi ont hurlé.'],
    ko: ['L\'hélicoptère de la police t\'a suivi jusqu\'à chez ta mère. La moto est confisquée et broyée.', 'Tu as raté ta roue arrière devant tout le monde. Bras cassé, moto saisie.'] }),
  CR('grivel', 'Partir sans payer au restaurant', 'Le grand classique du « je vais aux toilettes »', { fam: 'petit', from: 1700, age: 14, ch: .65, g: [0, 0], h: 4, y: .2, q: 'grivèlerie',
    ok: ['Entrée, plat, dessert, digestif, et un départ discret par la fenêtre des toilettes.', 'Tu as dîné comme un roi et tu es parti·e en courant. Le serveur courait moins vite.'],
    ko: ['Le serveur faisait du sprint en club. Il t\'a rattrapé·e avant le coin de la rue.', 'Tu t\'es coincé·e dans la fenêtre des toilettes. Le patron t\'a regardé·e longuement.'] }),
  CR('squat', 'Squatter une maison vide', 'Un toit gratuit', { fam: 'petit', from: 1900, age: 16, ch: .6, g: [300, 3000], h: 6, y: 1, q: 'squat',
    ok: ['Tu as changé la serrure d\'une maison vide. Un an de loyer économisé, et une vue sur le parc.', 'Tu vis dans une villa abandonnée. Les propriétaires sont à Dubaï, ils ne s\'en rendront pas compte.'],
    ko: ['Les propriétaires sont rentrés plus tôt de vacances. Expulsion express.', 'Les voisins ont appelé la police au bout de deux jours. Ils n\'aiment pas tes plantes.'] }),
  CR('paris', 'Tenir des paris clandestins', 'Courses, combats de coqs, tout se parie', { fam: 'petit', from: 1700, age: 17, ch: .55, g: [300, 4000], h: 9, y: 2, q: 'jeux clandestins',
    ok: ['Ton arrière-salle ne désemplit pas. La banque gagne toujours, et la banque, c\'est toi.', 'Un gros parieur a tout perdu chez toi. Il t\'a serré la main en pleurant.'],
    ko: ['Une descente de police en pleine partie. Les jetons volent, les joueurs aussi.', 'Un parieur ruiné t\'a dénoncé·e. Tu aurais dû lui laisser de quoi rentrer en taxi.'] }),
  CR('noir', 'Travailler au noir', 'Pas de fiche de paie, pas d\'impôts', { fam: 'petit', from: 1950, age: 15, ch: .7, g: [500, 4000], h: 4, y: .5, q: 'travail dissimulé',
    ok: ['Des chantiers payés en liquide tout l\'été. Ton banquier ne comprend pas d\'où vient ton nouveau téléphone.', 'Tu repeins des appartements le week-end. Le fisc ne sait pas que tu as un pinceau.'],
    ko: ['L\'URSSAF a débarqué sur le chantier. Tout le monde a couru, sauf toi, tu avais une échelle.', 'Ton client a voulu une facture. Tu n\'as pas compris la question.'] }),
  CR('weed', 'Cultiver de l\'herbe dans ton placard', 'Une lampe, trois pieds, une odeur', { fam: 'petit', from: 1970, age: 15, ch: .6, g: [0, 0], h: 6, y: .5, q: 'usage de stupéfiants',
    ok: ['Ta récolte est modeste mais fière. Ton placard sent la Jamaïque.', 'Trois pieds en pleine forme sous ta lampe. Ta facture d\'électricité, elle, inquiète.'],
    ko: ['Les voisins ont senti l\'odeur depuis le palier. La police aussi.', 'Ta lampe a fait sauter les plombs de tout l\'immeuble. Le syndic est monté voir.'] }),
  CR('pee', 'Uriner sur un monument historique', 'Un geste politique, ou une envie pressante', { fam: 'petit', from: -500, age: 12, ch: .7, g: [0, 0], h: 4, y: .1, q: 'dégradation',
    ok: ['Tu as laissé ta marque sur un monument du XVIIe siècle. Personne ne t\'a vu·e, sauf un pigeon.', 'Geste accompli au pied de la statue du fondateur de la ville. Tu te sens libre.'],
    ko: ['Un agent, une amende, et ta photo dans le journal local.', 'Un groupe de touristes t\'a pris·e en photo. Tu es maintenant dans des albums au Japon.'] }),
  /* Cyber */
  CR('ransom', 'Lancer un rançongiciel', 'Bloquer une entreprise et réclamer des bitcoins', { fam: 'cyber', from: 2013, age: 16, ch: .4, g: [5000, 80000], h: 25, y: 7, q: 'extorsion',
    ok: ['Une multinationale te paie en bitcoins pour récupérer ses fichiers. Leur PDG a pleuré en visio.', 'Tu as bloqué les serveurs d\'une chaîne de magasins. Ils ont payé avant le déjeuner.'],
    ko: ['L\'entreprise avait des sauvegardes. Et une équipe de cybersécurité très rancunière.', 'Tu as oublié de passer par un VPN. Ton adresse IP est arrivée chez les enquêteurs avant ta demande de rançon.'] }),
  CR('datasale', 'Voler et revendre des données', 'Des millions d\'adresses mail sur le dark web', { fam: 'cyber', from: 2005, age: 15, ch: .5, g: [1000, 20000], h: 14, y: 4, q: 'piratage informatique',
    ok: ['Tu as aspiré la base clients d\'un site de rencontres. Le dark web adore ça.', 'Des millions de mots de passe vendus. La moitié étaient « 123456 ».'],
    ko: ['Ton acheteur sur le dark web était un agent du FBI. Il avait un très bon pseudo.', 'Le site piraté avait un piège. Ta webcam a pris une photo de toi, en pyjama.'] }),
  CR('deepfake', 'Faire un deepfake pour du chantage', 'Une fausse vidéo très crédible', { fam: 'cyber', from: 2019, age: 16, ch: .45, g: [1000, 15000], h: 14, y: 4, q: 'chantage',
    ok: ['Ta fausse vidéo d\'un patron qui danse en slip a convaincu tout le monde. Il a payé pour qu\'elle disparaisse.', 'L\'IA a fait du bon travail. Ta victime a payé, et elle ne sait toujours pas que ce n\'était pas elle.'],
    ko: ['Ta vidéo avait six doigts sur une main. Tout le monde a compris, sauf toi.', 'La victime a porté plainte, et les experts ont retrouvé ton logiciel en deux heures.'] }),
  CR('ddos', 'Faire tomber un site (DDoS)', 'Des milliers d\'ordinateurs contre un serveur', { fam: 'cyber', from: 2000, age: 13, ch: .6, g: [0, 1500], h: 8, y: 1, q: 'piratage informatique',
    ok: ['Le site des impôts est tombé une journée. Tu ne l\'as dit à personne, à part tout ton serveur Discord.', 'Tu as fait tomber le site de ton lycée pendant les inscriptions. Gloire éternelle.'],
    ko: ['Tu t\'es vanté·e sur Discord. Un modérateur travaillait pour la police.', 'Ton propre ordinateur a cramé avant le site visé.'] }),
  CR('carding', 'Utiliser des cartes bancaires volées', 'Des achats en ligne au nom d\'un autre', { fam: 'cyber', from: 1998, age: 15, ch: .5, g: [500, 8000], h: 12, y: 3, q: 'escroquerie',
    ok: ['Une télé, une console et quarante paires de baskets payées par un certain M. Dupont.', 'Tes achats en ligne passent tous. M. Dupont va avoir une surprise à la fin du mois.'],
    ko: ['Tu t\'es fait livrer chez toi. Avec ton vrai nom sur la boîte aux lettres.', 'La banque a bloqué la carte et prévenu la police. Le colis est arrivé avec deux enquêteurs.'] }),
  CR('stars', 'Pirater les comptes de célébrités', 'Des photos privées et un gros scandale', { fam: 'cyber', from: 2008, age: 14, ch: .45, g: [0, 5000], h: 16, y: 3, q: 'piratage informatique',
    ok: ['Tu as piraté le compte d\'un chanteur et posté « J\'aime les brocolis ». Le monde entier en parle.', 'Le compte d\'une star est entre tes mains. Tu as surtout changé sa photo de profil en chou-fleur.'],
    ko: ['La star a porté plainte et elle a de bons avocats. Les meilleurs, en fait.', 'Tu as tweeté depuis le compte volé avec ton propre téléphone. Mauvaise idée.'] }),
  CR('robots', 'Pirater des robots de livraison', 'Ils livrent maintenant chez toi', { fam: 'cyber', from: 2030, age: 13, ch: .55, g: [300, 4000], h: 10, y: 2, q: 'piratage informatique',
    ok: ['Une armée de robots livreurs dépose ses colis dans ton garage. Tu as quarante robots-aspirateurs.', 'Les drones de livraison du quartier ne livrent plus que chez toi. Ton salon est plein de pizzas.'],
    ko: ['Un robot a signalé l\'anomalie à son entreprise, puis il a filmé ta tête.', 'Les robots se sont mis à te suivre partout en bipant. La police n\'a eu qu\'à suivre le bruit.'] }),
  /* Crimes d'époque */
  CR('witch', 'Pratiquer la sorcellerie', 'Philtres d\'amour et poupées à aiguilles', { fam: 'epoque', from: 1300, to: 1750, age: 14, ch: .55, g: [30, 400], h: 14, y: 6, q: null,
    ok: ['Ton philtre d\'amour a fonctionné. Ou alors le berger aimait déjà la meunière.', 'Une poupée, trois aiguilles, et ton voisin a mal au dos. Tu n\'as pas de preuve que c\'est toi, lui non plus.'],
    ko: ['On t\'a vu·e parler à un chat noir. Ce n\'était pas suffisant avant, ça l\'est cette année.', 'Le curé a trouvé tes grimoires. Il t\'accuse de commerce avec le diable.'] }),
  CR('trunk', 'Voler le tronc de l\'église', 'Les offrandes des fidèles', { fam: 'epoque', from: 500, to: 1950, age: 12, ch: .6, g: [10, 200], h: 8, y: 2, q: 'vol simple',
    ok: ['Le tronc de l\'église contenait de quoi te payer un bon repas. Tu promets de te confesser, plus tard.', 'Tu as volé les offrandes pendant les vêpres. Tu te sens un peu surveillé·e d\'en haut.'],
    ko: ['Le bedeau t\'a pris·e la main dans le tronc. Il frappe fort, pour un vieux.', 'Le tronc était vissé au sol. Tu as tiré si fort que tu t\'es fait mal au dos, et le curé est arrivé.'] }),
  CR('bodies', 'Déterrer des cadavres pour les médecins', 'Les facultés paient bien', { fam: 'epoque', from: 1700, to: 1850, age: 16, ch: .55, g: [100, 900], h: 12, y: 2, q: 'violation de sépulture',
    ok: ['Un cadavre frais livré à la faculté de médecine. Le professeur paie sans poser de questions.', 'Une nuit au cimetière, une pelle, et beaucoup de courage. Les étudiants en médecine te remercient.'],
    ko: ['Le fossoyeur t\'a surpris·e avec ta pelle. Le village veut te pendre.', 'Le « mort » s\'est réveillé quand tu l\'as sorti. Lui et toi avez crié en même temps.'] }),
  CR('chariots', 'Truquer une course de chars', 'Un essieu scié la veille', { fam: 'epoque', from: -300, to: 476, age: 15, ch: .5, g: [200, 2000], h: 12, y: 3, q: 'corruption sportive',
    ok: ['Le char des Verts a perdu une roue au premier virage. Tu avais parié sur les Bleus. Merveilleux.', 'L\'aurige favori a été pris d\'une étrange colique. Tes paris rapportent gros.'],
    ko: ['Un esclave t\'a vu scier l\'essieu. Le préfet de la ville veut te voir.', 'Le char truqué était celui sur lequel tu avais parié.'] }),
  CR('bornes', 'Déplacer les bornes du champ voisin', 'Gagner trois mètres de terrain', { fam: 'epoque', from: -3000, to: 1850, age: 14, ch: .6, g: [50, 400], h: 6, y: 1, q: 'vol simple',
    ok: ['Tu as gagné trois sillons de blé sur ton voisin. Il compte toujours, et il ne trouve pas.', 'La borne a reculé de quatre pas pendant la nuit. Ton champ a grandi tout seul.'],
    ko: ['Le voisin avait planté un piquet témoin. Il est venu avec sa fourche et sa famille.', 'L\'arpenteur du seigneur a tout remesuré. Tu paies l\'amende en sacs de grain.'] }),
  CR('wreck', 'Piller les épaves sur la côte', 'Les naufrageurs allument de faux feux', { fam: 'epoque', from: 800, to: 1850, age: 15, ch: .55, g: [100, 1500], h: 12, y: 4, q: 'vol simple',
    ok: ['Un navire s\'est échoué sur les rochers. Le village a récupéré du rhum, des étoffes et une chèvre.', 'Tu as « trouvé » des tonneaux sur la plage. Tu ne te demandes pas trop d\'où ils viennent.'],
    ko: ['Les gardes-côtes du roi t\'ont surpris·e avec un tonneau sur l\'épaule.', 'Le capitaine du navire était encore vivant, et très en colère.'] }),
];
const OLD_TXT = {
  mug: { okOld: ['Tu as coupé la bourse d\'un marchand dans une ruelle. Il a crié « Au voleur ! » mais tu étais déjà loin.', 'Ta victime t\'a donné sa bourse sans discuter. Tu te sens puissant·e et minable à la fois.'], koOld: ['Ta « victime » était un ancien soldat. Tu te réveilles dans le caniveau, sans tes souliers.', 'Le guet passait au bout de la ruelle. Mauvaise journée pour toi.'] },
  racket: { okOld: ['Le boulanger paie sa « cotisation » sans discuter. Il t\'a même donné une miche.', 'Toute la rue paie. Personne ne te regarde dans les yeux.'], koOld: ['Le forgeron a refusé, et il avait un marteau. Un très gros marteau.', 'Les commerçants se sont plaints au commissaire du quartier.'] },
  fight: { okOld: ['Tu as mis à terre le favori dans une grange. Les parieurs te portent en triomphe.', 'Trois combats, trois victoires. Tu as mal partout, mais ta bourse est pleine.'], koOld: ['Tu as pris une raclée devant cent personnes qui avaient parié sur toi. Elles t\'attendent dehors.', 'Le guet a interrompu le combat. Tu étais au sol, ça t\'a peut-être sauvé·e.'] },
  kidnap: { okOld: ['La famille a payé. L\'otage est rentré chez lui en se plaignant de la nourriture.', 'La rançon est arrivée dans un coffret. L\'otage t\'a remercié pour le vin.'], koOld: ['Les hommes d\'armes du seigneur ont encerclé ta cachette à l\'aube.', 'Ton otage s\'est échappé pendant que tu cherchais à manger. Il a gardé le pain.'] },
  arson: { okOld: ['La boutique de ton concurrent part en fumée. Tes affaires reprennent étrangement bien.', 'On parle d\'une bougie mal éteinte. Tu as eu chaud, littéralement.'], koOld: ['Tu as mis le feu à tes propres sourcils et à un tiers de la rue. On n\'a pas eu à chercher longtemps.', 'Un voisin t\'a vu·e avec ta torche, en pleine nuit, l\'air très coupable.'] },
  fence: { okOld: ['Ton arrière-boutique déborde d\'argenterie « trouvée ». Tu la revends à des bourgeois qui ne posent pas de questions.', 'Tu as racheté des bijoux pour une bouchée de pain. Tu ne poses jamais de questions, c\'est ta force.'], koOld: ['Tu as racheté le collier volé de la femme du bailli. Elle l\'a reconnu sur ton étal.', 'Un voleur arrêté a donné ton nom pour échapper au fouet. La solidarité, ça se perd.'] },
  stolenart: { okOld: ['Un prince étranger achète le tableau pour son cabinet secret. Payé en or.', 'Le tableau part à l\'étranger dans une caisse de harengs. Ta bourse applaudit.'], koOld: ['Le propriétaire du tableau a reconnu son bien chez ton acheteur. Il était cousin du roi.', 'L\'acheteur était un espion du lieutenant de police.'] },
  guns: { okOld: ['Des armes vendues au fond d\'une auberge. Les acheteurs avaient des têtes de brigands.', 'Tu as écoulé ta marchandise. Tu préfères ne pas savoir à qui.'], koOld: ['L\'acheteur était un mouchard du lieutenant de police. Il avait même mis une fausse moustache.', 'Un contrôle à la porte de la ville, une charrette trop lourde. Tu n\'avais pas d\'explication crédible.'] },
  exotic: { okOld: ['Un noble collectionneur repart avec un perroquet rare. Le perroquet t\'a insulté·e en portugais.', 'Tes tortues rares ont passé la douane dans un coffre. Elles vont bien, elles.'], koOld: ['Le perroquet a parlé à la douane. Il a dit ton prénom.', 'Le singe s\'est échappé sur le port. Toute la ville l\'a poursuivi, puis toi.'] },
  pee: { okOld: ['Tu as laissé ta marque au pied de la statue du roi. Personne ne t\'a vu·e, sauf un pigeon.'], koOld: ['Un sergent du guet t\'a pris·e sur le fait. L\'amende est salée, le ridicule aussi.'] },
  chantage: { okOld: ['Le bailli te paie pour que tu oublies une certaine lettre. Tu as beaucoup de mémoire.', 'Le notable a payé sans discuter. Il a même dit merci.'], koOld: ['Le notable a tout avoué de lui-même à son confesseur, puis au juge. Et il a porté plainte contre toi.', 'Il a envoyé deux grands laquais pour discuter. Tu as perdu une dent et l\'envie.'] },
  paris: { okOld: ['Ton arrière-salle ne désemplit pas. La banque gagne toujours, et la banque, c\'est toi.'], koOld: ['Le guet a fait une descente en pleine partie. Les dés volent, les joueurs aussi.', 'Un parieur ruiné t\'a dénoncé·e. Tu aurais dû lui laisser de quoi rentrer.'] },
  debt: { okOld: ['Le mauvais payeur a soudain retrouvé l\'argent qu\'il n\'avait pas. Tu prends ta commission.'], koOld: ['Le mauvais payeur avait un chien. Un très gros chien.', 'Il s\'est plaint au juge, son œil au beurre noir à l\'appui.'] },
  barfight: { okOld: ['Une chaise, deux tables, un tonneau. Tu es sorti·e par la fenêtre en héros.'], koOld: ['Tu as pris un tabouret dans la tête. Tu te réveilles au cachot, avec le tabouret.', 'L\'aubergiste a appelé le guet avant la fin du premier round.'] },
  burgle: { okOld: ['Tu repars avec l\'argenterie et un sentiment de culpabilité, mais surtout l\'argenterie.'], koOld: ['Le propriétaire dormait près de la cheminée. Il a hurlé, toi aussi, et les voisins sont arrivés.'] },
  scam: { okOld: ['Tu lui as vendu une « relique authentique ». C\'était un os de poulet.'], koOld: ['Ton pigeon était le neveu du bailli. Ça ne pardonne pas.'] }
};
NEW_CRIMES.concat(CRIMES).forEach(c => { if (OLD_TXT[c.id]) Object.assign(c, OLD_TXT[c.id]); });
CRIMES.push(...NEW_CRIMES);

/* ---------- Faire disparaître un proche (BitLife-like, ton trash, jamais gore) ---------- */
function murderWays(r) {
  const y = yearNow(), L = [];
  L.push({ k: 'poison', n: y < 1850 ? 'Une pincée d\'arsenic dans sa soupe' : 'Un « petit quelque chose » dans son verre', ch: .45, sus: .45 });
  L.push({ k: 'push', n: y < -3000 ? 'Le pousser du haut de la falaise' : y < 1900 ? 'Le pousser dans le puits' : 'Un « accident » dans l\'escalier', ch: .4, sus: .4 });
  if (y >= 1905) L.push({ k: 'car', n: 'Trafiquer les freins de sa voiture', ch: .4, sus: .5 });
  if (y >= -500) L.push({ k: 'hire', n: `Engager un tueur à gages (${fmt(Math.round(20000 * crimeScale()))})`, ch: .65, sus: .25, cost: Math.round(20000 * crimeScale()) });
  if (y >= 1300 && y <= 1800) L.push({ k: 'voodoo', n: 'Lui jeter un sort (poupée et aiguilles)', ch: .04, sus: .05 });
  return L;
}
function murderTry(r, w) {
  const p = S.p, cs = crimState(), who = `${ag(r, 'ton', 'ta')} ${roleLabel(r).toLowerCase()} ${r.first}`;
  if (lim('murder', 1)) return ['Une tentative par an. Même les criminels ont des principes.', 'x'];
  if (w.cost) { if (p.money < w.cost) return ['Tu n\'as pas de quoi payer un professionnel.', 'x']; fx({ money: -w.cost }); }
  p.flags.murderTries = (p.flags.murderTries || 0) + 1;
  const ok = chance(w.ch + (p.st.smarts - 50) / 400 + luck() / 6);
  if (ok) {
    const how = { poison: 'd\'une indigestion foudroyante, d\'après le médecin.', push: 'd\'une chute stupide, d\'après les enquêteurs.', car: 'dans un accident de voiture. Les freins ont lâché.', hire: 'dans des circonstances que la police juge « troubles ».', voodoo: 'd\'un mal mystérieux. Tu regardes ta poupée avec respect.' }[w.k];
    relDies(r, how);
    p.flags.murders = (p.flags.murders || 0) + 1;
    heat(25, copName()); cs.enq = clamp(cs.enq + 25);
    fx({ happy: -rnd(2, 10) });
    if (chance(w.sus + (p.flags.murders - 1) * .1)) queue('murder_inquiry', { who, q: w.k === 'hire' ? 'assassinat' : 'meurtre' });
    return [pick(['C\'est fait. Tu joues les endeuillé·es avec beaucoup de conviction.', 'Personne ne se doute de rien. Pour l\'instant.', 'Aux obsèques, tu as pleuré plus fort que tout le monde. Un peu trop, peut-être.']), 'b'];
  }
  r.rel = 0; r.foe = true;
  if (w.k === 'voodoo') return [`${r.first} a eu le hoquet pendant deux heures. C\'est tout. Ta poupée est nulle.`, 'n'];
  if (chance(.45)) return arrest(12, `${cap1(who)} a survécu et a tout raconté à ${copName()}.`, 'tentative de meurtre');
  return [pick([`${r.first} s'en est sorti·e avec une grosse frayeur. Il ou elle te regarde bizarrement depuis.`, `Raté. ${r.first} pense que c'était un accident, mais ne t'invite plus jamais à dîner.`]), 'b'];
}
ev({ id: 'murder_inquiry', title: 'L\'enquête', keep: true,
  t: (s, c) => `Un inspecteur revient sur la mort de ${c.who}. Il a des questions, un carnet et un regard qui ne te plaît pas.`,
  c: [
    ['Garder ton calme', (s, c) => chance(.5 + (s.p.st.smarts - 50) / 200) ? ['Tes réponses étaient parfaites. L\'inspecteur range son carnet, déçu.', 'g'] : arrest(c.q === 'assassinat' ? 25 : 20, 'Tes réponses se contredisaient. L\'inspecteur sourit enfin.', c.q)],
    ['Inventer un alibi en béton', (s, c) => chance(.45) ? ['Ta tante jure que tu étais chez elle ce soir-là. Elle ment très bien.', 'g'] : arrest(c.q === 'assassinat' ? 25 : 20, 'Ton alibi était au Portugal ce jour-là, preuves à l\'appui.', c.q)],
    ['Fuir à l\'étranger', (s, c) => { if (chance(.6)) { s.p.city = otherCity(s.p.country, s.p.city); crimState().enq = 0; return ['Tu pars avec une valise et un faux nom. L\'affaire reste non résolue.', 'n']; } return arrest(c.q === 'assassinat' ? 28 : 22, 'Arrêté·e à la frontière, avec ton vrai passeport.', c.q); }]
  ] });

relActions = (orig => r => {
  const L = orig(r), p = S.p;
  if (!r || !r.alive || r.type === 'pet' || r.type === 'gone' || p.age < 14 || p.prison) return L;
  L.push({ n: 'Lui mettre une droite', danger: 1, run: () => {
    if (lim('punch' + r.first, 1)) return ['Tu l\'as déjà frappé·e cette année. Respire.', 'x'];
    r.rel = clamp(r.rel - rnd(25, 40));
    if (chance(.25)) return arrest(1, `${r.first} a porté plainte pour coups et blessures.`, 'violences volontaires');
    fx({ happy: rnd(-4, 4) });
    return [pick([`${r.first} est tombé·e à la renverse. Tu as mal à la main et ça ne règle rien.`, `${r.first} s'est relevé·e et t'en a remis une. Match nul, honte partagée.`]), 'b'];
  } });
  L.push({ n: 'Le faire disparaître', danger: 1, menu: () => murderWays(r).map(w => ({ n: w.n, d: w.k === 'voodoo' ? 'Efficacité douteuse' : w.ch >= .6 ? 'Le plus sûr, le plus cher' : 'Risqué', danger: 1, dis: w.cost && p.money < w.cost, run: () => murderTry(r, w) })) });
  return L;
})(relActions);

/* ---------- Carrières illégales ---------- */
const ERA_ARMS = () => { const y = yearNow(); return y < 1700 ? 'des arquebuses' : y < 1850 ? 'des mousquets' : y < 1945 ? 'des fusils' : y < 2030 ? 'des kalachnikovs' : 'des drones armés'; };
const ILL = {
  hack: { n: 'Hacker', from: 1985, age: 13, d: 'Pirate informatique, des cagoules et des écrans', q: 'piratage informatique', cops: () => yearNow() >= 2014 ? 'la cyberpolice' : 'la police',
    ranks: ['Script kiddie', 'Pirate', 'Black hat', 'Cerveau d\'un gang de rançongiciel', 'Légende du dark web'],
    jobs: () => [
      { n: 'Lancer une campagne de phishing', d: 'Petits gains, petit risque', need: 0, ch: .65, g: [300, 3000], h: 8, rep: 6, y: 2, q: 'escroquerie', ok: ['Des milliers de faux mails, des dizaines de victimes. Ton portefeuille crypto se remplit.'], ko: ['Ton faux site a été signalé en une heure. La plainte arrive vite.'] },
      { n: 'Revendre des données sur le dark web', d: 'Des millions de comptes', need: 1, ch: .55, g: [2000, 20000], h: 14, rep: 10, y: 4, q: 'piratage informatique', ok: ['Une base de données entière vendue au plus offrant. Ton pseudo circule sur les forums.'], ko: ['Ton acheteur était un agent infiltré. Il avait de très bonnes références.'] },
      { n: 'Rançongiciel sur une multinationale', d: 'Gros coup, gros risque', need: 2, ch: .45, g: [20000, 200000], h: 26, rep: 16, y: 7, q: 'extorsion', ok: ['La multinationale a payé en bitcoins pour récupérer ses fichiers. Tu as changé de chaise de bureau.'], ko: ['L\'entreprise avait tout sauvegardé et prévenu le FBI.'] },
      { n: 'Braquer une plateforme crypto', d: 'Le casse du siècle, en pyjama', need: 3, ch: .35, g: [100000, 900000], h: 40, rep: 25, y: 10, q: 'extorsion', from: 2014, ok: ['Des centaines de millions vidés en une nuit. Les journaux parlent d\'un « génie inconnu ». C\'est toi.'], ko: ['La blockchain garde tout en mémoire. Les enquêteurs aussi.'] }
    ],
    exit: { n: 'Te faire recruter par les services secrets', d: 'Ton casier contre tes talents', need: 3, run: () => { const p = S.p; p.ill = null; crimState().heat = 0; crimState().enq = 0; fx({ money: Math.round(60000 * crimeScale()), happy: 10 }); const d = jobDef('espion_cyber', 'job'); if (d) startJob(d); return ['Un homme en costume gris t\'attend devant chez toi : « Vous travaillerez pour nous, ou vous dormirez en prison. » Tu signes. Ton casier s\'évapore, et tu as maintenant un badge, un bureau sans fenêtre et un salaire.', 'big']; } } },
  arms: { n: 'Trafiquant d\'armes', from: 1450, age: 17, d: 'Des caisses lourdes et des clients nerveux', q: 'trafic d\'armes', cops: () => yearNow() >= 1945 ? 'les douanes et la DGSI' : copName(),
    ranks: ['Revendeur', 'Fournisseur', 'Grossiste', 'Marchand de canons', 'Seigneur de la guerre'],
    jobs: () => [
      { n: () => `Vendre ${ERA_ARMS()} à des voyous`, d: 'Petite livraison', need: 0, ch: .6, g: [500, 5000], h: 12, rep: 6, y: 4, ok: ['Livraison faite dans un hangar. Les clients avaient des têtes à ne pas réclamer de facture.'], ko: ['Le hangar était surveillé. Tes clients aussi, et toi maintenant.'] },
      { n: 'Fournir une milice', d: 'Une jungle, un pick-up, beaucoup de caisses', need: 1, ch: .5, g: [5000, 40000], h: 20, rep: 12, y: 7, ok: ['La milice a payé en diamants. Tu n\'as pas demandé contre qui elle se battait.'], ko: ['La milice t\'a payé en faux billets, puis t\'a dénoncé·e.'] },
      { n: 'Contrat avec un pays en guerre', d: 'Des cargos entiers', need: 3, ch: .45, g: [80000, 600000], h: 35, rep: 22, y: 10, ok: ['Un cargo entier livré sous un faux pavillon. Un ministre t\'a serré la main en souriant.'], ko: ['Le cargo a été arraisonné en haute mer. Ton nom est dans tous les journaux.'] },
      { n: 'Corrompre un douanier', d: 'La pression retombe', need: 1, ch: .65, g: [0, 0], h: -20, rep: 3, y: 3, q: 'corruption', ok: ['Le douanier a un nouveau bateau. Tes caisses passent maintenant sans contrôle.'], ko: ['Le douanier était honnête. Ça existe, apparemment.'] }
    ] },
  forge: { n: 'Faussaire', from: -600, age: 16, d: 'Faux tableaux, faux papiers, faux billets', q: 'faux et usage de faux', cops: () => copName(),
    ranks: ['Apprenti faussaire', 'Faussaire', 'Faussaire confirmé', 'Maître faussaire', 'Génie du faux'],
    jobs: () => { const y = yearNow(); return [
      y < 1500 ? { n: 'Imiter le sceau d\'un seigneur', d: 'Une fausse charte', need: 0, ch: .6, g: [100, 1500], h: 10, rep: 6, y: 3, ok: ['Ta fausse charte donne un moulin à ton client. Le seigneur ne se souvient pas l\'avoir signée, mais le sceau est là.'], ko: ['Le sceau était à l\'envers. Le chancelier a souri.'] }
        : { n: 'Fabriquer de faux papiers', d: 'Une nouvelle identité', need: 0, ch: .6, g: [400, 4000], h: 10, rep: 6, y: 3, ok: ['Ton client a maintenant un nouveau nom et dix ans de moins.'], ko: ['Tu as fait une faute d\'orthographe au nom du pays.'] },
      y < 1750 ? { n: 'Fabriquer une fausse relique', d: 'Le doigt d\'un saint, ou d\'un voisin', need: 1, ch: .55, g: [500, 6000], h: 12, rep: 10, y: 3, q: 'escroquerie', ok: ['Une abbaye achète ton « tibia de saint Martin ». Les pèlerins affluent.'], ko: ['L\'évêque a fait compter les tibias de saint Martin. Il en avait déjà sept.'] }
        : { n: 'Peindre un faux tableau de maître', d: 'Un Vermeer de ta cuisine', need: 1, ch: .5, g: [5000, 60000], h: 16, rep: 12, y: 4, ok: ['Ton faux est entré dans une grande collection. Un historien d\'art a écrit un livre dessus.'], ko: ['L\'analyse des pigments a trahi ton faux : tu avais utilisé un feutre.'] },
      y >= 1800 ? { n: 'Imprimer de faux billets', d: 'La planche à billets maison', need: 2, ch: .45, g: [10000, 100000], h: 28, rep: 16, y: 10, q: 'fausse monnaie', ok: ['Tes billets passent partout. Même ta boulangère n\'y voit que du feu.'], ko: ['Tes billets avaient le même numéro de série. Tous.'] }
        : { n: 'Rogner des pièces d\'or', d: 'Un peu de métal de chaque pièce', need: 2, ch: .5, g: [2000, 15000], h: 20, rep: 14, y: 8, q: 'fausse monnaie', ok: ['Des milliers de pièces un peu plus légères. Tu as un petit tas d\'or dans un pot de chambre.'], ko: ['Un changeur a pesé tes pièces. Il a appelé le guet.'] },
      y >= 2021 ? { n: 'Vendre des œuvres « générées » comme authentiques', d: 'L\'IA peint, tu signes', need: 3, ch: .45, g: [30000, 300000], h: 22, rep: 20, y: 5, q: 'escroquerie', ok: ['Un collectionneur a payé une fortune un « inédit de Basquiat » sorti d\'une IA en dix secondes.'], ko: ['Un expert a repéré les mains à six doigts.'] }
        : { n: 'Faux chef-d\'œuvre pour un musée', d: 'Le coup d\'une vie', need: 3, ch: .4, g: [50000, 400000], h: 25, rep: 22, y: 6, ok: ['Ton faux est accroché au musée. Tu vas le voir le dimanche, en souriant.'], ko: ['Le musée a fait passer ton faux aux rayons X. On voyait ta liste de courses dessous.'] }
    ]; } },
  hit: { n: 'Tueur à gages', from: -500, age: 18, d: 'Contrats, discrétion, gants en cuir', q: 'assassinat', cops: () => yearNow() >= 1907 ? 'la brigade criminelle' : copName(),
    ranks: ['Homme de main', 'Nettoyeur', 'Tueur à gages', 'Professionnel', 'Légende du milieu'],
    jobs: () => [
      { n: 'Accepter un petit contrat', d: () => `Cible : ${pick(['un usurier véreux', 'un comptable qui en savait trop', 'un mari jaloux', 'un rival de ton client', 'un indic du quartier'])}`, need: 0, ch: .55, g: [2000, 15000], h: 18, rep: 8, y: 20, ok: ['Contrat rempli. Tu as rendu les gants, gardé l\'enveloppe.', 'Propre, rapide, sans témoin. Ton client t\'a envoyé une bouteille.'], ko: ['La cible avait un garde du corps. Toi, maintenant, tu as de gros ennuis.', 'Un témoin a tout vu depuis sa fenêtre. Il avait des jumelles et beaucoup de temps libre.'] },
      { n: 'Contrat sur un caïd', d: 'Le milieu te regarde', need: 2, ch: .45, g: [20000, 120000], h: 28, rep: 16, y: 25, ok: ['Le caïd ne gênera plus personne. Toutes les bandes de la ville connaissent maintenant ton surnom.'], ko: ['Le caïd avait été prévenu. Il t\'attendait avec ses amis, et la police attendait derrière.'] },
      { n: 'Contrat sur une personnalité', d: 'L\'affaire de l\'année', need: 4, ch: .35, g: [200000, 1500000], h: 45, rep: 25, y: 30, ok: [yearNow() < 1950 ? 'Les gazettes ne parlent que de ça. Tu lis, tranquille, depuis la campagne.' : 'Les chaînes d\'info ne parlent que de ça. Tu regardes, tranquille, depuis une île.'], ko: ['Le contrat était un piège tendu par les services secrets.'] },
      { n: 'Faire disparaître les preuves', d: 'L\'enquête s\'essouffle', need: 1, ch: .7, g: [0, 0], h: -25, rep: 2, y: 3, q: 'association de malfaiteurs', ok: [yearNow() < 1950 ? 'Un grand feu dans la cheminée, un sac lesté au fond de la rivière. Il n\'y a plus rien.' : 'Un feu de jardin, une voiture compressée, un téléphone au fond du canal. Il n\'y a plus rien.'], ko: [yearNow() < 1950 ? 'Tu as jeté le sac dans la rivière. Un pêcheur l\'a remonté le lendemain.' : 'Tu as jeté le téléphone dans le canal. Il est tombé sur une péniche de police.'] }
    ] },
  pirate: { n: 'Pirate', from: 1500, to: 1830, age: 13, d: 'Le drapeau noir et le rhum', q: 'piraterie', cops: () => 'la marine de guerre',
    ranks: ['Mousse', 'Matelot pirate', 'Quartier-maître', 'Capitaine', 'Terreur des mers'],
    jobs: () => [
      { n: 'Aborder un navire marchand', d: 'Des barils, des étoffes, du rhum', need: 0, ch: .6, g: [300, 4000], h: 12, rep: 8, y: 8, ok: ['Abordage réussi. L\'équipage marchand s\'est rendu en voyant votre drapeau, et ta tête.', 'Une cargaison d\'épices et un perroquet. Le perroquet reste avec toi.'], ko: ['Le marchand avait des canons cachés. Votre navire rentre à la nage.'] },
      { n: 'Prendre un galion espagnol', d: 'L\'or des Amériques', need: 2, ch: .45, g: [10000, 80000], h: 25, rep: 16, y: 15, ok: ['Les cales du galion débordaient d\'or. Toute la Tortue boit à ta santé.'], ko: ['Le galion était escorté par toute une flotte. Ça a très mal fini.'] },
      { n: 'Enterrer ton trésor', d: 'Une île, une carte, une croix', need: 1, ch: .8, g: [0, 0], h: -18, rep: 3, y: 1, ok: ['Ton coffre est enterré sous un cocotier. Tu as dessiné la carte. Tu l\'as déjà perdue.'], ko: ['Ton second t\'a vu enterrer le coffre. Le coffre a disparu, ton second aussi.'] },
      { n: 'Fomenter une mutinerie', d: 'Le capitaine, c\'est toi maintenant', need: 2, ch: .5, g: [0, 0], h: 5, rep: 18, y: 10, rank: 3, ok: ['L\'équipage a voté. L\'ancien capitaine part sur une chaloupe avec un biscuit. Tu es capitaine !'], ko: ['La mutinerie a échoué. On te fait marcher sur la planche, mais tu sais nager.'] }
    ],
    exit: { n: 'Accepter une lettre de marque', d: 'Devenir corsaire, en règle', need: 2, run: () => { const p = S.p; p.ill0 = p.ill && p.ill.rank; p.ill = null; crimState().heat = 0; crimState().enq = 0; fx({ happy: 8 }); const y = yearNow(), who = S.p.country !== 'FR' ? 'Le roi' : y >= 1792 && y < 1799 ? 'La République' : y >= 1799 && y < 1804 ? 'Le Premier consul' : y >= 1804 && y < 1815 ? 'L\'Empereur' : 'Le roi'; const cap = (S.p.ill0 || 0) >= 3, d = jobDef('corsaire', 'job'); if (d) { startJob(d); if (cap && d.ladder) { S.p.job.lvl = 1; S.p.job.title = gt(d.ladder[1].t); S.p.job.salary = Math.round(S.p.job.salary * 2.5); } } return [`${who} te pardonne tout contre une part de tes prises. Te voilà ${cap ? 'capitaine corsaire' : 'corsaire'}, avec un vrai papier, une solde et le même chapeau.`, 'big']; } } }
};
const illOpen = () => Object.entries(ILL).filter(([k, c]) => avail(c));
const illRank = (i = S.p.ill) => [20, 45, 70, 90].filter(t => i.rep >= t).length;
function illStart(k) {
  const p = S.p, C = ILL[k];
  if (p.age < C.age) return [`Dès ${C.age} ans.`, 'x'];
  p.ill = { k, rep: 5, n: 0, y: yearNow(), rank: 0 };
  const intro = C.intro || { hack: 'Un forum, un pseudo ridicule et un sweat à capuche. Tu entres dans le monde du piratage.', arms: 'Un contact, une première caisse et un regard qui en dit long. Te voilà dans le commerce des armes.', forge: 'Une loupe, des encres, une main sûre. Tu apprends le métier de faussaire.', hit: 'Un homme t\'a donné une enveloppe et un nom. Tu n\'as pas posé de question. Te voilà dans le métier.', pirate: 'Tu signes le code de la piraterie d\'une croix. Le capitaine te tend un sabre et une serpillière.' }[k];
  return [`${intro} Tout se gère depuis l'onglet Carrière.`, 'big'];
}
function illJob(j) {
  const p = S.p, i = p.ill, C = ILL[i.k], cs = crimState();
  if (p.prison) return ['Pas depuis la prison.', 'x'];
  if (lim('ill', 3)) return ['Trois coups par an, c\'est déjà beaucoup. Fais-toi oublier un peu.', 'x'];
  const ch = j.ch + (p.st.smarts - 50) / 400 + luck() / 5 + i.rank * .03 - cs.heat / 350;
  if (chance(ch)) {
    const g = Math.round(rnd(j.g[0], j.g[1]) * crimeScale() * (yearNow() < 1914 ? 3 : 1));
    if (g) { if (yearNow() >= 1950 && g >= 600) fx({ dirty: g }); else fx({ money: g }); }
    if (j.h < 0) { cs.heat = Math.max(0, cs.heat + j.h); cs.enq = Math.max(0, cs.enq + j.h); } else heat(j.h, C.cops());
    i.rep = clamp(i.rep + j.rep); i.n++;
    if (j.rank != null) i.rep = Math.max(i.rep, 70);
    const extra = j.on ? j.on() || '' : '';
    const r0 = i.rank; i.rank = illRank(i); cs.rep = clamp(cs.rep + 3); fx({ happy: rnd(2, 6) });
    return [`${pick(j.ok)}${extra}${g ? ` Gain : ${fmt(g)}${yearNow() >= 1950 && g >= 600 ? ', en argent sale' : ''}.` : ''}${i.rank > r0 ? ` Te voilà ${C.ranks[i.rank].toLowerCase()}.` : ''}`, 'g'];
  }
  heat(Math.abs(j.h) * 1.3, C.cops()); i.rep = clamp(i.rep - 4);
  if (chance(.4 + cs.heat / 250)) return arrest(j.y, pick(j.ko), j.q || C.q);
  fx({ happy: -5, health: -rnd(0, 8) });
  return [`${pick(j.ko)} Tu t'en sors de justesse.`, 'b'];
}
function illActions() {
  const p = S.p, i = p.ill; if (!i) return [];
  const C = ILL[i.k], L = C.jobs().filter(j => !j.from || yearNow() >= j.from).map(j => {
    const n = typeof j.n === 'function' ? j.n() : j.n, d = typeof j.d === 'function' ? j.d() : j.d;
    return { n, d: i.rank < j.need ? `Dès le rang ${C.ranks[j.need].toLowerCase()}` : d, dis: i.rank < j.need, run: () => illJob(j) };
  });
  if (C.exit) L.push({ n: C.exit.n, d: i.rank < C.exit.need ? `Dès le rang ${C.ranks[C.exit.need].toLowerCase()}` : C.exit.d, dis: i.rank < C.exit.need, run: C.exit.run });
  L.push({ n: 'Se faire oublier', d: 'La pression retombe un peu', run: () => { if (lim('illlow', 1)) return ['Tu es déjà invisible.', 'x']; const c = crimState(); c.heat = Math.max(0, c.heat - 20); c.enq = Math.max(0, c.enq - 15); i.rep = clamp(i.rep - 3); return ['Tu restes chez toi, tu fais des puzzles. Personne ne parle de toi cette année.', 'n']; } });
  L.push({ n: 'Raccrocher', danger: 1, run: () => { p.ill = null; return [pick(['Tu raccroches. Tu ranges tes outils dans un carton, au fond du grenier.', 'Fini. Tu te promets une vie honnête. Tu tiens au moins jusqu\'à jeudi.']), 'n']; } });
  return L;
}
function illSection() {
  const p = S.p, i = p.ill, C = ILL[i.k], cs = crimState();
  return { h: C.n, html: `<div class="card kv">${kv('Activité', esc(C.n))}${kv('Rang', esc(C.ranks[i.rank]))}${kv('Coups réussis', i.n)}${barKV(`Réputation (${i.rep})`, i.rep, '--warn')}${barKV(`Pression (${cs.heat})`, cs.heat, '--bad')}</div>`,
    items: mapActs(illActions(), C.n, 'skull', '#e05d5d') };
}
function illYear() {
  const p = S.p, i = p.ill; if (!i || p.prison) return;
  if (!avail(ILL[i.k])) { p.ill = null; say(`Ton métier de ${ILL[i.k].n.toLowerCase()} n'existe plus à cette époque. Tu raccroches.`, 'n'); return; }
  i.rep = Math.max(0, i.rep - 2); i.rank = illRank(i);
  if (chance(.12)) queue('ill_betray');
}
crimeYear = (orig => () => { orig(); illYear(); })(crimeYear);
ev({ id: 'ill_betray', title: 'Une trahison', if: s => !!s.p.ill && !s.p.prison,
  t: s => `Un ancien complice s'est fait arrêter. Il pourrait donner ton nom pour sauver sa peau.`,
  c: [
    ['Lui payer un bon avocat', s => { const m = Math.round(15000 * crimeScale()); fx({ money: -m }); return chance(.7) ? [`${fmt(m)} d'honoraires, et ton complice se tait. Il t'envoie une carte de remerciement depuis sa cellule.`, 'g'] : arrest(4, 'Il a parlé quand même. Les avocats ne font pas de miracles.', ILL[s.p.ill.k].q); }],
    ['Faire profil bas', s => { if (chance(.55)) { crimState().heat = Math.max(0, crimState().heat - 10); return ['Il n\'a rien dit. Ou alors personne ne l\'a cru.', 'n']; } return arrest(4, 'Il a tout balancé, ton adresse comprise.', ILL[s.p.ill.k].q); }],
    ['Disparaître quelque temps', s => { s.p.city = otherCity(s.p.country, s.p.city); s.p.ill.rep = clamp(s.p.ill.rep - 10); return [`Tu refais ta vie ${aArt(s.p.city)} le temps que ça se tasse.`, 'n']; }]
  ] });
ev({ id: 'ill_offer', a: [16, 45], w: 1, title: 'Une offre de boulot', if: s => !s.p.ill && !s.p.prison && !s.p.mil && illOpen().length > 0 && (s.p.record > 0 || (s.p.crim && s.p.crim.rep > 25)),
  init: () => ({ k: (pick(illOpen()) || ['forge'])[0] }),
  t: (s, c) => `Quelqu'un a entendu parler de toi. On te propose de devenir ${ILL[c.k].n.toLowerCase()}. « Pas de contrat, pas de retraite, mais du liquide. »`,
  c: [['Accepter', (s, c) => illStart(c.k)], ['Refuser', () => ['Tu refuses. Tu gardes la carte de visite, au cas où.', 'n']]] });

/* ---------- Activité « Carrière illégale » dans l'onglet Activités ---------- */
ACTIVITIES.splice(ACTIVITIES.findIndex(a => a.id === 'casse') + 1, 0,
  { id: 'illcareer', cat: 'illegal', ic: 'skull', from: -600, n: 'Carrière illégale', d: 'Hacker, trafiquant d\'armes, faussaire, tueur à gages, pirate', w: 'free',
    ok: p => p.age >= 13 && !p.ill && illOpen().length > 0, why: p => p.ill ? `Tu es déjà ${ILL[p.ill.k].n.toLowerCase()}` : 'Dès 13 ans',
    menu: () => illOpen().map(([k, C]) => ({ n: C.n, d: S.p.age >= C.age ? C.d : `Dès ${C.age} ans`, dis: S.p.age < C.age, run: () => illStart(k) })) });
