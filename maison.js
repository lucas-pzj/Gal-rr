/* ===== GALÈRE v5.56 — la Maison et le patrimoine : décoration, rénovation et agrandissements (chantier en mini-jeu),
   visites d'achat avec vices cachés (mini-jeu), locataires et marché immobilier, biens de grand luxe, et voisins. ===== */

CAT_COLOR.maison = '#ffb23e';
ACT_CATS.splice(ACT_CATS.findIndex(c => c[0] === 'argent') + 1, 0, ['maison', 'Maison']);
const mainHome = () => S.p.assets.find(a => a.k === 'home' && a.main) || null;
const homes = () => S.p.assets.filter(a => a.k === 'home' && !(assetDef(a) || {}).nohab);

/* ---------- Biens de grand luxe ---------- */
[A('home', 'Château de la Loire avec 40 chambres', [4000000, 12000000], { from: 1950, rent: .02, fame: 5 }), A('home', 'Île privée aux Maldives', [8000000, 30000000], { from: 1990, rent: .04, fame: 6 }),
 A('home', 'Hôtel particulier place Vendôme', [20000000, 60000000], { from: 1900, rent: .03, fame: 5 }), A('home', 'Ranch de 2 000 hectares au Texas', [5000000, 15000000], { from: 1880, rent: .02 }),
 A('land', 'Écurie de chevaux de course', [1500000, 6000000], { from: 1800, rent: .06, g: .03 }), A('land', 'Grand cru classé à Bordeaux', [20000000, 80000000], { from: 1855, rent: .04, g: .04, fame: 4 }),
 A('land', 'Station de ski privée', [30000000, 90000000], { from: 1960, rent: .05 }), A('car', 'Ferrari 250 GTO', [30000000, 60000000], { from: 1962, fame: 4 }),
 A('car', 'Wagon privé Pullman', [300000, 900000], { from: 1880, to: 1960 }), A('boat', 'Goélette de course classique', [2000000, 6000000], { from: 1900, rent: .04 }),
 A('lux', 'Œuf de Fabergé', [5000000, 30000000], { from: 1885, g: .05, v: .1, fame: 3 }), A('lux', 'Sac Birkin en crocodile', [40000, 400000], { from: 1984, g: .06, v: .1 }),
 A('lux', 'Diamant rose de 20 carats', [10000000, 50000000], { from: 1900, g: .04, v: .15, fame: 3 }), A('lux', 'Montre suisse à grandes complications', [200000, 3000000], { from: 1900, g: .05, v: .15 }),
 A('lux', 'Collection de voitures anciennes', [3000000, 20000000], { from: 1960, g: .05, v: .15 }), A('lux', 'Bible de Gutenberg', [20000000, 40000000], { from: 1500, g: .03, v: .05, fame: 3 })
].forEach((a, i) => { a.id = a.k + 'm' + i; ASSETS.push(a); });

/* ---------- Rénovation, agrandissement, décoration ---------- */
const RENO = () => { const y = yearNow(); return [
  ['Une piscine', .08, .9, 1950], ['Une véranda', .05, .5, 1880], ['Refaire la cuisine', .04, .35, 1900], ['Une salle de bains neuve', .04, .3, 1920], ['Isoler toute la maison', .03, .3, 1975],
  ['Aménager les combles', .07, .7, 1900], ['Une maison connectée', .02, .25, 2010], ['Un home cinéma', .02, .25, 1990], ['Des panneaux solaires', .03, .3, 2005],
  ['Une cheminée en pierre', .03, .3, -800], ['Creuser un puits', .03, .2, -800, 1950], ['Une orangerie', .05, .6, 1600, 1930], ['Une fontaine dans la cour', .03, .3, 1300], ['Agrandir d\'une aile', .12, 1.4, 1000]
].filter(r => y >= r[3] && (!r[4] || y <= r[4])); };
const DECO = () => { const y = yearNow(); return y < 1900
  ? [['Tapisseries et coffres sculptés', 'Rustique et chaleureux'], ['Dorures et miroirs partout', 'Le style « petit Versailles »'], ['Trophées de chasse aux murs', 'Douze têtes de cerf te regardent manger'], ['Simple et propre', 'Un sol balayé, c\'est déjà un luxe']]
  : [['Style scandinave', 'Bois clair, plaids et plantes qui meurent'], ['Bling-bling', 'Dorures, léopard et lustre en cristal'], ['Minimaliste', 'Trois meubles et beaucoup d\'écho'], ['Kitsch assumé', 'Nains de jardin et napperons de mamie'], ['Industriel', 'Briques, métal et ampoules à filament']]; };
