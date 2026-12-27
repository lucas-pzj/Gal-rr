/* ===== GALÈRE v6.09 — le Space opera devient un monde à part entière.
   Que des mondes inventés (la Terre n'est plus qu'une légende) : chaque planète a ses quartiers, ses prénoms et sa monnaie.
   La politique change selon l'ère : la République, puis l'Empire Solaire, puis le chaos. Une histoire datée et l'actualité galactique.
   L'école de la galaxie, l'Académie spatiale et des métiers du futur, à la place des métiers terriens. ===== */
var R39_NEXT = null;
const R39_PLX = {
  lyon: { cur: 'néocrédits', city: ['Tour Zénith', 'Bas-Néon', 'Quartier des Mille Écrans', 'Les Spires', 'Canal-Lumière', 'Haute-Lyrae'],
    m: ['Zane', 'Orel', 'Kyro', 'Dax', 'Lumen', 'Pixel', 'Juno', 'Ravi', 'Neon', 'Axel'], f: ['Neona', 'Lyra', 'Kira', 'Vexa', 'Ilya', 'Zélie', 'Nami', 'Sola', 'Pixie', 'Electra'], l: ['Vantor', 'Kade', 'Lumis', 'Orrin', 'Strax', 'Nexa', 'Varek', 'Holt', 'Zentra'],
    d: 'Une planète-ville où il pleut des publicités. On y paie en néocrédits.' },
  kessar: { cur: 'écailles', city: ['Dune-Rouge', 'Ferraille-Ville', 'Oasis de Tarn', 'Le Grand Bazar', 'Fosse-aux-Épaves'],
    m: ['Tarek', 'Jabo', 'Rusk', 'Kaddo', 'Ombar', 'Zul', 'Sadik', 'Brak'], f: ['Saïra', 'Kesha', 'Nadja', 'Tamsin', 'Rhéa', 'Yazmine', 'Zora', 'Asha'], l: ['Sablerouge', 'Dunn', 'Rakkar', 'Ferhan', 'Krell', 'Osk', 'Tarnas', 'Vulk'],
    d: 'Une planète désertique aux deux soleils, pleine de ferrailleurs. On y paie en écailles de lézard.' },
  thalassa: { cur: 'perles', city: ['Perle-Haute', 'Récif-Bleu', 'Cité des Vagues', 'Port-Corail', 'Les Pontons'],
    m: ['Maro', 'Nérée', 'Kailo', 'Ilan', 'Tidus', 'Océan', 'Marin', 'Loa'], f: ['Marine', 'Naïa', 'Coralie', 'Ondine', 'Thétys', 'Lagune', 'Moana', 'Perle'], l: ['Courant', 'Delamare', 'Abysse', 'Vagueur', 'Salin', 'Kalani', 'Brisant', 'Écume'],
    d: 'Une planète-océan où l\'on vit sur des cités flottantes. On y paie en perles.' },
  brume: { cur: 'jetons', city: ['Galerie 7', 'Puits-Profond', 'Secteur Rouille', 'Le Dôme', 'Niveau Moins-Trente'],
    m: ['Brok', 'Grim', 'Tobin', 'Vask', 'Pell', 'Dorn', 'Kolm', 'Rurik'], f: ['Brenna', 'Tova', 'Mira', 'Gretta', 'Pia', 'Rune', 'Ylva', 'Hild'], l: ['Pioche', 'Basalte', 'Charbon', 'Ferreux', 'Galène', 'Moraine', 'Silex', 'Gravier'],
    d: 'Une station minière accrochée à un astéroïde. On y paie en jetons de la Guilde.' },
  aurelia: { cur: 'soleils', city: ['Cour Impériale', 'Avenue des Soleils', 'Quartier Doré', 'Les Jardins Suspendus', 'Basse-Ville'],
    m: ['Aurélien', 'Cassius', 'Octave', 'Valérian', 'Maximus', 'Solus', 'Tibère', 'Hadrien'], f: ['Aurore', 'Livia', 'Séléné', 'Octavia', 'Valéria', 'Solenne', 'Flavia', 'Junia'], l: ['de Solaris', 'Augustin', 'Valmont', 'd\'Orcéa', 'Imperatore', 'Clair-de-Soleil', 'Doré', 'Lumina'],
    d: 'La capitale dorée de la galaxie, pleine de palais et de gardes. On y paie en soleils d\'or.' }
};
Object.assign(FEM_CUR, { 'écailles': 1, perles: 1 });
Object.assign(CUR_NAME, { 'néocrédits': 'Néocrédits de Lyrae', 'écailles': 'Écailles de Kessar', perles: 'Perles de Thalassa', jetons: 'Jetons de Brume-Noire', soleils: 'Soleils d\'Aurélia' });
const r39Sp = () => !!(S && S.uni === 'space');
/* Le calendrier galactique est découplé de l'horloge interne : chaque vie démarre vers 2120 en interne,
   et S.gOff donne l'An de l'Ère galactique. Les ères durent des siècles. */
