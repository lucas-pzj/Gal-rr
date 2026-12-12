/* ===== GALÈRE v5.60 — les CEO : gravir les échelons jusqu'à la direction générale, être recruté par un chasseur de têtes,
   faire de ta boîte un géant coté en Bourse, ou hériter de l'entreprise familiale. Une fois PDG : décisions stratégiques,
   conseil d'administration, scandales et médias, bonus, stock-options et parachute doré. Selon l'époque. ===== */

/* ---------- Les entreprises à diriger, selon l'époque et le secteur ---------- */
const CEO_COS = [
  ['Compagnie des Indes orientales', 'commerce', 1664, 1769, 3], ['Manufacture royale des glaces', 'industrie', 1665, 1790, 2], ['Compagnie du Mississippi', 'finance', 1717, 1720, 3],
  ['Compagnie des chemins de fer du Nord', 'industrie', 1845, 1937, 3], ['Compagnie Paris-Lyon-Méditerranée', 'industrie', 1857, 1937, 3], ['Houillères du Pas-de-Calais', 'energie', 1850, 1946, 2],
  ['Forges et aciéries de Lorraine', 'industrie', 1850, 1980, 2], ['Grands Magasins du Boulevard', 'luxe', 1852, 9999, 2], ['Banque Continentale', 'finance', 1860, 9999, 3],
  ['Compagnie générale transatlantique', 'industrie', 1861, 1975, 2], ['Automobiles Lavallière', 'industrie', 1898, 9999, 3], ['Aéroplanes du Sud', 'industrie', 1910, 9999, 3],
  ['PétroGaule', 'energie', 1924, 9999, 3], ['Maison Valmont (haute couture)', 'luxe', 1920, 9999, 2], ['Assurances Mutuelles Réunies', 'finance', 1900, 9999, 2],
  ['Électricité de l\'Hexagone', 'energie', 1946, 9999, 3], ['Télécoms Atlantique', 'tech', 1975, 9999, 2], ['Groupe Lumière (luxe et parfums)', 'luxe', 1987, 9999, 3],
  ['Néotech', 'tech', 1995, 9999, 2], ['Pixelia (réseau social)', 'tech', 2006, 9999, 2], ['Quantix IA', 'tech', 2016, 9999, 3], ['Voltéo (batteries)', 'energie', 2012, 9999, 2],
  ['Fintech Nova', 'finance', 2014, 9999, 1], ['Hydrogène de France', 'energie', 2020, 9999, 2], ['Orbitale (lanceurs spatiaux)', 'tech', 2025, 9999, 3]
];
const CEO_SECT = { commerce: 'Commerce', industrie: 'Industrie', energie: 'Énergie', finance: 'Banque et finance', luxe: 'Luxe', tech: 'Tech' };
const ceoCos = (y = yearNow()) => CEO_COS.filter(c => y >= c[2] && y <= c[3]);
const ceoWord = () => yearNow() >= 1990 ? 'CEO' : yearNow() >= 1940 ? 'PDG' : yearNow() >= 1800 ? 'Directeur général' : 'Gouverneur';
const ceoTitle = c => `${yearNow() >= 1940 ? ceoWord() : G(ceoWord(), ceoWord() === 'Directeur général' ? 'Directrice générale' : 'Gouverneure')} de ${c.n}`;
const bourseOk = (y = yearNow()) => y >= 1800;

/* La carrière qui mène au sommet, et le poste lui-même */
JOBS.push(
  J('cadre_corpo', 'finance', 42000, L([['Chargé de mission', 'Chargée de mission'], 1], [['Manager', 'Manager'], 1.6], [['Directeur de division', 'Directrice de division'], 2.6], [['Directeur général adjoint', 'Directrice générale adjointe'], 4.2]), { from: 1880, age: 22, deg: 3, minS: 55 }),
  J('ceo', 'finance', 400000, ['PDG', 'PDG'], { from: 1600, age: 25, secret: true })
);
function ceoStart(name, sect, size, how, own) {
  const p = S.p, y = yearNow();
  const rev = Math.round([0, 2e7, 2e8, 2e9][size] * (y < 1914 ? .3 : y < 1960 ? .6 : 1) * (.7 + R() * .6));
  p.ceo = { n: name, sect, size, rev, cap: Math.round(rev * (sect === 'tech' ? 4 : 1.5)), px: 100, conf: own ? 75 : 60, listed: own ? false : bourseOk(), own: own || 0, opts: 0, y, how, img: 55, emp: Math.round(rev / 200000) };
  const sal = Math.round(Math.max(60000, rev * .0015) * (y < 1914 ? .3 : y < 1960 ? .6 : 1) * sportPay0() / 100) * 100;
  if (p.job && p.job.id !== 'ceo') say(`Tu quittes ton poste de ${p.job.title} pour prendre la tête de ${name}.`, 'n', 'Taf');
  p.job = { id: 'ceo', title: ceoTitle(p.ceo), salary: sal, perf: 60, yrs: 0, lvl: 0, lvlYrs: 0, cat: 'finance' };
  p.ceo.opts = own ? 0 : Math.round(sal * 2 / Math.max(1, p.ceo.px)); p.fame = clamp((p.fame || 0) + 5 * size);
  fx({ happy: 15 });
}
const sportPay0 = () => 1;
const ceoActive = () => !!(S.p.ceo && S.p.job && S.p.job.id === 'ceo');