function decorate(a, [n, d]) {
  if (lim('deco' + a.id, 1)) return ['Tu as déjà tout changé cette année. Laisse les murs respirer.', 'x'];
  const c = Math.max(rcost(300), Math.round(a.value * .01)); const e = pay(c); if (e) return [e, 'x'];
  a.deco = n; fx({ happy: rnd(4, 8) }); a.value = Math.round(a.value * (1 + rnd(0, 2) / 100));
  const vis = pick(rels('parent|sib|friend|spouse|lover'));
  return [`Nouvelle déco : ${n.toLowerCase()}. ${vis ? `${vis.first} est venu·e voir et a dit « c'est… original ».`.replace('venu·e', ag(vis, 'venu', 'venue')) : 'Tu passes des heures à admirer ton salon.'}`, 'g'];
}
assetActions = (orig => a => {
  const L = orig(a); if (a.k !== 'home' || (assetDef(a) || {}).nohab || S.p.age < 18) return L;
  L.unshift({ n: 'Rénover ou agrandir', ic: 'gear', d: a.upg && a.upg.length ? `Déjà : ${a.upg.join(', ').toLowerCase()}` : 'Un chantier, des artisans, des imprévus', menu: () => RENO().filter(r => !(a.upg || []).includes(r[0])).map(r => { const c = Math.max(rcost(2000), Math.round(a.value * r[2] * .3)); return { n: `${r[0]} · ${fmt(c)}`, d: `+${Math.round(r[1] * 100)} % de valeur environ`, run: () => { if (S.p.money < c) return [`Il te faut ${fmt(c)} pour lancer ce chantier.`, 'x']; if (lim('reno' + a.id, 1)) return ['Un chantier à la fois. Les voisins n\'en peuvent déjà plus.', 'x']; fx({ money: -c }); setTimeout(() => mgReno(a, r, c), 0); return ['', 'q']; } }; }) });
  L.unshift({ n: 'Décorer', ic: 'spark', d: a.deco ? `Style actuel : ${a.deco.toLowerCase()}` : 'Donner du caractère à ton intérieur', menu: () => DECO().map(dd => ({ n: dd[0], d: dd[1], run: () => decorate(a, dd) })) });
  if (a.rented && !a.main) {
    const t = tenantOf(a);
    L.splice(1, 0, { n: `Locataire : ${t.n}`, ic: 'users', d: TEN_TYPES[t.k][0], menu: () => [
      { n: 'Augmenter le loyer', d: 'Plus d\'argent, plus de risques', run: () => { if (lim('rentup' + a.id, 1)) return ['Tu as déjà augmenté le loyer cette année.', 'x']; a.rentUp = (a.rentUp || 0) + 1; if (chance(.35)) { a.ten = null; a.rented = false; return [`${t.n} a reçu ta lettre, a fait ses cartons et a rendu les clés. Ton bien est vide.`, 'b']; } return [`${t.n} a grincé des dents mais signé. Ton loyer augmente.`, 'g']; } },
      { n: 'Faire les réparations demandées', d: () => fmt(rcost(800)), run: () => { const e = pay(rcost(800)); if (e) return [e, 'x']; a.cond = Math.min(100, a.cond + 15); t.sat = clamp((t.sat || 50) + 20); return [`Tu as réparé la chaudière. ${t.n} t'envoie une carte de remerciement. C'est rare, garde-la.`, 'g']; } },
      { n: 'Changer de locataire', danger: 1, run: () => { a.ten = null; tenantOf(a); return [`${t.n} est parti${''}. Ton nouveau locataire s'appelle ${a.ten.n}. ${TEN_TYPES[a.ten.k][1]}`, 'n']; } }] });
    if (yearNow() >= 2010) L.push({ n: a.airbnb ? 'Arrêter la location touristique' : 'Passer en location touristique', ic: 'plane', d: a.airbnb ? '' : 'Plus rentable, plus chaotique', run: () => { a.airbnb = !a.airbnb; return [a.airbnb ? 'Ton bien passe en location de courte durée. Des touristes du monde entier vont adorer ta douche. Et parfois la casser.' : 'Retour à une location classique. Ton téléphone sonne enfin moins.', 'n']; } });
  }
  return L;
})(assetActions);

/* ---------- Le chantier (mini-jeu) ---------- */
const RENO_ART = () => { const y = yearNow(); return [['Le moins cher du coin', .7, .35, 'Il a un camion qui fume et un sourire inquiétant.'], y >= 1950 ? ['Un ami d\'ami, payé au noir', .55, .45, 'Pas de facture, pas de garantie, pas de questions.'] : ['Ton cousin qui « s\'y connaît »', .5, .5, 'Il a déjà construit un poulailler. Il a tenu deux hivers.'], ['Une entreprise sérieuse', 1, .12, 'Devis détaillé, assurance, et un chef de chantier qui répond.'], ['Le meilleur artisan de la région', 1.4, .05, 'Liste d\'attente de six mois, mais quel travail.']]; };
const RENO_INC = [
  { t: 'L\'artisan a disparu depuis dix jours. Son téléphone sonne dans le vide.', c: [['Le harceler jusqu\'à ce qu\'il revienne', -5, 0, 5, 'Il revient, bronzé. « J\'étais sur un autre chantier. » Aux Baléares, apparemment.'], ['En trouver un autre en urgence', 5, -10, 0, 'Le nouvel artisan regarde le travail de l\'ancien et soupire longuement. Ça coûte plus cher, mais ça avance.']] },
  { t: 'En cassant un mur, les ouvriers découvrent une poutre pourrie qui tient tout l\'étage.', c: [['Tout refaire dans les règles', 10, -20, 0, 'Ça coûte une fortune, mais ta maison ne s\'effondrera pas. C\'est un bon investissement, finalement.'], ['Mettre un coup de peinture dessus', -15, 0, 0, 'Personne ne verra rien. Jusqu\'au jour où quelqu\'un verra quelque chose.']] },
  { t: 'Le voisin se plaint du bruit et menace d\'appeler la mairie.', c: [['Lui offrir une bouteille', 0, -2, 0, 'Le voisin accepte la bouteille et revient tous les jours voir l\'avancée des travaux. Avec son verre.'], ['L\'ignorer', -3, 0, 10, 'La mairie a envoyé un inspecteur. Deux semaines de retard et un formulaire de douze pages.']] },
  { t: 'Les matériaux commandés sont arrivés… dans la mauvaise couleur.', c: [['Attendre la bonne livraison', 3, 0, 10, 'Trois semaines d\'attente, mais c\'est exactement ce que tu voulais.'], ['Faire avec cette couleur', -6, 0, 0, 'Ta salle de bains est maintenant vert pistache. Tu dis à tout le monde que c\'était voulu.']] },
  { t: 'En creusant, les ouvriers trouvent un vieux coffre enterré !', c: [['L\'ouvrir avec eux', 5, 15, 0, 'Des pièces anciennes et une lettre d\'amour de 1890. Tu partages avec les ouvriers, qui travaillent deux fois plus vite.'], ['Le garder pour toi en secret', 0, 20, 0, 'Tu caches le coffre. Les ouvriers t\'ont vu·e. Ils ne disent rien, mais leurs regards en disent long.']] },
  { t: 'L\'artisan propose « une petite option en plus, pas chère ».', c: [['Accepter', 8, -12, 5, 'L\'option n\'était pas chère. Les trois options qui ont suivi, si.'], ['Refuser poliment', 0, 0, 0, 'Il range son catalogue, un peu vexé. Le chantier continue.']] }
];
function mgReno(a, r, cost) {
  const st = { step: 0, q: 60, bud: 100, late: 0, art: null, log: [], used: [] };
  const paint = () => {
    const head = `<h2>Chantier : ${esc(r[0].toLowerCase())}</h2><div class="sub">${esc(a.n)}</div><div class="lbl">Qualité</div><div class="meter"><b style="width:${clamp(st.q)}%"></b></div><div class="lbl">Budget restant</div><div class="meter"><b style="width:${clamp(st.bud)}%"></b></div>${st.late ? `<div class="sub">Retard : ${st.late} jours</div>` : ''}`;
    const logH = st.log.length ? `<div class="chat">${st.log.map(t => `<div class="bub her">${esc(t)}</div>`).join('')}</div>` : '';
    let body;
    if (!st.art) { const AR = RENO_ART(); body = `<div class="lbl">Qui fait les travaux ?</div><div class="btns" style="grid-template-columns:1fr">${AR.map((x, i) => `<button class="b" data-a="${i}" style="text-align:left">${esc(x[0])}${x[1] !== 1 ? ` (${x[1] < 1 ? '−' : '+'}${Math.round(Math.abs(1 - x[1]) * 100)} %)` : ''}<br><small style="opacity:.7">${esc(x[3])}</small></button>`).join('')}</div>`; }
    else if (st.step >= 3) body = '<div class="btns"><button class="b p" id="end">Réceptionner les travaux</button></div>';
    else { if (!st.ev) { const L = RENO_INC.filter(e => !st.used.includes(e)); st.ev = chance(st.art[2] + .3) ? pick(L) : null; if (st.ev) st.used.push(st.ev); }
      body = st.ev ? `<div class="msg">Étape ${st.step + 1} / 3</div><div class="card" style="width:auto;height:auto;display:block;padding:14px;text-align:left;font:15px/1.4 system-ui;color:#111">${esc(st.ev.t)}</div><div class="btns" style="grid-template-columns:1fr">${st.ev.c.map((c, i) => `<button class="b" data-o="${i}" style="text-align:left">${esc(c[0])}</button>`).join('')}</div>`
        : `<div class="msg">Étape ${st.step + 1} / 3</div><div class="card" style="width:auto;height:auto;display:block;padding:14px;text-align:left;font:15px/1.4 system-ui;color:#111">${esc(pick(['Le chantier avance sans encombre. Les ouvriers chantent à la radio.', 'Rien à signaler. Un miracle. Tu touches du bois, littéralement.', 'Bonne semaine : murs montés, café bu, voisins calmes.']))}</div><div class="btns"><button class="b" id="next">Continuer</button></div>`; }
    const box = mgOpen(head + logH + body); const ch = box.querySelector('.chat'); if (ch) ch.scrollTop = ch.scrollHeight;
    box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const x = RENO_ART()[+b.dataset.a]; st.art = x; st.q = clamp(40 + x[1] * 30); st.bud = clamp(100 + (1 - x[1]) * 40); st.log.push(`Tu choisis : ${x[0].toLowerCase()}.`); paint(); });
    box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const c = st.ev.c[+b.dataset.o]; st.q = clamp(st.q + c[1]); st.bud = st.bud + c[2]; st.late += c[3]; st.log.push(c[4].replace(/·e\b/g, S.p.gender === 'F' ? 'e' : '')); st.step++; st.ev = null; paint(); });
    const n = box.querySelector('#next'); if (n) n.onclick = () => { st.q = clamp(st.q + rnd(0, 6)); st.step++; st.ev = null; paint(); };
    const e = box.querySelector('#end'); if (e) e.onclick = () => mgFinish(() => renoEnd(a, r, cost, st), 'Biens');
  };
  paint();
}
function renoEnd(a, r, cost, st) {
  const extra = Math.round(cost * (100 - st.bud) / 100); if (extra > 0) fx({ money: -extra }); else if (extra < 0) fx({ money: -extra });
  const gain = Math.round(a.value * r[1] * (st.q / 70)); a.value += gain; a.cond = Math.min(100, Math.max(a.cond, st.q)); (a.upg = a.upg || []).push(r[0]);
  fx({ happy: Math.round((st.q - 40) / 6) });
  const q = st.q >= 80 ? 'Un travail magnifique. Tu fais visiter à tout le monde, même au facteur.' : st.q >= 55 ? 'Le résultat est correct. Il y a une fissure dans un coin, mais tu mettras un meuble devant.' : 'Le résultat est… discutable. Ça tient debout, c\'est l\'essentiel.';
  if (extra > 0) say(`Dépassement de budget : ${fmt(extra)}.`, 'b', 'Biens'); else if (extra < 0) say(`Tu récupères ${fmt(-extra)} d'économies sur le chantier.`, 'g', 'Biens');
  return [`${q} Ta maison prend ${fmt(gain)} de valeur.`, st.q >= 55 ? 'g' : 'n'];
}

