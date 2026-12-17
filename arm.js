/* The workbench: the player writes real Python, the tests judge what it does, and the arm moves with it.
   Bench.mount(host, task, {level, onPass, onFail}) -> {destroy()}   Bench.files() -> the finished files, in the player's own words
   Needs pylite.js. Tasks come from content4.js. The sizes are those of the real arm (metres). */
const Bench = (() => {
  const HB = .071, L1 = .1, H = .171, L2 = .128, L3 = .07, LG = .11, LIM = Math.PI / 2, OPEN = .015, D = Math.PI / 180;
  const GIVE = { H, L2, L3, LG, JOINT_LIMIT: LIM };
  const { sin, cos, hypot, atan2, acos, abs, min, max, PI } = Math;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches, KEEP = "white-ridge-arm-1", TESTAPP = new URLSearchParams(location.search).has("test");
  const $ = (s, r) => r.querySelector(s), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };

  /* ---------- the true arm, for drawing and judging ---------- */
  const wrap = (a) => atan2(sin(a), cos(a));
  const plane = (a, b, c) => [L2 * sin(a) + L3 * sin(a + b) + LG * sin(a + b + c), H + L2 * cos(a) + L3 * cos(a + b) + LG * cos(a + b + c)];
  const fk = (q) => { const [r, z] = plane(q[1], q[2], q[3]); return [r * cos(q[0]), r * sin(q[0]), z]; };
  const far = (p, q) => hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  const bend = (r, z, phi, up = true) => { const wr = r - LG * sin(phi), wz = z - H - LG * cos(phi), c = (wr * wr + wz * wz - L2 * L2 - L3 * L3) / (2 * L2 * L3); if (abs(c) > 1 + 1e-12) return null; const q3 = (up ? 1 : -1) * acos(max(-1, min(1, c))), q2 = atan2(wr, wz) - atan2(L3 * sin(q3), L2 + L3 * cos(q3)); return [wrap(q2), wrap(q3), wrap(phi - q2 - q3)]; };
  const side = (x, y) => { const r = hypot(x, y), a = atan2(y, x); return r < 1e-9 ? [0, 0] : abs(a) <= LIM + 1e-9 ? [a, r] : [wrap(a + PI), -r]; };
  const ik = (x, y, z) => { if (z < 0) return null; const [q1, r] = side(x, y); for (let k = 0; k <= 180; k++) for (const s of k ? [1, -1] : [1]) for (const up of [true, false]) { const v = bend(r, z, PI + s * k * D, up); if (v && v.every((a) => abs(a) <= LIM + 1e-9)) return [q1, ...v]; } return null; };

  /* Five arms that are broken on purpose. Good tests catch all of them. */
  const BROKEN = [
    ["It turns the wrong way round", (q) => { const [x, y, z] = fk(q); return [x, -y, z]; }, ik],
    ["It has forgotten the gripper: the tip is 11 cm too short", (q) => { const a = q[1], b = a + q[2], r = L2 * sin(a) + L3 * sin(b); return [r * cos(q[0]), r * sin(q[0]), H + L2 * cos(a) + L3 * cos(b)]; }, ik],
    ["It starts measuring at the shoulder, not at the table", (q) => { const [x, y, z] = fk(q); return [x, y, z - H]; }, ik],
    ["Its ik gives an answer for points it can never reach", fk, (x, y, z) => ik(x, y, z) || [atan2(y, x), LIM, 0, 0]],
    ["Its ik misses by three centimetres", fk, (x, y, z) => ik(x, y, z + .03)],
  ];

  /* ---------- the player's own code, kept from level to level ---------- */
  let saved = {}; if (!TESTAPP) try { saved = JSON.parse(localStorage.getItem(KEEP) || "{}") || {}; } catch { saved = {}; }
  const all = () => (typeof LESSONS4 === "object" ? LESSONS4 : []).flatMap((l) => l.tasks || []).filter((t) => t.bench);
  const owner = (n, list) => list.find((t) => t.bench.fn.includes(n));
  const code = (t) => (typeof saved[t.bench.fn[0]] === "string" ? saved[t.bench.fn[0]] : t.ans);
  const keep = (t, src) => { saved[t.bench.fn[0]] = src; if (!TESTAPP) try { localStorage.setItem(KEEP, JSON.stringify(saved)); } catch { /* private window */ } };
  const giveFor = (t, budget, mine) => { const g = { ...GIVE }; for (const n of t.bench.uses || []) { const o = owner(n, all()); if (o) g[n] = (mine ? module(o, budget, code(o)) || module(o, budget, o.ans) : module(o, budget, o.ans)).lend(n); } return g; };
  function module(t, budget, src) { try { const m = PyLite.run(src, { math: true, budget, give: giveFor(t, budget, src !== t.ans) }); return t.bench.fn.every((n) => m.has(n)) ? m : null; } catch { return null; } }
  const load = (t, src, mine) => { const budget = { left: PyLite.MAX }; return PyLite.run(src, { math: true, budget, give: giveFor(t, budget, mine) }); };
  function files() {
    const out = {}, list = all(), head = { "kinematics.py": `"""Forward and inverse kinematics of my arm. Metres and radians. All joints at 0: straight up."""\nimport math\n\nH = 0.171      # table to shoulder\nL2 = 0.128     # shoulder to elbow\nL3 = 0.070     # elbow to wrist\nLG = 0.110     # wrist to fingertip\nJOINT_LIMIT = math.pi / 2\n` };
    for (const t of list) { const f = t.bench.file || "kinematics.py"; (out[f] = out[f] || []).push(code(t).trim()); }
    const names = (f) => [...new Set(list.filter((t) => t.bench.file === f).flatMap((t) => t.bench.uses || []))].filter((n) => (owner(n, list)?.bench.file || "kinematics.py") !== f);
    for (const f in out) { const n = names(f), imp = n.length ? `\nfrom arm_control.kinematics import ${n.join(", ")}\n` : ""; out[f] = (head[f] || (f.startsWith("test") ? `"""Tests of my arm. Run: python3 -m pytest"""\nimport math\n\nfrom arm_control.kinematics import fk, ik\n` : `"""The decisions of my arm. No ROS in here, so that every one can be tested."""\nimport math\n${imp}`)) + "\n\n" + out[f].join("\n\n\n") + "\n" + (f.startsWith("test") ? "\n\ndef test_my_arm():\n    check_arm(fk, ik)\n" : ""); }
    return out;
  }

  /* ---------- judging ---------- */
  const nice = (v) => Array.isArray(v) ? `(${v.map(nice).join(", ")}${v.length === 1 ? "," : ""})` : v === null || v === undefined ? "None" : v === true ? "True" : v === false ? "False" : typeof v === "string" ? `'${v}'` : typeof v === "number" ? String(+v.toFixed(4)) : String(PyLite.repr(v));
  const arg = (v) => (Array.isArray(v) ? (v.tuple ? nice(v) : `[${v.map(arg).join(", ")}]`) : nice(v));
  const near = (a, b, tol) => (Array.isArray(b) ? Array.isArray(a) && a.length === b.length && b.every((x, i) => near(a[i], x, tol)) : typeof b === "number" ? typeof a === "number" && abs(a - b) <= tol : a === b);
  const turn = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && b.every((x, i) => typeof a[i] === "number" && abs(wrap(a[i] - x)) < 1e-5);
  const JUDGE = {
    to_duration: (a, got, want, t, raw) => Array.isArray(got) && got.length === 2 && got.every((v) => typeof v === "number") ? (!raw.every((v) => typeof v === "bigint") ? { got: PyLite.repr(raw), say: "Both numbers must be whole numbers. Use int()." } : got[1] >= 0 && got[1] < 1e9 && abs(got[0] * 1e9 + got[1] - a[0] * 1e9) <= 2 ? null : {}) : {},
    plan: (a, got, want) => {
      if (!want) return got === null ? null : { say: "One of the two places is out of reach, so there is no plan." };
      const say = (s) => ({ want: "[(0, angles, 0.015), (1, angles, 0), (2, angles, 0), (3, angles, 0.015)]", say: s });
      if (!Array.isArray(got) || got.length !== 4) return say("A plan has exactly four steps.");
      for (let i = 0; i < 4; i++) { const s = got[i]; if (!Array.isArray(s) || s.length !== 3 || s[0] !== i) return say(`Step ${i} should look like this: (${i}, angles, fingers).`); if (!Array.isArray(s[1]) || s[1].length !== 4 || !s[1].every((v) => typeof v === "number" && abs(v) <= LIM + 1e-6)) return say(`Step ${i} needs four angles that the arm can do.`); if (far(fk(s[1]), a[i < 2 ? 0 : 1]) > 5e-4) return say(`The angles in step ${i} do not lead to the ${i < 2 ? "pick" : "drop"} place.`); if (!near(s[2], want[i][2], 1e-6)) return say(`In step ${i} the fingers should be ${want[i][2] ? "open" : "closed"}.`); }
      return null;
    },
    ik_planar: (a, got, want) => (near(got, want, 1e-6) ? null : want && turn(got, want) ? { say: "The directions are right, but an angle is one full turn away. Send the angles through wrap()." } : {}),
    ik: (a, got, want, t) => {
      const p = "None", reach = `four angles that put the tip at (${a.map(nice).join(", ")})`;
      if (!want) return got === null ? null : { want: p, say: "This point cannot be reached." };
      if (!Array.isArray(got) || got.length !== 4 || !got.every((v) => typeof v === "number")) return { want: reach, say: got === null ? "There is a way to reach this point." : "" };
      if (got.some((v) => abs(v) > LIM + 1e-6)) return { want: reach, say: `A joint would have to turn ${nice(max(...got.map(abs)) / D)} degrees, and it stops at 90.` };
      const e = far(fk(got), a); if (e > 5e-4) return { want: reach, say: `These angles end ${(e * 1000).toFixed(1)} mm away from the target.` };
      const tilt = (q) => abs(abs(wrap(q[1] + q[2] + q[3])) - PI) / D; return t.down && tilt(got) > tilt(want) + 6 ? { want: reach, say: `It works, but the gripper leans ${tilt(got).toFixed(0)} degrees. Start with it pointing straight down, then lean away a little at a time.` } : null;
    },
  };
  const plain = (a) => a.map(PyLite.fromPy);
  function checkArm(m) {                                               // the player's tests, tested
    const arm = ([, f, g], note) => ({ f: PyLite.native("fk", (a) => { const q = plain(a)[0]; if (!Array.isArray(q) || q.length !== 4) throw new PyLite.Err("fk() takes one list with four angles: fk([0, 0, 0, 0])"); const t = f(q); return PyLite.toPy(PyLite.tuple(t)); }), g: PyLite.native("ik", (a) => { const p = plain(a); if (p.length !== 3 || p.some((v) => typeof v !== "number")) throw new PyLite.Err("ik() takes three numbers: ik(0.1, 0.0, 0.2)"); return PyLite.toPy(g(...p)); }), note });
    const out = [], go = (x) => { m.budget.left = PyLite.MAX; try { m.raw("check_arm", [x.f, x.g]); return null; } catch (e) { if (!(e instanceof PyLite.Err)) throw e; return e; } };
    const good = go(arm(["", fk, ik])); out.push({ name: "check_arm on the healthy arm", ok: !good, want: "no complaint", got: good ? `${good.message} (line ${good.line})` : "no complaint", err: good });
    BROKEN.forEach((b, i) => { const e = go(arm(b)), ok = !!e && e.kind !== "Stopped"; out.push({ name: `check_arm on broken arm ${i + 1}: ${b[0].toLowerCase()}`, ok, want: "an assert that fails", got: e ? (ok ? "caught" : e.message) : "your tests did not notice" }); });
    return out;
  }
  function judge(task, m) {
    if (task.bench.check === "arm") return checkArm(m);
    const ref = load(task, task.ans, false);
    return task.bench.tests.map((t) => {
      const [f, ...a] = t.run, name = `${f}(${a.map(arg).join(", ")})`, want = ref.call(f, a); let got, raw;
      try { m.budget.left = PyLite.MAX; raw = m.raw(f, a.map(PyLite.toPy)); got = PyLite.fromPy(raw); } catch (e) { if (!(e instanceof PyLite.Err)) throw e; return { name, note: t.note, ok: false, want: nice(want), got: e.inside ? `${e.inside}() stopped: ${e.message}` : `it stopped${e.line ? ` in line ${e.line}` : ""}: ${e.message}`, err: e }; }
      const bad = JUDGE[f] ? JUDGE[f](a, got, want, t, raw) : near(got, want, t.tol || 1e-6) ? null : {};
      return bad ? { name, note: t.note, ok: false, want: bad.want || nice(want), got: bad.got || nice(got), say: bad.say || (got === null && want !== null ? "Your function gave back None. Is there a return on every way out?" : "") } : { name, note: t.note, ok: true, want: nice(want), got: nice(got) };
    });
  }

  /* ---------- the drawing: a small 3D view, made by hand ---------- */
  const COL = { table: [38, 52, 70], steel: [150, 166, 182], blue: [74, 128, 176], amber: [232, 164, 62], dark: [74, 88, 110], red: [212, 86, 63], ok: [143, 199, 164] };
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => { const l = hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const SUN = unit([.35, -.5, 1]);
  function boxAt(o, ex, ey, ez, w, d, h, col, t = 1) {                        // stands on o, goes h along ez; t makes the far end thinner
    const v = []; for (const [z, k] of [[0, 1], [h, t]]) for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) v.push(add(add(add(o, ex, x * w / 2 * k), ey, y * d / 2 * k), ez, z));
    return [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].map((f) => ({ p: f.map((i) => v[i]), col }));
  }
  function drum(c, ax, u, w, r, h, col, n = 18, cap = col) {                  // a round part around the axis ax, centred on c
    const a = [], b = []; for (let i = 0; i < n; i++) { const t = i / n * 2 * PI, k = add(add(c, u, cos(t) * r), w, sin(t) * r); a.push(add(k, ax, -h / 2)); b.push(add(k, ax, h / 2)); }
    const f = [{ p: a.slice().reverse(), col: cap }, { p: b, col: cap }]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; f.push({ p: [a[i], a[j], b[j], b[i]], col, soft: 1 }); } return f;
  }
  function armParts(q, f = OPEN) {
    const ey = [-sin(q[0]), cos(q[0]), 0], fwd = [cos(q[0]), sin(q[0]), 0], up = [0, 0, 1], dir = (s) => add([0, 0, cos(s)], fwd, sin(s)), out = [];
    out.push(...drum([0, 0, .006], up, [1, 0, 0], [0, 1, 0], .068, .012, COL.dark, 26), ...drum([0, 0, .041], up, [1, 0, 0], [0, 1, 0], .05, .058, COL.steel, 26), ...boxAt([0, 0, HB], fwd, ey, up, .034, .036, L1 - .014, COL.blue, .86));
    let o = [0, 0, H], s = 0; const joint = (p, e, r) => out.push(...drum(p, ey, e, cross(ey, e), r, .046, COL.dark, 16, COL.steel));
    [[q[1], L2, COL.amber, .03], [q[2], L3, COL.blue, .027]].forEach(([a, l, c, w]) => { s += a; const ez = dir(s), ex = cross(ey, ez); joint(o, ex, .021); out.push(...boxAt(add(o, ez, .012), ex, ey, ez, w, w, l - .024, c, .86)); o = add(o, ez, l); });
    s += q[3]; const ez = dir(s), ex = cross(ey, ez); joint(o, ex, .018); out.push(...boxAt(add(o, ez, .01), ex, ey, ez, .032, .05, .03, COL.amber));
    for (const k of [1, -1]) out.push(...boxAt(add(add(o, ez, .04), ey, k * (f + .004)), ex, ey, ez, .016, .008, .07, COL.steel, .9));
    return { parts: out, tip: add(o, ez, LG), wrist: o, ey, ez, ex };
  }
  function Stage(cv) {
    const g = cv.getContext("2d"); let W = 1, Hh = 1, yaw = -.95, tilt = .36, drag = null, own = false, k = 1, mid = 0, roof = .515, trail = [];
    const C = [.03, 0, .17];
    // on the screen: right, down, and how far away
    const see = (p) => { const x = p[0] - C[0], y = p[1] - C[1], z = p[2] - C[2], a = x * cos(yaw) - y * sin(yaw), b = x * sin(yaw) + y * cos(yaw), u = z * cos(tilt) + b * sin(tilt), far2 = b * cos(tilt) - z * sin(tilt), s = k / (1.15 + far2); return [W / 2 + a * s, mid - u * s, far2]; };
    /* Fit the fully stretched arm (0.479 m, and some air) and the table into any panel, from any side */
    const fit = () => {
      let hi = -9, lo = 9, out = 0; const put = (b, z, a = 0) => { const u = z * cos(tilt) + b * sin(tilt), d = 1.15 + b * cos(tilt) - z * sin(tilt); hi = max(hi, u / d); lo = min(lo, u / d); out = max(out, a / d); };
      for (const z of [-C[2], roof - C[2]]) for (const b of z < 0 ? [-.36, .36] : [-.06, .06]) put(b, z);  put(-.12, -.02, .34);
      k = min((Hh - 16) / (hi - lo), (W - 8) / (2 * out)); mid = Hh / 2 + (hi + lo) / 2 * k;
    };
    const shape = (pts) => { pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };
    const size = () => { const b = cv.getBoundingClientRect(), r = min(2, devicePixelRatio || 1); W = max(1, b.width); Hh = max(1, b.height); cv.width = W * r; cv.height = Hh * r; g.setTransform(r, 0, 0, r, 0, 0); };
    const grab = (e) => { drag = [e.clientX, e.clientY]; own = true; cv.setPointerCapture(e.pointerId); }, move = (e) => { if (!drag) return; yaw += (e.clientX - drag[0]) * .01; tilt = max(.05, min(1.35, tilt + (e.clientY - drag[1]) * .007)); drag = [e.clientX, e.clientY]; }, drop = () => { drag = null; };
    cv.addEventListener("pointerdown", grab); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", drop); cv.addEventListener("pointercancel", drop);
    const line = (a, b, c, w = 1, dash = []) => { const p = see(a), q = see(b); g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); g.setLineDash([]); };
    const ring = (r, c, w = 1, z = 0, o = [0, 0]) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 60; i++) { const p = see([o[0] + r * cos(i / 30 * PI), o[1] + r * sin(i / 30 * PI), z]); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); };
    const tag = (p, text, c, dy = -12) => { const q = see(p); g.font = "600 12.5px Inter,'Noto Sans',system-ui,sans-serif"; const w = g.measureText(text).width, x = max(6, min(W - w - 14, q[0] + 10)); g.fillStyle = "rgba(8,12,18,.78)"; g.fillRect(x - 5, q[1] + dy - 12, w + 10, 18); g.fillStyle = c; g.fillText(text, x, q[1] + dy + 1.5); };
    function draw(s, dt) {
      if (!own && !still) yaw = -.95 + sin(performance.now() / 5200) * .32;
      const A = armParts(s.q, s.f), solid = A.parts.slice();
      // closer when the arm works low, and out again at once when it rises: nothing is ever cut off
      const top = max(.3, ...A.parts.flatMap((f) => f.p.map((p) => p[2])), ...(s.marks || []).map((m) => m.at[2])) + .036; roof = max(top, roof - dt * .06); fit();
      const sky = g.createLinearGradient(0, 0, 0, Hh); sky.addColorStop(0, "#0b111b"); sky.addColorStop(.55, "#16233a"); sky.addColorStop(1, "#0c131e"); g.fillStyle = sky; g.fillRect(0, 0, W, Hh);
      // the table: a round plate that fades into the dark, so near and far can be told apart
      const c0 = see([0, 0, 0]); g.beginPath(); shape(Array.from({ length: 48 }, (_, i) => see([.36 * cos(i / 24 * PI), .36 * sin(i / 24 * PI), 0]))); const gr = g.createRadialGradient(c0[0], c0[1], 4, c0[0], c0[1], k * .34); gr.addColorStop(0, "#3a4d66"); gr.addColorStop(1, "#18222f"); g.fillStyle = gr; g.fill();
      g.save(); g.clip(); for (let i = -7; i <= 7; i++) { const c = i ? "rgba(170,196,220,.13)" : "rgba(170,196,220,.4)"; line([i * .05, -.36, 0], [i * .05, .36, 0], c); line([-.36, i * .05, 0], [.36, i * .05, 0], c); } ring(.308, "rgba(227,162,60,.35)", 1.4);
      for (const b of s.boxes || []) solid.push(...boxAt(add(b.at, b.ez || [0, 0, 1], -b.h / 2), b.ex || [1, 0, 0], b.ey || [0, 1, 0], b.ez || [0, 0, 1], b.w, b.d || b.w, b.h, b.col || COL.red, b.t || 1));
      for (const f of solid) { f.n = unit(cross(add(f.p[1], f.p[0], -1), add(f.p[2], f.p[0], -1))); }
      g.beginPath(); for (const f of solid) if (dot(f.n, SUN) > .02) shape(f.p.map((p) => see(add(p, SUN, -p[2] / SUN[2])))); g.fillStyle = "rgba(4,7,12,.5)"; g.fill("nonzero"); g.restore();
      for (const m of s.marks || []) { line([m.at[0], m.at[1], 0], m.at, m.c + "88", 1.2, [3, 4]); ring(.011, m.c + "99", 1.5, 0, m.at); }
      if (s.sheet) { const a = s.sheet, u = [cos(a), sin(a), 0], P = [[0, 0, 0], add([0, 0, 0], u, .33), add([0, 0, .48], u, .33), [0, 0, .48]].map(see); g.beginPath(); shape(P); g.fillStyle = "rgba(159,203,232,.09)"; g.fill(); g.strokeStyle = "rgba(159,203,232,.35)"; g.lineWidth = 1; g.stroke(); }
      const pts = solid.map((f) => { const p = f.p.map(see); let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return { p, f, a, z: p.reduce((t, v) => t + v[2], 0) / p.length }; }).filter((x) => x.a < 0).sort((a, b) => b.z - a.z);
      for (const { p, f, z } of pts) { const l = .62 + .5 * max(0, dot(f.n, SUN)) + .16 * max(0, dot(f.n, [-.6, .5, .1])), fog = max(0, min(.35, (z + .05) * .9)), m = f.col.map((v, i) => Math.round(min(255, v * l * (1 - fog) + [40, 58, 88][i] * fog))); g.beginPath(); shape(p); g.fillStyle = `rgb(${m})`; g.fill(); g.strokeStyle = f.soft ? g.fillStyle : `rgba(8,12,20,.55)`; g.lineWidth = f.soft ? .8 : 1; g.stroke(); }
      if (s.trail !== false) { trail.push(A.tip); if (trail.length > 46) trail.shift(); for (let i = 1; i < trail.length; i++) if (far(trail[i], trail[i - 1]) > 1e-5) line(trail[i - 1], trail[i], `rgba(255,214,140,${i / trail.length * .75})`, 1 + 2.4 * i / trail.length); }
      for (const m of s.marks || []) { const p = see(m.at), r = (m.r || 6) * (still ? 1 : 1 + .14 * sin(performance.now() / 260)); g.strokeStyle = m.c; g.lineWidth = 2.4; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.stroke(); g.fillStyle = m.c; g.beginPath(); g.arc(p[0], p[1], 2.4, 0, 7); g.fill(); if (m.t) tag(m.at, m.t, m.c, m.dy); }
      const p = see(A.tip), glow = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 13); glow.addColorStop(0, "rgba(255,224,160,.8)"); glow.addColorStop(1, "rgba(255,200,110,0)"); g.fillStyle = glow; g.fillRect(p[0] - 13, p[1] - 13, 26, 26);
      for (const [a, t, c] of [[[.07, 0, 0], "x", "#e58f7a"], [[0, .07, 0], "y", "#8fc7a4"]]) { const o = [-.27, -.2, 0], b = add(o, a); line(o, b, c, 2); const q = see(add(o, a, 1.3)); g.fillStyle = c; g.font = "600 12px system-ui,sans-serif"; g.fillText(t, q[0] - 3, q[1] + 4); }
    }
    return { size, draw, clear: () => { trail = []; } };
  }

  /* ---------- what the drawing shows for each kind of task ---------- */
  const AMBER = "#f0b75a", OK = "#8fd9ac", BAD = "#f0907a", ICE = "#9fcbe8", mm = (v) => (v * 1000).toFixed(0), xyz = (p) => `(${p.map((v) => v.toFixed(3)).join(", ")})`;
  const isPt = (p, n) => Array.isArray(p) && p.length === n && p.every((v) => typeof v === "number" && Number.isFinite(v));
  const to = (a, b, step) => a + max(-step, min(step, b - a)), CUBE = .022;
  const S = (id, label, lo, hi, v, unitText = "°") => ({ id, label, lo, hi, v, u: unitText });
  const J = [S("a", "joint1", -90, 90, 20), S("b", "joint2", -90, 90, 35), S("c", "joint3", -90, 90, 40), S("d", "joint4", -90, 90, 30)];
  const PT = [S("x", "x", -200, 300, 160, " mm"), S("y", "y", -250, 250, 80, " mm"), S("z", "z", -40, 480, 120, " mm")];
  const VIEWS = {
    time: { s: [S("t", "move time", 5, 40, 20, " s/10")], step: (v, c) => { const P = [[0, 0, 0, 0], [1, .5, .5, .3], [-1, .8, -.6, .5], [0, -.7, 1, -.5]], T = v.t / 10; c.n = c.n || 0; c.from = c.from || c.q; c.e = (c.e || 0) + c.dt; const k = min(1, c.e / T), e = k * k * (3 - 2 * k); c.q = P[c.n].map((x, i) => c.from[i] + (x - c.from[i]) * e); if (c.e > T + .7) { c.e = 0; c.from = c.q; c.n = (c.n + 1) % 4; } const d = c.ask("to_duration", [T]); return { say: `Pose ${c.n + 1} of 4, in ${T.toFixed(1)} s. Your to_duration(${T.toFixed(1)}): <b>${esc(c.show(d))}</b>` }; } },
    plane: { s: J.slice(1), sway: 1, step: (v, c) => { c.q = [0, v.b * D, v.c * D, v.d * D]; const p = c.ask("arm_plane", c.q.slice(1)), t = plane(...c.q.slice(1)), ok = isPt(p, 2), hit = ok && hypot(p[0] - t[0], p[1] - t[1]) < 1e-4; return { sheet: .0001, marks: ok ? [{ at: [p[0], 0, p[1]], c: hit ? OK : BAD, t: hit ? "your point" : "your point is here", r: 9 }] : [], say: ok ? `Your function: r ${p[0].toFixed(3)}, z ${p[1].toFixed(3)}. ${hit ? "Exactly on the tip." : "The arm's tip is somewhere else."}` : c.show(p) }; } },
    fk: { s: J, sway: 1, step: (v, c) => { c.q = [v.a * D, v.b * D, v.c * D, v.d * D]; const p = c.ask("fk", [c.q]), ok = isPt(p, 3), hit = ok && far(p, fk(c.q)) < 1e-4; return { sheet: c.q[0] || .0001, marks: ok ? [{ at: p, c: hit ? OK : BAD, t: hit ? "your point" : "your point is here", r: 9 }] : [], say: ok ? `Your fk: ${xyz(p)}. ${hit ? "Exactly on the tip." : "The arm's tip is somewhere else."}` : c.show(p) }; } },
    wrist: { s: [...PT.map((x) => (x.id === "z" ? { ...x, v: 80 } : x)), S("p", "gripper angle", 90, 180, 180)], step: (v, c) => { const t = [v.x, v.y, v.z].map((a) => a / 1000), b = c.ask("base_and_radius", [t[0], t[1]]), marks = [{ at: t, c: AMBER, t: "target" }]; let say = c.show(b); if (isPt(b, 2)) { const w = c.ask("wrist_point", [b[1], t[2], v.p * D]); say = isPt(w, 2) ? `Turn the base ${(b[0] / D).toFixed(0)}°, reach ${mm(b[1])} mm. Wrist: ${mm(w[0])} mm out, ${mm(w[1])} mm above the shoulder.` : c.show(w); if (isPt(w, 2)) marks.push({ at: [w[0] * cos(b[0]), w[0] * sin(b[0]), H + w[1]], c: ICE, t: "your wrist", dy: 22 }); const s = bend(b[1], t[2], v.p * D); c.goal = s && s.every((a) => abs(a) < 1.7) ? [b[0], ...s] : [b[0], .3, .5, .5]; } return { marks, sheet: isPt(b, 2) ? b[0] || .0001 : 0, say }; } },
    elbow: { s: [S("r", "wrist out", -200, 220, 110, " mm"), S("z", "wrist up", -160, 210, 100, " mm")], step: (v, c) => { const wr = v.r / 1000, wz = v.z / 1000, e = c.ask("elbow_angle", [wr, wz]), no = e === null; if (typeof e === "number") { const s = atan2(wr, wz) - atan2(L3 * sin(e), L2 + L3 * cos(e)); c.goal = [0, s, e, 0]; } return { sheet: .0001, trail: false, marks: [{ at: [wr, 0, H + wz], c: no ? BAD : ICE, t: no ? "None: no triangle" : "the wrist must be here" }], say: typeof e === "number" ? `Your elbow: ${(e / D).toFixed(0)}°. ${abs(L2 * L2 + L3 * L3 + 2 * L2 * L3 * cos(e) - wr * wr - wz * wz) < 1e-7 ? "The triangle closes." : "The triangle does not close."}` : no ? "Your function says None: no triangle has these sides." : c.show(e) }; } },
    limits: { s: J.map((x, i) => ({ ...x, lo: -130, hi: 130, v: [20, 50, 70, 100][i] })), step: (v, c) => { c.q = [v.a * D, v.b * D, v.c * D, v.d * D]; const ok = c.ask("within_limits", [c.q]), t = c.q.every((a) => abs(a) <= LIM + 1e-9); return { trail: false, marks: [{ at: fk(c.q), c: t ? OK : BAD, r: 10 }], say: `Your within_limits: <b>${esc(c.show(ok))}</b>. ${t ? "A real arm can do this." : "A real servo stops before this."}` }; } },
    planar: { s: [S("r", "r", 20, 300, 170, " mm"), S("z", "z", 0, 470, 110, " mm"), S("p", "gripper angle", 0, 180, 140)], flip: "Elbow up", step: (v, c) => { const r = v.r / 1000, z = v.z / 1000, a = c.ask("ik_planar", [r, z, v.p * D, c.up]); if (isPt(a, 3)) c.goal = [0, ...a]; const no = a === null; return { sheet: .0001, marks: [{ at: [r, 0, z], c: no ? BAD : AMBER, t: no ? "None: out of reach" : "target" }], say: isPt(a, 3) ? `Your angles: ${a.map((x) => (x / D).toFixed(0) + "°").join(", ")}` : no ? "Your function says None: the two links cannot make this triangle." : c.show(a) }; } },
    ik: { s: PT, step: (v, c) => { const t = [v.x, v.y, v.z].map((a) => a / 1000), a = c.ask("ik", t), no = a === null; if (isPt(a, 4)) c.goal = a; return { marks: [{ at: t, c: no ? BAD : AMBER, t: no ? "None: out of reach" : "target" }], say: isPt(a, 4) ? `Your angles: ${a.map((x) => (x / D).toFixed(0) + "°").join(", ")}. Gripper at ${(abs(wrap(a[1] + a[2] + a[3])) / D).toFixed(0)}°, and 180° is straight down.` : no ? "Your ik says None for this point." : c.show(a) }; } },
    check: { s: J, sway: 1, pick: BROKEN.map((_, i) => `Broken arm ${i + 1}`), step: (v, c) => { c.q = [v.a * D, v.b * D, v.c * D, v.d * D]; const [name, f, g] = BROKEN[c.mode], t = fk(c.q), p = g === ik ? f(c.q) : (() => { const s = g(...t); return s ? fk(s) : t; })(); return { marks: [{ at: t, c: OK, t: "truth" }, ...(far(p, t) > 1e-3 ? [{ at: p, c: BAD, t: "what it says", dy: 22 }] : [])], say: `${name}.` }; } },
    grip: { s: [S("w", "width of the thing", 0, 28, 18, " mm")], flip: "Close", step: (v, c) => { const want = c.up ? 0 : OPEN, half = v.w / 2000, stop = c.up ? max(want, min(OPEN, half)) : want; if (c.last !== want) { c.last = want; c.e = 0; } c.e += c.dt; c.f = to(c.f, stop, .012 * c.dt); c.q = [.35, 1.05, .75, 1.1]; const d = c.ask("grip_done", [want, c.f, c.f, c.e]), h = c.ask("is_holding", [want, c.f, c.f, c.e]), A = armParts(c.q), boxes = v.w ? [{ at: add(A.tip, A.ez, -.012), ex: A.ex, ey: A.ey, ez: A.ez, w: .024, d: half * 2, h: .024, col: h === true ? COL.ok : COL.red }] : []; return { boxes, trail: false, say: `Told: ${c.up ? "close" : "open"}. Each finger ${(c.f * 1000).toFixed(1)} mm from the middle, after ${c.e.toFixed(1)} s.<br>grip_done: <b>${esc(c.show(d))}</b>, is_holding: <b>${esc(c.show(h))}</b>` }; } },
    pick: { s: [], step: (v, c) => work(c, {}) },
    feedback: { s: [], flip: "Cancel the goal", off: 1, step: (v, c) => work(c, { feed: 1 }) },
    run: { s: [S("x", "pick x", 60, 240, 150, " mm"), S("y", "pick y", -220, 220, -120, " mm"), S("X", "drop x", 60, 240, 120, " mm"), S("Y", "drop y", -220, 220, 160, " mm")], step: (v, c) => work(c, { a: [v.x / 1000, v.y / 1000, .03], b: [v.X / 1000, v.Y / 1000, .04], plan: 1 }) },
  };
  /* One whole pick and place. The player's functions make the decisions; this only plays the part of Gazebo. */
  const NAMES = ["moving to the object", "gripping", "carrying it", "letting go", "done"];
  function work(c, o) {
    const key = JSON.stringify([o.a, o.b]);
    if (!c.w || c.w.key !== key) c.w = { key, n: 0, e: 0, hold: false, hist: [], a: o.a || [.15, -.12, .03], b: o.b || [.12, .16, .04], wait: 0 }, c.w.at = c.w.a.slice(), c.w.made = null;
    const w = c.w, A = armParts(c.q, c.f), pads = [w.a, w.b].map((p) => ({ at: [p[0], p[1], (p[2] - CUBE / 2) / 2], w: .05, h: max(.003, p[2] - CUBE / 2), col: COL.dark })), boxes = [...pads, w.hold ? { at: add(A.tip, A.ez, -.006), ex: A.ex, ey: A.ey, ez: A.ez, w: CUBE, h: CUBE, col: COL.red } : { at: w.at, w: CUBE, h: CUBE, col: COL.red }];
    if (w.hold) w.at = add(A.tip, [0, 0, 0]);
    if (o.feed) {
      const cancel = !c.up; if (cancel || w.out) { const r = c.ask("outcome", [true, cancel, false, 5]); w.out = cancel; if (cancel) return { boxes, say: `The goal was cancelled, and the arm holds still.<br>outcome: <b>${esc(c.show(r))}</b>` }; }
    }
    if (w.wait > 0) { w.wait -= c.dt; if (w.wait <= 0) { w.n = 0; w.e = 0; w.hist = []; [w.a, w.b] = o.a ? [w.a, w.b] : [[...w.b], [...w.a]]; w.at = w.a.slice(); w.hold = false; w.made = null; } return { boxes, say: w.say || "Done: success = True" }; }
    let goal = w.n === 0 || w.n === 1 ? w.a : w.b, q;
    if (o.plan) {
      if (!w.made) { const p = c.ask("plan", [PyLite.tuple(w.a), PyLite.tuple(w.b)]); w.made = { p }; if (p === null) { w.wait = 3; w.say = "Your plan says None, so nothing moves. One of the two points is out of reach."; return { boxes, marks: [{ at: goal, c: BAD }], say: w.say }; } }
      const p = w.made.p, st = Array.isArray(p) ? p[w.n] : null; if (!(Array.isArray(st) && st.length === 3 && isPt(st[1], 4) && typeof st[2] === "number")) { w.made = null; return { boxes, say: p instanceof Oops ? c.show(p) : "The plan does not have four steps of (status, angles, finger position) yet." }; }
      q = st[1]; w.f = st[2];
    } else { q = ik(...goal); const f = c.ask("fingers_for", [w.n]); w.f = typeof f === "number" ? f : [OPEN, 0, 0, OPEN][w.n]; }
    const d0 = max(...q.map((a, i) => abs(a - c.q[i]))); c.q = c.q.map((a, i) => a + (q[i] - a) * (d0 < 1e-6 ? 1 : min(1, c.dt * 1.25 / d0))); w.e += c.dt;
    const around = far(armParts(c.q).tip, w.at) < .012 || w.hold, stop = around ? max(w.f, CUBE / 2) : w.f; c.f = to(c.f, stop, .014 * c.dt);
    const dist = far(fk(c.q), goal), here = dist < .01; if (w.f === 0 && around && c.f <= CUBE / 2 + 1e-4) w.hold = true; if (w.f > CUBE / 2 && w.hold && c.f > CUBE / 2 + 1e-3) { w.hold = false; w.at = goal.slice(); }
    const done = abs(c.f - w.f) < .002 || (w.n === 1 && w.e > 1.6) || (w.hold && w.e > 1.6), was = w.n; let fb = "";
    if (o.feed) { w.hist.push(dist * 1000); if (w.hist.length > 4) w.hist.shift(); const m = c.ask("distance_mm", [PyLite.tuple(fk(c.q)), PyLite.tuple(goal)]), a = c.ask("has_arrived", [w.hist.map((x) => +x.toFixed(2))]); fb = `<br>distance: <b>${esc(c.show(was === 0 || was === 2 ? m : 0))}</b> mm, has_arrived: <b>${esc(c.show(a))}</b>`; }
    const n = c.ask("next_status", [was, here, done]); if (typeof n === "number" && n !== was) { w.n = n; w.e = 0; w.hist = []; } let say = `status ${was}: ${NAMES[was] || "no such status"}${fb}`;
    if (n instanceof Oops) say = c.show(n); else if (typeof n !== "number" || n < 0 || n > 4 || n % 1) { say = `next_status gave back ${esc(c.show(n))}. The arm does not know this status.`; w.n = was; } else if (n === 4) { w.wait = 1.6; w.say = `status 3: letting go. Then: success = True`; }
    return { boxes, marks: [{ at: goal, c: AMBER, r: 5 }], say };
  }
  class Oops { constructor(t) { this.t = t; } }

  /* ---------- the bench itself ---------- */
  const CSS = `.bench{container-type:inline-size;--b-mono:var(--mono,"DejaVu Sans Mono",monospace)}.bench-grid{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:20px;align-items:start}.bench-side{display:flex;flex-direction:column;gap:10px;min-width:0}
.bench-ed{position:relative;height:330px;background:#080c12;border:1px solid var(--line,#2b3a4a);border-radius:8px;overflow:hidden;font:15px/1.6 var(--b-mono)}.bench-ed:focus-within{border-color:var(--acc,#e3a23c)}.bench-num,.bench-hl,.bench-ed textarea{position:absolute;top:0;bottom:0;margin:0;padding:12px 0;font:inherit;letter-spacing:0;tab-size:4;white-space:pre;border:0;border-radius:0}
.bench-num{left:0;width:42px;padding-right:9px;text-align:right;color:#647a8d;background:#0c131d;overflow:hidden;z-index:2;user-select:none}.bench-num i{font-style:normal;display:block}.bench-num i.bad{background:#d4563f;color:#fff}
.bench-hl{left:42px;right:0;padding-left:12px;overflow:hidden;color:#dfe9f0;background:none;pointer-events:none;overflow-wrap:normal}.bench-ed textarea{left:42px;width:calc(100% - 42px);padding-left:12px;resize:none;background:none;color:transparent;caret-color:#ffd58a;outline:0!important;overflow:auto;overflow-wrap:normal;z-index:1}.bench-ed textarea::selection{background:rgba(127,179,213,.35);color:transparent}
.bench-hl .k{color:#e8a35c}.bench-hl .n{color:#9fd0b0}.bench-hl .s{color:#e6c98a}.bench-hl .c{color:#7f94a6;font-style:italic}.bench-hl .f{color:#8fc1e6}
.bench-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.bench-row small{color:var(--dim,#a9bac8);font-size:13.5px}.bench-out{min-height:76px;font-size:15.5px;line-height:1.5}.bench-out ul{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:3px}.bench-out li{color:var(--dim,#a9bac8);font:14px/1.5 var(--b-mono);overflow-wrap:anywhere}.bench-out li.ok::before{content:"pass  ";color:var(--ok,#8fc7a4)}.bench-out li.no{color:#ffd0c4}.bench-out li.no::before{content:"fail  ";color:#f0907a}
.bench-fail{border-left:3px solid #f0907a;background:rgba(212,86,63,.12);padding:10px 14px;border-radius:0 6px 6px 0}.bench-fail dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 14px;margin:0;font:14.5px/1.55 var(--b-mono)}.bench-fail dt{color:var(--dim,#a9bac8);font-family:var(--sans,sans-serif)}.bench-fail dd{margin:0;overflow-wrap:anywhere}.bench-fail p{margin:6px 0 0}.bench-good{border-left:3px solid var(--ok,#8fc7a4);background:rgba(143,199,164,.12);padding:10px 14px;border-radius:0 6px 6px 0}
.bench-print{margin:8px 0 0;max-height:110px;overflow:auto;white-space:pre-wrap;font:14px/1.5 var(--b-mono);color:#9fb4c5;background:#090d14;border:0;padding:8px 12px}.bench-hint{color:#e9c27f;margin:8px 0 0}.bench-more pre{max-height:260px;overflow:auto;margin:8px 0;white-space:pre;overflow-wrap:normal}.bench-more summary{cursor:pointer;color:var(--dim,#a9bac8);font-size:15px}.bench-more summary:hover{color:#fff}
.bench-view{position:relative;border:1px solid var(--line,#2b3a4a);border-radius:8px;overflow:hidden;background:#0b111b}.bench-view canvas{display:block;width:100%;height:330px;cursor:grab;touch-action:none}.bench-view canvas:active{cursor:grabbing}.bench-say{min-height:3.1em;padding:9px 14px;font-size:14.5px;line-height:1.5;border-top:1px solid var(--line,#2b3a4a);font-variant-numeric:tabular-nums}
.bench-sl{display:grid;grid-template-columns:auto minmax(0,1fr) 5.2em;gap:4px 12px;align-items:center;font-size:14px}.bench-sl label{color:var(--dim,#a9bac8)}.bench-sl output{text-align:right;font:13.5px var(--b-mono)}.bench-sl input{width:100%;accent-color:var(--acc,#e3a23c)}.bench button[aria-pressed=true]{background:var(--acc,#e3a23c);color:#1b1305}
@container (max-width:760px){.bench-grid{grid-template-columns:minmax(0,1fr)}.bench-view canvas{height:270px}}`;
  const HL = /(#[^\n]*)|((?:[rfRF]{0,2})(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(def|return|if|elif|else|for|in|while|and|or|not|is|None|True|False|pass|break|continue|import|from|as|assert|lambda|global)\b|\b(\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g;
  const paint = (s) => { let out = "", at = 0; s.replace(HL, (m, c, q, k, n, f, i) => { out += esc(s.slice(at, i)) + `<span class="${c ? "c" : q ? "s" : k ? "k" : n ? "n" : "f"}">${esc(m)}</span>`; at = i + m.length; return m; }); return out + esc(s.slice(at)) + "\n"; };

  function mount(host, task, opt = {}) {
    if (!document.getElementById("bench-css")) { const s = document.createElement("style"); s.id = "bench-css"; s.textContent = CSS; document.head.append(s); }
    const b = task.bench, V = VIEWS[b.view] || VIEWS.fk, start = b.start.trimEnd() + "\n", hints = [].concat(b.hints || task.hint || []), uses = (b.uses || []).map((n) => owner(n, all())).filter(Boolean);
    const mine = uses.filter((t, i) => uses.indexOf(t) === i);
    const n = el(`<div class="bench"><div class="bench-grid"><div class="bench-side">
      <div class="bench-ed"><div class="bench-num" aria-hidden="true"></div><pre class="bench-hl" aria-hidden="true"></pre><textarea spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" wrap="off" aria-label="Python editor. Tab indents, Escape leaves the editor."></textarea></div>
      <div class="bench-row"><button class="btn bench-run" type="button">Run the tests</button><button class="ghost bench-h" type="button">Hint</button><button class="ghost bench-s" type="button">Show solution</button><button class="ghost bench-r" type="button">Reset</button><small>Ctrl+Enter runs. Tab indents, Esc leaves.</small></div>
      <div class="bench-out" aria-live="polite"></div><div class="bench-sol"></div>
      <details class="bench-more"><summary>Already in your file</summary><pre></pre></details></div>
      <div class="bench-side"><div class="bench-view"><canvas role="img" aria-label="The arm, moved by your code. Drag to look around it."></canvas><div class="bench-say"></div></div><div class="bench-row bench-keys"></div><div class="bench-sl"></div></div></div></div>`);
    const ta = $("textarea", n), num = $(".bench-num", n), hl = $(".bench-hl", n), out = $(".bench-out", n), sol = $(".bench-sol", n), sayBox = $(".bench-say", n), runBtn = $(".bench-run", n);
    $(".bench-more pre", n).textContent = `import math\n\nH = 0.171      # table to shoulder\nL2 = 0.128     # shoulder to elbow\nL3 = 0.070     # elbow to wrist\nLG = 0.110     # wrist to fingertip\nJOINT_LIMIT = math.pi / 2` + mine.map((t) => "\n\n" + code(t).trim()).join("\n");
    let bad = 0, m = null, told = 0, wrong = null, passed = false, gone = false, err = null;
    const look = () => { const k = ta.value.split("\n").length; num.innerHTML = Array.from({ length: k }, (_, i) => `<i class="${i + 1 === bad ? "bad" : ""}">${i + 1}</i>`).join(""); hl.innerHTML = paint(ta.value); sync(); }, sync = () => { num.scrollTop = hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; };
    const type = (t) => { if (!document.execCommand || !document.execCommand("insertText", false, t)) { ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); } };
    const setText = (t) => { ta.value = t; bad = 0; look(); build(); };
    ta.oninput = () => { if (bad) bad = 0; look(); }; ta.onscroll = sync;
    ta.onkeydown = (e) => {
      const a = ta.selectionStart, z = ta.selectionEnd, v = ta.value, ls = v.lastIndexOf("\n", a - 1) + 1, before = v.slice(ls, a);
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); runBtn.focus(); } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); test(); }
      else if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); const w = /^ */.exec(before)[0], s = before.replace(/#.*/, "").trimEnd(); type("\n" + (s.endsWith(":") ? w + "    " : /^\s*(return|break|continue|pass)\b/.test(s) && !/[([,]$/.test(s) ? w.slice(4) : w)); }
      else if (e.key === "Tab" && !e.ctrlKey && !e.altKey) {
        e.preventDefault(); if (!e.shiftKey && a === z) return type(" ".repeat(4 - before.length % 4));
        const le = v.indexOf("\n", Math.max(a, z - 1)), end = le < 0 ? v.length : le, t = v.slice(ls, end), r = t.split("\n").map((x) => (e.shiftKey ? x.replace(/^ {1,4}/, "") : x && "    " + x)).join("\n"); if (r === t) return; ta.setSelectionRange(ls, end); type(r); a === z ? ta.setSelectionRange(Math.max(ls, a + r.length - t.length), Math.max(ls, a + r.length - t.length)) : ta.setSelectionRange(ls, ls + r.length);
      } else if (e.key === "Backspace" && a === z && before && /^ +$/.test(before)) { e.preventDefault(); ta.setSelectionRange(a - ((before.length - 1) % 4 + 1), a); type(""); if (ta.selectionStart !== ta.selectionEnd) document.execCommand("delete"); }
    };
    /* the drawing uses the code as it was at the last run, and the earlier functions as they are in the file */
    let memo = {}; function build() { err = null; memo = {}; try { m = load(task, ta.value, true); } catch (e) { m = null; if (!(e instanceof PyLite.Err)) throw e; err = e; } return m; }
    const helpers = {}; const helper = (f) => (f in helpers ? helpers[f] : (helpers[f] = (() => { const t = owner(f, all()); return t ? module(t, { left: PyLite.MAX }, code(t)) || module(t, { left: PyLite.MAX }, t.ans) : null; })()));
    const ask = (f, a) => { const own = b.fn.includes(f), s = own ? m : helper(f); if (own && err) return new Oops(`Line ${err.line}: ${err.message}`); if (!s || !s.has(f)) return new Oops(own ? `Waiting for your ${f}().` : `${f}() is missing.`); const key = JSON.stringify(a); if (memo[f] && (memo[f].dead || memo[f].key === key)) return memo[f].v; let v, dead = false; try { v = s.call(f, a); } catch (e) { if (!(e instanceof PyLite.Err)) throw e; dead = e.kind === "Stopped"; v = new Oops(`${f}() stopped${e.line ? ` in line ${e.line}` : ""}: ${e.message}`); } memo[f] = { key, v, dead }; return v; };
    const c = { q: [0, .2, .3, .2], f: OPEN, up: true, mode: 0, dt: 0, ask, show: (v) => (v instanceof Oops ? v.t : v === null ? "Your function gives back None." : nice(v)) };
    const vals = {}, sl = $(".bench-sl", n), bar = $(".bench-keys", n); let touched = still, stage = Stage($("canvas", n));
    for (const s of V.s) { vals[s.id] = s.v; const id = `bench-${s.id}-${Math.random().toString(36).slice(2, 7)}`, L = el(`<label for="${id}">${s.label}</label>`), I = el(`<input id="${id}" type="range" min="${s.lo}" max="${s.hi}" value="${s.v}">`), O = el(`<output for="${id}"></output>`); const set = (v) => { vals[s.id] = v; O.textContent = s.u === " s/10" ? (v / 10).toFixed(1) + " s" : Math.round(v) + s.u; }; set(s.v); I.oninput = () => { touched = true; set(+I.value); }; sl.append(L, I, O); (n.put = n.put || {})[s.id] = (v) => { I.value = v; set(v); }; }
    if (V.flip) { const f = el(`<button class="ghost" type="button" aria-pressed="${!V.off}">${V.flip}</button>`); f.onclick = () => { c.up = !c.up; f.setAttribute("aria-pressed", V.off ? !c.up : c.up); }; bar.append(f); }
    if (V.pick) V.pick.forEach((t, i) => { const f = el(`<button class="ghost" type="button" aria-pressed="${!i}">${t}</button>`); f.onclick = () => { c.mode = i; bar.querySelectorAll("button").forEach((x, j) => x.setAttribute("aria-pressed", i === j)); }; bar.append(f); });
    if (!bar.children.length) bar.remove();
    let last = 0, raf = 0, shown = "", clock = 0, size = "";
    const tick = (t) => {
      if (gone) return; raf = requestAnimationFrame(tick); if (document.hidden || !n.isConnected) { last = t; return; }
      if (t - last < 15) return; c.dt = min(.05, (t - last) / 1000); last = t; clock += c.dt;
      const r = $("canvas", n).getBoundingClientRect(), k = r.width + "x" + r.height; if (!r.width) return; if (k !== size) { size = k; stage.size(); }
      if (V.sway && !touched) V.s.forEach((s, i) => n.put[s.id](Math.round(s.v + sin(clock * (.5 + i * .17) + i) * 32)));
      c.goal = null; const s = V.step(vals, c) || {}; if (c.goal) c.goalAt = c.goal; if (c.goalAt) { const d = max(...c.goalAt.map((a, i) => abs(a - c.q[i]))); c.q = c.q.map((a, i) => a + (c.goalAt[i] - a) * (still || d < 1e-4 ? 1 : min(1, c.dt * max(1.6, d * 4) / d))); }
      stage.draw({ ...s, q: c.q, f: c.f }, c.dt); const h = s.say || ""; if (h !== shown) { shown = h; sayBox.innerHTML = /^(Line |Waiting|\w+\(\) )/.test(h) ? esc(h) : h; }
    };

    const printed = () => (m && m.out ? `<pre class="bench-print">${esc(m.out.slice(0, 4000))}</pre>` : "");
    function test() {
      if (gone) return; bad = 0; sol.replaceChildren(); build(); const same = ta.value.trim() === start.trim();
      if (err) { bad = err.line; look(); out.innerHTML = `<div class="bench-fail"><b>${err.kind === "Stopped" ? "It was stopped." : "Python could not run this."}</b> Line ${err.line}: ${esc(err.message)}</div>`; return; }
      const miss = b.fn.find((f) => !m.has(f)); if (miss) { out.innerHTML = `<div class="bench-fail">There is no function called <code>${miss}</code> yet. Keep its name, because the tests call it.</div>`; return; }
      m.clear(); const R = judge(task, m), no = R.find((r) => !r.ok), rest = R.filter((r) => r.ok).length; look();
      if (no) {
        if (no.err && no.err.line && !no.err.inside && b.check !== "arm") { bad = no.err.line; look(); }
        out.innerHTML = `<div class="bench-fail"><dl><dt>Input</dt><dd>${esc(no.name)}</dd><dt>Expected</dt><dd>${esc(no.want)}</dd><dt>Got</dt><dd>${esc(no.got)}</dd></dl>${no.note || no.say ? `<p>${esc([no.note, no.say].filter(Boolean).join(" "))}</p>` : ""}</div><ul>${R.map((r) => `<li class="${r.ok ? "ok" : "no"}">${esc(r.name)}</li>`).join("")}</ul>${printed()}`;
        if (!same && wrong !== ta.value) { wrong = ta.value; if (opt.onFail) opt.onFail({ passed: rest, total: R.length }); } return;
      }
      keep(task, ta.value.trimEnd() + "\n"); out.innerHTML = `<div class="bench-good"><b>All ${R.length} tests pass.</b> ${b.won || "The arm is moving with your code now."}</div>${printed()}`;
      if (b.files) { const F = files(); for (const f in F) { const B = el(`<button class="ghost" type="button" style="margin:10px 8px 0 0">Copy my ${f}</button>`); B.onclick = () => copy(F[f], B); out.append(B); } }
      const go = el(`<button class="btn" type="button" style="margin-top:12px;display:block">Climb on</button>`); go.onclick = () => { if (passed) return; passed = true; go.disabled = true; if (opt.onPass) opt.onPass(); }; out.append(go); go.focus({ preventScroll: true }); go.scrollIntoView({ block: "nearest" });
    }
    const copy = async (t, B) => { const was = B.textContent; let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { const x = el("<textarea></textarea>"); x.value = t; document.body.append(x); x.select(); ok = document.execCommand("copy"); x.remove(); } B.textContent = ok ? "Copied" : "Could not copy"; setTimeout(() => { B.textContent = was; }, 1600); };
    runBtn.onclick = test; $(".bench-r", n).onclick = () => { ta.focus(); ta.select(); type(start); look(); build(); out.replaceChildren(); sol.replaceChildren(); ta.setSelectionRange(0, 0); ta.scrollTop = 0; };
    $(".bench-h", n).onclick = () => { if (!hints.length) return; out.querySelectorAll(".bench-hint").forEach((x) => x.remove()); told = min(hints.length, told + 1); for (const h of hints.slice(0, told)) out.append(el(`<p class="bench-hint">${esc(h)}</p>`)); $(".bench-h", n).textContent = told < hints.length ? "Another hint" : "Hint"; };
    $(".bench-s", n).onclick = () => { if (sol.children.length) return sol.replaceChildren(); sol.append(el(`<div class="bench-more"><pre>${paint(task.ans.trim())}</pre><button class="ghost" type="button">Put it in the editor</button></div>`)); $("button", sol).onclick = () => { ta.focus(); ta.select(); type(task.ans.trim() + "\n"); look(); sol.replaceChildren(); ta.scrollTop = 0; }; };

    host.replaceChildren(n); setText(start); raf = requestAnimationFrame(tick); ta.focus({ preventScroll: true });
    return { destroy() { gone = true; cancelAnimationFrame(raf); n.remove(); }, run: test, set: setText, get text() { return ta.value; } };
  }
  return { mount, files, forget: () => { saved = {}; try { localStorage.removeItem(KEEP); } catch { /* nothing kept */ } }, _: { fk, ik, bend, plane, judge, load, all, code, keep } };
})();
