/* ===== GALÈRE v5.71 — relations, étape 2 : l'ennemi juré (d'enfance, du boulot, du voisinage ou ton ex),
   ta bande de potes (avec un nom), la coloc, et la famille élargie (oncles relous, cousins trop parfaits,
   grands-parents, frères et sœurs, grandes fêtes, baptêmes, enterrements, les 80 ans de mamie). ===== */
setTimeout(() => { try { GROUPS.splice(GROUPS.findIndex(g => g[1] === 'friend') + 1, 0, ['Colocs', 'coloc'], ['Ennemi juré', 'enemy']); } catch (e) {} }, 0);
roleLabel = (orig => r => r.type === 'enemy' ? ag(r, 'Ennemi juré', 'Ennemie jurée') : r.type === 'coloc' ? ag(r, 'Coloc', 'Coloc') : r.type === 'friend' && r.band && S.p.flags.band ? `${ag(r, 'Pote', 'Copine')} · ${S.p.flags.band.n}` : orig(r))(roleLabel);
const r3Find = id => S.p.rels.find(x => x.id === id && x.alive);
const r3Nem = () => rels('enemy')[0] || null;
const r3Cost = k => Math.round(k * crimeScale());
const r3Band = () => rels('friend').filter(f => f.band);
const r3Fete = () => { const f = typeof faith === 'function' ? faith() : null, R = f && REL[f.r]; return R && R.fete && f.r !== 'sans' ? R.fete : yearNow() >= 1900 ? 'le réveillon' : 'la fête du village'; };
const r3Chr = () => { const f = typeof faith === 'function' ? faith() : null; return !!f && ['catholique', 'protestant', 'orthodoxe'].includes(f.r); };

/* ================= L'ENNEMI JURÉ ================= */
function r3NemSrc() {
  const p = S.p, ex = rels('ex').filter(e => e.rel < 35);
  if (p.age < 16) return 'enfance';
  const L = ['voisin']; if (p.job && !p.job.paused) L.push('boulot', 'boulot'); if (ex.length) L.push('ex');
  return pick(L);
}
ev({ id: 'r3_nem_birth', a: [7, 65], w: 1, once: true, if: () => !r3Nem(), title: 'Un ennemi est né',
  init: () => { const src = r3NemSrc(), p = S.p; let id = null, n;
    if (src === 'ex') { const e = rels('ex').filter(x => x.rel < 35)[0]; id = e.id; n = e.first; }
    else { const o = npc(null, Math.max(5, p.age - 3), p.age + 4); n = o.first; const r = addRel(Object.assign(o, { type: 'enemy', rel: 10, nemSrc: src })); id = r.id; }
    return { src, id, n }; },
  t: (s, c) => { const r = r3Find(c.id); if (!r) return 'Un ennemi.'; const txt = {
    enfance: `${r.first} t'a fait un croche-pied devant toute la cour, puis a ri. Puis toute la cour a ri. Tu viens de rencontrer ton ennemi juré.`,
    boulot: `${r.first} a présenté ton idée en réunion comme si c'était la sienne. Ton chef a adoré. Tu viens de rencontrer ton ennemi juré.`,
    voisin: `${r.first}, ${ag(r, 'le nouveau voisin', 'la nouvelle voisine')}, a garé sa voiture devant chez toi, taillé ta haie « par erreur » et porté plainte pour ton chien. Le tout la même semaine.`,
    ex: `${r.first} raconte partout des horreurs sur toi depuis votre rupture. La guerre est déclarée.` }[c.src]; return txt; },
  c: [
    ['Jurer vengeance', (s, c) => { const r = r3Find(c.id); if (!r) return ['Bon.', 'n']; r.type = 'enemy'; r.nemSrc = c.src; r.nemLvl = 6; fx({ happy: 2 }); return [`Tu as noté le nom de ${r.first} dans un carnet. Tu n'oublieras pas.`, 'n']; }],
    ['Faire comme si de rien n\'était', (s, c) => { const r = r3Find(c.id); if (!r) return ['Bon.', 'n']; r.type = 'enemy'; r.nemSrc = c.src; r.nemLvl = 3; return ['Tu restes digne. Ça l\'énerve encore plus. Tu ne le sais pas encore, mais ça va durer des années.', 'n']; }]
  ] });