/* ---------- La visite d'achat (mini-jeu) ---------- */
const VICES = [['de l\'humidité derrière l\'armoire', 'Taper sur les murs'], ['des termites dans la charpente', 'Monter au grenier'], ['une toiture à refaire', 'Regarder le plafond'], ['une installation électrique d\'époque', 'Ouvrir le tableau électrique'],
  ['des voisins qui font la fête tous les soirs', 'Discuter avec les voisins'], ['une cave inondée à chaque orage', 'Descendre à la cave'], ['une chaudière en fin de vie', 'Allumer le chauffage'], ['un projet d\'autoroute juste derrière', 'Demander à la mairie']];
function mgVisite() {
  const p = S.p, items = shopItems('home').filter(it => !it.def.nohab).slice(0, 3);
  if (!items.length) return;
  const st = { it: null, vices: [], found: [], tries: 3, disc: 0 };
  const paint = () => {
    let body;
    if (!st.it) body = `<h2>Visites</h2><div class="sub">L'agent immobilier te propose trois biens. Lequel visiter ?</div><div class="btns" style="grid-template-columns:1fr">${items.map((it, i) => `<button class="b" data-v="${i}" style="text-align:left">${esc(it.n)}<br><small style="opacity:.7">${esc(fmt(it.price))}</small></button>`).join('')}</div><div class="btns"><button class="b" id="q">Rentrer chez toi</button></div>`;
    else {
      const left = VICES.filter(v => !st.checked.includes(v[1])).slice(0, 4);
      body = `<h2>${esc(st.it.n)}</h2><div class="sub">Prix affiché : ${esc(fmt(st.it.price))}${st.disc ? ` · négocié à ${esc(fmt(Math.round(st.it.price * (1 - st.disc))))}` : ''}</div>
        <div class="chat">${st.log.map(t => `<div class="bub her">${esc(t)}</div>`).join('')}</div>
        <div class="msg">Vérifications restantes : ${st.tries}</div>
        ${st.tries > 0 ? `<div class="btns" style="grid-template-columns:1fr 1fr">${left.map(v => `<button class="b" data-c="${esc(v[1])}">${esc(v[1])}</button>`).join('')}</div>` : ''}
        <div class="btns"><button class="b p" id="buy">Acheter${st.found.length ? ' en négociant' : ''}</button><button class="b" id="no">Renoncer</button></div>`;
    }
    const box = mgOpen(body); const ch = box.querySelector('.chat'); if (ch) ch.scrollTop = ch.scrollHeight;
    box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { st.it = items[+b.dataset.v]; st.vices = VICES.filter(() => chance(.3)); st.checked = []; st.log = [pick(['L\'agent ouvre les volets en grand : « Lumineux, hein ? »', 'L\'agent parle très vite et très fort. C\'est rarement bon signe.', 'Ça sent la peinture fraîche. Beaucoup. Trop.'])]; paint(); });
    box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const k = b.dataset.c, v = VICES.find(x => x[1] === k); st.checked.push(k); st.tries--;
      if (st.vices.includes(v)) { st.found.push(v); st.disc = Math.min(.3, st.disc + .07); st.log.push(`${k} : tu découvres ${v[0]} ! L'agent devient très pâle.`); } else st.log.push(`${k} : rien à signaler. L'agent sourit, soulagé.`); paint(); });
    const q = box.querySelector('#q'); if (q) q.onclick = () => mgFinish(() => ['Tu rentres chez toi. Finalement, ton logement n\'est pas si mal.', 'n'], 'Biens');
    const no = box.querySelector('#no'); if (no) no.onclick = () => mgFinish(() => [st.found.length ? `Tu as bien fait de renoncer : ${st.found.map(v => v[0]).join(' et ')}. Tu as échappé au pire.` : 'Tu renonces. Il y en aura d\'autres.', 'n'], 'Biens');
    const bu = box.querySelector('#buy'); if (bu) bu.onclick = () => mgFinish(() => visiteBuy(st), 'Biens');
  };
  paint();
}
function visiteBuy(st) {
  const p = S.p, it = st.it, price = Math.round(it.price * (1 - st.disc));
  const fake = Object.assign({}, it, { price }), res = buy(fake, p.money >= price ? 'cash' : 'credit');
  if (res[1] === 'x') return res;
  const a = p.assets[p.assets.length - 1], hidden = st.vices.filter(v => !st.found.includes(v));
  if (hidden.length) { a.cond = Math.max(10, a.cond - 20 * hidden.length); a.value = Math.round(a.value * (1 - .08 * hidden.length)); return [`${res[0]} Mauvaise surprise après l'emménagement : ${hidden.map(v => v[0]).join(' et ')}. Il fallait mieux vérifier.`, 'n']; }
  return [`${res[0]}${st.disc ? ` Grâce à ta visite minutieuse, tu as négocié ${Math.round(st.disc * 100)} % de rabais.` : ''} Aucune mauvaise surprise : bien joué.`, 'g'];
}

