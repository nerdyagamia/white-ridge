"use strict";
const $ = (s, r = document) => r.querySelector(s), app = $("#app"), TEST = new URLSearchParams(location.search).has("test"), KEY = "white-ridge-1";   // TEST: the separate test app. Everything open, nothing saved
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
while (LEVELS.length && !(LEVELS[LEVELS.length - 1].tasks && LEVELS[LEVELS.length - 1].story)) LEVELS.pop();   // a level needs its lesson and its story
const N = LEVELS.length, SIZE = [15, 15, 15, 20].map((s, m, a) => Math.max(0, Math.min(s, N - a.slice(0, m).reduce((x, y) => x + y, 0)))).filter(Boolean), START = SIZE.map((_, m) => SIZE.slice(0, m).reduce((x, y) => x + y, 0));   // camps on each mountain, and its first one
const MOUNTAINS = ["White Ridge", "Black Crown", "Twin Spire", "Despair Ridge"].slice(0, SIZE.length), THE = ["White Ridge", "the Black Crown", "the Twin Spire", "Despair Ridge"], COUNT = ["No", "One", "Two", "Three", "Four"][SIZE.length];
const peak = (i) => { let m = SIZE.length - 1; while (m && i < START[m]) m--; return m; }, part = (i) => (i >= N ? 1 : (i - START[peak(i)]) / SIZE[peak(i)]);
const ORDER = ["story", "learn", "climb", "face", "done"];

/* ---------- saved progress ---------- */
const fresh = () => ({ done: TEST ? LEVELS.length : 0, at: null });
let S = fresh();          // done = levels finished, at = {i, stage} to resume
if (!TEST) try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { /* a broken save starts fresh */ }
S.done = Math.min(N, Math.max(0, S.done | 0));
if (!S.at || !LEVELS[S.at.i] || S.at.i > S.done || !ORDER.includes(S.at.stage)) S.at = null;
const save = () => { if (!TEST) try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private window: play without saving */ } };
let cur = null, warm = 100, level = null, stage = null, keys = null;

/* The sky is in sky.js, and what moves the people is in life.js */
const FOE = [["#7fa6d9", "#9db3c9", "#d98a5b", "#d66a6a"], ["#e0b04e", "#d9849c", "#9fb6cf", "#e58f5a"], ["#e6a35c", "#d8705a", "#8fb9c9", "#f0b45c"], ["#b3bfca", "#8fc6dc", "#93a0e6", "#ffc27c"]];

/* ---------- wind, made from noise ---------- */
let ac, gain;
$("#sound").onclick = (e) => {
  if (!ac) {
    ac = new AudioContext(); const buf = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), d = buf.getChannelData(0); let v = 0;
    for (let i = 0; i < d.length; i++) { v = (v + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = v * 3.4; }
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), lfo = ac.createOscillator(), lg = ac.createGain(); gain = ac.createGain(); gain.gain.value = 0;
    src.buffer = buf; src.loop = true; f.type = "bandpass"; f.frequency.value = 420; f.Q.value = .6; lfo.frequency.value = .11; lg.gain.value = 210; lfo.connect(lg).connect(f.frequency); src.connect(f).connect(gain).connect(ac.destination); src.start(); lfo.start();
  }
  const on = e.currentTarget.getAttribute("aria-pressed") !== "true"; ac.resume(); gain.gain.setTargetAtTime(on ? .5 : 0, ac.currentTime, .4);
  e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = on ? "Wind on" : "Wind off";
};

/* ---------- shared ---------- */
let off = [];                                         // what to stop when the page changes: a film, a workbench
function show(node, where, h, r = level === null ? null : peak(level)) {
  off.splice(0).forEach((f) => { try { f(); } catch (e) { console.error(e); } });
  keys = null; app.replaceChildren(node); app.scrollTop = 0; Sky.to(h, r ?? undefined);
  $("#bar").hidden = !where; if (where) $("#where").innerHTML = where;
  const inLevel = level !== null; document.body.classList.toggle("credited", !inLevel); $("#steps").hidden = $("#warm").hidden = !inLevel;
  if (inLevel) $("#steps").innerHTML = ORDER.slice(0, 4).map((s, i) => `<i class="${i <= ORDER.indexOf(stage) ? "on" : ""}"></i>`).join("");
  if (TEST) testBar();
  drawWarm();
}
const drawWarm = () => { $("#warm b").style.width = warm + "%"; };
/* Wrong turns cost warmth. At zero: rest, warm up, carry on from the same place. */
function chill(n) {
  if (TEST) return false;
  warm = Math.max(0, warm - n); drawWarm();
  if (warm > 0) return false;
  warm = 100; drawWarm(); return true;
}
const REST = " You are freezing, so you stop, melt some snow and get warm again. Nothing is lost.";
const lv = () => LEVELS[level], head = () => `${TEST ? level + 1 + ". " : ""}${lv().camp}<small>${lv().alt} m</small>`;
const foeColor = (i) => FOE[peak(i)][Math.min(3, Math.floor(part(i) * 4))];
// Father is never really there, and on the last mountain Mother is not either: the light goes through them
const sensed = (id) => id === "father" || (id === "mother" && cur !== null && peak(cur) === 3 && cur - START[3] > 3);
const who = (id) => (typeof CAST === "object" && CAST[id]) || null, art = (id, m) => (who(id) ? castArt(id, m).replace('class="alive"', sensed(id) ? 'class="alive sensed"' : 'class="alive"') : "");
/* Sei has more than one way of being quiet. Where the story only says "calm", his words decide. */
const quiet = (s) => (/\?|do not know|don't know|\bwhy\b|perhaps|maybe|not sure/i.test(s) ? "lost" : /^\(|\.\.\.|alone|nobody|years|never|\bused to\b/i.test(s) ? "lonely" : "calm");
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if ((e.key === "Enter" || e.key === " ") && e.target.closest("button,a,.camp")) return;
  if (keys) keys(e);
});
const pickKey = (box) => (e) => { const b = box.querySelectorAll("button")[+e.key - 1]; if (b && !b.disabled) b.click(); };
$("#toMap").onclick = () => map(); $("#toBook").onclick = () => book();

