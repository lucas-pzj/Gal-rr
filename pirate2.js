/* ===== GALÈRE v6.26 — Les Caraïbes en profondeur.
   Un équipage avec des noms (second, canonnier, chirurgien…), des batailles navales en plusieurs tours, des îles à explorer,
   ta réputation, ta prime et ton pavillon, des missions et un grand final pour chaque voie, de nouvelles légendes,
   ton propre repaire sur une île, et cinq factions (Frères de la Côte, Compagnie des Îles du Vent, Amirauté, Confrérie du Rhum,
   Cercle des Brumes). ===== */

const r53Ok = () => r52U() && !!(S.p && S.p.pir);
function r53I() { const a = S.p.pir; if (!a.eq) a.eq = []; if (a.iles == null) a.iles = 0; if (a.flag == null) a.flag = ''; if (!a.fac) a.fac = a.fac || ''; return a; }
const r53Prime = () => { const a = S.p.pir; return a.wanted > 0 ? EM(Math.round(a.wanted * 500 * (1 + (a.rep || 0) / 50))) : 0; };
const r53ShipLvl = () => { const a = S.p.pir; return a.path === 'marine' ? Math.min(4, a.rk + 1) : Math.max(0, a.ship); };

/* ---------- L'équipage ---------- */
const R53_ROLES = {
  second: { n: ['Second', 'Seconde'], d: 'Tient l\'équipage quand tu n\'es pas là' },
  canon: { n: ['Maître canonnier', 'Maîtresse canonnière'], d: 'Les canons tirent plus juste' },
  chir: { n: ['Chirurgien de bord', 'Chirurgienne de bord'], d: 'Recoud les blessés, et toi' },
  vigie: { n: ['Vigie', 'Vigie'], d: 'Voit tout venir de loin' },
  coq: { n: ['Cuisinier de bord', 'Cuisinière de bord'], d: 'Personne ne meurt du scorbut' },
  qm: { n: ['Quartier-maître', 'Quartier-maîtresse'], d: 'Partage le butin et calme les colères' }
};
const R53_NICK = ['Bras-de-Fer', 'Trois-Dents', 'Rhum-Sec', 'Patte-Folle', 'Sans-Souci', 'Belle-Gueule', 'Deux-Doigts', 'Coup-de-Vent', 'Œil-de-Lynx', 'Grain-de-Sel', 'Tête-de-Mule', 'Cœur-de-Pierre', 'Mille-Sabords', 'Brise-Lame'];
const r53Has = r => { const a = S.p && S.p.pir; return a && a.eq ? a.eq.find(m => m.r === r) : null; };
const r53RN = m => m.g === 'F' ? R53_ROLES[m.r].n[1] : R53_ROLES[m.r].n[0];
const r53Mg = (m, h, f) => m.g === 'F' ? f : h;
function r53NewMember(r) {
  const nat = pick(['fr', 'en', 'es', 'nl']), g = chance(.3) ? 'F' : 'M';
  return { r, g, name: `${pick(R52_NAMES[nat][g === 'F' ? 'f' : 'm'])} « ${pick(R53_NICK)} »`, loy: rnd(40, 70), y: yearNow() };
}
const R53_EQLINE = {
  second: ['%s a tenu la barre pendant toute une tempête pendant que tu dormais. Tu ne t\'es rendu compte de rien.', '%s connaît le prénom de chaque matelot. Et leurs dettes de jeu.'],
  canon: ['%s a touché une mouette en plein vol avec un boulet. Personne ne sait si c\'était exprès.', '%s dort à côté de ses canons et leur parle. Ils ont tous un prénom.'],
  chir: ['%s a recousu un matelot avec du fil à voile et une aiguille de cordonnier. Il va très bien.', '%s a coupé une jambe, l\'a remplacée par un pied de table, et le matelot danse déjà la gigue.'],
  vigie: ['%s a vu une île que personne d\'autre ne voyait. Elle existait.', '%s passe tellement de temps en haut du mât qu\'on lui monte ses repas avec une corde.'],
  coq: ['%s a inventé une soupe au citron, au rhum et à la tortue. Tout l\'équipage en redemande.', '%s a cuisiné le perroquet du bosco. Le bosco ne lui parle plus.'],
  qm: ['%s a réglé une dispute entre deux matelots avec un jeu de dés. Tout le monde a perdu, donc tout le monde est content.', '%s tient les comptes du navire au centime près. C\'est la personne la plus crainte à bord.']
};
ACTIVITIES.push({ id: 'r53_eq', cat: 'pirate', ic: 'users', n: () => 'Ton équipage', d: () => { const a = S.p.pir; return a && a.eq && a.eq.length ? `${a.eq.length} officiers · loyauté ${a.crew}/100` : 'Personne pour l\'instant'; }, w: 'free', ok: p => !!(p.pir && p.pir.path && p.age >= 16), why: () => 'Choisis d\'abord une voie', menu: () => r53EqMenu() });
function r53EqMenu() {
  const a = r53I(), L = [];
  for (const m of a.eq) L.push({ n: m.name, d: `${r53RN(m)} · loyauté ${m.loy}/100`, menu: () => [
    { n: 'Boire un verre ensemble', d: 'La loyauté, ça s\'arrose', run: () => { if (lim('r53drink', 3)) return ['Tes officiers ont besoin de leur foie. Pause.', 'x']; m.loy = clamp(m.loy + rnd(5, 12)); fx({ happy: 3, money: -EM(30) }); return [pick([`${m.name} te raconte sa première tempête. Puis sa deuxième. À la troisième, vous chantez.`, `Avec ${m.name}, vous videz une bouteille de rhum en refaisant le monde. Le monde reste pareil, mais vous êtes amis.`]), 'g']; } },
    { n: 'Lui verser une prime', d: fmt(EM(300)), run: () => { if (S.p.money < EM(300)) return ['Tu n\'as pas de quoi.', 'x']; fx({ money: -EM(300) }); m.loy = clamp(m.loy + 15); return [`${m.name} mord la pièce pour vérifier qu'elle est vraie. Elle l'est. Tu as gagné un ami.`, 'g']; } },
    { n: 'Le débarquer', d: 'Au prochain port', run: () => { a.eq = a.eq.filter(x => x !== m); a.crew = clamp(a.crew - 4); return [`Tu débarques ${m.name} au prochain port. Le reste de l'équipage te regarde en silence. Ils se demandent qui sera le prochain.`, 'n']; } }
  ] });
  const free = Object.keys(R53_ROLES).filter(r => !r53Has(r));
  if (free.length) L.push({ n: 'Recruter un officier', d: 'À la taverne du port', menu: () => free.map(r => ({ n: R53_ROLES[r].n[0], d: `${R53_ROLES[r].d} · ${fmt(EM(400))}`, run: () => {
    if (lim('r53rec', 2)) return ['Les bons marins sont déjà tous embauchés cette année. Il ne reste que des ivrognes. Enfin, encore plus que d\'habitude.', 'x'];
    if (S.p.money < EM(400)) return [`Il te faut ${fmt(EM(400))} pour l'avance sur sa part.`, 'x'];
    fx({ money: -EM(400) }); const m = r53NewMember(r); a.eq.push(m);
    return [pick([`Tu recrutes ${m.name} au fond d'une taverne. Ses références : « J'ai survécu. » C'est suffisant.`, `${m.name} signe les articles avec une croix, puis te serre la main à te briser les doigts. Bienvenue à bord.`, `${m.name} accepte de te suivre, à condition d'avoir sa propre ration de rhum. Marché conclu.`]), 'g'];
  } })) });
  return L;
}
function r53EqYear() {
  const a = r53I(); if (!a.eq.length) return;
  for (const m of a.eq) m.loy = clamp(m.loy - rnd(0, 4) + (r53Has('second') && m.r !== 'second' ? 2 : 0));
  if (r53Has('second')) a.crew = clamp(a.crew + 2);
  if (r53Has('coq')) fx({ happy: 1 });
  if (chance(.2)) { const m = pick(a.eq); say(pick(R53_EQLINE[m.r]).replace(/%s/g, m.name), 'n', r53RN(m)); }
  const traitre = a.eq.find(m => m.loy < 20);
  if (traitre && chance(.3)) queue('r53_trahison', { name: traitre.name });
}
ev({ id: 'r53_trahison', title: 'La trahison', if: s => r53Ok(),
  t: (s, c) => `Une nuit, tu surprends ${c.name} en train de parler à voix basse avec un officier du gouverneur. Il est question de ta tête, et d'une jolie somme.`,
  c: [['Le confronter', (s, c) => { const a = S.p.pir, m = a.eq.find(x => x.name === c.name); if (chance(.55 + S.p.st.health / 400)) { a.eq = a.eq.filter(x => x !== m); a.crew = clamp(a.crew + 6); return [`Tu sors ton sabre. ${c.name} pâlit, avoue tout et saute par-dessus bord. L'équipage t'acclame. On ne trahit pas ${G('ce capitaine', 'cette capitaine')}.`, 'big']; } a.eq = a.eq.filter(x => x !== m); fx({ health: -rnd(10, 22), money: -Math.min(S.p.money, EM(1500)) }); return [`${c.name} est plus rapide. Un coup de crosse, et tu te réveilles sur le pont, sans ta bourse. Le traître a filé dans la chaloupe.`, 'b']; }],
    ['Lui offrir plus que le gouverneur', (s, c) => { const a = S.p.pir, m = a.eq.find(x => x.name === c.name), g = EM(1200); if (S.p.money < g) return ['Tu n\'as pas de quoi surenchérir. Il va falloir trouver autre chose.', 'b']; fx({ money: -g }); if (m) m.loy = 60; return [`Tu lui glisses ${fmt(g)}. ${c.name} sourit : « Le gouverneur, il n'a jamais su négocier. » Il reste. Pour l'instant.`, 'n']; }],
    ['Le livrer toi-même au gouverneur', (s, c) => { const a = S.p.pir; a.eq = a.eq.filter(x => x.name !== c.name); fx({ money: EM(800) }); a.crew = clamp(a.crew - 5); return ['Tu doubles le traître : c\'est lui que tu livres, avec une prime pour toi. L\'équipage trouve ça malin. Et un peu effrayant.', 'n']; }]] });

