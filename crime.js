/* ===== GALÈRE v3 — justice d'époque, petits délits, milieu, réseau, blanchiment =====
   Les mécaniques sont volontairement abstraites (choix, risques, conséquences) ;
   le réalisme porte sur la justice : peines encourues, procédure et sanctions selon l'époque. */

/* ---------- Chaleur et enquête ---------- */
function crimState() { const p = S.p; return p.crim || (p.crim = { heat: 0, rep: 0, enq: 0, by: '' }); }
function heat(n, by) {
  const c = crimState(); c.heat = clamp(c.heat + n); if (by) c.by = by;
  if (c.heat > 35) c.enq = clamp(c.enq + n * .4);
  return c.heat;
}
const crimeScale = (y = yearNow()) => y < -3000 ? .05 : y < 1800 ? .35 : y < 1914 ? .5 : y < 1960 ? .7 : 1;
function copName(y = yearNow()) {
  const cc = S && S.p ? S.p.country : 'FR';
  if (y >= 1500 && !['FR', 'BE', 'CH', 'LU', 'MC'].includes(cc)) return y < 1800 ? 'la garde' : 'la police';
  return y < -3000 ? 'les chasseurs du clan' : y < -52 ? 'les guerriers du chef' : y < 476 ? 'les vigiles de la cité' : y < 1254 ? 'les sergents du seigneur'
    : y < 1720 ? 'le guet' : y < 1791 ? 'la maréchaussée' : y < 1907 ? 'la gendarmerie' : y < 1964 ? 'la police judiciaire' : 'la police';
}
const gangCops = (y = yearNow()) => S && S.p && S.p.country !== 'FR' ? copName(y) : y >= 1964 ? 'la BRB' : y >= 1907 ? 'les Brigades du Tigre' : copName(y);
const stupCops = (y = yearNow()) => S && S.p && S.p.country !== 'FR' ? 'la brigade des stups' : y >= 2020 ? 'l\'OFAST' : y >= 1953 ? 'l\'OCRTIS' : 'la police';

/* ---------- Qualifications pénales et peines encourues (Code pénal actuel) ---------- */
const QUALIF = {
  'vol simple': 3, 'vol dans un local d\'habitation': 5, 'vol en bande organisée': 15, 'vol à main armée': 20, 'extorsion': 7, 'escroquerie': 5,
  'escroquerie en bande organisée': 10, 'fausse monnaie': 30, 'fraude fiscale': 5, 'blanchiment': 5, 'dégradation': 2, 'piratage informatique': 3,
  'trafic de stupéfiants': 10, 'direction d\'un réseau de trafic': 99, 'corruption': 10, 'corruption sportive': 5, 'évasion': 3, 'insoumission': 1,
  'association de malfaiteurs': 10, 'contrebande': 3, 'désertion': 10, 'insurrection': 20, 'braconnage': 1, 'importation de stupéfiants en bande organisée': 30
};
const maxTxt = q => QUALIF[q] ? (QUALIF[q] >= 99 ? 'la réclusion à perpétuité' : QUALIF[q] < 1 ? `${Math.round(QUALIF[q] * 12)} mois` : `${QUALIF[q]} an${QUALIF[q] > 1 ? 's' : ''}`) : '';

/* ---------- Petits délits en solo ---------- */
const CR = (id, n, d, o) => Object.assign({ id, n, d, age: 12, ch: .6, g: [20, 200], h: 6, y: 1, q: 'vol simple' }, o);
const CRIMES = [
  CR('fire', 'Voler le feu de la tribu voisine', 'Le délit fondateur de l\'humanité', { to: -3001, age: 10, ch: .55, g: [5, 30], h: 10, q: null, ok: ['Tu reviens avec une braise dans un crâne de marmotte. Ton clan te porte en triomphe.'], ko: ['Ils t\'ont vu. Tu as couru très vite, en feu, mais pas comme prévu.'] }),
  CR('meat', 'Chiper la viande du clan voisin', 'Protéines gratuites', { to: -3001, age: 8, ch: .65, g: [5, 25], h: 8, q: null, ok: ['Un cuissot d\'aurochs entier. Le clan mange à sa faim ce soir.'], ko: ['Le chasseur dormait d\'un œil. Il t\'a poursuivi jusqu\'à la rivière.'] }),
  CR('cattle', 'Voler du bétail', 'Une vache, ça se revend toujours', { from: -6000, to: 1789, age: 12, ch: .55, g: [80, 400], h: 10, y: 2, q: 'vol simple', ok: ['Tu repars avec une vache qui ne proteste presque pas.', 'Trois chèvres « trouvées ». Elles te suivent comme des chiens.'], ko: ['La vache a beuglé. Tout le village est sorti avec des fourches.'] }),
  CR('pick', 'Faire les poches', 'Vol à la tire au marché', { from: -3000, age: 10, ch: .65, g: [10, 150], h: 5, q: 'vol simple', ok: ['Une bourse bien remplie, et le propriétaire n\'a rien senti.', 'Tu as récupéré un portefeuille. Il contenait surtout des tickets de caisse.'], ko: ['Ta victime t\'a attrapé le poignet. Elle avait une poigne de forgeron.'] }),
  CR('shop', 'Vol à l\'étalage', 'Le grand classique', { from: 1850, age: 10, ch: .7, g: [10, 120], h: 4, q: 'vol simple', ok: ['Tu es ressorti·e avec un paquet de chips sous le pull. Le vigile regardait son téléphone.', 'Tu as « oublié » de passer en caisse. Un petit frisson, un gros paquet de bonbons.'], ko: ['Le portique a sonné. Tout le magasin s\'est retourné vers toi.'] }),
  CR('poach', 'Braconner sur les terres du seigneur', 'Le gibier appartient au noble', { from: 476, to: 1789, age: 12, ch: .6, g: [30, 150], h: 8, y: 2, q: 'braconnage', ok: ['Un lièvre dodu pour la marmite. Le seigneur n\'en saura rien.'], ko: ['Le garde-chasse t\'a surpris le lièvre à la main.'] }),
  CR('salt', 'Faux-saunage', 'Contrebande de sel pour échapper à la gabelle', { from: 1341, to: 1790, age: 14, ch: .55, g: [100, 600], h: 12, y: 4, q: 'contrebande', ok: ['Ton sac de sel est passé sous le nez des gabelous. Le village te bénit.'], ko: ['Les gabelous t\'attendaient au gué.'] }),
  CR('rob', 'Détrousser un voyageur', 'Brigandage sur la grand-route', { from: -3000, to: 1850, age: 16, ch: .5, g: [150, 1500], h: 16, y: 6, q: 'vol à main armée', ok: ['Le voyageur t\'a tendu sa bourse en tremblant. Tu as même gardé son chapeau.'], ko: ['Le voyageur était un ancien soldat. Il t\'a désarmé·e avec son parapluie.'] }),
  CR('coach', 'Attaquer une diligence', 'Le gros coup de grand chemin', { from: 1650, to: 1860, age: 17, ch: .38, g: [800, 8000], h: 25, y: 10, q: 'vol à main armée', ok: ['La diligence transportait la paie d\'un régiment. On chantera ta ballade dans les tavernes.'], ko: ['Il y avait trois gendarmes à bord. Ils ne dormaient pas.'] }),
  CR('burgle', 'Cambrioler une maison', 'Quand les proprios sont absents', { from: -3000, age: 14, ch: .5, g: [200, 3000], h: 14, y: 3, q: 'vol dans un local d\'habitation', ok: ['Tu repars avec l\'argenterie et un sentiment de culpabilité, mais surtout l\'argenterie.', 'Belle prise. Tu as quand même nourri le chat avant de partir.'], ko: ['Le propriétaire dormait dans le canapé. Il a hurlé, toi aussi.'] }),
  CR('scam', 'Arnaquer un pigeon', 'Escroquerie à l\'ancienne', { from: -3000, age: 15, ch: .55, g: [100, 2500], h: 10, y: 2, q: 'escroquerie', ok: ['Tu lui as vendu une « relique authentique ». C\'était un os de poulet.', 'Ton pigeon t\'a remercié·e en te donnant ses économies. Tu dors mal, mais sur un matelas neuf.'], ko: ['Ton pigeon était l\'oncle d\'un commissaire.'] }),
  CR('fakecoin', 'Fabriquer de la fausse monnaie', 'Puni très sévèrement à toutes les époques', { from: -600, age: 16, ch: .45, g: [500, 5000], h: 20, y: 8, q: 'fausse monnaie', ok: ['Tes pièces passent dans tout le marché. Un peu légères, mais personne ne pèse.'], ko: ['Le changeur a mordu ta pièce. Elle s\'est pliée.'] }),
  CR('car', 'Voler une voiture', 'Pour la balade, ou la revendre', { from: 1905, age: 14, ch: .45, g: [300, 4000], h: 14, y: 2, q: 'vol simple', ok: ['Tu as fait un tour de périph. La voiture est garée devant chez toi, et c\'est un problème.'], ko: ['Il y avait un traceur dedans. La police était là avant toi.'] }),
  CR('tag', 'Taguer un mur', 'Art de rue ou vandalisme', { from: 1970, age: 11, ch: .8, g: [0, 0], h: 3, y: .2, q: 'dégradation', ok: ['Ton blaze sur le pont de l\'autoroute. Un chef-d\'œuvre visible à 130 km/h.'], ko: ['Pris·e la bombe à la main par une patrouille.'] }),
  CR('insur', 'Escroquerie à l\'assurance', 'Le faux sinistre', { from: 1900, age: 18, ch: .5, g: [1000, 12000], h: 12, y: 2, q: 'escroquerie', ok: ['L\'expert a avalé ton histoire de télé « tombée toute seule ». Chèque reçu.'], ko: ['L\'expert a vu ta télé « volée » sur ta story de la veille.'] }),
  CR('tax', 'Frauder le fisc', 'Oublier quelques lignes', { from: 1914, age: 18, ch: .55, g: [1000, 20000], h: 10, y: 2, q: 'fraude fiscale', ok: ['Tu as déclaré ton chien comme personne à charge. Ça passe.', 'Quelques revenus « oubliés ». Le fisc a d\'autres chats à fouetter, pour l\'instant.'], ko: ['Contrôle fiscal. L\'inspecteur avait un surligneur et beaucoup de temps libre.'] }),
  CR('hack', 'Pirater le site de ton lycée', 'Changer tes notes, en théorie', { from: 2000, age: 13, ch: .35, g: [0, 0], h: 8, y: .5, q: 'piratage informatique', ok: ['Tu as remplacé la photo du proviseur par un hamster. Gloire éternelle au lycée.'], ko: ['Tu t\'es connecté·e depuis ta propre box. Le gendarme a souri en arrivant.'] })
];
function crimesOpen() { return CRIMES.filter(c => avail(c)); }
function crime(c) {
  const p = S.p, cs = crimState();
  if (lim('crime', 3)) return ['Tu as déjà assez tenté le diable cette année.', 'x'];
  if (p.age < c.age) return [`Trop jeune, même pour ça. Dès ${c.age} ans.`, 'x'];
  p.crimes++;
  const X = cs.xp || (cs.xp = {}), xp = X[c.id] || 0; X[c.id] = xp + 1;
  const ch = c.ch + (p.st.smarts - 50) / 400 + luck() / 5 + (hid('disc') - 50) / 500 - cs.heat / 400 + Math.min(.15, xp * .025);
  if (chance(ch)) {
    const g = Math.round(rnd(c.g[0], c.g[1]) * crimeScale());
    if (g) { if (g < 600 || yearNow() < 1950) fx({ money: g }); else fx({ dirty: g }); }
    heat(c.h, copName()); cs.rep = clamp(cs.rep + 2);
    fx({ happy: rnd(1, 5) });
    return [`${pick(yearNow() < 1850 && c.okOld ? c.okOld : c.ok)}${g ? ` Butin : ${fmt(g)}${g >= 600 && yearNow() >= 1950 ? ', à écouler chez un receleur' : ''}.` : ''}${xp + 1 === 5 ? ' Tu commences à avoir le coup de main.' : xp + 1 === 15 ? ' Dans le milieu, on parle de toi comme d\'un·e spécialiste.' : ''}`, 'g'];
  }
  heat(c.h * 1.5, copName());
  if (chance(.45 + cs.heat / 250)) return arrest(c.y, pick(yearNow() < 1850 && c.koOld ? c.koOld : c.ko), c.q);
  fx({ happy: -4, health: -rnd(0, 6) });
  return [`${pick(yearNow() < 1850 && c.koOld ? c.koOld : c.ko)} Tu t'en sors de justesse.`, 'b'];
}

