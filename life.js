/* Life: moves the drawings. Portraits carry named parts (class "lv-...") and struggles carry data-a="type amount seconds phase x y".
   Nothing here draws a person; it only breathes, blinks, looks, talks and lets the wind in. */

/* A strip that bends in the wind: a lock of hair, or the end of a scarf. k = [x, y, length, angle, width, taper 0..1, softness, phase] */
function ribbon(k, t = 0, wind = .35, stripe = 0) {
  const [x, y, len, ang, w, taper = 1, soft = 1, ph = 0] = k, n = 8, L = [], R = [], M = []; let px = x, py = y, a = ang;
  for (let i = 0; i <= n; i++) {
    const s = i / n, hw = w / 2 * (taper ? 1 - s * taper * .96 : 1), nx = -Math.sin(a), ny = Math.cos(a);
    L.push([px + nx * hw, py + ny * hw]); R.unshift([px - nx * hw, py - ny * hw]); M.push([px + nx * hw * stripe, py + ny * hw * stripe]);
    const away = Math.sin(ang) > 0 ? -1 : 1, pull = wind * soft * .16 * s * away + Math.sin(t * (2.1 + wind * 1.6) - s * 3.4 + ph) * (.035 + wind * .075) * soft * (.3 + s);
    a += pull; px += Math.cos(a) * len / n; py += Math.sin(a) * len / n;
  }
  const f = (p) => p[0].toFixed(1) + " " + p[1].toFixed(1), curve = (P) => { let d = ""; for (let i = 1; i < P.length - 1; i++) d += `Q${f(P[i])} ${((P[i][0] + P[i + 1][0]) / 2).toFixed(1)} ${((P[i][1] + P[i + 1][1]) / 2).toFixed(1)}`; return d + `L${f(P[P.length - 1])}`; };
  return stripe ? `M${f(M[0])}${curve(M)}` : `M${f(L[0])}${curve(L)}L${f(R[0])}${curve(R)}Z`;
}
const lock = (k, fill, more = "") => `<path class="lv-ribbon" data-k="${k.join(" ")}" d="${ribbon(k)}" fill="${fill}" ${more}/>`;
const band = (k, stroke, w, at) => `<path class="lv-ribbon" data-k="${k.join(" ")}" data-s="${at}" d="${ribbon(k, 0, .35, at)}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="3 6"/>`;

