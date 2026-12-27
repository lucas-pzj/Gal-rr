/* ===== GALÈRE v6.21 — Les mondes au sérieux (4/4) : profondeur et ton épique.
   Plus d'actualités et de petites scènes dans chaque monde, un grand arc en quatre chapitres par monde (héros,
   sorciers, Aldaron, galaxie), un rival et un mentor qui te suivent toute ta vie, et une fin de vie qui raconte ta légende. ===== */

const r48W = () => S && ['hero', 'magie', 'fantasy', 'space', 'apo', 'pirate'].includes(S.uni) ? S.uni : '';

/* ---------- Plus d'actualités ---------- */
R37_NEWS[1].push('Actualité : un fermier du Cantal affirme que sa vache vole. Les experts sont dépêchés. La vache refuse de commenter.', 'Actualité : premier procès pour « usage abusif de super-force » dans un bal de village. Le prévenu a soulevé l\'orchestre.');
R37_NEWS[2].push('Actualité : une marque de céréales signe un héros pour sa boîte. Les ventes triplent. Le héros ne mange que des œufs.', 'Actualité : la Ligue Hexagonale inaugure un musée. On peut y voir le premier costume de Titan. Il sent encore.');
R37_NEWS[3].push('Actualité : un héros et un vilain se battent dans un parking souterrain. Les automobilistes klaxonnent pour qu\'ils libèrent la sortie.', 'Actualité : une mairie installe des panneaux « Zone sans combat ». Ils sont détruits le soir même, dans un combat.');
R37_NEWS[4].push('Actualité : un bracelet de recensement a été retrouvé sur un pigeon. Le pigeon est entendu par la police.', 'Actualité : la Résistance des Masques a repeint en doré toutes les caméras de surveillance de Lyon. Personne n\'a rien vu, forcément.');
R37_NEWS[5].push('Actualité : la première crèche pour bébés métahumains ouvre ses portes. Les plafonds sont rembourrés.', 'Actualité : un héros à la retraite ouvre une boulangerie. Il pétrit avec la super-force. Le pain est très, très compact.');
R40_NEWS[0].push('L\'Écho du Chaudron : une sorcière de Carnac a transformé son percepteur en crapaud. Le Conseil des Arcanes rappelle que « ce n\'est pas une manière de payer ses impôts ».', 'L\'Écho du Chaudron : grande pénurie de bave de limace. Les potions de beauté sont en rupture.', 'L\'Écho du Chaudron : un korrigan a gagné un procès contre un géant. Il a fallu une échelle pour lui remettre le verdict.');
R40_NEWS[1].push('L\'Écho du Chaudron : un sorcier a ensorcelé son téléphone Sans-Don. Il ne sonne plus, il chante. Le Bureau des Arcanes enquête.', 'L\'Écho du Chaudron : la finale de la Volée a été interrompue par une nuée de mouettes enchantées. Personne ne sait qui les a envoyées.', 'L\'Écho du Chaudron : la Banque des Korrigans augmente ses frais. Les korrigans disent que c\'est « la crise de l\'or ».');
R40_NEWS[2].push('L\'Écho du Chaudron : un sortilège d\'invisibilité a été retrouvé dans une appli de filtres Sans-Don. Le développeur est convoqué.', 'L\'Écho du Chaudron : record de fréquentation à Brocéliande. Les Sans-Don croient venir pour la randonnée.', 'L\'Écho du Chaudron : un dragon s\'est endormi sur un parking de supermarché. On a dit aux Sans-Don que c\'était une installation artistique.');
R39_NEWS[1].push('Infos galactiques : un droïde réclame le droit de vote. Le Sénat repousse la décision. Le droïde, lui, a déjà fait campagne.', 'Infos galactiques : un festival de musique sur Thalassa s\'est fini sous l\'eau. C\'était prévu. Pas pour tout le monde.');
R39_NEWS[2].push('Infos impériales : l\'Empereur a fait repeindre une lune entière à son effigie. Les marées sont perturbées.', 'Infos impériales : une chorale de rebelles chante l\'hymne impérial avec de mauvaises paroles. Personne n\'ose les arrêter : c\'est très bien chanté.');
R39_NEWS[3].push('Infos de guerre : un croiseur s\'est rendu à un vaisseau de livraison de pizzas. Le livreur a été décoré.', 'Infos de guerre : les deux camps ont signé une trêve de trois heures pour un match de holo-ballon. Le match a fini en bataille.');
R46_NEWS.push('Crieur public : le roi de Valcorne a perdu sa couronne dans un puits. Les plongeurs halfelins sont mobilisés.', 'Crieur public : les orcs des Terres Brûlées ouvrent leur première école. Le cours principal s\'appelle « crier ».', 'Crieur public : un elfe de Sylvaë a dit « bonjour » à un nain. Les deux royaumes étudient l\'incident.', 'Crieur public : Port-Franc vend désormais des cartes du monde. Elles sont fausses, mais très jolies.', 'Crieur public : on a retrouvé un griffon dans la chambre du Doge. Le Doge dit qu\'il ne sait pas comment il est arrivé là.');

