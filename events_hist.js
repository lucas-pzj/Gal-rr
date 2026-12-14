/* ===== GALÈRE v3 — l'Histoire avec un grand H : actualités, épidémies, guerres, conscription ===== */
const EUROPE = ['FR', 'BE', 'CH', 'ES', 'PT', 'DE', 'GB'];
const ROMAN = ['FR', 'BE', 'CH', 'ES', 'PT', 'GB', 'MA'];
const EURO_Z = ['FR', 'BE', 'ES', 'PT', 'DE'];
let HN = 0;
const H = (y, m, t, o) => Object.assign({ id: 'h' + (HN++), y, m, t, cc: 'FR', tone: 'n', tag: 'Histoire' }, o || {});
const jobLoss = (p, ch, why) => { if (p.job && !p.job.paused && chance(ch)) { const t = p.job.title; p.job = null; say(`${why} Tu perds ton poste de ${t}.`, 'b', 'Taf'); fx({ happy: -10 }); } };
const HISTORY = [
  /* Préhistoire et Antiquité */
  H(-12000, 3, "Le grand froid recule : les glaciers fondent, les rennes partent vers le nord. Les anciens disent que c'était mieux avant.", { cc: 'ALL', tag: 'Climat' }),
  H(-5000, 3, "Des inconnus venus de l'est cultivent la terre et gardent des chèvres au lieu de les chasser. Le clan trouve ça louche, mais le pain est bon.", { cc: 'ALL', tag: 'Néolithique' }),
  H(-2500, 5, "On raconte que très loin, dans un pays de sable, un roi se fait construire une montagne de pierre pour y être enterré.", { cc: 'ALL', tag: 'Rumeur' }),
  H(-600, 4, "Des marins grecs venus de Phocée fondent Massalia sur la côte. Ils boivent leur vin coupé d'eau, les barbares.", { tag: 'Fondation' }),
  H(-52, 8, "Alésia est tombée. Vercingétorix a jeté ses armes aux pieds de César. La Gaule devient romaine, et les thermes arrivent.", { tag: 'Guerre des Gaules', tone: 'big' }),
  H(-44, 2, "Aux ides de mars, Jules César a été poignardé en plein Sénat. Vingt-trois coups de couteau, c'est pas de la politique, c'est de l'acharnement.", { cc: ROMAN, tag: 'Rome' }),
  H(64, 6, "Rome a brûlé pendant six jours. On murmure que l'empereur Néron jouait de la lyre en regardant.", { cc: ROMAN, tag: 'Rome' }),
  H(79, 9, "Le Vésuve a explosé et enseveli Pompéi sous les cendres. Les nouvelles mettent des semaines à arriver, mais elles font froid dans le dos.", { cc: ROMAN, tag: 'Catastrophe' }),
  H(165, 4, '', { cc: ROMAN, q: ['epidemie', { k: 'antonine' }] }),
  H(212, 6, "Édit de Caracalla : tous les hommes libres de l'Empire deviennent citoyens romains. Félicitations, tu peux maintenant payer l'impôt sur l'héritage.", { cc: ROMAN, tag: 'Rome', fn: p => { if (!p.cits.includes(p.country)) p.cits.push(p.country); } }),
  H(313, 2, "L'empereur Constantin autorise le christianisme. Les chrétiens sortent des catacombes, plissent les yeux au soleil.", { cc: ROMAN, tag: 'Religion' }),
  H(476, 8, "Le dernier empereur d'Occident, un gamin nommé Romulus Augustule, a été déposé. L'Empire romain d'Occident, c'est fini. Personne ne s'en rend vraiment compte.", { cc: 'ALL', tag: 'Fin d\'un monde', tone: 'big' }),
  /* Moyen Âge */
  H(496, 11, "Clovis, roi des Francs, s'est fait baptiser à Reims avec trois mille de ses guerriers. L'eau était froide.", { tag: 'Religion' }),
  H(541, 6, '', { cc: ROMAN, q: ['epidemie', { k: 'justinien' }] }),
  H(800, 11, "Le jour de Noël, Charlemagne a été couronné empereur à Rome. Il ne sait pas écrire, mais il a une très belle barbe.", { tag: 'Empire', tone: 'big' }),
  H(1000, 0, "L'an mil est arrivé et le monde n'a pas pris fin. Les prédicateurs annoncent une nouvelle date.", { cc: EUROPE, tag: 'Apocalypse annulée' }),
  H(1066, 9, "Guillaume le Bâtard, duc de Normandie, a conquis l'Angleterre à Hastings. On l'appelle désormais le Conquérant, c'est plus vendeur.", { cc: ['FR', 'GB'], tag: 'Conquête' }),
  H(1163, 3, "Premier coup de pioche pour la cathédrale Notre-Dame de Paris. Livraison prévue dans deux siècles.", { tag: 'Chantier' }),
  H(1214, 6, "Victoire de Philippe Auguste à Bouvines. On fait la fête dans tout le royaume, les cloches sonnent pendant trois jours.", { tag: 'Bataille' }),
  H(1307, 9, "Le vendredi 13 octobre, le roi a fait arrêter tous les Templiers. On parle d'un trésor caché. Tout le monde creuse.", { tag: 'Affaire' }),
  H(1337, 4, "Le roi d'Angleterre réclame la couronne de France. Ça commence une guerre qui va durer cent seize ans, mais personne ne le sait encore.", { tag: 'Guerre de Cent Ans' }),
  H(1346, 7, "Désastre à Crécy : les archers anglais ont massacré la chevalerie française. Ton oncle dit que c'est la faute de la pluie.", { tag: 'Guerre de Cent Ans', tone: 'b' }),
  H(1347, 10, "Des galères venues d'Orient ont débarqué à Marseille avec des marins malades. On parle d'une fièvre qui noircit la peau.", { cc: ['FR'], tag: 'Rumeur', tone: 'b' }),
  H(1348, 5, '', { cc: EUROPE.concat(['MA']), q: ['epidemie', { k: 'peste' }] }),
  H(1358, 4, "La Jacquerie : les paysans du Beauvaisis se sont révoltés contre les nobles. Ça finit très, très mal pour eux.", { tag: 'Révolte', tone: 'b' }),
  H(1429, 4, "Une jeune bergère lorraine, Jeanne, a libéré Orléans. Elle dit entendre des voix. Les Anglais disent qu'elle est folle.", { tag: 'Guerre de Cent Ans', tone: 'big' }),
  H(1431, 4, "Jeanne d'Arc a été brûlée vive à Rouen. Elle avait dix-neuf ans.", { tag: 'Guerre de Cent Ans', tone: 'b' }),
  H(1453, 6, "La bataille de Castillon met fin à la guerre de Cent Ans. Les Anglais rentrent chez eux, sauf à Calais.", { tag: 'Paix', tone: 'g', fn: () => fx({ happy: 5 }) }),
  H(1455, 0, "On raconte qu'à Mayence, un certain Gutenberg imprime des livres avec des lettres en plomb. Les moines copistes font la tête.", { cc: EUROPE, tag: 'Invention' }),
  /* Renaissance et Grand Siècle */
  H(1492, 9, "Un navigateur génois, Christophe Colomb, prétend avoir atteint les Indes par l'ouest. Il est en Amérique, mais il ne le sait pas.", { cc: 'ALL', tag: 'Découverte', tone: 'big' }),
  H(1515, 8, "Marignan, 1515 ! François Ier a battu les Suisses. Tous les écoliers des cinq prochains siècles retiendront la date.", { tag: 'Bataille' }),
  H(1539, 7, "Ordonnance de Villers-Cotterêts : désormais, les actes officiels s'écrivent en français et plus en latin. Les notaires paniquent.", { tag: 'Loi' }),
  H(1572, 7, "Massacre de la Saint-Barthélemy : des milliers de protestants tués à Paris et en province. Tu as entendu le tocsin toute la nuit.", { tag: 'Guerres de Religion', tone: 'b' }),
  H(1598, 3, "Édit de Nantes : catholiques et protestants vont essayer de ne plus s'entretuer. Essayer.", { tag: 'Paix', tone: 'g' }),
  H(1610, 4, "Le bon roi Henri IV a été poignardé rue de la Ferronnerie par un certain Ravaillac. Coincé dans un embouteillage de carrosses.", { tag: 'Régicide', tone: 'b' }),
  H(1637, 1, "Aux Provinces-Unies, le prix des bulbes de tulipes s'effondre du jour au lendemain. Des gens ont échangé leur maison contre un oignon.", { cc: EUROPE, tag: 'Krach' }),
  H(1643, 4, "Louis XIII est mort. Son fils devient roi à quatre ans. Il s'appelle Louis XIV et il va régner soixante-douze ans.", { tag: 'Royauté' }),
  H(1682, 4, "La cour s'installe à Versailles. Mille chambres, zéro toilettes, beaucoup de parfum.", { tag: 'Royauté' }),
  H(1693, 5, '', { q: ['epidemie', { k: 'famine' }] }),
  H(1709, 0, '', { q: ['epidemie', { k: 'hiver' }] }),
  H(1715, 8, "Louis XIV est mort après soixante-douze ans de règne. Son arrière-petit-fils a cinq ans. On fait la fête discrètement.", { tag: 'Royauté' }),
  H(1720, 4, '', { if: p => ['Marseille', 'Toulon', 'Aix', 'Aix-en-Provence', 'Arles', 'Avignon', 'Nîmes'].includes(p.city) || ['13', '83', '84', '04'].includes(frDepOf(p)), q: ['epidemie', { k: 'marseille' }] }),
  H(1720, 6, "Le système de Law s'effondre : les billets de banque ne valent plus rien, rue Quincampoix c'est la panique.", { tag: 'Krach', tone: 'b', fn: () => marketShock(.4, 'Banqueroute de Law.') }),
  H(1755, 10, "Un tremblement de terre a rasé Lisbonne. Voltaire en fait un poème, Rousseau répond. Les philosophes se disputent par lettres.", { cc: 'ALL', tag: 'Catastrophe' }),
  H(1783, 10, "Deux hommes se sont envolés dans un ballon à air chaud au-dessus de Paris. Les vaches du coin ne s'en sont pas remises.", { tag: 'Invention' }),
  /* Révolution et Empire */
  H(1789, 4, "Le roi a convoqué les États généraux à Versailles. Le tiers état a apporté ses cahiers de doléances, et beaucoup de doléances.", { tag: 'Révolution' }),
  H(1789, 6, "14 juillet 1789 : le peuple de Paris a pris la Bastille. Il n'y avait que sept prisonniers dedans, mais le symbole est énorme.", { tag: 'Révolution', tone: 'big', fn: p => { if (p.city === 'Paris' && p.age >= 14 && p.age <= 60 && !p.prison) queue('bastille'); } }),
  H(1789, 7, "Nuit du 4 août : abolition des privilèges. Plus de dîme, plus de corvée, plus de droits seigneuriaux. En théorie.", { tag: 'Révolution', tone: 'g', fn: p => { if (p.wealth <= 1) fx({ happy: 6 }); } }),
  H(1791, 5, "Le roi a tenté de fuir déguisé en valet. Il a été reconnu à Varennes grâce à son profil sur les pièces de monnaie.", { tag: 'Révolution' }),
  H(1792, 8, "La royauté est abolie, la République proclamée. Tu es citoyen·ne maintenant. Ça sonne bien.", { tag: 'Révolution', tone: 'big' }),
  H(1793, 0, "Louis XVI a été guillotiné place de la Révolution. La foule a crié « Vive la nation ! ». Ton voisin a trempé son mouchoir dans le sang.", { tag: 'Révolution', tone: 'b' }),
  H(1793, 8, "Loi des suspects : la Terreur commence. On guillotine pour un oui, pour un non, pour une perruque.", { tag: 'Terreur', tone: 'b', fn: p => { if ((p.wealth >= 3 || p.flags.noble) && p.age >= 16 && !p.prison) queue('terreur'); } }),
  H(1793, 9, "Nouveau calendrier républicain : les mois s'appellent désormais vendémiaire, brumaire, frimaire… L'année commence en septembre et la semaine dure dix jours. Pour les dimanches, c'est raté.", { tag: 'Calendrier' }),
  H(1794, 6, "Robespierre a été guillotiné. Fin de la Terreur. Tout le monde respire, à part Robespierre.", { tag: 'Révolution', tone: 'g' }),
  H(1795, 7, "Le franc devient la monnaie de la République. Une pièce, dix décimes, cent centimes : c'est révolutionnaire, et métrique.", { tag: 'Monnaie' }),
  H(1799, 10, "Coup d'État du 18 Brumaire : un général corse nommé Bonaparte prend le pouvoir. Il est petit, paraît-il. C'est faux, mais ça restera.", { tag: 'Consulat' }),
  H(1804, 11, "Napoléon s'est couronné empereur lui-même à Notre-Dame, sous le nez du pape. Il a aussi pondu un Code civil.", { tag: 'Empire', tone: 'big' }),
  H(1806, 0, "Retour au calendrier grégorien. Le dimanche est de retour, les curés aussi.", { tag: 'Calendrier' }),
  H(1812, 11, "La Grande Armée bat en retraite en Russie. Sur 600 000 hommes, très peu reviendront. On parle de chevaux mangés crus.", { tag: 'Empire', tone: 'b' }),
  H(1815, 5, "Waterloo, morne plaine : Napoléon est battu pour de bon et exilé sur une île minuscule au milieu de l'Atlantique.", { tag: 'Empire', tone: 'b' }),
  /* XIXe et Belle Époque */
  H(1830, 6, "Trois Glorieuses : Paris se couvre de barricades, Charles X s'enfuit. Le nouveau roi, Louis-Philippe, a une tête en forme de poire.", { tag: 'Révolution' }),
  H(1832, 2, '', { q: ['epidemie', { k: 'cholera' }] }),
  H(1837, 7, "Inauguration de la première ligne de chemin de fer pour voyageurs, de Paris à Saint-Germain. On prétend qu'à 30 km/h, on étouffe.", { tag: 'Progrès' }),
  H(1848, 1, "Révolution de février : la République revient, le suffrage universel masculin aussi. Les femmes attendront. Cent ans.", { tag: 'Révolution', fn: p => { if (p.gender === 'M' && p.age >= 21) fx({ happy: 4 }); } }),
  H(1848, 3, "L'esclavage est aboli dans les colonies françaises, grâce à Victor Schœlcher. Enfin.", { tag: 'Abolition', tone: 'g' }),
  H(1849, 4, '', { q: ['epidemie', { k: 'cholera2' }] }),
  H(1852, 11, "Louis-Napoléon Bonaparte se proclame empereur sous le nom de Napoléon III. La moustache cirée devient obligatoire, ou presque.", { tag: 'Second Empire' }),
  H(1865, 3, "Fin de la guerre de Sécession : l'esclavage est aboli aux États-Unis.", { cc: ['US', 'CA'], tag: 'Abolition', tone: 'g' }),
  H(1869, 10, "Le canal de Suez est inauguré. On peut aller en Inde sans faire le tour de l'Afrique. L'impératrice Eugénie a fait le voyage en robe de soie.", { cc: 'ALL', tag: 'Progrès' }),
  H(1870, 8, "Napoléon III est capturé à Sedan par les Prussiens. L'Empire s'effondre, la République est proclamée.", { tag: 'Guerre', tone: 'b' }),
  H(1871, 0, "Paris assiégé mange les animaux du Jardin des Plantes. Le menu de Noël proposait de la trompe d'éléphant. Puis l'armistice, et la perte de l'Alsace-Moselle.", { tag: 'Guerre', tone: 'b' }),
  H(1871, 2, "18 mars : Paris se soulève. C'est la Commune.", { tag: 'Commune', fn: p => { if (p.city === 'Paris' && p.age >= 15 && p.age <= 65 && !p.prison && !p.mil) queue('commune'); } }),
  H(1871, 4, "Semaine sanglante : l'armée de Versailles reprend Paris rue par rue. Des milliers de communards sont fusillés.", { tag: 'Commune', tone: 'b', fn: p => { if (p.flags.communard === 1) queue('communard_end'); } }),
  H(1882, 2, "Lois Ferry : l'école primaire devient gratuite, laïque et obligatoire de 6 à 13 ans. Fini les gamins aux champs, en théorie.", { tag: 'École', fn: p => { if (p.age >= 6 && p.age < 13 && !p.school) { p.school = { stage: 'primaire', grades: rnd(35, 70) }; say('Toi aussi, tu dois aller à l\'école. Tu découvres l\'encrier, la blouse et la règle sur les doigts.', 'n', 'École'); } } }),
  H(1889, 4, "Inauguration de la tour Eiffel pour l'Exposition universelle. Les artistes trouvent ça hideux. Elle devait être démontée en 1909.", { tag: 'Paris' }),
  H(1895, 11, "Au Grand Café, à Paris, les frères Lumière projettent des images qui bougent. Un train arrive en gare, des spectateurs plongent sous leurs sièges.", { tag: 'Cinéma' }),
  H(1898, 0, "« J'accuse… ! » : Zola prend la défense du capitaine Dreyfus. La France se déchire, les repas de famille aussi.", { tag: 'Affaire Dreyfus' }),
  H(1900, 6, "Ouverture de la première ligne du métro parisien, pour l'Exposition universelle. Ça sent déjà bizarre.", { tag: 'Progrès' }),
  H(1903, 6, "Premier Tour de France cycliste : 2 428 km en six étapes, des coureurs qui roulent la nuit et fument entre deux étapes.", { tag: 'Sport' }),
  H(1905, 11, "Loi de séparation des Églises et de l'État. Le curé et l'instituteur ne se parlent plus du tout.", { tag: 'Laïcité' }),
  H(1912, 3, "Le Titanic, le paquebot « insubmersible », a coulé lors de son voyage inaugural. Il n'y avait pas assez de canots.", { cc: 'ALL', tag: 'Catastrophe', tone: 'b' }),
  /* Guerres mondiales */
  H(1914, 7, "1er août 1914 : mobilisation générale. Les affiches sont collées sur toutes les mairies. Tout le monde dit que ce sera fini à Noël.", { cc: ['FR', 'BE', 'DE', 'GB'], tag: 'Grande Guerre', tone: 'big' }),
  H(1916, 1, "La bataille de Verdun commence. Elle durera dix mois. Toute la France a quelqu'un là-bas.", { tag: 'Grande Guerre', tone: 'b' }),
  H(1918, 9, '', { cc: 'ALL', q: ['epidemie', { k: 'grippe' }] }),
  H(1918, 10, "11 novembre 1918, 11 heures : l'armistice est signé. Les cloches sonnent dans tous les villages. On pleure de joie et de tout le reste.", { cc: ['FR', 'BE', 'GB', 'US', 'DE'], tag: 'Armistice', tone: 'big', fn: () => fx({ happy: 10 }) }),
  H(1919, 5, "Traité de Versailles. L'Alsace et la Moselle redeviennent françaises.", { tag: 'Paix' }),
  H(1929, 9, "Krach de Wall Street : le jeudi noir. Des banquiers se jettent par les fenêtres, l'économie mondiale aussi.", { cc: 'ALL', tag: 'Krach', tone: 'b', fn: p => { marketShock(.45, 'Le krach emporte tout.'); jobLoss(p, .08, 'La crise frappe ton entreprise.'); } }),
  H(1936, 5, "Le Front populaire vote les congés payés : deux semaines de vacances pour tout le monde. Les routes se remplissent de tandems.", { tag: 'Front populaire', tone: 'g', fn: p => { if (p.job) fx({ happy: 8 }); } }),
  H(1939, 8, "La France et le Royaume-Uni déclarent la guerre à l'Allemagne. Mobilisation générale, encore. Les anciens de 14 font une drôle de tête.", { cc: ['FR', 'GB', 'BE'], tag: 'Seconde Guerre mondiale', tone: 'big' }),
  H(1940, 5, "Débâcle : l'armée française est balayée en six semaines. Des millions de gens fuient sur les routes. Le maréchal Pétain signe l'armistice.", { tag: 'Seconde Guerre mondiale', tone: 'b', fn: p => { if (typeof fall1940 === 'function') fall1940(p); } }),
  H(1940, 5, "18 juin : à la radio de Londres, un général presque inconnu, de Gaulle, appelle à continuer le combat. Presque personne ne l'a entendu.", { tag: 'Appel du 18 Juin' }),
  H(1942, 6, "Rafle du Vél' d'Hiv : 13 000 Juifs arrêtés à Paris par la police française, dont 4 000 enfants. Une honte absolue.", { tag: 'Occupation', tone: 'b' }),
  H(1943, 1, "Le Service du travail obligatoire envoie les jeunes hommes travailler en Allemagne.", { tag: 'Occupation', fn: p => { const b = S.date.y - p.age; if (p.gender === 'M' && b >= 1919 && b <= 1922 && !p.mil && !p.prison) queue('sto'); } }),
  H(1944, 5, "6 juin 1944 : les Alliés débarquent en Normandie. Radio Londres : « Les sanglots longs des violons… »", { tag: 'Débarquement', tone: 'big' }),
  H(1944, 7, "Paris est libéré ! Les cloches de Notre-Dame sonnent, de Gaulle descend les Champs-Élysées.", { tag: 'Libération', tone: 'big', fn: p => { fx({ happy: 15 }); if (p.flags.resistant === 1) { p.flags.resistant = 2; p.fame = clamp(p.fame + 15); say('Tes faits de résistance sont reconnus. Tu reçois la médaille de la Résistance. Ta mère l\'accroche au-dessus de la cheminée.', 'big', 'Libération'); } } }),
  H(1944, 3, "Les femmes obtiennent le droit de vote. Elles voteront pour la première fois en avril 1945.", { tag: 'Droit de vote', tone: 'g', fn: p => { if (p.gender === 'F' && p.age >= 21) fx({ happy: 6 }); } }),
  H(1945, 4, "8 mai 1945 : l'Allemagne capitule. La guerre est finie en Europe. Les prisonniers et les déportés commencent à rentrer.", { cc: EUROPE, tag: 'Victoire', tone: 'big', fn: () => fx({ happy: 12 }) }),
  H(1945, 7, "Deux bombes atomiques ont rasé Hiroshima et Nagasaki. Le monde vient de changer d'époque.", { cc: 'ALL', tag: 'Bombe atomique', tone: 'b' }),
  H(1945, 9, "Création de la Sécurité sociale. Être malade devient un peu moins une ruine.", { tag: 'Sécu', tone: 'g' }),
  /* Trente Glorieuses et fin du siècle */
  H(1954, 10, "Toussaint rouge : une série d'attentats en Algérie. Le gouvernement parle d'« événements ». C'est une guerre.", { tag: 'Algérie' }),
  H(1958, 9, "Naissance de la Ve République, avec de Gaulle aux commandes.", { tag: 'Politique' }),
  H(1960, 0, "Le nouveau franc remplace l'ancien : on enlève deux zéros. Ta grand-mère comptera en anciens francs jusqu'à sa mort.", { tag: 'Monnaie' }),
  H(1962, 2, "Accords d'Évian : la guerre d'Algérie est finie. Des centaines de milliers de rapatriés arrivent en métropole avec deux valises.", { tag: 'Algérie' }),
  H(1968, 4, "Mai 68 : les étudiants dépavent le Quartier latin, dix millions de grévistes, plus d'essence. « Sous les pavés, la plage. »", { tag: 'Mai 68', tone: 'big', fn: p => { if (p.age >= 15 && p.age <= 32 && !p.prison && !p.mil) queue('mai68'); } }),
  H(1969, 6, "Un homme a marché sur la Lune. Toute la famille s'est relevée à 4 h du matin pour regarder des images floues à la télé.", { cc: 'ALL', tag: 'Espace', tone: 'big', fn: () => fx({ happy: 5 }) }),
  H(1973, 9, "Premier choc pétrolier : le prix de l'essence explose. « En France, on n'a pas de pétrole, mais on a des idées. »", { cc: 'ALL', tag: 'Crise', tone: 'b', fn: p => marketShock(.75, 'Les Bourses plongent.') }),
  H(1975, 0, "Loi Veil : l'IVG est légalisée.", { tag: 'Loi' }),
  H(1981, 9, "La peine de mort est abolie en France, portée par Robert Badinter. La guillotine part au musée.", { tag: 'Justice', tone: 'g' }),
  H(1989, 10, "Le mur de Berlin est tombé ! Des gens dansent dessus avec des marteaux. Rostropovitch joue du violoncelle au pied.", { cc: 'ALL', tag: 'Histoire', tone: 'big', fn: () => fx({ happy: 5 }) }),
  H(1998, 6, "12 juillet 1998 : la France est championne du monde de football ! Zidane, deux têtes. Un million de personnes sur les Champs-Élysées.", { tag: 'Coupe du monde', tone: 'big', fn: () => fx({ happy: 15 }) }),
  /* XXIe siècle */
  H(2001, 8, "11 septembre : deux avions ont percuté les tours du World Trade Center. Tout le monde se souviendra de ce qu'il faisait à ce moment-là.", { cc: 'ALL', tag: 'Attentats', tone: 'b' }),
  H(2002, 0, "L'euro arrive dans les portefeuilles : 1 € = 6,55957 francs. Pendant des années, tout le monde convertira de tête en râlant.", { cc: EURO_Z, tag: 'Monnaie', tone: 'big' }),
  H(2007, 5, "Un téléphone sans clavier, avec un écran tactile, sort aux États-Unis. Ta vie sociale va changer à jamais.", { cc: 'ALL', tag: 'Tech' }),
  H(2008, 8, "Faillite de Lehman Brothers : crise financière mondiale. Les banques sont sauvées, ton épargne un peu moins.", { cc: 'ALL', tag: 'Krach', tone: 'b', fn: p => { marketShock(.55, 'Les Bourses s\'effondrent.'); jobLoss(p, .05, 'Ta boîte « se restructure ».'); } }),
  H(2015, 10, "13 novembre : attentats à Paris, au Bataclan, aux terrasses et au Stade de France. Le pays est en deuil.", { tag: 'Attentats', tone: 'b', fn: () => fx({ happy: -6 }) }),
  H(2016, 5, "Les Britanniques votent pour quitter l'Union européenne. Le lendemain, la recherche Google la plus populaire au Royaume-Uni est « c'est quoi l'UE ? ».", { cc: ['GB', 'FR', 'ES', 'PT', 'DE', 'BE'], tag: 'Brexit' }),
  H(2018, 6, "La France est de nouveau championne du monde de football ! Mbappé a 19 ans, ton oncle pleure dans son maillot.", { tag: 'Coupe du monde', tone: 'big', fn: () => fx({ happy: 10 }) }),
  H(2019, 3, "La flèche de Notre-Dame de Paris s'est effondrée dans un incendie. Le monde entier a regardé en direct.", { tag: 'Paris', tone: 'b' }),
  H(2020, 2, '', { cc: 'ALL', q: ['epidemie', { k: 'covid' }] }),
  H(2022, 1, "La Russie envahit l'Ukraine. La guerre est de retour en Europe. Le prix du gaz flambe.", { cc: 'ALL', tag: 'Guerre', tone: 'b' }),
  H(2024, 6, "Jeux olympiques de Paris : cérémonie d'ouverture sur la Seine sous la pluie, et Léon Marchand rafle tout à la piscine.", { tag: 'JO', tone: 'g', fn: () => fx({ happy: 5 }) }),
  /* Futur (spéculatif) */
  H(2038, 6, "Les étés à 45 °C deviennent normaux. Les villes plantent des forêts sur les toits et décalent les horaires de travail la nuit.", { cc: 'ALL', tag: 'Climat' }),
  H(2045, 2, "Les robots domestiques sont plus nombreux que les chiens dans les foyers. Ils aboient moins mais jugent davantage.", { cc: 'ALL', tag: 'Futur' }),
  H(2052, 8, "Premier mariage reconnu entre un humain et une intelligence artificielle, en Estonie. La belle-mère est un serveur informatique.", { cc: 'ALL', tag: 'Futur' }),
  H(2061, 4, "La comète de Halley repasse. Ton arrière-grand-parent l'avait vue en 1986. Elle n'a pas changé, toi si.", { cc: 'ALL', tag: 'Espace' }),
  H(2069, 6, "Cent ans après le premier pas sur la Lune, une colonie permanente de 2 000 personnes s'installe sur Mars. Le loyer est démentiel.", { cc: 'ALL', tag: 'Espace', tone: 'big' }),
  H(2080, 0, "L'euro est remplacé par le crédit universel, une monnaie mondiale numérique. Les nostalgiques collectionnent les vieux billets.", { cc: 'ALL', tag: 'Monnaie' }),
  H(2100, 0, "Le XXIIe siècle commence. Ton IA te souhaite une bonne année en 140 langues.", { cc: 'ALL', tag: 'Futur' })
];
const HIST_BY_Y = {};
HISTORY.forEach(h => { (HIST_BY_Y[h.y] = HIST_BY_Y[h.y] || []).push(h); });
const histCC = (h, cc) => h.cc === 'ALL' || h.cc === cc || (Array.isArray(h.cc) && h.cc.includes(cc));
function historyTick() {
  const p = S.p, y = S.date.y, m = S.date.m, L = HIST_BY_Y[y]; if (!L) return;
  S.hist = S.hist || {};
  for (const h of L) {
    if (h.m !== m || S.hist[h.id] || !histCC(h, p.country) || (h.alt && S.alt === p.country) || (h.if && !h.if(p))) continue;
    S.hist[h.id] = 1;
    if (h.t && p.age >= 4) say(h.t, h.tone, h.tag);
    if (h.fn) h.fn(p);
    if (h.q && !p.prison) queue(h.q[0], Object.assign({}, h.q[1]));
    if (S.dead) return;
  }
}
/* Un exploit sportif qui change l'Histoire (voir natCall) : conservé dans la partie, visible par les descendants */
function addSportHistory(sp, big, res, y) {
  const p = S.p, D = SP[sp.id], cc = sp.natCC;
  S.sportHist = S.sportHist || [];
  S.sportHist.push({ y, m: S.date.m, cc, tag: D.n, t: `${cap1(big)} ${palY(y)} : ${res.toLowerCase()} avec ${natTeamName(sp)}, porté${p.gender === 'F' ? 'e' : ''} par ${p.first} ${p.last}.` });
}
const histOfLife = () => {
  if (uniFict() || (S && S.uni === 'hero')) return [];
  const b = S.date.y - S.p.age;
  const real = HISTORY.filter(h => h.t && h.y >= b && h.y <= S.date.y && histCC(h, S.p.country) && !(h.alt && S.alt === S.p.country));
  const spH = (S.sportHist || []).filter(h => h.y >= b && h.y <= S.date.y && histCC(h, S.p.country));
  return real.concat(spH).sort((a, b2) => a.y - b2.y || (a.m || 0) - (b2.m || 0));
};

