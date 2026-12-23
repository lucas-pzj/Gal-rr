/* ===== GALÈRE v5.97 — l'amour et les plans avec les potes et les ex : se déclarer à un pote, le plan entre potes,
   le dérapage de soirée, le pote qui craque pour toi, l'amitié brisée, le groupe qui jase, le pote déjà en couple ou
   meilleur pote de ton ex, redevenir juste potes ; l'ex transformé en plan, le « tu dors ? » de 2 h, se remettre ensemble,
   et ton couple qui l'apprend. Toujours entre adultes, toujours en fondu au noir. ===== */
setTimeout(() => { try { const i = GROUPS.findIndex(g => g[1] === 'ex'); GROUPS.splice(i >= 0 ? i + 1 : GROUPS.length, 0, ['Anciens potes', 'expote']); } catch (e) {} }, 0);
roleLabel = (orig => r => r.type === 'expote' ? ag(r, 'Ancien pote', 'Ancienne pote') : r.type === 'plan' && r.pote ? 'Pote avec avantages' : r.type === 'plan' && r.wasEx ? 'Ex devenu plan' : orig(r))(roleLabel);
const r28PrefOk = r => { const p = S.p, pf = p.pref || (p.gender === 'M' ? 'F' : 'M'); return pf === 'B' || r.gender === pf; };
const r28Ok = r => !!(r && r.alive && S.p.age >= 18 && r.age >= 18 && r28PrefOk(r));
const r28Find = id => S.p.rels.find(r => r.id === id);
const r28B = (r, soft) => say(r28Break(r, soft), 'b', 'Amour');
amNewLoverPlan = (orig => r => { r.pote = 0; r.wasEx = 0; return orig(r); })(amNewLoverPlan);
r26Cheat = (orig => x => { orig(x); const pt = partner(); if (pt && !pt.open && x && pt !== x && x.wasEx) pt.r28ex = x.first; })(r26Cheat);
function r28Break(r, soft) {
  if (chance(soft ? .25 : .45)) { r.type = 'expote'; r.rel = clamp(r.rel - 40); fx({ happy: -8 }); return ag(r, `${r.first} ne te parle plus. Ton pote est devenu un ancien pote.`, `${r.first} ne te parle plus. Ta pote est devenue une ancienne pote.`); }
  r.rel = clamp(r.rel - 12); fx({ happy: -3 }); return 'Vous faites comme si de rien n\'était. Pendant quelques semaines, chaque silence est un peu trop long.';
}
function r28Lover(r) { r.pote = 0; r.wasEx = 0; const [, line] = amNewLoverPlan(r); fx({ happy: 12 }); if (chance(.5)) queue('r28_groupe', { id: r.id, k: 'couple' }); return line; }
function r28Plan(r, wasEx) { r.type = 'plan'; r.reg = 1; r.att = rnd(10, 30); r.me = rnd(5, 20); r.wasEx = wasEx ? 1 : 0; r.pote = wasEx ? 0 : 1; S.p.lovers = (S.p.lovers || 0) + 1; r26Cheat(r); if (!wasEx && chance(.35)) queue('r28_groupe', { id: r.id, k: 'plan' }); }

