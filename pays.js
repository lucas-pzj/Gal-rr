/* ===== GALÈRE v5.62 — le monde à travers les âges : chaque pays porte le nom, le drapeau et les villes de son époque
   (empires, royaumes, URSS, Yougoslavie, Tchécoslovaquie, Empire ottoman, Autriche-Hongrie, Perse…), les villes changent
   de nom (Léningrad, Constantinople, Bombay, Léopoldville…), la RDA devient un pays jouable, et chaque peuple a ses prénoms,
   anciens et modernes. ===== */

/* ---------- Prénoms : de nouveaux peuples, et des prénoms d'autrefois ---------- */
const NS = (m, f, l) => ({ m, f, l });
Object.assign(NAMES, {
  ln: NS(['Patrice', 'Joseph', 'Fiston', 'Héritier', 'Glody', 'Exaucé', 'Jonathan', 'Christian', 'Dieudonné', 'Trésor', 'Blaise', 'Junior'], ['Grâce', 'Merveille', 'Divine', 'Chancelle', 'Plamedie', 'Gloria', 'Bénédicte', 'Nathalie', 'Esther', 'Ruth', 'Fidèle', 'Jolie'], ['Ilunga', 'Kasongo', 'Mukendi', 'Kalonji', 'Mbuyi', 'Tshibangu', 'Nkulu', 'Mbala', 'Ngoy', 'Kabongo', 'Nsimba', 'Makiadi']),
  mg: NS(['Andry', 'Hery', 'Rivo', 'Tiana', 'Faly', 'Mamy', 'Naina', 'Toky', 'Haja', 'Fetra'], ['Voahirana', 'Lalaina', 'Fanja', 'Hanitra', 'Nirina', 'Mialy', 'Soa', 'Volana', 'Hasina', 'Tiana'], ['Rakoto', 'Rasoanaivo', 'Randrianarisoa', 'Rakotomalala', 'Razafindrakoto', 'Andriamanana', 'Rabemananjara', 'Ramanantsoa', 'Rasolofo', 'Andrianjafy']),
  am: NS(['Abebe', 'Dawit', 'Yonas', 'Tesfaye', 'Getachew', 'Mulugeta', 'Haile', 'Bekele', 'Kebede', 'Solomon', 'Tewodros', 'Yohannes'], ['Tigist', 'Selam', 'Hiwot', 'Meseret', 'Almaz', 'Bethlehem', 'Mekdes', 'Saba', 'Genet', 'Liya', 'Hana', 'Ruth'], ['Tadesse', 'Bekele', 'Girma', 'Alemu', 'Wolde', 'Haile', 'Mengistu', 'Desta', 'Abera', 'Tesfaye', 'Gebre', 'Kassa']),
  so: NS(['Abdi', 'Mohamed', 'Ahmed', 'Hassan', 'Farah', 'Omar', 'Yusuf', 'Abdullahi', 'Ali', 'Ismail'], ['Hodan', 'Fadumo', 'Amina', 'Sahra', 'Hawa', 'Asha', 'Nimco', 'Ifrah', 'Ubah', 'Deqa'], ['Abdi', 'Farah', 'Warsame', 'Hassan', 'Jama', 'Osman', 'Mohamud', 'Aden', 'Ali', 'Elmi']),
  rw: NS(['Jean-Paul', 'Eric', 'Emmanuel', 'Olivier', 'Patrick', 'Innocent', 'Fabrice', 'Claude', 'Didier', 'Pacifique'], ['Ange', 'Aline', 'Clarisse', 'Diane', 'Solange', 'Josiane', 'Grace', 'Divine', 'Chantal', 'Uwase'], ['Mugisha', 'Niyonzima', 'Habimana', 'Uwimana', 'Nshimiyimana', 'Mukamana', 'Hakizimana', 'Ndayishimiye', 'Iradukunda', 'Niyonsaba']),
  ka: NS(['Giorgi', 'Davit', 'Luka', 'Nika', 'Levan', 'Irakli', 'Zurab', 'Lasha', 'Sandro', 'Otar'], ['Nino', 'Mariam', 'Ana', 'Tamar', 'Salome', 'Eka', 'Ketevan', 'Natia', 'Elene', 'Sopo'], ['Beridze', 'Kapanadze', 'Gelashvili', 'Maisuradze', 'Giorgadze', 'Lomidze', 'Tsiklauri', 'Bolkvadze', 'Kvaratskhelia', 'Nozadze']),
  hy: NS(['Aram', 'Armen', 'Tigran', 'Hayk', 'Davit', 'Narek', 'Gor', 'Vahe', 'Arman', 'Karen'], ['Ani', 'Anahit', 'Lilit', 'Mariam', 'Nare', 'Gayane', 'Seda', 'Arpi', 'Hasmik', 'Lusine'], ['Petrosyan', 'Sargsyan', 'Harutyunyan', 'Grigoryan', 'Hovhannisyan', 'Khachatryan', 'Vardanyan', 'Hakobyan', 'Mkrtchyan', 'Avetisyan']),
  az: NS(['Elvin', 'Rashad', 'Orkhan', 'Farid', 'Tural', 'Kamran', 'Ilkin', 'Ruslan', 'Murad', 'Emin'], ['Aysel', 'Leyla', 'Gunel', 'Nigar', 'Sevinj', 'Aynur', 'Narmin', 'Lala', 'Konul', 'Fidan'], ['Mammadov', 'Aliyev', 'Huseynov', 'Hasanov', 'Guliyev', 'Ismayilov', 'Abdullayev', 'Rzayev', 'Babayev', 'Karimov']),
  kk: NS(['Nurlan', 'Aibek', 'Timur', 'Ruslan', 'Daniyar', 'Rustam', 'Bakhyt', 'Yerlan', 'Azamat', 'Sherzod', 'Alisher', 'Bekzod'], ['Aigerim', 'Dinara', 'Madina', 'Aliya', 'Gulnara', 'Saule', 'Zarina', 'Kamila', 'Nilufar', 'Dilnoza', 'Aizhan', 'Malika'], ['Nurlanov', 'Abenov', 'Iskakov', 'Karimov', 'Tursunov', 'Akhmetov', 'Rakhimov', 'Yusupov', 'Saidov', 'Bekov', 'Omarov', 'Kasymov']),
  my: NS(['Aung', 'Kyaw', 'Min', 'Zaw', 'Htet', 'Thura', 'Win', 'Naing', 'Ko Ko', 'Myo'], ['Aye', 'Thandar', 'Su', 'Khin', 'Hnin', 'May', 'Thida', 'Nwe', 'Yadanar', 'Phyu'], ['Aung', 'Win', 'Htun', 'Oo', 'Thein', 'Myint', 'Naing', 'Lwin', 'Soe', 'Maung']),
  lo: NS(['Somsak', 'Khamla', 'Bounmy', 'Souksavanh', 'Phonsavanh', 'Sengphet', 'Vilay', 'Anousone', 'Khampheng', 'Thongsavath'], ['Malaythong', 'Souphaphone', 'Khanthaly', 'Vanida', 'Noy', 'Chanthala', 'Phetsamone', 'Daovone', 'Manivone', 'Kesone'], ['Phommachanh', 'Sisavath', 'Vongsa', 'Keomany', 'Inthavong', 'Souvannavong', 'Phanthavong', 'Sayavong', 'Khounborine', 'Douangmala']),
  km: NS(['Sokha', 'Dara', 'Vuthy', 'Sopheak', 'Rithy', 'Chantha', 'Visal', 'Piseth', 'Sambath', 'Vannak'], ['Sreymom', 'Sophea', 'Bopha', 'Channary', 'Sokunthea', 'Leakhena', 'Theary', 'Kanha', 'Malis', 'Sreyneang'], ['Sok', 'Chea', 'Chan', 'Keo', 'Heng', 'Ly', 'Meas', 'Prak', 'Seng', 'Lim']),
  tl: NS(['Jose', 'Juan', 'Mark', 'John Paul', 'Ramon', 'Jericho', 'Rodel', 'Angelo', 'Christian', 'Jomar', 'Paolo', 'Renato'], ['Maria', 'Angelica', 'Kristine', 'Princess', 'Joy', 'Mary Grace', 'Rowena', 'Analyn', 'Liza', 'Jasmine', 'Camille', 'Cherry'], ['Santos', 'Reyes', 'Cruz', 'Bautista', 'Garcia', 'Mendoza', 'Dela Cruz', 'Ramos', 'Aquino', 'Villanueva', 'Castillo', 'Torres']),
  bn: NS(['Rahim', 'Karim', 'Abdul', 'Shakib', 'Tanvir', 'Rafiq', 'Mizanur', 'Arif', 'Sohel', 'Nasir', 'Jamal', 'Habib'], ['Fatema', 'Nusrat', 'Shirin', 'Taslima', 'Rokeya', 'Sumaiya', 'Nasrin', 'Farhana', 'Ayesha', 'Sharmin', 'Rehana', 'Jannat'], ['Rahman', 'Hossain', 'Islam', 'Ahmed', 'Khan', 'Chowdhury', 'Uddin', 'Haque', 'Sarkar', 'Mia', 'Das', 'Roy']),
  si: NS(['Nuwan', 'Chaminda', 'Kasun', 'Dinesh', 'Ruwan', 'Lahiru', 'Tharindu', 'Sanath', 'Mahela', 'Kumar'], ['Nadeesha', 'Dilani', 'Chathurika', 'Sanduni', 'Ishara', 'Kumari', 'Nirmala', 'Hiruni', 'Sachini', 'Thilini'], ['Perera', 'Fernando', 'Silva', 'Jayasuriya', 'Wickramasinghe', 'Bandara', 'Dissanayake', 'Gunawardena', 'Herath', 'Ranasinghe']),
  ne: NS(['Ram', 'Bikash', 'Sagar', 'Suman', 'Pradeep', 'Anil', 'Rajesh', 'Dipesh', 'Binod', 'Kiran', 'Tenzing', 'Pemba'], ['Sita', 'Anjali', 'Sarita', 'Puja', 'Sunita', 'Gita', 'Rita', 'Asmita', 'Kabita', 'Manisha', 'Dolma', 'Pema'], ['Shrestha', 'Gurung', 'Tamang', 'Thapa', 'Sharma', 'Magar', 'Rai', 'Adhikari', 'Karki', 'Sherpa', 'Dorji', 'Wangchuk']),
  pol: NS(['Sione', 'Tevita', 'Viliami', 'Siaosi', 'Ioane', 'Tavita', 'Malakai', 'Manu', 'Lealofi', 'Tama'], ['Mele', 'Losana', 'Salote', 'Ana', 'Luseane', 'Fetu', 'Leilani', 'Moana', 'Sina', 'Talia'], ['Fifita', 'Tuilagi', 'Fonua', 'Taufa', 'Leota', 'Faleolo', 'Tupou', 'Vaipulu', 'Lolohea', 'Toleafoa']),
  mel: NS(['John', 'Peter', 'Joseph', 'Michael', 'Sam', 'Kila', 'Waisale', 'Joeli', 'Tomasi', 'Kalo'], ['Mary', 'Grace', 'Ruth', 'Ana', 'Litia', 'Mere', 'Salome', 'Agnes', 'Vika', 'Lusia'], ['Kaupa', 'Namah', 'Wari', 'Tuilau', 'Raikadroka', 'Waqa', 'Ravu', 'Kauvu', 'Tari', 'Matane'])
});
{ const re = { ln: ['CD', 'CG', 'CF', 'GA'], mg: ['MG'], am: ['ET', 'ER'], so: ['SO', 'DJ'], rw: ['RW', 'BI'], ka: ['GE'], hy: ['AM'], az: ['AZ'], kk: ['KZ', 'UZ', 'TM', 'KG'], my: ['MM'], lo: ['LA'], km: ['KH'], tl: ['PH'],
    bn: ['BD'], si: ['LK'], ne: ['NP', 'BT'], pol: ['WS', 'TO', 'TV', 'KI'], mel: ['PG', 'SB', 'VU', 'FJ'], ar: ['KM'], fr: ['MU', 'SC'] };
  for (const n in re) re[n].forEach(cc => { if (COUNTRIES[cc]) COUNTRIES[cc].names = n; }); }
