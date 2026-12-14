/* ===== GALÈRE v5.96 — la santé en vraie carrière : infirmier·ère, aide-soignant·e, aide à domicile, kiné, pharmacien·ne,
   dentiste, vétérinaire. Grades et spécialisations, le quotidien (sonnettes, sous-effectif, comptoir, fauteuil, vêlages),
   la fatigue et le burn-out, se mettre à son compte (libéral, cabinet, officine, clinique, agence), et les dérapages
   (erreur de soin, fraude à la Sécu, ordonnances falsifiées, héritages douteux, maltraitance institutionnelle). ===== */
Object.assign(PRO_JOBS, { infirmier: 'soin', aidesoin: 'soin', aidedom: 'soin', kine: 'soin', pharma: 'soin', dentiste: 'soin', veto: 'soin' });
PRO_MULT.soin = [.9, 1, 1.2, 1.5, 2];
const r27PC = () => { const j = S.p.job; return j && proOf(j) === 'soin' ? proEnsure(j) : null; };
const isSoin = s => !!(s.p.job && proOf(s.p.job) === 'soin');
const r27Is = (...ids) => !!(S.p.job && ids.includes(S.p.job.id));
const r27Hop = () => r27Is('infirmier', 'aidesoin');
PRO_INIT.soin = j => ({ pat: 0, fat: 10, err: 0, shady: 0, own: null, spec: null, rep: j.id === 'infirmier' && j.lvl ? 62 : 12 });
const R27_T = {
  infirmier: [['Infirmier débutant', 'Infirmière débutante'], ['Infirmier', 'Infirmière'], ['Infirmier expérimenté', 'Infirmière expérimentée'], ['Cadre de santé', 'Cadre de santé'], ['Directeur des soins', 'Directrice des soins']],
  aidesoin: [['Aide-soignant débutant', 'Aide-soignante débutante'], ['Aide-soignant', 'Aide-soignante'], ['Aide-soignant confirmé', 'Aide-soignante confirmée'], ['Aide-soignant référent', 'Aide-soignante référente'], ['Coordinateur d\'équipe soignante', 'Coordinatrice d\'équipe soignante']],
  aidedom: [['Aide à domicile', 'Aide à domicile'], ['Auxiliaire de vie', 'Auxiliaire de vie'], ['Auxiliaire de vie confirmé', 'Auxiliaire de vie confirmée'], ['Coordinateur de secteur', 'Coordinatrice de secteur'], ['Responsable d\'agence', 'Responsable d\'agence']],
  kine: [['Kiné remplaçant', 'Kiné remplaçante'], ['Kiné collaborateur', 'Kiné collaboratrice'], ['Kiné confirmé', 'Kiné confirmée'], ['Kiné du sport', 'Kiné du sport'], ['Kiné d\'équipe nationale', 'Kiné d\'équipe nationale']],
  pharma: [['Pharmacien adjoint', 'Pharmacienne adjointe'], ['Pharmacien adjoint confirmé', 'Pharmacienne adjointe confirmée'], ['Pharmacien responsable', 'Pharmacienne responsable'], ['Pharmacien chef de service', 'Pharmacienne cheffe de service'], ['Pharmacien inspecteur de santé', 'Pharmacienne inspectrice de santé']],
  dentiste: [['Dentiste collaborateur', 'Dentiste collaboratrice'], ['Dentiste', 'Dentiste'], ['Dentiste réputé', 'Dentiste réputée'], ['Implantologue', 'Implantologue'], ['Ponte de l\'implantologie', 'Ponte de l\'implantologie']],
  veto: [['Vétérinaire assistant', 'Vétérinaire assistante'], ['Vétérinaire', 'Vétérinaire'], ['Vétérinaire confirmé', 'Vétérinaire confirmée'], ['Vétérinaire spécialiste', 'Vétérinaire spécialiste'], ['Vétérinaire de référence', 'Vétérinaire de référence']]
};
const R27_SPEC = { bloc: ['Infirmier de bloc opératoire', 'Infirmière de bloc opératoire'], anesth: ['Infirmier anesthésiste', 'Infirmière anesthésiste'], puer: ['Puériculteur', 'Puéricultrice'] };
const R27_OWN = { infirmier: ['Infirmier libéral', 'Infirmière libérale'], kine: ['Kiné libéral installé', 'Kiné libérale installée'], dentiste: ['Dentiste installé', 'Dentiste installée'], veto: ['Vétérinaire, patron de clinique', 'Vétérinaire, patronne de clinique'], pharma: ['Pharmacien titulaire', 'Pharmacienne titulaire'] };
PRO_TITLES.soin = (j, r) => {
  const pc = j.pc || {};
  if (j.id === 'infirmier') j.lvl = r >= 3 ? 1 : 0;
  if (pc.own) return R27_OWN[j.id] ? gt(R27_OWN[j.id]) : G(`Gérant de ${pc.own}`, `Gérante de ${pc.own}`);
  if (j.id === 'infirmier' && pc.spec && (r === 1 || r === 2)) return gt(R27_SPEC[pc.spec]);
  return gt((R27_T[j.id] || R27_T.infirmier)[r]);
};
const r27FatTxt = f => f < 30 ? 'En forme' : f < 60 ? G('Fatigué', 'Fatiguée') : f < 80 ? 'Au bout du rouleau' : 'Au bord du burn-out';
PRO_ROWS.soin = (j, pc) => kv(j.id === 'veto' ? 'Animaux soignés cette année' : 'Patients marquants cette année', String(pc.pat)) + kv('Fatigue', r27FatTxt(pc.fat)) + (pc.own ? kv('Ta structure', esc(pc.own)) : '');
const r27Fat = (pc, n) => { pc.fat = clamp(pc.fat + n); };