/* ---------- Batailles navales ---------- */
const R53_FOE = {
  marchand: { n: 'un navire marchand', h: 40, atk: 7, loot: [800, 2500] },
  galion: { n: 'un galion espagnol', h: 150, atk: 18, loot: [4000, 12000] },
  pirate: { n: 'un sloop pirate', h: 60, atk: 15, loot: [1200, 3500] },
  fregate: { n: 'une frégate de guerre', h: 140, atk: 22, loot: [2000, 5000] },
  chasseur: { n: 'le navire d\'un chasseur de primes', h: 80, atk: 18, loot: [1500, 4000] },
  ennemi: { n: 'un navire ennemi', h: 70, atk: 15, loot: [1500, 4500] }
};
function r53Battle(foe, intro) {
  const sl = r53ShipLvl(), mh = 40 + sl * 25, F = R53_FOE[foe];
  queue('r53_bat', { foe, fh: F.h, fmax: F.h, mh, mmax: mh, r: 1, wind: 0, last: intro || `Voile à l'horizon : ${F.n}. Les canons sont chargés. Tout le monde te regarde.` });
  return ['', 'q'];
}
const r53Atk = c => 8 + r53ShipLvl() * 4 + S.p.pir.rk * 2 + (r53Has('canon') ? 5 : 0) + (c.wind ? 6 : 0);
function r53Hit(c, mult) { const F = R53_FOE[c.foe]; let d = Math.round(F.atk * (0.4 + Math.random() * 0.6) * mult); if (r53Has('chir')) d = Math.round(d * .8); c.mh = Math.max(0, c.mh - d); return d; }
function r53Next(c) {
  if (c.fh <= 0) return r53Win(c, 'coule');
  if (c.mh <= 0) return r53Lose(c);
  if (c.r >= 6) return [pick(['La nuit tombe. Les deux navires, troués comme des passoires, s\'éloignent chacun de leur côté. Match nul, et beaucoup de réparations.', 'Le vent tombe complètement. Les deux équipages se regardent, immobiles, à portée de canon, pendant deux jours. Puis tout le monde rentre.']), 'n'];
  c.r++; queue('r53_bat', c); return ['', 'q'];
}
function r53Win(c, how) {
  const a = S.p.pir, F = R53_FOE[c.foe]; let g = EM(rnd(F.loot[0], F.loot[1]) * (1 + a.rk / 3));
  if (how === 'coule') g = Math.round(g * .4);
  if (a.path === 'corsaire') g = Math.round(g * .5);
  fx({ money: g, happy: 10 }); a.rep = clamp((a.rep || 0) + (c.foe === 'galion' || c.foe === 'fregate' ? 8 : 4)); a.crew = clamp(a.crew + 6);
  if (a.path === 'pirate' && c.foe !== 'pirate' && c.foe !== 'chasseur') a.wanted++;
  if (a.path) r52Gain(rnd(6, 12));
  for (const m of a.eq || []) m.loy = clamp(m.loy + 4);
  if (how === 'coule') return [`${cap1(F.n)} coule dans un grand bouillon. Vous repêchez ce qui flotte : ${fmt(g)} pour toi.`, 'big'];
  return [`${pick(['Les grappins volent, vous sautez à l\'abordage en hurlant. Dix minutes plus tard, l\'autre équipage est assis sur le pont, les mains sur la tête.', 'Ton équipage déferle sur le pont ennemi. Leur capitaine te tend son sabre, poignée en avant. C\'est fini.'])} Ta part : ${fmt(g)}.`, 'big'];
}
function r53Lose(c) {
  const a = S.p.pir; fx({ health: -rnd(10, 25), happy: -10, money: -Math.min(S.p.money, EM(rnd(500, 2000))) }); a.crew = clamp(a.crew - 15);
  if (a.eq && a.eq.length && chance(.35)) { const m = pick(a.eq); a.eq = a.eq.filter(x => x !== m); say(r53Mg(m, `${m.name} est tombé au combat. Vous l'enterrez en mer, enroulé dans une voile, avec sa bouteille préférée.`, `${m.name} est tombée au combat. Vous l'enterrez en mer, enroulée dans une voile, avec sa bouteille préférée.`), 'b', 'Équipage'); }
  if (a.path !== 'marine' && a.ship > 0 && chance(.4)) { a.ship--; say(`Ton navire est trop abîmé. Tu le revends au chantier et tu repars avec ${R52_SHIP[a.ship]}.`, 'b', 'Navire'); }
  if (chance(r53Has('chir') ? .04 : .1)) { die('en mer, pendant une bataille navale, quand un boulet a traversé ta cabine. Le perroquet a survécu.'); return ['…', 'b']; }
  return ['Ta coque prend l\'eau de partout. Tu ordonnes la fuite. Vous rentrez au port en écopant avec des chapeaux.', 'b'];
}
ev({ id: 'r53_bat', title: 'Bataille navale', keep: true, if: s => r53Ok(),
  init: () => { const mh = 40 + r53ShipLvl() * 25; return { foe: 'marchand', fh: 40, fmax: 40, mh, mmax: mh, r: 1, wind: 0, last: 'Voile à l\'horizon. Les canons sont chargés.' }; },
  t: (s, c) => `${c.last} Ta coque tient à ${c.mh} sur ${c.mmax}. Celle de l'adversaire, à ${c.fh} sur ${c.fmax}.`,
  c: [['Bordée de canons !', (s, c) => { const d = Math.round(r53Atk(c) * (0.6 + Math.random() * 0.6)); c.fh = Math.max(0, c.fh - d); c.wind = 0; const h = c.fh > 0 ? r53Hit(c, 1) : 0; c.last = pick([`BOUM. Ta bordée arrache ${d} points de coque à l'adversaire.`, `Tes canons crachent le feu. ${d} points de dégâts en face.`]) + (h ? ` L'adversaire riposte et t'arrache ${h} points.` : ''); return r53Next(c); }],
    ['Manœuvrer pour prendre le vent', (s, c) => { c.wind = 1; const h = r53Hit(c, r53Has('vigie') ? .2 : .5); c.last = `Tu vires de bord et tu prends le vent. Ta prochaine bordée sera terrible.${h ? ` Un boulet ennemi te touche quand même, ${h} points.` : ''}`; return r53Next(c); }],
    ['À l\'abordage !', (s, c) => { const a = S.p.pir; if (chance(.3 + a.crew / 300 + (1 - c.fh / c.fmax) * .4 + a.rk * .04)) return r53Win(c, 'abordage'); const h = r53Hit(c, 1.5); a.crew = clamp(a.crew - 8); c.last = `L'abordage tourne mal. Tes hommes repassent sur ton pont, en désordre. Tu prends ${h} points de dégâts.`; return r53Next(c); }, (s, c) => c.fh <= c.fmax * .6 || S.p.pir.crew >= 70],
    ['Hisser ton pavillon', (s, c) => { if (chance(.5 + (S.p.pir.rep || 0) / 200)) return r53Win(c, 'abordage'); c.last = 'Tu hisses ton pavillon. Ils ne le reconnaissent pas. C\'est vexant.'; r53Hit(c, .8); return r53Next(c); }, (s, c) => c.r === 1 && !!S.p.pir.flag && (S.p.pir.rep || 0) >= 30 && ['marchand', 'galion'].includes(c.foe)],
    ['Fuir', (s, c) => { if (chance(.45 + (r53Has('vigie') ? .15 : 0) + (r53ShipLvl() <= 1 ? .1 : 0))) { fx({ happy: -3 }); return [pick(['Tu largues tout ce qui pèse et tu files vent arrière. Ils ne te rattrapent pas. Ta dignité, si.', 'Tu te glisses dans un chenal entre deux récifs. Le gros navire n\'ose pas te suivre. Bien joué.']), 'n']; } const h = r53Hit(c, 1); c.last = `Ils te rattrapent. Un boulet dans la poupe t'arrache ${h} points.`; return r53Next(c); }]] });
r52VoieMenu = (orig => function () {
  const L = orig.apply(this, arguments), a = S.p.pir; if (!a || !a.path) return L;
  const opts = { pirate: [['Chasser un navire marchand', 'marchand', 0], ['Attaquer un galion espagnol', 'galion', 2]], marine: [['Traquer un sloop pirate', 'pirate', 0], ['Affronter un chasseur de primes', 'chasseur', 2]], corsaire: [['Attaquer un navire ennemi', 'ennemi', 0], ['Attaquer un galion espagnol', 'galion', 2]], marchand: [] }[a.path];
  if (opts && opts.length) L.unshift({ n: 'Bataille navale', d: 'Plusieurs tours, canons et abordage', danger: 1, menu: () => opts.filter(o => a.rk >= o[2]).map(o => ({ n: o[0], d: R53_FOE[o[1]].n, danger: 1, run: () => {
    if (a.path !== 'marine' && a.ship < 0) return ['Il te faut un navire. Même petit. Même troué.', 'x'];
    if (a.path === 'corsaire' && o[1] === 'galion' && R52_PORTS[a.port].nat === 'es') return ['Tu es corsaire au service de l\'Espagne. Attaquer un galion espagnol, c\'est la corde.', 'x'];
    if (lim('r53bat', 2)) return ['Ton navire est en réparation. Le charpentier dit « deux semaines ». Ça veut dire deux mois.', 'x'];
    return r53Battle(o[1]);
  } })) });
  return L;
})(r52VoieMenu);