var R39_GOFF = null;
function r39Off() { if (R39_GOFF != null) return R39_GOFF; if (S && S.uni === 'space') { if (S.gOff == null) { const y = yearNow(); S.gOff = (y < 2160 ? 350 : y < 2240 ? 1100 : 1900) - y; } return S.gOff; } return 1000; }
function r39GY(y = yearNow()) { return y + r39Off(); }
function r39GLabelYear(y) { if (R39_GOFF != null) return y + R39_GOFF; if (UNI_VIEW === 'space') return y; if (S && S.uni === 'space') return y + r39Off(); return y >= 2100 ? y + 1000 : null; }
const r39E = (g = r39GY()) => g <= 700 ? 1 : g <= 1500 ? 2 : 3;
function r39PlNow() {
  if (R39_NEXT) return R39_NEXT;
  if (UNI_VIEW !== null) return UNI_VIEW === 'space' && typeof draft !== 'undefined' && draft && draft.pl ? draft.pl : null;
  return S && S.uni === 'space' && S.p && S.p.sp ? S.p.sp.pl : null;
}
function r39Intro() { return ['', 'Univers : une galaxie lointaine. Personne ne se souvient d\'où vient l\'humanité, et la Terre n\'est plus qu\'une vieille légende. La République galactique gouverne les mondes depuis son Sénat.', 'Univers : une galaxie lointaine. Personne ne se souvient d\'où vient l\'humanité, et la Terre n\'est plus qu\'une vieille légende. L\'Empire Solaire règne depuis Aurélia. Dans l\'ombre, l\'Alliance de l\'Aube se prépare.', 'Univers : une galaxie lointaine. Personne ne se souvient d\'où vient l\'humanité, et la Terre n\'est plus qu\'une vieille légende. L\'Empire Solaire et l\'Alliance de l\'Aube se font la guerre, et la galaxie part en morceaux.'][r39E()]; }

/* ---------- Planètes : noms, monnaie, quartiers ---------- */
namesFor = (orig => function () { const pl = r39PlNow(); if (pl) { const X = R39_PLX[pl]; return { m: X.m, f: X.f, l: X.l }; } return orig.apply(this, arguments); })(namesFor);
curAt = (orig => function (y, cc) { const r = orig.apply(this, arguments), pl = r39PlNow(); if (pl && (cc == null || cc === 'FR')) return Object.assign({}, r, { u: R39_PLX[pl].cur, sym: '' }); return r; })(curAt);
placeInfo = (orig => function (cc) { const r = orig.apply(this, arguments), pl = r39PlNow(); if (pl && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R33_PL[pl][0], f: '🪐', cities: R39_PLX[pl].city }); return r; })(placeInfo);
econOf = (orig => function (cc) { const r = orig.apply(this, arguments), pl = r39PlNow(); if (pl && (cc == null || cc === 'FR')) return Object.assign({}, r, { n: R33_PL[pl][0], f: '🪐', cities: R39_PLX[pl].city }); return r; })(econOf);
const r39Fix = () => { const p = S.p, s = p && p.sp; if (!s) return; const C = R39_PLX[s.pl].city; if (!C.includes(p.city)) p.city = pick(C); p.dep = null; p.reg = null; };

/* ---------- Naissance ---------- */
const R39_PJ = [
  [['mineur d\'astéroïdes', 'mineuse d\'astéroïdes'], ['recycleur de débris', 'recycleuse de débris'], ['serveur de cantina', 'serveuse de cantina'], ['au chômage', 'au chômage']],
  [['mécanicien de vaisseaux', 'mécanicienne de vaisseaux'], ['agent de sécurité de station', 'agente de sécurité de station'], ['agriculteur hydroponique', 'agricultrice hydroponique'], ['livreur interplanétaire', 'livreuse interplanétaire']],
  [['ingénieur en hyperpropulsion', 'ingénieure en hyperpropulsion'], ['médecin de bord', 'médecin de bord'], ['avocat galactique', 'avocate galactique'], ['terraformeur', 'terraformeuse']],
  [['sénateur', 'sénatrice'], ['banquier galactique', 'banquière galactique'], ['armateur de vaisseaux', 'armatrice de vaisseaux'], ['patron d\'une corporation', 'patronne d\'une corporation']]
];
const R39_WEALTH = ['fauchés, on mange des rations lyophilisées périmées', 'classe moyenne, avec un vieux droïde ménager qui grince', 'plutôt aisés, il y a un vaisseau familial dans le garage', 'blindés, il y a un droïde majordome nommé Bertrand-9'];
parentJob = (orig => function (w, g) { if (r39PlNow()) { const j = pick(R39_PJ[Math.max(0, Math.min(3, w))]); return g === 'F' ? j[1] : j[0]; } return orig.apply(this, arguments); })(parentJob);
newLife = (orig => (o = {}) => {
  const prevUni = S && S.uni, prevDead = S && S.dead, prevSp = S && S.p && S.p.sp;
  const uni = o.uni !== undefined ? o.uni : (typeof draft !== 'undefined' && draft && draft.uni) || (o.parents && prevDead ? prevUni : '') || '';
  if (uni !== 'space') return orig(o);
  r39Patch();
  const pl = o.pl || (!o.parents && typeof draft !== 'undefined' && draft && draft.uni === 'space' && draft.pl) || (o.parents && prevSp ? prevSp.pl : '') || pick(Object.keys(R33_PL));
  const gy = o.parents && S && S.gOff != null ? null : (o.year != null ? o.year : 350);
  const off = gy == null ? S.gOff : gy - 2120;
  o = Object.assign({}, o, { country: 'FR', city: null, dep: null, reg: null, royal: false, noble: false }, gy == null ? {} : { year: 2120 });
  R39_NEXT = pl; R39_GOFF = off; let r;
  try { r = orig(o); } finally { R39_NEXT = null; R39_GOFF = null; }
  S.gOff = off;
  r39Fix();
  if (!o.parents && S.log) for (const x of S.log.flatMap(e => e.l || [])) if (typeof x[0] === 'string' && /^Situation familiale : /.test(x[0])) x[0] = `Situation familiale : ${R39_WEALTH[Math.max(0, Math.min(3, S.p.wealth || 0))]}.`;
  return r;
})(newLife);

