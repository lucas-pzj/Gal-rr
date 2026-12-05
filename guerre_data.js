/* ===== GALÈRE v4.0 — les guerres (1/2) : le calendrier des conflits, pays par pays, bataille par bataille ===== */
/* Une guerre : n (nom avec article), from/to [année, mois 0-11], foe, res (w victoire, l défaite, d match nul), mob (conscription : s 'M' ou 'all', a [âge min, max],
   p = chance par an d'être levé, m = durée de levée en mois, from = début de la conscription), vol (volontaires), pro (militaires de carrière et légion),
   ld (létalité d'une bataille), br (accrochages par mois), bg (mort lente par mois : maladie, obus perdus), civ (guerre civile : deux camps),
   bat : [année, mois, nom, lieu (« à Verdun »), type, résultat pour ton camp, récit, part des soldats engagés], home (rationnement, bombardements, occupation, pillages) */
const WD = [], WDX = {};
const B = (y, m, n, at, k, r, t, pp) => ({ y, m, n, at, k, r, t, pp: pp || 0 });
function WR(id, cc, o) { const w = Object.assign({ id, cc, ld: .03, br: .03, bg: .0006, res: 'w', bat: [], death: [], home: {} }, o); WD.push(w); WDX[id] = w; return w; }
const POILU_MOB = { s: 'M', a: [20, 48] };

/* ================= France ================= */
WR('gaules', 'FR', { n: 'la guerre des Gaules', from: [-58, 2], to: [-51, 9], foe: 'les légions de César', res: 'l', sty: 'ant', mob: { s: 'M', a: [16, 45], p: .35, m: [4, 10] }, vol: 1, sold: 'guerrier gaulois', ld: .05, br: .02,
  bat: [B(-58, 5, 'Bibracte', 'à Bibracte', 'att', 'l', "Les tribus se jettent en hurlant sur les légions. Les Romains ne bougent pas d'un pas, bouclier contre bouclier, et répondent au glaive."),
    B(-57, 6, 'la Sambre', 'sur les bords de la Sambre', 'att', 'l', "Les Nerviens surgissent des bois et manquent de peu de prendre César en personne. Il doit saisir lui-même un bouclier."),
    B(-52, 5, 'Gergovie', 'à Gergovie', 'def', 'w', "Sur le plateau de Gergovie, Vercingétorix repousse les légions. César recule. Pour la première fois, les Gaulois voient le dos des Romains.", .8),
    B(-52, 8, 'Alésia', 'à Alésia', 'siege', 'l', "César a encerclé l'oppidum d'Alésia de deux lignes de fortifications. Dedans, on a faim. Dehors, l'armée de secours se jette sur les palissades.", .9),
    B(-51, 5, 'Uxellodunum', 'à Uxellodunum', 'siege', 'l', "Les derniers irréductibles tiennent un oppidum du Quercy. César détourne les sources et coupe l'eau.")],
  death: ['face aux légions de César, l\'épée à la main.', 'sous une volée de pilums romains.', 'au pied des remparts d\'Alésia, de faim et de fer.'], rel: 'face aux légions de César.' });
WR('huns', 'FR', { n: 'l\'invasion d\'Attila', from: [451, 2], to: [451, 6], foe: 'les Huns d\'Attila', res: 'w', sty: 'rom', mob: { s: 'M', a: [17, 45], p: .45 }, vol: 1, sold: 'soldat de l\'armée d\'Aétius', ld: .05,
  bat: [B(451, 4, 'Orléans', 'devant Orléans', 'siege', 'w', "Attila assiège Orléans. L'évêque prie sur les remparts, les habitants tiennent, et l'armée romaine arrive juste à temps."),
    B(451, 5, 'les champs Catalauniques', 'aux champs Catalauniques', 'def', 'w', "Romains, Wisigoths et Francs contre les Huns : une bataille immense dans les plaines de Champagne. Le soir, Attila s'enferme derrière ses chariots.", .9)],
  death: ['aux champs Catalauniques, sous les flèches des cavaliers huns.'], rel: 'face aux Huns d\'Attila.' });
WR('vikings', 'FR', { n: 'les raids vikings', from: [845, 2], to: [911, 8], foe: 'les Vikings', res: 'w', sty: 'med', mob: { s: 'M', a: [16, 50], p: .05, m: [2, 5] }, sold: 'homme du comte', ld: .045, br: .03,
  bat: [B(845, 2, 'Paris', 'à Paris', 'def', 'l', "Ragnar et ses drakkars remontent la Seine jusqu'à Paris. Le roi Charles le Chauve finit par payer 7 000 livres d'argent pour qu'ils repartent."),
    B(885, 10, 'le siège de Paris', 'sur les remparts de Paris', 'siege', 'w', "Des centaines de drakkars bloquent la Seine. Le comte Eudes et l'évêque Gozlin défendent l'île de la Cité tout un hiver. Huile bouillante, poix, prières.", .9)],
  death: ['sur la berge, d\'un coup de hache viking.', 'en défendant le pont de la Seine contre les Vikings.'], rel: 'face aux Vikings.', home: { pil: [845, 911] } });
WR('croisade1', 'FR', { n: 'la première croisade', from: [1096, 7], to: [1099, 7], foe: 'les armées turques', res: 'w', sty: 'med', vol: 1, sold: 'croisé', ld: .05, bg: .004,
  bat: [B(1097, 6, 'Dorylée', 'à Dorylée', 'def', 'w', "Les archers montés turcs encerclent le camp et tirent par milliers. Puis la cavalerie lourde des barons arrive au galop."),
    B(1098, 5, 'Antioche', 'devant Antioche', 'siege', 'w', "Huit mois de siège devant Antioche, puis les croisés sont eux-mêmes assiégés. On mange les chevaux, puis le cuir des selles.", .9),
    B(1099, 6, 'Jérusalem', 'à Jérusalem', 'siege', 'w', "Les tours de siège avancent vers les murailles. Le 15 juillet, Jérusalem tombe. Ce qui suit n'a rien de saint.", .9)],
  death: ['en Terre sainte, de dysenterie surtout.', 'sous les murs d\'Antioche, d\'une flèche turque.', 'sur la route de Jérusalem, de soif et de fièvre.'], rel: 'en croisade.' });
WR('croisade3', 'FR', { n: 'la troisième croisade', from: [1190, 6], to: [1192, 8], foe: 'les armées de Saladin', res: 'd', sty: 'med', vol: 1, sold: 'croisé', ld: .05, bg: .004,
  bat: [B(1191, 6, 'Saint-Jean-d\'Acre', 'devant Saint-Jean-d\'Acre', 'siege', 'w', "Deux ans de siège sous un soleil de plomb. Les rois de France et d'Angleterre se disputent la gloire, le butin et la meilleure tente.", .9),
    B(1191, 8, 'Arsouf', 'à Arsouf', 'def', 'w', "Saladin harcèle la colonne pendant des jours. Puis Richard Cœur de Lion charge enfin, et la cavalerie du sultan plie.")],
  death: ['devant Saint-Jean-d\'Acre, de fièvre et de flèches.'], rel: 'en croisade.' });
WR('croisade7', 'FR', { n: 'la croisade de Saint Louis', from: [1248, 7], to: [1254, 3], foe: 'les Mamelouks d\'Égypte', res: 'l', sty: 'med', vol: 1, sold: 'croisé', ld: .05, bg: .005,
  bat: [B(1249, 5, 'Damiette', 'à Damiette', 'debarq', 'w', "Saint Louis saute de sa barque, de l'eau jusqu'à la poitrine, l'épée au poing. La ville tombe sans presque combattre."),
    B(1250, 1, 'Mansourah', 'à Mansourah', 'att', 'l', "Le comte d'Artois charge dans les ruelles de Mansourah sans attendre personne. Les Mamelouks referment le piège.", .8),
    B(1250, 3, 'Fariskur', 'à Fariskur', 'def', 'l', "L'armée, rongée par le scorbut et la dysenterie, bat en retraite le long du Nil. Le roi lui-même est fait prisonnier.", .9)],
  death: ['en Égypte, dans les ruelles de Mansourah.', 'au bord du Nil, de scorbut et de dysenterie.'], rel: 'en croisade avec Saint Louis.' });
WR('centans', 'FR', { n: 'la guerre de Cent Ans', from: [1337, 4], to: [1453, 9], foe: 'les Anglais', res: 'w', sty: 'med', mob: { s: 'M', a: [16, 50], p: .05, m: [3, 9] }, vol: 1, sold: 'homme d\'armes', ld: .05, br: .015,
  bat: [B(1340, 5, 'l\'Écluse', 'à l\'Écluse', 'naval', 'l', "La flotte française est entassée dans l'estuaire. Les archers anglais tirent depuis leurs nefs. Les poissons mangeront bien cette année."),
    B(1346, 7, 'Crécy', 'à Crécy', 'att', 'l', "La chevalerie française charge en désordre, sous une pluie de flèches galloises. Le roi Philippe VI s'enfuit à la nuit tombée.", .85),
    B(1347, 7, 'Calais', 'à Calais', 'siege', 'l', "Onze mois de siège. Six bourgeois en chemise, la corde au cou, viennent remettre les clés de la ville au roi d'Angleterre."),
    B(1356, 8, 'Poitiers', 'à Poitiers', 'att', 'l', "Le roi Jean le Bon se bat à pied, à la hache, son fils lui crie « Père, gardez-vous à droite ! ». Il est fait prisonnier quand même.", .85),
    B(1364, 4, 'Cocherel', 'à Cocherel', 'att', 'w', "Du Guesclin feint la retraite, l'ennemi le poursuit et tombe dans le piège. Le petit chevalier breton devient une légende."),
    B(1415, 9, 'Azincourt', 'à Azincourt', 'att', 'l', "Dans un champ de boue, la fine fleur de la chevalerie s'enlise sous les flèches anglaises. Les chevaliers à terre, trop lourds pour se relever, sont achevés au couteau.", .85),
    B(1429, 4, 'Orléans', 'à Orléans', 'siege', 'w', "Une jeune paysanne lorraine en armure, Jeanne, mène l'assaut sur les bastilles anglaises. En neuf jours, le siège est levé.", .8),
    B(1429, 5, 'Patay', 'à Patay', 'att', 'w', "La cavalerie surprend les archers anglais avant qu'ils aient planté leurs pieux. Revanche d'Azincourt."),
    B(1450, 3, 'Formigny', 'à Formigny', 'att', 'w', "Les couleuvrines tirent sur les archers anglais. Le canon vient de changer la guerre."),
    B(1453, 6, 'Castillon', 'à Castillon', 'def', 'w', "L'artillerie des frères Bureau fauche la charge anglaise. Le vieux Talbot meurt sous son cheval. Cent seize ans de guerre s'achèvent dans un champ du Périgord.", .8)],
  death: ['à Crécy, sous les flèches galloises.', 'à Azincourt, dans la boue, sous le poids de ton armure.', 'en défendant un château contre les Anglais.', 'dans une embuscade des Grandes Compagnies.'], rel: 'contre les Anglais.', home: { pil: [1356, 1445] } });
WR('italie', 'FR', { n: 'les guerres d\'Italie', from: [1494, 8], to: [1559, 3], foe: 'l\'Espagne et ses alliés', res: 'l', sty: 'mod', vol: 1, pro: 1, sold: 'soldat des guerres d\'Italie', ld: .04, br: .01,
  bat: [B(1495, 6, 'Fornoue', 'à Fornoue', 'def', 'w', "L'armée de Charles VIII, chargée de butin, force le passage contre la Ligue. On garde le butin, pas l'Italie."),
    B(1503, 3, 'Cérignole', 'à Cérignole', 'att', 'l', "Les arquebusiers espagnols, retranchés derrière un fossé, fauchent la gendarmerie française. La poudre gagne contre le cheval."),
    B(1512, 3, 'Ravenne', 'à Ravenne', 'att', 'w', "Victoire sanglante : Gaston de Foix, vingt-deux ans, gagne la bataille et meurt en poursuivant les fuyards."),
    B(1515, 8, 'Marignan', 'à Marignan', 'att', 'w', "Deux jours de combat contre les piquiers suisses. Le soir, le jeune roi François Ier se fait adouber chevalier par Bayard sur le champ de bataille.", .9),
    B(1525, 1, 'Pavie', 'à Pavie', 'att', 'l', "François Ier charge trop tôt et masque ses propres canons. « De toutes choses ne m'est demeuré que l'honneur. » Le roi est prisonnier.", .9),
    B(1544, 3, 'Cérisoles', 'à Cérisoles', 'att', 'w', "Victoire dans le Piémont. Les piquiers des deux camps se rentrent dedans comme deux troupeaux de béliers.")],
  death: ['à Pavie, sous le feu des arquebusiers espagnols.', 'en Italie, d\'un coup de pique suisse.'], rel: 'dans les guerres d\'Italie.' });
