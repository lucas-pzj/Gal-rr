/* ===== GALÈRE v5.38 — langues : choix au lancement, traduction de l'affichage ===== */
/* Le jeu est écrit en français. Les traductions (i18n/trad_*.tsv, intégrées au build dans I18N_DATA) associent un texte
   français, exact ou modèle avec %s, à sa version dans chaque langue. Un observateur traduit tout ce qui s'affiche.
   Ce qui n'est pas encore traduit reste en français. */
const LANGS = [['fr', '🇫🇷', 'Français'], ['en', '🇬🇧', 'English'], ['es', '🇪🇸', 'Español'], ['pt', '🇵🇹', 'Português'], ['it', '🇮🇹', 'Italiano'], ['de', '🇩🇪', 'Deutsch']];
const LANG_KEY = 'galere-lang';
const I18N = { lang: 'fr', exact: null, pats: null, idx: null, cache: new Map(), obs: null, busy: false };
function langGet() { try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; } }
function langSet(l) { try { localStorage.setItem(LANG_KEY, l); } catch (e) { } }
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function i18nLoad(l) {
  I18N.lang = l; I18N.cache.clear(); I18N.exact = new Map(); I18N.pats = []; I18N.idx = new Map();
  document.documentElement.lang = l;
  if (l === 'fr' || typeof I18N_DATA === 'undefined' || !I18N_DATA[l]) return;
  for (const [fr, tr] of I18N_DATA[l]) {
    if (!tr) continue;
    if (!fr.includes('%s')) { I18N.exact.set(fr, tr); continue; }
    const segs = fr.split('%s'), re = new RegExp('^' + segs.map((g, i) => (i ? (/[a-zà-ÿ·.!?…]$/i.test(segs[i - 1]) || (i === segs.length - 1 && g === '') || (/ $/.test(segs[i - 1]) && /^ /.test(g)) ? '([^\\n]*?)' : '([^\\n]+?)') : '') + reEsc(g)).join('') + '$');
    const L = segs.join(''), core = L.replace(/\b(le|la|les|l'|de|du|des|d'|un|une|et|en|à|au|aux|ou|sur|dans|pour|avec|par|ton|ta|tes|mon|ma|son|sa)\b/gi, '').replace(/[^A-Za-zÀ-ÿ]/g, '');
    const P = { re, tr, n: segs.length - 1, lit: L.length, weak: core.length < 3, sent: /[.!?:]/.test(L) }, head = segs[0].slice(0, 4);
    if (head.length >= 4) { if (!I18N.idx.has(head)) I18N.idx.set(head, []); I18N.idx.get(head).push(P); } else I18N.pats.push(P);
  }
  const byLit = (a, b) => b.lit - a.lit; I18N.pats.sort(byLit); for (const a of I18N.idx.values()) a.sort(byLit);
}
/* Traduit un texte (déjà débarrassé de ses espaces de bord). Renvoie null si inconnu. */
function i18nP(t, depth) {
  I18N.bad = 0;
  let r = I18N.exact.get(t) || null;
  if (!r && depth < 9 && t.length < 500 && /[A-Za-zÀ-ÿ]/.test(t)) {
    const L = (I18N.idx.get(t.slice(0, 4)) || []).concat(I18N.pats);
    let best = null, bestBad = 1e9, tries = 0;
    for (const P of L) {
      if (P.weak ? t.length > 40 : P.lit / t.length < (P.lit >= 8 ? .05 : .2)) continue;
      const m = P.re.exec(t); if (!m) continue;
      if (!P.sent && m.slice(1, -1).some(g => g && /[.!?]\s+[A-ZÀ-Ý«]/.test(g))) continue;
      if (P.weak && m.slice(1).some(g => { const gt = (g || '').trim(); return /[A-Za-zÀ-ÿ]{2}/.test(gt) && !I18N.exact.has(gt) && !I18N.exact.has(gt[0].toUpperCase() + gt.slice(1)) && !I18N.exact.has(gt[0].toLowerCase() + gt.slice(1)) && !/^[A-ZÀ-Ý]/.test(gt); })) continue;
      const fill = (mm) => { let k = 0, bad = 0; const out = P.tr.replace(/%[s_]/g, (ph) => { if (ph === '%_') { const g = mm[++k] || ''; if (g.length > 4) bad += 9; return ''; } const g = mm[++k] || '', gt = g.trim(), x = gt ? i18nT(gt, depth + 1) : null; if (x == null && gt && i18nFrish(gt)) bad += i18nFrc(gt) || 1; else if (x != null) bad += (x.match(/\b(tu|ton|ta|tes|les|des|une|est|avec|pour|dans|qui|pas|du|au|aux|et|il|elle|sont|plus|ne|se|ce|mais|ou|te|toi|son|sa|ses|cette|sur|d'un|d'une)\b|\b[dlqjnst]'[a-zà-ÿ]/gi) || []).length; return x != null ? g.replace(gt, x) : g; }); return [out, bad]; };
      let [o, bad] = fill(m);
      if (bad) {
        if (!P.greedy) P.greedy = new RegExp(P.re.source.replace(/\*\?/g, '*').replace(/\+\?/g, '+'));
        const m2 = P.greedy.exec(t);
        if (m2 && m2.slice(1).join('\u0001') !== m.slice(1).join('\u0001')) { const [o2, b2] = fill(m2); if (b2 < bad) { o = o2; bad = b2; } }
      }
      if (bad && P.weak) continue;
      if (/^[A-ZÀ-Ý]/.test(t) && /^[a-zà-ÿ]/.test(o)) o = o[0].toUpperCase() + o.slice(1);
      if (bad < bestBad) { best = o; bestBad = bad; }
      if (!bad || ++tries > 12) break;
    }
    if (best != null) { r = best; I18N.bad = bestBad; }
  }
  return r;
}
const I18N_SEP = /((?<=[.!?…»:])\s+(?=[A-ZÀ-Ý«"0-9(])|\s·\s|\s\(|\)(?=\s|$|[.,;:])|\s:\s|\s;\s)/;
function i18nT(t, depth = 0) {
  if (!t || I18N.lang === 'fr') return null;
  if (/[\u00a0\u202f]/.test(t)) t = t.replace(/[\u00a0\u202f]/g, ' ');
  const c = I18N.cache.get(t); if (c !== undefined) return c;
  let r = i18nP(t, depth), bad = I18N.bad;
  if ((!r || bad) && depth < 9 && /^[A-ZÀ-Ý]/.test(t) && /[a-zà-ÿ]/.test(t.slice(1, 3))) {
    const x = i18nP(t[0].toLowerCase() + t.slice(1), depth + 1);
    if (x != null && (!r || I18N.bad < bad)) { r = x[0].toUpperCase() + x.slice(1); bad = I18N.bad; }
  }
  if ((!r || bad) && depth < 9 && /^[a-zà-ÿ]/.test(t)) {
    const x = i18nP(t[0].toUpperCase() + t.slice(1), depth + 1);
    if (x != null && (!r || I18N.bad < bad)) { r = /^[A-ZÀ-Ý][a-zà-ÿ]/.test(x) && !/^(I|English|French|God|Paris)\b/.test(x) ? x[0].toLowerCase() + x.slice(1) : x; bad = I18N.bad; }
  }
  if (!r && depth < 10) {
    let mm;
    if ((mm = /^([^A-Za-zÀ-ÿ0-9«"(]+\s)(.+)$/.exec(t))) { const x = i18nT(mm[2], depth + 1); if (x != null) r = mm[1] + x; }
    else if ((mm = /^([«"]\s?)(.+?)(\s?[»"])$/.exec(t))) { const x = i18nT(mm[2], depth + 1); if (x != null) r = mm[1] + x + mm[3]; }
    else if ((mm = /^(.+?)\s?([.!…?])$/.exec(t)) && !I18N_SEP.test(mm[1])) { const x = i18nT(mm[1], depth + 1); if (x != null) r = x + (/[.!?…]$/.test(x) ? '' : mm[2]); }
    else if (/[a-zà-ÿ]$/.test(t)) { let x = i18nP(t + '.', depth + 1), up = false; if (x == null && /^[A-ZÀ-Ý][a-zà-ÿ]/.test(t)) { x = i18nP(t[0].toLowerCase() + t.slice(1) + '.', depth + 1); up = true; } if (x != null) { r = x.replace(/\.$/, ''); if (up) r = r[0].toUpperCase() + r.slice(1); } }
  }
  if (r && bad && depth < 10) { const mm = /^(.+?)\s?([.!…?])$/.exec(t); if (mm && !I18N_SEP.test(mm[1])) { const x = i18nP(mm[1], depth + 1); if (x != null && I18N.bad < bad) { r = x + (/[.!?…]$/.test(x) ? '' : mm[2]); bad = I18N.bad; } } }
  if ((!r || bad) && depth < 10 && t.length < 1500) {
    const x = i18nSplit(t, depth);
    if (x != null && (!r || i18nFrc(x) < i18nFrc(r))) r = x;
  }
  if (I18N.cache.size > 6000) I18N.cache.clear();
  I18N.cache.set(t, r); return r;
}
function i18nSplit(t, depth) {
  const P = t.split(I18N_SEP);
  if (P.length < 2) return null;
  let ch = 0; const out = [];
  for (let i = 0; i < P.length; i += 2) {
    let done = false;
    for (let j = P.length - 1; j > i; j -= 2) {
      if (j === P.length - 1 && i === 0) continue;
      const cand = P.slice(i, j + 1).join(''); let x = i18nP(cand, depth + 1);
      if ((x == null || I18N.bad) && /^[a-zà-ÿ]/.test(cand)) { const y = i18nP(cand[0].toUpperCase() + cand.slice(1), depth + 1); if (y != null && !I18N.bad) x = y[0].toLowerCase() + y.slice(1); }
      if (cand[0] === '(' && P[j + 1] && P[j + 1][0] === ')') { const y = i18nP(cand + ')', depth + 1); if (y != null && !I18N.bad) { out.push(y); if (P[j + 1].length > 1) out.push(P[j + 1].slice(1)); ch++; i = j; done = true; break; } }
      if (x != null && !I18N.bad) { out.push(x); if (j + 1 < P.length) out.push(i18nSep(P[j + 1])); ch++; i = j; done = true; break; }
    }
    if (done) continue;
    if (P[i][0] === '(' && P[i + 1] && P[i + 1][0] === ')') { const y = i18nT(P[i] + ')', depth + 1); if (y != null) { out.push(y); if (P[i + 1].length > 1) out.push(P[i + 1].slice(1)); ch++; continue; } }
    const s = P[i], st = s.trim(), x = st ? i18nT(st, depth + 1) : null;
    if (x != null) ch++;
    out.push(x != null ? s.replace(st, x) : s); if (i + 1 < P.length) out.push(ch ? i18nSep(P[i + 1]) : P[i + 1]);
  }
  return ch ? out.join('') : null;
}
function i18nFrc(s) { return (s.match(/\b(le|la|les|des|une|est|avec|pour|dans|qui|pas|tu|ton|ta|tes|du|au|aux|et|il|elle|sont|plus|de|un|en|sur|ne|se|ce|mais|ou|te|toi|son|sa|ses|cette)\b/gi) || []).length; }
function i18nFrish(s) { return /\b[dlqjnst]'[a-zà-ÿ]/i.test(s) || /\b(le|la|les|des|une|est|avec|pour|dans|qui|pas|tu|ton|ta|tes|du|au|aux|et|il|elle|sont|plus)\b/i.test(s) || /[éèêàçù]/.test(s); }
function i18nSep(s) { return / : /.test(s) ? ': ' : s; }
const I18N_SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1 };
function i18nNode(n) {
  if (n.nodeType === 3) {
    const pn = n.parentNode; if (pn && I18N_SKIP[pn.nodeName]) return;
    const v = n.nodeValue, t = v.trim(); if (!t || n._tr === v || t.length > 2000) return;
    const r = i18nT(t); if (r != null) { const nv = v.replace(t, r); n._tr = nv; n.nodeValue = nv; }
    return;
  }
  if (n.nodeType !== 1 || I18N_SKIP[n.tagName] || (n.dataset && n.dataset.noTr != null)) return;
  if (n.placeholder) { const r = i18nT(n.placeholder.trim()); if (r) n.placeholder = r; }
  if (n.title) { const r = i18nT(n.title.trim()); if (r) n.title = r; }
  const al = n.getAttribute && n.getAttribute('aria-label'); if (al) { const r = i18nT(al.trim()); if (r) n.setAttribute('aria-label', r); }
  for (let c = n.firstChild; c; c = c.nextSibling) i18nNode(c);
}
function i18nStart() {
  if (I18N.obs) { I18N.obs.disconnect(); I18N.obs = null; }
  if (I18N.lang === 'fr') return;
  i18nNode(document.body);
  I18N.obs = new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') i18nNode(m.target); else m.addedNodes.forEach(i18nNode); } });
  I18N.obs.observe(document.body, { childList: true, subtree: true, characterData: true });
}
/* toast() et confirmBox() passent aussi par le DOM : rien d'autre à brancher. */
function i18nInit() { const l = langGet(); i18nLoad(l && LANGS.some(x => x[0] === l) ? l : 'fr'); i18nStart(); }

/* ---------- Choix de la langue ---------- */
const LANG_TXT = {
  fr: ['Choisis ta langue', 'Tu pourras la changer plus tard avec le globe.'],
  en: ['Choose your language', 'You can change it later with the globe. Some stories are still being translated and may appear in French.'],
  es: ['Elige tu idioma', 'Podrás cambiarlo más tarde con el globo. Algunas historias aún se están traduciendo y pueden aparecer en francés.'],
  pt: ['Escolhe a tua língua', 'Podes mudá-la mais tarde com o globo. Algumas histórias ainda estão a ser traduzidas e podem aparecer em francês.'],
  it: ['Scegli la tua lingua', 'Potrai cambiarla più tardi con il globo. Alcune storie sono ancora in traduzione e possono apparire in francese.'],
  de: ['Wähle deine Sprache', 'Du kannst sie später über den Globus ändern. Manche Geschichten werden noch übersetzt und erscheinen eventuell auf Französisch.']
};
function showLangPicker(after) {
  if (document.getElementById('langPick')) return;
  const el = document.createElement('div'); el.id = 'langPick'; el.dataset.noTr = '';
  const cur = langGet() || 'fr';
  const paint = l => {
    const T = LANG_TXT[l] || LANG_TXT.fr;
    el.innerHTML = `<style>#langPick{position:fixed;inset:0;z-index:1001;background:linear-gradient(#ff2e74,#7c3aed);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px 16px;color:#fff;font-family:-apple-system,system-ui,sans-serif;animation:lpIn .3s ease}
      @keyframes lpIn{from{opacity:0}to{opacity:1}}#langPick h2{margin:0;font:900 26px -apple-system,system-ui,sans-serif;text-align:center}#langPick p{margin:0;max-width:360px;text-align:center;opacity:.85;font-size:14px;line-height:1.4}
      #langPick .g{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:min(92vw,380px)}#langPick button{border:0;border-radius:18px;padding:16px 10px;background:rgba(255,255,255,.18);color:#fff;font:700 17px -apple-system,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:10px}
      #langPick button.on{background:#fff;color:#ff2e74}#langPick button span{font-size:28px}#langPick .ok{margin-top:6px;background:#fff;color:#ff2e74;padding:15px 46px;border-radius:999px;font-size:18px;font-weight:800;box-shadow:0 6px 0 rgba(59,13,79,.35)}</style>
      <div style="font:900 72px/1 'Arial Black',Arial,sans-serif;text-shadow:4px 4px 0 rgba(59,13,79,.45)">G</div><h2>${T[0]}</h2><p>${T[1]}</p>
      <div class="g">${LANGS.map(([k, f, n]) => `<button data-l="${k}" class="${k === l ? 'on' : ''}"><span>${f}</span>${n}</button>`).join('')}</div>
      <button class="ok">OK</button>`;
    el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { sel = b.dataset.l; paint(sel); });
    el.querySelector('.ok').onclick = () => { langSet(sel); el.remove(); const changed = sel !== I18N.lang; if (changed) { try { Saves.flushNow(); } catch (e) { } setTimeout(() => location.reload(), 150); return; } if (after) after(); };
  };
  let sel = cur; paint(sel);
  document.body.appendChild(el);
}
