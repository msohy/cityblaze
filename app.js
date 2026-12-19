// City Blaze: screens, saving, points, streaks and the parent area.
{
  const { esc, dk, addDays, isWeekend, weekday, Store, rng } = U;
  const $app = document.getElementById('app');
  const COLORS = ['#ff5d5d', '#ff9f1a', '#2fae5b', '#3d7fd9', '#b57bff', '#ff6b9a', '#1fb5a8', '#8a5a2b'];
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const DEFAULT_SETTINGS = { parentPin: '', goalEnglish: 2, boxEvery: 5, useClaude: true, arcadeDaily: 3, freezeCost: 150 };

  const S = { settings: null, kids: [], kid: null, day: null, view: 'login', arg: null, exitHooks: [], cityTool: { mode: 'look', item: null, cat: 'homes' } };
  const today = () => dk();

  // ---------- icons ----------
  const coinSvg = (s) => `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffc93c" stroke="#b98900" stroke-width="2"/><text x="12" y="16.5" font-size="12" font-weight="800" text-anchor="middle" fill="#8a6400" font-family="Fredoka,sans-serif">P</text></svg>`;
  const flameSvg = (s, on) => `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z" fill="${on === false ? '#9aa4b2' : '#ff7a1a'}" stroke="#b34700" stroke-width="1.2"/><path d="M12 13c1 1 3 2 3 4a3 3 0 0 1-6 0c0-1 1-2 1-3 1 1 2 0 2-1z" fill="#ffd23f"/></svg>`;
  const iceSvg = (s) => `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="#bfe9ff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>`;
  const giftSvg = (s, cls) => `<svg class="${cls || ''}" width="${s || 20}" height="${s || 20}" viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="26" width="48" height="32" rx="4" fill="#b57bff" stroke="#2c3e63" stroke-width="2.5"/><rect x="4" y="16" width="56" height="12" rx="3" fill="#cfa6ff" stroke="#2c3e63" stroke-width="2.5"/><rect x="28" y="16" width="8" height="42" fill="#ffd23f" stroke="#2c3e63" stroke-width="2"/><path d="M32 16c-6-12-18-8-12-2 3 2 8 2 12 2zm0 0c6-12 18-8 12-2-3 2-8 2-12 2z" fill="#ffd23f" stroke="#2c3e63" stroke-width="2"/><text x="32" y="50" font-size="16" font-weight="800" text-anchor="middle" fill="#fff" font-family="Fredoka">?</text></svg>`;
  const avatar = (k, s) => `<span class="avatar" style="background:${esc(k.color || COLORS[0])};${s ? `width:${s}px;height:${s}px;font-size:${s / 2.3}px` : ''}">${esc((k.name || '?').trim().charAt(0).toUpperCase())}</span>`;

  function pop(text) { const d = document.createElement('div'); d.className = 'pop'; d.textContent = text; document.body.appendChild(d); setTimeout(() => d.remove(), 1100); }
  function rich(s) { return esc(s).replace(/\[\[(.+?)\]\]/g, '<u class="err">$1</u>'); }

  // ---------- data ----------
  function newKid(name, level, color, pin) {
    return { name, level, color, pin: pin || '', challenge: 2, coins: 50, earned: 0, city: City.newCity(), inventory: {}, boxes: 0, freezes: 1, doneDays: [], frozenDays: [], usedFreezeDays: [], boxMilestones: [], lastSeen: today(), plan: {}, arcade: { date: '', counts: {} }, created: today(), history: {} };
  }
  function fixKid(k) {
    const base = newKid(k.name || 'Friend', k.level || 'P2', k.color || COLORS[0]);
    for (const key of Object.keys(base)) if (k[key] === undefined) k[key] = base[key];
    k.level = 'P2';
    if (k.plan) for (const w of Object.keys(k.plan)) if (Array.isArray(k.plan[w])) k.plan[w] = k.plan[w].filter((t) => t !== 'mul3');
    if (!k.city || !Array.isArray(k.city.tiles)) k.city = City.newCity();
    if (City.migrate) {
      for (const id of City.migrate(k.city)) { const it = City.BY[id]; if (!it) continue; if (it.cat === 'special') { k.inventory = k.inventory || {}; k.inventory[id] = (k.inventory[id] || 0) + 1; } else k.coins += it.cost; }
    }
    return k;
  }
  const kidPath = (id) => 'kids/' + id;
  const dayPath = (id, d) => 'kids/' + id + '/days/' + d;
  function saveKid() { if (S.kid && !S.kid.__sandbox) Store.save(kidPath(S.kid._id), stripId(S.kid)); }
  function saveDay() { if (S.kid && S.day) Store.save(dayPath(S.kid._id, S.day._date), stripId(S.day, '_date')); }
  function saveSettings() { Store.save('family/settings', S.settings, 200); }
  function stripId(o, extra) { const c = Object.assign({}, o); delete c._id; if (extra) delete c[extra]; return c; }

  // ---------- streaks ----------
  const isDone = (k, d) => k.doneDays.includes(d);
  const isFrozen = (k, d) => k.frozenDays.includes(d) || k.usedFreezeDays.includes(d);
  function streak(k, upTo) {
    let d = upTo || today(), s = 0;
    if (!isDone(k, d)) d = addDays(d, -1); // today still to play
    for (let i = 0; i < 800; i++, d = addDays(d, -1)) {
      if (d < (k.created || '2000-01-01') && !isDone(k, d)) break;
      if (isWeekend(d)) continue;
      if (isDone(k, d)) s++;
      else if (isFrozen(k, d)) continue;
      else break;
    }
    return s;
  }
  // Use streak freezes for school days that were missed since the last visit.
  function reconcile(k) {
    const t = today(), used = [];
    let d = addDays(k.lastSeen || t, 1);
    if (d < addDays(t, -60)) d = addDays(t, -60);
    for (; d < t; d = addDays(d, 1)) {
      if (isWeekend(d) || isDone(k, d) || isFrozen(k, d)) continue;
      if (k.freezes > 0 && streak(k, addDays(d, -1)) > 0) { k.freezes--; k.usedFreezeDays.push(d); used.push(d); }
    }
    k.lastSeen = t;
    k.doneDays = k.doneDays.slice(-500); k.usedFreezeDays = k.usedFreezeDays.slice(-200); k.boxMilestones = k.boxMilestones.slice(-100);
    return used;
  }

  const chM = (k) => k.chMath || k.challenge || 2, chE = (k) => k.chEng || k.challenge || 2;
  // ---------- day set ----------
  async function loadDay(k) {
    const d = today();
    let day = null;
    try { day = await Store.get(dayPath(k._id, d)); } catch (e) { }
    day = day || { eng: {}, math: null, points: 0 };
    day._date = d;
    if (!day.math) {
      const topics = MathQ.topicsFor(k.plan, k.level, d);
      const set = MathQ.dailySet(k._id + '|' + d, k.level, topics, chM(k));
      day.math = { topics, parts: { mcq: { qs: set.mcq, st: [] }, short: { qs: set.short, st: [] }, word: { qs: set.word, st: [] } } };
    }
    for (const c of English.COMPONENTS) if (!day.eng[c.id]) { const sec = English.builtinSection(c.id, k._id, d, chE(k)); day.eng[c.id] = Object.assign(sec, { st: [] }); }
    S.day = day;
    saveDay();
  }
  const secDone = (sec) => sec.questions ? sec.questions.every((_, i) => qDone(sec.st[i])) : sec.qs.every((_, i) => qDone(sec.st[i]));
  const qDone = (st) => !!st && (st.ok || st.t >= 2);
  const countDone = (sec) => (sec.questions || sec.qs).filter((_, i) => qDone(sec.st[i])).length;
  function engProgress() { const secs = English.COMPONENTS.map((c) => S.day.eng[c.id]); return { done: secs.filter(secDone).length, total: secs.length }; }
  function mathProgress() { const p = S.day.math.parts; const n = ['mcq', 'short', 'word'].reduce((s, k) => s + countDone(p[k]), 0); return { done: n, total: 13 }; }
  function goalMet() { return mathProgress().done >= 13 && engProgress().done >= Math.min(English.COMPONENTS.length, S.settings.goalEnglish); }

  let freshTried = false;
  async function tryFreshEnglish() {
    if (freshTried || !S.settings.useClaude || S.day.aiTried) return;
    freshTried = true;
    S.day.aiTried = true; saveDay();
    const note = document.getElementById('freshnote');
    if (note) note.textContent = 'Getting fresh questions from Claude…';
    try {
      const json = await English.generateWithClaude(S.kid.level, S.day._date, '', chE(S.kid));
      if (!json) throw new Error('none');
      const fresh = English.fromClaude(json, S.kid._id, S.day._date);
      let n = 0;
      for (const id of Object.keys(fresh)) {
        const cur = S.day.eng[id];
        if (cur && cur.st.length === 0) { S.day.eng[id] = Object.assign(fresh[id], { st: [] }); n++; }
      }
      saveDay();
      if (S.view === 'english') render();
      const n2 = document.getElementById('freshnote'); if (n2) n2.textContent = n ? `${n} parts have brand-new questions from Claude today.` : '';
    } catch (e) {
      const n2 = document.getElementById('freshnote'); if (n2) n2.textContent = '';
    }
  }

  // ---------- points ----------
  function award(pts) {
    S.kid.coins += pts; S.kid.earned += pts; S.day.points = (S.day.points || 0) + pts;
    S.kid.history[S.day._date] = S.day.points;
    const keys = Object.keys(S.kid.history).sort(); while (keys.length > 60) delete S.kid.history[keys.shift()];
    pop('+' + pts);
  }
  function checkGoal() {
    const d = S.day._date;
    if (goalMet() && !isDone(S.kid, d)) {
      S.kid.doneDays.push(d);
      S.kid.coins += 20; S.kid.earned += 20;
      const s = streak(S.kid);
      let gotBox = false;
      if (!isWeekend(d) && s > 0 && s % S.settings.boxEvery === 0 && !S.kid.boxMilestones.includes(d)) { S.kid.boxes++; S.kid.boxMilestones.push(d); gotBox = true; }
      saveKid();
      showModal(`<h2>Daily goal done!</h2><p>${flameSvg(28)} Streak: <b>${s} school day${s === 1 ? '' : 's'}</b></p><p>Bonus: <b>+20 points</b></p>${gotBox ? `<div class="giftbox">${giftSvg(160)}</div><p><b>You earned a mystery box!</b></p>` : `<p class="hint">${isWeekend(d) ? 'Weekend practice adds points but does not change your streak.' : `Every ${S.settings.boxEvery} school days in a row earns a mystery box.`}</p>`}<button class="btn" data-close>Yay!</button>`);
    }
  }

  // ---------- modal ----------
  function showModal(html, onReady) {
    closeModal();
    const m = document.createElement('div'); m.className = 'modal'; m.id = 'modal';
    m.innerHTML = `<div class="card" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(m);
    m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) { closeModal(); render(); } });
    if (onReady) onReady(m);
  }
  function closeModal() { const m = document.getElementById('modal'); if (m) m.remove(); }

  function pinModal(title, onOk, opts) {
    opts = opts || {};
    let v = '';
    showModal(`<h2>${esc(title)}</h2>${opts.sub ? `<p class="hint">${esc(opts.sub)}</p>` : ''}<div class="pinshow" id="pinshow">&nbsp;</div><p class="msg" id="pinmsg"></p><div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-k="${n}">${n}</button>`).join('')}<button data-k="c">⌫</button><button data-k="0">0</button><button data-k="x" aria-label="Cancel">✕</button></div>`, (m) => {
      const show = () => (m.querySelector('#pinshow').innerHTML = v ? '•'.repeat(v.length) : '&nbsp;');
      m.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
        const k = b.dataset.k;
        if (k === 'x') { closeModal(); return; }
        if (k === 'c') v = v.slice(0, -1); else if (v.length < 4) v += k;
        show();
        if (v.length === 4) {
          if (onOk(v) === false) { m.querySelector('#pinmsg').textContent = 'That PIN is not right. Try again.'; v = ''; setTimeout(show, 150); }
        }
      }));
    });
  }

  // ---------- navigation ----------
  function go(view, arg) {
    if (S.cityTool && S.cityTool.moving && view !== 'city') putBack();
    if (S.kid && S.kid.__sandbox && view !== 'city') { const p = S.sandboxPrev || {}; S.kid = p.kid || null; S.day = p.day || null; S.sandboxPrev = null; if (view !== 'parent') view = 'parent'; }
    S.exitHooks.forEach((f) => { try { f(); } catch (e) { } }); S.exitHooks = [];
    S.view = view; S.arg = arg; render(); window.scrollTo(0, 0);
    try { sessionStorage.setItem('p23view', JSON.stringify({ view, arg, kid: S.kid && S.kid._id })); } catch (e) { }
  }

  function topBar() {
    const k = S.kid, s = streak(k);
    return `<header class="top"><div class="wrap">
      <button class="brand" data-go="home">${cityLogo()} City Blaze</button><span class="spacer"></span>
      <span class="pill" title="Points">${coinSvg()} ${k.__sandbox ? 'Free' : k.coins}</span>
      <span class="pill" title="Streak">${flameSvg(20, s > 0)} ${s}</span>
      <span class="pill" title="Streak freezes">${iceSvg()} ${k.freezes}</span>
      <button class="pill" data-go="boxes" title="Mystery boxes">${giftSvg(22)} ${k.boxes}</button>
      <button class="pill" data-act="logout" title="${Store.mode === 'firebase' ? 'Log out' : 'Switch player'}">${avatar(k, 30)} ${esc(k.name)}${Store.mode === 'firebase' ? ' · Log out' : ''}</button>
    </div></header>${Store.mode === 'local' ? '<div class="banner">Progress is saved on this device. Use the backup code in the parent area to move to another device.</div>' : ''}`;
  }
  const cityLogo = () => `<svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="26" width="18" height="32" fill="#ffd23f" stroke="#1d2b4f" stroke-width="3"/><rect x="26" y="10" width="16" height="48" fill="#fff" stroke="#1d2b4f" stroke-width="3"/><rect x="44" y="30" width="14" height="28" fill="#ff5d5d" stroke="#1d2b4f" stroke-width="3"/></svg>`;

  // ---------- screens ----------
  const screens = {};

  screens.login = () => {
    const demo = { w: 14, h: 4, tiles: [
      '', 'tree', 'house', 'cottage', 'tree', 'flat', 'condo', 'flat', 'tree', 'ferris', 'tree', 'library', 'house', 'tree',
      'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road', 'road',
      'park', 'cafe', 'bakery', 'school', 'flowers', 'police', 'fire', 'hospital', 'pond', 'playground', 'icecream', 'minimart', 'fountain', 'tree',
      'tree', 'flowers', 'tree', 'pool', 'tree', 'coaster', 'stadium', 'carousel', 'tree', 'zoo', 'tree', 'museum', 'flowers', 'tree'] };
    const kids = S.kids.slice().sort((a, b) => (a.created || '').localeCompare(b.created || ''));
    return `<div class="login"><h1>City Blaze</h1><p class="sub">Learn every day. Earn points. Build your own city.</p>
      <div class="city">${City.citySvg(demo)}</div>
      <div class="profiles">${kids.map((k) => `<button class="prof" data-kid="${esc(k._id)}">${avatar(k)}<b>${esc(k.name)}</b><small>${esc(k.level === 'P3' ? 'Primary 3' : 'Primary 2')} · ${flameSvg(14, true)} ${streak(fixKid(k))}</small></button>`).join('')}
      <button class="prof add" data-act="addkid"><span class="avatar" style="background:rgba(255,255,255,.3)">+</span><b>Add a child</b></button></div>
      <button class="parentlink" data-act="parent">Parent area</button>
      ${Store.mode === 'local' ? '<p class="sub" style="font-size:14px">Saving in this browser only.</p>' : ''}</div>`;
  };

  screens.home = () => {
    const k = S.kid, e = engProgress(), m = mathProgress(), st = City.stats(k.city), s = streak(k);
    const t = today(), mon = addDays(t, -((weekday(t) + 6) % 7));
    const week = Array.from({ length: 7 }, (_, i) => addDays(mon, i));
    const goalE = Math.min(English.COMPONENTS.length, S.settings.goalEnglish);
    return topBar() + `<main class="wrap"><div class="hero">
      <section class="citycard">${City.citySvg(k.city)}${st.built === 0 && !k.city.tiles.some(Boolean) ? '<div class="empty">Your land is empty! Earn points, then tap Build my city.</div>' : ''}<div class="bar"><span class="stat">${st.pop}<span>people</span></span><span class="stat">${st.fun}<span>fun</span></span><span class="stat">${st.built}<span>buildings</span></span><span class="spacer"></span><button class="btn sun" data-go="city">Build my city</button></div></section>
      <section class="today">
        <h2>Hi ${esc(k.name)}! Today is ${DAYS_LONG[weekday(t)]}.</h2>
        <button class="subject eng" data-go="english">${bookSvg()}<div><h3>English</h3><p>${e.done} of ${e.total} parts done</p><div class="meter"><i style="width:${(e.done / e.total) * 100}%"></i></div></div><span class="num">${e.done}/${e.total}</span></button>
        <button class="subject math" data-go="math">${abcSvg()}<div><h3>Math</h3><p>${S.day.math.topics.map((x) => MathQ.T[x].label).join(' · ')}</p><div class="meter"><i style="width:${(m.done / 13) * 100}%"></i></div></div><span class="num">${m.done}/13</span></button>
        <button class="subject arc" data-go="arcade">${joySvg()}<div><h3>Arcade</h3><p>Sudoku, shopping, spot the difference and more</p></div><span class="num">Play</span></button>
        <p class="goal">Daily goal: finish all 13 Math questions and ${goalE} English part${goalE > 1 ? 's' : ''}. ${isDone(k, t) ? '<span class="badge done">Done today</span>' : ''}</p>
        <div class="week">${week.map((d) => `<div class="day ${isDone(k, d) ? 'done' : isFrozen(k, d) ? 'frozen' : ''} ${isWeekend(d) ? 'rest' : ''} ${d === t ? 'today' : ''}">${DAYS[weekday(d)]}<small>${isDone(k, d) ? 'done' : isFrozen(k, d) ? 'frozen' : isWeekend(d) ? 'rest' : d === t ? 'today' : ''}</small></div>`).join('')}</div>
        ${Store.mode === 'firebase' ? '<button class="back" data-act="parent">Parent area (grown-ups only)</button>' : ''}
        <p class="goal">${flameSvg(18, s > 0)} ${s} school day streak. Weekends never break it. ${S.settings.boxEvery - (s % S.settings.boxEvery)} more for a mystery box.</p>
      </section></div></main>`;
  };
  const bookSvg = () => `<svg width="52" height="52" viewBox="0 0 64 64" aria-hidden="true"><path d="M6 14c10-4 18-2 26 4v38c-8-6-16-8-26-4z" fill="#fff" stroke="#1d2b4f" stroke-width="3"/><path d="M58 14c-10-4-18-2-26 4v38c8-6 16-8 26-4z" fill="#fff6dd" stroke="#1d2b4f" stroke-width="3"/><path d="M12 24c5-1 10 0 14 2M12 32c5-1 10 0 14 2M38 26c4-2 9-3 14-2M38 34c4-2 9-3 14-2" stroke="#1d2b4f" stroke-width="2"/></svg>`;
  const abcSvg = () => `<svg width="52" height="52" viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="6" width="52" height="52" rx="10" fill="#fff" stroke="#1d2b4f" stroke-width="3"/><path d="M14 20h12M20 14v12M38 20h12M14 44h12M38 40h12M38 48h12M16 38l8 8M24 38l-8 8" stroke="#1d2b4f" stroke-width="3.5" stroke-linecap="round"/></svg>`;
  const joySvg = () => `<svg width="52" height="52" viewBox="0 0 64 64" aria-hidden="true"><rect x="4" y="22" width="56" height="30" rx="15" fill="#fff" stroke="#1d2b4f" stroke-width="3"/><path d="M18 30v14M11 37h14" stroke="#1d2b4f" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="33" r="4" fill="#ff5d5d"/><circle cx="51" cy="40" r="4" fill="#3d7fd9"/></svg>`;

  screens.english = () => {
    setTimeout(tryFreshEnglish, 50);
    return topBar() + `<main class="wrap page"><button class="back" data-go="home">← Home</button><h1>English</h1><p class="goal" id="freshnote"></p>
      <div class="grid">${English.COMPONENTS.map((c) => { const sec = S.day.eng[c.id], n = countDone(sec); return `<button class="comp" data-run="eng:${c.id}"><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><div class="meta"><span>${n} of 5</span>${secDone(sec) ? '<span class="badge done">Done</span>' : sec.ai ? '<span class="badge">Fresh today</span>' : ''}</div><div class="meter"><i style="width:${n * 20}%"></i></div></button>`; }).join('')}</div></main>`;
  };

  screens.math = () => {
    const p = S.day.math.parts;
    const parts = [['mcq', 'Multiple choice', '5 questions. Pick the right answer.'], ['short', 'Short answer', '5 questions. Type your answer.'], ['word', 'Word problems', '3 problems. Read carefully and work it out.']];
    return topBar() + `<main class="wrap page"><button class="back" data-go="home">← Home</button><h1>Math</h1><div class="row"><p class="goal" style="margin:0">Today's topics</p><button class="btn ghost" data-act="pickmath">Choose today's topics</button></div><div class="topics">${S.day.math.topics.map((t) => `<span class="chip on">${esc(MathQ.T[t].name)}</span>`).join('')}</div>
      <div class="grid">${parts.map(([id, name, blurb]) => { const n = countDone(p[id]), tot = p[id].qs.length; return `<button class="comp" data-run="math:${id}"><h3>${name}</h3><p>${blurb}</p><div class="meta"><span>${n} of ${tot}</span>${secDone(p[id]) ? '<span class="badge done">Done</span>' : ''}</div><div class="meter"><i style="width:${(n / tot) * 100}%"></i></div></button>`; }).join('')}</div></main>`;
  };

  // ---------- question runner ----------
  function getSection(key) {
    const [subj, id] = key.split(':');
    if (subj === 'eng') { const sec = S.day.eng[id]; return { sec, qs: sec.questions, title: English.COMPONENTS.find((c) => c.id === id).name, back: 'english', pts: id === 'synthesis' ? [15, 8] : [10, 5] }; }
    const sec = S.day.math.parts[id]; return { sec, qs: sec.qs, title: { mcq: 'Multiple choice', short: 'Short answer', word: 'Word problems' }[id], back: 'math', pts: id === 'word' ? [20, 10] : [10, 5] };
  }
  function checkAnswer(q, val) {
    if (q.kind === 'mcq') return val === q.answer;
    if (q.kind === 'num') {
      const v = parseFloat(String(val).replace(/[$,¢\s]/g, '').replace(/[a-zℓ]+$/i, ''));
      return isFinite(v) && Math.abs(v - Number(q.answer)) < 0.001;
    }
    const k2 = (x) => U.norm(x).replace(/[\s.]/g, '');
    const got = k2(val);
    return got.length > 0 && q.answer.some((a) => k2(a) === got);
  }
  function answerText(q) {
    if (q.kind === 'mcq') return q.options[q.answer];
    if (q.kind === 'num') return String(q.answer) + (q.unit ? ' ' + q.unit : '');
    return q.answer[0];
  }

  screens.run = () => {
    const { sec, qs, title, back } = getSection(S.arg.key);
    let i = S.arg.i == null ? Math.max(0, qs.findIndex((_, j) => !qDone(sec.st[j]))) : S.arg.i;
    if (i < 0 || i >= qs.length) i = 0;
    S.arg.i = i;
    const q = qs[i], st = sec.st[i] || { t: 0, ok: null, a: [] }, done = qDone(st);
    const passage = sec.passage ? `<aside class="passage"><h3>${esc(sec.title || '')}</h3><p>${esc(sec.passage).replace(/\((\d)\)/g, (m0, n) => `<span class="blank">(${n})${sec.st[n - 1] && sec.st[n - 1].ok ? ' ' + esc(qs[n - 1].options[qs[n - 1].answer]) : ''}</span>`)}</p>${sec.wordbox ? `<div class="wordbox">${sec.wordbox.map((w) => `<span>${esc(w)}</span>`).join('')}</div>` : ''}</aside>` : '';
    let control = '';
    if (q.kind === 'mcq') {
      const sel = S.arg.sel;
      control = `${q.bank ? '<p class="instr">Choose the word for this blank from the word box, then press Submit.</p>' : ''}<div class="opts ${q.bank ? 'bankopts' : ''}">${q.options.map((o, j) => { const picked = (st.a || []).includes(j); const right = done && j === q.answer; return `<button class="opt ${picked && j !== q.answer ? 'picked' : ''} ${right ? 'right' : ''} ${!done && sel === j ? 'sel' : ''}" data-pick="${j}" ${done || picked ? 'disabled' : ''}><b>${'ABCDEFGHIJ'[j]}</b>${esc(o)}</button>`; }).join('')}</div>
        ${done ? '' : `<div class="row" style="margin-top:12px"><button class="btn" id="mcqsubmit" ${sel == null || (st.a || []).includes(sel) ? 'disabled' : ''}>Submit</button>${sel == null ? '<span class="hint">Tap an answer, then press Submit.</span>' : ''}</div>`}`;
    } else {
      control = `<form class="ansrow" id="ansform"><input id="ans" class="${q.long ? 'long' : ''}" ${q.kind === 'num' ? 'inputmode="decimal"' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.long ? 'Write the new sentence here' : q.hint ? 'like ' + esc({ 'a/b': '3/8', 'h:mm': '4:30', r: '5 r 2', 'h min': '1 h 25 min' }[q.hint] || '') : 'Your answer'}" ${done ? 'disabled' : ''} aria-label="Your answer">${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ''}<button class="btn" ${done ? 'disabled' : ''}>Submit</button></form>`;
    }
    let fb = '';
    if (st.ok) fb = `<div class="feedback ok">Correct! ${st.pts ? '+' + st.pts + ' points.' : ''} ${esc(q.explain || '')}</div>`;
    else if (done) fb = `<div class="feedback no">The answer is <b>${esc(answerText(q))}</b>. ${esc(q.explain || '')}</div>`;
    else if (st.t === 1) fb = `<div class="feedback try">Not quite. You have 1 more try.${q.kind !== 'mcq' && st.a && st.a.length ? ` You wrote “${esc(st.a[0])}”.` : ''}</div>`;
    const allDone = qs.every((_, j) => qDone(sec.st[j]));
    return topBar() + `<main class="wrap page"><button class="back" data-go="${back}">← ${back === 'english' ? 'English' : 'Math'}</button><h2>${esc(title)}</h2>
      <div class="runner ${passage ? '' : 'solo'}">${passage}<section>
        <div class="dots">${qs.map((_, j) => { const s2 = sec.st[j]; return `<button class="dot ${j === i ? 'cur' : ''} ${s2 && s2.ok ? 'ok' : qDone(s2) ? 'no' : ''}" data-q="${j}" aria-label="Question ${j + 1}">${j + 1}</button>`; }).join('')}</div>
        <div class="qcard">
          ${q.instruction ? `<p class="instr">${esc(q.instruction)}</p>` : ''}
          <p class="prompt">${rich(q.prompt)}</p>
          ${q.art ? `<div class="art">${q.art}</div>` : ''}
          ${control}${fb}
          <div class="navrow"><button class="btn ghost" data-q="${i - 1}" ${i === 0 ? 'disabled' : ''}>Back</button>
          ${allDone ? `<button class="btn green" data-go="${back}">Finish</button>` : `<button class="btn" data-q="${(i + 1) % qs.length}" ${!done ? 'style="visibility:hidden"' : ''}>Next</button>`}</div>
        </div></section></div></main>`;
  };
  function submit(val, shown) {
    const { sec, qs, pts } = getSection(S.arg.key), i = S.arg.i, q = qs[i];
    const st = sec.st[i] || { t: 0, ok: null, a: [] };
    if (qDone(st)) return;
    if (q.kind !== 'mcq' && String(val).trim() === '') return;
    st.t++; st.a = (st.a || []).concat([shown]);
    if (checkAnswer(q, val)) { st.ok = true; st.pts = pts[st.t - 1]; award(st.pts); }
    else if (st.t >= 2) st.ok = false;
    sec.st[i] = st;
    saveDay(); saveKid(); render();
    checkGoal();
  }

  // ---------- city ----------
  screens.city = () => {
    const k = S.kid, T = S.cityTool, st = City.stats(k.city);
    const items = City.ITEMS.filter((it) => it.cat === T.cat);
    const sel = T.item ? City.BY[T.item] : null;
    const inv = k.inventory || {};
    const expandCost = 300 + (k.city.w - 12) * 150;
    return topBar() + `<main class="wrap page">${k.__sandbox ? `<button class="back" data-go="parent">← Back to the parent area</button><div class="banner" style="background:var(--sun);color:#1d2b4f;border-radius:14px;padding:10px 14px;font-weight:800;margin:8px 0">Test city: everything in the shop is free here, and nothing is saved. Your child's city is not changed.</div>` : '<button class="back" data-go="home">← Home</button>'}
      <div class="row"><h1 style="margin:0">${k.__sandbox ? 'Test' : esc(k.name) + "'s"} city</h1><span class="spacer"></span><span class="stat">${st.pop}<span>people</span></span><span class="stat">${st.fun}<span>fun</span></span></div>
      <div class="cityedit"><section><div class="tools">
        <button class="chip ${T.mode === 'look' ? 'on' : ''}" data-tool="look">Look</button>
        <button class="chip ${T.mode === 'build' ? 'on' : ''}" data-tool="build">Build</button>
        <button class="chip ${T.mode === 'move' ? 'on' : ''}" data-tool="move">Move</button>
        <button class="chip ${T.mode === 'remove' ? 'on' : ''}" data-tool="remove">Remove (get all points back)</button>
        ${T.moving ? '<button class="chip" data-act="putback">Put it back</button>' : ''}
        ${(T.mode === 'build' && sel && !sel.vehicle) || (T.mode === 'move' && T.moving) ? `<button class="chip on" data-act="rotate" title="Turn the building (or press R)">↻ Turn it (${T.rot ? 'turned' : 'normal'})</button>` : ''}
        <span class="spacer"></span><button class="chip" data-act="expand">Bigger land · ${expandCost} pts</button></div>
        <div class="map" id="map">${City.citySvg(k.city, { grid: T.mode !== 'look' })}</div>
        <p class="selinfo" id="selinfo">${T.mode === 'build' && sel && sel.vehicle ? `Tap anywhere on the map to buy a ${esc(sel.name.toLowerCase())} for ${sel.cost} points. It will drive around your city, and on your roads once you build them.` : T.mode === 'build' && sel ? `Tap the square for the building's back corner (the top point of the diamond) to build: ${esc(sel.name)}${City.shapeOf(sel.id).length > 1 ? ` (${City.shapeOf(sel.id).length} squares)` : ''}${sel.cat === 'special' ? ` (you have ${inv[sel.id] || 0})` : ` · ${sel.cost} points`}` : T.mode === 'move' ? (T.moving ? `Tap where to put the ${esc(City.BY[T.moving.id].name.toLowerCase())} (its back corner). Use ↻ to turn it, or Put it back.` : 'Tap a building or road to pick it up.') : T.mode === 'remove' ? 'Tap a building to remove it. You get all its points back.' : 'Pick something from the shop, then tap the map.'}</p></section>
      <aside class="shop"><h3>Shop</h3><div class="cats">${City.CATS.map(([id, n]) => `<button class="chip ${T.cat === id ? 'on' : ''}" data-cat="${id}">${n}</button>`).join('')}</div>
        ${T.cat === 'special' ? '<p class="hint">Special buildings come from mystery boxes.</p>' : ''}
        ${T.cat === 'vehicles' ? `<p class="hint">Vehicles drive around your city by themselves. Build roads and they will drive on them.</p>${(k.city.vehicles || []).length ? `<div class="topics">${[...new Set(k.city.vehicles)].map((v) => `<button class="chip" data-sellv="${v}">Sell a ${esc(City.BY[v].name.toLowerCase())} (you have ${k.city.vehicles.filter((x) => x === v).length})</button>`).join('')}</div>` : ''}` : ''}
        <div class="items">${items.map((it) => { const have = inv[it.id] || 0; const can = it.cat === 'special' ? have > 0 : k.coins >= it.cost; return `<button class="item ${T.item === it.id ? 'on' : ''}" data-item="${it.id}" ${can ? '' : 'disabled'}>${City.icon(it.id, 52)}${esc(it.name)}<small>${it.cat === 'special' ? `have ${have}` : `${it.cost} pts`}${City.shapeOf(it.id).length > 1 ? ` · ${City.shapeOf(it.id).length} squares` : ''}</small></button>`; }).join('')}</div>
        <h3 style="margin-top:14px">Streak freeze</h3><p class="hint">Keeps your streak safe if you miss a school day. You can hold up to 3.</p>
        <button class="btn ghost" data-act="buyfreeze" ${k.coins >= S.settings.freezeCost && k.freezes < 3 ? '' : 'disabled'}>${iceSvg(18)} Buy a freeze · ${S.settings.freezeCost} pts</button>
      </aside></div></main>`;
  };
  function cityTap(i) {
    const k = S.kid, T = S.cityTool, a = City.anchorOf(k.city, i), cur = a >= 0 ? k.city.tiles[a] : '';
    if (T.mode === 'build' && T.item && City.BY[T.item].vehicle) {
      const it = City.BY[T.item];
      if ((k.city.vehicles || []).length >= 25) return flash('Your city has 25 vehicles already. That is the most it can hold.');
      if (k.coins < it.cost) return flash('Not enough points yet. Answer more questions!');
      k.coins -= it.cost; k.city.vehicles = (k.city.vehicles || []).concat([it.id]);
      City._spawn = [i % k.city.w, Math.floor(i / k.city.w)];
      saveKid(); rerenderCity(); flash(`Your ${it.name.toLowerCase()} is on its way!`); return;
    }
    if (T.mode === 'build' && T.item) {
      const it = City.BY[T.item], n = City.shapeOf(it.id).length, rot = T.rot || 0;
      if (!City.fits(k.city, it.id, i, rot)) return flash(n > 1 ? `${it.name} needs ${n} empty squares in this shape. Tap where its back (top) corner should go.` : 'That square is taken. Pick an empty one.');
      if (it.cat === 'special') { if (!(k.inventory[it.id] > 0)) return flash('You have none of these left.'); k.inventory[it.id]--; }
      else { if (k.coins < it.cost) return flash('Not enough points yet. Answer more questions!'); k.coins -= it.cost; }
      City.place(k.city, it.id, i, rot); saveKid(); rerenderCity();
      if (it.cat === 'special' && !(k.inventory[it.id] > 0)) { T.item = null; rerenderCity(); }
    } else if (T.mode === 'move' && T.moving) {
      const m = T.moving, rot = T.rot || 0;
      if (!City.fits(k.city, m.id, i, rot)) return flash(`The ${City.BY[m.id].name.toLowerCase()} doesn't fit there. Try another spot, turn it with ↻, or tap Put it back.`);
      City.place(k.city, m.id, i, rot); T.moving = null; saveKid(); rerenderCity(); flash('Moved!');
    } else if (T.mode === 'move' && cur) {
      const id = City.baseId(cur); if (!City.BY[id]) return;
      T.moving = { id, rot: City.rotOf(cur) % 2, from: a }; T.rot = T.moving.rot; City.removeAt(k.city, i); rerenderCity();
    } else if (T.mode === 'remove' && cur) {
      const id = City.removeAt(k.city, i), it = City.BY[id];
      if (it) { if (it.cat === 'special') k.inventory[it.id] = (k.inventory[it.id] || 0) + 1; else k.coins += it.cost; }
      saveKid(); rerenderCity();
    } else if (cur && City.BY[City.baseId(cur)]) flash(City.BY[City.baseId(cur)].name);
  }
  // Show where the chosen building would go.
  function cityGhost(e) {
    const T = S.cityTool, gid = T.mode === 'move' && T.moving ? T.moving.id : T.mode === 'build' ? T.item : null; if (S.view !== 'city' || !gid) return;
    const cell = e.target.closest && e.target.closest('.cell'); const g = document.getElementById('ghost'); if (!g) return;
    if (!cell) { g.innerHTML = ''; g.__last = ''; return; }
    if (City.BY[gid].vehicle) { g.innerHTML = ''; return; }
    const k = S.kid, i = +cell.dataset.i, rot = T.rot || 0;
    if (g.__last === gid + i + rot) return; g.__last = gid + i + rot;
    g.innerHTML = City.ghost(k.city, gid, i, rot);
  }
  $app.addEventListener('pointermove', cityGhost);
  document.addEventListener('keydown', (e) => { if (S.view === 'city' && (e.key === 'r' || e.key === 'R') && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && (S.cityTool.item || S.cityTool.moving)) { S.cityTool.rot = ((S.cityTool.rot || 0) + 1) % 2; rerenderCity(); } });
  $app.addEventListener('pointerleave', () => { const g = document.getElementById('ghost'); if (g) { g.innerHTML = ''; g.__last = ''; } });
  function putBack() {
    const T = S.cityTool, m = T.moving; if (!m || !S.kid) return; T.moving = null;
    if (!City.place(S.kid.city, m.id, m.from, m.rot)) { const it = City.BY[m.id]; if (it.cat === 'special') S.kid.inventory[m.id] = (S.kid.inventory[m.id] || 0) + 1; else S.kid.coins += it.cost; }
  }
  function flash(t) { const el = document.getElementById('selinfo'); if (el) el.textContent = t; }
  function rerenderCity() { const sx = (document.getElementById('map') || {}).scrollLeft; render(); const m = document.getElementById('map'); if (m && sx) m.scrollLeft = sx; }

  // ---------- mystery boxes ----------
  screens.boxes = () => {
    const k = S.kid;
    const specials = Object.entries(k.inventory || {}).filter(([, n]) => n > 0);
    return topBar() + `<main class="wrap page"><button class="back" data-go="home">← Home</button><h1>Mystery boxes</h1>
      <p>You earn a box every ${S.settings.boxEvery} school days in a row. Boxes can hold bonus points, a streak freeze or a special building you cannot buy.</p>
      <div class="row">${giftSvg(120)}<div><h2>${k.boxes} box${k.boxes === 1 ? '' : 'es'} to open</h2><button class="btn sun big" data-act="openbox" ${k.boxes ? '' : 'disabled'}>Open a box</button></div></div>
      ${specials.length ? `<h3 style="margin-top:20px">Special buildings waiting to be placed</h3><div class="row">${specials.map(([id, n]) => `<div class="item">${City.icon(id, 56)}${esc(City.BY[id].name)}<small>× ${n}</small></div>`).join('')}</div><button class="btn" data-go="city" style="margin-top:10px">Place them in my city</button>` : ''}</main>`;
  };
  function openBox() {
    const k = S.kid; if (!k.boxes) return;
    k.boxes--;
    const r = Math.random();
    let prize, html;
    if (r < 0.35) { const c = 50 + Math.floor(Math.random() * 11) * 10; k.coins += c; prize = `<h2>${c} bonus points!</h2>${coinSvg(80)}`; }
    else if (r < 0.6) { if (k.freezes < 5) k.freezes++; else k.coins += 100; prize = `<h2>A streak freeze!</h2>${iceSvg(80).replace('#bfe9ff', '#58b8f0')}<p>It will keep your streak safe if you miss a school day.</p>`; }
    else if (r < 0.92) { const id = City.SPECIALS[Math.floor(Math.random() * City.SPECIALS.length)]; k.inventory[id] = (k.inventory[id] || 0) + 1; prize = `<h2>A special building: ${esc(City.BY[id].name)}!</h2>${City.icon(id, 110)}<p>Find it in the Special tab of the shop.</p>`; }
    else { k.coins += 300; prize = `<h2>Jackpot! 300 points!</h2>${coinSvg(80)}`; }
    saveKid();
    showModal(`<div class="giftbox shake">${giftSvg(160)}</div><p>Opening…</p>`);
    setTimeout(() => { showModal(`${prize}<div style="margin-top:12px"><button class="btn" data-close>Great!</button></div>`); }, 1500);
  }

  // ---------- arcade ----------
  screens.arcade = () => {
    const zones = [['math', 'Math arcade'], ['english', 'English arcade']];
    const a = S.kid.arcade.date === today() ? S.kid.arcade.counts : {};
    return topBar() + `<main class="wrap page"><button class="back" data-go="home">← Home</button><h1>Arcade</h1>
      <p class="goal">${(S.settings.arcadeGames || []).length ? '' : 'New games every day! '}Each game gives points for your first ${S.settings.arcadeDaily} wins a day. After that you can keep playing for fun. ${(S.settings.arcadeGames || []).length ? '' : 'Come back tomorrow for different games.'}</p>
      ${zones.map(([z, n]) => `<h2 style="margin-top:18px">${n}</h2><div class="arcgrid">${Arcade.todays(today(), S.settings.arcadeGames).filter((g) => g.zone === z).map((g) => `<button class="game" data-game="${g.id}">${Arcade.ART[g.art]}<div><h3>${esc(g.name)}</h3><p>${esc(g.blurb)}</p><p><b>${Math.max(0, S.settings.arcadeDaily - (a[g.id] || 0))} paid wins left today</b></p></div></button>`).join('')}</div>`).join('')}</main>`;
  };
  screens.game = () => {
    const g = Arcade.GAMES.find((x) => x.id === S.arg);
    setTimeout(() => {
      const el = document.getElementById('gamebox'); if (!el) return;
      g.run(el, {
        level: S.kid.level, rng: rng(Math.random() * 1e9 | 0),
        onExit: (f) => S.exitHooks.push(f),
        done: (coins, msg) => {
          const k = S.kid; if (k.arcade.date !== today()) k.arcade = { date: today(), counts: {} };
          const n = k.arcade.counts[g.id] || 0, paid = coins > 0 && n < S.settings.arcadeDaily;
          if (coins > 0) k.arcade.counts[g.id] = n + 1;
          if (paid) { k.coins += coins; k.earned += coins; }
          saveKid();
          showModal(`<h2>${esc(msg)}</h2>${coins <= 0 ? '<p>No points this time. Have another go!</p>' : paid ? `<p>${coinSvg(28)} <b>+${coins} points</b></p>` : '<p>You have used today\'s paid wins for this game, so this one was just for fun.</p>'}<div class="row" style="justify-content:center"><button class="btn" data-again>Play again</button><button class="btn ghost" data-close>Back to arcade</button></div>`, (m) => {
            m.querySelector('[data-again]').onclick = () => { closeModal(); go('game', g.id); };
            m.querySelector('[data-close]').onclick = (e) => { e.stopPropagation(); closeModal(); go('arcade'); };
          });
        },
      });
    }, 0);
    return topBar() + `<main class="wrap page"><button class="back" data-go="arcade">← Arcade</button><h1>${esc(g.name)}</h1><div class="gamebox" id="gamebox"></div></main>`;
  };

  // ---------- parent area ----------
  S.ptab = 'kids'; S.pkid = null;
  screens.parent = () => {
    const tabs = [['kids', 'Children'], ['topics', 'Math topics'], ['freeze', 'Freeze days'], ['progress', 'Progress'], ['arcade', 'Arcade games'], ['trycity', 'Try the city'], ['settings', 'Settings']];
    const kids = S.kids.slice().sort((a, b) => (a.created || '').localeCompare(b.created || ''));
    if (!S.pkid || !kids.find((k) => k._id === S.pkid)) S.pkid = kids[0] && kids[0]._id;
    const pk = kids.find((k) => k._id === S.pkid);
    const kidPick = kids.length > 1 ? `<div class="topics">${kids.map((k) => `<button class="chip ${k._id === S.pkid ? 'on' : ''}" data-pkid="${esc(k._id)}">${esc(k.name)}</button>`).join('')}</div>` : '';
    let body = '';
    if (S.ptab === 'kids') {
      body = `<div class="grid">${kids.map((k) => `<div class="card"><div class="row">${avatar(k, 48)}<h3 style="margin:0">${esc(k.name)}</h3></div>
        <div class="formgrid" style="margin-top:10px">
          <label>Name<input data-kf="name" data-id="${esc(k._id)}" value="${esc(k.name)}" maxlength="20"></label>
          <label>Math difficulty<select data-kf="chMath" data-id="${esc(k._id)}">${[[1, 'Standard (school level)'], [2, 'Challenging (exam style)'], [3, 'Advanced (top of class)']].map(([v, n]) => `<option value="${v}" ${chM(k) === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
          <label>English difficulty<select data-kf="chEng" data-id="${esc(k._id)}">${[[1, 'Standard (school level)'], [2, 'Challenging (exam style)'], [3, 'Advanced (top of class)']].map(([v, n]) => `<option value="${v}" ${chE(k) === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
          <p class="hint" style="margin:0">New difficulty starts with tomorrow's questions. <button class="btn ghost" data-redolevel="${esc(k._id)}" style="min-height:0;padding:4px 10px;font-size:14px">Use it for today's questions now</button></p>
          ${Store.mode === 'firebase' ? '' : `<label>Login PIN (4 digits, leave empty for none)<input data-kf="pin" data-id="${esc(k._id)}" value="${esc(k.pin || '')}" inputmode="numeric" maxlength="4" pattern="[0-9]*"></label>`}
          <p>${coinSvg()} ${k.coins} points · ${iceSvg()} ${k.freezes} freezes · ${giftSvg(18)} ${k.boxes} boxes</p>
          <div class="row"><input type="number" id="givepts-${esc(k._id)}" value="100" step="10" style="width:110px" aria-label="Points to give"><button class="btn" data-give="pts:${esc(k._id)}">Give points</button><span class="hint">(use a minus number, like -50, to take points away)</span></div>
          <div class="row"><button class="btn ghost" data-give="freeze:${esc(k._id)}">Give a freeze</button><button class="btn ghost" data-give="box:${esc(k._id)}">Give a box</button></div>
          ${Store.mode === 'firebase' ? '' : `<button class="btn ghost" data-delkid="${esc(k._id)}" style="color:var(--bad)">Delete ${esc(k.name)}</button>`}</div></div>`).join('')}
        ${Store.mode === 'firebase' ? '' : '<button class="card comp" data-act="addkid" style="place-content:center;text-align:center"><h3>+ Add a child</h3></button>'}</div>`;
    } else if (!pk) {
      body = '<p>Add a child first.</p>';
    } else if (S.ptab === 'topics') {
      const plan = pk.plan || {};
      const order = MathQ.ORDER.filter((t) => pk.level === 'P3' || t !== 'mul3');
      body = kidPick + `<p class="note">Choose the Math topics for each day of the week, tapping them in the order you want. Each day's 5 MCQ, 5 short answer and 3 word problems are shared across the topics you pick. A day with nothing picked uses the suggested plan for ${pk.level === 'P3' ? 'Primary 3' : 'Primary 2'}. Changes apply from the next new day.</p>
        <div class="plan">${[1, 2, 3, 4, 5, 6, 0].map((w) => { const picked = plan[w] && plan[w].length ? plan[w] : null; const def = (MathQ.DEFAULT_PLAN[pk.level] || {})[w] || []; return `<div class="planrow"><div><b>${DAYS_LONG[w]}</b>${picked ? '' : `<br><small class="hint">${def.length ? 'Suggested' : 'Mixed practice'}</small>`}</div><div class="topics">${order.map((t) => `<button class="chip ${(picked || def).includes(t) ? 'on' : ''}" style="${!picked && def.includes(t) ? 'opacity:.6' : ''}" data-plan="${w}:${t}">${(picked || def).includes(t) ? ((picked || def).indexOf(t) + 1) + '. ' : ''}${esc(MathQ.T[t].name)}</button>`).join('')}</div></div>`; }).join('')}</div>
        <div class="row" style="margin-top:12px"><button class="btn ghost" data-act="resetplan">Use the suggested plan</button><button class="btn ghost" data-act="redotoday">Apply to today now</button></div>`;
    } else if (S.ptab === 'freeze') {
      const base = S.calMonth || today().slice(0, 7) + '-01';
      const first = U.parseDk(base), y = first.getFullYear(), mo = first.getMonth();
      const daysIn = new Date(y, mo + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
      body = kidPick + `<p class="note">Tap school days to freeze them, for holidays or sick days. A frozen day does not break ${esc(pk.name)}'s streak. Weekends are never counted. Blue = frozen, yellow = done.</p>
        <div class="row" style="margin:10px 0"><button class="btn ghost" data-cal="-1">←</button><b style="min-width:140px;text-align:center">${first.toLocaleString(undefined, { month: 'long', year: 'numeric' })}</b><button class="btn ghost" data-cal="1">→</button></div>
        <div class="cal">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<b>${d}</b>`).join('')}${'<span></span>'.repeat(lead)}${Array.from({ length: daysIn }, (_, i) => { const d = dk(new Date(y, mo, i + 1)); return `<button data-fz="${d}" class="${isFrozen(pk, d) ? 'fz' : isDone(pk, d) ? 'dn' : ''}" ${isWeekend(d) || isDone(pk, d) ? 'disabled' : ''}>${i + 1}</button>`; }).join('')}</div>`;
    } else if (S.ptab === 'progress') {
      const days = Array.from({ length: 14 }, (_, i) => addDays(today(), -i));
      body = kidPick + `<div class="row" style="gap:24px;margin-bottom:12px"><div><div class="stat" style="font-size:28px">${streak(pk)}</div>school-day streak</div><div><div class="stat" style="font-size:28px">${pk.earned}</div>points earned in total</div><div><div class="stat" style="font-size:28px">${pk.doneDays.length}</div>daily goals met</div></div>
        <table><thead><tr><th>Day</th><th>Points</th><th>Goal</th></tr></thead><tbody>${days.map((d) => `<tr><td>${DAYS[weekday(d)]} ${d.slice(8)}/${d.slice(5, 7)}</td><td>${(pk.history || {})[d] || 0}</td><td>${isDone(pk, d) ? 'Done' : isFrozen(pk, d) ? 'Frozen' : isWeekend(d) ? 'Weekend' : d === today() ? 'In progress' : 'Missed'}</td></tr>`).join('')}</tbody></table>`;
    } else if (S.ptab === 'trycity') {
      body = `<p class="note">Try building a city with every shop item, vehicle and special building for free. It's a test city just for you: nothing is saved, and your child's city and points are not changed.</p><button class="btn sun big" data-act="sandbox">Open the test city</button>`;
    } else if (S.ptab === 'arcade') {
      const ch = S.settings.arcadeGames || [];
      const zone = (z, n) => `<h3 style="margin-top:14px">${n}</h3><div class="topics">${Arcade.GAMES.filter((g) => g.zone === z).map((g) => `<button class="chip ${ch.includes(g.id) ? 'on' : ''}" data-agame="${g.id}">${esc(g.name)}</button>`).join('')}</div>`;
      body = `<p class="note">Tap the games you want your child to see in the arcade. ${ch.length ? `<b>${ch.length} chosen.</b> Only these games will show.` : '<b>None chosen</b>, so the arcade shows 3 Math and 3 English games that change every day.'} Colouring is always available.</p>
        ${zone('math', 'Math games')}${zone('english', 'English games')}
        <div class="row" style="margin-top:14px"><button class="btn ghost" data-act="agameclear">Clear (change games every day)</button></div>`;
    } else {
      const st = S.settings;
      body = `<div class="formgrid">
        <label>English parts needed for the daily goal<select data-set="goalEnglish">${[1, 2, 3, 4].map((n) => `<option ${st.goalEnglish === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>Mystery box every … school days in a row<select data-set="boxEvery">${[3, 5, 7, 10].map((n) => `<option ${st.boxEvery === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>Paid arcade wins per game per day<select data-set="arcadeDaily">${[0, 1, 2, 3, 5].map((n) => `<option ${st.arcadeDaily === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>Price of a streak freeze in the shop<select data-set="freezeCost">${[100, 150, 250, 400].map((n) => `<option ${st.freezeCost === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        ${Store.mode === 'firebase' ? '' : `<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" data-set="useClaude" ${st.useClaude ? 'checked' : ''} style="min-height:0;width:24px;height:24px"> Ask Claude for brand-new English questions each day (the built-in question bank is used if this is off or Claude is unavailable)</label>`}
        <button class="btn ghost" data-act="changepin">Change parent PIN</button>
        ${Store.mode === 'firebase' ? `<h3 style="margin-top:12px">Change ${esc((S.kids[0] || {}).name || '')}'s password</h3><label>New password<input id="np1" type="password" autocomplete="new-password"></label><label>Type it again<input id="np2" type="password" autocomplete="new-password"></label><button class="btn ghost" data-act="fbpass">Change password</button>` : ''}
        <h3 style="margin-top:12px">Move to another device</h3>
        <p class="hint">${Store.mode === 'local' ? 'Progress is saved on this device. ' : ''}Copy the backup code here, then paste it on the other device and tap Restore. It carries every child's points, city, streak and your settings.</p>
        <textarea id="backupcode" rows="3" style="width:100%;font:14px monospace;border-radius:12px;border:2px solid var(--line);padding:8px;background:var(--card);color:var(--ink)" placeholder="Backup code"></textarea>
        <div class="row"><button class="btn ghost" data-act="copybackup">Copy backup code</button><button class="btn ghost" data-act="restorebackup">Restore from code</button></div>
        <p class="msg" id="pmsg"></p></div>`;
    }
    return `<header class="top"><div class="wrap"><button class="brand" data-act="leaveparent">${cityLogo()} City Blaze</button><span class="spacer"></span><span class="pill">Parent area</span><button class="pill" data-act="leaveparent">Done</button></div></header>
      <main class="wrap page"><h1>Parent area</h1><div class="tabs">${tabs.map(([id, n]) => `<button class="chip ${S.ptab === id ? 'on' : ''}" data-ptab="${id}">${n}</button>`).join('')}</div>${body}</main>`;
  };
  async function saveOtherKid(k) {
    const c = stripId(k); await Store.save(kidPath(k._id), c, 300);
    if (S.kid && S.kid._id === k._id) S.kid = k;
  }

  function flashParent(t) { const el = document.getElementById('pmsg'); if (el) el.textContent = t; }
  function pickMathTopics() {
    const k = S.kid; let picked = S.day.math.topics.slice();
    const order = MathQ.ORDER.filter((t) => k.level === 'P3' || t !== 'mul3');
    const anyStarted = ['mcq', 'short', 'word'].some((p) => S.day.math.parts[p].st.length);
    const draw = (m) => {
      m.querySelector('#tp').innerHTML = order.map((t) => { const i = picked.indexOf(t); return `<button class="chip ${i >= 0 ? 'on' : ''}" data-tp="${t}">${i >= 0 ? (i + 1) + '. ' : ''}${esc(MathQ.T[t].name)}</button>`; }).join('');
      m.querySelectorAll('[data-tp]').forEach((b) => (b.onclick = () => { const i = picked.indexOf(b.dataset.tp); if (i >= 0) picked.splice(i, 1); else picked.push(b.dataset.tp); draw(m); }));
      m.querySelector('#tpsave').disabled = !picked.length;
    };
    showModal(`<h2>Today's Math topics</h2><p class="hint">Tap topics in the order you want them. Question 1 comes from topic 1, question 2 from topic 2, and so on.${anyStarted ? ' This gives a new set of Math questions for today. Points already earned are kept.' : ''}</p><div class="topics" id="tp" style="justify-content:center"></div>
      <label class="row" style="justify-content:center;font-weight:800;margin:8px 0"><input type="checkbox" id="tpweek" style="width:22px;height:22px;min-height:0"> Also use these every ${DAYS_LONG[weekday(today())]}</label>
      <div class="row" style="justify-content:center"><button class="btn" id="tpsave">Use these topics</button><button class="btn ghost" data-close>Cancel</button></div>`, (m) => {
      draw(m);
      m.querySelector('#tpsave').onclick = () => {
        if (!picked.length) return;
        if (m.querySelector('#tpweek').checked) { k.plan = k.plan || {}; k.plan[weekday(today())] = picked.slice(); saveKid(); }
        const set = MathQ.dailySet(k._id + '|' + today() + '|' + Date.now(), k.level, picked, chM(k));
        S.day.math = { topics: picked.slice(), parts: { mcq: { qs: set.mcq, st: [] }, short: { qs: set.short, st: [] }, word: { qs: set.word, st: [] } } };
        saveDay(); closeModal(); render();
      };
    });
  }

  function addKidFlow() {
    showModal(`<h2>Add a child</h2><form class="formgrid" id="addform" style="text-align:left">
      <label>Name<input id="kname" maxlength="20" required autocomplete="off"></label>
      <label>Challenge level<select id="kchal"><option value="1">Standard</option><option value="2" selected>Challenging (exam style)</option><option value="3">Advanced (top of class / GEP style)</option></select></label>
      <label>Login PIN (optional, 4 digits)<input id="kpin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="off"></label>
      <div><b>Colour</b><div class="palette" style="margin-top:6px">${COLORS.map((c, i) => `<button type="button" class="sw ${i === 0 ? 'on' : ''}" data-col="${c}" style="background:${c}" aria-label="Colour"></button>`).join('')}</div></div>
      <div class="row"><button class="btn" type="submit">Add</button><button class="btn ghost" type="button" data-close>Cancel</button></div></form>`, (m) => {
      let col = COLORS[0];
      m.querySelectorAll('[data-col]').forEach((b) => (b.onclick = () => { col = b.dataset.col; m.querySelectorAll('[data-col]').forEach((x) => x.classList.toggle('on', x === b)); }));
      m.querySelector('#addform').onsubmit = async (e) => {
        e.preventDefault();
        const name = m.querySelector('#kname').value.trim(); if (!name) return;
        const pin = m.querySelector('#kpin').value.trim();
        if (pin && !/^\d{4}$/.test(pin)) { m.querySelector('#kpin').focus(); return; }
        const id = 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const k = Object.assign(newKid(name, 'P2', col, pin), { _id: id, challenge: Number(m.querySelector('#kchal').value), chMath: Number(m.querySelector('#kchal').value), chEng: Number(m.querySelector('#kchal').value) });
        S.kids.push(k);
        Store.save(kidPath(id), stripId(k), 0);
        closeModal(); render();
      };
      setTimeout(() => m.querySelector('#kname').focus(), 50);
    });
  }

  function needParent(then) {
    if (!S.settings.parentPin) {
      let first = '';
      pinModal('Choose a parent PIN', (v) => {
        if (!first) { first = v; closeModal(); pinModal('Type the PIN again', (v2) => { if (v2 !== first) return false; S.settings.parentPin = v2; saveSettings(); closeModal(); then(); }); return; }
      }, { sub: 'This keeps the parent area and adding children grown-ups only.' });
      return;
    }
    pinModal('Parent PIN', (v) => { if (v !== S.settings.parentPin) return false; closeModal(); then(); });
  }

  async function enterKid(id) {
    const k = fixKid(S.kids.find((x) => x._id === id));
    try { const fresh = await Store.get(kidPath(id)); if (fresh) Object.assign(k, fixKid(fresh)); } catch (e) { }
    S.kid = k;
    const used = reconcile(k);
    saveKid();
    await loadDay(k);
    freshTried = false;
    go('home');
    if (used.length) showModal(`<h2>Your streak was saved!</h2>${iceSvg(60).replace('#bfe9ff', '#58b8f0')}<p>You missed ${used.length} school day${used.length > 1 ? 's' : ''}, so ${used.length > 1 ? `${used.length} streak freezes were` : 'a streak freeze was'} used.</p><button class="btn" data-close>OK</button>`);
  }

  // ---------- events ----------
  $app.addEventListener('click', async (e) => {
    const t = e.target.closest('button, [data-i]');
    if (!t) return;
    const d = t.dataset;
    if (d.go) return go(d.go);
    if (d.kid) {
      const k = S.kids.find((x) => x._id === d.kid);
      if (k && k.pin) return pinModal(`Hi ${k.name}! Type your PIN`, (v) => { if (v !== k.pin) return false; closeModal(); enterKid(k._id); });
      return enterKid(d.kid);
    }
    if (d.run) return go('run', { key: d.run, i: null });
    if (d.q !== undefined && S.view === 'run') { S.arg.i = +d.q; S.arg.sel = null; render(); return; }
    if (d.pick !== undefined && S.view === 'run') { S.arg.sel = +d.pick; render(); return; }
    if (t.id === 'mcqsubmit' && S.view === 'run') { const v = S.arg.sel; S.arg.sel = null; if (v != null) submit(v, v); return; }
    if (d.opt !== undefined) return submit(+d.opt, S.view === 'run' ? +d.opt : d.opt);
    if (d.game) return go('game', d.game);
    if (d.tool) { if (S.cityTool.moving) putBack(); S.cityTool.mode = d.tool; if (d.tool !== 'build') S.cityTool.item = null; return rerenderCity(); }
    if (d.cat) { S.cityTool.cat = d.cat; return rerenderCity(); }
    if (d.item && S.cityTool.moving) putBack();
    if (d.item) { if (S.cityTool.item !== d.item) S.cityTool.rot = 0; S.cityTool.item = d.item; S.cityTool.mode = 'build'; return rerenderCity(); }
    if (d.ptab) { S.ptab = d.ptab; return render(); }
    if (d.sellv && S.view === 'city') { const v = S.kid.city.vehicles || [], j = v.lastIndexOf(d.sellv); if (j >= 0) { v.splice(j, 1); S.kid.coins += City.BY[d.sellv].cost; saveKid(); } return rerenderCity(); }
    if (d.act === 'putback') { putBack(); return rerenderCity(); }
    if (d.act === 'rotate') { S.cityTool.rot = ((S.cityTool.rot || 0) + 1) % 2; rerenderCity(); return; }
    if (d.agame) { const a = (S.settings.arcadeGames || []).slice(), j = a.indexOf(d.agame); if (j >= 0) a.splice(j, 1); else a.push(d.agame); S.settings.arcadeGames = a; saveSettings(); return render(); }
    if (d.act === 'agameclear') { S.settings.arcadeGames = []; saveSettings(); return render(); }
    if (d.pkid) { S.pkid = d.pkid; return render(); }
    if (d.cal) { const b = U.parseDk(S.calMonth || today().slice(0, 7) + '-01'); b.setMonth(b.getMonth() + +d.cal); S.calMonth = dk(b); return render(); }
    if (d.fz) { const k = S.kids.find((x) => x._id === S.pkid); const i = k.frozenDays.indexOf(d.fz); if (i >= 0) k.frozenDays.splice(i, 1); else k.frozenDays.push(d.fz); k.frozenDays.sort(); saveOtherKid(k); return render(); }
    if (d.plan) {
      const [w, tp] = d.plan.split(':'); const k = S.kids.find((x) => x._id === S.pkid);
      k.plan = k.plan || {};
      const cur = k.plan[w] && k.plan[w].length ? k.plan[w].slice() : ((MathQ.DEFAULT_PLAN[k.level] || {})[w] || []).slice();
      const j = cur.indexOf(tp); if (j >= 0) cur.splice(j, 1); else cur.push(tp);
      k.plan[w] = cur; saveOtherKid(k); return render();
    }
    if (d.give) {
      const [what, id] = d.give.split(':'); const k = fixKid(S.kids.find((x) => x._id === id));
      if (what === 'pts') {
        const n = Math.round(Number((document.getElementById('givepts-' + id) || {}).value) || 0);
        if (!n) return; k.coins = Math.max(0, k.coins + n); if (n > 0) k.earned += n;
        saveOtherKid(k); render(); return showModal(`<h2>Done</h2><p>${esc(k.name)} now has <b>${k.coins} points</b>.</p><button class="btn" data-close>OK</button>`);
      }
      if (what === 'coins') k.coins += 100; if (what === 'freeze') k.freezes++; if (what === 'box') k.boxes++;
      saveOtherKid(k); return render();
    }
    if (d.redolevel) {
      const k = fixKid(S.kids.find((x) => x._id === d.redolevel)), dd = (await Store.get(dayPath(k._id, today()))) || { eng: {}, points: 0 };
      const untouched = (sec) => !sec || !(sec.st || []).some(Boolean);
      let n = 0;
      if (!dd.math || ['mcq', 'short', 'word'].every((p) => untouched(dd.math.parts[p]))) {
        const topics = dd.math ? dd.math.topics : MathQ.topicsFor(k.plan, k.level, today()), set = MathQ.dailySet(k._id + '|' + today() + '|' + Date.now(), k.level, topics, chM(k));
        dd.math = { topics, parts: { mcq: { qs: set.mcq, st: [] }, short: { qs: set.short, st: [] }, word: { qs: set.word, st: [] } } }; n++;
      }
      dd.eng = dd.eng || {};
      for (const c of English.COMPONENTS) if (untouched(dd.eng[c.id])) { dd.eng[c.id] = Object.assign(English.builtinSection(c.id, k._id + '|' + Date.now(), today(), chE(k)), { st: [] }); n++; }
      await Store.save(dayPath(k._id, today()), dd, 0);
      if (S.kid && S.kid._id === k._id) { S.day = Object.assign(dd, { _date: today() }); }
      return showModal(`<h2>Done</h2><p>${n ? `${n} of ${esc(k.name)}'s parts for today now use the new difficulty.` : 'Nothing changed.'} Parts your child has already started stay as they are.</p><button class="btn" data-close>OK</button>`);
    }
    if (d.delkid) {
      const k = S.kids.find((x) => x._id === d.delkid);
      return showModal(`<h2>Delete ${esc(k.name)}?</h2><p>Their city, points and streak will be gone for good.</p><div class="row" style="justify-content:center"><button class="btn coral" id="yesdel">Delete</button><button class="btn ghost" data-close>Keep</button></div>`, (m) => {
        m.querySelector('#yesdel').onclick = async () => { await Store.remove(kidPath(k._id)); S.kids = S.kids.filter((x) => x !== k); closeModal(); render(); };
      });
    }
    if (d.i !== undefined && S.view === 'city') return cityTap(+d.i);
    switch (d.act) {
      case 'addkid': return needParent(addKidFlow);
      case 'parent': return needParent(async () => { await refreshKids(); go('parent'); });
      case 'leaveparent': await Store.flushAll(); await refreshKids(); if (Store.mode === 'firebase') return enterKid(S.kids[0]._id); S.kid = null; return go('login');
      case 'logout': await Store.flushAll(); if (Store.mode === 'firebase') { await Store.auth.signOut(); Store.uid = null; S.kid = null; S.kids = []; S.authTab = 'in'; return go('signin'); } await refreshKids(); S.kid = null; return go('login');
      case 'openbox': return openBox();
      case 'buyfreeze': if (S.kid.coins >= S.settings.freezeCost && S.kid.freezes < 3) { S.kid.coins -= S.settings.freezeCost; S.kid.freezes++; saveKid(); rerenderCity(); } return;
      case 'expand': {
        const cost = 300 + (S.kid.city.w - 12) * 150;
        if (S.kid.city.w >= 24) return flash('Your land is as big as it can be!');
        if (S.kid.coins < cost) return flash(`You need ${cost} points to get more land.`);
        S.kid.coins -= cost; S.kid.city = City.expand(S.kid.city); saveKid(); return rerenderCity();
      }
      case 'sandbox': {
        const fake = Object.assign(newKid('Test', 'P2', COLORS[0], ''), { _id: '__sandbox', __sandbox: true, coins: 9999999, freezes: 0 });
        fake.city = City.newCity(); fake.city = City.expand(City.expand(fake.city));
        for (const id of City.SPECIALS) fake.inventory[id] = 999;
        S.sandboxPrev = { kid: S.kid, day: S.day }; S.kid = fake; S.cityTool = { mode: 'build', item: null, cat: 'homes' };
        return go('city');
      }
      case 'resetplan': { const k = S.kids.find((x) => x._id === S.pkid); k.plan = {}; saveOtherKid(k); return render(); }
      case 'redotoday': {
        const k = fixKid(S.kids.find((x) => x._id === S.pkid));
        const dd = await Store.get(dayPath(k._id, today())) || { eng: {}, points: 0 };
        const topics = MathQ.topicsFor(k.plan, k.level, today());
        const set = MathQ.dailySet(k._id + '|' + today() + '|' + Date.now(), k.level, topics, chM(k));
        dd.math = { topics, parts: { mcq: { qs: set.mcq, st: [] }, short: { qs: set.short, st: [] }, word: { qs: set.word, st: [] } } };
        Store.save(dayPath(k._id, today()), dd, 0);
        return showModal(`<h2>Done</h2><p>${esc(k.name)}'s Math for today now uses: ${topics.map((x) => esc(MathQ.T[x].name)).join(', ')}.</p><button class="btn" data-close>OK</button>`);
      }
      case 'pickmath': return needParent(pickMathTopics);
      case 'copybackup': {
        const data = { v: 1, settings: S.settings, kids: S.kids.map((k) => Object.assign({}, k)) };
        const code = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
        const ta = document.getElementById('backupcode'); if (ta) ta.value = code;
        flashParent('Your backup code is in the box. Copy it and keep it somewhere safe.');
        try { await navigator.clipboard.writeText(code); flashParent('Backup code copied. Paste it somewhere safe.'); } catch (err) { flashParent('Select the code in the box and copy it.'); }
        return;
      }
      case 'restorebackup': {
        const ta = document.getElementById('backupcode');
        try {
          const data = JSON.parse(decodeURIComponent(escape(atob(ta.value.trim()))));
          if (!data || !Array.isArray(data.kids)) throw new Error('bad');
          S.settings = Object.assign({}, DEFAULT_SETTINGS, data.settings || {}); saveSettings();
          for (const k of data.kids) { if (!k._id) continue; const kk = fixKid(k); Store.save(kidPath(kk._id), stripId(kk), 0); }
          await Store.flushAll(); await refreshKids();
          flashParent(`Restored ${data.kids.length} child${data.kids.length === 1 ? '' : 'ren'}.`);
        } catch (err) { flashParent('That backup code did not work. Check you pasted all of it.'); }
        return;
      }
      case 'fbpass': {
        const a = document.getElementById('np1').value, b2 = document.getElementById('np2').value;
        if (a.length < 6) return flashParent('The new password needs at least 6 characters.');
        if (a !== b2) return flashParent('The two passwords are not the same.');
        try { await Store.auth.currentUser.updatePassword(a); flashParent('Password changed.'); } catch (err) { flashParent(FB_ERRORS[err && err.code] || 'Could not change the password.'); }
        return;
      }
      case 'fbsignout': await Store.flushAll(); await Store.auth.signOut(); Store.uid = null; S.kid = null; S.kids = []; return go('signin');
      case 'changepin': S.settings.parentPin = ''; return needParent(() => render());
    }
  });
  $app.addEventListener('submit', (e) => {
    if (e.target.id === 'ansform') { e.preventDefault(); const v = e.target.querySelector('#ans').value; submit(v, v); }
  });
  $app.addEventListener('change', (e) => {
    const t = e.target, d = t.dataset;
    if (d.kf) {
      const k = fixKid(S.kids.find((x) => x._id === d.id));
      if (d.kf === 'pin' && t.value && !/^\d{4}$/.test(t.value)) { t.value = k.pin || ''; return; }
      k[d.kf] = d.kf === 'name' ? (t.value.trim() || k.name) : ['challenge', 'chMath', 'chEng'].includes(d.kf) ? Number(t.value) : t.value;
      saveOtherKid(k); render();
    }
    if (d.set) { S.settings[d.set] = t.type === 'checkbox' ? t.checked : Number(t.value); saveSettings(); }
  });
  window.addEventListener('store-local', () => { saveSettings(); for (const k of S.kids) Store.save(kidPath(k._id), stripId(k), 0); saveKid(); saveDay(); });
  window.addEventListener('store-error', () => {
    if (document.getElementById('saveerr')) return;
    const b = document.createElement('div'); b.className = 'banner'; b.id = 'saveerr'; b.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:60';
    b.textContent = Store.mode === 'firebase' ? 'Your last change could not be saved. Check the internet connection.' : 'Your last change could not be saved. Ask a grown-up to check this page is shared with you as "Can edit".';
    document.body.appendChild(b); setTimeout(() => b.remove(), 6000);
  });
  window.addEventListener('pagehide', () => Store.flushAll());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') Store.flushAll(); });

  function render() {
    const f = screens[S.view] || screens.login;
    if (!['login', 'parent', 'signin', 'setup'].includes(S.view) && !S.kid) { S.view = 'login'; }
    $app.innerHTML = (screens[S.view] || f)();
    if (City.liveAll) City.liveAll();
    if (S.view === 'run') { const inp = document.getElementById('ans'); if (inp && !inp.disabled) inp.focus({ preventScroll: true }); }
  }

  async function refreshKids() {
    try { S.kids = (await Store.list('kids')).map(fixKid); } catch (e) { }
  }

  // A new day while the page is open: reload today's set.
  setInterval(async () => { if (S.kid && S.day && S.day._date !== today()) { reconcile(S.kid); saveKid(); await loadDay(S.kid); freshTried = false; render(); } }, 60000);

  async function loadFamily() {
    try { S.settings = Object.assign({}, DEFAULT_SETTINGS, (await Store.get('family/settings')) || {}); } catch (e) { S.settings = Object.assign({}, DEFAULT_SETTINGS); }
    await refreshKids();
    if (Store.mode === 'firebase') {
      // One account = one child. Make their profile on first log-in, then go straight in.
      if (!S.kids.length) {
        const u = Store.auth.currentUser;
        const name = S.pendingName || (u && u.displayName) || ((u && u.email) || 'Player').split('@')[0];
        const k = Object.assign(newKid(name, 'P2', COLORS[Math.floor(Math.random() * COLORS.length)], ''), { _id: 'me' });
        S.kids = [k];
        Store.save(kidPath('me'), stripId(k), 0); await Store.flushAll();
      }
      S.pendingName = null;
      return enterKid(S.kids[0]._id);
    }
    S.view = 'login'; render();
  }

  // ---------- Firebase: each child logs in with their own username and password ----------
  const USER_RE = /^[a-z0-9_]{3,20}$/;
  const toEmail = (u) => u.trim().toLowerCase() + '@cityblaze.app';
  const FB_ERRORS = {
    'auth/invalid-email': 'Usernames can only use letters, numbers and _ .',
    'auth/missing-password': 'Please type your password.',
    'auth/weak-password': 'Your password needs at least 6 characters.',
    'auth/email-already-in-use': 'That username is taken. Try another one.',
    'auth/invalid-credential': 'The username or password is not right.',
    'auth/wrong-password': 'The username or password is not right.',
    'auth/user-not-found': 'There is no player with that username. Tap "New player? Sign up".',
    'auth/too-many-requests': 'Too many tries. Please wait a few minutes and try again.',
    'auth/network-request-failed': 'No internet connection. Check the Wi-Fi and try again.',
    'auth/operation-not-allowed': 'Email/Password sign-in is not switched on in Firebase yet.',
    'auth/requires-recent-login': 'Please log out and log in again, then change the password.',
  };
  S.authTab = 'in';
  screens.signin = () => {
    const up = S.authTab === 'up';
    return `<div class="login"><h1>City Blaze</h1><p class="sub">Learn every day. Earn points. Build your own city.</p>
    <form id="fbform" class="card" style="max-width:420px;margin:10px auto;width:calc(100% - 32px)" novalidate>
      <div class="tabs"><button type="button" class="chip ${up ? '' : 'on'}" data-fb="tabin">Log in</button><button type="button" class="chip ${up ? 'on' : ''}" data-fb="tabup">New player? Sign up</button></div>
      <h2>${up ? 'Create your account' : 'Welcome back!'}</h2>
      <div class="formgrid">
        ${up ? '<label>Your name (shown in your city)<input id="fbname" maxlength="20" autocomplete="off"></label>' : ''}
        <label>Username<input id="fbuser" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="20" placeholder="${up ? 'e.g. zoe_tan' : ''}"></label>
        <label>Password<input id="fbpass" type="password" autocomplete="${up ? 'new-password' : 'current-password'}"></label>
        ${up ? '<label>Type the password again<input id="fbpass2" type="password" autocomplete="new-password"></label><p class="hint">Use at least 6 characters. Ask a grown-up to write down your username and password.</p>' : ''}
        <p class="msg" id="fbmsg" style="color:var(--bad)"></p>
        <button class="btn big" type="submit">${up ? 'Create my account' : 'Log in'}</button>
        ${up ? '' : '<p class="hint">Forgot your password? Ask a grown-up to help.</p>'}
      </div></form></div>`;
  };
  screens.setup = () => `<div class="login"><h1>City Blaze</h1><div class="card" style="max-width:520px;margin:10px auto;width:calc(100% - 32px)"><h2>Almost ready</h2><p>Paste your Firebase settings into <b>firebase-config.js</b> and upload the site again.</p></div></div>`;
  async function fbSubmit() {
    const v = (id) => ((document.getElementById(id) || {}).value || '');
    const msg = document.getElementById('fbmsg');
    const say = (t) => { if (msg) msg.textContent = t; };
    const user = v('fbuser').trim().toLowerCase(), pass = v('fbpass');
    if (!USER_RE.test(user)) return say('Usernames need 3 to 20 letters or numbers (you can also use _ ).');
    if (pass.length < 6) return say('Your password needs at least 6 characters.');
    try {
      if (S.authTab === 'up') {
        const name = v('fbname').trim();
        if (!name) return say('Please type your name.');
        if (pass !== v('fbpass2')) return say('The two passwords are not the same.');
        S.pendingName = name;
        const cred = await Store.auth.createUserWithEmailAndPassword(toEmail(user), pass);
        try { await cred.user.updateProfile({ displayName: name }); } catch (e) { }
      } else {
        await Store.auth.signInWithEmailAndPassword(toEmail(user), pass);
      }
      Store.uid = Store.auth.currentUser.uid;
      await loadFamily();
    } catch (e) { say(FB_ERRORS[e && e.code] || ('Something went wrong: ' + ((e && e.message) || e))); }
  }
  document.addEventListener('submit', (e) => { if (e.target.id === 'fbform') { e.preventDefault(); fbSubmit(); } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fb]'); if (!b) return;
    e.preventDefault(); S.authTab = b.dataset.fb === 'tabup' ? 'up' : 'in'; render();
  });

  function showBootError(e) {
    $app.innerHTML = `<div class="loading"><div style="max-width:520px;padding:16px"><h1>City Blaze</h1><p>Sorry, the game could not start.</p><p style="background:rgba(0,0,0,.2);border-radius:12px;padding:10px;font-size:14px">${esc((e && (e.code || '')) + ' ' + ((e && e.message) || e))}</p><p>Please send a screenshot of this to the grown-up who set up City Blaze.</p></div></div>`;
  }
  window.addEventListener('error', (e) => { if (!S.booted) showBootError(e.error || e.message); });
  (async function boot() {
    try {
      const mode = await Store.init(12000);
      if (mode === 'needs-setup') { S.booted = true; S.view = 'setup'; return render(); }
      if (mode === 'firebase') {
        const u = await Promise.race([Store.currentUser(), U.sleep(8000).then(() => null)]);
        if (!u) { S.booted = true; S.view = 'signin'; return render(); }
      }
      S.booted = true;
      await loadFamily();
    } catch (e) { showBootError(e); }
  })();
}
