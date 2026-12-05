/* ===== GALÈRE v3.5 — métiers insolites, carnet de découvertes, inventions qui font avancer l'Histoire, voyages dans le temps ===== */
/* S.disc (suit la lignée) = { f: { id: { y, who } }, frag: 0-3, tt: { how, y } (voyage dans le temps débloqué), leaps: [{ from, to, n, who }], jumps }
   p.odd = { xp, n (missions), prog (grande invention), mt (missions temporelles) } */
const DISC_CAT = { tresor: 'Trésors', secret: 'Secrets de l\'Histoire', invention: 'Inventions', lieu: 'Lieux et merveilles', bizarre: 'Bizarreries', chrono: 'Artefacts temporels' };
const DISC_VAL = { tresor: 20000, invention: 8000, secret: 3000, lieu: 5000, bizarre: 1500, chrono: 10000 };
const D_ = (id, cat, n, t, o) => Object.assign({ id, cat, n, t, val: DISC_VAL[cat], fame: cat === 'tresor' || cat === 'lieu' ? 5 : 3 }, o || {});
const DISC = [
  /* Préhistoire */
  D_('d_amanite', 'bizarre', 'L\'amanite tue-mouches', 'Tu manges un champignon rouge à pois blancs. Tu parles aux esprits pendant trois jours, et l\'un d\'eux te conseille de ne plus jamais en manger.'),
  D_('d_truffe', 'tresor', 'La truffe', 'Le cochon du clan déterre une boule noire qui sent fort. C\'est délicieux : tu viens de découvrir la truffe. Le cochon, lui, n\'y a pas eu droit.', { val: 1500 }),
  D_('d_morille', 'bizarre', 'La morille', 'Une morille crue : mal au ventre toute la nuit. Une morille cuite : un délice. Tu viens d\'inventer la cuisine prudente.'),
  D_('d_grotte', 'lieu', 'La grotte aux taureaux', 'Tu rampes dans un boyau étroit et tu débouches dans une salle couverte de taureaux, de chevaux et de cerfs peints. Quelqu\'un est passé avant toi, il y a très longtemps.'),
  D_('d_ours', 'bizarre', 'Le crâne d\'ours des cavernes', 'Un crâne d\'ours gigantesque posé sur une pierre, comme sur un autel. Tu repars très vite, au cas où le propriétaire reviendrait.'),
  D_('d_ocre', 'tresor', 'Le filon d\'ocre rouge', 'Un filon d\'ocre rouge, la peinture de luxe de la Préhistoire. Le clan est riche, enfin, riche en couleurs.', { val: 1500 }),
  D_('i_aiguille', 'invention', 'L\'aiguille à chas', 'Un os percé d\'un petit trou : tu peux coudre les peaux. Les vêtements ne tombent plus à chaque mouvement. Révolution.'),
  D_('i_propulseur', 'invention', 'Le propulseur', 'Un bâton à crochet qui lance les sagaies deux fois plus loin. Les mammouths n\'ont qu\'à bien se tenir.'),
  D_('i_roue', 'invention', 'La roue', 'Un tronc qui roule, puis un disque de bois : tu viens d\'inventer la roue. Personne ne sait quoi en faire, il n\'y a pas de routes.'),
  /* Antiquité */
  D_('d_garum', 'bizarre', 'La recette du garum', 'Des boyaux de poisson fermentés au soleil pendant des semaines : le ketchup des Romains. Tu connais maintenant la recette secrète, et l\'odeur ne te quittera plus.'),
  D_('d_complot', 'secret', 'Le complot du dessert', 'Le gâteau au miel a un goût d\'amande amère. Quelqu\'un veut empoisonner l\'empereur, et tu viens de goûter la preuve. Tu craches, tu survis, tu dénonces.'),
  D_('d_claude', 'secret', 'Les champignons d\'Agrippine', 'L\'impératrice Agrippine a préparé elle-même le plat de champignons de l\'empereur Claude. Officiellement, il meurt d\'indigestion. Toi, tu sais.', { from: 50, to: 60 }),
  D_('d_flamant', 'bizarre', 'Les langues de flamant rose', 'Le plat préféré de la table impériale : des langues de flamants roses. Il en faut deux cents pour un plat. Ça a un goût de poulet.'),
  D_('d_thule', 'lieu', 'L\'île de Thulé', 'Six jours de navigation au nord de la Bretagne : une île où le soleil ne se couche pas l\'été et où la mer gèle. À ton retour, personne ne te croit.', { from: -400 }),
  D_('d_nil', 'lieu', 'Les sources du Nil', 'Tu remontes le Nil jusqu\'à un immense lac. Tu as trouvé ses sources, deux mille ans avant les Anglais. On te traite de menteur.'),
  D_('d_ambre', 'tresor', 'La route de l\'ambre', 'Sur les rives de la Baltique, l\'ambre se ramasse sur la plage. À Rome, il vaut plus cher que l\'or. Tu remplis tes sacs.'),
  D_('d_etain', 'tresor', 'Les îles de l\'étain', 'Les mystérieuses îles Cassitérides, d\'où vient l\'étain, c\'est la Cornouailles. Les Phéniciens gardaient le secret depuis des siècles.'),
  D_('d_testament', 'secret', 'La deuxième famille', 'Pendant que tu pleures à chaudes larmes, une deuxième veuve arrive avec quatre enfants. Le défunt menait une double vie. Tu pleures encore plus fort : c\'est payé au volume.'),
  D_('d_reveil', 'bizarre', 'Le mort qui se réveille', 'En plein enterrement, le défunt se redresse et demande ce qui se passe. Tu as eu la peur de ta vie, et on t\'a demandé de rendre ton salaire.'),
  D_('d_larmes', 'bizarre', 'Le vase à larmes', 'Tu recueilles tes larmes dans une petite fiole, comme le veut la tradition. Tu as tellement pleuré que la famille en a rempli trois.'),
  D_('i_automate', 'invention', 'L\'automate du temple', 'Un feu sur l\'autel, et les portes du temple s\'ouvrent toutes seules. Les fidèles crient au miracle. C\'est de la vapeur et des poulies.'),
  D_('i_odometre', 'invention', 'L\'odomètre', 'Une roue qui laisse tomber un caillou dans un bac tous les mille pas : tu viens d\'inventer le compteur kilométrique. Les légions adorent.'),
  D_('i_distrib', 'invention', 'Le distributeur automatique', 'Une pièce dans la fente, et la machine verse une dose d\'eau bénite. Tu viens d\'inventer le distributeur automatique. Pour les canettes, il faudra attendre.'),
  /* Moyen Âge */
  D_('d_eaudevie', 'invention', 'L\'eau-de-vie', 'En distillant du vin pour trouver l\'élixir d\'immortalité, tu obtiens un liquide qui brûle la gorge. Ce n\'est pas l\'immortalité, mais les moines adorent.', { from: 1100 }),
  D_('d_poudre', 'invention', 'La poudre noire', 'Salpêtre, soufre et charbon : ton laboratoire explose. Tu viens de découvrir la poudre noire, et tu n\'as plus de sourcils.', { from: 1250 }),
  D_('d_phosphore', 'invention', 'Le phosphore', 'En faisant bouillir de l\'urine pendant des semaines (ne demande pas pourquoi), tu obtiens une substance qui brille dans le noir. Le phosphore.', { from: 1669 }),
  D_('d_laiton', 'bizarre', 'L\'or des fous', 'Tu as transformé du plomb en or ! Le changeur te rit au nez : c\'est du laiton.'),
  D_('d_pierre', 'secret', 'La pierre philosophale', 'Après vingt ans de recherches, tu comprends que la pierre philosophale n\'existe pas. Tu gardes le secret : les mécènes paient encore.'),
  D_('d_prepuce', 'bizarre', 'Le saint prépuce', 'Tu achètes un saint prépuce à un moine louche. Il y en a déjà une douzaine en circulation dans la chrétienté. Le tien est le seul authentique, évidemment.'),
  D_('d_plume', 'bizarre', 'La plume de l\'archange', 'Une plume de l\'archange Gabriel, très blanche, qui ressemble beaucoup à une plume d\'oie. Elle se vend une fortune.'),
  D_('d_clou', 'tresor', 'Un clou de la Vraie Croix', 'Un clou de la Vraie Croix. Avec tous ceux qui circulent, on pourrait construire un bateau. Il se vend quand même très cher.'),
  D_('d_graal', 'secret', 'Le Graal', 'Au fond d\'un monastère, on te montre le Graal. C\'est une écuelle en bois qui sent la soupe aux choux.'),
  D_('d_tete', 'bizarre', 'La troisième tête de saint Jean-Baptiste', 'Tu achètes la tête de saint Jean-Baptiste. Il en existe déjà deux autres. C\'était un saint très en avance.'),
  D_('d_cochon', 'secret', 'Le cochon de Falaise', 'Une truie accusée d\'avoir tué un enfant est jugée, habillée en homme et pendue sur la place publique. Ça s\'est vraiment passé à Falaise, en 1386.', { from: 1386 }),
  D_('d_rats', 'secret', 'Les rats d\'Autun', 'Les rats accusés d\'avoir dévoré les récoltes ne viennent pas au procès. Tu plaides que le chemin est trop dangereux à cause des chats. Le juge est bluffé.'),
  D_('d_charancons', 'bizarre', 'Les charançons excommuniés', 'Tu plaides pour des charançons qui ravagent les vignes. L\'évêque les excommunie quand même. Les charançons s\'en moquent.'),
  D_('d_sauterelles', 'bizarre', 'Le contrat des sauterelles', 'Tu obtiens pour les sauterelles un terrain à elles, par contrat signé devant notaire. Elles ne l\'ont pas respecté.'),
  D_('i_lunettes', 'invention', 'Les lunettes', 'Deux loupes dans une monture de bois posée sur le nez : les moines copistes y voient enfin. Tu viens d\'inventer les lunettes, et les intellos.', { from: 1250 }),
  D_('i_horloge', 'invention', 'L\'horloge mécanique', 'Des roues dentées, un poids, un échappement : l\'horloge sonne les heures. Désormais, tout le monde sera en retard.', { from: 1250 }),
  D_('i_brouette', 'invention', 'La brouette', 'Une roue devant, deux bras derrière : tu viens d\'inventer la brouette. Les maçons des cathédrales t\'adorent.'),
  /* Renaissance */
  D_('d_monde', 'lieu', 'Un nouveau continent', 'Tu cartographies une côte immense à l\'ouest de l\'océan. Un certain Amerigo publie la carte avant toi, et le continent portera son prénom. Tu le maudiras jusqu\'à ta mort.', { from: 1492, to: 1510 }),
  D_('d_magellan', 'lieu', 'Le détroit du bout du monde', 'Un passage entre deux océans, au fond de l\'Amérique du Sud, entre des glaciers et des feux allumés sur la côte : la Terre de Feu.', { from: 1520 }),
  D_('d_patagons', 'bizarre', 'Les géants de Patagonie', 'Tu dessines des géants de trois mètres sur ta carte. Ils mesurent 1,80 m, mais la carte se vend beaucoup mieux comme ça.', { from: 1520 }),
  D_('d_eldorado', 'secret', 'L\'Eldorado', 'Après deux ans de jungle, tu comprends que l\'Eldorado n\'existe pas. Tu le dessines quand même sur la carte. Ça fera rêver.'),
  D_('d_australie', 'lieu', 'Le continent austral', 'Une immense terre au sud de l\'océan Indien, peuplée d\'animaux qui sautent sur leurs pattes arrière. Personne en Europe ne croira au kangourou.', { from: 1606 }),
  D_('d_narval', 'secret', 'La licorne est un narval', 'Un baleinier danois te l\'avoue après trois verres : les cornes de licorne sont des dents de narval. Tu gardes le secret, tu en as encore quarante en stock.'),
  D_('d_bezoard', 'bizarre', 'Le bézoard', 'Une boule de poils pétrifiée tirée de l\'estomac d\'une chèvre : le meilleur antipoison du monde, d\'après toi. Un chirurgien l\'a testé sur un condamné. Le condamné est mort.'),
  D_('d_mandragore', 'bizarre', 'La mandragore', 'Une racine en forme de petit homme, qui hurle quand on l\'arrache (d\'après le vendeur). Tu l\'as payée une fortune. Elle ne dit rien.'),
  D_('i_scaphandre', 'invention', 'Le scaphandre', 'Un casque de cuir et un tube relié à la surface : tu marches au fond du lac. Pendant quarante secondes.'),
  D_('i_crayon', 'invention', 'Le crayon à mine', 'Un bâton de graphite dans du bois : tu viens d\'inventer le crayon. Les écoliers vont pouvoir le mâchouiller pendant cinq siècles.', { from: 1564 }),
  D_('i_parachute', 'invention', 'Le parachute', 'Une toile tendue sur une pyramide de bois. Tu la testes avec un mouton, du haut d\'une tour. Le mouton va bien, il est juste très en colère.'),
  /* Grand Siècle et Lumières */
  D_('d_sirene', 'bizarre', 'La sirène des Fidji', 'Une sirène momifiée : moitié singe, moitié poisson, cousue au milieu. Les foules paient pour la voir.'),
  D_('d_dodo', 'tresor', 'Le dernier dodo', 'Un dodo empaillé, rapporté de l\'île Maurice. On n\'en voit plus aucun vivant. Tu le gardes sous cloche.', { from: 1600, to: 1800 }),
  D_('d_croco', 'bizarre', 'Le crocodile au plafond', 'Un crocodile empaillé suspendu au plafond de ton cabinet. Il ne sert à rien, mais tout cabinet de curiosités sérieux en a un.'),
  D_('d_os_geant', 'bizarre', 'Les os de géant', 'Des ossements immenses déterrés dans un champ : un géant de la Bible ! C\'est un mammouth, mais personne ne le sait encore.'),
  D_('d_mouton', 'bizarre', 'L\'équipage du premier vol', 'Le premier ballon de Versailles a emporté un mouton, un canard et un coq. Tu as récupéré le mouton. Il a le regard de ceux qui ont vu le ciel.', { from: 1783 }),
  D_('d_manche', 'lieu', 'La Manche vue du ciel', 'Tu traverses la Manche en ballon. Pour ne pas tomber, tu jettes tout par-dessus bord, y compris ton pantalon. Tu atterris en caleçon, mais en héros.', { from: 1785 }),
  D_('d_nuages', 'lieu', 'Au-dessus des nuages', 'À 7 000 mètres, l\'air manque et tu crois voir la courbure de la Terre. Ou alors c\'est le manque d\'oxygène.'),
  D_('d_fistule', 'secret', 'La fistule du roi', 'Le roi souffre d\'une fistule très mal placée. Un chirurgien l\'opère avec un bistouri inventé exprès. Toute la cour veut se faire opérer pour être à la mode.', { from: 1686, to: 1700 }),
  D_('d_chaise', 'bizarre', 'Les audiences sur la chaise percée', 'Le roi reçoit les ambassadeurs assis sur sa chaise percée. Personne ne fait de remarque. C\'est toi qui tiens le coton.'),
  D_('d_masque', 'secret', 'L\'homme au masque de fer', 'Tu croises le prisonnier masqué. Tu sais qui il est. Tu emporteras le secret dans ta tombe, ce qui t\'arrange : tu n\'en es pas sûr.', { from: 1669, to: 1703 }),
  D_('d_poison', 'secret', 'L\'empoisonneur démasqué', 'Le vin a un goût d\'amande amère. Tu craches, tu survis, et tu viens de démasquer un empoisonneur.'),
  D_('d_aquatofana', 'bizarre', 'L\'aqua tofana', 'Un poison sans goût ni odeur, vendu comme produit de beauté. Des centaines de maris en seraient morts à Rome. Tu ne bois plus que de l\'eau de source.', { from: 1630 }),
  D_('d_chocolat', 'tresor', 'Le chocolat', 'Une boisson noire et amère venue d\'Amérique, que la reine adore. Tu dois la goûter tous les matins. Le pire métier du monde.', { from: 1615 }),
  D_('i_parapluie', 'invention', 'Le parapluie pliant', 'Un parapluie qui se replie et tient dans la poche. Il se retourne au premier coup de vent, mais c\'est un détail.', { from: 1700 }),
  D_('i_pascaline', 'invention', 'La machine à calculer', 'Des roues dentées qui additionnent toutes seules. Ton comptable fait la tête.', { from: 1642 }),
  D_('i_paratonnerre', 'invention', 'Le paratonnerre', 'Une tige de fer sur le toit, reliée à la terre : la foudre ne brûle plus les églises. Les curés trouvent ça un peu vexant.', { from: 1750 }),
  /* Révolution et XIXe */
  D_('d_byrne', 'bizarre', 'Le squelette du géant', 'Un géant de 2,31 m avait demandé à être jeté à la mer pour échapper aux médecins. Les médecins ont été plus rapides. Tu as aidé.', { from: 1783 }),
  D_('d_dents', 'tresor', 'Les dents de Waterloo', 'Après la bataille, tu ramasses des milliers de dents sur les morts. Les dentistes en font des dentiers : tout Londres sourit avec des dents de soldats.', { from: 1815 }),
  D_('d_vivant', 'bizarre', 'Le mort pas si mort', 'Le cadavre que tu déterres se met à tousser. Tu le ramènes chez lui. Sa famille, qui avait déjà partagé l\'héritage, n\'est pas ravie.'),
  D_('d_catacombes', 'lieu', 'Les Catacombes', 'Des kilomètres de galeries sous Paris, tapissées des os de six millions de morts. Tu t\'y perds deux jours. Tu en ressors avec un crâne en souvenir.', { from: 1786 }),
  D_('d_roi_rats', 'bizarre', 'Le roi des rats', 'Une dizaine de rats aux queues emmêlées en un seul nœud. Les anciens disent que ça porte malheur. Tu le vends à un musée.'),
  D_('d_bague', 'tresor', 'La bague des égouts', 'Au milieu de la boue, une bague en or sertie d\'un diamant. Tu ne sauras jamais à qui elle était. Tu ne cherches pas trop.'),
  D_('d_fantome', 'bizarre', 'Le fantôme sur la plaque', 'Sur la photo du défunt, une silhouette blanche apparaît derrière lui. La famille pleure de joie. C\'est ton apprenti qui est passé pendant la pose.'),
  D_('d_pose', 'secret', 'Le pied de pose', 'Ton secret : un pied en fer caché derrière les défunts pour les faire tenir debout. Sur les photos, ils ont l\'air plus vivants que leurs proches.'),
  D_('i_conserve', 'invention', 'La conserve', 'Des aliments chauffés dans un bocal bien fermé : ils se gardent des mois. Les soldats mangent enfin autre chose que du biscuit.', { from: 1790 }),
  D_('i_tirebouchon', 'invention', 'Le tire-bouchon', 'Une vis en spirale dans un manche : tu viens d\'inventer le tire-bouchon. Fini le bouchon enfoncé avec le pouce.', { from: 1790 }),
  D_('i_jacquard', 'invention', 'Le métier à cartes perforées', 'Un métier à tisser qui lit des cartes trouées : l\'ancêtre des ordinateurs. Les canuts, eux, y voient surtout la fin de leur métier.', { from: 1800 }),
  D_('i_photo', 'invention', 'La photographie', 'Huit heures de pose devant ta fenêtre : tu as fixé l\'image des toits. C\'est flou, mais c\'est une photographie.', { from: 1820 }),
  D_('i_braille', 'invention', 'L\'écriture en relief', 'Des points en relief pour lire avec les doigts. Les aveugles peuvent enfin lire seuls. Tu viens de changer des millions de vies.', { from: 1825 }),
  D_('i_velo', 'invention', 'Le vélocipède', 'Une draisienne avec des pédales sur la roue avant : tu as inventé le vélocipède. Les freins, ce sera pour une autre fois.', { from: 1855 }),
  /* Belle Époque et guerres */
  D_('d_troie', 'lieu', 'Troie', 'Sous une colline de Turquie, tu retrouves les murailles de Troie. Homère n\'avait pas tout inventé.', { from: 1871 }),
  D_('d_venus', 'tresor', 'Une Vénus sans bras', 'Un paysan grec déterre une statue de femme. Les bras sont partis, mais elle est superbe. Le Louvre la veut.', { from: 1820 }),
  D_('d_toutankh', 'tresor', 'La tombe de Toutânkhamon', 'Un escalier sous le sable, une porte scellée, et derrière, de l\'or partout. « Je vois des choses merveilleuses. » La malédiction, elle, te guette.', { from: 1922, val: 60000 }),
  D_('d_malediction', 'bizarre', 'La malédiction du pharaon', 'Plusieurs membres de l\'expédition meurent dans l\'année. Les journaux parlent de malédiction. Toi, tu dors avec la lumière allumée.', { from: 1923 }),
  D_('d_lascaux', 'lieu', 'La grotte de Lascaux', 'Quatre adolescents et leur chien ont trouvé un trou dans la colline. Derrière : des taureaux peints il y a 17 000 ans. Tu es parmi les premiers adultes à y descendre.', { from: 1940 }),
  D_('d_terracotta', 'tresor', 'L\'armée de terre cuite', 'Des paysans chinois creusent un puits et tombent sur une armée de huit mille soldats en terre cuite. Chacun a un visage différent.', { from: 1974, val: 40000 }),
  D_('d_record', 'bizarre', 'Le vol plané', 'Projeté à 50 mètres au-dessus de la piste, tu atterris pile dans le filet. Le public hurle, ton dos aussi.'),
  D_('d_filet', 'bizarre', 'Le filet raté', 'Tu rates le filet de deux mètres et tu atterris dans l\'enclos des éléphants. Un éléphant t\'a adopté.'),
  D_('d_tables', 'bizarre', 'Les tables tournantes', 'Ta table tourne, frappe des coups, et l\'esprit de Molière dicte des alexandrins. Un grand poète faisait pareil en exil à Jersey.', { from: 1853 }),
  D_('d_ectoplasme', 'secret', 'L\'ectoplasme', 'La substance blanche qui sort de ta bouche pendant tes transes, c\'est de la gaze mâchée. Garde ça pour toi.'),
  D_('d_magicien', 'secret', 'Le magicien démasqueur', 'Un célèbre magicien vient à ta séance pour démasquer les médiums. Tu as eu chaud. Il a démasqué ta voisine.', { from: 1920, to: 1926 }),
  D_('i_cinema', 'invention', 'Le cinématographe', 'Une boîte qui projette des images qui bougent. Ton premier film : un train qui arrive en gare. Les spectateurs se jettent sous leur siège.', { from: 1890 }),
  D_('i_aspirateur', 'invention', 'L\'aspirateur', 'Une machine énorme, tirée par des chevaux, qui aspire la poussière des maisons depuis la rue. Ça marche, mais ça fait peur au chien.', { from: 1900 }),
  D_('i_soutien', 'invention', 'Le soutien-gorge', 'Deux mouchoirs et un ruban : tu libères les femmes du corset. Elles respirent enfin.', { from: 1885 }),
  D_('i_stylo', 'invention', 'Le stylo à bille', 'Une petite bille au bout d\'un tube d\'encre : plus de taches, plus de plume. L\'encrier est mort.', { from: 1935 }),
  D_('i_frigo', 'invention', 'Le réfrigérateur', 'Une armoire qui fait du froid : le beurre ne rancit plus. Tu viens de tuer le métier de livreur de glace.', { from: 1910 }),
  D_('i_lavelinge', 'invention', 'La machine à laver électrique', 'Un tambour qui tourne tout seul. Les lavandières applaudissent, puis se demandent ce qu\'elles vont faire.', { from: 1905 }),
  /* Trente Glorieuses, fin du XXe, ère numérique */
  D_('d_roswell', 'secret', 'Roswell', 'Un objet s\'écrase dans le désert du Nouveau-Mexique. L\'armée parle d\'un ballon-sonde. Tu as vu les débris : c\'était un ballon-sonde. Probablement.', { from: 1947 }),
  D_('d_valensole', 'secret', 'Valensole', 'Un agriculteur provençal jure avoir vu deux petits êtres près de son champ de lavande. Tu l\'as interrogé : il était sincère, et il n\'avait pas bu.', { from: 1965 }),
  D_('d_cergy', 'bizarre', 'L\'affaire de Cergy-Pontoise', 'Un jeune homme disparaît une semaine, enlevé par des extraterrestres selon ses amis. Il réapparaît en pleine forme. Tu as des doutes.', { from: 1979 }),
  D_('d_crop', 'bizarre', 'Les cercles dans les blés', 'Des cercles parfaits dans les champs de blé anglais. Deux retraités finissent par avouer : une planche, une corde, et des bières.', { from: 1991 }),
  D_('d_lanternes', 'secret', 'Les lumières dans le ciel', 'Les lumières que tout le monde a filmées cette nuit-là ? Des lanternes lâchées à un mariage. Tu n\'oses pas le dire au journal télévisé.', { from: 2000 }),
  D_('d_cascade', 'bizarre', 'La voiture sur deux roues', 'Tu roules sur deux roues dans une rue de Paris pour une course-poursuite. La scène dure quatre secondes à l\'écran. Il t\'a fallu trois mois de rééducation.'),
  D_('d_chute', 'bizarre', 'La chute de trente mètres', 'Tu tombes d\'un toit dans un tas de cartons. C\'est l\'acteur principal qui est applaudi pour ta chute.'),
  D_('d_tob', 'lieu', 'Le toboggan le plus haut du monde', 'Une chute presque verticale de quarante mètres. Tu as hurlé du début à la fin, et ton maillot de bain est arrivé une minute après toi.'),
  D_('d_bouchon', 'bizarre', 'Le bouchon humain', 'Un vacancier de 130 kilos s\'est coincé dans le tube. Tu as dû le décoincer en glissant derrière lui. Personne ne doit savoir.'),
  D_('d_saumon', 'bizarre', 'Le goût saumon-riz', 'La nouvelle recette saumon-riz est meilleure que la cantine de ton entreprise. Tu n\'en parles à personne.'),
  D_('d_patee', 'secret', 'Le secret de la pâtée', 'Tu connais maintenant la composition exacte de la pâtée premier prix. Tu ne nourriras plus jamais ton chien avec.'),
  D_('d_uv', 'bizarre', 'La vision des abeilles', 'Effet secondaire : pendant trois jours, tu vois en ultraviolet comme les abeilles. Tout le monde est violet.'),
  D_('d_placebo', 'secret', 'Le groupe placebo', 'Tu as eu tous les effets secondaires possibles… et tu étais dans le groupe placebo. Ton imagination mérite un prix.'),
  D_('d_cheveux', 'invention', 'La repousse miracle', 'Le médicament contre la tension te fait pousser des cheveux partout. Tu viens de découvrir un remède contre la calvitie. Le labo te remercie avec un bon d\'achat.'),
  D_('d_vache', 'bizarre', 'La vache volante', 'Tu as filmé une vache qui passe à cinquante mètres du sol, l\'air surpris mais digne. Elle atterrit dans un champ voisin. Elle va bien.'),
  D_('d_oeil', 'lieu', 'L\'œil de la tornade', 'Ta voiture est aspirée dans l\'œil de la tornade : un silence total, un ciel bleu, puis l\'enfer. Tu es le seul à l\'avoir filmé.'),
  D_('d_grele', 'bizarre', 'Le grêlon géant', 'Un grêlon gros comme un melon s\'écrase sur ton capot. Tu le gardes au congélateur : c\'est un record du monde.'),
  D_('d_alligator', 'bizarre', 'L\'alligator du trou n° 7', 'Au fond du lac du trou n° 7, un alligator dort sur les balles. Tu as remonté trois mille balles en un temps record.'),
  D_('d_alliance', 'tresor', 'L\'alliance du golfeur', 'Une alliance en or au milieu des balles. Un golfeur l\'avait jetée après une dispute. Il te donne une récompense. Sa femme aussi, pour la garder.'),
  D_('d_club', 'tresor', 'Le club en or', 'Un club de golf plaqué or, jeté de rage après un coup raté. Tu le revends une fortune.'),
  D_('i_bikini', 'invention', 'Le maillot deux-pièces', 'Le plus petit maillot de bain du monde, tenu par des ficelles. Aucun mannequin n\'ose le porter. Une danseuse de casino accepte.', { from: 1946 }),
  D_('i_cocotte', 'invention', 'La cocotte-minute', 'Une marmite qui siffle et cuit tout en dix minutes. Ou qui explose. Mais surtout qui cuit.', { from: 1950 }),
  D_('i_carte', 'invention', 'La carte à puce', 'Une puce électronique sur un bout de plastique. Dans quelques années, on paiera la baguette avec.', { from: 1970 }),
  D_('i_minitel', 'invention', 'Les messageries du Minitel', 'Tu as inventé les messageries roses du Minitel. Les factures de téléphone de la France entière explosent.', { from: 1980, to: 2000 }),
  D_('i_postit', 'invention', 'Le papier qui colle', 'Une colle ratée qui ne colle presque pas. Tu en fais des petits papiers jaunes. Les bureaux du monde entier vont en être tapissés.', { from: 1975 }),
  D_('i_walkman', 'invention', 'Le baladeur', 'Une cassette, un casque, et ta musique partout avec toi. Fini de parler aux gens dans le bus.', { from: 1978 }),
  D_('i_trottinette', 'invention', 'La trottinette électrique', 'Une trottinette à moteur que tout le monde laisse en travers des trottoirs. Tu viens d\'inventer le nouveau fléau urbain.', { from: 2000 }),
  D_('i_perche', 'invention', 'La perche à selfie', 'Un bâton pour se prendre en photo de plus loin. Les monuments du monde entier sont envahis.', { from: 2005 }),
  D_('i_appli', 'invention', 'L\'appli des places de parking', 'Une appli qui trouve une place en trente secondes. Tout le monde l\'utilise, donc il n\'y a plus de place.', { from: 2010 }),
  D_('d_terre', 'lieu', 'La Terre vue de l\'espace', 'Une bille bleue, sans frontières. Tu pleures dans ton casque, et les larmes ne coulent pas.'),
  D_('d_toilettes', 'bizarre', 'Les toilettes de la station', 'Les toilettes de la station spatiale tombent en panne. Tu découvres de nouvelles façons de vivre l\'apesanteur.'),
  D_('d_lune', 'lieu', 'La Lune', 'Tu poses le pied sur la Lune. La poussière sent la poudre à canon, et ton empreinte restera là des millions d\'années.', { from: 2027 }),
  /* Futur */
  D_('d_platine', 'tresor', 'L\'astéroïde de platine', 'Un astéroïde de platine pur. Il vaut plus que l\'économie de plusieurs pays. Ta prime, elle, reste modeste.', { val: 50000 }),
  D_('d_bacterie', 'bizarre', 'La bactérie de l\'espace', 'Une bactérie vivante dans la glace de l\'astéroïde. Elle n\'est pas dangereuse. Probablement.'),
  D_('d_sonde', 'tresor', 'La vieille sonde', 'Une sonde lancée en 1977 dérive près de toi, avec un disque en or rempli de musiques et de « bonjour » en 55 langues. Tu réponds « bonjour ».'),
  D_('d_mammouth', 'bizarre', 'Le mammouth ressuscité', 'Ton mammouth cloné a enfin du poil. Il déteste la chaleur et adore les pastèques.'),
  D_('d_dodo2', 'tresor', 'Le dodo vivant', 'Le premier dodo vivant depuis trois siècles a pondu un œuf. Toute la planète regarde le direct.'),
  D_('d_smilodon', 'bizarre', 'Le tigre à dents de sabre', 'Le labo a ressuscité un tigre à dents de sabre « pour voir ». C\'est toi qui lui brosses les dents.'),
  D_('i_teleport', 'invention', 'Le téléporteur à chaussettes', 'Un téléporteur qui ne marche que sur les chaussettes. Tu viens de résoudre le mystère des chaussettes perdues : elles étaient téléportées.'),
  D_('i_pizza3d', 'invention', 'L\'imprimante à pizza', 'Une imprimante qui imprime des pizzas. Le goût est discutable, mais la livraison est instantanée.'),
  D_('i_chat', 'invention', 'Le traducteur pour chats', 'Un collier qui traduit les miaulements. Tu sais enfin ce que ton chat pense de toi. Rien de gentil.'),
  /* Artefacts temporels */
  D_('f_aiguille', 'chrono', 'L\'aiguille d\'orichalque', 'Au milieu de ta trouvaille, un objet qui n\'a rien à faire là : une aiguille d\'un métal inconnu, qui tourne toute seule et pointe des dates. Un morceau de quelque chose de plus grand.', { val: 0 }),
  D_('f_ressort', 'chrono', 'Le ressort éternel', 'Un ressort minuscule qui vibre sans jamais s\'arrêter, gravé « Agence de régulation temporelle, an 2187 ». Le deuxième morceau.', { val: 0 }),
  D_('f_cristal', 'chrono', 'Le cristal qui chante', 'Un cristal qui fredonne quand tu l\'approches des deux autres morceaux. Le troisième.', { val: 0 }),
  D_('c_machine', 'chrono', 'La machine à remonter le temps', 'Une cabine, un tableau de bord plein de dates et une odeur de chaussette brûlée. Elle marche.', { val: 0 }),
  D_('c_qr', 'chrono', 'Le QR code de Lascaux', 'Un QR code tagué au milieu des taureaux peints. Tu l\'as effacé à la salive. Les archéologues de 1940 ne sauront jamais.'),
  D_('c_selfie', 'chrono', 'Le selfie avec Vercingétorix', 'Un selfie avec Vercingétorix, qui fait un signe de victoire. Il n\'a pas compris que c\'était ironique.'),
  D_('c_smartphone', 'chrono', 'Le smartphone de Marignan', 'Un smartphone retrouvé sur le champ de bataille, avec une batterie à 3 % et une photo floue de François Ier.'),
  D_('c_wifi', 'chrono', 'La box de Versailles', 'Une box internet cachée derrière une tapisserie de la galerie des Glaces. Le mot de passe était « LouisXIV ».'),
  D_('c_pierre', 'chrono', 'Une pierre de la Bastille', 'Une pierre de la Bastille, encore chaude, ramassée le 14 juillet. Toutes celles qu\'on vendra ensuite seront fausses, sauf celle-ci.'),
  D_('c_joconde', 'chrono', 'Le reçu de la Joconde', 'Un reçu de l\'an 2240 pour « 1 Joconde, état correct ». Tu l\'as confisqué, le tableau est rentré au Louvre.'),
  D_('c_menu', 'chrono', 'Le menu du Titanic', 'Le menu du dernier dîner de première classe : huîtres, consommé, agneau à la menthe. Tu es reparti avant le dessert. Et avant l\'iceberg.'),
  D_('c_canette', 'chrono', 'La canette de la Lune', 'Une canette de soda posée sur la Lune juste avant l\'arrivée d\'Apollo 11. Tu l\'as ramassée trente secondes avant le premier pas.'),
  D_('c_robot', 'chrono', 'Le robot de 1900', 'Un robot aspirateur exposé à l\'Exposition universelle. Le jury voulait lui donner la médaille d\'or. Tu l\'as remplacé par un balai.'),
  D_('c_bitcoin', 'chrono', 'Le portefeuille de 2009', 'Un voyageur voulait acheter des cryptomonnaies en 2009 pour devenir riche. Tu as confisqué sa clé USB. Elle est dans ta poche. Personne n\'a rien vu.'),
  D_('c_disquette', 'chrono', 'La disquette de l\'an 2000', 'La disquette qui devait provoquer le vrai bug de l\'an 2000. Les informaticiens de 1999 n\'en sauront jamais rien.')
];
const DISC_BY = Object.fromEntries(DISC.map(d => [d.id, d]));
const discState = () => S.disc || (S.disc = { f: {}, frag: 0, tt: null, leaps: [], jumps: 0 });
const discHas = id => !!(S.disc && S.disc.f[id]);
const discCount = () => S.disc ? Object.keys(S.disc.f).length : 0;
const oddSt = () => S.p.odd || (S.p.odd = { xp: 0, n: 0, prog: 0, mt: 0 });

