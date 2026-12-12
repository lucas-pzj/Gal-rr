/* ===== GALÈRE v5.54 — les Voyages : des destinations pour chaque époque (de Delphes à la Lune), seul·e, en couple,
   en famille ou entre potes, un mini-jeu d'escales avec budget et moral, les galères de voyage, et un carnet de voyage
   qui garde tes destinations et tes souvenirs. ===== */

/* [nom, depuis, jusqu'à, coût, transport, ambiance, pays] */
const DESTS = [
  ['Rome', -500, 475, 2500, 'à pied puis en char', 'ville', 'IT'], ['Alexandrie et son phare', -300, 640, 3500, 'en galère', 'culture', 'EG'], ['Delphes, chez l\'oracle', -800, 390, 300, 'à pied', 'culture', 'GR'],
  ['Les Jeux d\'Olympie', -776, 393, 900, 'en bateau', 'fete', 'GR'], ['Massalia et son port', -600, 475, 400, 'à pied', 'plage', 'FR'],
  ['Rocamadour', 1100, 1500, 200, 'à pied', 'culture', 'FR'], ['Les foires de Champagne', 1150, 1320, 800, 'à cheval', 'fete', 'FR'], ['Venise', 1000, 9999, 3000, 'à cheval puis en galée', 'ville', 'IT'],
  ['Constantinople', 900, 1452, 4000, 'en galée', 'ville', 'TR'], ['Le Mont-Saint-Michel', 1000, 9999, 300, 'à pied', 'culture', 'FR'], ['Paris', 1000, 9999, 600, 'en coche', 'ville', 'FR'],
  ['Versailles, pour voir la cour', 1682, 1789, 1200, 'en carrosse', 'culture', 'FR'], ['Les eaux de Spa', 1600, 1900, 1500, 'en diligence', 'nature', 'BE'], ['Amsterdam', 1600, 9999, 1500, 'en diligence', 'ville', 'NL'],
  ['Londres', 1600, 9999, 2000, 'en diligence et en bateau', 'ville', 'GB'], ['Les bains de mer à Dieppe', 1820, 1950, 800, 'en train', 'plage', 'FR'], ['Nice et la Riviera', 1860, 9999, 3000, 'en train', 'plage', 'FR'],
  ['L\'Exposition universelle de Paris', 1855, 1900, 900, 'en train', 'fete', 'FR'], ['Les Alpes suisses', 1850, 9999, 2500, 'en train', 'nature', 'CH'], ['Les pyramides d\'Égypte', 1869, 9999, 8000, 'en paquebot', 'culture', 'EG'],
  ['New York', 1840, 1958, 9000, 'en paquebot transatlantique', 'ville', 'US'], ['Constantinople par l\'Orient-Express', 1883, 1977, 7000, 'en Orient-Express', 'culture', 'TR'],
  ['La Côte d\'Azur', 1936, 9999, 1500, 'en 4CV', 'plage', 'FR'], ['Camping en Bretagne', 1936, 9999, 300, 'en voiture', 'nature', 'FR'], ['Un Club Med', 1950, 9999, 2500, 'en avion', 'fete', 'MA'],
  ['La Costa Brava', 1960, 9999, 1200, 'en voiture', 'plage', 'ES'], ['La route des hippies jusqu\'en Inde', 1965, 1979, 1500, 'en combi Volkswagen', 'nature', 'IN'], ['Les sports d\'hiver à Chamonix', 1950, 9999, 2000, 'en train', 'nature', 'FR'],
  ['New York', 1959, 9999, 4000, 'en avion', 'ville', 'US'], ['Tokyo', 1970, 9999, 4500, 'en avion', 'ville', 'JP'], ['Marrakech', 1970, 9999, 1200, 'en avion', 'culture', 'MA'], ['Disneyland Paris', 1992, 9999, 900, 'en voiture', 'fete', 'FR'],
  ['Ibiza', 1990, 9999, 2500, 'en avion low-cost', 'fete', 'ES'], ['Bali', 1985, 9999, 3500, 'en avion', 'plage', 'ID'], ['L\'Islande', 1990, 9999, 3500, 'en avion', 'nature', 'IS'], ['Un road trip aux États-Unis', 1970, 9999, 5000, 'en voiture de location', 'nature', 'US'],
  ['La Thaïlande', 1985, 9999, 3000, 'en avion', 'plage', 'TH'], ['Le Machu Picchu', 1980, 9999, 5000, 'en avion puis en train', 'culture', 'PE'], ['Une croisière en Méditerranée', 1970, 9999, 3500, 'en paquebot de croisière', 'plage', 'IT'],
  ['Un week-end sur la Lune', 2040, 9999, 90000, 'en navette spatiale', 'nature', null], ['Mars, la planète rouge', 2065, 9999, 400000, 'en vaisseau interplanétaire', 'nature', null], ['Un hôtel sous-marin', 2035, 9999, 9000, 'en sous-marin', 'plage', null],
  ['Une croisière en dirigeable solaire', 2040, 9999, 8000, 'en dirigeable', 'nature', null]
];
const destsNow = (y = yearNow()) => DESTS.filter(d => y >= d[1] && y <= d[2]).filter((d, i, a) => a.findIndex(x => x[0] === d[0]) === i);
const TIERS = () => { const y = yearNow(); return [['routard', 'Version routard', .5, y < 1900 ? 'Auberges à puces et pain sec' : 'Auberge de jeunesse et sandwichs'], ['confort', 'Version confort', 1, y < 1900 ? 'De bonnes auberges' : 'Hôtel correct et restos'], ['luxe', 'Version grand luxe', 2.5, y < 1900 ? 'Les meilleures maisons, des domestiques' : 'Palace, champagne et room service']]; };
function tripCrew() {
  const p = S.p, pt = partner(), kids = rels('kid').filter(k => k.age < 18), pals = rels('friend');
  const L = [{ k: 'solo', n: G('Seul', 'Seule'), d: 'La liberté totale', m: 1 }];
  if (pt) L.push({ k: 'couple', n: `En amoureux avec ${pt.first}`, d: 'Romantique… normalement', m: 2, who: [pt] });
  if (kids.length) L.push({ k: 'famille', n: `En famille (${kids.length} enfant${kids.length > 1 ? 's' : ''})`, d: '« On arrive quand ? »', m: 1 + (pt ? 1 : 0) + kids.length * .6, who: (pt ? [pt] : []).concat(kids) });
  if (p.age >= 16) L.push({ k: 'potes', n: pals.length ? `Entre potes avec ${pals.slice(0, 2).map(x => x.first).join(' et ')}` : 'Entre potes', d: 'Ça va forcément partir en vrille', m: 1, who: pals.slice(0, 3) });
  return L;
}
const trCost = (d, crew, tier) => Math.round(d[3] * tier[2] * crew.m * Math.max(.4, C().cost));

