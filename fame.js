/* ===== GALÈRE v3.7 — la popularité : elle naît de ce que tu fais, elle s'use quand tu arrêtes ===== */
/* p.fame (0-100) existait déjà (sport, politique, noblesse…) · p.flags.famous : la jauge est visible (dès 25, ou si tu es né·e célèbre) */
const FAME_ON = 25;
/* Les métiers qui rendent célèbre : popularité selon l'échelon */
const JOB_FAME = { acteur: [8, 35, 85], influ: [30], streamer: [22], mannequin: [35], cabaret: [18], musicien: [8, 30], peintre: [6, 45], comedien: [10, 50], troubadour: [12, 35], barde: [15], journa: [18], astro: [65], courtisan: [20, 55], cuisine: [0, 0, 8, 45], savant: [5, 15, 45], dj: [15], clown: [5], depute: [30, 55], chaman: [20], druide: [25], conteur: [12], pretre_ant: [15], bourreau: [25], goutteur: [15], psyrobot: [5], guide_lune: [20] };
/* D'où vient ta popularité ? Liste de [source, valeur] */
function fameSources() {
  const p = S.p, L = [], y = yearNow(), add = (n, v) => { if (v > 0) L.push([n, Math.round(v)]); };
  if (p.sport && p.sport.stage !== 'ret') add('ta carrière sportive', p.fame);
  else if (p.sport && (p.sport.pal || []).length) add('tes exploits sportifs passés', Math.min(45, 10 + p.sport.pal.length * 5));
  if (typeof isRoyal === 'function' && isRoyal()) add(isMonarch() ? 'ta couronne' : 'ton sang royal', isMonarch() ? 92 : 50 + (p.royal.pop || 0) / 5);
  if (p.pol) { const pol = p.pol, o = pol.off && OFF_ALL()[pol.off.id]; add('ta carrière politique', o ? 6 + o.lvl * 12 + pol.pop / 10 : (pol.maxL || 0) * 6); }
  if (typeof isNoble === 'function' && isNoble()) add('ton titre de noblesse', 8 + (p.noble.r || 0) * 5);
  if (p.job && JOB_FAME[p.job.id]) { const T = JOB_FAME[p.job.id]; add(`ton métier (${lc1(p.job.title)})`, T[Math.min(p.job.lvl || 0, T.length - 1)] + Math.min(10, p.job.yrs)); }
  for (const co of p.cos || []) add(`ton entreprise, « ${co.n} »`, co.lvl * 12 + co.rep / 10 + (co.pub ? 10 : 0) - 5);
  if (p.job && typeof oddDef === 'function' && oddDef()) add('tes découvertes', Math.min(65, 8 + discCount() * 2.5));
  if (p.gang && p.gang.rank >= 2) add('ta réputation dans le milieu', 10 + p.gang.rank * 8);
  if (p.deal && p.deal.lvl >= 2) add('ton trafic', 10 + p.deal.lvl * 6);
  const h = p.hon || {};
  if (h.lh) add('ta Légion d\'honneur', h.lh * 8);
  if (h.acad) add('ton fauteuil à l\'Académie', 50);
  if (h.gb) add('ta décoration britannique', 30);
  if (p.art) add(p.art.ret ? 'ton œuvre passée' : `ton art (${lc1(artTitle())})`, p.art.ret ? p.art.rep * .5 : p.art.rep * .95 + Math.min(10, Math.log10(p.art.fans + 1) * 2));
  if (p.flags.legend) add('ta légende', 60);
  if (p.flags.tj) add('tes voyages dans le temps (personne ne te croit)', 15);
  if (p.flags.leap) add('ta grande invention', 70);
  return L.sort((a, b) => b[1] - a[1]);
}
function fameTarget() { const L = fameSources(); return L.length ? Math.min(100, L[0][1] + (L[1] ? L[1][1] * .2 : 0) + (L[2] ? L[2][1] * .1 : 0)) : 0; }
const fameWhy = () => { const L = fameSources(); return L.length ? `Tu es surtout ${G('connu', 'connue')} pour ${L[0][0]}${L[1] ? `, et pour ${L[1][0]}` : ''}.` : 'Ta célébrité ne tient plus qu\'à tes souvenirs. On t\'oublie doucement.'; };
const fameVisible = (p = S.p) => !!(p.flags && p.flags.famous);
/* Chaque année : la popularité rejoint ce que tu fais (vite quand tu montes, lentement quand on t'oublie) */
function fameYear() {
  const p = S.p; if (S.dead) return;
  const sport = p.sport && p.sport.stage !== 'ret', t = fameTarget(), f = p.fame || 0;
  if (!sport) {
    if (f > t) p.fame = clamp(f - Math.max(1, (f - t) * (p.flags.legend ? .06 : .12)));
    else if (t > f) p.fame = clamp(f + (t - f) * .35);
  }
  if (!p.flags.famous && p.fame >= FAME_ON && p.age >= 5) {
    p.flags.famous = 1; const y = yearNow();
    say(`${y < -3000 ? 'Les clans voisins parlent de toi autour du feu' : y < 1450 ? 'On parle de toi jusque dans les villages voisins' : y < 1830 ? 'Les gazettes commencent à citer ton nom' : y < 1950 ? 'Les journaux parlent de toi et on te reconnaît dans la rue' : y < 2005 ? 'On te reconnaît dans la rue et on te demande des autographes' : 'Des inconnus te demandent des selfies dans la rue'}. Tu deviens ${G('quelqu\'un de connu', 'quelqu\'une de connue')} : ta popularité apparaît à côté de tes autres jauges. ${fameWhy()}`, 'big', 'Popularité');
  }
  if (p.fame >= 70 && chance(.4)) fx({ happy: 1 });
}
/* Les variations de popularité s'affichent comme les autres jauges */
function fameFx(f0) { const p = S && S.p; if (!p || !fameVisible(p)) return; const d = Math.round((p.fame || 0) - f0); if (d) FX.push(['fame', d]); }
/* Les effets d'être connu */
const fameHire = () => Math.min(.15, (S.p.fame || 0) / 400);
const fameBiz = () => 1 + Math.min(.25, (S.p.fame || 0) / 400);

