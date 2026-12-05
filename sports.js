/* ===== GALÈRE v3 — sport (1/2) : données réelles (ligues, clubs, salaires 2025-2026, palmarès) ===== */
/* Les salaires sont des repères 2025-2026 (bruts annuels, euros) ; ils sont ramenés à l'époque par sportPay(). */
const sportPay = (y = yearNow()) => y >= 2026 ? 1 + (y - 2026) * .015 : Math.max(.04, Math.pow(Math.max(0, y - 1930) / 96, 2.1));
const T = (o) => Object.assign({ from: -99999, to: 99999 }, o);
/* Petits outils partagés : valeur fixe ou fonction de l'année, texte genré [masc, fém], année de palmarès, primes d'époque */
const fv = (x, y = yearNow()) => typeof x === 'function' ? x(y) : x;
/* « Champion·ne » → Champion ou Championne selon ton sexe (gère -eur·se, -teur·rice, -er·ère) */
const ungx = t => typeof t !== 'string' || !t.includes('·') || !S || !S.p ? t : t.replace(/(\p{L}+)·(\p{L}+)/gu, (m, a, b) => S.p.gender !== 'F' ? a : b === 'se' && /eur$/.test(a) ? a.replace(/eur$/, 'euse') : b === 'rice' && /teur$/.test(a) ? a.replace(/teur$/, 'trice') : b === 'ère' && /er$/.test(a) ? a.replace(/er$/, 'ère') : a + b);
const gx = x => ungx(Array.isArray(x) ? G(x[0], x[1]) : x);
const lc1 = t => (typeof t === 'string' && t) ? t[0].toLowerCase() + t.slice(1) : (typeof t === 'string' ? t : '');
const medDe = m => m === 'bronze' ? 'de bronze' : `d'${m}`;
const aArt = t => /^le /.test(t) ? 'au ' + t.slice(3) : /^les /.test(t) ? 'aux ' + t.slice(4) : 'à ' + t;
const deArt = t => /^le /.test(t) ? 'du ' + t.slice(3) : /^les /.test(t) ? 'des ' + t.slice(4) : /^(un|une) |^[aeiouyéèêâîôAEIOUYÉÈÊÂÎÔ]/.test(t) ? 'd\'' + t : 'de ' + t;
const palY = (y = yearNow()) => y < 0 ? `${-y} av. J.-C.` : `${y}`;
/* Primes et salaires des sports d'époque : valeurs de base « avant 1800 », multipliées selon l'époque et le niveau des salaires du pays */
const folkPay = (y = yearNow()) => (y >= 2035 ? 4 : y >= 1960 ? 3.5 : y >= 1914 ? 2.2 : y >= 1800 ? 1.5 : 1) * (S && S.p ? C().sal : 1);
const FL1 = ['Olympique de Marseille', 'AS Monaco', 'LOSC Lille', 'Olympique lyonnais', 'OGC Nice', 'RC Lens', 'Stade rennais', 'RC Strasbourg', 'Stade brestois', 'Toulouse FC', 'AJ Auxerre', 'FC Nantes', 'Angers SCO', 'Le Havre AC', 'FC Lorient', 'Paris FC', 'FC Metz'];
const FL2 = ['ES Troyes AC', 'AS Saint-Étienne', 'Montpellier HSC', 'Stade de Reims', 'En Avant Guingamp', 'Red Star FC', 'Pau FC', 'FC Annecy', 'SC Bastia', 'Stade lavallois', 'Amiens SC', 'Rodez AF', 'Clermont Foot', 'Grenoble Foot 38', 'USL Dunkerque', 'Le Mans FC', 'AS Nancy-Lorraine', 'US Boulogne'];
const FNAT = ['FC Sochaux-Montbéliard', 'Valenciennes FC', 'US Orléans', 'LB Châteauroux', 'FC Rouen 1899', 'FC Versailles 78', 'Bourg-en-Bresse Péronnas', 'US Concarneau', 'Quevilly-Rouen Métropole', 'SM Caen', 'Le Puy Foot 43', 'FC Villefranche', 'Paris 13 Atletico', 'Aubagne FC', 'Stade briochin'];
const FTOP5 = ['Chelsea', 'Tottenham', 'Newcastle United', 'Aston Villa', 'Manchester United', 'Brighton', 'Atlético de Madrid', 'Séville FC', 'Villarreal', 'Real Sociedad', 'Real Betis', 'Athletic Bilbao', 'AC Milan', 'SSC Naples', 'AS Rome', 'Lazio Rome', 'Atalanta', 'Juventus', 'Borussia Dortmund', 'Bayer Leverkusen', 'RB Leipzig', 'Eintracht Francfort', 'VfB Stuttgart'];
const FELITE = ['Real Madrid', 'FC Barcelone', 'Manchester City', 'Bayern Munich', 'Paris Saint-Germain', 'Liverpool', 'Arsenal', 'Inter Milan'];
const FOLD = { 1932: ['Racing Club de Paris', 'Olympique de Marseille', 'FC Sochaux', 'RC Strasbourg', 'Olympique lillois', 'Red Star', 'FC Sète', 'SO Montpellier', 'Excelsior Roubaix', 'Stade rennais'],
  1950: ['Stade de Reims', 'OGC Nice', 'Lille OSC', 'RC Paris', 'AS Saint-Étienne', 'FC Nantes', 'Girondins de Bordeaux', 'Olympique de Marseille', 'RC Lens', 'Stade français'],
  1975: ['AS Saint-Étienne', 'FC Nantes', 'Girondins de Bordeaux', 'Olympique de Marseille', 'Paris Saint-Germain', 'AS Monaco', 'Matra Racing', 'FC Sochaux', 'AJ Auxerre', 'RC Lens'],
  2000: ['Olympique lyonnais', 'Girondins de Bordeaux', 'Paris Saint-Germain', 'Olympique de Marseille', 'AS Monaco', 'LOSC Lille', 'FC Nantes', 'AJ Auxerre', 'Stade rennais', 'RC Lens'] };
const FEL_OLD = { 1932: ['Real Madrid', 'FC Barcelone', 'Juventus', 'Arsenal', 'Bologne'], 1955: ['Real Madrid', 'Benfica', 'AC Milan', 'Inter Milan', 'Stade de Reims'], 1975: ['Bayern Munich', 'Ajax Amsterdam', 'Liverpool', 'Juventus', 'Real Madrid'], 1992: ['AC Milan', 'Juventus', 'Real Madrid', 'FC Barcelone', 'Manchester United', 'Olympique de Marseille'] };
const byYear = (o, y = yearNow()) => { const ks = Object.keys(o).map(Number).sort((a, b) => a - b); let k = ks[0]; for (const x of ks) if (y >= x) k = x; return o[k]; };

