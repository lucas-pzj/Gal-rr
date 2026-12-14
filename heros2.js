/* ===== GALÈRE v5.99 — super-héros, suite : sept nouveaux pouvoirs, de nouvelles missions, et les dynasties.
   Tes enfants peuvent hériter d'un pouvoir (une fois sur deux, pas forcément le même), tu peux jouer l'enfant d'un héros
   ou d'un vilain : ennemis du parent, pression du nom, statue, et reprendre le nom de code (« Brasier II »). ===== */
Object.assign(R29_POW, { teleport: 'Téléportation', temps: 'Contrôle du temps', animaux: 'Contrôle des animaux', plantes: 'Contrôle des plantes', laser: 'Vision laser', rayonsx: 'Vision à rayons X', elast: 'Élasticité' });
Object.assign(R29_DISC, {
  teleport: 'En plein cours de maths, tu as très envie d\'être ailleurs. Une seconde plus tard, tu es dans ton lit. Tu te téléportes.',
  temps: 'Tu fais tomber un verre. Il s\'arrête en plein vol. Autour de toi, tout s\'est figé. Tu contrôles le temps.',
  animaux: 'Les pigeons de la place te suivent en formation, et le chien du voisin t\'obéit au doigt et à l\'œil. Tu contrôles les animaux.',
  plantes: 'Le ficus du salon pousse de trois mètres quand tu t\'énerves. Ta mère pense que c\'est l\'engrais. Tu contrôles les plantes.',
  laser: 'Tu fixes ton devoir de maths avec haine. Il prend feu. Tes yeux lancent des rayons laser.',
  rayonsx: 'Tu vois à travers les murs, les portes et les sacs. Et le squelette de ton prof de sport. Tu as la vision à rayons X.',
  elast: 'Tu attrapes la télécommande à l\'autre bout du salon sans te lever. Ton bras mesure quatre mètres. Tu es élastique.'
});
Object.assign(R29_ALIAS, { teleport: ['Blink', 'Ailleurs', 'Quantum'], temps: ['Chronos', 'Sablier', 'Pendule'], animaux: ['Meute', 'Totem', 'Bestiaire'], plantes: ['Liane', 'Sève', 'Ronce'], laser: ['Iris', 'Prisme', 'Rayon'], rayonsx: ['Radar', 'Lynx', 'Scanner'], elast: ['Caoutchouc', 'Ressort', 'Élastique'] });

