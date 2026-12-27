/* ===== GALÈRE v3 — l'échelle du temps : époques, calendrier, monnaie, mortalité, prénoms, lieux ===== */
const ERAS = [
  { id: 'prehist', n: 'Préhistoire', from: -40000, to: -3001, def: -18000, ic: 'fire', col: '#c98a4b', blurb: 'Silex, mammouths et grottes peintes. Pas d\'école, pas d\'argent, beaucoup de loups.' },
  { id: 'antiq', n: 'Antiquité', from: -3000, to: 475, def: -75, ic: 'shield', col: '#d4a65a', blurb: 'Gaulois et druides, puis légions romaines, thermes et gladiateurs.' },
  { id: 'moyen', n: 'Moyen Âge', from: 476, to: 1491, def: 1325, ic: 'crown', col: '#8f7fd1', blurb: 'Seigneurs, serfs, croisades, tournois et peste noire.' },
  { id: 'renais', n: 'Renaissance', from: 1492, to: 1642, def: 1530, ic: 'frame', col: '#4fa8ff', blurb: 'Imprimerie, grandes découvertes et guerres de Religion.' },
  { id: 'ancien', n: 'Grand Siècle et Lumières', from: 1643, to: 1788, def: 1700, ic: 'gem', col: '#b77bff', blurb: 'Versailles, perruques poudrées, duels et salons philosophiques.' },
  { id: 'revol', n: 'Révolution et Empire', from: 1789, to: 1815, def: 1770, ic: 'fire', col: '#ff4f62', blurb: 'Bastille, guillotine, calendrier républicain et campagnes de Napoléon.' },
  { id: 'xix', n: 'XIXe siècle', from: 1816, to: 1870, def: 1830, ic: 'gear', col: '#a3a9bd', blurb: 'Usines, chemin de fer, choléra et barricades.' },
  { id: 'belle', n: 'Belle Époque', from: 1871, to: 1913, def: 1880, ic: 'glass', col: '#3fe0a0', blurb: 'Bicyclettes, cinéma, absinthe et école obligatoire.' },
  { id: 'guerres', n: 'Guerres mondiales', from: 1914, to: 1945, def: 1896, ic: 'shield', col: '#7e8a6a', blurb: 'Tranchées, grippe espagnole, krach de 1929 et Occupation.' },
  { id: 'glorieuses', n: 'Trente Glorieuses', from: 1946, to: 1975, def: 1950, ic: 'star', col: '#ffcc3d', blurb: '2CV, télévision, yéyés et Mai 68.' },
  { id: 'fin20', n: 'Fin du XXe siècle', from: 1976, to: 1999, def: 1980, ic: 'pad', col: '#ff7a2e', blurb: 'Minitel, walkman, années fric et Coupe du monde 98.' },
  { id: 'num', n: 'Ère numérique', from: 2000, to: 2034, def: 2026, ic: 'chat', col: '#ff2e74', blurb: 'Smartphones, réseaux sociaux, crypto et confinement.' },
  { id: 'futur', n: 'Futur', from: 2035, to: 2300, def: 2060, ic: 'spark', col: '#38d9f5', blurb: 'Robots domestiques, voitures volantes et canicules. (Spéculation pure.)' }
];
const yearNow = () => (S && S.date ? S.date.y : 2026);
const eraOf = (y = yearNow()) => ERAS.find(e => y >= e.from && y <= e.to) || (y < ERAS[0].from ? ERAS[0] : ERAS[ERAS.length - 1]);
const avail = (o, y = yearNow()) => !!o && (o.from == null || y >= o.from) && (o.to == null || y <= o.to);
const ROMAN_NUM = n => { const r = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, l] of r) while (n >= v) { s += l; n -= v; } return s; };
const REPUB = (y = yearNow(), m = S ? S.date.m : 0) => (y > 1793 || (y === 1793 && m >= 9)) && y <= 1805;
function yearLabel(y = yearNow(), m) {
  if (y < 0) return `${(-y).toLocaleString('fr-FR')} av. J.-C.`;
  if (y <= 500) return `${y} apr. J.-C.`;
  if (REPUB(y, m)) { const mm = m != null ? m : (S ? S.date.m : 0); return `an ${ROMAN_NUM(y - 1792 + (mm >= 8 ? 1 : 0))} (${y})`; }
  return String(y);
}
const REPUB_MONTHS = ['nivôse', 'pluviôse', 'ventôse', 'germinal', 'floréal', 'prairial', 'messidor', 'thermidor', 'fructidor', 'vendémiaire', 'brumaire', 'frimaire'];
const SEASONS = ['hiver', 'hiver', 'printemps', 'printemps', 'printemps', 'été', 'été', 'été', 'automne', 'automne', 'automne', 'hiver'];
function monthName(m = S ? S.date.m : 0, y = yearNow()) {
  if (y < -3000) return SEASONS[m];
  if (REPUB(y, m)) return REPUB_MONTHS[m];
  return MONTHS[m];
}

/* ---------- Monnaie : la valeur interne reste la même, l'affichage suit l'époque (base : salaire modeste) ---------- */
const CUR_ANCH = [
  [-40000, 'coquillages', .02], [-301, 'coquillages', .02], [-300, 'potins', .02], [-53, 'potins', .02],
  [-52, 'sesterces', .05], [475, 'sesterces', .05], [476, 'deniers', .02], [1199, 'deniers', .02],
  [1200, 'sous', .022], [1640, 'sous', .03], [1641, 'livres', .013], [1794, 'livres', .016],
  [1795, 'F', .025], [1850, 'F', .033], [1900, 'F', .06], [1913, 'F', .07], [1920, 'F', .3], [1930, 'F', .55], [1938, 'F', .9], [1945, 'F', 3.5], [1950, 'F', 12], [1959, 'F', 20],
  [1960, 'F', .21], [1970, 'F', .42], [1980, 'F', 1.6], [1990, 'F', 3.4], [2001, 'F', 4.4],
  [2002, '€', .68], [2010, '€', .8], [2020, '€', .93], [2026, '€', 1], [2079, '€', 1.6], [2080, 'crédits', 1.6], [99999, 'crédits', 1.6]
];
const CUR_NAME = { coquillages: 'Coquillages (troc)', potins: 'Potins gaulois en bronze', sesterces: 'Sesterces romains', deniers: 'Deniers d\'argent', sous: 'Sous tournois', livres: 'Livres tournois', francs: 'Franc', euros: 'Euro', 'crédits': 'Crédits universels' };
const _curCache = {};
/* Monnaie à une année donnée, pour un pays donné. La France (et les très vieilles époques, communes à tous) suivent
   la frise historique CUR_ANCH ; les autres pays, à partir de 1795, utilisent leur propre devise moderne (CUR_BY_CC) —
   celle de la zone euro avant adoption, convertie au même rythme que l'euro français une fois dans la zone. */
