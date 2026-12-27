/* ===== GALÈRE v3 — moteur (2/2) : vie, école d'époque, taf, santé, mort, événements ===== */
function relDies(r, how0) {
  const p = S.p; r.alive = false;
  const lbl = roleLabel(r).toLowerCase();
  if (r.type === 'pet') { say(`${r.first}, ton ${lbl}, est mort. Il a vécu une vie meilleure que la tienne.`, 'b', 'Animaux'); fx({ happy: -8 }); return; }
  const how = how0 || third(r.age > relLife(r, lifeAt()) - 10 ? pick(oldDeaths()) : r.age < 5 ? childDeath() : r.age < 15 ? pick(kidAcc()) : pick(accDeaths()), r);
  say(`${/^[aeiouéèêàâîôûœ]/i.test(lbl) ? 'Ton' : ag(r, 'Ton', 'Ta')} ${lbl} ${r.first} est ${ag(r, 'mort', 'morte')} à ${r.age} an${r.age > 1 ? 's' : ''}, ${how}`, 'death', 'Deuil');
  fx({ happy: -Math.round(r.rel / 4) - 4 });
  if (r.type === 'spouse' || r.type === 'lover') say(`Tu es désormais ${G('veuf', 'veuve')}.`, 'b');
  if (r.type === 'parent' && p.wealth > 0) {
    const inh = Math.round([0, 8000, 60000, 900000][p.wealth] * (0.5 + R()) * (rels('sib').length ? 1 / (rels('sib').length + 1) : 1));
    if (chance(.8)) { fx({ money: inh }); say(`Tu touches ${fmt(inh)} d'héritage. Tu pleures un peu moins.`, 'g', 'Héritage'); }
    else say(pick(['Tout l\'héritage est parti à une association de protection des pigeons.', 'Le notaire a trouvé des dettes. Beaucoup de dettes.']), 'b', 'Héritage');
  }
}

/* ---------- Famille élargie ---------- */
function genExtendedFamily() {
  const p = S.p; if (p.flags.famEl) return; p.flags.famEl = 1;
  let made = 0;
  rels('parent').forEach(par => {
    const side = par.gender === 'M' ? 'père' : 'mère';
    if (chance(.85)) { relLifeTick(addRel(Object.assign(npc('M', par.age + rnd(20, 32), par.age + rnd(24, 36), par.gender === 'M' ? par.last : null, par.cit), { type: 'gp', side, rel: rnd(40, 85) }))); made++; }
    if (chance(.9)) { relLifeTick(addRel(Object.assign(npc('F', par.age + rnd(20, 32), par.age + rnd(24, 36), null, par.cit), { type: 'gp', side, rel: rnd(45, 90) }))); made++; }
    const nSib = pick([0, 0, 1, 1, 2, 2, 3]);
    for (let i = 0; i < nSib; i++) {
      const au = addRel(Object.assign(npc(null, Math.max(16, par.age - 12), par.age + 12, par.gender === 'M' ? par.last : null, par.cit), { type: 'au', side, rel: rnd(30, 80) }));
      relLifeTick(au); made++;
      if (au.age >= 20 && chance(.5)) {
        const nCous = pick([0, 1, 1, 2]);
        for (let j = 0; j < nCous; j++) { relLifeTick(addRel(Object.assign(npc(null, 0, Math.max(0, au.age - 18), au.last, par.cit), { type: 'cousin', side, rel: rnd(30, 75) }))); made++; }
      }
    }
  });
  if (made) { fx({ happy: 3 }); say(pick([famXmas() ? 'Tu découvres le reste de la famille : grands-parents, tontons, tatas et une armée de cousins. Les repas de Noël vont être longs.' : 'Tu découvres le reste de la famille : grands-parents, tontons, tatas et une armée de cousins. Les repas de fête vont être longs.', 'Tu rencontres enfin la famille élargie. Beaucoup de monde, beaucoup d\'avis non sollicités.', 'Tata, tonton, mamie, papi, cousins… la tribu au complet débarque dans ta vie.']), 'n', 'Famille'); }
}
function genInLaws(r) {
  const p = S.p; if (r.type !== 'spouse' || p.flags['inlaw' + r.id]) return; p.flags['inlaw' + r.id] = 1;
  const dad = addRel(Object.assign(npc('M', r.age + rnd(18, 32), r.age + rnd(22, 36), r.gender === 'M' ? r.last : null, r.cit), { type: 'inlaw', rel: rnd(30, 70) }));
  relLifeTick(dad); relLifeTick(addRel(Object.assign(npc('F', r.age + rnd(18, 32), r.age + rnd(22, 36), null, r.cit), { type: 'inlaw', rel: rnd(35, 75) })));
  fx({ happy: 2 }); say(`Tu fais la connaissance de tes beaux-parents, ${dad.first} et compagnie. ${pick(['Ambiance polie mais tendue.', 'Ça se passe plutôt bien, en fait.', 'Ton beau-père t\'a déjà donné un conseil non sollicité sur ta carrière.'])}`, 'n', 'Belle-famille');
}
function timeWithAll() {
  const all = rels('parent|sib|gp|au|cousin|kid|spouse|lover|inlaw|friend');
  if (!all.length) return ['Tu es bien seul·e pour l\'instant.', 'x'];
  let n = 0, totalRel = 0;
  all.forEach(r => {
    const act = relActions(r).find(a => a.n === 'Passer du temps ensemble');
    if (!act) return;
    const before = r.rel; act.run();
    if (r.rel !== before) { n++; totalRel += r.rel - before; }
  });
  if (!n) return ['Tout le monde est déjà occupé pour l\'instant. Réessaie plus tard.', 'x'];
  return [`Tu as pris des nouvelles de ${n} proche${n > 1 ? 's' : ''}. ${totalRel >= 0 ? 'Bonne ambiance générale.' : 'Pas franchement une réussite, mais l\'intention y était.'}`, totalRel >= 0 ? 'g' : 'n'];
}
function familyReunion() {
  const fam = rels('parent|sib|gp|au|cousin|kid|spouse|inlaw');
  if (fam.length < 2) return ['Pas assez de monde à réunir pour l\'instant.', 'x'];
  if (lim('reunion', 1)) return ['Vous venez déjà de vous voir. Laisse retomber la poussière.', 'x'];
  const drama = chance(.3);
  fam.forEach(r => { r.rel = clamp(r.rel + (drama && chance(.4) ? rnd(-15, -4) : rnd(3, 10))); });
  fx({ happy: drama ? -4 : 6 });
  return drama
    ? [pick(['La réunion de famille a mal tourné : une vieille histoire d\'héritage est ressortie, et tout le monde a crié.', 'Un cousin a insulté une tata au moment du dessert. Classique.', 'Ton oncle a encore parlé politique. Deux chaises ont volé.']), 'b']
    : [pick(['Belle réunion de famille : tout le monde était content de se retrouver.', 'Repas de famille réussi, personne n\'a évoqué ni la politique ni l\'héritage.', 'Barbecue familial réussi. Même mamie a dansé.']), 'g'];
}

