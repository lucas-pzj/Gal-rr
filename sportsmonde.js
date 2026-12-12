/* ===== GALÈRE v5.57 — les sports adaptés au pays : vrais championnats (D1, D2, D3) de foot, basket, rugby et handball
   pour une trentaine de pays, coupes nationales, coupes continentales des clubs (Europe, Amérique du Sud, CONCACAF,
   Afrique, Asie) et compétitions de sélections selon le continent (Euro, Copa América, CAN, Coupe d'Asie, Gold Cup…). ===== */

/* ---------- Confédérations ---------- */
const CONF_OF = (() => { const m = {}; const set = (k, s) => s.split(' ').forEach(c => m[c] = k);
  set('CONMEBOL', 'BR AR UY CO CL PE EC PY VE BO');
  set('CONCACAF', 'US MX CA CR PA HN GT SV NI JM HT TT CU DO BZ BS BB');
  set('CAF', 'MA DZ TN EG LY SN CI CM NG GH ML BF GN ZA ZW KE ET TZ CD CG GA BJ TG SL LR MR NE TD SD AO ZM MW MZ MG RW UG CV GM BI SO DJ ER NA BW LS SZ CF GQ ST SS KM MU SC');
  set('AFC', 'JP KR KP CN SA QA AE IR IQ KW BH OM JO LB SY PS YE IN PK BD TH VN ID MY SG PH AU UZ KZ KG TJ TM AF NP LK MM KH LA BN MN TW MV BT TL');
  set('OFC', 'NZ FJ PG SB VU WS TO');
  return m; })();
const confOf = cc => CONF_OF[cc] || 'UEFA';