/* --- Championnats jouables (section dédiée, indépendante de la progression de carrière) : Top 5 européen pour commencer --- */
const LEAGUES_TOP5 = [
  { id: 'l1', n: 'Ligue 1', cc: 'FR', clubs: [...FL1, 'Paris Saint-Germain'] },
  { id: 'pl', n: 'Premier League', cc: 'GB', clubs: ['Chelsea', 'Tottenham', 'Newcastle United', 'Aston Villa', 'Manchester United', 'Brighton', 'Manchester City', 'Liverpool', 'Arsenal'] },
  { id: 'liga', n: 'LaLiga', cc: 'ES', clubs: ['Atlético de Madrid', 'Séville FC', 'Villarreal', 'Real Sociedad', 'Real Betis', 'Athletic Bilbao', 'Real Madrid', 'FC Barcelone'] },
  { id: 'seriea', n: 'Serie A', cc: 'IT', clubs: ['AC Milan', 'SSC Naples', 'AS Rome', 'Lazio Rome', 'Atalanta', 'Juventus', 'Inter Milan'] },
  { id: 'bund', n: 'Bundesliga', cc: 'DE', clubs: ['Borussia Dortmund', 'Bayer Leverkusen', 'RB Leipzig', 'Eintracht Francfort', 'VfB Stuttgart', 'Bayern Munich'] }
];
const leagueOfClub = club => LEAGUES_TOP5.find(L => L.clubs.includes(club)) || null;

