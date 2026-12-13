/* ===== GALÈRE v5.91 — influence et télé-réalité (castings, saisons au soleil, agence, placements, dramas, lives,
   ta marque) et musique approfondie (la vie en tournée et le concert final, les featurings, ton label, la chute et le come-back). ===== */

/* ================= TÉLÉ-RÉALITÉ ================= */
const R22_TR = y => y >= 2012 ? ['Les Marseillais à Dubaï', 'Les Anges de la téléréalité à Mykonos', 'La Villa des cœurs brisés', 'Les Princes de l\'amour'] : ['Loft Story', 'Secret Story', 'L\'Île de la tentation', 'La Ferme Célébrités'];
const r22TR = () => S.p.r22tr || null;
ACTIVITIES.push({ id: 'r22_casting', cat: 'fun', ic: 'star', from: 2001, n: 'Casting de télé-réalité', d: 'Passer à la télé, devenir quelqu\'un (ou pas)', w: 'free', ok: p => p.age >= 18 && p.age <= 38 && !p.prison && !(p.r22tr && (p.r22tr.on || p.r22tr.seasons >= 5)), why: p => p.age < 18 ? 'Dès 18 ans' : p.age > 38 ? 'Les productions cherchent plus jeune' : p.r22tr && p.r22tr.seasons >= 5 ? 'Les productions trouvent que le public t\'a assez vu·e' : 'Tu es déjà en tournage', run: () => {
  if (lim('r22cast', 1)) return ['Un casting par an. La production a ta fiche.', 'x'];
  const p = S.p, sc = (p.st.looks - 50) / 2 + (hid('charm') - 50) / 2 + rnd(-20, 30) + ((p.inf && p.inf.fol > 50000) ? 15 : 0);
  if (sc < 10) return [pick(['La directrice de casting te trouve « trop normal·e ». C\'est le pire compliment possible.', 'On te demande de pleurer sur commande. Tu n\'y arrives pas. Recalé·e.']), 'b'];
  const sh = pick(R22_TR(yearNow())); p.r22tr = Object.assign(p.r22tr || { seasons: 0, best: null }, { on: 1, sh }); queue('r22_tr_tournage', { sh });
  return [`Tu es pris·e pour « ${sh} » ! Tu signes un contrat de 40 pages sans le lire. Départ dans deux semaines.`, 'big'];
} });
ev({ id: 'r22_tr_tournage', title: 'Le tournage', keep: true, if: s => !!r22TR(),
  t: (s, c) => `Tournage de « ${c.sh} » : une villa, douze candidats, des caméras partout, même dans la salle de bain. Le producteur te prend à part : « Il nous faut du clash. »`,
  c: [['Jouer le rôle du clasheur', (s, c) => r22TrEnd(c, 'clash')], ['Vivre une histoire d\'amour à l\'écran', (s, c) => r22TrEnd(c, 'love')], ['Rester toi-même, tranquille', (s, c) => r22TrEnd(c, 'calme')]] });
