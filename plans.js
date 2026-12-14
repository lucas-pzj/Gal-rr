/* ===== GALÈRE v5.95 — les relations sans prise de tête : coups d'un soir, plans réguliers, plusieurs plans à gérer,
   le plan qui devient sérieux, protection et IST, grossesses surprises, tromperies et galères du lendemain.
   Trash mais jamais explicite : ça coupe toujours avant la scène. Réservé aux adultes (18 ans et plus). ===== */
setTimeout(() => { try { GROUPS.splice(GROUPS.findIndex(g => g[1] === 'lover|spouse') + 1, 0, ['Plans', 'plan']); } catch (e) {} }, 0);
roleLabel = (orig => r => r.type === 'plan' ? (r.reg ? 'Plan régulier' : 'Plan cul') : orig(r))(roleLabel);
const r26Plans = () => S.p.rels.filter(r => r.alive && r.type === 'plan');
const r26Prot = () => yearNow() >= 1920 ? 'Sortir une capote' : 'Faire attention';
const R26_IST = () => yearNow() >= 1985 ? pick(['une chlamydia', 'une gonorrhée', 'un herpès génital', 'des morpions']) : pick(['une chaude-pisse', 'des morpions', 'la vérole']);
function r26Ist(prot) {
  const p = S.p, risk = prot ? .02 : .12;
  if (p.sick || !chance(risk)) return '';
  const n = R26_IST(); p.sick = { name: n, sev: n === 'la vérole' ? 2 : 1, min: 18, cause: 'd\'une infection mal soignée, attrapée un soir d\'insouciance.' };
  p.flags.r26ist = (p.flags.r26ist || 0) + 1; return n;
}
function r26Preg(x, prot) {
  const p = S.p; if (x.gender === p.gender || p.preg || p.age > 50 || x.age > 50) return false;
  if (!chance(prot ? .005 : .05)) return false;
  queue('r26_bebe', { id: x.id }); return true;
}
function r26Cheat(x) { const pt = partner(); if (!pt || pt.open || pt === x) return; pt.r26cheat = (pt.r26cheat || 0) + 1; }
const r26Lieu = () => { const y = yearNow(); return y >= 2012 ? pick(['Tu swipes sur une appli de rencontre jusqu\'à 2 h du matin.', 'Tu sors en soirée, chemise ouverte et parfum en excès.', 'Tu sors en boîte, prêt·e à tout.', 'Vacances au camping : l\'ambiance est chaude, les tentes sont fines.']) : y >= 1960 ? pick(['Tu sors en boîte, prêt·e à tout.', 'Tu sors en soirée, chemise ouverte et parfum en excès.', 'Tu traînes au bar du coin jusqu\'à la fermeture.', 'Vacances au soleil : tout le monde est bronzé et célibataire.']) : y >= 1800 ? pick(['Tu vas au bal, en habits du dimanche.', 'Tu traînes à la taverne jusqu\'à la fermeture.', 'C\'est jour de foire : il y a du monde et du vin.']) : pick(['C\'est la fête du village : il y a du monde et du vin.', 'Tu traînes à la taverne jusqu\'à la fermeture.']); };

/* ---------- Le coup d'un soir ---------- */
ACTIVITIES.push({ id: 'r26_soir', cat: 'amour', ic: 'moon', n: 'Chercher un coup d\'un soir', d: 'Sans lendemain, en théorie', w: 'free', ok: p => p.age >= 18 && !p.prison, why: () => 'Dès 18 ans', run: () => {
  if (lim('r26soir', 4)) return ['Tu as besoin d\'une pause. Ton foie et ton agenda aussi.', 'x'];
  const p = S.p, g = prefG(), lk = (p.st.looks - 50) / 100 + (hid('charm') - 50) / 150 + rnd(-30, 30) / 100;
  if (lk < -.15) return [pick(['Tu passes la soirée à sourire à des gens qui regardent derrière toi. Tu rentres seul·e, avec un kebab.', 'Trois refus, un râteau en public et un videur qui te plaint. Soirée blanche.', 'Ton match de l\'appli t\'a « ghosté » pendant que tu te garais.']), 'n'];
  const o = npc(g, Math.max(18, p.age - 10), p.age + 10); o.age = Math.max(18, o.age);
  say(r26Lieu(), 'n', 'Amour'); queue('r26_nuit', { g: o.gender, first: o.first, last: o.last, age: o.age }); return ['', 'q'];
} });
ev({ id: 'r26_nuit', title: 'La nuit', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => c.g === 'F' ? `Tu rencontres ${c.first}. Ça accroche tout de suite. Une heure plus tard, vous êtes devant la porte de chez elle. Ses yeux disent oui, les tiens aussi.` : `Tu rencontres ${c.first}. Ça accroche tout de suite. Une heure plus tard, vous êtes devant la porte de chez lui. Ses yeux disent oui, les tiens aussi.`,
  c: [[() => r26Prot(), (s, c) => r26Night(c, 1)],
    ['Sans rien, tant pis', (s, c) => r26Night(c, 0)],
    ['Finalement, rentrer chez toi', () => ['Tu fais demi-tour, au dernier moment. Ton lit est froid, mais ta conscience est tranquille.', 'n']]] });
