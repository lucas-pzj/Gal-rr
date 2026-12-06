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
    const segs = fr.split('%s'), re = new RegExp('^' + segs.map((g, i) => (i ? (/[a-zà-ÿ·]$/i.test(segs[i - 1]) ? '([^\\n]*?)' : '([^\\n]+?)') : '') + reEsc(g)).join('') + '$');
    const P = { re, tr, n: segs.length - 1, lit: segs.join('').length }, head = segs[0].slice(0, 4);
    if (head.length >= 4) { if (!I18N.idx.has(head)) I18N.idx.set(head, []); I18N.idx.get(head).push(P); } else I18N.pats.push(P);
  }
  const byLit = (a, b) => b.lit - a.lit; I18N.pats.sort(byLit); for (const a of I18N.idx.values()) a.sort(byLit);
}
/* Traduit un texte (déjà débarrassé de ses espaces de bord). Renvoie null si inconnu. */
function i18nT(t, depth = 0) {
  if (!t || I18N.lang === 'fr') return null;
  if (/[\u00a0\u202f]/.test(t)) t = t.replace(/[\u00a0\u202f]/g, ' ');
  const c = I18N.cache.get(t); if (c !== undefined) return c;
  let r = I18N.exact.get(t) || null;
  if (!r && depth < 3 && t.length < 500 && /[A-Za-zÀ-ÿ]/.test(t)) {
    const L = (I18N.idx.get(t.slice(0, 4)) || []).concat(I18N.pats);
    for (const P of L) {
      if (P.lit / t.length < (P.lit >= 8 ? .05 : .2)) continue;
      const m = P.re.exec(t); if (!m) continue;
      let k = 0; r = P.tr.replace(/%[s_]/g, (ph) => { if (ph === '%_') { k++; return ''; } const g = m[++k] || ''; return i18nT(g.trim(), depth + 1) != null ? g.replace(g.trim(), i18nT(g.trim(), depth + 1)) : g; });
      if (r && /^[A-ZÀ-Ý]/.test(t) && /^[a-zà-ÿ]/.test(r)) r = r[0].toUpperCase() + r.slice(1);
      break;
    }
  }
  if (I18N.cache.size > 6000) I18N.cache.clear();
  I18N.cache.set(t, r); return r;
}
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
