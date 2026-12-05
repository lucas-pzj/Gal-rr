/* ===== GALÈRE v3 — le monde : pays, villes, noms, économie et émigration selon l'époque ===== */
const NAMES = {
  fr: { m: ['Kevin', 'Enzo', 'Mohamed', 'Lucas', 'Théo', 'Kylian', 'Jean-Michel', 'Bryan', 'Hugo', 'Nathan', 'Rayan', 'Gabriel', 'Dylan', 'Jordan', 'Mattéo', 'Yanis', 'Gérard', 'Arthur', 'Sofiane', 'Maxime', 'Thierry', 'Louis', 'Steven', 'Adam', 'Raphaël', 'Mamadou', 'Clément', 'Loïc', 'Noah', 'Ilyes'],
    f: ['Jessica', 'Chloé', 'Inès', 'Manon', 'Léa', 'Camille', 'Sabrina', 'Océane', 'Jade', 'Emma', 'Lina', 'Brigitte', 'Kimberley', 'Sarah', 'Louise', 'Yasmine', 'Clara', 'Cindy', 'Aïcha', 'Pauline', 'Mélissa', 'Nadia', 'Zoé', 'Fatou', 'Anaïs', 'Laetitia', 'Romane', 'Morgane', 'Ambre', 'Maëlys'],
    l: ['Martin', 'Bernard', 'Dubois', 'Lefebvre', 'Moreau', 'Garcia', 'Benali', 'Roux', 'Fontaine', 'Mercier', 'Diallo', 'Nguyen', 'Lambert', 'Bonnet', 'Rousseau', 'Gauthier', 'Perrin', 'Morel', 'Haddad', 'Lemoine', 'Duval', 'Rodriguez', 'Traoré', 'Petit', 'Leroy', 'Chevalier', 'Da Silva', 'Michaud', 'Kaya', 'Lopez'] },
  en: { m: ['James', 'Liam', 'Noah', 'Jack', 'Oliver', 'Ethan', 'Tyler', 'Mason', 'Logan', 'Ryan', 'Dwayne', 'Chad', 'Kyle', 'Brandon', 'Harry', 'Connor'],
    f: ['Emily', 'Olivia', 'Ashley', 'Madison', 'Chloe', 'Brittany', 'Megan', 'Ava', 'Grace', 'Kayla', 'Jessica', 'Taylor', 'Hannah', 'Amber', 'Isla', 'Ruby'],
    l: ['Smith', 'Johnson', 'Brown', 'Williams', 'Taylor', 'Miller', 'Wilson', 'Davis', 'Clarke', 'Walker', 'Thompson', 'White', 'Jackson', 'Murphy', 'Nguyen', 'Patel'] },
  es: { m: ['Javier', 'Pablo', 'Sergio', 'Diego', 'Álvaro', 'Hugo', 'Mateo', 'Iker', 'Raúl', 'Carlos', 'Manolo', 'Andrés'],
    f: ['Lucía', 'Carmen', 'Sofía', 'Paula', 'Marta', 'Elena', 'Valeria', 'Rocío', 'Alba', 'Nerea', 'Pilar', 'Daniela'],
    l: ['García', 'Fernández', 'López', 'Martínez', 'Sánchez', 'Pérez', 'Gómez', 'Ruiz', 'Díaz', 'Moreno', 'Jiménez', 'Romero'] },
  pt: { m: ['João', 'Pedro', 'Tiago', 'Rafael', 'Gustavo', 'Lucas', 'Thiago', 'Bruno', 'Diogo', 'Rodrigo', 'Vinícius', 'Matheus'],
    f: ['Ana', 'Beatriz', 'Mariana', 'Inês', 'Larissa', 'Camila', 'Juliana', 'Leonor', 'Gabriela', 'Rita', 'Fernanda', 'Bruna'],
    l: ['Silva', 'Santos', 'Ferreira', 'Pereira', 'Oliveira', 'Costa', 'Rodrigues', 'Almeida', 'Souza', 'Carvalho', 'Gomes', 'Lima'] },
  de: { m: ['Lukas', 'Jonas', 'Leon', 'Felix', 'Maximilian', 'Paul', 'Tim', 'Niklas', 'Jürgen', 'Dieter', 'Elias', 'Finn'],
    f: ['Anna', 'Lena', 'Hannah', 'Laura', 'Lea', 'Sophie', 'Marie', 'Johanna', 'Greta', 'Heidi', 'Mia', 'Clara'],
    l: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Hoffmann', 'Schulz', 'Koch', 'Richter'] },
  ja: { m: ['Haruto', 'Yuto', 'Sota', 'Ren', 'Hiroshi', 'Takumi', 'Kenta', 'Daiki', 'Riku', 'Kaito', 'Shota', 'Yuki'],
    f: ['Yui', 'Sakura', 'Hina', 'Aoi', 'Mei', 'Rin', 'Yuna', 'Haruka', 'Misaki', 'Nanami', 'Akari', 'Emi'],
    l: ['Sato', 'Suzuki', 'Takahashi', 'Tanaka', 'Watanabe', 'Ito', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Kato', 'Yoshida', 'Yamada'] },
  ar: { m: ['Youssef', 'Mehdi', 'Amine', 'Omar', 'Hamza', 'Karim', 'Ayoub', 'Bilal', 'Rachid', 'Anas', 'Khalid', 'Zakaria'],
    f: ['Salma', 'Imane', 'Khadija', 'Meryem', 'Hiba', 'Soukaina', 'Fatima', 'Nour', 'Rania', 'Leila', 'Yasmina', 'Hajar'],
    l: ['El Amrani', 'Benjelloun', 'Alaoui', 'Bennani', 'Tazi', 'El Idrissi', 'Chraibi', 'Berrada', 'Ouazzani', 'Lahlou', 'Al Mansouri', 'Al Hashimi'] },
  wo: { m: ['Moussa', 'Ibrahima', 'Cheikh', 'Ousmane', 'Abdou', 'Modou', 'Pape', 'Lamine', 'Babacar', 'Mamadou', 'Saliou', 'Assane'],
    f: ['Awa', 'Fatou', 'Aminata', 'Mariama', 'Khady', 'Ndeye', 'Coumba', 'Aïssatou', 'Bineta', 'Astou', 'Rokhaya', 'Seynabou'],
    l: ['Diop', 'Ndiaye', 'Fall', 'Sow', 'Diallo', 'Sy', 'Gueye', 'Faye', 'Ba', 'Sarr', 'Mbaye', 'Cissé'] },
  th: { m: ['Somchai', 'Anan', 'Kittisak', 'Niran', 'Prasert', 'Chai', 'Thanawat', 'Arthit', 'Pichai', 'Wichai'],
    f: ['Malee', 'Siriporn', 'Nok', 'Ploy', 'Kanya', 'Lalita', 'Achara', 'Pim', 'Ratana', 'Dao'],
    l: ['Saetang', 'Wongsakul', 'Srisuk', 'Chaiyaporn', 'Boonmee', 'Rattana', 'Sukjai', 'Thongdee', 'Kaewmanee', 'Phromma'] },
  it: { m: ['Marco', 'Luca', 'Matteo', 'Giuseppe', 'Alessandro', 'Francesco', 'Giovanni', 'Lorenzo'], f: ['Giulia', 'Francesca', 'Chiara', 'Sofia', 'Valentina', 'Martina', 'Alessia', 'Elena'], l: ['Rossi', 'Russo', 'Ferrari', 'Esposito', 'Bianchi', 'Romano', 'Colombo', 'Ricci'] },
  nl: { m: ['Daan', 'Sem', 'Lucas', 'Thomas', 'Bram', 'Jeroen', 'Willem', 'Pieter'], f: ['Emma', 'Julia', 'Sophie', 'Anna', 'Fleur', 'Saskia', 'Marieke', 'Lotte'], l: ['De Jong', 'Jansen', 'Visser', 'Bakker', 'Vermeer', 'Smit', 'De Boer', 'Mulder'] },
  sv: { m: ['Erik', 'Lars', 'Anders', 'Magnus', 'Henrik', 'Mikael', 'Olaf', 'Nils'], f: ['Ingrid', 'Astrid', 'Freja', 'Sofia', 'Karin', 'Maja', 'Elin', 'Hanna'], l: ['Andersson', 'Johansson', 'Karlsson', 'Nilsson', 'Larsen', 'Hansen', 'Virtanen', 'Korhonen'] },
  pl: { m: ['Jakub', 'Kacper', 'Antoni', 'Szymon', 'Piotr', 'Tomasz', 'Krzysztof', 'Andrzej'], f: ['Zuzanna', 'Julia', 'Zofia', 'Maja', 'Agnieszka', 'Katarzyna', 'Magdalena', 'Ewa'], l: ['Nowak', 'Kowalski', 'Wiśniewski', 'Wójcik', 'Kamiński', 'Lewandowski', 'Zieliński', 'Dąbrowski'] },
  cz: { m: ['Jakub', 'Jan', 'Tomáš', 'Petr', 'Martin', 'Lukáš', 'Václav', 'Pavel'], f: ['Eliška', 'Tereza', 'Kateřina', 'Petra', 'Jana', 'Lucie', 'Barbora', 'Markéta'], l: ['Novák', 'Svoboda', 'Novotný', 'Dvořák', 'Černý', 'Procházka', 'Krejčí', 'Horák'] },
  hu: { m: ['László', 'István', 'Zoltán', 'Gábor', 'Ferenc', 'Péter', 'Attila', 'Tamás'], f: ['Mária', 'Erzsébet', 'Katalin', 'Zsuzsanna', 'Ágnes', 'Eszter', 'Anna', 'Viktória'], l: ['Nagy', 'Kovács', 'Tóth', 'Szabó', 'Horváth', 'Varga', 'Kiss', 'Molnár'] },
  ro: { m: ['Andrei', 'Mihai', 'Ion', 'Alexandru', 'Gheorghe', 'Florin', 'Cristian', 'Vasile'], f: ['Maria', 'Elena', 'Ioana', 'Andreea', 'Gabriela', 'Cristina', 'Alexandra', 'Daniela'], l: ['Popescu', 'Ionescu', 'Popa', 'Dumitru', 'Stan', 'Stoica', 'Rusu', 'Gheorghe'] },
  el: { m: ['Giorgos', 'Dimitris', 'Nikos', 'Kostas', 'Yannis', 'Panagiotis', 'Vasilis', 'Christos'], f: ['Maria', 'Eleni', 'Katerina', 'Sofia', 'Dimitra', 'Georgia', 'Anna', 'Despina'], l: ['Papadopoulos', 'Papadimitriou', 'Georgiou', 'Nikolaou', 'Ioannou', 'Vlachos', 'Economou', 'Angelopoulos'] },
  ru: { m: ['Ivan', 'Dmitri', 'Alexei', 'Sergei', 'Mikhail', 'Nikolai', 'Vladimir', 'Andrei'], f: ['Anastasia', 'Ekaterina', 'Natalia', 'Olga', 'Svetlana', 'Elena', 'Irina', 'Yulia'], l: ['Ivanov', 'Smirnov', 'Petrov', 'Sokolov', 'Volkov', 'Popov', 'Morozov', 'Novikov'] },
  ua: { m: ['Taras', 'Bohdan', 'Oleksandr', 'Dmytro', 'Ivan', 'Petro', 'Vitaliy', 'Yuriy'], f: ['Oksana', 'Kateryna', 'Natalia', 'Olena', 'Iryna', 'Yulia', 'Hanna', 'Sofia'], l: ['Shevchenko', 'Kovalenko', 'Bondarenko', 'Tkachenko', 'Melnyk', 'Kravets', 'Moroz', 'Oliynyk'] },
  tr: { m: ['Mehmet', 'Mustafa', 'Ahmet', 'Emre', 'Can', 'Burak', 'Hakan', 'Yusuf'], f: ['Ayşe', 'Fatma', 'Zeynep', 'Elif', 'Emine', 'Selin', 'Merve', 'Derya'], l: ['Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Çelik', 'Yıldız', 'Aydın', 'Özdemir'] },
  fa: { m: ['Reza', 'Ali', 'Mohammad', 'Hossein', 'Amir', 'Mehdi', 'Kourosh', 'Arash'], f: ['Fatemeh', 'Zahra', 'Maryam', 'Narges', 'Sara', 'Shirin', 'Leila', 'Yasaman'], l: ['Hosseini', 'Rezaei', 'Moradi', 'Karimi', 'Jafari', 'Ahmadi', 'Sadeghi', 'Rostami'] },
  he: { m: ['Noam', 'Itai', 'Yossi', 'Avi', 'Daniel', 'Eitan', 'Omer', 'Ariel'], f: ['Noa', 'Maya', 'Tamar', 'Shira', 'Yael', 'Michal', 'Avital', 'Liat'], l: ['Cohen', 'Levi', 'Mizrahi', 'Peretz', 'Biton', 'Friedman', 'Katz', 'Shapiro'] },
  zh: { m: ['Wei', 'Jian', 'Hao', 'Ming', 'Jun', 'Qiang', 'Lei', 'Yong'], f: ['Mei', 'Ying', 'Xiu', 'Fang', 'Li', 'Na', 'Jing', 'Lan'], l: ['Wang', 'Li', 'Zhang', 'Liu', 'Chen', 'Yang', 'Huang', 'Zhao'] },
  ko: { m: ['Min-jun', 'Seo-jun', 'Jun-ho', 'Dong-hyun', 'Ji-hoon', 'Sung-min', 'Tae-yang', 'Jae-won'], f: ['Seo-yeon', 'Ji-woo', 'Min-ji', 'Ha-eun', 'Soo-jin', 'Eun-ji', 'Yoon-seo', 'Da-eun'], l: ['Kim', 'Lee', 'Park', 'Choi', 'Jung', 'Kang', 'Cho', 'Yoon'] },
  hi: { m: ['Arjun', 'Rohan', 'Aditya', 'Vikram', 'Rahul', 'Amit', 'Sanjay', 'Raj'], f: ['Priya', 'Ananya', 'Pooja', 'Neha', 'Kavita', 'Sunita', 'Divya', 'Anjali'], l: ['Sharma', 'Verma', 'Patel', 'Gupta', 'Singh', 'Kumar', 'Reddy', 'Nair'] },
  ur: { m: ['Imran', 'Tariq', 'Asad', 'Faisal', 'Kamran', 'Zahid', 'Rashid', 'Adnan'], f: ['Ayesha', 'Sana', 'Rabia', 'Mahnoor', 'Hina', 'Saira', 'Nida', 'Farah'], l: ['Khan', 'Ahmed', 'Malik', 'Hussain', 'Iqbal', 'Chaudhry', 'Qureshi', 'Rahman'] },
  id: { m: ['Budi', 'Agus', 'Dedi', 'Hendra', 'Rizky', 'Putra', 'Iqbal', 'Fajar'], f: ['Siti', 'Dewi', 'Rina', 'Wulan', 'Putri', 'Sari', 'Indah', 'Ayu'], l: ['Wijaya', 'Santoso', 'Hidayat', 'Kurniawan', 'Setiawan', 'Pratama', 'Gunawan', 'Saputra'] },
  vi: { m: ['Minh', 'Hùng', 'Nam', 'Tuấn', 'Đức', 'Long', 'Khoa', 'Phong'], f: ['Linh', 'Hoa', 'Mai', 'Lan', 'Thảo', 'Hương', 'Trang', 'Ngọc'], l: ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi'] },
  ha: { m: ['Chinedu', 'Emeka', 'Kwame', 'Kwabena', 'Oluwaseun', 'Tunde', 'Ifeanyi', 'Yaw'], f: ['Chiamaka', 'Ngozi', 'Ama', 'Efua', 'Folake', 'Adaeze', 'Abena', 'Nneka'], l: ['Okafor', 'Eze', 'Mensah', 'Owusu', 'Adeyemi', 'Okonkwo', 'Boateng', 'Afolabi'] },
  sw: { m: ['Juma', 'Baraka', 'Kwame', 'Amani', 'Haji', 'Omondi', 'Kiprotich', 'Abebe'], f: ['Amina', 'Zawadi', 'Neema', 'Asha', 'Imani', 'Wanjiru', 'Aster', 'Furaha'], l: ['Mwangi', 'Otieno', 'Kamau', 'Njoroge', 'Mutua', 'Tesfaye', 'Haile', 'Ochieng'] },
  zu: { m: ['Sipho', 'Thabo', 'Lwazi', 'Tendai', 'Mandla', 'Bongani', 'Kagiso', 'Lungile'], f: ['Thandiwe', 'Nomvula', 'Zanele', 'Lerato', 'Precious', 'Naledi', 'Busisiwe', 'Nkosazana'], l: ['Dlamini', 'Nkosi', 'Khumalo', 'Moyo', 'Ndlovu', 'Sithole', 'Mahlangu', 'Mokoena'] },
  sr: { m: ['Marko', 'Nikola', 'Stefan', 'Luka', 'Ivan', 'Vuk', 'Petar', 'Milan'], f: ['Ana', 'Jovana', 'Milica', 'Marija', 'Ivana', 'Tijana', 'Sara', 'Jelena'], l: ['Jovanović', 'Petrović', 'Nikolić', 'Marković', 'Đorđević', 'Horvat', 'Novak', 'Kovačević'] },
  al: { m: ['Arben', 'Besnik', 'Driton', 'Fatmir', 'Gëzim', 'Ilir', 'Petrit', 'Shkëlzen'], f: ['Arta', 'Blerina', 'Drita', 'Elira', 'Flutura', 'Lira', 'Mirela', 'Vjosa'], l: ['Hoxha', 'Krasniqi', 'Berisha', 'Gashi', 'Shala', 'Morina', 'Zeneli', 'Hasani'] },
  lt: { m: ['Jonas', 'Mindaugas', 'Tomas', 'Andrius', 'Karlis', 'Janis', 'Toomas', 'Rasmus'], f: ['Agnė', 'Rūta', 'Ieva', 'Līga', 'Anete', 'Kadri', 'Liisa', 'Kristina'], l: ['Kazlauskas', 'Petrauskas', 'Berzins', 'Ozols', 'Tamm', 'Saar', 'Kask', 'Vasiliauskas'] },
  mn: { m: ['Batbayar', 'Temuulen', 'Munkhbat', 'Gantulga', 'Erdene', 'Bold', 'Sukhbaatar', 'Oyun'], f: ['Oyunaa', 'Sarnai', 'Altantsetseg', 'Narantsetseg', 'Tuya', 'Enkhjin', 'Chimeg', 'Bolormaa'], l: ['Batbayar', 'Dorj', 'Ganbaatar', 'Altangerel', 'Byambasuren', 'Munkhbat', 'Tserendorj', 'Enkhbat'] }
};
const LANG_NAME = { fr: 'français', en: 'anglais', es: 'espagnol', pt: 'portugais', de: 'allemand', ja: 'japonais', ar: 'arabe', th: 'thaï',
  it: 'italien', nl: 'néerlandais', sv: 'suédois', pl: 'polonais', cz: 'tchèque', hu: 'hongrois', ro: 'roumain', el: 'grec', ru: 'russe', ua: 'ukrainien', tr: 'turc', fa: 'persan', he: 'hébreu', zh: 'chinois', ko: 'coréen', hi: 'hindi', ur: 'ourdou', id: 'indonésien', vi: 'vietnamien', wo: 'wolof', sw: 'swahili', zu: 'zoulou',
  sr: 'serbo-croate', al: 'albanais', lt: 'balte', mn: 'mongol', ca: 'catalan' };

/* sal = salaires, cost = coût de la vie (base France = 1), tax = part du brut qui reste, jail = sévérité des peines */
const COUNTRIES = {
  FR: { n: 'France', f: '🇫🇷', lang: 'fr', names: 'fr', eu: 1, sal: 1, cost: 1, tax: .77, jail: 1,
    cities: ['Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Montpellier', 'Strasbourg', 'Bordeaux', 'Lille', 'Rennes', 'Reims', 'Toulon', 'Saint-Étienne', 'Le Havre', 'Grenoble', 'Dijon', 'Angers', 'Nîmes', 'Clermont-Ferrand', 'Limoges', 'Tours', 'Amiens', 'Perpignan', 'Metz', 'Brest', 'Roubaix', 'Calais', 'Ajaccio', 'Bourg-en-Bresse', 'Pointe-à-Pitre', 'Saint-Denis de La Réunion'],
    note: 'La mère patrie. Fromages, grèves et râleurs.' },
  BE: { n: 'Belgique', f: '🇧🇪', lang: 'fr', alt: ['de'], names: 'fr', eu: 1, sal: 1.05, cost: .95, tax: .68, jail: .9,
    cities: ['Bruxelles', 'Liège', 'Charleroi', 'Namur', 'Anvers', 'Gand', 'Bruges', 'Louvain', 'Mons', 'Ostende'], note: 'Frites, bières et 6 gouvernements pour 11 millions d\'habitants.',
    v: { travail: { base: .6, deg: 0, fee: 200, m: 3 }, etudes: { fee: 200, m: 3 } } },
  CH: { n: 'Suisse', f: '🇨🇭', lang: 'fr', alt: ['de'], names: 'de', eu: 1, sal: 1.9, cost: 1.7, tax: .8, jail: .8,
    cities: ['Genève', 'Lausanne', 'Zurich', 'Neuchâtel', 'Bâle', 'Berne', 'Lucerne', 'Lugano', 'Fribourg', 'Sion'], note: 'Libre circulation pour les Européens, mais il faut un contrat de travail. Tout coûte trois fois plus cher.',
    v: { travail: { base: .35, deg: 2, fee: 150, m: 3 }, etudes: { fee: 300, m: 4 }, retraite: { fee: 400, m: 4, min: 150000 } } },
  ES: { n: 'Espagne', f: '🇪🇸', lang: 'es', names: 'es', eu: 1, sal: .75, cost: .8, tax: .78, jail: 1,
    cities: ['Madrid', 'Barcelone', 'Valence', 'Séville', 'Malaga', 'Bilbao', 'Saragosse', 'Murcie', 'Palma', 'Las Palmas', 'Alicante', 'Cordoue', 'Grenade', 'Vigo', 'Gijón'], note: 'Siestes, tapas et dîner à 22 h 30.',
    v: { travail: { base: .4, deg: 0, fee: 250, m: 4 }, etudes: { fee: 160, m: 3 }, retraite: { fee: 300, m: 4, min: 30000 } } },
  PT: { n: 'Portugal', f: '🇵🇹', lang: 'pt', names: 'pt', eu: 1, sal: .6, cost: .7, tax: .75, jail: .9,
    cities: ['Lisbonne', 'Porto', 'Faro', 'Coimbra', 'Braga', 'Setúbal', 'Aveiro', 'Évora', 'Funchal', 'Guimarães'], note: 'Pastéis de nata, azulejos et retraités français partout.',
    v: { travail: { base: .45, deg: 0, fee: 180, m: 4 }, etudes: { fee: 150, m: 3 }, retraite: { fee: 180, m: 3, min: 20000 }, invest: { min: 500000, fee: 6000, m: 8 } } },
  DE: { n: 'Allemagne', f: '🇩🇪', lang: 'de', names: 'de', eu: 1, sal: 1.15, cost: 1, tax: .66, jail: .9,
    cities: ['Berlin', 'Munich', 'Hambourg', 'Cologne', 'Francfort', 'Stuttgart', 'Düsseldorf', 'Leipzig', 'Dortmund', 'Essen', 'Brême', 'Dresde', 'Hanovre', 'Nuremberg', 'Duisbourg'], note: 'Ponctualité, techno et paperasse en trois exemplaires.',
    v: { travail: { base: .45, deg: 2, fee: 75, m: 4 }, etudes: { fee: 75, m: 3 } } },
  GB: { n: 'Royaume-Uni', f: '🇬🇧', lang: 'en', names: 'en', sal: 1.15, cost: 1.25, tax: .74, jail: 1.1,
    cities: ['Londres', 'Manchester', 'Liverpool', 'Édimbourg', 'Brighton', 'Birmingham', 'Glasgow', 'Leeds', 'Bristol', 'Sheffield', 'Cardiff', 'Belfast', 'Newcastle', 'Nottingham', 'Oxford', 'Cambridge'], note: 'Depuis le Brexit, il faut un visa « Skilled Worker » : offre d\'emploi et salaire minimum élevé. Il pleut.',
    v: { travail: { base: .3, deg: 3, fee: 1500, m: 3 }, etudes: { fee: 600, m: 3 } } },
  CA: { n: 'Canada', f: '🇨🇦', lang: 'en', alt: ['fr'], names: 'en', sal: 1.1, cost: 1.05, tax: .72, jail: .9,
    cities: ['Montréal', 'Québec', 'Toronto', 'Vancouver', 'Calgary', 'Ottawa', 'Edmonton', 'Winnipeg', 'Hamilton', 'Halifax', 'Victoria', 'Saskatoon'], note: 'PVT jusqu\'à 35 ans par tirage au sort, puis Entrée express à points. Hivers à −30 °C.',
    v: { travail: { base: .4, deg: 3, fee: 1200, m: 8 }, etudes: { fee: 150, m: 4 }, pvt: { max: 35, ch: .5, fee: 350, m: 3 } } },
  US: { n: 'États-Unis', f: '🇺🇸', lang: 'en', names: 'en', sal: 1.6, cost: 1.35, tax: .74, jail: 1.6,
    cities: ['New York', 'Los Angeles', 'Miami', 'Chicago', 'Las Vegas', 'Austin', 'Houston', 'Phoenix', 'Philadelphie', 'San Antonio', 'San Diego', 'Dallas', 'San Francisco', 'Seattle', 'Denver', 'Boston', 'Détroit', 'Atlanta', 'La Nouvelle-Orléans', 'Nashville', 'Portland'], note: 'Visa de travail H-1B tiré au sort, ou loterie de la carte verte. La santé coûte un rein, littéralement.',
    v: { travail: { base: .22, deg: 3, fee: 3000, m: 8 }, etudes: { fee: 1800, m: 5 }, invest: { min: 750000, fee: 15000, m: 12 }, loterie: { ch: .025, fee: 0, m: 12 } } },
  AE: { n: 'Émirats arabes unis', f: '🇦🇪', lang: 'en', alt: ['ar'], names: 'ar', sal: 1.4, cost: 1.3, tax: 1, jail: 1.5,
    cities: ['Dubaï', 'Abou Dabi', 'Charjah', 'Ajman', 'Al Aïn', 'Ras el Khaïmah', 'Fujaïrah'], note: 'Visa de travail via l\'employeur, golden visa pour les gros investisseurs. Zéro impôt sur le revenu, beaucoup d\'influenceurs.',
    v: { travail: { base: .5, deg: 2, fee: 800, m: 2 }, invest: { min: 550000, fee: 4000, m: 3 } } },
  JP: { n: 'Japon', f: '🇯🇵', lang: 'ja', names: 'ja', sal: .95, cost: .95, tax: .78, jail: 1.3,
    cities: ['Tokyo', 'Osaka', 'Kyoto', 'Fukuoka', 'Sapporo', 'Nagoya', 'Yokohama', 'Kobe', 'Hiroshima', 'Sendai', 'Okinawa', 'Nara', 'Nagasaki'], note: 'Visa vacances-travail jusqu\'à 30 ans. Visa de travail : diplôme exigé. Trains à l\'heure, personne ne se mouche en public.',
    v: { travail: { base: .35, deg: 3, fee: 300, m: 4 }, etudes: { fee: 300, m: 5 }, pvt: { max: 30, ch: .85, fee: 0, m: 2 } } },
  AU: { n: 'Australie', f: '🇦🇺', lang: 'en', names: 'en', sal: 1.35, cost: 1.25, tax: .74, jail: 1,
    cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Gold Coast', 'Adélaïde', 'Canberra', 'Hobart', 'Darwin', 'Newcastle', 'Cairns'], note: 'Working Holiday jusqu\'à 35 ans pour les Français, puis visa sponsorisé. Tout ce qui bouge veut te tuer.',
    v: { travail: { base: .3, deg: 3, fee: 2500, m: 6 }, etudes: { fee: 900, m: 3 }, pvt: { max: 35, ch: .95, fee: 400, m: 1 } } },
  MA: { n: 'Maroc', f: '🇲🇦', lang: 'ar', alt: ['fr'], names: 'ar', sal: .35, cost: .4, tax: .8, jail: 1.2,
    cities: ['Casablanca', 'Marrakech', 'Rabat', 'Tanger', 'Agadir', 'Fès', 'Meknès', 'Oujda', 'Tétouan', 'Essaouira', 'Chefchaouen'], note: 'Carte de séjour accessible, salaires bas, soleil généreux et tajines.',
    v: { travail: { base: .55, deg: 0, fee: 100, m: 3 }, etudes: { fee: 100, m: 2 }, retraite: { fee: 100, m: 3, min: 15000 } } },
  SN: { n: 'Sénégal', f: '🇸🇳', lang: 'fr', names: 'wo', sal: .25, cost: .4, tax: .8, jail: 1.1,
    cities: ['Dakar', 'Saint-Louis', 'Thiès', 'Saly', 'Ziguinchor', 'Touba', 'Kaolack', 'Mbour'], note: 'Teranga (hospitalité), thiéboudienne et embouteillages à Dakar.',
    v: { travail: { base: .6, deg: 0, fee: 80, m: 2 }, retraite: { fee: 80, m: 2, min: 10000 } } },
  BR: { n: 'Brésil', f: '🇧🇷', lang: 'pt', names: 'pt', sal: .35, cost: .45, tax: .8, jail: 1.3,
    cities: ['Rio de Janeiro', 'São Paulo', 'Salvador', 'Florianópolis', 'Recife', 'Brasília', 'Fortaleza', 'Belo Horizonte', 'Manaus', 'Porto Alegre', 'Curitiba', 'Natal', 'Belém'], note: 'Samba, foot sur la plage et administration très, très lente.',
    v: { travail: { base: .35, deg: 2, fee: 150, m: 6 }, etudes: { fee: 100, m: 3 }, retraite: { fee: 150, m: 5, min: 25000 } } },
  TH: { n: 'Thaïlande', f: '🇹🇭', lang: 'th', names: 'th', sal: .3, cost: .4, tax: .85, jail: 1.5,
    cities: ['Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya', 'Krabi', 'Koh Samui', 'Ayutthaya', 'Hua Hin', 'Chiang Rai', 'Udon Thani'], note: 'Visa retraite dès 50 ans, visa de travail compliqué. Massages, pad thaï et touristes en tongs.',
    v: { travail: { base: .25, deg: 3, fee: 300, m: 3 }, etudes: { fee: 100, m: 2 }, retraite: { fee: 100, m: 2, min: 20000, age: 50 } } },
  /* ---- Europe ---- */
  IT: { n: 'Italie', f: '🇮🇹', lang: 'it', names: 'it', eu: 1, sal: .95, cost: .9, tax: .7, jail: 1, cities: ['Rome', 'Milan', 'Naples', 'Turin', 'Florence', 'Venise', 'Bologne', 'Palerme', 'Gênes', 'Vérone', 'Pise', 'Bari', 'Catane', 'Pérouse'], note: 'Pâtes, Vespa et administration qui prend son temps.' },
  NL: { n: 'Pays-Bas', f: '🇳🇱', lang: 'nl', alt: ['en'], names: 'nl', eu: 1, sal: 1.1, cost: 1.05, tax: .68, jail: .9, cities: ['Amsterdam', 'Rotterdam', 'La Haye', 'Utrecht', 'Eindhoven', 'Groningue', 'Tilbourg', 'Maastricht', 'Haarlem', 'Nimègue'], note: 'Vélos partout, tulipes et franc-parler.' },
  AT: { n: 'Autriche', f: '🇦🇹', lang: 'de', names: 'de', eu: 1, sal: 1.05, cost: 1, tax: .68, jail: .9, cities: ['Vienne', 'Graz', 'Salzbourg', 'Innsbruck', 'Linz', 'Klagenfurt', 'Villach'], note: 'Valses, Sacher-torte et montagnes partout.' },
  IE: { n: 'Irlande', f: '🇮🇪', lang: 'en', names: 'en', eu: 1, sal: 1.2, cost: 1.1, tax: .72, jail: .9, cities: ['Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford', 'Kilkenny'], note: 'Pluie, Guinness et sièges européens de la moitié de la Silicon Valley.' },
  SE: { n: 'Suède', f: '🇸🇪', lang: 'sv', names: 'sv', eu: 1, sal: 1.15, cost: 1.1, tax: .62, jail: .7, cities: ['Stockholm', 'Göteborg', 'Malmö', 'Uppsala', 'Linköping', 'Örebro', 'Umeå'], note: 'Impôts énormes, IKEA et un silence social très respecté.' },
  NO: { n: 'Norvège', f: '🇳🇴', lang: 'sv', names: 'sv', sal: 1.4, cost: 1.3, tax: .65, jail: .7, cities: ['Oslo', 'Bergen', 'Trondheim', 'Stavanger', 'Tromsø', 'Kristiansand'], note: 'Pétrole, fjords et le meilleur État-providence du monde.' },
  DK: { n: 'Danemark', f: '🇩🇰', lang: 'sv', names: 'sv', eu: 1, sal: 1.2, cost: 1.15, tax: .64, jail: .7, cities: ['Copenhague', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg'], note: 'Hygge, vélos et le pays le plus « content » du classement, paraît-il.' },
  FI: { n: 'Finlande', f: '🇫🇮', lang: 'sv', names: 'sv', eu: 1, sal: 1.05, cost: 1, tax: .68, jail: .7, cities: ['Helsinki', 'Tampere', 'Turku', 'Oulu', 'Jyväskylä', 'Rovaniemi'], note: 'Sauna, silence et le meilleur système scolaire du monde.' },
  PL: { n: 'Pologne', f: '🇵🇱', lang: 'pl', names: 'pl', eu: 1, sal: .5, cost: .55, tax: .78, jail: 1.1, cities: ['Varsovie', 'Cracovie', 'Wrocław', 'Gdańsk', 'Poznań', 'Łódź', 'Katowice', 'Szczecin', 'Lublin', 'Bydgoszcz'], note: 'Pierogi, catholicisme et une croissance économique qui impressionne tout le monde.' },
  CZ: { n: 'République tchèque', f: '🇨🇿', lang: 'cz', names: 'cz', eu: 1, sal: .6, cost: .6, tax: .76, jail: 1, cities: ['Prague', 'Brno', 'Ostrava', 'Plzeň', 'Olomouc', 'Liberec'], note: 'Bière la moins chère d\'Europe et châteaux partout.' },
  HU: { n: 'Hongrie', f: '🇭🇺', lang: 'hu', names: 'hu', eu: 1, sal: .45, cost: .5, tax: .78, jail: 1.1, cities: ['Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pécs', 'Győr'], note: 'Goulasch, bains thermaux et un Premier ministre qui fait parler de lui.' },
  RO: { n: 'Roumanie', f: '🇷🇴', lang: 'ro', names: 'ro', eu: 1, sal: .4, cost: .45, tax: .8, jail: 1.2, cities: ['Bucarest', 'Cluj-Napoca', 'Timișoara', 'Iași', 'Constanța', 'Brașov', 'Sibiu'], note: 'Châteaux de Dracula et une diaspora plus nombreuse que certains pays voisins.' },
  GR: { n: 'Grèce', f: '🇬🇷', lang: 'el', names: 'el', eu: 1, sal: .65, cost: .7, tax: .74, jail: 1.1, cities: ['Athènes', 'Thessalonique', 'Héraklion', 'Patras', 'Larissa', 'La Canée', 'Rhodes', 'Volos'], note: 'Îles magnifiques, dette publique légendaire et moussaka.' },
  RU: { n: 'Russie', f: '🇷🇺', lang: 'ru', names: 'ru', sal: .4, cost: .4, tax: .87, jail: 1.7, cities: ['Moscou', 'Saint-Pétersbourg', 'Novossibirsk', 'Iekaterinbourg', 'Kazan', 'Nijni Novgorod', 'Samara', 'Omsk', 'Rostov-sur-le-Don', 'Vladivostok', 'Sotchi'], note: 'Immense, froide, et administrativement compliquée pour un étranger.' },
  UA: { n: 'Ukraine', f: '🇺🇦', lang: 'ua', names: 'ua', sal: .3, cost: .35, tax: .82, jail: 1.3, cities: ['Kiev', 'Lviv', 'Odessa', 'Kharkiv', 'Dnipro', 'Zaporijjia'], note: 'Le grenier à blé de l\'Europe, un peuple résilient.' },
  TR: { n: 'Turquie', f: '🇹🇷', lang: 'tr', names: 'tr', sal: .4, cost: .4, tax: .78, jail: 1.3, cities: ['Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa', 'Adana', 'Gaziantep', 'Konya', 'Trabzon'], note: 'Entre deux continents, kebabs d\'origine et thé à toute heure.' },
  /* ---- Amériques ---- */
  MX: { n: 'Mexique', f: '🇲🇽', lang: 'es', names: 'es', sal: .4, cost: .45, tax: .82, jail: 1.3, cities: ['Mexico', 'Guadalajara', 'Monterrey', 'Cancún', 'Puebla', 'Tijuana', 'Mérida', 'Oaxaca', 'Acapulco', 'Playa del Carmen', 'Veracruz'], note: 'Tacos, mariachis et des narcotrafiquants qui font la une.' },
  AR: { n: 'Argentine', f: '🇦🇷', lang: 'es', names: 'es', sal: .35, cost: .4, tax: .78, jail: 1.2, cities: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata', 'Mar del Plata', 'Salta', 'Bariloche'], note: 'Tango, viande grillée et une inflation à donner le tournis.' },
  CL: { n: 'Chili', f: '🇨🇱', lang: 'es', names: 'es', sal: .5, cost: .55, tax: .76, jail: 1.1, cities: ['Santiago', 'Valparaíso', 'Concepción', 'Antofagasta', 'La Serena', 'Temuco', 'Puerto Montt'], note: 'Le pays le plus long du monde, entre désert et glaciers.' },
  CO: { n: 'Colombie', f: '🇨🇴', lang: 'es', names: 'es', sal: .35, cost: .4, tax: .8, jail: 1.3, cities: ['Bogotá', 'Medellín', 'Cali', 'Cartagena', 'Barranquilla', 'Bucaramanga', 'Santa Marta'], note: 'Café, salsa et un passé compliqué qui s\'éloigne doucement.' },
  PE: { n: 'Pérou', f: '🇵🇪', lang: 'es', names: 'es', sal: .3, cost: .4, tax: .8, jail: 1.2, cities: ['Lima', 'Cusco', 'Arequipa', 'Trujillo', 'Iquitos', 'Piura'], note: 'Ceviche, ruines incas et une gastronomie qui monte en puissance.' },
  VE: { n: 'Venezuela', f: '🇻🇪', lang: 'es', names: 'es', sal: .15, cost: .3, tax: .85, jail: 1.5, cities: ['Caracas', 'Maracaibo', 'Valencia', 'Barquisimeto', 'Mérida'], note: 'Les plus grandes réserves de pétrole du monde, et une économie en ruine.' },
  CU: { n: 'Cuba', f: '🇨🇺', lang: 'es', names: 'es', sal: .15, cost: .3, tax: .9, jail: 1.6, cities: ['La Havane', 'Santiago de Cuba', 'Varadero', 'Trinidad', 'Camagüey', 'Holguín'], note: 'Vieilles voitures américaines, salsa et embargo depuis des décennies.' },
  UY: { n: 'Uruguay', f: '🇺🇾', lang: 'es', names: 'es', sal: .5, cost: .55, tax: .76, jail: 1, cities: ['Montevideo', 'Punta del Este', 'Salto', 'Colonia del Sacramento'], note: 'Petit pays tranquille, cannabis légal et plages à perte de vue.' },
  DO: { n: 'République dominicaine', f: '🇩🇴', lang: 'es', names: 'es', sal: .3, cost: .4, tax: .82, jail: 1.2, cities: ['Saint-Domingue', 'Punta Cana', 'Santiago', 'Puerto Plata', 'La Romana'], note: 'Plages de carte postale et merengue à fond les ballons.' },
  JM: { n: 'Jamaïque', f: '🇯🇲', lang: 'en', names: 'en', sal: .3, cost: .4, tax: .82, jail: 1.2, cities: ['Kingston', 'Montego Bay', 'Negril', 'Ocho Rios'], note: 'Reggae, sprinters de légende et plages magnifiques.' },
  /* ---- Afrique ---- */
  EG: { n: 'Égypte', f: '🇪🇬', lang: 'ar', names: 'ar', sal: .25, cost: .35, tax: .85, jail: 1.4, cities: ['Le Caire', 'Alexandrie', 'Louxor', 'Assouan', 'Gizeh', 'Charm el-Cheikh', 'Hurghada', 'Port-Saïd'], note: 'Pyramides, Nil et une capitale de 20 millions d\'habitants.' },
  DZ: { n: 'Algérie', f: '🇩🇿', lang: 'ar', alt: ['fr'], names: 'ar', sal: .3, cost: .4, tax: .85, jail: 1.3, cities: ['Alger', 'Oran', 'Constantine', 'Annaba', 'Tlemcen', 'Batna', 'Ghardaïa'], note: 'Le plus grand pays d\'Afrique, couscous et hospitalité.' },
  TN: { n: 'Tunisie', f: '🇹🇳', lang: 'ar', alt: ['fr'], names: 'ar', sal: .3, cost: .4, tax: .83, jail: 1.2, cities: ['Tunis', 'Sfax', 'Sousse', 'Kairouan', 'Djerba', 'Bizerte', 'Hammamet'], note: 'Berceau du Printemps arabe, médinas et harissa.' },
  NG: { n: 'Nigeria', f: '🇳🇬', lang: 'en', names: 'ha', sal: .2, cost: .35, tax: .85, jail: 1.4, cities: ['Lagos', 'Abuja', 'Kano', 'Ibadan', 'Port Harcourt', 'Benin City', 'Kaduna'], note: 'Nollywood, afrobeats et le pays le plus peuplé d\'Afrique.' },
  GH: { n: 'Ghana', f: '🇬🇭', lang: 'en', names: 'ha', sal: .2, cost: .35, tax: .83, jail: 1.2, cities: ['Accra', 'Kumasi', 'Tamale', 'Takoradi', 'Cape Coast'], note: 'Stabilité politique rare dans la région, et un or qui fait vivre le pays.' },
  CI: { n: 'Côte d\'Ivoire', f: '🇨🇮', lang: 'fr', names: 'wo', sal: .2, cost: .35, tax: .83, jail: 1.2, cities: ['Abidjan', 'Yamoussoukro', 'Bouaké', 'San-Pédro', 'Korhogo'], note: 'Premier producteur mondial de cacao, et beaucoup de chocolat exporté qu\'on ne goûte jamais sur place.' },
  CM: { n: 'Cameroun', f: '🇨🇲', lang: 'fr', alt: ['en'], names: 'wo', sal: .2, cost: .35, tax: .83, jail: 1.3, cities: ['Yaoundé', 'Douala', 'Garoua', 'Bafoussam', 'Bamenda'], note: '« L\'Afrique en miniature », tant la diversité du pays est grande.' },
  CD: { n: 'RD Congo', f: '🇨🇩', lang: 'fr', names: 'wo', sal: .15, cost: .3, tax: .85, jail: 1.4, cities: ['Kinshasa', 'Lubumbashi', 'Goma', 'Kisangani', 'Bukavu', 'Matadi'], note: 'Immense, minier, et une rumba congolaise qui fait danser tout le continent.' },
  KE: { n: 'Kenya', f: '🇰🇪', lang: 'en', names: 'sw', sal: .2, cost: .3, tax: .82, jail: 1.2, cities: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'], note: 'Safaris, marathoniens légendaires et un « Silicon Savannah » naissant.' },
  ET: { n: 'Éthiopie', f: '🇪🇹', lang: 'en', names: 'sw', sal: .15, cost: .3, tax: .85, jail: 1.3, cities: ['Addis-Abeba', 'Dire Dawa', 'Gondar', 'Bahir Dar', 'Mekele'], note: 'Jamais colonisée, café originel et un calendrier à sept ans de retard sur le tien.' },
  TZ: { n: 'Tanzanie', f: '🇹🇿', lang: 'en', names: 'sw', sal: .2, cost: .3, tax: .82, jail: 1.2, cities: ['Dodoma', 'Dar es Salaam', 'Zanzibar', 'Arusha', 'Mwanza'], note: 'Kilimandjaro, Zanzibar et le Serengeti.' },
  ZA: { n: 'Afrique du Sud', f: '🇿🇦', lang: 'en', names: 'zu', sal: .35, cost: .4, tax: .78, jail: 1.4, cities: ['Johannesburg', 'Le Cap', 'Pretoria', 'Durban', 'Port Elizabeth', 'Bloemfontein', 'Soweto'], note: 'Arc-en-ciel de cultures, vignobles et inégalités criantes.' },
  ZW: { n: 'Zimbabwe', f: '🇿🇼', lang: 'en', names: 'zu', sal: .1, cost: .25, tax: .85, jail: 1.3, cities: ['Harare', 'Bulawayo', 'Mutare', 'Victoria Falls'], note: 'Chutes Victoria magnifiques, inflation historique en prime.' },
  /* ---- Moyen-Orient ---- */
  SA: { n: 'Arabie saoudite', f: '🇸🇦', lang: 'ar', names: 'ar', sal: 1.1, cost: 1, tax: 1, jail: 1.8, cities: ['Riyad', 'Djeddah', 'La Mecque', 'Médine', 'Dammam', 'Taëf', 'Abha'], note: 'Pétrole, zéro impôt sur le revenu et un code moral très strict.' },
  IL: { n: 'Israël', f: '🇮🇱', lang: 'he', alt: ['en'], names: 'he', sal: 1.2, cost: 1.15, tax: .72, jail: 1.1, cities: ['Tel Aviv', 'Jérusalem', 'Haïfa', 'Eilat', 'Beer-Sheva', 'Nazareth'], note: 'Start-up nation, tech partout et un service militaire quasi universel.' },
  JO: { n: 'Jordanie', f: '🇯🇴', lang: 'ar', names: 'ar', sal: .3, cost: .4, tax: .83, jail: 1.2, cities: ['Amman', 'Aqaba', 'Irbid', 'Petra'], note: 'Pétra, hospitalité légendaire, petit pays sans pétrole entouré de voisins compliqués.' },
  LB: { n: 'Liban', f: '🇱🇧', lang: 'ar', alt: ['fr'], names: 'ar', sal: .25, cost: .4, tax: .85, jail: 1.3, cities: ['Beyrouth', 'Tripoli', 'Byblos', 'Baalbek', 'Sidon'], note: 'La Suisse du Moyen-Orient d\'avant, une crise bancaire d\'aujourd\'hui.' },
  IQ: { n: 'Irak', f: '🇮🇶', lang: 'ar', names: 'ar', sal: .25, cost: .35, tax: .85, jail: 1.4, cities: ['Bagdad', 'Bassora', 'Erbil', 'Mossoul', 'Najaf', 'Karbala'], note: 'Berceau de la civilisation, reconstruction encore en cours.' },
  IR: { n: 'Iran', f: '🇮🇷', lang: 'fa', names: 'fa', sal: .2, cost: .35, tax: .85, jail: 1.6, cities: ['Téhéran', 'Ispahan', 'Chiraz', 'Mashhad', 'Tabriz', 'Yazd'], note: 'Poésie persane millénaire, sanctions internationales très actuelles.' },
  QA: { n: 'Qatar', f: '🇶🇦', lang: 'ar', names: 'ar', sal: 1.3, cost: 1.1, tax: 1, jail: 1.6, cities: ['Doha', 'Al Wakrah', 'Al Rayyan'], note: 'Le PIB par habitant le plus haut du monde, pour une poignée de citoyens.' },
  /* ---- Asie ---- */
  CN: { n: 'Chine', f: '🇨🇳', lang: 'zh', names: 'zh', sal: .5, cost: .5, tax: .8, jail: 1.6, cities: ['Pékin', 'Shanghai', 'Canton', 'Shenzhen', 'Chengdu', 'Xi\'an', 'Hangzhou', 'Wuhan', 'Chongqing', 'Nankin', 'Tianjin', 'Qingdao', 'Harbin', 'Kunming', 'Guilin'], note: 'Usine du monde, surveillance omniprésente, Grande Muraille.' },
  TW: { n: 'Taïwan', f: '🇹🇼', lang: 'zh', names: 'zh', sal: .7, cost: .65, tax: .78, jail: 1, cities: ['Taipei', 'Kaohsiung', 'Taichung', 'Tainan', 'Hualien'], note: 'Semi-conducteurs, bubble tea et un voisin qui la revendique.' },
  KR: { n: 'Corée du Sud', f: '🇰🇷', lang: 'ko', names: 'ko', sal: .9, cost: .85, tax: .75, jail: 1.1, cities: ['Séoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Jeju'], note: 'K-pop, chirurgie esthétique et des journées de travail interminables.' },
  KP: { n: 'Corée du Nord', f: '🇰🇵', lang: 'ko', names: 'ko', sal: .05, cost: .3, tax: 1, jail: 2.5, cities: ['Pyongyang', 'Hamhung', 'Chongjin'], note: 'Dictature isolée, défilés militaires et quasiment aucun étranger n\'y vit.' },
  IN: { n: 'Inde', f: '🇮🇳', lang: 'hi', alt: ['en'], names: 'hi', sal: .25, cost: .3, tax: .85, jail: 1.3, cities: ['Delhi', 'Mumbai', 'Bangalore', 'Calcutta', 'Chennai', 'Hyderabad', 'Jaipur', 'Pune', 'Goa', 'Agra', 'Varanasi', 'Ahmedabad', 'Cochin'], note: 'Un milliard et demi d\'habitants, Bollywood et une diversité vertigineuse.' },
  PK: { n: 'Pakistan', f: '🇵🇰', lang: 'ur', names: 'ur', sal: .2, cost: .3, tax: .85, jail: 1.4, cities: ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Rawalpindi', 'Faisalabad', 'Multan'], note: 'Cinquième pays le plus peuplé du monde, cricket roi.' },
  BD: { n: 'Bangladesh', f: '🇧🇩', lang: 'ur', names: 'ur', sal: .15, cost: .3, tax: .85, jail: 1.3, cities: ['Dacca', 'Chittagong', 'Khulna', 'Sylhet', 'Rajshahi'], note: 'Une des densités de population les plus hautes au monde.' },
  ID: { n: 'Indonésie', f: '🇮🇩', lang: 'id', names: 'id', sal: .3, cost: .4, tax: .83, jail: 1.3, cities: ['Jakarta', 'Surabaya', 'Bali', 'Bandung', 'Medan', 'Yogyakarta', 'Makassar', 'Lombok'], note: 'Plus de 17 000 îles, volcans et nasi goreng.' },
  MY: { n: 'Malaisie', f: '🇲🇾', lang: 'id', alt: ['en'], names: 'id', sal: .4, cost: .45, tax: .8, jail: 1.3, cities: ['Kuala Lumpur', 'Penang', 'Johor Bahru', 'Malacca', 'Kota Kinabalu', 'Kuching'], note: 'Tours Petronas, melting-pot culturel et street food de légende.' },
  SG: { n: 'Singapour', f: '🇸🇬', lang: 'en', names: 'zh', sal: 1.3, cost: 1.25, tax: .78, jail: 1.5, cities: ['Singapour'], note: 'Cité-État hyper riche, hyper propre, et une amende pour tout.' },
  PH: { n: 'Philippines', f: '🇵🇭', lang: 'en', names: 'es', sal: .25, cost: .35, tax: .83, jail: 1.3, cities: ['Manille', 'Cebu', 'Davao', 'Baguio', 'Palawan', 'Boracay'], note: '7000 îles, karaoké obligatoire et un anglais très répandu.' },
  VN: { n: 'Vietnam', f: '🇻🇳', lang: 'vi', names: 'vi', sal: .25, cost: .3, tax: .83, jail: 1.4, cities: ['Hanoï', 'Hô Chi Minh-Ville', 'Da Nang', 'Hué', 'Nha Trang', 'Hoi An', 'Can Tho'], note: 'Phở, scooters innombrables et une croissance économique fulgurante.' },
  /* ---- Océanie ---- */
  NZ: { n: 'Nouvelle-Zélande', f: '🇳🇿', lang: 'en', names: 'en', sal: 1.15, cost: 1.1, tax: .74, jail: .9, cities: ['Auckland', 'Wellington', 'Christchurch', 'Queenstown', 'Hamilton', 'Dunedin'], note: 'Paysages du Seigneur des Anneaux et plus de moutons que d\'habitants.' },
  /* ---- Europe (suite) ---- */
  LU: { n: 'Luxembourg', f: '🇱🇺', lang: 'fr', alt: ['de'], names: 'de', eu: 1, sal: 1.5, cost: 1.3, tax: .7, jail: .8, cities: ['Luxembourg', 'Esch-sur-Alzette', 'Differdange'], note: 'Minuscule, riche, et rempli de banques et de frontaliers.' },
  MT: { n: 'Malte', f: '🇲🇹', lang: 'en', alt: ['it'], names: 'it', eu: 1, sal: .8, cost: .85, tax: .76, jail: .9, cities: ['La Valette', 'Birkirkara', 'Mdina', 'Sliema'], note: 'Soleil méditerranéen, chevaliers d\'un autre temps et passeports dorés.' },
  CY: { n: 'Chypre', f: '🇨🇾', lang: 'el', alt: ['en'], names: 'el', eu: 1, sal: .75, cost: .8, tax: .77, jail: .9, cities: ['Nicosie', 'Limassol', 'Larnaca', 'Paphos', 'Famagouste'], note: 'Île coupée en deux, halloumi et soleil toute l\'année.' },
  IS: { n: 'Islande', f: '🇮🇸', lang: 'sv', names: 'sv', sal: 1.25, cost: 1.3, tax: .68, jail: .7, cities: ['Reykjavik', 'Akureyri', 'Keflavik'], note: 'Geysers, volcans et à peine plus de 300 000 habitants.' },
  EE: { n: 'Estonie', f: '🇪🇪', lang: 'lt', names: 'lt', eu: 1, sal: .6, cost: .6, tax: .78, jail: 1, cities: ['Tallinn', 'Tartu', 'Narva', 'Pärnu'], note: 'Pays le plus numérisé d\'Europe, saunas et forêts.' },
  LV: { n: 'Lettonie', f: '🇱🇻', lang: 'lt', names: 'lt', eu: 1, sal: .5, cost: .55, tax: .78, jail: 1.1, cities: ['Riga', 'Daugavpils', 'Liepāja'], note: 'Art nouveau à Riga, hivers longs.' },
  LT: { n: 'Lituanie', f: '🇱🇹', lang: 'lt', names: 'lt', eu: 1, sal: .55, cost: .55, tax: .78, jail: 1.1, cities: ['Vilnius', 'Kaunas', 'Klaipėda'], note: 'Plus grand des pays baltes, forêts et ballons dirigeables.' },
  SK: { n: 'Slovaquie', f: '🇸🇰', lang: 'cz', names: 'cz', eu: 1, sal: .55, cost: .55, tax: .77, jail: 1.1, cities: ['Bratislava', 'Košice', 'Žilina'], note: 'Châteaux en pagaille et une industrie automobile florissante.' },
  SI: { n: 'Slovénie', f: '🇸🇮', lang: 'sr', names: 'sr', eu: 1, sal: .7, cost: .7, tax: .75, jail: .9, cities: ['Ljubljana', 'Maribor', 'Bled'], note: 'Petit, vert, entre Alpes et Adriatique.' },
  HR: { n: 'Croatie', f: '🇭🇷', lang: 'sr', names: 'sr', eu: 1, sal: .55, cost: .6, tax: .77, jail: 1, cities: ['Zagreb', 'Split', 'Dubrovnik', 'Rijeka', 'Zadar'], note: 'Côte adriatique magnifique, envahie de touristes l\'été.' },
  BA: { n: 'Bosnie-Herzégovine', f: '🇧🇦', lang: 'sr', names: 'sr', sal: .35, cost: .45, tax: .8, jail: 1.1, cities: ['Sarajevo', 'Mostar', 'Banja Luka'], note: 'Cicatrices de guerre encore visibles, café turc à toute heure.' },
  RS: { n: 'Serbie', f: '🇷🇸', lang: 'sr', names: 'sr', sal: .4, cost: .45, tax: .79, jail: 1.1, cities: ['Belgrade', 'Novi Sad', 'Niš'], note: 'Fêtard, fier, et pas franchement pressé de rejoindre l\'UE.' },
  ME: { n: 'Monténégro', f: '🇲🇪', lang: 'sr', names: 'sr', sal: .4, cost: .5, tax: .78, jail: 1, cities: ['Podgorica', 'Kotor', 'Budva'], note: 'Minuscule, montagneux, côte spectaculaire.' },
  MK: { n: 'Macédoine du Nord', f: '🇲🇰', lang: 'sr', names: 'sr', sal: .35, cost: .45, tax: .8, jail: 1.1, cities: ['Skopje', 'Ohrid', 'Bitola'], note: 'A changé de nom en 2019 pour faire plaisir à la Grèce.' },
  AL: { n: 'Albanie', f: '🇦🇱', lang: 'al', names: 'al', sal: .3, cost: .4, tax: .8, jail: 1.1, cities: ['Tirana', 'Durrës', 'Shkodër'], note: 'Bunkers partout, côte encore préservée du tourisme de masse.' },
  XK: { n: 'Kosovo', f: '🇽🇰', lang: 'al', names: 'al', sal: .25, cost: .35, tax: .8, jail: 1.1, cities: ['Pristina', 'Prizren'], note: 'Le pays le plus jeune d\'Europe, indépendant depuis 2008.' },
  BG: { n: 'Bulgarie', f: '🇧🇬', lang: 'ru', names: 'sr', eu: 1, sal: .45, cost: .45, tax: .79, jail: 1.1, cities: ['Sofia', 'Plovdiv', 'Varna', 'Burgas'], note: 'Roses, yaourt et montagnes à prix doux.' },
  MD: { n: 'Moldavie', f: '🇲🇩', lang: 'ro', names: 'ro', sal: .25, cost: .35, tax: .82, jail: 1.2, cities: ['Chișinău', 'Tiraspol', 'Bălți'], note: 'Le pays le plus pauvre d\'Europe, vignobles réputés.' },
  BY: { n: 'Biélorussie', f: '🇧🇾', lang: 'ru', names: 'ru', sal: .3, cost: .35, tax: .83, jail: 1.5, cities: ['Minsk', 'Gomel', 'Vitebsk'], note: 'Dernière dictature d\'Europe, selon ses voisins.' },
  MC: { n: 'Monaco', f: '🇲🇨', lang: 'fr', names: 'fr', sal: 2, cost: 2, tax: 1, jail: .7, cities: ['Monaco', 'Monte-Carlo'], note: 'Zéro impôt sur le revenu, yachts partout, 2 km² pour les milliardaires.' },
  AD: { n: 'Andorre', f: '🇦🇩', lang: 'es', alt: ['fr'], names: 'es', sal: 1.1, cost: 1, tax: .92, jail: .8, cities: ['Andorre-la-Vieille', 'Escaldes-Engordany'], note: 'Paradis fiscal entre deux montagnes, duty-free à tous les étages.' },
  SM: { n: 'Saint-Marin', f: '🇸🇲', lang: 'it', names: 'it', sal: 1.1, cost: 1, tax: .8, jail: .7, cities: ['Saint-Marin', 'Borgo Maggiore'], note: 'La plus vieille république du monde, perchée sur son rocher.' },
  LI: { n: 'Liechtenstein', f: '🇱🇮', lang: 'de', names: 'de', sal: 2.2, cost: 1.7, tax: .85, jail: .7, cities: ['Vaduz', 'Schaan'], note: 'Plus de sociétés que d\'habitants, ou presque.' },
  VA: { n: 'Vatican', f: '🇻🇦', lang: 'it', names: 'it', sal: 1, cost: 1.3, tax: 1, jail: .5, cities: ['Cité du Vatican'], note: 'Le plus petit État du monde, peuplé presque uniquement de clercs.' },
  /* ---- Amériques (suite) ---- */
  EC: { n: 'Équateur', f: '🇪🇨', lang: 'es', names: 'es', sal: .3, cost: .4, tax: .8, jail: 1.2, cities: ['Quito', 'Guayaquil', 'Cuenca', 'Îles Galápagos'], note: 'À cheval sur l\'équateur, îles Galápagos incluses.' },
  BO: { n: 'Bolivie', f: '🇧🇴', lang: 'es', names: 'es', sal: .25, cost: .35, tax: .82, jail: 1.2, cities: ['La Paz', 'Santa Cruz', 'Sucre', 'Cochabamba'], note: 'Altitude vertigineuse et salar à perte de vue.' },
  PY: { n: 'Paraguay', f: '🇵🇾', lang: 'es', names: 'es', sal: .3, cost: .4, tax: .8, jail: 1.1, cities: ['Asunción', 'Ciudad del Este'], note: 'Enclavé, tranquille, souvent oublié sur les cartes.' },
  GT: { n: 'Guatemala', f: '🇬🇹', lang: 'es', names: 'es', sal: .25, cost: .35, tax: .83, jail: 1.3, cities: ['Guatemala', 'Antigua', 'Quetzaltenango'], note: 'Ruines mayas et volcans actifs.' },
  HN: { n: 'Honduras', f: '🇭🇳', lang: 'es', names: 'es', sal: .2, cost: .3, tax: .84, jail: 1.4, cities: ['Tegucigalpa', 'San Pedro Sula', 'La Ceiba'], note: 'Ruines de Copán, taux de criminalité préoccupant.' },
  SV: { n: 'Salvador', f: '🇸🇻', lang: 'es', names: 'es', sal: .25, cost: .35, tax: .83, jail: 1.3, cities: ['San Salvador', 'Santa Ana'], note: 'Premier pays à avoir adopté le bitcoin comme monnaie légale.' },
  NI: { n: 'Nicaragua', f: '🇳🇮', lang: 'es', names: 'es', sal: .2, cost: .3, tax: .84, jail: 1.3, cities: ['Managua', 'León', 'Granada'], note: 'Lacs et volcans, politiquement sous tension.' },
  CR: { n: 'Costa Rica', f: '🇨🇷', lang: 'es', names: 'es', sal: .45, cost: .5, tax: .78, jail: 1, cities: ['San José', 'Puerto Limón', 'Liberia'], note: '« Pura vida » : pas d\'armée depuis 1948, nature protégée.' },
  PA: { n: 'Panama', f: '🇵🇦', lang: 'es', names: 'es', sal: .5, cost: .55, tax: .78, jail: 1.1, cities: ['Panama', 'Colón', 'David'], note: 'Le canal, les Panama Papers, un centre financier offshore.' },
  BZ: { n: 'Belize', f: '🇧🇿', lang: 'en', names: 'es', sal: .3, cost: .45, tax: .8, jail: 1.1, cities: ['Belmopan', 'Belize City', 'San Pedro'], note: 'Récif corallien, seul pays anglophone d\'Amérique centrale.' },
  HT: { n: 'Haïti', f: '🇭🇹', lang: 'fr', names: 'fr', sal: .1, cost: .3, tax: .85, jail: 1.5, cities: ['Port-au-Prince', 'Cap-Haïtien'], note: 'Première république noire indépendante, et une histoire récente très dure.' },
  BS: { n: 'Bahamas', f: '🇧🇸', lang: 'en', names: 'en', sal: .6, cost: .7, tax: 1, jail: 1, cities: ['Nassau', 'Freeport'], note: 'Eaux turquoise, paradis fiscal, zéro impôt sur le revenu.' },
  TT: { n: 'Trinité-et-Tobago', f: '🇹🇹', lang: 'en', names: 'en', sal: .45, cost: .5, tax: .78, jail: 1.1, cities: ['Port-d\'Espagne', 'San Fernando'], note: 'Berceau du steelpan et du carnaval caribéen.' },
  BB: { n: 'Barbade', f: '🇧🇧', lang: 'en', names: 'en', sal: .5, cost: .55, tax: .78, jail: 1, cities: ['Bridgetown'], note: 'Rhum, plages roses et Rihanna.' },
  GY: { n: 'Guyana', f: '🇬🇾', lang: 'en', names: 'en', sal: .35, cost: .4, tax: .8, jail: 1.2, cities: ['Georgetown'], note: 'Jungle amazonienne et un boom pétrolier tout récent.' },
  SR: { n: 'Suriname', f: '🇸🇷', lang: 'nl', names: 'nl', sal: .3, cost: .4, tax: .8, jail: 1.2, cities: ['Paramaribo'], note: 'Ancienne colonie néerlandaise, forêt tropicale à 90 % du territoire.' },
  AG: { n: 'Antigua-et-Barbuda', f: '🇦🇬', lang: 'en', names: 'en', sal: .45, cost: .55, tax: .8, jail: 1, cities: ['Saint John\'s'], note: '365 plages, une pour chaque jour de l\'année, paraît-il.' },
  DM: { n: 'Dominique', f: '🇩🇲', lang: 'en', names: 'en', sal: .35, cost: .45, tax: .8, jail: 1, cities: ['Roseau'], note: '« L\'île nature » des Caraïbes, volcans et forêts vierges.' },
  GD: { n: 'Grenade', f: '🇬🇩', lang: 'en', names: 'en', sal: .35, cost: .45, tax: .8, jail: 1, cities: ['Saint-Georges'], note: 'L\'île aux épices, premier producteur mondial de noix de muscade.' },
  LC: { n: 'Sainte-Lucie', f: '🇱🇨', lang: 'en', names: 'en', sal: .4, cost: .5, tax: .8, jail: 1, cities: ['Castries'], note: 'Les Pitons volcaniques, carte postale des Caraïbes.' },
  VC: { n: 'Saint-Vincent-et-les-Grenadines', f: '🇻🇨', lang: 'en', names: 'en', sal: .35, cost: .45, tax: .8, jail: 1, cities: ['Kingstown'], note: 'Archipel discret, plages volcaniques noires.' },
  KN: { n: 'Saint-Christophe-et-Niévès', f: '🇰🇳', lang: 'en', names: 'en', sal: .4, cost: .5, tax: .8, jail: 1, cities: ['Basseterre'], note: 'Le plus petit État souverain des Amériques.' },
  /* ---- Afrique (suite) ---- */
  LY: { n: 'Libye', f: '🇱🇾', lang: 'ar', names: 'ar', sal: .3, cost: .35, tax: .85, jail: 1.6, cities: ['Tripoli', 'Benghazi', 'Misrata'], note: 'Pétrole abondant, État fragmenté depuis 2011.' },
  SD: { n: 'Soudan', f: '🇸🇩', lang: 'ar', names: 'ar', sal: .15, cost: .3, tax: .85, jail: 1.5, cities: ['Khartoum', 'Omdurman', 'Port-Soudan'], note: 'Confluent du Nil Bleu et du Nil Blanc, instabilité chronique.' },
  SS: { n: 'Soudan du Sud', f: '🇸🇸', lang: 'en', names: 'sw', sal: .1, cost: .3, tax: .85, jail: 1.6, cities: ['Djouba'], note: 'Le plus jeune pays du monde, indépendant depuis 2011 seulement.' },
  MR: { n: 'Mauritanie', f: '🇲🇷', lang: 'ar', alt: ['fr'], names: 'ar', sal: .2, cost: .3, tax: .84, jail: 1.3, cities: ['Nouakchott', 'Nouadhibou'], note: 'Désert à 90 %, dernier pays à avoir aboli l\'esclavage, en 1981.' },
  ML: { n: 'Mali', f: '🇲🇱', lang: 'fr', names: 'wo', sal: .15, cost: .3, tax: .84, jail: 1.4, cities: ['Bamako', 'Tombouctou', 'Mopti'], note: 'Tombouctou mythique, situation sécuritaire compliquée.' },
  NE: { n: 'Niger', f: '🇳🇪', lang: 'fr', names: 'wo', sal: .12, cost: .3, tax: .85, jail: 1.4, cities: ['Niamey', 'Zinder'], note: 'Désert du Sahara, uranium et l\'un des IDH les plus bas du monde.' },
  TD: { n: 'Tchad', f: '🇹🇩', lang: 'fr', alt: ['ar'], names: 'wo', sal: .12, cost: .3, tax: .85, jail: 1.4, cities: ['N\'Djaména', 'Moundou'], note: 'Enclavé entre désert et savane, lac Tchad qui rétrécit.' },
  BF: { n: 'Burkina Faso', f: '🇧🇫', lang: 'fr', names: 'wo', sal: .15, cost: .3, tax: .84, jail: 1.3, cities: ['Ouagadougou', 'Bobo-Dioulasso'], note: '« Le pays des hommes intègres », son nom veut dire ça.' },
  GN: { n: 'Guinée', f: '🇬🇳', lang: 'fr', names: 'wo', sal: .15, cost: .3, tax: .84, jail: 1.3, cities: ['Conakry', 'Kankan'], note: 'Bauxite à foison, parmi les plus grandes réserves mondiales.' },
  GW: { n: 'Guinée-Bissau', f: '🇬🇼', lang: 'pt', names: 'pt', sal: .12, cost: .3, tax: .85, jail: 1.3, cities: ['Bissau'], note: 'Petit, discret, sous influence lusophone.' },
  SL: { n: 'Sierra Leone', f: '🇸🇱', lang: 'en', names: 'ha', sal: .15, cost: .3, tax: .84, jail: 1.3, cities: ['Freetown', 'Bo'], note: 'Diamants de sang d\'hier, plages superbes aujourd\'hui.' },
  LR: { n: 'Liberia', f: '🇱🇷', lang: 'en', names: 'ha', sal: .15, cost: .3, tax: .84, jail: 1.3, cities: ['Monrovia'], note: 'Fondé par d\'anciens esclaves américains affranchis.' },
  TG: { n: 'Togo', f: '🇹🇬', lang: 'fr', names: 'wo', sal: .15, cost: .3, tax: .84, jail: 1.3, cities: ['Lomé', 'Kara'], note: 'Tout petit, coincé entre Ghana et Bénin.' },
  BJ: { n: 'Bénin', f: '🇧🇯', lang: 'fr', names: 'wo', sal: .18, cost: .3, tax: .84, jail: 1.3, cities: ['Porto-Novo', 'Cotonou', 'Parakou'], note: 'Berceau du vaudou, royaume historique d\'Abomey.' },
  GA: { n: 'Gabon', f: '🇬🇦', lang: 'fr', names: 'wo', sal: .4, cost: .45, tax: .82, jail: 1.3, cities: ['Libreville', 'Port-Gentil'], note: 'Pétrole, forêt équatoriale et peu d\'habitants.' },
  CG: { n: 'Congo-Brazzaville', f: '🇨🇬', lang: 'fr', names: 'wo', sal: .25, cost: .35, tax: .83, jail: 1.3, cities: ['Brazzaville', 'Pointe-Noire'], note: 'À ne pas confondre avec son voisin, le Congo tout court.' },
  CF: { n: 'République centrafricaine', f: '🇨🇫', lang: 'fr', names: 'wo', sal: .1, cost: .3, tax: .85, jail: 1.5, cities: ['Bangui'], note: 'Diamants, forêt dense, instabilité persistante.' },
  GQ: { n: 'Guinée équatoriale', f: '🇬🇶', lang: 'es', names: 'es', sal: .4, cost: .5, tax: .83, jail: 1.4, cities: ['Malabo', 'Bata'], note: 'Seul pays hispanophone d\'Afrique, pétrole abondant.' },
  AO: { n: 'Angola', f: '🇦🇴', lang: 'pt', names: 'pt', sal: .3, cost: .4, tax: .82, jail: 1.3, cities: ['Luanda', 'Huambo', 'Lobito'], note: 'Pétrole offshore, Luanda l\'une des villes les plus chères du monde.' },
  ZM: { n: 'Zambie', f: '🇿🇲', lang: 'en', names: 'zu', sal: .2, cost: .3, tax: .82, jail: 1.2, cities: ['Lusaka', 'Ndola', 'Livingstone'], note: 'Chutes Victoria côté zambien, cuivre à gogo.' },
  MW: { n: 'Malawi', f: '🇲🇼', lang: 'en', names: 'zu', sal: .12, cost: .25, tax: .83, jail: 1.2, cities: ['Lilongwe', 'Blantyre'], note: '« Le cœur chaud de l\'Afrique », lac immense.' },
  MZ: { n: 'Mozambique', f: '🇲🇿', lang: 'pt', names: 'pt', sal: .18, cost: .3, tax: .83, jail: 1.3, cities: ['Maputo', 'Beira', 'Nampula'], note: 'Côte interminable sur l\'océan Indien.' },
  NA: { n: 'Namibie', f: '🇳🇦', lang: 'en', alt: ['de'], names: 'zu', sal: .4, cost: .45, tax: .78, jail: 1.1, cities: ['Windhoek', 'Swakopmund'], note: 'Désert du Namib, dunes parmi les plus hautes du monde.' },
  BW: { n: 'Botswana', f: '🇧🇼', lang: 'en', names: 'zu', sal: .45, cost: .45, tax: .78, jail: 1, cities: ['Gaborone', 'Francistown'], note: 'Diamants bien gérés, l\'une des démocraties les plus stables d\'Afrique.' },
  LS: { n: 'Lesotho', f: '🇱🇸', lang: 'en', names: 'zu', sal: .15, cost: .3, tax: .82, jail: 1.1, cities: ['Maseru'], note: 'Royaume entièrement enclavé dans l\'Afrique du Sud, en altitude.' },
  SZ: { n: 'Eswatini', f: '🇸🇿', lang: 'en', names: 'zu', sal: .2, cost: .3, tax: .82, jail: 1.1, cities: ['Mbabane', 'Manzini'], note: 'Dernière monarchie absolue d\'Afrique.' },
  MG: { n: 'Madagascar', f: '🇲🇬', lang: 'fr', names: 'wo', sal: .12, cost: .3, tax: .84, jail: 1.2, cities: ['Antananarivo', 'Toamasina', 'Nosy Be'], note: 'Île géante, faune unique au monde, vanille à foison.' },
  MU: { n: 'Maurice', f: '🇲🇺', lang: 'en', alt: ['fr'], names: 'wo', sal: .5, cost: .55, tax: .82, jail: 1, cities: ['Port-Louis', 'Curepipe'], note: 'Lagons turquoise et melting-pot culturel réussi.' },
  SC: { n: 'Seychelles', f: '🇸🇨', lang: 'fr', alt: ['en'], names: 'wo', sal: .6, cost: .7, tax: .8, jail: .9, cities: ['Victoria'], note: '115 îles, plages parmi les plus photographiées du monde.' },
  KM: { n: 'Comores', f: '🇰🇲', lang: 'fr', alt: ['ar'], names: 'wo', sal: .15, cost: .35, tax: .84, jail: 1.2, cities: ['Moroni'], note: 'Parfum d\'ylang-ylang et volcan actif.' },
  DJ: { n: 'Djibouti', f: '🇩🇯', lang: 'fr', alt: ['ar'], names: 'wo', sal: .25, cost: .4, tax: .83, jail: 1.3, cities: ['Djibouti'], note: 'Carrefour stratégique à l\'entrée de la mer Rouge, bases militaires étrangères partout.' },
  ER: { n: 'Érythrée', f: '🇪🇷', lang: 'en', names: 'sw', sal: .1, cost: .3, tax: .88, jail: 1.7, cities: ['Asmara'], note: 'Très fermé, service militaire à durée indéterminée.' },
  SO: { n: 'Somalie', f: '🇸🇴', lang: 'en', names: 'sw', sal: .1, cost: .3, tax: .85, jail: 1.6, cities: ['Mogadiscio', 'Hargeisa'], note: 'Côte immense, État fragile depuis des décennies.' },
  RW: { n: 'Rwanda', f: '🇷🇼', lang: 'fr', alt: ['en'], names: 'wo', sal: .25, cost: .35, tax: .82, jail: 1.2, cities: ['Kigali'], note: 'Pays des mille collines, reconstruction impressionnante depuis 1994.' },
  BI: { n: 'Burundi', f: '🇧🇮', lang: 'fr', names: 'wo', sal: .1, cost: .3, tax: .85, jail: 1.3, cities: ['Gitega', 'Bujumbura'], note: 'Petit, densément peuplé, l\'un des pays les plus pauvres du monde.' },
  UG: { n: 'Ouganda', f: '🇺🇬', lang: 'en', names: 'sw', sal: .2, cost: .3, tax: .82, jail: 1.2, cities: ['Kampala', 'Entebbe', 'Jinja'], note: 'Sources du Nil, gorilles de montagne.' },
  CV: { n: 'Cap-Vert', f: '🇨🇻', lang: 'pt', names: 'pt', sal: .3, cost: .45, tax: .8, jail: 1, cities: ['Praia', 'Mindelo'], note: 'Archipel volcanique, morna et musique de Cesária Évora.' },
  ST: { n: 'Sao Tomé-et-Principe', f: '🇸🇹', lang: 'pt', names: 'pt', sal: .2, cost: .4, tax: .82, jail: 1.1, cities: ['São Tomé'], note: 'Minuscule archipel équatorial, cacao de qualité.' },
  GM: { n: 'Gambie', f: '🇬🇲', lang: 'en', names: 'ha', sal: .15, cost: .3, tax: .83, jail: 1.2, cities: ['Banjul', 'Serrekunda'], note: 'Le plus petit pays d\'Afrique continentale, encerclé par le Sénégal.' },
  /* ---- Moyen-Orient (suite) ---- */
  SY: { n: 'Syrie', f: '🇸🇾', lang: 'ar', names: 'ar', sal: .1, cost: .3, tax: .88, jail: 1.8, cities: ['Damas', 'Alep', 'Homs', 'Lattaquié'], note: 'Berceau de civilisations millénaires, ravagé par la guerre civile.' },
  YE: { n: 'Yémen', f: '🇾🇪', lang: 'ar', names: 'ar', sal: .1, cost: .3, tax: .88, jail: 1.8, cities: ['Sanaa', 'Aden'], note: 'Café originel, guerre civile dévastatrice.' },
  OM: { n: 'Oman', f: '🇴🇲', lang: 'ar', names: 'ar', sal: 1, cost: .9, tax: 1, jail: 1.4, cities: ['Mascate', 'Salalah'], note: 'Le plus discret des pays du Golfe, montagnes et encens.' },
  KW: { n: 'Koweït', f: '🇰🇼', lang: 'ar', names: 'ar', sal: 1.2, cost: 1, tax: 1, jail: 1.5, cities: ['Koweït'], note: 'Pétrole à perte de vue, climatisation à fond.' },
  BH: { n: 'Bahreïn', f: '🇧🇭', lang: 'ar', names: 'ar', sal: 1.1, cost: 1, tax: 1, jail: 1.5, cities: ['Manama'], note: 'Petite île du Golfe, Formule 1 et finance islamique.' },
  PS: { n: 'Palestine', f: '🇵🇸', lang: 'ar', names: 'ar', sal: .2, cost: .4, tax: .85, jail: 1.5, cities: ['Ramallah', 'Gaza', 'Bethléem', 'Hébron'], note: 'Territoire disputé, situation humanitaire tendue.' },
  /* ---- Asie (suite) ---- */
  MN: { n: 'Mongolie', f: '🇲🇳', lang: 'mn', names: 'mn', sal: .3, cost: .35, tax: .82, jail: 1.3, cities: ['Oulan-Bator', 'Erdenet'], note: 'Steppes infinies, yourtes et descendants de Gengis Khan.' },
  KZ: { n: 'Kazakhstan', f: '🇰🇿', lang: 'tr', alt: ['ru'], names: 'tr', sal: .4, cost: .4, tax: .82, jail: 1.3, cities: ['Astana', 'Almaty', 'Chimkent'], note: 'Immense, pétrole et steppes, neuvième plus grand pays du monde.' },
  UZ: { n: 'Ouzbékistan', f: '🇺🇿', lang: 'tr', names: 'tr', sal: .25, cost: .3, tax: .83, jail: 1.3, cities: ['Tachkent', 'Samarcande', 'Boukhara'], note: 'Route de la soie, Samarcande et ses mosaïques turquoise.' },
  TM: { n: 'Turkménistan', f: '🇹🇲', lang: 'tr', names: 'tr', sal: .3, cost: .35, tax: .85, jail: 1.5, cities: ['Achgabat'], note: 'Gaz naturel abondant, régime très fermé.' },
  KG: { n: 'Kirghizstan', f: '🇰🇬', lang: 'tr', alt: ['ru'], names: 'tr', sal: .2, cost: .3, tax: .83, jail: 1.3, cities: ['Bichkek', 'Och'], note: 'Montagnes du Tian Shan, nomadisme encore vivace.' },
  TJ: { n: 'Tadjikistan', f: '🇹🇯', lang: 'fa', names: 'fa', sal: .15, cost: .3, tax: .84, jail: 1.3, cities: ['Douchanbé'], note: 'Le plus pauvre d\'Asie centrale, montagnes à 90 % du territoire.' },
  AF: { n: 'Afghanistan', f: '🇦🇫', lang: 'fa', names: 'fa', sal: .08, cost: .3, tax: .85, jail: 2, cities: ['Kaboul', 'Kandahar', 'Hérat'], note: 'Montagneux, en guerre presque sans interruption depuis 1979.' },
  NP: { n: 'Népal', f: '🇳🇵', lang: 'hi', names: 'hi', sal: .15, cost: .3, tax: .82, jail: 1.2, cities: ['Katmandou', 'Pokhara'], note: 'Toit du monde, Everest, trek et moines bouddhistes.' },
  BT: { n: 'Bhoutan', f: '🇧🇹', lang: 'hi', names: 'hi', sal: .25, cost: .4, tax: .8, jail: 1, cities: ['Thimphou', 'Paro'], note: 'Mesure le « bonheur national brut » plutôt que le PIB.' },
  LK: { n: 'Sri Lanka', f: '🇱🇰', lang: 'hi', names: 'hi', sal: .2, cost: .3, tax: .82, jail: 1.3, cities: ['Colombo', 'Kandy', 'Galle'], note: 'Thé, plages et une crise économique récente violente.' },
  MV: { n: 'Maldives', f: '🇲🇻', lang: 'hi', names: 'hi', sal: .5, cost: .7, tax: .85, jail: 1.2, cities: ['Malé'], note: 'Îles paradisiaques qui risquent de disparaître sous les flots.' },
  MM: { n: 'Birmanie', f: '🇲🇲', lang: 'th', names: 'th', sal: .15, cost: .3, tax: .84, jail: 1.5, cities: ['Naypyidaw', 'Rangoun', 'Mandalay'], note: 'Pagodes dorées, junte militaire au pouvoir.' },
  LA: { n: 'Laos', f: '🇱🇦', lang: 'th', names: 'th', sal: .2, cost: .3, tax: .83, jail: 1.3, cities: ['Vientiane', 'Luang Prabang'], note: 'Enclavé, communiste, et le pays le plus bombardé de l\'histoire.' },
  KH: { n: 'Cambodge', f: '🇰🇭', lang: 'vi', names: 'vi', sal: .2, cost: .3, tax: .83, jail: 1.3, cities: ['Phnom Penh', 'Siem Reap', 'Sihanoukville'], note: 'Temples d\'Angkor et un passé khmer rouge encore douloureux.' },
  BN: { n: 'Brunei', f: '🇧🇳', lang: 'id', names: 'id', sal: 1.1, cost: .9, tax: 1, jail: 1.4, cities: ['Bandar Seri Begawan'], note: 'Petit sultanat pétrolier, zéro impôt, alcool interdit.' },
  TL: { n: 'Timor oriental', f: '🇹🇱', lang: 'pt', alt: ['id'], names: 'id', sal: .2, cost: .35, tax: .83, jail: 1.3, cities: ['Dili'], note: 'Indépendant depuis 2002 seulement, l\'un des plus jeunes pays d\'Asie.' },
  AM: { n: 'Arménie', f: '🇦🇲', lang: 'ru', names: 'ru', sal: .3, cost: .35, tax: .8, jail: 1.2, cities: ['Erevan', 'Gyumri'], note: 'Premier État à avoir adopté le christianisme comme religion officielle, en 301.' },
  AZ: { n: 'Azerbaïdjan', f: '🇦🇿', lang: 'tr', names: 'tr', sal: .4, cost: .4, tax: .8, jail: 1.3, cities: ['Bakou', 'Gandja'], note: 'Pétrole de la mer Caspienne, gratte-ciel futuristes à Bakou.' },
  GE: { n: 'Géorgie', f: '🇬🇪', lang: 'ru', names: 'ru', sal: .3, cost: .35, tax: .78, jail: 1.1, cities: ['Tbilissi', 'Batoumi', 'Koutaïssi'], note: 'Vin millénaire, montagnes du Caucase, hospitalité légendaire.' },
  /* ---- Océanie (suite) ---- */
  PG: { n: 'Papouasie-Nouvelle-Guinée', f: '🇵🇬', lang: 'en', names: 'en', sal: .25, cost: .4, tax: .82, jail: 1.3, cities: ['Port Moresby', 'Lae'], note: 'Plus de 800 langues parlées, record mondial absolu.' },
  FJ: { n: 'Fidji', f: '🇫🇯', lang: 'en', names: 'en', sal: .35, cost: .5, tax: .8, jail: 1.1, cities: ['Suva', 'Nadi'], note: 'Rugby à sept, lagons et hospitalité insulaire.' },
  SB: { n: 'Îles Salomon', f: '🇸🇧', lang: 'en', names: 'en', sal: .2, cost: .4, tax: .82, jail: 1.1, cities: ['Honiara'], note: 'Archipel du Pacifique, hauts lieux de batailles de la Seconde Guerre mondiale.' },
  VU: { n: 'Vanuatu', f: '🇻🇺', lang: 'en', alt: ['fr'], names: 'en', sal: .25, cost: .45, tax: .8, jail: 1, cities: ['Port-Vila'], note: 'Souvent classé pays le plus heureux du monde, volcans actifs.' },
  WS: { n: 'Samoa', f: '🇼🇸', lang: 'en', names: 'en', sal: .25, cost: .45, tax: .8, jail: 1, cities: ['Apia'], note: 'Rugby, traditions polynésiennes bien vivantes.' },
  TO: { n: 'Tonga', f: '🇹🇴', lang: 'en', names: 'en', sal: .25, cost: .45, tax: .8, jail: 1, cities: ['Nuku\'alofa'], note: 'Dernière monarchie du Pacifique.' },
  KI: { n: 'Kiribati', f: '🇰🇮', lang: 'en', names: 'en', sal: .15, cost: .45, tax: .82, jail: 1, cities: ['Tarawa'], note: 'Archipel équatorial, menacé par la montée des eaux.' },
  FM: { n: 'Micronésie', f: '🇫🇲', lang: 'en', names: 'en', sal: .2, cost: .5, tax: .8, jail: 1, cities: ['Palikir'], note: 'Centaines d\'îles éparpillées dans le Pacifique.' },
  PW: { n: 'Palaos', f: '🇵🇼', lang: 'en', names: 'en', sal: .3, cost: .55, tax: .78, jail: 1, cities: ['Ngerulmud', 'Koror'], note: 'Plongée sous-marine parmi les meilleures du monde.' },
  MH: { n: 'Îles Marshall', f: '🇲🇭', lang: 'en', names: 'en', sal: .2, cost: .5, tax: .8, jail: 1, cities: ['Majuro'], note: 'Anciens essais nucléaires américains, atolls menacés.' },
  NR: { n: 'Nauru', f: '🇳🇷', lang: 'en', names: 'en', sal: .2, cost: .55, tax: .82, jail: 1, cities: ['Yaren'], note: 'Le plus petit État insulaire du monde, ex-eldorado du phosphate.' },
  TV: { n: 'Tuvalu', f: '🇹🇻', lang: 'en', names: 'en', sal: .15, cost: .5, tax: .8, jail: 1, cities: ['Funafuti'], note: 'Quasiment au niveau de la mer, premier candidat à disparaître.' }
};
/* ---------- Devises : chaque pays a sa monnaie moderne (depuis 1795 env.), FR garde sa propre frise historique ---------- */
const CUR_BY_CC = {
  /* Zone euro (monnaie nationale avant adoption, selon la parité fixe réelle, puis € au même rythme que la France) */
  DE: { eur: 2002, pre: { u: 'marks allemands', sym: 'DM', f: 1.956 } },
  IT: { eur: 2002, pre: { u: 'lires italiennes', sym: '₤', f: 1936 } },
  ES: { eur: 2002, pre: { u: 'pesetas', sym: 'Pts', f: 166 } },
  PT: { eur: 2002, pre: { u: 'escudos', sym: 'Esc', f: 200 } },
  NL: { eur: 2002, pre: { u: 'florins néerlandais', sym: 'fl', f: 2.2 } },
  BE: { eur: 2002, pre: { u: 'francs belges', sym: 'FB', f: 40.3 } },
  AT: { eur: 2002, pre: { u: 'schillings autrichiens', sym: 'öS', f: 13.76 } },
  IE: { eur: 2002, pre: { u: 'livres irlandaises', sym: '£', f: .79 } },
  FI: { eur: 2002, pre: { u: 'markkas', sym: 'mk', f: 5.95 } },
  LU: { eur: 2002, pre: { u: 'francs luxembourgeois', sym: 'FLux', f: 40.3 } },
  GR: { eur: 2002, pre: { u: 'drachmes', sym: '₯', f: 341 } },
  SI: { eur: 2007, pre: { u: 'tolars slovènes', sym: 'SIT', f: 240 } },
  CY: { eur: 2008, pre: { u: 'livres chypriotes', sym: '£C', f: .585 } },
  MT: { eur: 2008, pre: { u: 'lires maltaises', sym: 'Lm', f: .429 } },
  SK: { eur: 2009, pre: { u: 'couronnes slovaques', sym: 'Sk', f: 30.1 } },
  EE: { eur: 2011, pre: { u: 'couronnes estoniennes', sym: 'EEK', f: 15.6 } },
  LV: { eur: 2014, pre: { u: 'lats lettons', sym: 'Ls', f: .703 } },
  LT: { eur: 2015, pre: { u: 'litas lituaniens', sym: 'Lt', f: 3.45 } },
  HR: { eur: 2023, pre: { u: 'kunas croates', sym: 'kn', f: 7.53 } },
  /* Micro-États qui utilisent (ou ont utilisé officieusement) l'euro */
  MC: { eur: 2002, pre: { u: 'francs monégasques', sym: 'F', f: 6.56 } },
  AD: { eur: 2002, pre: { u: 'pesetas andorranes', sym: 'Pts', f: 166 } },
  SM: { eur: 2002, pre: { u: 'lires saint-marinaises', sym: '₤', f: 1936 } },
  VA: { eur: 2002, pre: { u: 'lires vaticanes', sym: '₤', f: 1936 } },
  XK: { eur: 2002, pre: { u: 'marks allemands', sym: 'DM', f: 1.956 } },
  ME: { eur: 2002, pre: { u: 'marks allemands', sym: 'DM', f: 1.956 } },
  /* Europe hors zone euro */
  CH: { cur: { u: 'francs suisses', sym: 'CHF', f: .95 } },
  LI: { cur: { u: 'francs suisses', sym: 'CHF', f: .95 } },
  GB: { cur: { u: 'livres sterling', sym: '£', f: .85 } },
  SE: { cur: { u: 'couronnes suédoises', sym: 'kr', f: 11.3 } },
  NO: { cur: { u: 'couronnes norvégiennes', sym: 'kr', f: 11.6 } },
  DK: { cur: { u: 'couronnes danoises', sym: 'kr', f: 7.46 } },
  PL: { cur: { u: 'zlotys', sym: 'zł', f: 4.3 } },
  CZ: { cur: { u: 'couronnes tchèques', sym: 'Kč', f: 25 } },
  HU: { cur: { u: 'forints', sym: 'Ft', f: 395 } },
  RO: { cur: { u: 'lei roumains', sym: 'lei', f: 5 } },
  RU: { cur: { u: 'roubles', sym: '₽', f: 100 } },
  UA: { cur: { u: 'hryvnias', sym: '₴', f: 45 } },
  TR: { cur: { u: 'livres turques', sym: '₺', f: 37 } },
  IS: { cur: { u: 'couronnes islandaises', sym: 'kr', f: 150 } },
  MD: { cur: { u: 'leus moldaves', sym: 'L', f: 19.5 } },
  BY: { cur: { u: 'roubles biélorusses', sym: 'Br', f: 3.5 } },
  BA: { cur: { u: 'marks convertibles', sym: 'KM', f: 1.96 } },
  RS: { cur: { u: 'dinars serbes', sym: 'din', f: 117 } },
  MK: { cur: { u: 'denars macédoniens', sym: 'ден', f: 61.5 } },
  AL: { cur: { u: 'leks', sym: 'L', f: 100 } },
  BG: { cur: { u: 'levs bulgares', sym: 'лв', f: 1.96 } },
  /* Amérique du Nord */
  CA: { cur: { u: 'dollars canadiens', sym: '$', f: 1.5 } },
  US: { cur: { u: 'dollars', sym: '$', f: 1.05 } },
  MX: { cur: { u: 'pesos mexicains', sym: '$', f: 19 } },
  /* Amérique centrale et Caraïbes */
  EC: { cur: { u: 'dollars', sym: '$', f: 1.05 } },
  SV: { cur: { u: 'dollars', sym: '$', f: 1.05 } },
  GT: { cur: { u: 'quetzales', sym: 'Q', f: 8.4 } },
  HN: { cur: { u: 'lempiras', sym: 'L', f: 27 } },
  NI: { cur: { u: 'cordobas', sym: 'C$', f: 39 } },
  CR: { cur: { u: 'colons costariciens', sym: '₡', f: 535 } },
  PA: { cur: { u: 'balboas', sym: 'B/.', f: 1.05 } },
  BZ: { cur: { u: 'dollars bélizéens', sym: 'BZ$', f: 2.1 } },
  HT: { cur: { u: 'gourdes', sym: 'G', f: 140 } },
  BS: { cur: { u: 'dollars bahaméens', sym: 'B$', f: 1.05 } },
  TT: { cur: { u: 'dollars de Trinité', sym: 'TT$', f: 7.1 } },
  BB: { cur: { u: 'dollars barbadiens', sym: 'Bds$', f: 2.1 } },
  GY: { cur: { u: 'dollars guyaniens', sym: 'G$', f: 220 } },
  SR: { cur: { u: 'dollars surinamais', sym: 'Sr$', f: 38 } },
  AG: { cur: { u: 'dollars des Caraïbes orientales', sym: 'EC$', f: 2.84 } },
  DM: { cur: { u: 'dollars des Caraïbes orientales', sym: 'EC$', f: 2.84 } },
  GD: { cur: { u: 'dollars des Caraïbes orientales', sym: 'EC$', f: 2.84 } },
  LC: { cur: { u: 'dollars des Caraïbes orientales', sym: 'EC$', f: 2.84 } },
  VC: { cur: { u: 'dollars des Caraïbes orientales', sym: 'EC$', f: 2.84 } },
  KN: { cur: { u: 'dollars des Caraïbes orientales', sym: 'EC$', f: 2.84 } },
  DO: { cur: { u: 'pesos dominicains', sym: 'RD$', f: 63 } },
  JM: { cur: { u: 'dollars jamaïcains', sym: 'J$', f: 165 } },
  CU: { cur: { u: 'pesos cubains', sym: '$', f: 320 } },
  /* Amérique du Sud */
  AR: { cur: { u: 'pesos argentins', sym: '$', f: 1500 } },
  CL: { cur: { u: 'pesos chiliens', sym: '$', f: 1020 } },
  CO: { cur: { u: 'pesos colombiens', sym: '$', f: 4600 } },
  PE: { cur: { u: 'soles', sym: 'S/', f: 4 } },
  VE: { cur: { u: 'bolivars', sym: 'Bs', f: 185 } },
  UY: { cur: { u: 'pesos uruguayens', sym: '$', f: 45 } },
  BO: { cur: { u: 'bolivianos', sym: 'Bs', f: 7.3 } },
  PY: { cur: { u: 'guaranis', sym: '₲', f: 8200 } },
  BR: { cur: { u: 'reals', sym: 'R$', f: 5.8 } },
  /* Afrique du Nord et Moyen-Orient */
  EG: { cur: { u: 'livres égyptiennes', sym: '£E', f: 52 } },
  DZ: { cur: { u: 'dinars algériens', sym: 'DA', f: 143 } },
  TN: { cur: { u: 'dinars tunisiens', sym: 'DT', f: 3.3 } },
  MA: { cur: { u: 'dirhams marocains', sym: 'DH', f: 10.8 } },
  LY: { cur: { u: 'dinars libyens', sym: 'LD', f: 5.2 } },
  SD: { cur: { u: 'livres soudanaises', sym: 'SDG', f: 650 } },
  SS: { cur: { u: 'livres sud-soudanaises', sym: 'SSP', f: 2900 } },
  SA: { cur: { u: 'riyals saoudiens', sym: 'SAR', f: 3.95 } },
  AE: { cur: { u: 'dirhams', sym: 'AED', f: 3.86 } },
  IL: { cur: { u: 'shekels', sym: '₪', f: 4 } },
  PS: { cur: { u: 'shekels', sym: '₪', f: 4 } },
  JO: { cur: { u: 'dinars jordaniens', sym: 'JD', f: .77 } },
  LB: { cur: { u: 'livres libanaises', sym: 'L£', f: 95000 } },
  IQ: { cur: { u: 'dinars irakiens', sym: 'ID', f: 1420 } },
  IR: { cur: { u: 'rials iraniens', sym: '﷼', f: 45000 } },
  QA: { cur: { u: 'riyals qataris', sym: 'QAR', f: 3.85 } },
  OM: { cur: { u: 'rials omanais', sym: 'ر.ع.', f: .42 } },
  KW: { cur: { u: 'dinars koweïtiens', sym: 'KD', f: .33 } },
  BH: { cur: { u: 'dinars bahreïnis', sym: 'BD', f: .41 } },
  SY: { cur: { u: 'livres syriennes', sym: 'LS', f: 14200 } },
  YE: { cur: { u: 'rials yéménites', sym: '﷼', f: 270 } },
  /* Afrique subsaharienne */
  SN: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  CI: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  ML: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  NE: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  BF: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  GW: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  TG: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  BJ: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  CM: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  TD: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  GA: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  CG: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  CF: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  GQ: { cur: { u: 'francs CFA', sym: 'FCFA', f: 655.957 } },
  NG: { cur: { u: 'nairas', sym: '₦', f: 1700 } },
  GH: { cur: { u: 'cedis', sym: '₵', f: 15.5 } },
  CD: { cur: { u: 'francs congolais', sym: 'FC', f: 3000 } },
  KE: { cur: { u: 'shillings kényans', sym: 'KSh', f: 145 } },
  ET: { cur: { u: 'birrs', sym: 'Br', f: 125 } },
  TZ: { cur: { u: 'shillings tanzaniens', sym: 'TSh', f: 2700 } },
  ZA: { cur: { u: 'rands', sym: 'R', f: 20 } },
  ZW: { cur: { u: 'dollars zimbabwéens', sym: 'Z$', f: 30000 } },
  GN: { cur: { u: 'francs guinéens', sym: 'FG', f: 9400 } },
  SL: { cur: { u: 'leones', sym: 'SLE', f: 24 } },
  LR: { cur: { u: 'dollars libériens', sym: 'L$', f: 205 } },
  AO: { cur: { u: 'kwanzas', sym: 'Kz', f: 980 } },
  ZM: { cur: { u: 'kwachas zambiens', sym: 'ZK', f: 28 } },
  MW: { cur: { u: 'kwachas malawites', sym: 'MWK', f: 1850 } },
  MZ: { cur: { u: 'meticais', sym: 'MT', f: 68 } },
  NA: { cur: { u: 'dollars namibiens', sym: 'N$', f: 20 } },
  BW: { cur: { u: 'pulas', sym: 'P', f: 14.7 } },
  LS: { cur: { u: 'malotis', sym: 'M', f: 20 } },
  SZ: { cur: { u: 'lilangenis', sym: 'E', f: 20 } },
  MG: { cur: { u: 'ariarys', sym: 'Ar', f: 4900 } },
  MU: { cur: { u: 'roupies mauriciennes', sym: 'Rs', f: 50 } },
  SC: { cur: { u: 'roupies seychelloises', sym: 'SR', f: 15 } },
  KM: { cur: { u: 'francs comoriens', sym: 'CF', f: 492 } },
  DJ: { cur: { u: 'francs djiboutiens', sym: 'Fdj', f: 195 } },
  ER: { cur: { u: 'nakfas', sym: 'Nfk', f: 22 } },
  SO: { cur: { u: 'shillings somaliens', sym: 'Sh.So.', f: 620 } },
  RW: { cur: { u: 'francs rwandais', sym: 'RWF', f: 1450 } },
  BI: { cur: { u: 'francs burundais', sym: 'FBu', f: 3100 } },
  UG: { cur: { u: 'shillings ougandais', sym: 'USh', f: 3800 } },
  CV: { cur: { u: 'escudos cap-verdiens', sym: 'Esc', f: 110.3 } },
  ST: { cur: { u: 'dobras', sym: 'Db', f: 24.5 } },
  GM: { cur: { u: 'dalasis', sym: 'D', f: 75 } },
  MR: { cur: { u: 'ouguiyas', sym: 'UM', f: 42 } },
  /* Asie */
  JP: { cur: { u: 'yens', sym: '¥', f: 160 } },
  CN: { cur: { u: 'yuans', sym: '¥', f: 7.6 } },
  TW: { cur: { u: 'dollars taïwanais', sym: 'NT$', f: 34 } },
  KR: { cur: { u: 'wons', sym: '₩', f: 1450 } },
  KP: { cur: { u: 'wons nord-coréens', sym: '₩', f: 1000 } },
  IN: { cur: { u: 'roupies', sym: '₹', f: 90 } },
  PK: { cur: { u: 'roupies pakistanaises', sym: '₨', f: 300 } },
  BD: { cur: { u: 'takas', sym: '৳', f: 128 } },
  ID: { cur: { u: 'roupies indonésiennes', sym: 'Rp', f: 16500 } },
  MY: { cur: { u: 'ringgits', sym: 'RM', f: 4.6 } },
  SG: { cur: { u: 'dollars singapouriens', sym: '$', f: 1.4 } },
  PH: { cur: { u: 'pesos philippins', sym: '₱', f: 60 } },
  VN: { cur: { u: 'dongs', sym: '₫', f: 26000 } },
  TH: { cur: { u: 'bahts', sym: '฿', f: 36 } },
  AM: { cur: { u: 'drams arméniens', sym: '֏', f: 420 } },
  AZ: { cur: { u: 'manats azerbaïdjanais', sym: '₼', f: 1.8 } },
  GE: { cur: { u: 'laris géorgiens', sym: '₾', f: 2.9 } },
  MN: { cur: { u: 'tugriks', sym: '₮', f: 3700 } },
  KZ: { cur: { u: 'tenges', sym: '₸', f: 560 } },
  UZ: { cur: { u: 'sums', sym: 'soʻm', f: 13500 } },
  TM: { cur: { u: 'manats turkmènes', sym: 'm', f: 3.7 } },
  KG: { cur: { u: 'soms kirghizes', sym: 'с', f: 92 } },
  TJ: { cur: { u: 'somonis', sym: 'TJS', f: 11.5 } },
  AF: { cur: { u: 'afghanis', sym: '؋', f: 75 } },
  NP: { cur: { u: 'roupies népalaises', sym: 'Rs', f: 145 } },
  BT: { cur: { u: 'ngultrums', sym: 'Nu.', f: 90 } },
  LK: { cur: { u: 'roupies srilankaises', sym: 'Rs', f: 320 } },
  MV: { cur: { u: 'rufiyaas', sym: 'Rf', f: 16.8 } },
  MM: { cur: { u: 'kyats', sym: 'K', f: 2300 } },
  LA: { cur: { u: 'kips', sym: '₭', f: 23500 } },
  KH: { cur: { u: 'riels', sym: '៛', f: 4350 } },
  BN: { cur: { u: 'dollars de Brunei', sym: '$', f: 1.4 } },
  TL: { cur: { u: 'dollars', sym: '$', f: 1.05 } },
  /* Océanie */
  AU: { cur: { u: 'dollars australiens', sym: '$', f: 1.65 } },
  NZ: { cur: { u: 'dollars néo-zélandais', sym: '$', f: 1.75 } },
  PG: { cur: { u: 'kinas', sym: 'K', f: 4.2 } },
  FJ: { cur: { u: 'dollars fidjiens', sym: '$', f: 2.4 } },
  SB: { cur: { u: 'dollars des Salomon', sym: '$', f: 8.8 } },
  VU: { cur: { u: 'vatus', sym: 'VT', f: 127 } },
  WS: { cur: { u: 'talas', sym: 'T', f: 2.9 } },
  TO: { cur: { u: 'paʻangas', sym: 'T$', f: 2.5 } },
  KI: { cur: { u: 'dollars australiens', sym: '$', f: 1.65 } },
  FM: { cur: { u: 'dollars', sym: '$', f: 1.05 } },
  PW: { cur: { u: 'dollars', sym: '$', f: 1.05 } },
  MH: { cur: { u: 'dollars', sym: '$', f: 1.05 } },
  NR: { cur: { u: 'dollars australiens', sym: '$', f: 1.65 } },
  TV: { cur: { u: 'dollars australiens', sym: '$', f: 1.65 } }
};
/* ---------- Permis par pays, en complément de COUNTRIES[cc].v (qui reste prioritaire) ---------- */
const VISA_BY_CC = {
  /* Zone euro / UE (hors pays déjà détaillés dans COUNTRIES : BE, ES, PT, DE) */
  IT: { travail: { base: .5, deg: 0, fee: 150, m: 3 }, etudes: { fee: 200, m: 4 }, retraite: { fee: 200, m: 4, min: 25000 } },
  NL: { travail: { base: .45, deg: 2, fee: 320, m: 2 }, etudes: { fee: 210, m: 3 } },
  AT: { travail: { base: .45, deg: 1, fee: 120, m: 3 }, etudes: { fee: 150, m: 3 } },
  IE: { travail: { base: .4, deg: 2, fee: 1000, m: 3 }, etudes: { fee: 300, m: 3 } },
  SE: { travail: { base: .4, deg: 2, fee: 200, m: 3 }, etudes: { fee: 100, m: 3 } },
  NO: { travail: { base: .35, deg: 2, fee: 600, m: 3 }, etudes: { fee: 0, m: 2 } },
  DK: { travail: { base: .4, deg: 2, fee: 500, m: 3 }, etudes: { fee: 100, m: 3 } },
  FI: { travail: { base: .4, deg: 1, fee: 450, m: 3 }, etudes: { fee: 350, m: 3 } },
  PL: { travail: { base: .6, deg: 0, fee: 100, m: 2 }, etudes: { fee: 50, m: 2 } },
  CZ: { travail: { base: .55, deg: 0, fee: 100, m: 2 }, etudes: { fee: 50, m: 2 } },
  HU: { travail: { base: .55, deg: 0, fee: 100, m: 2 }, etudes: { fee: 50, m: 2 } },
  RO: { travail: { base: .55, deg: 0, fee: 80, m: 2 }, etudes: { fee: 50, m: 2 } },
  GR: { travail: { base: .5, deg: 0, fee: 150, m: 3 }, etudes: { fee: 100, m: 2 }, retraite: { fee: 150, m: 3, min: 20000 }, invest: { min: 250000, fee: 2000, m: 4 } },
  LU: { travail: { base: .4, deg: 2, fee: 100, m: 2 } },
  MT: { travail: { base: .4, deg: 1, fee: 300, m: 3 }, invest: { min: 690000, fee: 7000, m: 10 }, cinv: 750000 },
  CY: { travail: { base: .4, deg: 1, fee: 200, m: 3 }, invest: { min: 300000, fee: 5000, m: 6 } },
  IS: { travail: { base: .3, deg: 2, fee: 500, m: 3 } },
  EE: { travail: { base: .5, deg: 0, fee: 160, m: 2 }, etudes: { fee: 100, m: 2 } },
  LV: { travail: { base: .5, deg: 0, fee: 160, m: 2 } },
  LT: { travail: { base: .5, deg: 0, fee: 160, m: 2 } },
  SK: { travail: { base: .55, deg: 0, fee: 100, m: 2 } },
  SI: { travail: { base: .5, deg: 1, fee: 100, m: 2 } },
  HR: { travail: { base: .5, deg: 0, fee: 100, m: 2 } },
  BG: { travail: { base: .55, deg: 0, fee: 80, m: 2 } },
  /* Europe hors UE */
  RU: { travail: { base: .3, deg: 2, fee: 300, m: 4 }, etudes: { fee: 150, m: 3 } },
  UA: { travail: { base: .3, deg: 1, fee: 100, m: 2 } },
  TR: { travail: { base: .35, deg: 1, fee: 200, m: 2 }, etudes: { fee: 100, m: 2 }, retraite: { fee: 150, m: 2, min: 18000 }, cinv: 400000 },
  RS: { travail: { base: .4, deg: 1, fee: 100, m: 2 } },
  AL: { travail: { base: .5, deg: 0, fee: 80, m: 2 } },
  /* Amériques */
  MX: { travail: { base: .4, deg: 1, fee: 200, m: 2 }, etudes: { fee: 100, m: 2 }, retraite: { fee: 150, m: 2, min: 20000 }, pvt: { max: 30, ch: .7, fee: 150, m: 2 } },
  AR: { travail: { base: .4, deg: 0, fee: 150, m: 2 }, retraite: { fee: 100, m: 2, min: 15000 }, pvt: { max: 30, ch: .6, fee: 100, m: 2 } },
  CL: { travail: { base: .45, deg: 1, fee: 200, m: 2 }, retraite: { fee: 150, m: 2, min: 20000 }, pvt: { max: 30, ch: .6, fee: 150, m: 2 } },
  CO: { travail: { base: .4, deg: 0, fee: 150, m: 2 }, retraite: { fee: 120, m: 2, min: 15000 } },
  PE: { travail: { base: .4, deg: 0, fee: 150, m: 2 }, retraite: { fee: 120, m: 2, min: 15000 } },
  UY: { travail: { base: .5, deg: 0, fee: 150, m: 2 }, retraite: { fee: 150, m: 2, min: 18000 }, pvt: { max: 30, ch: .6, fee: 100, m: 2 } },
  EC: { travail: { base: .45, deg: 0, fee: 150, m: 2 }, retraite: { fee: 150, m: 2, min: 15000 } },
  PA: { travail: { base: .35, deg: 1, fee: 300, m: 3 }, retraite: { fee: 200, m: 2, min: 12000 }, invest: { min: 300000, fee: 2000, m: 3 } },
  CR: { travail: { base: .35, deg: 1, fee: 300, m: 3 }, retraite: { fee: 200, m: 2, min: 15000 } },
  DO: { travail: { base: .4, deg: 0, fee: 200, m: 2 }, retraite: { fee: 150, m: 2, min: 15000 } },
  /* Afrique du Nord */
  DZ: { travail: { base: .45, deg: 0, fee: 100, m: 3 } },
  TN: { travail: { base: .5, deg: 0, fee: 100, m: 2 }, retraite: { fee: 100, m: 2, min: 15000 } },
  EG: { travail: { base: .4, deg: 0, fee: 150, m: 2 }, retraite: { fee: 100, m: 2, min: 15000 } },
  /* Afrique subsaharienne */
  CI: { travail: { base: .55, deg: 0, fee: 80, m: 2 } },
  CM: { travail: { base: .5, deg: 0, fee: 80, m: 2 } },
  CD: { travail: { base: .4, deg: 0, fee: 100, m: 3 } },
  KE: { travail: { base: .4, deg: 1, fee: 150, m: 2 } },
  ZA: { travail: { base: .35, deg: 1, fee: 300, m: 4 }, retraite: { fee: 200, m: 3, min: 20000 } },
  NG: { travail: { base: .4, deg: 0, fee: 150, m: 3 } },
  GH: { travail: { base: .45, deg: 0, fee: 120, m: 2 } },
  MG: { travail: { base: .5, deg: 0, fee: 80, m: 2 }, retraite: { fee: 80, m: 2, min: 10000 } },
  RW: { travail: { base: .45, deg: 0, fee: 100, m: 2 } },
  /* Moyen-Orient */
  IL: { travail: { base: .35, deg: 2, fee: 400, m: 3 }, etudes: { fee: 200, m: 3 } },
  SA: { travail: { base: .4, deg: 1, fee: 500, m: 2 } },
  QA: { travail: { base: .4, deg: 1, fee: 400, m: 2 } },
  JO: { travail: { base: .4, deg: 0, fee: 150, m: 2 } },
  LB: { travail: { base: .35, deg: 0, fee: 150, m: 2 } },
  /* Asie */
  CN: { travail: { base: .3, deg: 2, fee: 400, m: 3 }, etudes: { fee: 300, m: 4 } },
  SG: { travail: { base: .3, deg: 3, fee: 500, m: 2 }, etudes: { fee: 400, m: 3 } },
  KR: { travail: { base: .35, deg: 2, fee: 300, m: 3 }, etudes: { fee: 250, m: 4 }, pvt: { max: 30, ch: .7, fee: 150, m: 2 } },
  TW: { travail: { base: .4, deg: 2, fee: 250, m: 2 }, etudes: { fee: 200, m: 3 }, pvt: { max: 30, ch: .75, fee: 0, m: 2 } },
  IN: { travail: { base: .3, deg: 1, fee: 200, m: 3 }, etudes: { fee: 150, m: 3 } },
  ID: { travail: { base: .35, deg: 1, fee: 250, m: 2 }, retraite: { fee: 200, m: 2, min: 18000, age: 55 } },
  PH: { travail: { base: .4, deg: 0, fee: 200, m: 2 }, retraite: { fee: 150, m: 2, min: 12000, age: 50 } },
  VN: { travail: { base: .4, deg: 1, fee: 150, m: 2 } },
  MY: { travail: { base: .4, deg: 1, fee: 200, m: 2 }, retraite: { fee: 250, m: 2, min: 25000 } },
  GE: { travail: { base: .55, deg: 0, fee: 80, m: 1 }, retraite: { fee: 50, m: 1, min: 8000 } },
  /* Océanie */
  NZ: { travail: { base: .4, deg: 2, fee: 1200, m: 4 }, etudes: { fee: 500, m: 3 }, pvt: { max: 35, ch: .9, fee: 300, m: 1 } },
  VU: { cinv: 130000 },
  /* Caraïbes : passeports dorés historiques (Saint-Christophe-et-Niévès, premier programme du genre, dès 1984) */
  KN: { cinv: 250000 },
  DM: { cinv: 200000 },
  AG: { cinv: 230000 },
  GD: { cinv: 235000 },
  LC: { cinv: 240000 }
};
const VISAS = {
  retour: { n: 'Rentrer au pays', d: 'Tu as la nationalité : aucune démarche.', long: true },
  voyage: { n: 'Partir à l\'aventure', d: 'Pas de visa à ton époque : il suffit de payer le voyage et de survivre au trajet.', long: true },
  libre: { n: 'Libre circulation', d: 'Citoyen européen : tu t\'installes quand tu veux.', long: true },
  travail: { n: 'Visa de travail', d: 'Il faut convaincre un employeur et l\'administration.', long: true },
  etudes: { n: 'Visa étudiant', d: 'Inscription à la fac sur place. Valable 4 ans.', temp: 4 },
  pvt: { n: 'Visa vacances-travail', d: 'Un an ou deux pour bosser et voyager. Tirage au sort selon les pays.', temp: 2 },
  invest: { n: 'Visa investisseur', d: 'Tu achètes ton droit de rester. Le capitalisme, ça marche.', long: true },
  retraite: { n: 'Visa retraite', d: 'Pour profiter du soleil avec ta pension.', long: true, noWork: true },
  loterie: { n: 'Loterie de la carte verte', d: 'Environ 2 % de chances. Un ticket par an.', long: true },
  conjoint: { n: 'Visa conjoint', d: 'Ton couple est originaire d\'ici. L\'amour ouvre les frontières.', long: true },
  citinvest: { n: 'Passeport doré', d: 'Tu achètes directement la nationalité, sans jamais devoir y vivre.', long: true }
};
const speaks = (p, K) => p.langs.includes(K.lang) || (K.alt || []).some(l => p.langs.includes(l));
/* Libre circulation : CEE en 1968, Royaume-Uni de 1973 au Brexit, Espagne et Portugal en 1992, Suisse en 2002 */
const EU_FROM = { FR: 1968, BE: 1968, DE: 1968, GB: 1973, ES: 1992, PT: 1992, CH: 2002, IT: 1968, NL: 1968, AT: 1995, IE: 1973, SE: 1995, DK: 1973, FI: 1995, PL: 2004, CZ: 2004, HU: 2004, RO: 2007, GR: 1981, LU: 1968, MT: 2004, CY: 2004, EE: 2004, LV: 2004, LT: 2004, SK: 2004, SI: 2004, HR: 2013, BG: 2007 };
const euAt = (c, y = yearNow()) => EU_FROM[c] != null && y >= EU_FROM[c] && !(c === 'GB' && y > 2020);
const isEU = p => p.cits.some(c => euAt(c));

/* ---------- Économie d'un pays à une époque : les écarts de niveau de vie se creusent avec le temps ---------- */
const _econ = {};
function econOf(cc = S ? S.p.country : 'FR', y = yearNow()) {
  const key = cc + ':' + y; if (_econ[key]) return _econ[key];
  const K = COUNTRIES[cc] || COUNTRIES.FR, pl = placeInfo(cc, y);
  const sq = y < 1800 ? .3 : y < 1914 ? .5 : y < 1960 ? .75 : 1;
  const tax = y < 1914 ? .9 : y < 1946 ? .86 : y < 1960 ? Math.min(1, K.tax + .06) : K.tax;
  return (_econ[key] = Object.assign({}, K, { n: pl.n, f: pl.f, cities: pl.cities, sal: 1 + (K.sal - 1) * sq, cost: 1 + (K.cost - 1) * sq, tax }));
}

/* ---------- Voyager avant les visas ---------- */
const FAR = { US: 3, CA: 3, BR: 3, AU: 5, JP: 5, TH: 5, AE: 4, SN: 2, MA: 1,
  MX: 3, AR: 4, CL: 4, CO: 3, PE: 4, VE: 3, CU: 3, UY: 4, DO: 3, JM: 3,
  EG: 2, DZ: 1, TN: 1, NG: 2, GH: 2, CI: 2, CM: 2, CD: 3, KE: 3, ET: 3, TZ: 3, ZA: 4, ZW: 4,
  SA: 2, IL: 2, JO: 2, LB: 1, IQ: 2, IR: 3, QA: 3,
  CN: 4, TW: 5, KR: 5, KP: 5, IN: 3, PK: 3, BD: 3, ID: 5, MY: 5, SG: 5, PH: 5, VN: 5, NZ: 5,
  RU: 2, UA: 1, TR: 1,
  LU: .5, MT: 1, CY: 2, IS: 2, EE: 1, LV: 1, LT: 1, SK: .5, SI: .5, HR: 1, BA: 1, RS: 1, ME: 1, MK: 1, AL: 1, XK: 1, BG: 1, MD: 1, BY: 1, MC: .5, AD: .5, SM: .5, LI: .5, VA: .5,
  EC: 3, BO: 4, PY: 4, GT: 2, HN: 2, SV: 2, NI: 2, CR: 2, PA: 2, BZ: 2, HT: 2, BS: 2, TT: 3, BB: 3, GY: 3, SR: 3, AG: 3, DM: 3, GD: 3, LC: 3, VC: 3, KN: 3,
  LY: 1, SD: 2, SS: 3, MR: 1, ML: 2, NE: 2, TD: 2, BF: 2, GN: 2, GW: 2, SL: 2, LR: 2, TG: 2, BJ: 2, GA: 2, CG: 3, CF: 3, GQ: 2, AO: 3, ZM: 3, MW: 3, MZ: 3, NA: 4, BW: 4, LS: 4, SZ: 4, MG: 4, MU: 4, SC: 3, KM: 3, DJ: 2, ER: 2, SO: 2, RW: 3, BI: 3, UG: 3, CV: 2, ST: 2, GM: 1,
  SY: 1, YE: 2, OM: 3, KW: 2, BH: 3, PS: 1,
  MN: 4, KZ: 3, UZ: 3, TM: 3, KG: 3, TJ: 3, AF: 2, NP: 3, BT: 4, LK: 4, MV: 5, MM: 4, LA: 4, KH: 4, BN: 5, TL: 5, AM: 1, AZ: 1, GE: 1,
  PG: 5, FJ: 5, SB: 5, VU: 5, WS: 5, TO: 5, KI: 5, FM: 5, PW: 5, MH: 5, NR: 5, TV: 5 };
const dist = (a, b) => Math.max(FAR[a] || 0, FAR[b] || 0) || (a === b ? 0 : .5);
function travelMonths(from, to, y = yearNow()) {
  const d = dist(from, to);
  if (d <= .5) return y < 1850 ? 1 : 1;
  if (y < 1840) return Math.round(d * (d >= 5 ? 1.1 : .8)) + 1;
  if (y < 1914) return d >= 5 ? 2 : 1;
  return 1;
}
const travelCost = (from, to, y = yearNow()) => y < -3000 ? 0 : Math.round([300, 300, 700, 2500, 3500, 4500][Math.ceil(dist(from, to))] * (y < 1800 ? 1.4 : 1));
const seaRisk = (from, to, y = yearNow()) => { const d = dist(from, to); return d < 2 || y >= 1880 ? 0 : (y < 1700 ? .08 : y < 1800 ? .05 : .025) * (d >= 5 ? 1.6 : 1); };
const voyageName = (y = yearNow()) => y < -3000 ? 'Suivre les troupeaux vers d\'autres terres' : y < 1500 ? 'Prendre la route' : y < 1850 ? 'Embarquer pour l\'aventure' : 'Partir à l\'aventure';

function visaOptions(cc) {
  const p = S.p, y = yearNow(), K = econOf(cc), out = [], rank = EDU_RANK[p.degree];
  const add = (id, ok, ch, fee, m, req, n) => out.push({ id, n: n || VISAS[id].n, d: VISAS[id].d, ok, ch: Math.max(0.01, Math.min(1, ch)), fee: fee || 0, m: m || 1, req: req || '' });
  if (!reachable(cc, y)) return out;
  if (p.cits.includes(cc)) { add('retour', p.age >= 14, 1, 0, 1, 'Dès 14 ans'); return out; }
  if (y < 1914) { add('voyage', p.age >= 14, 1, travelCost(p.country, cc, y), travelMonths(p.country, cc, y), 'Dès 14 ans', voyageName(y)); return out; }
  if (euAt(cc, y) && isEU(p)) { add('libre', p.age >= 16, 1, 0, 1, p.age < 16 ? 'Dès 16 ans' : ''); return out; }
  const V = K.v || VISA_BY_CC[cc] || { travail: { base: .5, deg: 0, fee: 200, m: 3 } }, sp = rels('spouse')[0], old = y < 1975;
  if (sp && sp.cit === cc) add('conjoint', true, .9, 400, 5);
  if (V.travail) { const t = V.travail, dg = old ? 0 : t.deg, okD = rank >= dg;
    add('travail', p.age >= 18 && p.age <= 62 && okD, (old ? Math.min(.85, t.base + .3) : t.base) + (speaks(p, K) ? .15 : -.1) + (rank - dg) * .08 + (p.st.smarts - 50) / 300 - p.record * .2, old ? Math.round(t.fee / 3) : t.fee, t.m,
      p.age < 18 ? 'Dès 18 ans' : !okD ? `Diplôme requis : ${['aucun', 'brevet', 'bac', 'licence', 'master'][dg]}` : ''); }
  if (V.etudes && y >= 1946) { const okA = p.age >= 18 && p.age <= 30, okD = rank >= 2;
    add('etudes', okA && okD, .75 + (speaks(p, K) ? .1 : -.15), V.etudes.fee, V.etudes.m, !okA ? 'Entre 18 et 30 ans' : !okD ? 'Bac requis' : ''); }
  if (V.pvt && y >= 2000) { const ok = p.age >= 18 && p.age <= V.pvt.max && !p.flags['pvt_' + cc];
    add('pvt', ok, V.pvt.ch, V.pvt.fee, V.pvt.m, p.flags['pvt_' + cc] ? 'Déjà utilisé (une fois dans la vie)' : `Entre 18 et ${V.pvt.max} ans`); }
  if (V.invest && y >= 1990) add('invest', p.money >= V.invest.min, .9 - p.record * .3, V.invest.fee, V.invest.m, `Investir ${fmt(V.invest.min)}`);
  if (V.retraite && y >= 1960) { const a = V.retraite.age || 55, ok = p.age >= a && (p.retired || p.money >= V.retraite.min);
    add('retraite', ok, .85, V.retraite.fee, V.retraite.m, `Dès ${a} ans, retraité ou ${fmt(V.retraite.min)} d'économies`); }
  if (V.loterie && y >= 1995) add('loterie', p.age >= 18 && rank >= 2 && !lim0('dv'), V.loterie.ch, 0, V.loterie.m, 'Bac requis, une participation par an');
  if (V.cinv && y >= 1984) add('citinvest', p.age >= 18 && p.money >= V.cinv, .95 - p.record * .5, V.cinv, 1, `Acheter la nationalité pour ${fmt(V.cinv)}, sans condition de résidence`);
  return out;
}
function lim0(k) { return !!(S.p.flags[k] === S.date.y); }
function applyVisa(cc, o) {
  const p = S.p, K = econOf(cc);
  if (p.visa) return [`Un départ est déjà prévu pour ${econOf(p.visa.cc).n}. Patience.`, 'x'];
  if (!o.ok) return [`Tu ne remplis pas les conditions : ${o.req}.`, 'x'];
  if (p.money < o.fee) return [`Il te faut ${fmt(o.fee)} pour ${o.id === 'voyage' ? 'payer le voyage' : 'les frais de dossier'}.`, 'x'];
  if (o.fee) fx({ money: -o.fee });
  if (o.id === 'loterie') p.flags.dv = S.date.y;
  if (o.id === 'pvt') p.flags['pvt_' + cc] = 1;
  if (o.id === 'citinvest') { if (!p.cits.includes(cc)) p.cits.push(cc); fx({ happy: 10 }); return [`Nationalité ${K.f} ${K.n} achetée directement, cash sur table. Tu as un passeport de plus, sans avoir quitté ton canapé.`, 'big']; }
  if (o.id === 'retour' || o.id === 'libre' || (o.id === 'voyage' && o.m <= 1)) { queue('move_city', { cc, id: o.id }); return ['', 'q']; }
  const vy = Math.max(1, Math.round(o.m / 12));
  p.visa = { cc, id: o.id, m: vy, ch: o.ch };
  if (o.id === 'voyage') return [`Tu pars pour ${K.n}. ${yearNow() < 1840 ? 'Des semaines de traversée t\'attendent, avec des biscuits durs comme la pierre et des rats à bord.' : 'Un long voyage en bateau à vapeur t\'attend, en troisième classe.'} Arrivée dans ${ans(vy)}.`, 'n'];
  return [`Dossier de ${o.n.toLowerCase()} envoyé pour ${K.f} ${K.n}. Réponse dans ${ans(vy)}.${o.fee ? ` Frais : ${fmt(o.fee)}.` : ''}`, 'n'];
}
/* Naturalisation : seuil réduit si marié·e à un·e citoyen·ne local·e (cf. engine.js#yearStart et events3.js#natu) */
function natuFast() { const sp = partner(); return !!(sp && sp.type === 'spouse' && sp.cit === S.p.country); }
function natuEligible(p) { return !p.cits.includes(p.country) && !!p.permit && p.resYears >= (natuFast() ? 3 : 5); }
function tryNatu() {
  const p = S.p, fast = natuFast();
  p.flags['natu_' + p.country] = 1;
  if (chance((speaks(p, C()) ? .8 : .25) - p.record * .2 + (fast ? .15 : 0))) { p.cits.push(p.country); p.permit = null; fx({ happy: 12 }); return [`Nationalité obtenue ! Tu as maintenant le passeport ${C().f}.${fast ? ' Ton mariage a bien aidé le dossier.' : ''} Tu as chanté l'hymne faux.`, 'big']; }
  fx({ happy: -6 }); return ['Entretien raté. Tu n\'as pas su citer les trois derniers chefs de l\'État.', 'b'];
}
function moveTo(cc, city, vid) {
  const p = S.p, y = yearNow(), K = econOf(cc), risk = vid === 'voyage' ? seaRisk(p.country, cc, y) : 0, cost = Math.round(1500 * K.cost * Math.max(.2, livingMult()));
  if (risk && chance(risk)) { die(y < 1750 ? 'pendant la traversée, emporté·e par le scorbut, et jeté·e par-dessus bord enveloppé·e dans un hamac.' : 'dans un naufrage, au large des côtes, avec tout l\'équipage.'); return ['…', 'x']; }
  p.country = cc; p.city = city; p.dep = null; p.depOf = null; p.visa = null;
  if (!p.lived.includes(cc)) p.lived.push(cc);
  const V = VISAS[vid] || {};
  if (y < 1914 && !p.cits.includes(cc)) p.cits.push(cc);
  p.permit = p.cits.includes(cc) ? null : { type: vid, long: !!V.long, m: V.temp || null, noWork: !!V.noWork };
  if (!p.cits.includes(cc)) p.resYears = 0;
  const lines = [];
  if (p.job) { lines.push(`adieu ton poste de ${p.job.title}`); p.job = null; }
  p.side = null;
  if (vid === 'etudes') p.school = { stage: 'sup', kind: 'fac', left: 3, grades: rnd(45, 70) };
  else if (p.school && p.school.stage === 'sup') { lines.push('tes études s\'arrêtent là'); p.school = null; }
  if (p.home === 'parents' || p.home === 'van') p.home = 'loc';
  if (p.gang) { lines.push(`${p.gang.name} ne te suit pas`); p.gang = null; }
  if (p.deal) { lines.push('ton réseau reste sur place, sans toi'); p.deal = null; }
  const lv = partner();
  if (lv) { if (lv.rel > 55 || chance(.3)) lines.push(`${lv.first} te suit`); else { lv.type = 'ex'; lv.rel = clamp(lv.rel - 30); lines.push(`${lv.first} refuse de partir et te quitte`); } }
  rels('friend').forEach(f => f.rel = clamp(f.rel - 20));
  p.money -= cost;
  fx({ happy: 10 });
  const lang = y >= 1500 && !speaks(p, K) ? ` Tu ne parles pas ${LANG_NAME[K.lang]}. Ça va être sportif.` : '';
  return [`Nouvelle vie ${aArt(city)}, ${K.f} ${K.n} ! Installation : ${fmt(cost)}.${lines.length ? ' Au passage : ' + lines.join(', ') + '.' : ''}${lang}`, 'big'];
}
/* Déménagement automatique quand tu signes dans un club loin de chez toi (cf. sports2.js#signOffer). Renvoie un message à ajouter au récit, ou null si rien à faire. */
function clubCityMove(city) {
  const p = S.p, cost = Math.round(400 * C().cost);
  if (p.city === city) return null;
  p.city = city;
  if (p.home === 'parents' || p.home === 'van') p.home = 'loc';
  if (p.money >= cost) fx({ money: -cost });
  return `tu déménages à ${city} pour te rapprocher de ton nouveau club`;
}
function clubRelocate(club) {
  const loc = clubLoc(club); if (!loc) return null;
  const [cc, city] = loc, p = S.p;
  if (p.country === cc) { const m = clubCityMove(city); return m ? [m, 'n'] : null; }
  const vid = p.cits.includes(cc) ? 'retour' : (euAt(cc) && isEU(p)) ? 'libre' : 'travail';
  return moveTo(cc, city, vid);
}
