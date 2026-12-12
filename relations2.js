/* ===== GALÈRE v5.70 — relations, étape 1 : la vie à deux (emménager, vacances, crises, thérapie, vœux renouvelés),
   le mariage qui part en vrille (enterrement de vie de garçon/fille, la noce), les liaisons et les secrets,
   et les enfants : leurs conneries, les activités avec eux, les ados et jeunes adultes, les petits-enfants. ===== */
const r2Find = id => S.p.rels.find(x => x.id === id && x.alive);
const r2Kids = (a, b, f) => rels('kid').filter(k => k.age >= a && k.age <= b && (!f || f(k)));
const r2Pick = L => L.length ? pick(L) : null;
const r2Dev = (k, o) => { const d = kidDev(k); for (const s in o) d[s] = clamp(d[s] + o[s]); };
const r2Cost = k => Math.round(k * crimeScale());

/* ================= Nouvelles actions sur la fiche d'un proche ================= */
function r2RelActs(r, base) {
  if (!r.alive) return base;
  const p = S.p, y = yearNow(), L = [], tag = k => lim('r2' + r.id + k, 1);
  if ((r.type === 'lover' || r.type === 'spouse') && p.age >= 16) {
    if (r.type === 'lover' && !r.cohab && p.age >= 18 && !p.prison) L.push({ n: 'Emménager ensemble', d: 'La vraie vie commence (les chaussettes aussi)', run: () => {
      r.cohab = 1; fx({ happy: 6 });
      if (chance(.3)) { r.rel = clamp(r.rel - 6); return [ag(r, `Tu emménages avec ${r.first}. Première découverte : il ronfle comme un tracteur. Deuxième découverte : il laisse ses chaussettes partout. Tu l'aimes quand même. Un peu moins.`, `Tu emménages avec ${r.first}. Première découverte : elle prend toute la couette. Deuxième découverte : elle a 34 paires de chaussures. Tu l'aimes quand même. Un peu moins.`), 'n']; }
      r.rel = clamp(r.rel + 8); return [`Tu emménages avec ${r.first}. ${y >= 1980 ? 'Le montage des meubles a failli vous séparer, mais vous avez tenu bon.' : 'Une chambre, un poêle, et vous deux.'} Te voilà chez toi, chez vous.`, 'g'];
    } });
    L.push({ n: y >= 1950 ? 'Partir en vacances en amoureux' : 'Partir en voyage en amoureux', d: 'Romantique, en théorie', run: () => {
      if (tag('vac')) return ['Vous êtes déjà partis cette année.', 'x'];
      const e = pay(r2Cost(1200)); if (e) return [e, 'x'];
      queue('r2_vac', { rid: r.id }); return ['', 'q'];
    } });
    if (y >= 1950 && r.rel < 65) L.push({ n: 'Proposer une thérapie de couple', d: 'Tout déballer devant un inconnu payé pour écouter', run: () => {
      if (tag('therapie')) return ['Vous avez déjà vu la thérapeute cette année. Elle aussi a besoin de souffler.', 'x'];
      const e = pay(r2Cost(400)); if (e) return [e, 'x'];
      queue('r2_therapie', { rid: r.id }); return ['', 'q'];
    } });
    if (r.type === 'spouse' && r.wedY && y - r.wedY >= 10 && !r.voeux) L.push({ n: 'Renouveler vos vœux', d: 'Se redire oui, des années après', run: () => {
      const e = pay(r2Cost(2000)); if (e) return [e, 'x'];
      r.voeux = y; r.rel = clamp(r.rel + 15); fx({ happy: 12 });
      return [`${y - r.wedY} ans après, vous vous redites oui. ${pick(['Les enfants ont fait un discours. Personne n\'a pleuré, sauf tout le monde.', 'Vous avez gardé le même DJ. Il a pris vingt kilos et joue toujours les mêmes chansons.', 'Tu as relu tes vœux d\'origine. Tu ne te souvenais pas avoir écrit des choses aussi niaises.'])}`, 'big'];
    } });
    if (!p.flags.liaison && p.age >= 18) L.push({ n: 'Avoir une liaison', danger: 1, d: 'Une très mauvaise idée, avec beaucoup de mensonges', run: () => {
      const g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'), n = npc(g, Math.max(18, p.age - 10), p.age + 8);
      p.flags.liaison = { rid: r.id, n: n.first, g, y }; fx({ happy: 5 });
      return [g === 'F' ? `Tu as commencé une liaison avec ${n.first}, rencontrée ${pick(['au travail', 'à la salle de sport', 'chez des amis'])}. Rendez-vous en cachette, mensonges, frissons. Pour l'instant.` : `Tu as commencé une liaison avec ${n.first}, rencontré ${pick(['au travail', 'à la salle de sport', 'chez des amis'])}. Rendez-vous en cachette, mensonges, frissons. Pour l'instant.`, 'n'];
    } });
    if (p.flags.liaison && p.flags.liaison.rid === r.id) L.push({ n: 'Mettre fin à ta liaison', d: 'Avant que ça explose', run: () => {
      const n = p.flags.liaison.n; p.flags.liaison = null; fx({ happy: -3 });
      if (chance(.25)) { later('liaison', rnd(2, 6), { rid: r.id, n }); }
      return [`Tu as rompu avec ${n}. Tu as effacé tous les messages. Tu espères que ça ne reviendra jamais te hanter.`, 'n'];
    } });
  }
  if (r.type === 'kid') {
    const d = kidDev(r);
    if (r.age >= 3 && r.age <= 12) L.push({ n: y >= 1900 ? 'L\'emmener en sortie' : 'L\'emmener à la foire', d: 'Parc, zoo, ou fête foraine', run: () => {
      if (tag('sortie')) return [`Une sortie par an, ${r.first} doit encore s'en remettre.`, 'x'];
      r.rel = clamp(r.rel + 6); r2Dev(r, { happy: 5 }); fx({ happy: 4 });
      if (chance(.25)) return [y >= 1960 ? `Au zoo, ${r.first} a fait un caprice devant les glaces, puis a vomi dans le train fantôme. Bonne journée quand même.` : `À la foire, ${r.first} a mangé trop de berlingots et a pleuré tout le trajet du retour.`, 'n'];
      return [y >= 1960 ? pick([`Journée au zoo avec ${r.first}. Un singe vous a jeté quelque chose. Vous en riez encore.`, `Parc d'attractions. ${r.first} a fait six fois le même manège. Toi, une fois, et ça suffit pour une vie.`]) : `Promenade et barbe à papa avec ${r.first}. Un souvenir pour toujours.`, 'g'];
    } });
    if (r.age >= 6 && r.age <= 17 && y >= 1880) L.push({ n: 'L\'aider aux devoirs', d: 'Intellect +, patience −', run: () => {
      if (tag('devoirs')) return [ag(r, `${r.first} a demandé à faire ses devoirs seul. Par pitié.`, `${r.first} a demandé à faire ses devoirs seule. Par pitié.`), 'x'];
      if (chance(.35)) { r.rel = clamp(r.rel - 4); fx({ happy: -3 }); return [pick([`Les maths de ${r.first} ont changé depuis ton époque. Tu as expliqué la mauvaise méthode avec beaucoup d'assurance. Zéro.`, `Ça a fini en cris. ${r.first} pleure, toi aussi un peu, et la division n'est toujours pas faite.`]), 'b']; }
      r2Dev(r, { smarts: 4 }); r.rel = clamp(r.rel + 3); return [pick([`Une heure de devoirs avec ${r.first}. Bonne note à la clé. Tu prends tout le mérite.`, `Une heure de devoirs avec ${r.first}. Tu as appris des trucs aussi. Comme quoi, on oublie tout.`]), 'g'];
    } });
    if (r.age >= 15 && r.age <= 25 && y >= 1920 && p.age >= 18) L.push({ n: 'Lui apprendre à conduire', danger: 1, d: 'Pour les nerfs solides', run: () => {
      if (r.drive) return [`${r.first} conduit déjà. Plus ou moins bien.`, 'x'];
      if (chance(.3)) { r.rel = clamp(r.rel - 5); fx({ happy: -4, money: -r2Cost(600) }); return [`${r.first} a confondu le frein et l'accélérateur. Le portail du voisin n'existe plus. Le voisin non plus ne te parle plus.`, 'b']; }
      r.drive = 1; r.rel = clamp(r.rel + 6); return [pick([`Tu as crié « FREINE » 40 fois. Mais ${r.first} sait conduire. Tu as pris dix ans.`, `${r.first} a calé 12 fois dans une côte. Les gens klaxonnaient. Mais à la fin, ça roule.`]), 'g'];
    } });
  }
  if (r.type === 'gkid' && r.age <= 14) L.push({ n: 'Garder tes petits-enfants', d: 'Gâteau ou relou, à toi de voir', run: () => {
    if (tag('garde')) return ['Tu les as déjà gardés cette année. Tu as encore mal au dos.', 'x'];
    queue('r2_gkid', { rid: r.id }); return ['', 'q'];
  } });
  return base.concat(L);
}
relActions = (orig => r => r2RelActs(r, orig(r)))(relActions);

