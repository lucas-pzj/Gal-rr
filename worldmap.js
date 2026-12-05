/* ===== GALÈRE — carte du monde : territoires qui changent vraiment selon les grandes périodes ===== */
/* Carte schématique (pas une projection géographique précise), avec positions relatives réalistes.
   Chaque région garde la même forme/position dans le temps ; seul son « propriétaire » (nom + couleur) change
   selon les grandes périodes bien documentées (conquêtes, unifications, décolonisations...). */
const WREG = [
  ['FR', 492, 131, 34, 26], ['AQ', 466, 149, 15, 12], ['ALS', 516, 121, 11, 10],
  ['GB', 478, 109, 23, 20], ['BE', 500, 119, 11, 9], ['DE', 526, 112, 30, 24], ['CH', 511, 137, 10, 8],
  ['ES', 472, 160, 28, 22], ['PT', 457, 163, 11, 19], ['IT', 522, 155, 16, 30], ['AT', 538, 131, 18, 14],
  ['PL', 550, 115, 21, 16], ['SCA', 538, 84, 35, 29], ['RU', 612, 95, 112, 56], ['OT', 569, 159, 35, 23],
  ['MA', 461, 179, 18, 14], ['AFN', 497, 177, 27, 14], ['SN', 436, 242, 29, 23],
  ['US', 262, 160, 71, 46], ['CA', 270, 122, 81, 43], ['BR', 349, 367, 56, 56],
  ['JP', 887, 171, 16, 27], ['CN', 819, 152, 71, 47], ['TH', 775, 256, 20, 22], ['VN', 792, 233, 12, 27],
  ['AF', 684, 179, 22, 16], ['AU', 919, 431, 71, 43]
].map(([id, x, y, rx, ry]) => ({ id, x, y, rx, ry }));
const WREG_IX = {}; WREG.forEach(r => WREG_IX[r.id] = r);

/* Chaque entrée ne liste que les régions qui CHANGENT de main par rapport à l'instant précédent :
   l'état à une année donnée est la fusion de tous les instants ≤ cette année (la première, -600, est complète). */