function r26Night(c, prot) {
  const p = S.p; fx({ happy: rnd(6, 14) }); p.flags.r26n = (p.flags.r26n || 0) + 1;
  const x = { id: -1, gender: c.g, first: c.first, last: c.last, age: c.age };
  r26Cheat(x);
  const ist = r26Ist(prot);
  const fun = pick([`Le lendemain, tu te réveilles chez ${c.first}. Son coloc te propose un café, en caleçon, sans te regarder dans les yeux.`, `Au réveil, tu découvres que ${c.first} a trois chats et un perroquet qui répète ton prénom. Fort.`, `Tu pars au petit matin en chaussettes, tes chaussures à la main, pour ne réveiller personne. Tu réveilles tout le monde.`, `Le lendemain, ${c.first} t'appelle par un autre prénom. Tu ne corriges pas. Toi non plus, tu n'étais pas sûr·e du sien.`, `Au réveil, la mère de ${c.first} est dans la cuisine. Elle te sert des tartines sans dire un mot. Le malaise est total.`]);
  queue('r26_lendemain', c);
  if (ist) say(`Quelques jours plus tard, ça gratte. Le médecin est formel : ${ist}. Tu prends ton traitement, et une leçon.`, 'b', 'Santé');
  if (c.g !== p.gender && !prot && chance(.05) && !p.preg) queue('r26_bebe', { first: c.first, last: c.last, g: c.g, age: c.age, one: 1 });
  say(prot ? 'La porte se referme, la lumière s\'éteint. La suite ne regarde que vous.' : 'La porte se referme, la lumière s\'éteint. La suite ne regarde que vous. Tu n\'as rien sorti. Ton toi de demain s\'en souviendra peut-être.', 'g', 'Amour');
  return [fun, 'g'];
}
ev({ id: 'r26_lendemain', title: 'Le lendemain', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => `${c.first} t'envoie un message : « C'était cool. On remet ça ? »`,
  c: [['Le revoir, sans prise de tête', (s, c) => { const r = addRel({ type: 'plan', gender: c.g, first: c.first, last: c.last, age: c.age, rel: rnd(45, 65) }); r.att = rnd(5, 20); r.me = 0; S.p.lovers = (S.p.lovers || 0) + 1; return [`${c.first} devient ton plan. Pas de restau, pas de présentation aux parents. Juste des messages à 23 h.`, 'g']; }],
    ['Laisser en vu', () => ['Tu laisses le message en vu. Coup d\'un soir, c\'était le principe.', 'n']],
    ['Répondre gentiment que c\'était un one shot', () => ['« C\'était génial, mais restons-en là. » Tu reçois un pouce levé. Classe.', 'n']]] });

