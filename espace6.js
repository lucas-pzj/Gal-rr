/* ===== GALÈRE v6.16 — symbiose : l'univers devient ta vie, pas une option.
   Un onglet à part dans la barre du bas (Galaxie, Pouvoirs, Magie, Aventure) qui regroupe tout le contenu de l'univers.
   Space opera d'abord : la vie quotidienne galactique s'invite dans le fil chaque année, tes proches ont leur propre rôle
   dans la galaxie (pilotes, contrebandiers, Gardiens…) et réagissent à ta voie, et ta voie compte comme ton métier. ===== */
const R43_TAB = { space: ['Galaxie', 'globe', ['r33_galaxie', 'r41_sport']], hero: ['Pouvoirs', 'bolt', ['r29_pouvoirs']], magie: ['Magie', 'spark', ['r31_magie', 'r40_banque']], fantasy: ['Aventure', 'shield', ['r35_aventure']] };
(() => { const st = document.createElement('style'); st.textContent = 'nav.six{grid-template-columns:1fr 1fr 1fr 80px 1fr 1fr}'; document.head.appendChild(st); })();

/* ---------- L'onglet de l'univers ---------- */
renderNav = (orig => function () {
  orig.apply(this, arguments);
  const T = S && !S.dead && R43_TAB[S.uni], nav = $('nav'); nav.classList.toggle('six', !!T);
  if (!T) return;
  const ab = $('ageBtn'); ab.insertAdjacentHTML('beforebegin', `<button class="tab uni" data-tab="uni">${ic(T[1])}${esc(T[0])}</button>`);
  nav.querySelector('[data-tab="uni"]').onclick = () => { if (S && !S.dead && !UI.modal) openSheet(viewUni); };
})(renderNav);
function r43Info() {
  const p = S.p, s = p.sp; if (S.uni !== 'space' || !s) return '';
  const o = s.eo, path = s.path ? r33T() : (p.age < 16 ? 'Trop jeune pour choisir' : 'Aucune pour l\'instant');
  return `<div class="card kv">${kv('Planète', esc(R33_PL[s.pl][0]))}${kv('Quartier', esc(p.city))}${kv('Ère', esc(UNI_ERAS.space[r39E() - 1].n))}${kv('Ta voie', esc(path))}${kv('Sensibilité à l\'Éther', `<span class="num">${s.eth}/100</span>`)}${s.path === 'gardien' ? barKV(`Obscurité (${s.ombre})`, s.ombre, '--bad') : ''}${o && o.col ? kv('Lame-lumière', esc({ bleue: 'Bleue', verte: 'Verte', violette: 'Violette', jaune: 'Jaune', rouge: 'Rouge', blanche: 'Blanche' }[o.col] || o.col)) : ''}</div>`;
}
function viewUni() {
  const p = S.p, T = R43_TAB[S.uni]; if (!T) return { title: '', secs: [] };
  const L = [], off = [];
  for (const id of T[2]) {
    const a = ACTIVITIES.find(x => x.id === id); if (!a) continue;
    const n = typeof a.n === 'function' ? a.n() : a.n;
    if (a.ok(p)) a.menu().forEach(it => L.push(Object.assign({}, it, { g: n })));
    else off.push(`${n} : ${a.why ? a.why(p) : 'pas encore'}`);
  }
  const intro = L.length ? '' : { space: G('Tu es encore trop petit pour la galaxie. Grandis un peu.', 'Tu es encore trop petite pour la galaxie. Grandis un peu.'), hero: 'Pas encore de pouvoir. Patience, ça vient parfois d\'un coup.', magie: 'Pas encore de lettre de l\'Académie. À onze ans, peut-être.', fantasy: G('Tu es encore trop petit pour l\'aventure.', 'Tu es encore trop petite pour l\'aventure.') }[S.uni];
  return { title: T[0], hero: r43Info(), intro, secs: L.length ? menuSecs(L, T[0]) : [{ items: [] }] };
}
activityList = (orig => function () { const L = orig.apply(this, arguments), T = S && R43_TAB[S.uni]; return T ? L.filter(a => !T[2].includes(a.id)) : L; })(activityList);