/* ---------- Épidémies, famines et grands hivers ---------- */
const EPI = {
  antonine: { n: 'la peste antonine', rate: .07, rel: .5, t: 'Une épidémie venue d\'Orient avec les légions ravage l\'Empire : fièvre, pustules, et des morts dans chaque maison.', flee: 'Fuir à la campagne' },
  justinien: { n: 'la peste de Justinien', rate: .1, rel: .6, t: 'La peste arrive par les ports. Les fossoyeurs ne suffisent plus.', flee: 'Fuir dans les montagnes' },
  peste: { n: 'la peste noire', rate: .28, rel: .9, t: 'La peste noire est là. Bubons, fièvre, mort en trois jours. On dit qu\'un tiers de l\'Europe va y passer. Les flagellants défilent en se fouettant.', flee: 'Fuir loin des villes', help: 'Soigner les malades' },
  famine: { n: 'la grande famine', rate: .05, rel: .8, poor: 1, t: 'Grande famine de 1693 : pluies, récoltes pourries, prix du pain multiplié par trois. On mange de l\'herbe et du pain de fougère.', flee: 'Acheter du grain à prix d\'or', fleeCost: 2500 },
  hiver: { n: 'le grand hiver', rate: .035, rel: .8, old: 1, t: 'Le Grand Hiver de 1709 : la Seine gèle, le vin gèle dans les verres, les oiseaux tombent du ciel. Il fait −20 °C à Paris.', flee: 'Brûler tes meubles pour te chauffer', fleeCost: 0 },
  marseille: { n: 'la peste de Marseille', rate: .3, rel: .9, t: 'Un navire venu de Syrie, le Grand-Saint-Antoine, a ramené la peste à Marseille. Un mur est construit à travers la Provence pour l\'arrêter.', flee: 'Franchir le mur de la peste', help: 'Aider le chevalier Roze à enterrer les morts' },
  cholera: { n: 'le choléra', rate: .012, rel: .6, city: 'Paris', t: 'Le choléra arrive à Paris : 18 000 morts en quelques mois. Les médecins parlent de « miasmes » et ne savent rien.', flee: 'Partir à la campagne', help: 'Aider à l\'hôpital' },
  cholera2: { n: 'le choléra', rate: .01, rel: .6, city: 'Paris', t: 'Nouvelle épidémie de choléra. On blanchit les rues à la chaux et on prie.', flee: 'Partir à la campagne' },
  grippe: { n: 'la grippe espagnole', rate: .01, rel: .5, w: 1, t: 'La grippe espagnole frappe partout, surtout les jeunes adultes. Plus de morts que la guerre elle-même. Le poète Apollinaire en mourra.', flee: 'S\'isoler à la campagne', help: 'Aider au dispensaire' },
  covid: { n: 'le Covid-19', rate: .003, rel: .5, old: 1, cov: 1, t: 'Une pandémie de coronavirus paralyse la planète. Confinement : interdiction de sortir sans attestation, applaudissements à 20 h, pâte à pain sur tous les réseaux.', flee: 'Rester confiné·e sagement', help: 'Bosser en première ligne' }
};
const epiAge = (E, a) => E.w ? (a >= 18 && a <= 40 ? 2 : a > 65 ? 1.2 : .7) : E.old ? (a > 80 ? 12 : a > 70 ? 5 : a > 60 ? 2 : a < 40 ? .1 : .5) : (a < 5 || a > 60 ? 1.5 : 1);
function epidemic(E, mult = 1) {
  for (const r of rels()) {
    if (r.type === 'pet') continue;
    if (chance(E.rate * E.rel * mult * epiAge(E, r.age) * (E.poor && S.p.wealth >= 2 ? .3 : 1))) relDies(r, `emporté${ag(r, '', 'e')} par ${E.n}.`);
  }
}
function epiRoll(c, mult) {
  const p = S.p, E = EPI[c.k];
  const risk = E.rate * mult * epiAge(E, p.age) * (1.4 - hid('genes') / 100 * .8) * (p.st.health < 40 ? 1.6 : 1) * (E.poor ? [1.6, 1, .4, .15][p.wealth] : 1) * (E.city && p.city === E.city ? 2 : 1);
  epidemic(E, mult > 1 ? 1 : mult < .7 ? .7 : 1);
  if (S.dead) return ['…', 'x'];
  if (chance(Math.min(.85, risk))) { die(`${deArt(E.n)}${E.cov ? ', après dix jours en réanimation' : ''}.`); return ['…', 'x']; }
  if (chance(Math.min(.6, risk * 2.5))) { fx({ health: -rnd(10, 25), happy: -6 }); return [`Tu as attrapé ${E.n}, mais tu t'en es sorti·e. Ton corps s'en souviendra.`, 'b']; }
  fx({ happy: -4 }); return [`Tu as traversé ${E.n} sans tomber malade. ${pick(['Les médecins n\'expliquent pas pourquoi.', 'Tu as dormi avec une gousse d\'ail sous l\'oreiller, au cas où.', 'Coup de chance, ou bonnes défenses.'])}`, 'g'];
}
ev({ id: 'epidemie', title: 'Épidémie', keep: true,
  t: (s, c) => EPI[c.k].t,
  c: [
    [(s, c) => `${EPI[c.k].flee}${EPI[c.k].fleeCost ? ` (${fmt(EPI[c.k].fleeCost)})` : ''}`, (s, c) => { const E = EPI[c.k]; if (E.fleeCost) fx({ money: -E.fleeCost }); if (E.cov) { fx({ happy: -8 }); jobLoss(s.p, .06, 'Ta boîte ne survit pas aux confinements.'); } return epiRoll(c, E.cov ? .6 : .4); }, (s, c) => { const E = EPI[c.k]; return E.fleeCost != null ? s.p.money >= E.fleeCost : E.cov || s.p.wealth >= 1 || s.p.money > 300; }],
    [(s, c) => EPI[c.k].cov ? 'Continuer ta vie comme si de rien n\'était' : 'Rester et prier', (s, c) => epiRoll(c, 1)],
    [(s, c) => EPI[c.k].help || 'Aider les voisins malades', (s, c) => { const r = epiRoll(c, 1.7); if (!S.dead) { fx({ happy: 6 }); s.p.fame = clamp(s.p.fame + 3); } return r[1] === 'x' ? r : [r[0] + ' On parlera longtemps de ton courage.', r[1]]; }, (s) => s.p.age >= 14]
  ] });