/* ================= Couple : scènes à choix ================= */
ev({ id: 'r2_vac', title: 'Vacances en amoureux',
  t: (s, c) => { const r = r2Find(c.rid); return r ? (yearNow() >= 1950 ? `Premier jour de vacances avec ${r.first}. L'hôtel ne ressemble pas du tout aux photos, il pleut, et ${ag(r, 'il', 'elle')} a déjà un coup de soleil.` : `Le voyage avec ${r.first} commence mal : la diligence est en retard, l'auberge est pleine, et il pleut.`) : 'Les vacances.'; },
  c: [
    ['En rire et profiter quand même', (s, c) => { const r = r2Find(c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + 10); fx({ happy: 10 }); return [`Vous avez joué aux cartes dans la chambre, mangé n'importe quoi et ri comme des idiots. Les meilleures vacances, et pas à cause du lieu.`, 'g']; }],
    ['Te plaindre à l\'accueil', (s, c) => { const r = r2Find(c.rid); if (chance(.5)) { fx({ happy: 6 }); if (r) r.rel = clamp(r.rel + 4); return ['Tu as tellement râlé qu\'on vous a surclassés. Suite avec vue. Tu es une légende.', 'g']; } fx({ happy: -4 }); if (r) r.rel = clamp(r.rel - 5); return [`Tu as passé la semaine à râler. ${r ? r.first : 'Ton amour'} a passé la semaine à avoir honte de toi.`, 'b']; }],
    ['Rentrer plus tôt', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel - 8); fx({ happy: -5 }); return ['Retour au bout de deux jours. Vous ne vous parlez pas de tout le trajet.', 'b']; }]
  ] });

