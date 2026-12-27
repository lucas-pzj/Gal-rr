/* ===== GALÈRE v6.28 — La Mafia en profondeur.
   Ta propre famille avec des hommes nommés (consigliere, bras droit, comptable, chauffeur…), la guerre des gangs quartier
   par quartier contre un rival juré, les casinos, les champs de courses, les syndicats et la laverie pour blanchir,
   des missions et un grand final pour chaque voie, la romance de film noir, la prison où tu continues tes affaires,
   Hollywood, et la vieillesse du parrain. ===== */

const r55Ok = () => r54U() && !!(S.p && S.p.maf);
function r55I() { const a = S.p.maf; if (!a.men) a.men = []; if (!a.biz) a.biz = {}; if (!a.terr) a.terr = {}; return a; }

/* ---------- Ta propre famille ---------- */
const R55_ROLES = {
  consi: { n: ['Consigliere', 'Consigliere'], d: 'Conseille, calme les juges et les avocats' },
  bras: { n: ['Bras droit', 'Bras droit'], d: 'Tient la famille quand tu n\'es pas là' },
  tueur: { n: ['Gâchette', 'Gâchette'], d: 'Pour les guerres. Ne pose jamais de questions' },
  compta: { n: ['Comptable', 'Comptable'], d: 'Les chiffres, le fisc et la laverie' },
  chauf: { n: ['Chauffeur', 'Chauffeuse'], d: 'Personne ne le rattrape' },
  indic: { n: ['Indic', 'Indic'], d: 'Entend tout, vend tout, mais à toi d\'abord' }
};
const R55_NICK = ['Deux-Flingues', 'Petits-Doigts', 'Sourire', 'Calculette', 'Pas-de-Bol', 'Bonbon', 'Cent-Kilos', 'Chapeau', 'Allumette', 'Trois-Pièces', 'Mitraillette', 'Spaghetti', 'Sans-Nez', 'Bigoudi'];
const r55Has = r => { const a = S.p && S.p.maf; return a && a.men ? a.men.find(m => m.r === r) : null; };
const r55RN = m => m.g === 'F' ? R55_ROLES[m.r].n[1] : R55_ROLES[m.r].n[0];
const r55Own = () => { const a = S.p && S.p.maf; return !!(a && a.own); };
const r55FamName = () => `la famille ${S.p.maf.ownName || S.p.last}`;
function r55NewMan(r) { const nat = r54Nat(), g = chance(.25) ? 'F' : 'M'; return { r, g, name: `${pick(R54_NAMES[nat][g === 'F' ? 'f' : 'm'])} « ${pick(R55_NICK)} »`, loy: rnd(45, 75) }; }
const R55_LINE = {
  consi: ['%s a fait annuler trois procès en jouant aux cartes avec le juge, et en perdant exprès.', '%s parle à voix basse, tout le temps. Même pour commander un café.'],
  bras: ['%s a réglé une dispute entre deux soldats avec une seule phrase. Personne n\'a osé demander laquelle.', '%s connaît le nom de toutes les mères des soldats. Et leurs adresses.'],
  tueur: ['%s nettoie son arme en sifflant une berceuse. Les nouveaux recrues ne dorment plus.', '%s a fait fuir un gang entier juste en entrant dans un bar et en commandant un lait.'],
  compta: ['%s a trouvé une erreur de trois cents dans les comptes. C\'était le pourboire du chauffeur. Il est puni.', '%s tient deux livres de comptes : un pour le fisc, un pour toi. Le premier est très, très ennuyeux.'],
  chauf: ['%s a semé la police en passant à l\'intérieur d\'un grand magasin. Les clients ont applaudi.', '%s lave la voiture tous les matins. Même quand il pleut. Surtout quand il pleut.'],
  indic: ['%s t\'apprend que le commissaire a une maîtresse. Et un chien qu\'il aime plus que sa maîtresse.', '%s sait déjà ce que tu vas faire demain. Ça devient inquiétant.']
};
ACTIVITIES.push({ id: 'r55_fam', cat: 'mafia', ic: 'users', n: () => r55Own() ? cap1(r55FamName()) : 'Fonder ta famille', d: () => r55Own() ? `${S.p.maf.men.length} hommes · ${Object.values(S.p.maf.terr).filter(x => x === 'toi').length} quartiers` : 'Ton propre gang, tes propres règles', w: 'free', ok: p => !!(p.maf && ((p.maf.path === 'gangster' && p.maf.rk >= 2) || (p.maf.path === 'bootleg' && p.maf.rk >= 3))), why: () => 'Il faut être au moins lieutenant (gangster) ou roi du quartier (bootlegger)', menu: () => r55FamMenu() });
function r55FamMenu() {
  const a = r55I(), L = [];
  if (!a.own) {
    L.push({ n: 'Fonder ta propre famille', d: fmt(EM(5000)), run: () => {
      if (S.p.money < EM(5000)) return [`Il te faut ${fmt(EM(5000))} pour les costumes, les armes et le premier repas de famille.`, 'x'];
      fx({ money: -EM(5000), happy: 10 }); a.own = 1; a.ownName = S.p.last; a.fam = '';
      r55InitWar();
      return [`Tu réunis une poignée de fidèles dans l'arrière-salle d'un restaurant. Spaghettis, vin rouge et serment sur une image de saint. ${cap1(r55FamName())} est née. Dehors, ${a.riv.name} l'apprend dans l'heure. Il n'est pas content.`, 'big'];
    } });
    return L;
  }
  for (const m of a.men) L.push({ n: m.name, d: `${r55RN(m)} · loyauté ${m.loy}/100`, menu: () => [
    { n: 'Lui offrir un dîner', d: 'Chez la mamma du coin', run: () => { if (lim('r55din', 3)) return ['Tes hommes ont pris dix kilos cette année. Le tailleur se plaint.', 'x']; m.loy = clamp(m.loy + rnd(5, 12)); fx({ money: -EM(40), happy: 3 }); return [`${m.name} mange trois assiettes de lasagnes en te racontant son enfance. À la fin, une larme coule. « C'est l'oignon. » Il n'y a pas d'oignon.`, 'g']; } },
    { n: 'Lui donner une enveloppe', d: fmt(EM(500)), run: () => { if (S.p.money < EM(500)) return ['Tu n\'as pas de quoi.', 'x']; fx({ money: -EM(500) }); m.loy = clamp(m.loy + 15); return [`${m.name} glisse l'enveloppe dans sa veste et te serre la main longtemps. « Tu peux compter sur moi. » Pour cette année, au moins.`, 'g']; } },
    { n: 'L\'envoyer se mettre au vert', d: 'Il quitte la famille', run: () => { a.men = a.men.filter(x => x !== m); return [`${m.name} part se reposer à la campagne. Pour toujours. Tout le monde fait semblant de croire que c'est une vraie campagne.`, 'n']; } }
  ] });
  const free = Object.keys(R55_ROLES).filter(r => !r55Has(r));
  if (free.length) L.push({ n: 'Recruter un homme', d: 'Ou une femme. Le crime ne fait pas de différence', menu: () => free.map(r => ({ n: R55_ROLES[r].n[0], d: `${R55_ROLES[r].d} · ${fmt(EM(800))}`, run: () => {
    if (lim('r55rec', 2)) return ['Les bons éléments sont tous déjà pris. Il ne reste que des amateurs qui tirent dans leur propre pied.', 'x'];
    if (S.p.money < EM(800)) return [`Il te faut ${fmt(EM(800))}.`, 'x'];
    fx({ money: -EM(800) }); const m = r55NewMan(r); a.men.push(m);
    return [pick([`Tu recrutes ${m.name} dans une salle de billard. Sa seule référence : « J'ai jamais parlé. » Engagé.`, `${m.name} se présente avec un costume trop grand et un regard trop calme. Tu l'engages tout de suite.`, `${m.name} t'a été recommandé par ta propre mère. Tu ne poses pas de questions.`]), 'g'];
  } })) });
  L.push({ n: 'La guerre des gangs', d: a.riv ? `Contre ${a.riv.name}` : 'Les quartiers de la ville', menu: () => r55WarMenu() });
  L.push({ n: 'Réunir la famille pour un repas', d: 'Le dimanche, c\'est sacré', run: () => { if (lim('r55repas', 1)) return ['Le repas de famille a déjà eu lieu. Tout le monde digère encore.', 'x']; fx({ money: -EM(300), happy: 8 }); for (const m of a.men) m.loy = clamp(m.loy + 6); a.resp = clamp(a.resp + 4); return [pick(['Grande tablée, nappe à carreaux et sauce tomate qui mijote depuis l\'aube. Tes hommes trinquent à ta santé. Le chauffeur chante. Faux.', 'Repas de famille du dimanche. Quelqu\'un renverse le vin sur le consigliere. Silence total. Puis le consigliere éclate de rire, et tout le monde respire.']), 'g']; } });
  return L;
}
function r55ManYear() {
  const a = r55I(); if (!a.men.length) return;
  for (const m of a.men) m.loy = clamp(m.loy - rnd(0, 5) + (r55Has('bras') && m.r !== 'bras' ? 2 : 0));
  if (chance(.2)) { const m = pick(a.men); say(pick(R55_LINE[m.r]).replace(/%s/g, m.name), 'n', r55RN(m)); }
  const t = a.men.find(m => m.loy < 20);
  if (t && chance(.3)) queue('r55_balance', { name: t.name });
}
ev({ id: 'r55_balance', title: 'Le mouchard', if: s => r55Ok(),
  t: (s, c) => `Ton indic te prévient : ${c.name} a rendez-vous ce soir avec un agent fédéral, dans un parc, avec un chapeau et une fausse moustache. Très discret.`,
  c: [['Le confronter devant la famille', (s, c) => { const a = S.p.maf; a.men = a.men.filter(x => x.name !== c.name); if (chance(.6)) { a.resp = clamp(a.resp + 8); return [`Tu poses la fausse moustache sur la table, devant toute la famille. ${c.name} pâlit, avoue, et part « se mettre au vert ». Personne d'autre n'aura cette idée de sitôt.`, 'big']; } r54Heat(25); return [`${c.name} s'enfuit avant que tu ne le confrontes. Il a déjà tout raconté aux fédéraux. La police te regarde de très près.`, 'b']; }],
    ['Lui donner de fausses informations', (s, c) => { fx({ happy: 6 }); r54Heat(-15); return [`Tu laisses ${c.name} entendre que la grosse livraison arrive mardi au port. Mardi, cinquante agents fédéraux attendent toute la nuit devant un entrepôt vide. Toi, tu livrais lundi.`, 'big']; }],
    ['Le payer plus que les fédéraux', (s, c) => { const a = S.p.maf, m = a.men.find(x => x.name === c.name), g = EM(1500); if (S.p.money < g) return ['Tu n\'as pas de quoi surenchérir.', 'b']; fx({ money: -g }); if (m) m.loy = 65; return [`Tu doubles la mise des fédéraux. ${c.name} rentre dans le rang. « J'ai toujours été loyal, patron. Au plus offrant. »`, 'n']; }]] });

