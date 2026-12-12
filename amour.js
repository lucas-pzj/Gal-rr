/* ===== GALÈRE v5.53 — l'Amour : le rencard en mini-jeu (lieu, tenue, conversation, imprévus), les applis et
   les rencontres de chaque époque (du Minitel à l'entremetteuse), les demandes en mariage et les ruptures à la carte,
   les couples libres, les amours de stars et paparazzis, le détective privé et les vengeances d'ex. Trash, mais tout public. ===== */

const prefG = () => { const p = S.p; return p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'); };
const amT = x => ag(x, 'il', 'elle'), amTT = x => ag(x, 'Il', 'Elle');
/* Quitter l'ancien partenaire en commençant une nouvelle histoire, sauf si vous êtes en couple libre */
function amNewLover(x, rel) {
  const old = partner(); let line = '';
  if (old && !old.open) { old.type = 'ex'; old.rel = clamp(old.rel - 40); line = ` ${old.first} l'a appris ${yearNow() >= 2010 ? 'sur Instagram' : 'par la commère du village'}.`; }
  else if (old && old.open) line = ` ${old.first} est au courant : vous êtes en couple libre. ${amTT(old)} veut juste savoir si ${x.first} est sympa.`;
  const r = addRel({ type: 'lover', gender: x.gender, first: x.first, last: x.last, age: x.age, rel: clamp(rel) });
  if (x.star) r.star = x.star; if (x.taste) r.taste = x.taste; if (x.ftype) r.ftype = x.ftype;
  S.p.lovers = (S.p.lovers || 0) + 1; return [r, line];
}

/* ---------- Le rencard : lieu, tenue, conversation ---------- */
const VIBES = { chic: 'les endroits chics', fun: 'rigoler', calme: 'le calme', nature: 'la nature', culture: 'la culture' };
function dateLieux(y = yearNow()) {
  if (y < -3000) return [['Une balade jusqu\'à la rivière', 0, 'nature'], ['Une veillée autour du feu', 0, 'calme'], ['Une partie de chasse', 0, 'fun'], ['La grotte peinte', 0, 'culture']];
  if (y < 1500) return [['Une promenade au bord de la rivière', 0, 'nature'], ['La foire du bourg', 30, 'fun'], ['La taverne', 60, 'chic'], ['Le parvis de l\'église', 0, 'calme'], ['Un jongleur sur la place', 20, 'culture']];
  if (y < 1880) return [['Une promenade au jardin public', 0, 'nature'], ['Le bal', 80, 'fun'], ['Un souper à l\'auberge', 150, 'chic'], ['Le théâtre', 120, 'culture'], ['Un tour en barque', 40, 'calme']];
  if (y < 1960) return [['Une guinguette au bord de l\'eau', 60, 'fun'], ['Le cinématographe', 40, 'culture'], ['Un grand restaurant', 300, 'chic'], ['Un pique-nique à la campagne', 20, 'nature'], ['Un salon de thé', 50, 'calme']];
  if (y < 2005) return [['Un resto chic', 250, 'chic'], ['Le cinéma', 40, 'culture'], ['La fête foraine', 60, 'fun'], ['Un pique-nique au parc', 20, 'nature'], ['Le bowling', 50, 'fun'], ['Un musée', 30, 'culture'], ['Un petit café tranquille', 25, 'calme']];
  return [['Un resto gastronomique', 300, 'chic'], ['Un escape game', 70, 'fun'], ['Un kebab puis une balade', 25, 'calme'], ['Une rando au lever du soleil', 0, 'nature'], ['Une expo immersive', 50, 'culture'], ['Un bar à jeux de société', 40, 'fun'], ['Un rooftop au coucher du soleil', 120, 'chic']];
}
const TENUES = () => { const y = yearNow(); return y < 1880
  ? [['Tes habits du dimanche', 'chic'], ['Ta tenue de tous les jours, propre', 'calme'], ['Ton plus beau chapeau à plumes', 'fun'], ['Des habits pratiques pour marcher', 'nature']]
  : [['Classe : chemise repassée, chaussures cirées', 'chic'], ['Décontracté : jean et baskets propres', 'calme'], ['Original : ta veste à motifs ananas', 'fun'], ['Sportif : prêt·e pour l\'aventure', 'nature'], ['Intello : lunettes et écharpe', 'culture']]; };
const DATE_INC = [
  { t: 'Tu renverses ton verre sur %s.', c: [['En rire et proposer ta veste', 10, 'Vous éclatez de rire. Ta maladresse devient la blague de la soirée.'], ['Accuser la table bancale', -8, '« La table, vraiment ? » La température baisse de deux degrés.']] },
  { t: 'L\'ex de %s est assis·e à la table d\'à côté.', c: [['Lui faire un petit signe aimable', 6, 'Tu as été impeccable. L\'ex a fini par partir, sans avoir réussi à te déstabiliser.'], ['Changer de table en vitesse', -4, 'Vous déménagez trois fois. Le serveur ne sait plus où vous êtes.']] },
  { t: 'Au moment de payer, %s.', pay: 1, c: [['Proposer de faire la vaisselle', 4, 'Le patron a accepté. Vous avez fait la vaisselle à deux. Étrangement romantique.'], ['Faire semblant d\'avoir oublié ton portefeuille', -10, 'Personne n\'est dupe. La note est réglée, ta dignité un peu moins.']] },
  { t: 'Ta mère t\'appelle pour la troisième fois.', y: 1990, c: [['Décrocher et dire que tu la rappelles', 3, 'Ta mère a dit « amuse-toi bien, et mets un pull ». Ton rencard a trouvé ça mignon.'], ['Couper ton téléphone', 0, 'Tu coupes. Tu passeras la soirée à te demander si quelqu\'un est mort.']] },
  { t: 'Un musicien s\'incruste à votre table et joue une sérénade.', c: [['Chanter avec lui', 8, 'Tu chantes faux et fort. Tout le monde applaudit, surtout par pitié, mais quand même.'], ['Lui donner une pièce pour qu\'il parte', -2, 'Il part. Il revient. Il a compris que ça rapportait.']] },
  { t: 'Il se met à pleuvoir des cordes.', c: [['Danser sous la pluie', 10, 'Vous êtes trempé·es jusqu\'aux os. C\'est le meilleur moment de la soirée.'], ['Courir vous abriter', 2, 'Abri de bus, vingt minutes, à parler de tout. Pas mal du tout.']] },
  { t: 'Tu as un morceau de salade coincé entre les dents depuis le début.', c: [['En rire franchement', 6, 'Tu ris. %s rit. Le morceau de salade, lui, ne rit pas.'], ['Faire comme si de rien n\'était', -6, 'Tu souris encore plus. C\'est pire.']] }
];
const DATE_LINES = { drole: 'Raconter ton pire rencard', roman: 'Faire un compliment sincère', intello: 'Parler du livre que tu lis', aventure: 'Proposer un voyage improvisé' };
function mgDate(o) {
  const p = S.p, x = o.x, r = o.r || null, y = yearNow();
  x.taste = x.taste || pick(Object.keys(VIBES)); x.ftype = x.ftype || pick(Object.keys(FLIRT_TYPES));
  const st = { lv: r ? clamp(35 + r.rel / 3) : 40, phase: 'lieu', turn: 0, log: [], inc: chance(.65) ? pick(DATE_INC.filter(i => !i.y || y >= i.y)) : null };
  const who = `${x.first}${x.age ? `, ${x.age} ans` : ''}`;
  const FT = { drole: ['drôle', 'drôle'], roman: ['romantique', 'romantique'], intello: ['intello', 'intello'], aventure: ['aventurier', 'aventurière'] }[x.ftype], F = x.gender === 'F';
  const hint = F ? `On dit qu'elle aime ${VIBES[x.taste]}, et qu'elle est plutôt ${FT[1]}.` : `On dit qu'il aime ${VIBES[x.taste]}, et qu'il est plutôt ${FT[0]}.`;
  const bump = d => { st.lv = clamp(st.lv + d); };
  const head = () => `<h2>Rencard avec ${esc(who)}</h2><div class="sub">${esc(hint)}</div><div class="lbl">Feeling</div><div class="meter"><b style="width:${st.lv}%"></b></div>`;
  const quit = () => mgFinish(() => { if (r) r.rel = clamp(r.rel - 6); return ['Tu as annulé à la dernière minute. Prétexte : une grand-tante malade. Tu n\'as pas de grand-tante.', 'b']; }, 'Amour');
  const paint = () => {
    let body = '';
    if (st.phase === 'lieu') {
      const L = dateLieux().sort(() => R() - .5).slice(0, 4);
      st.opts = L; body = `<div class="lbl">Où l'emmener ?</div><div class="btns" style="grid-template-columns:1fr">${L.map(([n, c], i) => { const cost = Math.round(c * crimeScale() * C().cost); return `<button class="b" data-o="${i}" style="text-align:left"${p.age >= 18 && p.money < cost ? ' disabled' : ''}>${esc(n)}${cost ? ` · ${esc(fmt(cost))}` : ' · gratuit'}</button>`; }).join('')}</div>`;
    } else if (st.phase === 'tenue') {
      const T = TENUES(); st.opts = T; body = `<div class="msg">${esc(st.msg || '')}</div><div class="lbl">Ta tenue ?</div><div class="btns" style="grid-template-columns:1fr">${T.map(([n], i) => `<button class="b" data-o="${i}" style="text-align:left">${esc(n)}</button>`).join('')}</div>`;
    } else if (st.phase === 'inc') {
      const I = st.inc; st.opts = I.c;
      const t = I.pay ? I.t.replace('%s', y >= 1970 ? 'ta carte est refusée' : 'ta bourse est vide') : I.t.replace('%s', x.first);
      body = `<div class="chat">${st.log.map(([me, t]) => `<div class="bub ${me ? 'me' : 'her'}">${esc(t)}</div>`).join('')}</div><div class="msg">${esc(t)}</div><div class="btns" style="grid-template-columns:1fr">${I.c.map(([n], i) => `<button class="b" data-o="${i}" style="text-align:left">${esc(n)}</button>`).join('')}</div>`;
    } else {
      const ks = Object.keys(DATE_LINES).sort(() => R() - .5).slice(0, 3);
      st.opts = ks.map(k => [k, pick([DATE_LINES[k], pick(FLIRT_LINES[k]).replace(/·e\b/g, x.gender === 'F' ? 'e' : '')])]);
      body = `<div class="chat">${st.log.map(([me, t]) => `<div class="bub ${me ? 'me' : 'her'}">${esc(t)}</div>`).join('')}</div>` + (st.turn < 3 ? `<div class="btns" style="grid-template-columns:1fr">${st.opts.map(([k, t], i) => `<button class="b" data-o="${i}" style="text-align:left">${esc(t)}</button>`).join('')}</div>` : '<div class="btns"><button class="b p" id="end">Finir la soirée</button></div>');
    }
    const box = mgOpen(head() + body + '<div class="btns"><button class="b" id="q">Annuler le rencard</button></div>');
    const chat = box.querySelector('.chat'); if (chat) chat.scrollTop = chat.scrollHeight;
    box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => pickOpt(+b.dataset.o));
    const e = box.querySelector('#end'); if (e) e.onclick = end;
    box.querySelector('#q').onclick = quit;
  };
  const pickOpt = i => {
    if (st.phase === 'lieu') {
      const [n, c, v] = st.opts[i], cost = Math.round(c * crimeScale() * C().cost); if (cost && p.age >= 18) fx({ money: -cost });
      st.lieu = n; bump(v === x.taste ? rnd(12, 18) : rnd(-4, 4)); st.msg = v === x.taste ? `${x.first} a les yeux qui brillent en voyant l'endroit.` : `${x.first} regarde l'endroit poliment. Juste poliment.`;
      st.phase = 'tenue';
    } else if (st.phase === 'tenue') {
      const [n, v] = st.opts[i]; const ok = v === x.taste || (v === 'calme' && x.taste !== 'chic');
      bump((ok ? rnd(6, 12) : rnd(-6, 2)) + (p.st.looks - 50) / 10); st.log.push([0, ok ? pick(['Tu es très bien comme ça.', 'J\'adore ta tenue.', 'Ça te va trop bien.']) : pick(['Original, ta tenue…', 'Tu sors d\'un mariage ?', 'Tu t\'es habillé·e dans le noir ?'].map(t => t.replace(/·e\b/g, p.gender === 'F' ? 'e' : '')))]);
      st.phase = 'talk';
    } else if (st.phase === 'inc') {
      const [n, d, t] = st.opts[i]; st.log.push([1, n]); st.log.push([0, t.replace('%s', x.first).replace(/·e\b/g, p.gender === 'F' ? 'e' : '').replace(/·es\b/g, 's')]); bump(d + (hid('charm') - 50) / 10); st.inc = null; st.phase = 'talk';
    } else {
      const [k, t] = st.opts[i]; st.log.push([1, t]);
      const d = (k === x.ftype ? rnd(10, 18) : rnd(-10, 5)) + (hid('charm') - 50) / 8;
      bump(d); st.log.push([0, pick(d > 8 ? ['Haha, j\'adore.', 'Tu es vraiment quelqu\'un, toi.', 'Raconte-moi encore.'] : d > -3 ? ['Ah oui ?', 'C\'est mignon.', 'Mmh, d\'accord.'] : ['Euh…', 'On peut changer de sujet ?', 'Tu fais souvent ça ?'])]);
      st.turn++; if (st.turn === 1 && st.inc) st.phase = 'inc';
    }
    paint();
  };
  const end = () => mgFinish(() => dateResult(x, r, st.lv, st.lieu), 'Amour');
  paint();
}
function dateResult(x, r, lv, lieu) {
  const p = S.p;
  if (r) {
    r.rel = clamp(r.rel + Math.round((lv - 50) / 3)); fx({ happy: lv >= 60 ? rnd(5, 10) : -3 });
    if (lv >= 85) return [pick([`Soirée magique avec ${r.first}. Vous êtes rentré·es à pied en refaisant le monde, et en vous tenant la main.`, `${r.first} t'a dit « c'était parfait ». Tu ne l'avais jamais entendu dire ça d'autre chose qu'une pizza.`]), 'g'];
    if (lv >= 55) return [`Bonne soirée avec ${r.first}. Rien d'inoubliable, mais vous avez ri, et c'est déjà beaucoup.`, 'g'];
    return [`Soirée ratée avec ${r.first}. Vous êtes rentré·es chacun·e sur son téléphone.`, 'b'];
  }
  if (lv >= 65) { const [nr, line] = amNewLover(x, lv); fx({ happy: 12 }); return [`${x.first} t'embrasse à la fin de la soirée. Vous êtes ensemble !${line}`, 'g']; }
  if (lv >= 45) { addRel({ type: 'friend', gender: x.gender, first: x.first, last: x.last, age: x.age, rel: rnd(40, 60) }); fx({ happy: 2 }); return [`${x.first} a passé une bonne soirée, mais « en ami·e ». Tu repars avec un nouveau pote et un léger goût d'inachevé.`.replace('ami·e', ag(x, 'ami', 'amie')), 'n']; }
  fx({ happy: -6 }); return [pick([`${x.first} a commandé un taxi avant le dessert.`, `${x.first} t'a dit « on reste en contact ». Vous ne resterez pas en contact.`, `${x.first} a reçu un « appel urgent » au bout de vingt minutes. Son téléphone n'avait pas sonné.`]), 'b'];
}
/* La rencontre classique débouche maintenant sur un vrai rencard */
(() => { const E = EV.date_app; if (!E) return; const i = E.c.findIndex(c => typeof c[0] === 'function'); if (i < 0) return;
  E.c[i] = [E.c[i][0], (s, c) => { setTimeout(() => mgDate({ x: c }), 0); return ['', 'q']; }, E.c[i][2]]; })();

