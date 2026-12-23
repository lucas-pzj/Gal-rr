/* ===== GALÈRE v3 — les biens : catalogue de la grotte au dôme martien, et tout ce qu'on peut en faire ===== */
const ASSET_CATS = [['home', 'Immobilier', 'home', '#ffb23e'], ['land', 'Terres et domaines', 'leaf', '#3fd18b'], ['car', 'Véhicules et montures', 'car', '#38d9f5'], ['boat', 'Bateaux', 'boat', '#4fa8ff'],
  ['air', 'Aviation', 'plane', '#b77bff'], ['lux', 'Luxe et collection', 'gem', '#f6c343'], ['biz', 'Fonds de commerce', 'briefcase', '#ff7a2e'], ['place', 'Placements', 'trend', '#a3a9bd']];
const PHYS = { home: 1, car: 1, boat: 1, air: 1 };
const UPKEEP = { home: .012, land: .005, car: .07, boat: .09, air: .11, lux: .004, biz: 0, place: 0 };
const INS_RATE = { home: .003, car: .04, boat: .03, air: .04, lux: .01 };
const A = (k, n, p, o) => Object.assign({ k, n, p }, o || {});
const ASSETS = [
  /* Immobilier */
  A('home', 'Abri sous roche aménagé', [300, 900], { to: -3001 }), A('home', 'Hutte en os de mammouth', [600, 1500], { to: -10000 }), A('home', 'Grotte avec vue sur la rivière', [1500, 4000], { to: -3001 }),
  A('home', 'Maison longue néolithique', [1500, 5000], { from: -6000, to: -2000 }), A('home', 'Cabane sur pilotis au bord du lac', [1200, 3500], { from: -4000, to: -800 }),
  A('home', 'Hutte gauloise au toit de chaume', [2000, 6000], { from: -800, to: -53, rent: .03 }), A('home', 'Ferme gauloise avec grenier', [6000, 15000], { from: -800, to: -53, rent: .03 }),
  A('home', 'Appartement dans une insula', [5000, 15000], { from: -52, to: 475, rent: .06 }), A('home', 'Domus avec atrium', [60000, 200000], { from: -52, to: 475, rent: .04 }), A('home', 'Villa gallo-romaine avec thermes privés', [300000, 900000], { from: -52, to: 475, rent: .03 }),
  A('home', 'Chaumière au torchis', [3000, 8000], { from: 476, to: 1650 }), A('home', 'Maison à colombages', [12000, 40000], { from: 1100, to: 1750, rent: .05 }), A('home', 'Maison forte', [60000, 150000], { from: 1000, to: 1500 }),
  A('home', 'Château fort avec donjon', [400000, 1500000], { from: 1000, to: 1500 }), A('home', 'Manoir', [120000, 300000], { from: 1300, to: 1850, rent: .03 }),
  A('home', 'Masure', [2500, 6000], { from: 1500, to: 1880 }), A('home', 'Maison de bourg', [15000, 45000], { from: 1500, to: 1914, rent: .05 }), A('home', 'Hôtel particulier', [300000, 900000], { from: 1600, to: 1930, rent: .04 }),
  A('home', 'Château avec jardin à la française', [800000, 3000000], { from: 1600, to: 1914, rent: .02 }),
  A('home', 'Chambre de bonne sous les toits', [8000, 20000], { from: 1850, to: 1959, rent: .06 }), A('home', 'Appartement haussmannien', [150000, 500000], { from: 1860, rent: .04 }), A('home', 'Maison en meulière', [80000, 200000], { from: 1895, to: 1965, rent: .04 }),
  A('home', 'Maison de maître', [100000, 300000], { from: 1820, rent: .03 }), A('home', 'Immeuble de rapport', [500000, 1500000], { from: 1850, rent: .065 }),
  A('home', 'Studio de 14 m² sous les toits', [70000, 115000], { from: 1960, rent: .06 }), A('home', 'T2 au-dessus d\'un kebab', [120000, 170000], { from: 1985, rent: .055 }), A('home', 'T3 en résidence avec piscine', [200000, 320000], { from: 1970, rent: .045 }),
  A('home', 'Pavillon avec haie de thuyas', [220000, 340000], { from: 1966, rent: .04 }), A('home', 'Maison d\'architecte avec baie vitrée', [500000, 900000], { from: 1990, rent: .03 }), A('home', 'Loft d\'ancien influenceur', [480000, 700000], { from: 2015, rent: .04 }),
  A('home', 'Chalet à Courchevel', [1500000, 4000000], { from: 1950, rent: .05 }), A('home', 'Villa sur la Côte d\'Azur', [1500000, 6000000], { from: 1920, rent: .04 }), A('home', 'Château qui prend l\'eau', [600000, 1100000], { from: 1950, rent: .02 }),
  A('home', 'Penthouse à Dubaï', [2000000, 8000000], { from: 2005, rent: .05 }), A('home', 'Île privée', [3000000, 15000000], { from: 1980, rent: .03 }), A('home', 'Mobil-home au camping', [20000, 50000], { from: 1970, rent: .08 }),
  A('home', 'Péniche aménagée', [150000, 350000], { from: 1970, rent: .05 }), A('home', 'Bunker de luxe anti-apocalypse', [2000000, 5000000], { from: 2010 }), A('home', 'Parking souterrain', [15000, 40000], { from: 1965, rent: .07, nohab: 1 }),
  A('home', 'Box de stockage', [8000, 20000], { from: 1990, rent: .07, nohab: 1 }), A('home', 'Appartement-capsule de 9 m²', [40000, 80000], { from: 2040, rent: .07 }), A('home', 'Maison flottante anti-montée des eaux', [500000, 1200000], { from: 2050, rent: .04 }),
  A('home', 'Dôme résidentiel sur Mars', [20000000, 50000000], { from: 2090, rent: .05 }),
  /* Terres */
  A('land', 'Champ de céréales', [2000, 8000], { from: -6000, to: 1950, rent: .04 }), A('land', 'Pâturages avec troupeau', [5000, 20000], { from: -6000, to: 1950, rent: .05 }), A('land', 'Vignes', [8000, 40000], { from: -500, to: 1899, rent: .05 }),
  A('land', 'Fief avec trois villages', [500000, 2000000], { from: 900, to: 1789, rent: .06 }), A('land', 'Forêt giboyeuse', [20000, 80000], { from: 500, to: 1900, rent: .02 }),
  A('land', 'Terrain constructible', [40000, 200000], { from: 1950, g: .04 }), A('land', 'Forêt de 50 hectares', [100000, 400000], { from: 1900, rent: .015, g: .02 }), A('land', 'Terres agricoles', [50000, 300000], { from: 1950, rent: .02 }),
  A('land', 'Ferme bio avec poules heureuses', [300000, 800000], { from: 1990, rent: .03 }), A('land', 'Champ de panneaux solaires', [500000, 2000000], { from: 2010, rent: .07 }), A('land', 'Domaine viticole', [800000, 5000000], { from: 1900, rent: .04, g: .03 }),
  /* Véhicules et montures */
  A('car', 'Âne', [300, 800], { from: -3000, to: 1950, animal: 1 }), A('car', 'Mule', [500, 1200], { from: -800, to: 1950, animal: 1 }), A('car', 'Cheval de trait', [1500, 4000], { from: -800, to: 1950, animal: 1 }),
  A('car', 'Char gaulois à deux roues', [2000, 6000], { from: -800, to: 475 }), A('car', 'Charrette', [800, 2000], { from: -800, to: 1950 }), A('car', 'Cheval de selle', [3000, 9000], { from: 476, to: 1950, animal: 1 }),
  A('car', 'Destrier de chevalier', [15000, 40000], { from: 1000, to: 1600, animal: 1 }), A('car', 'Carrosse doré', [40000, 150000], { from: 1600, to: 1850 }), A('car', 'Chaise à porteurs', [8000, 15000], { from: 1640, to: 1789 }),
  A('car', 'Calèche', [15000, 40000], { from: 1750, to: 1914 }), A('car', 'Vélocipède', [2000, 5000], { from: 1861, to: 1890 }), A('car', 'Bicyclette', [800, 3000], { from: 1885 }),
  A('car', 'De Dion-Bouton', [20000, 40000], { from: 1895, to: 1914 }), A('car', 'Ford T', [8000, 15000], { from: 1908, to: 1927 }), A('car', 'Citroën Traction Avant', [12000, 25000], { from: 1934, to: 1957 }),
  A('car', 'Renault 4CV', [8000, 14000], { from: 1947, to: 1961 }), A('car', 'Citroën 2CV', [6000, 10000], { from: 1948, to: 1990 }), A('car', 'Citroën DS', [20000, 35000], { from: 1955, to: 1975 }),
  A('car', 'Solex', [600, 1200], { from: 1946, to: 1988 }), A('car', 'Vespa', [2000, 5000], { from: 1946 }), A('car', 'Renault 4L', [7000, 12000], { from: 1961, to: 1992 }),
  A('car', 'Renault 5', [8000, 13000], { from: 1972, to: 1996 }), A('car', 'Peugeot 205 GTI', [12000, 20000], { from: 1984, to: 1994 }), A('car', 'Golf GTI', [22000, 36000], { from: 1976 }),
  A('car', 'Porsche 911', [120000, 180000], { from: 1964 }), A('car', 'Lamborghini Countach', [200000, 400000], { from: 1974, to: 1990 }), A('car', 'Ferrari Testarossa', [180000, 300000], { from: 1984, to: 1996 }),
  A('car', 'Range Rover', [90000, 160000], { from: 1970 }), A('car', 'Clio 2 de 2004, contrôle technique mystère', [1200, 2800], { from: 2012 }), A('car', 'Twingo vert pomme', [2500, 4500], { from: 1993 }),
  A('car', 'Dacia Sandero', [12000, 18000], { from: 2008 }), A('car', 'Peugeot 208', [18000, 28000], { from: 2012 }), A('car', 'Tesla Model 3', [36000, 46000], { from: 2017 }),
  A('car', 'Lamborghini Urus', [230000, 290000], { from: 2018 }), A('car', 'Bugatti Chiron', [2500000, 3200000], { from: 2016 }), A('car', 'Harley-Davidson', [20000, 35000], { from: 1903 }),
  A('car', 'Trottinette électrique', [400, 1200], { from: 2018 }), A('car', 'Camping-car', [50000, 120000], { from: 1965 }), A('car', 'Voiture autonome', [40000, 90000], { from: 2035 }),
  A('car', 'Voiture volante', [300000, 900000], { from: 2050 }), A('car', 'Hoverboard (le vrai, qui vole)', [8000, 15000], { from: 2045 }),
  /* Bateaux */
  A('boat', 'Pirogue monoxyle', [200, 600], { to: -800 }), A('boat', 'Barque de pêcheur', [500, 2000], { from: -3000 }), A('boat', 'Gabare de rivière', [5000, 15000], { from: 900, to: 1900, rent: .06 }),
  A('boat', 'Voilier de 8 mètres', [25000, 60000], { from: 1880, rent: .04 }), A('boat', 'Hors-bord Riva', [150000, 400000], { from: 1950 }), A('boat', 'Zodiac', [3000, 10000], { from: 1960 }),
  A('boat', 'Jet-ski', [10000, 20000], { from: 1975 }), A('boat', 'Catamaran', [300000, 800000], { from: 1980, rent: .06 }), A('boat', 'Yacht de 30 mètres', [3000000, 8000000], { from: 1920, rent: .05 }),
  A('boat', 'Méga-yacht avec hélipad', [40000000, 150000000], { from: 1990, rent: .03 }), A('boat', 'Sous-marin de poche', [1500000, 3000000], { from: 2010 }),
  /* Aviation */
  A('air', 'Montgolfière', [20000, 50000], { from: 1783, rent: .05 }), A('air', 'Biplan de collection', [80000, 200000], { from: 1915 }), A('air', 'Avion de tourisme', [150000, 400000], { from: 1950, rent: .05 }),
  A('air', 'ULM', [20000, 60000], { from: 1980 }), A('air', 'Hélicoptère', [800000, 3000000], { from: 1960, rent: .06 }), A('air', 'Jet privé', [5000000, 40000000], { from: 1965, rent: .05 }),
  A('air', 'Drone-taxi personnel', [200000, 600000], { from: 2040 }), A('air', 'Navette suborbitale privée', [30000000, 90000000], { from: 2060, rent: .04 }),
  /* Luxe et collection */
  A('lux', 'Collier de coquillages et de dents d\'ours', [50, 200], { to: -3001 }), A('lux', 'Statuette de Vénus en ivoire', [300, 1500], { to: -3001, g: .01 }), A('lux', 'Torque en or gaulois', [3000, 12000], { from: -800, to: -53, g: .01 }),
  A('lux', 'Bijoux en or et pierres', [2000, 20000], { from: -3000, g: .02, v: .1 }), A('lux', 'Amphores de vin de Falerne', [800, 3000], { from: -100, to: 475, g: .02 }), A('lux', 'Manuscrit enluminé', [8000, 40000], { from: 700, to: 1550, g: .03 }),
  A('lux', 'Reliques de saint (authenticité garantie)', [1000, 10000], { from: 800, to: 1600, v: .4 }), A('lux', 'Tapisserie de haute lice', [15000, 60000], { from: 1300, to: 1850, g: .02 }), A('lux', 'Perruque poudrée de cour', [2000, 6000], { from: 1650, to: 1790, g: -.2 }),
  A('lux', 'Montre de gousset en or', [2000, 8000], { from: 1700, to: 1950, g: .02 }), A('lux', 'Tableau de maître', [100000, 5000000], { from: 1500, g: .05, v: .2 }), A('lux', 'Œuvre d\'art contemporain', [20000, 800000], { from: 1960, g: .04, v: .35 }),
  A('lux', 'Cave à vin de grands crus', [20000, 150000], { from: 1850, g: .05, v: .1 }), A('lux', 'Rolex Submariner', [12000, 25000], { from: 1953, g: .05, v: .08 }), A('lux', 'Casio F-91W', [20, 40], { from: 1989 }),
  A('lux', 'Sac de luxe', [6000, 20000], { from: 1950, g: .04, v: .05 }), A('lux', 'Collection de timbres', [500, 20000], { from: 1860, g: .02, v: .15 }), A('lux', 'Cartes Pokémon rares', [1000, 60000], { from: 1999, g: .08, v: .4 }),
  A('lux', 'NFT de singe pixelisé', [50000, 400000], { from: 2021, to: 2022, g: -.6, v: .3 }), A('lux', 'Voiture de collection', [80000, 800000], { from: 1970, g: .05, v: .15 }), A('lux', 'Robot majordome', [30000, 90000], { from: 2035, g: -.15 }),
  A('lux', 'Œuvre d\'art générée par IA', [100, 1000000], { from: 2030, v: .9 }),
  /* Entreprises */
  A('biz', 'Étal au marché', [500, 3000], { from: -3000, margin: .3 }), A('biz', 'Taverne', [8000, 25000], { from: -52, margin: .18 }), A('biz', 'Forge', [5000, 15000], { from: -800, to: 1950, margin: .2 }),
  A('biz', 'Moulin à eau', [20000, 60000], { from: 900, to: 1900, margin: .15 }), A('biz', 'Atelier d\'imprimerie', [25000, 80000], { from: 1470, to: 1990, margin: .15 }), A('biz', 'Navire marchand', [80000, 300000], { from: 1500, to: 1880, margin: .28, v: .5, ship: 1 }),
  A('biz', 'Manufacture royale', [300000, 1000000], { from: 1665, to: 1800, margin: .12 }), A('biz', 'Usine textile', [200000, 1500000], { from: 1820, to: 1980, margin: .12 }), A('biz', 'Boulangerie', [80000, 200000], { from: 1800, margin: .12 }),
  A('biz', 'Bistrot', [60000, 180000], { from: 1880, margin: .15 }), A('biz', 'Laverie automatique', [60000, 120000], { from: 1960, margin: .15 }), A('biz', 'Salon de barbier', [40000, 90000], { from: 1900, margin: .18 }),
  A('biz', 'Kebab « Chez Momo »', [70000, 150000], { from: 1985, margin: .2 }), A('biz', 'Bar à ongles', [30000, 70000], { from: 2000, margin: .18 }), A('biz', 'Food truck', [40000, 90000], { from: 2010, margin: .15 }),
  A('biz', 'Salle de sport', [150000, 500000], { from: 1980, margin: .14 }), A('biz', 'Franchise de fast-food', [500000, 1500000], { from: 1980, margin: .1 }), A('biz', 'Start-up de la tech', [50000, 500000], { from: 1995, margin: 0, v: .8 }),
  A('biz', 'Agence immobilière', [100000, 300000], { from: 1950, margin: .12 }), A('biz', 'Club de foot de National', [1000000, 5000000], { from: 1990, margin: -.08, fame: 10 }), A('biz', 'Écurie de chevaux de course', [300000, 1500000], { from: 1830, margin: -.03, v: .5 }),
  A('biz', 'Domaine viticole avec chai', [800000, 5000000], { from: 1900, margin: .06 }), A('biz', 'Usine de robots', [2000000, 8000000], { from: 2035, margin: .1 }), A('biz', 'Ferme verticale', [300000, 900000], { from: 2030, margin: .1 }),
  A('biz', 'Agence de voyages sur la Lune', [5000000, 20000000], { from: 2060, margin: .15, v: .5 }),
  /* Placements */
  A('place', 'Bas de laine rempli de pièces d\'or', null, { from: -600, g: .0, v: .03 }), A('place', 'Rentes sur l\'Hôtel de Ville', null, { from: 1522, to: 1900, g: .04, v: .03 }), A('place', 'Livret A', null, { from: 1818, g: .02, v: 0 }),
  A('place', 'Actions à la Bourse de Paris', null, { from: 1800, g: .06, v: .18 }), A('place', 'Emprunts russes', null, { from: 1888, to: 1917, g: .05, v: .02, dead: 1918 }), A('place', 'Bulbes de tulipes', null, { from: 1630, to: 1637, g: .9, v: .3, dead: 1637 }),
  A('place', 'Actions de la Compagnie du Mississippi', null, { from: 1717, to: 1720, g: .8, v: .3, dead: 1720 }), A('place', 'Or', null, { from: 1800, g: .03, v: .12 }), A('place', 'Assurance-vie', null, { from: 1950, g: .03, v: .02 }),
  A('place', 'ETF monde', null, { from: 1995, g: .07, v: .15 }), A('place', 'Cryptomonnaies', null, { from: 2010, g: .2, v: .7 }), A('place', 'Actions de la conquête de Mars', null, { from: 2070, g: .15, v: .6 })
];
ASSETS.forEach((a, i) => { a.id = a.k + i; });
const assetDef = a => ASSETS.find(d => d.id === a.def) || null;