/* ---------- Escales : les moments d'un voyage ---------- */
/* chaque escale : texte, choix [libellé, moral, budget (en % du budget), relation, santé, résultat] */
const TRIP_EV = [
  { t: 'Un guide te propose une visite « secrète » de %d.', c: [['Suivre le guide', 12, -10, 0, 0, 'Des ruelles, une vue incroyable, et une histoire que tu raconteras toute ta vie. Le guide valait chaque pièce.'], ['Explorer tout·e seul·e', 6, 0, 0, 0, 'Tu t\'es perdu·e, puis tu as trouvé un endroit que même le guide ne connaît pas.']] },
  { t: 'Un marché plein de merveilles, de couleurs et d\'odeurs.', c: [['Acheter un objet rare', 8, -15, 0, 0, 'Tu repars avec un objet magnifique. Le vendeur, lui, repart en vacances.', 'rare'], ['Marchander comme un pro', 6, -5, 0, 0, 'Vingt minutes de négociation, des rires, un thé offert : tu as payé le double du prix normal, mais quel moment.'], ['Juste regarder', 3, 0, 0, 0, 'Tu as tout regardé sans rien acheter. Ta valise te remercie.']] },
  { t: 'Au menu, une spécialité locale très, très étrange.', c: [['Goûter sans poser de questions', 0, -3, 0, 0, null, 'food'], ['Commander ce que tu connais', -2, -3, 0, 0, 'Tu as mangé une pizza à l\'autre bout du monde. Elle était mauvaise. Tu as quand même pris une photo.||Tu as demandé du pain et du fromage, comme à la maison. L\'aubergiste t\'a regardé·e avec pitié.']] },
  { t: 'Il fait un temps magnifique sur %d.', c: [['Journée farniente', 10, 0, 2, 2, 'Rien faire, c\'est un art. Tu le maîtrises parfaitement.'], ['Grande excursion', 14, -8, 2, -3, 'Une journée épuisante et inoubliable. Tes jambes en parleront encore la semaine prochaine.']] },
  { t: 'Le soir, une fête locale bat son plein.', c: [['Danser jusqu\'à l\'aube', 14, -6, 4, -2, 'Tu as dansé avec tout le village. Tu ne connais pas la danse, mais personne ne la connaît vraiment.'], ['Rentrer dormir', 2, 0, 0, 2, 'Tu dors comme un bébé. Tu entends la fête au loin et tu souris.']] }
];
const TRIP_GAL = {
  old: [
    { t: 'Des bandits de grand chemin arrêtent votre voiture !', c: [['Donner ta bourse', -10, -40, 0, 0, 'Tu donnes ta bourse. Les bandits te souhaitent bon voyage, très poliment.'], ['Résister', -5, 0, 0, -15, null, 'fight']] },
    { t: 'Une roue se brise en pleine campagne.', c: [['Aider le cocher à réparer', 4, 0, 3, -2, 'Trois heures dans la boue, mais vous repartez. Le cocher t\'offre un coup de gnôle.'], ['Attendre à l\'auberge du coin', -4, -8, 0, 0, 'L\'auberge a des puces et une soupe grise. Tu repars avec les deux.']] },
    { t: 'La mer est déchaînée. Tout le monde a le mal de mer.', c: [['Rester sur le pont', -6, 0, 0, -4, 'Tu as nourri les poissons pendant trois jours. Les poissons ont l\'air reconnaissants.'], ['Prier dans ta cabine', -3, 0, 0, -2, 'Tu as promis beaucoup de choses au ciel. Tu en tiendras certaines.']] },
    { t: 'L\'auberge est pleine. Il ne reste qu\'un lit à partager avec un inconnu qui ronfle.', c: [['Accepter', -4, -2, 0, -2, 'Il ronflait comme un soufflet de forge. Au matin, il t\'a offert du fromage. Vous êtes presque amis.'], ['Dormir dans l\'écurie', -2, 0, 0, -3, 'Le cheval a été un excellent voisin de chambre. Discret, chaud, un peu odorant.']] },
    { t: 'Le douanier de l\'octroi veut taxer tes bagages.', c: [['Payer la taxe', -3, -12, 0, 0, 'Tu paies. Le douanier te fait un sourire qui vaut au moins trois sous.'], ['Cacher tes affaires', 2, 0, 0, 0, null, 'smuggle']] }
  ],
  modern: [
    { t: 'Ta valise n\'est pas arrivée. Elle est peut-être à Dubaï.', c: [['Racheter des fringues sur place', 4, -20, 0, 0, 'Tu as une nouvelle garde-robe locale. Ta valise est arrivée le dernier jour, avec une étiquette de Singapour.'], ['Tenir avec la même tenue', -8, 0, -3, 0, 'Quatre jours avec le même t-shirt. Tu as appris à le laver dans le lavabo de l\'hôtel.']] },
    { t: 'Ton vol est annulé. Le prochain part dans 14 heures.', c: [['Dormir à l\'aéroport', -8, 0, 0, -3, 'Une nuit sur trois chaises en plastique. Tu as appris par cœur les annonces en quatre langues.'], ['Payer un autre billet', -2, -30, 0, 0, 'Tu payes le prix fort. Dans l\'avion, ton voisin a payé dix fois moins. Il te le dit.']] },
    { t: 'Le taxi fait trois fois le tour de la ville pour aller à l\'hôtel.', c: [['Payer sans rien dire', -4, -10, 0, 0, 'Tu as payé le tour panoramique non demandé. Au moins, tu connais la ville.'], ['Négocier fermement', 2, -3, 0, 0, null, 'taxi']] },
    { t: 'L\'hôtel ne ressemble pas du tout aux photos.', c: [['Faire avec', -6, 0, 0, 0, 'La piscine est un pédiluve, la vue mer donne sur un parking. Tu as appris le lâcher-prise.'], ['Changer d\'hôtel', 4, -15, 0, 0, 'Tu changes. Le nouvel hôtel est parfait. Tu laisses un avis assassin sur l\'ancien, avec photos.']] },
    { t: 'Un coup de soleil monumental dès le premier jour.', c: [['Crème et ombre', -3, -2, 0, -2, 'Tu passes trois jours à l\'ombre, rouge comme une écrevisse. Les locaux te surnomment « la tomate ».'], ['Retourner à la plage quand même', 2, 0, 0, -6, 'Tu as pelé comme un serpent. Courage : dix sur dix. Bon sens : à revoir.']] },
    { t: 'Grève des transports dans tout le pays.', c: [['Louer un scooter', 8, -8, 0, -2, 'Le scooter fait un bruit de tondeuse, mais tu vois des villages magnifiques que les bus ne voient jamais.'], ['Attendre à l\'hôtel', -6, 0, 0, 0, 'Tu regardes la télé locale. Tu as compris l\'intrigue d\'un feuilleton sans connaître la langue.']] },
    { t: 'Ton portefeuille a disparu dans la foule.', c: [['Aller au commissariat', -8, -20, 0, 0, 'Trois heures de paperasse dans une langue que tu ne parles pas. Mais tu as un beau document officiel en souvenir.'], ['Appeler ta banque et continuer', -4, -20, 0, 0, 'Carte bloquée, argent perdu, mais pas question de gâcher le voyage. Tu vis d\'amour et de sandwichs.']] }
  ]
};
const TRIP_CREW_EV = {
  couple: [
    { t: 'Un dîner aux chandelles avec %c, face à la mer.', c: [['Lui dire tout ce que tu ressens', 10, -8, 12, 0, 'Vous avez parlé jusqu\'à minuit. %c a les yeux qui brillent. Ce voyage, vous vous en souviendrez.'], ['Parler du boulot', -4, -8, -6, 0, 'Tu as parlé de ton tableur pendant une heure. %c a commandé un deuxième dessert pour se consoler.||Tu as parlé de tes récoltes pendant une heure. %c a commandé un deuxième dessert pour se consoler.']] },
    { t: '%c et toi n\'êtes pas d\'accord sur le programme de la journée.', c: [['Céder', 2, 0, 6, 0, 'Tu as visité un musée de la poterie ancienne. Trois heures. %c était ravi·e, toi un peu moins.'], ['Imposer ton choix', 4, 0, -8, 0, 'Tu as eu ta journée. %c a boudé jusqu\'au dîner. Victoire amère.'], ['Chacun de son côté', 6, 0, -2, 0, 'Une journée chacun·e de son côté, et des retrouvailles le soir avec plein d\'histoires à raconter.']] }
  ],
  famille: [
    { t: '« On arrive quand ? » demande le petit pour la quarante-troisième fois.', c: [['Lancer le jeu des plaques d\'immatriculation||Raconter une histoire de chevaliers', 6, 0, 6, 0, 'Le jeu a tenu deux heures. Un record mondial. Les enfants dorment enfin.||Ton histoire de chevaliers a tenu deux heures. Un record mondial. Les enfants dorment enfin.'], ['Répondre « bientôt » en serrant les dents', -6, 0, -2, 0, '« Bientôt » a duré quatre heures. Personne n\'y croyait plus.']] },
    { t: 'Un des enfants a disparu sur la plage !', c: [['Chercher partout en hurlant', -10, 0, 4, -2, 'Tu l\'as retrouvé au stand de glaces, en train de négocier une deuxième boule. Ton cœur s\'en remettra.'], ['Demander au poste de secours||Demander aux pêcheurs', -4, 0, 4, 0, 'Le maître-nageur l\'avait déjà. Il le présente au micro devant toute la plage. Honte et soulagement.||Un pêcheur l\'avait recueilli. Il le ramène sur ses épaules devant tout le monde. Honte et soulagement.']] },
    { t: 'Les enfants veulent tous un souvenir hors de prix.', c: [['Céder', 6, -12, 8, 0, 'Trois peluches géantes à ramener dans l\'avion. Les enfants sont aux anges, ta valise en enfer.||Trois jouets en bois à ramener dans la malle. Les enfants sont aux anges, ta malle déborde.'], ['Tenir bon', -4, 0, -6, 0, 'Crise de larmes devant toute la boutique. Tu as tenu bon. Ils t\'en reparleront à leurs mariages.']] }
  ],
  potes: [
    { t: 'La soirée part complètement en vrille.', c: [['Suivre le mouvement', 14, -10, 8, -4, 'Tu te réveilles dans une autre ville avec un chapeau de cowboy et aucun souvenir de comment. Meilleur voyage de ta vie.||Tu te réveilles dans une grange, à trois lieues de là, avec un chapeau à plumes qui n\'est pas à toi. Meilleur voyage de ta vie.'], ['Jouer les parents du groupe', 2, 0, 4, 0, 'Tu as ramené tout le monde à l\'hôtel. Personne ne te remerciera, mais tout le monde est vivant.']] },
    { t: 'Un pote propose un pari complètement débile.', c: [['Relever le défi', 10, -4, 6, -3, 'Tu as sauté dans le lac glacé tout habillé·e. La vidéo fera le tour du groupe pendant dix ans.||Tu as sauté dans le lac glacé tout habillé·e. Tes amis en parleront à chaque banquet pendant dix ans.'], ['Refuser', -2, 0, -3, 0, 'Tu refuses. On te traite de « vieux » pendant le reste du séjour.']] },
    { t: 'Un pote a raté le bus du retour.||Un pote a raté la diligence du retour.', c: [['L\'attendre', 4, -6, 8, 0, 'Vous l\'attendez trois heures. Il arrive avec des croissants pour tout le monde. Pardonné.'], ['Partir sans lui', 0, 0, -10, 0, 'Vous partez. Il rentre en stop et raconte que c\'était la meilleure partie de son voyage.||Vous partez. Il rentre à pied et raconte que c\'était la meilleure partie de son voyage.']] }
  ],
  solo: [
    { t: 'Tu rencontres quelqu\'un qui voyage seul aussi, très sympathique.', c: [['Faire un bout de route ensemble', 12, -4, 0, 0, null, 'meet'], ['Continuer seul·e', 4, 0, 0, 0, 'Tu continues ta route. Vous vous êtes souhaité bon voyage, c\'était joli.']] },
    { t: 'Un soir, seul·e face au paysage, tu réfléchis à ta vie.', c: [['Prendre de grandes décisions', 10, 0, 0, 0, 'Tu as pris trois grandes décisions. Tu en tiendras peut-être une. C\'est déjà ça.'], ['Juste profiter du moment', 8, 0, 0, 2, 'Pas de grandes pensées. Juste le vent, le ciel et toi. C\'était parfait.']] }
  ]
};
const TRIP_SOUV = {
  old: ['une médaille bénite', 'une gravure de la ville', 'un flacon d\'eau miraculeuse', 'un éventail peint', 'une boîte à musique', 'un coquillage gravé', 'un châle brodé', 'une carte du pays dessinée à la main'],
  modern: ['un magnet pour le frigo', 'un t-shirt « I ❤ » trop petit', 'une boule à neige', 'un bronzage inégal', '400 photos floues', 'un porte-clés en forme de monument', 'des épices que tu ne sauras jamais utiliser', 'une carte postale jamais envoyée'],
  rare: ['un tapis tissé à la main', 'une statuette ancienne', 'un bijou d\'artisan', 'un instrument de musique local', 'une poterie peinte à la main', 'un tableau d\'un peintre de rue']
};
const ER = t => t && t.includes('||') ? t.split('||')[yearNow() < 1900 ? 1 : 0] : t;
const crewTxt = (t, crew) => { t = ER(t); const w = crew.who && crew.who[0]; return t.replace(/%c/g, w ? w.first : 'ton compagnon de route').replace(/·e\b/g, w && w.gender === 'F' ? 'e' : ''); };