/* ---------- Création : la planète natale ---------- */
const r39DraftNames = d => { R39_NEXT = d.pl; try { draftNames(d); } finally { R39_NEXT = null; } d.r39n = 1; };
creatorNobleHtml = (orig => d => {
  let h = d.uni === 'space' ? '' : orig(d);
  if (d.uni === 'space') {
    d.noble = false; d.royal = false;
    if (!d.pl) d.pl = 'lyon';
    h += `<div class="idcard"><div class="head"><span>Planète natale</span><span>${esc(R33_PL[d.pl][0])}</span></div><div class="chips wrap">${Object.keys(R33_PL).map(k => `<button class="chip-btn" data-pl="${k}" aria-pressed="${d.pl === k}">${esc(R33_PL[k][0])}</button>`).join('')}</div><p class="fine" style="margin-top:8px">${esc(R39_PLX[d.pl].d)}</p></div>`;
  }
  return h;
})(creatorNobleHtml);
wireCreatorRoyal = (orig => (d, paint, keep) => {
  orig(d, paint, keep);
  const H = $('screenHost');
  H.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { keep(); d.pl = b.dataset.pl; r39DraftNames(d); paint(); });
  H.querySelectorAll('[data-uni]').forEach(b => b.addEventListener('click', () => {
    if (d.uni === 'space') { if (!d.pl) d.pl = pick(Object.keys(R33_PL)); d.country = 'FR'; r39DraftNames(d); paint(); }
    else if (d.r39n) { d.r39n = 0; draftNames(d); paint(); }
  }));
  if (d.uni === 'space' || d.uni === 'fantasy' || d.uni === 'apo') {
    ['fCountry', 'fCity', 'fReg', 'fDep', 'fCom', 'fComX'].forEach(id => { const el = $(id); if (!el) return; const box = el.closest('.row2') || el.closest('.field'); if (box) box.style.display = 'none'; });
    H.querySelectorAll('p.fine').forEach(x => { if (/commune/.test(x.textContent)) x.style.display = 'none'; });
  }
})(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'space') { d.pl = (old && old.pl) || pick(Object.keys(R33_PL)); d.country = 'FR'; r39DraftNames(d); } return d; })(randomDraft);

/* ---------- Ce qui n'existe pas dans la galaxie ---------- */
const R39_HIDE = new Set(['club', 'tryout', 'emig', 'papiers', 'permis_conduire', 'pol_cour', 'pol_noble', 'pol_carriere', 'timetravel', 'colo_commerce', 'r7_abol', 'tdm', 'pvt', 'trip', 'carnet', 'hotel']);
activityList = (orig => function () { const L = orig.apply(this, arguments); return r39Sp() ? L.filter(a => !R39_HIDE.has(a.id)) : L; })(activityList);
const R39_KEEP = new Set(['reparobot', 'psyrobot', 'dresseuria', 'ethiqueia', 'astro', 'dev', 'data', 'ux', 'pentest', 'gamedev', 'esport', 'streamer', 'influ', 'dj', 'acteur', 'mannequin', 'photo', 'peintre', 'coach', 'community', 'podcast', 'barista', 'teleconseil', 'o_cobaye', 'o_asteroide', 'o_ovni', 'mascotte', 'cadre_corpo', 'trader', 'compta', 'consult']);
function r39Patch() {
  for (const j of JOBS) {
    if (j.r39) continue; j.r39 = 1;
    if (/^sp_/.test(j.id) || R39_KEEP.has(j.id)) continue;
    const w = j.where; j.where = w ? () => !r39Sp() && w() : () => !r39Sp();
  }
}
setTimeout(r39Patch, 0);

