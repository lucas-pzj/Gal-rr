/* ===== GALÈRE v3 — activités, adaptées à chaque époque ===== */
const ACT_CATS = [['sante', 'Corps & santé'], ['sport', 'Sport'], ['esprit', 'Esprit & culture'], ['fun', 'Sorties'], ['look', 'Look'], ['amour', 'Amour'], ['argent', 'Argent & jeux'], ['voyage', 'Voyages'], ['papiers', 'Papiers'], ['animaux', 'Animaux'], ['illegal', 'Illégal'], ['prison', 'Prison']];
const ageReq = n => ({ ok: p => p.age >= n, why: () => `Dès ${n} ans` });
const pay = (c, ifPoor) => { if (S.p.age >= 18 && S.p.money < c) return ifPoor || 'Pas assez d\'argent.'; if (S.p.age >= 18 && c) fx({ money: -c }); return null; };
const cap1 = t => t ? t[0].toUpperCase() + t.slice(1) : t;
const EB = () => eraBucket();
const EB_ORDER = ['prehist', 'antiq', 'moyen', 'ancien', 'xix', 'xx', 'modern'];
const byEra = o => { const k = EB(); if (o[k] != null) return o[k]; const i = EB_ORDER.indexOf(k); for (let j = i - 1; j >= 0; j--) if (o[EB_ORDER[j]] != null) return o[EB_ORDER[j]]; for (let j = i + 1; j < EB_ORDER.length; j++) if (o[EB_ORDER[j]] != null) return o[EB_ORDER[j]]; return ''; };
const pickE = o => { const v = byEra(o); return Array.isArray(v) ? pick(v) : v; };
const adultAge = () => yearNow() < 1900 ? 16 : 18;
const INSTRUMENTS = { prehist: ['Flûte en os de vautour', 'Tambour en peau de bête', 'Rhombe'], antiq: ['Lyre', 'Flûte de Pan', 'Cithare', 'Tambourin'], moyen: ['Luth', 'Vielle à roue', 'Cornemuse', 'Flûte à bec'],
  ancien: ['Clavecin', 'Violon', 'Luth', 'Flûte traversière'], xix: ['Piano', 'Violon', 'Accordéon', 'Harpe'], xx: ['Piano', 'Guitare', 'Accordéon', 'Saxophone', 'Batterie'], modern: ['Guitare', 'Piano', 'Batterie', 'Ukulélé', 'Platines de DJ'] };
const TRIPS = {
  antiq: [['Pèlerinage au sanctuaire d\'Apollon', 300, 'Tu as consulté l\'oracle. Il a dit « peut-être ». Ça valait le voyage.'], ['Voyage à Rome', 2500, 'Rome ! Un million d\'habitants, des aqueducs, et tu t\'es fait voler ta bourse dès le premier jour.'], ['Croisière jusqu\'à Alexandrie', 6000, 'Tu as vu le phare d\'Alexandrie. Tu as eu le mal de mer pendant douze jours.']],
  moyen: [['Pèlerinage à Rocamadour', 200, 'Tu as monté les 216 marches à genoux. Tes genoux ne te pardonneront jamais.'], ['Voyage aux foires de Champagne', 800, 'Tu as vu des marchands venus d\'Italie et de Flandre. Tu as acheté une épice que tu ne sais pas utiliser.'], ['Pèlerinage à Rome', 3000, 'Tu as vu le pape de loin. De très loin. C\'était peut-être un cardinal.']],
  ancien: [['Séjour aux eaux de Vichy', 1500, 'Tu as bu de l\'eau qui sent l\'œuf pourri. Le médecin dit que ça soigne tout.'], ['Grand Tour en Italie', 12000, 'Venise, Florence, Rome : tu as rapporté trois tableaux et une maladie inconnue.'], ['Visite de Paris', 1000, 'Paris ! Boue, carrosses et cris des marchands. Tu as adoré.']],
  xix: [['Bains de mer à Dieppe', 800, 'Tu t\'es baigné·e en costume de laine qui couvre tout. L\'eau était à 14 °C.'], ['Paris en train', 600, 'Tu as visité Paris : les grands boulevards, les cafés, et un pickpocket très talentueux.'], ['Nice et la Riviera', 4000, 'La Promenade des Anglais. Tu as croisé des Russes très riches et un Anglais très rouge.']],
  xx: [['Congés à la mer', 400, 'Tandem, camping et coups de soleil. Les premières vraies vacances de ta famille.'], ['Côte d\'Azur en 4CV', 1500, 'Six heures de route, deux crevaisons, un pique-nique sur le bas-côté. Le bonheur.'], ['Voyage à Venise', 3000, 'Venise en amoureux. Tu as payé un café le prix d\'un repas.']],
  modern: [['Camping au bord de la mer', 300, 'Les voisins de tente ont mis de la musique jusqu\'à 4 h.'], ['Ibiza', 2500, 'Une semaine de teuf. Tu as perdu ton passeport et ta dignité.'], ['New York', 4000, 'Tu as payé un café 9 dollars. Inoubliable.'], ['Tokyo', 4500, 'Tu t\'es perdu·e dans le métro pendant 3 heures. Magique.'], ['Maldives', 12000, 'Bungalow sur pilotis. Tu as posté 600 stories.']]
};
const FUTUR_TRIPS = [['Week-end lunaire', 90000, 'Tu as marché sur la Lune. Les toilettes de la station étaient en panne.'], ['Croisière en dirigeable solaire', 8000, 'Trois jours au-dessus des Alpes, en silence. Le wifi était nul.']];