/* ---------- Les petites scènes de vie ---------- */
const R48_SCENES = {
  pirate: ['Un perroquet s\'est posé sur ta fenêtre et t\'a insulté en espagnol. Tu as répondu. Il a eu le dernier mot.', 'Ce matin, la mer est si transparente qu\'on voit les poissons depuis le quai. Les enfants plongent pour les attraper.', 'Le vieux du port raconte pour la centième fois comment il a perdu sa jambe. Ce n\'est jamais la même version.', 'Tu as gagné un tonneau de rhum aux dés. Tu as perdu le tonneau le lendemain, aux dés aussi.'],
  apo: ['Le vieux du camp a réparé une radio. Elle capte une seule station, qui passe une seule chanson. Tout le monde danse quand même.', 'Un vautour s\'est posé sur ton toit et te regarde manger. Tu lui jettes un os. Vous êtes amis, maintenant.', 'Tu as trouvé une paire de chaussures à ta taille. Toutes les deux du pied gauche. Tu les portes quand même.', 'Un gamin du camp a trouvé une balle de tennis. Tout le camp joue au foot jusqu\'à la nuit.'],
  hero: ['Ton voisin du dessus s\'entraîne à voler. Tu l\'entends tomber dans l\'escalier tous les samedis matin.', 'Au supermarché, la caissière lit dans les pensées. Elle te conseille de reprendre des légumes.', 'Ta boulangère a un pouvoir : elle sait toujours quand tu vas passer. Ta baguette t\'attend, chaude.', 'Le facteur de ton quartier se téléporte. Il est toujours en retard quand même.'],
  magie: ['Ton balai fait un drôle de bruit le matin. Le réparateur dit qu\'il est « juste vieux ». Comme toi.', 'Ta théière s\'est mise à chanter des chansons paillardes. Personne ne sait qui lui a appris.', 'Un hibou se trompe d\'adresse et t\'apporte les factures de ton voisin. Tu les lui rapportes. Il ne te remercie pas.', 'Ton miroir commente ta tenue chaque matin. Aujourd\'hui, il a dit « courageux ».'],
  fantasy: ['Un troubadour chante sous ta fenêtre. Il s\'est trompé de maison, mais tu le laisses finir.', 'Ton voisin nain t\'apprend à trinquer correctement. Tu te réveilles le lendemain avec une barbe dessinée au charbon.', 'Un marchand ambulant te vend une « potion de jeunesse ». C\'est du jus de pomme. Il était très bon.', 'Un dragon passe très haut dans le ciel. Tout le village s\'arrête de respirer, puis reprend sa journée.'],
  space: ['Ton droïde ménager fait la grève. Il réclame des pauses et un nom. Tu l\'appelles Gérard.', 'La gravité de ton quartier a sauté pendant une heure. Tout le monde a dîné au plafond.', 'Ton voisin collectionne des cailloux de quarante planètes. Il te les présente un par un, avec leur prénom.', 'Le soleil artificiel de la station s\'est éteint trois minutes. Les enfants ont vu les étoiles pour la première fois.']
};