/* ---------- Métiers de la galaxie ---------- */
JOB_CATS.galaxie = 'Métiers de la galaxie';
JOB_CATS.flotte = 'Flotte et Académie spatiale';
const r39Acad = f => () => r39Sp() && S.p.flags.r39acadOk === f;
JOBS.push(
  J('sp_mineur', 'galaxie', 27000, ['Mineur d\'astéroïdes', 'Mineuse d\'astéroïdes'], { age: 16, minH: 45, where: r39Sp }),
  J('sp_recycl', 'galaxie', 21000, ['Recycleur de débris orbitaux', 'Recycleuse de débris orbitaux'], { age: 16, where: r39Sp }),
  J('sp_cantina', 'galaxie', 19000, ['Serveur de cantina', 'Serveuse de cantina'], { age: 16, where: r39Sp }),
  J('sp_cuisine', 'galaxie', 24000, L([['Commis de cuisine orbitale', 'Commis de cuisine orbitale'], 1], [['Cuisinier orbital', 'Cuisinière orbitale'], 1.4], [['Chef étoilé de la galaxie', 'Cheffe étoilée de la galaxie'], 2.6]), { age: 16, where: r39Sp }),
  J('sp_hydro', 'galaxie', 23000, ['Agriculteur hydroponique', 'Agricultrice hydroponique'], { age: 16, where: r39Sp }),
  J('sp_meca', 'galaxie', 30000, L([['Apprenti mécanicien de vaisseaux', 'Apprentie mécanicienne de vaisseaux'], .8], [['Mécanicien de vaisseaux', 'Mécanicienne de vaisseaux'], 1], [['Chef mécanicien', 'Cheffe mécanicienne'], 1.6]), { age: 16, where: r39Sp }),
  J('sp_livreur', 'galaxie', 25000, ['Livreur interplanétaire', 'Livreuse interplanétaire'], { age: 18, where: r39Sp }),
  J('sp_secu', 'galaxie', 26000, ['Agent de sécurité de station', 'Agente de sécurité de station'], { age: 18, clean: true, where: r39Sp }),
  J('sp_occaz', 'galaxie', 27000, ['Vendeur de vaisseaux d\'occasion', 'Vendeuse de vaisseaux d\'occasion'], { age: 18, where: r39Sp }),
  J('sp_droide', 'galaxie', 26000, ['Coach d\'androïdes', 'Coach d\'androïdes'], { age: 20, deg: 2, where: r39Sp }),
  J('sp_holo', 'galaxie', 30000, L([['Holo-journaliste', 'Holo-journaliste'], 1], [['Rédacteur en chef de l\'Holo-Gazette', 'Rédactrice en chef de l\'Holo-Gazette'], 2]), { age: 21, deg: 3, where: r39Sp }),
  J('sp_terra', 'galaxie', 40000, L([['Terraformeur', 'Terraformeuse'], 1], [['Ingénieur en chef de terraformation', 'Ingénieure en chef de terraformation'], 1.8]), { age: 22, deg: 3, where: r39Sp }),
  J('sp_xeno', 'galaxie', 48000, ['Xénobiologiste', 'Xénobiologiste'], { age: 24, deg: 4, minS: 65, where: r39Sp }),
  J('sp_avocat', 'galaxie', 60000, L([['Avocat galactique', 'Avocate galactique'], 1], [['Ténor du barreau galactique', 'Ténor du barreau galactique'], 2.3]), { age: 24, deg: 4, clean: true, where: r39Sp }),
  J('sp_banque', 'galaxie', 58000, L([['Banquier galactique', 'Banquière galactique'], 1], [['Directeur de la Banque des Mondes', 'Directrice de la Banque des Mondes'], 2.5]), { age: 23, deg: 4, where: r39Sp }),
  J('sp_diplo', 'galaxie', 55000, L([['Attaché diplomatique', 'Attachée diplomatique'], .8], [['Diplomate interplanétaire', 'Diplomate interplanétaire'], 1], [['Ambassadeur galactique', 'Ambassadrice galactique'], 2]), { age: 24, deg: 4, where: r39Sp }),
  J('sp_medbord', 'galaxie', 62000, L([['Médecin de bord', 'Médecin de bord'], 1], [['Chef médecin de la flotte', 'Cheffe médecin de la flotte'], 2]), { age: 26, deg: 5, where: r39Sp }),
  J('sp_prof', 'galaxie', 36000, ['Instructeur à l\'Académie spatiale', 'Instructrice à l\'Académie spatiale'], { age: 24, deg: 4, where: r39Sp }),
  J('sp_officier', 'flotte', 42000, L([['Enseigne de vaisseau', 'Enseigne de vaisseau'], 1], [['Lieutenant de vaisseau', 'Lieutenante de vaisseau'], 1.4], [['Capitaine de vaisseau', 'Capitaine de vaisseau'], 2], [['Amiral de la flotte', 'Amirale de la flotte'], 3.2]), { age: 21, where: r39Acad('officier') }),
  J('sp_pilote', 'flotte', 45000, L([['Pilote de ligne interplanétaire', 'Pilote de ligne interplanétaire'], 1], [['Commandant de bord', 'Commandante de bord'], 1.7]), { age: 21, where: r39Acad('pilote') }),
  J('sp_ing', 'flotte', 52000, L([['Ingénieur en hyperpropulsion', 'Ingénieure en hyperpropulsion'], 1], [['Directeur des chantiers spatiaux', 'Directrice des chantiers spatiaux'], 2.2]), { age: 21, where: r39Acad('ingenieur') })
);

