/* ===== GALÈRE v5.52 — les religions : la foi du perso (selon le pays et l'époque), la pratique au quotidien,
   les carrières religieuses (jusqu'au pape) et l'Histoire (croisades, Inquisition, Réforme, guerres de Religion, 1905…).
   Ton respectueux : on rit des situations et des gens, jamais des croyances. ===== */

const REL = {
  catholique: { le: 'le catholicisme', n: 'Catholicisme', a: ['Catholique', 'Catholique'], lieu: 'l\'église', off: 'la messe', jeune: 'le Carême', fete: 'Noël', pray: 'Prier', ic: 'star', col: '#f6c343',
    pel: [['Rome', 1500, 400], ['Saint-Jacques-de-Compostelle', 900, 950], ['Lourdes', 600, 1860], ['Jérusalem', 2500, 50]] },
  protestant: { le: 'le protestantisme', n: 'Protestantisme', a: ['Protestant', 'Protestante'], lieu: 'le temple', off: 'le culte du dimanche', jeune: 'une journée de jeûne et de prière', fete: 'Pâques', pray: 'Prier', ic: 'book', col: '#8fb4ff', from: 1520,
    pel: [['Wittenberg, sur les pas de Luther', 900, 1600], ['Genève, la ville de Calvin', 700, 1560]] },
  orthodoxe: { le: 'l\'orthodoxie', n: 'Christianisme orthodoxe', a: ['Orthodoxe', 'Orthodoxe'], lieu: 'l\'église', off: 'la divine liturgie', jeune: 'le Grand Carême', fete: 'Pâques', pray: 'Prier devant les icônes', ic: 'star', col: '#ffb23e', from: 1054,
    pel: [['le mont Athos', 1200, 1054], ['Jérusalem', 2500, 1054]] },
  juif: { le: 'le judaïsme', n: 'Judaïsme', a: ['Juif', 'Juive'], lieu: 'la synagogue', off: 'l\'office du shabbat', jeune: 'Yom Kippour', fete: 'Pessa\'h', pray: 'Prier', ic: 'star', col: '#6ec6ff', from: -1000,
    pel: [['Jérusalem, au mur Occidental', 2000, -1000]] },
  musulman: { le: 'l\'islam', n: 'Islam', a: ['Musulman', 'Musulmane'], lieu: 'la mosquée', off: 'la prière du vendredi', jeune: 'le Ramadan', fete: 'l\'Aïd', pray: 'Faire la prière', ic: 'moon', col: '#4fd18b', from: 622,
    pel: [['La Mecque, pour le hajj', 4000, 632], ['Médine', 2500, 632]] },
  bouddhiste: { le: 'le bouddhisme', n: 'Bouddhisme', a: ['Bouddhiste', 'Bouddhiste'], lieu: 'le temple', off: 'la méditation au temple', jeune: 'une retraite de jeûne', fete: 'le Vesak', pray: 'Méditer', ic: 'lotus', col: '#ff9f43', from: -450,
    pel: [['Bodh-Gaya, sous l\'arbre de l\'Éveil', 2000, -250], ['Lumbini', 1800, -250]] },
  hindou: { le: 'l\'hindouisme', n: 'Hindouisme', a: ['Hindou', 'Hindoue'], lieu: 'le temple', off: 'la puja', jeune: 'le jeûne de Navratri', fete: 'Diwali', pray: 'Faire la puja', ic: 'lotus', col: '#ff7a59', from: -1500,
    pel: [['Varanasi, pour un bain dans le Gange', 1500, -800]] },
  romain: { le: 'le culte des dieux romains', n: 'Religion romaine', a: ['Fidèle des dieux romains', 'Fidèle des dieux romains'], lieu: 'le temple', off: 'un sacrifice aux dieux', jeune: null, fete: 'les Saturnales', pray: 'Prier les dieux du foyer', ic: 'sun', col: '#e0a96d', to: 450,
    pel: [['Delphes, pour consulter l\'oracle', 1200, -800]] },
  celte: { le: 'le culte des dieux celtes', n: 'Religion celtique', a: ['Fidèle des dieux celtes', 'Fidèle des dieux celtes'], lieu: 'le bois sacré', off: 'une cérémonie des druides', jeune: null, fete: 'Samain', pray: 'Prier les dieux', ic: 'leaf', col: '#7bc47f', to: 500,
    pel: [['Carnac, parmi les pierres levées', 300, -800]] },
  nordique: { le: 'le culte des dieux nordiques', n: 'Religion nordique', a: ['Fidèle des dieux nordiques', 'Fidèle des dieux nordiques'], lieu: 'le temple', off: 'un blót', jeune: null, fete: 'Jól', pray: 'Invoquer Odin et Thor', ic: 'fire', col: '#9ad0f5', to: 1150,
    pel: [['Uppsala, au grand temple', 600, 500]] },
  ancestral: { le: 'le culte des ancêtres', n: 'Croyances ancestrales', a: ['Fidèle des ancêtres', 'Fidèle des ancêtres'], lieu: 'l\'autel des ancêtres', off: 'des offrandes aux ancêtres', jeune: null, fete: 'la fête des moissons', pray: 'Parler aux ancêtres', ic: 'sun', col: '#d4a373',
    pel: [['la montagne sacrée', 200, -9999]] },
  sans: { n: 'Sans religion', a: ['Sans religion', 'Sans religion'], ic: 'book', col: '#9aa0a6' }
};
const relName = (r = faith().r) => r === 'catholique' && yearNow() < 1054 ? 'Christianisme' : REL[r].n;
const relAdj = (r = faith().r) => r === 'catholique' && yearNow() < 1054 ? G('Chrétien', 'Chrétienne') : G(REL[r].a[0], REL[r].a[1]);
const relOpen = (r, y = yearNow()) => (REL[r].from == null || y >= REL[r].from) && (REL[r].to == null || y <= REL[r].to);