/* ---------- Les actions ---------- */
relActions = (orig => r => {
  const L = orig(r) || [];
  if (!r.alive) return L;
  if (r.type === 'friend' && r28Ok(r)) {
    L.push({ n: 'Tenter ta chance', d: 'Lui avouer que tu ressens plus que de l\'amitié', run: () => { if (lim('r28d' + r.id, 1)) return ['Tu as déjà tenté ta chance cette année. Laisse respirer.', 'x']; if (r.taken === undefined) r.taken = chance(.3) ? 1 : 0; const ex = S.p.rels.find(x => x.alive && x.type === 'ex'); queue('r28_decl', { id: r.id, exn: ex && !r.taken && chance(.3) ? ex.first : '' }); return ['', 'q']; } });
    L.push({ n: 'Proposer un plan entre potes', d: 'Amis, mais avec des avantages', run: () => { if (lim('r28f' + r.id, 1)) return ['Tu as déjà posé la question cette année.', 'x']; queue('r28_fwb', { id: r.id }); return ['', 'q']; } });
  }
  if (r.type === 'ex' && r28Ok(r)) L.push({ n: 'Lui proposer de se revoir, juste une nuit', d: 'Pour « parler », bien sûr', run: () => {
    if (lim('r28e' + r.id, 1)) return ['Tu as déjà tenté le coup cette année.', 'x'];
    if (chance(.5)) { r28Plan(r, 1); fx({ happy: 8 }); return [pick([`${r.first} répond en trente secondes : « Ok. Mais ça ne veut rien dire. » Ça ne veut jamais rien dire.`, `${r.first} vient « juste pour récupérer un pull ». Le pull est toujours chez toi. ${r.first} aussi, le lendemain matin.`]), 'g']; }
    r.rel = clamp(r.rel - 8); fx({ happy: -4 }); return [pick([`${r.first} te répond « mdr non ». Puis te bloque.`, `${r.first} t'envoie une capture d'écran de ton message à tous vos amis communs.`]), 'b']; } });
  if (r.type === 'plan' && r.pote) L.push({ n: 'Redevenir juste potes', d: 'Revenir en arrière, si c\'est possible', run: () => {
    if (chance(.35 + r.rel / 200)) { r.type = 'friend'; r.pote = 0; return [`Vous en parlez franchement autour d'une bière. Vous redevenez potes. Il reste une blague entre vous que personne d'autre ne comprend.`, 'n']; }
    r.pote = 0; return [r28Break(r, 0), 'b']; } });
  if (r.type === 'expote') L.push({ n: 'Tenter de se réconcilier', d: 'Un message, une bière, des excuses', run: () => {
    if (lim('r28r' + r.id, 1)) return ['Tu as déjà essayé cette année.', 'x'];
    if (chance(.2 + r.rel / 150)) { r.type = 'friend'; r.rel = clamp(r.rel + 25); fx({ happy: 8 }); return [`${r.first} accepte de boire un verre. Au deuxième, vous riez de toute cette histoire. L'amitié est réparée, avec une cicatrice.`, 'g']; }
    return [`${r.first} lit ton message et ne répond pas.`, 'n']; } });
  return L;
})(relActions);

/* ---------- Se déclarer, proposer un plan ---------- */
ev({ id: 'r28_decl', title: 'Tenter ta chance', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); if (!r) return 'Bon.'; if (r.taken) return ag(r, `Tu proposes un verre à ${r.first}, rien que vous deux. Problème : il est en couple depuis deux ans. Tu as préparé ton discours quand même.`, `Tu proposes un verre à ${r.first}, rien que vous deux. Problème : elle est en couple depuis deux ans. Tu as préparé ton discours quand même.`); if (c.exn) return ag(r, `Tu proposes un verre à ${r.first}, rien que vous deux. Petit détail : c'est le meilleur pote de ton ex, ${c.exn}. Tu as préparé ton discours quand même.`, `Tu proposes un verre à ${r.first}, rien que vous deux. Petit détail : c'est la meilleure pote de ton ex, ${c.exn}. Tu as préparé ton discours quand même.`); return `Tu proposes un verre à ${r.first}, rien que vous deux. Ça fait des mois que tu y penses. Tu as préparé ton discours.`; },
  c: [['Lui dire franchement ce que tu ressens', (s, c) => r28Decl(c, .05)],
    ['L\'embrasser sans prévenir', (s, c) => r28Decl(c, -.05)],
    ['Te dégonfler et parler de la météo', () => ['Tu parles de la météo pendant une heure. Il fait beau. Tu rentres chez toi en te traitant de tous les noms.', 'n']]] });