/* ---------- Nouvelles missions ---------- */
R29_PAT.push(
  { t: 'Un train de banlieue a perdu ses freins. Il fonce vers le terminus, avec deux cents passagers à bord qui filment par la fenêtre.', c: [
    ['Te mettre devant le train', .45, 'Tu plantes tes pieds sur les rails. Le train s\'arrête à un mètre du butoir. Les passagers descendent en t\'applaudissant, puis se plaignent du retard.', 'Le train s\'arrête, mais tu atterris dans un champ de betteraves. Tu reprends tes esprits trois heures plus tard.'],
    ['Courir à la cabine et freiner', .6, 'Tu sautes dans la cabine et tu tires sur tout ce qui ressemble à un frein. Ça marche. Le conducteur te serre dans ses bras.', 'Tu tires sur le mauvais levier : le train accélère. Tu finis par trouver le bon, au dernier moment. Plus personne ne veut prendre ce train.']] },
  { t: 'Une manifestation dégénère. Des casseurs d\'un côté, des policiers énervés de l\'autre, et des familles coincées au milieu.', c: [
    ['T\'interposer au milieu', .5, 'Tu te poses au milieu, les bras écartés. Tout le monde s\'arrête, surpris. Les familles s\'en vont. Les deux camps te détestent, ce qui veut dire que tu as bien fait.', 'Tu reçois des pavés d\'un côté et du gaz lacrymogène de l\'autre. Tu rentres chez toi en pleurant, à cause du gaz.'],
    ['Évacuer les familles discrètement', .75, 'Tu fais sortir tout le monde par une ruelle. Personne ne t\'a vu. C\'est le meilleur sauvetage de ta vie, et personne ne le saura.', 'Les familles paniquent en voyant ton masque. On te prend pour un casseur.']] },
  { t: 'Un savant fou a lâché des fourmis géantes dans le métro. Elles mesurent la taille d\'un caniche, et elles ont faim.', c: [
    ['Les combattre une par une', .5, 'Deux heures de combat dans les couloirs. Les fourmis sont neutralisées. La station rouvre le lendemain, avec un léger parfum d\'insecticide.', 'Il y en a trop. Tu ressors par une bouche d\'aération, avec des fourmis dans le costume.'],
    ['Trouver le savant fou', .55, 'Tu retrouves le savant dans son labo. Il te supplie de ne pas faire de mal à ses « bébés ». Les fourmis sont confiées à un zoo très inquiet.', 'Le savant fou t\'attendait. Il lâche une deuxième boîte. Des scarabées, cette fois.']] },
  { t: 'Un pont suspendu se fissure en pleine heure de pointe. Des centaines de voitures sont coincées dessus.', c: [
    ['Retenir le pont', .45, 'Tu retiens le pont pendant que les voitures évacuent. Tes bras tremblent, mais tu tiens. Le lendemain, tu ne peux plus soulever ta tasse de café.', 'Le pont tient, mais tu lâches juste après la dernière voiture. Tu tombes dans le fleuve. Tu ressors à six kilomètres de là, à côté d\'un pêcheur ravi.'],
    ['Guider l\'évacuation', .7, 'Tu fais reculer les voitures dans le calme. Le pont s\'effondre, vide. Pas un blessé. Un miracle, disent les journaux.', 'Un embouteillage monstre se forme. Il y a des klaxons et des insultes, mais tout le monde s\'en sort.']] }
);
R29_MEF.push(
  { t: 'Le gala de charité du préfet. Des bijoux, des millionnaires, et un buffet de petits fours.', c: [
    ['Débarquer en pleine soirée', .5, 'Tu entres par la verrière. Les millionnaires vident leurs poches sans discuter. Tu repars aussi avec les petits fours.', 'Un héros était invité au gala. Il est en smoking, et il est très énervé que tu gâches sa soirée.'],
    ['Te faire passer pour un serveur', .6, 'Tu passes entre les invités avec un plateau, et tu repars avec trois colliers et une montre en or. Personne ne regarde jamais les serveurs.', 'Le maître d\'hôtel te repère : tu tiens le plateau de la mauvaise main. Tu t\'enfuis par les cuisines.']] },
  { t: 'Tu as une idée géniale : pirater tous les écrans de la ville pour diffuser ton message. Et ta liste d\'exigences.', c: [
    ['Diffuser ton manifeste', .55, 'Ton visage masqué apparaît sur tous les écrans de la ville. Ton discours fait trembler les puissants. La ville paie pour que tu te taises.', 'Ton micro était mal branché. Toute la ville te voit parler, sans le son, pendant dix minutes.'],
    ['Juste faire peur', .6, 'Ton rire diabolique sur tous les écrans. Panique générale. Le maire signe le chèque en tremblant.', 'Les gens pensent que c\'est une pub. Une marque de chips te contacte pour un partenariat.']] },
  { t: 'Un rival, « Le Baron », veut ton territoire. Ses hommes ont tagué ton repaire.', c: [
    ['Lui déclarer la guerre', .5, 'La guerre des gangs dure une semaine. Le Baron quitte la ville. Son territoire est à toi.', 'Le Baron est plus fort que prévu. Tu dois déménager ton repaire. Dans un garage.'],
    ['Lui proposer une association', .55, 'Vous vous partagez la ville comme un gâteau. Les affaires reprennent, en toute « amitié ».', 'Il accepte, puis il te double dès la première semaine. Il fallait s\'y attendre.']] }
);

