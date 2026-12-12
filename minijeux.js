/* ===== GALÈRE v5.32 — mini-jeux visuels : casino (vingt-et-un, roulette, bandit manchot, dés), évasion, braquage, drague ===== */
/* Un écran plein (comme l'écran de mort) qui affiche le jeu ; à la fin, le résultat repasse par run() pour que l'argent,
   le journal et la fenêtre de résultat se comportent comme n'importe quelle action. */
const MG_CSS = `
.mg{display:grid;gap:14px}.mg h2{margin:0;font-size:22px}.mg .sub{color:var(--mute);font-size:14px;margin-top:-8px}
.mg .felt{background:radial-gradient(circle at 50% 30%,#1f7a4d,#0c3d26);border-radius:18px;padding:16px;color:#fff;display:grid;gap:12px;box-shadow:inset 0 0 40px rgba(0,0,0,.35)}
.mg .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.mg .lbl{font-size:13px;opacity:.8}
.mg .card{width:52px;height:74px;border-radius:8px;background:#fff;color:#111;display:grid;place-items:center;font:700 20px/1 system-ui;box-shadow:0 3px 8px rgba(0,0,0,.35);animation:mgIn .25s ease}
.mg .card.r{color:#d0263a}.mg .card.back{background:repeating-linear-gradient(45deg,#8b1d2c,#8b1d2c 6px,#b02a3d 6px,#b02a3d 12px);color:transparent}
@keyframes mgIn{from{transform:translateY(-14px) scale(.9);opacity:0}to{transform:none;opacity:1}}
.mg .btns{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
.mg button.b{border:0;border-radius:12px;padding:13px 10px;font:600 15px system-ui;background:var(--surface);color:var(--ink);box-shadow:0 1px 0 rgba(0,0,0,.08)}
.mg button.b.p{background:#ff2e74;color:#fff}.mg button.b.g{background:#3fd18b;color:#08291a}.mg button.b:disabled{opacity:.4}
.mg .big{font:800 28px system-ui;text-align:center}.mg .msg{min-height:22px;text-align:center;font-weight:600}
.mg .wheel{width:220px;height:220px;border-radius:50%;margin:6px auto;background:conic-gradient(#1a9e5b 0 9.73deg,#c9283a 9.73deg 19.46deg,#111 19.46deg 29.19deg,#c9283a 29.19deg 38.92deg,#111 38.92deg 48.65deg,#c9283a 48.65deg 58.38deg,#111 58.38deg 68.11deg,#c9283a 68.11deg 77.84deg,#111 77.84deg 87.57deg,#c9283a 87.57deg 97.3deg,#111 97.3deg 107.03deg,#c9283a 107.03deg 116.76deg,#111 116.76deg 126.49deg,#c9283a 126.49deg 136.22deg,#111 136.22deg 145.95deg,#c9283a 145.95deg 155.68deg,#111 155.68deg 165.41deg,#c9283a 165.41deg 175.14deg,#111 175.14deg 184.87deg,#c9283a 184.87deg 194.6deg,#111 194.6deg 204.33deg,#c9283a 204.33deg 214.06deg,#111 214.06deg 223.79deg,#c9283a 223.79deg 233.52deg,#111 233.52deg 243.25deg,#c9283a 243.25deg 252.98deg,#111 252.98deg 262.71deg,#c9283a 262.71deg 272.44deg,#111 272.44deg 282.17deg,#c9283a 282.17deg 291.9deg,#111 291.9deg 301.63deg,#c9283a 301.63deg 311.36deg,#111 311.36deg 321.09deg,#c9283a 321.09deg 330.82deg,#111 330.82deg 340.55deg,#c9283a 340.55deg 350.28deg,#111 350.28deg 360deg);border:8px solid #6b4a1f;transition:transform 3.2s cubic-bezier(.15,.8,.2,1);position:relative}
.mg .wheel:after{content:'';position:absolute;inset:38%;border-radius:50%;background:#6b4a1f}
.mg .pin{width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-top:18px solid #f6c343;margin:0 auto -10px;position:relative;z-index:2}
.mg .reels{display:flex;justify-content:center;gap:8px}.mg .reel{width:70px;height:84px;border-radius:12px;background:#fff;color:#111;display:grid;place-items:center;font:800 26px system-ui;box-shadow:inset 0 -6px 12px rgba(0,0,0,.15)}
.mg .die{width:56px;height:56px;border-radius:12px;background:#fff;color:#111;display:grid;place-items:center;font:800 26px system-ui;box-shadow:0 3px 8px rgba(0,0,0,.35)}
.mg .maze{display:grid;gap:2px;background:#222;padding:4px;border-radius:10px;margin:0 auto;touch-action:none}
.mg .maze i{display:block;width:26px;height:26px;border-radius:4px;background:#ddd}.mg .maze i.w{background:#3b3f4a}.mg .maze i.e{background:#3fd18b}.mg .maze i.p{background:#ff2e74}.mg .maze i.g{background:#f6c343}.mg .maze i.v{background:#b8c7d8}
.mg .pad{display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center}.mg .pad button{height:56px;border-radius:12px;border:0;background:var(--surface);color:var(--ink);font:700 22px system-ui}
.mg .bar{position:relative;height:28px;border-radius:14px;background:#2a2d36;overflow:hidden}.mg .bar .z{position:absolute;top:0;bottom:0;background:#3fd18b}.mg .bar .n{position:absolute;top:-2px;bottom:-2px;width:5px;background:#fff;border-radius:3px}
.mg .chat{display:grid;gap:8px;max-height:280px;overflow-y:auto}.mg .bub{padding:10px 12px;border-radius:16px;max-width:82%;font-size:15px;line-height:1.35}.mg .bub.me{justify-self:end;background:#ff2e74;color:#fff}.mg .bub.her{justify-self:start;background:var(--surface)}
.mg .meter{height:12px;border-radius:6px;background:#2a2d36;overflow:hidden}.mg .meter b{display:block;height:100%;background:linear-gradient(90deg,#ff5b5b,#f6c343,#3fd18b);transition:width .4s}
`;
function mgOpen(html) {
  closeModal(); closeSheet(); UI.screen = 'mini';
  if (!document.getElementById('mgCss')) { const st = document.createElement('style'); st.id = 'mgCss'; st.textContent = MG_CSS; document.head.appendChild(st); }
  $('screenHost').innerHTML = `<div class="screen"><div class="in mg">${html}</div></div>`;
  return $('screenHost').querySelector('.mg');
}
function mgFinish(fn, tag) { UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); run(fn, tag); }
function mgQuit() { UI.screen = null; $('screenHost').innerHTML = ''; renderAll(); }
const mgBet = () => { const p = S.p, b = [100, 500, 2000, 10000, 50000].map(x => Math.round(x * crimeScale() / 5) * 5); return b.filter(x => x <= p.money); };