WR('religion', 'FR', { n: 'les guerres de Religion', from: [1562, 2], to: [1598, 3], res: 'd', sty: 'mod', mob: { s: 'M', a: [16, 50], p: .04, m: [3, 8] }, vol: 1, sold: 'soldat', ld: .04, br: .015,
  civ: { a: 'les catholiques', b: 'les protestants', side: p => p.flags.huguenot ? 'b' : 'a' },
  bat: [B(1562, 11, 'Dreux', 'à Dreux', 'att', 'w', "Première grande bataille entre Français. Catholiques et protestants s'entretuent dans la plaine. Les deux chefs sont faits prisonniers, un de chaque côté."),
    B(1569, 2, 'Jarnac', 'à Jarnac', 'att', 'w', "Le prince de Condé, chef protestant, est abattu d'un coup de pistolet dans la nuque après s'être rendu."),
    B(1569, 9, 'Moncontour', 'à Moncontour', 'att', 'w', "Les mercenaires suisses du roi écrasent l'infanterie protestante de l'amiral de Coligny."),
    B(1587, 9, 'Coutras', 'à Coutras', 'att', 'l', "Henri de Navarre, chef des protestants, écrase l'armée royale. Le duc de Joyeuse, favori du roi, y laisse la vie et son pourpoint brodé."),
    B(1590, 2, 'Ivry', 'à Ivry', 'att', 'l', "« Ralliez-vous à mon panache blanc ! » Henri IV, protestant et roi, écrase les ligueurs catholiques.")],
  death: ['dans une escarmouche entre catholiques et protestants.', 'à Jarnac, d\'un coup d\'arquebuse.'], rel: 'dans les guerres de Religion.', home: { pil: [1562, 1598] } });
WR('trente', 'FR', { n: 'la guerre de Trente Ans', from: [1635, 4], to: [1648, 9], foe: 'l\'Espagne et l\'Empire', res: 'w', sty: 'mod', mob: { s: 'M', a: [18, 40], p: .05, m: [6, 18] }, vol: 1, pro: 1, sold: 'soldat du roi', ld: .04, br: .015, bg: .002,
  bat: [B(1636, 10, 'Corbie', 'à Corbie', 'siege', 'w', "Les Espagnols ont pris Corbie et menacent Paris. Panique dans la capitale. Puis Richelieu lève une armée en trois semaines et reprend la ville."),
    B(1643, 4, 'Rocroi', 'à Rocroi', 'att', 'w', "Le duc d'Enghien, vingt-deux ans, brise les terribles tercios espagnols, invaincus depuis un siècle.", .8),
    B(1645, 7, 'Nördlingen', 'à Nördlingen', 'att', 'w', "Une victoire payée très cher : la moitié de l'infanterie reste sur le terrain."),
    B(1648, 7, 'Lens', 'à Lens', 'def', 'w', "Condé fait semblant de reculer, les Espagnols le poursuivent, et il se retourne d'un coup.")],
  death: ['à Rocroi, d\'un coup de mousquet espagnol.', 'en Allemagne, de la peste des camps.'], rel: 'contre les Espagnols.' });
WR('espagne', 'FR', { n: 'la guerre de Succession d\'Espagne', from: [1701, 8], to: [1714, 2], foe: 'la Grande Alliance', res: 'd', sty: 'mod', mob: { s: 'M', a: [18, 40], p: .06, m: [12, 36] }, vol: 1, pro: 1, sold: 'soldat du roi', ld: .045, br: .012, bg: .002,
  bat: [B(1704, 7, 'Blenheim', 'à Blenheim', 'def', 'l', "Marlborough et le prince Eugène écrasent l'armée franco-bavaroise sur le Danube. Des milliers de soldats se noient en fuyant ou se rendent."),
    B(1706, 4, 'Ramillies', 'à Ramillies', 'def', 'l', "En une après-midi, l'armée du maréchal de Villeroy est balayée. Les Pays-Bas espagnols sont perdus."),
    B(1709, 8, 'Malplaquet', 'à Malplaquet', 'def', 'd', "La bataille la plus sanglante du siècle. Les Alliés gagnent le terrain mais perdent deux fois plus d'hommes. Le roi Louis XIV a fait fondre sa vaisselle pour la payer.", .8),
    B(1712, 6, 'Denain', 'à Denain', 'att', 'w', "Le maréchal de Villars surprend le camp ennemi au bord de l'Escaut. Le royaume, à genoux, est sauvé.")],
  death: ['à Malplaquet, sous la mitraille.', 'dans les Flandres, d\'un boulet de canon.'], rel: 'dans les guerres du roi.' });
WR('septans', 'FR', { n: 'la guerre de Sept Ans', from: [1756, 5], to: [1763, 1], foe: 'la Prusse et l\'Angleterre', res: 'l', sty: 'mod', mob: { s: 'M', a: [18, 40], p: .06, m: [12, 36] }, vol: 1, pro: 1, sold: 'soldat du roi', ld: .045, br: .012, bg: .002,
  bat: [B(1757, 10, 'Rossbach', 'à Rossbach', 'att', 'l', "Frédéric de Prusse écrase en une heure et demie une armée deux fois plus nombreuse. À Paris, on chante des chansons sur le prince de Soubise."),
    B(1758, 6, 'Fort Carillon', 'au fort Carillon', 'def', 'w', "Au Canada, Montcalm et ses 3 600 hommes repoussent 15 000 Britanniques derrière un abattis d'arbres."),
    B(1759, 7, 'Minden', 'à Minden', 'att', 'l', "La cavalerie charge l'infanterie britannique, qui ne bouge pas d'un pouce. Du jamais vu."),
    B(1759, 8, 'les plaines d\'Abraham', 'sur les plaines d\'Abraham', 'def', 'l', "Devant Québec, en un quart d'heure, Wolfe et Montcalm sont tous les deux mortellement blessés. La Nouvelle-France vit ses dernières heures."),
    B(1759, 10, 'les Cardinaux', 'dans la baie de Quiberon', 'naval', 'l', "Tempête et coups de canon : la flotte se brise sur les récifs de la baie de Quiberon.")],
  death: ['à Rossbach, sabré par les hussards prussiens.', 'au Canada, devant Québec.', 'en Allemagne, de dysenterie.'], rel: 'pendant la guerre de Sept Ans.' });
WR('amerique', 'FR', { n: 'la guerre d\'indépendance américaine', from: [1778, 1], to: [1783, 8], foe: 'l\'Angleterre', res: 'w', sty: 'mod', vol: 1, pro: 1, sold: 'soldat du corps de Rochambeau', ld: .03, br: .01, bg: .002,
  bat: [B(1779, 6, 'la Grenade', 'à la Grenade', 'naval', 'w', "L'amiral d'Estaing prend l'île de la Grenade et bat la flotte anglaise devant ses côtes."),
    B(1781, 8, 'la Chesapeake', 'dans la baie de la Chesapeake', 'naval', 'w', "La flotte de l'amiral de Grasse ferme la baie aux Anglais. Personne ne le sait encore, mais l'Amérique vient de gagner sa liberté."),
    B(1781, 9, 'Yorktown', 'à Yorktown', 'siege', 'w', "Français et Américains assiègent Yorktown. Lord Cornwallis se rend. La musique anglaise joue « Le monde à l'envers ».", .9),
    B(1782, 3, 'les Saintes', 'aux Saintes', 'naval', 'l', "Aux Antilles, la flotte anglaise coupe la ligne française. L'amiral de Grasse est fait prisonnier.")],
  death: ['devant Yorktown, d\'un boulet anglais.', 'aux Antilles, de la fièvre jaune.'], rel: 'en Amérique, pour la liberté des Insurgents.' });
WR('revol', 'FR', { n: 'les guerres de la Révolution', from: [1792, 3], to: [1801, 1], foe: 'les monarchies d\'Europe', res: 'w', sty: 'mod', mob: { s: 'M', a: [18, 25], from: [1793, 7] }, vol: 1, pro: 1, sold: 'volontaire de l\'an II', ld: .04, br: .02, bg: .002,
  bat: [B(1792, 8, 'Valmy', 'à Valmy', 'def', 'w', "La canonnade de Valmy : les volontaires en sabots tiennent bon sous les boulets prussiens en criant « Vive la Nation ! ». Un poète allemand dira qu'une ère nouvelle commence.", .8),
    B(1792, 10, 'Jemmapes', 'à Jemmapes', 'att', 'w', "Les volontaires montent à l'assaut des redoutes autrichiennes en chantant le chant de guerre de l'armée du Rhin."),
    B(1793, 9, 'Wattignies', 'à Wattignies', 'att', 'w', "Carnot en personne mène la colonne, fusil à la main. Maubeuge est dégagée."),
    B(1794, 5, 'Fleurus', 'à Fleurus', 'att', 'w', "Pour la première fois, un ballon d'observation survole un champ de bataille. Victoire décisive, et la Belgique est conquise.", .8),
    B(1796, 10, 'Arcole', 'au pont d\'Arcole', 'att', 'w', "Le jeune général Bonaparte saisit un drapeau et s'élance sur le pont sous la mitraille. Il tombe dans le marais, mais la légende est née."),
    B(1797, 0, 'Rivoli', 'à Rivoli', 'def', 'w', "Bonaparte manœuvre comme un joueur d'échecs et écrase les Autrichiens."),
    B(1798, 6, 'les Pyramides', 'au pied des Pyramides', 'def', 'w', "« Soldats, du haut de ces pyramides, quarante siècles vous contemplent. » Les mamelouks chargent les carrés français et s'y brisent."),
    B(1798, 7, 'Aboukir', 'dans la rade d\'Aboukir', 'naval', 'l', "Nelson détruit la flotte au mouillage. L'armée d'Égypte est prise au piège de sa conquête."),
    B(1800, 5, 'Marengo', 'à Marengo', 'def', 'w', "Battus à midi, vainqueurs le soir : Desaix arrive au pas de course avec ses hommes et meurt dans la charge.", .8)],
  death: ['à Fleurus, en chantant la Marseillaise.', 'en Vendée, dans une embuscade dans le bocage.', 'à Valmy, sous la canonnade.', 'en Égypte, de la peste de Jaffa.'], rel: 'au combat, avec les armées de la République.' });
WR('empire', 'FR', { n: 'les guerres napoléoniennes', from: [1803, 4], to: [1815, 5], foe: 'les coalitions européennes', res: 'l', sty: 'mod', mob: { s: 'M', a: [20, 30] }, vol: 1, pro: 1, sold: 'grognard de la Grande Armée', ld: .045, br: .02, bg: .0025, grp: 'napo',
  bat: [B(1805, 9, 'Ulm', 'à Ulm', 'att', 'w', "La Grande Armée encercle les Autrichiens sans presque combattre. Les grognards disent que l'Empereur a inventé une nouvelle façon de faire la guerre : avec leurs jambes."),
    B(1805, 9, 'Trafalgar', 'au large de Trafalgar', 'naval', 'l', "La flotte franco-espagnole est anéantie par Nelson, qui meurt sur le pont de son navire, au moment de la victoire."),
    B(1805, 11, 'Austerlitz', 'à Austerlitz', 'att', 'w', "Le soleil d'Austerlitz perce le brouillard. Les Austro-Russes, piégés sur le plateau de Pratzen, s'enfuient sur les étangs gelés.", .9),
    B(1806, 9, 'Iéna', 'à Iéna', 'att', 'w', "La Prusse, invincible depuis Frédéric le Grand, s'effondre en une journée."),
    B(1807, 1, 'Eylau', 'à Eylau', 'def', 'd', "Une boucherie dans la neige. Murat charge à la tête de dix mille cavaliers. Le soir, personne n'a vraiment gagné.", .85),
    B(1807, 5, 'Friedland', 'à Friedland', 'att', 'w', "Victoire écrasante sur les Russes, le jour anniversaire de Marengo."),
    B(1808, 6, 'Bailén', 'à Bailén', 'def', 'l', "En Espagne, une armée française entière capitule sous le soleil andalou. Toute l'Europe apprend que l'Empereur peut perdre."),
    B(1809, 6, 'Wagram', 'à Wagram', 'att', 'w', "Deux jours de bataille sur les bords du Danube. Victoire, à un prix effrayant.", .85),
    B(1812, 8, 'la Moskova', 'à la Moskova', 'att', 'w', "La plus grande bataille du siècle : le soir, plus de 70 000 morts et blessés. Une semaine plus tard, Moscou brûle.", .9),
    B(1812, 10, 'la Bérézina', 'à la Bérézina', 'def', 'l', "Les pontonniers du général Éblé bâtissent des ponts dans l'eau glacée pendant que les Russes attaquent. Ceux qui passent sont sauvés.", .95),
    B(1813, 9, 'Leipzig', 'à Leipzig', 'def', 'l', "La bataille des Nations : toute l'Europe contre l'Empereur. Le pont de l'Elster saute trop tôt, avec des milliers d'hommes encore de l'autre côté.", .9),
    B(1814, 1, 'Montmirail', 'à Montmirail', 'att', 'w', "La campagne de France : l'Empereur gagne bataille sur bataille avec des « Marie-Louise », des conscrits de dix-huit ans."),
    B(1815, 5, 'Waterloo', 'à Waterloo', 'att', 'l', "Grouchy n'arrive pas, les Prussiens si. La Garde recule pour la première fois. Le soir, c'est la débandade.", .9)],
  death: ['à la bataille d\'Eylau, dans la neige.', 'pendant la retraite de Russie, de froid et de faim.', 'à Waterloo, dans les derniers carrés de la Garde.', 'en Espagne, dans une embuscade de guérilleros.'], rel: 'dans les guerres de l\'Empereur.' });
WR('crimee', 'FR', { n: 'la guerre de Crimée', from: [1854, 2], to: [1856, 2], foe: 'l\'Empire russe', res: 'w', sty: 'mod', pro: 1, vol: 1, legion: 1, sold: 'soldat de l\'armée d\'Orient', ld: .035, br: .03, bg: .005,
  bat: [B(1854, 8, 'l\'Alma', 'sur l\'Alma', 'att', 'w', "Les zouaves escaladent les falaises au-dessus de l'Alma. Les Russes n'en reviennent pas."),
    B(1854, 10, 'Inkerman', 'à Inkerman', 'def', 'w', "Dans le brouillard, les Russes surprennent les Anglais. Les zouaves arrivent au pas de charge."),
    B(1855, 8, 'Malakoff', 'à la tour Malakoff', 'att', 'w', "Après onze mois de siège, Mac Mahon prend la tour Malakoff : « J'y suis, j'y reste ! » Sébastopol tombe.", .85)],
  death: ['devant Sébastopol, du choléra.', 'à l\'assaut de la tour Malakoff.'], rel: 'en Crimée, du choléra plus que des balles.' });