/* ---------- Les grands arcs ---------- */
const R48_ARC = {
  pirate: { n: 'Le Galion des Âmes', ch: [
    { t: 'Une bouteille s\'échoue à tes pieds. Dedans, un message signé d\'un capitaine mort il y a cent ans : « Le Galion des Âmes dort sous la Lune Rouge. Celui qui le trouve libère les noyés. »', c: [['Garder le message', 1, 'Tu ranges le message dans ta chemise. La nuit, tu entends des voix mouillées murmurer ton nom.'], ['Le jeter à la mer', 0, 'Tu rejettes la bouteille. Le lendemain matin, elle est de nouveau à tes pieds. Sèche.']] },
    { t: 'Un vieux cartographe aveugle de Tortuga dit connaître le chemin : il faut passer le Triangle des Murmures, là où les boussoles deviennent folles. Il demande à venir.', c: [['L\'emmener', 1, 'Le vieux guide ton navire les yeux fermés, en écoutant le vent. Les boussoles tournent comme des toupies. Lui ne se trompe jamais.'], ['Lui voler sa carte', 0, 'Tu voles sa carte et tu pars seul·e. La carte est en braille. Tu passes des semaines à tâtonner.']] },
    { t: 'Sous la Lune Rouge, le Galion des Âmes remonte des profondeurs, couvert de coquillages. À bord, des centaines de marins noyés te regardent sans bouger. Ils attendent quelque chose.', c: [['Monter à bord', 1, 'Tu montes à bord. Les noyés s\'écartent pour te laisser passer. Au fond de la cale, un coffre et une clé rouillée t\'attendent.'], ['Tirer un coup de canon', 0, 'Le boulet traverse le galion sans rien toucher. Les noyés tournent la tête vers toi, tous en même temps. Tu as froid jusqu\'aux os.']] },
    { t: 'Dans le coffre : l\'or de cent naufrages, et le cœur du capitaine maudit, qui bat encore. Les noyés murmurent : « Libère-nous. » Le capitaine murmure : « Prends l\'or. »', fin: 1, c: [['Libérer les âmes', 'Tu plonges le cœur dans la mer. Le galion se désagrège en lumière, et les âmes des noyés montent vers le ciel en chantant. Depuis, les marins des Caraïbes te saluent quand ils te croisent.', 'Tu plonges le cœur dans la mer, mais seules quelques âmes s\'envolent. Les autres te regardent, tristes. Tu as fait ce que tu as pu.'],
      ['Prendre l\'or', 'Tu remplis ton navire d\'or. Le galion replonge avec ses noyés. Tu es la personne la plus riche des Caraïbes. Parfois, la nuit, tu entends frapper sous la coque.', 'Tu prends l\'or. Le galion t\'emporte avec lui sous la mer. On te retrouve trois jours plus tard sur une plage, vivant·e, les poches pleines de sable.'],
      ['Prendre la place du capitaine', 'Tu poses le cœur sur ta poitrine. Tu deviens le capitaine du Galion des Âmes. Tu ne vieillis plus. Tu navigues à jamais. On parle de toi dans toutes les légendes.', 'Le cœur te rejette. Tu te réveilles sur le pont de ton propre navire, les cheveux blancs. Le galion a disparu. Il te reste une clé rouillée.']] }] },
  apo: { n: 'L\'Abri Zéro', ch: [
    { t: 'Sur Radio Cendres, entre deux chansons, une voix répète des coordonnées et une phrase : « L\'Abri Zéro est intact. Il y a de l\'eau. Il y a des graines. » Puis plus rien.', c: [['Noter les coordonnées', 1, 'Tu notes tout sur ton bras au charbon. Tu ne te laves plus ce bras.'], ['Hausser les épaules', 0, 'Une rumeur de plus. Mais la voix revient chaque nuit, et tu n\'arrives plus à dormir.']] },
    { t: 'Les coordonnées mènent au milieu de la Cuvette. Pour traverser, il te faut de l\'eau, un véhicule et de la chance. La Horde Chromée cherche aussi l\'Abri.', c: [['Partir avant la Horde', 1, 'Tu pars de nuit, avec trois bidons d\'eau et un caddie motorisé. Le caddie tient. Toi aussi, à peine.'], ['Proposer à la Horde de faire équipe', 0, 'Le chef de la Horde rit pendant cinq minutes, puis accepte. Tu as maintenant des alliés très bruyants et pas du tout fiables.']] },
    { t: 'Tu trouves la porte de l\'Abri Zéro, enterrée sous le sable. Elle est fermée par un code. À côté, un squelette tient un papier : « Le code, c\'est ma date d\'anniversaire. »', c: [['Fouiller le squelette', 1, 'Dans sa poche, une carte d\'identité d\'avant. Tu tapes la date. La porte s\'ouvre dans un souffle d\'air frais. De l\'air frais. Tu pleures.'], ['Forcer la porte', 0, 'Trois jours de pied-de-biche. La porte cède. Une alarme hurle quelque part au fond.']] },
    { t: 'L\'Abri Zéro est là, devant toi : des graines, des machines à eau, une serre, des livres. De quoi reconstruire le monde. Et la Horde Chromée arrive à l\'horizon.', fin: 1, c: [['Partager l\'Abri avec toutes les Terres', 'Tu envoies le message sur Radio Cendres. Les caravanes arrivent, puis les camps entiers. Un an plus tard, il y a des champs verts autour de l\'Abri. On l\'appelle la Première Ville. Ton nom est gravé sur la porte.', 'Trop de monde arrive en même temps. Bagarres, pillages, chaos. Mais à la fin, quelques graines ont été plantées partout dans les Terres. Ça pousse, doucement.'],
      ['Fermer la porte et garder l\'Abri pour les tiens', 'Tu fermes la porte. Ton camp devient le plus riche des Terres. La Horde s\'y casse les dents. Tes petits-enfants ne sauront jamais ce qu\'est la soif.', 'Tu fermes la porte. La Horde assiège l\'Abri pendant deux ans. Vous survivez, mais vous n\'êtes plus que des gardiens de prison. La vôtre.'],
      ['Vendre le code à la Compagnie des Routes', 'La Compagnie te paie une fortune et transforme l\'Abri en marché géant. Tu deviens riche. L\'eau aussi devient très chère. Tu essaies de ne pas y penser.', 'La Compagnie te paie en capsules de collection. Elles ne valent rien. Tu as vendu l\'avenir des Terres contre des bouchons de bière.']] }] },
  hero: { n: 'L\'Affaire Prométhée', ch: [
    { t: 'Une collègue disparaît du jour au lendemain. Dans son bureau, un dossier marqué « PROMÉTHÉE — POUVOIRS ARTIFICIELS ». Quelqu\'un fabrique des métahumains en secret.', c: [['Garder le dossier', 1, 'Tu caches le dossier sous ton matelas. Tu dors très mal.'], ['Le remettre à la police', 0, 'Le policier lit le titre, pâlit, et te dit de rentrer chez toi. Le dossier disparaît du commissariat le soir même.']] },
    { t: 'Un homme en costume gris t\'attend devant chez toi. « On sait ce que vous savez. » Il te propose un chèque à six chiffres pour oublier.', c: [['Refuser', 1, 'Tu refuses. Il sourit, range son chèque, et dit « Dommage ». Le lendemain, ta voiture n\'a plus de roues.'], ['Accepter le chèque', -1, 'Tu encaisses. Tu achètes des choses. Tu n\'arrives plus à te regarder dans le miroir de la salle de bains.', 1]] },
    { t: 'Ta collègue disparue réapparaît. Elle vole, maintenant. Elle te supplie de l\'aider à libérer les autres cobayes, enfermés sous l\'Institut.', c: [['L\'aider', 1, 'Vous entrez la nuit par les égouts. Vous libérez douze personnes aux pouvoirs instables. L\'une d\'elles fait exploser la sortie. C\'est pratique.'], ['Rester en dehors', 0, 'Tu lui dis que tu as une famille. Elle comprend. Elle s\'envole. Tu ne la reverras pas.']] },
    { t: 'Tout est prêt. Tu as les preuves, les témoins et la peur au ventre. Le patron du projet Prométhée t\'attend sur le toit de la tour du Bureau. Il veut « discuter ».', fin: 1, c: [['Tout balancer à la presse', 'Le scandale explose en une de tous les journaux. Le projet Prométhée est démantelé. Des inconnus t\'arrêtent dans la rue pour te serrer la main. Ton nom entre dans les livres d\'histoire, en petit, mais il y est.', 'Le Bureau étouffe l\'affaire en une nuit. Ta version passe pour un complot de plus. Mais les cobayes sont libres, et ça, personne ne pourra l\'effacer.'],
      ['Monter sur le toit', 'Tu montes. Il parle, longtemps. Tu enregistres tout. Il comprend trop tard. Le lendemain, l\'enregistrement passe en boucle. Il est arrêté en pyjama.', 'Tu montes. Il te propose un pouvoir en échange de ton silence. Tu refuses. Il te pousse. Un ancien cobaye te rattrape à deux mètres du sol. L\'affaire, elle, retombe.'],
      ['Brûler les preuves et partir loin', 'Tu brûles tout dans un bidon, au bord d\'un lac. Tu pars vivre à la campagne. Parfois, une personne qui vole passe au-dessus de ta maison et te fait signe.', 'Tu brûles tout. La nuit, tu rêves des cobayes. Tu ne sauras jamais si tu as bien fait.']] }] },
  magie: { n: 'La Prophétie du Vieux Chêne', ch: [
    { t: 'Le Vieux Chêne de Brocéliande parle pour la première fois depuis cent ans. Il prononce un seul nom : le tien. Puis il ajoute : « … ou presque. »', c: [['Aller l\'interroger', 1, 'Tu passes une nuit au pied du Chêne. Il ne dit plus rien. Tu repars avec une feuille dorée tombée sur ton épaule.'], ['Faire comme si de rien n\'était', 0, 'Tu ignores tout. Les rumeurs, elles, ne t\'ignorent pas.']] },
    { t: 'Des Cendreux te suivent dans la rue. Ils pensent que la prophétie parle de toi. Un soir, l\'un d\'eux te barre la route, baguette levée.', c: [['Te battre', 1, 'Duel rapide. Tu le désarmes avec un sort que tu ne te savais pas capable de lancer. Il s\'enfuit. Tu trembles toute la nuit.'], ['Transplaner au hasard', 0, 'Tu atterris dans un champ de vaches, en Normandie. Les vaches te regardent. Tu es sauf, mais tu sens la vache.']] },
    { t: 'Un vieux korrigan t\'apprend la suite de la prophétie : il faut retrouver la Baguette de Merlinde, perdue au fond du lac de Comper.', c: [['Plonger dans le lac', 1, 'Tu plonges trois fois. La troisième, une main d\'eau te tend la baguette. Elle est tiède, et elle te reconnaît.'], ['Payer un plongeur', 0, 'Le plongeur revient avec une baguette. Tu n\'es pas sûr que ce soit la bonne. Elle sent un peu le poisson.']] },
    { t: 'Le Mage Cendre en personne t\'attend sous le Vieux Chêne, la nuit du solstice. Il veut la baguette, la prophétie et ton avenir. Les Veilleurs sont trop loin.', fin: 1, c: [['L\'affronter', 'Le duel illumine toute la forêt. Ton dernier sort fait éclater sa baguette en mille étincelles. Le Mage Cendre recule dans l\'ombre et disparaît. Le Chêne murmure : « Exactement toi. »', 'Le Mage Cendre est trop fort. Tu tombes. Au dernier moment, le Vieux Chêne referme ses racines sur toi et te cache. Tu survis. Lui aussi.'],
      ['Briser la baguette de Merlinde', 'Tu brises la baguette. Une vague de lumière balaie la forêt. La prophétie s\'efface : plus personne ne te cherchera. Le Mage Cendre hurle de rage, puis s\'en va, désarmé de son grand projet.', 'Tu brises la baguette. Rien ne se passe. Le Mage Cendre éclate de rire, puis s\'ennuie et part. Tu as détruit un trésor pour rien. Ou pour la paix, qui sait.'],
      ['Lui proposer un marché', 'Tu lui proposes de partager la prophétie. Il hésite, puis accepte. Vous signez un pacte au sang. C\'est la première trêve de sa vie. Les Veilleurs ne te le pardonneront jamais, mais la guerre s\'arrête.', 'Il fait semblant d\'accepter, puis te prend la baguette. Les Veilleurs arrivent à temps pour le chasser. On te regarde de travers pendant des années.']] }] },
  fantasy: { n: 'La Couronne Brisée', ch: [
    { t: 'En labourant ton champ, tu déterres un morceau de couronne en or noir. Il est gravé d\'une inscription que personne ne sait lire. Il est chaud au toucher.', c: [['Le garder', 1, 'Tu le caches dans un pot de confiture vide. La nuit, tu rêves d\'un roi sans visage.'], ['Le vendre au marché', 0, 'Un marchand de Port-Franc te l\'achète pour une poignée de pièces. Trois jours plus tard, il revient, pâle, et te le rend gratuitement.']] },
    { t: 'Un vieux mage elfe frappe à ta porte. « C\'est un fragment de la Couronne Brisée. Celui qui la reforme règne sur les cinq royaumes. Les deux autres fragments sont à Grimmholt et dans les Marches. »', c: [['Partir à leur recherche', 1, 'Tu fais ton baluchon. Ta famille pleure. Le mage te donne une carte. Elle est à l\'envers, mais c\'est un début.'], ['Le mettre à la porte', 0, 'Tu claques la porte. Le mage reste devant, très patient. Il est elfe : il a le temps.']] },
    { t: 'Sous la montagne de Grimmholt, un nain garde le deuxième fragment. Il veut bien te le donner… si tu bats son record de lancer de marteau.', c: [['Relever le défi', 1, 'Ton marteau vole, vole, et assomme un bouc à deux cents pas. Record battu. Le nain pleure, puis te serre dans ses bras.'], ['Voler le fragment la nuit', 0, 'Tu voles le fragment. Le nain te maudit sur sept générations. Tes descendants auront des cors aux pieds.']] },
    { t: 'Le dernier fragment est entre tes mains, au cœur des Marches Sauvages. Les trois morceaux vibrent et s\'attirent. Il suffit de les assembler. Les cinq rois ont déjà envoyé leurs armées.', fin: 1, c: [['Porter la Couronne', 'La Couronne se reforme sur ta tête. Les armées s\'agenouillent, une à une. Tu règnes sur Aldaron, et tu promets d\'être un souverain juste. Tu tiens presque toutes tes promesses.', 'La Couronne se reforme et te brûle le front. Tu l\'arraches juste à temps. Les armées repartent, déçues. Tu gardes une cicatrice en forme de couronne.'],
      ['Jeter la Couronne dans le volcan', 'Tu montes au sommet des Terres Brûlées et tu jettes la Couronne dans la lave. Elle hurle en fondant. Les cinq royaumes ne sauront jamais à quoi ils ont échappé. Toi, si.', 'Tu jettes la Couronne. La lave la recrache. Tu la jettes encore. Au troisième essai, ça marche. Les orcs qui regardaient applaudissent poliment.'],
      ['La vendre au Doge de Port-Franc', 'Le Doge te paie une fortune et met la Couronne dans un coffre. Tu deviens riche. Il devient très, très puissant. Ce n\'est plus ton problème. Enfin, tu espères.', 'Le Doge te paie en fausse monnaie. Quand tu t\'en rends compte, il est déjà loin. Tu as vendu le destin du monde pour des jetons de taverne.']] }] },
  space: { n: 'Le Signal', ch: [
    { t: 'Tes instruments captent un signal venu de très loin, au-delà de toutes les cartes. Il se répète toutes les quarante-deux secondes. Personne d\'autre ne semble l\'entendre.', c: [['L\'enregistrer', 1, 'Tu passes trois nuits à l\'enregistrer. Le signal ressemble à une berceuse. Ça te donne des frissons.'], ['Le signaler aux autorités', 0, 'Les autorités te remercient et effacent tes enregistrements. Le signal continue. Tu l\'entends maintenant dans tes rêves.']] },
    { t: 'Tu décodes une partie du signal. C\'est une carte. Elle mène à une planète qui n\'existe dans aucune base de données. Un capitaine contrebandier te propose de t\'y emmener.', c: [['Monter à bord', 1, 'Le vaisseau du contrebandier tient avec du scotch et des prières. Il tient quand même. Cap sur l\'inconnu.'], ['Vendre la carte', 0, 'Tu vends la carte à un collectionneur. Il part avec. Tu ne sauras jamais ce qu\'il y a trouvé.', 1]] },
    { t: 'Sur la planète inconnue, des ruines immenses chantent la même berceuse que le signal. Au centre, une porte ronde, fermée, avec une empreinte de main. Ta main.', c: [['Poser ta main', 1, 'La porte s\'ouvre dans un soupir de poussière. Derrière, des milliers d\'étoiles miniatures flottent dans le noir. Elles se tournent vers toi.'], ['Repartir aussitôt', 0, 'Tu repars. Le signal te suit jusque chez toi. Il est plus triste, maintenant.']] },
    { t: 'Les Anciens, ceux qui ont envoyé le signal, te parlent enfin. Ils ont attendu un million d\'années que quelqu\'un réponde. Ils te demandent ce que la galaxie doit devenir.', fin: 1, c: [['Les présenter au Sénat', 'Tu ramènes les Anciens à la galaxie. Leur savoir guérit des maladies et éteint deux guerres. Ton nom est donné à une étoile. Tu la regardes chaque soir.', 'Le Sénat panique et fait tirer sur leur vaisseau. Les Anciens repartent, déçus. Ils te laissent un cadeau : une petite étoile dans une boîte. Elle éclaire ta cuisine.'],
      ['Partir avec eux', 'Tu pars avec les Anciens vers le bord de l\'univers. Tu envoies un message chaque année à ta famille, toutes les quarante-deux secondes. Ta mère dit que c\'est trop.', 'Tu pars avec eux, puis tu as le mal du pays. Ils te ramènent, très poliment. Tu as vu le bord de l\'univers. Il est un peu décevant.'],
      ['Garder le secret', 'Tu ne dis rien à personne. Les Anciens veillent sur la galaxie en silence, et toi aussi. Parfois, une étoile te fait un clin d\'œil.', 'Tu gardes le secret. Il te ronge. Tu finis par l\'écrire dans un roman. Personne ne te croit. Le roman se vend très bien.']] }] }
};
const r48Arc = () => S.p.arc48;
ev({ id: 'r48_arc', title: 'Le grand récit', if: s => !!(s.p.arc48 && s.p.arc48.w === S.uni),
  t: (s, c) => `${R48_ARC[c.w].n}, chapitre ${c.ch + 1}. ${R48_ARC[c.w].ch[c.ch].t}`,
  c: [0, 1, 2].map(k => [(s, c) => R48_ARC[c.w].ch[c.ch].c[k][0], (s, c) => r48ArcPick(c, k), (s, c) => !!R48_ARC[c.w].ch[c.ch].c[k]]) });
