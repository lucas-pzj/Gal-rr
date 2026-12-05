/* ===== GALÈRE v3.6 — les entreprises : fonder, diriger, transmettre ou couler sa boîte, de la grotte à Mars ===== */
/* p.cos = [{ id, t (type), n (nom), y (fondée), lvl 0-4, cash (trésorerie), debt, rev, prof, val, q (qualité), rep (réputation), mor (moral), own (parts 0-1), pub (en Bourse), div (dividendes 0/.3/.7), gen, obs, collab, resist, fraud }] */
const CO_SEC = {
  commerce: { n: 'Commerce', ic: 'bag', c: '#ffb23e', vm: .8, st: 2 }, artisanat: { n: 'Artisanat', ic: 'gear', c: '#c98a4b', vm: .7, st: 2 },
  industrie: { n: 'Industrie', ic: 'gear', c: '#a3a9bd', vm: 1, st: 10 }, finance: { n: 'Finance', ic: 'coin', c: '#f6c343', vm: 1.2, st: 3 },
  loisirs: { n: 'Loisirs et restauration', ic: 'glass', c: '#ff7a2e', vm: .8, st: 3 }, luxe: { n: 'Luxe et mode', ic: 'gem', c: '#c77dff', vm: 1.3, st: 3 },
  tech: { n: 'Technologie', ic: 'pad', c: '#38d9f5', vm: 3, st: 4 }, transport: { n: 'Transport', ic: 'plane', c: '#4fa8ff', vm: 1, st: 8 },
  agri: { n: 'Terre et élevage', ic: 'leaf', c: '#3fd18b', vm: .8, st: 2 }, medias: { n: 'Médias et spectacle', ic: 'mic', c: '#ff2e74', vm: 1.5, st: 3 }
};
const LVM = [1, 4, 14, 45, 150], EXPM = [0, 3, 10, 32, 110], STF = [1, 4, 15, 60, 300];
const COT = [];
const CT = (id, n, sec, from, to, cost, rev, m, sp, lv, nm, o) => COT.push(Object.assign({ id, n, sec, from, to, cost, rev, m, v: .15, sp, lv, nm }, o || {}));
/* ---------- Préhistoire ---------- */
CT('pre_silex', 'Atelier de taille de silex', 'artisanat', null, -3001, 600, 2500, .3, 'silex', ['Atelier sous l\'abri', 'Carrière de silex', 'Fournisseur de la vallée', 'Route du silex', 'Empire du silex'], ['Silex {L}', 'Les Pierres qui coupent', 'Au Biface d\'or', 'Taille et Fils']);
CT('pre_troc', 'Comptoir de troc', 'commerce', null, -3001, 800, 3000, .25, 'expe', ['Natte au bord de la rivière', 'Comptoir du gué', 'Marché des clans', 'Réseau de l\'ambre', 'Maître des échanges'], ['Le Gué des Échanges', 'Chez {P}', 'Coquillages et Fourrures', 'Le Grand Troc']);
CT('pre_peinture', 'Atelier de peinture des grottes', 'luxe', null, -3001, 500, 2000, .35, 'peinture', ['Peintre de passage', 'Atelier de l\'ocre', 'Peintres des grands clans', 'École des parois', 'Maîtres des cavernes'], ['Les Mains rouges', 'Ocre et Charbon', 'Taureaux {L}', 'Au Bison qui court']);
CT('pre_poterie', 'Poterie', 'artisanat', -7000, -3001, 700, 2600, .28, 'four', ['Four dans la terre', 'Poterie du village', 'Poteries de la vallée', 'Grand four communautaire', 'Empire de la terre cuite'], ['Les Pots de {P}', 'Terre et Feu', 'Au Vase fêlé', 'La Jarre d\'or']);
CT('pre_elevage', 'Élevage de chèvres', 'agri', -7500, -3001, 900, 3000, .25, 'troupeau', ['Petit troupeau', 'Bergerie', 'Grand troupeau', 'Pâturages du clan', 'Seigneur des chèvres'], ['Les Chèvres de {P}', 'Au Bouc têtu', 'Lait et Laine', 'La Grande Bergerie']);
CT('pre_fourrures', 'Atelier de peaux et fourrures', 'artisanat', null, -3001, 700, 2800, .28, 'commande', ['Peaux qui sèchent', 'Atelier réputé', 'Fourreur de la vallée', 'Habilleur des clans', 'Empire de la fourrure'], ['Peaux {L}', 'Au Mammouth bien habillé', 'Chaud Devant', 'La Pelisse de {P}']);
CT('pre_parures', 'Atelier de parures en coquillages', 'luxe', null, -3001, 500, 2200, .32, 'parure', ['Colliers sur une natte', 'Parurier réputé', 'Fournisseur des chefs', 'Bijoutier des clans', 'Empire de la parure'], ['Coquillages {L}', 'La Perle de la rivière', 'Dents et Coquilles', 'Au Collier de {P}']);
CT('pre_megalithes', 'Entreprise de mégalithes (menhirs, dolmens)', 'industrie', -4800, -1800, 2500, 7000, .2, 'menhir', ['Trois costauds et des rondins', 'Tailleurs de menhirs', 'Bâtisseurs de dolmens', 'Grands alignements', 'Empire du mégalithe'], ['Menhirs {L}', 'Pierres Levées de {V}', 'Dolmen et Fils', 'Le Menhir d\'or']);
/* ---------- Antiquité ---------- */
CT('ant_bronze', 'Fonderie de bronze', 'artisanat', -2500, -500, 4000, 13000, .25, 'commande', ['Four et moules', 'Fondeur réputé', 'Grande fonderie', 'Fournisseur des princes', 'Empire du bronze'], ['Bronzes {L}', 'L\'Épée d\'or', 'Cuivre et Étain', 'Le Chaudron de {V}']);
CT('ant_poterie', 'Atelier de poterie et d\'amphores', 'artisanat', -3000, 475, 3000, 10000, .25, 'four', ['Tour de potier', 'Atelier réputé', 'Grande poterie', 'Fournisseur des négociants', 'Empire de la terre cuite'], ['Poteries {L}', 'Le Tour de {P}', 'Amphores de {V}', 'La Cruche d\'or']);
CT('ant_ferme', 'Grande ferme d\'élevage', 'agri', -3000, 475, 5000, 14000, .22, 'troupeau', ['Ferme familiale', 'Ferme prospère', 'Grand domaine', 'Domaines de la région', 'Empire agricole'], ['Ferme {L}', 'Le Domaine de {V}', 'Au Bœuf gras', 'Les Pâturages de {P}']);
CT('ant_sel', 'Mine de sel', 'industrie', -1200, 475, 8000, 22000, .25, 'sel', ['Une galerie', 'Mine réputée', 'Grande mine', 'Route du sel', 'Empire du sel'], ['Sel {L}', 'Les Salines de {V}', 'L\'Or blanc', 'Grain de Sel']);
CT('ant_forge', 'Forge et armurerie gauloise', 'artisanat', -800, -53, 5000, 15000, .25, 'commande', ['Forge du village', 'Armurerie réputée', 'Fournisseur des chefs', 'Forges de la tribu', 'Arsenal de la Gaule'], ['Forge {L}', 'À l\'Épée qui ne plie pas', 'Le Torque d\'or', 'Fers et Boucliers'], { obsT: 'Rome a conquis la Gaule : plus personne n\'achète d\'épées gauloises, c\'est mal vu.' });
CT('ant_cervoise', 'Brasserie de cervoise', 'commerce', -800, 475, 4000, 14000, .25, 'brasser', ['Chaudron familial', 'Brasserie du bourg', 'Brasserie réputée', 'Grande brasserie', 'Empire de la cervoise'], ['Cervoise {L}', 'Au Sanglier qui boit', 'La Mousse de {V}', 'Chez {P}']);
CT('ant_amphores', 'Négoce d\'amphores (vin, huile, garum)', 'commerce', -600, 475, 25000, 60000, .22, 'expe', ['Entrepôt sur le port', 'Négociant reconnu', 'Flotte marchande', 'Maison de négoce de Méditerranée', 'Empire des amphores'], ['Amphores {L}', 'Mercator et Fils', 'Vins et Huiles de {V}', 'La Galère d\'or'], { sea: 1, v: .3 });
CT('ant_thermo', 'Thermopolium (restauration rapide)', 'loisirs', -300, 475, 6000, 20000, .22, 'menu', ['Comptoir de rue', 'Thermopolium réputé', 'Trois comptoirs en ville', 'Chaîne de thermopolia', 'Empire de la street food romaine'], ['Le Garum de {P}', 'Au Loir farci', 'Chez {P}', 'La Fontaine à vin']);
CT('ant_fullo', 'Foulerie (blanchisserie à l\'urine)', 'artisanat', -200, 475, 8000, 22000, .25, 'urine', ['Petite foulerie', 'Foulerie du quartier', 'Grande foulerie', 'Fouleries de la cité', 'Empire du blanchiment'], ['Fullonica {L}', 'Toges Blanches', 'Au Pot de chambre d\'or', 'Linge et Lumière']);
CT('ant_ludus', 'École de gladiateurs', 'loisirs', -100, 404, 40000, 70000, .2, 'jeux', ['Petite troupe', 'Ludus réputé', 'Grand ludus', 'Fournisseur officiel des jeux', 'Empire de l\'arène'], ['Ludus {L}', 'Les Fauves de {V}', 'L\'École du Trident', 'Les Invaincus'], { v: .3, obsT: 'L\'empereur Honorius interdit les combats de gladiateurs. Ton école n\'a plus de raison d\'être.' });
/* ---------- Moyen Âge ---------- */
CT('moy_forge', 'Forge', 'artisanat', 476, 1850, 5000, 15000, .22, 'commande', ['Forge de village', 'Forge réputée', 'Grande forge', 'Forges de la région', 'Empire du fer'], ['Forge {L}', 'Au Fer à cheval', 'L\'Enclume de {V}', 'Fers et Fils']);
CT('moy_colporteur', 'Commerce ambulant', 'commerce', 476, 1600, 1500, 7000, .3, 'foire', ['Une charrette', 'Colporteur connu', 'Trois charrettes', 'Réseau de colporteurs', 'Empire du chemin'], ['Les Charrettes de {P}', 'Tout pour un denier', 'Au Bon Colporteur', 'Merveilles de {V}']);
CT('moy_saline', 'Marais salants', 'agri', 476, 1950, 10000, 25000, .25, 'sel', ['Quelques bassins', 'Saline réputée', 'Grandes salines', 'Salines de la côte', 'Empire du sel'], ['Sel de {V}', 'Salines {L}', 'La Fleur de sel', 'L\'Or blanc']);
CT('moy_vin', 'Vignoble et négoce de vin', 'agri', 476, null, 15000, 35000, .22, 'cuvee', ['Quelques rangs de vigne', 'Domaine réputé', 'Grand cru', 'Maison de négoce', 'Empire du vin'], ['Domaine {L}', 'Château {V}', 'Clos de {P}', 'La Vigne d\'or']);
CT('moy_taverne', 'Taverne', 'loisirs', 476, 1750, 6000, 18000, .2, 'menu', ['Taverne de village', 'Auberge réputée', 'Relais de poste', 'Chaîne d\'auberges', 'Empire hôtelier'], ['Au Cochon qui tousse', 'La Pomme de Pin', 'Au Lapin chasseur', 'Chez {P}', 'L\'Écu de {V}']);
CT('moy_brasserie', 'Brasserie', 'commerce', 800, null, 8000, 22000, .22, 'brasser', ['Brasserie artisanale', 'Brasserie réputée', 'Grande brasserie', 'Brasseries régionales', 'Empire de la bière'], ['Brasserie {L}', 'La Mousse du Moine', 'Bière de {V}', 'Au Houblon joyeux']);
CT('moy_moulin', 'Moulin banal', 'agri', 900, 1789, 15000, 30000, .25, 'banalite', ['Moulin à eau', 'Moulin réputé', 'Deux moulins', 'Moulins de la seigneurie', 'Empire de la farine'], ['Moulin {L}', 'Le Moulin de la Roue', 'Farines de {V}', 'Au Grain d\'or'], { obsT: 'Nuit du 4 août : les banalités sont abolies. Les paysans moudront où ils veulent, et pas chez toi.' });
CT('moy_drap', 'Atelier de draperie', 'artisanat', 1000, 1700, 12000, 35000, .2, 'foire', ['Atelier de tisserands', 'Draperie réputée', 'Grande draperie', 'Draperie de renom européen', 'Empire du drap'], ['Draps {L}', 'Le Bon Drap de {V}', 'À la Toison d\'or', 'Laines et Couleurs']);
CT('moy_chantier', 'Entreprise de bâtisseurs', 'industrie', 1050, 1550, 20000, 50000, .15, 'cathedrale', ['Équipe de maçons', 'Chantier réputé', 'Grands chantiers', 'Bâtisseurs de cathédrales', 'Empire de la pierre'], ['Les Compagnons de {V}', 'Pierre et Fils', 'Bâtisseurs {L}', 'L\'Équerre d\'or'], { obsT: 'On ne construit plus de cathédrales : ta loge de bâtisseurs n\'a plus de grands chantiers.' });
CT('moy_lombard', 'Banque de prêt (lombard)', 'finance', 1200, 1600, 30000, 40000, .35, 'roi', ['Comptoir de prêt', 'Banque réputée', 'Banque de la cour', 'Maison de banque européenne', 'Banquier des rois'], ['Banque {L}', 'Le Comptoir lombard', 'Florins et Fils', 'La Balance d\'or'], { v: .35 });
/* ---------- Renaissance ---------- */
CT('ren_imprimerie', 'Imprimerie', 'medias', 1470, 1990, 25000, 50000, .2, 'pamphlet', ['Presse unique', 'Imprimerie réputée', 'Grande imprimerie', 'Imprimeur-libraire du roi', 'Empire du livre'], ['Imprimerie {L}', 'À l\'Écu de {V}', 'Plomb et Encre', 'Aux Caractères d\'or'], { obsT: 'L\'informatique et la photocomposition ont tué l\'imprimerie traditionnelle. Tes presses ne valent plus que leur poids de plomb.' });
CT('ren_cartes', 'Fabrique de cartes à jouer', 'loisirs', 1450, 1900, 10000, 28000, .25, 'commande', ['Atelier de cartier', 'Cartier réputé', 'Grande fabrique', 'Fournisseur des tripots', 'Empire du jeu'], ['Cartes {L}', 'Au Valet de cœur', 'La Dame de {V}', 'L\'As d\'or']);
CT('ren_banque', 'Maison de banque', 'finance', 1450, 1850, 80000, 90000, .35, 'roi', ['Comptoir de change', 'Banque réputée', 'Banque internationale', 'Banquiers des princes', 'Banquiers de l\'Europe'], ['Banque {L}', '{L} et Fils', 'La Maison de {V}', 'Le Florin d\'or'], { v: .35 });
CT('ren_soie', 'Manufacture de soie', 'luxe', 1536, 1930, 50000, 100000, .2, 'mode', ['Atelier de soyeux', 'Soierie réputée', 'Grande fabrique', 'Fournisseur de la cour', 'Empire de la soie'], ['Soieries {L}', 'La Soie de {V}', 'Au Ver d\'or', 'Brocarts et Velours']);
CT('ren_epices', 'Compagnie des épices', 'commerce', 1498, 1800, 120000, 200000, .25, 'expe', ['Un navire affrété', 'Armateur reconnu', 'Flotte marchande', 'Compagnie de commerce lointain', 'Empire des épices'], ['Compagnie {L}', 'Poivre et Cannelle', 'La Caravelle d\'or', 'Les Épices de {V}'], { sea: 1, v: .45 });
/* ---------- Grand Siècle et Lumières ---------- */
CT('anc_perruques', 'Atelier de perruques', 'luxe', 1650, 1800, 8000, 25000, .25, 'mode', ['Échoppe de perruquier', 'Perruquier en vogue', 'Fournisseur de la cour', 'Maison de perruques', 'Empire de la perruque'], ['Perruques {L}', 'À la Boucle d\'argent', 'La Poudre de {V}', 'Au Toupet royal'], { obsT: 'La Révolution a tué la perruque : plus personne n\'ose porter ce symbole de l\'Ancien Régime.' });
CT('anc_manuf', 'Manufacture royale', 'industrie', 1665, 1790, 200000, 300000, .15, 'privilege', ['Manufacture privilégiée', 'Manufacture réputée', 'Grande manufacture', 'Manufacture de la Couronne', 'Empire manufacturier'], ['Manufacture royale de {V}', 'Manufacture {L}', 'Les Glaces de {V}', 'La Fabrique royale'], { obsT: 'La Révolution supprime les privilèges des manufactures royales. Ta « royale » devient une fabrique comme les autres, mais sans clients.' });
CT('anc_indes', 'Compagnie des Indes', 'commerce', 1664, 1795, 300000, 500000, .2, 'expe', ['Un comptoir', 'Comptoirs aux Indes', 'Flotte des Indes', 'Grande compagnie', 'Empire des mers'], ['Compagnie {L} des Indes', 'La Compagnie de {V}', 'Thé, Poivre et Indiennes', 'Le Vaisseau d\'or'], { sea: 1, v: .5, obsT: 'La Révolution dissout les compagnies à privilège, sur fond de scandale financier. Ta compagnie disparaît.' });
CT('anc_cafe', 'Café', 'loisirs', 1686, null, 15000, 40000, .2, 'philo', ['Café du coin', 'Café à la mode', 'Café célèbre', 'Chaîne de cafés', 'Empire du café'], ['Café {L}', 'Le Procope de {V}', 'Café de la Régence', 'Au Grain noir']);
CT('anc_porcelaine', 'Manufacture de porcelaine', 'luxe', 1700, null, 60000, 110000, .2, 'porcelaine', ['Atelier de faïence', 'Porcelaine réputée', 'Grande manufacture', 'Fournisseur des cours d\'Europe', 'Empire de la porcelaine'], ['Porcelaines {L}', 'Porcelaine de {V}', 'Au Bleu de four', 'La Tasse d\'or']);
/* ---------- Révolution et XIXe ---------- */
CT('xix_resto', 'Restaurant', 'loisirs', 1765, null, 20000, 55000, .15, 'etoile', ['Petite table', 'Restaurant réputé', 'Grande table', 'Groupe de restaurants', 'Empire gastronomique'], ['Chez {P}', 'Le Grand Véfour de {V}', 'La Table de {L}', 'Au Bœuf à la mode']);
CT('xix_filature', 'Filature de coton', 'industrie', 1790, 1980, 100000, 220000, .14, 'machines', ['Atelier de fileurs', 'Filature réputée', 'Grande filature', 'Groupe textile', 'Empire du coton'], ['Filature {L}', 'Les Cotons de {V}', '{L} Frères', 'La Navette d\'or'], { obsT: 'La concurrence des usines d\'Asie a tué le textile français. Les métiers à tisser partent à la ferraille.' });
CT('xix_mine', 'Compagnie minière', 'industrie', 1720, 2004, 250000, 400000, .15, 'galerie', ['Un puits', 'Mine réputée', 'Compagnie de trois puits', 'Grand bassin minier', 'Empire du charbon'], ['Mines de {V}', 'Compagnie {L}', 'Houillères du Nord', 'La Gueule noire'], { mine: 1, v: .25, obsT: 'La dernière mine de charbon de France ferme. Ton puits devient un musée.' });
CT('xix_rail', 'Compagnie de chemin de fer', 'transport', 1830, null, 800000, 900000, .15, 'ligne', ['Une ligne locale', 'Compagnie régionale', 'Grande compagnie', 'Réseau national', 'Empire du rail'], ['Chemins de fer {L}', 'Compagnie de {V}', 'Le Rapide de {V}', 'Paris-Lyon-{L}'], { v: .3, nat: 1938, natT: 'Les grandes compagnies de chemin de fer sont regroupées dans la SNCF, une société d\'État.' });
CT('xix_grandmag', 'Grand magasin', 'commerce', 1852, null, 300000, 600000, .1, 'soldes', ['Magasin de nouveautés', 'Grand magasin', 'Grand magasin célèbre', 'Chaîne de grands magasins', 'Empire du commerce'], ['Au Bonheur de {V}', 'Aux Galeries {L}', 'Le Printemps de {V}', 'Au Bon Marché {L}']);
CT('bel_absinthe', 'Distillerie d\'absinthe', 'commerce', 1830, 1915, 50000, 110000, .25, 'apero', ['Alambic familial', 'Distillerie réputée', 'Grande distillerie', 'Marque célèbre', 'Empire de la fée verte'], ['Absinthe {L}', 'La Fée verte de {V}', 'Pernod de {V}', 'L\'Heure verte'], { obsT: 'La loi interdit l\'absinthe, accusée de rendre fou et d\'affaiblir les soldats. Ta distillerie ferme ou se reconvertit en anis.' });
/* ---------- Belle Époque ---------- */
CT('bel_auto', 'Constructeur automobile', 'industrie', 1890, null, 400000, 500000, .1, 'modele', ['Atelier de mécanique', 'Constructeur réputé', 'Grande usine', 'Groupe automobile', 'Empire de l\'automobile'], ['Automobiles {L}', '{L} et Cie', 'La Voiturette de {V}', 'Le Lion de {V}'], { v: .3 });
CT('bel_cabaret', 'Cabaret', 'loisirs', 1880, null, 80000, 150000, .18, 'revue', ['Petit cabaret', 'Cabaret à la mode', 'Cabaret célèbre', 'Temple de la nuit', 'Empire du spectacle'], ['Le Chat noir de {V}', 'Le Moulin {L}', 'Les Folies de {V}', 'Le Lapin agile']);
CT('bel_cinema', 'Société de production de films', 'medias', 1896, null, 60000, 120000, .1, 'film', ['Caméra et trépied', 'Studio réputé', 'Grand studio', 'Major du cinéma', 'Empire du septième art'], ['Films {L}', 'Studios de {V}', 'Ciné-{L}', 'La Bobine d\'or'], { v: .5 });
CT('gue_couture', 'Maison de couture', 'luxe', 1858, null, 60000, 120000, .2, 'mode', ['Atelier de couturière', 'Maison à la mode', 'Grande maison', 'Maison mondialement connue', 'Empire du luxe'], ['Maison {L}', '{P} {L}', 'Haute couture de {V}', 'Le Fil d\'or'], { v: .3 });
/* ---------- Guerres mondiales ---------- */
CT('gue_armement', 'Usine d\'armement', 'industrie', 1870, null, 500000, 600000, .12, 'armee', ['Atelier d\'armurier', 'Usine d\'armement', 'Grande usine', 'Fournisseur des armées', 'Marchand de canons'], ['Armes {L}', 'Forges de {V}', '{L} Défense', 'Le Canon d\'or'], { v: .3 });
CT('gue_aviation', 'Compagnie aérienne', 'transport', 1919, null, 1000000, 1200000, .08, 'ligne', ['Un avion postal', 'Compagnie régionale', 'Compagnie nationale', 'Grande compagnie', 'Empire du ciel'], ['Air {L}', 'Lignes aériennes de {V}', 'Aéropostale {L}', 'L\'Hirondelle']);
CT('gue_tsf', 'Fabrique de postes de radio (TSF)', 'tech', 1922, 1990, 80000, 150000, .15, 'modele', ['Atelier de bricoleur', 'Fabricant réputé', 'Grande usine', 'Marque nationale', 'Empire de la radio'], ['Radio {L}', 'TSF de {V}', 'L\'Onde {L}', 'Le Poste d\'or'], { obsT: 'Les postes de radio viennent maintenant d\'Asie, pour trois fois rien. Ta fabrique ne suit plus.' });
/* ---------- Trente Glorieuses ---------- */
CT('glo_electro', 'Fabrique d\'électroménager', 'industrie', 1930, null, 200000, 350000, .12, 'modele', ['Atelier', 'Fabricant réputé', 'Grande usine', 'Marque nationale', 'Empire de l\'électroménager'], ['{L} Ménager', 'Moulin-{L}', 'Électro de {V}', 'La Fée du logis']);
CT('glo_pub', 'Agence de publicité', 'medias', 1920, null, 40000, 90000, .2, 'budget', ['Bureau de réclame', 'Agence réputée', 'Grande agence', 'Groupe de communication', 'Empire de la pub'], ['{L} Publicité', 'Agence {L} et associés', 'Slogan de {V}', 'L\'Affiche d\'or']);
CT('glo_bd', 'Maison d\'édition de BD', 'medias', 1930, null, 30000, 70000, .15, 'heros', ['Petit éditeur', 'Éditeur réputé', 'Grand éditeur', 'Groupe d\'édition', 'Empire de la bulle'], ['Éditions {L}', 'Bulles de {V}', 'Le Journal de {P}', 'La Planche d\'or'], { v: .35 });
CT('glo_super', 'Supermarché', 'commerce', 1957, null, 300000, 900000, .05, 'soldes', ['Libre-service', 'Supermarché', 'Hypermarché', 'Chaîne de magasins', 'Empire de la grande distribution'], ['Super {L}', 'Carrefour de {V}', 'Mammouth {L}', 'Le Caddie d\'or']);
CT('glo_vacances', 'Club de vacances', 'loisirs', 1950, null, 300000, 400000, .12, 'destination', ['Village de tentes', 'Club réputé', 'Plusieurs villages', 'Club international', 'Empire des vacances'], ['Club {L}', 'Le Village de {V}', 'Soleil et Paréo', 'Le Bracelet d\'or']);
/* ---------- Fin du XXe ---------- */
CT('fin_fastfood', 'Chaîne de fast-food', 'loisirs', 1972, null, 150000, 400000, .1, 'franchise', ['Un restaurant', 'Restaurant à succès', 'Chaîne régionale', 'Chaîne nationale', 'Empire du burger'], ['{L} Burger', 'Quick-{L}', 'Le Burger de {V}', 'La Frite d\'or']);
CT('fin_micro', 'Société de micro-informatique', 'tech', 1975, null, 50000, 90000, .1, 'modele', ['Garage', 'Jeune pousse', 'PME innovante', 'Grand groupe', 'Géant de l\'informatique'], ['{L} Computer', 'Micro-{L}', 'Silicium de {V}', 'La Disquette d\'or'], { v: .5 });
CT('fin_minitel', 'Service Minitel 3615', 'medias', 1982, 2012, 20000, 60000, .35, 'minitel', ['Un serveur dans le placard', 'Service à succès', 'Grand serveur', 'Groupe télématique', 'Empire du 3615'], ['3615 {L}', '3615 ULLA-{V}', '3615 {P}', '3615 KIKOO'], { cc: ['FR'], obsT: 'Le Minitel est définitivement débranché. Ton 3615 n\'affiche plus qu\'un écran noir.' });
CT('fin_radio', 'Radio FM', 'medias', 1981, null, 30000, 60000, .15, 'antenne', ['Radio libre', 'Radio locale', 'Réseau régional', 'Radio nationale', 'Empire des ondes'], ['Radio {L}', '{V} FM', 'Fréquence {P}', 'Radio Carbone']);
CT('fin_jv', 'Studio de jeux vidéo', 'tech', 1980, null, 30000, 50000, .05, 'jeu', ['Studio dans une chambre', 'Studio indépendant', 'Studio réputé', 'Grand éditeur', 'Empire du jeu vidéo'], ['{L} Games', 'Pixel de {V}', '{P} Studio', 'La Manette d\'or'], { v: .6 });
/* ---------- Ère numérique ---------- */
CT('num_startup', 'Start-up de la tech', 'tech', 1995, null, 30000, 30000, -.2, 'levee', ['Deux potes et un ordi', 'Jeune pousse', 'Scale-up', 'Licorne', 'Géant du numérique'], ['{L}ly', 'Blabla{L}', 'Uber pour les {X}', 'Tinder pour les {X}'], { v: .7 });
CT('num_ecom', 'Boutique en ligne (dropshipping)', 'commerce', 2005, null, 5000, 40000, .15, 'gadget', ['Boutique sur ton canapé', 'Boutique rentable', 'Plusieurs boutiques', 'E-commerçant majeur', 'Empire du colis'], ['{L} Shop', 'Gadget-{V}', 'MegaDeal de {P}', 'Le Colis d\'or'], { v: .5 });
CT('num_livraison', 'Appli de livraison', 'tech', 2012, null, 50000, 60000, -.15, 'livreurs', ['Une appli et trois vélos', 'Appli locale', 'Appli nationale', 'Géant de la livraison', 'Empire du sac isotherme'], ['{L} Eats', 'Livr\'{L}', 'Vite-{V}', 'Le Sac carré'], { v: .6 });
CT('num_influence', 'Agence d\'influenceurs', 'medias', 2012, null, 15000, 60000, .2, 'influ', ['Toi et ton téléphone', 'Agence qui monte', 'Agence réputée', 'Grand groupe d\'influence', 'Empire du placement de produit'], ['{L} Talents', 'Influ-{V}', '{P} Agency', 'Le Filtre d\'or'], { v: .5 });
CT('num_crypto', 'Plateforme de cryptomonnaies', 'finance', 2013, null, 40000, 80000, .2, 'jeton', ['Un serveur dans un garage', 'Plateforme qui monte', 'Grande plateforme', 'Géant de la crypto', 'Empire de la blockchain'], ['{L}Coin', 'Crypto-{V}', '{P}Swap', 'Le Jeton d\'or'], { v: .9 });
CT('num_dark', 'Restaurant fantôme (dark kitchen)', 'loisirs', 2017, null, 30000, 120000, .1, 'menu', ['Cuisine dans un parking', 'Marque qui cartonne', 'Six marques', 'Réseau de cuisines', 'Empire de la livraison de burgers'], ['Burger de {P}', 'Poké-{V}', 'Smash {L}', 'Tacos du Parking']);
/* ---------- Futur ---------- */
CT('fut_ia', 'Studio d\'IA', 'tech', 2030, null, 100000, 150000, .05, 'levee', ['Un modèle dans le cloud', 'Start-up d\'IA', 'Laboratoire réputé', 'Géant de l\'IA', 'Superintelligence en vente libre'], ['{L} AI', 'Neuro-{V}', '{P}GPT', 'Le Neurone d\'or'], { v: .7 });
CT('fut_robots', 'Fabrique de robots domestiques', 'industrie', 2035, null, 800000, 1000000, .12, 'modele', ['Atelier de robotique', 'Fabricant réputé', 'Grande usine', 'Marque mondiale', 'Empire des robots'], ['{L} Robotics', 'Robo-{V}', 'Majordome {P}', 'Le Boulon d\'or'], { v: .4 });
CT('fut_eau', 'Compagnie des eaux', 'industrie', 2035, null, 600000, 900000, .15, 'contrat', ['Station de pompage', 'Compagnie régionale', 'Grande compagnie', 'Compagnie nationale', 'Maître de l\'eau potable'], ['Eaux {L}', 'Source de {V}', 'H2O {P}', 'La Goutte d\'or']);
CT('fut_spatial', 'Compagnie de tourisme spatial', 'transport', 2045, null, 5000000, 4000000, .08, 'destination', ['Une capsule', 'Compagnie suborbitale', 'Vols vers la Lune', 'Croisières interplanétaires', 'Empire du cosmos'], ['{L} Space', 'Orbite {P}', 'Lune-{V}', 'La Fusée d\'or'], { v: .6 });
CT('fut_clones', 'Animalerie d\'espèces ressuscitées', 'commerce', 2050, null, 400000, 600000, .2, 'clone', ['Labo et trois cages', 'Animalerie à la mode', 'Grand élevage', 'Zoo du futur', 'Empire de la résurrection'], ['Jurassic {L}', 'Dodo-{V}', 'L\'Arche de {P}', 'Le Mammouth d\'or'], { v: .5 });
CT('fut_mars', 'Promoteur immobilier martien', 'finance', 2070, null, 3000000, 3000000, .15, 'mars', ['Un terrain sur Mars', 'Promoteur réputé', 'Cité martienne', 'Grand promoteur', 'Empire de la planète rouge'], ['Mars {L}', 'Résidences de {V}-sur-Mars', 'Dôme {P}', 'La Planète d\'or'], { v: .6 });
const coT = id => COT.find(t => t.id === id);
const coAvail = (t, y = yearNow(), cc = S.p.country) => avail(t, y) && (!t.cc || t.cc.includes(cc)) && !(t.nat && cc === 'FR' && y >= t.nat);
const cs = () => polPay();
const coOf = id => (S.p.cos || []).find(c => c.id === id);

