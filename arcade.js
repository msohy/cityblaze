// Arcade games: Math (sudoku, convenience store, speed sums) and English (spot the difference, colouring, word scramble, memory match).
(function (G) {
  const esc = (s) => U.esc(s);
  const money = (c) => '$' + (c / 100).toFixed(2);
  const parseMoney = (s) => { const v = parseFloat(String(s).replace(/[^0-9.]/g, '')); return isFinite(v) ? Math.round(v * 100) : NaN; };

  // ---------- Mini sudoku ----------
  function sudoku(el, ctx) {
    const r = ctx.rng;
    let g = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
    const perm = r.shuffle([1, 2, 3, 4]);
    g = g.map((row) => row.map((v) => perm[v - 1]));
    if (r() < 0.5) g = [g[1], g[0], g[2], g[3]];
    if (r() < 0.5) g = [g[2], g[3], g[0], g[1]];
    if (r() < 0.5) g = g.map((row) => [row[1], row[0], row[2], row[3]]);
    if (r() < 0.5) g = g[0].map((_, c) => g.map((row) => row[c]));
    const sol = g.flat();
    const holes = new Set(r.sample([...Array(16).keys()], ctx.level === 'P3' ? 10 : 7));
    const cur = sol.map((v, i) => (holes.has(i) ? 0 : v));
    let sel = [...holes][0];
    function draw() {
      const bad = new Set();
      for (let i = 0; i < 16; i++) if (cur[i]) {
        const rr = Math.floor(i / 4), cc = i % 4, br = rr - (rr % 2), bc = cc - (cc % 2);
        for (let j = 0; j < 16; j++) if (j !== i && cur[j] === cur[i]) {
          const r2 = Math.floor(j / 4), c2 = j % 4;
          if (r2 === rr || c2 === cc || (r2 - (r2 % 2) === br && c2 - (c2 % 2) === bc)) bad.add(i);
        }
      }
      el.innerHTML = `<p class="howto">Fill the grid so that every row, every column and every 2 × 2 box has the numbers 1, 2, 3 and 4.</p>
        <div class="sudoku">${cur.map((v, i) => `<button class="sc ${holes.has(i) ? 'open' : 'fixed'} ${i === sel ? 'sel' : ''} ${bad.has(i) ? 'bad' : ''} ${i % 4 === 1 ? 'rb' : ''} ${Math.floor(i / 4) === 1 ? 'bb' : ''}" data-i="${i}" ${holes.has(i) ? '' : 'disabled'}>${v || ''}</button>`).join('')}</div>
        <div class="pad">${[1, 2, 3, 4].map((n) => `<button class="btn" data-n="${n}">${n}</button>`).join('')}<button class="btn ghost" data-n="0">Clear</button></div>`;
      el.querySelectorAll('.sc.open').forEach((b) => (b.onclick = () => { sel = +b.dataset.i; draw(); }));
      el.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => {
        if (sel == null) return; cur[sel] = +b.dataset.n; draw();
        if (cur.every((v, i) => v === sol[i])) ctx.done(15, 'You solved the sudoku!');
      }));
    }
    draw();
  }

  // ---------- Convenience store ----------
  const GOODS = [
    ['Bread', 240, 'box', '#e3a55a'], ['Milk', 180, 'bottle', '#f2f2f2'], ['Eggs', 320, 'box', '#fff1c9'], ['Apple', 60, 'round', '#e8453d'], ['Banana', 50, 'stick', '#ffd23f'],
    ['Juice', 150, 'bottle', '#ff9f1a'], ['Biscuits', 210, 'box', '#c98b4a'], ['Ice cream', 190, 'cone', '#ff9ccf'], ['Chips', 130, 'bag', '#3d7fd9'], ['Sweets', 80, 'bag', '#b57bff'],
    ['Notebook', 250, 'box', '#2fae5b'], ['Pencil', 70, 'stick', '#ffb347'], ['Water', 100, 'bottle', '#8fd3ff'], ['Sandwich', 350, 'tri', '#f6d28b'], ['Orange', 70, 'round', '#ff9f1a'],
  ];
  function goodSvg(shape, c) {
    const s = {
      box: `<rect x="12" y="14" width="40" height="38" rx="4" fill="${c}" stroke="#2c3e63" stroke-width="2"/><rect x="18" y="24" width="28" height="12" rx="2" fill="#fff" opacity=".8"/>`,
      bottle: `<rect x="26" y="6" width="12" height="8" fill="#3d7fd9" stroke="#2c3e63" stroke-width="2"/><path d="M22 14h20l4 8v32a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V22z" fill="${c}" stroke="#2c3e63" stroke-width="2"/><rect x="18" y="30" width="28" height="10" fill="#fff" opacity=".7"/>`,
      round: `<circle cx="32" cy="36" r="18" fill="${c}" stroke="#2c3e63" stroke-width="2"/><path d="M32 18 q2 -8 8 -10" stroke="#6b4423" stroke-width="3" fill="none"/><ellipse cx="40" cy="12" rx="5" ry="3" fill="#3fa34d"/>`,
      stick: `<path d="M14 46 C 24 54, 44 50, 52 18" stroke="#2c3e63" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M14 46 C 24 54, 44 50, 52 18" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
      cone: `<polygon points="22,32 42,32 32,58" fill="#e3a55a" stroke="#2c3e63" stroke-width="2"/><circle cx="32" cy="26" r="12" fill="${c}" stroke="#2c3e63" stroke-width="2"/>`,
      bag: `<path d="M16 10h32l-3 6 3 6v26l-3 6 3 6H16l3-6-3-6V22l3-6z" fill="${c}" stroke="#2c3e63" stroke-width="2"/><circle cx="32" cy="34" r="8" fill="#fff" opacity=".8"/>`,
      tri: `<polygon points="10,50 54,50 32,14" fill="${c}" stroke="#2c3e63" stroke-width="2"/><path d="M16 44h32" stroke="#3fa34d" stroke-width="4"/>`,
    }[shape];
    return `<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true">${s}</svg>`;
  }
  function store(el, ctx) {
    const r = ctx.rng;
    let round = 0, coins = 0;
    function newRound() {
      const n = ctx.level === 'P3' ? r.int(3, 4) : r.int(2, 3);
      const list = r.sample(GOODS, n).map((g) => ({ g, qty: ctx.level === 'P3' && r() < 0.35 ? 2 : 1 }));
      const total = list.reduce((s, x) => s + x.g[1] * x.qty, 0);
      const pay = total <= 500 ? 500 : 1000;
      const basket = {};
      let step = 'shop', tries = 2;
      function draw(msg) {
        const inBasket = Object.entries(basket).filter(([, q]) => q > 0);
        const listOk = list.every((x) => (basket[x.g[0]] || 0) === x.qty) && inBasket.length === list.length;
        el.innerHTML = `<div class="storehead"><b>Round ${round + 1} of 3</b><span>Shopping list: ${list.map((x) => `${x.qty > 1 ? x.qty + ' × ' : ''}${esc(x.g[0])}`).join(', ')}</span></div>
          <div class="shelf">${GOODS.map((g) => `<button class="good" data-g="${esc(g[0])}" ${step !== 'shop' ? 'disabled' : ''}>${goodSvg(g[2], g[3])}<span>${esc(g[0])}</span><b>${money(g[1])}</b>${basket[g[0]] ? `<i>${basket[g[0]]}</i>` : ''}</button>`).join('')}</div>
          <div class="basket"><b>Basket:</b> ${inBasket.length ? inBasket.map(([k, q]) => `${q} × ${esc(k)} <button class="mini" data-rm="${esc(k)}" ${step !== 'shop' ? 'disabled' : ''}>remove</button>`).join(' · ') : 'empty'}</div>
          ${step === 'shop' ? `<button class="btn" id="checkout" ${listOk ? '' : 'disabled'}>Go to the cashier</button>${listOk ? '' : '<p class="hint">Put exactly the things on the list into your basket.</p>'}` : ''}
          ${step === 'total' ? `<div class="ask"><label for="ans">How much do you spend altogether?</label><div class="row"><span>$</span><input id="ans" inputmode="decimal" autocomplete="off" placeholder="0.00"><button class="btn" id="ok">Check</button></div><p class="tries">${tries} ${tries === 1 ? 'try' : 'tries'} left</p></div>` : ''}
          ${step === 'change' ? `<div class="ask"><p>You spend <b>${money(total)}</b>. You pay with a <b>${money(pay)}</b> note.</p><label for="ans">How much change do you get?</label><div class="row"><span>$</span><input id="ans" inputmode="decimal" autocomplete="off" placeholder="0.00"><button class="btn" id="ok">Check</button></div><p class="tries">${tries} ${tries === 1 ? 'try' : 'tries'} left</p></div>` : ''}
          ${msg ? `<p class="msg">${msg}</p>` : ''}`;
        el.querySelectorAll('.good').forEach((b) => (b.onclick = () => { basket[b.dataset.g] = (basket[b.dataset.g] || 0) + 1; draw(); }));
        el.querySelectorAll('[data-rm]').forEach((b) => (b.onclick = () => { basket[b.dataset.rm]--; draw(); }));
        const co = el.querySelector('#checkout'); if (co) co.onclick = () => { step = 'total'; tries = 2; draw(); };
        const ok = el.querySelector('#ok'), inp = el.querySelector('#ans');
        if (inp) { inp.focus(); inp.onkeydown = (e) => { if (e.key === 'Enter') ok.click(); }; }
        if (ok) ok.onclick = () => {
          const v = parseMoney(inp.value), want = step === 'total' ? total : pay - total;
          if (v === want) {
            coins += tries === 2 ? 4 : 2;
            if (step === 'total') { step = 'change'; tries = 2; draw('Correct!'); }
            else { round++; if (round >= 3) ctx.done(coins + 3, 'Shopping trip complete!'); else newRound(); }
          } else {
            tries--;
            if (tries <= 0) {
              const exp = step === 'total' ? `The total is ${list.map((x) => (x.qty > 1 ? x.qty + ' × ' : '') + money(x.g[1])).join(' + ')} = ${money(total)}.` : `${money(pay)} − ${money(total)} = ${money(pay - total)}.`;
              if (step === 'total') { step = 'change'; tries = 2; draw('Not quite. ' + exp); }
              else { round++; if (round >= 3) ctx.done(coins + 3, 'Shopping trip complete! ' + exp); else { newRound(); } }
            } else draw('Not quite, try again!');
          }
        };
      }
      draw();
    }
    newRound();
  }

  // ---------- Speed sums ----------
  function speed(el, ctx) {
    const r = ctx.rng;
    let score = 0, left = 60, q, timer;
    const tables = ctx.level === 'P3' ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : [2, 3, 4, 5, 10];
    function next() {
      const t = r.int(0, 2);
      if (t === 0) { const a = r.int(10, 80), b = r.int(5, 99 - a); q = [`${a} + ${b}`, a + b]; }
      else if (t === 1) { const a = r.int(20, 99), b = r.int(5, a - 1); q = [`${a} − ${b}`, a - b]; }
      else { const a = r.pick(tables), b = r.int(2, 10); q = r() < 0.7 ? [`${a} × ${b}`, a * b] : [`${a * b} ÷ ${a}`, b]; }
    }
    function start() {
      next();
      el.innerHTML = `<div class="speed"><div class="clockline"><span id="left">60</span> seconds · Score <b id="sc">0</b></div><div class="big" id="q">${q[0]}</div><input id="ans" inputmode="numeric" autocomplete="off" aria-label="Answer"><p class="hint">Type the answer. It moves on as soon as you get it right.</p></div>`;
      const inp = el.querySelector('#ans'); inp.focus();
      inp.oninput = () => { if (+inp.value === q[1] && inp.value.trim() !== '') { score++; el.querySelector('#sc').textContent = score; inp.value = ''; next(); el.querySelector('#q').textContent = q[0]; } };
      timer = setInterval(() => {
        left--; const l = el.querySelector('#left'); if (!l) { clearInterval(timer); return; }
        l.textContent = left;
        if (left <= 0) { clearInterval(timer); ctx.done(Math.min(20, 2 + score), `Time's up! You got ${score} right.`); }
      }, 1000);
    }
    el.innerHTML = `<p class="howto">Answer as many sums as you can in 60 seconds.</p><button class="btn big" id="go">Start</button>`;
    el.querySelector('#go').onclick = start;
    ctx.onExit(() => clearInterval(timer));
  }

  // ---------- Spot the difference ----------
  const SCENE_OBJS = [
    { t: 'sun', x: 340, y: 50, c: '#ffd23f' }, { t: 'cloud', x: 90, y: 50, c: '#ffffff' }, { t: 'cloud', x: 230, y: 35, c: '#ffffff' },
    { t: 'house', x: 110, y: 170, c: '#ffe3b3', c2: '#e8553d' }, { t: 'tree', x: 270, y: 180, c: '#3fa34d' }, { t: 'tree', x: 345, y: 195, c: '#3fa34d' },
    { t: 'car', x: 220, y: 255, c: '#3d7fd9' }, { t: 'flower', x: 40, y: 265, c: '#ff6b9a' }, { t: 'flower', x: 70, y: 275, c: '#ffd23f' }, { t: 'flower', x: 360, y: 270, c: '#b57bff' },
    { t: 'bird', x: 170, y: 80, c: '#2c3e63' }, { t: 'balloon', x: 310, y: 105, c: '#e8253d' }, { t: 'cat', x: 175, y: 215, c: '#ff9f1a' }, { t: 'kite', x: 40, y: 110, c: '#2fae5b' },
  ];
  const ALT = ['#e8253d', '#3d7fd9', '#2fae5b', '#b57bff', '#ff9f1a', '#ff6b9a', '#8a5a2b'];
  function drawObj(o) {
    const { x, y, c } = o;
    switch (o.t) {
      case 'sun': return `<circle cx="${x}" cy="${y}" r="24" fill="${c}" stroke="#e0a800" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<line x1="${x + 30 * Math.cos(a)}" y1="${y + 30 * Math.sin(a)}" x2="${x + 38 * Math.cos(a)}" y2="${y + 38 * Math.sin(a)}" stroke="#e0a800" stroke-width="3" stroke-linecap="round"/>`; }).join('');
      case 'cloud': return `<g fill="${c}" stroke="#b9c7d8" stroke-width="1.5"><circle cx="${x - 20}" cy="${y + 4}" r="14"/><circle cx="${x}" cy="${y - 6}" r="18"/><circle cx="${x + 22}" cy="${y + 4}" r="14"/></g>`;
      case 'house': return `<rect x="${x - 50}" y="${y - 30}" width="100" height="75" fill="${c}" stroke="#2c3e63" stroke-width="2"/><polygon points="${x - 60},${y - 28} ${x},${y - 80} ${x + 60},${y - 28}" fill="${o.c2}" stroke="#2c3e63" stroke-width="2"/><rect x="${x - 12}" y="${y + 5}" width="24" height="40" fill="#8a5a2b" stroke="#2c3e63" stroke-width="2"/>${o.nowin ? '' : `<rect x="${x - 42}" y="${y - 18}" width="22" height="20" fill="#bfe6ff" stroke="#2c3e63" stroke-width="2"/>`}<rect x="${x + 20}" y="${y - 18}" width="22" height="20" fill="#bfe6ff" stroke="#2c3e63" stroke-width="2"/>`;
      case 'tree': return `<rect x="${x - 6}" y="${y}" width="12" height="40" fill="#8a5a2b" stroke="#2c3e63" stroke-width="1.5"/><circle cx="${x}" cy="${y - 14}" r="30" fill="${c}" stroke="#25713a" stroke-width="2"/>${o.apple ? `<circle cx="${x - 10}" cy="${y - 18}" r="5" fill="#e8253d"/><circle cx="${x + 12}" cy="${y - 6}" r="5" fill="#e8253d"/>` : ''}`;
      case 'car': return `<rect x="${x - 40}" y="${y - 14}" width="80" height="22" rx="6" fill="${c}" stroke="#2c3e63" stroke-width="2"/><path d="M${x - 24} ${y - 14} l10 -16 h28 l10 16z" fill="${c}" stroke="#2c3e63" stroke-width="2"/><rect x="${x - 10}" y="${y - 27}" width="16" height="11" fill="#bfe6ff"/><circle cx="${x - 22}" cy="${y + 10}" r="9" fill="#333"/><circle cx="${x + 22}" cy="${y + 10}" r="9" fill="#333"/>`;
      case 'flower': return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 22}" stroke="#2f8a3b" stroke-width="3"/>` + [0, 1, 2, 3, 4].map((i) => { const a = i * 2 * Math.PI / 5; return `<circle cx="${x + 8 * Math.cos(a)}" cy="${y + 8 * Math.sin(a)}" r="6" fill="${c}"/>`; }).join('') + `<circle cx="${x}" cy="${y}" r="4" fill="#fff6c2"/>`;
      case 'bird': return `<path d="M${x - 16} ${y} q8 -10 16 0 q8 -10 16 0" stroke="${c}" stroke-width="3" fill="none"/>`;
      case 'balloon': return `<ellipse cx="${x}" cy="${y}" rx="16" ry="20" fill="${c}" stroke="#2c3e63" stroke-width="1.5"/><path d="M${x} ${y + 20} q-6 14 2 30" stroke="#2c3e63" fill="none"/>`;
      case 'cat': return `<ellipse cx="${x}" cy="${y + 8}" rx="16" ry="12" fill="${c}" stroke="#2c3e63" stroke-width="1.5"/><circle cx="${x + 14}" cy="${y - 8}" r="10" fill="${c}" stroke="#2c3e63" stroke-width="1.5"/><polygon points="${x + 6},${y - 14} ${x + 8},${y - 24} ${x + 14},${y - 17}" fill="${c}" stroke="#2c3e63"/><polygon points="${x + 16},${y - 17} ${x + 21},${y - 24} ${x + 23},${y - 13}" fill="${c}" stroke="#2c3e63"/><path d="M${x - 16} ${y + 6} q-14 -4 -10 -18" stroke="${c}" stroke-width="4" fill="none"/>`;
      case 'kite': return `<polygon points="${x},${y - 22} ${x + 16},${y} ${x},${y + 24} ${x - 16},${y}" fill="${c}" stroke="#2c3e63" stroke-width="1.5"/><path d="M${x} ${y + 24} q10 20 -4 40 q-10 14 6 26" stroke="#2c3e63" fill="none"/>`;
    }
    return '';
  }
  function sceneSvg(objs, id) {
    return `<svg viewBox="0 0 400 300" class="scene" id="${id}" role="img" aria-label="Picture"><rect width="400" height="300" fill="#bfe6ff"/><rect y="215" width="400" height="85" fill="#8fd16a"/><rect y="245" width="400" height="30" fill="#9aa4b2"/>${objs.map(drawObj).join('')}</svg>`;
  }
  function spot(el, ctx) {
    const r = ctx.rng;
    const left = SCENE_OBJS.map((o) => Object.assign({}, o));
    const right = left.map((o) => Object.assign({}, o));
    const idx = r.sample([...left.keys()], 5);
    const diffs = idx.map((i) => {
      const o = right[i], kind = r.pick(o.t === 'house' ? ['window', 'colour2'] : o.t === 'tree' ? ['apple', 'gone'] : ['colour', 'gone', 'colour']);
      if (kind === 'colour') o.c = r.pick(ALT.filter((c) => c !== o.c));
      else if (kind === 'colour2') o.c2 = r.pick(ALT.filter((c) => c !== o.c2));
      else if (kind === 'window') o.nowin = true;
      else if (kind === 'apple') o.apple = true;
      else o.gone = true;
      return { x: o.x, y: o.t === 'house' ? o.y - 20 : o.y, found: false };
    });
    let misses = 0;
    function draw() {
      const found = diffs.filter((d) => d.found).length;
      const rings = diffs.filter((d) => d.found).map((d) => `<circle cx="${d.x}" cy="${d.y}" r="32" fill="none" stroke="#e8253d" stroke-width="4"/>`).join('');
      el.innerHTML = `<p class="howto">Find 5 differences. Tap them on the second picture. Found: <b>${found} of 5</b></p>
        <div class="scenes">${sceneSvg(left, 'sl').replace('</svg>', rings + '</svg>')}${sceneSvg(right.filter((o) => !o.gone), 'sr').replace('</svg>', rings + '</svg>')}</div>`;
      const sr = el.querySelector('#sr');
      sr.onclick = (e) => {
        const b = sr.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width) * 400, y = ((e.clientY - b.top) / b.height) * 300;
        const d = diffs.find((d) => !d.found && Math.hypot(d.x - x, d.y - y) < 40);
        if (d) { d.found = true; draw(); if (diffs.every((d) => d.found)) ctx.done(Math.max(8, 15 - misses), 'You found all 5 differences!'); }
        else misses++;
      };
    }
    draw();
  }

  // ---------- Colouring ----------
  const PICS = [
    { name: 'House', regions: [
      ['sky', 'M0 0H400V210H0z'], ['sun', 'M330 60m-30 0a30 30 0 1 0 60 0a30 30 0 1 0 -60 0'], ['grass', 'M0 210H400V300H0z'],
      ['wall', 'M90 130H250V250H90z'], ['roof', 'M75 132L170 60L265 132z'], ['door', 'M150 185H190V250H150z'], ['win1', 'M105 150H140V180H105z'], ['win2', 'M200 150H235V180H200z'],
      ['trunk', 'M310 170H330V250H310z'], ['crown', 'M320 150m-45 0a45 40 0 1 0 90 0a45 40 0 1 0 -90 0'], ['path', 'M150 250H190L210 300H130z'] ] },
    { name: 'Fish', regions: [
      ['water', 'M0 0H400V300H0z'], ['body', 'M200 150m-110 0a110 70 0 1 0 220 0a110 70 0 1 0 -220 0'], ['tail', 'M300 150L380 90L370 150L380 210z'],
      ['fin', 'M180 82Q210 30 250 90z'], ['fin2', 'M190 218Q215 260 245 212z'], ['eye', 'M135 130m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0'], ['stripe', 'M200 82Q185 150 200 218L225 216Q210 150 225 84z'],
      ['b1', 'M60 60m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0'], ['b2', 'M40 110m-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0'], ['weed', 'M20 300Q40 240 20 200Q50 240 45 300z'], ['sand', 'M0 270Q200 250 400 270V300H0z'] ] },
    { name: 'Rocket', regions: [
      ['space', 'M0 0H400V300H0z'], ['planet', 'M80 80m-45 0a45 45 0 1 0 90 0a45 45 0 1 0 -90 0'], ['ring', 'M20 90Q80 60 140 70Q80 100 20 90z'],
      ['body', 'M240 30Q290 80 280 220H200Q190 80 240 30z'], ['window', 'M240 110m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0'], ['finl', 'M200 170L165 240H202z'], ['finr', 'M280 170L315 240H278z'],
      ['flame', 'M210 222L240 295L270 222z'], ['star1', 'M340 50l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z'], ['star2', 'M60 220l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z'] ] },
  ];
  const PALETTE = ['#e8253d', '#ff9f1a', '#ffd23f', '#2fae5b', '#8fd16a', '#58b8f0', '#3d7fd9', '#b57bff', '#ff6b9a', '#8a5a2b', '#ffffff', '#2c3e63'];
  function colouring(el, ctx) {
    let pic = PICS[ctx.rng.int(0, PICS.length - 1)], color = PALETTE[0], fills = {};
    function draw() {
      el.innerHTML = `<div class="picks">${PICS.map((p, i) => `<button class="chip ${p === pic ? 'on' : ''}" data-p="${i}">${p.name}</button>`).join('')}</div>
        <svg viewBox="0 0 400 300" class="colour" role="img" aria-label="Colouring picture">${pic.regions.map(([id, d]) => `<path d="${d}" data-r="${id}" fill="${fills[id] || '#fff'}" stroke="#2c3e63" stroke-width="3" stroke-linejoin="round"/>`).join('')}</svg>
        <div class="palette">${PALETTE.map((c) => `<button class="sw ${c === color ? 'on' : ''}" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div>
        <div class="row"><button class="btn ghost" id="clr">Start again</button><button class="btn" id="fin">I'm finished</button></div>`;
      el.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { pic = PICS[+b.dataset.p]; fills = {}; draw(); }));
      el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { color = b.dataset.c; el.querySelectorAll('.sw').forEach((s) => s.classList.toggle('on', s === b)); }));
      el.querySelectorAll('[data-r]').forEach((p) => (p.onclick = () => { fills[p.dataset.r] = color; p.setAttribute('fill', color); }));
      el.querySelector('#clr').onclick = () => { fills = {}; draw(); };
      el.querySelector('#fin').onclick = () => {
        const n = Object.keys(fills).length;
        if (n < Math.ceil(pic.regions.length * 0.7)) { el.querySelector('#fin').textContent = `Colour ${Math.ceil(pic.regions.length * 0.7) - n} more parts first`; return; }
        ctx.done(10, 'What a lovely picture!');
      };
    }
    draw();
  }

  // ---------- Word scramble ----------
  const WORDS = [['garden', 'a place where flowers grow'], ['rabbit', 'an animal with long ears'], ['library', 'a place to borrow books'], ['umbrella', 'keeps you dry in the rain'], ['teacher', 'a person who teaches'],
    ['kitchen', 'where food is cooked'], ['pencil', 'used for writing'], ['bicycle', 'has two wheels and pedals'], ['rainbow', 'colours in the sky after rain'], ['elephant', 'a big grey animal with a trunk'],
    ['window', 'you look out of it'], ['breakfast', 'the first meal of the day'], ['brave', 'not afraid'], ['tiny', 'very small'], ['whisper', 'speak very softly'], ['happy', 'feeling glad'],
    ['school', 'where you learn'], ['planet', 'Earth is one'], ['dragon', 'a fire-breathing creature in stories'], ['castle', 'a king lives here'], ['friend', 'someone you like to play with'], ['orange', 'a fruit and a colour']];
  function scramble(el, ctx) {
    const r = ctx.rng, list = r.sample(WORDS.filter(([w]) => (ctx.level === 'P3' ? true : w.length <= 7)), 5);
    let k = 0, picked = [], tiles, misses = 0;
    function setup() { const w = list[k][0]; do { tiles = r.shuffle(w.split('').map((ch, i) => ({ ch, i }))); } while (tiles.map((t) => t.ch).join('') === w); picked = []; }
    function draw(msg) {
      const w = list[k][0];
      el.innerHTML = `<p class="howto">Word ${k + 1} of 5. Clue: <b>${esc(list[k][1])}</b></p>
        <div class="slots">${w.split('').map((_, i) => `<span>${picked[i] ? picked[i].ch : ''}</span>`).join('')}</div>
        <div class="tiles">${tiles.map((t, j) => `<button class="tile" data-j="${j}" ${picked.includes(t) ? 'disabled' : ''}>${t.ch}</button>`).join('')}</div>
        <div class="row"><button class="btn ghost" id="undo">Undo</button></div>${msg ? `<p class="msg">${msg}</p>` : ''}`;
      el.querySelectorAll('.tile').forEach((b) => (b.onclick = () => {
        picked.push(tiles[+b.dataset.j]);
        if (picked.length === w.length) {
          if (picked.map((t) => t.ch).join('') === w) { k++; if (k >= 5) return ctx.done(Math.max(6, 14 - misses), 'All 5 words unscrambled!'); setup(); draw('Correct!'); }
          else { misses++; picked = []; draw('Not quite. Try again!'); }
        } else draw();
      }));
      el.querySelector('#undo').onclick = () => { picked.pop(); draw(); };
    }
    setup(); draw();
  }

  // ---------- Opposites memory ----------
  const OPP = [['hot', 'cold'], ['big', 'small'], ['fast', 'slow'], ['happy', 'sad'], ['open', 'close'], ['early', 'late'], ['full', 'empty'], ['heavy', 'light'], ['noisy', 'quiet'], ['push', 'pull'], ['up', 'down'], ['day', 'night'], ['wet', 'dry'], ['strong', 'weak']];
  function memory(el, ctx) {
    const r = ctx.rng, pairs = r.sample(OPP, 6);
    const cards = r.shuffle(pairs.flatMap(([a, b], p) => [{ w: a, p }, { w: b, p }]));
    let open = [], done = new Set(), flips = 0, lock = false;
    function draw() {
      el.innerHTML = `<p class="howto">Turn over two cards. Find the pairs of opposites. Pairs found: <b>${done.size} of 6</b></p>
        <div class="memgrid">${cards.map((c, i) => `<button class="mcard ${open.includes(i) || done.has(c.p) ? 'up' : ''} ${done.has(c.p) ? 'got' : ''}" data-i="${i}">${open.includes(i) || done.has(c.p) ? esc(c.w) : '?'}</button>`).join('')}</div>`;
      el.querySelectorAll('.mcard').forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i;
        if (lock || open.includes(i) || done.has(cards[i].p)) return;
        open.push(i); draw();
        if (open.length === 2) {
          flips++;
          if (cards[open[0]].p === cards[open[1]].p) { done.add(cards[open[0]].p); open = []; draw(); if (done.size === 6) ctx.done(flips <= 10 ? 14 : 10, `All pairs found in ${flips} turns!`); }
          else { lock = true; setTimeout(() => { open = []; lock = false; draw(); }, 900); }
        }
      }));
    }
    draw();
  }

  const GAMES = [
    { id: 'store', zone: 'math', name: 'Convenience store', blurb: 'Shop from a list, add up the bill and work out your change.', run: store, art: 'store' },
    { id: 'sudoku', zone: 'math', name: 'Mini sudoku', blurb: 'Fill a 4 × 4 grid with 1 to 4.', run: sudoku, art: 'sudoku' },
    { id: 'speed', zone: 'math', name: 'Speed sums', blurb: 'How many sums can you do in 60 seconds?', run: speed, art: 'speed' },
    { id: 'spot', zone: 'english', name: 'Spot the difference', blurb: 'Find 5 differences between two pictures.', run: spot, art: 'spot' },
    { id: 'colour', zone: 'english', name: 'Colouring', blurb: 'Colour in a house, a fish or a rocket.', run: colouring, art: 'colour' },
    { id: 'scramble', zone: 'english', name: 'Word scramble', blurb: 'Put the letters in order to make the word.', run: scramble, art: 'scramble' },
    { id: 'memory', zone: 'english', name: 'Opposites match', blurb: 'Flip cards to find pairs of opposites.', run: memory, art: 'memory' },
  ];
  const ART = {
    store: goodSvg('bottle', '#ff9f1a'), sudoku: `<svg viewBox="0 0 64 64" width="54" height="54"><rect x="6" y="6" width="52" height="52" fill="#fff" stroke="#2c3e63" stroke-width="3"/><path d="M32 6V58M6 32H58" stroke="#2c3e63" stroke-width="3"/><path d="M19 6V58M45 6V58M6 19H58M6 45H58" stroke="#2c3e63"/><text x="12" y="17" font-size="10" font-weight="800" fill="#e8553d">1</text><text x="38" y="43" font-size="10" font-weight="800" fill="#3d7fd9">3</text><text x="25" y="56" font-size="10" font-weight="800" fill="#2fae5b">4</text></svg>`,
    speed: `<svg viewBox="0 0 64 64" width="54" height="54"><circle cx="32" cy="36" r="22" fill="#fff" stroke="#2c3e63" stroke-width="3"/><rect x="27" y="6" width="10" height="6" fill="#2c3e63"/><path d="M32 36 L42 24" stroke="#e8553d" stroke-width="4" stroke-linecap="round"/></svg>`,
    spot: `<svg viewBox="0 0 64 64" width="54" height="54"><circle cx="26" cy="26" r="16" fill="#bfe6ff" stroke="#2c3e63" stroke-width="4"/><path d="M38 38 L56 56" stroke="#2c3e63" stroke-width="7" stroke-linecap="round"/></svg>`,
    colour: `<svg viewBox="0 0 64 64" width="54" height="54"><path d="M12 52 L40 12 L50 20 L22 58z" fill="#ff6b9a" stroke="#2c3e63" stroke-width="2.5"/><path d="M12 52 L22 58 L10 60z" fill="#2c3e63"/><circle cx="48" cy="48" r="8" fill="#ffd23f" stroke="#2c3e63" stroke-width="2"/></svg>`,
    scramble: `<svg viewBox="0 0 64 64" width="54" height="54">${['C', 'A', 'T'].map((l, i) => `<rect x="${4 + i * 20}" y="${18 + (i % 2) * 8}" width="17" height="20" rx="3" fill="#ffd23f" stroke="#2c3e63" stroke-width="2"/><text x="${12.5 + i * 20}" y="${33 + (i % 2) * 8}" font-size="13" font-weight="800" text-anchor="middle" fill="#2c3e63">${l}</text>`).join('')}</svg>`,
    memory: `<svg viewBox="0 0 64 64" width="54" height="54"><rect x="6" y="10" width="24" height="34" rx="4" fill="#3d7fd9" stroke="#2c3e63" stroke-width="2.5"/><rect x="34" y="18" width="24" height="34" rx="4" fill="#fff" stroke="#2c3e63" stroke-width="2.5"/><text x="18" y="32" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">?</text><text x="46" y="40" font-size="9" font-weight="800" text-anchor="middle" fill="#2c3e63">hot</text></svg>`,
  };

  G.Arcade = { GAMES, ART, PICS };
})(typeof window !== 'undefined' ? window : globalThis);