/* ---------- Le mini-jeu : trois escales ---------- */
function mgTrip(d, crew, tier) {
  const p = S.p, old = yearNow() < 1900, cost = trCost(d, crew, tier);
  const st = { step: 0, moral: 60, bud: 100, rel: 0, hp: 0, log: [], souv: null, ev: null, out: [], used: [] };
  const pool = () => {
    const g = TRIP_GAL[old ? 'old' : 'modern'], c = TRIP_CREW_EV[crew.k] || [];
    for (let k = 0; k < 12; k++) { const roll = R(), e = roll < .35 ? pick(g) : roll < .65 && c.length ? pick(c) : pick(TRIP_EV); if (!st.used.includes(e)) { st.used.push(e); return e; } } return pick(TRIP_EV);
  };
  const gtxt = t => t.replace(/·e\b/g, p.gender === 'F' ? 'e' : '').replace(/·se\b/g, p.gender === 'F' ? 'se' : '');
  const special = (k, o) => {
    if (k === 'food') { if (chance(.6)) { st.moral += 10; return 'Délicieux ! Tu en recommandes trois fois. Le cuisinier t\'adopte.'; } st.hp -= 10; st.moral -= 12; return 'Intoxication alimentaire. Tu découvres les toilettes de l\'hôtel sous tous leurs angles pendant deux jours.'; }
    if (k === 'fight') { if (chance(.5)) { st.moral += 10; return 'Tu as fait fuir les bandits avec ta canne et ta voix la plus grave. Tu es le héros de la diligence.'; } st.bud -= 40; st.hp -= 12; return 'Les bandits n\'ont pas apprécié. Tu repars sans bourse et avec un œil au beurre noir.'; }
    if (k === 'smuggle') { if (chance(.6)) return 'Le douanier n\'a rien vu. Tu te sens comme un grand contrebandier. Pour deux chemises.'; st.bud -= 25; return 'Le douanier a tout trouvé. L\'amende est salée. Très salée.'; }
    if (k === 'taxi') { if (chance(.5)) return 'Tu as tenu bon : le chauffeur a soupiré et fait le prix normal. Tu te sens invincible.'; st.bud -= 12; return 'Le chauffeur ne parle soudain plus ta langue du tout. Tu payes le prix fort.'; }
    if (k === 'meet') { const x = npc(null, Math.max(18, p.age - 10), p.age + 10); addRel({ type: 'friend', gender: x.gender, first: x.first, last: x.last, age: x.age, rel: rnd(55, 75) }); return `Tu fais la route avec ${x.first}. Vous rigolez pendant une semaine. Vous vous promettez de vous revoir, et vous vous reverrez.`; }
    return '';
  };
  const paint = () => {
    const head = `<h2>${esc(d[0])}</h2><div class="sub">${esc(cap1(d[4]))} · ${esc(tier[1])} · ${esc(crew.n)}</div>
      <div class="lbl">Moral</div><div class="meter"><b style="width:${clamp(st.moral)}%"></b></div><div class="lbl">Budget restant</div><div class="meter"><b style="width:${clamp(st.bud)}%"></b></div>`;
    const logH = st.log.length ? `<div class="chat">${st.log.map(t => `<div class="bub her">${esc(t)}</div>`).join('')}</div>` : '';
    if (st.step >= 3) {
      const box = mgOpen(head + logH + '<div class="btns"><button class="b p" id="end">Rentrer à la maison</button></div>');
      const ch = box.querySelector('.chat'); if (ch) ch.scrollTop = ch.scrollHeight; box.querySelector('#end').onclick = end; return;
    }
    if (!st.ev) st.ev = pool();
    const E = st.ev, box = mgOpen(head + logH + `<div class="msg">Escale ${st.step + 1} / 3</div><div class="card" style="width:auto;height:auto;display:block;padding:14px;text-align:left;font:15px/1.4 system-ui;color:#111">${esc(gtxt(crewTxt(E.t.replace('%d', d[0]), crew)))}</div>
      <div class="btns" style="grid-template-columns:1fr">${E.c.map((c, i) => `<button class="b" data-o="${i}" style="text-align:left"${c[2] < 0 && st.bud + c[2] < 0 ? ' disabled' : ''}>${esc(gtxt(crewTxt(c[0], crew)))}</button>`).join('')}</div>`);
    const ch = box.querySelector('.chat'); if (ch) ch.scrollTop = ch.scrollHeight;
    box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const c = E.c[+b.dataset.o]; st.moral = clamp(st.moral + c[1] + (tier[0] === 'luxe' ? 2 : tier[0] === 'routard' ? -1 : 0)); st.bud = Math.max(0, st.bud + c[2]); st.rel += c[3]; st.hp += c[4];
      let t = c[5]; if (c[6] === 'rare') st.souv = pick(TRIP_SOUV.rare); else if (c[6]) t = special(c[6]);
      st.log.push(gtxt(crewTxt(t, crew))); st.step++; st.ev = null; paint();
    });
  };
  const end = () => mgFinish(() => tripEnd(d, crew, tier, cost, st), 'Voyage');
  paint();
}
function tripEnd(d, crew, tier, cost, st) {
  const p = S.p, old = yearNow() < 1900;
  const left = Math.round(cost * .15 * st.bud / 100); if (left > 0 && st.bud > 50) fx({ money: left });
  fx({ happy: Math.round((st.moral - 40) / 4), health: st.hp });
  (crew.who || []).forEach(w => { if (w.alive) w.rel = clamp(w.rel + st.rel); });
  const souv = st.souv || pick(TRIP_SOUV[old ? 'old' : 'modern']);
  const C0 = p.carnet || (p.carnet = { t: [] }); C0.t.push({ n: d[0], y: yearNow(), c: crew.k, w: crew.who && crew.who[0] ? crew.who[0].first : null, s: souv, m: st.moral, cc: d[6] });
  if (d[6] && p.lived && !p.visited) p.visited = []; if (d[6]) { p.visited = p.visited || []; if (!p.visited.includes(d[6])) p.visited.push(d[6]); }
  p.trips = (p.trips || 0) + 1;
  const mood = st.moral >= 75 ? 'Un voyage inoubliable.' : st.moral >= 50 ? 'Un bon voyage, avec ses hauts et ses bas.' : st.moral >= 30 ? 'Un voyage… mémorable. Pas toujours pour les bonnes raisons.' : 'Un voyage catastrophique. Tu as besoin de vacances pour te remettre de tes vacances.';
  if (left > 0 && st.bud > 50) say(`Tu rentres avec ${fmt(left)} d'économies sur ton budget.`, 'g', 'Voyage');
  return [`${mood} Tu rapportes ${souv}. Ton carnet de voyage compte maintenant ${C0.t.length} destination${C0.t.length > 1 ? 's' : ''}.`, st.moral >= 50 ? 'g' : 'n'];
}