/* ---------- Les locataires ---------- */
const TEN_TYPES = { parfait: ['Paie à l\'heure, ne fait pas de bruit', 'Un locataire parfait. Méfie-toi, c\'est louche.'], fetard: ['Fait la fête tous les week-ends', 'Ses amis sont nombreux et ses enceintes puissantes.'], retard: ['Paie toujours en retard', 'Il a toujours une bonne excuse. Toujours une nouvelle.'], bricoleur: ['Refait tout à sa façon', 'Il a « juste un peu » abattu une cloison.'], animaux: ['Vit avec beaucoup d\'animaux', 'Deux chiens, quatre chats et un perroquet. Au moins.'], mamie: ['Une vieille dame adorable', 'Elle t\'apporte des gâteaux à chaque visite. Tu ne pourras jamais augmenter son loyer.'] };
function tenantOf(a) { if (!a.ten) { const x = npc(null, 22, 80); a.ten = { n: `${x.first} ${x.last}`, k: pick(Object.keys(TEN_TYPES)), sat: 60 }; } return a.ten; }
const TEN_EV = {
  fetard: ['Les voisins de ton locataire se plaignent : fête jusqu\'à 5 h du matin, trois week-ends de suite.', [['Lui envoyer un avertissement', 0, 'Il s\'excuse et fait désormais ses fêtes… en semaine.'], ['Lui donner congé', -1, 'Il part. Il laisse des confettis dans chaque recoin, pour les dix prochaines années.']]],
  retard: ['Ton locataire n\'a pas payé depuis trois mois. « La semaine prochaine, promis. »', [['Être patient', -.25, 'Il finit par payer, avec un mois de retard et un pot de confiture en excuse.'], ['Lancer une procédure', -.5, 'Huissier, tribunal, des mois de procédure. Tu récupères ton bien et un ulcère.']]],
  bricoleur: ['Ton locataire a repeint tout l\'appartement en violet et installé une mezzanine.', [['Accepter ses travaux', 0, 'La mezzanine est solide. Le violet, moins. Ton bien prend un peu de valeur, et beaucoup de caractère.', .02], ['Exiger la remise en état', -.1, 'Il remet tout comme avant en ronchonnant. Il laisse quand même un mur violet, par principe.']]],
  animaux: ['L\'appartement de ton locataire sent fort. Très fort. Les voisins parlent d\'une ménagerie.', [['Fermer les yeux', 0, 'Tu fermes les yeux. Et le nez. Quand il partira, il faudra tout refaire.', -.03], ['Lui demander de se séparer de quelques bêtes', -.1, 'Il pleure, tu culpabilises, il garde tout. Mais il promet d\'aérer.']]],
  parfait: ['Ton locataire parfait t\'annonce qu\'il part : il s\'achète une maison.', [['Lui souhaiter bonne chance', 0, 'Il part en laissant l\'appartement plus propre qu\'à son arrivée. Le prochain ne sera jamais aussi bien.'], ['Essayer de le retenir', 0, 'Tu lui proposes une baisse de loyer. Il part quand même, mais il te laisse une bouteille de champagne.']]],
  mamie: ['Ta locataire, la vieille dame, t\'invite pour le thé. Elle a préparé trois gâteaux.', [['Accepter', 0, 'Trois heures de thé, de photos de petits-enfants et de gâteaux. Tu repars avec une boîte de madeleines. Le meilleur investissement de ta vie.'], ['Prétexter un rendez-vous', 0, 'Elle comprend. Elle te laisse quand même une part de gâteau dans ta boîte aux lettres.']]]
};
ev({ id: 'ten_ev', title: 'Ton locataire', keep: true,
  t: (s, c) => { const a = S.p.assets.find(x => x.id === c.aid); return a ? `${a.n} — ${tenantOf(a).n}. ${TEN_EV[tenantOf(a).k][0]}` : 'Rien.'; },
  c: [0, 1].map(i => [(s, c) => { const a = S.p.assets.find(x => x.id === c.aid); return a ? TEN_EV[tenantOf(a).k][1][i][0] : 'Bon'; }, (s, c) => { const a = S.p.assets.find(x => x.id === c.aid); if (!a) return ['Bon.', 'n']; const ch = TEN_EV[tenantOf(a).k][1][i];
    if (ch[1]) fx({ money: Math.round(rentOf(a) * ch[1]) }); if (ch[3]) a.value = Math.round(a.value * (1 + ch[3]));
    if (tenantOf(a).k === 'parfait' || (i === 1 && ['fetard', 'retard'].includes(tenantOf(a).k))) { a.ten = null; tenantOf(a); }
    return [ch[2], 'n']; }])
});
const AIRBNB_EV = ['Des touristes ont organisé un mariage de 80 personnes dans ton appartement de 40 m².', 'Un client a laissé un avis 5 étoiles et un poisson rouge.', 'Les voisins ont signé une pétition contre « le défilé de valises à roulettes ».', 'Un client a cassé la douche en voulant « tester la pression ».'];