/* ---------- Le quotidien : scènes par métier (chaque choix = [libellé, chance de réussite, réussite, échec, ton forcé]) ---------- */
const R27_HOP = [
  { from: 1950, t: 'La sonnette de la chambre 12 sonne pour la quarantième fois de la journée. C\'est M. Bernard. Il veut savoir l\'heure.', c: [
    ['Y aller avec le sourire', .7, 'Tu y vas. Il te tient la main et te raconte sa guerre. Tu as perdu dix minutes et gagné un ami.', 'Tu y vas. Pendant ce temps, la chambre 8 avait vraiment besoin de toi. Ta cadre te le fait remarquer.'],
    ['Lui apporter un réveil', .6, 'Tu lui apportes un réveil. Il sonne quand même, mais pour te dire merci.', 'Il n\'arrive pas à lire l\'heure sur ce réveil. Il sonne pour te le dire.'],
    ['Laisser sonner un peu', .4, 'Il finit par s\'endormir. Le calme revient, et ta culpabilité aussi.', 'Sa famille arrive pile à ce moment-là. Elle trouve le service « inhumain ». Plainte à la direction.']] },
  { t: 'Le service est en sous-effectif : vous êtes deux pour trente patients. Ta cadre te demande de rester quatre heures de plus.', c: [
    ['Rester', .8, 'Tu restes. Le service tient, grâce à toi. Ta cadre te doit une fière chandelle, et tes proches ne t\'ont pas vu de la journée.', 'Tu restes. À la douzième heure, tu confonds deux plateaux-repas. Rien de grave, mais ça fait peur.'],
    ['Refuser poliment', .5, 'Tu refuses. Ta cadre trouve un intérimaire. Tu rentres chez toi, et tu dors.', 'Tu refuses. Ta cadre te regarde comme si tu avais insulté sa mère. Le planning du mois prochain sera épicé.'],
    ['Accepter contre un jour de repos', .6, 'Marché conclu. Tu auras ton vendredi, et la paix.', 'Elle accepte. Le vendredi en question, elle te rappelle pour venir quand même.']] },
  { t: 'Une famille exige de parler au médecin, tout de suite. Le médecin est au bloc depuis six heures. Le fils commence à crier dans le couloir.', c: [
    ['Le calmer avec douceur', .65, 'Tu l\'emmènes à l\'écart et tu écoutes. En fait, il a peur pour sa mère. Il te remercie en partant.', 'Il ne se calme pas. La sécurité intervient. Tu finis ta journée les mains qui tremblent.'],
    ['Appeler la sécurité', .7, 'La sécurité arrive et le raccompagne. Le calme revient dans le couloir.', 'La sécurité met quarante minutes à arriver. Le fils a eu le temps d\'insulter tout le service.'],
    ['Le laisser crier et continuer tes soins', .5, 'Il s\'épuise tout seul et finit par s\'asseoir. Toi, tu as fini tes soins.', 'Il écrit une lettre furieuse au journal local. « Scandale à l\'hôpital ». Ta direction n\'est pas ravie.']] },
  { t: 'Un nouvel interne te demande comment poser une perfusion. En théorie, c\'est lui qui devrait t\'expliquer ton travail.', c: [
    ['Lui montrer, discrètement', .8, 'Tu lui montres sans le vexer. Il te sera reconnaissant toute sa carrière.', 'Tu lui montres. Il raconte ensuite au chef de service que c\'est lui qui t\'a appris.'],
    ['Le laisser se débrouiller', .4, 'Il y arrive, au quatrième essai. Le patient est très patient.', 'Il rate cinq fois. Le patient demande « quelqu\'un qui sait ».'],
    ['En rire avec les collègues', .6, 'Le fou rire de la salle de pause est mémorable. L\'interne en rit aussi, heureusement.', 'Il l\'apprend et il est vexé. Il est surtout le neveu du chef de service.']] }
];
const R27_J = {
  infirmier: [{ t: 'Le chariot de médicaments du matin : quarante patients, cent vingt médicaments, et le téléphone qui sonne toutes les deux minutes.', c: [
    ['Tout vérifier deux fois', .8, 'Tu vérifies tout. Tu es en retard, mais sans la moindre erreur. C\'est ça, le métier.', 'Tu vérifies tout et tu finis ta tournée à midi. Les médicaments de 8 h sont pris au déjeuner.'],
    ['Aller vite, tu connais tes patients', .55, 'Tout roule. Tu as l\'habitude, après tout.', 'Tu inverses deux comprimés entre les chambres 4 et 5. Tu t\'en rends compte à temps, mais ton cœur a fait un salto.'],
    ['Décrocher le téléphone', .5, 'C\'était le labo, avec un résultat urgent. Tu as bien fait de répondre.', 'C\'était un démarcheur pour des fenêtres. À l\'hôpital.']] }],
  aidesoin: [{ t: 'L\'heure des toilettes : quinze patients en deux heures. Mme Morel refuse sa douche, elle dit qu\'elle en a déjà pris une il y a trente ans.', c: [
    ['Négocier avec patience', .6, 'Tu lui proposes de choisir la musique. Elle chante du Piaf sous la douche. Tout l\'étage en profite.', 'Elle te jette son savon. Il est 10 h 30, et il te reste douze patients.'],
    ['Respecter son refus et revenir plus tard', .7, 'Tu reviens après le goûter. Elle accepte, ravie qu\'on lui ait laissé le choix.', 'Tu reviens plus tard. Elle refuse encore, et ta collègue te reproche le retard.'],
    ['Passer à la suivante', 1, 'Tu passes à la suivante. Mme Morel attendra demain.', '', 'n']] }],
  aidedom: [
    { t: 'Mme Lopez t\'attend avec un café et des petits gâteaux. Tu as quinze minutes chez elle, puis six autres personnes à voir à l\'autre bout du canton.', c: [
      ['Prendre le café avec elle', .6, 'Vous parlez de ses petits-enfants. Elle rayonne. C\'est la seule visite de sa journée.', 'Tu prends du retard sur toute ta tournée. M. Garnier attend son repas depuis une heure.'],
      ['Faire vite et bien', .7, 'Courses rangées, ménage fait, médicaments vérifiés. Efficace. Elle te dit à demain, un peu triste.', 'Tu fais vite. Elle se plaint à l\'agence : « On ne parle plus avec les gens. »'],
      ['Revenir le soir, bénévolement', 1, 'Tu reviens le soir, gratuitement. Elle te garde une part de gâteau. Le système tient sur ta gentillesse.', '', 'n']] },
    { t: 'Ta voiture affiche le voyant d\'huile. Tu fais 120 kilomètres par jour entre tes bénéficiaires, et les indemnités ne couvrent pas l\'essence.', c: [
      ['Continuer en croisant les doigts', .5, 'La voiture tient. Pour l\'instant. Tu pries à chaque côte.', 'La voiture rend l\'âme sur une départementale. Trois personnes n\'auront personne aujourd\'hui.'],
      ['Aller au garage', .8, 'Le garagiste te fait un prix : c\'est son père que tu vas voir le mardi.', 'Le garage te coûte une semaine de salaire. Pâtes jusqu\'à la fin du mois.'],
      ['Demander une avance à l\'agence', .4, 'L\'agence accepte, à ta grande surprise. Il paraît que tu es « un pilier ».', 'L\'agence répond que « ce n\'est pas possible actuellement ». Tu connais la chanson.']] },
    { t: 'M. Petit est tombé dans sa salle de bains. Il est conscient, mais il refuse d\'aller à l\'hôpital : « Je n\'en ressortirai pas », dit-il.', c: [
      ['Appeler les secours quand même', .7, 'Les pompiers arrivent. Rien de cassé, juste une grosse frayeur. Sa fille t\'appelle pour te remercier.', 'Il t\'en veut pendant des semaines. Mais il est vivant, et c\'est ce qui compte.'],
      ['Le relever avec précaution', .5, 'Tu le relèves doucement et tu vérifies tout. Il va bien. Il te fait promettre de ne rien dire à sa fille.', 'Tu te fais mal au dos en le relevant. Lui va bien. Toi, moins.'],
      ['Appeler sa fille', .6, 'Sa fille arrive et le convainc. Il part à l\'hôpital en râlant, et il rentre deux jours plus tard.', 'Sa fille ne répond pas. Tu restes deux heures de plus avec lui.']] },
    { t: 'La famille de Mme Durand t\'accuse d\'avoir volé sa broche en or. La broche est dans la boîte à sucre, comme toutes les semaines.', c: [
      ['Chercher la broche devant eux', .8, 'Tu ouvres la boîte à sucre : la broche est là. Le fils s\'excuse, gêné, pour la troisième fois de l\'année.', 'Cette fois, elle n\'est pas dans la boîte à sucre. Elle est dans le congélateur. La famille te regarde de travers.'],
      ['Laisser l\'agence gérer', .5, 'L\'agence défend ta parole. La broche réapparaît, dans la boîte à sucre.', 'L\'agence te change de secteur « par précaution ». Tu perds une dame que tu adorais.'],
      ['Leur dire ce que tu penses', .4, 'Tu leur dis qu\'ils ne viennent jamais et qu\'ils ne savent rien. Silence. Le fils vient le dimanche suivant.', 'Ils se plaignent de ton insolence à l\'agence. Ton responsable soupire très fort.']] }],
  kine: [
    { t: 'Un patient vient pour son dos. Il veut que tu le « fasses craquer ». Tu es kiné, et il n\'est pas un vieux meuble.', c: [
      ['Lui expliquer et faire tes exercices', .65, 'Il râle, mais il fait ses exercices. Trois semaines plus tard, il n\'a plus mal. Il t\'envoie toute sa famille.', 'Il trouve ça nul et va voir un rebouteux. Il revient avec le dos encore plus de travers.'],
      ['Lui faire un massage et voilà', .7, 'Il ressort détendu comme un chat au soleil. Il reprend rendez-vous pour toute l\'année.', 'Il ressort détendu, mais toujours avec mal au dos. Il te laisse un avis : « sympa mais inefficace ».'],
      ['Lui donner des exercices à faire chez lui', .4, 'Miracle : il les fait, et il guérit tout seul. Tu perds un client, mais tu gagnes son estime.', 'Il ne fait rien chez lui, évidemment. Il revient en disant que ta méthode ne marche pas.']] },
    { t: 'Tu as trois patients sur trois tables en même temps, et une demi-heure de retard. Le quatrième soupire très fort dans la salle d\'attente.', c: [
      ['Continuer à la chaîne', .6, 'Tu gères tout de front. Tu es la pieuvre de la rééducation.', 'Tu oublies un patient sous la lampe chauffante. Il ressort rouge comme une écrevisse, mais très détendu.'],
      ['Prendre le temps avec chacun', .7, 'Tu finis à 21 h, mais tes patients t\'adorent. Ton comptable, un peu moins.', 'Le quatrième part avant son tour en claquant la porte.'],
      ['Annuler le dernier rendez-vous', 1, 'Tu annules. Il te reste une soirée entière. Tu ne sais plus quoi en faire.', '', 'n']] },
    { t: 'Une mamie fait sa rééducation après une prothèse de hanche. Elle veut absolument remarcher pour le mariage de sa petite-fille, dans deux mois.', c: [
      ['Te donner à fond pour elle', .65, 'Deux mois de séances acharnées. Elle danse au mariage. Elle t\'envoie la vidéo, et tu pleures un peu.', 'Elle progresse, mais pas assez vite. Elle va au mariage avec un déambulateur, et elle danse quand même, assise.'],
      ['Jouer la prudence', .8, 'Pas de risque inutile. Elle marche au mariage avec une canne, fière comme une reine.', 'Elle trouve que ça ne va pas assez vite. Elle force toute seule chez elle et elle tombe. Retour à la case départ.']] }],
  pharma: [
    { from: 1945, t: 'Un client exige des antibiotiques sans ordonnance pour son rhume. « Je les prends toujours, ça marche ! »', c: [
      ['Refuser et lui expliquer', .6, 'Tu lui expliques que ça ne marche pas sur les virus. Il repart avec du miel et du respect pour toi.', 'Il repart furieux et va crier dans la pharmacie d\'en face. On lui dit la même chose.'],
      ['Lui vendre un spray pour la gorge', .8, 'Il repart content avec son spray. Ton patron te félicite pour le panier moyen.', 'Il revient la semaine suivante : le spray n\'a rien fait. Le rhume est passé tout seul, mais il veut être remboursé.'],
      ['L\'envoyer chez le médecin', .5, 'Le médecin lui dit la même chose que toi. Il revient s\'excuser.', 'Le médecin ne peut pas le recevoir avant trois semaines. Il revient te le reprocher.']] },
    { t: 'Une ordonnance bizarre : l\'écriture du médecin est illisible, et la dose te paraît énorme.', c: [
      ['Appeler le médecin', .75, 'Le médecin vérifie : il s\'était trompé d\'un zéro. Tu viens peut-être d\'éviter un drame. Il te remercie, un peu gêné.', 'Le médecin est injoignable. Le patient attend une heure dans la pharmacie, et il n\'est pas content.'],
      ['Deviner au mieux', .5, 'Tu avais bien deviné. Le patient repart sans rien savoir.', 'Tu avais mal deviné. Le patient revient avec des effets secondaires. Rien de grave, mais tu ne dors pas de la nuit.'],
      ['Refuser de délivrer', .6, 'Le patient revient le lendemain avec une ordonnance lisible. Tout le monde est content, sauf lui.', 'Le patient fait un scandale. C\'était le maire.']] },
    { t: 'Quinze personnes dans la file, et le client au comptoir te raconte toute l\'histoire de sa sciatique.', c: [
      ['Écouter jusqu\'au bout', .6, 'Il repart soulagé, juste d\'avoir parlé. Les autres ont râlé, mais tu es la pharmacie du quartier.', 'Pendant ce temps, la file sort de la pharmacie. Ton patron te fait de grands signes.'],
      ['Le couper poliment', .7, 'Tu le coupes avec gentillesse. La file avance. Il reviendra te raconter la suite demain.', 'Il est vexé. Il ira à la pharmacie concurrente, avec sa sciatique et sa mutuelle.']] }],
  dentiste: [
    { t: 'Un patient terrorisé tremble sur le fauteuil. Il n\'est pas venu depuis quinze ans. Il te supplie de ne pas utiliser la roulette.', c: [
      ['Le rassurer longuement', .7, 'Tu lui expliques tout et tu le fais rire. Il ne sent rien, et il reprend rendez-vous. Une première depuis quinze ans.', 'Il se calme, mais au premier bruit de roulette il s\'enfuit. Avec la serviette autour du cou.'],
      ['Faire vite, il ne sentira rien', .55, 'Trois minutes et c\'est fini. Il ne s\'est rendu compte de rien. Toi, tu as besoin d\'un café.', 'Il mord. Ton doigt. Fort.']] },
    { from: 2012, t: 'Une patiente veut des dents parfaitement blanches, « comme sur Instagram ». Ses dents sont saines, mais elle insiste.', c: [
      ['Lui conseiller un simple détartrage', .5, 'Elle repart avec des dents propres et un sourire naturel. Ses amies lui demandent son secret.', 'Elle part se faire poser des facettes à l\'étranger. Elle revient six mois plus tard, avec des problèmes.'],
      ['Lui faire un blanchiment', .8, 'Ses dents brillent. Elle te fait de la pub sur ses réseaux, et ton agenda se remplit.', 'Elle trouve ses dents trop blanches. Elle ressemble à un présentateur télé. Elle n\'est pas contente.']] },
    { t: 'Une dent de sagesse à arracher. Elle est couchée, bien accrochée, et elle résiste comme une huître.', c: [
      ['Insister à la force du poignet', .6, 'Elle finit par céder, dans un bruit que tu n\'oublieras jamais. Le patient non plus.', 'Elle se casse en trois morceaux. Une heure de plus. Le patient a une joue de hamster pendant une semaine.'],
      ['L\'envoyer chez un chirurgien', .8, 'Le chirurgien s\'en charge. Le patient te remercie de ne pas avoir joué au héros.', 'Le chirurgien a trois mois d\'attente. Le patient avale des antalgiques en pensant très fort à toi.']] }],
  veto: [
    { t: 'Un chien de 50 kilos refuse de monter sur la table. Son maître te dit : « Il est très gentil, il n\'a jamais mordu personne. »', c: [
      ['L\'approcher doucement avec une friandise', .65, 'Il mange la friandise et pose sa tête sur tes genoux. C\'est ton nouveau meilleur ami.', 'Il mange la friandise. Puis ta manche.'],
      ['Lui mettre une muselière', .8, 'Muselière, examen, vaccin, terminé. Le maître est vexé, mais tu as encore tous tes doigts.', 'Le maître s\'offusque : « Vous le traitez comme un criminel ! » Il change de vétérinaire.']] },
    { from: 1950, t: 'Une dame arrive avec son hamster qui « ne va pas bien ». Il ne bouge plus du tout. Depuis hier.', c: [
      ['Lui annoncer la nouvelle avec douceur', .8, 'Tu lui annonces avec tact. Elle pleure, tu lui tends un mouchoir. Elle te remercie pour ta gentillesse.', 'Le fou rire nerveux te monte à la gorge. Tu tiens bon, mais de justesse.'],
      ['L\'examiner quand même, pour la forme', .5, 'Tu prends le temps, sérieusement. Elle sent que tu as tout vérifié, et ça la console.', 'Tu factures la consultation. Elle laisse un avis : « Il m\'a fait payer pour un hamster mort. »']] },
    { t: 'Un éleveur t\'appelle : une vache a du mal à vêler. Il est 3 h du matin, il pleut, et la ferme est à quarante minutes.', c: [
      ['Y aller tout de suite', .7, 'Tu arrives à temps. Le veau naît à l\'aube, sous la pluie. L\'éleveur te sert une goutte de gnôle. Tu as de la bouse jusqu\'aux épaules, et le cœur léger.', 'Tu arrives trop tard pour le veau, mais la vache est sauvée. L\'éleveur te serre la main en silence.'],
      ['Le guider par téléphone', .4, 'Il réussit tout seul avec tes conseils. Il est fier comme jamais. Toi, tu te rendors.', 'Ça se passe mal. Tu y vas quand même, une heure plus tard, la culpabilité au ventre.']] }]
};
const R27_G = {
  hop: [{ t: 'À 3 h du matin, le patient de la chambre 7 fait un malaise. Le médecin de garde dort à l\'autre bout de l\'hôpital.', c: [
      ['Gérer en attendant le médecin', .65, 'Tu stabilises le patient avant l\'arrivée du médecin. Il te dit juste « bien joué ». Venant de lui, c\'est une médaille.', 'Le médecin arrive et reprend tout en soupirant. Le patient va bien. Ton ego, moins.'],
      ['Réveiller le médecin', .7, 'Il arrive en courant, en pyjama. Le patient est sauvé.', 'Il arrive, regarde, et dit : « Vous me réveillez pour ça ? » Le patient avait juste faim.']] },
    { t: 'Nuit calme. Trop calme. Ta collègue vient de prononcer le mot interdit : « Tiens, c\'est calme, ce soir. »', c: [
      ['Lui lancer un regard noir', .3, 'Miracle : la nuit reste calme. Vous finissez les mots croisés.', 'Trois entrées, deux chutes et une alarme incendie dans l\'heure qui suit. Elle ne le dira plus jamais.'],
      ['Toucher du bois', .5, 'Tu touches du bois. Ça marche : tu peux même manger chaud.', 'Tu touches du bois. Le bois est en plastique. Nuit infernale.']] }],
  veto: [{ t: 'Urgence de nuit : un chat a avalé un élastique à cheveux. Peut-être deux. Ses propriétaires ne savent pas combien il y en avait.', c: [
      ['Opérer', .7, 'Tu en retires quatre. Et une bague. Le chat te regarde avec mépris, mais il est sauvé.', 'L\'opération se passe bien, mais le chat recommence la semaine suivante.'],
      ['Attendre et surveiller', .5, 'L\'élastique ressort tout seul, par la voie naturelle. Fin glorieuse.', 'Il faut opérer quand même, à 5 h du matin.']] }],
  pharma: [{ t: 'Pharmacie de garde : à 2 h du matin, un homme sonne pour acheter des pastilles à la menthe.', c: [
      ['Le servir avec le sourire', 1, 'Tu le sers. Il te souhaite bonne nuit. Tu ne te rendors pas.', '', 'n'],
      ['Lui expliquer le principe d\'une garde', .5, 'Il s\'excuse et repart. La prochaine urgence est une vraie : tu aides une maman dont le bébé a de la fièvre.', 'Il ne comprend pas. Il revient à 4 h pour du dentifrice.']] }]
};
function r27Res(ch) {
  const pc = r27PC(); if (!pc) return ['…', 'n'];
  const [, p, ok, ko, tone] = ch;
  if (tone) return [ok, tone];
  if (chance(Math.min(.95, p + pc.rep / 400))) { pc.rep = clamp(pc.rep + rnd(1, 3)); pc.pat++; fx({ happy: 2 }); return [ok, 'g']; }
  pc.rep = clamp(pc.rep - rnd(1, 3)); fx({ happy: -3 }); return [ko, 'b'];
}
const r27Pool = tab => tab.filter(x => !x.from || yearNow() >= x.from);
function r27Ev(id, title, getTab) {
  ev({ id, title, keep: true, if: isSoin,
    init: () => { const L = r27Pool(getTab()); return { i: getTab().indexOf(pick(L)) }; },
    t: (s, c) => (getTab()[c.i] || getTab()[0]).t,
    c: [0, 1, 2].map(k => [(s, c) => (getTab()[c.i] || getTab()[0]).c[k][0], (s, c) => r27Res((getTab()[c.i] || getTab()[0]).c[k]), (s, c) => !!(getTab()[c.i] || getTab()[0]).c[k]]) });
}
r27Ev('r27_jour', 'Ta journée', () => { const id = S.p.job ? S.p.job.id : 'infirmier'; return r27Hop() ? R27_HOP.concat(R27_J[id]) : R27_J[id] || R27_J.kine; });
r27Ev('r27_garde', 'La garde', () => r27Is('veto') ? R27_G.veto : r27Is('pharma') ? R27_G.pharma : R27_G.hop);