const OLD_NAMES = {
  en: NS(['William', 'John', 'Thomas', 'George', 'James', 'Edward', 'Henry', 'Charles', 'Richard', 'Robert', 'Samuel', 'Joseph'], ['Mary', 'Elizabeth', 'Anne', 'Margaret', 'Sarah', 'Jane', 'Catherine', 'Alice', 'Eleanor', 'Martha', 'Hannah', 'Emma'], ['Smith', 'Taylor', 'Brown', 'Wilson', 'Johnson', 'Clarke', 'Wright', 'Walker', 'Wood', 'Hall', 'Green', 'Baker']),
  de: NS(['Johann', 'Friedrich', 'Wilhelm', 'Heinrich', 'Karl', 'Georg', 'Otto', 'Ludwig', 'Hermann', 'August', 'Franz', 'Konrad'], ['Anna', 'Maria', 'Elisabeth', 'Margarethe', 'Katharina', 'Sophie', 'Wilhelmine', 'Luise', 'Augusta', 'Gertrud', 'Christine', 'Dorothea'], ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Schulz', 'Hoffmann', 'Koch', 'Richter']),
  es: NS(['José', 'Juan', 'Francisco', 'Antonio', 'Manuel', 'Pedro', 'Diego', 'Fernando', 'Miguel', 'Luis', 'Rodrigo', 'Alonso'], ['María', 'Juana', 'Isabel', 'Ana', 'Catalina', 'Francisca', 'Teresa', 'Josefa', 'Inés', 'Leonor', 'Beatriz', 'Mercedes'], ['García', 'Fernández', 'González', 'Rodríguez', 'López', 'Martínez', 'Sánchez', 'Pérez', 'Gómez', 'Ruiz', 'Díaz', 'Hernández']),
  pt: NS(['João', 'José', 'António', 'Manuel', 'Francisco', 'Joaquim', 'Pedro', 'Luís', 'Domingos', 'Bento', 'Afonso', 'Duarte'], ['Maria', 'Ana', 'Joana', 'Teresa', 'Isabel', 'Francisca', 'Catarina', 'Leonor', 'Rosa', 'Inês', 'Mariana', 'Luísa'], ['Silva', 'Santos', 'Ferreira', 'Pereira', 'Oliveira', 'Costa', 'Rodrigues', 'Martins', 'Sousa', 'Fernandes', 'Gonçalves', 'Almeida']),
  it: NS(['Giovanni', 'Giuseppe', 'Francesco', 'Antonio', 'Pietro', 'Lorenzo', 'Bartolomeo', 'Domenico', 'Carlo', 'Luigi', 'Niccolò', 'Matteo'], ['Maria', 'Caterina', 'Lucia', 'Giovanna', 'Francesca', 'Margherita', 'Teresa', 'Angela', 'Anna', 'Isabella', 'Beatrice', 'Chiara'], ['Rossi', 'Russo', 'Ferrari', 'Esposito', 'Bianchi', 'Romano', 'Colombo', 'Ricci', 'Marino', 'Greco', 'Bruno', 'Gallo']),
  ru: NS(['Ivan', 'Piotr', 'Nikolaï', 'Alexandre', 'Mikhaïl', 'Fiodor', 'Vassili', 'Grigori', 'Dmitri', 'Sergueï', 'Pavel', 'Andreï'], ['Maria', 'Anna', 'Ekaterina', 'Natalia', 'Olga', 'Tatiana', 'Elizaveta', 'Anastasia', 'Sofia', 'Praskovia', 'Avdotia', 'Varvara'], ['Ivanov', 'Smirnov', 'Kouznetsov', 'Popov', 'Sokolov', 'Lebedev', 'Kozlov', 'Novikov', 'Morozov', 'Petrov', 'Volkov', 'Orlov']),
  nl: NS(['Jan', 'Pieter', 'Cornelis', 'Hendrik', 'Willem', 'Jacob', 'Dirk', 'Johannes', 'Gerrit', 'Adriaan', 'Klaas', 'Maarten'], ['Maria', 'Anna', 'Johanna', 'Cornelia', 'Geertruida', 'Neeltje', 'Grietje', 'Elisabeth', 'Catharina', 'Aaltje', 'Hendrika', 'Trijntje'], ['de Jong', 'Jansen', 'de Vries', 'van den Berg', 'Bakker', 'Visser', 'Smit', 'Meijer', 'de Boer', 'Mulder', 'de Groot', 'Bos']),
  sv: NS(['Johan', 'Carl', 'Erik', 'Lars', 'Anders', 'Per', 'Nils', 'Olof', 'Gustaf', 'Karl', 'Sven', 'Jöns'], ['Anna', 'Maria', 'Kristina', 'Brita', 'Karin', 'Margareta', 'Ingrid', 'Elsa', 'Kerstin', 'Sigrid', 'Helena', 'Ingeborg'], ['Andersson', 'Johansson', 'Karlsson', 'Nilsson', 'Eriksson', 'Larsson', 'Olsson', 'Persson', 'Svensson', 'Gustafsson', 'Pettersson', 'Jonsson']),
  pl: NS(['Jan', 'Józef', 'Stanisław', 'Wojciech', 'Franciszek', 'Kazimierz', 'Antoni', 'Tomasz', 'Andrzej', 'Jakub', 'Michał', 'Piotr'], ['Maria', 'Anna', 'Katarzyna', 'Zofia', 'Agnieszka', 'Jadwiga', 'Barbara', 'Helena', 'Marianna', 'Teresa', 'Józefa', 'Franciszka'], ['Nowak', 'Kowalski', 'Wiśniewski', 'Wójcik', 'Kowalczyk', 'Kamiński', 'Lewandowski', 'Zieliński', 'Szymański', 'Woźniak', 'Dąbrowski', 'Kozłowski']),
  ja: NS(['Tarō', 'Jirō', 'Saburō', 'Kichibei', 'Genzaemon', 'Yasuke', 'Heihachi', 'Ichirō', 'Tokubei', 'Matsugorō'], ['Hana', 'Ume', 'Kiku', 'Matsu', 'Tama', 'Haru', 'Fuji', 'Take', 'Tsuru', 'Kame'], ['Tanaka', 'Suzuki', 'Satō', 'Watanabe', 'Takahashi', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Itō', 'Katō']),
  zh: NS(['Jian', 'Zhi', 'Wen', 'Guo', 'Ming', 'Zhong', 'De', 'Rong', 'Fu', 'Shou'], ['Mei', 'Lan', 'Fang', 'Ying', 'Xiu', 'Hua', 'Zhen', 'Yu', 'Lian', 'Cui'], ['Wang', 'Li', 'Zhang', 'Liu', 'Chen', 'Yang', 'Zhao', 'Huang', 'Zhou', 'Wu']),
  ko: NS(['Gil-dong', 'Yeong-su', 'Sang-cheol', 'Byeong-ho', 'Jae-hwan', 'Chang-ho', 'Gwang-su', 'Man-sik'], ['Sun-ja', 'Yeong-ja', 'Ok-sun', 'Mal-sun', 'Jeong-suk', 'Bok-sun', 'Geum-ok', 'Gap-sun'], ['Kim', 'Lee', 'Park', 'Choi', 'Jeong', 'Kang', 'Jo', 'Yun']),
  ar: NS(['Mohammed', 'Ahmed', 'Ali', 'Hassan', 'Hussein', 'Mahmoud', 'Abdallah', 'Ibrahim', 'Moussa', 'Youssef', 'Salah', 'Othman'], ['Fatima', 'Aïcha', 'Khadija', 'Zaynab', 'Maryam', 'Amina', 'Halima', 'Safiya', 'Rokaya', 'Zohra', 'Hafsa', 'Oum Kalthoum'], ['Ben Ali', 'Ben Youssef', 'Al Hassani', 'Al Masri', 'Ibn Rachid', 'Al Tounsi', 'Al Fassi', 'Ben Salah', 'Al Bagdadi', 'Ben Ahmed', 'Al Andalousi', 'Ben Omar'])
};
const ANC_NAMES = {
  grc: NS(['Périclès', 'Nicias', 'Démosthène', 'Alcibiade', 'Théodore', 'Léonidas', 'Xénophon', 'Callias', 'Diogène', 'Aristide', 'Lysandre', 'Cléon'], ['Aspasie', 'Théano', 'Hipparchia', 'Lysistrata', 'Phryné', 'Myrrhine', 'Agariste', 'Cléobuline', 'Thaïs', 'Corinne', 'Praxilla', 'Nausicaa'], ['d\'Athènes', 'de Corinthe', 'de Milet', 'de Thèbes', 'de Sparte', 'd\'Éphèse', 'de Rhodes', 'de Samos', 'd\'Argos', 'de Délos']),
  egy: NS(['Amenhotep', 'Ramsès', 'Khâemouaset', 'Senenmout', 'Imhotep', 'Djéhouty', 'Ânkhou', 'Neferhotep', 'Paser', 'Sennefer'], ['Néfertari', 'Merit', 'Taouseret', 'Ahmès', 'Tiyi', 'Henout', 'Nebet', 'Satiah', 'Isis', 'Meryet'], ['fils de Ptah', 'de Thèbes', 'de Memphis', 'd\'Abydos', 'de Saïs', 'd\'Héliopolis', 'de Bubastis', 'd\'Edfou'])
};
const ROMAN_WORLD = ['FR', 'BE', 'CH', 'GB', 'DE', 'IT', 'ES', 'PT', 'AT', 'HU', 'RO', 'GR', 'TR', 'EG', 'TN', 'DZ', 'MA', 'LY', 'SY', 'LB', 'IL', 'PS', 'JO', 'CY', 'MT', 'HR', 'SI', 'BA', 'RS', 'ME', 'MK', 'AL', 'BG', 'NL', 'LU', 'SM', 'VA', 'MC', 'AD', 'LI'];
const FR_NAMES = ['FR', 'BE', 'CH', 'SN', 'CA', 'MC', 'HT', 'MU', 'SC'];
namesFor = (cc = S ? S.p.country : 'FR', y = yearNow()) => {
  if (y < -3000) return ERA_NAMES.prehist;
  if (y >= 2035) return ERA_NAMES.fut;
  const K = COUNTRIES[cc] || COUNTRIES.FR, set = K.names;
  if (y < 476 && ['GR', 'CY', 'MK'].includes(cc) || y < -133 && cc === 'TR') return ANC_NAMES.grc;
  if (y < -30 && cc === 'EG') return ANC_NAMES.egy;
  if (y < 476 && ROMAN_WORLD.includes(cc) && (y >= -200 || cc === 'IT' || ['FR', 'BE', 'CH', 'GB', 'DE'].includes(cc))) return y < -52 && ['FR', 'BE', 'CH', 'GB', 'DE'].includes(cc) ? ERA_NAMES.gaul : ERA_NAMES.roman;
  const fr = FR_NAMES.includes(cc) && !(cc === 'CA' && y >= 1763 && y < 1950);
  if (fr || (set === 'fr' && y < 1900)) {
    if (y < 1492) return ERA_NAMES.med; if (y < 1789) return ERA_NAMES.anc; if (y < 1871) return ERA_NAMES.xix;
    if (y < 1946) return ERA_NAMES.e20; if (y < 1976) return ERA_NAMES.glor; if (y < 2000) return ERA_NAMES.fin20;
  }
  if (y < (['ja', 'zh', 'ko', 'ar'].includes(set) ? 1870 : 1920) && OLD_NAMES[set]) return OLD_NAMES[set];
  return NAMES[set] || NAMES.fr;
};

/* ---------- Villes qui naissent ou changent de nom ---------- */
Object.assign(CITY_FROM, { 'Brasília': 1960, 'Belo Horizonte': 1897, 'Manaus': 1669, 'Fortaleza': 1726, 'Natal': 1599, 'Belém': 1616, 'Porto Alegre': 1772, 'Curitiba': 1693, 'La Plata': 1882, 'Mar del Plata': 1874, 'Bariloche': 1902, 'Rosario': 1793,
  'Antofagasta': 1868, 'Puerto Montt': 1853, 'Temuco': 1881, 'Iquitos': 1757, 'Barranquilla': 1813, 'Medellín': 1616, 'Varadero': 1887, 'Punta Cana': 1970, 'Negril': 1960, 'Freeport': 1955, 'Colón': 1850, 'Belmopan': 1970, 'Puerto Limón': 1854,
  'Tijuana': 1889, 'Cancún': 1970, 'Playa del Carmen': 1970, 'Monterrey': 1596, 'Mérida': 1542, 'Ciudad del Este': 1957, 'Batna': 1844, 'Nouadhibou': 1907, 'Touba': 1887, 'Abuja': 1976, 'Kaduna': 1913, 'Port Harcourt': 1912, 'Takoradi': 1928, 'San-Pédro': 1968,
  'Abidjan': 1903, 'Yamoussoukro': 1919, 'Bukavu': 1901, 'Kisangani': 1883, 'Kinshasa': 1881, 'Lubumbashi': 1910, 'Goma': 1906, 'Eldoret': 1910, 'Nakuru': 1904, 'Kisumu': 1901, 'Nairobi': 1899, 'Arusha': 1900, 'Mwanza': 1892, 'Dodoma': 1907,
  'Dire Dawa': 1902, 'Addis-Abeba': 1886, 'Johannesburg': 1886, 'Soweto': 1930, 'Pretoria': 1855, 'Port Elizabeth': 1820, 'Bloemfontein': 1846, 'Durban': 1835, 'Harare': 1890, 'Bulawayo': 1894, 'Mutare': 1897, 'Victoria Falls': 1905, 'Ndola': 1904,
  'Livingstone': 1905, 'Lusaka': 1905, 'Blantyre': 1876, 'Lilongwe': 1902, 'Maputo': 1876, 'Beira': 1887, 'Lobito': 1843, 'Huambo': 1912, 'Gaborone': 1964, 'Francistown': 1897, 'Maseru': 1869, 'Mbabane': 1902, 'Windhoek': 1890, 'Swakopmund': 1892,
  'Port-Louis': 1735, 'Victoria': 1778, 'Mindelo': 1838, 'Kigali': 1907, 'Bujumbura': 1889, 'Jinja': 1901, 'Malabo': 1827, 'Libreville': 1849, 'Port-Gentil': 1894, 'Brazzaville': 1880, 'Pointe-Noire': 1883, 'Bangui': 1889, "N'Djaména": 1900,
  'Niamey': 1902, 'Conakry': 1885, 'Lomé': 1880, 'Cotonou': 1830, 'Djouba': 1922, 'Port-Soudan': 1905, 'Djibouti': 1888, 'Nouakchott': 1958, 'Tel Aviv': 1909, 'Beer-Sheva': 1900, 'Eilat': 1949, 'Amman': 1878, 'Dammam': 1923, 'Doha': 1825,
  'Novossibirsk': 1893, 'Vladivostok': 1860, 'Omsk': 1716, 'Iekaterinbourg': 1723, 'Samara': 1586, 'Sotchi': 1838, 'Rostov-sur-le-Don': 1749, 'Saint-Pétersbourg': 1703, 'Odessa': 1794, 'Dnipro': 1776, 'Zaporijjia': 1770, 'Kharkiv': 1654,
  'Mumbai': 1534, 'Bangalore': 1537, 'Calcutta': 1690, 'Chennai': 1639, 'Hyderabad': 1591, 'Karachi': 1729, 'Islamabad': 1961, 'Faisalabad': 1890, 'Kuala Lumpur': 1857, 'Penang': 1786, 'Kota Kinabalu': 1882, 'Kuching': 1827, 'Bandung': 1810,
  'Baguio': 1900, 'Davao': 1848, 'Taipei': 1709, 'Harbin': 1898, 'Qingdao': 1891, 'Shenzhen': 1979, 'Chongjin': 1908, 'Oulan-Bator': 1639, 'Erdenet': 1974, 'Almaty': 1854, 'Astana': 1830, 'Achgabat': 1881, 'Bichkek': 1825, 'Douchanbé': 1920,
  'Thimphou': 1955, 'Naypyidaw': 2005, 'Honiara': 1945, 'Port Moresby': 1873, 'Suva': 1882, 'Ngerulmud': 2006, 'Palikir': 1989, 'Sihanoukville': 1955, 'Charm el-Cheikh': 1968, 'Hurghada': 1905, 'Port-Saïd': 1859, 'Tiraspol': 1792, 'Novi Sad': 1694,
  'Edmonton': 1795, 'Winnipeg': 1738, 'Saskatoon': 1883, 'Ottawa': 1826, 'Hamilton': 1816, 'Phoenix': 1868, 'Seattle': 1851, 'Denver': 1858, 'San Francisco': 1776, 'Dallas': 1841, 'Houston': 1836, 'Atlanta': 1837, 'Canberra': 1913, 'Darwin': 1869,
  'Cairns': 1876, 'Adélaïde': 1836, 'Hobart': 1804, 'Auckland': 1840, 'Wellington': 1840, 'Christchurch': 1848, 'Queenstown': 1863, 'Dunedin': 1848 });
const CITY_RENAME = {
  'Saint-Pétersbourg': [[1914, 1923, 'Petrograd'], [1924, 1991, 'Léningrad']], 'Iekaterinbourg': [[1924, 1991, 'Sverdlovsk']], 'Nijni Novgorod': [[1932, 1990, 'Gorki']], 'Samara': [[1935, 1990, 'Kouïbychev']],
  'Dnipro': [[1776, 1925, 'Iekaterinoslav'], [1926, 2015, 'Dniepropetrovsk']], 'Zaporijjia': [[1770, 1920, 'Alexandrovsk']], 'Lviv': [[1256, 1918, 'Lemberg'], [1919, 1939, 'Lwów']],
  'Istanbul': [[-660, 329, 'Byzance'], [330, 1929, 'Constantinople']], 'Izmir': [[-3000, 1929, 'Smyrne']], 'Ankara': [[-3000, 1929, 'Angora']], 'Trabzon': [[-3000, 1929, 'Trébizonde']], 'Bursa': [[-3000, 1929, 'Brousse']], 'Gaziantep': [[-3000, 1920, 'Aïntab']],
  'Oslo': [[1624, 1924, 'Christiania']], 'Gdańsk': [[-3000, 1945, 'Dantzig']], 'Wrocław': [[-3000, 1945, 'Breslau']], 'Szczecin': [[-3000, 1945, 'Stettin']], 'Katowice': [[1953, 1956, 'Stalinogród']], 'Bratislava': [[-3000, 1918, 'Presbourg']],
  'Rijeka': [[-3000, 1945, 'Fiume']], 'Tallinn': [[-3000, 1917, 'Reval']], 'Tartu': [[-3000, 1917, 'Dorpat']], 'Daugavpils': [[-3000, 1919, 'Dvinsk']], 'Liepāja': [[-3000, 1917, 'Libau']], 'Klaipėda': [[-3000, 1922, 'Memel']], 'Vilnius': [[1920, 1939, 'Wilno']],
  'Varna': [[1949, 1956, 'Staline']], 'Brașov': [[1950, 1960, 'Orașul Stalin']], 'Cluj-Napoca': [[-3000, 1973, 'Cluj']], 'Podgorica': [[1946, 1991, 'Titograd']], 'Gyumri': [[1837, 1923, 'Alexandropol'], [1924, 1990, 'Leninakan']],
  'Tbilissi': [[-3000, 1935, 'Tiflis']], 'Gandja': [[1804, 1917, 'Elisabethpol'], [1935, 1989, 'Kirovabad']], 'Mumbai': [[1534, 1995, 'Bombay']], 'Chennai': [[1639, 1995, 'Madras']], 'Hô Chi Minh-Ville': [[-3000, 1975, 'Saïgon']],
  'Kinshasa': [[1881, 1965, 'Léopoldville']], 'Lubumbashi': [[1910, 1965, 'Élisabethville']], 'Kisangani': [[1883, 1965, 'Stanleyville']], 'Harare': [[1890, 1981, 'Salisbury']], 'Maputo': [[1876, 1975, 'Lourenço Marques']], 'Huambo': [[1928, 1975, 'Nova Lisboa']],
  'Jakarta': [[1619, 1941, 'Batavia']], 'Almaty': [[1854, 1920, 'Verny'], [1921, 1992, 'Alma-Ata']], 'Astana': [[1830, 1960, 'Akmolinsk'], [1961, 1991, 'Tselinograd'], [1992, 1997, 'Akmola'], [2019, 2021, 'Nour-Soultan']],
  'Bichkek': [[1825, 1925, 'Pichpek'], [1926, 1990, 'Frounzé']], 'Douchanbé': [[1929, 1960, 'Stalinabad']], 'Achgabat': [[1919, 1926, 'Poltoratsk']], 'Oulan-Bator': [[1639, 1923, 'Ourga']], "N'Djaména": [[1900, 1972, 'Fort-Lamy']],
  'Antananarivo': [[-3000, 1975, 'Tananarive']], 'Toamasina': [[-3000, 1975, 'Tamatave']], 'Malabo': [[1827, 1972, 'Santa Isabel']], 'Bandar Seri Begawan': [[-3000, 1969, 'Brunei Town']], 'Séoul': [[1910, 1945, 'Keijō']], 'Taipei': [[1895, 1945, 'Taihoku']],
'Volgograd': [[1925, 1961, 'Stalingrad']], 'Donetsk': [[1924, 1961, 'Stalino']], 'Kaliningrad': [[-3000, 1945, 'Königsberg']], 'Chemnitz': [[1953, 1990, 'Karl-Marx-Stadt']], 'Port Elizabeth': [[2021, 9999, 'Gqeberha']]
};
const cityAt = (c, y) => { const L = CITY_RENAME[c]; if (!L) return c; const e = L.find(x => y >= x[0] && y <= x[1]); return e ? e[2] : c; };

/* ---------- Les pays à travers les âges ---------- */
const P = PL;
const URSS = (cc, from, to) => P(from, to, 'URSS', '☭', null);
const YOUGO = [P(1918, 1928, 'Royaume des Serbes, Croates et Slovènes', '👑', null), P(1929, 1940, 'Royaume de Yougoslavie', '👑', null), P(1941, 1944, 'Yougoslavie occupée', '⚔️', null), P(1945, 1991, 'Yougoslavie', '⭐', null)];
const OTTO = (from, to, cities) => P(from, to, 'Empire ottoman', '☪️', cities);
const AH = (from, to) => P(from, to, 'Autriche-Hongrie', '🦅', null);
const RUSE = (from, to, cities) => P(from, to, 'Empire russe', '🦅', cities);
Object.assign(ERA_PLACES, {
  DE: [P(-40000, -3001, 'Forêts du Nord', '🦣', ['la vallée de Neander', 'le Jura souabe']), P(-3000, 475, 'Germanie', '🐗', ['les forêts de Germanie', 'Colonia Agrippina', 'Augusta Treverorum', 'Mogontiacum']),
    P(476, 842, 'Royaume des Francs', '⚜️', ['Aix-la-Chapelle', 'Cologne', 'Mayence', 'Ratisbonne', 'Trèves']), P(843, 961, 'Francie orientale', '👑', ['Mayence', 'Ratisbonne', 'Cologne', 'Magdebourg', 'Francfort']),
    P(962, 1805, 'Saint-Empire romain germanique', '🦅', ['Cologne', 'Mayence', 'Nuremberg', 'Francfort', 'Hambourg', 'Aix-la-Chapelle', 'Augsbourg', 'Lübeck', 'Munich', 'Berlin', 'Dresde', 'Leipzig']),
    P(1806, 1814, 'Confédération du Rhin', '🦅', ['Francfort', 'Munich', 'Stuttgart', 'Dresde', 'Leipzig', 'Cologne', 'Berlin', 'Hambourg']), P(1815, 1866, 'Prusse et États allemands', '🦅', ['Berlin', 'Potsdam', 'Königsberg', 'Cologne', 'Munich', 'Dresde', 'Leipzig', 'Francfort', 'Hambourg', 'Brême', 'Hanovre', 'Stuttgart']),
    P(1867, 1870, 'Confédération de l\'Allemagne du Nord', '🦅', ['Berlin', 'Potsdam', 'Königsberg', 'Cologne', 'Leipzig', 'Dresde', 'Hambourg', 'Brême', 'Hanovre']), P(1871, 1918, 'Empire allemand', '🦅', null),
    P(1919, 1932, 'République de Weimar', '🇩🇪', null), P(1933, 1945, 'Reich allemand', '⚔️', null), P(1946, 1948, 'Allemagne occupée', '🏳️', null),
    P(1949, 1989, 'Allemagne de l\'Ouest (RFA)', '🇩🇪', ['Bonn', 'Berlin-Ouest', 'Munich', 'Hambourg', 'Cologne', 'Francfort', 'Stuttgart', 'Düsseldorf', 'Dortmund', 'Essen', 'Brême', 'Hanovre', 'Nuremberg', 'Duisbourg']), P(1990, 99999, 'Allemagne', '🇩🇪', null)],
  IT: [P(-40000, -754, 'Péninsule italienne', '🦣', ['les collines du Latium', 'l\'Étrurie', 'la Grande-Grèce']), P(-753, -28, 'République romaine', '🦅', ['Rome', 'Ostie', 'Capoue', 'Neapolis', 'Syracuse', 'Tarente', 'Pompéi']),
    P(-27, 475, 'Empire romain', '🦅', ['Rome', 'Ostie', 'Pompéi', 'Mediolanum', 'Ravenne', 'Neapolis', 'Capoue', 'Aquilée', 'Syracuse']), P(476, 1860, 'États italiens', '⚜️', ['Rome', 'Venise', 'Florence', 'Milan', 'Gênes', 'Naples', 'Palerme', 'Turin', 'Bologne', 'Pise', 'Sienne', 'Vérone']),
    P(1861, 1945, 'Royaume d\'Italie', '👑', null), P(1946, 99999, 'Italie', '🇮🇹', null)],
  AT: [P(-40000, -16, 'Alpes orientales', '🦣', ['Hallstatt', 'les vallées alpines']), P(-15, 475, 'Norique romaine', '🦅', ['Vindobona', 'Juvavum', 'Virunum']), P(476, 1277, 'Marche de l\'Est', '👑', ['Vienne', 'Salzbourg', 'Linz', 'Graz']),
    P(1278, 1803, 'Autriche des Habsbourg', '🦅', ['Vienne', 'Salzbourg', 'Linz', 'Graz', 'Innsbruck']), P(1804, 1866, 'Empire d\'Autriche', '🦅', null), AH(1867, 1918), P(1919, 1937, 'République d\'Autriche', '🇦🇹', null),
    P(1938, 1945, 'Autriche annexée au Reich', '⚔️', null), P(1946, 99999, 'Autriche', '🇦🇹', null)],
  HU: [P(-40000, 999, 'Plaine pannonienne', '🐎', ['les rives du Danube', 'la puszta', 'Aquincum']), P(1000, 1540, 'Royaume de Hongrie', '👑', ['Buda', 'Esztergom', 'Pest', 'Székesfehérvár', 'Pécs']),
    P(1541, 1698, 'Hongrie ottomane et royale', '☪️', ['Buda', 'Pest', 'Presbourg', 'Debrecen', 'Pécs']), P(1699, 1866, 'Royaume de Hongrie (Habsbourg)', '🦅', ['Buda', 'Pest', 'Debrecen', 'Szeged', 'Pécs', 'Győr']), AH(1867, 1918),
    P(1919, 1945, 'Royaume de Hongrie', '👑', null), P(1946, 1948, 'République de Hongrie', '🇭🇺', null), P(1949, 1989, 'République populaire de Hongrie', '⭐', null), P(1990, 99999, 'Hongrie', '🇭🇺', null)],
  CZ: [P(-40000, 1197, 'Bohême', '🐗', ['Prague', 'Brno', 'Olomouc']), P(1198, 1866, 'Royaume de Bohême', '👑', ['Prague', 'Brno', 'Olomouc', 'Plzeň', 'Kutná Hora']), AH(1867, 1917), P(1918, 1938, 'Tchécoslovaquie', '🇨🇿', null),
    P(1939, 1945, 'Protectorat de Bohême-Moravie', '⚔️', null), P(1946, 1947, 'Tchécoslovaquie', '🇨🇿', null), P(1948, 1989, 'Tchécoslovaquie communiste', '⭐', null), P(1990, 1992, 'Tchécoslovaquie', '🇨🇿', null), P(1993, 99999, 'République tchèque', '🇨🇿', null)],
  SK: [P(-40000, 999, 'Carpates', '🐗', ['Nitra', 'Presbourg']), P(1000, 1866, 'Haute-Hongrie', '👑', ['Presbourg', 'Košice', 'Nitra', 'Banská Bystrica']), AH(1867, 1917), P(1918, 1938, 'Tchécoslovaquie', '🇨🇿', null), P(1939, 1945, 'État slovaque', '⚔️', null),
    P(1946, 1947, 'Tchécoslovaquie', '🇨🇿', null), P(1948, 1989, 'Tchécoslovaquie communiste', '⭐', null), P(1990, 1992, 'Tchécoslovaquie', '🇨🇿', null), P(1993, 99999, 'Slovaquie', '🇸🇰', null)],
  PL: [P(-40000, 965, 'Plaines de la Vistule', '🐗', ['les rives de la Vistule', 'Biskupin']), P(966, 1568, 'Royaume de Pologne', '👑', ['Cracovie', 'Gniezno', 'Poznań', 'Varsovie', 'Lublin', 'Dantzig']),
    P(1569, 1794, 'République des Deux Nations', '👑', ['Varsovie', 'Cracovie', 'Vilnius', 'Lublin', 'Poznań', 'Dantzig', 'Lwów']), P(1795, 1917, 'Pologne partagée', '🦅', ['Varsovie', 'Cracovie', 'Łódź', 'Lublin', 'Poznań', 'Breslau', 'Dantzig']),
    P(1918, 1938, 'République de Pologne', '🇵🇱', ['Varsovie', 'Cracovie', 'Łódź', 'Poznań', 'Lublin', 'Lwów', 'Wilno', 'Katowice', 'Bydgoszcz']), P(1939, 1944, 'Pologne occupée', '⚔️', null), P(1945, 1989, 'République populaire de Pologne', '⭐', null), P(1990, 99999, 'Pologne', '🇵🇱', null)],
  NL: [P(-40000, -58, 'Delta du Rhin', '🦣', ['les marais du Rhin', 'les dunes de la mer du Nord']), P(-57, 475, 'Germanie inférieure', '🦅', ['Noviomagus', 'Trajectum']), P(476, 1580, 'Pays-Bas', '⚜️', ['Utrecht', 'Amsterdam', 'Leyde', 'Haarlem', 'Delft', 'Dordrecht']),
    P(1581, 1794, 'Provinces-Unies', '🦁', ['Amsterdam', 'Rotterdam', 'La Haye', 'Utrecht', 'Leyde', 'Haarlem', 'Delft', 'Groningue']), P(1795, 1805, 'République batave', '🦁', null), P(1806, 1810, 'Royaume de Hollande', '👑', null),
    P(1811, 1813, 'Empire français', '🇫🇷', null), P(1814, 99999, 'Pays-Bas', '🇳🇱', null)],
  IE: [P(-40000, 1170, 'Irlande gaélique', '☘️', ['Tara', 'Armagh', 'Dublin', 'Cashel', 'Limerick']), P(1171, 1800, 'Royaume d\'Irlande', '👑', ['Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford', 'Kilkenny']),
    P(1801, 1921, 'Irlande britannique', '🇬🇧', null), P(1922, 1936, 'État libre d\'Irlande', '☘️', null), P(1937, 99999, 'Irlande', '🇮🇪', null)],
  SE: [P(-40000, 792, 'Scandinavie', '🦣', ['Uppsala', 'Birka']), P(793, 1065, 'Scandinavie viking', '⛵', ['Uppsala', 'Birka', 'Sigtuna']), P(1066, 99999, 'Suède', '🇸🇪', null)],
  NO: [P(-40000, 792, 'Fjords de Norvège', '🦣', ['les fjords', 'Trondheim']), P(793, 1065, 'Scandinavie viking', '⛵', ['Trondheim', 'Bergen', 'Kaupang']), P(1066, 1379, 'Royaume de Norvège', '👑', ['Bergen', 'Trondheim', 'Oslo']),
    P(1380, 1813, 'Danemark-Norvège', '👑', ['Bergen', 'Trondheim', 'Christiania', 'Stavanger']), P(1814, 1904, 'Suède-Norvège', '👑', null), P(1905, 99999, 'Norvège', '🇳🇴', null)],
  DK: [P(-40000, 792, 'Jutland', '🦣', ['les landes du Jutland', 'Roskilde']), P(793, 1065, 'Scandinavie viking', '⛵', ['Roskilde', 'Hedeby', 'Ribe', 'Jelling']), P(1066, 99999, 'Danemark', '🇩🇰', null)],
  FI: [P(-40000, 1149, 'Forêts finnoises', '🌲', ['les lacs de Carélie', 'Turku']), P(1150, 1808, 'Finlande suédoise', '🇸🇪', ['Åbo', 'Helsingfors', 'Viborg', 'Uleåborg']), P(1809, 1916, 'Grand-duché de Finlande', '🦅', null), P(1917, 99999, 'Finlande', '🇫🇮', null)],
  IS: [P(874, 1261, 'Islande viking', '⛵', ['Reykjavik', 'Þingvellir', 'Skálholt']), P(1262, 1917, 'Islande sous couronne danoise', '👑', ['Reykjavik', 'Akureyri', 'Skálholt']), P(1918, 1943, 'Royaume d\'Islande', '👑', null), P(1944, 99999, 'Islande', '🇮🇸', null)],
  RU: [P(-40000, 881, 'Steppes et forêts de l\'Est', '🦣', ['les rives de la Volga', 'Novgorod']), P(882, 1239, 'Rus\' de Kiev', '👑', ['Novgorod', 'Vladimir', 'Souzdal', 'Rostov', 'Smolensk', 'Moscou']),
    P(1240, 1479, 'Principautés russes sous la Horde d\'or', '🐎', ['Moscou', 'Novgorod', 'Tver', 'Vladimir', 'Riazan']), P(1480, 1546, 'Grande-principauté de Moscou', '👑', ['Moscou', 'Novgorod', 'Tver', 'Pskov', 'Smolensk']),
    P(1547, 1720, 'Tsarat de Russie', '👑', ['Moscou', 'Novgorod', 'Kazan', 'Smolensk', 'Arkhangelsk', 'Astrakhan', 'Saint-Pétersbourg']), RUSE(1721, 1916, null), P(1917, 1921, 'Russie révolutionnaire', '🚩', null),
    URSS('RU', 1922, 1991), P(1992, 99999, 'Russie', '🇷🇺', null)],
  UA: [P(-40000, 881, 'Steppes pontiques', '🐎', ['les rives du Dniepr', 'les steppes de Crimée']), P(882, 1239, 'Rus\' de Kiev', '👑', ['Kiev', 'Tchernihiv', 'Pereïaslav', 'Galitch']), P(1240, 1648, 'Ruthénie polono-lituanienne', '👑', ['Kiev', 'Lemberg', 'Loutsk', 'Tchernihiv']),
    P(1649, 1763, 'Hetmanat cosaque', '⚔️', ['Kiev', 'Tchyhyryne', 'Batouryne', 'Poltava', 'Lemberg']), RUSE(1764, 1916, null), P(1917, 1921, 'République populaire ukrainienne', '🇺🇦', null), URSS('UA', 1922, 1991), P(1992, 99999, 'Ukraine', '🇺🇦', null)],
  BY: [P(-40000, 1239, 'Marais de Polésie', '🌲', ['Polotsk', 'Tourov']), P(1240, 1568, 'Grand-duché de Lituanie', '👑', ['Minsk', 'Polotsk', 'Vitebsk', 'Grodno']), P(1569, 1794, 'République des Deux Nations', '👑', ['Minsk', 'Vitebsk', 'Grodno', 'Brest-Litovsk']),
    RUSE(1795, 1917, null), URSS('BY', 1918, 1991), P(1992, 99999, 'Biélorussie', '🇧🇾', null)],
  LT: [P(-3000, 1235, 'Terres baltes', '🌲', ['les forêts baltes', 'Kernavė']), P(1236, 1568, 'Grand-duché de Lituanie', '👑', ['Vilnius', 'Trakai', 'Kaunas']), P(1569, 1794, 'République des Deux Nations', '👑', ['Vilnius', 'Kaunas', 'Trakai']),
    RUSE(1795, 1917, null), P(1918, 1939, 'Lituanie', '🇱🇹', ['Kaunas', 'Memel', 'Šiauliai', 'Panevėžys']), URSS('LT', 1940, 1990), P(1991, 99999, 'Lituanie', '🇱🇹', null)],
  LV: [P(-3000, 1200, 'Terres baltes', '🌲', ['les forêts baltes', 'Riga']), P(1201, 1560, 'Livonie', '⚔️', ['Riga', 'Dünaburg', 'Libau']), P(1561, 1720, 'Livonie suédoise et polonaise', '👑', ['Riga', 'Dünaburg', 'Libau']),
    RUSE(1721, 1917, null), P(1918, 1939, 'Lettonie', '🇱🇻', null), URSS('LV', 1940, 1990), P(1991, 99999, 'Lettonie', '🇱🇻', null)],
  EE: [P(-3000, 1218, 'Terres baltes', '🌲', ['les forêts baltes', 'Tartu']), P(1219, 1560, 'Estonie danoise et teutonique', '⚔️', ['Reval', 'Dorpat', 'Narva', 'Pernau']), P(1561, 1720, 'Estonie suédoise', '🇸🇪', ['Reval', 'Dorpat', 'Narva', 'Pernau']),
    RUSE(1721, 1917, null), P(1918, 1939, 'Estonie', '🇪🇪', null), URSS('EE', 1940, 1990), P(1991, 99999, 'Estonie', '🇪🇪', null)],
  MD: [P(-3000, 1345, 'Terres entre Prout et Dniestr', '🐎', ['les collines de Moldavie']), P(1346, 1811, 'Principauté de Moldavie', '👑', ['Iași', 'Chișinău', 'Soroca', 'Orhei']), RUSE(1812, 1917, ['Kichinev', 'Bender', 'Bălți', 'Soroca']),
    P(1918, 1939, 'Royaume de Roumanie', '👑', null), URSS('MD', 1940, 1991), P(1992, 99999, 'Moldavie', '🇲🇩', null)],
  GE: [P(-3000, 1007, 'Colchide et Ibérie', '🍇', ['Mtskheta', 'Koutaïssi', 'Tiflis']), P(1008, 1800, 'Royaume de Géorgie', '👑', ['Tiflis', 'Koutaïssi', 'Mtskheta', 'Gori']), RUSE(1801, 1917, ['Tiflis', 'Koutaïssi', 'Batoumi', 'Gori']),
    P(1918, 1920, 'République démocratique de Géorgie', '🇬🇪', null), URSS('GE', 1921, 1991), P(1992, 99999, 'Géorgie', '🇬🇪', null)],
  AM: [P(-3000, 1044, 'Royaume d\'Arménie', '👑', ['Erebouni', 'Ani', 'Artachat', 'Dvin']), P(1045, 1827, 'Arménie perse et ottomane', '☪️', ['Erevan', 'Etchmiadzine', 'Ani']), RUSE(1828, 1917, ['Erevan', 'Alexandropol', 'Etchmiadzine']),
    P(1918, 1920, 'République d\'Arménie', '🇦🇲', null), URSS('AM', 1921, 1991), P(1992, 99999, 'Arménie', '🇦🇲', null)],
  AZ: [P(-3000, 1746, 'Pays des feux éternels', '🔥', ['Bakou', 'Chamakhi', 'Gandja']), P(1747, 1812, 'Khanats du Caucase', '☪️', ['Bakou', 'Gandja', 'Chamakhi', 'Cheki']), RUSE(1813, 1917, ['Bakou', 'Elisabethpol', 'Chamakhi']),
    P(1918, 1919, 'République démocratique d\'Azerbaïdjan', '🇦🇿', null), URSS('AZ', 1920, 1991), P(1992, 99999, 'Azerbaïdjan', '🇦🇿', null)],
  KZ: [P(-3000, 1464, 'Grande Steppe', '🐎', ['la Grande Steppe', 'Otrar', 'Turkestan']), P(1465, 1846, 'Khanat kazakh', '🐎', ['Turkestan', 'Otrar', 'la Grande Steppe']), RUSE(1847, 1917, null), URSS('KZ', 1918, 1991), P(1992, 99999, 'Kazakhstan', '🇰🇿', null)],
  UZ: [P(-3000, 1369, 'Transoxiane', '🕌', ['Samarcande', 'Boukhara', 'Khiva']), P(1370, 1506, 'Empire timouride', '🕌', ['Samarcande', 'Boukhara', 'Hérat']), P(1507, 1864, 'Khanats de Boukhara et Khiva', '🕌', ['Boukhara', 'Khiva', 'Samarcande', 'Kokand']),
    RUSE(1865, 1917, ['Tachkent', 'Samarcande', 'Boukhara', 'Kokand']), URSS('UZ', 1918, 1991), P(1992, 99999, 'Ouzbékistan', '🇺🇿', null)],
  TM: [P(-3000, 1880, 'Déserts du Karakoum', '🐪', ['Merv', 'Nisa']), RUSE(1881, 1917, null), URSS('TM', 1918, 1991), P(1992, 99999, 'Turkménistan', '🇹🇲', null)],
  KG: [P(-3000, 1875, 'Monts Célestes', '🐎', ['les monts Tian', 'Och']), RUSE(1876, 1917, null), URSS('KG', 1918, 1991), P(1992, 99999, 'Kirghizstan', '🇰🇬', null)],
  TJ: [P(-3000, 1867, 'Montagnes du Pamir', '🏔️', ['le Pamir', 'Khodjent']), RUSE(1868, 1917, ['Khodjent', 'le Pamir']), URSS('TJ', 1918, 1991), P(1992, 99999, 'Tadjikistan', '🇹🇯', null)],
  MN: [P(-3000, 1205, 'Steppes mongoles', '🐎', ['les steppes de l\'Orkhon']), P(1206, 1367, 'Empire mongol', '🐎', ['Karakorum', 'les steppes de l\'Orkhon']), P(1368, 1690, 'Khanats mongols', '🐎', ['Karakorum', 'Ourga']),
    P(1691, 1910, 'Mongolie sous les Qing', '🐉', null), P(1911, 1923, 'Khanat de Mongolie', '🐎', null), P(1924, 1991, 'République populaire mongole', '⭐', null), P(1992, 99999, 'Mongolie', '🇲🇳', null)],
  RS: [P(-3000, 1216, 'Terres des Balkans', '🐗', ['Singidunum', 'Naissus', 'Ras']), P(1217, 1458, 'Royaume de Serbie', '👑', ['Belgrade', 'Kruševac', 'Smederevo', 'Prizren']), OTTO(1459, 1816, ['Belgrade', 'Niš', 'Smederevo']),
    P(1817, 1881, 'Principauté de Serbie', '👑', null), P(1882, 1917, 'Royaume de Serbie', '👑', null), ...YOUGO, P(1992, 2002, 'République fédérale de Yougoslavie', '🇷🇸', null), P(2003, 2005, 'Serbie-et-Monténégro', '🇷🇸', null), P(2006, 99999, 'Serbie', '🇷🇸', null)],
  HR: [P(-3000, 924, 'Illyrie', '🐗', ['Salona', 'Iader', 'Siscia']), P(925, 1101, 'Royaume de Croatie', '👑', ['Knin', 'Biograd', 'Split', 'Zagreb']), P(1102, 1526, 'Croatie hongroise', '👑', ['Zagreb', 'Split', 'Zara', 'Raguse']),
    P(1527, 1866, 'Croatie des Habsbourg', '🦅', ['Zagreb', 'Fiume', 'Raguse', 'Spalato']), AH(1867, 1917), ...YOUGO.slice(0, 2), P(1941, 1944, 'État indépendant de Croatie', '⚔️', null), YOUGO[3], P(1992, 99999, 'Croatie', '🇭🇷', null)],
  SI: [P(-3000, 1277, 'Alpes juliennes', '🐗', ['Emona', 'Celeia', 'Poetovio']), P(1278, 1866, 'Carniole des Habsbourg', '🦅', ['Laibach', 'Marbourg', 'Celje']), AH(1867, 1917), ...YOUGO, P(1992, 99999, 'Slovénie', '🇸🇮', null)],
  BA: [P(-3000, 1376, 'Illyrie', '🐗', ['les montagnes de Bosnie']), P(1377, 1462, 'Royaume de Bosnie', '👑', ['Jajce', 'Bobovac', 'Visoko']), OTTO(1463, 1877, ['Sarajevo', 'Mostar', 'Banja Luka', 'Travnik']), AH(1878, 1917), ...YOUGO, P(1992, 99999, 'Bosnie-Herzégovine', '🇧🇦', null)],
  ME: [P(-3000, 1515, 'Zeta', '🐗', ['Cetinje', 'Kotor', 'Budva']), P(1516, 1909, 'Principauté du Monténégro', '👑', ['Cetinje', 'Kotor', 'Budva', 'Podgorica']), P(1910, 1917, 'Royaume du Monténégro', '👑', ['Cetinje', 'Podgorica', 'Nikšić']), ...YOUGO,
    P(1992, 2002, 'République fédérale de Yougoslavie', '🇷🇸', null), P(2003, 2005, 'Serbie-et-Monténégro', '🇷🇸', null), P(2006, 99999, 'Monténégro', '🇲🇪', null)],
  MK: [P(-3000, -147, 'Royaume de Macédoine', '☀️', ['Pella', 'Stobi']), P(-146, 1391, 'Macédoine romaine et byzantine', '🦅', ['Scupi', 'Ohrid', 'Stobi']), OTTO(1392, 1912, ['Üsküb', 'Ohrid', 'Bitola']), P(1913, 1917, 'Royaume de Serbie', '👑', null),
    ...YOUGO, P(1992, 2018, 'Macédoine', '🇲🇰', null), P(2019, 99999, 'Macédoine du Nord', '🇲🇰', null)],
  XK: [P(-3000, 1454, 'Dardanie', '🐗', ['Ulpiana', 'Prizren']), OTTO(1455, 1912, ['Prizren', 'Pristina', 'Peć']), P(1913, 1917, 'Royaume de Serbie', '👑', null), ...YOUGO, P(1992, 1998, 'République fédérale de Yougoslavie', '🇷🇸', null),
    P(1999, 2007, 'Kosovo sous administration de l\'ONU', '🇺🇳', null), P(2008, 99999, 'Kosovo', '🇽🇰', null)],
  AL: [P(-3000, 1478, 'Illyrie', '🐗', ['Dyrrachium', 'Apollonia', 'Shkodër']), OTTO(1479, 1911, ['Shkodër', 'Durazzo', 'Berat', 'Elbasan', 'Tirana']), P(1912, 1938, 'Royaume d\'Albanie', '👑', null), P(1939, 1944, 'Albanie occupée', '⚔️', null),
    P(1945, 1991, 'République populaire socialiste d\'Albanie', '⭐', null), P(1992, 99999, 'Albanie', '🇦🇱', null)],
  BG: [P(-3000, 680, 'Thrace', '🐗', ['Serdica', 'Philippopolis', 'Odessos']), P(681, 1395, 'Royaumes bulgares', '👑', ['Pliska', 'Preslav', 'Tarnovo', 'Sofia']), OTTO(1396, 1877, ['Sofia', 'Plovdiv', 'Varna', 'Tarnovo', 'Roustchouk']),
    P(1878, 1907, 'Principauté de Bulgarie', '👑', null), P(1908, 1945, 'Royaume de Bulgarie', '👑', null), P(1946, 1989, 'République populaire de Bulgarie', '⭐', null), P(1990, 99999, 'Bulgarie', '🇧🇬', null)],
  RO: [P(-3000, 105, 'Dacie', '🐺', ['Sarmizegetusa', 'Apulum', 'Napoca']), P(106, 274, 'Dacie romaine', '🦅', ['Ulpia Traiana', 'Apulum', 'Napoca', 'Tomis']), P(275, 1329, 'Terres des Carpates', '🐺', ['les Carpates', 'Tomis']),
    P(1330, 1858, 'Valachie et Moldavie', '👑', ['Bucarest', 'Iași', 'Târgoviște', 'Brașov', 'Sibiu', 'Cluj']), P(1859, 1880, 'Principautés unies de Roumanie', '👑', null), P(1881, 1946, 'Royaume de Roumanie', '👑', null),
    P(1947, 1989, 'Roumanie communiste', '⭐', null), P(1990, 99999, 'Roumanie', '🇷🇴', null)],
  GR: [P(-40000, -3001, 'Rivages égéens', '🦣', ['les grottes de Pétralona']), P(-3000, -1101, 'Grèce mycénienne', '🏛️', ['Mycènes', 'Cnossos', 'Pylos', 'Tirynthe', 'Thèbes']), P(-1100, -147, 'Grèce antique', '🏛️', ['Athènes', 'Sparte', 'Corinthe', 'Thèbes', 'Delphes', 'Olympie', 'Argos']),
    P(-146, 1459, 'Grèce romaine et byzantine', '🦅', ['Athènes', 'Thessalonique', 'Corinthe', 'Mistra', 'Patras']), OTTO(1460, 1829, ['Athènes', 'Salonique', 'Patras', 'Nauplie', 'Larissa']), P(1830, 1923, 'Royaume de Grèce', '👑', null),
    P(1924, 1935, 'République hellénique', '🇬🇷', null), P(1936, 1940, 'Royaume de Grèce', '👑', null), P(1941, 1944, 'Grèce occupée', '⚔️', null), P(1945, 1966, 'Royaume de Grèce', '👑', null), P(1967, 1974, 'Grèce des colonels', '⚔️', null), P(1975, 99999, 'Grèce', '🇬🇷', null)],
  TR: [P(-40000, -3001, 'Anatolie', '🦣', ['Göbekli Tepe', 'Çatal Höyük']), P(-3000, -134, 'Asie Mineure', '🏛️', ['Troie', 'Éphèse', 'Hattousa', 'Milet', 'Pergame', 'Sardes', 'Byzance']), P(-133, 329, 'Asie romaine', '🦅', ['Éphèse', 'Pergame', 'Byzance', 'Nicée', 'Antioche']),
    P(330, 1076, 'Empire byzantin', '🦅', ['Constantinople', 'Nicée', 'Éphèse', 'Trébizonde', 'Smyrne']), P(1077, 1298, 'Sultanat seldjoukide de Roum', '☪️', ['Konya', 'Nicée', 'Kayseri', 'Sivas', 'Constantinople']),
    OTTO(1299, 1922, ['Constantinople', 'Smyrne', 'Andrinople', 'Brousse', 'Angora', 'Trébizonde', 'Konya', 'Adana', 'Alep']), P(1923, 99999, 'Turquie', '🇹🇷', null)],
  IR: [P(-3000, -551, 'Élam et Médie', '🏛️', ['Suse', 'Ecbatane', 'Anshan']), P(-550, 650, 'Empire perse', '🏛️', ['Persépolis', 'Suse', 'Pasargades', 'Ctésiphon', 'Ecbatane']), P(651, 1500, 'Perse', '🕌', ['Ispahan', 'Chiraz', 'Tabriz', 'Nichapour', 'Rey', 'Yazd']),
    P(1501, 1934, 'Perse', '🦁', ['Ispahan', 'Téhéran', 'Chiraz', 'Tabriz', 'Mashhad', 'Yazd', 'Kerman']), P(1935, 1978, 'Empire d\'Iran', '🦁', null), P(1979, 99999, 'République islamique d\'Iran', '🇮🇷', null)],
  IQ: [P(-3000, -540, 'Mésopotamie', '🏛️', ['Babylone', 'Ur', 'Ninive', 'Uruk', 'Assur', 'Akkad']), P(-539, 749, 'Mésopotamie perse', '🏛️', ['Babylone', 'Ctésiphon', 'Séleucie', 'Hatra']), P(750, 1533, 'Califat de Bagdad', '🕌', ['Bagdad', 'Bassora', 'Mossoul', 'Koufa', 'Samarra']),
    OTTO(1534, 1919, ['Bagdad', 'Bassora', 'Mossoul', 'Kirkouk', 'Najaf']), P(1932, 1957, 'Royaume d\'Irak', '👑', null), P(1958, 99999, 'Irak', '🇮🇶', null)],
  SY: [P(-3000, -64, 'Syrie antique', '🏛️', ['Damas', 'Alep', 'Ougarit', 'Ebla', 'Palmyre']), P(-63, 635, 'Syrie romaine', '🦅', ['Damas', 'Antioche', 'Palmyre', 'Alep', 'Apamée']), P(636, 1515, 'Bilad el-Cham', '🕌', ['Damas', 'Alep', 'Homs', 'Hama']),
    OTTO(1516, 1917, ['Damas', 'Alep', 'Homs', 'Hama', 'Lattaquié']), P(1918, 1919, 'Royaume arabe de Syrie', '👑', null), P(1947, 99999, 'Syrie', '🇸🇾', null)],
  LB: [P(-3000, -64, 'Phénicie', '⛵', ['Tyr', 'Sidon', 'Byblos', 'Béryte']), P(-63, 635, 'Phénicie romaine', '🦅', ['Béryte', 'Tyr', 'Sidon', 'Baalbek']), P(636, 1515, 'Mont-Liban', '🌲', ['Beyrouth', 'Tripoli', 'Sidon', 'Tyr']),
    OTTO(1516, 1917, ['Beyrouth', 'Tripoli', 'Sidon', 'Deir el-Qamar']), P(1918, 1919, 'Occupation alliée', '🏳️', null), P(1944, 99999, 'Liban', '🇱🇧', null)],
  JO: [P(-3000, 105, 'Terres de Moab et des Nabatéens', '🐪', ['Pétra', 'Rabbath Ammon', 'Gerasa']), P(106, 635, 'Arabie pétrée', '🦅', ['Pétra', 'Philadelphie', 'Gerasa', 'Bosra']), P(636, 1515, 'Terres de la Transjordanie', '🐪', ['Kerak', 'Salt', 'Irbid']),
    OTTO(1516, 1917, ['Salt', 'Kerak', 'Irbid', 'Amman']), P(1918, 1920, 'Royaume arabe de Syrie', '👑', null), P(1946, 1948, 'Royaume hachémite de Transjordanie', '👑', null), P(1949, 99999, 'Jordanie', '🇯🇴', null)],
  IL: [P(-3000, -1001, 'Pays de Canaan', '🏛️', ['Jéricho', 'Hazor', 'Megiddo', 'Ashkelon']), P(-1000, -64, 'Royaumes d\'Israël et de Juda', '👑', ['Jérusalem', 'Samarie', 'Hébron', 'Jaffa']), P(-63, 635, 'Judée romaine', '🦅', ['Jérusalem', 'Césarée', 'Jaffa', 'Tibériade']),
    P(636, 1515, 'Terre sainte', '✝️', ['Jérusalem', 'Acre', 'Jaffa', 'Tibériade', 'Nazareth']), OTTO(1516, 1917, ['Jérusalem', 'Jaffa', 'Haïfa', 'Nazareth', 'Hébron']), P(1918, 1919, 'Occupation britannique', '🇬🇧', null), P(1948, 99999, 'Israël', '🇮🇱', null)],
  PS: [P(-3000, -64, 'Pays de Canaan', '🏛️', ['Jéricho', 'Gaza', 'Hébron', 'Bethléem']), P(-63, 635, 'Judée romaine', '🦅', ['Gaza', 'Bethléem', 'Hébron', 'Jéricho']), P(636, 1515, 'Terre sainte', '✝️', ['Gaza', 'Hébron', 'Bethléem', 'Naplouse']),
    OTTO(1516, 1917, ['Gaza', 'Hébron', 'Bethléem', 'Naplouse', 'Ramallah']), P(1918, 1919, 'Occupation britannique', '🇬🇧', null), P(1948, 1966, 'Cisjordanie et Gaza', '🏳️', null), P(1967, 1993, 'Territoires palestiniens occupés', '🏳️', null), P(1994, 99999, 'Palestine', '🇵🇸', null)],
  SA: [P(-3000, 609, 'Arabie', '🐪', ['La Mecque', 'Yathrib', 'Taëf', 'les oasis du Nejd']), P(610, 1516, 'Hedjaz', '🕌', ['La Mecque', 'Médine', 'Taëf', 'Djeddah']), P(1517, 1915, 'Hedjaz ottoman et Nejd', '☪️', ['La Mecque', 'Médine', 'Djeddah', 'Riyad', 'Taëf']),
    P(1916, 1931, 'Royaumes du Hedjaz et du Nejd', '👑', ['La Mecque', 'Médine', 'Djeddah', 'Riyad', 'Taëf']), P(1932, 99999, 'Arabie saoudite', '🇸🇦', null)],
  YE: [P(-3000, 1517, 'Arabie heureuse', '☕', ['Sanaa', 'Marib', 'Aden', 'Zabid']), P(1518, 1917, 'Yémen', '☕', ['Sanaa', 'Aden', 'Moka', 'Zabid']), P(1918, 1961, 'Royaume du Yémen', '👑', ['Sanaa', 'Taëz', 'Hodeïda', 'Aden']),
    P(1962, 1989, 'Yémen du Nord et Yémen du Sud', '🏳️', null), P(1990, 99999, 'Yémen', '🇾🇪', null)],
  OM: [P(-3000, 1819, 'Oman', '⛵', ['Mascate', 'Sohar', 'Nizwa']), P(1820, 1969, 'Sultanat de Mascate et Oman', '👑', ['Mascate', 'Sohar', 'Nizwa', 'Salalah']), P(1970, 99999, 'Oman', '🇴🇲', null)],
  KW: [P(-3000, 1751, 'Rivages du Golfe', '🐪', ['les côtes du Golfe']), P(1752, 1960, 'Cheikhat du Koweït', '⛵', ['Koweït']), P(1961, 99999, 'Koweït', '🇰🇼', null)],
  BH: [P(-3000, 1782, 'Dilmoun', '⛵', ['Manama', 'Muharraq']), P(1783, 1970, 'Émirat de Bahreïn', '⛵', ['Manama', 'Muharraq']), P(1971, 99999, 'Bahreïn', '🇧🇭', null)],
  QA: [P(1868, 1970, 'Émirat du Qatar', '⛵', ['Doha', 'Al Wakrah']), P(1971, 99999, 'Qatar', '🇶🇦', null)],
  AF: [P(-3000, 1746, 'Khorassan', '🏔️', ['Kaboul', 'Hérat', 'Kandahar', 'Balkh', 'Ghazni']), P(1747, 1925, 'Émirat d\'Afghanistan', '🏔️', ['Kaboul', 'Kandahar', 'Hérat', 'Mazar-e Charif']), P(1926, 1972, 'Royaume d\'Afghanistan', '👑', null),
    P(1973, 1977, 'République d\'Afghanistan', '🇦🇫', null), P(1978, 1991, 'République démocratique d\'Afghanistan', '⭐', null), P(1992, 1995, 'État islamique d\'Afghanistan', '🇦🇫', null), P(1996, 2001, 'Émirat islamique d\'Afghanistan', '🏳️', null),
    P(2002, 2020, 'République islamique d\'Afghanistan', '🇦🇫', null), P(2021, 99999, 'Émirat islamique d\'Afghanistan', '🏳️', null)],
  EG: [P(-3000, -31, 'Égypte des pharaons', '🏺', ['Memphis', 'Thèbes', 'Alexandrie', 'Abydos', 'Héliopolis', 'Assouan']), P(-30, 640, 'Égypte romaine', '🦅', ['Alexandrie', 'Memphis', 'Thèbes', 'Péluse']),
    P(641, 1516, 'Égypte des califes et des sultans', '🕌', ['Le Caire', 'Alexandrie', 'Damiette', 'Fostat', 'Assouan']), OTTO(1517, 1866, ['Le Caire', 'Alexandrie', 'Damiette', 'Rosette', 'Assouan']), P(1867, 1881, 'Khédivat d\'Égypte', '☪️', null),
    P(1923, 1952, 'Royaume d\'Égypte', '👑', null), P(1953, 99999, 'Égypte', '🇪🇬', null)],
  LY: [P(-3000, -97, 'Cyrénaïque et Tripolitaine', '🏛️', ['Cyrène', 'Leptis Magna', 'Sabratha', 'Oea']), P(-96, 642, 'Libye romaine', '🦅', ['Leptis Magna', 'Cyrène', 'Sabratha', 'Oea']), P(643, 1550, 'Tripolitaine', '🕌', ['Tripoli', 'Benghazi', 'Misrata']),
    OTTO(1551, 1910, ['Tripoli', 'Benghazi', 'Misrata', 'Derna']), P(1943, 1950, 'Libye sous administration alliée', '🏳️', null), P(1951, 1968, 'Royaume de Libye', '👑', null), P(1969, 2010, 'Jamahiriya libyenne', '🟩', null), P(2011, 99999, 'Libye', '🇱🇾', null)],
  TN: [P(-3000, -815, 'Afrique du Nord', '🐪', ['les rivages de Byrsa']), P(-814, -147, 'Carthage', '⛵', ['Carthage', 'Utique', 'Hadrumète', 'Thapsus']), P(-146, 438, 'Afrique romaine', '🦅', ['Carthage', 'Utique', 'Thysdrus', 'Dougga', 'Hadrumète']),
    P(439, 669, 'Royaume vandale et Afrique byzantine', '⚔️', ['Carthage', 'Hadrumète']), P(670, 1573, 'Ifriqiya', '🕌', ['Kairouan', 'Tunis', 'Mahdia', 'Sousse', 'Sfax']), OTTO(1574, 1880, ['Tunis', 'Kairouan', 'Sousse', 'Sfax', 'Bizerte']), P(1957, 99999, 'Tunisie', '🇹🇳', null)],
  DZ: [P(-3000, -47, 'Numidie', '🐎', ['Cirta', 'Hippone', 'Siga', 'Icosium']), P(-46, 428, 'Afrique romaine', '🦅', ['Cirta', 'Hippone', 'Timgad', 'Caesarea', 'Icosium']), P(429, 1515, 'Maghreb central', '🕌', ['Tlemcen', 'Béjaïa', 'Constantine', 'Alger', 'Tiaret']),
    P(1516, 1829, 'Régence d\'Alger', '☪️', ['Alger', 'Oran', 'Constantine', 'Tlemcen', 'Bône', 'Béjaïa']), P(1963, 99999, 'Algérie', '🇩🇿', null)],
  MR: [P(-3000, 1902, 'Pays des Maures', '🐪', ['Chinguetti', 'Ouadane', 'Tichitt', 'Oualata']), P(1961, 99999, 'Mauritanie', '🇲🇷', null)],
  ML: [P(-3000, 1234, 'Empire du Ghana et cités du Niger', '🌍', ['Koumbi Saleh', 'Djenné', 'Gao', 'Tombouctou']), P(1235, 1469, 'Empire du Mali', '👑', ['Niani', 'Tombouctou', 'Djenné', 'Gao']), P(1470, 1590, 'Empire songhaï', '👑', ['Gao', 'Tombouctou', 'Djenné']),
    P(1591, 1879, 'Royaumes bambara et peul', '🌍', ['Ségou', 'Tombouctou', 'Djenné', 'Hamdallaye', 'Kaarta']), P(1961, 99999, 'Mali', '🇲🇱', null)],
  NE: [P(-3000, 1899, 'Sahel et cités haoussa', '🐪', ['Agadez', 'Zinder', 'Birni Ngazargamu', 'Say']), P(1961, 99999, 'Niger', '🇳🇪', null)],
  BF: [P(-3000, 1895, 'Royaumes mossi', '👑', ['Ouagadougou', 'Yatenga', 'Tenkodogo', 'Kong']), P(1961, 1983, 'Haute-Volta', '🏳️', null), P(1984, 99999, 'Burkina Faso', '🇧🇫', null)],
  GN: [P(-3000, 1724, 'Hautes terres du Fouta', '🌍', ['Timbo', 'Kankan', 'Labé']), P(1725, 1890, 'Imamat du Fouta-Djalon', '☪️', ['Timbo', 'Labé', 'Kankan']), P(1959, 99999, 'Guinée', '🇬🇳', null)],
  CI: [P(-3000, 1892, 'Royaumes akan et baoulé', '👑', ['Kong', 'Bondoukou', 'Grand-Bassam', 'Sakassou']), P(1961, 99999, 'Côte d\'Ivoire', '🇨🇮', null)],
  BJ: [P(-3000, 1599, 'Golfe du Bénin', '🌍', ['Allada', 'Ouidah']), P(1600, 1893, 'Royaume du Dahomey', '👑', ['Abomey', 'Ouidah', 'Porto-Novo', 'Allada']), P(1961, 1974, 'Dahomey', '🇧🇯', null), P(1975, 1989, 'République populaire du Bénin', '⭐', null), P(1990, 99999, 'Bénin', '🇧🇯', null)],
  TG: [P(-3000, 1883, 'Pays éwé et kabyè', '🌍', ['Notsé', 'Aného', 'Lomé']), P(1961, 99999, 'Togo', '🇹🇬', null)],
  CM: [P(-3000, 1883, 'Royaumes bamoun et sultanats du Nord', '👑', ['Foumban', 'Garoua', 'Douala', 'Maroua']), P(1961, 99999, 'Cameroun', '🇨🇲', null)],
  NG: [P(-3000, 999, 'Pays nok', '🗿', ['les collines de Nok', 'Ifé']), P(1000, 1860, 'Royaumes d\'Ifé, du Bénin et cités haoussa', '👑', ['Ifé', 'Benin City', 'Oyo', 'Kano', 'Katsina', 'Zaria', 'Sokoto']), P(1961, 99999, 'Nigeria', '🇳🇬', null)],
  GH: [P(-3000, 1669, 'Pays akan', '🌍', ['Bono Manso', 'Begho', 'Elmina']), P(1670, 1873, 'Empire ashanti', '👑', ['Kumasi', 'Elmina', 'Cape Coast', 'Accra']), P(1957, 99999, 'Ghana', '🇬🇭', null)],
  CD: [P(-3000, 1389, 'Forêts du bassin du Congo', '🌳', ['les rives du fleuve Congo', 'les forêts de l\'Ituri']), P(1390, 1884, 'Royaume Kongo et royaumes luba', '👑', ['Mbanza Kongo', 'Kabongo', 'Musumba']),
    P(1960, 1970, 'République du Congo', '🇨🇩', null), P(1971, 1996, 'Zaïre', '🟩', null), P(1997, 99999, 'RD Congo', '🇨🇩', null)],
  CG: [P(-3000, 1879, 'Royaumes de Loango et Téké', '👑', ['Loango', 'Mbé']), P(1961, 1969, 'Congo-Brazzaville', '🇨🇬', null), P(1970, 1991, 'République populaire du Congo', '⭐', null), P(1992, 99999, 'Congo-Brazzaville', '🇨🇬', null)],
  AO: [P(-3000, 1574, 'Royaumes Kongo et Ndongo', '👑', ['Mbanza Kongo', 'Kabasa']), P(1975, 99999, 'Angola', '🇦🇴', null)],
  MZ: [P(-3000, 1497, 'Empire du Monomotapa et cités swahilies', '👑', ['Sofala', 'Ilha de Moçambique', 'Zumbo']), P(1975, 99999, 'Mozambique', '🇲🇿', null)],
  ZW: [P(-3000, 1449, 'Royaume du Grand Zimbabwe', '👑', ['le Grand Zimbabwe', 'Mapungubwe']), P(1450, 1887, 'Royaumes du Mutapa et du Rozvi', '👑', ['le Grand Zimbabwe', 'Khami', 'Danangombe']), P(1980, 99999, 'Zimbabwe', '🇿🇼', null)],
  ZA: [P(-40000, 1651, 'Terres des Khoïkhoï et des Bantous', '🦓', ['le Cap des Tempêtes', 'les plaines du Natal', 'le Highveld']), P(1911, 1960, 'Union sud-africaine', '🇿🇦', null), P(1961, 1993, 'Afrique du Sud de l\'apartheid', '🇿🇦', null), P(1994, 99999, 'Afrique du Sud', '🇿🇦', null)],
  KE: [P(-3000, 1894, 'Côte swahilie et hautes terres', '⛵', ['Mombasa', 'Malindi', 'Lamu', 'Gede']), P(1964, 99999, 'Kenya', '🇰🇪', null)],
  TZ: [P(-3000, 1884, 'Sultanat de Zanzibar et côte swahilie', '⛵', ['Zanzibar', 'Kilwa', 'Bagamoyo', 'Tabora']), P(1962, 1963, 'Tanganyika', '🇹🇿', null), P(1964, 99999, 'Tanzanie', '🇹🇿', null)],
  UG: [P(-3000, 1893, 'Royaume du Buganda', '👑', ['Mengo', 'Entebbe', 'Bunyoro']), P(1963, 99999, 'Ouganda', '🇺🇬', null)],
  RW: [P(-3000, 1915, 'Royaume du Rwanda', '👑', ['Nyanza', 'Rubengera']), P(1962, 99999, 'Rwanda', '🇷🇼', null)], BI: [P(-3000, 1915, 'Royaume du Burundi', '👑', ['Gitega', 'Muramvya']), P(1962, 99999, 'Burundi', '🇧🇮', null)],
  ET: [P(-3000, 99, 'Pays de Pount', '🌍', ['Yeha', 'Aksoum']), P(100, 939, 'Royaume d\'Aksoum', '👑', ['Aksoum', 'Adulis']), P(940, 1269, 'Royaumes d\'Éthiopie', '👑', ['Lalibela', 'Aksoum']), P(1270, 1935, 'Empire d\'Éthiopie', '👑', ['Gondar', 'Aksoum', 'Lalibela', 'Harar', 'Addis-Abeba']),
    P(1941, 1974, 'Empire d\'Éthiopie', '👑', null), P(1975, 1990, 'Éthiopie socialiste', '⭐', null), P(1991, 99999, 'Éthiopie', '🇪🇹', null)],
  SO: [P(-3000, 1888, 'Sultanats somalis', '☪️', ['Mogadiscio', 'Zeila', 'Berbera', 'Merca']), P(1960, 99999, 'Somalie', '🇸🇴', null)],
  SD: [P(-3000, 349, 'Royaume de Koush', '🏺', ['Méroé', 'Napata', 'Kerma']), P(350, 1503, 'Royaumes nubiens', '✝️', ['Dongola', 'Soba', 'Faras']), P(1504, 1820, 'Sultanat de Sennar', '☪️', ['Sennar', 'Suakin', 'Dongola']),
    P(1821, 1884, 'Soudan égyptien', '☪️', ['Khartoum', 'Suakin', 'Dongola']), P(1885, 1898, 'État mahdiste', '☪️', ['Omdurman', 'Khartoum', 'Suakin']), P(1956, 99999, 'Soudan', '🇸🇩', null)],
  MG: [P(-3000, 1539, 'Île Rouge', '🦎', ['les hautes terres', 'les côtes de Tamatave']), P(1540, 1895, 'Royaume de Madagascar', '👑', ['Tananarive', 'Ambohimanga', 'Tamatave', 'Majunga']), P(1961, 99999, 'Madagascar', '🇲🇬', null)],
  MX: [P(-40000, -1201, 'Terres de Mésoamérique', '🌵', ['les hauts plateaux', 'les jungles du Yucatán']), P(-1200, 1324, 'Mésoamérique', '🗿', ['Teotihuacan', 'Monte Albán', 'Chichén Itzá', 'Tula', 'Palenque', 'Uxmal']),
    P(1325, 1520, 'Empire aztèque', '🦅', ['Tenochtitlan', 'Texcoco', 'Tlatelolco', 'Tlacopan', 'Cholula']), P(1821, 1823, 'Empire mexicain', '👑', null), P(1824, 99999, 'Mexique', '🇲🇽', null)],
  PE: [P(-40000, 1437, 'Andes', '🦙', ['Caral', 'Chavín', 'Chan Chan', 'Nazca', 'Cuzco']), P(1438, 1541, 'Empire inca', '☀️', ['Cuzco', 'Machu Picchu', 'Cajamarca', 'Quito', 'Ollantaytambo']), P(1821, 99999, 'Pérou', '🇵🇪', null)],
  BO: [P(-40000, 1537, 'Altiplano', '🦙', ['Tiwanaku', 'le lac Titicaca', 'Potosí']), P(1825, 99999, 'Bolivie', '🇧🇴', null)],
  EC: [P(-40000, 1533, 'Royaume de Quito', '☀️', ['Quito', 'Tomebamba', 'Ingapirca']), P(1822, 1829, 'Grande Colombie', '🇨🇴', null), P(1830, 99999, 'Équateur', '🇪🇨', null)],
  CO: [P(-40000, 1537, 'Pays muisca', '💛', ['Bacatá', 'Tunja', 'Ciudad Perdida']), P(1819, 1830, 'Grande Colombie', '🇨🇴', null), P(1831, 1885, 'Nouvelle-Grenade', '🇨🇴', null), P(1886, 99999, 'Colombie', '🇨🇴', null)],
  VE: [P(-40000, 1521, 'Côtes caribéennes', '🌴', ['le lac de Maracaibo', 'les plaines de l\'Orénoque']), P(1811, 1830, 'Grande Colombie', '🇨🇴', null), P(1831, 99999, 'Venezuela', '🇻🇪', null)],
  AR: [P(-40000, 1579, 'Pampa et Patagonie', '🐎', ['la Pampa', 'la Patagonie', 'la vallée de Calchaquí']), P(1816, 1860, 'Provinces-Unies du Río de la Plata', '☀️', ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'Salta']), P(1861, 99999, 'Argentine', '🇦🇷', null)],
  CL: [P(-40000, 1540, 'Terres mapuches', '🏔️', ['l\'Araucanie', 'le désert d\'Atacama']), P(1818, 99999, 'Chili', '🇨🇱', null)],
  CU: [P(-40000, 1510, 'Cuba taïno', '🌴', ['les villages taïnos', 'la baie de Jagua']), P(1898, 1901, 'Cuba occupée par les États-Unis', '🇺🇸', null), P(1902, 1958, 'République de Cuba', '🇨🇺', null), P(1959, 99999, 'Cuba', '🇨🇺', null)],
  PH: [P(-3000, 1564, 'Archipel des barangays', '⛵', ['Tondo', 'Cebu', 'Butuan', 'Maynila']), P(1898, 1945, 'Philippines américaines', '🇺🇸', ['Manille', 'Cebu', 'Davao', 'Baguio', 'Iloilo']), P(1946, 99999, 'Philippines', '🇵🇭', null)],
  ID: [P(-3000, 1292, 'Archipel de la Sonde', '⛵', ['Palembang', 'Borobudur', 'Prambanan']), P(1293, 1527, 'Empire de Majapahit', '👑', ['Trowulan', 'Malacca', 'Bali']), P(1528, 1601, 'Sultanats de l\'archipel', '☪️', ['Banten', 'Demak', 'Aceh', 'Ternate']), P(1946, 99999, 'Indonésie', '🇮🇩', null)],
  MY: [P(-3000, 1399, 'Péninsule malaise', '⛵', ['Kedah', 'Langkasuka']), P(1400, 1823, 'Sultanat de Malacca et royaumes malais', '☪️', ['Malacca', 'Johor', 'Kedah', 'Pahang']), P(1958, 1962, 'Fédération de Malaisie', '🇲🇾', null), P(1963, 99999, 'Malaisie', '🇲🇾', null)],
  SG: [P(1819, 1963, 'Singapour britannique', '🇬🇧', ['Singapour']), P(1964, 1964, 'Malaisie', '🇲🇾', ['Singapour']), P(1965, 99999, 'Singapour', '🇸🇬', null)],
  VN: [P(-3000, 938, 'Pays des Lạc Việt', '🐉', ['Cổ Loa', 'les rizières du fleuve Rouge']), P(939, 1801, 'Đại Việt', '🐉', ['Thăng Long', 'Hội An', 'Hué', 'Phố Hiến']), P(1802, 1857, 'Empire du Viêt Nam', '🐉', ['Hué', 'Thăng Long', 'Gia Định', 'Hội An']),
    P(1955, 1975, 'Viêt Nam divisé', '🏳️', ['Hanoï', 'Saïgon', 'Hué', 'Haïphong', 'Da Nang']), P(1976, 99999, 'Vietnam', '🇻🇳', null)],
  KH: [P(-3000, 801, 'Royaume du Funan', '🐘', ['Óc Eo', 'Angkor Borei']), P(802, 1431, 'Empire khmer', '🐘', ['Angkor', 'Yasodharapura', 'Koh Ker']), P(1432, 1862, 'Royaume du Cambodge', '👑', ['Oudong', 'Phnom Penh', 'Longvek']),
    P(1954, 1969, 'Royaume du Cambodge', '👑', null), P(1970, 1974, 'République khmère', '🇰🇭', null), P(1975, 1978, 'Kampuchéa démocratique', '⚔️', ['Phnom Penh', 'les campagnes', 'les rizières de Battambang']), P(1979, 1992, 'République populaire du Kampuchéa', '⭐', null), P(1993, 99999, 'Cambodge', '🇰🇭', null)],
  LA: [P(1353, 1706, 'Royaume du Lan Xang', '🐘', ['Luang Prabang', 'Vientiane']), P(1707, 1892, 'Royaumes lao', '🐘', ['Luang Prabang', 'Vientiane', 'Champassak']), P(1954, 1974, 'Royaume du Laos', '👑', null), P(1975, 99999, 'Laos', '🇱🇦', null)],
  MM: [P(849, 1297, 'Royaume de Pagan', '🛕', ['Pagan', 'Thaton']), P(1298, 1823, 'Royaumes birmans', '🛕', ['Ava', 'Pégou', 'Amarapura', 'Mandalay']), P(1949, 1988, 'Union birmane', '🇲🇲', ['Rangoun', 'Mandalay', 'Moulmein']), P(1989, 99999, 'Birmanie', '🇲🇲', null)],
  LK: [P(-3000, 1795, 'Royaumes de Ceylan', '🐘', ['Anuradhapura', 'Polonnaruwa', 'Kandy', 'Kotte', 'Galle']), P(1949, 1971, 'Ceylan', '🇱🇰', null), P(1972, 99999, 'Sri Lanka', '🇱🇰', null)],
  IN: [P(-3000, -1501, 'Vallée de l\'Indus', '🏺', ['Mohenjo-daro', 'Harappa', 'Lothal']), P(-1500, 1525, 'Royaumes de l\'Inde', '🐘', ['Pataliputra', 'Delhi', 'Vijayanagara', 'Kanchipuram', 'Ujjain', 'Varanasi']),
    P(1526, 1756, 'Empire moghol', '🕌', ['Delhi', 'Agra', 'Lahore', 'Fatehpur Sikri', 'Hyderabad', 'Surate']), P(1948, 99999, 'Inde', '🇮🇳', null)],
  PK: [P(-3000, 1525, 'Vallée de l\'Indus', '🏺', ['Harappa', 'Taxila', 'Lahore', 'Multan']), P(1526, 1756, 'Empire moghol', '🕌', ['Lahore', 'Multan', 'Peshawar', 'Thatta']), P(1948, 99999, 'Pakistan', '🇵🇰', null)],
  BD: [P(-3000, 1525, 'Bengale', '🐅', ['Gauda', 'Sonargaon', 'Dacca']), P(1526, 1756, 'Bengale moghol', '🕌', ['Dacca', 'Chittagong', 'Mourshidabad']), P(1948, 1971, 'Pakistan oriental', '🇵🇰', null), P(1972, 99999, 'Bangladesh', '🇧🇩', null)],
  NP: [P(-3000, 1767, 'Royaumes de la vallée de Katmandou', '🏔️', ['Katmandou', 'Patan', 'Bhaktapur']), P(1768, 2007, 'Royaume du Népal', '👑', null), P(2008, 99999, 'Népal', '🇳🇵', null)],
  CN: [P(-40000, -3001, 'Terres du fleuve Jaune', '🦣', ['les grottes de Zhoukoudian', 'les rives du fleuve Jaune']), P(-3000, -222, 'Royaumes chinois', '🐉', ['Anyang', 'Luoyang', 'Xianyang', 'Linzi', 'Handan']),
    P(-221, 1911, 'Empire chinois', '🐉', ['Chang\'an', 'Luoyang', 'Pékin', 'Nankin', 'Hangzhou', 'Canton', 'Kaifeng', 'Suzhou']), P(1912, 1948, 'République de Chine', '🇹🇼', ['Pékin', 'Shanghai', 'Nankin', 'Canton', 'Wuhan', 'Chongqing', 'Tianjin', 'Harbin']), P(1949, 99999, 'Chine', '🇨🇳', null)],
  TW: [P(1624, 1661, 'Formose hollandaise', '🦁', ['Fort Zeelandia', 'Tainan']), P(1662, 1894, 'Formose', '🐉', ['Tainan', 'Taipei', 'Lukang']), P(1895, 1945, 'Formose japonaise', '🇯🇵', ['Taihoku', 'Tainan', 'Takao', 'Taichū']), P(1946, 99999, 'Taïwan', '🇹🇼', null)],
  KR: [P(-3000, 917, 'Royaumes de Corée', '🐯', ['Gyeongju', 'Pyongyang', 'Buyeo']), P(918, 1391, 'Royaume de Goryeo', '🐯', ['Kaesong', 'Hanyang', 'Gyeongju']), P(1392, 1896, 'Royaume de Joseon', '👑', ['Hanyang', 'Kaesong', 'Pyongyang', 'Busan', 'Gyeongju']),
    P(1897, 1909, 'Empire coréen', '👑', ['Hanyang', 'Busan', 'Incheon', 'Pyongyang']), P(1910, 1944, 'Corée sous domination japonaise', '🇯🇵', ['Keijō', 'Busan', 'Incheon', 'Daegu', 'Pyongyang']), P(1945, 1947, 'Corée occupée', '🏳️', null), P(1948, 99999, 'Corée du Sud', '🇰🇷', null)],
  KP: [P(1945, 1947, 'Corée occupée', '🏳️', ['Pyongyang', 'Hamhung', 'Chongjin']), P(1948, 99999, 'Corée du Nord', '🇰🇵', null)],
  NZ: [P(1250, 1839, 'Aotearoa', '🌿', ['la baie des Îles', 'les rives du Waikato', 'Rotorua']), P(1908, 99999, 'Nouvelle-Zélande', '🇳🇿', null)],
  HT: [P(-40000, 1491, 'Ayiti', '🌴', ['les villages taïnos']), P(1492, 1696, 'Hispaniola', '⛵', ['La Isabela', 'Saint-Domingue']), P(1804, 99999, 'Haïti', '🇭🇹', null)]
});
REACH_FROM.KP = 1945; REACH_FROM.NZ = 1250; REACH_FROM.HT = -40000;
/* Autriche-Hongrie, URSS, Yougoslavie : des cités dans les années communistes ou impériales */
placeInfo = (orig => (cc = S ? S.p.country : 'FR', y = yearNow()) => {
  const r = orig(cc, y); const c = r.cities.map(x => cityAt(x, y)).filter((x, i, a) => a.indexOf(x) === i);
  return c.join() === r.cities.join() ? r : Object.assign({}, r, { cities: c });
})(placeInfo);

/* ---------- La RDA, pays jouable de 1949 à 1990 ---------- */
COUNTRIES.DD = { n: 'Allemagne de l\'Est (RDA)', f: '⚒️', lang: 'de', names: 'de', sal: .45, cost: .35, tax: .9, jail: 1.6,
  cities: ['Berlin-Est', 'Leipzig', 'Dresde', 'Karl-Marx-Stadt', 'Magdebourg', 'Rostock', 'Halle', 'Erfurt', 'Potsdam', 'Iéna'], note: 'Le paradis des travailleurs, à condition de ne pas vouloir partir. Dix ans d\'attente pour une Trabant.' };
CUR_BY_CC.DD = { cur: { u: 'marks de la RDA', sym: 'M', f: 2 } };
REACH_FROM.DD = 1949; REACH_TO.DD = 1989; FAR.DD = .5;
VISA_BY_CC.DD = { travail: { base: .2, deg: 0, fee: 50, m: 6 }, etudes: { fee: 50, m: 6 } };
ev({ id: 'rda_mur', title: 'Le Mur', keep: true,
  t: () => 'Dans la nuit du 12 au 13 août, des soldats déroulent des barbelés à travers Berlin. En quelques jours, un mur de béton coupe la ville en deux. Des familles sont séparées d\'une rue à l\'autre.',
  c: [['Rester et faire profil bas', () => { fx({ happy: -8 }); return ['Tu baisses la tête. Le soir, tu regardes la télé de l\'Ouest, le son tout bas.', 'n']; }],
    ['Tenter de passer avant qu\'il soit fini', () => tryFlee(.55)]] });
ev({ id: 'rda_stasi', title: 'Un monsieur de la Stasi', keep: true,
  t: () => 'Un homme en imperméable t\'attend à la sortie du travail. Il est du ministère de la Sécurité d\'État. Il voudrait que tu lui racontes, de temps en temps, ce que disent tes collègues et tes voisins.',
  c: [['Accepter (et devenir indic)', () => { fx({ money: rnd(500, 1500), happy: -6 }); S.p.flags.stasi = 1; return ['Tu signes. Tu as un nom de code et un rendez-vous par mois dans un appartement vide. Tu ne te regardes plus tout à fait pareil dans la glace.', 'b']; }],
    ['Refuser poliment', () => { if (chance(.3)) { fx({ happy: -6 }); return ['Ta demande de logement passe en bas de la pile. Ta promotion aussi. Bizarre, hein.', 'b']; } return ['L\'homme range son carnet. « Réfléchissez-y. » Tu n\'en entends plus parler.', 'n']; }],
    ['Prévenir tes amis', () => { if (chance(.2)) { arrest(rnd(1, 3), G('Condamné pour « agitation contre l\'État ».', 'Condamnée pour « agitation contre l\'État ».')); return [G('Un de tes amis était déjà indic. Tu as été arrêté.', 'Un de tes amis était déjà indic. Tu as été arrêtée.'), 'b']; } fx({ happy: 4 }); return ['Tes amis te remercient. Désormais, vous parlez politique la radio à fond.', 'g']; }]] });
ev({ id: 'rda_trabant', title: 'La Trabant', keep: true,
  t: () => S.p.flags.trabant ? 'Après des années d\'attente, ta Trabant est enfin livrée ! Carrosserie en plastique, moteur deux temps, 26 chevaux de pure fierté.' : 'Tu t\'inscris sur la liste d\'attente pour une Trabant. Délai annoncé : entre dix et quinze ans.',
  c: [[() => S.p.flags.trabant ? 'Faire le tour du quartier' : 'S\'inscrire quand même', () => { if (S.p.flags.trabant) { if (typeof addAsset === 'function') addAsset({ k: 'car', n: 'Trabant 601', value: 3000 }); S.p.flags.trabant = 2; fx({ happy: 15 }); return ['Tout l\'immeuble sort pour voir. Le voisin du dessous, inscrit deux ans avant toi, fait la tête.', 'big']; } S.p.flags.trabant = 1; S.p.flags.trabantY = yearNow() + rnd(10, 15); return ['Tu as ton numéro. Tu le gardes précieusement, comme un ticket de loto.', 'n']; }]] });
ev({ id: 'rda_fuite', title: 'Passer à l\'Ouest', keep: true,
  t: () => 'Un ami te glisse qu\'il connaît un passeur. Tunnel, double fond de voiture, ou montgolfière : il y a toujours une idée folle qui circule.',
  c: [['Tenter le coup', () => tryFlee(.4)], ['Trop dangereux', () => ['Tu refuses. Tu fais bien, ou pas. Tu ne le sauras jamais.', 'n']]] });
function tryFlee(c) {
  if (chance(c)) { const r = moveTo('DE', pick(['Berlin-Ouest', 'Hambourg', 'Munich', 'Francfort']), 'voyage'); S.p.flags.republikflucht = 1; if (!S.p.cits.includes('DE')) S.p.cits.push('DE'); fx({ happy: 15 }); return [`Tu as réussi ! Tu passes à l'Ouest. ${r[0]} Ta famille restée à l'Est va avoir des ennuis, mais tu es libre.`, 'big']; }
  if (chance(.15)) { die('en tentant de franchir le Mur.'); return ['…', 'x']; }
  arrest(rnd(1, 4), G('Condamné pour « fuite de la République ».', 'Condamnée pour « fuite de la République ».')); return [G('Les gardes-frontières t\'ont arrêté. Prison, puis peut-être un jour rachat par l\'Ouest.', 'Les gardes-frontières t\'ont arrêtée. Prison, puis peut-être un jour rachat par l\'Ouest.'), 'b'];
}
ev({ id: 'rda_chute', title: 'Le Mur tombe', keep: true,
  t: () => 'Le 9 novembre, un porte-parole du régime annonce par erreur que les frontières sont ouvertes « immédiatement ». Des milliers de Berlinois se ruent vers le Mur. Les gardes, débordés, ouvrent les barrières.',
  c: [['Foncer au Mur avec un marteau', () => { fx({ happy: 30 }); S.p.flags.mauerfall = 1; return ['Tu grimpes sur le Mur, tu tapes dedans au marteau, des inconnus de l\'Ouest te tendent des bananes et du mousseux. La plus belle nuit de ta vie.', 'big']; }],
    ['Regarder ça à la télé, incrédule', () => { fx({ happy: 15 }); return ['Tu regardes les images en boucle. Tu ne réalises pas. Demain, tu iras voir.', 'g']; }]] });
function rdaYear() {
  const p = S.p, y = yearNow(); if (!p || S.dead) return;
  if (p.country === 'DD') {
    if (y === 1961 && !p.flags.rdaMur && p.age >= 6) { p.flags.rdaMur = 1; queue('rda_mur'); return; }
    if (y === 1989 && !p.flags.rdaChute && p.age >= 5) { p.flags.rdaChute = 1; queue('rda_chute'); return; }
    if (y >= 1990) {
      p.country = 'DE'; if (!p.cits.includes('DE')) p.cits = p.cits.map(c => c === 'DD' ? 'DE' : c); if (!p.cits.includes('DE')) p.cits.push('DE');
      if (p.city === 'Berlin-Est') p.city = 'Berlin'; if (p.city === 'Karl-Marx-Stadt') p.city = 'Chemnitz';
      say(G('3 octobre 1990 : réunification ! La RDA disparaît. Tu te réveilles citoyen de l\'Allemagne unifiée, avec des marks de l\'Ouest plein les poches et une Trabant qui ne vaut plus rien.', '3 octobre 1990 : réunification ! La RDA disparaît. Tu te réveilles citoyenne de l\'Allemagne unifiée, avec des marks de l\'Ouest plein les poches et une Trabant qui ne vaut plus rien.'), 'big', 'Réunification'); return;
    }
    if (p.flags.trabant === 1 && y >= p.flags.trabantY) { queue('rda_trabant'); return; }
    if (p.age >= 18 && !p.flags.trabant && chance(.15)) { queue('rda_trabant'); return; }
    if (p.age >= 20 && !p.flags.stasiAsk && chance(.06)) { p.flags.stasiAsk = 1; queue('rda_stasi'); return; }
    if (p.age >= 18 && y >= 1962 && y <= 1988 && chance(.03) && !lim0('rda_fuite')) { p.flags.rda_fuite = y; queue('rda_fuite'); }
  }
}

/* ---------- Le pays change de nom autour de toi ---------- */
const RENAME_TXT = { URSS: 'La révolution est passée par là : ton pays fait désormais partie de l\'URSS, l\'Union des républiques socialistes soviétiques.', Russie: 'L\'URSS n\'existe plus. Le drapeau rouge descend du Kremlin le soir de Noël. Tu vis désormais en Russie, et tout est à réinventer, surtout le prix du pain.',
  'Yougoslavie': 'La guerre est finie. Tito proclame la Yougoslavie socialiste fédérative.', 'Turquie': 'Mustafa Kemal abolit le sultanat. L\'Empire ottoman disparaît, place à la République de Turquie.', 'République islamique d\'Iran': 'Le shah s\'enfuit, l\'ayatollah Khomeini rentre d\'exil : l\'Iran devient une république islamique.',
  'Zaïre': 'Mobutu rebaptise le pays : bienvenue au Zaïre. Les costumes-cravates sont interdits au profit de l\'abacost.', 'Kampuchéa démocratique': 'Les Khmers rouges entrent dans Phnom Penh et vident les villes. Les années qui suivent sont parmi les plus sombres du siècle.',
  'Reich allemand': 'Hitler devient chancelier. Les libertés disparaissent en quelques semaines.', 'Allemagne': 'Réunification ! L\'Allemagne de l\'Est et l\'Allemagne de l\'Ouest ne font plus qu\'un. Les Trabant débarquent sur les autoroutes de l\'Ouest.', 'Allemagne occupée': 'L\'Allemagne a capitulé. Le pays est en ruines, coupé en quatre zones d\'occupation.' };
function renameYear() {
  const p = S.p, y = yearNow(); if (!p || S.dead || p.age < 6 || p.country === 'FR') return;
  if (typeof colonyOf === 'function' && (colonyOf(p.country, y) || colonyOf(p.country, y - 1))) return;
  const b = placeInfo(p.country, y).n, pa = placeInfo(p.country, y - 1).n; if (pa === b) return;
  const t = RENAME_TXT[b] || (pa === 'URSS' ? `L'URSS s'effondre. Ton pays devient indépendant : ${b}. Les rayons des magasins sont vides, mais tout semble possible.`
    : /Yougoslavie/.test(pa) && !/Yougoslavie/.test(b) ? `La Yougoslavie éclate. Ton pays proclame son indépendance : ${b}. Les voisins d'hier deviennent des ennemis, et la guerre gronde.`
    : /communiste|populaire/.test(pa) ? `Le régime communiste s'effondre. Élections libres, jeans et bananes : ton pays redevient ${b}.` : `Ton pays change : ${pa} devient ${b}.`);
  say(t, 'n', 'Histoire');
}
crimeYear = (orig => () => { orig(); renameYear(); rdaYear(); })(crimeYear);