/* ---------- Les mots de chaque époque ---------- */
function coBoss(co, y = yearNow()) {
  const sec = co ? coT(co.t).sec : 'commerce', big = co && co.lvl >= 3;
  if (y < -3000) return G('Chef d\'atelier', 'Cheffe d\'atelier');
  if (y < 1800) return big ? G('Grand marchand', 'Grande marchande') : sec === 'finance' ? G('Banquier', 'Banquière') : sec === 'loisirs' ? G('Tenancier', 'Tenancière') : sec === 'agri' ? G('Exploitant', 'Exploitante') : ['artisanat', 'industrie', 'luxe', 'medias'].includes(sec) ? G('Maître artisan', 'Maîtresse artisane') : G('Marchand', 'Marchande');
  return big ? (y >= 1950 ? 'PDG' : G('Capitaine d\'industrie', 'Capitaine d\'industrie')) : G('Patron', 'Patronne');
}
const coStaffW = (y = yearNow()) => y < -3000 ? 'aides' : y < 476 ? 'ouvriers' : y < 1791 ? 'compagnons et apprentis' : y < 1990 ? 'employés' : 'salariés';
const coRevW = (y = yearNow()) => y < -3000 ? 'Échanges' : y < 1800 ? 'Recettes' : 'Chiffre d\'affaires';
const coFisc = (y = yearNow()) => y < -3000 ? 'le chef du clan' : y < 476 ? 'le publicain' : y < 1789 ? 'les collecteurs d\'impôts' : y < 1945 ? 'le fisc' : 'le fisc et l\'URSSAF';
const coPl = (y = yearNow()) => /^les |et /.test(coFisc(y));
const aFisc = (y = yearNow()) => coFisc(y).replace(/^le /, 'au ').replace(/^les /, 'aux ');
const coBank = (y = yearNow()) => y < -3000 ? null : y < 476 ? 'un banquier du forum' : y < 1400 ? 'un prêteur lombard' : y < 1800 ? 'un banquier' : 'ta banque';
const coPubN = (y = yearNow()) => y < -3000 ? 'Peindre ton signe sur les rochers' : y < 476 ? 'Faire peindre des réclames sur les murs' : y < 1450 ? 'Payer le crieur public' : y < 1830 ? 'Faire imprimer des affiches' : y < 1930 ? 'Passer des réclames dans les journaux' : y < 1968 ? 'Passer des réclames à la radio' : y < 2008 ? 'Faire de la pub à la télé' : 'Payer des influenceurs';
const coLvl = co => coT(co.t).lv[co.lvl];
function coName(t) {
  const p = S.p, X = pick(['chats', 'retraités', 'chiens', 'plantes', 'célibataires', 'grands-mères']);
  const city = p.city.replace(/ \(.*\)$/, ''), used = (p.cos || []).map(c => c.n);
  return shuffle(t.nm.slice()).map(s => s.replace(/\{L\}/g, p.last.replace(/^(von|de|du|des|d') /i, '')).replace(/\{P\}/g, p.first).replace(/\{V\}/g, city).replace(/\{X\}/g, X)
    .replace(/\bde (le|Le) /g, 'du ').replace(/\bde (les|Les) /g, 'des ').replace(/\bde (la|La) /g, 'de la ').replace(/\bde ([AEIOUYÉÈÊÂÎÔ])/g, 'd\'$1').replace(/\bde (l'|L')/g, 'de l\'')).filter(n => !used.includes(n)).slice(0, 3);
}
/* ---------- Valeur, revenus ---------- */
function coVal(co) { const t = coT(co.t), base = (co.rev || t.rev * LVM[co.lvl] * cs()) * CO_SEC[t.sec].vm; return Math.max(0, Math.round((base * (co.pub ? co.mood || 1 : 1) + co.cash - co.debt) / 10) * 10); }
const coWorth = () => (S.p.cos || []).reduce((s, c) => s + Math.round(coVal(c) * c.own), 0);
const CRISES = [
  { a: 1348, b: 1350, m: .55, t: 'La peste noire vide les rues : tes clients meurent, tes ouvriers aussi.' },
  { a: 1557, b: 1558, sec: ['finance'], m: .4, t: 'Le roi d\'Espagne se déclare en faillite et ne rembourse plus personne. Toute la finance européenne tremble.' },
  { a: 1720, b: 1721, sec: ['finance', 'commerce'], m: .5, cc: ['FR'], t: 'Le système de Law s\'effondre : les billets de papier ne valent plus rien, la rue Quincampoix se vide.' },
  { a: 1789, b: 1795, sec: ['luxe', 'finance'], m: .55, cc: ['FR'], t: 'La Révolution fait fuir ta clientèle aristocratique. Le luxe ne se porte plus, ou alors en exil.' },
  { a: 1806, b: 1813, sec: ['commerce', 'transport'], m: .7, cc: ['FR'], t: 'Le Blocus continental bloque le commerce avec l\'Angleterre. Les ports sont morts.' },
  { a: 1914, b: 1918, m: .75, boost: ['gue_armement'], t: 'La guerre : tes hommes partent au front, ce sont les femmes qui font tourner la boutique.' },
  { a: 1931, b: 1935, m: .7, t: 'La crise de 1929 arrive en France : faillites en cascade, chômage, clients fauchés.' },
  { a: 1940, b: 1944, m: .6, cc: ['FR', 'BE'], boost: ['gue_armement'], t: 'L\'Occupation : rationnement, réquisitions, pénuries. On vend ce qu\'on peut, à qui on peut.' },
  { a: 1974, b: 1975, m: .85, t: 'Le choc pétrolier fait flamber les prix de l\'énergie. La fête des Trente Glorieuses est finie.' },
  { a: 2001, b: 2002, sec: ['tech'], m: .45, t: 'La bulle internet éclate : les start-up qui valaient des milliards ne valent plus rien.' },
  { a: 2008, b: 2009, m: .85, sec: null, fin: .6, t: 'La crise des subprimes : les banques tremblent, le crédit se tarit.' },
  { a: 2020, b: 2020, sec: ['loisirs', 'transport'], m: .4, up: ['tech', 'commerce'], t: 'Confinement : restaurants, bars et voyages à l\'arrêt. Le commerce en ligne et la tech explosent.' }
];
function coCrisis(co, y = yearNow()) {
  const t = coT(co.t), cc = S.p.country; let m = 1;
  for (const c of CRISES) {
    if (y < c.a || y > c.b || (c.cc && !c.cc.includes(cc))) continue;
    if (c.boost && c.boost.includes(t.id)) { m *= 1.6; continue; }
    if (c.up && c.up.includes(t.sec)) { m *= 1.4; continue; }
    if (c.fin && t.sec === 'finance') { m *= c.fin; continue; }
    if (!c.sec || c.sec.includes(t.sec)) { m *= c.m; const k = 'cri' + c.a; if (!S.p.flags[k]) { S.p.flags[k] = 1; say(c.t, 'b', 'Entreprise'); } }
  }
  return m;
}

/* ---------- Fonder ---------- */
function coFoundMenu() {
  const p = S.p, y = yearNow(), L = COT.filter(t => coAvail(t)), bank = coBank();
  return L.map(t => {
    const c = coCost(t), sec = CO_SEC[t.sec], short = p.money < c, loanOk = bank && y >= 1400 && p.money >= c * .3;
    return { n: t.n, d: `${sec.n} · mise de départ ${fmt(c)}${short ? (loanOk ? ` · ${bank} prête le reste` : ' · pas assez d\'argent') : ''}`, ic: sec.ic, c: sec.c, dis: short && !loanOk, run: () => coFoundTry(t) };
  });
}
const coCost = t => Math.max(10, Math.round(t.cost * cs() * (guildFee(t) ? 1.3 : 1) / 10) * 10);
const guildFee = (t, y = yearNow()) => S.p.country === 'FR' && y >= 1250 && y < 1791 && ['artisanat', 'commerce', 'luxe', 'loisirs'].includes(t.sec);
function coFoundTry(t) {
  const p = S.p;
  if ((p.cos || []).length >= 3) return ['Trois entreprises, c\'est déjà beaucoup. Vends-en une avant d\'en créer une autre.', 'x'];
  if (p.prison) return ['Difficile de monter une boîte depuis une cellule.', 'x'];
  if (p.age < (yearNow() < -3000 ? 14 : 16)) return ['Trop jeune pour diriger une entreprise.', 'x'];
  if (lim('co_found', 1)) return ['Une création d\'entreprise par an, c\'est déjà beaucoup de paperasse.', 'x'];
  queue('co_found', { t: t.id, names: coName(t) }); return ['', 'q'];
}
function coCreate(tid, name) {
  const p = S.p, t = coT(tid), c = coCost(t), y = yearNow(), bank = coBank();
  let pay = c, debt = 0;
  if (p.money < c) { if (!bank || p.money < c * .3) return ['Pas assez d\'argent pour te lancer.', 'b']; pay = Math.round(c * .3); debt = c - pay; }
  fx({ money: -pay, happy: 8 });
  const co = { id: uid(), t: tid, n: name, y, lvl: 0, cash: Math.round(c * .25), debt, rev: 0, prof: 0, q: rnd(45, 65), rep: rnd(35, 50), mor: 60, own: 1, pub: 0, div: .3, gen: 1, mood: 1 };
  co.val = coVal(co);
  p.cos = (p.cos || []).concat([co]);
  const guild = guildFee(t) ? ` La corporation t'a fait passer ${G('maître', 'maîtresse')} contre un « droit de maîtrise » et un chef-d'œuvre : ça explique le prix.` : '';
  return [`${y < -3000 ? 'Le clan approuve' : 'Les papiers sont signés'} : « ${name} » ouvre ses portes${y < -3000 ? ' (enfin, son entrée de grotte)' : ''}. ${cap1(t.n)}, mise de départ ${fmt(c)}${debt ? `, dont ${fmt(debt)} prêtés par ${bank}` : ''}.${guild} Te voilà à ton compte.`, 'big'];
}

/* ---------- Diriger ---------- */
const coLim = (co, k, n = 1) => lim('co_' + k + co.id, n);
function coActions(co) {
  const p = S.p, t = coT(co.t), y = yearNow(), L = [], sp = CO_SP[t.sp], nx = co.lvl < 4 ? t.lv[co.lvl + 1] : null, base = t.cost * cs();
  if (p.prison) return [{ n: 'Ton entreprise tourne sans toi', d: 'Tu es en détention', dis: 1, run: () => ['…', 'x'] }];
  if (sp && (!sp.cond || sp.cond(y))) L.push({ n: fv(sp.n), d: fv(sp.d), ic: sp.ic || CO_SEC[t.sec].ic, danger: sp.danger ? 1 : 0, run: () => coSpecial(co) });
  L.push({ n: 'Développer', d: 'Agrandir, qualité, réclame, mettre la main à la pâte', ic: 'trend', menu: () => [
    { n: nx ? `Passer au niveau supérieur : ${nx}` : 'Ton entreprise est au sommet', d: nx ? `${fmt(Math.round(base * EXPM[co.lvl + 1]))} · réputation ${40 + co.lvl * 10} requise` : '', dis: !nx, run: () => coGrow(co) },
    { n: 'Investir dans la qualité', d: fmt(Math.round(base * .3 * LVM[co.lvl] ** .7)), run: () => coQual(co) },
    { n: coPubN(), d: fmt(Math.round(base * .15 * LVM[co.lvl] ** .7)), run: () => coAd(co) },
    { n: 'Mettre la main à la pâte', d: 'Qualité et réputation en hausse, fatigue garantie', run: () => coWork(co) },
    { n: 'Augmenter les salaires', d: `Le moral de tes ${coStaffW()} remonte`, run: () => coPayRise(co, 1) },
    { n: 'Serrer les salaires', d: 'Moins de dépenses, moral en berne', run: () => coPayRise(co, -1) }
  ] });
  L.push({ n: 'Finances', d: `Trésorerie ${fmt(co.cash)}${co.debt ? ` · dette ${fmt(co.debt)}` : ''}`, ic: 'coin', menu: () => coFinMenu(co) });
  L.push({ n: 'Combines', d: 'Frauder, corrompre, espionner', ic: 'skull', c: '#a3a9bd', menu: () => [
    { n: yearNow() < 476 ? 'Cacher une partie des recettes' : 'Frauder le fisc', d: `${cap1(coFisc())} ne ${coPl() ? 'verront' : 'verra'} rien. Peut-être.`, danger: 1, run: () => coFraud(co) },
    { n: 'Espionner un concurrent', d: 'Voler ses recettes, ses clients, ses secrets', danger: 1, run: () => coSpy(co) }
  ] });
  L.push({ n: 'Céder ou fermer', d: `Valeur estimée : ${fmt(Math.round(coVal(co) * co.own))}`, ic: 'key', menu: () => [
    { n: 'Vendre l\'entreprise', d: `Environ ${fmt(Math.round(coVal(co) * co.own))}`, danger: 1, run: () => coSell(co) },
    { n: 'Fermer et liquider', d: 'Tu récupères la trésorerie, moins les dettes', danger: 1, run: () => coClose(co) }
  ] });
  return L;
}
function coFinMenu(co) {
  const p = S.p, y = yearNow(), t = coT(co.t), bank = coBank(), base = t.cost * cs() * LVM[co.lvl] ** .7, L = [];
  L.push({ n: 'Politique de dividendes', d: `Actuellement : ${Math.round(co.div * 100)} % des bénéfices pour toi`, menu: () => [[0, 'Tout réinvestir'], [.3, 'Un tiers pour toi'], [.7, 'Te servir largement']].map(([v, n]) => ({ n, d: `${Math.round(v * 100)} % des bénéfices`, run: () => { co.div = v; return [`Dividendes : ${n.toLowerCase()}. ${v >= .7 ? 'Tes ' + coStaffW() + ' grincent des dents.' : v === 0 ? 'Ton entreprise te remercie, ton compte en banque moins.' : 'Un bon compromis.'}`, 'n']; } })) });
  L.push({ n: 'Renflouer la caisse', d: 'Mettre ton argent dans l\'entreprise', menu: () => [.25, .5, 1, 3].map(k => { const m = Math.max(10, Math.round(base * k / 10) * 10); return { n: `Injecter ${fmt(m)}`, d: p.money < m ? 'Pas assez d\'argent' : '', dis: p.money < m, run: () => { if (p.money < m) return ['Pas assez d\'argent.', 'x']; fx({ money: -m }); co.cash += m; return [`Tu injectes ${fmt(m)} dans « ${co.n} ». Trésorerie : ${fmt(co.cash)}.`, 'n']; } }; }) });
  if (co.cash > 0) L.push({ n: 'Te verser une prime exceptionnelle', d: `Jusqu'à ${fmt(Math.round(co.cash * .5))}`, run: () => { if (coLim(co, 'prime')) return ['Une prime par an, sinon ça finit au tribunal.', 'x']; const m = Math.round(co.cash * .5); co.cash -= m; const net = Math.round(m * C().tax); fx({ money: net }); co.mor = clamp(co.mor - 6); return [`Tu te verses une prime de ${fmt(m)} (${fmt(net)} une fois les impôts payés). Tes ${coStaffW()} l'apprennent par la machine à café.`.replace(' par la machine à café', y < 1950 ? ' par les ragots' : ' par la machine à café'), 'g']; } });
  if (bank) L.push({ n: `Emprunter auprès ${deArt(bank).replace(/^de un /, 'd\'un ')}`, d: `${fmt(Math.round(base * 2 / 10) * 10)} à ${Math.round(coRate() * 100)} % par an`, run: () => { if (coLim(co, 'loan')) return ['Ton banquier t\'a déjà vu cette année. Il a fermé les volets.', 'x']; if (co.debt > base * 6) return ['On te refuse : ton entreprise est déjà trop endettée.', 'x']; if (co.rep < 30 && chance(.5)) return ['Refus : ta réputation ne rassure personne.', 'b']; const m = Math.round(base * 2 / 10) * 10; co.cash += m; co.debt += m; return [`${cap1(bank)} te prête ${fmt(m)}. ${y < 1600 ? 'Il a fait jurer sur les Évangiles que tu rembourserais.' : 'Signature, poignée de main, et trente pages en petits caractères.'}`, 'n']; } });
  if (co.debt > 0) L.push({ n: 'Rembourser la dette', d: `Reste ${fmt(co.debt)}`, run: () => { const m = Math.min(co.debt, Math.max(0, co.cash)); if (m <= 0) return ['La caisse est vide : impossible de rembourser.', 'x']; co.debt -= m; co.cash -= m; return [`Tu rembourses ${fmt(m)}.${co.debt <= 0 ? ' Plus un sou de dette !' : ''}`, 'g']; } });
  if (y >= 1600 && co.lvl >= 1 && co.own > .4) L.push({ n: y >= 1990 ? 'Lever des fonds auprès d\'investisseurs' : 'Faire entrer des associés', d: `Cède 20 % des parts contre environ ${fmt(Math.round(coVal(co) * .25))}`, run: () => { if (coLim(co, 'assoc')) return ['Les investisseurs veulent voir tes résultats avant de remettre au pot.', 'x']; const m = Math.round(coVal(co) * .25); co.cash += m; co.own = Math.round((co.own - .2) * 100) / 100; return [`${y >= 1990 ? 'Des investisseurs en baskets blanches' : 'Des associés fortunés'} mettent ${fmt(m)} dans l'affaire contre 20 % des parts. Il te reste ${Math.round(co.own * 100)} %.`, 'g']; } });
  if (y >= 1720 && co.lvl >= 3 && !co.pub) L.push({ n: 'Introduire en Bourse', d: `Vendre 35 % des parts au public : environ ${fmt(Math.round(coVal(co) * .35))}`, run: () => coIPO(co) });
  if (co.pub && co.own < 1) L.push({ n: 'Racheter des actions', d: 'Remonter de 10 % au capital', run: () => { const m = Math.round(coVal(co) * .1); if (p.money < m) return [`Il te faut ${fmt(m)}.`, 'x']; fx({ money: -m }); co.own = Math.min(1, Math.round((co.own + .1) * 100) / 100); return [`Tu rachètes 10 % du capital. Tu détiens ${Math.round(co.own * 100)} %.`, 'g']; } });
  return L;
}
const coRate = (y = yearNow()) => y < 1600 ? .2 : y < 1800 ? .1 : loanRate(y) + .02;
function coGrow(co) {
  const t = coT(co.t), y = yearNow();
  if (co.lvl >= 4) return ['Ton entreprise est déjà au sommet.', 'x'];
  const c = Math.round(t.cost * cs() * EXPM[co.lvl + 1]), need = 40 + co.lvl * 10;
  if (co.rep < need) return [`Ta réputation (${co.rep}) est trop faible : il faut ${need} pour passer au niveau supérieur.`, 'x'];
  if (co.cash < c) return [`Il faut ${fmt(c)} dans la caisse de l'entreprise (elle en a ${fmt(co.cash)}). Renfloue ou emprunte.`, 'x'];
  co.cash -= c; co.lvl++; co.q = clamp(co.q - 5); fx({ happy: 10 });
  if (co.lvl >= 4) S.p.flags.magnat = 1;
  return [`« ${co.n} » devient : ${t.lv[co.lvl]}. ${['', 'Tu embauches, tu agrandis, tu ne dors plus.', 'Tu as maintenant un bureau, et quelqu\'un pour te dire que tu as un rendez-vous.', 'Ton nom est sur toutes les lèvres, et sur les façades.', 'On parle de toi comme d\'un capitaine d\'industrie. Tes concurrents te détestent cordialement.'][co.lvl]}`, 'big'];
}
function coQual(co) {
  const t = coT(co.t), c = Math.round(t.cost * cs() * .3 * LVM[co.lvl] ** .7);
  if (coLim(co, 'qual')) return ['Les travaux de cette année sont déjà lancés.', 'x'];
  if (co.cash < c) return [`Il faut ${fmt(c)} dans la caisse.`, 'x'];
  co.cash -= c; const g = rnd(6, 12); co.q = clamp(co.q + g);
  return [pick(['Meilleurs matériaux, meilleurs outils, meilleurs produits. Tes clients le sentent.', 'Tu changes de fournisseurs et tu formes tes équipes. La qualité grimpe.', 'Tu traques chaque défaut. Ton entreprise devient une référence.']) + ` (qualité +${g})`, 'g'];
}
function coAd(co) {
  const t = coT(co.t), c = Math.round(t.cost * cs() * .15 * LVM[co.lvl] ** .7), y = yearNow();
  if (coLim(co, 'ad')) return ['Ta campagne de cette année tourne déjà.', 'x'];
  if (co.cash < c) return [`Il faut ${fmt(c)} dans la caisse.`, 'x'];
  co.cash -= c; const g = rnd(4, 12) + (chance(.1) ? 10 : 0); co.rep = clamp(co.rep + g);
  const txt = y < -3000 ? 'Ton signe à l\'ocre est peint sur tous les rochers de la vallée. Les clans voisins savent où te trouver.' : y < 476 ? `Des réclames peintes sur tous les murs de la ville : « ${co.n}, le meilleur de l'Empire ! »` : y < 1450 ? `Le crieur public hurle ton nom à chaque carrefour : « ${co.n} ! ${co.n} ! »` : y < 1830 ? 'Tes affiches couvrent les murs de la ville. Certaines sont même collées à l\'endroit.' : y < 1930 ? 'Ta réclame dans les journaux fait sourire tout Paris.' : y < 1968 ? 'Ta réclame passe à la radio entre deux chansons. Tout le monde fredonne ton slogan.' : y < 2008 ? 'Ton spot télé passe avant le journal de 20 heures. Ta mère t\'appelle pour te féliciter.' : 'Des influenceurs font semblant d\'adorer tes produits. Ça marche.';
  return [`${txt} (réputation +${g})`, 'g'];
}
function coWork(co) {
  if (coLim(co, 'work')) return ['Tu y passes déjà tes jours et tes nuits.', 'x'];
  co.q = clamp(co.q + rnd(2, 5)); co.rep = clamp(co.rep + rnd(1, 3)); co.mor = clamp(co.mor + 3); fx({ health: -2, happy: -2 });
  return [pick(['Tu as bossé au milieu de tes équipes toute la semaine. Elles te respectent un peu plus.', 'Tu as tout vérifié toi-même, jusqu\'aux poignées de porte.', 'Tu as servi les clients en personne. Certains t\'ont pris pour un employé.']), 'g'];
}
function coPayRise(co, dir) {
  if (coLim(co, 'pay')) return ['Une négociation salariale par an, c\'est suffisant.', 'x'];
  if (dir > 0) { co.mor = clamp(co.mor + rnd(10, 18)); co.cst = (co.cst || 1) * 1.04; return [`Augmentation générale : tes ${coStaffW()} t'acclament. Tes comptables beaucoup moins.`, 'g']; }
  co.mor = clamp(co.mor - rnd(12, 20)); co.cst = Math.max(.85, (co.cst || 1) * .96);
  return [`Tu gèles les salaires et tu supprimes les primes. Tes ${coStaffW()} font la tête, et parlent de grève.`, 'b'];
}
function coIPO(co) {
  const p = S.p, y = yearNow();
  if (coLim(co, 'ipo')) return ['Le dossier est déjà chez les régulateurs.', 'x'];
  const m = Math.round(coVal(co) * .35 * (.8 + R() * .5)); co.own = Math.round((co.own - .35) * 100) / 100; co.pub = 1; co.mood = 1;
  fx({ money: m, happy: 15 }); p.fame = clamp((p.fame || 0) + 8);
  return [`${y < 1800 ? 'Les actions de' : y < 1990 ? 'Premier jour de cotation à la Bourse pour' : 'Introduction en Bourse réussie pour'} « ${co.n} ». ${y < 1900 ? 'Les agents de change s\'arrachent tes titres.' : 'Tu sonnes la cloche, le cours grimpe, tu pleures un peu.'} Tu encaisses ${fmt(m)} et tu gardes ${Math.round(co.own * 100)} % du capital.`, 'big'];
}
function coFraud(co) {
  const y = yearNow();
  if (coLim(co, 'fraud')) return ['Tu as déjà maquillé les comptes cette année. N\'abuse pas.', 'x'];
  co.fraud = (co.fraud || 0) + 1;
  const g = Math.round(Math.abs(co.rev || coT(co.t).rev * cs()) * .08);
  if (chance(.12 + co.fraud * .05)) { co.rep = clamp(co.rep - 15); const f = g * 3; co.cash -= f; if (chance(.4)) return arrest(rnd(1, 3), `Contrôle surprise : ${coFisc()} ${coPl() ? 'découvrent' : 'découvre'} ta double comptabilité.`); return [`${cap1(coFisc())} ${coPl() ? 't\'ont' : 't\'a'} ${y < 1789 ? G('pris', 'prise') + ' la main dans le sac' : G('redressé', 'redressée')} : amende de ${fmt(f)}, et ta réputation en prend un coup.`, 'b']; }
  co.cash += g; return [pick([`Une deuxième comptabilité, rangée dans un tiroir fermé à clé : tu caches ${fmt(g)} ${aFisc()}.`, `Des factures imaginaires, un fournisseur fantôme : ${fmt(g)} de plus dans la caisse.`]), 'n'];
}
function coSpy(co) {
  if (coLim(co, 'spy')) return ['Ton espion est grillé pour cette année.', 'x'];
  if (chance(.55 + luck() * .2)) { co.q = clamp(co.q + rnd(5, 10)); co.rep = clamp(co.rep + rnd(2, 5)); return [pick(['Ton espion revient avec les secrets de fabrication du concurrent. Tu les améliores, évidemment.', 'Tu débauches le meilleur employé de ton concurrent avec ses carnets d\'adresses.']), 'g']; }
  co.rep = clamp(co.rep - rnd(8, 15)); if (chance(.2)) return arrest(rnd(.5, 1.5), 'Ton espion s\'est fait prendre et t\'a dénoncé.');
  return ['Ton espion s\'est fait prendre. Toute la ville se moque de toi.', 'b'];
}
function coSell(co) {
  const p = S.p, m = Math.round(coVal(co) * co.own * (.8 + R() * .3));
  p.cos = p.cos.filter(c => c !== co); fx({ money: m });
  return [`Tu vends « ${co.n} » pour ${fmt(m)}. ${m > coCost(coT(co.t)) * 5 ? 'Belle sortie : tu peux t\'acheter une île, ou au moins un bateau.' : 'Tu signes la cession avec un pincement au cœur.'}`, 'g'];
}
function coClose(co) {
  const p = S.p, net = Math.round((co.cash - co.debt) * co.own);
  p.cos = p.cos.filter(c => c !== co); if (net > 0) fx({ money: net }); else if (yearNow() < 1925) fx({ money: net });
  return [`« ${co.n} » ferme ses portes. ${net > 0 ? `Il te reste ${fmt(net)} après liquidation.` : net < 0 && yearNow() < 1925 ? `Tu dois éponger ${fmt(-net)} de dettes sur tes propres deniers.` : 'Les dettes sont effacées avec l\'entreprise. Il te reste les souvenirs.'}`, 'n'];
}

/* ---------- Les actions spéciales de chaque métier ---------- */
/* c : coût (× mise de départ) · p : chance · g : gain (× recettes annuelles) · r : réputation en cas de succès / d'échec */
const CO_SP = {
  parure: { n: 'Créer une parure pour la cheffe du clan', d: 'Si elle l\'aime, tous les clans la voudront', c: .1, p: .55, g: .6, r: [12, -6], win: ['Un collier de coquillages et de dents de cerf : la cheffe ne le quitte plus. Tous les clans en veulent un.'], lose: ['La cheffe trouve ton collier « trop chargé ». Elle le donne à son chien.'] },
  menhir: { n: 'Dresser un alignement de menhirs', d: 'Des centaines de pierres alignées, pour des raisons que personne n\'expliquera jamais', c: .2, p: .55, g: .9, r: [12, -8], danger: 1, win: ['Trois cents menhirs parfaitement alignés. Les archéologues se demanderont pendant cinq mille ans à quoi ça servait. Toi aussi.'], lose: ['Un menhir bascule pendant le levage. Tes ouvriers ont eu très peur, et ton client très honte.'] },
  sel: { n: 'Creuser une nouvelle galerie', d: 'Le sel vaut de l\'or, mais la montagne est capricieuse', c: .15, p: .6, g: .6, r: [5, -8], danger: 1, win: ['Un filon de sel d\'une pureté rare. Les marchands viennent de très loin pour l\'acheter.'], lose: ['La galerie s\'effondre. Il faut des mois pour tout déblayer.'] },
  cuvee: { n: 'Créer une grande cuvée', d: 'Le millésime dont on parlera dans cent ans', c: .1, p: .5, g: .6, r: [12, -6], win: ['Ta cuvée est exceptionnelle. Les plus grandes tables se l\'arrachent, les connaisseurs en pleurent.'], lose: ['Un été pourri, une vendange ratée : ta grande cuvée a un goût de vinaigre.'] },
  silex: { n: 'Ouvrir une nouvelle veine de silex', d: 'Du silex parfait, si le terrain ne s\'effondre pas', c: .1, p: .6, g: .5, r: [6, -4], win: ['Une veine de silex noir, parfait, sans défaut. Tous les clans veulent tes lames.'], lose: ['La veine s\'effondre. Tu y laisses un panier et un ongle.'] },
  expe: { n: y => y < -3000 ? 'Monter une expédition d\'échange' : y < 1450 ? 'Armer un navire pour un long voyage' : y < 1800 ? 'Armer une flotte pour les Indes' : 'Lancer une grande expédition commerciale', d: 'Fortune assurée, ou naufrage', c: .5, p: .55, g: 1.4, r: [8, -6], danger: 1, win: ['Ton expédition revient chargée jusqu\'au mât : épices, soieries, ambre. Tu décuples ta mise.', 'Tes marchandises se vendent trois fois plus cher que prévu là-bas. Retour triomphal.'], lose: ['Tempête, pirates ou les deux : ton expédition ne revient jamais.', 'Tes marchandises arrivent pourries. Le voyage n\'a servi qu\'à nourrir les rats.'] },
  peinture: { n: 'Peindre la grande grotte d\'un clan puissant', d: 'Une commande prestigieuse', c: .1, p: .6, g: .6, r: [10, -5], win: ['Des taureaux immenses, des chevaux au galop : le clan en pleure d\'émotion. Ta réputation traverse les montagnes.'], lose: ['Le chef trouve que ton mammouth ressemble à sa belle-mère. Commande annulée.'] },
  four: { n: 'Cuire une très grande fournée', d: 'Tout le village a passé commande', c: .1, p: .6, g: .5, r: [5, -5], win: ['Cent jarres parfaites sortent du four. Le village entier a de quoi stocker son grain.'], lose: ['Le four éclate : cent jarres en morceaux. Tu inventes la mosaïque malgré toi.'] },
  troupeau: { n: 'Agrandir le troupeau', d: 'Plus de bêtes, plus de lait, plus de loups', c: .2, p: .6, g: .5, r: [5, -4], win: ['Ton troupeau double. Tu as tellement de lait que tu inventes le fromage.'], lose: ['Les loups ont mangé la moitié des nouvelles bêtes. Ils te remercient.'] },
  commande: { n: y => y < 476 ? 'Décrocher la commande du chef de guerre' : y < 1789 ? 'Décrocher une commande du seigneur' : 'Décrocher une grosse commande', d: 'Un gros client, de gros délais', c: .05, p: .5, g: .8, r: [8, -6], win: ['Commande décrochée et livrée à temps. Ton client puissant fait ta publicité partout.'], lose: ['Livraison en retard : ton client refuse de payer et le fait savoir.'] },
  brasser: { n: 'Créer une nouvelle recette', d: 'La boisson qui fera ta fortune, ou ta honte', c: .1, p: .55, g: .6, r: [10, -6], win: ['Ta nouvelle recette fait un triomphe. On fait la queue devant chez toi dès l\'aube.', 'Les moines du coin veulent ta recette. Tu refuses. Ils prient pour toi, par vengeance.'], lose: ['Ta nouvelle recette a un goût de chaussette. Tu en as vendu trois, à des étrangers.'] },
  menu: { n: 'Créer un plat signature', d: 'Le plat dont toute la ville parlera', c: .05, p: .55, g: .5, r: [10, -8], win: ['Ton plat signature fait sensation. Les clients reviennent juste pour lui.'], lose: ['Intoxication générale : ton plat signature a envoyé douze clients aux latrines.'] },
  urine: { n: 'Collecter l\'urine de toute la ville', d: 'La matière première de ta foulerie', c: .05, p: .7, g: .5, r: [4, -3], win: [y => `Tu installes des jarres à chaque coin de rue : les passants se soulagent, tu blanchis les toges.${y >= 70 ? ' L\'empereur Vespasien a taxé l\'urine, mais comme il dit : « l\'argent n\'a pas d\'odeur ».' : ''}`], lose: ['Une jarre se renverse sur le forum, en pleine fête. Ta réputation sent mauvais.'] },
  jeux: { n: 'Organiser de grands jeux', d: 'Gloire, sang et sesterces', c: .2, p: .6, g: 1, r: [12, -8], danger: 1, win: ['Tes gladiateurs font un spectacle mémorable. La foule scande le nom de ton école.', 'Ton champion triomphe dans l\'arène. Les dames de la haute société lui envoient des billets doux.'], lose: ['Ton meilleur gladiateur meurt au premier assaut. La foule siffle, tu perds une fortune.'] },
  banalite: { n: 'Faire respecter la banalité', d: 'Les paysans doivent moudre chez toi, et payer', c: .02, p: .6, g: .4, r: [-2, -10], win: ['Les paysans paient leur droit de mouture en maugréant. Ta caisse déborde de farine.'], lose: ['Les paysans se révoltent contre ton monopole et cassent la roue du moulin.'] },
  foire: { n: y => y < 1320 ? 'Vendre aux foires de Champagne' : 'Vendre aux grandes foires', d: 'Les marchands de toute l\'Europe y viennent', c: .1, p: .6, g: .6, r: [8, -5], win: ['Tes draps s\'arrachent : un marchand italien t\'en commande pour dix ans.'], lose: ['Des brigands ont attaqué ton convoi sur la route de la foire.'] },
  cathedrale: { n: 'Décrocher le chantier d\'une cathédrale', d: 'Un chantier qui durera plus longtemps que toi', c: .05, p: .45, g: 1.2, r: [15, -6], win: ['L\'évêque te confie le chantier de sa cathédrale. Tes arrière-petits-enfants le finiront peut-être.'], lose: ['L\'évêque a préféré un concurrent qui a promis des gargouilles plus moches.'] },
  roi: { n: y => y < 476 ? 'Prêter au gouverneur' : y < 1789 ? 'Prêter de l\'argent au roi' : 'Prêter à l\'État', d: 'Des intérêts énormes, s\'il rembourse', c: .8, p: .55, g: 1.5, r: [10, -10], danger: 1, win: ['Le souverain rembourse avec de gros intérêts et te remercie publiquement. Ta banque devient incontournable.'], lose: [y => y < 1400 ? 'Le roi refuse de rembourser et te fait accuser d\'usure. Tu perds tout ce que tu lui avais prêté.' : 'Le souverain se déclare en faillite. Ton argent est parti, avec ses excuses.'] },
  pamphlet: { n: y => y < 1881 ? 'Imprimer un pamphlet interdit' : 'Imprimer un journal à scandale', d: y => y < 1881 ? 'Gros succès en douce, mais la censure veille' : 'Les gros titres font vendre', c: .05, p: .6, g: .6, r: [6, -6], danger: 1, risk: { y: [1520, 1881], jail: .3, die: .05, txt: 'Brûlé·e sur le bûcher avec tes livres, comme un certain imprimeur lyonnais en 1546.' }, win: ['Ton pamphlet circule sous le manteau dans toute la ville. Tout le monde l\'a lu, personne ne l\'avoue.', 'Ton tirage est épuisé en une journée. Les colporteurs en redemandent.'], lose: ['La police saisit tout le tirage et ferme ton atelier un mois.'] },
  mode: { n: 'Lancer une nouvelle collection', d: 'La mode de la saison prochaine, ou le ridicule', c: .1, p: .55, g: .7, r: [12, -8], win: ['Ta collection fait fureur : toute la ville s\'habille comme tu l\'as décidé.', 'Une reine, une star ou une influenceuse porte tes créations. Rupture de stock.'], lose: ['Ta collection est jugée « d\'un goût douteux ». Les gazettes en font des caricatures.'] },
  privilege: { n: 'Obtenir un privilège royal', d: 'Un monopole signé par le roi, contre quelques « présents »', c: .1, p: .5, g: .8, r: [12, -6], win: ['Le roi t\'accorde un privilège exclusif : personne d\'autre n\'a le droit de produire ce que tu fabriques.'], lose: ['Ton dossier se perd entre deux ministres. Les « présents », eux, ne se sont pas perdus.'] },
  philo: { n: y => y < 1789 ? 'Accueillir les philosophes' : y < 1800 ? 'Accueillir les révolutionnaires' : y < 1950 ? 'Accueillir les artistes' : 'Accueillir les intellos de la télé', d: 'Les beaux esprits attirent la clientèle', c: .03, p: .65, g: .4, r: [12, -6], win: ['Ton café devient le rendez-vous des beaux esprits. On y vient pour les voir, et on consomme.'], lose: [y => y < 1789 ? 'Un mouchard de la police s\'est glissé parmi les philosophes. Ton café est surveillé.' : 'Ils ont commandé un café pour six et refait le monde pendant huit heures.'] },
  porcelaine: { n: 'Percer le secret de la porcelaine', d: 'Le secret le mieux gardé des Chinois', c: .2, p: .4, g: 1, r: [15, -5], win: ['Tu trouves enfin le bon kaolin : ta porcelaine est blanche, fine et translucide. Les cours d\'Europe se l\'arrachent.'], lose: ['Ta « porcelaine » sort du four grise et cassante. On dirait du plâtre.'] },
  etoile: { n: y => y < 1926 ? 'Viser les éloges des critiques gastronomiques' : 'Viser une étoile au guide', d: 'La consécration, ou la dépression', c: .15, p: .45, g: .6, r: [15, -8], win: [y => y < 1926 ? 'Le plus célèbre gastronome de Paris écrit un éloge de ta table. Tu as six mois d\'attente.' : 'Tu décroches ton étoile. Tu pleures devant ta brigade, qui pleure aussi.'], lose: ['L\'inspecteur est venu le soir où ton chef était malade. Silence total dans le guide.'] },
  machines: { n: 'Installer de nouvelles machines', d: 'Plus de production, moins d\'ouvriers', c: .3, p: .65, g: .6, r: [4, -6], win: ['Tes nouvelles machines tournent jour et nuit. La production double.'], lose: [y => y < 1850 ? 'Des ouvriers furieux cassent tes nouvelles machines à coups de masse.' : 'Les machines tombent en panne la première semaine. Le fournisseur ne répond plus.'], mor: -15 },
  galerie: { n: 'Ouvrir une nouvelle galerie', d: 'Un filon plus riche, plus profond, plus dangereux', c: .2, p: .55, g: .8, r: [5, -12], danger: 1, win: ['La nouvelle galerie tombe sur un filon magnifique. Tes actionnaires sabrent le champagne.'], lose: ['Coup de grisou dans la nouvelle galerie : des mineurs y restent. La presse et les familles t\'accusent.'] },
  ligne: { n: y => y < 1919 ? 'Ouvrir une nouvelle ligne de chemin de fer' : 'Ouvrir une nouvelle ligne', d: 'De nouveaux voyageurs, de gros travaux', c: .3, p: .55, g: .8, r: [10, -8], win: ['La nouvelle ligne est inaugurée en fanfare. Le ministre coupe le ruban, toi tu comptes les billets.'], lose: ['Un accident sur la nouvelle ligne fait la une. Les voyageurs ont peur, ta ligne reste vide.'] },
  soldes: { n: 'Organiser des soldes monstres', d: 'Des foules, des bousculades, du chiffre', c: .05, p: .7, g: .4, r: [6, -6], win: ['Des foules enfoncent les portes à l\'ouverture. Tu as vendu en un jour ce que tu vends en un mois.'], lose: ['La bousculade tourne à l\'émeute pour une casserole en solde. Les journaux adorent.'] },
  apero: { n: 'Lancer une nouvelle marque d\'apéritif', d: 'L\'heure de l\'apéritif t\'appartient', c: .1, p: .55, g: .6, r: [10, -5], win: ['Ta marque devient l\'apéritif à la mode. Les terrasses ne commandent plus que ça.'], lose: ['Ta nouvelle liqueur a un goût de médicament. Les pharmaciens, eux, sont intéressés.'] },
  modele: { n: 'Lancer un nouveau modèle', d: 'Le produit de l\'année, ou un énorme flop', c: .4, p: .5, g: 1.2, r: [12, -10], danger: 1, win: ['Ton nouveau modèle est un triomphe. Les commandes affluent du monde entier.', 'La presse spécialisée l\'élit produit de l\'année. Ta chaîne tourne à plein.'], lose: ['Flop total : ton nouveau modèle a un défaut. Rappel général des produits, et honte nationale.'] },
  revue: { n: 'Monter une nouvelle revue', d: 'Plumes, paillettes et french cancan', c: .15, p: .55, g: .7, r: [12, -6], win: ['Ta nouvelle revue fait scandale, donc salle comble pendant deux ans.'], lose: ['Ta revue est un fiasco : la meneuse s\'est foulé la cheville le soir de la première.'] },
  film: { n: 'Produire un film', d: 'Gloire, festivals, ou faillite', c: .5, p: .45, g: 1.4, r: [15, -10], danger: 1, win: ['Ton film triomphe en salles. La critique est conquise, le public aussi.', 'Ton film remporte un grand prix dans un festival. Tu montes les marches en larmes.'], lose: ['Ton film est un navet historique. Il ressort tous les ans dans les émissions de bêtisiers.'] },
  armee: { n: 'Vendre à l\'armée', d: 'Des commandes énormes, une réputation douteuse', c: .05, p: .6, g: 1, r: [-4, -10], win: ['L\'État te passe une commande gigantesque. Ta caisse déborde, ta conscience un peu moins.'], lose: ['Un député dénonce les « marchands de canons ». Commission d\'enquête et commande annulée.'] },
  budget: { n: 'Décrocher le budget d\'une grande marque', d: 'Une campagne nationale', c: .05, p: .5, g: .8, r: [12, -6], win: ['Tu décroches le budget d\'une grande marque. Ton slogan passe en boucle et entre dans le langage courant.'], lose: ['Ta présentation a fait un flop : ton slogan ressemblait trop à celui du concurrent.'] },
  heros: { n: 'Lancer un nouveau héros', d: 'Le prochain personnage culte, peut-être', c: .1, p: .45, g: .9, r: [15, -5], win: ['Ton nouveau héros devient culte : albums, produits dérivés, et bientôt un dessin animé.'], lose: ['Ton nouveau héros n\'intéresse personne. Il finit en pages de pub pour du fromage.'] },
  destination: { n: y => y < 2045 ? 'Ouvrir une nouvelle destination' : 'Ouvrir une nouvelle destination spatiale', d: 'Soleil, cocotiers, ou ennuis', c: .3, p: .55, g: .8, r: [10, -8], win: ['Ta nouvelle destination est complète toute la saison. Les clients en reviennent bronzés et ravis.'], lose: ['Un ouragan dévaste ta nouvelle destination la semaine de l\'ouverture.'] },
  franchise: { n: 'Ouvrir des franchises', d: 'Ton enseigne partout, avec l\'argent des autres', c: .1, p: .6, g: .7, r: [8, -6], win: ['Des dizaines de franchisés ouvrent sous ton enseigne. Tu touches des royalties en dormant.'], lose: ['Un franchisé sert de la viande douteuse sous ton nom. Scandale national.'] },
  minitel: { n: 'Ouvrir une messagerie rose', d: 'Le jackpot de la télématique, factures astronomiques à la clé', c: .05, p: .7, g: .8, r: [-2, -8], win: ['Ta messagerie cartonne : des milliers d\'inconnus discutent toute la nuit. Les factures des abonnés aussi.'], lose: ['Un reportage télé dénonce les messageries roses. Ta messagerie est montrée du doigt.'] },
  antenne: { n: y => y < 1981 ? 'Émettre sans autorisation (radio pirate)' : 'Faire un gros coup d\'antenne', d: 'L\'audience, à tout prix', c: .05, p: .55, g: .6, r: [12, -6], danger: 1, win: ['Ton coup d\'antenne fait parler toute la France. L\'audience explose.'], lose: ['Les autorités saisissent ton émetteur. Silence radio pendant un mois.'] },
  jeu: { n: 'Sortir un jeu', d: 'Le succès, ou des mois de travail à la poubelle', c: .3, p: .45, g: 1.3, r: [15, -10], danger: 1, win: ['Ton jeu cartonne : des millions de joueurs, des fans qui se tatouent ton logo.'], lose: ['Ton jeu sort plein de bugs. Les joueurs le notent 1 sur 10 et te harcèlent sur internet.'] },
  levee: { n: 'Lever des fonds', d: 'Des millions contre des parts, et un pitch en baskets', c: .02, p: .55, g: 0, r: [10, -6], lev: 1, win: ['Ton pitch avec des diagrammes en forme de fusée a convaincu : une levée de fonds historique !'], lose: ['Les investisseurs t\'écoutent poliment, puis te demandent ton « chemin vers la rentabilité ». Silence gêné.'] },
  gadget: { n: 'Vendre un gadget miracle', d: 'Acheté trois fois rien, revendu trente fois plus', c: .05, p: .6, g: .6, r: [-2, -10], win: ['Ton gadget « révolutionnaire » se vend par milliers. Il ne sert à rien, mais il est orange.'], lose: ['Les colis arrivent avec trois mois de retard et cassés. Avalanche de mauvais avis.'] },
  livreurs: { n: 'Recruter des livreurs indépendants', d: 'Pas de salaires, pas de cotisations, pas de soucis. En théorie.', c: .03, p: .55, g: .7, r: [-4, -12], danger: 1, win: ['Des centaines de livreurs indépendants pédalent pour toi. Ta croissance s\'envole.'], lose: ['Un tribunal requalifie tes livreurs en salariés. Rappel de cotisations et mauvaise presse.'] },
  influ: { n: 'Signer un influenceur star', d: 'Des millions d\'abonnés, et un caractère imprévisible', c: .1, p: .5, g: .8, r: [12, -12], win: ['Ton influenceur star fait exploser tes ventes avec un seul placement de produit.'], lose: ['Ton influenceur star s\'est fait épingler pour une arnaque. Bad buzz général.'] },
  jeton: { n: 'Lancer ton propre jeton', d: 'Un jeton qui monte jusqu\'à la Lune, ou s\'écrase', c: .05, p: .5, g: 1.5, r: [6, -15], danger: 1, risk: { y: [2013, 2300], jail: .2, txt: '' }, win: ['Ton jeton grimpe de 4 000 % en une semaine. Tu revends au sommet, sans trop expliquer comment.'], lose: ['Ton jeton s\'effondre en une nuit. Des milliers de petits épargnants te traitent d\'escroc.'] },
  clone: { n: 'Ressusciter une espèce disparue', d: 'Mammouth nain, dodo, ou pire', c: .2, p: .5, g: 1, r: [12, -10], danger: 1, win: ['Tes mammouths nains de compagnie sont l\'animal de l\'année. Les listes d\'attente font deux ans.'], lose: ['Ton tigre à dents de sabre s\'est échappé dans le centre commercial. Personne n\'est mort, mais tout le monde a eu peur.'] },
  contrat: { n: 'Remporter un contrat de distribution d\'eau', d: 'L\'or bleu, en pleine canicule', c: .05, p: .55, g: .8, r: [6, -6], win: ['Tu remportes le contrat de l\'eau d\'une grande ville. Avec les canicules, c\'est une mine d\'or.'], lose: ['Un concurrent a promis l\'eau moins chère. Tu soupçonnes qu\'elle vient d\'une flaque.'] },
  mars: { n: 'Vendre des parcelles sur Mars', d: 'Vue imprenable, air irrespirable', c: .05, p: .55, g: .9, r: [8, -8], win: ['Toutes tes parcelles martiennes trouvent preneur. Les acheteurs n\'iront jamais, mais ils sont propriétaires.'], lose: ['Une tempête de poussière a enseveli ton lotissement témoin. Les acheteurs se rétractent.'] }
};
function coSpecial(co) {
  const p = S.p, t = coT(co.t), sp = CO_SP[t.sp], y = yearNow();
  if (coLim(co, 'sp')) return ['Tu as déjà tenté ton grand coup cette année.', 'x'];
  const c = Math.round(t.cost * cs() * sp.c * LVM[co.lvl] ** .6);
  if (co.cash < c) return [`Il faut ${fmt(c)} dans la caisse de l'entreprise.`, 'x'];
  co.cash -= c;
  if (sp.risk && y >= sp.risk.y[0] && y < sp.risk.y[1]) {
    if (sp.risk.die && chance(sp.risk.die)) { die(sp.risk.txt.replace(/·e/g, G('', 'e'))); return ['…', 'x']; }
    if (sp.risk.jail && chance(sp.risk.jail * (1 - luck()))) { co.rep = clamp(co.rep + sp.r[1]); return arrest(rnd(1, 3), sp.lev ? '' : 'La justice s\'intéresse de près à tes activités.'); }
  }
  const ok = chance(sp.p + (co.rep - 50) / 250 + (co.q - 50) / 300 + luck() * .2);
  if (sp.lev) {
    if (!ok || co.own <= .3) { co.rep = clamp(co.rep + sp.r[1]); return [fv(pick(sp.lose)), 'b']; }
    const m = Math.round(Math.max(coVal(co), t.cost * cs() * 3) * (.3 + R() * .5)), share = .15; co.cash += m; co.own = Math.round((co.own - share) * 100) / 100; co.rep = clamp(co.rep + sp.r[0]); if (co.lvl < 4 && chance(.3)) co.lvl++;
    return [`${fv(pick(sp.win))} ${fmt(m)} contre ${Math.round(share * 100)} % des parts. Tu gardes ${Math.round(co.own * 100)} %.${co.lvl >= 3 && t.id === 'num_startup' ? ' On parle de licorne.' : ''}`, 'big'];
  }
  if (sp.mor) co.mor = clamp(co.mor + sp.mor);
  if (ok) { const g = Math.round(t.rev * LVM[co.lvl] * cs() * sp.g * (.6 + R() * .8)); co.cash += g; co.rep = clamp(co.rep + sp.r[0]); co.q = clamp(co.q + 2); return [`${fv(pick(sp.win))} (+${fmt(g)} pour l'entreprise)`, 'g']; }
  co.rep = clamp(co.rep + sp.r[1]);
  return [fv(pick(sp.lose)), 'b'];
}

/* ---------- L'année de l'entreprise ---------- */
function coYear() {
  const p = S.p, y = yearNow(); if (!p.cos || !p.cos.length || S.dead) return;
  for (const co of p.cos.slice()) {
    const t = coT(co.t); if (!t) { p.cos = p.cos.filter(c => c !== co); continue; }
    const age = y - co.y, base = t.rev * LVM[co.lvl] * cs();
    if (p.prison) { co.q = clamp(co.q - 5); co.rep = clamp(co.rep - 3); }
    const crisis = coCrisis(co, y), obs = co.obs ? .5 : 1;
    const vol = (.6 + co.rep / 100) * (.75 + co.q / 200) * crisis * obs * fameBiz();
    const rev = Math.max(0, Math.round(base * vol * (1 - t.v / 2 + R() * t.v) * (.85 + R() * .3)));
    const cost = Math.round(base * (1 - t.m) * (.4 + .6 * Math.min(vol, 2.2)) * (.92 + R() * .16) * (co.cst || 1) * (co.lvl >= 3 ? .95 : 1) + co.debt * coRate());
    const prof = rev - cost;
    co.rev = rev; co.prof = prof; co.cash += prof;
    let div = 0;
    if (prof > 0 && co.div > 0 && co.cash > 0) { const d = Math.round(Math.min(prof, co.cash) * co.div); co.cash -= d; div = Math.round(d * co.own * C().tax); fx({ money: div }); p.earned += div; }
    if (co.debt > 0 && co.cash > base * .2) { const r = Math.min(co.debt, Math.round(co.debt * .1)); co.debt -= r; co.cash -= r; }
    co.rep = clamp(co.rep + (co.q - co.rep) / 10 + rnd(-3, 3)); co.q = clamp(co.q - rnd(0, 2)); co.mor = clamp(co.mor + (55 - co.mor) / 8 + rnd(-4, 4));
    if (co.pub) co.mood = Math.max(.3, Math.min(2.5, (co.mood || 1) * (prof > 0 ? 1.05 : .92) * (.85 + R() * .3) * (crisis < 1 ? .85 : 1)));
    co.val = coVal(co);
    say(`« ${co.n} » : ${lc1(coRevW())} ${fmt(rev)}, ${prof >= 0 ? 'bénéfice' : 'perte'} de ${fmt(Math.abs(prof))}${div ? `, et ${fmt(div)} de dividendes pour toi` : ''}.`, prof >= 0 ? 'g' : 'b', 'Entreprise');
    /* risques du métier */
    if (t.sea && chance(.07)) { const l = Math.round(base * .4); co.cash -= l; say(`Un navire de ta compagnie « ${co.n} » a sombré ${y < 1800 ? 'avec sa cargaison, au large des côtes' : 'pendant une tempête'}. Perte : ${fmt(l)}.`, 'b', 'Entreprise'); }
    if (t.mine && chance(.05)) { co.rep = clamp(co.rep - 12); co.mor = clamp(co.mor - 20); const l = Math.round(base * .2); co.cash -= l; say(`Coup de grisou dans un puits de ta compagnie « ${co.n} ». Des mineurs sont morts. Les familles et les journaux t'accusent d'avoir négligé la sécurité.`, 'b', 'Entreprise'); }
    /* fin d'une époque */
    if (t.to != null && y > t.to && !co.obs) { co.obs = 1; queue('co_obsolete', { id: co.id }); }
    if (t.nat && y >= t.nat && p.country === 'FR' && !co.natDone) { co.natDone = 1; queue('co_nation', { id: co.id, why: t.natT }); }
    /* grandes dates françaises */
    if (p.country === 'FR') {
      if (y >= 1791 && y < 1795 && co.y < 1791 && !co.chap && guildFee(t, co.y)) { co.chap = 1; say('Loi Le Chapelier : les corporations sont abolies. Tout le monde peut ouvrir boutique sans payer la maîtrise. Ta concurrence va exploser.', 'n', 'Entreprise'); co.rep = clamp(co.rep - 5); }
      if (y >= 1796 && y < 1798 && co.y < 1796 && !co.assig && co.cash > 0) { co.assig = 1; co.cash = Math.round(co.cash * .25); say(`Les assignats ne valent plus rien : la trésorerie de ton entreprise « ${co.n} », gardée en papier, fond des trois quarts.`, 'b', 'Entreprise'); }
      if (y === 1936 && co.lvl >= 1 && !co.fp) { co.fp = 1; queue('co_frontpop', { id: co.id }); }
      if (y >= 1940 && y <= 1942 && !co.occ && co.lvl >= 1) { co.occ = 1; queue('co_occupation', { id: co.id }); }
      if (y >= 1945 && y <= 1946 && co.occ && !co.lib) { co.lib = 1; queue('co_liberation', { id: co.id }); }
      if (y >= 1982 && y <= 1983 && co.lvl >= 3 && ['industrie', 'finance'].includes(t.sec) && !co.natDone) { co.natDone = 1; queue('co_nation', { id: co.id, why: 'Le gouvernement de gauche nationalise les grands groupes industriels et les banques.' }); }
    }
    if (age === 100 || age === 200) { co.rep = clamp(co.rep + 10); say(`« ${co.n} » fête ses ${age} ans ! ${co.gen > 1 ? `Une maison familiale depuis ${co.gen} générations.` : 'Tu n\'étais pas là au début, mais tu coupes le gâteau.'}`, 'big', 'Entreprise'); }
    /* faillite */
    if (co.cash < -base * .25 && !S.queue.some(q => q.id === 'co_faillite' && q.ctx.id === co.id)) queue('co_faillite', { id: co.id });
    else if (chance(.32)) queue(pick(coEvPool(co)), { id: co.id });
  }
}
function coEvPool(co) {
  const t = coT(co.t), y = yearNow(), L = ['co_concu', 'co_commande', 'co_vol', 'co_talent', 'co_incendie'].concat(y >= -3000 ? ['co_inspect'] : []);
  if (co.mor < 45 && y >= 1700) L.push('co_greve', 'co_greve');
  if (co.lvl >= 2) L.push('co_rachat');
  if (y >= 1830) L.push('co_scandale');
  if (co.pub && co.own < .55) L.push('co_opa');
  return L;
}

/* ---------- Événements ---------- */
const coEv = (c) => coOf(c.id);
const coFiscV = (y = yearNow()) => /^les |et /.test(coFisc(y)) ? 'débarquent' : 'débarque';
ev({ id: 'co_found', title: 'Le nom de ton entreprise', keep: 1,
  t: (s, c) => { const t = coT(c.t); return `Tu te lances : ${lc1(t.n)}, mise de départ ${fmt(coCost(t))}. Reste à trouver un nom qui claque.`; },
  c: [0, 1, 2].map(i => [(s, c) => `« ${c.names[i]} »`, (s, c) => coCreate(c.t, c.names[i]), (s, c) => !!c.names[i]]).concat([['Finalement, non', () => ['Tu ranges ton projet dans un tiroir. Un jour, peut-être.', 'n']]])
});
const CO_GONE = ['Cette entreprise n\'existe plus.', 'x'];
ev({ id: 'co_concu', title: 'Un concurrent', keep: 1,
  t: (s, c) => { const co = coEv(c); return co ? `Un concurrent s'installe juste en face de ton établissement, « ${co.n} », avec des prix plus bas et un sourire insupportable.` : 'Un concurrent s\'installe en face.'; },
  c: [
    ['Lancer une guerre des prix', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const l = Math.round(Math.abs(co.rev) * .1); co.cash -= l; if (chance(.55)) { co.rep = clamp(co.rep + 6); return [`Tu casses les prix pendant six mois (${fmt(l)} de manque à gagner). Ton concurrent jette l'éponge.`, 'g']; } return [`Ton concurrent tient bon. Vous perdez de l'argent tous les deux, mais toi plus (${fmt(l)}).`, 'b']; }],
    ['Monter en gamme', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.q = clamp(co.q + 8); return ['Tu laisses le bas de gamme au concurrent et tu soignes la qualité. Les bons clients restent.', 'g']; }],
    ['Le racheter', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const m = Math.round(coT(co.t).cost * cs() * LVM[co.lvl] ** .7); if (co.cash < m) return [`Il te faudrait ${fmt(m)} dans la caisse. Tu fais avec.`, 'n']; co.cash -= m; co.rev = Math.round(co.rev * 1.15); co.rep = clamp(co.rep + 4); return [`Tu rachètes ton concurrent pour ${fmt(m)}. Il ouvre un nouveau commerce ailleurs, avec ton argent.`, 'n']; }],
    ['Saboter discrètement', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; if (chance(.6)) return [yearNow() < 1900 ? 'Une rumeur bien placée sur ses produits avariés, et ses clients le fuient.' : 'De faux avis catastrophiques en ligne, une rumeur bien placée : ses clients le fuient.', 'g']; co.rep = clamp(co.rep - 15); return ['Tu t\'es fait prendre. Toute la ville sait que tu joues sale.', 'b']; }]
  ] });