ev({ id: 'r2_therapie', title: 'Thérapie de couple',
  t: (s, c) => { const r = r2Find(c.rid); return r ? `Dans le cabinet de la thérapeute, ${r.first} sort un carnet. Une liste. De tous tes défauts. Recto verso. « Je commence ? »` : 'La thérapie.'; },
  c: [
    ['Écouter sans te défendre', (s, c) => { const r = r2Find(c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + 14); fx({ happy: 4 }); return ['Quarante minutes à écouter. Ça pique. Mais en sortant, vous vous tenez la main pour la première fois depuis des mois.', 'g']; }],
    ['Sortir ta propre liste', (s, c) => { const r = r2Find(c.rid); if (chance(.4)) { if (r) r.rel = clamp(r.rel + 6); fx({ happy: 3 }); return ['Vous avez tout déballé. Tout. La thérapeute a pris des notes fébriles. Étrangement, ça vous a fait du bien.', 'n']; } if (r) r.rel = clamp(r.rel - 10); fx({ happy: -6 }); return ['Ta liste était plus longue. Ce n\'était pas une victoire. La thérapeute a soupiré : « On se revoit la semaine prochaine. »', 'b']; }],
    ['Partir en claquant la porte', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel - 15); fx({ happy: -4 }); return ['Tu as claqué la porte. Elle s\'est rouverte toute seule. Tu as dû la reclaquer. Moins impressionnant.', 'b']; }]
  ] });

/* L'enterrement de vie de garçon/fille, juste avant le mariage */
queue = (orig => (id, ctx) => {
  if (id === 'fam_wed' && ctx && !ctx.evg && yearNow() >= 1950 && S.p.age >= 18) return orig('r2_evg', Object.assign({}, ctx, { evg: 1 }));
  return orig(id, ctx);
})(queue);
ev({ id: 'r2_evg', title: 'L\'enterrement de vie',
  t: (s, c) => { const r = r2Find(c.rid); return G(`Avant le grand jour, tes potes t'organisent ton enterrement de vie de garçon. Ils t'ont acheté un déguisement. Tu as peur.`, `Avant le grand jour, tes potes t'organisent ton enterrement de vie de jeune fille. Elles t'ont acheté un déguisement. Tu as peur.`); },
  c: [
    ['Soirée tranquille, resto et bowling', (s, c) => { fx({ happy: 6 }); queue('fam_wed', c); return ['Soirée sage. Tes potes sont un peu déçus. Toi, tu te réveilles frais pour la suite.', 'g']; }],
    ['Tout donner, déguisement compris', (s, c) => { fx({ happy: 10, health: -4 }); queue('fam_wed', c); if (chance(.3)) { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel - 8); return [G('Tu t\'es réveillé sur un rond-point en costume de poussin, avec un sourcil en moins. Les photos sont partout. Ta future belle-famille les a vues.', 'Tu t\'es réveillée sur un rond-point en costume de poussin, avec un sourcil en moins. Les photos sont partout. Ta future belle-famille les a vues.'), 'b']; } return ['Karaoké, déguisement, tour en limousine et défis débiles. Tu ne te souviens pas de la fin, et c\'est sûrement mieux comme ça.', 'g']; }],
    ['Week-end à l\'étranger', (s, c) => { if (S.p.money < r2Cost(700)) { fx({ happy: 4 }); queue('fam_wed', c); return ['Pas les moyens de partir. Vous avez fait la fête dans le salon d\'un pote, avec des drapeaux étrangers au mur. Ça compte.', 'n']; } fx({ money: -r2Cost(700), happy: 12, health: -3 }); queue('fam_wed', c); return [pick(['Un week-end à Prague. Tu as perdu ton passeport, puis ton téléphone, puis ta dignité. Retrouvé : le passeport.', 'Un week-end à Barcelone. Vous avez raté le vol retour. Tu as failli rater ton propre mariage.']), 'g']; }]
  ] });