/* ---------- Héritage du pouvoir ---------- */
birth = (orig => function () {
  const before = new Set(S.p.rels.map(r => r.id)); const res = orig.apply(this, arguments);
  const h = S.p && S.p.hero; if (h) S.p.rels.filter(r => r.type === 'kid' && !before.has(r.id)).forEach(k => r30KidPow(k, h));
  return res;
})(birth);
function r30KidPow(k, h) { if (k.pow !== undefined) return; k.pow = chance(.5) ? (chance(.4) ? pick(h.pw) : pick(Object.keys(R29_POW))) : ''; }
continueAs = (orig => function (kid) {
  const old = S.p, h = old && old.hero;
  if (h && kid.pow === undefined) r30KidPow(kid, h);
  const res = orig.apply(this, arguments);
  if (h) { S.p.parHero = { alias: h.alias || '', side: h.side, ren: h.ren, g: old.gender, n: old.first }; if (kid.pow) S.p.flags.r30pow = kid.pow; }
  return res;
})(continueAs);
r29Year = (orig => () => {
  const p = S.p; if (!p || S.dead) return orig();
  if (!p.hero && p.flags.r30pow && p.age >= 11 && p.age <= 17 && (chance(.35) || p.age === 17)) { say(p.parHero && p.parHero.g === 'F' ? 'Le sang ne ment pas : comme ta mère, tu as un pouvoir.' : 'Le sang ne ment pas : comme ton père, tu as un pouvoir.', 'big', 'Pouvoirs'); queue('r29_eveil', { k: p.flags.r30pow }); p.flags.r30pow = ''; return; }
  orig();
  if (p.parHero && p.parHero.alias && p.age >= 8 && !p.prison && chance(.12)) queue(pick(['r30_cible', 'r30_pression', 'r30_statue']));
  if (p.hero && (p.hero.side === 'hero' || p.hero.side === 'vilain')) {
    const K = p.rels.filter(r => r.alive && r.type === 'kid');
    const kp = K.find(r => r.pow && !r.powShown && r.age >= 12 && r.age <= 16);
    if (kp && chance(.5)) { kp.powShown = 1; queue('r30_kidpow', { id: kp.id }); }
    else if (K.some(r => r.age >= 4 && r.age <= 16) && chance(.15)) queue('r30_absent', { id: pick(K.filter(r => r.age >= 4 && r.age <= 16)).id });
  }
})(r29Year);

/* ---------- Côté parent ---------- */
ev({ id: 'r30_kidpow', title: 'Tel parent…', keep: true, if: s => !!s.p.hero,
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id); return r ? `${r.first} vient de faire une démonstration involontaire de son pouvoir au dîner. La cuisine ne s'en remettra pas. Ton enfant a hérité du don.` : 'Bon.'; },
  c: [['L\'entraîner toi-même', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + 15); fx({ happy: 8 }); return [`Tu emmènes ${r.first} sur les toits, la nuit, pour lui apprendre. Vous vous comprenez enfin.`, 'big']; }],
    ['Lui faire jurer le secret', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel + 3); return [`${r.first} jure de ne rien dire. Le lendemain, la moitié de sa classe est au courant.`, 'n']; }],
    ['Lui interdire de s\'en servir', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (!r) return ['Bon.', 'n']; r.rel = clamp(r.rel - 15); return [`« Tu fais bien ce que tu veux, toi ! » crie ${r.first} en claquant la porte. La porte traverse le mur.`, 'b']; }]] });
ev({ id: 'r30_absent', title: 'Le parent absent', keep: true, if: s => !!s.p.hero,
  t: (s, c) => { const r = s.p.rels.find(x => x.id === c.id); return r ? `Tu as encore raté le spectacle de fin d'année de ${r.first}. Il y avait un pont qui s'effondrait. ${r.first} a joué un arbre, et tu n'étais pas là.` : 'Bon.'; },
  c: [['Te faire pardonner avec un tour de vol', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (!r) return ['Bon.', 'n']; if (chance(.6)) { r.rel = clamp(r.rel + 8); return [`Tu emmènes ${r.first} voir la ville d'en haut, de nuit. Pendant dix minutes, tu es le meilleur parent du monde.`, 'g']; } r.rel = clamp(r.rel - 8); return [`« Je m'en fiche, de ton super-truc. Je voulais que tu sois là. » Ça fait plus mal qu'un coup de ta némésis.`, 'b']; }],
    ['Promettre d\'être là la prochaine fois', (s, c) => { const r = s.p.rels.find(x => x.id === c.id); if (r) r.rel = clamp(r.rel - 3); return ['Tu promets. Vous savez tous les deux ce que valent tes promesses.', 'n']; }]] });