WR('italie59', 'FR', { n: 'la campagne d\'Italie', from: [1859, 3], to: [1859, 6], foe: 'l\'Autriche', res: 'w', sty: 'mod', pro: 1, vol: 1, legion: 1, sold: 'soldat de l\'armée d\'Italie', ld: .035,
  bat: [B(1859, 5, 'Magenta', 'à Magenta', 'att', 'w', "Victoire sur les Autrichiens. On donnera son nom à une couleur et à un boulevard.", .8),
    B(1859, 5, 'Solférino', 'à Solférino', 'att', 'w', "Une boucherie de 40 000 morts et blessés en une journée. Un témoin suisse, Henry Dunant, en tirera l'idée de la Croix-Rouge.", .9)],
  death: ['à Solférino, sous un soleil de plomb.'], rel: 'en Italie.' });
WR('mexique', 'FR', { n: 'l\'expédition du Mexique', from: [1862, 0], to: [1867, 2], foe: 'les troupes de Juárez', res: 'l', sty: 'mod', pro: 1, vol: 1, legion: 1, sold: 'soldat de l\'expédition du Mexique', ld: .03, br: .03, bg: .004,
  bat: [B(1862, 4, 'Puebla', 'devant Puebla', 'att', 'l', "L'assaut sur les forts de Puebla est repoussé. Les Mexicains en feront leur fête nationale, le Cinco de Mayo."),
    B(1863, 3, 'Camerone', 'à Camerone', 'def', 'l', "Soixante-deux légionnaires retranchés dans une hacienda résistent toute une journée à deux mille Mexicains. Le capitaine Danjou a une main en bois.", .4),
    B(1863, 4, 'Puebla', 'à Puebla', 'siege', 'w', "Deux mois de siège, puis Puebla capitule. La route de Mexico est ouverte.")],
  death: ['à Camerone, à la baïonnette, avec les derniers légionnaires.', 'au Mexique, de la fièvre jaune.'], rel: 'au Mexique.' });
WR('w1870', 'FR', { n: 'la guerre franco-prussienne', from: [1870, 6], to: [1871, 0], foe: 'la Prusse', res: 'l', sty: 'ind', mob: { s: 'M', a: [20, 40] }, vol: 1, pro: 1, legion: 1, sold: 'soldat de l\'armée du Rhin', ld: .04, br: .03, bg: .002,
  bat: [B(1870, 7, 'Frœschwiller', 'à Frœschwiller', 'def', 'l', "Les cuirassiers de Reichshoffen chargent dans les vignes et les houblonnières. Ils sont fauchés au fusil."),
    B(1870, 7, 'Gravelotte', 'à Gravelotte', 'def', 'd', "On se bat comme à Gravelotte : les Prussiens perdent plus d'hommes, mais l'armée de Bazaine va s'enfermer dans Metz.", .8),
    B(1870, 8, 'Sedan', 'à Sedan', 'def', 'l', "L'armée est prise dans une cuvette, sous les canons Krupp. À Bazeilles, l'infanterie de marine se bat jusqu'aux dernières cartouches. Puis l'Empereur hisse le drapeau blanc.", .9),
    B(1870, 10, 'Coulmiers', 'à Coulmiers', 'att', 'w', "L'armée de la Loire, faite de gardes mobiles mal équipés, remporte une victoire. Une seule."),
    B(1870, 11, 'le siège de Paris', 'sur les remparts de Paris', 'siege', 'l', "Paris assiégé mange ses chevaux, puis ses rats, puis les éléphants du Jardin des Plantes. Les sorties échouent les unes après les autres.")],
  death: ['à Gravelotte, sous le feu des canons Krupp.', 'à Sedan, avec l\'Empereur à quelques kilomètres.', 'à Bazeilles, à la dernière cartouche.'], rel: 'face aux Prussiens.', home: { occ: [1870, 1871], siege: { c: 'Paris', from: [1870, 8], to: [1871, 0] } } });
WR('ww1', 'FR', { n: 'la Grande Guerre', from: [1914, 7], to: [1918, 10], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: POILU_MOB, vol: 1, pro: 1, legion: 1, sold: 'poilu', ld: .018, br: .045, bg: .0012, grp: 'ww1',
  bat: [B(1914, 7, 'la bataille des Frontières', 'en Lorraine', 'att', 'l', "Pantalons rouges, baïonnette au canon, offensive à outrance : les mitrailleuses allemandes fauchent des rangs entiers. Le 22 août, 27 000 Français meurent en une seule journée.", .85),
    B(1914, 8, 'la Marne', 'sur la Marne', 'def', 'w', "Les Allemands sont à quarante kilomètres de Paris. On réquisitionne les taxis pour amener des renforts. Le front se retourne, contre toute attente.", .9),
    B(1914, 9, 'l\'Yser', 'sur l\'Yser', 'def', 'd', "La course à la mer. On ouvre les écluses pour inonder la plaine : les Allemands ne passeront pas. On commence à creuser des tranchées. On ne s'arrêtera plus.", .5),
    B(1915, 4, 'l\'Artois', 'en Artois', 'att', 'd', "On attaque la crête de Vimy et Notre-Dame-de-Lorette. On gagne trois kilomètres, on perd cent mille hommes.", .55),
    B(1915, 8, 'la Champagne', 'en Champagne', 'att', 'd', "Grande offensive en Champagne. Le casque Adrian a remplacé le képi, mais les barbelés, eux, n'ont pas changé.", .6),
    B(1916, 1, 'Verdun', 'à Verdun', 'def', 'w', "Un déluge d'obus sur quelques kilomètres de front. Douaumont, Vaux, le Mort-Homme. « On ne passe pas. » Les régiments tournent : presque toute l'armée y passera.", .85),
    B(1916, 5, 'Verdun', 'à Verdun', 'def', 'w', "Les Allemands attaquent encore. Le fort de Vaux tient jusqu'à la dernière goutte d'eau. Tu bois l'eau des trous d'obus, et tu ne demandes pas d'où elle vient.", .6),
    B(1916, 6, 'la Somme', 'sur la Somme', 'att', 'd', "Offensive franco-britannique sur la Somme. Le premier jour, l'armée anglaise perd 20 000 hommes. On gagne des villages qui n'existent plus.", .5),
    B(1916, 9, 'Douaumont', 'à Douaumont', 'att', 'w', "Reprise du fort de Douaumont, dans le brouillard, par les coloniaux et les fusiliers marins.", .45),
    B(1917, 3, 'le Chemin des Dames', 'au Chemin des Dames', 'att', 'l', "L'offensive du général Nivelle devait percer en quarante-huit heures. Sous la neige et les mitrailleuses, c'est un massacre. Des soldats commencent à refuser de remonter en ligne.", .75),
    B(1917, 9, 'la Malmaison', 'à la Malmaison', 'att', 'w', "Pétain a retenu la leçon : beaucoup d'artillerie, des chars, des objectifs limités. Victoire, et peu de pertes.", .4),
    B(1918, 2, 'l\'offensive allemande', 'en Picardie', 'def', 'd', "Les Allemands jettent toutes leurs forces dans la bataille. La Grosse Bertha tire sur Paris à 120 kilomètres.", .7),
    B(1918, 6, 'la seconde bataille de la Marne', 'sur la Marne', 'def', 'w', "Les chars Renault et les Américains contre-attaquent dans les blés. Cette fois, les Allemands reculent pour de bon.", .75),
    B(1918, 8, 'l\'offensive des Cent-Jours', 'sur la ligne Hindenburg', 'att', 'w', "On avance tous les jours. Les Allemands se rendent par compagnies entières. La fin approche, mais on meurt encore jusqu'au matin du 11 novembre.", .8)],
  death: ['à Verdun, sous un déluge d\'obus.', 'dans la Somme, en sortant de la tranchée au coup de sifflet.', 'au Chemin des Dames, pendant l\'offensive Nivelle.', 'gazé près d\'Ypres.'], rel: 'au front, « mort pour la France ».',
  home: { ration: [1917, 1919], bomb: [1918, 1918], bombC: ['Paris'], occ: [1914, 1918], occC: ['Lille'] } });
WR('ww2', 'FR', { n: 'la campagne de France', from: [1939, 8], to: [1940, 5], foe: 'l\'Allemagne', res: 'l', sty: 'ind', mob: { s: 'M', a: [20, 45] }, vol: 1, pro: 1, legion: 1, sold: 'soldat de la drôle de guerre', ld: .02, br: .015, bg: .0004, grp: 'ww2',
  bat: [B(1939, 8, 'la Sarre', 'en Sarre', 'att', 'd', "Une offensive timide en Sarre : on avance de huit kilomètres, on s'arrête, on revient. La drôle de guerre commence.", .25),
    B(1940, 4, 'Sedan', 'à Sedan', 'def', 'l', "Les panzers sortent des Ardennes « infranchissables ». Les Stukas hurlent en piqué au-dessus de la Meuse. Le front se brise en deux jours.", .6),
    B(1940, 4, 'Stonne', 'à Stonne', 'def', 'd', "Le village de Stonne change de mains dix-sept fois en trois jours. Un seul char B1 bis détruit treize blindés allemands.", .3),
    B(1940, 4, 'Dunkerque', 'à Dunkerque', 'def', 'l', "Sur la plage, des centaines de milliers de soldats attendent les bateaux. Des Français tiennent la poche jusqu'au bout pour couvrir le rembarquement.", .5)],
  death: ['pendant la campagne de France, sous les Stukas.', 'à Dunkerque, en couvrant le rembarquement.'], rel: 'pendant la campagne de France.' });
WR('fl', 'FR', { n: 'la Seconde Guerre mondiale', from: [1940, 5], to: [1945, 4], foe: 'l\'Allemagne nazie', res: 'w', sty: 'ind', vol: 1, volF: 1, sold: 'soldat de la France libre', ld: .025, br: .025, bg: .0005, grp: 'ww2',
  bat: [B(1941, 2, 'Koufra', 'à Koufra', 'att', 'w', "La colonne Leclerc traverse le désert et prend l'oasis de Koufra. Serment : ne déposer les armes que lorsque le drapeau flottera sur Strasbourg.", .5),
    B(1942, 5, 'Bir Hakeim', 'à Bir Hakeim', 'def', 'w', "Seize jours dans le désert libyen contre l'Afrika Korps de Rommel. Les Français libres tiennent, puis percent l'encerclement en pleine nuit.", .7),
    B(1943, 4, 'la Tunisie', 'en Tunisie', 'att', 'w', "Fin de la campagne d'Afrique : 250 000 soldats de l'Axe se rendent au cap Bon."),
    B(1944, 4, 'Monte Cassino', 'au mont Cassin', 'att', 'w', "Les goumiers et les tirailleurs du général Juin passent par des montagnes que personne ne croyait franchissables. La route de Rome s'ouvre.", .7),
    B(1944, 5, 'la Normandie', 'en Normandie', 'debarq', 'w', "Le 6 juin, les 177 commandos du commandant Kieffer débarquent à Ouistreham avec les Britanniques. Puis la 2e DB de Leclerc débarque en août.", .5),
    B(1944, 7, 'la Provence', 'en Provence', 'debarq', 'w', "Débarquement de Provence : l'armée du général de Lattre libère Toulon et Marseille en quelques jours.", .8),
    B(1944, 7, 'Paris', 'à Paris', 'att', 'w', "La 2e DB entre dans Paris. Les FFI se battent sur les barricades. Le général von Choltitz signe la reddition.", .4),
    B(1944, 10, 'Strasbourg', 'à Strasbourg', 'att', 'w', "Leclerc tient son serment de Koufra : le drapeau tricolore flotte sur la cathédrale de Strasbourg.", .5),
    B(1945, 0, 'Colmar', 'dans la poche de Colmar', 'att', 'w', "Dans la neige jusqu'aux genoux, la 1re Armée réduit la poche de Colmar, village par village.", .7)],
  death: ['à Bir Hakeim, dans le désert libyen.', 'en Alsace, dans la neige de l\'hiver 1945.', 'au mont Cassin, dans les montagnes des Abruzzes.'], rel: 'avec la France libre.',
  home: { ration: [1940, 1949], occ: [1940, 1944], bomb: [1942, 1944], bombC: ['Paris', 'Nantes', 'Lille', 'Marseille', 'Toulon', 'Brest', 'Lyon', 'Rouen', 'Le Havre', 'Caen', 'Saint-Nazaire', 'Lorient', 'Boulogne-Billancourt'] } });