function curAt(y = yearNow(), cc = S ? S.p.country : 'FR') {
  if (cc && cc !== 'FR' && y >= 1795 && y < 2080 && typeof CUR_BY_CC !== 'undefined' && CUR_BY_CC[cc]) {
    const key = cc + ':' + y;
    if (_curCache[key]) return _curCache[key];
    const C0 = CUR_BY_CC[cc];
    let out;
    if (C0.eur != null) out = y >= C0.eur ? Object.assign({ old: false }, { u: 'euros', sym: '€' }, { f: curAt(y, 'FR').f }) : Object.assign({ old: false }, C0.pre);
    else out = Object.assign({ old: false }, C0.cur);
    return (_curCache[key] = out);
  }
  if (_curCache[y]) return _curCache[y];
  let i = CUR_ANCH.findIndex(a => a[0] > y); if (i <= 0) i = i === 0 ? 1 : CUR_ANCH.length - 1;
  const a = CUR_ANCH[i - 1], b = CUR_ANCH[i];
  let f = a[2];
  if (a[1] === b[1] && b[0] !== a[0]) { const t = Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0]))); f = Math.exp(Math.log(a[2]) + t * (Math.log(b[2]) - Math.log(a[2]))); }
  return (_curCache[y] = { u: a[1] === 'F' ? 'francs' : a[1] === '€' ? 'euros' : a[1], f, old: a[1] === 'F' && y < 1960, sym: (a[1] === '€' || a[1] === 'F') ? a[1] : null });
}
const livingMult = (y = yearNow()) => y < -3000 ? 0 : y < 476 ? .35 : y < 1500 ? .4 : y < 1789 ? .45 : y < 1914 ? .6 : y < 1960 ? .8 : 1;