/* ---------- Football : championnats par pays ---------- */
/* d1/d2/d3 : noms (fonction de l'année possible) ; top : grands clubs ; c1/c2/c3 : clubs ; q : niveau de salaire (France = 1) ; big : les grands clubs forment un palier à part ; cup : coupe nationale */
const FL = {
  GB: { d1: y => y >= 1992 ? 'Premier League' : 'First Division', d2: y => y >= 2004 ? 'Championship' : y >= 1992 ? 'First Division' : 'Second Division', d3: y => y >= 2004 ? 'League One' : 'Third Division', q: 1.8, big: 1, cup: 'la FA Cup', cupFrom: 1872,
    top: ['Manchester City', 'Liverpool', 'Arsenal', 'Manchester United', 'Chelsea', 'Tottenham'], c1: ['Newcastle United', 'Aston Villa', 'Brighton', 'West Ham', 'Everton', 'Crystal Palace', 'Wolverhampton', 'Fulham', 'Brentford', 'Nottingham Forest', 'Bournemouth'],
    c2: ['Leeds United', 'Sunderland', 'Leicester City', 'Southampton', 'Norwich City', 'West Bromwich', 'Middlesbrough', 'Sheffield United', 'Burnley', 'Stoke City'], c3: ['Wigan Athletic', 'Bolton Wanderers', 'Charlton Athletic', 'Reading', 'Barnsley', 'Peterborough United', 'Huddersfield Town', 'Blackpool'],
    f1: y => y >= 2011 ? 'Women\'s Super League' : 'FA Women\'s Premier League' },
  ES: { d1: y => y >= 2016 ? 'LaLiga' : 'Primera División', d2: y => y >= 2016 ? 'LaLiga Hypermotion' : 'Segunda División', d3: y => y >= 2021 ? 'Primera Federación' : 'Segunda División B', q: 1.3, big: 1, cup: 'la Copa del Rey', cupFrom: 1903,
    top: ['Real Madrid', 'FC Barcelone', 'Atlético de Madrid'], c1: ['Séville FC', 'Real Betis', 'Real Sociedad', 'Athletic Bilbao', 'Villarreal', 'Valence CF', 'Celta Vigo', 'Getafe', 'Osasuna', 'RCD Majorque'],
    c2: ['Real Saragosse', 'Sporting Gijón', 'Racing Santander', 'Deportivo La Corogne', 'Málaga CF', 'Grenade CF', 'Levante UD', 'Elche CF'], c3: ['Recreativo Huelva', 'Hércules Alicante', 'CD Lugo', 'Cultural Leonesa', 'SD Ponferradina', 'Real Murcia'],
    f1: y => y >= 2022 ? 'Liga F' : 'Primera División féminine' },
  IT: { d1: 'Serie A', d2: 'Serie B', d3: y => y >= 2014 ? 'Serie C' : 'Lega Pro', q: 1.2, big: 1, cup: 'la Coppa Italia', cupFrom: 1922,
    top: ['Inter Milan', 'AC Milan', 'Juventus', 'SSC Naples'], c1: ['AS Rome', 'Lazio Rome', 'Atalanta', 'Fiorentina', 'Bologne FC', 'Torino FC', 'Udinese', 'Genoa CFC', 'Cagliari'],
    c2: ['Sampdoria', 'Palerme', 'SSC Bari', 'Brescia', 'US Cremonese', 'Spezia', 'Pise SC', 'Frosinone'], c3: ['Pescara', 'Triestina', 'Vicenza', 'Calcio Padoue', 'Avellino', 'Catane'], f1: 'Serie A féminine' },
  DE: { d1: y => y >= 1963 ? 'Bundesliga' : 'Oberliga', d2: y => y >= 1974 ? '2. Bundesliga' : 'Regionalliga', d3: y => y >= 2008 ? '3. Liga' : 'Regionalliga', q: 1.3, big: 1, cup: 'la DFB-Pokal', cupFrom: 1935,
    top: ['Bayern Munich', 'Borussia Dortmund', 'Bayer Leverkusen', 'RB Leipzig'], c1: ['Eintracht Francfort', 'VfB Stuttgart', 'SC Fribourg', 'Borussia Mönchengladbach', 'VfL Wolfsburg', 'Werder Brême', 'Union Berlin', 'FSV Mayence', 'TSG Hoffenheim', 'FC Augsbourg'],
    c2: ['Hambourg SV', 'Schalke 04', 'Hertha Berlin', 'FC Cologne', 'Hanovre 96', 'Fortuna Düsseldorf', 'FC Kaiserslautern', '1. FC Nuremberg'], c3: ['Dynamo Dresde', 'TSV 1860 Munich', 'Hansa Rostock', 'Arminia Bielefeld', 'Energie Cottbus', 'FC Sarrebruck'], f1: 'Frauen-Bundesliga' },
  PT: { d1: y => y >= 2020 ? 'Liga Portugal' : 'Primeira Liga', d2: y => y >= 2020 ? 'Liga Portugal 2' : 'Segunda Liga', d3: y => y >= 2021 ? 'Liga 3' : 'Segunda Divisão', q: .5, cup: 'la Taça de Portugal', cupFrom: 1938,
    top: ['Benfica', 'FC Porto', 'Sporting CP'], c1: ['SC Braga', 'Vitória Guimarães', 'Boavista', 'Rio Ave', 'Moreirense', 'Famalicão', 'Gil Vicente', 'Estoril Praia'], c2: ['Académica de Coimbra', 'CS Marítimo', 'Belenenses', 'Paços de Ferreira', 'Leixões', 'Feirense'], c3: ['União de Leiria', 'Varzim', 'Sporting Covilhã', 'Oliveirense'] },
  NL: { d1: 'Eredivisie', d2: 'Eerste Divisie', d3: 'Tweede Divisie', q: .55, cup: 'la Coupe des Pays-Bas', cupFrom: 1899,
    top: ['Ajax Amsterdam', 'PSV Eindhoven', 'Feyenoord'], c1: ['AZ Alkmaar', 'FC Twente', 'FC Utrecht', 'SC Heerenveen', 'Sparta Rotterdam', 'NEC Nimègue', 'Go Ahead Eagles'], c2: ['Vitesse Arnhem', 'Willem II', 'Roda JC', 'NAC Breda', 'ADO La Haye', 'FC Den Bosch'], c3: ['VV Katwijk', 'Spakenburg', 'Quick Boys', 'Rijnsburgse Boys'] },
  BE: { d1: y => y >= 2016 ? 'Jupiler Pro League' : 'Division 1', d2: y => y >= 2022 ? 'Challenger Pro League' : 'Division 2', d3: y => y >= 2016 ? 'Nationale 1' : 'Division 3', q: .45, cup: 'la Coupe de Belgique', cupFrom: 1912,
    top: ['Club Bruges', 'RSC Anderlecht', 'Standard de Liège', 'Union Saint-Gilloise', 'KRC Genk'], c1: ['La Gantoise', 'Royal Antwerp', 'Sporting Charleroi', 'KV Malines', 'Cercle Bruges', 'OH Louvain', 'KVC Westerlo'], c2: ['Lommel SK', 'SK Beveren', 'RWDM', 'Lierse', 'RFC Seraing', 'KAS Eupen'], c3: ['RFC Liège', 'AFC Tubize', 'Olympic Charleroi', 'RAEC Mons'] },
  BR: { d1: y => y >= 1971 ? 'Brasileirão Série A' : 'Championnat d\'État', d2: 'Brasileirão Série B', d3: 'Brasileirão Série C', q: .35, cup: 'la Coupe du Brésil', cupFrom: 1989,
    top: ['Flamengo', 'Palmeiras', 'Corinthians', 'São Paulo FC'], c1: ['Santos FC', 'Fluminense', 'Grêmio', 'Internacional', 'Atlético Mineiro', 'Cruzeiro', 'Botafogo', 'Vasco da Gama', 'EC Bahia', 'Fortaleza'], c2: ['Sport Recife', 'Coritiba', 'Goiás', 'Ceará', 'EC Vitória', 'Ponte Preta', 'Guarani', 'Avaí'], c3: ['Náutico', 'Santa Cruz', 'Paysandu', 'Clube do Remo', 'Figueirense', 'ABC Natal'],
    f1: 'Brasileirão féminin' },
  AR: { d1: y => y >= 2020 ? 'Liga Profesional' : 'Primera División', d2: y => y >= 2019 ? 'Primera Nacional' : 'Primera B Nacional', d3: 'Primera B', q: .25, cup: 'la Copa Argentina', cupFrom: 2011,
    top: ['Boca Juniors', 'River Plate', 'Racing Club', 'Independiente', 'San Lorenzo'], c1: ['Estudiantes de La Plata', 'Vélez Sarsfield', 'Rosario Central', 'Newell\'s Old Boys', 'Lanús', 'Talleres', 'Huracán', 'Argentinos Juniors'], c2: ['Ferro Carril Oeste', 'Quilmes', 'Chacarita Juniors', 'All Boys', 'Almirante Brown', 'Colón'], c3: ['Club Atlanta', 'Deportivo Morón', 'Tristán Suárez', 'Los Andes'] },
  US: { d1: y => y >= 1996 ? 'MLS' : y >= 1968 ? 'NASL' : 'American Soccer League', d2: y => y >= 2011 ? 'USL Championship' : 'A-League', d3: y => y >= 2019 ? 'USL League One' : 'USL Second Division', q: .7, cup: 'l\'US Open Cup', cupFrom: 1914,
    old: y => y < 1996, oldTop: ['New York Cosmos', 'Tampa Bay Rowdies', 'Chicago Sting', 'Seattle Sounders'], oldC1: ['Fort Lauderdale Strikers', 'Vancouver Whitecaps', 'San Jose Earthquakes', 'Minnesota Kicks', 'Portland Timbers', 'Los Angeles Aztecs'],
    top: ['LA Galaxy', 'Inter Miami', 'Seattle Sounders', 'LAFC'], c1: ['Atlanta United', 'New York Red Bulls', 'Portland Timbers', 'Columbus Crew', 'Philadelphia Union', 'FC Cincinnati', 'New York City FC', 'Austin FC', 'Nashville SC'], c2: ['Louisville City', 'Sacramento Republic', 'Tampa Bay Rowdies', 'Phoenix Rising', 'Pittsburgh Riverhounds'], c3: ['Greenville Triumph', 'Richmond Kickers', 'Chattanooga Red Wolves', 'Union Omaha'],
    f1: y => y >= 2013 ? 'NWSL' : 'WPS' },
  MX: { d1: y => y >= 2012 ? 'Liga MX' : 'Primera División', d2: y => y >= 2020 ? 'Liga de Expansión MX' : 'Ascenso MX', d3: 'Liga Premier', q: .45, cup: 'la Copa MX', cupFrom: 1907,
    top: ['Club América', 'Chivas Guadalajara', 'Cruz Azul', 'Tigres UANL', 'CF Monterrey'], c1: ['Pumas UNAM', 'Deportivo Toluca', 'Santos Laguna', 'Club León', 'CF Pachuca', 'Atlas FC', 'Club Necaxa'], c2: ['Atlante', 'Celaya FC', 'Leones Negros', 'CD Tepatitlán', 'Mineros de Zacatecas'], c3: ['Club Irapuato', 'Cimarrones de Sonora', 'Tlaxcala FC'] },
  MA: { d1: y => y >= 2011 ? 'Botola Pro' : 'Championnat du Maroc', d2: 'Botola 2', d3: 'Division nationale amateur', q: .12, cup: 'la Coupe du Trône', cupFrom: 1957,
    top: ['Wydad Casablanca', 'Raja Casablanca', 'AS FAR', 'RS Berkane'], c1: ['FUS Rabat', 'Maghreb de Fès', 'Hassania Agadir', 'Difaâ El Jadida', 'Moghreb Tétouan', 'Olympique de Safi', 'Ittihad Tanger'], c2: ['Kawkab Marrakech', 'Raja Béni Mellal', 'Chabab Mohammédia', 'Mouloudia d\'Oujda', 'Wydad de Fès'], c3: ['Rachad Bernoussi', 'Union Touarga', 'Stade marocain'] },
  DZ: { d1: 'Ligue 1 Mobilis', d2: 'Ligue 2', d3: 'Division Amateur', q: .1, cup: 'la Coupe d\'Algérie', cupFrom: 1963,
    top: ['MC Alger', 'USM Alger', 'JS Kabylie', 'CR Belouizdad', 'ES Sétif'], c1: ['MC Oran', 'CS Constantine', 'Paradou AC', 'JS Saoura', 'ASO Chlef', 'USM Khenchela'], c2: ['USM Annaba', 'NA Hussein Dey', 'WA Tlemcen', 'RC Kouba', 'MC El Eulma'], c3: ['USM Blida', 'JSM Béjaïa', 'MO Béjaïa'] },
  TN: { d1: 'Ligue professionnelle 1', d2: 'Ligue professionnelle 2', d3: 'Ligue 3', q: .1, cup: 'la Coupe de Tunisie', cupFrom: 1956,
    top: ['Espérance de Tunis', 'Club africain', 'Étoile du Sahel', 'CS Sfaxien'], c1: ['US Monastir', 'Stade tunisien', 'CA Bizertin', 'US Ben Guerdane', 'Olympique de Béja'], c2: ['AS Marsa', 'ES Métlaoui', 'Stade gabésien', 'JS Kairouan'], c3: ['AS Kasserine', 'CS Korba'] },
  EG: { d1: 'Egyptian Premier League', d2: 'Second Division', d3: 'Third Division', q: .2, cup: 'la Coupe d\'Égypte', cupFrom: 1921,
    top: ['Al Ahly', 'Zamalek', 'Pyramids FC'], c1: ['Ismaily SC', 'Al Masry', 'ENPPI', 'Smouha', 'Al Ittihad Alexandrie', 'Future FC'], c2: ['El Mansoura', 'Tala\'ea El Gaish', 'Haras El Hodoud', 'Aswan SC'], c3: ['Kafr El Sheikh', 'Sohag FC'] },
  SN: { d1: 'Ligue 1 sénégalaise', d2: 'Ligue 2 sénégalaise', d3: 'National 1', q: .04, cup: 'la Coupe du Sénégal', cupFrom: 1961,
    top: ['ASC Jaraaf', 'Génération Foot', 'Teungueth FC', 'AS Pikine'], c1: ['Casa Sports', 'US Gorée', 'Diambars FC', 'AS Douanes', 'ASC Linguère'], c2: ['Stade de Mbour', 'Ndiambour', 'US Ouakam', 'Sonacos'], c3: ['ASC HLM', 'Guédiawaye FC'] },
  CI: { d1: 'Ligue 1 ivoirienne', d2: 'Ligue 2 ivoirienne', d3: 'Division régionale', q: .05, cup: 'la Coupe de Côte d\'Ivoire', cupFrom: 1960,
    top: ['ASEC Mimosas', 'Africa Sports', 'Stade d\'Abidjan', 'SC Gagnoa'], c1: ['SOA', 'Séwé Sport', 'AFAD Djékanou', 'Racing Club Abidjan', 'FC San Pedro'], c2: ['USC Bassam', 'ES Bingerville', 'Denguélé Sport', 'Mouna FC'], c3: ['CO Korhogo', 'Moossou FC'] },
  CM: { d1: 'Elite One', d2: 'Elite Two', d3: 'Division régionale', q: .04, cup: 'la Coupe du Cameroun', cupFrom: 1956,
    top: ['Coton Sport', 'Canon Yaoundé', 'Tonnerre Yaoundé', 'Union Douala'], c1: ['Fovu Baham', 'Bamboutos', 'PWD Bamenda', 'Colombe du Dja', 'Aigle Royal'], c2: ['Racing Bafoussam', 'Panthère du Ndé', 'Stade renard'], c3: ['Dynamo Douala', 'Unisport Bafang'] },
  JP: { d1: y => y >= 1993 ? 'J1 League' : 'Japan Soccer League', d2: y => y >= 1999 ? 'J2 League' : 'JSL Division 2', d3: y => y >= 2014 ? 'J3 League' : 'Japan Football League', q: .45, cup: 'la Coupe de l\'Empereur', cupFrom: 1921,
    top: ['Vissel Kobe', 'Kawasaki Frontale', 'Yokohama F. Marinos', 'Urawa Red Diamonds', 'Kashima Antlers'], c1: ['Gamba Osaka', 'Cerezo Osaka', 'Nagoya Grampus', 'FC Tokyo', 'Sanfrecce Hiroshima', 'Kashiwa Reysol'], c2: ['Shimizu S-Pulse', 'Júbilo Iwata', 'JEF United Chiba', 'V-Varen Nagasaki', 'Vegalta Sendai'], c3: ['Matsumoto Yamaga', 'Giravanz Kitakyushu', 'FC Gifu'],
    f1: y => y >= 2021 ? 'WE League' : 'Nadeshiko League' },
  KR: { d1: y => y >= 2013 ? 'K League 1' : 'K League', d2: 'K League 2', d3: 'K3 League', q: .35, cup: 'la Coupe de Corée', cupFrom: 1996,
    top: ['Ulsan HD', 'Jeonbuk Hyundai Motors', 'Pohang Steelers', 'FC Séoul'], c1: ['Suwon FC', 'Daegu FC', 'Incheon United', 'Gangwon FC', 'Gwangju FC'], c2: ['Suwon Samsung Bluewings', 'Busan IPark', 'Seoul E-Land', 'Bucheon FC'], c3: ['Gimhae FC', 'Gyeongju KHNP'] },
  SA: { d1: y => y >= 2008 ? 'Saudi Pro League' : 'Premier League saoudienne', d2: 'First Division League', d3: 'Second Division', q: y => y >= 2023 ? 1.3 : .35, big: y => y >= 2023, cup: 'la Coupe du Roi', cupFrom: 1957,
    top: ['Al-Hilal', 'Al-Nassr', 'Al-Ittihad', 'Al-Ahli'], c1: ['Al-Shabab', 'Al-Ettifaq', 'Al-Taawoun', 'Al-Fateh', 'Damac FC', 'Al-Qadsiah'], c2: ['Al-Faisaly', 'Al-Wehda', 'Al-Hazem', 'Al-Batin'], c3: ['Al-Kawkab', 'Hajer Club'] },
  QA: { d1: 'Qatar Stars League', d2: 'Qatari Second Division', d3: 'Qatari Second Division', q: .6, cup: 'la Coupe de l\'Émir', cupFrom: 1973,
    top: ['Al-Sadd', 'Al-Duhail', 'Al-Rayyan', 'Al-Gharafa'], c1: ['Al-Arabi', 'Qatar SC', 'Al-Wakrah', 'Umm Salal', 'Al-Ahli Doha'], c2: ['Al-Shamal', 'Muaither', 'Al-Markhiya', 'Lusail SC'], c3: ['Al-Bidda', 'Mesaimeer'] },
  TR: { d1: y => y >= 2001 ? 'Süper Lig' : '1. Lig', d2: y => y >= 2001 ? '1. Lig' : '2. Lig', d3: '2. Lig', q: .55, cup: 'la Coupe de Turquie', cupFrom: 1962,
    top: ['Galatasaray', 'Fenerbahçe', 'Beşiktaş', 'Trabzonspor'], c1: ['İstanbul Başakşehir', 'Samsunspor', 'Kasımpaşa', 'Antalyaspor', 'Konyaspor', 'Sivasspor', 'Alanyaspor'], c2: ['Kocaelispor', 'Bandırmaspor', 'Erzurumspor', 'Gençlerbirliği', 'Ankaragücü'], c3: ['Bursaspor', 'Denizlispor', 'Altay SK'] }
};
const fv2 = (x, y = yearNow()) => typeof x === 'function' ? x(y) : x;
const FOOT_BASE = [[24000, 42000, 90000], [48000, 165000, 900000], [120000, 600000, 6000000], [600000, 3000000, 15000000], [3000000, 10000000, 30000000]];
const scl = (a, q) => a.map(v => Math.round(v * q / 100) * 100);
function footTiers(cc, g) {
  const L0 = FL[cc], L = L0.old && L0.old(yearNow()) ? Object.assign({}, L0, { top: L0.oldTop, c1: L0.oldC1 }) : L0, y = yearNow(), q = fv2(L.q), big = !!fv2(L.big), ft = SP.foot.tiers;
  if (g === 'F') {
    const f1 = L.f1 ? fv2(L.f1) : `Première division féminine (${countryName(cc)})`, top = ft.F[ft.F.length - 1];
    return [T({ n: `Deuxième division féminine (${countryName(cc)})`, lvl: 0, need: 44, sal: scl([3000, 9000, 21000], Math.max(.3, q)), clubs: () => L.c2.concat(L.c1).slice(0, 8), from: 1980 }),
      T({ n: f1, lvl: 1, need: 56, sal: scl([21840, 30000, 960000], Math.max(.3, q)), clubs: () => L.top.concat(L.c1).slice(0, 9), from: 1975 }), Object.assign({}, top, { lvl: 2 })];
  }
  const M = ft.M, out = [
    T({ n: fv2(L.d3), lvl: 0, need: 44, sal: scl(FOOT_BASE[0], q), clubs: () => L.c3.length ? L.c3 : L.c2, from: 1920 }),
    T({ n: fv2(L.d2), lvl: 1, need: 54, sal: scl(FOOT_BASE[1], q), clubs: () => L.c2, from: 1920 }),
    T({ n: fv2(L.d1), lvl: 2, need: 64, sal: scl(FOOT_BASE[2], q), clubs: () => big ? L.c1 : L.c1.concat(L.top), from: 1900 })];
  if (big) out.push(T({ n: `${fv2(L.d1)} (grand club)`, lvl: 3, need: 75, sal: scl(FOOT_BASE[3], Math.min(1.5, q)), clubs: () => L.top, from: 1900 }));
  else out.push(Object.assign({}, M.find(t => t.lvl === 3), { lvl: 3 }));
  out.push(Object.assign({}, M.find(t => t.lvl === 4), { lvl: 4 }));
  return out.filter(t => y >= t.from && y <= t.to);
}

