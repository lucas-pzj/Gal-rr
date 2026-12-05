/* ===== GALÈRE v3.4 — pouvoir (5) : la noblesse, l'anoblissement et les honneurs ===== */
/* p.noble = { r: rang 0-7, terre, how, y, gen (générations), emp (titre d'Empire), papal, fake, court (titre par mariage), life (titre à vie), arms (blason), motto }
   p.terre = seigneurie possédée (même par un roturier) · p.hon = { lh: grade de la Légion d'honneur, gb: ordre britannique, acad: année d'entrée à l'Académie } */
const NOB_T = {
  FR: [['écuyer', 'noble dame'], ['chevalier', 'dame'], ['baron', 'baronne'], ['vicomte', 'vicomtesse'], ['comte', 'comtesse'], ['marquis', 'marquise'], ['duc', 'duchesse'], ['prince', 'princesse']],
  GB: [['esquire', 'lady'], ['chevalier (Sir)', 'dame (Dame)'], ['baron (Lord)', 'baronne (Lady)'], ['vicomte (Viscount)', 'vicomtesse (Viscountess)'], ['comte (Earl)', 'comtesse (Countess)'], ['marquis (Marquess)', 'marquise (Marchioness)'], ['duc (Duke)', 'duchesse (Duchess)'], ['prince', 'princesse']],
  DE: [['noble (Edler)', 'noble dame (Edle)'], ['chevalier (Ritter)', 'dame'], ['baron (Freiherr)', 'baronne (Freifrau)'], ['vicomte', 'vicomtesse'], ['comte (Graf)', 'comtesse (Gräfin)'], ['margrave (Markgraf)', 'margravine'], ['duc (Herzog)', 'duchesse (Herzogin)'], ['prince (Fürst)', 'princesse (Fürstin)']],
  ES: [['hidalgo', 'hidalga'], ['caballero', 'dama'], ['barón', 'baronesa'], ['vizconde', 'vizcondesa'], ['conde', 'condesa'], ['marqués', 'marquesa'], ['duque', 'duquesa'], ['príncipe', 'princesa']],
  PT: [['fidalgo', 'fidalga'], ['cavaleiro', 'dama'], ['barão', 'baronesa'], ['visconde', 'viscondessa'], ['conde', 'condessa'], ['marquês', 'marquesa'], ['duque', 'duquesa'], ['príncipe', 'princesa']],
  JP: [['membre du kazoku', 'membre du kazoku'], ['membre du kazoku', 'membre du kazoku'], ['baron (danshaku)', 'baronne (danshaku)'], ['vicomte (shishaku)', 'vicomtesse (shishaku)'], ['comte (hakushaku)', 'comtesse (hakushaku)'], ['marquis (kōshaku)', 'marquise (kōshaku)'], ['prince (kōshaku)', 'princesse (kōshaku)'], ['prince (kōshaku)', 'princesse (kōshaku)']],
  ROME: [['chevalier romain (ordre équestre)', 'matrone de l\'ordre équestre'], ['chevalier romain (ordre équestre)', 'matrone de l\'ordre équestre'], ['clarissime (ordre sénatorial)', 'clarissime'], ['clarissime (ordre sénatorial)', 'clarissime'], ['clarissime (ordre sénatorial)', 'clarissime'], ['clarissime (ordre sénatorial)', 'clarissime'], ['patricien', 'patricienne'], ['patricien', 'patricienne']]
};
NOB_T.BE = NOB_T.FR; NOB_T.BR = NOB_T.PT;
const ROMANISH = ['FR', 'ES', 'PT', 'BE', 'CH', 'GB', 'DE'];
const nobTable = (cc, y) => y < 476 ? NOB_T.ROME : (NOB_T[cc] || NOB_T.FR);
function nobT(r, g = S.p.gender, cc = S.p.country, y = yearNow()) { const T = nobTable(cc, y)[Math.max(0, Math.min(7, r))]; return g === 'F' ? T[1] : T[0]; }
/* La noblesse existe-t-elle ici et maintenant ? */
function nobleWorld(cc = S.p.country, y = yearNow()) {
  if (y >= -27 && y < 476) return ROMANISH.includes(cc) && !(cc === 'GB' && (y < 43 || y > 410));
  return { FR: y >= 476, GB: y >= 1066, DE: y >= 800, ES: y >= 711, PT: y >= 1139, BE: y >= 1831, BR: y >= 1822, JP: y >= 1884 && y < 1947 }[cc] || false;
}
/* Qui peut anoblir ? (null : personne, la noblesse est figée ou abolie) */
function grantSrc(cc = S.p.country, y = yearNow()) {
  if (S.alt === cc && S.realm && !S.realm.pre && S.realm.cc === cc) return isMonarch() ? 'toi' : 'ta famille';
  if (y >= -27 && y < 476) return nobleWorld(cc, y) ? 'l\'empereur' : null;
  if (cc === 'FR') return (y >= 1000 && y < 1790) || (y >= 1815 && y < 1848) ? 'le roi' : (y >= 1808 && y < 1815) || (y >= 1852 && y < 1870) ? 'l\'empereur' : null;
  if (cc === 'GB') return y >= 1066 ? 'la Couronne' : null;
  if (cc === 'ES') return y >= 1000 && !(y >= 1873 && y < 1875) && !(y >= 1931 && y < 1975) ? 'le roi' : null;
  if (cc === 'PT') return y >= 1139 && y < 1910 ? 'le roi' : null;
  if (cc === 'BE') return y >= 1831 ? 'le roi' : null;
  if (cc === 'DE') return y >= 800 && y < 1919 ? 'l\'empereur' : null;
  if (cc === 'BR') return y >= 1822 && y < 1890 ? 'l\'empereur' : null;
  if (cc === 'JP') return y >= 1884 && y < 1947 ? 'l\'empereur' : null;
  return null;
}
/* Titres abolis en France : 1790-1807 (sauf titres d'Empire) et 1848-1851, sauf si ta dynastie règne */
function titlesAbolished(n = S.p.noble, y = yearNow(), cc = S.p.country) {
  if (!n || (S.alt === cc && S.realm && !S.realm.pre)) return false;
  if (cc === 'FR') return (y >= 1790 && y < 1814 && !n.emp) || (y >= 1848 && y < 1852);
  return (cc === 'JP' && y >= 1947) || (cc === 'BR' && y >= 1891) || (cc === 'PT' && y >= 1910) || (cc === 'ES' && y >= 1931 && y < 1948);
}
const isNoble = (p = S.p) => !!(p.noble && !p.noble.lost);
function nobleTitle(p = S.p, short) {
  const n = p.noble; if (!n || n.lost) return p.terre ? `${G('Sieur', 'Dame')} ${dOf(p.terre)}` : '';
  const y = yearNow(), base = nobT(n.r, p.gender, n.cc || p.country, y) + (n.emp && n.r >= 1 ? ' de l\'Empire' : '') + (n.papal ? ' romain' + (p.gender === 'F' ? 'e' : '') : '');
  const cc = n.cc || p.country, ter = n.terre && !(y < 476) && cc !== 'JP' ? (cc === 'GB' ? ` of ${n.terre}` : cc === 'DE' ? ` von ${n.terre}` : ' ' + dOf(n.terre)) : '';
  if (!ter && n.r >= 2 && !(y < 476) && !n.court) { const T0 = `${cap1(base.replace(/ \(.*\)$/, ''))} ${cc === 'JP' ? p.last : p.last.replace(/^von /, '')}`; return titlesAbolished(n) ? `Ci-devant ${lc1(T0)}${short ? '' : ' (titres abolis)'}` : T0; }
  const T = n.r >= 1 ? cap1(base) + ter : p.gender === 'F' && ter && cc !== 'GB' && !(y < 476) ? `Noble dame${ter}` : cap1(base) + (ter && cc !== 'GB' ? `, ${G('sieur', 'dame')}${ter}` : '');
  if (titlesAbolished(n)) return short ? `Ci-${G('devant', 'devant')} ${lc1(T)}` : `Ci-devant ${lc1(T)} (titres abolis)`;
  return T;
}
/* « de » avec élision et articles : de Saint-Bris, d'Aubigny, du Plessis, des Ormes, de La Roche */
function dOf(t) { if (/^Le /.test(t)) return 'du ' + t.slice(3); if (/^Les /.test(t)) return 'des ' + t.slice(4); if (/^[AEIOUYÉÈÊÎÔ]/.test(t)) return 'd\'' + t; return 'de ' + t; }
const TERRES = { GB: ['Ashford', 'Thornbury', 'Wyndham', 'Pembridge', 'Kingsmere', 'Blackmoor', 'Hollowell'], DE: ['Falkenstein', 'Rabenau', 'Eichenhof', 'Greifenberg', 'Hohenwald', 'Lindenau'], ES: ['Valdeflores', 'Torrealta', 'Montesclaros', 'Peñarroja', 'Villaverde', 'Altamira'], PT: ['Vila Formosa', 'Monte Alto', 'Quinta das Rosas', 'Valbom'], BR: ['Boa Vista', 'Rio Claro', 'Santa Cruz', 'Bela Vista'], BE: ['Hautbois', 'Rochefontaine', 'Ter Elst', 'Montjardin'], def: ['Montfleury', 'Roquebrune', 'Beauregard', 'Hautecour'] };
function terreName(cc = S.p.country, y = yearNow()) {
  if (cc === 'FR' && FR_ON(y)) {
    const d = frDepOf(S.p) || pick(Object.keys(FR_COM_RAW)), L = frAvail(d, y).filter(e => e.p < 2500 && !e.f.includes('n'));
    if (L.length) return eraName(pick(L).n, y);
  }
  return pick(TERRES[cc] || TERRES.def);
}
/* Le nom avec particule */
function addParticule(terre) {
  const p = S.p, cc = p.country; if (!terre || p.last.includes(terre) || (p.last.match(/ (de|du|des|d') ?/g) || []).length >= 2) return;
  if (cc === 'DE') p.last = `von ${terre}`; else if (['FR', 'BE', 'ES', 'PT', 'BR'].includes(cc)) p.last = `${p.last} ${dOf(terre)}`;
}
/* ---------- Le blason ---------- */
const BL_COL = ['d\'azur', 'de gueules', 'de sinople', 'de sable', 'de pourpre'], BL_MET = ['d\'or', 'd\'argent'];
const BL_CH = [['lion', 'lions', 'm'], ['aigle', 'aigles', 'f'], ['fleur de lys', 'fleurs de lys', 'f'], ['merlette', 'merlettes', 'f'], ['étoile', 'étoiles', 'f'], ['croissant', 'croissants', 'm'], ['coquille', 'coquilles', 'f'], ['tour', 'tours', 'f'], ['besant', 'besants', 'm'], ['rose', 'roses', 'f'], ['sanglier', 'sangliers', 'm'], ['cerf', 'cerfs', 'm'], ['épi de blé', 'épis de blé', 'm'], ['cochon', 'cochons', 'm'], ['escargot', 'escargots', 'm'], ['chou', 'choux', 'm']];
const BL_MOTTO = ['Toujours plus haut', 'Plutôt mourir que travailler', 'Qui s\'y frotte s\'y pique', 'Lentement mais noblement', 'Fidèle jusqu\'au dîner', 'Je maintiendrai (mes privilèges)', 'Honneur, Patrie et Petits fours', 'Nul ne m\'arrête, sauf la goutte', 'Semper altius', 'Nunquam laboro', 'Ad astra per aspera (et par l\'argent)', 'Mieux vaut tard que roturier'];
function makeArms(how) {
  const met = chance(.5), field = met ? pick(BL_MET) : pick(BL_COL), tinc = met ? pick(BL_COL) : pick(BL_MET), ch = pick(how === 'achat' && chance(.4) ? BL_CH.slice(11) : BL_CH.slice(0, 13)), n = pick([1, 1, 2, 3, 3]);
  const nums = ['', 'un', 'deux', 'trois'], one = ch[2] === 'm' ? (/^[aeiouéè]/.test(ch[0]) ? 'à l\'' : 'au ') : (/^[aeiouéè]/.test(ch[0]) ? 'à l\'' : 'à la ');
  const charge = n === 1 ? `${one}${ch[0]}` : `à ${nums[n]} ${ch[1]}`;
  const field2 = cap1(field.replace(/^d'/, 'D\'').replace(/^de /, 'De '));
  return chance(.3) ? `${field2} au chevron ${tinc}, accompagné de trois ${ch[1]} du même` : `${field2} ${charge} ${tinc}`;
}
/* ---------- Accorder, perdre, transmettre ---------- */
function grantNoble(r, how, txt, o = {}) {
  const p = S.p, y = yearNow(), had = p.noble && !p.noble.lost;
  if (had && p.noble.r >= r && !o.force) { if (o.emp) p.noble.emp = 1; return txt ? [txt, 'g'] : null; }
  const terre = o.terre || (had && p.noble.terre) || p.terre || (r >= 2 && !(y < 476) ? terreName() : null);
  p.noble = Object.assign(had ? p.noble : { gen: 1, arms: makeArms(how), motto: pick(BL_MOTTO), y, how, cc: p.country }, { r, terre, lost: 0 }, o.emp ? { emp: 1 } : {}, o.papal ? { papal: 1 } : {}, o.fake ? { fake: 1 } : {}, o.life ? { life: 1 } : {}, o.court ? { court: 1 } : {});
  if (!had) p.noble.how = how;
  if (terre && !o.court && !(y < 476) && !o.noName) addParticule(terre);
  p.flags.noble = 1; p.fame = clamp((p.fame || 0) + 2 + r);
  if (txt) say(txt, 'big', 'Noblesse');
  return null;
}
function loseNoble(why) { const p = S.p; if (!p.noble) return; p.noble.lost = 1; p.flags.noble = 0; if (why) say(why, 'b', 'Noblesse'); }
function nobleInherit(old, kid) {
  const p = S.p, n = old.noble, eldest = old.rels.filter(r => r.type === 'kid' && r.alive).sort((a, b) => (a.gender !== b.gender ? (a.gender === 'M' ? -1 : 1) : 0) || b.age - a.age)[0];
  if (old.terre && !n) p.terre = old.terre;
  if (!n || n.lost || n.life) return;
  const heir = eldest && eldest.id === kid.id && (kid.gender === 'M' || ['GB', 'ES', 'BE'].includes(old.country));
  p.noble = Object.assign({}, n, { r: heir ? n.r : 0, gen: (n.gen || 1) + 1, court: 0 });
  p.flags.noble = 1;
  if (n.terre && heir) p.terre = n.terre;
  say(heir && n.r >= 1 ? `Tu hérites du titre de ton parent : te voilà ${lc1(nobleTitle())}.` : 'Tu es de famille noble. Le titre est allé à l\'aîné, mais la particule, elle, est à toi.', 'n', 'Noblesse');
}
/* ---------- Naître noble ---------- */
const nobleWealthTxt = (w, y) => y >= 1789 || y < 476 ? null : w <= 1 ? 'noblesse désargentée, plus de quartiers de noblesse que d\'écus' : w === 2 ? 'petite noblesse aisée, avec un manoir et trois domestiques' : null;
const nobleBirthOK = (cc, y) => nobleWorld(cc, y);
function styledTitle(r, g, terre, cc, y) { const b = nobT(r, g, cc, y); return !terre || y < 476 || cc === 'JP' ? b : cc === 'GB' ? `${b} of ${terre}` : cc === 'DE' ? `${b} von ${terre}` : `${b} ${dOf(terre)}`; }
function nobleBirth(o, dad, mom) {
  const p = S.p, y = S.date.y, cc = p.country, w = p.wealth, rome = y >= -27 && y < 476;
  if (o.royal || !nobleBirthOK(cc, y)) return null;
  const old = y < 1789 || (cc !== 'FR' && y < 1848);
  if (!chance(o.noble ? 1 : rome ? (w >= 3 ? .6 : 0) : old ? [.03, .03, .1, .85][w] : [0, .01, .05, .3][w])) return null;
  const sibs = p.rels.filter(r => r.type === 'sib'), heir = p.gender === 'M' ? !sibs.some(s => s.gender === 'M') : ['GB', 'ES', 'BE'].includes(cc) && !sibs.length && !old;
  const gen = rnd(3, 14), F = p.gender === 'F';
  if (rome) {
    const R = w >= 3 && chance(.25) ? 6 : 0;
    p.noble = { r: R, terre: null, how: R ? 'patriciat' : 'cens', y, gen, cc, arms: null, motto: pick(BL_MOTTO) };
    dad.job = R ? 'sénateur, d\'une vieille famille patricienne' : 'chevalier romain, dans les affaires'; mom.job = R ? 'matrone patricienne' : 'matrone de l\'ordre équestre';
    p.flags.noble = 1;
    return R ? `Ta famille est patricienne : ses ancêtres, dit-on, ont fondé Rome avec Romulus. Tu porteras la toge à large bande pourpre, et le mépris des parvenus.` : `Ta famille appartient à l'ordre équestre : l'anneau d'or, les places réservées au théâtre, et beaucoup d'argent gagné dans les impôts affermés.`;
  }
  const R = w >= 3 ? pick([2, 3, 4, 4, 5, 5, 6]) : w === 2 ? pick([0, 0, 1, 2]) : 0, terre = terreName(cc, y), r = heir ? R : 0;
  const abol = titlesAbolished({}, y, cc), ttl = g => (abol ? 'ci-devant ' : '') + styledTitle(R, g, terre, cc, y);
  dad.job = w <= 1 ? `hobereau ruiné, ${ttl('M')}` : old ? ttl('M') : `${dad.job}, et ${ttl('M')}`; mom.job = old || w <= 1 ? (R >= 1 ? nobT(R, 'F', cc, y) : 'noble dame') : mom.job;
  const part = y >= 1150 && cc !== 'GB' && cc !== 'JP';
  if (part) { const L = cc === 'DE' ? `von ${terre}` : `${p.last} ${dOf(terre)}`; if (!p.last.includes(terre)) { p.last = L; dad.last = L; sibs.forEach(s => { s.last = L; }); } }
  p.noble = { r, terre: heir ? terre : null, how: 'naissance', y, gen, cc, arms: makeArms('naissance'), motto: pick(BL_MOTTO) };
  p.flags.noble = 1;
  const who = R >= 2 ? `ton père est ${nobT(R, 'M', cc, y)}` : 'une petite noblesse de province', JP = cc === 'JP';
  const mine = JP ? 'Toi, tu restes membre du kazoku.' : cc === 'GB' ? 'Toi, tu as droit à un « The Honourable » devant ton nom, et c\'est tout.' : y < 1150 ? 'Toi, tu as le sang noble et l\'épée.' : 'Toi, tu as la particule et le blason.';
  const tail = heir && R >= 1 ? ` Comme ${G('aîné', 'aînée')}, tu porteras le titre : on t'appelle déjà « ${G('monsieur le', 'madame la')} ${lc1(nobT(R, p.gender, cc, y)).replace(/ \(.*\)$/, '')} » au berceau.` : R >= 1 ? ` Le titre ira ${sibs.some(s => s.gender === 'M') ? 'à ton frère aîné' : 'à un cousin'}${F && old ? ', les filles n\'héritent pas' : ''}. ${mine}` : '';
  if (JP) return `Ta famille appartient au kazoku, la noblesse impériale : ${R >= 2 ? `ton père est ${nobT(R, 'M', cc, y)} et siège à la Chambre des pairs` : 'une branche cadette, mais titrée'}.` + tail;
  return (old ? `Tu es ${G('né', 'née')} dans la noblesse : ${who}, et la famille remonte à ${gen} générations${w <= 1 ? '. Mais le château prend l\'eau et les créanciers font la queue au pont-levis' : ''}.` : `Ta famille est de vieille noblesse${R >= 2 ? ` : ${who}` : ', petite noblesse de province'}. ${cc === 'FR' && y >= 1814 && y < 1848 ? 'La Révolution a supprimé les privilèges, mais la Restauration a rendu les titres : ton nom ouvre les salons, les ambassades et la Chambre des pairs.' : `${R >= 2 ? 'Le titre ne donne plus aucun droit, mais il ouvre' : 'La particule ne donne plus aucun droit, mais elle ouvre'} beaucoup de portes, et quelques rallyes.`}`) + tail;
}
/* ---------- Prix (en valeur moderne, ramenés à l'époque) ---------- */
const nobPrice = k => Math.round(({ seig: rnd(12, 30) * 100000, savon: rnd(25, 40) * 100000, don: rnd(5, 8) * 100000, erect: 500000, papal: rnd(3, 6) * 100000, fake: rnd(3, 8) * 10000, cour: 50000, train: 30000, eques: 400000 })[k] * polPay() / 100) * 100;
const costCheck = c => S.p.money < c ? `Il te faut ${fmt(c)}.` : '';
/* ---------- Les actions de la noblesse ---------- */
function nobleActions() {
  const p = S.p, y = yearNow(), cc = p.country, n = isNoble() ? p.noble : null, src = grantSrc(), L = [], FR = cc === 'FR', rome = y >= -27 && y < 476;
  if (isRoyal()) return L;
  const add = (o, cond) => { if (cond) L.push(o); };
  /* Rome : les ordres */
  if (rome && !nobleWorld()) return L;
  if (rome) {
    add({ n: 'Entrer dans l\'ordre équestre', d: `Le cens : ${fmt(nobPrice('eques'))} de fortune`, ic: 'crown', run: () => { if (p.money < nobPrice('eques') && p.wealth < 3) return [`Le cens équestre exige ${fmt(nobPrice('eques'))}. Tu ne les as pas.`, 'x']; return [grantNoble(0, 'cens', null, { noName: 1 }) || `Te voilà chevalier romain : anneau d'or au doigt, tunique à bande étroite et places réservées au théâtre. Les plébéiens te détestent.`.replace('chevalier romain', G('chevalier romain', 'matrone de l\'ordre équestre')), 'big']; } }, !n && p.age >= 18);
    add({ n: 'Être admis dans l\'ordre sénatorial', d: 'Il faut avoir siégé au Sénat ou exercé une magistrature', ic: 'crown', run: () => { if (!(p.pol && p.pol.hist.some(h => ['senat_r', 'gouv_prov', 'duumvir', 'edile'].includes(h.id)))) return ['L\'ordre sénatorial est réservé à ceux qui ont exercé une magistrature.', 'x']; grantNoble(2, 'sénat', null, { noName: 1, force: 1 }); return ['Te voilà clarissime : toge à large bande pourpre et sièges au premier rang. Tes ancêtres affranchis se retournent dans leur tombe, de fierté.', 'big']; } }, (!n || n.r < 2) && p.age >= 25);
    return L;
  }
  const general = () => {
    add({ n: 'Provoquer un rival en duel', d: y >= 1626 && y < 1790 ? 'Interdit depuis Richelieu : la mort ou l\'échafaud' : 'Une question d\'honneur', ic: 'shield', danger: 1, run: () => duel() }, (n || y >= 1789) && y >= 1500 && y < 1914 && p.age >= 16 && p.gender === 'M');
    add({ n: 'Acheter un titre de fantaisie', d: `Un « marquis » imprimé dans une officine : ${fmt(nobPrice('fake'))}`, ic: 'gem', run: () => { const c = nobPrice('fake'), e = costCheck(c); if (e) return [e, 'x']; fx({ money: -c }); grantNoble(rnd(3, 5), 'faux', null, { fake: 1, terre: terreName() }); return [`Contre ${fmt(c)}, une officine te fournit un diplôme de ${lc1(nobT(p.noble.r))}, un blason et une généalogie remontant aux croisades. Tout est faux, mais l'encre est belle.`, 'n']; } }, !n && y >= 1870 && p.age >= 21 && ['FR', 'BE', 'CH', 'ES', 'PT', 'DE', 'GB', 'CA', 'US', 'AU', 'BR'].includes(cc));
    add({ n: n && n.r >= 1 ? 'Renoncer à tes titres' : 'Renoncer à ta noblesse', d: y < 1789 ? G('Redevenir roturier', 'Redevenir roturière') : G('Redevenir un citoyen ordinaire', 'Redevenir une citoyenne ordinaire'), ic: 'fire', danger: 1, run: () => { loseNoble(); return [y >= 1789 && y < 1800 ? 'Tu brûles tes titres en place publique et tu plantes un arbre de la Liberté. Le comité de quartier t\'applaudit, et te garde à l\'œil.' : 'Tu renonces à tes titres. Ta tante douairière ne te parle plus.', 'n']; } }, !!n && !n.fake);
    return L;
  };
  if (!nobleWorld()) return general();
  /* Seigneurie (même pour un roturier) */
  add({ n: 'Acheter une seigneurie', d: `Une terre, un château, des droits : ${fmt(nobPrice('seig'))}`, ic: 'leaf', run: () => buySeig() }, !p.terre && y >= 1000 && y < 1790 && p.age >= 18 && !(cc === 'FR' && titlesAbolished({})));
  /* Devenir noble */
  if (!n) {
    add({ n: 'Acheter une charge de secrétaire du roi', d: `La « savonnette à vilain » : noble du jour au lendemain, ${fmt(nobPrice('savon'))}`, ic: 'briefcase', run: () => { const c = nobPrice('savon'), e = costCheck(c); if (e) return [e, 'x']; fx({ money: -c }); grantNoble(0, 'charge'); return [`Tu achètes une charge de secrétaire du roi pour ${fmt(c)}. Tu ne feras rien, mais tu es noble. On appelle ça une « savonnette à vilain » : elle lave la roture.`, 'big']; } }, FR && y >= 1484 && y < 1790 && p.age >= 21);
    add({ n: 'Solliciter des lettres d\'anoblissement', d: `Le bon vouloir ${deArt(src || 'le roi')}`, ic: 'pen', menu: () => [{ n: 'Faire valoir tes services', d: lettresChanceTxt(0), run: () => askLettres(0) }, { n: 'Accompagner ta demande d\'un « don » au trésor', d: `${fmt(nobPrice('don'))} · ${lettresChanceTxt(.25)}`, run: () => askLettres(.25) }] }, !!src && p.age >= 21 && src !== 'toi');
    add({ n: 'Te faire adouber', d: 'L\'épée, l\'accolade et le titre de chevalier', ic: 'shield', run: () => adoub() }, y >= 1000 && y < 1500 && p.gender === 'M' && p.age >= 15 && p.age <= 30);
    add({ n: 'Acheter un titre pontifical', d: `Le pape fait des comtes romains, contre de « bonnes œuvres » : ${fmt(nobPrice('papal'))}`, ic: 'crown', run: () => { const c = nobPrice('papal'), e = costCheck(c); if (e) return [e, 'x']; if (lim('nob_pape', 1)) return ['Le Vatican étudie déjà ton dossier.', 'x']; fx({ money: -c }); if (chance(.7)) { grantNoble(4, 'pape', null, { papal: 1 }); return [`Le pape te fait comte romain pour services rendus à l'Église (en clair : ${fmt(c)}). ${(y >= 1870 || (y >= 1848 && y < 1852)) && cc === 'FR' ? 'Le titre n\'est pas reconnu par la République' : 'C\'est un titre étranger'}, mais il fait très bien sur les cartes de visite.`.replace('comte romain', G('comte romain', 'comtesse romaine')), 'big']; } return ['Le Vatican a pris ton argent et t\'a envoyé une image pieuse. Pas de titre.', 'b']; } }, ['FR', 'BE', 'ES', 'PT'].includes(cc) && y >= 1831 && y < 1969 && p.age >= 30);
    add({ n: 'Épouser un titre', d: 'Une famille noble ruinée cherche un parti riche', ic: 'heart', run: () => { if (lim('nob_mar', 1)) return ['Les marieuses n\'ont personne d\'autre cette année.', 'x']; queue('nob_mariage'); return ['', 'q']; } }, y >= 1000 && y < 1960 && p.age >= 18 && !rels('spouse').length && (p.wealth >= 2 || p.money > 200000 * polPay()));
  } else if (!n.fake) {
    const nr = n.r < 2 ? 2 : n.r + 1;
    const modern = y >= 1790 || !['FR', 'BE'].includes(cc);
    add({ n: modern ? `Solliciter le titre de ${nobT(nr).replace(/ \(.*\)$/, '')}` : `Faire ériger ta terre en ${['', '', 'baronnie', 'vicomté', 'comté', 'marquisat'][nr] || 'marquisat'}`, d: `Lettres patentes : ${fmt(nobPrice('erect') * nr)} et la faveur ${deArt(src || 'le roi')}`, ic: 'crown', run: () => erect(nr) }, !!src && src !== 'toi' && nr <= 5 && !titlesAbolished() && (modern || !!(n.terre || p.terre)));
    add({ n: 'Être présenté à la cour', d: `Les honneurs de la cour, avec un habit à ${fmt(nobPrice('cour'))}`, ic: 'users', run: () => presentCour() }, FR && y >= 1682 && y < 1790 && !p.flags.presente && p.age >= 16);
    add({ n: 'Mener grand train', d: `Carrosses, laquais, bals : ${fmt(nobPrice('train'))} par an`, ic: 'gem', run: () => { if (lim('nob_train', 1)) return ['Ton intendant te supplie d\'attendre l\'an prochain.', 'x']; const c = nobPrice('train'), e = costCheck(c); if (e) return [e, 'x']; fx({ money: -c, happy: 8 }); if (p.pol) p.pol.pop = clamp(p.pol.pop + 3); return [pick(['Douze laquais en livrée, un carrosse doré, et un bal où tout le monde a dansé le menuet de travers.', 'Tu offres une chasse à courre et un souper aux chandelles. Tes créanciers sont invités aussi, pour les calmer.']), 'g']; } }, y >= 1000 && y < 1914 && p.age >= 16);
  }
  return general();
}
function lettresChance(b) {
  const p = S.p, pol = p.pol || {}, y = yearNow();
  return Math.max(.02, Math.min(.9, .05 + (p.fame || 0) / 200 + (pol.maxL || 0) * .05 + (pol.off ? .08 : 0) + (p.job && MILJOB.test(p.job.title) ? .1 : 0) + (p.flags.legend ? .15 : 0) + (p.flags.belleFam ? .12 : 0) + (p.terre ? .08 : 0) + b + (y >= 1815 && y < 1870 ? -.05 : 0)));
}
const lettresChanceTxt = b => chanceLbl(lettresChance(b));
function askLettres(b) {
  const p = S.p, y = yearNow(), src = grantSrc();
  if (lim('nob_lettres', 1)) return ['Ta supplique est déjà sur le bureau du chancelier. Patience.', 'x'];
  if (b) { const c = nobPrice('don'), e = costCheck(c); if (e) return [e, 'x']; fx({ money: -c }); }
  if (chance(lettresChance(b))) {
    const r = p.country === 'JP' ? 2 : p.country === 'GB' ? 1 : (p.fame || 0) >= 70 && ['BE', 'ES'].includes(p.country) ? 2 : 0;
    grantNoble(r, 'lettres');
    return [`${cap1(src)} ${y < 1800 ? 'signe tes lettres d\'anoblissement, scellées de cire verte' : 'signe tes lettres patentes'} : te voilà ${lc1(nobleTitle())}${r === 0 ? ' (noble, sans titre)' : ''}. ${pick(['Tu as fait encadrer le parchemin au-dessus de la cheminée.', 'Tes voisins t\'appellent désormais « monseigneur », avec un sourire en coin.', 'Le généalogiste t\'a déjà trouvé un ancêtre croisé. Il l\'a inventé, mais c\'est cadeau.'])}`, 'big'];
  }
  return [pick(['Ta supplique se perd entre deux bureaux. On te fait savoir que « le moment n\'est pas venu ».', 'Refus poli : tes services sont jugés « honorables, mais ordinaires ».']), 'b'];
}
function buySeig() {
  const p = S.p, y = yearNow(), c = nobPrice('seig'), e = costCheck(c); if (e) return [e, 'x'];
  fx({ money: -c });
  const t = terreName(), def = ASSETS.find(a => a.k === 'land' && /Fief/.test(a.n));
  const a = addAsset({ k: 'land', n: `Seigneurie ${dOf(t)}`, def, value: c, cost: c }); a.rented = true; a.seig = 1;
  p.terre = t; if (isNoble()) p.noble.terre = p.noble.terre || t;
  const was = p.last; addParticule(t);
  return [`Tu achètes la seigneurie ${dOf(t)} pour ${fmt(c)} : un château qui prend l'eau, un moulin, un colombier et les droits sur ${rnd(80, 400)} paysans qui ne t'aiment pas. Te voilà ${G('sieur', 'dame')} ${dOf(t)}${p.last !== was ? `, et ton nom s'allonge : ${p.first} ${p.last}` : ''}.`, 'big'];
}
function erect(nr) {
  const p = S.p, c = nobPrice('erect') * nr, e = costCheck(c); if (e) return [e, 'x'];
  if (lim('nob_erect', 1)) return ['Ta demande est déjà à l\'étude au Conseil.', 'x'];
  const y = yearNow(), modern = y >= 1790 || !['FR', 'BE'].includes(p.country);
  if (!modern && !p.noble.terre && !p.terre) return ['Il te faut d\'abord une terre à faire ériger.', 'x'];
  fx({ money: -c });
  if (chance(lettresChance(.15) - (nr - 2) * .08)) { const old = nobleTitle(); grantNoble(nr, 'érection', null, { force: 1, noName: modern && !p.noble.terre && !p.terre }); return [modern ? `Lettres patentes : ${grantSrc() || 'le roi'} te fait ${lc1(nobleTitle())}. Tu fais refaire toute ta vaisselle avec la nouvelle couronne, et tes cartes de visite en relief.` : `Lettres patentes : ta terre est érigée en ${['', '', 'baronnie', 'vicomté', 'comté', 'marquisat'][nr]}. ${old} devient ${lc1(nobleTitle())}. Tu fais refaire toute ta vaisselle avec la nouvelle couronne.`, 'big']; }
  return ['Le Conseil a encaissé tes frais et rejeté ta demande « en l\'état ». Il faudra plus de services, ou plus d\'argent.', 'b'];
}
function adoub() {
  const p = S.p;
  if (lim('nob_adoub', 1)) return ['Aucun seigneur n\'a le temps de t\'adouber cette année.', 'x'];
  const knight = p.job && /chevalier|écuyer|soldat|mousquetaire|garde/i.test(p.job.title), ok = isNoble() || knight || (p.st.health >= 60 && p.ath >= 60 && p.wealth >= 2);
  if (!ok) return ['On n\'adoube pas un fils de paysan. Il faudrait au moins un cheval, une armure, et un exploit.', 'x'];
  grantNoble(Math.max(1, isNoble() ? p.noble.r : 1), 'adoubement', null, { force: !isNoble() || p.noble.r < 1 });
  fx({ happy: 10 });
  return ['Veillée d\'armes à la chapelle, puis la colée : le seigneur te frappe l\'épaule du plat de l\'épée. Te voilà chevalier. Tu as juré de protéger la veuve et l\'orphelin, et surtout de ne pas fuir.', 'big'];
}
function presentCour() {
  const p = S.p, n = p.noble, c = nobPrice('cour'), e = costCheck(c); if (e) return [e, 'x'];
  fx({ money: -c });
  if ((n.gen || 1) < 2 && chance(.75)) { p.flags.presente = 1; return ['Le généalogiste des ordres du roi examine tes preuves : ta noblesse ne remonte pas à 1400. Refusé. Tu as payé l\'habit pour rien, et tout Versailles le sait.', 'b']; }
  p.flags.presente = 1; p.fame = clamp((p.fame || 0) + 8); if (p.pol) p.pol.pop = clamp(p.pol.pop + 6);
  return [`Présentation à la cour : trois révérences, ${p.gender === 'F' ? 'une robe à paniers de deux mètres de large et le droit de monter dans les carrosses du roi' : 'le droit de suivre la chasse du roi et de monter dans ses carrosses'}. Tu as tremblé du début à la fin.`, 'big'];
}
function duel() {
  const p = S.p, y = yearNow();
  if (lim('nob_duel', 1)) return ['Tes témoins refusent de se lever avant l\'aube une deuxième fois cette année.', 'x'];
  const arme = y < 1800 ? 'à l\'épée' : pick(['à l\'épée', 'au pistolet']), win = .45 + (p.st.health - 50) / 200 + (p.ath - 50) / 300 + luck() * .2;
  if (chance(.08 + (y < 1700 ? .07 : 0))) { die(`dans un duel ${arme}, au petit matin, pour une histoire de ${pick(['regard de travers', 'perruque moquée', 'dette de jeu', 'chien qui avait aboyé'])}.`); return ['…', 'x']; }
  if (y >= 1626 && y < 1790 && chance(.15)) return arrest(rnd(1, 4), 'Les duels sont interdits depuis l\'édit de Richelieu, et un témoin a parlé.');
  if (chance(win)) { p.fame = clamp((p.fame || 0) + 4); fx({ happy: 8 }); return [`Duel ${arme} au bois de Boulogne : tu touches ton adversaire au bras. Honneur sauf, chemise tachée.`, 'g']; }
  fx({ health: -15, happy: -6 }); return [`Duel ${arme} : c'est toi qui es ${G('touché', 'touchée')}. Une jolie cicatrice et une réputation de ${G('maladroit', 'maladroite')}.`, 'b'];
}
/* ---------- L'année noble ---------- */
const ROBE_OFF = ['cons_roi', 'chancelier', 'secr_etat', 'controleur', 'intendant', 'principal'], CLOCHE = ['Toulouse', 'Poitiers', 'Angers', 'Lyon', 'Bourges', 'Angoulême', 'Niort', 'Nantes', 'Tours', 'Abbeville', 'Cognac', 'Paris', 'Perpignan', 'La Rochelle'];
function nobleYear() {
  const p = S.p, y = yearNow(), cc = p.country, n = isNoble() ? p.noble : null, pol = p.pol, src = grantSrc();
  if (S.dead || isRoyal()) return;
  /* France : les grandes dates */
  if (cc === 'FR' && (n || p.terre) && !(S.alt === 'FR' && S.realm && !S.realm.pre)) {
    if (y >= 1789 && y < 1791 && !p.flags.n1789) { p.flags.n1789 = 1; if (p.terre) { p.assets.filter(a => a.seig).forEach(a => { a.seig = 0; a.n = a.n.replace('Seigneurie', 'Domaine'); a.value = Math.round(a.value * .6); }); } say('Nuit du 4 août : les privilèges sont abolis. Plus d\'exemption d\'impôts, plus de droits seigneuriaux. Ta seigneurie n\'est plus qu\'un domaine, et tes paysans arrêtent de te saluer.', 'b', 'Noblesse'); }
    if (n && y >= 1790 && y < 1800 && n.y < 1790 && !p.flags.n1790) { p.flags.n1790 = 1; say('Décret du 19 juin 1790 : la noblesse héréditaire est abolie. Plus de titres, plus d\'armoiries, plus de livrées. Te voilà « ci-devant ». Tu caches ton blason à la cave.', 'b', 'Noblesse'); }
    if (n && y >= 1791 && y <= 1792 && !p.flags.nEmigr && p.age >= 15) { p.flags.nEmigr = 1; queue('nob_emigr'); }
    if (n && y >= 1814 && y < 1820 && n.y < 1814 && !n.emp && !p.flags.n1814) { p.flags.n1814 = 1; n.restored1808 = 1; say('La Charte de 1814 : « La noblesse ancienne reprend ses titres, la nouvelle conserve les siens. » Tu ressors ton blason de la cave.', 'g', 'Noblesse'); }
    if (n && y >= 1848 && y < 1852 && n.y < 1848 && !p.flags.n1848) { p.flags.n1848 = 1; say('Février 1848 : la République abolit à nouveau les titres de noblesse. Ta famille soupire : encore !', 'b', 'Noblesse'); }
    if (n && y >= 1852 && y < 1858 && n.y < 1852 && !p.flags.n1852) { p.flags.n1852 = 1; say('Napoléon III rétablit les titres de noblesse. Ta tante douairière fait déboucher le champagne.', 'g', 'Noblesse'); }
  }
  /* Ailleurs : abolitions et restaurations */
  if (n && !n.fake) {
    const F1 = (k, a, b, txt, tone) => { if (y >= a && y < b && n.y < a && !p.flags[k]) { p.flags[k] = 1; say(txt, tone || 'b', 'Noblesse'); } };
    if (cc === 'DE') F1('nDe19', 1919, 1925, 'Constitution de Weimar : les privilèges de la noblesse sont abolis. Ton titre devient un simple morceau de ton nom de famille, comme un deuxième prénom très prétentieux.');
    if (cc === 'PT') F1('nPt10', 1910, 1916, 'Le Portugal devient une république : les titres de noblesse ne sont plus reconnus. Tu continues de les faire graver sur ton papier à lettres.');
    if (cc === 'ES') { F1('nEs31', 1931, 1936, 'La Seconde République abolit les titres de noblesse. Ton blason passe de la façade au grenier.'); F1('nEs48', 1948, 1954, 'Franco rétablit les titres nobiliaires. Ton blason redescend du grenier.', 'g'); }
    if (cc === 'BR') F1('nBr91', 1891, 1897, 'La république brésilienne abolit les titres de l\'Empire. Tu restes « barão » pour ton coiffeur.');
    if (cc === 'JP') F1('nJp47', 1947, 1953, 'La Constitution de 1947 abolit le kazoku : plus de titres, plus de Chambre des pairs. Il te reste un très grand jardin et des souvenirs.');
  }
  if (cc !== 'FR' && n && n.cc === 'FR' && p.flags.emigre && y >= 1802 && !p.flags.nRetour) { p.flags.nRetour = 1; queue('nob_retour'); }
  /* Noblesse de cloche, de robe, militaire, d'Empire */
  if (!n && src === 'le roi' && cc === 'FR' && y < 1790 && pol && pol.off) {
    const yrs = y - pol.off.since;
    if (['echevin', 'maire_c'].includes(pol.off.id) && CLOCHE.includes(p.city) && yrs >= 2) grantNoble(0, 'cloche', `Noblesse de cloche : à ${p.city}, les magistrats de la ville sont anoblis par leur charge. Te voilà ${G('noble', 'noble')}, grâce à des réunions sur le prix du pavage.`);
    else if (ROBE_OFF.includes(pol.off.id) && yrs >= 1) grantNoble(0, 'robe', 'Noblesse de robe : ta haute charge t\'anoblit. Tu portes désormais la robe noire et le mépris des nobles d\'épée, qui te trouvent trop bourgeois.');
  }
  if (!n && cc === 'FR' && y >= 1750 && y < 1790 && p.job && p.job.yrs >= 10 && (p.job.id === 'soldat_roi' ? (p.job.lvl || 0) >= 2 : p.job.id === 'mousquetaire')) grantNoble(0, 'militaire', 'Édit de 1750 : tes années de service comme officier t\'anoblissent. La noblesse militaire, c\'est la noblesse gagnée sous la mitraille.');
  if (cc === 'FR' && y >= 1000 && y < 1550 && p.job && p.job.id === 'chevalier' && (p.job.lvl || 0) >= 1 && !(n && n.r >= 1)) grantNoble(1, 'adoubement', 'Ton seigneur t\'adoube sur le champ de bataille. Te voilà chevalier, avec un blason à faire peindre sur ton bouclier.');
  if (cc === 'FR' && y >= 1808 && y < 1815 && pol && pol.off && !(n && n.emp) && !p.flags.nEmp) {
    const r = ['ministre', 'senat_emp', 'chancelier'].includes(pol.off.id) ? 4 : ['prefet', 'pdc'].includes(pol.off.id) || (pol.off.id === 'maire_app' && ['Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Toulouse', 'Rouen', 'Nantes', 'Lille'].includes(p.city)) ? 2 : 0;
    if (r) { p.flags.nEmp = 1; queue('nob_empire', { r }); }
  }
  if (cc === 'FR' && y >= 1815 && y < 1848 && pol && pol.off && pol.off.id === 'pair' && !(n && n.r >= 2)) grantNoble(2, 'pairie', 'La pairie exige un titre : le roi te fait baron. Tu siégeras à la Chambre des pairs avec un manteau à hermine.');
  /* Royaume-Uni, Belgique, Espagne, Japon : les distinctions des célèbres et des puissants */
  if (!n || n.r < 1) {
    if (cc === 'GB' && y >= 1066 && ((p.fame || 0) >= 70 || (pol && pol.maxL >= 5)) && p.age >= 30 && chance(.12) && !p.flags.nSir) { p.flags.nSir = 1; queue('nob_honneur', { k: 'sir' }); }
    if (cc === 'BE' && y >= 1831 && (p.fame || 0) >= 70 && p.age >= 30 && chance(.1) && !p.flags.nBe) { p.flags.nBe = 1; queue('nob_honneur', { k: 'be' }); }
    if (cc === 'ES' && y >= 1700 && !(y >= 1931 && y < 1975) && (p.fame || 0) >= 75 && p.age >= 35 && chance(.08) && !p.flags.nEs) { p.flags.nEs = 1; queue('nob_honneur', { k: 'es' }); }
    if (cc === 'JP' && y >= 1884 && y < 1947 && pol && pol.maxL >= 5 && chance(.25) && !p.flags.nJp) { p.flags.nJp = 1; queue('nob_honneur', { k: 'jp' }); }
  }
  if (cc === 'GB' && pol && pol.maxL >= 6 && !pol.off && !(n && n.r >= 2) && chance(.3) && !p.flags.nPeer) { p.flags.nPeer = 1; queue('nob_honneur', { k: 'peer' }); }
  /* Dérogeance : un noble d'Ancien Régime ne travaille pas de ses mains */
  if (n && !n.fake && cc === 'FR' && y < 1789 && p.job && ['terre', 'rue', 'artisan', 'commerce'].includes(p.job.cat) && !p.flags.nDerog && p.job.yrs >= 1) { p.flags.nDerog = 1; queue('nob_derog'); }
  /* Les faux titres finissent par se voir */
  if (n && n.fake && !(p.flags.nImpY > y - 15) && chance(.04)) { p.flags.nImpY = y; queue('nob_imposteur'); }
  honorsYear();
}
/* Les nobles d'Ancien Régime ne paient pas la taille */
const nobleTax = t => { const p = S.p, y = yearNow(); return isNoble() && !p.noble.fake && p.country === 'FR' && y < 1789 ? Math.min(1, t + .08) : t; };
/* ---------- Les honneurs : Légion d'honneur, ordres britanniques, Académie française ---------- */
const LH = ['', 'chevalier', 'officier', 'commandeur', 'grand officier', 'grand-croix'];
const HON = () => S.p.hon || (S.p.hon = { lh: 0, gb: null, acad: null });
function honorsYear() {
  const p = S.p, y = yearNow(), pol = p.pol || {}, h = HON(), merit = (p.fame || 0) / 100 + (pol.maxL || 0) / 10 + (p.flags.legend ? .4 : 0) + (p.flags.resistant ? .5 : 0) + (p.job && MILJOB.test(p.job.title) ? .15 : 0);
  if (p.country === 'FR' && y >= 1802 && !(y >= 1940 && y < 1944)) {
    if (!h.lh && merit >= .55 && p.age >= 25 && chance(.12)) { h.lh = 1; h.lhY = y; say(`Tu es ${G('fait', 'faite')} chevalier de la Légion d'honneur. Le petit ruban rouge à la boutonnière, tu le montres à tout le monde « par hasard ».`, 'big', 'Honneurs'); }
    else if (h.lh && h.lh < 4 && merit >= .5 + h.lh * .2 && y - (h.lhY || y) >= 5 && chance(.15)) { h.lh++; h.lhY = y; say(`Promotion dans la Légion d'honneur : te voilà ${LH[h.lh]}. ${h.lh >= 3 ? 'Tu portes désormais la cravate rouge.' : 'La rosette remplace le ruban.'}`, 'g', 'Honneurs'); }
  }
  if (p.country === 'GB' && y >= 1917 && !h.gb && (p.fame || 0) >= 50 && chance(.1)) { h.gb = (p.fame || 0) >= 65 ? 'CBE' : (p.fame || 0) >= 58 ? 'OBE' : 'MBE'; say(`La Couronne te décore : ${h.gb} (ordre de l'Empire britannique). Tu as fait une révérence, tu as serré une main gantée, tu as failli tomber.`, 'g', 'Honneurs'); }
  if (p.country === 'FR' && y >= 1635 && !h.acad && (p.gender === 'M' || y >= 1980) && p.age >= 45 && (p.fame || 0) >= 50 && p.st.smarts >= 75 && chance(.04)) queue('hon_academie');
}
/* ---------- Événements ---------- */
ev({ id: 'nob_mariage', title: 'Un mariage qui redore le blason', if: s => !rels('spouse').length,
  init: s => { const p = s.p, g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M'), x = npc(g, Math.max(18, p.age - 6), p.age + 8), r = pick([2, 3, 4, 4, 5]), t = terreName(), cc = p.country, last = cc === 'JP' || cc === 'GB' || yearNow() < 1150 ? x.last : cc === 'DE' ? `von ${t}` : `${x.last} ${dOf(t)}`; return { g, first: x.first, last, age: x.age, r, terre: t, dot: Math.round(rnd(10, 40) * 10000 * polPay()) }; },
  t: (s, c) => `Une famille noble criblée de dettes cherche un parti fortuné pour ${c.g === 'F' ? 'sa fille' : 'son fils'} : ${c.first} ${c.last}, ${c.age} ans, ${c.g === 'F' ? 'fille' : 'fils'} ${deArt(lc1(styledTitle(c.r, 'M', c.terre, s.p.country, yearNow())))}. ${s.p.country === 'JP' ? 'La résidence de Tokyo est hypothéquée' : 'Le château fuit'}, mais le nom brille. On attend de toi une « contribution » de ${fmt(c.dot)}.`,
  c: [
    ['Accepter le marché', (s, c) => { const p = s.p; if (p.money < c.dot) return ['Ta fortune n\'impressionne pas assez la famille. Elle cherche plus riche.', 'b']; fx({ money: -c.dot, happy: 4 }); addRel({ type: 'spouse', gender: c.g, first: c.first, last: c.last, age: c.age, rel: rnd(25, 65) }); p.lovers++; p.flags.belleFam = 1;
      if (p.gender === 'F' && c.g === 'M') { grantNoble(c.r, 'mariage', null, { court: 1, terre: c.terre, noName: 1 }); p.last = c.last; return [`Mariage ${p.country === 'JP' ? 'au sanctuaire' : 'à la chapelle du château'}. Tu deviens ${lc1(nobleTitle())}. Ta belle-mère t'appelle « la bourgeoise » quand tu as le dos tourné.`, 'big']; }
      return [`Mariage ${s.p.country === 'JP' ? 'au sanctuaire' : 'à la chapelle du château'} avec ${c.first} ${c.last}. Tu as payé les dettes de toute la famille. Le titre reste à ton beau-père, mais tes enfants auront des cousins titrés, et tes dîners des invités prestigieux.`, 'big']; }],
    ['Refuser : tu veux être aimé·e pour toi', s => ['Tu refuses. La famille noble trouvera un autre banquier à épouser.', 'n']]
  ] });
ev({ id: 'nob_emigr', title: 'L\'émigration', if: s => isNoble(),
  t: () => 'Les nobles fuient la France par milliers. On dit que les princes lèvent une armée à Coblence pour revenir mater la Révolution. Tes cousins sont déjà partis. Et toi ?',
  c: [
    ['Émigrer à Coblence, chez les princes', s => { const p = s.p, lost = confiscate(); p.flags.emigre = 1; if (reachable('DE')) exileTo('DE'); p.city = 'Coblence'; return [`Tu passes le Rhin. À Coblence, on joue aux cartes en attendant la contre-révolution. Tes biens en France sont saisis comme biens nationaux${lost ? ` (${fmt(lost)} envolés)` : ''}.`, 'n']; }],
    ['Émigrer à Londres', s => { const p = s.p, lost = confiscate(); p.flags.emigre = 1; exileTo('GB'); p.city = 'Londres'; return [`Tu débarques à Londres avec trois malles et un perroquet. Tu donnes des leçons de français pour vivre. Tes biens en France sont confisqués${lost ? ` (${fmt(lost)})` : ''}.`, 'n']; }],
    ['Rester et renoncer à tes titres', s => { loseNoble(); s.p.flags.noble = 0; return ['Tu brûles tes parchemins, tu prends un nom de citoyen et tu portes la cocarde. Tu sauves peut-être ta tête.', 'n']; }],
    ['Rester et faire profil bas', () => ['Tu restes dans ta maison de campagne, rideaux tirés. Tu tutoies ton jardinier pour faire bonne figure.', 'n']]
  ] });
function confiscate() { const p = S.p, L = p.assets.filter(a => (a.k === 'home' || a.k === 'land') && !a.loan); const v = L.reduce((t, a) => t + a.value, 0); p.assets = p.assets.filter(a => !L.includes(a)); if (p.home === 'own') p.home = 'loc'; return v; }
ev({ id: 'nob_retour', title: 'Le retour des émigrés', if: s => s.p.country !== 'FR',
  t: () => 'Bonaparte amnistie les émigrés. Tu peux rentrer en France, à condition de jurer fidélité au régime et de ne pas réclamer tes biens vendus.',
  c: [
    ['Rentrer en France', s => { exileTo('FR'); s.p.city = 'Paris'; s.p.dep = '75'; s.p.depOf = 'Paris'; s.p.permit = null; return ['Tu rentres à Paris après des années d\'exil. Ton hôtel particulier est devenu une fabrique de chapeaux. Tu y achètes un chapeau.', 'g']; }],
    ['Rester en exil, par fidélité au roi', () => ['Tu restes. On ne pactise pas avec l\'usurpateur, même quand on a faim.', 'n']]
  ] });
ev({ id: 'nob_empire', title: 'La noblesse d\'Empire', keep: 1,
  t: (s, c) => `L'Empereur crée une nouvelle noblesse pour ses fidèles. Pour tes services, il te propose le titre de ${lc1(nobT(c.r))} de l'Empire, avec armoiries à la toque et dotation. Il faut toutefois constituer un majorat (des terres qui reviendront à ton aîné).`,
  c: [
    ['Accepter le titre', (s, c) => { grantNoble(c.r, 'empire', null, { emp: 1, force: 1 }); s.p.noble.emp = 1; return [`Te voilà ${lc1(nobleTitle())}. Tes anciens amis républicains te traitent de vendu, ton tailleur te traite de client.`, 'big']; }],
    ['Refuser, par fidélité républicaine', s => { if (s.p.pol) s.p.pol.pop = clamp(s.p.pol.pop + 5); return ['Tu refuses. Napoléon hausse les épaules : il a d\'autres candidats.', 'n']; }]
  ] });
ev({ id: 'nob_honneur', title: 'Une distinction', keep: 1,
  t: (s, c) => ({ sir: 'Une lettre au sceau royal t\'annonce que le souverain souhaite t\'adouber. Tu seras désormais appelé « Sir », ou « Dame ».', be: 'Le roi des Belges t\'accorde une concession de noblesse en reconnaissance de ta carrière. Il te faudra choisir une devise.', es: 'Le roi d\'Espagne te crée marquis pour ta carrière exceptionnelle. Tu pourras choisir le nom de ton marquisat.', jp: 'L\'Empereur t\'élève au kazoku, la noblesse impériale, pour tes services à l\'État.', peer: 'Le Premier ministre te propose une pairie : un siège à vie à la Chambre des lords, avec perruque, hermine et indemnité journalière.' })[c.k],
  c: [
    ['Accepter', (s, c) => { const k = c.k; if (k === 'sir') { grantNoble(1, 'honneur', null, { life: 1, noName: 1 }); return [`Tu poses un genou sur le tabouret, l'épée effleure tes épaules : « Arise, ${G('Sir', 'Dame')} ${s.p.first}. » Ta mère pleure, ton banquier aussi.`, 'big']; } if (k === 'be') { grantNoble(2, 'honneur', null, { terre: terreName() }); return [`Te voilà ${lc1(nobleTitle())}. Ta devise : « ${s.p.noble.motto} ».`, 'big']; } if (k === 'es') { grantNoble(5, 'honneur', null, { terre: terreName() }); return [`Te voilà ${lc1(nobleTitle())}, avec le traitement d'« Illustrísimo ». Ça impressionne beaucoup au restaurant.`, 'big']; } if (k === 'jp') { grantNoble(rnd(2, 4), 'honneur', null, { noName: 1 }); return [`Te voilà ${lc1(nobleTitle())}. Tu as droit à une place à la Chambre des pairs et à un uniforme brodé d'or.`, 'big']; } grantNoble(2, 'pairie', null, { life: yearNow() >= 1958 ? 1 : 0, terre: terreName(), noName: 1 }); return [`Te voilà Lord ${s.p.last} of ${s.p.noble.terre}. Tu fais ta première intervention à la Chambre des lords et tu t'endors à la deuxième.`, 'big']; }],
    ['Refuser poliment', s => { if (s.p.pol) s.p.pol.pop = clamp(s.p.pol.pop + 3); return ['Tu refuses. Ton refus fait plus parler de toi que n\'importe quel titre.', 'n']; }]
  ] });
ev({ id: 'nob_derog', title: 'La dérogeance', if: s => isNoble() && !!s.p.job,
  t: s => `Un noble qui travaille de ses mains « déroge » et perd sa noblesse. Or tu exerces le métier de ${lc1(s.p.job.title)}. Tes cousins sont scandalisés, le fisc est ravi.`,
  c: [
    ['Quitter ce métier indigne', s => { s.p.job = null; return ['Tu démissionnes. Tu vivras noblement, c\'est-à-dire de tes rentes, ou de dettes.', 'n']; }],
    ['Tant pis, tu déroges', () => { loseNoble('Tu perds ta noblesse : te voilà roturier, avec une particule que plus personne ne prend au sérieux.'.replace('roturier', G('roturier', 'roturière'))); return ['Tu choisis ton métier plutôt que ton rang. Ton père se retourne dans sa tombe, ton compte en banque te remercie.', 'n']; }],
    ['Invoquer le grand commerce maritime', s => { if (s.p.job.cat === 'commerce' && chance(.6)) return ['Le grand commerce de mer ne fait pas déroger, depuis Colbert. Tu gardes ton rang et ton comptoir.', 'g']; loseNoble('Les juges ne sont pas convaincus : tu as dérogé.'); return ['Ton argument ne tient pas. Ta noblesse est perdue.', 'b']; }]
  ] });
ev({ id: 'nob_imposteur', title: 'Faux titre', if: s => isNoble() && s.p.noble.fake,
  t: s => `Un généalogiste publie un article cinglant : ton titre de ${lc1(nobT(s.p.noble.r))} sort tout droit d'une officine qui vend des marquisats par correspondance.`,
  c: [
    ['Assumer avec panache', s => { s.p.fame = clamp((s.p.fame || 0) + 3); return ['« Tous les titres ont été achetés un jour, moi j\'ai juste la facture. » La formule fait le tour des salons.', 'g']; }],
    ['Abandonner discrètement le titre', s => { loseNoble(); return ['Tu fais refaire tes cartes de visite. Tu es redevenu toi-même, c\'est moins chic.'.replace('redevenu', G('redevenu', 'redevenue')), 'n']; }],
    ['Menacer de procès', s => { fx({ money: -Math.round(20000 * polPay()) }); if (chance(.3)) return ['Le généalogiste se rétracte. Tu restes marquis de papier, mais marquis.', 'n']; loseNoble(); return ['Tu perds le procès, ton titre et tes frais d\'avocat.', 'b']; }]
  ] });
ev({ id: 'hon_academie', title: 'L\'Académie française', keep: 1,
  t: () => `L'Académie française t'élit au fauteuil n° ${rnd(1, 40)}. Tu deviendras « immortel » : habit vert brodé de feuilles d'olivier, épée d'académicien et séances du jeudi sur le dictionnaire.`,
  c: [
    ['Accepter l\'immortalité', s => { HON().acad = yearNow(); s.p.fame = clamp((s.p.fame || 0) + 8); return [`Réception sous la Coupole. Tes amis t'ont offert ton épée, ornée ${pick(['d\'une plume', 'd\'une tour Eiffel miniature', 'd\'un ballon de foot', 'd\'une grappe de raisin'])}. Tu travailles maintenant sur le mot « zygomatique ».`, 'big']; }],
    ['Refuser, par coquetterie', () => ['Tu refuses l\'Académie. Les journaux en parlent davantage que si tu avais accepté.', 'n']]
  ] });
/* ---------- Activité « Noblesse » ---------- */
ACTIVITIES.push({ id: 'pol_noble', cat: 'pouvoir', ic: 'crown', n: () => isNoble() ? 'Ta noblesse' : yearNow() < 476 ? 'Les ordres de Rome' : 'Noblesse et titres', d: () => isNoble() ? nobleTitle(S.p, 1) : S.p.terre ? `${G('Sieur', 'Dame')} ${dOf(S.p.terre)}` : 'Devenir noble', w: 'free', ok: p => p.age >= 15, why: () => 'Dès 15 ans', menu: () => nobleActions(), nob: 1 });