/* ---------- Les applis et les rencontres de chaque époque ---------- */
const SWIPE_BIOS = {
  app: ['Si tu n\'aimes pas mon chien, swipe à gauche. Lui non plus ne t\'aimera pas.', '1 m 80 parce que l\'appli me l\'a demandé.', 'Photo de groupe : à toi de deviner lequel c\'est.', 'En train de me reconstruire (depuis 2016).', 'Fan de randonnée (jusqu\'au frigo).', 'Cherche quelqu\'un pour finir mes plats de pâtes.', 'Ma mère a choisi mes photos.', 'Ici pour une vraie histoire, pas pour vendre des cryptos.', 'Je réponds en trois jours ouvrés.', 'Photo avec un poisson : oui, je l\'ai relâché.', 'Mes amis disent que je suis drôle. Mes amis mentent souvent.', 'Je parle quatre langues, dont le langage des chats.'],
  site: ['Cherche âme sœur sérieuse. Pas de chaînes de mails svp.', 'Webcam disponible (0,3 mégapixel).', 'Mon pseudo est un jeu de mots, je te laisse le trouver.', 'J\'aime les balades, les DVD et les sonneries polyphoniques.', 'Ajoute-moi sur MSN, mon statut est très profond.', 'Photo prise avec un appareil jetable puis scannée.'],
  minitel: ['JH sympa cherche JF pour discuter, pas de farceurs.', 'Pseudo : CAPITAINE_78. Aime la moto et Goldorak.', 'JF rigolote cherche quelqu\'un qui ne raccroche pas au bout de 2 minutes. C\'est cher.', 'Veuf, 52 ans, cherche dame pour belote et sorties.', 'Pseudo : ETOILE_DU_NORD. Tape 2 fois si tu es sérieux.'],
  annonce: ['Instituteur, 34 ans, sérieux, cherche demoiselle aimant la lecture. Écrire au journal, réf. 412.', 'Veuve, bonne cuisinière, cherche monsieur propre sur lui. Moustache acceptée.', 'Jeune homme, situation stable aux Postes, cherche compagne pour la vie et le dimanche.', 'Demoiselle de bonne famille cherche mari qui ne ronfle pas. Preuves exigées.', 'Fermier, 40 hectares, cherche épouse aimant les vaches et le grand air.'],
  marieuse: ['« Un bon parti : sa tante est veuve et sans enfants. »'], marieuseM: ['« Une perle : il a toutes ses dents et une vache. »', '« Il est un peu timide, mais il possède un moulin. »', '« Un bon parti : sa tante est veuve et sans enfants. »'], marieuseF: ['« Elle brode comme une fée et son père a une charrette. »', '« Elle chante à la messe. Fort. »', '« Un bon parti : sa tante est veuve et sans enfants. »']
};
const SWIPE_FLAGS = ['A un chat qui s\'appelle comme son ex', 'Met de l\'ananas sur la pizza', 'Dit « bon appétit » en raccrochant', 'Collectionne les cuillères souvenirs', 'Ne regarde jamais la fin des films', 'Fait de la course à pied à 5 h du matin', 'Chante sous la douche, très fort', 'Parle de son ex dans sa bio'];
const SWIPE_JOBS = () => yearNow() < 1950 ? [['Boulanger', 'Boulangère'], ['Clerc de notaire', 'Couturière'], ['Instituteur', 'Institutrice'], ['Facteur', 'Factrice'], ['Fermier', 'Fermière']] : [['Infirmier', 'Infirmière'], ['Développeur', 'Développeuse'], ['Prof de yoga', 'Prof de yoga'], ['Comptable', 'Comptable'], ['Pompier', 'Pompière'], ['Influenceur', 'Influenceuse'], ['Chauffeur de bus', 'Chauffeuse de bus'], ['Boulanger', 'Boulangère']];
function mgSwipe(kind) {
  const p = S.p, n = kind === 'marieuse' ? 3 : 6, lst = [];
  for (let i = 0; i < n; i++) { const g = prefG(), x = npc(g, Math.max(18, p.age - 8), p.age + 8); x.looks = rnd(10, 95); x.bio = pick(SWIPE_BIOS[kind === 'marieuse' ? 'marieuse' + g : kind]); x.flag = pick(SWIPE_FLAGS); const J0 = pick(SWIPE_JOBS()); x.job = g === 'F' ? J0[1] : J0[0]; lst.push(x); }
  const st = { i: 0, matches: [] }, label = { app: 'Swipe', site: 'Profils', minitel: '3615 AMOUR', annonce: 'Petites annonces', marieuse: 'L\'entremetteuse' }[kind];
  const paint = () => {
    if (st.i >= lst.length) {
      const box = mgOpen(`<h2>${esc(label)}</h2><div class="sub">${st.matches.length ? `${st.matches.length} ${kind === 'app' || kind === 'site' ? 'match' : 'réponse'}${st.matches.length > 1 ? 's' : ''} ! Avec qui proposer un rencard ?` : 'Personne n\'a répondu. Ton profil est peut-être trop honnête.'}</div>
        <div class="btns" style="grid-template-columns:1fr">${st.matches.map((x, i) => `<button class="b p" data-m="${i}" style="text-align:left">${esc(x.first)}, ${x.age} ans · ${esc(x.job)}</button>`).join('')}</div><div class="btns"><button class="b" id="q">Fermer</button></div>`);
      box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => mgDate({ x: st.matches[+b.dataset.m] }));
      box.querySelector('#q').onclick = () => mgFinish(() => [st.matches.length ? 'Tu as laissé tes matchs en vu. Ils ne l\'oublieront pas.' : 'Zéro réponse. Tu supprimes l\'appli. Tu la réinstalles dans trois jours.', 'n'], 'Amour');
      return;
    }
    const x = lst[st.i];
    const box = mgOpen(`<h2>${esc(label)}</h2><div class="sub">${st.i + 1} / ${lst.length}</div>
      <div class="card" style="width:auto;height:auto;display:block;padding:16px;text-align:left;font:15px/1.4 system-ui;color:#111"><b style="font-size:20px">${esc(x.first)}, ${x.age} ans</b><br><span style="opacity:.7">${esc(x.job)}</span><p style="margin:10px 0">${esc(x.bio)}</p><div style="font-size:13px;opacity:.75">Physique : ${x.looks > 70 ? 'à tomber' : x.looks > 40 ? 'mignon·ne'.replace('·ne', x.gender === 'F' ? 'ne' : '') : 'charme discret'}<br>Petit détail : ${esc(x.flag)}</div></div>
      <div class="btns"><button class="b" id="no">✕ Non merci</button><button class="b p" id="yes">♥ Oui !</button></div><div class="btns"><button class="b" id="q">Arrêter</button></div>`);
    box.querySelector('#no').onclick = () => { st.i++; paint(); };
    box.querySelector('#yes').onclick = () => { if (chance(.35 + (p.st.looks - 50) / 140 + (hid('charm') - 50) / 250 + (kind === 'marieuse' ? .3 : -.07) - (x.looks > 75 ? .15 : 0))) st.matches.push(x); st.i++; paint(); };
    box.querySelector('#q').onclick = () => { st.i = lst.length; paint(); };
  };
  paint();
}
const RENCONTRES = () => { const y = yearNow(); const L = [];
  if (y >= 2012) L.push({ n: 'Appli de rencontre', d: 'Swiper des profils', k: 'app' });
  if (y >= 1997 && y < 2016) L.push({ n: 'Site de rencontre', d: 'Des profils et des pseudos douteux', k: 'site' });
  if (y >= 1985 && y < 1999) L.push({ n: 'Le Minitel : 3615 AMOUR', d: () => `La minute coûte ${fmt(rcost(5))}`, k: 'minitel', c: 5 });
  if (y >= 1880 && y < 2010) L.push({ n: 'Les petites annonces du journal', d: 'Écrire au journal et attendre les réponses', k: 'annonce', c: 10 });
  if (y < 1960) L.push({ n: 'Passer par l\'entremetteuse', d: () => `Elle connaît tout le monde. ${fmt(rcost(40))}`, k: 'marieuse', c: 40 });
  if (y >= 1950 && y < 2012) L.push({ n: 'Agence matrimoniale', d: () => `Sérieux garanti. ${fmt(rcost(300))}`, k: 'annonce', c: 300 });
  if (y >= 2000) L.push({ n: 'Speed dating', d: 'Sept minutes pour convaincre', k: 'app', c: 30 });
  return L; };
