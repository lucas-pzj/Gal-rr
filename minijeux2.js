/* ===== GALÈRE v5.58 — mini-jeux rapides (10 à 20 secondes) : réviser et passer ses examens, réussir un entretien
   d'embauche, et une journée au boulot qui dépend de ton métier (bloc opératoire, service au resto, plaidoirie…). ===== */

/* Un chrono partagé : une barre qui se vide, et une fonction appelée à zéro */
function mgClock(box, secs, onEnd) {
  const bar = document.createElement('div'); bar.className = 'meter'; bar.innerHTML = '<b style="width:100%;background:#ff2e74;transition:width .1s linear"></b>';
  box.insertBefore(bar, box.children[2] || null); const b = bar.firstChild, t0 = Date.now();
  const id = setInterval(() => { const left = 1 - (Date.now() - t0) / (secs * 1000); b.style.width = Math.max(0, left * 100) + '%'; if (left <= 0) { clearInterval(id); onEnd(); } }, 100);
  return () => clearInterval(id);
}

/* ---------- Les examens ---------- */
function examQ() {
  const k = rnd(0, 3);
  if (k === 0) { const a = rnd(3, 12), b = rnd(3, 12), r = a * b; return [`${a} × ${b} = ?`, r, [r, r + rnd(1, 4), r - rnd(1, 4), r + 10]]; }
  if (k === 1) { const a = rnd(12, 89), b = rnd(11, 59), r = a + b; return [`${a} + ${b} = ?`, r, [r, r + 10, r - 1, r + 1]]; }
  if (k === 2) { const s = rnd(1, 5), d = rnd(2, 4), seq = [s, s * d, s * d * d], r = s * d * d * d; return [`${seq.join(', ')}, ?`, r, [r, r + d, seq[2] + d, r * 2]]; }
  const a = rnd(20, 99), b = rnd(2, 19), r = a - b; return [`${a} − ${b} = ?`, r, [r, r + 2, r - 2, a + b]];
}
function mgExam(c) {
  const p = S.p, N = 5, st = { i: 0, ok: 0, q: examQ() };
  let stop = null;
  let fin = 0; const done = () => { if (fin) return; fin = 1; if (stop) stop(); mgFinish(() => examEnd(c, st.ok, N), 'École'); };
  const paint = () => {
    if (st.i >= N || fin) return done();
    const [q, r, opts] = st.q, o = [...new Set(opts)].sort(() => R() - .5);
    const box = mgOpen(`<h2>${esc(c.n)}</h2><div class="sub">Réponds vite : ${N} questions en 15 secondes</div><div class="msg">Question ${st.i + 1} / ${N} · ${st.ok} bonne${st.ok > 1 ? 's' : ''} réponse${st.ok > 1 ? 's' : ''}</div><div class="big">${esc(q)}</div><div class="btns">${o.map(v => `<button class="b" data-v="${v}">${v}</button>`).join('')}</div>`);
    if (stop) stop(); stop = mgClock(box, Math.max(.5, 15 - (Date.now() - st.t0) / 1000), done);
    box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { if (+b.dataset.v === r) st.ok++; st.i++; st.q = examQ(); paint(); });
  };
  st.t0 = Date.now(); paint();
}
function examEnd(c, ok, N) {
  const sc = S.p.school; if (!sc) return ['Tu as révisé pour rien : tu n\'es plus à l\'école.', 'n'];
  const b = [-8, -4, 2, 6, 10, 15][ok]; sc.grades = clamp(sc.grades + b);
  return [ok >= 4 ? `${ok}/${N} aux révisions de ${c.n.toLowerCase()} : tu es prêt·e. Le jour J, tu arrives en avance avec trois stylos.` : ok >= 2 ? `${ok}/${N} aux révisions : ça passe, à condition que les questions soient faciles.` : `${ok}/${N} aux révisions. Tu commences à prier, au cas où.`, ok >= 3 ? 'g' : 'n'];
}
ev({ id: 'exam_prep', title: 'L\'examen approche', keep: true,
  t: (s, c) => `${c.n} a lieu l'an prochain. ${pick(['Tes parents parlent de « l\'avenir » au dîner. Souvent.', 'Tes copains font semblant de ne pas stresser.', 'Ton prof a dit que « tout se joue maintenant ». Merci du stress.'])}`,
  c: [
    ['Réviser à fond (mini-jeu)', (s, c) => { setTimeout(() => mgExam(c), 0); return ['', 'q']; }],
    ['Préparer des antisèches', (s, c) => { const sc = s.p.school; if (!sc) return ['Bon.', 'n']; if (chance(.25)) { sc.grades = clamp(sc.grades - 15); fx({ happy: -6 }); return ['Le surveillant a trouvé ton antisèche cachée dans ta trousse. Zéro, convocation, et une réputation de tricheur·se.'.replace('tricheur·se', G('tricheur', 'tricheuse')), 'b']; } sc.grades = clamp(sc.grades + 6); return ['Tes antisèches sont des chefs-d\'œuvre de miniaturisation. Tu as tellement révisé en les écrivant que tu n\'en as presque pas besoin.', 'g']; }],
    ['Compter sur la chance', (s, c) => { fx({ happy: 3 }); return ['Tu fais confiance à ton étoile. Ton étoile, elle, n\'a pas révisé non plus.', 'n']; }]
  ] });
