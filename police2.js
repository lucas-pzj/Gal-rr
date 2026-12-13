/* ===== GALÈRE v5.89 — flic et gendarme à fond : le quotidien (plaintes, garde à vue, paperasse, binôme), unités d'élite
   (RAID, GIGN, BRI), la gendarmerie (brigade de village, motards, PSIG, haute montagne, caserne), la progression jusqu'au
   sommet, et les galères (mutation forcée, danger, usure, hiérarchie et médias). ===== */
const r20Cop = s => isCop(s) && !s.p.job.pc.train && s.p.job.id !== 'guet' && yearNow() >= 1900;
const r20G = () => S.p.job && S.p.job.id === 'gendarme';
const r20Pc = () => S.p.job.pc;
const R20_AFF = {
  brig: { n: 'Brigade territoriale', d: 'Un village, ses habitants, ses histoires', from: 1900 },
  moto: { n: 'Motards de la gendarmerie', d: 'Autoroutes, excès de vitesse, poursuites', from: 1928 },
  psig: { n: 'PSIG', d: 'Interventions musclées, la nuit', from: 1975 },
  pghm: { n: 'Peloton de haute montagne', d: 'Secours en montagne, hélicoptère', from: 1958 }
};
const r20Elite = () => r20G() ? 'GIGN' : yearNow() >= 1985 ? 'RAID' : 'BRI';

/* ---------- Titres : jusqu'au sommet ---------- */
PRO_TITLES.cop = (orig => (j, r) => {
  const pc = j.pc;
  if (pc && pc.r20top) return j.id === 'gendarme' ? G('Directeur général de la gendarmerie nationale', 'Directrice générale de la gendarmerie nationale') : yearNow() >= 1966 ? G('Directeur général de la police nationale', 'Directrice générale de la police nationale') : G('Préfet de police', 'Préfète de police');
  if (pc && pc.r20gen && j.id === 'gendarme') return G('Général de gendarmerie', 'Générale de gendarmerie');
  if (pc && pc.r20eli) return `${orig(j, r)} (${r20Elite()})`;
  if (pc && pc.r20aff && j.id === 'gendarme' && pc.r20aff !== 'brig') return `${orig(j, r)} (${R20_AFF[pc.r20aff].n})`;
  return orig(j, r);
})(PRO_TITLES.cop);
proRetitle = (orig => function (j, quiet) { orig(j, quiet); const pc = j.pc; if (pc && pc.k === 'cop' && !pc.train) { if (pc.r20top) j.salary = Math.round(pc.base * 3.6 / 100) * 100; else if (pc.r20gen) j.salary = Math.round(pc.base * 2.8 / 100) * 100; else if (pc.r20eli) j.salary = Math.round(j.salary * 1.15 / 100) * 100; } })(proRetitle);