/* ---------- Le marché immobilier et la vie des biens ---------- */
function homeYear() {
  const p = S.p, y = yearNow(); if (!p || S.dead) return;
  const cyc = (y >= 1991 && y <= 1996) ? -.03 : (y >= 1998 && y <= 2007) ? .06 : (y === 2008 || y === 2009) ? -.07 : (y >= 2015 && y <= 2022) ? .03 : (y >= 2023 && y <= 2024) ? -.04 : 0;
  if (cyc && p.country === 'FR') { p.assets.filter(a => a.k === 'home' || a.k === 'land').forEach(a => a.value = Math.round(a.value * (1 + cyc))); if (p.assets.some(a => a.k === 'home') && !p.flags['immo' + y] && chance(.5)) { p.flags['immo' + y] = 1; say(cyc > 0 ? 'Le marché immobilier s\'envole : tes biens prennent de la valeur. À la télé, on parle de « bulle ».' : 'Le marché immobilier recule : tes biens perdent de la valeur. Les agents immobiliers sourient moins.', cyc > 0 ? 'g' : 'b', 'Biens'); } }
  for (const a of p.assets) {
    if (a.k !== 'home' || !a.rented || a.main) continue;
    if (a.rentUp) fx({ money: Math.round(rentOf(a) * .08 * a.rentUp) });
    if (a.airbnb) { fx({ money: Math.round(rentOf(a) * .6) }); if (chance(.3)) { a.cond = Math.max(0, a.cond - rnd(3, 10)); say(pick(AIRBNB_EV), 'n', 'Biens'); } }
    else if (chance(.14)) { queue('ten_ev', { aid: a.id }); break; }
  }
}
crimeYear = (orig => () => { orig(); homeYear(); })(crimeYear);