/* ---------- Les actions ---------- */
PRO_ACTS.soin = (j, pc) => {
  const L = [], y = yearNow(), id = j.id;
  const jour = { infirmier: 'Faire ta journée dans le service', aidesoin: 'Faire ta journée dans le service', aidedom: 'Faire ta tournée chez tes bénéficiaires', kine: 'Enchaîner les séances', pharma: 'Tenir le comptoir', dentiste: 'Faire tes soins du jour', veto: 'Faire tes consultations' }[id];
  L.push({ n: jour, d: 'Le quotidien, ses imprévus et ses petites victoires', ic: 'clock', run: () => { if (lim('r27jour', 4)) return ['Tu as assez donné cette année. Ton dos aussi.', 'x']; r27Fat(pc, 6); queue('r27_jour'); return proAct(pc, ['', 'q']); } });
  if (['infirmier', 'aidesoin', 'veto', 'pharma'].includes(id) && !(pc.own && id === 'infirmier')) L.push({ n: id === 'pharma' ? 'Assurer la pharmacie de garde' : 'Faire une garde de nuit', d: 'Mieux payée, et beaucoup plus longue', ic: 'moon', run: () => { if (lim('r27garde', 2)) return ['Deux gardes cette année, ton horloge interne est déjà cassée.', 'x']; r27Fat(pc, 10); const g = EM(150); fx({ money: g }); queue('r27_garde'); return proAct(pc, ['', 'q']); } });
  L.push({ n: 'Poser des congés', d: 'Souffler un peu, si on te laisse', ic: 'sun', run: () => {
    if (lim('r27conge', 1)) return ['Tu as déjà posé tes congés cette année.', 'x'];
    if (r27Hop() && y >= 2000 && !pc.own && chance(.35)) { fx({ happy: -4 }); return ['Congés refusés : sous-effectif. Ta cadre te promet « l\'année prochaine ». Elle dit ça tous les ans.', 'b']; }
    pc.fat = clamp(pc.fat - 30); fx({ happy: 6, health: 2 }); return [pick(['Deux semaines sans sonnette, sans planning, sans personne qui t\'appelle par ton prénom en criant. Tu revis.', 'Tu dors douze heures la première nuit. La deuxième aussi. Ton corps avait des choses à te dire.']), 'g']; } });
  if (id === 'infirmier' && pc.rank >= 1 && !pc.spec && !pc.own && y >= 1950) L.push({ n: 'Passer une spécialisation', d: 'Bloc opératoire, anesthésie ou enfants', ic: 'cap', run: () => { if (lim('r27spec', 1)) return ['Une formation par an, pas plus.', 'x']; queue('r27_spec'); return proAct(pc, ['', 'q']); } });
  if (id === 'kine' && pc.rank >= 1) L.push({ n: 'Soigner des sportifs', d: 'Le bord du terrain, les entorses, le réseau', ic: 'trophy', run: () => { if (lim('r27sport', 1)) return ['Ton week-end est déjà pris par le club.', 'x']; queue('r27_sport'); return proAct(pc, ['', 'q']); } });
  if (['infirmier', 'aidesoin', 'aidedom'].includes(id) && y >= 1968 && !pc.own) L.push({ n: 'Faire grève', d: 'Salaires, effectifs, conditions de travail', ic: 'hand', run: () => { if (lim('r27greve', 1)) return ['Une grève par an, c\'est déjà beaucoup pour ton compte en banque.', 'x']; queue('r27_greve'); return proAct(pc, ['', 'q']); } });
  const shady = { dentiste: ['Recommander des implants à tout le monde', 'Même à ceux qui n\'en ont pas besoin', 15000], kine: ['Gonfler tes actes à la Sécu', 'Des séances un peu imaginaires', 8000], pharma: ['Vendre des compléments « miracles »', 'Légal, mais pas très glorieux', 6000], infirmier: ['Gonfler tes actes à la Sécu', 'Des soins un peu imaginaires', 7000] }[id];
  if (shady && y >= 1945 && (id !== 'infirmier' || pc.own) && (id !== 'pharma' || pc.rank >= 2 || pc.own)) L.push({ n: shady[0], d: shady[1], ic: 'coin', danger: 1, run: () => {
    if (lim('r27shady', 1)) return ['Une fois par an, c\'est déjà trop.', 'x'];
    const g = EM(shady[2]); fx({ money: g }); if (id !== 'pharma') pc.shady++;
    return proAct(pc, [`Tu gagnes ${fmt(g)} de plus cette année. Ta conscience, elle, a pris des congés.`, 'n']); } });
  const own = { infirmier: [1, 'Passer en libéral', 8000, `Cabinet infirmier ${S.p.last}`, 1950], aidesoin: [2, 'Monter ta boîte d\'aide à domicile', 25000, `${S.p.last} Services à domicile`, 1980], aidedom: [2, 'Monter ta boîte d\'aide à domicile', 25000, `${S.p.last} Services à domicile`, 1980], kine: [2, 'Ouvrir ton cabinet', 50000, `Cabinet de kiné ${S.p.last}`, 1946], dentiste: [2, 'Ouvrir ton cabinet', 150000, `Cabinet dentaire ${S.p.last}`, 1892], veto: [2, 'Ouvrir ta clinique vétérinaire', 120000, `Clinique vétérinaire ${S.p.last}`, 1800], pharma: [2, 'Racheter une officine', 400000, `Pharmacie ${S.p.last}`, 1803] }[id];
  if (own && !pc.own && pc.rank >= own[0] && y >= own[4]) L.push({ n: own[1], d: `Ta mise : ${fmt(EM(own[2]))}`, ic: 'home', danger: 1, run: () => {
    const c = EM(own[2]); if (S.p.money < c) return [`Il te faut ${fmt(c)}.`, 'x'];
    fx({ money: -c, happy: 10 }); pc.own = own[3]; pc.cab = 1; proRetitle(j);
    return proAct(pc, [pick([`Tu t'installes : ${own[3]}. Ta plaque sur la porte, ton nom sur les factures, et ton comptable dans ta vie pour toujours.`, `${own[3]} ouvre ses portes. Le premier jour, deux patients. Le deuxième, ta mère et ta tante. Ça viendra.`]), 'big']); } });
  return L;
};