/* ---------- Événements de célébrité ---------- */
const famous = (n = 30) => s => fameVisible(s.p) && (s.p.fame || 0) >= n;
ev({ id: 'fame_fan', a: [12, 99], w: 2, if: famous(30), title: 'Un admirateur',
  t: () => { const y = yearNow(); return y < 1830 ? 'Un admirateur te suit partout depuis des semaines. Il a appris par cœur tout ce qu\'on raconte sur toi, et il dort devant ta porte.' : y < 2005 ? 'Un fan t\'attend tous les matins devant chez toi avec un album photo de toi. Il a ton portrait tatoué sur l\'avant-bras.' : 'Un fan a retrouvé ton adresse grâce à une story. Il campe devant chez toi et filme tes poubelles.'; },
  c: [
    ['Lui offrir un autographe et un sourire', s => { fx({ happy: 4 }); s.p.fame = clamp(s.p.fame + 2); return ['Il fond en larmes. Il raconte partout que tu es la personne la plus gentille du monde.', 'g']; }],
    [() => yearNow() < 1800 ? 'Le faire chasser par tes gens' : 'Appeler la police', s => { s.p.fame = clamp(s.p.fame - 2); return ['Il est éloigné de chez toi. Il t\'écrit encore des lettres de quarante pages.', 'n']; }],
    ['L\'ignorer royalement', s => { fx({ happy: -2 }); return ['Tu fais comme s\'il n\'existait pas. Il le prend comme un jeu.', 'n']; }]
  ] });
