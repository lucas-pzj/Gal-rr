/* ===== GALÈRE v5.48 — encore plus d'illégal : crimes de pouvoir, crimes en famille, meurtres sur commande,
   40 nouveaux délits, cinq nouvelles carrières (parrain, gentleman cambrioleur, contrebandier, escroc international, gourou)
   et un trafic d'armes plus riche. Toujours abstrait, jamais de mode d'emploi. ===== */

Object.assign(QUALIF, {
  'détournement de fonds publics': 10, 'fraude électorale': 2, 'trafic d\'influence': 10, 'abus de biens sociaux': 5, 'délit d\'initié': 5,
  'abus de confiance': 5, 'favoritisme': 2, 'concussion': 5, 'fraude fiscale aggravée': 7, 'intelligence avec une puissance étrangère': 30,
  'usurpation d\'identité': 5, 'usurpation de fonction': 3, 'empoisonnement': 30, 'mariage blanc': 5, 'abus de faiblesse': 3,
  'dénonciation calomnieuse': 5, 'vol en réunion': 5, 'vol sacrilège': 5
});
CRIME_FAM.pouvoir = 'Crimes de pouvoir';
crimesOpen = () => CRIMES.filter(c => avail(c) && (!c.req || c.req(S.p)));
const hasOff = p => !!(p.pol && p.pol.off), hasJob = p => !!(p.job && !p.job.paused), hasCo = p => !!(p.cos && p.cos.length);

