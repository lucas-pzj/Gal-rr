/* ===== GALÈRE v5.80 — sports US : football américain (NFL), baseball (MLB), hockey sur glace (NHL), et le catch façon WWE.
   Vraies carrières : championnat français, Europe ou université, draft, ligue majeure, bague de champion, MVP. ===== */
const NFL_TEAMS = ['Kansas City Chiefs', 'Philadelphia Eagles', 'San Francisco 49ers', 'Dallas Cowboys', 'Green Bay Packers', 'New England Patriots', 'Pittsburgh Steelers', 'Buffalo Bills', 'Baltimore Ravens', 'Miami Dolphins', 'New York Giants', 'New York Jets', 'Chicago Bears', 'Detroit Lions', 'Las Vegas Raiders', 'Denver Broncos', 'Los Angeles Rams', 'Seattle Seahawks', 'Minnesota Vikings', 'Cincinnati Bengals', 'Cleveland Browns', 'Houston Texans', 'Indianapolis Colts', 'Jacksonville Jaguars', 'Tennessee Titans', 'Los Angeles Chargers', 'Atlanta Falcons', 'Carolina Panthers', 'New Orleans Saints', 'Tampa Bay Buccaneers', 'Arizona Cardinals', 'Washington Commanders'];
const MLB_TEAMS = ['New York Yankees', 'Boston Red Sox', 'Los Angeles Dodgers', 'Chicago Cubs', 'San Francisco Giants', 'St. Louis Cardinals', 'Atlanta Braves', 'Houston Astros', 'Philadelphia Phillies', 'New York Mets', 'Texas Rangers', 'Seattle Mariners', 'Toronto Blue Jays', 'Detroit Tigers', 'Cleveland Guardians', 'Minnesota Twins', 'Chicago White Sox', 'Baltimore Orioles', 'Tampa Bay Rays', 'Kansas City Royals', 'Milwaukee Brewers', 'Cincinnati Reds', 'Pittsburgh Pirates', 'San Diego Padres', 'Arizona Diamondbacks', 'Colorado Rockies', 'Miami Marlins', 'Washington Nationals', 'Los Angeles Angels', 'Oakland Athletics'];
const NHL_TEAMS = ['Canadiens de Montréal', 'Maple Leafs de Toronto', 'Bruins de Boston', 'Rangers de New York', 'Red Wings de Detroit', 'Blackhawks de Chicago', 'Oilers d\'Edmonton', 'Penguins de Pittsburgh', 'Lightning de Tampa Bay', 'Avalanche du Colorado', 'Golden Knights de Vegas', 'Panthers de la Floride', 'Capitals de Washington', 'Flyers de Philadelphie', 'Stars de Dallas', 'Kings de Los Angeles', 'Canucks de Vancouver', 'Flames de Calgary', 'Sénateurs d\'Ottawa', 'Jets de Winnipeg', 'Devils du New Jersey', 'Islanders de New York', 'Sabres de Buffalo', 'Hurricanes de la Caroline', 'Blues de Saint-Louis', 'Wild du Minnesota', 'Predators de Nashville', 'Kraken de Seattle', 'Sharks de San José', 'Ducks d\'Anaheim', 'Blue Jackets de Columbus', 'Utah Hockey Club'];
const US_NCAA = ['Alabama Crimson Tide', 'Ohio State Buckeyes', 'Texas Longhorns', 'Michigan Wolverines', 'Georgia Bulldogs', 'USC Trojans', 'LSU Tigers', 'Notre Dame Fighting Irish', 'Florida Gators', 'Oregon Ducks'];