/* ---------- Les quatre chemins vers le fauteuil ---------- */
ev({ id: 'ceo_promo', title: 'Le fauteuil se libère', keep: true,
  t: (s, c) => `Le patron de ${c.n} part à la retraite. Le conseil d'administration te convoque : « Nous avons pensé à vous pour lui succéder. »`,
  c: [['Accepter', (s, c) => { ceoStart(c.n, c.sect, c.size, 'promo'); return [`Te voilà ${S.p.job.title} ! Ton ancien bureau était au 3e étage. Le nouveau a une vue sur toute la ville, et un fauteuil qui tourne.`, 'big']; }],
    ['Refuser, trop de pression', () => ['Tu refuses. Le nouveau patron, ton ancien collègue, te salue désormais avec un air supérieur.', 'n']]] });
ev({ id: 'ceo_head', title: 'Un chasseur de têtes', keep: true,
  t: (s, c) => yearNow() >= 1950 ? `Un chasseur de têtes t'invite à déjeuner dans un restaurant étoilé. ${c.n} (${CEO_SECT[c.sect].toLowerCase()}) cherche un nouveau patron. Il pense à toi.` : `Un banquier influent t'invite à dîner dans son hôtel particulier. ${c.n} cherche quelqu'un pour la diriger. Il pense à toi.`,
  c: [['Accepter le poste', (s, c) => { ceoStart(c.n, c.sect, c.size, 'head'); return [yearNow() >= 1950 ? `Tu prends la tête de ${c.n}. Prime de bienvenue, voiture de fonction, et une équipe qui te regarde avec méfiance.` : `Tu prends la tête de ${c.n}. Un bureau lambrissé, un secrétaire particulier, et des associés qui te regardent avec méfiance.`, 'big']; }],
    ['Négocier un meilleur contrat', (s, c) => { if (chance(.6)) { ceoStart(c.n, c.sect, c.size, 'head'); S.p.job.salary = Math.round(S.p.job.salary * 1.3); S.p.ceo.opts *= 2; return [`Tu as négocié comme un requin : +30 % de salaire et le double de stock-options. Te voilà à la tête de ${c.n}.`, 'big']; } return ['Le chasseur de têtes a trouvé tes demandes « un peu gourmandes ». Il a choisi quelqu\'un d\'autre.', 'b']; }],
    ['Décliner poliment', () => ['Tu déclines. Tu gardes quand même le dessert, et la carte de visite.', 'n']]] });
ev({ id: 'ceo_ipo', title: 'Ta boîte est devenue un géant', keep: true,
  t: (s, c) => `${c.n} est devenue énorme. Les banquiers d'affaires te tournent autour : « Il est temps de structurer le groupe, de créer un vrai conseil d'administration… et pourquoi pas d'entrer en Bourse. »`,
  c: [['Prendre la direction du groupe', (s, c) => { ceoStart(c.n, c.sect, 3, 'found', .6); return [`Tu deviens ${S.p.job.title}, avec 60 % des parts. Un conseil d'administration surveille maintenant chacune de tes décisions. Bienvenue dans la cour des grands.`, 'big']; }],
    ['Rester un patron indépendant', () => ['Tu gardes ta boîte comme elle est : pas d\'actionnaires, pas de conseil, pas de comptes à rendre. Juste toi et tes salariés.', 'n']]] });