const SP = {
  foot: { n: 'Football', kind: 'team', from: 1872, proFrom: 1932, start: 5, peak: [24, 30], ret: 34, nat: 'Équipe de France', natFrom: 1904,
    pos: ['Gardien', 'Défenseur central', 'Latéral', 'Milieu défensif', 'Milieu offensif', 'Ailier', 'Avant-centre'],
    academies: ['Centre de formation de l\'Olympique lyonnais', 'Centre de formation du Stade rennais', 'Campus du PSG', 'Centre de formation du Montpellier HSC', 'Centre de formation de l\'AS Monaco', 'Centre de formation du RC Lens', 'Centre de formation du FC Nantes', 'Centre de formation du FC Sochaux', 'Centre de formation de l\'AJ Auxerre', 'Centre de formation du Havre AC', 'Centre de formation du Toulouse FC'],
    acaFrom: 1973,
    tiers: { M: [
      T({ n: y => y >= 1993 ? 'National' : 'Division 3', lvl: 0, need: 44, sal: [24000, 42000, 90000], clubs: () => FNAT, from: 1970 }),
      T({ n: y => y >= 2020 ? 'Ligue 2 BKT' : y >= 2002 ? 'Ligue 2' : 'Division 2', lvl: 1, need: 54, sal: [48000, 165000, 900000], clubs: () => FL2, from: 1933 }),
      T({ n: y => y >= 2024 ? 'Ligue 1 McDonald\'s' : y >= 2002 ? 'Ligue 1' : 'Division 1', lvl: 2, need: 64, sal: [120000, 600000, 6000000], clubs: y => y >= 2025 ? FL1 : byYear(FOLD, y), from: 1932 }),
      T({ n: y => y >= 1992 ? 'Premier League, LaLiga, Serie A ou Bundesliga' : 'Grand championnat étranger', lvl: 3, need: 75, sal: [600000, 3000000, 15000000], clubs: () => FTOP5, from: 1932 }),
      T({ n: y => y >= 1992 ? 'Ligue des champions' : y >= 1955 ? 'Coupe des clubs champions' : 'Grand club européen', lvl: 4, need: 85, sal: [3000000, 10000000, 30000000], clubs: y => y >= 2015 ? FELITE : byYear(FEL_OLD, y), from: 1932 })],
    F: [
      T({ n: y => y >= 2025 ? 'Seconde Ligue' : 'D2 féminine', lvl: 0, need: 44, sal: [3000, 9000, 21000], clubs: () => ['AS Saint-Étienne', 'Stade de Reims', 'Toulouse FC', 'Rodez AF', 'FC Metz', 'LOSC Lille', 'AS Nancy-Lorraine', 'Girondins de Bordeaux'], from: 1992 }),
      T({ n: y => y >= 2025 ? 'Arkema Première Ligue' : y >= 2019 ? 'D1 Arkema' : 'Division 1 féminine', lvl: 1, need: 56, sal: [21840, 30000, 960000], clubs: () => ['Paris FC', 'FC Nantes', 'Montpellier HSC', 'FC Fleury 91', 'Dijon FCO', 'RC Strasbourg', 'Le Havre AC', 'RC Lens', 'Olympique de Marseille'], from: 1974 }),
      T({ n: 'Grand club européen', lvl: 2, need: 72, sal: [80000, 250000, 1200000], clubs: () => ['OL Lyonnes', 'Paris Saint-Germain', 'FC Barcelone', 'Chelsea', 'Arsenal', 'Real Madrid', 'Bayern Munich', 'Orlando Pride'], from: 2001 })] },
    abroad: ['Al-Nassr', 'Al-Hilal', 'Al-Ittihad', 'Inter Miami', 'LA Galaxy'] },
  basket: { n: 'Basket', kind: 'team', from: 1893, proFrom: 1987, start: 6, peak: [26, 30], ret: 35, nat: 'Équipe de France', natFrom: 1919,
    pos: ['Meneur', 'Arrière', 'Ailier', 'Ailier fort', 'Pivot'],
    academies: ['Pôle France Yvan-Mainini (INSEP)', 'Centre de formation de l\'ASVEL', 'Centre de formation de Cholet Basket', 'Centre de formation du Mans Sarthe Basket', 'Centre de formation de la SIG Strasbourg'], acaFrom: 1984,
    tiers: { M: [
      T({ n: y => y >= 2021 ? 'Élite 2' : 'Pro B', lvl: 0, need: 48, sal: [24890, 50000, 150000], clubs: () => ['Aix-Maurienne', 'Antibes Sharks', 'Rouen Métropole Basket', 'Orléans Loiret Basket', 'Fos Provence', 'Quimper', 'Vichy-Clermont', 'Denain', 'Champagne Basket', 'ALM Évreux', 'ADA Blois', 'Poitiers Basket 86'], from: 1987 }),
      T({ n: y => y >= 2021 ? 'Betclic Élite' : y >= 1987 ? 'Pro A' : 'Nationale 1', lvl: 1, need: 60, sal: [37550, 130000, 600000], clubs: () => ['LDLC ASVEL', 'JDA Dijon', 'Nanterre 92', 'Le Mans Sarthe Basket', 'Cholet Basket', 'JL Bourg', 'SIG Strasbourg', 'BCM Gravelines-Dunkerque', 'Limoges CSP', 'ESSM Le Portel', 'Saint-Quentin Basket', 'Élan Chalon', 'SLUC Nancy'], from: 1950 }),
      T({ n: y => y >= 2000 ? 'EuroLeague' : 'Coupe d\'Europe des clubs champions', lvl: 2, need: 72, sal: [300000, 900000, 5000000], clubs: () => ['Real Madrid', 'Fenerbahçe', 'Olympiacos', 'Panathinaikos', 'AS Monaco', 'Paris Basketball', 'FC Barcelone', 'Maccabi Tel-Aviv', 'Žalgiris Kaunas', 'Partizan Belgrade', 'Anadolu Efes'], from: 1958 }),
      T({ n: 'NBA', lvl: 3, need: 80, sal: [1200000, 6000000, 55000000], clubs: () => NBA_TEAMS, from: 1946, draft: true })],
    F: [
      T({ n: 'LF2', lvl: 0, need: 46, sal: [8000, 16000, 30000], clubs: () => ['Toulouse Métropole Basket', 'Chartres Basket Féminin', 'Feytiat', 'Pays de Brive', 'Champagne Basket Féminin'], from: 1998 }),
      T({ n: y => y >= 2023 ? 'La Boulangère Wonderligue' : 'LFB', lvl: 1, need: 58, sal: [20000, 45000, 100000], clubs: () => ['Tango Bourges Basket', 'Basket Landes', 'ESBVA-LM Villeneuve-d\'Ascq', 'LDLC ASVEL Féminin', 'Flammes Carolo', 'Charnay', 'Roche Vendée'], from: 1998 }),
      T({ n: 'EuroLeague Women', lvl: 2, need: 70, sal: [60000, 150000, 400000], clubs: () => ['Fenerbahçe', 'Galatasaray', 'Tango Bourges Basket', 'Valence', 'Sopron'], from: 1998 }),
      T({ n: 'WNBA', lvl: 3, need: 78, sal: [270000, 583000, 1400000], salOld: [65000, 120000, 250000], clubs: () => ['Las Vegas Aces', 'New York Liberty', 'Minnesota Lynx', 'Indiana Fever', 'Seattle Storm', 'Chicago Sky', 'Phoenix Mercury', 'Connecticut Sun'], from: 1997, draft: true })] } },
  rugby: { n: 'Rugby', kind: 'team', from: 1872, proFrom: 1995, start: 6, peak: [26, 30], ret: 33, nat: 'XV de France', natFrom: 1906,
    pos: ['Pilier', 'Talonneur', 'Deuxième ligne', 'Troisième ligne', 'Demi de mêlée', 'Demi d\'ouverture', 'Centre', 'Ailier', 'Arrière'],
    academies: ['Centre de formation du Stade toulousain', 'Centre de formation de l\'ASM Clermont', 'Centre de formation de l\'UBB', 'Centre de formation du Racing 92', 'Pôle France de Marcoussis'], acaFrom: 1995,
    tiers: { M: [
      T({ n: y => y >= 2020 ? 'Nationale' : 'Fédérale 1', lvl: 0, need: 44, sal: [18000, 30000, 60000], clubs: () => ['Rouen Normandie Rugby', 'RC Massy', 'RC Narbonne', 'US Carcassonne', 'Bourg-en-Bresse', 'SO Chambéry', 'RC Suresnes', 'CA Périgueux'], from: 1950 }),
      T({ n: 'Pro D2', lvl: 1, need: 54, sal: [30000, 70000, 150000], clubs: () => ['RC Vannes', 'FC Grenoble', 'Provence Rugby', 'US Oyonnax', 'CA Brive', 'SU Agen', 'Colomiers Rugby', 'Stade montois', 'Biarritz Olympique', 'AS Béziers', 'Stade aurillacois', 'USON Nevers', 'Valence Romans', 'US Dax', 'Soyaux-Angoulême', 'Stade niçois'], from: 2000 }),
      T({ n: y => y >= 2005 ? 'Top 14' : y >= 1998 ? 'Top 16' : 'Championnat de France', lvl: 2, need: 64, sal: [45000, 180000, 1000000], clubs: () => ['Stade toulousain', 'Union Bordeaux-Bègles', 'RC Toulon', 'Stade rochelais', 'Section paloise', 'ASM Clermont Auvergne', 'LOU Rugby', 'Montpellier HR', 'Racing 92', 'Stade français Paris', 'Castres olympique', 'Aviron bayonnais', 'USA Perpignan', 'US Montauban'], from: 1892, cap: 10700000 })],
    F: [
      T({ n: 'Élite 2', lvl: 0, need: 44, sal: [0, 0, 6000], clubs: () => ['Rennes', 'Lons', 'Rouen', 'Toulon', 'Bobigny'], from: 2018 }),
      T({ n: y => y >= 2018 ? 'Élite 1' : 'Top 8', lvl: 1, need: 56, sal: [0, 6000, 30000], clubs: () => ['Stade toulousain', 'Blagnac Rugby Féminin', 'Stade bordelais', 'Montpellier HR', 'ASM Romagnat', 'LOU Rugby', 'FC Grenoble Amazones'], from: 1989 })] },
    abroad: ['Toyota Verblitz (Japan Rugby League One)', 'Kobe Steelers (Japan Rugby League One)', 'Saracens (Premiership)', 'Leinster (URC)'] },
  hand: { n: 'Handball', kind: 'team', from: 1920, proFrom: 1990, start: 6, peak: [27, 31], ret: 35, nat: 'Équipe de France', natFrom: 1938,
    pos: ['Gardien', 'Ailier', 'Arrière', 'Demi-centre', 'Pivot'],
    academies: ['Centre de formation du Montpellier HB', 'Centre de formation du HBC Nantes', 'Centre de formation du PSG Handball', 'Centre de formation de Chambéry', 'Pôle France de Chatenay-Malabry'], acaFrom: 1990,
    tiers: { M: [
      T({ n: y => y >= 2016 ? 'Proligue' : 'Division 2', lvl: 0, need: 46, sal: [24000, 36000, 60000], clubs: () => ['Massy Essonne', 'Billère', 'Nancy', 'Pontault-Combault', 'Sarrebourg', 'Valence', 'Strasbourg', 'Tremblay'], from: 1985 }),
      T({ n: y => y >= 2019 ? 'Liqui Moly Starligue' : y >= 2016 ? 'Lidl Starligue' : 'Division 1', lvl: 1, need: 58, sal: [48000, 60000, 300000], clubs: () => ['HBC Nantes', 'Montpellier Handball', 'Chambéry Savoie', 'Pays d\'Aix UC', 'Fenix Toulouse', 'USAM Nîmes', 'Dunkerque HGL', 'Limoges Handball', 'C\'Chartres MHB', 'Istres Provence', 'Cesson-Rennes'], from: 1952 }),
      T({ n: y => y >= 1993 ? 'EHF Champions League' : 'Coupe d\'Europe', lvl: 2, need: 72, sal: [150000, 360000, 1000000], clubs: () => ['SC Magdebourg', 'Füchse Berlin', 'FC Barcelone', 'Veszprém', 'Aalborg', 'Industria Kielce', 'Paris Saint-Germain Handball', 'THW Kiel'], from: 1957 })],
    F: [
      T({ n: 'D2 féminine', lvl: 0, need: 44, sal: [12000, 20000, 30000], clubs: () => ['Stella Saint-Maur', 'Bourg-de-Péage', 'Noisy-le-Grand', 'Le Havre'], from: 1990 }),
      T({ n: y => y >= 2020 ? 'Ligue Butagaz Énergie' : 'D1 féminine', lvl: 1, need: 56, sal: [24000, 40000, 90000], clubs: () => ['Metz Handball', 'Brest Bretagne Handball', 'Paris 92', 'Neptunes de Nantes', 'JDA Dijon', 'Chambray Touraine', 'Toulon Métropole'], from: 1980 }),
      T({ n: 'EHF Champions League', lvl: 2, need: 70, sal: [60000, 120000, 400000], clubs: () => ['Győri ETO', 'Odense', 'CSM Bucarest', 'Metz Handball', 'Brest Bretagne Handball', 'Vipers Kristiansand'], from: 1993 })] } },
  tennis: { n: 'Tennis', kind: 'tennis', from: 1877, proFrom: 1968, start: 5, peak: [24, 29], ret: 33, nat: 'Coupe Davis', natFrom: 1904,
    academies: ['Pôle France de Roland-Garros (CNE)', 'Académie Mouratoglou', 'Rafa Nadal Academy', 'IMG Academy'], acaFrom: 1980 },
  boxe: { n: 'Boxe anglaise', kind: 'combat', from: 1719, proFrom: 1719, start: 10, peak: [26, 32], ret: 36, nat: 'Équipe de France', natFrom: 1920, fpro: 1997,
    gyms: ['Boxing Club de Saint-Denis', 'Ring olympique de Marseille', 'Boxing Beats Aubervilliers', 'Ring de Nantes', 'Paris Boxing Club'] },
  mma: { n: 'MMA', kind: 'combat', from: 1993, proFrom: 1993, start: 14, peak: [28, 33], ret: 37, fpro: 2013,
    gyms: ['MMA Factory (Paris)', 'Atch Academy', 'Team Magnum', 'Fight Zone (Marseille)', 'Phenom Paris'] },
  motor: { n: 'Sport automobile', kind: 'motor', from: 1906, proFrom: 1906, start: 7, peak: [26, 34], ret: 39, f: 1 },
  velo: { n: 'Cyclisme', kind: 'cycling', from: 1868, proFrom: 1891, start: 8, peak: [26, 31], ret: 35, nat: 'Équipe de France', natFrom: 1921,
    academies: ['Équipe de développement Groupama-FDJ', 'Équipe de développement Decathlon CMA CGM', 'Visma-Lease a Bike Development', 'Pôle Espoirs cyclisme'], acaFrom: 1980,
    roles: ['Sprinteur', 'Grimpeur', 'Rouleur', 'Puncheur'] },
  athle: { n: 'Athlétisme', kind: 'athletics', from: 1880, proFrom: 1981, start: 7, peak: [24, 29], ret: 34, nat: 'Équipe de France', natFrom: 1896,
    academies: ['Pôle France de l\'INSEP', 'Pôle Espoirs régional', 'Club de l\'ASPTT'], acaFrom: 1975 },
  glad: { n: 'Gladiature', kind: 'arena', from: -264, to: 404, proFrom: -264, start: 17, peak: [24, 30], ret: 35, sex: 'M',
    ludi: ['Ludus de Nîmes', 'Ludus de Lugdunum', 'Ludus d\'Arles', 'Ludus de Capoue', 'Ludus Magnus de Rome'], types: ['mirmillon', 'rétiaire', 'secutor', 'thrace', 'hoplomaque'] },
  char: { n: 'Course de chars', kind: 'chariot', from: -600, to: 549, proFrom: -600, start: 13, peak: [22, 32], ret: 38, sex: 'M', factions: ['les Bleus', 'les Verts', 'les Rouges', 'les Blancs'] },
  joute: { n: 'Joute de tournoi', kind: 'joust', from: 1100, to: 1600, proFrom: 1100, start: 12, peak: [22, 32], ret: 40, sex: 'M', wealth: 2 },
  olymp: { n: 'Jeux olympiques antiques', kind: 'olympic', from: -776, to: 393, proFrom: -776, start: 12, peak: [20, 28], ret: 32, sex: 'M', events: ['le stade (course)', 'la lutte', 'le pugilat', 'le pancrace'] }
};
const ANCIENT = { arena: 1, chariot: 1, joust: 1, olympic: 1 };
const NBA_TEAMS = ['Atlanta Hawks', 'Boston Celtics', 'Brooklyn Nets', 'Charlotte Hornets', 'Chicago Bulls', 'Cleveland Cavaliers', 'Dallas Mavericks', 'Denver Nuggets', 'Detroit Pistons', 'Golden State Warriors', 'Houston Rockets', 'Indiana Pacers', 'LA Clippers', 'Los Angeles Lakers', 'Memphis Grizzlies', 'Miami Heat', 'Milwaukee Bucks', 'Minnesota Timberwolves', 'New Orleans Pelicans', 'New York Knicks', 'Oklahoma City Thunder', 'Orlando Magic', 'Philadelphia 76ers', 'Phoenix Suns', 'Portland Trail Blazers', 'Sacramento Kings', 'San Antonio Spurs', 'Toronto Raptors', 'Utah Jazz', 'Washington Wizards'];