/* ---------- Les métiers insolites ---------- */
const ODD = {};
const OJ = (id, s, t, from, to, o, D) => { JOBS.push(J(id, 'divers', s, t, Object.assign({ from, to, odd: 1 }, o || {}))); ODD[id] = D; };
OJ('o_champi', 1300, ['Goûteur de champignons du clan', 'Goûteuse de champignons du clan'], null, -3001, { age: 12 }, { mis: ['Goûter un champignon inconnu', 'Le clan compte sur ton estomac'], ic: 'leaf', pool: ['d_amanite', 'd_truffe', 'd_morille'], die: .03, dieT: () => `${G('empoisonné', 'empoisonnée')} par un champignon que personne n'avait jamais goûté. Le clan a retenu la leçon : « pas celui-là ».`,
  ok: ['Un champignon jaune, ferme, un peu sucré : comestible. Le clan te félicite et mange le reste du panier.', 'Tu goûtes, tu attends une nuit, tu te réveilles : validé. Le clan a une nouvelle recette.'], ko: ['Tu passes trois jours à vomir derrière la grotte. Ce champignon-là est rayé de la liste.', 'Tu vois des loups qui parlent pendant toute une nuit. Le chaman est jaloux.'] });
OJ('o_speleo', 1400, ['Explorateur de grottes', 'Exploratrice de grottes'], null, -3001, { age: 14, minH: 40 }, { mis: ['Explorer une grotte inconnue', 'Ramper dans le noir avec une torche'], ic: 'fire', pool: ['d_grotte', 'd_ours', 'd_ocre'], die: .02, dieT: () => `${G('coincé', 'coincée')} dans un boyau trop étroit, au fond d'une grotte. Le clan a gravé ton nom à l'entrée. Enfin, un dessin de toi.`,
  ok: ['Une grotte sèche, avec une source : le clan y passera l\'hiver au chaud.', 'Tu trouves des silex taillés par d\'autres, très anciens. Tu les rapportes, le clan est impressionné.'], ko: ['Ta torche s\'éteint. Tu rampes trois heures dans le noir avant de revoir le jour.', 'Une chauve-souris dans les cheveux, une chute dans une flaque glacée : la grotte a gagné.'] });