/* ---------- Basket, rugby, handball : championnats par pays ---------- */
/* [nom, clubs, niveau de salaire] du plus bas au plus haut ; le palier international du sport (EuroLeague, NBA…) reste au-dessus */
const LG_OTHER = {
  basket: {
    ES: [[y => y >= 2009 ? 'LEB Oro' : 'Liga EBA', ['Real Betis Baloncesto', 'Força Lleida', 'CB Estudiantes', 'Fuenlabrada', 'Palencia'], .6], [y => y >= 1983 ? 'Liga ACB' : 'Liga Nacional', ['Real Madrid', 'FC Barcelone', 'Unicaja Málaga', 'Valencia Basket', 'Baskonia', 'Gran Canaria', 'Joventut Badalona', 'Lenovo Tenerife', 'Casademont Saragosse', 'UCAM Murcie'], 1.3]],
    IT: [['Serie A2', ['Fortitudo Bologne', 'Pallacanestro Cantù', 'Pistoia Basket', 'Rieti'], .5], ['Lega Basket Serie A', ['Olimpia Milan', 'Virtus Bologne', 'Reyer Venise', 'Dinamo Sassari', 'Basket Brescia', 'Derthona Tortona', 'Trente'], 1]],
    DE: [['ProA', ['Rostock Seawolves', 'Gießen 46ers', 'Paderborn Baskets', 'Phoenix Hagen'], .5], ['Basketball Bundesliga', ['Alba Berlin', 'Bayern Munich Basketball', 'ratiopharm Ulm', 'Telekom Baskets Bonn', 'Brose Bamberg', 'Niners Chemnitz'], 1]],
    TR: [['TBL', ['Bursaspor Basketbol', 'Darüşşafaka', 'Galatasaray (réserve)'], .5], ['Basketbol Süper Ligi', ['Fenerbahçe Beko', 'Anadolu Efes', 'Galatasaray', 'Beşiktaş', 'Türk Telekom', 'Pınar Karşıyaka'], 1.2]],
    GR: [['A2 Ethniki', ['Iraklis', 'Ionikos', 'AEK (réserve)'], .3], ['Greek Basket League', ['Olympiacos', 'Panathinaikos', 'AEK Athènes', 'PAOK', 'Aris Salonique', 'Peristeri'], .9]],
    LT: [['NKL', ['Šiauliai', 'Jonava', 'Alytus'], .2], ['LKL', ['Žalgiris Kaunas', 'Rytas Vilnius', 'Lietkabelis', 'Neptūnas Klaipėda'], .6]],
    RS: [['KLS', ['Vojvodina', 'Dynamic', 'Borac Čačak'], .2], ['Ligue adriatique (ABA)', ['Partizan Belgrade', 'Étoile rouge de Belgrade', 'Cedevita Olimpija', 'Budućnost Podgorica', 'Igokea'], .8]],
    US: [[y => y >= 2017 ? 'NBA G League' : 'NBA D-League', ['Long Island Nets', 'South Bay Lakers', 'Westchester Knicks', 'Austin Spurs', 'Santa Cruz Warriors', 'Raptors 905'], .6], ['Championnat européen', ['Real Madrid', 'Fenerbahçe Beko', 'Olympiacos', 'Panathinaikos', 'Anadolu Efes', 'Virtus Bologne'], 1.5]],
    BR: [['Liga Ouro', ['Caxias do Sul', 'Botafogo', 'Basquete Cearense'], .1], ['NBB', ['Flamengo', 'Franca', 'Minas', 'São Paulo FC', 'Corinthians', 'Pinheiros'], .25]],
    AR: [['Liga Argentina', ['Ferro Carril Oeste', 'Estudiantes Concordia', 'Hindú'], .08], ['Liga Nacional de Básquet', ['Quimsa', 'Boca Juniors', 'Instituto', 'San Lorenzo', 'Obras Basket', 'Peñarol Mar del Plata'], .2]],
    AU: [['NBL1', ['Melbourne Tigers', 'Sydney Comets', 'Perth Redbacks'], .2], ['NBL', ['Sydney Kings', 'Melbourne United', 'Perth Wildcats', 'Brisbane Bullets', 'Tasmania JackJumpers', 'New Zealand Breakers'], .7]],
    JP: [['B2 League', ['Kobe Storks', 'Fukushima Firebonds', 'Nagasaki Velca'], .3], ['B.League', ['Alvark Tokyo', 'Chiba Jets', 'Utsunomiya Brex', 'Ryukyu Golden Kings', 'Kawasaki Brave Thunders'], .7]],
    CN: [['NBL chinoise', ['Shaanxi Wolves', 'Hefei Storm'], .3], ['CBA', ['Guangdong Southern Tigers', 'Liaoning Flying Leopards', 'Beijing Ducks', 'Shanghai Sharks', 'Zhejiang Lions'], .9]]
  },
  rugby: {
    GB: [[y => y >= 2018 ? 'RFU Championship' : 'National Division One', ['Ealing Trailfinders', 'Cornish Pirates', 'Coventry', 'Bedford Blues', 'Doncaster Knights'], .4], [y => y >= 1997 ? 'Premiership Rugby' : 'Courage League', ['Saracens', 'Leicester Tigers', 'Bath Rugby', 'Northampton Saints', 'Harlequins', 'Exeter Chiefs', 'Sale Sharks', 'Gloucester Rugby', 'Bristol Bears'], 1.1]],
    IE: [['All-Ireland League', ['Clontarf', 'Terenure College', 'Cork Constitution', 'Lansdowne'], .2], [y => y >= 2021 ? 'United Rugby Championship' : y >= 2001 ? 'Celtic League' : 'Coupe interprovinciale', ['Leinster', 'Munster', 'Ulster', 'Connacht'], 1]],
    IT: [['Serie A Élite', ['Petrarca Padoue', 'Rovigo', 'Valorugby Emilia', 'Fiamme Oro'], .2], [y => y >= 2010 ? 'United Rugby Championship' : 'Super 10', ['Benetton Trévise', 'Zebre Parme'], .7]],
    ZA: [['Currie Cup', ['Griquas', 'Pumas', 'Cheetahs', 'Western Province'], .3], [y => y >= 2021 ? 'United Rugby Championship' : y >= 1996 ? 'Super Rugby' : 'Currie Cup Premier', ['Bulls', 'Stormers', 'Sharks', 'Lions'], .8]],
    NZ: [[y => y >= 2006 ? 'National Provincial Championship' : 'NPC', ['Canterbury', 'Auckland', 'Wellington', 'Taranaki', 'Otago'], .3], [y => y >= 1996 ? 'Super Rugby' : 'NPC Division One', ['Crusaders', 'Blues', 'Chiefs', 'Hurricanes', 'Highlanders'], .9]],
    AU: [['National Rugby Championship', ['Sydney Rays', 'Canberra Vikings', 'Queensland Country'], .2], [y => y >= 1996 ? 'Super Rugby' : 'Championnat australien', ['Brumbies', 'Queensland Reds', 'NSW Waratahs', 'Western Force'], .8]],
    JP: [['League One Division 2', ['Hanazono Kintetsu Liners', 'Mitsubishi Dynaboars', 'Kyuden Voltex'], .5], [y => y >= 2022 ? 'Japan Rugby League One' : 'Top League', ['Tokyo Sungoliath', 'Kubota Spears', 'Saitama Wild Knights', 'Toyota Verblitz', 'Kobe Steelers'], 1.2]],
    AR: [['Torneo de la URBA', ['CASI', 'SIC', 'Hindú Club', 'Belgrano Athletic'], .05], [y => y >= 2024 ? 'Super Rugby Americas' : 'Torneo Nacional de Clubes', ['Pampas', 'Dogos XV', 'Tarucas'], .2]],
    US: [['USA Rugby Division 1', ['Life West Gladiators', 'Old Blue', 'Austin Blacks'], .1], [y => y >= 2018 ? 'Major League Rugby' : 'Rugby Super League', ['New England Free Jacks', 'Seattle Seawolves', 'San Diego Legion', 'Old Glory DC', 'Houston SaberCats'], .4]]
  },
  hand: {
    DE: [['2. Handball-Bundesliga', ['TuS N-Lübbecke', 'VfL Potsdam', 'Eulen Ludwigshafen', 'Dessau-Roßlauer HV'], .6], ['Handball-Bundesliga', ['THW Kiel', 'SC Magdebourg', 'Füchse Berlin', 'SG Flensburg-Handewitt', 'Rhein-Neckar Löwen', 'MT Melsungen'], 1.3]],
    ES: [['División de Honor Plata', ['BM Alarcos', 'Málaga Costa del Sol', 'BM Antequera'], .2], [y => y >= 1990 ? 'Liga ASOBAL' : 'División de Honor', ['FC Barcelone Handbol', 'Bidasoa Irún', 'Fraikin Granollers', 'Ademar León', 'Abanca Ademar', 'BM Logroño'], .7]],
    DK: [['1. Division', ['Lemvig-Thyborøn', 'HØJ', 'Ajax København'], .3], ['Herrehåndboldligaen', ['Aalborg Håndbold', 'GOG', 'Skjern Håndbold', 'Bjerringbro-Silkeborg', 'TTH Holstebro'], .9]],
    HU: [['NB I/B', ['Budakalász', 'Szigetszentmiklós'], .2], ['Nemzeti Bajnokság I', ['Veszprém', 'Pick Szeged', 'Tatabánya', 'Ferencváros'], 1]],
    PL: [['I liga', ['Śląsk Wrocław', 'Zagłębie Lubin'], .15], ['Superliga', ['Industria Kielce', 'Orlen Wisła Płock', 'Górnik Zabrze', 'MMTS Kwidzyn'], .7]],
    NO: [['1. divisjon', ['Fyllingen', 'Bergen'], .2], ['REMA 1000-ligaen', ['Kolstad', 'Elverum', 'Drammen', 'Runar'], .7]],
    SE: [['Allsvenskan', ['HK Varberg', 'IK Sävehof (réserve)'], .2], ['Handbollsligan', ['IK Sävehof', 'Ystads IF', 'IFK Kristianstad', 'HK Malmö'], .6]],
    EG: [['Deuxième division', ['Tanta', 'Smouha'], .05], ['Championnat d\'Égypte', ['Al Ahly', 'Zamalek', 'Heliopolis SC'], .15]],
    TN: [['Nationale B', ['AS Hammamet', 'ES Sahel (réserve)'], .05], ['Nationale A', ['Espérance de Tunis', 'Club africain', 'Étoile du Sahel', 'Club de Mokenine'], .15]]
  }
};
const OTHER_BASE = { basket: [[24890, 50000, 150000], [37550, 130000, 600000]], rugby: [[30000, 70000, 150000], [45000, 180000, 1000000]], hand: [[24000, 36000, 60000], [48000, 60000, 300000]] };
function otherTiers(id, cc, g) {
  const D = SP[id], L = LG_OTHER[id][cc], y = yearNow(), F = (D.tiers.F || []);
  if (g === 'F') { const top = F[F.length - 1]; return [T({ n: `Championnat féminin (${countryName(cc)})`, lvl: 0, need: 48, sal: scl([8000, 20000, 60000], L[1][2]), clubs: () => L[1][1], from: 1975 }), ...(top ? [Object.assign({}, top, { lvl: 1 })] : [])]; }
  const M = D.tiers.M, base = OTHER_BASE[id];
  const out = L.map(([n, cl, q], i) => T({ n: fv2(n), lvl: i, need: [46, 60][i], sal: scl(base[i], q), clubs: () => cl, from: 1920 }));
  M.filter(t => t.lvl >= 2 && t.n !== 'NBA').forEach(t => out.push(Object.assign({}, t, { lvl: out.length })));
  const nba = M.find(t => t.n === 'NBA'); if (nba && y >= nba.from) out.push(Object.assign({}, nba, { lvl: Math.max(3, out.length) }));
  return out.filter(t => y >= t.from && y <= t.to);
}
/* Pays sans championnat détaillé : un championnat national générique avec les villes du pays */
function genericTiers(id, cc, g) {
  const D = SP[id], K = COUNTRIES[cc], cities = (K && K.cities || ['Capitale']).slice(0, 8), y = yearNow(), suf = { foot: 'FC', basket: 'Basket', rugby: 'Rugby', hand: 'Handball' }[id];
  const cn = countryName(cc), q = K ? Math.max(.03, Math.min(1, (K.sal || .3))) : .3, base = id === 'foot' ? FOOT_BASE : OTHER_BASE[id], M = (D.tiers[g] || D.tiers.M);
  const out = [T({ n: `Deuxième division (${cn})`, lvl: 0, need: 44, sal: scl(base[0], q), clubs: () => cities.slice(3).map(c => `${c} ${suf}`).concat(cities.slice(0, 2).map(c => `Racing ${c}`)), from: 1920 }),
    T({ n: `Première division (${cn})`, lvl: 1, need: 54, sal: scl(base[1], q), clubs: () => cities.slice(3).map(c => `${suf === 'FC' ? 'AS' : 'Club'} ${c}`).concat(cities.slice(0, 3).map(c => `Sporting ${c}`)), from: 1920 })];
  if (id === 'foot' && g !== 'F') out.push(T({ n: `Première division (${cn}, grand club)`, lvl: 2, need: 64, sal: scl(base[2], q), clubs: () => cities.slice(0, 3).map(c => `${c} ${suf}`), from: 1920 }));
  M.filter(t => t.lvl >= (id === 'foot' && g !== 'F' ? 3 : 2)).forEach(t => out.push(Object.assign({}, t, { lvl: out.length })));
  return out.filter(t => y >= t.from && y <= t.to);
}
const leagueCC = () => S.p.country;
tiersFor = (orig => (id, g = S.p.gender, y = yearNow()) => {
  const D = SP[id]; if (!D || D.kind !== 'team' || !D.tiers || !S || !S.p) return orig(id, g, y);
  const cc = leagueCC(); if (cc === 'FR' || cc === 'MC') return orig(id, g, y);
  if (id === 'foot' && FL[cc]) return footTiers(cc, g);
  if (LG_OTHER[id] && LG_OTHER[id][cc]) return otherTiers(id, cc, g);
  if (['foot', 'basket', 'rugby', 'hand'].includes(id)) return genericTiers(id, cc, g);
  return orig(id, g, y);
})(tiersFor);

