/* A small Python, run in the browser, so that the player can write real logic. It walks the parsed text itself:
   the player's text is never handed to eval or Function. Whole numbers are BigInt and floats are Number, as in Python,
   so code that runs here also runs in real Python.
     const m = PyLite.run(src, { give: {name: value or PyLite.native}, budget: {left: 2000000} })
     m.call("fk", [[0, 0, 0, 0]])   m.out   m.has("fk")          errors: PyLite.Err with .line and .message */
const PyLite = (() => {
  class Err extends Error { constructor(message, line = 0, kind = "Error") { super(message); this.line = line; this.kind = kind; } }
  class Fn { constructor(d) { Object.assign(this, d); } }
  class Native { constructor(name, f) { this.name = name; this.f = f; } }
  class Mod { constructor(name, items) { this.name = name; this.items = items; } }
  class Tup extends Array {}
  const tup = (a) => { const t = new Tup(); for (const v of a) t.push(v); return t; };

  /* ---------- text to tokens ---------- */
  const KW = new Set("def return if elif else for in while and or not is None True False pass break continue import from as assert global lambda class try except finally raise with yield del nonlocal async await".split(" "));
  const OPS = ["**=", "//=", "...", "**", "//", "==", "!=", "<=", ">=", "+=", "-=", "*=", "/=", "%=", "->", ":=", "<<", ">>", "+", "-", "*", "/", "%", "<", ">", "=", "(", ")", "[", "]", "{", "}", ",", ":", ".", ";", "@", "&", "|", "^", "~"];
  function lex(src) {
    const out = [], lines = src.replace(/\r\n?/g, "\n").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").split("\n"), ind = [0], open = [];
    let joined = false;
    for (let n = 1; n <= lines.length; n++) {
      let s = lines[n - 1], i = 0; const add = (t, v) => out.push({ t, v, line: n });
      if (!open.length && !joined) {
        const w = /^[ \t]*/.exec(s)[0], rest = s.slice(w.length);
        if (!rest || rest[0] === "#") continue;
        if (w.includes(" ") && w.includes("\t")) throw new Err("This line mixes tabs and spaces at the start. Use four spaces.", n, "IndentationError");
        const d = w.replace(/\t/g, "    ").length;
        if (d > ind[ind.length - 1]) { ind.push(d); add("indent"); }
        while (d < ind[ind.length - 1]) { ind.pop(); add("dedent"); }
        if (d !== ind[ind.length - 1]) throw new Err("The spaces at the start of this line do not match any line above.", n, "IndentationError");
        i = w.length;
      }
      joined = false;
      while (i < s.length) {
        const c = s[i], r = s.slice(i); let m;
        if (c === " " || c === "\t") { i++; continue; }
        if (c === "#") break;
        if (c === "\\" && i === s.length - 1) { joined = true; break; }
        if ((m = /^([rRfFbBuU]{0,2})("""|'''|"|')/.exec(r))) {
          const q = m[2], pre = m[1].toLowerCase(), from = n; if (pre.includes("b")) throw new Err("Bytes are not part of this workbench.", n);
          i += m[0].length; let v = "";
          for (;;) {
            if (i >= s.length) { if (q.length === 1 || n >= lines.length) throw new Err("This text has no closing quote.", from, "SyntaxError"); v += "\n"; s = lines[n++]; i = 0; continue; }
            if (s.startsWith(q, i)) { i += q.length; break; }
            if (s[i] === "\\" && !pre.includes("r") && i + 1 < s.length) { const e = s[i + 1]; v += ({ n: "\n", t: "\t", "\\": "\\", "'": "'", '"': '"' })[e] ?? "\\" + e; i += 2; continue; }
            v += s[i++];
          }
          out.push({ t: pre.includes("f") ? "fstr" : "str", v, line: from }); continue;
        }
        if ((m = /^(\d[\d_]*\.?[\d_]*([eE][+-]?\d+)?|\.\d[\d_]*([eE][+-]?\d+)?)/.exec(r))) {
          const raw = m[0].replace(/_/g, ""); if (/^[A-Za-z_]/.test(r.slice(m[0].length))) throw new Err(`'${m[0]}${r[m[0].length]}' is not a number, and a name cannot start with a digit.`, n, "SyntaxError");
          out.push({ t: "num", v: /[.eE]/.test(raw) ? Number(raw) : BigInt(raw), line: n }); i += m[0].length; continue;
        }
        if ((m = /^[A-Za-z_\u00c0-\uffff][\w\u00c0-\uffff]*/.exec(r))) { add(KW.has(m[0]) ? "kw" : "name", m[0]); i += m[0].length; continue; }
        const op = OPS.find((o) => r.startsWith(o)); if (!op) throw new Err(`Python does not know this sign here: ${c}`, n, "SyntaxError");
        if ("([{".includes(op)) open.push([op, n]);
        if (")]}".includes(op)) { const o = open.pop(); if (!o || "([{".indexOf(o[0]) !== ")]}".indexOf(op)) throw new Err(`This '${op}' does not close anything.`, n, "SyntaxError"); }
        add("op", op); i += op.length;
      }
      if (!open.length && !joined) out.push({ t: "nl", line: n });
    }
    if (open.length) throw new Err(`This '${open[0][0]}' is never closed.`, open[0][1], "SyntaxError");
    const L = lines.length; if (out.length && out[out.length - 1].t !== "nl") out.push({ t: "nl", line: L });
    while (ind.length > 1) { ind.pop(); out.push({ t: "dedent", line: L }); }
    out.push({ t: "end", line: L }); return out;
  }

  /* ---------- tokens to a tree ---------- */
  const NOPE = { class: "Classes", try: "try and except", raise: "raise", with: "with", yield: "yield", del: "del", nonlocal: "nonlocal", async: "async", await: "await" };
  function parse(src) {
    const T = lex(src); let p = 0;
    const at = (v, t = "op") => T[p].v === v && (T[p].t === t || T[p].t === "kw") && T[p].t !== "str", take = (v) => (at(v) ? T[p++] : null);
    const show = (t) => (t.t === "nl" || t.t === "end" ? "the end of the line" : t.t === "indent" ? "extra spaces at the start" : t.t === "dedent" ? "the end of the block" : `'${t.v}'`);
    const bad = (msg, t = T[p]) => { throw new Err(msg, t.line, "SyntaxError"); };
    const need = (v, why) => take(v) || bad(why || `A '${v}' is missing before ${show(T[p])}.`);
    const name = () => (T[p].t === "name" ? T[p++].v : bad(T[p].t === "kw" ? `'${T[p].v}' is a word that belongs to Python. Choose another name.` : `A name should come here, not ${show(T[p])}.`));
    const N = (k, line, o) => ({ k, line, ...o });

    function block() {
      need(":", `A ':' is missing at the end of this line.`);
      if (T[p].t !== "nl") return simple();
      p++; if (T[p].t !== "indent") throw new Err("The lines that belong here must be moved in by four spaces.", T[p].line, "IndentationError");
      p++; const b = []; while (T[p].t !== "dedent" && T[p].t !== "end") b.push(...stmt()); if (T[p].t === "dedent") p++; return b;
    }
    function stmt() {
      const t = T[p], l = t.line;
      if (t.t === "indent") throw new Err("This line is moved in, but nothing above it opens a block.", l, "IndentationError");
      if (t.t === "kw") {
        if (NOPE[t.v]) bad(`${NOPE[t.v]} is real Python, but this workbench does not have it. You do not need it here.`);
        if (take("def")) {
          const nm = name(); need("("); const ps = params(")"); need(")"); if (take("->")) expr();
          const body = block(); return [N("def", l, { name: nm, ps, body, ...scope(ps, body) })];
        }
        if (take("if")) { const arms = [[expr(), block()]]; let other = null; while (at("elif")) { p++; arms.push([expr(), block()]); } if (take("else")) other = block(); return [N("if", l, { arms, other })]; }
        if (take("while")) { const c = expr(), body = block(); return [N("while", l, { c, body, other: take("else") ? block() : null })]; }
        if (take("for")) { const to = target(); need("in"); const it = exprs(), body = block(); return [N("for", l, { to, it, body, other: take("else") ? block() : null })]; }
        if (t.v === "else" || t.v === "elif") bad(`This '${t.v}' has no 'if' at the same depth above it.`);
      }
      return simple();
    }
    function simple() {
      const out = [one()]; while (take(";")) if (T[p].t !== "nl") out.push(one());
      if (T[p].t !== "nl") { if (at("=")) bad("One '=' stores a value. To compare, write '=='."); bad(`Python did not expect ${show(T[p])} here.`); }
      p++; return out;
    }
    function one() {
      const t = T[p], l = t.line;
      if (t.t === "kw") {
        if (NOPE[t.v]) bad(`${NOPE[t.v]} is real Python, but this workbench does not have it. You do not need it here.`);
        if (take("return")) return N("return", l, { e: T[p].t === "nl" || at(";") ? null : exprs() });
        for (const w of ["pass", "break", "continue"]) if (take(w)) return N(w, l);
        if (take("assert")) { const e = expr(); return N("assert", l, { e, msg: take(",") ? expr() : null }); }
        if (take("global")) { const v = [name()]; while (take(",")) v.push(name()); return N("global", l, { v }); }
        if (take("import")) { const m = name(); if (at(".")) bad("This workbench only has the math module."); return N("import", l, { m, as: take("as") ? name() : m }); }
        if (take("from")) { const m = name(); need("import"); if (take("*")) return N("from", l, { m, v: "*" }); const br = take("("), v = []; do { const a = name(); v.push([a, take("as") ? name() : a]); } while (take(",")); if (br) need(")"); return N("from", l, { m, v }); }
      }
      const e = exprs();
      if (take(":")) { expr(); if (!take("=")) return N("pass", l); return N("set", l, { to: [check(e)], e: exprs() }); }
      const op = T[p]; if (op.t === "op" && /^(\*\*|\/\/|[-+*/%])=$/.test(op.v)) { p++; if (!["name", "idx"].includes(e.k)) bad("Only a name or a place in a list can be changed like this."); return N("aug", l, { to: e, op: op.v.slice(0, -1), e: exprs() }); }
      if (!at("=")) return N("expr", l, { e });
      const to = [check(e)]; let v; while (take("=")) { v = exprs(); if (at("=")) to.push(check(v)); } return N("set", l, { to, e: v });
    }
    function check(e) {
      if (e.k === "name" || e.k === "idx") return e;
      if (e.k === "tuple" || e.k === "list") { e.v.forEach((x) => check(x.k === "star" ? x.e : x)); return e; }
      throw new Err("The left side of '=' must be a name. Python stores the right side in the left side.", e.line, "SyntaxError");
    }
    function target() { const l = T[p].line, v = [post()]; let many = false; while (take(",")) { many = true; if (at("in")) break; v.push(post()); } return check(many ? N("tuple", l, { v }) : v[0]); }
    function params(end) {
      const ps = []; while (!at(end)) { if (at("*") || at("**")) bad("*args is real Python, but this workbench does not have it."); const n = name(); if (end === ")" && take(":")) expr(); ps.push({ n, d: take("=") ? expr() : null }); if (!ps[ps.length - 1].d && ps.length > 1 && ps[ps.length - 2].d) bad("Parameters with a default value must come last."); if (!take(",")) break; }
      return ps;
    }
    const star = () => { const l = T[p].line; return take("*") ? N("star", l, { e: bin(0) }) : expr(); };
    const stop = () => ["nl", "end"].includes(T[p].t) || (T[p].t === "op" && [")", "]", "}", "=", ":", ";"].includes(T[p].v)) || (T[p].t === "op" && /^.{1,2}=$/.test(T[p].v));
    function exprs() { const l = T[p].line, f = star(); if (!at(",")) return f.k === "star" ? bad("A '*' only works inside a list or a tuple.") : f; const v = [f]; while (take(",")) { if (stop()) break; v.push(star()); } return N("tuple", l, { v }); }
    function expr() {
      const l = T[p].line;
      if (take("lambda")) { const ps = params(":"); need(":"); const e = expr(), body = [N("return", l, { e })]; return N("lambda", l, { ps, body, ...scope(ps, body) }); }
      const a = or(); if (!at("if")) return a; p++; const c = or(); need("else", "A short if needs an else: a if condition else b."); return N("ifexp", l, { c, a, b: expr() });
    }
    function or() { let a = and(); while (at("or")) { const l = T[p++].line; a = N("or", l, { a, b: and() }); } return a; }
    function and() { let a = not(); while (at("and")) { const l = T[p++].line; a = N("and", l, { a, b: not() }); } return a; }
    function not() { const l = T[p].line; return take("not") ? N("not", l, { e: not() }) : cmp(); }
    function cmp() {
      const l = T[p].line, a = bin(0), ops = [];
      for (;;) {
        let o = null; const v = T[p].v, k = T[p].t;
        if (k === "op" && ["==", "!=", "<", ">", "<=", ">="].includes(v)) { o = v; p++; } else if (k === "kw" && v === "in") { o = "in"; p++; } else if (k === "kw" && v === "is") { p++; o = take("not") ? "is not" : "is"; } else if (k === "kw" && v === "not" && T[p + 1].v === "in") { p += 2; o = "not in"; }
        if (!o) break; ops.push([o, bin(0)]);
      }
      return ops.length ? N("cmp", l, { a, ops }) : a;
    }
    const LV = [["+", "-"], ["*", "/", "//", "%"]];
    function bin(d) { if (d === 2) return un(); let a = bin(d + 1); while (T[p].t === "op" && LV[d].includes(T[p].v)) { const o = T[p++]; a = N("bin", o.line, { op: o.v, a, b: bin(d + 1) }); } if (T[p].t === "op" && ["&", "|", "^", "<<", ">>", "@"].includes(T[p].v)) bad(T[p].v === "^" ? "In Python, '^' is not a power. Write '**'." : T[p].v === "&" || T[p].v === "|" ? "Write 'and' or 'or' in words." : `'${T[p].v}' is not part of this workbench.`); return a; }
    function un() { const l = T[p].line; if (take("-")) return N("neg", l, { e: un() }); if (take("+")) return un(); const a = post(); if (at("**")) { p++; return N("bin", l, { op: "**", a, b: un() }); } return a; }
    function post() {
      let a = atom();
      for (;;) {
        const l = T[p].line;
        if (take("(")) {
          const args = [], kw = [];
          while (!at(")")) {
            if (T[p].t === "name" && T[p + 1].t === "op" && T[p + 1].v === "=") { const n = name(); p++; kw.push([n, expr()]); } else { if (kw.length) bad("Values without a name must come before values with a name."); const e = star(); args.push(at("for") && e.k !== "star" ? comp(e, l) : e); }
            if (!take(",")) break;
          }
          need(")", `A ',' or ')' is missing before ${show(T[p])}.`); a = N("call", l, { f: a, args, kw });
        } else if (take("[")) {
          let i = at(":") ? null : exprs(); if (take(":")) { const hi = at("]") || at(":") ? null : expr(); let st = null; if (take(":")) st = at("]") ? null : expr(); i = N("slice", l, { lo: i, hi, st }); }
          need("]"); a = N("idx", l, { a, i });
        } else if (take(".")) a = N("attr", l, { a, n: name() }); else return a;
      }
    }
    const comp = (e, l) => { const fors = []; while (take("for")) { const to = target(); need("in"); const it = or(), ifs = []; while (take("if")) ifs.push(or()); fors.push({ to, it, ifs }); } return N("comp", l, { e, fors }); };
    function atom() {
      const t = T[p], l = t.line;
      if (t.t === "num") { p++; return N("const", l, { v: t.v }); }
      if (t.t === "str" || t.t === "fstr") { const v = []; while (T[p].t === "str" || T[p].t === "fstr") { const s = T[p++]; v.push(...(s.t === "str" ? [s.v] : fparts(s.v, s.line))); } return v.every((x) => typeof x === "string") ? N("const", l, { v: v.join("") }) : N("fstr", l, { v }); }
      if (t.t === "name") { p++; return N("name", l, { n: t.v }); }
      if (take("None")) return N("const", l, { v: null }); if (take("True")) return N("const", l, { v: true }); if (take("False")) return N("const", l, { v: false });
      if (take("(")) { if (take(")")) return N("tuple", l, { v: [] }); const e = exprs(); if (at("for")) { const c = comp(e, l); need(")"); return c; } need(")", `A ')' is missing before ${show(T[p])}.`); return e; }
      if (take("[")) { const v = []; while (!at("]")) { v.push(star()); if (at("for")) { const c = comp(v[0], l); need("]"); return c; } if (!take(",")) break; } need("]", `A ',' or ']' is missing before ${show(T[p])}.`); return N("list", l, { v }); }
      if (at("{")) bad("Dictionaries and sets are real Python, but this workbench does not have them. Use a list, or if and elif.");
      if (t.t === "kw") { if (NOPE[t.v]) bad(`${NOPE[t.v]} is real Python, but this workbench does not have it.`); bad(`Python did not expect '${t.v}' here.`); }
      return bad(t.t === "nl" || t.t === "end" ? "This line stops too early. Something is missing at the end." : `Python did not expect ${show(t)} here.`);
    }
    function fparts(s, line) {
      const out = []; let cur = "", i = 0;
      while (i < s.length) {
        if (s[i] === "{" && s[i + 1] === "{") { cur += "{"; i += 2; continue; } if (s[i] === "}" && s[i + 1] === "}") { cur += "}"; i += 2; continue; }
        if (s[i] === "}") throw new Err("A single '}' inside an f-string.", line, "SyntaxError");
        if (s[i] !== "{") { cur += s[i++]; continue; }
        let d = 0, j = i + 1, q = null; for (; j < s.length; j++) { const c = s[j]; if (q) { if (c === q) q = null; continue; } if (c === "'" || c === '"') q = c; else if ("([".includes(c)) d++; else if (")]".includes(c)) d--; else if (!d && (c === "}" || c === ":" || (c === "!" && s[j + 1] !== "="))) break; }
        if (j >= s.length) throw new Err("A '{' inside an f-string is never closed.", line, "SyntaxError");
        let text = s.slice(i + 1, j), spec = "", eq = false; if (s[j] === "!") j += 2; if (s[j] === ":") { const e = s.indexOf("}", j); if (e < 0) throw new Err("A '{' inside an f-string is never closed.", line, "SyntaxError"); spec = s.slice(j + 1, e); j = e; }
        if (/[^=!<>]=\s*$/.test(text)) { eq = true; cur += text; text = text.replace(/=\s*$/, ""); }
        if (!text.trim()) throw new Err("An f-string has empty brackets.", line, "SyntaxError");
        if (cur) out.push(cur); cur = ""; const tree = parse(text.trim())[0]; if (tree.k !== "expr") throw new Err("Only a value can stand inside the brackets of an f-string.", line, "SyntaxError");
        (function fix(n) { if (n && typeof n === "object") { if ("line" in n) n.line = line; for (const v of Object.values(n)) fix(v); } })(tree.e); out.push({ e: tree.e, spec, eq }); i = j + 1;
      }
      if (cur) out.push(cur); return out;
    }
    const out = []; while (T[p].t !== "end") out.push(...stmt()); return out;
  }
  /* Names that are stored somewhere in a function belong to that function, as in Python */
  function scope(ps, body) {
    const own = new Set(ps.map((x) => x.n)), glob = new Set();
    const to = (e) => { if (e.k === "name") own.add(e.n); else if (e.k === "star") to(e.e); else if (e.k === "tuple" || e.k === "list") e.v.forEach(to); };
    const walk = (b) => (b || []).forEach((s) => { if (s.k === "set") s.to.forEach(to); else if (s.k === "aug") to(s.to); else if (s.k === "for") { to(s.to); walk(s.body); walk(s.other); } else if (s.k === "while") { walk(s.body); walk(s.other); } else if (s.k === "if") { s.arms.forEach((a) => walk(a[1])); walk(s.other); } else if (s.k === "def") own.add(s.name); else if (s.k === "import") own.add(s.as); else if (s.k === "from" && s.v !== "*") s.v.forEach((x) => own.add(x[1])); else if (s.k === "global") s.v.forEach((x) => glob.add(x)); });
    walk(body); glob.forEach((x) => own.delete(x)); return { own };
  }

  /* ---------- values ---------- */
  const isNum = (v) => typeof v === "number" || typeof v === "bigint" || typeof v === "boolean", isInt = (v) => typeof v === "bigint" || typeof v === "boolean", I = (v) => BigInt(v), F = (v) => Number(v);
  const kind = (v) => v === null ? "None" : typeof v === "boolean" ? "a True or False" : typeof v === "bigint" ? "a whole number" : typeof v === "number" ? "a number" : typeof v === "string" ? "text" : v instanceof Tup ? "a tuple" : Array.isArray(v) ? "a list" : v instanceof Mod ? "a module" : "a function";
  const truth = (v) => v === null ? false : Array.isArray(v) || typeof v === "string" ? v.length > 0 : typeof v === "object" ? true : Boolean(v);
  const fl = (v) => { if (Number.isNaN(v)) return "nan"; if (!Number.isFinite(v)) return v > 0 ? "inf" : "-inf"; if (Object.is(v, -0)) return "-0.0"; const a = Math.abs(v); if (a && (a < 1e-4 || a >= 1e16)) return v.toExponential().replace(/e([+-])(\d)$/, "e$10$2"); const s = String(v); return s.includes(".") ? s : s + ".0"; };
  const repr = (v, d = 0) => v === null || v === undefined ? "None" : v === true ? "True" : v === false ? "False" : typeof v === "bigint" ? String(v) : typeof v === "number" ? fl(v) : typeof v === "string" ? (v.includes("'") && !v.includes('"') ? `"${v}"` : `'${v.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n")}'`) : Array.isArray(v) ? (d > 6 ? "[...]" : v instanceof Tup ? `(${v.map((x) => repr(x, d + 1)).join(", ")}${v.length === 1 ? "," : ""})` : `[${v.map((x) => repr(x, d + 1)).join(", ")}]`) : v instanceof Mod ? `<module '${v.name}'>` : `<function ${v.name}>`;
  const str = (v) => (typeof v === "string" ? v : repr(v));
  const eq = (a, b) => { if (isNum(a) && isNum(b)) return typeof a === "boolean" && typeof b === "boolean" ? a === b : (typeof a === "boolean" ? I(a) : a) == (typeof b === "boolean" ? I(b) : b); if (Array.isArray(a) && Array.isArray(b)) return a instanceof Tup === b instanceof Tup && a.length === b.length && a.every((x, i) => eq(x, b[i])); return a === b; };
  const toPy = (v) => v === undefined ? null : typeof v === "number" ? (Number.isInteger(v) && !Object.is(v, -0) && Math.abs(v) < 2 ** 53 ? BigInt(v) : v) : Array.isArray(v) ? (v.tuple ? tup(v.map(toPy)) : v.map(toPy)) : v;
  const fromPy = (v) => (typeof v === "bigint" ? Number(v) : Array.isArray(v) ? Array.from(v, fromPy) : v);

  /* ---------- running ---------- */
  const MAX = 2000000, DEEP = 120;
  class Break {} class Cont {} class Ret { constructor(v) { this.v = v; } }
  const BREAK = new Break(), CONT = new Cont();

  function run(src, o = {}) {
    const budget = o.budget || { left: MAX }, G = new Map(), deep = o.deep || { n: 0 }; let out = "", now = 0;
    const fail = (m, l = now, k = "TypeError") => { throw new Err(m, l, k); };
    const tick = (n = 1) => { if ((budget.left -= n) < 0) throw new Err("This ran for far too long, so it was stopped. A loop here probably never ends.", now, "Stopped"); };
    const size = (n) => { if (n > 100000) fail("This grows far too big, so it was stopped.", now, "Stopped"); tick(Math.ceil(n / 2)); };
    const iter = (v, l = now) => Array.isArray(v) ? v : typeof v === "string" ? [...v] : fail(`You can only loop over a list, a tuple, text or range(), not over ${kind(v)}.`, l);
    const num = (v, w, l = now) => (isNum(v) ? F(v) : fail(`${w} needs a number, but got ${kind(v)}${v === null ? ". Did a function forget its return?" : "."}`, l));
    const int = (v, w) => (isInt(v) ? F(v) : fail(`${w} needs a whole number, but got ${isNum(v) ? fl(F(v)) : kind(v)}.${typeof v === "number" ? " Try int(...) or //." : ""}`));
    const fin = (v, w) => { if (Number.isNaN(v)) fail(`${w} has no answer for this number.`, now, "ValueError"); if (!Number.isFinite(v)) fail("This number is too big.", now, "OverflowError"); return v; };
    const less = (a, b) => { if (isNum(a) && isNum(b)) return a < b; if (typeof a === "string" && typeof b === "string") return a < b; if (Array.isArray(a) && Array.isArray(b)) { for (let i = 0; i < Math.min(a.length, b.length); i++) if (!eq(a[i], b[i])) return less(a[i], b[i]); return a.length < b.length; } return fail(`${kind(a)} and ${kind(b)} cannot be put in order.${a === null || b === null ? " One of them is None: did a function forget its return?" : ""}`.replace(/^./, (c) => c.toUpperCase())); };
    const round = (v, n = null) => {                                     // Python rounds halves to the even side
      num(v, "round()"); if (n === null && isInt(v)) return I(v); const d = n === null ? 0 : int(n, "round()"), x = F(v); if (!Number.isFinite(x)) fail("round() cannot round this number.", now, "ValueError"); if (d > 15) return v;
      const k = 10 ** Math.abs(d), y = d >= 0 ? x * k : x / k; let r = Math.round(y); if (Math.abs(y % 1) === .5 && (d <= 0 || Number.isInteger(x * 2 ** (d + 1)))) r = 2 * Math.round(y / 2); else if (d > 0) r = Number(x.toFixed(Math.min(d, 20))) * k; if (Object.is(r, -0)) r = n === null ? 0 : r;
      const z = d > 0 ? Number((r / k).toFixed(Math.min(d, 20))) : d < 0 ? r * k : r; return n === null ? I(z) : isInt(v) ? I(Math.round(z)) : z;
    };
    const M1 = (nm, f) => new Native("math." + nm, (a) => { if (a.length !== 1) fail(`math.${nm}() takes one number.`); return fin(f(num(a[0], `math.${nm}()`)), `math.${nm}()`); });
    const two = (nm, f) => new Native("math." + nm, (a) => { if (a.length !== 2) fail(`math.${nm}() takes two numbers.`); return fin(f(num(a[0], `math.${nm}()`), num(a[1], `math.${nm}()`)), `math.${nm}()`); });
    const close = new Native("math.isclose", (a, kw) => { const [x, y] = a.map((v) => num(v, "math.isclose()")); return x === y || Math.abs(x - y) <= Math.max(F(kw.rel_tol ?? 1e-9) * Math.max(Math.abs(x), Math.abs(y)), F(kw.abs_tol ?? 0)); });
    const toI = (nm, f) => new Native("math." + nm, (a) => { const v = num(a[0], `math.${nm}()`); if (!Number.isFinite(v)) fail(`math.${nm}() needs an ordinary number.`, now, "ValueError"); return I(f(v)); });
    const acos = (nm, f) => M1(nm, (v) => { if (v > 1 || v < -1) fail(`math.${nm}() only takes numbers from -1 to 1, but got ${fl(v)}.`, now, "ValueError"); return f(v); });
    const MATH = new Mod("math", { pi: Math.PI, tau: 2 * Math.PI, e: Math.E, inf: Infinity, nan: NaN, isclose: close, sin: M1("sin", Math.sin), cos: M1("cos", Math.cos), tan: M1("tan", Math.tan), asin: acos("asin", Math.asin), acos: acos("acos", Math.acos), atan: M1("atan", Math.atan), atan2: two("atan2", Math.atan2),
      sqrt: M1("sqrt", (v) => { if (v < 0) fail(`math.sqrt() cannot take the root of a negative number (${fl(v)}).`, now, "ValueError"); return Math.sqrt(v); }), exp: M1("exp", Math.exp), log: new Native("math.log", (a) => { const x = num(a[0], "math.log()"); if (x <= 0) fail("math.log() needs a number above 0.", now, "ValueError"); return a.length > 1 ? Math.log(x) / Math.log(num(a[1], "math.log()")) : Math.log(x); }),
      radians: M1("radians", (v) => v * Math.PI / 180), degrees: M1("degrees", (v) => v * 180 / Math.PI), fabs: M1("fabs", Math.abs), pow: two("pow", Math.pow), copysign: two("copysign", (a, b) => (b < 0 || Object.is(b, -0) ? -Math.abs(a) : Math.abs(a))), fmod: two("fmod", (a, b) => a % b),
      hypot: new Native("math.hypot", (a) => Math.hypot(...a.map((v) => num(v, "math.hypot()")))), dist: new Native("math.dist", ([a, b]) => { if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) fail("math.dist() needs two points of the same length.", now, "ValueError"); return Math.hypot(...a.map((v, i) => num(v, "math.dist()") - num(b[i], "math.dist()"))); }),
      floor: toI("floor", Math.floor), ceil: toI("ceil", Math.ceil), trunc: toI("trunc", Math.trunc), isnan: new Native("math.isnan", (a) => Number.isNaN(num(a[0], "math.isnan()"))), isinf: new Native("math.isinf", (a) => Math.abs(num(a[0], "math.isinf()")) === Infinity), isfinite: new Native("math.isfinite", (a) => Number.isFinite(num(a[0], "math.isfinite()"))) });
    const pick = (nm, better) => (a, kw) => { const v = a.length === 1 ? iter(a[0]) : a; if (!v.length) { if ("default" in kw) return kw.default; fail(`${nm}() got an empty list.`, now, "ValueError"); } tick(v.length); const key = kw.key ? (x) => call(kw.key, [x], {}, now) : (x) => x; let b = v[0], kb = key(b); for (const x of v.slice(1)) { const k = key(x); if (better(k, kb)) { b = x; kb = k; } } return b; };
    const sort = (a, kw) => { const v = Array.from(iter(a)).map((x) => [x, kw.key ? call(kw.key, [x], {}, now) : x]); tick(v.length * 4); v.sort((x, y) => (less(x[1], y[1]) ? -1 : less(y[1], x[1]) ? 1 : 0)); const r = v.map((x) => x[0]); return truth(kw.reverse ?? false) ? r.reverse() : r; };
    const B = {
      len: (a) => (Array.isArray(a[0]) || typeof a[0] === "string" ? I(a[0].length) : fail(`len() counts a list, a tuple or text, not ${kind(a[0] ?? null)}.`)),
      abs: ([v]) => (isInt(v) ? (I(v) < 0n ? -I(v) : I(v)) : Math.abs(num(v, "abs()"))), min: pick("min", (x, y) => less(x, y)), max: pick("max", (x, y) => less(y, x)),
      sum: (a) => iter(a[0]).reduce((s, v) => { tick(); if (!isNum(v)) fail(`sum() adds numbers, but found ${kind(v)}.`); return arith("+", s, v); }, a[1] ?? 0n), round: (a, kw) => round(a[0], a[1] ?? kw.ndigits ?? null),
      range: (a) => { const v = a.map((x) => int(x, "range()")), [lo, hi, st] = v.length === 1 ? [0, v[0], 1] : [v[0], v[1], v[2] ?? 1]; if (!st) fail("range() cannot take steps of 0.", now, "ValueError"); const n = Math.max(0, Math.ceil((hi - lo) / st)); size(n); return Array.from({ length: n }, (_, i) => I(lo + i * st)); },
      print: (a, kw) => { if (out.length < 8000) out += a.map(str).join(kw.sep ?? " ") + (kw.end ?? "\n"); return null; },
      int: ([v = 0n]) => { if (typeof v === "string") { if (!/^\s*[+-]?\d+\s*$/.test(v)) fail(`int() cannot read '${v}' as a whole number.`, now, "ValueError"); return I(v.trim()); } const x = num(v, "int()"); if (!Number.isFinite(x)) fail("int() needs an ordinary number.", now, "ValueError"); return isInt(v) ? I(v) : I(Math.trunc(x)); },
      float: ([v = 0]) => { if (typeof v === "string") { const x = v.trim() === "" ? NaN : /^[+-]?inf$/i.test(v.trim()) ? (v.includes("-") ? -Infinity : Infinity) : Number(v); if (Number.isNaN(x)) fail(`float() cannot read '${v}' as a number.`, now, "ValueError"); return x; } return num(v, "float()"); },
      str: ([v = ""]) => str(v), repr: ([v]) => repr(v), bool: ([v = false]) => truth(v), list: ([v = []]) => { size(v.length || 0); return Array.from(iter(v)); }, tuple: ([v = []]) => { size(v.length || 0); return tup(iter(v)); },
      zip: (a) => { const v = a.map((x) => iter(x)), n = v.length ? Math.min(...v.map((x) => x.length)) : 0; size(n); return Array.from({ length: n }, (_, i) => tup(v.map((x) => x[i]))); },
      enumerate: (a, kw) => { const s = int(a[1] ?? kw.start ?? 0n, "enumerate()"); return Array.from(iter(a[0])).map((x, i) => tup([I(i + s), x])); },
      any: ([v]) => iter(v).some(truth), all: ([v]) => iter(v).every(truth), reversed: ([v]) => Array.from(iter(v)).reverse(), sorted: (a, kw) => sort(a[0], kw),
      map: ([f, v]) => Array.from(iter(v)).map((x) => call(f, [x], {}, now)), pow: ([a, b]) => arith("**", a, b), divmod: ([a, b]) => tup([arith("//", a, b), arith("%", a, b)]),
    };
    const BI = new Map(Object.entries(B).map(([k, f]) => [k, new Native(k, f)]));

    function arith(op, a, b) {
      if (isNum(a) && isNum(b)) {
        if (op === "/") { if (F(b) === 0) fail("This divides by zero.", now, "ZeroDivisionError"); return F(a) / F(b); }
        if (isInt(a) && isInt(b)) {
          const x = I(a), y = I(b);
          if (op === "+") return x + y; if (op === "-") return x - y; if (op === "*") { if (String(x).length + String(y).length > 4000) fail("This number grows far too big, so it was stopped.", now, "Stopped"); return x * y; }
          if (op === "**") { if (y < 0n) { if (x === 0n) fail("This divides by zero.", now, "ZeroDivisionError"); return F(x) ** F(y); } if (String(x).length * F(y) > 4000) fail("This number grows far too big, so it was stopped.", now, "Stopped"); return x ** y; }
          if (y === 0n) fail("This divides by zero.", now, "ZeroDivisionError"); const m = ((x % y) + y) % y; return op === "%" ? m : (x - m) / y;
        }
        const x = F(a), y = F(b); let r;
        if (op === "+") r = x + y; else if (op === "-") r = x - y; else if (op === "*") r = x * y;
        else if (op === "**") { if (x === 0 && y < 0) fail("This divides by zero.", now, "ZeroDivisionError"); r = x ** y; if (Number.isNaN(r) && !Number.isNaN(x) && !Number.isNaN(y)) fail("A negative number to a broken power has no ordinary answer.", now, "ValueError"); }
        else { if (y === 0) fail("This divides by zero.", now, "ZeroDivisionError"); let m = x % y; if (m && (m < 0) !== (y < 0)) m += y; r = op === "%" ? m : Math.round((x - m) / y); }
        if (op === "**" && !Number.isFinite(r) && Number.isFinite(x) && Number.isFinite(y)) fail("This number is too big.", now, "OverflowError"); return r;
      }
      if (op === "+" && typeof a === "string" && typeof b === "string") { size(a.length + b.length); return a + b; }
      if (op === "+" && Array.isArray(a) && Array.isArray(b) && a instanceof Tup === b instanceof Tup) { size(a.length + b.length); return a instanceof Tup ? tup([...a, ...b]) : [...a, ...b]; }
      if (op === "*") { const [s, n] = isInt(b) ? [a, b] : [b, a]; if (isInt(n) && (typeof s === "string" || Array.isArray(s))) { const k = Math.max(0, F(n)); size(s.length * k); if (typeof s === "string") return s.repeat(k); const r = []; for (let i = 0; i < k; i++) r.push(...s); return s instanceof Tup ? tup(r) : r; } }
      if (a === null || b === null) fail(`'${op}' cannot work with None. Did a function forget its return, or find no answer?`);
      if (op === "+" && (typeof a === "string" || typeof b === "string")) fail("Text and other values cannot be joined with '+'. Use an f-string or str(...).");
      return fail(`'${op}' does not work between ${kind(a)} and ${kind(b)}.`);
    }
    const fmt = (v, s) => {
      if (!s) return str(v); const m = /^([<>^]?)([+]?)(0?)(\d*)(?:\.(\d+))?([dfeg%s]?)$/.exec(s); if (!m) fail(`The format ':${s}' is not part of this workbench.`, now, "ValueError");
      const [, al, sign, zero, w, d, t] = m; if (+w > 200 || +d > 60) fail("This format is far too wide.", now, "ValueError"); let r;
      if (t === "s" || typeof v === "string") r = str(v); else if (t === "d") r = String(int(v, ":d")); else if (t === "f" || t === "%" || t === "e") { const x = num(v, "A number format") * (t === "%" ? 100 : 1); r = Number.isFinite(x) ? (t === "e" ? x.toExponential(+(d || 6)).replace(/e([+-])(\d)$/, "e$10$2") : x.toFixed(+(d || 6))) + (t === "%" ? "%" : "") : fl(x); } else r = d ? String(Number(num(v, "A number format").toPrecision(Math.max(1, +d)))) : str(v);
      if (sign && isNum(v) && !r.startsWith("-")) r = "+" + r; const n = +w - r.length; if (n <= 0) return r; if (zero) return r.replace(/^([+-]?)/, "$1" + "0".repeat(n)); const a = al || (isNum(v) ? ">" : "<"); return a === ">" ? " ".repeat(n) + r : a === "<" ? r + " ".repeat(n) : " ".repeat(n >> 1) + r + " ".repeat(n - (n >> 1));
    };

    function call(f, args, kw, line) {
      tick(); now = line;
      if (f instanceof Native) return f.f(args, kw) ?? null;
      if (!(f instanceof Fn)) fail(`${kind(f)[0].toUpperCase() + kind(f).slice(1)} cannot be called like a function.${isNum(f) ? " A '*' may be missing before the bracket." : ""}`);
      if (f.run !== me) return f.run.call(f, args, kw, line);
      if (deep.n >= DEEP) throw new Err("This function keeps calling itself without an end.", line, "RecursionError");
      const L = new Map(); if (args.length > f.ps.length) fail(`${f.name}() takes ${f.ps.length} value${f.ps.length === 1 ? "" : "s"}, but got ${args.length}.`);
      f.ps.forEach((q, i) => { if (i < args.length) L.set(q.n, args[i]); });
      for (const [k, v] of Object.entries(kw)) { if (!f.ps.some((q) => q.n === k)) fail(`${f.name}() has no parameter called '${k}'.`); if (L.has(k)) fail(`${f.name}() got two values for '${k}'.`); L.set(k, v); }
      f.ps.forEach((q, i) => { if (!L.has(q.n)) { if (f.defs[i] === undefined) fail(`${f.name}() is missing a value for '${q.n}'.`); L.set(q.n, f.defs[i]); } });
      deep.n++; try { const r = body(f.body, { vars: L, own: f.own, up: f.up }); return r instanceof Ret ? r.v : null; } finally { deep.n--; }
    }
    const me = { call: (f, a, k, l) => call(f, a, k, l) };
    function get(n, S, line) {
      for (let s = S; s; s = s.up) { if (s.vars.has(n)) return s.vars.get(n); if (s === S && s.own && s.own.has(n)) fail(`'${n}' is used before it has a value.`, line, "UnboundLocalError"); }
      if (G.has(n)) return G.get(n); if (BI.has(n)) return BI.get(n);
      const all = [...G.keys(), ...BI.keys(), ...(S ? S.vars.keys() : [])], near = all.find((x) => x.toLowerCase() === n.toLowerCase()) || all.find((x) => x.length > 2 && Math.abs(x.length - n.length) < 2 && [...x].filter((c, i) => c !== n[i]).length < 2);
      return fail(`Python does not know the name '${n}'.${near ? ` Did you mean '${near}'?` : n === "math" ? " Add: import math" : MATH.items[n] ? ` Write math.${n}.` : ""}`, line, "NameError");
    }
    function put(t, v, S) {
      if (t.k === "name") { (S && (!S.own || S.own.has(t.n)) ? S.vars : G).set(t.n, v); return; }
      if (t.k === "idx") { const a = ev(t.a, S), l = t.line; if (a instanceof Tup) fail("A tuple cannot be changed. Use a list with [ ].", l); if (!Array.isArray(a) || t.i.k === "slice") fail("Only one place in a list can be changed like this.", l); a[where(a, ev(t.i, S), l)] = v; return; }
      const x = Array.isArray(v) || typeof v === "string" ? iter(v) : fail(`This needs ${t.v.length} values, but got ${kind(v)}.${v === null ? " Check for None first." : ""}`, t.line), s = t.v.findIndex((q) => q.k === "star");
      if (s < 0 ? x.length !== t.v.length : x.length < t.v.length - 1) fail(`The left side has ${t.v.length} names, but the right side has ${x.length} value${x.length === 1 ? "" : "s"}.`, t.line, "ValueError");
      if (s < 0) t.v.forEach((q, i) => put(q, x[i], S)); else { const tail = t.v.length - s - 1; t.v.forEach((q, i) => (i < s ? put(q, x[i], S) : i === s ? put(q.e, Array.from(x.slice(s, x.length - tail)), S) : put(q, x[x.length - t.v.length + i], S))); }
    }
    const where = (a, i, l) => { now = l; const k = int(i, "A position in a list"), n = k < 0 ? k + a.length : k; if (n < 0 || n >= a.length) fail(`There is no position ${k}. This has ${a.length} item${a.length === 1 ? "" : "s"}, and counting starts at 0.`, l, "IndexError"); return n; };
    const METH = {
      append: (a, [v]) => { a.push(v); size(1); return null; }, extend: (a, [v]) => { const x = Array.from(iter(v)); size(a.length + x.length); a.push(...x); return null; }, insert: (a, [i, v]) => { a.splice(int(i, "insert()"), 0, v); return null; }, pop: (a, [i = -1n]) => { if (!a.length) fail("pop() from an empty list.", now, "IndexError"); return a.splice(where(a, i, now), 1)[0]; },
      reverse: (a) => { a.reverse(); return null; }, sort: (a, _, kw) => { const s = sort(a, kw); s.forEach((v, i) => { a[i] = v; }); return null; }, clear: (a) => { a.length = 0; return null; }, copy: (a) => Array.from(a), index: (a, [v]) => { const i = a.findIndex((x) => eq(x, v)); return i < 0 ? fail("index() did not find this value in the list.", now, "ValueError") : I(i); }, count: (a, [v]) => I(a.filter((x) => eq(x, v)).length),
    };
    const SMETH = { join: (s, [v]) => { const r = iter(v).map((x) => (typeof x === "string" ? x : fail("join() only joins text. Use str(...) first."))).join(s); size(r.length); return r; }, upper: (s) => s.toUpperCase(), lower: (s) => s.toLowerCase(), strip: (s) => s.trim(), split: (s, [q = null]) => (q === null ? s.trim().split(/\s+/).filter(Boolean) : s.split(q)), startswith: (s, [q]) => s.startsWith(q), endswith: (s, [q]) => s.endsWith(q), replace: (s, [a, b]) => { const r = s.split(a).join(b); size(r.length); return r; } };

    function ev(e, S) {
      tick(); now = e.line;
      switch (e.k) {
        case "const": return e.v;
        case "name": return get(e.n, S, e.line);
        case "bin": { const a = ev(e.a, S), b = ev(e.b, S); now = e.line; return arith(e.op, a, b); }
        case "neg": { const v = ev(e.e, S); now = e.line; return isInt(v) ? -I(v) : -num(v, "A minus sign"); }
        case "not": return !truth(ev(e.e, S));
        case "and": { const a = ev(e.a, S); return truth(a) ? ev(e.b, S) : a; }
        case "or": { const a = ev(e.a, S); return truth(a) ? a : ev(e.b, S); }
        case "ifexp": return truth(ev(e.c, S)) ? ev(e.a, S) : ev(e.b, S);
        case "cmp": {
          let a = ev(e.a, S);
          for (const [o, x] of e.ops) {
            const b = ev(x, S); now = e.line; let r;
            if (o === "==") r = eq(a, b); else if (o === "!=") r = !eq(a, b); else if (o === "<") r = less(a, b); else if (o === ">") r = less(b, a); else if (o === "<=") r = less(a, b) || eq(a, b); else if (o === ">=") r = less(b, a) || eq(a, b);
            else if (o === "is") r = a === b; else if (o === "is not") r = a !== b; else { const h = typeof b === "string" ? (typeof a === "string" ? b.includes(a) : fail("Only text can be searched for in text.")) : iter(b).some((v) => eq(v, a)); r = o === "in" ? h : !h; }
            if (!r) return false; a = b;
          }
          return true;
        }
        case "tuple": case "list": { const v = []; for (const x of e.v) if (x.k === "star") v.push(...iter(ev(x.e, S), x.line)); else v.push(ev(x, S)); return e.k === "list" ? v : tup(v); }
        case "fstr": return e.v.map((x) => { if (typeof x === "string") return x; const v = ev(x.e, S); return x.eq && !x.spec ? repr(v) : fmt(v, x.spec); }).join("");
        case "lambda": return new Fn({ name: "lambda", ps: e.ps, body: e.body, own: e.own, defs: e.ps.map((q) => (q.d ? ev(q.d, S) : undefined)), up: S, run: me });
        case "comp": { const v = [], s = { vars: new Map(), own: null, up: S }; const go = (i) => { if (i === e.fors.length) { v.push(ev(e.e, s)); return; } const c = e.fors[i]; for (const x of Array.from(iter(ev(c.it, s), e.line))) { tick(); put(c.to, x, s); if (c.ifs.every((q) => truth(ev(q, s)))) go(i + 1); } }; go(0); return v; }
        case "idx": {
          const a = ev(e.a, S); if (!Array.isArray(a) && typeof a !== "string") fail(`Square brackets look into a list, but this is ${kind(a)}.${a === null ? " Check for None first." : ""}`, e.line);
          if (e.i.k === "slice") { const n = a.length, st = e.i.st ? int(ev(e.i.st, S), "A slice") : 1; if (!st) fail("A slice cannot take steps of 0.", e.line, "ValueError"); const pos = (x, d) => { const v = x && ev(x, S); if (v === null || v === undefined) return d; const k = int(v, "A slice"); return Math.max(st < 0 ? -1 : 0, Math.min(st < 0 ? n - 1 : n, k < 0 ? k + n : k)); }, lo = pos(e.i.lo, st < 0 ? n - 1 : 0), hi = pos(e.i.hi, st < 0 ? -1 : n), r = []; for (let i = lo; st > 0 ? i < hi : i > hi; i += st) r.push(a[i]); return typeof a === "string" ? r.join("") : a instanceof Tup ? tup(r) : r; }
          return a[where(a, ev(e.i, S), e.line)];
        }
        case "attr": { const a = ev(e.a, S); now = e.line; if (a instanceof Mod) return Object.hasOwn(a.items, e.n) ? a.items[e.n] : fail(`The ${a.name} module has no '${e.n}' here.`, e.line, "AttributeError"); const T = typeof a === "string" ? SMETH : Array.isArray(a) ? METH : null; if (T && Object.hasOwn(T, e.n) && !(a instanceof Tup && !["index", "count"].includes(e.n))) return new Native(e.n, (v, kw) => T[e.n](a, v, kw)); return fail(`${kind(a)[0].toUpperCase() + kind(a).slice(1)} has no '${e.n}'.`, e.line, "AttributeError"); }
        case "call": { const f = ev(e.f, S), v = [], kw = {}; for (const x of e.args) if (x.k === "star") v.push(...iter(ev(x.e, S), x.line)); else v.push(ev(x, S)); for (const [k, x] of e.kw) kw[k] = ev(x, S); return call(f, v, kw, e.line); }
      }
      return fail("This is not part of the workbench.", e.line);
    }
    const module = (n, l) => (n === "math" ? MATH : fail(`This workbench only has the math module, not '${n}'.`, l, "ImportError"));
    const set = (n, v, S) => put({ k: "name", n }, v, S);
    function body(b, S) {
      for (const s of b) {
        tick(); now = s.line; let r;
        switch (s.k) {
          case "expr": ev(s.e, S); break; case "pass": case "global": break; case "break": return BREAK; case "continue": return CONT;
          case "set": { const v = ev(s.e, S); for (const t of s.to) put(t, v, S); break; }
          case "aug": { const a = ev(s.to, S), b2 = ev(s.e, S); now = s.line; if (s.op === "+" && Array.isArray(a) && !(a instanceof Tup)) { const x = Array.from(iter(b2)); size(a.length + x.length); a.push(...x); put(s.to, a, S); } else put(s.to, arith(s.op, a, b2), S); break; }
          case "return": return new Ret(s.e ? ev(s.e, S) : null);
          case "def": set(s.name, new Fn({ name: s.name, ps: s.ps, body: s.body, own: s.own, defs: s.ps.map((q) => (q.d ? ev(q.d, S) : undefined)), up: S, run: me }), S); break;
          case "if": { let hit = false; for (const [c, x] of s.arms) if (truth(ev(c, S))) { hit = true; r = body(x, S); break; } if (!hit && s.other) r = body(s.other, S); if (r) return r; break; }
          case "while": { let cut = false; while (truth(ev(s.c, S))) { r = body(s.body, S); if (r === BREAK) { cut = true; break; } if (r instanceof Ret) return r; } if (!cut && s.other) { r = body(s.other, S); if (r) return r; } break; }
          case "for": { let cut = false; const it = iter(ev(s.it, S), s.line); for (let i = 0; i < it.length; i++) { tick(); put(s.to, it[i], S); r = body(s.body, S); if (r === BREAK) { cut = true; break; } if (r instanceof Ret) return r; } if (!cut && s.other) { r = body(s.other, S); if (r) return r; } break; }
          case "assert": if (!truth(ev(s.e, S))) { const m = s.msg ? str(ev(s.msg, S)) : ""; throw new Err(m ? `Assertion failed: ${m}` : "This assertion is not true.", s.line, "AssertionError"); } break;
          case "import": set(s.as, module(s.m, s.line), S); break;
          case "from": { const m = module(s.m, s.line); for (const [a, as] of s.v === "*" ? Object.keys(m.items).map((x) => [x, x]) : s.v) set(as, Object.hasOwn(m.items, a) ? m.items[a] : fail(`The math module has no '${a}' here.`, s.line, "ImportError"), S); break; }
        }
      }
      return null;
    }
    const guard = (f) => { try { return f(); } catch (e) { if (e instanceof RangeError) throw new Err("This is nested too deeply.", now, "RecursionError"); throw e; } };
    for (const [k, v] of Object.entries(o.give || {})) G.set(k, v instanceof Native || v instanceof Fn ? v : toPy(v));
    if (o.math) G.set("math", MATH);
    const tree = guard(() => parse(src));
    for (const s of tree) if (["return", "break", "continue"].includes(s.k)) throw new Err(`'${s.k}' only works inside ${s.k === "return" ? "a function. Check the spaces at the start of the line" : "a loop"}.`, s.line, "SyntaxError");
    guard(() => body(tree, null));
    return {
      has: (n) => G.get(n) instanceof Fn, value: (n) => G.get(n), get out() { return out; }, clear: () => { out = ""; }, budget,
      raw: (n, args, kw = {}) => guard(() => { deep.n = 0; return call(G.get(n), args, kw, 0); }),
      call: (n, args) => guard(() => { budget.left = o.steps || MAX; deep.n = 0; return fromPy(call(G.get(n), args.map(toPy), {}, 0)); }),
      /* the same function, for use inside another run: it keeps its own names, and its errors point at the caller */
      lend: (n) => new Native(n, (args, kw) => { try { return call(G.get(n), args, kw, 0); } catch (e) { if (e instanceof Err) e.inside = n; throw e; } }),
    };
  }
  return { run, parse, Err, native: (n, f) => new Native(n, f), tuple: (a) => { a = [...a]; a.tuple = true; return a; }, toPy, fromPy, repr, MAX };
})();