SP.nfl = { n: 'Football américain', kind: 'team', cat: 'equipe', blurb: 'Casques, épaulières et commotions, jusqu\'au Super Bowl', from: 1920, proFrom: 1920, sex: 'M', start: 12, peak: [25, 29], ret: 33, fee: .8, gear: 'ton casque',
  pos: ['Quarterback', 'Running back', 'Wide receiver', 'Tight end', 'Offensive lineman', 'Defensive lineman', 'Linebacker', 'Cornerback', 'Safety', 'Kicker'],
  academies: ['Pôle France de football américain', 'Académie des Argonautes d\'Aix'], acaFrom: 1990,
  clubs0: ['l\'équipe de flag de ta ville', 'les cadets du club de foot US du coin'],
  join: 'Tu enfiles ton premier casque. Il est trop grand, les épaulières aussi. Au premier plaquage, tu comprends pourquoi.',
  train: ['Séance de musculation à 6 heures. Le coach crie des numéros que tu ne comprends pas.', 'Tu apprends le playbook : 200 combinaisons, toutes avec des noms de fruits.', 'Sprints en côte avec un pneu de tracteur attaché à la taille.'],
  inj: [['commotion cérébrale', 1, 3], ['rupture des ligaments croisés', 7, 10], ['épaule luxée', 2, 4], ['entorse haute de la cheville', 1, 3], ['fracture de la clavicule', 2, 3]],
  tiers: { M: [
    T({ n: y => y >= 2014 ? 'Élite (Casque de diamant)' : 'Championnat de France', lvl: 0, need: 44, sal: [0, 2000, 8000], clubs: () => ['Argonautes d\'Aix-en-Provence', 'Flash de La Courneuve', 'Black Panthers de Thonon', 'Mousquetaires de Plessis-Robinson', 'Cougars de Saint-Ouen-l\'Aumône', 'Templiers d\'Élancourt', 'Spartiates d\'Amiens', 'Grizzlys de Mérignac'], from: 1982 }),
    T({ n: y => y >= 2021 ? 'European League of Football' : 'Ligue européenne', lvl: 1, need: 56, sal: [8000, 25000, 80000], clubs: y => y >= 2021 ? ['Paris Musketeers', 'Rhein Fire', 'Vienna Vikings', 'Stuttgart Surge', 'Hamburg Sea Devils', 'Frankfurt Galaxy', 'Barcelona Dragons', 'Berlin Thunder'] : ['Paris Musketeers', 'Frankfurt Galaxy', 'Hamburg Sea Devils', 'Rhein Fire', 'Barcelona Dragons', 'Amsterdam Admirals'], from: 1991 }),
    T({ n: 'Football universitaire (NCAA)', lvl: 2, need: 66, sal: [0, 30000, 900000], clubs: () => US_NCAA, from: 1920 }),
    T({ n: 'NFL', lvl: 3, need: 78, sal: [750000, 3000000, 55000000], clubs: () => NFL_TEAMS, from: 1920, draft: true })] },
  teamHook: (sp, t, perf) => r11Hook(sp, t, perf, 'nfl'),
  acts: [{ n: 'Passer le protocole commotion', d: 'Santé +, ta place en danger', ok: sp => sp.stage === 'pro', run: sp => { if (lim('protoc', 1)) return ['Déjà fait cette saison.', 'x']; fx({ health: 6 }); if (chance(.4)) { sp.form = clamp(sp.form - 8); return ['Le médecin t\'écarte deux semaines. Ton remplaçant joue bien. Trop bien.', 'n']; } return ['Feu vert du médecin. Ta tête va bien, pour l\'instant.', 'g']; } }] };