function examHook() {
  const p = S.p, sc = p.school, y = yearNow(); if (!sc || p.flags['exam' + p.age]) return;
  let n = null;
  if (sc.stage === 'collège' && p.age === 14) n = y < 1987 ? 'Le BEPC' : 'Le brevet';
  else if (sc.stage === 'lycée' && p.age === 17) n = 'Le bac';
  else if (sc.stage === 'cours sup' && p.age === (y < 1936 ? 12 : 13)) n = 'Le certificat d\'études';
  if (n) { p.flags['exam' + p.age] = 1; queue('exam_prep', { n }); }
}
crimeYear = (orig => () => { orig(); examHook(); })(crimeYear);

/* ---------- L'entretien d'embauche ---------- */
const IV_Q = () => { const y = yearNow(), old = y < 1950; return [
  [old ? '« Qui t\'envoie, et que sais-tu faire ? »' : '« Parlez-moi un peu de vous. »', [['Parler de tes réussites, avec des exemples', 12], ['Raconter toute ta vie depuis la maternelle', -6], ['« Je suis quelqu\'un de simple. »', -2]]],
  [old ? '« Tu sais te lever tôt ? »' : '« Quel est votre plus grand défaut ? »', [[old ? '« Avant le coq, maître. »' : '« Je suis perfectionniste… et je travaille dessus. »', 6], [old ? '« Ça dépend de la veille. »' : '« Je suis souvent en retard. Comme aujourd\'hui. »', -10], [old ? '« Je ne dors presque pas. »' : '« Je ne sais pas dire non… à une deuxième part de gâteau. »', 3]]],
  [old ? '« Pourquoi veux-tu travailler ici ? »' : '« Pourquoi voulez-vous ce poste ? »', [['Montrer que tu connais l\'entreprise', 12], [old ? '« Pour la soupe du midi. »' : '« Pour le salaire, soyons honnêtes. »', -4], ['« Ma mère m\'a dit de postuler. »', -8]]],
  [old ? '« Combien tu demandes ? »' : '« Où vous voyez-vous dans cinq ans ? »', [[old ? '« Ce qui est juste, maître. »' : '« Ici, avec plus de responsabilités. »', 10], [old ? '« Le double de l\'autre gars. »' : '« À votre place. »', 2], [old ? '« Je ne sais pas compter. »' : '« Sur une plage, à la retraite. »', -8]]],
  ['« Avez-vous des questions ? »', [['Poser une question intelligente sur le poste', 10], ['« Il y a une machine à café ? »', -3], ['« Non. »', -6]]]
]; };
function mgInterview(j, orig, stu) {
  const Q = IV_Q().sort(() => R() - .5).slice(0, 3), st = { i: 0, sc: 0 }, title = jobTitle(j);
  let stop = null;
  const next = d => { if (stop) stop(); st.sc += d; st.i++; paint(); };
  const paint = () => {
    if (st.i >= Q.length) { S.p._iv = st.sc / 100; return mgFinish(() => { const r = orig(j, stu); S.p._iv = 0; return r[1] === 'b' ? [`${r[0]} ${st.sc >= 20 ? 'Pourtant, ton entretien était plutôt bon.' : 'L\'entretien n\'a pas aidé.'}`, 'b'] : r; }, 'Taf'); }
    const [q, ans] = Q[st.i], o = ans.slice().sort(() => R() - .5);
    const box = mgOpen(`<h2>Entretien : ${esc(title)}</h2><div class="sub">Question ${st.i + 1} / ${Q.length} · 6 secondes pour répondre</div><div class="card" style="width:auto;height:auto;display:block;padding:14px;text-align:left;font:16px/1.4 system-ui;color:#111">${esc(q)}</div><div class="btns" style="grid-template-columns:1fr">${o.map((a, i) => `<button class="b" data-i="${i}" style="text-align:left">${esc(a[0])}</button>`).join('')}</div>`);
    stop = mgClock(box, 6, () => next(-8));
    box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => next(o[+b.dataset.i][1]));
  };
  paint();
}
hireChance = (orig => j => { const c = orig(j), b = (S.p && S.p._iv) || 0; return Math.max(.04, Math.min(.95, c + b)); })(hireChance);
applyJob = (orig => (j, stu) => {
  const p = S.p; if (stu || p.mil || p.age < 16 || yearNow() < 1800 || p.prison || typeof document === 'undefined') return orig(j, stu);
  setTimeout(() => mgInterview(j, orig, stu), 0); return ['', 'q'];
})(applyJob);