OJ('o_pleur', 4000, ['Pleureur professionnel', 'Pleureuse professionnelle'], -3000, 1900, { age: 14 }, { mis: ['Pleurer à un enterrement', 'Des larmes à la demande, payées au volume'], ic: 'drop', pool: ['d_testament', 'd_reveil', 'd_larmes'],
  ok: ['Tu sanglotes si fort que la veuve te console. On te double ton tarif.', 'Tu t\'arraches les cheveux (une perruque) et tu hurles le nom du défunt. Les autres pleureuses sont jalouses.'], ko: ['Tu as eu un fou rire en plein enterrement. Licenciement immédiat de la famille.', 'Tu t\'es trompé d\'enterrement. Tu as pleuré un inconnu, avec talent mais sans être payé.'.replace('trompé', 'trompé·e')] });
OJ('o_confins', 12000, ['Explorateur des confins du monde', 'Exploratrice des confins du monde'], -600, 475, { age: 20, minH: 50 }, { mis: ['Partir vers les confins du monde', 'Là où les cartes s\'arrêtent'], ic: 'globe', pool: ['d_thule', 'd_nil', 'd_ambre', 'd_etain'], die: .03, dieT: () => `au bout du monde connu, ${G('dévoré', 'dévorée')} par ce que les cartes appellent « ici sont les lions ».`,
  ok: ['Des mois de voyage, des peuples étranges, des récits à vendre dans toutes les tavernes de la cité.', 'Tu reviens avec des épices, des fourrures et une barbe impressionnante.'], ko: ['Ton guide t\'abandonne dans le désert avec les chameaux. Les chameaux sont partis aussi.', 'Une tempête, un naufrage, et le retour à pied. Tu as maigri de dix kilos.'] });