function r28Decl(c, b) {
  const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n'];
  const p = (r.taken ? .15 : .3) + r.rel / 250 + (S.p.st.looks - 50) / 300 + b;
  if (chance(p)) {
    const t = ag(r, `${r.first} te regarde longtemps, puis sourit : « Il t'en a fallu, du temps. » Vous sortez ensemble.`, `${r.first} te regarde longtemps, puis sourit : « Il t'en a fallu, du temps. » Vous sortez ensemble.`);
    if (r.taken) { say(ag(r, 'Il quitte sa copine dans la semaine. Ambiance glaciale dans le groupe.', 'Elle quitte son copain dans la semaine. Ambiance glaciale dans le groupe.'), 'n', 'Amour'); r.taken = 0; }
    if (c.exn) { const ex = S.p.rels.find(x => x.alive && x.type === 'ex' && x.first === c.exn); if (ex) ex.rel = clamp(ex.rel - 35); say(`${c.exn} l'apprend, et te supprime de partout. Même de ses souvenirs, à l'entendre.`, 'b', 'Amour'); }
    r28Lover(r); return [t, 'big'];
  }
  const t = r.taken ? `${r.first} recule : « Je suis en couple, tu le sais. »` : `${r.first} rougit, mais pas dans le bon sens : « Je t'adore… comme un pote. »`;
  r28B(r, 1); return [t, 'b'];
}
ev({ id: 'r28_fwb', title: 'Entre potes', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); return r ? `Tu proposes à ${r.first} une idée « simple » : rester potes, mais avec des avantages. Pas de sentiments, pas de prise de tête. Ça marche toujours, dans les films.` : 'Bon.'; },
  c: [['Le proposer sérieusement', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n']; if (chance(.3 + r.rel / 250)) { r28Plan(r, 0); fx({ happy: 8 }); return [`${r.first} réfléchit trois secondes : « Bon. Mais on reste potes, hein. » Vous êtes potes. Avec des avantages.`, 'g']; } r28B(r, 1); return [G(`${r.first} éclate de rire, puis voit que tu es sérieux.`, `${r.first} éclate de rire, puis voit que tu es sérieuse.`), 'b']; }],
    ['Le proposer en mode blague, pour voir', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n']; if (chance(.2 + r.rel / 300)) { r28Plan(r, 0); return [`${r.first} répond : « Chiche. » Ce n'était plus une blague.`, 'g']; } return [`${r.first} rit. Tu ris aussi. Personne n'est dupe, mais l'amitié est sauve.`, 'n']; }]] });

/* ---------- Les événements de l'année ---------- */
crimeYear = (orig => () => { orig(); r28Year(); })(crimeYear);
function r28Year() {
  const p = S.p; if (!p || S.dead || p.age < 18 || p.prison) return;
  const pt = partner();
  if (pt && pt.r28ex && chance(.35)) { queue('r28_grille', { n: pt.r28ex }); pt.r28ex = 0; return; }
  const F = p.rels.filter(r => r.type === 'friend' && r28Ok(r));
  const E = p.rels.filter(r => r.type === 'ex' && r28Ok(r));
  const XP = p.rels.find(r => r.alive && r.type === 'plan' && r.wasEx && !r.r28asked);
  if (XP && chance(.25)) { XP.r28asked = 1; queue('r28_rechute', { id: XP.id }); return; }
  if (F.length && chance(.06)) { queue('r28_soiree', { id: pick(F).id }); return; }
  if (F.length && chance(.05)) { queue('r28_craque', { id: pick(F).id }); return; }
  if (E.length && chance(.07)) queue('r28_texto', { id: pick(E).id });
}
ev({ id: 'r28_soiree', title: 'Le dérapage', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); return r ? `Soirée chez des amis. Trop de verres, une playlist trop romantique. À 3 h du matin, tu te retrouves dans la cuisine avec ${r.first}, beaucoup trop près. Personne ne sait qui a commencé.` : 'Bon.'; },
  c: [['Laisser faire', (s, c) => { const r = r28Find(c.id); if (!r) return ['Bon.', 'n']; r26Cheat(r); fx({ happy: 6 }); queue('r28_lendemain', { id: r.id }); return ['La lumière de la cuisine s\'éteint. La suite ne regarde que vous.', 'g']; }],
    ['Arrêter là et rentrer', (s, c) => { const r = r28Find(c.id); if (r) r.rel = clamp(r.rel - 2); return ['Tu recules, tu prends ta veste, tu appelles un taxi. La prochaine fois que vous vous croisez, vous regardez tous les deux vos chaussures.', 'n']; }]] });
ev({ id: 'r28_lendemain', title: 'Le lendemain', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); return r ? `Réveil chez ${r.first}. Mal de crâne, une chaussette introuvable, et un silence très, très gênant au petit déjeuner.` : 'Bon.'; },
  c: [['« On n\'en parle plus jamais »', (s, c) => { const r = r28Find(c.id); if (!r) return ['Bon.', 'n']; if (chance(.7)) { r.rel = clamp(r.rel - 5); return ['Pacte scellé autour d\'un café. Vous restez potes. Vous n\'en parlez plus jamais. Enfin, presque.', 'n']; } return [r28Break(r, 1), 'b']; }],
    ['Proposer de recommencer, sans prise de tête', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n']; if (chance(.55)) { r28Plan(r, 0); return [`${r.first} sourit au-dessus de son bol : « Pourquoi pas. » Vous êtes potes, avec des avantages.`, 'g']; } r28B(r, 1); return [`${r.first} préfère oublier.`, 'b']; }],
    ['Lui proposer de sortir ensemble', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n']; if (chance(.4 + r.rel / 300)) { r28Lover(r); return [`${r.first} pose son café : « Je croyais que tu ne le demanderais jamais. » Vous êtes en couple.`, 'big']; } r28B(r, 0); return [`${r.first} grimace.`, 'b']; }]] });
ev({ id: 'r28_craque', title: 'L\'aveu', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); return r ? ag(r, `${r.first} te retient à la fin de la soirée, nerveux : « Il faut que je te dise un truc. Depuis le temps, je crois que je suis amoureux de toi. »`, `${r.first} te retient à la fin de la soirée, nerveuse : « Il faut que je te dise un truc. Depuis le temps, je crois que je suis amoureuse de toi. »`) : 'Bon.'; },
  c: [['« Moi aussi »', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n']; r28Lover(r); return ['Vous restez plantés sur le trottoir à sourire comme des idiots. Vous êtes en couple.', 'big']; }],
    ['« Je préfère qu\'on reste potes »', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n']; r28B(r, 1); return ['Tu le dis avec douceur.', 'n']; }],
    ['Proposer un plan à la place', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'friend') return ['Bon.', 'n']; if (chance(.45)) { r28Plan(r, 0); r.att = 60; return [`${r.first} accepte, en espérant secrètement plus. Ça sent les problèmes à plein nez.`, 'n']; } r28B(r, 0); return [ag(r, `${r.first} te regarde, blessé.`, `${r.first} te regarde, blessée.`), 'b']; }]] });
ev({ id: 'r28_groupe', title: 'Le groupe', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); if (!r) return 'Bon.'; const w = yearNow() >= 2010, sp = S.uni === 'space';
    if (c.k === 'couple') return sp ? `Tout le groupe de potes est au courant pour ${r.first} et toi. La messagerie holo du groupe explose : 214 messages en une heure, et un sondage « On l'avait vu venir ? ».` : w ? `Tout le groupe de potes est au courant pour ${r.first} et toi. Le groupe WhatsApp explose : 214 messages en une heure, et un sondage « On l'avait vu venir ? ».` : `Tout le groupe de potes est au courant pour ${r.first} et toi. À la soirée suivante, on ne parle que de ça.`;
    return sp ? `Le groupe de potes a compris que ${r.first} et toi, c'est « compliqué ». Sur la messagerie holo du groupe, quelqu'un a renommé la conversation « Amours interstellaires ».` : w ? `Le groupe de potes a compris que ${r.first} et toi, c'est « compliqué ». Sur le groupe WhatsApp, quelqu'un a renommé la conversation « Les Feux de l'amour ».` : `Le groupe de potes a compris que ${r.first} et toi, c'est « compliqué ». Les sous-entendus volent bas à chaque dîner.`; },
  c: [['Assumer devant tout le monde', () => { fx({ happy: 4 }); if (chance(.3)) { const o = pick(S.p.rels.filter(x => x.alive && x.type === 'friend')); if (o) { o.rel = clamp(o.rel - 15); return [ag(o, `Tu assumes. La plupart trouvent ça mignon. ${o.first}, beaucoup moins : il paraît qu'il avait des vues sur toi aussi.`, `Tu assumes. La plupart trouvent ça mignon. ${o.first}, beaucoup moins : il paraît qu'elle avait des vues sur toi aussi.`), 'n']; } } return ['Tu assumes. Après deux jours de vannes, le groupe passe à autre chose. Comme toujours.', 'g']; }],
    ['Nier en bloc', () => { fx({ happy: -2 }); return ['Tu nies tout. Personne ne te croit, mais tout le monde fait semblant. Les vannes durent trois mois.', 'n']; }]] });

/* ---------- Les ex ---------- */
ev({ id: 'r28_texto', title: 'Tu dors ?', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); if (!r) return 'Bon.'; return yearNow() >= 1995 ? `2 h 14 du matin. Ton téléphone vibre. C'est ${r.first}, ton ex : « tu dors ? »` : `2 h du matin. On frappe à ta porte. C'est ${r.first}, ton ex, qui « passait dans le quartier ».`; },
  c: [[() => yearNow() >= 1995 ? 'Répondre « non »' : 'Ouvrir la porte', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'ex') return ['Bon.', 'n']; r28Plan(r, 1); fx({ happy: 6 }); return [pick([yearNow() >= 1995 ? `Une heure plus tard, ${r.first} est chez toi. Vous vous étiez juré « plus jamais ». Vous mentiez tous les deux.` : `${r.first} entre « juste cinq minutes ». Vous vous étiez juré « plus jamais ». Vous mentiez tous les deux.`, `Vous parlez dix minutes. Puis vous ne parlez plus. ${r.first} redevient ton plan, comme si de rien n'était.`]), 'g']; }],
    ['Faire semblant de dormir', () => [yearNow() >= 1995 ? 'Tu laisses le message sans réponse. Tu le relis quatre fois avant de t\'endormir.' : 'Tu ne bouges pas. On frappe encore deux fois, puis plus rien. Tu mets une heure à te rendormir.', 'n']],
    ['Lui dire d\'aller se coucher', (s, c) => { const r = r28Find(c.id); if (r) r.rel = clamp(r.rel - 5); fx({ happy: 3 }); return [yearNow() >= 1995 ? G('« Va dormir. » Tu poses ton téléphone, très fier de toi. Ta maturité t\'impressionne.', '« Va dormir. » Tu poses ton téléphone, très fière de toi. Ta maturité t\'impressionne.') : G('« Va dormir. » Tu refermes la porte, très fier de toi. Ta maturité t\'impressionne.', '« Va dormir. » Tu refermes la porte, très fière de toi. Ta maturité t\'impressionne.'), 'g']; }]] });
