/* ===== GALÈRE v5.30 — le procès interactif : ouverture, témoin clé, coup de théâtre, plaidoirie, verdict ===== */
/* Un seul moteur pour deux usages : quand TON perso est jugé (mode 'self', branché sur l'événement « trial » de crime.js)
   et quand tu défends un client en tant qu'avocat·e (mode 'def', cf. justice.js).
   ctx = { mode, c (dossier du procès en mode self), lv (talent de la défense, 0-100), ev (solidité de l'accusation, 0-100),
           sc (où penche le tribunal : + pour la défense), who (le client), q (l'accusation), fee, done } */
const courtJury = () => yearNow() >= 1791 ? 'le jury' : 'le tribunal';
const courtDe = w => /^(un|une|une?\s)/.test(w) ? 'd\'' + w : /^le /.test(w) ? 'du ' + w.slice(3) : /^les /.test(w) ? 'des ' + w.slice(4) : 'de ' + w;
const courtWho = c => c.mode === 'self' ? 'toi' : c.who;
const courtSide = c => c.mode === 'self' ? 'ta défense' : `la défense de ${c.who}`;
const courtLean = c => c.sc >= 18 ? `${cap1(courtJury())} semble clairement de ton côté.` : c.sc >= 6 ? `${cap1(courtJury())} commence à douter de l'accusation.` : c.sc > -6 ? 'Impossible de savoir de quel côté penche la salle.' : c.sc > -18 ? `${cap1(courtJury())} a l'air de pencher pour l'accusation.` : `${cap1(courtJury())} ne te regarde même plus. Ça sent très mauvais.`;
const courtD = (c, d) => { c.sc = clamp(c.sc + Math.round(d), -60, 60); return c; };
const courtSk = c => (c.lv - 50) / 10;
function courtStart(ctx) { Object.assign(ctx, { sc: 0, step: 1 }); queue('court_1', ctx); return ['', 'q']; }
function courtNext(c, txt, tone, step) { c.step = step; queue('court_' + step, c); return [`${txt} ${courtLean(c)}`, tone || 'n']; }

ev({ id: 'court_lawyer', title: 'Préparer ta défense', keep: true,
  t: (s, c) => `Tu choisis de te battre jusqu'au bout. ${c.c.why} Reste à savoir qui va parler pour toi.`,
  c: [
    ['Avocat commis d\'office', (s, c) => courtStart({ mode: 'self', c: c.c, lv: rnd(25, 50), ev: c.ev, q: c.c.q })],
    [() => `Bon avocat (${fmt(5000)})`, (s, c) => { fx({ money: -5000 }); return courtStart({ mode: 'self', c: c.c, lv: rnd(50, 72), ev: c.ev, q: c.c.q }); }, s => s.p.money >= 5000],
    [() => `Ténor du barreau (${fmt(50000)})`, (s, c) => { fx({ money: -50000 }); return courtStart({ mode: 'self', c: c.c, lv: rnd(72, 92), ev: c.ev, q: c.c.q }); }, s => s.p.money >= 50000],
    [() => `${S.p.deal && S.p.deal.lawyer} (l'avocat du réseau)`, (s, c) => courtStart({ mode: 'self', c: c.c, lv: rnd(80, 95), ev: c.ev, q: c.c.q }), s => !!(s.p.deal && s.p.deal.lawyer)],
    [() => S.p.job && proOf(S.p.job) === 'law' ? 'Te défendre toi-même (tu es avocat·e)' : 'Te défendre toi-même', (s, c) => courtStart({ mode: 'self', c: c.c, lv: S.p.job && proOf(S.p.job) === 'law' ? clamp(55 + (S.p.job.pc ? S.p.job.pc.rep / 3 : 0)) : clamp(S.p.st.smarts * .5 + (hid('charm') - 50) / 3), ev: c.ev, q: c.c.q, self: 1 })]
  ] });