/* ---------- L'année : fatigue, galères, scandales ---------- */
PRO_YEAR.soin = (j, pc) => {
  const y = yearNow(), id = j.id, p = S.p;
  if (pc.pat >= 4) pc.rep = clamp(pc.rep + 2);
  pc.pat = 0;
  if (pc.fat >= 70 && chance(.55)) { queue('r27_burnout'); pc.fat = clamp(pc.fat - 25); return; }
  pc.fat = clamp(pc.fat - 20);
  if (r27Hop() && y >= 2020 && y <= 2021 && !p.flags.r27covid) { p.flags.r27covid = 1; queue('r27_covid'); return; }
  const L = ['r27_erreur', 'r27_merci'];
  if (r27Hop() || (id === 'pharma' && y >= 1970)) L.push('r27_agression');
  if (r27Is('aidesoin', 'aidedom') && y >= 1980) L.push('r27_maltraitance', 'r27_heritage');
  if (id === 'pharma' && y >= 1970) L.push('r27_ordo');
  if (r27Hop() && y >= 1995 && !pc.own) L.push('r27_fermeture');
  if (pc.shady > 0 && y >= 1945) L.push('r27_fraude', 'r27_fraude');
  if (chance(.4)) queue(pick(L));
};
ev({ id: 'r27_spec', title: 'La spécialisation', keep: true, if: isSoin,
  t: () => 'Ton hôpital accepte de financer une spécialisation. Deux ans de formation, puis un nouveau métier. Laquelle te tente ?',
  c: [['Bloc opératoire', () => r27Spec('bloc', 'Te voilà au bloc opératoire : masque, musique du chirurgien et blagues de vestiaire à 7 h du matin.')],
    ['Anesthésie', () => r27Spec('anesth', 'Te voilà en anesthésie : c\'est toi qui endors les gens. Le seul métier où l\'on te remercie de faire dormir.')],
    ['Enfants (puériculture)', () => r27Spec('puer', 'Te voilà en puériculture : des bébés, des parents épuisés, et du vomi sur ta blouse. Tu adores.')]] });