/* La noce qui part en vrille */
famWed = (orig => (c, k) => { const r = orig(c, k); if ((k === 'grand' || k === 'petit') && chance(.5)) queue('r2_noce', { rid: c.rid }); return r; })(famWed);
ev({ id: 'r2_noce', title: 'Pendant la noce',
  init: () => ({ k: pick(['ex', 'tonton', 'pluie']) }),
  t: (s, c) => { c.k = c.k || pick(['ex', 'tonton', 'pluie']); return c.k === 'ex' ? 'En pleine soirée de mariage, quelqu\'un s\'empare du micro : c\'est ton ex. Sans invitation. « J\'ai quelques mots à dire sur les mariés… »' : c.k === 'tonton' ? 'Ton oncle a beaucoup bu. Il monte sur une table, torse nu, et commence à raconter des souvenirs de ton enfance. Les pires.' : 'Un orage éclate au-dessus de la noce. Le barnum s\'envole, la pièce montée est trempée, la mariée a les pieds dans la boue.'; },
  c: [
    ['Prendre les choses en main', (s, c) => { if (chance(.55)) { fx({ happy: 8 }); return [c.k === 'pluie' ? 'Tu as lancé une bataille de boue générale. Les photos sont les plus belles de l\'histoire de la famille.' : 'Tu as récupéré le micro avec classe et lancé un slow. Tout le monde a oublié l\'incident. Presque.', 'g']; } fx({ happy: -6 }); const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel - 5); return ['Tu as voulu gérer, tu as glissé, et tu as fini dans la fontaine à champagne. La vidéo existe.', 'b']; }],
    ['Laisser faire et rire', (s, c) => { fx({ happy: 6 }); return [c.k === 'tonton' ? 'Ton oncle a fini son discours en pleurant de joie. Toute la salle l\'a applaudi. Tu es rouge, mais tu ris.' : c.k === 'ex' ? 'Ton ex a fait un discours… plutôt gentil, en fait. Puis ton ex a dansé avec ta grand-mère. Bizarre, mais ça passe.' : 'Vous avez dansé sous la pluie. Le DJ a mis « Singing in the Rain ». C\'était parfait.', 'g']; }]
  ] });

/* ---------- Liaison : se faire griller ---------- */
function r2Year() {
  const p = S.p; if (!p || S.dead) return; const L = p.flags.liaison;
  if (L) { const r = r2Find(L.rid); if (!r || (r.type !== 'lover' && r.type !== 'spouse')) { p.flags.liaison = null; return; } if (chance(.3)) { queue('r2_grille', { rid: L.rid, n: L.n }); p.flags.liaison = null; } }
}
crimeYear = (orig => () => { orig(); r2Year(); })(crimeYear);
ev({ id: 'r2_grille', title: 'La vérité éclate',
  t: (s, c) => { const r = r2Find(c.rid); return r ? `${r.first} pose ${famPhone()} sur la table. Dessus, les messages de ${c.n}. Silence. « Tu m'expliques ? »` : 'La vérité éclate.'; },
  c: [
    ['Tout avouer et demander pardon', (s, c) => { const r = r2Find(c.rid); if (!r) return ['Bon.', 'n']; if (chance(r.rel / 130)) { r.rel = clamp(r.rel - 25); fx({ happy: -8 }); return [`${r.first} a pleuré toute la nuit. Le matin, ${ag(r, 'il', 'elle')} t'a dit : « On essaie. Mais c'est la dernière fois. »`, 'n']; } r.type = 'ex'; r.rel = clamp(r.rel - 45); fx({ happy: -15 }); return [`${r.first} a fait tes valises pendant que tu parlais. C'est fini.`, 'b']; }],
    ['Nier en bloc', (s, c) => { const r = r2Find(c.rid); if (!r) return ['Bon.', 'n']; if (chance(.2)) { r.rel = clamp(r.rel - 10); return ['« C\'est un collègue qui m\'écrit pour le travail. » Contre toute logique, ça passe. Pour l\'instant.', 'n']; } r.type = 'ex'; r.rel = clamp(r.rel - 55); fx({ happy: -15 }); return [`Tu as nié devant les preuves. ${r.first} a jeté ton téléphone par la fenêtre, puis tes affaires. C'est fini.`, 'b']; }]
  ] });