/* ---------- Ta voie = ton métier ---------- */
viewCareer = (orig => function () {
  const v = orig.apply(this, arguments), p = S.p, s = p.sp;
  if (S.uni !== 'space' || !s || !s.path || p.prison || (s.path !== 'gardien' && p.age < 16)) return v;
  const sal = s.path === 'contre' ? 'Selon les contrats' : `<span class="num">${fmt(EM(Math.round({ gardien: 8000, pilote: 30000, senat: 55000 }[s.path] * [1, 1.3, 1.7, 2.3, 3.5][r33Rank()])))}</span>/an`;
  const sec = { h: 'Ta carrière galactique', html: `<div class="card kv">${kv('Poste', esc(r33T()))}${kv('Revenu', sal)}${barKV(`Réputation (${s.rep})`, s.rep, '--good')}</div>`, items: [{ n: 'Ouvrir l\'onglet Galaxie', d: 'Missions, pouvoirs, duels, carrière', ic: 'globe', c: '#5ec8ff', rt: '›', fn: () => pushSheet(viewUni) }] };
  v.secs = [sec].concat(v.secs || []);
  return v;
})(viewCareer);
const r43Quit = () => { const p = S.p; if (!p.job) return; const t = p.job.title; p.job = null; say(`Tu quittes ton poste de ${t}. Désormais, ta voie dans la galaxie est ton seul métier.`, 'n', 'Taf'); };
EV.r33_voie.c.forEach(ch => { ch[1] = (o => function () { r43Quit(); return o.apply(this, arguments); })(ch[1]); });