/* ---------- Coupes nationales et coupes continentales des clubs ---------- */
const CUPS_O = { basket: { FR: 'la Coupe de France', ES: 'la Copa del Rey', IT: 'la Coppa Italia', DE: 'la BBL-Pokal', TR: 'la Coupe de Turquie', GR: 'la Coupe de Grèce', US: 'la NBA Cup' }, rugby: { GB: 'la Premiership Rugby Cup', ZA: 'la Currie Cup', NZ: 'le Ranfurly Shield' }, hand: { FR: 'la Coupe de France', DE: 'la DHB-Pokal', ES: 'la Copa del Rey', DK: 'la Coupe du Danemark', HU: 'la Coupe de Hongrie' } };
function domCup(sp) {
  const cc = S.p.country, y = yearNow();
  if (sp.id === 'foot') { if (cc === 'FR') return y >= 1918 ? 'la Coupe de France' : null; const L = FL[cc]; return L ? (y >= L.cupFrom ? L.cup : null) : y >= 1950 ? `la Coupe nationale (${countryName(cc)})` : null; }
  const c = CUPS_O[sp.id] && CUPS_O[sp.id][cc]; return c && y >= 1950 ? (sp.id === 'basket' && cc === 'US' && y < 2023 ? null : c) : null;
}
function clubCups(sp, lvl) {
  const y = yearNow(), conf = confOf(S.p.country), id = sp.id, L = [];
  if (id === 'foot') {
    if (conf === 'UEFA') { if (y >= 1955 && lvl === 3) L.push([y >= 1992 ? 'la Ligue des champions' : 'la Coupe des clubs champions européens', 3]); if (y >= 1971) L.push([y >= 2009 ? 'la Ligue Europa' : 'la Coupe UEFA', 3]); if (y >= 2021) L.push(['la Ligue Europa Conférence', 2]); else if (y >= 1960 && y <= 1999) L.push(['la Coupe des coupes', 3]); }
    if (conf === 'CONMEBOL') { if (y >= 1960) L.push(['la Copa Libertadores', 2]); if (y >= 2002) L.push(['la Copa Sudamericana', 2]); }
    if (conf === 'CONCACAF') { if (y >= 1962) L.push([y >= 2024 ? 'la Coupe des champions de la CONCACAF' : 'la Ligue des champions de la CONCACAF', 2]); if (y >= 2019) L.push(['la Leagues Cup', 2]); }
    if (conf === 'CAF') { if (y >= 1964) L.push([y >= 1997 ? 'la Ligue des champions de la CAF' : 'la Coupe d\'Afrique des clubs champions', 2]); if (y >= 2004) L.push(['la Coupe de la Confédération', 2]); }
    if (conf === 'AFC') { if (y >= 1967) L.push([y >= 2024 ? 'la Ligue des champions Élite de l\'AFC' : 'la Ligue des champions de l\'AFC', 2]); }
    if (conf === 'OFC' && y >= 1987) L.push(['la Ligue des champions de l\'OFC', 1]);
  } else if (id === 'basket') { if (conf === 'UEFA' && y >= 2002) L.push(['l\'EuroCup', 1]); if (conf === 'CONMEBOL' && y >= 2008) L.push(['la Ligue des Amériques', 1]); if (conf === 'CAF' && y >= 2021) L.push(['la Basketball Africa League', 1]); }
  else if (id === 'rugby') { if (['GB', 'IE', 'IT', 'FR', 'ZA'].includes(S.p.country) && y >= 1995) L.push([y >= 2014 ? 'la Champions Cup' : 'la Coupe d\'Europe (H Cup)', 1]); }
  else if (id === 'hand') { if (conf === 'UEFA' && y >= 1981) L.push([y >= 2020 ? 'la Ligue européenne de l\'EHF' : 'la Coupe de l\'EHF', 1]); }
  return L.filter(c => lvl >= c[1]);
}
teamSeason = (orig => sp => {
  const before = sp.pal.length; orig(sp);
  const t = tierOf(sp), p = S.p, y = yearNow(), D = SP[sp.id]; if (!t || sp.stage !== 'pro' || !sp.con) return;
  /* une seule coupe continentale par saison, réservée aux clubs qui la jouent */
  const C0 = clubCups(sp, t.lvl);
  for (const [n] of C0) {
    if (chance(.07 + (t.lvl >= 4 ? .05 : 0) - C0.indexOf(C0.find(c => c[0] === n)) * .01)) {
      const T0 = n.replace(/^(la |le |l')/, ''); sp.pal.push(`${cap1(T0)} ${y}`); fx({ happy: 15 }); p.fame = clamp((p.fame || 0) + 6);
      say(`${sp.con.club} remporte ${n} ! ${pick(['Tu soulèves le trophée sous une pluie de confettis.', 'La finale s\'est jouée aux tirs au but. Tu n\'as plus d\'ongles.', 'Tout le pays fait la fête toute la nuit.'])}`, 'big', D.n);
      if (sp.id === 'foot' && y >= 2005 && /champions|Libertadores/.test(n) && chance(.35)) { sp.pal.push(`Coupe du monde des clubs ${y}`); say(`Dans la foulée, ${sp.con.club} remporte la Coupe du monde des clubs. Champion${G('', 'ne')} du monde, rien que ça.`, 'big', D.n); }
      break;
    }
  }
  /* coupe nationale pour les autres sports (le foot a déjà la sienne) */
  if (sp.id !== 'foot') { const cup = domCup(sp); if (cup && chance(.06)) { sp.pal.push(`${cap1(cup.replace(/^(la |le |l')/, ''))} ${y}`); fx({ happy: 8 }); say(`${sp.con.club} remporte ${cup} ! Une belle ligne de plus dans ton palmarès.`, 'big', D.n); } }
})(teamSeason);

/* ---------- Les sélections : compétitions continentales ---------- */
bigTournament = (orig => (id, y = yearNow()) => {
  const sp = S && S.p && S.p.sport, cc = (sp && sp.natCC) || (S && S.p && S.p.country) || 'FR', conf = confOf(cc);
  if (id === 'foot') {
    if (y >= 1930 && y % 4 === 2 && y !== 1942 && y !== 1946) return 'la Coupe du monde';
    if (conf === 'UEFA') return y >= 1960 && y % 4 === 0 ? 'l\'Euro' : y >= 2019 && y % 2 === 1 && y >= 2019 ? 'la Ligue des nations' : null;
    if (conf === 'CONMEBOL') return y >= 1916 && (y >= 2016 ? y % 4 === 0 : y % 4 === 3) ? 'la Copa América' : null;
    if (conf === 'CAF') return y >= 1957 && (y >= 2013 ? y % 2 === 1 : y % 2 === 0) ? 'la Coupe d\'Afrique des nations' : null;
    if (conf === 'AFC') return y >= 1956 && y % 4 === 3 ? 'la Coupe d\'Asie' : null;
    if (conf === 'CONCACAF') return y >= 1991 && y % 2 === 1 ? 'la Gold Cup' : null;
    if (conf === 'OFC') return y >= 1973 && y % 4 === 0 ? 'la Coupe d\'Océanie' : null;
  }
  if (id === 'rugby') {
    if (y >= 1987 && y % 4 === 3) return 'la Coupe du monde';
    if (['FR', 'GB', 'IE', 'IT'].includes(cc)) return orig(id, y);
    if (['NZ', 'AU', 'ZA', 'AR'].includes(cc)) return y >= 2012 ? 'le Rugby Championship' : y >= 1996 && cc !== 'AR' ? 'le Tri-Nations' : null;
    if (['JP', 'FJ', 'WS', 'TO', 'US', 'CA'].includes(cc) && y >= 2006) return 'la Pacific Nations Cup';
    return y >= 2000 && conf === 'UEFA' ? 'le Championnat européen des nations' : null;
  }
  if (id === 'hand' || id === 'basket') {
    if (olympicYear(y) || y % 2 === 1) return orig(id, y);
    if (conf === 'UEFA') return orig(id, y);
    return { CONMEBOL: id === 'basket' ? 'l\'AmeriCup' : 'le Championnat panaméricain', CONCACAF: id === 'basket' ? 'l\'AmeriCup' : 'le Championnat panaméricain', CAF: id === 'basket' ? 'l\'AfroBasket' : 'le Championnat d\'Afrique des nations', AFC: id === 'basket' ? 'la Coupe d\'Asie' : 'le Championnat d\'Asie', OFC: 'le Championnat d\'Océanie' }[conf] || orig(id, y);
  }
  return orig(id, y);
})(bigTournament);