function r48ArcPick(c, k) {
  const p = S.p, A = p.arc48, Ch = R48_ARC[c.w].ch[c.ch], o = Ch.c[k];
  if (!A) return ['…', 'n'];
  if (Ch.fin) {
    A.done = 1; p.flags.r48arc = 1;
    if (chance(.35 + A.sc * .15)) { fx({ happy: 20 }); p.fame = clamp((p.fame || 0) + 12); p.flags.r48legend = c.w; return [o[1], 'big']; }
    fx({ happy: -6 }); return [o[2], 'b'];
  }
  A.sc += o[1]; A.ch++; A.ny = yearNow() + rnd(1, 3);
  if (o[3]) fx({ money: EM(rnd(8000, 20000)) });
  fx({ happy: o[1] > 0 ? 3 : -1 });
  return [o[2], o[1] > 0 ? 'g' : 'n'];
}
function r48ArcYear() {
  const p = S.p, w = r48W(); if (!w || p.age < 16 || p.prison) return;
  const A = p.arc48;
  if (!A) { if (!p.flags.r48arc && chance(.06)) { p.arc48 = { w, ch: 0, sc: 0, ny: yearNow() }; queue('r48_arc', { w, ch: 0 }); } return; }
  if (A.done || A.w !== w || yearNow() < A.ny) return;
  queue('r48_arc', { w, ch: A.ch });
}