ev({ id: 'court_1', title: 'Le procès · l\'ouverture', keep: true,
  t: (s, c) => `${c.mode === 'self' ? (c.q ? `Ton procès s'ouvre. On te reproche : ${c.q}.` : 'Ton procès s\'ouvre.') : `Procès ${courtDe(c.who)}, accusé·e de ${c.q}.`} L'accusation déroule son dossier, ${c.ev >= 70 ? 'solide comme un coffre-fort' : c.ev >= 50 ? 'sérieux, mais pas sans failles' : 'plutôt fragile'}. ${c.mode === 'self' && !c.self ? 'Ton avocat se tourne vers toi' : 'C\'est à toi'} : quelle ligne de défense ?`,
  c: [
    ['Attaquer l\'enquête : vices de procédure', (s, c) => { const ok = chance(.35 + c.lv / 200); courtD(c, ok ? rnd(8, 15) : rnd(-8, 2)); return courtNext(c, ok ? 'Une perquisition bâclée, un procès-verbal mal daté : l\'enquête prend l\'eau.' : 'Le juge balaie tes arguments de procédure d\'un revers de main.', ok ? 'g' : 'b', 2); }],
    ['Jouer sur l\'émotion', (s, c) => { const d = rnd(-5, 12) + (hid('charm') - 50) / 8 + courtSk(c); courtD(c, d); return courtNext(c, d > 5 ? 'Enfance difficile, regrets sincères : quelques jurés ont les yeux humides.' : 'Ton numéro larmoyant agace. Un juré lève les yeux au ciel.', d > 5 ? 'g' : 'b', 2); }],
    ['Rester factuel et froid', (s, c) => { courtD(c, rnd(2, 7) + courtSk(c) / 2); return courtNext(c, 'Pas d\'effets de manche : des faits, des dates, des incohérences. C\'est carré.', 'n', 2); }]
  ] });

const WITNESS = () => pick(['un voisin qui dit avoir tout vu', 'un ancien complice qui a passé un accord avec le parquet', 'un expert sûr de lui', 'la victime elle-même', 'un policier qui a mené l\'enquête', 'une caméra de surveillance… et l\'agent qui l\'a visionnée']);
ev({ id: 'court_2', title: 'Le procès · le témoin clé', keep: true,
  t: (s, c) => { if (!c.wit) c.wit = WITNESS(); return `L'accusation appelle son témoin clé : ${c.wit}. Son témoignage peut tout faire basculer contre ${courtWho(c)}.`; },
  c: [
    ['Le démolir en contre-interrogatoire', (s, c) => { const d = rnd(-15, 20) + courtSk(c) * 1.5; courtD(c, d); return courtNext(c, d > 6 ? 'Tu le pousses dans ses retranchements : il bafouille, se contredit, finit par dire « je ne suis plus très sûr ».' : d > -4 ? 'Il tient bon, mais tu as semé un doute.' : 'Ça se retourne contre toi : plus tu insistes, plus il paraît sincère.', d > 6 ? 'g' : d > -4 ? 'n' : 'b', 3); }],
    ['Le faire se contredire, en douceur', (s, c) => { const d = rnd(-3, 11) + courtSk(c); courtD(c, d); return courtNext(c, d > 4 ? 'Questions anodines, piège qui se referme : il ne se souvient plus de l\'heure, ni de la couleur de la voiture.' : 'Tu restes poli·e, il reste solide. Match nul.', d > 4 ? 'g' : 'n', 3); }],
    ['Faire venir un témoin à décharge', (s, c) => { if (chance(.3)) { courtD(c, -10); return courtNext(c, 'Ton témoin s\'emmêle dans ses mensonges devant tout le monde. Le président menace de le poursuivre pour faux témoignage.', 'b', 3); } courtD(c, rnd(6, 14)); return courtNext(c, 'Ton témoin est crédible, posé, et contredit point par point celui de l\'accusation.', 'g', 3); }]
  ] });