/* ---------- Casino ---------- */
function casinoMenu() {
  const y = yearNow(), L = [];
  if (y >= 1700) L.push({ n: y < 1931 ? 'Vingt-et-un' : 'Blackjack', d: 'Approche-toi de 21 sans dépasser', ic: 'dice', run: () => mgStart('bj') });
  if (y >= 1796) L.push({ n: 'Roulette', d: 'Rouge, noir, ou un numéro plein', ic: 'dice', run: () => mgStart('roul') });
  if (y >= 1895) L.push({ n: 'Machine à sous', d: 'Tirer le levier et prier', ic: 'coin', run: () => mgStart('slot') });
  L.push({ n: y < 1700 ? 'Jouer aux dés' : 'Passe-dix aux dés', d: 'Trois dés : plus de 10, tu gagnes', ic: 'dice', run: () => mgStart('dice') });
  return L;
}
function mgStart(g) {
  if (lim('casino_g', 6)) return ['Le videur te raccompagne gentiment : « Ça suffit pour ce soir. »', 'x'];
  if (!mgBet().length) return [yearNow() < 1907 ? 'Les joueurs se moquent de ta bourse vide.' : 'Le croupier rit de ton solde.', 'x'];
  setTimeout(() => ({ bj: mgBJ, roul: mgRoul, slot: mgSlot, dice: mgDice })[g](), 0);
  return ['', 'q'];
}
const mgBetRow = (cur) => `<div class="row"><span class="lbl">Mise :</span>${mgBet().map(b => `<button class="b${b === cur ? ' p' : ''}" data-bet="${b}">${fmt(b)}</button>`).join('')}</div>`;
function mgPayout(game, bet, gain, line) {
  mgFinish(() => { fx({ money: gain - bet }); if (gain - bet >= bet * 5) S.p.flags.bigwin = 1; return [`${game} : ${line} ${gain - bet > 0 ? `Tu gagnes ${fmt(gain - bet)}.` : gain === bet ? 'Tu récupères ta mise.' : `Tu perds ${fmt(bet - gain)}.`}`, gain > bet ? 'g' : gain === bet ? 'n' : 'b']; }, 'Casino');
}
/* Vingt-et-un */
function mgDeck() { const S0 = ['♠', '♥', '♦', '♣'], R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'D', 'R'], d = []; for (const s of S0) for (const r of R) d.push({ r, s }); return d.sort(() => R0() - .5); }
const R0 = () => R();
const bjVal = h => { let v = 0, a = 0; for (const c of h) { if (c.r === 'A') { a++; v += 11; } else v += ['V', 'D', 'R'].includes(c.r) ? 10 : +c.r; } while (v > 21 && a--) v -= 10; return v; };
const cardH = (c, hide) => hide ? '<div class="card back">?</div>' : `<div class="card${'♥♦'.includes(c.s) ? ' r' : ''}">${c.r}${c.s}</div>`;
function mgBJ() {
  const st = { bet: mgBet()[0], deck: mgDeck(), me: [], dl: [], phase: 'bet', msg: '' };
  const paint = () => {
    const box = mgOpen(`<h2>${yearNow() < 1931 ? 'Vingt-et-un' : 'Blackjack'}</h2><div class="sub">${yearNow() < 1907 ? 'Une table enfumée, au fond de la taverne.' : 'Tapis vert, croupier impassible.'}</div>
      <div class="felt"><div class="lbl">Croupier ${st.phase === 'end' ? `(${bjVal(st.dl)})` : ''}</div><div class="row">${st.dl.map((c, i) => cardH(c, i === 1 && st.phase === 'play')).join('')}</div>
      <div class="lbl">Toi ${st.me.length ? `(${bjVal(st.me)})` : ''}</div><div class="row">${st.me.map(c => cardH(c)).join('')}</div></div>
      <div class="msg">${st.msg}</div>
      ${st.phase === 'bet' ? mgBetRow(st.bet) + '<div class="btns"><button class="b p" id="go">Distribuer</button><button class="b" id="q">Quitter la table</button></div>'
        : st.phase === 'play' ? `<div class="btns"><button class="b p" id="hit">Tirer</button><button class="b g" id="stand">Rester</button><button class="b" id="dbl" ${S.p.money < st.bet * 2 || st.me.length > 2 ? 'disabled' : ''}>Doubler</button></div>`
        : '<div class="btns"><button class="b p" id="end">Encaisser</button></div>'}`);
    box.querySelectorAll('[data-bet]').forEach(b => b.onclick = () => { st.bet = +b.dataset.bet; paint(); });
    const on = (id, f) => { const e = box.querySelector('#' + id); if (e) e.onclick = f; };
    on('q', mgQuit);
    on('go', () => { st.me = [st.deck.pop(), st.deck.pop()]; st.dl = [st.deck.pop(), st.deck.pop()]; st.phase = 'play'; if (bjVal(st.me) === 21) return finish(); paint(); });
    on('hit', () => { st.me.push(st.deck.pop()); if (bjVal(st.me) > 21) { st.msg = 'Tu dépasses 21…'; return finish(); } paint(); });
    on('stand', () => finish());
    on('dbl', () => { st.bet *= 2; st.me.push(st.deck.pop()); finish(); });
    on('end', () => { const m = bjVal(st.me), d = bjVal(st.dl), bj = m === 21 && st.me.length === 2; const gain = m > 21 ? 0 : bj && !(d === 21 && st.dl.length === 2) ? Math.round(st.bet * 2.5) : d > 21 || m > d ? st.bet * 2 : m === d ? st.bet : 0; mgPayout(yearNow() < 1931 ? 'Vingt-et-un' : 'Blackjack', st.bet, gain, bj ? 'BLACKJACK !' : m > 21 ? `${m}, tu sautes.` : d > 21 ? `le croupier saute à ${d}.` : `${m} contre ${d} pour le croupier.`); });
  };
  const finish = () => { if (bjVal(st.me) <= 21) while (bjVal(st.dl) < 17) st.dl.push(st.deck.pop()); const m = bjVal(st.me), d = bjVal(st.dl); st.msg = m > 21 ? 'Perdu.' : d > 21 || m > d ? 'Gagné !' : m === d ? 'Égalité.' : 'Le croupier gagne.'; st.phase = 'end'; paint(); };
  paint();
}
/* Roulette */
const ROUGES = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
const WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
function mgRoul() {
  const st = { bet: mgBet()[0], on: 'rouge', num: 17, spun: false, rot: 0 };
  const BETS = [['rouge', 'Rouge', 2], ['noir', 'Noir', 2], ['pair', 'Pair', 2], ['impair', 'Impair', 2], ['d1', '1-12', 3], ['d2', '13-24', 3], ['d3', '25-36', 3], ['plein', 'Plein', 36]];
  const paint = () => {
    const box = mgOpen(`<h2>Roulette</h2><div class="sub">« Faites vos jeux… »</div><div class="pin"></div><div class="wheel" id="wh" style="transform:rotate(${st.rot}deg)"></div>
      <div class="msg" id="msg">${st.res != null ? `${st.res} ${st.res === 0 ? 'vert' : ROUGES.includes(st.res) ? 'rouge' : 'noir'}` : ''}</div>
      ${mgBetRow(st.bet)}<div class="row">${BETS.map(([k, n, x]) => `<button class="b${st.on === k ? ' p' : ''}" data-on="${k}">${n} ×${x}</button>`).join('')}</div>
      ${st.on === 'plein' ? `<div class="row"><span class="lbl">Ton numéro :</span><button class="b" id="m">−</button><span class="big" style="min-width:48px">${st.num}</span><button class="b" id="pl">+</button></div>` : ''}
      <div class="btns"><button class="b p" id="spin">Lancer la bille</button><button class="b" id="q">Quitter</button></div>`);
    box.querySelectorAll('[data-bet]').forEach(b => b.onclick = () => { st.bet = +b.dataset.bet; paint(); });
    box.querySelectorAll('[data-on]').forEach(b => b.onclick = () => { st.on = b.dataset.on; paint(); });
    const on = (id, f) => { const e = box.querySelector('#' + id); if (e) e.onclick = f; };
    on('m', () => { st.num = (st.num + 36) % 37; paint(); }); on('pl', () => { st.num = (st.num + 1) % 37; paint(); }); on('q', mgQuit);
    on('spin', () => {
      const r = WHEEL[rnd(0, 36)], idx = WHEEL.indexOf(r);
      st.rot += 360 * 5 + (360 - idx * (360 / 37)) - (st.rot % 360);
      box.querySelector('#wh').style.transform = `rotate(${st.rot}deg)`; box.querySelectorAll('button').forEach(b => b.disabled = true);
      setTimeout(() => {
        const win = st.on === 'rouge' ? ROUGES.includes(r) : st.on === 'noir' ? r && !ROUGES.includes(r) : st.on === 'pair' ? r && r % 2 === 0 : st.on === 'impair' ? r % 2 === 1 : st.on === 'd1' ? r >= 1 && r <= 12 : st.on === 'd2' ? r >= 13 && r <= 24 : st.on === 'd3' ? r >= 25 : r === st.num;
        const mult = BETS.find(x => x[0] === st.on)[2];
        box.querySelector('#msg').textContent = `${r} ${r === 0 ? 'vert' : ROUGES.includes(r) ? 'rouge' : 'noir'} !`;
        setTimeout(() => mgPayout('Roulette', st.bet, win ? st.bet * mult : 0, `la bille tombe sur le ${r}${r === 0 ? ' (le zéro, la banque gagne tout)' : ROUGES.includes(r) ? ' rouge' : ' noir'}.`), 900);
      }, 3300);
    });
  };
  paint();
}
/* Machine à sous */
const SYMS = [['7', '#d0263a', 1], ['BAR', '#111', 2], ['★', '#f6a700', 3], ['♦', '#1e6fd9', 4], ['♣', '#1a9e5b', 5], ['🍒', '#c9283a', 5]];
function mgSlot() {
  const st = { bet: mgBet()[0] };
  const pool = SYMS.flatMap(s => Array(s[2]).fill(s));
  const paint = () => {
    const box = mgOpen(`<h2>Machine à sous</h2><div class="sub">Trois symboles identiques : jackpot.</div>
      <div class="felt"><div class="reels">${[0, 1, 2].map(i => `<div class="reel" id="r${i}">★</div>`).join('')}</div></div><div class="msg" id="msg"></div>
      ${mgBetRow(st.bet)}<div class="btns"><button class="b p" id="pull">Tirer le levier</button><button class="b" id="q">Quitter</button></div>`);
    box.querySelectorAll('[data-bet]').forEach(b => b.onclick = () => { st.bet = +b.dataset.bet; paint(); });
    box.querySelector('#q').onclick = mgQuit;
    box.querySelector('#pull').onclick = () => {
      box.querySelectorAll('button').forEach(b => b.disabled = true);
      const res = [pick(pool), pick(pool), pick(pool)];
      [0, 1, 2].forEach(i => { const el = box.querySelector('#r' + i); const t = setInterval(() => { const s = pick(SYMS); el.textContent = s[0]; el.style.color = s[1]; }, 70); setTimeout(() => { clearInterval(t); el.textContent = res[i][0]; el.style.color = res[i][1]; }, 900 + i * 550); });
      setTimeout(() => {
        const same = res[0][0] === res[1][0] && res[1][0] === res[2][0], two = !same && (res[0][0] === res[1][0] || res[1][0] === res[2][0]);
        const mult = same ? ({ '7': 50, BAR: 20, '★': 12, '♦': 8, '♣': 6, '🍒': 5 })[res[0][0]] : two ? 1.5 : res.some(s => s[0] === '🍒') ? .5 : 0;
        mgPayout('Machine à sous', st.bet, Math.round(st.bet * mult), `${res.map(s => s[0]).join(' · ')}${same ? (res[0][0] === '7' ? ' — JACKPOT !' : ' — trois identiques !') : ''}`);
      }, 2400);
    };
  };
  paint();
}
/* Dés : passe-dix */
function mgDice() {
  const st = { bet: mgBet()[0] };
  const paint = () => {
    const box = mgOpen(`<h2>${yearNow() < 1700 ? 'Les dés' : 'Passe-dix'}</h2><div class="sub">Trois dés : plus de 10, tu doubles ta mise. Un triple, tu la quintuples.</div>
      <div class="felt"><div class="row" style="justify-content:center">${[0, 1, 2].map(i => `<div class="die" id="d${i}">?</div>`).join('')}</div></div><div class="msg" id="msg"></div>
      ${mgBetRow(st.bet)}<div class="btns"><button class="b p" id="roll">Lancer</button><button class="b" id="q">Quitter</button></div>`);
    box.querySelectorAll('[data-bet]').forEach(b => b.onclick = () => { st.bet = +b.dataset.bet; paint(); });
    box.querySelector('#q').onclick = mgQuit;
    box.querySelector('#roll').onclick = () => {
      box.querySelectorAll('button').forEach(b => b.disabled = true);
      const r = [rnd(1, 6), rnd(1, 6), rnd(1, 6)];
      [0, 1, 2].forEach(i => { const el = box.querySelector('#d' + i), t = setInterval(() => el.textContent = rnd(1, 6), 60); setTimeout(() => { clearInterval(t); el.textContent = r[i]; }, 700 + i * 300); });
      setTimeout(() => { const s = r[0] + r[1] + r[2], tri = r[0] === r[1] && r[1] === r[2]; mgPayout('Dés', st.bet, tri ? st.bet * 5 : s > 10 ? st.bet * 2 : 0, `${r.join(' + ')} = ${s}${tri ? ', un triple !' : ''}.`); }, 1800);
    };
  };
  paint();
}