/* ---------- Les actions ---------- */
PRO_ACTS.cop = (orig => (j, pc) => {
  const L = orig(j, pc); if (!r20Cop(S)) return L;
  const y = yearNow(), G0 = r20G();
  L.push({ n: G0 ? 'Tenir l\'accueil de la brigade' : 'Prendre les plaintes à l\'accueil', d: 'Le défilé des gens, et leurs histoires', ic: 'users', run: () => {
    if (lim('r20acc', 2)) return ['Tu as assez entendu d\'histoires pour cette année.', 'x'];
    pc.rep = clamp(pc.rep + 1); pc.r20pap = (pc.r20pap || 0) + 1;
    return proAct(pc, [pick(['Une dame vient porter plainte contre son voisin : son coq chante faux. Tu prends la plainte. Avec sérieux.', 'Un monsieur veut déclarer le vol de son vélo. C\'est la quatrième fois ce mois-ci, toujours le même vélo, toujours au même endroit.', 'Une jeune femme vient déclarer qu\'on l\'a arnaquée en ligne. Tu l\'aides, tu prends le temps. Elle te remercie en partant.', 'Un homme veut porter plainte contre lui-même « pour être tranquille ». Tu ne sais pas quoi cocher.']), 'n']);
  } });
  L.push({ n: 'Mener une garde à vue', d: 'L\'interrogatoire d\'un suspect', ic: 'gavel', run: () => { if (lim('r20gav', 2)) return ['Pas de suspect en cellule pour l\'instant.', 'x']; queue('r20_gav'); return proAct(pc, ['', 'q']); } });
  L.push({ n: 'Rattraper la paperasse', d: `Dossiers en retard : ${pc.r20pap || 0}`, ic: 'book', run: () => {
    if (lim('r20pap', 3)) return ['Tes yeux refusent de relire un procès-verbal de plus.', 'x'];
    pc.r20pap = Math.max(0, (pc.r20pap || 0) - rnd(3, 6)); fx({ happy: -2 });
    return proAct(pc, [pick(['Douze procès-verbaux tapés avec deux doigts, sur un logiciel qui plante toutes les vingt minutes.', 'Tu remplis le même formulaire en trois exemplaires. Le troisième sert à rien, mais il est obligatoire.', 'Quatre heures sur un dossier de vol de scooter. Le scooter a été retrouvé hier.']), 'n']);
  } });
  if (G0 && !pc.r20aff) L.push({ n: 'Choisir ton affectation', d: 'Brigade, motards, PSIG ou montagne', ic: 'star', menu: () => Object.entries(R20_AFF).filter(([, a]) => y >= a.from).map(([k, a]) => ({ n: a.n, d: a.d, run: () => { pc.r20aff = k; proRetitle(j); return proAct(pc, [({ brig: 'Tu es affecté·e à la brigade d\'un village. Tout le monde te connaît au bout d\'une semaine, et t\'invite à boire un verre.', moto: 'On te donne une moto de 1 200 cm³ et des bottes en cuir. Tu passes tes journées sur l\'autoroute.', psig: 'Tu rejoins le PSIG : interventions de nuit, gilet lourd, adrénaline.', pghm: 'Tu rejoins le peloton de haute montagne : piolet, hélicoptère, et des gens à sauver à 3 000 mètres.' })[k], 'g']); } })) });
  if (G0 && pc.r20aff) L.push({ n: ({ brig: 'Faire le tour du village', moto: 'Patrouiller sur l\'autoroute', psig: 'Intervention de nuit', pghm: 'Partir en secours' })[pc.r20aff], d: R20_AFF[pc.r20aff].d, ic: 'shield', run: () => { if (lim('r20aff', 3)) return ['Ton commandant te met au repos.', 'x']; queue('r20_' + pc.r20aff); return proAct(pc, ['', 'q']); } });
  if (!pc.r20eli && pc.rep >= 45 && y >= (G0 ? 1974 : 1964) && S.p.age <= 40) L.push({ n: `Tenter la sélection du ${r20Elite()}`, d: 'Les tests les plus durs de France', ic: 'star', danger: 1, run: () => { if (lim('r20sel', 1)) return ['Une sélection par an.', 'x']; queue('r20_selection'); return proAct(pc, ['', 'q']); } });
  if (!pc.r20top && pc.rank >= 4 && pc.rep >= 92) L.push({ n: G0 ? (pc.r20gen ? 'Viser la direction générale' : 'Viser les étoiles de général') : 'Viser la direction générale', d: 'Le sommet de l\'institution', ic: 'crown', run: () => {
    if (lim('r20top', 1)) return ['Les nominations se font une fois par an, en Conseil des ministres.', 'x'];
    if (G0 && !pc.r20gen) { if (chance(.5)) { pc.r20gen = 1; proRetitle(j); p_fame(5); return proAct(pc, ['Tu reçois tes étoiles de général. Ta mère pleure à la cérémonie.', 'big']); } return ['Pas cette année. Un autre colonel, mieux placé au ministère, passe devant toi.', 'n']; }
    if (chance(.25 + (S.p.st.smarts - 50) / 200)) { pc.r20top = 1; proRetitle(j); p_fame(15); return proAct(pc, ['Conseil des ministres : tu es nommé·e à la tête de toute l\'institution. Tu as un chauffeur, un garde du corps, et le ministre de l\'Intérieur t\'appelle à 2 heures du matin.', 'big']); }
    return ['Le ministre te préfère un profil plus « politique ». Tu restes où tu es.', 'n'];
  } });
  return L;
})(PRO_ACTS.cop);