/* ---------- Arrestation ---------- */
function arrest(y, why, q) {
  const p = S.p, cs = crimState();
  cs.enq = 0; cs.heat = Math.round(cs.heat / 2);
  queue('trial', { y: Math.max(.1, y), why: why || 'Tu es pris·e la main dans le sac', q: q || null, org: !!(p.gang || p.deal) });
  const t = yearNow() < -3000 ? 'Les chasseurs du clan te traînent devant le feu du conseil.' : yearNow() < 1791 ? `${cap1(copName())} te met aux fers.` : yearNow() >= 1959 ? 'Menottes, fourgon, garde à vue.' : `${cap1(copName())} t'embarque.`;
  return [`${why} ${t}`, 'b'];
}
const goToJail = (y, why) => arrest(y, why, 'corruption');

/* ---------- Le procès ---------- */
function courtTxt(c) {
  const p = S.p, y = yearNow(), minor = p.age < 18, big = c.y >= 8;
  if (y < -3000) return 'Le conseil des anciens se réunit autour du feu. Tout le monde te regarde, même le chien.';
  if (y < -52) return 'Les druides se réunissent pour juger ton cas. Le plus vieux caresse sa barbe d\'un air menaçant.';
  if (y < 476) return `Tu comparais devant le tribunal du gouverneur de la province${minor ? ', ton père à tes côtés' : ''}.`;
  if (y < 1791) return `Tu comparais devant ${y < 1190 ? 'la justice du seigneur' : p.city === 'Paris' ? 'le tribunal du Châtelet' : 'le bailli du roi'}. Pas d\'avocat, pas de jury, beaucoup de latin.`;
  if (minor) return y >= 1945 ? 'Tu passes devant le juge des enfants, au tribunal pour enfants.' : 'Tu passes devant le tribunal. On parle de t\'envoyer en maison de correction.';
  if (y < 1959) return big ? 'Ton affaire est renvoyée devant la cour d\'assises. Douze jurés te dévisagent.' : 'Tu passes devant le tribunal correctionnel.';
  return `Garde à vue, puis tu es déféré${G('', 'e')} au parquet. ${big ? (y >= 2023 && c.y < 15 ? 'Procès devant la cour criminelle départementale.' : 'Procès devant la cour d\'assises.') : 'Comparution immédiate devant le tribunal correctionnel.'}`;
}
function reqMonths(c) { const p = S.p, rec = p.record > 0 && yearNow() >= 1810; let m = Math.round(c.y * 12 * (rec ? 1.4 : 1)); if (QUALIF[c.q] && QUALIF[c.q] < 99) m = Math.min(m, QUALIF[c.q] * 12 * (rec ? 2 : 1)); return Math.max(1, m); }
ev({ id: 'trial', title: 'Le procès', keep: true,
  t: (s, c) => {
    const y = yearNow(), m = reqMonths(c), mx = maxTxt(c.q);
    const req = y < 1791 ? `L'accusation réclame un châtiment exemplaire.` : `Le procureur requiert ${ans(Math.max(1, Math.round(m / 12)))}${s.p.age < 18 ? '' : ' d\'emprisonnement'}.`;
    return `${c.why} ${courtTxt(c)} ${req}${mx && y >= 1994 ? ` (Peine encourue pour ${c.q} : ${mx}.)` : ''}${s.p.record && y >= 1810 ? ' Tu es en récidive, ça n\'aide pas.' : ''}`;
  },
  c: [
    ['Procès complet : te battre pied à pied', (s, c) => { queue('court_lawyer', { c, ev: clamp(Math.round(40 + Math.min(40, (c.y || 1) * 2.5) + (s.p.record ? 8 : 0)), 25, 88) }); return ['', 'q']; }, () => yearNow() >= 1791],
    ['Avocat commis d\'office', (s, c) => verdict(c, 1, .08), () => yearNow() >= 1791],
    [() => `Bon avocat (${fmt(5000)})`, (s, c) => { fx({ money: -5000 }); return verdict(c, .75, .18); }, s => yearNow() >= 1791 && s.p.money >= 5000],
    [() => `Ténor du barreau (${fmt(50000)})`, (s, c) => { fx({ money: -50000 }); return verdict(c, .5, .35); }, s => yearNow() >= 1791 && s.p.money >= 50000],
    [() => yearNow() >= 2004 ? 'Plaider coupable (CRPC)' : 'Passer aux aveux', (s, c) => verdict(c, .6, 0), () => yearNow() >= 476],
    [() => yearNow() >= 2004 ? 'Devenir repenti·e' : 'Balancer tes complices', (s, c) => repent(c), (s, c) => c.org && (s.p.gang || s.p.deal)],
    ['Implorer la clémence', (s, c) => verdict(c, .85, .12), () => yearNow() < 1791],
    [() => yearNow() < -3000 ? 'Offrir tes plus belles peaux de bête' : yearNow() < 1000 ? 'Payer la composition (le prix de la faute)' : 'Payer une grosse amende', (s, c) => { const m = Math.round(c.y * 1500 * crimeScale()); fx({ money: -m }); return chance(.7) ? [`Tu paies ${fmt(m)}. L'affaire est réglée, ta bourse aussi.`, 'n'] : verdict(c, .7, 0); }, (s, c) => yearNow() < 1791 && s.p.money >= c.y * 1500 * crimeScale()],
    ['Demander le jugement de Dieu (ordalie)', (s, c) => { if (chance(.45)) return [`Tu portes le fer rouge sur neuf pas. Trois jours plus tard, la plaie est propre : Dieu t'a déclaré${G('', 'e')} innocent${G('', 'e')}. Ou alors le prêtre t'aimait bien.`, 'big']; fx({ health: -10 }); return verdict(c, 1.3, 0); }, () => yearNow() >= 500 && yearNow() < 1216],
    ['Te réfugier dans une église (droit d\'asile)', (s, c) => banish('Tu vis quarante jours dans une église, nourri·e par le curé. Puis tu dois quitter la région pour toujours.'), () => yearNow() >= 476 && yearNow() < 1539],
    ['Fuir dans la forêt', (s, c) => banish('Tu t\'enfuis dans la forêt et tu rejoins une autre vallée. Ton clan ne te reverra jamais.'), () => yearNow() < -3000],
    [() => yearNow() < 1791 ? 'Graisser la patte du juge' : `Corrompre le juge (${fmt(20000)})`, (s, c) => {
      const m = yearNow() < 1791 ? Math.round(3000 * crimeScale()) : 20000; fx({ money: -m });
      if (chance(yearNow() < 1791 ? .5 : .25)) return ['Le juge a « égaré » ton dossier. Affaire classée. La justice, quelle blague.', 'g'];
      c.y *= 1.5; c.q = 'corruption'; return verdict(c, 1, 0);
    }, s => s.p.age >= 18 && s.p.money >= (yearNow() < 1791 ? 3000 * crimeScale() : 20000)]
  ] });
function verdict(c, f, acq) {
  if (chance(acq + luck() / 10)) return [`${G('ACQUITTÉ', 'ACQUITTÉE')} ! ${yearNow() >= 1950 ? 'Le doute profite à l\'accusé. Tu sors libre en faisant coucou aux caméras.' : yearNow() >= 1791 ? 'Le doute profite à l\'accusé. Tu sors libre sous les vivats de la foule.' : 'Faute de preuves, on te relâche. Le juge a l\'air déçu.'}`, 'big'];
  return [sentence(c, f), 'b'];
}
function repent(c) {
  const p = S.p, y = yearNow(), was = p.gang ? p.gang.name : 'ton réseau';
  p.gang = null; p.deal = null; p.flags.balance = y; crimState().rep = 0;
  const t = sentence(c, .35);
  const suf = y >= 2004 ? ' Statut de repenti : protection policière et, à la sortie, une nouvelle identité.' : ' Dans le milieu, on dit maintenant que tu es une balance.';
  return [/^les /i.test(was) ? `Tu racontes tout aux enquêteurs. ${cap1(was)} tombent dans la foulée. ${t}${suf}` : `Tu racontes tout aux enquêteurs. ${cap1(was)} tombe dans la foulée. ${t}${suf}`, 'b'];
}
function banish(t) {
  const p = S.p;
  p.city = otherCity(p.country, p.city); p.record++; p.recordList.push({ y: yearNow(), q: 'bannissement' });
  p.rels.forEach(r => { if (r.alive && r.type !== 'pet') r.rel = clamp(r.rel - 15); });
  if (p.job) { p.job = null; } fx({ happy: -15 });
  return [`${t} Nouvelle vie ${aArt(p.city)}.`, 'b'];
}