/* ---------- Le rival et le mentor ---------- */
const R48_RIV = {
  pirate: [['un gamin du port qui veut toujours avoir le plus gros bateau', 'une gamine du port qui veut toujours avoir le plus gros bateau'], 'Il pille le galion que tu suivais depuis trois jours', 'Il raconte dans toutes les tavernes que tu as peur de l\'eau'],
  apo: [['un gamin de la décharge qui fouille toujours au même endroit que toi', 'une gamine de la décharge qui fouille toujours au même endroit que toi'], 'Il trouve le dernier pneu neuf des Terres, sous ton nez', 'Il pique ta place à la Course des Carcasses'],
  hero: [['un gamin de ton quartier qui veut toujours être le meilleur', 'une gamine de ton quartier qui veut toujours être la meilleure'], 'Il te double dans les sondages de popularité', 'Il sauve un orphelinat pile le jour où tu sauves un bus'],
  magie: [['un sorcier de ta promo, d\'une maison rivale', 'une sorcière de ta promo, d\'une maison rivale'], 'Il publie un sort que tu avais inventé', 'Il gagne la Volée contre ton équipe, d\'un cheveu'],
  fantasy: [['un gamin du village d\'à côté, devenu grand', 'une gamine du village d\'à côté, devenue grande'], 'Il raconte à la taverne avoir tué un dragon. C\'était un lézard', 'Il épouse la personne que tu regardais depuis des années'],
  space: [['un pilote de ta station, arrogant et doué', 'une pilote de ta station, arrogante et douée'], 'Il bat ton record de vitesse dans la ceinture d\'astéroïdes', 'Il décroche le poste de capitaine à ta place']
};
const R48_MEN = {
  pirate: ['un vieux capitaine borgne à la jambe de bois qui tient la taverne', 'Il t\'apprend que la mer ne pardonne rien, mais qu\'elle respecte ceux qui la respectent.'],
  apo: ['une vieille mécano borgne qui a connu l\'Avant', 'Elle t\'apprend que dans les Terres, on ne jette jamais rien, surtout pas l\'espoir.'],
  hero: ['un vieux héros à la retraite, qui boit du thé en lévitant', 'Il t\'apprend que le pouvoir le plus utile, c\'est de savoir quand ne pas s\'en servir.'],
  magie: ['une vieille sorcière qui vit dans un phare', 'Elle t\'apprend que les sorts les plus puissants se lancent à voix basse.'],
  fantasy: ['un vieux chevalier borgne qui tient l\'auberge', 'Il t\'apprend qu\'une épée bien rangée gagne plus de batailles qu\'une épée tirée.'],
  space: ['une vieille navigatrice qui a vu tous les soleils', 'Elle t\'apprend qu\'on ne se perd jamais dans l\'espace : on découvre seulement des endroits imprévus.']
};
function r48Npcs() {
  const p = S.p, w = r48W(); if (!w) return null;
  if (!p.r48) {
    const g1 = chance(.5) ? 'M' : 'F', g2 = { hero: 'M', magie: 'F', fantasy: 'M', space: 'F', apo: 'F', pirate: 'M' }[w], a = npc(g1, p.age, p.age + 2), b = npc(g2, 55, 70);
    p.r48 = { w, riv: { first: a.first, g: g1, sc: 0, rel: 30, met: 0 }, men: { first: b.first, g: g2, age: b.age, alive: 1, met: 0 } };
  }
  return p.r48;
}
const r48He = (g, m, f) => g === 'F' ? f : m;
ev({ id: 'r48_rival', title: 'Ton rival', if: s => !!(s.p.r48 && s.p.r48.w === S.uni),
  init: () => ({ i: rnd(1, 2) }),
  t: (s, c) => { const R = S.p.r48.riv, w = S.p.r48.w, D = R48_RIV[w]; if (!R.met) return `Tu croises pour la première fois ${R.first}, ${D[0][R.g === 'F' ? 1 : 0]}. Le courant ne passe pas. Dès le premier jour, vous vous mesurez du regard. Tu sens que ce n'est que le début.`; const d = R.g === 'F' ? D[c.i].replace(/^Il /, 'Elle ') : D[c.i]; return r48He(R.g, `${R.first}, encore. ${d}. Ça fait ${R.met + 1} fois qu'il croise ta route, et ça t'agace toujours autant.`, `${R.first}, encore. ${d}. Ça fait ${R.met + 1} fois qu'elle croise ta route, et ça t'agace toujours autant.`); },
  c: [['Le défier', () => { const R = S.p.r48.riv; R.met++; if (chance(.45 + S.p.st.smarts / 500 + S.p.st.health / 600)) { R.sc++; fx({ happy: 6 }); return [`Tu l'emportes, devant tout le monde. ${R.first} serre les dents et te félicite du bout des lèvres. Score : ${R.sc} pour toi.`, 'g']; } R.sc--; fx({ happy: -5 }); return [`${R.first} gagne encore. Son sourire te reste en tête pendant des semaines.`, 'b']; }],
    ['Lui tendre la main', () => { const R = S.p.r48.riv; R.met++; R.rel = clamp(R.rel + 15); fx({ happy: 2 }); return [R.rel >= 70 ? r48He(R.g, `Vous prenez un verre. Vous riez de vos vieilles rivalités. ${R.first} te dit que tu l'as toujours poussé à être meilleur. Toi aussi.`, `Vous prenez un verre. Vous riez de vos vieilles rivalités. ${R.first} te dit que tu l'as toujours poussée à être meilleure. Toi aussi.`) : r48He(R.g, `${R.first} regarde ta main, méfiant, puis la serre. C'est un début.`, `${R.first} regarde ta main, méfiante, puis la serre. C'est un début.`), 'n']; }],
    ['L\'ignorer', () => { S.p.r48.riv.met++; return [r48He(S.p.r48.riv.g, 'Tu fais comme s\'il n\'existait pas. C\'est ce qui l\'énerve le plus.', 'Tu fais comme si elle n\'existait pas. C\'est ce qui l\'énerve le plus.'), 'n']; }]] });