/* ---------- title ---------- */
function title() {
  level = null;
  const n = el(`<div class="title"><div class="words"><h1>White Ridge</h1><p>One quiet climber. ${COUNT} mountains. At every camp something, or someone, tries to send him back down, and one more piece of ROS 2 helps him up.</p><p class="about">A free browser game that teaches ROS 2 and Gazebo in ${N} levels, from the first command to a working robot arm.</p><div class="row"></div></div><div class="pic">${hero(S.done === N ? "awe" : "lonely")}</div></div>`), row = $(".row", n);
  const add = (t, f, c = "btn") => { const b = el(`<button class="${c}">${t}</button>`); b.onclick = f; row.append(b); return b; };
  if (S.at) add("Continue climbing", () => go(S.at.i, S.at.stage)); else if (!S.done) add("Start climbing", () => go(0, "story")); else if (S.done < N) add("Set out for " + (S.done === START[peak(S.done)] ? THE[peak(S.done)] : LEVELS[S.done].camp), () => go(S.done, "story"));
  add("Open the map", () => map(), S.done === N ? "btn" : "ghost");
  show(n, "", S.done === N ? 1 : part(S.done), peak(Math.min(S.done, N - 1))); $("button", row).focus({ preventScroll: true });
}

/* ---------- map ---------- */
const PATHS = [[[118, 640], [236, 618], [356, 592], [296, 544], [206, 508], [300, 466], [410, 452], [502, 418], [424, 376], [350, 336], [438, 296], [522, 262], [470, 212], [524, 160], [500, 92]],
  [[90, 650], [196, 628], [300, 604], [236, 556], [330, 520], [430, 540], [520, 500], [452, 448], [380, 400], [452, 356], [540, 320], [492, 268], [560, 226], [520, 176], [566, 124]], PATH3, PATH4];