/* ---------- La religion de naissance, selon le pays et l'époque ---------- */
const relSet = s => new Set(s.split(' '));
const R_ORTHO = relSet('GR RU UA RO BG RS ME MK BY MD GE AM CY'), R_MUSL = relSet('MA DZ TN EG LY SD MR ML NE TD SN GN GM SO DJ KM SA AE QA KW BH OM YE IQ IR SY JO PS TR AF PK BD ID MY BN MV KZ UZ TM KG TJ AZ AL XK');
const R_BUDD = relSet('TH JP MM LA KH LK MN BT VN TW SG'), R_PROT = relSet('GB US DE NL SE NO DK FI IS EE LV AU NZ ZA'), R_NORD = relSet('SE NO DK FI IS');
const R_ROMA = relSet('FR IT ES PT GR TR EG TN DZ MA LY SY LB IL JO PS BE CH AT HR SI RS BG RO MT CY AL MK ME BA GB LU');
const R_AFR = relSet('NG GH CI CM CD KE ET TZ ZW AO ZM MW MZ NA BW LS SZ MG RW BI UG CG CF GA GQ TG BJ BF SL LR GW CV ST SS ER');
const R_AMER = relSet('US CA MX AR CL CO PE VE CU UY DO JM EC BO PY GT HN SV NI CR PA BZ HT BS TT BB GY SR AG DM GD LC VC KN BR');
function secularShare(c, y) {
  if (y < 1789) return 0;
  if (c === 'CN' && y >= 1949 || c === 'KP' && y >= 1948) return .75;
  if (R_MUSL.has(c) || c === 'IN' || c === 'NP') return .02;
  const eu = !R_AFR.has(c) && !R_AMER.has(c) || ['US', 'CA', 'UY'].includes(c);
  const base = y < 1900 ? .04 : y < 1960 ? .12 : y < 2000 ? .28 : .45;
  return c === 'US' ? base * .55 : c === 'CZ' || c === 'EE' ? Math.min(.75, base * 1.6) : c === 'JP' && y >= 1945 ? .55 : eu ? base : base * .3;
}
function faithFor(c, y) {
  const w = (...a) => { let t = a.reduce((s, x) => s + x[1], 0), r = R() * t; for (const [k, v] of a) { r -= v; if (r <= 0) return k; } return a[0][0]; };
  if (chance(secularShare(c, y))) return 'sans';
  if (c === 'IL' || c === 'PS' && y < 600) return y < 70 || c === 'IL' && y >= 1948 ? w(['juif', 8], ['musulman', y >= 1948 ? 2 : 0]) : y < 400 ? w(['juif', 3], ['romain', 2]) : 'catholique';
  if (y < 450) {
    if (c === 'FR' && y < -52 || c === 'GB' && y < 43 || c === 'IE') return 'celte';
    if (R_ROMA.has(c)) return y >= 313 ? w(['catholique', 1], ['romain', 1]) : y >= 100 ? w(['romain', 9], ['catholique', 1], ['juif', .3]) : w(['romain', 20], ['juif', .3]);
    if (c === 'IN' || c === 'NP') return y > -450 ? w(['hindou', 8], ['bouddhiste', 2]) : 'hindou';
    if (R_BUDD.has(c) || c === 'CN') return y > 100 && c !== 'JP' ? w(['bouddhiste', 1], ['ancestral', 1]) : 'ancestral';
    return R_NORD.has(c) || c === 'DE' ? 'nordique' : 'ancestral';
  }
  if (R_AMER.has(c) && y < 1500) return 'ancestral';
  if (R_AFR.has(c)) { if (y < 1850) return ['ET'].includes(c) ? 'orthodoxe' : w(['ancestral', 8], ['musulman', ['NG', 'GH', 'CI', 'BF', 'TZ', 'GM', 'GW', 'SL', 'ER'].includes(c) ? 3 : .5]);
    return c === 'ET' ? w(['orthodoxe', 6], ['musulman', 3], ['protestant', 1]) : w(['catholique', 4], ['protestant', 4], ['musulman', ['NG', 'CI', 'BF', 'TZ', 'GW', 'SL', 'ER', 'GH'].includes(c) ? 4 : 1], ['ancestral', y < 1950 ? 3 : 1]); }
  if (R_MUSL.has(c)) { if (y < 650 + (['ID', 'MY', 'BN', 'BD', 'MV'].includes(c) ? 700 : ['TR', 'KZ', 'UZ', 'TM', 'KG', 'TJ', 'AZ', 'AL', 'XK', 'AF', 'PK'].includes(c) ? 350 : 0)) return ['ID', 'MY', 'BN', 'BD'].includes(c) ? w(['hindou', 1], ['bouddhiste', 1]) : ['KZ', 'UZ', 'TM', 'KG', 'TJ', 'AF'].includes(c) ? 'ancestral' : ['AL', 'XK'].includes(c) ? 'orthodoxe' : c === 'TR' ? (y < 1054 ? 'catholique' : 'orthodoxe') : 'catholique';
    if (c === 'LB') return w(['musulman', 55], ['catholique', 45]);
    if (c === 'EG') return w(['musulman', 9], ['orthodoxe', 1]);
    return w(['musulman', 50], ['juif', y < 1950 && ['MA', 'TN', 'DZ', 'IQ', 'YE', 'IR'].includes(c) ? 2 : 0], ['catholique', ['DZ', 'TN', 'MA'].includes(c) && y > 1850 && y < 1962 ? 6 : 0]); }
  if (c === 'IN' || c === 'NP') return w(['hindou', 80], ['musulman', c === 'IN' && y > 1200 ? 14 : 1], ['bouddhiste', c === 'NP' ? 9 : 1]);
  if (c === 'CN' || c === 'KR' || c === 'KP') return c === 'KR' && y > 1950 ? w(['protestant', 2], ['catholique', 1], ['bouddhiste', 2], ['ancestral', 1]) : w(['bouddhiste', 1], ['ancestral', 1]);
  if (R_BUDD.has(c)) return c === 'JP' ? w(['bouddhiste', 1], ['ancestral', 1]) : c === 'VN' && y > 1860 ? w(['bouddhiste', 8], ['catholique', 2]) : 'bouddhiste';
  if (c === 'PH' && y < 1565) return w(['ancestral', 2], ['musulman', 1]);
  if (R_ORTHO.has(c)) { if (y < 1054) return c === 'RU' || c === 'UA' || c === 'BY' ? (y < 988 ? 'ancestral' : 'catholique') : 'catholique'; return w(['orthodoxe', 90], ['juif', ['RU', 'UA', 'BY', 'MD', 'RO'].includes(c) && y < 1945 ? 6 : 0], ['musulman', ['BG', 'MK', 'GE', 'RU'].includes(c) ? 6 : 0]); }
  if (c === 'BA') return y < 1463 ? 'catholique' : w(['musulman', 5], ['orthodoxe', 3], ['catholique', 2]);
  if (R_NORD.has(c) && y < 1050 || c === 'DE' && y < 800 || ['EE', 'LV', 'LT'].includes(c) && y < 1250) return 'nordique';
  if (R_AMER.has(c) && !['US', 'CA', 'JM', 'BS', 'TT', 'BB', 'GY', 'AG'].includes(c)) return w(['catholique', 85], ['protestant', y > 1960 ? 15 : 2], ['juif', c === 'AR' ? 1 : 0]);
  /* l'Europe chrétienne et le monde anglo-saxon */
  const prot = y >= 1530 && R_PROT.has(c), j = y < 1945 ? 1.2 : .6;
  if (c === 'FR') return w(['catholique', 90], ['protestant', y < 1530 ? 0 : y < 1685 ? 8 : 2], ['juif', y >= 1394 && y < 1791 ? .2 : 1], ['musulman', y > 1960 ? 8 : 0], ['bouddhiste', y > 1975 ? .6 : 0]);
  if (c === 'DE' || c === 'NL' || c === 'CH') return w(['protestant', y < 1530 ? 0 : c === 'NL' ? 55 : 55], ['catholique', y < 1530 ? 100 : 40], ['juif', y < 1933 ? j : .3], ['musulman', y > 1965 ? 5 : 0]);
  if (prot) return w(['protestant', c === 'GB' ? 85 : c === 'US' ? 66 : 88], ['catholique', c === 'US' && y > 1850 ? 25 : c === 'GB' ? 9 : c === 'AU' || c === 'NZ' || c === 'CA' ? 25 : 4], ['juif', c === 'US' && y > 1880 ? 2.5 : .5], ['musulman', y > 1970 && c === 'GB' ? 5 : 0]);
  if (c === 'CA') return w(['catholique', 45], ['protestant', y >= 1600 ? 50 : 0], ['juif', 1]);
  return w(['catholique', 96], ['juif', ['PL', 'HU', 'CZ', 'LT', 'AT'].includes(c) && y < 1945 ? 6 : .5], ['protestant', ['HU', 'CZ', 'SK', 'LV', 'EE'].includes(c) && y > 1530 ? 15 : 0], ['musulman', ['BE', 'AT', 'IT', 'ES'].includes(c) && y > 1970 ? 5 : ['ES', 'PT'].includes(c) && y > 711 && y < 1492 ? 40 : 0]);
}
function faith() {
  const p = S.p;
  if (!p.faith) { const r = faithFor(p.country, S.date.y - p.age); p.faith = { r: relOpen(r) || r === 'sans' ? r : faithFor(p.country, yearNow()), f: r === 'sans' ? 0 : rnd(yearNow() < 1800 ? 50 : 25, 92), prat: 0 }; }
  return p.faith;
}
const believer = () => faith().r !== 'sans';
const RF = () => REL[faith().r];
const faithLbl = f => f >= 80 ? 'très pratiquant·e' : f >= 55 ? 'pratiquant·e' : f >= 30 ? 'croyant·e' : 'de tradition';
const faithLine = () => believer() ? `${relAdj()} · ${G(faithLbl(faith().f).replace('·e', ''), faithLbl(faith().f).replace('·e', 'e'))}` : G('Sans religion', 'Sans religion');
const aLieu = l => !l ? 'au lieu de culte' : l.startsWith('le ') ? 'au ' + l.slice(3) : 'à ' + l;
const rcost = n => Math.round(n * crimeScale() * C().cost);