/* --- Localisation des clubs (pays, ville) : pour le déménagement automatique quand tu signes loin de chez toi --- */
const CLUB_LOC = {
  /* Ligue 1 */
  'Olympique de Marseille': ['FR', 'Marseille'], 'AS Monaco': ['MC', 'Monaco'], 'LOSC Lille': ['FR', 'Lille'], 'Olympique lyonnais': ['FR', 'Lyon'],
  'OGC Nice': ['FR', 'Nice'], 'RC Lens': ['FR', 'Lens'], 'Stade rennais': ['FR', 'Rennes'], 'RC Strasbourg': ['FR', 'Strasbourg'],
  'Stade brestois': ['FR', 'Brest'], 'Toulouse FC': ['FR', 'Toulouse'], 'AJ Auxerre': ['FR', 'Auxerre'], 'FC Nantes': ['FR', 'Nantes'],
  'Angers SCO': ['FR', 'Angers'], 'Le Havre AC': ['FR', 'Le Havre'], 'FC Lorient': ['FR', 'Lorient'], 'Paris FC': ['FR', 'Paris'],
  'FC Metz': ['FR', 'Metz'], 'Paris Saint-Germain': ['FR', 'Paris'], 'AS Saint-Étienne': ['FR', 'Saint-Étienne'], 'Montpellier HSC': ['FR', 'Montpellier'],
  'Stade de Reims': ['FR', 'Reims'], 'Girondins de Bordeaux': ['FR', 'Bordeaux'],
  /* Top 5 étranger */
  'Chelsea': ['GB', 'Londres'], 'Tottenham': ['GB', 'Londres'], 'Newcastle United': ['GB', 'Newcastle'], 'Aston Villa': ['GB', 'Birmingham'],
  'Manchester United': ['GB', 'Manchester'], 'Brighton': ['GB', 'Brighton'], 'Manchester City': ['GB', 'Manchester'], 'Liverpool': ['GB', 'Liverpool'], 'Arsenal': ['GB', 'Londres'],
  'Atlético de Madrid': ['ES', 'Madrid'], 'Séville FC': ['ES', 'Séville'], 'Villarreal': ['ES', 'Villarreal'], 'Real Sociedad': ['ES', 'Saint-Sébastien'],
  'Real Betis': ['ES', 'Séville'], 'Athletic Bilbao': ['ES', 'Bilbao'], 'Real Madrid': ['ES', 'Madrid'], 'FC Barcelone': ['ES', 'Barcelone'],
  'AC Milan': ['IT', 'Milan'], 'SSC Naples': ['IT', 'Naples'], 'AS Rome': ['IT', 'Rome'], 'Lazio Rome': ['IT', 'Rome'], 'Atalanta': ['IT', 'Bergame'],
  'Juventus': ['IT', 'Turin'], 'Inter Milan': ['IT', 'Milan'],
  'Borussia Dortmund': ['DE', 'Dortmund'], 'Bayer Leverkusen': ['DE', 'Leverkusen'], 'RB Leipzig': ['DE', 'Leipzig'], 'Eintracht Francfort': ['DE', 'Francfort'],
  'VfB Stuttgart': ['DE', 'Stuttgart'], 'Bayern Munich': ['DE', 'Munich'],
  'Al-Nassr': ['SA', 'Riyad'], 'Al-Hilal': ['SA', 'Riyad'], 'Al-Ittihad': ['SA', 'Djeddah'], 'Inter Miami': ['US', 'Miami'], 'LA Galaxy': ['US', 'Los Angeles'],
  /* NBA */
  'Atlanta Hawks': ['US', 'Atlanta'], 'Boston Celtics': ['US', 'Boston'], 'Brooklyn Nets': ['US', 'New York'], 'Charlotte Hornets': ['US', 'Charlotte'],
  'Chicago Bulls': ['US', 'Chicago'], 'Cleveland Cavaliers': ['US', 'Cleveland'], 'Dallas Mavericks': ['US', 'Dallas'], 'Denver Nuggets': ['US', 'Denver'],
  'Detroit Pistons': ['US', 'Detroit'], 'Golden State Warriors': ['US', 'San Francisco'], 'Houston Rockets': ['US', 'Houston'], 'Indiana Pacers': ['US', 'Indianapolis'],
  'LA Clippers': ['US', 'Los Angeles'], 'Los Angeles Lakers': ['US', 'Los Angeles'], 'Memphis Grizzlies': ['US', 'Memphis'], 'Miami Heat': ['US', 'Miami'],
  'Milwaukee Bucks': ['US', 'Milwaukee'], 'Minnesota Timberwolves': ['US', 'Minneapolis'], 'New Orleans Pelicans': ['US', 'La Nouvelle-Orléans'], 'New York Knicks': ['US', 'New York'],
  'Oklahoma City Thunder': ['US', 'Oklahoma City'], 'Orlando Magic': ['US', 'Orlando'], 'Philadelphia 76ers': ['US', 'Philadelphie'], 'Phoenix Suns': ['US', 'Phoenix'],
  'Portland Trail Blazers': ['US', 'Portland'], 'Sacramento Kings': ['US', 'Sacramento'], 'San Antonio Spurs': ['US', 'San Antonio'], 'Toronto Raptors': ['CA', 'Toronto'],
  'Utah Jazz': ['US', 'Salt Lake City'], 'Washington Wizards': ['US', 'Washington'],
  /* Betclic Élite & EuroLeague basket */
  'LDLC ASVEL': ['FR', 'Villeurbanne'], 'JDA Dijon': ['FR', 'Dijon'], 'Nanterre 92': ['FR', 'Nanterre'], 'Le Mans Sarthe Basket': ['FR', 'Le Mans'],
  'Cholet Basket': ['FR', 'Cholet'], 'JL Bourg': ['FR', 'Bourg-en-Bresse'], 'SIG Strasbourg': ['FR', 'Strasbourg'], 'Limoges CSP': ['FR', 'Limoges'],
  'Paris Basketball': ['FR', 'Paris'], 'Fenerbahçe': ['TR', 'Istanbul'], 'Olympiacos': ['GR', 'Le Pirée'], 'Panathinaikos': ['GR', 'Athènes'],
  'Maccabi Tel-Aviv': ['IL', 'Tel Aviv'], 'Žalgiris Kaunas': ['LT', 'Kaunas'], 'Partizan Belgrade': ['RS', 'Belgrade'], 'Anadolu Efes': ['TR', 'Istanbul'],
  /* Starligue & EHF Champions League hand */
  'HBC Nantes': ['FR', 'Nantes'], 'Montpellier Handball': ['FR', 'Montpellier'], 'Chambéry Savoie': ['FR', 'Chambéry'], 'Fenix Toulouse': ['FR', 'Toulouse'],
  'USAM Nîmes': ['FR', 'Nîmes'], 'Dunkerque HGL': ['FR', 'Dunkerque'], 'Paris Saint-Germain Handball': ['FR', 'Paris'],
  'SC Magdebourg': ['DE', 'Magdebourg'], 'Füchse Berlin': ['DE', 'Berlin'], 'Veszprém': ['HU', 'Veszprém'], 'Aalborg': ['DK', 'Aalborg'],
  'Industria Kielce': ['PL', 'Kielce'], 'THW Kiel': ['DE', 'Kiel'],
  'Metz Handball': ['FR', 'Metz'], 'Brest Bretagne Handball': ['FR', 'Brest'], 'Győri ETO': ['HU', 'Győr'], 'Odense': ['DK', 'Odense'],
  'CSM Bucarest': ['RO', 'Bucarest'], 'Vipers Kristiansand': ['NO', 'Kristiansand']
};
function clubLoc(club) { return CLUB_LOC[club] || null; }