function r27Spec(k, txt) { const j = S.p.job, pc = r27PC(); if (!pc) return ['…', 'n']; pc.spec = k; pc.base = Math.round(pc.base * 1.2); pc.rep = clamp(pc.rep + 8); proRetitle(j, true); return [txt, 'big']; }
ev({ id: 'r27_sport', title: 'Le bord du terrain', keep: true, if: isSoin,
  t: () => 'Le club de rugby du coin cherche un kiné pour les matchs du week-end. Payé en saucisses et en bières.',
  c: [['Accepter', () => { const pc = r27PC(); pc.rep = clamp(pc.rep + 5); r27Fat(pc, 5); if (pc.rank >= 2 && chance(.25)) { pc.rep = clamp(pc.rep + 10); return ['Un club professionnel te repère au bord du terrain. Il te confie ses joueurs blessés. Ton agenda explose.', 'big']; } return ['Tu passes tes week-ends au bord du terrain. Les joueurs t\'adorent, et ton carnet d\'adresses grossit.', 'g']; }],
    ['Refuser, tes week-ends sont sacrés', () => ['Tu gardes tes week-ends. Le club trouve un étudiant. Il le paie aussi en saucisses.', 'n']]] });
ev({ id: 'r27_greve', title: 'La grève', keep: true, if: isSoin,
  t: () => G('Ton syndicat appelle à la grève : salaires, effectifs, conditions de travail. Comme souvent dans le soin, tu es réquisitionné, alors tu travailles avec un brassard « en grève ».', 'Ton syndicat appelle à la grève : salaires, effectifs, conditions de travail. Comme souvent dans le soin, tu es réquisitionnée, alors tu travailles avec un brassard « en grève ».'),
  c: [['Manifester sur ton jour de repos', () => { const pc = r27PC(); r27Fat(pc, 5); if (chance(.35)) { pc.base = Math.round(pc.base * 1.05); proRetitle(S.p.job, true); fx({ happy: 8 }); return ['La mobilisation paie : une revalorisation est annoncée. Ton salaire augmente un peu. Un tout petit peu, mais quand même.', 'g']; } fx({ happy: -2 }); return ['Le ministère promet « des mesures ». Personne n\'y croit, mais vous étiez beaux dans la rue.', 'n']; }],
    ['Rester discret', () => ['Tu ne manifestes pas. Tes collègues te regardent un peu de travers à la pause café.', 'n']]] });