/* ---------- Mortalité et santé selon l'époque ---------- */
function lifeAt(y = yearNow()) {
  if (y < -3000) return { old: 42, k: .035, acc: .012, child: .05, med: .05 };
  if (y < 476) return { old: 50, k: .03, acc: .008, child: .045, med: .25 };
  if (y < 1500) return { old: 50, k: .03, acc: .008, child: .045, med: .2 };
  if (y < 1789) return { old: 55, k: .026, acc: .006, child: .04, med: .3 };
  if (y < 1914) { const t = (y - 1789) / 125; return { old: Math.round(57 + t * 7), k: .022, acc: .004, child: .03 - t * .012, med: .4 + t * .25 }; }
  if (y < 1946) return { old: 65, k: .018, acc: .0035, child: .01, med: .7 };
  if (y < 1976) return { old: 70, k: .015, acc: .003, child: .004, med: .85 };
  if (y < 2035) return { old: 75, k: .012, acc: .0025, child: .0008, med: 1 };
  return { old: 82, k: .011, acc: .002, child: .0004, med: 1.1 };
}
const DISEASES = [
  { name: 'une grippe carabinée', sev: 1, min: 0, cause: 'd\'une grippe que tu as refusé de soigner « parce que c\'est qu\'un rhume ».' },
  { name: 'une gastro légendaire', sev: 1, min: 0, cause: 'd\'une gastro légendaire. Tes derniers instants ont manqué de dignité.' },
  { name: 'des hémorroïdes de compétition', sev: 1, min: 18, cause: 'de complications hémorroïdaires. On n\'en parlera pas à l\'enterrement.' },
  { name: 'une hernie discale', sev: 1, min: 25, from: 1800, cause: 'd\'une hernie discale qui a mal tourné.' },
  { name: 'un tour de reins', sev: 1, min: 20, to: 1799, cause: 'd\'un tour de reins qui ne s\'est jamais remis en place.' },
  { name: 'une rage de dents', sev: 1, min: 6, to: 1920, cause: 'd\'un abcès dentaire. L\'arracheur de dents est arrivé trop tard.' },
  { name: 'la dysenterie', sev: 2, min: 0, to: 1950, cause: 'de la dysenterie. L\'eau du puits n\'était pas potable.' },
  { name: 'une plaie infectée', sev: 2, min: 3, to: 1945, cause: 'd\'une plaie infectée. Les antibiotiques n\'existaient pas encore.' },
  { name: 'le paludisme des marais', sev: 2, min: 0, to: 1930, cause: 'des fièvres des marais.' },
  { name: 'la tuberculose', sev: 3, min: 10, to: 1960, cause: 'de la tuberculose, en toussant dans un mouchoir brodé.' },
  { name: 'la variole', sev: 3, min: 0, from: -1000, to: 1900, cause: 'de la variole, la « petite vérole » qui n\'avait rien de petit.' },
  { name: 'la lèpre', sev: 3, min: 15, from: 500, to: 1500, cause: 'de la lèpre, à l\'écart du village, avec ta crécelle.' },
  { name: 'le mal des ardents', sev: 3, min: 5, from: 900, to: 1600, cause: 'du mal des ardents, à cause d\'un pain de seigle moisi.' },
  { name: 'la syphilis', sev: 2, min: 16, from: 1495, to: 1945, cause: 'de la syphilis, la « grande vérole ».' },
  { name: 'le typhus', sev: 3, min: 5, from: 1400, to: 1945, cause: 'du typhus, apporté par des poux très organisés.' },
  { name: 'la goutte', sev: 1, min: 35, from: 1500, to: 1900, cause: 'de la goutte. Trop de gibier et de vin, comme les rois.' },
  { name: 'du diabète', chr: 1, sev: 2, min: 30, from: 1900, cause: 'de complications du diabète. Les trois burgers par jour n\'ont pas aidé.' },
  { name: 'une maladie du foie', chr: 1, sev: 2, min: 30, cause: 'd\'une cirrhose. L\'apéro a gagné.' },
  { name: 'une pneumonie', sev: 2, min: 0, cause: 'd\'une pneumonie.' },
  { name: 'un cancer', chr: 1, sev: 3, min: 40, from: 1850, cause: 'd\'un cancer, après un long combat.' },
  { name: 'une maladie cardiaque', chr: 1, sev: 3, min: 45, from: 1850, cause: 'd\'une crise cardiaque devant le JT de 13 h.' },
  { name: 'une maladie de langueur', sev: 3, min: 40, to: 1849, cause: 'd\'une « maladie de langueur » que personne n\'a jamais su nommer.' },
  { name: 'un virus au nom imprononçable', sev: 2, min: 0, from: 2040, cause: 'd\'un virus au nom imprononçable. Ton IA t\'avait prévenu·e.' }
];
const ERA_TXT = {
  old: {
    prehist: ['au fond de la grotte, entouré·e du clan et d\'un loup apprivoisé, à un âge vénérable pour l\'époque.', 'pendant ta sieste au soleil, sur ton rocher préféré.', 'en racontant pour la centième fois ta chasse au mammouth.'],
    antiq: ['dans ton lit, après un dernier banquet de loir farci.', 'aux thermes, dans le bassin chaud. Une belle mort romaine.', 'en dictant ton testament à un esclave qui s\'est endormi.'],
    moyen: ['dans ton lit, après l\'extrême-onction et une dernière soupe.', 'pendant la messe, dans ton sommeil. Le curé n\'a rien remarqué.', 'au coin du feu, en racontant la peste à tes petits-enfants.'],
    ancien: ['dans ton fauteuil, la gazette sur les genoux.', 'en buvant ton chocolat du matin. On dit que ça fortifie.', 'dans ton lit à baldaquin, entouré·e de notaires.'],
    xix: ['dans ton lit, entouré·e de toute la famille vêtue de noir.', 'au café, au milieu d\'une partie de manille.', 'en lisant le feuilleton du journal. Tu n\'auras jamais la fin.'],
    xx: ['dans ton sommeil, devant la télé.', 'en jardinant, au milieu de tes tomates.', 'pendant une sieste après le déjeuner du dimanche.'],
    modern: ['dans ton sommeil, en pleine rediffusion des Feux de l\'Amour.', 'en râlant contre le prix de la baguette. Jusqu\'au bout.', 'au bingo du club des aînés, avec une grille gagnante.', 'pendant une sieste de quatre heures. Une belle mort, franchement.', 'en essayant de comprendre le téléphone que tes petits-enfants t\'ont offert.'],
    futur: ['quand ton IA a oublié de te rappeler tes médicaments.', 'dans ta capsule de repos, en écoutant un podcast sur les années 2020.', 'en refusant pour la dixième fois un nouvel organe imprimé en 3D.']
  },
  acc: {
    prehist: ['écrasé·e par un mammouth en colère.', 'dévoré·e par un ours des cavernes, un soir de pluie.', 'en tombant d\'une falaise en cueillant des baies.', 'emporté·e par la rivière en voulant attraper un saumon à mains nues.'],
    antiq: ['écrasé·e par un char un jour de course.', 'en glissant sur le sol mouillé des thermes.', 'd\'une indigestion de garum.', 'sous une tuile tombée d\'une insula mal construite.'],
    moyen: ['piétiné·e par le cheval du seigneur.', 'en tombant dans le puits du village.', 'd\'une flèche perdue pendant un tournoi.', 'en traversant la rivière en crue avec une vache.'],
    ancien: ['renversé·e par un carrosse lancé au galop.', 'en duel, pour une histoire de perruque.', 'en tombant d\'une échelle à la cueillette des cerises.'],
    xix: ['renversé·e par un fiacre.', 'en tombant d\'un vélocipède.', 'dans l\'effondrement d\'une galerie de mine.', 'asphyxié·e par un poêle à charbon.'],
    xx: ['dans un accident de 2CV, un jour de grands départs.', 'électrocuté·e en réparant la TSF.', 'en glissant sur une peau de banane. Si, si.'],
    modern: ['écrasé·e par un distributeur en le secouant pour récupérer un Kinder Bueno.', 'en tombant d\'une trottinette électrique en filmant une story.', 'après avoir mangé un champignon « trouvé dans la forêt, ça a l\'air bon ».', 'en voulant toucher un cygne. Le cygne a gagné.', 'électrocuté·e en réparant le grille-pain avec une fourchette.', 'en faisant un selfie au bord d\'une falaise.'],
    futur: ['percuté·e par un drone de livraison.', 'quand ta voiture autonome a choisi de sauver un pigeon.', 'en tombant d\'un trottoir roulant en panne.']
  },
  child: {
    prehist: 'd\'une fièvre que même le chaman n\'a pas su chasser.', antiq: 'd\'une fièvre infantile, malgré les offrandes aux dieux.', moyen: 'de la rougeole, comme tant d\'enfants de l\'époque.',
    ancien: 'de la variole, malgré les prières.', xix: 'de la diphtérie, le « croup », qui emportait tant d\'enfants.', xx: 'de la coqueluche, avant l\'arrivée des vaccins.', modern: 'd\'une maladie foudroyante. Une injustice absolue.', futur: 'd\'une maladie rarissime. Une injustice absolue.'
  },
  birth: {
    prehist: ['La sage-femme du clan t\'a mâchonné le cordon. Bienvenue.', 'Tu es né·e au fond d\'une grotte, à la lueur d\'un feu. Le chaman a déjà prédit trois choses fausses sur toi.'],
    antiq: ['Ton père t\'a soulevé·e devant toute la maison pour te reconnaître. Ouf.', 'Un haruspice a lu ton avenir dans les entrailles d\'un poulet. Il a fait la grimace.'],
    moyen: ['Le curé t\'a baptisé·e le jour même, au cas où. On ne sait jamais à cette époque.', 'La sage-femme a dit « c\'est un beau bébé ». Elle dit ça pour tous.'],
    ancien: ['On t\'a emmailloté·e si serré que tu ressembles à une saucisse.', 'Tu as été mis·e en nourrice à la campagne dès ta première semaine. C\'est la mode.'],
    xix: ['Le médecin est arrivé en calèche après l\'accouchement. Il a quand même facturé.', 'Ton père a annoncé ta naissance au café du coin. Tournée générale.'],
    xx: ['Ton père attendait dans le couloir de la maternité en fumant cigarette sur cigarette.', 'Tu es né·e à la maison, comme tout le monde. La voisine a fait chauffer l\'eau.'],
    modern: ['Le médecin a dit « oh » en te voyant. Juste « oh ».', 'Tu as crié pendant six heures. Personne n\'a dormi. Tu commences fort.', 'Ton père a filmé l\'accouchement en mode portrait. Impardonnable.'],
    futur: ['Ton ADN a été analysé par une IA avant ton premier cri. Elle a émis des réserves.', 'Tes parents ont annoncé ta naissance en hologramme. Ta tante a liké.']
  }
};
const txtKey = (y = yearNow()) => { const b = eraBucket(y); return b === 'modern' && y >= 2035 ? 'futur' : b; };
/* les mondes inventés (galaxie, Aldaron) ont leurs propres façons de mourir */
const uniTxtKey = k => { const u = S && (S.uni === 'space' || S.uni === 'fantasy' || S.uni === 'apo') ? S.uni : null; return u && ERA_TXT[k][u] ? u : txtKey(); };
const oldDeaths = () => ERA_TXT.old[uniTxtKey('old')];
const accDeaths = () => ERA_TXT.acc[uniTxtKey('acc')];
const childDeath = () => ERA_TXT.child[uniTxtKey('child')];
const birthLines = () => ERA_TXT.birth[txtKey()].map(t => t.replace(/([a-zà-ÿ]+)·e\b/g, (m, w) => G(w, w + 'e')));
const MONTH_MODERN = [
  ['Résolutions du Nouvel An abandonnées le 4 janvier. Record battu.', 'Soldes : tu as acheté un pull trop petit à −70 %.'],
  ['Saint-Valentin : les fleuristes te remercient pour leur chiffre d\'affaires.', 'Il fait gris depuis 37 jours.'],
  ['Changement d\'heure : tu as été en retard partout.', 'Les premiers rayons de soleil. Tu as sorti les tongs trop tôt.'],
  ['Poisson d\'avril : quelqu\'un t\'a collé un poisson dans le dos. Personne ne te l\'a dit de la journée.', 'Pollen partout. Tu éternues comme un dragon.'],
  ['Trois ponts en mai, zéro journée complète de travail.', 'Le muguet t\'a coûté une fortune pour trois brins.'],
  ['Fête de la musique : ton voisin a sorti son djembé.', 'Les révisions des autres te stressent par procuration.'],
  ['Canicule : tu dors dans la baignoire.', 'Tour de France à la télé : sieste garantie.'],
  ['Ville déserte. Même la boulangerie est fermée.', 'Coup de soleil en forme de débardeur.'],
  ['Rentrée : embouteillages et fournitures hors de prix.', 'La déprime de la rentrée frappe fort.'],
  ['Les feuilles tombent, ton moral aussi.', 'Tu as sorti le gros pull. Il sent le placard.'],
  ['Il pleut. Encore.', 'Tu as vu une pub de Noël. On est en novembre.'],
  ['Repas de Noël : tonton a parlé politique. Ambiance glaciale.', 'Tu as reçu des chaussettes. Encore.']
];
const MONTH_OLD = {
  prehist: { hiver: ['Le froid mord. Tout le clan dort serré autour du feu.', 'Les réserves de viande séchée baissent. Le chef compte les morceaux.'], printemps: ['Les rennes reviennent. Le clan aussi.', 'La rivière déborde. Tout le monde a les pieds mouillés.'], été: ['Saison des baies. Tout le monde a la langue violette.', 'Orage : le clan entier se cache dans la grotte en tremblant.'], automne: ['On fait sécher la viande et les peaux avant l\'hiver.', 'Les loups hurlent plus près chaque nuit.'] },
  antiq: [['Les calendes de janvier : on échange des petits cadeaux.'], ['Les Lupercales : des jeunes gens courent nus dans les rues. Tradition.'], ['Le printemps revient, les légions repartent en campagne.'], ['Fête de Cérès : on prie pour les moissons.'], ['Le marché déborde d\'olives et de garum.'], ['Il fait chaud. Les thermes sont bondés.'], ['Les jeux du cirque attirent toute la cité.'], ['Moissons : tout le monde est aux champs.'], ['Vendanges : le vin nouveau coule à flots.'], ['On rentre le bois pour l\'hiver.'], ['Les routes deviennent boueuses, les voyageurs se font rares.'], ['Saturnales : les maîtres servent leurs esclaves pendant une semaine. Le monde à l\'envers.']],
  moyen: [['Le froid gèle l\'eau du puits. On casse la glace au marteau.'], ['Carnaval : on se déguise et on brûle un bonhomme de paille.'], ['Carême : quarante jours sans viande. Le poisson salé te sort par les yeux.'], ['Pâques : la cloche sonne, on mange enfin des œufs.'], ['On plante l\'arbre de mai devant la maison de la plus belle fille du village.'], ['Feux de la Saint-Jean : tout le village saute par-dessus les flammes.'], ['Les blés dorent. Le seigneur compte déjà sa part.'], ['Moisson : du lever au coucher du soleil, la faucille à la main.'], ['Vendanges : tu as les pieds violets jusqu\'aux genoux.'], ['La Toussaint : on prie pour les morts, ils sont nombreux.'], ['On tue le cochon. Rien ne se perd, même les cris.'], ['Noël : messe de minuit, bûche et neige.']],
  ancien: [['Galette des Rois : tu as eu la fève, tu paies la tournée.'], ['Carnaval : bals masqués et excès de beignets.'], ['Les routes sont des bourbiers, la diligence a trois jours de retard.'], ['Le printemps fait refleurir les jardins à la française.'], ['On ressort les perruques légères pour la belle saison.'], ['Feux de la Saint-Jean sur la place.'], ['Il fait chaud. Les rues sentent très, très fort.'], ['Moissons : tout le monde est aux champs.'], ['Vendanges : le vin nouveau est arrivé.'], ['Retour des salons parisiens : on cause philosophie.'], ['Les premières neiges. On calfeutre les fenêtres avec des chiffons.'], ['Messe de minuit, puis réveillon au boudin.']],
  xix: [['Le poêle ronfle, les vitres sont couvertes de givre.'], ['Mardi gras : tout le monde se déguise.'], ['La crue du fleuve inonde les quais.'], ['Premier dimanche de soleil : canotage et guinguettes.'], ['Les marronniers sont en fleurs.'], ['Concours de pêche à la ligne au bord du canal.'], ['14 Juillet : bal des pompiers et feu d\'artifice.'], ['Les plus riches partent aux bains de mer.'], ['La rentrée des classes, les blouses neuves grattent.'], ['Vendanges et vin nouveau.'], ['Brouillard et charbon : la ville est grise.'], ['Noël : une orange et un sucre d\'orge. Le grand luxe.']]
};
function monthFlavor(m = S ? S.date.m : 0) {
  const y = yearNow(), b = eraBucket(y);
  if (b === 'modern' || b === 'xx' && y >= 1946) return pick(MONTH_MODERN[m]);
  if (b === 'prehist') return pick(MONTH_OLD.prehist[SEASONS[m]]);
  if (b === 'xix' && m === 6 && y < 1880) return 'Il fait chaud. Les rues sentent le crottin.';
  const L = MONTH_OLD[b] || MONTH_OLD.xix; return pick(L[m]);
}