/* --- Sport automobile : la filière payante --- */
const MOTOR = [
  { id: 'kart', lvl: 0, n: y => 'Karting', cost: [15000, 150000], from: 1959, field: 34, races: 10, age: [7, 15] },
  { id: 'f4', lvl: 1, n: y => y >= 2014 ? 'F4 (championnat de France FFSA)' : y >= 1968 ? 'Formule Ford' : 'Formule Junior', cost: [118000, 330000], from: 1958, field: 28, races: 18, age: [15, 17] },
  { id: 'freca', lvl: 2, n: y => y >= 2019 ? 'Formula Regional' : y >= 1971 ? 'Formule Renault' : 'Formule 3 nationale', cost: [600000, 900000], from: 1964, field: 30, races: 20, age: [16, 19] },
  { id: 'f3', lvl: 3, n: y => y >= 2019 ? 'FIA F3' : y >= 2010 ? 'GP3 Series' : 'Formule 3', cost: [1000000, 1500000], from: 1950, field: 30, races: 20, age: [17, 21] },
  { id: 'f2', lvl: 4, n: y => y >= 2017 ? 'FIA F2' : y >= 2005 ? 'GP2 Series' : y >= 1985 ? 'Formule 3000' : 'Formule 2', cost: [2000000, 3000000], from: 1948, field: 22, races: 14, age: [18, 24] },
  { id: 'f1', lvl: 5, n: y => y >= 1950 ? 'Formule 1' : 'Grands Prix', cost: [0, 0], from: 1906, field: 22, races: 24, age: [19, 40] }
];
const MOTOR_TEAMS = { f2: ['Prema', 'ART Grand Prix', 'Campos Racing', 'Hitech', 'MP Motorsport', 'DAMS', 'Rodin Motorsport', 'Invicta Racing', 'Trident', 'Van Amersfoort Racing', 'AIX Racing'], f3: ['Prema', 'ART Grand Prix', 'Campos Racing', 'Hitech', 'MP Motorsport', 'Trident', 'Van Amersfoort Racing', 'Jenzer Motorsport', 'Rodin Motorsport'],
  freca: ['R-ace GP', 'ART Grand Prix', 'Prema', 'MP Motorsport', 'Van Amersfoort Racing', 'KIC Motorsport'], f4: ['FFSA Academy', 'Prema', 'R-ace GP', 'US Racing', 'Van Amersfoort Racing'], kart: ['Club de karting du coin', 'Sodikart', 'CRG', 'Tony Kart', 'Birel ART'] };