/* ---------- L'année : galères et imprévus ---------- */
PRO_YEAR.cop = (orig => (j, pc) => {
  orig(j, pc); if (!r20Cop(S) || S.dead || !S.p.job || S.p.job.pc !== pc) return;
  const y = yearNow();
  pc.r20y = (pc.r20y || 0) + 1; pc.r20pap = (pc.r20pap || 0) + rnd(1, 3); pc.r20hs = (pc.r20hs || 0) + rnd(1, 3);
  if (pc.r20y === 1 && !r20G() && y >= 1970) { queue('r20_mutation'); return; }
  if (pc.r20pap >= 10 && chance(.4)) { queue('r20_vice'); return; }
  if (pc.r20hs >= 8 && chance(.35)) { queue('r20_usure'); return; }
  if (pc.r20eli && chance(.45)) { queue('r20_assaut'); return; }
  const L = ['r20_binome'];
  if (y >= 1980) L.push('r20_refus');
  if (y >= 2010) L.push('r20_video');
  L.push('r20_hierarchie');
  if (y >= 1980) L.push('r20_syndicat');
  if (r20G()) L.push('r20_caserne');
  if (chance(.35)) queue(pick(L));
})(PRO_YEAR.cop);

/* ---------- Événements : le quotidien ---------- */
ev({ id: 'r20_gav', title: 'La garde à vue', keep: true, if: r20Cop,
  init: () => { const o = npc(null, 18, 50); return { n: `${o.first} ${o.last}`, k: pick(['un cambriolage', 'un trafic de stupéfiants', 'un vol avec violence', 'une escroquerie']) }; },
  t: (s, c) => `${c.n} est en garde à vue pour ${c.k}. Tu as 24 heures, prolongeables une fois. Son avocat arrive dans une heure. ${c.n} te regarde en souriant.`,
  c: [['Lui mettre la pression', (s, c) => { const pc = r20Pc(); if (chance(.4)) { pc.solved++; pc.rep = clamp(pc.rep + 4); return ['Tu hausses le ton, tu poses les preuves sur la table. Il craque et avoue tout.', 'g']; } if (chance(.3)) { pc.bav++; return ['Son avocat dénonce des « pressions inacceptables ». La procédure est fragilisée, ta hiérarchie te convoque.', 'b']; } return ['Il ne dit rien. Il fixe le mur pendant 24 heures.', 'n']; }],
    ['Jouer le gentil flic', (s, c) => { const pc = r20Pc(); if (chance(.5)) { pc.solved++; pc.rep = clamp(pc.rep + 3); return ['Un café, une cigarette, des questions sur sa famille. Au bout de trois heures, il te raconte tout.', 'g']; } return ['Il boit ton café, il te remercie, et il ne dit rien.', 'n']; }],
    ['Bluffer : « Ton complice a déjà parlé »', (s, c) => { const pc = r20Pc(); if (chance(.45)) { pc.solved++; pc.arrests++; pc.rep = clamp(pc.rep + 5); return ['Il pâlit, puis il balance son complice, qui n\'avait rien dit du tout. Deux arrestations pour le prix d\'une.', 'g']; } return ['Il éclate de rire : il n\'a pas de complice. Il a tout fait seul, et il ne dira rien.', 'n']; }]] });
ev({ id: 'r20_vice', title: 'Vice de procédure', keep: true, if: r20Cop,
  t: () => 'Ton retard de paperasse te rattrape : un procès-verbal mal rempli, une date oubliée. L\'avocat d\'un dealer que tu avais arrêté obtient l\'annulation de la procédure. Il ressort libre.',
  c: [['Encaisser et rattraper ton retard', () => { const pc = r20Pc(); pc.rep = clamp(pc.rep - 4); pc.r20pap = Math.max(0, pc.r20pap - 6); fx({ happy: -6 }); return ['Tu passes trois week-ends sur tes dossiers. Le dealer, lui, te fait un signe de la main en passant devant le commissariat.', 'b']; }],
    ['Accuser le logiciel', () => { const pc = r20Pc(); pc.rep = clamp(pc.rep - 2); return ['Tu accuses le logiciel. Tout le monde sait qu\'il plante, donc personne ne te contredit vraiment.', 'n']; }]] });