ev({ id: 'fame_media', a: [14, 95], w: 2, if: famous(35), title: 'Une invitation',
  t: () => { const y = yearNow(); return y < -3000 ? 'Un clan lointain t\'invite à raconter ton histoire autour de son grand feu.' : y < 1600 ? 'Un seigneur t\'invite à sa table pour que tu racontes ta vie devant sa cour.' : y < 1830 ? 'Une marquise t\'invite à briller dans son salon, devant tout le beau monde de la ville.' : y < 1930 ? 'Un grand journal veut publier ton portrait en première page.' : y < 1960 ? 'La radio t\'invite à une émission en direct.' : y < 2010 ? 'Une émission de télé à grande audience t\'invite sur son plateau.' : 'Le podcast le plus écouté du pays veut t\'interviewer pendant trois heures.'; },
  c: [
    ['Accepter et briller', s => { const ok = chance(.55 + (s.p.st.smarts - 50) / 200 + (hid('charm') - 50) / 200); if (ok) { s.p.fame = clamp(s.p.fame + rnd(4, 8)); fx({ happy: 6 }); return [pick(['Tu es drôle, touchant, inattendu. Tout le monde ne parle que de toi le lendemain.', 'Une de tes répliques devient culte. On la répète partout.']), 'g']; } s.p.fame = clamp(s.p.fame + 1); fx({ happy: -6 }); return [pick(['Tu bafouilles, tu transpires, tu dis une énorme bêtise. On en rit encore, de toi.', 'Tu t\'emportes et tu insultes ton hôte. Le scandale fait vendre, au moins.']), 'b']; }],
    ['Refuser, tu restes discret', s => { s.p.fame = clamp(s.p.fame - 1); return ['Tu déclines. Ton mystère intrigue encore plus, ou alors on t\'oublie.', 'n']; }]
  ] });
ev({ id: 'fame_rumeur', a: [16, 95], w: 2, if: famous(40), title: 'Rumeur',
  t: () => { const y = yearNow(); return `${y < 1450 ? 'Les commères du marché' : y < 1830 ? 'Un libelle anonyme' : y < 1990 ? 'Un journal à scandale' : y < 2010 ? 'Un magazine people' : 'Les réseaux sociaux'} ${y < 1450 ? 'racontent' : 'raconte'} que tu ${pick(['as une liaison secrète', 'es complètement ruiné·e', 'as un enfant caché', 'portes une perruque', 'as acheté ta réputation', 'parles à tes plantes'])}. C'est ${pick(['faux', 'à moitié vrai', 'gênant'])}.`.replace(/ruiné·e/, G('ruiné', 'ruinée')); },
  c: [
    ['Démentir publiquement', s => { if (chance(.5)) return ['Ton démenti calme le jeu. La rumeur s\'éteint.', 'n']; s.p.fame = clamp(s.p.fame + 2); fx({ happy: -5 }); return ['Ton démenti relance l\'affaire. Tout le monde en reparle, en pire.', 'b']; }],
    ['En rire et assumer', s => { s.p.fame = clamp(s.p.fame + 3); fx({ happy: 2 }); return ['Tu en fais une blague. Le public adore ton autodérision.', 'g']; }],
    [() => yearNow() < 1789 ? 'Exiger réparation (duel ou procès)' : 'Attaquer en justice', s => { const m = Math.round(rnd(2, 8) * 1000 * polPay()); if (chance(.5)) { fx({ money: m }); return [`Tu gagnes : ${fmt(m)} de dommages et intérêts, et des excuses en petits caractères.`, 'g']; } fx({ money: -Math.round(m / 2), happy: -4 }); return ['Tu perds, et le procès donne encore plus d\'écho à la rumeur.', 'b']; }]
  ] });
ev({ id: 'fame_pub', a: [16, 90], from: 1880, w: 1, if: famous(45), title: 'Ton visage sur une affiche',
  t: () => `Une marque de ${pick(yearNow() < 1950 ? ['chocolat', 'savon', 'apéritif', 'bicyclettes', 'cigarettes'] : yearNow() < 2005 ? ['lessive', 'café', 'yaourts', 'voitures', 'parfum'] : ['boissons énergisantes', 'paris sportifs', 'cosmétiques', 'téléphones', 'chips au wasabi'])} veut ton visage pour sa ${yearNow() < 1950 ? 'réclame' : 'campagne'}. Le chèque a beaucoup de zéros.`,
  c: [
    ['Signer le contrat', s => { const m = Math.round((20 + s.p.fame * 2) * 1000 * polPay() / 10) * 10; fx({ money: m, happy: 3 }); s.p.fame = clamp(s.p.fame + 3); return [`Ton visage s'affiche partout. Contrat : ${fmt(m)}. Ta grand-mère découpe toutes les affiches.`, 'g']; }],
    ['Refuser : tu n\'es pas à vendre', s => { s.p.fame = clamp(s.p.fame + 1); return ['Tu refuses. Ton intégrité fait les gros titres, gratuitement.', 'n']; }]
  ] });