/* ---------- Évasion : le labyrinthe ---------- */
function mazeGen(w, h) {
  const g = Array.from({ length: h }, () => Array(w).fill(1));
  const st = [[1, 1]]; g[1][1] = 0;
  while (st.length) { const [x, y] = st[st.length - 1]; const n = [[2, 0], [-2, 0], [0, 2], [0, -2]].map(([dx, dy]) => [x + dx, y + dy, x + dx / 2, y + dy / 2]).filter(([a, b]) => a > 0 && b > 0 && a < w - 1 && b < h - 1 && g[b][a]); if (!n.length) { st.pop(); continue; } const [a, b, mx, my] = pick(n); g[my][mx] = 0; g[b][a] = 0; st.push([a, b]); }
  for (let k = 0; k < Math.round(w * h / 14); k++) { const x = rnd(1, w - 2), y = rnd(1, h - 2); if (g[y][x] && (x % 2 || y % 2)) g[y][x] = 0; }
  return g;
}
function escapeStart() {
  if (lim('evasion', 1)) return ['Une tentative par an, les gardiens ont l\'œil sur toi.', 'x'];
  setTimeout(mgEscape, 0); return ['', 'q'];
}
function mgEscape() {
  const W = 11, H = 13, g = mazeGen(W, H), y = yearNow();
  const ex = [W - 2, H - 2]; g[ex[1]][ex[0]] = 0;
  const free = []; for (let r = 1; r < H - 1; r++) for (let c = 1; c < W - 1; c++) if (!g[r][c] && (r > 4 || c > 4) && !(c === ex[0] && r === ex[1])) free.push([c, r]);
  const bonus = S.escB || 0; S.escB = 0;
  const guards = Array.from({ length: Math.max(1, (S.p.jailInfo && S.p.jailInfo.kind === 'galeres' ? 2 : 3) - Math.floor(bonus / 2)) }, () => { const f = pick(free); return { x: f[0], y: f[1] }; });
  const st = { x: 1, y: 1, moves: 34 + (S.p.st.smarts > 70 ? 6 : 0) + bonus * 4, seen: new Set(['1,1']), over: false };
  const near = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y) <= 1;
  const paint = () => {
    const cells = []; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const gd = guards.some(q => q.x === c && q.y === r); cells.push(`<i class="${c === st.x && r === st.y ? 'p' : gd ? 'g' : c === ex[0] && r === ex[1] ? 'e' : g[r][c] ? 'w' : st.seen.has(c + ',' + r) ? 'v' : ''}"></i>`); }
    const box = mgOpen(`<h2>L'évasion</h2><div class="sub">${y < 1800 ? 'Une lime, une corde de draps, et la nuit sans lune.' : 'Cette nuit, la ronde de 3 h est en retard. C\'est maintenant.'} Rejoins la sortie (vert) sans croiser un gardien (jaune).</div>
      <div class="maze" id="mz" style="grid-template-columns:repeat(${W},26px)">${cells.join('')}</div>
      <div class="msg">${st.over ? '' : `Avant l'aube : ${st.moves} pas`}</div>
      <div class="pad"><span></span><button data-d="0,-1">↑</button><span></span><button data-d="-1,0">←</button><button id="q" style="font-size:13px">Renoncer</button><button data-d="1,0">→</button><span></span><button data-d="0,1">↓</button><span></span></div>`);
    box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const [dx, dy] = b.dataset.d.split(',').map(Number); step(dx, dy); });
    box.querySelector('#q').onclick = () => mgFinish(() => ['Tu renonces et regagnes ta cellule sur la pointe des pieds. Personne n\'a rien vu.', 'n'], 'Prison');
    let sx = 0, sy = 0; const mz = box.querySelector('#mz');
    mz.ontouchstart = e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
    mz.ontouchend = e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; Math.abs(dx) > Math.abs(dy) ? step(Math.sign(dx), 0) : step(0, Math.sign(dy)); };
  };
  const caught = () => { st.over = true; mgFinish(() => { const J = S.p.jailInfo || {}; const add = rnd(1, 3); S.p.prison += add; J.total = (J.total || 0) + add; J.behav = clamp((J.behav || 50) - 30); fx({ health: -rnd(5, 12), happy: -10 }); return [`Un faisceau de lampe torche, un sifflet : rattrapé${G('', 'e')} ! ${y < 1800 ? 'On te remet aux fers.' : 'Mitard, puis tribunal.'} ${ans(add)} de plus au compteur.`, 'b']; }, 'Prison'); };
  const step = (dx, dy) => {
    if (st.over) return;
    const nx = st.x + dx, ny = st.y + dy; if (g[ny] == null || g[ny][nx] !== 0) return;
    st.x = nx; st.y = ny; st.moves--; st.seen.add(nx + ',' + ny);
    if (nx === ex[0] && ny === ex[1]) { st.over = true; return mgFinish(() => { S.p.flags.fugitive = 1; S.p.prison = 0; S.p.jailInfo = null; fx({ happy: 20 }); return [`LIBRE ! ${y < 1800 ? 'Tu franchis le mur et disparais dans la campagne.' : 'Tu passes le dernier grillage et cours jusqu\'à l\'aube.'} Tu es maintenant en cavale : le moindre contrôle peut te renvoyer derrière les barreaux.`, 'big']; }, 'Prison'); }
    if (guards.some(q => near(q, st))) return caught();
    for (const q of guards) { const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => g[q.y + b] && g[q.y + b][q.x + a] === 0); const toward = opts.sort((A, B) => (Math.abs(q.x + A[0] - st.x) + Math.abs(q.y + A[1] - st.y)) - (Math.abs(q.x + B[0] - st.x) + Math.abs(q.y + B[1] - st.y))); const mv = chance(.35) ? toward[0] : pick(opts); if (mv) { q.x += mv[0]; q.y += mv[1]; } }
    if (guards.some(q => near(q, st))) return caught();
    if (st.moves <= 0) { st.over = true; return caught(); }
    paint();
  };
  paint();
}

/* ---------- Braquage : préparer, puis ouvrir le coffre ---------- */
function heistTargets() {
  const y = yearNow();
  return [
    { id: 'epic', n: y < 1900 ? 'La boutique d\'un orfèvre' : 'Une bijouterie', loot: [8000, 40000], diff: 1, y: 4 },
    { id: 'coche', n: y < 1830 ? 'La diligence des impôts' : y < 1930 ? 'Le train postal' : 'Un fourgon blindé', loot: [20000, 120000], diff: 2, y: 8 },
    { id: 'banque', n: y < 1850 ? 'La caisse d\'un changeur' : 'Une agence bancaire', loot: [30000, 200000], diff: 2, y: 8, from: 1200 },
    { id: 'casino', n: y < 1907 ? 'Le tripot du duc' : 'Le casino de la ville', loot: [80000, 500000], diff: 3, y: 12, from: 1700 }
  ].filter(t => !t.from || y >= t.from);
}
function heistStart() {
  if (lim('heist', 1)) return ['Un gros coup par an : il faut que ça retombe.', 'x'];
  setTimeout(mgHeist, 0); return ['', 'q'];
}
function mgHeist() {
  const y = yearNow(), crewOpts = [{ id: 'pilote', n: y < 1900 ? 'Un cocher' : 'Un pilote', d: 'Fuite plus sûre', c: 3000 }, { id: 'tech', n: y < 1950 ? 'Un perceur de coffres' : 'Un hacker', d: 'Coffre plus facile', c: 5000 }, { id: 'gros', n: 'Un gros bras', d: 'Gardes calmés', c: 2000 }];
  const st = { t: heistTargets()[0], crew: new Set(), app: 'discret', phase: 'plan', step: 0, hits: 0, alarm: 0 };
  const cost = () => [...st.crew].reduce((t, id) => t + Math.round(crewOpts.find(c => c.id === id).c * crimeScale()), 0);
  const paint = () => {
    if (st.phase === 'plan') {
      const box = mgOpen(`<h2>Le braquage</h2><div class="sub">D'abord le plan. Ensuite, le coffre.</div>
        <div class="lbl">Cible</div><div class="btns">${heistTargets().map(t => `<button class="b${st.t.id === t.id ? ' p' : ''}" data-t="${t.id}">${t.n}</button>`).join('')}</div>
        <div class="lbl">Équipe (${fmt(cost())})</div><div class="btns">${crewOpts.map(c => `<button class="b${st.crew.has(c.id) ? ' p' : ''}" data-c="${c.id}">${c.n}<br><small>${c.d}</small></button>`).join('')}</div>
        <div class="lbl">Approche</div><div class="btns"><button class="b${st.app === 'discret' ? ' p' : ''}" data-a="discret">Discrète, de nuit</button><button class="b${st.app === 'force' ? ' p' : ''}" data-a="force">En force, en plein jour</button></div>
        <div class="btns"><button class="b g" id="go" ${S.p.money < cost() ? 'disabled' : ''}>Passer à l'action</button><button class="b" id="q">Laisser tomber</button></div>`);
      box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { st.t = heistTargets().find(t => t.id === b.dataset.t); paint(); });
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { st.crew.has(b.dataset.c) ? st.crew.delete(b.dataset.c) : st.crew.add(b.dataset.c); paint(); });
      box.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { st.app = b.dataset.a; paint(); });
      box.querySelector('#q').onclick = mgQuit;
      box.querySelector('#go').onclick = () => { st.paid = cost(); st.phase = 'safe'; paint(); };
      return;
    }
    /* le coffre : trois crans à arrêter dans la zone verte, l'alarme monte à chaque raté */
    const zw = Math.max(9, 26 - st.t.diff * 5 + (st.crew.has('tech') ? 8 : 0)), zx = rnd(10, 90 - zw);
    const box = mgOpen(`<h2>${st.t.n}</h2><div class="sub">Cran ${st.step + 1} sur 3 : arrête l'aiguille dans la zone verte.</div>
      <div class="bar"><div class="z" style="left:${zx}%;width:${zw}%"></div><div class="n" id="nd"></div></div>
      <div class="lbl">Alarme</div><div class="meter"><b style="width:${st.alarm}%"></b></div>
      <div class="btns"><button class="b p" id="stop">STOP</button></div>`);
    const nd = box.querySelector('#nd'); let pos = 0, dir = 1; const sp = 1.3 + st.t.diff * .5 + st.step * .4;
    const t = setInterval(() => { pos += dir * sp; if (pos >= 99 || pos <= 0) dir *= -1; nd.style.left = pos + '%'; }, 16);
    box.querySelector('#stop').onclick = () => {
      clearInterval(t); const ok = pos >= zx && pos <= zx + zw;
      if (ok) st.hits++; else st.alarm = clamp(st.alarm + 35 + st.t.diff * 5 - (st.crew.has('gros') ? 10 : 0) + (st.app === 'force' ? 10 : 0));
      st.step++;
      if (st.alarm >= 100 || st.step >= 3) return heistEnd();
      setTimeout(paint, 350);
    };
  };
  const heistEnd = () => mgFinish(() => {
    const p = S.p, T = st.t; fx({ money: -st.paid }); p.crimes++;
    const opened = st.hits >= 2, esc = chance(.55 + (st.crew.has('pilote') ? .25 : 0) - st.alarm / 250 - (st.app === 'force' ? .1 : 0));
    if (!opened && st.alarm >= 100) { heat(25); return arrest(T.y * .5, `L'alarme hurle avant que le coffre cède. La police encercle ${lc1(T.n)}.`, 'tentative de vol à main armée'); }
    if (!esc) { heat(30); return arrest(T.y, `Tu sors avec ${opened ? 'le butin' : 'presque rien'}… et tombes nez à nez avec ${yearNow() < 1800 ? 'la maréchaussée' : 'la police'}.`, 'vol à main armée'); }
    const loot = opened ? Math.round(rnd(T.loot[0], T.loot[1]) * crimeScale() * (st.hits === 3 ? 1.3 : 1) * (st.app === 'force' ? 1.15 : 1)) : Math.round(rnd(500, 3000) * crimeScale());
    fx({ dirty: loot }); heat(opened ? 20 + T.diff * 5 : 10);
    return [opened ? `COUP RÉUSSI : ${lc1(T.n)}, ${fmt(loot)} en liquide. ${st.alarm < 30 ? 'Du travail propre, la police n\'a aucune piste.' : 'La police a des témoins, il va falloir se faire discret.'}` : `Le coffre résiste. Tu repars avec la caisse : ${fmt(loot)}. Pas de quoi pavoiser.`, opened ? 'big' : 'n'];
  }, 'Crime');
  paint();
}