/* ---------- La sentence, selon l'époque ---------- */
function sentence(c, f = 1) {
  const p = S.p, y = yearNow(), M = p.gender === 'M';
  let m = Math.max(1, Math.round(reqMonths(c) * f * (.6 + R() * .6)));
  const note = q => { p.record++; p.recordList.push({ y, q: q || c.q || 'délit', m }); };
  const seize = () => { if (!c.org) return ''; const d = p.dirty || 0, n = p.assets.filter(a => a.dirty).length; p.dirty = 0; p.assets = p.assets.filter(a => !a.dirty); return d || n ? ` Saisie des avoirs criminels : ${d ? fmt(d) + ' en liquide' : ''}${d && n ? ' et ' : ''}${n ? n + ' bien' + (n > 1 ? 's' : '') : ''}.` : ''; };
  /* Préhistoire : le clan */
  if (y < -3000) {
    if (m <= 18) { fx({ happy: -8, health: -3 }); return 'Le conseil te condamne à porter le bois et l\'eau pour tout le clan pendant une lune entière. Tes bras ne t\'appartiennent plus.'; }
    return banish('Le conseil te bannit du clan. Seul·e face aux loups et à l\'hiver.')[0];
  }
  /* Gaule celte */
  if (y < -52) {
    if (m <= 24) { const a = Math.round(m * 40 * crimeScale()); fx({ money: -Math.min(Math.max(0, p.money), a), happy: -6 }); return `Les druides t'imposent de payer ${fmt(a)} en bétail et en bijoux à la famille de la victime.`; }
    p.flags.druidBan = 1; note('interdit des druides'); rels('friend').forEach(r => r.rel = clamp(r.rel - 25)); fx({ happy: -18 });
    return 'Les druides te frappent d\'interdit : plus personne n\'a le droit de te parler ni de partager ton repas. Tu es un fantôme vivant.';
  }
  /* Rome */
  if (y < 476) {
    if (m <= 12) { fx({ health: -6, happy: -8 }); note(); return 'Le magistrat te fait fouetter en place publique. Tu marches de travers pendant un mois.'; }
    if (c.y >= 15 && chance(.3)) { die('exécuté·e sur ordre du gouverneur romain, pour l\'exemple.'); return 'La sentence est sans appel.'; }
    note();
    if (M && p.age <= 35 && typeof SP !== 'undefined' && SP.glad && sportOpen('glad')) { newSport('glad', 'formation'); p.sport.club = pick(SP.glad.ludi); return `Condamné ad ludum : on t'envoie dans une école de gladiateurs, le ${p.sport.club}. Ton destin se jouera dans l'arène.`; }
    { const ym1 = jail(Math.max(m, 36), 'mines'); return `Condamné${G('', 'e')} ad metalla : ${ans(ym1)} dans les mines impériales. On dit que personne n'en revient tout à fait.`; }
  }
  /* Moyen Âge et Ancien Régime */
  if (y < 1791) {
    if (c.y >= 15 && chance(.35)) { die(y < 1600 ? 'pendu·e au gibet de la ville, devant une foule qui mangeait des châtaignes.' : 'pendu·e en place publique, un jour de marché.'); return 'La sentence est exécutée à l\'aube.'; }
    note();
    if (m <= 6) { fx({ happy: -12, looks: -2 }); return 'Exposé' + G('', 'e') + ' au pilori un jour de marché. Les passants te jettent des choux pourris et des insultes très créatives.'; }
    if (m <= 18 && chance(.5)) return banish('Tu es banni·e de la ville, avec interdiction d\'y revenir sous peine de pire.')[0];
    if (M && p.age >= 16 && y >= 1443 && y < 1748 && m >= 36) { const g = Math.max(m, 60), yg = jail(g, 'galeres'); return `Condamné aux galères du roi pour ${ans(yg)}. On te rase la tête et on t'enchaîne à un banc de rameur, à Marseille.`; }
    if (M && p.age >= 16 && y >= 1748 && m >= 36) { const g = Math.max(m, 60), yg = jail(g, 'bagne'); return `Condamné au bagne de ${pick(['Toulon', 'Brest', 'Rochefort'])} pour ${ans(yg)}. Boulet au pied et bonnet rouge.`; }
    { const yc = jail(m, 'cachot'); return `${ans(yc)} de cachot. De la paille, un seau, et un rat qui devient ton meilleur ami.`; }
  }
  /* Mineurs (après la Révolution) */
  if (p.age < 13) { rels('parent').forEach(r => r.rel = clamp(r.rel - 10)); fx({ happy: -5 }); return 'Trop jeune pour une peine : le juge te fait la leçon devant tes parents. Tes parents te la refont dans la voiture.'; }
  if (p.age < 18) {
    note();
    if (m <= 18 || p.record <= 1) { fx({ happy: -6 }); return y >= 1945 ? `Mesure éducative : suivi par un éducateur de la ${y >= 1990 ? 'PJJ' : 'Éducation surveillée'} et stage de citoyenneté. Tu dois pointer tous les mercredis.` : 'Le tribunal te confie à tes parents sous surveillance. Ton père a enlevé sa ceinture en rentrant.'; }
    const k = y >= 2002 ? 'cef' : 'correction', mm = Math.min(m, 24), ym2 = jail(mm, k);
    return k === 'cef' ? `Placement en centre éducatif fermé pour ${ans(ym2)}. Des éducateurs, des règles, et des ados qui te testent dès le premier soir.` : `Envoyé${G('', 'e')} en maison de correction pour ${ans(ym2)}. Discipline militaire et soupe tiède.`;
  }
  /* Adultes, de 1791 à aujourd'hui */
  let revoke = '';
  if (p.sursis && y < p.sursis.until) { m += p.sursis.m; revoke = ` Ton sursis précédent est révoqué : +${ans(Math.max(1, Math.round(p.sursis.m / 12)))}.`; p.sursis = null; }
  const first = !p.record; note();
  const seized = seize();
  if (c.y >= 20 && (typeof deathPenOn === 'function' ? deathPenOn(p.country, y) : y < 1981) && chance(.3)) {
    if (y >= 1900 && chance(.5)) { const g = 240; jail(g, y < 1938 && M ? 'bagne' : 'prison'); return `Condamné${G('', 'e')} à mort, puis gracié${G('', 'e')} par le président : la peine est commuée en ${y < 1938 && M ? 'travaux forcés à perpétuité' : 'réclusion à perpétuité'}.${seized}`; }
    die(typeof deathText === 'function' ? deathText(p.country, y) : 'guillotiné·e. La justice de ton époque ne plaisantait pas.'); return 'La sentence est exécutée à l\'aube, dans la cour de la prison.';
  }
  if (first && !revoke && m <= 24 && y >= 1891 && chance(.75)) { p.sursis = { until: y + 5, m }; fx({ happy: -6 }); return `${ans(Math.max(1, Math.round(m / 12)))} avec sursis. Pas de prison, mais pas de bêtise pendant cinq ans, sinon ça tombe.${seized}`; }
  if (m <= 3 && !revoke) { const a = Math.round(m * 600 * crimeScale()); fx({ money: -Math.min(Math.max(0, p.money), a), happy: -4 }); return `Condamné${G('', 'e')} à ${fmt(a)} d'amende. Tu as payé en grimaçant.${seized}`; }
  if (m <= 6 && y >= 1983 && chance(.5) && !revoke) { const h = rnd(70, 300); fx({ happy: -8 }); return `Condamné${G('', 'e')} à ${h} heures de travail d'intérêt général. Tu repeins les bancs du square sous l'œil de tes voisins.${seized}`; }
  if (m <= 12 && y >= 2000 && chance(.6)) { const yb = Math.max(1, Math.round(m / 12)); p.bracelet = yb; fx({ happy: -8 }); return `Peine aménagée : ${ans(yb)} sous bracelet électronique. Couvre-feu à 20 h et une cheville qui bipe.${revoke}${seized}`; }
  const k = M && y >= 1791 && y < 1938 && m >= 60 ? 'bagne' : 'prison', yj = jail(m, k);
  if (k === 'bagne') return `Condamné aux travaux forcés : ${ans(yj)} au bagne de ${y >= 1852 ? 'Guyane' : pick(['Toulon', 'Brest', 'Rochefort'])}.${y >= 1852 ? ' Le bateau met trois semaines. Beaucoup n\'en reviennent pas.' : ''}${revoke}${seized}`;
  return `Condamné${G('', 'e')} à ${ans(yj)} de prison ferme.${y >= 1959 ? ' Mandat de dépôt : tu pars directement en détention.' : ''}${revoke}${seized}`;
}