/* ---------- Prénoms selon l'époque ---------- */
const ERA_NAMES = {
  prehist: { m: ['Grok', 'Torg', 'Brakk', 'Oumo', 'Rok', 'Tagga', 'Krum', 'Ulf', 'Dorg', 'Hama', 'Borg', 'Zug'], f: ['Ourga', 'Nuka', 'Iska', 'Mira', 'Tala', 'Saba', 'Kéa', 'Ouna', 'Rala', 'Lia', 'Hanni', 'Zora'], l: ['du Clan de l\'Ours', 'du Clan du Cerf', 'du Clan du Loup', 'de la Grotte-aux-Bisons', 'du Grand Feu', 'de la Rivière', 'du Clan du Renne', 'de la Falaise'] },
  gaul: { m: ['Ambiorix', 'Brennus', 'Dumnorix', 'Litavicos', 'Sego', 'Catumaros', 'Orgétorix', 'Cingétorix', 'Divitiacos', 'Lucterios', 'Comm', 'Drappès'], f: ['Epona', 'Rosmerta', 'Sirona', 'Brigantia', 'Camma', 'Onuava', 'Nantosuelta', 'Damona', 'Sena', 'Boudicca'], l: ['des Arvernes', 'des Éduens', 'des Parisii', 'des Séquanes', 'des Carnutes', 'des Allobroges', 'des Volques', 'des Bituriges', 'des Vénètes', 'des Lingons'] },
  roman: { m: ['Marcus', 'Gaius', 'Lucius', 'Quintus', 'Titus', 'Publius', 'Sextus', 'Aulus', 'Decimus', 'Tiberius', 'Gnaeus', 'Servius'], f: ['Julia', 'Livia', 'Claudia', 'Aurelia', 'Cornelia', 'Valeria', 'Flavia', 'Octavia', 'Tullia', 'Antonia', 'Domitia', 'Pompeia'], l: ['Julius', 'Aurelius', 'Claudius', 'Valerius', 'Flavius', 'Cornelius', 'Antonius', 'Octavius', 'Tullius', 'Sulpicius', 'Pompeius', 'Domitius'], roman: true },
  med: { m: ['Jehan', 'Guillaume', 'Thibaut', 'Enguerrand', 'Gautier', 'Perrin', 'Hugues', 'Robert', 'Raoul', 'Godefroy', 'Bertrand', 'Arnaud'], f: ['Jehanne', 'Mahaut', 'Isabeau', 'Perrette', 'Aliénor', 'Blanche', 'Béatrix', 'Agnès', 'Ermengarde', 'Pernelle', 'Guillemette', 'Alix'], l: ['Lefèvre', 'Boulanger', 'Dumoulin', 'Lebrun', 'Leroux', 'Mercier', 'Fournier', 'Chevalier', 'Bonhomme', 'Legrand', 'Lombard', 'Charpentier', 'Tisserand', 'Barbier', 'Boucher', 'de la Tour', 'du Pont', 'Courtecuisse'] },
  anc: { m: ['Jean-Baptiste', 'Louis', 'François', 'Antoine', 'Nicolas', 'Pierre', 'Claude', 'Étienne', 'Jacques', 'Joseph', 'Charles', 'Denis'], f: ['Marguerite', 'Anne', 'Catherine', 'Françoise', 'Madeleine', 'Geneviève', 'Marie-Anne', 'Jeanne', 'Louise', 'Élisabeth', 'Gabrielle', 'Agathe'], l: ['Martin', 'Bernard', 'Dubois', 'Moreau', 'Laurent', 'Girard', 'Roux', 'Fontaine', 'Lefebvre', 'Rousseau', 'Leclerc', 'de Saint-Aubin', 'Bonnet', 'Guérin', 'Mallet', 'Delacroix'] },
  xix: { m: ['Jules', 'Victor', 'Eugène', 'Émile', 'Auguste', 'Léon', 'Alphonse', 'Gustave', 'Édouard', 'Ernest', 'Théodore', 'Hippolyte'], f: ['Louise', 'Marie', 'Joséphine', 'Adèle', 'Eugénie', 'Berthe', 'Clémence', 'Héloïse', 'Mathilde', 'Victorine', 'Léonie', 'Blanche'], l: ['Martin', 'Bernard', 'Thomas', 'Petit', 'Durand', 'Dubois', 'Moreau', 'Simon', 'Michel', 'Lefebvre', 'Leroy', 'Roux', 'David', 'Bertrand', 'Morel', 'Fournier'] },
  e20: { m: ['Marcel', 'René', 'Lucien', 'Maurice', 'Raymond', 'André', 'Georges', 'Henri', 'Albert', 'Fernand', 'Gaston', 'Roger'], f: ['Germaine', 'Yvonne', 'Suzanne', 'Simone', 'Paulette', 'Odette', 'Marcelle', 'Madeleine', 'Renée', 'Lucienne', 'Jeanne', 'Marguerite'], l: ['Martin', 'Bernard', 'Thomas', 'Petit', 'Robert', 'Richard', 'Durand', 'Dubois', 'Moreau', 'Laurent', 'Simon', 'Michel', 'Lefebvre', 'Leroy', 'Garcia', 'Lopez'] },
  glor: { m: ['Jean-Pierre', 'Michel', 'Alain', 'Patrick', 'Philippe', 'Bernard', 'Daniel', 'Gérard', 'Christian', 'Thierry', 'Pascal', 'Didier'], f: ['Martine', 'Brigitte', 'Sylvie', 'Nathalie', 'Christine', 'Monique', 'Catherine', 'Isabelle', 'Françoise', 'Chantal', 'Véronique', 'Dominique'], l: ['Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit', 'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Garcia', 'Benali', 'Da Silva', 'Nguyen'] },
  fin20: { m: ['Sébastien', 'Julien', 'Nicolas', 'Mickaël', 'Romain', 'Jérémy', 'Kevin', 'Anthony', 'Guillaume', 'Florian', 'Cédric', 'Ludovic'], f: ['Aurélie', 'Céline', 'Émilie', 'Audrey', 'Julie', 'Stéphanie', 'Élodie', 'Laetitia', 'Sandrine', 'Jessica', 'Marion', 'Mélanie'], l: ['Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Petit', 'Durand', 'Leroy', 'Moreau', 'Garcia', 'Benali', 'Diallo', 'Nguyen', 'Haddad', 'Da Silva', 'Lopez'] },
  fut: { m: ['Nova', 'Kaï', 'Orion', 'Neo', 'Elio', 'Zéphyr', 'Isaac', 'Aston', 'Ezra', 'Sirius', 'Milo', 'Andromède'], f: ['Lyra', 'Ayla', 'Mila', 'Eden', 'Astrée', 'Ilona', 'Selena', 'Vega', 'Kira', 'Nova', 'Aria', 'Cassiopée'], l: ['Martin-Okafor', 'Nguyen-Durand', 'Benali-Schmidt', 'Da Silva-Moreau', 'Diallo-Leroy', 'Kowalski-Petit', 'Haddad', 'Traoré', 'Lefèvre-Sato'] }
};
function namesFor(cc = S ? S.p.country : 'FR', y = yearNow()) {
  if (y < -3000) return ERA_NAMES.prehist;
  if (y < 476) { if (y < -52) return ['FR', 'BE', 'CH', 'GB', 'DE'].includes(cc) ? ERA_NAMES.gaul : ERA_NAMES.roman; return ERA_NAMES.roman; }
  if (y >= 2035) return ERA_NAMES.fut;
  const fr = ['FR', 'BE', 'CH', 'SN', 'CA'].includes(cc) && !(cc === 'CA' && y >= 1763 && y < 1950);
  if (fr || y < 1900) {
    if (y < 1492) return ERA_NAMES.med; if (y < 1789) return ERA_NAMES.anc; if (y < 1871) return ERA_NAMES.xix;
    if (y < 1946) return ERA_NAMES.e20; if (y < 1976) return ERA_NAMES.glor; if (y < 2000) return ERA_NAMES.fin20;
  }
  const K = COUNTRIES[cc] || COUNTRIES.FR; return NAMES[K.names];
}
const femLast = (N, l) => N && N.roman ? l.replace(/us$/, 'a') : l;