/* ---------- Drague : la conversation ---------- */
const FLIRT_TYPES = { drole: 'aime rire', roman: 'romantique', intello: 'cérébral·e', aventure: 'aventurier·ère' };
const FLIRT_LINES = {
  drole: ['Tu crois au coup de foudre, ou je dois repasser devant toi ?', 'Je ne suis pas photographe, mais je nous vois très bien ensemble.', 'J\'ai perdu mon numéro. Je peux avoir le tien ?'],
  roman: ['Depuis que je t\'ai vu·e, le reste de la salle a disparu.', 'Tu as un sourire qui devrait être interdit.', 'J\'aimerais connaître l\'histoire derrière ce regard.'],
  intello: ['Tu lis quoi en ce moment ? J\'ai l\'impression que tu as plein de choses à dire.', 'On refait le monde autour d\'un verre ?', 'Quel est ton avis sur la question du jour ? Le vrai.'],
  aventure: ['On part où, ce week-end ? Je te suis.', 'Tu as déjà fait un truc complètement fou ?', 'Défie-moi. N\'importe quoi.']
};
function flirtStart() {
  if (lim('flirt', 2)) return ['Ton charme a besoin de recharger ses batteries.', 'x'];
  setTimeout(mgFlirt, 0); return ['', 'q'];
}
function mgFlirt() {
  const p = S.p, g = p.pref === 'B' ? pick(['M', 'F']) : p.pref || (p.gender === 'M' ? 'F' : 'M');
  const x = npc(g, Math.max(18, p.age - 8), p.age + 8), type = pick(Object.keys(FLIRT_TYPES));
  const st = { lv: 40, turn: 0, log: [[0, `Salut. ${pick(['On se connaît ?', 'Tu attends quelqu\'un ?', 'Joli choix de boisson.'])}`]] };
  const REP = { good: ['Haha, pas mal du tout.', 'Ok… tu marques un point.', 'J\'aime bien ta façon de voir les choses.'], mid: ['Mouais.', 'C\'est mignon.', 'Si tu le dis…'], bad: ['Euh… sérieusement ?', 'Tu dis ça à tout le monde, non ?', 'Hmm. Gênant.'] };
  const paint = () => {
    const opts = Object.keys(FLIRT_LINES).sort(() => R() - .5).slice(0, 3).map(k => [k, pick(FLIRT_LINES[k]).replace(/·e\b/g, g === 'F' ? 'e' : '')]);
    st.opts = opts;
    const box = mgOpen(`<h2>${x.first}, ${x.age} ans</h2><div class="sub">${yearNow() >= 2012 ? 'Ça a matché.' : yearNow() >= 1800 ? 'Au bal, un regard croisé.' : 'À la fête du village.'} On dit qu'${g === 'F' ? 'elle' : 'il'} ${FLIRT_TYPES[type].replace('·ère', g === 'F' ? 'ère' : '').replace('·e', g === 'F' ? 'e' : '')}… à toi de deviner.</div>
      <div class="lbl">Intérêt</div><div class="meter"><b style="width:${st.lv}%"></b></div>
      <div class="chat">${st.log.map(([me, t]) => `<div class="bub ${me ? 'me' : 'her'}">${esc(t)}</div>`).join('')}</div>
      ${st.turn < 4 ? `<div class="btns" style="grid-template-columns:1fr">${opts.map(([k, t], i) => `<button class="b" data-o="${i}" style="text-align:left">${esc(t)}</button>`).join('')}</div>` : '<div class="btns"><button class="b p" id="end">Conclure</button></div>'}
      <div class="btns"><button class="b" id="q">Partir</button></div>`);
    const chat = box.querySelector('.chat'); chat.scrollTop = chat.scrollHeight;
    box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      const [k, t] = st.opts[+b.dataset.o]; st.log.push([1, t]);
      const d = (k === type ? rnd(14, 24) : rnd(-14, 6)) + (hid('charm') - 50) / 8 + (p.st.looks - 50) / 12;
      st.lv = clamp(st.lv + d); st.log.push([0, pick(d > 8 ? REP.good : d > -4 ? REP.mid : REP.bad)]); st.turn++;
      if (st.lv <= 5) return end(); paint();
    });
    const e = box.querySelector('#end'); if (e) e.onclick = end;
    box.querySelector('#q').onclick = () => mgFinish(() => ['Tu t\'éclipses avant la fin. Mystérieux·se, ou lâche ? Les deux.', 'n'], 'Amour');
  };
  const end = () => mgFinish(() => {
    if (st.lv >= 70) { const old = partner(); if (old && !old.open) { old.type = 'ex'; old.rel = clamp(old.rel - 40); } addRel({ type: 'lover', gender: x.gender, first: x.first, last: x.last, age: x.age, rel: clamp(st.lv) }); p.lovers++; fx({ happy: 12 }); return [`${x.first} te donne son ${yearNow() >= 1990 ? 'numéro' : 'adresse'} et t'embrasse avant de partir. Une histoire commence.${old ? ` ${old.first} ne va pas apprécier.` : ''}`, 'big']; }
    if (st.lv >= 45) { fx({ happy: 3 }); return [`${x.first} te trouve sympa, sans plus. « On se recroisera peut-être. »`, 'n']; }
    fx({ happy: -6 }); return [`Râteau. ${x.first} ${pick(['part rejoindre ses amis en riant.', 'te souhaite « bonne continuation ».', 'fait semblant de recevoir un appel urgent.'])}`, 'b'];
  }, 'Amour');
  paint();
}