/* ---------- Les voisins ---------- */
const VOIS_TYPES = { commere: ['Le bavard', 'La commère'], bruyant: ['Le bruyant', 'La bruyante'], jardinier: ['Le jardinier obsessionnel', 'La jardinière obsessionnelle'], sympa: ['Le voisin parfait', 'La voisine parfaite'], emprunteur: ['L\'emprunteur', 'L\'emprunteuse'], mystere: ['Le mystérieux', 'La mystérieuse'] };
const VOIS_D = { commere: 'Sait tout sur tout le monde, et le répète', bruyant: 'Perceuse le dimanche, batterie le soir', jardinier: 'Sa pelouse est coupée aux ciseaux à ongles', sympa: 'Arrose tes plantes, garde ton chat', emprunteur: 'A ta tondeuse depuis deux ans', mystere: 'On ne l\'a jamais vu de jour' };
function voisins() { const p = S.p; if (!p.vois || p.vois.city !== p.city) { p.vois = { city: p.city, L: [0, 1, 2].map(() => { const x = npc(null, 25, 85); return { n: x.first, g: x.gender, k: pick(Object.keys(VOIS_TYPES)), rel: rnd(30, 70) }; }) }; } return p.vois.L; }
const vG = (v, m, f) => v.g === 'F' ? f : m;
function voisMenu() {
  const y = yearNow();
  return voisins().map(v => ({ n: `${v.n} · ${vG(v, VOIS_TYPES[v.k][0], VOIS_TYPES[v.k][1])}`, d: `${VOIS_D[v.k]} · relation ${v.rel}/100`, menu: () => [
    { n: y < 1900 ? 'L\'inviter à boire un verre' : 'L\'inviter à l\'apéro', run: () => { if (lim('vapero' + v.n, 1)) return [`${v.n} est déjà venu${vG(v, '', 'e')} cette année.`, 'x']; v.rel = clamp(v.rel + rnd(5, 15)); fx({ happy: 3 });
      return [v.k === 'commere' ? `${v.n} est restée trois heures et t'a raconté la vie de tout l'immeuble. Tu sais maintenant qui trompe qui. Tu aurais préféré ne pas savoir.`.replace('restée', vG(v, 'resté', 'restée')) : v.k === 'mystere' ? `${v.n} est venu${vG(v, '', 'e')} à 23 h, a bu un verre d'eau, et n'a rien dit de personnel. Le mystère reste entier.` : `Apéro réussi avec ${v.n}. Vous vous tutoyez maintenant, et vous vous prêtez des œufs.`, 'g']; } },
    { n: 'Lui demander un service', run: () => { if (lim('vserv' + v.n, 1)) return ['Tu as déjà demandé un service cette année.', 'x']; if (v.rel >= 50 || v.k === 'sympa') { v.rel = clamp(v.rel - 3); fx({ happy: 2 }); return [`${v.n} accepte d'arroser tes plantes pendant tes vacances. Elles n'ont jamais été aussi belles.`, 'g']; } v.rel = clamp(v.rel - 8); return [`${v.n} te regarde comme si tu lui demandais un rein.`, 'b']; } },
    { n: v.k === 'bruyant' ? 'Te plaindre du bruit' : v.k === 'jardinier' ? 'Lui parler de la haie mitoyenne' : v.k === 'emprunteur' ? 'Récupérer ta tondeuse' : 'Lui faire une remarque', danger: 1, run: () => { if (lim('vplainte' + v.n, 1)) return ['Tu as déjà râlé cette année. On va finir par t\'appeler « le voisin relou ».', 'x'];
      if (chance(.5)) { v.rel = clamp(v.rel - 5); return [v.k === 'bruyant' ? `${v.n} s'excuse et promet de faire moins de bruit. Le soir même, il passe l'aspirateur à 23 h, mais en chaussettes.` : v.k === 'emprunteur' ? `${v.n} te rend ta tondeuse. Elle est cassée, sans essence, et décorée d'un autocollant.` : `${v.n} prend la remarque plutôt bien. Vous restez en bons termes.`, 'n']; }
      v.rel = clamp(v.rel - 20); queue('vois_conflit', { n: v.n }); return ['', 'q']; } }] }));
}
ev({ id: 'vois_conflit', title: 'Guerre de voisinage', keep: true,
  t: (s, c) => `Ça dégénère avec ${c.n}. Il y a eu des mots, des portes claquées, et maintenant des petits mots passifs-agressifs dans les boîtes aux lettres.`,
  c: [
    ['Faire la paix avec une tarte', (s, c) => { const v = voisins().find(x => x.n === c.n); if (v) v.rel = clamp(v.rel + 20); return ['La tarte a fait des miracles. Vous enterrez la hache de guerre, et vous la repeignez ensemble.', 'g']; }],
    ['Escalader : avocat et huissier', (s, c) => { const m = rcost(rnd(1500, 4000)); fx({ money: -m, happy: -5 }); return [`Deux ans de procédure, ${fmt(m)} de frais, pour une haie de 40 centimètres. Tu as gagné. La haie, elle, a repoussé.`, 'n']; }],
    ['Déménager', s => { fx({ happy: -2 }); return ['Tu as envisagé de déménager. Puis tu as vu les prix de l\'immobilier. Tu restes, et tu salues froidement.', 'n']; }]
  ] });