ev({ id: 'r28_rechute', title: 'On réessaie ?', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = r28Find(c.id); return r ? `Après une nuit de plus, ${r.first} te regarde au réveil : « Et si on réessayait ? Pour de vrai, cette fois. »` : 'Bon.'; },
  c: [['Se remettre ensemble', (s, c) => { const r = r28Find(c.id); if (!r || r.type !== 'plan') return ['Bon.', 'n']; r.wasEx = 0; r28Lover(r); if (chance(.35)) return ['Vous vous remettez ensemble. Vos amis lèvent les yeux au ciel : « Encore ? » Les vieilles disputes reviennent dès la deuxième semaine. Avec du métier, cette fois.', 'n']; return ['Vous vous remettez ensemble. Cette fois, vous savez ce qui n\'allait pas. Ça marche mieux. Vraiment.', 'big']; }],
    ['« Non, c\'est juste un plan »', (s, c) => { const r = r28Find(c.id); if (!r) return ['Bon.', 'n']; if (chance(.5)) { r.type = 'ex'; r.wasEx = 0; r.rel = clamp(r.rel - 15); return [`${r.first} se rhabille en silence. « Alors on arrête tout. » La porte claque. Pour de bon, cette fois. Peut-être.`, 'b']; } return [`${r.first} hausse les épaules : « Comme tu veux. » Le plan continue, avec un petit goût amer.`, 'n']; }]] });