/* ---------- Lieux : chaque pays porte le nom et les villes de son époque ---------- */
const OLD_FR_CITIES = ['Paris', 'Rouen', 'Orléans', 'Reims', 'Lyon', 'Toulouse', 'Carcassonne', 'Troyes', 'Chartres', 'Tours', 'Avignon', 'Bordeaux', 'Montpellier', 'Amiens', 'Dijon', 'Nantes', 'Marseille', 'Limoges', 'Clermont'];
const CITY_FROM = { 'Le Havre': 1517, 'Nice': 1860, 'Ajaccio': 1768, 'Pointe-à-Pitre': 1654, 'Saint-Denis de La Réunion': 1669, 'Strasbourg': 1681, 'Metz': 1552, 'Lille': 1668, 'Perpignan': 1659, 'Calais': 1558, 'Bourg-en-Bresse': 1601, 'Brest': 1631, 'Roubaix': 1800, 'Saint-Étienne': 1550, 'Toulon': 1481,
  'Los Angeles': 1781, 'Miami': 1896, 'Las Vegas': 1905, 'Austin': 1839, 'Chicago': 1833, 'Calgary': 1875, 'Vancouver': 1886, 'Toronto': 1793, 'Melbourne': 1835, 'Brisbane': 1825, 'Perth': 1829, 'Gold Coast': 1959, 'Florianópolis': 1673, 'Dakar': 1857, 'Saly': 1970, 'Pattaya': 1960, 'Phuket': 1600, 'Bangkok': 1782, 'Abou Dabi': 1761, 'Charjah': 1727, 'Dubaï': 1833, 'Sapporo': 1868, 'Gold Coast ': 1959, 'Saint-Louis': 1659, 'Agadir': 1505, 'Casablanca': 1770, 'Brighton': 1750 };