/* ---------- Les plans réguliers ---------- */
relActions = (orig => r => {
  if (r.type !== 'plan' || !r.alive) return orig(r);
  const p = S.p, L = [];
  L.push({ n: 'Lui envoyer un message à 23 h', d: 'Tu sais très bien ce que ça veut dire', run: () => {
    if (lim('r26v' + r.id, 3)) return [ag(r, `${r.first} a dit « pas ce soir, je suis crevé ». Trois fois.`, `${r.first} a dit « pas ce soir, je suis crevée ». Trois fois.`), 'x'];
    fx({ happy: rnd(4, 10) }); r.rel = clamp(r.rel + rnd(1, 4)); r.reg = 1; r.att = clamp((r.att || 0) + rnd(2, 6)); r.me = clamp((r.me || 0) + rnd(1, 5)); r26Cheat(r);
    const ist = r26Ist(1); if (ist) say(`Ça gratte. Le médecin te diagnostique ${ist}. Tu préviens ${r.first}. Ambiance.`, 'b', 'Santé');
    r26Preg(r, 1);
    if (r26Plans().length >= 2 && chance(.12)) queue('r26_croise');
    return [pick([`Message à 23 h, réponse à 23 h 01. Tu connais le chemin par cœur, maintenant.`, `${r.first} arrive avec une pizza. Vous ne l'avez jamais mangée chaude.`, `Soirée chez ${r.first}. Vous avez vaguement lancé un film. Personne ne sait comment il finit.`]), 'g'];
  } });
  L.push({ n: 'Faire un dépistage ensemble', d: 'Responsable, et un peu gênant', run: () => { if (yearNow() < 1985) return ['Le dépistage n\'existe pas vraiment à ton époque.', 'x']; if (lim('r26dep' + r.id, 1)) return ['Déjà fait cette année.', 'x']; if (p.sick && p.flags.r26ist) { p.sick = null; return [`Le dépistage révèle une infection. Traitement pour vous deux. ${r.first} te tient la main dans la salle d'attente.`, 'n']; } r.rel = clamp(r.rel + 3); return ['Tout est négatif. Vous fêtez ça d\'une façon que la morale réprouve.', 'g']; } });
  L.push({ n: 'Proposer de passer au sérieux', d: 'Restaurant, Saint-Valentin, la totale', run: () => {
    if (lim('r26sr' + r.id, 1)) return ['Tu as déjà posé la question cette année.', 'x'];
    if (chance(.3 + (r.att || 0) / 150)) { const [, line] = amNewLoverPlan(r); return [`${r.first} sourit : « J'attendais que tu le dises. » Vous êtes en couple, officiellement.`, 'big']; }
    r.rel = clamp(r.rel - 10); return [`${r.first} se raidit : « On avait dit pas de prise de tête… » L'ambiance du prochain rendez-vous sera bizarre.`, 'b'];
  } });
  L.push({ n: 'Arrêter les plans', d: 'Fin de l\'histoire sans histoire', run: () => { r.type = 'ex'; r.rel = clamp(r.rel - 10); return [pick([`Tu dis à ${r.first} que c'est fini. Réponse : « ok ». Huit ans de plus et tu aurais eu droit à un émoji.`, `Fin des plans avec ${r.first}. Vous vous croiserez à une soirée dans deux ans, et vous ferez semblant de ne pas vous connaître.`]), 'n']; } });
  return L;
})(relActions);
function amNewLoverPlan(r) {
  const old = partner(); let line = '';
  if (old && old !== r && !old.open) { old.type = 'ex'; old.rel = clamp(old.rel - 40); say(`${old.first} l'apprend par un ami commun.`, 'b', 'Amour'); }
  r.type = 'lover'; r.rel = clamp(r.rel + 15); r.reg = 0; return [r, line];
}

/* ---------- Ce qui arrive avec le temps ---------- */
crimeYear = (orig => () => { orig(); r26Year(); })(crimeYear);
function r26Year() {
  const p = S.p; if (!p || S.dead) return; const P = r26Plans();
  for (const r of P) { r.att = clamp((r.att || 0) + rnd(0, 6)); r.me = clamp((r.me || 0) + rnd(0, 4)); }
  const pt = partner();
  if (pt && pt.r26cheat && chance(Math.min(.5, .12 * pt.r26cheat))) { queue('r26_grille'); return; }
  const fall = P.find(r => r.att >= 55 && !r.asked);
  if (fall && chance(.4)) { fall.asked = 1; queue('r26_amoureux', { id: fall.id }); return; }
  const me = P.find(r => r.me >= 60 && !r.meAsked);
  if (me && chance(.35)) { me.meAsked = 1; queue('r26_toi', { id: me.id }); return; }
  if (P.length >= 2 && chance(.25)) queue('r26_jaloux');
}
ev({ id: 'r26_croise', title: 'Le croisement', keep: true, if: () => r26Plans().length >= 2,
  init: () => { const P = r26Plans(); const a = pick(P), b = pick(P.filter(x => x !== a)); return { a: a.first, b: b.first }; },
  t: (s, c) => `Tu avais oublié que ${c.b} passait ce soir. ${c.a} est déjà chez toi, en peignoir. On sonne à la porte.`,
  c: [['Faire semblant de ne pas être là', (s, c) => { if (chance(.5)) return ['Vous restez immobiles dans le noir, comme dans un film d\'horreur. Les pas s\'éloignent. Ton cœur aussi.', 'n']; return [`${c.b} a vu la lumière. Message furieux : « Je sais que t'es là. » Tu as un plan de moins.`, 'b']; }],
    ['Ouvrir et assumer', (s, c) => { const b = S.p.rels.find(r => r.alive && r.type === 'plan' && r.first === c.b); if (b) { b.type = 'ex'; b.rel = clamp(b.rel - 30); } return [`${c.b} regarde ${c.a} en peignoir, puis toi. « Ok. » Porte claquée. ${c.a} demande si c'est ta sœur. Non.`, 'b']; }],
    ['Dire que c\'est ton coloc', (s, c) => { if (chance(.35)) return ['« Mon coloc. » Ça passe, contre toute attente. Tu es un génie du mal, ou juste très chanceux·se.', 'g']; S.p.rels.filter(r => r.alive && r.type === 'plan' && (r.first === c.a || r.first === c.b)).forEach(r => { r.type = 'ex'; r.rel = clamp(r.rel - 25); }); return ['Personne ne te croit, pas même toi. Tu perds les deux d\'un coup. Record.', 'b']; }]] });