ev({ id: 'r48_mentor', title: 'Ton mentor', if: s => !!(s.p.r48 && s.p.r48.w === S.uni && s.p.r48.men.alive),
  t: () => { const M = S.p.r48.men, D = R48_MEN[S.p.r48.w], d = M.g === 'F' ? D[1].replace(/^Il /, 'Elle ') : D[1]; return M.met ? r48He(M.g, `${M.first} t'invite chez lui. Vous parlez jusqu'au bout de la nuit. ${d}`, `${M.first} t'invite chez elle. Vous parlez jusqu'au bout de la nuit. ${d}`) : r48He(M.g, `Tu rencontres ${M.first}, ${D[0]}. Il te regarde longtemps, puis dit : « Toi, tu as besoin qu'on t'apprenne deux ou trois choses. »`, `Tu rencontres ${M.first}, ${D[0]}. Elle te regarde longtemps, puis dit : « Toi, tu as besoin qu'on t'apprenne deux ou trois choses. »`); },
  c: [['Écouter et apprendre', () => { const M = S.p.r48.men; M.met++; fx({ smarts: 3, happy: 4 }); if (S.p.hero) S.p.hero.lvl = clamp(S.p.hero.lvl + 3); if (S.p.mage) S.p.mage.niv = (S.p.mage.niv || 0) + 1; if (S.p.fy) S.p.fy.rep = clamp((S.p.fy.rep || 0) + 3); return [pick(['Tu notes tout dans un carnet. Plus tard, tu comprendras que c\'était la meilleure école de ta vie.', 'Tu écoutes. Tu ne comprends pas tout. Ça viendra.']), 'g']; }],
    ['Faire le malin', () => { const M = S.p.r48.men; M.met++; fx({ happy: -1 }); return [`${M.first} rit. « Tu me rappelles moi, à ton âge. J'étais insupportable. »`, 'n']; }]] });