/* ---------- Acheter ---------- */
/* ce qu'on trouve à acheter à ton époque (les mondes inventés ont leur propre catalogue) */
function assetPool(k) { return ASSETS.filter(a => a.k === k && avail(a)); }
function shopItems(k) {
  const y = yearNow(), defs = assetPool(k).filter(a => a.p);
  const m = k === 'home' || k === 'land' ? C().cost : 1;
  return shuffle(defs).slice(0, 8).map(d => ({ k, n: d.n, def: d, price: Math.max(1, Math.round(rnd(d.p[0], d.p[1]) * m / (d.p[1] > 1000 ? 100 : 1)) * (d.p[1] > 1000 ? 100 : 1)), used: k === 'car' && chance(.35) }))
    .sort((a, b) => a.price - b.price);
}
const creditOk = k => { const y = yearNow(); return (y >= 1852 && ['home', 'land'].includes(k)) || (y >= 1950 && ['car', 'boat', 'biz'].includes(k)); };
const cashLimit = () => { const y = yearNow(); return y >= 2015 ? 1000 : y >= 2002 ? 3000 : y >= 1990 ? 30000 : 1e12; };
const hasIncome = () => { const p = S.p; return !!(p.job || p.retired || (p.cos || []).length || (p.sport && p.sport.stage === 'pro' && p.sport.con) || p.assets.some(a => a.k === 'biz' || a.rented)); };
const loanRate = (y = yearNow()) => y < 1950 ? .05 : y < 1975 ? .07 : y < 1990 ? .12 : y < 2008 ? .05 : y < 2022 ? .015 : .035;
function addAsset(o) {
  const p = S.p, d = o.def ? (typeof o.def === 'string' ? ASSETS.find(x => x.id === o.def) : o.def) : null;
  const a = Object.assign({ id: uid(), k: o.k || (d && d.k) || 'lux', n: o.n || (d && d.n) || 'Bien', def: d ? d.id : null, value: o.value || 0, cost: o.value || 0, loan: 0, pay: 0, cond: 100, ins: false, rented: false, main: false, y: yearNow(), dirty: false, margin: d ? d.margin : null, g: d ? d.g : null, v: d ? d.v : null }, o, { def: d ? d.id : null });
  p.assets.push(a); return a;
}
function buy(it, how) {
  const p = S.p, y = yearNow();
  if (p.age < (y < 1800 ? 16 : 18) || p.prison) return ['Pas possible pour l\'instant.', 'x'];
  let loan = 0, pay = 0, dirty = false;
  if (how === 'cash') { if (p.money < it.price) return [`Il te manque ${fmt(it.price - p.money)}. Le vendeur s'est foutu de toi.`, 'x']; p.money -= it.price; FX.push(['money', -it.price]); }
  else if (how === 'credit') {
    if (!creditOk(it.k)) return ['Pas de crédit pour ça à ton époque.', 'x'];
    if (!hasIncome()) return ['La banque refuse : pas de revenus réguliers, pas de crédit.', 'x'];
    const down = Math.round(it.price * .2); if (p.money < down) return [`Il te faut au moins ${fmt(down)} d'apport.`, 'x'];
    p.money -= down; FX.push(['money', -down]); loan = it.price - down; pay = Math.round(loan * (1 + loanRate() * 10) / 20);
  } else if (how === 'dirty') {
    if ((p.dirty || 0) < it.price) return ['Pas assez de liquide planqué.', 'x'];
    p.dirty -= it.price; FX.push(['dirty', -it.price]); dirty = true;
    if (it.price > cashLimit()) { heat(Math.min(30, 8 + it.price / 20000), y >= 1990 ? 'Tracfin' : 'le fisc'); if (y >= 1990 && chance(.25)) queue('audit'); }
  }
  const a = addAsset({ k: it.k, n: it.n, def: it.def, value: it.price, cost: it.price, loan, pay, dirty, cond: it.used ? rnd(45, 80) : 100 });
  if (it.k === 'home' && !it.def.nohab && !ownsHome()) { a.main = true; p.home = 'own'; }
  if (it.def.fame) p.fame = clamp(p.fame + it.def.fame);
  fx({ happy: Math.min(15, 3 + Math.round(Math.log10(Math.max(10, it.price)) * 1.5)) });
  return [`Tu as acheté : ${it.n}${it.used ? ' (d\'occasion)' : ''}.${loan ? ` Crédit sur 20 ans à ${(loanRate() * 100).toFixed(1).replace('.', ',')} %. Ta banque t'adore.` : ''}${a.main ? ' Tu y emménages.' : ''}${dirty ? ' Payé en billets de 50, dans un sac de sport.' : ''}`, 'g'];
}
function buyPlacement(d, m) {
  const p = S.p; if (p.money < m) return ['Pas assez d\'argent à placer.', 'x'];
  p.money -= m; FX.push(['money', -m]);
  const ex = p.assets.find(a => a.k === 'place' && a.def === d.id);
  if (ex) { ex.value += m; ex.cost += m; return [`Tu ajoutes ${fmt(m)} sur ${d.n.toLowerCase()}. Total : ${fmt(ex.value)}.`, 'g']; }
  addAsset({ k: 'place', def: d, value: m, cost: m });
  return [`Tu places ${fmt(m)} en ${d.n.toLowerCase()}. ${d.v > .4 ? 'Ton banquier a fait le signe de croix.' : d.v === 0 ? 'Zéro risque, zéro frisson.' : 'Patience et longueur de temps.'}`, 'g'];
}
function sell(a, mult = 1) {
  const p = S.p, price = Math.round(a.value * mult), net = price - (a.loan || 0);
  p.assets = p.assets.filter(x => x !== a);
  p.money += net; FX.push(['money', net]);
  if (a.k === 'home' && a.main && !ownsHome()) p.home = 'loc';
  return [`Vendu : ${a.n}, pour ${fmt(price)}${a.loan ? ` (dont ${fmt(a.loan)} reversés à la banque)` : ''}.${price > a.cost * 1.3 ? ' Belle plus-value.' : price < a.cost * .6 ? ' Aïe, la moins-value.' : ''}`, 'n'];
}

/* ---------- Ce qu'on peut faire avec ---------- */
const rentOf = a => { const d = assetDef(a); return Math.round(a.value * ((d && d.rent) || .04) * (PHYS[a.k] ? .5 + a.cond / 200 : 1)); };
const funLine = a => {
  const d = assetDef(a) || {};
  if (a.k === 'car') return d.animal ? pick(['Balade au trot dans la campagne. Tu chantes, ta monture moins.', 'Tu as galopé jusqu\'au village voisin. Les poules se sont dispersées.']) : yearNow() < 1950 ? pick(['Tu fais un tour à 30 km/h. Les passants applaudissent, les chevaux paniquent.', 'Promenade du dimanche, lunettes de pilote et cache-poussière.']) : pick(['Tu as fait crisser les pneus devant le lycée. Pathétique, mais grisant.', 'Balade du dimanche, musique à fond, fenêtres ouvertes.']);
  if (a.k === 'boat') return pick(['Sortie en mer : tu as vu des dauphins, et vomi deux fois.', 'Apéro au mouillage. Tu dis « bâbord » à tout bout de champ.']);
  if (a.k === 'air') return pick(['Tu survoles la région. Ta maison est minuscule vue d\'en haut, comme tes problèmes.', 'Vol au coucher de soleil. Ton passager a crié pendant tout le décollage.']);
  return pick(['Tu as organisé une fête mémorable. Les voisins aussi s\'en souviendront.', 'Crémaillère : trente personnes, dont douze inconnus. Ton canapé ne s\'en remettra pas.']);
};
function assetActions(a) {
  const p = S.p, y = yearNow(), d = assetDef(a) || {}, L = [];
  if (a.k === 'home') {
    if (!a.main && !d.nohab) L.push({ n: 'Y emménager', ic: 'key', run: () => { p.assets.forEach(x => x.main = false); a.main = true; a.rented = false; p.home = 'own'; fx({ happy: 5 }); return [`Tu emménages dans : ${a.n}. Tu as perdu un carton dans le déménagement, le plus important.`, 'g']; } });
    if (!a.main && y >= -52 && (d.rent || d.nohab)) L.push({ n: a.rented ? 'Arrêter la location' : 'Mettre en location', ic: 'coin', d: a.rented ? '' : `≈ ${fmt(rentOf(a))} par an avant charges`, run: () => { a.rented = !a.rented; return [a.rented ? pick(['Tu trouves un locataire. Il a l\'air normal. Ils ont tous l\'air normaux.', 'Locataire trouvé : un couple de profs avec un chat. Le rêve.']) : 'Tu récupères ton bien. Le locataire a laissé un frigo plein de choses vivantes.', 'n']; } });
    if (a.main || !a.rented) L.push({ n: y < 1900 ? 'Donner une fête' : 'Organiser une fête', ic: 'spark', run: () => { if (lim('use' + a.id, 1)) return ['Une fois de temps en temps, ça suffit.', 'x']; fx({ happy: rnd(3, 7) }); return [funLine(a), 'g']; } });
  }
  if (a.k === 'land') {
    L.push({ n: a.rented ? 'Reprendre l\'exploitation' : (y < 1789 ? 'Confier à des métayers' : 'Mettre en fermage'), ic: 'coin', d: a.rented ? '' : `≈ ${fmt(rentOf(a))} par an`, run: () => { a.rented = !a.rented; return [a.rented ? (y < 1789 ? 'Des paysans travaillent tes terres et te versent une part de la récolte. Tu te sens seigneur.' : 'Un fermier loue tes terres. Il te paie et râle contre la météo.') : 'Tu reprends tes terres.', 'n']; } });
    if (!a.rented) L.push({ n: 'Travailler la terre toi-même', ic: 'leaf', run: () => { if (lim('farm' + a.id, 1)) return ['Ton dos dit stop pour cette saison.', 'x']; const g = Math.round(a.value * .06 * (.5 + R())); fx({ money: g, health: -2 }); return [`Saison aux champs : ${fmt(g)} de récolte, deux ampoules et un coup de soleil.`, 'g']; } });
  }
  if (a.k === 'car' || a.k === 'boat' || a.k === 'air') {
    L.push({ n: a.k === 'car' ? (d.animal ? 'Partir en balade' : 'Faire un tour') : a.k === 'boat' ? 'Sortie en mer' : 'Faire un vol', ic: 'spark', run: () => { if (lim('use' + a.id, 1)) return ['Une fois de temps en temps, ça suffit.', 'x']; if (a.cond < 25 && chance(.4)) { a.cond = Math.max(0, a.cond - 20); fx({ health: -6 }); return ['Panne en plein trajet. Tu finis à pied, de très mauvaise humeur.', 'b']; } fx({ happy: rnd(3, 7) }); a.cond = Math.max(0, a.cond - rnd(1, 4)); return [funLine(a), 'g']; } });
    if ((a.k === 'boat' || a.k === 'air') && d.rent && y >= 1950) L.push({ n: a.rented ? 'Arrêter la location' : 'Louer aux touristes', ic: 'coin', d: a.rented ? '' : `≈ ${fmt(rentOf(a))} par an`, run: () => { a.rented = !a.rented; return [a.rented ? 'Tu loues avec un skipper. Les clients prennent des selfies sur le pont.' : 'Tu récupères ton jouet.', 'n']; } });
    if (a.k === 'car' && !d.animal) L.push({ n: 'Prêter à un proche', ic: 'users', run: () => { const r = pick(rels('friend|sib|kid|lover|spouse').filter(x => x.age >= 16)); if (!r) return ['Personne de ton entourage n\'a le permis. Ou d\'amis.', 'x']; if (lim('lend' + a.id, 1)) return ['Tu l\'as déjà prêtée récemment.', 'x']; r.rel = clamp(r.rel + 8); if (chance(.2)) { a.cond = Math.max(0, a.cond - 30); return [`${r.first} te la rend avec une rayure « qui était déjà là ».`, 'b']; } return [`${r.first} te la rend avec le plein. Un miracle.`, 'g']; } });
  }
  if (PHYS[a.k] && a.cond < 85) L.push({ n: a.k === 'home' ? 'Faire des travaux' : d.animal ? 'Faire soigner par le maréchal-ferrant' : 'Réparer', ic: 'gear', d: fmt(Math.round(a.value * (100 - a.cond) / 400)), run: () => { const c = Math.round(a.value * (100 - a.cond) / 400); if (p.money < c) return [`Il faut ${fmt(c)} pour ça.`, 'x']; fx({ money: -c }); a.cond = 100; if (a.k === 'home') a.value = Math.round(a.value * 1.04); return [a.k === 'home' ? 'Travaux terminés. Le chantier a duré trois fois plus longtemps que prévu, comme toujours.' : 'Comme neuf. Ou presque.', 'g']; } });
  if (INS_RATE[a.k] && y >= 1820) L.push({ n: a.ins ? 'Résilier l\'assurance' : 'Assurer', ic: 'shield', d: a.ins ? '' : `${fmt(Math.max(50, a.value * INS_RATE[a.k]))} par an`, run: () => { a.ins = !a.ins; return [a.ins ? 'Assuré. Tu as lu les clauses d\'exclusion, elles font 40 pages.' : 'Plus d\'assurance. Tu vis dangereusement.', 'n']; } });
  if (a.k === 'lux') {
    L.push({ n: 'Exhiber en public', ic: 'star', run: () => { if (lim('show' + a.id, 1)) return ['Tout le monde l\'a déjà vu.', 'x']; fx({ happy: 4 }); p.fame = clamp(p.fame + 1); return [pick(['Tu as fait exprès de le montrer à chaque dîner. On t\'admire, ou on te déteste, c\'est pareil.', 'Tu as posté une photo « discrète ». Tout le monde a compris.']), 'g']; } });
    L.push({ n: 'Faire expertiser', ic: 'gem', run: () => { if (lim('exp' + a.id, 1)) return ['L\'expert ne revient pas avant l\'an prochain.', 'x']; if (d.v >= .3 && chance(.15)) { a.value = Math.round(a.value * .05); return ['Mauvaise nouvelle : c\'est un faux. L\'expert a ricané poliment.', 'b']; } a.value = Math.round(a.value * (.9 + R() * .3)); return [`Estimation : ${fmt(a.value)}. L'expert a mis des gants blancs pour le toucher.`, 'n']; } });
    if (y >= 1700) L.push({ n: 'Mettre aux enchères', ic: 'gavel', run: () => sell(a, .8 + R() * .5) });
    L.push({ n: 'Offrir à un proche', ic: 'heart', run: () => { const r = pick(rels('parent|sib|kid|lover|spouse|friend')); if (!r) return ['Personne à qui l\'offrir. C\'est triste.', 'x']; p.assets = p.assets.filter(x => x !== a); r.rel = clamp(r.rel + 25); return [`Tu offres ${a.n.toLowerCase()} à ${r.first}. ${ag(r, 'Il', 'Elle')} a pleuré, puis a demandé si c'était un vrai.`, 'g']; } });
  }
  if (a.k === 'biz') {
    L.push({ n: 'Gérer de près', ic: 'trend', d: `Marge actuelle : ${Math.round((a.margin || 0) * 100)} %`, run: () => { if (lim('manage' + a.id, 1)) return ['Tu y passes déjà tes nuits.', 'x']; a.margin = Math.min(.45, (a.margin || 0) + rnd(1, 4) / 100); fx({ happy: -2, health: -1 }); return [pick(['Tu as revu les plannings, viré le fournisseur et négocié le loyer. Ça va mieux.', 'Tu travailles 70 heures par semaine. Les chiffres te remercient, ton dos non.']), 'g']; } });
    if (y >= 1850) L.push({ n: 'Faire de la publicité', ic: 'mic', d: fmt(Math.round(a.value * .05)), run: () => { const c = Math.round(a.value * .05); if (p.money < c) return [`Il faut ${fmt(c)}.`, 'x']; if (lim('ad' + a.id, 1)) return ['Ta campagne tourne déjà.', 'x']; fx({ money: -c }); a.value = Math.round(a.value * (1 + rnd(3, 12) / 100)); return [y >= 2010 ? 'Campagne avec trois influenceurs. L\'un d\'eux a mal prononcé ton nom. Les ventes montent quand même.' : y >= 1950 ? 'Spot à la radio et affiches en ville. Ton numéro de téléphone était faux.' : 'Un crieur public vante ton commerce dans toutes les rues.', 'g']; } });
    if ((p.dirty || 0) > 0) L.push({ n: 'Faire passer du liquide dans la caisse', ic: 'bag2', c: '#a3a9bd', d: `Jusqu'à ${fmt(Math.max(1000, Math.round(a.value * .5)))} par an`, run: () => launderVia(a) });
    L.push({ n: 'Revendre le fonds', ic: 'coin', danger: 1, run: () => sell(a, .7 + R() * .5) });
  }
  if (a.k === 'place') {
    L.push({ n: 'Ajouter des fonds', ic: 'trend', menu: () => [1000, 10000, 100000, 1000000].map(m => ({ n: `Ajouter ${fmt(m)}`, d: p.money < m ? 'Pas assez d\'argent' : '', run: () => buyPlacement(assetDef(a) || { id: a.def, n: a.n, g: a.g, v: a.v }, m) })) });
    L.push({ n: 'Tout retirer', ic: 'coin', run: () => sell(a) });
  } else if (a.k !== 'biz' && !(a.k === 'lux' && y >= 1700)) L.push({ n: 'Vendre', danger: 1, run: () => sell(a, PHYS[a.k] ? .6 + a.cond / 250 : 1) });
  else if (a.k !== 'biz' && a.k !== 'lux') L.push({ n: 'Vendre', danger: 1, run: () => sell(a) });
  if (a.k === 'home' || a.k === 'land' || PHYS[a.k] && a.k !== 'home') { if (!L.some(x => x.n === 'Vendre')) L.push({ n: 'Vendre', danger: 1, run: () => sell(a, PHYS[a.k] ? .6 + a.cond / 250 : 1) }); }
  return L;
}

/* ---------- Le temps qui passe pour les biens ---------- */
function assetsMonth() {
  const p = S.p; let out = 0;
  for (const a of p.assets) {
    if (a.loan > 0) { const v = Math.min(a.loan, Math.round(a.pay / 12)); a.loan -= v; out += v; }
    out += a.value * (UPKEEP[a.k] || 0) * (a.k === 'car' && (assetDef(a) || {}).animal ? .5 : 1) / 12;
    if (a.ins && INS_RATE[a.k]) out += Math.max(50, a.value * INS_RATE[a.k]) / 12;
    if (a.rented && !a.main) out -= rentOf(a) * .75 / 12;
  }
  return Math.round(out);
}
function assetsYear() {
  const p = S.p, y = yearNow();
  for (const a of p.assets.slice()) {
    const d = assetDef(a) || {};
    if (a.k === 'home' || a.k === 'land') a.value = Math.round(a.value * (1 + (d.g != null ? d.g : y < 1950 ? .005 : .02) + rnd(-3, 4) / 100));
    else if (a.k === 'car') a.value = Math.round(a.value * (d.animal ? .93 : y < 1950 ? .92 : .88));
    else if (a.k === 'boat') a.value = Math.round(a.value * .93);
    else if (a.k === 'air') a.value = Math.round(a.value * .94);
    else if (a.k === 'lux' || a.k === 'place') {
      const g = a.g != null ? a.g : d.g || 0, v = a.v != null ? a.v : d.v || 0;
      a.value = Math.max(0, Math.round(a.value * Math.max(.02, 1 + g + v * ((R() + R() + R()) / 1.5 - 1))));
      if (d.dead && y >= d.dead && !a.deadDone) { a.deadDone = 1; a.value = Math.round(a.value * (d.dead === 1918 ? 0 : .05)); say(d.dead === 1918 ? `La révolution russe a éclaté : les bolcheviks refusent de payer les dettes du tsar. Tes emprunts russes ne valent plus rien. Toute la France pleure avec toi.` : d.dead === 1637 ? 'Le marché des tulipes s\'effondre du jour au lendemain. Ton bulbe, qui valait une maison, vaut un oignon.' : 'La bulle du système de Law éclate. Tes actions du Mississippi ne valent plus rien. Rue Quincampoix, les gens se battent.', 'b', 'Krach'); }
    } else if (a.k === 'biz') {
      const prof = Math.round(a.value * (a.margin || 0) * (.4 + R() * 1.2) + (d.v ? a.value * d.v * (R() - .45) : 0));
      if (p.prison) { a.value = Math.round(a.value * .9); continue; }
      fx({ money: prof }); a.value = Math.max(1000, Math.round(a.value * (1 + (prof > 0 ? .03 : -.08))));
      if (Math.abs(prof) > 200) say(`${a.n} : ${prof >= 0 ? 'bénéfice' : 'perte'} de ${fmt(Math.abs(prof))} cette année.`, prof >= 0 ? 'g' : 'b', 'Entreprise');
      if (d.ship && chance(.1)) { if (a.ins) { fx({ money: Math.round(a.value * .8) }); say(`${a.n} a fait naufrage au large des côtes. L'assurance maritime te rembourse.`, 'b', 'Entreprise'); } else say(`${a.n} a fait naufrage avec toute sa cargaison. Tu as tout perdu, sauf ton chapeau.`, 'b', 'Entreprise'); p.assets = p.assets.filter(x => x !== a); continue; }
      if (prof < -a.value * .25 && chance(.35)) { p.assets = p.assets.filter(x => x !== a); say(`${a.n} met la clé sous la porte. Liquidation judiciaire.`, 'b', 'Entreprise'); continue; }
    }
    if (PHYS[a.k]) a.cond = Math.max(0, a.cond - rnd(1, a.k === 'home' ? 3 : 7));
    if (d.animal && y - a.y > rnd(14, 25)) { p.assets = p.assets.filter(x => x !== a); say(`${a.n} est mort de vieillesse. Tu l'as enterré au fond du pré.`, 'b', 'Biens'); continue; }
    if (assetEvent(a, d)) continue;
  }
  const re = p.assets.filter(a => a.k === 'home' || a.k === 'land').reduce((t, a) => t + a.value - (a.loan || 0), 0);
  if (p.country === 'FR') {
    if (y >= 2018 && re > 1300000) { const t = Math.round((re - 800000) * .007); fx({ money: -t }); say(`Impôt sur la fortune immobilière : ${fmt(t)}. Ton patrimoine dépasse 1,3 million.`, 'b', 'Impôts'); }
    else if (y >= 1989 && y < 2018 && netWorth() > 1300000) { const t = Math.round((netWorth() - 800000) * .008); fx({ money: -t }); say(`Impôt de solidarité sur la fortune : ${fmt(t)}.`, 'b', 'Impôts'); }
  }
}
function assetEvent(a, d) {
  const p = S.p, y = yearNow();
  if (a.k === 'car' && !d.animal && y >= 1900 && chance(.04)) {
    p.assets = p.assets.filter(x => x !== a);
    if (a.ins) { const r = Math.round(a.value * .8); fx({ money: r }); say(`On t'a volé ${a.n.toLowerCase()}. L'assurance te rembourse ${fmt(r)}, après six mois de paperasse.`, 'b', 'Biens'); }
    else say(`On t'a volé ${a.n.toLowerCase()}. Pas d'assurance. Tu prends le bus, maintenant.`, 'b', 'Biens');
    return true;
  }
  if (a.k === 'home' && chance(.05)) {
    const dmg = Math.round(a.value * rnd(3, 12) / 100); a.cond = Math.max(0, a.cond - rnd(15, 35));
    const what = y < 1850 ? pick(['Un incendie a pris dans la cheminée.', 'Le toit de chaume s\'est effondré sous la neige.']) : pick(['Dégât des eaux : le voisin du dessus a oublié son bain.', 'Une tempête a arraché la moitié du toit.', 'Un court-circuit a noirci la cuisine.']);
    if (a.ins) say(`${what} L'assurance couvre les travaux.`, 'n', 'Biens'); else { fx({ money: -dmg }); say(`${what} Sans assurance, la facture est pour toi : ${fmt(dmg)}.`, 'b', 'Biens'); }
    return false;
  }
  if (a.k === 'home' && a.rented && !a.main && y >= 1950 && chance(.06)) { fx({ money: -rentOf(a) }); say(`Ton locataire ne paie plus le loyer de ${a.n.toLowerCase()} et ne répond plus au téléphone. Procédure d'expulsion : des mois.`, 'b', 'Biens'); return false; }
  if (a.k === 'home' && !a.main && !a.rented && !d.nohab && y >= 2000 && chance(.03)) { a.cond = Math.max(0, a.cond - 30); say(`Des squatteurs se sont installés dans ${a.n.toLowerCase()}. Ils ont changé la serrure et mis un tapis devant la porte.`, 'b', 'Biens'); return false; }
  if (a.k === 'lux' && y >= 1700 && chance(.025)) {
    p.assets = p.assets.filter(x => x !== a);
    if (a.ins) { fx({ money: Math.round(a.value * .9) }); say(`Cambriolage : ${a.n.toLowerCase()} a disparu. L'assurance paie.`, 'b', 'Biens'); } else say(`Cambriolage : ${a.n.toLowerCase()} a disparu. Les voleurs avaient bon goût.`, 'b', 'Biens');
    return true;
  }
  if (a.k === 'boat' && chance(.02)) { p.assets = p.assets.filter(x => x !== a); if (a.ins) { fx({ money: Math.round(a.value * .8) }); say(`${a.n} a coulé au port pendant une tempête. L'assurance rembourse.`, 'b', 'Biens'); } else say(`${a.n} a coulé au port pendant une tempête. Le capitaine du port a haussé les épaules.`, 'b', 'Biens'); return true; }
  return false;
}
function marketShock(mult, txt, kinds = ['place', 'lux']) {
  const p = S.p; let lost = 0;
  for (const a of p.assets) if (kinds.includes(a.k) && !(assetDef(a) || {}).v === 0) { const d = assetDef(a) || {}; if (d.v === 0) continue; const v0 = a.value; a.value = Math.round(a.value * mult); lost += v0 - a.value; }
  if (lost > 0) say(`${txt} Tes placements perdent ${fmt(lost)}.`, 'b', 'Krach');
}