const NEW_CRIMES2 = [
  /* Crimes de pouvoir (réservés à ceux qui ont un poste, un mandat, une boîte ou un titre) */
  CR('bribe', 'Toucher un pot-de-vin', 'Une enveloppe pour fermer les yeux', { fam: 'pouvoir', from: -2000, age: 18, ch: .55, g: [1000, 15000], h: 10, y: 4, q: 'corruption', req: p => hasJob(p) || hasOff(p) || isNoble(p),
    ok: ['Une enveloppe kraft glissée sous un dossier. Le dossier passe, l\'enveloppe aussi.', 'Un « cadeau » d\'un entrepreneur reconnaissant. Tu ne sais même plus ce que tu as signé.'],
    ko: ['L\'enveloppe était filmée par une caméra cachée. Le reportage passe au journal du soir.', 'Le corrupteur a été arrêté et il a gardé tous les reçus. Tous.'] }),
  CR('detourn', 'Détourner des fonds publics', 'Le budget de la piscine municipale', { fam: 'pouvoir', from: -500, age: 21, ch: .5, g: [10000, 120000], h: 18, y: 6, q: 'détournement de fonds publics', req: hasOff,
    ok: ['La piscine municipale coûtera trois fois plus cher que prévu. Ta maison de campagne, elle, a une piscine.', 'Des subventions pour une association fantôme. Elle organise surtout tes vacances.'],
    ko: ['La Cour des comptes a épluché ton budget. Elle a trouvé ta maison de campagne.', 'Ton comptable a tout raconté aux enquêteurs pour sauver sa peau.'] }),
  CR('fictif', 'Créer des emplois fictifs', 'Ta famille payée à ne rien faire', { fam: 'pouvoir', from: 1900, age: 21, ch: .55, g: [8000, 60000], h: 14, y: 5, q: 'détournement de fonds publics', req: hasOff,
    ok: ['Ton neveu est « conseiller spécial » depuis trois ans. Personne ne l\'a jamais vu au bureau.', 'Ta femme de ménage est attachée parlementaire. Elle ne le sait pas.'],
    ko: ['Un journal satirique a révélé que ton assistant parlementaire est ton chien.', 'Les enquêteurs ont demandé à voir le travail de ton neveu. Il n\'y a rien.'] }),
  CR('elec', 'Truquer une élection', 'Bourrer les urnes, faire voter les morts', { fam: 'pouvoir', from: 1789, age: 18, ch: .5, g: [0, 0], h: 16, y: 2, q: 'fraude électorale', req: p => !!p.pol,
    ok: ['Les morts du cimetière ont beaucoup voté cette année. Et pour toi, comme par hasard.', 'Trois cents bulletins de plus dans l\'urne. Ton score est historique.'],
    ko: ['Ta commune a eu 140 % de participation. Le préfet a trouvé ça suspect.', 'Un assesseur t\'a vu glisser une liasse de bulletins dans l\'urne. Il avait un téléphone.'] }),
  CR('influ', 'Faire du trafic d\'influence', 'Tes relations ont un prix', { fam: 'pouvoir', from: 1500, age: 21, ch: .55, g: [3000, 40000], h: 12, y: 4, q: 'trafic d\'influence', req: p => hasOff(p) || isNoble(p) || hasJob(p),
    ok: ['Un coup de fil au bon ministre et ton client obtient son permis de construire. Ta commission est généreuse.', 'Tu as « présenté » un homme d\'affaires à un préfet. Ça vaut de l\'or, apparemment.'],
    ko: ['Ton téléphone était sur écoute. Les enquêteurs ont tout, même tes blagues.', 'Le préfet était honnête et il a porté plainte. Ça arrive.'] }),
  CR('abs', 'Abus de biens sociaux', 'Ta boîte paie ta vie', { fam: 'pouvoir', from: 1930, age: 18, ch: .55, g: [5000, 50000], h: 10, y: 3, q: 'abus de biens sociaux', req: hasCo,
    ok: ['Ta boîte a payé ta voiture, ta villa et le mariage de ta fille. Tout est passé en « frais de représentation ».', 'Le jet de la société t\'emmène en vacances. Officiellement, c\'est un séminaire.'],
    ko: ['Un associé a épluché les comptes. Il a trouvé le mariage de ta fille.', 'Le commissaire aux comptes a refusé de certifier les comptes. Puis il a appelé le procureur.'] }),
  CR('initie', 'Faire un délit d\'initié', 'Acheter juste avant la bonne nouvelle', { fam: 'pouvoir', from: 1970, age: 18, ch: .5, g: [5000, 80000], h: 14, y: 3, q: 'délit d\'initié', req: p => hasCo(p) || hasJob(p),
    ok: ['Tu as acheté des actions la veille du rachat. Coup de chance, évidemment.', 'Un tuyau entendu à la machine à café, un ordre de Bourse, et ton compte explose.'],
    ko: ['L\'Autorité des marchés a remarqué que tu avais tout acheté la veille. À 3 h du matin.', 'Ton beau-frère s\'est vanté au barbecue. Le gendarme de la Bourse était invité.'] }),
  CR('caisse', 'Puiser dans la caisse de ta boîte', 'Personne ne compte les petites sommes', { fam: 'pouvoir', from: 1800, age: 16, ch: .6, g: [200, 4000], h: 8, y: 2, q: 'abus de confiance', req: hasJob,
    ok: ['Un petit prélèvement par-ci, un autre par-là. La caisse a ses mystères.', 'Tes notes de frais sont des œuvres de fiction. Personne ne les lit.'],
    ko: ['Ton patron a installé une caméra au-dessus de la caisse. Elle a tout vu.', 'Le comptable a remarqué que tu déjeunais quatre fois par jour en notes de frais.'] }),
  CR('offres', 'Truquer un appel d\'offres', 'Le marché va au copain', { fam: 'pouvoir', from: 1950, age: 21, ch: .5, g: [5000, 60000], h: 14, y: 3, q: 'favoritisme', req: p => hasOff(p) || hasCo(p),
    ok: ['Le marché du nouveau rond-point est allé à ton beau-frère. Le rond-point est très cher.', 'Les autres entreprises ont reçu le cahier des charges trop tard. Quel dommage.'],
    ko: ['Une entreprise écartée a porté plainte. Elle avait gardé tous tes mails.', 'Le rond-point s\'est effondré à l\'inauguration. Les enquêteurs ont regardé qui l\'avait construit.'] }),
  CR('venal', 'Vendre une charge contre de l\'or', 'Simonie et vénalité', { fam: 'pouvoir', from: 500, to: 1789, age: 18, ch: .6, g: [500, 6000], h: 8, y: 2, q: 'corruption', req: p => isNoble(p) || hasOff(p) || !!p.royal,
    ok: ['Tu as vendu une charge de juge à un marchand qui ne sait pas lire. Il porte très bien la robe.', 'Un évêché vendu au plus offrant. Le nouvel évêque ne connaît pas une prière.'],
    ko: ['L\'acheteur s\'est plaint au roi d\'avoir payé trop cher.', 'Un prédicateur te dénonce en chaire tous les dimanches.'] }),
  CR('concuss', 'Lever un impôt pour ta poche', 'Une taxe qui n\'existe pas', { fam: 'pouvoir', from: -500, to: 1789, age: 18, ch: .55, g: [500, 8000], h: 12, y: 3, q: 'concussion', req: p => isNoble(p) || !!p.royal || hasOff(p),
    ok: ['Tu as inventé une « taxe sur les fenêtres ouvertes ». Les paysans paient en grognant.', 'L\'impôt sur les moulins à vent rapporte bien. Il n\'y a pas de moulin à vent.'],
    ko: ['Les paysans se sont révoltés et ont brûlé ton registre. Et ta grange.', 'Le roi a envoyé un intendant vérifier tes comptes. Il les a vérifiés.'] }),
  CR('offshore', 'Planquer ton argent dans un paradis fiscal', 'Une société écran aux îles Caïmans', { fam: 'pouvoir', from: 1960, age: 21, ch: .55, g: [5000, 60000], h: 10, y: 4, q: 'fraude fiscale aggravée', req: p => p.money >= 100000,
    ok: ['Une société écran aux îles Caïmans, un trust au Delaware. Le fisc français ne voit qu\'un compte vide.', 'Ton argent fait du tourisme fiscal. Il revient bronzé.'],
    ko: ['Une fuite de documents mondiale. Ton nom est dans les « Papers » avec trois footballeurs et un roi.', 'Ton banquier suisse a été arrêté. Il avait un carnet très complet.'] }),
  CR('journalist', 'Acheter un journaliste', 'Un bon article contre une enveloppe', { fam: 'pouvoir', from: 1830, age: 21, ch: .55, g: [0, 0], h: 8, y: 2, q: 'corruption', req: p => !!p.pol || hasCo(p) || (p.fame || 0) > 30,
    ok: ['Le journal titre « Un homme exceptionnel ». Il parle de toi. Tu as payé la une.', 'Ton scandale disparaît des journaux du jour au lendemain. Il a coûté une croisière.'],
    ko: ['Le journaliste a publié ta proposition de pot-de-vin, avec l\'enregistrement.', 'Un confrère du journaliste a fait un article sur l\'article. Avec ton nom.'] }),
  CR('secrets', 'Vendre des secrets d\'État', 'Une puissance étrangère paie bien', { fam: 'pouvoir', from: 1800, age: 21, ch: .45, g: [20000, 200000], h: 25, y: 15, q: 'intelligence avec une puissance étrangère', req: p => hasOff(p) || !!p.mil || hasJob(p),
    ok: ['Une valise de documents échangée dans un parc contre une valise de billets. Tu te sens dans un film.', 'Une puissance étrangère te verse une rente. Ton nom de code est « Pivoine ».'],
    ko: ['Ton contact était un agent double. Les services de contre-espionnage t\'attendaient sur le banc.', 'Tu as laissé la clé USB dans le taxi. Le chauffeur travaillait pour les services.'] }),
  CR('indus', 'Vendre les secrets de ta boîte à un concurrent', 'Espionnage industriel', { fam: 'pouvoir', from: 1900, age: 18, ch: .5, g: [3000, 40000], h: 12, y: 3, q: 'abus de confiance', req: hasJob,
    ok: ['La recette secrète de ton entreprise est partie chez le concurrent. Ta prime de fin d\'année aussi, d\'une autre façon.', 'Un dossier technique copié, un rendez-vous discret, une grosse enveloppe.'],
    ko: ['Le service informatique a vu passer tes téléchargements à minuit. Ils ont tout gardé.', 'Le concurrent t\'a dénoncé·e : il ne fait pas confiance aux traîtres.'] }),
  /* Meurtres (jamais gores) */
  CR('witness', 'Liquider un témoin gênant', 'Il en sait trop', { fam: 'violence', from: -3000, age: 18, ch: .45, g: [0, 0], h: 30, y: 20, q: 'meurtre',
    ok: ['Le témoin ne témoignera pas. Le procès de ton ami s\'effondre faute de preuves.', 'On ne reverra plus ce témoin. L\'enquête piétine.'],
    ko: ['Le témoin avait une protection policière. Tu as été arrêté·e avant d\'approcher.', 'Le témoin a survécu, et il a maintenant beaucoup plus de choses à raconter.'],
    koOld: ['Le témoin s\'était réfugié chez le seigneur. Ses hommes d\'armes t\'ont attrapé·e.', 'Le témoin a survécu, et il a maintenant beaucoup plus de choses à raconter.'] }),
  CR('rival', 'Assassiner un rival', 'Un concurrent de trop', { fam: 'violence', from: -3000, age: 18, ch: .4, g: [0, 0], h: 32, y: 25, q: 'assassinat',
    ok: ['Ton rival a disparu de la circulation. Ton business, lui, se porte à merveille.', 'Tes concurrents ont compris le message. Ils ont tous fermé boutique.'],
    ko: ['Ton rival était prévenu. Il t\'a attendu avec ses gardes du corps, et la police n\'était pas loin.', 'Tu t\'es trompé·e de cible. Le pauvre homme vendait des parapluies.'] }),
  CR('poison', 'Empoisonner un riche vieillard pour son héritage', 'Tu es sur le testament', { fam: 'violence', from: -500, age: 18, ch: .45, g: [10000, 100000], h: 30, y: 25, q: 'empoisonnement',
    ok: ['Le vieux baron est mort « de vieillesse ». Le testament te laisse une belle part.', 'Une tisane un peu spéciale et le notaire t\'appelle une semaine plus tard. Tu fais semblant d\'être surpris·e.'],
    ko: ['Le médecin a fait une autopsie. Il a trouvé ta tisane.', 'La gouvernante t\'a vu·e verser le flacon. Elle n\'a jamais aimé ta tête.'] }),
  /* Vols et braquages */
  CR('casino', 'Braquer un casino', 'Le coup à la Ocean\'s Eleven', { fam: 'vol', from: 1850, age: 18, ch: .3, g: [20000, 200000], h: 35, y: 15, q: 'vol à main armée',
    ok: ['Les coffres du casino se sont vidés pendant que la sécurité regardait un faux incendie. Du travail d\'artiste.', 'Tu repars avec des sacs de jetons et de billets. Le directeur du casino pleure dans sa cravate.'],
    ko: ['Le casino avait deux cents caméras. Tu en avais repéré douze.', 'Ton complice a misé sa part à la roulette avant de partir. Il a tout perdu, puis il a parlé.'] }),
  CR('jewel', 'Braquer une bijouterie', 'Une vitrine, un marteau, trente secondes', { fam: 'vol', from: 1800, age: 17, ch: .4, g: [5000, 60000], h: 25, y: 10, q: 'vol à main armée',
    ok: ['Trente secondes chrono et la vitrine est vide. Tu as même pris le présentoir.', 'Des montres, des bagues, un collier de diamants. Le bijoutier n\'a même pas eu le temps de crier.'],
    ko: ['La vitrine était blindée. Ton marteau a rebondi et t\'a cassé le nez.', 'Une alarme silencieuse. Les policiers étaient là avant que tu ressortes.'] }),
  CR('copper', 'Voler du cuivre sur les voies ferrées', 'Les trains attendront', { fam: 'vol', from: 1950, age: 16, ch: .6, g: [200, 2000], h: 8, y: 2, q: 'vol simple',
    ok: ['Des kilomètres de câbles de cuivre revendus à la ferraille. Des milliers de passagers en retard.', 'Ton fourgon déborde de cuivre. Le ferrailleur ne pose pas de questions.'],
    ko: ['Le câble était sous tension. Tu as eu une coupe de cheveux très originale.', 'La SNCF avait installé des caméras. Tu es en photo, une bobine dans les bras.'] }),
  CR('catalyst', 'Voler des pots catalytiques', 'Trois minutes sous une voiture', { fam: 'vol', from: 1995, age: 16, ch: .6, g: [300, 3000], h: 8, y: 2, q: 'vol simple',
    ok: ['Trois minutes sous une voiture, une scie, et un pot catalytique de plus. Les métaux rares paient bien.', 'Tout un parking dépouillé cette nuit. Le matin, la rue entière fait un bruit de tracteur.'],
    ko: ['Le propriétaire est sorti avec sa batte de baseball. Il était en pyjama, et très énervé.', 'Tu t\'es coincé·e sous la voiture. La police t\'a sorti·e par les pieds.'] }),
  CR('bikes', 'Voler des vélos', 'Une pince et un camion', { fam: 'vol', from: 1890, age: 12, ch: .7, g: [50, 600], h: 4, y: 1, q: 'vol simple',
    ok: ['Une pince coupante, une camionnette, et vingt vélos de plus. Les étudiants rentreront à pied.', 'Un vélo électrique hors de prix, attaché avec un antivol en carton. Merci.'],
    ko: ['Le vélo avait une puce GPS. Le propriétaire t\'a retrouvé·e avant la police.', 'Tu as volé le vélo d\'un gendarme. Devant la gendarmerie.'] }),
  CR('riot', 'Piller pendant une émeute', 'Tout le monde le fait', { fam: 'vol', from: 1789, age: 13, ch: .65, g: [100, 2000], h: 10, y: 2, q: 'vol en réunion',
    ok: ['Dans le chaos, tu es reparti·e avec une télé, des baskets et une plante verte.', 'La boutique était ouverte, enfin, la vitrine l\'était. Tu as pris ce que tu pouvais porter.'],
    ko: ['Tu as été filmé·e par un drone, une télé sur la tête. La photo fait le tour du pays.', 'La police a bouclé le quartier. Tu courais avec un frigo, ça ralentit.'],
    koOld: ['Les gardes ont bouclé le quartier. Tu courais avec un jambon, ça ralentit.', 'Un voisin t\'a dénoncé·e. Tu avais gardé le chandelier du boulanger.'] }),
  CR('bells', 'Voler les cloches d\'une église', 'Le bronze se revend bien', { fam: 'epoque', from: 700, to: 1900, age: 17, ch: .45, g: [300, 3000], h: 14, y: 3, q: 'vol sacrilège',
    ok: ['Une cloche de 300 kilos, une charrette et beaucoup de sueur. Le fondeur te paie au poids.', 'Le village s\'est réveillé sans cloches. Personne n\'a raté la messe : personne n\'est venu.'],
    ko: ['La cloche est tombée de la charrette au milieu de la place. Tout le village est sorti.', 'Le sonneur dormait dans le clocher. Il a sonné l\'alarme avec la cloche que tu volais.'] }),
  CR('relicsteal', 'Voler les reliques d\'une abbaye', 'Le crâne d\'un saint attire les pèlerins', { fam: 'epoque', from: 700, to: 1600, age: 16, ch: .45, g: [300, 4000], h: 14, y: 4, q: 'vol sacrilège',
    ok: ['Tu as volé le crâne de saint Germain. Une abbaye rivale te le rachète une fortune pour attirer les pèlerins.', 'Les os d\'un saint quittent leur abbaye en pleine nuit. Les moines pleurent, tu comptes l\'or.'],
    ko: ['Les moines t\'ont attrapé·e avec le reliquaire. Ils prient pour toi en tapant fort.', 'L\'abbé a lancé une excommunication. Tes voisins ne t\'adressent plus la parole.'] }),
  CR('hotel', 'Partir de l\'hôtel avec tout le mobilier', 'Peignoir, télé, minibar', { fam: 'petit', from: 1900, age: 16, ch: .7, g: [50, 600], h: 3, y: .3, q: 'vol simple',
    ok: ['Peignoir, serviettes, télé, minibar et lampe de chevet. Ta valise pèse 80 kilos.', 'Tu as même pris le tableau au-dessus du lit. Il était laid, mais il est à toi.'],
    ko: ['La femme de chambre a remarqué que la télé n\'était plus là. La facture est salée.', 'Ta valise s\'est ouverte dans le hall. Le peignoir avait le logo de l\'hôtel.'] }),
  /* Arnaques */
  CR('fakemeds', 'Vendre de faux médicaments', 'Des pilules de craie', { fam: 'arnaque', from: 1900, age: 17, ch: .55, g: [500, 8000], h: 14, y: 4, q: 'contrefaçon',
    ok: ['Tes pilules « miracle » en craie se vendent sur internet. Elles ne soignent rien, mais elles ne tuent personne non plus.', 'Des cartons de faux médicaments écoulés sur les marchés. Ton chiffre est bon, ta conscience moins.'],
    ko: ['Un client est allé voir un vrai médecin. Le médecin a appelé la police.', 'Les douanes ont saisi tes cartons de pilules. Elles avaient le goût de craie, apparemment.'] }),
  CR('charity', 'Monter une fausse association caritative', 'Pour les enfants, soi-disant', { fam: 'arnaque', from: 1901, age: 18, ch: .55, g: [2000, 25000], h: 12, y: 5, q: 'escroquerie',
    ok: ['« Des chiots pour les orphelins » récolte des milliers d\'euros. Il n\'y a ni chiots, ni orphelins.', 'Ton gala de charité a été un succès. La seule personne aidée, c\'est toi.'],
    ko: ['Un journaliste a demandé à voir les orphelins. Tu lui as montré tes neveux.', 'L\'administration fiscale a regardé tes comptes. Ta « cause » a une Porsche.'] }),
  CR('pyramid', 'Lancer une vente pyramidale', 'Recrute tes amis, ils recruteront les leurs', { fam: 'arnaque', from: 1980, age: 18, ch: .5, g: [1000, 20000], h: 10, y: 3, q: 'escroquerie',
    ok: ['Tes « compléments alimentaires révolutionnaires » se vendent par réunions Tupperware. Tes recrues recrutent à leur tour.', 'Ton réseau compte trois cents vendeurs. Ils ont perdu leurs économies, toi tu as un yacht.'],
    ko: ['Tes recrues ont porté plainte en groupe. Elles sont très bien organisées, tu les as formées.', 'Ta tante a découvert qu\'elle avait acheté pour 8 000 € de shakers. Elle a appelé un avocat.'] }),
  CR('identity', 'Usurper l\'identité d\'un mort', 'Une nouvelle vie, celle d\'un autre', { fam: 'arnaque', from: 1900, age: 18, ch: .5, g: [1000, 15000], h: 12, y: 4, q: 'usurpation d\'identité',
    ok: ['Tu touches la pension d\'un monsieur décédé en 1987. Il a l\'air en pleine forme, sur le papier.', 'Tu as ouvert des crédits au nom d\'un défunt. Il ne se plaindra pas.'],
    ko: ['Le défunt aurait eu 112 ans. La caisse de retraite a voulu le rencontrer.', 'La veuve du mort a reçu les relevés bancaires. Elle n\'a pas apprécié.'] }),
  CR('fakecop', 'Racketter des automobilistes en faux policier', 'Un gyrophare acheté en ligne', { fam: 'arnaque', from: 1950, age: 18, ch: .5, g: [300, 3000], h: 14, y: 3, q: 'usurpation de fonction',
    ok: ['Tu as distribué des « amendes à payer en liquide » toute la journée. Les gens ont payé en s\'excusant.', 'Ton faux brassard et ton gyrophare font des miracles. Les automobilistes tremblent.'],
    ko: ['Tu as arrêté une vraie voiture de police. Ils ont trouvé ça très drôle, puis plus du tout.', 'Ton brassard disait « POLISSE ». Un automobiliste a remarqué.'] }),
  CR('antique', 'Vendre de faux meubles anciens', 'Une commode Louis XV de chez un discounter', { fam: 'arnaque', from: 1850, age: 18, ch: .55, g: [1000, 15000], h: 10, y: 3, q: 'escroquerie',
    ok: ['Ta « commode Louis XV » vieillie au marteau et au thé froid part chez un antiquaire de luxe.', 'Un collectionneur repart ravi avec un « fauteuil de Marie-Antoinette ». Tu l\'as monté avec une notice.'],
    ko: ['Un expert a trouvé une vis cruciforme dans ta commode Louis XV.', 'L\'acheteur a retourné le fauteuil. L\'étiquette du magasin était encore dessous.'] }),
  CR('wine', 'Vendre de la piquette comme grand cru', 'Une étiquette suffit', { fam: 'arnaque', from: 1700, age: 18, ch: .55, g: [500, 10000], h: 8, y: 2, q: 'escroquerie',
    ok: ['Ton vin de table relabellisé « Grand cru 1945 » a ravi un sommelier. Il a parlé de « notes de sous-bois ».', 'Des caisses de piquette vendues à prix d\'or à des amateurs fortunés. Ils adorent.'],
    ko: ['Ton « millésime 1945 » avait un code-barres.', 'Un vrai sommelier a goûté. Il a recraché, puis il a porté plainte.'] }),
  CR('horse', 'Doper un cheval de course', 'Un peu de café dans l\'avoine', { fam: 'arnaque', from: 1850, age: 17, ch: .5, g: [1000, 15000], h: 10, y: 2, q: 'corruption sportive',
    ok: ['Ton tocard à 40 contre 1 a gagné avec dix longueurs d\'avance. Il a couru jusqu\'au parking.', 'Le cheval était si dopé qu\'il a fait un tour de plus pour le plaisir. Tes paris rapportent gros.'],
    ko: ['Le contrôle antidopage du cheval était positif à tout. Même au café.', 'Le cheval s\'est endormi dans la ligne droite. Tu t\'étais trompé·e de produit.'] }),
  CR('falseadvisor', 'Arnaque au faux conseiller bancaire', '« Votre compte a été piraté »', { fam: 'cyber', from: 2010, age: 16, ch: .5, g: [1000, 12000], h: 10, y: 3, q: 'escroquerie',
    ok: ['Tu as convaincu un retraité de « sécuriser » ses économies sur ton compte. Il t\'a remercié.', 'Ton faux numéro de banque s\'affiche à l\'écran. Les virements arrivent.'],
    ko: ['Ta « victime » était une conseillère bancaire. Elle a enregistré l\'appel.', 'La banque a bloqué les virements et remonté jusqu\'à toi en une journée.'] }),
  CR('fakeshop', 'Ouvrir un faux site de vente en ligne', 'Des consoles à moitié prix, jamais livrées', { fam: 'cyber', from: 2005, age: 16, ch: .55, g: [1000, 15000], h: 12, y: 3, q: 'escroquerie',
    ok: ['Des centaines de consoles « en promo » vendues. Aucune n\'existe. Tu fermes le site au bout d\'un mois.', 'Ton site de baskets à -70 % cartonne. Les clients attendent toujours leur colis.'],
    ko: ['Une association de consommateurs a signalé ton site. Les enquêteurs ont suivi l\'argent.', 'Tu as livré une console, une seule, à un policier. Il a trouvé ça louche.'] }),
  CR('cryptojack', 'Miner de la crypto sur les ordinateurs des autres', 'Leurs ventilateurs font du bruit, toi tu encaisses', { fam: 'cyber', from: 2017, age: 15, ch: .55, g: [500, 8000], h: 8, y: 2, q: 'piratage informatique',
    ok: ['Dix mille ordinateurs minent pour toi sans le savoir. Leurs propriétaires se plaignent de la chaleur.', 'Ton script caché tourne sur les PC d\'une université. Ton portefeuille crypto grossit.'],
    ko: ['Un étudiant en informatique a trouvé ton script et ton pseudo dedans.', 'Ta propre facture d\'électricité t\'a trahi·e. Les enquêteurs ont suivi le courant.'] }),
  CR('streams', 'Revendre des abonnements de streaming piratés', 'Toutes les séries pour 5 € par mois', { fam: 'cyber', from: 2012, age: 14, ch: .6, g: [300, 4000], h: 6, y: 2, q: 'contrefaçon',
    ok: ['Mille clients paient 5 € par mois pour tes boîtiers pirates. Tout l\'immeuble regarde le foot gratuitement.', 'Ton serveur diffuse toutes les chaînes du monde. Même la chaîne météo du Kazakhstan.'],
    ko: ['Les ayants droit ont fait fermer ton serveur en plein match. Mille clients furieux ont ton adresse.', 'Tu as fait de la pub pour tes boîtiers sur ton vrai compte. Mauvaise idée.'] }),
  CR('carhack', 'Pirater une voiture connectée', 'Elle s\'ouvre avec ton téléphone', { fam: 'cyber', from: 2015, age: 16, ch: .5, g: [2000, 25000], h: 14, y: 3, q: 'vol simple',
    ok: ['La voiture de luxe s\'est ouverte toute seule et elle t\'a dit bonjour. Tu l\'as revendue en pièces.', 'Une valise électronique, trente secondes, et un SUV hors de prix démarre sans clé.'],
    ko: ['La voiture a appelé son propriétaire et la police en même temps. Elle t\'a enfermé·e dedans.', 'Le GPS de la voiture a mené les enquêteurs droit à ton garage.'] }),
  /* Trafics */
  CR('mule', 'Être mule à l\'aéroport', 'Une valise à double fond', { fam: 'trafic', from: 1970, age: 18, ch: .5, g: [2000, 10000], h: 16, y: 6, q: 'trafic de stupéfiants',
    ok: ['Ta valise à double fond est passée. Tu as souri au douanier, il t\'a souhaité bonnes vacances.', 'Un aller-retour au soleil, une valise un peu lourde, une enveloppe à l\'arrivée.'],
    ko: ['Le chien des douanes s\'est assis devant toi en remuant la queue. Mauvais signe.', 'Ta valise a été ouverte. Le double fond n\'était pas assez double.'] }),
  CR('gofast', 'Faire un go-fast sur l\'autoroute', 'Trois voitures, 200 km/h, la nuit', { fam: 'trafic', from: 1990, age: 18, ch: .45, g: [3000, 20000], h: 20, y: 8, q: 'trafic de stupéfiants',
    ok: ['Mille kilomètres à fond la nuit, trois voitures, une livraison. Tu arrives avant le lever du soleil.', 'Le convoi est passé entre les mailles du filet. Tu as fait le plein trois fois et gagné une petite fortune.'],
    ko: ['Une herse sur l\'autoroute, quatre pneus crevés, et une haie de gendarmes.', 'Tu as fait le plein à une station où les douaniers prenaient leur café.'] }),
  CR('diamonds', 'Faire passer des diamants en douce', 'Une poche secrète', { fam: 'trafic', from: 1870, age: 18, ch: .5, g: [3000, 30000], h: 14, y: 4, q: 'contrebande',
    ok: ['Des diamants bruts cousus dans la doublure de ton manteau. Personne n\'a regardé.', 'Une petite boîte de diamants passe la frontière dans un paquet de bonbons.'],
    ko: ['Le scanner a vu les diamants dans tes chaussettes. Le douanier a sifflé d\'admiration.', 'Ton contact à Anvers travaillait pour Interpol.'] }),
  CR('spices', 'Faire la contrebande d\'épices', 'Le poivre vaut de l\'or', { fam: 'epoque', from: 1450, to: 1800, age: 16, ch: .55, g: [200, 3000], h: 10, y: 3, q: 'contrebande',
    ok: ['Des sacs de poivre et de muscade passés sous le nez de la Compagnie des Indes. Tu sens bon et tu es riche.', 'Ta cargaison de cannelle de contrebande s\'arrache au marché.'],
    ko: ['Les agents de la Compagnie ont saisi ta cargaison. Ils ont gardé le poivre pour eux.', 'Un concurrent t\'a dénoncé·e aux gabelous des épices.'] }),
];
CRIMES.push(...NEW_CRIMES2);