/* chaque année : promotions, chasseurs de têtes, fondateurs devenus géants */
function ceoOffers() {
  const p = S.p, y = yearNow(); if (!p || S.dead || p.prison || ceoActive() || p.age < 30 || p.age > 68) return;
  const pool = ceoCos(); if (!pool.length) return; const c0 = pick(pool), ctx = { n: c0[0], sect: c0[1], size: c0[4] };
  const j = p.job, def = j && jobDef(j.id, 'job');
  if (j && j.id === 'cadre_corpo' && def && j.lvl >= def.ladder.length - 1 && j.perf >= 65 && chance(.3)) { queue('ceo_promo', ctx); return; }
  if (j && def && def.ladder && j.lvl >= def.ladder.length - 1 && ['finance', 'tech', 'industrie', 'commerce'].includes(def.cat) && j.perf >= 70 && chance(.06)) { queue('ceo_head', ctx); return; }
  if (((p.fame || 0) >= 50 || netWorth() > 2e6) && chance(.04)) { queue('ceo_head', ctx); return; }
  const big = (p.cos || []).find(co => co.lvl >= 4 && !co.ceoAsked); if (big) { big.ceoAsked = 1; const t = coT(big.t); queue('ceo_ipo', { n: big.n, sect: { finance: 'finance', tech: 'tech', industrie: 'industrie', luxe: 'luxe' }[t && t.sec] || 'commerce' }); }
}

/* ---------- La vie de PDG, année après année ---------- */
const CEO_CYCLE = y => (y >= 1929 && y <= 1932) || (y >= 2008 && y <= 2009) || y === 2020 || (y >= 1973 && y <= 1975) || (y >= 2000 && y <= 2002) ? -1 : (y >= 1995 && y <= 1999) || (y >= 2003 && y <= 2007) || (y >= 2021 && y <= 2024) ? 1 : 0;
function ceoYear() {
  const p = S.p, c = p.ceo, y = yearNow(); if (!c || !ceoActive() || S.dead) return;
  const cyc = CEO_CYCLE(y), sectB = c.sect === 'tech' && y >= 1995 ? .04 : c.sect === 'energie' && y >= 2015 ? -.01 : 0;
  const g = .03 + cyc * .08 + sectB + (c.mom || 0) + (R() - .5) * .16 + (p.st.smarts - 50) / 800;
  c.rev = Math.max(1e6, Math.round(c.rev * (1 + g))); c.mom = (c.mom || 0) * .5;
  const dpx = g * 2.2 + (R() - .5) * .1; c.px = Math.max(5, Math.round(c.px * (1 + dpx))); c.cap = Math.round(c.cap * (1 + dpx));
  c.conf = clamp(c.conf + Math.round(dpx * 60) + (c.img - 50) / 10);
  /* rémunération : bonus selon les résultats */
  const bonus = g > .04 ? Math.round(p.job.salary * Math.min(2, g * 8)) : 0; if (bonus) { fx({ money: bonus }); say(`${c.n} : chiffre d'affaires de ${fmt(c.rev)} (${g >= 0 ? '+' : ''}${Math.round(g * 100)} %). Le conseil te verse un bonus de ${fmt(bonus)}.`, 'g', 'Entreprise'); }
  else say(`${c.n} : chiffre d'affaires de ${fmt(c.rev)} (${g >= 0 ? '+' : ''}${Math.round(g * 100)} %). ${g < 0 ? 'Les actionnaires font la grimace.' : 'Une année correcte, sans bonus.'}`, g < 0 ? 'b' : 'n', 'Entreprise');
  p.job.perf = Math.max(40, c.conf); p.fame = clamp(Math.max(p.fame || 0, 10 + c.size * 10));
  if (c.conf < 18 && !c.own) { queue('ceo_fired'); return; }
  if (c.own && c.conf < 10 && chance(.5)) { queue('ceo_fired'); return; }
  if (chance(.22)) queue(pick(['ceo_scandale', 'ceo_greve', 'ceo_media', 'ceo_activist', 'ceo_rachat']));
  if (y - c.y >= 1 && chance(.25)) queue('ceo_ag');
}
crimeYear = (orig => () => { orig(); ceoOffers(); ceoYear(); })(crimeYear);