/* ---------- L'école de la galaxie ---------- */
function r39Stage(st) { if (!r39Sp()) return ''; return { maternelle: 'Crèche orbitale', primaire: 'École stellaire', collège: 'Collège orbital', lycée: 'Lycée stellaire' }[st] || ''; }
eduName = (orig => function (d) { if (r39Sp()) { if (d === 'licence' && S.p.flags.r39acadOk) return 'Diplôme de l\'Académie spatiale'; const n = { cep: 'Brevet stellaire', brevet: 'Brevet stellaire', cap: 'Certificat technique', bac: 'Certificat de fin de cycle', licence: 'Diplôme de l\'Université galactique', master: 'Master galactique', commerce: 'École de commerce interplanétaire', medecine: 'Doctorat de xénomédecine' }[d]; if (n) return n; } return orig.apply(this, arguments); })(eduName);
supName = (orig => function (k) { if (r39Sp()) { const n = { fac: 'l\'Université galactique', master: 'un master galactique', commerce: 'une école de commerce interplanétaire', medecine: 'la xénomédecine', alternance: 'une formation technique' }[k]; if (n) return n; } return orig.apply(this, arguments); })(supName);
schoolYear = (orig => function () { const p = S.p; if (!r39Sp() || (p.school && p.school.stage === 'sup')) return orig.apply(this, arguments); return r39School(); })(schoolYear);
function r39School() {
  const p = S.p, a = p.age, dm = (hid('disc') - 50) / 25; let sc = p.school;
  if (!sc) {
    if (a >= 3 && a < 6) { p.school = { stage: 'maternelle', grades: rnd(45, 80) }; say('Rentrée à la crèche orbitale. Un robot-nounou te chante des berceuses en binaire.', 'n', 'École'); }
    else if (a >= 6 && a < 18 && !p.job && !p.flags.r39acad) { p.school = { stage: a < 11 ? 'primaire' : a < 15 ? 'collège' : 'lycée', grades: rnd(40, 75) }; say(G('Te voilà inscrit à l\'école de ta planète. Uniforme, casier et cantine lyophilisée.', 'Te voilà inscrite à l\'école de ta planète. Uniforme, casier et cantine lyophilisée.'), 'n', 'École'); }
    return;
  }
  if (!['maternelle', 'primaire', 'collège', 'lycée'].includes(sc.stage)) { sc.stage = a < 6 ? 'maternelle' : a < 11 ? 'primaire' : a < 15 ? 'collège' : 'lycée'; sc.grades = sc.grades || 55; }
  sc.grades = clamp(sc.grades + (p.st.smarts - 50) / 12 + rnd(-6, 6) + dm);
  if (a >= 7) p.lit = true;
  if (sc.stage === 'maternelle' && a >= 6) { sc.stage = 'primaire'; say('Première année à l\'école stellaire. On t\'apprend à lire, à compter et à enfiler ta combinaison tout seul.', 'n', 'École'); }
  else if (sc.stage === 'primaire' && a >= 11) { sc.stage = 'collège'; say('Bienvenue au collège orbital : histoire galactique, pilotage de base et langues extraterrestres. Et toujours la même odeur de cantine.', 'n', 'École'); }
  else if (sc.stage === 'collège' && a >= 15) {
    if (sc.grades + p.st.smarts / 3 + rnd(-15, 15) > 48) { if (EDU_RANK[p.degree] < 1) p.degree = 'brevet'; say('Brevet stellaire obtenu. Ta mère l\'a envoyé en holo-message à toute la famille, sur trois planètes.', 'g', 'Diplôme'); }
    else say('Brevet stellaire raté. Tu accuses le décalage horaire entre les planètes. Personne ne te croit.', 'b', 'Diplôme');
    sc.stage = 'lycée'; say('Entrée au lycée stellaire. Tu te prends pour un amiral.', 'n', 'École');
  } else if (sc.stage === 'lycée' && a >= 18) {
    const s = sc.grades * .6 + p.st.smarts * .4 + rnd(-12, 12) + (hid('disc') - 50) / 10; p.flags.bac = s; p.school = null;
    if (s >= 46) { p.degree = EDU_RANK[p.degree] > 2 ? p.degree : 'bac'; fx({ happy: 15 }); say(s > 80 ? 'Certificat de fin de cycle obtenu, mention très bien. Tout ton lycée fait la fête en apesanteur.' : s > 60 ? 'Certificat de fin de cycle obtenu, avec mention. Tout ton lycée fait la fête en apesanteur.' : 'Certificat de fin de cycle obtenu. Tout ton lycée fait la fête en apesanteur.', 'g', 'Diplôme'); }
    else { fx({ happy: -15 }); say('Certificat de fin de cycle raté. Tu as cherché ton nom trois fois sur l\'hologramme des résultats. Il n\'y était pas.', 'b', 'Diplôme'); }
    queue('r39_apres');
  }
}
const r39Sup = (k, ok) => { const r = startSup(k); return r && r[1] !== 'x' ? [ok, 'g'] : r; };
ev({ id: 'r39_apres', title: 'Et maintenant ?', keep: true, if: r39Sp,
  t: s => s.p.degree === 'bac' || EDU_RANK[s.p.degree] >= 2 ? 'Le lycée stellaire, c\'est fini. La galaxie entière s\'ouvre à toi. Enfin, une partie. La moins chère.' : 'Sans ton certificat, beaucoup de portes se ferment. Mais dans la galaxie, il y a toujours une écoutille ouverte quelque part.',
  c: [['Passer le concours de l\'Académie spatiale', () => { queue('r39_acad'); return ['', 'q']; }, s => EDU_RANK[s.p.degree] >= 2 && !s.p.flags.r39acadT],
    ['Entrer à l\'Université galactique', () => r39Sup('fac', 'Tu entres à l\'Université galactique. Les amphis flottent en orbite, et les profs donnent cours en hologramme depuis leur canapé.'), s => EDU_RANK[s.p.degree] >= 2],
    ['Étudier la xénomédecine', () => r39Sup('medecine', 'Tu commences la xénomédecine. Neuf ans pour apprendre à soigner des espèces qui ont parfois trois cœurs. Ou aucun.'), s => EDU_RANK[s.p.degree] >= 2 && s.p.flags.bac > 58],
    ['Une formation technique en alternance', () => r39Sup('alternance', 'Tu commences une formation technique : moitié cours, moitié chantier spatial. Tu rentres le soir couvert d\'huile de réacteur.')],
    ['Chercher un boulot tout de suite', () => ['Tu te lances dans la vie active. La galaxie a besoin de bras. Va voir l\'onglet Taf.', 'n']],
    ['Glander chez tes parents', () => { fx({ happy: 8 }); rels('parent').forEach(r => r.rel = clamp(r.rel - 10)); return ['Tu as décidé de « prendre une année sabbatique interstellaire ». Tu es surtout sur le canapé, devant l\'holovision.', 'n']; }]] });

/* ---------- L'Académie spatiale ---------- */
ev({ id: 'r39_acad', title: 'L\'Académie spatiale', keep: true, if: r39Sp,
  t: () => 'Le concours de l\'Académie spatiale a lieu sur Aurélia. Trois filières, une seule tentative. Des milliers de candidats, quelques centaines de places.',
  c: [['Filière pilote', () => r39Concours('pilote')], ['Filière officier de commandement', () => r39Concours('officier')], ['Filière ingénieur', () => r39Concours('ingenieur')]] });