/* ---------- Les îles ---------- */
const R53_ILES = ['r53_ile_palmier', 'r53_ile_volcan', 'r53_ile_epave', 'r53_ile_ruines', 'r53_ile_peuple', 'r53_ile_tortues', 'r53_ile_carte'];
ACTIVITIES.push({ id: 'r53_ile', cat: 'pirate', ic: 'globe', n: () => 'Explorer une île', d: () => { const a = S.p.pir; return a && a.iles ? `${a.iles} îles explorées` : 'Il en reste des centaines'; }, w: 'free', ok: p => !!(p.pir && p.age >= 16 && (p.pir.ship >= 0 || p.pir.path === 'marine')), why: () => 'Il te faut un navire', menu: () => [{ n: 'Mettre le cap sur l\'inconnu', d: 'Une île au hasard', run: () => { if (lim('r53ile', 1)) return ['Une expédition par an. L\'équipage veut aussi voir sa famille. Enfin, la taverne.', 'x']; const a = r53I(); a.iles++; if (a.iles === 10) { S.p.flags.r53explo = 1; say('Dix îles explorées ! Les cartographes de trois pays recopient tes cartes. Il y a même une île qui porte ton nom.', 'big', 'Exploration'); } queue(pick(R53_ILES)); return ['', 'q']; } }] });
const r53Ev = (id, title, t, c) => ev({ id, title, if: s => r53Ok(), t, c });
r53Ev('r53_ile_palmier', 'Une île minuscule', () => 'Une île si petite qu\'on en fait le tour en trente pas. Un seul palmier. Et sous le palmier, la terre a l\'air fraîchement retournée.',
  [['Creuser', () => { if (chance(.5)) { const g = EM(rnd(1500, 5000)); fx({ money: g, happy: 10 }); return [`Un coffre ! ${fmt(g)} en doublons, et un mot : « Si tu lis ceci, je suis mort. Profite. » Tu profites.`, 'big']; } fx({ happy: -3 }); return ['Tu creuses deux mètres. Tu trouves un squelette de chèvre et une botte. La même botte que l\'autre fois, peut-être.', 'n']; }],
    ['Faire une sieste sous le palmier', () => { fx({ happy: 8, health: 4 }); return ['Tu dors trois heures à l\'ombre, bercé·e par les vagues. Meilleure sieste de ta vie. Une noix de coco tombe à dix centimètres de ta tête. Message reçu.', 'g']; }]]);
r53Ev('r53_ile_volcan', 'L\'île qui fume', () => 'Une île noire, avec une montagne qui fume au milieu. Le sol est chaud sous les pieds. Les oiseaux ne s\'y posent pas.',
  [['Monter au sommet', () => { if (chance(.45)) { const g = EM(rnd(2000, 6000)); fx({ money: g, happy: 8 }); return [`Au bord du cratère, tu trouves du soufre pur et des pierres noires qui brillent. Les chimistes de Port Royal te paient ${fmt(g)}.`, 'big']; } fx({ health: -rnd(10, 22) }); return ['La montagne tousse. Une pluie de cailloux brûlants. Tu redescends en courant, les cheveux qui fument.', 'b']; }],
    ['Prendre de l\'eau chaude et repartir', () => { fx({ happy: 5 }); return ['Tout l\'équipage prend un bain chaud dans une source au pied du volcan. Le premier bain depuis des mois. L\'air du navire est respirable pour une semaine.', 'g']; }]]);
r53Ev('r53_ile_epave', 'L\'épave', () => 'Sur un récif, une vieille épave couchée sur le flanc. Le nom sur la coque est effacé. Les crabes ont l\'air d\'y habiter depuis longtemps.',
  [['Plonger dans la cale', () => { if (chance(.55)) { const g = EM(rnd(2500, 8000)); fx({ money: g, happy: 10 }); return [`Dans la cale, des caisses de pièces d'argent, collées par le sel. Tu remontes ${fmt(g)}. Et un crabe accroché à ton oreille.`, 'big']; } fx({ health: -rnd(8, 18) }); return ['Ta jambe se coince sous une poutre. Tu remontes de justesse, les poumons en feu. La cale était vide, de toute façon.', 'b']; }],
    ['Récupérer le bois et les canons', () => { const a = S.p.pir; fx({ money: EM(rnd(600, 1500)) }); a.crew = clamp(a.crew + 3); return ['Vous démontez l\'épave planche par planche. Ton navire récupère deux canons et un mât tout neuf. Enfin, vieux, mais neuf pour vous.', 'g']; }]]);
r53Ev('r53_ile_ruines', 'Les ruines', () => 'Au cœur de la jungle, des marches de pierre couvertes de lianes mènent à un ancien temple. Bien plus vieux que tous les Européens des Caraïbes.',
  [['Entrer avec respect', () => { fx({ happy: 10, smarts: 4 }); S.p.pir.rep = clamp((S.p.pir.rep || 0) + 3); return ['Tu entres en silence. Des fresques racontent des voyages en pirogue, des étoiles et des tempêtes. Tu n\'y touches pas. Tu ressors en te sentant tout petit·e. Et c\'est bien.', 'big']; }],
    ['Chercher de l\'or', () => { if (chance(.3)) { S.p.pir.curse = (S.p.pir.curse || 0) + 1; const g = EM(rnd(2000, 5000)); fx({ money: g }); return [`Tu arraches une plaque dorée du mur. ${fmt(g)}. En sortant, le ciel devient noir. Tu as le sentiment très net d'avoir fait une bêtise.`, 'b']; } fx({ health: -rnd(10, 20) }); return ['Une dalle s\'enfonce sous ton pied. Des fléchettes sortent des murs. Tu ressors avec trois fléchettes dans les fesses et zéro or.', 'b']; }]]);
r53Ev('r53_ile_peuple', 'Les habitants de l\'île', () => 'L\'île est habitée. Des pêcheurs vous regardent arriver depuis la plage, calmes. Ils ont des pirogues magnifiques et l\'air de très bien connaître la mer.',
  [['Échanger et apprendre', () => { fx({ happy: 8, smarts: 5 }); S.p.pir.crew = clamp(S.p.pir.crew + 5); return ['Vous échangez du tissu et des outils contre des fruits et du poisson séché. Un vieux pêcheur t\'apprend à lire les courants dans la couleur de l\'eau. Tu ne navigueras plus jamais pareil.', 'big']; }],
    ['Repartir sans déranger', () => { fx({ happy: 3 }); return ['Tu salues de loin et tu repars. Les pêcheurs te font signe. Sur cette île, on vit très bien sans toi.', 'n']; }]]);
r53Ev('r53_ile_tortues', 'L\'île aux tortues', () => 'Une plage couverte de tortues géantes. Des centaines. Elles te regardent avec un air de vieux juges qui en ont vu d\'autres.',
  [['Faire le plein de vivres', () => { fx({ happy: 4, health: 5 }); S.p.pir.crew = clamp(S.p.pir.crew + 4); return ['Ton cuisinier fait de la soupe de tortue pendant un mois. L\'équipage reprend des forces. Les tortues, elles, prennent des notes.', 'g']; }],
    ['Faire la course avec une tortue', () => { fx({ happy: 10 }); return ['Tu perds. De peu. La tortue ne te regarde même pas en passant la ligne. Ton équipage n\'oubliera jamais ce jour.', 'g']; }]]);
r53Ev('r53_ile_carte', 'L\'île qui n\'existe pas', () => 'Ta vigie crie « Terre ! ». Sur aucune carte, il n\'y a d\'île ici. Pourtant elle est là : une plage blanche, une forêt silencieuse, et un brouillard qui ne bouge pas.',
  [['Débarquer', () => { if (chance(.5)) { const g = EM(rnd(4000, 10000)); fx({ money: g, happy: 12 }); return [`Au centre de l'île, une clairière, et un coffre posé sur une pierre, comme si on t'attendait. ${fmt(g)}. Quand vous repartez, l'île disparaît dans le brouillard.`, 'big']; } queue(pick(['r53_capitaine', 'r53_perroquet', 'r53_manman'])); return ['', 'q']; }],
    ['Noter sa position et filer', () => { fx({ happy: 2 }); return ['Tu notes sa position. Le lendemain, tu repasses : il n\'y a que la mer. Ta carte, elle, garde une petite croix que personne ne comprend.', 'n']; }]]);