const Life = (() => {
  const people = new Map(), seen = new WeakMap(), TAU = Math.PI * 2, live = document.getElementsByClassName("alive"); let mx = 0, my = 0, beat = 0;
  if (!still) addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  const mind = (who) => { if (!people.has(who)) people.set(who, { ph: Math.random() * 9, blink: performance.now() + 900 + Math.random() * 2600, gx: 0, gy: 0, tx: 0, ty: 0, next: 0, talk: 0 }); return people.get(who); };
  const nums = (s) => s.split(" ").map(Number);
  function read(svg) {
    const q = (s) => [...svg.querySelectorAll(s)], one = (s) => svg.querySelector(s);
    const P = { who: svg.dataset.who, mood: svg.dataset.mood, body: q(".lv-body"), head: one(".lv-head"), face: one(".lv-face"), hair: one(".lv-hair"), back: one(".lv-back"), mouth: one(".lv-mouth"), open: one(".lv-open"), brow: one(".lv-brow"),
      eyes: q(".lv-eye").map((e) => [e, +e.dataset.x]), iris: q(".lv-iris").map((e) => [e, +e.dataset.f]), rib: q(".lv-ribbon").map((e) => [e, nums(e.dataset.k), +e.dataset.s || 0]), tears: q(".lv-tear"),
      fx: q("[data-a]").map((e) => [e, e.dataset.a.split(";").map((a) => { const [type, ...v] = a.trim().split(" "); return [type, ...v.map(Number)]; }), +(e.getAttribute("opacity") ?? 1)]) };
    seen.set(svg, P); return P;
  }
  const set = (e, v) => e && e.setAttribute("transform", v), r2 = (n) => n.toFixed(2);
  function person(P, t, wind) {
    const s = mind(P.who), T = t / 1000, m = P.mood, low = m === "lonely" || m === "tears" || m === "hurt", rate = m === "tears" ? 2.6 : m === "hurt" ? 3.1 : m === "awe" ? 3.4 : 4.4;
    const breath = Math.sin(T * TAU / rate + s.ph), shiver = m === "tears" ? Math.sin(T * 23) * .35 * Math.max(0, Math.sin(T * 1.3)) : 0;
    if (t > s.next) { s.next = t + 1100 + Math.random() * (low ? 4200 : 2900); const k = m === "lost" ? 1.7 : 1; s.tx = (Math.random() - .5) * 8 * k; s.ty = (Math.random() - .4) * 4 * k; }
    const ease = .16; s.gx += (s.tx + mx * 5 - s.gx) * ease; s.gy += (s.ty + my * 3 - s.gy) * ease;
    const turn = s.gx * .42 + mx * 3, nod = s.gy * .3 + (low ? 1.2 : 0), tilt = Math.sin(T * .45 + s.ph) * .55 + (wind - .3) * .5 + turn * .07 + (m === "lost" ? Math.sin(T * .7) * .9 : 0);
    let lid = 1; if (t > s.blink) { const q = (t - s.blink) / (low ? 230 : 165); if (q >= 1) s.blink = t + (Math.random() < .16 ? 190 : 1700 + Math.random() * 3900); else lid = Math.max(.07, Math.abs(1 - 2 * q)); }
    for (const b of P.body) set(b, `translate(0 ${r2(520 - 520 * (1 + breath * .0042))}) scale(1 ${(1 + breath * .0042).toFixed(4)})`);
    set(P.head, `translate(${r2(turn * .25 + shiver)} ${r2(-breath * 1.25 + nod * .5)}) rotate(${r2(tilt)} 200 345)`);
    set(P.face, `translate(${r2(turn)} ${r2(nod)})`); set(P.hair, `translate(${r2(turn * .55)} ${r2(nod * .4)}) skewX(${r2(-wind * .25 + Math.sin(T * 1.7 + s.ph) * wind * .22)})`);
    set(P.back, `translate(${r2(-turn * .8 + 2 * wind)} ${r2(-breath * 1.1)}) rotate(${r2(tilt * .8 + Math.sin(T * 1.2 + s.ph) * wind * .5)} 200 180)`);
    for (const [e, x] of P.eyes) set(e, lid === 1 ? "" : `translate(0 ${r2(234 * (1 - lid))}) scale(1 ${lid.toFixed(3)})`);
    for (const [e, f] of P.iris) set(e, `translate(${r2(s.gx * .62 * f)} ${r2(s.gy * .6)})`);
    const say = s.talk > t ? Math.max(0, Math.sin(T * 17) * .55 + Math.sin(T * 10.3) * .45) : 0; s.say = (s.say || 0) + (say - (s.say || 0)) * .45;
    if (P.open) { P.open.setAttribute("ry", r2(s.say * 6.5)); P.open.style.opacity = s.say > .1 ? 1 : 0; }
    set(P.mouth, s.say > .05 ? `translate(0 ${r2(-s.say * 4)})` : ""); if (P.brow) set(P.brow, `translate(${r2(turn)} ${r2(nod - s.say * 1.6 + (lid < .5 ? 1.5 : 0))})`);
    P.tears.forEach((e, i) => { const q = (T * .19 + i * .47) % 1; e.setAttribute("transform", `translate(${r2(-Math.sin(q * 3) * 3 * (i ? -1 : 1))} ${r2(q * q * 46)})`); e.style.opacity = q < .12 ? q * 8 : q > .85 ? (1 - q) * 6.500 : 1; });
  }
  function fx(list, t, wind) {
    for (const [e, acts, base] of list) {
      let tr = "";
      for (const [type, amp, per, ph = 0, x = 200, y = 260] of acts) {
        const a = t / 1000 / per * TAU + ph, v = Math.sin(a);
        if (type === "rot") tr += `rotate(${r2(v * amp)} ${x} ${y})`; else if (type === "wind") tr += `rotate(${r2(v * amp * (.5 + wind) + amp * wind * .5)} ${x} ${y})`; else if (type === "x") tr += `translate(${r2(v * amp)} 0)`; else if (type === "y") tr += `translate(0 ${r2(v * amp)})`;
        else if (type === "hop") tr += `translate(0 ${r2(-Math.abs(v) * amp)})`; else if (type === "sc") { const k = 1 + v * amp; tr += `translate(${r2(x * (1 - k))} ${r2(y * (1 - k))}) scale(${k.toFixed(4)})`; }
        else if (type === "breathe") { const k = 1 + v * amp; tr += `translate(0 ${r2(y * (1 - k))}) scale(1 ${k.toFixed(4)})`; } else if (type === "spin") tr += `rotate(${r2((t / 1000 / per * 360 * Math.sign(amp) + ph) % 360)} ${x} ${y})`;
        else if (type === "op") e.style.opacity = r2(base * Math.max(0, 1 - amp / 2 + v * amp / 2)); else if (type === "flick") e.style.opacity = r2(base * (1 - amp * (.5 + .3 * Math.sin(a * 3.1) + .2 * Math.sin(a * 7.7))));
        else if (type === "blink") { const q = (t / 1000 + ph) % per, k = q < .2 ? Math.max(.06, Math.abs(1 - q * 10)) : 1; tr += `translate(0 ${r2(y * (1 - k))}) scale(1 ${k.toFixed(3)})`; }
        else if (type === "fall") { const q = (t / 1000 / per + ph) % 1; tr += `translate(${r2(Math.sin(q * 9) * 6)} ${r2(q * amp)})`; e.style.opacity = r2(Math.min(1, q * 6, (1 - q) * 6)); }
        else if (type === "look") tr += `translate(${r2(Math.max(-1, Math.min(1, v * 2.2)) * amp)} ${r2(Math.sin(a * .7) * amp * .3)})`;
      }
      if (tr) e.setAttribute("transform", tr);
    }
  }
  Sky.add((t, wind) => {
    beat++;
    for (let i = live.length - 1; i >= 0; i--) {
      const svg = live[i], small = svg.classList.contains("small"); if (small && (beat + i) % 4) continue;             // tiny portraits move less often
      const P = seen.get(svg) || read(svg); if (P.head) person(P, t, wind);
      for (const [e, k, s] of P.rib) e.setAttribute("d", ribbon(k, t / 1000, wind, s)); if (P.fx.length) fx(P.fx, t, wind);
    }
  });
  /* Change a portrait without a jump: the new face fades in over the old one, and the eyes close for a moment between them */
  function swap(box, html, who) {
    const old = box.lastElementChild, node = document.createElement("template"); node.innerHTML = html.trim(); const n = node.content.firstElementChild;
    if (!n) { [...box.children].forEach((c) => { c.classList.add("leave"); setTimeout(() => c.remove(), still ? 0 : 260); }); return; }
    if (old && !still && old.dataset.who === n.dataset.who) {
      [...box.children].forEach((c) => { if (c !== old) c.remove(); }); n.classList.add("morph"); if (n.dataset.who) mind(n.dataset.who).blink = performance.now() - 20; box.append(n); setTimeout(() => old.remove(), 300);
    } else { box.replaceChildren(n); n.classList.add("enter"); }
    return n;
  }
  return { swap, talk: (who, text) => { if (!still) { for (const p of people.values()) p.talk = 0; if (who) mind(who).talk = performance.now() + Math.min(4200, 260 + text.length * 34); } } };
})();