ev({ id: 'ch_liaison', title: 'Le passé revient',
  t: (s, c) => { const r = r2Find(c.rid); return r && (r.type === 'lover' || r.type === 'spouse') ? `Des années plus tard, ${r.first} tombe sur un vieux message de ${c.n}. Ta liaison, celle que tu croyais enterrée.` : `Tu croises ${c.n} par hasard. Votre ancienne liaison te revient en pleine figure. Heureusement, plus personne n'est là pour s'en soucier.`; },
  c: [
    ['Tout expliquer', (s, c) => { const r = r2Find(c.rid); if (!r || (r.type !== 'lover' && r.type !== 'spouse')) { fx({ happy: -2 }); return ['Tu souris tristement. C\'est loin, tout ça.', 'n']; } if (chance(.5)) { r.rel = clamp(r.rel - 20); fx({ happy: -6 }); return [ag(r, `« C'était il y a longtemps. » ${r.first} a mis des semaines à te reparler. Mais il est resté.`, `« C'était il y a longtemps. » ${r.first} a mis des semaines à te reparler. Mais elle est restée.`), 'n']; } r.type = 'ex'; r.rel = clamp(r.rel - 40); fx({ happy: -12 }); return ['Le passé t\'a rattrapé·e. C\'est fini.', 'b']; }]
  ] });

/* ---------- Couple : événements qui tombent tout seuls ---------- */
ev({ id: 'r2_bellemere', a: [22, 70], w: 1, if: () => !!rels('spouse')[0] && rels('inlaw').some(x => x.age >= 50), title: 'La belle-mère s\'installe',
  init: () => ({ n: (rels('inlaw').filter(x => x.age >= 50)[0] || { first: 'Ta belle-mère' }).first }),
  t: (s, c) => `${c.n} débarque « pour quelques jours » avec trois valises et sa machine à pain. Ça fait deux mois. Elle a réorganisé ta cuisine et critique ta façon de plier le linge.`,
  c: [
    ['Prendre ton mal en patience', () => { const sp = rels('spouse')[0]; if (sp) sp.rel = clamp(sp.rel + 6); fx({ happy: -6 }); return ['Tu as souri, beaucoup. Tu as aussi passé beaucoup de temps aux toilettes, seul endroit tranquille. Elle repart au bout de six mois.', 'n']; }],
    ['Poser un ultimatum', () => { const sp = rels('spouse')[0]; if (chance(.5)) { if (sp) sp.rel = clamp(sp.rel - 4); fx({ happy: 6 }); return ['« C\'est elle ou moi. » Elle est partie le lendemain. Ton couple a survécu. De justesse.', 'g']; } if (sp) sp.rel = clamp(sp.rel - 15); fx({ happy: -6 }); return ['« C\'est elle ou moi. » Il y a eu un long silence. Tu as dormi sur le canapé pendant une semaine.', 'b']; }]
  ] });
ev({ id: 'r2_routine', a: [25, 75], w: 1, if: () => { const r = partner(); return !!r && r.yrs >= 6 && r.rel < 75; }, title: 'La routine',
  init: () => ({ rid: partner().id }),
  t: (s, c) => { const r = r2Find(c.rid); return r ? `Soirée type avec ${r.first} : chacun sur son ${yearNow() >= 2005 ? 'téléphone' : yearNow() >= 1960 ? 'côté du canapé, devant la télé' : 'fauteuil, devant le feu'}. Vous ne vous êtes pas vraiment parlé depuis… mardi ? Le mardi d'il y a trois semaines.` : 'La routine.'; },
  c: [
    ['Organiser une soirée surprise', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel + 10); fx({ happy: 6 }); return ['Bougies, plat préféré, vieilles photos. Vous avez parlé jusqu\'à 2 h du matin, comme au début.', 'g']; }],
    ['Laisser couler', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel - 6); return ['Rien ne change. C\'est confortable. C\'est aussi un peu triste.', 'n']; }]
  ] });
