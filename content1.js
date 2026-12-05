/* ===== GALÈRE v3 — animaux et relations, selon l'époque ===== */
/* [espèce, prix, apparition, disparition] */
const PETS = [
  ['Louveteau apprivoisé', 0, -40000, -3001], ['Chien', 150, -15000], ['Chat', 80, -2000], ['Corbeau apprivoisé', 5, -40000, 1900], ['Furet', 120, -300],
  ['Faucon de chasse', 2500, 500, 1800], ['Cochon d\'Inde', 40, 1600], ['Perroquet', 300, 1500], ['Petit singe en habit', 1500, 1650, 1900], ['Poisson rouge', 5, 1750],
  ['Canari', 40, 1650], ['Hamster', 30, 1950], ['Lapin nain', 40, 1960], ['Serpent', 200, 1980], ['Chien-robot', 2500, 2035], ['Mammouth nain cloné', 90000, 2060]
];
const PET_NAMES = ['Croquette', 'Michel', 'Kiki', 'Pépito', 'Saucisse', 'Brioche', 'Tonton', 'Nugget', 'Zizou', 'Patate', 'Gérard', 'Paillette'];
const OLD_PET_NAMES = { prehist: ['Croc', 'Grogne', 'Flair', 'Patte-Noire', 'Hurle-Lune'], antiq: ['Argos', 'Cerbère', 'Lupus', 'Ferox', 'Catula'], moyen: ['Brifaut', 'Miraud', 'Tristan', 'Mouflard', 'Isengrin'], ancien: ['Mirza', 'Azor', 'Bijou', 'Fanfan', 'Pompon'], xix: ['Médor', 'Azor', 'Minette', 'Pataud', 'Mistigri'] };
const petName = () => pick(OLD_PET_NAMES[eraBucket()] || PET_NAMES);