/* ---------- Le menu « Voyager » ---------- */
(() => { const T = ACTIVITIES.find(a => a.id === 'trip'); if (!T) return; const oldMenu = T.menu;
  T.d = 'Destination, compagnons et budget';
  T.menu = () => yearNow() < -500 ? oldMenu() : destsNow().map(dd => ({ n: dd[0], d: `${cap1(dd[4])} · dès ${fmt(trCost(dd, { m: 1 }, ['', '', .5]))}`, menu: () => tripCrew().map(crew => ({ n: crew.n, d: crew.d, menu: () => TIERS().map(tier => { const c = trCost(dd, crew, tier); return { n: `${tier[1]} · ${fmt(c)}`, d: tier[3], dis: S.p.money < c, run: () => {
    if (lim('trip', 2)) return ['Tu viens à peine de rentrer. Défais d\'abord ta valise.', 'x'];
    if (S.p.money < c) return ['Pas assez d\'argent pour ce voyage.', 'x'];
    fx({ money: -c }); setTimeout(() => mgTrip(dd, crew, tier), 0); return ['', 'q']; } }; }) })) }));
})();

/* ---------- Le carnet de voyage ---------- */
const CREW_LBL = { solo: 'en solo', couple: 'en amoureux', famille: 'en famille', potes: 'entre potes' };
function viewTravelLog() {
  const p = S.p, T = (p.carnet && p.carnet.t) || [], cs = new Set(T.map(t => t.cc).filter(Boolean));
  const best = T.slice().sort((a, b) => b.m - a.m)[0];
  return { title: 'Ton carnet de voyage', hero: `<div class="card kv">${kv('Voyages', T.length)}${kv('Pays visités', cs.size ? [...cs].map(c => COUNTRIES[c] ? COUNTRIES[c].f : '').join(' ') : 'Aucun')}${kv('Souvenirs', T.length)}${best ? kv('Meilleur souvenir', esc(`${best.n} (${yearLabel(best.y, 0)})`)) : ''}</div>`,
    secs: [{ h: 'Tes voyages', items: T.slice().reverse().map(t => ({ ic: 'plane', c: '#38d9f5', n: `${yearLabel(t.y, 0)} · ${t.n}`, d: `${CREW_LBL[t.c] || ''}${t.w ? ` avec ${t.w}` : ''} · souvenir : ${t.s}`, fn: () => { } })), empty: 'Ton carnet est vide. Le monde t\'attend.' }] };
}
ACTIVITIES.push({ id: 'carnet', cat: 'voyage', ic: 'book', n: 'Ton carnet de voyage', d: () => { const n = (S.p.carnet && S.p.carnet.t.length) || 0; return n ? `${n} voyage${n > 1 ? 's' : ''} et autant de souvenirs` : 'Encore vide'; }, w: 'both', ok: () => true, ui: 'carnet' });