/* ---------- Tes proches ont leur rôle dans la galaxie ---------- */
const r43Sp = () => !!(R39_NEXT || (S && S.uni === 'space'));
addRel = (orig => function (o) {
  const r = orig.apply(this, arguments);
  if (r && r.type !== 'pet' && r43Sp() && r.gal === undefined) {
    const x = R(); r.gal = x < .04 ? 'gardien' : x < .16 ? 'pilote' : x < .24 ? 'contre' : x < .28 ? 'senat' : '';
    if (r.gal === 'senat' && r.age < 30) r.gal = 'pilote';
    if (r.gal && r.age >= 20 && r.type !== 'kid') r.job = { gardien: ag(r, 'Gardien de l\'Éther', 'Gardienne de l\'Éther'), pilote: ag(r, 'pilote de vaisseau', 'pilote de vaisseau'), contre: ag(r, 'contrebandier', 'contrebandière'), senat: ag(r, 'sénateur', 'sénatrice') }[r.gal];
  }
  return r;
})(addRel);
relActions = (orig => function (r) {
  const L = orig.apply(this, arguments), p = S.p, s = p.sp; if (S.uni !== 'space' || !s || !r.alive || r.type === 'pet' || r.age < 8) return L;
  const tag = k => lim('r43' + r.id + k, 1);
  if (r.gal === 'pilote' || r.gal === 'contre') L.push({ n: 'Faire un tour dans son vaisseau', run: () => { if (tag('v')) return ['Son vaisseau est au garage. Une autre fois.', 'x']; fx({ happy: 7 }); r.rel = clamp(r.rel + 6); return [ag(r, `${r.first} te fait faire le tour des anneaux de la planète, à fond. Tu cries pendant tout le trajet. De joie, surtout.`, `${r.first} te fait faire le tour des anneaux de la planète, à fond. Tu cries pendant tout le trajet. De joie, surtout.`), 'g']; } });
  if (r.gal === 'gardien' && s.eth >= 35) L.push({ n: ag(r, 'Méditer avec lui dans l\'Éther', 'Méditer avec elle dans l\'Éther'), run: () => { if (tag('m')) return ['Une méditation par an, ça suffit pour l\'instant.', 'x']; s.eth = clamp(s.eth + 3); s.ombre = Math.max(0, s.ombre - 4); r.rel = clamp(r.rel + 5); return [ag(r, `${r.first} t'apprend à écouter l'Éther. Pendant une heure, vous ne dites rien. C'est le meilleur moment de l'année.`, `${r.first} t'apprend à écouter l'Éther. Pendant une heure, vous ne dites rien. C'est le meilleur moment de l'année.`), 'g']; } });
  if (s.path && r.age >= 12) L.push({ n: 'Lui parler de ta voie', run: () => { if (tag('p')) return ['Vous en avez déjà parlé cette année.', 'x']; return r43Talk(r); } });
  return L;
})(relActions);
function r43Talk(r) {
  const s = S.p.sp, d = s.path === 'gardien' && s.ombre >= 60, ok = d ? r.gal === 'senat' || chance(.2) : chance(.7);
  r.rel = clamp(r.rel + (ok ? 6 : -10));
  const T = {
    gardien: [ag(r, `${r.first} t'écoute raconter le Temple, les épreuves, ta lame. Il te serre dans ses bras : « Je suis fier de toi. »`, `${r.first} t'écoute raconter le Temple, les épreuves, ta lame. Elle te serre dans ses bras : « Je suis fière de toi. »`), ag(r, `${r.first} t'écoute, inquiet. « Les Gardiens meurent jeunes, tu sais. » Il ne dort pas de la nuit.`, `${r.first} t'écoute, inquiète. « Les Gardiens meurent jeunes, tu sais. » Elle ne dort pas de la nuit.`)],
    abime: [ag(r, `${r.first} regarde tes yeux, qui ont changé de couleur. Il ne dit rien, puis il murmure : « Je t'aime quand même. »`, `${r.first} regarde tes yeux, qui ont changé de couleur. Elle ne dit rien, puis elle murmure : « Je t'aime quand même. »`), ag(r, `${r.first} recule quand tu allumes ta lame rouge. « Tu n'es plus la personne que je connaissais. » Il part sans se retourner.`, `${r.first} recule quand tu allumes ta lame rouge. « Tu n'es plus la personne que je connaissais. » Elle part sans se retourner.`)],
    pilote: [ag(r, `${r.first} veut tout savoir de ton escadron. Il colle une photo de ton chasseur sur son frigo.`, `${r.first} veut tout savoir de ton escadron. Elle colle une photo de ton chasseur sur son frigo.`), ag(r, `${r.first} te reproche de te battre pour une guerre qui n'est pas la tienne. Le repas finit en silence.`, `${r.first} te reproche de te battre pour une guerre qui n'est pas la tienne. Le repas finit en silence.`)],
    contre: [ag(r, `${r.first} rit de tes histoires de contrebande. Il te demande si tu peux lui ramener « un petit truc » de Kessar.`, `${r.first} rit de tes histoires de contrebande. Elle te demande si tu peux lui ramener « un petit truc » de Kessar.`), ag(r, `${r.first} te supplie d'arrêter avant de finir en prison. Tu changes de sujet.`, `${r.first} te supplie d'arrêter avant de finir en prison. Tu changes de sujet.`)],
    senat: [ag(r, `${r.first} t'écoute parler du Sénat avec des étoiles dans les yeux. Il veut un autographe. Pour rire, mais pas que.`, `${r.first} t'écoute parler du Sénat avec des étoiles dans les yeux. Elle veut un autographe. Pour rire, mais pas que.`), ag(r, `${r.first} te traite de « vendu » parce que tu fais de la politique. Ambiance.`, `${r.first} te traite de « vendue » parce que tu fais de la politique. Ambiance.`)]
  };
  const k = d ? 'abime' : s.path;
  return [T[k][ok ? 0 : 1], ok ? 'g' : 'b'];
}
ev({ id: 'r43_proche', title: 'Tes proches', keep: true, if: s => S.uni === 'space' && !!s.p.sp,
  init: () => { const L = S.p.rels.filter(r => r.alive && r.type !== 'pet' && r.age >= 12 && ['parent', 'sib', 'friend', 'lover', 'spouse', 'kid'].includes(r.type)); const r = pick(L); return { id: r ? r.id : null }; },
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id), sp = s.p.sp; if (!r) return 'Tes proches pensent à toi.'; const d = sp.path === 'gardien' && sp.ombre >= 60;
    return d ? ag(r, `${r.first} a entendu des rumeurs sur toi : on t'aurait vu avec une lame rouge. Il vient te demander si c'est vrai.`, `${r.first} a entendu des rumeurs sur toi : on t'aurait vu avec une lame rouge. Elle vient te demander si c'est vrai.`)
      : sp.path === 'gardien' ? ag(r, `${r.first} te rend visite au Temple. Il a fait trois planètes pour te voir dix minutes, entre deux méditations.`, `${r.first} te rend visite au Temple. Elle a fait trois planètes pour te voir dix minutes, entre deux méditations.`)
      : sp.path === 'contre' ? ag(r, `${r.first} a vu ton visage sur un avis de recherche, au spatioport. Il t'appelle, paniqué.`, `${r.first} a vu ton visage sur un avis de recherche, au spatioport. Elle t'appelle, paniquée.`)
      : sp.path === 'pilote' ? ag(r, `${r.first} a vu ton escadron aux holo-infos, en pleine bataille. Il t'appelle, la voix tremblante.`, `${r.first} a vu ton escadron aux holo-infos, en pleine bataille. Elle t'appelle, la voix tremblante.`)
      : r.gal ? ag(r, `${r.first} t'emmène voir son monde : ${{ gardien: 'le Temple des Gardiens', pilote: 'la base de son escadron', contre: 'le repaire des contrebandiers', senat: 'les couloirs du Sénat' }[r.gal]}. Il veut te montrer une autre vie possible.`, `${r.first} t'emmène voir son monde : ${{ gardien: 'le Temple des Gardiens', pilote: 'la base de son escadron', contre: 'le repaire des contrebandiers', senat: 'les couloirs du Sénat' }[r.gal]}. Elle veut te montrer une autre vie possible.`)
      : ag(r, `${r.first} te demande ce que tu comptes faire de ta vie dans cette galaxie immense.`, `${r.first} te demande ce que tu comptes faire de ta vie dans cette galaxie immense.`); },
  c: [['Prendre le temps de rassurer', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel + 6); fx({ happy: 4 }); return ['Tu prends le temps. Tu expliques, tu rassures, tu promets de faire attention. Vous vous quittez plus proches que jamais.', 'g']; }],
    ['Couper court', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel - 8); return ['Tu coupes court. C\'est ta vie, ta voie, ta galaxie. La porte claque un peu fort.', 'n']; }]] });