ACTIVITIES.push({ id: 'rencontres', cat: 'amour', ic: 'heart', n: 'Rencontres', d: () => yearNow() >= 2012 ? 'Applis, speed dating…' : yearNow() >= 1985 ? 'Minitel, annonces, agences…' : 'Annonces, entremetteuse…', w: 'free',
  ok: p => p.age >= 18, why: () => 'Dès 18 ans',
  menu: () => RENCONTRES().map(m => ({ n: m.n, d: typeof m.d === 'function' ? m.d() : m.d, run: () => {
    if (lim('rencontres', 3)) return ['Assez de rencontres pour cette année. Ton cœur demande une pause.', 'x'];
    if (!S.p.pref) { queue('date_app'); return ['', 'q']; }
    if (m.c) { const e = pay(rcost(m.c)); if (e) return [e, 'x']; }
    setTimeout(() => mgSwipe(m.k), 0); return ['', 'q']; } })) });
const rcostA = n => Math.round(n * crimeScale() * C().cost);

/* ---------- Actions sur le couple : rencard, couple libre, demande, rupture, détective, vengeance ---------- */
const PROPOSE = () => { const y = yearNow(); return [
  ['En tête-à-tête, au restaurant', 0, 0, 'Une bague, un genou à terre, des bougies. Classique, efficace.'],
  ['Devant toute la famille, au repas du dimanche', .05, .1, 'Toute la famille retient son souffle. Ta belle-mère aussi, mais pour d\'autres raisons.'],
  ['La bague cachée dans le dessert', 0, .2, null],
  y >= 1980 ? ['Sur l\'écran géant du stade', .1, .35, 'Quarante mille personnes regardent. Pas de pression.'] : ['Sous les fenêtres, avec un orchestre', .1, .3, 'Les voisins ouvrent leurs volets. Certains jettent des fleurs, d\'autres des chaussures.'],
  y >= 2008 ? ['Avec un flashmob de tes potes', .08, .3, 'Vingt personnes dansent sur une chanson d\'amour. Ton cousin est à contretemps.'] : ['Dans une lettre enflammée de dix pages', 0, .1, 'Dix pages, trois ratures, une tache de café. Sincère.']
]; };
function proposal(r, style) {
  const p = S.p, y = yearNow(), [n, bonus, risk, flavor] = style, c = y < 1800 ? 0 : rcostA(1500);
  if (p.money < c) return ['Pas de quoi payer la bague. Une bague en bonbon ?', 'x']; if (c) fx({ money: -c });
  if (n.includes('dessert') && chance(.3)) { fx({ happy: -5 }); r.rel = clamp(r.rel - 3); return [`${r.first} a avalé la bague. Soirée aux urgences. ${amTT(r)} a quand même dit oui entre deux radios… mais vous refaites la demande plus tard.`, 'n']; }
  const yes = chance(r.rel / 110 + (r.yrs > 1 ? .1 : -.2) + bonus - (r.rel < 60 ? risk : 0));
  if (yes) { fx({ happy: 15 }); queue('fam_wed', { rid: r.id }); return ['', 'q']; }
  fx({ happy: -15 - Math.round(risk * 30) }); r.rel = clamp(r.rel - 15);
  return [risk >= .3 ? `${r.first} a dit non. Devant tout le monde. La scène tourne déjà sur internet${y < 1995 ? ', enfin, dans tout le quartier' : ''}.` : `${r.first} a dit non. ${flavor ? 'Tu avais pourtant tout préparé.' : 'Le serveur a remballé le gâteau.'}`, 'b'];
}
const BREAKUP = () => { const y = yearNow(); return [
  ['En face, avec honnêteté', -10, 'Tu as tout dit en face, calmement. C\'était dur, mais propre. %s a pleuré, toi aussi un peu.'],
  [y >= 2005 ? 'Par message' : y >= 1880 ? 'Par une lettre de trois lignes' : 'En lui rendant son mouchoir brodé', -30, y >= 2005 ? 'Un message de quatre lignes, dont deux émojis. %s a fait une capture d\'écran. Elle circule.' : 'Trois lignes, une signature. %s a relu la lettre vingt fois pour trouver un sens caché. Il n\'y en avait pas.'],
  [y >= 2005 ? 'Ghoster : disparaître sans un mot' : 'Partir sans laisser d\'adresse', -45, 'Tu as disparu. %s t\'a cherché·e partout, puis a compris. Les amis communs, eux, ne t\'invitent plus.'],
  ['Le faire craquer pour qu\'il rompe lui-même', -20, 'Tu as été insupportable pendant deux semaines exprès. %s a fini par rompre. Tu as gagné, mais à quel prix.'],
  ['Un post-it sur le frigo', -35, 'Un post-it jaune : « C\'est fini, désolé·e, il reste du gratin. » %s a mangé le gratin en pleurant.']
]; };
function breakUp(r, [n, d, t]) {
  r.type = 'ex'; r.rel = clamp(r.rel + d); fx({ happy: -5 }); if (r.star) { S.p.fame = Math.min(100, (S.p.fame || 0) + 3); }
  return [t.replace('%s', r.first).replace(/·e\b/g, S.p.gender === 'F' ? 'e' : '') + (r.star ? ` Le lendemain, votre rupture fait la une des magazines.` : ''), 'n'];
}
const VENGE = () => { const y = yearNow(); return [
  y >= 2000 ? ['Vendre ses affaires restées chez toi sur internet', 'Sa collection de figurines, son vélo, son grille-pain. Tu as tout vendu en un week-end. Tu as fait un bénéfice.', 1] : ['Brûler ses lettres d\'amour dans la cheminée', 'Tu as tout brûlé. La fumée sentait le papier et la rancune. Ça a fait du bien.', 0],
  ['Lui renvoyer ses cadeaux un par un, chaque semaine', 'Un colis par semaine pendant trois mois. Son facteur te déteste. Lui aussi.', 0],
  y >= 2012 ? ['Poster une story énigmatique', 'Une photo de toi rayonnant·e, et une citation de Gandhi. 400 vues. Ton ex l\'a vue en premier.', 0] : ['Te montrer au bal au bras de quelqu\'un d\'autre', 'Tu as dansé toute la soirée avec quelqu\'un de très beau. Ton ex a fait semblant de ne pas regarder. Mais ton ex regardait.', 0],
  ['Devenir une meilleure version de toi', 'Sport, coupe de cheveux, nouveau boulot. Six mois plus tard, ton ex te croise et en perd ses clés.', 2],
  ['Raconter tout à sa mère', 'Tu as tout raconté à sa mère. Elle a pris ton parti. Le repas de Noël de ton ex va être long.', 0]
]; };
relActions = (orig => r => {
  const p = S.p, y = yearNow(); let L = orig(r); if (!r.alive || S.p.prison) return L;
  const tag = k => lim('am' + r.id + k, 1);
  if (r.type === 'lover' || r.type === 'spouse') {
    L.unshift({ n: 'Organiser un rencard', d: 'Choisis le lieu, ta tenue, et assure', run: () => { if (tag('rdv')) return ['Vous êtes déjà sorti·es cette année. Le compte en banque demande grâce.', 'x']; setTimeout(() => mgDate({ x: r, r }), 0); return ['', 'q']; } });
    if (y >= 1970 && p.age >= 18) L.push(r.open ? { n: 'Revenir à un couple exclusif', run: () => { r.open = 0; r.rel = clamp(r.rel + rnd(-5, 10)); rels('lover').filter(x => x !== r && !x.open).forEach(x => { x.type = 'ex'; x.rel = clamp(x.rel - 30); }); return [`Toi et ${r.first} redevenez un couple exclusif. Les autres histoires s'arrêtent là.`, 'n']; } }
      : { n: 'Proposer un couple libre', danger: 1, d: 'Voir d\'autres gens, en toute transparence', run: () => { if (tag('open')) return ['Tu en as déjà parlé cette année. Laisse retomber.', 'x'];
        if (chance(.35 + (r.rel - 50) / 200)) { r.open = 1; fx({ happy: 4 }); return [`${r.first} accepte : vous êtes désormais en couple libre. Règle numéro un : on se dit tout. Règle numéro deux : pas les potes communs.`, 'g']; }
        r.rel = clamp(r.rel - rnd(10, 25)); return [`${r.first} te regarde longuement. « Un couple libre ? Libre comme toi ce soir sur le canapé ? » La discussion est close.`, 'b']; } });
    if (y >= 1850 && p.age >= 18) L.push({ n: 'Engager un détective privé', danger: 1, d: () => `Pour savoir la vérité · ${fmt(rcostA(800))}`, run: () => {
      if (tag('detec')) return ['Ton détective est encore en filature.', 'x']; const e = pay(rcostA(800)); if (e) return [e, 'x'];
      if (r.aff) { const w = r.aff; r.aff = null; r.rel = clamp(r.rel - 20); fx({ happy: -12 }); queue('fam_trompe', { rid: r.id, who: w, found: 1 }); return [`Le détective pose des photos sur la table. ${r.first} et ${w}, à la terrasse d'un café, main dans la main.`, 'b']; }
      if (chance(.25)) { r.rel = clamp(r.rel - 15); return [`Le détective s'est fait repérer en train de suivre ${r.first}. ${amTT(r)} sait que tu le soupçonnais. Ambiance glaciale.`.replace('le soupçonnais', ag(r, 'le soupçonnais', 'la soupçonnais')), 'b']; }
      return [`Rapport du détective : ${r.first} va au travail, à la boulangerie et chez sa mère. ${pick(['Rien d\'autre. C\'est presque décevant.', 'Le détective ajoute : « Votre conjoint est la personne la plus ennuyeuse que j\'aie jamais suivie. »'])}`, 'g']; } });
  }
  if (r.type === 'lover') {
    const had = L.some(a => /^Demander (sa main|en mariage)/.test(a.n));
    L = L.filter(a => !/^Demander (sa main|en mariage)/.test(a.n) && a.n !== 'Rompre');
    if (had) L.push({ n: y < 1800 ? 'Demander sa main' : 'Faire ta demande en mariage', d: y < 1800 ? 'Choisis comment' : `Bague à ${fmt(rcostA(1500))}, choisis la mise en scène`, menu: () => PROPOSE().map(s => ({ n: s[0], d: s[2] >= .3 ? 'Spectaculaire, mais risqué' : s[1] > 0 ? 'Touchant' : 'Sobre', run: () => proposal(r, s) })) });
    L.push({ n: 'Rompre', danger: 1, menu: () => BREAKUP().map(b => ({ n: b[0].replace('Le faire craquer pour qu\'il rompe lui-même', ag(r, 'Le faire craquer pour qu\'il rompe lui-même', 'La faire craquer pour qu\'elle rompe elle-même')), danger: 1, run: () => breakUp(r, b) })) });
  }
  if (r.type === 'ex' && p.age >= 16) {
    L.push({ n: 'Te venger', danger: 1, menu: () => VENGE().map(([n, t, k]) => ({ n, run: () => { if (tag('venge')) return ['Tu t\'es déjà vengé·e cette année. La rancune, ça se dose.', 'x'];
      r.rel = clamp(r.rel - 15); if (k === 1) fx({ money: rcostA(rnd(100, 600)), happy: 5 }); else if (k === 2) fx({ looks: 4, happy: 8 }); else fx({ happy: rnd(2, 6) });
      return [t.replace(/·e\b/g, p.gender === 'F' ? 'e' : ''), 'g']; } })) });
    if (!partner() || partner().open) L.push({ n: 'Tenter de le/la récupérer'.replace('le/la', ag(r, 'le', 'la')), run: () => { if (tag('reprise')) return ['Tu as déjà essayé cette année. Un peu de dignité.', 'x'];
      if (chance(r.rel / 120 + (hid('charm') - 50) / 200)) { r.type = 'lover'; r.rel = clamp(r.rel + 20); fx({ happy: 10 }); return [`${r.first} accepte de te redonner une chance. Vos amis communs lèvent les yeux au ciel : « encore ? »`, 'g']; }
      r.rel = clamp(r.rel - 10); fx({ happy: -6 }); return [`${r.first} t'a répondu « non » en trois lettres. Puis « vraiment non » en douze.`, 'b']; } });
  }
  return L;
})(relActions);