ev({ id: 'co_commande', title: 'La commande du siècle', keep: 1,
  t: (s, c) => { const co = coEv(c), y = yearNow(), who = y < -3000 ? 'Le chef d\'un clan voisin' : y < 476 ? 'Un riche notable de la cité' : y < 1789 ? 'Le seigneur du coin' : y < 1945 ? 'Un ministère' : 'Une multinationale'; return co ? `${who} veut passer une énorme commande à « ${co.n} ». C'est trois fois ta capacité, à livrer en un temps record.` : `${who} veut passer commande.`; },
  c: [
    ['Accepter et tout donner', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const g = Math.round(Math.abs(co.rev || coT(co.t).rev * cs()) * .4); if (chance(.6 + (co.q - 50) / 200)) { co.cash += g; co.rep = clamp(co.rep + 8); co.mor = clamp(co.mor - 8); return [`Livraison à l'heure, client ravi : ${fmt(g)} de plus dans la caisse. Tes équipes sont épuisées.`, 'g']; } co.rep = clamp(co.rep - 10); return ['Retards, défauts, client furieux. Il refuse de payer et le fait savoir partout.', 'b']; }],
    ['Accepter en sous-traitant une partie', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const g = Math.round(Math.abs(co.rev || coT(co.t).rev * cs()) * .15); co.cash += g; return [`Tu sous-traites la moitié et tu prends ta marge : ${fmt(g)}. Rien d'héroïque, mais c'est propre.`, 'g']; }],
    ['Refuser poliment', () => ['Tu refuses. Mieux vaut un client de moins qu\'une entreprise épuisée.', 'n']]
  ] });