/* ---------- Vie des proches (activité, vie amoureuse) ---------- */
const STUDY_LABEL = { precepteur: 'a un précepteur à la maison', couvent: 'est au couvent', collège: 'est au collège', primaire: 'est en primaire', maternelle: 'est en maternelle', lycée: 'est au lycée', 'cours sup': 'poursuit des études' };
function relLoveLabel(r) {
  if (!r.love) return '';
  if (r.love === 'marié') return ag(r, 'Marié', 'Mariée');
  if (r.love === 'divorcé') return ag(r, 'Divorcé', 'Divorcée');
  if (r.love === 'veuf') return ag(r, 'Veuf', 'Veuve');
  return r.love === 'couple' ? 'En couple' : 'Célibataire';
}
function relActivityLabel(r) { if (r.retired) return 'Retraité·e'; if (r.job) return capF(r.job); if (r.study) return cap1(STUDY_LABEL[r.study] || 'étudie'); return r.age < 3 ? 'Bébé' : ''; }
function relLifeTick(r) {
  if (!r.alive || r.type === 'pet' || r.type === 'gone') return;
  const y = yearNow();
  if (r.rw == null) r.rw = clamp((S.p.wealth || 0) + rnd(-1, 1), 0, 3);
  if (r.age < 18) {
    const sc = enrollByAge({ age: r.age, wealth: r.rw, gender: r.gender }, y);
    r.study = sc ? sc.stage : null; r.job = null; r.retired = false;
  } else {
    const retAge = y < 1945 ? 68 : y < 2010 ? 62 : 64;
    if (r.retired || (r.age >= retAge && chance(.2))) { r.retired = true; r.job = null; r.study = null; }
    else { r.study = null; if (!r.job || chance(.08)) r.job = parentJob(r.rw, r.gender); }
  }
  if (r.type === 'parent') { r.love = S.p.flags.ev_divorce ? 'divorcé' : 'marié'; return; }
  if (r.type === 'spouse' || r.type === 'lover') {
    if (chance(Math.max(.01, (60 - r.rel) / 500))) {
      const breakup = chance(.45);
      r.rel = clamp(r.rel - rnd(30, 55)); fx({ happy: -rnd(10, 18) });
      say(`Tu apprends que ${r.first} te trompe${y >= 1990 ? ', avec des messages pas très discrets sur son téléphone' : ''}.${breakup ? ` ${ag(r, 'Il', 'Elle')} fait ses valises.` : ' Tu décides de rester, pour l\'instant.'}`, 'b', 'Amour');
      if (breakup) r.type = 'ex';
    }
    return;
  }
  if (r.age < 15) { r.love = null; return; }
  if (!r.love) r.love = r.age < 25 ? pick(['célibataire', 'célibataire', 'couple']) : pick(['célibataire', 'couple', 'couple', 'marié']);
  else if (r.love === 'célibataire') { if (chance(.18)) r.love = 'couple'; }
  else if (r.love === 'couple') { if (chance(.12)) r.love = 'marié'; else if (chance(.1)) r.love = 'célibataire'; }
  else if (r.love === 'marié') { if (chance(.03)) r.love = 'divorcé'; else if (r.age > 55 && chance(.015)) r.love = 'veuf'; }
  else if (r.love === 'divorcé') { if (chance(.12)) r.love = 'couple'; }
  else if (r.love === 'veuf') { if (chance(.04)) r.love = 'couple'; }
}