/* ---------- Les amours de stars ---------- */
const STARS = () => { const y = yearNow(); return y < 1900 ? [['cantatrice', 'cantatrice adulée de l\'Opéra', 'F'], ['tenor', 'ténor qui fait pleurer les salles', 'M'], ['peintre', 'peintre à la mode', 'B'], ['comedien', 'comédien·ne de la Comédie-Française', 'B']]
  : y < 1980 ? [['acteur', 'star de cinéma', 'B'], ['chanteur', 'vedette de la chanson', 'B'], ['coureur', 'champion cycliste', 'M'], ['mannequin', 'mannequin des magazines', 'B']]
  : [['acteur', 'star de séries', 'B'], ['chanteur', 'chanteur·se en tête des charts', 'B'], ['foot', 'footballeur·se international·e', 'B'], ['influ', 'influenceur·se aux millions d\'abonnés', 'B'], ['rappeur', 'rappeur·se disque de diamant', 'B']]; };
const starTxt = (t, g) => t.replace(/·(\w+)/g, (m, b) => g === 'F' ? b === 'se' ? 'se' : b : '').replace('chanteurse', 'chanteuse').replace('footballeurse', 'footballeuse').replace('influenceurse', 'influenceuse').replace('rappeurse', 'rappeuse').replace('internationale', g === 'F' ? 'internationale' : 'international').replace('comédienne', g === 'F' ? 'comédienne' : 'comédien');
ev({ id: 'star_meet', a: [18, 55], w: 1, title: 'Une star', if: s => yearNow() >= 1800 && (!partner() || partner().open) && (s.p.fame >= 25 || chance(.25)),
  init: s => { const g = prefG(), K = pick(STARS().filter(k => k[2] === 'B' || k[2] === g)) || STARS()[0], x = npc(K[2] === 'B' ? g : K[2], Math.max(20, s.p.age - 10), s.p.age + 10); x.star = starTxt(K[1], x.gender); x.looks = rnd(70, 98); return x; },
  t: (s, c) => `${s.p.fame >= 25 ? 'À une soirée de gala' : pick(['Dans la file d\'attente d\'une boulangerie', 'Par un concours de circonstances absurde, à une station-service', 'Dans le train, place 47'])}, tu discutes avec ${c.first}… ${c.star}. Le courant passe. Vraiment.`,
  c: [
    ['Lui proposer un rencard', (s, c) => { setTimeout(() => mgDate({ x: c }), 0); return ['', 'q']; }],
    ['Demander juste un selfie', (s, c) => { fx({ happy: 4 }); return [`Tu as ton selfie avec ${c.first}. Tu le montres à tout le monde pendant trois ans.`, 'g']; }],
    ['Rester calme et partir', s => ['Tu repars, l\'air de rien. Dans la rue, tu cries un bon coup.', 'n']]
  ] });