const TOPS = [[500, 78], [566, 108], [376, 116], [580, 74]];
function map(sel = Math.min(S.done, N - 1)) {
  if (TEST) return menu();
  level = null; const M = peak(sel), base = START[M], PEAK = SIZE[M], got = Math.min(PEAK, Math.max(0, S.done - base)), DARK = M > 0, PATH = PATHS[M].slice(0, PEAK), [tx, ty] = TOPS[M];
  const route = (a) => a.map((p, i) => (i ? "L" : "M") + p[0] + " " + p[1]).join(" "), now = Math.min(got, PEAK - 1);
  const n = el(`<div class="map"><div class="mtn"><svg viewBox="0 0 900 700" preserveAspectRatio="xMidYMax meet">
    <defs><radialGradient id="mm"><stop offset="0" stop-color="#eef4f8" stop-opacity=".5"/><stop offset="1" stop-color="#eef4f8" stop-opacity="0"/></radialGradient></defs><g class="plume" transform="translate(${tx} ${ty})"><ellipse cx="60" cy="4" rx="80" ry="13" fill="url(#mm)"/><ellipse cx="110" cy="-4" rx="100" ry="17" fill="url(#mm)"/></g>${M === 3 ? MOUNT4 : M === 2 ? MOUNT3 : DARK ? `    <path d="M-400 700 L40 600 L150 480 L210 520 L330 330 L372 372 L450 180 L484 92 L508 170 L536 116 L566 108 L590 168 L622 88 L650 200 L700 330 L752 300 L880 560 L1300 700Z" fill="#59607a"/>
    <path d="M566 108 L590 168 L622 88 L650 200 L700 330 L752 300 L880 560 L1300 700 H480 L590 560 L520 470 L610 380 L548 290 L600 220Z" fill="#23283a"/>
    <path d="M484 92 L508 170 L536 116 L566 108 L600 220 L548 290 L610 380 L520 470 L590 560 L480 700 H330 L420 600 L372 520 L470 420 L420 330 L500 250 L470 190Z" fill="#3b4158"/>
    <path d="M484 92 L470 150 L492 170 L508 170Z M622 88 L612 150 L640 165Z M536 116 L540 160 L566 150 L566 108Z M330 330 L318 390 L350 372 L372 372Z M150 480 L140 540 L180 515 L210 520Z M752 300 L744 360 L790 378Z" fill="#dfe6ee"/>
` : `    <path d="M-400 700 L60 560 L170 470 L230 500 L330 300 L380 330 L500 76 L560 190 L600 180 L690 380 L740 360 L860 560 L1300 700Z" fill="#c9d6e0"/>
    <path d="M500 76 L560 190 L600 180 L690 380 L740 360 L860 560 L1300 700 H470 L560 560 L500 480 L590 400 L520 300 L560 240Z" fill="#6f879c"/>
    <path d="M500 76 L470 170 L510 230 L440 330 L480 400 L380 520 L420 620 L360 700 H470 L560 560 L500 480 L590 400 L520 300 L560 240Z" fill="#9fb3c3"/>
    <path d="M330 300 L350 380 L300 430 L320 500 M170 470 L200 540 L150 600 M690 380 L680 470 L740 540 M600 180 L610 260 L650 320" stroke="#4d6478" stroke-width="5" fill="none" stroke-linejoin="round" opacity=".7"/>
`}
    <path d="${route(PATH)}" fill="none" stroke="${M === 1 || M === 3 ? "#e8dcc0" : "#2c2f3e"}" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/>
    ${now ? `<path d="${route(PATH.slice(0, now + 1))}" fill="none" stroke="#c9472f" stroke-width="5" stroke-linejoin="round" pathLength="1" class="route"/>` : ""}
    <g class="mists"><ellipse cx="200" cy="560" rx="330" ry="34" fill="url(#mm)"/><ellipse cx="700" cy="470" rx="300" ry="28" fill="url(#mm)"/><ellipse cx="420" cy="350" rx="260" ry="20" fill="url(#mm)"/><ellipse cx="560" cy="650" rx="460" ry="46" fill="url(#mm)"/></g>
    <g class="camps"></g><g class="me">${MINI}</g>
    ${got === PEAK && M !== 2 ? `<path d="M${tx} ${ty} v-48" stroke="#2a1d19" stroke-width="4"/><path d="M${tx + 2} ${ty - 48} l46 12 l-46 14z" fill="#c9472f" class="flag"/>` : ""}</svg><div class="peaks"></div></div><aside class="side"></aside></div>`);
  const draw = (i) => {
    const L = LEVELS[i], open = i <= S.done, done = i < S.done;
    n.querySelectorAll(".camp").forEach((c, k) => c.classList.toggle("sel", k + base === i));
    const side = $(".side", n); side.style.setProperty("--foe", foeColor(i));
    side.innerHTML = `<div class="foe">${open && L.host && who(L.host) ? art(L.host, L.hostMood || "calm") : foeArt(L.art, foeColor(i))}</div><h2>${L.camp}</h2><div class="alt">${L.alt} m</div><dl><dt>Lesson</dt><dd>${L.topic}</dd><dt>In the way</dt><dd>${open ? L.foe : "Not seen yet"}</dd><dt>You gain</dt><dd>${L.gear}</dd></dl>${open ? "" : `<p>Reach ${LEVELS[S.done].camp} and finish it first.</p>`}<div class="foot"><div class="pack" aria-label="Your pack">${LEVELS.slice(base, base + got).map((x) => `<span>${x.gear}</span>`).join("") || "<p>Your pack is empty. That changes at the first camp.</p>"}</div>${M === 1 ? team() : ""}</div>`;
    if (open) {
      const mid = S.at && S.at.i === i, b = el(`<button class="btn">${mid ? "Continue" : done ? "Climb it again" : "Set out"}</button>`);
      b.onclick = () => go(i, mid ? S.at.stage : "story"); side.insertBefore(b, $(".foot", side));
    }
  };
  PATH.forEach((p, i) => {
    const at = i + base, c = document.createElementNS("http://www.w3.org/2000/svg", "g"), st = at < S.done ? "done" : at === S.done ? "now" : "lock";
    c.setAttribute("class", "camp " + st); c.setAttribute("transform", `translate(${p[0]} ${p[1]})`); c.setAttribute("tabindex", "0"); c.setAttribute("role", "button");
    c.setAttribute("aria-label", `${LEVELS[at].camp}, ${LEVELS[at].topic}${st === "lock" ? ", locked" : ""}`); c.innerHTML = `<circle r="13"/><text y="4">${at + 1}</text>`;
    c.onclick = () => draw(at); c.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); draw(at); } }; $(".camps", n).append(c);
  });
  MOUNTAINS.forEach((t, m) => {
    const shut = S.done < START[m], b = el(`<button class="ghost" aria-pressed="${m === M}" ${shut ? "disabled" : ""}>${t}${shut ? " (locked)" : ""}</button>`);
    b.onclick = () => map(m === peak(Math.min(S.done, N - 1)) ? undefined : START[m] + SIZE[m] - 1); $(".peaks", n).append(b);
  });
  walk($(".me", n), PATH, now);
  draw(sel); show(n, `${MOUNTAINS[M]}<small>${got} of ${PEAK} camps passed</small>`, got / PEAK, M);
}
/* He walks the last piece of the way to where he is now. Nothing waits for him. */
function walk(g, P, to) {
  const from = Math.max(0, to - 2), seg = P.slice(from, to + 1), len = seg.slice(1).map((p, i) => Math.hypot(p[0] - seg[i][0], p[1] - seg[i][1])), all = len.reduce((a, b) => a + b, 0), legs = g.querySelector(".legs"), put = (x, y, f = 1) => g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${1.35 * f} 1.35)`), t0 = performance.now();
  const [ex, ey] = P[to]; if (still || !all) return put(ex + 25, ey + 12);
  put(seg[0][0], seg[0][1] - 10);
  Sky.add((t) => {
    if (!g.isConnected) return false;
    let k = Math.min(1, (t - t0) / 1900); k = k * k * (3 - 2 * k); let d = k * all, i = 0; while (i < len.length - 1 && d > len[i]) d -= len[i++];
    const a = seg[i], b = seg[i + 1], q = Math.min(1, d / len[i]), x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, near = Math.max(0, (k - .85) / .15);
    if (k < 1) { put(x + 25 * near, y - 10 + 22 * near + Math.abs(Math.sin(t / 90)) * -2, b[0] < a[0] && near < .5 ? -1 : 1); legs.setAttribute("d", `M-3 -9 L${(-1 + Math.sin(t / 90) * 5).toFixed(1)} 0 M3 -9 L${(1 - Math.sin(t / 90) * 5).toFixed(1)} 0`); return; }
    legs.setAttribute("d", "M-3 -9 L-5 0 M3 -9 L6 0"); put(ex + 25, ey + 12 + Math.sin(t / 900) * .5);
  });
}
/* Who Sei has brought back on his rope */
const team = () => `<div class="team" aria-label="On your rope">${["lux", "ines", "hale", "bram", "voss"].map((id) => { const i = LEVELS.findIndex((l) => l.saves && l.saves.includes(id)), ok = i >= 0 && i < S.done; return who(id) ? `<figure class="${ok ? "ok" : ""}">${art(id, ok ? "smile" : "calm").replace('class="alive', 'class="small alive')}<figcaption>${who(id).name}</figcaption></figure>` : ""; }).join("")}</div>`;

/* ---------- test app: any part of any level, in any order ---------- */
const PARTS = { open: "Film", story: "Story", learn: "Lesson", climb: "Terminal", face: "Face-off", end: "End film", done: "Ending" }, has = (i, k) => (k !== "open" && k !== "end") || (LEVELS[i].film && LEVELS[i].film[k]);
const jump = (i, st) => { i = (i + N) % N; cur = level = null; go(i, has(i, st) ? st : st === "open" ? "story" : "done", true); };
function menu() {
  cur = level = null;
  const n = el(`<div class="lab">${MOUNTAINS.map((t, m) => `<section><h2>${t}</h2><p>${["ROS 2 beginner", "ROS 2 intermediate", "Gazebo", "A robot arm, from an empty folder"][m]}</p></section>`).join("")}</div>`), cols = n.querySelectorAll("section");
  LEVELS.forEach((L, i) => {
    const r = el(`<div class="lvl"><button class="open"><b>${i + 1}</b><span>${L.camp}<small>${L.foe} / ${L.topic}</small></span></button><div class="parts"></div></div>`);
    $(".open", r).onclick = () => jump(i, "story");
    for (const k in PARTS) if (has(i, k)) { const b = el(`<button aria-label="Level ${i + 1}, ${PARTS[k]}">${PARTS[k]}</button>`); b.onclick = () => jump(i, k); $(".parts", r).append(b); }
    cols[peak(i)].append(r);
  });
  show(n, "Ridge Test Lab<small>Pick any part of any level. Nothing is saved.</small>", 0, 0);
}
function testBar() {
  const s = $("#steps"); $("#warm").hidden = true; s.hidden = cur === null; if (cur === null) return;
  s.className = "parts"; s.removeAttribute("aria-hidden"); s.replaceChildren();
  const i = cur, add = (t, f, on) => { const b = el(`<button ${on ? 'aria-current="true"' : ""}>${t}</button>`); b.onclick = f; s.append(b); };
  add("Previous level", () => jump(i - 1, stage)); for (const k in PARTS) if (has(i, k)) add(PARTS[k], () => jump(i, k), k === stage); add("Next level", () => jump(i + 1, stage));
}

/* ---------- level flow ---------- */
function go(i, st, direct = false) {
  if (level !== i) warm = 100;
  cur = level = i; stage = st; first = TEST || i >= S.done;
  if (st === "done") { S.done = Math.max(S.done, i + 1); S.at = S.done < N ? { i: S.done, stage: "story" } : null; } else if (st !== "open" && st !== "end") S.at = { i, stage: st };
  save(); Sky.gust(.9);
  const f = LEVELS[i].film || {}, run = { story, learn, climb, face, done }[st];
  if (st === "open") return reel(f.open, () => go(i, "story", true)); if (st === "end") return reel(f.end, () => go(i, "done", true));
  if (!direct && st === "story") return reel(f.open, run); if (!direct && st === "done") return reel(f.end, run); run();
}
let first = true;
/* A film fills the window, and then the level goes on */
function reel(id, after) {
  if (!id || typeof playFilm !== "function") return after();
  const host = el(`<div class="reel"></div>`); let over = false; show(host, TEST ? head() : "", hgt(stage === "done" || stage === "end" ? 1 : 0));
  const f = playFilm(id, host, () => { if (!over) { over = true; after(); } }); off.push(() => { over = true; if (f && f.destroy) f.destroy(); });
}
const next = () => go(level, ORDER[ORDER.indexOf(stage) + 1]);
const hgt = (x = 0) => (level - START[peak(level)] + x) / SIZE[peak(level)];

/* Keep both faces above the text box, however tall it gets */
function frameActors(n, box) {
  const fit = () => { if (!n.isConnected) return; const top = n.clientHeight - box.offsetTop, room = box.offsetTop - 70, a = Math.max(190, Math.min(700, room / .66, n.clientWidth * .66)); n.style.setProperty("--ah", a + "px"); n.style.setProperty("--ab", Math.max(0, top - a * .34) + "px"); };
  new ResizeObserver(fit).observe(box); new ResizeObserver(fit).observe(n);
}
/* Two characters and a text box, one line at a time */
function talkScene(lines, after) {
  const L = lv(), n = el(`<div class="scene" style="--foe:${foeColor(level)}"><div class="actor l"></div><div class="actor r"><div class="ghostly">${foeArt(L.art, foeColor(level))}</div><div class="human"></div></div><div class="ground"></div><canvas class="near" aria-hidden="true"></canvas><div class="talk" aria-live="polite"></div></div>`), box = $(".talk", n), me = $(".actor.l", n), them = $(".actor.r", n), alone = L.host && peak(level) < 3 ? "calm" : "lonely";
  let k = 0, mood = "";
  let seen = "";
  const person = (id, m) => { const k2 = id ? id + m : ""; if (k2 === seen) return; seen = k2; Life.swap($(".human", n), id ? art(id, m) : ""); $(".ghostly", n).classList.toggle("behind", !!id); them.classList.toggle("withsense", !!id && sensed(id)); };
  const look = (w, m) => {
    if (who(w)) person(w, m || "calm"); else if (w === "foe") person("", ""); else if (m && m !== mood) { mood = m; Life.swap(me, hero(m)); }
    if (!mood) { mood = alone; Life.swap(me, hero(mood)); }
    const other = w === "foe" || !!who(w); me.classList.toggle("off", other); me.classList.toggle("on", w === "sei"); them.classList.toggle("off", w === "sei"); them.classList.toggle("on", other);
  };
  const line = () => {
    const [w, m, t] = lines[k], c = who(w); look(w, w === "sei" && (m || "calm") === "calm" ? quiet(t) : m); Life.talk(w === "me" || w === "foe" ? "" : w, t);
    box.innerHTML = `${w === "me" ? "" : `<div class="who ${w}"${c ? ` style="color:${c.color}"` : ""}>${w === "sei" ? "Sei" : c ? c.name : L.foe}</div>`}<p class="${w}">${t}</p><button class="next">Next (Enter)</button>`; $(".next", box).onclick = step;
  };
  const step = () => { if (++k < lines.length) line(); else { n.onclick = keys = null; after(box, look, person); } };
  n.onclick = (e) => { if (!e.target.closest("button")) step(); };
  frameActors(n, box); show(n, head(), hgt()); Sky.near($(".near", n)); keys = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); step(); } }; line();
}
function story() {
  talkScene(lv().story, (box, look, person) => {
    const c = lv().choice; if (lv().host) person(lv().host, lv().hostMood || "calm"); look("", lv().host && peak(level) < 3 ? "calm" : "lost"); Life.talk("", "");
    box.innerHTML = `<p>${c.q}</p><div class="opts"></div><div class="say"></div>`;
    const opts = $(".opts", box), say = $(".say", box);
    shuffle(c.opts).forEach(([t, good, reply]) => {
      const b = el(`<button>${t}</button>`);
      b.onclick = () => {
        if (!good) { b.className = "bad"; b.disabled = true; look("", "hurt"); Sky.gust(.8); const r = chill(20); say.className = "say no"; say.textContent = reply + (r ? REST : ""); return; }
        opts.querySelectorAll("button").forEach((x) => { x.disabled = true; }); b.className = "good"; look("", "firm"); if (lv().host) person(lv().host, peak(level) === 3 ? "calm" : "hurt"); say.className = "say ok"; say.textContent = reply;
        const go2 = el(`<button class="btn" style="margin-top:14px">Walk on</button>`); go2.onclick = next; box.append(go2); go2.focus(); keys = null;
      };
      opts.append(b);
    });
    keys = pickKey(opts);
  });
}
function learn() {
  const L = lv(); let k = 0;
  const n = el(`<div class="page"><div class="sheet"><h2>${L.topic}</h2><p class="lead">By the stove at ${L.camp}, Sei opens the field notes.</p>${diagram(L.diagram, foeColor(level))}<div class="card" aria-live="polite"></div><div class="foot"><button class="ghost">Back</button><span class="count"></span><button class="btn"></button></div><div class="links">Official tutorial, when you are online: <a href="${L.doc}" target="_blank" rel="noopener">${L.topic}</a></div></div></div>`);
  const [back, fwd] = [$(".foot .ghost", n), $(".foot .btn", n)];
  const draw = () => { const [t, body, code] = L.learn[k]; $(".card", n).innerHTML = `<h3>${t}</h3><p>${body}</p>${code ? `<pre>${esc(code)}</pre>` : ""}`; $(".count", n).textContent = `${k + 1} of ${L.learn.length}`; back.disabled = !k; back.style.visibility = k ? "" : "hidden"; fwd.textContent = k === L.learn.length - 1 ? "Try it on the wall" : "Next"; };
  const move = (d) => { if (d > 0 && k === L.learn.length - 1) return next(); k = Math.max(0, k + d); draw(); };
  back.onclick = () => move(-1); fwd.onclick = () => move(1); draw(); show(n, head(), hgt(.25));
  keys = (e) => { if (e.key === "ArrowRight" || e.key === "Enter") move(1); if (e.key === "ArrowLeft") move(-1); };
}

/* Practice wall: each right answer is one hold higher */
const tidy = (s) => s.trim().replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ");
const same = (s) => tidy(s).replace(/\{\s+/g, "{").replace(/\s+\}/g, "}").replace(/\s*,\s*/g, ", ").replace(/(\w):\s*(?=[\d{'"-])/g, "$1: ");
const right = (t, v) => (!t.words || tidy(v).split(" ").every((w, i, a) => t.words.test(w) && a.indexOf(w) === i)) && (!t.shape || t.shape.test(tidy(v))) && t.ok.some((r) => r.test(tidy(v)) || r.test(same(v)));
function nudge(v, t) {                                // say what is wrong, not only that it is
  const a = tidy(v).split(" "), b = t.ans.split(" ");
  if (/^sudo /.test(v.trim()) && !/^sudo /.test(t.ans)) return "No sudo needed here.";
  if (a[0] !== b[0]) return `Not the right command here. It starts with: ${b[0]}`;
  for (let i = 0; i < b.length; i++) { if (a[i] === undefined) return "Good so far, but something is missing at the end."; if (a[i] !== b[i]) return `Close. Look again at: ${a[i]}`; }
  return "Close. There is something extra at the end.";
}
function climb() {
  const L = lv(), T = L.tasks; let k = 0, miss = 0;
  const n = el(`<div class="page"><div class="sheet"><h2>The wall above ${L.camp}</h2><p class="lead">A practice terminal. Type the real commands. <code>hint</code> helps, <code>show</code> gives the answer. Neither costs anything.</p><div class="two"><div><p class="ask" aria-live="polite"></p><div class="term"></div></div><div class="wall"></div></div><div class="foot"><span class="count"></span><button class="btn" hidden>Face ${L.foe}</button></div></div></div>`);
  const term = $(".term", n), wall = Wall($(".wall", n), T.length), log = (t, c = "") => { const d = document.createElement("div"); d.className = c; d.textContent = t; term.append(d); term.scrollTop = term.scrollHeight; };
  const hold = () => { wall.to(k); $(".count", n).textContent = `${k} of ${T.length} holds`; };
  const finish = () => { hold(); bench(null); wall.top(); $(".ask", n).textContent = "You are over the edge."; const b = $(".foot .btn", n); b.hidden = false; b.onclick = next; b.focus(); };
  /* Some tasks are not one line but a small program: then the workbench takes the place of the terminal */
  let table = null;
  function bench(t) {
    if (table) { table.destroy(); table = null; } const old = $(".table", n); if (old) old.remove(); term.hidden = !!t; $(".sheet", n).classList.toggle("wide", !!t); $(".lead", n).hidden = !!t;
    if (!t) return; const host = el(`<div class="table"></div>`); let done = false; term.after(host); $(".ask", n).hidden = false;
    table = Bench.mount(host, t, { level, onPass: () => { if (done) return; done = true; log(t.ask, "h"); log("Built, and it works.", "o"); log(""); k++; if (k < T.length) ask(); else finish(); }, onFail: () => { wall.slip(); chill(4); } }) || { destroy() {} };
  }
  function ask() {
    hold(); const t = T[k]; miss = 0; $(".ask", n).textContent = t.ask; bench(t.bench && typeof Bench === "object" ? t : null); if (t.bench && typeof Bench === "object") return;
    const f = t.code ? el(`<form class="codebox" style="display:block"></form>`) : el(`<form><span class="ps">sei@ridge:~$</span></form>`), i = el(`<input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t.code ? "Missing code" : "Command"}">`);
    if (t.code) { const [a, b] = t.code.split("____"); i.size = Math.max(6, t.ans.length + 2); f.append(a, i, b); } else f.append(i);
    f.append(el(`<button hidden></button>`));
    f.onsubmit = (e) => {
      e.preventDefault(); const v = i.value; if (!v.trim()) return;
      const w = v.trim().toLowerCase(); i.value = "";
      if (!t.code) { f.remove(); log("sei@ridge:~$ " + v); }
      const again = () => { term.append(f); i.focus(); term.scrollTop = term.scrollHeight; };
      if (w === "clear" && !t.code) { term.replaceChildren(); return again(); }
      if (w === "hint" || w === "help") { log(t.hint, "h"); return again(); }
      if (w === "show") { log("Type this yourself: " + t.ans, "h"); return again(); }
      if (right(t, v)) { if (t.code) { f.remove(); log(t.code.replace("____", v.trim())); } if (t.out) log(t.out, "o"); log(""); k++; return k < T.length ? ask() : finish(); }
      wall.slip(); const rest = chill(6); log((t.code ? "Not that one. " + (v.trim().toLowerCase() === t.ans.toLowerCase() ? "Check capital letters." : "Try 'hint'.") : nudge(v, t)) + (rest ? REST : ++miss > 1 ? "  (type: hint, or show)" : ""), "e"); again();
    };
    term.append(f); term.scrollTop = term.scrollHeight; i.focus({ preventScroll: true });
  }
  term.onclick = () => { if (!String(getSelection())) $("input", term)?.focus(); };
  show(n, head(), hgt(.5)); ask(); off.push(() => bench(null));
}