ev({ id: 'r27_burnout', title: 'Le mur', keep: true, if: isSoin,
  t: () => 'Ce matin, tu n\'arrives pas à sortir de ta voiture sur le parking. Tu restes là, les mains sur le volant, pendant une heure.',
  c: [['Prendre un arrêt maladie', () => { const pc = r27PC(); pc.fat = 0; pc.rep = clamp(pc.rep - 3); fx({ happy: 5 }); return ['Ton médecin t\'arrête un mois. Les premiers jours, tu dors. Ensuite, tu te demandes pourquoi tu fais ce métier. Puis tu t\'en souviens.', 'n']; }],
    ['Y aller quand même', () => { const pc = r27PC(); r27Fat(pc, 10); fx({ health: -8, happy: -8 }); return ['Tu y vas. Tu fais tout comme un robot. Le soir, tu ne te souviens de rien.', 'b']; }],
    ['Tout plaquer et changer de vie', () => { quitJob('job'); fx({ happy: 10 }); return ['Tu démissionnes. Tes collègues t\'offrent un pot de départ et une carte pleine de « tu as raison ». Certains t\'envient.', 'big']; }]] });
const R27_ERR = {
  infirmier: 'En relisant un dossier, tu te rends compte que tu as donné la mauvaise dose à un patient ce matin. Il va bien, pour l\'instant.',
  aidesoin: 'Un patient que tu devais surveiller est tombé de son lit pendant que tu courais ailleurs. Il a une bosse, et sa famille est furieuse.',
  aidedom: 'Tu as oublié de donner ses médicaments à M. Garnier hier. Sa fille vient de s\'en rendre compte.',
  kine: 'Un patient s\'est fait une déchirure pendant un exercice que tu lui as fait faire. Il parle d\'avocat.',
  pharma: 'Tu as délivré le mauvais médicament : deux noms presque identiques, deux boîtes presque pareilles. La patiente te rappelle, inquiète.',
  dentiste: 'Tu as soigné la mauvaise dent. La bonne fait toujours mal, et la mauvaise a maintenant un plombage.',
  veto: 'Tu as vacciné le mauvais chat : il y avait deux chats roux dans la salle d\'attente.'
};
ev({ id: 'r27_erreur', title: 'L\'erreur', keep: true, if: isSoin,
  t: () => R27_ERR[S.p.job.id] || R27_ERR.infirmier,
  c: [['Tout déclarer et assumer', () => { const pc = r27PC(); if (chance(.7)) { pc.rep = clamp(pc.rep - 2); return ['Tu déclares l\'erreur. Enquête interne, réunion, tableau Excel. On te remercie pour ta transparence, et la procédure change.', 'n']; } pc.rep = clamp(pc.rep - 6); fx({ happy: -8 }); return ['Tu déclares tout. Une plainte est déposée quand même. Six mois de boule au ventre, puis l\'affaire est classée.', 'b']; }],
    ['Rattraper le coup discrètement', () => { const pc = r27PC(); if (chance(.55)) return ['Tu rattrapes le coup en silence. Personne ne saura. Sauf toi, à 3 h du matin.', 'n']; pc.rep = clamp(pc.rep - 15); pc.err++; fx({ happy: -10 }); return ['Un collègue a tout vu. L\'erreur remonte, ta dissimulation aussi. Sanction disciplinaire, et ta réputation en prend un sacré coup.', 'b']; }]] });