ev({ id: 'star_papa', a: [18, 90], w: 3, title: 'Paparazzis', if: s => { const r = partner(); return !!r && (!!r.star || s.p.fame >= 50) && yearNow() >= 1900; },
  t: s => { const r = partner(); return `Des photographes vous attendent en bas de chez vous, toi et ${r.first}. Une photo de vous deux ${yearNow() >= 2005 ? 'tourne déjà sur les réseaux' : 'fait la couverture de Paris Match'} : « ${pick(['Le couple de l\'année ?', 'Ils ne se quittent plus !', 'Crise en vue ?', 'Mariage en secret ?'])} »`; },
  c: [
    ['Poser en souriant', s => { s.p.fame = Math.min(100, (s.p.fame || 0) + 5); fx({ happy: 4 }); partner().rel = clamp(partner().rel + 4); return ['Vous posez main dans la main. Le magazine titre « Le couple glamour ». Ta grand-mère l\'a encadré.', 'g']; }],
    ['Fuir par la porte de derrière', s => { fx({ happy: -2 }); return ['Vous fuyez par les poubelles. La photo du lendemain : toi, une peau de banane sur l\'épaule. Glamour.', 'n']; }],
    ['Engueuler les photographes', s => { s.p.fame = Math.min(100, (s.p.fame || 0) + 8); partner().rel = clamp(partner().rel - 5); return ['Tu as crié sur un photographe. La vidéo fait le tour du pays. Tu es célèbre pour de mauvaises raisons.', 'b']; }]
  ] });