ev({ id: 'co_inspect', title: 'Contrôle', keep: 1,
  t: (s, c) => { const co = coEv(c); return `${cap1(coFisc())} ${coFiscV()} chez « ${co ? co.n : 'ton entreprise'} » pour éplucher les comptes.`; },
  c: [
    ['Ouvrir grand tes livres de comptes', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; if (co.fraud) { const f = Math.round(Math.abs(co.rev || 1000) * .15 * co.fraud); co.cash -= f; co.fraud = 0; co.rep = clamp(co.rep - 8); return [`Ils trouvent tes petites combines. Redressement de ${fmt(f)}.`, 'b']; } return ['Tout est en règle. Le contrôleur repart presque déçu.', 'g']; }],
    ['Glisser une enveloppe', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const m = Math.round(Math.abs(co.rev || 1000) * .03); co.cash -= m; if (chance(.7)) { co.fraud = 0; return [`L'enveloppe de ${fmt(m)} disparaît dans une poche. Le contrôle est « concluant ».`, 'n']; } return arrest(rnd(1, 2), 'Le contrôleur était intègre, et il avait un micro.'); }],
    ['Noyer le contrôleur sous la paperasse', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; if (chance(.5)) return ['Douze cartons de factures dans le désordre. Le contrôleur abandonne au bout de trois jours.', 'g']; const f = Math.round(Math.abs(co.rev || 1000) * .05); co.cash -= f; return [`Le contrôleur, vexé, te colle une amende pour « obstruction » : ${fmt(f)}.`, 'b']; }]
  ] });