WR('indochine', 'FR', { n: 'la guerre d\'Indochine', from: [1946, 11], to: [1954, 6], foe: 'le Viêt-minh', res: 'l', sty: 'now', pro: 1, vol: 1, legion: 1, sold: 'soldat du corps expéditionnaire', ld: .03, br: .035, bg: .0015,
  bat: [B(1950, 9, 'la RC 4', 'sur la route coloniale 4', 'def', 'l', "Les colonnes qui évacuent Cao Bang se font tailler en pièces dans la jungle et les calcaires de la RC 4.", .5),
    B(1951, 0, 'Vinh Yen', 'à Vinh Yen', 'def', 'w', "Le général de Lattre arrive, rassemble tout ce qui vole et repousse la grande offensive du Viêt-minh.", .5),
    B(1952, 10, 'Na San', 'à Na San', 'def', 'w', "Le camp retranché de Na San, ravitaillé par avion, résiste à toutes les attaques. L'état-major en tirera une très mauvaise leçon.", .4),
    B(1954, 2, 'Diên Biên Phu', 'à Diên Biên Phu', 'siege', 'l', "Le camp retranché au fond d'une cuvette. Le Viêt-minh a hissé ses canons sur les collines, pièce par pièce, à dos d'homme. Les points d'appui portent des prénoms de femmes et tombent un à un.", .6)],
  death: ['à Diên Biên Phu, dans la boue des tranchées.', 'sur la RC 4, dans une embuscade.', 'en Indochine, dans une rizière.'], rel: 'en Indochine.' });
WR('coree', 'FR', { n: 'la guerre de Corée', from: [1950, 10], to: [1953, 6], foe: 'les armées chinoise et nord-coréenne', res: 'd', sty: 'now', vol: 1, sold: 'volontaire du bataillon de Corée', ld: .03, br: .03, bg: .0006,
  bat: [B(1951, 1, 'Chipyong-ni', 'à Chipyong-ni', 'def', 'w', "Encerclés par les Chinois qui attaquent la nuit au son des clairons et des gongs, Français et Américains tiennent trois jours.", .9),
    B(1951, 8, 'Crèvecœur', 'à Crèvecœur', 'att', 'w', "La crête de Crèvecœur, prise, perdue, reprise. Le nom dit tout.", .9),
    B(1952, 9, 'Arrowhead', 'à Arrowhead', 'def', 'w', "Le bataillon français repousse une division chinoise entière sur la colline de la Pointe de flèche.", .9)],
  death: ['en Corée, sur la crête de Crèvecœur.'], rel: 'en Corée.' });
WR('algerie', 'FR', { n: 'la guerre d\'Algérie', from: [1954, 10], to: [1962, 2], foe: 'le FLN', res: 'l', sty: 'now', pro: 1, legion: 1, sold: 'appelé du contingent', ld: .007, br: .06, bg: .0003,
  bat: [B(1956, 4, 'Palestro', 'près de Palestro', 'def', 'l', "Une section de rappelés tombe dans une embuscade dans les gorges de Palestro. La France découvre que les « événements » sont une guerre.", .1),
    B(1957, 0, 'Alger', 'à Alger', 'guerilla', 'w', "Les paras quadrillent la Casbah. On parlera longtemps, et à voix basse, des méthodes employées.", .2),
    B(1958, 0, 'la frontière tunisienne', 'sur la ligne Morice', 'def', 'w', "Des barbelés électrifiés le long de la frontière. Les katibas tentent de passer la nuit.", .3),
    B(1959, 6, 'le plan Challe', 'dans le djebel', 'guerilla', 'w', "Opération Jumelles en Kabylie : hélicoptères, commandos de chasse et ratissages dans le djebel.", .4)],
  death: ['dans une embuscade dans les Aurès.', 'dans le djebel, à vingt ans.', 'en Kabylie, sur une mine.'], rel: 'en Algérie, pendant son service.' });
WR('golfe', 'FR', { n: 'la guerre du Golfe', from: [1990, 7], to: [1991, 1], foe: 'l\'armée irakienne', res: 'w', sty: 'now', pro: 1, legion: 1, sold: 'soldat de l\'opération Daguet', ld: .004, br: .02, bg: .0001,
  bat: [B(1991, 1, 'Daguet', 'dans le désert irakien', 'att', 'w', "Opération Daguet : la division française fonce vers As-Salman. La garde irakienne se rend en masse. Cent heures de guerre terrestre.", .9)],
  death: ['dans le désert irakien, sur une sous-munition.'], rel: 'pendant la guerre du Golfe.' });
WR('bosnie', 'FR', { n: 'la mission en Bosnie', from: [1992, 3], to: [1995, 11], foe: 'les milices', res: 'd', sty: 'now', pro: 1, legion: 1, sold: 'casque bleu', ld: .005, br: .03, bg: .0002,
  bat: [B(1995, 4, 'le pont de Vrbanja', 'sur le pont de Vrbanja', 'att', 'w', "Des miliciens déguisés en casques bleus ont pris le poste. Les marsouins le reprennent à la baïonnette : la dernière charge de l'armée française.", .2)],
  death: ['à Sarajevo, d\'une balle de sniper.'], rel: 'à Sarajevo, sous le casque bleu.' });
WR('afgha', 'FR', { n: 'la guerre d\'Afghanistan', from: [2001, 11], to: [2014, 11], foe: 'les talibans', res: 'd', sty: 'now', pro: 1, legion: 1, sold: 'soldat en Afghanistan', ld: .006, br: .035, bg: .0002,
  bat: [B(2008, 7, 'Uzbin', 'dans la vallée d\'Uzbin', 'def', 'l', "Une patrouille tombe dans une embuscade dans la vallée d'Uzbin. Dix soldats français ne rentreront pas.", .2),
    B(2011, 6, 'la Kapisa', 'en Kapisa', 'guerilla', 'd', "Patrouilles, engins explosifs sur les routes, tirs depuis les vergers. Une guerre sans front.", .5)],
  death: ['en Kapisa, sur un engin explosif.', 'dans la vallée d\'Uzbin.'], rel: 'en Afghanistan.' });
WR('sahel', 'FR', { n: 'la guerre au Sahel', from: [2013, 0], to: [2022, 7], foe: 'les groupes djihadistes', res: 'd', sty: 'now', pro: 1, legion: 1, sold: 'soldat de Barkhane', ld: .005, br: .03, bg: .0002,
  bat: [B(2013, 0, 'Serval', 'à Konna', 'att', 'w', "Opération Serval : les colonnes qui fonçaient sur Bamako sont stoppées net. Tombouctou est reprise en trois semaines.", .6),
    B(2013, 1, 'l\'Adrar des Ifoghas', 'dans l\'Adrar des Ifoghas', 'att', 'w', "Dans les rochers de l'Adrar, par cinquante degrés, les légionnaires fouillent les grottes une à une.", .5),
    B(2019, 10, 'le Liptako', 'dans le Liptako', 'guerilla', 'd', "Opération Barkhane : un désert grand comme l'Europe, une poignée de soldats, et des ennemis qui disparaissent dans le sable.", .4)],
  death: ['au Mali, dans une embuscade.', 'dans le désert malien, sur un engin explosif.'], rel: 'au Sahel.' });
WR('drones', 'ALL', { n: 'la guerre des Drones', from: [2061, 3], to: [2064, 8], foe: 'la Coalition des Mers froides', res: 'w', sty: 'fut', mob: { s: 'all', a: [18, 40], p: .45 }, vol: 1, pro: 1, sold: 'opérateur de combat', ld: .015, br: .03, bg: .0003,
  bat: [B(2061, 5, 'la Manche', 'au-dessus de la Manche', 'air', 'd', "Des essaims de dix mille drones s'affrontent au-dessus de la Manche. Le ciel bourdonne comme une ruche géante et il pleut de la ferraille sur les plages."),
    B(2062, 9, 'les fermes solaires', 'dans les fermes solaires du Sahara', 'def', 'w', "On défend les fermes solaires qui alimentent l'Europe. Les robots de combat ennemis surchauffent au soleil de midi."),
    B(2064, 2, 'le grand piratage', 'dans le cyberespace', 'cyber', 'w', "Pendant douze heures, plus aucun écran ne fonctionne sur le continent. On se bat à coups de lignes de code, de café et de câbles débranchés.")],
  death: ['abattu par un essaim de drones.', 'pulvérisé par une mine intelligente.'], rel: 'pendant la guerre des Drones.', home: { ration: [2062, 2064], bomb: [2061, 2064] } });
WR('orbitale', 'ALL', { n: 'la guerre orbitale', from: [2147, 0], to: [2150, 6], foe: 'la colonie martienne rebelle', res: 'd', sty: 'fut', mob: { s: 'all', a: [18, 40], p: .4 }, vol: 1, pro: 1, sold: 'fantassin orbital', ld: .02, br: .025, bg: .0004,
  bat: [B(2147, 4, 'l\'orbite basse', 'en orbite basse', 'naval', 'd', "Des croiseurs spatiaux s'affrontent au-dessus de l'Atlantique. Les débris tomberont pendant des années sur les champs de Beauce."),
    B(2148, 8, 'Phobos', 'sur Phobos', 'debarq', 'w', "Débarquement sur la lune Phobos, en apesanteur, avec des bottes magnétiques qui lâchent une fois sur deux."),
    B(2150, 1, 'Olympus Mons', 'au pied d\'Olympus Mons', 'att', 'l', "On attaque le plus haut volcan du système solaire. Les Martiens connaissent le terrain, pas nous, et ils ont des combinaisons plus confortables.")],
  death: ['dans le vide spatial, la combinaison percée.', 'sur Mars, dans une tempête de poussière.'], rel: 'pendant la guerre orbitale.' });

/* ================= États-Unis ================= */
WR('us_indep', 'US', { n: 'la guerre d\'indépendance', from: [1775, 3], to: [1783, 8], foe: 'l\'armée britannique', res: 'w', sty: 'mod', mob: { s: 'M', a: [16, 50], p: .3, m: [6, 12] }, vol: 1, sold: 'soldat de l\'armée continentale', ld: .035, br: .02, bg: .003,
  bat: [B(1775, 3, 'Lexington', 'à Lexington', 'def', 'w', "« Le coup de feu entendu dans le monde entier » : les miliciens tirent sur les tuniques rouges depuis les fermes, les murets et les haies.", .5),
    B(1775, 5, 'Bunker Hill', 'à Bunker Hill', 'def', 'l', "« Ne tirez pas avant de voir le blanc de leurs yeux ! » Les Anglais prennent la colline, mais à quel prix."),
    B(1776, 11, 'Trenton', 'à Trenton', 'att', 'w', "Washington traverse le Delaware gelé la nuit de Noël et surprend les mercenaires hessois encore en train de cuver leur fête."),
    B(1777, 9, 'Saratoga', 'à Saratoga', 'att', 'w', "L'armée du général Burgoyne capitule. La France décide d'entrer en guerre aux côtés des Insurgents.", .7),
    B(1777, 11, 'Valley Forge', 'au camp de Valley Forge', 'siege', 'd', "L'hiver au camp de Valley Forge : pas de chaussures, pas de viande, et la variole. Un baron prussien vous apprend à marcher au pas.", .8),
    B(1781, 9, 'Yorktown', 'à Yorktown', 'siege', 'w', "Avec les Français de Rochambeau, on assiège Yorktown. Lord Cornwallis se rend.", .7)],
  death: ['à Bunker Hill, d\'une balle de mousquet anglais.', 'à Valley Forge, de froid et de variole.'], rel: 'pour l\'indépendance.' });
WR('secession', 'US', { n: 'la guerre de Sécession', from: [1861, 3], to: [1865, 3], res: 'w', sty: 'ind', mob: { s: 'M', a: [20, 45], from: [1863, 6] }, vol: 1, pro: 1, sold: 'soldat', ld: .035, br: .03, bg: .003,
  civ: { a: 'l\'Union', b: 'la Confédération', fa: 'les confédérés', fb: 'les Yankees de l\'Union', side: p => ['Miami', 'Austin'].includes(p.city) ? 'b' : 'a', mobB: { s: 'M', a: [18, 35], from: [1862, 3] } },
  bat: [B(1861, 6, 'Bull Run', 'à Bull Run', 'att', 'l', "Des pique-niqueurs de Washington sont venus voir la bataille en calèche. Ils repartent en courant, avec l'armée.", .6),
    B(1862, 3, 'Shiloh', 'à Shiloh', 'def', 'w', "Deux jours de massacre autour d'une petite église en rondins. Plus de morts qu'au cours de toutes les guerres américaines précédentes.", .5),
    B(1862, 8, 'Antietam', 'à Antietam', 'def', 'd', "La journée la plus sanglante de l'histoire américaine : 23 000 tués et blessés autour d'un champ de maïs et d'un chemin creux.", .6),
    B(1862, 11, 'Fredericksburg', 'à Fredericksburg', 'att', 'l', "Vague après vague, les nordistes montent vers le mur de pierre où les sudistes les attendent.", .6),
    B(1863, 6, 'Gettysburg', 'à Gettysburg', 'def', 'w', "Trois jours en Pennsylvanie. La charge de Pickett traverse un kilomètre de champ découvert sous les canons. Elle n'arrive pas.", .7),
    B(1863, 6, 'Vicksburg', 'à Vicksburg', 'siege', 'w', "Après des semaines de siège, la ville tombe : le Mississippi est coupé en deux. Les assiégés mangeaient des mules, puis des rats.", .4),
    B(1864, 4, 'la Wilderness', 'dans la Wilderness', 'att', 'd', "On se bat dans une forêt si épaisse qu'on ne voit pas l'ennemi. Les sous-bois prennent feu, avec les blessés dedans.", .6),
    B(1864, 8, 'Atlanta', 'à Atlanta', 'att', 'w', "Sherman prend Atlanta, puis marche vers la mer en brûlant tout sur son passage.", .5),
    B(1865, 3, 'Appomattox', 'à Appomattox', 'att', 'w', "Le général Lee se rend au général Grant dans une maison de campagne. Les sudistes rentrent chez eux avec leurs chevaux.", .6)],
  death: ['à Gettysburg, dans le champ de blé.', 'à Antietam, près du chemin creux.', 'dans un hôpital de campagne, de dysenterie.'], rel: 'pendant la guerre de Sécession.' });