SP.baseball = { n: 'Baseball', kind: 'team', cat: 'equipe', blurb: 'Des chewing-gums, des statistiques et un home run de temps en temps', from: 1876, proFrom: 1876, sex: 'M', start: 7, peak: [27, 31], ret: 38, fee: .4, gear: 'ton gant',
  pos: ['Lanceur', 'Receveur', 'Première base', 'Deuxième base', 'Arrêt-court', 'Troisième base', 'Champ gauche', 'Champ centre', 'Champ droit'],
  academies: ['Pôle France de baseball (Toulouse)', 'Académie MLB Europe'], acaFrom: 1995,
  clubs0: ['l\'équipe de baseball du club de ta ville', 'une équipe de softball de quartier'],
  join: 'Tu attrapes ta première balle au gant. Elle fait mal, même avec le gant. Ton coach te dit que c\'est normal, que ça dure trente ans.',
  train: ['Deux cents lancers contre un filet. Ton épaule commence à parler.', 'Séance au marbre : tu frappes des balles lancées par une machine qui te déteste.', 'Le coach t\'explique la règle du champ intérieur. Personne ne la comprend, même pas lui.'],
  inj: [['opération Tommy John (coude)', 10, 14], ['tendinite de l\'épaule', 1, 3], ['entorse du poignet', 1, 2], ['claquage des ischios', 1, 2]],
  tiers: { M: [
    T({ n: 'Division Élite', lvl: 0, need: 42, sal: [0, 1500, 6000], clubs: () => ['Huskies de Rouen', 'Lions de Savigny-sur-Orge', 'Templiers de Sénart', 'Barracudas de Montpellier', 'Tigers de Toulouse', 'Cougars de Montigny', 'Black Panthers de Valenciennes'], from: 1924 }),
    T({ n: 'Ligues mineures (AA)', lvl: 1, need: 56, sal: [12000, 20000, 40000], clubs: () => ['Portland Sea Dogs', 'Trenton Thunder', 'Akron RubberDucks', 'Montgomery Biscuits', 'Hartford Yard Goats', 'Corpus Christi Hooks'], from: 1902 }),
    T({ n: 'Ligues mineures (AAA)', lvl: 2, need: 66, sal: [30000, 45000, 90000], clubs: () => ['Durham Bulls', 'Las Vegas Aviators', 'Toledo Mud Hens', 'Sacramento River Cats', 'Iowa Cubs', 'Buffalo Bisons'], from: 1946 }),
    T({ n: 'MLB', lvl: 3, need: 78, sal: [740000, 5000000, 43000000], clubs: () => MLB_TEAMS, from: 1876, draft: true })] },
  teamHook: (sp, t, perf) => r11Hook(sp, t, perf, 'baseball'),
  acts: [{ n: 'Signer des balles pour les fans', d: 'Notoriété +, argent +', ok: sp => sp.stage === 'pro', run: () => { if (lim('autog', 2)) return ['Ta main est en crampe.', 'x']; const g = Math.round(rnd(300, 2500) * sportPay()); fx({ money: g }); S.p.fame = clamp(S.p.fame + 2); return [`Séance de dédicaces dans un centre commercial. ${pick(['Un gamin t\'a demandé de signer son plâtre.', 'Un collectionneur revendra ta balle dix fois plus cher.'])} Cachet : ${fmt(g)}.`, 'g']; } }] };