/* ---------- La détention ---------- */
const JAIL_KIND = {
  prison: { n: 'Prison', lines: ['Tu partages 9 m² avec un type qui parle à son savon.', 'La cantine sert un plat gris non identifié. Bon appétit.', 'Ton matelas a la texture d\'une biscotte.'], hp: 1, die: .002 },
  cef: { n: 'Centre éducatif fermé', lines: ['Atelier cuisine, puis atelier « gestion de la colère ». Tu as jeté une poêle.', 'Ton éducateur croit en toi. C\'est presque pire.'], hp: 0, die: 0 },
  correction: { n: 'Maison de correction', lines: ['Lever au clairon, travail aux champs, coucher au clairon.', 'Le surveillant a une moustache et un sifflet. Il utilise les deux.'], hp: 2, die: .005 },
  cachot: { n: 'Cachot', lines: ['De la paille humide, un seau, et un rat nommé Gaspard.', 'Le geôlier t\'apporte du pain sec. Le mardi, il y a de l\'eau.'], hp: 5, die: .03 },
  galeres: { n: 'Galères du roi', lines: ['Six par banc, enchaînés, à ramer au rythme du sifflet du comite.', 'Tu dors sur ton banc, sous la pluie, au milieu de 300 rameurs.'], hp: 8, die: .06 },
  bagne: { n: 'Bagne', lines: ['Boulet au pied, travaux de force sous un soleil de plomb.', 'Les moustiques, la fièvre et les gardes-chiourme : la sainte trinité du bagne.'], hp: 9, die: .07 },
  mines: { n: 'Mines impériales', lines: ['Tu creuses dans le noir, une lampe à huile à la main.', 'Le contremaître romain compte les esclaves chaque soir. Il en manque toujours un.'], hp: 11, die: .09 }
};
function jail(m, kind = 'prison') {
  const p = S.p, y = Math.max(1, Math.round(m / 12));
  if (p.prison > 0 && p.jailInfo) { p.prison += y; p.jailInfo.total += y; return y; }
  p.prison = y; p.jailInfo = { behav: 50, total: y, served: 0, resp: 0, kind, work: false, study: 0, parole: false, appeal: false };
  if (p.job) { say(`Tu perds ton poste de ${p.job.title}.`, 'b', 'Taf'); p.job = null; }
  p.side = null; p.bracelet = 0; p.flags.fugitive = 0;
  if (p.sport && ['pro', 'formation'].includes(p.sport.stage)) { p.sport.stage = 'free'; p.sport.con = null; say('Ton club résilie ton contrat. Ta carrière sportive est en suspens.', 'b', 'Sport'); }
  if (p.deal) { p.deal = null; say('Ton réseau est démantelé. D\'autres ont déjà repris ta place.', 'b', 'Réseau'); }
  const pt = partner(); if (pt && y > 2 && chance(.4)) { pt.type = 'ex'; say(`${pt.first} ne t'attendra pas. ${ag(pt, 'Il', 'Elle')} te quitte par lettre.`, 'b', 'Amour'); }
  fx({ happy: -20 });
  return y;
}
function release() {
  const p = S.p, J = p.jailInfo || {}, k = J.kind || 'prison', y = yearNow();
  p.jailInfo = null; p.prison = 0; crimState().heat = 10;
  if (p.gang) p.gang.resp = clamp(p.gang.resp + 10);
  const t = { galeres: 'Libéré de la chaîne. Tes mains sont des sabots et ton dos un point d\'interrogation.', bagne: y >= 1854 && y < 1938 ? 'Libéré du bagne. Mais la loi du doublage t\'oblige à rester en Guyane aussi longtemps que ta peine. Tu rentres des années plus tard, méconnaissable.' : 'Libéré du bagne. On t\'a rendu tes habits, ils ne te vont plus.',
    mines: 'Tu sors des mines. La lumière du jour te brûle les yeux.', cachot: 'La porte du cachot s\'ouvre. Tu sens la paille, le rat te regarde partir.', cef: 'Fin du placement. Ton éducateur t\'a serré la main, tu as presque pleuré.', correction: 'Tu sors de la maison de correction. Tu marches au pas sans faire exprès.' }[k]
    || pick(['Tu sors de prison. L\'air libre sent le kebab et la liberté.', 'Libération ! Tu récupères tes affaires dans un sachet plastique.']);
  say(t, 'big', 'Liberté'); fx({ happy: 15 });
}
function jailYear() {
  const p = S.p, J = p.jailInfo; if (!J) return;
  const K = JAIL_KIND[J.kind] || JAIL_KIND.prison;
  if (K.hp) p.st.health = clamp(p.st.health - rnd(0, K.hp) + Math.round((hid('genes') - 50) / 30));
  if (K.die && chance(K.die * (1.3 - hid('genes') / 100 * .6))) { die(J.kind === 'bagne' ? (yearNow() >= 1852 ? 'de la fièvre jaune au bagne de Guyane.' : 'd\'épuisement au bagne.') : J.kind === 'galeres' ? 'à la rame, d\'épuisement, sur une galère du roi.' : J.kind === 'mines' ? 'dans un éboulement au fond des mines impériales.' : J.kind === 'cachot' ? 'd\'une fièvre attrapée dans un cachot humide.' : 'en détention, d\'une crise cardiaque.'); return; }
  if (yearNow() >= 1791 && J.behav > 70 && p.prison > 2 && chance(.4)) { p.prison -= 1; say('Réduction de peine d\'un an pour bonne conduite.', 'g', 'Prison'); }
  J.parole = false; J.appealY = false; J.behav = clamp(J.behav + rnd(-5, 5));
  J.served++;
  if (--p.prison <= 0) release();
}
function jailActions() {
  const p = S.p, J = p.jailInfo || (p.jailInfo = { behav: 50, total: p.prison, served: 0, resp: 0, kind: 'prison' }), k = J.kind || 'prison', y = yearNow();
  const half = J.served >= J.total / 2, modern = ['prison', 'cef', 'correction'].includes(k), old = !modern;
  const L = [];
  if (modern && y >= 1945) L.push({ n: J.work ? 'Arrêter l\'atelier' : 'Bosser à l\'atelier', d: 'Un petit pécule, bonne conduite', run: () => { J.work = !J.work; if (J.work) J.behav = clamp(J.behav + 5); return [J.work ? 'Tu plies des cartons pour une multinationale. Payé au lance-pierre.' : 'Fini l\'atelier. Tes doigts te remercient.', 'n']; } });
  if (old) L.push({ n: k === 'galeres' ? 'Ramer sans broncher' : 'Trimer sans broncher', d: 'Comportement +, santé −', run: () => { if (lim('trime', 2)) return ['Tu es déjà à bout.', 'x']; J.behav = clamp(J.behav + rnd(6, 12)); fx({ health: -2 }); return [k === 'galeres' ? 'Tu rames en cadence. Le comite a rangé son nerf de bœuf. Pour aujourd\'hui.' : 'Tu travailles sans un mot. Le garde t\'a oublié·e, c\'est le but.', 'g']; } });
  L.push({ n: 'Faire profil bas', d: 'Comportement +', run: () => { if (lim('low', 2)) return ['Tu es déjà transparent·e.', 'x']; J.behav = clamp(J.behav + rnd(5, 10)); return [old ? 'Tu baisses les yeux devant les gardes. Ils t\'ont presque souri.' : 'Tu as dit « bonjour surveillant » avec le sourire. Il a eu peur.', 'g']; } });
  if (modern && y >= 1945 && EDU_RANK[p.degree] < 2) L.push({ n: 'Préparer un diplôme', d: `Équivalent bac · ${J.study || 0}/3 sessions`, run: () => {
    if (lim('jstudy', 1)) return ['Une session par période. Le prof vient le mardi.', 'x'];
    J.study = (J.study || 0) + 1; fx({ smarts: 3 }); J.behav = clamp(J.behav + 4);
    if (J.study >= 3) { p.degree = 'bac'; return ['Diplôme obtenu en détention ! Équivalent du bac. Ta mère a pleuré au parloir.', 'big']; }
    return ['Session de cours. Ton codétenu t\'a aidé·e en maths. Il était comptable, avant.', 'g'];
  } });
  if (old && !p.lit && y >= 1600) L.push({ n: 'Apprendre à lire avec l\'aumônier', d: 'Intellect +', run: () => { if (lim('jlit', 1)) return ['L\'aumônier ne passe qu\'une fois par mois.', 'x']; fx({ smarts: 2 }); if (chance(.35)) { p.lit = true; return ['Tu sais lire ! Ton premier livre : la Bible. Ton deuxième : la Bible.', 'big']; } return ['Tu ânonnes l\'alphabet. Tu bloques sur le « q ».', 'g']; } });
  L.push({ n: 'Petit commerce entre détenus', d: 'Argent +, risque de rallonge', run: () => {
    if (lim('cig', 2)) return ['Le marché est saturé.', 'x'];
    J.behav = clamp(J.behav - 10);
    if (chance(.15)) { p.prison += 1; J.total += 1; return ['Fouille surprise. Un an de plus au compteur.', 'b']; }
    fx({ money: Math.round(rnd(50, 400) * crimeScale()) }); return [old ? 'Tu revends ta ration de vin et du tabac. Tu es le banquier du dortoir.' : 'Cigarettes, timbres, café : tu es le buraliste officieux du bâtiment B.', 'g'];
  } });
  L.push({ n: 'Se battre pour le respect', d: 'Respect +, santé −', run: () => {
    if (lim('jfight', 1)) return [k === 'prison' ? 'Le mitard t\'attend si tu recommences.' : 'Les gardes t\'ont à l\'œil.', 'x'];
    J.behav = clamp(J.behav - 15);
    if (chance(.5 + (p.st.health - 50) / 200)) { J.resp = clamp((J.resp || 0) + 15); fx({ happy: 5, health: -5 }); return ['Tu as gagné. Plus personne ne touche à ta gamelle.', 'g']; }
    fx({ health: -15 }); return ['Tu as perdu. Tu donnes ta gamelle tous les jours maintenant.', 'b'];
  } });
  if (y >= 1885 && modern) L.push({ n: 'Demander une libération conditionnelle', d: half ? `Comportement : ${J.behav}/100` : `Possible après ${ans(Math.ceil(J.total / 2))} purgés`, dis: !half, run: () => {
    if (J.parole) return ['Le juge a déjà dit non cette année.', 'x'];
    J.parole = true;
    if (chance((J.behav - 35) / 70)) { release(); return ['', 'q']; }
    return ['Conditionnelle refusée. Le juge a lu ton dossier en levant un sourcil.', 'b'];
  } });
  if (y < 1791 || old) L.push({ n: y < 1791 ? 'Implorer la grâce du roi' : 'Demander une grâce', d: 'Une chance sur beaucoup', run: () => {
    if (lim('grace', 1)) return ['Ta supplique est déjà sur une pile, quelque part.', 'x'];
    if (chance(.04 + (p.wealth >= 2 ? .1 : 0) + luck() / 10)) { release(); return ['', 'q']; }
    return [pick(['Ta supplique a été lue, puis utilisée pour allumer une cheminée.', 'Aucune réponse. Le roi chassait le cerf.']), 'b'];
  } });
  if (y >= 1791 && modern) L.push({ n: 'Faire appel', d: J.appeal ? 'Déjà tenté' : `Avocat : ${fmt(3000)}`, dis: !!J.appeal, run: () => {
    if (p.money < 3000) return ['Pas les moyens d\'un avocat pour l\'appel.', 'x'];
    fx({ money: -3000 }); J.appeal = true;
    if (chance(.08)) { release(); return [`${G('ACQUITTÉ', 'ACQUITTÉE')} en appel ! Vice de procédure. Tu sors par la grande porte.`, 'big']; }
    if (chance(.3)) { const cut = Math.max(1, Math.round(p.prison * .4)); p.prison = Math.max(1, p.prison - cut); return [`Appel partiel : ta peine est réduite de ${ans(cut)}.`, 'g']; }
    return ['Appel rejeté. Peine confirmée.', 'b'];
  } });
  if (p.lit) L.push({ n: 'Écrire à un proche', d: 'Garder le lien', run: () => {
    const r = pick(rels('parent|sib|lover|spouse|kid|friend')); if (!r) return ['Tu n\'as personne à qui écrire. Tu écris à toi-même.', 'n'];
    if (lim('letter', 2)) return ['Ton stylo est vide.', 'x'];
    r.rel = clamp(r.rel + rnd(5, 12)); fx({ happy: 3 }); return [`Tu as écrit une longue lettre à ${r.first}. ${ag(r, 'Il', 'Elle')} t'a répondu.`, 'g'];
  } });
  return L;
}

/* ---------- Le temps qui passe côté justice ---------- */
function crimeYear() {
  const p = S.p, c = p.crim; if (!c) return;
  c.heat = Math.max(0, c.heat - rnd(6, 14) - (p.gang || p.deal ? 0 : 6));
  c.rep = Math.max(0, c.rep - (p.gang || p.deal ? 0 : 2));
  if (c.heat > 40) c.enq = clamp(c.enq + Math.round(c.heat / 6)); else c.enq = Math.max(0, c.enq - 8);
  if (c.enq >= 100 && !p.prison) { c.enq = 0; queue('raid'); }
  else if (c.enq >= 60 && chance(.3)) say(pick([`Des types en civil fument devant chez toi depuis trois jours. ${cap1(p.deal ? dealCops() : p.gang ? gangCops() : copName())} s'intéresse à toi.`, 'Ton téléphone fait de drôles de bruits quand tu appelles.', 'Un voisin te dit qu\'on a posé des questions sur toi.']), 'b', 'Enquête');
  if ((p.gang || p.deal) && yearNow() >= 1990 && (p.dirty || 0) > 60000 && chance(.12)) queue('audit');
}
function justiceYear() {
  const p = S.p, y = yearNow();
  if (p.sursis && y >= p.sursis.until) { p.sursis = null; say('Cinq ans sans nouvelle condamnation : ton sursis est arrivé à terme, la condamnation est réputée non avenue.', 'g', 'Justice'); }
  if (p.flags.fugitive && !p.prison && chance(.18)) { p.flags.fugitive = 0; const r = arrest(3, `Contrôle de routine : ton nom est dans le fichier des personnes recherchées.`, 'évasion'); say(r[0], 'b', 'Justice'); }
  if (p.flags.balance && !p.prison && y - p.flags.balance < 12 && chance(.06)) { fx({ happy: -8 }); say(pick(['Une voiture a ralenti devant chez toi, puis elle est repartie. Tu as changé de quartier.', 'Une vieille connaissance du milieu t\'a reconnu·e au supermarché. Tu as abandonné ton caddie.']), 'b', 'Repenti'); }
}