/* ---------- Crimes en famille et en couple ---------- */
const FAM_IMMUNE = r => ['parent', 'gp', 'spouse', 'kid'].includes(r.type);
relDies = (orig => (r, how) => {
  const p = S.p, had = r && r.ins && r.alive !== false;
  orig(r, how);
  if (had) {
    const m = Math.round(r.ins * crimeScale());
    r.ins = 0; fx({ money: m });
    say(`L'assurance-vie de ${r.first} te verse ${fmt(m)}. L'assureur a l'air de se poser des questions.`, 'g', 'Assurance');
    if (p.flags.murders && chance(.4)) queue('murder_inquiry', { who: `${r.first}`, q: 'assassinat' });
  }
})(relDies);
relActions = (orig => r => {
  const L = orig(r), p = S.p;
  if (!r || !r.alive || r.type === 'pet' || r.type === 'gone' || p.age < 14 || p.prison || r.age < 14) return L;
  const who = r.first, lbl = roleLabel(r).toLowerCase();
  L.push({ n: 'Crimes en famille', danger: 0, menu: () => [
    { n: 'Lui voler de l\'argent', d: FAM_IMMUNE(r) ? 'En famille proche, pas de poursuites (immunité familiale), mais gare à la relation' : 'Un vol reste un vol', run: () => {
      if (lim('fsteal' + r.id, 1)) return [`${who} a déjà caché son portefeuille.`, 'x'];
      if (chance(.6 + (p.st.smarts - 50) / 300)) { const g = Math.round(rnd(50, 2000) * crimeScale() * (r.type === 'gp' ? 2 : 1)); fx({ money: g }); return [pick([`Tu as piqué ${fmt(g)} dans le sac de ${who}. Ça ne se fait pas, mais c'est fait.`, `${fmt(g)} « empruntés » dans le tiroir de ${who}. Tu comptes le rendre. Un jour.`]), 'g']; }
      r.rel = clamp(r.rel - rnd(25, 45));
      if (!FAM_IMMUNE(r) && chance(.35)) return arrest(1, `${who} a porté plainte pour vol.`, 'vol simple');
      return [`${who} t'a vu·e la main dans son sac. Ambiance glaciale au prochain repas de famille.`, 'b'];
    } },
    { n: 'L\'arnaquer avec un faux projet', d: '« Investis dans ma start-up »', run: () => {
      if (lim('fscam' + r.id, 1)) return [`${who} se méfie déjà de tes « projets ».`, 'x'];
      if (r.rel > 40 && chance(.55)) { const g = Math.round(rnd(1000, 15000) * crimeScale()); fx({ money: g }); r.scammed = 1; return [`${who} a investi ${fmt(g)} dans ta « boîte de food truck pour chiens ». Il n'y a pas de food truck.`, 'g']; }
      r.rel = clamp(r.rel - 20); return [`${who} a demandé à voir ton business plan. Tu n'en avais pas.`, 'b'];
    } },
    { n: 'Le faire chanter', d: 'Tout le monde a un secret', run: () => {
      if (lim('fblack' + r.id, 1)) return [`${who} paie déjà, ou t'évite.`, 'x'];
      if (chance(.5)) { const g = Math.round(rnd(500, 8000) * crimeScale()); fx({ money: g }); r.rel = clamp(r.rel - 30); return [pick([`${who} t'a payé ${fmt(g)} pour que tu oublies ce que tu sais. Tu as beaucoup de mémoire.`, `Tu connais le secret de ${who}. ${fmt(g)} plus tard, tu l'as oublié. Pour cette année.`]), 'g']; }
      r.rel = 0; r.foe = true;
      if (chance(.4)) return arrest(3, `${who} a préféré tout avouer et porter plainte contre toi.`, 'chantage');
      return [`${who} a ri : « Vas-y, raconte. » Tu n'avais pas de plan B.`, 'b'];
    } },
    { n: 'Le dénoncer à tort à la police', d: 'Dénonciation calomnieuse', run: () => {
      if (lim('fdenon' + r.id, 1)) return ['Une dénonciation par an, ça suffit.', 'x'];
      r.rel = clamp(r.rel - 50);
      if (chance(.5)) { r.foe = true; return [`${who} a passé 48 heures en garde à vue à cause de toi. Tu as eu ta vengeance, et un ennemi pour la vie.`, 'n']; }
      return arrest(2, 'Les enquêteurs ont vite compris que tu avais tout inventé.', 'dénonciation calomnieuse');
    } },
    ...(yearNow() >= 1900 ? [{ n: r.ins ? 'Assurance-vie déjà souscrite' : `Souscrire une assurance-vie sur sa tête (${fmt(Math.round(2000 * crimeScale()))})`, d: r.ins ? 'Tu touches le jackpot à sa mort' : 'Si jamais il lui arrivait malheur…', dis: !!r.ins || p.money < 2000 * crimeScale(), run: () => {
      fx({ money: -Math.round(2000 * crimeScale()) }); r.ins = rnd(80000, 300000);
      return [`Tu as assuré ${who} pour ${fmt(Math.round(r.ins * crimeScale()))}. L'assureur t'a demandé pourquoi. Tu as dit « par amour ».`, 'n'];
    } }] : []),
    ...((r.type === 'parent' || r.type === 'gp') && r.age >= 70 ? [{ n: 'Détourner sa pension', d: 'Abus de faiblesse', run: () => {
      if (lim('fpens' + r.id, 1)) return ['Tu as déjà vidé son compte cette année.', 'x'];
      if (chance(.6)) { const g = Math.round(rnd(2000, 12000) * crimeScale()); fx({ money: g }); return [`Tu gères « ses papiers ». ${fmt(g)} ont glissé sur ton compte. ${who} ne se doute de rien.`, 'g']; }
      r.rel = clamp(r.rel - 40); if (chance(.5)) return arrest(2, `Ta sœur a découvert les virements et prévenu la police.`, 'abus de faiblesse');
      return [`La banque a bloqué les virements et appelé ${who}. Ambiance.`, 'b'];
    } }] : [])
  ].map(x => ({ ...x, g: '' })) });
  return L;
})(relActions);