/* ---------- Grands moments où l'on peut prendre part ---------- */
ev({ id: 'bastille', title: 'La Bastille',
  t: () => 'La foule marche vers la Bastille avec des fourches, des piques et des fusils pris aux Invalides. On réclame de la poudre.',
  c: [
    ['Prendre la Bastille', s => { if (chance(.1)) { fx({ health: -25 }); return ['Une balle te traverse le bras. Tu es un·e héros·ïne, mais manchot·e pendant un mois.', 'b']; } fx({ happy: 15 }); s.p.fame = clamp(s.p.fame + 8); s.p.flags.vainqueur = 1; return ['Tu fais partie des « vainqueurs de la Bastille ». Tu as rapporté une pierre de la forteresse, tu la garderas toute ta vie.', 'big']; }],
    ['Regarder depuis ta fenêtre', () => ['Tu as tout vu de ta fenêtre. Tu raconteras que tu y étais, évidemment.', 'n']]
  ] });
ev({ id: 'terreur', title: 'La Terreur',
  t: () => 'Ta famille est riche, ou pire, noble. Le comité de surveillance du quartier a ton nom sur une liste. La guillotine tourne tous les jours.',
  c: [
    ['Émigrer à Londres', s => { const p = s.p; const lost = Math.round(p.assets.filter(a => a.k === 'home' || a.k === 'land').reduce((t, a) => t + a.value, 0)); p.assets = p.assets.filter(a => !(a.k === 'home' || a.k === 'land')); p.country = 'GB'; p.city = 'Londres'; if (!p.lived.includes('GB')) p.lived.push('GB'); p.home = 'loc'; p.job = null; fx({ happy: -10 }); return [`Tu fuis de nuit, déguisé·e en marchand·e de fromages. Tes biens sont confisqués comme « biens nationaux »${lost ? ` (${fmt(lost)} envolés)` : ''}. À Londres, la nourriture est atroce.`, 'b']; }],
    ['Te faire tout petit et porter la cocarde', s => { if (chance(.15)) { die('guillotiné·e place de la Révolution, dénoncé·e par ton propre cuisinier.'); return ['…', 'x']; } fx({ happy: -8 }); return ['Bonnet phrygien, tutoiement et « salut et fraternité » à tout le monde. Tu survis à la Terreur. De justesse.', 'n']; }],
    ['Donner tes biens à la Nation', s => { const p = s.p, n = Math.round(p.money * .7); fx({ money: -n }); if (chance(.04)) { die('guillotiné·e malgré tout. La Nation a pris l\'argent ET la tête.'); return ['…', 'x']; } return [`Tu offres ${fmt(n)} à la Nation. Le comité te déclare « bon citoyen ». Pour l'instant.`, 'n']; }]
  ] });