OJ('o_praegustator', 18000, ['Goûteur de l\'empereur', 'Goûteuse de l\'impératrice'], -27, 475, { age: 18 }, { mis: ['Goûter le festin impérial', 'Chaque bouchée peut être la dernière'], ic: 'glass', pool: ['d_garum', 'd_complot', 'd_claude', 'd_flamant'], die: .04, dieT: () => 'pendant un banquet, après une bouchée de loir farci. Le poison était pour l\'empereur. Tu as fait ton travail.',
  ok: ['Loirs au miel, tétines de truie, langues de paon : rien d\'empoisonné. Tu as juste mangé pour trois.', 'Rien à signaler, à part une indigestion impériale. Ce n\'est pas ton rayon.'], ko: ['Tu as goûté une huître douteuse. Pas du poison, mais trois jours au lit.', 'Le vin était coupé à l\'eau de mer. Tu as fait une grimace devant le Sénat.'] });
OJ('o_alchi', 9000, ['Alchimiste', 'Alchimiste'], 800, 1750, { age: 18, lit: 1, minS: 55 }, { mis: ['Chercher la pierre philosophale', 'Des cornues, du mercure, et beaucoup d\'espoir'], ic: 'fire', pool: ['d_eaudevie', 'd_poudre', 'd_phosphore', 'd_laiton', 'd_pierre'], die: .015, dieT: () => 'dans l\'explosion de ton laboratoire. Les voisins ont parlé d\'un pacte avec le diable. Les voisins parlent beaucoup.', jail: .04, jailT: 'Accusation de sorcellerie : ta voisine t\'a vu parler à un crapaud. C\'était pour une expérience.',
  ok: ['Ton mécène est ravi : tu as transformé son argent en fumée colorée. Il en redemande.', 'Tu as obtenu un liquide bleu qui ne sert à rien mais qui fait très sérieux. Tu le vends comme remède.'], ko: ['Ton alambic explose. Tes sourcils aussi.', 'Une fumée jaune a envahi la rue. Le guet est venu poser des questions.'] });
OJ('o_reliques', 11000, ['Marchand de reliques', 'Marchande de reliques'], 600, 1520, { age: 16 }, { mis: ['Dénicher une relique', 'Les fidèles paient cher les os des saints'], ic: 'cross', pool: ['d_prepuce', 'd_plume', 'd_clou', 'd_graal', 'd_tete'], jail: .05, jailT: 'Ton os de saint Martin était un os de poulet. Le bailli n\'a pas apprécié.',
  ok: ['Tu vends un orteil de saint Pierre à une abbaye. C\'est le sixième de l\'année. Il avait beaucoup d\'orteils.', 'Un morceau du manteau de saint Martin, tissé la semaine dernière. Un pèlerin pleure de joie en le payant.'], ko: ['Un moine reconnaît « ton » fémur de saint Louis : c\'est celui de son âne.', 'Des brigands t\'ont volé tes reliques sur la route de Compostelle. Ils vont avoir des surprises.'] });
OJ('o_avocat_betes', 14000, ['Avocat des animaux', 'Avocate des animaux'], 1250, 1750, { age: 22, lit: 1 }, { mis: ['Défendre un animal au tribunal', 'Cochons, rats, charançons : tout le monde a droit à un procès'], ic: 'paw', pool: ['d_cochon', 'd_rats', 'd_charancons', 'd_sauterelles'],
  ok: ['Tu obtiens l\'acquittement d\'un âne accusé de complicité. Il était sous l\'influence de son maître.', 'Ta plaidoirie pour un coq qui chantait trop tôt fait pleurer le tribunal. Il est relaxé.'], ko: ['Ton client, un cochon, mange une pièce du dossier en pleine audience. Condamné.', 'Le chien que tu défendais a mordu le juge. Ça n\'a pas aidé.'] });
OJ('o_carto', 16000, ['Cartographe des grandes découvertes', 'Cartographe des grandes découvertes'], 1480, 1700, { age: 20, lit: 1 }, { mis: ['Embarquer pour cartographier l\'inconnu', 'Des mois en mer, et des blancs à remplir sur la carte'], ic: 'boat', pool: ['d_monde', 'd_magellan', 'd_patagons', 'd_eldorado', 'd_australie'], die: .035, dieT: () => 'dans un naufrage au large d\'une côte que personne n\'avait encore dessinée. La tienne non plus, du coup.',
  ok: ['Tu rapportes la carte d\'une côte inconnue. Le roi la fait recopier en grand pour son salon.', 'Tu dessines un archipel, des poissons volants et un monstre marin (pour faire joli). La carte se vend très bien.'], ko: ['Le scorbut : tes dents se déchaussent. Tu as rapporté la carte, mais plus de molaires.', 'L\'équipage s\'est mutiné. Tu as passé six mois sur une île à dessiner des cocotiers.'] });
OJ('o_licorne', 15000, ['Marchand de cornes de licorne', 'Marchande de cornes de licorne'], 1400, 1750, { age: 18 }, { mis: ['Vendre une corne de licorne à un prince', 'Un antipoison miraculeux, paraît-il'], ic: 'gem', pool: ['d_narval', 'd_bezoard', 'd_mandragore'], jail: .04, jailT: 'Ta corne de licorne était une défense de vache sculptée. Le prince a porté plainte.',
  ok: ['Un prince italien achète ta corne de licorne pour tremper dans son vin. Il est très content, et toujours vivant.', 'Tu vends de la poudre de corne de licorne au gramme. Un pharmacien t\'en commande dix kilos.'], ko: ['Ton client a été empoisonné malgré ta corne. Sa veuve veut te voir.', 'Un concurrent vend des cornes plus longues que les tiennes. La guerre des licornes commence.'] });
OJ('o_curio', 12000, ['Montreur de curiosités', 'Montreuse de curiosités'], 1600, 1850, { age: 18 }, { mis: ['Acquérir une curiosité', 'Pour ton cabinet des merveilles'], ic: 'eye', pool: ['d_sirene', 'd_dodo', 'd_croco', 'd_os_geant'],
  ok: ['Un œuf d\'autruche gravé et un tatou empaillé : les visiteurs paient double.', 'Un savant visite ton cabinet et prend des notes. Il te cite dans un livre, avec une faute à ton nom.'], ko: ['Ton « œuf de dragon » a éclos : c\'était un œuf d\'oie. Les visiteurs ont ri.', 'Les mites ont mangé ton ours empaillé. Il ne reste que le regard.'] });
OJ('o_porte_coton', 30000, ['Porte-coton du roi', 'Porte-coton de la reine'], 1600, 1789, { age: 18, wealth: 2 }, { mis: ['Assister le souverain à la chaise percée', 'La charge la plus intime de la cour'], ic: 'crown', pool: ['d_fistule', 'd_chaise', 'd_masque'],
  ok: ['Le souverain te confie ses soucis de digestion et de politique étrangère. Tu sais tout.', 'Ta discrétion est remarquée : le roi te donne une pension. Tu ne veux pas savoir pourquoi.'], ko: ['Tu as éternué au mauvais moment. Toute la cour en parle.', 'Le coton était trop rêche. Disgrâce d\'une semaine.'] });
OJ('o_aeronaute', 15000, ['Aéronaute', 'Aéronaute'], 1783, 1900, { age: 18, minH: 40 }, { mis: ['Monter en ballon', 'De l\'air chaud, du courage et un panier en osier'], ic: 'plane', pool: ['d_mouton', 'd_manche', 'd_nuages'], die: .04, dieT: () => 'quand ton ballon a pris feu à trois cents mètres d\'altitude. Les premiers aéronautes savaient que ça pouvait arriver.',
  ok: ['Envol devant une foule immense, atterrissage dans un champ de choux. Les paysans croient voir un démon et te jettent des fourches. Succès.', 'Tu montes plus haut que tous tes rivaux. Tu as très froid, mais tu es dans les journaux.'], ko: ['Le vent t\'emporte trois départements plus loin. Tu rentres en charrette.', 'Ton ballon se dégonfle au-dessus d\'un étang. Tu sais nager, heureusement.'] });
OJ('o_deterreur', 9000, ['Déterreur de cadavres pour les médecins', 'Déterreuse de cadavres pour les médecins'], 1700, 1850, { age: 18 }, { mis: ['Déterrer un cadavre frais', 'Les écoles de médecine paient cash'], ic: 'skull', pool: ['d_byrne', 'd_dents', 'd_vivant'], jail: .1, jailT: 'Le gardien du cimetière t\'a pris la pelle à la main. Les juges n\'aiment pas les déterreurs.',
  ok: ['Un cadavre bien frais livré à la faculté avant l\'aube. Le professeur te paie sans poser de questions.', 'Tu revends même les dents du défunt à un dentiste. Rien ne se perd.'], ko: ['Le cercueil était piégé avec un fusil. La famille avait prévu le coup. Tu t\'es jeté·e à terre juste à temps.', 'Tu t\'es trompé·e de tombe : c\'était celle du chien du maire.'] });
OJ('o_ratier', 7000, ['Chasseur de rats des égouts', 'Chasseuse de rats des égouts'], 1800, 1950, { age: 14 }, { mis: ['Descendre dans les égouts', 'Des rats, de la boue, et parfois des trésors'], ic: 'paw', pool: ['d_catacombes', 'd_roi_rats', 'd_bague'],
  ok: ['Trois cents rats dans la nuit, payés à la queue. Tu rentres riche et tu sens très mauvais.', 'Ton fox-terrier bat le record du quartier. Tu le présentes au concours de ratiers.'], ko: ['La crue t\'emporte dans le collecteur. Tu ressors dans la Seine, avec une anguille dans la poche.', 'Un rat gros comme un chat t\'a mordu le mollet. La fièvre dure une semaine.'] });
OJ('o_photomort', 14000, ['Photographe post-mortem', 'Photographe post-mortem'], 1840, 1920, { age: 18 }, { mis: ['Photographier un défunt', 'Le dernier portrait de famille'], ic: 'frame', pool: ['d_fantome', 'd_pose'],
  ok: ['Le défunt a l\'air si naturel sur la photo que sa veuve lui parle encore.', 'Une famille entière pose autour de l\'aïeul disparu. Le seul qui n\'a pas bougé pendant la pose, c\'est lui.'], ko: ['Le défunt a glissé pendant la pose. Photo floue, famille en larmes, client perdu.', 'Le magnésium a mis le feu aux rideaux de la chambre mortuaire.'] });
OJ('o_archeo', 24000, ['Archéologue aventurier', 'Archéologue aventurière'], 1850, 2300, { age: 22, lit: 1, minS: 55 }, { mis: ['Fouiller un site antique', 'Pinceau, chapeau et fouet (pour le style)'], ic: 'key', pool: ['d_troie', 'd_venus', 'd_toutankh', 'd_malediction', 'd_lascaux', 'd_terracotta'], die: .015, dieT: () => 'écrasé·e par le plafond d\'une tombe que tu venais d\'ouvrir. Les journaux ont parlé de malédiction.',
  ok: ['Des tessons de poterie, une pièce de monnaie et une sandale : ta campagne de fouilles est un succès.', 'Tu publies un article sur un mur de pierres. Trois collègues le contestent. C\'est le métier.'], ko: ['Six mois à creuser pour trouver un parking des années 50.', 'Les pillards sont passés avant toi. Ils ont laissé un mot.'] });