WR('ww1_us', 'US', { n: 'la Grande Guerre', from: [1917, 3], to: [1918, 10], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: { s: 'M', a: [21, 30], from: [1917, 5] }, vol: 1, pro: 1, sold: 'doughboy du corps expéditionnaire', ld: .02, br: .03, bg: .001, grp: 'ww1',
  bat: [B(1918, 5, 'le bois Belleau', 'au bois Belleau', 'att', 'w', "Les Marines attaquent à travers un champ de blé, sous les mitrailleuses. « Reculer ? Bon sang, on vient d'arriver ! »", .4),
    B(1918, 8, 'Saint-Mihiel', 'à Saint-Mihiel', 'att', 'w', "Première grande offensive américaine. Un certain colonel Patton conduit les chars.", .6),
    B(1918, 8, 'la Meuse-Argonne', 'en Argonne', 'att', 'w', "La plus grande bataille de l'histoire de l'armée américaine : quarante-sept jours dans la boue et les forêts de l'Argonne.", .8)],
  death: ['en Argonne, sous les mitrailleuses allemandes.', 'en France, de la grippe espagnole.'], rel: 'en France, avec le corps expéditionnaire.' });
WR('ww2_us', 'US', { n: 'la Seconde Guerre mondiale', from: [1941, 11], to: [1945, 7], foe: 'l\'Axe', res: 'w', sty: 'ind', mob: { s: 'M', a: [18, 38] }, vol: 1, volF: 1, pro: 1, sold: 'GI', ld: .015, br: .03, bg: .0004, grp: 'ww2',
  bat: [B(1942, 5, 'Midway', 'au large de Midway', 'naval', 'w', "Les bombardiers en piqué de l'US Navy coulent quatre porte-avions japonais en une matinée.", .5),
    B(1942, 7, 'Guadalcanal', 'à Guadalcanal', 'debarq', 'w', "Six mois de jungle, de malaria et de combats de nuit pour un aérodrome dans les îles Salomon.", .3),
    B(1943, 6, 'la Sicile', 'en Sicile', 'debarq', 'w', "Débarquement en Sicile. Patton et Montgomery font la course jusqu'à Messine.", .4),
    B(1944, 5, 'Omaha Beach', 'à Omaha Beach', 'debarq', 'w', "Les barges s'ouvrent sous les mitrailleuses. La mer est rouge, la plage est un enfer. Au soir, on tient quelques centaines de mètres de sable.", .5),
    B(1944, 11, 'Bastogne', 'à Bastogne', 'siege', 'w', "Encerclés dans la neige des Ardennes, les paras répondent à la demande de reddition allemande par un seul mot : « Nuts ! »", .4),
    B(1945, 1, 'Iwo Jima', 'à Iwo Jima', 'debarq', 'w', "Une île de cendres noires truffée de tunnels. Des Marines plantent un drapeau sur le mont Suribachi : la photo fait le tour du monde.", .3),
    B(1945, 3, 'Okinawa', 'à Okinawa', 'debarq', 'w', "Trois mois d'enfer. Les kamikazes plongent sur la flotte, les soldats japonais ne se rendent pas.", .4)],
  death: ['à Omaha Beach, dans les premières vagues.', 'dans les Ardennes, dans la neige.', 'dans le Pacifique, sur une plage de corail.'], rel: 'pendant la Seconde Guerre mondiale.', home: { ration: [1942, 1946] } });
WR('coree_us', 'US', { n: 'la guerre de Corée', from: [1950, 5], to: [1953, 6], foe: 'la Corée du Nord et la Chine', res: 'd', sty: 'now', mob: { s: 'M', a: [19, 26] }, vol: 1, pro: 1, sold: 'GI', ld: .02, br: .03, bg: .0005,
  bat: [B(1950, 8, 'Inchon', 'à Inchon', 'debarq', 'w', "MacArthur débarque derrière les lignes nord-coréennes, entre deux marées de dix mètres.", .4),
    B(1950, 10, 'le réservoir de Chosin', 'au réservoir de Chosin', 'def', 'l', "Par moins trente degrés, encerclés par les Chinois, les Marines se replient vers la mer en emportant leurs blessés.", .5),
    B(1953, 6, 'Pork Chop Hill', 'sur Pork Chop Hill', 'def', 'd', "On se bat pour une colline sans valeur pendant que les diplomates négocient l'armistice.", .4)],
  death: ['au réservoir de Chosin, dans le froid.', 'en Corée, sur une colline sans nom.'], rel: 'en Corée.' });
WR('vietnam', 'US', { n: 'la guerre du Viêt Nam', from: [1964, 7], to: [1973, 0], foe: 'le Viêt-cong et l\'armée nord-vietnamienne', res: 'l', sty: 'now', mob: { s: 'M', a: [19, 26] }, vol: 1, pro: 1, sold: 'GI', ld: .012, br: .05, bg: .0004,
  bat: [B(1965, 10, 'la Ia Drang', 'dans la vallée de la Ia Drang', 'def', 'd', "Première grande bataille : les hélicoptères déposent la cavalerie en pleine jungle, au milieu de l'armée nord-vietnamienne.", .3),
    B(1968, 0, 'Khe Sanh', 'à Khe Sanh', 'siege', 'd', "La base de Khe Sanh est assiégée pendant 77 jours. Tout le monde pense à Diên Biên Phu, en espérant se tromper.", .3),
    B(1968, 0, 'l\'offensive du Têt', 'à Hué', 'def', 'w', "Pendant la trêve du Nouvel An, le Viêt-cong attaque partout. Militairement, c'est un échec pour lui. À la télévision américaine, c'est l'inverse.", .5),
    B(1969, 4, 'Hamburger Hill', 'sur Hamburger Hill', 'att', 'd', "Dix jours d'assaut pour prendre une colline. Une semaine plus tard, on l'abandonne.", .3)],
  death: ['dans une rizière du delta.', 'dans la jungle, sur un piège.', 'à Khe Sanh, sous les obus.'], rel: 'au Viêt Nam.' });
WR('golfe_us', 'US', { n: 'la guerre du Golfe', from: [1990, 7], to: [1991, 1], foe: 'l\'armée irakienne', res: 'w', sty: 'now', pro: 1, sold: 'soldat de Tempête du désert', ld: .004, br: .02, bg: .0001,
  bat: [B(1991, 0, 'Tempête du désert', 'au-dessus de Bagdad', 'air', 'w', "Les bombes guidées tombent sur Bagdad, en direct sur CNN.", .5),
    B(1991, 1, 'la guerre des cent heures', 'au Koweït', 'att', 'w', "En cent heures, l'armée irakienne est balayée. La route de Bassorah est jonchée de carcasses de voitures volées.", .9)],
  death: ['au Koweït, d\'un tir ami.'], rel: 'pendant la guerre du Golfe.' });
WR('afgha_us', 'US', { n: 'la guerre d\'Afghanistan', from: [2001, 9], to: [2021, 7], foe: 'les talibans', res: 'l', sty: 'now', pro: 1, sold: 'soldat en Afghanistan', ld: .006, br: .035, bg: .0002,
  bat: [B(2001, 11, 'Tora Bora', 'à Tora Bora', 'att', 'd', "On bombarde les grottes de Tora Bora pendant des jours. Ben Laden s'échappe vers le Pakistan.", .3),
    B(2010, 3, 'la vallée de Korengal', 'dans la vallée de Korengal', 'guerilla', 'd', "La « vallée de la mort ». On se fait tirer dessus tous les jours, depuis les mêmes crêtes.", .3)],
  death: ['dans la province du Helmand, sur un engin explosif.'], rel: 'en Afghanistan.' });
WR('irak', 'US', { n: 'la guerre d\'Irak', from: [2003, 2], to: [2011, 11], foe: 'les insurgés', res: 'd', sty: 'now', pro: 1, sold: 'soldat en Irak', ld: .007, br: .04, bg: .0002,
  bat: [B(2003, 3, 'Bagdad', 'à Bagdad', 'att', 'w', "En trois semaines, Bagdad tombe. La statue de Saddam Hussein aussi, devant les caméras.", .6),
    B(2004, 10, 'Falloujah', 'à Falloujah', 'att', 'w', "La plus dure bataille urbaine depuis Hué. Maison par maison, étage par étage.", .4)],
  death: ['à Falloujah, dans une maison piégée.', 'sur une route de l\'Anbar, sur un engin explosif.'], rel: 'en Irak.' });

/* ================= Royaume-Uni ================= */
WR('hastings', 'GB', { n: 'la conquête normande', from: [1066, 8], to: [1066, 11], foe: 'les Normands de Guillaume', res: 'l', sty: 'med', mob: { s: 'M', a: [16, 50], p: .5 }, sold: 'membre du fyrd', ld: .06,
  bat: [B(1066, 8, 'Stamford Bridge', 'à Stamford Bridge', 'att', 'w', "Le roi Harold écrase les Vikings de Harald Hardrada. Trois jours plus tard, il apprend que les Normands ont débarqué au sud."),
    B(1066, 9, 'Hastings', 'à Hastings', 'def', 'l', "Le mur de boucliers saxon tient toute la journée. Puis les Normands font semblant de fuir, et le roi Harold prend une flèche dans l'œil.", .9)],
  death: ['à Hastings, dans le mur de boucliers.'], rel: 'à Hastings.' });
WR('centans_gb', 'GB', { n: 'la guerre de Cent Ans', from: [1337, 4], to: [1453, 9], foe: 'les Français', res: 'l', sty: 'med', mob: { s: 'M', a: [16, 45], p: .04, m: [3, 9] }, vol: 1, sold: 'archer', ld: .04, br: .012,
  bat: [B(1346, 7, 'Crécy', 'à Crécy', 'def', 'w', "Les archers gallois tirent cinq mille flèches à la minute. La chevalerie française s'écrase contre leurs pieux.", .8),
    B(1356, 8, 'Poitiers', 'à Poitiers', 'def', 'w', "Le Prince Noir capture le roi de France en personne. La rançon vaudra deux fois le budget du royaume.", .8),
    B(1415, 9, 'Azincourt', 'à Azincourt', 'def', 'w', "Une armée épuisée et malade contre la fleur de la chevalerie française. La boue et les arcs font le reste.", .9),
    B(1429, 4, 'Orléans', 'devant Orléans', 'siege', 'l', "Une jeune paysanne en armure fait lever le siège en neuf jours. Les soldats parlent de sorcellerie.", .7),
    B(1453, 6, 'Castillon', 'à Castillon', 'att', 'l', "Le vieux Talbot charge les retranchements français. L'artillerie le fauche. L'Angleterre perd la Guyenne.", .8)],
  death: ['en France, d\'un carreau d\'arbalète.', 'à Castillon, sous le canon français.'], rel: 'en France, avec l\'armée du roi.' });
WR('civilgb', 'GB', { n: 'la guerre civile anglaise', from: [1642, 7], to: [1651, 8], res: 'w', sty: 'mod', mob: { s: 'M', a: [16, 50], p: .1, m: [6, 18] }, vol: 1, sold: 'soldat', ld: .04, br: .02,
  civ: { a: 'les parlementaires', b: 'les royalistes', fa: 'l\'armée du roi', fb: 'les Têtes rondes du Parlement', side: p => p.wealth >= 2 ? 'b' : 'a' },
  bat: [B(1642, 9, 'Edgehill', 'à Edgehill', 'att', 'd', "Première bataille de la guerre civile : personne ne sait vraiment comment on fait, et ça se voit.", .5),
    B(1644, 6, 'Marston Moor', 'à Marston Moor', 'att', 'w', "Les Côtes de fer de Cromwell chargent sous l'orage et dispersent la cavalerie du prince Rupert.", .6),
    B(1645, 5, 'Naseby', 'à Naseby', 'att', 'w', "La New Model Army écrase l'armée du roi Charles Ier. Le roi perdra bientôt la tête, au sens propre.", .7)],
  death: ['à Marston Moor, sous la charge des Côtes de fer.', 'à Naseby, dans la déroute.'], rel: 'pendant la guerre civile.' });
WR('napo_gb', 'GB', { n: 'les guerres contre Napoléon', from: [1803, 4], to: [1815, 5], foe: 'la France de Napoléon', res: 'w', sty: 'mod', mob: { s: 'M', a: [18, 45], p: .04, m: [24, 60] }, vol: 1, pro: 1, sold: 'tunique rouge', ld: .04, br: .015, bg: .002, grp: 'napo',
  bat: [B(1805, 9, 'Trafalgar', 'à Trafalgar', 'naval', 'w', "« L'Angleterre attend de chacun qu'il fasse son devoir. » Nelson gagne, et meurt sur le pont du Victory.", .7),
    B(1811, 4, 'Albuera', 'à Albuera', 'def', 'w', "En Espagne, sous la pluie, l'infanterie anglaise tient face aux lanciers polonais. « Mourez dur, les gars, mourez dur ! »", .5),
    B(1815, 5, 'Waterloo', 'à Waterloo', 'def', 'w', "Les carrés anglais tiennent sous les charges de Ney toute l'après-midi. Wellington regarde sa montre : « Il faut que la nuit ou les Prussiens arrivent. »", .8)],
  death: ['à Waterloo, dans un carré, sous la charge des cuirassiers.', 'à Trafalgar, sur le pont d\'un vaisseau.'], rel: 'contre Napoléon.' });
