/* Third mountain, the Twin Spire: struggles, map and route. Original drawings, made in code. Needs INK from art.js. */
const FOE3 = (() => {
  const DARK = "#070a10", ROCK = "#101826", PALE = "#dfe6ec";
  const p = (d, fill = "none", stroke = INK, w = 3, more = "") => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${more}/>`;
  const f = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
  const at = (x, y, s, inner, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`;
  const line = (d, c, w) => p(d, "none", c, w + 4, 'stroke-opacity=".45"') + p(d, "none", DARK, w);       // a limb: dark with a thin glow
  const snow = (c, list) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PALE}" opacity=".7"/>`).join("");
  const rope = (d, c, w) => p(d, "none", c, w + 6) + p(d, "none", ROCK, w) + p(d, "none", c, w, 'stroke-dasharray="3 13" opacity=".55" style="stroke-linecap:butt"');
  const small = (c) => line("M-9 0 L-5 -26 M9 0 L5 -26 M0 -28 V-50 M0 -48 L-15 -30 M0 -48 L15 -30", c, 8) + `<circle cy="-64" r="10" fill="${DARK}" stroke="${c}" stroke-opacity=".5" stroke-width="2"/>`;
  const mv = (a, inner) => `<g data-a="${a}">${inner}</g>`;
  return {
    map: (c) => {
      const half = (d, inner) => p(d, PALE, INK, 4) + inner;
      return mv("rot 1.4 5 0 200 480;x 3 5", at(-16, 14, 1, half("M52 96 L196 74 L182 116 L204 152 L184 196 L208 238 L186 282 L206 326 L188 370 L200 412 L64 436 Z", p("M84 360 L126 236 L146 270 L176 176", "none", "#6d7c8b", 4) + p("M78 392 Q120 372 184 388 M76 140 Q110 126 172 132 M80 166 Q116 154 180 160", "none", "#a9b5c0", 3) + p("M92 404 Q128 340 112 310 T160 250", "none", c, 5, 'stroke-dasharray="3 11"')) + at(158, 372, .95, small(c)), -5))
        + mv("rot -1.4 5 0 200 480;x -3 5", at(16, 10, 1, half("M222 74 L354 92 L342 432 L226 412 L214 370 L232 326 L212 282 L234 238 L210 196 L230 152 L208 116 Z", p("M236 176 L262 250 L282 206 L324 356", "none", "#6d7c8b", 4) + p("M236 392 Q290 372 332 396 M250 130 Q300 122 338 138 M252 156 Q300 148 336 164", "none", "#a9b5c0", 3) + p("M250 262 Q290 290 272 330 T320 390", "none", c, 5, 'stroke-dasharray="3 11"')) + at(262, 378, .95, small(c)), 6))
        + p("M172 352 q16 18 24 8 M240 350 q-14 20 -24 10", "none", c, 4) + `<path d="M60 474 h280" stroke="${c}" stroke-width="3" opacity=".4"/>`;
    },
    masks: (c) => {
      const one = (r) => p("M-104 330 Q-104 170 -58 140 Q-84 20 0 10 Q84 20 58 140 Q104 170 104 330Z", DARK, c, 3, 'stroke-opacity=".5"')
        + at(0, 0, 1, p("M-56 22 Q0 -8 56 22 Q66 96 0 148 Q-66 96 -56 22Z", PALE, INK, 4) + p("M-42 46 Q-25 30 -9 48 Q-25 66 -42 46Z M42 46 Q25 30 9 48 Q25 66 42 46Z", DARK, INK, 2.5) + p("M-38 45 H-13 M38 45 H13", "none", c, 4) + `<circle cx="-25" cy="50" r="4.500" fill="${c}"/><circle cx="25" cy="50" r="4.500" fill="${c}"/>` + p("M-36 62 Q-25 70 -14 62 M36 62 Q25 70 14 62", "none", "#8a98a6", 3) + p("M-34 88 Q0 102 34 88 Q24 128 0 130 Q-24 128 -34 88Z", c, INK, 3) + p("M-30 95 Q0 110 30 95", "none", INK, 2.4), r) + p("M-56 30 L-74 40 M56 30 L74 40", "none", c, 3);
      return mv("rot 2.4 4.6 0 118 480;hop 4 2.3", at(118, 190, 1.08, one(-7))) + mv("rot -2.2 5.2 1 284 480;hop 4 2.6 1", at(284, 150, 1.16, one(6)));
    },
    race: (c) => {
      const climber = (m) => line(`M0 60 L${-20 * m} 102 L${-8 * m} 146 M0 60 L${24 * m} 92 L${18 * m} 128 M0 0 L${-26 * m} -30 L${-18 * m} -66 M0 0 L${26 * m} 22 L${34 * m} -10`, c, 17) + p("M-24 -10 Q0 -22 24 -10 L20 64 H-20Z", DARK, c, 2.5, 'stroke-opacity=".5"') + p("M-17 -2 h34 v44 h-34z", ROCK, c, 2.5) + `<circle cy="-34" r="19" fill="${DARK}" stroke="${c}" stroke-opacity=".5" stroke-width="2.500"/>`;
      // a shadow: one flat shape, its long arm round the ankle of the climber above
      const shade = (x, arm, hand, o) => `<g opacity="${o}">${f(`M${x - 62} 530 Q${x - 66} 420 ${x - 46} 400 Q${x - 16} 392 ${x - 13} 382 Q${x - 34} 362 ${x - 28} 334 Q${x} 304 ${x + 28} 334 Q${x + 34} 362 ${x + 13} 382 Q${x + 16} 392 ${x + 46} 400 Q${x + 66} 420 ${x + 62} 530Z`, c)}${p(arm, "none", c, 22)}${p(hand, "none", c, 8)}</g>`;
      return p("M-8 530 V90 L60 50 L120 84 L200 40 L290 80 L350 46 L408 80 V530Z", ROCK, c, 3, 'stroke-opacity=".5"') + p("M60 50 L84 190 L40 300 M200 40 L188 200 L214 330 M350 46 L330 180 L372 300", "none", c, 2, 'opacity=".35"')
        + shade(92, "M136 416 Q172 376 140 328", "M140 328 L142 300 M136 328 L126 302 M144 330 L158 308", ".34") + shade(308, "M264 416 Q228 380 262 338", "M262 338 L258 310 M266 338 L276 312 M258 340 L244 318", ".5")
        + mv("y 11 2.4;rot 2 2.4 0 112 168", at(112, 168, 1, climber(1))) + mv("y 11 2.4 3.14;rot 2 2.4 2 290 182", at(290, 182, 1, climber(-1)));
    },
    knot: (c) => {
      // a trefoil, drawn in short pieces from back to front so that it really goes over and under; cut open at the bottom
      const q = (t) => [200 + 56 * (Math.sin(t) + 2 * Math.sin(2 * t)), 222 - 56 * (Math.cos(t) - 2 * Math.cos(2 * t))], n = 132, a = Math.PI + .34, b = 3 * Math.PI - .34, d = (b - a) / n, xy = (v) => v.map((k) => k.toFixed(1)).join(" ");
      const bit = (i) => { const t = a + i * d, A = q(t - d * .35), B = q(t + d / 2), C = q(t + d * 1.35), k = Math.hypot(C[0] - A[0], C[1] - A[1]), nx = (A[1] - C[1]) / k, ny = (C[0] - A[0]) / k, s = `M${xy(A)} Q${xy(B)} ${xy(C)}`, cut = 'style="stroke-linecap:butt"';
        return { z: Math.sin(3 * (t + d / 2)), s: p(s, "none", c, 42, cut) + p(s, "none", ROCK, 36, cut) + (i % 2 ? p(`M${xy([B[0] + nx * 16 - ny * 6, B[1] + ny * 16 + nx * 6])} L${xy([B[0] - nx * 16 + ny * 6, B[1] - ny * 16 - nx * 6])}`, "none", c, 2.4, 'opacity=".5"') : "") }; };
      const L = q(a), R = q(b);
      const hairs = (x, y, m) => [[-15, 22, 26], [-9, 34, 50], [-2, 14, 78], [5, 40, 34], [11, 10, 58], [16, 24, 40]].map(([o, dx, dy]) => p(`M${(x - m * 2).toFixed(1)} ${(y + o).toFixed(1)} q${m * dx * .7} ${o * .5} ${m * dx * .8} ${dy}`, "none", c, 4)).join("");
      return `<g data-a="sc .025 4.5 0 200 260;rot 1.2 6 0 200 260">` + Array.from({ length: n }, (_, i) => bit(i)).sort((u, v) => u.z - v.z).map((u) => u.s).join("") + hairs(Math.min(L[0], R[0]), L[1], 1) + hairs(Math.max(L[0], R[0]), L[1], -1)
        + p(`M${xy([Math.min(L[0], R[0]) - 6, L[1] - 8])} Q200 ${(L[1] + 8).toFixed(1)} ${xy([Math.max(L[0], R[0]) + 6, L[1] - 8])}`, "none", c, 8) + p(`M${xy([Math.min(L[0], R[0]) - 6, L[1] - 8])} Q200 ${(L[1] + 8).toFixed(1)} ${xy([Math.max(L[0], R[0]) + 6, L[1] - 8])}`, "none", ROCK, 3) + p("M176 474 l-5 12 M202 482 v13 M226 474 l6 12", "none", c, 3, 'opacity=".6"') + "</g>";
    },
    blame: (c) => {
      const man = `${p("M-8 300 Q-10 150 -14 120 Q-70 92 -62 40 Q-86 34 -70 18 Q-74 -44 -18 -46 Q34 -42 28 14 Q24 52 14 74 Q74 96 78 300Z", DARK, c, 3, 'stroke-opacity=".5"')}${f("M-66 6 Q-52 -4 -38 8 Q-52 12 -66 6Z", c)}${p("M-62 38 Q-52 32 -42 38", "none", c, 3.500)}`;
      const arm = (d, tip) => line(d, c, 24) + p(tip, "none", c, 11) + p(tip, "none", DARK, 7);
      return p("M0 478 Q200 440 400 478 V520 H0Z", "#0a0f17", c, 2, 'stroke-opacity=".4"') + at(326, 190, 1, man) + `<g transform="translate(74 190) scale(-1 1)">${man}</g>`
        + mv("rot 2 1.9 0 84 300", arm("M84 304 Q134 306 196 284", "M198 283 L232 272")) + mv("rot 2 2.3 2 316 384", arm("M316 388 Q266 392 204 368", "M202 367 L168 356"))
        + p("M196 96 l-6 -26 M206 96 l8 -26 M200 62 v-18", "none", c, 5, 'opacity=".8"');
    },
    cave: (c) => p("M-8 530 V120 L70 60 L150 90 L230 30 L320 80 L408 50 V530Z", ROCK, c, 3, 'stroke-opacity=".5"') + p("M70 60 L54 180 L20 250 M230 30 L240 96 M320 80 L352 190 L386 260 M150 90 L130 126", "none", c, 2, 'opacity=".4"')
        + p("M44 520 Q30 330 92 220 L128 168 L176 150 L206 118 L262 148 L304 190 L334 270 Q376 380 352 520Z", "#020306", c, 3.5) + p("M140 168 l8 36 l12 -42 M206 122 l10 54 l16 -44 M270 158 l4 34 l14 -22", "#020306", c, 2.5, 'stroke-opacity=".7"')
        + f("M262 148 L274 156 L176 478 L96 470Z", c, 'opacity=".3" data-a="flick .5 6"') + f("M266 150 L271 154 L150 474 L122 472Z", PALE, 'opacity=".55"') + `<ellipse cx="136" cy="474" rx="52" ry="13" fill="${c}" opacity=".5"/>`
        + mv("breathe .02 4 0 140 474", at(140, 474, .95, small(c))) + mv("y 8 6;x 5 8", snow(c, [[236, 246, 2.5], [206, 330, 2], [190, 290, 2.5], [172, 400, 2], [224, 210, 2], [152, 380, 2.5]])) + p("M44 500 Q120 478 200 496 T352 494 V530 H44Z", DARK, c, 2, 'stroke-opacity=".5"') + p("M296 486 l8 -26 l10 26 M322 488 l6 -18 l8 18", DARK, c, 2, 'stroke-opacity=".6"'),
    giveup: (c) => f("M262 470 L240 520 H60 L250 424Z", c, 'opacity=".18"') + p("M244 470 V150 Q304 92 364 150 V470Z", c, INK, 4) + p("M258 466 V160 Q304 112 350 160 V466Z", "#fff1cf", "none", 0, 'opacity=".75" data-a="flick .35 5"') + p("M244 470 V150 L196 176 V494Z", ROCK, c, 3.5) + `<circle cx="206" cy="330" r="6" fill="${c}"/>` 
        + p("M58 470 Q52 380 84 342 Q62 320 70 286 Q84 250 120 262 Q150 276 142 314 Q138 332 128 342 Q158 366 164 410 L196 396 Q212 400 208 420 L176 470Z", DARK, c, 3, 'stroke-opacity=".6"') + p("M116 372 Q150 420 190 412", "none", c, 3, 'stroke-opacity=".6"') + p("M98 310 q10 7 20 1", "none", c, 4) + p("M72 284 Q86 250 120 260 Q142 268 144 296 Q110 270 72 284Z M64 400 Q74 362 92 346 Q90 372 84 392Z", PALE, INK, 2)
        + p("M-4 450 Q50 416 108 440 Q170 462 226 452 T404 470 V524 H-4Z", PALE, INK, 4) + p("M30 474 Q80 452 130 470 M220 486 Q280 470 340 490", "none", "#9fb0bf", 4) + mv("x 14 3;y 10 4", snow(c, [[40, 90, 5], [110, 150, 4], [170, 70, 6], [30, 210, 4], [180, 240, 4], [90, 40, 4], [222, 40, 4], [150, 200, 5], [20, 320, 5], [384, 80, 5], [386, 250, 4]])),
    knife: (c) => mv("wind 2.2 3.1 0 150 -20", rope("M150 -20 L118 540", c, 24)) + p("M74 196 l-22 -6 M72 226 l-26 2 M70 256 l-22 10 M190 120 l22 -8 M188 92 l20 -14", "none", c, 4, 'opacity=".5"')
        + `<g data-a="x 8 2.2">` + p("M158 262 L174 238 L318 262 L314 288 L190 284Z", PALE, INK, 4) + p("M176 262 L312 274", "none", "#93a3b2", 3) + p("M162 260 L174 242 L210 248", "none", "#fff", 3)
        + p("M306 252 L324 250 L320 300 L302 298Z", c, INK, 3) + p("M404 250 L350 246 Q322 238 318 256 Q310 264 316 274 Q308 284 316 293 Q312 304 322 312 Q322 326 342 328 L404 344Z", DARK, c, 3.5) + p("M318 274 Q336 270 350 276 M317 293 Q336 290 350 296 M323 312 Q340 308 352 314 M326 246 Q352 236 366 258", "none", c, 3, 'stroke-opacity=".7"') + p("M378 244 V342", "none", c, 5, 'stroke-opacity=".8"') + "</g>"
        + p("M244 206 q-8 -16 4 -28 M274 212 q-6 -14 4 -26", "none", c, 3.5, 'opacity=".6"'),
    twins: (c) => {
      const peak = p("M196 540 L190 300 L176 210 L154 130 L128 62 L108 104 L92 128 Q84 144 86 160 L78 176 L84 188 L50 232 Q46 244 64 246 L70 250 L58 266 L70 274 L60 284 L72 294 Q62 312 74 324 Q88 334 106 330 L96 372 L40 440 L-20 490 V540Z", ROCK, c, 3.5) + p("M128 62 L108 104 L92 128 L114 122 L122 148 L138 124 L152 142 L154 130Z", PALE, INK, 3)
        + f("M84 196 Q102 184 122 198 Q104 208 84 196Z", c) + p("M84 178 Q104 166 130 182", "none", c, 5) + p("M62 272 Q80 272 90 282", "none", c, 3.5) + p("M100 208 q-5 14 2 24", "none", PALE, 3.5, 'opacity=".8"') + p("M150 190 L140 270 L160 340 L136 430 M106 330 L128 400 L110 490 M176 320 L168 420", "none", c, 2, 'opacity=".4"');
      return `<circle cx="200" cy="150" r="58" fill="${c}" opacity=".12"/><circle cx="200" cy="150" r="30" fill="${c}" opacity=".35"/>` + mv("breathe .01 6 0 200 540", at(0, 34, 1, peak)) + mv("breathe .01 6 3 200 540", `<g transform="translate(400 0) scale(-1 1)">${peak}</g>`) + p("M196 520 Q192 440 200 372 Q208 440 206 520Z", "#020306", "none", 0) + mv("y 12 5;x 6 7", snow(c, [[200, 250, 3], [196, 300, 2.5], [206, 340, 2.5], [30, 120, 4], [372, 60, 4], [24, 330, 3]]));
    },
  };
})();