const F1_TEAMS = {
  1950: [['Alfa Romeo', 3], ['Ferrari', 3], ['Maserati', 2], ['Talbot-Lago', 1], ['Gordini', 1]],
  1960: [['Ferrari', 3], ['Lotus', 3], ['Cooper', 2], ['BRM', 2], ['Brabham', 2], ['Matra', 2]],
  1975: [['Ferrari', 3], ['McLaren', 3], ['Lotus', 3], ['Tyrrell', 2], ['Brabham', 2], ['Ligier', 2], ['Renault', 2]],
  1990: [['McLaren', 3], ['Williams', 3], ['Ferrari', 3], ['Benetton', 2], ['Ligier', 1], ['Tyrrell', 1], ['Jordan', 2], ['Prost', 1]],
  2005: [['Ferrari', 3], ['Renault', 3], ['McLaren', 3], ['Williams', 2], ['BMW Sauber', 2], ['Toyota', 2], ['Red Bull', 2], ['Honda', 1]],
  2014: [['Mercedes', 3], ['Red Bull', 3], ['Ferrari', 3], ['Williams', 2], ['McLaren', 2], ['Force India', 2], ['Renault', 2], ['Toro Rosso', 1], ['Sauber', 1], ['Haas', 1]],
  2026: [['McLaren', 3], ['Mercedes', 3], ['Red Bull', 3], ['Ferrari', 3], ['Williams', 2], ['Aston Martin', 2], ['Alpine', 2], ['Racing Bulls', 2], ['Haas', 1], ['Audi', 1], ['Cadillac', 1]]
};
const ACADEMIES = [['Red Bull Junior Team', 2001, 3], ['Ferrari Driver Academy', 2009, 3], ['Mercedes Junior Programme', 2016, 3], ['McLaren Driver Development', 1998, 3], [y => y >= 2021 ? 'Alpine Academy' : 'Renault Sport Academy', 2002, 2], ['Williams Driver Academy', 2018, 2], ['Aston Martin Driver Development', 2021, 2], ['Filière Elf', 1971, 2]];
const motorPts = (y = yearNow()) => y >= 2010 ? [25, 18, 15, 12, 10, 8, 6, 4, 2, 1] : y >= 2003 ? [10, 8, 6, 5, 4, 3, 2, 1] : y >= 1991 ? [10, 6, 4, 3, 2, 1] : y >= 1961 ? [9, 6, 4, 3, 2, 1] : [8, 6, 4, 3, 2];
const f1Races = (y = yearNow()) => y >= 2023 ? 24 : y >= 2010 ? 19 : y >= 1990 ? 16 : y >= 1970 ? 13 : y >= 1950 ? 8 : 5;