const NEM_STRIKES = {
  enfance: ['a caché ton cartable sur le toit de l\'école', 'a raconté à toute la classe que tu faisais encore pipi au lit', 'a collé un chewing-gum dans tes cheveux'],
  boulot: ['a « oublié » de te mettre en copie du mail important', 'a dit au chef que tu arrivais en retard, ce qui est vrai, mais quand même', 'a mangé ton repas dans le frigo du bureau, avec ton nom dessus'],
  voisin: ['a planté une haie de trois mètres qui te cache le soleil', 'a appelé la police pour ta musique un mardi à 20 h', 'a laissé son chien faire ses besoins devant ta porte, tous les jours'],
  ex: ['a liké toutes les photos de ton nouveau couple avec des emojis qui rient', 'a dit à vos amis communs que tu ronflais', 'a gardé ton pull préféré et le porte en photo']
};
ev({ id: 'r3_nem_strike', title: 'Ton ennemi juré frappe',
  init: () => { const r = r3Nem(); return { id: r && r.id, w: r ? pick(NEM_STRIKES[r.nemSrc || 'voisin']) : '' }; },
  t: (s, c) => { const r = r3Find(c.id); return r ? `${r.first} ${c.w}.` : 'Ton ennemi a frappé.'; },
  c: [
    ['Riposter', (s, c) => { const r = r3Find(c.id); if (!r) return ['Bon.', 'n']; r.nemLvl = (r.nemLvl || 5) + 1; if (chance(.55)) { fx({ happy: 7 }); r.nemW = (r.nemW || 0) + 1; return [pick([`Tu as rendu la monnaie à ${r.first}. Avec les intérêts. Tu dors comme un bébé.`, `Ta riposte a été parfaite. ${r.first} a passé la semaine à se demander qui avait fait ça. Tu as fait ça.`]), 'g']; } fx({ happy: -5 }); return [`Ta riposte s'est retournée contre toi. ${r.first} a eu le dernier mot, et un témoin.`, 'b']; }],
    ['Ignorer, avec classe', (s, c) => { const r = r3Find(c.id); if (r) r.nemLvl = Math.max(0, (r.nemLvl || 5) - 2); fx({ happy: -2 }); return ['Tu n\'as rien dit. Ça te ronge un peu. Mais tu es au-dessus de ça. Tu te le répètes souvent.', 'n']; }]
  ] });
ev({ id: 'r3_nem_retour', title: 'Le retour de l\'ennemi',
  t: (s, c) => { const r = r3Find(c.id); return r ? pick([ag(r, `Des années après l'école, tu tombes sur ${r.first}. Il est devenu ton nouveau patron. Ce sourire. Toujours le même.`, `Des années après l'école, tu tombes sur ${r.first}. Elle est devenue ta nouvelle patronne. Ce sourire. Toujours le même.`), `Des années après l'école, tu tombes sur ${r.first}, qui vient d'emménager dans ta rue. Ce sourire. Toujours le même.`, ag(r, `Des années après l'école, tu tombes sur ${r.first}, assis à côté de toi au mariage d'un ami commun. Ce sourire. Toujours le même.`, `Des années après l'école, tu tombes sur ${r.first}, assise à côté de toi au mariage d'un ami commun. Ce sourire. Toujours le même.`)]) : 'Un retour.'; },
  c: [
    ['Enterrer la hache de guerre', (s, c) => { const r = r3Find(c.id); if (!r) return ['Bon.', 'n']; if (chance(.5)) { r.type = 'friend'; r.rel = 55; r.nemLvl = 0; fx({ happy: 8 }); return [ag(r, `Vous avez parlé. ${r.first} s'est excusé pour l'école. Vous rigolez du croche-pied maintenant. Bizarre, la vie.`, `Vous avez parlé. ${r.first} s'est excusée pour l'école. Vous rigolez du croche-pied maintenant. Bizarre, la vie.`), 'g']; } fx({ happy: -4 }); return [`Tu tends la main. ${r.first} la regarde, sourit, et s'en va. Rien n'a changé.`, 'b']; }],
    ['Reprendre la guerre là où elle s\'était arrêtée', (s, c) => { const r = r3Find(c.id); if (r) r.nemLvl = 8; fx({ happy: 3 }); return ['Round deux. Tu as attendu ça toute ta vie.', 'n']; }]
  ] });
function r3NemYear() {
  const r = r3Nem(); if (!r) return; const p = S.p;
  if (r.nemSrc === 'enfance' && p.age >= 25 && !r.back) { r.back = 1; queue('r3_nem_retour', { id: r.id }); return; }
  if (chance(.15 + (r.nemLvl || 5) * .03)) queue('r3_nem_strike');
  if ((r.nemW || 0) >= 5 && !r.done) { r.done = 1; r.alive = false; r.type = 'gone'; fx({ happy: 15 }); say(`${r.first} a fini par déménager à l'autre bout du pays. Tu as gagné la guerre. Tu as ouvert une bouteille.`, 'g', 'Ennemi juré'); }
}

/* ================= LA BANDE DE POTES ================= */
const BAND_NAMES = () => yearNow() >= 1990 ? ['Les Bras Cassés', 'La Team Kebab', 'Les Daronnes', 'Le Gang des Chaussettes', 'Les Inséparables'] : yearNow() >= 1900 ? ['Les Joyeux Lurons', 'La Bande à Dédé', 'Les Copains d\'abord', 'Les Rois du Comptoir'] : ['La Confrérie du Pichet', 'Les Gais Compagnons', 'La Joyeuse Compagnie'];
ev({ id: 'r3_band_name', title: 'Ta bande',
  init: () => { const N = BAND_NAMES(); const a = pick(N); let b = pick(N); while (b === a && N.length > 1) b = pick(N); return { a, b }; },
  t: () => `Vous êtes ${r3Band().length + 1}, vous êtes toujours ensemble, il vous faut un nom. Le débat dure trois heures.`,
  c: [
    [(s, c) => `« ${c.a} »`, (s, c) => r3BandMake(c.a)],
    [(s, c) => `« ${c.b} »`, (s, c) => r3BandMake(c.b)]
  ] });