/* ---------- La guerre des gangs ---------- */
const R55_RIVN = { us: ['Don Salvatore « le Bœuf »', 'Big Jim Callahan', 'Johnny « Dents d\'Or » Russo', 'Moe « la Belette » Schultz'], fr: ['Ange « le Corse » Mattei', 'Pépé « la Moustache »', 'Marius « Gros-Bras » Ferri', 'Lucien « le Dandy »'] };
function r55InitWar() {
  const a = r55I(), nat = r54Nat(), F = R54_FAM[nat].map(f => f[0]);
  a.riv = { name: pick(R55_RIVN[nat]), hp: 100, met: 0 };
  a.terr = {}; for (const q of R54_CITY[a.c].city) a.terr[q] = pick([...F, 'libre']);
  a.terr[S.p.city] = 'toi';
}
const r55Terr = () => { const a = S.p.maf; return Object.keys(a.terr || {}); };
const r55Mine = () => r55Terr().filter(q => S.p.maf.terr[q] === 'toi');
function r55WarMenu() {
  const a = r55I(), L = [];
  if (!a.riv || !R54_CITY[a.c].city.some(q => q in a.terr)) r55InitWar();
  for (const q of r55Terr()) {
    const o = a.terr[q];
    if (o === 'toi') continue;
    L.push({ n: `Prendre ${q}`, d: o === 'libre' ? 'Quartier libre' : `Tenu par ${(R54_FAM[r54Nat()].find(f => f[0] === o) || [0, a.riv.name])[1]}`, danger: 1, run: () => {
      if (lim('r55att', 2)) return ['Tes hommes ont besoin de souffler. Et de recharger.', 'x'];
      const pow = .35 + a.men.length * .05 + (r55Has('tueur') ? .12 : 0) + a.rk * .03 + (o === 'libre' ? .2 : 0);
      if (chance(pow)) { a.terr[q] = 'toi'; a.resp = clamp(a.resp + 6); r54Heat(rnd(6, 12)); a.riv.hp = Math.max(0, a.riv.hp - rnd(10, 20)); r54Gain(6); for (const m of a.men) m.loy = clamp(m.loy + 3); const n = r55Mine().length, all = r55Terr().length; if (n === all && !S.p.flags.r55roi) { S.p.flags.r55roi = 1; say(`Tous les quartiers de ${R54_CITY[a.c].n} sont à toi. Les autres familles t'envoient des fleurs, des bouteilles et des lettres d'excuses. Tu es le roi de la ville.`, 'big', 'Guerre des gangs'); } return [pick([`Vous débarquez à ${q} à six voitures. Les bars, les salles de jeux et les kiosques changent de patron dans la nuit. Au matin, les commerçants te saluent par ton prénom.`, `La bataille pour ${q} dure trois nuits. À la fin, le drapeau de ta famille, une nappe à carreaux, flotte au-dessus du meilleur restaurant du quartier.`]), 'big']; }
      fx({ health: -rnd(10, 25) }); r54Heat(10); if (a.men.length && chance(.3)) { const m = pick(a.men); a.men = a.men.filter(x => x !== m); say(m.g === 'F' ? `${m.name} est tombée pendant l'attaque. Tu paies son enterrement, sa famille et la messe. Et tu promets vengeance.` : `${m.name} est tombé pendant l'attaque. Tu paies son enterrement, sa veuve et la messe. Et tu promets vengeance.`, 'b', 'Guerre des gangs'); }
      return [`L'attaque sur ${q} est un désastre. Ils vous attendaient. Vous repartez en marche arrière, sous les balles et les insultes.`, 'b'];
    } });
  }
  if (a.riv && a.riv.hp > 0) L.push({ n: `Proposer une trêve à ${a.riv.name}`, d: 'Un dîner, sans armes. En théorie', run: () => { if (lim('r55treve', 1)) return ['Une trêve par an. Ça ne tient jamais plus longtemps de toute façon.', 'x']; queue('r55_treve'); return ['', 'q']; } });
  if (a.riv && a.riv.hp <= 30 && !S.p.flags.r55duel) L.push({ n: `Régler son compte à ${a.riv.name}`, d: 'Une bonne fois pour toutes', danger: 1, run: () => { queue('r55_showdown'); return ['', 'q']; } });
  if (!L.length) L.push({ n: 'Profiter de ta ville', d: 'Tout est à toi', run: () => { fx({ happy: 5 }); return ['Tu fais le tour de tes quartiers en voiture décapotable. Tout le monde te salue. Certains sincèrement.', 'g']; } });
  return L;
}
ev({ id: 'r55_treve', title: 'La trêve', if: s => r55Ok() && !!s.p.maf.riv,
  t: () => `${S.p.maf.riv.name} accepte un dîner au restaurant le plus neutre de la ville. Chacun vient avec deux hommes. Personne ne touche à son assiette.`,
  c: [['Partager la ville', () => { const a = S.p.maf; r54Heat(-10); a.resp = clamp(a.resp + 3); return [`Vous dessinez la carte de la ville sur la nappe. Chacun son territoire. ${a.riv.name} signe avec la sauce tomate. La paix tient un an. C'est un record.`, 'g']; }],
    ['L\'empoisonner', () => { const a = S.p.maf; if (chance(.35)) { a.riv.hp = 0; S.p.flags.r55duel = 1; a.resp = clamp(a.resp + 15); return [`${a.riv.name} tousse, devient violet, et tombe le nez dans ses spaghettis. Ses hommes regardent leurs assiettes, puis te regardent toi. Ils posent leurs armes. La guerre est finie.`, 'big']; } fx({ health: -rnd(10, 25) }); return [`${a.riv.name} avait échangé les assiettes en douce. C'est toi qui passes la nuit à l'hôpital, à vomir de la sauce bolognaise.`, 'b']; }],
    ['Lui proposer de fusionner', () => { const a = S.p.maf; if (chance(.25 + a.resp / 300)) { for (const q of r55Terr()) a.terr[q] = 'toi'; a.riv.hp = 0; S.p.flags.r55duel = 1; return [`${a.riv.name} réfléchit longtemps, puis te tend la main. « Toi le chef, moi la retraite en Floride. » Les deux familles n'en font plus qu'une. La tienne.`, 'big']; } return [`${a.riv.name} rit à s'en étouffer. « Fusionner ? Avec toi ? » Il part sans payer l'addition.`, 'n']; }]] });