ev({ id: 'co_vol', title: 'La caisse est trouée', keep: 1,
  t: (s, c) => { const co = coEv(c); return yearNow() < 476 ? `Il manque des marchandises dans la réserve, chez « ${co ? co.n : 'toi'} ». Ton bras droit, si sympathique, porte depuis peu de bien beaux colliers.` : `Il manque de l'argent dans la caisse, chez « ${co ? co.n : 'toi'} ». Ton bras droit, si sympathique, mène grand train depuis quelques mois.`; },
  c: [
    ['Le virer sur-le-champ', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.mor = clamp(co.mor + 4); return ['Tu le mets dehors devant tout le monde. L\'exemple calme les autres.', 'n']; }],
    [() => yearNow() < -3000 ? 'Le traîner devant le conseil du clan' : yearNow() < 1000 ? 'Le traîner devant le juge' : 'Porter plainte', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; if (chance(.5)) { const m = Math.round(Math.abs(co.rev || 1000) * .04); co.cash += m; return [`Le tribunal le condamne à rembourser ${fmt(m)}. Tu en récupères une partie, un jour, peut-être.`, 'g']; } return ['Il a tout dépensé en chevaux, en fêtes et en montres. Tu ne récupères rien.', 'b']; }],
    ['Lui pardonner (il a des enfants)', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.mor = clamp(co.mor + 10); if (chance(.4)) { co.cash -= Math.round(Math.abs(co.rev || 1000) * .05); return ['Il recommence trois mois plus tard. La gentillesse a ses limites.', 'b']; } return ['Il pleure, il jure, et il devient l\'employé le plus fidèle du monde.', 'g']; }]
  ] });