/* Map picture (viewBox 0 0 900 700) and the 15 camps: 14 is the left summit, 15 the right one */
const MOUNT3 = `
    <path d="M-400 700 L30 612 L128 530 L184 500 L250 380 L288 342 L340 204 L376 116 L398 172 L414 162 L440 268 L474 344 L498 322 L522 232 L552 142 L584 76 L608 134 L624 126 L660 250 L700 326 L742 300 L800 430 L846 462 L900 572 L1300 700Z" fill="#b79d95"/>
    <path d="M584 76 L608 134 L624 126 L660 250 L700 326 L742 300 L800 430 L846 462 L900 572 L1300 700 H600 L664 590 L600 500 L672 420 L606 330 L632 240 L594 180Z" fill="#5d4548"/>
    <path d="M584 76 L594 180 L632 240 L606 330 L672 420 L600 500 L664 590 L600 700 H452 L520 600 L478 520 L556 430 L520 350 L560 250 L552 176Z" fill="#8b6c69"/>
    <path d="M376 116 L398 172 L414 162 L440 268 L474 344 L498 322 L478 420 L430 480 L470 560 L400 700 H330 L392 580 L350 500 L432 400 L392 320 L420 240 L384 190Z" fill="#6d5254"/>
    <path d="M474 344 L498 322 L508 290 L520 350 L490 430 L478 420 L470 380Z" fill="#33262c"/>
    <path d="M376 116 L340 204 L330 232 L352 214 L366 240 L380 206 L384 190 L398 172Z M584 76 L552 142 L536 190 L562 172 L576 206 L594 180 L608 134Z M624 126 L630 190 L644 206 L648 208Z M742 300 L726 350 L752 344 L772 380 L766 354Z M250 380 L226 440 L252 424 L272 440 L288 342Z M128 530 L100 566 L140 558 L176 570 L184 500Z M846 462 L836 510 L866 520 L880 532Z" fill="#f3eae7"/>
    <path d="M290 420 L316 470 L280 520 L300 580 M196 560 L230 600 L200 660 M560 470 L540 520 L576 570 M720 420 L704 480 L750 540 L730 600" stroke="#6d5254" stroke-width="5" fill="none" stroke-linejoin="round" opacity=".6"/>
`;
const PATH3 = [[104, 652], [186, 610], [276, 646], [366, 612], [300, 552], [218, 504], [306, 466], [398, 512], [462, 452], [394, 402], [312, 376], [374, 318], [420, 262], [352, 208], [376, 130]];