ev({ id: 'commune', title: 'La Commune',
  t: () => 'Paris s\'est soulevé contre le gouvernement réfugié à Versailles. Les canons de Montmartre sont aux mains du peuple, le drapeau rouge flotte sur l\'Hôtel de Ville.',
  c: [
    ['Rejoindre les communards', s => { s.p.flags.communard = 1; fx({ happy: 10 }); return ['Tu montes sur les barricades. Tu rêves d\'une république sociale, de l\'école pour tous et d\'un monde plus juste.', 'big']; }],
    ['Fuir à Versailles', s => { fx({ happy: -4 }); return ['Tu files à Versailles avec les bourgeois. Tu entends tonner les canons pendant deux mois.', 'n']; }],
    ['Rester chez toi et attendre', () => ['Tu fermes les volets et tu attends que ça passe.', 'n']]
  ] });
ev({ id: 'communard_end', title: 'La Semaine sanglante', keep: true, if: s => s.p.flags.communard === 1,
  t: () => 'Les Versaillais reprennent Paris barricade par barricade. Les communards sont fusillés contre les murs.',
  c: [
    ['Se battre jusqu\'au bout', s => { s.p.flags.communard = 2; if (chance(.35)) { die('fusillé·e au mur des Fédérés, au cimetière du Père-Lachaise, en criant « Vive la Commune ! ».'); return ['…', 'x']; } if (chance(.5)) { jail(rnd(60, 100), 'bagne'); s.p.record++; s.p.recordList.push({ y: yearNow(), q: 'insurrection' }); return ['Arrêté·e les armes à la main. Le conseil de guerre te condamne à la déportation en Nouvelle-Calédonie.', 'b']; } return ['Tu t\'échappes par les égouts. Tu te caches des mois chez une couturière.', 'n']; }],
    ['Jeter ton fusil et te cacher', s => { s.p.flags.communard = 2; if (chance(.2)) { jail(rnd(12, 36), 'prison'); s.p.record++; s.p.recordList.push({ y: yearNow(), q: 'insurrection' }); return ['Un voisin t\'a dénoncé·e. Prison.', 'b']; } return ['Tu brûles ton brassard rouge et tu te terres. Personne ne viendra te chercher.', 'n']; }]
  ] });