/* L'enfant hérite de la religion de ses parents (et d'une partie de leur ferveur) */
continueAs = (orig => (kid, god) => {
  const of = S.p.faith ? Object.assign({}, S.p.faith) : null; const res = orig(kid, god);
  if (of) { S.p.faith = { r: of.r, f: of.r === 'sans' ? 0 : clamp(of.f * .5 + rnd(5, 45)), prat: 0 }; if (of.r !== 'sans' && chance(secularShare(S.p.country, yearNow()) * .5)) S.p.faith = { r: 'sans', f: 0, prat: 0 }; }
  return res;
})(continueAs);

/* ---------- Carrières religieuses ---------- */
JOBS.push(
  J('pasteur', 'savoir', 24000, ['Pasteur', 'Pasteure'], { from: 1530, age: 24, deg: 3, sex: 'M', sexTo: 1965 }),
  J('rabbin', 'savoir', 30000, ['Rabbin', 'Rabbin'], { from: 100, age: 25, lit: 1, sex: 'M', sexTo: 1970 }),
  J('imam', 'savoir', 18000, ['Imam', 'Prédicatrice'], { from: 622, age: 25, lit: 1 }),
  J('bonze', 'savoir', 4000, ['Moine bouddhiste', 'Nonne bouddhiste'], { from: -450, age: 16 }),
  J('pope_ortho', 'savoir', 12000, ['Prêtre orthodoxe', 'Moniale orthodoxe'], { from: 1054, age: 23 }),
  J('pandit', 'savoir', 10000, ['Pandit', 'Pandit'], { from: -1500, age: 20, lit: 1 }),
  J('chaman', 'savoir', 3000, ['Gardien des ancêtres', 'Gardienne des ancêtres'], { age: 25 })
);
const JOB_FAITH = { cure: ['catholique'], moine: ['catholique', 'orthodoxe'], druide: ['celte'], pretre_ant: ['romain'], pasteur: ['protestant'], rabbin: ['juif'], imam: ['musulman'], bonze: ['bouddhiste'], pope_ortho: ['orthodoxe'], pandit: ['hindou'], chaman: ['ancestral', 'nordique'] };
jobOk = (orig => j => { const F = JOB_FAITH[j.id]; if (F && !F.includes(faith().r)) return false; return orig(j); })(jobOk);
reqText = (orig => j => { const F = JOB_FAITH[j.id]; if (F && !F.includes(faith().r)) return `Réservé aux fidèles : ${relName(F[0])}`; return orig(j); })(reqText);

