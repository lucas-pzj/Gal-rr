/* ===== GALÈRE v3 — interface (1/3) : rendu, feuilles, fenêtres ===== */
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* Typographie française : espaces insécables avant : ; ! ? % » et après « */
const prose = t => esc(t).replace(/ ([:;!?%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const STATS = [['happy', 'Bonheur', '--s-happy'], ['health', 'Santé', '--s-health'], ['smarts', 'Intellect', '--s-smarts'], ['looks', 'Physique', '--s-looks']];
const STAT_NAME = { happy: 'Bonheur', health: 'Santé', smarts: 'Intellect', looks: 'Physique', money: 'Argent', rel: 'Relation', fame: 'Popularité' };
const capF = t => t ? t[0].toUpperCase() + t.slice(1) : t;
const ans = n => `${n} an${n > 1 ? 's' : ''}`;
const miniBar = (v, c) => `<div class="bar mini"><i style="width:${v}%;--c:var(${c || (v < 30 ? '--bad' : '--good')})"></i></div>`;
function vibrate(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } }
/* ---------- Thème : sombre, clair ou automatique (selon l'appareil) ---------- */
const THEME_KEY = 'galere-theme-v1';
const Theme = { mode: 'auto' };
function themeLoad() { try { const t = localStorage.getItem(THEME_KEY); if (t === 'light' || t === 'dark') Theme.mode = t; } catch (e) { } }
function themeApply() { try { if (Theme.mode === 'light' || Theme.mode === 'dark') document.documentElement.setAttribute('data-theme', Theme.mode); else document.documentElement.removeAttribute('data-theme'); } catch (e) { } }
function setTheme(m) { Theme.mode = m; try { if (m === 'auto') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, m); } catch (e) { } themeApply(); }
themeLoad(); themeApply();
function pf(x, o = {}) {
  if (x.type === 'pet') return `<span class="pf" style="display:grid;place-items:center;background:linear-gradient(145deg,hsl(${hashStr(x.first) % 360} 70% 70%),hsl(${(hashStr(x.first) + 40) % 360} 70% 55%));color:#1a0e12">${ic('paw')}</span>`;
  return `<span class="pf">${avatar(x, o)}</span>`;
}
function playerPf(o = {}) { return pf(S.p, Object.assign({ mood: S.p.st.happy, dead: !!S.dead }, o)); }
function status() {
  const p = S.p, pl = placeInfo(p.country), y = yearNow();
  if (S.dead) return `${G('Décédé', 'Décédée')} · ${pl.f} ${p.city}`;
  if (p.prison) return `${(JAIL_KIND[(p.jailInfo || {}).kind] || JAIL_KIND.prison).n} · encore ${ans(p.prison)}`;
  const sp = p.sport;
  const pr = powerRole();
  const role = pr ? pr : p.mil ? capF(p.mil.n) : sp && sp.stage === 'pro' ? `${SP[sp.id].n} · ${stageLabel(sp)}` : p.job ? p.job.title : p.art && !p.art.ret && p.age >= 14 ? cap1(artTitle()) : p.cos && p.cos.length ? `${coBoss(p.cos[0])} · ${p.cos[0].n}` : p.gang && p.gang.rank >= 2 ? `${gangRank()} · ${p.gang.name}` : p.deal && p.deal.lvl >= 2 ? dealRole().n : p.ill && typeof ILL !== 'undefined' && ILL[p.ill.k] ? `${ILL[p.ill.k].ranks[p.ill.rank || 0]} · ${ILL[p.ill.k].n}`
    : p.school ? (p.school.stage === 'sup' ? `${G('Étudiant', 'Étudiante')} · ${supName(p.school.kind)}` : stageName(p.school.stage)) : sp && sp.stage !== 'ret' ? `${SP[sp.id].n} · ${stageLabel(sp)}` : p.retired ? G('Retraité', 'Retraitée')
      : p.age < 3 ? 'Bébé' : y < -3000 ? (p.age >= 14 ? G('Membre du clan', 'Membre du clan') : 'Enfant du clan') : p.age >= 16 ? 'Sans emploi' : 'Enfant';
  return `${role} · ${pl.f} ${p.city}`;
}
/* ---------- Écran principal ---------- */
function cashHtml(n) {
  const c = curAt(), lbl = yearNow() < -3000 ? 'Troc' : 'Compte', sym = !!c.sym;
  /* En haut de l'écran, les grosses sommes sont abrégées (« 2,6 Md Pta ») pour ne jamais écraser ton nom */
  const v = Math.abs((n || 0) * c.f), big = v >= 1e6, neg = n < 0 ? '−' : '';
  const short = big ? (v >= 1e9 ? `${(v / 1e9).toFixed(v >= 1e10 ? 0 : 1).replace('.', ',').replace(',0', '')} Md` : `${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace('.', ',').replace(',0', '')} M`) : null;
  if (sym) return `<div class="cash"><small>${lbl}</small><span class="num ${n < 0 ? 'neg' : ''}">${big ? `${neg}${short} ${c.sym === '€' ? '€' : c.sym}` : fmt(n)}</span></div>`;
  if (big) return `<div class="cash"><small>${c.u}</small><span class="num ${n < 0 ? 'neg' : ''}">${neg}${short}</span></div>`;
  const s = fmt(n), num = /moins d/.test(s) ? '0' : s.replace(/\s+(million(s)? de\s+)?[a-zéû]+$/i, m => /million/.test(m) ? ' M' : '');
  return `<div class="cash"><small>${c.u}</small><span class="num ${n < 0 ? 'neg' : ''}">${num}</span></div>`;
}
function renderTop() {
  const p = S.p;
  $('top').innerHTML = `<button class="pfw" id="avBtn" aria-label="Ton profil">${playerPf()}<span class="badge-age">${p.age}</span></button>
    <div class="who"><b>${esc(p.first + ' ' + p.last)}</b><span>${esc(status())}</span></div>
    ${cashHtml(p.money)}
    <button class="icobtn gear" id="gearBtn" aria-label="Réglages et sauvegarde">${ic('gear')}<span class="sd ${Saves.mode === 'cloud' && !Saves.err ? 'ok' : Saves.mode === 'pending' ? '' : 'warn'}"></span></button>`;
  $('avBtn').onclick = () => openSheet(viewProfile);
  $('gearBtn').onclick = () => openSheet(viewSettings);
}
function renderTime() {
  const p = S.p, E = eraOf();
  const note = p.mil ? ` · ${p.mil.m ? `${p.mil.war ? 'retour' : 'quille'} dans ${ans(p.mil.m)}` : 'sous les drapeaux'}` : p.preg ? ' · bébé en route' : p.visa ? ` · ${p.visa.id === 'voyage' ? 'arrivée' : 'visa'} dans ${ans(Math.max(1, p.visa.m))}` : '';
  $('timebar').innerHTML = `<button class="when" id="eraBtn" aria-label="Frise des époques">${ic(E.ic)}<span><b>${yearLabel()}</b>${yearLabel().length > 12 || note ? '' : `<i class="era" style="--c:${E.col}">${esc(E.n)}</i>`}${note}</span></button>`;
  $('eraBtn').onclick = () => { if (!UI.modal) openSheet(viewTimeline); };
}
const TONE_IC = { g: 'up', b: 'down', big: 'star', death: 'skull', n: 'dot' };
const isMilestoneAge = a => a > 0 && (a === 18 || a === 100 || (a % 10 === 0));
function renderLog() {
  const L = S.log, n = L.length;
  $('log').innerHTML = L.map((y, i) => `<section class="year${i === n - 1 ? ' now' : ''}"><h3><span class="age${i === n - 1 && isMilestoneAge(y.a) ? ' milestone' : ''}">${y.a === 0 ? 'Naissance' : ans(y.a)}</span>${y.y != null ? `<span class="y">${esc(yearLabel(y.y, 0))}</span>` : ''}</h3>
    ${y.l.length ? y.l.map(([t, c, g, m]) => { const tag = [m, g].filter(Boolean).join(' · '); return `<div class="ln ${c}"><span class="bub">${ic(TONE_IC[c] || 'dot')}</span><p>${tag ? `<span class="tag">${esc(tag)}</span>` : ''}${prose(t)}</p></div>`; }).join('')
      : '<div class="ln"><span class="bub">' + ic('dot') + '</span><p>Rien à signaler. Suspect.</p></div>'}</section>`).join('');
  const el = $('log'); requestAnimationFrame(() => { el.scrollTop = el.scrollHeight; });
}
function renderDock() {
  const C0 = 2 * Math.PI * 19;
  const fam = fameVisible(), L = fam ? STATS.concat([['fame', 'Popularité', '--s-fame']]) : STATS;
  $('dock').classList.toggle('five', fam); const pop = fam && !S.p.flags.famePop; if (pop) S.p.flags.famePop = 1;
  $('dock').innerHTML = L.map(([k, n, c]) => { const v = k === 'fame' ? Math.round(S.p.fame || 0) : S.p.st[k]; return `<div class="ring${v < 20 && k !== 'fame' ? ' low' : ''}${k === 'fame' && pop ? ' pop' : ''}" data-k="${k}"${k === 'fame' ? ' role="button" tabindex="0" aria-label="Popularité : d\'où elle vient"' : ''}><div class="rw"><svg viewBox="0 0 46 46"><circle class="tr" cx="23" cy="23" r="19"/><circle class="vl" cx="23" cy="23" r="19" style="--c:var(${c});stroke-dasharray:${C0.toFixed(1)};stroke-dashoffset:${(C0 * (1 - v / 100)).toFixed(1)}"/></svg><span class="pct">${v}</span></div><small>${n}</small></div>`; }).join('');
  const fr = $('dock').querySelector('[data-k="fame"]'); if (fr) fr.onclick = () => toast(`Popularité ${Math.round(S.p.fame || 0)} sur 100. ${fameWhy()}`);
  const hr = $('dock').querySelector('[data-k="health"]'); if (hr) { hr.setAttribute('role', 'button'); hr.tabIndex = 0; hr.setAttribute('aria-label', `Santé ${S.p.st.health} : ouvrir ton dossier médical`); hr.classList.toggle('warn', hpWarn()); hr.onclick = hr.onkeydown = e => { if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return; if (S && !S.dead && !UI.modal) openSheet(viewHealth); }; }
}
function renderNav() {
  const jail = S && S.p.prison > 0, dead = S && S.dead, m = S && monthly();
  $('nav').innerHTML = `<button class="tab${jail ? ' jail' : ''}" data-tab="career">${ic(jail ? 'lock' : 'briefcase')}${jail ? 'Prison' : 'Carrière'}</button>
    <button class="tab" data-tab="assets">${ic('home')}Biens</button>
    <button class="agebtn" id="ageBtn" aria-label="${dead ? 'Voir le bilan' : m ? 'Avancer d\'un mois' : 'Vieillir d\'un an'}">${dead ? `<b>✝</b><span>bilan</span>` : `<b>+1</b><span>${m ? 'mois' : 'an'}</span>`}</button>
    <button class="tab" data-tab="rels">${ic('users')}Proches</button>
    <button class="tab" data-tab="acts">${ic('bolt')}Actions</button>`;
  $('ageBtn').onclick = () => { if (S && S.dead) showDeath(); else onAdvance(); };
  $('nav').querySelectorAll('.tab').forEach(b => b.onclick = () => { if (S && !S.dead && !UI.modal) openSheet(VIEWS[b.dataset.tab]); });
}
function renderAll() { renderTop(); renderTime(); renderLog(); renderDock(); renderNav(); refreshSheet(); }
function floaties(fx) {
  const m = {}; fx.forEach(([k, d]) => m[k] = (m[k] || 0) + d);
  for (const k in m) {
    const el = $('dock').querySelector(`[data-k="${k}"] .rw`); if (!el || !m[k]) continue;
    const big = Math.abs(m[k]) >= 15;
    const f = document.createElement('span'); f.className = 'floaty ' + (m[k] > 0 ? 'up' : 'dn') + (big ? ' big' : '');
    f.textContent = (m[k] > 0 ? '+' : '−') + Math.abs(m[k]); el.appendChild(f); setTimeout(() => f.remove(), big ? 1700 : 1500);
  }
}
/* ---------- Toast ---------- */
let toastT = 0;
function toast(t) { $('toastHost').innerHTML = `<div class="toast" role="status">${esc(t)}</div>`; clearTimeout(toastT); toastT = setTimeout(() => { $('toastHost').innerHTML = ''; }, 2800); }

/* ---------- Feuilles ---------- */
const UI = { stack: [], modal: false };
function openSheet(v) { UI.stack = [v]; refreshSheet(true); }
function pushSheet(v) { UI.stack.push(v); refreshSheet(true); }
function popSheet() { UI.stack.pop(); refreshSheet(true); }
function closeSheet() { UI.stack = []; refreshSheet(); }
let ITEMS = [];
function itemHtml(it) {
  const i = ITEMS.push(it) - 1;
  const left = it.av || (it.ic ? `<span class="ibub" style="--c:${it.c || 'var(--hot)'}">${ic(it.ic)}</span>` : '');
  return `<button class="item${it.danger ? ' danger' : ''}" data-i="${i}"${it.dis ? ' disabled' : ''}>${left}<span class="tx"><b>${esc(it.n)}</b>${it.d ? `<small>${esc(it.d)}</small>` : ''}</span>${it.rt != null ? `<span class="rt">${it.rt}</span>` : ''}</button>`;
}
function tileHtml(t) {
  const i = ITEMS.push(t) - 1;
  return `<button class="tile" data-i="${i}" style="--c:${t.c}"${t.dis ? ' disabled' : ''}><span class="ibub" style="--c:${t.c}">${ic(t.ic)}</span><span><b>${esc(t.n)}</b><small style="display:block">${esc(t.d || '')}</small></span></button>`;
}
function refreshSheet(fresh) {
  const host = $('sheetHost');
  if (!UI.stack.length || !S || S.dead) { host.innerHTML = ''; return; }
  const v = UI.stack[UI.stack.length - 1]();
  ITEMS = [];
  const body = (v.hero || '') + (v.intro ? `<div class="intro">${v.intro}</div>` : '') + (v.secs || []).map(sec => {
    let h = '';
    if (sec.chips) h += `<div class="chips">${sec.chips.map(c => { const i = ITEMS.push(c) - 1; return `<button class="chip-btn" data-i="${i}" aria-pressed="${!!c.on}">${esc(c.n)}</button>`; }).join('')}</div>`;
    if (sec.html) h += sec.html;
    if (sec.tiles) h += `<div class="tiles">${sec.tiles.map(tileHtml).join('')}</div>`;
    if (sec.items && sec.items.length) h += `<div class="items">${sec.items.map(itemHtml).join('')}</div>`;
    else if (sec.items && sec.empty) h += `<p class="fine">${esc(sec.empty)}</p>`;
    if (sec.groups) h += sec.groups.map(g => `<details class="grp"${g.open ? ' open' : ''}><summary><span>${esc(g.h)}</span><span class="pill">${g.badge}</span></summary><div class="items">${g.items.map(itemHtml).join('')}</div></details>`).join('');
    if (!h) return '';
    return (sec.h ? `<div class="sec">${esc(sec.h)}</div>` : '') + h;
  }).join('');
  const old = host.querySelector('.body'), was = old ? old.scrollTop : 0;
  const openG = Array.from(host.querySelectorAll('details.grp')).map(d => d.open);
  host.innerHTML = `<div class="veil" id="veil"${fresh ? '' : ' style="animation:none"'}><div class="sheet" role="dialog" aria-label="${esc(v.title)}"${fresh ? '' : ' style="animation:none"'}>
    <header>${UI.stack.length > 1 ? `<button class="icobtn" id="shBack" aria-label="Retour">‹</button>` : ''}<h2>${esc(v.title)}</h2><button class="icobtn" id="shClose" aria-label="Fermer">✕</button></header>
    <div class="body">${body}</div></div></div>`;
  if (!fresh) { host.querySelector('.body').scrollTop = was; host.querySelectorAll('details.grp').forEach((d, i) => { if (openG[i] != null) d.open = openG[i]; }); }
  $('shClose').onclick = closeSheet;
  if ($('shBack')) $('shBack').onclick = popSheet;
  $('veil').onclick = e => { if (e.target.id === 'veil') closeSheet(); };
  host.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const it = ITEMS[+b.dataset.i]; if (!it || it.dis) return; if (it.fn) it.fn(); else if (it.run) run(it.run, it.tag); });
  if (v.mount) v.mount(host);
}
function run(fn, tag) {
  const r = act(fn, tag); if (!r) return;
  renderTop(); renderTime(); renderLog(); renderDock(); renderNav();
  if (r.tone === 'q') { closeSheet(); flow(); return; }
  if (r.tone === 'x') { toast(r.t); refreshSheet(); return; }
  vibrate(15); floaties(r.fx); showResult(r, () => { refreshSheet(); flow(); });
}

