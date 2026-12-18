// Harder Math questions (exam-style, two-step) and the daily set builder with a challenge level.
(function (G) {
  const M = G.MathQ;
  const { mcq, num, txt, money, barSvg, NAMES, fmtTime } = M;
  const H = {};

  H.addsub = {
    mcq(r, L) {
      const big = L === 'P3', t = r.int(0, 2);
      if (t === 0) {
        const a = big ? r.int(2500, 8900) : r.int(402, 905), b = big ? r.int(1200, a - 300) : r.int(158, a - 40);
        const fix = (x) => x; const c = a - b;
        return mcq(r, `What is ${a} − ${b}?`, c, [c + 100, c - 10, c + 10, a + b - 2 * b + 100, b - (a % 100)], null, `${a} − ${b} = ${c}. Remember to regroup.`, null, fix);
      }
      if (t === 1) {
        const a = big ? r.int(1200, 4800) : r.int(130, 480), b = big ? r.int(1500, 4800) : r.int(140, 480), c = big ? r.int(300, 900) : r.int(30, 99);
        const v = a + b - c;
        return mcq(r, `What is ${a} + ${b} − ${c}?`, v, [v + 2 * c, v + 10, v - 100, a + b + c], null, `${a} + ${b} = ${a + b}, then ${a + b} − ${c} = ${v}`);
      }
      const total = big ? r.int(5000, 9999) : r.int(600, 999), b = big ? r.int(1500, total - 1000) : r.int(170, total - 150);
      return mcq(r, `${total} − ? = ${b}`, total - b, [total + b, total - b + 10, total - b - 100, b], null, `${total} − ${b} = ${total - b}`);
    },
    short(r, L) {
      const big = L === 'P3', t = r.int(0, 2);
      if (t === 0) { const x = big ? r.int(1200, 4500) : r.int(150, 450), b = big ? r.int(1300, 4800) : r.int(120, 480); return num(`? − ${b} = ${x}`, x + b, '', `The missing number is ${x} + ${b} = ${x + b}`); }
      if (t === 1) { const a = big ? r.int(6000, 9800) : r.int(700, 980), x = big ? r.int(1500, a - 1000) : r.int(150, a - 120); return num(`${a} − ? = ${a - x}`, x, '', `${a} − ${a - x} = ${x}`); }
      const a = big ? r.int(2000, 6000) : r.int(200, 500), b = big ? r.int(800, 3000) : r.int(100, 400), c = big ? r.int(500, a + b - 500) : r.int(60, a + b - 60);
      return num(`${a} + ${b} − ${c} = ?`, a + b - c, '', `${a} + ${b} = ${a + b}; ${a + b} − ${c} = ${a + b - c}`);
    },
    word(r, L) {
      const big = L === 'P3', [n, m, o] = r.sample(NAMES, 3), t = r.int(0, 3);
      if (t === 0) { const b = big ? r.int(1200, 3500) : r.int(150, 400), d = big ? r.int(300, 1500) : r.int(40, 250); return num(`${m} has ${b} stamps. ${n} has ${d} more stamps than ${m}. How many stamps do they have altogether?`, 2 * b + d, 'stamps', `${n} has ${b} + ${d} = ${b + d}. Altogether: ${b} + ${b + d} = ${2 * b + d}`); }
      if (t === 1) { const a = big ? r.int(4000, 9000) : r.int(600, 990), x = big ? r.int(800, 2000) : r.int(100, 250), y = big ? r.int(800, 2000) : r.int(100, 250); return num(`A shop had ${a} eggs. It sold ${x} eggs in the morning and ${y} eggs in the afternoon. How many eggs were left?`, a - x - y, 'eggs', `${a} − ${x} − ${y} = ${a - x - y}`); }
      if (t === 2) { const tot = big ? r.int(3000, 8000) : r.int(500, 950), b = big ? r.int(800, tot / 2 | 0) : r.int(120, tot / 2 | 0); return num(`There are ${tot} children at a school. ${b} of them are boys. How many more girls than boys are there?`, tot - 2 * b, 'more girls', `Girls: ${tot} − ${b} = ${tot - b}. Difference: ${tot - b} − ${b} = ${tot - 2 * b}`); }
      const a = big ? r.int(1500, 4000) : r.int(200, 450), g = big ? r.int(300, 900) : r.int(40, 120), e = big ? r.int(300, 900) : r.int(40, 120);
      return num(`${n} had ${a} beads. ${n} gave ${g} beads to ${m} and ${e} beads to ${o}. Then ${n} bought ${g + e} more beads. How many beads does ${n} have now?`, a, 'beads', `${n} gave away ${g + e} and bought back ${g + e}, so ${n} still has ${a}.`);
    },
  };

  H.place = {
    mcq(r, L) {
      const t = r.int(0, 1);
      if (t === 0) {
        const digits = r.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], L === 'P3' ? 4 : 3);
        const sorted = digits.slice().sort((a, b) => a - b);
        if (sorted[0] === 0) { const k = sorted.findIndex((x) => x > 0); [sorted[0], sorted[k]] = [sorted[k], sorted[0]]; }
        const small = Number(sorted.join('')), bigN = Number(digits.slice().sort((a, b) => b - a).join(''));
        const want = r() < 0.5;
        return mcq(r, `What is the ${want ? 'smallest' : 'greatest'} number you can make with the digits ${digits.join(', ')}? Use each digit once.`, want ? small : bigN, [want ? Number(digits.slice().sort((a, b) => a - b).join('')) : bigN - 9, want ? small + 9 : Number(String(bigN).split('').reverse().join('')), want ? small + 90 : bigN - 90, want ? small * 10 % (L === 'P3' ? 10000 : 1000) : bigN - 1].filter((x) => String(x).length === digits.length), null, want ? `Put the smallest non-zero digit first: ${small}` : `Put the digits from biggest to smallest: ${bigN}`);
      }
      const th = L === 'P3' ? r.int(2, 8) : 0, h = r.int(1, 8), te = r.int(11, 19), o = r.int(2, 9);
      const v = th * 1000 + h * 100 + te * 10 + o;
      return mcq(r, `${th ? th + ' thousands, ' : ''}${h} hundreds, ${te} tens and ${o} ones make what number?`, v, [th * 1000 + h * 100 + (te % 10) * 10 + o, Number(`${th || ''}${h}${te}${o}`), v + 100, v - 10], null, `${te} tens = ${te * 10}. So the number is ${th ? th * 1000 + ' + ' : ''}${h * 100} + ${te * 10} + ${o} = ${v}`);
    },
    short(r, L) {
      const big = L === 'P3', t = r.int(0, 1);
      if (t === 0) { const n = big ? r.int(3000, 9000) : r.int(300, 900), s = big ? r.pick([200, 300, 400]) : r.pick([20, 30, 40]); return num(`Count back: ${n}, ${n - s}, ${n - 2 * s}, ?, ${n - 4 * s}`, n - 3 * s, '', `The numbers go down by ${s}.`); }
      const n = big ? r.int(1000, 8999) : r.int(100, 899), add = big ? r.pick([300, 2000, 50]) : r.pick([30, 200, 5]);
      return num(`What number is ${add} more than ${n}, then 1 less?`, n + add - 1, '', `${n} + ${add} = ${n + add}, then − 1 = ${n + add - 1}`);
    },
    word(r, L) {
      const n = r.pick(NAMES);
      if (L === 'P3') { const a = r.int(2, 6), b = r.int(12, 18), c = r.int(5, 15); return num(`${n} has ${a} thousand-dollar cheques, ${b} hundred-dollar notes and ${c} ten-dollar notes. How much money does ${n} have?`, a * 1000 + b * 100 + c * 10, 'dollars', `${a * 1000} + ${b * 100} + ${c * 10} = ${a * 1000 + b * 100 + c * 10}`); }
      const a = r.int(2, 6), b = r.int(11, 18), c = r.int(3, 9);
      return num(`${n} has ${a} boxes of 100 beads, ${b} packets of 10 beads and ${c} loose beads. How many beads does ${n} have?`, a * 100 + b * 10 + c, 'beads', `${a * 100} + ${b * 10} + ${c} = ${a * 100 + b * 10 + c}`);
    },
  };

  function mulHard(tables, L) {
    return {
      mcq(r) {
        const t = r.int(0, 2);
        if (t === 0 && L === 'P3') { const a = r.int(23, 99), b = r.pick(tables); return mcq(r, `What is ${a} × ${b}?`, a * b, [a * b + 10, a * b - b, a * (b - 1), (a + 1) * b], null, `${a} × ${b} = ${a * b}`); }
        if (t === 1 && L === 'P3') { const q = r.int(12, 45), b = r.pick(tables); return mcq(r, `What is ${q * b} ÷ ${b}?`, q, [q + 1, q - 1, q + 10, q * 2], null, `${b} × ${q} = ${q * b}`); }
        const a = r.pick(tables), b = r.int(3, 10), c = r.int(2, 6);
        return mcq(r, `${a} × ${b} is the same as ${a} × ${b - c} + ${a} × ?`, c, [c + 1, b, a, c - 1], null, `${b} = ${b - c} + ${c}, so we add ${a} × ${c}.`);
      },
      short(r) {
        const t = r.int(0, 2);
        if (t === 0) { const a = r.pick(tables), b = r.int(4, 10); return num(`? × ${a} = ${a * b}`, b, '', `${b} × ${a} = ${a * b}`); }
        if (t === 1 && L === 'P3') { const a = r.int(105, 320), b = r.pick([2, 3, 4, 5]); return num(`${a} × ${b} = ?`, a * b, '', `${a} × ${b} = ${a * b}`); }
        const a = r.pick(tables), b = r.int(3, 9), c = r.int(1, a - 1);
        return txt(`${a * b + c} ÷ ${a} = ? remainder ?  (write like 5 r 2)`, [`${b} r ${c}`, `${b}r${c}`, `${b} remainder ${c}`, `${b} R ${c}`], `${a} × ${b} = ${a * b}, and ${a * b + c} − ${a * b} = ${c}`, null, 'r');
      },
      word(r) {
        const n = r.pick(NAMES), t = r.int(0, 3), a = r.pick(tables);
        if (t === 0) { const b = r.int(4, 9), g = r.int(5, a * b - 5); return num(`${n} bought ${b} packets of pencils. Each packet has ${a} pencils. ${n} gave away ${g} pencils. How many pencils did ${n} have left?`, a * b - g, 'pencils', `${b} × ${a} = ${a * b}; ${a * b} − ${g} = ${a * b - g}`); }
        if (t === 1) { const b = r.int(3, 9), c = r.int(1, a - 1); return num(`${a * b + c} children need to go on a trip. Each van can take ${a} children. What is the smallest number of vans needed?`, b + 1, 'vans', `${a * b + c} ÷ ${a} = ${b} remainder ${c}, so ${b} vans are not enough. ${b + 1} vans are needed.`); }
        if (t === 2) { const each = r.int(3, 9), k = r.int(3, 8), cost = r.int(2, 6); return num(`${n} shares ${each * k} stickers equally among ${k} friends. Each friend then buys ${cost} more stickers. How many stickers does each friend have now?`, each + cost, 'stickers', `${each * k} ÷ ${k} = ${each}; ${each} + ${cost} = ${each + cost}`); }
        const p = r.int(3, 9), q = r.int(3, 9);
        return num(`A cake costs $${a}. A pie costs $${p}. Mother buys ${q} cakes and 2 pies. How much does she spend?`, a * q + 2 * p, 'dollars', `${q} × $${a} = $${a * q}; 2 × $${p} = $${2 * p}; total $${a * q + 2 * p}`);
      },
    };
  }
  H.mul = mulHard([2, 3, 4, 5, 10], 'P2');
  H.mul3 = mulHard([6, 7, 8, 9], 'P3');

  function measureHard(big, small, f, noun) {
    return {
      mcq(r) {
        const t = r.int(0, 1);
        if (t === 0) { const a = r.int(2, 8), b = r.int(1, 9); return mcq(r, `${a} ${big} ${b} ${small} = ? ${small}`, a * f + b, [a * 10 + b, a * 100 + b * 10, a * f + b * 10, Number(`${a}${b}`)], null, `${a} ${big} = ${a * f} ${small}; ${a * f} + ${b} = ${a * f + b}. Careful with the zero!`); }
        const a = r.int(2, 5), x = r.int(15, f - 15);
        return mcq(r, `${a} ${big} − ${x} ${small} = ?`, `${a - 1} ${big} ${f - x} ${small}`, [`${a - 1} ${big} ${x} ${small}`, `${a} ${big} ${f - x} ${small}`, `${a - 1} ${big} ${f - x + 10} ${small}`], null, `${a} ${big} = ${a * f} ${small}; ${a * f} − ${x} = ${a * f - x} ${small} = ${a - 1} ${big} ${f - x} ${small}`);
      },
      short(r) {
        const t = r.int(0, 1);
        if (t === 0) { const a = r.int(2, 6), x = r.int(15, f - 15); return num(`${a} ${big} − ${x} ${small} = ? ${small}`, a * f - x, small, `${a * f} − ${x} = ${a * f - x}`); }
        const a = r.int(1, 3), b = r.int(10, f / 2 | 0), c = r.int(1, 3), d = r.int(10, f / 2 | 0);
        return num(`${a} ${big} ${b} ${small} + ${c} ${big} ${d} ${small} = ? ${small}`, (a + c) * f + b + d, small, `${a * f + b} + ${c * f + d} = ${(a + c) * f + b + d}`);
      },
      word(r) {
        const n = r.pick(NAMES), k = r.int(3, 6), piece = f === 100 ? r.int(12, 30) : r.int(120, 240), left = f === 100 ? r.int(5, 20) : r.int(30, 90);
        const thing = { cm: ['a ribbon', 'pieces'], g: ['a bag of flour', 'portions'], ml: ['a bottle of juice', 'cups'] }[small];
        return num(`${n} used ${thing[0]} to make ${k} ${thing[1]} of ${piece} ${small} each. ${left} ${small} was left. What was the ${noun} at first, in ${small}?`, k * piece + left, small, `${k} × ${piece} = ${k * piece}; ${k * piece} + ${left} = ${k * piece + left}`);
      },
    };
  }
  H.length = measureHard('m', 'cm', 100, 'length');
  H.mass = measureHard('kg', 'g', 1000, 'mass');
  H.volume = measureHard('ℓ', 'ml', 1000, 'volume');

  const toT = (mins) => fmtTime(Math.floor(mins / 60) > 12 ? Math.floor(mins / 60) - 12 : Math.floor(mins / 60), mins % 60);
  H.time = {
    mcq(r) {
      const s = r.int(8, 10) * 60 + r.pick([15, 25, 40, 45, 50]), d = r.int(70, 140);
      return mcq(r, `A lesson started at ${toT(s)} a.m. and ended at ${toT(s + d)}${s + d >= 720 ? ' p.m.' : ' a.m.'} How long was it?`, `${Math.floor(d / 60)} h ${d % 60} min`, [`${Math.floor(d / 60)} h ${(d % 60 + 10) % 60} min`, `${Math.floor(d / 60) + 1} h ${d % 60} min`, `${d % 60} min`, `${Math.floor(d / 60)} h ${(d % 60 + 40) % 60} min`], null, `From ${toT(s)} to ${toT(s + d)} is ${d} minutes = ${Math.floor(d / 60)} h ${d % 60} min`);
    },
    short(r) {
      const t = r.int(0, 1);
      if (t === 0) { const m = r.int(75, 230); return txt(`${m} min = ? h ? min  (write like 1 h 25 min)`, [`${Math.floor(m / 60)} h ${m % 60} min`, `${Math.floor(m / 60)}h ${m % 60}min`, `${Math.floor(m / 60)}h${m % 60}min`, `${Math.floor(m / 60)} h ${m % 60} mins`], `${m} = ${Math.floor(m / 60) * 60} + ${m % 60}`, null, 'h min'); }
      const s = r.int(1, 4) * 60 + r.pick([10, 20, 35, 50]), d = r.int(65, 125);
      return num(`A movie started at ${toT(s)} p.m. and ended at ${toT(s + d)} p.m. How many minutes long was it?`, d, 'min', `${toT(s)} to ${toT(s + d)} is ${d} minutes`);
    },
    word(r) {
      const n = r.pick(NAMES), e = r.int(3, 6) * 60 + r.pick([5, 10, 20, 35]), d = r.int(1, 2) * 60 + r.pick([15, 25, 40, 50]), s = e - d;
      return txt(`${n} finished a puzzle at ${toT(e)} p.m. ${n} took ${Math.floor(d / 60)} h ${d % 60} min to do it. At what time did ${n} start? (write like 2:45)`, [toT(s), toT(s) + ' pm'], `Count back ${Math.floor(d / 60)} h ${d % 60} min from ${toT(e)}: ${toT(s)}`, null, 'h:mm');
    },
  };

  H.money = {
    mcq(r) {
      const a = r.int(3, 9) * 100 + r.int(1, 19) * 5, b = r.int(2, 9) * 100 + r.int(1, 19) * 5, pay = Math.ceil((a + b + 1) / 1000) * 1000 + (r() < 0.5 ? 1000 : 0);
      const c = pay - a - b;
      return mcq(r, `${r.pick(NAMES)} buys a cap for ${money(a)} and a ball for ${money(b)}. The cashier is paid ${money(pay)}. How much change is given?`, c, [c + 100, c - 10, c + 10, pay - a], money, `${money(a)} + ${money(b)} = ${money(a + b)}; ${money(pay)} − ${money(a + b)} = ${money(c)}`);
    },
    short(r) {
      const p = r.int(1, 4) * 100 + r.pick([20, 35, 50, 75, 80]), k = r.int(2, 4);
      return num(`One pen costs ${money(p)}. How much do ${k} pens cost? (in dollars, like 6.50)`, Number(((p * k) / 100).toFixed(2)), 'dollars', `${money(p)} × ${k} = ${money(p * k)}`);
    },
    word(r) {
      const [n, m] = r.sample(NAMES, 2), a = r.int(15, 40) * 100 + r.pick([0, 50, 20, 80]), d = r.int(3, 12) * 100 + r.pick([0, 50, 30]);
      return num(`${n} has ${money(a)}. ${m} has ${money(d)} more than ${n}. How much money do they have altogether? (in dollars, like 6.50)`, Number(((2 * a + d) / 100).toFixed(2)), 'dollars', `${m}: ${money(a)} + ${money(d)} = ${money(a + d)}; altogether ${money(2 * a + d)}`);
    },
  };

  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  H.fractions = {
    mcq(r, L) {
      const t = r.int(0, 1);
      if (t === 0) {
        const fr = r.sample([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [5, 6], [3, 8], [7, 10]], 3);
        const val = (f) => f[0] / f[1];
        const order = fr.slice().sort((a, b) => val(a) - val(b)).map((f) => f.join('/')).join(', ');
        const wrong = [fr.map((f) => f.join('/')).join(', '), fr.slice().sort((a, b) => a[1] - b[1]).map((f) => f.join('/')).join(', '), fr.slice().sort((a, b) => val(b) - val(a)).map((f) => f.join('/')).join(', ')];
        return mcq(r, `Arrange from smallest to greatest: ${fr.map((f) => f.join('/')).join(', ')}`, order, wrong, null, `Change them to the same denominator to compare: ${order}`);
      }
      const d = r.pick([6, 8, 9, 10, 12]), m = r.pick([2, 3].filter((x) => d % x === 0)), small = d / m, a = r.int(1, small - 1);
      return mcq(r, `Which fraction is equal to ${a}/${small}?`, `${a * m}/${d}`, [`${a + m}/${d}`, `${a}/${d}`, `${a * m}/${small}`, `${a + 1}/${d}`], null, `${a}/${small} = ${a * m}/${d}`);
    },
    short(r) {
      const t = r.int(0, 1);
      if (t === 0) { const d = r.pick([4, 6, 8, 10, 12]), s = r.pick([2, 3].filter((x) => d % x === 0)), a = 1, b = r.int(1, d - d / s - 1), top = a * (d / s) + b; const g = gcd(top, d); return txt(`${a}/${s} + ${b}/${d} = ?  (write like 5/8)`, [`${top}/${d}`, `${top / g}/${d / g}`], `${a}/${s} = ${d / s}/${d}; ${d / s}/${d} + ${b}/${d} = ${top}/${d}${g > 1 ? ' = ' + top / g + '/' + d / g : ''}`, null, 'a/b'); }
      const d = r.pick([5, 6, 7, 8, 9, 10, 12]), a = r.int(1, d - 1);
      return txt(`1 − ${a}/${d} = ?  (write like 3/8)`, [`${d - a}/${d}`], `1 whole = ${d}/${d}; ${d}/${d} − ${a}/${d} = ${d - a}/${d}`, null, 'a/b');
    },
    word(r) {
      const n = r.pick(NAMES), d = r.pick([6, 8, 10, 12]), a = r.int(1, d / 2 - 1), b = r.int(1, d / 2 - 1);
      return txt(`${n} ate ${a}/${d} of a pizza. ${n}'s brother ate ${b}/${d} of it. What fraction of the pizza was left? (write like 3/8)`, [`${d - a - b}/${d}`, `${(d - a - b) / gcd(d - a - b, d)}/${d / gcd(d - a - b, d)}`], `Eaten: ${a + b}/${d}. Left: ${d}/${d} − ${a + b}/${d} = ${d - a - b}/${d}`, barSvg(d, 0), 'a/b');
    },
  };

  H.shapes = {
    mcq(r) { const k = r.int(2, 4), [s, n] = r.pick([['triangles', 3], ['squares', 4], ['pentagons', 5], ['hexagons', 6]]); return mcq(r, `${k} ${s} and 1 rectangle have how many corners altogether?`, k * n + 4, [k * n, k * n + 3, (k + 1) * n, k + n + 4], null, `${k} × ${n} + 4 = ${k * n + 4}`); },
    short(r) { const a = r.int(2, 6); return num(`A pattern goes: 1 square, then 3 squares, then 5 squares… How many squares are in shape number ${a + 3}?`, 2 * (a + 3) - 1, 'squares', `It goes up by 2 each time: shape n has 2 × n − 1 squares.`); },
    word(r) { const n = r.pick(NAMES), k = r.int(4, 9); return num(`${n} made ${k} squares in a row with matchsticks. Squares next to each other share one side. How many matchsticks did ${n} use?`, 3 * k + 1, 'matchsticks', `The first square needs 4, each extra square needs 3: 4 + 3 × ${k - 1} = ${3 * k + 1}`); },
  };

  H.graphs = {
    make(r) { const each = r.pick([2, 5, 10]); const labels = r.pick([['Red', 'Blue', 'Green', 'Yellow'], ['Mon', 'Tue', 'Wed', 'Thu'], ['Football', 'Swimming', 'Badminton', 'Chess']]); const rows = labels.map((l) => [l, r.int(1, 7) * each]); return { rows, each, art: M.graphHtml('Survey results', rows, each, '★') }; },
    mcq(r) { const g = this.make(r), [a, b] = r.sample(g.rows, 2), v = a[1] + b[1]; return mcq(r, `How many altogether for ${a[0]} and ${b[0]}?`, v, [(a[1] + b[1]) / g.each, v + g.each, v - g.each], null, `${a[1]} + ${b[1]} = ${v}`, g.art); },
    short(r) { const g = this.make(r), tot = g.rows.reduce((s, x) => s + x[1], 0); return num('How many were counted altogether?', tot, '', g.rows.map((x) => x[1]).join(' + ') + ' = ' + tot, g.art); },
    word(r) { const g = this.make(r), s = g.rows.slice().sort((a, b) => b[1] - a[1]), top = s[0][1] + s[1][1], bot = s[2][1] + s[3][1]; return num(`How many more for ${s[0][0]} and ${s[1][0]} together than for ${s[2][0]} and ${s[3][0]} together?`, top - bot, '', `(${s[0][1]} + ${s[1][1]}) − (${s[2][1]} + ${s[3][1]}) = ${top - bot}`, g.art); },
  };

  // Daily set: questions follow the topic order the parent picked. Challenge 1 = standard, 2 = challenging, 3 = advanced.
  function dailySet(seed, level, topics, challenge) {
    const r = U.rng('math|' + seed);
    const pHard = { 1: 0, 2: 0.6, 3: 0.9 }[challenge || 2];
    const out = { mcq: [], short: [], word: [] };
    const valid = (q) => q && q.answer !== null && q.answer !== undefined && !(q.kind === 'mcq' && (q.answer < 0 || q.options.length < 2)) && !(typeof q.answer === 'number' && (q.answer < 0 || !isFinite(q.answer))) && !/NaN|undefined/.test(q.prompt);
    const gen = (kind, n) => {
      for (let i = 0; i < n; i++) {
        const tp = topics[i % topics.length];
        let q, guard = 0;
        do {
          const hard = H[tp] && r() < pHard;
          q = hard ? H[tp][kind].call(H[tp], r, level) : M.T[tp][kind].call(M.T[tp], r, level);
          guard++;
        } while (!valid(q) && guard < 30);
        q.topic = tp;
        out[kind].push(q);
      }
    };
    gen('mcq', 5); gen('short', 5); gen('word', 3);
    return out;
  }

  M.HARD = H;
  M.dailySet = dailySet;
})(typeof window !== 'undefined' ? window : globalThis);
