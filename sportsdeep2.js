/* ===== GALÈRE v5.87 — carrière sportive plus profonde (2/2) : blessures (traitement, rééducation, peur de rejouer,
   come-back) et après-carrière (entraîneur, sélectionneur, consultant, dirigeant, le vide, les arnaques). ===== */
const r18Mod = sp => !!sp && SP[sp.id] && !ANCIENT[SP[sp.id].kind] && yearNow() >= 1930;

/* ---------- Blessures ---------- */
injuryRoll = (orig => function (sp) {
  const before = sp.inj || 0, fr = sp.r18fragile; orig(sp);
  if (!before && sp.inj && fr && chance(.4)) { sp.inj++; say('Ta blessure mal soignée de l\'an dernier a lâché à nouveau. Plus longue, cette fois.', 'b', SP[sp.id].n); }
  if (!before && sp.inj && r18Mod(sp) && sp.stage === 'pro') { sp.r18big = sp.inj >= 1 ? 1 : 0; queue('r18_traitement', { y: sp.inj }); }
})(injuryRoll);
sportMonth = (orig => function () {
  const sp = S.p.sport, had = sp && sp.inj > 0; orig();
  if (sp && had && sp.inj === 0 && sp.r18big && sp.stage !== 'ret') { sp.r18big = 0; if (chance(.5)) queue('r18_peur'); }
})(sportMonth);
sportYear = (orig => function () {
  const sp0 = S.p.sport, injured = sp0 && sp0.inj > 0;
  orig(); const p = S.p, sp = p.sport; if (!sp || S.dead) return;
  if (injured && sp.inj > 0 && sp.stage === 'pro' && r18Mod(sp) && chance(.6)) queue('r18_reeduc');
})(sportYear);

ev({ id: 'r18_traitement', title: 'Le traitement', keep: true, if: s => !!s.p.sport && s.p.sport.inj > 0,
  t: (s, c) => `Le médecin du club te montre l'IRM. Sans rien faire de spécial, c'est ${ans(c.y || 1)} d'arrêt. Il te propose trois options.`,
  c: [[() => `Le chirurgien star de Barcelone (${fmt(Math.round(30000 * sportPay()))})`, s => { const sp = s.p.sport, c = Math.round(30000 * sportPay()); if (s.p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); if (chance(.75)) { sp.inj = Math.max(0, sp.inj - 1); return ['Opération parfaite. Le chirurgien te serre la main : « Tu vas revenir plus fort. » Tu gagnes des mois d\'arrêt.', 'g']; } return ['Opération réussie, mais ta récupération est lente. Tu as payé cher pour rien de plus.', 'n']; }],
    ['Repos et kiné, à l\'ancienne', () => ['Tu suis le protocole classique. Patience, glace et élastiques.', 'n']],
    ['Une infiltration et tu rejoues tout de suite', s => { const sp = s.p.sport; sp.inj = 0; sp.r18fragile = 1; sp.r18big = 0; fx({ health: -4 }); return ['Une piqûre dans l\'articulation, et tu ne sens plus rien. Tu rejoues le week-end suivant. Ton corps, lui, n\'a pas oublié.', 'n']; }]] });
ev({ id: 'r18_reeduc', title: 'La rééducation', keep: true, if: s => !!s.p.sport && s.p.sport.inj > 0 && s.p.sport.stage === 'pro',
  t: () => 'Des mois de rééducation : vélo d\'appartement, piscine, élastiques. Tu vois tes coéquipiers jouer à la télé. Ton kiné dit que tu es en avance.',
  c: [['Bosser deux fois plus que prévu', s => { const sp = s.p.sport; fx({ health: 3 }); if (chance(.55)) { sp.inj = Math.max(0, sp.inj - 1); sp.form = clamp(sp.form + 5); return ['Tu bosses comme jamais. Tu reviens plus tôt que prévu, avec des cuisses de déménageur.', 'g']; } return ['Tu forces trop, ton genou gonfle. Le kiné te remet au repos une semaine.', 'n']; }],
    ['Revenir maintenant, tant pis', s => { const sp = s.p.sport; if (chance(.5)) { sp.inj = 0; return ['Tu reviens avant l\'heure. Ça tient. Pour l\'instant.', 'n']; } sp.inj = Math.max(sp.inj, 2); fx({ health: -10, happy: -8 }); return ['Rechute au premier entraînement. Tout est à refaire, et c\'est plus long.', 'b']; }],
    ['Suivre le programme à la lettre', s => { s.p.sport.form = clamp(s.p.sport.form + 2); return ['Tu fais exactement ce qu\'on te dit. Ni plus, ni moins. Ton kiné est fier de toi.', 'n']; }]] });