/* ---------- La vie quotidienne galactique s'invite dans le fil ---------- */
const R43_VIE = [
  { t: 'Ton droïde ménager a fait une mise à jour cette nuit. Il ne parle plus qu\'en vers, et il refuse de faire la vaisselle « par principe ».', c: [['Le réparer toi-même', 'Tu ouvres le capot. Il te récite un poème sur ta maladresse. Mais il refait la vaisselle.', 'g'], ['L\'apporter au réparateur', 'Le réparateur rit pendant dix minutes. Puis il te fait une facture en vers, elle aussi.', 'n']] },
  { t: 'Embouteillage spatial à la sortie de l\'hyperespace. Trois cents vaisseaux klaxonnent dans le vide. Personne ne les entend, mais tout le monde le fait quand même.', c: [['Prendre un raccourci par la ceinture d\'astéroïdes', 'Tu arrives à l\'heure, avec une rayure de plus. Ton cœur bat encore.', 'g'], ['Attendre en écoutant la radio', 'Trois heures de bouchon. Tu connais maintenant toutes les chansons de la radio de Lyrae.', 'n']] },
  { t: 'Panne de gravité artificielle dans ton quartier. Les meubles, le chat du voisin et ta soupe flottent au milieu du salon.', c: [['En profiter pour faire des saltos', 'Tu fais des saltos au plafond pendant une heure. Meilleure panne de l\'année.', 'g'], ['Tout attacher avant le retour de la gravité', 'Bien vu : la gravité revient d\'un coup. Ta soupe, elle, n\'a pas été attachée.', 'n']] },
  { t: 'Une pluie de météorites est annoncée cette nuit. Tout le quartier sort sur les toits, avec des couvertures et des thermos.', c: [['La regarder avec tes voisins', 'Des milliers d\'étoiles filantes. Tu fais un vœu à chaque fois. Tu ne te souviens plus de la moitié.', 'g'], ['Rester à l\'abri', 'Tu regardes par la fenêtre blindée. C\'est beau quand même, même à travers trois vitres.', 'n']] },
  { t: 'Ton nouveau voisin vient d\'une autre planète. Il a quatre bras, mange des cailloux et fait la fête tous les soirs de la semaine.', c: [['Aller à sa fête', 'La meilleure fête de ta vie. Tu rentres à l\'aube avec un collier de cailloux et un nouvel ami.', 'g'], ['Te plaindre au syndic', 'Le syndic te reproche « un manque d\'ouverture aux cultures stellaires ». Le voisin, lui, t\'envoie des cailloux en cadeau.', 'n']] },
  { t: 'Le marché flottant de ton quartier vend des fruits d\'une planète lointaine. Ils changent de goût à chaque bouchée.', c: [['En acheter un panier', 'Fraise, puis pneu, puis chocolat. Une expérience. Tu en reprends.', 'g'], ['Rester sur la nourriture lyophilisée', 'Tu restes sur tes rations. Elles ont toujours le même goût. C\'est rassurant, à sa façon.', 'n']] },
  { t: 'Coupure générale de l\'holonet sur toute la planète. Plus de messages, plus d\'holovision, plus rien.', c: [['Sortir parler à de vrais gens', 'Tu redécouvres la conversation. Tes voisins sont plutôt sympas, en fait.', 'g'], ['Attendre que ça revienne en fixant le mur', 'Huit heures à fixer le mur. Quand l\'holonet revient, tu as 412 messages, dont 400 publicités.', 'n']] }
];
ev({ id: 'r43_vie', title: 'La vie dans la galaxie', keep: true, if: s => S.uni === 'space' && !!s.p.sp,
  init: () => ({ i: rnd(0, R43_VIE.length - 1) }),
  t: (s, c) => R43_VIE[c.i].t,
  c: [0, 1].map(k => [(s, c) => R43_VIE[c.i].c[k][0], (s, c) => { const ch = R43_VIE[c.i].c[k]; fx({ happy: ch[2] === 'g' ? rnd(3, 7) : rnd(-2, 2) }); return [ch[1], ch[2]]; }]) });
randomEvents = (orig => function (n) {
  if (!(S && S.uni === 'space' && S.p.sp)) return orig.apply(this, arguments);
  const p = S.p; orig.call(this, n == null ? pick([0, 0, 1, 1]) : Math.min(n, 1));
  if (p.age >= 6 && !p.prison && chance(.45)) queue('r43_vie');
  if (p.age >= 12 && !p.prison && chance(.18)) queue('r43_proche');
})(randomEvents);
