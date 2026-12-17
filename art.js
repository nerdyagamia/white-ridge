/* All artwork is drawn here in code. Sei and the struggles are original designs. */
const INK = "#0c1017";
function hero(mood = "calm") {
  const brow = { calm: ["M140 205 Q160 195 184 203", "M216 203 Q240 195 260 205"], hurt: ["M142 207 Q164 192 185 190", "M215 190 Q236 192 258 207"],
    firm: ["M140 193 Q164 195 187 209", "M213 209 Q236 195 260 193"], smile: ["M141 200 Q161 188 184 197", "M216 197 Q239 188 259 200"] }[mood];
  const mouth = { calm: "M188 293 Q200 295 211 292", hurt: "M187 297 Q199 290 212 297", firm: "M186 293 L213 291", smile: "M184 289 Q200 301 216 289" }[mood];
  const open = { calm: 1, hurt: .9, firm: .86, smile: 1 }[mood], dy = mood === "hurt" ? 4 : 0;
  const eye = (x, f) => mood === "smile"
    ? `<path d="M${x - 23} 233 Q${x} 212 ${x + 23} 233" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${x + f * 22} 231 l${f * 8} -3" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
    : `<g transform="translate(${x} 228) scale(${f} ${open})">
        <path d="M-24 2 Q-8 -19 12 -15 Q22 -12 25 0 Q18 17 2 19 Q-15 17 -24 2Z" fill="#f4f7fa"/>
        <clipPath id="ec${x}${mood}"><path d="M-24 2 Q-8 -19 12 -15 Q22 -12 25 0 Q18 17 2 19 Q-15 17 -24 2Z"/></clipPath>
        <g clip-path="url(#ec${x}${mood})"><ellipse cx="1" cy="${1 + dy}" rx="12.5" ry="17" fill="#27485c"/><ellipse cx="1" cy="${8 + dy}" rx="9" ry="9" fill="#6fb1c8"/><ellipse cx="1" cy="${0 + dy}" rx="5.5" ry="8" fill="${INK}"/>
        <path d="M-26 -22 H28 V-7 Q4 -15 -26 2Z" fill="#23303f" opacity=".45"/></g>
        <ellipse cx="${f * -4}" cy="${-5 + dy}" rx="3.6" ry="4.6" fill="#fff"/><circle cx="${f * 6}" cy="${9 + dy}" r="2" fill="#fff" opacity=".85"/>
        <path d="M-26 5 Q-9 -20 12 -17 Q23 -14 29 -3 L33 -5 Q27 -21 10 -22 Q-12 -23 -26 5Z" fill="${INK}"/>
        <path d="M-12 19 Q3 23 17 14" fill="none" stroke="${INK}" stroke-width="1.6"/><path d="M-13 -26 Q4 -31 22 -23" fill="none" stroke="#a9836f" stroke-width="1.6"/></g>`;
  return `<svg viewBox="0 0 400 520" role="img" aria-label="Sei, ${mood}">
  <defs><linearGradient id="hj${mood}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38566b"/><stop offset="1" stop-color="#1d3040"/></linearGradient>
  <linearGradient id="hh${mood}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#5b4436"/><stop offset="1" stop-color="#2a1d19"/></linearGradient></defs>
  <!-- back hair -->
  <path d="M112 226 Q84 116 160 74 Q232 42 288 102 Q318 146 292 232 L302 268 L276 256 L270 290 L132 290 L124 256 L98 270Z" fill="#221814"/>
  <!-- jacket -->
  <path d="M20 520 Q26 420 96 394 L160 366 H240 L304 394 Q374 420 380 520Z" fill="url(#hj${mood})" stroke="${INK}" stroke-width="4"/>
  <path d="M200 400 V520" stroke="${INK}" stroke-width="4"/><path d="M206 420 V520" stroke="#e3b04b" stroke-width="2.5" stroke-dasharray="7 5"/>
  <path d="M66 412 Q92 462 88 520 M334 412 Q308 462 312 520" stroke="#e3b04b" stroke-width="15" fill="none"/><path d="M66 412 Q92 462 88 520 M334 412 Q308 462 312 520" stroke="${INK}" stroke-width="1.5" fill="none" stroke-dasharray="5 4"/>
  <path d="M112 440 h52 v34 h-52z M112 450 h52" fill="none" stroke="${INK}" stroke-width="2.5"/>
  <!-- neck -->
  <path d="M166 300 H234 V376 Q200 398 166 376Z" fill="#d9ab90"/><path d="M166 318 Q200 352 234 312 V336 Q200 362 166 340Z" fill="#b98470"/>
  <!-- face -->
  <path d="M120 222 Q106 214 109 238 Q113 264 129 262Z M280 222 Q294 214 291 238 Q287 264 271 262Z" fill="#e6bba0" stroke="${INK}" stroke-width="2.5"/>
  <path d="M122 186 C118 246 130 282 160 308 Q184 331 200 332 Q216 331 240 308 C270 282 282 246 278 186 C272 118 128 118 122 186Z" fill="#f3cfb6" stroke="${INK}" stroke-width="3"/>
  <path d="M278 186 C282 246 270 282 240 308 Q216 331 200 332 Q238 306 250 262 Q260 220 254 178Z" fill="#dba68c" opacity=".65"/>
  <path d="M128 166 Q200 208 272 166 L272 196 Q236 190 222 206 Q196 186 176 206 Q156 190 128 198Z" fill="#c08d77" opacity=".55"/>
  <path d="M201 246 L194 265 L202 268" fill="none" stroke="#9a6753" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="${mouth}" fill="none" stroke="#6b342c" stroke-width="3.2" stroke-linecap="round"/><path d="M194 304 h12" stroke="#b5806b" stroke-width="2" stroke-linecap="round"/>
  <path d="M141 262 l9 -5 M148 266 l9 -5 M245 262 l9 -5 M252 266 l9 -5" stroke="#cf7e6c" stroke-width="2.4" stroke-linecap="round" opacity="${mood === "firm" ? .5 : .9}"/>
  <path d="M232 278 l20 -9 M238 279 l3 5" stroke="#fff" stroke-width="5" opacity=".85" stroke-linecap="round"/>
  ${eye(162, -1)}${eye(238, 1)}
  <path d="${brow[0]}" fill="none" stroke="#2a1d19" stroke-width="6" stroke-linecap="round"/><path d="${brow[1]}" fill="none" stroke="#2a1d19" stroke-width="6" stroke-linecap="round"/>
  <!-- front hair -->
  <path d="M106 232 Q92 130 152 88 Q216 50 272 92 Q308 124 294 232 Q290 206 276 180 Q278 204 268 220 Q262 186 244 164 Q246 196 228 218 Q224 182 204 160 Q200 196 178 216 Q180 184 170 164 Q154 190 140 200 Q140 186 144 172 Q122 196 122 250 Q110 246 106 232Z" fill="url(#hh${mood})" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M152 88 Q134 70 112 80 Q128 84 134 100Z M232 72 Q250 46 280 56 Q258 64 258 82Z M190 70 Q188 46 208 34 Q204 54 216 68Z" fill="#3a2a23" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M232 76 Q262 112 244 164 Q252 178 258 196 Q272 130 248 80Z" fill="#eef3f6" stroke="${INK}" stroke-width="1.6"/>
  <path d="M134 128 Q150 104 178 96 M128 152 Q134 132 146 120" stroke="#8d6d59" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- goggles -->
  <path d="M104 148 Q200 92 296 148" fill="none" stroke="${INK}" stroke-width="17"/><path d="M104 148 Q200 92 296 148" fill="none" stroke="#b8432f" stroke-width="10"/>
  <path d="M142 124 Q166 98 196 106 L197 128 Q176 148 150 146 Q140 138 142 124Z M258 124 Q234 98 204 106 L203 128 Q224 148 250 146 Q260 138 258 124Z" fill="#e3a23c" stroke="${INK}" stroke-width="5"/>
  <path d="M156 124 L178 110 M164 134 L190 114 M222 112 L240 124" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  <!-- scarf -->
  <path d="M122 352 Q200 396 278 350 Q300 372 288 398 Q200 446 112 398 Q102 372 122 352Z" fill="#b8432f" stroke="${INK}" stroke-width="4"/>
  <path d="M130 376 Q200 416 276 372 M168 402 Q196 408 214 404" stroke="#7d271b" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M250 402 Q276 410 272 440 L288 496 L266 486 L254 504 L240 420Z" fill="#a33a28" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  </svg>`;
}