/* ---------- École selon l'époque ---------- */
/* L'école qui correspond à l'âge et à l'époque : arrivée tardive dans le système, immigration, sortie de prison, héritier… */
function enrollByAge(p = S.p, y = S.date.y) {
  const a = p.age;
  if (y < -3000 || a < 3 || a >= 18) return null;
  if (y < 1882) return a >= 6 && p.wealth >= 2 && y >= -52 ? { stage: a >= 12 && y >= 1556 ? (p.gender === 'F' ? 'couvent' : 'collège') : 'precepteur', grades: rnd(45, 75) } : null;
  if (a < 6) return y >= 1960 ? { stage: 'maternelle', grades: rnd(45, 80) } : null;
  if (a < 11) return { stage: 'primaire', grades: rnd(40, 75) };
  if (y >= 1959) return { stage: a < 15 ? 'collège' : 'lycée', grades: rnd(40, 70) };
  if (p.wealth >= 2) return { stage: 'lycée', grades: rnd(45, 75) };
  return a < schoolAge(y) ? { stage: 'cours sup', grades: rnd(35, 70) } : null;
}
/* Les élèves de l'Ancien Régime (petite école, précepteur, collège, couvent) basculent dans l'école de la République en 1882 */
function modernStage(sc, p, y) {
  const a = p.age, was = sc.stage;
  if (was === 'petite') sc.stage = a < 11 ? 'primaire' : 'cours sup';
  else if (was === 'precepteur') sc.stage = a < 11 ? 'primaire' : 'lycée';
  else if (was === 'couvent' || (was === 'collège' && y < 1959)) sc.stage = 'lycée';
  if (sc.stage !== was && !p.flags.ferry) { p.flags.ferry = 1; say(sc.stage === 'lycée' ? 'Réforme de l\'enseignement : tu passes au lycée, où l\'on prépare le bac.' : was === 'precepteur' ? 'Les lois Ferry rendent l\'école obligatoire : adieu le précepteur, bonjour l\'école communale et ses bancs en bois.' : 'Avec les lois Ferry, ta petite école devient l\'école communale, gratuite et laïque. Le curé fait la tête.', 'n', 'École'); }
}
function schoolYear() {
  const p = S.p, a = p.age, y = S.date.y, dm = (hid('disc') - 50) / 25;
  if (p.school && p.school.stage === 'sup') return supYear();
  if (y < 1882) return oldSchoolYear();
  const sc = p.school;
  if (!sc) {
    if (a >= 3 && a < 6 && y >= 1960) { p.school = { stage: 'maternelle', grades: rnd(45, 80) }; say(`Rentrée en maternelle. Tu as mordu quelqu'un dès le premier jour.`, 'n', 'École'); }
    else if (a === 6 && !p.job) { p.school = { stage: 'primaire', grades: rnd(40, 75) }; say(y < 1960 ? 'Rentrée à l\'école communale : blouse grise, encrier et maître sévère.' : 'CP. On t\'apprend à lire avec des histoires de lapins débiles.', 'n', 'École'); }
    else if (a > 6 && a < schoolAge(y) && !p.job && !p.mil) { const e = enrollByAge(p, y); if (e) { p.school = e; say(`L'école est obligatoire jusqu'à ${schoolAge(y)} ans : te voilà ${G('inscrit', 'inscrite')} ${e.stage === 'primaire' ? 'à l\'école' : e.stage === 'cours sup' ? 'au cours supérieur' : 'au ' + e.stage}, avec du retard. Tu es ${G('le plus grand', 'la plus grande')} de la classe.`, 'n', 'École'); } }
    return;
  }
  modernStage(sc, p, y);
  sc.grades = clamp(sc.grades + (p.st.smarts - 50) / 12 + rnd(-6, 6) + dm - (p.side ? 3 : 0) - (p.sport && p.sport.stage === 'formation' ? 2 : 0));
  if (a >= 7) p.lit = true;
  if (sc.stage === 'maternelle' && a >= 6) { sc.stage = 'primaire'; say(y < 1960 ? 'Rentrée à l\'école communale : blouse grise, encrier et maître sévère.' : 'CP. On t\'apprend à lire avec des histoires de lapins débiles.', 'n', 'École'); }
  else if (sc.stage === 'primaire' && a >= 11) {
    if (y >= 1959) { sc.stage = 'collège'; say(y < 1975 ? 'Entrée au CEG : blouse obligatoire et rédactions sur « mes vacances ».' : 'Bienvenue au collège : odeur de cantine, déo à la vanille et premiers drames.', 'n', 'École'); }
    else if (p.wealth >= 2 || sc.grades > 72) { sc.stage = 'lycée'; say(p.gender === 'F' && y < 1924 ? 'Tu entres au lycée de jeunes filles, tout neuf depuis la loi Camille Sée. Pas de latin pour les filles : on t\'apprend plutôt la couture et l\'économie domestique.' : p.wealth >= 2 ? 'Tu entres au lycée dès la sixième, comme les enfants de bonne famille. Latin obligatoire.' : `Grâce à une bourse, tu entres au lycée. Tu es ${G('le seul gamin', 'la seule gamine')} du village à continuer.`, 'g', 'École'); }
    else sc.stage = 'cours sup';
  } else if (sc.stage === 'cours sup' && a >= (y < 1936 ? 13 : 14)) {
    if (sc.grades + p.st.smarts / 3 + rnd(-15, 15) > 44) { p.degree = EDU_RANK[p.degree] >= 1 ? p.degree : 'cep'; say('Certificat d\'études obtenu ! Ta photo est affichée à la mairie. C\'est le diplôme de ta vie.', 'g', 'Diplôme'); }
    else say('Certificat d\'études raté. L\'instituteur a soupiré.', 'b', 'Diplôme');
    p.school = null; say(`Fin de l'école à ${a} ans. Direction le travail, comme presque tout le monde.`, 'n', 'École');
    if (y < 1960 && !p.job) queue('apprenti');
  } else if (sc.stage === 'collège' && a >= 15) {
    if (sc.grades + p.st.smarts / 3 + rnd(-15, 15) > 48) { if (EDU_RANK[p.degree] < 1) p.degree = 'brevet'; say(y < 1987 ? 'BEPC obtenu. Ton père a dit « bien » sans lever les yeux du journal.' : 'Brevet obtenu. Ta mère l\'a posté sur Facebook avec 14 émojis.', 'g', 'Diplôme'); }
    else say('Brevet raté. Il fallait le faire, honnêtement.', 'b', 'Diplôme');
    if (y < 1975 && sc.grades < 50 && p.wealth < 2) { sc.stage = 'fin'; say('Pas de lycée pour toi : orientation vers un CAP ou le travail à 16 ans.', 'n', 'École'); }
    else { sc.stage = 'lycée'; say('Entrée au lycée. Tu te prends pour quelqu\'un.', 'n', 'École'); }
  } else if (sc.stage === 'fin' && a >= 16) { p.school = null; say('Fin de la scolarité obligatoire. Bienvenue dans la vie active à 16 ans.', 'n', 'École'); }
  else if (sc.stage === 'lycée' && a >= 18) bacExam();
  else if (!['maternelle', 'primaire', 'cours sup', 'collège', 'fin', 'lycée'].includes(sc.stage)) { const e = enrollByAge(p, y); p.school = e; }
}
function bacExam() {
  const p = S.p, sc = p.school, s = sc.grades * 0.6 + p.st.smarts * 0.4 + rnd(-12, 12) + (hid('disc') - 50) / 10;
  p.flags.bac = s; p.school = null;
  if (s >= 46) {
    p.degree = 'bac';
    const m = s > 80 ? ' mention très bien' : s > 70 ? ' mention bien' : s > 60 ? ' mention assez bien' : '';
    say(`BAC OBTENU${m.toUpperCase()}. ${S.date.y < 1960 ? `Tu fais partie des rares ${G('bacheliers', 'bachelières')} de ta génération.` : 'Tu as hurlé devant le tableau d\'affichage.'}`, 'g', 'Diplôme'); fx({ happy: 15 });
  } else { say(`Bac raté. Tu as cherché ton nom trois fois. Il n'y était pas.`, 'b', 'Diplôme'); fx({ happy: -15 }); }
  queue('after_bac');
}
function supYear() {
  const p = S.p, sc = p.school, k = SUP[sc.kind]; sc.left--;
  sc.grades = clamp(sc.grades + (p.st.smarts - 55) / 10 + rnd(-8, 6) + (hid('disc') - 50) / 20 - (p.side ? 3 : 0));
  if (sc.kind === 'medecine' && sc.left === 8 && S.date.y >= 1971) {
    if (sc.grades * 0.5 + p.st.smarts * 0.5 + rnd(-10, 10) < 62) { say(`Concours de première année raté. Médecine, c'est fini. On te recase en fac de bio.`, 'b', 'Études'); fx({ happy: -20 }); Object.assign(sc, { kind: 'fac', left: 2 }); return; }
    say(`Concours de première année réussi ! Tu n'as pas dormi depuis un an.`, 'g', 'Études');
  }
  if (sc.left <= 0) {
    if (sc.grades + rnd(-15, 15) >= 40) {
      p.degree = EDU_RANK[p.degree] > EDU_RANK[k.deg] ? p.degree : k.deg; p.school = null; const yy = S.date.y;
      say(sc.kind === 'alternance' && yy < 1911 ? `Fin de ton apprentissage : ton maître te déclare ${G('bon ouvrier', 'bonne ouvrière')}.${yy < 1789 ? ' Tu peux partir sur les routes faire ton tour de France.' : ''}` : `${G('Diplômé', 'Diplômée')} : ${eduName(k.deg)}. ${yy < 1800 ? 'Tu as eu droit à une cérémonie en latin et à un banquet trop arrosé.' : 'Tu as lancé ton chapeau et il est tombé dans une poubelle.'}`, 'g', 'Diplôme'); fx({ happy: 12 });
      if (k.deg === 'licence' && S.date.y >= 1966) queue('after_licence');
    } else if (!sc.redo) { sc.redo = true; sc.left = 1; say(`Année ratée. Redoublement.`, 'b', 'Études'); fx({ happy: -8 }); }
    else { p.school = null; say(`Viré${G('', 'e')} ${deArt(supName(sc.kind))} pour résultats catastrophiques.`, 'b', 'Études'); fx({ happy: -15 }); }
  }
}
function oldSchoolYear() {
  const p = S.p, a = p.age, y = S.date.y, sc = p.school, era = eraOf().id;
  if (era === 'prehist') { if (a >= 13 && !p.flags.rite) { p.flags.rite = 1; queue('rite'); } return; }
  if (!sc) {
    if (a === 6) {
      if (p.wealth >= 2 && y >= -52) { p.school = { stage: 'precepteur', grades: rnd(45, 80) }; say(era === 'antiq' ? 'Un grammairien grec t\'apprend à lire le latin. Il te tape sur les doigts avec une baguette.' : era === 'moyen' ? 'Un moine t\'apprend à lire dans un psautier. Il sent la soupe aux choux.' : `${y < 1600 ? 'Un précepteur humaniste' : 'Un précepteur en perruque'} t'apprend le latin, le grec et les bonnes manières${p.gender === 'F' ? ', avec ta gouvernante qui surveille ton maintien' : ''}.`, 'n', 'Éducation'); }
      else if (y >= 1600 && chance(y < 1700 ? .25 : y < 1789 ? .4 : y < 1833 ? .5 : .65)) { p.school = { stage: 'petite', grades: rnd(35, 70) }; say(y < 1789 ? 'Tu vas à la petite école du curé : catéchisme, lecture et coups de règle.' : 'Tu vas à l\'école du village. Le maître est aussi le sonneur de cloches.', 'n', 'Éducation'); }
    }
    if (a === 12 && !p.lit && !p.job && chance(.6)) queue('apprenti');
    return;
  }
  sc.grades = clamp(sc.grades + (p.st.smarts - 50) / 12 + rnd(-6, 6));
  if (a >= 8) p.lit = true;
  const F = p.gender === 'F';
  if (sc.stage === 'petite' && a >= 11) { p.school = null; say('Fin de la petite école. Tu sais lire, écrire et compter : un luxe à cette époque.', 'g', 'Éducation'); if (!p.job) queue('apprenti'); }
  else if (sc.stage === 'precepteur' && a >= 12 && a < 18 && y >= 1556) { sc.stage = F ? 'couvent' : 'collège'; say(F ? 'On t\'envoie parfaire ton éducation au couvent des Ursulines : broderie, catéchisme, musique et silence au réfectoire.' : 'Tu entres au collège des jésuites. Latin, rhétorique et messe tous les matins.', 'n', 'Éducation'); }
  else if (sc.stage === 'couvent' && a >= 16) { p.school = null; say('Tu sors du couvent. Tu sais broder, prier, jouer du clavecin et faire la révérence. Ta mère commence à te chercher un mari.', 'g', 'Éducation'); if (y >= 1200) queue('after_bac'); }
  else if (['precepteur', 'collège', 'lycée'].includes(sc.stage) && a >= 18) {
    if (y >= 1808 && !(F && y < 1861)) { sc.stage = 'lycée'; bacExam(); }
    else { p.school = null; say('Tes études sont finies. Tu sais lire le latin, citer Cicéron et t\'ennuyer avec élégance.', 'g', 'Éducation'); if (y >= 1200) queue('after_bac'); }
  }
  else if (!['petite', 'precepteur', 'collège', 'couvent', 'lycée'].includes(sc.stage)) p.school = enrollByAge(p, y);
}
const SUP_F = { fac: 1861, medecine: 1868, commerce: 1916, master: 1966, alternance: 476 };
function supWhy(k, p = S.p, y = yearNow()) {
  if (y < SUP_FROM[k]) return y < 1200 && k !== 'alternance' ? 'Il n\'y a pas encore d\'université à ton époque' : 'Ça n\'existe pas encore à ton époque';
  if (p.gender === 'F' && y < SUP_F[k]) return k === 'commerce' ? 'Les écoles de commerce sont fermées aux femmes à ton époque' : 'L\'université est fermée aux femmes à ton époque';
  return '';
}
const SUP_FROM = { fac: 1200, master: 1966, commerce: 1819, medecine: 1200, alternance: 476 };
const supOk = k => yearNow() >= SUP_FROM[k];
function supName(k, y = yearNow()) {
  if (k === 'fac' && y < 1808) return 'l\'université (théologie, droit ou arts)';
  if (k === 'medecine' && y < 1800) return 'la faculté de médecine (saignées et latin)';
  if (k === 'alternance' && y < 1987) return 'un apprentissage';
  if (k === 'master' && y < 2002) return 'une maîtrise';
  return SUP[k].name;
}

