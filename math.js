// Math topics and question generators for Primary 2 and 3.
(function (G) {
  const NAMES = ['Ali', 'Mei Ling', 'Raju', 'Sarah', 'Wei Jie', 'Aisha', 'Ben', 'Priya', 'Hui Min', 'Daniel', 'Nurul', 'Ethan', 'Siti', 'Arjun', 'Chloe', 'Farid'];

  // Build an MCQ from a correct value and candidate wrong values.
  function mcq(r, prompt, correct, wrongs, fmt, explain, art) {
    fmt = fmt || ((x) => String(x));
    const seen = new Set([fmt(correct)]);
    const opts = [fmt(correct)];
    for (const w of wrongs) {
      const s = fmt(w);
      if (opts.length >= 4) break;
      if (w === null || w === undefined || (typeof w === 'number' && (w < 0 || !isFinite(w))) || seen.has(s)) continue;
      seen.add(s); opts.push(s);
    }
    let k = 1;
    while (opts.length < 4 && typeof correct === 'number') {
      const s = fmt(correct + k * (r() < 0.5 ? -1 : 1) * (correct > 50 ? 10 : 1));
      if (!seen.has(s) && !s.startsWith('-')) { seen.add(s); opts.push(s); }
      k++;
    }
    const shuffled = r.shuffle(opts);
    return { kind: 'mcq', prompt, options: shuffled, answer: shuffled.indexOf(fmt(correct)), explain, art };
  }
  function num(prompt, answer, unit, explain, art) { return { kind: 'num', prompt, answer, unit: unit || '', explain, art }; }
  function txt(prompt, accepted, explain, art, hint) { return { kind: 'text', prompt, answer: accepted, explain, art, hint }; }

  const money = (c) => '$' + (c / 100).toFixed(2);

  function clockSvg(h, m) {
    const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
    const ticks = Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180, x1 = 60 + 46 * Math.sin(a), y1 = 60 - 46 * Math.cos(a), x2 = 60 + 52 * Math.sin(a), y2 = 60 - 52 * Math.cos(a);
      const tx = 60 + 38 * Math.sin(a), ty = 60 - 38 * Math.cos(a) + 4;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1d2b4f" stroke-width="2"/><text x="${tx}" y="${ty}" font-size="11" text-anchor="middle" fill="#1d2b4f" font-family="Nunito,sans-serif" font-weight="700">${i === 0 ? 12 : i}</text>`;
    }).join('');
    return `<svg class="clock" viewBox="0 0 120 120" width="150" height="150" role="img" aria-label="A clock"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#1d2b4f" stroke-width="4"/>${ticks}<line x1="60" y1="60" x2="${60 + 26 * Math.sin((ha * Math.PI) / 180)}" y2="${60 - 26 * Math.cos((ha * Math.PI) / 180)}" stroke="#e8553d" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="60" x2="${60 + 40 * Math.sin((ma * Math.PI) / 180)}" y2="${60 - 40 * Math.cos((ma * Math.PI) / 180)}" stroke="#1d2b4f" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#1d2b4f"/></svg>`;
  }
  function barSvg(n, k) {
    const w = 240 / n;
    return `<svg viewBox="0 0 250 50" width="250" height="50" role="img" aria-label="A bar cut into ${n} equal parts">${Array.from({ length: n }, (_, i) => `<rect x="${5 + i * w}" y="5" width="${w}" height="40" fill="${i < k ? '#ffc93c' : '#fff'}" stroke="#1d2b4f" stroke-width="2"/>`).join('')}</svg>`;
  }
  function graphHtml(title, rows, each, sym) {
    return `<div class="pgraph"><b>${title}</b><span class="key">Each ${sym} stands for ${each}</span>${rows.map(([n, v]) => `<div><span>${n}</span><span class="sym">${sym.repeat(v / each)}</span></div>`).join('')}</div>`;
  }

  const T = {};

  T.addsub = {
    name: 'Addition & subtraction within 1000', label: 'Add & subtract',
    mcq(r, L) {
      const add = r() < 0.5;
      let a = r.int(120, 760), b = r.int(45, add ? 999 - a : a - 15);
      const c = add ? a + b : a - b;
      return mcq(r, `What is ${a} ${add ? '+' : '−'} ${b}?`, c, [c + 10, c - 10, c + 100, c - 100, c + 1, c - 1], null, `${a} ${add ? '+' : '−'} ${b} = ${c}`);
    },
    short(r, L) {
      const t = r.int(0, 2);
      if (t === 0) { const a = r.int(150, 700), b = r.int(100, 999 - a); return num(`${a} + ${b} = ?`, a + b, '', `${a} + ${b} = ${a + b}`); }
      if (t === 1) { const a = r.int(400, 999), b = r.int(120, a - 50); return num(`${a} − ${b} = ?`, a - b, '', `${a} − ${b} = ${a - b}`); }
      const total = r.int(300, 999), b = r.int(100, total - 50);
      return num(`? + ${b} = ${total}`, total - b, '', `${total} − ${b} = ${total - b}`);
    },
    word(r, L) {
      const n = r.pick(NAMES), m = r.pick(NAMES.filter((x) => x !== n));
      const t = r.int(0, L === 'P3' ? 3 : 2);
      if (t === 0) {
        const item = r.pick(['stickers', 'marbles', 'beads', 'stamps', 'cards']);
        const a = r.int(150, 520), b = r.int(120, 470);
        return num(`${n} has ${a} ${item}. ${m} has ${b} ${item}. How many ${item} do they have altogether?`, a + b, item, `${a} + ${b} = ${a + b}`);
      }
      if (t === 1) {
        const a = r.int(400, 950), b = r.int(120, a - 80);
        return num(`A baker made ${a} buns. He sold ${b} of them. How many buns did he have left?`, a - b, 'buns', `${a} − ${b} = ${a - b}`);
      }
      if (t === 2) {
        const a = r.int(300, 900), b = r.int(100, a - 40);
        return num(`There are ${a} people at a concert and ${b} people at a play. How many more people are at the concert than at the play?`, a - b, 'more people', `${a} − ${b} = ${a - b}`);
      }
      const a = r.int(300, 600), b = r.int(80, 250), c = r.int(50, a + b - 100);
      return num(`A shop had ${a} red pens. It received ${b} more red pens. Then it sold ${c} red pens. How many red pens did it have in the end?`, a + b - c, 'red pens', `${a} + ${b} = ${a + b}, then ${a + b} − ${c} = ${a + b - c}`);
    },
  };

  T.place = {
    name: 'Numbers & place value', label: 'Place value',
    mcq(r, L) {
      const big = L === 'P3';
      const t = r.int(0, 2);
      const n = big ? r.int(1000, 9999) : r.int(100, 999);
      const digits = String(n).split('');
      if (t === 0) {
        const pos = r.int(0, digits.length - 1);
        if (digits[pos] === '0') digits[pos] = '6';
        const nn = Number(digits.join(''));
        const place = digits.length - 1 - pos, val = Number(digits[pos]) * 10 ** place;
        return mcq(r, `In ${nn}, what is the value of the digit ${digits[pos]}?`, val, [Number(digits[pos]), Number(digits[pos]) * 10 ** ((place + 1) % 4), Number(digits[pos]) * 10 ** ((place + 3) % 4), Number(digits[pos]) * 10 ** ((place + 2) % 4)], null, `The ${digits[pos]} is in the ${['ones', 'tens', 'hundreds', 'thousands'][place]} place, so it stands for ${val}.`);
      }
      if (t === 1) {
        const set = new Set(); while (set.size < 4) set.add(big ? r.int(1000, 9999) : r.int(100, 999));
        const arr = [...set], mx = Math.max(...arr), wantMax = r() < 0.5, ans = wantMax ? mx : Math.min(...arr);
        return mcq(r, `Which number is the ${wantMax ? 'greatest' : 'smallest'}?`, ans, arr.filter((x) => x !== ans), null, `Compare the digits from the left. ${ans} is the ${wantMax ? 'greatest' : 'smallest'}.`);
      }
      const h = r.int(1, 9), te = r.int(0, 9), o = r.int(1, 9), th = big ? r.int(1, 9) : 0;
      const val = th * 1000 + h * 100 + te * 10 + o;
      const parts = [th ? th * 1000 : 0, h * 100, te * 10, o].filter(Boolean).join(' + ');
      return mcq(r, `What is ${parts}?`, val, [th * 1000 + h * 10 + te * 100 + o, val + 10, th * 100 + h * 1000 + te * 10 + o, Number(String(val).split('').reverse().join(''))], null, `${parts} = ${val}`);
    },
    short(r, L) {
      const big = L === 'P3', t = r.int(0, 2);
      if (t === 0) {
        const step = r.pick(big ? [10, 100, 1000] : [1, 10, 100]), more = r() < 0.5;
        const n = big ? r.int(2000, 8500) : r.int(150, 850);
        return num(`What number is ${step} ${more ? 'more' : 'less'} than ${n}?`, more ? n + step : n - step, '', `${n} ${more ? '+' : '−'} ${step} = ${more ? n + step : n - step}`);
      }
      if (t === 1) {
        const step = r.pick(big ? [50, 100, 200, 500] : [5, 10, 50, 100]), s = r.int(1, 5) * step + (big ? 1000 : 100);
        const seq = [0, 1, 2, 3].map((i) => s + i * step);
        return num(`Find the missing number: ${seq.join(', ')}, ?`, s + 4 * step, '', `The numbers go up by ${step} each time.`);
      }
      const n = big ? r.int(1000, 9999) : r.int(100, 999);
      const tens = Math.floor((n % 100) / 10);
      return num(`How many tens are in the tens place of ${n}?`, tens, 'tens', `In ${n}, the tens digit is ${tens}.`);
    },
    word(r, L) {
      const n = r.pick(NAMES);
      if (L === 'P3') {
        const a = r.int(1, 9), b = r.int(1, 9), c = r.int(1, 9);
        return num(`${n} has ${a} thousand-dollar cheques, ${b} hundred-dollar notes and ${c} ten-dollar notes. How much money does ${n} have?`, a * 1000 + b * 100 + c * 10, 'dollars', `${a * 1000} + ${b * 100} + ${c * 10} = ${a * 1000 + b * 100 + c * 10}`);
      }
      const a = r.int(1, 9), b = r.int(1, 9), c = r.int(1, 9);
      return num(`${n} has ${a} boxes of 100 beads, ${b} packets of 10 beads and ${c} loose beads. How many beads does ${n} have?`, a * 100 + b * 10 + c, 'beads', `${a * 100} + ${b * 10} + ${c} = ${a * 100 + b * 10 + c}`);
    },
  };

  T.mul = {
    name: 'Multiplication & division (2, 3, 4, 5, 10)', label: 'Times tables 2–10',
    tables: [2, 3, 4, 5, 10],
    mcq(r) {
      const a = r.pick(this.tables), b = r.int(2, 10);
      if (r() < 0.6) return mcq(r, `What is ${a} × ${b}?`, a * b, [a * (b + 1), a * (b - 1), a + b, a * b + 2], null, `${a} × ${b} = ${a * b}`);
      return mcq(r, `What is ${a * b} ÷ ${a}?`, b, [b + 1, b - 1, a, b + 2], null, `${a} × ${b} = ${a * b}, so ${a * b} ÷ ${a} = ${b}`);
    },
    short(r) {
      const a = r.pick(this.tables), b = r.int(2, 10), t = r.int(0, 2);
      if (t === 0) return num(`${a} × ${b} = ?`, a * b, '', `${a} × ${b} = ${a * b}`);
      if (t === 1) return num(`${a} × ? = ${a * b}`, b, '', `${a} × ${b} = ${a * b}`);
      return num(`${a * b} ÷ ${a} = ?`, b, '', `${a * b} ÷ ${a} = ${b}`);
    },
    word(r) {
      const a = r.pick(this.tables), b = r.int(3, 10), n = r.pick(NAMES), t = r.int(0, 2);
      if (t === 0) return num(`There are ${b} plates. Each plate has ${a} cookies. How many cookies are there altogether?`, a * b, 'cookies', `${b} × ${a} = ${a * b}`);
      if (t === 1) return num(`${n} shares ${a * b} sweets equally among ${a} friends. How many sweets does each friend get?`, b, 'sweets', `${a * b} ÷ ${a} = ${b}`);
      return num(`${n} puts ${a * b} oranges into bags of ${a}. How many bags does ${n} need?`, b, 'bags', `${a * b} ÷ ${a} = ${b}`);
    },
  };

  T.mul3 = {
    name: 'Multiplication & division (6, 7, 8, 9)', label: 'Times tables 6–9',
    tables: [6, 7, 8, 9],
    mcq(r) {
      if (r() < 0.25) { const a = r.int(12, 45), b = r.int(2, 5); return mcq(r, `What is ${a} × ${b}?`, a * b, [a * b + 10, a * b - 10, a + b, a * (b + 1)], null, `${a} × ${b} = ${a * b}`); }
      return T.mul.mcq.call(this, r);
    },
    short(r) { return T.mul.short.call(this, r); },
    word(r) {
      const t = r.int(0, 2), n = r.pick(NAMES);
      if (t === 0) { const a = r.pick(this.tables), b = r.int(3, 9), c = r.int(2, a - 1); return num(`${n} has ${a * b + c} stickers. ${n} puts them into groups of ${a}. How many stickers are left over?`, c, 'stickers', `${a * b + c} ÷ ${a} = ${b} remainder ${c}`); }
      if (t === 1) { const a = r.pick(this.tables), b = r.int(3, 9), cost = a * b, pay = Math.ceil((cost + 1) / 10) * 10; return num(`A book costs $${a}. ${n} buys ${b} books and pays with $${pay}. How much change does ${n} get?`, pay - cost, 'dollars', `${b} × $${a} = $${cost}. Change = $${pay} − $${cost} = $${pay - cost}`); }
      const a = r.pick(this.tables), b = r.int(4, 9);
      return num(`Each box holds ${a} cupcakes. How many cupcakes are there in ${b} boxes?`, a * b, 'cupcakes', `${b} × ${a} = ${a * b}`);
    },
  };

  function measure(unitBig, unitSmall, factor, things, nameBig, nameSmall) {
    return {
      mcq(r, L) {
        const t = r.int(0, 2);
        if (t === 0) {
          const [obj, u] = r.pick(things);
          return mcq(r, `Which unit is best to measure the ${nameBig === 'length' ? 'length' : nameBig} of ${obj}?`, u, [unitBig, unitSmall, 'kg', 'ℓ', 'm', 'cm', 'g', 'ml'].filter((x) => x !== u), null, `We use ${u} for ${obj}.`);
        }
        if (t === 1) {
          const a = r.int(1, 8), b = r.int(5, factor - 5);
          const v = a * factor + b;
          return mcq(r, `${a} ${unitBig} ${b} ${unitSmall} = ? ${unitSmall}`, v, [a * 100 + b, a + b, a * 10 + b, v + factor], null, `${a} ${unitBig} = ${a * factor} ${unitSmall}, so ${a * factor} + ${b} = ${v} ${unitSmall}`);
        }
        const set = new Set(); while (set.size < 4) set.add(r.int(2, 9) * (r() < 0.5 ? factor : 1) + r.int(0, 40));
        const vals = [...set], mx = Math.max(...vals);
        const f = (v) => v >= factor ? `${Math.floor(v / factor)} ${unitBig} ${v % factor ? (v % factor) + ' ' + unitSmall : ''}`.trim() : `${v} ${unitSmall}`;
        return mcq(r, `Which is the ${nameBig === 'length' ? 'longest' : nameBig === 'mass' ? 'heaviest' : 'greatest volume'}?`, f(mx), vals.filter((v) => v !== mx).map(f), null, `Change all to ${unitSmall} to compare: ${f(mx)} = ${mx} ${unitSmall}.`);
      },
      short(r, L) {
        const t = r.int(0, 2);
        if (t === 0) { const a = r.int(2, 9); return num(`${a} ${unitBig} = ? ${unitSmall}`, a * factor, unitSmall, `1 ${unitBig} = ${factor} ${unitSmall}`); }
        if (t === 1) { const a = r.int(15, 480), b = r.int(15, 480); return num(`${a} ${unitSmall} + ${b} ${unitSmall} = ? ${unitSmall}`, a + b, unitSmall, `${a} + ${b} = ${a + b}`); }
        const a = r.int(1, 6), b = r.int(10, factor - 10);
        return num(`${a * factor + b} ${unitSmall} = ${a} ${unitBig} ? ${unitSmall}`, b, unitSmall, `${a * factor + b} ${unitSmall} = ${a} ${unitBig} ${b} ${unitSmall}`);
      },
    };
  }

  T.length = Object.assign(measure('m', 'cm', 100, [['a pencil', 'cm'], ['a classroom', 'm'], ['an eraser', 'cm'], ['a swimming pool', 'm'], ['a book', 'cm'], ['a bus', 'm']], 'length'), {
    name: 'Length (m and cm)', label: 'Length',
    word(r, L) {
      const n = r.pick(NAMES), t = r.int(0, 2);
      if (t === 0) { const a = r.int(120, 480), b = r.int(30, a - 40); return num(`${n} had a ribbon ${a} cm long. ${n} cut off ${b} cm. How long is the ribbon now?`, a - b, 'cm', `${a} − ${b} = ${a - b}`); }
      if (t === 1) { const a = r.int(35, 95), b = r.int(20, 80); return num(`A blue rope is ${a} m long. A red rope is ${b} m longer than the blue rope. How long is the red rope?`, a + b, 'm', `${a} + ${b} = ${a + b}`); }
      const a = r.int(2, 6), b = r.int(10, 90);
      return num(`${n} walked ${a} m ${b} cm. How many centimetres did ${n} walk?`, a * 100 + b, 'cm', `${a} m = ${a * 100} cm, ${a * 100} + ${b} = ${a * 100 + b}`);
    },
  });

  T.mass = Object.assign(measure('kg', 'g', 1000, [['a watermelon', 'kg'], ['a paper clip', 'g'], ['a bag of rice', 'kg'], ['an apple', 'g'], ['a child', 'kg'], ['a pencil', 'g']], 'mass'), {
    name: 'Mass (kg and g)', label: 'Mass',
    word(r) {
      const t = r.int(0, 1), n = r.pick(NAMES);
      if (t === 0) { const a = r.int(250, 700), b = r.int(150, 600); return num(`A bag of flour has a mass of ${a} g. A bag of sugar has a mass of ${b} g. What is their total mass?`, a + b, 'g', `${a} + ${b} = ${a + b}`); }
      const a = r.int(20, 45), b = r.int(5, a - 5);
      return num(`${n} has a mass of ${a} kg. ${n}'s little brother is ${b} kg lighter. What is the brother's mass?`, a - b, 'kg', `${a} − ${b} = ${a - b}`);
    },
  });

  T.volume = Object.assign(measure('ℓ', 'ml', 1000, [['a bathtub', 'ℓ'], ['a teaspoon', 'ml'], ['a fish tank', 'ℓ'], ['a cup', 'ml'], ['a bucket', 'ℓ'], ['a small bottle', 'ml']], 'volume'), {
    name: 'Volume of liquid (ℓ and ml)', label: 'Volume',
    word(r) {
      const t = r.int(0, 1);
      if (t === 0) { const a = r.int(500, 950), b = r.int(100, a - 100); return num(`A jug had ${a} ml of juice. ${b} ml was poured out. How much juice is left?`, a - b, 'ml', `${a} − ${b} = ${a - b}`); }
      const a = r.int(3, 9), b = r.int(2, 8), c = r.int(1, 5);
      return num(`A tank has ${a} ℓ of water. ${b} ℓ more is added. Then ${c} ℓ is used. How much water is in the tank now?`, a + b - c, 'ℓ', `${a} + ${b} − ${c} = ${a + b - c}`);
    },
  });
  const fmtTime = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  T.time = {
    name: 'Time', label: 'Time',
    mcq(r, L) {
      const t = r.int(0, 2);
      if (t === 0) {
        const h = r.int(1, 12), m = r.pick(L === 'P3' ? [5, 10, 15, 20, 25, 35, 40, 45, 50, 55] : [0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55]);
        const h2 = (h % 12) + 1;
        return mcq(r, 'What time does the clock show?', fmtTime(h, m), [fmtTime(h2, m), fmtTime(h, (m + 30) % 60), fmtTime(m / 5 || 12, h * 5 % 60), fmtTime(h === 1 ? 12 : h - 1, m)], null, `The short hand is just past ${h} and the long hand points to ${m / 5 || 12}, so it is ${fmtTime(h, m)}.`, clockSvg(h, m));
      }
      if (t === 1) {
        const h = r.int(1, 10), m = r.pick([0, 15, 30, 45]), add = r.pick([15, 30, 45, 60]);
        const tot = h * 60 + m + add, ans = fmtTime(Math.floor(tot / 60) > 12 ? Math.floor(tot / 60) - 12 : Math.floor(tot / 60), tot % 60);
        return mcq(r, `It is ${fmtTime(h, m)}. What time will it be in ${add} minutes?`, ans, [fmtTime(h, (m + add) % 60), fmtTime(h + 1, m), fmtTime(h + 1, (m + 15) % 60), fmtTime(h, m + 5)], null, `Count on ${add} minutes from ${fmtTime(h, m)}.`);
      }
      const acts = [['eat breakfast', 'a.m.'], ['go to bed', 'p.m.'], ['have dinner', 'p.m.'], ['go to school', 'a.m.'], ['eat lunch', 'p.m.']];
      const [act, ans] = r.pick(acts);
      return mcq(r, `Which is the most likely time you ${act}?`, (ans === 'a.m.' ? '7:00 ' : act === 'eat lunch' ? '12:30 ' : act === 'go to bed' ? '9:00 ' : '7:00 ') + ans, ['3:00 a.m.', '7:00 ' + (ans === 'a.m.' ? 'p.m.' : 'a.m.'), '2:00 a.m.', '11:00 p.m.', '4:00 p.m.'], null, `A.m. is from midnight to noon. P.m. is from noon to midnight.`);
    },
    short(r, L) {
      const t = r.int(0, 2);
      if (t === 0) { const h = r.int(1, 4); return num(`${h} h = ? min`, h * 60, 'min', `1 h = 60 min, so ${h} h = ${h * 60} min`); }
      if (t === 1) { const h = r.int(1, 3), m = r.int(5, 55); return num(`${h} h ${m} min = ? min`, h * 60 + m, 'min', `${h * 60} + ${m} = ${h * 60 + m}`); }
      const h = r.int(1, 10), m = r.pick([0, 10, 15, 20, 30]), add = r.pick([20, 25, 35, 40]);
      return num(`A show starts at ${fmtTime(h, m)} and ends at ${fmtTime(h + Math.floor((m + add) / 60), (m + add) % 60)}. How many minutes long is it?`, add, 'min', `From ${fmtTime(h, m)} to the end is ${add} minutes.`);
    },
    word(r, L) {
      const n = r.pick(NAMES), t = r.int(0, 1);
      if (t === 0) { const h = r.int(2, 5), m = r.pick([0, 15, 30]), d = r.pick([45, 50, 55, 35]); const tot = h * 60 + m + d; return txt(`${n} started homework at ${fmtTime(h, m)} p.m. and took ${d} minutes. At what time did ${n} finish? (Write it like 4:30)`, [fmtTime(Math.floor(tot / 60), tot % 60), fmtTime(Math.floor(tot / 60), tot % 60) + ' pm', fmtTime(Math.floor(tot / 60), tot % 60) + ' p.m'], `${fmtTime(h, m)} + ${d} min = ${fmtTime(Math.floor(tot / 60), tot % 60)}`, null, 'h:mm'); }
      const a = r.int(20, 50), b = r.int(15, 45);
      return num(`${n} spent ${a} minutes reading and ${b} minutes drawing. How many minutes did ${n} spend altogether?`, a + b, 'min', `${a} + ${b} = ${a + b}`);
    },
  };

  T.money = {
    name: 'Money', label: 'Money',
    mcq(r) {
      const t = r.int(0, 2);
      if (t === 0) { const c = r.int(105, 995); return mcq(r, `${money(c)} = ? cents`, c, [c / 10 | 0, c + 100, c * 10, c - 100], (x) => x + '¢', `$1 = 100¢, so ${money(c)} = ${c}¢`); }
      if (t === 1) { const a = r.int(120, 650), b = r.int(80, 340); return mcq(r, `${money(a)} + ${money(b)} = ?`, a + b, [a + b + 10, a + b - 100, a + b + 100, a + b - 10], money, `Add the dollars and cents: ${money(a + b)}`); }
      const p = r.int(15, 95) * 5;
      return mcq(r, `A toy costs ${money(p)}. You pay with a $10 note. How much change do you get?`, 1000 - p, [1000 - p + 100, 1000 - p - 10, p, 1000 - p + 10], money, `${money(1000)} − ${money(p)} = ${money(1000 - p)}`);
    },
    short(r) {
      const t = r.int(0, 1);
      if (t === 0) { const d = r.int(1, 9), c = r.int(1, 19) * 5; return num(`${d} dollars ${c} cents = ? cents`, d * 100 + c, '¢', `${d * 100} + ${c} = ${d * 100 + c}`); }
      const a = r.int(2, 9) * 100 + r.int(1, 19) * 5, b = r.int(1, Math.floor(a / 100) - 1) * 100 + r.int(1, 9) * 5;
      return num(`${money(a)} − ${money(b)} = $?`, Number(((a - b) / 100).toFixed(2)), '', `${money(a)} − ${money(b)} = ${money(a - b)}`);
    },
    word(r, L) {
      const n = r.pick(NAMES), t = r.int(0, 1);
      if (t === 0) { const a = r.int(2, 6) * 100 + r.pick([20, 50, 80, 45, 90]), b = r.int(1, 4) * 100 + r.pick([30, 50, 75, 10]); return num(`${n} bought a book for ${money(a)} and a pen for ${money(b)}. How much did ${n} spend? (Answer in dollars, like 6.50)`, Number(((a + b) / 100).toFixed(2)), 'dollars', `${money(a)} + ${money(b)} = ${money(a + b)}`); }
      const s = r.int(10, 20), c = r.int(3, 9);
      return num(`${n} had $${s}. ${n} spent $${c} on lunch and saved the rest. How much did ${n} save?`, s - c, 'dollars', `$${s} − $${c} = $${s - c}`);
    },
  };

  T.fractions = {
    name: 'Fractions', label: 'Fractions',
    mcq(r, L) {
      const t = r.int(0, L === 'P3' ? 2 : 1);
      if (t === 0) { const n = r.int(3, 8), k = r.int(1, n - 1); return mcq(r, 'What fraction of the bar is shaded?', `${k}/${n}`, [`${n - k}/${n}`, `${k}/${n + 1}`, `${n}/${k}`, `1/${n}`], null, `${k} out of ${n} equal parts are shaded.`, barSvg(n, k)); }
      if (t === 1) { const a = r.int(2, 6), b = r.int(a + 1, 10); const big = r() < 0.5; return mcq(r, `Which fraction is ${big ? 'greater' : 'smaller'}?`, big ? `1/${a}` : `1/${b}`, [big ? `1/${b}` : `1/${a}`], null, `When the top number is 1, the smaller the bottom number, the bigger the fraction.`); }
      const d = r.int(2, 5), m = r.int(2, 3), k = r.int(1, d - 1);
      return mcq(r, `Which fraction is equal to ${k}/${d}?`, `${k * m}/${d * m}`, [`${k + m}/${d + m}`, `${k * m}/${d}`, `${k}/${d * m}`, `${k + 1}/${d * m}`], null, `Multiply top and bottom by ${m}: ${k}/${d} = ${k * m}/${d * m}`);
    },
    short(r, L) {
      if (L === 'P3' && r() < 0.6) {
        const d = r.pick([5, 6, 7, 8, 9, 10, 12]), a = r.int(1, d - 3), b = r.int(1, d - a - 1), add = r() < 0.6;
        const ans = add ? a + b : a;
        return txt(add ? `${a}/${d} + ${b}/${d} = ? (write like 3/8)` : `${a + b}/${d} − ${b}/${d} = ? (write like 3/8)`, [`${ans}/${d}`], `${add ? a + ' + ' + b : (a + b) + ' − ' + b} = ${ans}, so the answer is ${ans}/${d}`, null, 'a/b');
      }
      const n = r.int(3, 8), k = r.int(1, n - 1);
      return txt(`What fraction of the bar is NOT shaded? (write like 2/5)`, [`${n - k}/${n}`], `${n - k} out of ${n} parts are not shaded.`, barSvg(n, k), 'a/b');
    },
    word(r, L) {
      const n = r.pick(NAMES);
      const d = r.pick([4, 5, 6, 8]), k = r.int(1, d - 1);
      if (L === 'P3') return txt(`${n} cut a pizza into ${d} equal slices and ate ${k} slices. What fraction of the pizza was left? (write like 3/8)`, [`${d - k}/${d}`], `${d - k} of ${d} slices were left: ${d - k}/${d}`, null, 'a/b');
      return txt(`A cake is cut into ${d} equal pieces. ${n} eats ${k} piece${k > 1 ? 's' : ''}. What fraction of the cake did ${n} eat? (write like 1/4)`, [`${k}/${d}`], `${k} out of ${d} pieces: ${k}/${d}`, null, 'a/b');
    },
  };

  const SHAPES = [['triangle', 3, 3], ['square', 4, 4], ['rectangle', 4, 4], ['pentagon', 5, 5], ['hexagon', 6, 6]];
  const SOLIDS = [['cube', 6, 'flat'], ['cylinder', 3, 'flat and curved'], ['cone', 2, 'flat and curved'], ['sphere', 1, 'curved']];
  T.shapes = {
    name: 'Shapes & patterns', label: 'Shapes',
    mcq(r) {
      const t = r.int(0, 2);
      if (t === 0) { const [s, sides] = r.pick(SHAPES); return mcq(r, `How many sides does a ${s} have?`, sides, [sides + 1, sides - 1, sides + 2], null, `A ${s} has ${sides} sides.`); }
      if (t === 1) { const [s, , surf] = r.pick(SOLIDS); return mcq(r, `What kind of faces does a ${s} have?`, surf, ['flat', 'curved', 'flat and curved', 'no faces'].filter((x) => x !== surf), null, `A ${s} has ${surf} faces.`); }
      const pats = [['●', '▲'], ['■', '●', '●'], ['▲', '▲', '■'], ['★', '●', '■']];
      const p = r.pick(pats), len = 7, seq = Array.from({ length: len }, (_, i) => p[i % p.length]);
      return mcq(r, `What comes next? ${seq.join(' ')} ?`, p[len % p.length], ['●', '▲', '■', '★'].filter((x) => x !== p[len % p.length]), null, `The pattern repeats: ${p.join(' ')}`);
    },
    short(r) {
      const t = r.int(0, 1);
      if (t === 0) { const [s, , corners] = r.pick(SHAPES); return num(`How many corners does a ${s} have?`, corners, 'corners', `A ${s} has ${corners} corners.`); }
      const a = r.pick(SHAPES), b = r.pick(SHAPES), c = r.int(2, 4);
      return num(`How many sides are there altogether in ${c} ${a[0]}s and 1 ${b[0]}?`, c * a[1] + b[1], 'sides', `${c} × ${a[1]} + ${b[1]} = ${c * a[1] + b[1]}`);
    },
    word(r) {
      const n = r.pick(NAMES), k = r.int(3, 7);
      return num(`${n} used straws to make ${k} triangles and ${k - 1} squares. Each side needs one straw. How many straws did ${n} use?`, k * 3 + (k - 1) * 4, 'straws', `${k} × 3 + ${k - 1} × 4 = ${k * 3 + (k - 1) * 4}`);
    },
  };

  T.graphs = {
    name: 'Picture graphs', label: 'Picture graphs',
    make(r) {
      const sets = [['Favourite fruits', ['Apple', 'Banana', 'Mango', 'Grapes']], ['Pets owned', ['Cats', 'Dogs', 'Fish', 'Birds']], ['Books read', ['Mon', 'Tue', 'Wed', 'Thu']]];
      const [title, labels] = r.pick(sets), each = r.pick([1, 2, 5]);
      const rows = labels.map((l) => [l, r.int(1, 6) * each]);
      return { title, rows, each, art: graphHtml(title, rows, each, '★') };
    },
    mcq(r) {
      const g = this.make(r), vals = g.rows.map((x) => x[1]), mx = Math.max(...vals);
      const top = g.rows.filter((x) => x[1] === mx).map((x) => x[0]);
      if (top.length === 1) return mcq(r, `Look at the picture graph. Which has the most?`, top[0], g.rows.map((x) => x[0]).filter((x) => x !== top[0]), null, `${top[0]} has the most stars.`, g.art);
      const row = r.pick(g.rows);
      return mcq(r, `Look at the picture graph. How many for ${row[0]}?`, row[1], [row[1] / g.each, row[1] + g.each, row[1] - g.each, row[1] + 1], null, `${row[1] / g.each} stars × ${g.each} = ${row[1]}`, g.art);
    },
    short(r) {
      const g = this.make(r), [a, b] = r.sample(g.rows, 2);
      return num(`Look at the picture graph. What is the total for ${a[0]} and ${b[0]}?`, a[1] + b[1], '', `${a[1]} + ${b[1]} = ${a[1] + b[1]}`, g.art);
    },
    word(r) {
      const g = this.make(r);
      const sorted = g.rows.slice().sort((x, y) => y[1] - x[1]);
      const [a, b] = [sorted[0], sorted[sorted.length - 1]];
      return num(`Look at the picture graph. How many more for ${a[0]} than for ${b[0]}?`, a[1] - b[1], '', `${a[1]} − ${b[1]} = ${a[1] - b[1]}`, g.art);
    },
  };

  const ORDER = ['addsub', 'place', 'mul', 'mul3', 'length', 'mass', 'volume', 'time', 'money', 'fractions', 'shapes', 'graphs'];
  const DEFAULT_PLAN = {
    P2: { 1: ['addsub', 'place'], 2: ['mul', 'length'], 3: ['money', 'time'], 4: ['fractions', 'mass'], 5: ['addsub', 'mul', 'volume'] },
    P3: { 1: ['addsub', 'place'], 2: ['mul3', 'mul'], 3: ['money', 'time'], 4: ['fractions', 'length'], 5: ['mass', 'volume', 'addsub'] },
  };

  function topicsFor(plan, level, date) {
    const w = U.weekday(date);
    const p = plan && plan[w] && plan[w].length ? plan[w] : null;
    if (p) return p.filter((t) => T[t] && (level === 'P3' || t !== 'mul3'));
    const d = DEFAULT_PLAN[level] || DEFAULT_PLAN.P2;
    if (d[w]) return d[w];
    // Weekends: practise a mix.
    const r = U.rng('weekend' + date);
    return r.sample(ORDER.filter((t) => (level === 'P3' || t !== 'mul3') && t !== 'graphs' && t !== 'shapes'), 3);
  }

  function dailySet(seed, level, topics) {
    const r = U.rng('math|' + seed);
    const pick = (i) => topics[i % topics.length];
    const out = { mcq: [], short: [], word: [] };
    const gen = (kind, n) => {
      const tops = r.shuffle(Array.from({ length: n }, (_, i) => pick(i)));
      for (let i = 0; i < n; i++) {
        let q, guard = 0;
        do { q = T[tops[i]][kind](r, level); guard++; } while ((q.answer === null || q.answer === undefined || (q.kind === 'mcq' && q.answer < 0) || (typeof q.answer === 'number' && q.answer < 0)) && guard < 20);
        q.topic = tops[i];
        out[kind].push(q);
      }
    };
    gen('mcq', 5); gen('short', 5); gen('word', 3);
    return out;
  }

  G.MathQ = { T, ORDER, DEFAULT_PLAN, topicsFor, dailySet, clockSvg, mcq, num, txt, money, barSvg, graphHtml, NAMES, fmtTime };
})(typeof window !== 'undefined' ? window : globalThis);