/* ---------- La pratique ---------- */
const relActs = [];
CAT_COLOR.foi = '#f6c343';
ACT_CATS.splice(ACT_CATS.findIndex(c => c[0] === 'esprit') + 1, 0, ['foi', 'Religion']);
const offTxt = {
  catholique: ['Le curé a parlé quarante minutes. Tu as compté les vitraux : il y en a douze.', 'Tu as chanté faux, mais avec conviction. La dame devant toi s\'est retournée deux fois.', 'À la sortie de la messe, tout le village a commenté la robe de la boulangère.'],
  protestant: ['Le culte était sobre, le sermon long, le café d\'après excellent.', 'Tu as chanté un psaume à quatre voix. La tienne était la cinquième.'],
  orthodoxe: ['Trois heures debout, de l\'encens, des chants magnifiques. Tes jambes demandent grâce, ton âme non.', 'Tu as allumé un cierge devant l\'icône. Ta grand-mère t\'a regardé·e avec fierté.'],
  juif: ['L\'office du shabbat, puis le repas en famille. Ton oncle a refait le monde jusqu\'à minuit.', 'Tu as lu ta portion de la Torah sans te tromper. Ta mère a pleuré, ton père a fait semblant de ne pas pleurer.'],
  musulman: ['La prière du vendredi, puis le thé avec les voisins. Le prêche parlait de patience. Tu as pensé à ton patron.', 'Tu es arrivé·e en avance à la mosquée. Le vieux du premier rang t\'a fait un signe de tête approbateur.'],
  bouddhiste: ['Une heure de méditation au temple. Tu as pensé à ta liste de courses pendant 58 minutes. C\'est un début.', 'Tu as offert des fleurs et de l\'encens. Le moine t\'a souri comme s\'il savait quelque chose.'],
  hindou: ['La puja au temple, les clochettes, les fleurs, les couleurs. Tu repars avec une marque rouge sur le front et le cœur léger.', 'Le prêtre a béni ta famille. Ta tante a exigé une deuxième bénédiction, pour ton cousin célibataire.'],
  romain: ['Tu as offert un coq à Esculape. Le coq n\'avait rien demandé, mais les dieux ont l\'air contents.', 'L\'haruspice a lu les entrailles : l\'année sera bonne. Il dit ça chaque année.'],
  celte: ['Le druide a parlé aux chênes. Les chênes n\'ont rien répondu, mais tout le monde a eu l\'air convaincu.', 'Tu as déposé une offrande près de la source sacrée. Tu te sens en paix avec les dieux de la forêt.'],
  nordique: ['Grand blót au temple : sacrifice, festin, et ton cousin qui a trop bu d\'hydromel.', 'Tu as porté un toast à Thor. Il a tonné le soir même. Coïncidence ? Personne n\'ose le dire.'],
  ancestral: ['Tu as fait des offrandes à tes ancêtres. Ta grand-mère dit qu\'ils sont contents. Elle a l\'air de bien les connaître.', 'Le vieux du village a raconté l\'histoire des ancêtres autour du feu. Tu la connais par cœur, et tu l\'aimes toujours.']
};
ACTIVITIES.push(
  { id: 'foi_office', cat: 'foi', ic: 'star', n: 'Aller au culte', d: () => believer() ? cap1(RF().off) : 'Il faut une religion', w: 'free',
    ok: p => p.age >= 4 && believer(), why: () => 'Il faut avoir une religion',
    run: () => { const p = S.p, F = faith(); if (lim('foi_office', 4)) return ['Tu y es déjà allé·e plusieurs fois cette année. Même Dieu trouve que ça suffit.', 'x'];
      F.f = clamp(F.f + rnd(3, 8)); F.prat++; S.yr.foiPrat = 1; fx({ happy: rnd(2, 5) });
      if (p.age >= 16 && chance(.12) && !partner()) { const r = addRel({ type: 'friend', ...npc(p.gender === 'M' ? 'F' : 'M', Math.max(16, p.age - 6), p.age + 6), rel: rnd(40, 65) }); return [`${cap1(aLieu(RF().lieu))}, tu as croisé ${r.first}. Vous avez échangé un regard, puis un sourire, puis ton numéro. Les voies du Seigneur sont impénétrables.`, 'g']; }
      return [pick(offTxt[F.r] || offTxt.catholique), 'g']; } },
  { id: 'foi_prier', cat: 'foi', ic: 'lotus', n: 'Prier ou méditer', d: () => believer() ? RF().pray : 'Méditer en silence', w: 'both',
    ok: p => p.age >= 4, run: () => { const F = faith(); if (lim('foi_prier', 6)) return ['Tu as déjà beaucoup prié cette année. Laisse un peu de place aux autres.', 'x'];
      fx({ happy: rnd(1, 4) }); if (believer()) F.f = clamp(F.f + 2);
      if (S.p.prison) return [pick(['Tu as prié dans ta cellule. Ton codétenu a arrêté de ronfler. C\'est déjà un miracle.', 'Tu médites sur ta couchette. Pour une fois, le bruit de la prison s\'éloigne.']), 'g'];
      return [believer() ? pick(['Un moment de calme et de recueillement. Le monde peut bien attendre dix minutes.', 'Tu as prié pour ta famille, pour ta santé, et un peu pour ton équipe de foot.', 'Tu te sens apaisé·e. Le chat s\'est installé sur tes genoux pendant toute la prière.']) : 'Dix minutes de silence à respirer. Pas de dieu, pas de notifications. Juste toi.', 'g']; } },
  { id: 'foi_jeune', cat: 'foi', ic: 'moon', n: 'Jeûner', d: () => believer() && RF().jeune ? cap1(RF().jeune) : 'Pas de jeûne dans ta tradition', w: 'free',
    ok: p => p.age >= 12 && believer() && !!RF().jeune, why: p => p.age < 12 ? 'Dès 12 ans' : 'Pas de jeûne dans ta tradition',
    run: () => { const F = faith(); if (lim('foi_jeune', 1)) return ['Tu as déjà fait ton jeûne cette année.', 'x'];
      F.f = clamp(F.f + rnd(5, 10)); fx({ happy: rnd(2, 6), health: S.p.st.health < 25 ? -4 : 1 });
      return [pick([`Tu as respecté ${RF().jeune} jusqu'au bout. Le premier repas après a eu le goût d'un festin de roi.`, `${cap1(RF().jeune)} : les premiers jours ont été durs, surtout quand ton collègue mangeait des chips à côté de toi. Mais tu as tenu.`, `Tu as fait ${RF().jeune} avec toute la famille. Les soirées étaient longues, joyeuses et très, très copieuses.`]), 'g']; } },
  { id: 'foi_fete', cat: 'foi', ic: 'spark', n: 'Célébrer la grande fête', d: () => believer() ? cap1(RF().fete) : 'Il faut une religion', w: 'free',
    ok: p => believer(), why: () => 'Il faut avoir une religion',
    run: () => { if (lim('foi_fete', 1)) return ['La fête, c\'est une fois par an. Ta famille ne survivrait pas à une deuxième.', 'x'];
      fx({ happy: rnd(5, 10) }); S.p.rels.filter(r => r.alive && ['parent', 'sib', 'spouse', 'kid', 'gp'].includes(r.type)).forEach(r => r.rel = clamp(r.rel + rnd(2, 6)));
      return [pick([`${cap1(RF().fete)} en famille : trop de nourriture, trop de cousins, et un oncle qui raconte la même histoire que l'an dernier. Parfait.`, `Tu as célébré ${RF().fete}. Les enfants couraient partout, ta grand-mère a cuisiné pour quarante. Vous étiez douze.`, `${cap1(RF().fete)} : la famille au complet, les chants, les rires. Même ta sœur et ton beau-frère se sont parlé.`]), 'g']; } },
  { id: 'foi_don', cat: 'foi', ic: 'coin', n: 'Faire un don', d: () => believer() ? cap1(aLieu(RF().lieu)) : 'À une association', w: 'free',
    ok: p => p.age >= 16, why: () => 'Dès 16 ans',
    run: () => { const c = rcost(200); const e = pay(c); if (e) return [e, 'x']; fx({ happy: rnd(2, 5) }); if (believer()) faith().f = clamp(faith().f + 2);
      return [believer() ? `${cap1(aLieu(RF().lieu))}, tu as donné ${fmt(c)}. Le toit fuit un peu moins grâce à toi.` : `Tu as donné ${fmt(c)} aux Restos du cœur. Tu te sens bien, et un peu fier·ère.`, 'g']; } },
  { id: 'foi_pel', cat: 'foi', ic: 'plane', n: 'Faire un pèlerinage', d: 'Un voyage pour l\'âme', w: 'free',
    ok: p => p.age >= 14 && believer() && RF().pel.some(x => yearNow() >= x[2]), why: p => p.age < 14 ? 'Dès 14 ans' : 'Il faut avoir une religion',
    menu: () => RF().pel.filter(x => yearNow() >= x[2]).map(([where, c]) => ({ n: cap1(where), d: fmt(rcost(c)), run: () => pilgrim(where, rcost(c)) })) },
  { id: 'foi_conv', cat: 'foi', ic: 'book', n: 'Changer de religion', d: () => `Aujourd'hui : ${believer() ? relName() : 'Sans religion'}`, w: 'free',
    ok: p => p.age >= 14, why: () => 'Dès 14 ans', menu: () => convMenu() }
);
function pilgrim(where, c) {
  const p = S.p, F = faith(), y = yearNow();
  if (lim('foi_pel', 1)) return ['Un pèlerinage par an, c\'est déjà beaucoup pour tes pieds.', 'x'];
  const e = pay(c); if (e) return [e, 'x'];
  if (y < 1800 && chance(.06)) { die(`sur la route de ${where}, d'une fièvre attrapée à l'étape. Tes compagnons de route ont prié pour toi.`); return ['…', 'x']; }
  F.f = clamp(F.f + rnd(10, 20)); fx({ happy: rnd(8, 15), health: y < 1800 ? -rnd(2, 8) : 0 }); p.flags['pel_' + F.r] = (p.flags['pel_' + F.r] || 0) + 1;
  if (F.r === 'musulman' && where.startsWith('La Mecque')) p.flags.hajji = 1;
  return [pick([`Ton pèlerinage à ${where} t'a bouleversé·e. Tu reviens avec des ampoules aux pieds et une paix profonde.`, `${cap1(where)} : des milliers de fidèles venus du monde entier, et toi au milieu. Tu n'oublieras jamais.`, `Tu es parti·e pour ${where}. Tu as partagé ton pain avec des inconnus devenus des amis. Tu reviens transformé·e.`]) + (F.r === 'musulman' && where.startsWith('La Mecque') ? ' Au retour, tout le quartier t\'appelle « Hajj ».' : ''), 'g'];
}
function convMenu() {
  const p = S.p, F = faith(), y = yearNow();
  const L = Object.keys(REL).filter(r => r !== 'sans' && r !== F.r && relOpen(r) && (r !== 'celte' || ['FR', 'GB', 'IE', 'BE', 'CH'].includes(p.country)) && (r !== 'nordique' || R_NORD.has(p.country) || p.country === 'DE') && (r !== 'romain' || R_ROMA.has(p.country)))
    .map(r => ({ n: relName(r), d: convRisk(r) ? 'Dangereux à ton époque' : 'Une nouvelle foi', danger: !!convRisk(r), run: () => convert(r) }));
  if (F.r !== 'sans') L.push({ n: 'Prendre tes distances avec la religion', d: y < 1700 ? 'Très mal vu à ton époque' : 'Devenir sans religion', danger: y < 1700, run: () => convert('sans') });
  return L;
}
/* changer de religion n'était pas sans risque à certaines époques */
function convRisk(r) {
  const y = yearNow(), c = S.p.country, F = faith().r;
  if (y < 1789 && ['FR', 'ES', 'PT', 'IT'].includes(c) && r !== 'catholique') return y >= 1598 && y < 1685 && r === 'protestant' && c === 'FR' ? 0 : .25;
  if (y < 1850 && R_MUSL.has(c) && F === 'musulman') return .25;
  if (y < 1700 && r === 'sans') return .2;
  return 0;
}
function convert(r) {
  const p = S.p, F = faith(), old = F.r, risk = convRisk(r);
  p.faith = { r, f: r === 'sans' ? 0 : rnd(55, 85), prat: 0, conv: (F.conv || 0) + 1 };
  p.rels.filter(x => x.alive && ['parent', 'gp'].includes(x.type)).forEach(x => x.rel = clamp(x.rel - rnd(5, 20)));
  if (risk && chance(risk)) {
    if (chance(.5)) { arrest(rnd(1, 5), r === 'sans' ? 'Arrêté·e pour impiété.' : 'Arrêté·e pour apostasie et hérésie.'); return [`Ta conversion a été dénoncée. Les autorités de ton époque ne plaisantent pas avec ça : tu es arrêté·e.`, 'b']; }
    fx({ happy: -10 }); return ['Ta conversion fait scandale. Tu dois pratiquer en secret, et tes voisins t\'évitent.', 'b'];
  }
  if (r === 'sans') return [pick(['Tu prends tes distances avec la religion de ton enfance. Ta mère a dit « ça lui passera ». Ça ne t\'est pas passé.', 'Tu n\'as plus la foi. Tu gardes les fêtes de famille pour le repas et les souvenirs.']), 'n'];
  return [pick([`Tu te convertis : te voilà ${relAdj(r).toLowerCase()}. Ta famille a besoin d'un peu de temps. Toi, tu te sens à ta place.`, `Après des mois de lectures et de discussions, tu rejoins ${REL[r].le}. Ta grand-mère a fait un malaise. Puis elle t'a demandé si tu mangeais assez.`]), 'g'];
}