ev({ id: 'r55_showdown', title: 'Le règlement de comptes', if: s => r55Ok() && !!s.p.maf.riv,
  t: () => `${S.p.maf.riv.name} est acculé. Il ne lui reste qu'un entrepôt sur le port et une poignée de fidèles. Ce soir, tout se termine.`,
  c: [['Y aller toi-même', () => { const a = S.p.maf; S.p.flags.r55duel = 1; if (chance(.5 + a.men.length * .04 + (r55Has('tueur') ? .1 : 0))) { a.riv.hp = 0; for (const q of r55Terr()) a.terr[q] = 'toi'; a.resp = clamp(a.resp + 20); S.p.fame = clamp((S.p.fame || 0) + 8); fx({ happy: 15 }); return [`Tu entres dans l'entrepôt sous la pluie. Il t'attend, assis sur une caisse. Vous vous regardez longtemps. Puis il pose son arme et dit : « T'as gagné, gamin. » Il part pour la Sicile le lendemain. La ville est à toi.`, 'big']; } fx({ health: -rnd(25, 45) }); if (S.p.st.health <= 0) { die('dans un entrepôt du port, face à ton rival de toujours. Vous êtes tombés en même temps. Les journaux ont parlé d\'un « match nul ».'); return ['…', 'b']; } a.riv.hp = 50; return ['C\'était un piège. Tu t\'en sors avec trois balles dans le corps et ta fierté en miettes. Il reprend des forces.', 'b']; }],
    ['Le livrer à la police', () => { const a = S.p.maf; S.p.flags.r55duel = 1; a.riv.hp = 0; for (const q of r55Terr()) a.terr[q] = 'toi'; r54Heat(-20); return [`Un coup de fil anonyme, et la police cueille ${a.riv.name} dans son entrepôt, avec des caisses d'alcool jusqu'au plafond. Il prend vingt ans. Il sait que c'est toi. Il t'écrit des lettres. Tu ne les ouvres pas.`, 'big']; }]] });
function r55WarYear() {
  const a = S.p.maf; if (!a.own || !a.riv) return;
  const n = r55Mine().length; if (n) fx({ money: EM(500 * n) });
  if (a.riv.hp > 0 && chance(.12)) { const q = pick(r55Mine()); if (q && q !== S.p.city && chance(.5)) { a.terr[q] = pick(R54_FAM[r54Nat()])[0]; say(`${a.riv.name} a repris ${q} pendant la nuit. Tes bars ont été repeints aux couleurs de sa famille. C'est vexant, et en plus c'est moche.`, 'b', 'Guerre des gangs'); } else queue('r54_fusillade'); }
}