/* ---------- Les décisions ---------- */
function ceoAct(key, n, fn) { return { n, run: () => { if (lim('ceo' + key, 1)) return ['Une décision de ce genre par an. Ton conseil d\'administration a des nerfs fragiles.', 'x']; return fn(S.p.ceo); } }; }
function ceoMenu() {
  const p = S.p, c = p.ceo, y = yearNow(); if (!c) return [];
  const L = [
    ceoAct('prod', y >= 1990 ? 'Lancer un nouveau produit' : 'Lancer une nouvelle activité', c => { if (chance(.55)) { c.mom = (c.mom || 0) + .08; c.img = clamp(c.img + 5); return [pick([`Le nouveau produit de ${c.n} est un carton. Les files d'attente font le tour du pâté de maisons.`, `Succès ! La presse parle d'un « coup de génie ». Tu fais semblant que c'était prévu.`]), 'g']; } c.mom = (c.mom || 0) - .06; c.conf = clamp(c.conf - 8); return [pick(['Flop total. Le produit finit en promo, puis en décharge.', 'Le lancement est un fiasco. Même tes enfants refusent de l\'utiliser.']), 'b']; }),
    ceoAct('buy', 'Racheter un concurrent', c => { const cost = Math.round(c.rev * .3); if (chance(.5 + (p.st.smarts - 50) / 200)) { c.rev = Math.round(c.rev * 1.25); c.cap = Math.round(c.cap * 1.2); c.conf = clamp(c.conf + 6); return [`Tu rachètes ton principal concurrent pour ${fmt(cost)}. Les synergies fonctionnent. Les journaux t'appellent « le prédateur ».`, 'g']; } c.conf = clamp(c.conf - 12); c.mom = (c.mom || 0) - .05; return [`Le rachat tourne au cauchemar : cultures incompatibles, doublons partout, et ${fmt(cost)} envolés.`, 'b']; }),
    ceoAct('cut', 'Plan de licenciements', c => { const n = Math.round(c.emp * .1); c.emp -= n; c.mom = (c.mom || 0) + .04; c.px = Math.round(c.px * 1.08); c.img = clamp(c.img - 20); if (y >= 1900 && chance(.5)) queue('ceo_greve'); return [c.listed && yearNow() >= 1950 ? `Tu annonces ${n.toLocaleString('fr-FR')} suppressions de postes. L'action bondit de 8 %. Devant le siège, des salariés brûlent des pneus.` : `Tu renvoies ${n.toLocaleString('fr-FR')} employés. Les actionnaires se frottent les mains. Devant le siège, la colère gronde.`, 'n']; }),
    ceoAct('div', 'Verser un gros dividende', c => { c.conf = clamp(c.conf + 12); c.mom = (c.mom || 0) - .02; if (c.own) fx({ money: Math.round(c.cap * c.own * .02) }); return [`Les actionnaires reçoivent un dividende record. Ils t'adorent, pour cette année.${c.own ? ` Toi aussi, tu touches ta part.` : ''}`, 'g']; }),
    ceoAct('tv', y >= 1950 ? 'Donner une interview à la télé' : 'Donner une interview aux journaux', c => { if (chance(.65)) { c.img = clamp(c.img + 10); p.fame = clamp((p.fame || 0) + 3); return ['Interview réussie : tu as parlé d\'avenir, d\'innovation et de « valeurs ». L\'action monte de 2 %.', 'g']; } c.img = clamp(c.img - 15); c.conf = clamp(c.conf - 6); return [pick(['Gaffe en direct : tu ne connaissais pas le prix d\'une baguette. La vidéo tourne partout.', 'Tu as qualifié tes clients de « gens simples ». Le bad buzz dure trois semaines.']), 'b']; })
  ];
  if (y >= 1970) L.push(ceoAct('delo', 'Délocaliser la production', c => { c.mom = (c.mom || 0) + .05; c.img = clamp(c.img - 15); if (chance(.3)) queue('ceo_scandale'); return ['Les usines déménagent à l\'autre bout du monde. Les marges grimpent. Le ministre de l\'Industrie te convoque.', 'n']; }));
  if (y >= 1960) L.push(ceoAct('green', y >= 2000 ? 'Plan climat et RSE' : 'Investir dans le social', c => { c.img = clamp(c.img + 18); c.mom = (c.mom || 0) - .01; return [y >= 2000 ? 'Panneaux solaires, voitures électriques et rapport RSE de 200 pages. Les ONG restent méfiantes, la presse applaudit.' : 'Crèche d\'entreprise, cantine améliorée, primes : tes salariés t\'appellent « le bon patron ».', 'g']; }));
  if (!c.listed && bourseOk()) L.push(ceoAct('ipo', 'Entrer en Bourse', c => { c.listed = true; c.cap = Math.round(c.cap * 1.4); c.conf = clamp(c.conf + 5); if (c.own) { const g = Math.round(c.cap * c.own * .15); fx({ money: g }); c.own *= .8; return [`${c.n} entre en Bourse. Cloche, champagne, et l'action prend 30 % le premier jour. Tu revends une partie de tes parts : ${fmt(g)}.`, 'big']; } return [`${c.n} entre en Bourse. L'action prend 30 % le premier jour. Tes stock-options valent soudain beaucoup plus.`, 'big']; }));
  if (c.opts > 0 && c.listed) L.push({ n: 'Vendre tes stock-options', d: () => `Environ ${fmt(Math.round(c.opts * c.px))}`, run: () => { const v = Math.round(c.opts * c.px); c.opts = 0; fx({ money: v }); if (v > 1e6 && chance(.25)) { c.img = clamp(c.img - 10); return [`Tu encaisses ${fmt(v)} de stock-options. La presse calcule combien d'années de SMIC ça représente. Le chiffre fait la une.`, 'n']; } return [`Tu encaisses ${fmt(v)} de stock-options. Ton banquier t'envoie des fleurs.`, 'g']; } });
  L.push({ n: 'Démissionner', danger: 1, run: () => ceoLeave(false) });
  return L;
}
function ceoLeave(fired) {
  const p = S.p, c = p.ceo; if (!c) return ['Bon.', 'n'];
  const para = !c.own && (y => y >= 1970)(yearNow()) ? Math.round(p.job.salary * (fired ? 2 : 1)) : 0;
  if (para) fx({ money: para }); const opts = c.listed && c.opts ? Math.round(c.opts * c.px * .5) : 0; if (opts) fx({ money: opts });
  if (c.own) { const v = Math.round(c.cap * c.own * .7); fx({ money: v }); }
  p.ceo = null; p.job = null; p.flags.exCeo = 1;
  return [fired ? `Le conseil d'administration te révoque. ${para ? `Parachute doré : ${fmt(para)}. ` : ''}Tu quittes le siège avec un carton et une plante verte.` : `Tu quittes la direction de ${c.n}.${para ? ` Indemnités : ${fmt(para)}.` : ''}${c.own ? ' Tu revends tes parts.' : ''} Ton successeur s'installe dans ton fauteuil avant même que tu sois parti${G('', 'e')}.`, fired ? 'b' : 'n'];
}
ACTIVITIES.push({ id: 'ceo', cat: 'argent', ic: 'briefcase', n: 'Diriger ton entreprise', d: () => { const c = S.p.ceo; return c ? `${c.n} · action ${c.px} · confiance du conseil ${c.conf}/100` : ''; }, w: 'free', ok: () => ceoActive(), why: () => 'Il faut être PDG', menu: () => ceoMenu() });