WR('crimee_gb', 'GB', { n: 'la guerre de Crimée', from: [1854, 2], to: [1856, 2], foe: 'l\'Empire russe', res: 'w', sty: 'mod', pro: 1, vol: 1, sold: 'soldat de l\'armée de Crimée', ld: .035, br: .03, bg: .006,
  bat: [B(1854, 9, 'Balaklava', 'à Balaklava', 'att', 'l', "La charge de la brigade légère : six cents cavaliers lancés sur les canons russes à cause d'un ordre mal compris. Un général français murmure : « C'est magnifique, mais ce n'est pas la guerre. »", .5),
    B(1854, 10, 'Inkerman', 'à Inkerman', 'def', 'w', "La bataille du soldat : dans le brouillard, chacun se bat seul, sans ordres, à la baïonnette.", .7)],
  death: ['à Balaklava, dans la vallée de la mort.', 'devant Sébastopol, du choléra.'], rel: 'en Crimée.' });
WR('boers', 'GB', { n: 'la guerre des Boers', from: [1899, 9], to: [1902, 4], foe: 'les Boers', res: 'w', sty: 'ind', pro: 1, vol: 1, sold: 'soldat en Afrique du Sud', ld: .025, br: .03, bg: .003,
  bat: [B(1899, 11, 'Colenso', 'à Colenso', 'att', 'l', "La « semaine noire » : trois défaites en six jours face à des fermiers barbus qui tirent mieux que toi.", .5),
    B(1900, 0, 'Spion Kop', 'à Spion Kop', 'att', 'l', "On prend une colline dans le brouillard. Au lever du jour, on découvre qu'elle est dominée de partout.", .5),
    B(1900, 1, 'Paardeberg', 'à Paardeberg', 'siege', 'w', "Le général Cronje se rend avec quatre mille Boers après dix jours de siège.", .6)],
  death: ['en Afrique du Sud, de la fièvre typhoïde.', 'à Spion Kop, dans les tranchées de la colline.'], rel: 'en Afrique du Sud.' });
WR('ww1_gb', 'GB', { n: 'la Grande Guerre', from: [1914, 7], to: [1918, 10], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: { s: 'M', a: [18, 41], from: [1916, 2] }, vol: 1, pro: 1, sold: 'tommy', ld: .018, br: .04, bg: .0011, grp: 'ww1',
  bat: [B(1914, 7, 'Mons', 'à Mons', 'def', 'd', "Les tommies tirent si vite au fusil que les Allemands croient faire face à des mitrailleuses.", .5),
    B(1914, 9, 'Ypres', 'à Ypres', 'def', 'w', "La première bataille d'Ypres. L'armée de métier britannique y meurt presque entière.", .7),
    B(1915, 3, 'Gallipoli', 'à Gallipoli', 'debarq', 'l', "Débarquement aux Dardanelles. Pendant huit mois, on s'accroche à des falaises sous le feu turc, avec la dysenterie pour compagne.", .3),
    B(1916, 6, 'la Somme', 'sur la Somme', 'att', 'd', "1er juillet 1916, 7 h 30 : les sifflets retentissent. On avance au pas, comme on l'a ordonné. Plus de 19 000 morts dans la journée.", .8),
    B(1917, 6, 'Passchendaele', 'à Passchendaele', 'att', 'd', "De la boue partout, dans laquelle les hommes et les chevaux se noient. On gagne huit kilomètres en trois mois.", .7),
    B(1918, 7, 'Amiens', 'à Amiens', 'att', 'w', "Chars, avions et infanterie percent le front ensemble. Ludendorff l'appellera le « jour de deuil de l'armée allemande ».", .7)],
  death: ['sur la Somme, le premier jour.', 'à Passchendaele, noyé dans la boue.', 'à Gallipoli, au pied des falaises.'], rel: 'en France, sur le front de l\'Ouest.', home: { ration: [1918, 1919] } });
WR('ww2_gb', 'GB', { n: 'la Seconde Guerre mondiale', from: [1939, 8], to: [1945, 7], foe: 'l\'Allemagne nazie', res: 'w', sty: 'ind', mob: { s: 'M', a: [18, 41] }, vol: 1, volF: 1, pro: 1, sold: 'tommy', ld: .014, br: .025, bg: .0004, grp: 'ww2',
  bat: [B(1940, 4, 'Dunkerque', 'à Dunkerque', 'def', 'l', "Sur la plage de Dunkerque, une flottille de bateaux de pêche, de yachts et de ferries vient chercher l'armée sous les bombes.", .6),
    B(1940, 7, 'la bataille d\'Angleterre', 'dans le ciel d\'Angleterre', 'air', 'w', "« Jamais tant de gens n'ont dû autant à si peu. » Les Spitfire décollent quatre fois par jour.", .5),
    B(1942, 9, 'El Alamein', 'à El Alamein', 'att', 'w', "Mille canons ouvrent le feu en même temps dans la nuit du désert. Rommel recule enfin.", .5),
    B(1944, 5, 'Gold Beach', 'à Gold Beach', 'debarq', 'w', "Débarquement en Normandie. Des chars-fléaux battent la plage pour faire sauter les mines.", .5),
    B(1944, 8, 'Arnhem', 'à Arnhem', 'att', 'l', "Un pont trop loin : les paras tiennent le pont d'Arnhem neuf jours, en attendant des renforts qui n'arrivent pas.", .3)],
  death: ['à Dunkerque, sur la plage.', 'à El Alamein, dans le désert.', 'à Arnhem, sur le pont.'], rel: 'pendant la Seconde Guerre mondiale.', home: { ration: [1940, 1954], bomb: [1940, 1944] } });
WR('malouines', 'GB', { n: 'la guerre des Malouines', from: [1982, 3], to: [1982, 5], foe: 'l\'Argentine', res: 'w', sty: 'now', pro: 1, sold: 'soldat aux Malouines', ld: .01, br: .02, bg: .0002,
  bat: [B(1982, 4, 'Goose Green', 'à Goose Green', 'att', 'w', "Les paras traversent des kilomètres de tourbe sous le feu. Les moutons des Malouines n'ont jamais vu ça.", .5),
    B(1982, 5, 'Port Stanley', 'à Port Stanley', 'att', 'w', "Mont Longdon, Tumbledown : combats de nuit à la baïonnette dans les rochers. Port Stanley se rend.", .8)],
  death: ['aux Malouines, dans la tourbe.'], rel: 'aux Malouines.' });

/* ================= Allemagne ================= */
WR('trente_de', 'DE', { n: 'la guerre de Trente Ans', from: [1618, 4], to: [1648, 9], foe: 'les armées protestantes et leurs alliés', res: 'd', sty: 'mod', mob: { s: 'M', a: [16, 45], p: .05, m: [6, 18] }, vol: 1, pro: 1, sold: 'soldat de l\'Empereur', ld: .045, br: .02, bg: .003,
  bat: [B(1620, 10, 'la Montagne Blanche', 'à la Montagne Blanche', 'att', 'w', "En une heure, l'armée impériale écrase les rebelles de Bohême.", .6),
    B(1631, 4, 'Magdebourg', 'à Magdebourg', 'siege', 'w', "Le sac de Magdebourg : la ville brûle, vingt mille habitants meurent. On en parlera pendant des siècles, et pas en bien.", .5),
    B(1631, 8, 'Breitenfeld', 'à Breitenfeld', 'att', 'l', "Le roi de Suède Gustave-Adolphe et ses canons légers écrasent l'armée impériale de Tilly.", .7),
    B(1632, 10, 'Lützen', 'à Lützen', 'att', 'd', "Dans le brouillard, le roi de Suède se perd et tombe au milieu des cuirassiers impériaux.", .6),
    B(1634, 8, 'Nördlingen', 'à Nördlingen', 'att', 'w', "Les tercios espagnols et l'armée impériale écrasent l'armée suédoise.", .6)],
  death: ['en Bohême, d\'une balle de mousquet.', 'de la peste des camps.'], rel: 'pendant la guerre de Trente Ans.', home: { pil: [1625, 1648] } });
WR('septans_de', 'DE', { n: 'la guerre de Sept Ans', from: [1756, 7], to: [1763, 1], foe: 'l\'Autriche, la France et la Russie', res: 'w', sty: 'mod', mob: { s: 'M', a: [18, 35], p: .2, m: [12, 48] }, vol: 1, pro: 1, sold: 'grenadier prussien', ld: .05, br: .015, bg: .002,
  bat: [B(1757, 10, 'Rossbach', 'à Rossbach', 'att', 'w', "Frédéric le Grand écrase Français et Impériaux en une heure et demie. Les cavaliers de Seydlitz chargent en fumant la pipe.", .6),
    B(1757, 11, 'Leuthen', 'à Leuthen', 'att', 'w', "L'ordre oblique : Frédéric frappe le flanc autrichien caché par les collines. Le soir, toute l'armée chante un cantique dans la neige.", .8),
    B(1759, 7, 'Kunersdorf', 'à Kunersdorf', 'att', 'l', "Désastre contre les Russes et les Autrichiens. Le roi, désespéré, pense à abdiquer.", .8)],
  death: ['à Kunersdorf, sous la mitraille russe.', 'en Silésie, à la baïonnette.'], rel: 'pour le roi de Prusse.' });
WR('napo_de', 'DE', { n: 'les guerres de libération', from: [1813, 2], to: [1815, 5], foe: 'la France de Napoléon', res: 'w', sty: 'mod', mob: { s: 'M', a: [17, 40] }, vol: 1, pro: 1, sold: 'soldat de la Landwehr', ld: .045, br: .02, bg: .002, grp: 'napo',
  bat: [B(1813, 4, 'Lützen', 'à Lützen', 'att', 'l', "Les jeunes conscrits de Napoléon tiennent bon. On recule, mais en ordre.", .7),
    B(1813, 9, 'Leipzig', 'à Leipzig', 'att', 'w', "La bataille des Nations : un demi-million d'hommes, trois jours de combat. L'Empereur recule enfin.", .9),
    B(1815, 5, 'Waterloo', 'à Waterloo', 'att', 'w', "Le vieux maréchal Blücher, 72 ans, arrive dans l'après-midi sur le flanc français. « En avant ! »", .7)],
  death: ['à Leipzig, dans la bataille des Nations.'], rel: 'contre Napoléon.' });
WR('w1866', 'DE', { n: 'la guerre austro-prussienne', from: [1866, 5], to: [1866, 7], foe: 'l\'Autriche', res: 'w', sty: 'ind', mob: { s: 'M', a: [20, 32] }, pro: 1, sold: 'soldat prussien', ld: .025,
  bat: [B(1866, 6, 'Sadowa', 'à Sadowa', 'att', 'w', "Les fusils à aiguille prussiens tirent couchés, cinq fois plus vite que les Autrichiens. En une journée, la question allemande est réglée.", .9)],
  death: ['à Sadowa, dans les bois de Bohême.'], rel: 'à Sadowa.' });
WR('w1870_de', 'DE', { n: 'la guerre franco-allemande', from: [1870, 6], to: [1871, 0], foe: 'la France', res: 'w', sty: 'ind', mob: { s: 'M', a: [20, 32] }, pro: 1, sold: 'soldat prussien', ld: .035, br: .03, bg: .0015,
  bat: [B(1870, 7, 'Gravelotte', 'à Gravelotte', 'att', 'd', "La Garde prussienne monte à l'assaut de Saint-Privat et se fait faucher par les chassepots. Victoire, quand même.", .8),
    B(1870, 8, 'Sedan', 'à Sedan', 'att', 'w', "L'armée française est prise au piège dans une cuvette. Napoléon III se rend. Bismarck se frotte les mains.", .9),
    B(1870, 11, 'le siège de Paris', 'devant Paris', 'siege', 'w', "On assiège Paris tout l'hiver. Dans la galerie des Glaces de Versailles, le roi de Prusse devient empereur allemand.", .7)],
  death: ['à Saint-Privat, sous les chassepots.'], rel: 'en France.' });
WR('ww1_de', 'DE', { n: 'la Grande Guerre', from: [1914, 7], to: [1918, 10], foe: 'la France et ses alliés', res: 'l', sty: 'ind', mob: { s: 'M', a: [20, 45] }, vol: 1, pro: 1, sold: 'Feldgrau', ld: .018, br: .04, bg: .0012, grp: 'ww1',
  bat: [B(1914, 7, 'Tannenberg', 'à Tannenberg', 'att', 'w', "À l'est, Hindenburg et Ludendorff encerclent une armée russe entière dans les forêts et les marais de Prusse.", .3),
    B(1914, 8, 'la Marne', 'sur la Marne', 'att', 'l', "Paris était presque en vue. Puis l'ordre de repli arrive. La guerre éclair a échoué.", .7),
    B(1914, 9, 'Langemarck', 'à Langemarck', 'att', 'l', "Des régiments de jeunes volontaires montent à l'assaut en chantant. Ils sont fauchés.", .4),
    B(1916, 1, 'Verdun', 'à Verdun', 'att', 'l', "On voulait « saigner à blanc » l'armée française. On se saigne autant qu'elle.", .7),
    B(1916, 6, 'la Somme', 'sur la Somme', 'def', 'd', "Une semaine de bombardement, puis les Anglais avancent au pas. Les mitrailleuses sortent des abris.", .6),
    B(1918, 2, 'l\'offensive du printemps', 'en Picardie', 'att', 'd', "Les troupes d'assaut percent enfin le front. Mais dans les lignes alliées, elles découvrent des montagnes de nourriture, et s'arrêtent pour manger.", .8),
    B(1918, 7, 'Amiens', 'à Amiens', 'def', 'l', "Le « jour de deuil de l'armée allemande ». Les soldats se rendent par milliers.", .7)],
  death: ['à Verdun, sous les obus français.', 'sur la Somme, dans un abri effondré.', 'en Flandre, gazé.'], rel: 'au front, « tombé pour la patrie ».', home: { ration: [1915, 1919] } });
