// Shared helpers: random numbers, dates, escaping, storage.
(function (G) {
  function hash(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  }
  function rng(seed) {
    let a = typeof seed === 'number' ? seed : hash(String(seed));
    const r = function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    r.pick = (arr) => arr[Math.floor(r() * arr.length)];
    r.shuffle = (arr) => {
      const a2 = arr.slice();
      for (let i = a2.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a2[i], a2[j]] = [a2[j], a2[i]]; }
      return a2;
    };
    r.sample = (arr, n) => r.shuffle(arr).slice(0, n);
    return r;
  }
  const pad = (n) => String(n).padStart(2, '0');
  function dk(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDk(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
  function addDays(s, n) { const d = parseDk(s); d.setDate(d.getDate() + n); return dk(d); }
  function isWeekend(s) { const w = parseDk(s).getDay(); return w === 0 || w === 6; }
  function weekday(s) { return parseDk(s).getDay(); }
  // Day number used to rotate through question banks (school days only grow it).
  function dayIndex(s) { return Math.floor(parseDk(s).getTime() / 86400000); }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[^a-z0-9'$.:\s-]/g, ' ').replace(/\s+/g, ' ').trim().replace(/[.]+$/, '');
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const clone = (o) => JSON.parse(JSON.stringify(o));

  // Storage: the artifact database when available, otherwise this browser.
  const Store = {
    db: null,
    mode: 'local',
    chains: {},
    timers: {},
    pending: {},
    // Firebase: one family account; every document lives under families/<uid>/.
    fs: null, auth: null, uid: null,
    fbPath(path) { return 'families/' + this.uid + '/' + path; },
    initFirebase() {
      const cfg = G.FIREBASE_CONFIG;
      if (!cfg || !G.firebase || !cfg.apiKey || /PASTE/.test(cfg.apiKey)) return false;
      if (!G.firebase.apps.length) G.firebase.initializeApp(cfg);
      this.auth = G.firebase.auth();
      this.fs = G.firebase.firestore();
      this.mode = 'firebase';
      return true;
    },
    currentUser() {
      return new Promise((res) => { const off = this.auth.onAuthStateChanged((u) => { off(); this.uid = u ? u.uid : null; res(u); }); });
    },
    async init(timeoutMs) {
      if (G.FIREBASE_CONFIG) return this.initFirebase() ? 'firebase' : 'needs-setup';
      try {
        if (G.claude && G.claude.use) {
          const db = await Promise.race([G.claude.use('db'), sleep(timeoutMs || 12000).then(() => null)]);
          if (db) {
            // Visitors who can read but not save (or have no account) keep their progress on this device.
            let canWrite = null;
            try {
              const user = await Promise.race([G.claude.use('user'), sleep(5000).then(() => null)]);
              if (user && user.can) canWrite = await Promise.race([user.can('data.write'), sleep(5000).then(() => null)]);
            } catch (e) { }
            if (canWrite !== false) { this.db = db; this.mode = 'cloud'; }
          }
        }
      } catch (e) { /* stay local */ }
      return this.mode;
    },
    lsKey(path) { return 'p23city:' + path; },
    async get(path) {
      if (this.fs) { const snap = await this.fs.doc(this.fbPath(path)).get(); return snap.exists ? snap.data() : null; }
      if (this.db) {
        for (let tries = 0; tries < 2; tries++) {
          try {
            const s = await this.db.doc(path).get();
            return s.exists ? clone(s.data()) : null;
          } catch (e) {
            if (e && e.code === 'unavailable' && tries === 0) { await sleep(400 + Math.random() * 600); continue; }
            throw e;
          }
        }
      }
      try { const v = localStorage.getItem(this.lsKey(path)); return v ? JSON.parse(v) : null; } catch (e) { return null; }
    },
    async list(coll) {
      if (this.fs) { const q = await this.fs.collection(this.fbPath(coll)).get(); return q.docs.map((d) => Object.assign({ _id: d.id }, d.data())); }
      if (this.db) {
        const s = await this.db.collection(coll).get();
        return s.docs.filter((d) => d.exists).map((d) => Object.assign({ _id: d.id }, clone(d.data())));
      }
      const out = [];
      try {
        const pre = this.lsKey(coll + '/');
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k.startsWith(pre) && !k.slice(pre.length).includes('/')) out.push(Object.assign({ _id: k.slice(pre.length) }, JSON.parse(localStorage.getItem(k))));
        }
      } catch (e) { }
      return out;
    },
    // Coalesce rapid saves; one write at a time per document.
    save(path, data, delay) {
      this.pending[path] = clone(data);
      clearTimeout(this.timers[path]);
      this.timers[path] = setTimeout(() => this.flush(path), delay == null ? 500 : delay);
    },
    flush(path) {
      const data = this.pending[path];
      if (!data) return this.chains[path] || Promise.resolve();
      delete this.pending[path];
      const prev = this.chains[path] || Promise.resolve();
      const next = prev.then(async () => {
        if (this.fs) {
          try { await this.fs.doc(this.fbPath(path)).set(data); }
          catch (e) { G.dispatchEvent(new CustomEvent('store-error', { detail: e })); }
          return;
        }
        if (this.db) {
          try { await this.db.doc(path).set(data); }
          catch (e) {
            if (e && e.code === 'unavailable') { await sleep(800); await this.db.doc(path).set(data); }
            else if (e && (e.code === 'invalid_argument' || e.code === 'revoked' || e.code === 'not_granted')) {
              // No permission to save in the cloud: switch to this device for the rest of the visit.
              this.db = null; this.mode = 'local';
              try { localStorage.setItem(this.lsKey(path), JSON.stringify(data)); } catch (e2) { }
              G.dispatchEvent(new CustomEvent('store-local'));
            }
            else { G.dispatchEvent(new CustomEvent('store-error', { detail: e })); }
          }
        } else {
          try { localStorage.setItem(this.lsKey(path), JSON.stringify(data)); } catch (e) { }
        }
      }).catch((e) => G.dispatchEvent(new CustomEvent('store-error', { detail: e })));
      this.chains[path] = next;
      return next;
    },
    flushAll() { return Promise.all(Object.keys(this.pending).map((p) => this.flush(p))); },
    async remove(path) {
      if (this.fs) { try { await this.fs.doc(this.fbPath(path)).delete(); } catch (e) { } return; }
      if (this.db) { try { await this.db.doc(path).delete(); } catch (e) { } }
      try { localStorage.removeItem(this.lsKey(path)); } catch (e) { }
    },
  };

  G.U = { hash, rng, dk, parseDk, addDays, isWeekend, weekday, dayIndex, esc, norm, sleep, clone, Store };
})(typeof window !== 'undefined' ? window : globalThis);