SP.hockey = { n: 'Hockey sur glace', kind: 'team', cat: 'equipe', blurb: 'Des patins, une crosse, et des bagarres autorisées', from: 1875, proFrom: 1917, start: 5, peak: [25, 29], ret: 36, fee: .9, gear: 'tes patins', nat: 'Équipe de France', natFrom: 1920,
  pos: ['Gardien', 'Défenseur', 'Ailier', 'Centre', 'Bagarreur (enforcer)'],
  academies: ['Pôle France de hockey (Font-Romeu)', 'Centre de formation des Brûleurs de Loups', 'Centre de formation des Dragons de Rouen'], acaFrom: 1985,
  clubs0: ['les poussins de la patinoire municipale', 'le club de hockey de ta ville'],
  join: 'Première fois sur la glace avec une crosse. Tu tombes onze fois. À la douzième, tu marques contre ton camp. Le coach rigole : tu as du potentiel.',
  train: ['Entraînement à 6 heures du matin, la patinoire est réservée au patinage artistique l\'après-midi.', 'Tu travailles ton lancer frappé contre une planche. La planche a perdu.', 'Exercices de patinage arrière. Tu rentres dans le mur. Deux fois.'],
  inj: [['commotion après une mise en échec', 1, 3], ['palet dans les dents', 1, 1], ['coupure de lame de patin', 1, 2], ['fracture de la main après une bagarre', 1, 2], ['déchirure de l\'aine', 1, 3]],
  tiers: { M: [
    T({ n: 'Division 1', lvl: 0, need: 44, sal: [3000, 12000, 30000], clubs: () => ['Corsaires de Dunkerque', 'Ours de Villard-de-Lans', 'Albatros de Brest', 'Jets de Viry', 'Bisons de Neuilly-sur-Marne', 'Lions de Wasquehal'], from: 1931 }),
    T({ n: y => y >= 1985 ? 'Ligue Magnus' : 'Championnat de France', lvl: 1, need: 56, sal: [20000, 45000, 120000], clubs: () => ['Dragons de Rouen', 'Brûleurs de Loups de Grenoble', 'Gothiques d\'Amiens', 'Pionniers de Chamonix', 'Ducs d\'Angers', 'Rapaces de Gap', 'Diables Rouges de Briançon', 'Boxers de Bordeaux', 'Scorpions de Mulhouse', 'Jokers de Cergy'], from: 1907 }),
    T({ n: y => y >= 2008 ? 'KHL et ligue suédoise' : 'Grands championnats européens', lvl: 2, need: 68, sal: [120000, 400000, 2500000], clubs: y => y >= 2008 ? ['SKA Saint-Pétersbourg', 'CSKA Moscou', 'Frölunda HC', 'Färjestad BK', 'Skellefteå AIK', 'Djurgårdens IF', 'Jokerit Helsinki'] : ['Djurgårdens IF', 'Färjestad BK', 'Jokerit Helsinki', 'HC Davos', 'Eisbären Berlin'], from: 1920 }),
    T({ n: 'NHL', lvl: 3, need: 79, sal: [775000, 4000000, 16500000], clubs: () => NHL_TEAMS, from: 1917, draft: true })],
    F: [
    T({ n: 'Championnat de France féminin', lvl: 0, need: 42, sal: [0, 1000, 5000], clubs: () => ['Lyon', 'Cergy-Pontoise', 'Grenoble', 'Rouen', 'Neuilly-sur-Marne'], from: 1986 }),
    T({ n: 'Ligue suédoise féminine (SDHL)', lvl: 1, need: 58, sal: [6000, 15000, 40000], clubs: () => ['Luleå HF', 'Brynäs IF', 'Frölunda HC', 'MoDo Hockey', 'Djurgårdens IF'], from: 2007 }),
    T({ n: 'PWHL', lvl: 3, need: 76, sal: [35000, 55000, 120000], clubs: () => ['Toronto Sceptres', 'Montréal Victoire', 'Boston Fleet', 'Minnesota Frost', 'New York Sirens', 'Ottawa Charge'], from: 2024, draft: true })] },
  teamHook: (sp, t, perf) => r11Hook(sp, t, perf, 'hockey'),
  acts: [{ n: 'Jeter les gants', d: 'La bagarre : respect du vestiaire, santé −', ok: sp => sp.stage === 'pro', danger: 1, run: sp => { if (lim('fight', 2)) return ['L\'arbitre te surveille de près.', 'x']; if (chance(.55)) { sp.form = clamp(sp.form + 6); fx({ health: -4 }); S.p.fame = clamp(S.p.fame + 3); return ['Tu jettes les gants et tu gagnes la bagarre. Cinq minutes de pénalité, et tout le banc tape sur la bande pour toi.', 'g']; } fx({ health: -10 }); return ['Tu jettes les gants contre le mauvais gars. Tu te réveilles sur la glace, entouré des soigneurs.', 'b']; } }] };