const TWISTS = [
  { t: 'Coup de théâtre : l\'accusation sort une pièce surprise, une lettre jamais versée au dossier.', bad: 1 },
  { t: 'Coup de théâtre : on apprend que l\'enquêteur principal a été suspendu pour falsification de preuves.', bad: 0 },
  { t: 'Coup de théâtre : un nouvel élément matériel apparaît, et il n\'arrange personne.', bad: 1 },
  { t: 'Coup de théâtre : un juré a parlé de l\'affaire à la presse. Le procès pourrait être annulé.', bad: 0 }
];
ev({ id: 'court_3', title: 'Le procès · coup de théâtre', keep: true,
  t: (s, c) => { if (c.tw == null) c.tw = rnd(0, TWISTS.length - 1); return TWISTS[c.tw].t; },
  c: [
    ['« Objection ! »', (s, c) => { const bad = TWISTS[c.tw].bad, ok = chance(.3 + c.lv / 180); if (bad) { if (ok) { c.ev = clamp(c.ev - 12); courtD(c, 5); return courtNext(c, 'Objection retenue : la pièce est écartée des débats. Le procureur fulmine.', 'g', 4); } c.ev = clamp(c.ev + 10); return courtNext(c, 'Objection rejetée. La pièce entre au dossier, et elle fait mal.', 'b', 4); } courtD(c, ok ? 10 : 2); return courtNext(c, ok ? 'Tu exploites l\'incident à fond : toute l\'accusation paraît suspecte.' : 'Le président note l\'incident et poursuit.', ok ? 'g' : 'n', 4); }],
    ['Demander une contre-expertise', (s, c) => { const d = rnd(0, 8); courtD(c, d); c.ev = clamp(c.ev - rnd(0, 6)); return courtNext(c, 'L\'audience est suspendue, l\'expertise revient… plus nuancée que prévu.', 'n', 4); }],
    ['Encaisser et rebondir', (s, c) => { if (TWISTS[c.tw].bad) c.ev = clamp(c.ev + 5); courtD(c, rnd(-2, 6) + courtSk(c) / 2); return courtNext(c, 'Tu ne cilles pas. Tu notes, tu gardes tes cartouches pour la plaidoirie.', 'n', 4); }]
  ] });

ev({ id: 'court_4', title: 'Le procès · la plaidoirie', keep: true,
  t: (s, c) => `Dernier acte : ${c.mode === 'self' && !c.self ? 'ton avocat se lève pour plaider' : 'tu te lèves pour plaider'}. ${courtLean(c)} Tout se joue maintenant.`,
  c: [
    ['Plaidoirie enflammée', (s, c) => { const d = rnd(-10, 22) + courtSk(c) * 1.5; courtD(c, d); c.pl = d > 8 ? 'Une plaidoirie d\'anthologie, la salle retient son souffle.' : d > -2 ? 'Une plaidoirie vibrante, un peu trop longue.' : 'Tu en fais trop : le président te coupe deux fois.'; return courtVerdict(c); }],
    ['Plaidoirie sobre et précise', (s, c) => { courtD(c, rnd(3, 10) + courtSk(c) / 2); c.pl = 'Une plaidoirie nette, sans fioritures.'; return courtVerdict(c); }],
    [c => 'Négocier un accord avec l\'accusation', (s, c) => courtDeal(c)]
  ] });

function courtP(c) { return 1 / (1 + Math.exp(-(c.sc * 1.2 + (c.lv - 50) * .5 - (c.ev - 50) * .9) / 15)); }
function courtDeal(c) {
  if (c.mode === 'self') { const r = verdict(c.c, .55, 0); return [`Accord trouvé avec le parquet : tu plaides coupable d'une version allégée des faits. ${r[0]}`, r[1]]; }
  return lawCaseEnd(c, 'deal');
}
function courtVerdict(c) {
  const p = courtP(c);
  if (c.mode === 'self') {
    const acq = clamp(p * 85, 2, 90) / 100, f = Math.max(.5, Math.min(1.3, 1 - c.sc / 150));
    const r = verdict(c.c, f, acq);
    return [`${c.pl} ${cap1(courtJury())} se retire pour délibérer… ${r[0]}`, r[1]];
  }
  return lawCaseEnd(c, chance(p) ? 'win' : 'loss');
}