/* ---------- Taf ---------- */
function workYear() {
  const p = S.p;
  for (const key of ['job', 'side']) {
    const j = p[key]; if (!j || j.paused) continue;
    if (j.id && j.id.startsWith('reconv_')) { j.yrs++; reconvYear(j); continue; }
    if (key === 'job' && proOf(j)) { j.yrs++; proYear(j); continue; }
    j.yrs++; j.lvlYrs = (j.lvlYrs || 0) + 1; j.perf = clamp(j.perf + rnd(-9, 6) + (hid('disc') - 50) / 20);
    const def = jobDef(j.id, key);
    if (j.appr && --j.appr === 0) { j.salary = Math.round(j.salary * 2.5 / 100) * 100; say(`Fin de l'apprentissage : tu deviens ${S.date.y < 1800 ? 'compagnon' : 'ouvrier qualifié'}${G('', ' (enfin, compagne)')}. Salaire : ${fmt(j.salary)} par an.`, 'big', 'Taf'); fx({ happy: 8 }); }
    if (j.id === 'influ') j.salary = rnd(1, 18) * rnd(1, 9) * 1000;
    if (j.perf > 40) j.warned = 0;
    if (j.perf < 12) {
      if (j.warned) { say(`Licencié${G('', 'e')} de ton poste de ${j.title} : on t'avait prévenu${G('', 'e')}, rien n'a changé.`, 'b', 'Taf'); p[key] = null; fx({ happy: -15 }); continue; }
      j.warned = 1; j.perf = 22; say(`Avertissement : ${S.date.y < 1900 ? 'ton maître' : 'ta hiérarchie'} n'est pas content${G('', 'e')} de ton travail. Une dernière chance avant la porte.`, 'b', 'Taf'); fx({ happy: -10 }); continue;
    }
    j.highYrs = j.perf > 85 ? (j.highYrs || 0) + 1 : 0;
    if (j.highYrs >= 2) {
      j.highYrs = 0; j.perf = clamp(j.perf - 55); fx({ health: -10, happy: -14 });
      say(`Burn-out. Deux ans à carburer à fond comme ${lc1(j.title)}, ça finit par se payer : tu t'écroules et il te faut du temps pour t'en remettre.`, 'b', 'Taf');
      continue;
    }
    if (def && def.ladder && (j.lvl || 0) < def.ladder.length - 1 && j.perf > 72 && j.lvlYrs >= 2 && chance(.5)) {
      j.lvl = (j.lvl || 0) + 1; j.lvlYrs = 0; j.perf -= 25;
      const L = def.ladder[j.lvl]; j.title = gt(L.t); j.salary = Math.round(def.s * L.x * C().sal * (0.95 + R() * 0.1) / 100) * 100;
      say(`PROMOTION : tu deviens ${j.title}. Salaire : ${fmt(j.salary)} par an.`, 'big', 'Taf'); fx({ happy: 10 });
    } else if (j.perf > 75 && chance(.35)) { j.salary = Math.round(j.salary * 1.08 / 100) * 100; j.perf -= 15; say(`Augmentation ! Tu passes à ${fmt(j.salary)} par an.`, 'g', 'Taf'); fx({ happy: 5 }); }
    else if (chance(.3)) { const fl = jobFlavor(j); if (fl[2].perf) j.perf = clamp(j.perf + fl[2].perf); fx({ happy: fl[2].happy, health: fl[2].health, money: fl[2].money }); say(fl[0], fl[1], key === 'side' ? 'Job étudiant' : 'Taf'); }
    if (key === 'side' && !p.school && p.age > 25) { say(`Tu n'es plus étudiant${G('', 'e')} : fin de ton job de ${j.title}.`, 'n', 'Taf'); p.side = null; }
  }
}
const gt = t => Array.isArray(t) ? (S.p.gender === 'F' ? t[1] : t[0]) : t;
function jobTitle(j) { return gt(j.ladder ? j.ladder[0].t : j.t); }
function jobDef(id, key) { return (key === 'side' ? STUDENT_JOBS : allJobs()).find(x => x.id === id); }
const minWorkAge = (y = yearNow()) => y < 1874 ? 8 : y < 1892 ? 12 : y < 1936 ? 13 : y < 1959 ? 14 : 16;
function jobOk(j) {
  const p = S.p;
  const eff = (j.age || 16) > 16 ? j.age : Math.max(minWorkAge(), j.age || 16);
  if (p.age < eff) return false;
  if (j.clean && p.record) return false;
  if (j.sex && j.sex !== p.gender && (!j.sexTo || yearNow() <= j.sexTo)) return false;
  if (j.lit && !p.lit) return false;
  if (j.wealth && p.wealth < j.wealth) return false;
  if (j.odd && isRoyal()) return false;
  if (j.spec) return p.degree === j.spec;
  return EDU_RANK[p.degree] >= (j.deg || 0);
}
function hireChance(j) {
  const p = S.p;
  let c = 0.38 + (p.st.smarts - 50) / 200 + (p.st.looks - 50) / 300 + (EDU_RANK[p.degree] - (j.deg || 0)) * 0.07 - (p.record ? 0.25 : 0) + luck() / 5 + (hid('charm') - 50) / 400;
  if (j.minS && p.st.smarts < j.minS) c -= 0.3;
  if (j.minL && p.st.looks < j.minL) c -= 0.4;
  if (j.minH && p.st.health < j.minH) c -= 0.35;
  if (S.date.y >= 1900 && !speaks(p, C())) c -= 0.25;
  if (p.permit && p.permit.noWork) c -= 0.5;
  if (p.bracelet) c -= .15;
  c += fameHire();
  return Math.max(0.04, Math.min(0.9, c));
}
function applyJob(j, student) {
  const p = S.p;
  if (p.mil) return ['Tu es sous les drapeaux. Ton seul employeur, c\'est l\'armée.', 'x'];
  if (lim('apply', 4)) return [`Les recruteurs te connaissent par cœur. Reviens plus tard.`, 'x'];
  if (!chance(hireChance(j))) return [pick(jobFails()), 'b'];
  const key = student ? 'side' : 'job';
  if (p[key]) say(`Tu quittes ton poste de ${p[key].title} sans prévenir personne.`, 'n', 'Taf');
  p[key] = { id: j.id, title: jobTitle(j), salary: Math.round(j.s * C().sal * (0.9 + R() * 0.2) / 100) * 100, perf: 50, yrs: 0, lvl: 0, lvlYrs: 0, cat: j.cat };
  if (!student) { p.retired = false; if (p.sport && p.sport.stage === 'pro' && !p.sport.semi) { say('Tu mets ta carrière sportive entre parenthèses.', 'n', 'Sport'); p.sport.stage = 'free'; } }
  fx({ happy: 8 });
  return [`Embauché${G('', 'e')} comme ${p[key].title} à ${fmt(p[key].salary)} par an. ${pick(jobWins())}`, 'g'];
}
function startSup(kind) {
  const p = S.p, k = SUP[kind], why = supWhy(kind);
  if (why) return [why + '.', 'x'];
  p.school = { stage: 'sup', kind, left: k.yrs, grades: rnd(45, 70) };
  return [`Tu commences ${supName(kind)}. ${S.date.y < 1900 ? 'Tu côtoies surtout des fils de notables.' : k.line}`, 'g'];
}