ev({ id: 'co_talent', title: 'Une perle rare', keep: 1,
  t: (s, c) => { const co = coEv(c); if (!c.nm) { const x = npc(null, 18, 40); c.nm = x.first; c.g = x.gender; } const x = { gender: c.g }; return `${c.nm}, ${ag(x, 'ton meilleur', 'ta meilleure')} ${yearNow() < 1791 ? 'compagnon' : 'élément'} chez « ${co ? co.n : 'toi'} », a reçu une offre de la concurrence. Il faut l'augmenter, ou le laisser partir.`; },
  c: [
    ['Doubler son salaire', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.cst = (co.cst || 1) * 1.02; co.q = clamp(co.q + 8); return [`${c.nm} reste, ${c.g === 'F' ? 'ravie' : 'ravi'}. La qualité de ton entreprise s'en ressent.`, 'g']; }],
    ['L\'associer aux bénéfices', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.own = Math.max(.1, Math.round((co.own - .05) * 100) / 100); co.q = clamp(co.q + 10); co.mor = clamp(co.mor + 5); return [`Tu cèdes 5 % des parts à ${c.nm}. Motivation maximale.`, 'g']; }],
    ['Le laisser partir', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.q = clamp(co.q - 8); return [`${c.nm} part chez le concurrent, avec tes recettes dans sa tête.`, 'b']; }]
  ] });