ev({ id: 'r2_secret', a: [22, 70], w: 1, once: true, if: () => !!partner(), title: 'Le secret',
  init: () => ({ rid: partner().id, k: pick(['dette', 'mariage', 'jumeau']) }),
  t: (s, c) => { const r = r2Find(c.rid); if (!r) return 'Un secret.'; return c.k === 'dette' ? `Une lettre arrive pour ${r.first} : une dette de ${fmt(r2Cost(8000))}. ${ag(r, 'Il', 'Elle')} t'avait juré n'avoir aucune dette.` : c.k === 'mariage' ? `En rangeant, tu trouves un vieux certificat de mariage. Celui de ${r.first}, avec quelqu'un d'autre. ${ag(r, 'Il', 'Elle')} ne t'en a jamais parlé.` : ag(r, `${r.first} t'avoue un secret : il a un frère jumeau à qui il ne parle plus depuis vingt ans.`, `${r.first} t'avoue un secret : elle a une sœur jumelle à qui elle ne parle plus depuis vingt ans.`); },
  c: [
    ['Pardonner et en parler', (s, c) => { const r = r2Find(c.rid); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + 6); if (c.k === 'dette') fx({ money: -Math.round(r2Cost(8000) / 2) }); fx({ happy: 2 }); return [c.k === 'dette' ? 'Vous avez remboursé la moitié ensemble. Ton compte pleure, mais ton couple est plus solide.' : c.k === 'jumeau' ? 'Tu as organisé les retrouvailles. Ils se sont jetés dans les bras l\'un de l\'autre. Tu as maintenant une belle-famille en double.' : 'C\'était un mariage de jeunesse, annulé au bout de trois mois. Vous en rigolez maintenant.', 'g']; }],
    ['Faire une crise', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel - 15); fx({ happy: -5 }); return ['Tu as crié. Beaucoup. Tu as aussi ressorti des choses de 2009 qui n\'avaient rien à voir.', 'b']; }]
  ] });

/* ================= Enfants : scènes et événements ================= */
ev({ id: 'r2_gkid', title: 'Les petits-enfants',
  t: (s, c) => { const r = r2Find(c.rid); return r ? `Ton enfant te dépose ${r.first} pour le week-end avec une liste : pas de sucre, pas d'écrans, couché à 20 h.` : 'Les petits-enfants.'; },
  c: [
    ['Tout autoriser (papy/mamie gâteau)', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel + 12); fx({ happy: 8 }); rels('kid').forEach(k => k.rel = clamp(k.rel - 3)); return [r ? G(`Bonbons, dessins animés et couché à minuit. ${r.first} te trouve génial. Ses parents, beaucoup moins.`, `Bonbons, dessins animés et couché à minuit. ${r.first} te trouve géniale. Ses parents, beaucoup moins.`) : 'Bonbons et dessins animés.', 'g']; }],
    ['Respecter la liste à la lettre', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel - 3); rels('kid').forEach(k => k.rel = clamp(k.rel + 4)); fx({ happy: 2 }); return [r ? `${r.first} t'a dit « t'es pas drôle ». Mais ses parents t'ont dit merci trois fois.` : 'Week-end sage.', 'n']; }],
    ['Lui apprendre tes vieux trucs', (s, c) => { const r = r2Find(c.rid); if (r) r.rel = clamp(r.rel + 8); fx({ happy: 6 }); return [r ? pick([`Tu as appris à ${r.first} à jouer aux cartes, et à tricher. Ses parents ne savent pas si c'est une bonne chose.`, `Tu as appris à ${r.first} à siffler avec deux doigts. Ses parents ne savent pas si c'est une bonne chose.`, `Tu as appris à ${r.first} tes chansons de jeunesse. Ses parents ne savent pas si c'est une bonne chose.`]) : 'Transmission réussie.', 'g']; }]
  ] });

const r2KidEv = (o, filt) => ev(Object.assign({ w: 1, if: () => !!r2Pick(filt()), init: () => ({ kid: (r2Pick(filt()) || {}).id }) }, o));

r2KidEv({ id: 'r2_convoc', a: [24, 65], from: 1880, title: 'Convocation à l\'école',
  t: (s, c) => { const k = r2Find(c.kid); return k ? `Le directeur te convoque à cause de ${k.first}. ${pick([`${ag(k, 'Il', 'Elle')} a vendu des réponses du contrôle à toute la classe.`, `${ag(k, 'Il', 'Elle')} a mis du poil à gratter dans la blouse du prof de musique.`, `${ag(k, 'Il', 'Elle')} a organisé une grève de la cantine. Avec des banderoles.`])}` : 'Convocation.'; },
  c: [
    ['Défendre ton enfant', (s, c) => { const k = r2Find(c.kid); if (!k) return ['Bon.', 'n']; k.rel = clamp(k.rel + 8); r2Dev(k, { disc: -4 }); return [`Tu as tenu tête au directeur. ${k.first} t'admire. Le directeur, beaucoup moins.`, 'n']; }],
    ['Punir sévèrement', (s, c) => { const k = r2Find(c.kid); if (!k) return ['Bon.', 'n']; k.rel = clamp(k.rel - 6); r2Dev(k, { disc: 6 }); return [`Un mois sans sorties. ${k.first} boude, mais n'a plus jamais recommencé. Enfin, pas devant toi.`, 'n']; }],
    ['En rire en cachette', (s, c) => { const k = r2Find(c.kid); if (!k) return ['Bon.', 'n']; fx({ happy: 4 }); k.rel = clamp(k.rel + 4); return ['Tu as fait la tête devant le directeur. Dans la voiture, tu as éclaté de rire. Tu es secrètement fier·ère.', 'g']; }]
  ] }, () => r2Kids(6, 16));