ev({ id: 'r18_peur', title: 'La peur', keep: true, if: s => !!s.p.sport && s.p.sport.stage !== 'ret',
  t: () => G('Tu es guéri, physiquement. Mais au premier contact, ton corps se crispe. Tu repenses à la blessure à chaque appui. Tu n\'es plus le même, et tout le monde le voit.', 'Tu es guérie, physiquement. Mais au premier contact, ton corps se crispe. Tu repenses à la blessure à chaque appui. Tu n\'es plus la même, et tout le monde le voit.'),
  c: [[() => `Voir un préparateur mental (${fmt(Math.round(5000 * sportPay()))})`, s => { const c = Math.round(5000 * sportPay()); fx({ money: -c, happy: 6 }); s.p.sport.mental = 2; s.p.sport.form = clamp(s.p.sport.form + 6); return ['Des séances de visualisation, de respiration et de parole. Trois mois plus tard, tu ne penses plus à ta blessure.', 'g']; }],
    ['Serrer les dents et forcer', s => { if (chance(.5)) { s.p.sport.form = clamp(s.p.sport.form + 3); return ['Tu te forces à aller au contact. Au bout d\'un mois, la peur s\'en va.', 'n']; } s.p.sport.form = clamp(s.p.sport.form - 10); fx({ happy: -8 }); return ['La peur ne passe pas. Tu joues petit bras toute la saison.', 'b']; }],
    ['En parler à ton entourage', s => { fx({ happy: 8 }); s.p.sport.form = clamp(s.p.sport.form + 3); return ['Tu en parles à tes proches et à un ancien du club qui a vécu la même chose. Ça aide plus que tu ne le pensais.', 'g']; }]] });

/* ---------- Le come-back (sports collectifs, raquettes et sports « folk ») ---------- */
sportActions = (orig => function () {
  const L = orig(), p = S.p, sp = p.sport; if (!sp) return L; const D = SP[sp.id];
  if (sp.stage === 'ret' && r18Mod(sp) && !sp.r18cb && D.kind !== 'combat' && ['team', 'tennis', 'folk'].includes(D.kind) && p.age <= (D.ret || 35) + 5) {
    L.push({ n: 'Faire ton come-back', d: 'Remettre les crampons, une dernière fois', danger: 1, run: () => {
      sp.r18cb = 1; p.job && /^reconv_/.test(p.job.id) && (p.job = null); sp.form = 55; sp.rp = Math.round((sp.rp || 30) * .6);
      if (D.kind === 'team') { sp.stage = 'free'; sp.con = null; } else if (D.kind === 'tennis') { sp.stage = 'pro'; sp.rank = 250; } else sp.stage = 'amateur';
      p.fame = clamp(p.fame + 5); fx({ happy: 10 });
      return ['Tu annonces ton retour à la compétition. Les journalistes sont sceptiques, tes anciens coéquipiers aussi. Tu t\'entraînes deux fois par jour. Il faut maintenant que quelqu\'un veuille de toi.', 'big']; } });
  }
  if (sp.stage === 'ret' && r18Mod(sp) && p.fame >= 45 && !(p.job && p.job.id === 'reconv_boss') && yearNow() >= 1950) {
    const club = D.kind === 'team' ? (sp.club || (sp.con && sp.con.club) || 'ton ancien club') : null;
    L.push({ n: club ? 'Devenir président de club' : 'Te présenter à la fédération', d: club ? `Diriger ${club}` : 'Diriger ton sport', run: () => {
      if (lim('r18boss', 1)) return ['Les élections ont lieu une fois par an.', 'x'];
      if (!chance(.35 + p.fame / 200)) return [club ? 'Le conseil d\'administration te préfère un homme d\'affaires. Tu seras invité·e en tribune d\'honneur, c\'est déjà ça.' : 'Tu perds l\'élection à la fédération face au président sortant, élu depuis vingt ans.', 'n'];
      p.job = { id: 'reconv_boss', title: club ? G(`Président de ${club}`, `Présidente de ${club}`) : G('Président de la fédération', 'Présidente de la fédération'), salary: Math.round((club ? 150000 : 90000) * Math.max(.2, sportPay()) / 100) * 100, perf: 60, yrs: 0, lvl: 0, lvlYrs: 0, cat: 'crea' }; sp.r18club = club; fx({ happy: 10 });
      return [club ? `Tu es élu·e à la tête de ${club}. Premier jour : tu découvres le trou dans les comptes.` : 'Tu es élu·e à la tête de la fédération. Premier jour : douze réunions et un dossier de subventions de 400 pages.', 'big']; } });
  }
  return L;
})(sportActions);

