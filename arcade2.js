// More arcade games, and a different selection of games each day.
(function (G) {
  const A = G.Arcade, esc = (s) => U.esc(s);

  // Generic memory pairs game.
  function pairsGame(el, ctx, pairs, howto) {
    const r = ctx.rng, cards = r.shuffle(pairs.flatMap(([a, b], p) => [{ w: a, p }, { w: b, p }]));
    let open = [], done = new Set(), turns = 0, lock = false;
    function draw() {
      el.innerHTML = `<p class="howto">${howto} Pairs found: <b>${done.size} of ${pairs.length}</b></p>
        <div class="memgrid">${cards.map((c, i) => `<button class="mcard ${open.includes(i) || done.has(c.p) ? 'up' : ''} ${done.has(c.p) ? 'got' : ''}" data-i="${i}" style="font-size:${open.includes(i) || done.has(c.p) ? (String(c.w).length > 8 ? 15 : 20) : 24}px">${open.includes(i) || done.has(c.p) ? esc(c.w) : '?'}</button>`).join('')}</div>`;
      el.querySelectorAll('.mcard').forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i;
        if (lock || open.includes(i) || done.has(cards[i].p)) return;
        open.push(i); draw();
        if (open.length === 2) {
          turns++;
          if (cards[open[0]].p === cards[open[1]].p) { done.add(cards[open[0]].p); open = []; draw(); if (done.size === pairs.length) ctx.done(turns <= pairs.length + 4 ? 14 : 10, `All pairs found in ${turns} turns!`); }
          else { lock = true; setTimeout(() => { open = []; lock = false; draw(); }, 900); }
        }
      }));
    }
    draw();
  }

  function timesMatch(el, ctx) {
    const r = ctx.rng, seen = new Set(), pairs = [];
    while (pairs.length < 6) { const a = r.int(3, 9), b = r.int(3, 12); if (seen.has(a * b)) continue; seen.add(a * b); pairs.push([`${a} × ${b}`, String(a * b)]); }
    pairsGame(el, ctx, pairs, 'Match each sum to its answer.');
  }
  function clockMatch(el, ctx) {
    const r = ctx.rng, words = { 0: "o'clock", 15: 'quarter past', 30: 'half past', 45: 'quarter to' }, used = new Set(), pairs = [];
    while (pairs.length < 6) {
      const h = r.int(1, 12), m = r.pick([0, 15, 30, 45]), key = h + ':' + m; if (used.has(key)) continue; used.add(key);
      const say = m === 0 ? `${h} o'clock` : m === 45 ? `quarter to ${h === 12 ? 1 : h + 1}` : `${words[m]} ${h}`;
      pairs.push([say, `${h}:${String(m).padStart(2, '0')}`]);
    }
    pairsGame(el, ctx, pairs, 'Match the words to the time.');
  }
  function rhymes(el, ctx) {
    const R = [['cat', 'hat'], ['ball', 'tall'], ['bee', 'tree'], ['cake', 'lake'], ['moon', 'spoon'], ['king', 'ring'], ['frog', 'log'], ['boat', 'coat'], ['night', 'kite'], ['mouse', 'house'], ['bear', 'chair'], ['snake', 'rake'], ['star', 'car'], ['fish', 'dish']];
    pairsGame(el, ctx, ctx.rng.sample(R, 6), 'Find the words that rhyme.');
  }
  function plurals(el, ctx) {
    const P = [['child', 'children'], ['mouse', 'mice'], ['tooth', 'teeth'], ['knife', 'knives'], ['baby', 'babies'], ['goose', 'geese'], ['leaf', 'leaves'], ['foot', 'feet'], ['woman', 'women'], ['potato', 'potatoes'], ['sheep', 'sheep '], ['box', 'boxes'], ['wolf', 'wolves'], ['city', 'cities']];
    pairsGame(el, ctx, ctx.rng.sample(P, 6), 'Match each word to its plural (more than one).');
  }

  function coins(el, ctx) {
    const r = ctx.rng, COINS = [[10, '10¢'], [20, '20¢'], [50, '50¢'], [100, '$1'], [200, '$2'], [500, '$5']];
    let round = 0, total = 0, target, pts = 0, added = [];
    const money = (c) => '$' + (c / 100).toFixed(2);
    function next() { target = r.int(6, 45) * 10 + (r() < 0.4 ? 500 : 0); total = 0; added = []; draw(); }
    function draw(msg) {
      el.innerHTML = `<p class="howto">Round ${round + 1} of 4. Pay exactly <b style="font-size:22px">${money(target)}</b> using the coins and notes.</p>
        <div class="pad">${COINS.map(([v, l]) => `<button class="btn ${v >= 500 ? 'green' : 'sun'}" data-v="${v}" style="min-width:64px">${l}</button>`).join('')}</div>
        <p style="font-size:20px;font-weight:800;margin:14px 0">You have put in: ${money(total)}</p>
        <p class="hint">${added.map((v) => COINS.find((c) => c[0] === v)[1]).join(' + ') || 'Nothing yet'}</p>
        <div class="row"><button class="btn ghost" id="undo">Take one back</button><button class="btn" id="pay">Pay</button></div>${msg ? `<p class="msg">${msg}</p>` : ''}`;
      el.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { added.push(+b.dataset.v); total += +b.dataset.v; draw(); }));
      el.querySelector('#undo').onclick = () => { if (added.length) total -= added.pop(); draw(); };
      el.querySelector('#pay').onclick = () => {
        if (total === target) { pts += added.length <= 4 ? 4 : 3; round++; if (round >= 4) ctx.done(pts, 'Exactly right every time!'); else next(); }
        else draw(total > target ? `Too much! Take ${money(total - target)} back.` : `Not enough yet. You need ${money(target - total)} more.`);
      };
    }
    next();
  }

  function sequence(el, ctx) {
    const r = ctx.rng; let k = 0, pts = 0, tries = 2, seq;
    function make() {
      const t = r.int(0, 3), s = r.int(2, 60);
      if (t === 0) { const d = r.pick([25, 50, 100, 250]); seq = [0, 1, 2, 3, 4].map((i) => s * 10 + i * d); }
      else if (t === 1) { const d = r.pick([3, 4, 6, 7, 8, 9]); seq = [0, 1, 2, 3, 4].map((i) => 500 + s - i * d); }
      else if (t === 2) { const a = r.int(1, 5); seq = [0, 1, 2, 3, 4].map((i) => a * 2 ** i); }
      else { const a = r.int(1, 9); seq = [0, 1, 2, 3, 4].map((i) => a + (i * (i + 1)) / 2); }
      tries = 2;
    }
    function draw(msg) {
      el.innerHTML = `<p class="howto">Pattern ${k + 1} of 5. What comes next?</p><div class="big" style="font-family:Fredoka;font-size:30px;font-weight:700;margin:12px 0">${seq.slice(0, 4).join(', ')}, ?</div>
        <div class="row"><input id="ans" inputmode="numeric" autocomplete="off" aria-label="Next number" style="width:160px"><button class="btn" id="ok">Check</button></div><p class="tries">${tries} ${tries === 1 ? 'try' : 'tries'} left</p>${msg ? `<p class="msg">${msg}</p>` : ''}`;
      const inp = el.querySelector('#ans'); inp.focus(); inp.onkeydown = (e) => { if (e.key === 'Enter') el.querySelector('#ok').click(); };
      el.querySelector('#ok').onclick = () => {
        if (+inp.value === seq[4] && inp.value.trim()) { pts += tries === 2 ? 3 : 1; k++; if (k >= 5) return ctx.done(pts, 'Pattern master!'); make(); draw('Correct!'); }
        else { tries--; if (tries <= 0) { const a = seq[4]; k++; if (k >= 5) return ctx.done(pts, `The last answer was ${a}.`); make(); draw(`The answer was ${a}.`); } else draw('Not quite. Look at how the numbers change.'); }
      };
    }
    make(); draw();
  }

  const WS_WORDS = ['APPLE', 'TIGER', 'RIVER', 'CLOUD', 'PLANT', 'SMILE', 'TRAIN', 'HOUSE', 'BREAD', 'CHAIR', 'LIGHT', 'OCEAN', 'GRAPE', 'MOUSE', 'SNAKE', 'STONE', 'BEACH', 'MUSIC', 'PIZZA', 'ROBOT', 'CANDY', 'HONEY', 'KITE', 'BOOK', 'LAMP', 'DUCK', 'MILK', 'FROG', 'STAR', 'TREE'];
  function wordsearch(el, ctx) {
    const r = ctx.rng, N = 8;
    let grid, words, placed;
    for (let attempt = 0; attempt < 50; attempt++) {
      grid = Array.from({ length: N }, () => Array(N).fill('')); words = r.sample(WS_WORDS, 5); placed = [];
      let ok = true;
      for (const w of words) {
        let done = false;
        for (let t = 0; t < 100 && !done; t++) {
          const [dx, dy] = r.pick([[1, 0], [0, 1], [1, 1]]), x = r.int(0, N - 1 - dx * (w.length - 1)), y = r.int(0, N - 1 - dy * (w.length - 1));
          if ([...w].every((ch, i) => !grid[y + dy * i][x + dx * i] || grid[y + dy * i][x + dx * i] === ch)) { [...w].forEach((ch, i) => (grid[y + dy * i][x + dx * i] = ch)); placed.push({ w, x, y, dx, dy, found: false }); done = true; }
        }
        if (!done) { ok = false; break; }
      }
      if (ok) break;
    }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!grid[y][x]) grid[y][x] = 'ABCDEFGHIKLMNOPRSTUW'[r.int(0, 19)];
    let start = null;
    const key = (x, y) => y * N + x;
    function foundCells() { const s = new Set(); placed.filter((p) => p.found).forEach((p) => [...p.w].forEach((_, i) => s.add(key(p.x + p.dx * i, p.y + p.dy * i)))); return s; }
    function draw(msg) {
      const f = foundCells();
      el.innerHTML = `<p class="howto">Find the words. Tap the first letter, then the last letter. Words go across, down or diagonally.</p>
        <div class="topics">${placed.map((p) => `<span class="chip ${p.found ? 'on' : ''}">${p.w}</span>`).join('')}</div>
        <div style="display:grid;grid-template-columns:repeat(${N},44px);gap:3px;width:max-content">${grid.map((row, y) => row.map((ch, x) => `<button data-x="${x}" data-y="${y}" style="width:44px;height:44px;border-radius:8px;border:2px solid var(--line);font-family:Fredoka;font-size:20px;font-weight:700;background:${f.has(key(x, y)) ? 'var(--sun)' : start && start[0] === x && start[1] === y ? 'var(--sky)' : 'var(--card)'};color:${start && start[0] === x && start[1] === y ? '#fff' : 'inherit'}">${ch}</button>`).join('')).join('')}</div>${msg ? `<p class="msg">${msg}</p>` : ''}`;
      el.querySelectorAll('[data-x]').forEach((b) => (b.onclick = () => {
        const x = +b.dataset.x, y = +b.dataset.y;
        if (!start) { start = [x, y]; return draw(); }
        const hit = placed.find((p) => !p.found && ((p.x === start[0] && p.y === start[1] && p.x + p.dx * (p.w.length - 1) === x && p.y + p.dy * (p.w.length - 1) === y) || (p.x === x && p.y === y && p.x + p.dx * (p.w.length - 1) === start[0] && p.y + p.dy * (p.w.length - 1) === start[1])));
        start = null;
        if (hit) { hit.found = true; if (placed.every((p) => p.found)) return ctx.done(12, 'You found every word!'); draw(`You found ${hit.w}!`); }
        else draw('Not a word. Try again.');
      }));
    }
    draw();
  }

  const SENTENCES = ['The cat is sleeping under the table.', 'My brother likes to eat noodles.', 'We went to the zoo last Sunday.', 'Please close the door when you leave.', 'The children are playing in the park.', 'She always brushes her teeth before bed.', 'Our teacher read us a funny story.', 'The bus was late because of the rain.', 'I will help my mother wash the dishes.', 'Grandpa waters the plants every morning.', 'The little bird flew over the tall tree.', 'Can you lend me your red pencil?'];
  function sentence(el, ctx) {
    const r = ctx.rng, list = r.sample(SENTENCES, 4);
    let k = 0, picked = [], tiles, misses = 0;
    function setup() { const words = list[k].replace(/[.?]$/, '').split(' '); do { tiles = r.shuffle(words.map((w, i) => ({ w, i }))); } while (tiles.every((t, i) => t.i === i)); picked = []; }
    function draw(msg) {
      const end = list[k].slice(-1);
      el.innerHTML = `<p class="howto">Sentence ${k + 1} of 4. Tap the words in the right order.</p>
        <div class="ask" style="min-height:56px;font-size:20px;font-weight:800">${picked.map((t) => esc(t.w)).join(' ')}${picked.length === tiles.length ? end : ''}</div>
        <div class="tiles" style="margin-top:12px">${tiles.map((t, j) => `<button class="tile" data-j="${j}" style="width:auto;padding:0 14px;font-size:20px" ${picked.includes(t) ? 'disabled' : ''}>${esc(t.w)}</button>`).join('')}</div>
        <div class="row"><button class="btn ghost" id="undo">Undo</button></div>${msg ? `<p class="msg">${msg}</p>` : ''}`;
      el.querySelectorAll('.tile').forEach((b) => (b.onclick = () => {
        picked.push(tiles[+b.dataset.j]);
        if (picked.length === tiles.length) {
          if (picked.map((t) => t.w).join(' ') === list[k].replace(/[.?]$/, '')) { k++; if (k >= 4) return ctx.done(Math.max(6, 14 - misses * 2), 'Great sentences!'); setup(); draw('Correct!'); }
          else { misses++; picked = []; draw('Not quite. Try again!'); }
        } else draw();
      }));
      el.querySelector('#undo').onclick = () => { picked.pop(); draw(); };
    }
    setup(); draw();
  }

  const SPELL = [['beautiful', 'very pretty'], ['library', 'a place to borrow books'], ['February', 'the second month'], ['Wednesday', 'the day after Tuesday'], ['necessary', 'needed'], ['different', 'not the same'], ['favourite', 'the one you like best'], ['tomorrow', 'the day after today'], ['because', 'for the reason that'], ['friend', 'someone you like to play with'], ['surprise', 'something you did not expect'], ['answer', 'a reply to a question'], ['island', 'land with water all around'], ['science', 'the study of how things work'], ['restaurant', 'a place to buy and eat meals'], ['neighbour', 'a person who lives next door'], ['vegetable', 'carrot, spinach or pea'], ['temperature', 'how hot or cold it is']];
  function spelling(el, ctx) {
    const r = ctx.rng, list = r.sample(SPELL, 5);
    let k = 0, tries = 2, pts = 0;
    const masked = (w) => [...w].map((ch, i) => (i === 0 || (i * 7 + w.length) % 3 === 0 ? ch : '_')).join(' ');
    function draw(msg) {
      const [w, clue] = list[k];
      el.innerHTML = `<p class="howto">Word ${k + 1} of 5. Clue: <b>${esc(clue)}</b></p><div style="font-family:Fredoka;font-size:30px;letter-spacing:4px;margin:12px 0">${esc(masked(w))}</div>
        <div class="row"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Spell the word" style="width:220px"><button class="btn" id="ok">Check</button></div><p class="tries">${tries} ${tries === 1 ? 'try' : 'tries'} left</p>${msg ? `<p class="msg">${msg}</p>` : ''}`;
      const inp = el.querySelector('#ans'); inp.focus(); inp.onkeydown = (e) => { if (e.key === 'Enter') el.querySelector('#ok').click(); };
      el.querySelector('#ok').onclick = () => {
        if (inp.value.trim().toLowerCase() === w.toLowerCase()) { pts += tries === 2 ? 3 : 1; k++; tries = 2; if (k >= 5) return ctx.done(pts, 'Super speller!'); draw('Correct!'); }
        else { tries--; if (tries <= 0) { k++; tries = 2; if (k >= 5) return ctx.done(pts, `The last word was "${w}".`); draw(`The word was "${w}".`); } else draw('Not quite. Check each letter.'); }
      };
    }
    draw();
  }

  const icon = (txt, bg) => `<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="4" y="8" width="56" height="48" rx="12" fill="${bg}" stroke="#2c3e63" stroke-width="2.5"/><text x="32" y="40" font-size="${txt.length > 3 ? 14 : 20}" font-weight="800" text-anchor="middle" fill="#2c3e63" font-family="Fredoka,sans-serif">${txt}</text></svg>`;
  Object.assign(A.ART, { times: icon('7×8', '#ffd76a'), clock: icon('3:15', '#8fd0ff'), coins: icon('$', '#ffd23f'), seq: icon('2,4,?', '#ffb3c7'), ws: icon('ABC', '#c9e59a'), sent: icon('a b c', '#ffd76a'), rhyme: icon('cat hat', '#8fd0ff'), plural: icon('mice', '#ffb3c7'), spell: icon('b_e', '#e7d9ff') });
  A.GAMES.push(
    { id: 'timesmatch', zone: 'math', name: 'Times table match', blurb: 'Match each times sum to its answer.', run: timesMatch, art: 'times' },
    { id: 'clockmatch', zone: 'math', name: 'Clock match', blurb: 'Match "quarter past 3" to 3:15 and more.', run: clockMatch, art: 'clock' },
    { id: 'coins', zone: 'math', name: 'Pay exactly', blurb: 'Use coins and notes to pay the exact amount.', run: coins, art: 'coins' },
    { id: 'sequence', zone: 'math', name: 'Number patterns', blurb: 'Work out what comes next.', run: sequence, art: 'seq' },
    { id: 'wordsearch', zone: 'english', name: 'Word search', blurb: 'Find 5 hidden words in the letter grid.', run: wordsearch, art: 'ws' },
    { id: 'sentence', zone: 'english', name: 'Sentence builder', blurb: 'Put the words in the right order.', run: sentence, art: 'sent' },
    { id: 'rhymes', zone: 'english', name: 'Rhyme match', blurb: 'Find the pairs of rhyming words.', run: rhymes, art: 'rhyme' },
    { id: 'plurals', zone: 'english', name: 'Plural pairs', blurb: 'Match each word to its plural.', run: plurals, art: 'plural' },
    { id: 'spelling', zone: 'english', name: 'Spelling bee', blurb: 'Fill in the missing letters of tricky words.', run: spelling, art: 'spell' },
  );
  A.pairsGame = pairsGame;
  // Three Math and three English games each day, different from the day before.
  A.todays = function (date) {
    const n = U.dayIndex(date), out = [];
    for (const z of ['math', 'english']) {
      const pool = A.GAMES.filter((g) => g.zone === z), order = U.rng('arcade-order-' + z).shuffle(pool);
      for (let i = 0; i < 3; i++) out.push(order[(n * 3 + i) % order.length]);
    }
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);