/* --- Cyclisme : équipes selon l'époque --- */
const VELO_TEAMS = {
  1903: [['Peugeot', 2], ['Alcyon', 2], ['La Française', 1], ['Automoto', 1]],
  1950: [['Équipe de France (Tour par équipes nationales)', 2], ['Saint-Raphaël', 2], ['Mercier-BP', 2], ['Peugeot', 2], ['Helyett', 1]],
  1970: [['Molteni', 2], ['Gitane', 2], ['Peugeot', 2], ['Bic', 2], ['Mercier', 1]],
  1980: [['Renault-Elf', 2], ['La Vie Claire', 2], ['Système U', 2], ['Panasonic', 2], ['PDM', 1], ['Peugeot', 1]],
  1992: [['Banesto', 2], ['ONCE', 2], ['Festina', 2], ['Telekom', 2], ['Cofidis', 1], ['Mapei', 2], ['Française des Jeux', 1], ['Castorama', 1]],
  2005: [['T-Mobile', 2], ['CSC', 2], ['Rabobank', 2], ['AG2R Prévoyance', 1], ['Cofidis', 1], ['Française des Jeux', 1], ['Astana', 2], ['Bouygues Telecom', 1]],
  2012: [['Team Sky', 2], ['Movistar', 2], ['Omega Pharma-Quick-Step', 2], ['BMC', 2], ['Astana', 2], ['AG2R La Mondiale', 2], ['FDJ', 2], ['Lotto', 2], ['Cofidis', 1], ['Europcar', 1]],
  2025: [['UAE Team Emirates XRG', 2], ['Visma-Lease a Bike', 2], ['Soudal Quick-Step', 2], ['Red Bull-Bora-hansgrohe', 2], ['Lidl-Trek', 2], ['INEOS Grenadiers', 2], ['Decathlon CMA CGM', 2], ['Groupama-FDJ', 2], ['EF Education-EasyPost', 2], ['Alpecin', 2], ['Bahrain Victorious', 2], ['Movistar', 2], ['Jayco AlUla', 2], ['Picnic PostNL', 2], ['Lotto', 2], ['Cofidis', 1], ['TotalEnergies', 1], ['Tudor', 1], ['Q36.5', 1], ['Uno-X', 1]]
};
const VELO_TEAMS_F = [['FDJ-Suez', 2], ['SD Worx-Protime', 2], ['Lidl-Trek', 2], ['Canyon//SRAM', 2], ['Visma-Lease a Bike', 2], ['Movistar', 2], ['Arkéa-B&B Hotels', 1], ['St Michel-Préférence Home', 1]];
const VELO_TIERS = [
  { n: 'Club amateur (U23 / DN)', lvl: 0, sal: [0, 2000, 8000], need: 46 },
  { n: y => y >= 2005 ? 'Équipe continentale' : 'Équipe pro de troisième division', lvl: 1, sal: [4000, 12000, 25000], need: 56 },
  { n: y => y >= 2020 ? 'ProTeam' : y >= 2005 ? 'Pro Continentale' : 'Équipe pro de deuxième division', lvl: 2, sal: [36000, 60000, 300000], need: 66 },
  { n: y => y >= 2011 ? 'UCI WorldTour' : y >= 2005 ? 'ProTour' : 'Équipe pro de première division', lvl: 3, sal: [44150, 216000, 8000000], need: 74 }
];
const VELO_TIERS_F = [
  { n: 'Club amateur', lvl: 0, sal: [0, 0, 3000], need: 46 }, { n: 'Équipe continentale', lvl: 1, sal: [0, 8000, 20000], need: 56 },
  { n: 'Women\'s ProTeam', lvl: 2, sal: [22000, 30000, 60000], need: 64 }, { n: 'Women\'s WorldTour', lvl: 3, sal: [38000, 60000, 500000], need: 72 }
];
const tourYear = (y = yearNow()) => y >= 1903 && !(y >= 1915 && y <= 1918) && !(y >= 1940 && y <= 1946);

/* --- Athlétisme : disciplines et chronos (le pire réaliste, le meilleur théorique, le record du monde) --- */
const ATHLE = [
  { id: '100', n: '100 m', unit: 's', M: [12.4, 9.52, 9.58], F: [13.9, 10.42, 10.49], spec: 'Sprinteur' },
  { id: '400', n: '400 m', unit: 's', M: [58, 42.9, 43.03], F: [66, 47.4, 47.6], spec: 'Sprinteur long' },
  { id: '1500', n: '1 500 m', unit: 's', M: [290, 205, 206.0], F: [340, 228.5, 229.04], spec: 'Demi-fondeur' },
  { id: 'mara', n: 'Marathon', unit: 's', M: [12600, 7180, 7235], F: [14400, 7760, 7796], spec: 'Marathonien' },
  { id: 'long', n: 'Saut en longueur', unit: 'm', M: [5.4, 9.0, 8.95], F: [4.6, 7.58, 7.52], spec: 'Sauteur' },
  { id: 'poids', n: 'Lancer du poids', unit: 'm', M: [10.5, 23.7, 23.56], F: [9.5, 22.8, 22.63], spec: 'Lanceur' }
];
const ATHLE_TIERS = [
  { n: 'Club', lvl: 0, need: 0, deal: [0, 0] }, { n: 'Élite nationale', lvl: 1, need: 62, deal: [0, 6000] }, { n: 'International', lvl: 2, need: 74, deal: [6000, 40000] },
  { n: y => y >= 2010 ? 'Diamond League' : y >= 1998 ? 'Golden League' : 'Grands meetings internationaux', lvl: 3, need: 84, deal: [40000, 300000] }, { n: 'Star mondiale', lvl: 4, need: 93, deal: [300000, 8000000] }
];
const olympicYear = (y = yearNow()) => y >= 1896 && y % 4 === 0 && ![1916, 1940, 1944].includes(y) || y === 2021;
const olympicCity = y => ({ 1896: 'Athènes', 1900: 'Paris', 1904: 'Saint-Louis', 1908: 'Londres', 1912: 'Stockholm', 1920: 'Anvers', 1924: 'Paris', 1928: 'Amsterdam', 1932: 'Los Angeles', 1936: 'Berlin', 1948: 'Londres', 1952: 'Helsinki', 1956: 'Melbourne', 1960: 'Rome', 1964: 'Tokyo', 1968: 'Mexico', 1972: 'Munich', 1976: 'Montréal', 1980: 'Moscou', 1984: 'Los Angeles', 1988: 'Séoul', 1992: 'Barcelone', 1996: 'Atlanta', 2000: 'Sydney', 2004: 'Athènes', 2008: 'Pékin', 2012: 'Londres', 2016: 'Rio', 2021: 'Tokyo', 2024: 'Paris', 2028: 'Los Angeles', 2032: 'Brisbane' }[y] || `${y}`);