/* ---------- Relations ---------- */
const divorceOk = (y = yearNow()) => y < 476 || (y >= 1792 && y <= 1816) || y >= 1884;
const marryOk = (r, y = yearNow()) => r.gender !== S.p.gender || (S.p.country === 'FR' ? y >= 2013 : y >= 2010);
/* Stats cachées d'un enfant, façonnées par les choix de parentalité. Neutres (50) par défaut, elles influencent ses propres stats de départ le jour où on le/la joue (continueAs). */
function kidDev(r) { return r.dev || (r.dev = { happy: 50, health: 50, smarts: 50, disc: 50 }); }
function relActions(r) {
  const p = S.p, L = [], y = yearNow();
  const tag = k => lim('r' + r.id + k, 1);
  if (!r.alive) {
    L.push({ n: y < -3000 ? 'Déposer des fleurs sur son tumulus' : 'Aller sur sa tombe', run: () => { if (tag('t')) return ['Tu y es déjà allé·e récemment.', 'x']; fx({ happy: 3 }); return [`Tu as déposé des fleurs pour ${r.first}. ${y >= 1850 ? 'Les pigeons aussi ont déposé quelque chose.' : 'Un corbeau t\'a regardé·e faire, l\'air entendu.'}`, 'n']; } });
    return L;
  }
  if (r.type === 'pet') {
    L.push({ n: 'Câlin', run: () => { if (tag('c')) return [`${r.first} en a assez de toi pour l'instant.`, 'x']; fx({ happy: 5 }); r.rel = clamp(r.rel + 5); return [`${r.first} a ronronné, ou un truc du genre.`, 'g']; } });
    L.push({ n: 'Jouer avec lui', run: () => { if (tag('j')) return [`${r.first} a besoin d'une sieste avant de rejouer.`, 'x']; fx({ happy: 4 }); r.rel = clamp(r.rel + 4); return [pick(y < -3000 ? [`Vous avez couru après un bâton jusqu'à l'épuisement. Enfin, surtout toi.`, `${r.first} t'a rapporté un os à moitié rongé, fier comme un roi.`] : [`Partie de balle interminable. ${r.first} ne se lasse jamais, toi si.`, `${r.first} a chassé un rayon de lumière pendant dix bonnes minutes. Fascinant.`, `Vous avez joué à cache-cache. ${r.first} triche en regardant.`]), 'g']; } });
    L.push({ n: y < 1850 ? 'Faire venir le rebouteux pour animaux' : 'L\'emmener chez le vétérinaire', run: () => {
      if (tag('v')) return [`${r.first} n'a besoin de rien de plus pour l'instant.`, 'x'];
      const e = pay(y < 1850 ? 20 : 90); if (e) return [e, 'x'];
      fx({ happy: 2 }); r.rel = clamp(r.rel + 6);
      return [pick([`Visite de routine. ${r.first} déteste chaque seconde, mais va bien.`, `On t'assure que ${r.first} est en pleine forme. Il ou elle n'a pas l'air convaincu·e.`]), 'g'];
    } });
    L.push({ n: y < -3000 ? 'Lui apprendre à chasser' : y < 1900 ? 'Le dresser' : 'Lui apprendre un tour', run: () => {
      if (tag('t')) return [`${r.first} a besoin de digérer la dernière leçon.`, 'x'];
      const ok = chance(.55);
      fx({ happy: ok ? 5 : 1 }); r.rel = clamp(r.rel + (ok ? 6 : 1));
      return [ok ? pick([`${r.first} a enfin compris. Tu es ${G('fier', 'fière')} comme un paon.`, `Succès ! ${r.first} obéit, au moins cette fois-ci.`]) : pick([`${r.first} s'en fiche complètement et regarde ailleurs.`, `Échec total. ${r.first} a décidé que ce n'était pas pour lui ou elle.`]), ok ? 'g' : 'n'];
    } });
    L.push({ n: 'L\'abandonner', danger: 1, run: () => { r.alive = false; r.type = 'gone'; fx({ happy: -10 }); return [`Tu as laissé ${r.first} ${y >= 1960 ? 'sur une aire d\'autoroute' : 'au fond des bois'}. Monstre.`, 'b']; } });
    return L;
  }
  L.push({ n: 'Passer du temps ensemble', run: () => {
    if (tag('t')) return [`${r.first} a besoin d'air. Lâche-l${ag(r, 'e', 'a')} un peu.`, 'x'];
    r.rel = clamp(r.rel + rnd(4, 12)); fx({ happy: rnd(2, 5) });
    return [pick(y < -3000 ? [`Vous avez épouillé ${r.first} au soleil. Un grand moment de complicité.`, `Tu as appris à ${r.first} à imiter le cri du renne. Fou rire général.`, `Vous avez partagé une cuisse de mammouth autour du feu, en silence, ce qui est déjà beaucoup.`, `${r.first} t'a montré sa nouvelle technique pour tailler le silex. Pas concluant, mais touchant.`, `Vous avez observé les étoiles en vous demandant à quoi elles servent. Débat sans conclusion.`, `Tu as aidé ${r.first} à traquer une trace de bison. Vous vous êtes perdus, mais ensemble.`]
      : y < 1900 ? [`Longue promenade avec ${r.first}. Vous avez critiqué tous les voisins.`, `Veillée au coin du feu avec ${r.first}. Vous avez mangé des châtaignes jusqu'à minuit.`, `${r.first} t'a raconté sa vie pendant 3 heures. Tu as hoché la tête.`, `Vous avez joué aux cartes avec ${r.first}, en trichant tous les deux sans l'avouer.`, `${r.first} t'a appris une vieille comptine que tu oublieras dès demain.`, `Vous avez partagé un repas frugal avec ${r.first} en parlant du temps qu'il fait, longuement.`, `${r.first} t'a fait réciter des prières, ou au moins semblant.`, `Vous avez marché jusqu'au bout du village et retour, sans but précis.`]
        : [`Vous avez regardé un film nul avec ${r.first}. Excellente soirée.`, `Balade avec ${r.first}. Vous avez critiqué tous les passants.`, `${r.first} t'a raconté sa vie pendant 3 heures. Tu as hoché la tête.`, `Vous avez fait un jeu de société avec ${r.first}. Ça a fini en dispute sur les règles.`, `${r.first} t'a montré 40 photos de son dernier voyage. Tu as dit « magnifique » 40 fois.`, `Vous avez cuisiné ensemble. Le résultat était discutable, le moment non.`, `${r.first} t'a demandé ton avis sur un truc, puis a fait l'inverse.`, `Vous avez binge-watché une série avec ${r.first} jusqu'à pas d'heure.`, `${r.first} t'a envoyé 15 mèmes d'affilée pendant que vous étiez assis·es côte à côte.`]), 'g'];
  } });
  if (y >= -3000) L.push({ n: `Lui offrir un cadeau (${fmt(50)})`, run: () => {
    if (p.money < 50) return ['Pas d\'argent pour un cadeau. Fais-lui un dessin.', 'x'];
    if (tag('g')) return ['Un cadeau à la fois, faut pas abuser.', 'x'];
    fx({ money: -50 });
    if (chance(.2)) { r.rel = clamp(r.rel - 5); return [`${r.first} a ouvert le cadeau et a dit « ah ». Juste « ah ».`, 'b']; }
    r.rel = clamp(r.rel + rnd(6, 15)); return [`${r.first} adore son cadeau. Ou fait très bien semblant.`, 'g'];
  } });
  else L.push({ n: 'Lui offrir un joli caillou', run: () => { if (tag('g')) return ['Un caillou à la fois.', 'x']; r.rel = clamp(r.rel + rnd(4, 10)); return [`${r.first} a rangé ton caillou avec ses trésors. C'est le plus beau de sa collection.`, 'g']; } });
  L.push({ n: 'Se clasher', run: () => {
    r.rel = clamp(r.rel - rnd(10, 25)); fx({ happy: rnd(-4, 4) });
    return [pick([`Tu as dit à ${r.first} que sa cuisine a le goût de ${y < 1800 ? 'bouillie de navets' : 'carton mouillé'}.`, `Tu as traité ${r.first} de « ${y < 1800 ? 'triple buse' : 'chaussette trouée'} ». Ça a piqué.`, `Engueulade monumentale avec ${r.first}. ${y < -3000 ? 'Tout le clan a écouté en rongeant des os.' : 'Les voisins ont pris des notes.'}`, `Tu as ressorti une vieille histoire que ${r.first} croyait oubliée. Mauvaise idée.`, `${r.first} t'a raccroché au nez, ou l'équivalent de l'époque.`, `Vous vous êtes disputés pour un prétexte ridicule qui cachait en fait autre chose.`, `Tu as dit à ${r.first} ce que tu penses vraiment. ${ag(r, 'Il', 'Elle')} aurait préféré ne pas savoir.`, `${r.first} t'a comparé à quelqu'un d'autre de la famille. Tu n'as pas digéré.`, `Vous vous êtes toisés en silence pendant un repas entier. Glacial.`]), 'b'];
  } });
  if (r.type === 'sib') {
    L.push({ n: 'Se remémorer l\'enfance', run: () => {
      if (tag('nost')) return ['Vous avez déjà ressassé le passé récemment.', 'x'];
      r.rel = clamp(r.rel + rnd(5, 12)); fx({ happy: 4 });
      return [pick(['Vous avez ressorti les vieilles photos de classe. Fou rire garanti.', 'Vous avez refait la liste de toutes vos bêtises d\'enfance.', 'Vous vous êtes chamaillés pour savoir qui était le chouchou. Débat sans fin, comme d\'habitude.']), 'g'];
    } });
    L.push({ n: 'Rivaliser', run: () => {
      if (tag('riv')) return ['Vous venez déjà de vous comparer. Laisse retomber.', 'x'];
      const win = chance(.5); r.rel = clamp(r.rel + (win ? -4 : 1)); fx({ happy: win ? 4 : -3 });
      return [win ? `Tu rappelles à ${r.first} que tu réussis mieux. ${ag(r, 'Il', 'Elle')} serre les dents.` : `${r.first} te rappelle qui a toujours été ${ag(r, 'le', 'la')} préféré${ag(r, '', 'e')}. Ça pique.`, win ? 'g' : 'b'];
    } });
  }
  if (r.type === 'gp') L.push({ n: 'Demander conseil', run: () => {
    if (tag('cons')) return [`${r.first} t'a déjà tout raconté la dernière fois.`, 'x'];
    fx({ happy: 5 }); r.rel = clamp(r.rel + rnd(4, 10));
    if (chance(.25)) { const m = rnd(1, 5) * [5, 20, 100, 800][p.wealth]; fx({ money: m }); return [`${r.first} te glisse ${fmt(m)} « pour que tu te fasses plaisir ». Ne le dis pas aux autres.`, 'g']; }
    return [pick([`${r.first} te raconte comment c'était « avant », en mieux évidemment.`, `${r.first} te donne un conseil que tu ne suivras jamais, mais ça fait plaisir de l'entendre.`, `${r.first} te montre un vieux carnet de recettes de famille.`]), 'g'];
  } });
  if (r.type === 'au') L.push({ n: 'Demander un coup de pouce', run: () => {
    if (tag('pouce')) return [`Tu as déjà demandé un service à ${r.first} récemment.`, 'x'];
    if (chance(r.rel / 160)) { const m = rnd(20, 200); fx({ money: m }); r.rel = clamp(r.rel - 2); return [`${r.first} te dépanne de ${fmt(m)}, « mais c'est la dernière fois ».`, 'g']; }
    r.rel = clamp(r.rel - 3); return [`${r.first} te sort une anecdote sans rapport et change de sujet.`, 'b'];
  } });
  if (r.type === 'cousin') L.push({ n: 'Faire une sortie ensemble', run: () => {
    if (tag('sortie')) return ['Vous venez déjà de sortir ensemble.', 'x'];
    r.rel = clamp(r.rel + rnd(5, 12)); fx({ happy: 4 });
    return [pick([`Sortie avec ${r.first}. Vous avez critiqué le reste de la famille, en toute discrétion.`, `Vous avez comparé vos vies. ${r.first} a un peu exagéré, comme toujours.`]), 'g'];
  } });
  if (r.type === 'inlaw') L.push({ n: 'Passer les fêtes ensemble', run: () => {
    if (tag('fetes')) return ['Vous venez déjà de vous voir pour les fêtes.', 'x'];
    const ok = chance(.6); r.rel = clamp(r.rel + (ok ? rnd(4, 10) : rnd(-10, -3))); fx({ happy: ok ? 3 : -4 });
    return [ok ? `Repas de fête avec ${r.first} : ça se passe plutôt bien, contre toute attente.` : `${r.first} a critiqué ta façon de ${pick(['cuisiner', 'élever tes enfants', 'tenir ta maison', 'gérer ton argent'])} devant toute la table.`, ok ? 'g' : 'b'];
  } });
  if (r.type === 'parent') L.push({ n: 'Demander de l\'argent', run: () => {
    if (tag('m')) return ['Tu as déjà tapé dans le porte-monnaie récemment.', 'x'];
    if (chance(r.rel / 130)) { const m = rnd(1, 10) * [10, 50, 300, 3000][p.wealth]; fx({ money: m }); r.rel = clamp(r.rel - 3); return [`${r.first} t'a donné ${fmt(m)} en soupirant.`, 'g']; }
    r.rel = clamp(r.rel - 5); return [`${r.first} a ri. Longtemps.`, 'b'];
  } });
  if (r.type === 'lover' || r.type === 'spouse') {
    const trip = y < -3000 ? null : y < 1850 ? ['Escapade à la campagne', 300] : y < 1960 ? ['Week-end au bord de la mer', 500] : ['Partir en week-end en amoureux', 600];
    if (trip) L.push({ n: `${trip[0]} (${fmt(trip[1])})`, run: () => {
      if (p.money < trip[1]) return ['Pas les moyens. Pique-nique dans un pré ?', 'x'];
      if (tag('w')) return ['Vous rentrez à peine de la dernière.', 'x'];
      fx({ money: -trip[1], happy: 8 }); r.rel = clamp(r.rel + rnd(8, 15));
      return [pick(y < 1850 ? [`Deux jours dans une auberge avec ${r.first}. Le lit grinçait, l'aubergiste aussi.`] : y < 1960 ? [`Deauville avec ${r.first} : maillots rayés, ombrelle et moules-frites.`] : [`Week-end à Venise avec ${r.first}. Les gondoles puaient, c'était parfait.`, `Week-end au spa avec ${r.first}. Vous avez dormi tout le temps.`]), 'g'];
    } });
    if (r.rel < 55) L.push({ n: y < 1900 ? 'Consulter le curé pour votre couple' : 'Thérapie de couple', run: () => {
      if (tag('therapy')) return ['Une séance par an suffit pour l\'instant.', 'x'];
      const c = Math.round(120 * C().cost); const e = pay(c); if (e) return [e, 'x'];
      if (chance(.45 + r.rel / 250)) { r.rel = clamp(r.rel + rnd(12, 25)); fx({ happy: 6 }); return [`${y < 1900 ? 'Le curé a su trouver les mots justes' : 'La thérapeute a fait des miracles'}. Toi et ${r.first} repartez la main dans la main.`, 'g']; }
      r.rel = clamp(r.rel - rnd(2, 8)); fx({ happy: -3 }); return [`Séance houleuse. ${r.first} a passé la moitié du temps ${y >= 2000 ? 'à regarder son téléphone' : 'à bouder dans le fauteuil'}.`, 'b'];
    } });
    L.push({ n: y < 1900 ? 'Avoir une liaison secrète' : 'Voir quelqu\'un en cachette', danger: 1, run: () => {
      if (tag('cheat')) return ['Une liaison à la fois, tu gères déjà assez de mensonges.', 'x'];
      fx({ happy: rnd(5, 10) });
      if (chance(.35 - luck() * .1)) {
        r.rel = clamp(r.rel - rnd(35, 60)); fx({ happy: -rnd(10, 20) });
        if (chance(.5)) { r.type = 'ex'; return [`${r.first} t'a surpris·e. ${ag(r, 'Il', 'Elle')} est parti${ag(r, '', 'e')} en claquant la porte.`, 'b']; }
        return [`${r.first} t'a surpris·e. ${ag(r, 'Il', 'Elle')} reste, mais ne te regarde plus pareil.`, 'b'];
      }
      return [pick(['Personne n\'a rien vu. Pour l\'instant.', 'Une aventure sans lendemain, et sans témoin. Tu dors mal cette nuit-là.', y < 1900 ? 'Le secret est bien gardé, pour le moment.' : 'Message supprimé juste à temps.']), 'n'];
    } });
  }
  if (r.type === 'lover') {
    if (marryOk(r)) L.push({ n: y < 1800 ? 'Demander sa main' : `Demander en mariage (bague ${fmt(1500)})`, run: () => {
      const c = y < 1800 ? 0 : 1500;
      if (p.money < c) return ['Pas de quoi payer la bague. Une bague en bonbon ?', 'x'];
      fx({ money: -c });
      if (chance(r.rel / 110 + (r.yrs > 1 ? .1 : -.2))) { r.type = 'spouse'; fx({ happy: 20 }); genInLaws(r); return [y < -3000 ? `${r.first} accepte. Le chaman vous unit autour du grand feu, devant tout le clan.` : y < 1800 ? `Ses parents ont dit oui ! Mariage à l'église avec ${r.first}, banquet de trois jours, tout le village est ivre.` : `${r.first} a dit OUI. Mariage à la salle des fêtes avec ${y >= 1980 ? 'DJ Gégé' : 'l\'accordéoniste du coin'}.`, 'big']; }
      fx({ happy: -15 }); r.rel = clamp(r.rel - 15); return [y < 1800 ? 'Ses parents t\'ont claqué la porte au nez. Pas assez de terres.' : `${r.first} a dit non. Devant tout le restaurant. Tu as gardé la bague.`, 'b'];
    } });
    else if (y >= 1999 && p.country === 'FR') L.push({ n: 'Se pacser', run: () => { r.type = 'spouse'; fx({ happy: 12 }); genInLaws(r); return [`PACS signé au tribunal d'instance avec ${r.first}. Pas de robe, mais un excellent restaurant.`, 'g']; } });
    L.push({ n: 'Rompre', danger: 1, run: () => { r.type = 'ex'; r.rel = clamp(r.rel - 30); fx({ happy: -5 }); return [y >= 2005 ? `Tu as largué ${r.first} par message vocal de 4 minutes.` : y >= 1880 ? `Tu as rompu avec ${r.first} par une lettre de trois lignes. Glacial.` : `Tu as rendu à ${r.first} son mouchoir brodé. Message reçu.`, 'b']; } });
  }
  if (r.type === 'spouse') {
    if (divorceOk()) L.push({ n: 'Divorcer', danger: 1, run: () => {
      r.type = 'ex'; r.rel = clamp(r.rel - 40); fx({ happy: -10 });
      if (p.money > 0) { const h = Math.round(p.money / 2); fx({ money: -h }); return [`Divorce prononcé. ${r.first} repart avec ${fmt(h)} et le chien.`, 'b']; }
      return ['Divorce prononcé. Vous étiez fauchés tous les deux, au moins c\'est simple.', 'b'];
    } });
    else L.push({ n: 'Faire annuler le mariage', danger: 1, run: () => {
      if (p.wealth < 2) return ['Le divorce n\'existe pas à ton époque, et l\'annulation, c\'est pour les rois. Tu es coincé·e.', 'x'];
      const c = Math.round(20000 * crimeScale()); if (p.money < c) return [`Il faut ${fmt(c)} pour convaincre l'évêché.`, 'x'];
      fx({ money: -c }); if (chance(.5)) { r.type = 'ex'; r.rel = clamp(r.rel - 40); return ['L\'Église reconnaît que ton mariage « n\'a jamais existé ». Il a pourtant duré des années.', 'n']; }
      return ['Demande d\'annulation rejetée. Tu as perdu l\'argent et ton conjoint a tout appris.', 'b'];
    } });
  }
  if ((r.type === 'lover' || r.type === 'spouse') && p.age >= 18 && p.age < 50) {
    const adopt = r.gender === p.gender;
    if (!adopt || (y >= 2013 && p.country === 'FR') || (y >= 2010 && p.country !== 'FR')) L.push({ n: adopt ? 'Adopter un enfant' : 'Faire un bébé', run: () => {
      if (p.preg) return [p.preg.adopt ? 'Une adoption est déjà en cours.' : 'Un bébé est déjà en route. Calmez-vous.', 'x'];
      if (tag('b')) return ['Un projet bébé à la fois.', 'x'];
      if (!chance(adopt ? .5 : .35 + hid('fert') / 250)) return [adopt ? 'Dossier d\'adoption refusé. L\'administration a encore frappé.' : 'Pas de bébé pour le moment. Vous avez pourtant essayé, d\'après les voisins.', 'n'];
      startPreg(r, adopt); fx({ happy: 8 });
      return [adopt ? `Dossier d'adoption accepté avec ${r.first} ! L'enfant arrive dans 6 mois.` : y >= 1960 ? `Test positif ! Un bébé arrive dans 9 mois avec ${r.first}. Panique générale.` : `${p.gender === 'F' ? 'Tu es enceinte' : `${r.first} est enceinte`} ! La sage-femme a palpé le ventre et prédit un garçon. Elle dit ça à tout le monde.`, 'big'];
    } });
  }
  if (r.type === 'kid') {
    const kd = kidDev(r);
    if (r.age < 6) {
      L.push({ n: 'Border pour la nuit', run: () => {
        if (tag('border')) return ['Déjà bordé·e ce soir.', 'x'];
        r.rel = clamp(r.rel + rnd(3, 8)); fx({ happy: 3 });
        return [pick([`Tu lis une histoire à ${r.first}, qui s'endort à la troisième page.`, `${r.first} a réclamé la même histoire pour la dixième fois. Tu l'as racontée différemment, personne n'a rien vu.`]), 'g'];
      } });
      L.push({ n: 'Jeux d\'éveil', run: () => {
        if (tag('eveil')) return [`${r.first} en a déjà fait ce mois-ci.`, 'x'];
        kd.smarts = clamp(kd.smarts + rnd(2, 6)); r.rel = clamp(r.rel + rnd(1, 4));
        return [pick([`${r.first} a empilé des cubes pendant une heure. Petit génie en construction.`, `Vous avez compté les objets de la pièce. ${r.first} a triché un peu, mais a compris l'idée.`]), 'g'];
      } });
      L.push({ n: 'Routine stricte (sommeil, repas)', run: () => {
        if (tag('routine')) return ['Pas deux fois dans le mois.', 'x'];
        kd.health = clamp(kd.health + rnd(3, 7)); kd.disc = clamp(kd.disc + rnd(2, 5)); kd.happy = clamp(kd.happy - rnd(1, 4));
        return [`Coucher à heure fixe, légumes obligatoires. ${r.first} râle, mais grandit bien.`, 'n'];
      } });
    } else if (r.age < 13) {
      L.push({ n: 'Aider aux devoirs', run: () => {
        if (tag('devoirs')) return ['Déjà fait récemment.', 'x'];
        const ok = chance(.7 + hid('will') / 300); r.rel = clamp(r.rel + (ok ? rnd(4, 9) : rnd(-5, -1)));
        if (ok) kd.smarts = clamp(kd.smarts + rnd(2, 5));
        return [ok ? `${r.first} a enfin compris les fractions. Victoire.` : `Tu t'es embrouillé·e toi-même sur les fractions. ${r.first} n'est pas impressionné·e.`, ok ? 'g' : 'n'];
      } });
      L.push({ n: 'Inscrire à une activité extrascolaire', run: () => {
        if (tag('extra')) return [`${r.first} a déjà son activité pour cette année.`, 'x'];
        const e = pay(Math.round(250 * C().cost)); if (e) return [e, 'x'];
        kd.health = clamp(kd.health + rnd(2, 5)); kd.happy = clamp(kd.happy + rnd(2, 5)); r.rel = clamp(r.rel + rnd(2, 6));
        return [pick([`${r.first} fait du foot le mercredi. Déjà trois buts, zéro passe.`, `${r.first} a commencé le piano. Ça sonne encore comme un chat sur un clavier.`, `${r.first} a rejoint le club de judo. Nouvelle passion : te faire des prises à table.`]), 'g'];
      } });
      L.push({ n: 'Donner des tâches ménagères', run: () => {
        if (tag('taches')) return [`${r.first} a déjà sa liste de tâches pour l'instant.`, 'x'];
        kd.disc = clamp(kd.disc + rnd(3, 7)); kd.happy = clamp(kd.happy - rnd(1, 4));
        return [`${r.first} sort les poubelles et range sa chambre. En maugréant, mais ${ag(r, 'il', 'elle')} le fait.`, 'n'];
      } });
    } else if (r.age < 18) {
      L.push({ n: 'Avoir la discussion gênante', danger: 1, run: () => {
        if (tag('gen')) return ['Pas deux fois dans le mois.', 'x'];
        const ok = chance(.5); r.rel = clamp(r.rel + (ok ? rnd(3, 8) : rnd(-10, -3)));
        if (ok) kd.disc = clamp(kd.disc + rnd(1, 4));
        return [ok ? `La discussion passe mieux que prévu. ${r.first} t'écoute, pour une fois.` : `${r.first} claque la porte et met de la musique trop fort.`, ok ? 'g' : 'b'];
      } });
      L.push({ n: 'Lui laisser plus de liberté', run: () => {
        if (tag('libre')) return [`${r.first} profite déjà bien de sa liberté ce mois-ci.`, 'x'];
        kd.happy = clamp(kd.happy + rnd(4, 9)); kd.disc = clamp(kd.disc - rnd(2, 6)); r.rel = clamp(r.rel + rnd(3, 7));
        return [pick([`Sortie autorisée sans couvre-feu. ${r.first} t'adore, ce soir au moins.`, `${r.first} a de l'argent de poche libre. Tout est parti en bonbons et en jeux vidéo.`]), 'g'];
      } });
      L.push({ n: `Payer des cours de soutien (${fmt(400)})`, run: () => {
        if (tag('soutien')) return [`${r.first} a déjà ses cours pour l'instant.`, 'x'];
        const e = pay(Math.round(400 * C().cost)); if (e) return [e, 'x'];
        kd.smarts = clamp(kd.smarts + rnd(4, 9)); r.rel = clamp(r.rel + rnd(1, 4));
        return [`${r.first} progresse. Un peu grâce au prof particulier, beaucoup grâce à la peur de te décevoir.`, 'g'];
      } });
    } else {
      L.push({ n: 'Donner un conseil de vie', run: () => {
        if (tag('conseil')) return ['Tu viens déjà de lui en donner un.', 'x'];
        const ok = chance(.6); r.rel = clamp(r.rel + (ok ? rnd(3, 8) : rnd(-6, -2)));
        return [ok ? `${r.first} prend note, pour une fois sans lever les yeux au ciel.` : `${r.first} te répond que « c'était différent à ton époque ». Touché.`, ok ? 'g' : 'n'];
      } });
      L.push({ n: `Financer ses études (${fmt(2000)})`, run: () => {
        if (tag('etudes')) return ['Tu viens déjà de l\'aider cette année.', 'x'];
        const e = pay(Math.round(2000 * C().cost)); if (e) return [e, 'x'];
        kd.smarts = clamp(kd.smarts + rnd(5, 10)); kd.happy = clamp(kd.happy + rnd(2, 5)); r.rel = clamp(r.rel + rnd(3, 7));
        return [`${r.first} te remercie, un peu gêné${ag(r, '', 'e')}. L'argent part direct dans les frais de scolarité, ou dans les soirées. Au choix.`, 'g'];
      } });
      L.push({ n: 'Le/la responsabiliser (couper les aides)', run: () => {
        if (tag('resp')) return ['Tu viens déjà d\'en parler.', 'x'];
        kd.disc = clamp(kd.disc + rnd(4, 9)); kd.happy = clamp(kd.happy - rnd(3, 7)); r.rel = clamp(r.rel - rnd(1, 5));
        return [`Plus d'argent de poche automatique : ${r.first} va devoir se trouver un petit boulot. ${ag(r, 'Il', 'Elle')} boude, pour l'instant.`, 'n'];
      } });
    }
  }
  if (r.type === 'ex') L.push({ n: y >= 2000 ? 'Lui écrire à 2 h du mat' : y >= 1700 ? 'Lui écrire une lettre enflammée' : 'Passer sous sa fenêtre en chantant', run: () => {
    if (partner()) return ['Tu es en couple. Calme-toi.', 'x'];
    if (chance(.25)) { r.type = 'lover'; r.yrs = 0; r.rel = clamp(r.rel + 25); return [y >= 2000 ? '« Tu dors ? » Ça a marché. Vous vous remettez ensemble. Mauvaise idée, sûrement.' : 'Ça a marché. Vous vous remettez ensemble. Toute la rue est au courant.', 'g']; }
    fx({ happy: -6 }); return [y >= 2000 ? 'Vu à 2 h 03. Pas de réponse. La honte totale.' : y >= 1700 ? 'Aucune réponse. Ta lettre a sûrement servi à allumer le feu.' : 'On t\'a jeté un seau d\'eau par la fenêtre. Message reçu.', 'b'];
  } });
  if (r.type === 'friend') {
    L.push({ n: 'Lui emprunter de l\'argent', run: () => { if (tag('m')) return ['Tu lui dois déjà de l\'argent.', 'x']; if (chance(r.rel / 150)) { const m = rnd(20, 300); fx({ money: m }); r.rel = clamp(r.rel - 10); return [`${r.first} t'a prêté ${fmt(m)}. Tu ne le rendras jamais.`, 'n']; } r.rel = clamp(r.rel - 5); return [`${r.first} a soudain « oublié sa bourse ».`, 'b']; } });
    L.push({ n: y >= 2005 ? 'Ghoster' : 'Couper les ponts', danger: 1, run: () => { r.alive = false; r.type = 'gone'; return [y >= 2005 ? `Tu as bloqué ${r.first} partout. Ciao.` : `Tu changes de trottoir chaque fois que tu croises ${r.first}. Ciao.`, 'n']; } });
  }
  return L;
}