/* ---------- Casinos et business ---------- */
const R55_BIZ = {
  jeu: { n: 'Salle de jeu clandestine', d: 'Roulette, poker et dés pipés', c: 6000, inc: 900, heat: 4 },
  courses: { n: 'Paris sur les courses', d: 'Les chevaux, et les jockeys', c: 8000, inc: 1200, heat: 3 },
  syndicat: { n: 'Syndicat des dockers', d: 'Rien ne se charge sans toi', c: 12000, inc: 1800, heat: 5 },
  laverie: { n: 'Laverie automatique', d: 'Pour blanchir. Le linge aussi', c: 4000, inc: 300, heat: -6 },
  casino: { n: 'Grand casino', d: 'Lustres, smokings et jetons dorés', c: 30000, inc: 4500, heat: 6 }
};
ACTIVITIES.push({ id: 'r55_biz', cat: 'mafia', ic: 'dice', n: () => 'Tes affaires', d: () => { const b = S.p.maf && S.p.maf.biz; const n = b ? Object.keys(b).length : 0; return n ? `${n} affaire${n > 1 ? 's' : ''}` : 'Jeux, courses, syndicats'; }, w: 'free', ok: p => !!(p.maf && p.maf.path && p.maf.path !== 'flic' && p.maf.rk >= 2), why: () => 'Il faut être monté assez haut, et pas dans la police', menu: () => r55BizMenu() });
function r55BizMenu() {
  const a = r55I(), L = [];
  for (const k of Object.keys(R55_BIZ)) {
    const B = R55_BIZ[k];
    if (a.biz[k]) { L.push({ n: B.n, d: `Rapporte environ ${fmt(EM(B.inc))} par an`, menu: () => r55BizSub(k) }); continue; }
    if (k === 'casino' && a.rk < 3) continue;
    L.push({ n: `Ouvrir : ${B.n}`, d: `${B.d} · ${fmt(EM(B.c))}`, run: () => { if (S.p.money < EM(B.c)) return [`Il te faut ${fmt(EM(B.c))}.`, 'x']; fx({ money: -EM(B.c), happy: 6 }); a.biz[k] = 1; return [{ jeu: 'Ta salle de jeu ouvre dans la cave d\'une pizzeria. Le mot de passe, c\'est « quatre fromages ». Dès le premier soir, un juge perd sa montre.', courses: 'Tu prends le contrôle des paris sur l\'hippodrome. Désormais, tu sais quel cheval va gagner avant le cheval.', syndicat: 'Tu prends la tête du syndicat des dockers. Rien ne se charge, rien ne se décharge, sans ta signature. Et sans ta part.', laverie: 'Tu ouvres une laverie. Le linge en ressort propre. L\'argent aussi. Le fisc ne comprend pas comment une laverie peut gagner autant.', casino: 'Ton casino ouvre ses portes : lustres en cristal, croupiers en smoking et un orchestre sur la mezzanine. Les maires, les stars et les gangsters viennent y perdre leur argent ensemble.' }[k], 'big']; } });
  }
  return L;
}
function r55BizSub(k) {
  const a = S.p.maf;
  return [{ n: 'Passer voir comment ça tourne', d: 'Un œil sur la caisse', run: () => { if (lim('r55biz' + k, 1)) return ['Tu es déjà passé cette année. Le gérant tremble encore.', 'x']; if (chance(.7)) { const g = EM(rnd(300, 900)); fx({ money: g }); return [`${pick({ jeu: ['Un client a une série de vingt victoires à la roulette. Tu le fais raccompagner gentiment. Ses jetons restent.', 'Un sénateur joue toute la nuit et perd sa voiture. Tu la lui rends. Il te doit un service.'], courses: ['Le favori s\'arrête net avant la ligne pour manger de l\'herbe. Tu avais parié sur le dernier.', 'Un jockey t\'apporte un gâteau pour te remercier. Tu ne sais pas de quoi. Tu ne demandes pas.'], syndicat: ['Les dockers votent la grève. Tu leur rappelles qui paie leurs bières. Ils votent contre la grève.', 'Le port est bloqué depuis trois jours. Pas à cause d\'une grève : tes hommes ont oublié la clé du hangar.'], laverie: ['Une vieille dame trouve un billet dans son linge propre. Tu lui laisses. Elle t\'invite à prendre le thé.', 'La laverie tourne à plein régime. Le linge est propre. Les billets aussi. Tout le monde est content.'], casino: ['Une star de cinéma fait sauter la banque à la roulette. Tu lui offres le champagne et une loge à vie. Il revient la semaine suivante et reperd tout.', 'Un tricheur se fait prendre avec des cartes dans les chaussettes. Tes croupiers le raccompagnent par la fenêtre. Du premier étage, heureusement.'] }[k])} Tu ramasses ${fmt(g)}.`, 'g']; } r54Heat(8); fx({ money: -EM(500) }); return [pick(['Une descente de police tombe pile le soir de ta visite. Tu sors par la fenêtre de la cuisine, avec une poêle à la main. Personne ne sait pourquoi.', 'Le gérant puisait dans la caisse. Tu le remplaces. Le nouveau puise aussi, mais moins.']), 'b']; } },
    { n: 'Revendre l\'affaire', d: fmt(EM(R55_BIZ[k].c * .6)), run: () => { delete a.biz[k]; fx({ money: EM(R55_BIZ[k].c * .6) }); return [`Tu revends ${lc1(R55_BIZ[k].n)} à un cousin. Il te remercie trop pour que ce soit une bonne affaire.`, 'n']; } }];
}
function r55BizYear() {
  const a = S.p.maf; if (!a.biz) return; let inc = 0, heat = 0;
  for (const k of Object.keys(a.biz)) { inc += R55_BIZ[k].inc * (r55Has('compta') ? 1.25 : 1); heat += R55_BIZ[k].heat; }
  if (inc) { fx({ money: EM(Math.round(inc)) }); r54Heat(heat); }
}
/* la laverie et le comptable protègent du fisc */
EV.r54_impots && (EV.r54_impots.if = (orig => s => orig(s) && !(s.p.maf && s.p.maf.biz && s.p.maf.biz.laverie && chance(.6)) && !(r55Has('compta') && chance(.5)))(EV.r54_impots.if));
EV.r54_proces && EV.r54_proces.c.unshift(['Laisser ton consigliere arranger ça', () => { const a = S.p.maf; if (chance(.65)) { a.heat = 15; return ['Ton consigliere déjeune avec le procureur. Le dossier disparaît entre l\'entrée et le dessert. Le procureur prend sa retraite en Floride l\'année suivante.', 'big']; } const y = jail(rnd(24, 60)); return [`Même ton consigliere ne peut rien. Le procureur est un croisé de l'ordre. ${y} ans.`, 'b']; }, () => !!r55Has('consi')]);