function r39Concours(f) {
  const p = S.p; p.flags.r39acadT = 1;
  if (chance(Math.min(.85, (p.flags.bac || 50) / 160 + p.st.smarts / 250 + .1))) {
    p.flags.r39acad = { f, left: 3 }; p.school = null; fx({ happy: 15 });
    return [{ pilote: G('Reçu en filière pilote ! On te donne une combinaison, un casque et un simulateur qui sent la sueur de trente promotions.', 'Reçue en filière pilote ! On te donne une combinaison, un casque et un simulateur qui sent la sueur de trente promotions.'), officier: G('Reçu en filière officier ! On te donne un uniforme impeccable et un manuel de commandement de mille deux cents pages.', 'Reçue en filière officier ! On te donne un uniforme impeccable et un manuel de commandement de mille deux cents pages.'), ingenieur: G('Reçu en filière ingénieur ! On te donne une clé à molette gravée à ton nom et l\'accès à l\'atelier des réacteurs.', 'Reçue en filière ingénieur ! On te donne une clé à molette gravée à ton nom et l\'accès à l\'atelier des réacteurs.') }[f], 'big'];
  }
  fx({ happy: -12 }); queue('r39_apres');
  return ['Concours raté. Tu étais à trois places de la liste. Trois. Il reste d\'autres chemins dans la galaxie.', 'b'];
}
const R39_ACV = [
  { t: 'Simulation de combat spatial contre la promotion d\'en face. Le simulateur est si réaliste qu\'il te donne le mal de l\'espace.', c: [['Jouer l\'attaque', .5, 'Tu fonces, tu esquives, tu gagnes. La promo d\'en face te doit une tournée.', 'Tu fonces droit dans un astéroïde virtuel. Le simulateur affiche « PERDU » en très gros.'], ['Jouer la défense', .6, 'Tu tiens la position jusqu\'au bout. L\'instructeur hoche la tête, ce qui chez lui est une ovation.', 'Tu défends si bien que tu oublies d\'attaquer. Match nul, et un instructeur qui soupire.']] },
  { t: 'Inspection surprise de ta chambrée par un amiral à la retraite. Il cherche la poussière avec des gants blancs.', c: [['Tout nettoyer en vitesse', .6, 'Il ne trouve rien. Il en est presque déçu.', 'Il trouve une chaussette sous le lit. Une seule. Corvée de cuisine pendant un mois.'], ['Lui expliquer que c\'est de la poussière d\'étoile', .35, 'Il éclate de rire. Il te met quand même une note, mais une bonne.', 'Il ne rit pas. Pas du tout. Corvée de réacteurs pendant un mois.']] },
  { t: 'Premier vol en solo. On te confie une navette d\'entraînement et une liste de recommandations longue comme le bras.', c: [['Suivre la procédure', .7, 'Décollage, orbite, atterrissage. Parfait. Ton instructeur valide ton vol sans un mot.', 'Tu oublies une étape de la procédure. La navette te le rappelle avec une alarme très forte.'], ['Tenter une figure', .4, 'Tu fais une boucle parfaite autour de la lune d\'entraînement. Toute l\'Académie te regarde. Tu es une légende.', 'Ta figure finit dans le hangar. Pas sur la piste : dans le hangar. Tu le repeindras.']] }
];
ev({ id: 'r39_acadev', title: 'À l\'Académie', keep: true, if: s => r39Sp() && !!s.p.flags.r39acad,
  init: () => ({ i: rnd(0, R39_ACV.length - 1) }),
  t: (s, c) => R39_ACV[c.i].t,
  c: [0, 1].map(k => [(s, c) => R39_ACV[c.i].c[k][0], (s, c) => { const ch = R39_ACV[c.i].c[k]; if (chance(ch[1] + S.p.st.smarts / 400)) { fx({ happy: 4, smarts: 2 }); return [ch[2], 'g']; } fx({ happy: -3 }); return [ch[3], 'b']; }]) });
powerRole = (orig => () => { const p = S.p; if (r39Sp() && p.flags.r39acad && !p.job) return G('Élève de l\'Académie spatiale', 'Élève de l\'Académie spatiale'); return orig(); })(powerRole);