const ACTIVITIES = [
  /* Corps & santé */
  { id: 'gym', cat: 'sante', ic: 'dumbbell', from: 1850, n: () => yearNow() < 1960 ? 'Gymnastique' : 'Salle de sport', d: 'Santé et physique', w: 'free', ...ageReq(12), run: () => {
    if (lim('gym', 3)) return ['Tes muscles demandent grâce.', 'x'];
    if (chance(.08)) { fx({ health: -8 }); return [yearNow() < 1960 ? 'Tu as voulu impressionner aux anneaux. Tu es tombé·e sur le dos.' : 'Tu as voulu impressionner quelqu\'un au développé couché. Claquage.', 'b']; }
    fx({ health: rnd(2, 6), looks: rnd(1, 4), happy: 2 }); return [yearNow() < 1960 ? pick(['Barres parallèles et massues : tu as un torse de lutteur de foire.', 'Séance de culture physique au son d\'un sifflet.']) : pick(['Séance de jambes. Tu marches comme un pingouin.', 'Quarante minutes de selfies, dix de sport.', 'Un gros bras t\'a félicité·e. Tu as rougi.']), 'g'];
  } },
  { id: 'run', cat: 'sante', ic: 'shoe', n: () => yearNow() < -3000 ? 'Courir dans la plaine' : 'Course à pied', d: 'Santé, gratuit', w: 'free', ...ageReq(6), run: () => {
    if (lim('run', 3)) return ['Tes genoux ont démissionné pour l\'instant.', 'x'];
    fx({ health: rnd(2, 5), happy: rnd(0, 3) });
    return [pickE({ prehist: ['Tu as couru après un lièvre pendant une heure. Le lièvre a gagné.', 'Tu as couru jusqu\'à la rivière et retour. Un aurochs t\'a regardé·e passer, perplexe.'], moyen: ['Tu as couru dans les champs. Les paysans t\'ont pris·e pour un·e fou ou un·e voleur·se.'], xix: ['Footing au bois de Boulogne. On te regarde comme une bête curieuse.'], modern: ['Tu as couru 5 km. Enfin 3. Puis marché.', 'Tu as doublé un retraité. Il t\'a redoublé.', 'Footing sous la pluie. Tu te sens dans un clip.'] }), 'g'];
  } },
  { id: 'yoga', cat: 'sante', ic: 'lotus', from: 1965, n: 'Yoga', d: 'Bonheur et santé', w: 'free', ...ageReq(12), run: () => {
    if (lim('yoga', 3)) return ['Tu es déjà trop souple.', 'x'];
    fx({ happy: rnd(2, 5), health: rnd(1, 3) }); return [pick(['Posture du chien tête en bas. Tu as pété. Toute la salle a entendu.', 'Tu as touché tes orteils. Une première depuis des années.']), 'g'];
  } },
  { id: 'thermes', cat: 'sante', ic: 'drop', from: -52, to: 475, n: 'Aller aux thermes', d: 'Santé et potins', w: 'free', ...ageReq(6), run: () => { if (lim('thermes', 3)) return ['Tu es déjà fripé·e comme une figue.', 'x']; fx({ health: rnd(1, 4), happy: rnd(2, 5) }); return [pick(['Caldarium, tepidarium, frigidarium. Tu en ressors neuf·ve.', 'Un masseur t\'a huilé·e et raclé·e au strigile. C\'était étrange et merveilleux.']), 'g']; } },
  { id: 'food', cat: 'sante', ic: 'leaf', from: 1900, n: 'Manger sainement', d: 'Santé +, plaisir −', w: 'free', ...ageReq(10), run: () => {
    if (lim('food', 2)) return ['Tu as assez mangé de brocolis pour l\'instant.', 'x'];
    fx({ health: rnd(2, 4), happy: -1 }); return [yearNow() < 1990 ? 'Une semaine de soupe de légumes et de pommes. Tu as la mine d\'une salade.' : pick(['Une semaine sans fast-food. Tu en rêves la nuit.', 'Smoothie chou kale-concombre. Le goût d\'une pelouse.']), 'g'];
  } },
  { id: 'doc', cat: 'sante', ic: 'stetho', n: () => pickE({ prehist: 'Voir le guérisseur', antiq: 'Médecin grec', moyen: yearNow() < 1700 ? 'Barbier-chirurgien' : 'Apothicaire', xix: 'Médecin', modern: 'Médecin' }), d: 'Soigner tes bobos', w: 'both', ok: () => true, run: () => {
    const p = S.p, y = yearNow(), L = lifeAt(), cost = p.age < 18 || p.prison ? 0 : Math.round(30 * C().cost * (p.country === 'US' && y >= 1950 ? 8 : 1) * (y < 1945 ? 1.5 : 1));
    const e = pay(cost, `La consultation coûte ${fmt(cost)}. Tu n'as pas ça.`); if (e) return [e, 'x'];
    if (y < 1850 && chance(.25)) { fx({ health: -rnd(3, 8) }); return [pickE({ prehist: 'Le guérisseur a dansé autour de toi en hurlant, puis t\'a fait manger de l\'écorce. Tu te sens pire.', antiq: 'Le médecin a diagnostiqué un excès d\'humeurs et t\'a fait vomir. Merci.', moyen: 'Saignée ! On t\'a retiré un bol de sang « pour rééquilibrer les humeurs ». Tu as la tête qui tourne.' }), 'b']; }
    if (!p.sick) { fx({ health: rnd(1, 4) }); return [y < -3000 ? 'Le guérisseur t\'a reniflé·e longuement, puis a hoché la tête. Tu vas bien, ou alors il n\'en sait rien.' : y < 1900 ? 'Le médecin t\'a regardé·e la langue et a dit « ça ira ». Diagnostic de l\'époque.' : pick(['Le médecin dit que tout va bien, et qu\'il faut « manger moins gras ».', 'Il t\'a prescrit du paracétamol. Pour rien. Par principe.']), 'n']; }
    if (chance([0, .85, .5, .25][p.sick.sev] * Math.min(1, L.med + .1))) { const n = p.sick.name; p.sick = null; fx({ health: rnd(5, 15), happy: 8 }); return [`Soigné${G('', 'e')} de ${n.replace(/^une? |^des |^du |^la |^le /, '')} ! ${y < 1900 ? 'Par miracle, ou presque.' : 'La médecine, c\'est incroyable.'}`, 'g']; }
    return [y < 1900 ? 'Le remède n\'a rien fait, sauf vider ta bourse.' : 'Traitement inefficace. Le médecin a haussé les épaules.', 'b'];
  } },
  { id: 'hotel', cat: 'sante', ic: 'cross', from: 651, to: 1949, n: 'Aller à l\'Hôtel-Dieu', d: 'Quand ça va vraiment mal', w: 'free', ok: () => true, run: () => {
    const p = S.p; if (lim('er', 1)) return ['Les sœurs t\'ont déjà vu·e passer.', 'x'];
    if (chance(.2)) { fx({ health: -6 }); return ['Trois malades par lit à l\'Hôtel-Dieu. Tu es venu·e avec un rhume, tu repars avec autre chose.', 'b']; }
    if (p.st.health > 60) return ['Une religieuse t\'a donné une soupe et une prière. Tu n\'avais rien, de toute façon.', 'n'];
    fx({ health: rnd(5, 14) }); return ['Les sœurs t\'ont soigné·e avec du bouillon, du repos et beaucoup de prières. Ça a marché.', 'g'];
  } },
  { id: 'er', cat: 'sante', ic: 'cross', from: 1950, n: 'Urgences', d: 'Quand ça va vraiment mal', w: 'free', ok: () => true, run: () => {
    const p = S.p; if (lim('er', 1)) return ['Les urgences t\'ont déjà vu·e passer.', 'x'];
    if (p.country === 'US' && p.age >= 18) { const e = pay(4000, `Les urgences américaines demandent ${fmt(4000)} avant de te regarder.`); if (e) return [e, 'x']; }
    if (p.st.health > 60) { fx({ happy: -3 }); return ['Six heures d\'attente pour qu\'on te dise que tu n\'as rien.', 'n']; }
    fx({ health: rnd(8, 18) }); return ['Six heures d\'attente, puis une interne épuisée t\'a sauvé la vie.', 'g'];
  } },
  { id: 'dentist', cat: 'sante', ic: 'tooth', n: () => yearNow() < 1900 ? 'Arracheur de dents' : 'Dentiste', from: -52, d: 'Physique +', w: 'free', ...ageReq(4), run: () => {
    if (lim('dent', 1)) return ['Ta bouche a besoin de repos.', 'x'];
    const e = pay(Math.round(60 * C().cost)); if (e) return [e, 'x'];
    if (yearNow() < 1900) { fx({ health: rnd(1, 3), happy: -5, looks: -1 }); return ['L\'arracheur a sorti sa tenaille sur la place du marché. Tu as hurlé, la foule a applaudi.', 'n']; }
    fx({ looks: rnd(1, 3), happy: -2 }); return ['Détartrage. Le bruit de la fraise hantera tes nuits.', 'n'];
  } },
  { id: 'psy', cat: 'sante', ic: 'chat', from: 1950, n: 'Psy', d: 'Bonheur', w: 'free', ...ageReq(12), run: () => {
    if (lim('psy', 2)) return ['Ton psy part en vacances grâce à toi. Ça suffit.', 'x'];
    const e = pay(80, 'Pas les moyens d\'aller chez le psy. Ironique.'); if (e) return [e, 'x'];
    fx({ happy: rnd(4, 10) }); return [pick(['Tu as parlé de ta mère pendant 50 minutes.', 'Ton psy a dit « hmm » 34 fois. C\'était libérateur.']), 'g'];
  } },
  { id: 'rehab', cat: 'sante', ic: 'pill', from: 1970, n: 'Désintox', d: 'Arrêter les conneries', w: 'free', ok: p => p.addict >= 20, why: () => 'Seulement si tu as un problème', run: () => {
    const e = pay(2500); if (e) return [e, 'x'];
    fx({ health: 10, happy: 5 }); S.p.addict = 0; return ['Trois semaines de cure. Tu as fait de la poterie et pleuré beaucoup.', 'g'];
  } },
  { id: 'pray', cat: 'esprit', ic: 'moon', n: () => pickE({ prehist: 'Offrande aux esprits', antiq: yearNow() < -52 ? 'Offrande aux dieux gaulois' : 'Sacrifice aux dieux', moyen: 'Aller à la messe', xix: 'Aller à la messe', modern: 'Allumer un cierge' }), d: 'Bonheur, réconfort', w: 'both', ...ageReq(4), run: () => {
    if (lim('pray', 2)) return ['Les dieux ont déjà assez entendu parler de toi.', 'x'];
    fx({ happy: rnd(2, 6) });
    return [pickE({ prehist: ['Tu as offert un beau silex à l\'esprit de la rivière. Elle n\'a rien dit, mais tu te sens mieux.'], antiq: ['Tu as sacrifié un poulet à Jupiter. Le poulet n\'était pas d\'accord.', 'Tu as déposé une offrande au temple. Le prêtre l\'a mangée devant toi.'], moyen: ['La messe en latin a duré deux heures. Tu n\'as rien compris, mais l\'odeur d\'encens était agréable.', 'Tu t\'es confessé·e. Le curé a soupiré trois fois.'], modern: ['Tu as allumé un cierge et fait un vœu. Tu as aussi pensé au wifi.'] }), 'g'];
  } },
  /* Sport */
  { id: 'club', cat: 'sport', ic: 'ball', n: () => yearNow() < 1850 ? 'S\'entraîner' : 'Club de sport', d: 'Progresser, se faire repérer', w: 'free', ok: p => p.age >= 5 && p.age <= 40 && Object.keys(SP).some(id => sportOpen(id)), why: p => p.age < 5 ? 'Dès 5 ans' : p.age > 40 ? 'Trop vieux pour ça' : 'Aucun sport organisé à ton époque',
    menu: () => sportMenu() },
  { id: 'changepos', cat: 'sport', ic: 'users', n: () => `Changer de ${S.p.sport ? specWord(S.p.sport.id)[0] : 'poste'}`, d: 'Tant que tu es amateur', w: 'free',
    ok: p => !!(p.sport && p.sport.stage === 'amateur' && specOptions(p.sport.id)),
    why: () => 'Il faut être amateur, dans un sport qui a plusieurs spécialités',
    run: () => { const id = S.p.sport.id; queue('choose_pos', { sportId: id, positions: specOptions(id), word: specWord(id), change: true }); return ['', 'q']; } },
  { id: 'tryout', cat: 'sport', ic: 'trophy', n: () => yearNow() < 1850 ? 'Se faire engager' : 'Essais dans un club pro', d: 'Décrocher un contrat', w: 'free', ok: p => p.age >= 16 && p.age <= 30 && !(p.sport && p.sport.stage === 'pro') && tryoutIds().length > 0, why: p => p.sport && p.sport.stage === 'pro' ? 'Tu es déjà pro' : p.age < 16 || p.age > 30 ? 'Entre 16 et 30 ans' : 'Personne ne recrute à ton époque',
    menu: () => tryoutIds().map(id => { const sk = S.p.skills[id] || 0; return { g: (SP_CATS.find(c => c[0] === SP[id].cat) || [0, 'Autres'])[1], n: SP[id].n, d: sk >= 40 ? `Niveau ${sk} : tente ta chance` : `Niveau ${sk}, vise au moins 40`, dis: sk < 40, run: () => tryoutSport(id) }; }) },
  { id: 'invent_sport', cat: 'sport', ic: 'spark', n: 'Inventer un sport', d: 'Créer ta discipline, pour toujours', w: 'free', ok: p => p.age >= 14 && !p.flags.invented, why: () => S.p.flags.invented ? 'Tu as déjà inventé un sport dans cette vie' : 'Dès 14 ans', run: () => { queue('inv_genre'); return ['', 'q']; } },
  /* Esprit */
  { id: 'tales', cat: 'esprit', ic: 'book', to: -3001, n: 'Écouter les contes des anciens', d: 'Intellect', w: 'free', ...ageReq(3), run: () => { if (lim('lib', 3)) return ['Le vieux s\'est endormi au milieu de son histoire.', 'x']; fx({ smarts: rnd(1, 3), happy: 2 }); return [pick(['Le vieux Borg raconte comment il a vaincu un ours. Chaque année l\'ours est plus gros.', 'Tu apprends quelles plantes soignent et lesquelles tuent. Information utile.']), 'g']; } },
  { id: 'read', cat: 'esprit', ic: 'book', from: -3000, to: 1799, n: 'Lire un livre', d: 'Intellect, si tu sais lire', w: 'both', ok: p => p.lit && p.age >= 6, why: p => p.age < 6 ? 'Dès 6 ans' : 'Tu ne sais pas lire', run: () => {
    if (lim('lib', 3)) return ['Ta chandelle est finie.', 'x'];
    const e = pay(Math.round(yearNow() < 1450 ? 400 : 40)); if (e) return [yearNow() < 1450 ? 'Un manuscrit coûte une fortune. Tu n\'as pas les moyens.' : e, 'x'];
    fx({ smarts: rnd(2, 4) }); return [pickE({ antiq: ['Tu as lu un rouleau de Virgile. Ça parle de bergers, beaucoup.'], moyen: yearNow() < 1450 ? ['Tu as lu un manuscrit enluminé. Il y a un lapin qui combat un chevalier dans la marge.'] : ['Tu as lu Rabelais en cachette. Tu as ri si fort que le curé est venu voir.', 'Tu as lu Montaigne. Tu te poses beaucoup trop de questions maintenant.'], modern: ['Tu as lu Voltaire. Tu te moques de tout le monde, en vers.'] }), 'g'];
  } },
  { id: 'lib', cat: 'esprit', ic: 'book', from: 1800, n: 'Bibliothèque', d: 'Intellect', w: 'both', ok: p => p.age >= 5 && (p.lit || p.age < 8), why: () => 'Il faudrait savoir lire', run: () => {
    if (lim('lib', 3)) return ['La bibliothécaire t\'a demandé de rentrer chez toi.', 'x'];
    fx({ smarts: rnd(1, 4), happy: rnd(-1, 2) }); return [yearNow() < 1863 ? pick(['Tu as lu Chateaubriand. Tu te sens incompris·e, romantique et un peu malade.', 'Tu as lu des fables de La Fontaine. Tu regardes les corbeaux d\'un autre œil.']) : yearNow() < 1950 ? pick(['Tu as lu Les Misérables en entier. Tu as pleuré sur Cosette.', 'Tu as lu Jules Verne d\'une traite. Tu veux aller sur la Lune.']) : pick(['Tu as lu un livre entier. Sans images.', 'Tu t\'es endormi·e sur une encyclopédie. Ça compte.', 'Tu as lu tout un rayon sur les pingouins.']), 'g'];
  } },
  { id: 'stars', cat: 'esprit', ic: 'moon', n: () => yearNow() < 1970 ? 'Contempler les étoiles' : 'Méditation', d: 'Bonheur', w: 'both', ...ageReq(6), run: () => {
    if (lim('medit', 3)) return ['Tu es déjà zen. Trop zen. Ça devient inquiétant.', 'x'];
    fx({ happy: rnd(2, 7) }); return [yearNow() < 1970 ? pick(['Tu as regardé les étoiles toute la nuit. Tu as inventé trois constellations.', 'Une étoile filante ! Tu as fait un vœu. Il concernait de la nourriture.']) : pick(['Tu as médité 10 minutes, dont 9 à penser à des pâtes.', 'Om. Tu te sens un peu moins nul·le.']), 'g'];
  } },
  { id: 'lang', cat: 'esprit', ic: 'globe', from: 1500, n: 'Apprendre une langue', d: 'Indispensable pour émigrer', w: 'free', ...ageReq(8), menu: () => Object.keys(LANG_NAME).filter(l => !S.p.langs.includes(l)).map(l => ({ n: cap1(LANG_NAME[l]), d: `Progression : ${(S.p.flags['lp_' + l] || 0)} %`, run: () => {
    if (lim('lang', 2)) return ['Ton cerveau sature de conjugaisons.', 'x'];
    const e = pay(Math.round(250 * C().cost)); if (e) return [e, 'x'];
    const k = 'lp_' + l; S.p.flags[k] = Math.min(100, (S.p.flags[k] || 0) + rnd(18, 32) + Math.round(S.p.st.smarts / 20)); fx({ smarts: 1 });
    if (S.p.flags[k] >= 100) { S.p.langs.push(l); return [`Tu parles ${LANG_NAME[l]} couramment ! Enfin, assez pour commander à manger.`, 'big']; }
    return [`Cours de ${LANG_NAME[l]} : ${S.p.flags[k]} %. Tu sais dire « où sont les toilettes ».`, 'g'];
  } })) },
  { id: 'music', cat: 'esprit', ic: 'note', n: 'Apprendre un instrument', d: 'Bonheur, intellect', w: 'free', ...ageReq(6), menu: () => byEra(INSTRUMENTS).map(i => ({ n: i, run: () => {
    if (lim('music', 2)) return ['Tes voisins menacent de t\'expulser. Pause.', 'x'];
    S.p.skills.music = clamp((S.p.skills.music || 0) + rnd(3, 8)); fx({ happy: rnd(2, 4), smarts: 1 });
    return [`${i} : niveau ${S.p.skills.music}/100. ${S.p.skills.music > 70 ? 'Tu pourrais presque jouer en public.' : 'Les chiens hurlent quand tu joues.'}`, 'g'];
  } })) },
  { id: 'theatre', cat: 'esprit', ic: 'mask', from: -500, n: () => yearNow() < 476 ? 'Théâtre antique' : yearNow() < 1600 ? 'Mystère sur le parvis' : 'Théâtre', d: 'Culture', w: 'free', ...ageReq(8), run: () => { if (lim('theatre', 2)) return ['Assez de tragédies pour cette année.', 'x']; const e = pay(Math.round(20 * C().cost)); if (e) return [e, 'x']; fx({ smarts: 1, happy: rnd(2, 5) }); return [pickE({ antiq: ['Une comédie de Plaute : des esclaves rusés et des maîtres idiots. Tu as ri comme une baleine.'], moyen: yearNow() < 1600 ? ['Un mystère de la Passion sur le parvis de la cathédrale. Trois jours de spectacle, des diables et des feux d\'artifice.'] : ['Une comédie de Molière. Le public a jeté des pommes à un acteur. C\'était voulu, ou pas.'], modern: ['Une pièce de trois heures. Tu as dormi pendant deux, avec élégance.'] }), 'g']; } },
  { id: 'museum', cat: 'esprit', ic: 'frame', from: 1793, n: 'Musée', d: 'Culture', w: 'free', ...ageReq(6), run: () => { if (lim('museum', 2)) return ['Tu as vu assez de vieux tableaux.', 'x']; fx({ smarts: rnd(1, 2), happy: rnd(0, 3) }); return [yearNow() < 1950 ? 'Tu as vu la Joconde. Elle est plus petite que prévu, et elle te juge.' : pick(['Tu as regardé un carré blanc sur fond blanc pendant 20 minutes. Tu as compris. Ou pas.', 'Tu as touché une statue. Une alarme a sonné.']), 'n']; } },
  /* Sorties */
  { id: 'party', cat: 'fun', ic: 'disco', n: () => pickE({ prehist: 'Fête autour du feu', antiq: 'Banquet', moyen: 'Fête au village', xix: 'Bal populaire', xx: 'Surprise-partie', modern: 'Teuf' }), d: 'Bonheur, santé à tes risques', w: 'free', ...ageReq(14), run: () => {
    if (lim('party', 4)) return ['Ton foie a déposé une plainte. Repos.', 'x'];
    const x = R(), y = yearNow();
    if (x < .1) { fx({ health: -12, happy: -5 }); return [y < 1900 ? 'Trop de vin. Tu t\'es réveillé·e dans une mangeoire, une poule sur la tête.' : 'Coma éthylique. Réveil aux urgences avec un cône de chantier sur la tête.', 'b']; }
    if (x < .2) { fx({ health: -6 }); return [y < 1900 ? 'Une bagarre a éclaté pour une histoire de cochon. Tu as pris une chope sur le crâne.' : 'Embrouille devant la boîte. Tu as pris une droite du videur.', 'b']; }
    fx({ happy: rnd(5, 12), health: -rnd(1, 4) });
    return [pickE({ prehist: ['Danse autour du feu jusqu\'à l\'aube. Le chaman a mangé un champignon bizarre et parle aux étoiles.'], antiq: ['Banquet couché : loir farci, vin au miel et un poète qui ne s\'arrêtait plus.'], moyen: ['Fête de la moisson : bourrée, cidre et un concours de lancer de fromage.', 'Tu as dansé la carole jusqu\'au lever du soleil.'], xix: ['Tu as dansé la polka jusqu\'à 3 h du matin. Tes souliers ont rendu l\'âme.'], xx: ['Surprise-partie avec un tourne-disque. Tu as dansé le rock sur un 45 tours rayé.'], modern: ['Tu as fermé la boîte. Tu ne sais plus où sont tes chaussures.', 'Karaoké sur du Céline Dion. Tu as tout donné.', 'Soirée mythique. Tu as fait un câlin à un inconnu pendant 20 minutes.'] }), 'g'];
  } },
  { id: 'bar', cat: 'fun', ic: 'glass', from: -52, n: () => yearNow() < 1880 ? 'Taverne' : yearNow() < 1990 ? 'Bistrot' : 'Bar', d: 'Boire un coup, rencontres', w: 'free', ok: p => p.age >= adultAge(), why: () => `Dès ${adultAge()} ans`, run: () => {
    if (lim('bar', 3)) return ['Le patron t\'a coupé.', 'x'];
    const e = pay(30); if (e) return [e, 'x'];
    fx({ happy: rnd(3, 7), health: -1 });
    if (!partner() && chance(.15)) { queue('date_app'); return ['Quelqu\'un te regarde depuis le comptoir…', 'q']; }
    return [yearNow() < 1880 ? pick(['Pichet de vin aigre et partie de dés. Un marin t\'a raconté qu\'il avait vu une sirène.', 'Tu as chanté des chansons paillardes avec des inconnus.']) : pick(['Trois verres et un débat sur la meilleure boulangerie de la ville.', 'Tu as raconté ta vie au barman. Il a fait semblant d\'écouter.']), 'g'];
  } },
  { id: 'cine', cat: 'fun', ic: 'film', from: 1896, n: 'Cinéma', d: 'Bonheur', w: 'free', ...ageReq(4), run: () => { if (lim('cine', 3)) return ['Assez de films pour l\'instant.', 'x']; const e = pay(12); if (e) return [e, 'x']; fx({ happy: rnd(2, 5) }); return [yearNow() < 1930 ? pick(['Film muet avec un pianiste. Un train arrive à l\'écran, la moitié de la salle a hurlé.', 'Charlot ! Tu as ri à en pleurer.']) : pick(['Film de super-héros numéro 47. Explosions, et c\'est tout.', 'Quelqu\'un a mangé des chips pendant tout le film. Tu as fantasmé un meurtre.']), 'g']; } },
  { id: 'games', cat: 'fun', ic: 'pad', n: () => pickE({ prehist: 'Jouer avec des cailloux', antiq: 'Jouer aux osselets', moyen: 'Jouer aux dés', xix: 'Jouer aux cartes', xx: yearNow() >= 1975 ? 'Jeux vidéo' : 'Jouer aux cartes', modern: 'Jeux vidéo' }), d: 'Bonheur', w: 'free', ...ageReq(4), run: () => {
    if (lim('games', 3)) return ['Assez joué pour l\'instant.', 'x'];
    const vid = yearNow() >= 1975; fx({ happy: rnd(3, 6), health: vid ? -1 : 0 });
    if (vid && chance(.03) && S.p.age >= 14 && yearNow() >= 2012) { S.p.fame = clamp(S.p.fame + 15); return ['Ton live a explosé : 50 000 viewers. Tu es une petite star du stream.', 'big']; }
    return [vid ? (yearNow() < 2000 ? pick(['Tu as passé l\'après-midi sur la console. Tu as soufflé dans la cartouche 40 fois.', 'Record battu à la borne d\'arcade. Tu as tapé tes trois initiales avec fierté.']) : pick(['Nuit blanche sur un jeu de foot. Tu as insulté un gamin de 9 ans en ligne.', 'Tu as fini un jeu en 87 heures. Personne ne s\'en soucie.'])) : pickE({ prehist: ['Tu as aligné des cailloux par taille. Le clan pense que tu es chaman.'], antiq: ['Partie d\'osselets contre ton cousin. Il triche, tu le sais, il le sait.'], moyen: ['Partie de dés avec des soldats. Tu as gagné un poulet.'], modern: ['Partie de belote acharnée. Ton oncle a fait un scandale pour un 8 de pique.'] }), 'g'];
  } },
  { id: 'concert', cat: 'fun', ic: 'mic', n: () => yearNow() < 1900 ? 'Écouter des musiciens' : 'Concert', d: 'Bonheur', w: 'free', ...ageReq(10), run: () => { if (lim('concert', 2)) return ['Tes oreilles sifflent encore.', 'x']; const e = pay(yearNow() < 1900 ? 5 : 60); if (e) return [e, 'x']; fx({ happy: rnd(5, 10) }); return [pickE({ prehist: ['Un joueur de flûte en os a joué pour le clan. Trois notes, mais quelles notes.'], antiq: ['Un joueur de lyre a chanté les exploits d\'Hercule. Pendant quatre heures.'], moyen: ['Un troubadour a chanté l\'amour courtois. Tu as soupiré, la dame à côté aussi.'], xix: ['Un orchestre au kiosque du jardin public. Tu as fredonné faux.'], xx: ['Concert au music-hall : paillettes, plumes et un crooner gominé.'], modern: ['Tu as filmé tout le concert sur ton téléphone. Tu n\'as rien vu.', 'Fosse pleine. Tu as perdu une chaussure et trouvé l\'amour, 4 minutes.'] }), 'g']; } },
  /* Look */
  { id: 'hair', cat: 'look', ic: 'scissors', n: () => yearNow() < 1900 ? 'Barbier' : 'Coiffeur', from: -3000, d: 'Changer de coupe', w: 'free', ...ageReq(4), menu: () => Object.entries(HAIR_STYLES).filter(([k]) => k !== 'bald' || S.p.age >= 16).map(([k, n]) => ({ n, d: S.p.look.style === k ? 'Ta coupe actuelle' : '', run: () => {
    const e = pay(Math.round(30 * C().cost)); if (e) return [e, 'x'];
    S.p.look.style = k; const ok = chance(.8); fx({ looks: ok ? rnd(1, 4) : -rnd(2, 5), happy: ok ? 3 : -3 });
    return [ok ? `Nouvelle coupe : ${n.toLowerCase()}. Tu te trouves irrésistible.` : `Nouvelle coupe : ${n.toLowerCase()}. ${yearNow() < 1900 ? 'Le barbier avait bu.' : 'Le coiffeur a eu un moment d\'absence.'}`, ok ? 'g' : 'b'];
  } })) },
  { id: 'dye', cat: 'look', ic: 'drop', from: 1907, n: 'Coloration', d: 'Changer de couleur de cheveux', w: 'free', ...ageReq(12), menu: () => HAIR_COLORS.map(([hx, n], i) => ({ n, run: () => {
    const e = pay(Math.round(60 * C().cost)); if (e) return [e, 'x'];
    S.p.look.hc = i; fx({ happy: 2 }); return [`Cheveux ${n.toLowerCase()}. ${pick(['Ta mère a fait une tête.', 'Tu ressembles à un personnage de manga.', 'Ça te va… je crois.'])}`, 'g'];
  } })) },
  { id: 'specs', cat: 'look', ic: 'glasses', from: 1290, n: 'Lunettes', d: 'Mettre ou enlever', w: 'free', ...ageReq(6), run: () => { const l = S.p.look; l.glasses = !l.glasses; const e = l.glasses ? pay(150) : null; if (e) { l.glasses = false; return [e, 'x']; } return [l.glasses ? (yearNow() < 1800 ? 'Des besicles ! Tu vois enfin le monde. Il est moche.' : 'Nouvelles lunettes. Tu as l\'air plus intelligent·e de 12 %.') : (yearNow() >= 1970 ? 'Lentilles. Tu as mis 25 minutes à les mettre.' : 'Tu ranges tes lunettes. Tu reconnais les gens à leur voix.'), 'n']; } },
  { id: 'beard', cat: 'look', ic: 'razor', n: 'Barbe', d: 'Rasé, barbe de 3 jours, barbe, moustache', w: 'free', ok: p => p.gender === 'M' && p.age >= 15, why: () => 'Réservé aux pilosités masculines dès 15 ans', run: () => {
    const l = S.p.look; l.beard = ((l.beard || 0) + 1) % 4;
    return [[yearNow() < -3000 ? 'Rasé au silex. Tu saignes un peu, mais tu es beau.' : 'Rasé de près. Peau de bébé.', 'Barbe de trois jours. Ténébreux.', 'Barbe complète. Tu ressembles à un bûcheron.', yearNow() < 1900 ? 'Moustache. Le nec plus ultra de l\'élégance.' : 'Moustache. Années 80, le retour.'][l.beard], 'n'];
  } },
  { id: 'shopping', cat: 'look', ic: 'bag', n: () => yearNow() < 1852 ? (yearNow() < -3000 ? 'Coudre une nouvelle peau' : 'Tailleur et couturière') : 'Shopping', d: 'Physique +, bourse −', w: 'free', ...ageReq(12), run: () => { if (lim('shop', 2)) return ['Ta bourse crie grâce.', 'x']; const e = pay(150); if (e) return [e, 'x']; S.p.look.shirt = rnd(0, SHIRT_COLORS.length - 1); fx({ looks: rnd(1, 3), happy: rnd(2, 5) });
    return [pickE({ prehist: ['Peau de renne toute neuve, cousue avec un tendon. Tu es la star de la grotte.'], antiq: ['Une tunique teinte en pourpre, ou presque. Les voisins sont jaloux.'], moyen: ['Un pourpoint neuf aux couleurs vives. Le curé dit que c\'est de la vanité.', 'Une robe brodée pour la fête du village. Tu n\'oses pas t\'asseoir.'], xix: ['Tu as acheté une redingote au Bon Marché. Tu marches lentement pour qu\'on la voie.'], modern: ['Tu as acheté un sweat à 140 €. Il est moche, mais il est cher.', 'Nouvelle tenue complète. Tu marches au ralenti dans la rue.'] }), 'g']; } },
  { id: 'tattoo', cat: 'look', ic: 'pen', n: 'Tatouage', d: 'Pour la vie', w: 'free', ok: p => p.age >= adultAge(), why: () => `Dès ${adultAge()} ans`, run: () => { const e = pay(120); if (e) return [e, 'x']; const ok = chance(.75); fx({ looks: ok ? 2 : -3, happy: ok ? 5 : -5 });
    if (yearNow() < 1900) return [ok ? (yearNow() < -3000 ? 'Des lignes au charbon sur les genoux, comme les anciens. Ça soigne, paraît-il.' : 'Une ancre sur le bras, comme les marins. Tu es dur·e à cuire.') : 'Le tatoueur tremblait. Ton dragon ressemble à une limace.', ok ? 'g' : 'b'];
    return [ok ? pick(['Un dragon sur l\'épaule. Tu bombes le torse.', 'Une rose sur le poignet. Classe.']) : pick(['« Je t\'aime Kevin » sur l\'avant-bras. Tu ne connais pas de Kevin.', 'Un idéogramme qui veut dire « soupe ».']), ok ? 'g' : 'b']; } },
  { id: 'surgery', cat: 'look', ic: 'scalpel', from: 1950, n: 'Chirurgie esthétique', d: 'Physique, risqué', w: 'free', ...ageReq(18), run: () => {
    const e = pay(6000, 'Le chirurgien a regardé ton compte et t\'a montré la sortie.'); if (e) return [e, 'x'];
    if (chance(yearNow() < 1990 ? .25 : .15)) { fx({ looks: -rnd(15, 30), happy: -12 }); return ['Opération ratée. Tu ressembles à une statue de cire fondue.', 'b']; }
    fx({ looks: rnd(8, 18), happy: 6 }); return ['Nouveau nez. Tu te regardes dans chaque vitrine.', 'g'];
  } },
  /* Amour */
  { id: 'date', cat: 'amour', ic: 'heart', n: () => yearNow() >= 2012 ? 'Appli de rencontre' : yearNow() >= 1997 ? 'Site de rencontre' : yearNow() >= 1800 ? 'Aller au bal' : yearNow() >= -3000 ? 'Fête du village' : 'Fête du solstice', d: 'Trouver l\'amour, ou presque', w: 'free', ok: p => p.age >= (yearNow() < 1900 ? 15 : 18), why: () => `Dès ${yearNow() < 1900 ? 15 : 18} ans`, run: () => { if (lim('date', 2)) return ['Assez de rencontres pour l\'instant.', 'x']; queue('date_app'); return ['', 'q']; } },
  /* Argent */
  { id: 'lotto', cat: 'argent', ic: 'ticket', from: 1776, n: () => yearNow() < 1837 ? 'Loterie royale' : yearNow() < 1933 ? 'Loterie' : yearNow() < 1976 ? 'Loterie nationale' : 'Loto', d: () => `Ticket à ${fmt(2)}`, w: 'free', ok: p => p.age >= adultAge() && !(yearNow() >= 1837 && yearNow() < 1933), why: () => yearNow() >= 1837 && yearNow() < 1933 ? 'Les loteries sont interdites à ton époque' : `Dès ${adultAge()} ans`, run: () => {
    const e = pay(2, 'Tu n\'as même pas de quoi acheter un ticket.'); if (e) return [e, 'x'];
    if (chance(1 / 4000)) { const w = rnd(1, 15) * 1e6; fx({ money: w, happy: 40 }); return [`JACKPOT. Tu gagnes ${fmt(w)}. Ta famille t'aime soudain énormément.`, 'big']; }
    if (chance(.06)) { fx({ money: 20 }); return [`Tu gagnes ${fmt(20)}. Tu as fait un petit cri.`, 'g']; }
    return ['Perdu. Comme d\'hab.', 'n'];
  } },
  { id: 'casino', cat: 'argent', ic: 'dice', from: -52, n: () => yearNow() < 1907 ? 'Dés à la taverne' : 'Casino', d: 'Mise tout, perds tout', w: 'free', ok: p => p.age >= adultAge(), why: () => `Dès ${adultAge()} ans`, menu: () => [100, 1000, 10000, 'tout'].map(b => ({ n: b === 'tout' ? 'Tout miser' : `Miser ${fmt(b)}`, run: () => {
    const p = S.p, m = b === 'tout' ? p.money : b;
    if (m <= 0 || p.money < m) return [yearNow() < 1907 ? 'Les joueurs se moquent de ta bourse vide.' : 'Le croupier rit de ton solde.', 'x'];
    if (chance(.46 + luck() / 20)) { fx({ money: m, happy: 10 }); return [`Gagné ! Tu empoches ${fmt(m)}. Tu te sens invincible.`, 'g']; }
    fx({ money: -m, happy: -10 }); return [`Perdu : ${fmt(m)}. ${yearNow() < 1907 ? 'Le gagnant t\'offre un verre, par pitié.' : 'Le videur te raccompagne gentiment.'}`, 'b'];
  } })) },
  { id: 'bets', cat: 'argent', ic: 'chart', from: 1931, n: () => yearNow() < 2010 ? 'Paris hippiques' : 'Paris sportifs', d: 'Ton expertise de canapé', w: 'free', ...ageReq(18), menu: () => [['Le favori gagne (cote 1,4)', 1.4], ['L\'outsider (cote 3,2)', 3.2], ['Le tocard total (cote 12)', 12]].map(([n, c]) => ({ n: `${n} · ${fmt(100)}`, run: () => {
    const e = pay(100); if (e) return [e, 'x'];
    if (chance(0.92 / c)) { const g = Math.round(100 * c); fx({ money: g, happy: 6 }); return [`Pari gagné : +${fmt(g)}. Tu te prends pour un analyste.`, 'g']; }
    fx({ happy: -4 }); return ['Pari perdu. Évidemment, c\'était truqué.', 'b'];
  } })) },
  { id: 'beg', cat: 'argent', ic: 'hand', from: -3000, n: 'Faire la manche', d: 'Quelques pièces, beaucoup de honte', w: 'free', ...ageReq(6), run: () => { if (lim('beg', 2)) return ['Les passants te reconnaissent.', 'x']; const m = Math.round(rnd(0, 35) * crimeScale()); fx({ money: m, happy: -3 }); return [m ? `Tu récoltes ${fmt(m)}${yearNow() >= 1900 ? ' et un ticket de métro usagé' : ' et une pomme à moitié mangée'}.` : 'Rien. Un pigeon t\'a regardé·e avec pitié.', 'n']; } },
  /* Voyages */
  { id: 'trip', cat: 'voyage', ic: 'plane', from: -3000, n: () => yearNow() < 1900 ? 'Voyager' : 'Vacances', d: 'Partir loin d\'ici', w: 'free', ok: p => p.age >= adultAge(), why: () => `Dès ${adultAge()} ans`, menu: () => (yearNow() >= 2040 ? TRIPS.modern.concat(FUTUR_TRIPS) : byEra(TRIPS)).map(([n, c, l]) => ({ n: `${n} (${fmt(c)})`, run: () => {
    if (lim('trip', 2)) return ['Tu viens à peine de rentrer.', 'x'];
    if (S.p.money < c) return ['Pas assez d\'argent. Va voir la rivière du coin.', 'x'];
    fx({ money: -c, happy: Math.round(6 + Math.log10(c) * 3) }); if (yearNow() < 1900 && chance(.05)) { fx({ health: -10 }); return [`${l} Sur le chemin du retour, des brigands t'ont délesté·e de tes bagages.`, 'b']; } return [l, 'g'];
  } })) },
  { id: 'demenager', cat: 'voyage', ic: 'home', n: () => yearNow() < 1500 ? 'Partir vivre ailleurs' : 'Déménager', d: 'Changer de ville ou de village en France', w: 'free', ok: p => p.age >= 16 && p.country === 'FR' && FR_ON(yearNow()) && !p.mil, why: p => p.country !== 'FR' ? 'Seulement en France pour l\'instant' : p.mil ? 'Tu es sous les drapeaux' : 'Dès 16 ans', ui: 'move' },
  { id: 'emig', cat: 'voyage', ic: 'passport', from: 1500, n: () => yearNow() < 1914 ? 'Partir s\'installer ailleurs' : 'Émigrer', d: 'Changer de pays, pour de vrai', w: 'free', ...ageReq(16), ui: 'emig' },
  /* Papiers */
  { id: 'papiers', cat: 'papiers', ic: 'passport', n: 'Nationalité & titre de séjour', d: () => { const p = S.p; return p.cits.includes(p.country) ? flagsOf(p.cits) : p.permit ? ((VISAS[p.permit.type] && VISAS[p.permit.type].n) || 'Permis actif') : p.visa ? 'Dossier en cours' : 'Aucun permis actif'; }, w: 'free', ok: () => true, ui: 'papiers' },
  { id: 'permis_conduire', cat: 'papiers', ic: 'car', from: 1922, n: 'Permis de conduire', d: () => S.p.flags.permis ? 'Obtenu' : 'Tenter l\'examen', w: 'free', ok: p => p.age >= 17 && !p.flags.permis, why: p => p.flags.permis ? 'Tu l\'as déjà' : 'Dès 17 ans',
    menu: () => [
      { n: 'Le passer normalement', d: 'Gratuit, au mérite', run: () => {
        if (lim('permis_n', 1)) return ['Un seul passage par an, l\'inspecteur a d\'autres candidats.', 'x'];
        if (chance(.5 + (S.p.st.smarts - 50) / 200)) { S.p.flags.permis = 1; fx({ happy: 10 }); return ['Permis obtenu ! Tu as calé deux fois mais l\'inspecteur avait faim.', 'g']; }
        fx({ happy: -8 }); return ['Recalé·e. Tu as grillé un stop devant une école.', 'b'];
      } },
      { n: `Soudoyer l'inspecteur (${fmt(500)})`, d: 'Plus cher, mais risqué', run: () => {
        if (lim('permis_b', 1)) return ['Un seul passage par an, l\'inspecteur a d\'autres candidats.', 'x'];
        if (S.p.money < 500) return [`Tu n'as pas ${fmt(500)}. Tu as proposé ${yearNow() >= 1967 ? 'un Twix' : 'un sucre d\'orge'}.`, 'b'];
        fx({ money: -500 }); if (chance(.5)) { S.p.flags.permis = 1; return ['Il a pris l\'enveloppe. Permis obtenu.', 'g']; } return goToJail(1, 'L\'inspecteur était un flic infiltré.');
      } }
    ] },
  /* Animaux */
  { id: 'pet', cat: 'animaux', ic: 'paw', n: () => yearNow() < -3000 ? 'Apprivoiser un animal' : 'Adopter un animal', d: 'Un compagnon qui ne juge pas', w: 'free', ...ageReq(6), menu: () => PETS.filter(([, , f, t]) => yearNow() >= (f ?? -1e9) && (t == null || yearNow() <= t)).map(([sp, c]) => ({ n: c ? `${sp} (${fmt(c)})` : sp, run: () => {
    const e = pay(c); if (e) return [e, 'x'];
    const r = addRel({ type: 'pet', species: sp, gender: 'M', first: petName(), last: '', age: rnd(0, 3), rel: 80 });
    fx({ happy: 8 }); return [`Tu as adopté ${r.first} (${sp.toLowerCase()}). Ton nouveau meilleur ami.`, 'g'];
  } })) },
  /* Illégal */
  { id: 'crime', cat: 'illegal', ic: 'mask', n: 'Délits', d: 'Mauvaises idées en solo', w: 'free', ...ageReq(8), menu: () => crimesOpen().map(c => ({ n: c.n, d: S.p.age >= c.age ? `${c.d}${((crimState().xp || {})[c.id] || 0) >= 5 ? ' · expérience ' + crimState().xp[c.id] : ''}${c.q && QUALIF[c.q] && yearNow() >= 1994 ? ` · jusqu'à ${maxTxt(c.q)}` : ''}` : `Dès ${c.age} ans`, dis: S.p.age < c.age, run: () => crime(c) })) },
  { id: 'gang', cat: 'illegal', ic: 'skull', from: -3000, n: () => yearNow() < 1815 ? 'Rejoindre une bande' : 'Entrer dans le milieu', d: 'Carrière criminelle', w: 'free', ok: p => p.age >= 14 && !p.gang && gangOpen(), why: p => p.gang ? `Tu es déjà chez ${p.gang.name}` : 'Dès 14 ans', run: () => {
    if (lim('gangj', 1)) return ['Plus personne ne répond à tes avances. Reviens plus tard.', 'x'];
    const p = S.p; if (!chance(.45 + p.record * .12 + (p.st.health - 50) / 250 + crimState().rep / 300)) return ['On t\'a fait passer un test. Tu as pleuré. Refusé·e.', 'b'];
    joinGang(); fx({ happy: 5 }); return [`Tu rejoins ${S.p.gang.name}. Grade : ${gangRank().toLowerCase()}. Tout se gère depuis l'onglet Carrière.`, 'big'];
  } },
  { id: 'dealer', cat: 'illegal', ic: 'bag2', from: 1680, n: () => dealKind() ? dealKind().n : 'Trafic', d: 'Business illégal', w: 'free', ok: p => p.age >= 15 && !p.deal && dealOpen(), why: p => p.deal ? 'Ton réseau tourne déjà' : 'Dès 15 ans', run: () => {
    startDeal(); return [`Tu mets le doigt dans l'engrenage : ${dealKind().n.toLowerCase()}, comme ${dealRole().n.toLowerCase()}. ${dealKind().note || ''} Tout se gère depuis l'onglet Carrière.`, 'big'];
  } },
  { id: 'casse', cat: 'illegal', ic: 'gem', from: -3000, n: 'Préparer un gros coup', d: 'Repérage, équipe, exécution', w: 'free', ok: p => p.age >= 16 && casseOpen().length > 0, why: () => 'Dès 16 ans', run: () => {
    if (lim('casse', 1)) return ['Un gros coup par an, sinon ce n\'est plus un gros coup.', 'x'];
    queue('casse'); return ['', 'q'];
  } },
  /* Prison */
  { id: 'cell', cat: 'prison', ic: 'dumbbell', n: 'Muscu en cellule', d: 'Pompes sur le sol froid', w: 'jail', ok: () => true, run: () => {
    if (lim('gym', 3)) return ['Tu as déjà fait 3 000 pompes.', 'x'];
    fx({ health: rnd(2, 5), looks: rnd(0, 3) }); return ['500 pompes, 500 abdos. Tu deviens une légende de la cour.', 'g'];
  } },
  { id: 'escape', cat: 'prison', ic: 'key', n: 'Tenter une évasion', d: 'Une chance sur huit', w: 'jail', ok: () => true, run: () => {
    const p = S.p, J = p.jailInfo || {}, k = J.kind || 'prison';
    if (lim('escape', 1)) return ['Les gardes te surveillent de près.', 'x'];
    if (chance(k === 'galeres' ? .05 : k === 'bagne' ? .1 : .12)) { p.prison = 0; p.jailInfo = null; p.flags.fugitive = 1; fx({ happy: 25 });
      return [k === 'galeres' ? 'Tu as limé ta chaîne pendant une escale et sauté à l\'eau. Tu nages vers la liberté.' : k === 'bagne' ? 'Tu t\'enfuis dans la jungle de Guyane et tu rejoins le Venezuela en pirogue. Personne n\'y croyait.' : 'ÉVASION RÉUSSIE. Tu as creusé avec une cuillère pendant des mois. Comme dans les films.', 'big']; }
    const add = 2; p.prison += add; if (p.jailInfo) { J.total += add; J.behav = clamp(J.behav - 30); }
    fx({ health: -10, happy: -10 }); return [`Rattrapé·e. ${ans(add)} de plus${yearNow() < 1791 ? ' et un séjour au cachot' : ' et une bonne raclée'}.`, 'b'];
  } },
  { id: 'jread', cat: 'prison', ic: 'book', n: 'Lire en cellule', d: 'Intellect', w: 'jail', ok: p => p.lit, why: () => 'Il faudrait savoir lire', run: () => { if (lim('lib', 3)) return ['Tu as relu trois fois le même livre.', 'x']; fx({ smarts: rnd(1, 3) }); return [pick(['Tu as lu Le Comte de Monte-Cristo. Tu prends des notes pour l\'évasion.', 'Tu as lu tout ce que la bibliothèque avait. Même le manuel de la chaudière.']), 'g']; } },
  { id: 'riot', cat: 'prison', ic: 'fire', from: 1800, n: 'Lancer une mutinerie', d: 'Chaos garanti', w: 'jail', ok: () => true, run: () => {
    if (lim('riot', 1)) return ['Une mutinerie à la fois.', 'x'];
    if (chance(.3)) { S.p.prison = Math.max(1, S.p.prison - 1); fx({ happy: 10 }); return ['Mutinerie réussie. La direction a négocié : remise de peine pour tout le monde.', 'g']; }
    S.p.prison += 1; if (S.p.jailInfo) S.p.jailInfo.total += 1; fx({ health: -12 }); return ['Les équipes d\'intervention sont arrivées. Tu as tout pris. Un an de plus.', 'b'];
  } }
];
function activityList() {
  const p = S.p;
  return ACTIVITIES.filter(a => avail(a) && (!a.roy || isRoyal()) && (!a.nob || (!isRoyal() && nobleActions().length > 0)) && (!a.tt || (timeTravelOK() && !isRoyal())) && (a.w === 'both' || (p.prison ? a.w === 'jail' : a.w === 'free')))
    .map(a => Object.assign({}, a, { n: typeof a.n === 'function' ? a.n() : a.n, d: typeof a.d === 'function' ? a.d() : a.d }));
}