/* ---------- Le trafic d'armes, en plus riche ---------- */
ILL.arms.jobs = (orig => () => orig().concat([
  { n: 'Faire passer une cargaison par la frontière', d: 'Des camions de « pièces détachées »', need: 1, ch: .55, g: [3000, 25000], h: 16, rep: 9, y: 6, ok: ['Trois camions de « pièces détachées agricoles » ont passé la frontière. Les tracteurs tirent très loin.'], ko: ['Un douanier curieux a ouvert une caisse. Il n\'y avait pas de tracteur.'] },
  { n: 'Organiser un salon d\'armes clandestin', d: 'Les clients viennent à toi', need: 2, ch: .5, g: [10000, 60000], h: 22, rep: 12, y: 7, ok: ['Un hangar, des petits fours, des clients venus du monde entier. Ton salon est un succès.'], ko: ['Un invité était journaliste d\'investigation. Ton salon fait la une.'] },
  { n: 'Vendre aux deux camps', d: 'La guerre, c\'est du business', need: 4, ch: .4, g: [200000, 1500000], h: 40, rep: 25, y: 12, ok: ['Les deux armées sont équipées par toi. Tu es invité aux négociations de paix, des deux côtés.'], ko: ['Les deux camps ont découvert que tu vendais aussi à l\'autre. Ils sont enfin d\'accord sur quelque chose : toi.'] },
  { n: 'Ouvrir une fausse société de chasse', d: 'Une couverture légale', need: 1, ch: .7, g: [0, 0], h: -15, rep: 4, y: 3, q: 'blanchiment', on: () => { const p = S.p, d = Math.min(p.dirty || 0, Math.round(80000 * crimeScale())); if (d > 0) { p.dirty -= d; fx({ money: Math.round(d * .85) }); return ` ${fmt(Math.round(d * .85))} d'argent sale passe par les comptes de la société.`; } return ''; }, ok: ['Ta société « Chasse et Nature » a pignon sur rue. Elle vend surtout des factures.'], ko: ['Ta société de chasse n\'avait jamais vendu un seul fusil de chasse. Le fisc a trouvé ça curieux.'] }
]))(ILL.arms.jobs);

