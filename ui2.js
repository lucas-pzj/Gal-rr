/* ===== GALÈRE v3 — interface (2/3) : carrière, biens, proches ===== */
const HOME_NAME = { parents: 'Chez tes parents', loc: 'En location', van: 'Dans un van', own: 'Propriétaire' };
const kv = (k, v) => `<div><div class="k">${k}</div><div class="v">${v}</div></div>`;
const barKV = (k, v, c) => `<div><div class="k">${k}</div><div class="bar"><i style="width:${v}%;--c:var(${c})"></i></div></div>`;
function mapActs(list, tag, icn, col) {
  return list.map(a => ({ n: a.n, d: a.d, dis: a.dis, danger: a.danger, rt: a.menu ? '›' : null, ic: a.ic || icn, c: a.danger ? 'var(--bad)' : (a.c || col),
    fn: () => a.menu ? pushSheet(() => ({ title: a.n, secs: menuSecs(a.menu(), tag) }))
      : a.danger ? confirmBox(`${a.n} ?`, 'Confirmer', () => run(a.run, tag)) : run(a.run, tag) }));
}
const y0 = () => yearNow();
const chanceLbl = c => c > .6 ? 'chances élevées' : c > .35 ? 'chances moyennes' : c > .15 ? 'chances faibles' : 'quasi impossible';
function reqText(j) {
  const p = S.p, eff = (j.age || 16) > 16 ? j.age : Math.max(minWorkAge(), j.age || 16);
  if (p.age < eff) return `Dès ${eff} ans`;
  if (j.sex && j.sex !== p.gender && (!j.sexTo || y0() <= j.sexTo)) return `Réservé aux ${j.sex === 'M' ? 'hommes' : 'femmes'} à ton époque`;
  if (j.wealth && p.wealth < j.wealth) return j.wealth >= 3 ? 'Réservé aux grandes familles' : 'Réservé aux familles aisées';
  if (j.lit && !p.lit) return 'Il faut savoir lire';
  if (j.clean && p.record) return 'Casier vierge exigé';
  if (j.odd && isRoyal()) return 'Indigne de ton rang';
  if (j.spec) return j.spec === 'medecine' ? 'Diplôme de médecine requis' : 'École de commerce requise';
  if (EDU_RANK[p.degree] < (j.deg || 0)) return ['', 'Brevet requis', 'Bac ou CAP requis', 'Licence requise', 'Master requis'][j.deg];
  return '';
}
const stageName = st => (typeof r39Stage === 'function' && r39Stage(st)) || ({ precepteur: S.p.gender === 'F' && yearNow() >= 1500 ? 'Chez la gouvernante et le précepteur' : 'Chez le précepteur', petite: 'Petite école', couvent: 'Au couvent des Ursulines', collège: yearNow() < 1882 ? 'Collège des jésuites' : yearNow() < 1975 ? 'CEG (collège)' : 'Collège', 'cours sup': 'Cours supérieur', fin: 'Fin de scolarité', maternelle: 'Maternelle', primaire: yearNow() < 1960 ? 'École communale' : 'Primaire' }[st] || capF(st));