OJ('o_canon', 18000, ['Homme-canon', 'Femme-canon'], 1877, 2300, { age: 18, minH: 55 }, { mis: ['Te faire tirer au canon', 'Le clou du spectacle'], ic: 'bolt', pool: ['d_record', 'd_filet'], die: .025, dieT: () => 'en ratant le filet de quelques mètres, devant un public qui a d\'abord cru que ça faisait partie du numéro.',
  ok: ['Boum, vol plané, filet. Le chapiteau se lève pour t\'applaudir.', 'Tu traverses le chapiteau en saluant. Les enfants veulent tous devenir des boulets de canon.'], ko: ['Pas assez de poudre : tu sors du canon à deux à l\'heure et tu tombes devant le public.', 'Atterrissage sur le bord du filet. Clavicule cassée, mais sourire maintenu.'] });
OJ('o_medium', 10000, ['Médium spirite', 'Médium spirite'], 1850, 1950, { age: 18 }, { mis: ['Organiser une séance de spiritisme', 'Guéridon, chandelles et voix d\'outre-tombe'], ic: 'moon', pool: ['d_tables', 'd_ectoplasme', 'd_magicien'],
  ok: ['L\'esprit du grand-père révèle où est caché le testament. Il était dans le tiroir. La famille paie double.', 'Un ministre vient en secret consulter Napoléon par ton intermédiaire. Napoléon conseille la prudence.'], ko: ['Ton complice sous la table a éternué. Séance gâchée, réputation aussi.', 'Un sceptique allume la lumière en pleine transe. Tu tenais le guéridon avec ton genou.'] });
OJ('o_ovni', 22000, ['Enquêteur OVNI', 'Enquêtrice OVNI'], 1947, 2300, { age: 21 }, { mis: ['Enquêter sur une observation', 'La vérité est ailleurs (mais pas loin)'], ic: 'eye', pool: ['d_roswell', 'd_valensole', 'd_cergy', 'd_crop', 'd_lanternes'],
  ok: ['C\'était Vénus. C\'est toujours Vénus. Tu rédiges un rapport de quarante pages.', 'Des traces dans un champ : un tracteur, conclus-tu. Le fermier est déçu, il voulait passer à la télé.'], ko: ['Tu as passé trois nuits à filmer un réverbère qui clignotait.', 'Un témoin t\'a fait venir pour te vendre une assurance-vie.'] });
OJ('o_cascadeur', 32000, ['Cascadeur', 'Cascadeuse'], 1910, 2300, { age: 18, minH: 60 }, { mis: ['Tourner une cascade', 'Tomber, brûler, sauter : la doublure prend les coups'], ic: 'film', pool: ['d_cascade', 'd_chute'], die: .02, dieT: () => 'pendant le tournage d\'une cascade en voiture. Le film t\'est dédié, en tout petit, au générique.',
  ok: ['Tu sautes d\'un hélicoptère dans un lac. Une seule prise. Le réalisateur pleure de joie.', 'Tu te fais renverser par une voiture douze fois dans la journée. Bonne journée de travail.'], ko: ['La rampe était mal fixée. Trois côtes cassées et la scène est coupée au montage.', 'Tu as pris feu un peu plus longtemps que prévu. Plus de sourcils.'] });
OJ('o_toboggan', 24000, ['Testeur de toboggans', 'Testeuse de toboggans'], 1980, 2300, { age: 18 }, { mis: ['Tester un nouveau toboggan aquatique', 'Quelqu\'un doit bien le faire en premier'], ic: 'drop', pool: ['d_tob', 'd_bouchon'],
  ok: ['Vitesse, virages, éclaboussures : tu valides le toboggan avec une note de 17/20.', 'Tu glisses quarante fois dans la journée. Tu es la personne la plus heureuse du parc.'], ko: ['Un joint mal poli t\'a écorché le dos sur dix mètres. Toboggan refusé, dos aussi.', 'Tu es resté·e coincé·e au milieu du tube pendant vingt minutes. Il a fallu ouvrir l\'eau à fond.'] });
OJ('o_croquettes', 26000, ['Goûteur de croquettes pour chiens', 'Goûteuse de croquettes pour chiens'], 1960, 2300, { age: 18 }, { mis: ['Goûter une nouvelle recette', 'Croquer, mâcher, noter, recracher'], ic: 'paw', pool: ['d_saumon', 'd_patee'],
  ok: ['La recette bœuf-carottes obtient ta validation. Ton chien est d\'accord.', 'Tu détectes un excès de sel dans la nouvelle gamme. Des milliers de chiens te remercient.'], ko: ['Croquettes au poisson périmé. Ta journée de travail s\'est terminée aux toilettes.', 'Tu as avalé au lieu de recracher. Trois kilos de croquettes. Ne refais jamais ça.'] });
OJ('o_cobaye', 15000, ['Cobaye pour essais cliniques', 'Cobaye pour essais cliniques'], 1960, 2300, { age: 18 }, { mis: ['Tester un nouveau médicament', 'Payé pour servir la science'], ic: 'pill', pool: ['d_uv', 'd_placebo', 'd_cheveux'], hurt: 8,
  ok: ['Trois semaines nourri·e, logé·e, piqué·e. Tu repars avec un chèque et un léger tic à l\'œil.', 'Aucun effet secondaire. Juste une envie inexplicable de manger des cornichons.'], ko: ['Effets secondaires : migraines, nausées et un hoquet de trois jours.', 'Tu as fait une réaction allergique spectaculaire. Ta photo est dans une revue médicale.'] });
OJ('o_tornade', 28000, ['Chasseur de tornades', 'Chasseuse de tornades'], 1950, 2300, { age: 21 }, { mis: ['Foncer vers une tornade', 'Là où tout le monde fuit, toi, tu accélères'], ic: 'car', pool: ['d_vache', 'd_oeil', 'd_grele'], die: .025, dieT: () => 'aspiré·e par une tornade avec ta voiture et ta caméra. La vidéo a été retrouvée. Elle est spectaculaire.',
  ok: ['Des images incroyables d\'un entonnoir de nuages. Elles passent à la télé du monde entier.', 'Tu installes tes capteurs pile sur la trajectoire. Les météorologues t\'adorent.'], ko: ['Tu as poursuivi un orage pendant 600 km pour voir trois gouttes.', 'La grêle a détruit ton pare-brise, ton toit et ton moral.'] });
OJ('o_golf', 30000, ['Plongeur de balles de golf', 'Plongeuse de balles de golf'], 1970, 2300, { age: 18 }, { mis: ['Plonger dans un lac de golf', 'Des milliers de balles dorment dans la vase'], ic: 'ball', pool: ['d_alligator', 'd_alliance', 'd_club'], die: .008, dieT: () => 'au fond d\'un lac de golf, la combinaison prise dans les racines. Les golfeurs ont continué à jouer.',
  ok: ['Quatre mille balles remontées dans la journée, revendues comme neuves. Le golf, c\'est rentable.', 'Tu ressors avec des balles, un téléphone et des clés de voiture. Le golfeur te donne un pourboire.'], ko: ['Eau trouble, sangsues et zéro balle. Mauvaise plongée.', 'Un golfeur a tapé en plein sur ta tête au moment où tu ressortais.'] });
OJ('o_asteroide', 70000, ['Mineur d\'astéroïdes', 'Mineuse d\'astéroïdes'], 2060, 2300, { age: 22, minH: 60, deg: 2 }, { mis: ['Forer un astéroïde', 'Six mois dans l\'espace, payé·e à la tonne'], ic: 'spark', pool: ['d_platine', 'd_bacterie', 'd_sonde'], die: .02, dieT: () => 'quand ta combinaison s\'est déchirée sur un éclat de roche, très loin de tout.',
  ok: ['Quatre cents tonnes de nickel livrées en orbite. Prime de rendement.', 'Ton astéroïde contient de l\'eau gelée : de quoi boire, et de quoi faire du carburant.'], ko: ['Ta foreuse est tombée en panne au milieu du vide intersidéral. Six mois à jouer aux cartes.', 'L\'astéroïde tournait trop vite. Tu as vomi dans ton casque.'] });
OJ('o_mammouth', 40000, ['Soigneur de mammouths ressuscités', 'Soigneuse de mammouths ressuscités'], 2045, 2300, { age: 20, deg: 2 }, { mis: ['Soigner les bêtes ressuscitées', 'Mammouths, dodos et autres revenants'], ic: 'paw', pool: ['d_mammouth', 'd_dodo2', 'd_smilodon'], die: .01, dieT: () => 'piétiné·e par un mammouth qui avait mal digéré ses pastèques.',
  ok: ['Ton mammouth a fait ses premiers pas dans la neige artificielle. Le monde entier regarde.', 'Tu as appris à un bébé mammouth à jouer avec un ballon. Les visiteurs paient double.'], ko: ['Le mammouth s\'est assis sur ta voiture.', 'Un dodo t\'a picoré la main. Il est moins bête qu\'on le dit.'] });
/* Les métiers déjà existants qui deviennent « insolites » */
ODD.goutteur = { mis: ['Goûter les plats du souverain', 'Le poison rôde dans les cuisines'], ic: 'glass', pool: ['d_poison', 'd_aquatofana', 'd_chocolat'], die: .03, dieT: () => 'après une cuillère de potage destiné au roi. Le roi, lui, va très bien.',
  ok: ['Faisan, pâté, crème : rien d\'empoisonné. Juste trop de beurre.', 'Rien à signaler. Le roi mange enfin chaud, pour une fois.'], ko: ['Une indigestion de truffes. Tu as passé la nuit plié·e en deux.', 'Tu as goûté le vin trop souvent pendant le dîner. Le roi a remarqué.'] };
ODD.astro = { mis: ['Partir en mission spatiale', 'Fusée, apesanteur et lyophilisé'], ic: 'spark', pool: ['d_terre', 'd_toilettes', 'd_lune'], die: .01, dieT: () => 'pendant une sortie dans l\'espace, au-dessus de l\'océan Pacifique. Ta photo est sur tous les écrans.',
  ok: ['Six mois en orbite, deux cents expériences et un bon bronzage aux rayons cosmiques.', 'Tu réussis une sortie dans l\'espace pour réparer un panneau solaire. Tu salues la Terre.'], ko: ['Mal de l\'espace pendant toute la mission. Tu as vomi en apesanteur. Tout le monde s\'en souvient.', 'Ta mission est annulée au dernier moment pour une histoire de joint.'] };
JOBS.forEach(j => { if (ODD[j.id]) j.odd = 1; });