/* --- Palmarès réels de la France (si tu es sélectionné·e cette année-là, tu vis l'histoire) --- */
const NAT_HISTORY = {
  foot: { M: { 1958: 'Troisième de la Coupe du monde', 1982: 'Demi-finale de la Coupe du monde', 1984: 'Champion d\'Europe', 1986: 'Troisième de la Coupe du monde', 1998: 'Champion du monde', 2000: 'Champion d\'Europe', 2006: 'Finaliste de la Coupe du monde', 2016: 'Finaliste de l\'Euro', 2018: 'Champion du monde', 2022: 'Finaliste de la Coupe du monde' } },
  rugby: { M: { 1968: 'Grand Chelem dans le Tournoi', 1977: 'Grand Chelem dans le Tournoi', 1981: 'Grand Chelem dans le Tournoi', 1987: 'Finaliste de la Coupe du monde', 1997: 'Grand Chelem dans le Tournoi', 1998: 'Grand Chelem dans le Tournoi', 1999: 'Finaliste de la Coupe du monde', 2002: 'Grand Chelem dans le Tournoi', 2004: 'Grand Chelem dans le Tournoi', 2010: 'Grand Chelem dans le Tournoi', 2011: 'Finaliste de la Coupe du monde', 2022: 'Grand Chelem dans le Tournoi', 2025: 'Vainqueur du Tournoi des Six Nations' } },
  hand: { M: { 1995: 'Champion du monde', 2001: 'Champion du monde', 2006: 'Champion d\'Europe', 2008: 'Champion olympique', 2009: 'Champion du monde', 2010: 'Champion d\'Europe', 2011: 'Champion du monde', 2012: 'Champion olympique', 2014: 'Champion d\'Europe', 2015: 'Champion du monde', 2017: 'Champion du monde', 2021: 'Champion olympique', 2024: 'Champion d\'Europe' },
    F: { 2003: 'Championne du monde', 2017: 'Championne du monde', 2018: 'Championne d\'Europe', 2021: 'Championne olympique', 2023: 'Championne du monde', 2024: 'Vice-championne olympique' } },
  basket: { M: { 2000: 'Médaille d\'argent olympique', 2013: 'Champion d\'Europe', 2021: 'Médaille d\'argent olympique', 2024: 'Médaille d\'argent olympique' }, F: { 2001: 'Championne d\'Europe', 2009: 'Championne d\'Europe', 2012: 'Médaille d\'argent olympique' } }
};
const bigTournament = (id, y = yearNow()) => {
  if (id === 'foot') return y >= 1930 && y % 4 === 2 && y !== 1942 && y !== 1946 ? 'la Coupe du monde' : y >= 1960 && y % 4 === 0 ? 'l\'Euro' : null;
  if (id === 'rugby') return y >= 1987 && y % 4 === 3 ? 'la Coupe du monde' : y >= 1910 && !(y >= 1915 && y <= 1919) && !(y >= 1940 && y <= 1946) ? (y >= 2000 ? 'le Tournoi des Six Nations' : 'le Tournoi des Cinq Nations') : null;
  if (id === 'hand' || id === 'basket') return olympicYear(y) ? `les Jeux olympiques de ${olympicCity(y)}` : y % 2 === 1 ? 'le Championnat du monde' : 'le Championnat d\'Europe';
  return null;
};
const AWARDS = {
  foot: { n: 'Ballon d\'Or', from: 1956, fromF: 2018, lvl: 4, lvlF: 2, need: 93 },
  basket: { n: 'MVP de la NBA', from: 1956, lvl: 3, need: 94, nF: 'MVP de la WNBA', fromF: 1997, lvlF: 3 },
  rugby: { n: 'Meilleur joueur du monde World Rugby', from: 2001, lvl: 2, need: 93 },
  hand: { n: 'Meilleur joueur du monde IHF', from: 1988, lvl: 2, need: 93 }
};
const INJ = {
  team: [['élongation des ischios', 1, 2], ['entorse de la cheville', 1, 2], ['rupture des ligaments croisés', 7, 10], ['fracture du péroné', 3, 5], ['pubalgie', 2, 4], ['déchirure du mollet', 1, 2]],
  rugby: [['commotion cérébrale (protocole HIA)', 1, 3], ['luxation de l\'épaule', 2, 4], ['rupture des ligaments croisés', 7, 10], ['fracture de la mâchoire', 1, 2], ['entorse du genou', 1, 3]],
  basket: [['entorse de la cheville', 1, 2], ['rupture du tendon d\'Achille', 9, 12], ['fracture de fatigue au pied', 2, 4], ['entorse du genou', 1, 3]],
  tennis: [['tendinite du poignet', 1, 3], ['déchirure abdominale', 1, 2], ['blessure à l\'épaule', 2, 6], ['hernie discale', 3, 6]],
  combat: [['fracture de la main', 2, 3], ['arcade ouverte', 1, 1], ['commotion après un KO', 1, 3], ['côtes fêlées', 1, 2]],
  cycling: [['fracture de la clavicule', 1, 2], ['fracture du bassin', 3, 5], ['commotion après une chute', 1, 2], ['brûlures de bitume sur tout le flanc', 1, 1]],
  athletics: [['claquage', 1, 2], ['fracture de fatigue', 2, 4], ['tendinite d\'Achille', 2, 5]],
  motor: [['fracture du poignet après un crash', 1, 3], ['commotion après un crash', 1, 2], ['vertèbre tassée', 2, 4]],
  arena: [['coup de glaive au bras', 1, 3], ['coup de trident dans la cuisse', 2, 4]],
  chariot: [['naufragium : jambes brisées sous le char', 4, 10], ['épaule démise dans un virage', 2, 3]],
  joust: [['coup de lance qui a enfoncé ton armure', 1, 3], ['chute de cheval en armure', 2, 4]],
  olympic: [['épaule démise', 1, 3], ['nez cassé au pugilat', 1, 2]]
};