const CITY_GAP = { 'Strasbourg': [1871, 1918], 'Metz': [1871, 1918] };
const cityOk = (c, y) => (CITY_FROM[c] == null || y >= CITY_FROM[c]) && !(CITY_GAP[c] && y >= CITY_GAP[c][0] && y <= CITY_GAP[c][1]);
const PL = (from, to, n, f, cities) => ({ from, to, n, f, cities });
const ERA_PLACES = {
  FR: [PL(-40000, -3001, 'Terres de l\'Ouest', '🦣', ['la vallée de la Vézère', 'la grotte Chauvet', 'l\'abri de Cro-Magnon', 'la caune de l\'Arago', 'les gorges de l\'Ardèche', 'les rives de la Seine', 'le plateau de Carnac', 'la grotte de Lascaux']),
    PL(-3000, -53, 'Gaule', '🐗', ['Alésia', 'Gergovie', 'Bibracte', 'Lutèce', 'Massalia', 'Avaricum', 'Cenabum', 'Durocortorum', 'Burdigala', 'Tolosa']),
    PL(-52, 475, 'Gaule romaine', '🦅', ['Lutèce', 'Lugdunum', 'Massalia', 'Nemausus', 'Arelate', 'Burdigala', 'Tolosa', 'Narbo Martius', 'Augustodunum', 'Durocortorum', 'Vienna', 'Forum Julii']),
    PL(476, 986, 'Royaume des Francs', '⚜️', OLD_FR_CITIES), PL(987, 1791, 'Royaume de France', '⚜️', null), PL(1792, 1803, 'République française', '🇫🇷', null), PL(1804, 1814, 'Empire français', '🇫🇷', null),
    PL(1815, 1847, 'Royaume de France', '🇫🇷', null), PL(1848, 1851, 'République française', '🇫🇷', null), PL(1852, 1870, 'Second Empire', '🇫🇷', null), PL(1871, 99999, 'France', '🇫🇷', null)],
  BE: [PL(-40000, -3001, 'Terres du Nord', '🦣', ['la vallée de la Meuse', 'les grottes de Spy']), PL(-3000, -53, 'Gaule Belgique', '🐗', ['le pays des Nerviens', 'le pays des Éburons', 'Atuatuca']), PL(-52, 475, 'Gaule Belgique romaine', '🦅', ['Tongres', 'Tournai', 'Arlon']),
    PL(476, 1830, 'Flandre et Brabant', '⚜️', ['Bruges', 'Gand', 'Anvers', 'Liège', 'Bruxelles', 'Namur']), PL(1831, 99999, 'Belgique', '🇧🇪', null)],
  CH: [PL(-40000, -3001, 'Vallées alpines', '🦣', ['les lacs alpins', 'les grottes du Jura']), PL(-3000, -53, 'Helvétie', '🐗', ['le pays des Helvètes', 'la Tène']), PL(-52, 475, 'Helvétie romaine', '🦅', ['Aventicum', 'Augusta Raurica', 'Genava']),
    PL(476, 1290, 'Burgondie et Alamanie', '⚜️', ['Genève', 'Lausanne', 'Bâle', 'Zurich']), PL(1291, 1847, 'Confédération suisse', '🇨🇭', ['Genève', 'Lausanne', 'Bâle', 'Zurich', 'Berne', 'Lucerne']), PL(1848, 99999, 'Suisse', '🇨🇭', null)],
  ES: [PL(-40000, -3001, 'Terres ibériques', '🦣', ['la grotte d\'Altamira', 'la sierra d\'Atapuerca']), PL(-3000, -219, 'Ibérie', '🐗', ['Gadir', 'Tartessos', 'Numance']), PL(-218, 475, 'Hispanie', '🦅', ['Tarraco', 'Corduba', 'Emerita Augusta', 'Hispalis', 'Caesaraugusta', 'Carthago Nova']),
    PL(476, 1491, 'Al-Andalus et Castille', '⚜️', ['Cordoue', 'Tolède', 'Grenade', 'Séville', 'Burgos', 'Saragosse']), PL(1492, 99999, 'Espagne', '🇪🇸', null)],
  PT: [PL(-40000, -3001, 'Terres de l\'Ouest ibérique', '🦣', ['la vallée du Côa', 'l\'estuaire du Tage', 'les falaises de l\'Algarve']), PL(-3000, -219, 'Lusitanie celte', '🐗', ['les castros du Nord', 'le castro de Briteiros', 'les monts de la serra da Estrela']), PL(-218, 475, 'Lusitanie', '🦅', ['Olisipo', 'Bracara Augusta', 'Conimbriga']),
    PL(476, 1142, 'Royaume des Suèves et Al-Andalus', '⚜️', ['Braga', 'Coimbra', 'Lisbonne']), PL(1143, 99999, 'Portugal', '🇵🇹', null)],
  DE: [PL(-40000, -3001, 'Forêts du Nord', '🦣', ['la vallée de Neander', 'le Jura souabe']), PL(-3000, 475, 'Germanie', '🐗', ['les forêts de Germanie', 'Colonia Agrippina', 'Augusta Treverorum', 'Mogontiacum']),
    PL(476, 1870, 'Saint-Empire et royaumes allemands', '⚜️', ['Cologne', 'Mayence', 'Nuremberg', 'Francfort', 'Hambourg', 'Aix-la-Chapelle', 'Munich', 'Berlin']), PL(1871, 99999, 'Allemagne', '🇩🇪', null)],
  GB: [PL(-40000, -3001, 'Îles du Nord', '🦣', ['les grottes de Cheddar', 'les plaines de Stonehenge']), PL(-3000, 42, 'Bretagne celte', '🐗', ['le pays des Iceni', 'les collines de Maiden Castle']), PL(43, 409, 'Britannia', '🦅', ['Londinium', 'Eboracum', 'Camulodunum', 'Aquae Sulis']),
    PL(410, 1706, 'Angleterre', '⚜️', ['Londres', 'York', 'Winchester', 'Canterbury', 'Oxford', 'Bristol']), PL(1707, 99999, 'Royaume-Uni', '🇬🇧', null)],
  MA: [PL(-40000, -3001, 'Rivages du Maghreb', '🦣', ['le djebel Irhoud', 'les côtes atlantiques']), PL(-3000, -26, 'Maurétanie', '🐗', ['Volubilis', 'Lixus', 'Tingis']), PL(-25, 429, 'Maurétanie tingitane', '🦅', ['Volubilis', 'Tingis', 'Sala']),
    PL(430, 1911, 'Royaume du Maroc', '🕌', ['Fès', 'Marrakech', 'Tanger', 'Rabat', 'Meknès', 'Salé']), PL(1912, 1955, 'Protectorat du Maroc', '🇲🇦', null), PL(1956, 99999, 'Maroc', '🇲🇦', null)],
  SN: [PL(-40000, 1658, 'Vallée du fleuve Sénégal', '🌍', ['la vallée du fleuve Sénégal', 'les rives de la Casamance']), PL(1659, 1959, 'Comptoirs du Sénégal', '⛵', ['Saint-Louis', 'Gorée', 'Rufisque', 'Dakar']), PL(1960, 99999, 'Sénégal', '🇸🇳', null)],
  US: [PL(-40000, 1606, 'Grandes Plaines d\'Amérique', '🦬', ['les Grandes Plaines', 'les canyons de l\'Ouest', 'la vallée du Mississippi']), PL(1607, 1775, 'Treize Colonies', '⛵', ['Jamestown', 'Boston', 'New York', 'Philadelphie', 'Charleston']), PL(1776, 99999, 'États-Unis', '🇺🇸', null)],
  CA: [PL(-40000, 1607, 'Forêts boréales', '🦌', ['les forêts boréales', 'les rives du Saint-Laurent']), PL(1608, 1762, 'Nouvelle-France', '⚜️', ['Québec', 'Montréal', 'Trois-Rivières', 'Louisbourg']), PL(1763, 1866, 'Canada britannique', '⛵', ['Québec', 'Montréal', 'Toronto', 'Halifax']), PL(1867, 99999, 'Canada', '🇨🇦', null)],
  BR: [PL(-40000, 1499, 'Forêts d\'Amazonie', '🦜', ['la forêt amazonienne', 'la Serra da Capivara']), PL(1500, 1821, 'Brésil colonial', '⛵', ['Salvador', 'Rio de Janeiro', 'Recife', 'São Paulo']), PL(1822, 99999, 'Brésil', '🇧🇷', null)],
  JP: [PL(-40000, 499, 'Archipel du Levant', '🗾', ['l\'archipel Jōmon', 'les côtes de Kyūshū']), PL(500, 1867, 'Japon impérial', '⛩️', ['Kyoto', 'Edo', 'Osaka', 'Nagasaki']), PL(1868, 99999, 'Japon', '🇯🇵', null)],
  AU: [PL(-40000, 1787, 'Terres du Sud', '🦘', ['le désert rouge', 'les côtes du Grand Nord']), PL(1788, 1900, 'Colonies australiennes', '⛵', ['Sydney', 'Melbourne', 'Brisbane', 'Perth']), PL(1901, 99999, 'Australie', '🇦🇺', null)],
  AE: [PL(-40000, 1819, 'Rivages du Golfe', '🐪', ['les dunes du Golfe', 'les pêcheries de perles']), PL(1820, 1970, 'États de la Trêve', '🐪', ['Dubaï', 'Abou Dabi', 'Charjah']), PL(1971, 99999, 'Émirats arabes unis', '🇦🇪', null)],
  TH: [PL(-40000, 1350, 'Vallée de la Chao Phraya', '🐘', ['la vallée de la Chao Phraya', 'les grottes de Spirit Cave']), PL(1351, 1938, 'Royaume de Siam', '🐘', ['Ayutthaya', 'Bangkok', 'Chiang Mai']), PL(1939, 99999, 'Thaïlande', '🇹🇭', null)]
};
const REACH_FROM = { FR: -40000, BE: -40000, CH: -40000, ES: -40000, PT: -40000, DE: -40000, GB: -40000, MA: -3000, BR: 1500, US: 1607, CA: 1608, SN: 1659, AU: 1788, AE: 1820, JP: 1854, TH: 1600,
  IT: -40000, NL: -40000, AT: -40000, IE: -40000, SE: -40000, NO: -40000, DK: -40000, FI: -40000, PL: -40000, CZ: -40000, HU: -40000, RO: -40000, GR: -40000, RU: -40000, UA: -40000, TR: -40000,
  MX: 1519, AR: 1536, CL: 1541, CO: 1525, PE: 1532, VE: 1498, CU: 1492, UY: 1680, DO: 1492, JM: 1494,
  EG: -3000, DZ: -3000, TN: -3000, NG: 1472, GH: 1471, CI: 1842, CM: 1472, CD: 1482, KE: 1498, ET: -3000, TZ: 1498, ZA: 1652, ZW: -3000,
  SA: -3000, IL: -3000, JO: -3000, LB: -3000, IQ: -3000, IR: -3000, QA: 1868,
  CN: -3000, TW: 1624, KR: -3000, KP: 1945, IN: -3000, PK: 1947, BD: 1947, ID: 1596, MY: 1511, SG: 1819, PH: 1521, VN: -3000, NZ: 1642,
  IS: 874, EE: -3000, LV: -3000, LT: -3000, SK: -3000, SI: -3000, HR: -3000, BA: -3000, RS: -3000, ME: -3000, MK: -3000, AL: -3000, BG: -3000, MD: -3000, BY: -3000, MC: 1297, AD: 1278, SM: 301, LI: 1719, VA: 1929,
  HT: 1492, LY: -3000, SD: -3000, MR: -3000, SY: -3000, YE: -3000, OM: -3000, KW: -3000, BH: -3000,
  MN: 1206, KZ: -3000, UZ: -3000, TM: -3000, KG: -3000, TJ: -3000, AF: -3000, NP: -3000, BT: 1616, LK: -3000, MM: 849, LA: 1353, KH: 802, AM: -3000, AZ: -3000, GE: -3000,
  LU: -40000, MT: -3000, CY: -3000, XK: -3000,
  EC: 1534, BO: 1538, PY: 1537, GT: 1524, HN: 1502, SV: 1524, NI: 1524, CR: 1502, PA: 1519, BZ: 1638, BS: 1492, TT: 1498, BB: 1627, GY: 1616, SR: 1651, AG: 1632, DM: 1493, GD: 1498, LC: 1650, VC: 1719, KN: 1623,
  SS: 1839, ML: 1455, NE: 1795, TD: 1891, BF: 1888, GN: 1462, GW: 1446, SL: 1462, LR: 1461, TG: 1471, BJ: 1472, GA: 1472, CG: 1482, CF: 1890, GQ: 1472, AO: 1483, ZM: 1851, MW: 1859, MZ: 1498, NA: 1486, BW: 1801, LS: 1833, SZ: 1816, MG: 1500, MU: 1507, SC: 1609, KM: 1503, DJ: -3000, ER: -3000, SO: -3000, RW: 1894, BI: 1858, UG: 1862, CV: 1456, ST: 1470, GM: 1455,
  PS: -3000, MV: -500, BN: 1521, TL: 1515,
  PG: 1526, FJ: 1643, SB: 1568, VU: 1606, WS: 1722, TO: 1616, KI: 1606, FM: 1521, PW: 1543, MH: 1526, NR: 1798, TV: 1568 };