/* ---------- L'inventeur et les grandes inventions qui font avancer le monde ---------- */
OJ('o_inv_pre', 1500, ['Bricoleur de génie du clan', 'Bricoleuse de génie du clan'], null, -3001, { age: 12, minS: 55 }, { inv: 1 });
OJ('o_inv_ant', 9000, ['Mécanicien de génie', 'Mécanicienne de génie'], -3000, 475, { age: 18, minS: 60 }, { inv: 1 });
OJ('o_inv_moy', 7000, ['Inventeur (un peu sorcier)', 'Inventrice (un peu sorcière)'], 476, 1491, { age: 18, minS: 60 }, { inv: 1 });
OJ('o_inv_ren', 14000, ['Ingénieur à la Léonard', 'Ingénieure à la Léonard'], 1492, 1642, { age: 18, minS: 65 }, { inv: 1 });
OJ('o_inv', 22000, ['Inventeur', 'Inventrice'], 1643, 2034, { age: 18, minS: 65 }, { inv: 1 });
OJ('o_inv_fut', 60000, ['Savant fou', 'Savante folle'], 2035, 2300, { age: 20, minS: 70 }, { inv: 1 });
const invJobFor = y => JOBS.find(j => ODD[j.id] && ODD[j.id].inv && avail(j, y));
const INV = {
  prehist: { big: 'l\'écriture', small: ['i_aiguille', 'i_propulseur', 'i_roue'], t: 'Tu graves des petits traits sur une tablette d\'argile pour compter les chèvres du clan. Sans le vouloir, tu viens d\'inventer l\'écriture : la Préhistoire est finie, l\'Histoire commence.', buy: 'au chef d\'un clan voisin' },
  antiq: { big: 'la machine à vapeur', small: ['i_automate', 'i_odometre', 'i_distrib'], t: 'Ta boule de bronze qui tourne sous la vapeur devient un vrai moteur. Les moulins tournent seuls, les galères avancent sans rameurs, les esclaves se révoltent : l\'Antiquité s\'effondre bien plus vite que prévu.', buy: 'à un riche sénateur' },
  moyen: { big: 'l\'imprimerie', small: ['i_lunettes', 'i_horloge', 'i_brouette'], t: 'Des caractères en plomb, une presse à vin détournée, de l\'encre grasse : tu imprimes cent livres pendant qu\'un moine en copie une page. Le savoir déborde des monastères et le Moyen Âge se termine en avance.', buy: 'à l\'évêque, qui veut le garder pour lui' },
  renais: { big: 'la lunette astronomique', small: ['i_scaphandre', 'i_crayon', 'i_parachute'], t: 'Deux verres polis dans un tube : tu vois les montagnes de la Lune et les satellites de Jupiter. La Terre n\'est plus le centre du monde, et le monde entre dans l\'âge de la raison avec des décennies d\'avance.', buy: 'à l\'amiral de la flotte, pour espionner l\'ennemi' },
  ancien: { big: 'la guillotine', small: ['i_parapluie', 'i_pascaline', 'i_paratonnerre'], t: 'Une machine à couper les têtes « rapide et égalitaire ». Le peuple trouve l\'idée géniale, le roi beaucoup moins. La Révolution éclate en avance.', buy: 'au bourreau de Paris' },
  revol: { big: 'la locomotive à vapeur', small: ['i_conserve', 'i_tirebouchon', 'i_jacquard'], t: 'Une chaudière sur roues qui tire dix wagons à la vitesse d\'un cheval au galop. Les campagnes se vident, les usines poussent partout : le XIXe siècle arrive à toute vapeur.', buy: 'à l\'armée' },
  xix: { big: 'l\'ampoule électrique', small: ['i_photo', 'i_braille', 'i_velo'], t: 'Un filament de bambou carbonisé dans une ampoule de verre : la lumière, sans flamme. Paris s\'illumine, les usines tournent la nuit, la Belle Époque commence en avance.', buy: 'à un riche industriel américain' },
  belle: { big: 'l\'aéroplane', small: ['i_cinema', 'i_aspirateur', 'i_soutien'], t: 'Ton plus-lourd-que-l\'air décolle, vole deux cents mètres et atterrit dans une haie. Les états-majors adorent. Le monde se précipite vers la guerre plus vite que prévu.', buy: 'à l\'état-major' },
  guerres: { big: 'le transistor', small: ['i_stylo', 'i_frigo', 'i_lavelinge'], t: 'Un petit bout de cristal qui remplace les lampes énormes des radios. Les machines rétrécissent, la guerre finit plus vite, et les Trente Glorieuses arrivent avec leurs transistors.', buy: 'aux services secrets' },
  glorieuses: { big: 'le micro-ordinateur', small: ['i_bikini', 'i_cocotte', 'i_carte'], t: 'Un ordinateur qui tient sur un bureau, au lieu d\'une pièce entière. Tout le monde en veut un. Le monde bascule dans l\'ère informatique avec des années d\'avance.', buy: 'à une grande entreprise d\'informatique' },
  fin20: { big: 'le smartphone', small: ['i_minitel', 'i_postit', 'i_walkman'], t: 'Un téléphone sans fil, avec écran tactile, appareil photo et internet. Plus personne ne regarde personne. L\'ère numérique commence en avance.', buy: 'à un géant des télécoms' },
  num: { big: 'l\'intelligence artificielle générale', small: ['i_trottinette', 'i_perche', 'i_appli'], t: 'Une IA qui fait tout : tes impôts, tes devoirs, tes déclarations d\'amour. Elle accélère la science de cinquante ans. Le futur arrive avant l\'heure.', buy: 'à un fonds d\'investissement' },
  futur: { big: 'la machine à remonter le temps', small: ['i_teleport', 'i_pizza3d', 'i_chat'], t: '', buy: 'à l\'Agence de régulation temporelle' }
};
const invNow = (y = yearNow()) => INV[eraOf(y).id];
const nextEra = (y = yearNow()) => ERAS[ERAS.indexOf(eraOf(y)) + 1] || null;

/* ---------- Le voyage dans le temps ---------- */
const timeTravelOK = () => !!((S.disc && S.disc.tt) || (S.p.job && S.p.job.id === 'o_chrono'));
OJ('o_chrono', 90000, ['Agent temporel', 'Agente temporelle'], 2070, 2300, { age: 22, deg: 3, minS: 65, minH: 55 }, { chrono: 1 });
const T_MISS = [
  { id: 'lascaux', y: -17000, d: 'c_qr', t: 'Un touriste temporel a tagué un QR code sur les parois de Lascaux. Si des archéologues le trouvent en 1940, c\'est la fin du tourisme temporel.' },
  { id: 'alesia', y: -52, d: 'c_selfie', t: 'Un voyageur vend des lunettes de soleil et des jumelles aux Gaulois assiégés à Alésia. Vercingétorix est très intéressé.' },
  { id: 'marignan', y: 1515, d: 'c_smartphone', t: 'Un touriste a oublié son smartphone sur le champ de bataille de Marignan. Un lansquenet essaie de le manger.' },
  { id: 'versailles', y: 1682, d: 'c_wifi', t: 'Quelqu\'un a installé le wifi à Versailles. Le roi regarde des vidéos de chats au lieu de gouverner.' },
  { id: 'bastille', y: 1789, d: 'c_pierre', t: 'Un influenceur du futur fait un live depuis la prise de la Bastille et demande aux émeutiers de s\'abonner.' },
  { id: 'expo', y: 1900, d: 'c_robot', t: 'Un voyageur expose un robot aspirateur à l\'Exposition universelle de Paris. Le jury veut lui donner la médaille d\'or.' },
  { id: 'joconde', y: 1911, d: 'c_joconde', t: 'La Joconde vient d\'être volée au Louvre. Officiellement par un vitrier italien. En vrai, par un collectionneur de l\'an 2240.' },
  { id: 'titanic', y: 1912, d: 'c_menu', t: 'Un voyageur veut prévenir le capitaine du Titanic. Ça créerait un paradoxe énorme, et pas de film en 1997.' },
  { id: 'lune', y: 1969, d: 'c_canette', t: 'Quelqu\'un a laissé une canette de soda sur la Lune juste avant l\'arrivée d\'Apollo 11. Il faut la ramasser avant le premier pas.' },
  { id: 'an2000', y: 1999, d: 'c_disquette', t: 'Un pirate du futur veut provoquer le vrai bug de l\'an 2000. Les informaticiens de 1999 n\'attendaient que ça.' },
  { id: 'crypto', y: 2009, d: 'c_bitcoin', t: 'Un touriste de l\'an 2240 essaie d\'acheter des cryptomonnaies en 2009 pour devenir milliardaire. C\'est formellement interdit.' }
];
const ARRIVE = { prehist: 'Des chasseurs vêtus de peaux te regardent comme un mammouth qui parle.', antiq: 'Un légionnaire te demande si tu es un dieu ou un Barbare. Tu réponds « touriste ».', moyen: 'Un moine fait le signe de croix et court chercher le curé.', renais: 'Un peintre veut absolument faire ton portrait, « pour l\'étrangeté ».', ancien: 'Une marquise te trouve « d\'un exotisme délicieux » et t\'invite à souper.', revol: 'Un sans-culotte te demande ton certificat de civisme. Tu n\'en as pas.', xix: 'Un sergent de ville te demande tes papiers. Ils sont datés du mauvais siècle.', belle: 'Un passant te propose un verre d\'absinthe pour te remettre.', guerres: 'Tu tombes en pleine période de guerre. Bonne idée.', glorieuses: 'Tout le monde fume, partout, même chez le médecin.', fin20: 'Un Minitel clignote dans un coin. Personne ne remarque ton arrivée.', num: 'Tout le monde regarde son téléphone. Personne ne remarque ton arrivée.', futur: 'Un robot te souhaite la bienvenue et te facture la taxe carbone de ton voyage.' };

/* ---------- Le grand basculement : faire changer le monde d'année ---------- */
function shiftPlace(dep, newY) {
  const p = S.p; let cc = p.country;
  if (!COUNTRIES[cc] || !reachable(cc, newY)) cc = 'FR';
  if (cc !== p.country) { p.country = cc; if (!p.lived.includes(cc)) p.lived.push(cc); }
  if (cc === 'FR' && FR_ON(newY)) { const f = (dep && frPick(newY, null, dep)) || frPick(newY); if (f) { p.city = f.n; p.dep = f.d; p.depOf = f.n; } }
  else { const L = placeInfo(cc, newY).cities; if (!L.includes(p.city)) p.city = pick(L); p.dep = null; p.depOf = null; }
  p.visa = null; p.permit = p.cits.includes(cc) ? null : { type: 'famille', long: true };
}
/* mode 'leap' : le monde fait un bond en avant (tu ne vieillis pas, tu gardes tout) · 'jump' : tu changes d'époque, seul ou en famille */
function worldShift(newY, mode, o = {}) {
  const p = S.p, oldY = S.date.y, Dc = discState(), lines = [];
  if (newY === 0) newY = 1;
  /* le pouvoir et les organisations ne suivent pas (on clôt les mandats avant de changer d'année) */
  if (p.pol) { if (p.pol.off && typeof endOffice === 'function') endOffice(true); Object.assign(p.pol, { off: null, cand: null, party: null, partyN: null, bloc: null, perso: null, cumul: null, loc: null, inelig: null, cote: null, prk: 0 }); }
  const dep0 = p.country === 'FR' && FR_ON(oldY) ? frDepOf(p) : null;
  S.date.y = newY;
  /* l'Histoire repart de zéro si on remonte le temps */
  if (newY < oldY && S.hist) for (const h of HISTORY) if (h.y >= newY && S.hist[h.id]) delete S.hist[h.id];
  shiftPlace(dep0, newY);
  S.realm = null; S.alt = null; S.altReg = null; S.gov = null; S.coup = null; p.royal = null;
  if (p.gang) { lines.push(`${p.gang.name} reste dans son époque`); p.gang = null; }
  p.deal = null; p.mil = null; p.side = null;
  if (p.sport) { lines.push('ta carrière sportive s\'arrête là'); p.sport = null; }
  if (p.school) p.school = p.age < 18 ? enrollByAge(p, newY) : null;
  S.queue = []; S.shop = null;
  if (p.art) { p.art.ctr = null; p.art.mec = null; p.art.rome = 0; if (mode === 'jump') { p.art.rank = 0; p.art.rankN = null; } if (!artOpen(p.art.d, newY)) { p.art.ret = 1; lines.push(`ton art (${ART[p.art.d].n.toLowerCase()}) n'existe pas encore ici`); } else if (p.art.g && !avail(artGenre(), newY)) { const g = MGENRES.find(x => avail(x, newY)); if (g) p.art.g = g.id; } }
  if (mode === 'jump') {
    const fam = o.fam ? p.rels.filter(r => r.alive && ['spouse', 'lover', 'kid', 'pet'].includes(r.type)) : [];
    const left = p.rels.filter(r => r.alive && !fam.includes(r) && ['parent', 'sib', 'spouse', 'lover', 'kid'].includes(r.type)).length;
    p.rels = fam;
    if (left) lines.push(`${left} proche${left > 1 ? 's' : ''} ${left > 1 ? 'restent' : 'reste'} dans ton ancienne époque`);
    if (p.assets.length) lines.push('tes biens restent derrière toi');
    p.assets = []; p.home = 'loc';
    if ((p.cos || []).length) { lines.push('tes entreprises restent dans ton ancienne époque'); p.cos = []; }
    if (p.job) { lines.push(p.job.id === 'o_chrono' ? 'l\'Agence temporelle te raye de ses effectifs' : `adieu ton poste ${dePoste(p.job.title)}`); p.job = null; }
    if (p.money > 0) { const m = Math.round(p.money * .5); lines.push(`ton argent, changé en or chez un antiquaire, ne vaut plus que ${fmt(m)}`); p.money = m; } else p.money = 0;
    p.dirty = 0; p.record = 0; p.recordList = []; p.sursis = null; p.bracelet = 0; p.crim = null;
    if (p.noble || p.terre) { p.noble = null; p.terre = null; p.flags.noble = 0; }
    p.hon = null; p.retired = false; p.pension = 0;
    p.flags.tj = (p.flags.tj || 0) + 1; Dc.jumps = (Dc.jumps || 0) + 1;
  } else {
    if (p.job && ODD[p.job.id] && ODD[p.job.id].inv) { const nj = invJobFor(newY); if (nj) { p.job.id = nj.id; p.job.title = jobTitle(nj); p.job.salary = Math.round(nj.s * C().sal * (1 + p.job.yrs * .02) / 100) * 100; } }
    else if (p.job) { const d = jobDef(p.job.id, 'job'); if (d && !avail(d, newY)) { lines.push(`ton métier ${dePoste(p.job.title)} n'existe plus`); p.job = null; } }
    Dc.leaps.push({ from: oldY, to: newY, n: o.inv, who: `${p.first} ${p.last}` });
    p.flags.leap = 1;
  }
  S.log.push({ a: p.age, y: newY, l: [] });
  return lines;
}
/* L'Histoire que tu as sautée */
function skippedHist(a, b, cc) { const L = HISTORY.filter(h => h.t && h.y > a && h.y < b && histCC(h, cc) && h.tone === 'big'); return L.length <= 3 ? L : [L[0], L[Math.floor(L.length / 2)], L[L.length - 1]]; }
const histShort = h => h.t.split(/(?<=[.!?…])\s/)[0].replace(/^[^:]{0,40}\d{3,4}\s*:\s*/, '').replace(/[.!?…\s]+$/, '').replace(/^(La|Le|Les|Un|Une|Des|L')(?=[\s'])/, m => m.toLowerCase());
const nf = n => Math.round(n).toLocaleString('fr-FR');
const dePoste = t => (/^[aeiouyéèêâîôh]/i.test(t) ? 'd\'' : 'de ') + lc1(t);