/* ---------- Fenêtres ---------- */
function closeModal() { $('modalHost').innerHTML = ''; UI.modal = false; }
function modal(html, cls) { UI.modal = true; $('modalHost').innerHTML = `<div class="modal"><div class="pop-card${cls ? ' ' + cls : ''}" role="dialog" aria-modal="true">${html}</div></div>`; }
const KICK = { g: ['g', 'Bien joué', 'up'], b: ['b', 'Aïe', 'down'], big: ['', 'Énorme', 'star'], death: ['b', 'Fin', 'skull'], n: ['', 'Bon.', 'dot'] };
function chipsHtml(fx) {
  const m = {}; fx.forEach(([k, d]) => m[k] = (m[k] || 0) + d);
  const c = Object.entries(m).filter(([, d]) => d).map(([k, d]) => `<span class="fxchip ${d > 0 ? 'up' : 'dn'}">${STAT_NAME[k]} ${d > 0 ? '+' : '−'}${k === 'money' ? fmt(Math.abs(d)) : Math.abs(d)}</span>`).join('');
  return c ? `<div class="fxchips">${c}</div>` : '';
}
function showResult(r, done) {
  const k = KICK[r.tone] || KICK.n;
  modal(`<div class="kicker ${k[0]}">${ic(k[2])}${k[1]}</div><p>${prose(r.t)}</p>${chipsHtml(r.fx)}<button class="cta" id="okBtn">OK</button>`, r.tone === 'big' ? 'epic' : '');
  const b = $('okBtn'); b.focus({ preventScroll: true });
  b.onclick = () => { closeModal(); if (S.dead) { closeSheet(); showDeath(); return; } done && done(); };
}
function showEvent(q) {
  const tx = evText(q), ch = evChoices(q);
  modal(`<div class="kicker">${ic('spark')}${esc(tx.title || (S.p.age + ' ans'))}</div><p>${prose(tx.text)}</p><div class="choices">${ch.map(c => `<button class="choice" data-c="${c.i}">${esc(c.n)}</button>`).join('')}</div>`);
  $('modalHost').querySelectorAll('.choice').forEach(b => b.onclick = () => {
    const r = resolve(+b.dataset.c); closeModal(); renderAll();
    if (!r) return flow();
    if (r.tone === 'q' || r.tone === 'x') { if (r.tone === 'x' && r.t) toast(r.t); return flow(); }
    vibrate(15); floaties(r.fx); showResult(r, flow);
  });
}
function flow() {
  if (UI.modal || !S) return;
  if (S.dead) { closeSheet(); showDeath(); return; }
  const q = peekEvent(); if (q) showEvent(q);
}
function confirmBox(text, yes, fn) {
  modal(`<p>${esc(text)}</p><div class="choices"><button class="cta" id="cYes">${esc(yes)}</button><button class="cta ghost" id="cNo">Annuler</button></div>`);
  $('cYes').onclick = () => { closeModal(); fn(); };
  $('cNo').onclick = closeModal;
}
function onAdvance() {
  if (!S || S.dead || UI.modal) return;
  const b = $('ageBtn'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  vibrate(10);
  const before = S.p.age;
  advance(); closeSheet(); renderAll();
  if (S.p.age > before && !S.dead) {
    if (S.p.age === 18) toast('18 ans ! Te voilà majeur·e. Ou presque, selon l\'époque.');
    else if (S.p.age === 100) toast('100 ans ! Un siècle entier. Respect.');
    else if (S.p.age % 10 === 0) toast(`${S.p.age} ans ! Une dizaine de plus.`);
  }
  if (S.dead) { setTimeout(showDeath, 700); return; }
  flow();
}