/* ---------- L'après-carrière ---------- */
retiredYear = (orig => function (sp) {
  orig(sp); const p = S.p, j = p.job && p.job.id; if (!r18Mod(sp)) return;
  sp.r18ret = (sp.r18ret || 0) + 1;
  if (sp.r18ret <= 3 && !sp.r18vide && chance(.45)) { sp.r18vide = 1; queue('r18_vide'); return; }
  if (j === 'reconv_coach' && chance(.6)) { queue('r18_coach'); if (p.fame >= 50 && !sp.r18sel && chance(.15)) queue('r18_selectionneur'); return; }
  if (j === 'reconv_tv' && chance(.4)) { queue('r18_polemique'); return; }
  if (j === 'reconv_boss' && chance(.6)) { queue('r18_mercato'); return; }
  if (p.money > 200000 && chance(.08)) queue('r18_arnaque');
})(retiredYear);

ev({ id: 'r18_vide', title: 'Le vide', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'ret',
  t: () => 'Plus d\'entraînement, plus de match, plus de public. Le téléphone ne sonne plus. Le matin, tu ne sais plus pourquoi tu te lèves. Beaucoup d\'anciens sportifs vivent ça.',
  c: [['Consulter un psychologue', () => { fx({ happy: 14 }); return ['Tu en parles enfin. Tu comprends que tu n\'es pas seulement un ancien sportif. Petit à petit, tu trouves autre chose.', 'g']; }],
    ['Te lancer dans une nouvelle passion', () => { fx({ happy: 10 }); return [pick(['Tu te mets à la cuisine. Tu fais des gâteaux pour tout le quartier.', 'Tu reprends des études. Dans l\'amphi, personne n\'est plus motivé que toi.', 'Tu montes une association pour les jeunes de ton ancien club.']), 'g']; }],
    ['Sortir tous les soirs pour oublier', () => { fx({ happy: -6, health: -10 }); return ['Les soirées s\'enchaînent. Tu oublies, un peu. Ton foie, lui, se souvient de tout.', 'b']; }]] });
ev({ id: 'r18_arnaque', title: 'Un placement en or', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'ret' && s.p.money > 100000,
  init: s => ({ m: Math.round(s.p.money * rnd(25, 55) / 100) }),
  t: (s, c) => `Un conseiller financier recommandé par un ancien coéquipier te propose un placement « garanti » : immobilier défiscalisé à Dubaï, 15 % par an. Il te faudrait investir ${fmt(c.m)}.`,
  c: [['Investir', (s, c) => { if (chance(.75)) { fx({ money: -c.m, happy: -15 }); return [`Le conseiller disparaît avec l'argent de vingt anciens sportifs, dont le tien. Tu perds ${fmt(c.m)}.`, 'b']; } fx({ money: Math.round(c.m * .3) }); return ['Étonnamment, ça marche. Tu touches tes premiers intérêts. Tu te demandes combien de temps ça va durer.', 'g']; }],
    ['Demander l\'avis d\'un vrai banquier', () => ['Ton banquier blêmit en lisant le dossier : c\'est une escroquerie connue. Tu viens d\'éviter le pire.', 'g']]] });
ev({ id: 'r18_coach', title: 'Sur le banc', keep: true, if: s => !!s.p.job && s.p.job.id === 'reconv_coach',
  t: () => 'Ta saison sur le banc commence. Tes joueurs te regardent comme une légende, mais ils attendent un plan de jeu.',
  c: [['Jouer l\'attaque, le beau jeu', s => { if (chance(.45)) { spPal(G('Titre comme entraîneur', 'Titre comme entraîneure')); s.p.fame = clamp(s.p.fame + 6); fx({ happy: 15 }); return ['Ton équipe joue un jeu magnifique et remporte le championnat. Les journalistes parlent de « ta patte ».', 'big']; } return ['Beau jeu, mais trop de buts encaissés. Milieu de tableau. Les supporters sifflent.', 'n']; }],
    ['Jouer la défense, le résultat avant tout', s => { if (chance(.5)) { s.p.job.perf = Math.min(100, (s.p.job.perf || 60) + 10); return ['Ton équipe gagne 1-0 tous les week-ends. C\'est moche, mais vous finissez sur le podium.', 'g']; } return ['Ton équipe ne marque plus. Les supporters réclament ta tête.', 'b']; }],
    ['Lancer les jeunes du centre de formation', s => { if (chance(.4)) { s.p.fame = clamp(s.p.fame + 4); return ['Tes jeunes explosent. Deux d\'entre eux sont vendus pour des millions. Le président t\'adore.', 'g']; } if (chance(.5)) { s.p.job = null; return ['Les jeunes ne sont pas prêts. Défaite sur défaite. Le président te vire en janvier.', 'b']; } return ['Saison de transition. Personne n\'est content, mais personne n\'est viré.', 'n']; }]] });