ev({ id: 'co_incendie', title: 'Au feu !', keep: 1,
  t: (s, c) => { const co = coEv(c); return yearNow() < -3000 ? `Un feu mal éteint ravage en pleine nuit l'atelier de « ${co ? co.n : '…'} ». Le clan accourt avec des peaux mouillées.` : `Un incendie ravage en pleine nuit les locaux de ton entreprise, « ${co ? co.n : '…'} ».${yearNow() < 1800 ? ' Les voisins font la chaîne avec des seaux.' : ' Les pompiers arrivent en dix minutes.'}`; },
  c: [
    ['Tout reconstruire en mieux', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const l = Math.round(coT(co.t).cost * cs() * LVM[co.lvl] ** .7 * .5); co.cash -= yearNow() >= 1820 && chance(.6) ? Math.round(l * .3) : l; co.q = clamp(co.q + 5); return [`Tu reconstruis, plus grand et plus beau.${yearNow() >= 1820 ? ' L\'assurance couvre une partie des dégâts.' : ''}`, 'n']; }],
    ['Rouvrir avec les moyens du bord', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.q = clamp(co.q - 10); co.rep = clamp(co.rep - 4); return ['Tu rouvres dans les murs noircis. Ça sent le brûlé, mais ça tourne.', 'b']; }]
  ] });
ev({ id: 'co_greve', title: 'Grève !', keep: 1,
  t: (s, c) => { const co = coEv(c), y = yearNow(); return `Chez « ${co ? co.n : 'toi'} », tes ${coStaffW()} croisent les bras. ${y < 1864 ? 'La grève est interdite, mais ils s\'en moquent.' : y < 1936 ? 'Ils chantent L\'Internationale devant la porte.' : 'Ils occupent les locaux et font des barbecues devant l\'entrée.'}`; },
  c: [
    ['Négocier des augmentations', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.cst = (co.cst || 1) * 1.05; co.mor = clamp(co.mor + 25); return ['Accord signé : augmentations, une pause en plus, et le travail reprend.', 'n']; }],
    ['Tenir bon', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const l = Math.round(Math.abs(co.rev || 1000) * .15); co.cash -= l; if (chance(.5)) { co.mor = clamp(co.mor + 5); return [`Trois semaines de grève (${fmt(l)} de perdus), puis le travail reprend, la rage au ventre.`, 'n']; } co.rep = clamp(co.rep - 8); return [`La grève dure deux mois. Tu perds ${fmt(l)} et les journaux parlent de toi en mal.`, 'b']; }],
    [s => yearNow() < 1900 ? 'Appeler la troupe' : 'Faire appel à des briseurs de grève', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.rep = clamp(co.rep - 15); co.mor = clamp(co.mor - 20); return [yearNow() < 1900 ? 'La troupe charge les grévistes. Le travail reprend, dans un silence de mort. Toute la ville te déteste.' : 'Les briseurs de grève passent en force. Le travail reprend, mais tes employés te haïssent.', 'b']; }]
  ] });