ev({ id: 'r26_jaloux', title: 'Les jaloux', keep: true, if: () => r26Plans().length >= 2,
  init: () => ({ a: pick(r26Plans()).first }),
  t: (s, c) => `${c.a} a vu une notification sur ton téléphone. « C'est qui, ce message à 23 h ? » On avait dit pas d'exclusivité. Mais ${c.a} fait quand même la tête.`,
  c: [['Rappeler les règles du jeu', (s, c) => { if (chance(.55)) return [`${c.a} hausse les épaules : « T'as raison. » La vie continue, en mode libre.`, 'n']; const r = S.p.rels.find(x => x.alive && x.type === 'plan' && x.first === c.a); if (r) { r.type = 'ex'; r.rel = clamp(r.rel - 20); } return [`${c.a} décide que les règles ne lui conviennent plus. Fin du plan.`, 'b']; }],
    ['Tout arrêter avec les autres', (s, c) => { r26Plans().filter(r => r.first !== c.a).forEach(r => { r.type = 'ex'; }); const r = S.p.rels.find(x => x.alive && x.type === 'plan' && x.first === c.a); if (r) r.att = clamp((r.att || 0) + 20); return [`Tu coupes tout avec les autres pour ${c.a}. Ça ressemble dangereusement à des sentiments.`, 'n']; }]] });
ev({ id: 'r26_amoureux', title: 'Des sentiments', keep: true, if: s => s.p.rels.some(r => r.alive && r.type === 'plan'),
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id); return r ? ag(r, `${r.first} t'arrête au moment où tu remets ta veste : « Je crois que je suis en train de tomber amoureux. Et toi ? »`, `${r.first} t'arrête au moment où tu remets ta veste : « Je crois que je suis en train de tomber amoureuse. Et toi ? »`) : 'Quelqu\'un a des sentiments.'; },
  c: [['Moi aussi', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (!r) return ['…', 'n']; const [, line] = amNewLoverPlan(r); fx({ happy: 15 }); return [`Vous restez debout dans l'entrée, comme deux idiots. Vous êtes en couple.`, 'big']; }],
    ['Je ne ressens pas la même chose', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) { r.type = 'ex'; r.rel = clamp(r.rel - 15); } fx({ happy: -4 }); return ['Tu dis la vérité, avec douceur. Ça fait mal quand même. Fin du plan.', 'n']; }],
    ['Changer de sujet', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel - 10); return ['« Tu as vu le match hier ? » Le silence qui suit est le plus long de ta vie.', 'b']; }]] });