/* ---------- Conseil d'administration, scandales et médias ---------- */
const C_ = () => S.p.ceo;
ev({ id: 'ceo_ag', title: 'L\'assemblée générale', keep: true, t: () => { const c = C_(); return c ? `Assemblée générale des actionnaires de ${c.n}. ${c.conf >= 60 ? 'L\'ambiance est bonne, le buffet aussi.' : 'Dans la salle, des actionnaires mécontents brandissent des pancartes.'} Un petit porteur prend le micro pour te poser une question piège.` : 'Rien.'; },
  c: [['Répondre avec assurance', () => { const c = C_(); if (!c) return ['Bon.', 'n']; if (chance(.6)) { c.conf = clamp(c.conf + 8); return ['Réponse impeccable. La salle applaudit. Le petit porteur se rassoit, convaincu, ou épuisé.', 'g']; } c.conf = clamp(c.conf - 8); return ['Tu t\'es emmêlé·e dans les chiffres. Un murmure parcourt la salle. Pas bon.'.replace('emmêlé·e', G('emmêlé', 'emmêlée')), 'b']; }],
    ['Promettre une hausse du dividende', () => { const c = C_(); if (!c) return ['Bon.', 'n']; c.conf = clamp(c.conf + 12); c.mom = (c.mom || 0) - .03; return ['Tonnerre d\'applaudissements. Ton directeur financier, lui, a pâli.', 'g']; }]] });