Object.assign(TEAM_STATS, {
  nfl: { games: [10, 10, 12, 17], line: (sp, g, r) => { const ps = sp.pos; if (ps === 'Quarterback') return `${g} matchs, ${Math.max(0, Math.round(g * (14 + r / 2.5)))} yards à la passe par match en moyenne, ${Math.max(0, Math.round(g * (1.4 + r / 12)))} touchdowns`; if (ps === 'Kicker') return `${g} matchs, ${Math.max(55, Math.min(97, Math.round(82 + r / 1.5)))} % de field goals réussis`; if (/lineman|Linebacker|Cornerback|Safety/.test(ps)) return `${g} matchs, ${Math.max(0, Math.round(g * (3 + r / 6)))} plaquages`; return `${g} matchs, ${Math.max(0, Math.round(g * (45 + r * 1.5)))} yards, ${Math.max(0, Math.round(g * (.4 + r / 30)))} touchdowns`; } },
  baseball: { games: [30, 120, 140, 162], line: (sp, g, r) => sp.pos === 'Lanceur' ? `${g} matchs, une moyenne de points mérités de ${Math.max(1.6, Math.min(7.5, 4.2 - r / 8)).toFixed(2).replace('.', ',')}` : `${g} matchs, une moyenne au bâton de ,${Math.max(180, Math.min(345, Math.round(255 + r * 3)))}, ${Math.max(0, Math.round(g * (.1 + r / 200)))} home runs` },
  hockey: { games: [26, 44, 52, 82], line: (sp, g, r) => sp.pos === 'Gardien' ? `${g} matchs, ${Math.max(87, Math.min(93.5, 90.6 + r / 10)).toFixed(1).replace('.', ',')} % d'arrêts` : sp.pos === 'Bagarreur (enforcer)' ? `${g} matchs, ${Math.max(0, Math.round(g * .25))} bagarres, ${Math.max(0, Math.round(g * .05))} buts` : `${g} matchs, ${Math.max(0, Math.round(g * (.18 + r / 80)))} buts, ${Math.max(0, Math.round(g * (.3 + r / 60)))} passes décisives` }
});
Object.assign(AWARDS, {
  nfl: { n: 'MVP de la NFL', from: 1957, lvl: 3, need: 94 },
  baseball: { n: 'MVP de la MLB', from: 1931, lvl: 3, need: 94 },
  hockey: { n: 'Trophée Hart (MVP de la NHL)', from: 1924, lvl: 3, need: 94, nF: 'MVP de la PWHL', fromF: 2024, lvlF: 3 }
});
Object.entries({ nfl: .3, baseball: .25, hockey: .15 }).forEach(([id, v]) => { SP[id].spons = v; });
bigTournament = (orig => (id, y = yearNow()) => id === 'hockey' ? (olympicYear(y + 2) && y >= 1920 ? `les Jeux olympiques d'hiver` : y >= 1930 ? 'le Championnat du monde' : null) : orig(id, y))(bigTournament);

/* La finale de l'année et la draft */
const R11_FINAL = { nfl: { n: 'Super Bowl', from: 1967, pal: 'Super Bowl', ring: 'la bague du Super Bowl' }, baseball: { n: 'World Series', from: 1903, pal: 'World Series', ring: 'la bague des World Series' }, hockey: { n: 'Coupe Stanley', from: 1918, pal: 'Coupe Stanley', ring: 'la Coupe Stanley' } };
function r11Hook(sp, t, perf, id) {
  const p = S.p, y = yearNow(), F = R11_FINAL[id], top = tiersFor(id).find(x => x.draft);
  if (top && t.lvl < top.lvl && p.age >= 19 && p.age <= 23 && perf >= top.need - 6 && !sp.drafted && y >= (id === 'nfl' ? 1936 : id === 'baseball' ? 1965 : 1963) && chance(.5)) queue('r11_draft');
  if (t.lvl === 3 && F && y >= F.from && p.gender === 'M') {
    const li = sp.pal.indexOf(`${nm(t.n)} ${y}`); if (li >= 0) sp.pal.splice(li, 1);
    if ((sp.leagueFinish === 1 ? chance(.45) : sp.leagueFinish <= 4 ? chance(.12) : false) && chance(.6 + (perf - t.need) / 50)) { sp.pal.push(`${F.pal} ${y}`); p.fame = clamp(p.fame + 15); fx({ happy: 25 }); say(`VOUS GAGNEZ ${F.n.toUpperCase()} ! Tu reçois ${F.ring}. Défilé en bus dans la ville, confettis, et une visite à la Maison-Blanche.`, 'big', SP[id].n); }
    else if (sp.leagueFinish <= 6 && chance(.4)) say(`${F.n} : ${pick(['vous perdez en finale, sur la dernière action', 'éliminés en demi-finale de conférence', 'sortis dès le premier tour des play-offs'])}. Le vestiaire est silencieux.`, 'n', SP[id].n);
  }
  if (id === 'nfl' && t.lvl === 3 && chance(.12)) queue('r11_commotion');
}
ev({ id: 'r11_draft', title: 'La draft', keep: true, if: s => !!s.p.sport && R11_FINAL[s.p.sport.id] && s.p.sport.stage !== 'ret',
  init: s => { const sp = s.p.sport, top = tiersFor(sp.id).find(x => x.draft), pf = perfOf(sp), rd = Math.max(1, Math.min(7, Math.round(7 - (pf - top.need + 6) / 2.5 + rnd(-1, 1)))); return { rd, team: pick(top.clubs()), sal: Math.round((rd === 1 ? top.sal[1] * 2 : top.sal[0] * (1 + (7 - rd) * .1)) * sportPay() / 1000) * 1000 }; },
  t: (s, c) => { const id = s.p.sport.id, L = { nfl: 'NFL', baseball: 'MLB', hockey: s.p.gender === 'F' ? 'PWHL' : 'NHL' }[id]; return `Soirée de la draft ${L}. Ton téléphone sonne au ${c.rd}e tour : ce sont les ${c.team}. ${c.rd === 1 ? 'Premier tour : tu montes sur scène serrer la main du commissaire, en costume trop grand.' : 'Pas de scène pour toi, mais un contrat de rookie.'} Salaire : ${fmt(c.sal)} par an.`; },
  c: [['Signer et partir aux États-Unis', (s, c) => { const sp = s.p.sport, top = tiersFor(sp.id).find(x => x.draft); sp.drafted = 1; if (sp.id === 'baseball' && c.rd > 2) return signOffer({ club: pick(tiersFor('baseball').find(x => x.lvl === 1).clubs()), lvl: 1, comp: 'Ligues mineures (AA)', sal: Math.round(15000 * sportPay()), y: 3, fee: 0 }); return signOffer({ club: c.team, lvl: top.lvl, comp: nm(top.n), sal: c.sal, y: c.rd === 1 ? 4 : 2, fee: 0 }); }],
    ['Rester un an de plus', s => { s.p.sport.drafted = 1; return ['Tu restes. Tes droits appartiennent à la franchise, elle attendra.', 'n']; }]] });