/* ---------- La vie de foi, année après année ---------- */
function faithYear() {
  const p = S.p; if (!p || S.dead) return; const F = faith(), y = yearNow();
  if (believer()) {
    if (!S.yr.foiPrat && y > 1900) F.f = clamp(F.f - rnd(0, 3));
    if (F.f >= 60 && S.yr.foiPrat) fx({ happy: 1 });
    rites(p, F, y);
  }
  /* les carrières religieuses : du curé au pape */
  if (p.job && p.job.id === 'cure' && p.gender === 'M' && p.job.lvl >= 2 && y >= 1059 && p.age >= 45) {
    if (!p.flags.cardinal && chance(.06)) { p.flags.cardinal = 1; p.job.salary = Math.round(p.job.salary * 1.4); say('Le pape te crée cardinal. Te voilà en pourpre, avec un anneau, un chapeau et un siège au prochain conclave.', 'big', 'Église'); }
    else if (p.flags.cardinal && !p.flags.pape && p.age <= 85 && chance(.04)) queue('rel_conclave');
  }
  if (p.job && JOB_FAITH[p.job.id] && !JOB_FAITH[p.job.id].includes(F.r) && !p.flags.clergeOut) { p.flags.clergeOut = 1; say(`Tu as changé de religion. Tes fidèles l'ont appris. Tu quittes ton poste de ${p.job.title.toLowerCase()}.`, 'b', 'Religion'); p.job = null; }
  /* l'Histoire frappe à la porte */
  if (!uniFict() && !(S && S.uni === 'hero')) for (const H of REL_HIST) if (!p.flags['rh_' + H.id] && y >= H.y[0] && y <= H.y[1] && (!H.c || H.c.includes(p.country)) && (!H.r || H.r.includes(F.r)) && (!H.a || p.age >= H.a[0] && p.age <= H.a[1]) && (!H.if || H.if(p)) && chance(H.p || .5)) { p.flags['rh_' + H.id] = 1; queue(H.id); break; }
}
function rites(p, F, y) {
  const r = F.r, a = p.age, T = t => say(t, 'n', 'Religion');
  if (a === 1 && !p.flags.rite0) { p.flags.rite0 = 1;
    if (r === 'catholique' || r === 'orthodoxe' || r === 'protestant') T(`Tu as été ${G('baptisé', 'baptisée')}. Tu as hurlé pendant toute la cérémonie. Le prêtre a dit que c'était bon signe.`);
    else if (r === 'juif' && p.gender === 'M') T('Ta circoncision a eu lieu à huit jours. Toute la famille était là. Toi, tu n\'en gardes aucun souvenir, et c\'est tant mieux.');
    else if (r === 'musulman') T('Pour ta naissance, tes parents ont fait l\'aqiqa : un grand repas pour la famille et les voisins. Tu as dormi pendant tout le repas.');
    else if (r === 'hindou') T('Le prêtre a choisi ton prénom selon les astres. Tes parents ont fait semblant de ne pas l\'avoir déjà choisi.'); }
  if (a === 8 && r === 'catholique' && y >= 1215 && !p.flags.rite8) { p.flags.rite8 = 1; fx({ happy: 3 }); T(`Ta première communion. Tenue blanche, photo de famille, et ton parrain qui t'offre une montre. Tu as surtout retenu la montre.`); }
  if (a === 13 && r === 'juif' && (p.gender === 'M' || y >= 1922) && !p.flags.rite13) { p.flags.rite13 = 1; fx({ happy: 5 }); T(p.gender === 'M' ? 'Ta bar-mitsva : tu as lu la Torah devant toute la communauté. Ta voix a mué au milieu d\'un verset. Tout le monde a fait semblant de rien.' : 'Ta bat-mitsva : tu as lu devant toute la communauté. Ta grand-mère a pleuré du début à la fin.'); }
  if (a === 12 && r === 'musulman' && !p.flags.rite12) { p.flags.rite12 = 1; T('Ton premier Ramadan complet. Le plus dur, ce n\'était pas la faim, c\'était l\'odeur des beignets de ta tante à 18 h.'); }
  if (a === 15 && r === 'protestant' && !p.flags.rite15) { p.flags.rite15 = 1; T('Ta confirmation au temple. Tu as dû réciter un passage de la Bible devant tout le monde. Tu as réussi, à un verset près.'); }
  if (a === 16 && r === 'bouddhiste' && ['TH', 'MM', 'LA', 'KH'].includes(p.country) && p.gender === 'M' && !p.flags.rite16) { p.flags.rite16 = 1; T('Comme beaucoup de garçons de ton pays, tu passes quelques semaines comme novice au monastère. Tête rasée, robe safran, réveil à 4 h. Ta mère est très fière.'); }
}
crimeYear = (orig => () => { orig(); faithYear(); })(crimeYear);

/* ---------- L'Histoire des religions ---------- */
const REL_HIST = [
  { id: 'rel_cathares', y: [1209, 1244], c: ['FR'], a: [12, 80], p: .25 },
  { id: 'rel_juifs_exp', y: [1306, 1306], c: ['FR'], r: ['juif'], p: 1 },
  { id: 'rel_juifs_exp', y: [1394, 1394], c: ['FR'], r: ['juif'], p: 1 },
  { id: 'rel_juifs_exp', y: [1492, 1492], c: ['ES'], r: ['juif', 'musulman'], p: 1 },
  { id: 'rel_juifs_exp', y: [1497, 1497], c: ['PT'], r: ['juif'], p: 1 },
  { id: 'rel_inquisition', y: [1478, 1834], c: ['ES', 'PT', 'IT'], a: [16, 80], p: .05 },
  { id: 'rel_reforme', y: [1520, 1560], c: ['FR', 'DE', 'CH', 'NL', 'GB', 'BE', 'AT', 'HU'], r: ['catholique'], a: [14, 80], p: .3 },
  { id: 'rel_guerres', y: [1562, 1598], c: ['FR'], r: ['protestant'], a: [10, 80], p: .4 },
  { id: 'rel_revocation', y: [1685, 1700], c: ['FR'], r: ['protestant'], a: [12, 80], p: 1 },
  { id: 'rel_serment', y: [1790, 1792], c: ['FR'], if: p => p.job && p.job.id === 'cure', p: 1 },
  { id: 'rel_terreur', y: [1793, 1794], c: ['FR'], r: ['catholique'], a: [10, 90], if: p => faith().f >= 50, p: .5 },
  { id: 'rel_1905', y: [1905, 1906], c: ['FR'], a: [12, 99], p: .6 },
  { id: 'rel_shoah', y: [1942, 1943], c: ['FR', 'BE', 'NL'], r: ['juif'], p: 1 },
  { id: 'rel_shoah', y: [1938, 1942], c: ['DE', 'AT', 'PL', 'CZ', 'HU', 'LT', 'LV', 'GR'], r: ['juif'], p: .6 },
  { id: 'rel_justes', y: [1942, 1944], c: ['FR', 'BE', 'NL'], r: ['catholique', 'protestant', 'orthodoxe', 'sans', 'musulman'], a: [18, 85], p: .2 },
  { id: 'rel_vatican2', y: [1962, 1965], r: ['catholique'], a: [15, 99], p: .4 }
];
/* avant 1500, les « juifs » d'Espagne étaient chassés en 1492 : la même scène sert aux musulmans de 1502 (Castille) */
const relExileTo = { FR: ['DE', 'IT'], ES: ['PT', 'MA', 'IT', 'TR', 'NL'], PT: ['NL', 'TR', 'MA'] };
ev({ id: 'rel_juifs_exp', title: 'L\'édit d\'expulsion', keep: true,
  t: s => `Le roi ordonne l'expulsion de tous les ${faith().r === 'musulman' ? 'musulmans' : 'juifs'} du royaume. Tu as quelques mois pour partir, en laissant presque tout derrière toi, ou pour te convertir.`,
  c: [
    ['Partir en exil', s => { const dest = pick((relExileTo[s.p.country] || ['IT']).filter(c => COUNTRIES[c])); const lost = Math.round(s.p.money * .7); fx({ money: -lost, happy: -12 }); moveTo(dest, pick(COUNTRIES[dest].cities)); return [`Tu pars avec ce que tu peux porter. Après un long voyage, ta famille s'installe à ${s.p.city} (${COUNTRIES[dest].n}). Tu as gardé ta foi, et les clés de ton ancienne maison.`, 'n']; }],
    ['Te convertir pour rester', s => { faith().r = 'catholique'; faith().f = rnd(5, 30); fx({ happy: -10 }); return ['Tu acceptes le baptême pour garder ta maison et ton métier. Les voisins t\'appellent « nouveau chrétien ». Le soir, chez toi, tu allumes encore les bougies en secret.', 'n']; }],
    ['Te cacher et attendre', s => { if (chance(.4)) { arrest(rnd(2, 6), 'Arrêté·e pour être resté·e malgré l\'édit.'); return ['Tu as été découvert·e et arrêté·e.', 'b']; } fx({ happy: -8 }); return ['Tu vis caché·e chez un voisin courageux. Personne ne t\'a dénoncé·e. Pour l\'instant.', 'n']; }]
  ] });