/* Despair Ridge: one long saw of a ridge, and a summit that leans over it. 20 camps; the first five are in the valley. */
const MOUNT4 = `
    <path d="M-400 700 V560 L-60 540 L60 470 L120 500 L210 380 L300 450 L420 330 L500 400 L700 250 L760 330 L860 270 L980 420 L1300 520 V700Z" fill="#6c7f92" opacity=".55"/>
    <path d="M-400 700 L60 640 L128 520 L158 540 L196 424 L214 446 L238 372 L262 398 L300 366 L322 392 L352 290 L372 318 L398 246 L424 268 L446 214 L470 250 L500 176 L520 188 L540 118 L556 128 L580 74 L604 120 L616 112 L640 210 L672 250 L690 340 L726 366 L748 470 L802 520 L846 610 L1300 700Z" fill="#5a6b7d"/>
    <path d="M580 74 L604 120 L616 112 L640 210 L672 250 L690 340 L726 366 L748 470 L802 520 L846 610 L1300 700 H520 L600 600 L560 520 L612 430 L570 350 L606 270 L572 200 L590 130Z" fill="#263241"/>
    <path d="M540 118 L556 128 L580 74 L590 130 L572 200 L606 270 L570 350 L612 430 L560 520 L600 600 L520 700 H420 L470 600 L430 530 L490 460 L470 380 L520 300 L500 240 L528 190Z" fill="#3c4b5c"/>
    <path d="M196 424 L214 446 L238 372 L262 398 L300 366 L290 440 L330 500 L280 560 L320 640 L290 700 H150 L190 600 L150 560 L190 500Z" fill="#46566a"/><path d="M352 290 L372 318 L398 246 L410 330 L380 400 L424 480 L390 560 L420 640 L400 700 H340 L360 600 L330 520 L366 430 L340 360Z" fill="#465769"/>
    <path d="M580 74 L552 138 L540 190 L558 176 L570 214 L584 170 L594 190 L590 130Z M540 118 L520 188 L500 240 L522 222 L532 190Z M500 176 L476 244 L462 290 L484 272 L494 300 L504 232Z M446 214 L424 268 L412 312 L432 296 L446 322 L456 262Z M398 246 L374 316 L364 350 L384 338 L396 368 L404 300Z M352 290 L330 366 L322 392 L342 380 L352 408 L364 340Z M238 372 L216 446 L208 480 L228 466 L242 494 L254 424Z M128 520 L98 590 L122 580 L142 604 L158 540Z M616 112 L612 170 L634 208 L640 210Z M690 340 L676 396 L700 386 L724 420 L726 366Z M300 366 L292 420 L308 410 L320 430 L322 392Z" fill="#eef3f6"/>
    <path d="M-400 700 L-60 640 Q120 600 260 626 T560 628 Q760 640 1300 690 V700Z" fill="#8496a5"/><path d="M-60 650 Q120 612 260 634 T540 636" fill="none" stroke="#eef3f6" stroke-width="5" opacity=".7"/>
    <path d="M640 250 L628 330 L660 400 L640 480 M700 400 L690 470 L740 540 L720 610 M450 330 L440 400 L468 450 M250 480 L262 540 L240 590" stroke="#1b2531" stroke-width="5" fill="none" stroke-linejoin="round" opacity=".5"/>
    <g transform="translate(52 628)"><path d="M-17 16 V-4 L0 -18 L17 -4 V16Z" fill="#4b3a35" stroke="#0c1017" stroke-width="2.5"/><path d="M-21 -2 L0 -20 L21 -2" fill="none" stroke="#eef3f6" stroke-width="5"/><path d="M-5 0 h10 v9 h-10z" fill="#ffd07a" class="lamp"/></g>
`;
const PATH4 = [[100, 662], [178, 634], [262, 660], [346, 634], [426, 660], [402, 590], [326, 572], [250, 536], [206, 478], [262, 432], [330, 460], [400, 486], [466, 444], [430, 384], [370, 340], [424, 292], [494, 318], [544, 262], [514, 206], [572, 130]];