ev({ id: 'r11_commotion', title: 'Encore une commotion', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'nfl' && s.p.sport.stage === 'pro',
  t: () => 'Gros choc casque contre casque. Tu te relèves, tu ne sais plus quel quart-temps on joue. Le médecin de l\'équipe te demande de compter jusqu\'à dix. Tu bloques à sept.',
  c: [['Sortir et passer le protocole', s => { s.p.sport.inj = Math.max(s.p.sport.inj, 1); fx({ health: 4 }); return ['Tu rates trois matchs. Ton cerveau te remercie, ton coach un peu moins.', 'n']; }],
    ['Mentir et retourner jouer', s => { const sp = s.p.sport; sp.cte = (sp.cte || 0) + 2; fx({ health: -10 }); if (chance(.5)) { sp.form = clamp(sp.form + 4); return ['Tu retournes sur le terrain et tu marques le touchdown de la victoire. Le soir, tu as oublié le nom de ton chien.', 'n']; } return ['Tu retournes jouer, tu prends un deuxième choc. Cette fois, on te sort sur une civière.', 'b']; }]] });

/* ---------- Le catch façon WWE : personnage, scénario, ceintures scénarisées ---------- */
const r11Wwe = s => spIs(s, 'catch') && s.p.sport.stage === 'pro' && yearNow() >= 1980;
const r11Fed = () => yearNow() >= 2002 ? 'la WWE' : 'la WWF';
ev({ id: 'r11_turn', title: 'Le scénariste a une idée', keep: true, if: r11Wwe,
  t: s => `Réunion avec les scénaristes de ${r11Fed()}. Ton personnage ${/heel/.test(s.p.sport.pos || '') ? 'de méchant' : 'de gentil'} commence à lasser le public. Ils proposent de tout changer.`,
  c: [['Changer de camp (turn)', s => { const sp = s.p.sport, h = /heel/.test(sp.pos || ''); sp.pos = h ? 'Gentil (face)' : 'Méchant (heel)'; s.p.fame = clamp(s.p.fame + 6); return [h ? 'Tu sauves ton ancien rival d\'une attaque en coulisses. La salle explose : tu es un gentil maintenant. Tu signes des autographes aux enfants qui te huaient le mois dernier.' : 'Tu frappes ton partenaire dans le dos avec une chaise. Le public hurle « traître ». Ta nouvelle musique d\'entrée est géniale.', 'g']; }],
    ['Garder ton personnage', s => { s.p.sport.form = clamp(s.p.sport.form - 3); return ['Tu restes comme tu es. Les scénaristes te mettent dans un combat d\'ouverture, entre deux pubs.', 'n']; }]] });
