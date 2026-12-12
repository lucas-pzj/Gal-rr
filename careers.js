/* ===== GALÈRE v3 — les métiers de chaque époque, de la grotte aux colonies martiennes ===== */
const JOB_CATS = { clan: 'Le clan', terre: 'Terre et élevage', artisan: 'Artisanat', commerce: 'Commerce et vente', resto: 'Restauration et hôtellerie', service: 'Service et domesticité',
  transport: 'Transport et mer', industrie: 'Usines et mines', btp: 'Bâtiment', sante: 'Santé', savoir: 'Église, école et savoir', droit: 'Droit, politique et administration',
  finance: 'Finance et affaires', tech: 'Tech', securite: 'Armée et sécurité', crea: 'Arts et spectacle', rue: 'Petits métiers de rue', divers: 'Métiers insolites' };
const L = (...a) => a.map(([t, x]) => ({ t, x }));
const J = (id, cat, s, t, o) => Object.assign({ id, cat, s, age: 16, deg: 0 }, typeof t === 'string' || Array.isArray(t) && typeof t[0] === 'string' ? { t } : { ladder: t }, o || {});
const PRE = -3001;
const JOBS = [
  /* Préhistoire : le clan */
  J('cueil', 'clan', 900, ['Cueilleur', 'Cueilleuse'], { to: PRE, age: 8 }),
  J('chasse', 'clan', 1500, L([['Rabatteur', 'Rabatteuse'], 1], [['Chasseur', 'Chasseuse'], 1.6], [['Chef de chasse', 'Cheffe de chasse'], 2.6]), { to: PRE, age: 12, minH: 45 }),
  J('peche_ph', 'clan', 1000, ['Pêcheur au harpon', 'Pêcheuse au harpon'], { to: PRE, age: 10 }),
  J('silex', 'clan', 1600, ['Tailleur de silex', 'Tailleuse de silex'], { to: PRE, age: 10 }),
  J('feu', 'clan', 1200, ['Gardien du feu', 'Gardienne du feu'], { to: PRE, age: 10 }),
  J('peintre_ph', 'clan', 1800, ['Peintre des grottes', 'Peintre des grottes'], { to: PRE, age: 12, minS: 50 }),
  J('conteur', 'clan', 1400, ['Conteur du clan', 'Conteuse du clan'], { to: PRE, age: 14 }),
  J('chaman', 'clan', 3000, ['Chaman', 'Chamane'], { to: PRE, age: 20, minS: 60 }),
  J('eleveur_neo', 'terre', 1500, ['Éleveur de chèvres', 'Éleveuse de chèvres'], { from: -6000, to: -3001, age: 10 }),
  /* Terre et élevage */
  J('paysan', 'terre', 6000, L([['Paysan', 'Paysanne'], 1], [['Laboureur', 'Laboureuse'], 1.5], [['Gros fermier', 'Grosse fermière'], 2.6]), { from: -3000, to: 1959, age: 10 }),
  J('serf', 'terre', 4500, ['Serf', 'Serve'], { from: 600, to: 1315, age: 10 }),
  J('journalier', 'terre', 6500, ['Journalier agricole', 'Journalière agricole'], { from: 476, to: 1959, age: 10 }),
  J('berger', 'terre', 5000, ['Berger', 'Bergère'], { from: -3000, age: 8 }),
  J('vigneron', 'terre', 9000, L([['Vigneron', 'Vigneronne'], 1], [['Maître de chai', 'Maîtresse de chai'], 1.8]), { from: -600 }),
  J('bucheron', 'terre', 8000, ['Bûcheron', 'Bûcheronne'], { from: -3000, minH: 50 }),
  J('pecheur', 'terre', 8000, ['Pêcheur', 'Pêcheuse'], { from: -3000, age: 12 }),
  J('agri', 'terre', 22000, L([['Agriculteur', 'Agricultrice'], 1], [['Exploitant agricole', 'Exploitante agricole'], 1.5]), { from: 1960 }),
  J('ferme_vert', 'terre', 36000, ['Fermier vertical', 'Fermière verticale'], { from: 2035, deg: 2 }),
  /* Artisanat */
  J('forgeron', 'artisan', 10000, L([['Forgeron', 'Forgeronne'], 1], [['Maître forgeron', 'Maîtresse forgeronne'], 1.7]), { from: -800, to: 1970 }),
  J('potier', 'artisan', 8500, ['Potier', 'Potière'], { from: -6000 }),
  J('tisserand', 'artisan', 8000, ['Tisserand', 'Tisserande'], { from: -4000, to: 1900 }),
  J('charpentier', 'artisan', 11000, L([['Charpentier', 'Charpentière'], 1], [['Maître charpentier', 'Maîtresse charpentière'], 1.7]), { from: -3000 }),
  J('menuisier', 'artisan', 11000, ['Menuisier', 'Menuisière'], { from: 1300 }),
  J('cordonnier', 'artisan', 8500, ['Cordonnier', 'Cordonnière'], { from: 476 }),
  J('tailleur', 'artisan', 9000, ['Tailleur d\'habits', 'Couturière'], { from: 1300 }),
  J('tonnelier', 'artisan', 9500, ['Tonnelier', 'Tonnelière'], { from: -50, to: 1960 }),
  J('pierre', 'artisan', 12000, L([['Tailleur de pierre', 'Tailleuse de pierre'], 1], [['Maître d\'œuvre de cathédrale', 'Maîtresse d\'œuvre'], 2.5]), { from: 1000, to: 1700, minH: 50 }),
  J('mosaiste', 'artisan', 14000, ['Mosaïste', 'Mosaïste'], { from: -52, to: 475 }),
  J('imprimeur', 'artisan', 15000, L([['Compagnon imprimeur', 'Compagnonne imprimeuse'], 1], [['Maître imprimeur', 'Maîtresse imprimeuse'], 2]), { from: 1470, to: 1990, lit: 1 }),
  J('horloger', 'artisan', 16000, ['Horloger', 'Horlogère'], { from: 1550, minS: 50 }),
  J('perruquier', 'artisan', 14000, ['Perruquier', 'Perruquière'], { from: 1650, to: 1810 }),
  J('canut', 'artisan', 11000, ['Canut (tisseur de soie)', 'Canuse (tisseuse de soie)'], { from: 1780, to: 1900, age: 12 }),
  J('ebeniste', 'artisan', 20000, ['Ébéniste', 'Ébéniste'], { from: 1650 }),
  J('modiste', 'artisan', 12000, ['Chapelier', 'Modiste'], { from: 1750, to: 1970 }),
  J('tatoueur', 'artisan', 28000, ['Tatoueur', 'Tatoueuse'], { from: 1980, age: 18 }),
  J('reparobot', 'artisan', 38000, ['Réparateur de robots', 'Réparatrice de robots'], { from: 2035, deg: 2 }),
  /* Commerce */
  J('marchand_ant', 'commerce', 20000, L([['Marchand de vin', 'Marchande de vin'], 1], [['Négociant en amphores', 'Négociante en amphores'], 2.5]), { from: -600, to: 475 }),
  J('colporteur', 'commerce', 7000, ['Colporteur', 'Colporteuse'], { from: 476, to: 1930, age: 12 }),
  J('drapier', 'commerce', 22000, L([['Commis drapier', 'Commise drapière'], .6], [['Marchand drapier', 'Marchande drapière'], 1], [['Riche négociant', 'Riche négociante'], 3]), { from: 1000, to: 1850 }),
  J('epicier', 'commerce', 18000, ['Épicier', 'Épicière'], { from: 1700, to: 2000 }),
  J('caisse', 'commerce', 19500, ['Caissier', 'Caissière'], { from: 1958, to: 2045 }),
  J('vendeur', 'commerce', 19000, L([['Vendeur', 'Vendeuse'], 1], ['Chef de rayon', 1.4], [['Responsable de magasin', 'Responsable de magasin'], 1.8]), { from: 1852 }),
  J('commercial', 'commerce', 33000, L([['Représentant de commerce', 'Représentante de commerce'], 1], ['Responsable des ventes', 1.5], [['Directeur commercial', 'Directrice commerciale'], 2.4]), { from: 1900, deg: 2 }),
  J('immo', 'commerce', 36000, ['Agent immobilier', 'Agente immobilière'], { from: 1950, deg: 2 }),
  /* Restauration */
  J('aubergiste', 'resto', 12000, ['Aubergiste', 'Aubergiste'], { from: -500, to: 1900 }),
  J('boulanger', 'resto', 13000, L([['Mitron', 'Mitronne'], .7], [['Boulanger', 'Boulangère'], 1], [['Maître boulanger', 'Maîtresse boulangère'], 1.5]), { from: -200, to: 1959, age: 12 }),
  J('boucher', 'resto', 13000, ['Boucher', 'Bouchère'], { from: -500, to: 1959, age: 12 }),
  J('cuisinier_old', 'resto', 10000, L([['Marmiton', 'Marmitonne'], .6], [['Cuisinier', 'Cuisinière'], 1], [['Chef de bouche', 'Cheffe de bouche'], 2.5]), { from: 1300, to: 1959, age: 12 }),
  J('garcon_cafe', 'resto', 10000, ['Garçon de café', 'Serveuse de café'], { from: 1700, to: 1959 }),
  J('boulanger_mod', 'resto', 21000, ['Boulanger', 'Boulangère'], { from: 1960 }),
  J('fastfood', 'resto', 17500, L([['Équipier fast-food', 'Équipière fast-food'], 1], [['Formateur', 'Formatrice'], 1.12], [['Manager de restaurant', 'Manageuse de restaurant'], 1.45], [['Directeur de restaurant', 'Directrice de restaurant'], 2.3]), { from: 1979 }),
  J('serveur', 'resto', 18500, L([['Serveur', 'Serveuse'], 1], ['Chef de rang', 1.2], [['Maître d\'hôtel', 'Maîtresse d\'hôtel'], 1.55]), { from: 1960 }),
  J('cuisine', 'resto', 19000, L(['Commis de cuisine', 1], [['Cuisinier', 'Cuisinière'], 1.2], ['Chef de partie', 1.45], ['Chef étoilé', 3.5]), { from: 1960 }),
  /* Service et domesticité */
  J('domestique', 'service', 6000, L([['Valet', 'Servante'], 1], [['Valet de chambre', 'Femme de chambre'], 1.3], [['Majordome', 'Gouvernante'], 2.2]), { from: -500, to: 1960, age: 12 }),
  J('nourrice', 'service', 7000, 'Nourrice', { from: -500, to: 1940, sex: 'F', age: 18 }),
  J('lavandiere', 'service', 6000, ['Lavandier', 'Lavandière'], { from: 476, to: 1950, age: 12 }),
  J('masseur_th', 'service', 7000, ['Masseur aux thermes', 'Masseuse aux thermes'], { from: -52, to: 475 }),
  J('bonne', 'service', 7000, ['Domestique', 'Bonne à tout faire'], { from: 1800, to: 1960, age: 13 }),
  J('menage', 'service', 19000, ['Agent d\'entretien', 'Agente d\'entretien'], { from: 1960 }),
  J('aidedom', 'service', 18000, ['Aide à domicile', 'Aide à domicile'], { from: 1980 }),
  J('barbier', 'service', 12000, ['Barbier', 'Barbière'], { from: -300, to: 1900 }),
  J('coiffeur', 'service', 19000, ['Coiffeur', 'Coiffeuse'], { from: 1900 }),
  /* Transport et mer */
  J('matelot', 'transport', 9000, L([['Mousse', 'Mousse'], .5], ['Matelot', 1], [['Maître d\'équipage', 'Maîtresse d\'équipage'], 1.6], [['Capitaine au long cours', 'Capitaine au long cours'], 3]), { from: -600, age: 12, sex: 'M', sexTo: 1960 }),
  J('cocher', 'transport', 9000, ['Cocher', 'Cochère'], { from: 1600, to: 1920, sex: 'M', sexTo: 1900 }),
  J('porteur_eau', 'transport', 5500, ['Porteur d\'eau', 'Porteuse d\'eau'], { from: 1300, to: 1880, age: 12 }),
  J('cheminot', 'transport', 18000, L([['Poseur de rails', 'Poseuse de rails'], .8], ['Cheminot', 1], [['Mécanicien de locomotive', 'Mécanicienne de locomotive'], 1.4], ['Chef de gare', 1.8]), { from: 1840, sex: 'M', sexTo: 1945 }),
  J('taxi', 'transport', 19000, ['Chauffeur de taxi', 'Chauffeuse de taxi'], { from: 1905, age: 21 }),
  J('poinconneur', 'transport', 15000, ['Poinçonneur du métro', 'Poinçonneuse du métro'], { from: 1900, to: 1973 }),
  J('routier', 'transport', 28000, ['Chauffeur routier', 'Chauffeuse routière'], { from: 1930, to: 2050, age: 21 }),
  J('livreur', 'transport', 14000, ['Livreur à vélo', 'Livreuse à vélo'], { from: 2014, to: 2045 }),
  J('vtc', 'transport', 24000, 'Chauffeur VTC', { from: 2011, to: 2045, age: 21 }),
  J('pilote', 'transport', 95000, L([['Copilote', 'Copilote'], 1], ['Commandant de bord', 1.6]), { from: 1920, age: 22, deg: 3, minS: 70, sex: 'M', sexTo: 1972 }),
  J('drone', 'transport', 34000, ['Télépilote de drones', 'Télépilote de drones'], { from: 2035 }),
  J('lune', 'transport', 120000, ['Pilote de navette lunaire', 'Pilote de navette lunaire'], { from: 2065, deg: 3, minS: 75, minH: 75 }),
  /* Usines et mines */
  J('mineur', 'industrie', 13000, L([['Galibot', 'Trieuse de charbon'], .6], [['Mineur de fond', 'Trieuse de charbon'], 1], [['Porion', 'Contremaîtresse'], 1.5]), { from: 1750, to: 2004, age: 12, minH: 40 }),
  J('ouvrier_tex', 'industrie', 11000, L([['Ouvrier filateur', 'Ouvrière filatrice'], 1], [['Contremaître', 'Contremaîtresse'], 1.6]), { from: 1800, to: 1990, age: 8 }),
  J('ouvrier', 'industrie', 17000, L([['Ouvrier à la chaîne', 'Ouvrière à la chaîne'], 1], [['Ouvrier qualifié', 'Ouvrière qualifiée'], 1.25], [['Chef d\'équipe', 'Cheffe d\'équipe'], 1.5]), { from: 1913, age: 14 }),
  J('metallo', 'industrie', 19000, ['Métallo', 'Métallo'], { from: 1870, to: 2000, minH: 45, sex: 'M', sexTo: 1914 }),
  J('ingenieur', 'industrie', 45000, L([['Ingénieur', 'Ingénieure'], 1], ['Ingénieur en chef', 1.5], [['Directeur d\'usine', 'Directrice d\'usine'], 2.4]), { from: 1800, age: 22, deg: 3, minS: 60, sex: 'M', sexTo: 1916 }),
  /* Bâtiment */
  J('macon', 'btp', 12000, L([['Maçon', 'Maçonne'], 1], ['Chef de chantier', 1.5]), { from: -3000, to: 1959, minH: 50 }),
  J('macon_mod', 'btp', 24000, L([['Maçon', 'Maçonne'], 1], ['Chef de chantier', 1.5]), { from: 1960, minH: 50 }),
  J('couvreur', 'btp', 14000, ['Couvreur', 'Couvreuse'], { from: 1000 }),
  J('ramoneur', 'btp', 3000, ['Petit ramoneur savoyard', 'Petite ramoneuse'], { from: 1600, to: 1880, age: 7 }),
  J('plombier', 'btp', 31000, ['Plombier', 'Plombière'], { from: 1880, deg: 2 }),
  J('elec', 'btp', 30000, ['Électricien', 'Électricienne'], { from: 1900, deg: 2 }),
  J('jardin', 'btp', 20000, ['Jardinier', 'Jardinière'], { from: 1600 }),
  J('archi', 'btp', 48000, ['Architecte', 'Architecte'], { from: -200, age: 24, deg: 4, lit: 1 }),
  /* Santé */
  J('sagefemme', 'sante', 9000, 'Sage-femme', { from: -500, age: 20, sex: 'F', sexTo: 1981 }),
  J('barbier_chir', 'sante', 15000, ['Barbier-chirurgien', 'Barbière-chirurgienne'], { from: 1200, to: 1790, sex: 'M', sexTo: 1790 }),
  J('apothicaire', 'sante', 18000, ['Apothicaire', 'Apothicaire'], { from: 1250, to: 1803, lit: 1 }),
  J('medecin_old', 'sante', 30000, ['Médecin', 'Médecin'], { from: -500, to: 1799, age: 24, lit: 1, wealth: 1, sex: 'M' }),
  J('infirmier', 'sante', 24000, L([['Infirmier', 'Infirmière'], 1], [['Cadre de santé', 'Cadre de santé'], 1.4]), { from: 1900, age: 20, deg: 2 }),
  J('aidesoin', 'sante', 22000, ['Aide-soignant', 'Aide-soignante'], { from: 1950, age: 18, deg: 1 }),
  J('pharma', 'sante', 55000, ['Pharmacien', 'Pharmacienne'], { from: 1803, age: 24, deg: 4, minS: 60 }),
  J('kine', 'sante', 40000, ['Kiné', 'Kiné'], { from: 1946, age: 22, deg: 4 }),
  J('veto', 'sante', 50000, ['Vétérinaire', 'Vétérinaire'], { from: 1762, age: 24, deg: 4, minS: 65 }),
  J('medecin', 'sante', 85000, 'Médecin généraliste', { from: 1800, age: 27, spec: 'medecine', sex: 'M', sexTo: 1874 }),
  J('dentiste', 'sante', 95000, 'Dentiste', { from: 1892, age: 27, spec: 'medecine' }),
  J('chir', 'sante', 165000, L([['Chirurgien', 'Chirurgienne'], 1], [['Chef de service', 'Cheffe de service'], 1.4]), { from: 1800, age: 28, spec: 'medecine', minS: 75, sex: 'M', sexTo: 1874 }),
  /* Église, école et savoir */
  J('druide', 'savoir', 15000, ['Druide', 'Druidesse'], { from: -800, to: -52, age: 20, minS: 60 }),
  J('pretre_ant', 'savoir', 14000, ['Haruspice', 'Vestale'], { from: -52, to: 391, age: 16 }),
  J('cure', 'savoir', 9000, L([['Vicaire', 'Novice'], 1], [['Curé', 'Religieuse'], 1.3], [['Évêque', 'Mère supérieure'], 4]), { from: 476, age: 16 }),
  J('moine', 'savoir', 5000, L([['Moine copiste', 'Moniale copiste'], 1], [['Abbé', 'Abbesse'], 5]), { from: 500, to: 1790, lit: 1 }),
  J('scribe', 'savoir', 14000, ['Scribe', 'Scribe'], { from: -52, to: 1500, lit: 1 }),
  J('maitre_ecole', 'savoir', 7000, ['Maître d\'école', 'Maîtresse d\'école'], { from: 1500, to: 1832, lit: 1, age: 18 }),
  J('precepteur', 'savoir', 15000, ['Précepteur', 'Gouvernante'], { from: 1500, to: 1914, lit: 1, age: 18 }),
  J('instit_old', 'savoir', 14000, ['Instituteur', 'Institutrice'], { from: 1833, to: 1989, age: 18, deg: 1 }),
  J('instit', 'savoir', 28000, 'Professeur des écoles', { from: 1990, age: 22, deg: 4, clean: true }),
  J('prof', 'savoir', 30000, L(['Professeur de collège', 1], [['Professeur agrégé', 'Professeure agrégée'], 1.3], [['Proviseur', 'Proviseure'], 1.7]), { from: 1880, age: 22, deg: 3, clean: true }),
  J('savant', 'savoir', 40000, L([['Chercheur', 'Chercheuse'], 1], [['Directeur de recherche', 'Directrice de recherche'], 1.6], [['Prix Nobel en puissance', 'Prix Nobel en puissance'], 2.5]), { from: 1660, age: 24, deg: 4, minS: 75 }),
  J('ethiqueia', 'savoir', 65000, ['Éthicien de l\'IA', 'Éthicienne de l\'IA'], { from: 2035, age: 24, deg: 4 }),
  /* Droit, politique et administration */
  J('notaire', 'droit', 55000, ['Notaire', 'Notaire'], { from: 1200, age: 25, deg: 4, lit: 1, clean: true, sex: 'M', sexTo: 1948 }),
  J('avocat_old', 'droit', 40000, ['Avocat au Parlement', 'Avocate'], { from: 1300, to: 1790, age: 22, lit: 1, wealth: 1, sex: 'M' }),
  J('avocat', 'droit', 58000, L([['Avocat collaborateur', 'Avocate collaboratrice'], .8], [['Avocat', 'Avocate'], 1], [['Associé du cabinet', 'Associée du cabinet'], 2.6]), { from: 1791, age: 23, deg: 4, minS: 65, clean: true, sex: 'M', sexTo: 1899 }),
  J('corsaire', 'transport', 16000, L([['Corsaire', 'Corsaire'], 1], [['Capitaine corsaire', 'Capitaine corsaire'], 2.5]), { from: 1500, to: 1830, secret: true }),
  J('espion_cyber', 'securite', 60000, ['Agent des services secrets', 'Agente des services secrets'], { from: 1985, secret: true }),
  J('magistrat', 'droit', 55000, ['Magistrat', 'Magistrate'], { from: 1791, age: 25, deg: 4, minS: 70, clean: true, sex: 'M', sexTo: 1945 }),
  J('bailli', 'droit', 45000, ['Bailli', 'Baillive'], { from: 1190, to: 1789, age: 25, lit: 1, wealth: 2, sex: 'M' }),
  J('decurion', 'droit', 90000, L(['Décurion', 1], ['Sénateur romain', 3]), { from: -52, to: 475, age: 25, wealth: 3, lit: 1, sex: 'M' }),
  J('courtisan', 'droit', 80000, L([['Courtisan', 'Dame de compagnie'], 1], [['Favori du roi', 'Favorite du roi'], 4]), { from: 1500, to: 1789, age: 18, wealth: 3 }),
  J('fermier_gen', 'finance', 300000, 'Fermier général', { from: 1681, to: 1790, age: 30, wealth: 3, lit: 1, sex: 'M' }),
  J('fonctionnaire', 'droit', 16000, L([['Commis aux écritures', 'Commise aux écritures'], 1], [['Chef de bureau', 'Cheffe de bureau'], 1.7]), { from: 1800, to: 1959, deg: 1, lit: 1 }),
  J('admin', 'droit', 23000, ['Agent administratif', 'Agente administrative'], { from: 1960, age: 18, deg: 2, clean: true }),
  J('facteur', 'droit', 16000, ['Facteur', 'Factrice'], { from: 1830, to: 2040, age: 18 }),
  J('depute', 'droit', 80000, L([['Député', 'Députée'], 1], [['Ministre', 'Ministre'], 1.8]), { from: 1848, age: 25, deg: 2, clean: true, sex: 'M', sexTo: 1944 }),
  /* Finance et affaires */
  J('changeur', 'finance', 30000, L([['Changeur', 'Changeuse'], 1], [['Banquier lombard', 'Banquière'], 2.5]), { from: 1200, to: 1799, lit: 1 }),
  J('banque', 'finance', 32000, L([['Employé de banque', 'Employée de banque'], .8], [['Conseiller bancaire', 'Conseillère bancaire'], 1], [['Directeur d\'agence', 'Directrice d\'agence'], 1.8]), { from: 1850, age: 21, deg: 2, clean: true }),
  J('banquier', 'finance', 150000, L([['Banquier', 'Banquière'], 1], [['Régent de la Banque de France', 'Régente de la Banque de France'], 3]), { from: 1800, age: 25, wealth: 2, lit: 1, sex: 'M', sexTo: 1965 }),
  J('industriel', 'finance', 250000, ['Industriel', 'Industrielle'], { from: 1820, to: 1975, age: 25, wealth: 3 }),
  J('compta', 'finance', 34000, L(['Comptable', 1], [['Expert-comptable', 'Experte-comptable'], 1.8]), { from: 1900, age: 21, deg: 3 }),
  J('consult', 'finance', 60000, L([['Consultant junior', 'Consultante junior'], .8], [['Consultant', 'Consultante'], 1], ['Manager', 1.6], [['Associé', 'Associée'], 3]), { from: 1960, age: 22, spec: 'commerce' }),
  J('trader', 'finance', 95000, L(['Trader', 1], ['Trader senior', 2], [['Gérant de fonds', 'Gérante de fonds'], 4]), { from: 1980, age: 22, spec: 'commerce', minS: 60 }),
  /* Tech */
  J('telephoniste', 'tech', 14000, ['Standardiste', 'Demoiselle du téléphone'], { from: 1890, to: 1985 }),
  J('dactylo', 'tech', 15000, ['Dactylographe', 'Dactylo'], { from: 1890, to: 1995, deg: 1 }),
  J('dev', 'tech', 46000, L([['Développeur junior', 'Développeuse junior'], .8], [['Développeur', 'Développeuse'], 1], [['Développeur senior', 'Développeuse senior'], 1.35], ['Lead dev', 1.7], ['CTO', 2.8]), { from: 1970, age: 20, deg: 3, minS: 55 }),
  J('data', 'tech', 52000, 'Data scientist', { from: 2012, age: 22, deg: 4, minS: 65 }),
  J('ux', 'tech', 42000, ['Designer UX', 'Designeuse UX'], { from: 2005, age: 21, deg: 3 }),
  J('pentest', 'tech', 55000, ['Hacker éthique', 'Hackeuse éthique'], { from: 2005, age: 21, deg: 3, minS: 70, clean: true }),
  J('dresseuria', 'tech', 70000, ['Dresseur d\'IA', 'Dresseuse d\'IA'], { from: 2030, age: 20, deg: 3, minS: 60 }),
  /* Armée et sécurité */
  J('legion', 'securite', 12000, L(['Légionnaire', 1], ['Centurion', 3], ['Préfet de camp', 6]), { from: -52, to: 475, age: 17, minH: 55, sex: 'M' }),
  J('guerrier', 'securite', 7000, L(['Guerrier', 1], ['Chef de guerre', 3]), { from: -3000, to: -52, age: 15, minH: 55, sex: 'M' }),
  J('chevalier', 'securite', 40000, L(['Écuyer', .5], ['Chevalier', 1], ['Seigneur banneret', 2.5]), { from: 1000, to: 1550, age: 14, wealth: 2, minH: 55, sex: 'M' }),
  J('sergent_armes', 'securite', 8000, L(['Homme d\'armes', 1], ['Arbalétrier', 1.3], ['Capitaine', 3]), { from: 900, to: 1600, age: 16, minH: 50, sex: 'M' }),
  J('mousquetaire', 'securite', 20000, L(['Cadet aux gardes', .6], ['Mousquetaire du roi', 1], ['Capitaine-lieutenant des mousquetaires', 3]), { from: 1622, to: 1776, age: 17, wealth: 1, minH: 55, sex: 'M' }),
  J('soldat_roi', 'securite', 5000, L(['Soldat du roi', 1], ['Sergent', 1.6], ['Officier', 4]), { from: 1600, to: 1871, age: 16, minH: 45, sex: 'M' }),
  J('guet', 'securite', 8000, ['Archer du guet', 'Archère du guet'], { from: 1254, to: 1790, age: 18, sex: 'M' }),
  J('bourreau', 'securite', 25000, ['Bourreau', 'Bourrelle'], { from: 1200, to: 1981, age: 20, minH: 50, sex: 'M' }),
  J('gendarme', 'securite', 17000, L(['Gendarme', 1], [['Brigadier', 'Brigadière'], 1.3], ['Capitaine de gendarmerie', 2]), { from: 1791, age: 21, clean: true, minH: 50, sex: 'M', sexTo: 1982 }),
  J('police', 'securite', 28000, L(['Gardien de la paix', 1], [['Brigadier', 'Brigadière'], 1.2], ['Lieutenant de police', 1.5], [['Commissaire', 'Commissaire'], 2.2]), { from: 1829, age: 18, deg: 1, clean: true, minH: 50, sex: 'M', sexTo: 1971 }),
  J('pompier', 'securite', 27000, L(['Sapeur-pompier', 1], [['Sergent', 'Sergente'], 1.25], [['Capitaine', 'Capitaine'], 1.7]), { from: 1811, age: 18, clean: true, minH: 60, sex: 'M', sexTo: 1976 }),
  J('armee', 'securite', 24000, L([['Soldat', 'Soldate'], 1], ['Caporal', 1.1], [['Sergent', 'Sergente'], 1.3], ['Lieutenant', 1.7], ['Colonel', 2.7]), { from: 1872, age: 17, clean: true, minH: 55, sex: 'M', sexTo: 1972 }),
  J('vigile', 'securite', 21500, ['Agent de sécurité', 'Agente de sécurité'], { from: 1960, age: 18 }),
  /* Arts et spectacle */
  J('barde', 'crea', 6000, ['Barde', 'Barde'], { from: -800, to: -52, age: 14 }),
  J('troubadour', 'crea', 7000, L([['Jongleur', 'Jongleuse'], 1], [['Troubadour', 'Trobairitz'], 2]), { from: 1100, to: 1400, age: 14 }),
  J('comedien', 'crea', 9000, L([['Comédien ambulant', 'Comédienne ambulante'], 1], [['Sociétaire de la Comédie-Française', 'Sociétaire de la Comédie-Française'], 4]), { from: 1550, to: 1959, age: 15 }),
  J('peintre', 'crea', 8000, L([['Peintre maudit', 'Peintre maudite'], 1], [['Peintre en vogue', 'Peintre en vogue'], 8]), { from: 1450, age: 16 }),
  J('musicien', 'crea', 9000, L([['Musicien des rues', 'Musicienne des rues'], 1], [['Musicien de cour', 'Musicienne de cour'], 3]), { from: 1300, to: 1914 }),
  J('cabaret', 'crea', 12000, ['Chansonnier de cabaret', 'Danseuse de french cancan'], { from: 1880, to: 1960, age: 16 }),
  J('photo', 'crea', 22000, ['Photographe', 'Photographe'], { from: 1850 }),
  J('journa', 'crea', 30000, ['Journaliste', 'Journaliste'], { from: 1830, age: 21, deg: 2, lit: 1 }),
  J('acteur', 'crea', 25000, L([['Figurant', 'Figurante'], .5], [['Acteur de série', 'Actrice de série'], 1.6], [['Star de cinéma', 'Star de cinéma'], 9]), { from: 1910, minL: 55 }),
  J('mannequin', 'crea', 42000, 'Mannequin', { from: 1950, minL: 85 }),
  J('dj', 'crea', 22000, 'DJ', { from: 1980, age: 18 }),
  J('influ', 'crea', 20000, ['Influenceur', 'Influenceuse'], { from: 2010, minL: 70 }),
  J('streamer', 'crea', 15000, ['Streamer', 'Streameuse'], { from: 2012 }),
  /* Petits métiers de rue */
  J('chiffonnier', 'rue', 5500, ['Chiffonnier', 'Chiffonnière'], { from: 1700, to: 1946, age: 10 }),
  J('allumeur', 'rue', 9000, ['Allumeur de réverbères', 'Allumeuse de réverbères'], { from: 1830, to: 1930 }),
  J('crieur', 'rue', 4000, ['Crieur de journaux', 'Crieuse de journaux'], { from: 1830, to: 1960, age: 10 }),
  J('marchand4s', 'rue', 7000, ['Marchand des quatre-saisons', 'Marchande des quatre-saisons'], { from: 1700, to: 1970, age: 12 }),
  J('cireur', 'rue', 4500, ['Cireur de chaussures', 'Cireuse de chaussures'], { from: 1800, to: 1960, age: 10 }),
  J('montreur', 'rue', 6000, ['Montreur d\'ours', 'Montreuse d\'ours'], { from: 1200, to: 1914 }),
  J('clown', 'rue', 16000, 'Clown d\'anniversaire', { from: 1960 }),
  /* Insolite */
  J('goutteur', 'divers', 15000, ['Goûteur du roi', 'Goûteuse de la reine'], { from: 1300, to: 1789, wealth: 1 }),
  J('fossoyeur', 'divers', 9000, ['Fossoyeur', 'Fossoyeuse'], { from: 476, to: 1959 }),
  J('croque', 'divers', 26000, 'Croque-mort', { from: 1960, age: 18 }),
  J('astro', 'divers', 120000, ['Astronaute', 'Astronaute'], { from: 1980, age: 27, deg: 4, minS: 85, minH: 80, clean: true }),
  J('psyrobot', 'divers', 45000, ['Psy pour robots', 'Psy pour robots'], { from: 2045, age: 22, deg: 4 }),
  J('guide_lune', 'divers', 60000, ['Guide touristique lunaire', 'Guide touristique lunaire'], { from: 2060, minH: 60 })
];
const APPRENTI = ['forgeron', 'potier', 'tisserand', 'charpentier', 'menuisier', 'cordonnier', 'tailleur', 'tonnelier', 'pierre', 'imprimeur', 'horloger', 'perruquier', 'canut', 'ebeniste', 'modiste', 'boulanger', 'boucher', 'cuisinier_old', 'macon', 'couvreur', 'barbier', 'matelot'];
const allJobs = () => JOBS;
const jobPool = () => JOBS.filter(j => avail(j) && !j.secret && (!j.where || j.where()));
const JOB_FAILS = {
  clan: ['Le chef de chasse t\'a regardé·e de haut en bas et a grogné. C\'est non.', 'Les anciens trouvent que tu as encore des bras de bébé.', 'On t\'a confié le feu. Il s\'est éteint. On te l\'a repris.'],
  old: ['Le maître artisan t\'a regardé·e de haut en bas et a craché par terre.', 'Il a pris le fils de son cousin. Ici, tout se fait par la famille.', 'On t\'a dit de revenir quand tu aurais de vraies mains.', 'Le contremaître t\'a trouvé·e « trop maigre pour la besogne ».'],
  mid: ['Refusé·e. Le patron a lu ta lettre en mangeant un sandwich, puis l\'a froissée.', 'Pas retenu·e. Tu t\'es présenté·e avec une tache de vin sur la chemise.', 'Ils ont pris le neveu du chef du personnel. Classique.'],
  mod: ['Refusé·e. Le recruteur a regardé ton CV et a soupiré.', 'Pas retenu·e. Tu as dit « mon plus gros défaut, c\'est que je suis trop parfait·e ».', 'Recalé·e. Tu es arrivé·e avec 40 minutes de retard et un kebab à la main.', 'Ils ont choisi le neveu du patron. Classique.', 'Refusé·e. Ils ont trouvé ton compte TikTok.']
};
const JOB_WINS = {
  clan: ['Le clan t\'accueille dans le groupe. On t\'a donné un panier et des conseils contradictoires.', 'Les anciens hochent la tête. Tu as ta place autour du feu.'],
  old: ['Le maître t\'a tapé dans le dos si fort que tu as toussé une heure.', 'On t\'a donné un tablier, une paillasse et du pain sec. Bienvenue.', 'Ton premier jour, on t\'a fait porter des sacs jusqu\'à la nuit.'],
  mid: ['Premier jour : on t\'a montré la pointeuse et le chef de service.', 'Le patron t\'a trouvé·e « sérieux·se et bien coiffé·e ».', 'On t\'a donné une blouse grise trop grande.'],
  mod: ['Ton premier jour : on t\'a montré la machine à café et c\'est tout.', 'Le recruteur t\'a trouvé·e « atypique ».', 'Ils étaient désespérés, mais bon.']
};
const jobEraKey = (y = yearNow()) => y < -3000 ? 'clan' : y < 1880 ? 'old' : y < 1990 ? 'mid' : 'mod';
const jobFails = () => JOB_FAILS[jobEraKey()];
const jobWins = () => JOB_WINS[jobEraKey()];