ev({ id: 'ceo_activist', title: 'Un fonds activiste', keep: true, t: () => { const c = C_(); return c ? `Un fonds d'investissement agressif a racheté 8 % de ${c.n}. Il exige ta tête, ou la vente du groupe par morceaux.` : 'Rien.'; },
  c: [['Te battre', () => { const c = C_(); if (!c) return ['Bon.', 'n']; if (chance(.5)) { c.conf = clamp(c.conf + 10); return ['Tu rallies les autres actionnaires. Le fonds revend ses parts avec une petite perte et beaucoup de rancune.', 'g']; } c.conf = clamp(c.conf - 25); return ['Le fonds gagne le vote. Ton autorité est sérieusement entamée.', 'b']; }],
    ['Négocier un compromis', () => { const c = C_(); if (!c) return ['Bon.', 'n']; c.conf = clamp(c.conf - 5); c.mom = (c.mom || 0) + .02; return ['Tu cèdes deux sièges au conseil et une filiale. Le fonds est content. Toi, un peu moins.', 'n']; }]] });
ev({ id: 'ceo_rachat', title: 'Une offre de rachat', keep: true, t: () => { const c = C_(); return c ? `Un géant étranger veut racheter ${c.n} avec une prime de 40 %. Les actionnaires salivent. Le gouvernement s'inquiète.` : 'Rien.'; },
  c: [['Accepter et partir avec la fortune', () => { const c = C_(); if (!c) return ['Bon.', 'n']; if (c.opts) c.opts = Math.round(c.opts * 1.4); c.px = Math.round(c.px * 1.4); if (c.own) c.cap = Math.round(c.cap * 1.4); return ceoLeave(false); }],
    ['Refuser au nom de l\'indépendance', () => { const c = C_(); if (!c) return ['Bon.', 'n']; c.img = clamp(c.img + 10); c.conf = clamp(c.conf - 10); return ['Tu refuses. Le ministre te félicite à la télé, les actionnaires te maudissent en privé.', 'n']; }]] });
ev({ id: 'ceo_greve', title: 'Grève !', keep: true, t: () => { const c = C_(); return c ? `Les salariés de ${c.n} sont en grève. Les usines tournent au ralenti et les syndicats demandent à te voir.` : 'Rien.'; },
  c: [['Négocier avec les syndicats', () => { const c = C_(); if (!c) return ['Bon.', 'n']; c.img = clamp(c.img + 6); c.mom = (c.mom || 0) - .02; return ['Trois nuits de négociations, des croissants et un accord. Tout le monde a perdu un peu, donc c\'est un bon accord.', 'g']; }],
    ['Tenir bon', () => { const c = C_(); if (!c) return ['Bon.', 'n']; if (chance(.5)) { c.conf = clamp(c.conf + 5); return ['La grève s\'essouffle au bout de deux semaines. Le conseil salue ta fermeté. Les salariés, beaucoup moins.', 'n']; } c.mom = (c.mom || 0) - .07; c.img = clamp(c.img - 10); return ['La grève dure deux mois. Les pertes sont énormes et ton portrait est brûlé en effigie.', 'b']; }]] });
ev({ id: 'ceo_media', title: 'Sous les projecteurs', keep: true, t: () => { const c = C_(); return c ? `Un grand magazine veut faire ta couverture : « ${pick(['Le patron qui révolutionne', 'L\'homme ou la femme de l\'année', 'Le visage du capitalisme moderne'])} ». Le photographe attend.` : 'Rien.'; },
  c: [['Poser en costume, bras croisés', () => { const c = C_(); if (!c) return ['Bon.', 'n']; S.p.fame = clamp((S.p.fame || 0) + 8); c.img = clamp(c.img + 6); return ['La couverture est superbe. Ta mère en a acheté quarante exemplaires.', 'g']; }],
    ['Refuser, rester discret', () => { const c = C_(); if (!c) return ['Bon.', 'n']; c.conf = clamp(c.conf + 3); return ['Tu refuses. Le conseil apprécie un patron qui travaille plutôt qu\'un patron qui pose.', 'n']; }]] });