function r22TrEnd(c, k) {
  const p = S.p, t = p.r22tr; t.on = 0; t.seasons++;
  const g = k === 'clash' ? rnd(12, 22) : k === 'love' ? rnd(8, 16) : rnd(0, 6);
  p.fame = clamp((p.fame || 0) + g); fx({ money: EM(k === 'calme' ? 8000 : 20000), happy: k === 'clash' ? -2 : 6 });
  if (!p.inf || p.inf.ret) { infStart('lifestyle'); }
  p.inf.fol = Math.round(p.inf.fol + 20000 * g + (p.fame || 0) * 3000); p.inf.img = clamp(p.inf.img + (k === 'clash' ? -10 : k === 'love' ? 2 : 4));
  if (k === 'love' && chance(.5) && !partner()) { const g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'), o = npc(g, Math.max(18, p.age - 4), p.age + 4); addRel({ type: 'lover', gender: g, first: o.first, last: o.last, age: o.age, rel: 70 }); }
  return [k === 'clash' ? `Tes clashs font le buzz : tu es LE personnage de la saison de « ${c.sh} ». Les gens te reconnaissent dans la rue, et pas toujours pour te féliciter.` : k === 'love' ? `Ton histoire d'amour avec un autre candidat fait vibrer toute la France. « ${c.sh} » te propose déjà la saison suivante, en couple.` : `Tu es resté·e toi-même. Les téléspectateurs t'ont à peine remarqué·e. Mais ta mère est fière.`, k === 'calme' ? 'n' : 'big'];
}

/* ================= INFLUENCE : agence, dramas, lives, marque ================= */
infActions = (orig => function () {
  const L = orig(), p = S.p, m = p.inf; if (!m || m.ret) return L; const y = yearNow();
  if (y >= 2010 && m.fol >= 50000) L.splice(3, 0, m.r22ag
    ? { n: `Quitter ton agence (${m.r22ag})`, d: 'Reprendre ta liberté', ic: 'cross', run: () => { m.r22ag = null; return ['Tu quittes ton agence. Tu négocies seul·e, maintenant. Tu découvres que tu ne sais pas négocier.', 'n']; } }
    : { n: 'Signer avec une agence d\'influenceurs', d: 'Des contrats chaque année, 20 % pour eux', ic: 'briefcase', run: () => { m.r22ag = pick(['Starlight Talents', 'Influx Agency', 'Agence Lumière', 'Big Mood Management']); return [`Tu signes avec ${m.r22ag}. Ton agent t'appelle « ma star » et t'envoie des contrats toutes les semaines.`, 'g']; } });
  if (y >= 2016 && m.fol >= 10000) L.splice(1, 0, { n: 'Faire un live', d: 'En direct, sans filet', ic: 'mic', run: () => { if (lim('r22live', 3)) return ['Ta voix est cassée.', 'x']; if (chance(.18)) { queue('r22_live'); return ['', 'q']; } const g = Math.round(m.fol * rnd(1, 5) / 100); m.fol += g; const d = EM(rnd(200, 3000)); fx({ money: d }); return [pick([`Trois heures de live : tu réponds aux questions, tu manges des chips. ${fmt(d)} de dons.`, `Live jusqu'à 2 heures du matin. Un abonné t'offre ${fmt(d)}. Tu ne sais pas qui c'est.`]), 'g']; } });
  return L;
})(infActions);
infYear = (orig => function () {
  orig(); const p = S.p, m = p.inf; if (!m || m.ret || S.dead) return; const y = yearNow();
  if (m.r22ag) { const g = Math.round(m.fol * .02 * polPay() * .8); fx({ money: g }); m.earned += g; if (chance(.35)) queue('r22_placement'); }
  if (m.fol >= 100000 && y >= 2008 && chance(.15)) queue('r22_drama');
  if (m.brand && chance(.25)) queue('r22_brand');
})(infYear);
ev({ id: 'r22_placement', title: 'Le placement de ton agence', keep: true, if: s => !!s.p.inf && !!s.p.inf.r22ag,
  init: () => ({ k: pick(['un blanchiment dentaire au charbon', 'une formation en trading « pour devenir libre »', 'un thé détox qui fait maigrir de 8 kilos', 'un site de paris sportifs']) }),
  t: (s, c) => `Ton agence t'envoie un contrat très bien payé : faire la promo pour ${c.k} auprès de tes abonnés. Ton agent insiste : « Tout le monde le fait. »`,
  c: [['Accepter', (s, c) => { const m = s.p.inf, g = Math.round(m.fol * .08 * polPay()); fx({ money: g }); m.earned += g; m.img = clamp(m.img - 8); if (chance(.3)) queue('inf_arnaque'); return [`Tu fais la promo. ${fmt(g)} sur ton compte. Dans les commentaires, des abonnés te demandent si tu l'as vraiment testé.`, 'n']; }],
    ['Refuser', s => { s.p.inf.img = clamp(s.p.inf.img + 4); return ['Tu refuses. Ton agent soupire. Tes abonnés ne le sauront jamais, mais toi tu le sais.', 'g']; }]] });
ev({ id: 'r22_drama', title: 'Le drama', keep: true, if: s => !!s.p.inf,
  init: () => { const o = npc(null, 18, 35); return { n: `${o.first}${pick(['Off', 'Officiel', 'TV', 'Life', ''])}` }; },
  t: (s, c) => `${c.n}, un autre créateur, t'accuse en vidéo d'avoir copié son concept. Sa vidéo fait trois millions de vues. Les commentaires se déchaînent.`,
  c: [['Répondre par une vidéo clash', (s, c) => { const m = s.p.inf; if (chance(.5)) { m.fol = Math.round(m.fol * 1.2); return [`Ta réponse est cinglante et drôle. Tu gagnes la bataille des vues. ${c.n} ferme ses commentaires.`, 'g']; } m.img = clamp(m.img - 10); m.fol = Math.round(m.fol * .92); return ['Ta réponse est jugée « gamine ». Les deux communautés se moquent de toi.', 'b']; }],
    ['Proposer une vidéo de réconciliation', (s, c) => { const m = s.p.inf; m.fol = Math.round(m.fol * 1.1); m.img = clamp(m.img + 4); return [`Vous tournez une vidéo ensemble, « On a tout mis à plat ». Elle bat des records. Vous n'êtes toujours pas amis.`, 'g']; }],
    ['Ignorer', s => { s.p.inf.eng = clamp(s.p.inf.eng - 4); return ['Tu ignores. Le drama s\'éteint en une semaine. Il en restera des mèmes.', 'n']; }]] });
ev({ id: 'r22_live', title: 'Le live qui dérape', keep: true, if: s => !!s.p.inf,
  t: () => pick(['En plein live, ton invité commence à tenir des propos choquants. 80 000 personnes regardent.', 'En plein live, tu oublies de couper la caméra pendant une dispute avec ton coloc. Tout le monde a tout entendu.', 'En plein live, un abonné t\'offre une très grosse somme pour que tu fasses quelque chose de dangereux.']),
  c: [['Couper le live tout de suite', s => { s.p.inf.img = clamp(s.p.inf.img + 2); return ['Tu coupes. Le clip circule quand même, mais tu as réagi vite. On te le reconnaît.', 'n']; }],
    ['Continuer, ça fait des vues', s => { const m = s.p.inf; m.fol = Math.round(m.fol * 1.15); m.img = clamp(m.img - 12); m.scandals++; if (chance(.25)) queue('inf_badbuzz'); return ['Les vues explosent. Les plateformes suspendent ton compte une semaine. Les journaux parlent de toi.', 'n']; }]] });
ev({ id: 'r22_brand', title: 'Ta marque', keep: true, if: s => !!s.p.inf && !!s.p.inf.brand,
  init: () => ({ k: pick(['rupture', 'defaut', 'rachat']) }),
  t: (s, c) => { const b = s.p.inf.brand; return c.k === 'rupture' ? `Ta nouvelle collection « ${b} » est en rupture de stock en douze minutes. Le site a planté. Des gens revendent déjà tes produits trois fois plus cher.` : c.k === 'defaut' ? `Des clients de « ${b} » se plaignent : ton produit phare provoque des rougeurs. Les vidéos de réaction se multiplient.` : `Un grand groupe de luxe veut racheter « ${b} ». L'offre est énorme.`; },
  c: [[(s, c) => c.k === 'rachat' ? 'Vendre ta marque' : c.k === 'rupture' ? 'Relancer une production plus grosse' : 'Rappeler tous les produits', (s, c) => { const p = s.p, m = p.inf; if (c.k === 'rachat') { const g = EM(Math.round(m.fol * rnd(2, 6))); fx({ money: g, happy: 15 }); m.brand = null; return [`Tu vends ta marque pour ${fmt(g)}. Tu restes « directeur artistique » sur le papier. Tu ne vas plus jamais aux réunions.`, 'big']; } if (c.k === 'rupture') { const g = EM(Math.round(m.fol * .2)); fx({ money: g }); return [`La deuxième production part aussi vite que la première. ${fmt(g)} de bénéfices.`, 'big']; } fx({ money: -EM(Math.round(m.fol * .05)) }); m.img = clamp(m.img + 6); return ['Tu rappelles tous les produits et tu présentes tes excuses. Ça coûte cher, mais tes abonnés apprécient ton honnêteté.', 'n']; }],
    [(s, c) => c.k === 'rachat' ? 'Garder ta marque' : c.k === 'rupture' ? 'Garder la rareté' : 'Nier le problème', (s, c) => { const m = s.p.inf; if (c.k === 'defaut') { m.img = clamp(m.img - 15); m.scandals++; return ['Tu nies. Une association de consommateurs porte plainte. Ta marque devient un sujet de reportage.', 'b']; } if (c.k === 'rupture') { m.img = clamp(m.img + 4); return ['Tu gardes la rareté. Ta marque devient un objet de culte.', 'g']; } return ['Tu refuses de vendre. C\'est ton bébé.', 'n']; }]] });

/* ================= MUSIQUE : tournée, featurings, label, chute et come-back ================= */
musicTour = (orig => function (world) {
  const r = orig(world); if (r[1] === 'x') return r;
  queue('r22_tour', { w: world ? 1 : 0 });
  if (world && S.p.music.rep >= 80 && chance(.6)) queue('r22_stade');
  return r;
})(musicTour);
ev({ id: 'r22_tour', title: 'La vie en tournée', keep: true, if: s => !!s.p.music,
  t: () => pick(['Ta voix commence à lâcher, et il reste quinze dates. Ton médecin te conseille le silence complet pendant dix jours.', 'Le bus de tournée tombe en panne au milieu de nulle part, la veille d\'un concert complet à 400 km.', 'Un fan monte sur scène en plein concert et essaie de t\'embrasser. La sécurité arrive, la salle hurle.', 'After-party après le concert : la soirée dégénère, et le gérant de l\'hôtel menace de porter plainte pour une télé passée par la fenêtre.']),
  c: [['Assurer le show, quoi qu\'il arrive', s => { const m = s.p.music; if (chance(.55)) { m.fans = Math.round(m.fans * 1.05); m.rep = clamp(m.rep + 2); return ['Tu assures. Le public ne s\'est rendu compte de rien, ou il a adoré. Les vidéos du concert tournent partout.', 'g']; } fx({ health: -8 }); m.rep = clamp(m.rep - 2); return ['Tu forces trop. Le concert est raté, et la presse locale n\'est pas tendre.', 'b']; }],
    ['Annuler des dates', s => { const m = s.p.music; fx({ money: -EM(rnd(20000, 80000)), health: 6 }); m.fans = Math.round(m.fans * .98); return ['Tu annules des dates. Les assurances ne couvrent pas tout, et des fans déçus te le font savoir.', 'n']; }]] });
ev({ id: 'r22_stade', title: 'Le concert de ta vie', keep: true, if: s => !!s.p.music,
  t: () => `Dernière date de la tournée mondiale : ${S.p.country === 'FR' && yearNow() >= 1998 ? 'le Stade de France' : yearNow() >= 2007 ? 'le stade de Wembley' : 'le plus grand stade du pays'}, 80 000 personnes, complet depuis des mois. Tu as un dernier choix pour le final.`,
  c: [['Feux d\'artifice et invités surprises', s => { const m = s.p.music; m.rep = clamp(m.rep + 5); s.p.fame = clamp(s.p.fame + 6); fx({ happy: 20 }); return ['Trois invités surprises, un feu d\'artifice au-dessus du stade, et 80 000 personnes qui chantent ton refrain sans toi. Tu pleures sur scène.', 'big']; }],
    ['Finir seul·e, guitare-voix, toutes lumières éteintes', s => { const m = s.p.music; m.rep = clamp(m.rep + 7); fx({ happy: 18 }); return ['Le stade allume ses téléphones. 80 000 lumières, un silence total, puis un rugissement. La critique parle du « concert de la décennie ».', 'big']; }]] });
musicCollab = (orig => function (a) { const r = orig(a); if (r[1] !== 'b' && r[1] !== 'x' && chance(.35)) queue('r22_feat', { n: a.n }); return r; })(musicCollab);
ev({ id: 'r22_feat', title: 'Après le featuring', keep: true, if: s => !!s.p.music,
  t: (s, c) => pick([`Le featuring avec ${c.n} explose : on n'entend que vous à la radio. Mais en interview, ${c.n} dit que c'est « son » morceau.`, `${c.n} veut tourner le clip à Los Angeles, à tes frais pour moitié.`, `Ton featuring avec ${c.n} devient l'hymne de l'été. Un festival vous propose de le chanter ensemble.`]),
  c: [['Jouer collectif', (s, c) => { const m = s.p.music; m.rep = clamp(m.rep + 3); m.fans = Math.round(m.fans * 1.08); return [`Tu joues collectif, tu partages la lumière. Vous devenez proches, et ${c.n} t'invite sur son prochain album.`, 'g']; }],
    ['Réclamer ta part de lumière', (s, c) => { const m = s.p.music; if (chance(.5)) { m.rep = clamp(m.rep + 4); return ['Tu remets les pendules à l\'heure en interview. Le public te donne raison.', 'g']; } m.rep = clamp(m.rep - 3); return [`Le clash avec ${c.n} fait les gros titres. Les fans des deux côtés s'insultent sur les réseaux.`, 'b']; }]] });
musicYear = (orig => function () {
  orig(); const p = S.p, m = p.music; if (!m || S.dead) return; const y = yearNow();
  if (m.own && m.own.roster && m.own.roster.length && chance(.3)) queue('r22_label');
  if (!m.ret && m.last != null && y - m.last >= 3 && m.rep >= 30 && !m.r22chute && chance(.3)) { m.r22chute = 1; queue('r22_chute'); }
  if (m.ret && y >= 2019 && m.songs.some(s => s.rel && s.chart && s.chart <= 10) && !m.r22viral && chance(.12)) { m.r22viral = 1; queue('r22_viral'); }
})(musicYear);
ev({ id: 'r22_label', title: 'Ton label', keep: true, if: s => !!s.p.music && !!s.p.music.own && s.p.music.own.roster.length > 0,
  init: s => ({ a: pick(s.p.music.own.roster).n, k: pick(['major', 'explose', 'scandale']) }),
  t: (s, c) => c.k === 'major' ? `${c.a}, l'artiste que tu as signé·e sur ton label, a reçu une offre d'une major. Son contrat chez toi court encore deux ans.` : c.k === 'explose' ? `${c.a}, l'artiste de ton label, cartonne : son titre est numéro 1. Les majors veulent te racheter son contrat.` : `${c.a}, l'artiste de ton label, est au cœur d'un scandale. Les radios retirent ses titres.`,
  c: [[(s, c) => c.k === 'scandale' ? 'Le soutenir' : 'Le garder sur ton label', (s, c) => { const m = s.p.music; if (c.k === 'explose') { const g = EM(rnd(100000, 600000)); fx({ money: g }); m.rep = clamp(m.rep + 3); return [`Tu gardes ${c.a}. Les ventes font vivre tout ton label : ${fmt(g)} de bénéfices cette année.`, 'big']; } if (c.k === 'major') { if (chance(.5)) return [`${c.a} reste chez toi, par loyauté. Tu lui fais un meilleur contrat.`, 'g']; m.own.roster = m.own.roster.filter(x => x.n !== c.a); return [`${c.a} part quand même, avec un avocat. Tu récupères une petite indemnité, et beaucoup d'amertume.`, 'b']; } m.rep = clamp(m.rep - 4); return [`Tu soutiens ${c.a}. Une partie du public te le reproche.`, 'n']; }],
    [(s, c) => c.k === 'scandale' ? 'Rompre son contrat' : 'Vendre son contrat', (s, c) => { const m = s.p.music; m.own.roster = m.own.roster.filter(x => x.n !== c.a); if (c.k === 'scandale') return [`Tu romps le contrat de ${c.a}. Ton label s'en sort, ton amitié non.`, 'n']; const g = EM(rnd(200000, 1500000)); fx({ money: g }); return [`Tu vends le contrat de ${c.a} à une major pour ${fmt(g)}. Un beau coup d'affaires.`, 'big']; }]] });
ev({ id: 'r22_chute', title: 'Plus personne n\'écoute', keep: true, if: s => !!s.p.music && !s.p.music.ret,
  t: () => 'Ton dernier titre est passé inaperçu. Les radios ne te jouent plus, les salles ne se remplissent plus. Les jeunes ne savent pas qui tu es. Ton manager te propose des plans de secours.',
  c: [[() => yearNow() >= 2001 ? 'Participer à une émission de télé-réalité pour chanteurs' : 'Faire les galas de province', s => { const m = s.p.music; m.fans = Math.round(m.fans * 1.15); s.p.fame = clamp(s.p.fame + 6); m.rep = clamp(m.rep - 3); return ['Tu remontes dans l\'estime du grand public. Les puristes, eux, te trouvent « fini·e ».', 'n']; }],
    ['La tournée nostalgie avec d\'autres anciennes gloires', s => { const g = EM(rnd(80000, 250000)); fx({ money: g, happy: 5 }); return [`Tu pars en tournée avec d'autres artistes de ton époque. Les salles sont pleines de quadras qui chantent tous les mots. ${fmt(g)} pour toi.`, 'g']; }],
    ['Repartir de zéro, dans un nouveau style', s => { const m = s.p.music; m.insp = clamp(m.insp + 30); if (chance(.35)) { m.rep = clamp(m.rep + 12); m.fans = Math.round(m.fans * 1.4); return ['Ton virage surprend tout le monde, et ça marche. Une nouvelle génération te découvre.', 'big']; } return ['Ton virage déroute ton public. Il faudra du temps.', 'n']; }]] });
ev({ id: 'r22_viral', title: 'Ton vieux tube revient', keep: true, if: s => !!s.p.music,
  t: () => 'Un de tes anciens tubes devient viral : des millions de jeunes l\'utilisent dans leurs vidéos. Ton morceau est de nouveau dans les classements, vingt ans après. Les maisons de disques t\'appellent.',
  c: [['Faire ton come-back', s => { const m = s.p.music; m.ret = 0; m.insp = 90; m.fans = Math.round(m.fans * 2); m.rep = clamp(m.rep + 10); s.p.fame = clamp(s.p.fame + 10); fx({ happy: 20 }); return ['Grand retour ! Nouvel album, tournée complète en trois heures, et des ados qui découvrent ton répertoire.', 'big']; }],
    ['Toucher les droits et rester tranquille', s => { const g = EM(rnd(50000, 300000)); fx({ money: g, happy: 8 }); return [`Tu touches ${fmt(g)} de droits d'auteur. Tu restes chez toi. Tu regardes les vidéos des jeunes, amusé·e.`, 'g']; }]] });