/* ---------- Études supérieures ---------- */
const SUP = {
  fac: { name: 'la fac', yrs: 3, deg: 'licence', cost: 300, line: 'Amphis bondés, cafés à 50 centimes et grèves surprises.' },
  master: { name: 'un master', yrs: 2, deg: 'master', cost: 300, line: 'Deux ans de plus à repousser la vie active.' },
  commerce: { name: 'une école de commerce', yrs: 5, deg: 'commerce', cost: 12000, line: 'Tu dis « synergie » sans rire maintenant.' },
  medecine: { name: 'médecine', yrs: 9, deg: 'medecine', cost: 500, line: 'Neuf ans. Neuf. Ans.' },
  alternance: { name: 'une alternance', yrs: 2, deg: 'cap', cost: 0, line: 'Un pied à l\'école, un pied au taf, zéro pied au lit.' }
};

/* ---------- Jobs étudiants ---------- */
const STUDENT_JOBS = [
  { id: 'babysit', s: 3500, age: 14, t: 'Baby-sitting', from: 1950 },
  { id: 'flyers', s: 2500, age: 14, t: 'Distribution de prospectus', from: 1960 },
  { id: 'ffp', s: 8000, age: 16, t: ['Équipier fast-food à temps partiel', 'Équipière fast-food à temps partiel'], from: 1979 },
  { id: 'caisse_we', s: 7000, age: 16, t: ['Caissier le week-end', 'Caissière le week-end'], from: 1960, to: 2045 },
  { id: 'livr_soir', s: 6500, age: 16, t: ['Livreur en soirée', 'Livreuse en soirée'], from: 2014, to: 2045 },
  { id: 'extra', s: 7000, age: 16, t: ['Serveur en extra', 'Serveuse en extra'], from: 1950 },
  { id: 'meuble', s: 8000, age: 16, t: ['Vendeur dans un magasin de meubles en kit', 'Vendeuse dans un magasin de meubles en kit'], from: 1981 },
  { id: 'cours', s: 6000, age: 16, minS: 65, t: 'Cours particuliers', from: 1950 },
  { id: 'colo', s: 4000, age: 17, t: ['Moniteur de colo', 'Monitrice de colo'], from: 1950 },
  { id: 'vendanges', s: 3000, age: 16, t: 'Vendanges', from: 1950 },
  { id: 'pion', s: 9500, age: 18, deg: 2, t: ['Surveillant de lycée', 'Surveillante de lycée'], from: 1950 },
  { id: 'testia', s: 7000, age: 16, t: ['Testeur de chatbots', 'Testeuse de chatbots'], from: 2030 }
];
function studentJobsOpen() { const p = S.p; return p.prison === 0 && !p.mil && p.age >= 14 && (!!p.school || (p.age <= 25 && !p.job)); }
