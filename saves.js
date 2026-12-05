/* ===== GALÈRE v3 — sauvegardes : compte Claude (privé par joueur) + secours sur l'appareil ===== */
const SLOTS = 5, LEGACY_KEY = 'galere-v1', LAST_KEY = 'galere-last';
const ENC = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
const sizeOf = st => ENC ? ENC.encode(typeof st === 'string' ? st : JSON.stringify(st)).length : Math.round(JSON.stringify(st).length * 1.3);
function compactLog(s, max) {
  const L = s.log, keep = 12, big = () => sizeOf(JSON.stringify(s)) > max;
  const pass = f => { for (let i = 0; i < L.length - keep; i++) L[i].l = L[i].l.filter(f); };
  pass(x => x[1] !== 'n');
  if (big()) pass(x => x[1] === 'big' || x[1] === 'death');
  if (big()) for (let i = 0; i < L.length - keep; i++) L[i].l = L[i].l.slice(0, 1);
  if (big()) { s.log = L.slice(-keep); s.log[0].l.unshift(['Les souvenirs plus anciens se sont effacés. La mémoire, ça part.', 'n', '']); }
}
const Saves = {
  mode: 'pending', db: null, uid: null, cur: null, cloud: {}, last: null,
  dirty: false, busy: false, again: false, timer: 0, err: null, lastOk: 0, onStatus: null, warned: false,
  key: i => 'galere-slot-' + i,
  docPath(i) { return `data/users/${this.uid}/slot${i}`; },
  lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  lsDel(k) { try { localStorage.removeItem(k); } catch (e) { } },
  local(i) { const t = this.lsGet(this.key(i)); if (!t) return null; try { const r = JSON.parse(t); return r && r.state ? r : null; } catch (e) { return null; } },
  entry(i) {
    const a = this.local(i), b = this.cloud[i];
    if (a && b) return (a.savedAt || 0) >= (b.savedAt || 0) ? a : b;
    return a || b || null;
  },
  list() { return Array.from({ length: SLOTS }, (_, i) => this.entry(i)); },
  newest() { let best = null, bi = null; this.list().forEach((e, i) => { if (e && (!best || e.savedAt > best.savedAt)) { best = e; bi = i; } }); return bi; },
  firstFree() { const L = this.list(); const i = L.findIndex(e => !e); return i < 0 ? null : i; },
  status() {
    if (this.mode === 'pending') return { cls: '', ic: 'clock', t: 'Connexion à tes sauvegardes…' };
    if (this.mode === 'cloud') return this.err ? { cls: 'bad', ic: 'cloud', t: 'Sauvegarde en ligne en échec, copie gardée sur cet appareil' } : { cls: 'good', ic: 'cloud', t: 'Sauvegardé dans ton compte Claude' };
    return { cls: 'warn', ic: 'device', t: 'Sauvegarde sur cet appareil uniquement' };
  },
  async init() {
    let db = null, user = null;
    try {
      const c = window.claude;
      if (c && typeof c.use === 'function') {
        const both = Promise.all([c.use('db'), c.use('user')]);
        [db, user] = await Promise.race([both, new Promise(r => setTimeout(() => r([null, null]), 7000))]);
      }
      const uid = user ? await user.id() : null;
      if (db && uid) {
        this.db = db; this.uid = uid;
        const snap = await db.collection('data/users/' + uid).get();
        snap.docs.forEach(d => { const m = /^slot(\d)$/.exec(d.id), v = d.data(); if (m && v && v.state) this.cloud[+m[1]] = v; });
        this.mode = 'cloud';
      } else this.mode = 'local';
    } catch (e) { this.mode = 'local'; }
    this.importLegacy();
    if (this.mode === 'cloud') this.pushLocalOnly();
    if (this.cur != null && this.mode === 'cloud' && S) this.persist();
    this.ping();
  },
  ping() { try { this.onStatus && this.onStatus(); } catch (e) { } },
  importLegacy() {
    const t = this.lsGet(LEGACY_KEY); if (!t || this.lsGet('galere-imported')) return;
    try {
      const s = migrate(JSON.parse(t)); if (!s) return;
      const i = this.firstFree(); if (i == null) return;
      const keep = S; S = s; const rec = this.record(); S = keep;
      this.lsSet(this.key(i), JSON.stringify(rec)); this.lsSet('galere-imported', '1');
      if (this.mode === 'cloud') this.write(i, rec);
    } catch (e) { }
  },
  async pushLocalOnly() {
    for (let i = 0; i < SLOTS; i++) {
      const a = this.local(i), b = this.cloud[i];
      if (a && (!b || a.savedAt > b.savedAt) && i !== this.cur) await this.write(i, a);
    }
  },
  record() {
    let st = JSON.stringify(S);
    if (sizeOf(st) > 150000) { compactLog(S, 190000); st = JSON.stringify(S); }
    const p = S.p;
    return { v: 2, savedAt: Date.now(), state: st, meta: { first: p.first, last: p.last, gender: p.gender, age: p.age, country: p.country, city: p.city, gen: p.gen,
      dead: !!S.dead, ribbon: S.dead ? S.dead.ribbon : '', money: p.money, happy: p.st.happy, look: p.look, role: typeof status === 'function' ? status() : '', step: S.cfg.step, year: S.date.y, era: eraOf(S.date.y).n, god: !!p.god } };
  },
  persist() {
    if (this.cur == null || !S) return;
    this.last = this.record();
    this.lsSet(this.key(this.cur), JSON.stringify(this.last)); this.lsSet(LAST_KEY, String(this.cur));
    if (this.mode === 'cloud') { this.dirty = true; clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 1200); }
  },
  async write(i, rec) {
    try { await this.db.doc(this.docPath(i)).set(rec); this.cloud[i] = rec; this.err = null; this.lastOk = Date.now(); return true; }
    catch (e) {
      const code = e && e.code;
      if (code === 'unavailable' && !rec._retry) { rec._retry = 1; await new Promise(r => setTimeout(r, 1500 + R() * 1500)); delete rec._retry; return this.write(i, rec); }
      this.err = code || 'unavailable';
      if (['invalid_argument', 'revoked', 'not_granted', 'capability_disabled', 'capability_removed'].includes(code)) this.mode = 'local';
      if (!this.warned && typeof toast === 'function') { this.warned = true; toast(code === 'quota_exceeded' ? 'Ton espace de sauvegarde en ligne est plein. Supprime une vie pour libérer de la place.' : 'La sauvegarde en ligne n\'a pas marché. Ta partie reste gardée sur cet appareil.'); }
      return false;
    }
  },
  async flush() {
    if (this.mode !== 'cloud' || !this.dirty || this.cur == null) return true;
    if (this.busy) { this.again = true; return false; }
    this.busy = true; this.dirty = false;
    const ok = await this.write(this.cur, this.last);
    this.busy = false; this.ping();
    if (this.again || this.dirty) { this.again = false; this.dirty = true; clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 1200); }
    return ok;
  },
  async flushNow() {
    clearTimeout(this.timer);
    if (S && this.cur != null) { this.last = this.record(); this.lsSet(this.key(this.cur), JSON.stringify(this.last)); this.dirty = true; }
    if (this.mode !== 'cloud') return this.mode === 'local';
    let n = 0; while (this.busy && n++ < 40) await new Promise(r => setTimeout(r, 100));
    return this.flush();
  },
  load(i) {
    const e = this.entry(i); if (!e) return false;
    try { const s = migrate(JSON.parse(e.state)); if (!s) return false; S = s; this.cur = i; this.lsSet(LAST_KEY, String(i)); return true; } catch (er) { return false; }
  },
  async remove(i) {
    this.lsDel(this.key(i)); delete this.cloud[i];
    if (this.cur === i) { this.cur = null; this.dirty = false; clearTimeout(this.timer); }
    if (this.mode === 'cloud') { try { await this.db.doc(this.docPath(i)).delete(); } catch (e) { } }
  },
  async copy(from, to) {
    const e = this.entry(from); if (!e) return false;
    const rec = Object.assign({}, e, { savedAt: Date.now() });
    this.lsSet(this.key(to), JSON.stringify(rec));
    if (this.mode === 'cloud') await this.write(to, rec);
    return true;
  }
};