/* ---------- the climber on the practice wall, seen from behind, on real holds ---------- */
const Wall = (() => {
  // two bones from a to b; side says which way the elbow or knee bends
  const bend = (ax, ay, bx, by, l, side) => { const dx = bx - ax, dy = by - ay, d = Math.min(l * 1.98, Math.hypot(dx, dy) || 1), h = Math.sqrt(Math.max(0, l * l - d * d / 4)), k = Math.hypot(dx, dy) || 1; return [ax + dx / k * d / 2 - dy / k * h * side, ay + dy / k * d / 2 + dx / k * h * side]; };
  const STEP = 26, PER = 4;                                                        // hold spacing, and holds for one right answer
  const holdAt = (n, side) => [96 + side * (17 + (n * 37 % 11)), -n * STEP + (side > 0 ? -13 : 0)];
  function make(tasks) {
    const total = tasks * PER, rock = [], r = (n) => (Math.sin(n * 127.1) * 43758.5453 % 1 + 1) % 1; let body = "", near = "";
    for (let y = 420, i = 0; y > -total * STEP - 70; y -= 46, i++) { const x = 26 + r(i) * 16, m = 70 + r(i + 40) * 60; rock.push([x, y]); body += `<path d="M${x} ${y} L${m} ${y - 14 - r(i + 9) * 18} L${190} ${y - 4} V${y - 60} L${m + 20} ${y - 66} L${24 + r(i + 1) * 16} ${y - 46}Z" fill="${["#7f93a5", "#73889b", "#8a9db0", "#697e92"][i % 4]}"/><path d="M${m} ${y - 16} l${18 - r(i) * 40} ${-26} M${x + 4} ${y - 2} L${m - 10} ${y - 12}" stroke="#4a5f73" stroke-width="2" fill="none" opacity=".6"/>${i % 3 === 1 ? `<path d="M${m - 14} ${y - 14} q26 -12 54 -2 l-4 7 q-24 -6 -48 2z" fill="#eef4f8"/>` : ""}`; }
    const edge = rock.map((p) => p.join(" ")).join(" L"), top = -total * STEP - 46;
    for (let n = -3; n <= total + 1; n++) for (const s of [-1, 1]) { const [x, y] = holdAt(n, s); if (y > top + 16) near += `<path d="M${x - 6} ${y} q6 -7 12 0 l-1 5 h-10z" fill="#3e5265"/><path d="M${x - 5} ${y - 1} q5 -5 10 0" stroke="#dfe9f0" stroke-width="1.6" fill="none"/>`; }
    const pins = Array.from({ length: tasks }, (_, i) => `<g class="pin" transform="translate(96 ${-(i + 1) * PER * STEP + 6})"><circle r="5.5" fill="#1b2431" stroke="#0c1017" stroke-width="2"/><path d="M0 4 v8" stroke="#0c1017" stroke-width="2"/></g>`).join("");
    return { total, top, html: `<svg viewBox="0 0 190 380" aria-hidden="true"><defs><linearGradient id="wsh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0a121c" stop-opacity=".55"/></linearGradient></defs><g class="cam"><path d="M${edge} L190 ${top} V420Z" fill="#7488a0"/>${body}<path d="M${edge} L190 ${top} V420Z" fill="url(#wsh)"/><path d="M14 ${top + 6} Q50 ${top - 22} 104 ${top - 14} T200 ${top - 20} V${top + 24} Q150 ${top + 12} 120 ${top + 26} T62 ${top + 20} Q40 ${top + 34} 14 ${top + 6}Z" fill="#f2f7fa" stroke="#0c1017" stroke-width="2"/>${near}<path class="rope" fill="none" stroke="#caa56a" stroke-width="2.4"/>${pins}<g class="bits"></g><g class="fig" stroke-linecap="round" stroke-linejoin="round">
      ${["al", "ar", "ll", "lr"].map((k) => `<path class="${k} o" fill="none" stroke="#0c1017" stroke-width="${k[0] === "a" ? 10 : 12}"/>`).join("")}${["al", "ar", "ll", "lr"].map((k) => `<path class="${k}" fill="none" stroke="${k[0] === "a" ? "#3f6179" : "#2a3442"}" stroke-width="${k[0] === "a" ? 6.5 : 8}"/>`).join("")}
      <g class="hf"></g><path class="tail" fill="#b8432f" stroke="#0c1017" stroke-width="1.4"/><g class="torso"><path d="M-13 -17 Q0 -23 13 -17 L11 15 Q0 20 -11 15Z" fill="#38566b" stroke="#0c1017" stroke-width="2"/><rect x="-9" y="-15" width="18" height="25" rx="5" fill="#e3b04b" stroke="#0c1017" stroke-width="2"/><path d="M-9 -5 h18 M-4 -15 v25" stroke="#8a6420" stroke-width="1.5"/><path d="M-12 12 H12" stroke="#caa56a" stroke-width="3"/></g>
      <g class="hd"><circle cy="-4" r="10" fill="#3a2a23" stroke="#0c1017" stroke-width="2"/><path d="M-9 -8 Q-13 -17 -5 -13 Q-3 -20 3 -14 Q10 -18 9 -8" fill="#5b4436" stroke="#0c1017" stroke-width="1.5"/><path d="M-10 -5 Q0 -9 10 -5" stroke="#b8432f" stroke-width="3" fill="none"/><path d="M-9 5 Q0 10 9 5" stroke="#b8432f" stroke-width="6" fill="none"/></g></g></g><g class="drift"></g></svg>` };
  }
  return function (host, tasks) {
    const M = make(tasks); host.innerHTML = M.html; const q = (s) => host.querySelector(s), qa = (s) => [...host.querySelectorAll(s)], set = (e, v) => e.setAttribute("transform", v);
    const E = { al: qa(".al"), ar: qa(".ar"), ll: qa(".ll"), lr: qa(".lr"), cam: q(".cam"), torso: q(".torso"), hd: q(".hd"), tail: q(".tail"), hf: q(".hf"), rope: q(".rope"), bits: q(".bits"), pins: qa(".pin circle") };
    E.hf.innerHTML = `<circle r="4" fill="#d4503a" stroke="#0c1017"/><circle r="4" fill="#d4503a" stroke="#0c1017"/><ellipse rx="5.5" ry="4" fill="#e3b04b" stroke="#0c1017"/><ellipse rx="5.5" ry="4" fill="#e3b04b" stroke="#0c1017"/>`;
    // n = holds passed. Limbs: left hand, right hand, left foot, right foot
    let n = 0, goal = 0, slip = 0, over = 0, moving = null, look = 0; const spot = (i, c) => { if (over) return [[84, M.top - 8], [110, M.top - 8], [88, M.top + 2], [106, M.top + 2]][i]; const [x, y] = holdAt(c + (i < 2 ? 2 : 0), i % 2 ? 1 : -1); return i < 2 ? [x, y] : [x * .8 + 96 * .2, y + 22]; };
    const L = [0, 1, 2, 3].map((i) => ({ c: 0, p: spot(i, 0), from: null })), B = { x: 96, y: -10 }; let cam = 250, lift = 0;
    const order = [0, 3, 1, 2];
    function step(t, wind, ms) {
      if (!host.isConnected) return false; const T = t / 1000;
      if (!moving) { const want = over ? 99 : n + 1, i = order.find((j) => L[j].c < (goal > n || over ? want : n)); if (i !== undefined) moving = { i, t, from: L[i].p, to: want }; else if (goal > n) n++; }
      if (moving) { const { i, from, to } = moving, d = over ? 190 : 120, k = Math.min(1, (t - moving.t) / d), e = k * k * (3 - 2 * k), p = spot(i, to); L[i].p = [from[0] + (p[0] - from[0]) * e + Math.sin(k * Math.PI) * (i % 2 ? 7 : -7), from[1] + (p[1] - from[1]) * e]; if (k === 1) { L[i].p = p; L[i].c = to; moving = null; } }
      draw(T, wind, ms);
    }
    function draw(T, wind, ms) {
      const P = L.map((l) => l.p.slice()); let sag = 0; if (slip > 0) { slip -= ms; const k = Math.max(0, slip) / 620; P[3] = [P[3][0] + 9 * Math.sin(T * 14) * k, P[3][1] + 20 * k]; P[1] = [P[1][0] + 10 * k, P[1][1] + 12 * k]; sag = 9 * k; }
      const gx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, gy = over ? M.top - 34 : (P[0][1] + P[1][1]) / 2 * .5 + (P[2][1] + P[3][1]) / 2 * .5 - 4, e = Math.min(1, ms * .011);
      B.x += (gx - B.x) * e; B.y += (gy + sag - B.y) * e; const br = Math.sin(T * 2.1) * .7, x = B.x, y = B.y + br, lean = Math.max(-9, Math.min(9, (P[1][1] - P[0][1]) * .35)) + (slip > 0 ? Math.sin(T * 14) * 4 : 0);
      if (over) { lift += (1 - lift) * e * .6; P[0] = [x - 15, y + 13]; P[1] = [x + 15 + 4 * lift, y + 13 - 50 * lift * (.8 + .2 * Math.sin(T * 5))]; }
      const arm = (s, h, l, o) => { const [ex, ey] = bend(x + s * 11, y - 13, h[0], h[1], 20, o * s), d = `M${(x + s * 11).toFixed(1)} ${(y - 13).toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${h[0].toFixed(1)} ${h[1].toFixed(1)}`; E[l].forEach((p) => p.setAttribute("d", d)); };
      const leg = (s, h, l) => { const [kx, ky] = bend(x + s * 6, y + 14, h[0], h[1], 21, -s), d = `M${(x + s * 6).toFixed(1)} ${(y + 14).toFixed(1)} L${kx.toFixed(1)} ${ky.toFixed(1)} L${h[0].toFixed(1)} ${h[1].toFixed(1)}`; E[l].forEach((p) => p.setAttribute("d", d)); };
      arm(-1, P[0], "al", over ? -1 : 1); arm(1, P[1], "ar", over ? -1 : 1); leg(-1, P[2], "ll"); leg(1, P[3], "lr"); P.forEach((p, i) => set(E.hf.children[i], `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`));
      look += ((moving ? (moving.i % 2 ? 7 : -7) : Math.sin(T * .6) * 8) - look) * .06; set(E.torso, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${lean.toFixed(1)})`); set(E.hd, `translate(${(x + look * .25).toFixed(1)} ${(y - 25).toFixed(1)}) rotate(${look.toFixed(1)})`);
      E.tail.setAttribute("d", ribbon([x + 5, y - 19, 34, .55, 7, .35, 1.5], T, wind + .2)); E.rope.setAttribute("d", `M${x.toFixed(1)} ${(y + 13).toFixed(1)} Q${(x - 10 + Math.sin(T) * 3 * wind).toFixed(1)} ${(y + 90).toFixed(1)} ${(x + 4).toFixed(1)} ${(y + 460).toFixed(1)}`);
      const view = over ? 190 : 225; cam += (view - B.y - cam) * Math.min(1, ms * .006); set(E.cam, `translate(0 ${cam.toFixed(1)})`);
    }
    for (let i = 0; i < 2; i++) draw(0, .3, 400); cam = 225 - B.y; set(E.cam, `translate(0 ${cam})`); const off = Sky.add(step);
    const light = (k) => E.pins.forEach((c, i) => c.setAttribute("fill", i < k ? "#e3a23c" : "#1b2431"));
    return {
      to(k) { goal = k * PER; light(k); if (still) { n = goal; L.forEach((l, i) => { l.p = spot(i, n); }); B.y = -n * STEP; draw(0, .3, 4000); cam = 225 - B.y; set(E.cam, `translate(0 ${cam})`); } },
      slip() { if (still) return; slip = 620; E.bits.innerHTML = [0, 1, 2, 3, 4].map((i) => `<path class="bit" style="--x:${(i - 2) * 9}px;animation-delay:${i * 40}ms" d="M${112 + i * 3} ${B.y + 44} l5 -3 l4 4 l-5 4z" fill="#4a5f73"/>`).join(""); },
      top() { over = 1; moving = null; L.forEach((l) => { l.c = 0; }); if (still) { L.forEach((l, i) => { l.p = spot(i, 0); }); draw(0, .3, 4000); } }, off,
    };
  };
})();