/* ---------- Santé et mort ---------- */
function sickYear() {
  const p = S.p, y = S.date.y, L = lifeAt(), gm = 1.4 - hid('genes') / 100 * 0.8;
  const base = (0.03 + (p.age > L.old - 30 ? 0.05 : 0) + (p.st.health < 35 ? 0.08 : 0) + p.addict * 0.001) * gm * (y < 1946 ? 1.5 : 1);
  if (!p.sick && chance(base)) {
    const pool = DISEASES.filter(d => p.age >= d.min && avail(d) && !d.chr);
    p.sick = Object.assign({}, pick(pool));
    say(`Diagnostic : tu as ${p.sick.name}.`, 'b', 'Santé'); fx({ happy: -6 });
  }
  if (p.sick) {
    p.st.health = clamp(p.st.health - p.sick.sev * rnd(1, 4));
    if (chance([0, .5, .2, .05][p.sick.sev] * Math.min(1.2, L.med + .3))) { p.sick = null; say(`Guérison spontanée. Ton système immunitaire mérite une prime.`, 'g', 'Santé'); }
  }
}
function checkDeath() {
  const p = S.p, L = lifeAt(); let cause = null;
  const gm = 1.5 - hid('genes') / 100;
  if (p.st.health <= 0) cause = hpCause() || (p.sick ? p.sick.cause : p.age >= 70 ? pick(oldDeaths()) : `d'épuisement total. Ton corps a posé sa démission.`);
  else if (p.age >= L.old && chance((p.age - L.old + 3) * L.k * (1 + (60 - p.st.health) / 100) * gm)) cause = pick(oldDeaths());
  else if (p.age > 4 && chance(L.acc * (1.3 - (hid('luck') / 100) * 0.6))) cause = p.age < 15 ? pick(kidAcc()) : pick(accDeaths());
  else if (p.age >= (L.cap || 118)) cause = `de vieillesse. Même la science a abandonné.`;
  if (!cause) return false;
  die(cause); return true;
}
function die(cause) {
  const p = S.p; if (S.dead) return;
  say(`Tu es ${G('mort', 'morte')} à ${p.age} ans, ${cause}`, 'death', 'Fin');
  S.dead = { cause, age: p.age, worth: netWorth(), ribbon: ribbon(), y: S.date.y };
  if (typeof updateRecords === 'function') updateRecords();
  if (typeof checkChallenges === 'function') checkChallenges();
  S.queue = []; save();
}
function ribbon() {
  const p = S.p, w = netWorth(), kids = p.rels.filter(r => r.type === 'kid').length, f = p.flags;
  const list = [
    [p.age < 6, 'Éphémère'], [S.realm && S.realm.mon && S.realm.mon.who === 'player' && p.royal && !S.realm.pre, S.realm && S.realm.pow === 'clan' ? G('Chef du clan', 'Cheffe du clan') : G('Roi', 'Reine')], [f.coupOk, G('Putschiste', 'Putschiste')], [f.tj, G('Voyageur temporel', 'Voyageuse temporelle')], [f.leap, 'Génie'], [f.magnat, G('Magnat', 'Magnate')], [p.art && p.art.rep >= 80, G('Artiste culte', 'Artiste culte')], [p.art && p.art.rep < 40 && p.art.works.some(w => w.q >= 80), G('Génie incompris', 'Génie incompris')], [f.failli, G('Failli', 'Faillie')], [p.pol && p.pol.maxL >= 7, 'Chef d\'État'], [p.pol && p.pol.maxL >= 5, 'Ministre'], [p.royal && S.realm, p.royal && p.royal.renounced ? G('Prince rouge', 'Princesse rouge') : 'Altesse'], [f.legend, 'Légende du sport'], [f.parrain, 'Parrain'], [f.baron, 'Baron de la drogue'], [f.ballon, 'Ballon d\'Or'],
    [f.resistant, G('Résistant', 'Résistante')], ...hpRibbons(), [p.record >= 3 || p.crimes >= 10, 'Racaille'], [w >= 5e6, 'Gros bonnet'], [p.lived.length >= 3, 'Globe-trotteur'],
    [w < -2000, G('Endetté', 'Endettée') + ' à vie'], [kids >= 6, 'Lapin'], [p.lovers >= 6, `Cœur d'artichaut`],
    [EDU_RANK[p.degree] >= 4 && p.st.smarts > 75, 'Cerveau'], [p.age >= 95 || p.age >= lifeAt().old + 30, 'Increvable'],
    [p.earned === 0 && p.age > 30, 'Glandeur pro'], [p.st.happy > 80, G('Bienheureux', 'Bienheureuse')]
  ];
  const r = list.find(x => x[0]); return r ? r[1] : G('Banal', 'Banale');
}