ev({ id: 'r20_binome', title: 'Ton binôme', keep: true, if: r20Cop,
  init: () => { const o = npc(null, 25, 55); return { n: o.first, f: o.gender === 'F' }; },
  t: (s, c) => pick([`${c.n}, ton binôme depuis trois ans, boit de plus en plus pendant le service. Ce matin, ses mains tremblaient au volant.`, `${c.n}, ton binôme, a mis la main dans la caisse des scellés : tu l'as vu glisser des billets dans sa poche.`, `${c.n}, ton binôme, t'a sauvé la mise hier soir pendant une interpellation qui tournait mal. Ça crée des liens.`]),
  c: [['En parler à ton binôme, entre vous', () => { fx({ happy: 3 }); return ['Vous parlez longtemps, dans la voiture, sur un parking. Ça reste entre vous. Votre binôme en sort plus solide.', 'g']; }],
    ['Prévenir ta hiérarchie', () => { const pc = r20Pc(); pc.rep = clamp(pc.rep + 2); fx({ happy: -4 }); return ['Tu fais remonter. C\'était la bonne chose à faire, mais au vestiaire, certains collègues ne te disent plus bonjour.', 'n']; }],
    ['Ne rien dire', () => ['Tu ne dis rien. Chacun ses affaires. Tu y repenses le soir, parfois.', 'n']]] });

/* ---------- Unités d'élite ---------- */
ev({ id: 'r20_selection', title: 'La sélection', keep: true, if: r20Cop,
  t: () => `Sélection du ${r20Elite()} : tests physiques, tir, natation tout habillé·e, nuits sans sommeil et entretiens avec des psychologues. Sur cent candidats, cinq seront pris.`,
  c: [['Tout donner', s => { const pc = r20Pc(); if (chance(.15 + (s.p.st.health - 50) / 150 + pc.rep / 400)) { pc.r20eli = 1; pc.unit = null; proRetitle(s.p.job); p_fame(4); return [`Tu fais partie des cinq. On te remet l'insigne du ${r20Elite()}. Tu vas t'entraîner tous les jours pour des missions dont personne ne parlera.`, 'big']; } fx({ health: -6, happy: -6 }); return ['Éliminé·e à la dernière épreuve, celle de la corde au-dessus du vide. Tu pourras retenter l\'an prochain.', 'b']; }],
    ['Abandonner à mi-chemin', () => ['Tu abandonnes au deuxième jour. Aucune honte : la moitié des candidats a fait pareil.', 'n']]] });
ev({ id: 'r20_assaut', title: 'L\'assaut', keep: true, if: s => r20Cop(s) && !!s.p.job.pc.r20eli,
  t: () => pick(['Un forcené s\'est retranché dans un pavillon avec sa famille. Il est armé. Le négociateur parle avec lui depuis six heures.', 'Prise d\'otages dans une agence bancaire : deux braqueurs, huit otages. Les médias sont déjà là.', 'Un individu armé s\'est barricadé dans une école vide. Il menace de tout faire sauter.']),
  c: [['Donner l\'assaut', s => { const pc = r20Pc(); if (chance(.7)) { pc.rep = clamp(pc.rep + 8); pc.hero++; p_fame(6); fx({ happy: 12 }); return ['Bouclier en avant, grenade assourdissante, et tout est fini en douze secondes. Personne n\'est blessé. Le ministre vient vous féliciter.', 'big']; } fx({ health: -20 }); return ['L\'assaut tourne mal. Tu prends une balle dans ton gilet, une autre dans la jambe. Les otages sont saufs. Toi, tu passes un mois à l\'hôpital.', 'b']; }],
    ['Laisser encore du temps au négociateur', s => { const pc = r20Pc(); if (chance(.6)) { pc.rep = clamp(pc.rep + 5); return ['Le négociateur obtient la reddition au petit matin. Pas un coup de feu. La meilleure mission, c\'est celle-là.', 'g']; } pc.rep = clamp(pc.rep - 3); return ['La situation se dégrade. Vous devez intervenir en urgence, dans de mauvaises conditions. Un otage est blessé.', 'b']; }]] });