const CEO_SCANDALS = { tech: 'Une fuite de données expose les informations de millions de clients.', energie: 'Une marée noire souille des centaines de kilomètres de côtes.', finance: 'Des traders de ta banque ont manipulé des taux d\'intérêt.', luxe: 'Une enquête révèle les conditions de travail chez tes sous-traitants.', industrie: 'Un défaut de fabrication oblige à rappeler des milliers de produits.', commerce: 'Une enquête dénonce des marges abusives sur des produits essentiels.' };
ev({ id: 'ceo_scandale', title: 'Scandale', keep: true, t: () => { const c = C_(); return c ? `${CEO_SCANDALS[c.sect] || CEO_SCANDALS.industrie} ${c.n} fait la une de tous les journaux. Les caméras attendent devant le siège.` : 'Rien.'; },
  c: [['Assumer et présenter des excuses', () => { const c = C_(); if (!c) return ['Bon.', 'n']; c.img = clamp(c.img - 5); c.conf = clamp(c.conf - 5); c.mom = (c.mom || 0) - .03; return ['Tu présentes des excuses publiques et un plan de réparation. Ça coûte cher, mais ton honnêteté est saluée.', 'n']; }],
    ['Nier en bloc', () => { const c = C_(); if (!c) return ['Bon.', 'n']; if (chance(.4)) return ['Tu nies tout. L\'affaire finit par retomber. Pour l\'instant.', 'n']; c.img = clamp(c.img - 25); c.conf = clamp(c.conf - 20); if (chance(.3) && yearNow() >= 1900) { arrest(rnd(1, 3), 'Mis·e en examen pour mise en danger et dissimulation.'.replace('Mis·e', G('Mis', 'Mise'))); return ['Des documents internes prouvent que tu savais. Tu es mis·e en examen.'.replace('mis·e', G('mis', 'mise')), 'b']; } return ['Des documents internes prouvent que tu savais. Le scandale redouble.', 'b']; }],
    ['Désigner un responsable', () => { const c = C_(); if (!c) return ['Bon.', 'n']; c.conf = clamp(c.conf + 2); c.img = clamp(c.img - 8); return ['Un directeur est licencié pour l\'exemple. Il donne une interview vengeresse le lendemain.', 'n']; }]] });
ev({ id: 'ceo_fired', title: 'Révoqué·e', keep: true, t: () => { const c = C_(); return c ? `Réunion extraordinaire du conseil d'administration de ${c.n}. Tous les visages sont fermés. Le président du conseil s'éclaircit la gorge.` : 'Rien.'; },
  c: [['Accepter ton sort', () => ceoLeave(true)], ['Tenter un dernier discours', () => { const c = C_(); if (!c) return ['Bon.', 'n']; if (chance(.25)) { c.conf = 35; return ['Ton discours est si brillant que le conseil te laisse une dernière chance. Un an. Pas un jour de plus.', 'g']; } return ceoLeave(true); }]] });

/* ---------- L'héritage de l'entreprise familiale ---------- */
continueAs = (orig => (kid, god) => { const oc = S.p.ceo && S.p.ceo.own ? Object.assign({}, S.p.ceo) : null; const res = orig(kid, god);
  if (oc && S.p.age >= 22) { ceoStart(oc.n, oc.sect, oc.size, 'heir', oc.own); Object.assign(S.p.ceo, { rev: oc.rev, cap: oc.cap, px: oc.px, listed: oc.listed, conf: 50 }); say(`Tu hérites de la direction de ${oc.n}, l'entreprise familiale. Les vieux administrateurs te regardent comme un gamin qui joue au patron. À toi de leur prouver le contraire.`, 'big', 'Héritage'); }
  else if (oc) { S.p.flags.ceoHeir = oc; say(`Tu hérites des parts de ${oc.n}. Le conseil attend que tu aies l'âge de prendre la direction.`, 'n', 'Héritage'); }
  return res; })(continueAs);
crimeYear = (orig => () => { orig(); const p = S.p, h = p && p.flags.ceoHeir; if (h && p.age >= 22 && !ceoActive() && !p.prison) { p.flags.ceoHeir = null; ceoStart(h.n, h.sect, h.size, 'heir', h.own); say(`À ${p.age} ans, tu prends la direction de ${h.n}, l'entreprise familiale.`, 'big', 'Héritage'); } })(crimeYear);

/* ---------- Trophées ---------- */
CHALLENGES.push({ cat: 'Argent & Carrière', id: 'ceo', n: 'Grand patron', d: 'Diriger une grande entreprise', ok: p => !!p.ceo },
  { cat: 'Argent & Carrière', id: 'parachute', n: 'Parachute doré', d: 'Quitter la direction d\'une entreprise', ok: p => !!p.flags.exCeo });