ev({ id: 'rel_cathares', title: 'La croisade des Albigeois', keep: true,
  t: () => 'Des chevaliers du Nord descendent en Languedoc pour traquer les cathares. Une famille de « bons hommes » frappe à ta porte en pleine nuit.',
  c: [
    ['Les cacher', s => { if (chance(.3)) { arrest(rnd(1, 4), 'Arrêté·e pour avoir caché des hérétiques.'); return ['Les soldats ont fouillé ta grange. Ils les ont trouvés, et toi avec.', 'b']; } fx({ happy: 6 }); return ['Tu les as cachés trois semaines dans ta grange, puis guidés vers les montagnes. Ils t\'ont béni·e en partant.', 'g']; }],
    ['Fermer ta porte', s => { fx({ happy: -6 }); return ['Tu n\'as pas ouvert. Le lendemain, tu as vu la fumée au loin. Tu y penses encore.', 'b']; }]
  ] });
ev({ id: 'rel_inquisition', title: 'L\'Inquisition', keep: true,
  t: () => 'Un voisin jaloux t\'a dénoncé·e à l\'Inquisition. On t\'accuse de « pratiques suspectes ». Tu es convoqué·e devant le tribunal.',
  c: [
    ['Faire pénitence', s => { const m = rcost(rnd(300, 1500)); fx({ money: -m, happy: -8 }); return [`Tu demandes pardon pour une faute que tu n'as pas commise. Amende de ${fmt(m)} et procession en habit de pénitent·e. Ton voisin, lui, a racheté ton champ.`, 'n']; }],
    ['Clamer ton innocence', s => { if (chance(.4)) { arrest(rnd(2, 8), 'Arrêté·e par l\'Inquisition.'); return ['Les inquisiteurs n\'ont pas aimé ton ton. Tu dors ce soir dans leurs geôles.', 'b']; } return ['Faute de preuves, tu es relâché·e. Tu salues ton voisin tous les matins, avec un grand sourire.', 'g']; }]
  ] });
ev({ id: 'rel_reforme', title: 'La Réforme', keep: true,
  t: () => 'Un marchand fait circuler en secret des textes d\'un certain Luther. On y lit que la foi seule sauve, et que la Bible doit se lire dans sa propre langue. Tout le monde en parle à voix basse.',
  c: [
    ['Rejoindre la Réforme', s => { faith().r = 'protestant'; faith().f = clamp(faith().f + 10); if (s.p.country === 'FR' && chance(.25)) { arrest(rnd(1, 3), 'Arrêté·e pour hérésie luthérienne.'); return ['Tu as rejoint les réformés. Quelqu\'un a parlé : on t\'arrête pour hérésie.', 'b']; } return ['Tu lis la Bible en français, en cachette, à la lueur d\'une chandelle. Te voilà protestant·e.', 'g']; }],
    ['Rester fidèle à Rome', s => { faith().f = clamp(faith().f + 5); return ['Tu restes catholique. Tu pries pour que tout ça se calme. Ça ne va pas se calmer.', 'n']; }],
    ['Ne pas t\'en mêler', s => ['Tu fais semblant de ne rien avoir entendu. C\'est la stratégie la plus populaire du village.', 'n']]
  ] });
ev({ id: 'rel_guerres', title: 'Les guerres de Religion', keep: true,
  t: () => 'Catholiques et protestants s\'affrontent dans tout le royaume. Dans ta ville, les tensions montent : on a peint une croix blanche sur ta porte.',
  c: [
    ['Fuir à la campagne', s => { fx({ happy: -6, money: -rcost(300) }); return ['Tu pars chez des cousins à la campagne. Tu reviens quand le calme est revenu. Ta maison a été pillée, mais tu es vivant·e.', 'n']; }],
    ['Prendre les armes', s => { if (chance(.3)) { die('dans les guerres de Religion, en défendant ta foi.'); return ['…', 'x']; } fx({ health: -10 }); return ['Tu combats avec les troupes protestantes. Tu en reviens blessé·e, mais fier·ère.', 'n']; }],
    ['Abjurer', s => { faith().r = 'catholique'; faith().f = rnd(5, 25); fx({ happy: -8 }); return ['Tu redeviens catholique en public. Ta conscience, elle, est restée protestante.', 'n']; }]
  ] });
ev({ id: 'rel_revocation', title: 'La révocation de l\'édit de Nantes', keep: true,
  t: () => 'Louis XIV révoque l\'édit de Nantes : le protestantisme est interdit en France. Les dragons du roi s\'installent chez les familles protestantes jusqu\'à ce qu\'elles abjurent.',
  c: [
    ['Abjurer', s => { faith().r = 'catholique'; faith().f = rnd(5, 25); fx({ happy: -10 }); return ['Tu signes ton abjuration. Les dragons repartent avec ton vin et tes jambons. Le dimanche, tu vas à la messe. Le soir, tu ressors la vieille Bible.', 'n']; }],
    ['Fuir à l\'étranger', s => { if (chance(.15)) { arrest(rnd(3, 10), 'Arrêté·e pour avoir tenté de fuir le royaume.'); return ['Tu es pris·e à la frontière. Les hommes partent aux galères, les femmes en prison. Tu es du voyage.', 'b']; } const d = pick(['CH', 'NL', 'DE', 'GB']); fx({ money: -Math.round(s.p.money * .6), happy: -5 }); moveTo(d, pick(COUNTRIES[d].cities)); return [`Tu passes la frontière de nuit, déguisé·e en marchand·e. Te voilà réfugié·e à ${s.p.city}, avec des milliers d'autres huguenots.`, 'n']; }],
    ['Prier au Désert', s => { faith().f = clamp(faith().f + 15); if (chance(.3)) { arrest(rnd(2, 8), 'Arrêté·e pour assemblée protestante clandestine.'); return ['L\'assemblée clandestine a été surprise par les dragons. Tu es arrêté·e.', 'b']; } return ['Tu pries en secret, dans les bois et les grottes, avec d\'autres fidèles. Personne ne vous a trouvés.', 'g']; }]
  ] });