/* ---------- Gendarmerie ---------- */
ev({ id: 'r20_brig', title: 'Le tour du village', keep: true, if: s => r20Cop(s) && r20G(),
  t: () => pick(['Un agriculteur signale le vol de son tracteur. C\'est le troisième de la vallée ce mois-ci.', 'Le maire t\'appelle : deux familles du village se disputent un mur mitoyen depuis quarante ans. Ce matin, quelqu\'un a sorti un fusil de chasse.', 'Fête du village : bal, buvette, et quelques jeunes qui veulent repartir en voiture après la buvette.']),
  c: [['Régler ça à ta façon', s => { const pc = r20Pc(); if (chance(.65)) { pc.rep = clamp(pc.rep + 4); pc.arrests++; return [pick(['Tu retrouves les tracteurs dans un hangar à 40 km, prêts à partir à l\'étranger. Toute la vallée t\'offre l\'apéro.', 'Tu calmes tout le monde, tu confisques le fusil, et tu fais signer une trêve autour d\'un café. Le maire t\'adore.', 'Tu confisques les clés et tu ramènes les jeunes chez eux. Leurs parents te remercient. Eux, beaucoup moins.']), 'g']; } return ['Ça ne marche pas comme prévu. Le village en parle pendant un mois au café, et pas en bien.', 'n']; }],
    ['Faire tout dans les règles', s => { const pc = r20Pc(); pc.rep = clamp(pc.rep + 2); pc.r20pap = (pc.r20pap || 0) + 2; return ['Procès-verbal, constatations, rapport. C\'est propre. Ça fait aussi trois heures de paperasse en plus.', 'n']; }]] });
ev({ id: 'r20_moto', title: 'Sur l\'autoroute', keep: true, if: s => r20Cop(s) && r20G(),
  t: () => 'Ton radar flashe une voiture de sport à 230 km/h. Elle ne ralentit pas. Tu mets le gyrophare.',
  c: [['La prendre en chasse', s => { const pc = r20Pc(); if (chance(.6)) { pc.arrests++; pc.rep = clamp(pc.rep + 4); return ['Le conducteur s\'arrête enfin sur une aire de repos. C\'est un footballeur célèbre. Il te demande si on « peut s\'arranger ». Non.', 'g']; } if (chance(.25)) { fx({ health: -15 }); return ['Ta moto glisse dans une courbe à 180 km/h. Fractures et six mois d\'arrêt. Le chauffard court toujours.', 'b']; } return ['Il disparaît dans le trafic. Tu as relevé la plaque, il recevra un courrier.', 'n']; }],
    ['Relever la plaque et alerter', s => { r20Pc().rep = clamp(r20Pc().rep + 1); return ['Tu transmets la plaque. Une patrouille l\'arrête au péage suivant. Sans prendre de risque.', 'g']; }]] });
ev({ id: 'r20_psig', title: 'Intervention de nuit', keep: true, if: s => r20Cop(s) && r20G(),
  t: () => '3 heures du matin : rixe devant une discothèque de campagne. Une cinquantaine de personnes, des bouteilles qui volent. Vous êtes quatre.',
  c: [['Intervenir tout de suite', s => { const pc = r20Pc(); if (chance(.55)) { pc.arrests += rnd(2, 5); pc.rep = clamp(pc.rep + 4); return ['Vous séparez les groupes, trois interpellations. Tu rentres à l\'aube avec une bosse et un rapport à écrire.', 'g']; } fx({ health: -10 }); return ['Une bouteille t\'atteint à la tête. Cinq points de suture.', 'b']; }],
    ['Attendre des renforts', s => { r20Pc().rep = clamp(r20Pc().rep - 1); return ['Les renforts arrivent vingt minutes plus tard. La bagarre est finie, il ne reste que des éclats de verre.', 'n']; }]] });
ev({ id: 'r20_pghm', title: 'Le secours en montagne', keep: true, if: s => r20Cop(s) && r20G(),
  t: () => 'Un alpiniste a fait une chute dans une crevasse à 3 800 mètres. La météo se dégrade, l\'hélicoptère ne pourra peut-être plus voler dans une heure.',
  c: [['Monter tout de suite', s => { const pc = r20Pc(); if (chance(.7)) { pc.hero++; pc.rep = clamp(pc.rep + 6); p_fame(4); return ['Hélitreuillage dans le vent, descente dans la crevasse, et tu le remontes vivant. Il t\'envoie une carte chaque Noël.', 'big']; } if (chance(.1)) { die('emporté·e par une coulée de neige pendant un secours en montagne.'); return ['…', 'x']; } fx({ health: -12 }); return ['Le vent oblige l\'hélicoptère à repartir. Tu passes la nuit dans un igloo avec le blessé. Vous êtes sauvés au matin.', 'n']; }],
    ['Attendre une fenêtre météo', () => ['Tu attends. Le lendemain matin, l\'équipe le retrouve, en hypothermie, mais vivant.', 'n']]] });