ev({ id: 'r28_grille', title: 'Avec ton ex', if: () => !!partner(),
  t: (s, c) => { const pt = partner(); return ag(pt, `${pt.first} a découvert que tu revois ${c.n}. Pas une personne au hasard : ton ex. Il est assis dans le noir, ton téléphone à la main.`, `${pt.first} a découvert que tu revois ${c.n}. Pas une personne au hasard : ton ex. Elle est assise dans le noir, ton téléphone à la main.`); },
  c: [['Tout avouer', () => { const pt = partner(); pt.r26cheat = 0; if (chance(.15)) { pt.rel = clamp(pt.rel - 40); return [ag(pt, `${pt.first} reste, mais te pose une condition : tu supprimes ton ex de partout. Ce soir. Devant lui.`, `${pt.first} reste, mais te pose une condition : tu supprimes ton ex de partout. Ce soir. Devant elle.`), 'n']; } pt.type = 'ex'; pt.rel = clamp(pt.rel - 60); fx({ happy: -14 }); return [`« Ton ex. Ton EX. » ${pt.first} part avec ses affaires, et la moitié des tiennes.`, 'b']; }],
    ['Nier en bloc', () => { const pt = partner(); pt.r26cheat = 0; if (chance(.1)) return ['Par miracle, tu t\'en sors. Tu n\'oses plus regarder ton téléphone pendant un an.', 'n']; pt.type = 'ex'; pt.rel = clamp(pt.rel - 70); fx({ happy: -16 }); return [ag(pt, `${pt.first} te montre les messages, un par un, en les lisant à voix haute. Puis il part. Le pire mensonge de ta vie, et le plus mauvais.`, `${pt.first} te montre les messages, un par un, en les lisant à voix haute. Puis elle part. Le pire mensonge de ta vie, et le plus mauvais.`), 'b']; }]] });