/* ---------- Le milieu, selon l'époque ---------- */
const GANG_ERAS = [
  { from: -3000, to: 475, names: ['les Brigands de la forêt d\'Ardenne', 'les Bagaudes', 'la Bande du Pont-de-Pierre'], ranks: ['Recrue', 'Brigand', 'Lieutenant', 'Chef de bande'],
    coups: [['Détrousser un marchand sur la voie romaine', 0, .75, [100, 700], 5, 2, 'vol simple'], ['Piller une villa isolée', 1, .55, [800, 5000], 12, 5, 'vol en bande organisée'], ['Attaquer un convoi de l\'impôt', 2, .35, [5000, 40000], 25, 12, 'vol à main armée']] },
  { from: 476, to: 1609, names: ['les Coquillards', 'les Écorcheurs', 'les Routiers de la Grande Compagnie', 'la Confrérie de la Coquille'], ranks: ['Gueux', 'Coupe-bourse', 'Compagnon', 'Capitaine de bande'],
    coups: [['Couper des bourses à la foire', 0, .75, [50, 400], 5, 2, 'vol simple'], ['Rançonner un village', 1, .55, [600, 4000], 12, 5, 'extorsion'], ['Détrousser des marchands sur la route des foires', 2, .4, [3000, 25000], 22, 10, 'vol à main armée']] },
  { from: 1610, to: 1814, names: ['la Cour des miracles', 'la bande à Cartouche', 'la bande à Mandrin', 'les Chauffeurs de la Beauce'], ranks: ['Apprenti', 'Tire-laine', 'Lieutenant', 'Roi de Thunes'],
    coups: [['Faire les poches aux badauds du Pont-Neuf', 0, .75, [50, 400], 5, 2, 'vol simple'], ['Contrebande de tabac et de sel', 1, .55, [800, 6000], 12, 5, 'contrebande'], ['Attaquer une diligence', 2, .38, [4000, 30000], 24, 12, 'vol à main armée']] },
  { from: 1815, to: 1945, names: ['les Apaches de Belleville', 'les Cœurs d\'Acier de la Villette', 'les Loups de la Butte', 'la bande des Gobelins'], ranks: ['Mouflet', 'Apache', 'Caïd', 'Grand chef'],
    coups: [['Faire les poches des bourgeois au bal', 0, .75, [50, 500], 5, 2, 'vol simple'], ['Racketter les bals musette', 1, .55, [800, 6000], 12, 5, 'extorsion'], ['Casse d\'une bijouterie des Grands Boulevards', 2, .38, [5000, 40000], 24, 10, 'vol en bande organisée']] },
  { from: 1946, to: 1989, names: ['la bande du Vieux-Port', 'les Tontons de Pigalle', 'le gang des Tractions', 'la bande à Dédé la Gâchette'], ranks: ['Petite frappe', 'Homme de main', 'Lieutenant', 'Parrain'],
    coups: [['Tenir une partie de cartes clandestine', 0, .75, [200, 1500], 5, 1, 'association de malfaiteurs'], ['Racket des boîtes de nuit', 1, .55, [2000, 12000], 12, 5, 'extorsion'], ['Braquage de banque', 2, .35, [20000, 200000], 28, 14, 'vol à main armée']] },
  { from: 1990, to: 99999, names: ['la Team Survêt', 'les Requins du Périph', 'le Clan des Trottinettes', 'les Frères Kebab', 'la bande du Bâtiment C'], ranks: ['Petite main', 'Soldat', 'Lieutenant', 'Bras droit', 'Parrain'],
    coups: [['Rendre des « services »', 0, .78, [200, 1200], 5, 1, 'association de malfaiteurs'], ['Vol de scooters à la chaîne', 1, .6, [1500, 8000], 10, 3, 'vol en bande organisée'], ['Arnaque en bande organisée', 2, .5, [5000, 40000], 14, 6, 'escroquerie en bande organisée'], ['Braquer un fourgon blindé', 3, .3, [50000, 400000], 30, 15, 'vol à main armée']] }
];
const GANG_NEED = [0, 25, 50, 75, 92];
const GANG_CUT = [800, 4000, 15000, 50000, 160000];
const gangEra = (y = yearNow()) => GANG_ERAS.find(e => avail(e, y)) || null;
const gangOpen = () => !!gangEra();
function gangRanks() { const E = gangEra() || GANG_ERAS[GANG_ERAS.length - 1]; return E.ranks; }
function gangRank(g = S.p.gang) { const R0 = gangRanks(); return R0[Math.min(g.rank, R0.length - 1)]; }
function joinGang(name) {
  const p = S.p, E = gangEra(); if (!E) return null;
  p.gang = { name: name || pick(E.names), rank: 0, resp: 10 + Math.round(crimState().rep / 4), loyal: 60, terr: 1, y: yearNow() };
  return p.gang;
}
function gangCut() { const g = S.p.gang; if (!g || S.p.prison) return 0; return Math.round(GANG_CUT[Math.min(g.rank, 4)] * crimeScale() * (0.6 + g.terr * .2)); }
function gangYear() {
  const p = S.p, g = p.gang; if (!g) return;
  const R0 = gangRanks(), cs = crimState();
  heat(4 + g.rank * 3, gangCops());
  g.loyal = clamp(g.loyal + rnd(-6, 4));
  if (g.rank < R0.length - 1 && g.resp >= GANG_NEED[g.rank + 1]) {
    g.rank++; g.resp = Math.max(0, g.resp - 15);
    say(`Tu montes en grade dans ${g.name} : te voilà ${R0[g.rank].toLowerCase()}.${g.rank === R0.length - 1 ? ' Tout le monde baise ta bague. Littéralement.' : ''}`, 'big', 'Milieu');
    if (g.rank === R0.length - 1) p.flags.parrain = 1;
  }
  if (g.loyal < 20 && chance(.4)) { queue('gang_doubt'); return; }
  if (chance(.22)) queue('gang_war');
  else if (g.rank < R0.length - 1 && chance(.08)) { say(`Le chef ${deArt(lc1(g.name))} tombe pour une vieille affaire. Les cartes sont rebattues.`, 'n', 'Milieu'); g.resp = clamp(g.resp + 12); }
  cs.rep = clamp(cs.rep + 3);
}
function gangCoup(o) {
  const p = S.p, g = p.gang, [n, rk, ch, gain, h, yy, q] = o;
  if (lim('gang', 3)) return ['Le chef dit que tu en fais trop. Calme-toi.', 'x'];
  if (g.rank < rk) return [`Réservé aux ${gangRanks()[rk].toLowerCase()}s et plus.`, 'x'];
  p.crimes++;
  if (chance(ch + (p.st.smarts - 50) / 400 + luck() / 6 - crimState().heat / 500)) {
    const m = Math.round(rnd(gain[0], gain[1]) * crimeScale());
    fx({ dirty: m, happy: 4 }); g.resp = clamp(g.resp + 4 + rk * 3); g.loyal = clamp(g.loyal + 3); heat(h, gangCops());
    return [`${n} : le coup a réussi. Ta part : ${fmt(m)}. ${pick(['Personne n\'a rien vu.', 'Le chef t\'a tapé sur l\'épaule.', 'On en parle dans le journal du lendemain.'])}`, 'g'];
  }
  heat(h * 1.4, gangCops());
  if (chance(.5)) return arrest(yy, `${n} : le coup a foiré.`, q);
  fx({ health: -rnd(6, 16) }); g.resp = clamp(g.resp - 3);
  return [`${n} : rien ne s'est passé comme prévu. Tu t'en sors, amoché·e.`, 'b'];
}
function gangActions() {
  const p = S.p, g = p.gang, E = gangEra() || GANG_ERAS[GANG_ERAS.length - 1], R0 = gangRanks();
  return E.coups.map(o => ({ n: o[0], d: g.rank < o[1] ? `Dès le grade ${R0[o[1]]}` : `${['Petit risque', 'Risque moyen', 'Gros risque', 'Très gros risque'][o[1]]} · peine encourue : ${maxTxt(o[6]) || 'lourde'}`, dis: g.rank < o[1], run: () => gangCoup(o) })).concat([
    { n: 'Gagner la confiance du chef', d: `Loyauté : ${g.loyal}/100`, run: () => { if (lim('loyal', 1)) return ['Tu as déjà assez cirer les pompes cette année.', 'x']; g.loyal = clamp(g.loyal + rnd(8, 16)); g.resp = clamp(g.resp + 2); return [pick(['Tu as porté ses courses, littéralement.', 'Tu as rappelé l\'anniversaire de sa mère. Il a eu les larmes aux yeux.']), 'g']; } },
    { n: 'Se faire oublier', d: 'La pression retombe un peu', run: () => { if (lim('lowg', 1)) return ['Tu es déjà invisible.', 'x']; const c = crimState(); c.heat = Math.max(0, c.heat - 20); c.enq = Math.max(0, c.enq - 15); g.resp = clamp(g.resp - 4); return ['Tu as passé des mois chez ta grand-mère à faire des puzzles.', 'n']; } },
    { n: 'Quitter le milieu', danger: 1, run: () => { const nm = g.name; p.gang = null; if (chance(.55 + g.loyal / 300)) return [`Tu quittes ${nm}. Ils t'ont souhaité « bonne chance ». Inquiétant.`, 'n']; fx({ health: -25 }); return [`${nm} n'a pas apprécié ton départ. Trois semaines à l'hôpital.`, 'b']; } }
  ]);
}
ev({ id: 'gang_war', title: 'Guerre de territoire', if: s => !!s.p.gang && !s.p.prison,
  init: () => { const E = gangEra(); return { rival: pick(E ? E.names : ['une bande rivale']) }; },
  t: (s, c) => `${c.rival === s.p.gang.name ? 'Une bande rivale' : cap1(c.rival)} veut récupérer votre territoire. Le chef compte sur toi.`,
  c: [
    ['Monter au front', s => { const g = s.p.gang; if (chance(.5 + (s.p.st.health - 50) / 250)) { g.resp = clamp(g.resp + 15); g.terr = Math.min(5, g.terr + 1); heat(15, gangCops()); fx({ happy: 6 }); return ['Victoire. Le territoire s\'agrandit. Le chef t\'a offert une montre trop grande.', 'g']; } if (chance(.4)) return arrest(3, (c => /^les /.test(c) ? `${cap1(c)} sont arrivés au milieu de la bagarre.` : /^le /.test(c) ? `${cap1(c)} est arrivé au milieu de la bagarre.` : `${cap1(c)} est arrivée au milieu de la bagarre.`)(gangCops()), 'association de malfaiteurs'); fx({ health: -25 }); return ['Défaite. Tu t\'es réveillé·e dans une benne.', 'b']; }],
    ['Négocier une trêve', s => { s.p.gang.resp = clamp(s.p.gang.resp - 5); return ['Accord signé sur une serviette en papier. Personne n\'est content.', 'n']; }],
    ['Te planquer chez ta mère', s => { const g = s.p.gang; g.resp = clamp(g.resp - 12); g.loyal = clamp(g.loyal - 10); return ['Tu as passé la guerre sous ta couette. Le milieu t\'appelle « Doudou » maintenant.', 'b']; }]
  ] });
ev({ id: 'gang_doubt', title: 'Soupçons', if: s => !!s.p.gang && !s.p.prison,
  t: s => `Dans ${s.p.gang.name}, on murmure que tu pourrais parler aux flics. Le chef veut te voir. Seul.`,
  c: [
    ['Prouver ta loyauté', s => { const g = s.p.gang; if (chance(.6)) { g.loyal = 60; g.resp = clamp(g.resp + 5); return ['Tu as convaincu le chef. Il t\'a serré dans ses bras un peu trop fort.', 'g']; } fx({ health: -20 }); g.loyal = 40; return ['Il n\'était qu\'à moitié convaincu. Tu as gardé tes dents, presque toutes.', 'b']; }],
    ['Disparaître pour de bon', s => { s.p.gang = null; s.p.city = otherCity(s.p.country, s.p.city); fx({ happy: -10 }); return [`Tu fais ta valise en dix minutes et tu refais ta vie ${aArt(s.p.city)}.`, 'n']; }]
  ] });
ev({ id: 'gang_recruit', a: [13, 32], w: 1, title: 'Une proposition', if: s => gangOpen() && !s.p.gang && !s.p.prison && !s.p.mil && (s.p.record > 0 || s.p.st.happy < 40 || (s.p.wealth === 0 && chance(.4)) || (s.p.crim && s.p.crim.rep > 20)),
  init: () => ({ g: pick(gangEra().names) }),
  t: (s, c) => yearNow() < 1815 ? `Un homme balafré t'aborde à la taverne. Il dit que ${c.g} cherche des gens « dégourdis ».` : `Un grand du quartier te propose de « bosser » pour ${c.g}. Il a une belle voiture et un regard fatigué.`,
  c: [['Accepter', (s, c) => { joinGang(c.g); return [`Tu rejoins ${c.g}, grade ${gangRank().toLowerCase()}. Ta mère ne doit jamais savoir.`, 'big']; }], ['Refuser poliment', () => ['Tu refuses. Il hausse les épaules : « On se reverra. »', 'n']]] });