/* ---------- La politique selon l'ère ---------- */
function r39Ladder(k) {
  const E = r39E();
  if (k === 'senat') return [null, [['Délégué de colonie', 'Déléguée de colonie'], ['Sénateur de la République', 'Sénatrice de la République'], ['Sénateur influent', 'Sénatrice influente'], ['Président du Sénat', 'Présidente du Sénat'], ['Chancelier de la République', 'Chancelière de la République']],
    [['Délégué planétaire', 'Déléguée planétaire'], ['Sénateur impérial', 'Sénatrice impériale'], ['Conseiller de l\'Empereur', 'Conseillère de l\'Empereur'], ['Grand Vizir de l\'Empire', 'Grande Vizir de l\'Empire'], ['Régent de l\'Empire', 'Régente de l\'Empire']],
    [['Chef de milice', 'Cheffe de milice'], ['Seigneur de guerre', 'Dame de guerre'], ['Gouverneur de secteur', 'Gouverneure de secteur'], ['Régent des mondes libres', 'Régente des mondes libres'], ['Maître de la galaxie', 'Maîtresse de la galaxie']]][E];
  if (E === 1 && k === 'pE') return [['Cadet de la République', 'Cadette de la République'], ['Pilote de la République', 'Pilote de la République'], ['Lieutenant de la République', 'Lieutenante de la République'], ['Commandant de la République', 'Commandante de la République'], ['Amiral de la République', 'Amirale de la République']];
  if (E === 1 && k === 'pA') return [['Recrue des milices de l\'Aube', 'Recrue des milices de l\'Aube'], ['Milicien de l\'Aube', 'Milicienne de l\'Aube'], ['Sergent des milices', 'Sergente des milices'], ['Capitaine des milices', 'Capitaine des milices'], ['Général des milices de l\'Aube', 'Générale des milices de l\'Aube']];
  return null;
}
EV.r33_voie.c[1][0] = () => r39E() === 1 ? 'Pilote de la flotte de la République' : 'Pilote de l\'Empire Solaire';
EV.r33_voie.c[2][0] = () => r39E() === 1 ? 'Pilote des milices de l\'Aube' : 'Pilote de l\'Alliance de l\'Aube';
r33Pilote = (orig => side => { const r = orig(side); if (r39E() === 1) r[0] = side === 'empire' ? 'Tu t\'engages dans la flotte de la République. Uniforme bleu, discipline de fer, et des réunions de commission très longues.' : 'Tu rejoins les milices de l\'Aube, qui protègent les colonies lointaines quand la République les oublie. Vaisseaux rafistolés, moral d\'acier.'; return r; })(r33Pilote);
r33Menu = (orig => () => { const L = orig(); if (r39E() === 1) L.forEach(it => { if (it.n === 'Déserter pour l\'Alliance') it.n = 'Déserter pour les milices de l\'Aube'; else if (it.n === 'Trahir pour l\'Empire') it.n = 'Rejoindre la flotte de la République'; }); return L; })(r33Menu);
const R39_HIST = [
  [1, 'Fondation de la République galactique. Lyrae, Kessar, Thalassa, Brume-Noire et Aurélia signent la Charte des Mondes.'],
  [64, 'Premier saut en hyperespace réussi par un cargo civil. Le pilote arrive avec trois jours d\'avance et trois semaines de migraine.'],
  [180, 'La Guilde minière de Brume-Noire obtient un siège au Sénat. Les sénateurs découvrent le lobbying à coups de lingots.'],
  [390, 'Scandale au Sénat : un tiers des sénateurs étaient payés par la Guilde minière. Le Sénat vote une loi contre la corruption, puis l\'oublie.'],
  [640, 'Crise des colonies : Kessar menace de faire sécession. Le chancelier Varan Ost obtient les pleins pouvoirs « pour six mois ».'],
  [701, 'Les six mois de Varan Ost ne finissent jamais. Il se couronne Empereur Solaire à Aurélia. Le Sénat applaudit, sous la surveillance de la garde.'],
  [860, 'L\'Empire Solaire interdit l\'Ordre des Gardiens de l\'Éther. Les derniers Gardiens se cachent dans les coins oubliés de la galaxie.'],
  [1020, 'Inauguration de la Grande Route Impériale, une autoroute hyperspatiale. Le péage coûte un mois de salaire.'],
  [1240, 'Naissance de l\'Alliance de l\'Aube, sur une lune perdue de Thalassa. Elle compte douze membres et un seul vaisseau.'],
  [1390, 'L\'Empereur Varan XII meurt à cent vingt ans. Son fils lui succède. Il est pire.'],
  [1450, 'Premières batailles entre l\'Empire et l\'Alliance de l\'Aube dans la nébuleuse de Vesper.'],
  [1501, 'La Grande Guerre commence. L\'Empire Solaire et l\'Alliance de l\'Aube jettent toutes leurs flottes dans la bataille.'],
  [1700, 'L\'Empire lance la construction du Marteau Solaire, une station capable de détruire une planète entière.'],
  [1860, 'Bataille de Brume-Noire, la plus grande bataille spatiale de l\'histoire. Personne ne la gagne vraiment.'],
  [2050, 'Effondrement de l\'Empire Solaire. Seigneurs de guerre, corporations et pirates se partagent les mondes.'],
  [2240, 'Les corporations de Lyrae créent leur propre armée. Elles l\'appellent le « service client ».']
];
const R39_NEWS = [null,
  ['Infos galactiques : le Sénat débat depuis onze mois d\'une loi sur la taille des antennes paraboliques.', 'Infos galactiques : élections sur Kessar. Le candidat élu promet de l\'eau pour tous. Il ne précise pas quand.', 'Infos galactiques : un sénateur s\'endort pendant un vote. Il vote trois fois quand même.'],
  ['Infos impériales : l\'Empereur annonce une nouvelle taxe sur l\'oxygène. Les planètes pauvres respirent moins.', 'Infos impériales : le Sénat vote à l\'unanimité. Comme toujours. Personne n\'ose voter contre.', 'Infos impériales : une statue de l\'Empereur de quatre cents mètres est inaugurée sur Aurélia. Elle fait de l\'ombre à tout un quartier.'],
  ['Infos de guerre : une flotte entière a disparu dans la nébuleuse de Vesper. Chaque camp accuse l\'autre.', 'Infos de guerre : pénurie de pièces détachées. Les ferrailleurs de Kessar deviennent les gens les plus riches de la galaxie.', 'Infos de guerre : un seigneur de guerre se proclame « roi de trois astéroïdes ». Personne ne conteste.']];