/* ---------- Missions et grand final par voie ---------- */
const R55_PM = {
  gangster: [
    { id: 'r55_pm_g1', t: 'Un camion blindé transporte la paie de toutes les usines de la ville. Il passe par une rue étroite chaque vendredi. Ton indic a l\'horaire exact.', c: [['Bloquer la rue avec un corbillard', .5, 'Personne ne klaxonne un corbillard. Le camion s\'arrête poliment. Vous repartez avec la paie de la ville. Les ouvriers sont payés quand même : tu n\'es pas un monstre, et c\'était assuré.', 'Le corbillard tombe en panne au mauvais moment. Le camion passe à côté. Le chauffeur fait le signe de croix.'], ['Laisser tomber, trop risqué', .9, 'Tu laisses tomber. La semaine suivante, un autre gang tente le coup. Ils sont tous arrêtés. Tu as un sixième sens.', '…']] },
    { id: 'r55_pm_g2', t: 'Le maire de la ville veut être réélu. Il te propose un marché : tu lui trouves des voix, il ferme les yeux sur tes affaires pendant quatre ans.', c: [['Lui trouver des voix', .55, 'Tes hommes font voter tout le monde. Certains deux fois. Certains morts depuis dix ans. Le maire est réélu avec 112 % des voix. Il te remercie publiquement « pour ton aide aux associations ».', 'L\'opposition découvre la fraude. Le maire nie tout et dit qu\'il ne te connaît pas. Toi, tu as des photos.'], ['Te présenter toi-même', .25, 'Tu te présentes contre le maire. Ton slogan : « Avec moi, la sécurité, je m\'en occupe personnellement. » Tu gagnes. La ville est officiellement à toi.', 'Tu perds l\'élection. Le maire, vexé, lance une enquête sur toi. Bien joué.']] },
    { id: 'r55_pm_gf', fin: 1, t: 'Les parrains de toutes les grandes villes se réunissent dans un hôtel discret, autour d\'une immense table. Ils veulent créer une Commission pour arrêter les guerres. Il faut un président.', c: [['Te présenter à la présidence', .45, 'Tu fais un discours sur la paix, les affaires et le respect. Les parrains votent à main levée. Tu es le Parrain des parrains. Plus personne ne tire sans ta permission, dans tout le pays.', 'Un parrain de Chicago fait un meilleur discours, avec un gâteau. Tu perds. Tu gardes ta ville, mais pas la couronne.'], ['Laisser la place au plus vieux', .9, 'Tu laisses la présidence au plus vieux parrain de la table. Il a 92 ans. Il te nomme son successeur et s\'endort pendant la réunion. Tout le monde sait qui décide.', '…']] }
  ],
  flic: [
    { id: 'r55_pm_f1', t: 'Un comptable de la pègre veut témoigner contre son patron. Il faut le garder en vie trois jours, jusqu\'au procès. Toute la ville veut sa tête.', c: [['Le cacher dans ta propre maison', .5, 'Trois jours avec un comptable sur ton canapé, qui range ta cuisine par ordre alphabétique. Mais il arrive vivant au procès. Son témoignage fait tomber trois familles.', 'Ta maison est criblée de balles le deuxième soir. Le comptable survit, mais il refuse de témoigner. Ta maison, elle, ne survit pas.'], ['Le cacher en prison', .6, 'Tu le mets dans une cellule sous un faux nom. Personne ne pense à chercher un témoin en prison. Il témoigne, et sort avec un nouveau nom.', 'En prison, tout le monde le reconnaît. Il passe trois jours terrifiants, mais témoigne quand même. Il te maudit jusqu\'à la fin de ses jours.']] },
    { id: 'r55_pm_f2', t: 'Tu découvres que ton propre chef est payé par la pègre. Si tu parles, ta carrière est finie. Si tu te tais, tu deviens complice.', c: [['Tout raconter aux journaux', .45, 'Ton article fait la une pendant une semaine. Ton chef est arrêté. Tu deviens le flic le plus célèbre de la ville. Et le plus détesté du commissariat.', 'Les journaux refusent de publier : leur patron est aussi payé. Tu es muté à la circulation, au carrefour le plus bruyant de la ville.'], ['Monter un dossier en silence', .6, 'Pendant un an, tu photographies tout. Un matin, tu poses le dossier sur le bureau du procureur fédéral. Ton chef est arrêté pendant son petit-déjeuner.', 'Ton chef trouve ton dossier. Il le brûle devant toi en souriant. Il faudra recommencer.']] },
    { id: 'r55_pm_ff', fin: 1, t: 'Tu as enfin assez de preuves pour faire tomber le Parrain des parrains lui-même. Le procès du siècle se prépare. Mais il t\'envoie un message : un chèque en blanc, et une photo de ta maison.', c: [['Le faire tomber quand même', .45, 'Tu ranges la photo et tu déchires le chèque. Le procès dure trois mois. Le Parrain prend quarante ans. Toute la ville respire. On t\'appelle désormais « l\'Incassable ».', 'Le jury est acheté. Le Parrain sort libre en saluant les photographes. Il t\'envoie un bouquet de fleurs. Elles sont noires.'], ['Prendre le chèque et partir', .9, 'Tu remplis le chèque avec un chiffre ridicule, tu démissionnes et tu pars vivre au soleil. Le Parrain est presque déçu.', '…']] }
  ],
  bootleg: [
    { id: 'r55_pm_b1', t: 'Un capitaine écossais propose une cargaison entière de vrai whisky. Mille caisses, en pleine mer, à trois milles des côtes. Il faut aller les chercher la nuit, en bateau.', c: [['Y aller avec une flotte de barques', .5, 'Vingt barques, une nuit sans lune, mille caisses. Au matin, la moitié des bars de la ville servent du vrai whisky écossais. Les clients pleurent de bonheur.', 'Les garde-côtes vous attendaient. Tu jettes les caisses à la mer. Les poissons de la baie sont ivres pendant un mois.'], ['Payer les garde-côtes d\'abord', .65, 'Les garde-côtes t\'escortent eux-mêmes jusqu\'au port, sirènes allumées. Le capitaine écossais est impressionné.', 'Les garde-côtes prennent ton argent, puis ta cargaison. Tu as appris quelque chose.']] },
    { id: 'r55_pm_b2', t: 'Un chimiste te propose une recette révolutionnaire : un alcool clandestin qui ne laisse ni odeur, ni mal de tête. Il demande la moitié des bénéfices.', c: [['Accepter', .55, 'Ton nouvel alcool fait un malheur. Les clients le boivent comme de l\'eau, et se réveillent frais comme des gardons. Tu es le roi de la nuit.', 'Le chimiste s\'est trompé de formule. Ton alcool rend les gens bleus pendant trois jours. Pas malades, juste bleus.'], ['Voler la recette', .4, 'Tu voles la recette. Elle marche. Le chimiste te maudit en latin. Tu t\'en fiches, tu ne parles pas latin.', 'La recette volée était un faux. Le chimiste l\'avait prévu. Il vend la vraie à ton concurrent.']] },
    { id: 'r55_pm_bf', fin: 1, t: 'La Prohibition touche à sa fin, ou la police se rapproche trop. C\'est le moment de ton dernier coup : livrer en une seule nuit la plus grande cargaison de l\'histoire, à toute la ville.', c: [['La plus grande livraison de l\'histoire', .45, 'Cinquante camions, deux cents chauffeurs, une seule nuit. À l\'aube, toute la ville a de quoi boire pour un an. Tu te retires avec une fortune et une légende : celle du Baron qui a abreuvé la ville.', 'Un camion se renverse sur la grand-place, devant le commissariat. Puis un deuxième. La nuit tourne à la fête générale, puis à l\'arrestation générale.'], ['Ouvrir une distillerie légale', .9, 'Tu raccroches. Tu ouvres une vraie distillerie, avec une vraie licence. Ton whisky porte ton nom. Il a le même goût qu\'avant. Personne ne sait pourquoi.', '…']] }
  ],
  club: [
    { id: 'r55_pm_c1', t: 'Un jeune trompettiste inconnu joue dans la rue devant ton club. Il est extraordinaire. Ton concurrent l\'a repéré aussi.', c: [['L\'engager tout de suite', .6, 'Tu l\'engages le soir même. Six mois plus tard, toute la ville fait la queue pour l\'entendre. Il dit à tout le monde que c\'est toi qui l\'as découvert.', 'Il signe chez toi, puis part chez ton concurrent pour le double. Il t\'envoie une carte de Noël, quand même.'], ['Lui payer d\'abord des études de musique', .45, 'Tu lui paies le conservatoire. Il revient trois ans plus tard, génial et fidèle. Il jouera chez toi toute sa vie.', 'Au conservatoire, il découvre la musique classique. Il ne joue plus que du Mozart. Ton club n\'est pas prêt.']] },
    { id: 'r55_pm_c2', t: 'Un célèbre critique va venir ce soir dans ton club. S\'il aime, tu es lancé. S\'il n\'aime pas, tu es fini. Il est connu pour n\'aimer rien.', c: [['Lui préparer la soirée parfaite', .5, 'Le critique arrive, s\'assoit, ne sourit pas. À minuit, il tape du pied. À deux heures, il danse sur la table. Son article dit : « Le meilleur club du monde. »', 'Le critique s\'endort au premier morceau. Son article fait deux lignes. La deuxième dit « ronflant ».'], ['Le faire boire', .55, 'Au troisième verre, le critique chante avec l\'orchestre. Au cinquième, il écrit son article sur une serviette. Il est dithyrambique, et un peu illisible.', 'Le critique boit trop et se souvient seulement d\'avoir eu mal à la tête. Son article est une attaque contre « le cocktail de la maison ».']] },
    { id: 'r55_pm_cf', fin: 1, t: 'Tu organises la soirée du siècle : les plus grandes stars, les parrains, les maires et les juges, tous ensemble dans ton club, pour une seule nuit. Tout le monde a une raison d\'être là. Certains ont une arme.', c: [['Tenir tout le monde jusqu\'au bout', .45, 'La nuit est parfaite. Les ennemis dansent ensemble, les stars chantent jusqu\'à l\'aube, et personne ne sort son arme. Ta soirée entre dans l\'histoire. Tu es le Roi de la Nuit pour toujours.', 'À trois heures du matin, un juge reconnaît un parrain. La bagarre générale dure jusqu\'au lever du soleil. Les journaux en parlent pendant un mois. Ton club est fermé, mais célèbre.'], ['Vendre le club au sommet de sa gloire', .9, 'Tu vends ton club la veille de la soirée, à prix d\'or. Le nouveau patron gère la bagarre. Toi, tu regardes depuis ton yacht.', '…']] }
  ]
};
for (const path of Object.keys(R55_PM)) for (const M of R55_PM[path]) {
  ev({ id: M.id, title: M.fin ? 'Le grand final' : 'Mission spéciale', if: s => r55Ok() && s.p.maf.path === path, t: () => M.t,
    c: M.c.map(o => [o[0], () => { const a = S.p.maf, bonus = a.rk * .04 + a.resp / 500 + (a.men ? a.men.length * .02 : 0);
      S.p.flags[M.id] = 1;
      if (chance(o[1] + bonus)) { fx({ happy: M.fin ? 20 : 10, money: EM(rnd(3000, 9000) * (M.fin ? 3 : 1)) }); a.resp = clamp(a.resp + (M.fin ? 20 : 8)); r54Gain(M.fin ? 0 : 12); if (M.fin && o[1] < .9) { S.p.flags.r55pfin = path; S.p.fame = clamp((S.p.fame || 0) + 15); } return [o[2], 'big']; }
      fx({ happy: -6, health: -rnd(0, 12) }); r54Heat(8); return [o[3], 'b']; }]) });
}
function r55PathYear() {
  const p = S.p, a = p.maf; if (!a.path || p.age < 17) return false;
  const M = R55_PM[a.path];
  if (a.rk >= 1 && !p.flags[M[0].id] && chance(.2)) { queue(M[0].id); return true; }
  if (a.rk >= 2 && p.flags[M[0].id] && !p.flags[M[1].id] && chance(.25)) { queue(M[1].id); return true; }
  if (a.rk >= 4 && p.flags[M[1].id] && !p.flags[M[2].id] && chance(.3)) { queue(M[2].id); return true; }
  return false;
}