/* Face-off: every right answer loosens the struggle's grip */
function face() {
  const L = lv(); let queue = shuffle(L.quiz), left = L.quiz.length;
  const n = el(`<div class="duel" style="--foe:${foeColor(level)}"><div class="grip">${L.foe}<i><b style="width:100%"></b></i></div><div class="actor l">${hero("calm")}</div><div class="actor r"><div class="ghostly ${L.host ? "behind" : ""}">${foeArt(L.art, foeColor(level))}</div><div class="human">${L.host ? art(L.host, L.hostMood || "firm") : ""}</div></div><div class="ground"></div><canvas class="near" aria-hidden="true"></canvas><div class="box" aria-live="polite"></div></div>`), box = $(".box", n);
  const mood = (m) => Life.swap($(".actor.l", n), hero(m)), flash = (c) => { n.classList.remove("hit", "won"); void n.offsetWidth; n.classList.add(c); Sky.gust(c === "hit" ? 1.2 : .5); };
  function ask() {
    if (left < L.quiz.length) mood("calm"); const q = queue.shift(); box.innerHTML = `<p>${esc(q[0])}</p><div class="opts"></div><div class="say"></div>`;
    const opts = $(".opts", box), say = $(".say", box);
    shuffle(q[1].map((t, i) => [t, i === q[2]])).forEach(([t, good]) => {
      const b = el(`<button>${esc(t)}</button>`);
      b.onclick = () => {
        opts.querySelectorAll("button").forEach((x) => { x.disabled = true; }); let msg;
        if (good) { left--; b.className = "good"; mood("firm"); flash("won"); msg = "Right. " + q[3]; const p = left / L.quiz.length; $(".grip b", n).style.width = p * 100 + "%"; if (!left && L.host) Life.swap($(".human", n), art(L.host, "calm")); const s = $(".ghostly svg", n); s.style.opacity = .25 + .75 * p; s.style.transform = `translateX(${(1 - p) * 60}px)`; }
        else { queue.push(q); b.className = "bad"; mood("hurt"); flash("hit"); const r = chill(20); msg = `Not quite. ${q[3]}${r ? REST : " You will get this one again."}`; }
        say.className = "say " + (good ? "ok" : "no"); say.textContent = msg;
        const c = el(`<button class="btn" style="margin-top:14px">${queue.length ? "Keep going" : "Climb past"}</button>`); c.onclick = () => (queue.length ? ask() : next()); box.append(c); c.focus({ preventScroll: true }); keys = null;
      };
      opts.append(b);
    });
    keys = pickKey(opts);
  }
  frameActors(n, box); show(n, head(), hgt(.75)); Sky.near($(".near", n)); ask();
}
function done() {
  const i = level, L = lv(), end = i === N - 1, m = peak(i), top = !end && i === START[m] + SIZE[m] - 1, height = (i - START[m] + 1) / SIZE[m];
  talkScene(L.end, () => {
    if (end && m === 3) return summit(L);
    const saved = (L.saves || []).map((id) => who(id)?.name).filter(Boolean).join(" and ");
    const big = end || top ? "The top of " + THE[m] : L.camp + " is below you now";
    const sub = end || top ? ["8163 m. The sun comes up for everyone who is here to see it.", "8420 m. Two people, one very small table of snow, and nobody missing.", "8050 m. The lower one of the two. The right one."][m] : `${LEVELS[i + 1].alt} m is next.`;
    const tail = end || top ? ["That was the whole beginner course of ROS 2. The next mountain is the intermediate one, and this time Sei does not climb alone.", "That was the intermediate course of ROS 2. The next mountain is about Gazebo, and somebody has been waiting for Sei at its foot for seven years.", end ? "You have walked the beginner and intermediate roads of ROS 2, and the Gazebo one. Now build a robot of your own, and give it a world." : "You know the roads now. On the next mountain you build one robot, an arm, from an empty folder until it works. Sei has known the name of that mountain since he was nine."][m] : "The commands from this camp are in your journal.";
    const n = el(`<div class="page"><div class="sheet endgrid"><div>${hero(top || end ? "awe" : "smile")}</div><div><h2>${big}</h2><p class="lead">${sub}</p><div class="quote">${L.note}</div><p>${first && !end ? `Into the pack: <b>${L.gear}</b>. ` : ""}${saved ? `On your rope now: <b>${saved}</b>. ` : ""}${tail}</p>${L.care ? `<div class="care">${L.care}</div>` : ""}<div class="foot"></div></div></div></div>`), f = $(".foot", n);
    const a = el(`<button class="btn">${end ? "See the mountain" : top ? "To " + THE[m + 1] : "On to " + LEVELS[i + 1].camp}</button>`), b = el(`<button class="ghost">${end ? "Read the journal" : "Back to the map"}</button>`);
    a.onclick = () => (end || top ? map(end ? N - 1 : i + 1) : go(i + 1, "story")); b.onclick = () => (end ? book() : map()); f.append(a, b);
    level = null; show(n, `${L.camp}<small>passed</small>`, height, peak(i)); a.focus({ preventScroll: true });
  });
}

