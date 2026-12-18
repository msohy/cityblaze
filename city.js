// City builder: the catalogue of things to build and how each one is drawn.
(function (G) {
  const CATS = [
    ['homes', 'Homes'], ['food', 'Shops & food'], ['services', 'Services'], ['fun', 'Parks & fun'], ['roads', 'Roads & nature'], ['special', 'Special'],
  ];
  // id, name, category, cost, population, fun
  const ITEMS = [
    ['road', 'Road', 'roads', 5, 0, 0], ['tree', 'Tree', 'roads', 10, 0, 1], ['flowers', 'Flower bed', 'roads', 8, 0, 1], ['busstop', 'Bus stop', 'roads', 40, 0, 1], ['lamp', 'Street lamp', 'roads', 15, 0, 0],
    ['house', 'House', 'homes', 60, 4, 0], ['cottage', 'Cottage', 'homes', 80, 4, 1], ['bungalow', 'Bungalow', 'homes', 150, 6, 1], ['flat', 'Block of flats', 'homes', 220, 20, 0], ['condo', 'Tall condo', 'homes', 400, 35, 1],
    ['minimart', 'Mini-mart', 'food', 100, 0, 1], ['cafe', 'Café', 'food', 120, 0, 2], ['bakery', 'Bakery', 'food', 120, 0, 2], ['icecream', 'Ice cream shop', 'food', 140, 0, 3], ['hawker', 'Hawker centre', 'food', 260, 0, 3], ['supermarket', 'Supermarket', 'food', 300, 0, 1],
    ['school', 'School', 'services', 300, 0, 1], ['library', 'Library', 'services', 250, 0, 2], ['police', 'Police station', 'services', 300, 0, 0], ['fire', 'Fire station', 'services', 300, 0, 0], ['hospital', 'Hospital', 'services', 450, 0, 0], ['postoffice', 'Post office', 'services', 180, 0, 0],
    ['park', 'Park', 'fun', 150, 0, 4], ['playground', 'Playground', 'fun', 180, 0, 5], ['pond', 'Duck pond', 'fun', 100, 0, 3], ['fountain', 'Fountain', 'fun', 120, 0, 3], ['pool', 'Swimming pool', 'fun', 260, 0, 5], ['cinema', 'Cinema', 'fun', 350, 0, 6], ['museum', 'Museum', 'fun', 500, 0, 6],
    ['carousel', 'Carousel', 'fun', 450, 0, 8], ['ferris', 'Ferris wheel', 'fun', 650, 0, 10], ['coaster', 'Roller coaster', 'fun', 900, 0, 14], ['stadium', 'Stadium', 'fun', 800, 0, 12], ['zoo', 'Zoo', 'fun', 950, 0, 14],
    ['castle', 'Castle', 'special', 0, 2, 20], ['rocket', 'Rocket pad', 'special', 0, 0, 20], ['statue', 'Golden statue', 'special', 0, 0, 15], ['lighthouse', 'Lighthouse', 'special', 0, 0, 15], ['balloon', 'Hot-air balloon', 'special', 0, 0, 15], ['dragon', 'Dragon fountain', 'special', 0, 0, 18],
  ].map(([id, name, cat, cost, pop, fun]) => ({ id, name, cat, cost, pop, fun }));
  const BY = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
  const SPECIALS = ITEMS.filter((i) => i.cat === 'special').map((i) => i.id);

  const win = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h || w}" rx="1.5" fill="${c || '#bfe6ff'}" stroke="#2c3e63" stroke-width="1"/>`;
  const box = (x, y, w, h, fill, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="#2c3e63" stroke-width="1.5" ${extra || ''}/>`;
  const roof = (x1, x2, yb, yt, fill) => `<polygon points="${x1},${yb} ${(x1 + x2) / 2},${yt} ${x2},${yb}" fill="${fill}" stroke="#2c3e63" stroke-width="1.5" stroke-linejoin="round"/>`;
  const awning = (x, y, w, a, b) => Array.from({ length: 6 }, (_, i) => `<rect x="${x + (i * w) / 6}" y="${y}" width="${w / 6}" height="7" fill="${i % 2 ? b : a}"/>`).join('') + `<rect x="${x}" y="${y}" width="${w}" height="7" fill="none" stroke="#2c3e63" stroke-width="1.2"/>`;
  const sign = (x, y, w, t, bg, fg) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="2" fill="${bg}" stroke="#2c3e63"/><text x="${x + w / 2}" y="${y + 7}" font-size="6.5" font-weight="800" text-anchor="middle" fill="${fg || '#fff'}" font-family="Nunito,sans-serif">${t}</text>`;
  const treeAt = (x, y, s) => { s = s || 1; return `<rect x="${x - 1.5 * s}" y="${y}" width="${3 * s}" height="${8 * s}" fill="#8a5a2b"/><circle cx="${x}" cy="${y - 2 * s}" r="${8 * s}" fill="#3fa34d" stroke="#25713a" stroke-width="1.2"/><circle cx="${x - 3 * s}" cy="${y - 4 * s}" r="${3 * s}" fill="#5cc062"/>`; };

  const DRAW = {
    tree: () => treeAt(32, 36, 1.6) + treeAt(14, 50, 0.8),
    flowers: () => [[16, 20, '#ff6b9a'], [30, 16, '#ffd23f'], [46, 22, '#ff8c42'], [20, 38, '#b57bff'], [38, 34, '#ff6b9a'], [50, 44, '#ffd23f'], [26, 50, '#ff8c42'], [42, 52, '#b57bff']].map(([x, y, c]) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 7}" stroke="#2f8a3b" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4" fill="${c}" stroke="#2c3e63" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="1.4" fill="#fff6c2"/>`).join(''),
    busstop: () => `<rect x="6" y="40" width="52" height="10" fill="#cfd6df"/>${box(12, 20, 40, 4, '#2b9bd8')}<rect x="14" y="24" width="2.5" height="20" fill="#556"/><rect x="47" y="24" width="2.5" height="20" fill="#556"/>${box(18, 36, 26, 4, '#b07a45')}<rect x="54" y="12" width="2" height="34" fill="#556"/><circle cx="55" cy="12" r="5" fill="#ffd23f" stroke="#2c3e63"/>`,
    lamp: () => `<rect x="30" y="16" width="4" height="40" fill="#3c4a63"/><rect x="24" y="54" width="16" height="4" fill="#3c4a63"/><path d="M22 18 h20 l-4 -8 h-12z" fill="#3c4a63"/><circle cx="32" cy="20" r="4" fill="#ffe680"/>`,
    house: () => box(14, 30, 36, 24, '#ffe3b3') + roof(10, 54, 31, 12, '#e8553d') + box(28, 40, 9, 14, '#8a5a2b') + win(17, 36, 8) + win(40, 36, 8),
    cottage: () => box(12, 32, 40, 22, '#fff4e0') + roof(8, 56, 33, 14, '#3d7fd9') + box(20, 40, 9, 14, '#d98a3d') + win(36, 38, 10) + `<rect x="40" y="14" width="6" height="12" fill="#b04a3a"/>`,
    bungalow: () => box(6, 30, 52, 24, '#f4f0ff') + `<polygon points="3,31 16,16 48,16 61,31" fill="#6a4fc7" stroke="#2c3e63" stroke-width="1.5"/>` + box(28, 40, 9, 14, '#6b4423') + win(10, 36, 9) + win(44, 36, 9) + `<rect x="2" y="54" width="60" height="4" fill="#9ed36a"/>`,
    flat: () => box(14, 6, 36, 50, '#f7f2e6') + `<rect x="14" y="6" width="36" height="5" fill="#2bb3a3" stroke="#2c3e63"/>` + [14, 23, 32, 41].map((y) => [18, 28, 38].map((x) => win(x, y, 6)).join('')).join('') + box(28, 48, 8, 8, '#2bb3a3'),
    condo: () => box(18, 2, 28, 54, '#9fd4ff') + Array.from({ length: 8 }, (_, i) => `<line x1="18" y1="${8 + i * 6}" x2="46" y2="${8 + i * 6}" stroke="#2c6ea0" stroke-width="1"/>`).join('') + `<line x1="32" y1="2" x2="32" y2="56" stroke="#2c6ea0"/>` + box(26, 50, 12, 6, '#3c4a63'),
    minimart: () => box(8, 26, 48, 28, '#fff') + awning(6, 26, 52, '#2fae5b', '#fff') + sign(14, 16, 36, 'MART', '#2fae5b') + win(12, 38, 14, 10) + box(34, 38, 12, 16, '#bfe6ff'),
    cafe: () => box(10, 26, 44, 28, '#ffe9d1') + awning(8, 26, 48, '#a0522d', '#ffe9d1') + sign(14, 16, 36, 'CAFÉ', '#a0522d') + win(14, 38, 12, 10) + box(34, 40, 10, 14, '#6b4423') + `<path d="M48 44h5v6a3 3 0 0 1-6 0z" fill="#fff" stroke="#2c3e63"/>`,
    bakery: () => box(10, 26, 44, 28, '#fff3d6') + awning(8, 26, 48, '#ff8fab', '#fff') + sign(12, 16, 40, 'BAKERY', '#d9688a') + win(14, 38, 14, 10) + `<ellipse cx="21" cy="43" rx="5" ry="2.5" fill="#d9a05b"/>` + box(36, 40, 10, 14, '#8a5a2b'),
    icecream: () => box(12, 28, 40, 26, '#e6f9ff') + awning(10, 28, 44, '#ff7eb6', '#fff') + `<polygon points="28,4 36,4 32,18" fill="#e3a55a" stroke="#2c3e63"/><circle cx="32" cy="6" r="6" fill="#ff9ccf" stroke="#2c3e63"/>` + win(16, 40, 12, 10) + box(36, 40, 10, 14, '#ff7eb6'),
    hawker: () => box(4, 30, 56, 24, '#fdf6e3') + `<polygon points="2,31 10,16 54,16 62,31" fill="#d94b3d" stroke="#2c3e63" stroke-width="1.5"/>` + [8, 22, 36, 50].map((x) => `<rect x="${x}" y="36" width="8" height="8" fill="#ffd23f" stroke="#2c3e63"/>`).join('') + sign(16, 19, 32, 'FOOD', '#2c3e63'),
    supermarket: () => box(4, 22, 56, 32, '#ffffff') + `<rect x="4" y="22" width="56" height="8" fill="#ff8c42" stroke="#2c3e63"/>` + `<text x="32" y="28.5" font-size="6" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif">SUPERMARKET</text>` + win(8, 34, 18, 12) + win(38, 34, 18, 12) + box(27, 40, 10, 14, '#bfe6ff'),
    school: () => box(6, 26, 52, 28, '#ffd9a8') + roof(18, 46, 27, 12, '#c0392b') + box(27, 40, 10, 14, '#8a5a2b') + win(10, 32, 8) + win(46, 32, 8) + win(10, 44, 8) + win(46, 44, 8) + `<rect x="31" y="2" width="1.5" height="12" fill="#556"/><rect x="32.5" y="2" width="9" height="6" fill="#e8553d"/>`,
    library: () => box(6, 24, 52, 30, '#f3ecdc') + roof(4, 60, 25, 10, '#9c7b4f') + [10, 20, 38, 48].map((x) => `<rect x="${x}" y="28" width="5" height="22" fill="#fff" stroke="#2c3e63"/>`).join('') + box(27, 38, 10, 16, '#6b4423') + `<rect x="27" y="29" width="10" height="7" fill="#3d7fd9" stroke="#2c3e63"/><line x1="32" y1="29" x2="32" y2="36" stroke="#fff"/>` + `<rect x="4" y="52" width="56" height="4" fill="#cfc4ad" stroke="#2c3e63"/>`,
    police: () => box(8, 22, 48, 32, '#dfeaff') + `<rect x="8" y="22" width="48" height="8" fill="#1f4fa8" stroke="#2c3e63"/>` + `<text x="32" y="28.5" font-size="6.5" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif">POLICE</text>` + `<polygon points="32,33 34,38 39,38 35,41 37,46 32,43 27,46 29,41 25,38 30,38" fill="#ffd23f" stroke="#2c3e63" stroke-width=".8"/>` + win(12, 36, 9) + win(43, 36, 9) + box(27, 46, 10, 8, '#1f4fa8') + `<rect x="26" y="16" width="5" height="5" fill="#e8253d"/><rect x="33" y="16" width="5" height="5" fill="#2b6fff"/>`,
    fire: () => box(6, 20, 52, 34, '#e8453d') + `<rect x="6" y="20" width="52" height="8" fill="#b52a22" stroke="#2c3e63"/>` + `<text x="32" y="26.5" font-size="6" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif">FIRE</text>` + box(10, 32, 20, 22, '#f2f2f2') + box(34, 32, 20, 22, '#f2f2f2') + [36, 41, 46].map((y) => `<line x1="10" y1="${y}" x2="30" y2="${y}" stroke="#aaa"/><line x1="34" y1="${y}" x2="54" y2="${y}" stroke="#aaa"/>`).join('') + `<circle cx="32" cy="15" r="4" fill="#ffd23f" stroke="#2c3e63"/>`,
    hospital: () => box(6, 14, 52, 40, '#ffffff') + `<rect x="27" y="18" width="10" height="20" fill="#e8253d"/><rect x="22" y="23" width="20" height="10" fill="#e8253d"/>` + win(10, 20, 9) + win(45, 20, 9) + win(10, 34, 9) + win(45, 34, 9) + box(26, 42, 12, 12, '#bfe6ff'),
    postoffice: () => box(8, 26, 48, 28, '#fff2cc') + roof(6, 58, 27, 14, '#e8553d') + sign(16, 30, 32, 'POST', '#e8553d') + box(27, 42, 10, 12, '#8a5a2b') + `<rect x="46" y="40" width="7" height="12" rx="3" fill="#e8253d" stroke="#2c3e63"/>`,
    park: () => `<rect x="4" y="4" width="56" height="56" rx="10" fill="#7cc95c"/><path d="M4 44 C 24 30, 40 54, 60 36" stroke="#e8d3a2" stroke-width="7" fill="none"/>` + treeAt(16, 24, 1) + treeAt(46, 18, 1.1) + `<rect x="34" y="44" width="16" height="3" fill="#8a5a2b"/><rect x="35" y="47" width="2" height="5" fill="#8a5a2b"/><rect x="47" y="47" width="2" height="5" fill="#8a5a2b"/>`,
    playground: () => `<rect x="4" y="4" width="56" height="56" rx="8" fill="#f2d18b"/>` + `<path d="M10 54 L10 22 L22 22 L22 54" stroke="#e8553d" stroke-width="2.5" fill="none"/><path d="M22 24 Q 34 34 36 54" stroke="#3d7fd9" stroke-width="4" fill="none"/>` + `<path d="M40 54 L46 20 L52 54 M46 20 L58 20" stroke="#6a4fc7" stroke-width="2.5" fill="none"/><line x1="56" y1="20" x2="56" y2="38" stroke="#333"/><rect x="52" y="38" width="8" height="2.5" fill="#ffd23f"/>`,
    pond: () => `<ellipse cx="32" cy="34" rx="26" ry="18" fill="#58b8f0" stroke="#2c6ea0" stroke-width="2"/><ellipse cx="24" cy="30" rx="8" ry="3" fill="#8fd3ff"/>` + `<ellipse cx="38" cy="38" rx="6" ry="4" fill="#fff" stroke="#2c3e63"/><circle cx="43" cy="34" r="3" fill="#fff" stroke="#2c3e63"/><polygon points="46,34 49,35 46,36" fill="#ff9f1a"/>` + `<circle cx="14" cy="42" r="3" fill="#3fa34d"/>`,
    fountain: () => `<ellipse cx="32" cy="46" rx="24" ry="9" fill="#cfd6df" stroke="#2c3e63" stroke-width="1.5"/><ellipse cx="32" cy="45" rx="19" ry="6" fill="#58b8f0"/>` + `<rect x="29" y="22" width="6" height="22" fill="#cfd6df" stroke="#2c3e63"/>` + `<path d="M32 22 Q 20 10 14 40 M32 22 Q 44 10 50 40" stroke="#58b8f0" stroke-width="2.5" fill="none"/><circle cx="32" cy="18" r="4" fill="#8fd3ff"/>`,
    pool: () => `<rect x="4" y="8" width="56" height="48" rx="4" fill="#f2f2f2" stroke="#2c3e63"/><rect x="9" y="13" width="46" height="38" rx="3" fill="#4fc3f7" stroke="#2c6ea0"/>` + [22, 32, 42].map((y) => `<line x1="11" y1="${y}" x2="53" y2="${y}" stroke="#fff" stroke-dasharray="3 2"/>`).join('') + `<circle cx="18" cy="27" r="3" fill="#ffcc80"/>`,
    cinema: () => box(6, 18, 52, 36, '#4a2a6a') + sign(10, 22, 44, 'CINEMA', '#ffd23f', '#4a2a6a') + [12, 22, 32, 42, 52].map((x) => `<circle cx="${x}" cy="35" r="2" fill="#ffd23f"/>`).join('') + box(24, 40, 16, 14, '#e8253d'),
    museum: () => box(6, 26, 52, 28, '#f6f1e7') + `<path d="M18 26 A14 14 0 0 1 46 26z" fill="#7fb5a5" stroke="#2c3e63" stroke-width="1.5"/>` + [10, 19, 39, 48].map((x) => `<rect x="${x}" y="30" width="5" height="20" fill="#fff" stroke="#2c3e63"/>`).join('') + box(27, 38, 10, 16, '#6b4423') + `<rect x="4" y="52" width="56" height="4" fill="#cfc4ad" stroke="#2c3e63"/>`,
    carousel: () => `<polygon points="8,24 32,6 56,24" fill="#ff6b9a" stroke="#2c3e63" stroke-width="1.5"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${8 + i * 8} 24 q4 6 8 0" fill="${i % 2 ? '#fff' : '#ffd23f'}" stroke="#2c3e63"/>`).join('') + [14, 26, 38, 50].map((x) => `<line x1="${x}" y1="28" x2="${x}" y2="50" stroke="#c9a227" stroke-width="1.5"/><ellipse cx="${x}" cy="${40 + (x % 3)}" rx="4" ry="3" fill="#fff" stroke="#2c3e63"/>`).join('') + `<ellipse cx="32" cy="52" rx="26" ry="5" fill="#b57bff" stroke="#2c3e63"/>`,
    ferris: () => `<circle cx="32" cy="28" r="22" fill="none" stroke="#e8553d" stroke-width="2.5"/>` + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, x = 32 + 22 * Math.cos(a), y = 28 + 22 * Math.sin(a); return `<line x1="32" y1="28" x2="${x}" y2="${y}" stroke="#e8553d" stroke-width="1"/><rect x="${x - 3.5}" y="${y - 2}" width="7" height="6" rx="1.5" fill="${['#ffd23f', '#3d7fd9', '#2fae5b', '#ff6b9a'][i % 4]}" stroke="#2c3e63" stroke-width=".8"/>`; }).join('') + `<path d="M20 58 L32 28 L44 58" stroke="#2c3e63" stroke-width="2.5" fill="none"/>`,
    coaster: () => `<path d="M2 50 C 12 6, 22 6, 30 40 S 46 16, 62 30" stroke="#e8253d" stroke-width="3.5" fill="none"/>` + [8, 16, 24, 36, 44, 54].map((x) => `<line x1="${x}" y1="${x < 30 ? 30 - Math.abs(x - 16) : 34}" x2="${x}" y2="58" stroke="#8a5a2b" stroke-width="1.5"/>`).join('') + `<rect x="13" y="10" width="9" height="6" rx="2" fill="#ffd23f" stroke="#2c3e63"/>`,
    stadium: () => `<ellipse cx="32" cy="34" rx="29" ry="21" fill="#d9dee6" stroke="#2c3e63" stroke-width="1.5"/><ellipse cx="32" cy="34" rx="21" ry="13" fill="#5bbf4a" stroke="#2c3e63"/><ellipse cx="32" cy="34" rx="5" ry="3" fill="none" stroke="#fff"/><line x1="32" y1="21" x2="32" y2="47" stroke="#fff"/>` + [8, 56].map((x) => `<line x1="${x}" y1="18" x2="${x}" y2="6" stroke="#556" stroke-width="1.5"/><rect x="${x - 4}" y="3" width="8" height="4" fill="#ffe680"/>`).join(''),
    zoo: () => `<rect x="4" y="10" width="56" height="48" fill="#9ed36a"/>` + Array.from({ length: 12 }, (_, i) => `<line x1="${6 + i * 4.7}" y1="44" x2="${6 + i * 4.7}" y2="58" stroke="#8a5a2b" stroke-width="1.5"/>`).join('') + `<line x1="4" y1="47" x2="60" y2="47" stroke="#8a5a2b" stroke-width="1.5"/>` + `<rect x="34" y="18" width="4" height="22" fill="#f2b84b"/><ellipse cx="40" cy="38" rx="10" ry="6" fill="#f2b84b"/><circle cx="36" cy="16" r="4" fill="#f2b84b"/><circle cx="37" cy="36" r="1.5" fill="#a0632b"/><circle cx="44" cy="38" r="1.5" fill="#a0632b"/>` + sign(8, 14, 20, 'ZOO', '#2fae5b'),
    castle: () => box(8, 24, 48, 32, '#d8d2e8') + [8, 44].map((x) => box(x, 12, 12, 44, '#c7bfe0') + `<polygon points="${x - 1},12 ${x + 6},2 ${x + 13},12" fill="#6a4fc7" stroke="#2c3e63"/>`).join('') + `<path d="M26 56 V44 a6 6 0 0 1 12 0 V56z" fill="#6b4423" stroke="#2c3e63"/>` + [22, 30, 38].map((x) => `<rect x="${x}" y="20" width="5" height="4" fill="#d8d2e8" stroke="#2c3e63"/>`).join('') + `<rect x="13" y="0" width="1" height="4" fill="#333"/>`,
    rocket: () => `<rect x="10" y="50" width="44" height="8" fill="#9aa4b2" stroke="#2c3e63"/>` + `<path d="M32 4 C 42 14, 42 34, 40 46 H24 C 22 34, 22 14, 32 4z" fill="#fff" stroke="#2c3e63" stroke-width="1.5"/><circle cx="32" cy="22" r="5" fill="#58b8f0" stroke="#2c3e63"/>` + `<path d="M24 36 L16 48 H24z M40 36 L48 48 H40z" fill="#e8253d" stroke="#2c3e63"/><path d="M27 46 L32 56 L37 46z" fill="#ff9f1a"/>`,
    statue: () => `<rect x="18" y="46" width="28" height="10" fill="#cfc4ad" stroke="#2c3e63"/>` + `<circle cx="32" cy="14" r="6" fill="#f2c230" stroke="#9a7413"/><path d="M24 46 L26 24 H38 L40 46z" fill="#f2c230" stroke="#9a7413"/><path d="M38 26 L48 10" stroke="#f2c230" stroke-width="4" stroke-linecap="round"/><circle cx="49" cy="8" r="3.5" fill="#ffe680"/>`,
    lighthouse: () => `<path d="M2 58 Q 32 48 62 58z" fill="#58b8f0"/>` + `<path d="M24 54 L27 16 H37 L40 54z" fill="#fff" stroke="#2c3e63" stroke-width="1.5"/><path d="M25.5 34 H38.5 L39.2 42 H24.8z" fill="#e8253d"/><path d="M26.5 22 H37.5 L38 28 H26z" fill="#e8253d"/>` + `<rect x="26" y="8" width="12" height="8" fill="#ffe680" stroke="#2c3e63"/><polygon points="25,8 32,2 39,8" fill="#2c3e63"/>`,
    balloon: () => `<ellipse cx="32" cy="22" rx="18" ry="20" fill="#ff6b9a" stroke="#2c3e63" stroke-width="1.5"/><path d="M32 2 C 24 10, 24 34, 32 42 C 40 34, 40 10, 32 2" fill="#ffd23f" stroke="#2c3e63"/>` + `<line x1="20" y1="36" x2="26" y2="50" stroke="#2c3e63"/><line x1="44" y1="36" x2="38" y2="50" stroke="#2c3e63"/><rect x="25" y="50" width="14" height="9" fill="#a0632b" stroke="#2c3e63"/>`,
    dragon: () => `<ellipse cx="32" cy="50" rx="26" ry="8" fill="#58b8f0" stroke="#2c6ea0" stroke-width="1.5"/>` + `<path d="M18 50 C 14 30, 30 30, 30 20 C 30 10, 42 8, 44 16 L50 14 L46 20 C 44 26, 36 28, 38 50z" fill="#2fae5b" stroke="#1f6d3a" stroke-width="1.5"/><circle cx="41" cy="15" r="1.5" fill="#fff"/>` + `<path d="M50 16 Q 58 22 56 34" stroke="#8fd3ff" stroke-width="2.5" fill="none"/>`,
  };

  // Roads join up with the roads next to them.
  function drawRoad(n) {
    const g = '#5d6676', c = 32, w = 22, h = w / 2;
    let s = `<rect x="${c - h}" y="${c - h}" width="${w}" height="${w}" fill="${g}"/>`;
    const dash = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffd23f" stroke-width="2" stroke-dasharray="5 4"/>`;
    if (n.n) s += `<rect x="${c - h}" y="0" width="${w}" height="${c}" fill="${g}"/>` + dash(c, 0, c, c - h);
    if (n.s) s += `<rect x="${c - h}" y="${c}" width="${w}" height="${c}" fill="${g}"/>` + dash(c, c + h, c, 64);
    if (n.w) s += `<rect x="0" y="${c - h}" width="${c}" height="${w}" fill="${g}"/>` + dash(0, c, c - h, c);
    if (n.e) s += `<rect x="${c}" y="${c - h}" width="${c}" height="${w}" fill="${g}"/>` + dash(c + h, c, 64, c);
    if (!n.n && !n.s && !n.w && !n.e) s = `<rect x="${c - h}" y="4" width="${w}" height="56" fill="${g}"/>` + dash(c, 6, c, 58);
    return s;
  }

  function tileSvg(id, nb) {
    if (id === 'road') return drawRoad(nb || {});
    return (DRAW[id] || (() => ''))();
  }
  function icon(id, size) {
    size = size || 56;
    return `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><rect width="64" height="64" rx="10" fill="#a6dc7e"/>${tileSvg(id, {})}</svg>`;
  }

  function newCity() { return { w: 12, h: 9, tiles: Array(12 * 9).fill('') }; }
  function expand(city) {
    const w = city.w + 2, h = city.h + 2, tiles = Array(w * h).fill('');
    for (let y = 0; y < city.h; y++) for (let x = 0; x < city.w; x++) tiles[(y + 1) * w + (x + 1)] = city.tiles[y * city.w + x];
    return { w, h, tiles };
  }
  function stats(city) {
    let pop = 0, fun = 0, built = 0;
    for (const t of city.tiles) if (t && BY[t]) { pop += BY[t].pop; fun += BY[t].fun; if (t !== 'road') built++; }
    return { pop, fun, built };
  }

  function citySvg(city, opts) {
    opts = opts || {};
    const { w, h, tiles } = city, S = 64;
    const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? '' : tiles[y * w + x]);
    let out = `<svg class="citysvg" viewBox="0 0 ${w * S} ${h * S}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Your city">`;
    out += `<rect width="${w * S}" height="${h * S}" fill="#9ed36a"/>`;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if ((x + y) % 2) out += `<rect x="${x * S}" y="${y * S}" width="${S}" height="${S}" fill="#a6dc7e"/>`;
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const id = at(x, y), i = y * w + x;
      const nb = id === 'road' ? { n: at(x, y - 1) === 'road', s: at(x, y + 1) === 'road', w: at(x - 1, y) === 'road', e: at(x + 1, y) === 'road' } : null;
      out += `<g transform="translate(${x * S} ${y * S})" data-i="${i}">${id ? tileSvg(id, nb) : ''}${opts.grid ? `<rect class="cell" width="${S}" height="${S}" fill="transparent" stroke="rgba(255,255,255,.35)" stroke-width="1"/>` : ''}</g>`;
    }
    return out + '</svg>';
  }

  G.City = { CATS, ITEMS, BY, SPECIALS, icon, citySvg, newCity, expand, stats, tileSvg };
})(typeof window !== 'undefined' ? window : globalThis);
