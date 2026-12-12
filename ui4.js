/* ===== GALÈRE v3 — écran des sauvegardes ===== */
Object.assign(ICONS, {
  save: '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
  cloud: 'M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z',
  device: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  trash: 'M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6',
  more: DOT(5, 12, 1.8) + DOT(12, 12, 1.8) + DOT(19, 12, 1.8),
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  plus: 'M12 5v14M5 12h14'
});
function timeAgo(t) {
  if (!t) return '';
  const s = (Date.now() - t) / 1000;
  if (s < 60) return 'à l\'instant';
  if (s < 3600) return `il y a ${Math.round(s / 60)} min`;
  if (s < 86400) return `il y a ${Math.round(s / 3600)} h`;
  if (s < 172800) return 'hier';
  const d = new Date(t); return `le ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}
function saveCard() {
  const st = Saves.status();
  return `<div class="savestat ${st.cls}">${ic(st.ic)}<span>${esc(st.t)}${Saves.mode === 'cloud' && Saves.lastOk && !Saves.err ? ` · ${timeAgo(Saves.lastOk)}` : ''}</span></div>`;
}
function enterGame() {
  UI.screen = null; $('screenHost').innerHTML = ''; renderAll();
  if (S.dead) { showDeath(); return; }
  flow();
  if (UI.seen !== VERSION && !UI.modal) { UI.seen = VERSION; openSheet(viewPatch); }
}
async function playSlot(i) {
  if (Saves.cur != null && Saves.cur !== i) await Saves.flushNow();
  if (!Saves.load(i)) { toast('Cette sauvegarde est illisible. Désolé, elle est perdue.'); return; }
  enterGame();
}
function slotHtml(e, i, pending) {
  if (!e) return `<button class="slot empty" data-new="${i}"${pending ? ' disabled' : ''}><span class="plus">${ic('plus')}</span><span class="tx"><small>Emplacement ${i + 1}</small><b>Libre</b><span>Commencer une nouvelle vie</span></span></button>`;
  const m = e.meta || {}, yr = m.year != null ? m.year : 2026, K = placeInfo(m.country || 'FR', yr);
  const x = { gender: m.gender || 'M', first: m.first || '?', last: m.last || '', age: m.age || 0, look: m.look };
  const line = m.dead ? `${m.gender === 'F' ? 'Décédée' : 'Décédé'} à ${ans(m.age)}${m.ribbon ? ' · ' + m.ribbon : ''}` : `${ans(m.age)} · ${(m.role || '').split(' · ')[0]}`;
  return `<div class="slot${i === Saves.cur ? ' cur' : ''}"><button class="slot-main" data-play="${i}"${pending ? ' disabled' : ''} aria-label="Jouer la vie de ${esc(x.first)}">
    <span class="pf">${avatar(x, { mood: m.dead ? 50 : m.happy, dead: !!m.dead })}</span>
    <span class="tx"><small>Emplacement ${i + 1}${m.gen > 1 ? ` · génération ${m.gen}` : ''}</small><b>${esc(x.first + ' ' + x.last)}</b><span>${esc(line)}</span><span class="when">${K.f} ${esc(m.city || '')} · ${esc(yearLabel(yr))}${m.god ? ' · mode Dieu' : ''} · sauvé ${timeAgo(e.savedAt)}</span></span></button>
    <button class="icobtn" data-more="${i}" aria-label="Options de l'emplacement ${i + 1}"${pending ? ' disabled' : ''}>${ic('more')}</button></div>`;
}
function showSlots() {
  closeSheet(); closeModal(); UI.screen = 'slots';
  const L = Saves.list(), pending = Saves.mode === 'pending', ni = Saves.newest();
  const cont = ni != null ? L[ni] : null, used = L.filter(Boolean).length;
  const foot = Saves.mode === 'cloud' ? 'Tes vies sont gardées dans ton compte Claude et restent privées : même si tu partages le jeu, personne d\'autre ne les voit. Une copie reste aussi sur cet appareil.'
    : Saves.mode === 'local' ? 'La sauvegarde en ligne n\'est pas disponible ici (pas connecté·e, ou lien en lecture seule) : tes vies restent dans ce navigateur, sur cet appareil.' : 'Récupération de tes sauvegardes…';
  $('screenHost').innerHTML = `<div class="screen"><div class="in">
    <h1 class="logo">GALÈRE</h1><p class="tagline">Simulateur de vie. Ça va mal se passer.</p>
    <button class="vtag${UI.seen !== VERSION ? ' new' : ''}" id="news">${ic('spark')}${UI.seen !== VERSION ? 'Nouveau : ' : ''}Notes de version · v${VERSION}</button>
    ${saveCard()}
    ${cont ? `<button class="cta" id="cont"${pending ? ' disabled' : ''}>${cont.meta.dead ? 'Revoir' : 'Continuer'} · ${esc(cont.meta.first + ' ' + cont.meta.last)}</button>` : ''}
    <div><div class="sec">Mes vies · ${used}/${SLOTS}</div><div class="slots">${L.map((e, i) => slotHtml(e, i, pending)).join('')}</div></div>
    <p class="fine">${foot}</p></div></div>`;
  if ($('cont')) $('cont').onclick = () => playSlot(ni);
  $('news').onclick = () => { UI.seen = VERSION; showPatchScreen(); };
  $('screenHost').querySelectorAll('[data-play]').forEach(b => b.onclick = () => playSlot(+b.dataset.play));
  $('screenHost').querySelectorAll('[data-new]').forEach(b => b.onclick = () => { draft = null; showStart(+b.dataset.new); });
  $('screenHost').querySelectorAll('[data-more]').forEach(b => b.onclick = () => slotMore(+b.dataset.more));
}
function slotMore(i) {
  const e = Saves.entry(i); if (!e) return;
  const m = e.meta || {}, others = Saves.list().map((x, j) => [x, j]).filter(([, j]) => j !== i);
  const dead = m.dead ? (m.gender === 'F' ? ', décédée' : ', décédé') : '';
  modal(`<div class="kicker">${ic('save')}Emplacement ${i + 1}</div><p>${esc(m.first + ' ' + m.last)}, ${ans(m.age)}${dead}. Sauvé ${timeAgo(e.savedAt)}.</p>
    <div class="choices"><button class="choice" id="mPlay">${m.dead ? 'Revoir cette vie' : 'Jouer cette vie'}</button></div>
    <div class="sec">Dupliquer vers</div>
    <div class="choices">${others.map(([x, j]) => `<button class="choice" data-copy="${j}">${ic('copy')} Emplacement ${j + 1}${x ? ` · remplace ${esc(x.meta.first)}` : ' · libre'}</button>`).join('')}</div>
    <div class="choices" style="margin-top:16px"><button class="cta ghost danger" id="mDel">Supprimer cette vie</button><button class="cta ghost" id="mClose">Fermer</button></div>`);
  $('mPlay').onclick = () => { closeModal(); playSlot(i); };
  $('mClose').onclick = () => { closeModal(); };
  $('modalHost').querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
    const j = +b.dataset.copy, tgt = Saves.entry(j);
    const go = async () => { if (Saves.cur != null) await Saves.flushNow(); await Saves.copy(i, j); closeModal(); showSlots(); toast(`Vie copiée dans l'emplacement ${j + 1}.`); };
    if (tgt) confirmBox(`L'emplacement ${j + 1} contient déjà la vie de ${tgt.meta.first}. La remplacer par une copie de ${m.first} ?`, 'Remplacer', go); else go();
  });
  $('mDel').onclick = () => confirmBox(`Supprimer pour de bon la vie de ${m.first} ${m.last} ? Impossible de revenir en arrière.`, 'Supprimer', async () => {
    const wasCur = Saves.cur === i; await Saves.remove(i); if (wasCur) S = null; showSlots(); toast('Vie supprimée.');
  });
}