/* ---------- Une journée au boulot, selon ton métier ---------- */
const JOB_GAME = { sante: 'timing', securite: 'timing', btp: 'timing', industrie: 'timing', artisan: 'timing', transport: 'timing', terre: 'order', resto: 'order', commerce: 'order', service: 'order', rue: 'order', clan: 'order', droit: 'argue', finance: 'argue', savoir: 'argue', crea: 'argue', tech: 'argue', divers: 'argue' };
const JG_TXT = {
  sante: ['Au bloc opératoire', 'Incise pile dans la zone verte. Trois fois.'], securite: ['Au stand de tir', 'Tire quand le curseur est dans la cible.'], btp: ['Sur le chantier', 'Plante les clous pile au bon moment.'], industrie: ['Sur la chaîne', 'Serre les boulons au bon moment.'],
  artisan: ['À l\'atelier', 'Frappe au bon moment pour un travail parfait.'], transport: ['Au volant', 'Passe les vitesses au bon moment.'],
  terre: ['Au marché', 'Retiens la commande, puis sers-la dans l\'ordre.'], resto: ['Coup de feu en cuisine', 'Retiens la commande, puis envoie les plats dans l\'ordre.'], commerce: ['À la caisse', 'Retiens les articles, puis scanne-les dans l\'ordre.'], service: ['Le grand service', 'Retiens la demande, puis exécute-la dans l\'ordre.'], rue: ['Dans la rue', 'Retiens la commande et sers-la dans l\'ordre.'], clan: ['Pour le clan', 'Retiens les ordres du chef, dans l\'ordre.'],
  droit: ['Au tribunal', 'Choisis le meilleur argument, vite.'], finance: ['En réunion', 'Choisis la meilleure réponse, vite.'], savoir: ['Devant la classe', 'Choisis la meilleure réponse, vite.'], crea: ['Devant le public', 'Choisis la meilleure idée, vite.'], tech: ['En réunion technique', 'Choisis la meilleure solution, vite.'], divers: ['Au travail', 'Choisis la meilleure réponse, vite.']
};
const ORDER_ITEMS = { resto: ['🍔', '🍟', '🥗', '🍕', '🍰', '☕'], commerce: ['🥖', '🧀', '🍎', '🥛', '🧻', '🍫'], terre: ['🥕', '🥚', '🍎', '🧀', '🥔', '🍯'], service: ['🧹', '🧺', '🍽️', '🛏️', '🕯️', '🧽'], rue: ['🌭', '🥨', '🍦', '🎈', '📰', '🌹'], clan: ['🪵', '🪨', '🔥', '🍖', '🏹', '💧'] };
const ARGUE_Q = { droit: [['Le témoin se contredit.', ['Le confronter calmement à ses déclarations', 12], ['Crier « Objection ! » sans raison', -6], ['Bâiller ostensiblement', -10]], ['Le juge s\'impatiente.', ['Aller droit à l\'argument décisif', 12], ['Raconter une anecdote personnelle', -6], ['Demander une pause café', -8]]],
  finance: [['Le client veut un rendement de 30 % sans risque.', ['Lui expliquer gentiment que ça n\'existe pas', 12], ['Lui promettre la Lune', -8], ['Changer de sujet', -4]], ['Le patron demande ton avis sur les chiffres.', ['Présenter un graphique clair', 12], ['Improviser avec assurance', 2], ['Dire « ça monte et ça descend »', -8]]],
  savoir: [['Un élève pose une question piège.', ['Le féliciter et répondre avec un exemple', 12], ['Dire « on verra ça plus tard »', -4], ['Lui coller une punition', -8]], ['La classe s\'endort.', ['Lancer une expérience spectaculaire', 12], ['Hausser la voix', -2], ['T\'endormir aussi', -10]]],
  crea: [['Le public ne rit pas.', ['Improviser avec ce qui se passe dans la salle', 12], ['Répéter la blague plus fort', -6], ['Partir en coulisses', -10]], ['Le producteur veut « plus de punch ».', ['Proposer une idée audacieuse', 12], ['Ajouter des explosions', 3], ['Ignorer la remarque', -6]]],
  tech: [['Le serveur tombe en panne en pleine démo.', ['Garder ton calme et basculer sur la sauvegarde', 12], ['Éteindre et rallumer', 4], ['Accuser le stagiaire', -8]], ['Le client veut tout « pour hier ».', ['Négocier un planning réaliste', 12], ['Dire oui à tout', -4], ['Faire semblant que l\'appel a coupé', -8]]],
  divers: [['Une situation imprévue se présente.', ['Réfléchir deux secondes et agir', 12], ['Paniquer avec style', -4], ['Appeler ta mère', -6]], ['Ton chef te demande un service.', ['Le faire bien et vite', 10], ['Le faire à moitié', -2], ['Faire semblant de ne pas entendre', -8]]]
};
function jobGame() {
  const p = S.p, j = p.job; if (!j) return ['Il te faut un travail.', 'x'];
  if (lim('jobgame', 2)) return ['Tu as déjà donné le meilleur de toi-même cette année. Deux fois.', 'x'];
  const cat = j.cat || (jobDef(j.id, 'job') || {}).cat || 'divers', kind = JOB_GAME[cat] || 'argue';
  setTimeout(() => (kind === 'timing' ? mgTiming : kind === 'order' ? mgOrder : mgArgue)(cat), 0); return ['', 'q'];
}
function jobGameEnd(score, max) {
  const j = S.p.job, r = score / max; if (!j) return ['Bon.', 'n'];
  j.perf = clamp(j.perf + Math.round((r - .45) * 25)); fx({ happy: r >= .7 ? 5 : r >= .4 ? 1 : -3 });
  if (r >= .9 && chance(.4)) { const b = Math.round(j.salary * .05); fx({ money: b }); return [`Journée parfaite ! Ton patron te félicite devant tout le monde et t'accorde une prime de ${fmt(b)}.`, 'big']; }
  return [r >= .7 ? 'Excellente journée. Tes collègues te regardent avec un mélange d\'admiration et de jalousie.' : r >= .4 ? 'Une journée correcte. Personne n\'a rien remarqué, et c\'est déjà bien.' : 'Journée catastrophique. Ton chef t\'a demandé si « tout allait bien à la maison ».', r >= .4 ? 'g' : 'b'];
}
/* Le timing : stopper le curseur dans la zone verte, trois fois */
function mgTiming(cat) {
  const [h, sub] = JG_TXT[cat] || JG_TXT.btp, st = { n: 0, hits: 0, x: 0, dir: 1, z: rnd(25, 60) };
  let raf = null; const speed = 1.6 + rnd(0, 8) / 10;
  const paint = () => {
    const box = mgOpen(`<h2>${esc(h)}</h2><div class="sub">${esc(sub)}</div><div class="msg">Essai ${Math.min(3, st.n + 1)} / 3 · réussis : ${st.hits}</div><div class="bar"><div class="z" style="left:${st.z}%;width:16%"></div><div class="n" id="cur" style="left:0%"></div></div><div class="btns"><button class="b p" id="go">MAINTENANT !</button></div>`);
    const cur = box.querySelector('#cur');
    const loop = () => { st.x += st.dir * speed * (1 + st.n * .3); if (st.x >= 100 || st.x <= 0) st.dir *= -1; cur.style.left = st.x + '%'; raf = requestAnimationFrame(loop); };
    loop();
    box.querySelector('#go').onclick = () => { cancelAnimationFrame(raf); const ok = st.x >= st.z && st.x <= st.z + 16; if (ok) st.hits++; st.n++; st.z = rnd(10, 75); if (st.n >= 3) return mgFinish(() => jobGameEnd(st.hits, 3), 'Taf'); setTimeout(paint, 350); };
  };
  paint();
}
/* La mémoire : retenir une commande et la servir dans l'ordre */
function mgOrder(cat) {
  const [h, sub] = JG_TXT[cat] || JG_TXT.resto, items = ORDER_ITEMS[cat] || ORDER_ITEMS.resto, st = { round: 0, ok: 0 };
  const round = () => {
    const len = 3 + st.round, seq = Array.from({ length: len }, () => pick(items));
    const box = mgOpen(`<h2>${esc(h)}</h2><div class="sub">${esc(sub)}</div><div class="msg">Commande ${st.round + 1} / 3 · retiens bien !</div><div class="big" style="font-size:40px;letter-spacing:6px">${seq.join('')}</div>`);
    setTimeout(() => {
      const got = [];
      const ask = () => { const b2 = mgOpen(`<h2>${esc(h)}</h2><div class="sub">Sers la commande dans l'ordre (${got.length}/${len})</div><div class="big" style="font-size:34px;min-height:44px">${got.join('')}</div><div class="btns" style="grid-template-columns:repeat(3,1fr)">${items.map(it => `<button class="b" data-it="${it}" style="font-size:28px">${it}</button>`).join('')}</div>`);
        b2.querySelectorAll('[data-it]').forEach(b => b.onclick = () => { got.push(b.dataset.it); if (got.length >= len) { if (got.join() === seq.join()) st.ok++; st.round++; if (st.round >= 3) return mgFinish(() => jobGameEnd(st.ok, 3), 'Taf'); return round(); } ask(); }); };
      ask();
    }, 1400 + len * 250);
  };
  round();
}
/* La répartie : choisir la meilleure réponse en 5 secondes */
function mgArgue(cat) {
  const [h, sub] = JG_TXT[cat] || JG_TXT.divers, Q = (ARGUE_Q[cat] || ARGUE_Q.divers).concat(ARGUE_Q.divers).slice(0, 3), st = { i: 0, sc: 0 };
  let stop = null;
  const next = d => { if (stop) stop(); st.sc += Math.max(0, d); st.i++; paint(); };
  const paint = () => {
    if (st.i >= Q.length) return mgFinish(() => jobGameEnd(st.sc, Q.length * 12), 'Taf');
    const [q, ...ans] = Q[st.i], o = ans.slice().sort(() => R() - .5);
    const box = mgOpen(`<h2>${esc(h)}</h2><div class="sub">${esc(sub)} (${st.i + 1} / ${Q.length})</div><div class="card" style="width:auto;height:auto;display:block;padding:14px;text-align:left;font:16px/1.4 system-ui;color:#111">${esc(q)}</div><div class="btns" style="grid-template-columns:1fr">${o.map((a, i) => `<button class="b" data-i="${i}" style="text-align:left">${esc(a[0])}</button>`).join('')}</div>`);
    stop = mgClock(box, 5, () => next(-5));
    box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => next(o[+b.dataset.i][1]));
  };
  paint();
}

/* Le bouton dans la fiche du métier (et des professions réglementées) */
proSection = (orig => j => { const sec = orig(j); try { sec.items.splice(1, 0, { n: 'Une journée au boulot (mini-jeu)', d: 'Montre ce que tu vaux, en 15 secondes', ic: 'spark', c: '#ff2e74', fn: () => run(jobGame, 'Taf') }); } catch (e) { } return sec; })(proSection);