/* ---------- Réputation, prime et pavillon ---------- */
const R53_FLAG = { crane: 'Tête de mort et sabres croisés', sablier: 'Sablier ailé (« ton temps est compté »)', coeur: 'Cœur qui saigne', squelette: 'Squelette qui trinque', perroquet: 'Perroquet qui ricane', ancre: 'Ancre et serpent de mer' };
ACTIVITIES.push({ id: 'r53_leg', cat: 'pirate', ic: 'star', n: () => 'Ta légende', d: () => { const a = S.p.pir; return a ? `Réputation ${a.rep || 0}/100${a.wanted ? ` · prime ${fmt(r53Prime())}` : ''}` : ''; }, w: 'free', ok: p => !!(p.pir && p.pir.path && p.age >= 16), why: () => 'Choisis d\'abord une voie', menu: () => r53LegMenu() });
function r53LegMenu() {
  const a = r53I(), L = [];
  if (a.path !== 'marine') L.push({ n: a.flag ? 'Changer de pavillon' : 'Dessiner ton pavillon', d: a.flag ? R53_FLAG[a.flag] : 'Ton drapeau, ta marque', menu: () => Object.keys(R53_FLAG).map(k => ({ n: R53_FLAG[k], run: () => { a.flag = k; fx({ happy: 4 }); return [`Ta couturière de voiles passe trois nuits dessus. Le résultat : ${lc1(R53_FLAG[k])}, noir et blanc, qui claque au vent. Quand les marchands le verront, ils sauront.`, 'g']; } })) });
  L.push({ n: 'Raconter tes exploits à la taverne', d: 'En exagérant un peu', run: () => { if (lim('r53tell', 1)) return ['Tout le port connaît déjà tes histoires par cœur. Même le chien de la taverne soupire.', 'x']; if (chance(.65)) { a.rep = clamp((a.rep || 0) + rnd(3, 6)); fx({ happy: 5 }); return [pick(['Tu racontes ton dernier combat. À la fin de l\'histoire, il y avait trois navires de guerre et un kraken. Il n\'y en avait aucun. La taverne t\'acclame.', 'Tu racontes comment tu as survécu à une tempête. Un vieux marin pleure. Un autre prend des notes pour une chanson.']), 'g']; } fx({ happy: -4 }); return ['Un matelot qui était là ce jour-là se lève et raconte la vraie version. Toute la taverne rit. Pas avec toi.', 'b']; } });
  L.push({ n: 'Payer un chanteur pour une chanson sur toi', d: fmt(EM(500)), run: () => { if (lim('r53song', 1)) return ['Le chanteur est encore en train d\'apprendre la première. Il a du mal avec les rimes de ton nom.', 'x']; if (S.p.money < EM(500)) return ['Tu n\'as pas de quoi payer le chanteur.', 'x']; fx({ money: -EM(500), happy: 6 }); a.rep = clamp((a.rep || 0) + 5); S.p.fame = clamp((S.p.fame || 0) + 3); return [`La chanson s'appelle « ${G('Le Terrible', 'La Terrible')} ${S.p.last} ». Elle a douze couplets, tous faux. En un mois, on la chante dans tous les ports.`, 'g']; } });
  if (a.wanted) L.push({ n: 'Voir ton avis de recherche', d: `Prime : ${fmt(r53Prime())}`, run: () => { fx({ happy: a.wanted >= 4 ? 6 : 2 }); return [`Ton portrait est cloué sur le mur du fort. Le dessin est raté : on dirait une pomme de terre avec un chapeau. En dessous : « Recherché·e mort·e ou vif·ve, ${fmt(r53Prime())} ». ${a.wanted >= 4 ? 'Tu es secrètement très fier·ère.' : 'C\'est un début.'}`, 'n']; } });
  return L;
}
ev({ id: 'r53_chasseur', title: 'Le chasseur de primes', if: s => r53Ok() && s.p.pir.wanted >= 2,
  t: () => 'Un homme en manteau noir s\'assoit en face de toi à la taverne. Il pose ton avis de recherche sur la table, à côté de son pistolet. « Belle prime. Tu viens gentiment ? »',
  c: [['Lui jeter ton rhum au visage et filer', () => { if (chance(.55 + (r53Has('vigie') ? .1 : 0))) { fx({ happy: 5 }); return ['Le rhum dans les yeux, il hurle. Tu sautes par la fenêtre, tu atterris dans une charrette de foin et tu disparais. Classique, mais efficace.', 'g']; } fx({ health: -rnd(12, 25) }); return ['Il esquive le rhum, et pas toi la crosse de son pistolet. Tu te réveilles ligoté·e. Ton équipage te libère dans la nuit, de justesse.', 'b']; }],
    ['Le défier en duel', () => { if (chance(.4 + S.p.st.health / 300 + S.p.pir.rk * .05)) { S.p.pir.rep = clamp((S.p.pir.rep || 0) + 6); fx({ happy: 8 }); return ['Au lever du soleil, sur la plage. Il tire le premier, et rate. Toi, non. Ta réputation fait le tour des îles en une semaine.', 'big']; } fx({ health: -rnd(20, 35) }); if (S.p.st.health <= 0) { die('dans un duel sur la plage, face à un chasseur de primes. Il a touché sa prime.'); return ['…', 'b']; } return ['Il est plus rapide. La balle t\'éraffle l\'épaule. Tu t\'enfuis en sang. Tu as perdu ce duel, mais pas ta tête.', 'b']; }],
    ['Lui proposer de rejoindre ton équipage', () => { const a = r53I(); if (chance(.35) && !r53Has('canon')) { const m = r53NewMember('canon'); a.eq.push(m); return [`Il réfléchit, range son pistolet et sourit : « La paie est meilleure chez les pirates, de toute façon. » Il s'appelle ${m.name}, et il devient ton maître canonnier.`, 'big']; } return ['Il éclate de rire et sort son pistolet. Tu as juste le temps de renverser la table et de t\'enfuir.', 'b']; }]] });
ev({ id: 'r53_bataille_marchand', title: 'Pirates en vue !', if: s => r53Ok() && s.p.pir.path === 'marchand',
  t: () => 'Ta vigie hurle : un sloop pirate fonce sur ton navire, drapeau noir au vent. Ta cargaison vaut une fortune.',
  c: [['Combattre', () => { const a = S.p.pir; if (a.ship < 1) return ['Ta chaloupe n\'a pas de canons. Tu jettes des bouteilles vides. Les pirates prennent la cargaison en rigolant.', 'b']; return r53Battle('pirate', 'Tu fais sortir les deux vieux canons que tu gardes « au cas où ». Le cas est arrivé.'); }],
    ['Leur payer un droit de passage', () => { const g = Math.min(S.p.money, EM(rnd(500, 1500))); fx({ money: -g }); return [`Tu négocies avec leur capitaine, une bouteille à la main. Pour ${fmt(g)}, ils te laissent passer. Ils te souhaitent même bon vent.`, 'n']; }]] });

