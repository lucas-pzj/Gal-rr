/* ===== GALÈRE v5.36 — écran d'ouverture animé : le G et ses personnages de métiers (touche-les !) ===== */
/* Les mêmes dessins servent à l'icône de l'appli (app/make_logo.js lit ce fichier). Aucun accès au DOM au chargement. */
const LOGO_SKINS = ['#f1c7a3', '#d9a07a', '#a8714f', '#7a4a2e', '#f5d3b8', '#c98b62', '#e8b48f', '#8d5a3b', '#f1c7a3', '#a8714f', '#e8b48f', '#7a4a2e'];
const LB = c => `<path d="M-26 46 Q-26 22 0 22 Q26 22 26 46 Z" fill="${c}"/>`;
/* id, nom, couleur des manches, corps+détails, chapeau, pose (icône), visage (icône), inclinaison */
const LOGO_P = [
  { k: 'chef', n: 'Le cuisinier', sl: '#fff', body: s => `${LB('#fff')}<circle cx="-6" cy="32" r="2.2" fill="#c33"/><circle cx="6" cy="32" r="2.2" fill="#c33"/>`, hat: () => `<rect x="-15" y="-24" width="30" height="10" fill="#fff"/><circle cx="-10" cy="-28" r="9" fill="#fff"/><circle cx="2" cy="-32" r="11" fill="#fff"/><circle cx="12" cy="-27" r="8" fill="#fff"/>`, pose: 'wave', face: 'laugh', rot: -8,
    say: ['Encore un client qui veut sa viande « bien cuite ». Je démissionne.', 'J\'ai fait tomber le soufflé. ENCORE.', 'C\'est pas brûlé, c\'est caramélisé.'] },
  { k: 'flic', n: 'Le policier', sl: '#1f3a8a', body: () => `${LB('#1f3a8a')}<path d="M-6 26 L6 26 L4 36 L-4 36Z" fill="#f6c343"/>`, hat: () => `<path d="M-19 -9 Q0 -34 19 -9 Z" fill="#1f3a8a"/><rect x="-21" y="-11" width="42" height="5" rx="2.5" fill="#111"/><circle cy="-18" r="3" fill="#f6c343"/>`, pose: 'hips', face: 'angry', rot: 6,
    say: ['Vous savez pourquoi je vous arrête ? Moi non plus.', 'Mon café est froid. Quelqu\'un va prendre une amende.', 'Circulez, y a rien à voir. Sauf moi.'] },
  { k: 'medecin', n: 'La médecin', sl: '#fff', body: () => `${LB('#fff')}<path d="M-7 22 L0 34 L7 22Z" fill="#5ab0e8"/><path d="M-12 24 Q-14 40 -2 42" stroke="#555" stroke-width="2.5" fill="none"/><circle cx="-2" cy="42" r="3" fill="#555"/>`, hat: () => `<path d="M-17 -4 Q-16 -20 0 -20 Q16 -20 17 -4 Q12 -14 0 -14 Q-12 -14 -17 -4Z" fill="#3b2a1e"/><circle cx="0" cy="-15" r="5" fill="#cfd8dc" stroke="#888" stroke-width="1.5"/>`, pose: 'down', face: 'shock', rot: -4,
    say: ['Prenez un Doliprane et revenez dans six mois.', '48 heures sans dormir, mais tout va bien. TOUT. VA. BIEN.', 'Ah. Hmm. Ah. Bon. Rhabillez-vous.'] },
  { k: 'pompier', n: 'Le pompier', sl: '#23304a', body: () => `${LB('#23304a')}<rect x="-26" y="34" width="52" height="4" fill="#f6c343"/>`, hat: () => `<path d="M-21 -4 Q-20 -30 0 -30 Q20 -30 21 -4 Z" fill="#c9d1d9"/><rect x="-24" y="-7" width="48" height="5" rx="2.5" fill="#9aa4ad"/><rect x="-2" y="-30" width="4" height="22" fill="#9aa4ad"/>`, pose: 'up', face: 'laugh', rot: 8,
    say: ['Non madame, je ne redescends pas votre chat. Il est monté tout seul.', 'Le calendrier ? Juillet, c\'est moi.', 'J\'éteins des feux, pas tes histoires de cœur.'] },
  { k: 'btp', n: 'L\'ouvrier', sl: '#ff8a1e', body: () => `${LB('#ff8a1e')}<rect x="-26" y="32" width="52" height="4" fill="#e8f0f0"/>`, hat: () => `<path d="M-19 -6 Q-18 -28 0 -28 Q18 -28 19 -6 Z" fill="#ffd21f"/><rect x="-23" y="-8" width="46" height="5" rx="2.5" fill="#e6b800"/>`, pose: 'hips', face: 'sweat', rot: -6,
    say: ['Le chantier finit lundi. Quel lundi ? Bonne question.', 'Pause café numéro 7.', 'Ça, c\'est pas moi qui l\'ai posé.'] },
  { k: 'roi', n: 'Le roi', sl: '#8a1c3c', body: () => `<path d="M-28 46 Q-28 22 0 22 Q28 22 28 46 Z" fill="#8a1c3c"/><path d="M-10 22 L10 22 L8 46 L-8 46Z" fill="#fff"/><circle cx="0" cy="30" r="1.6" fill="#111"/><circle cx="0" cy="38" r="1.6" fill="#111"/>`, hat: () => `<path d="M-15 -12 L-15 -30 L-8 -20 L0 -34 L8 -20 L15 -30 L15 -12Z" fill="#f6c343" stroke="#c99a10" stroke-width="1.5"/><circle cx="0" cy="-17" r="2.5" fill="#d0263a"/>`, pose: 'wave', face: 'wink', rot: 5,
    say: ['Qu\'on leur donne de la brioche !', 'Ma couronne gratte. Personne ne le saura.', 'Je ne suis pas en retard. C\'est le peuple qui est en avance.'] },
  { k: 'juge', n: 'Le juge', sl: '#14141a', body: () => `${LB('#14141a')}<path d="M-5 22 L5 22 L4 34 L-4 34Z" fill="#fff"/>`, hat: () => `<circle cx="-15" cy="-6" r="8" fill="#f3f3f3"/><circle cx="15" cy="-6" r="8" fill="#f3f3f3"/><path d="M-16 -10 Q-15 -22 0 -22 Q15 -22 16 -10 Q8 -16 0 -16 Q-8 -16 -16 -10Z" fill="#f3f3f3"/>`, pose: 'down', face: 'angry', rot: -5,
    say: ['Coupable. De quoi ? On verra après la pause.', 'Objection rejetée. J\'ai faim.', 'Silence dans la salle ! Surtout toi.'] },
  { k: 'astro', n: 'L\'astronaute', sl: '#eef1f5', astro: 1, body: () => `<path d="M-27 46 Q-27 22 0 22 Q27 22 27 46 Z" fill="#eef1f5"/><rect x="-8" y="28" width="16" height="10" rx="2" fill="#5ab0e8"/>`, hat: () => '', pose: 'up', face: 'shock', rot: 10,
    say: ['Houston, j\'ai oublié mes clés sur Terre.', 'Il n\'y a pas de wifi ici. Je rentre.', 'La vue est belle. Les toilettes, moins.'] },
  { k: 'foot', n: 'Le footballeur', sl: '#1aa260', body: () => `${LB('#1aa260')}<text x="0" y="42" font-size="15" font-family="Arial,sans-serif" font-weight="900" fill="#fff" text-anchor="middle">10</text>`, hat: () => `<path d="M-17 -4 Q-17 -21 0 -21 Q17 -21 17 -4 Q14 -13 0 -13 Q-14 -13 -17 -4Z" fill="#111"/>`, pose: 'up', face: 'laugh', rot: -10,
    say: ['Je n\'ai pas plongé. J\'ai été assassiné.', 'Mon agent veut une quatrième Ferrari.', 'Je remercie Dieu, ma mère et mon coiffeur.'] },
  { k: 'diplome', n: 'Le diplômé', sl: '#2b2140', body: () => `${LB('#2b2140')}<path d="M-6 22 L0 30 L6 22Z" fill="#fff"/>`, hat: () => `<path d="M-26 -18 L0 -28 L26 -18 L0 -8Z" fill="#1b1528"/><rect x="-12" y="-16" width="24" height="7" fill="#1b1528"/><path d="M20 -16 L22 0" stroke="#f6c343" stroke-width="2.5"/><circle cx="22" cy="1" r="3" fill="#f6c343"/>`, pose: 'up', face: 'laugh', rot: 6,
    say: ['Bac+8, et je livre des pizzas.', 'Mon diplôme sert de dessous-de-plat.', 'J\'ai fait un master en « savoir-être ». Je sais être.'] },
  { k: 'infirm', n: 'L\'infirmière', sl: '#7fd1c7', body: () => LB('#7fd1c7'), hat: () => `<path d="M-17 -2 Q-17 -22 0 -22 Q17 -22 17 -2 L19 10 Q15 0 14 -10 Q0 -6 -14 -10 Q-15 0 -19 10Z" fill="#6b3a1f"/><rect x="-11" y="-26" width="22" height="9" rx="2" fill="#fff"/><path d="M0 -25 V-18 M-3.5 -21.5 H3.5" stroke="#d0263a" stroke-width="2.2"/>`, pose: 'wave', face: 'shock', rot: -7,
    say: ['On a un lit pour vous… dans le couloir.', 'Petite piqûre ! (C\'est faux.)', 'Douze heures de garde, et on m\'appelle « mademoiselle ».'] },
  { k: 'pilote', n: 'Le pilote', sl: '#14213d', body: () => `${LB('#14213d')}<rect x="-26" y="30" width="10" height="3" fill="#f6c343"/><rect x="16" y="30" width="10" height="3" fill="#f6c343"/>`, hat: () => `<path d="M-20 -8 Q-18 -26 0 -26 Q18 -26 20 -8 Z" fill="#fff"/><rect x="-22" y="-10" width="44" height="5" rx="2.5" fill="#111"/><path d="M-6 -20 L0 -16 L6 -20" stroke="#f6c343" stroke-width="2" fill="none"/>`, pose: 'wave', face: 'wink', rot: 7,
    say: ['Ici votre commandant. Nous sommes en avance. Ou perdus.', 'Turbulences ? Non, c\'est mon estomac.', 'Le pilote automatique fait tout. Moi je fais les annonces.'] }
];
const LOGO_FACES = {
  sad: `<circle cx="-6" cy="-1" r="2.2" fill="#2a1a12"/><circle cx="6" cy="-1" r="2.2" fill="#2a1a12"/><path d="M-6 8 Q0 4 6 8" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  laugh: `<path d="M-9 -1 Q-6 -5 -3 -1" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M3 -1 Q6 -5 9 -1" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-7 4 Q0 14 7 4 Z" fill="#7a1f2b"/><path d="M-5 5 Q0 8 5 5" fill="#fff"/>`,
  shock: `<circle cx="-6" cy="-2" r="3.2" fill="#fff" stroke="#2a1a12" stroke-width="1.4"/><circle cx="6" cy="-2" r="3.2" fill="#fff" stroke="#2a1a12" stroke-width="1.4"/><circle cx="-6" cy="-2" r="1.4" fill="#2a1a12"/><circle cx="6" cy="-2" r="1.4" fill="#2a1a12"/><ellipse cx="0" cy="8" rx="3.2" ry="4" fill="#7a1f2b"/>`,
  wink: `<path d="M-9 -1 Q-6 -4 -3 -1" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="6" cy="-1" r="2.2" fill="#2a1a12"/><path d="M-6 6 Q0 11 6 6" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  angry: `<path d="M-10 -6 L-3 -3" stroke="#2a1a12" stroke-width="2" stroke-linecap="round"/><path d="M10 -6 L3 -3" stroke="#2a1a12" stroke-width="2" stroke-linecap="round"/><circle cx="-6" cy="0" r="2" fill="#2a1a12"/><circle cx="6" cy="0" r="2" fill="#2a1a12"/><path d="M-6 9 Q0 5 6 9" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  sweat: `<circle cx="-6" cy="-1" r="2.2" fill="#2a1a12"/><circle cx="6" cy="-1" r="2.2" fill="#2a1a12"/><path d="M-6 8 Q-3 5 0 8 Q3 11 6 8" stroke="#2a1a12" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13 -8 q3 5 0 8 q-3 -3 0 -8z" fill="#5ab0e8"/>`
};
/* Bras : de l'épaule (±20, 28) jusqu'à la main, selon la pose */
function logoArms(c, sk, pose) {
  const A = { up: [[-36, -6], [36, -6]], wave: [[-30, 44], [34, -4]], hips: [[-34, 38], [34, 38]], down: [[-28, 46], [28, 46]] }[pose] || [[-28, 46], [28, 46]];
  const mid = pose === 'hips' ? [[-38, 30], [38, 30]] : null;
  return A.map(([x, y], i) => { const sx = i ? 20 : -20, path = mid ? `M${sx} 28 L${mid[i][0]} ${mid[i][1]} L${x * .7} ${y}` : `M${sx} 28 L${x} ${y}`; const hx = mid ? x * .7 : x;
    return `<path d="${path}" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="${hx}" cy="${y}" r="5" fill="${sk}"/>`; }).join('');
}
function logoChar(d, i, o = {}) {
  const sk = LOGO_SKINS[i % LOGO_SKINS.length], pose = o.pose || d.pose, face = o.face || d.face;
  const head = d.astro ? `<circle r="23" fill="#eef1f5" stroke="#b8c2cc" stroke-width="2"/><circle r="16" fill="#1d2b4f"/><circle r="12" fill="${sk}"/><g transform="scale(.75)">${LOGO_FACES[face]}</g><path d="M-12 -6 Q-6 -14 4 -12" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none"/>` : `<circle r="17" fill="${sk}"/>${LOGO_FACES[face]}${d.hat()}`;
  return (pose === 'up' || pose === 'wave' ? '' : logoArms(d.sl, sk, pose)) + d.body(sk) + (pose === 'up' || pose === 'wave' ? logoArms(d.sl, sk, pose) : '') + head;
}
/* L'icône complète (512 × 512) */
function logoSVG() {
  let chars = '';
  LOGO_P.forEach((d, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / LOGO_P.length, x = 256 + 178 * Math.cos(a), y = 248 + 178 * Math.sin(a); chars += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${d.rot}) scale(1.02)">${logoChar(d, i)}</g>`; });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><defs><linearGradient id="lbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2e74"/><stop offset="1" stop-color="#7c3aed"/></linearGradient><radialGradient id="lgl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="512" height="512" fill="url(#lbg)"/><circle cx="256" cy="256" r="150" fill="url(#lgl)"/>${chars}
<text x="262" y="262" font-family="Noto Sans CJK JP,Arial Black,Arial,sans-serif" font-weight="900" font-size="230" fill="#3b0d4f" fill-opacity=".45" text-anchor="middle" dominant-baseline="central">G</text><text x="256" y="254" font-family="Noto Sans CJK JP,Arial Black,Arial,sans-serif" font-weight="900" font-size="230" fill="#fff" text-anchor="middle" dominant-baseline="central">G</text></svg>`;
}

/* ---------- L'écran d'ouverture ---------- */
const SPLASH_CSS = `
#splash{position:fixed;inset:0;z-index:999;background:linear-gradient(#ff2e74,#7c3aed);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;overflow:hidden;transition:opacity .35s;touch-action:manipulation;-webkit-user-select:none;user-select:none}
#splash.out{opacity:0;pointer-events:none}
#splash svg{width:min(92vw,440px);height:auto;overflow:visible}
#splash .pc{cursor:pointer}#splash .pc>g{transform-box:fill-box;transform-origin:50% 100%;animation:spBob 2.4s ease-in-out infinite}
#splash .pc.j>g{animation:spJump .6s cubic-bezier(.3,1.6,.5,1)}
@keyframes spBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-6px) rotate(3deg)}}
@keyframes spJump{0%{transform:translateY(0) scale(1)}35%{transform:translateY(-34px) scale(1.15) rotate(-10deg)}70%{transform:translateY(0) scale(.92,1.08)}100%{transform:translateY(0) scale(1)}}
#splash .bigG{transform-box:fill-box;transform-origin:50% 50%;animation:spG 3s ease-in-out infinite;cursor:pointer}#splash .bigG.w{animation:spWob .7s ease}
@keyframes spG{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}@keyframes spWob{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg) scale(1.1)}60%{transform:rotate(9deg)}}
#splash .bub{position:absolute;max-width:min(78vw,320px);background:#fff;color:#1b1528;border-radius:18px;padding:10px 14px;font:600 15px/1.35 -apple-system,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);animation:spIn .25s ease;pointer-events:none}
#splash .bub b{display:block;font-size:12px;color:#ff2e74;text-transform:uppercase;letter-spacing:.04em;margin-bottom:2px}
@keyframes spIn{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
#splash .ttl{color:#fff;font:900 34px/1 -apple-system,system-ui,sans-serif;letter-spacing:.02em;text-shadow:0 3px 0 rgba(59,13,79,.45)}
#splash .hint{color:#fff;opacity:.8;font:500 14px -apple-system,system-ui,sans-serif}
#splash .go{margin-top:6px;border:0;border-radius:999px;padding:15px 46px;font:800 18px -apple-system,system-ui,sans-serif;background:#fff;color:#ff2e74;box-shadow:0 6px 0 rgba(59,13,79,.35);animation:spG 2s ease-in-out infinite}
#splash .globe{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));right:14px;border:0;border-radius:999px;padding:8px 12px;background:rgba(255,255,255,.2);color:#fff;font:700 16px -apple-system,system-ui,sans-serif}
#splash .go:active{transform:translateY(3px);box-shadow:0 3px 0 rgba(59,13,79,.35)}
`;
function showSplash() {
  if (document.getElementById('splash')) return;
  const st = document.createElement('style'); st.textContent = SPLASH_CSS; document.head.appendChild(st);
  const el = document.createElement('div'); el.id = 'splash';
  let chars = '';
  LOGO_P.forEach((d, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / LOGO_P.length, x = 256 + 178 * Math.cos(a), y = 248 + 178 * Math.sin(a);
    chars += `<g class="pc" data-i="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${d.rot})"><g style="animation-delay:${(-i * .37).toFixed(2)}s">${logoChar(d, i)}</g></g>`; });
  el.innerHTML = `<div class="ttl">Galère</div><svg viewBox="0 0 512 512"><circle cx="256" cy="256" r="150" fill="#fff" fill-opacity=".14"/>${chars}
    <g class="bigG"><text x="262" y="262" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="230" fill="#3b0d4f" fill-opacity=".45" text-anchor="middle" dominant-baseline="central">G</text><text x="256" y="254" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="230" fill="#fff" text-anchor="middle" dominant-baseline="central">G</text></g></svg>
    <div class="hint">Touche les personnages</div><button class="go">Jouer</button><button class="globe" aria-label="Langue">🌐 ${(LANGS.find(x => x[0] === I18N.lang) || LANGS[0])[1]}</button>`;
  document.body.appendChild(el);
  let bub = null, bt = 0;
  const say = (g, d) => {
    if (bub) bub.remove(); clearTimeout(bt);
    bub = document.createElement('div'); bub.className = 'bub'; bub.innerHTML = `<b>${d.n}</b>${pick(d.say)}`; el.appendChild(bub);
    const r = g.getBoundingClientRect(), W = window.innerWidth, bw = Math.min(W * .78, 320);
    let left = r.left + r.width / 2 - bw / 2; left = Math.max(12, Math.min(W - bw - 12, left));
    bub.style.left = left + 'px'; bub.style.width = bw + 'px';
    const top = r.top - 12; bub.style.top = Math.max(12, top) + 'px'; bub.style.transform = '';
    requestAnimationFrame(() => { const h = bub.offsetHeight; bub.style.top = (r.top - h - 8 < 12 ? r.bottom + 8 : r.top - h - 8) + 'px'; });
    bt = setTimeout(() => { if (bub) { bub.remove(); bub = null; } }, 3200);
  };
  el.querySelectorAll('.pc').forEach(g => g.addEventListener('click', e => {
    e.stopPropagation(); const i = +g.dataset.i, d = LOGO_P[i];
    g.firstElementChild.innerHTML = logoChar(d, i, { face: pick(Object.keys(LOGO_FACES).filter(f => f !== d.face)), pose: pick(['up', 'wave', 'hips'].filter(x => x !== d.pose)) });
    g.classList.remove('j'); void g.getBBox(); g.classList.add('j');
    clearTimeout(g._t); g._t = setTimeout(() => { g.classList.remove('j'); g.firstElementChild.innerHTML = logoChar(d, i); }, 1600);
    try { navigator.vibrate && navigator.vibrate(12); } catch (x) { }
    say(g, d);
  }));
  const G = el.querySelector('.bigG'); G.addEventListener('click', e => { e.stopPropagation(); G.classList.remove('w'); void G.getBBox(); G.classList.add('w'); el.querySelectorAll('.pc').forEach((g, k) => setTimeout(() => { g.classList.remove('j'); void g.getBBox(); g.classList.add('j'); setTimeout(() => g.classList.remove('j'), 650); }, k * 60)); });
  el.querySelector('.globe').addEventListener('click', e => { e.stopPropagation(); showLangPicker(); });
  el.querySelector('.go').addEventListener('click', () => { el.classList.add('out'); setTimeout(() => el.remove(), 400); });
}