ev({ id: 'co_rachat', title: 'Une offre de rachat', keep: 1,
  t: (s, c) => { const co = coEv(c); if (co) c.m = c.m || Math.round(coVal(co) * co.own * (1.2 + R() * .8)); return co ? `${yearNow() < 1800 ? 'Un riche marchand' : yearNow() < 1970 ? 'Un grand industriel' : 'Un fonds d\'investissement'} veut racheter « ${co.n} ». Son offre : ${fmt(c.m)}, bien au-dessus de sa valeur.` : 'Une offre de rachat.'; },
  c: [
    ['Accepter et encaisser', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; s.p.cos = s.p.cos.filter(x => x !== co); fx({ money: c.m, happy: 10 }); return [`Tu vends « ${co.n} » pour ${fmt(c.m)}. Tu signes, tu trinques, tu te demandes ce que tu vas faire de tes journées.`, 'big']; }],
    ['Faire monter les enchères', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; if (chance(.5)) { const m = Math.round(c.m * 1.3); s.p.cos = s.p.cos.filter(x => x !== co); fx({ money: m, happy: 12 }); return [`Ton bluff marche : il monte à ${fmt(m)}. Vendu.`, 'big']; } return ['Il trouve ta contre-offre ridicule et va acheter ton concurrent.', 'n']; }],
    ['Refuser : ce n\'est pas à vendre', () => ['Tu refuses. Ton entreprise, c\'est ton bébé.', 'n']]
  ] });
ev({ id: 'co_scandale', title: 'Scandale', keep: 1,
  t: (s, c) => { const co = coEv(c); return `${yearNow() < 1950 ? 'Les journaux' : yearNow() < 2005 ? 'Le journal de 20 heures' : 'Les réseaux sociaux'} accusent « ${co ? co.n : 'ton entreprise'} » de vendre des produits dangereux. Une photo circule, peu flatteuse.`; },
  c: [
    ['Tout rappeler et t\'excuser', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const l = Math.round(Math.abs(co.rev || 1000) * .12); co.cash -= l; co.rep = clamp(co.rep - 4); return [`Rappel général (${fmt(l)}) et excuses publiques. On te pardonne, à moitié.`, 'n']; }],
    ['Nier en bloc', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; if (chance(.45)) return ['L\'affaire se tasse. Une autre polémique occupe déjà tout le monde.', 'g']; co.rep = clamp(co.rep - 20); return ['De nouvelles preuves sortent. Ton déni passe très mal. Boycott.', 'b']; }],
    ['Accuser un concurrent de complot', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.rep = clamp(co.rep + (chance(.3) ? 3 : -12)); return ['Ta contre-attaque est commentée partout. Personne ne sait plus qui croire.', 'n']; }]
  ] });
ev({ id: 'co_opa', title: 'OPA hostile', keep: 1,
  t: (s, c) => { const co = coEv(c); return co ? `Un groupe rachète en douce les actions de ton entreprise, « ${co.n} », en Bourse. Avec seulement ${Math.round(co.own * 100)} % du capital, tu risques de perdre le contrôle.` : 'Une OPA.'; },
  c: [
    ['Racheter des actions pour te défendre', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const m = Math.round(coVal(co) * .15); if (s.p.money < m) { s.p.cos = s.p.cos.filter(x => x !== co); const g = Math.round(coVal(co) * co.own); fx({ money: g }); return [`Il te faudrait ${fmt(m)}. Tu perds le contrôle : le raider rachète tes parts ${fmt(g)} et te remercie poliment.`, 'b']; } fx({ money: -m }); co.own = Math.min(1, Math.round((co.own + .15) * 100) / 100); return [`Tu sors ${fmt(m)} et tu remontes à ${Math.round(co.own * 100)} % du capital. Le raider recule.`, 'g']; }],
    ['Vendre au raider', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const g = Math.round(coVal(co) * co.own * 1.4); s.p.cos = s.p.cos.filter(x => x !== co); fx({ money: g }); return [`Tu cèdes tes parts avec une belle prime : ${fmt(g)}. Le raider démantèle ton entreprise dans la foulée.`, 'n']; }]
  ] });
ev({ id: 'co_faillite', title: 'Au bord de la faillite', keep: 1,
  t: (s, c) => { const co = coEv(c); return co ? `La caisse de ton entreprise, « ${co.n} », est à ${fmt(co.cash)}. Les fournisseurs ne livrent plus, ${coStaffW()} et créanciers font la queue devant ta porte.` : 'Faillite.'; },
  c: [
    ['Renflouer avec ta fortune personnelle', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const m = -co.cash + Math.round(coT(co.t).rev * cs() * .1); fx({ money: -m }); co.cash = Math.round(coT(co.t).rev * cs() * .1); co.rep = clamp(co.rep - 4); return [`Tu vides tes poches (${fmt(m)}) pour sauver « ${co.n} ». Ton banquier te trouve très courageux, ou très inconscient.`, 'n']; }, (s, c) => { const co = coEv(c); return co && s.p.money >= -co.cash; }],
    ['Déposer le bilan', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const p = s.p, y = yearNow(); p.cos = p.cos.filter(x => x !== co); p.flags.failli = 1; fx({ happy: -15 });
      if (y < 1867 && chance(.5)) return arrest(rnd(1, 3), `« ${co.n} » fait faillite, et à ton époque on met les débiteurs en prison.`);
      if (y < 1925) { const l = Math.min(Math.max(0, p.money), Math.round(-co.cash * .5)); fx({ money: -l }); return [`Faillite. Les créanciers saisissent ${fmt(l)} sur tes biens personnels.`, 'b']; }
      return [`Liquidation judiciaire pour « ${co.n} ». Tes dettes disparaissent avec la société, mais ta fierté aussi.`, 'b']; }],
    ['Fuir à l\'étranger', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const p = s.p, dest = pick(Object.keys(COUNTRIES).filter(k => k !== p.country && reachable(k))); p.cos = p.cos.filter(x => x !== co); p.flags.failli = 1; if (!dest) return ['Aucun pays ne veut de toi. Tu te caches chez ta tante.', 'b']; exileTo(dest); return [`Tu files ${aArt(p.city)} (${countryName(dest)}) avec une valise et un faux nom. Tes créanciers te maudissent sur trois générations.`, 'b']; }, () => yearNow() >= 1500]
  ] });
ev({ id: 'co_obsolete', title: 'La fin d\'une époque', keep: 1,
  t: (s, c) => { const co = coEv(c); if (!co) return 'Une page se tourne.'; const t = coT(co.t); return `${t.obsT || `Les temps ont changé : ${lc1(t.n)}, ça ne se fait plus vraiment.`} Que faire de ton entreprise, « ${co.n} » ?`; },
  c: [0, 1].map(i => [(s, c) => { const L = coPivots(c); return L[i] ? `Te reconvertir : ${lc1(L[i].n)}` : ''; }, (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const L = coPivots(c), t = L[i]; co.t = t.id; co.obs = 0; co.lvl = Math.max(0, co.lvl - 1); co.q = clamp(co.q - 10); return [`« ${co.n} » se reconvertit : ${lc1(t.n)}. Nouveau métier, mêmes dettes, même nom.`, 'n']; }, (s, c) => !!coPivots(c)[i]]).concat([
    ['Fermer boutique', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; return coClose(co); }],
    ['Résister contre vents et marées', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.rep = clamp(co.rep - 10); return ['Tu t\'accroches. Tes clients se raréfient, mais tu as ta fierté.', 'n']; }]
  ]) });
function coPivots(c) { const co = coOf(c.id); if (!co) return []; const t0 = coT(co.t); const L = COT.filter(t => t.id !== t0.id && coAvail(t) && (t.to == null || t.to > yearNow() + 10)); const same = L.filter(t => t.sec === t0.sec); c.pv = c.pv || shuffle((same.length ? same : L).slice()).slice(0, 2).map(t => t.id); return c.pv.map(coT).filter(Boolean); }
ev({ id: 'co_nation', title: 'Nationalisation', keep: 1,
  t: (s, c) => { const co = coEv(c); return `${c.why} « ${co ? co.n : 'Ton entreprise'} » passe sous le contrôle de l'État. Tu seras indemnisé${G('', 'e')}.`; },
  c: [['Prendre l\'indemnité', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const m = Math.round(coVal(co) * co.own * (.9 + R() * .3)); s.p.cos = s.p.cos.filter(x => x !== co); fx({ money: m }); return [`L'État t'indemnise : ${fmt(m)}. Ton entreprise porte désormais un sigle administratif.`, 'n']; }]] });
ev({ id: 'co_frontpop', title: 'Le Front populaire', keep: 1,
  t: (s, c) => { const co = coEv(c); return `Juin 1936 : grèves joyeuses dans toute la France. Tes ${coStaffW()} occupent « ${co ? co.n : 'ton entreprise'} » en jouant de l'accordéon. Les accords Matignon prévoient des augmentations, la semaine de 40 heures et deux semaines de congés payés.`; },
  c: [['Signer les accords', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.cst = (co.cst || 1) * 1.08; co.mor = clamp(co.mor + 25); return ['Tu signes. Tes employés partent pour la première fois voir la mer, en tandem. Ils te envoient une carte postale.'.replace('te envoient', 't\'envoient'), 'n']; }]] });
ev({ id: 'co_occupation', title: 'Sous l\'Occupation', keep: 1,
  t: (s, c) => { const co = coEv(c); return `L'occupant veut passer commande à ton entreprise, « ${co ? co.n : '…'} ». Refuser, c'est risquer la réquisition. Accepter, c'est travailler pour l'ennemi.`; },
  c: [
    ['Refuser, quoi qu\'il en coûte', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.cash -= Math.round(Math.abs(co.rev || 1000) * .3); co.resist = 1; return ['Tu refuses. Ton stock est réquisitionné, ton activité tourne au ralenti. Ta conscience, elle, est tranquille.', 'n']; }],
    ['Accepter les commandes', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.cash += Math.round(Math.abs(co.rev || 1000) * .5); co.collab = 1; return ['Tu acceptes. L\'argent rentre. Dans le quartier, certains ne te disent plus bonjour.', 'n']; }],
    ['Accepter en façade, saboter en secret', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; co.resist = 1; s.p.flags.resistant = 1; if (chance(.15)) return arrest(rnd(2, 4), 'Un de tes sabotages a été découvert.'); return ['Tu livres des pièces défectueuses et tu caches des réfractaires dans ta réserve. Un jeu très dangereux.', 'n']; }]
  ] });
ev({ id: 'co_liberation', title: 'La Libération', keep: 1,
  t: (s, c) => { const co = coEv(c); return `La France est libérée. L'heure des comptes a sonné pour les entreprises qui ont travaillé pendant l'Occupation, dont « ${co ? co.n : 'la tienne'} ».`; },
  c: [['Affronter le jugement', (s, c) => { const co = coEv(c); if (!co) return CO_GONE; const p = s.p;
    if (co.collab && !co.resist) { p.cos = p.cos.filter(x => x !== co); p.flags.indigne = 1; return [`Commerce avec l'ennemi : « ${co.n} » est confisquée par l'État et tu es frappé${G('', 'e')} d'indignité nationale.`, 'b']; }
    if (co.resist) { co.rep = clamp(co.rep + 20); p.fame = clamp((p.fame || 0) + 8); return ['Ton refus de travailler pour l\'occupant est salué. Ta maison sort grandie de la guerre.', 'big']; }
    return ['Tu n\'as rien à te reprocher. Le travail reprend.', 'n']; }]] });

/* ---------- Interface ---------- */
function coSection(co) {
  const t = coT(co.t), sec = CO_SEC[t.sec], y = yearNow(), first = !co.rev && co.y >= y - 1;
  let h = kv('Activité', esc(t.n)) + kv('Taille', esc(t.lv[co.lvl])) + kv('Fondée en', esc(yearLabel(co.y, 0)) + (co.gen > 1 ? ` · ${co.gen}e génération` : ''));
  h += kv('Effectif', `${Math.round(sec.st * STF[co.lvl])} ${coStaffW()}`);
  h += first ? kv(coRevW(), 'Premier exercice en cours') : kv(coRevW(), `<span class="num">${fmt(co.rev)}</span>`) + kv(co.prof >= 0 ? 'Bénéfice' : 'Perte', `<span class="num">${fmt(Math.abs(co.prof))}</span>`);
  h += kv('Trésorerie', `<span class="num">${fmt(co.cash)}</span>`) + (co.debt > 0 ? kv('Dette', `<span class="num">${fmt(co.debt)}</span>`) : '');
  h += kv('Valeur de tes parts', `<span class="num">${fmt(Math.round(coVal(co) * co.own))}</span>`) + (co.own < 1 || co.pub ? kv('Tes parts', `${Math.round(co.own * 100)} %${co.pub ? ' · cotée en Bourse' : ''}`) : '');
  h += kv('Dividendes', `${Math.round(co.div * 100)} % des bénéfices`);
  h += barKV(`Réputation (${co.rep})`, co.rep, '--good') + barKV(`Qualité (${co.q})`, co.q, '--warn') + barKV(`Moral des équipes (${co.mor})`, co.mor, '--good');
  if (co.obs) h += kv('Attention', 'Activité en déclin');
  return { h: co.n, html: `<div class="card kv">${h}</div>`, items: mapActs(coActions(co), 'Entreprise', sec.ic, sec.c) };
}
function coFoundItem() {
  const n = COT.filter(t => coAvail(t)).length;
  return { n: 'Créer une entreprise', d: `${n} idée${n > 1 ? 's' : ''} d'affaires à ton époque`, ic: 'briefcase', c: '#ff7a2e', rt: '›', fn: () => pushSheet(() => ({ title: 'Créer une entreprise', intro: `Choisis ton affaire. Tu paies la mise de départ, et l'entreprise vit ensuite sa vie : bénéfices, dividendes, crises, et peut-être un empire à léguer à tes enfants.${guildFee({ sec: 'artisanat' }) ? ' À ton époque, les corporations font payer un droit de maîtrise aux artisans et aux commerçants.' : ''}`, secs: [{ items: mapActs(coFoundMenu(), 'Entreprise', 'briefcase', '#ff7a2e') }] })) };
}