ev({ id: 'fame_chanson', a: [14, 95], to: 1950, w: 1, if: famous(35), title: 'Une chanson sur toi',
  t: () => `${yearNow() < 1300 ? 'Un jongleur' : 'Un chansonnier'} compose une chanson sur toi. On la chante dans toutes les tavernes. Le refrain est ${pick(['flatteur', 'moqueur', 'franchement grivois'])}.`,
  auto: s => { const good = chance(.5); s.p.fame = clamp(s.p.fame + (good ? 4 : 2)); fx({ happy: good ? 5 : -4 }); return [good ? 'Une chanson à ta gloire court les tavernes. Tu fais semblant de ne pas la connaître par cœur.' : 'Une chanson moqueuse sur toi court les tavernes. Les enfants la chantent quand tu passes.', good ? 'g' : 'b', 'Popularité']; } });
ev({ id: 'fame_bad_buzz', a: [14, 90], from: 2008, w: 1, if: famous(30), title: 'Bad buzz',
  t: () => `Une vieille publication de toi refait surface. ${pick(['Elle date de tes 15 ans et contient beaucoup de fautes', 'Tu y donnais un avis très tranché sur les pizzas à l\'ananas', 'Tu y imitais un accent très mal'])}. Le pays entier s'indigne pendant 48 heures.`,
  c: [
    ['Publier des excuses en larmes', s => { s.p.fame = clamp(s.p.fame - 1); fx({ happy: -3 }); return ['Ta vidéo d\'excuses fait des millions de vues. On te pardonne, ou on t\'oublie.', 'n']; }],
    ['Ne rien dire et attendre', s => { if (chance(.6)) return ['Deux jours plus tard, tout le monde s\'indigne pour autre chose.', 'g']; s.p.fame = clamp(s.p.fame - 6); return ['Ton silence est interprété comme du mépris. Des marques te lâchent.', 'b']; }]
  ] });
/* Fils ou fille de… : la popularité des parents rejaillit un peu sur l'enfant */
function fameInherit(old) { const p = S.p, f = Math.round((old.fame || 0) * .3); if (f > p.fame) p.fame = f; if (p.fame >= FAME_ON) { p.flags.famous = 1; say(`Tout le monde te présente comme « ${G('le fils', 'la fille')} de ${old.first} ${old.last} ». Ta popularité vient de là, pour l'instant.`, 'n', 'Popularité'); } }