ev({ id: 'r48_mentor_fin', title: 'Les adieux', if: s => !!(s.p.r48 && s.p.r48.men.alive),
  t: () => { const M = S.p.r48.men; return `${M.first} est très ${r48He(M.g, 'vieux', 'vieille')}, maintenant. ${r48He(M.g, 'Il', 'Elle')} t'a fait appeler. Dans la chambre, il y a une bougie, une tasse de thé froid, et un paquet à ton nom.`; },
  c: [['Rester jusqu\'au bout', () => { const M = S.p.r48.men; M.alive = 0; fx({ happy: -8, money: EM(rnd(2000, 8000)) }); return [`Tu tiens sa main jusqu'au matin. Ses derniers mots sont pour toi : « Ne fais pas les mêmes bêtises que moi. Fais-en des nouvelles. » Dans le paquet, il y a ses économies et une lettre que tu reliras toute ta vie.`, 'big']; }],
    ['Ouvrir le paquet tout de suite', () => { const M = S.p.r48.men; M.alive = 0; fx({ happy: -10, money: EM(rnd(2000, 8000)) }); return [G(`${M.first} rit une dernière fois : « Toujours aussi pressé. » Il y a de l'argent, une lettre, et un dessin de toi, enfant.`, `${M.first} rit une dernière fois : « Toujours aussi pressée. » Il y a de l'argent, une lettre, et un dessin de toi, enfant.`), 'big']; }]] });
ev({ id: 'r48_rival_fin', title: 'Le dernier face-à-face', if: s => !!(s.p.r48 && s.p.r48.w === S.uni),
  t: () => { const R = S.p.r48.riv; return `${R.first} et toi, vous avez vieilli. Vous vous retrouvez par hasard, sur un banc. Toute une vie de rivalité vous regarde. Le score : ${R.sc >= 0 ? R.sc : 0} pour toi, ${R.sc < 0 ? -R.sc : 0} pour ${r48He(R.g, 'lui', 'elle')}.`; },
  c: [['Faire la paix', () => { const R = S.p.r48.riv; R.rel = 100; fx({ happy: 12 }); S.p.flags.r48paix = 1; return [`Vous restez là jusqu'au soir. Vous vous racontez tout. À la fin, ${R.first} te dit : « Sans toi, j'aurais eu une vie bien plus ennuyeuse. » Tu ne trouves rien à répondre de mieux que « Pareil ».`, 'big']; }],
    ['Une dernière partie, pour l\'honneur', () => { const R = S.p.r48.riv; if (chance(.5 + R.sc * .05)) { R.sc++; fx({ happy: 10 }); return ['Vous jouez une dernière partie, aux échecs, à la lutte ou au bras de fer, peu importe. Tu gagnes. Pour de bon. Vous riez comme des enfants.', 'big']; } R.sc--; fx({ happy: 4 }); return [G(`${R.first} gagne la dernière partie. Tu fais semblant d'être fâché. Au fond, tu es content pour ${r48He(R.g, 'lui', 'elle')}.`, `${R.first} gagne la dernière partie. Tu fais semblant d'être fâchée. Au fond, tu es contente pour ${r48He(R.g, 'lui', 'elle')}.`), 'n']; }]] });
function r48NpcYear() {
  const p = S.p, w = r48W(); if (!w || p.prison) return;
  if (p.age < 14) return;
  const N = r48Npcs(); if (!N || N.w !== w) return;
  N.men.age++;
  if (N.men.alive && N.men.met && N.men.age >= 82 && chance(.25)) { queue('r48_mentor_fin'); return; }
  if (p.age >= 58 && !p.flags.r48rfin && N.riv.met >= 2 && chance(.25)) { p.flags.r48rfin = 1; queue('r48_rival_fin'); return; }
  if (p.age >= 16 && N.men.alive && chance(N.men.met ? .08 : .2)) { queue('r48_mentor'); return; }
  if (p.age >= 16 && chance(N.riv.met ? .1 : .2)) queue('r48_rival');
}