WR('ww2_de', 'DE', { n: 'la Seconde Guerre mondiale', from: [1939, 8], to: [1945, 4], foe: 'les Alliés', res: 'l', sty: 'ind', mob: { s: 'M', a: [18, 45] }, pro: 1, sold: 'soldat de la Wehrmacht', ld: .02, br: .035, bg: .001, grp: 'ww2', nazi: 1,
  bat: [B(1939, 8, 'la Pologne', 'en Pologne', 'att', 'w', "Le régime envahit la Pologne. En cinq semaines, c'est fini. Ce qui commence derrière le front est pire que la guerre.", .7),
    B(1940, 4, 'Sedan', 'à Sedan', 'att', 'w', "Les panzers traversent les Ardennes et la Meuse. Six semaines plus tard, on défile dans Paris.", .7),
    B(1941, 5, 'l\'opération Barbarossa', 'en Russie', 'att', 'd', "L'invasion de l'URSS : des millions d'hommes, des milliers de kilomètres. Puis l'hiver arrive, et personne n'a de manteau.", .8),
    B(1942, 7, 'Stalingrad', 'à Stalingrad', 'att', 'l', "On se bat pour chaque immeuble, chaque étage, chaque cave. En novembre, l'Armée rouge referme le piège.", .5),
    B(1943, 6, 'Koursk', 'à Koursk', 'att', 'l', "La plus grande bataille de chars de l'histoire. Ensuite, on ne fait plus que reculer.", .6),
    B(1944, 5, 'la Normandie', 'en Normandie', 'def', 'l', "Les Alliés débarquent. Le ciel est à eux, et ils le font savoir.", .4),
    B(1945, 3, 'Berlin', 'à Berlin', 'def', 'l', "Des gamins de quinze ans et des vieillards contre l'Armée rouge. Ruines, caves, fin.", .6)],
  death: ['à Stalingrad, dans les ruines.', 'en Russie, de froid.', 'en Normandie, sous les bombardiers.'], rel: 'sur le front de l\'Est.', home: { ration: [1939, 1948], bomb: [1942, 1945] } });

/* ================= Belgique, Suisse, Espagne, Portugal ================= */
WR('ww1_be', 'BE', { n: 'la Grande Guerre', from: [1914, 7], to: [1918, 10], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: { s: 'M', a: [19, 40] }, vol: 1, pro: 1, sold: 'jass de l\'Yser', ld: .015, br: .03, bg: .0008, grp: 'ww1',
  bat: [B(1914, 7, 'Liège', 'à Liège', 'def', 'l', "Les forts de Liège résistent douze jours aux canons géants allemands. Toute l'Europe applaudit la petite Belgique.", .6),
    B(1914, 9, 'l\'Yser', 'sur l\'Yser', 'def', 'w', "Le roi Albert fait ouvrir les écluses de Nieuport. La plaine est inondée, l'armée allemande s'arrête dans l'eau.", .9),
    B(1918, 8, 'la libération des Flandres', 'dans les Flandres', 'att', 'w', "L'offensive finale. L'armée belge reprend la crête de Passchendaele et avance vers Bruges.", .8)],
  death: ['sur l\'Yser, dans les tranchées inondées.', 'à Liège, dans un fort écrasé par les obus.'], rel: 'sur l\'Yser.', home: { occ: [1914, 1918], ration: [1915, 1918] } });
WR('ww2_be', 'BE', { n: 'la campagne des dix-huit jours', from: [1940, 4], to: [1940, 4], foe: 'l\'Allemagne', res: 'l', sty: 'ind', mob: { s: 'M', a: [19, 40] }, pro: 1, sold: 'soldat de la campagne des 18 jours', ld: .015, grp: 'ww2',
  bat: [B(1940, 4, 'la Lys', 'sur la Lys', 'def', 'l', "Le fort d'Ében-Émael tombe en quelques heures sous des planeurs. L'armée tient quatre jours sur la Lys, puis le roi Léopold capitule.", .8)],
  death: ['sur la Lys, en mai 1940.'], rel: 'en mai 1940.', home: { occ: [1940, 1944], ration: [1940, 1948] } });
WR('mob_ch1', 'CH', { n: 'la mobilisation de 1914', from: [1914, 7], to: [1918, 10], foe: 'personne, en principe', res: 'd', sty: 'ind', mob: { s: 'M', a: [20, 48], m: [6, 14] }, sold: 'soldat du service actif', ld: 0, br: 0, bg: .0001, neutral: 1, grp: 'ww1',
  death: ['de la grippe espagnole, en caserne.'], rel: 'de la grippe espagnole, sous les drapeaux.' });
WR('sonderbund', 'CH', { n: 'la guerre du Sonderbund', from: [1847, 10], to: [1847, 10], res: 'w', sty: 'mod', mob: { s: 'M', a: [20, 40] }, sold: 'soldat fédéral', ld: .005,
  civ: { a: 'les cantons libéraux', b: 'le Sonderbund', fa: 'les cantons du Sonderbund', fb: 'l\'armée fédérale', side: () => 'a' },
  bat: [B(1847, 10, 'Gisikon', 'à Gisikon', 'att', 'w', "La guerre la plus courte d'Europe : vingt-six jours, moins d'une centaine de morts. Le général Dufour ordonne de soigner les blessés ennemis comme les siens.", .7)],
  death: ['à Gisikon, dans la guerre la plus courte du siècle.'], rel: 'pendant la guerre du Sonderbund.' });
WR('mob_ch2', 'CH', { n: 'la mobilisation de 1939', from: [1939, 8], to: [1945, 4], foe: 'personne, en principe', res: 'd', sty: 'ind', mob: { s: 'M', a: [20, 48], m: [6, 18] }, sold: 'soldat du Réduit national', ld: 0, br: 0, bg: .0001, neutral: 1, grp: 'ww2',
  death: ['dans une avalanche, en gardant un col des Alpes.'], rel: 'pendant la mobilisation.', home: { ration: [1940, 1948] } });
WR('indep_es', 'ES', { n: 'la guerre d\'indépendance', from: [1808, 4], to: [1814, 3], foe: 'les Français de Napoléon', res: 'w', sty: 'mod', mob: { s: 'M', a: [16, 45], p: .25, m: [6, 24] }, vol: 1, sold: 'guérillero', ld: .04, br: .04, bg: .002, grp: 'napo',
  bat: [B(1808, 4, 'le Dos de Mayo', 'à Madrid', 'def', 'l', "Le 2 mai, Madrid se soulève contre les Français, au couteau et à la fourche. Le lendemain, les fusillades. Goya peindra tout ça.", .6),
    B(1808, 6, 'Bailén', 'à Bailén', 'att', 'w', "Une armée française entière capitule sous le soleil andalou. Toute l'Europe apprend que Napoléon peut perdre.", .6),
    B(1809, 1, 'Saragosse', 'à Saragosse', 'siege', 'l', "Saragosse se défend rue par rue, maison par maison, couvent par couvent. Quand elle tombe, ce n'est plus qu'un tas de ruines.", .5),
    B(1813, 5, 'Vitoria', 'à Vitoria', 'att', 'w', "Wellington et les Espagnols écrasent le roi Joseph, qui s'enfuit en laissant derrière lui ses carrosses et ses tableaux.", .6)],
  death: ['dans une embuscade dans la sierra.', 'à Saragosse, sur une barricade.', 'fusillé par les Français.'], rel: 'contre les Français.', home: { pil: [1808, 1814] } });
WR('civil_es', 'ES', { n: 'la guerre d\'Espagne', from: [1936, 6], to: [1939, 3], res: 'l', sty: 'ind', mob: { s: 'M', a: [18, 35], from: [1936, 9] }, vol: 1, volF: 1, sold: 'milicien', ld: .025, br: .035, bg: .001,
  civ: { a: 'les républicains', b: 'les nationalistes', fa: 'les troupes de Franco', fb: 'les rouges', side: p => p.city === 'Séville' ? 'b' : 'a' },
  bat: [B(1936, 10, 'Madrid', 'à Madrid', 'def', 'w', "« No pasarán ! » Madrid résiste à l'assaut, avec l'aide des Brigades internationales venues du monde entier. On se bat dans la cité universitaire, d'une faculté à l'autre.", .7),
    B(1937, 2, 'Guadalajara', 'à Guadalajara', 'def', 'w', "Les troupes italiennes envoyées par Mussolini sont mises en déroute sous la pluie et la neige.", .5),
    B(1937, 6, 'Brunete', 'à Brunete', 'att', 'd', "Offensive républicaine sous une chaleur écrasante. On gagne quelques villages, on perd des milliers d'hommes.", .5),
    B(1937, 11, 'Teruel', 'à Teruel', 'att', 'l', "On prend Teruel par moins vingt degrés, dans la ville la plus froide d'Espagne. Puis on la reperd.", .6),
    B(1938, 6, 'l\'Èbre', 'sur l\'Èbre', 'att', 'l', "La plus longue bataille de la guerre : quatre mois sur les bords de l'Èbre. L'armée républicaine y laisse ses dernières forces.", .8)],
  death: ['sur l\'Èbre, dans les collines pelées.', 'à Teruel, dans la neige.', 'fusillé contre le mur d\'un cimetière.'], rel: 'pendant la guerre d\'Espagne.', home: { ration: [1937, 1952], bomb: [1937, 1938] } });
WR('colonies_pt', 'PT', { n: 'la guerre coloniale', from: [1961, 1], to: [1974, 3], foe: 'les mouvements indépendantistes', res: 'l', sty: 'now', mob: { s: 'M', a: [20, 22] }, pro: 1, sold: 'soldat du contingent en Afrique', ld: .008, br: .05, bg: .0004,
  bat: [B(1961, 2, 'le nord de l\'Angola', 'dans le nord de l\'Angola', 'guerilla', 'd', "Les plantations du nord de l'Angola s'embrasent. Lisbonne envoie le contingent, « rapidement et en force ».", .4),
    B(1963, 0, 'la Guinée', 'en Guinée', 'guerilla', 'd', "Les maquisards du PAIGC tiennent la moitié de la Guinée. Mines, embuscades, et une chaleur de four.", .3),
    B(1970, 6, 'le Nœud gordien', 'au Mozambique', 'guerilla', 'd', "La plus grande offensive de la guerre, dans le nord du Mozambique. Les guérilleros disparaissent dans la brousse et reviennent ailleurs.", .3)],
  death: ['en Angola, dans une embuscade.', 'en Guinée, sur une mine.'], rel: 'en Afrique, pendant son service.' });

/* ================= Canada, Australie, Japon, Maroc, Sénégal, Brésil, Thaïlande ================= */
WR('ww1_ca', 'CA', { n: 'la Grande Guerre', from: [1914, 7], to: [1918, 10], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: { s: 'M', a: [20, 45], from: [1918, 0] }, vol: 1, pro: 1, sold: 'soldat du Corps expéditionnaire canadien', ld: .018, br: .035, bg: .001, grp: 'ww1',
  bat: [B(1915, 3, 'Ypres', 'à Ypres', 'def', 'w', "Le premier nuage de chlore de l'histoire. Les Canadiens tiennent la brèche, un mouchoir mouillé sur le nez.", .6),
    B(1917, 3, 'la crête de Vimy', 'sur la crête de Vimy', 'att', 'w', "Les quatre divisions canadiennes attaquent ensemble pour la première fois et prennent la crête que personne n'avait pu prendre. Une nation naît, dira-t-on.", .9),
    B(1917, 9, 'Passchendaele', 'à Passchendaele', 'att', 'w', "On envoie les Canadiens prendre ce que les autres n'ont pas pu prendre. Ils le prennent, dans la boue jusqu'à la taille.", .7),
    B(1918, 7, 'Amiens', 'à Amiens', 'att', 'w', "Les Cent-Jours du Canada commencent : Amiens, Arras, le canal du Nord, et jusqu'à Mons.", .8)],
  death: ['sur la crête de Vimy.', 'à Passchendaele, dans la boue.'], rel: 'en France, avec le Corps canadien.' });
WR('ww2_ca', 'CA', { n: 'la Seconde Guerre mondiale', from: [1939, 8], to: [1945, 4], foe: 'l\'Allemagne nazie', res: 'w', sty: 'ind', vol: 1, volF: 1, pro: 1, sold: 'soldat canadien', ld: .014, br: .025, bg: .0004, grp: 'ww2',
  bat: [B(1942, 7, 'Dieppe', 'à Dieppe', 'debarq', 'l', "Raid sur Dieppe : les chars s'enlisent dans les galets, les Canadiens sont pris au piège sur la plage. Plus de la moitié ne rentrent pas.", .3),
    B(1943, 11, 'Ortona', 'à Ortona', 'att', 'w', "Noël 1943 à Ortona, maison par maison. On perce les murs pour passer d'un immeuble à l'autre sans sortir dans la rue.", .4),
    B(1944, 5, 'Juno Beach', 'à Juno Beach', 'debarq', 'w', "Débarquement à Juno Beach. Le premier jour, les Canadiens vont plus loin à l'intérieur des terres que tous les autres.", .6),
    B(1944, 9, 'l\'Escaut', 'sur l\'Escaut', 'att', 'w', "Dans les polders inondés, on dégage l'estuaire de l'Escaut pour ouvrir le port d'Anvers.", .6)],
  death: ['à Dieppe, sur les galets.', 'en Normandie, près de Caen.'], rel: 'en Europe, avec l\'armée canadienne.', home: { ration: [1942, 1947] } });