/* ---------- Cinq nouvelles carrières illégales ---------- */
const launder = (max, rate) => () => { const p = S.p, d = Math.min(p.dirty || 0, Math.round(max * crimeScale())); if (d <= 0) return ''; p.dirty -= d; fx({ money: Math.round(d * rate) }); return ` ${fmt(Math.round(d * rate))} d'argent sale ressort tout propre.`; };
const ERA_GOODS = () => { const y = yearNow(); return y < 1790 ? 'du sel et du tabac' : y < 1920 ? 'de l\'alcool et des allumettes' : y < 1990 ? 'des cigarettes et de l\'alcool' : y < 2030 ? 'des cigarettes et des médicaments' : 'des batteries et des puces électroniques'; };
Object.assign(ILL, {
  mafia: { n: 'Parrain de la mafia', from: 1850, age: 18, d: 'Une famille, des règles, du respect', q: 'association de malfaiteurs', cops: () => yearNow() >= 1964 ? 'l\'Office anti-mafia' : copName(),
    intro: 'On t\'a présenté à la Famille. Tu as embrassé une bague et promis de ne jamais parler. Te voilà soldat.',
    ranks: ['Soldat', 'Capo', 'Consigliere', 'Sous-chef', 'Parrain'],
    jobs: () => [
      { n: 'Prélever la protection du quartier', d: 'Les commerçants paient, ou pas longtemps', need: 0, ch: .65, g: [1000, 8000], h: 10, rep: 7, y: 5, q: 'extorsion', ok: ['Toute la rue a payé sa « protection ». Le fleuriste t\'a même offert un œillet.'], ko: ['Un commerçant a enregistré la conversation. La police a apprécié la qualité du son.'] },
      { n: 'Contrôler les paris clandestins', d: 'Courses, matchs, combats', need: 1, ch: .6, g: [5000, 30000], h: 14, rep: 10, y: 4, q: 'jeux clandestins', ok: ['Tous les bookmakers de la ville reversent leur part à la Famille.'], ko: ['Un bookmaker a balancé le réseau pour une remise de peine.'] },
      { n: 'Blanchir l\'argent dans des pizzerias', d: 'De l\'argent sale à l\'argent propre', need: 1, ch: .75, g: [0, 0], h: 4, rep: 5, y: 5, q: 'blanchiment', on: launder(150000, .8), ok: ['Tes pizzerias vendent officiellement 4 000 pizzas par jour. Elles ont trois tables.'], ko: ['Un contrôleur fiscal a commandé une pizza. Il a attendu deux heures. Il a enquêté.'] },
      { n: 'Acheter un juge', d: 'La justice devient compréhensive', need: 2, ch: .55, g: [0, 0], h: -30, rep: 6, y: 6, q: 'corruption', ok: ['Le juge a pris sa retraite anticipée dans une villa en Toscane. Tes dossiers se sont égarés.'], ko: ['Le juge était incorruptible et il a tout filmé.'] },
      { n: 'Déclarer la guerre à une famille rivale', d: 'La ville ne sera qu\'à vous', need: 3, ch: .45, g: [50000, 300000], h: 35, rep: 20, y: 20, q: 'meurtre', ok: ['La famille rivale a fait ses valises. La ville entière vous appartient.'], ko: ['La guerre a mal tourné. La police a profité du chaos pour arrêter tout le monde.'] },
      { n: 'Convoquer la Commission', d: 'Le sommet des parrains', need: 4, ch: .5, g: [100000, 800000], h: 20, rep: 15, y: 10, ok: ['Tous les parrains du pays sont venus te baiser la main. Tu fixes les règles pour dix ans.'], ko: ['La police avait planté un micro dans le gâteau. Tous les parrains du pays sont arrêtés en même temps.'] }
    ] },
  burglar: { n: 'Gentleman cambrioleur', from: 1850, age: 16, d: 'Des gants blancs et des coffres-forts', q: 'vol en bande organisée', cops: () => copName(),
    intro: 'Un smoking, des gants blancs et un sourire charmant. Tu deviens cambrioleur, mais avec classe.',
    ranks: ['Monte-en-l\'air', 'Cambrioleur', 'Perceur de coffres', 'Gentleman cambrioleur', 'Légende du cambriolage'],
    jobs: () => [
      { n: 'Visiter une villa de vacances', d: 'Les propriétaires sont aux Maldives', need: 0, ch: .65, g: [1000, 10000], h: 10, rep: 7, y: 5, ok: ['Tu as fait le tour de la villa, pris l\'argenterie et laissé un mot de remerciement.'], ko: ['Le gardien de la villa avait un chien et une très bonne vue.'] },
      { n: 'Percer le coffre d\'une banque', d: 'Un tunnel depuis les égouts', need: 2, ch: .45, g: [30000, 200000], h: 25, rep: 15, y: 10, ok: ['Trois semaines à creuser un tunnel, une nuit pour vider le coffre. Tu as laissé « Sans armes, ni haine, ni violence » sur le mur.'], ko: ['Ton tunnel est ressorti dans le commissariat d\'à côté.'] },
      { n: 'Voler les bijoux d\'une duchesse', d: 'Pendant le bal', need: 3, ch: .5, g: [50000, 300000], h: 22, rep: 18, y: 8, ok: ['Tu as dansé avec la duchesse et tu es reparti avec son collier. Elle ne s\'en est aperçue qu\'au dessert.'], ko: ['La duchesse avait remplacé ses bijoux par des faux. Et elle avait prévenu la police.'] },
      { n: 'Voler un chef-d\'œuvre au musée', d: 'Le coup de ta vie', need: 4, ch: .4, g: [200000, 2000000], h: 40, rep: 25, y: 10, ok: ['Le tableau le plus célèbre du musée a disparu. Les journaux du monde entier en parlent. Tu le regardes chez toi, le soir.'], ko: ['Le tableau était trop grand pour la fenêtre. Tu es resté coincé avec.'] }
    ] },
  smuggler: { n: 'Contrebandier', from: 1300, age: 15, d: 'Les frontières, c\'est pour les autres', q: 'contrebande', cops: () => yearNow() < 1791 ? 'les gabelous' : 'les douanes',
    intro: 'Un sac à dos, un sentier de montagne et des nuits sans lune. Tu deviens contrebandier.',
    ranks: ['Porteur', 'Passeur de marchandises', 'Chef de bande', 'Baron de la contrebande', 'Roi des frontières'],
    jobs: () => [
      { n: () => `Passer ${ERA_GOODS()} par la montagne`, d: 'De nuit, par les sentiers', need: 0, ch: .65, g: [300, 3000], h: 8, rep: 7, y: 2, ok: ['Une nuit de marche dans la neige, un sac de 30 kilos, et une belle enveloppe de l\'autre côté.'], ko: ['Les douaniers t\'attendaient au col. Ils avaient même fait du feu.'] },
      { n: 'Débarquer une cargaison dans une crique', d: 'Un bateau sans feux', need: 1, ch: .55, g: [3000, 25000], h: 14, rep: 10, y: 4, ok: ['Le bateau sans feux a accosté à minuit. Toute la crique a aidé à décharger, puis a disparu.'], ko: ['La vedette des douanes attendait derrière le rocher. Elle avait des feux, elle.'] },
      { n: 'Corrompre les douaniers du poste', d: 'Tout le poste ferme les yeux', need: 2, ch: .6, g: [0, 0], h: -20, rep: 6, y: 3, q: 'corruption', ok: ['Le poste-frontière entier a un nouveau barbecue. Tes convois passent maintenant en plein jour.'], ko: ['Le nouveau chef de poste était honnête. Il a reçu ton enveloppe avec beaucoup d\'intérêt.'] },
      { n: 'Faire passer une cargaison géante', d: 'Un cargo entier', need: 3, ch: .45, g: [50000, 400000], h: 28, rep: 20, y: 8, ok: ['Un cargo entier de marchandises de contrebande déchargé sans une seule question. Tu achètes le port.'], ko: ['Le cargo a été arraisonné par la marine. Ton nom figurait sur le bon de commande.'] }
    ] },
  conman: { n: 'Escroc international', from: 1900, age: 18, d: 'Faux prince, faux héritier, vrai talent', q: 'escroquerie en bande organisée', cops: () => 'Interpol',
    intro: 'Tu as trois passeports, cinq noms et un accent différent par pays. Te voilà escroc international.',
    ranks: ['Petit escroc', 'Arnaqueur', 'Escroc mondain', 'Escroc international', 'Légende de l\'arnaque'],
    jobs: () => [
      { n: 'Te faire passer pour un riche héritier', d: 'Les hôtels de luxe te font crédit', need: 0, ch: .6, g: [2000, 15000], h: 10, rep: 8, y: 3, ok: ['Trois semaines dans le meilleur palace de la ville, payées par « ton père le magnat ». Tu pars sans payer, en limousine.'], ko: ['Le directeur du palace a appelé ton « père ». Il n\'existait pas.'] },
      { n: 'Te faire passer pour un prince exilé', d: 'Les mondains adorent', need: 1, ch: .55, g: [10000, 60000], h: 14, rep: 12, y: 4, ok: ['Le « prince de Moldavie orientale » a levé des fonds pour reconquérir son trône. Il n\'y a ni trône, ni Moldavie orientale.'], ko: ['Un vrai prince était à la soirée. Il n\'avait jamais entendu parler de ton pays.'] },
      { n: 'Vendre la tour Eiffel à un ferrailleur', d: 'Le coup de Victor Lustig', need: 3, ch: .45, g: [50000, 300000], h: 20, rep: 20, y: 6, ok: ['Un ferrailleur t\'a acheté la tour Eiffel « pour la démonter ». Il attend toujours le permis.'], ko: ['Le ferrailleur a appelé la mairie pour organiser le démontage.'] },
      { n: 'Monter une arnaque géante à la taxe carbone', d: 'L\'arnaque du siècle', need: 4, ch: .4, g: [500000, 3000000], h: 35, rep: 25, y: 10, from: 2008, ok: ['Des centaines de millions évaporés dans un carrousel de quotas carbone. Les journaux parlent de « l\'escroquerie du siècle ».'], ko: ['Un de tes complices s\'est acheté une Ferrari rose. Les enquêteurs l\'ont suivie.'] }
    ] },
  guru: { n: 'Gourou de secte', from: -500, age: 20, d: 'Des adeptes, des dons, une fin du monde', q: 'abus de faiblesse', cops: () => yearNow() >= 2002 ? 'la Miviludes et la police' : copName(),
    intro: 'Tu as eu une « révélation » en mangeant des champignons. Tu fondes ta propre religion, avec toi au milieu.',
    ranks: ['Illuminé', 'Prédicateur', 'Prophète', 'Messie autoproclamé', 'Dieu vivant'],
    jobs: () => [
      { n: 'Recruter des adeptes', d: 'Des stages de « bien-être »', need: 0, ch: .65, g: [500, 5000], h: 8, rep: 8, y: 2, ok: ['Ton stage « Retrouve ton aura » affiche complet. Les participants repartent sans aura et sans économies.'], ko: ['La famille d\'un adepte a porté plainte. Elle a même apporté des tracts.'] },
      { n: 'Collecter les dons des fidèles', d: 'La lumière a un prix', need: 1, ch: .6, g: [5000, 40000], h: 12, rep: 10, y: 3, ok: ['Tes fidèles t\'ont offert leurs économies, une maison et une Rolls. La lumière remercie.'], ko: ['Un ancien adepte a tout raconté à la télé. Avec les reçus.'] },
      { n: 'Annoncer la fin du monde', d: 'Pour la semaine prochaine', need: 2, ch: .5, g: [10000, 80000], h: 16, rep: 15, y: 3, ok: ['Le monde n\'a pas fini. Tu as annoncé que tes prières l\'avaient sauvé. Les dons doublent.'], ko: ['Le monde n\'a pas fini. Tes adeptes, eux, ont fini par comprendre.'] },
      { n: 'Construire un temple à ton image', d: 'Une statue de toi, en or', need: 4, ch: .45, g: [100000, 600000], h: 25, rep: 20, y: 5, ok: ['Ton temple domine la vallée, avec ta statue de 30 mètres. Les touristes adorent, les fidèles prient.'], ko: ['Le permis de construire n\'existait pas. Les bulldozers sont arrivés avec la police.'] }
    ] }
});
ACTIVITIES.forEach(a => { if (a.id === 'illcareer') a.d = 'Hacker, trafiquant d\'armes, faussaire, tueur à gages, pirate, parrain, cambrioleur, contrebandier, escroc, gourou'; });
