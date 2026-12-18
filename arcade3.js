// Ten more arcade games for 8-year-olds, and the two sets of games that take turns on alternate days.
(function (G) {
  const A = G.Arcade, esc = (s) => U.esc(s);
  const msgP = (m) => (m ? `<p class="msg">${m}</p>` : '');

  // ---------- Math ----------
  function make100(el, ctx) {
    const r = ctx.rng, used = new Set(), pairs = [];
    while (pairs.length < 6) { const a = r.int(11, 89); if (a === 50 || used.has(a) || used.has(100 - a)) continue; used.add(a); used.add(100 - a); pairs.push([String(a), String(100 - a)]); }
    A.pairsGame(el, ctx, pairs, 'Find two numbers that add up to 100.');
  }

  function pizzaSvg(n, k, size) {
    const R = 46, c = 50; let s = `<svg viewBox="0 0 100 100" width="${size || 150}" height="${size || 150}"><circle cx="50" cy="50" r="49" fill="#e3a55a" stroke="#2c3e63" stroke-width="2"/>`;
    for (let i = 0; i < n; i++) {
      const a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      const p = (a) => `${(c + R * Math.cos(a)).toFixed(2)} ${(c + R * Math.sin(a)).toFixed(2)}`;
      s += `<path d="M50 50 L${p(a1)} A${R} ${R} 0 0 1 ${p(a2)}z" fill="${i < k ? '#ffd23f' : '#fff3d6'}" stroke="#2c3e63" stroke-width="1.5"/>`;
      if (i < k) { const am = (a1 + a2) / 2; s += `<circle cx="${(c + 26 * Math.cos(am)).toFixed(1)}" cy="${(c + 26 * Math.sin(am)).toFixed(1)}" r="4" fill="#d9453d"/>`; }
    }
    return s + '</svg>';
  }
  function pizza(el, ctx) {
    const r = ctx.rng; let k = 0, pts = 0, tries = 2, q;
    function make() {
      const n = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), m = r.int(1, n - 1), kind = r.int(0, 2);
      const opts = new Set([`${m}/${n}`]);
      while (opts.size < 4) { const a = r.int(1, 11), b = r.pick([2, 3, 4, 5, 6, 8, 10, 12]); if (a < b) opts.add(`${a}/${b}`); }
      if (kind === 0) q = { ask: 'What fraction of the pizza has cheese and tomato (yellow)?', n, m, ans: `${m}/${n}` };
      else if (kind === 1) q = { ask: 'What fraction of the pizza is plain (no topping)?', n, m, ans: `${n - m}/${n}` };
      else q = { ask: `A customer wants ${m}/${n} of a pizza with topping. Which pizza is right?`, n, m, ans: `${m}/${n}`, pick: true };
      if (kind === 1) { opts.delete(`${m}/${n}`); opts.add(`${n - m}/${n}`); while (opts.size < 4) { const a = r.int(1, 11), b = r.pick([3, 4, 5, 6, 8]); if (a < b) opts.add(`${a}/${b}`); } }
      q.opts = r.shuffle([...opts]); tries = 2;
      if (q.pick) { const wrong = new Set(); while (wrong.size < 2) { const mm = r.int(1, n - 1); if (mm !== m) wrong.add(mm); } q.pizzas = r.shuffle([m, ...wrong]); }
    }
    function draw(msg) {
      el.innerHTML = `<p class="howto">Pizza ${k + 1} of 5. ${esc(q.ask)}</p>` +
        (q.pick ? `<div class="row">${q.pizzas.map((mm) => `<button class="btn ghost" data-pz="${mm}" style="padding:6px">${pizzaSvg(q.n, mm, 120)}</button>`).join('')}</div>`
          : `<div class="row" style="align-items:center">${pizzaSvg(q.n, q.m)}<div class="pad">${q.opts.map((o) => `<button class="btn sun" data-o="${o}" style="font-size:22px;min-width:80px">${o}</button>`).join('')}</div></div>`) +
        `<p class="tries">${tries} ${tries === 1 ? 'try' : 'tries'} left</p>${msgP(msg)}`;
      const answer = (ok) => {
        if (ok) { pts += tries === 2 ? 3 : 1; k++; if (k >= 5) return ctx.done(pts, 'Pizza master!'); make(); draw('Correct!'); }
        else { tries--; if (tries <= 0) { const a = q.pick ? `the pizza with ${q.m} of ${q.n} slices topped` : q.ans; k++; if (k >= 5) return ctx.done(pts, `The answer was ${a}.`); make(); draw(`The answer was ${a}.`); } else draw('Not quite. Count the slices again.'); }
      };
      el.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => answer(b.dataset.o === q.ans)));
      el.querySelectorAll('[data-pz]').forEach((b) => (b.onclick = () => answer(+b.dataset.pz === q.m)));
    }
    make(); draw();
  }

  function clockSvg(h, m, size) {
    const ma = (m / 60) * 2 * Math.PI - Math.PI / 2, ha = ((h % 12) / 12 + m / 720) * 2 * Math.PI - Math.PI / 2;
    return `<svg viewBox="0 0 100 100" width="${size}" height="${size}"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#2c3e63" stroke-width="4"/>${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * Math.PI; return `<line x1="${50 + 38 * Math.sin(a)}" y1="${50 - 38 * Math.cos(a)}" x2="${50 + 43 * Math.sin(a)}" y2="${50 - 43 * Math.cos(a)}" stroke="#2c3e63" stroke-width="${i % 3 ? 2 : 4}"/>`; }).join('')}<line x1="50" y1="50" x2="${50 + 24 * Math.cos(ha)}" y2="${50 + 24 * Math.sin(ha)}" stroke="#2c3e63" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="50" x2="${50 + 36 * Math.cos(ma)}" y2="${50 + 36 * Math.sin(ma)}" stroke="#e8553d" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#2c3e63"/></svg>`;
  }
  const say = (h, m) => (m === 0 ? `${h} o'clock` : m === 30 ? `half past ${h}` : m === 15 ? `quarter past ${h}` : m === 45 ? `quarter to ${h % 12 + 1}` : m < 30 ? `${m} minutes past ${h}` : `${60 - m} minutes to ${h % 12 + 1}`);
  function timeBingo(el, ctx) {
    const r = ctx.rng, seen = new Set(), cells = [];
    while (cells.length < 9) { const h = r.int(1, 12), m = r.pick([0, 5, 10, 15, 20, 30, 40, 45, 50]); if (seen.has(h + ':' + m)) continue; seen.add(h + ':' + m); cells.push([h, m]); }
    const order = r.shuffle([...Array(9).keys()]), marked = new Set();
    let call = 0, misses = 0;
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    function draw(msg) {
      const [h, m] = cells[order[call]];
      el.innerHTML = `<p class="howto">Find the clock that shows the time called out. Get 3 in a row for BINGO!</p><div class="ask" style="font-size:24px;font-weight:800;text-align:center">${esc(say(h, m))}</div>
        <div style="display:grid;grid-template-columns:repeat(3,110px);gap:8px;margin-top:12px">${cells.map(([hh, mm], i) => `<button data-c="${i}" style="border-radius:14px;border:3px solid ${marked.has(i) ? 'var(--grass)' : 'var(--line)'};background:${marked.has(i) ? 'var(--sun)' : 'var(--card)'};padding:4px">${clockSvg(hh, mm, 92)}</button>`).join('')}</div>${msgP(msg)}`;
      el.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => {
        const i = +b.dataset.c;
        if (marked.has(i)) return;
        if (i !== order[call]) { misses++; return draw('Not that one. Look at the long red hand for the minutes.'); }
        marked.add(i); call++;
        if (LINES.some((l) => l.every((j) => marked.has(j)))) return ctx.done(Math.max(6, 14 - misses * 2), 'BINGO! Three in a row!');
        draw('Yes!');
      }));
    }
    draw();
  }

  function sudoku6(el, ctx) {
    const r = ctx.rng, perm = r.shuffle([1, 2, 3, 4, 5, 6]);
    let g = Array.from({ length: 6 }, (_, y) => Array.from({ length: 6 }, (_, x) => perm[(((y % 2) * 3 + Math.floor(y / 2) + x) % 6)]));
    const rows = r.shuffle([0, 1, 2]).flatMap((b) => r.shuffle([0, 1]).map((k) => b * 2 + k));
    const cols = r.shuffle([0, 1]).flatMap((b) => r.shuffle([0, 1, 2]).map((k) => b * 3 + k));
    g = rows.map((y) => cols.map((x) => g[y][x]));
    const sol = g.flat(), holes = new Set(r.sample([...Array(36).keys()], ctx.level === 'P3' ? 20 : 15)), cur = sol.map((v, i) => (holes.has(i) ? 0 : v));
    let sel = [...holes][0];
    function draw() {
      const bad = new Set();
      for (let i = 0; i < 36; i++) if (cur[i]) for (let j = 0; j < 36; j++) if (j !== i && cur[j] === cur[i]) {
        const y = Math.floor(i / 6), x = i % 6, y2 = Math.floor(j / 6), x2 = j % 6;
        if (y === y2 || x === x2 || (Math.floor(y / 2) === Math.floor(y2 / 2) && Math.floor(x / 3) === Math.floor(x2 / 3))) bad.add(i);
      }
      el.innerHTML = `<p class="howto">Fill the grid so that every row, every column and every 2 × 3 box has the numbers 1 to 6.</p>
        <div class="sudoku" style="grid-template-columns:repeat(6,50px)">${cur.map((v, i) => `<button class="sc ${holes.has(i) ? 'open' : 'fixed'} ${i === sel ? 'sel' : ''} ${bad.has(i) ? 'bad' : ''} ${i % 6 === 2 ? 'rb' : ''} ${Math.floor(i / 6) % 2 === 1 && i < 30 ? 'bb' : ''}" style="width:50px;height:50px;font-size:24px" data-i="${i}" ${holes.has(i) ? '' : 'disabled'}>${v || ''}</button>`).join('')}</div>
        <div class="pad">${[1, 2, 3, 4, 5, 6].map((n) => `<button class="btn" data-n="${n}">${n}</button>`).join('')}<button class="btn ghost" data-n="0">Clear</button></div>`;
      el.querySelectorAll('.sc.open').forEach((b) => (b.onclick = () => { sel = +b.dataset.i; draw(); }));
      el.querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => { if (sel == null) return; cur[sel] = +b.dataset.n; draw(); if (cur.every((v, i) => v === sol[i])) ctx.done(18, 'You solved the big sudoku!'); }));
    }
    draw();
  }

  function timesRace(el, ctx) {
    const r = ctx.rng, N = 10, start = Date.now(); let k = 0, q, misses = 0;
    function make() { const a = r.pick([2, 3, 4, 5, 10]), b = r.int(2, 12), ans = a * b, opts = new Set([ans]); while (opts.size < 3) { const d = r.pick([-a, a, -1, 1, 2, -2, 10]); if (ans + d > 0) opts.add(ans + d); } q = { t: `${a} × ${b}`, ans, opts: r.shuffle([...opts]) }; }
    function draw(msg) {
      const pct = (k / N) * 100;
      el.innerHTML = `<p class="howto">Answer 10 times-table sums to get your car to the finish line. Be quick!</p>
        <div style="position:relative;height:56px;background:#5d6676;border-radius:12px;margin:10px 0;overflow:hidden"><div style="position:absolute;right:0;top:0;bottom:0;width:14px;background:repeating-linear-gradient(0deg,#fff 0 7px,#222 7px 14px)"></div><div style="position:absolute;top:50%;left:0;right:0;border-top:3px dashed #ffd23f"></div>
        <svg viewBox="-14 -9 28 18" width="56" height="36" style="position:absolute;top:10px;left:calc(${pct}% - ${pct * 0.6}px);transition:left .3s"><rect x="-11" y="-6.5" width="22" height="13" rx="4" fill="#e8453d" stroke="#2c3e63"/><rect x="-4" y="-5" width="9" height="10" rx="2" fill="#c0392b"/><rect x="5" y="-5" width="3" height="10" rx="1" fill="#bfe6ff"/></svg></div>
        <div class="ask" style="font-size:34px;font-weight:800;text-align:center">${q.t} = ?</div>
        <div class="pad" style="justify-content:center;margin-top:12px">${q.opts.map((o) => `<button class="btn sun" data-o="${o}" style="font-size:26px;min-width:90px">${o}</button>`).join('')}</div>${msgP(msg)}`;
      el.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => {
        if (+b.dataset.o !== q.ans) { misses++; return draw('Oops! Try again.'); }
        k++;
        if (k >= N) { const s = Math.round((Date.now() - start) / 1000); return ctx.done(s <= 40 && misses <= 1 ? 14 : 10, `Finished in ${s} seconds!`); }
        make(); draw();
      }));
    }
    make(); draw();
  }

  // ---------- English ----------
  const GUESS = [['butterfly', 'an insect with colourful wings'], ['umbrella', 'keeps you dry in the rain'], ['dinosaur', 'a huge animal that lived long ago'], ['kangaroo', 'an animal that hops and has a pouch'], ['volcano', 'a mountain that can erupt'], ['pineapple', 'a spiky fruit'], ['astronaut', 'a person who travels into space'], ['hospital', 'where doctors help sick people'], ['penguin', 'a bird that cannot fly but swims well'], ['rainbow', 'colours in the sky after rain'], ['birthday', 'the day you were born'], ['library', 'a place to borrow books'], ['mosquito', 'a small insect that bites'], ['treasure', 'gold and jewels hidden away'], ['chocolate', 'a sweet brown treat'], ['elephant', 'a big grey animal with a trunk'], ['thunder', 'the loud noise in a storm'], ['playground', 'where children play on slides and swings'], ['scissors', 'used for cutting paper'], ['octopus', 'a sea animal with eight arms']];
  function guessWord(el, ctx) {
    const r = ctx.rng, [w, clue] = r.pick(GUESS), got = new Set(); let wrong = 0; const MAX = 6;
    function draw(msg) {
      const balloons = Array.from({ length: MAX }, (_, i) => `<svg viewBox="0 0 20 34" width="26" height="44"><ellipse cx="10" cy="10" rx="8" ry="10" fill="${i < MAX - wrong ? ['#ff6b9a', '#ffd23f', '#3d7fd9', '#2fae5b', '#b57bff', '#ff9f1a'][i] : '#eee'}" stroke="#2c3e63" ${i < MAX - wrong ? '' : 'stroke-dasharray="2 2"'}/><path d="M10 20 q-3 6 0 14" stroke="#2c3e63" fill="none"/></svg>`).join('');
      el.innerHTML = `<p class="howto">Guess the word one letter at a time. Clue: <b>${esc(clue)}</b>. Each wrong letter pops a balloon!</p><div class="row">${balloons}</div>
        <div class="slots">${[...w].map((ch) => `<span>${got.has(ch) ? ch.toUpperCase() : ''}</span>`).join('')}</div>
        <div class="pad">${'abcdefghijklmnopqrstuvwxyz'.split('').map((ch) => `<button class="btn ${got.has(ch) ? (w.includes(ch) ? 'green' : 'ghost') : ''}" data-l="${ch}" style="min-width:44px;padding:8px 0" ${got.has(ch) ? 'disabled' : ''}>${ch.toUpperCase()}</button>`).join('')}</div>${msgP(msg)}`;
      el.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => {
        const ch = b.dataset.l; got.add(ch);
        if (!w.includes(ch)) wrong++;
        if ([...w].every((c) => got.has(c))) return ctx.done(wrong <= 2 ? 12 : 8, `You got it: ${w.toUpperCase()}!`);
        if (wrong >= MAX) return ctx.done(0, `All the balloons popped! The word was ${w.toUpperCase()}.`);
        draw(w.includes(ch) ? 'Good guess!' : `No ${ch.toUpperCase()} in this word.`);
      }));
    }
    draw();
  }

  const PICWORDS = [['🦋', 'butterfly'], ['☂️', 'umbrella'], ['🐙', 'octopus'], ['🦒', 'giraffe'], ['🥕', 'carrot'], ['🍍', 'pineapple'], ['🚁', 'helicopter'], ['🔭', 'telescope'], ['🦀', 'crab'], ['🧲', 'magnet'], ['🌋', 'volcano'], ['🦉', 'owl'], ['🏰', 'castle'], ['🐌', 'snail'], ['🎻', 'violin'], ['🦔', 'hedgehog'], ['🌵', 'cactus'], ['🧭', 'compass'], ['🦩', 'flamingo'], ['🪁', 'kite'], ['🐊', 'crocodile'], ['🧸', 'teddy bear'], ['🥦', 'broccoli'], ['🚒', 'fire engine']];
  function picMatch(el, ctx) { A.pairsGame(el, ctx, ctx.rng.sample(PICWORDS, 6), 'Match each picture to its word.'); }

  const STORIES = [
    ['Mei Ling woke up and brushed her teeth.', 'She ate her breakfast quickly.', 'She put on her school bag.', 'Finally, she walked to the bus stop.'],
    ['Ben planted a seed in a pot.', 'He watered it every day.', 'A little green shoot appeared.', 'Weeks later, a sunflower bloomed.'],
    ['The children packed a picnic basket.', 'They took a bus to the park.', 'They spread a mat under a tree.', 'After eating, they flew a kite.'],
    ['Raju saw dark clouds in the sky.', 'He quickly took out his umbrella.', 'Heavy rain began to fall.', 'He reached home dry and safe.'],
    ['Aisha mixed flour, eggs and sugar.', 'She poured the mixture into a tin.', 'Mum put the tin into the oven.', 'Soon, the cake was ready to eat.'],
    ['Wei Jie lost his favourite pencil.', 'He searched his desk and his bag.', 'His friend found it under a chair.', 'Wei Jie thanked him happily.'],
    ['A cat climbed up a tall tree.', 'It was too scared to climb down.', 'A firefighter used a ladder to reach it.', 'The cat was carried down safely.'],
    ['Sarah borrowed a book from the library.', 'She read it every night before bed.', 'She finished the last page on Friday.', 'On Saturday, she returned it.'],
  ];
  function storyOrder(el, ctx) {
    const r = ctx.rng, list = r.sample(STORIES, 3); let k = 0, picked = [], tiles, misses = 0;
    function setup() { do { tiles = r.shuffle(list[k].map((s, i) => ({ s, i }))); } while (tiles.every((t, i) => t.i === i)); picked = []; }
    function draw(msg) {
      el.innerHTML = `<p class="howto">Story ${k + 1} of 3. Tap the sentences in the order they happened.</p>
        <ol style="min-height:120px;background:var(--sky2);border-radius:14px;padding:12px 12px 12px 34px;font-weight:700;font-size:17px">${picked.map((t) => `<li>${esc(t.s)}</li>`).join('')}</ol>
        <div style="display:grid;gap:8px">${tiles.map((t, j) => `<button class="opt" data-j="${j}" ${picked.includes(t) ? 'disabled style="opacity:.35"' : ''}>${esc(t.s)}</button>`).join('')}</div>
        <div class="row" style="margin-top:10px"><button class="btn ghost" id="undo">Undo</button></div>${msgP(msg)}`;
      el.querySelectorAll('[data-j]').forEach((b) => (b.onclick = () => {
        picked.push(tiles[+b.dataset.j]);
        if (picked.length === 4) {
          if (picked.every((t, i) => t.i === i)) { k++; if (k >= 3) return ctx.done(Math.max(6, 12 - misses * 2), 'Great storytelling!'); setup(); return draw('Correct!'); }
          misses++; picked = []; return draw('Not quite. Think about what happens first.');
        }
        draw();
      }));
      el.querySelector('#undo').onclick = () => { picked.pop(); draw(); };
    }
    setup(); draw();
  }

  // Sentences written with the right capitals; the game shows them in lower case.
  const PUNCT = [['On Monday, Ali and I went to the zoo', '.'], ['Did you see Mei Ling at the library', '?'], ['What a big cake that is', '!'], ['My cousin lives in Malaysia', '.'], ['Where is my red pencil', '?'], ['We will visit Sentosa in June', '.'], ['Can Ben come to my party on Saturday', '?'], ['Ouch, the plate is so hot', '!'], ['Mrs Tan teaches us English', '.'], ['How many apples did Raju buy', '?'], ['In December, Sarah flew to Japan', '.'], ['Hurray, we won the match', '!']];
  function punctuation(el, ctx) {
    const r = ctx.rng, list = r.sample(PUNCT, 5); let k = 0, caps, end, pts = 0, tries = 2;
    function setup() { caps = new Set(); end = null; tries = 2; }
    function draw(msg) {
      const words = list[k][0].split(' ');
      el.innerHTML = `<p class="howto">Sentence ${k + 1} of 5. Tap every word that needs a <b>capital letter</b>, then choose the end mark and press Check.</p>
        <div class="pad" style="margin:12px 0">${words.map((w, i) => { const bare = w.replace(/,$/, ''), shown = caps.has(i) ? bare[0].toUpperCase() + bare.slice(1).toLowerCase() : bare.toLowerCase(); return `<button class="btn ${caps.has(i) ? 'sun' : 'ghost'}" data-w="${i}" style="text-transform:none;font-size:20px">${esc(shown + (w.endsWith(',') ? ',' : ''))}</button>`; }).join('')}<span style="font-size:30px;font-weight:800;align-self:center">${end || '_'}</span></div>
        <div class="pad">${['.', '?', '!'].map((p) => `<button class="btn ${end === p ? 'green' : ''}" data-e="${p}" style="font-size:26px;min-width:60px">${p}</button>`).join('')}<button class="btn" id="ok">Check</button></div><p class="tries">${tries} ${tries === 1 ? 'try' : 'tries'} left</p>${msgP(msg)}`;
      el.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { const i = +b.dataset.w; caps.has(i) ? caps.delete(i) : caps.add(i); draw(); }));
      el.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => { end = b.dataset.e; draw(); }));
      el.querySelector('#ok').onclick = () => {
        const need = new Set(words.map((w, i) => (/^[A-Z]/.test(w) ? i : -1)).filter((i) => i >= 0));
        const ok = end === list[k][1] && need.size === caps.size && [...need].every((i) => caps.has(i));
        if (ok) { pts += tries === 2 ? 3 : 1; k++; if (k >= 5) return ctx.done(pts, 'Perfect punctuation!'); setup(); return draw('Correct!'); }
        tries--;
        if (tries <= 0) { const right = list[k][0] + list[k][1]; k++; if (k >= 5) return ctx.done(pts, `It should be: ${right}`); setup(); return draw(`It should be: ${right}`); }
        draw('Not quite. Names of people, places, days and months need capitals, and so do "I" and the first word.');
      };
    }
    setup(); draw();
  }

  // Sentences with the describing words (adjectives) marked by *.
  const ADJ = ['The *tiny* kitten drank some *warm* milk.', 'A *huge* elephant splashed in the *muddy* river.', 'Grandma baked a *delicious* cake for my *seventh* birthday.', 'The *brave* firefighter climbed the *tall* ladder.', 'We swam in the *cool*, *clear* water.', 'My *noisy* brother has a *shiny* new bicycle.', 'The *old* man sat on a *wooden* bench.', 'A *fluffy* white cloud floated across the *blue* sky.', 'The *hungry* lion ate a *big* meal.', 'She wore a *pretty* dress to the *grand* party.', 'The *naughty* puppy chewed my *favourite* shoe.', 'It was a *cold* and *windy* night.'];
  function describing(el, ctx) {
    const r = ctx.rng, list = r.sample(ADJ, 5); let k = 0, sel, pts = 0, tries = 2;
    function draw(msg) {
      const words = list[k].split(' ');
      el.innerHTML = `<p class="howto">Sentence ${k + 1} of 5. Describing words tell us more about a person or thing (like <i>big</i>, <i>happy</i>, <i>red</i>). Tap all the describing words, then press Check.</p>
        <div class="pad" style="margin:12px 0">${words.map((w, i) => `<button class="btn ${sel.has(i) ? 'sun' : 'ghost'}" data-w="${i}" style="text-transform:none;font-size:20px">${esc(w.replace(/\*/g, ''))}</button>`).join('')}</div>
        <div class="row"><button class="btn" id="ok">Check</button></div><p class="tries">${tries} ${tries === 1 ? 'try' : 'tries'} left</p>${msgP(msg)}`;
      el.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { const i = +b.dataset.w; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); }));
      el.querySelector('#ok').onclick = () => {
        const need = words.map((w, i) => (w.startsWith('*') ? i : -1)).filter((i) => i >= 0), ok = need.length === sel.size && need.every((i) => sel.has(i));
        if (ok) { pts += tries === 2 ? 3 : 1; k++; tries = 2; sel = new Set(); if (k >= 5) return ctx.done(pts, 'Wonderful describing!'); return draw('Correct!'); }
        tries--;
        if (tries <= 0) { const a = need.map((i) => words[i].replace(/[*,.]/g, '')).join(', '); k++; tries = 2; sel = new Set(); if (k >= 5) return ctx.done(pts, `The describing words were: ${a}.`); return draw(`The describing words were: ${a}.`); }
        draw(sel.size < need.length ? 'There are more describing words. Look again!' : 'Not quite. Check each word you picked.');
      };
    }
    sel = new Set(); draw();
  }

  const icon = (txt, bg) => `<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><rect x="4" y="8" width="56" height="48" rx="12" fill="${bg}" stroke="#2c3e63" stroke-width="2.5"/><text x="32" y="40" font-size="${txt.length > 3 ? 13 : 20}" font-weight="800" text-anchor="middle" fill="#2c3e63" font-family="Fredoka,sans-serif">${txt}</text></svg>`;
  Object.assign(A.ART, { m100: icon('100', '#c9e59a'), pizza: pizzaSvg(4, 3, 54), bingo: clockSvg(4, 30, 54), sud6: icon('6×6', '#e7d9ff'), race: icon('🏎', '#ffd76a'), guess: icon('_ A _', '#ffb3c7'), pic: icon('🦋', '#8fd0ff'), story: icon('1234', '#ffd76a'), punct: icon('. ? !', '#c9e59a'), adj: icon('big', '#ffb3c7') });
  A.GAMES.push(
    { id: 'make100', zone: 'math', name: 'Make 100', blurb: 'Find pairs of numbers that add up to 100.', run: make100, art: 'm100' },
    { id: 'pizza', zone: 'math', name: 'Fraction pizza', blurb: 'Work out the fraction of each pizza.', run: pizza, art: 'pizza' },
    { id: 'timebingo', zone: 'math', name: 'Time bingo', blurb: 'Find the clock for each time. 3 in a row wins!', run: timeBingo, art: 'bingo' },
    { id: 'sudoku6', zone: 'math', name: 'Big sudoku', blurb: 'A 6 × 6 sudoku with the numbers 1 to 6.', run: sudoku6, art: 'sud6' },
    { id: 'timesrace', zone: 'math', name: 'Times table race', blurb: 'Answer fast to race your car to the finish.', run: timesRace, art: 'race' },
    { id: 'guessword', zone: 'english', name: 'Guess the word', blurb: 'Guess the letters before the balloons pop.', run: guessWord, art: 'guess' },
    { id: 'picmatch', zone: 'english', name: 'Picture match', blurb: 'Match each picture to its word.', run: picMatch, art: 'pic' },
    { id: 'storyorder', zone: 'english', name: 'Story order', blurb: 'Put the story sentences in the right order.', run: storyOrder, art: 'story' },
    { id: 'punctuation', zone: 'english', name: 'Punctuation pop', blurb: 'Add capital letters and the right end mark.', run: punctuation, art: 'punct' },
    { id: 'describing', zone: 'english', name: 'Describing words', blurb: 'Find the describing words in each sentence.', run: describing, art: 'adj' },
  );

  // Two sets of games that take turns: set A on one school day, set B the next. Weekends carry on the pattern.
  A.SETS = {};
  for (const z of ['math', 'english']) {
    const pool = U.rng('arcade-sets-' + z).shuffle(A.GAMES.filter((g) => g.zone === z && g.id !== 'colour'));
    pool.forEach((g, i) => (A.SETS[g.id] = i % 2));
  }
  A.todays = function (date, chosen) {
    let list = chosen && chosen.length ? A.GAMES.filter((g) => chosen.includes(g.id)) : A.GAMES.filter((g) => g.id !== 'colour' && A.SETS[g.id] === U.dayIndex(date) % 2);
    return list.concat(A.GAMES.filter((g) => g.id === 'colour'));
  };
})(typeof window !== 'undefined' ? window : globalThis);