/* ---------- Missions et grand final par voie ---------- */
const R53_PM = {
  pirate: [
    { id: 'r53_pm_flotte', t: 'Un espion te souffle l\'information de ta vie : la Flotte d\'argent espagnole passera par le détroit dans trois jours. Douze galions. Une seule escorte.', c: [['Attaquer le galion de queue', .45, 'Pendant que l\'escorte regarde devant, tu attaques le dernier galion. Il était plein d\'argent du Mexique. Tu deviens riche en une nuit.', 'Le galion de queue était un piège plein de soldats. Tu t\'enfuis sous les balles, sans rien.'], ['Laisser passer, c\'est trop gros', .9, 'Tu laisses passer la flotte. Deux autres capitaines attaquent. Ils se font couler. Tu as bien fait.', '…']] },
    { id: 'r53_pm_conseil', t: 'Les capitaines pirates de tout Nassau se réunissent sur la plage. Ils veulent fonder un vrai Conseil des Capitaines, avec des lois pirates. Il faut quelqu\'un pour présider.', c: [['Te présenter', .45, 'Tu montes sur un tonneau et tu fais un discours sur la liberté, le rhum et les parts égales. Tu es élu·e à main levée. Enfin, au sabre levé.', 'Un autre capitaine fait un meilleur discours. Il promet plus de rhum. Tu ne pouvais pas lutter.'], ['Soutenir un vieux capitaine', .7, 'Tu soutiens le plus vieux d\'entre vous. Il est élu. Il te nomme son bras droit. Tout le monde sait qui décide vraiment.', 'Ton candidat s\'endort pendant son propre discours. C\'est raté.']] },
    { id: 'r53_pm_fin', fin: 1, t: 'Tous les drapeaux noirs des Caraïbes sont réunis dans la baie de Nassau. Cent navires. Ils attendent qu\'un seul capitaine les mène contre les flottes royales. Ils te regardent.', c: [['Mener la Grande Flotte noire', .45, 'Tu mènes cent navires pirates contre les marines royales. La bataille dure trois jours. À la fin, les rois d\'Europe signent un traité avec toi, comme avec un pays. Tu es devenu·e une nation à toi seul·e.', 'La flotte se disperse au premier coup de canon : chacun veut son propre butin. Tu te retrouves seul·e face à trois frégates. Tu t\'en sors, mais la Grande Flotte n\'existe plus.'], ['Refuser la couronne', .95, 'Tu refuses. « Un pirate n\'a pas de roi, même pas lui-même. » Les capitaines t\'acclament encore plus fort. Ta légende ne mourra jamais.', '…']] }
  ],
  marine: [
    { id: 'r53_pm_traque', t: 'L\'Amirauté te confie une mission : traquer le pirate Dent-Noire, qui a coulé trois navires du roi. On dit qu\'il se cache dans un labyrinthe de mangroves.', c: [['Entrer dans les mangroves', .45, 'Tu le trouves au fond d\'un chenal, en train de faire la sieste. Il se rend en bâillant. Toute l\'Amirauté parle de toi.', 'Tu te perds dans les mangroves pendant une semaine. Les moustiques gagnent. Dent-Noire t\'envoie une lettre moqueuse.'], ['Lui tendre un piège avec un faux navire marchand', .55, 'Il mord à l\'hameçon. Quand il aborde, il tombe sur cinquante soldats. Il dit « Ah. ». C\'est tout ce qu\'il dit.', 'Il flaire le piège et coule ton faux navire. Tu as perdu un bateau et beaucoup de crédibilité.']] },
    { id: 'r53_pm_cour', t: 'Un de tes propres officiers est accusé d\'avoir vendu des informations aux pirates. La cour martiale te demande de témoigner. Tu sais qu\'il est innocent, mais l\'accusation vient d\'un amiral.', c: [['Dire la vérité', .5, 'Tu dis la vérité devant tout le monde. L\'officier est acquitté. L\'amiral te déteste, mais l\'équipage te suivrait en enfer.', 'Tu dis la vérité, mais personne ne te croit. Ta carrière prend un coup. Ta conscience, elle, va très bien.'], ['Te taire', .8, 'Tu te tais. L\'officier est condamné. Tu as gardé ta place. Tu dors moins bien.', '…']] },
    { id: 'r53_pm_fin', fin: 1, t: 'Une armada pirate de quarante navires attaque Port Royal. Le gouverneur a fui. Il ne reste que toi, ta flotte et les canons du fort.', c: [['Défendre le port jusqu\'au bout', .45, 'Tu places tes navires dans l\'entrée de la baie, tu fais tirer le fort au bon moment, et l\'armada se brise sur vous comme une vague. Le roi te fait chevalier. Ta statue est sur le quai.', 'Le fort tombe. Tu te replies avec ce qui reste de la flotte. Port Royal est pillé pendant trois jours. On ne te le pardonnera pas.'], ['Négocier avec les pirates', .5, 'Tu montes seul·e sur le navire amiral des pirates. Tu leur proposes le pardon du roi. La moitié accepte, l\'autre s\'en va. Port Royal est sauvé sans un coup de canon.', 'Ils écoutent poliment, puis te jettent par-dessus bord. Tu nages jusqu\'au port. La bataille a lieu quand même.']] }
  ],
  corsaire: [
    { id: 'r53_pm_fort', t: 'Ton roi veut que tu prennes une forteresse ennemie sur la côte. Des murailles épaisses, cent canons. Et ton navire. Ce plan a des défauts.', c: [['Attaquer de nuit par la plage', .45, 'Vous débarquez sans bruit et vous ouvrez les portes de l\'intérieur. Au matin, ton drapeau flotte sur la forteresse. Ton roi t\'écrit une lettre de sa main.', 'Un chien aboie. Puis cent canons. Tu rentres à la nage.'], ['Bloquer le port et attendre', .6, 'Tu bloques le port pendant trois mois. La garnison finit par se rendre, affamée. Moins glorieux, mais efficace.', 'Un ouragan disperse ton blocus. La garnison te fait des grimaces depuis les murailles.']] },
    { id: 'r53_pm_espion', t: 'Un ministre te confie une mission secrète : ramener un espion caché à La Havane, sous le nez de toute la marine espagnole.', c: [['Te déguiser en marchand', .5, 'Tu entres à La Havane avec des tonneaux de sucre et un faux accent. Tu ressors avec l\'espion caché dans un tonneau. Il sent le sucre pour le reste de sa vie.', 'Ton faux accent est terrible. On t\'arrête au bout de dix minutes. Tu t\'évades au bout de dix jours.'], ['Foncer de nuit dans le port', .35, 'Tu entres dans le port à toute vitesse, l\'espion saute à bord, tu ressors sous les boulets. Une nuit de légende.', 'Les canons du fort t\'attendaient. Tu fais demi-tour, l\'espion nage encore.']] },
    { id: 'r53_pm_fin', fin: 1, t: 'Ton roi t\'appelle pour la mission de ta vie : escorter la flotte qui ramène l\'or de toute une saison à travers l\'océan. Si tu réussis, il te fera noble.', c: [['Accepter', .5, 'Six semaines d\'océan, deux tempêtes et trois attaques. Pas une pièce ne manque. Ton roi te fait noble. Tu as maintenant un blason, et tu y as mis un perroquet.', 'Un ouragan disperse la flotte. Deux navires coulent. Ton roi est très, très déçu. Tu restes corsaire. Pour toujours.'], ['Proposer à la place d\'attaquer la flotte ennemie', .4, 'Tu attaques la flotte ennemie au lieu de protéger la tienne. Ça marche. Tu ramènes deux fois plus d\'or. Ton roi ne sait pas s\'il doit te décorer ou te pendre. Il te décore.', 'La flotte ennemie était mieux défendue que prévu. Tu rentres sans or et sans la moitié de tes navires.']] }
  ],
  marchand: [
    { id: 'r53_pm_rhum', t: 'Un vieux distillateur veut vendre sa recette secrète de rhum. Il dit que c\'est le meilleur rhum des Caraïbes. Il demande une fortune.', c: [['Acheter la recette', .55, 'Tu goûtes. C\'est vrai. Ton rhum devient le plus demandé des îles. Même les gouverneurs en commandent en cachette.', 'La recette, c\'est du rhum normal avec un piment dedans. Tu t\'es fait avoir.'], ['Lui proposer d\'être associés', .6, 'Vous vous associez. Lui distille, toi tu vends. Votre rhum « Le Vieux Requin » fait fureur.', 'Il refuse, vexé. Il vend la recette à ton pire concurrent.']] },
    { id: 'r53_pm_douane', t: 'Le nouveau gouverneur veut taxer le rhum deux fois plus. Tous les marchands du port vont faire faillite. Ils viennent te voir.', c: [['Organiser une grève des marchands', .5, 'Plus personne ne vend rien au gouverneur. Plus de vin, plus de tabac, plus de rhum. Au bout d\'une semaine, il annule la taxe. Les marchands t\'offrent un banquet.', 'Le gouverneur fait venir ses propres marchands. La grève s\'effondre. Tu paies la taxe, et une amende.'], ['Passer par la contrebande', .55, 'Tout le rhum du port passe désormais par tes criques. Le gouverneur ne touche plus un sou. Toi, si.', 'Les douaniers découvrent ta crique. Tout est confisqué. Le gouverneur sourit en buvant ton rhum.']] },
    { id: 'r53_pm_fin', fin: 1, t: 'Tu as assez de navires, d\'entrepôts et d\'amis pour fonder ta propre compagnie de commerce, qui relierait toutes les îles, quels que soient les drapeaux.', c: [['Fonder ta compagnie', .5, 'Ta compagnie ouvre des comptoirs dans huit ports. Anglais, Français, Espagnols et Hollandais commercent par toi. On dit que tu es plus riche que trois gouverneurs. On a raison.', 'Les grandes compagnies d\'Europe s\'allient contre toi. Elles baissent tous leurs prix jusqu\'à ce que tu craques. Tu craques.'], ['Rester petit mais libre', .9, 'Tu gardes ton navire, ton entrepôt et ta liberté. Tu n\'as pas d\'empire, mais personne ne te dit quoi faire.', '…']] }
  ]
};
for (const path of Object.keys(R53_PM)) for (const M of R53_PM[path]) {
  const id = M.fin ? `r53_fin_${path}` : M.id; M.eid = id;
  ev({ id, title: M.fin ? 'Le grand final' : 'Mission spéciale', if: s => r53Ok() && s.p.pir.path === path, t: () => M.t,
    c: M.c.map(o => [o[0], () => { const a = S.p.pir, bonus = a.rk * .04 + (a.rep || 0) / 500 + (a.eq ? a.eq.length * .02 : 0);
      S.p.flags[id] = 1;
      if (chance(o[1] + bonus)) { fx({ happy: M.fin ? 20 : 10, money: EM(rnd(3000, 9000) * (M.fin ? 3 : 1)) }); a.rep = clamp((a.rep || 0) + (M.fin ? 20 : 8)); r52Gain(M.fin ? 0 : 12); if (M.fin && o[1] < .9) { S.p.flags.r53pfin = path; S.p.fame = clamp((S.p.fame || 0) + 15); } return [o[2], 'big']; }
      fx({ happy: -6, health: -rnd(0, 12) }); return [o[3], 'b']; }]) });
}
function r53PathYear() {
  const p = S.p, a = p.pir; if (!a.path || p.age < 16) return false;
  const M = R53_PM[a.path];
  if (a.rk >= 1 && !p.flags[M[0].eid] && chance(.2)) { queue(M[0].eid); return true; }
  if (a.rk >= 2 && p.flags[M[0].eid] && !p.flags[M[1].eid] && chance(.25)) { queue(M[1].eid); return true; }
  if (a.rk >= 4 && p.flags[M[1].eid] && !p.flags[M[2].eid] && chance(.3)) { queue(M[2].eid); return true; }
  return false;
}

/* ---------- Plus de légendes ---------- */
ev({ id: 'r53_feu', title: 'Le feu de Saint-Elme', if: s => r53Ok() && s.p.age >= 12,
  t: () => 'Pendant l\'orage, des flammes bleues dansent au sommet des mâts, sans rien brûler. L\'équipage se signe. Les anciens disent que c\'est la protection de saint Elme, le patron des marins.',
  c: [['Prier avec l\'équipage', () => { fx({ happy: 8 }); S.p.pir.crew = clamp(S.p.pir.crew + 6); return ['Tout l\'équipage prie ensemble, à genoux sur le pont mouillé. L\'orage passe sans un blessé. Le lendemain, tout le monde est plus doux. Même le bosco.', 'g']; }],
    ['Expliquer que c\'est de l\'électricité', () => { fx({ smarts: 3 }); S.p.pir.crew = clamp(S.p.pir.crew - 4); return ['Tu expliques que c\'est sûrement « une sorte d\'énergie dans l\'air ». L\'équipage te regarde comme si tu étais possédé·e. Tu avais raison, avec cent ans d\'avance.', 'n']; }]] });