/* ---------- La légende, à la fin ---------- */
function r48Saga() {
  const p = S.p, w = S.uni, f = p.flags, L = [];
  if (w === 'hero') {
    const h = p.hero;
    if (h && h.alias) L.push(`Les journaux titrent : « ${h.alias} n'est plus ». ${h.side === 'vilain' ? 'Certains pleurent. D\'autres débouchent le champagne.' : 'Des milliers de gens déposent des capes devant ton ancien QG.'}`);
    else if (h) L.push('Tu as eu un pouvoir et tu as choisi de vivre normalement. Peu de gens savent à quel point c\'est difficile.');
    else if (p.aco) L.push(`${p.aco.h} prononce ton éloge. Pour une fois, il parle de toi plus que de lui.`);
    else if (p.chas) L.push(`Tu as attrapé ${p.chas.prises} métahumain${p.chas.prises > 1 ? 's' : ''} sans aucun pouvoir. Certains ont fêté ta mort. La plupart ont tremblé à ton nom.`);
    else L.push('Tu as vécu toute ta vie dans un monde de héros, sans cape et sans pouvoir. C\'est peut-être ça, le vrai courage.');
  } else if (w === 'magie') {
    const m = p.mage;
    if (m && m.maison) L.push(`L'Écho du Chaudron publie ta nécrologie en première page. La maison ${R31_MAISONS[m.maison] ? R31_MAISONS[m.maison][0] : m.maison} met ses drapeaux en berne.`);
    else L.push('Tu as vécu à côté de la magie sans jamais la toucher. Ou alors, si : un peu, dans les petites choses.');
  } else if (w === 'fantasy') {
    const F = p.fy;
    if (F) L.push(`Les bardes ${F.rep >= 50 ? 'de tous les royaumes' : 'de ta ville'} chantent ta vie dans les tavernes. ${F.rep >= 50 ? 'La chanson a dix-sept couplets et tout le monde connaît le refrain.' : 'La chanson est courte, mais elle est jolie.'}`);
    if (F && F.jeux && Object.values(F.jeux).reduce((a, b) => a + b, 0) >= 10) L.push('Ton nom reste gravé sur la grande pierre des champions.');
  } else if (w === 'pirate') {
    const a = p.pir;
    L.push(a && a.path && a.rk >= 2 ? (a.path === 'marine' ? 'La flotte tire une salve d\'honneur en ta mémoire. Ton nom est gravé sur le mur de l\'amirauté.' : a.path === 'marchand' ? 'Tous les ports des Caraïbes mettent leurs drapeaux en berne. Ton rhum, lui, continue de couler.' : 'Dans toutes les tavernes des Caraïbes, on lève un verre de rhum à ta mémoire. Les chansons sur toi sont déjà fausses, mais elles sont belles.') : 'On t\'enterre face à la mer, comme tous ceux du port. La mer, elle, continue comme si de rien n\'était.');
    if (a && a.cache) L.push(`Et quelque part, sous un palmier en forme de main, ${fmt(a.cache)} attendent toujours que quelqu\'un les trouve.`);
  } else if (w === 'apo') {
    const a = p.apo;
    L.push(a && a.path && a.rk >= 2 ? `Radio Cendres interrompt sa chanson pour annoncer ta mort. ${a.path === 'pillard' ? 'Les buggies de la Horde font hurler leurs moteurs toute la nuit.' : a.path === 'chef' ? 'Tout ton camp allume un feu sur le mur, en ton honneur.' : a.path === 'marchand' ? 'Les caravanes s\'arrêtent une minute sur la Route Infinie.' : 'Les fouilleurs posent une relique sur ta tombe.'}` : 'Dans les Terres Gâchées, survivre, c\'est déjà une victoire. Tu as survécu longtemps. On t\'enterre avec ta plus belle boîte de conserve.');
  } else if (w === 'space') L.push('Ton holo-nécrologie fait le tour de la galaxie à la vitesse de la lumière. Sur ta planète, on éteint les publicités pendant une minute.');
  if (f.r47tueur) L.push('Et surtout, partout, on se souviendra que tu as fait reculer le Néant.');
  if (f.r47isekai) L.push(G('Tu as vécu dans deux mondes. Tu as été un peu étranger dans les deux, et chez toi dans aucun. Ou dans les deux.', 'Tu as vécu dans deux mondes. Tu as été un peu étrangère dans les deux, et chez toi dans aucun. Ou dans les deux.'));
  if (f.r48legend) L.push(G(`On raconte encore « ${R48_ARC[f.r48legend].n} » aux enfants, et c'est toi le héros de l'histoire.`, `On raconte encore « ${R48_ARC[f.r48legend].n} » aux enfants, et c'est toi l'héroïne de l'histoire.`));
  if (p.r48 && p.r48.riv.met >= 2) { const R = p.r48.riv; L.push(f.r48paix ? r48He(R.g, `${R.first}, ton vieux rival, porte ton cercueil. Il pleure plus que tout le monde.`, `${R.first}, ta vieille rivale, porte ton cercueil. Elle pleure plus que tout le monde.`) : r48He(R.g, `${R.first}, ton éternel rival, vient à ton enterrement. Il reste au fond, et part le premier.`, `${R.first}, ton éternelle rivale, vient à ton enterrement. Elle reste au fond, et part la première.`)); }
  return L.join(' ');
}
die = (orig => function (cause) { const was = S.dead; orig.apply(this, arguments); if (!was && S.dead && r48W()) { const t = r48Saga(); if (t) { S.dead.saga = t; say(t, 'big', 'Légende'); } } })(die);
showDeath = (orig => function () { orig.apply(this, arguments); const d = S.dead, e = document.querySelector('#screenHost .epitaph'); if (d && d.saga && e) e.insertAdjacentHTML('afterend', `<div class="card"><div class="sec">Ta légende</div><p class="fine" style="font-size:15px;line-height:1.5">${esc(d.saga)}</p></div>`); })(showDeath);
ribbon = (orig => function () {
  const p = S.p, f = p && p.flags;
  if (f && f.r47tueur) return G('Celui qui a fait reculer le Rien', 'Celle qui a fait reculer le Rien');
  if (f && f.r48legend) return G('Héros d\'une légende', 'Héroïne d\'une légende');
  if (p && p.aco && p.aco.lvl >= 60) return G('Acolyte légendaire', 'Acolyte légendaire');
  if (p && p.chas && p.chas.prises >= 10) return G('Chasseur de légende', 'Chasseuse de légende');
  if (f && f.r47isekai && p.portal) return G('Voyageur des mondes', 'Voyageuse des mondes');
  return orig.apply(this, arguments);
})(ribbon);

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead) return; const w = r48W(); if (!w) return;
  if (p.age >= 6 && chance(.12)) say(pickFresh(R48_SCENES[w], 'n48_' + w), 'n', 'Vie');
  r48ArcYear(); r48NpcYear();
})(crimeYear);
