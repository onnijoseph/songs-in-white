/* Illustration kit for "Seeds of Increase".
   Every scene is an 800 x 360 SVG built from these small drawing functions.
   Light falls from the upper left; shadow planes sit on the right of each form. */
window.A = (() => {
  let n = 0;
  const T = (x, y, s, b, f) => `<g transform="translate(${x} ${y}) scale(${f ? -s : s} ${s})">${b}</g>`;
  const sh = (rx, cx = 0, ry) => `<ellipse cx="${cx}" cy="0" rx="${rx}" ry="${ry || rx / 7}" fill="#000" opacity=".18"/>`;
  const SK = {
    dawn: ['#f2b487', '#fbe5c0'], day: ['#82c0da', '#e3f1ea'], dusk: ['#c45a45', '#f1b47c'],
    night: ['#0c1830', '#2c4066'], inside: ['#4e321d', '#8b5e37'], storm: ['#465260', '#9aa6b2'], gold: ['#e9b45a', '#f8e2b0']
  };

  function svg(sky, fn, label) {
    n++;
    const c = SK[sky] || SK.day;
    return `<svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label || ''}"><defs>
<linearGradient id="k${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>
<radialGradient id="p${n}" cx=".35" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#ece6f2"/><stop offset="1" stop-color="#a99fbe"/></radialGradient>
<radialGradient id="l${n}"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient>
</defs><rect width="800" height="360" fill="url(#k${n})"/>${fn()}</svg>`;
  }

  /* sky and land */
  const sun = (x = 640, y = 90, r = 40, c = '#fff3c4') => `<circle cx="${x}" cy="${y}" r="${r * 2.3}" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const moon = (x = 650, y = 80) => `<circle cx="${x}" cy="${y}" r="70" fill="#f3ecd2" opacity=".08"/><circle cx="${x}" cy="${y}" r="28" fill="#f3ecd2"/><circle cx="${x - 8}" cy="${y - 6}" r="5" fill="#ddd3b4"/><circle cx="${x + 9}" cy="${y + 8}" r="4" fill="#ddd3b4"/>`;
  const stars = () => [[60, 40], [140, 90], [220, 30], [300, 70], [380, 25], [470, 60], [540, 35], [720, 40], [770, 120], [90, 140], [600, 130], [420, 110], [250, 120]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.4 : 2.3}" fill="#fff" opacity=".85"/>`).join('');
  const hills = (c = ['#b7cda0', '#8db070', '#6a914c']) =>
    `<path d="M0 205 C140 150 290 195 420 168 S690 135 800 178 V360 H0Z" fill="${c[0]}"/>` +
    `<path d="M0 245 C130 212 270 238 390 222 S650 198 800 232 V360 H0Z" fill="${c[1]}"/>` +
    `<path d="M0 290 C210 272 500 298 800 280 V360 H0Z" fill="${c[2]}"/>`;
  const field = (c = '#9a6a3e') => `<path d="M0 282 C220 266 520 290 800 274 V360 H0Z" fill="${c}"/>` +
    [0, 1, 2, 3, 4].map(i => `<path d="M0 ${296 + i * 15} C220 ${282 + i * 16} 520 ${304 + i * 15} 800 ${290 + i * 16}" stroke="#6f4825" stroke-width="3" fill="none" opacity=".45"/>`).join('');
  const sea = (y = 230, c = ['#2f7f96', '#164c63']) => `<rect y="${y}" width="800" height="${360 - y}" fill="${c[1]}"/><rect y="${y}" width="800" height="20" fill="${c[0]}"/>` +
    [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${(i * 137 + 40) % 760} ${y + 38 + i * 14} q15 -8 30 0 t30 0" stroke="#bfe3ee" stroke-width="2.5" fill="none" opacity=".5"/>`).join('');
  const floor = (c = '#6e4a2c', y = 280) => `<rect y="${y}" width="800" height="${360 - y}" fill="${c}"/><rect y="${y}" width="800" height="6" fill="#000" opacity=".15"/>` +
    [0, 1, 2, 3].map(i => `<path d="M0 ${y + 20 + i * 20} H800" stroke="#000" opacity=".08" stroke-width="2"/>`).join('');
  const wallIn = (c = '#c9a47a') => `<rect width="800" height="290" fill="${c}"/>` +
    [0, 1, 2, 3, 4, 5, 6].map(r => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => `<rect x="${k * 100 - (r % 2) * 50 + 2}" y="${r * 42 + 2}" width="96" height="38" fill="#000" opacity="${((r * 7 + k * 3) % 5) * 0.012 + 0.02}"/>`).join('')).join('');
  const cloud = (x, y, s = 1, c = '#fff') => T(x, y, s, `<path d="M-50 0 a22 22 0 0 1 14 -36 a30 30 0 0 1 52 -6 a22 22 0 0 1 32 42Z" fill="${c}"/>`);
  const rain = (x0, x1, y0, y1) => { let o = ''; for (let x = x0; x < x1; x += 14) o += `<path d="M${x} ${y0 + (x % 30)} l-10 ${y1 - y0 - 30}" stroke="#d6e4ef" stroke-width="2" opacity=".7"/>`; return o; };
  const bolt = (x, y) => `<path d="M${x} ${y} l-18 44 h14 l-12 40 l34 -54 h-15 l12 -30Z" fill="#fff4b0"/>`;
  const road = (c = '#d8bf8f') => `<path d="M330 360 C380 300 470 270 520 230 S600 190 640 172 L660 174 C630 196 560 236 540 262 S470 320 470 360Z" fill="${c}"/>`;

  /* people and animals */
  function P(x, y, s = 1, o = {}) {
    const r = o.r || '#7a5230', h = o.h || '#e9dcc0', k = o.k || '#8a5a3b', pose = o.p || 'stand', d = pose === 'kneel' ? 30 : 0, sy = -66 + d;
    const L = p => `<path d="${p}" stroke="${r}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const H = (a, b) => `<circle cx="${a}" cy="${b}" r="4.5" fill="${k}"/>`;
    const down = L(`M-12 ${sy} L-17 ${sy + 36}`) + H(-17, sy + 38);
    const arms = {
      stand: down + L(`M12 ${sy} L17 ${sy + 36}`) + H(17, sy + 38),
      sow: down + L(`M12 ${sy} L38 ${sy + 4}`) + H(41, sy + 4),
      give: down + L(`M12 ${sy} L34 ${sy + 18}`) + H(36, sy + 19),
      point: down + L(`M12 ${sy} L44 ${sy - 14}`) + H(47, sy - 15),
      up: L(`M-12 ${sy} L-28 ${sy - 34}`) + L(`M12 ${sy} L28 ${sy - 34}`) + H(-29, sy - 37) + H(29, sy - 37),
      hold: L(`M-12 ${sy} L-2 ${sy + 20}`) + L(`M12 ${sy} L2 ${sy + 20}`) + H(0, sy + 22),
      kneel: L(`M-12 ${sy} L-2 ${sy + 20}`) + L(`M12 ${sy} L2 ${sy + 20}`) + H(0, sy + 22),
      reach: L(`M-12 ${sy} L-32 ${sy + 22}`) + L(`M12 ${sy} L36 ${sy + 22}`) + H(-34, sy + 24) + H(38, sy + 24),
      carry: L(`M-12 ${sy} L-20 ${sy - 22}`) + L(`M12 ${sy} L20 ${sy - 22}`) + H(-20, sy - 24) + H(20, sy - 24)
    }[pose] || '';
    const stick = o.stick ? `<path d="M30 0 L22 -100" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/><path d="M22 -100 q-2 -12 8 -14" stroke="#5a3a22" stroke-width="4" fill="none"/>` : '';
    const b = `${sh(26, 4)}${o.back || ''}${stick}
<path d="M-18 0 L-14 ${-70 + d} Q0 ${-80 + d} 14 ${-70 + d} L18 0Z" fill="${r}"/>
<path d="M3 ${-76 + d} Q12 ${-73 + d} 14 ${-70 + d} L18 0 L4 0Z" fill="#000" opacity=".18"/>
<rect x="-15.5" y="${-44 + d * .6}" width="31" height="5" fill="${o.b || '#c9a24a'}"/>${arms}
${o.bare ? `<rect x="-4" y="${-80 + d}" width="8" height="8" fill="${k}"/><circle cx="0" cy="${-90 + d}" r="11" fill="${k}"/><path d="M-11.5 ${-91 + d} Q-12 ${-104 + d} 0 ${-104 + d} Q12 ${-104 + d} 11.5 ${-91 + d} Q6 ${-97 + d} 0 ${-97 + d} Q-6 ${-97 + d} -11.5 ${-91 + d}Z" fill="#2a1d14"/>`
 : `<path d="M-15 ${-86 + d} Q-15 ${-110 + d} 0 ${-110 + d} Q15 ${-110 + d} 15 ${-86 + d} L18 ${-68 + d} L-18 ${-68 + d}Z" fill="${h}"/>
<circle cx="0" cy="${-90 + d}" r="9.5" fill="${k}"/><path d="M-14 ${-99 + d} Q0 ${-105 + d} 14 ${-99 + d}" stroke="#000" stroke-opacity=".2" stroke-width="3" fill="none"/>`}${o.top ? o.top(d) : ''}${o.front || ''}`;
    return T(x, y, s, b, o.f);
  }
  const sheep = (x, y, s = 1, f, goat) => {
    const c = goat ? '#5d4c3e' : '#f3efe4', hd = goat ? '#3a2e25' : '#3b3028';
    return T(x, y, s, `${sh(26, 2)}<path d="M-16 -2 v-14 M-6 -2 v-14 M8 -2 v-14 M16 -2 v-14" stroke="#3b3028" stroke-width="4" stroke-linecap="round"/>` +
      (goat ? `<ellipse cx="0" cy="-24" rx="25" ry="13" fill="${c}"/><path d="M24 -28 l10 12" stroke="${c}" stroke-width="4"/>`
        : [[-14, -26, 11], [-2, -30, 12], [10, -27, 11], [-8, -20, 11], [6, -20, 11], [16, -22, 9]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/>`).join('')) +
      `<path d="M0 -14 Q14 -12 26 -18 L26 -14 Q10 -8 -6 -10Z" fill="#000" opacity=".1"/><ellipse cx="-26" cy="-30" rx="7.5" ry="10" fill="${hd}"/><ellipse cx="-32" cy="-34" rx="4" ry="2.4" fill="${hd}"/>` +
      (goat ? `<path d="M-24 -38 q-2 -12 8 -16 M-28 -38 q-6 -10 0 -16" stroke="#c8b48f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-30 -22 l-2 8" stroke="${hd}" stroke-width="3"/>` : ''), f);
  };
  const donkey = (x, y, s = 1, f) => T(x, y, s, `${sh(40)}<path d="M-26 -2 v-30 M-16 -2 v-30 M18 -2 v-30 M28 -2 v-30" stroke="#6e6258" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-42" rx="36" ry="18" fill="#8a7d70"/><path d="M4 -58 Q30 -58 36 -42 Q30 -26 6 -26Z" fill="#000" opacity=".12"/><path d="M-30 -50 L-50 -78 L-40 -84 L-22 -58Z" fill="#8a7d70"/><ellipse cx="-52" cy="-80" rx="13" ry="8" fill="#8a7d70"/><ellipse cx="-62" cy="-78" rx="4" ry="5" fill="#5b5048"/><path d="M-46 -86 l-6 -20 l7 2Z M-40 -86 l0 -20 l6 4Z" fill="#6e6258"/><path d="M36 -46 q10 8 6 22" stroke="#6e6258" stroke-width="4" fill="none"/><rect x="-18" y="-62" width="34" height="14" rx="4" fill="#a33b2f"/>`, f);
  const pig = (x, y, s = 1, f) => T(x, y, s, `${sh(24)}<path d="M-12 -2 v-10 M12 -2 v-10" stroke="#c98d88" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="-18" rx="24" ry="14" fill="#e7a9a2"/><ellipse cx="-24" cy="-18" rx="6" ry="7" fill="#d48f88"/><path d="M-14 -30 l-4 -8 l8 4Z" fill="#d48f88"/><circle cx="-14" cy="-22" r="1.8" fill="#222"/><path d="M24 -20 q6 -6 2 -10" stroke="#d48f88" stroke-width="2" fill="none"/>`, f);
  const wolf = (x, y, s = 1, f, c = '#5b5f66') => T(x, y, s, `${sh(30)}<path d="M-18 -2 v-18 M-8 -2 v-18 M14 -2 v-18 M22 -2 v-18" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M-22 -32 Q0 -42 26 -30 Q30 -18 20 -18 L-20 -18Z" fill="${c}"/><path d="M-22 -32 L-40 -36 L-46 -28 L-30 -22Z" fill="${c}"/><path d="M-28 -36 l2 -12 l6 9Z" fill="${c}"/><circle cx="-34" cy="-32" r="1.8" fill="#ffd34d"/><path d="M26 -30 q14 4 16 16" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`, f);

  /* plants */
  const tree = (x, y, s = 1, o = {}) => {
    const c = o.c || ['#7f9a5a', '#5f7a42'], t = o.t || '#6b4a2f', k = o.bare ? .42 : 1;
    const canopy = [[-34, -90, 30], [0, -112, 36], [34, -92, 30], [-14, -74, 26], [20, -72, 26]];
    return T(x, y, s, `${sh(50, 6)}<path d="M-8 0 Q-4 -40 -16 -72 M8 0 Q4 -40 16 -74 M0 -40 Q10 -62 4 -92" stroke="${t}" stroke-width="12" fill="none" stroke-linecap="round"/>` +
      (o.bare ? `<path d="M-16 -72 l-14 -20 M16 -74 l16 -18 M4 -92 l-6 -20" stroke="${t}" stroke-width="6" stroke-linecap="round"/>` : '') +
      canopy.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r * k}" fill="${c[0]}" opacity="${o.bare ? .7 : 1}"/>`).join('') +
      (o.bare ? '' : [[14, -104, 22], [36, -86, 20], [22, -70, 16]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c[1]}" opacity=".7"/>`).join('')) +
      (o.fruit || []).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${o.fc || '#6b2a55'}"/>`).join(''));
  };
  const birds = (pts, c = '#2b2b2b') => pts.map(([x, y, s = 1]) => `<path d="M${x - 10 * s} ${y} q${5 * s} ${-6 * s} ${10 * s} 0 q${5 * s} ${-6 * s} ${10 * s} 0" stroke="${c}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('');
  const wheat = (x, y, s = 1, c = '#d9a93d', bend = 0) => T(x, y, s, `<path d="M0 0 Q${bend} -30 ${bend * 1.6} -60" stroke="${c}" stroke-width="2.5" fill="none"/>` +
    [0, 1, 2, 3, 4].map(i => `<ellipse cx="${bend * 1.6 + (i % 2 ? 3 : -3)}" cy="${-62 - i * 7}" rx="3.5" ry="6" fill="${c}" transform="rotate(${i % 2 ? 25 : -25} ${bend * 1.6} ${-62 - i * 7})"/>`).join(''));
  const crop = (x0, x1, y, s = 1, c = '#d9a93d', gap = 18) => { let o = ''; for (let x = x0; x <= x1; x += gap) o += wheat(x + ((x * 7) % 5), y + ((x * 3) % 7), s * (.85 + ((x * 13) % 30) / 100), c, ((x * 11) % 9) - 4); return o; };
  const sprout = (x, y, h = 20, c = '#6aa84f') => `<path d="M${x} ${y} V${y - h}" stroke="${c}" stroke-width="3"/><path d="M${x} ${y - h * .6} q-12 -4 -14 -14 q12 0 14 14Z M${x} ${y - h * .8} q12 -4 14 -14 q-12 0 -14 14Z" fill="${c}"/>`;
  const seeds = (pts, c = '#4a2f18') => pts.map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="3.2" ry="2.2" fill="${c}"/>`).join('');
  const stones = pts => pts.map(([a, b, r = 10]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * .6}" fill="#9a958b"/><ellipse cx="${a + r * .3}" cy="${b + r * .15}" rx="${r * .6}" ry="${r * .35}" fill="#000" opacity=".15"/>`).join('');
  const thorns = (x, y, s = 1) => T(x, y, s, [-30, -15, 0, 15, 30].map((a, i) => `<path d="M${a} 0 Q${a + (i % 2 ? 10 : -10)} -30 ${a + (i % 2 ? -6 : 6)} -56" stroke="#4d3b2a" stroke-width="3" fill="none"/><path d="M${a + 2} -20 l8 -4 M${a - 2} -36 l-8 -4" stroke="#4d3b2a" stroke-width="2"/>`).join(''));
  const vine = (x, y, s = 1) => T(x, y, s, `<path d="M0 0 C10 -40 -20 -70 10 -110 S60 -150 110 -140" stroke="#6b4a2f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M10 -110 C-20 -130 -50 -120 -80 -140" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>` +
    [[30, -132], [70, -150], [-30, -128], [-70, -148], [100, -152], [-4, -96]].map(([a, b], i) => `<path d="M${a} ${b} q-18 -6 -20 -22 q16 -2 20 22Z M${a} ${b} q18 -8 22 -24 q-18 2 -22 24Z" fill="${i % 2 ? '#5f8a3c' : '#7aa64f'}"/>`).join('') +
    grapes(52, -122, 1) + grapes(-52, -118, .9) + grapes(104, -128, .8));
  const grapes = (x, y, s = 1) => T(x, y, s, [[0, 0], [-7, 0], [7, 0], [-4, 8], [4, 8], [0, 16], [-10, -7], [0, -7], [10, -7]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#5b2a5e"/><circle cx="${a - 1.5}" cy="${b - 1.5}" r="1.4" fill="#fff" opacity=".4"/>`).join('') + `<path d="M0 -12 v-8" stroke="#6b4a2f" stroke-width="2"/>`);

  /* objects */
  const coin = (x, y, r = 14, c = '#e2b13c') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a87a1e"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="${r - 1.5}" fill="${c}"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="${r * .6}" fill="none" stroke="#a87a1e" stroke-width="1.6"/><path d="M${x - r * .55} ${y - r * .35} a${r * .7} ${r * .7} 0 0 1 ${r * .5} ${-r * .35}" stroke="#fff6d4" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const stack = (x, y, k = 5, r = 14, c = '#e2b13c') => { let o = `<ellipse cx="${x + 3}" cy="${y + 3}" rx="${r + 4}" ry="${r * .4}" fill="#000" opacity=".2"/>`; for (let i = 0; i < k; i++) o += `<ellipse cx="${x}" cy="${y - i * 5}" rx="${r}" ry="${r * .38}" fill="#a87a1e"/><ellipse cx="${x}" cy="${y - i * 5 - 2}" rx="${r}" ry="${r * .38}" fill="${c}"/>`; return o; };
  const glow = (x, y, r = 60) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#l${n})"/>`;
  const pearl = (x, y, r = 14) => `${glow(x, y, r * 3.5)}<circle cx="${x}" cy="${y}" r="${r}" fill="url(#p${n})"/>`;
  const chest = (x, y, s = 1) => T(x, y, s, `${sh(50)}${glow(0, -50, 80)}<path d="M-40 -40 Q0 -80 40 -40Z" fill="#5f3a1c"/>${coin(-18, -44, 9)}${coin(0, -50, 10)}${coin(17, -44, 9)}<rect x="-40" y="-40" width="80" height="40" rx="3" fill="#7a4a24"/><rect x="12" y="-40" width="28" height="40" fill="#000" opacity=".15"/><rect x="-40" y="-26" width="80" height="5" fill="#c9a24a"/><rect x="-5" y="-31" width="10" height="13" fill="#c9a24a"/>`);
  const house = (x, y, s = 1, c = '#e6d3ae', o = {}) => T(x, y, s, `${sh(78, 10)}<rect x="-60" y="-90" width="120" height="90" fill="${c}"/><rect x="20" y="-90" width="40" height="90" fill="#000" opacity=".12"/><rect x="-66" y="-98" width="132" height="10" fill="${o.roof || '#b89a6c'}"/><path d="M60 -10 h18 v-10 h-10 v-10 h-8" fill="${c}"/><path d="M-12 0 V-40 Q0 -52 12 -40 V0Z" fill="${o.door || '#5a3a22'}"/><rect x="-44" y="-72" width="16" height="16" fill="${o.light ? '#ffd877' : '#5a3a22'}"/><rect x="32" y="-72" width="16" height="16" fill="${o.light ? '#f6c55a' : '#3e2816'}"/>${o.light ? glow(-36, -64, 40) + glow(40, -64, 34) : ''}`);
  const barn = (x, y, s = 1, c = '#b97a46') => T(x, y, s, `${sh(80, 10)}<rect x="-70" y="-80" width="140" height="80" fill="${c}"/><path d="M-80 -78 L0 -130 L80 -78Z" fill="#7a4a2a"/><path d="M0 -130 L80 -78 L70 -78 L0 -122Z" fill="#000" opacity=".15"/><rect x="20" y="-80" width="50" height="80" fill="#000" opacity=".12"/><rect x="-22" y="-56" width="44" height="56" fill="#5a3a22"/><path d="M-22 -56 L22 0 M22 -56 L-22 0" stroke="#7a4a2a" stroke-width="4"/>`);
  const rock = (x, y, w = 180) => `<path d="M${x - w / 2} ${y} Q${x - w / 2 + 10} ${y - 28} ${x - w / 4} ${y - 34} L${x + w / 4} ${y - 36} Q${x + w / 2 - 6} ${y - 28} ${x + w / 2} ${y}Z" fill="#7d7a72"/><path d="M${x} ${y - 35} L${x + w / 4} ${y - 36} Q${x + w / 2 - 6} ${y - 28} ${x + w / 2} ${y} L${x} ${y}Z" fill="#000" opacity=".16"/>`;
  const sand = (x, y, w = 180) => `<path d="M${x - w / 2} ${y} Q${x} ${y - 30} ${x + w / 2} ${y}Z" fill="#e0c48c"/>`;
  const lamp = (x, y, s = 1, lit = 1) => T(x, y, s, `${lit ? glow(38, -30, 70) : ''}<path d="M-30 -6 Q-30 -24 0 -24 Q22 -24 30 -16 L40 -14 Q36 -6 28 -6Z" fill="#b5653a"/><path d="M-30 -6 Q0 2 28 -6Z" fill="#7a3f22"/><ellipse cx="-6" cy="-24" rx="10" ry="3" fill="#7a3f22"/>${lit ? `<path d="M38 -16 Q30 -30 38 -46 Q48 -30 38 -16Z" fill="#ffb53b"/><path d="M38 -18 Q34 -26 38 -34 Q42 -26 38 -18Z" fill="#fff2b8"/>` : `<path d="M38 -18 q4 -10 -2 -20 q8 4 6 14" stroke="#999" stroke-width="2" fill="none" opacity=".6"/>`}`);
  const stand = (x, y, h = 110) => `<rect x="${x - 4}" y="${y - h}" width="8" height="${h}" fill="#8a6a3a"/><ellipse cx="${x}" cy="${y}" rx="26" ry="6" fill="#6b4f2a"/><rect x="${x - 26}" y="${y - h - 4}" width="52" height="6" fill="#8a6a3a"/>`;
  const basket = (x, y, s = 1) => T(x, y, s, `${sh(44)}<path d="M-36 0 L-44 -54 L44 -54 L36 0Z" fill="#a37a42"/><path d="M6 -54 L44 -54 L36 0 L6 0Z" fill="#000" opacity=".14"/>` + [0, 1, 2, 3].map(i => `<path d="M${-37 - i * 2} ${-12 - i * 12} H${37 + i * 2}" stroke="#7a5a2e" stroke-width="3"/>`).join(''));
  const boat = (x, y, s = 1, f) => T(x, y, s, `<path d="M-90 -20 Q-80 10 0 12 Q80 10 96 -24 Z" fill="#6b4226"/><path d="M-90 -20 L96 -24 L92 -14 L-86 -10Z" fill="#8a5a34"/><path d="M0 -20 V-140" stroke="#5a3a22" stroke-width="5"/><path d="M4 -136 L70 -40 L4 -30Z" fill="#efe4cc"/><path d="M40 -84 L70 -40 L40 -36Z" fill="#000" opacity=".1"/>`, f);
  const fish = (x, y, s = 1, c = '#9fc2c8', f) => T(x, y, s, `<path d="M-20 0 Q0 -14 18 0 Q0 14 -20 0Z" fill="${c}"/><path d="M18 0 L30 -10 L30 10Z" fill="${c}"/><path d="M-4 -9 Q6 -6 14 0 Q4 6 -4 9Z" fill="#000" opacity=".1"/><circle cx="-12" cy="-2" r="2" fill="#123"/>`, f);
  const net = (x, y, w = 200, h = 80) => { let o = `<path d="M${x} ${y} Q${x + w / 2} ${y + h * 1.6} ${x + w} ${y}" fill="#2f5b55" opacity=".35"/>`; for (let i = 1; i < 10; i++) o += `<path d="M${x + w * i / 10} ${y} L${x + w / 2} ${y + h}" stroke="#e2d3ad" stroke-width="1.4" opacity=".8"/>`; for (let j = 1; j < 4; j++) o += `<path d="M${x + w * j * .12} ${y + h * j * .25} Q${x + w / 2} ${y + h * j * .4} ${x + w - w * j * .12} ${y + h * j * .25}" stroke="#e2d3ad" stroke-width="1.4" fill="none" opacity=".8"/>`; return o + `<path d="M${x} ${y} H${x + w}" stroke="#c9a24a" stroke-width="4"/>`; };
  const table = (x, y, w = 300) => `<ellipse cx="${x}" cy="${y + 4}" rx="${w / 2 + 20}" ry="8" fill="#000" opacity=".2"/><rect x="${x - w / 2 + 10}" y="${y - 30}" width="10" height="32" fill="#6b4226"/><rect x="${x + w / 2 - 20}" y="${y - 30}" width="10" height="32" fill="#6b4226"/><rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="16" fill="#8a5a34"/><rect x="${x - w / 2}" y="${y - 48}" width="${w}" height="6" fill="#f1e6cf"/>`;
  const bread = (x, y, s = 1) => T(x, y, s, `<ellipse cx="0" cy="-8" rx="18" ry="10" fill="#c98b45"/><path d="M-8 -14 l4 8 M0 -16 l4 8 M8 -14 l4 8" stroke="#8f5a26" stroke-width="2"/><ellipse cx="-5" cy="-13" rx="7" ry="3" fill="#e9b877" opacity=".6"/>`);
  const cup = (x, y, s = 1, c = '#b5653a') => T(x, y, s, `<path d="M-9 -24 h18 l-3 14 h-12Z" fill="${c}"/><rect x="-2" y="-10" width="4" height="8" fill="${c}"/><ellipse cx="0" cy="-1" rx="8" ry="2.5" fill="${c}"/><ellipse cx="0" cy="-24" rx="9" ry="2.5" fill="#6a1f2b"/>`);
  const jar = (x, y, s = 1, c = '#b5653a') => T(x, y, s, `${sh(24)}<path d="M-10 -78 h20 v8 q18 8 18 34 q0 30 -18 36 h-20 q-18 -6 -18 -36 q0 -26 18 -34Z" fill="${c}"/><path d="M4 -70 q24 8 24 34 q0 30 -18 36 h-6Z" fill="#000" opacity=".15"/><path d="M-10 -70 q-14 4 -12 14 M10 -70 q14 4 12 14" stroke="${c}" stroke-width="5" fill="none"/><path d="M-22 -40 h44" stroke="#000" stroke-opacity=".15" stroke-width="3"/>`);
  const skin = (x, y, s = 1, burst) => T(x, y, s, `${sh(34)}<path d="M-30 -6 Q-40 -40 -10 -58 L-6 -74 h12 l2 14 Q40 -40 30 -6 Q0 6 -30 -6Z" fill="${burst ? '#7b5a3e' : '#9c6b42'}"/><path d="M8 -56 Q40 -40 30 -6 L10 -2Z" fill="#000" opacity=".15"/>${burst ? `<path d="M-18 -30 l8 6 l-6 6 l10 4" stroke="#3a2412" stroke-width="3" fill="none"/><path d="M-14 -20 q-10 20 -4 30 q-14 -4 -22 4" fill="#6a1f2b" opacity=".85"/><ellipse cx="-30" cy="6" rx="22" ry="4" fill="#6a1f2b" opacity=".7"/>` : `<path d="M-6 -74 h12" stroke="#5a3a22" stroke-width="4"/>`}`);
  const bowl = (x, y, s = 1) => T(x, y, s, `${sh(50)}<path d="M-44 -30 Q-46 -60 0 -66 Q46 -60 44 -30Z" fill="#f2e2c0"/><path d="M-50 -30 Q-40 4 0 4 Q40 4 50 -30Z" fill="#a8582f"/><path d="M10 -30 L50 -30 Q40 4 0 4 L10 4Z" fill="#000" opacity=".12"/>` + [[-20, -44], [6, -54], [22, -40], [-6, -38]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.5" fill="#e3cfa4"/>`).join(''));
  const scroll = (x, y, s = 1) => T(x, y, s, `<rect x="-30" y="-50" width="60" height="70" fill="#f1e4c4"/><rect x="-36" y="-56" width="72" height="10" rx="5" fill="#c9a46c"/><rect x="-36" y="16" width="72" height="10" rx="5" fill="#c9a46c"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M-20 ${-36 + i * 10} H${i % 2 ? 14 : 20}" stroke="#6a4a2a" stroke-width="2"/>`).join(''));
  const pillars = (x, y, k = 4, gap = 90, h = 220) => { let o = `<rect x="${x - 20}" y="${y - h - 30}" width="${(k - 1) * gap + 80}" height="24" fill="#e7dcc4"/><rect x="${x - 20}" y="${y - h - 8}" width="${(k - 1) * gap + 80}" height="8" fill="#000" opacity=".12"/>`; for (let i = 0; i < k; i++) { const px = x + i * gap; o += `<rect x="${px}" y="${y - h}" width="40" height="${h}" fill="#efe6d2"/><rect x="${px + 26}" y="${y - h}" width="14" height="${h}" fill="#000" opacity=".12"/><rect x="${px - 6}" y="${y - h - 8}" width="52" height="10" fill="#d8ccb0"/><rect x="${px - 6}" y="${y - 10}" width="52" height="10" fill="#d8ccb0"/>`; } return o; };
  const tower = (x, y, s = 1, rows = 4) => { let o = sh(70, 6); for (let r = 0; r < rows; r++) for (let c = 0; c < 4 - (r === rows - 1 ? 2 : 0); c++) o += `<rect x="${-56 + c * 28 + (r % 2) * 14}" y="${-24 - r * 24}" width="26" height="22" fill="${(r + c) % 2 ? '#c9b48e' : '#bda57c'}"/>`; o += `<path d="M-64 0 V-${rows * 24 + 90} M64 0 V-${rows * 24 + 90} M-64 -${rows * 24 + 40} H64 M-64 -${rows * 24 + 80} H64 M-64 -40 L64 -${rows * 24 + 40}" stroke="#7a5a3a" stroke-width="4" opacity=".8"/>`; return T(x, y, s, o); };
  const crown = (x, y, s = 1) => T(x, y, s, `<path d="M-14 0 L-16 -16 L-8 -8 L0 -20 L8 -8 L16 -16 L14 0Z" fill="#e2b13c"/><circle cx="0" cy="-20" r="2.5" fill="#d6334a"/>`);
  const throne = (x, y, s = 1) => T(x, y, s, `${sh(50)}<rect x="-40" y="-150" width="80" height="150" rx="6" fill="#7a2f3a"/><rect x="10" y="-150" width="30" height="150" fill="#000" opacity=".15"/><rect x="-48" y="-70" width="96" height="14" fill="#c9a24a"/><path d="M-40 -150 Q0 -180 40 -150Z" fill="#c9a24a"/>`);
  const wall = (x0, x1, y, h = 50, c = '#b8a888') => { let o = `<rect x="${x0}" y="${y - h}" width="${x1 - x0}" height="${h}" fill="${c}"/>`; for (let r = 0; r < h / 16; r++) for (let x = x0 + (r % 2) * 14; x < x1 - 4; x += 28) o += `<rect x="${x + 1}" y="${y - h + r * 16 + 1}" width="${Math.min(26, x1 - x - 2)}" height="14" fill="#000" opacity="${(((x + r) * 7) % 4) * .03 + .04}"/>`; return o; };
  const broom = (x, y, s = 1) => T(x, y, s, `<path d="M0 0 L40 -110" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/><path d="M-16 6 L4 -16 L14 -12 L10 14Z" fill="#c9a46c"/>`);
  const plow = (x, y, s = 1) => T(x, y, s, `<path d="M-60 -40 L30 -10 L44 0 L20 0 L-6 -14" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 -10 L46 -2 L30 2Z" fill="#888"/><path d="M-60 -40 l-8 -14" stroke="#6b4a2f" stroke-width="6" stroke-linecap="round"/>`);
  const spade = (x, y, s = 1) => T(x, y, s, `<path d="M0 0 L-10 -90" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/><path d="M-8 6 L10 4 L8 -18 L-4 -16Z" fill="#8f949a"/>`);
  const hole = (x, y, w = 70) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 7}" fill="#3a2414"/><path d="M${x - w / 2 - 20} ${y + 2} q${w / 2 + 20} -24 ${w + 40} 0" fill="#7a4f2a"/>`;
  const sack = (x, y, s = 1, c = '#d8c08e') => T(x, y, s, `${sh(22)}<path d="M-18 0 Q-24 -30 -10 -42 L-6 -50 L6 -50 L10 -42 Q24 -30 18 0Z" fill="${c}"/><path d="M4 -46 Q24 -30 18 0 L6 0Z" fill="#000" opacity=".14"/><path d="M-8 -44 H8" stroke="#8a6a3a" stroke-width="3"/>`);

  return { svg, sun, moon, stars, hills, field, sea, floor, wallIn, cloud, rain, bolt, road, P, sheep, donkey, pig, wolf, tree, birds, wheat, crop, sprout, seeds, stones, thorns, vine, grapes, coin, stack, glow, pearl, chest, house, barn, rock, sand, lamp, stand, basket, boat, fish, net, table, bread, cup, jar, skin, bowl, scroll, pillars, tower, crown, throne, wall, broom, plow, spade, hole, sack };
})();