ev({ id: 'r53_manman', title: 'L\'esprit des eaux', if: s => r53Ok() && s.p.age >= 12,
  t: () => 'Au bord d\'une rivière, une femme aux longs cheveux est assise sur un rocher, les pieds dans l\'eau. Les gens d\'ici l\'appellent Manman Dlo, la mère des eaux. Elle protège les rivières et ceux qui les respectent.',
  c: [['La saluer et lui laisser une offrande', () => { fx({ happy: 10, health: 5 }); S.p.flags.r53dlo = 1; return ['Tu laisses des fruits et un ruban sur le rocher, et tu t\'inclines. Elle sourit. Depuis, tu n\'as jamais manqué d\'eau douce en mer.', 'big']; }],
    ['Remplir tes tonneaux sans demander', () => { fx({ health: -rnd(5, 15) }); return ['Tu remplis tes tonneaux sans un mot. L\'eau tourne pendant la nuit. Tout l\'équipage a mal au ventre pendant une semaine. Message reçu.', 'b']; }]] });
ev({ id: 'r53_capitaine', title: 'Le capitaine sans tête', if: s => r53Ok() && s.p.age >= 14,
  t: () => 'Une nuit de pleine lune, un capitaine en uniforme d\'un autre siècle monte à bord. Il n\'a pas de tête. Il la cherche. Il pointe du doigt ta cale.',
  c: [['L\'aider à chercher', () => { fx({ happy: 8 }); if (chance(.5)) { const g = EM(rnd(2000, 6000)); fx({ money: g }); return [`Vous fouillez la cale ensemble. Sa tête était dans un tonneau de harengs. Il la remet, te remercie poliment et te laisse son trésor : ${fmt(g)}.`, 'big']; } return ['Vous cherchez toute la nuit. Rien. Au lever du soleil, il s\'efface, l\'air déçu. Il reviendra.', 'n']; }],
    ['Lui prêter ton chapeau en attendant', () => { fx({ happy: 12 }); return ['Tu lui mets ton chapeau sur le col. Il se regarde dans un seau d\'eau, satisfait, et disparaît. Tu as perdu un chapeau, mais gagné un ami fantôme.', 'g']; }],
    ['Te cacher sous ta couverture', () => ['Tu te caches sous ta couverture jusqu\'au matin. Il a fouillé tout le navire en faisant beaucoup de bruit. Personne n\'a dormi.', 'n']]] });
ev({ id: 'r53_perroquet', title: 'Le perroquet qui sait', if: s => r53Ok(),
  t: () => 'Un vieux perroquet gris se pose sur ton épaule et dit clairement : « Pas demain. Après-demain. » Puis il refuse de partir. Il parle beaucoup. Il a souvent raison.',
  c: [['L\'adopter', () => { S.p.flags.r53perro = 1; fx({ happy: 10 }); return ['Il s\'appelle Monsieur Gris, d\'après lui. Il prédit les tempêtes, les mauvaises affaires et les mensonges. Il ne prédit jamais rien de gentil.', 'big']; }],
    ['Lui demander ton avenir', () => { fx({ happy: 4 }); return [pick(['« Riche. Puis pauvre. Puis riche. Puis mort. » Merci, Monsieur Gris.', '« Beaucoup de rhum. Trop de rhum. » Il n\'a pas tort.', '« Méfie-toi du cuisinier. » Tu regardes ton cuisinier. Il sourit. Tu ne manges plus sa soupe.']), 'n']; }]] });
ev({ id: 'r53_serpent', title: 'Le serpent de mer', if: s => r53Ok() && !!(s.p.pir.ship >= 0 || s.p.pir.path === 'marine'),
  t: () => 'Une forme immense ondule à côté du navire. Une tête de cheval, un corps de serpent, long comme trois navires. Il nage à ta vitesse et te regarde, curieux.',
  c: [['Lui lancer du poisson', () => { fx({ happy: 12 }); S.p.pir.rep = clamp((S.p.pir.rep || 0) + 4); return ['Il attrape le poisson au vol, fait une pirouette, et vous accompagne pendant trois jours. Les vents sont parfaits. Personne ne te croira jamais.', 'big']; }],
    ['Le harponner', () => { if (chance(.25)) { const g = EM(rnd(3000, 8000)); fx({ money: g }); return [`Le harpon touche. Le serpent s'enfuit en laissant une écaille grande comme un bouclier. Un collectionneur te la paie ${fmt(g)}.`, 'g']; } fx({ health: -rnd(15, 30) }); S.p.pir.crew = clamp(S.p.pir.crew - 10); return ['Il n\'a pas aimé. Un coup de queue, et ton mât est par terre. Il s\'en va, vexé.', 'b']; }]] });
ev({ id: 'r53_sargasses', title: 'La mer d\'herbes', if: s => r53Ok() && !!(s.p.pir.ship >= 0 || s.p.pir.path === 'marine') && s.p.age >= 16,
  t: () => 'Le vent tombe au milieu d\'une mer couverte d\'algues dorées, la mer des Sargasses. Autour de toi, de vieilles épaves prisonnières des herbes. Certaines ont encore leurs lanternes allumées.',
  c: [['Fouiller les épaves', () => { if (chance(.45)) { const g = EM(rnd(3000, 9000)); fx({ money: g, happy: 8 }); return [`Dans une épave vieille d'un siècle, une cabine intacte et un coffre d'or. ${fmt(g)}. La lanterne s'éteint quand tu repars.`, 'big']; } S.p.pir.curse = (S.p.pir.curse || 0) + 1; return ['Dans la cabine, un capitaine assis devant son journal. Il lève la tête vers toi. Tu cours. Mais quelque chose t\'a suivi·e à bord.', 'b']; }],
    ['Ramer pour sortir de là', () => { fx({ health: -5, happy: -3 }); return ['Trois semaines à ramer dans les algues. Tout le monde a des ampoules et plus personne ne se parle. Mais vous sortez.', 'n']; }]] });
const R53_LEG = ['r53_feu', 'r53_manman', 'r53_capitaine', 'r53_perroquet', 'r53_serpent', 'r53_sargasses'];

/* ---------- Ton repaire ---------- */
const R53_LAIRN = ['', 'une crique cachée', 'un fortin', 'une forteresse'];
const R53_BLD = { taverne: ['Taverne', 'Tes hommes y boivent, tu encaisses'], chantier: ['Chantier naval', 'Réparer et agrandir ton navire'], batterie: ['Batterie de canons', 'Pour recevoir les visiteurs'], entrepot: ['Entrepôt secret', 'Ton trésor y est en sécurité'] };
ACTIVITIES.push({ id: 'r53_lair', cat: 'pirate', ic: 'home', n: () => 'Ton repaire', d: () => { const l = S.p.pir && S.p.pir.lair; return l ? `${cap1(R53_LAIRN[l.lvl])} · île ${l.name}` : 'Une île à toi'; }, w: 'free', ok: p => !!(p.pir && p.pir.path && p.pir.path !== 'marine' && p.pir.rk >= 2), why: () => 'Il faut être au moins au troisième rang, et pas dans la marine', menu: () => r53LairMenu() });
function r53LairMenu() {
  const a = r53I(), l = a.lair, L = [];
  if (!l) { const c = EM(8000); L.push({ n: 'Prendre une île pour ton repaire', d: fmt(c), run: () => { if (S.p.money < c) return [`Il te faut ${fmt(c)} pour l'île, les outils et le silence des voisins.`, 'x']; fx({ money: -c, happy: 10 }); a.lair = { lvl: 1, b: {}, name: `${S.p.last}` }; return [`Tu prends une petite île avec une crique cachée derrière des rochers. Tu l'appelles l'île ${S.p.last}. Modeste. Tu plantes ton drapeau. Un crabe proteste.`, 'big']; } }); return L; }
  if (l.lvl < 3) { const c = EM(l.lvl === 1 ? 15000 : 30000); L.push({ n: `Agrandir en ${R53_LAIRN[l.lvl + 1]}`, d: fmt(c), run: () => { if (S.p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c, happy: 8 }); l.lvl++; return [l.lvl === 2 ? 'Des murs de pierre, une tour de guet et une cloche. Ton repaire devient un fortin. Les mouettes l\'évitent maintenant.' : 'Remparts, souterrains, cachots et salle du trésor. Ton repaire est une forteresse. Les gouverneurs ont ton île entourée en rouge sur leurs cartes.', 'big']; } }); }
  const free = Object.keys(R53_BLD).filter(k => !l.b[k]);
  if (free.length) L.push({ n: 'Construire', d: `${Object.keys(l.b).length}/4 bâtiments`, menu: () => free.map(k => ({ n: R53_BLD[k][0], d: `${R53_BLD[k][1]} · ${fmt(EM(5000))}`, run: () => { if (S.p.money < EM(5000)) return [`Il te faut ${fmt(EM(5000))}.`, 'x']; fx({ money: -EM(5000), happy: 5 }); l.b[k] = 1; return [{ taverne: 'Ta taverne ouvre : trois tables, un tonneau et un perroquet à l\'entrée. Elle est pleine dès le premier soir.', chantier: 'Ton chantier naval est prêt. Tes charpentiers peuvent maintenant réparer n\'importe quoi. Même tes erreurs.', batterie: 'Douze canons pointés vers la passe. Le premier essai fait fuir tous les oiseaux de l\'île pendant un mois.', entrepot: 'Ton entrepôt secret est creusé dans la roche, derrière une cascade. Personne ne le trouvera. Même toi, tu as du mal.' }[k], 'g']; } })) });
  if (l.b.chantier && a.ship >= 0 && a.ship < 4) L.push({ n: 'Agrandir ton navire au chantier', d: `${R52_SHIP[a.ship + 1]} · ${fmt(EM(2500 * (a.ship + 1)))}`, run: () => { const c = EM(2500 * (a.ship + 1)); if (S.p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); a.ship++; return [`Tes charpentiers transforment ton navire en ${R52_SHIP[a.ship].replace(/^une? /, '')}. Moins cher qu'au port, et sans questions.`, 'g']; } });
  if (l.b.entrepot && S.p.money > 0) L.push({ n: 'Mettre de l\'or à l\'abri', d: `Trésor caché : ${fmt(a.cache || 0)}`, run: () => { const g = Math.min(S.p.money, EM(3000 * (1 + a.rk))); fx({ money: -g }); a.cache = (a.cache || 0) + g; a.safe = 1; return [`Tu ranges ${fmt(g)} derrière la cascade. Personne ne viendra le chercher là.`, 'n']; } });
  L.push({ n: 'Organiser une fête au repaire', d: 'L\'équipage en a besoin', run: () => { if (lim('r53fete', 1)) return ['L\'équipage dort encore de la dernière.', 'x']; fx({ money: -EM(400), happy: 10 }); a.crew = clamp(a.crew + 10); for (const m of a.eq) m.loy = clamp(m.loy + 6); return [pick(['Feu de camp, cochon grillé, rhum et chansons. À trois heures du matin, le canonnier fait un discours en pleurant. Tout le monde l\'applaudit.', 'Grande fête sur la plage. Quelqu\'un a tiré un canon « pour l\'ambiance ». On a retrouvé le boulet dans la taverne. Personne n\'est blessé.']), 'g']; } });
  return L;
}
function r53LairYear() {
  const a = S.p.pir, l = a.lair; if (!l) return;
  if (l.b.taverne) fx({ money: EM(400 * l.lvl) });
  if (a.path === 'pirate' && a.wanted >= 3 && chance(.12)) queue('r53_assaut');
}
ev({ id: 'r53_assaut', title: 'L\'assaut du repaire', if: s => r53Ok() && !!s.p.pir.lair,
  t: () => 'Trois navires de guerre entrent dans la passe de ton île. Le gouverneur a trouvé ton repaire. Les soldats préparent les chaloupes.',
  c: [['Défendre le repaire', () => { const a = S.p.pir, l = a.lair; if (chance(.25 + l.lvl * .15 + (l.b.batterie ? .2 : 0) + a.crew / 500)) { a.rep = clamp((a.rep || 0) + 10); fx({ happy: 12 }); return [`${l.b.batterie ? 'Tes douze canons tirent tous en même temps. ' : ''}Les navires de guerre font demi-tour, troués. Tu fais sonner la cloche du repaire toute la nuit. Tout le monde sait maintenant que ton île ne se prend pas.`, 'big']; } const lost = a.safe ? 0 : (a.cache || 0); if (lost) a.cache = 0; l.lvl = Math.max(1, l.lvl - 1); fx({ health: -rnd(10, 25), happy: -12 }); return [`Les soldats débarquent et brûlent la moitié de ton repaire${lost ? `, et trouvent ton trésor (${fmt(lost)})` : ''}. Tu t'enfuis par les souterrains. Tu reconstruiras.`, 'b']; }],
    ['Évacuer tout le monde', () => { const a = S.p.pir; a.lair.lvl = Math.max(1, a.lair.lvl - 1); fx({ happy: -6 }); return ['Tu évacues tout le monde par l\'autre côté de l\'île. Les soldats trouvent un repaire vide et une pancarte : « Revenez plus tard. »', 'n']; }]] });