/* ---------- Événements ---------- */
function queue(id, ctx) { const e = EV[id]; if (!e) return; S.queue.push({ id, ctx: ctx || (e.init ? e.init(S) : {}) }); }
function randomEvents(n) {
  const p = S.p; if (p.age < 2) return;
  if (n == null) n = pick([0, 1, 1, 1, 2, 2]);
  const ea = evAge(p), pool = EVENTS.filter(e => ea >= e.a[0] && ea <= e.a[1] && avail(e) && (!e.once || !p.flags['ev_' + e.id])
    && (p.prison > 0) === !!e.jail && (!e.mil || !!p.mil) && (e.mil || !p.mil || e.any) && (!e.if || e.if(S)));
  while (n-- > 0 && pool.length) {
    const tot = pool.reduce((t, e) => t + (e.w || 2), 0); let x = R() * tot, i = 0;
    for (; i < pool.length - 1; i++) { x -= (pool[i].w || 2); if (x <= 0) break; }
    const e = pool.splice(i, 1)[0];
    if (e.once) p.flags['ev_' + e.id] = 1;
    if (e.auto) { const r = e.auto(S); if (r) say(r[0], r[1], e.title || r[2]); } else queue(e.id);
  }
}
function peekEvent() {
  while (S.queue.length) { const q = S.queue[0], e = EV[q.id]; if (!e.if || e.keep || e.if(S)) return q; S.queue.shift(); }
  return null;
}
function evText(q) { const e = EV[q.id]; return { title: e.title || '', text: e.t(S, q.ctx) }; }
function evChoices(q) {
  const e = EV[q.id];
  return e.c.map((c, i) => { const ok = !c[2] || !!c[2](S, q.ctx); return { i, ok, n: ok ? (typeof c[0] === 'function' ? c[0](S, q.ctx) : c[0]) : '' }; }).filter(c => c.ok);
}
function resolve(i) {
  const q = S.queue.shift(); if (!q) return null;
  const e = EV[q.id]; FX = []; FXS = 1; const f0 = S.p.fame || 0;
  const r = e.c[i][1](S, q.ctx) || ['…', 'n'];
  fameFx(f0);
  if (!['x', 'q'].includes(r[1])) say(r[0], r[1], e.title);
  after(); return { t: r[0], tone: r[1], fx: FX };
}
function act(fn, tag) {
  if (!S || S.dead) return null;
  FX = []; FXS = monthly() ? 0.5 : 1;
  const f0 = S.p.fame || 0;
  let r; try { r = fn() || [`Rien ne se passe.`, 'n']; } finally { FXS = 1; }
  fameFx(f0);
  if (!['x', 'q'].includes(r[1])) say(r[0], r[1], tag);
  after(); return { t: r[0], tone: r[1], fx: FX };
}
function after() {
  const p = S.p;
  if (!S.dead && p.st.health <= 0) die(hpCause() || (p.sick ? p.sick.cause : `d'un arrêt cardiaque en plein milieu de ta journée.`));
  save();
}