ev({ id: 'r26_toi', title: 'Oups', keep: true, if: s => s.p.rels.some(r => r.alive && r.type === 'plan'),
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id); return r ? `Tu te surprends à attendre les messages de ${r.first}, à regarder ses stories, à sourire tout seul·e. Le problème : c'était censé être juste un plan.` : 'Tu as des sentiments.'; },
  c: [['Lui dire', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (!r) return ['…', 'n']; if (chance(.3 + (r.att || 0) / 150)) { const [, line] = amNewLoverPlan(r); fx({ happy: 15 }); return [`${r.first} rougit : « Moi aussi, depuis des mois. » Vous êtes en couple.`, 'big']; } r.type = 'ex'; fx({ happy: -12 }); return [ag(r, `${r.first} est gêné. « Je préfère qu'on arrête, alors. » Aïe.`, `${r.first} est gênée. « Je préfère qu'on arrête, alors. » Aïe.`), 'b']; }],
    ['Garder ça pour toi', () => { fx({ happy: -5 }); return ['Tu ne dis rien. Tu continues comme avant. Tu fais semblant que ça te va.', 'n']; }]] });

/* ---------- Les conséquences ---------- */
ev({ id: 'r26_grille', title: 'Grillé·e', keep: true, if: () => !!partner(),
  t: () => { const pt = partner(); return `${pt.first} a trouvé un message sur ton téléphone. Puis un deuxième. ${ag(pt, 'Il', 'Elle')} t'attend dans le salon, ton téléphone posé sur la table.`; },
  c: [['Tout avouer', () => { const pt = partner(); pt.r26cheat = 0; if (chance(.3)) { pt.rel = clamp(pt.rel - 30); return [`${pt.first} pleure, crie, puis te demande pourquoi. Vous parlez jusqu'à l'aube. ${ag(pt, 'Il', 'Elle')} reste, mais quelque chose est cassé.`, 'n']; } pt.type = 'ex'; pt.rel = clamp(pt.rel - 50); fx({ happy: -12 }); return [`${pt.first} fait sa valise en silence. Tes affaires sont sur le palier le lendemain.`, 'b']; }],
    ['Tout nier en bloc', () => { const pt = partner(); pt.r26cheat = 0; if (chance(.25)) { pt.rel = clamp(pt.rel - 10); return ['« C\'est un collègue, c\'est pour le boulot. » Par miracle, ça passe. Tu changes de code de téléphone le soir même.', 'n']; } pt.type = 'ex'; pt.rel = clamp(pt.rel - 60); fx({ happy: -14 }); return [`${pt.first} te montre des captures d'écran. Tu continues de nier. ${ag(pt, 'Il', 'Elle')} part, et raconte tout à tes amis.`, 'b']; }]] });
ev({ id: 'r26_bebe', title: 'Le test', keep: true, if: s => s.p.age >= 18,
  t: (s, c) => { const r = c.id ? s.p.rels.find(x => x.id === c.id) : null, n = r ? r.first : c.first; return S.p.gender === 'F' ? `Ton retard de règles n'est pas un retard. Le test est positif. Le père, c'est ${n}, ${r ? 'ton plan' : 'ton coup d\'un soir'}.` : `${n}, ${r ? 'ton plan' : 'ton coup d\'un soir'}, t'appelle : « Il faut qu'on parle. Je suis enceinte. »`; },
  c: [['Garder l\'enfant et l\'élever ensemble', (s, c) => { let r = c.id ? s.p.rels.find(x => x.id === c.id) : null; if (!r) r = addRel({ type: 'friend', gender: c.g, first: c.first, last: c.last, age: c.age, rel: 50 }); if (r.type === 'plan') r.type = 'friend'; startPreg(r); fx({ happy: 4 }); return ['Vous décidez de garder l\'enfant, sans être en couple. Ça va être sportif, mais vous ferez équipe.', 'n']; }],
    [s => S.p.gender === 'F' ? 'Ne pas poursuivre la grossesse' : 'Respecter sa décision', (s, c) => { if (S.p.gender === 'F' && yearNow() < 1975) { fx({ happy: -10, health: -10 }); return ['À ton époque, c\'est illégal et dangereux. Tu trouves une solution clandestine, et tu en gardes un souvenir douloureux.', 'b']; } if (S.p.gender === 'M' && chance(.5)) { let r = c.id ? s.p.rels.find(x => x.id === c.id) : null; if (!r) r = addRel({ type: 'friend', gender: c.g, first: c.first, last: c.last, age: c.age, rel: 45 }); startPreg(r); return [`${c.first || r.first} décide de garder l'enfant. Tu seras père, que tu sois prêt ou non.`, 'n']; } fx({ happy: -5 }); return ['C\'est une décision difficile, prise sereinement. La vie continue, un peu différemment.', 'n']; }]] });
