/* ===== GALÈRE v3 — sport (3/3) : les décisions (signer ou pas) et la vie de sportif ===== */
const withArt = (lab, club) => / de$/.test(lab) ? lab.slice(0, -3) + ' ' + deArt(club) : / à$/.test(lab) ? lab.slice(0, -2) + ' ' + aArt(club) : lab + ' ' + club;
const offerLabel = o => `${withArt(o.renew ? (o.lab ? 'Rester avec' : 'Prolonger avec') : (o.lab || 'Signer à'), o.club)} · ${o.comp} · ${o.sal ? fmt(o.sal) + '/an' : (o.zero || 'sans salaire')} · ${o.y >= 50 ? 'sans limite' : ans(o.y)}`;
const academyClub = a => (a.match(/(?:de l'|du |de la |des |de )([^()]+?)(?: \(.*\))?$/) || [])[1] || a;

/* Choix (et changement, tant qu'on est amateur) de spécialité : poste (collectif), rôle (cyclisme),
   profil (arène), discipline (athlétisme) ou catégorie de poids (combat) — même mécanique partout. */
const posPickLine = (pos, change, sw) => {
  const [w, g] = sw || ['poste', 'm'], Nouv = g === 'f' ? 'Nouvelle' : 'Nouveau';
  return change
    ? pick([`Tu changes de ${w} : ${lc1(pos)}, à partir de maintenant.`, `${Nouv} ${w} : ${lc1(pos)}. C'est noté.`])
    : pick([`${Nouv} ${w} : ${lc1(pos)}.`, `Ce sera ${lc1(pos)}. À toi de le faire tien.`]);
};
ev({ id: 'choose_pos', title: 'Choisir ta spécialité', keep: true,
  t: (s, c) => { const [w] = c.word || ['poste', 'm']; return c.change ? `Tu es encore amateur, tu peux changer de ${w} quand tu veux. Actuellement : ${lc1(s.p.sport.pos || '')}.` : `On te demande de choisir ton ${w}.`; },
  c: Array.from({ length: 9 }, (_, i) => [
    (s, c) => c.positions[i],
    (s, c) => {
      s.p.sport.pos = c.positions[i];
      if (SP[s.p.sport.id].kind === 'athletics') { const d = ATHLE.find(a => a.spec === c.positions[i]); if (d) s.p.sport.disc = d.id; }
      else if (SP[s.p.sport.id].kind === 'combat') { s.p.sport.wc = c.positions[i]; }
      return [posPickLine(c.positions[i], c.change, c.word), 'g'];
    },
    (s, c) => !!(c.positions && c.positions[i])
  ]) });
ev({ id: 'sp_spotted', title: 'Un don', keep: true, if: s => !s.p.sport && !!s.p.gift,
  t: s => { const y = yearNow(), n = SP[s.p.gift].n.toLowerCase(), who = y < -3000 ? 'Un vieux chasseur du clan' : y < 1880 ? 'Un ancien du village' : s.p.age < 11 ? 'La maîtresse' : 'Le prof d\'EPS'; return `${who} t'observe longuement pendant que tu joues avec les autres enfants. « Toi, tu as un vrai don. ${y < 1880 ? `Tu devrais t'essayer ${aArt(SP[s.p.gift].art || n)}` : `Tu devrais t'inscrire dans un club (${n})`}. »`; },
  c: [
    [s => `Se lancer : ${SP[s.p.gift].n.toLowerCase()}`, s => { const id = s.p.gift, D = SP[id], sp = newSport(id, 'amateur'); sp.club = D.kind === 'folk' ? fv(D.club) : D.kind === 'combat' ? pick(D.gyms) : D.kind === 'motor' ? 'le circuit de karting du coin' : D.clubs0 ? pick(D.clubs0) : localClub(id); s.p.skills[id] = clamp((s.p.skills[id] || 0) + 8); fx({ happy: 6 }); const specs = specOptions(id); if (specs && specs.length) queue('choose_pos', { sportId: id, positions: specs, word: specWord(id), change: false }); return [yearNow() < 1880 || D.kind === 'folk' ? `Tu commences : ${sp.club}. ${D.join ? fv(D.join) : 'Tu y passes toutes tes journées.'}` : `Tu signes ta première licence : ${sp.club}. Tu dors avec ton équipement neuf.`, 'g']; }, s => sportOpen(s.p.gift)],
    ['Non merci, ce n\'est pas pour moi', () => ['Tu préfères autre chose. On soupire : « Quel gâchis. »', 'n']]
  ] });

ev({ id: 'sp_detect', title: 'Un recruteur dans les tribunes', keep: true, if: s => !!s.p.sport && ['amateur'].includes(s.p.sport.stage),
  init: s => { const sp = s.p.sport, D = SP[sp.id], y = yearNow();
    let L = (D.academies || []).filter(a => !(/Mouratoglou/.test(a) && y < 1996) && !(/Nadal/.test(a) && y < 2016) && !(/IMG/.test(a) && y < 1978) && !(/développement|Development/.test(a) && y < 2012) && !(/Campus du PSG/.test(a) && y < 2023) && !(/Yvan-Mainini/.test(a) && y < 2002));
    if (!L.length) L = ['Pôle Espoirs régional'];
    return { opts: shuffle(L).slice(0, Math.min(2, L.length)) }; },
  t: (s, c) => { const D = SP[s.p.sport.id]; return `Un recruteur t'a repéré${G('', 'e')} pendant un match. ${c.opts.length > 1 ? 'Deux structures te veulent' : 'Une structure te veut'} : ${c.opts.join(' et ')}. ${D.acaTxt || (D.kind === 'team' ? 'Internat, entraînement tous les jours, école sur place, et un contrat aspirant.' : 'Entraînement quotidien et suivi de haut niveau.')} Tu signes ?`; },
  c: [0, 1].map(i => [(s, c) => `Signer : ${c.opts[i]}`, (s, c) => {
    const sp = s.p.sport, D = SP[sp.id], a = c.opts[i];
    sp.stage = 'formation'; sp.aca = a; sp.club = a; sp.form = clamp(sp.form + 10);
    sp.con = { club: a, lvl: -1, sal: Math.round((D.kind === 'team' || D.kind === 'cycling' ? rnd(6000, 15000) : 0) * sportPay() / 100) * 100, y: D.kind === 'team' ? 3 : 2 };
    s.p.skills[sp.id] = clamp((s.p.skills[sp.id] || 0) + 4); fx({ happy: 10 });
    return [`Tu signes : ${a}. ${D.acaSign || (D.kind === 'team' ? 'Ta mère a pleuré en te laissant à l\'internat. Toi aussi, mais en cachette.' : 'Tu changes de dimension : deux entraînements par jour.')}`, 'big'];
  }, (s, c) => !!c.opts[i]]).concat([['Refuser et rester au club', s => { s.p.sport.aca = 'refus'; fx({ happy: -2 }); return ['Tu restes avec tes potes au club du coin. Le recruteur hausse les épaules : « C\'est ton choix. »', 'n']; }]]) });

ev({ id: 'sp_firstpro', title: 'Fin de formation', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'formation',
  init: s => { const sp = s.p.sport, perf = perfOf(sp), T0 = tiersFor(sp.id); let t = null; T0.forEach(x => { if (perf >= x.need - 4) t = x; });
    if (!t) return { none: true };
    const club = academyClub(sp.aca || sp.club), ok = t.clubs(yearNow()).includes(club);
    return { o: { club: ok ? club : pick(t.clubs(yearNow())), lvl: t.lvl, comp: nm(t.n), sal: salFor(t, perf, yearNow(), sp.id), y: rnd(2, 3), fee: 0 } }; },
  t: (s, c) => c.none ? `Fin de ta formation à ${s.p.sport.club}. Le directeur te convoque : « On ne va pas te garder. » Comme la majorité des jeunes formés, tu ne signes pas pro ici.` : `Fin de ta formation. ${c.o.club} te propose ton PREMIER CONTRAT PRO en ${c.o.comp} : ${fmt(c.o.sal)} par an pendant ${ans(c.o.y)}.`,
  c: [
    ['Signer ton premier contrat pro', (s, c) => signOffer(c.o), (s, c) => !c.none],
    ['Tester d\'autres clubs', s => { const o = makeOffers(s.p.sport.id, perfOf(s.p.sport) - 2); s.p.sport.stage = 'free'; s.p.sport.con = null; if (!o.length) return ['Personne ne répond. Tu te retrouves sans club.', 'b']; s.p.sport.offers = o; queue('sp_offers', { why: 'Tu fais le tour des clubs' }); return ['', 'q']; }],
    ['Arrêter le sport et reprendre les études', s => { s.p.sport.stage = 'ret'; s.p.sport.con = null; fx({ happy: -6 }); return [`Tu ranges ${SP[s.p.sport.id].gear || 'tes crampons'}. Tu retournes au lycée avec deux ans de retard et beaucoup de souvenirs.`, 'n']; }]
  ] });

ev({ id: 'sp_offers', title: 'Des offres sur la table', keep: true, if: s => !!(s.p.sport && s.p.sport.offers && s.p.sport.offers.length),
  t: (s, c) => { const sp = s.p.sport, n = sp.offers.length; return `${c.why || 'Ton téléphone sonne'} : ${n} offre${n > 1 ? 's' : ''}. ${sp.stage === 'pro' && sp.con && sp.con.y > 0 ? `Tu es encore sous contrat avec ${sp.con.club} pour ${ans(sp.con.y)}.` : 'Tu es libre de signer où tu veux.'}${sp.agent ? ' Ton agent te fait des clins d\'œil appuyés.' : ''} Tu signes, ou pas ?`; },
  c: [0, 1, 2, 3].map(i => [s => offerLabel(s.p.sport.offers[i]), s => signOffer(s.p.sport.offers[i]), s => !!(s.p.sport.offers && s.p.sport.offers[i])])
    .concat([
      ['Négocier à la hausse', (s, c) => { const sp = s.p.sport, ok = chance(.45 + (sp.agent ? .2 : 0) + (hid('charm') - 50) / 200); if (ok) sp.offers.forEach(o => o.sal = Math.round(o.sal * (1.08 + R() * .15) / 100) * 100); else if (sp.offers.length > 1) sp.offers.pop(); queue('sp_offers', Object.assign({}, c, { neg: 1, why: ok ? 'Les clubs ont fait un effort' : 'Un club s\'est vexé et a retiré son offre' })); return ['', 'q']; }, (s, c) => !c.neg],
      ['Refuser et rester où tu es', s => { s.p.sport.offers = []; return ['Tu restes. Ton président t\'a envoyé un pouce levé.', 'n']; }, s => s.p.sport.stage === 'pro' && s.p.sport.con && s.p.sport.con.y > 0],
      ['Tout refuser', s => { const sp = s.p.sport; sp.offers = []; if (sp.stage === 'pro' && (!sp.con || sp.con.y <= 0)) { sp.stage = 'free'; sp.con = null; return ['Tu refuses tout. Te voilà libre, sans club. Audacieux.', 'n']; } return ['Tu refuses. Tu continues comme avant.', 'n']; }, s => !(s.p.sport.stage === 'pro' && s.p.sport.con && s.p.sport.con.y > 0)]
    ]) });

/* keep:true : l'état peut changer entre la mise en file et la résolution (ex. retraite sportive entre-temps,
   qui vide sp.con) — t() et les choix restent donc défensifs plutôt que de supposer sp.con toujours présent. */
ev({ id: 'sp_loan', title: 'Placard', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'pro' && !!s.p.sport.con,
  t: s => { const sp = s.p.sport; return sp && sp.con ? `Le coach ne compte plus sur toi à ${sp.con.club}. Le club propose de te prêter un an dans un club de niveau inférieur pour que tu retrouves du temps de jeu.` : 'Fausse alerte : ça ne te concerne plus.'; },
  c: [
    ['Accepter le prêt', s => { const sp = s.p.sport, T0 = tiersFor(sp.id), t = T0.find(x => x.lvl === sp.con.lvl - 1) || T0[0]; const club = pick(t.clubs(yearNow()).filter(c => c !== sp.con.club)); sp.con = Object.assign({}, sp.con, { club, lvl: t.lvl, y: Math.max(1, sp.con.y) }); sp.club = club; sp.form = clamp(sp.form + 10); return [`Prêté${G('', 'e')} à ${club} (${nm(t.n)}). Tu joues à nouveau, et le club d'origine paie une partie de ton salaire.`, 'n']; }, s => !!(s.p.sport && s.p.sport.con)],
    ['Rester et se battre pour ta place', s => { s.p.sport.form = clamp(s.p.sport.form - 8); fx({ happy: -5 }); return ['Tu restes. Tu passes la saison en tribune, avec un bonnet du club.', 'b']; }, s => !!(s.p.sport && s.p.sport.con)],
    ['Peu importe', () => ['', 'x'], s => !(s.p.sport && s.p.sport.con)]
  ] });

ev({ id: 'sp_cap', title: 'Salary cap', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'pro' && !!s.p.sport.con,
  t: s => { const sp = s.p.sport; return sp && sp.con ? `${sp.con.club} dépasse le plafond salarial du Top 14 (10,7 millions d'euros en 2025-2026). Le président te demande de baisser ton salaire de 20 %, ou d'aller voir ailleurs.` : 'Fausse alerte : ça ne te concerne plus.'; },
  c: [
    ['Accepter la baisse', s => { s.p.sport.con.sal = Math.round(s.p.sport.con.sal * .8 / 100) * 100; fx({ happy: -6 }); return ['Tu acceptes. Le président t\'offre un maillot dédicacé de toi-même.', 'n']; }, s => !!(s.p.sport && s.p.sport.con)],
    ['Refuser et partir', s => { const o = makeOffers('rugby', perfOf(s.p.sport)); s.p.sport.offers = o; if (o.length) { queue('sp_offers', { why: 'Tu cherches un club sous le plafond' }); return ['', 'q']; } fx({ happy: -6 }); return ['Personne ne peut te payer autant. Tu restes, vexé·e.', 'b']; }, s => !!(s.p.sport && s.p.sport.con)],
    ['Peu importe', () => ['', 'x'], s => !(s.p.sport && s.p.sport.con)]
  ] });

ev({ id: 'sp_saudi', title: 'Une offre du Golfe', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'pro',
  init: () => ({ club: pick(['Al-Nassr', 'Al-Hilal', 'Al-Ittihad', 'Al-Ahli']), sal: Math.round(rnd(15, 60) * 1e6 * sportPay() / 1e5) * 1e5 }),
  t: (s, c) => `${c.club}, en Saudi Pro League, te propose ${fmt(c.sal)} par an pendant deux ans. Le niveau est moins relevé, le salaire, beaucoup plus.`,
  c: [['Signer', (s, c) => { const sp = s.p.sport; sp.con = { club: c.club, lvl: sp.con ? sp.con.lvl : 2, sal: c.sal, y: 2, abroad: true, comp: 'Saudi Pro League' }; sp.club = c.club; fx({ happy: 8 }); s.p.fame = clamp(s.p.fame - 5); return [`Tu signes à ${c.club}. Il fait 44 °C, ton coéquipier est une légende de 38 ans, et ton compte en banque chante.`, 'big']; }], ['Refuser, l\'argent ne fait pas tout', () => { fx({ happy: 3 }); return ['Tu refuses. Ton agent a fait un malaise.', 'n']; }]] });

ev({ id: 'sp_draft', title: 'La draft', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'basket',
  init: s => { const pf = perfOf(s.p.sport), pk = Math.max(1, Math.min(60, Math.round(60 - (pf - 72) * 3.2 + rnd(-6, 6)))); const F = s.p.gender === 'F', sal = F ? (pk === 1 ? 500000 : 300000) : pk <= 30 ? Math.round(12.5e6 - (pk - 1) * 340000) : 1250000; return { pk, team: F ? pick(tiersFor('basket').find(t => t.draft).clubs()) : pick(NBA_TEAMS), sal: Math.round(sal * sportPay() / 1000) * 1000 }; },
  t: (s, c) => `Soirée de la draft ${s.p.gender === 'F' ? 'WNBA' : 'NBA'} à New York. Le commissaire annonce ton nom : choix numéro ${c.pk}, par les ${c.team} ! Contrat ${c.pk <= 30 && s.p.gender === 'M' ? 'rookie garanti' : 'de rookie'} : ${fmt(c.sal)} par an.`,
  c: [['Signer et partir aux États-Unis', (s, c) => { const sp = s.p.sport; sp.drafted = 1; return signOffer({ club: c.team, lvl: 3, comp: s.p.gender === 'F' ? 'WNBA' : 'NBA', sal: c.sal, y: c.pk <= 30 ? 4 : 2, fee: 0 }); }], ['Rester en Europe un an de plus', s => { s.p.sport.drafted = 1; return ['Tu restes en Europe. Tes droits appartiennent à la franchise, elle attendra.', 'n']; }]] });

ev({ id: 'sp_gopro', title: 'Passer pro ?', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'tennis' && s.p.sport.stage !== 'pro',
  t: () => 'Ton coach pense que tu peux tenter le circuit professionnel. Tournois ITF, puis Challengers, puis le grand circuit. Les premières années, tu perdras de l\'argent : voyages, hôtels, cordages.',
  c: [['Passer pro', s => { const sp = s.p.sport; sp.stage = 'pro'; sp.rank = rnd(700, 1400); sp.con = null; if (s.p.school && s.p.school.stage !== 'sup') { s.p.school = null; } fx({ happy: 10 }); return ['Tu passes pro. Premier tournoi : un ITF dans un club de Tunisie. Tu dors dans une chambre à 15 €.', 'big']; }], ['Pas encore, je finis mes études', () => ['Tu restes amateur. Ton coach note ton nom pour l\'an prochain.', 'n']], ['Raccrocher la raquette', s => { s.p.sport.stage = 'ret'; return ['Tu ranges ta raquette. Elle prend la poussière dans un placard.', 'n']; }]] });

ev({ id: 'sp_propro', title: 'Un promoteur', keep: true, if: s => !!s.p.sport && SP[s.p.sport.id].kind === 'combat' && s.p.sport.stage !== 'pro',
  init: s => ({ who: s.p.sport.id === 'mma' ? pick(MMA_ORGS()) : yearNow() >= 1990 ? pick(['Matchroom', 'Top Rank', 'Queensberry Promotions', 'Golden Boy Promotions', 'un promoteur français']) : 'un promoteur parisien', purse: Math.round(rnd(400, 1500) * sportPay() / 10) * 10 }),
  t: (s, c) => `${cap1(c.who)} te propose un contrat pro : quatre combats garantis, ${fmt(c.purse)} pour le premier. Ton entraîneur dit que c'est maintenant ou jamais.`,
  c: [['Signer et passer pro', (s, c) => { const sp = s.p.sport; sp.stage = 'pro'; sp.rp = 5; sp.club = sp.club || 'ta salle'; sp.con = null; fx({ happy: 10, money: c.purse }); return [`Premier combat pro gagné aux points dans un gymnase de banlieue. Bourse : ${fmt(c.purse)}. Ton manager en a pris 20 %.`, 'big']; }], [s => s.p.sport.id === 'boxe' ? 'Rester amateur pour viser les JO' : 'Rester amateur', () => ['Tu restes amateur. Tu gardes ton bonnet de l\'équipe de France.', 'n']]] });

ev({ id: 'sp_ufc', title: 'L\'appel de la grande ligue', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'mma' && s.p.sport.stage === 'pro',
  t: () => yearNow() >= 2017 ? 'Tu as gagné par KO au Dana White\'s Contender Series. L\'UFC te tend un contrat : quatre combats à 12 000 $ pour combattre, 12 000 de plus pour gagner.' : 'L\'UFC te propose un contrat de quatre combats. Bourses modestes, visibilité énorme.',
  c: [['Signer à l\'UFC', s => { s.p.sport.rp = Math.max(s.p.sport.rp, 48); s.p.sport.club = 'UFC'; fx({ happy: 15 }); return ['Tu signes à l\'UFC. Premier combat à Las Vegas, avec un adversaire qui crie beaucoup.', 'big']; }],
    ['Signer au PFL', s => { s.p.sport.rp = Math.max(s.p.sport.rp, 45); s.p.sport.club = 'PFL'; fx({ happy: 8 }); return [`Tu signes au PFL : un format de tournoi avec ${fmt((yearNow() >= 2025 ? 500000 : 1000000) * sportPay())} pour le vainqueur.`, 'g']; }, () => yearNow() >= 2018],
    ['Refuser, pas encore prêt·e', () => ['Tu refuses. Le recruteur a dit « dommage » avec un accent du Nevada.', 'n']]] });

ev({ id: 'sp_weight', title: 'La pesée', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'mma' && s.p.sport.stage === 'pro',
  t: () => 'Pesée demain matin. Il te reste 2,5 kilos de trop.',
  c: [['Sauna, crachats et zéro eau', s => { fx({ health: -8 }); if (chance(.7)) return ['Tu passes pile au poids, livide. Tu ne sens plus tes jambes, mais tu es dans la catégorie.', 'n']; fx({ money: -Math.round(3000 * sportPay()) }); return ['Raté de 400 grammes. Amende de 20 % de ta bourse et adieu les bonus.', 'b']; }], ['Assumer et payer l\'amende', () => { fx({ money: -Math.round(3000 * sportPay()), happy: -4 }); return ['Tu rates la pesée exprès. Tu perds une partie de ta bourse et tous tes bonus.', 'b']; }], ['Demander à monter de catégorie', s => { s.p.sport.wc = (s.p.gender === 'F' ? WC_F : WC_M)[Math.min((s.p.gender === 'F' ? WC_F : WC_M).indexOf(s.p.sport.wc) + 1, 4)] || s.p.sport.wc; s.p.sport.pos = s.p.sport.wc; return [`Tu montes en ${s.p.sport.wc.toLowerCase()}. Tu peux enfin manger des pâtes.`, 'n']; }]] });

const BRANDS = () => { const y = yearNow(); return ['Adidas', 'Puma', ...(y >= 1972 ? ['Nike'] : []), ...(y >= 1977 ? ['Asics'] : []), ...(y >= 2010 ? ['On'] : []), ...(y >= 1980 ? ['New Balance'] : [])]; };
ev({ id: 'sp_deal', title: 'Un contrat d\'équipementier', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'athle',
  init: s => { const t = [...ATHLE_TIERS].reverse().find(x => perfOf(s.p.sport) >= x.need) || ATHLE_TIERS[1]; return { b: pick(BRANDS()), sal: Math.round(rnd(Math.max(3000, t.deal[0]), Math.max(6000, t.deal[1])) * sportPay() / 100) * 100 }; },
  t: (s, c) => `${c.b} te propose un contrat d'équipementier : ${fmt(c.sal)} par an, plus des primes aux résultats. En athlétisme, c'est souvent là que se trouve le vrai salaire.`,
  c: [['Signer', (s, c) => { const sp = s.p.sport; sp.con = { club: c.b, lvl: sp.lvl || 2, sal: c.sal, y: 3 }; sp.stage = 'pro'; fx({ happy: 8 }); return [`Tu signes avec ${c.b}. Tu reçois 40 paires de pointes et l'obligation de sourire sur les photos.`, 'big']; }], ['Refuser', () => ['Tu refuses. Tu continues avec tes vieilles pointes.', 'n']]] });

ev({ id: 'sp_seat', title: 'Un baquet pour la saison prochaine', keep: true, if: s => !!s.p.sport && !!s.p.sport.seat,
  t: s => { const sp = s.p.sport, st = sp.seat; return `${st.team} te propose un baquet en ${st.n}. Prix du volant pour la saison : ${fmt(st.cost)}${sp.aca ? ` (ton académie, ${sp.aca}, paie le reste)` : ''}. Budget disponible : ${fmt(motorBudget())} entre ta famille, tes sponsors et ton compte.`; },
  c: [
    ['Payer et signer', s => { const sp = s.p.sport, st = sp.seat; let need = st.cost; const fromSp = Math.min(sp.spBudget || 0, need); sp.spBudget = (sp.spBudget || 0) - fromSp; need -= fromSp; const fam = Math.min([0, 15000, 120000, 1500000][s.p.wealth], need); need -= fam; if (need > 0) fx({ money: -need }); sp.lvl = st.lvl; sp.club = st.team; sp.stage = 'formation'; sp.seat = null; fx({ happy: 8 }); return [`Tu signes chez ${st.team} en ${st.n}.${fam ? ` Tes parents ont hypothéqué ${s.p.wealth >= 3 ? 'un yacht' : 'la maison'}.` : ''}`, 'big']; }, s => motorBudget() >= s.p.sport.seat.cost],
    ['Chercher un sponsor de dernière minute', s => { const sp = s.p.sport; const g = Math.round(rnd(10000, 120000) * (0.5 + s.p.fame / 50) * sportPay()); if (chance(.55)) { sp.spBudget = (sp.spBudget || 0) + g; queue('sp_seat'); return [`Un sponsor accepte de mettre ${fmt(g)} sur ta voiture. Son logo sera sur ton casque.`, 'g']; } sp.seat = null; return ['Personne n\'a voulu payer. Le baquet est parti à un fils de milliardaire.', 'b']; }],
    ['Refuser', s => { s.p.sport.seat = null; return ['Tu laisses passer. Le sport automobile, c\'est d\'abord une affaire de budget.', 'n']; }]
  ] });

ev({ id: 'sp_academy', title: 'Une académie de pilotes', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'motor' && !!s.p.sport.acaOffer,
  t: s => `${s.p.sport.acaOffer} veut t'intégrer. Ils paient la grande majorité de tes saisons, mais tu leur appartiens : si tu ne gagnes pas, tu dégages.`,
  c: [['Signer', s => { const sp = s.p.sport; sp.aca = sp.acaOffer; sp.acaOffer = null; fx({ happy: 12 }); return [`Tu entres à ${sp.aca}. Ton simulateur a désormais plus d'écrans que ton salon.`, 'big']; }], ['Rester indépendant·e', s => { s.p.sport.acaOffer = null; return ['Tu refuses. Liberté totale, budget total à trouver.', 'n']; }]] });

ev({ id: 'sp_f1', title: 'La Formule 1', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'motor' && !!(s.p.sport.offers && s.p.sport.offers.length),
  t: s => `${s.p.sport.offers.length > 1 ? 'Des écuries de Formule 1 veulent' : 'Une écurie de Formule 1 veut'} te faire signer. ${s.p.sport.stage === 'pro' ? '' : 'Le rêve de tous les gamins des circuits de karting.'}`,
  c: [0, 1].map(i => [s => { const o = s.p.sport.offers[i]; return `Signer chez ${o.club} · ${fmt(o.sal)}/an · ${ans(o.y)}`; }, s => { const o = s.p.sport.offers[i], sp = s.p.sport; sp.lvl = 5; const r = signOffer(o); sp.club = o.club; return r; }, s => !!(s.p.sport.offers && s.p.sport.offers[i])])
    .concat([['Refuser', s => { const sp = s.p.sport; sp.offers = []; if (sp.stage === 'pro' && (!sp.con || sp.con.y <= 0)) { sp.stage = 'free'; sp.con = null; } return ['Tu refuses. Gonflé·e.', 'n']; }]]) });

ev({ id: 'sp_auctor', title: 'Le lanista', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'glad' && s.p.sport.stage === 'amateur',
  init: () => ({ prime: rnd(1500, 4000) }),
  t: (s, c) => `Un lanista te propose de t'engager comme gladiateur volontaire (auctoratus) : une prime de ${fmt(c.prime)}, mais tu dois prêter le serment de te laisser « brûler, enchaîner, battre et tuer par le fer ».`,
  c: [['Prêter serment', (s, c) => { const sp = s.p.sport; sp.stage = 'formation'; sp.yrs = 0; sp.club = pick(SP.glad.ludi); fx({ money: c.prime, happy: 4 }); return [`Tu signes au ${sp.club}. Tu dors désormais dans une cellule, avec un mirmillon qui ronfle.`, 'big']; }], ['Refuser', () => ['Tu refuses. Tu préfères regarder l\'arène depuis les gradins.', 'n']]] });

ev({ id: 'sp_rudis', title: 'La rudis', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'glad',
  t: s => `Après ${s.p.sport.rec.w} victoires, la foule réclame ta libération. L'éditeur des jeux te tend la rudis, l'épée de bois des gladiateurs libérés.`,
  c: [['Prendre ta liberté', s => { const sp = s.p.sport; sp.pal.push('Rudis'); sp.stage = 'ret'; s.p.fame = clamp(s.p.fame + 20); fx({ happy: 25 }); return ['Tu es libre ! Tu accroches tes armes au temple d\'Hercule. Les enfants te suivent dans la rue.', 'big']; }], ['Rester, contre un très gros contrat', s => { fx({ money: rnd(8000, 20000) }); s.p.sport.pal.push('Rudis'); return ['Tu restes comme volontaire, pour une fortune. La foule t\'adore, ta mère beaucoup moins.', 'n']; }]] });

ev({ id: 'sp_faction', title: 'Une faction du cirque', keep: true, if: s => !!s.p.sport && s.p.sport.id === 'char',
  t: s => `La faction des ${s.p.sport.acaOffer.replace(/^les /, '')} veut t'engager comme aurige. Chevaux, char et une foule de supporters fanatiques.`,
  c: [['Signer', s => { const sp = s.p.sport; sp.stage = 'pro'; sp.club = sp.acaOffer; sp.acaOffer = null; fx({ happy: 10 }); return [`Tu cours désormais pour ${sp.club}. Leurs supporters crient ton nom, et menacent ceux des autres couleurs.`, 'big']; }], ['Refuser', s => { s.p.sport.acaOffer = null; return ['Tu refuses. Tu restes palefrenier, avec les chevaux.', 'n']; }]] });

ev({ id: 'sp_positive', title: 'Contrôle positif', keep: true, if: s => !!s.p.sport,
  init: s => ({ sub: pick((s.p.sport && SP[s.p.sport.id] && SP[s.p.sport.id].dopeSub) || ['un stéroïde anabolisant', 'de l\'EPO', 'un diurétique masquant', 'du clenbutérol', 'un stimulant interdit']) }),
  t: (s, c) => `Contrôle antidopage positif : on a trouvé ${c.sub} dans ton échantillon. ${yearNow() >= 2004 ? 'Le code mondial antidopage prévoit jusqu\'à quatre ans de suspension.' : 'La fédération réclame une lourde suspension.'}`,
  c: [
    ['Plaider la contamination', s => { const sp = s.p.sport; if (chance(.25 + luck() / 4)) { sp.ban = 1; return [`Tu accuses ${pick(['une viande contaminée', 'le baiser d\'une inconnue en soirée', 'un sirop pour la toux', 'le dentifrice de ton coéquipier'])}. Le tribunal te croit à moitié : un an de suspension.`, 'b']; } sp.ban = 4; sp.pal = sp.pal.slice(0, -1); fx({ happy: -20 }); s.p.fame = clamp(s.p.fame - 30); return ['Personne ne croit à ton histoire de viande contaminée. Quatre ans de suspension, et ton dernier titre t\'est retiré.', 'b']; }],
    ['Avouer et coopérer', s => { s.p.sport.ban = 2; fx({ happy: -12 }); s.p.fame = clamp(s.p.fame - 20); return ['Tu avoues tout et tu donnes le nom de ton préparateur. Deux ans de suspension, réduits pour coopération.', 'b']; }],
    [() => `Saisir le TAS (${fmt(60000)})`, s => { fx({ money: -60000 }); if (chance(.3)) { s.p.sport.ban = 1; return ['Le Tribunal arbitral du sport réduit ta peine à un an. Ton avocat s\'achète une Porsche.', 'n']; } s.p.sport.ban = 4; return ['Le TAS confirme : quatre ans. Et tu as payé l\'avocat.', 'b']; }, s => s.p.money >= 60000 && yearNow() >= 1984]
  ] });

ev({ id: 'sp_retire', title: 'Le corps lâche', keep: true, if: s => !!s.p.sport && s.p.sport.stage !== 'ret',
  t: s => `${s.p.age} ans. Tes genoux craquent quand tu te lèves, ton coach te regarde avec tendresse, et ça, c'est mauvais signe.`,
  c: [['Prendre ta retraite sportive', () => retireSport()], ['Encore une saison', s => { s.p.flags.spRetQ = 0; s.p.skills[s.p.sport.id] = clamp((s.p.skills[s.p.sport.id] || 0) - 2); return ['Encore une saison ! Tu dors avec une poche de glace sur chaque articulation.', 'n']; }]] });

ev({ id: 'sp_reconv', title: 'Et maintenant ?', keep: true, if: s => !!s.p.sport && s.p.sport.stage === 'ret',
  t: () => 'Ta carrière sportive est finie. Il te reste une vie entière, et pas de diplôme. Tu fais quoi ?',
  c: [
    ['Consultant·e à la télé', () => reconv('tv'), s => yearNow() >= 1950 && s.p.fame >= 35 && !ANCIENT[SP[s.p.sport.id].kind]],
    ['Entraîneur·e', () => reconv('coach'), s => !ANCIENT[SP[s.p.sport.id].kind]],
    ['Agent sportif', () => reconv('agent'), s => yearNow() >= 1965 && !ANCIENT[SP[s.p.sport.id].kind]],
    ['Influenceur·se', () => reconv('influ'), s => yearNow() >= 2010 && s.p.fame >= 30],
    ['Profiter de la vie', () => { fx({ happy: 8 }); return [yearNow() < 1900 ? 'Tu passes tes journées à la taverne à raconter tes exploits, un peu plus grands chaque fois. Tu grossis de 12 kilos en un an.' : 'Tu fais du golf, du padel et des barbecues. Tu grossis de 12 kilos en un an.', 'n']; }]
  ] });

ev({ id: 'sp_broke', title: 'Faillite', keep: true,
  t: () => 'Ton compte est dans le rouge. Les voitures, les villas, l\'entourage… Une étude américaine a montré qu\'environ 16 % des joueurs de football américain font faillite dans les douze ans suivant leur retraite. Te voilà dans la statistique.',
  c: [['Tout vendre', s => { let g = 0; s.p.assets.filter(a => a.k !== 'home' || !a.main).forEach(a => { g += a.value - (a.loan || 0); }); s.p.assets = s.p.assets.filter(a => a.k === 'home' && a.main); s.p.money += g; s.p.flags.lifestyle = 0; return [`Tu vends tout sauf ta maison : ${fmt(g)} récupérés. Tu roules en Twingo maintenant.`, 'n']; }], ['Télé-réalité', s => { fx({ money: Math.round(60000 * Math.max(.3, sportPay())), happy: -10 }); s.p.flags.lifestyle = 0; return ['Tu participes à une émission de survie sur une île. Tu manges des larves en direct pour un chèque.', 'n']; }, () => yearNow() >= 2001]] });

/* --- Vie de sportif pro : événements aléatoires --- */
const proOnly = s => !!(s.p.sport && s.p.sport.stage === 'pro' && !ANCIENT[SP[s.p.sport.id].kind]);
E({ id: 'sp_party', a: [17, 38], from: 1960, w: 2, if: proOnly, title: 'La photo',
  t: () => `Une photo de toi en boîte de nuit, la veille d'un match, circule ${yearNow() >= 2008 ? 'sur les réseaux' : 'dans la presse'}.`,
  c: [['Assumer', s => { s.p.fame = clamp(s.p.fame + 4); s.p.sport.form = clamp(s.p.sport.form - 6); return ['Tu assumes : « J\'avais le droit de souffler. » Les supporters sont partagés, ton coach beaucoup moins.', 'n']; }], ['Présenter des excuses publiques', () => { fx({ happy: -3 }); return ['Communiqué de presse, regard grave, mains croisées. Ça passe.', 'n']; }], ['Accuser un sosie', s => { if (chance(.3)) return ['Incroyable : tout le monde te croit.', 'g']; s.p.fame = clamp(s.p.fame - 6); return ['Ton « sosie » portait ton maillot avec ton nom dessus.', 'b']; }]] });
E({ id: 'sp_bet', a: [18, 38], from: 1985, w: 1, if: proOnly, title: 'Une proposition louche',
  init: () => npc('M', 25, 50),
  t: (s, c) => `${c.first}, une connaissance de connaissance, te propose de « rater » volontairement un moment du prochain match. Il a des paris en cours, et un sac de billets.`,
  c: [['Refuser net', () => { fx({ happy: 3 }); return ['Tu refuses et tu changes de numéro. Ton intégrité dort tranquille.', 'g']; }], ['Accepter', s => { fx({ dirty: Math.round(rnd(20000, 80000) * sportPay()) }); if (chance(.35)) { s.p.sport.ban = 3; return arrest(2, 'Les enquêteurs des paris en ligne ont repéré des mises suspectes.', 'corruption sportive'); } return ['Tu as raté exprès. Personne n\'a rien vu. Toi, tu te vois dans le miroir.', 'n']; }]] });
E({ id: 'sp_coach', a: [17, 38], from: 1950, w: 1, if: s => proOnly(s) && SP[s.p.sport.id].kind === 'team' && s.p.sport.id !== 'esport', title: 'Clash avec le coach',
  t: () => 'Le coach t\'a remplacé·e à la 60e minute. Tu as jeté ta gourde en sortant. Il veut te voir dans son bureau.',
  c: [['S\'excuser', s => { s.p.sport.form = clamp(s.p.sport.form + 3); return ['Tu t\'excuses. Il te tape sur l\'épaule. Tout le monde fait comme si de rien n\'était.', 'n']; }], ['Lui dire ses quatre vérités', s => { if (chance(.5)) { s.p.sport.form = clamp(s.p.sport.form - 10); return ['Mise à l\'écart pour trois semaines. Tu t\'entraînes avec la réserve.', 'b']; } return ['Étonnamment, il a apprécié ta franchise. Tu es capitaine au prochain match.', 'g']; }]] });
E({ id: 'sp_tweet', a: [17, 38], from: 2012, w: 1, if: proOnly, title: 'Vieux messages',
  t: () => 'Des internautes ont exhumé tes vieux messages de quand tu avais 15 ans. Ils sont gênants. Très gênants.',
  c: [['Tout supprimer et s\'excuser', s => { s.p.fame = clamp(s.p.fame - 3); return ['Excuses publiées. « J\'étais jeune et bête. » Tout le monde a 15 ans un jour.', 'n']; }], ['Ignorer', s => { s.p.fame = clamp(s.p.fame - 8); return ['Tu ignores. La polémique dure quatre jours, puis tout le monde passe à autre chose.', 'n']; }]] });

/* --- Le choix de la sélection nationale, si tu as plusieurs passeports --- */
ev({ id: 'sp_natchoice', title: 'Le choix du maillot', keep: true, if: s => !!(s.p.sport && s.p.sport.natChoices),
  init: s => ({ opts: s.p.sport.natChoices.slice() }),
  t: (s, c) => `Tu es assez fort${G('', 'e')} pour jouer en sélection nationale. Tu as plusieurs passeports (${c.opts.map(countryName).join(', ')}) : pour quel pays veux-tu porter le maillot ? C'est un choix définitif.`,
  c: [0, 1, 2, 3].map(i => [(s, c) => c.opts[i] ? `${flagOf(c.opts[i])} Représenter ${countryName(c.opts[i])}` : '', (s, c) => { s.p.sport.natCC = c.opts[i]; s.p.sport.natChoices = null; return [`Tu choisis de défendre les couleurs ${ccDe(c.opts[i])}. Direction la sélection nationale.`, 'big']; }, (s, c) => !!c.opts[i]]) });

/* --- Une rivalité se dessine --- */
E({ id: 'sp_rival', a: [18, 36], from: 1950, w: 1, if: s => proOnly(s) && !s.p.sport.rival, title: 'Une rivalité se dessine',
  init: s => npc(s.p.gender, 20, 34),
  t: (s, c) => `${c.first} ${c.last}, un${s.p.gender === 'F' ? 'e' : ''} adversaire de ton niveau, te chambre dans la presse. Les journalistes adorent déjà comparer vos stats.`,
  c: [
    ['Répondre du tac au tac', (s, c) => { s.p.sport.rival = `${c.first} ${c.last}`; s.p.fame = clamp(s.p.fame + 5); return [`Tu réponds en conférence de presse. La rivalité ${c.first} ${c.last} / toi fait vendre des journaux.`, 'g']; }],
    ['Rester au-dessus de ça', (s, c) => { s.p.sport.rival = `${c.first} ${c.last}`; return [`Tu ne réponds pas. ${c.first} ${c.last} continue de te chercher, mais tu gardes ton flegme.`, 'n']; }]
  ] });

/* --- Un sponsor encombrant --- */
E({ id: 'sp_sponsor_scandal', a: [18, 40], from: 1980, w: 1, if: s => proOnly(s) && !!s.p.sport.spons, title: 'Un sponsor encombrant',
  t: () => 'Ton sponsor principal est accusé de pratiques douteuses. Les réseaux te demandent de réagir.',
  c: [
    ['Rompre le contrat', s => { s.p.sport.spons = Math.round((s.p.sport.spons || 0) * .4); s.p.fame = clamp(s.p.fame + 5); return ['Tu romps le contrat par communiqué. Bravo pour les valeurs, tant pis pour le chèque.', 'g']; }],
    ['Rester silencieux·se', s => { s.p.fame = clamp(s.p.fame - 6); return ['Tu ne dis rien. Les commentaires se déchaînent sous tes publications.', 'b']; }]
  ] });