/* ---------- Actions directes : gérer sa popularité au quotidien ---------- */
function fameActions() {
  const p = S.p, y = yearNow(), L = [];
  const tag = k => lim('fame' + k, 1);
  L.push({ n: y < -3000 ? 'Raconter tes exploits autour du feu' : y < 1450 ? 'Faire courir le bruit de tes exploits' : y < 1830 ? 'Briller dans les salons' : y < 1950 ? 'Donner une interview' : y < 2005 ? 'Passer à la télé' : 'Publier du contenu',
    d: 'Entretenir ta popularité', run: () => {
      if (tag('post')) return [y >= 2005 ? 'Pas d\'algorithme à nourrir tous les jours. Laisse retomber la vague.' : 'Tu en as déjà assez fait pour l\'instant. Laisse retomber la poussière.', 'x'];
      const ok = chance(.55 + (hid('charm') - 50) / 250);
      p.fame = clamp(p.fame + (ok ? rnd(3, 7) : rnd(1, 3))); fx({ happy: ok ? 4 : -2 });
      return [ok ? pick(y < -3000 ? ['Tu racontes ta dernière chasse, en l\'enjolivant un peu. Le clan boit tes paroles.', 'Ton récit fait le tour des feux de camp voisins avant la nuit.'] : y < 1450 ? ['Un troubadour reprend ton histoire de village en village. Elle grossit à chaque fois.', 'Les gens du marché se répètent tes exploits, déjà déformés et magnifiés.'] : y < 1830 ? ['Tu éblouis le salon d\'un bon mot bien placé. On ne parle que de toi au dîner.', 'Ta dernière sortie fait le tour des gazettes mondaines dès le lendemain.'] : y < 1950 ? ['L\'interview se passe à merveille. Le journaliste repart conquis.', 'Ton portrait fait la une, plus flatteur que nature.'] : y < 2005 ? ['Le plateau t\'adore. Le standard téléphonique de la chaîne explose.', 'Ton passage télé relance les conversations de machine à café pour la semaine.'] : ['Ta story fait un carton. Les vues explosent toute la nuit.', 'Ton post devient viral. Ta boîte de notifications n\'en finit plus.']) : pick(['Ça tombe un peu à plat, mais ça fait parler.', 'Accueil poli, sans plus. Au moins, on en parle encore un peu.']), ok ? 'g' : 'n'];
    } });
  L.push({ n: y < 1830 ? 'Vendre ton image' : y < 1990 ? 'Signer un contrat publicitaire' : 'Monétiser ta notoriété', d: 'Argent, au risque de ternir ton image', run: () => {
    if (tag('mon')) return ['Pas deux fois dans la même année, ça ferait trop vénal.', 'x'];
    const m = Math.round((8 + p.fame * 1.6) * 1000 * polPay() / 10) * 10;
    if (chance(.2)) { p.fame = clamp(p.fame - rnd(2, 5)); fx({ happy: -3 }); return [pick(['« Vendu·e », murmure-t-on sur ton passage. Ton image en prend un coup.', 'Le partenariat sent le forcé à plein nez. Les commentaires sont cruels.']), 'b']; }
    fx({ money: m }); return [pick([`Contrat signé : ${fmt(m)}. Ton nom vaut quelque chose, désormais.`, `${fmt(m)} sur ton compte. Exploiter sa popularité, ça a du bon.`]), 'g'];
  } });
  L.push({ n: y < -3000 ? 'Accueillir les curieux du campement' : y < 1900 ? 'Saluer la foule' : y < 2000 ? 'Signer des autographes' : 'Rencontrer tes fans', d: 'Bonheur, popularité', run: () => {
    if (tag('meet')) return ['Pas deux fois de suite : même tes fans ont besoin de nouveauté.', 'x'];
    fx({ happy: rnd(4, 8) }); p.fame = clamp(p.fame + rnd(1, 3));
    return [pick(['Une file d\'attente interminable, et toi qui souris jusqu\'à t\'en faire mal aux joues.', 'Quelqu\'un pleure en te voyant. Tu ne sais jamais trop quoi faire de ça.', 'Un enfant te montre un dessin de toi, approximatif mais touchant.']), 'g'];
  } });
  L.push({ n: 'Répondre aux critiques', d: 'Risqué, mais parfois payant', run: () => {
    if (tag('rep')) return ['Mieux vaut ne pas en rajouter pour l\'instant.', 'x'];
    const ok = chance(.45);
    p.fame = clamp(p.fame + (ok ? rnd(2, 5) : -rnd(3, 8))); fx({ happy: ok ? 3 : -6 });
    return [ok ? pick(['Ta répartie fait mouche. Même tes détracteurs applaudissent.', 'Tu désamorces la polémique avec humour. Bien joué.']) : pick(['Tu t\'énerves en public. Mauvaise idée.', 'Ta réponse envenime tout. Le sujet s\'emballe.']), ok ? 'g' : 'b'];
  } });
  return L;
}
function fameSection() {
  const p = S.p;
  const h = kv('Popularité', `<span class="num">${Math.round(p.fame || 0)}</span>/100`) + kv('Pourquoi', esc(fameWhy()));
  return { h: 'Ta popularité', html: `<div class="card kv">${h}</div>`, items: mapActs(fameActions(), 'Popularité', 'star', '#ff7a2e') };
}