/* ---------- Romance de film noir ---------- */
ev({ id: 'r55_fatale', title: 'L\'inconnu·e du bar', if: s => r55Ok() && s.p.age >= 18 && !partner(),
  init: () => { const g = S.p.gender === 'F' ? 'M' : 'F', nat = r54Nat(); return { g, first: pick(R54_NAMES[nat][g === 'F' ? 'f' : 'm']), last: pick(R54_NAMES[nat].l) }; },
  t: (s, c) => c.g === 'F' ? `Une femme en robe noire s'assoit au bar à côté de toi. Gants longs, cigarette, regard qui en a trop vu. « Vous avez du feu ? » Elle s'appelle ${c.first}. Tu sens que ça va mal finir, et que ce sera magnifique.` : `Un homme en costume sombre s'assoit au bar à côté de toi. Chapeau incliné, sourire en coin, regard qui en a trop vu. « Ce verre est pour moi. » Il s'appelle ${c.first}. Tu sens que ça va mal finir, et que ce sera magnifique.`,
  c: [['Tomber dans ses bras', (s, c) => { addRel({ type: 'lover', gender: c.g, first: c.first, last: c.last, age: S.p.age + rnd(-3, 4), rel: 75 }); S.p.maf.noir = c.first; fx({ happy: 15 }); return [c.g === 'F' ? `Une danse, un taxi, la pluie sur les vitres… et la suite, la ville ne la saura jamais. Au matin, ${c.first} est partie, en laissant un mot et du rouge à lèvres sur ta tasse.` : `Une danse, un taxi, la pluie sur les vitres… et la suite, la ville ne la saura jamais. Au matin, ${c.first} est parti, en laissant un mot et l'odeur de son cigare sur ton oreiller.`, 'big']; }],
    ['Te méfier', () => { fx({ happy: -2 }); return ['Tu payes ton verre et tu sors. Sur le trottoir, tu te retournes. Personne. Tu as peut-être raté l\'amour de ta vie. Ou une balle. Dans cette ville, c\'est souvent pareil.', 'n']; }]] });
