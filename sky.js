/* The sky and the far mountains, on one canvas, and the single loop that moves everything in the game.
   Sky.to(height 0..1, mountain), Sky.gust(), Sky.near(canvas) for snow in front of people. Wind is shared with life.js. */
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const Sky = (() => {
  const cv = document.getElementById("sky"), g = cv.getContext("2d", { alpha: false });
  // each mountain: [top, middle, horizon, night 0..1, storm 0..1] from its foot to its summit
  const PAL = [
    [["#080e1e", "#1a2a48", "#3a5a7a", 1, .05], ["#15233b", "#3b5572", "#86a1b4", .35, .25], ["#33415c", "#8793a6", "#c9d0d6", 0, .6], ["#22335c", "#b9737a", "#f6c48a", 0, 0]],
    [["#120c1b", "#33263f", "#694d60", .95, .1], ["#1d1a2a", "#4a4458", "#8b7f8d", .5, .35], ["#0c111d", "#26344a", "#566b80", .75, .85], ["#1f3350", "#7c8fa6", "#ffd9a0", 0, .05]],
    [["#2a2036", "#8a4f55", "#e9a878", .3, 0], ["#1f3550", "#5d86a3", "#cfdde4", 0, .15], ["#0f1526", "#2f3d5c", "#6a7a94", .85, .6], ["#3a3560", "#d0787a", "#ffd79a", .05, 0]],
    [["#1b2433", "#46566a", "#8f9ba6", .15, .1], ["#20384f", "#5f8199", "#b9cbd4", 0, .25], ["#5a6876", "#96a3ad", "#ccd3d7", 0, .95], ["#060a18", "#14213f", "#34507a", 1, .1], ["#0b0f19", "#222c3d", "#4c5a6b", .5, 1], ["#27335f", "#c97a72", "#ffd596", 0, 0]],
  ];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), lerp = (a, b, t) => a + (b - a) * t;
  const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const STOPS = PAL.map((m) => m.map((s) => [hex(s[0]), hex(s[1]), hex(s[2]), s[3], s[4]]));
  let W = 0, H = 0, h = 0, want = 0, range = 0, layers = [], flakes = [], gust = 0, push = 0, px = 0, py = 0, tx = 0, ty = 0, wind = .4, near = null, ng = null, nf = [], quality = 2, rim = "", shoot = null;
  const at = (x) => { const P = STOPS[range], q = Math.min(.9999, Math.max(0, x)) * (P.length - 1), i = Math.floor(q), f = q - i, a = P[i], b = P[i + 1]; return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f), lerp(a[3], b[3], f), lerp(a[4], b[4], f)]; };
  const rnd = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  /* A ridge: peaks and saddles, with lit snow on one side. Wider than the window, so that it can slide. */
  const PAD = 110;
  function ridge(seed, amp, gap, snow) {
    const r = rnd(seed), pts = [], body = new Path2D(), lit = new Path2D(), shade = new Path2D(); let x = -PAD - gap;
    while (x < W + PAD + gap) { const top = -amp * (.45 + r() * .55), low = -amp * r() * .22, w = gap * (.6 + r() * .8); pts.push([x, low], [x + w * .22, lerp(low, top, .5 + r() * .12)], [x + w * .3, lerp(low, top, .48 + r() * .1)], [x + w * (.47 + r() * .1), top, 1], [x + w * .7, top * (.42 + r() * .16)], [x + w * .78, top * (.4 + r() * .16)]); x += w; }
    body.moveTo(-PAD * 3, 2000); pts.forEach((p) => body.lineTo(p[0], p[1])); body.lineTo(W + PAD * 3, 2000); body.closePath();
    pts.forEach((p, i) => {
      if (!p[2] || !pts[i + 2]) return; const [x0, y0] = p, a = pts[i - 1], b = pts[i + 1], c = pts[i + 2], d = -y0 * snow;
      lit.moveTo(x0, y0); lit.lineTo(a[0], a[1]); lit.lineTo(a[0] + (x0 - a[0]) * .35, a[1] + d * .12); lit.lineTo(a[0] + (x0 - a[0]) * .55, a[1] - d * .1); lit.lineTo(x0 - gap * .04, y0 + d * .95); lit.lineTo(x0 + gap * .02, y0 + d * .5); lit.closePath();
      shade.moveTo(x0, y0); shade.lineTo(b[0], b[1]); shade.lineTo(c[0], c[1]); shade.lineTo(c[0] - gap * .02, c[1] + d * 1.1); shade.lineTo(x0 + gap * .1, y0 + d * 1.7); shade.lineTo(x0 + gap * .02, y0 + d * .5); shade.closePath();
    });
    return { body, lit, shade };
  }
  function build() {
    const s = 31 + range * 977, w = Math.max(W, 1000);
    layers = [[.60, .24, .20, .10, .22], [.69, .27, .27, .2, .3], [.79, .28, .36, .36, .34], [.9, .27, .5, .6, .3], [1.04, .24, .72, 1, .26]].map(([y, a, gap, z, sn], i) => ({ y, z, i, ...ridge(s + i * 131, H * a, w * gap, sn) }));
  }
  const soft = (w, hh, fn) => { const c = document.createElement("canvas"); c.width = w; c.height = hh; fn(c.getContext("2d")); return c; };
  const dot = soft(32, 32, (c) => { const r = c.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.35, "rgba(255,255,255,.75)"); r.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = r; c.fillRect(0, 0, 32, 32); });
  const cloud = [1, 2, 3].map((n) => soft(512, 150, (c) => { const r = rnd(n * 991); for (let i = 0; i < 46; i++) { const x = 70 + r() * 372, d = 1 - Math.abs(x - 256) / 256, R = 18 + r() * 46 * (d + .3), y = 92 - r() * 34 * d, q = c.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, "rgba(255,255,255,.2)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(x - R, y - R, R * 2, R * 2); } }));
  const AW = 96, AH = 40, aur = soft(AW, AH, () => {}), ag = aur.getContext("2d"), ad = ag.createImageData(AW, AH); let an = 0;
  function aurora(t) {
    const d = ad.data;
    for (let x = 0; x < AW; x++) {
      const u = x / AW, foot = .62 + .16 * Math.sin(u * 5 + t * .13) + .07 * Math.sin(u * 13 - t * .21), ray = .45 + .3 * Math.sin(u * 37 + t * .5 + 3 * Math.sin(u * 4 + t * .1)) + .25 * Math.sin(u * 83 - t * .7), side = Math.sin(Math.PI * u);
      for (let y = 0; y < AH; y++) { const v = y / AH, k = v > foot ? Math.max(0, 1 - (v - foot) * 16) : Math.max(0, 1 - (foot - v) * 1.9), a = k * k * ray * side, i = (y * AW + x) * 4, up = Math.min(1, Math.max(0, (foot - v) * 2.2)); d[i] = 70 + 110 * up; d[i + 1] = 235 - 140 * up; d[i + 2] = 170 + 60 * up; d[i + 3] = 255 * Math.max(0, a); }
    }
    ag.putImageData(ad, 0, 0);
  }
  const STAR = Array.from({ length: 170 }, (_, i) => [(i * 7919 % 1000) / 1000, (i * 6101 % 997) / 997 * .62, i % 11 ? (i % 4 ? 1 : 1.5) : 2.3, i * 1.7]);

  function paint(t, dt) {
    const [a, b, c, night, storm] = at(h), sx = px * 44, sy = py * 20, rise = h * H * .16, T = t / 1000;
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, rgb(a)); bg.addColorStop(.5, rgb(b)); bg.addColorStop(.86, rgb(c)); g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, W, H);
    if (night > .02) {
      g.fillStyle = "#fff"; for (const [x, y, r, p] of STAR) { g.globalAlpha = night * (.45 + .45 * Math.sin(T * (1 + r * .4) + p)); if (g.globalAlpha > .03) g.fillRect(x * W - sx * .1, y * H - sy * .1, r, r); }
      if (night > .55 && quality) { if (!still && (an++ % 3 === 0)) aurora(T); else if (an < 2) aurora(40); g.globalAlpha = (night - .55) * 1.25 * (1 - storm); g.drawImage(aur, -W * .08 - sx * .2, -H * .04, W * 1.16, H * .62); }
      g.globalAlpha = night; const mx = W * .77 - sx * .15, my = H * .17 - sy * .15, m = g.createRadialGradient(mx, my, 0, mx, my, 150); m.addColorStop(0, "rgba(226,238,250,.34)"); m.addColorStop(1, "rgba(200,220,245,0)"); g.fillStyle = m; g.fillRect(mx - 150, my - 150, 300, 300); g.fillStyle = "#e9f0f7"; g.beginPath(); g.arc(mx, my, 23, 0, 7); g.fill(); g.fillStyle = "rgba(150,172,200,.4)"; g.beginPath(); g.arc(mx - 6, my - 4, 5, 0, 7); g.closePath(); g.moveTo(mx + 13, my + 6); g.arc(mx + 7, my + 6, 6, 0, 7); g.closePath(); g.moveTo(mx + 8, my - 11); g.arc(mx + 5, my - 11, 3, 0, 7); g.fill();
      if (shoot) { const q = (t - shoot[2]) / 700; if (q > 1) shoot = null; else { g.globalAlpha = night * Math.sin(q * Math.PI); g.strokeStyle = "#fff"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(shoot[0] + q * 260, shoot[1] + q * 90); g.lineTo(shoot[0] + q * 260 - 70, shoot[1] + q * 90 - 24); g.stroke(); } } else if (Math.random() < .0011 * dt) shoot = [Math.random() * W * .7, Math.random() * H * .25, t];
    }
    const sun = Math.max(0, (h - .78) / .22) * (1 - night), sX = W * .7 - sx * .2, sY = H * (.72 - .12 * sun) + rise * .4 - sy * .2;
    if (sun > 0) {
      g.globalAlpha = 1; const s = g.createRadialGradient(sX, sY, 0, sX, sY, H * .75); s.addColorStop(0, `rgba(255,243,208,${.95 * sun})`); s.addColorStop(.07, `rgba(255,226,160,${.75 * sun})`); s.addColorStop(.3, `rgba(255,190,120,${.3 * sun})`); s.addColorStop(1, "rgba(255,170,110,0)"); g.fillStyle = s; g.fillRect(0, 0, W, H);
      g.save(); g.translate(sX, sY); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 9; i++) { const w = Math.PI * (1.05 + i * .11 + .02 * Math.sin(T * .3 + i)), k = .025 + .02 * Math.sin(T * .5 + i * 2), q = g.createLinearGradient(0, 0, Math.cos(w) * H, Math.sin(w) * H); q.addColorStop(0, `rgba(255,220,160,${k * 2 * sun})`); q.addColorStop(1, "rgba(255,220,160,0)"); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(w - .035) * H * 1.3, Math.sin(w - .035) * H * 1.3); g.lineTo(Math.cos(w + .035) * H * 1.3, Math.sin(w + .035) * H * 1.3); g.fill(); } g.restore();
    }
    const day = 1 - night * .78, fog = .16 + storm * .5;
    for (let i = 0; i < 4; i++) { const w = W * (.55 + i * .16), x = ((i * 397 + T * (5 + i * 3) * (1 + wind)) % (W + w * 1.2)) - w, y = H * (.1 + i * .1) - sy * .3; g.globalAlpha = (.2 + storm * .4) * day; g.drawImage(cloud[i % 3], x - sx * .25, y, w, H * .2); }
    const snow = mix(c, [255, 255, 255], .55), deep = mix(a, [6, 9, 16], .35);
    for (const L of layers) {
      const z = L.z, base = mix(mix(b, c, .5), deep, .18 + z * .8), y = H * L.y + rise * (.35 + z) - sy * z, x = -sx * z + (still ? 0 : Math.sin(T * .05 + L.i) * 5 * z);
      g.save(); g.translate(x, y); g.globalAlpha = 1; const q = g.createLinearGradient(0, -H * .28, 0, H * .14); q.addColorStop(0, rgb(base)); q.addColorStop(1, rgb(mix(base, c, .42 * (1 - z * .7)))); g.fillStyle = q; g.fill(L.body);
      g.fillStyle = rgb(mix(snow, base, .18 + z * .42 + night * .2)); g.globalAlpha = .82 - z * .4; g.fill(L.lit); g.fillStyle = rgb(mix(snow, deep, .52 + z * .2)); g.globalAlpha = .5 - z * .22; g.fill(L.shade); g.restore();
      if (L.i < 4) { const w = W * 1.7, k = ((T * (7 + L.i * 6) * (.6 + wind) + L.i * 700) % (w * .5)); g.globalAlpha = Math.min(.85, fog * (1.15 - z * .3)) * (.35 + .65 * day); for (let n = 0; n < 2; n++) g.drawImage(cloud[(L.i + n) % 3], k - w * .5 * (1 - n) - W * .35 + x, y - H * (.03 + storm * .07), w * .75, H * (.2 + storm * .16)); }
    }
    g.fillStyle = "#f3f7fa"; const many = flakes.length * (.45 + .55 * Math.max(storm, .25)) * (quality ? 1 : .6);
    for (let i = 0; i < many; i++) { const f = flakes[i], fx = ((f.x - sx * f.z * 1.6) % W + W) % W; g.globalAlpha = f.o; if (f.z < .55) g.fillRect(fx, f.y, f.r, f.r); else { const r = f.r * 2.6; if (wind > 1.1) { g.strokeStyle = "#f3f7fa"; g.lineWidth = f.r * .8; g.beginPath(); g.moveTo(fx, f.y); g.lineTo(fx - f.z * wind * 7, f.y - f.z * 4.500); g.stroke(); } else g.drawImage(dot, fx - r / 2, f.y - r / 2, r, r); } }
    g.globalAlpha = 1;
    if (push > .01) { g.fillStyle = `rgba(240,246,250,${push * .16})`; g.fillRect(0, 0, W, H); }
    const l = rgb(mix(mix(c, [255, 255, 255], .45), [255, 214, 150], sun * .6)); if (l !== rim) { rim = l; if (an % 12 === 0 || still || !document.documentElement.style.getPropertyValue("--rim")) document.documentElement.style.setProperty("--rim", l); } if (night < .55) an++;
    if (near && near.isConnected) front(dt, storm); else near = null;
  }
  /* Snow between you and the people on the stage */
  function front(dt, storm) {
    const w = near.width, hh = near.height; ng.clearRect(0, 0, w, hh); const n = 5 + storm * 13;
    for (let i = 0; i < n; i++) { const f = nf[i]; f.x += (f.v * 1.1 + wind * 4.4 * f.v) * dt; f.y += f.v * 2.2 * dt; if (f.y > hh + 20) { f.y = -20; f.x = Math.random() * w * 1.1 - w * .2; } if (f.x > w + 20) f.x = -20; ng.globalAlpha = f.o * (f.y > hh * .6 ? .35 : 1); ng.drawImage(dot, f.x, f.y, f.r, f.r); }
  }
  function size() {
    W = cv.width = innerWidth; H = cv.height = innerHeight; build();
    flakes = Array.from({ length: Math.min(230, W / 6) }, (_, i) => { const z = (i * 37 % 100) / 100; return { x: Math.random() * W, y: Math.random() * H, z, r: .9 + z * 2.5, v: .35 + z * 1.6, o: .25 + z * .55 }; }); paint(performance.now(), 0);
  }
  addEventListener("resize", size);
  if (!still) addEventListener("pointermove", (e) => { tx = e.clientX / W - .5; ty = e.clientY / H - .5; }, { passive: true });

  /* ---------- the loop ---------- */
  const jobs = new Set(); let last = 0, slow = 16, since = 0, odd = 0, cost = 0;
  function frame(t) {
    requestAnimationFrame(frame); if (document.hidden) { last = t; return; }
    const ms = Math.min(80, t - last); last = t; slow += (ms - slow) * .03; odd ^= 1;
    if (slow < 25 || !quality) since = t; else if (t - since > 2500) { quality--; slow = 20; since = t; }                    // a slower computer gets less snow, not a slower game
    const dt = ms / 16, t0 = performance.now(), [, , , , storm] = at(h);
    h += (want - h) * Math.min(1, .03 * dt); px += (tx - px) * .05 * dt; py += (ty - py) * .05 * dt; gust *= Math.pow(.975, dt); push *= Math.pow(.93, dt);
    wind = .22 + storm * 1.05 + .2 * Math.sin(t * .00041) + .13 * Math.sin(t * .0013 + 1) + gust;
    for (const f of flakes) { f.x += (f.v * .4 + wind * (.4 + f.z * 2.6)) * dt; f.y += f.v * dt; if (f.y > H) { f.y = -5; f.x = Math.random() * W; } if (f.x > W) f.x -= W; }
    if (quality === 2 || odd) paint(t, dt * (quality === 2 ? 1 : 2));
    if (quality === 2 || !odd) for (const j of jobs) if (j(t, wind, ms) === false) jobs.delete(j);
    cost += (performance.now() - t0 - cost) * .05;
  }
  return {
    to(x, r = range, now = false) { want = x; if (r !== range) { range = r; h = x; build(); } if (now || still) { h = x; paint(performance.now(), 0); } },
    gust(k = 1) { if (!still) { gust = Math.min(2.2, gust + k); push = Math.min(1, push + k * .5); } },
    near(c) { if (still) return; near = c; ng = c.getContext("2d"); c.width = innerWidth / 2; c.height = innerHeight / 2; nf = Array.from({ length: 18 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: 5 + Math.random() * 11, v: .7 + Math.random() * .9, o: .16 + Math.random() * .3 })); },
    add(fn) { if (!still) jobs.add(fn); return () => jobs.delete(fn); },
    start() { size(); if (!still) requestAnimationFrame(frame); },
    get stats() { return { cost: +cost.toFixed(2), frame: +slow.toFixed(1), quality }; }, get wind() { return wind; },
  };
})();