WR('ww1_au', 'AU', { n: 'la Grande Guerre', from: [1914, 7], to: [1918, 10], foe: 'l\'Allemagne et l\'Empire ottoman', res: 'w', sty: 'ind', vol: 1, pro: 1, sold: 'digger de l\'ANZAC', ld: .02, br: .035, bg: .001, grp: 'ww1',
  bat: [B(1915, 3, 'Gallipoli', 'à Gallipoli', 'debarq', 'l', "Le 25 avril, l'ANZAC débarque sur la mauvaise plage, au pied de falaises. On y restera huit mois.", .8),
    B(1916, 6, 'Pozières', 'à Pozières', 'att', 'd', "En six semaines, les Australiens perdent autant d'hommes qu'en huit mois à Gallipoli.", .7),
    B(1918, 3, 'Villers-Bretonneux', 'à Villers-Bretonneux', 'att', 'w', "Le jour anniversaire de Gallipoli, les Australiens reprennent Villers-Bretonneux. Les écoliers du village apprendront « N'oublions jamais l'Australie ».", .7)],
  death: ['à Gallipoli, sur la plage d\'Anzac.', 'à Pozières, sous les obus.'], rel: 'loin de chez lui, avec l\'ANZAC.' });
WR('ww2_au', 'AU', { n: 'la Seconde Guerre mondiale', from: [1939, 8], to: [1945, 7], foe: 'l\'Allemagne et le Japon', res: 'w', sty: 'ind', vol: 1, volF: 1, pro: 1, mob: { s: 'M', a: [18, 35], from: [1942, 0] }, sold: 'digger', ld: .014, br: .025, bg: .0006, grp: 'ww2',
  bat: [B(1941, 3, 'Tobrouk', 'à Tobrouk', 'siege', 'w', "Les « rats de Tobrouk » tiennent le port huit mois face à Rommel.", .5),
    B(1942, 6, 'la piste de Kokoda', 'sur la piste de Kokoda', 'def', 'w', "Dans la jungle de Nouvelle-Guinée, sous la pluie et la dysenterie, on arrête les Japonais à cinquante kilomètres de Port Moresby.", .6)],
  death: ['sur la piste de Kokoda, dans la boue.'], rel: 'pendant la Seconde Guerre mondiale.' });
WR('vietnam_au', 'AU', { n: 'la guerre du Viêt Nam', from: [1965, 4], to: [1972, 11], foe: 'le Viêt-cong', res: 'd', sty: 'now', mob: { s: 'M', a: [20, 20], p: .25 }, pro: 1, sold: 'nasho', ld: .008, br: .04, bg: .0003,
  bat: [B(1966, 7, 'Long Tan', 'à Long Tan', 'def', 'w', "Une compagnie australienne, sous une pluie de mousson, résiste à un régiment entier dans une plantation d'hévéas.", .3)],
  death: ['au Viêt Nam, dans la province de Phuoc Tuy.'], rel: 'au Viêt Nam.' });
WR('rj', 'JP', { n: 'la guerre russo-japonaise', from: [1904, 1], to: [1905, 8], foe: 'l\'Empire russe', res: 'w', sty: 'ind', mob: { s: 'M', a: [20, 32] }, pro: 1, sold: 'soldat de l\'armée impériale', ld: .035, br: .03, bg: .0015,
  bat: [B(1904, 1, 'Port-Arthur', 'à Port-Arthur', 'naval', 'w', "Attaque surprise des torpilleurs japonais sur la flotte russe au mouillage de Port-Arthur.", .5),
    B(1904, 7, 'la colline 203', 'devant Port-Arthur', 'siege', 'w', "Assauts répétés sur la colline 203. Des vagues d'hommes contre les mitrailleuses russes.", .6),
    B(1905, 1, 'Moukden', 'à Moukden', 'att', 'w', "La plus grande bataille du monde à ce jour : 600 000 hommes dans la plaine gelée de Mandchourie.", .9),
    B(1905, 4, 'Tsushima', 'à Tsushima', 'naval', 'w', "L'amiral Tōgō anéantit la flotte russe, venue de la Baltique après sept mois de voyage autour du monde.", .7)],
  death: ['sur la colline 203.', 'en Mandchourie, du béribéri.'], rel: 'en Mandchourie.' });
WR('ww2_jp', 'JP', { n: 'la guerre du Pacifique', from: [1937, 6], to: [1945, 7], foe: 'la Chine puis les Alliés', res: 'l', sty: 'ind', mob: { s: 'M', a: [20, 40] }, pro: 1, sold: 'soldat de l\'armée impériale', ld: .02, br: .03, bg: .0012, grp: 'ww2',
  bat: [B(1937, 7, 'Shanghai', 'à Shanghai', 'att', 'w', "Trois mois de combats de rue à Shanghai. La guerre devait être courte, elle durera huit ans.", .5),
    B(1941, 11, 'Pearl Harbor', 'à Pearl Harbor', 'air', 'w', "L'attaque surprise sur la flotte américaine. L'amiral Yamamoto craint d'avoir « réveillé un géant endormi ».", .2),
    B(1942, 5, 'Midway', 'au large de Midway', 'naval', 'l', "Quatre porte-avions coulés en une matinée. La guerre vient de basculer.", .5),
    B(1942, 7, 'Guadalcanal', 'à Guadalcanal', 'def', 'l', "On l'appelle « l'île de la faim ». On y meurt plus de faim et de malaria que de balles.", .3),
    B(1945, 1, 'Iwo Jima', 'à Iwo Jima', 'def', 'l', "Des tunnels, des grottes, et l'ordre de ne jamais se rendre.", .3),
    B(1945, 3, 'Okinawa', 'à Okinawa', 'def', 'l', "Trois mois d'enfer. La population civile est prise entre deux feux.", .5)],
  death: ['à Guadalcanal, de faim et de malaria.', 'à Okinawa, dans une grotte.', 'en Chine, dans la boue du Yangzi.'], rel: 'dans le Pacifique.', home: { ration: [1940, 1949], bomb: [1944, 1945] } });
WR('rif', 'MA', { n: 'la guerre du Rif', from: [1921, 6], to: [1926, 4], foe: 'les armées espagnole et française', res: 'l', sty: 'ind', vol: 1, sold: 'combattant du Rif', ld: .03, br: .03, bg: .0008,
  bat: [B(1921, 6, 'Anoual', 'à Anoual', 'att', 'w', "Abdelkrim et ses Rifains écrasent l'armée espagnole. Le désastre fera tomber le gouvernement de Madrid.", .7),
    B(1925, 8, 'Al Hoceïma', 'dans la baie d\'Al Hoceïma', 'def', 'l', "Débarquement franco-espagnol dans la baie d'Al Hoceïma, avec des chars, des avions et des gaz.", .6)],
  death: ['dans les montagnes du Rif.'], rel: 'dans la guerre du Rif.' });
WR('goums', 'MA', { n: 'la Seconde Guerre mondiale', from: [1942, 10], to: [1945, 4], foe: 'l\'Allemagne', res: 'w', sty: 'ind', vol: 1, sold: 'goumier', ld: .025, br: .02, bg: .0005, grp: 'ww2',
  bat: [B(1943, 4, 'la Tunisie', 'en Tunisie', 'att', 'w', "Les goums marocains attaquent dans les djebels tunisiens, là où les chars ne passent pas.", .6),
    B(1944, 4, 'Monte Cassino', 'dans les monts Aurunci', 'att', 'w', "Les goumiers passent par des montagnes que les Allemands croyaient infranchissables. La route de Rome s'ouvre.", .8),
    B(1944, 7, 'la Provence', 'en Provence', 'debarq', 'w', "Débarquement de Provence, puis la remontée du Rhône. Les goumiers libèrent Marseille.", .6)],
  death: ['dans les montagnes d\'Italie.', 'dans les Vosges, dans la neige.'], rel: 'en Europe, avec les goums.' });
WR('ww1_sn', 'SN', { n: 'la Grande Guerre', from: [1914, 7], to: [1918, 10], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: { s: 'M', a: [18, 35], p: .3 }, vol: 1, sold: 'tirailleur sénégalais', ld: .02, br: .035, bg: .002, grp: 'ww1',
  bat: [B(1914, 9, 'Dixmude', 'à Dixmude', 'def', 'w', "Avec les fusiliers marins, les tirailleurs tiennent Dixmude dans la boue glacée des Flandres.", .5),
    B(1916, 9, 'Douaumont', 'à Douaumont', 'att', 'w', "Avec le régiment colonial du Maroc, les tirailleurs reprennent le fort de Douaumont.", .5),
    B(1917, 3, 'le Chemin des Dames', 'au Chemin des Dames', 'att', 'l', "Les tirailleurs sont envoyés en première vague, en avril, sous la neige. Ils tombent par milliers.", .8)],
  death: ['au Chemin des Dames, sous la neige.', 'en France, de pneumonie, loin du soleil.'], rel: 'en France, avec les tirailleurs.' });
WR('ww2_sn', 'SN', { n: 'la Seconde Guerre mondiale', from: [1939, 8], to: [1945, 4], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: { s: 'M', a: [18, 35], p: .25 }, vol: 1, sold: 'tirailleur sénégalais', ld: .02, br: .02, bg: .0008, grp: 'ww2',
  bat: [B(1940, 5, 'Chasselay', 'près de Lyon', 'def', 'l', "Les tirailleurs défendent les abords de Lyon jusqu'au bout. Capturés, beaucoup sont exécutés par les SS.", .5),
    B(1944, 7, 'la Provence', 'en Provence', 'debarq', 'w', "Débarquement de Provence : les tirailleurs libèrent Toulon, colline après colline.", .7)],
  death: ['près de Lyon, en juin 1940.', 'en Provence, à la libération de Toulon.'], rel: 'en France, avec les tirailleurs.' });
WR('paraguay', 'BR', { n: 'la guerre du Paraguay', from: [1864, 11], to: [1870, 2], foe: 'le Paraguay de Solano López', res: 'w', sty: 'ind', mob: { s: 'M', a: [18, 40], p: .2, m: [12, 36] }, vol: 1, pro: 1, sold: 'volontaire de la Patrie', ld: .03, br: .02, bg: .004,
  bat: [B(1865, 5, 'Riachuelo', 'sur le fleuve Paraná, à Riachuelo', 'naval', 'w', "La flotte impériale écrase la flotte paraguayenne sur le fleuve.", .6),
    B(1866, 4, 'Tuyutí', 'à Tuyutí', 'def', 'w', "La plus grande bataille de l'histoire de l'Amérique du Sud, dans les marais.", .8),
    B(1866, 8, 'Curupayty', 'à Curupayty', 'att', 'l', "L'assaut sur les tranchées de Curupayty est un massacre. La guerre va durer encore quatre ans.", .7),
    B(1868, 11, 'Itororó', 'au pont d\'Itororó', 'att', 'w', "Le duc de Caxias, soixante-cinq ans, sabre au clair, mène lui-même la charge sur le pont.", .6)],
  death: ['dans les marais du Paraguay, du choléra.', 'à Curupayty, dans les fossés.'], rel: 'au Paraguay.' });
WR('feb', 'BR', { n: 'la Seconde Guerre mondiale', from: [1944, 6], to: [1945, 4], foe: 'l\'Allemagne', res: 'w', sty: 'ind', mob: { s: 'M', a: [20, 30], p: .12 }, vol: 1, sold: 'pracinha de la FEB', ld: .015, br: .02, bg: .0004, grp: 'ww2',
  bat: [B(1945, 1, 'Monte Castello', 'au mont Castello', 'att', 'w', "Après quatre assauts ratés dans la neige des Apennins, les « serpents qui fument » prennent le mont Castello.", .8)],
  death: ['dans les Apennins, au mont Castello.'], rel: 'en Italie, avec la FEB.' });
WR('fr_th', 'TH', { n: 'la guerre franco-thaïlandaise', from: [1940, 9], to: [1941, 4], foe: 'l\'Indochine française', res: 'w', sty: 'ind', mob: { s: 'M', a: [21, 30], p: .35 }, pro: 1, sold: 'soldat de l\'armée royale', ld: .015, br: .02,
  bat: [B(1941, 0, 'Ban Phrao', 'à Ban Phrao', 'def', 'w', "Les chars thaïs repoussent la contre-offensive française au Cambodge.", .5),
    B(1941, 0, 'Koh Chang', 'au large de Koh Chang', 'naval', 'l', "La flotte française surprend la marine royale au mouillage, à l'aube.", .5)],
  death: ['au Cambodge, dans la rizière de Ban Phrao.'], rel: 'pendant la guerre contre la France.' });

/* Le texte ouvrant une guerre, selon l'époque */
const WAR_OPEN = { pre: 'Le clan s\'arme : lances, haches de pierre, peintures de guerre.', ant: 'Les tribus se rassemblent. Les druides parlent de présages.', rom: 'Les légions se mettent en marche. Les recruteurs passent dans les villages.',
  med: 'Le seigneur convoque l\'ost. Ceux qui doivent le service des armes ont quarante jours pour se présenter.', mod: 'Les tambours battent dans toutes les villes. Les sergents recruteurs offrent à boire.',
  ind: 'Des affiches sont collées sur toutes les mairies. Dans les gares, les familles pleurent sur les quais.', now: 'Le gouvernement annonce l\'envoi de troupes. Les chaînes d\'info ouvrent des éditions spéciales.',
  fut: 'Ton implant vibre : alerte nationale. Une fenêtre holographique s\'ouvre au-dessus de ton lit avec un drapeau qui flotte.' };
