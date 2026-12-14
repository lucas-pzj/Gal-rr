/* ===== GALÈRE v5.30 — les grands métiers en vraies carrières : médecin, avocat·e, juge, policier·ère ===== */
/* On ne réinvente pas l'accès : ce sont les métiers existants (cf. careers.js : médecine = 9 ans d'études, avocat = master,
   police = casier vierge…). Une fois embauché·e, le poste reçoit un état propre (j.pc) et sort du système générique :
   formation (internat, barreau, école de police, ENM), réputation, grades, actions et événements dédiés.
   j.pc = { k: 'med'|'law'|'judge'|'cop', rep, y0, train, rank, base, ... champs propres à chaque métier } */
const PRO_JOBS = { medecin: 'med', chir: 'med', medecin_old: 'med', barbier_chir: 'med', avocat: 'law', avocat_old: 'law', magistrat: 'judge', police: 'cop', gendarme: 'cop', guet: 'cop' };
const proOf = j => (j && PRO_JOBS[j.id]) || null;
const PRO_INIT = {}, PRO_YEAR = {}, PRO_ACTS = {}, PRO_ROWS = {}, PRO_TITLES = {}, PRO_TRAIN = {};
const PRO_MULT = { med: [.45, 1, 1.4, 2, 3], law: [.6, 1, 1.6, 2.6, 4.5], judge: [.8, 1, 1.3, 1.7, 2.3], cop: [.8, 1, 1.25, 1.6, 2.3] };
const proRankOf = rep => rep < 20 ? 0 : rep < 40 ? 1 : rep < 60 ? 2 : rep < 80 ? 3 : 4;
const proTag = k => ({ med: 'Médecine', law: 'Barreau', judge: 'Justice', cop: 'Police', ff: 'Fast-food', com: 'Commerce', soin: 'Santé' }[k]);
function proEnsure(j) {
  if (!j) return { k: null, rep: 0 };
  if (j.pc) return j.pc;
  const k = proOf(j), y = yearNow();
  j.pc = Object.assign({ k, rep: 12, y0: y, train: 0, rank: 0, base: j.salary }, PRO_INIT[k] ? PRO_INIT[k](j) : {});
  const tr = PRO_TRAIN[k] && PRO_TRAIN[k](j);
  if (tr) { j.pc.train = tr.yrs; j.pc.trainN = tr.n; j.title = gt(tr.n); j.salary = Math.round(j.pc.base * tr.pay / 100) * 100; }
  else proRetitle(j, true);
  return j.pc;
}
function proRetitle(j, quiet) {
  const pc = j.pc, r = proRankOf(pc.rep), was = pc.rank;
  pc.rank = r;
  if (pc.train) return;
  j.title = PRO_TITLES[pc.k](j, r);
  j.salary = Math.round(pc.base * PRO_MULT[pc.k][r] * (pc.cab ? 1.5 : 1) / 100) * 100;
  j.perf = clamp(40 + pc.rep / 2);
  if (!quiet && r > was) { say(`PROMOTION : tu deviens ${lc1(j.title)}. Salaire : ${fmt(j.salary)} par an.`, 'big', proTag(pc.k)); fx({ happy: 8 }); }
}
function proYear(j) {
  const pc = proEnsure(j), p = S.p;
  if (pc.train) {
    pc.train--;
    if (!pc.train) {
      const ok = PRO_TRAIN[pc.k + 'Exam'] ? PRO_TRAIN[pc.k + 'Exam'](j) : true;
      if (ok === false) { pc.train = 1; say(`Recalé${G('', 'e')} à l'examen de fin de formation. Il faudra repasser l'an prochain.`, 'b', proTag(pc.k)); fx({ happy: -8 }); return; }
      proRetitle(j, true); say(`${ok === true ? 'Formation terminée' : ok} : te voilà ${lc1(j.title)}. Salaire : ${fmt(j.salary)} par an.`, 'big', proTag(pc.k)); fx({ happy: 10 });
    }
    return;
  }
  if (PRO_YEAR[pc.k]) PRO_YEAR[pc.k](j, pc);
  if (!p.job || p.job !== j) return;
  /* la réputation s'use un peu si on ne fait rien */
  if (!pc.act) pc.rep = clamp(pc.rep - rnd(0, 3)); pc.act = 0;
  if (p.age < 60) pc.rep = clamp(pc.rep + (hid('disc') - 50) / 40);
  proRetitle(j);
}
function proActions(j) {
  if (!j || !proOf(j)) return [];
  const pc = proEnsure(j), L = pc.train ? [{ n: 'Bûcher ta formation', d: `Encore ${ans(pc.train)} de formation`, ic: 'book', run: () => { if (lim('pro_study', 2)) return ['Tes yeux se ferment tout seuls. Repos.', 'x']; pc.rep = clamp(pc.rep + rnd(1, 3)); S.p.st.smarts = clamp(S.p.st.smarts + rnd(0, 2)); return [pick(['Nuits blanches sur les polycopiés. Tu progresses.', 'Fiches, révisions, café froid. Ça rentre.']), 'g']; } }] : PRO_ACTS[pc.k](j, pc);
  return L.concat([{ n: 'Démissionner', danger: 1, ic: 'cross', run: () => quitJob('job') }]);
}
/* chaque action « active » compte pour l'année (sinon la réputation s'effrite) */
const proAct = (pc, r) => { pc.act = 1; return r; };
function proSection(j) {
  const pc = proEnsure(j), y = yearNow();
  let h = kv('Poste', esc(j.title)) + kv('Salaire', `<span class="num">${fmt(j.salary)}</span>/an`) + kv('Ancienneté', ans(j.yrs));
  if (pc.train) h += kv('Formation', `encore ${ans(pc.train)}`);
  h += barKV(`Réputation (${Math.round(pc.rep)})`, pc.rep, '--warn');
  if (PRO_ROWS[pc.k]) h += PRO_ROWS[pc.k](j, pc);
  const head = { med: y < 1800 ? 'Ton art de soigner' : 'Ta carrière de médecin', law: 'Ta carrière au barreau', judge: 'Ta carrière de juge', cop: j.id === 'guet' ? 'Le guet' : j.id === 'gendarme' ? 'Ta carrière de gendarme' : 'Ta carrière dans la police', ff: pc.brand ? `Ta carrière chez ${pc.brand}` : 'Ta carrière au fast-food', com: pc.own ? `Ton commerce : ${pc.own}` : 'Ta carrière dans le commerce', soin: pc.own ? `Ta structure : ${pc.own}` : 'Ta carrière dans le soin' }[pc.k];
  return { h: head, html: `<div class="card kv">${h}</div>`, items: mapActs(proActions(j), proTag(pc.k), 'briefcase', '#3fd18b') };
}