/* ---------- Les factions ---------- */
const R53_FAC = {
  freres: { n: 'les Frères de la Côte', N: 'Frères de la Côte', d: 'La grande confrérie des flibustiers : solidarité, parts égales et pas de questions.', r: [['Frère novice', 'Sœur novice'], ['Frère de la Côte', 'Sœur de la Côte'], ['Capitaine de la Confrérie', 'Capitaine de la Confrérie'], ['Grand Frère de la Côte', 'Grande Sœur de la Côte']], ok: () => S.p.pir.path !== 'marine', why: 'Les Frères ne prennent pas les officiers du roi. Ils les noient.', foe: 'amiraute' },
  compagnie: { n: 'la Compagnie des Îles du Vent', N: 'Compagnie des Îles du Vent', d: 'Une grande compagnie de commerce : comptoirs, contrats et perruques poudrées.', r: [['Commis', 'Commise'], ['Facteur de comptoir', 'Factrice de comptoir'], ['Directeur de comptoir', 'Directrice de comptoir'], ['Gouverneur de la Compagnie', 'Gouverneure de la Compagnie']], ok: () => S.p.pir.wanted <= 1, why: 'La Compagnie ne travaille pas avec les têtes mises à prix. Officiellement.', foe: 'rhum' },
  amiraute: { n: 'l\'Amirauté des Antilles', N: 'Amirauté des Antilles', d: 'Les officiers du roi qui font la loi sur la mer. Enfin, qui essaient.', r: [['Agent de l\'Amirauté', 'Agente de l\'Amirauté'], ['Commissaire de marine', 'Commissaire de marine'], ['Juge de l\'Amirauté', 'Juge de l\'Amirauté'], ['Grand Amiral des Antilles', 'Grande Amirale des Antilles']], ok: () => S.p.pir.wanted === 0, why: 'L\'Amirauté ne prend que des gens au casier vierge. Le tien ne l\'est pas.', foe: 'freres' },
  rhum: { n: 'la Confrérie du Rhum', N: 'Confrérie du Rhum', d: 'Les contrebandiers des criques : tout ce qui se boit, se fume ou se vend sans payer la douane.', r: [['Porteur de tonneaux', 'Porteuse de tonneaux'], ['Passeur des criques', 'Passeuse des criques'], ['Maître de la crique', 'Maîtresse de la crique'], ['Parrain du Rhum', 'Marraine du Rhum']], ok: () => true, foe: 'compagnie' },
  cercle: { n: 'le Cercle des Brumes', N: 'Cercle des Brumes', d: 'Une société secrète de marins qui chassent les légendes : fantômes, sirènes et trésors maudits.', r: [['Initié des Brumes', 'Initiée des Brumes'], ['Chasseur de légendes', 'Chasseuse de légendes'], ['Gardien des Secrets', 'Gardienne des Secrets'], ['Maître des Brumes', 'Maîtresse des Brumes']], ok: () => !!(S.p.flags.r52kraken || S.p.pir.curse || S.p.flags.r53perro || S.p.flags.r53dlo || (S.p.pir.rep || 0) >= 30), why: 'Le Cercle ne recrute que ceux qui ont déjà croisé une légende.', foe: '' }
};
const R53_FXP = [0, 20, 50, 85];
const r53F = () => { const a = S.p.pir; return a && a.fac ? R53_FAC[a.fac] : null; };
const r53FT = () => { const a = S.p.pir, F = r53F(); return F ? gt(F.r[a.frk || 0]) : ''; };
const R53_JOIN = {
  freres: 'Tu bois le rhum du serment dans un crâne (en bois, heureusement). Tu jures de ne jamais trahir un Frère. Bienvenue chez les Frères de la Côte.',
  compagnie: 'On te donne une perruque, un registre et un contrat de quarante pages. Tu signes sans lire. Comme tout le monde.',
  amiraute: 'Tu prêtes serment devant le juge de l\'Amirauté. On te remet un insigne et une liste de pirates à arrêter. Il y a des noms que tu connais.',
  rhum: 'Un mot de passe, une lanterne, une crique. Tu fais partie de la Confrérie du Rhum. Ne parle jamais de la Confrérie du Rhum.',
  cercle: 'On te bande les yeux et on t\'emmène dans une cave pleine de bougies, de cartes et d\'os de sirène. Un vieil homme te dit : « Tu as vu. Maintenant, tu sais. »'
};
const R53_MIS = {
  freres: [['Aider un Frère en difficulté', 'Tu sors un Frère de prison avec une lime cachée dans un gâteau. Le gâteau était bon, en plus.', 'Le gâteau est confisqué. Le Frère aussi. Toi, tu repars de justesse.'], ['Régler une dispute entre deux capitaines', 'Tu fais boire les deux capitaines jusqu\'à ce qu\'ils oublient pourquoi ils se battaient. Paix rétablie.', 'Les deux capitaines se mettent d\'accord : c\'est toi le problème. Tu files.']],
  compagnie: [['Ouvrir un comptoir dans une île', 'Ton comptoir ouvre. Les premiers clients arrivent avant même la peinture sèche. La Compagnie est ravie.', 'L\'île est déjà prise par une autre compagnie. Ils ont des canons. Tu repars.'], ['Négocier un contrat de sucre', 'Tu obtiens le sucre de trois plantations au meilleur prix. Ton directeur t\'offre une perruque encore plus grande.', 'Le planteur te fait signer un contrat en latin. Tu viens d\'acheter une chèvre. Très chère.']],
  amiraute: [['Inspecter les navires du port', 'Tu trouves de la contrebande cachée dans des tonneaux de harengs. Grosse saisie, grosse prime.', 'Tu inspectes le mauvais navire : celui du gouverneur. On te demande de t\'excuser par écrit.'], ['Juger une affaire de prise', 'Tu tranches une dispute entre deux corsaires sur un navire capturé. Ton jugement est cité dans tous les ports.', 'Les deux corsaires contestent ton jugement. À coups de pistolet. Tu suspends l\'audience.']],
  rhum: [['Passer un chargement de nuit', 'Trois cents tonneaux passent sous le nez des douaniers. Le Parrain t\'offre un verre du meilleur.', 'Un tonneau roule sur la plage et réveille tout le fort. Tout le monde court.'], ['Corrompre un douanier', 'Le douanier accepte une caisse de rhum. Il ferme les yeux pour un an. Il les ferme vraiment : il boit beaucoup.', 'Ce douanier-là est honnête. C\'est rare, et ça tombe sur toi.']],
  cercle: [['Enquêter sur un navire fantôme', 'Tu trouves le journal du capitaine fantôme. Le Cercle passe un mois à le déchiffrer. Ton nom est inscrit dans le Grand Livre des Brumes.', 'Le navire fantôme t\'a vu. Tu entends des pas sur le pont, toutes les nuits, pendant un mois.'], ['Récupérer une écaille de sirène', 'Une sirène te donne une écaille en échange d\'une chanson. Tu chantes faux, mais elle trouve ça touchant.', 'La sirène te demande une chanson. Tu chantes. Elle se bouche les oreilles et disparaît.']]
};
const R53_FFIN = {
  freres: ['Le vieux Grand Frère est mort. La Confrérie doit choisir son successeur au cours d\'une nuit de vote, de rhum et de bagarres.', 'Au petit matin, tous les capitaines lèvent leur sabre pour toi. Tu es le chef de la plus grande confrérie de pirates de l\'histoire.', 'La nuit tourne à l\'émeute. Un autre est élu, et tu as un œil au beurre noir.'],
  compagnie: ['Le Gouverneur de la Compagnie prend sa retraite. Le conseil d\'Europe doit choisir son remplaçant dans les îles.', 'Le conseil te choisit. Tu diriges maintenant cent comptoirs et mille navires. Ta perruque est la plus haute des Caraïbes.', 'Le conseil choisit un cousin du roi qui n\'a jamais vu la mer. Il a le mal de mer en descendant du navire.'],
  amiraute: ['Le roi cherche un Grand Amiral pour faire enfin régner la loi sur toute la mer des Antilles.', 'Le roi te nomme Grand Amiral·e des Antilles. Les pirates baissent la voix quand ils prononcent ton nom.', 'Le roi choisit un noble qui a acheté son grade. Tu restes à ton poste, et tu fais tout le travail.'],
  rhum: ['Le vieux Parrain du Rhum veut se retirer. Il réunit tous les passeurs dans la plus grande crique des îles pour choisir son héritier.', 'Il te tend sa vieille lanterne. Tu es le nouveau Parrain du Rhum. Rien ne se boit dans les Caraïbes sans que tu le saches.', 'Il choisit son neveu. Le neveu ne sait même pas ramer. Tu restes, et tu attends ton heure.'],
  cercle: ['Le Cercle a enfin retrouvé la carte de l\'Île des Brumes, d\'où viendraient toutes les légendes des Caraïbes. Il faut quelqu\'un pour y aller.', 'Tu trouves l\'île. Tu vois des choses que tu ne raconteras jamais. Tu reviens Maître des Brumes, avec des cheveux tout blancs et un sourire étrange.', 'Le brouillard t\'égare pendant des semaines. Tu reviens sans avoir trouvé l\'île. Mais tu es sûr·e de l\'avoir entendue rire.']
};
ACTIVITIES.push({ id: 'r53_fac', cat: 'pirate', ic: 'crown', n: () => r53F() ? r53FT() : 'Factions', d: () => r53F() ? r53F().N : 'Rejoindre une confrérie', w: 'free', ok: p => !!p.pir && p.age >= 16, why: () => 'Dès 16 ans', menu: () => r53FacMenu() });
function r53FacMenu() {
  const a = r53I(), L = [];
  if (!a.fac) { for (const k of Object.keys(R53_FAC)) { const F = R53_FAC[k]; L.push({ n: `Rejoindre ${F.n}`, d: F.d, run: () => { if (!F.ok()) return [F.why, 'x']; a.fac = k; a.frk = 0; a.fxp = 0; fx({ happy: 5 }); return [R53_JOIN[k], 'big']; } }); } return L; }
  const F = r53F();
  R53_MIS[a.fac].forEach(m => L.push({ n: m[0], d: `${F.N} · ${r53FT()}`, danger: 1, run: () => {
    if (lim('r53mis', 2)) return ['Deux missions par an. La confrérie aussi a besoin de dormir.', 'x'];
    if (chance(.5 + (a.frk || 0) * .06 + (a.rep || 0) / 400)) { a.fxp = Math.min(120, (a.fxp || 0) + rnd(8, 14)); let up = 0; while ((a.frk || 0) < 3 && a.fxp >= R53_FXP[(a.frk || 0) + 1]) { a.frk = (a.frk || 0) + 1; up = 1; } fx({ happy: 5, money: EM(rnd(300, 1200) * (1 + (a.frk || 0) / 2)) }); if (up) say(`Promotion chez ${F.n} : te voilà ${lc1(r53FT())}.`, 'big', F.N); return [m[1], 'g']; }
    fx({ happy: -4, health: -rnd(0, 8) }); return [m[2], 'b'];
  } }));
  if ((a.frk || 0) >= 3 && !S.p.flags.r53ffin) L.push({ n: 'Le grand moment de ta confrérie', d: 'Une seule chance', danger: 1, run: () => { queue('r53_facfin'); return ['', 'q']; } });
  L.push({ n: `Quitter ${F.n}`, d: 'Rendre ton insigne', run: () => { const n = F.n; a.fac = ''; a.frk = 0; a.fxp = 0; fx({ happy: -3 }); return [`Tu quittes ${n}. Personne ne te retient. Quelqu'un garde quand même ton verre, au cas où.`, 'n']; } });
  return L;
}
ev({ id: 'r53_facfin', title: 'Le grand moment', if: s => r53Ok() && !!(s.p.pir.fac),
  t: () => R53_FFIN[S.p.pir.fac][0],
  c: [['Saisir ta chance', () => { const a = S.p.pir, R = R53_FFIN[a.fac]; S.p.flags.r53ffin = 1; if (chance(.5 + (a.rep || 0) / 300)) { S.p.flags.r53top = a.fac; fx({ happy: 20, money: EM(10000) }); S.p.fame = clamp((S.p.fame || 0) + 15); return [R[1], 'big']; } fx({ happy: -8 }); return [R[2], 'b']; }],
    ['Laisser passer', () => { S.p.flags.r53ffin = 1; return ['Tu laisses la place. Les grands fauteuils, ce n\'est pas pour toi. Tu préfères le pont d\'un navire.', 'n']; }]] });