/* The struggles: ink silhouettes with one light. c is the accent colour. */
function foeArt(kind, c) {
  const eyes = (x, y, w = 16, d = 44) => `<path d="M${x - d / 2 - w} ${y} Q${x - d / 2} ${y - 9} ${x - d / 2 + w} ${y + 5} Q${x - d / 2} ${y + 6} ${x - d / 2 - w} ${y}Z M${x + d / 2 + w} ${y} Q${x + d / 2} ${y - 9} ${x + d / 2 - w} ${y + 5} Q${x + d / 2} ${y + 6} ${x + d / 2 + w} ${y}Z" fill="${c}"/>`;
  const tall = (x, y, s) => person(x, y, s).replace('Q84 110 80 260Z', 'Q84 110 80 260 L86 700 H-86Z');
  const person = (x, y, s, o = 1) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path d="M-80 260 Q-84 110 -40 92 Q-20 84 -18 66 Q-46 30 -30 -14 Q0 -48 30 -14 Q46 30 18 66 Q20 84 40 92 Q84 110 80 260Z" fill="#070a10" stroke="${c}" stroke-opacity=".4" stroke-width="2"/></g>`;
  const A = {
    mirror: `<ellipse cx="200" cy="270" rx="150" ry="222" fill="#0d1420" stroke="${c}" stroke-width="5"/><ellipse cx="200" cy="270" rx="136" ry="208" fill="none" stroke="${c}" opacity=".35"/>${person(200, 210, 1.15)}<path d="M110 130 L190 250 L150 330 L230 440 M190 250 L290 210" stroke="${c}" stroke-width="2.5" fill="none" opacity=".8"/>${eyes(200, 212)}`,
    lone: `<circle cx="290" cy="120" r="54" fill="${c}" opacity=".14"/><circle cx="290" cy="120" r="36" fill="${c}" opacity=".5"/><path d="M0 470 Q200 420 400 470 V520 H0Z" fill="#070a10"/>${person(200, 210, .95)}<path d="M200 454 L60 520 H180Z" fill="#000" opacity=".5"/><path d="M182 222 q8 6 16 0 M204 222 q8 6 16 0" stroke="${c}" stroke-width="3" fill="none"/>`,
    papers: tall(200, 220, 1.1) + [[70, 110, -18, 41], [300, 80, 14, 38], [320, 300, -10, 52], [56, 330, 20, 29], [200, 420, -6, 41], [180, 60, 8, 47]].map(p => `<g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"><rect x="-36" y="-46" width="72" height="92" fill="#dfe6ec" stroke="${INK}" stroke-width="2"/><path d="M-26 -10 h52 M-26 4 h52 M-26 18 h40 M-26 32 h48" stroke="#8a98a6" stroke-width="3"/><text x="0" y="-20" text-anchor="middle" font-size="26" font-weight="800" fill="#b8432f" font-family="sans-serif">${p[3]}</text></g>`).join("") + eyes(200, 222),
    crowd: [[60, 250, .6], [340, 240, .62], [130, 200, .7], [275, 190, .72], [200, 260, 1]].map(p => tall(...p) + `<path d="M${p[0] - 24 * p[2]} ${p[1] + 18 * p[2]} Q${p[0]} ${p[1] + 50 * p[2]} ${p[0] + 24 * p[2]} ${p[1] + 18 * p[2]} Q${p[0]} ${p[1] + 28 * p[2]} ${p[0] - 24 * p[2]} ${p[1] + 18 * p[2]}Z" fill="${c}"/>` + `<g transform="translate(${p[0]} ${p[1] - 4}) scale(${p[2]})">${eyes(0, 0, 11, 34)}</g>`).join(""),
    eyes: `<path d="M110 60 h180 v420 h-180z" fill="#070a10" stroke="${c}" stroke-opacity=".5" stroke-width="3"/><path d="M290 60 L330 90 V500 L290 480Z" fill="${c}" opacity=".25"/><circle cx="272" cy="280" r="7" fill="${c}"/>` + [[60, 110, 1], [346, 70, .8], [200, 130, 1.3], [160, 220, .8], [240, 230, .7], [50, 260, .7], [366, 230, 1], [200, 330, 1.1], [70, 400, 1.1], [150, 420, .6], [356, 410, .9]].map(p => `<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><path d="M-34 0 Q0 -28 34 0 Q0 24 -34 0Z" fill="#e6edf2"/><circle r="12" fill="${c}"/><circle r="5" fill="#070a10"/></g>`).join(""),
    smoke: tall(190, 230, 1.15) + eyes(190, 232) + `<path d="M232 286 l62 -10 l1 9 l-61 10z" fill="#e6edf2"/><circle cx="297" cy="280" r="7" fill="#ff7a3d"/><g fill="none" stroke="${c}" stroke-linecap="round" opacity=".6"><path d="M300 268 Q340 220 296 180 T320 80 T270 10" stroke-width="16"/><path d="M306 262 Q372 210 340 160 T370 50" stroke-width="9"/><path d="M290 250 Q250 190 262 130 T210 30" stroke-width="7"/></g><g transform="rotate(-8 110 440)"><rect x="70" y="400" width="84" height="74" rx="6" fill="#e6edf2" stroke="${INK}" stroke-width="3"/><rect x="70" y="400" width="84" height="24" fill="#b8432f"/><path d="M84 400 v-18 h9 v18 M102 400 v-26 h9 v26 M120 400 v-14 h9 v14" fill="#fff" stroke="${INK}" stroke-width="2"/></g>`,
    hands: tall(200, 210, 1.05) + eyes(200, 212) + [[20, 420, 30], [380, 400, -34], [60, 150, 64], [346, 150, -62], [200, 516, 0]].map(p => `<g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"><path d="M-18 70 L-22 10 Q-38 -10 -34 -26 Q-24 -24 -16 -8 L-18 -56 Q-12 -66 -6 -56 L-3 -14 L0 -66 Q7 -74 13 -64 L11 -14 L20 -54 Q28 -60 31 -50 L24 -6 L36 -28 Q44 -32 45 -22 L26 24 L20 70Z" fill="#0a0f17" stroke="${c}" stroke-width="3"/></g>`).join("") + `<path d="M0 300 Q200 350 400 280" stroke="#caa56a" stroke-width="10" fill="none" stroke-dasharray="12 3"/>`,
    hood: [[70, 250, .75], [332, 250, .75]].map(p => tall(...p) + `<g transform="translate(${p[0]} ${p[1]}) scale(.7)">${eyes(0, 2, 12, 36)}</g>`).join("") + `<path d="M74 520 Q78 320 138 290 Q120 190 200 118 Q280 190 262 290 Q322 320 326 520Z" fill="#070a10" stroke="${c}" stroke-width="3"/><path d="M152 282 Q144 206 200 158 Q256 206 248 282 Q200 320 152 282Z" fill="#000"/>${eyes(200, 238)}<path d="M172 274 Q200 296 230 270" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M160 430 Q200 404 240 430 L236 448 Q200 466 164 448Z" fill="#1a2230" stroke="${c}" stroke-width="2"/><circle cx="200" cy="424" r="9" fill="${c}"/><circle cx="200" cy="424" r="24" fill="${c}" opacity=".2"/>`,
    lantern: `<path d="M40 520 V210 L200 110 L360 210 V520Z" fill="#070a10" stroke="${c}" stroke-opacity=".5" stroke-width="3"/><path d="M146 520 V280 Q200 226 254 280 V520Z" fill="${c}" opacity=".3"/><g transform="translate(200 330) scale(.66)"><path d="M-62 290 Q-40 130 -44 92 Q-16 84 -16 62 Q-40 34 -30 -12 Q0 -46 32 -12 Q62 60 48 150 Q60 220 70 290Z" fill="#070a10"/></g>` + [[90, 150, 1], [312, 150, 1], [60, 290, .8], [342, 290, .8]].map(p => `<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><circle r="52" fill="${c}" opacity=".16"/><path d="M0 -70 V-34" stroke="${c}" stroke-width="2"/><path d="M-26 -30 Q-40 0 -26 30 H26 Q40 0 26 -30Z" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M-32 -12 H32 M-34 2 H34 M-32 16 H32" stroke="${INK}" opacity=".35" stroke-width="2"/><path d="M0 30 v18" stroke="${c}" stroke-width="4"/></g>`).join(""),
    backs: `<path d="M0 440 Q200 400 400 440 V520 H0Z" fill="#0a0f17"/>` + [[110, 220, .62, .9], [230, 190, .5, .7], [320, 170, .4, .5]].map(p => person(...p) + `<rect x="${p[0] - 38 * p[2]}" y="${p[1] + 96 * p[2]}" width="${76 * p[2]}" height="${100 * p[2]}" rx="${12 * p[2]}" fill="#101826" stroke="${c}" stroke-opacity=".6" stroke-width="2" opacity="${p[3]}"/>`).join("") + `<path d="M0 480 Q90 420 150 466 T240 474" stroke="#caa56a" stroke-width="7" fill="none" stroke-dasharray="11 3"/><path d="M240 474 l16 -8 M240 474 l18 2 M240 474 l14 11" stroke="#caa56a" stroke-width="3"/>`,
    door: `<path d="M96 60 H304 V520 H96Z" fill="#101826" stroke="${c}" stroke-width="4"/><path d="M96 60 h208 v42 h-208z" fill="${c}" opacity=".5"/><path d="M116 122 h168 v380 h-168z" fill="${c}" opacity=".16"/><path d="M200 122 v380 M116 250 h168 M116 376 h168" stroke="${c}" stroke-opacity=".5" stroke-width="3"/><g>${person(168, 250, .5)}${person(236, 262, .46)}</g><path d="M180 196 q20 -22 40 0 l8 10 l-14 8 l-8 -10 h-12 l-8 10 l-14 -8z" fill="${c}"/>`,
    coins: tall(200, 210, 1.1) + eyes(200, 212) + `<g fill="none" stroke="${c}" stroke-width="3"><path d="M60 330 H340 M200 300 V330 M60 330 L26 410 M60 330 L94 410 M340 330 L306 440 M340 330 L374 440"/></g><path d="M14 410 H106 Q100 444 60 444 Q20 444 14 410Z M294 440 H386 Q380 474 340 474 Q300 474 294 440Z" fill="#101826" stroke="${c}" stroke-width="3"/>` + [[322, 428], [346, 430], [334, 416], [356, 418], [342, 404], [60, 60], [320, 110], [96, 150], [350, 230], [40, 250]].map(p => `<g transform="translate(${p[0]} ${p[1]})"><ellipse rx="17" ry="12" fill="${c}" stroke="${INK}" stroke-width="3"/><ellipse rx="10" ry="6" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".6"/></g>`).join("") + person(60, 350, .2),
    lenses: tall(200, 220, 1.1) + eyes(200, 222) + [[62, 120, 1], [336, 90, .9], [350, 260, 1.1], [44, 300, .85], [200, 60, .7], [110, 420, 1], [306, 420, .8]].map(p => `<g transform="translate(${p[0]} ${p[1]}) scale(${p[2]})"><rect x="-44" y="-30" width="88" height="62" rx="8" fill="#101826" stroke="${c}" stroke-width="3"/><path d="M-18 -30 l7 -12 h22 l7 12z" fill="#101826" stroke="${c}" stroke-width="3"/><circle r="21" cy="2" fill="#070a10" stroke="${c}" stroke-width="3"/><circle r="11" cy="2" fill="${c}" opacity=".55"/><circle r="4" cx="-5" cy="-4" fill="#fff"/><circle r="4" cx="33" cy="-20" fill="#ff5a4d"/></g>`).join(""),
    weight: `<path d="M70 60 L200 20 L338 72 L366 190 L300 270 H110 L40 180Z" fill="#101826" stroke="${c}" stroke-width="4"/><path d="M70 60 L160 130 L200 20 M160 130 L110 270 M160 130 L270 150 L338 72 M270 150 L300 270" stroke="${c}" stroke-opacity=".5" stroke-width="2" fill="none"/>${eyes(206, 190, 20, 60)}<path d="M120 520 Q110 400 150 350 Q150 290 200 276 Q250 290 250 350 Q290 400 280 520Z" fill="#070a10" stroke="${c}" stroke-opacity=".4" stroke-width="2"/><path d="M134 372 Q80 330 108 268 M266 372 Q320 330 292 268" stroke="#070a10" stroke-width="26" fill="none" stroke-linecap="round"/>`,
    storm: `<g fill="none" stroke="${c}" stroke-linecap="round">${[150, 118, 88, 60, 34].map((r, i) => `<path d="M${200 - r} 250 A${r} ${r * 1.2} 0 1 1 ${200 + r * .7} ${250 + r * .85}" stroke-width="${14 - i * 2}" opacity="${.18 + i * .13}" transform="rotate(${i * 47} 200 250)"/>`).join("")}</g>${eyes(200, 246, 22, 66)}<g stroke="#e6edf2" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M10 120 h70 M300 90 h90 M20 430 h110 M270 450 h110 M0 280 h40 M350 300 h50"/></g>`,
  };
  if (kind === "self") return hero("firm").replace("<svg ", '<svg class="shade" ').replace(/id="(\w+)"/g, 'id="z$1"').replace(/url\(#(\w+)\)/g, "url(#z$1)");
  return `<svg viewBox="0 0 400 520" aria-hidden="true">${A[kind] || (typeof FOE3 === "object" && FOE3[kind] ? FOE3[kind](c) : "")}</svg>`;
}

function diagram(d, c) {
  const at = Object.fromEntries(d.n.map(n => [n[0], n])), w = n => Math.max(86, n[1].length * 7.4 + 26);
  const both = (a, b) => d.e.some(e => e[0] === b && e[1] === a);
  let s = "";
  d.e.forEach(([a, b, label], i) => {
    const A = at[a], B = at[b], dir = Math.sign(B[2] - A[2]), off = both(a, b) ? -13 * dir : 0;
    const x1 = A[2] + dir * w(A) / 2, x2 = B[2] - dir * (w(B) / 2 + 7), y1 = A[3] + off, y2 = B[3] + off;
    s += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#8ea3b5" stroke-width="1.6" marker-end="url(#arr)"/>`;
    s += `<circle class="pulse" r="4" fill="${c}"><animateMotion dur="2.4s" begin="-${i * .7}s" repeatCount="indefinite" path="M${x1} ${y1} L${x2} ${y2}"/></circle>`;
    if (label) s += `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + (off > 0 ? 19 : -9)}" text-anchor="middle" class="dl">${label}</text>`;
  });
  d.n.forEach(n => { const ww = w(n); s += `<g class="dn ${n[4]}"><rect x="${n[2] - ww / 2}" y="${n[3] - 17}" width="${ww}" height="34" rx="${n[4] === "node" ? 17 : 4}"/><text x="${n[2]}" y="${n[3] + 5}" text-anchor="middle">${n[1]}</text></g>`; });
  return `<svg class="diagram" viewBox="0 0 600 124" role="img" aria-label="Diagram: ${d.n.map(n => n[1]).join(", ")}"><defs><marker id="arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#8ea3b5"/></marker></defs>${s}</svg>`;
}

const MINI = `<g class="mini"><path d="M-5 0 L-3 -9 L3 -9 L6 0" fill="none" stroke="#0c1017" stroke-width="3.4" stroke-linecap="round"/><path d="M-5 -21 h10 l1 13 h-12z" fill="#38566b" stroke="#0c1017"/><rect x="-10" y="-21" width="5.5" height="12" rx="2" fill="#e3b04b" stroke="#0c1017"/><circle cy="-26" r="5" fill="#f3cfb6" stroke="#0c1017"/><path d="M-6 -26 Q-5 -33 1 -32 Q7 -31 5 -26 Q0 -29 -6 -26Z" fill="#3a2a23"/><path d="M-5 -21 h10 M-4 -20 l-9 3" stroke="#d4503a" stroke-width="3" stroke-linecap="round"/><path d="M5 -17 L12 -22" stroke="#38566b" stroke-width="3" stroke-linecap="round"/><path d="M12 -30 L12 -6" stroke="#caa56a" stroke-width="1.8"/></g>`;