ev({ id: 'mai68', title: 'Mai 68',
  t: () => 'Le Quartier latin est en ébullition, les usines sont en grève, la radio ne parle que de ça. Il est interdit d\'interdire.',
  c: [
    ['Monter sur les barricades', s => { if (chance(.2)) { fx({ health: -10 }); return ['Matraqué·e par les CRS rue Gay-Lussac. Tu as gardé un pavé en souvenir.', 'b']; } fx({ happy: 12 }); return ['Tu as dépavé, crié, refait le monde jusqu\'à l\'aube. Les plus belles nuits de ta vie.', 'big']; }],
    ['Faire grève et occuper l\'usine', s => { fx({ happy: 8 }); if (s.p.job) s.p.job.salary = Math.round(s.p.job.salary * 1.1 / 100) * 100; return ['Trois semaines d\'occupation, de pétanque et de tracts. Accords de Grenelle : le salaire minimum grimpe de 35 %.', 'g']; }],
    ['Défiler pour de Gaulle sur les Champs', () => { fx({ happy: 4 }); return ['Le 30 mai, tu défiles avec un million de personnes pour « le retour à l\'ordre ». Ton petit cousin ne te parle plus.', 'n']; }],
    ['Regarder ça à la télé', () => ['Tu as suivi Mai 68 au journal télévisé, en mangeant de la soupe. Révolutionnaire.', 'n']]
  ] });

