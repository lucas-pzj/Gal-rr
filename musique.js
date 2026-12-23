/* ===== GALÈRE v5.28 — la musique, version complète : composer, sortir, remplir des salles, signer, survivre au succès ===== */
/* Une carrière à part, distincte des autres arts. Deux temps séparés — écrire un titre (avec un thème), puis le sortir
   (single ou album) — et autour : une échelle de salles qui va du bar au stade, des moyens de percer propres à chaque époque
   (mécène, TSF, télé, clip MTV, MySpace, TikTok), un vrai business (manager, contrats de label, label perso, merch, pub),
   la vie de groupe (alchimie, ego, split, reformation), des charts et des certifications, et des drames.
   p.music = { g, y0, tal, insp, songs: [{id,n,y,q,th,rel,relY,chart,cert,streams,onAlbum}], albums: [{id,n,y,tracks,chart,cert,units,q}],
     fans, rep, label: {n,kind,sal,roy,reach,until,y0,alb0}, prizes, nid, earned, last, ret, feats, pivotY,
     band: {n,mem:[{first,last,gender,role,mood}],chem,y0} | null, exBand: {n,y}, mgr: {n,kind,cut,boost,y0} | null,
     patron: {n,sal} | null, own: {n,y0,roster:[{n,q}]} | null, scene: [{n,rep}],
     no1, best, units, certs: {Or,Platine,Diamant}, hits: [], shows, bigShow, bigShowN, rank } */
const MUS_ERA = y => y < 1877 ? 'oral' : y < 1950 ? 'sales' : y < 2003 ? 'charts' : 'stream';
const musicPay = () => polPay();
const musicSk = (p = S.p) => p.skills.art_musique || 0;
const musicGenre = (p = S.p) => { musSync(); return MGENRES.find(g => g.id === (p.music && p.music.g)) || MGENRES[0]; };
const MUS_BASE = 3200;
const musK = () => MUS_BASE * musicPay();

/* ---------- Les époques du disque : support, moyen de percer, poids d'un fan dans la billetterie ---------- */
const MUS_PER = [
  { id: 'oral', to: 1499, sup: 'tradition orale', media: 'le bouche-à-oreille', k: 1 },
  { id: 'cour', to: 1876, sup: 'partitions imprimées', media: 'les salons et les gazettes', k: 1 },
  { id: '78t', to: 1948, sup: '78 tours', media: 'la TSF et le music-hall', k: .5 },
  { id: 'vinyle', to: 1981, sup: 'vinyles 45 et 33 tours', media: 'la radio et la télé', k: .15 },
  { id: 'cd', to: 1999, sup: 'CD et cassettes', media: 'les radios FM et les clips', k: .1 },
  { id: 'mp3', to: 2009, sup: 'MP3 (et quelques CD)', media: 'internet', k: .08 },
  { id: 'stream', to: 99999, sup: 'streaming', media: 'les plateformes et les réseaux', k: .06 }
];
const musPer = (y = yearNow()) => MUS_PER.find(e => y <= e.to);
const BAND_OK = ['jongleur', 'jazz', 'yeye', 'rock', 'punk', 'rap', 'electro', 'pop', 'holo', 'chanson'];
const BAND_ROLES = { rock: ['guitariste', 'bassiste', 'batteur', 'claviériste'], punk: ['guitariste', 'bassiste', 'batteur'], rap: ['rappeur', 'beatmaker', 'DJ', 'rappeur'],
  jazz: ['saxophoniste', 'contrebassiste', 'batteur', 'pianiste', 'trompettiste'], electro: ['producteur', 'DJ', 'VJ'], jongleur: ['vielleux', 'tambourinaire', 'acrobate'],
  def: ['guitariste', 'bassiste', 'batteur', 'choriste', 'claviériste'] };
const roleG = (r, g) => g === 'F' ? ({ batteur: 'batteuse', producteur: 'productrice', rappeur: 'rappeuse', tambourinaire: 'tambourinaire', vielleux: 'vielleuse' }[r] || r) : r;

/* ---------- Thèmes de chanson : chacun colle plus ou moins à un style et à une époque ---------- */
const MUS_THEMES = [
  { id: 'amour', n: 'L\'amour', g: { pop: 8, yeye: 9, chanson: 6, troubadour: 10, realiste: 5, cafconc: 4, rock: 3 }, T: ['Je t\'aime à {V}', 'Ma {f}', 'Mon cœur pour {qui}', 'Dis-moi oui', 'Toi et moi sous la pluie', 'Un baiser sur la {f}'] },
  { id: 'rupture', n: 'La rupture', g: { realiste: 10, chanson: 8, pop: 6, rock: 4, rap: 3, jazz: 5 }, T: ['Plus jamais de {f}', 'Sans toi', 'Les {pl} pleurent aussi', 'Adieu {V}', 'Le dernier slow', 'Rends-moi mes disques'] },
  { id: 'fete', n: 'La fête', g: { electro: 10, pop: 7, cafconc: 8, yeye: 6, jongleur: 7, rap: 3 }, M: { 1975: 8, 1983: 0, 2008: 6 }, T: ['Tous à {V}', 'La danse des {pl}', 'Jusqu\'au bout de la nuit', 'Lève les bras', 'Samedi soir à {V}', 'Le {m} qui danse'] },
  { id: 'revolte', n: 'La révolte', g: { punk: 12, rap: 9, rock: 8, chanson: 5, jongleur: 4 }, M: { 1966: 8, 1974: 2, 1977: 8, 1986: 2, 1992: 6 }, T: ['Brûle tout', 'Ni {pl} ni maîtres', 'Contre les {pl}', 'Debout {V}', 'No future à {V}', 'On ne se taira pas'] },
  { id: 'ville', n: 'Ta ville, ton quartier', g: { rap: 11, realiste: 8, chanson: 6, rock: 3 }, T: ['Bendo de {V}', 'Les rues de {V}', 'Zone {n}', '{V} la nuit', 'Mon quartier', 'Tour {n}'] },
  { id: 'ego', n: 'L\'ego-trip', g: { rap: 12, pop: 4, rock: 3, holo: 6 }, T: ['{P} forever', 'Numéro 1', 'Validé par les {pl}', 'Mode {m}', 'Le roi de {V}', 'Trop fort pour vous'] },
  { id: 'nostalgie', n: 'La nostalgie', g: { chanson: 9, realiste: 7, jazz: 6, rock: 4, pop: 4, classique: 5, opera: 4 }, T: ['Quand on avait vingt ans', 'L\'été des {pl}', 'Souvenir de {V}', 'Le temps des {pl}', 'Ma jeunesse', 'La maison de {qui}'] },
  { id: 'engage', n: 'Un message engagé', g: { chanson: 8, rap: 7, rock: 6, punk: 6, jazz: 5, opera: 4 }, M: { 1940: 4, 1946: 0, 1968: 6, 1985: 6, 2019: 6 }, T: ['Lettre au président', 'La terre des {pl}', 'Hymne pour {V}', 'Il faut sauver les {pl}', 'Liberté', 'Le chant des {pl}'] },
  { id: 'grand', n: 'Une grande œuvre savante', g: { classique: 12, opera: 12, virtuose: 10, luth: 8, lyre: 8, jazz: 4 }, T: ['Symphonie n° {n}', 'Requiem pour un {m}', 'Concerto pour {qui}', 'Les {pl}, opéra en trois actes', 'Nocturne de {V}', 'Fantaisie sur un {m}'] }
];
const musTheme = id => MUS_THEMES.find(t => t.id === id) || MUS_THEMES[0];
/* Thème « dans l'air du temps » : le même pour tout le monde une année donnée (déterministe), plus quelques vagues historiques */
function musTrend(y = yearNow()) {
  for (const t of MUS_THEMES) if (t.M) { const ks = Object.keys(t.M).map(Number).filter(k => k <= y).sort((a, b) => b - a); if (ks.length && t.M[ks[0]] >= 6 && y - ks[0] <= 4) return t.id; }
  const pool = MUS_THEMES.filter(t => t.id !== 'grand');
  return pool[((y * 2654435761) >>> 0) % pool.length].id;
}
const musFit = (th, g) => {
  const c = musCustom(g); if (!c) return musTheme(th).g[g] || 0;
  return Math.round(Math.max(...c.par.map(x => musTheme(th).g[x] || 0)) * .8 + ((MUS_MOODS[c.mood] || {}).th === th ? 6 : 0));
};