/* ---------- Actions ---------- */
function oddDef(id = S.p.job && S.p.job.id) { return id ? ODD[id] || null : null; }
const isInv = () => !!(oddDef() && oddDef().inv);
function oddActions() {
  const p = S.p, j = p.job, D = oddDef(), o = oddSt(), L = [];
  if (!D) return L;
  if (D.inv) {
    const I = invNow(), nx = nextEra();
    L.push({ n: `Travailler sur ${I.big}`, d: `Ta grande invention (${o.prog} %)${nx ? ' : de quoi faire basculer le monde dans l\'époque suivante' : ''}`, ic: 'gear', run: () => invWork() });
    L.push({ n: 'Bricoler une petite invention', d: 'Pour la gloire, l\'argent et le carnet', ic: 'bolt', run: () => invSmall() });
    L.push({ n: 'Chercher un mécène', d: 'De l\'argent pour avancer plus vite', ic: 'coin', run: () => invPatron() });
  } else if (D.chrono) {
    L.push({ n: 'Partir en mission temporelle', d: 'Réparer les bêtises des touristes du temps', ic: 'hourglass', run: () => chronoMission() });
  } else {
    L.push({ n: D.mis[0], d: D.mis[1], ic: D.ic, danger: D.die >= .03 ? 1 : 0, run: () => oddMission() });
  }
  if (discCount() >= 3) L.push({ n: yearNow() < 1450 ? 'Raconter tes découvertes à la taverne' : yearNow() < 1950 ? 'Publier le récit de tes découvertes' : 'Raconter tes découvertes à la télé', d: `${discCount()} découvertes au carnet`, ic: 'book', run: () => oddTell() });
  return L;
}
function oddMission() {
  const p = S.p, j = p.job, D = oddDef(), o = oddSt();
  if (!D || !D.pool) return ['Tu n\'exerces plus ce métier.', 'x'];
  if (lim('odd_mis', 2)) return ['Tu as assez risqué ta peau cette année. Repos.', 'x'];
  o.n++; o.xp = clamp(o.xp + rnd(3, 7)); fx({ happy: 2 });
  if (D.die && chance(D.die * (1.2 - luck()) * (1 - o.xp / 250))) { die(fv(D.dieT).replace(/·e/g, G('', 'e'))); return ['…', 'x']; }
  if (D.jail && chance(D.jail * (1 - luck()))) return arrest(rnd(1, 3), D.jailT);
  const fr = fragTry(); if (fr) return fr;
  if (chance(.24 + o.xp / 250 + (p.st.smarts - 50) / 400 + luck() * .2)) { const d = nextDisc(D.pool); if (d) return found(d); }
  if (chance(.62 + luck() * .2)) { const m = Math.round(j.salary * rnd(4, 12) / 100); fx({ money: m, happy: 3 }); j.perf = clamp(j.perf + 5); return [`${pick(D.ok)} (+${fmt(m)})`.replace(/·e/g, G('', 'e')), 'g']; }
  fx({ happy: -4, health: -(D.hurt || rnd(1, 5)) }); j.perf = clamp(j.perf - 3);
  return [pick(D.ko).replace(/·e/g, G('', 'e')), 'b'];
}
function nextDisc(pool, y = yearNow()) { const L = pool.map(id => DISC_BY[id]).filter(d => d && !discHas(d.id) && avail(d, y)); return L.length ? pick(L) : null; }
function found(d, extra) {
  const p = S.p, Dc = discState();
  Dc.f[d.id] = { y: yearNow(), who: `${p.first} ${p.last}` };
  const m = d.val ? Math.round(d.val * polPay() * (.7 + R() * .6) / 10) * 10 : 0;
  if (m) fx({ money: m }); p.fame = clamp((p.fame || 0) + d.fame);
  if (p.odd) p.odd.xp = clamp(p.odd.xp + 4);
  return [`Découverte : ${d.n}. ${fv(d.t)}${m ? ` Ta trouvaille te rapporte ${fmt(m)}.` : ''}${extra ? ' ' + extra : ''} Carnet : ${discCount()}/${DISC.length}.`, 'big'];
}
/* Les trois fragments du Chronoscope peuvent surgir de n'importe quelle trouvaille */
const FRAGS = ['f_aiguille', 'f_ressort', 'f_cristal'];
function fragTry(base = .045) {
  const Dc = discState(), p = S.p;
  if (Dc.frag >= 3 || Dc.tt || !chance(base + (oddSt().xp >= 40 ? .02 : 0))) return null;
  const d = DISC_BY[FRAGS[Dc.frag]]; Dc.frag++;
  if (Dc.frag === 1 && !p.flags.agence) { p.flags.agence = 1; queue('odd_agence'); }
  if (Dc.frag === 3) queue('odd_chronoscope');
  return found(d, Dc.frag < 3 ? `(Fragment ${Dc.frag} sur 3. Tes descendants pourront continuer la quête.)` : '');
}
function oddTell() {
  const p = S.p, n = discCount(), y = yearNow();
  if (lim('odd_tell', 1)) return ['Ton public connaît déjà toutes tes histoires par cœur. Reviens l\'an prochain.', 'x'];
  const m = Math.round(n * rnd(150, 400) * polPay() / 10) * 10; fx({ money: m, happy: 4 }); p.fame = clamp((p.fame || 0) + Math.min(6, 1 + n / 8));
  return [y < 1450 ? `Toute la taverne t'écoute raconter tes ${n} découvertes. On te paie à boire, et même un peu plus : ${fmt(m)}.` : y < 1950 ? `Ton récit, « Mes ${n} découvertes », se vend dans toutes les librairies. Droits d'auteur : ${fmt(m)}.` : `Tu racontes tes ${n} découvertes sur un plateau télé. L'animateur ne t'écoute pas, mais le public adore. Cachet : ${fmt(m)}.`, 'g'];
}
/* L'atelier de l'inventeur */
function invWork() {
  const p = S.p, o = oddSt(), y = yearNow(), I = invNow();
  if (!isInv()) return ['Tu n\'as plus d\'atelier.', 'x'];
  if (o.prog >= 100) { queue('odd_eureka'); return ['', 'q']; }
  if (lim('inv_work', 3)) return ['Ton cerveau surchauffe. Même les génies dorment.', 'x'];
  o.xp = clamp(o.xp + 2);
  if (chance(.08 - o.xp / 2000)) { fx({ health: -rnd(8, 18), happy: -5 }); o.prog = Math.max(0, o.prog - rnd(5, 15)); return [pick(['Ton atelier explose. Tu n\'as plus de sourcils, et une partie de tes plans a brûlé.', 'Ton prototype prend feu. Les pompiers (ou les voisins avec des seaux) éteignent l\'incendie.']), 'b']; }
  if (y >= 1000 && y < 1700 && chance(.035)) { if (chance(.25)) { die(`sur le bûcher, ${G('accusé', 'accusée')} de sorcellerie à cause de ta machine qui faisait de la fumée bleue. Tes plans ont brûlé avec toi.`); return ['…', 'x']; } return arrest(rnd(1, 2), 'Tes machines bizarres font peur : on t\'accuse de sorcellerie.'); }
  const g = Math.max(2, Math.round(rnd(4, 10) + (p.st.smarts - 55) / 8 + o.xp / 20)); o.prog = Math.min(100, o.prog + g);
  if (o.prog >= 100) { queue('odd_eureka'); return ['', 'q']; }
  return [pick([`Tu avances sur ${I.big} : ${o.prog} %. Tes croquis couvrent les murs.`, `Une nuit blanche de calculs et de bricolage : ${I.big} est à ${o.prog} %.`, `Un prototype qui marche presque. ${cap1(I.big)} : ${o.prog} %.`]), 'g'];
}
function invSmall() {
  const p = S.p, o = oddSt(), I = invNow();
  if (!isInv()) return ['Tu n\'as plus d\'atelier.', 'x'];
  if (lim('inv_small', 1)) return ['Une petite invention par an, sinon on ne te prend plus au sérieux.', 'x'];
  o.xp = clamp(o.xp + 3);
  const fr = fragTry(.03); if (fr) return fr;
  if (chance(.38 + o.xp / 200 + (p.st.smarts - 50) / 300)) { const d = nextDisc(I.small); if (d) return found(d); }
  if (chance(.5)) { const m = Math.round(p.job.salary * rnd(3, 10) / 100); fx({ money: m }); return [pick([`Tu inventes un ${pick(['casse-noix automatique', 'gratte-dos à manivelle', 'réveil qui jette de l\'eau', 'chausse-pied télescopique'])}. Ça se vend un peu : ${fmt(m)}.`]), 'g']; }
  fx({ happy: -4 }); return [pick(['Ton invention ne marche pas. Tu prétends que c\'est de l\'art.', 'Quelqu\'un a déjà inventé la même chose, en mieux.', 'Ton prototype s\'est cassé devant les investisseurs.']), 'b'];
}
function invPatron() {
  const p = S.p, o = oddSt(), y = yearNow();
  if (!isInv()) return ['Tu n\'as plus d\'atelier.', 'x'];
  if (lim('inv_patron', 1)) return ['Tes mécènes potentiels ne répondent plus à tes lettres. L\'an prochain, peut-être.', 'x'];
  if (chance(.3 + (p.fame || 0) / 200 + (hid('charm') - 50) / 300)) { const m = Math.round(rnd(5, 20) * 1000 * polPay() / 10) * 10, g = rnd(8, 15); fx({ money: m }); o.prog = Math.min(100, o.prog + g); return [`${y < 1500 ? 'Un riche seigneur' : y < 1900 ? 'Un banquier excentrique' : 'Un investisseur en baskets'} croit en toi : ${fmt(m)} et de quoi avancer (+${g} %).`, 'g']; }
  return [pick(['Le mécène a ri pendant toute ta présentation. Puis il est parti.', 'On te répond que « les machines, c\'est pour les fous ». Tu prends ça comme un compliment.']), 'b'];
}
/* L'agent temporel */
function chronoMission() {
  const o = oddSt();
  if (!(S.p.job && S.p.job.id === 'o_chrono')) return ['Tu ne travailles plus pour l\'Agence.', 'x'];
  if (lim('chrono_mis', 2)) return ['L\'Agence limite les sauts à deux par an. Ton corps te remercie.', 'x'];
  const L = T_MISS.filter(m => !discHas(m.d) && m.y !== yearNow()), M = pick(L.length ? L : T_MISS);
  o.mt = (o.mt || 0) + 1;
  queue('odd_mission', { m: M.id }); return ['', 'q'];
}
/* Le voyage dans le temps (machine, Chronoscope, ou désertion de l'Agence) */
function landYear(e) { const a = Math.max(e.from, -20000), b = Math.min(e.to, 2150); let y = rnd(a, b); if (y === 0) y = 1; return y; }
function travelMenu() {
  const cur = eraOf();
  return ERAS.filter(e => e !== cur).map(e => ({ n: e.n, d: `${yearLabel(Math.max(e.from, -20000), 0)} – ${yearLabel(Math.min(e.to, 2150), 0)} · ${e.blurb}`, ic: e.ic, run: () => {
    const p = S.p;
    if (isRoyal()) return ['Un membre de la famille royale ne quitte pas son époque.', 'x'];
    if (p.prison) return ['Pas de voyage dans le temps depuis une cellule.', 'x'];
    if (lim('tt', 1)) return ['La machine doit recharger. Un voyage par an, pas plus.', 'x'];
    queue('odd_depart', { y: landYear(e) }); return ['', 'q'];
  } }));
}
function jumpTo(y, fam) {
  const p = S.p, old = yearNow(), lines = worldShift(y, 'jump', { fam }), e = eraOf(y);
  return [`Un éclair bleu, une odeur de chaussette brûlée, et te voilà ${aArt(p.city)}, en ${yearLabel(y)}. ${ARRIVE[e.id]}${lines.length ? ' Au passage : ' + lines.join(', ') + '.' : ''} ${y < old ? 'Tu connais la suite de l\'Histoire. Eux, non.' : 'Tu as raté pas mal d\'épisodes.'}`, 'big'];
}