/* ---------- Le réseau : chaque époque a sa contrebande, chaque réseau sa hiérarchie (version jeu, sans mode d'emploi) ---------- */
const DR = (n, need, cost, inc, h, y, d, o) => Object.assign({ n, need, cost, inc, h, y, d }, o || {});
const DEAL_KINDS = [
  { from: 1680, to: 1789, n: 'Contrebande de tabac', w: 'les ballots', q: 'contrebande', cops: () => 'les gabelous de la Ferme générale', note: 'Le tabac est un monopole de la Ferme générale. Le vendre en douce, c\'est risquer les galères.',
    roles: [DR('Porte-balle', 0, 0, 3000, 5, 1, 'Tu portes des ballots à dos d\'homme par les sentiers de montagne'), DR('Contrebandier', 25, 800, 9000, 8, 3, 'Tu as ta propre clientèle dans les auberges'), DR('Chef de troupe', 55, 6000, 28000, 12, 6, 'Une vingtaine d\'hommes et de mulets sous tes ordres'), DR('Capitaine de contrebande', 85, 30000, 90000, 18, 12, 'On chante tes exploits dans les foires, comme ceux de Mandrin')] },
  { from: 1790, to: 1914, n: 'Contrebande de tabac et d\'allumettes', w: 'la marchandise', q: 'contrebande', cops: () => 'les douaniers', note: 'L\'État a le monopole du tabac et des allumettes. Les douaniers surveillent toutes les frontières.',
    roles: [DR('Passeur', 0, 0, 3500, 5, 1, 'Tu passes la frontière avec des paquets cousus dans ta veste'), DR('Fraudeur', 25, 1000, 10000, 8, 2, 'Tu revends dans les cafés du coin'), DR('Chef de bande', 55, 8000, 32000, 12, 5, 'Tu organises les passages de nuit'), DR('Gros fraudeur', 85, 40000, 100000, 16, 8, 'Tu as des douaniers dans ta poche et un entrepôt à ton nom')] },
  { from: 1915, to: 1939, n: 'Absinthe de contrebande', w: 'les bouteilles', q: 'contrebande', cops: () => 'les agents des contributions indirectes', note: 'L\'absinthe est interdite en France depuis 1915. La « fée verte » se vend sous le comptoir.',
    roles: [DR('Livreur de bouteilles', 0, 0, 4000, 5, 1, 'Tu livres des caisses à vélo dans des cabas de légumes'), DR('Revendeur de bistrot', 25, 1500, 12000, 8, 2, 'Une dizaine de cafés te commandent leur stock'), DR('Patron d\'alambic clandestin', 55, 10000, 40000, 12, 4, 'Tu as un atelier caché au fond d\'une grange'), DR('Roi de la fée verte', 85, 50000, 120000, 16, 6, 'Toute la région boit ton absinthe')] },
  { from: 1940, to: 1949, n: 'Marché noir', w: 'les denrées', q: 'trafic de marché noir', cops: () => 'le contrôle économique', note: 'Rationnement et tickets : le beurre, la viande et le tabac se vendent sous le manteau à prix d\'or.',
    roles: [DR('Revendeur au coin de la rue', 0, 0, 5000, 5, 1, 'Tu vends des œufs et du tabac à la sauvette'), DR('Fournisseur de BOF', 25, 2000, 15000, 8, 2, 'Beurre, œufs, fromages : tu fournis les crémiers en douce'), DR('Trafiquant', 55, 12000, 50000, 12, 4, 'Tu as des camions, des fermes et des entrepôts'), DR('Roi du marché noir', 85, 60000, 160000, 16, 6, 'Tu dînes au Maxim\'s pendant que Paris a faim')] },
  { from: 1950, to: 1969, n: 'Contrebande de cigarettes', w: 'les cartouches', q: 'contrebande', cops: () => 'la douane', note: 'Les cigarettes américaines passent les frontières par cartouches entières.',
    roles: [DR('Porteur', 0, 0, 5000, 5, 1, 'Tu passes des cartouches dans le coffre d\'une Aronde'), DR('Revendeur', 25, 2000, 16000, 8, 2, 'Bars, marchés, sorties d\'usine : tu as tes clients'), DR('Organisateur de passages', 55, 15000, 55000, 12, 4, 'Tu affrètes des bateaux de pêche'), DR('Parrain du tabac', 85, 80000, 180000, 16, 6, 'On parle de toi jusqu\'à Tanger')] },
  { from: 1970, to: 2039, n: 'Trafic de stupéfiants', w: 'la marchandise', q: 'trafic de stupéfiants', cops: () => stupCops(), note: '',
    roles: [DR('Guetteur (« chouf »)', 0, 0, 9000, 5, 1, 'Tu surveilles les entrées de la cité et tu cries quand la police arrive. Payé à la journée'),
      DR('Vendeur (« charbonneur »)', 20, 0, 24000, 8, 2, 'Tu tiens le point de vente sur une chaise de camping, de midi à minuit'),
      DR('Gérant de point', 45, 15000, 80000, 12, 5, 'Tu gères les plannings, les guetteurs, les vendeurs et la caisse du point'),
      DR('Semi-grossiste', 68, 80000, 220000, 15, 8, 'Tu fournis plusieurs points de deal de la ville'),
      DR('Importateur', 86, 300000, 800000, 20, 15, 'Tu fais venir la marchandise par tonnes de l\'étranger', { q: 'importation de stupéfiants en bande organisée' }),
      DR('Tête de réseau', 97, 1000000, 2200000, 25, 20, 'Tu diriges tout depuis une villa à l\'étranger, avec trois téléphones', { q: 'direction d\'un réseau de trafic' })] },
  { from: 2040, to: 99999, n: 'Trafic de « bonheur de synthèse »', w: 'les patchs', q: 'trafic de stupéfiants', cops: () => 'les drones de la brigade numérique', note: 'Les patchs de bonheur chimique sont interdits depuis 2039. Évidemment, ça marche encore mieux.',
    roles: [DR('Coursier à trottinette volante', 0, 0, 10000, 5, 1, 'Tu livres des patchs à la sortie des fermes verticales'), DR('Revendeur de patchs', 20, 0, 26000, 8, 2, 'Tu as ta clientèle sur les réseaux chiffrés'), DR('Gérant de laboratoire clandestin', 45, 20000, 90000, 12, 5, 'Tu loues un sous-sol sans caméra, une rareté'), DR('Baron du bonheur', 80, 300000, 900000, 18, 12, 'Tes patchs sont en vente sur trois continents', { q: 'direction d\'un réseau de trafic' })] }
];
const dealKind = (y = yearNow()) => DEAL_KINDS.find(k => avail(k, y)) || null;
const dealOpen = () => !!dealKind();
const dealRoles = () => (dealKind() || DEAL_KINDS[5]).roles;
const dealRole = (d = S.p.deal) => { const R0 = dealRoles(); return R0[Math.min(d.lvl, R0.length - 1)]; };
const dealCops = () => (dealKind() || DEAL_KINDS[5]).cops();
const isPoint = () => (dealKind() || {}).from === 1970;
function startDeal() { const p = S.p; p.deal = { lvl: 0, rep: 10, crew: 0, y: yearNow(), vert: 0, pts: 1, debt: 0, debtY: 0, nour: 0 }; return p.deal; }
function dealQ(d = S.p.deal) { return dealRole(d).q || (dealKind() || DEAL_KINDS[5]).q; }
const dealWages = d => d.lvl >= 2 ? Math.round(d.crew * 9000 * crimeScale()) : 0;
const dealEst = d => Math.round(dealRole(d).inc * (1 + .35 * ((d.pts || 1) - 1)) * crimeScale());
function dealYear() {
  const p = S.p, d = p.deal; if (!d) return;
  const K = dealKind();
  if (!K) { p.deal = null; say('Ton petit commerce n\'a plus de raison d\'être : ce n\'est plus interdit. Tu te reconvertis.', 'n', 'Réseau'); return; }
  if (d.lvl >= K.roles.length) d.lvl = K.roles.length - 1;
  if (d.y && d.y < K.from) { d.y = yearNow(); say(`Les temps changent : ton réseau se reconvertit. Désormais, ${K.n.toLowerCase()}.`, 'n', 'Réseau'); }
  const L = dealRole(d);
  if (d.vert) { d.vert = 0; heat(-5); say('Tu as passé l\'année au vert. Le business a tourné au ralenti.', 'n', 'Réseau'); return; }
  const gross = Math.round(dealEst(d) * (.6 + R() * .6) * (1 + d.crew * .04) * dlMult(d)), wages = dealWages(d), inc = Math.max(0, gross - wages);
  fx({ dirty: inc }); d.rep = clamp(d.rep + rnd(2, 6));
  heat(Math.max(2, (L.h + (d.pts - 1) * 3) * dlHeatMult(d) - d.crew - (d.flics || 0) * 2), dealCops());
  say(`Le réseau a rapporté ${fmt(inc)} en liquide cette année${wages ? `, après ${fmt(wages)} de « salaires » versés à ton équipe` : ''}.`, 'n', 'Réseau');
  if (d.lvl >= 2 && chance(.12 + crimState().heat / 500)) {
    const loss = Math.round(L.inc * (.15 + R() * .3) * crimeScale() * (d.nour ? .6 : 1));
    if (d.lvl >= 2) { d.debt += loss; d.debtY = d.debtY || yearNow(); }
    say(`Saisie : ${dealCops()} ${dealCops().startsWith('les') ? 'ont' : 'a'} intercepté une partie de ${K.w}. ${d.lvl >= 2 ? `Tu dois maintenant ${fmt(loss)} à tes fournisseurs, qui n'aiment pas attendre.` : ''}`, 'b', 'Réseau');
  }
  if (d.debt > 0 && yearNow() - d.debtY >= 1 && chance(.6)) queue('deal_debt');
  if (chance(.15 + d.lvl * .04)) queue('deal_rival');
  else if (isPoint() && chance(.07)) queue('deal_od');
  else if (d.crew >= 3 && chance(.08)) queue('deal_snitch');
  if (d.lvl >= 3 && isPoint() && chance(.06 + d.pts * .01)) queue('deal_hit');
  if (d.lvl >= 2 && yearNow() >= 2024 && isPoint() && chance(.15)) { heat(8); say('Opération « place nette » dans ton secteur : contrôles partout, ton équipe se fait discrète pendant des semaines.', 'b', 'Réseau'); }
  if (d.lvl >= K.roles.length - 1) p.flags.baron = 1;
  if (p.deal) dealerYear(p.deal);
}
function payDirtyFirst(c) { const p = S.p; if ((p.dirty || 0) >= c) { p.dirty -= c; FX.push(['dirty', -c]); } else { const r = c - (p.dirty || 0); if (p.dirty) FX.push(['dirty', -p.dirty]); p.dirty = 0; fx({ money: -r }); } }
function dealActions() {
  const p = S.p, d = p.deal, L = dealRole(d), R0 = dealRoles(), nx = R0[d.lvl + 1], K = dealKind() || DEAL_KINDS[5], maxCrew = [0, 2, 8, 15, 25, 40][Math.min(5, d.lvl)];
  return [
    { n: 'Faire tourner le business', d: `${L.d}. Plus tu en fais, plus ça chauffe`, run: () => {
      if (lim('dealrun', 2)) return ['Assez pour cette période. Les clients aussi ont une vie.', 'x'];
      p.crimes++;
      if (chance(.05 + crimState().heat / 300 - d.lvl * .005)) return arrest(L.y, pick(['Ton client était un policier en civil.', 'Un contrôle routier au mauvais moment.', 'Une caméra de surveillance que personne n\'avait repérée.']), dealQ(d));
      if (chance(.06)) { fx({ health: -12 }); d.rep = clamp(d.rep - 5); return ['Une bande rivale t\'a dépouillé·e. Recette et dignité envolées.', 'b']; }
      const g = Math.round(dealEst(d) / 4 * (.6 + R() * .8)); fx({ dirty: g }); d.rep = clamp(d.rep + 3); heat(L.h / 2, dealCops());
      return [`Bonne période : ${fmt(g)} en liquide. ${pick(['Ton comptable officieux a tout noté dans un carnet à spirale.', 'Tu as compté les billets trois fois. Il en manquait un, tu as soupçonné tout le monde.', 'Ton équipe commence à te craindre un peu. Tu aimes ça, et ça t\'inquiète.'])}`, 'g'];
    } },
    d.lvl >= 1 ? { n: 'Recruter du monde', d: `Équipe : ${d.crew}/${maxCrew} · ${fmt(2000 * (d.lvl + 1))} de prime d'embauche`, dis: d.crew >= maxCrew, run: () => {
      if (d.crew >= maxCrew) return ['Ton rang ne te permet pas d\'avoir plus de monde.', 'x'];
      const c = 2000 * (d.lvl + 1); if (p.money + (p.dirty || 0) < c) return ['Il faut payer les gens. Personne ne bosse pour des bonbons.', 'x'];
      payDirtyFirst(c);
      d.crew++; return [`Nouvelle recrue : ${pick(['« Le Hibou »', '« Petit Prince »', '« Tonton »', '« La Fouine »', '« Biscotte »', '« Grand Sourire »'])}. Il a l'air fiable. Ils ont tous l'air fiables au début.`, 'n'];
    } } : null,
    d.lvl <= 1 && !d.nour && isPoint() ? { n: 'Servir de nourrice', d: 'Garder la marchandise chez toi contre rémunération. Si ça tombe, c\'est toi qui prends', run: () => {
      d.nour = 1; heat(6, dealCops());
      if (chance(.15)) return arrest(3, 'Perquisition chez toi : tout est sous ton lit.', 'trafic de stupéfiants');
      const g = Math.round(6000 * crimeScale()); fx({ dirty: g, happy: -3 }); return [`Tu stockes des sacs dans ton placard pour ${fmt(g)}. Tu ne dors plus très bien.`, 'n'];
    } } : null,
    d.lvl >= 2 && isPoint() ? { n: 'Ouvrir un nouveau point', d: `Points tenus : ${d.pts} · ${fmt(25000 * d.pts)} · réputation 15`, dis: d.rep < 15, run: () => {
      if (lim('newpt', 1)) return ['Un nouveau point par an, c\'est déjà beaucoup.', 'x'];
      const c = 25000 * d.pts; if (p.money + (p.dirty || 0) < c) return [`Il faut ${fmt(c)} pour t'installer.`, 'x'];
      payDirtyFirst(c); d.rep = clamp(d.rep - 10); heat(10, dealCops());
      if (chance(.3)) { fx({ health: -15 }); return ['L\'équipe qui tenait déjà le coin n\'a pas apprécié. Tu y as laissé l\'argent et deux côtes.', 'b']; }
      d.pts++; return [`Tu tiens maintenant ${d.pts} points. Ton chiffre grimpe, tout comme l'attention des enquêteurs.`, 'g'];
    } } : null,
    d.debt > 0 ? { n: 'Rembourser tes fournisseurs', d: `Dette : ${fmt(d.debt)}`, run: () => {
      const c = Math.min(d.debt, p.money + (p.dirty || 0)); if (c <= 0) return ['Tu n\'as rien pour rembourser.', 'x'];
      payDirtyFirst(c); d.debt -= c; if (d.debt <= 0) { d.debt = 0; d.debtY = 0; return ['Dette remboursée. Tes fournisseurs te sourient à nouveau, c\'est presque pire.', 'g']; }
      return [`Tu verses ${fmt(c)}. Il reste ${fmt(d.debt)}.`, 'n'];
    } } : null,
    nx ? { n: 'Prendre du galon', d: d.rep >= nx.need ? `Devenir ${nx.n.toLowerCase()}${nx.cost ? ` · ${fmt(nx.cost)}` : ''}` : `Réputation requise : ${nx.need} (tu as ${d.rep})`, dis: d.rep < nx.need, run: () => {
      if (p.money + (p.dirty || 0) < nx.cost) return [`Il faut ${fmt(nx.cost)} pour passer à l'échelon supérieur.`, 'x'];
      if (d.debt > 0) return ['Personne ne te fera confiance tant que tu as des dettes.', 'x'];
      payDirtyFirst(nx.cost);
      if (chance(.72)) { d.lvl++; d.rep = clamp(d.rep - 10); return [`Tu montes d'un cran : te voilà ${nx.n.toLowerCase()}. Plus d'argent, plus d'ennemis, et des peines encourues bien plus lourdes.`, 'big']; }
      fx({ health: -20 }); return ['Les anciens propriétaires de la place n\'étaient pas d\'accord. Hôpital.', 'b'];
    } } : null,
    ...dealerActions(d),
    { n: 'Se mettre au vert', d: 'Moins de revenus, la pression retombe', run: () => { if (d.vert) return ['Tu es déjà au vert.', 'x']; d.vert = 1; const c = crimState(); c.heat = Math.max(0, c.heat - 25); c.enq = Math.max(0, c.enq - 20); return [yearNow() >= 1950 ? 'Tu coupes ton téléphone et tu pars « chez un cousin ». Le business tourne au ralenti.' : 'Tu pars « chez un cousin » à la campagne. Le business tourne au ralenti.', 'n']; } },
    { n: 'Raccrocher', danger: 1, run: () => { p.deal = null; fx({ happy: 5 }); if (d.debt > 0) { fx({ health: -20 }); return ['Tu pars avec une dette. Tes fournisseurs sont venus te dire au revoir. Hôpital, puis la paix.', 'b']; } if (d.lvl >= 3 && chance(.3)) { fx({ health: -15 }); return ['On ne quitte pas ce niveau-là si facilement. Tu as eu une explication musclée, puis la paix.', 'b']; } return ['Tu raccroches. Tu te mets au jardinage, pour de vrai cette fois.', 'n']; } }
  ].filter(Boolean);
}
ev({ id: 'deal_rival', title: 'Concurrence', if: s => !!s.p.deal && !s.p.prison,
  t: s => `Une équipe rivale s'installe sur ton secteur. ${s.p.deal.lvl >= 3 ? 'Ils ont des moyens et pas de patience.' : 'Ils sont jeunes et n\'ont peur de rien.'}`,
  c: [
    ['Leur tenir tête', s => { const d = s.p.deal; if (chance(.55)) { d.rep = clamp(d.rep + 10); heat(10, dealCops()); return ['Ils sont partis. Ta réputation grimpe.', 'g']; } fx({ health: -20 }); d.rep = clamp(d.rep - 8); if (d.pts > 1) d.pts--; return ['Ils t\'ont pris une partie du secteur et une dent.', 'b']; }],
    ['Partager le secteur', s => { s.p.deal.rep = clamp(s.p.deal.rep - 8); return ['Vous partagez. Ton équipe te trouve moins impressionnant·e.', 'n']; }],
    ['Les balancer à la police', s => { const d = s.p.deal; d.rep = clamp(d.rep - 15); if (chance(.3)) return arrest(dealRole(d).y, 'Les enquêteurs ont aussi trouvé ton adresse.', dealQ(d)); return ['Tu as balancé tes rivaux. Ironique, mais efficace.', 'n']; }]
  ] });
ev({ id: 'deal_debt', title: 'La dette', if: s => !!s.p.deal && s.p.deal.debt > 0 && !s.p.prison,
  t: s => `Deux types que tu ne connais pas t'attendent en bas de chez toi. Tes fournisseurs veulent leurs ${fmt(s.p.deal.debt)}. Tout de suite.`,
  c: [
    ['Payer tout ce que tu as', s => { const d = s.p.deal, c = Math.min(d.debt, s.p.money + (s.p.dirty || 0)); payDirtyFirst(c); d.debt -= c; if (d.debt <= 0) { d.debt = 0; d.debtY = 0; return ['Tu vides tes planques. Ils comptent, hochent la tête et repartent.', 'n']; } d.debtY = yearNow(); fx({ health: -10 }); return [`Il manque encore ${fmt(d.debt)}. Ils t'ont laissé un « avertissement » sur la joue.`, 'b']; }],
    ['Demander un délai', s => { const d = s.p.deal; if (chance(.4)) { d.debt = Math.round(d.debt * 1.3); d.debtY = yearNow(); return ['Délai accordé. Avec des intérêts que même une banque n\'oserait pas.', 'n']; } fx({ health: -25, happy: -10 }); return ['Ils n\'étaient pas d\'humeur. Tu passes trois semaines à l\'hôpital.', 'b']; }],
    ['Tout plaquer et disparaître', s => { s.p.deal = null; s.p.city = otherCity(s.p.country, s.p.city); fx({ happy: -12 }); return [`Tu pars dans la nuit avec un sac. Nouvelle vie ${aArt(s.p.city)}, en regardant derrière toi pendant des années.`, 'b']; }]
  ] });
ev({ id: 'deal_snitch', title: 'Une balance', if: s => !!s.p.deal && !s.p.prison,
  t: () => 'Un membre de ton équipe se fait arrêter puis relâcher bizarrement vite. Il pose beaucoup de questions depuis.',
  c: [
    ['Dissoudre l\'équipe et repartir de zéro', s => { const d = s.p.deal; d.crew = 0; d.rep = clamp(d.rep - 10); const c = crimState(); c.enq = Math.max(0, c.enq - 30); return ['Tu coupes tous les contacts. Le business repart presque de zéro, mais l\'enquête perd ta trace.', 'n']; }],
    ['L\'écarter sans faire de bruit', s => { const d = s.p.deal; d.crew = Math.max(0, d.crew - 1); crimState().enq = clamp(crimState().enq + 10); return ['Tu le mets sur la touche. Il sait déjà beaucoup de choses.', 'n']; }],
    ['Faire comme si de rien n\'était', s => { crimState().enq = clamp(crimState().enq + 35); return ['Tu fermes les yeux. Quelque part, un enquêteur remplit un dossier à ton nom.', 'b']; }]
  ] });
ev({ id: 'deal_od', title: 'Un client va mal', if: s => !!s.p.deal && !s.p.prison,
  t: () => 'Un client s\'effondre à deux pas du point de vente. Il respire mal. Ton équipe te regarde.',
  c: [
    ['Appeler les secours', s => { heat(10, dealCops()); fx({ happy: 6 }); return ['Les pompiers l\'ont réanimé. Le quartier a vu des gyrophares toute la soirée, mais il est vivant.', 'g']; }],
    ['Partir en courant', s => { if (chance(.3)) { fx({ happy: -25 }); return ['Le lendemain, tu apprends qu\'il est mort. Tu n\'arrives plus à dormir.', 'b']; } fx({ happy: -8 }); return ['Quelqu\'un d\'autre a appelé les secours. Tu ne sauras jamais ce qu\'il est devenu.', 'b']; }]
  ] });
ev({ id: 'deal_hit', title: 'Règlement de comptes', if: s => !!s.p.deal && !s.p.prison,
  t: () => 'Un de tes lieutenants a été visé par des tirs devant chez lui. Le message est clair : quelqu\'un veut ta place.',
  c: [
    ['Renforcer ta sécurité', s => { const c = Math.round(30000 * crimeScale()); payDirtyFirst(Math.min(c, s.p.money + (s.p.dirty || 0))); if (chance(.08)) { die('abattu·e dans un règlement de comptes, au volant de ta voiture, malgré tes gardes du corps.'); return ['…', 'x']; } return ['Voitures blindées, appartements tournants, téléphones jetables. Tu vis comme un fugitif dans ta propre ville.', 'n']; }],
    ['Partir à l\'étranger quelque temps', s => { s.p.deal.vert = 1; heat(-15); fx({ happy: -5 }); return ['Tu pars à l\'étranger « en vacances ». Le réseau tourne sans toi, et sans ta part.', 'n']; }],
    ['Faire comme si de rien n\'était', s => { if (chance(.22)) { die('abattu·e en pleine rue, dans un règlement de comptes entre trafiquants. Tu avais été prévenu·e.'); return ['…', 'x']; } return ['Rien ne se passe. Pour cette fois.', 'n']; }]
  ] });
ev({ id: 'deal_offer', a: [15, 35], w: 1, title: 'Plan foireux', if: s => dealOpen() && !s.p.deal && !s.p.prison && !s.p.mil && (s.p.money < 500 || s.p.record > 0 || s.p.gang),
  init: () => npc(null, 18, 35), t: (s, c) => `${c.first}, une vague connaissance, te propose de « dépanner » dans son petit business : ${dealKind().n.toLowerCase()}. ${dealKind().note || 'Il promet que c\'est sans risque. Ils disent tous ça.'}`,
  c: [['Se lancer', () => { startDeal(); return [`Tu mets le doigt dans l'engrenage, comme ${dealRole().n.toLowerCase()}. Tout se gère depuis l'onglet Carrière.`, 'big']; }], ['Refuser', () => ['Tu refuses. Ta conscience fait un petit high-five.', 'n']]] });

/* ---------- Le gros coup : repérage, équipe, exécution ---------- */
const CASSES = [
  { from: -3000, to: 475, n: 'le trésor du temple', g: [3000, 20000], d: 2, q: 'vol en bande organisée' },
  { from: -52, to: 475, n: 'le convoi de l\'impôt impérial', g: [8000, 40000], d: 3, q: 'vol à main armée' },
  { from: 476, to: 1600, n: 'le trésor de l\'abbaye', g: [4000, 25000], d: 2, q: 'vol en bande organisée' },
  { from: 1000, to: 1700, n: 'le coffre d\'un riche marchand lombard', g: [6000, 30000], d: 2, q: 'vol en bande organisée' },
  { from: 1650, to: 1860, n: 'la diligence de la paie du régiment', g: [8000, 40000], d: 3, q: 'vol à main armée' },
  { from: 1850, n: 'une bijouterie de luxe', g: [20000, 150000], d: 3, q: 'vol en bande organisée' },
  { from: 1900, to: 2010, n: 'une banque de quartier', g: [30000, 250000], d: 4, q: 'vol à main armée' },
  { from: 1950, n: 'un fourgon blindé', g: [100000, 900000], d: 5, q: 'vol à main armée' },
  { from: 1911, n: 'un tableau de maître dans un musée', g: [200000, 2000000], d: 5, q: 'vol en bande organisée' },
  { from: 2035, n: 'un entrepôt de robots de livraison', g: [100000, 600000], d: 4, q: 'vol en bande organisée' }
];
const casseOpen = () => CASSES.filter(c => avail(c));
ev({ id: 'casse', title: 'Le gros coup', keep: true,
  init: () => ({ step: 0, prep: 0, team: 0, opts: shuffle(CASSES.map((x, i) => i).filter(i => avail(CASSES[i]))).slice(0, 3) }),
  t: (s, c) => { const T = c.t != null ? CASSES[c.t] : null;
    if (c.step === 0) return 'Tu rêves d\'un coup qui changerait ta vie. Il faut d\'abord choisir la cible.';
    if (c.step === 1) return `Cible : ${T.n}. Un bon coup, c'est 90 % de préparation. Combien de temps y consacres-tu ?`;
    if (c.step === 2) return 'Il te faut une équipe. Plus elle est pro, plus elle prend une grosse part.';
    return `Le jour J. ${c.prep >= 2 ? 'Tu connais les lieux par cœur.' : 'Tu croises les doigts.'} Comment tu t'y prends ?`; },
  c: [
    ...[0, 1, 2].map(i => [(s, c) => cap1(CASSES[c.opts[i]] ? CASSES[c.opts[i]].n : ''), (s, c) => { c.t = c.opts[i]; c.step = 1; queue('casse', c); return ['', 'q']; }, (s, c) => c.step === 0 && c.opts[i] != null]),
    ['Repérage minutieux pendant des mois', (s, c) => { c.prep = 2; c.step = 2; heat(4, copName()); queue('casse', c); return ['', 'q']; }, (s, c) => c.step === 1],
    ['Un rapide coup d\'œil, ça suffira', (s, c) => { c.prep = 0; c.step = 2; queue('casse', c); return ['', 'q']; }, (s, c) => c.step === 1],
    ['Seul·e, pas de partage', (s, c) => { c.team = 0; c.step = 3; queue('casse', c); return ['', 'q']; }, (s, c) => c.step === 2],
    ['Avec un ami de confiance', (s, c) => { c.team = 1; c.step = 3; queue('casse', c); return ['', 'q']; }, (s, c) => c.step === 2 && rels('friend').length > 0],
    ['Avec des pros du milieu (ils prennent 60 %)', (s, c) => { c.team = 2; c.step = 3; queue('casse', c); return ['', 'q']; }, (s, c) => c.step === 2 && (!!s.p.gang || crimState().rep >= 25)],
    ['En douceur, de nuit', (s, c) => casseGo(c, 0), (s, c) => c.step === 3],
    ['À l\'audace, en plein jour', (s, c) => casseGo(c, 1), (s, c) => c.step === 3],
    ['Renoncer', () => ['Tu as renoncé. Tu racontes ce plan à tes potes au bistrot, en exagérant.', 'n']]
  ] });
function casseGo(c, bold) {
  const p = S.p, T = CASSES[c.t] || CASSES[5], cs = crimState();
  p.crimes++;
  const ch = .5 - T.d * .06 + c.prep * .1 + c.team * .1 + (p.st.smarts - 50) / 300 + luck() / 4 - cs.heat / 400 + (bold ? -.05 : .05);
  heat(10 + T.d * 4, copName());
  if (chance(ch)) {
    const g = Math.round(rnd(T.g[0], T.g[1]) * crimeScale() * (bold ? 1.3 : 1) * [1, .5, .4][c.team]);
    fx({ dirty: g, happy: 10 }); cs.rep = clamp(cs.rep + 8 + T.d * 2); p.fame = clamp(p.fame + (T.d >= 4 ? 4 : 1));
    if (T.d >= 4 && yearNow() >= 1950 && chance(.5)) queue('raid');
    return [`Le coup a marché : ${T.n}. Ta part : ${fmt(g)} en liquide. ${yearNow() >= 1900 ? 'Les journaux parlent d\'un « casse du siècle ».' : 'On raconte ton exploit dans toutes les tavernes.'}${g > cashLimit() ? ' Reste à écouler tout ça sans se faire repérer.' : ''}`, 'big'];
  }
  if (bold && chance(.15)) { if (chance(.25)) { die(`pendant ${T.n.startsWith('le') || T.n.startsWith('la') ? 'l\'attaque contre ' + T.n : 'le casse'}, dans un échange de tirs.`); return ['…', 'x']; } fx({ health: -30 }); }
  if (chance(.65 - c.prep * .1)) return arrest(QUALIF[T.q] ? Math.min(QUALIF[T.q] * .6, 4 + T.d * 2) : 6, `Le coup contre ${T.n} a viré au fiasco.`, T.q);
  fx({ happy: -8 }); return [`Fiasco total : ${T.n}, c'était trop gros. Tu t'enfuis les mains vides.`, 'b'];
}

/* ---------- Descente, contrôle fiscal, blanchiment ---------- */
ev({ id: 'raid', title: 'Descente', keep: true, if: s => !s.p.prison,
  t: s => { const y = yearNow(), p = s.p; return y >= 1959 ? `6 heures du matin. On frappe : « Police, ouvrez ! » ${cap1(p.deal ? dealCops() : p.gang ? gangCops() : copName())} a fini son enquête. Ils sont nombreux et ils ont un bélier.` : y >= 1791 ? `À l'aube, ${copName()} encercle ta maison. On t'a dénoncé${G('', 'e')}.` : 'Des hommes en armes enfoncent ta porte en pleine nuit. Quelqu\'un a parlé.'; },
  c: [
    ['Se rendre sans histoire', s => { const p = s.p, y = p.deal ? dealRole(p.deal).y : p.gang ? 3 + p.gang.rank * 2 : 2; return arrest(y * .85, 'Tu tends les poignets.', p.deal ? dealQ() : p.gang ? 'association de malfaiteurs' : 'vol simple'); }],
    ['Prendre la fuite', s => {
      const p = s.p;
      if (chance(.3 + luck() / 4)) { p.flags.fugitive = 1; const lost = Math.round((p.dirty || 0) * .7); p.dirty = Math.max(0, (p.dirty || 0) - lost); p.deal = null; p.city = otherCity(p.country, p.city); fx({ happy: -10 }); return [`Tu files par la fenêtre de la salle de bains. Tu repars de zéro ${aArt(p.city)}, sous un faux nom. Tu as laissé derrière toi ${fmt(lost)}.`, 'b']; }
      const y = p.deal ? dealRole(p.deal).y : p.gang ? 3 + p.gang.rank * 2 : 2;
      return arrest(y * 1.3, 'Tu as couru trois rues avant d\'être plaqué·e au sol.', p.deal ? dealQ() : 'association de malfaiteurs');
    }]
  ] });
ev({ id: 'audit', title: 'Contrôle fiscal', if: s => !s.p.prison,
  t: s => `Le fisc s'étonne de ton train de vie. ${yearNow() >= 1990 && S.p.country === 'FR' ? 'Un signalement de Tracfin est arrivé sur le bureau d\'un inspecteur très motivé.' : 'Un inspecteur des impôts a des questions.'}`,
  c: [
    ['Tout justifier', s => { if (chance(.35 + (s.p.st.smarts - 50) / 150)) return ['Tu as sorti trois classeurs de factures très créatives. L\'inspecteur est reparti perplexe.', 'g']; return arrest(2, 'Tes justificatifs ne tiennent pas.', 'blanchiment'); }],
    ['Payer le redressement', s => { const p = s.p, a = Math.round(((p.dirty || 0) * .5) + Math.max(0, p.money) * .2); p.dirty = Math.round((p.dirty || 0) * .5); fx({ money: -Math.round(Math.max(0, p.money) * .2) }); heat(-10); return [`Redressement fiscal : ${fmt(a)} envolés. L'inspecteur t'a souhaité une bonne journée.`, 'b']; }]
  ] });
function launderVia(a) {
  const p = S.p, y = yearNow();
  if (lim('launder' + a.id, 1)) return ['Ton comptable dit qu\'une fois par an, c\'est déjà beaucoup.', 'x'];
  const cap = Math.max(1000, Math.round(a.value * .5)), amt = Math.min(p.dirty || 0, cap);
  if (amt <= 0) return ['Tu n\'as pas de liquide à faire passer.', 'x'];
  p.dirty -= amt; FX.push(['dirty', -amt]);
  const kept = Math.round(amt * (.75 + R() * .1)); fx({ money: kept });
  heat(Math.min(25, amt / 15000 + 4), y >= 1990 ? 'Tracfin' : 'le fisc');
  if (y >= 1990 && chance(Math.min(.35, amt / (a.value * 3) + crimState().heat / 300))) queue('audit');
  return [`${a.n} affiche un chiffre d'affaires étonnamment bon cette année. ${fmt(kept)} reviennent sur ton compte, ${fmt(amt - kept)} sont partis en frais.`, 'n'];
}