ev({ id: 'star_rumeur', a: [18, 90], w: 2, title: 'La rumeur', if: s => { const r = partner(); return !!r && !!r.star; },
  t: s => { const r = partner(); return `La presse people affirme que ${r.first} a été vu${ag(r, '', 'e')} au restaurant avec ${pick(['une autre star', 'son ex', 'un mystérieux inconnu', 'une mystérieuse inconnue'])}. Ton téléphone n'arrête pas de vibrer.`; },
  c: [
    ['Lui faire confiance', s => { const r = partner(); if (r.aff || chance(.25)) { r.rel = clamp(r.rel - 20); fx({ happy: -12 }); return ['La rumeur était vraie. Tu l\'apprends dans un magazine chez le coiffeur, comme tout le monde.', 'b']; } r.rel = clamp(r.rel + 8); return ['C\'était son agent. Les journalistes ont inventé le reste. Votre couple sort renforcé de l\'histoire.', 'g']; }],
    ['Faire une crise', s => { const r = partner(); r.rel = clamp(r.rel - 10); return [`Tu as fait une scène à ${r.first}. Le lendemain, la presse titre : « Dispute dans le couple ! » Merci pour l'exclusivité.`, 'b']; }],
    ['Officialiser votre couple publiquement', s => { const r = partner(); r.rel = clamp(r.rel + 5); s.p.fame = Math.min(100, (s.p.fame || 0) + 6); return ['Vous publiez une photo ensemble. Fin de la rumeur, début de ta célébrité.', 'g']; }]
  ] });