/* The top of the last mountain. Nobody explains anything. */
function summit(L) {
  level = null;
  const n = el(`<div class="summit">${summitView()}<div class="words"><p>Despair Ridge, ${L.alt} metres.</p><p>The wind has gone. Sei sits down in the snow.</p><p>He stays until the sun is all the way up.</p><div class="row"><button class="btn">See the mountain</button><button class="ghost">Read the journal</button></div></div></div>`);
  $(".btn", n).onclick = () => map(N - 1); $(".ghost", n).onclick = () => book(); show(n, "", 1, 3); $(".btn", n).focus({ preventScroll: true });
}

/* ---------- journal: every command learned so far ---------- */
function book() {
  cur = null;
  level = null; const L = LEVELS.slice(0, S.done);
  const n = el(`<div class="page"><div class="sheet book"><h2>Journal</h2><p class="lead">${L.length ? "What Sei wrote down, and the commands that go with it. They are the real ones, so you can use them in a terminal." : "Still empty. Finish Base Camp and the first page fills itself."}</p>${L.map((x) => `<section><h3>${x.topic}</h3><em>${x.note}</em>${x.tasks.some((t) => !t.bench) ? `<pre>${esc(x.tasks.filter((t) => !t.bench).map((t) => (t.code ? t.code.replace("____", t.ans) : t.ans)).join("\n"))}</pre>` : ""}${x.tasks.filter((t) => t.bench).map((t) => `<p>${esc(t.ask)}</p><pre>${esc(t.ans)}</pre>`).join("")}<div class="links"><a href="${x.doc}" target="_blank" rel="noopener">Official tutorial</a></div></section>`).join("")}<div class="foot"><button class="btn">${TEST ? "All levels" : "Back to the map"}</button>${TEST ? "" : `<button class="ghost">Start over</button>`}</div></div></div>`);
  $(".foot .btn", n).onclick = () => map();
  const r = $(".foot .ghost", n); if (r) r.onclick = () => { if (r.dataset.sure) { S = fresh(); save(); if (typeof Bench === "object" && Bench.forget) Bench.forget(); title(); } else { r.dataset.sure = 1; r.textContent = "Erase all progress? Click again"; } };
  show(n, `Journal<small>${S.done} of ${N} pages</small>`, S.done === N ? 1 : part(S.done), peak(Math.min(S.done, N - 1)));
}

Sky.start(); Sky.to(S.done === N ? 1 : part(S.done), peak(Math.min(S.done, N - 1)), true);
if (TEST) { document.title = "Ridge Test Lab"; $("#toMap").textContent = "All levels"; menu(); } else title();