ev({ id: 'r20_caserne', title: 'La vie en caserne', keep: true, if: s => r20Cop(s) && r20G(),
  t: () => 'En gendarmerie, tu vis à la caserne avec ta famille, au-dessus des bureaux. Les voisins sont tes collègues. Ce soir, le chef de brigade organise un barbecue obligatoire.',
  c: [['Y aller et faire bonne figure', () => { const pc = r20Pc(); pc.rep = clamp(pc.rep + 2); fx({ happy: 3 }); return ['Merguez, pétanque et discussions sur les mutations. Tu rentres chez toi : c\'est-à-dire en haut des escaliers.', 'g']; }],
    ['Prétexter une astreinte', () => { fx({ happy: 2 }); return ['Tu prétextes une astreinte. Tout le monde sait que tu n\'es pas d\'astreinte, puisque le planning est affiché dans le couloir.', 'n']; }]] });

/* ---------- Les galères ---------- */
ev({ id: 'r20_mutation', title: 'La première affectation', keep: true, if: r20Cop,
  t: () => 'Sortie d\'école : comme la plupart des jeunes policiers, tu es affecté·e en Seine-Saint-Denis, à des centaines de kilomètres de chez toi. Loyer parisien, salaire de débutant.',
  c: [['Y aller et serrer les dents', () => { const pc = r20Pc(); pc.rep = clamp(pc.rep + 5); fx({ happy: -6, money: -EM(2000) }); return [`Tu loues un studio de 18 m² à ${fmt(EM(900))} par mois. Au commissariat, tu apprends plus en un an qu'en dix ailleurs.`, 'n']; }],
    ['Demander une dérogation', () => { if (chance(.25)) { fx({ happy: 6 }); return ['Dérogation accordée pour raisons familiales. Tu restes près de chez toi. Tes camarades de promo te détestent un peu.', 'g']; } fx({ happy: -8 }); return ['Dérogation refusée. Tu pars en Seine-Saint-Denis, en plus avec une réputation de râleur·se.', 'b']; }],
    ['Démissionner', s => { s.p.job = null; return ['Tu démissionnes avant même d\'avoir commencé. Tu rends ta carte, toute neuve.', 'n']; }]] });
ev({ id: 'r20_refus', title: 'Le refus d\'obtempérer', keep: true, if: r20Cop,
  t: () => 'Contrôle routier : la voiture redémarre brutalement et fonce droit sur toi. Ton collègue a sa main sur son arme.',
  c: [['Te jeter sur le côté', s => { const pc = r20Pc(); if (chance(.8)) { return ['Tu plonges sur le trottoir. La voiture te frôle. Vous la retrouvez abandonnée deux rues plus loin.', 'n']; } fx({ health: -25 }); pc.hero++; return ['La voiture t\'accroche la jambe. Fracture du tibia. Le conducteur est arrêté le lendemain.', 'b']; }],
    ['Tirer', s => { const pc = r20Pc(); if (chance(.5)) { pc.bav++; pc.rep = clamp(pc.rep - 6); queue('r20_video'); return ['Tu tires. Le conducteur est blessé. Une enquête est ouverte, et une vidéo commence à circuler.', 'b']; } pc.arrests++; return ['Tu tires dans les pneus. La voiture s\'arrête dans un poteau. Personne n\'est blessé.', 'n']; }]] });