/* ---------- La retraite, selon l'époque ---------- */
const pensionRate = (j, y = yearNow()) => y < 1853 ? (j && ['securite'].includes(j.cat) ? .3 : 0) : y < 1910 ? (j && ['droit', 'savoir', 'securite'].includes(j.cat) ? .45 : 0) : y < 1945 ? .2 : .5;
ev({ id: 'retire', title: 'La retraite', if: s => !!s.p.job && !s.p.retired,
  t: s => { const y = yearNow(), r = pensionRate(s.p.job); return r ? `Tu as ${s.p.age} ans. ${y < 1945 ? 'Tes mains tremblent un peu et ton patron te regarde avec insistance.' : 'Ton patron te regarde avec insistance à chaque réunion.'} La retraite te tend les bras${y < 1945 ? ', avec une pension modeste' : ''}.` : `Tu as ${s.p.age} ans et tes forces déclinent. À ton époque, pas de retraite : on travaille jusqu'au bout, ou on vit chez ses enfants.`; },
  c: [
    ['Prendre ta retraite', s => { const p = s.p, r = pensionRate(p.job); p.pension = Math.round(p.job.salary * r); p.job = null; p.retired = true; fx({ happy: 15 }); return [yearNow() >= 1960 ? `Retraite ! Pot de départ avec chips premier prix. Pension : ${fmt(p.pension)} par an.` : `Tu poses tes outils pour de bon. Pension : ${fmt(p.pension)} par an. Le banc devant la maison t'attendait.`, 'g']; }, s => pensionRate(s.p.job) > 0],
    ['Vivre chez tes enfants', s => { const p = s.p; p.job = null; p.retired = true; p.pension = 0; p.home = 'parents'; const k = rels('kid').filter(x => x.age >= 18); k.forEach(x => x.rel = clamp(x.rel - 6)); fx({ happy: 6 }); return [k.length ? `Tu t'installes chez ${pick(k).first}. Tu as le coin près du feu et un avis sur tout.` : 'Sans enfants pour t\'accueillir, tu vis de la charité de la paroisse. Dur.', k.length ? 'n' : 'b']; }, s => pensionRate(s.p.job) === 0],
    ['Continuer à travailler', () => { fx({ happy: -5 }); return ['Tu continues. Tes collègues ont arrêté d\'organiser des pots pour toi.', 'n']; }]
  ] });