/* ---------- Carrière ---------- */
function viewCareer() {
  const p = S.p, secs = [], K = C(), y = yearNow();
  if (p.prison) {
    const J = p.jailInfo || (p.jailInfo = { behav: 50, total: p.prison, served: 0, resp: 0, kind: 'prison' }), JK = JAIL_KIND[J.kind] || JAIL_KIND.prison;
    return { title: JK.n, hero: `<div class="card kv">${kv('Peine restante', ans(p.prison))}${kv('Déjà purgé', ans(J.served))}${barKV(`Comportement (${J.behav})`, J.behav, '--good')}${barKV(`Respect (${J.resp || 0})`, J.resp || 0, '--warn')}${cellMate() ? kv('Codétenu', esc(`${cellName(J.cell)} · ${cellTrait(J.cell).n}`)) : ''}${J.pg ? kv('Gang', esc(`${J.pg.n} · ${PG_RANKS[J.pg.rank]}`)) : ''}${J.plan && (planScore() || J.plan.dig) ? kv('Évasion', `${planScore()}/5${J.plan.dig ? ` · tunnel ${J.plan.dig} %` : ''}`) : ''}${p.record ? kv('Casier', `${p.record} condamnation${p.record > 1 ? 's' : ''}`) : ''}</div>`,
      intro: JK.lines[S.date.m % JK.lines.length],
      secs: [{ h: 'Vie en détention', items: mapActs(jailActions(), JK.n, 'lock', '#f2802b') }, ...prisonSecs(), { items: [{ n: 'Autres activités', d: 'Muscu, lecture, évasion…', ic: 'bolt', rt: '›', fn: () => pushSheet(viewActs) }] }] };
  }
  if (p.age < 3) return { title: 'Carrière', intro: 'Tu es un bébé. Ton seul taf : manger, dormir, hurler. Tu gères.' };
  if (p.mil) secs.push({ h: 'Sous les drapeaux', html: `<div class="card kv">${kv('Statut', esc(capF(p.mil.n)))}${p.mil.m ? kv('Reste', ans(p.mil.m)) : kv('Fin', 'Quand ce sera fini')}</div>` });
  if (p.school) {
    const sc = p.school, lbl = sc.stage === 'sup' ? supName(sc.kind) : stageName(sc.stage);
    const items = [{ n: 'Bosser à fond', d: 'Moyenne et intellect en hausse', ic: 'book', c: '#5aa9ff', fn: () => run(study, 'École') },
      { n: y < 1960 ? 'Faire l\'école buissonnière' : 'Sécher les cours', d: 'Bonheur en hausse, moyenne en chute', ic: 'moon', c: '#ffb23e', fn: () => run(skipClass, 'École') },
      { n: 'Faire le clown en classe', d: 'Gloire éphémère, punition probable', ic: 'mask', c: '#c77dff', fn: () => run(clown, 'École') }];
    items.push(...mapActs(etuActs(), 'Études', 'book', '#5aa9ff'));
    const sa = schoolAge(); if (sc.stage === 'sup' || !sa || p.age >= sa) items.push({ n: 'Arrêter les études', danger: 1, fn: () => confirmBox('Arrêter les études pour de bon ?', 'Arrêter', () => run(quitSchool, 'École')) });
    secs.push({ h: 'Études', html: `<div class="card kv">${kv('Où', esc(capF(lbl)))}${kv('Moyenne', `<span class="num">${(sc.grades / 5).toFixed(1).replace('.', ',')}/20</span>`)}${sc.left ? kv('Reste', ans(sc.left)) : ''}${sc.spe ? kv('Spécialité', esc(sc.spe)) : ''}${p.abroad ? kv('À l\'étranger', esc(p.abroad.place)) : ''}${p.coloc ? kv('Coloc', esc(p.coloc.n)) : ''}${kv('Diplôme actuel', eduName(p.degree))}</div>`, items });
  }
  if (p.job && p.job.id && p.job.id.startsWith('reconv_')) {
    const j = p.job;
    secs.push({ h: y < 1800 ? 'Ton métier' : 'Ta reconversion', html: `<div class="card kv">${reconvRows(j)}</div>`,
      items: mapActs(reconvActions(j), 'Taf', 'trend', '#3fd18b') });
  } else if (p.job && proOf(p.job)) {
    secs.push(proSection(p.job));
  } else if (p.job) {
    const j = p.job, def = jobDef(j.id, 'job'), nx = def && def.ladder && def.ladder[(j.lvl || 0) + 1];
    secs.push({ h: y < 1800 ? 'Ton métier' : 'Ton taf', html: `<div class="card kv">${kv('Poste', esc(j.title))}${kv('Salaire', `<span class="num">${fmt(j.salary)}</span>/an`)}${kv('Ancienneté', ans(j.yrs))}${barKV(`Performance (${j.perf})`, j.perf, j.warned ? '--bad' : '--good')}${j.warned ? kv('Statut', '<span style="color:var(--bad)">Sous avertissement</span>') : ''}${j.appr ? kv('Apprentissage', `encore ${ans(j.appr)}`) : ''}${nx ? kv('Prochain échelon', esc(gt(nx.t))) : ''}</div>`,
      items: [{ n: 'Bosser plus dur', d: nx ? 'Les promotions passent par là' : 'Ton patron remarquera. Peut-être.', ic: 'trend', c: '#3fd18b', fn: () => run(() => workHard('job'), 'Taf') },
        { n: 'Une journée au boulot (mini-jeu)', d: 'Montre ce que tu vaux, en 15 secondes', ic: 'spark', c: '#ff2e74', fn: () => run(jobGame, 'Taf') },
        ...(j.id === 'ceo' && p.ceo ? [{ n: 'Diriger ton entreprise', d: `${p.ceo.n} · action ${p.ceo.px} · conseil ${p.ceo.conf}/100`, ic: 'briefcase', c: '#f6c343', rt: '›', fn: () => pushSheet(() => ({ title: p.ceo ? p.ceo.n : 'Entreprise', secs: menuSecs(p.ceo ? ceoMenu() : [], 'Entreprise') })) }] : []),
        { n: 'Demander une augmentation', d: 'Mieux vaut avoir de bonnes perfs', ic: 'coin', c: '#f5c518', fn: () => run(askRaise, 'Taf') },
        { n: 'Démissionner', danger: 1, fn: () => confirmBox(`Démissionner de ton poste de ${j.title} ?`, 'Démissionner', () => run(() => quitJob('job'), 'Taf')) }] });
  } else if (p.retired) secs.push({ h: 'Retraite', html: `<div class="card kv">${kv('Pension', `<span class="num">${fmt(p.pension)}</span>/an`)}${kv('Statut', 'Pantoufles officielles')}</div>` });
  if (p.side) secs.push({ h: 'Job étudiant', html: `<div class="card kv">${kv('Poste', esc(p.side.title))}${kv('Salaire', `<span class="num">${fmt(p.side.salary)}</span>/an`)}</div>`,
    items: [{ n: 'Bosser plus dur', ic: 'trend', c: '#3fd18b', fn: () => run(() => workHard('side'), 'Job étudiant') }, { n: 'Arrêter ce job', danger: 1, fn: () => run(() => quitJob('side'), 'Job étudiant') }] });
  for (const co of p.cos || []) secs.push(coSection(co));
  if (!p.prison && !p.mil && p.age >= (y < -3000 ? 14 : 16) && (p.cos || []).length < 3) secs.push({ h: (p.cos || []).length ? 'Entreprendre encore' : 'Entreprendre', items: [coFoundItem()] });
  if (p.job && oddDef()) secs.push(oddSection());
  else if (discCount()) secs.push({ h: 'Carnet de découvertes', items: [carnetItem()] });
  if (p.sport) secs.push(sportSection());
  if (p.art) secs.push(artSection());
  if (p.music) secs.push(musicSection());
  else if (p.age >= 6 && !p.mil && !(p.art && p.art.d === 'musique' && !p.art.ret)) secs.push({ h: 'Musique', items: [musicStartItem()] });
  if (p.inf) secs.push(infSection());
  else if (p.age >= 13 && !p.mil && infOpen()) secs.push({ h: 'Influence', items: mapActs([infStartItem()], 'Influence', 'spark', '#c77dff') });
  if (p.cinema) secs.push(cinemaSection());
  else if (p.age >= 8 && !p.mil && yearNow() >= 1895 && !(p.art && p.art.d === 'cinema' && !p.art.ret)) secs.push({ h: 'Cinéma', items: [cinemaStartItem()] });
  if (p.peinture) secs.push(peintSection());
  else if (p.age >= 8 && !p.mil && !(p.art && p.art.d === 'peinture' && !p.art.ret)) secs.push({ h: 'Peinture', items: [peintStartItem()] });
  if (p.sculpture) secs.push(sculptSection());
  else if (p.age >= 12 && !p.mil && !(p.art && p.art.d === 'sculpture' && !p.art.ret)) secs.push({ h: 'Sculpture', items: [sculptStartItem()] });
  if (p.theatre) secs.push(theatSection());
  else if (p.age >= 10 && !p.mil && !(p.art && p.art.d === 'theatre' && !p.art.ret)) secs.push({ h: 'Théâtre', items: [theatStartItem()] });
  if (p.danse) secs.push(danseSection());
  else if (p.age >= 6 && !p.mil && !(p.art && p.art.d === 'danse' && !p.art.ret)) secs.push({ h: 'Danse', items: [danseStartItem()] });
  if (p.litterature) secs.push(litSection());
  else if (p.age >= 12 && p.lit && !p.mil && !(p.art && p.art.d === 'lettres' && !p.art.ret)) secs.push({ h: 'Littérature', items: [litStartItem()] });
  if (p.humour) secs.push(humSection());
  else if (p.age >= 12 && !p.mil && !(p.art && p.art.d === 'humour' && !p.art.ret)) secs.push({ h: 'Humour', items: [humStartItem()] });
  if (p.photo) secs.push(photoSection());
  else if (p.age >= 12 && !p.mil && !(p.art && p.art.d === 'photo' && !p.art.ret)) secs.push({ h: 'Photographie', items: [photoStartItem()] });
  if (p.royal && S.realm) secs.push(royalSection());
  if (p.pol) secs.push(polSection());
  if (isNoble() || p.terre || (p.hon && (p.hon.lh || p.hon.gb || p.hon.acad))) secs.push(nobleSection());
  if (p.flags.famous) secs.push(fameSection());
  if (p.gang) {
    const g = p.gang, R0 = gangRanks(), nx = R0[g.rank + 1], cs = crimState();
    secs.push({ h: y < 1815 ? 'Ta bande' : 'Le milieu', html: `<div class="card kv">${kv('Bande', esc(capF(g.name)))}${kv('Grade', esc(gangRank()))}${barKV(`Respect (${g.resp})`, g.resp, '--warn')}${barKV(`Loyauté du chef (${g.loyal})`, g.loyal, '--good')}${barKV(`Pression ${deArt(gangCops())} (${cs.heat})`, cs.heat, '--bad')}${kv('Ta part', `<span class="num">${fmt(gangCut())}</span>/an en liquide`)}${kv('Grade suivant', nx ? `${nx} (respect ${GANG_NEED[g.rank + 1]})` : 'Tu es au sommet')}</div>`,
      items: mapActs(gangActions(), 'Milieu', 'skull', '#a3a9bd') });
  }
  if (p.deal) {
    const d = p.deal, L = dealRole(d), cs = crimState(), K2 = dealKind() || { n: 'Trafic' };
    secs.push({ h: 'Le réseau', html: `<div class="card kv">${kv('Activité', esc(K2.n))}${kv('Ton rôle', esc(L.n))}${isPoint() && d.lvl >= 2 ? kv('Points de deal', d.pts) : ''}${barKV(`Réputation (${d.rep})`, d.rep, '--warn')}${barKV(`Pression ${deArt(dealCops())} (${cs.heat})`, cs.heat, '--bad')}${d.lvl >= 1 ? kv('Équipe', `${d.crew} personne${d.crew > 1 ? 's' : ''}`) : ''}${dealerRows(d)}${kv('Rapport estimé', `<span class="num">${fmt(Math.max(0, dealEst(d) - dealWages(d)))}</span>/an`)}${d.debt > 0 ? kv('Dette', `<span class="num">${fmt(d.debt)}</span>`) : ''}${kv('Peine encourue', esc(cap1(maxTxt(dealQ(d))) || 'lourde'))}</div>`,
      items: mapActs(dealActions(), 'Réseau', 'bag2', '#ffb23e') });
  }
  if (p.ill && ILL[p.ill.k]) secs.push(illSection());
  if (p.record || p.sursis || p.bracelet || (p.crim && (p.crim.heat > 0 || p.crim.enq > 0))) {
    const cs = crimState();
    secs.push({ h: 'Justice', html: `<div class="card kv">${kv('Casier', p.record ? `${p.record} condamnation${p.record > 1 ? 's' : ''}` : 'Vierge')}${p.sursis ? kv('Sursis', `jusqu'en ${yearLabel(p.sursis.until)}`) : ''}${p.bracelet ? kv('Bracelet électronique', `encore ${ans(p.bracelet)}`) : ''}${barKV(`Attention ${deArt(copName())} (${cs.heat})`, cs.heat, '--bad')}${cs.enq > 30 ? kv('Rumeurs', 'Une enquête te concerne') : ''}${p.flags.fugitive ? kv('Statut', 'En cavale') : ''}</div>` });
  }
  if (studentJobsOpen() && !p.side && y >= 1950) secs.push({ h: 'Jobs étudiants', items: STUDENT_JOBS.filter(j => avail(j)).map(j => {
    const bad = p.age < j.age ? `Dès ${j.age} ans` : j.deg && EDU_RANK[p.degree] < j.deg ? 'Bac requis' : '';
    return { n: gt(j.t), d: bad || `${fmt(j.s * K.sal)}/an · ${chanceLbl(hireChance(j))}`, dis: !!bad, ic: 'coin', c: '#f5c518', fn: () => run(() => applyJob(j, true), 'Job étudiant') };
  }) });
  if (!p.school && p.age >= 16 && !p.mil) {
    const k = [['fac', 'bac'], ['master', 'licence'], ['commerce', 'bac'], ['medecine', 'bac'], ['alternance', null]];
    const old = y < 1808;
    const items = k.filter(([id]) => supOk(id)).filter(([id, need]) => !need || EDU_RANK[p.degree] >= EDU_RANK[need] || (old && p.lit && id !== 'master' && id !== 'commerce'))
      .filter(([id]) => !(id === 'alternance' && p.age > 30) && !(id === 'master' && EDU_RANK[p.degree] >= 4) && !(p.age < 18 && id !== 'alternance'))
      .map(([id]) => ({ n: capF(supName(id)), ic: 'cap', c: '#5aa9ff', d: supWhy(id) || `${ans(SUP[id].yrs)}${SUP[id].cost > 1000 ? ` · ${fmt(SUP[id].cost * K.cost)}/an` : ''}${id === 'medecine' && p.st.smarts < 70 ? ' · intellect 70 requis' : ''}`, dis: !!supWhy(id) || (id === 'medecine' && p.st.smarts < 70),
        fn: () => run(() => startSup(id), 'Études') }));
    if (items.length || y >= 1200) secs.push({ h: 'Reprendre des études', items, empty: y < 1200 ? 'Il n\'y a pas encore d\'université à ton époque.' : 'Aucune formation accessible avec ton niveau.' });
  }
  if (p.age >= Math.min(12, minWorkAge()) && !p.mil) {
    const pool = jobPool();
    const groups = Object.entries(JOB_CATS).map(([cat, h]) => {
      const js = pool.filter(j => j.cat === cat).sort((a, b) => jobOk(b) - jobOk(a) || a.s - b.s);
      const okN = js.filter(jobOk).length;
      return { h, badge: `${okN}/${js.length}`, n: js.length, items: js.map(j => { const r = reqText(j); return { n: jobTitle(j), d: `${fmt(j.s * K.sal)}/an · ${r || capF(chanceLbl(hireChance(j)))}`, dis: !jobOk(j), fn: () => run(() => applyJob(j), 'Candidature') }; }) };
    }).filter(g => g.n);
    secs.push({ h: y < 1800 ? 'Métiers de ton époque' : 'Offres d\'emploi', groups });
  }
  const notes = [p.age < minWorkAge() ? `Trop jeune pour travailler : à ton époque, on commence vers ${minWorkAge()} ans.` : '', p.permit && p.permit.noWork ? 'Ton visa retraite ne t\'autorise pas à travailler ici.' : '', y >= 1900 && !speaks(p, K) && p.age >= 16 ? `Tu ne parles pas ${LANG_NAME[K.lang]} : les recruteurs grimacent.` : ''].filter(Boolean).join(' ');
  return { title: 'Carrière', intro: notes, secs };
}
function sportSection() {
  const p = S.p, sp = p.sport, D = SP[sp.id], sk = p.skills[sp.id] || 0, k = D.kind, rows = [];
  rows.push(kv('Discipline', esc(D.n) + (sp.pos ? ` · ${esc(sp.pos)}` : '')));
  rows.push(kv('Statut', k === 'folk' && sp.stage !== 'ret' ? `${esc(stageLabel(sp))} <span class="fine">(réputation ${sp.rp || 0}/100)</span>` : esc(stageLabel(sp))));
  if (sp.club && sp.stage !== 'ret') rows.push(kv(D.clubLbl || (k === 'motor' ? 'Écurie' : k === 'combat' ? 'Salle' : 'Club'), esc(sp.club)));
  if (sp.stage === 'pro' && !ANCIENT[k] && k !== 'folk') rows.push(kv('Niveau', esc(tierComp(sp) || tierName(sp))));
  if (sp.con) rows.push(kv(k === 'folk' && yearNow() < 1900 ? 'Engagement' : 'Contrat', `${sp.con.sal ? `<span class="num">${fmt(sp.con.sal)}</span>/an` : esc((D.pro && D.pro.zero) || 'sans salaire')} · ${sp.con.y >= 50 ? 'sans limite' : ans(Math.max(0, sp.con.y))}`));
  if (sp.spons) rows.push(kv('Sponsors', `<span class="num">${fmt(sp.spons)}</span>/an`));
  if (k === 'tennis' && sp.stage === 'pro') rows.push(kv('Classement', `${sp.rank}e mondial`));
  if (k === 'combat' || k === 'arena' || k === 'folk') rows.push(kv(k === 'folk' ? 'Bilan' : 'Palmarès', `${sp.rec.w} V · ${sp.rec.l} D${sp.rec.ko ? ` · ${sp.rec.ko} KO` : ''}`));
  if (k === 'athletics' && sp.best) rows.push(kv('Record perso', esc(athleFmt(sp, sp.best))));
  if (sp.caps) rows.push(kv('Sélections', sp.caps));
  if (sp.natCC) rows.push(kv('Sélection nationale', `${flagOf(sp.natCC)} ${esc(countryName(sp.natCC))}`));
  if (sp.rival) rows.push(kv('Rival·e', esc(sp.rival)));
  rows.push(barKV(`Niveau de jeu (${sk})`, sk, '--good'));
  if (sp.stage !== 'ret') rows.push(barKV(`Forme (${sp.form})`, sp.form, '--s-health'));
  if (p.god) rows.push(kv('Potentiel (caché)', `${ensurePot(sp.id)}/100`));
  if (sp.inj) rows.push(kv('Blessure', `${ans(sp.inj)} d'arrêt`));
  if (sp.ban) rows.push(kv('Suspension', ans(sp.ban)));
  if (sp.pal && sp.pal.length) rows.push(kv('Titres', esc(sp.pal.slice(-3).join(' · ')) + (sp.pal.length > 3 ? ` (+${sp.pal.length - 3})` : '')));
  const palItem = sp.pal && sp.pal.length ? [{ n: `Voir tout le palmarès (${sp.pal.length})`, ic: 'trophy', c: '#ffd23e', d: 'Tous les titres et sélections de ta carrière', rt: '›', fn: () => pushSheet(viewPalmares) }] : [];
  const clubItem = k === 'team' && sp.stage === 'pro' && sp.con ? [{ n: 'Championnat & club', ic: 'shield', c: '#38d9f5', d: 'Classement, derby, transferts et identité du club', rt: '›', fn: () => pushSheet(viewClub) }] : [];
  const leaguesItem = sp.id === 'foot' ? [{ n: 'Championnats européens', ic: 'globe', c: '#8e7dff', d: sp.targetLeague ? `Objectif actuel : ${LEAGUES_TOP5.find(L => L.id === sp.targetLeague).n}` : 'Découvre le Top 5 européen et vise un championnat', rt: '›', fn: () => pushSheet(viewLeagues) }] : [];
  const offers = sp.offers && sp.offers.length ? [{ n: `Voir les offres (${sp.offers.length})`, ic: 'briefcase', c: '#f6c343', d: 'Signer, négocier ou refuser', rt: '›', fn: () => { if (!S.queue.some(q => q.id === 'sp_offers')) queue('sp_offers', { why: 'Les offres sont toujours sur la table' }); closeSheet(); flow(); } }] : [];
  return { h: 'Carrière sportive', html: `<div class="card kv">${rows.join('')}</div>`, items: palItem.concat(clubItem).concat(leaguesItem).concat(offers).concat(mapActs(sportActions(), D.n, 'ball', '#3fd18b')) };
}

/* ---------- Biens ---------- */
const CAT_OF = k => ASSET_CATS.find(c => c[0] === k) || ASSET_CATS[0];
const canBuy = () => S.p.age >= (yearNow() < 1800 ? 16 : 18) && !S.p.prison;
function viewAssets() {
  const p = S.p, secs = [], adult = canBuy();
  const owned = ASSET_CATS.map(([k, h, icn, col]) => ({ h, items: p.assets.filter(a => a.k === k).map(a => ({ n: a.n + (a.main ? ' (résidence)' : ''), ic: icn, c: col,
    d: `Valeur ${fmt(a.value)}${a.loan ? ` · crédit ${fmt(a.loan)}` : ''}${PHYS[a.k] ? ` · état ${a.cond} %` : ''}${a.rented && !a.main ? ' · loué' : ''}${a.dirty ? ' · payé en liquide' : ''}`, rt: '›', fn: () => pushSheet(() => viewAsset(a)) })) })).filter(g => g.items.length);
  if (owned.length) owned.forEach(g => secs.push(g)); else secs.push({ h: 'Tes biens', items: [], empty: yearNow() < -3000 ? 'Rien. Même pas un beau caillou.' : 'Rien. Même pas un vélo.' });
  secs.push({ h: 'Acheter', items: ASSET_CATS.map(([k, h, icn, col]) => {
    const n = k === 'place' ? ASSETS.filter(a => a.k === 'place' && avail(a)).length : ASSETS.filter(a => a.k === k && avail(a)).length;
    return { n: h, ic: icn, c: col, d: !adult ? `Dès ${yearNow() < 1800 ? 16 : 18} ans, hors prison` : n ? `${n} choix à ton époque` : 'Rien de tel à ton époque', dis: !adult || !n, rt: '›', fn: () => pushSheet(() => k === 'place' ? viewPlacements() : viewShop(k)) };
  }) });
  const mv = [];
  if (adult && p.home === 'parents') mv.push({ n: 'Quitter le nid', ic: 'key', c: '#3fd18b', d: `Loyer : environ ${fmt(LIVING.loc * C().cost * livingMult())} par an`, fn: () => run(() => { p.home = 'loc'; fx({ happy: 6 }); return [yearNow() < 1900 ? 'Tu loues une chambre sous les toits. Il y a un seau et une fenêtre.' : 'Tu as pris un studio. Les murs sont en papier, le voisin aussi.', 'g']; }, 'Logement') });
  if (adult && ['loc', 'van'].includes(p.home) && !ownsHome() && rels('parent').length) mv.push({ n: 'Retourner chez tes parents', ic: 'home', c: '#a3a9bd', d: 'Économique, humiliant', fn: () => run(() => { p.home = 'parents'; fx({ happy: -6 }); return ['Retour dans ta chambre d\'enfant. Rien n\'a bougé.', 'b']; }, 'Logement') });
  secs.push({ h: 'Bourse & banque', items: [{ n: yearNow() >= 1602 ? 'Bourse, épargne & crédit' : 'Épargne & crédit', ic: 'chart', c: '#2fb67a', d: `Portefeuille ${fmt(pfValue())} · épargne ${fmt(bankNet() + ((S.p.bank && S.p.bank.debt) || 0))}`, rt: '›', fn: () => pushSheet(viewBourse) }] });
  secs.push({ h: 'Logement', items: mv });
  const pl = placeInfo(p.country);
  return { title: 'Biens', hero: `<div class="card kv">${kv('Patrimoine net', `<span class="num">${fmt(netWorth())}</span>`)}${(p.dirty || 0) > 0 ? kv('Liquide planqué', `<span class="num">${fmt(p.dirty)}</span>`) : ''}${kv('Logement', HOME_NAME[ownsHome() ? 'own' : p.home])}${kv('Pays', `${pl.f} ${esc(pl.n)}`)}${kv('Monnaie', CUR_NAME[curAt(yearNow()).u] || cap1(curAt(yearNow()).u))}${kv('Coût de la vie', `×${C().cost.toFixed(2).replace('.', ',')}`)}</div>`, secs };
}
function shopList(k) { S.shop = S.shop || {}; return S.shop[k] || (S.shop[k] = shopItems(k)); }
const assetHint = it => { const d = it.def || {}; return it.k === 'invest' ? `rendement ≈ ${Math.round((d.rent || .04) * 100)} %/an` : it.k === 'biz' ? `marge ≈ ${Math.round((d.margin || 0) * 100)} %` : it.k === 'car' || it.k === 'boat' || it.k === 'air' ? 'perd de la valeur' : it.k === 'lux' ? ((d.g || 0) > .02 ? 'peut prendre de la valeur' : 'pour le plaisir') : ''; };
function viewShop(k) {
  const [, h] = CAT_OF(k);
  return { title: h, intro: `Les annonces changent à chaque période. Tu as <span class="num">${fmt(S.p.money)}</span>${(S.p.dirty || 0) > 0 ? ` et <span class="num">${fmt(S.p.dirty)}</span> en liquide` : ''}.`,
    secs: [{ items: shopList(k).map(it => ({ n: it.n, d: assetHint(it), rt: `<span class="num">${fmt(it.price)}</span>`, fn: () => pushSheet(() => viewBuy(it)) })), empty: 'Plus rien en vente pour l\'instant.' }] };
}
function viewBuy(it) {
  const p = S.p, cr = creditOk(it.k);
  const go = how => run(() => { const r = buy(it, how); if (r[1] !== 'x') { S.shop[it.k] = (S.shop[it.k] || []).filter(x => x !== it); UI.stack = [viewAssets]; } return r; }, 'Achat');
  const items = [{ n: 'Payer comptant', ic: 'coin', c: '#f5c518', d: p.money >= it.price ? 'Le vendeur adore ça' : `Il te manque ${fmt(it.price - p.money)}`, dis: p.money < it.price, fn: () => go('cash') }];
  if (cr) items.push({ n: 'À crédit sur 20 ans', ic: 'cal', c: '#5aa9ff', d: `Apport de ${fmt(Math.round(it.price * .2))}, revenus réguliers exigés`, fn: () => go('credit') });
  if ((p.dirty || 0) >= it.price) items.push({ n: 'Payer en liquide', ic: 'bag2', c: '#a3a9bd', danger: 1, d: it.price > cashLimit() ? `Au-delà de ${fmt(cashLimit())}, ça attire l'attention` : 'Discret, pour l\'instant', fn: () => go('dirty') });
  return { title: it.n, intro: `Prix : <span class="num">${fmt(it.price)}</span>.${assetHint(it) ? ' ' + capF(assetHint(it)) + '.' : ''}${!cr ? ' Pas de crédit pour ça à ton époque.' : ''}`, secs: [{ items }] };
}
function viewPlacements() {
  const defs = ASSETS.filter(a => a.k === 'place' && avail(a));
  return { title: 'Placements', intro: `Rendement moyen et risque, sur le long terme. Tu as <span class="num">${fmt(S.p.money)}</span>.`,
    secs: [{ items: defs.map(d => ({ n: d.n, ic: 'trend', c: '#a3a9bd', d: `≈ ${Math.round(d.g * 100)} %/an · risque ${d.v < .05 ? 'faible' : d.v < .15 ? 'moyen' : d.v < .4 ? 'élevé' : 'délirant'}`, rt: '›',
      fn: () => pushSheet(() => ({ title: d.n, secs: [{ items: [1000, 10000, 100000, 1000000].map(m => ({ n: `Placer ${fmt(m)}`, dis: S.p.money < m, fn: () => run(() => { const r = buyPlacement(d, m); if (r[1] !== 'x') UI.stack = [viewAssets]; return r; }, 'Placement') })) }] })) })) }] };
}
function viewAsset(a) {
  const p = S.p, [, h, icn, col] = CAT_OF(a.k);
  const rows = [kv('Catégorie', h), kv('Valeur estimée', `<span class="num">${fmt(a.value)}</span>`), kv('Payé', `<span class="num">${fmt(a.cost)}</span>`)];
  if (a.loan) rows.push(kv('Crédit restant', `<span class="num">${fmt(a.loan)}</span>`));
  if (PHYS[a.k]) rows.push(barKV(`État (${a.cond} %)`, a.cond, a.cond < 40 ? '--bad' : '--good'), kv('Assurance', a.ins ? 'Oui' : 'Non'));
  if (a.k === 'biz') rows.push(kv('Marge', `${Math.round(a.margin * 100)} %`));
  if (a.rented && !a.main) rows.push(kv('Location', 'En cours'));
  return { title: a.n, hero: `<div class="card kv">${rows.join('')}</div>`,
    secs: [{ items: assetActions(a).map(x => ({ n: x.n, d: x.d, ic: x.ic || icn, c: x.danger ? 'var(--bad)' : (x.c || col), danger: x.danger, rt: x.menu ? '›' : null,
      fn: () => {
        const wrap = f => run(() => { const r = f(); if (!S.p.assets.includes(a)) UI.stack = [viewAssets]; return r; }, 'Biens');
        if (x.menu) pushSheet(() => ({ title: x.n, secs: [{ items: x.menu().map(m => ({ n: m.n, d: m.d, fn: () => wrap(m.run) })) }] }));
        else if (x.danger) confirmBox(`${x.n} ?`, 'Confirmer', () => wrap(x.run)); else wrap(x.run);
      } })) }] };
}

/* ---------- Proches ---------- */
const GROUPS = [['Famille', 'parent|sib'], ['Famille élargie', 'gp|au|cousin'], ['Couple', 'lover|spouse'], ['Enfants', 'kid'], ['Belle-famille', 'inlaw'], ['Potes', 'friend'], ['Ex', 'ex'], ['Animaux', 'pet']];
const TREE_GROUPS = [['Grands-parents', 'gp'], ['Parents', 'parent'], ['Oncles & tantes', 'au'], ['Frères & sœurs', 'sib'], ['Cousins', 'cousin'], ['Conjoint', 'lover|spouse'], ['Enfants', 'kid'], ['Belle-famille', 'inlaw']];
function relItem(r) {
  const act = r.alive ? relActivityLabel(r) : '';
  return { av: pf(r, { mood: r.alive ? r.rel : 50, dead: !r.alive }), n: r.first + (r.last ? ' ' + r.last : ''),
    d: `${roleLabel(r)}${sideLabel(r)} · ${ans(r.age)}${act ? ' · ' + act : ''}${r.cit && r.cit !== S.p.country ? ' · ' + flagOf(r.cit) : ''}`, rt: r.alive ? miniBar(r.rel) : '✝', fn: () => pushSheet(() => viewPerson(r)) };
}
function viewFamilyTree() {
  const p = S.p, secs = [];
  for (const [h, t] of TREE_GROUPS) { const items = p.rels.filter(r => r.alive && t.split('|').includes(r.type)).map(relItem); if (items.length) secs.push({ h, items }); }
  if (!secs.length) secs.push({ html: '<div class="card">Ta famille est encore un mystère à ce stade de ta vie.</div>' });
  return { title: 'Arbre généalogique', secs };
}
function viewRels() {
  const p = S.p, secs = [];
  if (p.preg) secs.push({ html: `<div class="card">${ic('baby')} <b>${p.preg.adopt ? 'Adoption en cours' : 'Bébé en route'}</b> · arrivée cette année</div>` });
  const topItems = [];
  if (p.age >= 4 && !p.prison) topItems.push({ n: 'Se faire un pote', ic: 'users', c: '#3fd18b', d: 'Ça dépend de ton charme', fn: () => run(makeFriend, 'Potes') });
  if (rels('parent|sib|gp|au|cousin|kid|spouse|lover|inlaw|friend').length >= 2 && !p.prison) topItems.push({ n: 'Passer du temps avec tout le monde', ic: 'users', d: 'Un petit mot à chacun de tes proches disponibles', fn: () => run(timeWithAll, 'Proches') });
  if (rels('parent|sib|gp|au|cousin|kid|spouse|inlaw').length >= 2 && !p.prison) topItems.push({ n: 'Organiser une réunion de famille', ic: 'users', d: 'Tout le monde, autour d\'une table. Ça peut mal finir.', fn: () => run(familyReunion, 'Famille') });
  topItems.push({ n: 'Voir l\'arbre généalogique', ic: 'home', d: 'Toute la tribu, triée par branche', fn: () => pushSheet(viewFamilyTree) });
  if (p.rels.some(r => r.type === 'kid' && r.alive) && !p.prison) topItems.push({ n: 'Changer de vie', ic: 'dna', d: 'Incarner un de tes enfants, sans mourir', fn: () => pushSheet(viewSwitchKid) });
  secs.push({ items: topItems });
  for (const [h, t] of GROUPS) secs.push({ h, items: p.rels.filter(r => r.alive && t.split('|').includes(r.type)).map(relItem) });
  secs.push({ h: 'Disparus', items: p.rels.filter(r => !r.alive && r.type !== 'gone').map(relItem) });
  return { title: 'Proches', secs };
}
function kidPreview(r) {
  const kd = r.dev; if (!kd) return r.age < 3 ? 'Encore un bébé' : '';
  const avg = (kd.happy + kd.health + kd.smarts + kd.disc) / 4;
  return avg >= 70 ? 'Épanoui·e, grandit bien' : avg <= 30 ? 'Enfance compliquée' : 'Grandit sans histoire';
}
function viewSwitchKid() {
  const p = S.p, kids = p.rels.filter(r => r.type === 'kid' && r.alive);
  return { title: 'Changer de vie', intro: 'Tu abandonnes les commandes et prends la place d\'un de tes enfants. Ta vie actuelle continue en arrière-plan, en tant que proche.',
    secs: [{ h: 'Tes enfants', items: kids.map(r => ({ av: pf(r, { mood: r.rel }), n: r.first + (r.last ? ' ' + r.last : ''), d: `${ans(r.age)} · ${kidPreview(r)}`, rt: '›',
      fn: () => showSwitchKid(r) })),
      empty: 'Aucun enfant à incarner pour l\'instant.' }] };
}
function viewPerson(r) {
  let extra = r.retired ? kv('Activité', 'Retraité·e') : r.job ? kv('Métier', esc(capF(r.job))) : r.study ? kv('Études', esc(cap1(STUDY_LABEL[r.study] || 'étudie'))) : '';
  const lv = relLoveLabel(r); if (lv) extra += kv('Vie amoureuse', esc(lv)); extra += famKV(r);
  return { title: r.first + (r.last ? ' ' + r.last : ''),
    hero: `<div class="hero">${pf(r, { mood: r.alive ? r.rel : 50, dead: !r.alive })}<div><b>${esc(roleLabel(r))}${sideLabel(r)}${r.alive ? '' : ` (${ag(r, 'décédé', 'décédée')})`}</b><span>${ans(r.age)}${r.cit ? ` · ${flagOf(r.cit)} ${esc(countryName(r.cit))}` : ''}</span></div></div>`,
    secs: [{ html: r.alive || extra ? `<div class="card kv">${r.alive ? barKV(`Relation (${r.rel})`, r.rel, r.rel < 30 ? '--bad' : '--good') : ''}${extra}</div>` : '',
      items: (S.p.prison && r.alive ? [] : relActions(r)).map(a => a.menu ? { n: a.n, d: a.d, rt: '›', fn: () => pushSheet(() => ({ title: a.n, secs: menuSecs(a.menu(), r.first) })) } : ({ n: a.n, d: a.d, danger: a.danger, fn: () => { const b = r.rel; const go = () => run(() => { const res = a.run(); if (r.rel !== b) FX.push(['rel', r.rel - b]); return res; }, r.first); a.danger ? confirmBox(`${a.n} ?`, 'Confirmer', go) : go(); } })),
      empty: 'Tu es en détention. Écris-lui une lettre depuis l\'onglet Prison.' }] };
}