ev({ id: 'r11_ceinture', title: 'Le titre scénarisé', keep: true, if: s => r11Wwe(s) && (s.p.sport.rp || 0) >= 55,
  init: s => ({ k: s.p.sport.reigns && s.p.sport.reigns.wwe ? 'perdre' : 'gagner' }),
  t: (s, c) => c.k === 'gagner' ? `Les scénaristes ont décidé : tu vas gagner la ceinture de champion de ${r11Fed()} au prochain grand gala. Ils te donnent le scénario : trois chaises, un arbitre assommé, et un retournement à la dernière seconde.` : `Les scénaristes ont décidé : ton règne de champion s'arrête au prochain gala. Tu dois perdre, proprement, contre le nouveau chouchou du patron.`,
  c: [['Suivre le scénario', (s, c) => { const sp = s.p.sport; if (c.k === 'gagner') { rgStart(sp, 'wwe', G('Champion du monde de catch', 'Championne du monde de catch')); fx({ happy: 20, money: Math.round(rnd(50000, 250000) * sportPay()) }); s.p.fame = clamp(s.p.fame + 12); return ['Tu soulèves la ceinture sous la pyrotechnie. C\'était écrit, mais tu as quand même pleuré.', 'big']; } rgEnd(sp, 'wwe'); fx({ happy: -6 }); return ['Tu perds comme prévu, en vendant chaque coup. Dans les coulisses, le patron te serre la main : « Bon soldat. »', 'n']; }],
    ['Refuser le scénario', (s, c) => { const sp = s.p.sport; sp.rp = clamp((sp.rp || 0) - 10); if (c.k === 'perdre' && chance(.3)) { s.p.fame = clamp(s.p.fame + 5); return ['Tu refuses de perdre. Le patron cède : ton règne continue, mais tu viens de te faire un ennemi pour la vie.', 'n']; } if (c.k === 'perdre') rgEnd(sp, 'wwe'); return ['Le patron n\'aime pas qu\'on lui dise non. Tu te retrouves à combattre en ouverture, contre un catcheur déguisé en dinde.', 'b']; }]] });
ev({ id: 'r11_mania', title: 'Le plus grand gala de l\'année', keep: true, if: s => r11Wwe(s) && yearNow() >= 1985 && (s.p.sport.rp || 0) >= 45,
  t: () => `${yearNow() >= 1985 ? 'WrestleMania' : 'Le grand gala'} : 80 000 personnes dans un stade. Ton combat est le troisième de la soirée. Le scénario prévoit que tu sautes du haut d'une échelle de six mètres sur une table.`,
  c: [['Sauter de l\'échelle', s => { if (chance(.7)) { s.p.fame = clamp(s.p.fame + 10); fx({ happy: 12 }); spPal('Moment de WrestleMania'); return ['Tu sautes. La table explose. Le stade aussi. Ton saut sera dans les rétrospectives pendant vingt ans.', 'big']; } s.p.sport.inj = Math.max(s.p.sport.inj, 2); fx({ health: -18 }); return ['Tu sautes, tu rates la table. Six mois sans catcher, mais le clip fait cent millions de vues.', 'b']; }],
    ['Proposer un saut moins haut', s => { s.p.fame = clamp(s.p.fame + 2); return ['Tu sautes du deuxième barreau. Le public t\'applaudit poliment. Ta colonne vertébrale te remercie.', 'n']; }]] });
const r11Evs = [['r11_turn', .2], ['r11_ceinture', .22], ['r11_mania', .25]];
folkSeason = (orig => function (sp) { orig(sp); if (sp.id === 'catch' && S.p.sport === sp) for (const [id, pr] of r11Evs) { const E = EV[id]; if (chance(pr) && E.if(S)) queue(id); } })(folkSeason);