ev({ id: 'rel_serment', title: 'Le serment constitutionnel', keep: true,
  t: () => 'L\'Assemblée exige que les prêtres jurent fidélité à la Constitution civile du clergé. Le pape la condamne. Tes paroissiens attendent ta décision.',
  c: [
    ['Prêter serment', s => { fx({ happy: -3 }); return ['Te voilà prêtre « jureur ». La moitié de tes paroissiens ne vient plus à la messe. L\'autre moitié vient pour voir qui manque.', 'n']; }],
    ['Refuser', s => { s.p.flags.refractaire = 1; if (chance(.3)) { arrest(rnd(1, 6), 'Arrêté comme prêtre réfractaire.'); return ['Prêtre réfractaire : on t\'arrête. Certains de tes confrères sont déportés en Guyane.', 'b']; } return ['Tu refuses. Tu dis la messe en cachette, dans des granges, pour des fidèles qui risquent autant que toi.', 'n']; }]
  ] });
ev({ id: 'rel_terreur', title: 'La déchristianisation', keep: true,
  t: () => 'La Terreur ferme les églises. Le clocher de ta paroisse est descendu, la cathédrale devient un « temple de la Raison ». Le calendrier n\'a même plus de dimanche.',
  c: [
    ['Pratiquer en cachette', s => { faith().f = clamp(faith().f + 8); if (chance(.2)) { arrest(rnd(1, 3), 'Arrêté·e pour fanatisme.'); return ['Un comité de surveillance t\'a repéré·e à une messe clandestine.', 'b']; } return ['Messe clandestine dans une cave, un prêtre réfractaire, dix fidèles. Tu n\'as jamais prié aussi fort.', 'g']; }],
    ['Faire profil bas', s => ['Tu gardes ton chapelet dans ta poche et ta foi pour toi. Tu attends des jours meilleurs.', 'n']]
  ] });
ev({ id: 'rel_1905', title: 'La séparation des Églises et de l\'État', keep: true,
  t: () => faith().r === 'catholique' ? 'La loi de 1905 sépare les Églises et l\'État. Des fonctionnaires viennent faire l\'inventaire des biens de ton église. Les paroissiens se massent devant les portes.' : 'La loi de 1905 sépare les Églises et l\'État : la République garantit la liberté de culte, mais n\'en reconnaît ni n\'en finance aucun. Dans ton quartier, on en débat jusque dans les cafés.',
  c: [
    ['Défendre ton église', s => { if (faith().r !== 'catholique') { fx({ smarts: 1 }); return ['Tu as passé la soirée au café à débattre de la laïcité. Personne n\'a changé d\'avis, mais tout le monde a payé sa tournée.', 'n']; } if (chance(.25)) { arrest(1, 'Arrêté·e pour rébellion lors des inventaires.'); return ['Tu as bloqué la porte de l\'église avec d\'autres paroissiens. Les gendarmes ont fini par passer, et toi au poste.', 'b']; } faith().f = clamp(faith().f + 5); return ['Tu as bloqué la porte avec les paroissiens. Les fonctionnaires sont repartis bredouilles. Pour cette fois.', 'g']; }],
    ['Laisser faire', s => ['La loi passe, les cloches sonnent toujours. Ta vie quotidienne ne change pas beaucoup.', 'n']]
  ] });
ev({ id: 'rel_shoah', title: 'La persécution', keep: true,
  t: () => 'Les lois antijuives se multiplient. Tu as dû te déclarer, on t\'a retiré tes droits, ton travail. Des rafles ont commencé. Des voisins disparaissent du jour au lendemain.',
  c: [
    ['Fuir', s => { if (chance(.45)) { die('en déportation. Ton nom est gravé sur un mur du souvenir.'); return ['…', 'x']; } const d = s.p.country === 'FR' ? 'CH' : pick(['CH', 'GB', 'US']); fx({ money: -Math.round(s.p.money * .8), happy: -20 }); s.p.job = null; moveTo(d, pick(COUNTRIES[d].cities)); return [`Avec l'aide d'un passeur, tu as franchi la frontière. Tu as tout perdu, sauf la vie. Tu vis désormais à ${s.p.city}.`, 'n']; }],
    ['Te cacher chez des Justes', s => { if (chance(.3)) { die('en déportation, après avoir été dénoncé·e. Ton nom est gravé sur un mur du souvenir.'); return ['…', 'x']; } fx({ happy: -20, health: -10 }); s.p.job = null; return ['Une famille t\'a caché·e pendant des années, au péril de sa vie. Tu as survécu. Tu n\'oublieras jamais leurs noms.', 'n']; }],
    ['Rejoindre la Résistance', s => { if (chance(.35)) { die('dans la Résistance, les armes à la main.'); return ['…', 'x']; } s.p.fame = Math.min(100, (s.p.fame || 0) + 10); fx({ happy: -10, health: -10 }); s.p.job = null; return ['Tu as rejoint un maquis. Faux papiers, sabotages, nuits sans sommeil. Tu as survécu, et tu as rendu les coups.', 'n']; }]
  ] });
ev({ id: 'rel_justes', title: 'Une famille à cacher', keep: true,
  t: () => 'Une famille juive de ton quartier frappe chez toi au milieu de la nuit. La police les cherche. Ils ont deux enfants. Si on les trouve chez toi, tu risques tout.',
  c: [
    ['Les cacher', s => { if (chance(.15)) { arrest(rnd(1, 3), 'Arrêté·e pour avoir caché des Juifs.'); return ['Quelqu\'un a parlé. Tu as été arrêté·e. Tu n\'as jamais regretté ton choix.', 'b']; } s.p.flags.juste = 1; fx({ happy: 8 }); s.p.fame = Math.min(100, (s.p.fame || 0) + 6); return ['Tu les as cachés jusqu\'à la Libération. Des années plus tard, tu seras reconnu·e « Juste parmi les nations ». Les enfants t\'écrivent encore.', 'g']; }],
    ['Les aider à fuir', s => { const m = rcost(800); fx({ money: -m, happy: 4 }); return [`Tu leur donnes ${fmt(m)} et l'adresse d'un passeur. Tu ne sauras jamais s'ils sont arrivés. Tu pries pour eux.`, 'n']; }],
    ['Refuser', s => { fx({ happy: -15 }); return ['Tu as eu peur. Tu as refermé la porte. Tu y penseras toute ta vie.', 'b']; }]
  ] });
ev({ id: 'rel_vatican2', title: 'Le concile Vatican II', keep: true,
  t: () => 'Le concile Vatican II change la messe : plus de latin, le prêtre face aux fidèles, des guitares dans certaines églises. Ta paroisse est en ébullition.',
  c: [
    ['Adorer le changement', s => { faith().f = clamp(faith().f + 5); return ['Tu comprends enfin ce que dit le prêtre. Tu t\'aperçois qu\'il dit à peu près la même chose depuis vingt ans.', 'g']; }],
    ['Regretter le latin', s => ['Tu regrettes le latin. Tu ne le comprenais pas, mais c\'était beau. Ta tante a fondé un groupe de protestation.', 'n']]
  ] });
ev({ id: 'rel_conclave', title: 'Le conclave', keep: true,
  t: () => 'Le pape est mort. Tu entres au conclave avec les autres cardinaux, dans la chapelle Sixtine. Les portes se ferment. Au troisième jour, ton nom revient de plus en plus souvent.',
  c: [
    ['Accepter si l\'on t\'élit', s => { if (chance(.5)) { const p = s.p; p.flags.pape = 1; p.job.title = 'Pape'; p.job.salary = Math.round(p.job.salary * 3); p.fame = Math.min(100, (p.fame || 0) + 60); fx({ happy: 20 }); return ['Fumée blanche ! Habemus papam : c\'est toi. Tu apparais au balcon devant une foule immense. Ta mère, quelque part, dit à tout le monde qu\'elle l\'avait toujours su.', 'big']; } return ['Un autre cardinal est élu. Tu es soulagé·e et un peu déçu·e. Surtout soulagé·e. Un peu déçu·e.', 'n']; }],
    ['Refuser d\'être candidat', s => { faith().f = clamp(faith().f + 5); return ['Tu fais savoir que tu ne veux pas de la charge. Tes confrères admirent ton humilité. Tu admires surtout ta tranquillité retrouvée.', 'g']; }]
  ] });