/* ---------- Bébés ---------- */
function startPreg(par, adopt) { S.p.preg = { by: par ? par.id : null, adopt: !!adopt }; }
function birth() {
  const p = S.p, pr = p.preg; p.preg = null;
  const par = p.rels.find(r => r.id === pr.by);
  const fam = p.gender === 'M' ? p.last : (par && par.gender === 'M' ? par.last : p.last);
  const k = addRel(Object.assign(npc(null, 0, 0, fam), { type: 'kid', rel: 85, dev: { happy: 50, health: 50, smarts: 50, disc: 50 }, from: [p.look, par && par.look], cit: p.country }));
  if (S.date.y < 1900 && chance(.12) && !pr.adopt) { say(`L'accouchement s'est mal passé. ${k.first} n'a pas survécu.`, 'death', 'Famille'); k.alive = false; fx({ happy: -25 }); return; }
  if (S.date.y < 1900 && p.gender === 'F' && !pr.adopt && chance(lifeAt().child * 1.2)) { die('en couches, comme tant de femmes de ton époque.'); return; }
  say(pr.adopt ? `Adoption finalisée : ${k.first} arrive à la maison et a déjà cassé un vase.` : `Naissance de ${k.first} ! ${ag(k, 'Un petit garçon', 'Une petite fille')} qui hurle déjà.`, 'big', 'Famille');
  fx({ happy: 12 });
}