// More colouring pictures, and parent-chosen games.
(function (G) {
  const A = G.Arcade, c = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, e = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`;
  A.PICS.push(
    { name: 'Butterfly', regions: [['bg', 'M0 0H400V300H0z'], ['wl1', 'M200 150C150 40 60 50 80 130C90 170 160 165 200 150z'], ['wl2', 'M200 150C160 170 90 200 110 250C130 280 185 230 200 150z'], ['wr1', 'M200 150C250 40 340 50 320 130C310 170 240 165 200 150z'], ['wr2', 'M200 150C240 170 310 200 290 250C270 280 215 230 200 150z'], ['s1', c(120, 115, 16)], ['s2', c(280, 115, 16)], ['s3', c(140, 225, 12)], ['s4', c(260, 225, 12)], ['body', e(200, 160, 10, 70)], ['head', c(200, 82, 14)]] },
    { name: 'Cat', regions: [['bg', 'M0 0H400V300H0z'], ['floor', 'M0 250H400V300H0z'], ['tail', 'M270 230C340 230 350 150 320 130C315 150 320 200 265 205z'], ['body', e(220, 210, 70, 50)], ['ear1', 'M140 95L150 45L180 80z'], ['ear2', 'M220 80L250 45L260 95z'], ['head', c(200, 115, 55)], ['eye1', c(180, 105, 9)], ['eye2', c(220, 105, 9)], ['nose', 'M193 125H207L200 134z'], ['ball', c(90, 240, 25)]] },
    { name: 'Car', regions: [['sky', 'M0 0H400V220H0z'], ['road', 'M0 220H400V300H0z'], ['cloud', 'M60 70a25 25 0 0 1 45-15a25 25 0 0 1 45 10a20 20 0 0 1 0 35H70a22 22 0 0 1-10-30z'], ['body', 'M50 200V160Q50 145 70 145H330Q350 145 350 165V200z'], ['top', 'M110 145L140 95H260L295 145z'], ['win1', 'M130 140L150 105H195V140z'], ['win2', 'M205 140V105H253L280 140z'], ['light', 'M335 160H350V175H335z'], ['wh1', c(120, 205, 28)], ['wh2', c(280, 205, 28)], ['hub1', c(120, 205, 10)], ['hub2', c(280, 205, 10)]] },
    { name: 'Flower pot', regions: [['bg', 'M0 0H400V300H0z'], ['table', 'M0 260H400V300H0z'], ['stem', 'M195 130H205V215H195z'], ['leaf1', 'M200 190C170 170 150 180 145 195C165 205 185 200 200 190z'], ['leaf2', 'M200 170C230 150 250 160 255 175C235 185 215 180 200 170z'], ['p1', c(200, 70, 25)], ['p2', c(240, 100, 25)], ['p3', c(225, 145, 25)], ['p4', c(175, 145, 25)], ['p5', c(160, 100, 25)], ['mid', c(200, 108, 22)], ['pot', 'M150 210H250L235 262H165z'], ['rim', 'M140 205H260V222H140z']] },
    { name: 'Boat', regions: [['sky', 'M0 0H400V200H0z'], ['sun', c(70, 60, 30)], ['sea', 'M0 200H400V300H0z'], ['sail1', 'M205 40V170H300z'], ['sail2', 'M195 60V170H120z'], ['mast', 'M196 35H204V175H196z'], ['hull', 'M90 175H320L285 225H125z'], ['wave', 'M0 250Q50 235 100 250T200 250T300 250T400 250V265H0z'], ['flag', 'M204 35L235 45L204 55z']] },
    { name: 'Ice cream', regions: [['bg', 'M0 0H400V300H0z'], ['cone', 'M160 150H240L200 285z'], ['s1', c(175, 135, 35)], ['s2', c(225, 135, 35)], ['s3', c(200, 90, 38)], ['cherry', c(200, 48, 12)], ['drip', 'M150 150Q160 175 170 150z'], ['sprk', 'M210 70H226V78H210z']] },
  );
  // Daily selection: the parent's chosen games, or 3 Math + 3 English that change every day. Colouring is always there.
  const rot = A.todays;
  A.todays = function (date, chosen) {
    let list = chosen && chosen.length ? A.GAMES.filter((g) => chosen.includes(g.id)) : rot(date);
    if (!list.some((g) => g.id === 'colour')) list = list.concat(A.GAMES.filter((g) => g.id === 'colour'));
    return list;
  };
})(typeof window !== 'undefined' ? window : globalThis);