ev({ id: 'r39_politique', title: 'La politique galactique', keep: true, if: r39Sp,
  init: () => ({ e: r39E() }),
  t: (s, c) => ['', 'Élections au Sénat galactique. Ta planète doit choisir entre un sénateur honnête mais ennuyeux, et un sénateur drôle mais corrompu.', 'L\'Empire organise un « grand vote de soutien » à l\'Empereur. Il n\'y a qu\'une seule case sur le bulletin.', 'Un seigneur de guerre prend le contrôle de ton secteur. Ses hommes passent dans chaque maison pour réclamer un impôt de « protection ».'][c.e],
  c: [[(s, c) => ['', 'Voter pour l\'honnête', 'Cocher la case', 'Payer l\'impôt'][c.e], (s, c) => {
      if (c.e === 1) return [chance(.5) ? 'L\'honnête est élu. Il fait des discours de trois heures sur le budget. Mais les routes spatiales sont enfin réparées.' : 'Le drôle gagne quand même. Il fait rire tout le Sénat, puis disparaît avec la caisse.', 'n'];
      if (c.e === 2) return ['Tu coches la case. Un garde te félicite d\'une tape sur l\'épaule. Le résultat est annoncé : 100 % de soutien.', 'n'];
      const m = Math.min(S.p.money, EM(rnd(500, 2000))); fx({ money: -m }); return [`Tu paies ${fmt(m)}. Les hommes du seigneur de guerre repartent. Ils reviendront l'an prochain.`, 'n']; }],
    [(s, c) => ['', 'Voter pour le drôle', 'Rendre un bulletin blanc', 'Résister avec les voisins'][c.e], (s, c) => {
      if (c.e === 1) { fx({ happy: 3 }); return ['Tu votes pour le drôle. Au moins, les débats au Sénat sont devenus regardables.', 'n']; }
      if (c.e === 2) { if (chance(.7)) { fx({ happy: 4 }); return ['Ton bulletin blanc passe inaperçu. Une petite victoire, rien que pour toi.', 'g']; } fx({ happy: -6 }); return ['Ton bulletin blanc est remarqué. Tu reçois une lettre de l\'Empire qui « s\'inquiète de ton manque d\'enthousiasme ».', 'b']; }
      if (chance(.45)) { fx({ happy: 10 }); return ['Ton quartier entier se soulève. Les hommes du seigneur de guerre s\'enfuient. Ce soir, on fait la fête dans les rues.', 'g']; } fx({ health: -rnd(8, 18), happy: -6 }); return ['La résistance tourne mal. Tu t\'en sors avec des bleus, et le seigneur de guerre double l\'impôt.', 'b']; }],
    [(s, c) => ['', 'Ne pas voter', 'Rejoindre l\'Alliance de l\'Aube en secret', 'Fuir sur une autre planète'][c.e], (s, c) => {
      if (c.e === 1) return ['Tu ne votes pas. Le résultat est le même que d\'habitude, et tu as gagné une heure.', 'n'];
      if (c.e === 2) { S.p.flags.r39aube = 1; return ['Un ami te donne une adresse et un mot de passe. Te voilà membre secret de l\'Alliance de l\'Aube. Tu souris un peu trop pendant les discours de l\'Empereur.', 'big']; }
      const s0 = S.p.sp, k = pick(Object.keys(R33_PL).filter(x => x !== s0.pl)); s0.pl = k; r39Fix(); fx({ money: -Math.min(S.p.money, EM(3000)), happy: -4 }); return [`Tu fais tes valises en une nuit et tu pars t'installer sur ${R33_PL[k][0]}. Tout recommencer, loin des seigneurs de guerre.`, 'big']; },
    (s, c) => c.e !== 2 || r39GY() >= 1240]] });

/* ---------- L'année ---------- */
function r39Year() {
  const p = S.p, s = p && p.sp; if (!s || S.dead || !r39Sp()) return;
  r39Fix();
  EV.r33_arrest.title = r39E() === 1 ? 'Contrôle de la République' : 'Contrôle impérial';
  if (p.prison) return;
  const y = r39GY(), E = r39E(y), gal = r33Gal();
  for (const [hy, t] of R39_HIST) if (hy === y && p.age >= 4 && !(hy === 2050 && gal.emp >= 90)) say(t, 'big', 'Histoire');
  if (p.age >= 6 && E === 1 && chance(.25)) say(pickFresh(R39_NEWS[1], 'n39_1'), 'n', 'Actualité');
  else if (p.age >= 6 && chance(.12)) say(pickFresh(R39_NEWS[E], 'n39_' + E), 'n', 'Actualité');
  const A = p.flags.r39acad;
  if (A) {
    A.left--;
    if (A.left <= 0) { p.flags.r39acad = 0; p.flags.r39acadOk = A.f; if (EDU_RANK[p.degree] < 3) p.degree = 'licence'; fx({ happy: 15 }); say({ pilote: G('Diplômé de l\'Académie spatiale, filière pilote. Tu lances ta casquette si haut qu\'elle se met en orbite.', 'Diplômée de l\'Académie spatiale, filière pilote. Tu lances ta casquette si haut qu\'elle se met en orbite.'), officier: G('Diplômé de l\'Académie spatiale, filière officier. Un amiral te serre la main et te dit : « La flotte a besoin de vous. » Tu te sens important.', 'Diplômée de l\'Académie spatiale, filière officier. Un amiral te serre la main et te dit : « La flotte a besoin de vous. » Tu te sens importante.'), ingenieur: G('Diplômé de l\'Académie spatiale, filière ingénieur. Ton projet de fin d\'études, un réacteur de poche, a explosé, mais avec élégance.', 'Diplômée de l\'Académie spatiale, filière ingénieur. Ton projet de fin d\'études, un réacteur de poche, a explosé, mais avec élégance.') }[A.f], 'big', 'Diplôme'); return; }
    if (chance(.6)) { queue('r39_acadev'); return; }
  }
  if (p.age >= 16 && chance(.1)) queue('r39_politique');
}
r33Year = (orig => () => { orig(); r39Year(); })(r33Year);
creatorRoyalHtml = (orig => function (d) { if (d && d.uni === 'space') { d.royal = false; return ''; } return orig.apply(this, arguments); })(creatorRoyalHtml);