/* ---------- Tromperies, ex et jalousie ---------- */
ev({ id: 'ex_retour', a: [18, 80], w: 1, title: 'Le retour de l\'ex', if: s => rels('ex').length > 0,
  init: () => { const r = pick(rels('ex')); return { rid: r.id }; },
  t: (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? `${yearNow() >= 2005 ? `À 2 h du matin, un message de ${r.first} : « tu dors ? »` : `Une lettre de ${r.first} arrive, parfumée. « Je pense encore à nous. »`} Ton cœur fait un petit bond. Ta raison soupire.` : 'Rien.'; },
  c: [
    ['Répondre', (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (!r) return ['Bon.', 'n']; const pt = partner(); if (pt && !pt.open) { r.rel = clamp(r.rel + 10); pt.aff2 = 1; if (chance(.4)) { pt.rel = clamp(pt.rel - 25); return [`${pt.first} a vu le message. La soirée s'est terminée sur le canapé. Pour toi.`, 'b']; } return [`Vous parlez jusqu'à l'aube. Rien ne se passe. Enfin, rien que ${pt.first} doive savoir.`, 'n']; }
      if (chance(.5)) { r.type = 'lover'; r.rel = clamp(r.rel + 20); fx({ happy: 8 }); return [`Un café, puis deux, puis… vous êtes de nouveau ensemble avec ${r.first}. Tes amis ont parié sur la date de la prochaine rupture.`, 'g']; }
      return [`Vous vous voyez, vous parlez, et vous comprenez pourquoi c'était fini. Au moins, c'est clair.`, 'n']; }],
    ['Laisser en vu', s => { fx({ happy: 2 }); return ['Tu laisses le message sans réponse. Tu te sens puissant·e. Pendant dix minutes.'.replace('puissant·e', G('puissant', 'puissante')), 'n']; }],
    [(s, c) => { const r = S.p.rels.find(x => x.id === c.rid); return r ? ag(r, 'Le bloquer', 'La bloquer') : 'Bloquer'; }, (s, c) => { const r = S.p.rels.find(x => x.id === c.rid); if (r) r.rel = clamp(r.rel - 20); return ['Bloqué·e. Chapitre fermé. Tu fais un ménage par le vide et tu te sens léger·ère.'.replace('Bloqué·e', r ? ag(r, 'Bloqué', 'Bloquée') : 'Bloqué').replace('léger·ère', G('léger', 'légère')), 'g']; }]
  ] });
ev({ id: 'open_jal', a: [20, 70], w: 2, title: 'Couple libre, cœur jaloux', if: s => { const r = partner(); return !!r && r.open; },
  t: s => { const r = partner(); return `${r.first} voit quelqu'un d'autre, comme convenu. Mais ce soir, quand ${amT(r)} rentre en sifflotant, quelque chose te pique au cœur.`; },
  c: [
    ['En parler franchement', s => { const r = partner(); r.rel = clamp(r.rel + 6); return ['Vous parlez toute la nuit. Vous revoyez les règles. Vous vous aimez un peu plus, bizarrement.', 'g']; }],
    ['Revenir à un couple exclusif', s => { const r = partner(); r.open = 0; if (chance(.6)) { r.rel = clamp(r.rel + 5); return [`${r.first} accepte de refermer le couple. « Au fond, c'était épuisant, tous ces agendas. »`, 'g']; } r.rel = clamp(r.rel - 15); return [`${r.first} n'a pas envie de revenir en arrière. L'ambiance se refroidit sérieusement.`, 'b']; }],
    ['Faire semblant que tout va bien', s => { fx({ happy: -6 }); return ['Tu souris. Tu dis « super ». Tu manges un pot de glace entier à minuit.', 'n']; }]
  ] });