/* ---------- Petits moments de foi (événements aléatoires) ---------- */
ev({ id: 'rel_vocation', a: [16, 32], w: 1, title: 'Un appel', if: s => believer() && faith().f >= 70 && !s.p.job,
  t: () => `Depuis des mois, une idée ne te quitte plus : consacrer ta vie à ta foi. Tu passes plus de temps ${aLieu(RF().lieu)} que chez toi.`,
  c: [
    ['Entrer dans le clergé', s => { const id = Object.keys(JOB_FAITH).find(k => JOB_FAITH[k].includes(faith().r) && avail(jobDef(k, 'job')) && jobOk(jobDef(k, 'job'))); if (!id) return ['Tu voudrais, mais à ton âge et à ton époque, la porte reste fermée pour toi. Tu serviras autrement.', 'n']; startJob(jobDef(id, 'job')); faith().f = clamp(faith().f + 10); const t = s.p.job.title; return [`Tu as suivi ton appel. Te voilà ${/^(sp|fy)_/.test(s.p.job.id) ? t.charAt(0).toLowerCase() + t.slice(1) : t.toLowerCase()}. Ta mère pleure de joie. Ton ex, un peu moins.`, 'g']; }],
    ['Pas maintenant', s => ['Tu gardes cette idée dans un coin de ton cœur. Peut-être plus tard.', 'n']]
  ] });
ev({ id: 'rel_doute', a: [15, 80], w: 1, title: 'Le doute', if: s => believer() && faith().f >= 35 && yearNow() >= 1650,
  t: () => 'Ces derniers temps, tu doutes. Ta foi, qui te paraissait solide, vacille. Tu ne sais plus très bien ce que tu crois.',
  c: [
    ['Parler à un religieux', s => { faith().f = clamp(faith().f + 8); fx({ happy: 3 }); return ['Vous avez parlé longtemps. Il ne t\'a pas donné toutes les réponses, mais il t\'a dit que douter faisait partie du chemin. Ça t\'a fait du bien.', 'g']; }],
    ['Lire et réfléchir', s => { fx({ smarts: 2 }); faith().f = clamp(faith().f + rnd(-15, 10)); return ['Tu lis des philosophes, des théologiens, des sceptiques. Tu ne sais toujours pas, mais tu sais mieux pourquoi.', 'n']; }],
    ['T\'éloigner de la religion', s => { s.p.faith = { r: 'sans', f: 0, prat: 0, was: faith().r }; return ['Tu t\'éloignes doucement de la religion. Sans colère, sans drame. Tu gardes les souvenirs et les fêtes de famille.', 'n']; }]
  ] });
ev({ id: 'rel_porte', a: [18, 90], w: 1, title: 'On sonne', if: s => yearNow() >= 1950,
  t: () => 'Samedi, 9 h du matin. Deux personnes très bien coiffées sonnent chez toi pour te parler de Dieu. Tu es en pyjama.',
  c: [
    ['Discuter poliment', s => { fx({ happy: 1 }); return ['Vous avez discuté vingt minutes sur le palier. Ils étaient charmants. Tu as maintenant trois brochures et un café froid.', 'n']; }],
    ['Faire semblant d\'être absent·e', s => ['Tu t\'es figé·e derrière la porte, sans respirer. Le chat, lui, a miaulé. Ils ont souri et glissé une brochure.', 'n']]
  ] });
ev({ id: 'rel_debat', a: [16, 90], w: 1, title: 'Le repas de famille', if: s => yearNow() >= 1950 && s.p.rels.some(r => r.alive && ['parent', 'sib', 'gp'].includes(r.type)),
  t: () => 'Au repas de famille, ton oncle et ta cousine se lancent dans un grand débat sur la religion. Le ton monte. Le gigot refroidit.',
  c: [
    ['Calmer tout le monde', s => { fx({ happy: 2 }); return ['« Chacun croit ce qu\'il veut, et tout le monde reprend du gratin. » Tonnerre d\'applaudissements. Tu es le héros du repas.', 'g']; }],
    ['Prendre parti', s => { s.p.rels.filter(r => r.alive && ['parent', 'sib', 'gp'].includes(r.type)).forEach(r => r.rel = clamp(r.rel + rnd(-8, 4))); return ['Tu as pris parti. Maintenant, la moitié de la table ne te parle plus. L\'autre moitié non plus, elle mange.', 'n']; }],
    ['Te resservir en silence', s => ['Tu as repris trois fois du gigot pendant que les autres se disputaient. Tu es le seul vrai gagnant de la soirée.', 'g']]
  ] });
ev({ id: 'rel_mixte', a: [20, 70], w: 2, title: 'Un couple, deux religions', if: s => { const sp = partner(); return !!sp && believer() && spouseFaith(sp) !== faith().r && !s.p.flags.relMixte; },
  t: s => { s.p.flags.relMixte = 1; const sp = partner(); return `${sp.first} est ${REL[spouseFaith(sp)].a[sp.gender === 'F' ? 1 : 0].toLowerCase()}, toi ${relAdj().toLowerCase()}. Vos deux familles ont un avis très précis sur votre mariage, la cérémonie et la religion des futurs enfants.`; },
  c: [
    ['Deux cérémonies', s => { const c = rcost(3000); fx({ money: -c, happy: 6 }); return [`Une cérémonie pour chaque famille. Ça coûte ${fmt(c)}, mais les deux grands-mères ont pleuré de joie. Chacune pense avoir gagné.`, 'g']; }],
    ['Chacun garde sa foi', s => { fx({ happy: 3 }); return ['Vous décidez que chacun garde sa foi, et que les enfants choisiront. Les deux familles trouvent ça « très moderne ». Ce n\'est pas un compliment.', 'n']; }],
    ['Te convertir', s => { const r = spouseFaith(partner()); s.p.faith = { r, f: rnd(40, 75), prat: 0 }; const sp = partner(); if (sp) sp.rel = clamp(sp.rel + 10); s.p.rels.filter(x => x.alive && x.type === 'parent').forEach(x => x.rel = clamp(x.rel - 10)); return ['Tu te convertis par amour. Ta belle-famille t\'adore. Ta propre mère a besoin d\'un peu de temps.', 'n']; }]
  ] });
function spouseFaith(sp) { if (!sp.faith) sp.faith = chance(.65) ? faith().r : faithFor(S.p.country, yearNow()); if (sp.faith === 'sans' && believer()) sp.faith = faith().r; return sp.faith; }
ev({ id: 'rel_miracle', a: [30, 95], w: .5, title: 'Une guérison', if: s => believer() && faith().f >= 60 && s.p.st.health < 35,
  t: () => 'Tu étais au plus mal. Toute ta communauté a prié pour toi. Et ce matin, tu te sens étonnamment mieux.',
  auto: s => { fx({ health: rnd(10, 25), happy: 8 }); return ['Ta grand-tante crie au miracle, ton médecin parle de « rémission inattendue ». Toi, tu es surtout content·e d\'être là.', 'g', 'Religion']; } });

/* ---------- Profil ---------- */
viewProfile = (orig => () => { const v = orig(); try { const s0 = v.secs[0]; s0.html = s0.html.replace(/<\/div>$/, kv('Religion', esc(faithLine())) + '</div>');
  s0.items.splice(2, 0, { n: 'Ta religion', ic: RF().ic, c: RF().col, d: believer() ? `${relName()} · ferveur ${faith().f}/100` : 'Sans religion', rt: '›', fn: () => { UI.cat = 'foi'; pushSheet(viewActs); } }); } catch (e) { } return v; })(viewProfile);