ev({ id: 'r55_noir', title: 'Le double jeu', if: s => r55Ok() && !!s.p.maf.noir,
  t: () => `Tu trouves dans le sac de ${S.p.maf.noir} une carte de police fédérale. Ou une lettre de ton pire ennemi. Ou les deux. Dans ce genre d'histoire, c'est toujours les deux.`,
  c: [['Lui demander la vérité', () => { const n = S.p.maf.noir; S.p.maf.noir = ''; if (chance(.55)) { fx({ happy: 10 }); return [`${n} pleure, avoue tout, et déchire la carte devant toi. « Je devais te piéger. Je t'aime, c'est tout. » Vous partez ensemble pour un week-end au bord de la mer. Les fédéraux cherchent encore leur agent.`, 'big']; } r54Heat(25); const pt = partner(); if (pt) pt.type = 'ex'; return [`${n} sourit tristement, remet son chapeau et part. Le lendemain, la police connaît toutes tes planques. Tu gardes son mouchoir. Tu ne sais pas pourquoi.`, 'b']; }],
    ['Faire semblant de rien', () => { r54Heat(-10); fx({ happy: 4 }); return ['Tu remets tout dans le sac. Désormais, tu donnes de fausses informations à l\'oreiller. Le soir, vous vous mentez tendrement. C\'est presque romantique.', 'n']; }],
    ['L\'épouser quand même', () => { const pt = partner(); S.p.maf.noir = ''; if (pt) pt.type = 'spouse'; fx({ happy: 15 }); return ['Tu poses une bague sur la table, à côté de la carte de police. Long silence. Puis un « oui » tout petit. Le mariage a lieu dans une chapelle, avec moitié gangsters, moitié policiers. Personne ne tire. C\'est un miracle.', 'big']; }]] });

/* ---------- La prison, version parrain ---------- */
ev({ id: 'r55_cellule', title: 'Les affaires continuent', jail: true, if: s => r55Ok() && s.p.prison > 0,
  t: () => 'En prison, tout le monde sait qui tu es. Les gardiens te disent « monsieur ». Ta cellule a un tapis. Et un téléphone, on ne sait pas comment.',
  c: [['Diriger tes affaires depuis ta cellule', () => { const g = EM(rnd(800, 2500)); fx({ money: g }); S.p.maf.resp = clamp(S.p.maf.resp + 4); return [`Tu donnes tes ordres par le cuisinier, ton avocat et un pigeon très bien dressé. Dehors, tout tourne. Tu touches ${fmt(g)} sans quitter ta couchette.`, 'g']; }],
    ['Acheter les gardiens', () => { const c = EM(1500); if (S.p.money < c) return ['Tu n\'as pas de quoi. Les gardiens te reprennent ton tapis.', 'b']; fx({ money: -c, happy: 10 }); return ['Désormais, tu as un matelas en plumes, des cigares et de la cuisine de ta mère livrée tous les dimanches. Le directeur de la prison vient jouer aux cartes avec toi.', 'g']; }],
    ['Préparer ton évasion', () => { if (chance(.35 + (r55Has('chauf') ? .15 : 0))) { release(); r54Heat(30); S.p.flags.r55evade = 1; return [pick(['Une voiture de linge sale, un uniforme de blanchisseur, et la porte de service. Ton chauffeur t\'attend dehors, moteur allumé. Tu es libre, et recherché·e dans tout le pays.', 'Tu creuses pendant des mois avec une cuillère. Un soir, tu sors dans les égouts de la ville. Tu sens mauvais, mais tu es libre.']), 'big']; } if (S.p.jailInfo) S.p.prison += 1; return ['Le tunnel débouche dans le bureau du directeur. Il te regarde, son café à la main. Un an de plus.', 'b']; }]] });

/* ---------- Hollywood ---------- */
ACTIVITIES.push({ id: 'r55_holly', cat: 'mafia', ic: 'film', n: () => r54US() ? 'Hollywood' : 'Le cinéma', d: () => { const h = S.p.maf && S.p.maf.holly; return h ? `Films financés : ${h}` : 'Investir dans les films'; }, w: 'free', ok: p => !!(p.maf && p.age >= 21 && yearNow() >= 1920 && p.money >= EM(3000)), why: () => 'Il faut au moins 21 ans et un peu d\'argent', menu: () => r55HollyMenu() });
function r55HollyMenu() {
  const a = r55I(), L = [];
  const genres = [['un film de gangsters', 'Avec de vrais conseils techniques'], ['une comédie musicale', 'Claquettes et paillettes'], ['un western', 'Des chevaux, de la poussière'], ['un film d\'horreur', 'Un monstre en carton']];
  L.push({ n: 'Financer un film', d: fmt(EM(3000)), menu: () => genres.map(g => ({ n: cap1(g[0]), d: g[1], run: () => {
    if (lim('r55film', 1)) return ['Un film par an. Les studios ont déjà du mal à suivre ton rythme.', 'x'];
    if (S.p.money < EM(3000)) return [`Il te faut ${fmt(EM(3000))}.`, 'x'];
    fx({ money: -EM(3000) }); a.holly = (a.holly || 0) + 1;
    const ok = chance(g[0].includes('gangsters') && a.path === 'gangster' ? .65 : .45);
    if (ok) { const gain = EM(rnd(5000, 15000)); fx({ money: gain, happy: 12 }); S.p.fame = clamp((S.p.fame || 0) + 4); return [`Tu finances ${g[0]}. ${pick(['C\'est un triomphe. Les gens font la queue autour du cinéma. Le méchant te ressemble beaucoup, et tout le monde l\'adore.', 'Succès monstre. La vedette te remercie dans tous les journaux « pour ton soutien artistique ». Le fisc lit aussi les journaux.'])} Tu touches ${fmt(gain)}.`, 'big']; }
    fx({ happy: -6 }); return [`Tu finances ${g[0]}. ${pick(['C\'est un désastre. Le décor s\'effondre pendant la première, sur l\'acteur principal. Le public croit que c\'est voulu, mais pas assez de public.', 'Le film est si mauvais que les spectateurs demandent à être remboursés. Tes hommes les en dissuadent. La police ouvre une enquête.'])}`, 'b'];
  } })) });
  if (a.path === 'gangster') L.push({ n: 'Racketter un studio', d: 'Même les stars paient la protection', danger: 1, run: () => { if (lim('r55studio', 1)) return ['Les studios ont déjà payé. Ils t\'ont même proposé un rôle.', 'x']; if (chance(.55)) { const g = EM(rnd(3000, 8000)); fx({ money: g }); r54Heat(8); return [`Le patron du studio paie sans discuter, et te propose un petit rôle dans son prochain film. Tu joues un policier. Tu touches ${fmt(g)}.`, 'g']; } r54Heat(15); return ['Le studio a ses propres gros bras, et ses propres avocats. Tu repars avec un procès et une photo dédicacée.', 'b']; } });
  L.push({ n: 'Lancer une starlette', d: 'Ou un jeune premier', run: () => { if (lim('r55stl', 1)) return ['Tu as déjà lancé une carrière cette année. Elle te coûte déjà assez cher.', 'x']; if (chance(.4)) { fx({ money: EM(rnd(2000, 6000)), happy: 8 }); return [pick(['Ta protégée décroche le premier rôle d\'un grand film. Elle te remercie à la radio, « sans qui rien n\'aurait été possible ». Tu l\'écoutes en souriant.', 'Ton jeune premier devient l\'idole de toutes les adolescentes du pays. Il signe des autographes avec ton stylo, que tu ne reverras jamais.']), 'big']; } fx({ money: -EM(1500) }); return [pick(['Ta starlette est engagée… pour jouer un arbre. Elle refuse de bouger pendant tout le tournage. C\'est très professionnel, mais pas rentable.', 'Ton jeune premier épouse une héritière dès son premier film et arrête tout. Il t\'invite au mariage. Tu paies ton cadeau.']), 'b']; } });
  return L;
}
ev({ id: 'r55_scandale', title: 'Scandale à Hollywood', if: s => r55Ok() && !!(s.p.maf.holly),
  t: () => 'Un magazine à scandales publie une photo de toi avec une star de cinéma, un parrain et un sénateur, en train de jouer aux cartes sur un yacht. La légende : « Qui paie qui ? »',
  c: [['Racheter le magazine', () => { const c = EM(4000); if (S.p.money < c) return ['Tu n\'as pas de quoi racheter le magazine. Le numéro suivant est encore pire.', 'b']; fx({ money: -c }); return ['Tu rachètes le magazine. Le numéro suivant publie une photo de toi en train de sauver un chaton. Ta cote de popularité explose.', 'big']; }],
    ['En profiter pour devenir célèbre', () => { S.p.fame = clamp((S.p.fame || 0) + 8); r54Heat(12); return ['Tu donnes des interviews, tu souris aux photographes. On t\'invite partout. La police aussi lit les magazines.', 'n']; }]] });