/* ---------- Côté enfant de héros ---------- */
ev({ id: 'r30_cible', title: 'Les ennemis de famille', keep: true, if: s => !!(s.p.parHero && s.p.parHero.alias),
  t: s => { const ph = s.p.parHero; return ph.side === 'vilain' ? (ph.g === 'F' ? `Un ancien héros te reconnaît dans la rue. « Tu as les yeux de ${ph.alias}. Ta mère a détruit ma vie. »` : `Un ancien héros te reconnaît dans la rue. « Tu as les yeux de ${ph.alias}. Ton père a détruit ma vie. »`) : (ph.g === 'F' ? `Un vieux vilain sorti de prison te retrouve. « Tu es l'enfant de ${ph.alias}. Ta mère m'a envoyé au trou pendant vingt ans. »` : `Un vieux vilain sorti de prison te retrouve. « Tu es l'enfant de ${ph.alias}. Ton père m'a envoyé au trou pendant vingt ans. »`); },
  c: [[s => s.p.hero ? 'L\'affronter avec tes pouvoirs' : 'L\'affronter', s => { const h = s.p.hero; if (chance(h ? .55 + h.lvl / 250 : .3)) { if (h) h.ren = clamp(h.ren + 5); fx({ happy: 6 }); return ['Le combat est court. Il repart en boitant, en marmonnant que « les jeunes n\'ont plus de respect ».', 'g']; } fx({ health: -15, happy: -5 }); return ['Il est vieux, mais il est coriace. Tu finis la journée aux urgences, et lui en garde à vue.', 'b']; }],
    ['Lui parler', () => { if (chance(.5)) { fx({ happy: 4 }); return ['Vous parlez longtemps, sur un banc. Il te raconte une version de ton parent que tu ne connaissais pas. Il repart apaisé.', 'n']; } fx({ happy: -6 }); return ['Il ne veut rien entendre. Il te crache aux pieds et s\'en va. Tu as hérité des ennemis, en plus du reste.', 'b']; }],
    ['Fuir', () => { fx({ happy: -3 }); return ['Tu prends tes jambes à ton cou. Tu te retournes pendant des semaines dans la rue.', 'n']; }]] });
ev({ id: 'r30_pression', title: 'Le poids du nom', keep: true, if: s => !!(s.p.parHero && s.p.parHero.alias),
  t: s => { const ph = s.p.parHero; return ph.side === 'vilain' ? `Partout où tu vas, on te regarde de travers : tu es l'enfant de ${ph.alias}, le monstre des journaux. Un professeur t'a même demandé de t'asseoir près de la porte.` : `Partout où tu vas, on te compare à ${ph.alias}. « Tu ne voles pas encore ? » « Tu sauves qui, toi ? » Tu as juste envie de manger tes céréales tranquille.`; },
  c: [['Assumer ton héritage', s => { fx({ happy: 3 }); if (s.p.hero) s.p.hero.ren = clamp(s.p.hero.ren + 4); return [G('Tu lèves la tête. Tu es fier de ton nom, avec ses gloires et ses casseroles. Ça fait taire tout le monde.', 'Tu lèves la tête. Tu es fière de ton nom, avec ses gloires et ses casseroles. Ça fait taire tout le monde.'), 'g']; }],
    ['Te faire un prénom à toi', () => { fx({ happy: 5 }); S.p.st.smarts = clamp(S.p.st.smarts + 2); return ['Tu décides d\'exister autrement. Ton parent avait des pouvoirs ; toi, tu auras une vie à toi.', 'g']; }],
    ['Craquer', () => { fx({ happy: -8 }); return ['Tu craques, un soir, en hurlant que tu n\'as rien demandé. Les vitres tiennent bon. Pour cette fois.', 'b']; }]] });
ev({ id: 'r30_statue', title: 'La statue', keep: true, if: s => !!(s.p.parHero && s.p.parHero.alias && s.p.parHero.side !== 'vilain'),
  t: s => `La ville inaugure une statue de ${s.p.parHero.alias} sur la grand-place. Le maire te demande de faire un discours devant la foule.`,
  c: [['Faire un beau discours', () => { if (chance(.65)) { fx({ happy: 8 }); return ['Tu parles du parent derrière le masque : les crêpes du dimanche, les blagues nulles, les absences aussi. La foule pleure. Toi aussi.', 'big']; } fx({ happy: -3 }); return ['Le micro grésille, tu perds tes fiches, tu bafouilles. Un pigeon se pose sur la statue pendant la minute de silence.', 'n']; }],
    ['Refuser d\'y aller', () => ['Tu restes chez toi. Tu regardes l\'inauguration à la télé, en mangeant des chips, avec un pincement au cœur.', 'n']]] });

/* ---------- Reprendre le nom de code ---------- */
EV.r29_alias.c.splice(3, 0, [s => s.p.parHero && s.p.parHero.g === 'F' ? `Reprendre le nom de ta mère : ${s.p.parHero.alias} II` : `Reprendre le nom de ton père : ${(s.p.parHero || {}).alias} II`, s => { const h = s.p.hero, ph = s.p.parHero; h.alias = `${ph.alias} II`; h.ren += 10 + Math.round(ph.ren / 4); return [`${h.alias} entre en scène. Les anciens fans de ${ph.alias} pleurent d'émotion. Les anciens ennemis aussi, mais pas pour les mêmes raisons.`, 'big']; }, s => !!(s.p.parHero && s.p.parHero.alias)]);