ev({ id: 'r18_selectionneur', title: 'La sélection nationale', keep: true, if: s => !!s.p.job && s.p.job.id === 'reconv_coach',
  t: () => 'La fédération t\'appelle : le poste de sélectionneur de l\'équipe nationale est libre, et ton nom est en haut de la liste.',
  c: [['Accepter', s => { s.p.sport.r18sel = 1; s.p.job.title = G('Sélectionneur de l\'équipe nationale', 'Sélectionneuse de l\'équipe nationale'); s.p.job.salary = Math.round(s.p.job.salary * 2); s.p.fame = clamp(s.p.fame + 10); if (chance(.3)) { spPal(G('Titre majeur comme sélectionneur', 'Titre majeur comme sélectionneuse')); fx({ happy: 25 }); return ['Ta sélection gagne la grande compétition dès ta première année. Tu es porté·e en triomphe sur les Champs-Élysées.', 'big']; } return ['Tu prends la sélection. Soixante millions de sélectionneurs te disent comment faire ton équipe.', 'n']; }],
    ['Refuser, trop de pression', () => ['Tu refuses. Tu regardes le prochain match sur ton canapé, soulagé·e.', 'n']]] });
ev({ id: 'r18_polemique', title: 'En direct', keep: true, if: s => !!s.p.job && s.p.job.id === 'reconv_tv',
  t: () => 'En plateau, un autre consultant dit que ta génération « ne savait pas jouer ». Les caméras se tournent vers toi.',
  c: [['Le recadrer en direct', s => { s.p.fame = clamp(s.p.fame + 6); if (chance(.3)) { s.p.job = null; return ['Le ton monte, tu le traites d\'incompétent. La chaîne te remercie la semaine suivante.', 'b']; } return ['Ton recadrage fait le tour des réseaux. Les audiences montent, la chaîne t\'augmente.', 'g']; }],
    ['Rester posé·e et analyser', s => { s.p.job.perf = Math.min(100, (s.p.job.perf || 60) + 8); return ['Tu réponds calmement, avec des chiffres. On te trouve « classe ». La chaîne te confie les grands matchs.', 'g']; }],
    ['Lâcher une phrase qui fera polémique', s => { s.p.fame = clamp(s.p.fame + 8); return ['Ta phrase fait la une de tous les journaux le lendemain. Tu ne la pensais qu\'à moitié. La chaîne adore.', 'n']; }]] });
ev({ id: 'r18_mercato', title: 'Le mercato', keep: true, if: s => !!s.p.job && s.p.job.id === 'reconv_boss',
  t: s => s.p.sport.r18club ? `Tu diriges ${s.p.sport.r18club}. L'agent d'une star te propose son joueur, très cher. Les finances du club sont fragiles.` : 'Tu diriges la fédération. Le budget est serré, et chaque club réclame plus d\'argent.',
  c: [['Faire un gros coup', s => { if (chance(.45)) { s.p.fame = clamp(s.p.fame + 8); fx({ happy: 12 }); spPal(G('Président bâtisseur', 'Présidente bâtisseuse')); return ['Pari réussi : les résultats suivent, le stade est plein, les sponsors affluent.', 'big']; } s.p.job.perf = Math.max(0, (s.p.job.perf || 60) - 20); fx({ happy: -10 }); return ['Pari raté. Les finances plongent, la DNCG te convoque, et les supporters déploient une banderole contre toi.', 'b']; }],
    ['Gérer en bon père de famille', s => { s.p.job.perf = Math.min(100, (s.p.job.perf || 60) + 6); return ['Comptes à l\'équilibre, pas de folie. Les supporters trouvent ça triste. Le banquier trouve ça très bien.', 'n']; }]] });