const WSNAP = [
  { y: -600, label: 'Gaule celtique', blurb: 'Avant Rome : des peuples celtes, ibères et germaniques. Pas encore de « France », ni de frontières fixes.',
    own: {
      FR: ['Gaule celtique', '#a9752c'], AQ: ['Gaule celtique', '#a9752c'], ALS: ['Tribus germaniques', '#6b6b4a'],
      GB: ['Bretagne celtique', '#8a9a4a'], BE: ['Gaule belgique', '#a9752c'], DE: ['Tribus germaniques', '#6b6b4a'], CH: ['Tribus helvètes', '#7a8a4a'],
      ES: ['Ibères et Celtibères', '#c98a4b'], PT: ['Lusitaniens', '#c98a4b'], IT: ['Étrusques et Rome naissante', '#b08a3a'], AT: ['Tribus celtiques', '#7a8a4a'],
      PL: ['Tribus slaves et germaniques', '#6b6b4a'], SCA: ['Peuples nordiques', '#5a6b4a'], RU: ['Steppes scythes', '#8a6b3a'], OT: ['Cités grecques d\'Anatolie', '#7a8a9a'],
      MA: ['Royaumes berbères', '#b08a4a'], AFN: ['Berbères et Carthage', '#b08a4a'], SN: ['Royaumes ouest-africains', '#8a6b3a'],
      US: ['Peuples premiers', '#7a8a4a'], CA: ['Peuples premiers', '#7a8a4a'], BR: ['Peuples amérindiens', '#4a7a3b'],
      JP: ['Clans de l\'époque Yayoi', '#9a5a4a'], CN: ['Royaumes combattants chinois', '#b3273e'], TH: ['Royaumes môns', '#8a6b3a'], VN: ['Royaumes vietnamiens', '#8a6b3a'],
      AF: ['Tribus bactriennes', '#7a6b4a'], AU: ['Peuples aborigènes', '#9a7a4a']
    } },
  { y: -50, label: 'Conquête romaine', blurb: 'César écrase la Gaule à Alésia (-52). L\'Empire romain avale tout le pourtour méditerranéen.',
    own: {
      FR: ['Gaule romaine', '#c9a227'], AQ: ['Gaule romaine', '#c9a227'], ALS: ['Frontière du Rhin (Germanie libre)', '#6b6b4a'],
      BE: ['Gaule belgique romaine', '#c9a227'], CH: ['Helvétie romaine', '#c9a227'], ES: ['Hispanie romaine', '#c9a227'], PT: ['Lusitanie romaine', '#c9a227'],
      IT: ['Cœur de l\'Empire romain', '#c9a227'], AT: ['Norique romaine', '#c9a227'], OT: ['Provinces romaines d\'Orient', '#c9a227'],
      AFN: ['Carthage puis Afrique romaine', '#c9a227'], MA: ['Royaume de Maurétanie', '#b08a4a'],
      CN: ['Dynastie Han', '#b3273e'], VN: ['Sous influence chinoise', '#b3273e']
    } },
  { y: 481, label: 'Royaume franc (Clovis)', blurb: 'Rome est tombée en 476. Clovis unifie les Francs et fonde le royaume qui deviendra la France.',
    own: {
      FR: ['Royaume franc', '#5b4b8a'], AQ: ['Royaume franc', '#5b4b8a'], ALS: ['Royaume franc', '#5b4b8a'],
      GB: ['Royaumes anglo-saxons', '#8a9a4a'], BE: ['Royaume franc', '#5b4b8a'], DE: ['Royaumes francs de l\'Est', '#5b4b8a'], CH: ['Royaume burgonde', '#5b4b8a'],
      ES: ['Royaume wisigoth', '#8a4a3a'], PT: ['Royaume wisigoth', '#8a4a3a'], IT: ['Royaume ostrogoth', '#8a4a3a'], AT: ['Royaumes germaniques', '#5b4b8a'],
      RU: ['Peuples slaves et steppes', '#8a6b3a'], OT: ['Empire byzantin', '#9a7a3a'], MA: ['Royaume vandale', '#8a4a3a'], AFN: ['Royaume vandale', '#8a4a3a'],
      JP: ['Période Kofun', '#9a5a4a'], CN: ['Dynasties du Sud et du Nord', '#b3273e'], TH: ['Royaume de Funan', '#8a6b3a'], AF: ['Empire des Huns hephtalites', '#7a6b4a']
    } },
  { y: 800, label: 'Empire carolingien', blurb: 'Charlemagne est couronné empereur en 800 : l\'Europe de l\'Ouest est (presque) unifiée sous une seule couronne.',
    own: {
      FR: ['Empire carolingien', '#5b4b8a'], AQ: ['Empire carolingien', '#5b4b8a'], ALS: ['Empire carolingien', '#5b4b8a'],
      GB: ['Royaumes anglo-saxons (raids vikings)', '#8a9a4a'], BE: ['Empire carolingien', '#5b4b8a'], DE: ['Empire carolingien', '#5b4b8a'], CH: ['Empire carolingien', '#5b4b8a'], IT: ['Empire carolingien', '#5b4b8a'], AT: ['Empire carolingien', '#5b4b8a'],
      ES: ['Al-Andalus (conquête musulmane, 711)', '#2f8f6b'], PT: ['Al-Andalus', '#2f8f6b'],
      PL: ['Tribus slaves', '#6b6b4a'], SCA: ['Terres vikings', '#4a5a8a'], RU: ['Rous de Kiev naissante', '#8a6b3a'],
      MA: ['Califat omeyyade puis idrisside', '#2f8f6b'], AFN: ['Califat abbasside puis aghlabide', '#2f8f6b']
    } },
  { y: 1066, label: 'Conquête normande', blurb: 'Guillaume, duc normand donc vassal du roi de France, conquiert l\'Angleterre à Hastings.',
    own: {
      FR: ['Royaume de France (morcelé en fiefs)', '#2d5fc9'], AQ: ['Duché d\'Aquitaine (fief français)', '#2d5fc9'], ALS: ['Saint-Empire romain germanique', '#8a8a8a'],
      GB: ['Conquise par les Normands de France', '#5a6fc9'], BE: ['Comté de Flandre (fief français)', '#2d5fc9'], DE: ['Saint-Empire romain germanique', '#8a8a8a'], CH: ['Saint-Empire romain germanique', '#8a8a8a'], AT: ['Saint-Empire romain germanique', '#8a8a8a'],
      ES: ['Al-Andalus (Reconquista en cours)', '#2f8f6b'], PT: ['Al-Andalus', '#2f8f6b'], IT: ['Cité-États et Normands du Sud', '#8a8a8a'],
      PL: ['Royaume de Pologne', '#6b6b4a'], SCA: ['Royaumes scandinaves', '#4a5a8a'], RU: ['Rous de Kiev', '#8a6b3a'], OT: ['Empire byzantin (déclin)', '#9a7a3a'],
      MA: ['Dynastie almoravide', '#2f8f6b'], AFN: ['Dynastie almoravide', '#2f8f6b'],
      JP: ['Époque de Heian', '#9a5a4a'], CN: ['Dynastie Song', '#b3273e']
    } },
  { y: 1356, label: 'Guerre de Cent Ans', blurb: 'Le roi d\'Angleterre revendique la couronne de France : larges possessions anglaises en Aquitaine et dans le Nord.',
    own: {
      FR: ['Royaume de France (amputé)', '#2d5fc9'], AQ: ['Possession anglaise (Guyenne-Aquitaine)', '#c23b3b'], ALS: ['Saint-Empire romain germanique', '#8a8a8a'],
      GB: ['Royaume d\'Angleterre', '#c23b3b'], DE: ['Saint-Empire romain germanique', '#8a8a8a'], CH: ['Saint-Empire romain germanique', '#8a8a8a'], AT: ['Saint-Empire romain germanique', '#8a8a8a'],
      ES: ['Royaumes chrétiens (Reconquista avancée)', '#d98a2b'], PT: ['Royaume du Portugal, indépendant', '#2f8f5b'], IT: ['Cité-États et royaume de Naples', '#8a8a8a'],
      SCA: ['Royaumes scandinaves', '#4a5a8a'], RU: ['Principautés russes sous le joug mongol', '#8a6b3a'], OT: ['Empire ottoman naissant', '#3f7a3a'],
      MA: ['Dynastie mérinide', '#b08a4a'], AFN: ['Dynasties hafside et zianide', '#b08a4a'], SN: ['Empire du Mali', '#8a6b3a'],
      JP: ['Shogunat Ashikaga', '#9a5a4a'], CN: ['Dynastie Yuan (mongole)', '#8a6b3a'], TH: ['Royaume d\'Ayutthaya', '#e0a53e'], VN: ['Dynastie Trần, indépendant', '#8a6b3a'], AF: ['Khanat mongol', '#7a6b4a']
    } },
  { y: 1453, label: 'Fin de la guerre de Cent Ans', blurb: 'Castillon (1453) : la France reprend presque tout, sauf Calais. La même année, Constantinople tombe : c\'est la fin de l\'Empire byzantin.',
    own: { AQ: ['Aquitaine (reprise par la France)', '#2d5fc9'], GB: ['Royaume d\'Angleterre (garde Calais)', '#c23b3b'], OT: ['Empire ottoman (prise de Constantinople, fin de Byzance)', '#3f7a3a'] } },
  { y: 1685, label: 'Grand Siècle (Louis XIV)', blurb: 'Le Roi-Soleil règne à Versailles. La France annexe l\'Alsace (traités de Westphalie, 1648) et colonise l\'Amérique.',
    own: {
      ALS: ['Alsace (annexée par la France, Westphalie 1648)', '#2d5fc9'], FR: ['Royaume de France (apogée)', '#2d5fc9'],
      GB: ['Royaume d\'Angleterre', '#c23b3b'], DE: ['Saint-Empire romain germanique (fragmenté)', '#8a8a8a'], CH: ['Confédération suisse, indépendante (1648)', '#3fae7d'],
      ES: ['Royaume d\'Espagne (déclin)', '#d98a2b'], PT: ['Royaume du Portugal, indépendant depuis 1640', '#2f8f5b'], AT: ['Archiduché d\'Autriche (Habsbourg)', '#8a3b4a'],
      PL: ['République des Deux Nations', '#6b6b4a'], SCA: ['Empire suédois', '#4a5a8a'], RU: ['Tsarat de Russie (Pierre le Grand)', '#7a1f1f'], OT: ['Empire ottoman', '#3f7a3a'],
      MA: ['Dynastie alaouite (fondée en 1631)', '#b08a4a'], AFN: ['Régences ottomanes (Alger, Tunis)', '#3f7a3a'], SN: ['Royaumes wolof, comptoir français de Saint-Louis', '#8a6b3a'],
      US: ['Colonies britanniques naissantes', '#c23b3b'], CA: ['Nouvelle-France', '#2d5fc9'], BR: ['Colonie portugaise (cycle de l\'or)', '#2f8f5b'],
      JP: ['Shogunat Tokugawa (isolement)', '#9a5a4a'], CN: ['Dynastie Qing', '#b3273e'], VN: ['Vietnam divisé (Trịnh contre Nguyễn)', '#8a6b3a'], AF: ['Empire moghol', '#7a6b4a']
    } },
  { y: 1789, label: 'Révolution française', blurb: '1789 : prise de la Bastille. La France devient République, puis Napoléon la transforme en Empire.',
    own: { FR: ['République française', '#2d5fc9'], AQ: ['République française', '#2d5fc9'], ALS: ['République française', '#2d5fc9'],
      US: ['États-Unis, indépendants depuis 1783', '#1f3a63'], CA: ['Amérique du Nord britannique (cédée par la France en 1763)', '#c23b3b'] } },
  { y: 1812, label: 'Apogée napoléonien', blurb: 'L\'Empire français et ses satellites dominent presque toute l\'Europe continentale, juste avant le désastre de Russie.',
    own: {
      FR: ['Empire français', '#2d5fc9'], AQ: ['Empire français', '#2d5fc9'], ALS: ['Empire français', '#2d5fc9'],
      BE: ['Belgique (annexée à l\'Empire français)', '#2d5fc9'], CH: ['République helvétique, satellite français', '#5a7fd6'], DE: ['Confédération du Rhin, satellite français', '#5a7fd6'],
      IT: ['Royaume d\'Italie napoléonien', '#5a7fd6'], ES: ['Royaume d\'Espagne (Joseph Bonaparte)', '#5a7fd6'], PT: ['Portugal (occupé, puis libéré avec l\'aide britannique)', '#2f8f5b'],
      AT: ['Empire d\'Autriche, vaincu et allié forcé', '#8a3b4a'], GB: ['Royaume-Uni (dernier adversaire, blocus continental)', '#c23b3b'],
      PL: ['Duché de Varsovie, satellite français', '#5a7fd6'], RU: ['Empire russe (invasion de 1812, désastre français)', '#7a1f1f'],
      BR: ['Royaume-Uni du Portugal, du Brésil et des Algarves', '#2f8f5b']
    } },
  { y: 1815, label: 'Congrès de Vienne', blurb: 'Napoléon vaincu à Waterloo. Les monarchies victorieuses redessinent l\'Europe.',
    own: {
      FR: ['Royaume de France, restauré', '#2d5fc9'], AQ: ['Royaume de France', '#2d5fc9'], ALS: ['Royaume de France', '#2d5fc9'],
      BE: ['Royaume des Pays-Bas', '#8a8a4a'], CH: ['Confédération suisse, neutralité garantie', '#3fae7d'], DE: ['Confédération germanique (39 États)', '#8a8a8a'],
      IT: ['Mosaïque d\'États italiens', '#8a8a8a'], ES: ['Royaume d\'Espagne, restauré', '#d98a2b'], PT: ['Royaume du Portugal', '#2f8f5b'],
      AT: ['Empire d\'Autriche', '#8a3b4a'], PL: ['Royaume de Pologne, sous tutelle russe', '#7a1f1f'], RU: ['Empire russe, grande puissance', '#7a1f1f']
    } },
  { y: 1871, label: 'Unification allemande', blurb: 'Napoléon III écrasé à Sedan (1870). Guillaume Ier est proclamé empereur à Versailles : l\'Allemagne est unifiée. La France perd l\'Alsace-Moselle.',
    own: {
      DE: ['Empire allemand, unifié (1871)', '#333333'], ALS: ['Alsace-Lorraine (annexée par l\'Empire allemand)', '#333333'], FR: ['Troisième République, vaincue et amputée', '#2d5fc9'],
      IT: ['Royaume d\'Italie, unifié (1861-70)', '#3fae7d'], AT: ['Empire austro-hongrois (depuis 1867)', '#8a3b4a'], BE: ['Royaume de Belgique, indépendant depuis 1830', '#2d5fc9']
    } },
  { y: 1900, label: 'Apogée des empires coloniaux', blurb: 'La France et le Royaume-Uni se partagent l\'essentiel de l\'Afrique et de l\'Asie. Le Siam reste l\'un des seuls pays non colonisés.',
    own: {
      MA: ['Sultanat sous pression franco-espagnole', '#b08a4a'], AFN: ['Colonie française (Algérie, depuis 1830)', '#7fa6e8'], SN: ['Afrique-Occidentale française (AOF)', '#7fa6e8'],
      VN: ['Indochine française', '#7fa6e8'], TH: ['Royaume de Siam, indépendant !', '#e0a53e'], AF: ['Émirat d\'Afghanistan, zone tampon anglo-russe', '#7a6b4a'],
      CN: ['Empire Qing affaibli, concessions étrangères', '#b3273e'], JP: ['Empire du Japon, puissance montante', '#b3273e'],
      AU: ['Dominion britannique (fédération en 1901)', '#c23b3b'], CA: ['Dominion britannique, autonome', '#c23b3b'], US: ['États-Unis, puissance industrielle', '#1f3a63'],
      BR: ['République du Brésil', '#5a8f3b'], OT: ['Empire ottoman, l\'« homme malade de l\'Europe »', '#3f7a3a'],
      PL: ['Pologne (partagée entre Russie, Allemagne et Autriche-Hongrie)', '#7a1f1f']
    } },
  { y: 1919, label: 'Après la Grande Guerre', blurb: 'Traité de Versailles : l\'Alsace-Moselle redevient française. Les empires allemand, austro-hongrois, russe et ottoman s\'effondrent.',
    own: {
      ALS: ['Redevenue française (traité de Versailles)', '#2d5fc9'], DE: ['République de Weimar, vaincue, colonies perdues', '#333333'], AT: ['Petite République d\'Autriche', '#8a3b4a'],
      PL: ['République de Pologne, indépendance retrouvée !', '#6b6b4a'], RU: ['URSS (révolution de 1917, guerre civile)', '#7a1f1f'], OT: ['Turquie (après la chute de l\'Empire ottoman)', '#3f7a3a']
    } },
  { y: 1940, label: 'Occupation', blurb: 'Mai-juin 1940 : défaite éclair. La France est coupée en deux, zone occupée au nord et régime de Vichy au sud.',
    own: {
      FR: ['Zone occupée et régime de Vichy', '#8a8a3a'], AQ: ['Zone libre (Vichy)', '#8a8a3a'], ALS: ['Alsace-Moselle (annexée de fait par le Reich)', '#1a1a1a'],
      BE: ['Belgique (occupée par l\'Allemagne nazie)', '#1a1a1a'], DE: ['Troisième Reich, à son apogée', '#1a1a1a'], IT: ['Royaume d\'Italie fasciste, allié de l\'Axe', '#3a6b4a'],
      ES: ['Espagne franquiste, neutre', '#8a5a2b'], PT: ['Portugal de Salazar, neutre', '#2f8f5b'], AT: ['Autriche (annexée au Reich, Anschluss 1938)', '#1a1a1a'],
      PL: ['Pologne (envahie et partagée, Allemagne puis URSS)', '#1a1a1a'], GB: ['Royaume-Uni (résiste seul, bataille d\'Angleterre)', '#c23b3b'],
      JP: ['Empire du Japon, en guerre en Asie depuis 1937', '#b3273e'], CN: ['Chine (envahie par le Japon)', '#b3273e'], VN: ['Indochine française (occupée par le Japon)', '#7a3b2a'],
      US: ['États-Unis (neutres, jusqu\'à Pearl Harbor)', '#1f3a63'], AFN: ['Afrique du Nord (Vichy, puis débarquement allié de 1942)', '#7fa6e8'], SN: ['AOF (ralliée à la France libre en 1942)', '#7fa6e8']
    } },
  { y: 1945, label: 'Libération et fin de la guerre', blurb: 'L\'Allemagne nazie capitule, le Japon aussi après Hiroshima et Nagasaki. L\'Europe ruinée se coupe bientôt en deux blocs.',
    own: {
      FR: ['République française, libérée', '#2d5fc9'], AQ: ['République française', '#2d5fc9'], ALS: ['Redevenue française', '#2d5fc9'],
      BE: ['Royaume de Belgique, libéré', '#2d5fc9'], DE: ['Allemagne occupée, divisée en zones', '#555555'], AT: ['Autriche occupée', '#8a3b4a'],
      PL: ['Pologne communiste, sous influence soviétique', '#7a1f1f'], RU: ['URSS, bloc de l\'Est', '#7a1f1f'],
      JP: ['Japon (occupé par les États-Unis)', '#1f3a63'], CN: ['Chine (guerre civile, nationalistes contre communistes)', '#b3273e']
    } },
  { y: 1962, label: 'Décolonisation', blurb: 'Indépendance du Maroc (1956) et du Sénégal (1960), fin de la guerre d\'Algérie (1962) après huit ans de conflit très meurtrier.',
    own: {
      MA: ['Royaume du Maroc, indépendant (1956)', '#b08a4a'], AFN: ['Algérie indépendante (1962)', '#3fae7d'], SN: ['République du Sénégal, indépendante (1960)', '#8a6b3a'],
      VN: ['Vietnam divisé, guerre contre les États-Unis en cours', '#c0392b'], DE: ['Allemagne divisée : RFA à l\'ouest, RDA communiste à l\'est', '#555555']
    } },
  { y: 1990, label: 'Chute du mur', blurb: '1989 : le mur de Berlin tombe. 1990 : réunification allemande. 1991 : éclatement de l\'URSS.',
    own: {
      DE: ['Allemagne réunifiée', '#333333'], RU: ['Fédération de Russie, après l\'éclatement de l\'URSS', '#7a1f1f'], PL: ['Pologne post-communiste', '#6b6b4a'],
      VN: ['Vietnam réunifié (depuis 1975), régime communiste', '#c0392b'], CN: ['République populaire de Chine', '#b3273e'], JP: ['Japon, puissance économique mondiale', '#b3273e'],
      AT: ['Autriche', '#8a3b4a'], AU: ['Australie', '#c23b3b'], CA: ['Canada', '#c23b3b']
    } },
  { y: 2026, label: 'Monde actuel', blurb: 'Les frontières d\'aujourd\'hui — et les tensions qui n\'ont jamais vraiment disparu.',
    own: {
      FR: ['France', '#2d5fc9'], AQ: ['France', '#2d5fc9'], ALS: ['France', '#2d5fc9'], GB: ['Royaume-Uni', '#c23b3b'], BE: ['Belgique', '#2d5fc9'],
      DE: ['Allemagne', '#333333'], CH: ['Suisse', '#3fae7d'], ES: ['Espagne', '#d98a2b'], PT: ['Portugal', '#2f8f5b'], IT: ['Italie', '#3fae7d'],
      AT: ['Autriche', '#8a3b4a'], PL: ['Pologne', '#6b6b4a'], SCA: ['pays scandinaves', '#4a5a8a'], RU: ['Fédération de Russie', '#7a1f1f'], OT: ['Turquie', '#3f7a3a'],
      MA: ['Maroc', '#b08a4a'], AFN: ['Algérie', '#3fae7d'], SN: ['Sénégal', '#8a6b3a'], US: ['États-Unis', '#1f3a63'], CA: ['Canada', '#c23b3b'], BR: ['Brésil', '#5a8f3b'],
      JP: ['Japon', '#b3273e'], CN: ['Chine', '#b3273e'], TH: ['Thaïlande', '#e0a53e'], VN: ['Vietnam', '#c0392b'], AF: ['Afghanistan (talibans)', '#4a4a3a'], AU: ['Australie', '#c23b3b']
    } },
  { y: 2061, label: 'La guerre des Drones (futur spéculatif)', blurb: 'Pure anticipation du jeu : une coalition rivale, les « Mers froides », affronte la France et ses alliés dans une guerre d\'essaims et de piratage généralisé — remportée de haute lutte.',
    own: { RU: ['Coalition des Mers froides (Russie)', '#1f6b7a'], SCA: ['Coalition des Mers froides (Scandinavie)', '#1f6b7a'] } }
];
function worldStateAt(y = yearNow()) {
  const own = {}, applied = [];
  for (const s of WSNAP) { if (s.y > y) break; Object.assign(own, s.own); applied.push(s); }
  const cur = applied[applied.length - 1] || WSNAP[0];
  return { label: cur.label, blurb: cur.blurb, y: cur.y, own };
}
/* Conflits mondiaux en cours vers une année donnée (tous pays confondus, pas que le joueur) */
function worldWarsAt(y = yearNow()) {
  if (typeof WD === 'undefined') return [];
  const seen = {}, out = [];
  WD.filter(w => w.from && w.to && y >= w.from[0] && y <= w.to[0]).forEach(w => { if (seen[w.n]) return; seen[w.n] = 1; out.push({ n: w.n, foe: w.foe || '' }); });
  return out;
}