function r53FacYear() {
  const a = S.p.pir; if (!a.fac) return; const F = R53_FAC[a.fac];
  fx({ money: EM([200, 600, 1500, 3500][a.frk || 0]) });
  if (F.foe && chance(.1)) say(`Bagarre générale sur le port entre ${F.n} et ${R53_FAC[F.foe].n}. Il y a des tables cassées et un perroquet traumatisé.`, 'n', F.N);
  if (a.fac === 'amiraute' && a.wanted > 0) { a.fac = ''; a.frk = 0; say('L\'Amirauté découvre ta tête sur un avis de recherche. On te retire ton insigne. Devant tout le monde.', 'b', 'Amirauté'); }
  if (a.fac === 'freres' && a.path === 'marine') { a.fac = ''; a.frk = 0; say('Les Frères de la Côte apprennent que tu sers le roi. Tu es exclu·e de la Confrérie. Tu as eu de la chance : d\'habitude, ils noient.', 'b', 'Frères de la Côte'); }
}

/* ---------- L'année ---------- */
crimeYear = (orig => () => {
  orig(); const p = S.p; if (!p || S.dead || !r53Ok() || p.prison) return;
  const a = r53I();
  r53EqYear(); r53FacYear(); r53LairYear();
  if (S.queue.length) return;
  if (r53PathYear()) return;
  if (a.path === 'marchand' && a.ship >= 0 && chance(.12)) { queue('r53_bataille_marchand'); return; }
  if (a.wanted >= 2 && chance(.12)) { queue('r53_chasseur'); return; }
  if (p.age >= 10 && chance(.15)) queue(pick(R53_LEG));
})(crimeYear);
R43_TAB.pirate[2].push('r53_eq', 'r53_ile', 'r53_leg', 'r53_lair', 'r53_fac');
r43Info = (orig => function () {
  const h = orig.apply(this, arguments), p = S.p, a = p && p.pir; if (!r52U() || !a) return h;
  const x = [];
  if (a.rep) x.push(kv('Réputation', `${a.rep}/100`));
  if (a.wanted) x.push(kv('Prime', esc(fmt(r53Prime()))));
  if (a.flag) x.push(kv('Pavillon', esc(R53_FLAG[a.flag])));
  if (a.eq && a.eq.length) x.push(kv('Officiers', esc(a.eq.map(m => `${m.name} (${r53RN(m)})`).join(', '))));
  if (a.iles) x.push(kv('Îles explorées', String(a.iles)));
  if (a.lair) x.push(kv('Repaire', esc(`${cap1(R53_LAIRN[a.lair.lvl])}, île ${a.lair.name}`)));
  if (a.fac) x.push(kv('Confrérie', esc(`${R53_FAC[a.fac].N} · ${r53FT()}`)));
  return x.length ? h + `<div class="card kv">${x.join('')}</div>` : h;
})(r43Info);
ribbon = (orig => function () {
  const f = S.p && S.p.flags;
  if (f && f.r53pfin) return { pirate: G('Seigneur de la Flotte noire', 'Dame de la Flotte noire'), marine: G('Sauveur de Port Royal', 'Sauveuse de Port Royal'), corsaire: G('Corsaire anobli', 'Corsaire anoblie'), marchand: G('Prince du commerce des îles', 'Princesse du commerce des îles') }[f.r53pfin];
  if (f && f.r53top) return gt(R53_FAC[f.r53top].r[3]);
  return orig.apply(this, arguments);
})(ribbon);