ev({ id: 'r20_video', title: 'La vidéo', keep: true, if: r20Cop,
  t: () => 'Une vidéo de ton intervention circule sur les réseaux : vingt secondes, sans le contexte, quatre millions de vues. Ton nom et ta photo sont publiés.',
  c: [['Laisser l\'enquête faire', () => { const pc = r20Pc(); if (chance(.6)) { pc.rep = clamp(pc.rep + 2); return ['L\'enquête montre la vidéo complète : ton intervention était légale. L\'affaire retombe, mais ta photo, elle, est toujours sur internet.', 'n']; } pc.rep = clamp(pc.rep - 8); fx({ happy: -10 }); return ['L\'enquête retient un « usage disproportionné de la force ». Tu es suspendu·e trois mois.', 'b']; }],
    ['Demander la protection fonctionnelle', () => { fx({ happy: 2 }); return ['Ton administration te fournit un avocat et te change d\'affectation, le temps que ça se calme. Tu déménages en urgence.', 'n']; }]] });
ev({ id: 'r20_hierarchie', title: 'Le chef', keep: true, if: r20Cop,
  t: () => pick(['Ton commissaire veut des chiffres : plus d\'interpellations, plus de contraventions, même pour des broutilles. « C\'est le ministre qui veut ça. »', 'Après une affaire qui a mal tourné, ton chef te laisse porter toute la responsabilité devant la presse. Pourtant, c\'est lui qui avait donné l\'ordre.']),
  c: [['Obéir', () => { const pc = r20Pc(); pc.rep = clamp(pc.rep + 3); fx({ happy: -6 }); return ['Tu obéis. Tes statistiques montent, ta motivation descend.', 'n']; }],
    ['Le dire en face', () => { const pc = r20Pc(); if (chance(.5)) { pc.rep = clamp(pc.rep + 2); fx({ happy: 6 }); return ['Tu lui dis ce que tu penses. Il te respecte un peu plus, ou il fait semblant.', 'g']; } pc.rep = clamp(pc.rep - 6); return ['Il note tout dans ton évaluation annuelle. Ta prochaine promotion attendra.', 'b']; }],
    ['Demander ta mutation', () => ['Tu demandes à changer de service. Ta demande rejoint une pile de demandes. On te rappellera.', 'n']]] });
ev({ id: 'r20_syndicat', title: 'Le syndicat', keep: true, if: r20Cop,
  t: () => 'Un délégué syndical vient te voir : les effectifs baissent, les heures sup ne sont pas payées, et les voitures de patrouille ont 300 000 km. Il prépare une action.',
  c: [['Participer à la manifestation', () => { const pc = r20Pc(); fx({ happy: 5 }); if (chance(.4)) { pc.r20hs = Math.max(0, (pc.r20hs || 0) - 4); return ['Manifestation devant le ministère, sirènes et gyrophares allumés. Le ministre promet de payer les heures sup. Une partie arrive, deux ans plus tard.', 'g']; } return ['Vous manifestez. Le ministre vous reçoit, vous écoute, et ne change rien.', 'n']; }],
    ['Rester en dehors', () => ['Tu restes en dehors. Tu as déjà assez de réunions comme ça.', 'n']]] });
ev({ id: 'r20_usure', title: 'L\'usure', keep: true, if: r20Cop,
  t: s => `Tu as ${s.p.job.pc.r20hs * 40} heures sup non récupérées. Tu dors mal, tu sursautes au moindre bruit, et ${rels('spouse').length ? 'ton couple ne tient plus qu\'à un fil' : 'tu ne vois plus personne en dehors du travail'}.`,
  c: [['Voir le psychologue de la police', () => { const pc = r20Pc(); pc.r20hs = Math.max(0, pc.r20hs - 4); fx({ happy: 10, health: 5 }); return ['Tu parles à la psychologue du service. Elle t\'aide à poser des limites. Tu prends enfin tes congés.', 'g']; }],
    ['Prendre un long arrêt', () => { const pc = r20Pc(); pc.r20hs = 0; pc.rep = clamp(pc.rep - 4); fx({ happy: 8, health: 8 }); return ['Trois mois d\'arrêt. Tu dors, tu marches, tu revois tes proches. Au retour, ton bureau a été donné à quelqu\'un d\'autre.', 'n']; }],
    ['Continuer comme si de rien n\'était', () => { const pc = r20Pc(); fx({ happy: -10, health: -10 }); const sp = rels('spouse')[0]; if (sp) sp.rel = clamp(sp.rel - 15); return ['Tu continues. Tu tiens au café et à la colère. Ça ne pourra pas durer longtemps.', 'b']; }]] });