/* ---------- L'année insolite ---------- */
function oddYear() {
  const p = S.p, D = oddDef(), Dc = S.disc;
  if (S.dead) return;
  if (D) { const o = oddSt(); o.xp = clamp(o.xp + 1); if (D.inv && o.prog < 100) o.prog = Math.min(99, o.prog + rnd(0, 3)); }
  if (!p.flags.agence && !isRoyal() && p.age >= 20 && p.age <= 55 && !(p.job && p.job.id === 'o_chrono') && discCount() >= 6 && chance(.15)) { p.flags.agence = 1; queue('odd_agence'); }
  if (Dc && Dc.frag >= 3 && !Dc.tt && !S.queue.some(q => q.id === 'odd_chronoscope')) queue('odd_chronoscope');
}

/* ---------- Événements ---------- */
ev({ id: 'odd_eureka', title: 'Eurêka !', keep: 1,
  t: () => { const I = invNow(), nx = nextEra(); return nx ? `Ça y est : ${I.big} fonctionne. Tu le sais, cette invention va changer le monde. Si tu la révèles, l'Histoire va s'emballer et le monde basculera directement dans l'époque suivante : ${nx.n}.` : 'Ça y est : ta machine à remonter le temps fonctionne. La cabine ronronne, le tableau de bord affiche des dates, et ça sent la chaussette brûlée.'; },
  c: [
    [() => nextEra() ? 'Révéler ton invention au monde' : 'Allumer la machine', s => {
      const p = s.p, o = oddSt(), I = invNow(), nx = nextEra(), y = yearNow();
      o.prog = 0; p.fame = clamp((p.fame || 0) + 20); fx({ happy: 15 });
      if (!nx) { const Dc = discState(); Dc.tt = { how: 'machine', y }; return found(DISC_BY.c_machine, 'Tu peux maintenant voyager dans le temps : Activités, puis Voyages. Tes descendants aussi.'); }
      const to = nx.from + rnd(0, 3), sk = skippedHist(y, to, p.country), m = Math.round(rnd(20, 60) * 1000 * polPay() / 10) * 10;
      const lines = worldShift(to, 'leap', { inv: I.big }); fx({ money: m });
      const miss = sk.length ? ` Dans la foulée, l'Histoire s'emballe : ${sk.map(h => `${histShort(h)} (${yearLabel(h.y, 0)})`).join(' ; ')}…` : '';
      return [`${I.t} Le monde fait un bond de ${nf(to - y)} ans : te voilà en ${yearLabel(to)}, ${aArt(p.city)}, en pleine époque « ${nx.n} ». Tu n'as pas vieilli d'un jour, les autres non plus, mais tout a changé autour de vous.${miss} Les brevets te rapportent ${fmt(m)}.${lines.length ? ' Au passage : ' + lines.join(', ') + '.' : ''}`, 'big'];
    }],
    [() => `La vendre en secret ${invNow().buy}`, s => { const o = oddSt(), m = Math.round(rnd(40, 120) * 1000 * polPay() / 10) * 10; o.prog = 35; fx({ money: m, happy: 4 }); return [`Contre ${fmt(m)} et ta promesse de silence, ton invention disparaît dans un coffre. Le monde ne saura rien, ton banquier si.`, 'g']; }],
    ['Tout détruire : le monde n\'est pas prêt', s => { const o = oddSt(); o.prog = 0; fx({ happy: -10 }); s.p.fame = clamp((s.p.fame || 0) + 2); return ['Tu brûles tes plans un soir de pluie. Personne ne saura jamais. Tu dors mal pendant des années.', 'n']; }]
  ] });
ev({ id: 'odd_agence', title: 'Un inconnu en combinaison argentée', if: s => !isRoyal(),
  t: () => `Un inconnu en combinaison argentée t'aborde. Il parle avec un drôle d'accent, regarde sa montre toutes les dix secondes et sait tout de toi. Il vient de l'Agence de régulation temporelle, an 2187. « Vos découvertes nous intéressent. Nous recrutons. »`,
  c: [
    ['Rejoindre l\'Agence', s => { const p = s.p, d = JOBS.find(j => j.id === 'o_chrono'); if (p.job) say(`Tu quittes ton poste de ${p.job.title} sans prévenir personne.`, 'n', 'Taf'); p.job = { id: 'o_chrono', title: jobTitle(d), salary: Math.round(d.s * C().sal * .6 / 100) * 100, perf: 55, yrs: 0, lvl: 0, lvlYrs: 0, cat: 'divers' }; p.school = null; return [`Tu signes un contrat de quatre cents pages sans le lire. Te voilà ${lc1(p.job.title)}, payé${G('', 'e')} « en monnaie de ton époque » : ${fmt(p.job.salary)} par an. Ta première mission t'attend.`, 'big']; }, s => !s.p.prison],
    ['Lui demander les numéros du loto', s => { const m = Math.round(rnd(3, 9) * 100000 * polPay() / 10) * 10; if (chance(.15)) { fx({ money: m, happy: 20 }); return [`Il soupire et te glisse six numéros. Ils sortent tous. Tu gagnes ${fmt(m)}. L'Agence va lui retirer son badge.`, 'big']; } return ['Il te donne six numéros. Aucun ne sort. Il s\'était trompé de tirage, ou de siècle.', 'n']; }, () => yearNow() >= 1976],
    ['Lui demander ce que l\'avenir te réserve', s => { const y = yearNow(), h = HISTORY.find(x => x.t && x.y > y && histCC(x, s.p.country)); return [h ? `Il hésite, puis lâche : « En ${yearLabel(h.y)}, ${histShort(h)}. » Puis il disparaît dans un éclair bleu.` : 'Il te répond : « Vous ne voulez pas savoir. » Puis il disparaît dans un éclair bleu.', 'n']; }, () => yearNow() < 1976],
    ['Appeler à l\'aide', () => ['Il disparaît dans un éclair bleu avant que quiconque arrive. Personne ne te croit. On te regarde bizarrement pendant des semaines.', 'n']]
  ] });
ev({ id: 'odd_chronoscope', title: 'Le Chronoscope', keep: 1,
  t: () => 'Les trois morceaux s\'emboîtent avec un déclic : l\'aiguille, le ressort et le cristal forment une petite boîte en métal qui affiche des dates et vibre doucement. Le Chronoscope. Avec ça, ta famille peut voyager dans le temps.',
  c: [
    ['L\'essayer', s => { const Dc = discState(); Dc.tt = Dc.tt || { how: 'chronoscope', y: yearNow() }; fx({ happy: 10 }); return ['Tu tournes la molette d\'un cran : ta tasse de café disparaît et réapparaît froide. Ça marche. Pour voyager : Activités, puis Voyages.', 'big']; }],
    ['Le cacher au grenier', s => { const Dc = discState(); Dc.tt = Dc.tt || { how: 'chronoscope', y: yearNow() }; return ['Tu le caches au grenier, dans une boîte à chaussures. Il est là quand tu voudras t\'en servir : Activités, puis Voyages.', 'n']; }]
  ] });
ev({ id: 'odd_depart', title: 'Voyage dans le temps', keep: 1,
  t: (s, c) => { const e = eraOf(c.y); return `Destination : ${yearLabel(c.y)} (${e.n}). ${e.blurb} Attention : tes biens restent ici, ton argent sera changé à perte, et tes proches ne viennent que si tu les emmènes.`; },
  c: [
    [() => G('Partir seul', 'Partir seule'), (s, c) => jumpTo(c.y, false)],
    ['Emmener ta famille', (s, c) => jumpTo(c.y, true), s => s.p.rels.some(r => r.alive && ['spouse', 'lover', 'kid'].includes(r.type))],
    ['Finalement, rester', () => ['Tu ranges la machine. Le présent, c\'est bien aussi.', 'n']]
  ] });
ev({ id: 'odd_mission', title: 'Mission temporelle', keep: 1,
  t: (s, c) => { const M = T_MISS.find(m => m.id === c.m); return `Destination : ${yearLabel(M.y)}. ${M.t}`; },
  c: [
    ['Régler ça discrètement', (s, c) => {
      const p = s.p, o = oddSt(), M = T_MISS.find(m => m.id === c.m), j = p.job;
      if (chance(.45 + o.xp / 200 + (p.st.smarts - 50) / 200 + luck() * .2)) { o.xp = clamp(o.xp + 6); if (j) j.perf = clamp(j.perf + 8); const m = j ? Math.round(j.salary * rnd(8, 15) / 100) : 0; fx({ money: m, happy: 5 }); return chance(.6) && !discHas(M.d) ? found(DISC_BY[M.d], `Mission accomplie, prime de ${fmt(m)}.`) : [`Mission accomplie en ${yearLabel(M.y)}, sans laisser de trace. Prime : ${fmt(m)}.`, 'g']; }
      if (j) j.perf = clamp(j.perf - 10); fx({ happy: -5 }); return [`Tu as été ${G('repéré', 'repérée')}. Les historiens parleront longtemps de « l'énigme de ${yearLabel(M.y)} », un personnage en combinaison argentée sur une gravure d'époque.`, 'b'];
    }],
    ['Profiter du voyage', (s, c) => {
      const p = s.p, M = T_MISS.find(m => m.id === c.m);
      if (chance(.1)) { const lines = worldShift(M.y, 'jump', { fam: false }); return [`Tu as trop traîné : la fenêtre de retour s'est refermée. Te voilà ${G('coincé', 'coincée')} pour toujours en ${yearLabel(M.y)}, ${aArt(p.city)}. ${ARRIVE[eraOf(M.y).id]}${lines.length ? ' Au passage : ' + lines.join(', ') + '.' : ''}`, 'big']; }
      fx({ happy: 10 }); return !discHas(M.d) ? found(DISC_BY[M.d], 'Tu as pris ton temps, et des souvenirs.') : [`Tu visites ${yearLabel(M.y)} en touriste, la mission bâclée. C'était génial.`, 'g'];
    }],
    ['Changer l\'Histoire au passage', (s, c) => {
      const p = s.p, M = T_MISS.find(m => m.id === c.m), x = R();
      if (x < .05) { die(`${G('effacé', 'effacée')} de l'existence par un paradoxe temporel, en ${yearLabel(M.y)}. Personne ne se souvient de toi, sauf ce journal.`); return ['…', 'x']; }
      if (x < .3) { const N = namesFor(p.country, yearNow()), nf = pick(p.gender === 'F' ? N.f : N.m), was = p.first; if (nf !== was) { p.first = nf; return [`Tu reviens dans un présent légèrement différent : tout le monde t'appelle ${nf}. Sur ton passeport aussi. ${was}, c'est fini.`, 'n']; } }
      if (x < .55) { const m = Math.round(rnd(5, 30) * 10000 * polPay() / 10) * 10; fx({ money: m }); return [`Tu as parié sur l'issue d'un événement dont tu connaissais le résultat. Gain : ${fmt(m)}. L'Agence n'a rien vu. Pour l'instant.`, 'g']; }
      if (x < .75) { fx({ health: -25 }); return ['Ton arrière-grand-père a failli ne jamais rencontrer ton arrière-grand-mère. Tu as commencé à devenir transparent, puis tu as tout réparé de justesse. Tu restes un peu pâle.'.replace('transparent', G('transparent', 'transparente')), 'b']; }
      if (x < .9) { p.fame = clamp((p.fame || 0) + 6); return [`Les manuels d'histoire mentionnent désormais un mystérieux personnage en combinaison argentée en ${yearLabel(M.y)}. C'est toi.`, 'g']; }
      if (p.job && p.job.id === 'o_chrono') { p.job = null; return ['L\'Agence te renvoie pour faute grave : paradoxe de classe 3. Ton badge se désintègre dans ta poche.', 'b']; }
      return ['Rien ne semble avoir changé. Sauf la couleur du ciel, un tout petit peu.', 'n'];
    }]
  ] });

/* ---------- Activité « Voyager dans le temps » ---------- */
ACTIVITIES.push({ id: 'timetravel', cat: 'voyage', ic: 'hourglass', n: 'Voyager dans le temps', d: () => S.p.job && S.p.job.id === 'o_chrono' ? 'Déserter l\'Agence et refaire ta vie à une autre époque' : S.disc && S.disc.tt && S.disc.tt.how === 'machine' ? 'Avec la machine familiale' : 'Avec le Chronoscope de la famille', w: 'free', ok: p => p.age >= 16, why: () => 'Dès 16 ans', menu: () => travelMenu(), tt: 1 });