r2KidEv({ id: 'r2_betise', a: [20, 60], title: 'La grosse bêtise',
  t: (s, c) => { const k = r2Find(c.kid); return k ? `${k.first} a ${pick([yearNow() >= 1950 ? 'dessiné au feutre indélébile sur tout le mur du salon' : 'dessiné au charbon sur tout le mur de la pièce', 'coupé les moustaches du chat', 'coupé sa propre frange avec les ciseaux de cuisine', 'caché tes clés dans le pot de fleurs, et ne se souvient plus lequel'])}. ${ag(k, 'Il', 'Elle')} te regarde avec ses grands yeux innocents.` : 'Une bêtise.'; },
  c: [
    ['Craquer devant ses grands yeux', (s, c) => { const k = r2Find(c.kid); if (k) { k.rel = clamp(k.rel + 5); r2Dev(k, { disc: -3, happy: 3 }); } fx({ happy: 2 }); return ['Tu as craqué. Tu as même pris une photo pour l\'album. Ça recommencera.', 'n']; }],
    ['Lui faire réparer', (s, c) => { const k = r2Find(c.kid); if (k) r2Dev(k, { disc: 5 }); fx({ happy: -1 }); return ['Une après-midi à frotter et ranger ensemble. Leçon retenue. Pour cette fois.', 'g']; }]
  ] }, () => r2Kids(3, 9));

r2KidEv({ id: 'r2_cuite', a: [30, 70], title: 'Première cuite',
  t: (s, c) => { const k = r2Find(c.kid); return k ? `2 h du matin. ${k.first} rentre de soirée en marchant de travers, chante faux et vomit dans tes chaussures. Première cuite.` : 'Première cuite.'; },
  c: [
    ['Coucher ton ado et en parler demain', (s, c) => { const k = r2Find(c.kid); if (k) { k.rel = clamp(k.rel + 8); r2Dev(k, { disc: 3 }); } return ['Le lendemain, un grand verre d\'eau et une vraie discussion. Et une photo de la scène, pour le mariage.', 'g']; }],
    ['L\'engueuler tout de suite', (s, c) => { const k = r2Find(c.kid); if (k) { k.rel = clamp(k.rel - 8); r2Dev(k, { disc: 2, happy: -3 }); } return ['Tu as crié. Ça n\'a servi à rien : le lendemain, ton ado ne se souvient de rien. Toi, si.', 'n']; }],
    ['Lui faire une soupe et rigoler', (s, c) => { const k = r2Find(c.kid); if (k) { k.rel = clamp(k.rel + 10); r2Dev(k, { disc: -3 }); } fx({ happy: 3 }); return ['Tu lui as raconté ta propre première cuite. Vous avez ri jusqu\'à 4 h. Tu es le parent cool. Peut-être trop.', 'n']; }]
  ] }, () => r2Kids(14, 17));

r2KidEv({ id: 'r2_fugue', a: [28, 70], title: 'La fugue',
  t: (s, c) => { const k = r2Find(c.kid); return k ? `La chambre de ${k.first} est vide. Un mot sur le lit : « Je pars. Vous comprenez rien. » Son vélo a disparu aussi.` : 'La fugue.'; },
  c: [
    ['Tout lâcher pour partir à sa recherche', (s, c) => { const k = r2Find(c.kid); if (!k) return ['Bon.', 'n']; k.rel = clamp(k.rel + 12); fx({ happy: -2 }); return [ag(k, `Tu as retrouvé ${k.first} assis au bord du canal, à quinze minutes de la maison. Vous avez parlé longtemps. Vraiment parlé.`, `Tu as retrouvé ${k.first} assise au bord du canal, à quinze minutes de la maison. Vous avez parlé longtemps. Vraiment parlé.`), 'g']; }],
    ['Attendre son retour', (s, c) => { const k = r2Find(c.kid); if (!k) return ['Bon.', 'n']; k.rel = clamp(k.rel - 10); r2Dev(k, { happy: -4 }); fx({ happy: -6 }); return [ag(k, `${k.first} est rentré le lendemain soir, affamé. Personne n'en a parlé. Le silence a duré des semaines.`, `${k.first} est rentrée le lendemain soir, affamée. Personne n'en a parlé. Le silence a duré des semaines.`), 'b']; }]
  ] }, () => r2Kids(13, 17, k => k.rel < 55));