function r3BandMake(n) { S.p.flags.band = { n, y: yearNow() }; fx({ happy: 8 }); return [`${n} est née. Vous avez même fait un tampon. Personne ne sait à quoi il sert.`, 'g']; }
ACTIVITIES.push(
  { id: 'r3_band', cat: 'fun', ic: 'users', n: () => S.p.flags.band ? `Soirée avec ${S.p.flags.band.n}` : 'Monter ta bande de potes', d: () => S.p.flags.band ? 'Ta bande, tes galères' : 'Il te faut au moins deux potes', w: 'free', ok: p => p.age >= 10 && (!!p.flags.band || rels('friend').length >= 2), why: () => S.p.age < 10 ? 'Dès 10 ans' : 'Il te faut au moins deux potes', run: () => {
    const p = S.p;
    if (!p.flags.band) { rels('friend').sort((a, b) => b.rel - a.rel).slice(0, 4).forEach(f => f.band = 1); queue('r3_band_name'); return ['', 'q']; }
    if (lim('r3_band', 3)) return ['La bande a besoin de récupérer.', 'x'];
    if (!r3Band().length) { p.flags.band = null; return ['Ta bande s\'est dissoute. Plus personne. Il faudra en monter une nouvelle.', 'b']; }
    queue('r3_band_soiree'); return ['', 'q'];
  } },
  { id: 'r3_coloc', cat: 'maison', ic: 'home', from: 1850, n: () => rels('coloc').length ? 'Quitter la coloc' : 'Prendre une coloc', d: () => rels('coloc').length ? 'Retrouver le calme (et payer plus cher)' : 'Payer moins cher, vivre plus fort', w: 'free', ok: p => p.age >= 17 && !p.prison && !(partner() && partner().cohab) && !rels('spouse').length, why: () => S.p.age < 17 ? 'Dès 17 ans' : 'Pas quand tu vis en couple', run: () => {
    if (rels('coloc').length) { rels('coloc').forEach(c => { c.type = 'friend'; c.rel = clamp(c.rel - 5); }); fx({ happy: 3 }); return ['Tu quittes la coloc. Le silence, enfin. Tu entends ton frigo ronronner. Il est plein, et c\'est à toi.', 'g']; }
    r3ColocMake(); return [`Tu emménages en coloc avec ${rels('coloc').map(c => c.first).join(' et ')}. ${pick(['Le frigo a déjà trois étagères avec des noms dessus.', 'Il y a un tableau des tâches. Personne ne le regarde.'])}`, 'n'];
  } }
);
const COLOC_T = ['bordel', 'fetard', 'radin', 'parfait'];
function r3ColocMake() { const p = S.p; for (let i = 0; i < 2; i++) { const o = npc(null, Math.max(17, p.age - 3), p.age + 5); addRel(Object.assign(o, { type: 'coloc', rel: rnd(45, 65), colT: COLOC_T[(i + rnd(0, 3)) % 4] })); } }
ev({ id: 'r3_band_soiree', title: 'Soirée avec la bande',
  init: () => ({ k: pick(['road', 'resto', 'secret', 'dispute']) }),
  t: (s, c) => { const B = r3Band(), a = B[0], n = S.p.flags.band ? S.p.flags.band.n : 'la bande'; if (!a) return 'Soirée.'; return c.k === 'road' ? (yearNow() >= 1950 ? `Avec ${n}, vous décidez sur un coup de tête de partir en road trip. La voiture de ${a.first} a 300 000 km. Personne n'a de plan.` : `Avec ${n}, vous décidez sur un coup de tête de partir à l'aventure. La charrette de ${a.first} a une roue qui grince. Personne n'a de plan.`) : c.k === 'resto' ? `Resto avec ${n}. L'addition arrive. ${a.first} a « oublié son portefeuille ». Encore.` : c.k === 'secret' ? `Soirée avec ${n}. À 3 h du matin, ${a.first} lâche une bombe : ${pick([`${ag(a, 'il', 'elle')} sort avec ton ex`, `${ag(a, 'il', 'elle')} part vivre à l'étranger`, `${ag(a, 'il', 'elle')} a gagné au loto et ne vous a rien dit`])}.` : `Soirée avec ${n}. Ça part en débat sur ${pick(['la meilleure pizza', 'qui a raison dans une vieille embrouille de 2012', 'qui paye la prochaine tournée'])}. Le ton monte.`; },
  c: [
    ['Foncer, la bande avant tout', (s, c) => { const B = r3Band(); B.forEach(f => f.rel = clamp(f.rel + 5)); if (c.k === 'dispute' && chance(.4)) { const a = B[0]; if (a) { a.rel = clamp(a.rel - 20); if (a.rel < 25) { a.band = 0; return [`${a.first} a claqué la porte et quitté la bande. Sur un débat de pizza. Respect.`, 'b']; } } } fx({ happy: 9 }); return [c.k === 'road' ? 'Trois jours de route, deux pannes, une nuit dans un champ. Vous en parlerez encore à 80 ans.' : c.k === 'resto' ? 'Tu as payé pour tout le monde. Encore. Mais quelle soirée.' : c.k === 'secret' ? 'Vous avez tous hurlé, puis tout le monde s\'est pris dans les bras. La bande tient bon.' : 'Ça a gueulé, puis vous avez fini par commander à manger. Personne n\'a gagné. Tout le monde est content.', 'g']; }],
    ['Prendre du recul', (s, c) => { fx({ happy: 1 }); r3Band().forEach(f => f.rel = clamp(f.rel - 2)); return ['Tu es rentré·e plus tôt. Le lendemain, tu découvres sur les photos que tu as raté LA soirée de l\'année.', 'n']; }]
  ] });
ev({ id: 'r3_band_traitre', a: [14, 70], w: 1, if: () => r3Band().length >= 2, title: 'Trahison dans la bande',
  init: () => ({ id: pick(r3Band()).id, w: pick(['a révélé ton plus gros secret à tout le monde', 'a organisé une soirée de la bande sans toi', 'a dit du mal de toi dans ton dos, et tout t\'est revenu aux oreilles']) }),
  t: (s, c) => { const r = r3Find(c.id); return r ? `${r.first} ${c.w}.` : 'Une trahison.'; },
  c: [
    ['L\'exclure de la bande', (s, c) => { const r = r3Find(c.id); if (r) { r.band = 0; r.rel = clamp(r.rel - 30); } fx({ happy: 3 }); return ['Vote à main levée. Unanime. La bande continue sans traître.', 'n']; }],
    ['Lui laisser une chance', (s, c) => { const r = r3Find(c.id); if (r) r.rel = clamp(r.rel + 5); fx({ happy: -2 }); return ['Tu as pardonné. Ça a été gênant pendant trois soirées. Puis c\'est passé.', 'n']; }]
  ] });

/* ================= LA COLOC : chaque année ================= */
ev({ id: 'r3_coloc_ev', title: 'La vie en coloc',
  init: () => { const c = pick(rels('coloc')); return { id: c && c.id, t: c ? c.colT : 'bordel' }; },
  t: (s, c) => { const r = r3Find(c.id); if (!r) return 'La coloc.'; return { bordel: `${r.first} n'a pas fait la vaisselle depuis trois semaines. Quelque chose a poussé dans une casserole. Ça bouge.`, fetard: `${r.first} organise une fête dans l'appart. Un mardi. Sans prévenir. Il y a quelqu'un dans ta baignoire.`, radin: `${r.first} a mangé ton fromage, ton jambon et tes yaourts. Mais a mis une étiquette sur son propre beurre.`, parfait: `${r.first} est le coloc parfait : propre, discret, gentil. Trop parfait. Cette nuit, à 4 h du matin, tu as entendu quelqu'un parler à une plante dans sa chambre.` }[c.t]; },
  c: [
    ['Faire une réunion de coloc', (s, c) => { const r = r3Find(c.id); if (chance(.5)) { if (r) r.rel = clamp(r.rel + 6); fx({ happy: 3 }); return ['Réunion, tableau des tâches, promesses. Ça a tenu une semaine entière. Un record.', 'g']; } if (r) r.rel = clamp(r.rel - 8); fx({ happy: -3 }); return ['La réunion a fini en règlement de comptes sur une histoire de PQ de 2019. Ambiance.', 'b']; }],
    ['Laisser un mot passif-agressif', (s, c) => { const r = r3Find(c.id); if (r) r.rel = clamp(r.rel - 4); fx({ happy: 2 }); return ['« Coucou ! Petit rappel : la vaisselle ne se fait pas toute seule 🙂 ». Le mot est toujours sur le frigo. La vaisselle aussi.', 'n']; }],
    ['Rejoindre le délire', (s, c) => { const r = r3Find(c.id); if (r) r.rel = clamp(r.rel + 8); fx({ happy: 6, health: -2 }); return [c.t === 'fetard' ? 'Tu as rejoint la fête. À 5 h, tu jouais de la casserole sur le balcon. Les voisins ont appelé la police. Belle soirée.' : 'Tu as décidé de vivre comme ton coloc. L\'appart est devenu une jungle. Vous êtes très heureux.', 'n']; }]
  ] });
ev({ id: 'r3_coloc_fac', title: 'Une coloc d\'étudiants',
  t: () => 'Tu commences tes études. Une annonce : « Cherche coloc sympa, appart lumineux, loyer partagé. » Lumineux, c\'est parce qu\'il manque un volet.',
  c: [
    ['Emménager', () => { r3ColocMake(); fx({ happy: 6 }); return [`Te voilà en coloc avec ${rels('coloc').map(c => c.first).join(' et ')}. Pâtes au ketchup, soirées et révisions la veille des examens.`, 'g']; }],
    ['Rester chez tes parents', () => { fx({ happy: -2, money: r3Cost(400) }); return ['Tu restes chez tes parents. Tu économises. Tu entends ta mère t\'appeler pour manger à 19 h pile.', 'n']; }]
  ] });

/* ================= LA FAMILLE ÉLARGIE ================= */
function r3RelActs(r, base) {
  if (!r.alive) return base;
  const p = S.p, y = yearNow(), L = [], tag = k => lim('r3' + r.id + k, 1);
  if (r.type === 'enemy') {
    L.push({ n: 'Te venger', danger: 1, d: 'Œil pour œil, rayure pour rayure', run: () => {
      if (tag('venge')) return ['Tu t\'es déjà vengé·e cette année. Laisse refroidir.', 'x'];
      r.nemLvl = (r.nemLvl || 5) + 1;
      if (chance(.2)) { const f = r3Cost(300); fx({ money: -f, happy: -5 }); return [`Flagrant délit. ${r.first} a porté plainte. Amende : ${fmt(f)}.`, 'b']; }
      r.nemW = (r.nemW || 0) + 1; fx({ happy: 7 });
      return [pick([`Tu as abonné ${r.first} à quinze magazines de tricot. ${ag(r, 'Il', 'Elle')} ne saura jamais que c'est toi.`, `Tu as dit à tout le quartier que ${r.first} ne trie pas ses déchets. Sa réputation est en ruine.`, `Tu as offert à ${r.first} un cadeau anonyme : un poisson mort, caché dans sa boîte aux lettres. Classique.`]), 'g'];
    } });
    L.push({ n: 'Proposer la paix', d: 'Tendre la main, prendre le risque', run: () => {
      if (tag('paix')) return ['Tu as déjà essayé cette année.', 'x'];
      if (chance(.25 + Math.max(0, 6 - (r.nemLvl || 5)) * .07)) { r.type = 'friend'; r.rel = 50; r.nemLvl = 0; fx({ happy: 10 }); return [`Contre toute attente, ${r.first} accepte. Vous avez bu un verre. Vous avez découvert que vous détestez les mêmes gens. C'est le début d'une amitié.`, 'g']; }
      fx({ happy: -4 }); r.nemLvl = (r.nemLvl || 5) + 1; return [`${r.first} a ri. Longtemps. Puis a raconté à tout le monde que tu avais craqué.`, 'b'];
    } });
  }
  if (r.type === 'friend' && p.age >= 16) {
    L.push({ n: 'Partir en vacances ensemble', d: 'Rien de tel pour tester une amitié', run: () => {
      if (tag('vac')) return ['Vous êtes déjà partis cette année.', 'x'];
      const e = pay(r3Cost(600)); if (e) return [e, 'x'];
      if (chance(.3)) { r.rel = clamp(r.rel - 10); fx({ happy: -2 }); return [pick([`Une semaine avec ${r.first}, qui se lève à 6 h pour courir et veut que tu viennes. L'amitié a survécu. De justesse.`, `Une semaine avec ${r.first}, qui met trois heures dans la salle de bain. L'amitié a survécu. De justesse.`, `Une semaine avec ${r.first}, qui compte chaque euro dépensé dans un carnet. L'amitié a survécu. De justesse.`]), 'n']; }
      r.rel = clamp(r.rel + 12); fx({ happy: 10 }); return [`Vacances avec ${r.first}. ${pick(['Fous rires, coups de soleil, et une histoire que vous ne raconterez à personne.', 'Vous avez dormi sur une plage parce que vous aviez perdu la clé de la location. Meilleures vacances de ta vie.'])}`, 'g'];
    } });
    if (!partnerOf(r)) L.push({ n: 'Lui présenter quelqu\'un', d: 'Jouer les entremetteurs', run: () => {
      if (tag('caser')) return ['Tu as déjà joué les entremetteurs cette année.', 'x'];
      r.r3love = 1;
      if (chance(.45)) { r.rel = clamp(r.rel + 10); fx({ happy: 6 }); return [`Tu as présenté ${r.first} à une connaissance. Ça a marché ! Ils sont ensemble. Tu exigeras d'être témoin.`, 'g']; }
      r.rel = clamp(r.rel - 4); return [`Le rencard que tu as organisé pour ${r.first} a été une catastrophe. Tu en entendras parler pendant des années.`, 'b'];
    } });
  }
  if (r.type === 'au') L.push({ n: 'Parler politique avec', danger: 1, d: 'Mauvaise idée garantie', run: () => {
    if (tag('pol')) return ['Une fois par an, c\'est déjà trop.', 'x'];
    if (chance(.6)) { r.rel = clamp(r.rel - 10); fx({ happy: -3 }); return [ag(r, `Ça a commencé par la météo, ça a fini en hurlements. ${r.first} a une théorie sur tout, et il a des documents.`, `Ça a commencé par la météo, ça a fini en hurlements. ${r.first} a une théorie sur tout, et elle a des documents.`), 'b']; }
    r.rel = clamp(r.rel + 6); return [`Étonnamment, ${r.first} et toi êtes d'accord sur tout. Ça t'inquiète un peu.`, 'n'];
  } });
  if (r.type === 'cousin' && p.age >= 18) L.push({ n: 'Comparer vos vies', d: 'Spoiler : tu vas perdre', run: () => {
    if (tag('compare')) return ['Tu t\'es déjà assez comparé·e pour cette année.', 'x'];
    const rich = chance(.6);
    if (rich) { fx({ happy: -5 }); return [`${r.first} : ${pick(['maison avec piscine, trois enfants parfaits, et un poste de directeur', 'un marathon couru, une entreprise montée, un livre publié', 'marié à quelqu\'un de célèbre, et une ferme bio en Toscane'])}. Toi : ${pick(['tu as fini une série', 'tu as réussi à faire tes impôts à l\'heure', 'tu as un cactus qui ne meurt pas'])}.`, 'b']; }
    fx({ happy: 5 }); return [`Pour une fois, c'est la vie de ${r.first} qui est en vrac. Tu ne devrais pas te sentir mieux. Tu te sens mieux.`, 'n'];
  } });
  if (r.type === 'gp') {
    L.push({ n: 'Écouter ses histoires', d: 'Ce qu\'on ne lit pas dans les livres', run: () => {
      if (tag('histoire')) return [`${r.first} t'a déjà raconté toutes ses histoires cette année. Deux fois.`, 'x'];
      r.rel = clamp(r.rel + 8); fx({ happy: 4, smarts: 1 });
      const born = yearNow() - r.age;
      return [born < 1930 && born > 1890 ? `${r.first} te raconte la guerre, les tickets de rationnement et le premier poste de radio du village. Tu ne savais rien de tout ça.` : born >= 1930 && born < 1960 ? `${r.first} te raconte les bals du samedi soir, la première télé du quartier et comment ${ag(r, 'il a rencontré ta grand-mère', 'elle a rencontré ton grand-père')}.` : `${r.first} te raconte sa jeunesse. Tout était mieux avant, sauf la médecine, le confort et à peu près tout le reste.`, 'g'];
    } });
    if (y >= 1950 && r.age >= 80 && p.age >= 30) L.push({ n: 'L\'installer en maison de retraite', danger: 1, d: 'Une décision qui pèse', run: () => {
      r.ehpad = 1; r.rel = clamp(r.rel - 20); fx({ happy: -6 });
      return [`${r.first} t'a regardé·e partir depuis la fenêtre. La semaine suivante, ${ag(r, 'il', 'elle')} dirigeait déjà le club de belote et avait un fan-club.`, 'n'];
    } });
  }
  if (r.type === 'sib') {
    if (p.age >= 12 && p.age <= 18) L.push({ n: 'Lui demander de te couvrir', d: 'Une sortie en douce, un alibi', run: () => {
      if (tag('couvre')) return ['Tu as déjà utilisé ton joker cette année.', 'x'];
      if (r.rel >= 50 && chance(.7)) { r.rel = clamp(r.rel + 3); fx({ happy: 6 }); return [`${r.first} t'a servi d'alibi comme un pro. Tu lui dois une faveur, et on te le rappellera à vie.`, 'g']; }
      r.rel = clamp(r.rel - 6); rels('parent').forEach(x => x.rel = clamp(x.rel - 4)); fx({ happy: -4 }); return [`${r.first} a tout balancé au premier interrogatoire. Traître.`, 'b'];
    } });
    if (p.age >= 25 && rels('parent').length) L.push({ n: 'Cadeau commun pour les parents', d: 'Organisé ensemble, payé… à peu près ensemble', run: () => {
      if (tag('cadeau')) return ['Vous avez déjà fait un cadeau commun cette année.', 'x'];
      const e = pay(r3Cost(150)); if (e) return [e, 'x'];
      rels('parent').forEach(x => x.rel = clamp(x.rel + 6));
      if (chance(.4)) { r.rel = clamp(r.rel - 6); return [`Le cadeau a plu. Mais ${r.first} ne t'a jamais remboursé sa part. Tu tiens un compte.`, 'n']; }
      r.rel = clamp(r.rel + 6); fx({ happy: 4 }); return [`Vous avez offert ${pick(['un week-end en amoureux', 'un album photo de famille', 'un cours de cuisine'])} à vos parents. Ils ont pleuré. Vous aussi, un peu.`, 'g'];
    } });
  }
  return base.concat(L);
}
relActions = (orig => r => r3RelActs(r, orig(r)))(relActions);
const partnerOf = r => !!r.r3love;

/* ---------- Les grandes fêtes ---------- */
ev({ id: 'r3_fete', a: [6, 90], w: 1, if: () => rels('parent|sib|au|cousin|gp|kid').length >= 3, title: 'La grande fête de famille',
  init: () => { const au = rels('au')[0] || rels('cousin')[0]; return { f: r3Fete(), n: au ? au.first : null, id: au ? au.id : null }; },
  t: (s, c) => `Pour ${c.f}, toute la famille est réunie. ${c.n ? `${c.n} a déjà pris trois verres et lance : « Bon, on parle de politique ? »` : 'Quelqu\'un lance : « Bon, on parle de politique ? »'} Silence de mort autour de la table.`,
  c: [
    ['Changer de sujet en urgence', (s, c) => { fx({ happy: 4 }); rels('parent|sib').forEach(x => x.rel = clamp(x.rel + 2)); return ['« Et sinon, ce gâteau, il est fait maison ? » Tu as sauvé la fête. Ta mère te fait un clin d\'œil.', 'g']; }],
    ['Foncer dans le débat', (s, c) => { const r = c.id && r3Find(c.id); if (r) r.rel = clamp(r.rel - 10); fx({ happy: chance(.5) ? 4 : -5 }); return ['Le débat a duré quatre heures. Personne n\'a changé d\'avis. Ta grand-mère s\'est endormie. Les enfants ont mangé tout le dessert.', 'n']; }],
    ['Offrir tes cadeaux pour faire diversion', (s, c) => { fx({ happy: 2 }); return [pick(['Tu offres à chacun le même cadeau, acheté en lot. Personne n\'est dupe. Mais ça a marché.', 'Ton cadeau était nul, mais tout le monde a ri. Débat évité.']), 'n']; }]
  ] });
ev({ id: 'r3_naissance', a: [20, 60], w: 3, if: () => rels('kid').some(k => k.age <= 1 && !k.r3bap) && (rels('friend').length + rels('sib').length) > 0, title: 'Parrain, marraine',
  init: () => { const k = rels('kid').find(k => k.age <= 1 && !k.r3bap); if (k) k.r3bap = 1; const cand = rels('sib').concat(rels('friend')).sort((a, b) => b.rel - a.rel).slice(0, 2); return { k: k && k.first, a: cand[0] && cand[0].id, b: cand[1] && cand[1].id, chr: r3Chr() }; },
  t: (s, c) => `${c.chr ? 'Le baptême' : 'La fête de naissance'} de ${c.k || 'ton bébé'} approche. Il faut choisir qui sera parrain ou marraine. Les candidats se battent en silence depuis des mois.`,
  c: [
    [(s, c) => { const r = r3Find(c.a); return r ? `Choisir ${r.first}` : 'Choisir quelqu\'un de proche'; }, (s, c) => { const a = r3Find(c.a), b = r3Find(c.b); if (a) a.rel = clamp(a.rel + 15); if (b) b.rel = clamp(b.rel - 10); fx({ happy: 6 }); return [a ? `${a.first} a pleuré de joie.${b ? ` ${b.first} a fait la tête pendant toute la fête.` : ''}` : 'Très belle fête.', 'g']; }],
    [(s, c) => { const r = r3Find(c.b); return r ? `Choisir ${r.first}` : 'Tirer au sort'; }, (s, c) => { const a = r3Find(c.a), b = r3Find(c.b); if (b) b.rel = clamp(b.rel + 15); if (a) a.rel = clamp(a.rel - 10); fx({ happy: 6 }); return [b ? `${b.first} a juré d'être là pour toujours.${a ? ` ${a.first} ne t'a pas adressé la parole de la journée.` : ''}` : 'Le hasard a choisi. Personne n\'est content, donc tout le monde est égal.', 'g']; }]
  ] });
ev({ id: 'r3_obseques', title: 'L\'enterrement',
  t: (s, c) => `À l'enterrement de ${c.n}, toute la famille est là. ${pick(['Le cousin Gérard a ramené sa nouvelle compagne, qui a 25 ans de moins que lui', 'Deux tantes se disputent déjà le service en porcelaine', yearNow() >= 1995 ? 'Quelqu\'un a laissé son téléphone sonner pendant le silence' : 'Quelqu\'un a éternué très fort pendant le silence'])}. Et au fond, quelqu'un que personne ne connaît pleure très fort.`,
  c: [
    ['Aller voir l\'inconnu', (s, c) => { fx({ happy: 2 }); return [pick([`C'était un vieil ami de ${c.n}, d'une autre vie. Il te raconte des histoires que personne ne connaissait. Tu repars avec un autre regard.`, `C'était un ancien amour secret de ${c.n}. Toute la famille fait semblant de ne pas avoir entendu.`]), 'n']; }],
    ['Calmer la dispute sur la porcelaine', (s, c) => { fx({ happy: 1 }); rels('au|cousin').forEach(x => x.rel = clamp(x.rel + 2)); return ['Tu as proposé de tirer au sort. Une des tantes a quand même emporté le sucrier « pour le souvenir ».', 'n']; }],
    ['Faire un discours', (s, c) => { fx({ happy: 4 }); rels('parent|sib').forEach(x => x.rel = clamp(x.rel + 4)); return [`Ton discours sur ${c.n} a fait rire et pleurer en même temps. C'est exactement ce qu'il fallait.`, 'g']; }]
  ] });
relDies = (orig => (r, how) => { const t = r.type, n = r.first; orig(r, how); if (S.p && !S.dead && ['gp', 'au', 'parent'].includes(t) && S.p.age >= 10 && chance(.3)) queue('r3_obseques', { n }); })(relDies);
ev({ id: 'r3_mamie80', a: [8, 60], w: 2, if: () => rels('gp').some(g => g.age >= 78 && g.age <= 85 && !g.r3a), title: 'Les 80 ans',
  init: () => { const g = rels('gp').find(g => g.age >= 78 && g.age <= 85 && !g.r3a); g.r3a = 1; return { id: g.id }; },
  t: (s, c) => { const g = r3Find(c.id); return g ? ag(g, `${g.first} fête ses 80 ans. Toute la famille est là, ${yearNow() >= 1960 ? 'il y a un diaporama de photos' : 'il y a un violoneux'}, et il a décidé de dire enfin ce qu'il pense de chacun.`, `${g.first} fête ses 80 ans. Toute la famille est là, ${yearNow() >= 1960 ? 'il y a un diaporama de photos' : 'il y a un violoneux'}, et elle a décidé de dire enfin ce qu'elle pense de chacun.`) : 'Un anniversaire.'; },
  c: [
    ['Écouter et rire', (s, c) => { const g = r3Find(c.id); if (g) g.rel = clamp(g.rel + 8); fx({ happy: 8 }); return [G(`Sur toi, ${g ? g.first : 'l\'ancêtre'} a dit : « C'est le seul qui m'appelle. » Toute la famille s'est sentie visée. Meilleur anniversaire.`, `Sur toi, ${g ? g.first : 'l\'ancêtre'} a dit : « C'est la seule qui m'appelle. » Toute la famille s'est sentie visée. Meilleur anniversaire.`), 'g']; }],
    ['Faire un discours avant que ça dérape', (s, c) => { const g = r3Find(c.id); if (g) g.rel = clamp(g.rel + 4); fx({ happy: 4 }); return ['Ton discours a été coupé par le gâteau qui a pris feu. 80 bougies, c\'est beaucoup. Les pompiers sont restés pour le dessert.', 'n']; }]
  ] });
ev({ id: 'r3_cousin_star', a: [16, 60], w: 1, once: true, if: () => rels('cousin').length > 0, title: 'Le cousin parfait',
  init: () => ({ id: pick(rels('cousin')).id }),
  t: (s, c) => { const r = r3Find(c.id); return r ? `Tout le monde ne parle que de ${r.first} : ${pick(['un poste prestigieux à l\'étranger', 'un mariage magnifique et un bébé en route', 'un passage à la télé'])}. Ta mère te demande : « Et toi, ça avance ? »` : 'Un cousin.'; },
  c: [
    ['Inventer un truc incroyable', () => { if (chance(.5)) { fx({ happy: 5 }); return ['Tu as dit que tu écrivais un roman. Toute la famille veut le lire. Tu n\'as pas écrit une ligne.', 'n']; } fx({ happy: -5 }); return ['Tu as dit que tu avais une promotion. Ta mère a appelé ton patron pour le féliciter. Gênant.', 'b']; }],
    ['Assumer ta vie', () => { fx({ happy: 3 }); return ['« Ça avance tranquillement. » Ta mère soupire. Mais tu es en paix avec toi-même. Un peu.', 'n']; }]
  ] });

/* ---------- Le moteur annuel ---------- */
function r3Year() {
  const p = S.p; if (!p || S.dead) return;
  r3NemYear();
  if (rels('coloc').length && chance(.5)) queue('r3_coloc_ev');
  if (!rels('coloc').length && !p.flags.r3fac && typeof inSup === 'function' && inSup() && yearNow() >= 1900 && !(partner() && partner().cohab)) { p.flags.r3fac = 1; if (chance(.6)) queue('r3_coloc_fac'); }
  if (p.flags.band) {
    const B = r3Band();
    for (const f of B) if (f.rel < 20 && chance(.4)) { f.band = 0; say(`${f.first} et toi, vous vous êtes perdus de vue. Sans dispute, sans raison. C'est le pire.`, 'n', p.flags.band.n); }
    const y = yearNow() - p.flags.band.y; if (y === 20 && B.length) { fx({ happy: 10 }); say(`${p.flags.band.n} fête ses 20 ans ! Vous vous êtes retrouvés au même endroit qu'au début. Il y a moins de cheveux et plus de ventres, mais c'est la même bande.`, 'g', p.flags.band.n); }
  }
}
crimeYear = (orig => () => { orig(); r3Year(); })(crimeYear);