const R27_MERCI = {
  veto: 'Un petit garçon passe à la clinique pour t\'offrir un dessin : son chien, guéri, avec toi à côté, en cape de super-héros.',
  pharma: 'Une vieille dame t\'apporte une boîte de chocolats. Elle dit que tu es la seule personne qui lui parle de la semaine.',
  dentiste: 'Un ancien patient terrorisé revient pour son contrôle, souriant. Il dit qu\'il n\'a plus peur, grâce à toi.',
  kine: 'Une ancienne patiente t\'envoie une photo d\'elle à l\'arrivée d\'un marathon. Il y a deux ans, elle ne marchait plus.',
  def: 'Un ancien patient revient avec un énorme bouquet et une boîte de chocolats. Il te cherche, toi.'
};
ev({ id: 'r27_merci', title: 'Merci', keep: true, if: isSoin,
  t: () => R27_MERCI[S.p.job.id] || (r27Is('aidedom') ? 'La fille de M. Petit t\'écrit une longue lettre. Grâce à toi, son père a pu rester chez lui jusqu\'au bout, comme il le voulait.' : R27_MERCI.def),
  c: [['Savourer ce moment', () => { const pc = r27PC(); pc.rep = clamp(pc.rep + 3); fx({ happy: 10 }); return ['Tu vas pleurer cinq minutes dans la réserve, puis tu reprends ton travail. C\'est pour ça que tu fais ce métier.', 'g']; }]] });
ev({ id: 'r27_agression', title: 'L\'agression', keep: true, if: isSoin,
  t: () => r27Is('pharma') ? 'Un homme exige des médicaments sans ordonnance. Devant ton refus, il renverse le présentoir et te menace.' : 'Aux urgences, un homme ivre te bouscule et te menace parce qu\'il attend depuis six heures.',
  c: [['Porter plainte', () => { fx({ happy: -3 }); if (chance(.5)) return ['Tu portes plainte, et ta direction te soutient. Il est condamné à du sursis. Tu te sens un peu mieux.', 'n']; return ['Tu portes plainte. On te répond que « ça fait partie du métier ». Ça ne devrait pas.', 'b']; }],
    ['Laisser tomber', () => { fx({ happy: -6 }); return ['Tu laisses tomber. Tu rentres chez toi, et tu y penses toute la nuit.', 'b']; }]] });
ev({ id: 'r27_maltraitance', title: 'Ce que tu as vu', keep: true, if: isSoin,
  t: () => r27Is('aidedom') ? 'Chez un monsieur que tu accompagnes, tu découvres que son neveu vide son compte en banque chaque mois.' : 'Dans ton établissement, des résidents restent des heures sans être changés, faute de personnel. La direction parle de « rationalisation ».',
  c: [['Faire un signalement', () => { const pc = r27PC(); if (chance(.6)) { pc.rep = clamp(pc.rep + 6); fx({ happy: 6 }); return [r27Is('aidedom') ? 'Tu fais un signalement. La justice place le monsieur sous protection et le neveu doit rendre des comptes. Le monsieur te serre longuement la main.' : 'Ton signalement remonte jusqu\'aux autorités de santé. Inspection, embauches, article dans la presse. Ta direction te déteste, mais les résidents vont mieux.', 'big']; } pc.rep = clamp(pc.rep - 8); fx({ happy: -5 }); return ['Ton signalement se perd dans les tiroirs. Ta direction te convoque pour « manque de loyauté ».', 'b']; }],
    ['En parler d\'abord aux collègues', () => { if (chance(.5)) { fx({ happy: 5 }); return ['Vous écrivez une lettre collective. La direction recule, et les choses bougent un peu.', 'g']; } return [G('Tes collègues ont peur pour leur poste. Tu restes seul avec ce que tu as vu.', 'Tes collègues ont peur pour leur poste. Tu restes seule avec ce que tu as vu.'), 'b']; }],
    ['Fermer les yeux', () => { fx({ happy: -10 }); return ['Tu fermes les yeux. Tu les rouvres chaque nuit.', 'b']; }]] });