r2KidEv({ id: 'r2_ramene', a: [32, 75], title: 'Les présentations',
  init: () => { const k = r2Pick(r2Kids(16, 26)); return { kid: k && k.id, n: npc(null, 17, 28).first, look: pick(['punk', 'gendre', 'vieux', 'riche']) }; },
  t: (s, c) => { const k = r2Find(c.kid); if (!k) return 'Une présentation.'; const w = { punk: 'crête verte, trois piercings dans le nez et un chien qui s\'appelle Anarchie', gendre: 'cravate, poignée de main ferme et un bouquet de fleurs pour toi. Trop parfait. Suspect', vieux: `${rnd(15, 25)} ans de plus que ${k.first}, et une passion pour les mots croisés`, riche: 'une voiture de sport garée devant chez toi et une montre qui vaut ta maison' }[c.look]; return `${k.first} ramène quelqu'un à dîner pour la première fois : ${c.n}. ${w}.`; },
  c: [
    ['Accueillir à bras ouverts', (s, c) => { const k = r2Find(c.kid); if (k) k.rel = clamp(k.rel + 10); fx({ happy: 4 }); return [`Tu as sorti l'album photo de ${k ? k.first : 'ton enfant'} bébé, tout nu dans le bain. Tout le monde a ri. Sauf ${k ? k.first : 'ton enfant'}.`, 'g']; }],
    ['Faire passer un interrogatoire', (s, c) => { const k = r2Find(c.kid); if (k) k.rel = clamp(k.rel - 8); return [`Métier, salaire, intentions, casier judiciaire. ${c.n} a quitté la table en sueur. ${k ? k.first : 'Ton enfant'} ne te parle plus pendant une semaine.`, 'n']; }]
  ] }, () => r2Kids(16, 26));

r2KidEv({ id: 'r2_sous', a: [40, 85], from: 1900, title: 'Un petit service',
  t: (s, c) => { const k = r2Find(c.kid); return k ? `${k.first} t'appelle. Ça commence par « Ça va ? Ça fait longtemps ! ». Ça finit par une demande de ${fmt(r2Cost(3000))} « pour un projet ». Le projet n'est pas très clair.` : 'Un service.'; },
  c: [
    ['Donner l\'argent', (s, c) => { const k = r2Find(c.kid); const m = r2Cost(3000); if (S.p.money < m) return ['Tu n\'as pas cette somme. Tu as donné ce que tu pouvais et un sermon gratuit.', 'n']; fx({ money: -m }); if (k) k.rel = clamp(k.rel + 8); return [chance(.4) ? 'Le projet était un food truck. Il marche ! Tu as droit à des burgers gratuits à vie.' : 'Tu ne reverras jamais cet argent. Mais tu reçois une carte postale de Bali.', 'n']; }],
    ['Refuser', (s, c) => { const k = r2Find(c.kid); if (k) k.rel = clamp(k.rel - 8); return [`« Ok, pas de souci. » Il y avait un souci. ${k ? k.first : 'Ton enfant'} t'appelle moins souvent maintenant.`, 'n']; }],
    ['Prêter avec un contrat signé', (s, c) => { const k = r2Find(c.kid); const m = r2Cost(3000); if (S.p.money < m) return ['Tu n\'as pas cette somme.', 'x']; fx({ money: -m }); if (k) k.rel = clamp(k.rel - 2); if (chance(.6)) { fx({ money: m }); return ['Contrat, intérêts à 0 %, échéancier. Tu as été remboursé·e jusqu\'au dernier centime. Ton enfant a pris ça très au sérieux.', 'g']; } return ['Tu as un très beau contrat signé. Et zéro remboursement. Tu l\'as encadré.', 'b']; }]
  ] }, () => r2Kids(20, 50));

r2KidEv({ id: 'r2_depart', a: [36, 75], title: 'Le départ de la maison',
  init: () => { const k = r2Pick(r2Kids(18, 24, k => k.path && k.path !== 'tanguy' && !k.r2dep)); if (k) k.r2dep = 1; return { kid: k && k.id }; },
  t: (s, c) => { const k = r2Find(c.kid); return k ? `${k.first} fait ses cartons. ${yearNow() >= 1960 ? 'Ton ancienne voiture est chargée jusqu\'au toit' : 'La charrette est chargée'}, la chambre est vide. Ça y est, ${ag(k, 'il', 'elle')} part.` : 'Un départ.'; },
  c: [
    ['Pleurer en cachette', (s, c) => { const k = r2Find(c.kid); if (k) k.rel = clamp(k.rel + 6); fx({ happy: -3 }); return ['Tu as dit « Enfin tranquille ! » avec un grand sourire. Puis tu as pleuré une heure dans la chambre vide.', 'n']; }],
    ['Transformer sa chambre le jour même', (s, c) => { const k = r2Find(c.kid); if (k) k.rel = clamp(k.rel - 4); fx({ happy: 8 }); return [`${yearNow() >= 1980 ? 'Salle de sport, bureau, dressing' : 'Atelier, réserve à jambons'} : la chambre a été transformée avant même que la voiture soit au coin de la rue.`, 'g']; }]
  ] }, () => r2Kids(18, 24, k => k.path && k.path !== 'tanguy' && !k.r2dep));