ev({ id: 'vois_fete', a: [18, 90], w: 1, title: 'La fête des voisins', if: s => yearNow() >= 1999 && s.p.home !== 'parents',
  t: () => 'C\'est la fête des voisins ! Des tables dans la cour, des chips, et ce voisin du troisième que personne ne connaît.',
  c: [
    ['Apporter ta spécialité', s => { voisins().forEach(v => v.rel = clamp(v.rel + rnd(3, 10))); fx({ happy: 5 }); return [pick(['Ton cake a eu un succès fou. Tout l\'immeuble veut la recette. Tu ne la donneras jamais.', 'Tu as apporté ta salade de pâtes. Elle est restée intacte. Mais tu as passé une super soirée.']), 'g']; }],
    ['Faire une apparition rapide', s => ['Tu es descendu·e dix minutes, tu as mangé trois chips et serré deux mains. Mission accomplie.', 'n']],
    ['Rester chez toi', s => { voisins().forEach(v => v.rel = clamp(v.rel - 3)); return ['Tu restes chez toi. Tu entends la fête par la fenêtre. Ils parlent de toi, tu en es sûr·e.', 'n']; }]
  ] });
ev({ id: 'vois_copro', a: [25, 90], w: 1, title: 'L\'assemblée de copropriété', if: s => yearNow() >= 1965 && s.p.assets.some(a => a.k === 'home' && /Appartement|Studio|T2|T3|Penthouse|Loft/.test(a.n)),
  t: () => 'Assemblée générale de copropriété. Ordre du jour : le ravalement de façade. Durée prévue : 1 h. Durée réelle : 4 h 30.',
  c: [
    ['Voter pour le ravalement', s => { const m = rcost(rnd(2000, 6000)); fx({ money: -m }); s.p.assets.filter(a => a.k === 'home').forEach(a => a.value = Math.round(a.value * 1.03)); return [`Le ravalement est voté. Ta quote-part : ${fmt(m)}. L'immeuble est magnifique, ton compte en banque beaucoup moins.`, 'n']; }],
    ['Voter contre', s => ['Le ravalement est rejeté à une voix près. La façade continue de perdre des morceaux, mais ton porte-monnaie te remercie.', 'n']],
    ['Te présenter comme président·e du conseil syndical', s => { fx({ happy: -3 }); s.p.fame = Math.min(100, (s.p.fame || 0) + 1); return ['Tu es élu·e. Désormais, tout l\'immeuble t\'appelle pour chaque ampoule grillée. Bienvenue dans ton nouveau cauchemar.', 'n']; }]
  ] });
