// City life: moving parts on buildings, vehicles that drive around, people walking, planes from the airport.
(function (G) {
  const C = G.City, D = C.DRAW, DB = C.DRAWBIG, { win, box, sign, treeAt } = C.helpers;

  // ---------- styles for the moving parts ----------
  if (typeof document !== 'undefined' && !document.getElementById('citylife-css')) {
    const st = document.createElement('style');
    st.id = 'citylife-css';
    st.textContent = `
.cl-spin{transform-box:fill-box;transform-origin:center;animation:cl-spin 16s linear infinite}
.cl-cspin{transform-box:fill-box;transform-origin:center;animation:cl-spin 16s linear infinite reverse}
.cl-fast{animation-duration:6s}
.cl-bob{transform-box:fill-box;transform-origin:center;animation:cl-bob 2.4s ease-in-out infinite}
.cl-bob2{transform-box:fill-box;transform-origin:center;animation:cl-bob 1.2s ease-in-out infinite}
.cl-sway{transform-box:fill-box;transform-origin:50% 100%;animation:cl-sway 3.5s ease-in-out infinite}
.cl-swing{transform-box:fill-box;transform-origin:50% 0;animation:cl-swing 2.2s ease-in-out infinite}
.cl-blink{animation:cl-blink .9s steps(1) infinite}
.cl-blink2{animation:cl-blink .9s steps(1) infinite .45s}
.cl-pulse{animation:cl-pulse 2.2s ease-in-out infinite}
.cl-flick{transform-box:fill-box;transform-origin:50% 0;animation:cl-flick .2s ease-in-out infinite alternate}
.cl-wave{transform-box:fill-box;transform-origin:0 50%;animation:cl-wave .8s ease-in-out infinite alternate}
.cl-waddle{transform-box:fill-box;transform-origin:50% 100%;animation:cl-waddle .8s ease-in-out infinite alternate}
.cl-smoke{transform-box:fill-box;transform-origin:center;animation:cl-smoke 3s linear infinite}
.cl-smoke2{transform-box:fill-box;transform-origin:center;animation:cl-smoke 3s linear infinite 1.5s;opacity:0}
.cl-legs{transform-box:fill-box;transform-origin:50% 0;animation:cl-legs .35s ease-in-out infinite alternate}
.cl-legs2{transform-box:fill-box;transform-origin:50% 0;animation:cl-legs .35s ease-in-out infinite alternate-reverse}
.cl-beam{transform-box:view-box;animation:cl-beam 4s linear infinite}
@keyframes cl-spin{to{transform:rotate(360deg)}}
@keyframes cl-bob{50%{transform:translateY(-4px)}}
@keyframes cl-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes cl-swing{0%,100%{transform:rotate(-28deg)}50%{transform:rotate(28deg)}}
@keyframes cl-blink{50%{opacity:.12}}
@keyframes cl-pulse{50%{opacity:.3}}
@keyframes cl-flick{to{transform:scaleY(1.6)}}
@keyframes cl-wave{to{transform:skewY(14deg) scaleX(.9)}}
@keyframes cl-waddle{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
@keyframes cl-smoke{0%{transform:translateY(0) scale(.6);opacity:.8}100%{transform:translateY(-22px) scale(1.4);opacity:0}}
@keyframes cl-legs{from{transform:rotate(-25deg)}to{transform:rotate(25deg)}}
`;
    document.head.appendChild(st);
  }
  const loop = (dur, extra) => `dur="${dur}" repeatCount="indefinite" ${extra || ''}`;
  const g = (cls, inner, attr) => `<g class="${cls}" ${attr || ''}>${inner}</g>`;
  const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
  const drops = (cx, top, bottom, spread, n, color) => Array.from({ length: n }, (_, i) => {
    const x2 = cx + (i - (n - 1) / 2) * spread;
    return `<circle r="2" fill="${color || '#8fd3ff'}"><animate attributeName="cx" values="${cx};${x2}" ${loop('1.2s', `begin="${(i * 0.17).toFixed(2)}s"`)}/><animate attributeName="cy" values="${top};${top - 8};${bottom}" keyTimes="0;.35;1" ${loop('1.2s', `begin="${(i * 0.17).toFixed(2)}s"`)}/><animate attributeName="opacity" values="1;1;0" ${loop('1.2s', `begin="${(i * 0.17).toFixed(2)}s"`)}/></circle>`;
  }).join('');
  const duck = `<g><ellipse cx="0" cy="0" rx="6" ry="4" fill="#fff" stroke="#2c3e63"/><circle cx="5" cy="-4" r="3" fill="#fff" stroke="#2c3e63"/><polygon points="8,-4 11,-3 8,-2" fill="#ff9f1a"/></g>`;
  const swimAround = (cx, cy, rx, ry, dur, inner) => `<g>${inner}<animateMotion ${loop(dur)} rotate="auto" path="M${cx + rx} ${cy} A${rx} ${ry} 0 1 1 ${cx - rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}"/></g>`;

  // ---------- moving parts on buildings ----------
  D.fountain = () => `<ellipse cx="32" cy="46" rx="24" ry="9" fill="#cfd6df" stroke="#2c3e63" stroke-width="1.5"/><ellipse cx="32" cy="45" rx="19" ry="6" fill="#58b8f0"/><ellipse cx="32" cy="45" rx="8" ry="2.5" fill="none" stroke="#bfe9ff" stroke-width="1.5"><animate attributeName="rx" values="4;17" ${loop('1.6s')}/><animate attributeName="opacity" values="1;0" ${loop('1.6s')}/></ellipse>` +
    `<rect x="29" y="24" width="6" height="20" fill="#cfd6df" stroke="#2c3e63"/>` + drops(32, 22, 44, 6, 6) + `<circle cx="32" cy="20" r="4" fill="#8fd3ff" class="cl-bob2"/>`;
  D.pond = () => `<ellipse cx="32" cy="34" rx="26" ry="18" fill="#58b8f0" stroke="#2c6ea0" stroke-width="2"/><ellipse cx="24" cy="28" rx="8" ry="3" fill="#8fd3ff" class="cl-pulse"/><circle cx="12" cy="44" r="3" fill="#3fa34d"/><circle cx="52" cy="26" r="2.5" fill="#3fa34d"/>` + swimAround(32, 35, 15, 8, '9s', duck);
  D.police = () => box(8, 22, 48, 32, '#dfeaff') + `<rect x="8" y="22" width="48" height="8" fill="#1f4fa8" stroke="#2c3e63"/><text x="32" y="28.5" font-size="6.5" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif">POLICE</text><polygon points="32,33 34,38 39,38 35,41 37,46 32,43 27,46 29,41 25,38 30,38" fill="#ffd23f" stroke="#2c3e63" stroke-width=".8"/>` + win(12, 36, 9) + win(43, 36, 9) + box(27, 46, 10, 8, '#1f4fa8') +
    `<rect x="24" y="14" width="16" height="3" fill="#2c3e63"/><circle cx="27" cy="13" r="4" fill="#ff2d3d" class="cl-blink"/><circle cx="37" cy="13" r="4" fill="#2b6fff" class="cl-blink2"/><circle cx="27" cy="13" r="8" fill="#ff2d3d" opacity=".25" class="cl-blink"/><circle cx="37" cy="13" r="8" fill="#2b6fff" opacity=".25" class="cl-blink2"/>`;
  const fireTruck = `<g><rect x="-13" y="-6" width="26" height="12" rx="2" fill="#e8253d" stroke="#2c3e63"/><rect x="5" y="-5" width="7" height="10" fill="#bfe6ff" stroke="#2c3e63" stroke-width=".8"/><line x1="-11" y1="-2" x2="3" y2="-2" stroke="#ddd" stroke-width="1.5"/><line x1="-11" y1="2" x2="3" y2="2" stroke="#ddd" stroke-width="1.5"/><circle cx="2" cy="-7" r="2" fill="#2b6fff" class="cl-blink"/><circle cx="-4" cy="-7" r="2" fill="#ff2d3d" class="cl-blink2"/></g>`;
  DB.fire = () => box(6, 18, 116, 38, '#e8453d') + `<rect x="6" y="18" width="116" height="9" fill="#b52a22" stroke="#2c3e63"/><text x="64" y="25.5" font-size="7" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif">FIRE STATION</text>` +
    [12, 50, 88].map((x) => box(x, 31, 28, 25, '#3c4a63')).join('') +
    `<g transform="translate(102 46)">${fireTruck}<animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 0;0 24;44 24;44 24;0 24;0 0;0 0" keyTimes="0;.4;.48;.6;.78;.9;.97;1" ${loop('12s')}/></g>` +
    [12, 50].map((x) => `<g transform="translate(${x + 14} 46)">${fireTruck}</g>`).join('') +
    `<circle cx="64" cy="13" r="4" fill="#ffd23f" stroke="#2c3e63"/><circle cx="64" cy="13" r="7" fill="#ff2d3d" opacity=".3" class="cl-pulse"/>`;
  D.fire = () => box(6, 20, 52, 34, '#e8453d') + `<rect x="6" y="20" width="52" height="8" fill="#b52a22"/>` + box(16, 32, 32, 22, '#3c4a63') + `<g transform="translate(32 45)">${fireTruck}</g>`;
  D.carousel = () => `<ellipse cx="32" cy="52" rx="26" ry="5" fill="#b57bff" stroke="#2c3e63"/>` +
    [14, 26, 38, 50].map((x, i) => `<line x1="${x}" y1="26" x2="${x}" y2="51" stroke="#c9a227" stroke-width="1.5"/><g class="cl-bob" style="animation-delay:${i * 0.5}s"><ellipse cx="${x}" cy="40" rx="5" ry="3.5" fill="${['#fff', '#ffd23f', '#8fd3ff', '#ffb3c7'][i]}" stroke="#2c3e63"/><circle cx="${x + 4}" cy="36" r="2.2" fill="${['#fff', '#ffd23f', '#8fd3ff', '#ffb3c7'][i]}" stroke="#2c3e63" stroke-width=".8"/></g>`).join('') +
    `<polygon points="8,24 32,6 56,24" fill="#ff6b9a" stroke="#2c3e63" stroke-width="1.5"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${8 + i * 8} 24 q4 6 8 0" fill="${i % 2 ? '#fff' : '#ffd23f'}" stroke="#2c3e63"/>`).join('') +
    `<g transform="translate(32 5)"><rect x="-.6" y="-6" width="1.2" height="6" fill="#333"/><polygon points=".6,-6 7,-4 .6,-2" fill="#ffd23f" class="cl-wave"/></g>` +
    `<rect x="8" y="26" width="48" height="2" fill="#ffd23f"><animate attributeName="fill" values="#ffd23f;#ff6b9a;#8fd3ff;#ffd23f" ${loop('1.5s')}/></rect>`;
  const wheel = (cx, cy, r, n, dur) => {
    const cabins = Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e8553d" stroke-width="1"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="cl-cspin" style="animation-duration:${dur}"><rect x="-4" y="-1" width="8" height="7" rx="2" fill="${['#ffd23f', '#3d7fd9', '#2fae5b', '#ff6b9a', '#b57bff'][i % 5]}" stroke="#2c3e63" stroke-width=".8"/><line x1="0" y1="-3" x2="0" y2="-1" stroke="#2c3e63"/></g></g>`; }).join('');
    return `<g class="cl-spin" style="animation-duration:${dur}"><circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="transparent"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e8553d" stroke-width="2.5"/>${cabins}</g><circle cx="${cx}" cy="${cy}" r="3" fill="#2c3e63"/>`;
  };
  DB.ferris = () => `<path d="M14 124 L32 50 L50 124" stroke="#2c3e63" stroke-width="3" fill="none"/><rect x="8" y="118" width="48" height="6" fill="#9aa4b2"/>` + wheel(32, 50, 26, 10, '18s');
  D.ferris = () => `<path d="M20 58 L32 28 L44 58" stroke="#2c3e63" stroke-width="2.5" fill="none"/>` + wheel(32, 28, 20, 8, '18s');
  const coasterTrack = 'M4 56 C 20 0, 40 0, 52 40 S 80 10, 100 30 S 110 110, 96 120';
  DB.coaster = () => `<rect x="70" y="70" width="54" height="54" rx="8" fill="#f2d18b"/><path d="${coasterTrack}" stroke="#e8253d" stroke-width="5" fill="none"/>` + [12, 24, 36, 48, 62, 76, 90, 104].map((x) => `<line x1="${x}" y1="${x < 52 ? 36 - Math.abs(x - 28) * 0.6 : x < 90 ? 30 : 70}" x2="${x}" y2="${x < 64 ? 60 : 124}" stroke="#8a5a2b" stroke-width="2"/>`).join('') + sign(74, 74, 46, 'RIDES', '#e8253d') +
    [0, 0.35].map((b) => `<g><rect x="-6" y="-5" width="12" height="8" rx="2" fill="${b ? '#3d7fd9' : '#ffd23f'}" stroke="#2c3e63"/><circle cx="-2" cy="-6" r="2" fill="#ffcc80"/><circle cx="3" cy="-6" r="2" fill="#8a5a2b"/><animateMotion ${loop('5s', `begin="${b}s"`)} rotate="auto" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="${coasterTrack}"/></g>`).join('');
  D.coaster = () => `<path d="M2 50 C 12 6, 22 6, 30 40 S 46 16, 62 30" stroke="#e8253d" stroke-width="3.5" fill="none"/>` + [8, 16, 24, 36, 44, 54].map((x) => `<line x1="${x}" y1="${x < 30 ? 30 - Math.abs(x - 16) : 34}" x2="${x}" y2="58" stroke="#8a5a2b" stroke-width="1.5"/>`).join('') + `<g><rect x="-5" y="-4" width="10" height="6" rx="2" fill="#ffd23f" stroke="#2c3e63"/><animateMotion ${loop('4s')} rotate="auto" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="M2 50 C 12 6, 22 6, 30 40 S 46 16, 62 30"/></g>`;
  const oldLamp = D.lamp; D.lamp = () => `<circle cx="32" cy="20" r="11" fill="#fff6b0" class="cl-pulse"/>` + oldLamp();
  const bus = (c) => `<g><rect x="-17" y="-7" width="34" height="14" rx="3" fill="${c || '#2fae5b'}" stroke="#2c3e63"/>${[-12, -5, 2].map((x) => `<rect x="${x}" y="-5" width="5" height="4" fill="#bfe6ff"/>`).join('')}<rect x="10" y="-5" width="5" height="10" fill="#bfe6ff" stroke="#2c3e63" stroke-width=".6"/><circle cx="-9" cy="7" r="2.5" fill="#333"/><circle cx="9" cy="7" r="2.5" fill="#333"/></g>`;
  const oldStop = D.busstop; D.busstop = () => oldStop() + `<g transform="translate(-30 50)">${bus('#e8553d')}<animateTransform attributeName="transform" type="translate" values="-30 50;-30 50;30 50;30 50;100 50;100 50" keyTimes="0;.2;.45;.7;.95;1" ${loop('10s')}/></g>`;
  D.playground = () => `<rect x="4" y="4" width="56" height="56" rx="8" fill="#f2d18b"/><path d="M10 54 L10 22 L22 22 L22 54" stroke="#e8553d" stroke-width="2.5" fill="none"/><path d="M22 24 Q 34 34 36 54" stroke="#3d7fd9" stroke-width="4" fill="none"/><path d="M40 54 L46 20 L52 54 M46 20 L60 20" stroke="#6a4fc7" stroke-width="2.5" fill="none"/>` +
    `<g class="cl-swing"><line x1="56" y1="20" x2="56" y2="38" stroke="#333"/><rect x="52" y="38" width="8" height="2.5" fill="#ffd23f"/><circle cx="56" cy="34" r="2.5" fill="#ffcc80"/></g><g><circle r="2.5" fill="#ffcc80"/><animateMotion ${loop('3s')} path="M24 24 Q 34 34 36 52"/></g>`;
  DB.pool = () => `<rect x="4" y="6" width="120" height="52" rx="6" fill="#f2f2f2" stroke="#2c3e63"/><rect x="10" y="12" width="108" height="40" rx="4" fill="#4fc3f7" stroke="#2c6ea0"/>` + [22, 32, 42].map((y) => `<line x1="12" y1="${y}" x2="116" y2="${y}" stroke="#fff" stroke-dasharray="4 3"/>`).join('') +
    [[17, '7s', 0], [27, '9s', 2], [37, '6s', 1], [47, '8s', 3]].map(([y, d, b]) => `<g><circle cx="0" cy="${y}" r="3.5" fill="#ffcc80"/><path d="M-6 ${y} h-4" stroke="#fff" stroke-width="2"/><animateTransform attributeName="transform" type="translate" values="18 0;108 0;18 0" ${loop(d, `begin="${b}s"`)}/></g>`).join('') + `<rect x="108" y="4" width="3" height="14" fill="#9aa4b2"/>`;
  const oldCinema = D.cinema; D.cinema = () => oldCinema() + [12, 22, 32, 42, 52].map((x, i) => `<circle cx="${x}" cy="35" r="2.4" fill="#fff6b0" class="${i % 2 ? 'cl-blink' : 'cl-blink2'}"/>`).join('');
  const oldBalloon = D.balloon; D.balloon = () => g('cl-bob', oldBalloon());
  const oldRocket = D.rocket; D.rocket = () => oldRocket() + `<path d="M27 46 L32 60 L37 46z" fill="#ffd23f" class="cl-flick"/><circle cx="20" cy="54" r="4" fill="#eee" class="cl-smoke"/><circle cx="44" cy="54" r="4" fill="#eee" class="cl-smoke2"/>`;
  const oldLight = D.lighthouse; D.lighthouse = () => `<g transform="translate(32 12)"><g class="cl-spin cl-fast"><polygon points="0,0 34,-7 34,7" fill="#fff6b0" opacity=".55"/><polygon points="0,0 -34,-7 -34,7" fill="#fff6b0" opacity=".55"/></g></g>` + oldLight() + `<rect x="26" y="8" width="12" height="8" fill="#fff" class="cl-pulse"/>`;
  const oldStatue = D.statue; D.statue = () => oldStatue() + `<g transform="translate(49 8)"><path d="M0 -7 L1.5 -1.5 L7 0 L1.5 1.5 L0 7 L-1.5 1.5 L-7 0 L-1.5 -1.5z" fill="#fff" class="cl-blink"/></g><g transform="translate(20 30)"><path d="M0 -4 L1 -1 L4 0 L1 1 L0 4 L-1 1 L-4 0 L-1 -1z" fill="#fff" class="cl-blink2"/></g>`;
  const oldDragon = D.dragon; D.dragon = () => oldDragon() + drops(52, 18, 48, 3, 5, '#bfe9ff');
  const oldBakery = D.bakery; D.bakery = () => oldBakery() + `<rect x="44" y="6" width="6" height="12" fill="#b04a3a" stroke="#2c3e63"/><circle cx="47" cy="4" r="3" fill="#ddd" class="cl-smoke"/><circle cx="47" cy="4" r="3" fill="#ddd" class="cl-smoke2"/>`;
  const oldCottage = D.cottage; D.cottage = () => oldCottage() + `<circle cx="43" cy="12" r="3" fill="#ddd" class="cl-smoke"/><circle cx="43" cy="12" r="3" fill="#ddd" class="cl-smoke2"/>`;
  const oldIce = D.icecream; D.icecream = () => oldIce().replace('<polygon points="28,4', '<g class="cl-bob"><polygon points="28,4').replace('fill="#ff9ccf" stroke="#2c3e63"/>', 'fill="#ff9ccf" stroke="#2c3e63"/></g>');
  const oldTree = D.tree; D.tree = () => g('cl-sway', oldTree());
  const oldFlat = D.flat; D.flat = () => oldFlat() + [[18, 14], [38, 23], [28, 32], [18, 41]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="6" height="6" rx="1.5" fill="#ffe680" class="cl-blink" style="animation-duration:${3 + i}s"/>`).join('');
  const oldCondoB = DB.condo; DB.condo = () => oldCondoB() + [[16, 22], [34, 46], [16, 76], [34, 100]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="14" height="5" fill="#ffe680" class="cl-blink" style="animation-duration:${4 + i}s"/>`).join('');
  const oldSchool = DB.school; DB.school = () => oldSchool().replace('<rect x="162" y="70" width="14" height="9" fill="#e8553d"/>', '<rect x="162" y="70" width="14" height="9" fill="#e8553d" class="cl-wave"/>') +
    [[24, 84, '3s'], [52, 104, '4s'], [100, 92, '3.5s']].map(([x, y, d], i) => `<g><circle r="3" fill="${['#ffcc80', '#8a5a2b', '#f2c27a'][i]}"/><rect x="-2.5" y="2" width="5" height="6" fill="${['#3d7fd9', '#e8553d', '#2fae5b'][i]}"/><animateTransform attributeName="transform" type="translate" values="${x} ${y};${x + 20} ${y - 6};${x} ${y}" ${loop(d)}/></g>`).join('') +
    `<g><circle r="3.5" fill="#fff" stroke="#2c3e63"/><animateTransform attributeName="transform" type="translate" values="30 100;60 90;90 104;60 110;30 100" ${loop('4s')}/></g>`;
  const oldHosp = DB.hospital; DB.hospital = () => oldHosp() + `<g transform="translate(100 104)"><rect x="-12" y="-6" width="24" height="12" rx="2" fill="#fff" stroke="#2c3e63"/><rect x="-2" y="-4" width="4" height="8" fill="#e8253d"/><rect x="-4" y="-2" width="8" height="4" fill="#e8253d"/><circle cx="-6" cy="-7" r="2" fill="#2b6fff" class="cl-blink"/><circle cx="6" cy="-7" r="2" fill="#ff2d3d" class="cl-blink2"/></g>`;
  const oldStadium = DB.stadium; DB.stadium = () => oldStadium() + [10, 118].map((x, i) => `<rect x="${x - 6}" y="2" width="12" height="6" fill="#fff" class="${i ? 'cl-blink' : 'cl-blink2'}"/>`).join('') + `<g><circle r="3" fill="#fff" stroke="#2c3e63"/><animateTransform attributeName="transform" type="translate" values="40 66;88 56;70 80;40 66" ${loop('3s')}/></g>` +
    [[40, 50, '#e8253d'], [52, 80, '#e8253d'], [80, 54, '#3d7fd9'], [90, 78, '#3d7fd9']].map(([x, y, c], i) => `<circle r="3" fill="${c}"><animate attributeName="cx" values="${x};${x + 10};${x}" ${loop(`${2 + i * 0.4}s`)}/><animate attributeName="cy" values="${y};${y - 6};${y}" ${loop(`${2.5 + i * 0.3}s`)}/></circle>`).join('');
  const oldCastle = DB.castle; DB.castle = () => oldCastle().replace('<polygon points="18.5,0 28,3 18.5,6" fill="#ffd23f"/>', '<polygon points="18.5,0 28,3 18.5,6" fill="#ffd23f" class="cl-wave"/>');
  DB.park = () => `<rect x="4" y="4" width="120" height="120" rx="14" fill="#7cc95c"/><path d="M4 90 C 40 60, 80 110, 124 70" stroke="#e8d3a2" stroke-width="9" fill="none"/><ellipse cx="88" cy="34" rx="22" ry="14" fill="#58b8f0" stroke="#2c6ea0" stroke-width="1.5"/>` + swimAround(88, 35, 12, 6, '8s', duck) +
    g('cl-sway', treeAt(24, 30, 1.2)) + g('cl-sway', treeAt(44, 54, 0.9), 'style="animation-delay:1s"') + g('cl-sway', treeAt(100, 100, 1.1), 'style="animation-delay:2s"') + `<rect x="30" y="98" width="22" height="4" fill="#8a5a2b"/><rect x="32" y="102" width="2" height="7" fill="#8a5a2b"/><rect x="48" y="102" width="2" height="7" fill="#8a5a2b"/>` +
    [[70, 80, '#ff6b9a'], [78, 86, '#ffd23f'], [64, 88, '#b57bff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${c}"/>`).join('') +
    `<g><circle r="3" fill="#ffcc80"/><rect x="-2.5" y="2" width="5" height="7" fill="#e8553d"/><animateMotion ${loop('14s')} path="M10 88 C 40 62, 80 112, 118 72 C 80 112, 40 62, 10 88"/></g>` +
    `<g><path d="M0 0 q3 -4 6 0 q3 -4 6 0" stroke="#2c3e63" fill="none" stroke-width="1.2"/><animateMotion ${loop('9s')} path="M10 20 Q 60 -10 120 30 Q 60 60 10 20"/></g>`;
  const oldGardens = DB.gardens; DB.gardens = () => oldGardens() + swimAround(96, 95, 24, 10, '10s', duck) + drops(96, 92, 100, 5, 4);
  const oldMall = DB.mall; DB.mall = () => oldMall() + drops(96, 84, 98, 5, 5) + `<rect x="82" y="34" width="28" height="24" fill="#fff" opacity=".4" class="cl-pulse"/>`;
  // ---------- new things to buy: vehicles and an airport ----------
  C.CATS.splice(C.CATS.findIndex((c) => c[0] === 'special'), 0, ['vehicles', 'Vehicles']);
  const VEH = [['car', 'Car', 80, 40], ['taxi', 'Taxi', 100, 42], ['bicycle', 'Bicycle', 40, 22], ['bus', 'Bus', 180, 32], ['icevan', 'Ice cream van', 150, 30], ['police_car', 'Police car', 160, 48], ['fire_engine', 'Fire engine', 200, 36], ['ambulance', 'Ambulance', 200, 44]];
  const SPEED = {};
  for (const [id, name, cost, sp] of VEH) { const it = { id, name, cat: 'vehicles', cost, pop: 0, fun: 1, vehicle: true }; C.ITEMS.push(it); C.BY[id] = it; SPEED[id] = sp; }
  const airport = { id: 'airport', name: 'Airport (planes fly!)', cat: 'services', cost: 1200, pop: 0, fun: 10 };
  C.ITEMS.push(airport); C.BY.airport = airport; C.SHAPES.airport = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];
  const PLANE = `<g><ellipse cx="0" cy="0" rx="15" ry="3.6" fill="#fff" stroke="#2c3e63"/><polygon points="-2,-2 -8,-14 -4,-14 5,-2" fill="#d9e3f0" stroke="#2c3e63" stroke-width=".8"/><polygon points="-2,2 -8,14 -4,14 5,2" fill="#d9e3f0" stroke="#2c3e63" stroke-width=".8"/><polygon points="-12,-1 -16,-7 -13,-7 -9,-1" fill="#e8553d" stroke="#2c3e63" stroke-width=".6"/><polygon points="-12,1 -16,6 -13,6 -9,1" fill="#e8553d"/><circle cx="11" cy="0" r="1.4" fill="#58b8f0"/></g>`;
  DB.airport = () => `<rect x="2" y="2" width="188" height="124" rx="8" fill="#b9e08f"/>` + box(8, 14, 100, 40, '#eef3fa') + `<rect x="8" y="14" width="100" height="8" fill="#3d7fd9" stroke="#2c3e63"/><text x="58" y="20.5" font-size="6.5" font-weight="800" text-anchor="middle" fill="#fff" font-family="Nunito,sans-serif">CITY BLAZE AIRPORT</text>` + [14, 30, 46, 62, 78, 94].map((x) => win(x, 28, 10, 14)).join('') + box(52, 44, 14, 10, '#bfe6ff') +
    `<rect x="130" y="10" width="10" height="38" fill="#eef3fa" stroke="#2c3e63"/><rect x="124" y="4" width="22" height="10" rx="3" fill="#58b8f0" stroke="#2c3e63"/><circle cx="135" cy="3" r="2.5" fill="#ff2d3d" class="cl-blink"/>` + `<g transform="translate(166 34) rotate(-90) scale(.9)">${PLANE}</g>` +
    `<rect x="6" y="78" width="180" height="34" rx="3" fill="#5d6676"/><line x1="18" y1="95" x2="176" y2="95" stroke="#fff" stroke-width="2" stroke-dasharray="8 6"/>` + [10, 176].map((x) => [82, 88, 100, 106].map((y) => `<rect x="${x}" y="${y}" width="6" height="2" fill="#fff"/>`).join('')).join('') +
    Array.from({ length: 10 }, (_, i) => `<circle cx="${12 + i * 19}" cy="76" r="1.6" fill="#ffd23f" class="${i % 2 ? 'cl-blink' : 'cl-blink2'}"/>`).join('') + `<path d="M66 54 V66 H120 V78" stroke="#5d6676" stroke-width="8" fill="none"/>`;

  const car = (body, roof, extra) => `<rect x="-11" y="-6.5" width="22" height="13" rx="4" fill="${body}" stroke="#2c3e63"/><rect x="-4" y="-5" width="9" height="10" rx="2" fill="${roof}"/><rect x="5" y="-5" width="3" height="10" rx="1" fill="#bfe6ff"/><rect x="-8" y="-5" width="3" height="10" rx="1" fill="#bfe6ff"/>${extra || ''}`;
  const VDRAW = {
    car: () => car('#e8453d', '#c0392b'),
    taxi: () => car('#ffd23f', '#f2b705', '<rect x="-2" y="-2" width="5" height="4" fill="#fff" stroke="#2c3e63" stroke-width=".5"/>'),
    bicycle: () => `<line x1="-8" y1="0" x2="8" y2="0" stroke="#2c3e63" stroke-width="2"/><ellipse cx="-7" cy="0" rx="3" ry="1.4" fill="#333"/><ellipse cx="7" cy="0" rx="3" ry="1.4" fill="#333"/><circle cx="0" cy="0" r="3.5" fill="#3d7fd9" stroke="#2c3e63"/><circle cx="1" cy="0" r="2" fill="#8a5a2b"/>`,
    bus: () => `<rect x="-19" y="-7" width="38" height="14" rx="3" fill="#2fae5b" stroke="#2c3e63"/><rect x="14" y="-6" width="3" height="12" fill="#bfe6ff"/>${[-14, -6, 2].map((x) => `<rect x="${x}" y="-4" width="6" height="8" rx="1" fill="#1f7a40"/>`).join('')}`,
    icevan: () => `<rect x="-13" y="-7" width="26" height="14" rx="3" fill="#ffb3d1" stroke="#2c3e63"/><rect x="7" y="-6" width="4" height="12" fill="#bfe6ff"/><circle cx="-3" cy="0" r="4" fill="#fff6e0" stroke="#2c3e63" stroke-width=".7"/><circle cx="-3" cy="0" r="2" fill="#ff6b9a"/>`,
    police_car: () => car('#ffffff', '#1f4fa8', '<rect x="-2" y="-5" width="2.5" height="5" fill="#ff2d3d" class="cl-blink"/><rect x="-2" y="0" width="2.5" height="5" fill="#2b6fff" class="cl-blink2"/>'),
    fire_engine: () => `<rect x="-17" y="-7" width="34" height="14" rx="2" fill="#e8253d" stroke="#2c3e63"/><rect x="9" y="-6" width="6" height="12" fill="#bfe6ff" stroke="#2c3e63" stroke-width=".6"/><line x1="-15" y1="-2.5" x2="6" y2="-2.5" stroke="#ddd" stroke-width="1.6"/><line x1="-15" y1="2.5" x2="6" y2="2.5" stroke="#ddd" stroke-width="1.6"/><rect x="6" y="-6" width="2.5" height="5" fill="#2b6fff" class="cl-blink"/><rect x="6" y="1" width="2.5" height="5" fill="#ff2d3d" class="cl-blink2"/>`,
    ambulance: () => `<rect x="-13" y="-7" width="26" height="14" rx="3" fill="#fff" stroke="#2c3e63"/><rect x="7" y="-6" width="4" height="12" fill="#bfe6ff"/><rect x="-6" y="-1.5" width="9" height="3" fill="#e8253d"/><rect x="-3" y="-4.5" width="3" height="9" fill="#e8253d"/><rect x="4" y="-6" width="2" height="5" fill="#2b6fff" class="cl-blink"/><rect x="4" y="1" width="2" height="5" fill="#ff2d3d" class="cl-blink2"/>`,
  };
  for (const id of Object.keys(VDRAW)) D[id] = () => `<rect x="4" y="22" width="56" height="20" rx="4" fill="#5d6676"/><g transform="translate(32 32) scale(1.6)">${VDRAW[id]()}</g>`;

  // ---------- the life of the city: vehicles, people and planes moving each frame ----------
  const T = 64, STATE = new WeakMap(), REG = new Map();
  let cidN = 0, running = false;
  const oldSvg = C.citySvg;
  C.citySvg = function (city, opts) {
    let id = STATE.get(city) && STATE.get(city).cid;
    if (!id) { id = ++cidN; STATE.set(city, { cid: id, agents: [], plane: null }); }
    REG.set(id, city);
    return oldSvg(city, opts).replace('<svg class="citysvg"', `<svg class="citysvg" data-cid="${id}"`);
  };
  const OPEN = new Set(['', 'tree', 'flowers', 'lamp', 'busstop', 'road']);
  const rnd = (a, b) => a + Math.random() * (b - a);
  function roadsOf(city) { const r = []; city.tiles.forEach((t, i) => { if (t === 'road') r.push(i); }); return r; }
  const center = (city, i) => [(i % city.w) * T + T / 2, Math.floor(i / city.w) * T + T / 2];
  function nbrs(city, i, ok) {
    const x = i % city.w, y = Math.floor(i / city.w), out = [];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < city.w && ny < city.h && ok(city.tiles[ny * city.w + nx])) out.push(ny * city.w + nx); }
    return out;
  }
  const PEOPLE = ['#e8553d', '#3d7fd9', '#2fae5b', '#b57bff', '#ff9f1a', '#ff6b9a'], SKIN = ['#ffcc80', '#f2c27a', '#8a5a2b', '#d9a066'];
  function personSvg(k) {
    return `<g transform="translate(0 -10)"><line x1="-1.5" y1="8" x2="-1.5" y2="13" stroke="#2c3e63" stroke-width="1.6" class="cl-legs"/><line x1="1.5" y1="8" x2="1.5" y2="13" stroke="#2c3e63" stroke-width="1.6" class="cl-legs2"/><rect x="-3.5" y="1" width="7" height="8" rx="2.5" fill="${PEOPLE[k % PEOPLE.length]}"/><circle cx="0" cy="-2" r="3.2" fill="${SKIN[k % SKIN.length]}"/><path d="M-3.2 -3 a3.2 3.2 0 0 1 6.4 0z" fill="#3a2a1a"/></g>`;
  }
  function wanted(city) {
    const st = C.stats(city), built = st.built, out = [];
    (city.vehicles || []).forEach((v, i) => out.push({ kind: 'v', id: v, key: 'v' + i + v }));
    const nPeople = built ? Math.min(18, 3 + Math.floor(st.pop / 6) + Math.floor(built / 4)) : 0;
    for (let i = 0; i < nPeople; i++) out.push({ kind: 'p', id: 'person', key: 'p' + i });
    return out;
  }
  function airportOf(city) {
    for (let i = 0; i < city.tiles.length; i++) {
      const t = city.tiles[i]; if (C.baseId(t) !== 'airport') continue;
      const r = C.rotOf(t), cells = C.rotCells('airport', r), x = i % city.w - cells[0][0], y = Math.floor(i / city.w) - cells[0][1];
      const W = 192, H = 128, map = ([px, py]) => { const q = [[px, py], [H - py, px], [W - px, H - py], [py, W - px]][r % 4]; return [x * T + q[0], y * T + q[1]]; };
      return { a: map([20, 95]), b: map([176, 95]) };
    }
    return null;
  }
  function sync(city, st) {
    const want = wanted(city), keep = [];
    for (const w of want) {
      let a = st.agents.find((x) => x.key === w.key);
      if (!a) {
        const sp = C._spawn; C._spawn = null;
        a = { key: w.key, kind: w.kind, id: w.id, x: sp ? sp[0] : rnd(20, city.w * T - 20), y: sp ? sp[1] : rnd(20, city.h * T - 20), ang: 0, seed: keep.length, path: null };
      }
      keep.push(a);
    }
    st.agents = keep;
  }
  function step(city, st, a, dt) {
    const W = city.w * T, H = city.h * T;
    if (a.kind === 'v') {
      const roads = roadsOf(city), sp = SPEED[a.id] || 36;
      if (roads.length >= 2) {
        // Drive along the roads, keeping to the left side.
        if (a.from == null || city.tiles[a.from] !== 'road' || city.tiles[a.to] !== 'road') {
          let best = roads[0], bd = 1e9; for (const i of roads) { const [cx, cy] = center(city, i), d = (cx - a.x) ** 2 + (cy - a.y) ** 2; if (d < bd) { bd = d; best = i; } }
          const n = nbrs(city, best, (t) => t === 'road'); a.from = best; a.to = n.length ? n[Math.floor(Math.random() * n.length)] : best; a.t = 0;
        }
        const [x1, y1] = center(city, a.from), [x2, y2] = center(city, a.to), len = Math.hypot(x2 - x1, y2 - y1) || 1;
        a.t += (sp * dt) / len;
        if (a.from === a.to) { a.x = x1; a.y = y1; a.from = null; return; }
        if (a.t >= 1) {
          const n = nbrs(city, a.to, (t) => t === 'road'), fwd = n.filter((j) => j !== a.from);
          const pick = fwd.length ? fwd : n; a.from = a.to; a.to = pick.length ? pick[Math.floor(Math.random() * pick.length)] : a.to; a.t = 0;
          return step(city, st, a, 0);
        }
        const dx = (x2 - x1) / len, dy = (y2 - y1) / len;
        a.x = x1 + (x2 - x1) * a.t + dy * 7; a.y = y1 + (y2 - y1) * a.t - dx * 7;
        if (len > 1) a.ang = Math.atan2(dy, dx);
        return;
      }
      a.from = null;
      if (!a.tx || Math.hypot(a.tx - a.x, a.ty - a.y) < 4) { a.tx = rnd(20, W - 20); a.ty = rnd(20, H - 20); }
      const d = Math.hypot(a.tx - a.x, a.ty - a.y) || 1; a.x += ((a.tx - a.x) / d) * sp * dt; a.y += ((a.ty - a.y) / d) * sp * dt; a.ang = Math.atan2(a.ty - a.y, a.tx - a.x);
      return;
    }
    // People stroll between open squares (grass, roads, trees, lamps).
    if (a.wait > 0) { a.wait -= dt; return; }
    const here = Math.min(city.tiles.length - 1, Math.max(0, Math.floor(a.y / T) * city.w + Math.floor(a.x / T)));
    if (a.tx == null || Math.hypot(a.tx - a.x, a.ty - a.y) < 2) {
      if (Math.random() < 0.15) { a.wait = rnd(0.5, 2); a.tx = a.x; a.ty = a.y; return; }
      const n = nbrs(city, here, (t) => OPEN.has(t || '')).concat(OPEN.has(city.tiles[here] || '') ? [here] : []);
      const j = n.length ? n[Math.floor(Math.random() * n.length)] : here, [cx, cy] = center(city, j);
      a.tx = Math.min(W - 6, Math.max(6, cx + rnd(-24, 24))); a.ty = Math.min(H - 4, Math.max(14, cy + rnd(-22, 22)));
    }
    const d = Math.hypot(a.tx - a.x, a.ty - a.y) || 1, sp = 13; a.x += ((a.tx - a.x) / d) * sp * dt; a.y += ((a.ty - a.y) / d) * sp * dt; a.face = a.tx < a.x ? -1 : 1;
  }
  function stepPlane(city, st, dt) {
    const ap = airportOf(city);
    if (!ap) { st.plane = null; return; }
    let p = st.plane;
    if (!p || p.done) { if (p && (p.wait -= dt) > 0) return; p = st.plane = { t: 0, a: ap.a, b: ap.b, wait: rnd(3, 6) }; }
    p.t += dt;
    const [ax, ay] = p.a, [bx, by] = p.b, dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    // 4 s down the runway speeding up, then climb away and fly off the map.
    let s, scale = 1;
    if (p.t < 4) s = (p.t / 4) ** 2 * L; else { const k = p.t - 4; s = L + k * (L / 2 + 60 * k); scale = 1 + Math.min(1.2, k * 0.35); }
    p.x = ax + ux * s; p.y = ay + uy * s - (scale - 1) * 30; p.ang = Math.atan2(uy, ux); p.scale = scale;
    p.shadow = [ax + ux * s, ay + uy * s];
    const W = city.w * T, H = city.h * T;
    if (p.x < -80 || p.y < -80 || p.x > W + 80 || p.y > H + 80) { p.done = true; p.wait = rnd(4, 8); }
  }
  function draw(svg, city, st) {
    const layer = svg.querySelector('.movers'), sky = svg.querySelector('.sky');
    if (!layer) return;
    if (svg.__built !== st.agents.map((a) => a.key).join(',')) {
      layer.innerHTML = st.agents.map((a) => `<g data-k="${a.key}">${a.kind === 'v' ? VDRAW[a.id] ? VDRAW[a.id]() : '' : personSvg(a.seed)}</g>`).join('');
      svg.__built = st.agents.map((a) => a.key).join(',');
      svg.__els = [...layer.children];
    }
    st.agents.forEach((a, i) => { const el = svg.__els[i]; if (el) el.setAttribute('transform', a.kind === 'v' ? `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${((a.ang * 180) / Math.PI).toFixed(1)})` : `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) scale(${a.face || 1} 1)`); });
    const p = st.plane;
    if (p && !p.done) {
      if (!sky.firstChild) sky.innerHTML = `<g class="pshadow" opacity=".25">${PLANE.replace(/fill="[^"]+"/g, 'fill="#000"').replace(/stroke="[^"]+"/g, '')}</g><g class="plane">${PLANE}</g>`;
      const deg = ((p.ang * 180) / Math.PI).toFixed(1);
      sky.children[0].setAttribute('transform', `translate(${p.shadow[0].toFixed(1)} ${p.shadow[1].toFixed(1)}) rotate(${deg})`);
      sky.children[1].setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${deg}) scale(${p.scale.toFixed(2)})`);
    } else if (sky.firstChild) sky.innerHTML = '';
  }
  let last = 0;
  function tick(now) {
    const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    const svgs = document.querySelectorAll('svg.citysvg[data-cid]');
    if (!svgs.length) { running = false; last = 0; return; }
    const doneCities = new Set();
    svgs.forEach((svg) => {
      const city = REG.get(+svg.dataset.cid); if (!city) return;
      const st = STATE.get(city);
      if (!doneCities.has(city)) { doneCities.add(city); sync(city, st); st.agents.forEach((a) => step(city, st, a, dt)); stepPlane(city, st, dt); }
      draw(svg, city, st);
    });
    requestAnimationFrame(tick);
  }
  C.liveAll = function () { if (!running && typeof requestAnimationFrame !== 'undefined') { running = true; last = 0; requestAnimationFrame(tick); } };
  C.VEHICLES = VEH.map((v) => v[0]);
  C.vehicleIcon = (id, size) => `<svg viewBox="0 0 64 64" width="${size || 52}" height="${size || 52}" aria-hidden="true"><rect width="64" height="64" rx="10" fill="#a6dc7e"/>${D[id]()}</svg>`;
})(typeof window !== 'undefined' ? window : globalThis);