ev({ id: 'r27_heritage', title: 'Le testament', keep: true, if: isSoin,
  t: () => 'Mme Lopez, que tu accompagnes depuis des années, t\'annonce qu\'elle veut te léguer sa maison. Ses enfants ne viennent jamais la voir.',
  c: [['Refuser gentiment', () => { const pc = r27PC(); pc.rep = clamp(pc.rep + 5); fx({ happy: 3 }); return ['Tu refuses : la loi interdit aux soignants d\'hériter de leurs patients, et c\'est ton honneur. Elle t\'offre un pot de confiture à la place. C\'est le plus beau des cadeaux.', 'g']; }],
    ['Accepter', () => { const pc = r27PC(); if (chance(.2)) { const g = EM(150000); fx({ money: g }); pc.rep = clamp(pc.rep - 10); return [`Elle meurt deux ans plus tard. Ses enfants réapparaissent avec un avocat, mais ils renoncent. Tu touches ${fmt(g)}. Tes collègues ne te parlent plus de la même façon.`, 'n']; } pc.rep = clamp(pc.rep - 40); fx({ happy: -12 }); return ['Ses enfants attaquent le testament pour abus de faiblesse. La justice l\'annule. Tu perds la maison, et ta réputation avec.', 'b']; }]] });
ev({ id: 'r27_ordo', title: 'L\'ordonnance', keep: true, if: isSoin,
  t: () => 'Une ordonnance pour des antidouleurs très puissants. Le tampon est flou, la signature tremble, et le client est très nerveux.',
  c: [['Appeler le médecin', () => { const pc = r27PC(); pc.rep = clamp(pc.rep + 4); return ['Le médecin confirme : c\'est un faux. Tu refuses de délivrer. Le client part en courant, sans son ordonnance.', 'g']; }],
    ['Délivrer, pour éviter les histoires', () => { const pc = r27PC(); if (chance(.6)) { pc.rep = clamp(pc.rep - 12); return ['Trois semaines plus tard, la police te pose des questions sur cette ordonnance. Tu n\'as pas de bonne réponse.', 'b']; } return ['Rien ne se passe. Tu y penses quand même, chaque fois qu\'il y a un fait divers.', 'n']; }]] });
ev({ id: 'r27_fermeture', title: 'La fermeture', keep: true, if: isSoin,
  t: () => 'La direction annonce la fermeture de ton service, pour des raisons budgétaires. Les patients seront envoyés à l\'hôpital voisin, à 40 kilomètres.',
  c: [['Te battre avec le collectif', () => { fx({ happy: -2 }); if (chance(.3)) { const pc = r27PC(); pc.rep = clamp(pc.rep + 8); return ['Pétition, manifestation, journalistes : le service est sauvé. Pour cette fois.', 'big']; } return [G('Malgré la lutte, le service ferme. Tu es muté à l\'autre bout du département.', 'Malgré la lutte, le service ferme. Tu es mutée à l\'autre bout du département.'), 'b']; }],
    ['Accepter la mutation', () => ['Tu changes de service. Nouveaux collègues, nouveaux couloirs, mêmes problèmes.', 'n']]] });
ev({ id: 'r27_fraude', title: 'Le contrôle', keep: true, if: isSoin,
  t: () => 'La Sécurité sociale t\'envoie un courrier recommandé : contrôle de tous tes actes des trois dernières années.',
  c: [['Coopérer et tout montrer', () => { const pc = r27PC(); const n = pc.shady; pc.shady = 0; if (n >= 2 || chance(.5)) { const c = Math.min(S.p.money, EM(15000 * Math.max(1, n))); fx({ money: -c, happy: -10 }); pc.rep = clamp(pc.rep - 15); return [`Ils trouvent tout. Tu dois rembourser ${fmt(c)}, avec des pénalités. Ton nom passe dans le journal local.`, 'b']; } return ['Ils trouvent quelques anomalies, mais rien de grave. Avertissement. Tu as eu chaud.', 'n']; }],
    ['Prendre un bon avocat', () => { const pc = r27PC(); const c = Math.min(S.p.money, EM(8000)); fx({ money: -c }); pc.shady = 0; if (chance(.6)) return [`Ton avocat te coûte ${fmt(c)}, mais il trouve un vice de procédure. Tu t'en sors. Ton comptable te regarde différemment.`, 'n']; pc.rep = clamp(pc.rep - 25); fx({ happy: -12 }); return ['Même ton avocat ne peut rien faire. Interdiction d\'exercer pendant six mois, et une amende salée.', 'b']; }]] });
ev({ id: 'r27_covid', title: 'La vague', keep: true, if: isSoin,
  t: () => 'Mars 2020 : un virus inconnu remplit ton service. Pas assez de masques, pas assez de lits. À 20 h, les gens applaudissent aux fenêtres.',
  c: [['Aller au front', () => { const pc = r27PC(); pc.rep = clamp(pc.rep + 15); r27Fat(pc, 30); fx({ health: -6, happy: -4, money: EM(1500) }); if (!S.p.sick && chance(.3)) S.p.sick = { name: 'le Covid', sev: 1, min: 70, cause: 'du Covid, attrapé au travail.' }; return ['Des mois de folie. Tu tiens bon. Tu reçois une prime, une médaille en chocolat et des insomnies en bonus.', 'big']; }],
    ['Exiger du matériel de protection', () => { const pc = r27PC(); r27Fat(pc, 20); if (chance(.5)) { pc.rep = clamp(pc.rep + 8); return ['Ta colère fait bouger la direction. Les masques arrivent, et tu passes au journal télévisé.', 'g']; } return ['On te répond qu\'il n\'y en a pas. Tu fabriques ta surblouse avec un sac-poubelle.', 'b']; }]] });