/* ---------- La vieillesse du parrain ---------- */
ACTIVITIES.push({ id: 'r55_vieux', cat: 'mafia', ic: 'crown', n: () => 'Tes vieux jours', d: () => S.p.maf && S.p.maf.retired ? (S.p.maf.retired === 'floride' ? 'Retraité·e en Floride' : 'Retraité·e en Corse') : 'Héritier, retraite et mémoires', w: 'free', ok: p => !!(p.maf && p.age >= 55 && p.maf.path), why: () => 'Dès 55 ans', menu: () => r55OldMenu() });
function r55OldMenu() {
  const p = S.p, a = r55I(), L = [];
  if (!a.heir && (a.own || a.club || a.rk >= 3)) L.push({ n: 'Choisir ton héritier', d: 'Celui qui reprendra tout', menu: () => {
    const kids = p.rels.filter(r => r.alive && r.type === 'kid' && r.age >= 16), M = [];
    for (const k of kids) M.push({ n: k.first, d: `Ton enfant, ${k.age} ans`, run: () => { a.heir = k.first; fx({ happy: 10 }); return [`Tu réunis la famille et tu poses ta main sur l'épaule de ${k.first}. « C'est toi, maintenant. » ${k.first} ne dit rien. Puis hoche la tête. Tu sais que tout est entre de bonnes mains. Ou presque.`, 'big']; } });
    for (const m of a.men) M.push({ n: m.name, d: r55RN(m), run: () => { a.heir = m.name; m.loy = 100; fx({ happy: 6 }); return [`Tu désignes ${m.name} comme ton successeur. Les autres hochent la tête. Certains un peu moins vite que d'autres.`, 'big']; } });
    if (!M.length) M.push({ n: 'Personne', d: 'Tu n\'as personne à qui tout laisser', run: () => ['Tu regardes autour de toi. Personne n\'est prêt. Tu gardes tout pour l\'instant. Tu n\'es pas mort·e.', 'n'] });
    return M;
  } });
  if (!a.retired) {
    L.push({ n: r54Nat() === 'fr' ? 'Te retirer en Corse' : 'Te retirer en Floride', d: 'Le soleil, enfin', run: () => { a.retired = r54Nat() === 'fr' ? 'corse' : 'floride'; a.path = ''; a.heat = 0; fx({ happy: 15 }); return [a.retired === 'floride' ? 'Tu achètes une maison rose au bord de la mer, avec un flamant en plastique et une chaise longue. Tu passes tes journées à pêcher et à surveiller les voisins. Les voisins, eux, te surveillent aussi : ce sont des agents fédéraux.' : 'Tu rentres au village en Corse. Une maison en pierre, des figuiers, et des cousins partout. Le matin, tu joues aux boules sur la place. Personne ne parle de ton passé. Tout le monde le connaît.', 'big']; } });
  }
  L.push({ n: 'Écrire tes mémoires', d: 'En changeant les noms', run: () => { if (p.flags.r55mem) return ['Tes mémoires sont déjà écrites. Trois avocats les relisent encore.', 'x']; p.flags.r55mem = 1; if (chance(.6)) { const g = EM(rnd(4000, 12000)); fx({ money: g, happy: 10 }); S.p.fame = clamp((S.p.fame || 0) + 6); return [`Tes mémoires deviennent un best-seller. Tu as changé tous les noms, mais tout le monde se reconnaît. Trois anciens rivaux te font un procès. Tu gagnes ${fmt(g)}, et un peu plus d'ennemis.`, 'big']; } r54Heat(20); return ['Ton éditeur trouve le livre « trop précis ». La police aussi. Elle s\'en sert comme d\'un manuel.', 'b']; } });
  return L;
}

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead || !r55Ok()) return;
  const a = r55I();
  if (p.prison > 0) { if (chance(.4)) queue('r55_cellule'); return; }
  r55ManYear(); r55WarYear(); r55BizYear();
  if (S.queue.length) return;
  if (r55PathYear()) return;
  if (a.noir && chance(.2)) { queue('r55_noir'); return; }
  if (p.age >= 18 && !partner() && chance(.06)) { queue('r55_fatale'); return; }
  if (a.holly && chance(.08)) { queue('r55_scandale'); return; }
})(crimeYear);
R43_TAB.mafia[2].push('r55_fam', 'r55_biz', 'r55_holly', 'r55_vieux');
r43Info = (orig => function () {
  const h = orig.apply(this, arguments), p = S.p, a = p && p.maf; if (!r54U() || !a) return h;
  const x = [];
  if (a.own) x.push(kv('Ta famille', esc(cap1(r55FamName()))));
  if (a.men && a.men.length) x.push(kv('Tes hommes', esc(a.men.map(m => `${m.name} (${r55RN(m)})`).join(', '))));
  if (a.own && a.terr) x.push(kv('Quartiers', `${r55Mine().length}/${r55Terr().length}`));
  if (a.riv && a.riv.hp > 0) x.push(kv('Rival juré', esc(a.riv.name)));
  if (a.biz && Object.keys(a.biz).length) x.push(kv('Tes affaires', esc(Object.keys(a.biz).map(k => R55_BIZ[k].n).join(', '))));
  if (a.holly) x.push(kv('Films financés', String(a.holly)));
  if (a.heir) x.push(kv('Héritier', esc(a.heir)));
  return x.length ? h + `<div class="card kv">${x.join('')}</div>` : h;
})(r43Info);
ribbon = (orig => function () {
  const f = S.p && S.p.flags;
  if (f && f.r55pfin) return { gangster: G('Parrain des parrains', 'Marraine des marraines'), flic: G('L\'Incassable', 'L\'Incassable'), bootleg: G('Le Baron qui a abreuvé la ville', 'La Baronne qui a abreuvé la ville'), club: G('Roi de la nuit pour toujours', 'Reine de la nuit pour toujours') }[f.r55pfin];
  if (f && f.r55roi) return G('Roi de la ville', 'Reine de la ville');
  return orig.apply(this, arguments);
})(ribbon);