ev({ id: 'vois_colis', a: [18, 90], w: 1, title: 'Le voisin', if: s => yearNow() >= 1960 && s.p.home !== 'parents',
  init: () => ({ i: rnd(0, 2) }),
  t: (s, c) => { const v = voisins()[c.i || 0]; c.k = c.k != null ? c.k : rnd(0, 3); return [`Ton voisin ${v.n} a reçu un colis à ton nom et l'a ouvert « par erreur ».`, `Ton voisin ${v.n} a garé sa voiture devant ton garage pour la troisième fois.`, `Ton voisin ${v.n} a laissé son linge sécher devant ta fenêtre.`, `Ton voisin ${v.n} a adopté un coq qui chante à 5 h.`][c.k].replace('Ton voisin', vG(v, 'Ton voisin', 'Ta voisine')); },
  c: [
    ['Laisser passer', s => { fx({ happy: -2 }); return ['Tu laisses passer. Tu es une personne zen. Tu respires. Tu comptes jusqu\'à dix. Puis jusqu\'à cent.', 'n']; }],
    ['Aller lui en parler', (s, c) => { const v = voisins()[c.i || 0]; if (chance(.6)) { v.rel = clamp(v.rel + 3); return [`${v.n} s'excuse et t'offre des œufs frais. Vous êtes presque amis.`, 'g']; } v.rel = clamp(v.rel - 10); return [`${v.n} te claque la porte au nez. La guerre froide commence.`, 'b']; }]
  ] });

/* ---------- Les activités « Maison » ---------- */
ACTIVITIES.push(
  { id: 'visites', cat: 'maison', ic: 'key', from: 1800, n: 'Visiter des biens à vendre', d: 'Repère les vices cachés avant d\'acheter', w: 'free', ok: p => p.age >= 18 && !p.prison, why: () => 'Dès 18 ans', run: () => { if (lim('visites', 2)) return ['Tu as déjà fait le tour des agences cette année.', 'x']; setTimeout(mgVisite, 0); return ['', 'q']; } },
  { id: 'chezmoi', cat: 'maison', ic: 'home', n: 'Ta maison', d: () => { const h = mainHome(); return h ? `${h.n} · état ${h.cond} %` : 'Tu n\'es pas propriétaire'; }, w: 'free', ok: () => !!mainHome(), why: () => 'Achète d\'abord une maison (dans Biens)', menu: () => { const a = mainHome(); return assetActions(a).filter(x => !/Vendre|Assurer|Résilier/.test(x.n)); } },
  { id: 'voisins', cat: 'maison', ic: 'users', from: 1500, n: 'Tes voisins', d: () => voisins().map(v => v.n).join(', '), w: 'free', ok: p => p.age >= 12 && p.home !== 'parents', why: () => 'Quand tu auras ton chez-toi', menu: () => voisMenu() }
);