const REACH_TO = {};
const reachable = (cc, y = yearNow()) => y >= (REACH_FROM[cc] ?? 1900) && y <= (REACH_TO[cc] ?? 1e9);
function placeInfo(cc = S ? S.p.country : 'FR', y = yearNow()) {
  const L = ERA_PLACES[cc] || [], e = L.find(x => y >= x.from && y <= x.to) || L[L.length - 1];
  const K = COUNTRIES[cc] || COUNTRIES.FR;
  let cities = e && e.cities;
  if (!cities) {
    if (cc === 'FR' && y < 1492) cities = OLD_FR_CITIES;
    else cities = K.cities.filter(c => cityOk(c, y));
    if (cc === 'FR' && y < 1789) cities = cities.concat(OLD_FR_CITIES).filter((c, i, a) => a.indexOf(c) === i && cityOk(c, y));
    if (cc === 'JP' && y < 1868) cities = cities.map(c => c === 'Tokyo' ? 'Edo' : c);
  }
  if (!cities || !cities.length) cities = K.cities;
  return { n: e ? e.n : K.n, f: e ? e.f : K.f, cities };
}
function otherCity(cc, cur, y) { const L = placeInfo(cc, y).cities.filter(x => x !== cur); return L.length ? pick(L) : cur;
}
const flagOf = cc => placeInfo(cc).f;
const countryName = cc => placeInfo(cc).n;