/* ---------- Sauvegarde et migration ---------- */
function save() { if (typeof Saves !== 'undefined') Saves.persist(); }
function migrate(s) {
  if (!s || !s.p) return null;
  if (s.v === 1) {
    const p = s.p;
    Object.assign(p, { month: 0, country: 'FR', cits: ['FR'], langs: ['fr'], side: null, jailInfo: p.prison ? { behav: 50, total: p.prison * 12, served: 0, resp: 0 } : null, ath: rnd(5, 95), skills: {}, sport: null, gang: null, deal: null, visa: null, permit: null, preg: null, resYears: 0, fame: 0, lived: ['FR'] });
    p.prison = (p.prison || 0) * 12;
    if (!COUNTRIES.FR.cities.includes(p.city)) COUNTRIES.FR.cities.push(p.city);
    p.look = genLook(p.gender);
    p.rels.forEach(r => { if (!r.look && r.type !== 'pet' && r.type !== 'gone') r.look = genLook(r.gender); r.cit = r.cit || 'FR'; });
    Object.assign(s, { v: 2, cfg: { step: 'year' }, date: { y: 2026 + p.age, m: rnd(0, 11) }, acc: { inc: 0, out: 0 } });
    s.log.forEach(l => l.l = l.l.map(x => [x[0], x[1], x[2] || '']));
  }
  if (s.v === 2) {
    const p = s.p;
    Object.assign(p, { dirty: p.dirty || 0, lit: true, recordList: [], sursis: null, bracelet: 0, mil: null, crim: null, pot: {}, gift: null, god: false,
      hid: p.hid || { disc: rnd(10, 90), luck: rnd(10, 90), genes: rnd(15, 95), fert: rnd(20, 95), charm: rnd(10, 90), will: rnd(10, 90) } });
    p.assets = (p.assets || []).map((a, i) => ({ id: a.id || uid(), k: a.kind === 'home' ? 'home' : 'car', n: a.n, item: null, value: a.value, cost: a.value, loan: a.loan || 0, pay: a.pay || 0, cond: 80, ins: false, rented: false, main: a.kind === 'home' && !p.assets.slice(0, i).some(b => b.kind === 'home'), y: s.date.y }));
    if (p.sport) p.sport = migrateSport(p.sport);
    if (p.gang) p.gang = Object.assign({ loyal: 60, terr: 1 }, p.gang);
    if (p.deal) p.deal = null;
    s.v = 3; s.hist = s.hist || {};
  }
  if (s.cfg && s.cfg.step === 'month') s.cfg.step = 'year';
  if (!s.tyr) {
    const p = s.p, toY = m => Math.max(1, Math.ceil(m / 12));
    if (p.prison) { p.prison = toY(p.prison); if (p.jailInfo) { p.jailInfo.total = toY(p.jailInfo.total); p.jailInfo.served = Math.floor((p.jailInfo.served || 0) / 12); } }
    if (p.bracelet) p.bracelet = toY(p.bracelet);
    if (p.mil && p.mil.m != null) p.mil.m = toY(p.mil.m);
    if (p.visa && p.visa.m != null) p.visa.m = toY(p.visa.m);
    if (p.permit && p.permit.m != null) p.permit.m = toY(p.permit.m);
    if (p.preg) delete p.preg.m;
    if (p.sport) { if (p.sport.inj) p.sport.inj = toY(p.sport.inj); if (p.sport.ban) p.sport.ban = toY(p.sport.ban); }
    s.tyr = true;
  }
  return s.v === 3 ? s : null;
}
function continueAs(kid, god) {
  const old = S.p, cfg = S.cfg, year = S.date.y, sp = old.rels.find(r => (r.type === 'spouse' || r.type === 'lover') && r.alive);
  const heirs = old.rels.filter(r => r.type === 'kid' && r.alive).length || 1;
  const COS = old.cos || [], inh = Math.max(0, Math.round((netWorth() - (old.dirty || 0) - coWorth()) / heirs));
  const parents = [{ type: 'parent', gender: old.gender, first: old.first, last: old.last, age: old.age, rel: kid.rel, alive: false, look: old.look }];
  if (sp) parents.push({ type: 'parent', gender: sp.gender, first: sp.first, last: sp.last, age: sp.age, rel: rnd(40, 80), look: sp.look });
  const kd = kid.dev || null;
  const st = god ? Object.assign({}, god.st) : {
    happy: clamp(rnd(30, 70) + (kd ? (kd.happy - 50) * .4 : 0)),
    health: clamp(rnd(60, 100) + (kd ? (kd.health - 50) * .4 : 0)),
    smarts: clamp(old.st.smarts * .4 + rnd(10, 60) + (kd ? (kd.smarts - 50) * .4 : 0)),
    looks: rnd(10, 92)
  };
  const H = {}; if (god) Object.assign(H, god.hid); else for (const k in old.hid) H[k] = clamp(old.hid[k] * .45 + rnd(10, 60) + (k === 'disc' && kd ? (kd.disc - 50) * .4 : 0));
  const ath = god ? god.ath : clamp(old.ath * .5 + rnd(0, 50));
  const PK = powerKeep(), DK = S.disc || null, MI = S.musInv || null;
  newLife({ first: kid.first, last: kid.last, gender: kid.gender, age: kid.age, country: old.country, city: old.city, dep: old.dep || null, cits: Array.from(new Set([kid.cit || old.country].concat(old.cits))), langs: old.langs.slice(), look: kid.look,
    wealth: Math.max(0, Math.min(3, Math.floor(Math.log10(Math.max(10, inh)) - 3))), st, hid: H, ath, money: inh, parents, gen: old.gen + 1, cfg, year, month: S.date.m,
    god: !!god, gift: god && god.gift !== 'rnd' ? (god.gift || null) : undefined,
    degree: kid.age >= 18 ? pick(['aucun', 'bac', 'bac', 'licence']) : 'aucun', home: kid.age >= 18 ? 'loc' : 'parents', lit: kid.age >= 8 && (year >= 1882 || old.lit) });
  if (S.p.country !== 'FR' && !S.p.cits.includes(S.p.country)) S.p.permit = { type: 'famille', long: true };
  old.rels.filter(r => r.type === 'kid' && r !== kid && r.alive).forEach(s => addRel({ type: 'sib', gender: s.gender, first: s.first, last: s.last, age: s.age, rel: rnd(30, 80), look: s.look }));
  powerInherit(PK, kid, old);
  nobleInherit(old, kid);
  if (DK) S.disc = DK;
  if (MI) S.musInv = MI;
  artLegacy(old);
  musicLegacy(old);
  cinemaLegacy(old);
  peintLegacy(old);
  sculptLegacy(old);
  theatLegacy(old);
  danseLegacy(old);
  litLegacy(old);
  humLegacy(old);
  photoLegacy(old);
  healthInherit(old);
  fameInherit(old);
  if (COS.length) { S.p.cos = COS.map(c => Object.assign(c, { gen: (c.gen || 1) + 1 })); say(`Tu hérites de l'entreprise familiale : ${COS.map(c => `« ${c.n} »`).join(', ')}. À toi de faire mieux que tes parents, ou de tout couler.`, 'big', 'Entreprise'); }
  if (kd) {
    const avg = (kd.happy + kd.health + kd.smarts + kd.disc) / 4;
    if (avg >= 70) say(`${kid.first} a eu une enfance choyée. ${ag(kid, 'Il', 'Elle')} démarre dans la vie avec une sacrée longueur d'avance.`, 'g', 'Famille');
    else if (avg <= 30) say(`${kid.first} a eu une enfance compliquée. ${ag(kid, 'Il', 'Elle')} démarre dans la vie avec quelques cicatrices.`, 'b', 'Famille');
  }
  save(); return S;
}
/* ---------- Switch de vie volontaire : incarner un enfant encore vivant, sans que l'ancien perso meure ---------- */
function switchToChild(kid, god) {
  const old = S.p, cfg = S.cfg, year = S.date.y, month = S.date.m;
  const MI = S.musInv || null, DK = S.disc || null;
  const sp = old.rels.find(r => (r.type === 'spouse' || r.type === 'lover') && r.alive);
  const oldJob = old.job ? old.job.title : null;
  const parents = [{ type: 'parent', gender: old.gender, first: old.first, last: old.last, age: old.age, rel: kid.rel, alive: true, look: old.look, job: oldJob, retired: !!old.retired }];
  if (sp) parents.push({ type: 'parent', gender: sp.gender, first: sp.first, last: sp.last, age: sp.age, rel: rnd(40, 80), alive: true, look: sp.look, job: sp.job || null, retired: !!sp.retired });
  const kd = kid.dev || null;
  const st = god ? Object.assign({}, god.st) : { happy: clamp(rnd(30, 70) + (kd ? (kd.happy - 50) * .4 : 0)), health: clamp(rnd(60, 100) + (kd ? (kd.health - 50) * .4 : 0)), smarts: clamp(old.st.smarts * .4 + rnd(10, 60) + (kd ? (kd.smarts - 50) * .4 : 0)), looks: rnd(10, 92) };
  const H = {}; if (god) Object.assign(H, god.hid); else for (const k in old.hid) H[k] = clamp(old.hid[k] * .45 + rnd(10, 60) + (k === 'disc' && kd ? (kd.disc - 50) * .4 : 0));
  const ath = god ? god.ath : clamp(old.ath * .5 + rnd(0, 50));
  newLife({ first: kid.first, last: kid.last, gender: kid.gender, age: kid.age, country: old.country, city: old.city, dep: old.dep || null, cits: Array.from(new Set([kid.cit || old.country].concat(old.cits))), langs: old.langs.slice(), look: kid.look,
    wealth: Math.max(0, Math.min(3, old.wealth)), st, hid: H, ath, money: 0, parents, gen: old.gen + 1, cfg, year, month,
    god: !!god, gift: god && god.gift !== 'rnd' ? (god.gift || null) : undefined,
    degree: kid.age >= 18 ? pick(['aucun', 'bac', 'bac', 'licence']) : 'aucun', home: kid.age >= 18 ? 'loc' : 'parents', lit: kid.age >= 8 && (year >= 1882 || old.lit) });
  if (MI) S.musInv = MI;
  if (DK) S.disc = DK;
  if (S.p.country !== 'FR' && !S.p.cits.includes(S.p.country)) S.p.permit = { type: 'famille', long: true };
  old.rels.filter(r => r.type === 'kid' && r !== kid && r.alive).forEach(s => addRel({ type: 'sib', gender: s.gender, first: s.first, last: s.last, age: s.age, rel: rnd(30, 80), look: s.look }));
  if (kd) {
    const avg = (kd.happy + kd.health + kd.smarts + kd.disc) / 4;
    if (avg >= 70) say(`${kid.first} a eu une enfance choyée. ${ag(kid, 'Il', 'Elle')} démarre dans la vie avec une sacrée longueur d'avance.`, 'g', 'Famille');
    else if (avg <= 30) say(`${kid.first} a eu une enfance compliquée. ${ag(kid, 'Il', 'Elle')} démarre dans la vie avec quelques cicatrices.`, 'b', 'Famille');
  }
  save(); return S;
}
