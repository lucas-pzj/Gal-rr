/* ===== GALÈRE v3 — événements (3/3) : émigration et parloir ===== */
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const eraCities = cc => shuffle(placeInfo(cc).cities).slice(0, 4);
const ctxCities = c => c.cities || (c.cities = eraCities(c.cc));
const cityChoices = n => Array.from({ length: n }, (_, i) => [(s, c) => `S'installer à ${ctxCities(c)[i]}`, (s, c) => moveTo(c.cc, ctxCities(c)[i], c.id), (s, c) => c.ok !== false && i < ctxCities(c).length]);
ev({ id: 'visa_result', title: 'Le grand départ', keep: true,
  init: s => { const v = s.p.visa; return { ok: v.id === 'voyage' ? true : chance(v.ch), cc: v.cc, id: v.id, cities: eraCities(v.cc) }; },
  t: (s, c) => { const K = econOf(c.cc); if (c.id === 'voyage') return yearNow() < -3000 ? `Après des lunes de marche, le clan atteint ${K.n}. Où plantez-vous les tentes ?` : `Terre en vue ! Tu arrives en ${K.n} ${K.f}. Où vas-tu t'installer ?`;
    return c.ok ? `Visa accepté ! ${K.f} ${K.n} t'ouvre ses portes (${VISAS[c.id].n.toLowerCase()}). Choisis ta ville.` : `Visa refusé pour ${K.f} ${K.n}. ${pick(['Un fonctionnaire a jugé ta photo « peu convaincante ».', 'Il manquait un formulaire. Il en manque toujours un.', 'Ton dossier a été traité par un stagiaire de mauvaise humeur.'])}`; },
  c: cityChoices(4).concat([
    ['Finalement, rester ici', s => { s.p.visa = null; return ['Tu restes. Tu as encadré ton visa dans le salon.', 'n']; }, (s, c) => c.ok && c.id !== 'voyage'],
    ['Tant pis', s => { s.p.visa = null; fx({ happy: -6 }); return ['Visa refusé. Tu as ressorti ta valise du coffre et tu l\'as rangée.', 'b']; }, (s, c) => !c.ok]
  ]) });
ev({ id: 'move_city', title: 'Déménagement', keep: true,
  init: () => ({}), t: (s, c) => { const K = econOf(c.cc); return `${K.f} ${K.n} : où poses-tu tes ${yearNow() < 1800 ? 'baluchons' : 'valises'} ?`; },
  c: cityChoices(4).concat([['Annuler', () => ['Tu as défait ton sac. Il sentait déjà l\'aventure.', 'n']]]) });
function goHome(pre) {
  const p = S.p, cc = p.cits.find(c => c !== p.country) || p.cits[0];
  const r = moveTo(cc, pick(placeInfo(cc).cities), 'retour');
  return [`${pre} ${r[0]}`, 'b'];
}
ev({ id: 'permit_end', title: 'Fin de ton visa',
  t: s => `Ton titre de séjour (${(VISAS[s.p.permit?.type] || VISAS.pvt).n.toLowerCase()}) expire. Pour rester en ${C().n}, il te faut autre chose.`,
  c: [
    ['Demander un visa de travail', s => {
      const o = visaOptions(s.p.country).find(v => v.id === 'travail');
      if (o && o.ok && s.p.job && chance(o.ch + .2)) { s.p.permit = { type: 'travail', long: true }; return ['Visa de travail accordé grâce à ton employeur. Tu restes !', 'g']; }
      return goHome(s.p.job ? 'Demande refusée. Retour à la case départ.' : 'Sans emploi, la demande est refusée.');
    }, s => !!(C().v || {}).travail],
    ['Rentrer au pays', () => goHome('Tu fais tes valises, le cœur lourd.')]
  ] });
ev({ id: 'natu', title: 'Naturalisation',
  t: s => { const sp = partner(), fast = natuFast(); return `Ça fait ${s.p.resYears} ans que tu vis en ${C().n}${fast ? `, et tu es marié${s.p.gender === 'F' ? 'e' : ''} à un${sp.gender === 'F' ? 'e' : ''} ${C().f.toLowerCase()}` : ''}. Tu peux demander la nationalité ${C().f}.`; },
  c: [
    ['Passer l\'entretien', s => tryNatu()],
    ['Pas intéressé·e', s => { s.p.flags['natu_' + s.p.country] = 1; return ['Tu restes étranger·e. Libre comme l\'air, enfin presque.', 'n']; }]
  ] });
ev({ id: 'homesick', a: [16, 100], w: 2, if: s => !s.p.cits.includes(s.p.country), auto: () => { fx({ happy: -3 }); return [pick([`Le mal du pays : tu as payé ${fmt(14)} un camembert pas terrible à l'épicerie importée.`, 'Tu as regardé des photos de ta ville natale en pleurant un peu.', 'Les gens d\'ici ne comprennent pas ton humour. Personne ne rit.']), 'n', 'Expatrié']; } });

/* --- Parloir et vie en détention --- */
ev({ id: 'jailvisit', a: [10, 120], jail: true, w: 2, if: s => rels('parent|lover|spouse|kid|friend').length > 0, auto: () => {
  const r = pick(rels('parent|lover|spouse|kid|friend')); r.rel = clamp(r.rel + 5); fx({ happy: 6 });
  return [`Parloir : ${r.first} est venu${ag(r, '', 'e')} te voir. ${pick([yearNow() >= 1950 ? 'Vous avez parlé à travers une vitre sale.' : 'Vous avez parlé à travers une grille rouillée.', `${ag(r, 'Il', 'Elle')} t'a apporté ${yearNow() >= 1900 ? 'un livre et des chaussettes' : 'du pain et une couverture'}.`])}`, 'g', 'Prison'];
} });
ev({ id: 'jailparcel', a: [10, 120], jail: true, w: 2, title: 'Un colis',
  t: () => `Un détenu te demande de garder un « colis » dans ta cellule. Il te promet ${fmt(500)}.`,
  c: [
    ['Accepter', s => { if (chance(.3)) { s.p.prison += 6; if (s.p.jailInfo) { s.p.jailInfo.total += 6; s.p.jailInfo.behav = clamp(s.p.jailInfo.behav - 20); } return ['Fouille surprise. Six mois de plus.', 'b']; } fx({ money: 500 }); return [`Le colis est reparti. ${fmt(500)} dans ta poche. Tu ne veux pas savoir.`, 'g']; }],
    ['Refuser', s => { if (s.p.jailInfo) s.p.jailInfo.behav = clamp(s.p.jailInfo.behav + 5); return ['Tu refuses. Il te regarde de travers à la cantine, maintenant.', 'n']; }]
  ] });