/* ---------- Préparation (et mise à niveau des vieilles sauvegardes) ---------- */
function musEnsure(m) {
  if (!m || m._v2) return m;
  const d = { band: null, exBand: null, mgr: null, patron: null, own: null, scene: [], no1: 0, best: null, units: 0, certs: { Or: 0, Platine: 0, Diamant: 0 }, hits: [], shows: 0, bigShow: -1, bigShowN: null, rank: null };
  for (const k in d) if (m[k] === undefined) m[k] = d[k];
  if (m.label && !m.label.kind) Object.assign(m.label, { kind: 'indé', roy: .8, reach: 4, y0: m.label.until - 3, alb0: m.albums.length });
  m._v2 = 1; return m;
}
const musRankN = rep => rep < 10 ? G('inconnu', 'inconnue') : rep < 30 ? 'espoir' : rep < 55 ? G('artiste confirmé', 'artiste confirmée') : rep < 80 ? 'star' : 'légende';
const musRankI = rep => rep < 10 ? 0 : rep < 30 ? 1 : rep < 55 ? 2 : rep < 80 ? 3 : 4;
function musWords(s) {
  const p = S.p;
  let t = s.replace(/\{m\}/g, () => pick(AW.m)).replace(/\{pl\}/g, () => pick(AW.pl)).replace(/\{f\}/g, () => pick(AW.f)).replace(/\{F\}/g, () => cap1(pick(AW.f))).replace(/\{obj\}/g, () => pick(AW.obj)).replace(/\{qui\}/g, () => pick(AW.qui))
    .replace(/\{V\}/g, p.city.replace(/ \(.*\)$/, '')).replace(/\{P\}/g, p.first).replace(/\{L\}/g, p.last.replace(/^(von|de|du|des|d') /i, '')).replace(/\{n\}/g, () => rnd(2, 99));
  return t.replace(/\bde (un|une) /g, 'd\'$1 ').replace(/\bde ([AEIOUYÉÈÊ])/g, 'd\'$1').replace(/\bde le /g, 'du ').replace(/\bde les /g, 'des ').replace(/\bau ([aeiouéè])/g, 'à l\'$1');
}
function musicTitleGen(th) {
  const m = S.p.music, L = th ? musTheme(th).T.concat(m.g === 'rap' ? AT.rap : AT.musique) : (m.g === 'rap' ? AT.rap : AT.musique);
  const used = new Set(m.songs.map(s => s.n).concat(m.albums.map(a => a.n)));
  for (let k = 0; k < 10; k++) { const t = musWords(pick(th && k < 6 ? musTheme(th).T : L)); if (!used.has(t)) return t; }
  return `Sans titre ${m.songs.length + 1}`;
}
function bandNameGen(g) {
  const y = yearNow(), L = g === 'rap' ? ['{L} Gang', 'Section {m}', 'Les {pl} du {n}', 'Zone {n} Squad', 'Bendo Mafia'] : g === 'electro' ? ['{F} Machine', 'Les {pl} électriques', '{n} Volts', 'Système {m}'] : g === 'jazz' ? ['Le Quartet du {m}', 'Les {pl} du Hot Club', '{P} et ses {pl}'] : g === 'jongleur' ? ['La Compagnie des {pl}', 'Les Joyeux {pl}'] : ['Les {pl}', 'Les {pl} de {V}', '{F} Noire', 'Les {pl} sauvages', '{n} Degrés', 'Indochine du {m}'.replace(' du {m}', ' {n}')];
  if (y >= 1960 && ['rock', 'punk', 'pop'].includes(g) && chance(.4)) return pick(['The {pl}', 'The Wild {pl}', 'The {F} Band']).replace(/\{pl\}/, cap1(pick(AW.pl))).replace(/\{F\}/, cap1(pick(AW.f)));
  return musWords(pick(L));
}
function musScene() {
  const m = S.p.music;
  while (m.scene.length < 6) { const x = npc(null, 18, 45); m.scene.push({ n: `${x.first} ${x.last}`, rep: rnd(10, 90) }); }
  return m.scene;
}
const musicUnitW = y => { const e = musPer(y).id; return ['stream'].includes(e) ? 'streams' : e === 'oral' || e === 'cour' ? 'auditeurs' : 'ventes'; };

/* ---------- Démarrer : seul·e ou en groupe ---------- */
function musicStart(g, band) {
  const p = S.p, y = yearNow();
  if (p.music && !p.music.ret) return ['Tu as déjà une carrière musicale.', 'x'];
  if (p.art && p.art.d === 'musique' && !p.art.ret) return ['Tu es déjà dans la musique (via ta carrière artistique en cours).', 'x'];
  if (!p.skills.art_musique) p.skills.art_musique = clamp(rnd(5, 15) + (p.skills.music || 0) * .6);
  const tal = clamp(rnd(15, 85) + ((p.st.smarts - 50) + (hid('charm') - 50)) / 12);
  p.music = musEnsure({ g, y0: y, tal, insp: 70, songs: [], albums: [], fans: 0, rep: 0, label: null, prizes: [], nid: 1, earned: 0, last: null, ret: 0, feats: 0, pivotY: null });
  fx({ happy: 6 });
  const G0 = MGENRES.find(x => x.id === g);
  const fam = pick(y < 1800 ? ['Ta famille pense que c\'est une lubie.', 'Ton père soupire : « La musique, ça ne nourrit pas son homme. »'] : ['Ta famille pense que c\'est une phase.', 'Tes parents te donnent six mois avant de « trouver un vrai travail ».']);
  if (band) {
    const b = musNewBand(g);
    return [`Tu montes un groupe : « ${b.n} », avec ${b.mem.map(x => `${x.first} (${x.role})`).join(', ')}. ${fam}`, 'big'];
  }
  return [`Te voilà ${lc1(gt(G0.who))}. ${fam}`, 'big'];
}
function musNewBand(g) {
  const m = S.p.music, R0 = BAND_ROLES[g] || BAND_ROLES.def, n = rnd(2, Math.min(4, R0.length));
  const mem = [];
  for (let i = 0; i < n; i++) { const x = npc(null, Math.max(15, S.p.age - 4), S.p.age + 5); mem.push({ first: x.first, last: x.last, gender: x.gender, role: roleG(R0[i % R0.length], x.gender), mood: rnd(55, 80) }); }
  m.band = { n: bandNameGen(g), mem, chem: rnd(55, 75), y0: yearNow() };
  return m.band;
}

/* ---------- Ce que tu touches vraiment : label, groupe, manager se servent au passage ---------- */
function musShare(src) {
  const m = S.p.music; let k = 1;
  if (m.label && src !== 'droits') k *= m.label.kind === '360' && (src === 'live' || src === 'merch') ? .8 : src === 'sales' ? m.label.roy : 1;
  if (m.band && src !== 'solo') k *= 1 / (m.band.mem.length + 1) * 1.6; /* on partage, mais un groupe remplit mieux */
  if (m.mgr) k *= 1 - m.mgr.cut;
  return k;
}
function musReach() {
  const m = S.p.music; let r = 0;
  r += m.label ? m.label.reach : -2;
  if (m.mgr) r += m.mgr.boost;
  if (m.band) r += 3 + (m.band.chem - 50) / 10;
  return r;
}

/* ---------- Composer : choisir un thème ---------- */
function musicWriteMenu() {
  const m = S.p.music, tr = musTrend();
  return MUS_THEMES.filter(t => t.id !== 'grand' || CLASSIC.includes(m.g) || ['luth', 'lyre', 'jazz'].includes(m.g) || m.g === 'virtuose').map(t => {
    const f = musFit(t.id, m.g);
    return { n: t.n + (t.id === tr ? ' · dans l\'air du temps' : ''), d: f >= 9 ? 'Taillé pour ton style' : f >= 5 ? 'Colle bien à ton style' : f > 0 ? 'Pourquoi pas' : 'Pas vraiment ton registre', ic: 'note', c: t.id === tr ? '#f6c343' : '#ff2e74', run: () => musicWrite(t.id) };
  });
}
function musicWrite(th) {
  const p = S.p, m = p.music;
  if (lim('mus_write', 4)) return ['Il te faut du temps pour que les idées reviennent.', 'x'];
  th = th || pick(MUS_THEMES).id;
  const sk = musicSk(), fit = musFit(th, m.g), hot = musTrend() === th;
  const band = m.band ? (m.band.chem - 50) / 8 : 0;
  const q = clamp(sk * .5 + m.tal * .35 + m.insp * .15 + rnd(-15, 15) + luck() * 10 + fit * .7 - (fit === 0 ? 6 : 0) + band);
  m.insp = clamp(m.insp - rnd(12, 24));
  const gg = Math.max(1, Math.round(rnd(1, 4) * (p.age < 25 ? 1.3 : 1) * (.5 + m.tal / 125) * (1 - sk / 125)));
  p.skills.art_musique = clamp(sk + gg);
  const s = { id: m.nid++, n: musicTitleGen(th), y: yearNow(), q, th, hot: hot ? yearNow() : null, rel: null, relY: null, chart: null, cert: null, streams: 0, onAlbum: null };
  m.songs.push(s); if (m.songs.length > 80) m.songs.splice(m.songs.findIndex(x => x.rel), 1);
  const feel = q >= 80 ? 'Tu le sais tout de suite : c\'est peut-être le meilleur truc que tu aies écrit.' : q >= 60 ? 'Il y a quelque chose, là.' : q >= 40 ? 'Correct. Sans plus.' : 'Bon. Tout le monde a le droit d\'écrire des navets.';
  return [`${m.band ? `En répète avec ${m.band.n}` : pick(['Un refrain qui ne te lâche plus, des couplets griffonnés sur un coin de table', 'Trois heures enfermé·e avec ton instrument'])} : « ${s.n} » est né${hot ? ', et le thème est dans l\'air du temps' : ''}. ${feel} (technique +${gg})`, q >= 60 ? 'g' : 'n'];
}

/* ---------- Sortir un titre ou un album ---------- */
function musicPerform(q, kind, hot) {
  const p = S.p, m = p.music, y = yearNow(), era = MUS_ERA(y);
  const av = musAvantPen();
  const s = clamp(6 + q * .55 + m.rep * .2 + rnd(-25, 22) + musReach() + (p.fame || 0) / 25 + (hot ? 7 : 0) - av.pen + av.v);
  const t = s < 25 ? 0 : s < 45 ? 1 : s < 65 ? 2 : s < 85 ? 3 : 4;
  let chart = null, cert = null, units = 0;
  if (era !== 'oral') {
    const base = [0, 140, 55, 12, 1][t];
    chart = t === 0 ? null : clamp(Math.round(base - m.rep / 2.5 + rnd(-10, 10) - (t === 4 ? 5 : 0)), 1, 200);
    const mult = kind === 'album' ? 1.6 : 1, per = musPer(y).id;
    const streamMult = era === 'stream' ? 40 : 1, pirate = per === 'mp3' ? .55 : 1;
    units = Math.round([80, 2500, 18000, 90000, 450000][t] * mult * streamMult * pirate * (1 + m.rep / 35) * (0.4 + (m.fans / 200000)));
    const CERT = era === 'stream' ? (kind === 'album' ? [15000000, 50000000, 150000000] : [15000000, 40000000, 120000000]) : (kind === 'album' ? [50000, 100000, 500000] : [50000, 100000, 300000]);
    cert = units >= CERT[2] ? 'Diamant' : units >= CERT[1] ? 'Platine' : units >= CERT[0] ? 'Or' : null;
  }
  return { s, t, chart, cert, units };
}
function musicPay2(t, kind) {
  return Math.round(MUS_BASE * musicPay() * [.15, .5, 1, 2.2, 4.5][t] * (kind === 'album' ? 2.2 : 1) * Math.pow((S.p.music.rep + 10) / 30, 2.1) / 10) * 10;
}
const TIER_MUS = ['Un four', 'Accueil tiède', 'Un vrai succès', 'Un carton', 'Un classique instantané'];
function musicReleaseSingle(id) {
  const p = S.p, m = p.music;
  if (lim('mus_single', 3)) return ['Tu as déjà sorti assez de titres cette année. Le public a besoin de respirer.', 'x'];
  const cand = id != null ? m.songs.find(s => s.id === id && s.rel == null) : m.songs.filter(s => s.rel == null).sort((a, b) => b.q - a.q)[0];
  if (!cand) return ['Il te faut d\'abord écrire un titre.', 'x'];
  const r = musicPerform(cand.q, 'single', cand.hot === yearNow());
  cand.rel = 'single'; cand.relY = yearNow(); cand.chart = r.chart; cand.cert = r.cert; cand.streams = r.units;
  return musicResult(cand.n, r, 'single', musicUnitW());
}
function musicReleaseAlbum() {
  const p = S.p, m = p.music, y = yearNow();
  if (lim('mus_album', 1)) return ['Un album par an : il faut le temps d\'enregistrer.', 'x'];
  const pool = m.songs.filter(s => s.onAlbum == null).sort((a, b) => b.q - a.q).slice(0, 12);
  if (pool.length < 4) return [`Il te faut au moins 4 titres en réserve pour un album (tu en as ${pool.length}).`, 'x'];
  const q = clamp(pool.reduce((t0, s) => t0 + s.q, 0) / pool.length + pool.length - (m.label && m.label.kind === 'major' ? 0 : m.label ? 1 : 3));
  const hot = pool.some(s => s.hot === y);
  const r = musicPerform(q, 'album', hot);
  const al = { id: m.nid++, n: musicTitleGen(), y, tracks: pool.map(s => s.id), chart: r.chart, cert: r.cert, units: r.units, q };
  pool.forEach(s => { s.onAlbum = al.id; if (!s.rel) { s.rel = 'album'; s.relY = y; } });
  m.albums.push(al); if (m.albums.length > 30) m.albums.splice(0, 1);
  if (!m.label) { const cost = Math.round(musK() * .6 / 10) * 10; fx({ money: -cost }); }
  return musicResult(al.n, r, 'album', musicUnitW());
}
function musicResult(title, r, kind, unitW) {
  const p = S.p, m = p.music, y = yearNow(), era = MUS_ERA(y);
  m.rep = clamp(m.rep + ([m.rep < 30 ? -2 : -5, m.rep < 30 ? 1 : -1, 3, 7, 11][r.t]) * (1 - m.rep / 115));
  const fansGain = Math.round([0, 2, 10, 40, 150][r.t] * Math.pow(10, 1 + m.rep / 25) * (era === 'oral' ? .02 : era === 'sales' ? .2 : 1) * (m.band ? 1.15 : 1));
  m.fans = Math.round(m.fans * (r.t === 0 ? .94 : 1) + fansGain);
  const raw = r.t > 0 ? musicPay2(r.t, kind) : Math.round(musicPay2(r.t, kind) * .3);
  const gain = Math.round(raw * musShare('sales') / 10) * 10;
  fx({ money: gain, happy: [-6, 0, 5, 10, 16][r.t] }); m.earned += gain; m.last = y; p.fame = clamp((p.fame || 0) + [0, 0, 1, 3, 6][r.t]);
  m.units += r.units || 0; if (r.cert) m.certs[r.cert]++;
  if (r.chart && (m.best == null || r.chart < m.best)) m.best = r.chart;
  if (r.t >= 3) { m.hits.push(title); if (m.hits.length > 12) m.hits.shift(); if (musAvantOn() && chance(.45)) queue('mus_revolution'); }
  const by = m.band ? `« ${m.band.n} »` : '';
  const what = kind === 'album' ? `${m.band ? `L'album de ${by}` : 'Ton album'} « ${title} »` : `${m.band ? `Le titre de ${by}` : 'Ton titre'} « ${title} »`;
  let detail;
  const per = musPer(y).id;
  if (era === 'oral') detail = per === 'oral' ? (r.t >= 3 ? 'On la chante déjà dans les villages voisins.' : r.t >= 2 ? 'Les gens la fredonnent à la veillée.' : 'Un succès modeste, vite oublié.') : (r.t >= 3 ? `La partition s'arrache chez les éditeurs, on la joue dans tous les salons.` : r.t >= 2 ? 'Quelques salons la jouent, les gazettes en parlent.' : 'Personne n\'achète la partition.');
  else if (era === 'sales') detail = `${fmtN(r.units)} ${unitW} en ${musPer(y).sup}${r.cert ? `, ${r.cert === 'Or' ? 'un disque d\'or' : r.cert === 'Platine' ? 'un disque de platine' : 'un disque de diamant'}` : ''}.`;
  else if (era === 'charts') detail = r.chart ? `Entre ${r.chart === 1 ? 'directement à la PREMIÈRE PLACE' : r.chart <= 10 ? 'dans le Top 10' : r.chart <= 50 ? 'dans le Top 50' : 'au classement'}${r.chart > 1 ? `, à la ${r.chart}ᵉ place` : ''}${r.cert ? `, certifié ${r.cert.toLowerCase()}` : ''}.${per === 'mp3' ? ' Le téléchargement illégal en mange une bonne partie.' : ''}` : 'Ne rentre même pas au classement.';
  else detail = `${fmtN(r.units)} ${unitW}${r.chart ? `, ${r.chart === 1 ? 'NUMÉRO 1' : r.chart + 'ᵉ'} sur les plateformes` : ''}${r.cert ? `, certifié ${r.cert.toLowerCase()}` : ''}.`;
  if (r.chart === 1) { m.no1++; p.fame = clamp(p.fame + 3); }
  const cut = m.label ? ` (${m.label.kind === 'own' ? 'ton label' : m.label.n} ${m.label.kind === 'own' ? 'encaisse tout' : 'garde sa part'})` : '';
  return [`${what} : ${TIER_MUS[r.t].toLowerCase()}. ${detail}${gain ? ` Tu touches ${fmt(gain)}${cut}.` : ''}`, ['b', 'n', 'g', 'big', 'big'][r.t]];
}

/* ---------- La scène : du bar au stade ---------- */
function musVenues(y = yearNow()) {
  const fr = S.p.country === 'FR', per = musPer(y).id, cl = CLASSIC.includes(S.p.music.g);
  if (per === 'oral') return [{ n: 'la fête du village', cap: 80, pr: .3 }, { n: 'la grande foire', cap: 400, pr: .4 }, { n: 'le château du seigneur', cap: 150, pr: 2.5, rep: 40 }];
  if (per === 'cour') return cl || y < 1850
    ? [{ n: 'un salon bourgeois', cap: 40, pr: 3 }, { n: 'une salle de concert', cap: 600, pr: 1.5 }, { n: fr ? 'l\'Opéra de Paris' : 'le grand opéra de la capitale', cap: 2000, pr: 2, rep: 45 }, { n: 'la cour du souverain', cap: 300, pr: 6, rep: 75 }]
    : [{ n: 'un café-concert de quartier', cap: 150, pr: .6 }, { n: fr ? 'l\'Eldorado' : 'un grand café-concert', cap: 1500, pr: 1 }, { n: fr ? 'l\'Opéra de Paris' : 'le grand opéra', cap: 2000, pr: 2, rep: 55 }];
  if (per === '78t') return [{ n: 'un bar', cap: 80, pr: .5 }, { n: 'un cabaret', cap: 250, pr: 1 }, { n: fr ? (y >= 1893 ? 'l\'Olympia' : 'un music-hall') : 'un music-hall', cap: 1800, pr: 1.2 }, { n: fr && y >= 1931 ? 'le Gaumont-Palace' : 'le plus grand music-hall du pays', cap: 5000, pr: 1.2 }];
  if (per === 'vinyle') return [{ n: 'un bar', cap: 100, pr: .5 }, { n: 'une petite salle', cap: 500, pr: .8 }, { n: fr ? 'l\'Olympia' : 'une salle mythique', cap: 2000, pr: 1 }, { n: fr && y >= 1960 ? 'le Palais des sports' : 'une grande salle', cap: 4500, pr: 1 }, ...(y >= 1964 ? [{ n: fr ? 'le Parc des Princes' : 'un stade', cap: 45000, pr: 1, rep: 70 }] : [])];
  return [{ n: 'un bar', cap: 100, pr: .4 }, { n: fr ? (y >= 1987 ? 'La Cigale' : 'Le Bataclan') : 'une petite salle', cap: 1400, pr: .8 }, { n: fr && y >= 1984 ? 'le Zénith' : 'une grande salle', cap: 6000, pr: 1 },
    { n: fr ? (y >= 2015 ? 'l\'Accor Arena' : 'Bercy') : 'une arène', cap: 17000, pr: 1.2, rep: 50 }, { n: fr ? (y >= 1998 ? 'le Stade de France' : 'le Parc des Princes') : 'un stade', cap: fr && y < 1998 ? 45000 : 80000, pr: 1.3, rep: 65 }];
}
const musDemand = () => { const m = S.p.music; return m.fans * musPer().k + m.rep * m.rep * 2.2 + 30; };
const musPrice = v => Math.max(1, Math.round(MUS_BASE * musicPay() * .012 * v.pr * 100) / 100);
function musGig(i) {
  const p = S.p, m = p.music, v = musVenues()[i];
  const perf = clamp(musicSk() * .5 + m.rep * .3 + m.tal * .2 + rnd(-20, 20) + (m.band ? (m.band.chem - 50) / 5 : 0));
  const fill = Math.min(1, musDemand() * (.7 + R() * .6) / v.cap), n = Math.round(v.cap * fill), pr = musPrice(v);
  const net = Math.round((n * pr * .4 - v.cap * pr * .08) * musShare('live') / 10) * 10;
  m.shows++;
  if (fill >= .9 && i > m.bigShow) { m.bigShow = i; m.bigShowN = v.n; }
  m.fans = Math.round(m.fans + (perf > 50 ? n * .15 * (perf / 60) : 0));
  m.rep = clamp(m.rep + (fill >= .95 && perf > 60 ? 1.5 + i * .5 : fill >= .6 && perf > 55 ? 1 : fill < .35 ? -1 - i : 0) * (1 - m.rep / 120));
  return { v, fill, n, net, perf };
}
function musGigLine(g) {
  const pct = Math.round(g.fill * 100), full = g.fill >= .97;
  const crowd = full ? pick(['COMPLET', 'guichets fermés', 'archi-complet']) : pct >= 70 ? `${pct} % de remplissage` : pct >= 35 ? `à moitié vide (${pct} %)` : `quasi vide (${pct} %)`;
  const show = g.perf > 80 ? pick(['rappel après rappel', 'standing ovation', 'le public chante chaque mot']) : g.perf > 55 ? pick(['bonne soirée', 'ambiance du tonnerre']) : g.perf > 35 ? 'un concert correct' : pick(['tu perds ta voix en plein concert', 'le son coupe deux fois', 'tu oublies tes paroles']);
  return `${cap1(g.v.n)}, ${crowd} : ${show}. ${g.net >= 0 ? `Tu touches ${fmt(g.net)}` : `Tu perds ${fmt(-g.net)} (frais de production)`}.`;
}
function musicGigMenu() {
  const m = S.p.music, D = musDemand();
  return musVenues().map((v, i) => {
    const est = Math.min(1, D / v.cap), lock = v.rep && m.rep < v.rep;
    return { n: cap1(v.n), d: lock ? `Réputation ${v.rep} requise` : `${fmtN(v.cap)} places · ${est >= .95 ? 'tu devrais remplir' : est >= .6 ? 'jouable' : est >= .3 ? 'risque de salle à moitié vide' : 'beaucoup trop grand pour toi'}`, dis: lock, ic: 'mic', c: est >= .6 ? '#3fd18b' : est >= .3 ? '#f6c343' : '#ff5b5b',
      run: () => {
        if (lim('mus_gig', 4)) return ['Tu as assez joué cette année, ta voix réclame une pause.', 'x'];
        const g = musGig(i); fx({ money: g.net, happy: g.fill >= .9 ? 8 : g.fill < .35 ? -6 : 3 }); if (g.net > 0) m.earned += g.net;
        return [musGigLine(g), g.fill >= .9 && g.perf > 55 ? (i >= 3 ? 'big' : 'g') : g.fill < .35 || g.perf < 35 ? 'b' : 'n'];
      } };
  });
}
function musicTour(world) {
  const p = S.p, m = p.music;
  if (lim('mus_tour', 1)) return ['Une tournée par an, c\'est déjà beaucoup.', 'x'];
  const V = musVenues(), D = musDemand();
  let i = 0; V.forEach((v, k) => { if ((!v.rep || m.rep >= v.rep) && D / v.cap >= .7) i = k; });
  const dates = world ? rnd(20, 40) : rnd(12, 30);
  let net = 0, full = 0, ppl = 0;
  for (let k = 0; k < dates; k++) { const g = musGig(i); net += Math.round(g.net * (world ? 1.2 : 1)); ppl += g.n; if (g.fill >= .95) full++; }
  fx({ money: net, health: -rnd(4, 9) - (world ? 4 : 0), happy: 6 }); if (net > 0) m.earned += net;
  m.insp = clamp(m.insp - 15); if (m.band) m.band.chem = clamp(m.band.chem - rnd(2, 7));
  if (world) { p.fame = clamp(p.fame + 4); m.fans = Math.round(m.fans * 1.15); }
  if (chance(.25 + (p.addict || 0) / 300)) vBump('alcool', rnd(4, 9));
  return [`${world ? 'Tournée mondiale' : 'Tournée'} : ${dates} dates, surtout ${V[i].n.replace(/^(un|une|le|la|l') /, '')}${full ? `, dont ${full} à guichets fermés` : ''}. ${fmtN(ppl)} spectateurs, ${net >= 0 ? `${fmt(net)} pour toi` : `un trou de ${fmt(-net)}`}. Tu rentres lessivé·e.`, net > 0 ? 'big' : 'b'];
}

/* ---------- Percer selon l'époque ---------- */
function musPromoInfo(y = yearNow()) {
  const per = musPer(y).id, m = S.p.music;
  if (per === 'oral') return { n: 'Chanter à la foire', d: 'Le bouche-à-oreille, il n\'y a que ça' };
  if (per === 'cour') return m.patron ? { n: 'Jouer pour ton mécène', d: `${cap1(m.patron.n)} te protège` } : { n: 'Chercher un mécène', d: 'Un noble ou un riche bourgeois qui paie ta vie' };
  if (per === '78t') return y >= 1922 ? { n: 'Passer à la TSF', d: 'Un passage radio peut tout changer' } : { n: 'Démarcher les music-halls', d: 'Décrocher une affiche' };
  if (per === 'vinyle') return y >= 1955 ? { n: 'Passer à la télé', d: S.p.country === 'FR' ? 'Une émission de variétés en noir et blanc' : 'Un grand show télévisé' } : { n: 'Passer à la radio', d: 'Les disc-jockeys font la loi' };
  if (per === 'cd') return y >= 1981 ? { n: 'Tourner un clip', d: `${fmt(Math.round(musK() * 1.5 / 10) * 10)}, pour ${y >= 1987 && S.p.country === 'FR' ? 'M6 et MTV' : 'MTV'}` } : { n: 'Passer à la télé', d: 'Les émissions du samedi soir' };
  if (per === 'mp3') return y >= 2006 ? { n: 'Mettre un clip sur YouTube', d: 'Gratuit, mais il faut que ça prenne' } : { n: 'Poster tes sons sur MySpace', d: 'Gratuit, la nouvelle vitrine' };
  return y >= 2018 ? { n: 'Lancer une tendance TikTok', d: 'Quinze secondes pour devenir viral·e' } : { n: 'Pitcher les playlists', d: 'Entrer dans une playlist officielle' };
}
function musicPromo() {
  const p = S.p, m = p.music, y = yearNow(), per = musPer(y).id;
  if (lim('mus_promo', 1)) return ['Tu as déjà fait ta promo cette année.', 'x'];
  const lift = (r, f, txt, tone) => { m.rep = clamp(m.rep + r); m.fans = Math.round(m.fans * (1 + f) + 50 * (1 + f)); return [txt, tone]; };
  const charm = (hid('charm') - 50) / 200, base = .35 + m.rep / 250 + charm + musReach() / 100;
  if (per === 'oral') return chance(base + .2) ? lift(3, .3, 'Tu chantes à la foire : on fait cercle autour de toi, on te jette des pièces, on parle de toi jusqu\'au village voisin.', 'g') : lift(0, .02, 'La foire est bruyante, personne n\'écoute. Un âne t\'a mordu·e.', 'b');
  if (per === 'cour') {
    if (m.patron) { m.rep = clamp(m.rep + rnd(1, 4)); fx({ money: Math.round(m.patron.sal * .3) }); return [`Concert privé chez ${m.patron.n} : la bonne société t'applaudit poliment, et c'est le bon monde.`, 'g']; }
    if (m.rep < 12 && !chance(.25)) return ['Tu frappes aux portes des hôtels particuliers. Le majordome te claque la porte au nez.', 'b'];
    if (!chance(base)) return ['Tu joues dans un salon, on te complimente, personne ne propose de te payer.', 'n'];
    const n = pick(['le duc de Montaval', 'la comtesse de Vergy', 'un riche banquier', 'le prince-évêque', 'une marquise mélomane', 'un armateur fortuné']);
    m.patron = { n, sal: Math.round(musK() * (.8 + m.rep / 60) / 10) * 10 }; m.rep = clamp(m.rep + 5);
    return [`${cap1(n)} devient ton mécène : ${fmt(m.patron.sal)} par an, un logement, et l'obligation de composer pour ses fêtes.`, 'big'];
  }
  if (per === 'cd' && y >= 1981) { const cost = Math.round(musK() * 1.5 / 10) * 10; const e = pay(cost); if (e) return [e, 'x']; return chance(base + .1) ? lift(5, .5, `Ton clip passe en boucle. Tout le monde imite ta chorégraphie dans les cours de récré.`, 'big') : lift(1, .05, 'Ton clip passe à 4 h du matin. Ta mère l\'a enregistré sur VHS.', 'n'); }
  if (per === 'mp3' || per === 'stream') {
    const viral = chance(.06 + base / 6);
    if (viral) { m.fans = Math.round(m.fans * 2 + 20000); m.rep = clamp(m.rep + 9); p.fame = clamp(p.fame + 5); return [per === 'mp3' ? (y >= 2006 ? 'Ton clip dépasse le million de vues en une semaine. Les médias parlent du « phénomène internet ».' : 'Ta page MySpace explose : des milliers d\'ajouts, des maisons de disques t\'écrivent.') : (y >= 2018 ? 'Ta tendance prend feu : des millions de vidéos sur ton son, ton titre s\'envole sur toutes les plateformes.' : 'Ton titre entre dans une grosse playlist officielle. Les streams explosent.'), 'big']; }
    return chance(base) ? lift(2, .15, per === 'mp3' ? 'Quelques milliers d\'écoutes, des commentaires enthousiastes. Ça avance.' : 'Quelques bonnes vidéos, des playlists secondaires : ça grimpe doucement.', 'g') : lift(0, .02, 'Noyé·e dans la masse. L\'algorithme ne t\'aime pas cette semaine.', 'n');
  }
  /* radio, télé, music-hall */
  const tv = (per === 'vinyle' && y >= 1955) || (per === 'cd');
  if (chance(base)) return lift(tv ? 5 : 4, tv ? .4 : .3, tv ? pick(['Ton passage télé fait un carton : le lendemain, les disquaires sont dévalisés.', 'Tu chantes en direct à la télé, devant toute la France. Tes ventes doublent.']) : per === '78t' && y >= 1922 ? 'Ton titre passe à la TSF : dans tous les cafés, on monte le son.' : 'Ton nom est en haut de l\'affiche d\'un music-hall. Ça y est.', 'big');
  return lift(0, .03, tv ? pick(['Playback raté en direct : le disque saute, toi tu continues à mimer.', 'Tu passes juste avant la météo. Personne n\'a regardé.']) : 'On te dit « on vous rappellera ». On ne te rappelle pas.', 'b');
}

/* ---------- Business : manager, labels, label perso, merch, pub ---------- */
function musicMgrMenu() {
  const m = S.p.music;
  if (m.mgr) return [{ n: `Virer ${m.mgr.n}`, d: `Il ou elle prend ${Math.round(m.mgr.cut * 100)} % de tes revenus`, danger: 1, ic: 'cross', run: () => { const n = m.mgr.n; m.mgr = null; return [`Tu vires ${n}. Ton téléphone sonne beaucoup moins, ta part est plus grosse.`, 'n']; } }];
  if (m.rep < 12) return [{ n: 'Personne ne veut te manager', d: 'Il te faut un peu de réputation (12)', dis: 1, run: () => ['…', 'x'] }];
  const x = () => { const z = npc(null, 25, 60); return `${z.first} ${z.last}`; };
  const C = [{ kind: 'requin', n: x(), cut: .2, boost: 9, d: 'Un requin réputé : 20 %, carnet d\'adresses en or, scrupules en option' },
    { kind: 'pro', n: x(), cut: .15, boost: 5, d: 'Un manager carré : 15 %, sérieux, sans génie' },
    { kind: 'ami', n: x(), cut: .1, boost: 2, d: 'Ton ami·e d\'enfance : 10 %, loyal·e, ne connaît personne' }];
  return C.map(c => ({ n: c.n, d: c.d, ic: 'briefcase', run: () => {
    if (lim('mus_mgr', 1)) return ['Tu as déjà fait passer des entretiens cette année.', 'x'];
    if (c.kind === 'requin' && m.rep < 35 && !chance(.3)) return [`${c.n} ne prend que des artistes qui marchent déjà. Reviens avec 35 de réputation.`, 'b'];
    m.mgr = { n: c.n, kind: c.kind, cut: c.cut, boost: c.boost, y0: yearNow() }; return [`${c.n} devient ton manager. « Toi, je vais faire de toi quelqu'un. »`, 'g'];
  } }));
}
function musicLabelSeek() {
  const p = S.p, m = p.music, y = yearNow();
  if (lim('mus_label', 1)) return ['Ton entourage a déjà fait le tour des maisons de disques cette année.', 'x'];
  if (m.label) return [`Tu es déjà ${m.label.kind === 'own' ? 'chez toi, sur ton propre label' : `signé·e chez ${m.label.n}`}.`, 'x'];
  if (m.rep < 15) return ['Personne ne signe un inconnu. Il te faut un peu de réputation (15).', 'x'];
  const offers = [], K = musK(), lv = Math.pow((m.rep + 10) / 30, 1.6);
  const pOk = .25 + m.rep / 110 + (m.mgr ? m.mgr.boost / 60 : 0);
  if (chance(pOk)) offers.push({ n: y < 1950 ? pick(['une petite maison de disques', 'un éditeur de musique']) : pick(['un label indépendant réputé', 'un petit label indé', 'un label de niche passionné']), kind: 'indé', adv: Math.round(K * .3 * lv / 10) * 10, sal: Math.round(K * .9 * lv / 10) * 10, roy: .8, reach: 4, y: rnd(2, 3) });
  if (y >= 1920 && m.rep >= 35 && chance(pOk)) offers.push({ n: y < 1950 ? pick(['Pathé', 'Columbia', 'La Voix de son Maître']) : y < 2000 ? pick(['une major du disque', 'une multinationale du disque']) : pick(['une major', 'une major du streaming']), kind: 'major', adv: Math.round(K * 2 * lv / 10) * 10, sal: Math.round(K * 1.6 * lv / 10) * 10, roy: .55, reach: 11, y: rnd(3, 5) });
  if (y >= 2005 && m.rep >= 30 && chance(pOk * .8)) offers.push({ n: pick(['une major (contrat « 360 »)', 'un géant de l\'entertainment (contrat « 360 »)']), kind: '360', adv: Math.round(K * 3 * lv / 10) * 10, sal: Math.round(K * 1.8 * lv / 10) * 10, roy: .5, reach: 13, y: rnd(3, 5) });
  if (!offers.length) return [m.mgr ? `${m.mgr.n} a envoyé ta maquette partout. Personne n'a mordu cette année.` : 'Ils ont écouté. Ils ont dit non.', 'b'];
  queue('mus_contract', { offers }); return ['', 'q'];
}
function musSign(o) {
  const m = S.p.music, y = yearNow();
  m.label = { n: o.n, kind: o.kind, sal: o.sal, roy: o.roy, reach: o.reach, until: y + o.y, y0: y, alb0: m.albums.length };
  fx({ money: o.adv, happy: 8 }); m.earned += o.adv;
  return [`Tu signes chez ${o.n} : ${fmt(o.adv)} d'avance, puis ${fmt(o.sal)} par an pendant ${o.y} ans. ${o.kind === 'major' ? 'En échange : un album par an, et ils auront leur mot à dire.' : o.kind === '360' ? 'En échange, ils prennent aussi une part de tes concerts et de ton merch.' : 'Moins d\'argent, mais ils te laissent tranquille et te laissent une grosse part.'}`, 'big'];
}
function musicLabelMenu() {
  const m = S.p.music, y = yearNow(), L = [];
  if (!m.label) L.push({ n: 'Démarcher les maisons de disques', d: m.rep < 15 ? 'Réputation 15 requise' : 'Indé, major, et plus tard contrats « 360 »', ic: 'briefcase', run: () => musicLabelSeek() });
  else if (m.label.kind !== 'own') L.push({ n: `Rompre ton contrat avec ${m.label.n}`, d: `Pénalité : ${fmt(musBreakCost())}`, danger: 1, ic: 'cross', run: () => { const c = musBreakCost(); const e = pay(c); if (e) return [e, 'x']; const n = m.label.n; m.label = null; return [`Tu casses ton contrat avec ${n} : ${fmt(c)} d'avocats et de pénalités. Libre.`, 'n']; } });
  if (!m.own && y >= 1950) {
    const cost = Math.round(musK() * 12 / 10) * 10;
    L.push({ n: 'Fonder ton propre label', d: m.rep < 55 ? 'Réputation 55 requise' : `${fmt(cost)} · tu gardes tout, tu paies tout`, dis: m.rep < 55, ic: 'star', run: () => {
      if (m.label && m.label.kind !== 'own') return ['Il faut d\'abord être libre de tout contrat.', 'x'];
      const e = pay(cost); if (e) return [e, 'x'];
      const n = `${pick(['', '', 'Les Disques '])}${musWords(pick(['{F} Records', '{L} Music', '{m} Prod', 'Label {F}', '{n} Records']))}`.trim();
      m.own = { n, y0: y, roster: [] }; m.label = { n, kind: 'own', sal: 0, roy: 1.15, reach: 6, until: 99999, y0: y, alb0: m.albums.length };
      return [`Tu fondes ${n}. Plus de patron : tu gardes tout ce que tu vends… et tu paies tout ce que tu rates.`, 'big'];
    } });
  }
  if (m.own) {
    L.push({ n: 'Signer un jeune artiste sur ton label', d: `${m.own.roster.length} artiste(s) · ${fmt(Math.round(musK() * 1.2 / 10) * 10)}`, ic: 'users', run: () => {
      if (lim('mus_sign', 1)) return ['Tu as déjà fait une signature cette année.', 'x'];
      if (m.own.roster.length >= 5) return ['Ton label est complet. Cinq artistes, c\'est déjà beaucoup à gérer.', 'x'];
      const e = pay(Math.round(musK() * 1.2 / 10) * 10); if (e) return [e, 'x'];
      const x = npc(null, 17, 28), a = { n: `${x.first} ${x.last}`, q: clamp(rnd(20, 70) + musicSk() / 5) };
      m.own.roster.push(a); return [`Tu signes ${a.n} sur ${m.own.n}. ${a.q >= 60 ? 'Tu sens un vrai talent.' : 'On verra bien.'}`, 'g'];
    } });
  }
  return L;
}
const musBreakCost = () => { const l = S.p.music.label; return Math.round(Math.max(1, l.until - yearNow()) * l.sal * .6 / 10) * 10; };
function musicSideMenu() {
  const p = S.p, m = p.music, y = yearNow(), L = [];
  if (y >= 1965) L.push({ n: 'Lancer du merch', d: m.rep < 20 ? 'Réputation 20 requise' : 'T-shirts, posters, casquettes', dis: m.rep < 20, ic: 'bag2', run: () => {
    if (lim('mus_merch', 1)) return ['Ton stock de t-shirts n\'est pas encore écoulé.', 'x'];
    const g = Math.round(musDemand() * .25 * MUS_BASE * musicPay() * .003 * (.6 + R() * .8) * musShare('merch') / 10) * 10;
    fx({ money: g }); m.earned += g; return [`${pick(['Tes t-shirts partent comme des petits pains.', 'Ton logo est partout dans les festivals.', 'Les posters se vendent, les casquettes moins.'])} ${fmt(g)} de bénéfices.`, 'g'];
  } });
  if (y >= 1955) L.push({ n: 'Tourner une pub', d: m.rep < 45 ? 'Réputation 45 requise' : 'Gros chèque, un peu d\'intégrité en moins', dis: m.rep < 45, ic: 'coin', run: () => {
    if (lim('mus_pub', 1)) return ['Une pub par an, sinon on te prend pour un panneau publicitaire.', 'x'];
    const brand = pick(y < 1980 ? ['une marque de lessive', 'un apéritif anisé', 'une marque de café'] : y < 2005 ? ['une marque de soda', 'une marque de voitures', 'un parfum'] : ['un opérateur téléphonique', 'une marque de sneakers', 'une appli de paris sportifs']);
    const g = Math.round(musK() * (1 + m.rep / 20) * (p.fame + 30) / 60 / 10) * 10; fx({ money: g }); m.earned += g;
    m.rep = clamp(m.rep - (['punk', 'rap', 'rock'].includes(m.g) ? 3 : 1));
    return [`Tu tournes une pub pour ${brand} : ${fmt(g)}. ${['punk', 'rock'].includes(m.g) ? 'Tes fans de la première heure crient à la trahison.' : 'Quelques fans grincent des dents.'}`, 'n'];
  } });
  return L;
}

/* ---------- La vie de groupe ---------- */
function musicBandMenu() {
  const p = S.p, m = p.music, b = m.band, L = [];
  if (!b) {
    if (musBandOK(m.g)) L.push({ n: 'Monter un groupe', d: 'Partager la scène, les revenus et les engueulades', ic: 'users', run: () => {
      if (lim('mus_bandnew', 1)) return ['Tu as déjà essayé cette année.', 'x'];
      const nb = musNewBand(m.g); m.fans = Math.round(m.fans * .85); return [`Tu montes « ${nb.n} » avec ${nb.mem.map(x => `${x.first} (${x.role})`).join(', ')}.`, 'big'];
    } });
    if (m.exBand) L.push({ n: `Reformer « ${m.exBand.n} »`, d: `Séparés depuis ${ans(yearNow() - m.exBand.y)}`, dis: yearNow() - m.exBand.y < 3, ic: 'users', run: () => musReform() });
    return L.length ? L : [{ n: 'Ton style se joue en solo', dis: 1, run: () => ['…', 'x'] }];
  }
  L.push({ n: 'Répéter avec le groupe', d: `Alchimie ${b.chem}/100`, ic: 'note', run: () => {
    if (lim('mus_rep', 2)) return ['Vous avez assez répété cette année, vous ne vous supportez plus.', 'x'];
    const g = rnd(3, 10); b.chem = clamp(b.chem + g); p.skills.art_musique = clamp(musicSk() + 1); b.mem.forEach(x => x.mood = clamp(x.mood + rnd(0, 5)));
    return [pick(['Répète dans un garage glacial, mais vous sonnez enfin comme un vrai groupe.', 'Une jam de quatre heures, sans un mot plus haut que l\'autre. Rare.', 'Vous bossez les harmonies jusqu\'à 2 h du matin. Ça paie.']) + ` (alchimie +${g})`, 'g'];
  } });
  L.push({ n: 'Crever l\'abcès', d: 'Une grosse discussion entre vous. Ça passe ou ça casse.', ic: 'users', run: () => {
    if (lim('mus_talk', 1)) return ['Vous vous êtes déjà tout dit cette année.', 'x'];
    if (chance(.45 + (hid('charm') - 50) / 150)) { b.chem = clamp(b.chem + rnd(10, 20)); b.mem.forEach(x => x.mood = clamp(x.mood + 10)); return ['Larmes, cris, puis accolades. Le groupe repart plus soudé que jamais.', 'g']; }
    b.chem = clamp(b.chem - rnd(8, 15)); const x = pick(b.mem); x.mood = clamp(x.mood - 20); return [`Ça dégénère : ${x.first} claque la porte du local de répète. Il ou elle reviendra… sans doute.`, 'b'];
  } });
  if (b.mem.length < 5) L.push({ n: 'Recruter un nouveau membre', d: 'Un son plus riche, une part de gâteau en moins', ic: 'users', run: () => {
    if (lim('mus_recr', 1)) return ['Tu as déjà fait passer des auditions cette année.', 'x'];
    const R0 = BAND_ROLES[m.g] || BAND_ROLES.def, x = npc(null, Math.max(16, p.age - 6), p.age + 6), role = roleG(pick(R0), x.gender);
    b.mem.push({ first: x.first, last: x.last, gender: x.gender, role, mood: rnd(60, 80) }); b.chem = clamp(b.chem - 4); p.skills.art_musique = clamp(musicSk() + 2);
    return [`${x.first} ${x.last} rejoint ${b.n} comme ${role}. Le son s'étoffe.`, 'g'];
  } });
  if (b.mem.length > 1) L.push({ n: 'Virer un membre', d: 'Choisir qui part', ic: 'cross', menu: () => b.mem.map(x => ({ n: `${x.first} ${x.last}`, d: `${x.role} · humeur ${x.mood}`, danger: 1, run: () => {
    b.mem = b.mem.filter(y => y !== x); b.chem = clamp(b.chem - 8 + (x.mood < 35 ? 18 : 0));
    return [`Tu vires ${x.first} du groupe. ${x.mood < 35 ? 'Franchement, l\'ambiance respire mieux.' : 'Le reste du groupe te regarde de travers.'} ${pick(['Il ou elle raconte tout à la presse.', 'Il ou elle jure de monter un groupe rival.', ''])}`.trim(), x.mood < 35 ? 'n' : 'b'];
  } })) });
  L.push({ n: 'Quitter le groupe pour une carrière solo', d: 'Une partie du public ne suivra pas', danger: 1, ic: 'star', run: () => {
    const n = b.n; m.exBand = { n, y: yearNow() }; m.band = null; m.fans = Math.round(m.fans * .6); m.rep = clamp(m.rep * .85);
    return [`Tu quittes ${n}. Communiqué sec, fans en larmes, et toi seul·e face au micro. ${pick(['La presse parle de « trahison ».', 'Les autres membres apprennent la nouvelle sur internet.', 'Tu promets que « ce n\'est pas une question d\'argent ».'])}`, 'big'];
  } });
  return L;
}
function musReform() {
  const p = S.p, m = p.music;
  if (lim('mus_reform', 1)) return ['Tu as déjà passé les coups de fil cette année.', 'x'];
  if (!chance(.5 + m.rep / 200)) return [`Les anciens de « ${m.exBand.n} » refusent : « Plutôt mourir. »`, 'b'];
  const nb = musNewBand(m.g); nb.n = m.exBand.n; nb.chem = rnd(40, 70); m.exBand = null;
  const g = Math.round(musK() * (2 + m.rep / 15) / 10) * 10; fx({ money: g, happy: 12 }); m.fans = Math.round(m.fans * 1.4 + 5000); m.rep = clamp(m.rep + 6); m.earned += g;
  return [`Reformation de « ${nb.n} » ! Annonce surprise, tournée des retrouvailles complète en une heure : ${fmt(g)} rien que pour l'annonce.`, 'big'];
}

/* ---------- Featurings avec la scène ---------- */
function musicCollabMenu() {
  const m = S.p.music;
  return musScene().slice(0, 6).map(a => ({ n: a.n, d: `${a.rep >= 75 ? 'Star' : a.rep >= 45 ? 'Artiste confirmé·e' : 'Espoir'} · réputation ${a.rep}`, ic: 'users', run: () => musicCollab(a) }));
}
function musicCollab(a) {
  const p = S.p, m = p.music;
  if (lim('mus_collab', 2)) return ['Tu as déjà assez collaboré cette année.', 'x'];
  if (!chance(clamp(55 + (m.rep - a.rep) * 1.2 + (m.mgr ? m.mgr.boost : 0), 5, 95) / 100)) return [`${a.n} décline : « On verra plus tard. »${a.rep > m.rep + 20 ? ' Traduction : tu n\'es pas encore à son niveau.' : ''}`, 'b'];
  const q = clamp((musicSk() + a.rep) / 2 * .6 + rnd(-5, 25) + luck() * 10);
  const r = musicPerform(q, 'single');
  const s = { id: m.nid++, n: `${musicTitleGen()} (feat. ${a.n})`, y: yearNow(), q, rel: 'single', relY: yearNow(), chart: r.chart, cert: r.cert, streams: r.units, onAlbum: null };
  m.songs.push(s); m.feats++;
  const base = musicResult(s.n, r, 'single', musicUnitW());
  m.fans = Math.round(m.fans + a.rep * a.rep * 20); a.rep = clamp(a.rep + (r.t >= 3 ? 4 : 0));
  return [`Featuring avec ${a.n}. ${base[0]}`, base[1]];
}

/* ---------- Discographie : renommer, sortir un titre précis ---------- */
function musicDiscMenu() {
  const m = S.p.music, items = [], res = m.songs.filter(s => s.rel == null).sort((a, b) => b.q - a.q);
  res.forEach(s => items.push({ n: `« ${s.n} »`, d: `En réserve · ${musTheme(s.th).n.toLowerCase()}${s.q >= 75 ? ' · ça sent le tube' : s.q < 35 ? ' · pas fou' : ''}`, ic: 'pen', fn: () => pushSheet(() => musSongSheet(s)) }));
  m.albums.slice().reverse().slice(0, 15).forEach(a => items.push({ n: `💿 « ${a.n} »`, d: `${yearLabel(a.y, 0)}${a.chart ? ` · ${a.chart}ᵉ` : ''}${a.cert ? ` · ${a.cert}` : ''}`, dis: 1, ic: 'star', run: () => ['…', 'x'] }));
  m.songs.filter(s => s.rel).slice().reverse().slice(0, 25).forEach(s => items.push({ n: `« ${s.n} »`, d: `${yearLabel(s.y, 0)}${s.chart ? ` · ${s.chart === 1 ? 'n° 1' : s.chart + 'ᵉ'}` : ''}${s.cert ? ` · ${s.cert}` : ''}`, dis: 1, ic: 'note', run: () => ['…', 'x'] }));
  return items.length ? items : [{ n: 'Aucun titre pour l\'instant', dis: 1, run: () => ['…', 'x'] }];
}
function musSongSheet(s) {
  return { title: `« ${s.n} »`, intro: `Thème : ${musTheme(s.th).n.toLowerCase()}. Écrit en ${yearLabel(s.y, 0)}.`,
    secs: [{ h: 'Renommer', html: `<div class="field" style="margin:0 0 8px"><input id="musName" maxlength="48" value="${esc(s.n)}" autocomplete="off" enterkeyhint="done"></div>`,
      items: [{ n: 'Valider le nouveau titre', ic: 'pen', c: '#ff2e74', fn: () => { const el = document.getElementById('musName'), v = el && el.value.trim().replace(/\s+/g, ' ').slice(0, 48); if (!v) return toast('Le titre ne peut pas être vide'); s.n = v; save(); toast(`Titre renommé : « ${v} »`); popSheet(); } },
        { n: 'Sortir ce titre en single', ic: 'mic', c: '#ff2e74', fn: () => { popSheet(); popSheet(); run(() => musicReleaseSingle(s.id), 'Musique'); } }] }] };
}

/* ---------- Le reste du quotidien ---------- */
function musicPivotMenu() {
  const p = S.p, m = p.music, y = yearNow();
  if (m.pivotY != null && y - m.pivotY < 6) return [{ n: 'Trop tôt pour te réinventer', d: 'Le public a besoin de te suivre. Réessaie plus tard.', dis: 1, run: () => ['…', 'x'] }];
  const opts = MGENRES.filter(g => musAvail(g, y) && g.id !== m.g);
  if (!opts.length) return [{ n: 'Aucun autre style accessible à ton époque', dis: 1, run: () => ['…', 'x'] }];
  return opts.map(g => ({ n: g.n, d: gt(g.who), ic: 'note', c: '#ff2e74', run: () => { m.g = g.id; m.pivotY = yearNow(); m.rep = clamp(m.rep * .7); m.fans = Math.round(m.fans * .75); m.insp = 100; return [`Virage à 180° : te voilà ${lc1(gt(g.who))}. Une partie de ton public ne suit pas. Une autre, nouvelle, arrive.`, 'big']; } }));
}
function musicRetire() { const m = S.p.music; m.ret = 1; if (m.label && m.label.kind !== 'own') m.label = null; m.patron = null; return [pick(['Tu raccroches. « Plus de scène pour moi », dis-tu en interview. On n\'y croit qu\'à moitié.', 'Dernier album, dernière tournée, et puis plus rien. Le silence, pour de bon, pour l\'instant.']), 'n']; }
function musicComeback() { const m = S.p.music; m.ret = 0; m.insp = 80; m.rep = clamp(m.rep * .75); m.fans = Math.round(m.fans * 1.2); return ['Grand retour ! Annonce surprise, single inédit, et une tournée de reprise déjà complète.', 'big']; }
function musicNetwork() {
  const p = S.p, m = p.music, y = yearNow();
  if (lim('mus_net', 1)) return ['Tu as déjà serré assez de mains cette année.', 'x'];
  m.rep = clamp(m.rep + rnd(0, 2)); m.fans += Math.round(rnd(5, 40) * (y < 1950 ? .3 : 10));
  musScene(); if (chance(.3)) { const x = npc(null, 18, 40); m.scene.push({ n: `${x.first} ${x.last}`, rep: clamp(m.rep + rnd(-20, 25)) }); if (m.scene.length > 9) m.scene.shift(); }
  if (chance(.25)) { const P = pick(y < 1950 ? ['un imprésario', 'un animateur de radio'] : ['un producteur', 'un directeur de festival', 'un influenceur musical']); m.rep = clamp(m.rep + 4); return [`Tu sympathises avec ${P}, qui parle de toi partout. Ça aide.`, 'g']; }
  return [pick(['Studios, loges, soirées : tu serres beaucoup de mains et tu mémorises zéro prénom.', 'Une after interminable avec d\'autres musiciens. Vous refaites le monde, et vos contrats.']), 'n'];
}
function musicBoheme() {
  const p = S.p, m = p.music, y = yearNow();
  if (lim('mus_boh', 1)) return ['Ton corps te supplie de faire une pause.', 'x'];
  m.insp = clamp(m.insp + rnd(20, 40)); fx({ happy: rnd(4, 8), health: -rnd(2, 6) });
  if (chance(.5)) vBump(y >= 1960 && chance(.3) ? 'cannabis' : 'alcool', rnd(5, 10));
  if (m.band) m.band.chem = clamp(m.band.chem + rnd(-4, 5));
  return [pick(y < 1950 ? ['Une nuit au cabaret avec les autres musiciens : tu rentres à l\'aube, la tête pleine d\'idées.'] : y < 2000 ? ['Une nuit blanche en studio, des amis partout, des idées folles. Tu as dormi sur un ampli.'] : ['Une after-party qui finit en session improvisée. Tu as trois nouvelles mélodies en tête et une migraine.']) + ' (inspiration +)', 'g'];
}
function musicActions() {
  musSync();
  const p = S.p, m = musEnsure(p.music), y = yearNow(), L = [];
  if (m.ret) return [{ n: 'Faire ton grand retour', d: 'Revenir sur le devant de la scène', ic: 'star', run: () => musicComeback() }];
  const res = m.songs.filter(s => s.rel == null).length, pr = musPromoInfo(y);
  L.push({ n: 'Composer un titre', d: `Inspiration ${m.insp}/100 · thème à choisir`, ic: 'note', menu: () => musicWriteMenu() });
  L.push({ n: 'Sortir un single', d: res ? `Le meilleur de tes ${res} titre(s) en réserve` : 'Aucun titre en réserve', ic: 'mic', run: () => musicReleaseSingle() });
  L.push({ n: 'Enregistrer un album', d: `${m.songs.filter(s => s.onAlbum == null).length} titre(s) disponibles${m.label ? '' : ' · autoproduit, à tes frais'}`, ic: 'note', run: () => musicReleaseAlbum() });
  L.push({ n: y < 1500 ? 'Jouer en public' : 'Donner un concert', d: m.bigShowN ? `Plus belle salle : ${m.bigShowN}` : 'Du bar au stade', ic: 'mic', menu: () => musicGigMenu() });
  if (y >= 1850) L.push({ n: 'Partir en tournée', d: 'Des dizaines de dates, ta santé en prend un coup', ic: 'mic', run: () => musicTour(false) });
  if (y >= 1964 && m.rep >= 75) L.push({ n: 'Partir en tournée mondiale', d: 'Le monde entier, et un corps en miettes', ic: 'globe', run: () => musicTour(true) });
  L.push({ n: pr.n, d: pr.d, ic: 'star', run: () => musicPromo() });
  L.push({ n: 'Featuring', d: `${m.feats} featuring(s) · avec la scène du moment`, ic: 'users', menu: () => musicCollabMenu() });
  if (musBandOK(m.g) || m.band || m.exBand) L.push({ n: m.band ? `Ton groupe : ${m.band.n}` : 'Faire partie d\'un groupe', d: m.band ? `${m.band.mem.length + 1} membres · alchimie ${m.band.chem}/100` : 'Monter un groupe ou en reformer un', ic: 'users', menu: () => musicBandMenu() });
  if (y >= 1877) L.push({ n: 'Maisons de disques', d: m.label ? (m.label.kind === 'own' ? `Ton label : ${m.label.n}` : `Signé·e chez ${m.label.n} jusqu'en ${yearLabel(m.label.until, 0)}`) : 'Signer, ou fonder ton propre label', ic: 'briefcase', menu: () => musicLabelMenu() });
  if (y >= 1900) L.push({ n: 'Manager', d: m.mgr ? `${m.mgr.n} · ${Math.round(m.mgr.cut * 100)} %` : 'Quelqu\'un pour s\'occuper de tout', ic: 'briefcase', menu: () => musicMgrMenu() });
  if (y >= 1955) L.push({ n: 'Merch et pubs', d: 'Les à-côtés qui rapportent', ic: 'coin', menu: () => musicSideMenu() });
  L.push({ n: 'Changer de style musical', d: `Style actuel : ${musicGenre().n}`, ic: 'star', menu: () => musicPivotMenu() });
  L.push({ n: 'Inventer un style', d: musInvLock() || 'Créer ton propre style, ou un vrai style avant son heure', dis: !!musInvLock(), ic: 'spark', menu: () => musInvMenu(false) });
  L.push({ n: 'Fréquenter le milieu', d: 'Studios, backstages, soirées', ic: 'users', run: () => musicNetwork() });
  L.push({ n: 'Vivre la vie de tournée', d: 'Inspiration en hausse, santé en baisse', ic: 'glass', run: () => musicBoheme() });
  L.push({ n: 'Ta discographie', d: `${res ? `${res} en réserve (renommer, choisir) · ` : ''}${m.songs.filter(s => s.rel).length} sorti(s) · ${m.albums.length} album(s)`, ic: 'book', menu: () => musicDiscMenu() });
  L.push({ n: 'Prendre ta retraite', ic: 'moon', danger: 1, run: () => musicRetire() });
  return L;
}

/* ---------- Prix ---------- */
const MUS_PRIZES = [
  { n: 'Prix de Rome', from: 1803, to: 1968, cc: ['FR'], g: CLASSIC, need: 20, p: .15, young: 30 },
  { n: 'Grand Prix du disque de l\'Académie Charles-Cros', from: 1948, cc: ['FR'], need: 30, p: .14 },
  { n: 'Victoire de la musique', from: 1985, cc: ['FR'], need: 35, p: .18 }, { n: 'Grammy Award', from: 1959, need: 68, p: .07 },
  { n: 'Brit Award', from: 1977, cc: ['GB'], need: 50, p: .14 }, { n: 'MTV Video Music Award', from: 1984, need: 60, p: .08, notG: CLASSIC },
  { n: 'NRJ Music Award', from: 2000, cc: ['FR'], need: 40, p: .2, notG: CLASSIC.concat(['jazz', 'punk']) }, { n: 'Couronne des Jeux capitolins', from: 86, to: 400, need: 25, p: .2 }
];
function musicPrizes() {
  const p = S.p, m = p.music, y = yearNow();
  const best = m.songs.concat(m.albums).filter(w => w.y >= y - 1 && w.q >= 70 && !w.pz && (w.rel || w.tracks))[0]; if (!best) return;
  for (const P of MUS_PRIZES) {
    if (!avail(P, y) || (P.cc && !P.cc.includes(p.country)) || (P.g && !P.g.includes(m.g)) || (P.notG && P.notG.includes(m.g)) || (P.young && p.age > P.young) || m.rep < P.need || !chance(P.p * (1 + (m.rep - P.need) / 40))) continue;
    const lbl = `${P.n} ${y}`; m.prizes.push(lbl); best.pz = P.n; m.rep = clamp(m.rep + 6); p.fame = clamp((p.fame || 0) + 6); fx({ happy: 15 });
    say(`${P.n} pour « ${best.n} » ! ${pick(['Tu montes sur scène les larmes aux yeux.', 'Ton discours dure trop longtemps, la régie coupe le micro.', 'Tu brandis le trophée, le public scande ton nom.'])}`, 'big', 'Musique');
    break;
  }
}

/* ---------- L'année musicale ---------- */
function musicYear() {
  const p = S.p, m = p.music; if (!m || S.dead) return;
  musEnsure(m);
  const y = yearNow(), era = MUS_ERA(y);
  let inc = 0;
  if (y >= 1851 || era === 'stream') inc += Math.round(m.fans * .018 * musicPay() * (y < 1950 ? 3 : 1) * musShare('droits'));
  if (m.patron) inc += m.patron.sal;
  if (m.own && m.own.roster.length) {
    let r0 = 0; m.own.roster.forEach(a => { a.q = clamp(a.q + rnd(-4, 6)); r0 += Math.round(musK() * Math.pow(a.q / 45, 3) * .5); });
    inc += r0; const star = m.own.roster.find(a => a.q >= 80 && !a.hit); if (star) { star.hit = 1; say(`${star.n}, que tu as signé·e sur ${m.own.n}, cartonne. Ton flair de patron est salué.`, 'big', 'Musique'); m.rep = clamp(m.rep + 3); }
  }
  if (m.label && m.label.kind !== 'own') {
    const l = m.label; inc += l.sal;
    if (l.kind === 'major' && !m.ret && y - l.y0 >= 2 && m.albums.length - l.alb0 < Math.floor((y - l.y0) / 2) && !l.warned) { l.warned = 1; say(`${cap1(l.n)} s'impatiente : « Où est l'album ? Le contrat prévoit des sorties régulières. »`, 'b', 'Musique'); }
    else if (y >= l.until) {
      const ok = m.songs.concat(m.albums).slice(-4).some(w => w.q >= 55) && m.albums.length > l.alb0;
      if (ok && chance(.6 + (m.mgr ? .1 : 0))) { l.until = y + rnd(2, 4); l.sal = Math.round(l.sal * (1.1 + R() * .3)); l.y0 = y; l.alb0 = m.albums.length; l.warned = 0; say(`${cap1(l.n)} renouvelle ton contrat : ${fmt(l.sal)} par an.`, 'g', 'Musique'); }
      else { say(`${cap1(l.n)} ne renouvelle pas ton contrat. « Les chiffres ne suivent pas. »`, 'b', 'Musique'); m.label = null; }
    }
  }
  if (m.mgr) inc = Math.round(inc * (1 - m.mgr.cut));
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; const li = m.lastInc || 0; if (Math.abs(inc - li) > li * .3) { m.lastInc = inc; say(`${li ? (inc > li ? 'Tes revenus musicaux augmentent' : 'Tes revenus musicaux baissent') : 'Tes premiers revenus réguliers'} : ${fmt(inc)} par an${m.patron ? ', mécène compris' : ', droits d\'auteur compris'}.`, inc >= li ? 'g' : 'b', 'Musique'); } }
  if (m.ret) { m.fans = Math.round(m.fans * .9); return; }
  m.insp = clamp(m.insp + rnd(10, 22));
  if (m.last == null || y - m.last >= 2) m.rep = clamp(m.rep - rnd(1, 4) * (m.rep > 85 ? .5 : 1));
  else if (m.rep > 45) m.rep = clamp(m.rep - rnd(1, 3) * (m.rep > 85 ? .5 : 1));
  if (p.age < 25) p.skills.art_musique = clamp(musicSk() + rnd(0, 2));
  m.fans = Math.round(m.fans * (y - (m.last || y) >= 3 ? .9 : .98));
  m.scene.forEach(a => a.rep = clamp(a.rep + rnd(-5, 4)));
  /* statut : on annonce les paliers franchis */
  const rk = musRankI(m.rep);
  if (m.rank == null) m.rank = rk;
  else if (rk > m.rank) { m.rank = rk; say(rk === 4 ? `Tu es désormais une LÉGENDE de la musique. On parle de toi au passé composé et au présent éternel.` : rk === 3 ? `Tu es une star. On te reconnaît dans la rue, on te prend en photo en train de manger.` : rk === 2 ? `Tu es maintenant ${G('un artiste confirmé', 'une artiste confirmée')} : on te programme, on te paie, on te respecte.` : `On commence à te citer parmi les espoirs de la musique.`, 'big', 'Musique'); }
  else if (rk < m.rank - 1) m.rank = rk + 1;
  /* vie de groupe */
  if (m.band) {
    const b = m.band, ego = m.rep > 55 ? 2 : 0;
    b.chem = clamp(b.chem - rnd(0, 5) - ego); b.mem.forEach(x => x.mood = clamp(x.mood + rnd(-8, 5) - ego));
    if (b.chem < 12 && chance(.5)) { m.exBand = { n: b.n, y }; m.band = null; m.fans = Math.round(m.fans * .7); say(`${b.n}, c'est fini : le groupe se sépare après ${ans(y - b.y0)}. Communiqué de trois lignes, chacun de son côté.`, 'b', 'Musique'); }
    else if ((b.chem < 30 || b.mem.some(x => x.mood < 25)) && chance(.45)) queue('mus_band_crise');
    else if (m.rep >= 45 && chance(.12)) queue('mus_band_ego');
  }
  if (m.mgr && m.mgr.kind === 'requin' && m.earned > musK() * 3 && chance(.07)) queue('mus_mgr_vol');
  if (m.patron && chance(.18)) queue('mus_patron');
  if (m.exBand && !m.band && y - m.exBand.y >= 8 && m.rep >= 35 && chance(.15)) queue('mus_reformation');
  musAvantYear();
  musicPrizes();
  musicHistory();
  musicLiberation();
  if (chance(.32)) {
    const L0 = ['mus_critique', 'mus_rival'].concat(
      m.rep >= 25 ? ['mus_plagiat', 'mus_groupie'] : [], y >= 1956 && m.rep >= 25 && m.rep < 85 && !CLASSIC.includes(m.g) ? ['mus_eurovision'] : [],
      y >= 2000 && m.rep >= 20 ? ['mus_viral'] : [], m.g === 'rap' && y >= 1990 && m.rep >= 25 ? ['mus_clash'] : [],
      y >= 1999 && m.rep >= 30 && m.songs.some(s => s.rel == null) ? ['mus_leak'] : [], y >= 1950 && ['rap', 'punk', 'rock'].includes(m.g) && m.rep >= 25 ? ['mus_paroles'] : [],
      y >= 2014 && m.rep >= 35 ? ['mus_cancel'] : [], (p.addict || 0) >= 40 && m.rep >= 30 ? ['mus_overdose'] : [], m.label && m.label.kind === 'major' ? ['mus_label_son'] : [],
      musFestival() ? ['mus_festival'] : [], m.rep >= 85 && y - m.y0 >= 25 && !p.flags.mus_hof ? ['mus_hof'] : []);
    queue(pick(L0));
  }
}
const MUS_FESTS = [
  { n: 'Woodstock', from: 1969, to: 1969, g: ['rock', 'pop', 'jazz', 'chanson'], need: 50 }, { n: 'le Live Aid', from: 1985, to: 1985, need: 60 },
  { n: 'Glastonbury', from: 1970, g: ['rock', 'pop', 'punk', 'electro', 'rap'], need: 45 }, { n: 'le Printemps de Bourges', from: 1977, cc: ['FR'], need: 25 },
  { n: 'les Eurockéennes', from: 1989, cc: ['FR'], g: ['rock', 'punk', 'rap', 'electro', 'pop'], need: 35 }, { n: 'les Vieilles Charrues', from: 1992, cc: ['FR'], need: 35 },
  { n: 'Coachella', from: 1999, g: ['pop', 'rap', 'electro', 'rock'], need: 60 }, { n: 'Solidays', from: 1999, cc: ['FR'], need: 30 },
  { n: 'le Hellfest', from: 2006, cc: ['FR'], g: ['rock', 'punk'], need: 30 }, { n: 'Tomorrowland', from: 2005, g: ['electro'], need: 40 },
  { n: 'le Festival de jazz de Montreux', from: 1967, g: ['jazz'], need: 35 }, { n: 'le Festival d\'Aix', from: 1948, g: CLASSIC, need: 35 }
];
const musFestival = () => { const p = S.p, m = p.music, y = yearNow(); if (!m) return null; const L = MUS_FESTS.filter(f => avail(f, y) && (!f.cc || f.cc.includes(p.country)) && (!f.g || f.g.includes(m.g)) && m.rep >= f.need - 10); return L.length ? L : null; };
function musicHistory() {
  const p = S.p, m = p.music, y = yearNow(), fr = p.country === 'FR', f = p.flags;
  const once = (k, cond, fn) => { if (cond && !f[k]) { f[k] = 1; fn(); } };
  once('mh_occup', fr && y >= 1941 && y <= 1942 && m.rep >= 30, () => queue('mus_occupation'));
  once('mh_tsf', y >= 1922 && y <= 1925 && m.y0 < 1922, () => say('La TSF débarque dans les foyers : la musique s\'écoute désormais chez soi. Un passage radio peut faire une carrière.', 'n', 'Musique'));
  once('mh_45t', y >= 1955 && y <= 1958 && m.y0 < 1955, () => say('Le 45 tours et le transistor changent tout : les jeunes achètent leurs disques eux-mêmes. Une nouvelle génération de fans est née.', 'n', 'Musique'));
  once('mh_fete', fr && y === 1982, () => { m.fans += 500; say('Première Fête de la musique : tout le monde joue dans la rue. Toi, tu fais un tabac au coin de ta rue.', 'g', 'Musique'); });
  once('mh_cd', y >= 1983 && y <= 1986 && m.y0 < 1983, () => say('Le CD arrive : tout le monde rachète sa discothèque. Tes vieux albums se revendent, tant mieux pour toi.', 'g', 'Musique'));
  once('mh_napster', y >= 2000 && y <= 2003, () => { m.fans = Math.round(m.fans * 1.3); say('Le téléchargement illégal explose : tout le monde a ta musique, personne ne la paie. Tes ventes de disques s\'effondrent.', 'b', 'Musique'); });
  once('mh_stream', y >= 2010 && y <= 2013 && m.y0 < 2010, () => say('Le streaming s\'installe : on ne compte plus en disques vendus mais en millions d\'écoutes, payées une fraction de centime.', 'n', 'Musique'));
  once('mh_covid', y === 2020, () => { fx({ money: -Math.round(musK() * Math.min(3, 1 + m.rep / 40)) }); say('Confinement : tournée annulée, salles fermées. Tu fais des lives depuis ta cuisine pour cent personnes.', 'b', 'Musique'); });
}

/* ---------- Événements ---------- */
ev({ id: 'mus_critique', title: 'Critique assassine', keep: 1,
  t: s => { const m = s.p.music, w = m.songs.length ? m.songs[m.songs.length - 1] : null; return `${yearNow() < 1950 ? 'Un critique musical' : yearNow() < 2010 ? 'Un journaliste spécialisé' : 'Un vidéaste à deux millions d\'abonnés'} démolit ${w ? `« ${w.n} »` : 'ton dernier titre'} : « ${pick(['Vide et prétentieux', 'Déjà entendu mille fois', 'Un talent gâché', 'À fuir'])}. »`; },
  c: [
    ['Répondre en interview', s => { if (chance(.5)) { s.p.music.rep = clamp(s.p.music.rep + 3); return ['Ta réponse cinglante fait le tour des réseaux. Le critique se fait discret.', 'g']; } s.p.music.rep = clamp(s.p.music.rep - 3); return ['Ta réponse sent la vexation. Le critique en rajoute.', 'b']; }],
    ['Laisser couler et composer', s => { s.p.music.insp = clamp(s.p.music.insp + 10); return ['Tu transformes ta rage en énergie. Ton prochain titre sera meilleur.', 'n']; }]
  ] });
ev({ id: 'mus_rival', title: 'Le rival', keep: 1,
  t: (s, c) => { if (!c.n) { const sc = musScene(); const a = sc.slice().sort((x, y) => Math.abs(x.rep - s.p.music.rep) - Math.abs(y.rep - s.p.music.rep))[0]; c.n = a.n; } return `${c.n}, ${lc1(gt(musicGenre(s.p).who))} comme toi, dit partout que tu lui as « tout volé ». La presse adore les rivalités.`; },
  c: [
    ['Le clash public', s => { s.p.music.rep = clamp(s.p.music.rep + 3); s.p.music.fans = Math.round(s.p.music.fans * 1.1); return ['Vos piques font le bonheur de la presse. On parle de vous deux partout.', 'g']; }],
    ['Lui proposer un featuring', (s, c) => { if (chance(.5)) { s.p.music.rep = clamp(s.p.music.rep + 6); return [`Votre titre commun avec ${c.n} cartonne. Vous vous détestez toujours, mais avec respect.`, 'g']; } return ['La session tourne au clash. Vous ne vous reparlez plus.', 'b']; }]
  ] });
ev({ id: 'mus_plagiat', title: 'Plagiat !', keep: 1,
  t: s => { const w = s.p.music.songs.filter(x => x.rel).slice(-1)[0]; return `On t'accuse d'avoir copié ${w ? `« ${w.n} »` : 'ton dernier titre'} sur un artiste obscur. Les ressemblances sont… troublantes.`; },
  c: [
    ['Attaquer en justice', s => { const m0 = Math.round(musK()); if (chance(.55)) { fx({ money: m0 }); return [`Tu gagnes ton procès : ${fmt(m0)} de dommages et intérêts.`, 'g']; } fx({ money: -Math.round(m0 / 2) }); s.p.music.rep = clamp(s.p.music.rep - 3); return ['Tu perds. Le juge trouve que « tout a déjà été fait ».', 'b']; }],
    ['Parler d\'« inspiration »', s => { s.p.music.rep = clamp(s.p.music.rep - 1); return ['« C\'est une inspiration, pas un vol. » Personne n\'y croit, mais ça se tasse.', 'n']; }]
  ] });
ev({ id: 'mus_eurovision', title: 'L\'Eurovision', keep: 1,
  t: () => `On te propose de représenter ${countryName(S.p.country)} au concours Eurovision de la chanson.`,
  c: [
    ['Y aller et tout donner', s => { const m0 = s.p.music, r = rnd(1, 26), win = r === 1 || (r <= 3 && chance(m0.rep / 100)); if (win) { m0.rep = clamp(m0.rep + 15); m0.prizes.push(S.uni === 'space' ? `Galactovision ${r39GY()}` : `Eurovision ${yearNow()}`); s.p.fame = clamp((s.p.fame || 0) + 15); fx({ happy: 20 }); return ['TU GAGNES L\'EUROVISION ! Ta chanson passe en boucle dans toute l\'Europe.', 'big']; } if (r >= 24) { m0.rep = clamp(m0.rep - 5); fx({ happy: -8 }); return [`${r}e sur 26. Tu deviens un mème pour dix ans.`, 'b']; } m0.rep = clamp(m0.rep + 3); return [`${r}e sur 26. Honorable. Ton costume a fait plus parler que ta chanson.`, 'n']; }],
    ['Refuser poliment', () => ['Tu laisses ta place. Le candidat choisi finit avant-dernier.', 'n']]
  ] });
ev({ id: 'mus_viral', title: 'Devenu·e viral·e', keep: 1,
  t: () => pick(['Quinze secondes de ton morceau tournent en boucle sur les réseaux, repris par des millions de vidéos.', 'Un créateur de contenu utilise ton son dans une vidéo qui explose. Ton titre, vieux de deux ans, revit.']),
  c: [
    ['Surfer sur la vague (clip, interviews)', s => { const m0 = s.p.music; m0.fans = Math.round(m0.fans * 1.5); m0.rep = clamp(m0.rep + 4); const g0 = Math.round(musK() * 1.5 * musShare('sales')); fx({ money: g0 }); return [`Tu enchaînes les interviews. Streams en hausse, ${fmt(g0)} de droits en plus.`, 'big']; }],
    ['Rester discret·ète, laisser passer', s => { s.p.music.fans = Math.round(s.p.music.fans * 1.2); return ['Tu laisses le buzz vivre sa vie. Moins de pression, un peu moins de retombées.', 'n']; }]
  ] });
ev({ id: 'mus_clash', title: 'Clash de rap', keep: 1,
  t: (s, c) => { if (!c.n) c.n = pick(musScene()).n; return `${c.n} sort un diss track contre toi. Des punchlines bien senties, et ton nom cité huit fois.`; },
  c: [
    ['Répondre avec un diss track encore plus dur', s => { const m0 = s.p.music, q = clamp(musicSk() * .6 + rnd(0, 30)); const r = musicPerform(q, 'single'); const song = { id: m0.nid++, n: musicTitleGen('ego'), y: yearNow(), q, th: 'ego', rel: 'single', relY: yearNow(), chart: r.chart, cert: r.cert, streams: r.units, onAlbum: null }; m0.songs.push(song); const res = musicResult(song.n, r, 'single', musicUnitW()); m0.fans = Math.round(m0.fans * 1.08); return [`Tu réponds coup pour coup. ${res[0]}`, res[1]]; }],
    ['Ignorer : ça ne mérite pas de réponse', s => { s.p.music.rep = clamp(s.p.music.rep - 1); return ['Tu ne réponds pas. Certains y voient de la classe, d\'autres de la faiblesse.', 'n']; }]
  ] });
ev({ id: 'mus_occupation', title: 'Les artistes sous l\'Occupation', keep: 1,
  t: () => 'L\'occupant invite des artistes français à une tournée en Allemagne « pour l\'amitié des peuples ». Refuser peut coûter cher.',
  c: [
    ['Refuser', s => { s.p.music.resist = 1; fx({ happy: -4 }); s.p.music.rep = clamp(s.p.music.rep - 3); return ['Tu refuses. On te programme moins. À la Libération, on s\'en souviendra.', 'n']; }],
    ['Accepter la tournée', s => { s.p.music.collab = 1; const m0 = Math.round(musK() * 2); fx({ money: m0 }); return [`Tu pars en tournée (${fmt(m0)}). Les photos de toi souriant aux officiers circulent.`, 'b']; }],
    ['Continuer, mais aider la Résistance en secret', s => { s.p.music.resist = 1; s.p.flags.resistant = 1; if (chance(.15)) return arrest(rnd(1, 3), 'La Gestapo découvre des tracts cachés dans tes partitions.'); return ['Tu joues le jeu le jour, tu caches des messages dans tes partitions la nuit.', 'g']; }]
  ] });
function musicLiberation() { const p = S.p, m = p.music; if (!m || p.country !== 'FR' || yearNow() !== 1945 || p.flags.mh_lib) return; p.flags.mh_lib = 1; if (m.collab) { m.rep = clamp(m.rep - 30); fx({ happy: -15 }); say('À la Libération, ta tournée en Allemagne te rattrape : interdiction de travailler pendant un an.', 'b', 'Musique'); } else if (m.resist) { m.rep = clamp(m.rep + 10); say('On salue ton attitude pendant l\'Occupation. Les portes s\'ouvrent.', 'g', 'Musique'); } }

/* --- contrats : jusqu'à trois offres sur la table --- */
const musOfferLine = o => `${cap1(o.n)} : ${fmt(o.adv)} d'avance + ${fmt(o.sal)}/an, ${o.y} ans`;
ev({ id: 'mus_contract', title: 'Des contrats sur la table', keep: 1,
  t: (s, c) => `${c.offers.length > 1 ? `${c.offers.length} maisons de disques veulent te signer` : 'Une maison de disques veut te signer'}. ${c.offers.map(o => `${musOfferLine(o)} (${o.kind === 'major' ? 'grosse force de frappe, mais ils prennent une grosse part et imposent le rythme' : o.kind === '360' ? 'tout l\'argent tout de suite, mais ils se servent aussi sur tes concerts et ton merch' : 'peu d\'argent, mais une grosse part pour toi et la paix'}).`).join(' ')}`,
  c: [0, 1, 2].map(i => [(s, c) => `Signer : ${c.offers[i].n}`, (s, c) => musSign(c.offers[i]), (s, c) => !!(c.offers && c.offers[i])])
    .concat([['Tout refuser, rester libre', () => ['Tu préfères rester indépendant·e. Ton banquier soupire, ton intégrité sourit.', 'n']]]) });
ev({ id: 'mus_label_son', title: 'Le label veut un tube', keep: 1, if: s => !!(s.p.music && s.p.music.label && s.p.music.label.kind === 'major'),
  t: s => `${cap1(s.p.music.label.n)} te convoque : « Ton dernier disque est trop pointu. On veut un tube radio, avec un producteur à la mode. »`,
  c: [
    ['Accepter, faire un tube calibré', s => { const m = s.p.music; m.insp = clamp(m.insp + 10); const q = clamp(55 + rnd(0, 30)); m.songs.push({ id: m.nid++, n: musicTitleGen(pick(['amour', 'fete'])), y: yearNow(), q, th: 'fete', rel: null, relY: null, chart: null, cert: null, streams: 0, onAlbum: null }); m.rep = clamp(m.rep - 2); return ['Tu écris un titre taillé pour la radio, en réserve et prêt à sortir. Tes fans de la première heure lèvent un sourcil.', 'n']; }],
    ['Refuser, garder ton son', s => { const m = s.p.music; if (chance(.35) && m.label) { const n = m.label.n; m.label = null; return [`${cap1(n)} te lâche. « Divergences artistiques. » Tu gardes ton âme, pas ton contrat.`, 'b']; } m.rep = clamp(m.rep + 2); return ['Tu tiens bon. Le label grogne, mais te laisse faire. La critique adore ton intégrité.', 'g']; }]
  ] });
ev({ id: 'mus_mgr_vol', title: 'Où est passé l\'argent ?', keep: 1, if: s => !!(s.p.music && s.p.music.mgr),
  init: s => ({ n: s.p.music.mgr.n, amt: Math.min(Math.round(s.p.music.earned * .08), Math.max(0, Math.round(s.p.money * .4))) }),
  t: (s, c) => `Ton comptable est formel : ${c.n}, ton manager, a détourné ${fmt(c.amt)} en « frais divers » depuis des années.`,
  c: [
    ['Le virer et porter plainte', (s, c) => { const m = s.p.music; m.mgr = null; fx({ money: -c.amt }); if (chance(.5)) { fx({ money: Math.round(c.amt * .7) }); return [`Procès gagné : ${c.n} est condamné·e, tu récupères ${fmt(Math.round(c.amt * .7))}. Le reste a fondu en avocats.`, 'n']; } return [`Tu le vires, mais l'argent a disparu dans des sociétés écrans. Tu perds ${fmt(c.amt)}.`, 'b']; }],
    ['Fermer les yeux, il est trop utile', (s, c) => { fx({ money: -c.amt, happy: -5 }); return [`Tu passes l'éponge sur ${fmt(c.amt)}. ${c.n} te remercie d'un clin d'œil. Ça recommencera.`, 'b']; }]
  ] });
ev({ id: 'mus_patron', title: 'Une commande de ton mécène', keep: 1, if: s => !!(s.p.music && s.p.music.patron),
  t: s => `${cap1(s.p.music.patron.n)} marie sa fille et exige une œuvre nouvelle pour la cérémonie. Dans trois semaines.`,
  c: [
    ['Composer jour et nuit', s => { const m = s.p.music, q = clamp(musicSk() * .6 + m.tal * .3 + rnd(-10, 20)); fx({ health: -3 }); m.songs.push({ id: m.nid++, n: musWords(pick(['Cantate pour les noces de {qui}', 'Marche nuptiale de {V}', 'Divertimento pour un {m}'])), y: yearNow(), q, th: 'grand', rel: 'single', relY: yearNow(), chart: null, cert: null, streams: 0, onAlbum: null }); if (q >= 55) { m.patron.sal = Math.round(m.patron.sal * 1.2); m.rep = clamp(m.rep + 4); return ['L\'œuvre fait sensation à la cérémonie. Ton mécène augmente ta pension.', 'g']; } return ['L\'œuvre est jouée. Ton mécène bâille pendant le deuxième mouvement.', 'n']; }],
    ['Recycler une vieille pièce', s => { const m = s.p.music; if (chance(.4)) { const n = m.patron.n; m.patron = null; m.rep = clamp(m.rep - 4); return [`Un invité reconnaît la pièce. Scandale : ${n} te retire sa protection.`, 'b']; } return ['Personne n\'y voit que du feu. Ouf.', 'n']; }]
  ] });
ev({ id: 'mus_band_crise', title: 'Le groupe au bord de l\'implosion', keep: 1, if: s => !!(s.p.music && s.p.music.band && s.p.music.band.mem.length),
  init: s => { const b = s.p.music.band, x = b.mem.slice().sort((a, c) => a.mood - c.mood)[0]; return { first: x.first, role: x.role }; },
  t: (s, c) => `${c.first}, ${c.role} de ${s.p.music.band.n}, menace de quitter le groupe : « Je ne suis pas payé·e à ma juste valeur et je ne supporte plus personne ici. »`,
  c: [
    ['Lui donner une plus grosse part', (s, c) => { const b = s.p.music.band, x = b.mem.find(z => z.first === c.first); const g = Math.round(musK() * .5 / 10) * 10; fx({ money: -g }); if (x) x.mood = clamp(x.mood + 30); b.chem = clamp(b.chem + 8); return [`Tu lâches ${fmt(g)} et un meilleur pourcentage. ${c.first} reste. Les autres ont tout vu.`, 'n']; }],
    ['Le ou la laisser partir', (s, c) => { const m = s.p.music, b = m.band; b.mem = b.mem.filter(z => z.first !== c.first); b.chem = clamp(b.chem + 6); if (!b.mem.length) { m.exBand = { n: b.n, y: yearNow() }; m.band = null; return [`${c.first} s'en va, et avec lui ou elle le dernier membre. Te voilà seul·e : ${b.n}, c'est terminé.`, 'b']; } return [`${c.first} s'en va en claquant la porte. Le groupe continue à ${b.mem.length + 1}.`, 'b']; }],
    ['Dissoudre le groupe', s => { const m = s.p.music, n = m.band.n; m.exBand = { n, y: yearNow() }; m.band = null; m.fans = Math.round(m.fans * .7); return [`Tu annonces la fin de ${n}. Les fans pleurent, toi tu respires.`, 'b']; }]
  ] });
ev({ id: 'mus_band_ego', title: 'Envies d\'ailleurs', keep: 1, if: s => !!(s.p.music && s.p.music.band && s.p.music.band.mem.length),
  init: s => { const x = pick(s.p.music.band.mem); return { first: x.first }; },
  t: (s, c) => `Le succès monte à la tête de ${c.first} : il ou elle veut sortir un album solo « en parallèle », et la presse en fait ses choux gras.`,
  c: [
    ['L\'encourager', (s, c) => { const b = s.p.music.band; if (chance(.5)) { b.chem = clamp(b.chem + 6); return [`L'album solo de ${c.first} fait un flop poli. Il ou elle revient dans le groupe, humble et reconnaissant·e.`, 'g']; } b.chem = clamp(b.chem - 10); return [`L'album solo de ${c.first} marche très bien. Un peu trop. L'ambiance se tend.`, 'b']; }],
    ['Lui poser un ultimatum', (s, c) => { const b = s.p.music.band; if (chance(.6)) { b.chem = clamp(b.chem - 4); return [`${c.first} renonce, en boudant. Le groupe d'abord.`, 'n']; } b.mem = b.mem.filter(z => z.first !== c.first); b.chem = clamp(b.chem - 6); if (!b.mem.length) { const m = s.p.music; m.exBand = { n: b.n, y: yearNow() }; m.band = null; return [`${c.first} choisit le solo et s'en va. Plus personne : ${b.n}, c'est fini.`, 'b']; } return [`${c.first} choisit le solo et quitte le groupe.`, 'b']; }]
  ] });
ev({ id: 'mus_reformation', title: 'La reformation ?', keep: 1, if: s => !!(s.p.music && s.p.music.exBand && !s.p.music.band),
  t: s => `Un promoteur te propose une fortune pour reformer « ${s.p.music.exBand.n} » le temps d'une tournée des retrouvailles.`,
  c: [['Accepter', () => musReform()], ['Refuser : « Le passé est le passé »', s => { s.p.music.rep = clamp(s.p.music.rep + 1); return ['Tu refuses. Les fans continueront d\'espérer, c\'est ce qui fait les légendes.', 'n']; }]] });
ev({ id: 'mus_leak', title: 'Fuite !', keep: 1, if: s => !!(s.p.music && s.p.music.songs.some(x => x.rel == null)),
  init: s => { const w = s.p.music.songs.filter(x => x.rel == null).sort((a, b) => b.q - a.q)[0]; return { id: w.id, n: w.n }; },
  t: (s, c) => `« ${c.n} », pas encore sorti, a fuité sur internet. Des milliers de gens l'écoutent déjà, gratuitement, dans une version pas finie.`,
  c: [
    ['Le sortir en urgence', (s, c) => { const m = s.p.music, w = m.songs.find(x => x.id === c.id); if (!w || w.rel) return ['Le titre est déjà sorti entre-temps.', 'n']; w.q = clamp(w.q - 6); const r = musicPerform(w.q, 'single'); r.units = Math.round(r.units * 1.2); w.rel = 'single'; w.relY = yearNow(); w.chart = r.chart; w.cert = r.cert; w.streams = r.units; const res = musicResult(w.n, r, 'single', musicUnitW()); return [`Sortie surprise, à l'arrache. ${res[0]}`, res[1]]; }],
    ['Le jeter et réécrire', (s, c) => { const m = s.p.music; m.songs = m.songs.filter(x => x.id !== c.id); m.insp = clamp(m.insp + 15); return ['Tu enterres le titre. Rageant, mais ton prochain sera meilleur.', 'n']; }]
  ] });
ev({ id: 'mus_paroles', title: 'Paroles qui choquent', keep: 1,
  t: s => `${yearNow() < 1990 ? 'Une association de parents' : 'Un ministre'} s'indigne publiquement de tes paroles : « Une honte, une incitation à ${pick(['la violence', 'la débauche', 'la haine des institutions'])}. » Certaines radios te boycottent.`,
  c: [
    ['Défendre la liberté d\'expression', s => { const m = s.p.music; m.fans = Math.round(m.fans * 1.15); m.rep = clamp(m.rep + (['rap', 'punk'].includes(m.g) ? 4 : 1)); if (chance(.25)) { fx({ money: -Math.round(musK() * .5) }); return ['Ton interview fait le buzz, ton public te soutient. Tu écopes quand même d\'un procès et d\'une amende.', 'n']; } return ['Ton public fait bloc derrière toi. Le scandale fait vendre, comme toujours.', 'g']; }],
    ['T\'excuser publiquement', s => { const m = s.p.music; m.rep = clamp(m.rep - 2); m.fans = Math.round(m.fans * .95); return ['Tu t\'excuses. Les radios te reprogramment, tes fans te trouvent moins dangereux·se.', 'n']; }]
  ] });
ev({ id: 'mus_cancel', title: 'Le vieux tweet', keep: 1,
  t: () => 'Un vieux message de toi, écrit il y a dix ans, ressort. Les réseaux s\'enflamment, ton nom est en tendance pour les mauvaises raisons.',
  c: [
    ['Excuses sincères et silence radio', s => { const m = s.p.music; if (chance(.6)) { m.rep = clamp(m.rep - 2); return ['Tu t\'excuses, tu disparais un mois. L\'orage passe.', 'n']; } m.rep = clamp(m.rep - 6); m.fans = Math.round(m.fans * .9); return ['Tes excuses sont jugées « trop tardives ». Un festival te déprogramme.', 'b']; }],
    ['Assumer et contre-attaquer', s => { const m = s.p.music; if (chance(.35)) { m.fans = Math.round(m.fans * 1.1); return ['Ta contre-attaque galvanise une partie du public. Tu ressors plus clivant·e, mais plus suivi·e.', 'n']; } m.rep = clamp(m.rep - 10); m.fans = Math.round(m.fans * .8); if (s.p.music.label && s.p.music.label.kind !== 'own' && chance(.4)) { const n = m.label.n; m.label = null; return [`Ça empire. ${cap1(n)} rompt ton contrat dans la foulée.`, 'b']; } return ['Ça empire. Sponsors et partenaires prennent leurs distances.', 'b']; }]
  ] });
ev({ id: 'mus_overdose', title: 'La chute', keep: 1,
  t: () => 'Après un concert, tu t\'effondres en coulisses. Les excès de la tournée te rattrapent : hôpital, une nuit entre la vie et la mort.',
  c: [
    ['Tout arrêter un an et te soigner', s => { const m = s.p.music; fx({ health: 8, happy: -6 }); m.insp = clamp(m.insp + 25); m.last = yearNow(); s.p.flags.mus_rehab = yearNow(); return ['Cure, silence, sobriété. Tu ressors fragile mais vivant·e, avec des chansons plein la tête.', 'n']; }],
    ['« Le show must go on »', s => { fx({ health: -15 }); s.p.music.fans = Math.round(s.p.music.fans * 1.05); return ['Tu remontes sur scène trois jours plus tard. La presse parle de courage. Ton médecin, de folie.', 'b']; }]
  ] });
ev({ id: 'mus_groupie', title: 'Un·e admirateur·rice', keep: 1,
  init: s => { const g = s.p.pref === 'B' ? pick(['M', 'F']) : s.p.pref || (s.p.gender === 'M' ? 'F' : 'M'); return npc(g, Math.max(18, s.p.age - 10), s.p.age + 6); },
  t: (s, c) => `${c.first}, qui vient à tous tes concerts, t'attend après le show. Charmant·e, drôle, et connaît tes chansons mieux que toi.`,
  c: [
    ['Vivre une histoire', (s, c) => { addRel({ type: 'lover', gender: c.gender, first: c.first, last: c.last, age: c.age, rel: rnd(60, 85) }); s.p.lovers++; s.p.music.insp = clamp(s.p.music.insp + 20); fx({ happy: 10 }); return [`Toi et ${c.first}, c'est parti. La presse people a déjà la photo.`, 'g']; }],
    ['Signer un autographe, rentrer seul·e', () => { fx({ happy: 1 }); return ['Un selfie, un autographe, et tu rentres dormir. Professionnel·le.', 'n']; }]
  ] });
ev({ id: 'mus_festival', title: 'Invitation en festival', keep: 1, if: s => !!(s.p.music && musFestival()),
  init: s => { const f = pick(musFestival()); return { n: f.n, head: s.p.music.rep >= f.need + 15 }; },
  t: (s, c) => `On t'invite à jouer à ${c.n}${c.head ? ', en tête d\'affiche' : ', sur une scène secondaire'}. ${c.n === 'Woodstock' ? 'Trois jours de boue, de paix et d\'amour.' : c.n === 'le Live Aid' ? 'Un milliard de téléspectateurs, pour la bonne cause.' : ''}`,
  c: [
    ['Y aller', (s, c) => { const m = s.p.music, perf = clamp(musicSk() * .5 + m.rep * .3 + rnd(-20, 25)); const big = /Woodstock|Live Aid/.test(c.n); if (perf >= 55) { m.rep = clamp(m.rep + (c.head ? 6 : 4) + (big ? 6 : 0)); m.fans = Math.round(m.fans * (big ? 1.6 : 1.25) + 10000); s.p.fame = clamp(s.p.fame + (big ? 8 : 3)); const g = big && c.n === 'le Live Aid' ? 0 : Math.round(musK() * (c.head ? 2 : .8) * musShare('live') / 10) * 10; fx({ money: g, happy: 12 }); if (c.head) m.prizes.push(`Tête d'affiche : ${c.n} ${yearNow()}`); return [`${cap1(c.n)} : ${pick(['un set d\'anthologie', 'le public reprend tes refrains à pleins poumons', 'les images font le tour du monde'])}.${g ? ` Cachet : ${fmt(g)}.` : ' Pas de cachet : c\'était pour la cause.'}`, 'big']; } m.rep = clamp(m.rep - 2); return [`${cap1(c.n)} : problème de son, set écourté, le public part voir la scène d'à côté.`, 'b']; }],
    ['Décliner', () => ['Tu déclines. Tu regarderas les images à la télé, comme tout le monde.', 'n']]
  ] });
ev({ id: 'mus_hof', title: 'L\'hommage', keep: 1,
  t: s => `${s.p.country === 'US' || s.p.country === 'GB' ? 'Le Rock and Roll Hall of Fame' : 'La profession tout entière'} veut te rendre hommage pour l'ensemble de ta carrière : cérémonie, reprises de tes titres par la nouvelle génération, larmes garanties.`,
  c: [['Accepter, ému·e', s => { s.p.flags.mus_hof = 1; const m = s.p.music; m.prizes.push(`Hommage pour l'ensemble de sa carrière ${yearNow()}`); m.rep = clamp(m.rep + 5); s.p.fame = clamp(s.p.fame + 6); fx({ happy: 18 }); return ['La salle se lève. Des artistes que tu as inspirés reprennent tes chansons. Tu pleures, eux aussi.', 'big']; }],
    ['Refuser : « Les médailles, c\'est pour les retraités »', s => { s.p.flags.mus_hof = 1; s.p.music.rep = clamp(s.p.music.rep + 2); return ['Tu refuses. Évidemment, ça te rend encore plus culte.', 'n']; }]] });

/* ---------- Héritage ---------- */
function musicLegacy(old) {
  const m = old.music; if (!m || (!m.songs.length && !m.albums.length)) return;
  musPosthume(old);
  const all = m.songs.concat(m.albums), geniuses = all.filter(w => w.q >= 80), unk = m.rep < 45 && geniuses.length;
  const v = Math.round(all.reduce((t0, w) => t0 + Math.pow(w.q / 50, 3), 0) * MUS_BASE * polPay() * (unk ? 4 : 1) * (1 + m.rep / 40) / 10) * 10;
  if (v < 50) return;
  fx({ money: v });
  say(unk ? `Après la mort de ${old.first} ${old.last}, sa musique est redécouverte : génie incompris de son vivant, ${old.gender === 'F' ? 'elle' : 'il'} cartonne à titre posthume. ${fmt(v)} pour la famille.` : `La musique de ${old.first} ${old.last} continue de rapporter après sa mort : ${fmt(v)} en droits d'auteur pour la famille.`, 'big', 'Musique');
}

/* ---------- Interface ---------- */
function musicSection() {
  const p = S.p, m = musEnsure(p.music), y = yearNow();
  const who = lc1(gt(musicGenre().who));
  let h = kv('Style', esc(musicGenre().n)) + kv('Statut', esc(cap1(m.ret ? `${who} retraité${p.gender === 'F' ? 'e' : ''}` : `${who} · ${musRankN(m.rep)}`)));
  if (m.band) h += kv('Groupe', `${esc(m.band.n)} · ${m.band.mem.map(x => esc(x.first)).join(', ')}`) + barKV(`Alchimie du groupe (${m.band.chem})`, m.band.chem, m.band.chem < 30 ? '--bad' : '--good');
  else if (m.exBand) h += kv('Ex-groupe', esc(m.exBand.n));
  h += barKV(`Réputation (${Math.round(m.rep)})`, m.rep, '--warn') + barKV(`Technique (${musicSk()})`, musicSk(), '--good');
  if (!m.ret) h += barKV(`Inspiration (${m.insp})`, m.insp, '--s-happy');
  h += kv(cap1(fansW()), fmtN(m.fans)) + kv('Discographie', `${m.songs.filter(s => s.rel).length} titre${m.songs.filter(s => s.rel).length > 1 ? 's' : ''} · ${m.albums.length} album${m.albums.length > 1 ? 's' : ''}${m.songs.some(s => !s.rel) ? ` · ${m.songs.filter(s => !s.rel).length} en réserve` : ''}`);
  if (m.best) h += kv('Meilleur classement', m.best === 1 ? `N° 1${m.no1 > 1 ? ` (${m.no1} fois)` : ''}` : `${m.best}ᵉ`);
  const ce = ['Diamant', 'Platine', 'Or'].filter(k => m.certs[k]).map(k => `${m.certs[k]} ${k.toLowerCase()}`);
  if (ce.length) h += kv('Certifications', ce.join(' · '));
  if (m.hits.length) h += kv('Tubes', esc(m.hits.slice(-3).map(t => `« ${t} »`).join(', ')));
  if (m.bigShowN) h += kv('Plus belle salle remplie', esc(cap1(m.bigShowN)));
  if (m.label) h += kv(m.label.kind === 'own' ? 'Ton label' : 'Label', `${esc(m.label.n)}${m.label.sal ? ` · <span class="num">${fmt(m.label.sal)}</span>/an` : ''}${m.own && m.own.roster.length ? ` · ${m.own.roster.length} artiste(s)` : ''}`);
  if (m.mgr) h += kv('Manager', `${esc(m.mgr.n)} · ${Math.round(m.mgr.cut * 100)} %`);
  if (m.patron) h += kv('Mécène', `${esc(cap1(m.patron.n))} · <span class="num">${fmt(m.patron.sal)}</span>/an`);
  h += kv('Époque', `${esc(cap1(musPer(y).sup))} · on perce par ${esc(musPer(y).media)}`);
  const av = m.avant; if (av && !av.done) h += kv('Avant-garde', `${esc(musGName(av.g))} : ${av.kind === 'real' ? `${Math.max(0, MGENRES.find(g => g.id === av.g).from - y)} an(s) d'avance sur ton temps` : 'un style que personne ne connaît encore'}`);
  const cr = musCredits(); if (cr.length) h += kv('Styles inventés dans la famille', esc(cr.join(' · ')));
  if (m.prizes.length) h += kv('Prix', esc(m.prizes.slice(-4).join(' · ')) + (m.prizes.length > 4 ? ` (+${m.prizes.length - 4})` : ''));
  if (m.earned) h += kv('Gagné grâce à ta musique', `<span class="num">${fmt(m.earned)}</span>`);
  if (p.god) h += kv('Talent (caché)', `${m.tal}/100`);
  return { h: 'Carrière musicale', html: `<div class="card kv">${h}</div>`, items: mapActs(musicActions(), 'Musique', 'note', '#ff2e74') };
}
function musicStartItem() {
  const go = (g, band) => { UI.stack.length = 1; refreshSheet(true); run(() => musicStart(g, band), 'Musique'); };
  return { n: 'Te lancer dans la musique', d: 'Seul·e ou en groupe : du chant rituel au rap, en passant par l\'opéra', ic: 'note', c: '#ff2e74', rt: '›', fn: () => pushSheet(() => ({ title: 'Quel genre ?', intro: 'Choisis ton style : du chant rituel au rap, en passant par l\'opéra.',
    secs: [{ items: (musSync(), MGENRES).filter(g => musAvail(g)).map(g => ({ n: g.n, d: gt(g.who) + (musCreditOf(g.id) ? ` · inventé par ${musCreditOf(g.id).founder} en ${yearLabel(musCreditOf(g.id).y, 0)}` : '') + (musBandOK(g.id) ? ' · solo ou en groupe' : ''), rt: musBandOK(g.id) ? '›' : null,
      fn: () => musBandOK(g.id) ? pushSheet(() => ({ title: g.n, intro: 'Seul·e sous les projecteurs, ou avec une bande ? En groupe, on partage les revenus… et les engueulades.',
        secs: [{ items: [{ n: 'En solo', d: 'Tout pour toi : la gloire, l\'argent, la pression', ic: 'mic', c: '#ff2e74', fn: () => go(g.id, false) },
          { n: 'Monter un groupe', d: 'Plus fort sur scène, mais il faudra gérer les ego', ic: 'users', c: '#ff2e74', fn: () => go(g.id, true) }] }] })) : go(g.id, false) }))
      .concat([{ n: 'Inventer ton propre style', d: 'Un nom, un mélange, une ambiance, un instrument signature', ic: 'spark', c: '#f6c343', rt: '›', fn: () => pushSheet(() => musInvSheet(true)) },
        { n: 'Inventer un style avant son heure', d: 'Jouer du rock en 1900, du rap en 1950… pari risqué', ic: 'spark', c: '#f6c343', rt: '›', fn: () => pushSheet(() => ({ title: 'Avant son heure', intro: musAvantIntro(), secs: [{ items: musAvantList().map(g => ({ n: g.n, d: musAvantRisk(g), ic: 'spark', fn: () => musFormat(g.id, band => { UI.stack.length = 1; refreshSheet(true); run(() => musAvantReal(g.id, true, band), 'Musique'); }) })) }] })) }]) }] })) };
}

/* ===================== Inventer un style : le tien, ou un vrai style avant son heure ===================== */
/* S.musInv = { list: [{id,n,par:[g1,g2],mood,inst,from,founder,foundedY}], credit: {genreId: {founder,y,real,post}} }
   Stocké dans la partie (et transmis aux héritiers), pas dans le navigateur : c'est l'Histoire de cette famille-là. */
const MUS_MOODS = {
  festif: { n: 'festif', th: 'fete', d: 'qui fait danser jusqu\'au bout de la nuit' }, sombre: { n: 'sombre', th: 'rupture', d: 'sombre et mélancolique' },
  engage: { n: 'engagé', th: 'engage', d: 'qui dénonce et qui dérange' }, planant: { n: 'planant', th: 'nostalgie', d: 'planant, presque hypnotique' },
  brutal: { n: 'brutal', th: 'revolte', d: 'brutal, rapide, bruyant' }, romantique: { n: 'romantique', th: 'amour', d: 'romantique à en pleurer' },
  frime: { n: 'frimeur', th: 'ego', d: 'qui frime et qui roule des mécaniques' }
};
const musInvSt = () => { if (!S.musInv) S.musInv = { list: [], credit: {} }; return S.musInv; };
const musCustom = id => id && String(id).startsWith('mi_') && S && S.musInv ? S.musInv.list.find(e => e.id === id) : null;
const musCreditOf = id => S && S.musInv && S.musInv.credit[id] || null;
const musGName = id => (MGENRES.find(g => g.id === id) || { n: id }).n;
const musBandOK = g => BAND_OK.includes(g) || !!(musCustom(g) && musCustom(g).par.some(x => BAND_OK.includes(x)));
/* Un style officiellement né : soit c'est son époque, soit quelqu'un de la famille l'a fait naître plus tôt */
const musAvail = (g, y = yearNow()) => avail(g, y) || !!(musCreditOf(g.id) && musCreditOf(g.id).y <= y);
const musWho = n => [`Pionnier de « ${n} »`, `Pionnière de « ${n} »`];
/* Remet MGENRES en phase avec la partie en cours (on peut charger une autre sauvegarde dans la même session) */
function musSync() {
  if (typeof S === 'undefined' || !S) return;
  const L = (S.musInv && S.musInv.list) || [];
  for (let i = MGENRES.length - 1; i >= 0; i--) if (MGENRES[i].custom && !L.some(e => e.id === MGENRES[i].id)) MGENRES.splice(i, 1);
  for (const e of L) {
    let g = MGENRES.find(x => x.id === e.id);
    if (!g) { g = Object.assign(MG(e.id, e.n, e.from, null, musWho(e.n), W('morceau', 'morceaux', 'm'), 'Composer un morceau'), { custom: 1 }); MGENRES.push(g); }
    g.from = e.from;
  }
}
function musCredits() {
  const C = (S.musInv && S.musInv.credit) || {};
  return Object.entries(C).map(([id, c]) => `${musGName(id)} (${c.founder}, ${yearLabel(c.y, 0)}${c.post ? ', à titre posthume' : ''})`);
}
const musAvantOn = () => { const m = S.p.music; return !!(m && m.avant && !m.avant.done && m.g === m.avant.g); };
/* Le public ne comprend pas encore : malus, mais aussi plus de variance (flop… ou révolution) */
function musAvantPen() {
  if (!musAvantOn()) return { pen: 0, v: 0 };
  const m = S.p.music, a = m.avant, y = yearNow();
  if (a.kind === 'custom') return { pen: Math.max(0, 10 - (y - a.y0) * 1.5), v: rnd(-8, 14) };
  const gap = MGENRES.find(g => g.id === a.g).from - y;
  return gap <= 0 ? { pen: 0, v: 0 } : { pen: clamp(gap * .6, 3, 28), v: rnd(-8, 14) };
}
function musInvLock() {
  const m = S.p.music, y = yearNow();
  if (musAvantOn()) return `Ton style « ${musGName(m.avant.g)} » n'a pas encore percé`;
  if (m.invY != null && y - m.invY < 5) return `Ta dernière invention date de ${ans(y - m.invY)} : laisse-la respirer`;
  if (musicSk() < 25 && m.rep < 20) return 'Il te faut plus de métier (technique 25 ou réputation 20)';
  return null;
}
function musInvMenu() {
  return [{ n: 'Créer ton propre style', d: 'Un nom, un mélange de deux styles, une ambiance, un instrument', ic: 'spark', c: '#f6c343', fn: () => pushSheet(() => musInvSheet(false)) },
    { n: 'Jouer un vrai style avant son heure', d: musAvantList().length ? `${musAvantList().length} style(s) pas encore nés à ton époque` : 'Aucun style futur ne reste à inventer', dis: !musAvantList().length, ic: 'spark', c: '#f6c343', menu: () => musAvantList().map(g => ({ n: g.n, d: musAvantRisk(g), ic: 'spark', danger: 1, run: () => musAvantReal(g.id, false) })) }];
}
const musAvantList = (y = yearNow()) => MGENRES.filter(g => !g.custom && g.from != null && g.from > y && !musCreditOf(g.id) && (g.to == null || g.to > g.from)).sort((a, b) => a.from - b.from);
const musAvantRisk = g => { const gap = g.from - yearNow(); return `${gap} an${gap > 1 ? 's' : ''} d'avance · ${gap <= 10 ? 'risque modéré' : gap <= 30 ? 'gros pari' : gap <= 80 ? 'folie pure' : 'personne ne comprendra rien de ton vivant… ou si ?'}`; };
const musAvantIntro = () => 'Ces styles n\'existent pas encore à ton époque. Si tu les joues maintenant, le public risque de ne rien comprendre. Mais si ça prend, c\'est toi qui les auras inventés, et l\'Histoire retiendra ton nom.';
function musFormat(gid, cb) {
  if (!musBandOK(gid)) return cb(false);
  pushSheet(() => ({ title: musGName(gid), intro: 'Seul·e, ou avec une bande ?', secs: [{ items: [{ n: 'En solo', ic: 'mic', c: '#ff2e74', fn: () => cb(false) }, { n: 'Monter un groupe', ic: 'users', c: '#ff2e74', fn: () => cb(true) }] }] }));
}
const musInstList = (y = yearNow()) => y < 1400 ? ['la flûte en os', 'le tambour', 'la lyre', 'la vielle', 'les cloches'] : y < 1900 ? ['la vielle à roue', 'le luth', 'le violon', 'l\'accordéon', 'le clavecin', 'la cornemuse'] : y < 1950 ? ['le banjo', 'le saxophone', 'la contrebasse', 'l\'accordéon', 'le piano bastringue', 'le violon'] : y < 2000 ? ['la guitare électrique', 'le synthétiseur', 'la boîte à rythmes', 'la basse slappée', 'l\'orgue Hammond', 'les platines'] : ['le vocodeur', 'des samples de jeux vidéo', 'l\'ordinateur portable', 'la guitare électrique', 'le synthé modulaire', 'des bruits de la ville'];
function musInvSheet(start) {
  const y = yearNow(), G0 = (musSync(), MGENRES).filter(g => musAvail(g, y) && !g.custom).concat(MGENRES.filter(g => g.custom && musAvail(g, y)));
  const opt = (L, sel) => L.map(([v, n]) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(n)}</option>`).join('');
  const gl = G0.map(g => [g.id, g.n]), a0 = gl[0] ? gl[0][0] : '', a1 = gl[1] ? gl[1][0] : a0;
  const html = `<div class="field"><label for="miName">Nom de ton style</label><input id="miName" maxlength="30" placeholder="ex. Néo-guinguette, Trap médiévale…" autocomplete="off" enterkeyhint="done"></div>
    <div class="row2"><div class="field"><label for="miP1">Mélange de…</label><select id="miP1">${opt(gl, a0)}</select></div><div class="field"><label for="miP2">…et de</label><select id="miP2">${opt(gl, a1)}</select></div></div>
    <div class="row2"><div class="field"><label for="miMood">Ambiance</label><select id="miMood">${opt(Object.entries(MUS_MOODS).map(([k, v]) => [k, cap1(v.n)]), 'festif')}</select></div><div class="field"><label for="miInst">Instrument signature</label><select id="miInst">${opt(musInstList(y).map(i => [i, cap1(i)]), musInstList(y)[0])}</select></div></div>
    ${start ? `<div class="field"><label for="miFmt">Format</label><select id="miFmt"><option value="solo">En solo</option><option value="band">En groupe</option></select></div>` : ''}
    <p class="fine" style="margin:4px 0 0">Un style tout neuf déroute le public au début. S'il prend, tu en deviens ${G('le père officiel', 'la mère officielle')}.</p>`;
  return { title: 'Inventer un style', intro: 'Donne-lui un nom et une identité.', secs: [{ html, items: [{ n: 'Créer ce style', ic: 'spark', c: '#f6c343', fn: () => {
    const v = id => (document.getElementById(id) || {}).value;
    const name = (v('miName') || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    if (name.length < 2) return toast('Donne un nom à ton style');
    if (MGENRES.some(g => g.n.toLowerCase() === name.toLowerCase())) return toast('Ce style existe déjà');
    const p1 = v('miP1'), p2 = v('miP2'), mood = v('miMood'), inst = v('miInst'), band = v('miFmt') === 'band';
    UI.stack.length = 1; refreshSheet(true);
    run(() => musCreate({ name, p1, p2, mood, inst }, start, band), 'Musique');
  } }] }] };
}
function musCreate(o, start, band) {
  const p = S.p, y = yearNow(), I = musInvSt();
  if (!start && musInvLock()) return [musInvLock(), 'x'];
  if (start && p.music && !p.music.ret) return ['Tu as déjà une carrière musicale.', 'x'];
  const e = { id: 'mi_' + uid(), n: o.name, par: [o.p1, o.p2 || o.p1].filter((x, i, a) => x && a.indexOf(x) === i), mood: MUS_MOODS[o.mood] ? o.mood : 'festif', inst: o.inst || musInstList(y)[0], from: 99999, founder: `${p.first} ${p.last}`, foundedY: y };
  if (!e.par.length) e.par = ['chanson'];
  I.list.push(e); musSync();
  const mix = e.par.map(musGName).join(' et de '), M = MUS_MOODS[e.mood];
  let pre = '';
  if (start) { const r = musicStart(e.id, band); if (r[1] === 'x') return r; pre = r[0].replace(/^Te voilà [^.]*\. /, '').replace(/^Tu montes un groupe/, 'Et tu montes un groupe pour le jouer') + ' '; }
  else { const m = p.music; m.g = e.id; m.pivotY = y; m.rep = clamp(m.rep * .85); m.fans = Math.round(m.fans * .8); m.insp = 100; }
  const m = p.music; m.avant = { g: e.id, kind: 'custom', y0: y }; m.invY = y;
  return [`Tu inventes « ${e.n} » : un mélange de ${mix}, ${M.d}, porté par ${e.inst}. Pour l'instant, personne ne sait vraiment ce que c'est, à part toi. ${start ? pre : 'Une partie de ton public ne suit pas.'}`.trim(), 'big'];
}
function musAvantReal(gid, start, band) {
  const p = S.p, y = yearNow(), g = MGENRES.find(x => x.id === gid);
  if (!start && musInvLock()) return [musInvLock(), 'x'];
  if (!g || musAvail(g, y)) return ['Ce style existe déjà à ton époque.', 'x'];
  const gap = g.from - y;
  if (start) { const r = musicStart(gid, band); if (r[1] === 'x') return r; }
  else { const m = p.music; m.g = gid; m.pivotY = y; m.rep = clamp(m.rep * .8); m.fans = Math.round(m.fans * .7); m.insp = 100; }
  const m = p.music; m.avant = { g: gid, kind: 'real', y0: y }; m.invY = y;
  return [`Tu te mets au ${lc1(g.n)}, en ${yearLabel(y, 0)}. Normalement, ça n'existe pas avant ${yearLabel(g.from, 0)} : tu as ${gap} ans d'avance. ${gap > 40 ? 'Les gens te regardent comme si tu venais d\'une autre planète.' : gap > 15 ? 'Le public ne sait pas s\'il doit danser ou appeler un médecin.' : 'Certains trouvent ça bizarre. D\'autres tendent l\'oreille.'}`, 'big'];
}
/* Chaque année : ça prend… ou pas */
function musAvantYear() {
  if (!musAvantOn()) return;
  const p = S.p, m = p.music, a = m.avant, y = yearNow();
  if (a.kind === 'real') {
    const g = MGENRES.find(x => x.id === a.g);
    if (y >= g.from) { a.done = 1; m.rep = clamp(m.rep + 8); m.prizes.push(`Précurseur du ${lc1(g.n)}`); say(`Le ${lc1(g.n)} explose enfin, comme prévu par l'Histoire… et tout le monde se souvient que tu en jouais depuis ${ans(y - a.y0)}. On te salue comme ${G('un précurseur', 'une précurseuse')}.`, 'big', 'Musique'); return; }
  } else if (y - a.y0 >= 15) { a.done = 1; m.rep = clamp(m.rep + 2); say(`« ${musGName(a.g)} » n'est jamais devenu un phénomène, mais une poignée de fans en a fait un culte. Plus personne ne trouve ça bizarre, en tout cas pas eux.`, 'n', 'Musique'); return; }
  const pen = musAvantPen().pen;
  if (chance(Math.max(.01, .03 + m.rep / 400 - pen / 200))) queue('mus_revolution');
}
function musRevolution(claim) {
  const p = S.p, m = p.music, a = m.avant, y = yearNow(), I = musInvSt();
  if (!a || a.done) return ['Le moment est passé.', 'n'];
  a.done = 1;
  const g = MGENRES.find(x => x.id === a.g), real = a.kind === 'real', ahead = real ? g.from - y : 0;
  I.credit[a.g] = { founder: `${p.first} ${p.last}`, y, real };
  const c = musCustom(a.g); if (c) c.from = y;
  musSync();
  m.rep = clamp(m.rep + 18); p.fame = clamp(p.fame + (claim ? 18 : 12)); m.fans = Math.round(m.fans * 3 + 20000);
  m.prizes.push(`${G('Inventeur', 'Inventrice')} du ${lc1(g.n)} (${yearLabel(y, 0)})`);
  musScene(); for (let k = 0; k < 2; k++) { const x = npc(null, 16, 30); m.scene.push({ n: `${x.first} ${x.last}`, rep: rnd(20, 55) }); }
  fx({ happy: 20 });
  return [`RÉVOLUTION. Ton ${lc1(g.n)} déferle : tout le monde veut sonner comme toi, des dizaines de jeunes artistes t'imitent déjà. ${real ? `L'Histoire change : le ${lc1(g.n)} naît en ${yearLabel(y, 0)}, ${ahead} ans plus tôt que prévu, et c'est ton nom qui restera dans les livres.` : `« ${g.n} » est désormais un vrai style, et tu en es ${G('le père officiel', 'la mère officielle')}.`} ${claim ? 'Tu le rappelles à chaque interview. Ça agace, mais personne ne l\'oubliera.' : 'Tu restes modeste. Les autres le disent pour toi.'}`, 'big'];
}
ev({ id: 'mus_revolution', title: 'Ça prend !', keep: 1, if: () => musAvantOn(),
  t: () => { const m = S.p.music, n = musGName(m.avant.g); return `Quelque chose se passe : ton ${m.avant.kind === 'real' ? lc1(n) : `« ${n} »`} commence à être repris partout. Les radios, les jeunes, la presse : tout le monde en parle. C'est le moment ou jamais.`; },
  c: [['Revendiquer haut et fort la paternité', () => musRevolution(true)], ['Laisser la musique parler', () => musRevolution(false)]] });
/* Mort avant que le monde comprenne : parfois, on redécouvre après */
function musPosthume(old) {
  const m = old.music; if (!m || !m.avant || m.avant.done || !S.musInv && !old) return;
  const a = m.avant, g = MGENRES.find(x => x.id === a.g); if (!g || musCreditOf(a.g)) return;
  const y = yearNow(); if (a.kind === 'real' && y >= g.from) return;
  if (!chance(.5)) return;
  const I = musInvSt(); I.credit[a.g] = { founder: `${old.first} ${old.last}`, y, real: a.kind === 'real', post: 1 };
  const c = musCustom(a.g); if (c) c.from = y; musSync();
  say(`Après la mort de ${old.first} ${old.last}, ses enregistrements de ${a.kind === 'real' ? lc1(g.n) : `« ${g.n} »`} sont redécouverts : on ${old.gender === 'F' ? 'la' : 'le'} proclame ${old.gender === 'F' ? 'inventrice' : 'inventeur'} du style, à titre posthume.`, 'big', 'Musique');
}
