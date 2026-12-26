{
const $ = s => document.querySelector(s), main = $("#main");
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
// নিজের content-এর markup → HTML
const fmt = s => esc(s).replace(/\^\{(.+?)\}/g, "<sup>$1</sup>").replace(/_\{(.+?)\}/g, "<sub>$1</sub>")
  .replace(/\[\[(.+?)\/\/(.+?)\]\]/g, '<span class="f"><i>$1</i><i>$2</i></span>').replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const DAY = 864e5, IV = [0, 1, 3, 7, 16, 35, 70];
const dstr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const midnight = (n = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return +d; };
const N = x => Number(x) || 0;

// ---------- saved data: device-এ copy + db-তে sync, নতুন t জেতে ----------
const COLS = ["cards", "qs", "days", "tests", "meta", "books", "log"];
const S = ls.get("gre.data", {}); COLS.forEach(c => S[c] ??= {});
const dev = ls.get("gre.dev", null) || Math.random().toString(36).slice(2, 8); ls.set("gre.dev", dev);
let db = null, busy = false; const queue = new Map();
const status = t => { const e = $("#sync"); e.textContent = { "Sync আবার চেষ্টা করছে": "Syncing again", "এই device-এ save আছে, sync হয়নি": "Saved on this device, not synced", "এই device-এ save আছে, sync বন্ধ": "Saved on this device" }[t] ?? t; };
const saveLocal = () => ls.set("gre.data", S);
function put(col, id, o) { o.t = Date.now(); S[col][id] = o; saveLocal(); push(col, id); }
function push(col, id) { if (!db) return; queue.set(col + "/" + id, [col, id]); drain(); }
async function drain() {
  if (busy) return; busy = true; let fails = 0;
  while (queue.size) {
    const [k, [col, id]] = queue.entries().next().value; queue.delete(k);
    try { await db.doc(col + "/" + id.replace("~", "__")).set(JSON.parse(JSON.stringify(S[col][id]))); fails = 0; }
    catch (e) {
      if (["resource_exhausted", "unavailable"].includes(e?.code) && ++fails < 6) { if (!queue.has(k)) queue.set(k, [col, id]); status("Sync আবার চেষ্টা করছে"); await new Promise(r => setTimeout(r, 1500 * fails)); }
      else { status("এই device-এ save আছে, sync হয়নি"); busy = false; return; }
    }
  }
  busy = false; status("");
}
async function connect() {
  status("");
  try { db = await window.claude?.use?.("db") || null; } catch { db = null; }
  if (!db) { status(""); return; }
  for (const col of COLS) {
    let first = true;
    db.collection(col).onSnapshot(snap => {
      let ch = false; const there = {};
      for (const d of snap.docs) {
        const v = d.data(), id = d.id.replace("__", "~"); there[id] = N(v.t);
        if (N(v.t) > N(S[col][id]?.t)) { S[col][id] = JSON.parse(JSON.stringify(v)); ch = true; }
      }
      if (first && !snap.metadata.fromCache) { first = false; for (const id in S[col]) if (N(S[col][id].t) > (there[id] || 0)) push(col, id); if (!queue.size) status(""); }
      if (ch) { saveLocal(); soft(); }
    }, () => status("এই device-এ save আছে, sync বন্ধ"));
  }
}
const cfg = () => ({ per: 15, exam: "", ...S.meta.settings });
function count(f, ok, k) { const id = dstr() + "_" + dev, o = { d: dstr(), w: 0, q: 0, ok: 0, ...S.days[id] }; o[f] = N(o[f]) + 1; if (k) o[k] = N(o[k]) + 1; if (ok) o.ok++; put("days", id, o); }
const day = d => Object.entries(S.days).filter(([k]) => k.startsWith(d)).reduce((a, [, o]) => ({ w: a.w + N(o.w), q: a.q + N(o.q) }), { w: 0, q: 0 });
function streak() { let n = 0, d = new Date(); const on = x => { const v = day(dstr(x)); return v.w + v.q > 0; }; if (!on(d)) d.setDate(d.getDate() - 1); while (on(d)) { n++; d.setDate(d.getDate() - 1); } return n; }

// ---------- flashcards ----------
const card = w => { const c = S.cards[w]; return c && c.n ? c : null; };
const newToday = () => WORDS.filter(o => card(o.w)?.f === dstr()).length;
let cur = null, open = false, undo = null, extra = 0;
function plan() { const now = Date.now(), due = WORDS.filter(o => card(o.w) && N(card(o.w).d) <= now).sort((a, b) => card(a.w).d - card(b.w).d), left = Math.max(0, perDay() + extra - newToday()), fresh = WORDS.filter(o => !card(o.w)).slice(0, left), again = WORDS.filter(o => card(o.w)?.b === 0 && card(o.w).d > now); return { due, fresh, again }; }
function nextCard(scope) {
  if (scope) { const c = scope.map(w => W[w]); return c.find(o => !card(o.w)) || c.filter(o => card(o.w).b === 0 || card(o.w).d <= Date.now()).sort((a, b) => card(a.w).d - card(b.w).d)[0] || null; }
  const p = plan(); return p.due[0] || p.fresh[0] || p.again.sort((a, b) => card(a.w).d - card(b.w).d)[0] || null;
}
function after(w, g) { const c = card(w); if (g === 0) return 0; if (g === 1) return Math.max(1, (c?.b || 1) - 1); return c ? Math.min(6, c.b + 1) : 2; }
function setCard(w, g) { const c = S.cards[w] || {}, b = after(w, g); put("cards", w, { b, d: b ? midnight(IV[b]) : Date.now() + 6e5, f: c.n ? c.f : dstr(), n: N(c.n) + 1, l: N(c.l) + (g === 0 ? 1 : 0), ...(c.x ? { x: c.x } : {}) }); }
const gap = b => b ? IV[b] + (IV[b] === 1 ? " day" : " days") : "10 min";
const exHtml = (o, hide) => esc(o.ex).replace(/\*(.+?)\*/, hide ? "<b>________</b>" : "<mark>$1</mark>");
const syn = w => { const g = GROUPS.find(g => g.id === wOf(w).g); return [...new Set(g.same.filter(s => s.includes(w)).flat())].filter(x => x !== w); };

// ---------- topic figures ----------
const FIG = {
  dept: () => `<div style="overflow-x:auto"><table class="tb" lang="en"><thead><tr><th>Department</th><th>Students</th><th>Percent female</th></tr></thead><tbody><tr><td>Science</td><td>400</td><td>45%</td></tr><tr><td>Arts</td><td>250</td><td>60%</td></tr><tr><td>Business</td><td>350</td><td>40%</td></tr></tbody></table></div>`,
  bars: () => `<svg class="fig" viewBox="0 0 460 250" role="img" aria-label="বছরে বিক্রি, হাজার টাকায়: 2021 100, 2022 120, 2023 150, 2024 135, 2025 180"><text x="0" y="16">Yearly sales (thousands of taka)</text>${[[2021, 100], [2022, 120], [2023, 150], [2024, 135], [2025, 180]].map(([y, v], i) => `<rect x="${20 + i * 88}" y="${220 - v}" width="60" height="${v}" rx="4" fill="var(--pink)"/><text x="${50 + i * 88}" y="${212 - v}" text-anchor="middle">${v}</text><text x="${50 + i * 88}" y="240" text-anchor="middle">${y}</text>`).join("")}</svg>`,
  tri: () => `<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="45-45-90 আর 30-60-90 triangle"><g fill="var(--panel)" stroke="var(--link)" stroke-width="3" stroke-linejoin="round"><path d="M30 170V40L160 170Z"/><path d="M240 170V60L430 170Z"/><path d="M30 156h14v14M240 156h14v14" fill="none" stroke-width="2"/></g><text x="12" y="110">1</text><text x="88" y="192">1</text><text x="104" y="98">√2</text><text x="34" y="72">45°</text><text x="108" y="163">45°</text><text x="222" y="120">1</text><text x="325" y="192">√3</text><text x="345" y="106">2</text><text x="246" y="92">60°</text><text x="368" y="163">30°</text></svg>`,
  sector: () => `<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="60 degree sector, বৃত্তের ছয় ভাগের এক ভাগ"><circle cx="120" cy="110" r="95" fill="var(--panel)" stroke="var(--link)" stroke-width="3"/><path d="M120 110H215A95 95 0 0 0 167.5 27.7Z" fill="var(--gold)" stroke="var(--link)" stroke-width="3"/><g><text x="134" y="102" style="fill:#10282d">60°</text><text x="160" y="128">r</text><text x="235" y="70">Sector = 60/360 = বৃত্তের 1/6</text><text x="235" y="98">Arc = 2πr-এর 1/6</text><text x="235" y="126">Area = πr²-এর 1/6</text></g></svg>`,
  slope: () => `<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="slope মানে rise ভাগ run"><path d="M30 190H440M60 210V10" stroke="var(--soft)" stroke-width="2"/><path d="M80 180L380 30" stroke="var(--pink)" stroke-width="4"/><path d="M140 150H300V70" fill="none" stroke="var(--link)" stroke-width="3" stroke-dasharray="6 5"/><circle cx="140" cy="150" r="6" fill="var(--link)"/><circle cx="300" cy="70" r="6" fill="var(--link)"/><text x="190" y="172">run (x-এর বদল)</text><text x="310" y="116">rise (y-এর বদল)</text></svg>`,
  normal: () => { const X = z => 230 + z * 62, Y = z => 170 - 140 * Math.exp(-(z ** 2) / 2), area = (a, b, f) => { let d = `M${X(a)} 170`; for (let z = a; z <= b + .001; z += .1) d += `L${X(z).toFixed(1)} ${Y(z).toFixed(1)}`; return `<path d="${d}L${X(b)} 170Z" fill="${f}"/>`; };
    return `<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="Normal curve: 34, 14, 2 percent">${area(-3, 3, "var(--line)")}${area(-2, 2, "#ff9cc0")}${area(-1, 1, "var(--gold)")}<g text-anchor="middle"><text x="${X(-.5)}" y="140" style="fill:#10282d">34%</text><text x="${X(.5)}" y="140" style="fill:#10282d">34%</text><text x="${X(-1.4)}" y="160" style="fill:#10282d">14%</text><text x="${X(1.4)}" y="160" style="fill:#10282d">14%</text>${[-2, -1, 0, 1, 2].map(z => `<text x="${X(z)}" y="192">${z ? (z > 0 ? "+" : "−") + Math.abs(z) + " SD" : "mean"}</text>`).join("")}</g></svg>`; },
};
Object.assign(FIG, QF);
const LMAP = () => argMap(["Café-তে সবসময় ভিড়","ভিড় থাকলেই লাভ হয়","Café-টা লাভ করছে"]);

// ---------- stats ----------
const acc = t => { let n = 0, ok = 0; for (const id in S.qs) if (id === "gen-" + t || Q[id]?.t === t) { n += N(S.qs[id].n); ok += N(S.qs[id].ok); } return { n, ok, p: n ? Math.round(100 * ok / n) : null }; };
const ALLQ = [...QS, ...VQ];
const wrongQ = () => ALLQ.filter(q => S.qs[q.id]?.last === 0), wrongW = () => WORDS.filter(o => card(o.w)?.b === 0);
const known = () => WORDS.filter(o => N(card(o.w)?.b) >= 3).length;
const base = t => T[t]?.v ? "#verbal-" : "#quant-";
const nextTopic = (L = TOPICS) => L.find(t => acc(t.id).n < 5) || L.slice().sort((a, b) => acc(a.id).p - acc(b.id).p)[0];

// ---------- question sessions ----------
let X = ls.get("gre.sess", null); if (X && !(Array.isArray(X.qs) && X.qs.length)) X = null;
const saveX = () => ls.set("gre.sess", X);
let calcOpen = false, calcV = "", tick = null;
function start(o) { X = { i: 0, ans: o.qs.map(() => null), done: o.qs.map(() => null), flag: {}, cut: {}, ...o }; calcOpen = false; calcV = ""; saveX(); if (location.hash === "#play") { render(); scrollTo(0, 0); } else location.hash = "play"; }
function wordQ(o, mode) {
  if (mode === "blank" && (!o.ex || /_{3}/.test(o.ex))) mode = "mean"; const pool = WORDS.filter(x => x !== o && (x.g !== o.g || o.g === "mine")), others = shuf(pool.filter(x => x.pos === o.pos)), four = [...others, ...shuf(pool.filter(x => x.pos !== o.pos))].slice(0, 4);
  if (mode === "syn") { const s = syn(o.w).filter(x => W[x]); if (!s.length) return null; const r = pick(s), op = shuf([r, ...four.map(x => x.w)]); return { w: o.w, k: "mc", head: o.w, q: "Which word means almost the same?", o: op, a: op.indexOf(r) }; }
  if (mode === "blank") { const op = shuf([o.w, ...four.map(x => x.w)]); return { w: o.w, k: "mc", q: "Which word fits the blank best?\n\n" + o.ex.replace(/\*.+?\*/, "________"), o: op, a: op.indexOf(o.w) }; }
  const op = shuf([o.bn, ...four.map(x => x.bn)]); return { w: o.w, k: "mc", head: o.w, q: "Choose the meaning.", o: op, a: op.indexOf(o.bn) };
}
const quizOf = (list, n) => shuf(list).slice(0, n).map((o, i) => wordQ(o, ["mean", "blank", "syn"][i % 3]) || wordQ(o, "blank"));
function parseNum(s) { s = String(s).replace(/[০-৯]/g, d => d.charCodeAt(0) - 2534).replace(/[−–]/g, "-").replace(/[,$%\s]/g, "").replace(/^(\d{1,2}):(\d\d)(?:[ap]\.?m\.?)?$/i, (_, h, m) => `${+h * 60 + +m}/60`); const m = s.match(/^(-?\d*\.?\d+)(?:\/(-?\d*\.?\d+))?$/); return m ? (m[2] ? m[1] / m[2] : +m[1]) : NaN; }
const has = (a, q) => q?.k === "tc" ? Array.isArray(a) && q.a.every((_, i) => a[i] != null) : q?.k === "se" ? Array.isArray(a) && a.length === 2 : Array.isArray(a) ? a.length > 0 : a != null && a !== "";
function right(q, a) { if (!has(a, q)) return false; if (q.k === "tc") return q.a.every((x, i) => a[i] === x); if (q.k === "ne") return Math.abs(parseNum(a) - parseNum(q.a)) < 1e-6; if (q.k === "ms" || q.k === "se") return a.length === q.a.length && q.a.every(x => a.includes(x)); return a === q.a; }
const vk = q => T[q.t]?.v || q.y && !/^(qc|ps|di)$/.test(q.y) ? "v" : "m";
function record(q, ok) {
  logRec(q, ok);
  if (q.bk) return bookRec(q, ok);
  if (q.w) { if (!ok) setCard(q.w, 0); else if (!card(q.w)) setCard(q.w, 1); count("w", ok); return; }
  const o = { n: 0, ok: 0, ...S.qs[q.id] }; o.n++; if (ok) o.ok++; o.last = ok ? 1 : 0; put("qs", q.id, o); count("q", ok, vk(q));
}
// প্রতি প্রশ্নে কত সময় গেল
const mmss = ms => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
// Practice Test: দুই section মিলিয়ে 130-170 score
function secScore() { const id = X.qs[0].bk, S2 = SEC[id]; if (!S2) return ""; const n = s => [...s].filter(c => c === "1").length, a = n(bres(id)), o = bres(S2.w), full = !o.includes("0");
  const z = full && SC[S2.c][a + n(o)], vq = S2.c.at(-1) === "q" ? "Quant" : "Verbal";
  return `<div class="band"><div class="in">${full ? `<div class="scb"><div><p class="soft">${vq} score</p><h2 class="scx">${z}</h2></div><div><p>${a + n(o)} of 50 correct in the two sections. The score comes from the table in the book.</p><div class="goalb" role="img" aria-label="${z} on a scale from 130 to 170"><i style="width:${100 * (z - 130) / 40}%"></i><u style="left:87.5%"></u><small class="sc0">130</small><small style="left:87.5%">165</small><small class="sc1">170</small></div><p>${z < 165 ? `<b>${165 - z} point${z === 164 ? "" : "s"}</b> to 165, half of your goal of 330.` : "<b>You reached 165</b>, half of your goal of 330."}</p></div></div>` : `<p>A score needs both sections. Finish <a href="#set-${S2.w}">${setOf(S2.w).x[3]}</a> to see your score.</p>`}</div></div>`; }
function check() { const q = X.qs[X.i]; if (!has(X.ans[X.i], q) || X.done[X.i] !== null) return; lap(); const ok = right(q, X.ans[X.i]); X.done[X.i] = ok; saveX(); record(q, ok); render(); $("[data-a=next]")?.focus({ preventScroll: true }); }
function finish() {
  if (X.over) return; X.over = true; lap(); clearInterval(tick);
  if (X.test) { X.qs.forEach((q, i) => { X.done[i] = right(q, X.ans[i]); if (has(X.ans[i], q)) record(q, X.done[i]); else if (!q.gen) record(q, false); });
    if (X.mock != null) return mockSec();
    put("tests", String(Date.now()), { n: X.qs.length, ok: X.done.filter(Boolean).length, name: X.title, used: Math.min(X.secs, Math.round((Date.now() - X.from) / 1000)), d: dstr() }); }
  saveX(); render(); scrollTo(0, 0);
}
function buildTest(n, lv) {
  const LQ = QS.filter(q => !lv || (lv === 1 ? q.d < 3 : q.d === lv));
  const rank = q => N(S.qs[q.id]?.t) / 1e13 + Math.random() * .02 - (S.qs[q.id] ? 0 : 1), pool = LQ.sort((a, b) => (lv === 1 ? a.d - b.d : 0) || rank(a) - rank(b)), take = (f, k) => pool.filter(f).slice(0, k);
  const qc = take(q => q.k === "qc" && q.t !== "data", Math.round(n / 3)), di = n > 6 ? take(q => q.t === "data", 2) : [], g = lv ? [] : shuf(TOPICS).slice(0, Math.round(n / 5)).map(t => makeQ(t.id));
  const rest = take(q => q.k !== "qc" && q.t !== "data", n - qc.length - di.length - g.length);
  return [...qc, ...shuf([...rest, ...g]), ...di];
}
function buildVerbal(n, lv) {
  const V = VQ.filter(q => !lv || (lv === 1 ? q.d < 3 : q.d === lv));
  const rank = new Map(V.map(q => [q, N(S.qs[q.id]?.t) / 1e13 + Math.random() * .02 - (S.qs[q.id] ? 0 : 1)])), by = L => L.slice().sort((a, b) => (lv === 1 ? a.d - b.d : 0) || rank.get(a) - rank.get(b)), nr = Math.floor(n / 2);
  const ps = shuf(Object.keys(PASS).filter(p => V.some(q => q.p === p))).sort((a, b) => Math.min(...V.filter(q => q.p === a).map(q => rank.get(q))) - Math.min(...V.filter(q => q.p === b).map(q => rank.get(q))));
  const rc = ps.flatMap(p => V.filter(q => q.p === p)).slice(0, nr), ns = Math.round(n / 4), nt = n - rc.length - ns, t1 = Math.ceil(nt / 2);
  const one = by(V.filter(q => q.t === "tc")).slice(0, t1), mul = by(V.filter(q => q.t === "tcm")).slice(0, nt - t1), se = by(V.filter(q => q.t === "se")).slice(0, ns), cut = rc.findIndex((q, i) => i >= nr / 2 && q.p !== rc[i - 1]?.p);
  return cut > 0 ? [...one, ...mul, ...rc.slice(0, cut), ...se, ...rc.slice(cut)] : [...one, ...mul, ...rc, ...se];
}
function vprac(t) {
  const last = q => N(S.qs[q.id]?.t), L = VQ.filter(q => q.t === t); let qs;
  if (t === "rc" || t === "logic") { const ps = Object.keys(PASS).filter(p => L.some(q => q.p === p)).sort((a, b) => Math.max(...L.filter(q => q.p === a).map(last)) - Math.max(...L.filter(q => q.p === b).map(last))); qs = ps.slice(0, t === "logic" ? 5 : 3).flatMap(p => L.filter(q => q.p === p)); }
  else qs = L.slice().sort((a, b) => last(a) - last(b) || a.d - b.d).slice(0, 6);
  start({ title: T[t].en, back: "#verbal-" + t, again: ["vprac", t], qs });
}
const wordExp = w => `<b lang="en">${w}</b>: ${esc(W[w].bn)}<br><span lang="en">${esc(W[w].en)}</span><br><span lang="en">${exHtml(W[w])}</span>`;
const rom = ["i", "ii", "iii"];
const KIND = { op: "Exercise", tc: "Text Completion", se: "Sentence Equivalence", qc: "Quantitative Comparison", ne: "Numeric Entry", ms: "Multiple Answer", mc: "Problem Solving" };
const kindOf = q => q.y ? BY[q.y] : VC.has(q.bk) ? "Vocabulary" : q.k === "op" ? AW.has(q.bk) ? "Analytical Writing" : WR.has(q.bk) ? "Writing Exercise" : "Exercise" : q.bk && q.p && !T[q.t]?.v ? "Data Interpretation" : q.bk && q.k === "mc" && T[q.t]?.v ? q.t === "logic" ? "Argument" : "Reading Comprehension" : q.w ? "Vocabulary" : q.k === "ss" ? "Select in Passage" : q.t === "logic" ? "Argument" : q.p ? "Reading Comprehension" : KIND[q.k];
const ask4 = q => q.y === "an" ? "Choose the pair with the most similar relationship." : q.y === "at" ? "Choose the word or phrase most nearly opposite in meaning." : q.y === "sc" ? "Choose the words that best complete the sentence." : q.w || q.k === "op" ? "" : q.k === "tc" ? q.o.length > 1 ? "Select one entry for each blank." : "Select one entry for the blank." : q.k === "se" ? "Select the two choices that complete the sentence and give it the same meaning." : q.k === "ms" ? "Select all that apply." : q.k === "ss" ? "Click a sentence in the passage." : q.k === "ne" ? /:/.test(q.a) ? "Enter a time, such as 3:45." : "Enter your answer as a number or a fraction." : q.k === "qc" ? "Compare Quantity A and Quantity B." : "Select one answer choice.";
// বাছা শব্দ বাক্যের ফাঁকা জায়গায় বসে যায়
const qText = (q, i, show) => { const a = X?.ans[i];
  const un = t => q.bk ? txt(t) : t, fill = b => { if (q.k === "tc") return a?.[b] == null ? "" : un(q.o[b][a[b]]); if (q.k === "se") return (a || []).map(j => un(q.o[j])).join(" / "); return ""; };
  const ans = b => q.k === "tc" ? un(q.o[b][q.a[b]]) : q.a.map(j => un(q.o[j])).join(" / ");
  const slot = b => { const t = fill(b); return show ? `<span class="slot ok">${esc(ans(b))}</span>` : `<span class="slot${t ? " on" : ""}">${t ? esc(t) : q.k === "tc" && q.o.length > 1 ? `(${rom[b]})` : '<span class="vh">blank</span>'}</span>`; };
  if (q.bk) { let b = 0; return q.k === "tc" || q.k === "se" ? q.h.replace(/(?:\(i{1,3}\)\s*)?_{3,}/g, () => slot(q.k === "tc" ? Math.min(b++, q.o.length - 1) : 0)) : q.h; }
  return fmt(q.q).replace(/\{(\d)\}/g, (_, d) => slot(d - 1)).replace(/_{4,}/g, () => q.w && show ? `<span class="slot ok">${q.w}</span>` : '<span class="slot"><span class="vh">blank</span></span>'); };
// Passage: select-in-passage হলে বাক্য বাছা যায়; উত্তরের পরে প্রমাণ আর সিদ্ধান্তের বাক্যে দাগ পড়ে
function passHtml(q, i, show) {
  if (q.bk) return bookPass(q, i, show);
  const p = PASS[q.p], ss = q.k === "ss", a = X.ans[i], ev = q.ev || [], cn = q.t === "logic" || p.m ? p.c || [] : [], isA = q.o?.some(t => /boldface/.test(t)) || /boldface/.test(q.q);
  let n = 0; const body = sents(q.p).map(L => `<p>${L.map(s => { const j = n++, c = show && ss ? (j === q.a ? "right" : j === a ? "wrong" : "") : show ? (cn.includes(j) ? "cn" : (p.e || ev).includes(j) ? "ev" : "") : ss && j === a ? "on" : "", t = isA && p.b?.includes(j) ? `<b>${esc(s)}</b>` : esc(s);
    return ss && !show ? `<span role="button" tabindex="0" data-a="opt" data-v="${j}" aria-pressed="${j === a}" class="st ${c}">${t}</span>` : c ? `<span class="${c}">${t}${ss ? `<span class="vh"> (${j === q.a ? "সঠিক উত্তর" : "আপনার উত্তর"})</span>` : ""}</span>` : t; }).join(" ")}</p>`).join("");
  const has = c => body.includes(`<span class="${c}">`);
  return `<div class="pass${ss ? " ss" : ""}" lang="en">${body}</div>${has("ev") || has("cn") ? `<p class="lg">${has("ev") ? `<span class="ev">প্রমাণ</span>` : ""}${has("cn") ? `<span class="cn">সিদ্ধান্ত</span>` : ""}</p>` : ""}`;
}
// যুক্তির মানচিত্র: প্রমাণ → ফাঁক → সিদ্ধান্ত
const argMap = m => `<ol class="amap"><li><b>প্রমাণ</b><span>${esc(m[0])}</span></li><li class="gap"><b>ধরে নেওয়া হয়েছে</b><span>${esc(m[1])}</span></li><li><b>সিদ্ধান্ত</b><span>${esc(m[2])}</span></li></ol>`;
const mean4 = t => { const z = String(t).toLowerCase().replace(/^(an?|the) /, ""), o = wOf(FM.get(z) || z); return o ? `<small lang="bn">${esc(o.bn)}</small>` : ""; };
// একটা option: গোল মানে একটাই উত্তর, চারকোনা মানে একাধিক (আসল GRE-র মতো)
function optHtml(q, i, v, html, on, ok, show, raw) {
  const cut = !!X.cut?.[i]?.includes(String(v)), n = String(v).split("-").pop(), sq = q.k === "se" || q.k === "ms", multi = q.k === "tc" && q.o.length > 1;
  return `<div class="op${show ? ok ? " right" : on ? " wrong" : " dim" : on ? " on" : cut ? " cut" : ""}"><button data-a="opt" data-v="${v}" aria-pressed="${on}" ${show ? "disabled" : ""}><i class="k${sq ? " sq" : ""}" aria-hidden="true">${show && ok ? "✓" : show && on ? "✕" : "ABCDEFGHIJ"[n]}</i><span class="t">${html}${show && raw ? mean4(raw) : ""}${show && (ok || on) ? `<span class="vh"> (${ok ? "correct answer" : "your answer"})</span>` : ""}</span></button>${show || multi || q.w ? "" : `<button class="x" data-a="cut" data-v="${v}" aria-pressed="${cut}" aria-label="Cross out ${"ABCDEFGHIJ"[n]}" title="Cross out"><s aria-hidden="true">abc</s></button>`}</div>`;
}
function answers(q, i, show) { const a = X.ans[i];
  if (q.k === "ne") return `<label class="ne"><span lang="en">Your answer</span><input id="ne" autocomplete="off" inputmode="text" value="${esc(a ?? "")}" ${show ? "disabled" : ""}>${q.u?.[1] ? `<i class="un">${esc(q.u[1])}</i>` : ""}${q.u?.[0] ? `<i class="un">dollars</i>` : ""}</label>`;
  if (q.k === "ss") return show || a == null ? "" : `<p class="picked">Sentence ${a + 1} selected</p>`;
  if (q.k === "tc") return `<div class="cols n${q.o.length}${q.o.length === 2 && q.o.flat().some(t => txt(t).split(/[\s-]/).some(w => w.length > 11)) ? " lw" : ""}">${q.o.map((L, b) => `<div class="opts">${q.o.length > 1 ? `<h4 lang="en">Blank (${rom[b]})</h4>` : ""}${L.map((t, j) => optHtml(q, i, b + "-" + j, q.bk ? t : esc(t), a?.[b] === j, q.a[b] === j, show, q.bk ? txt(t) : t)).join("")}</div>`).join("")}</div>`;
  if (q.k === "op") return opHtml(q, i, show);
  const L = q.k === "qc" ? QC : q.o;
  return `<div class="opts"${q.w && /[ঀ-৿]/.test(L[0]) ? ' lang="bn"' : ' lang="en"'}>${L.map((t, j) => optHtml(q, i, j, q.bk && q.k !== "qc" ? t : fmt(t), Array.isArray(a) ? a.includes(j) : a === j, [].concat(q.a).includes(j), show, q.k === "se" || q.w ? q.bk ? txt(t) : t : "")).join("")}</div>`;
}
const stem = (q, i, show) => `${q.fig ? `<div class="figbox">${FIG[q.fig]()}</div>` : ""}<div class="q${(q.bk ? txt(q.h) : q.q).length > 330 ? " long" : ""}${q.bk ? " bkq" : ""}" lang="en">${q.head ? `<span class="word">${q.head}</span>` : ""}${qText(q, i, show)}</div>${q.k === "qc" ? `<div class="ab" lang="en"><div><small>Quantity A</small><span>${q.bk ? q.A : fmt(q.A)}</span></div><div><small>Quantity B</small><span>${q.bk ? q.B : fmt(q.B)}</span></div></div>` : ""}`;
const expl = (q, ok) => q.bk ? bookExp(q, ok) : `<div class="exp ${ok ? "y" : "n"}"><b class="vd">ব্যাখ্যা</b>${!ok && q.k === "ne" ? `<p>সঠিক উত্তর: <b>${fmt(q.a)}</b></p>` : ""}<p>${q.w ? wordExp(q.w) : fmt(q.e)}</p>${q.p && PASS[q.p].m ? argMap(PASS[q.p].m) : ""}${!ok && !q.w ? `<a href="${base(q.t)}${q.t}">${T[q.t].en} lesson</a>` : ""}</div>`;
// ---------- বইয়ের প্রশ্ন ----------
// AW = essay, WR = বাক্য ঠিক করার exercise
const AW = new Set(["og-30", "ev-208", "paper-35", "kaplan-597", "kaplan-634", "magoosh-345", "magoosh-352"]), WR = new Set(["kaplan-680", "kaplan-693", "kaplan-706"]);
const VC = new Set(["kaplan-538", "kaplan-559", "kaplan-574"]);
const lvOf = (id, n) => id.startsWith("big-") ? "" : (LV[id] || []).reduce((a, [s, t]) => s <= n ? t : a, "");
// কতটা কঠিন, বইয়ে যেমন লেখা (d: 1 থেকে 4)
const DN = ["", "Easy", "Medium", "Hard", "Very Hard"], dm = d => `<span class="dm" aria-hidden="true">${[1, 2, 3, 4].map(k => `<i${k <= d ? ' class="o"' : ""}></i>`).join("")}</span>`;
const isArg = q => q.bk === "kaplan-634" || q.bk === "ev-208" && q.n > 2 || q.bk === "paper-35" && q.n === 2 || q.bk === "magoosh-352" && q.n === 2 || q.bk === "magoosh-345" && (q.n === 2 || q.n > 4);
const mgV = id => /-(240|266|293|363|381)$/.test(id), MGS = Object.keys(BKM).filter(k => k.startsWith("magoosh-") && BKM[k].q[0].d);
// একটা level-এর সব প্রশ্ন, পুরো Magoosh বই থেকে (practice test বাদে)
const mgPool = (v, d) => MGS.filter(k => mgV(k) === v && !TM[k]).flatMap(k => { const r = bres(k); return BKM[k].q.flatMap((q, i) => q.d === d ? [{ id: k, n: i + 1, r: r[i] }] : []); });
const mgLevels = () => `<div class="band"><div class="in"><h2>Level বেছে practice</h2><p class="soft">পুরো বই থেকে একই রকম কঠিন 10টা প্রশ্ন। না করা প্রশ্ন আগে আসে।</p><div class="lvt">${[["Quant", false], ["Verbal", true]].map(([t, v]) => `<section><h3 lang="en">${t}</h3><div class="lvs">${[1, 2, 3, 4].map(d => { const L = mgPool(v, d), k = L.filter(o => o.r !== "0").length; return `<button data-a="mlv" data-v="${v ? "v" : "q"}~${d}" ${PDFS.magoosh ? "" : "disabled"}>${dm(d)}<b lang="en">${DN[d]}</b><span>${k} / ${L.length}টা হয়েছে</span></button>`; }).join("")}</div></section>`).join("")}</div></div></div>`;
// বইয়ের হিসাবে একজন গড় পরীক্ষার্থী কয়টা পারে, আর level ধরে ফল
function cmpHtml() { const L = X.qs.map((q, i) => [q.bk && BKM[q.bk]?.q[q.n - 1], X.done[i]]).filter(([m, k]) => m?.p && k !== null), n = L.length; if (n < 4) return "";
  const me = L.filter(([, k]) => k).length, av = Math.round(L.reduce((s, [m]) => s + m.p, 0) / 10) / 10, lv = [1, 2, 3, 4].map(d => { const Z = L.filter(([m]) => m.d === d); return [d, Z.length, Z.filter(([, k]) => k).length]; }).filter(z => z[1]);
  return `<div class="band"><div class="in two"><section><h2>গড় পরীক্ষার্থীর সাথে তুলনা</h2><div class="cmp">${[["আপনি", me], ["গড় পরীক্ষার্থী", av]].map(([t, k]) => `<div><span>${t}</span><b>${k} / ${n}</b><span class="bar"><i style="width:${100 * k / n}%"></i></span></div>`).join("")}</div></section>${lv.length ? `<section><h2>Level অনুযায়ী ফল</h2>${lv.map(([d, n, k]) => `<div class="acc"><span lang="en">${dm(d)} ${DN[d]}</span><div class="bar"><i style="width:${100 * k / n}%"></i></div><span>${k} / ${n}</span></div>`).join("")}</section>` : ""}</div></div>`; }
const BC = new Map(), txt = h => String(h).replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const stub = (id, n) => { const m = BKM[id].q[n - 1]; if (m.y) return { bk: id, n, id: `${id}q${n}`, k: m.k, a: m.a, y: m.y, t: { sc: "tc", an: "tc", at: "tc", rc: "rc", lr: "logic", lg: "logic", di: "data" }[m.y] || (TAG[id]?.[n - 1][0] || m.u).split(".")[0], ...(m.g != null ? { p: `${id}g${m.g}` } : {}) }; return { bk: id, n, id: `${id}q${n}`, k: m.k, a: m.a, t: BQ[id][n - 1].c.map(c => c.split(".")[0]).find(c => T[c]) || setOf(id).x[4] || (AW.has(id) || WR.has(id) ? "logic" : bkOf(id) === "kaplan" ? "tc" : "algebra"), ...(m.g != null ? { p: `${id}g${m.g}` } : {}) }; };
const bookSents = h => { let n = 0; return [...h.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m => m[1].split(/(?<=[.?!][”"’)]*)\s+(?=(?:<[^>]+>)*[“"(]?[A-Z])/).map(s => [n++, s])); };
function bookPass(q, i, show) {
  if (q.k !== "ss") return `<div class="${q.pas ? "pass" : "bgr"}" lang="en">${q.gh}</div>${q.pas ? "" : `<button class="zm" data-a="zoom" aria-pressed="false">বড় করে দেখুন</button>`}`;
  const a = X.ans[i]; return `<div class="pass ss" lang="en">${bookSents(q.gh).map(L => `<p>${L.map(([j, s]) => show ? j === q.a || j === a ? `<span class="${j === q.a ? "right" : "wrong"}">${s}<span class="vh"> (${j === q.a ? "সঠিক উত্তর" : "আপনার উত্তর"})</span></span>` : s : `<span role="button" tabindex="0" data-a="opt" data-v="${j}" aria-pressed="${j === a}" class="st ${j === a ? "on" : ""}">${s}</span>`).join(" ")}</p>`).join("")}</div>`;
}
// নিজে মিলিয়ে দেখার প্রশ্ন: exercise আর essay
const essays = () => ls.get("gre.essay", {}) || {}, wc = s => (s.trim().match(/\S+/g) || []).length;
// দুই বাক্যের কোন শব্দ বদলেছে
const wds = s => s.trim().match(/\S+/g) || [];
function wdiff(x, y) { const A = wds(x), B = wds(y), key = s => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"'), t = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) t[i][j] = key(A[i]) === key(B[j]) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const a = [], b = []; let i = 0, j = 0; while (i < A.length || j < B.length) { if (i < A.length && j < B.length && key(A[i]) === key(B[j])) { a.push([A[i++], 0]); b.push([B[j++], 0]); } else if (j >= B.length || (i < A.length && t[i + 1][j] >= t[i][j + 1])) a.push([A[i++], 1]); else b.push([B[j++], 1]); }
  const h = (L, g) => L.reduce((o, [w, d], k) => o + (k ? d && L[k - 1][1] ? " " : (L[k - 1][1] ? `</${g}>` : "") + " " : "") + (d && !(k && L[k - 1][1]) ? `<${g}>` : "") + esc(w), "") + (L.at(-1)?.[1] ? `</${g}>` : ""); return [h(a, "del"), h(b, "ins")]; }
const wrOut = (q, v) => { const book = txt(q.e.replace(/<\/p>/g, " ")), o = txt(q.h.replace(/<\/p>/g, " ")), [d, n] = wdiff(o, book); return `<dl class="wd"><dt>মূল বাক্য</dt><dd lang="en">${d}</dd><dt>বইয়ের উত্তর</dt><dd lang="en">${n}</dd>${v.trim() ? `<dt>আপনার উত্তর</dt><dd lang="en">${wdiff(v, book)[0].replace(/(<\/?)del>/g, "$1mark>")}</dd><dd class="soft wn">দাগ দেওয়া শব্দ বইয়ের থেকে আলাদা। অর্থ আর ব্যাকরণ ঠিক থাকলে আলাদা শব্দেও চলে।</dd>` : ""}</dl>`; };
function opHtml(q, i, show) { const aw = AW.has(q.bk), wr = WR.has(q.bk), a = X.ans[i], v = essays()[q.id] || "";
  if (wr) { const b = `<label class="ess wr"><span class="esh"><b>বাক্যটা ঠিক করে লিখুন</b></span><textarea id="ess" data-e="${q.id}" rows="3" lang="en" spellcheck="false">${esc(v)}</textarea></label>`; return show ? "" : `${b}<details class="opk"><summary>বইয়ের উত্তর দেখুন</summary><div class="wrb">${wrOut(q, v)}</div><div class="row">${["আমার উত্তর মিলেছে", "মেলেনি"].map((t, j) => `<button data-a="opt" data-v="${j}">${t}</button>`).join("")}</div></details>`; }
  const box = aw ? `<label class="ess"><span class="esh"><b>আপনার essay</b><span class="soft" id="wc">${wc(v)} শব্দ</span></span><textarea id="ess" data-e="${q.id}" rows="12" lang="en" spellcheck="false" ${show ? "readonly" : ""}>${esc(v)}</textarea></label>` : show ? "" : `<p class="soft">কাগজে করুন, তারপর বইয়ের উত্তরের সাথে মিলিয়ে নিন।</p>`;
  if (show) return box; const L = aw ? ["কাছাকাছি মানের হয়েছে", "আরও কাজ লাগবে"] : ["আমার উত্তর মিলেছে", "মেলেনি"];
  return `${box}<details class="opk"><summary>${aw ? q.e ? bkOf(q.bk) === "magoosh" ? "বইয়ের আলোচনা দেখুন" : q.e.includes('class="esd"') ? "Sample essays, score 6 to 1" : "Score 6 পাওয়া essay দেখুন" : "নিজে মিলিয়ে নিন" : "বইয়ের উত্তর দেখুন"}</summary>${q.e ? `<div class="bex" lang="en">${q.e}</div>` : awList(q)}<div class="row">${L.map((t, j) => `<button data-a="opt" data-v="${j}">${t}</button>`).join("")}</div></details>`;
}
// কত শতাংশ পরীক্ষার্থী পেরেছে (বইয়ের P+)
const pplus = (q, ok) => { const p = BKM[q.bk].q[q.n - 1].p; return p ? `<div class="pp"><div class="bar"><i style="width:${p}%"></i></div><p><b>${p}%</b> পরীক্ষার্থী এটা পেরেছে।${ok && p < 45 ? " আপনি কঠিন একটা পেরেছেন।" : !ok && p >= 70 ? " এটা আগে ঠিক করুন, নম্বর সহজে বাড়বে।" : ""}</p></div>` : ""; };
const awList = q => `<ul class="awl">${(isArg(q) ? ["লেখক কী দাবি করছেন, নিজের ভাষায় বলেছি", "কোন কথাগুলো ধরে নেওয়া হয়েছে, অন্তত দুটো দেখিয়েছি", "প্রতিটা ভুল প্রমাণিত হলে যুক্তির কী হয় বলেছি", "নির্দেশে ঠিক যা চাওয়া হয়েছে সেটাই করেছি"] : ["শুরুতেই নিজের মত পরিষ্কার বলেছি", "অন্তত দুটো নির্দিষ্ট উদাহরণ দিয়েছি", "বিপরীত মতটা ধরে তার উত্তর দিয়েছি", "নির্দেশে ঠিক যা চাওয়া হয়েছে সেটাই করেছি"]).map(t => `<li>${t}</li>`).join("")}</ul>`;
const bookExp = (q, ok) => { if (q.y) return bigExp(q, ok); const h = BQ[q.bk][q.n - 1], nt = KEYS[q.bk]?.note?.[q.n] || NOTE[q.bk]?.[q.n]; return `${pplus(q, ok)}<div class="exp ${ok ? "y" : "n"}"><b class="vd">${q.k === "op" ? AW.has(q.bk) ? q.e ? bkOf(q.bk) === "magoosh" ? "বইয়ের আলোচনা" : q.e.includes('class="esd"') ? "Sample essays, score 6 to 1" : "Score 6 essay" : "মিলিয়ে দেখার তালিকা" : "বইয়ের উত্তর" : "ব্যাখ্যা"}</b>${!ok && q.k === "ne" ? `<p>সঠিক উত্তর: <b>${fmt(q.a)}</b></p>` : ""}${nt ? `<p class="note">${nt}</p>` : ""}${WR.has(q.bk) ? wrOut(q, essays()[q.id] || "") : q.k === "op" && !q.e ? awList(q) : q.e ? /^paper-[4-8]/.test(q.bk) ? `<div class="pex bnx">${q.e}</div>` : `<div class="bex" lang="en">${q.e}</div>` : ""}</div><div class="exp"><b>Hint</b>${hint(h)}</div>`; };
async function bookLoad(q) { if (q.y && !EM) { const o = BC.get(q.id) || { ...bigQ(q.bk, q.n), ...q, e: "" }; BC.set(q.id, o); bigWarm(o); return o; } if (BC.has(q.id)) return BC.get(q.id); const [f, e] = [await bookQ(q.bk, q.n), await bookE(q.bk, q.n)]; const o = { ...f, ...q, h: f.h, e }; if (BC.size > 220) BC.delete(BC.keys().next().value); BC.set(q.id, o); return o; }
let pdfSt = ""; const pdfTry = {};
const pdfAuto = bk => PDFS[bk] ? null : pdfTry[bk] ??= idb("readonly", s => s.get(bk)).then(async b => { if (b) { pdfSt = "load"; pdfDraw(); await openPdf(await new Response(b).arrayBuffer()); } pdfSt = ""; }).catch(() => { pdfSt = ""; }).then(pdfDraw);
function pdfDraw() { if (/^(set|play)$/.test(route()[0]) || /^#books-/.test(location.hash)) { const y = scrollY; render(); scrollTo(0, y); } }
const pdfBox = bk => PDFS[bk] ? "" : g3Need() ? g3Box() : pdfSt === "load" ? `<div class="pdfb" role="status"><b>PDF খোলা হচ্ছে</b></div>` : `<div class="pdfb"><b>${BKI[bk].n} বইয়ের PDF বেছে নিন</b><p>প্রশ্নগুলো ওই PDF থেকেই দেখানো হয়। একবার বেছে নিলেই চলবে, আর ফাইলটা আপনার ডিভাইসেই থাকে।</p><label class="btn pri">PDF বেছে নিন<input type="file" accept="application/pdf,.pdf" id="pdfin" data-bk="${bk}" class="vh"></label>${pdfSt === "other" ? `<p class="bad">এটা অন্য ফাইল। ${BKI[bk].pages} পাতার ${BKI[bk].n} PDF-টা দিন।</p>` : pdfSt === "fail" ? `<p class="bad">ফাইলটা খোলা যায়নি। আবার চেষ্টা করুন।</p>` : ""}</div>`;
async function pdfPick(f, want) { if (!f) return; pdfSt = "load"; pdfDraw(); try { const b = await f.arrayBuffer(), bk = await openPdf(b.slice(0)); pdfSt = bk === want ? "" : "other"; idb("readwrite", s => s.put(new Blob([b]), bk)).catch(() => {}); } catch (e) { pdfSt = e.message === "other" ? "other" : "fail"; } pdfDraw(); }
// এখনও না-আসা প্রশ্নগুলো ভরে দেয়
async function bookFill() {
  if (route()[0] !== "play" || !X) return;
  for (const e of [...document.querySelectorAll("[data-load]")]) { const d = e.closest("details[id^=v]"); if (d && !d.open || !e.isConnected || e.dataset.b) continue; e.dataset.b = 1; const i = +e.dataset.load, q = X.qs[i]; if (!q || !PDFS[bkOf(q.bk)]) { delete e.dataset.b; continue; }
    try { await bookLoad(q); } catch (er) { console.warn(er); e.innerHTML = `<div class="s-q"><p>প্রশ্নটা আনা যায়নি। পাতাটা আবার খুলুন।</p></div>`; continue; } if (!X) return;
    if (!X.over) { if (X.i === i && route()[0] === "play") render(); return; } if (e.isConnected) { e.outerHTML = sheet(q, i, true); paint(); paintPdf(); } }
  paintPdf(); const nq = X.qs[X.i + 1]; if (!X.over && nq?.bk && PDFS[bkOf(nq.bk)] && !BC.has(nq.id)) bookLoad(nq).catch(() => {});
}
document.addEventListener("toggle", e => { if (e.target.matches?.("details[id^=v]") && e.target.open) bookFill(); if (e.target.matches?.(".s-p,.opk")) paintPdf(); }, true);
// প্রতি set-এর হিসাব: প্রতি প্রশ্নে 0 = করেননি, 1 = ঠিক, 2 = ভুল
const bres = id => { const o = rec(id), n = BKM[id].q.length; if (o.r?.length === n) return o.r; const w = wrongs(id), d = N(o.done); return Array.from({ length: n }, (_, i) => w.includes(i + 1) ? 2 : i < d ? 1 : 0).join(""); };
function bookRec(q, ok) { const r = [...bres(q.bk)]; r[q.n - 1] = ok ? "1" : "2"; const w = r.flatMap((c, i) => c === "2" ? [i + 1] : []); put("books", q.bk, { ...rec(q.bk), r: r.join(""), done: r.filter(c => c !== "0").length, ok: r.filter(c => c === "1").length, wrong: w.join(", ") }); count("q", ok, vk(q)); }
const setOf = id => ALLSETS.find(o => o.id === id);
// passage-এর প্রশ্নগুলো একসাথে থাকে
function bookStart(id, ns, o = {}) { if (ns.length) start({ title: setOf(id).x[3], back: "#set-" + id, qs: ns.map(n => stub(id, n)), ...o }); }
function vSet(id) {
  const s = setOf(id); if (!s || !BKM[id]) return vBooks(bkOf(id || "5lb")); const bk = bkOf(id), PDF = PDFS[bk]; pdfAuto(bk);
  const r = bres(id), n = r.length, dn = [...r].filter(c => c !== "0").length, ok = [...r].filter(c => c === "1").length, bad = [...r].filter(c => c === "2").length, nx = r.indexOf("0"), K = KEYS[id] || SEC[id] || TM[id], t = s.x[4], kc = {}; BKM[id].q.forEach(q => kc[q.y || q.k] = (kc[q.y || q.k] || 0) + 1);
  const live = X && !X.over && X.qs[0]?.bk === id;
  return `<div class="bh ${hcl("b" + bk)} bbk"><div class="in"><div class="bht">${BCR}${bkPic(bk)}<h1 lang="en">${s.x[3]}</h1><p class="kc" lang="en">${Object.entries(kc).map(([k, v]) => `<span>${bk === "big" ? BY[k] : VC.has(id) ? "Vocabulary" : AW.has(id) ? "Essay topic" : WR.has(id) ? "Writing Exercise" : k === "mc" && T[stub(id, 1).t]?.v ? "Multiple Choice" : k === "ss" ? "Select in Passage" : KIND[k]} ${v}</span>`).join("")}</p>${pdfBox(bk)}
  ${PDF ? `<div class="row">${live ? `<a class="btn pri" href="#play">যেখানে ছিলেন, প্রশ্ন ${X.qs[X.i].n}</a>` : ""}${nx >= 0 ? `<button class="${live ? "" : "pri"}" data-a="bset" data-v="${id}~${nx + 1}">${dn ? `প্রশ্ন ${nx + 1} থেকে` : "শুরু করুন"}</button>` : ""}${bad ? `<button data-a="bbad" data-v="${id}">ভুল ${bad}টা আবার</button>` : ""}${K ? `<button data-a="btest" data-v="${id}">${K.m} মিনিটের test</button>` : ""}${t ? `<a class="btn" href="${base(t)}${t}">Lesson</a>` : ""}</div>` : ""}${KEYS[id] && !EM ? `<p><a href="#sheet-${id}">কাগজের বই দেখে করলে answer sheet</a></p>` : ""}</div></div></div>
  <div class="band"><div class="in"><div class="sth"><b>${dn} / ${n}টা হয়েছে</b><span class="soft">${ok}টা ঠিক, ${bad}টা ভুল</span></div><div class="bar"><i style="width:${100 * dn / n}%"></i></div>${BKM[id].q[0].d ? `<div class="lvs">${[1, 2, 3, 4].map(d => { const L = BKM[id].q.flatMap((q, i) => q.d === d ? [r[i]] : []); return L.length ? `<button data-a="blv" data-v="${id}~${d}" ${PDF ? "" : "disabled"}>${dm(d)}<b lang="en">${DN[d]}</b><span>${L.filter(c => c === "1").length} / ${L.length}টা ঠিক</span></button>` : ""; }).join("")}</div>` : ""}${(LV[id] || [[1, ""]]).map(([a, l], z, Z) => { const to = Z[z + 1]?.[0] - 1 || n; return `${l ? `<h2 class="lvh" lang="en">${l}<span>${[...r].slice(a - 1, to).filter(c => c === "1").length} / ${to - a + 1}</span></h2>` : ""}<div class="qn">${[...r].slice(a - 1, to).map((c, y, _, i = a - 1 + y) => `<button data-a="bset" data-v="${id}~${i + 1}" ${PDF ? "" : "disabled"} class="${c === "1" ? "ok" : c === "2" ? "no" : i === nx ? "nx" : ""}" aria-label="Question ${i + 1}${c === "1" ? ", correct" : c === "2" ? ", wrong" : ""}${BKM[id].q[i].p ? `, ${BKM[id].q[i].p}% got it right` : ""}">${i + 1}${BKM[id].q[i].p ? `<i class="pb" style="--w:${BKM[id].q[i].p}%"></i>` : ""}</button>`).join("")}</div>`; }).join("")}${BKM[id].q.some(q => q.p) ? `<p class="soft pbl"><i class="pb" style="--w:60%"></i>নিচের দাগ যত লম্বা, প্রশ্নটা তত বেশি পরীক্ষার্থী পেরেছে।</p>` : ""}</div></div>${bk === "big" || EM ? "" : setTools(s.x, id)}`;
}
// প্রশ্ন, option আর ব্যাখ্যা একসাথে একটা পাতায়
function sheet(q, i, show, extra = "") {
  if (q.bk) { const f = BC.get(q.id); const bk = bkOf(q.bk), PDF = PDFS[bk]; if (!f || !PDF) { if (!PDF) pdfAuto(bk); return `<section class="sheet" data-load="${i}"><div class="s-q">${PDF ? `<p class="soft" role="status">প্রশ্ন ${q.n} আসছে</p>` : pdfBox(bk)}</div></section>`; } q = f; }
  const wide = q.k === "tc" && q.o.length > 1;
  const body = `<div class="s-q">${q.bk ? `<b class="qno">${q.n}</b>${lvOf(q.bk, q.n) ? `<span class="lvq" lang="en">${lvOf(q.bk, q.n)}</span>` : BKM[q.bk].q[q.n - 1].d ? `<span class="lvq" lang="en">${dm(BKM[q.bk].q[q.n - 1].d)}${DN[BKM[q.bk].q[q.n - 1].d]}</span>` : ""}` : ""}${q.bk ? `<span class="srcl" lang="en">${BN[bkOf(q.bk)]} · ${setOf(q.bk).x[3].replace(/ \(.*[ঀ-৿].*\)$/, "")}</span>` : ""}${ask4(q) ? `<p class="dir" lang="en">${ask4(q)}</p>` : ""}${stem(q, i, show)}${q.bk && !show && !X.test ? `<details class="bhint"><summary>Hint</summary>${hint(BQ[q.bk][q.n - 1])}</details>` : ""}${!show && !X.test && lg(qkey(q)).x ? `<details class="bhint"><summary>Your note</summary><p>${esc(lg(qkey(q)).x)}</p></details>` : ""}</div><div class="s-o">${answers(q, i, show)}</div>${show ? `<div class="s-e">${afterQ(q, i)}${expl(q, X.done[i])}${wordsBox(q)}${extra}</div>` : ""}`;
  return q.p ? `<section class="sheet rc${q.k === "ss" ? " sel" : ""}"><details class="s-p" ${innerWidth > 820 || show || q.k === "ss" || q.t === "logic" || X.qs[i - 1]?.p !== q.p ? "open" : ""}><summary>${q.bk && !q.pas ? "Graph" : "Passage"}</summary>${passHtml(q, i, show)}</details><div class="s-r">${body}</div></section>` : `<section class="sheet${wide ? " wide" : ""}${q.w ? " voc" : ""}${show && WR.has(q.bk) ? " one" : ""}">${body}</section>`;
}
const calcHtml = () => calcOpen ? `<div class="calc"><output id="co">${esc(calcV) || "0"}</output><div>${["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "=", "+", "(", ")", "√", "C"].map(c => `<button data-a="ck" data-v="${c}">${c}</button>`).join("")}</div></div>` : "";
function calc(s) { let i = 0; const p = () => { if (s[i] === "√") { i++; return Math.sqrt(p()); } if (s[i] === "−") { i++; return -p(); } if (s[i] === "(") { i++; const v = add(); if (s[i] === ")") i++; return v; } let n = ""; while (/[\d.]/.test(s[i] || "")) n += s[i++]; return n ? +n : NaN; }, mul = () => { let v = p(); while (s[i] === "×" || s[i] === "÷") v = s[i++] === "×" ? v * p() : v / p(); return v; }, add = () => { let v = mul(); while (s[i] === "+" || s[i] === "−") v = s[i++] === "+" ? v + mul() : v - mul(); return v; }; const v = add(); return i < s.length || !isFinite(v) ? "Error" : String(+v.toPrecision(10)).replace("-", "−"); }
function clock() { const l = Math.max(0, Math.round((X.end - Date.now()) / 1000)), t = $("#time"); if (t) t.textContent = Math.floor(l / 60) + ":" + String(l % 60).padStart(2, "0"); if (!l) finish(); }
const icon = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
// ---------- views ----------
let find = "";
let deck = null;
function vLearn(id) { const g = GROUPS.find(g => g.id === id) || GROUPS[0]; if (deck !== id) { deck = id; cur = null; } if (!cur || W[cur].g !== g.id) { cur = nextCard(g.words.map(o => o.w))?.w || null; open = false; }
  const left = g.words.filter(o => !card(o.w) || card(o.w).b === 0 || card(o.w).d <= Date.now()).length;
  return `<div class="pg cards"><div class="ph"><div><h1>${gname(g)}</h1><p class="soft">${left ? left + " of " + g.words.length + " left" : "Done for now"}</p></div><span class="row"><a class="btn" href="#words-${g.id}">Word list</a>${fcTop()}</span></div>${cur ? cardHtml(W[cur]) : `<div class="empty"><h2>You have seen all of these words</h2><p>Test yourself while they are fresh.</p><button class="pri" data-a="quiz" data-v="${g.id}">Quiz</button></div>`}</div>`; }
// ---------- পড়ার বই ----------
const chDone = id => new Set(S.books["c-" + id]?.k || []);
const chapters = v => (v === 2 ? [] : v ? VTOPICS : TOPICS).concat(EXTRA.filter(t => (t.v || 0) === (v || 0)));
const HB = v => ["#quant", "#verbal", "#test"][v || 0];
const tile = (t, i) => { const a = T[t.id] ? acc(t.id) : null, n = CH[t.id].length, d = chDone(t.id).size; return cover((t.v ? "#verbal-" : "#quant-") + t.id, t.id, i + 1, t.en, t.bn, `${d ? `${d} / ${n}` : n}টা concept${a?.n ? `, practice ${a.p}%` : ""}`, 100 * d / n); };
const ccount = v => chapters(v).reduce((n, t) => n + CH[t.id].length, 0);
function vQuant(id, n) { const t = chapters(0).find(t => t.id === id); return t ? vChapter(t, n) : bandH("triangle", "Quant", `<p>${chapters(0).length} chapters, ${ccount(0)} short lessons</p>`, readBar(0)) + `<div class="band"><div class="in"><div class="shelf">${chapters(0).map(tile).join("")}</div></div></div>${labList()}`; }
function vVerbal(id, n) { const t = chapters(1).find(t => t.id === id); return t ? vChapter(t, n) : bandH("rc", "Verbal", `<p>${chapters(1).length} chapters, ${ccount(1)} short lessons</p>`, readBar(1)) + `<div class="band"><div class="in"><div class="shelf">${chapters(1).map(tile).join("")}${cover("#passage", "passage", chapters(1).length + 1, "Passage reader", "বাক্যে চাপলে বাংলা অর্থ", `${Object.keys(PASS).length}টা English passage`, 0)}</div></div></div>`; }
let ask = "";
const BM = { "ত্রিভুজ": "triangle", "বৃত্ত": "circle", "ভগ্নাংশ": "fraction", "দশমিক": "decimal", "শতাংশ": "percent", "শতকরা": "percent", "অনুপাত": "ratio", "গড়": "mean", "মধ্যক": "median", "সম্ভাবনা": "probability", "মৌলিক": "prime", "সূচক": "exponent", "বর্গমূল": "root", "অসমতা": "inequalit", "সমীকরণ": "equation", "ধারা": "sequence", "চতুর্ভুজ": "quadrilateral", "কোণ": "angle", "ক্ষেত্রফল": "area", "ঢাল": "slope", "সুদ": "interest", "মিশ্রণ": "mixture", "গতি": "speed", "বয়স": "ages", "লসাগু": "lcm", "গসাগু": "gcf", "ভাগশেষ": "remainder", "বিন্যাস": "permutation", "সমাবেশ": "combination", "পরিধি": "circumference", "আয়তন": "volume" };
const nz = s => s.normalize("NFC").toLowerCase();
const FI = [...TOPICS, ...VTOPICS, ...EXTRA].flatMap(t => CH[t.id].map((c, i) => ({ id: t.id + "." + i, t, s: [t.en, t.bn, c.t, ...EN[t.id][i], ...c.l].join(" ").toLowerCase(), h: [t.en, t.bn, c.t, EN[t.id][i][0]].join(" ").toLowerCase() })));
// ভাষা: bn, both, en
let lang = ls.get("gre.lang", "both");
const NUM = "(\\d+)";
const rx = (a, b) => [new RegExp("^" + a.replace(/#/g, NUM) + "$"), b];
const D2 = /^(\d+)টার মধ্যে (\d+)টা ঠিক$/, UR = [[/^সঠিক উত্তর ([A-E])$/, "Correct answer: $1"], [/^(.+) · নতুন শব্দ$/, (m, a) => (UI[a] || a) + " · New word"], [/^(\d+) \/ (\d+)টা ঠিক$/, "$1 / $2 correct"], [/^প্রশ্ন PDF page (\d+), মোট (\d+)টা$/, "Questions PDF page $1, $2 in all"], [/^সঠিক উত্তর: (.+)$/, "Correct answer: $1"], [/^(\d+) \/ (\d+) পড়া$/, "$1 / $2 read"], [/^(\d+)টা concept/, "$1 lessons"], [/^(\d+) \/ (\d+)টা concept/, "$1 of $2 lessons"], [/^(\d+)টা English passage$/, "$1 English passages"], [/^(Quant|Verbal): (\d+)টা অধ্যায়, (\d+)টা concept$/, "$1: $2 chapters, $3 lessons"], [/^(Quant|Verbal), অধ্যায় (\d+)$/, "$1, chapter $2"], [/^আজ (\d+)টা শব্দ বাকি$/, "$1 words left today"], [/^(\d+)টা review, (\d+)টা নতুন/, "$1 to review, $2 new"], [/^আজকের (Quant|Verbal): /, "Today's $1: "], [/^ভুলের খাতা: (\d+)টা$/, "Mistakes: $1"], [/^পরের অধ্যায়: /, "Next chapter: "], [D2, "$2 of $1 correct"], [/^শব্দ \((\d+)\)$/, "Words ($1)"],
  rx("# / #টা করেছেন, #% ঠিক", "$1 / $2 done, $3% correct"), rx("প্রশ্ন PDF page #, উত্তর #, মোট #টা", "Questions PDF page $1, answers $2, $3 in all"), rx("প্রশ্ন PDF page #, উত্তর #, মোট #টা। এখনও করেননি", "Questions PDF page $1, answers $2, $3 in all. Not started"), rx("(.+) বইয়ের PDF বেছে নিন", "Choose your $1 PDF"), rx("এটা অন্য ফাইল। # পাতার (.+) PDF-টা দিন।", "This is a different file. Choose the $1-page $2 PDF."), rx("দুই section মিলে # / 50", "Both sections together: $1 / 50"), rx("# শব্দ", "$1 words"), rx("# / #টা set শুরু", "$1 / $2 sets started"), rx("#টা বাক্য, #টা প্রশ্ন", "$1 sentences, $2 questions"), rx("টা প্রশ্ন, # মিনিট", " questions, $1 minutes"), rx("# নম্বর বাক্য বেছেছেন", "Sentence $1 selected"), rx("(.+), প্রশ্ন PDF page #, উত্তর #, মোট #টা, # মিনিট", "$1, questions on PDF page $2, answers on $3, $4 questions, $5 minutes"), rx("Diagram আর graph \\(#টা\\)", "Diagrams and graphs ($1)"), rx("সব #টা দেখুন", "Show all $1"), rx("শেষবার # / #", "Last time $1 / $2"), rx("প্রশ্ন #", "Question $1"), rx("#টা উত্তর বাকি", "$1 left to answer"), rx("#টা প্রশ্ন, # মিনিট। শেষে দেখবেন কোন topic আগে পড়তে হবে।", "$1 questions, $2 minutes. The result shows which topics to study first."), rx("# মিনিট, PDF page #", "$1 minutes, PDF page $2"), rx("সময় লেগেছে #:#, বরাদ্দ #:00", "Time used $1:$2, allowed $3:00"), rx("গড়ে প্রতি প্রশ্নে সময় #:#", "Average time per question $1:$2"), rx("20টার মধ্যে #টা ঠিক", "$1 of 20 correct"), rx("#টা প্রশ্ন করুন", "Do the $1 questions"), rx("(5 lb\\. .+): #টা প্রশ্ন", "$1: $2 questions"), rx("যেখানে ছিলেন, প্রশ্ন #", "Continue at question $1"), rx("প্রশ্ন # থেকে", "From question $1"), rx("ভুল #টা আবার", "Redo $1 wrong"), rx("# মিনিটের test", "$1-minute test"), rx("# / #টা হয়েছে", "$1 / $2 done"), rx("#টা ঠিক, #টা ভুল", "$1 right, $2 wrong"), rx("প্রশ্ন # আসছে", "Loading question $1"), rx("#টা প্রশ্ন, # মিনিট", "$1 questions, $2 minutes"), rx("#টা উত্তর বাকি", "$1 unanswered"), rx("#% ঠিক, #টা প্রশ্ন", "$1% correct, $2 questions"), rx("#টা জমা আছে", "$1 saved"), rx("প্রশ্ন #", "Question $1"), rx("#টা বাকি", "$1 left"), rx("# / # শেখা শুরু", "$1 / $2 started"), rx("#টা high-frequency শব্দ", "$1 high-frequency words"), rx("আমার বই: # / # set", "My books: $1 / $2 sets"), rx("Practice Test ?(\\d*) \\(পুরোটা\\)", "Practice Test $1 (full)"), rx("Big Book-এর #টা পুরোনো test", "The Big Book's $1 old tests"), [/^ভুল হয়েছে। ঠিক উত্তর: /, "Not quite. Correct answer: "]];
Object.assign(UI, {"বই": "Books", "সব বই": "All books", "এখনও প্রশ্ন যোগ হয়নি": "Questions not added yet", "hint আর diagram আছে": "Hints and diagrams available", "কাগজের হিসাব রাখা যায়": "You can record paper scores", "27টা test": "27 tests", "একটা section বেছে নিন। যত প্রশ্ন ঠিক হবে, ঘরটা তত ভরবে।": "Pick a section. Each box fills as you get questions right.", "ধরন আর level বেছে practice": "Practice by type and level", "27টা test থেকে একই ধরনের 10টা প্রশ্ন। না করা প্রশ্ন আগে আসে।": "10 questions of one type from all 27 tests. Unanswered ones come first.", "এখনকার GRE-তে আছে": "On today's GRE", "এখনকার GRE-তে নেই": "Not on today's GRE", "Antonym আর Analogy শব্দ শেখার জন্য ভালো। Logic Game শুধু ইচ্ছা হলে করুন।": "Antonyms and Analogies are good for vocabulary. Logic Games are optional.", "Advanced Quant (সবার শেষে)": "Advanced Quant (do last)", "দুই section শেষ হলে 130-170 score দেখাবে।": "Finish both sections to see a 130-170 score.", "এই বইয়ের প্রশ্ন app-এ এখনও নেই। বই দেখে করে এখানে নম্বর লিখে রাখতে পারেন।": "This book's questions are not in the app yet. Work from the book and record your score here.", "প্রতিটা বইয়ের test সেই বইয়ের section-এ আছে।": "Each book's tests are in that book's section.", "সঠিক উত্তর A–E": "Correct answers A–E", "এই প্রশ্নে আপনার তালিকার শব্দ": "Words from your list in this question"});
UR.unshift([/^বই: ([\d,]+)টা প্রশ্ন$/, "Books: $1 questions"], [/^([\d,]+)টা প্রশ্ন$/, "$1 questions"], [/^([\d,]+) \/ ([\d,]+)টা হয়েছে$/, "$1 / $2 done"], [/^([\d,]+) \/ ([\d,]+)টা ঠিক$/, "$1 / $2 correct"], [/^([\d,]+)টা ঠিক$/, "$1 correct"], [/^([\d,]+)টা ঠিক, ([\d,]+)টা ভুল$/, "$1 correct, $2 wrong"], [/^([\d,]+)টা section$/, "$1 sections"], [/^([\d,]+) \/ ([\d,]+)টা শুরু$/, "$1 / $2 started"], [/^প্রশ্ন PDF page ([\d,]+)$/, "Questions PDF page $1"]);
const CONT = new Set([...Object.values(T), ...EXTRA].map(t => t.bn).concat(Object.values(BHINT).map(h => h[0]), Object.values(BNOTE), GROUPS.map(g => g.bn), Object.values(KEYS).flatMap(k => Object.values(k.note || {})), Object.values(NOTE).flatMap(o => Object.values(o))));
const tr1 = (k, all) => { if (!all && CONT.has(k)) return null; if (UI[k]) return UI[k]; for (const [a, z] of UR) if (a.test(k)) return k.replace(a, z); return null; };
function paint() {
  document.body.dataset.lang = lang; const all = lang === "en";
  const w = document.createTreeWalker(main, 4); for (let n; (n = w.nextNode());) { const t = n.data, k = t.trim(); if (!/[ঀ-৿]/.test(k)) continue; const e = tr1(k, all); if (e && (all || !n.parentElement.closest(".ct,.bnx"))) n.data = t.replace(k, e); }
  for (const a of ["aria-label", "placeholder", "title"]) for (const e of main.querySelectorAll(`[${a}]`)) { const k = e.getAttribute(a); if (/[ঀ-৿]/.test(k)) { const z = tr1(k, 1); if (z) e.setAttribute(a, z); } }
  dec8();
}
// Passage reader: বাক্যে চাপলে বাংলা, দাগ দেওয়া শব্দ আপনার শব্দ-তালিকার
function vPassage(id) {
  if (!PASS[id]) return `${bandH("passage", "Passage reader", `<p>${Object.keys(PASS).length} passages. Tap a sentence to see it in Bangla.</p>`)}<div class="band"><div class="in"><div class="grid">${Object.keys(PASS).map(p => `<a class="tile" href="#passage-${p}"><b lang="en">${PT[p]}</b><br><span class="soft sm">${sents(p).flat().length}টা বাক্য, ${VQ.filter(q => q.p === p).length}টা প্রশ্ন</span></a>`).join("")}</div></div></div>`;
  let n = 0; const ks = Object.keys(PASS), nx = ks[ks.indexOf(id) + 1], used = new Set();
  const body = sents(id).map(p => `<div class="para">${p.map(s => { const i = n++; return `<div class="sen"><button data-a="tr" data-v="${i}" aria-expanded="false" aria-controls="s${i}" lang="en">${s.split(/([A-Za-z]+)/).map(w => { const o = W[w.toLowerCase()]; if (o) used.add(o.w); return o ? `<mark>${w}</mark>` : esc(w); }).join("")}</button><p id="s${i}" hidden>${TR[id][i]}</p></div>`; }).join("")}</div>`).join("");
  return `<div class="band"><div class="in qwrap"><h1 lang="en">${PT[id]}</h1><div class="row"><button data-a="trall">সব বাংলা দেখুন</button><button class="pri" data-a="pq" data-v="${id}">এই passage-এর প্রশ্ন</button></div><div class="passage">${body}</div>
  ${used.size ? `<h2>এই passage-এর GRE শব্দ</h2><dl>${[...used].map(w => `<dt lang="en">${w}</dt><dd>${esc(W[w].bn)}</dd>`).join("")}</dl>` : ""}${nx ? `<p><a href="#passage-${nx}">পরের passage: <span lang="en">${PT[nx]}</span></a></p>` : ""}</div></div>`;
}
// ---------- বইয়ের tracker ----------
const sid = (b, x) => b.id + "-" + x[0], rec = id => S.books[id] || {}, ALLSETS = BOOKS.flatMap(b => b.s.map(x => ({ b, x, id: sid(b, x) })));
function setInfo(x, id) { const o = rec(id), n = N(o.done); return n ? `${n}${x[2] ? " / " + x[2] : ""}টা করেছেন, ${Math.round(100 * N(o.ok) / n)}% ঠিক` : "এখনও করেননি"; }
const setPages = x => `প্রশ্ন PDF page ${x[0]}${x[1] ? `, উত্তর ${x[1]}` : ""}${x[2] ? `, মোট ${x[2]}টা` : ""}`;
const nob = s => !/[ঀ-৿]/.test(s);
const clink = c => { const [a, i] = c.split("."), t = T[a] || EXTRA.find(t => t.id === a); return `<a href="${HB(t.v)}-${a}~${i}"><span class="bnx">${fmt(CH[a][i].t)}</span><span class="en${nob(CH[a][i].t) ? " dup" : ""}" lang="en">${fmt(EN[a][i][0])}</span></a>`; };
// নিজের offline file-এ বই থেকে কাটা diagram থাকে; না থাকলে কিছুই দেখায় না
const mfOne = ([lo, hi, i, w], cap) => `<figure class="mf">${cap ? `<figcaption>Q${lo}${hi > lo ? "-" + hi : ""}</figcaption>` : ""}<img src="data:image/webp;base64,${MFI[i]}" alt="Q${lo}${hi > lo ? "-" + hi : ""}-এর diagram" style="width:${Math.round(w * 1.3)}px" loading="lazy"></figure>`;
const mfOf = (id, n) => (MF[id] || []).filter(f => f[0] <= n && n <= f[1]).map(f => mfOne(f)).join("");
const mfAll = (id, head) => MF[id] ? `<details class="hints" data-mf="${id}"><summary>${head || "Diagram আর graph"} (${MF[id].length}টা)</summary><div class="mfs"></div></details>` : "";
document.addEventListener("toggle", e => { const d = e.target; if (!d.open || !d.dataset) return; if (d.dataset.mf) { const b = d.querySelector(".mfs"); if (!b.innerHTML) b.innerHTML = MF[d.dataset.mf].map(f => mfOne(f, 1)).join(""); } if (d.dataset.mq) { const [id, n] = d.dataset.mq.split("~"), b = d.querySelector(".mfq"); if (b && !b.innerHTML) b.innerHTML = mfOf(id, +n); } }, true);
const hint = q => `<p>${fmt(q.h)}${q.c.length ? `<br><b>Lesson:</b> ${q.c.map(clink).join(", ")}` : ""}</p>`;
const wrongs = id => [...new Set(String(rec(id).wrong || "").replace(/[০-৯]/g, d => d.charCodeAt(0) - 2534).match(/\d+/g) || [])].map(Number).filter(n => BQ[id][n - 1]);
const markWrong = id => { const n = wrongs(id); document.querySelectorAll(`[id="r-${id}"] ~ .hints [data-q]`).forEach(d => d.classList.toggle("was", n.includes(+d.dataset.q))); };
function redo(id) { const B = BQ[id]; if (!B) return ""; const n = wrongs(id); return n.length ? `<b>আবার পড়ুন</b>${n.map(n => `<p><b>Q${n}:</b> ${mfOf(id, n)}${fmt(B[n - 1].h)}<br>${B[n - 1].c.map(clink).join(", ")}</p>`).join("")}` : ""; }
// ---------- Big Book ----------
const bigExp = (q, ok) => { const m = BKM[q.bk].q[q.n - 1], nt = EM && q.k === "qc" && q.B !== "-" ? "" : BNOTE[q.id], W2 = (m.w || []).map(i => WORDS[i]).filter(Boolean); return `${pplus(q, ok)}<div class="exp ${ok ? "y" : "n"}"><b class="vd">সঠিক উত্তর ${"ABCDE"[q.a]}</b>${nt ? `<p class="note">${nt}</p>` : ""}${hint(BQ[q.bk][q.n - 1])}</div>${W2.length ? `<div class="exp"><b>এই প্রশ্নে আপনার তালিকার শব্দ</b><dl class="wl">${W2.map(o => `<div><dt lang="en">${o.w}</dt><dd>${esc(o.bn)}</dd></div>`).join("")}</dl></div>` : ""}`; };
const bigPool = (y, d) => BIGR.flatMap(({ id }) => { const r = bres(id); return BKM[id].q.flatMap((q, i) => q.y === y && (!d || q.d === d) ? [{ id, n: i + 1, r: r[i], g: q.g }] : []); });
function vBig(b) { pdfAuto("big"); const PDF = PDFS.big, on = X && !X.over && X.qs[0]?.bk, all = BIGR.map(o => [o, bres(o.id)]), dn = all.reduce((s, [, r]) => s + [...r].filter(c => c !== "0").length, 0), ok = all.reduce((s, [, r]) => s + [...r].filter(c => c === "1").length, 0);
  const row = y => { const P = bigPool(y), dm4 = [1, 2, 3, 4].map(d => { const L = P.filter(o => BKM[o.id].q[o.n - 1].d === d); return `<button data-a="big" data-v="${y}~${d}" ${PDF && L.length ? "" : "disabled"} aria-label="${BY[y]}, ${DN[d]}">${dm(d)}<span>${L.filter(o => o.r !== "0").length} / ${L.length}</span></button>`; }).join(""); return `<div><b lang="en">${BY[y]}<small lang="bn">${P.length}টা প্রশ্ন</small></b>${dm4}</div>`; };
  return `${bhead(b, { n: 5020, d: dn, k: ok })}
  <div class="band"><div class="in"><h2>27টা test</h2><p class="soft">একটা section বেছে নিন। যত প্রশ্ন ঠিক হবে, ঘরটা তত ভরবে।</p><div class="tg">${Array.from({ length: 27 }, (_, i) => `<div><b lang="en">Test ${i + 1}</b>${all.filter(([o]) => o.t === i + 1).sort(([a], [c]) => "VQA".indexOf(a.k) - "VQA".indexOf(c.k) || a.j - c.j).map(([o, r]) => `<a href="#set-${o.id}" class="${o.k === "A" ? "old" : ""}${on === o.id ? " on" : ""}" style="--f:${Math.round(100 * [...r].filter(c => c === "1").length / r.length)}%" aria-label="Test ${o.t}, ${BV[o.k]} ${o.j}">${o.k}${o.j}</a>`).join("")}</div>`).join("")}</div><p class="tl"><span lang="en">V = Verbal</span><span lang="en">Q = Quant</span><span lang="en">A = Analytical</span></p></div></div>
  <div class="band panel"><div class="in"><h2>ধরন আর level বেছে practice</h2><p class="soft">27টা test থেকে একই ধরনের 10টা প্রশ্ন। না করা প্রশ্ন আগে আসে।</p><div class="ty"><h3>এখনকার GRE-তে আছে</h3>${["rc", "sc", "lr", "qc", "ps", "di"].map(row).join("")}<h3>এখনকার GRE-তে নেই</h3><p class="soft">Antonym আর Analogy শব্দ শেখার জন্য ভালো। Logic Game শুধু ইচ্ছা হলে করুন।</p>${BOLD3.map(row).join("")}</div></div></div>`; }
// প্রতিটা বই আলাদা section: ভেতরে Verbal, Quant, Test, Writing
const HASQ = BOOKS.filter(b => b.s.some(x => BKM[sid(b, x)])), BINF = { "5lb": "The most practice, sorted by topic", og: "The test maker's own questions and 2 tests", quant: "Real GRE Quant questions with full explanations", ev: "Real GRE Verbal questions with full explanations", paper: "1 full ETS test with a 130 to 170 score", kaplan: "Verbal, vocabulary and writing", magoosh: "Questions by level and 1 full test", big: "27 older ETS tests" };
const bsum = b => b.s.reduce((o, x) => { const id = sid(b, x); if (!BKM[id]) return o; const r = bres(id); o.n += r.length; for (const c of r) { if (c !== "0") o.d++; if (c === "1") o.k++; } return o; }, { n: 0, d: 0, k: 0 });
const nf = n => n.toLocaleString("en-US");
const bgrp = x => /^Essay|^Writing/.test(x[3]) ? "Writing" : /Diagnostic|^Practice Test|Practice Set \d|(Verbal|Math) Section \d/.test(x[3]) ? "Test" : x[3] === "Worked Examples" && !x[4] ? "Worked Examples" : /^Verbal|^Vocabulary/.test(x[3]) || T[x[4]]?.v || EXTRA.find(t => t.id === x[4])?.v ? "Verbal" : "Quant";
const BNT = { paper: "After both sections you see a score from 130 to 170. The book prints only the answers, so the explanations were written for this app.", ev: "35 minutes for each set, as the book suggests.", quant: "40 minutes for each set, as the book suggests.", og: "দুই section শেষ হলে 130-170 score দেখাবে।", magoosh: "এই ক্রমে দিন। Verbal 1 শেষে 10 মিনিট বিরতি।" };
const SMP = { ev: [["og-63", "Verbal: Sample Questions"]], paper: [["og-63", "Verbal: Sample Questions"], ["og-135", "Quant: Sample Questions"], ["og-30", "Essay topics"]] }, smpH = id => SMP[id] ? `<div class="band"><div class="in"><p class="soft">The sample questions in the strategy chapters of this book are the same as in the ETS Official Guide: ${SMP[id].map(([k, t]) => `<a href="#set-${k}">${t}</a>`).join(", ")}.</p></div></div>` : "";
const bhead = (b, o) => bandH("b" + b.id, b.n, `<p>${nf(o.d)} of ${nf(o.n)} questions done${o.d ? `, ${nf(o.k)} correct` : ""}</p>`, `<div class="bar"><i style="width:${100 * o.d / o.n}%"></i></div>${pdfBox(b.id)}`, `<span class="bkw">${bcov(b.id)}</span>`, "bbk");
// কাগজে করার হিসাব, hint আর ছবি (set-এর পাতার নিচে, আর যে বইয়ের প্রশ্ন এখনও নেই সেখানে)
const bman = (x, id) => { const o = rec(id); return `<label>কয়টা করেছেন<input type="number" inputmode="numeric" min="0" max="${x[2] || 200}" data-b="${id}" data-f="done" id="d-${id}" value="${N(o.done) || ""}"></label><label>কয়টা ঠিক<input type="number" inputmode="numeric" min="0" max="${x[2] || 200}" data-b="${id}" data-f="ok" id="k-${id}" value="${o.done ? N(o.ok) : ""}"></label><label>ভুল প্রশ্নের নম্বর<input data-b="${id}" data-f="wrong" id="w-${id}" maxlength="300" placeholder="e.g. 4, 11, 23" value="${esc(o.wrong || "")}"></label>`; };
const bhints = id => BQ[id] ? `<details class="hints"><summary>প্রশ্ন ধরে hint</summary><p class="key"><span class="k1">ভুল হয়েছিল</span>${MF[id] ? `<span class="k2">ছবি আছে</span>` : ""}</p><div class="hl">${(wr => BQ[id].map((q, i) => { const m = (MF[id] || []).some(f => f[0] <= i + 1 && i + 1 <= f[1]); return `<details data-q="${i + 1}" class="${m ? "hasfig" : ""}${wr.includes(i + 1) ? " was" : ""}"${m ? ` data-mq="${id}~${i + 1}"` : ""}><summary><span class="vh">Q</span>${i + 1}</summary>${m ? '<div class="mfq"></div>' : ""}${hint(q)}</details>`; }).join(""))(wrongs(id))}</div></details>` : "";
const setTools = (x, id) => `<div class="band panel"><div class="in setx"><details class="man"><summary>কাগজে করলে নম্বর লিখুন</summary><p class="soft sm">${setPages(x)}</p><div class="mang">${bman(x, id)}</div><div class="sm" id="i-${id}">${setInfo(x, id)}</div></details><div class="redo" id="r-${id}">${redo(id)}</div>${bhints(id)}${mfAll(id)}</div></div>`;
function vBooks(id) {
  const b = BOOKS.find(b => b.id === id), nw = b => g3Old() && /^(ev|paper)$/.test(b?.id), more = BOOKS.filter(b => !HASQ.includes(b) && !nw(b));
  if (nw(b)) return `<div class="band panel"><div class="in"><h1>${b.n}</h1></div></div><div class="band"><div class="in">${g3Box()}</div></div>`;
  if (id === "big") return vBig(b);
  if (!b) return `<div class="shf hV shp"><div class="in">${BCR}<h1>Books</h1><p>${nf(HASQ.reduce((s, b) => s + bsum(b).n, 0))} questions in ${HASQ.length} books</p>${shelf9()}</div></div>${g3Ask() ? `<div class="band"><div class="in">${g3Box()}</div></div>` : ""}
  <div class="band panel"><div class="in"><h2>এখনও প্রশ্ন যোগ হয়নি</h2><div class="two tw">${more.map(b => `<a class="tr" href="#books-${b.id}"><span><b lang="en">${b.n}</b><small>${b.s.some(x => BQ[sid(b, x)]) ? "hint আর diagram আছে" : "কাগজের হিসাব রাখা যায়"}</small></span></a>`).join("")}</div></div></div>
  ${(w => w.length ? `<div class="band"><div class="in"><h2>আবার করতে হবে</h2>${w.map(({ b, x, id }) => `<p><a href="#${BKM[id] ? "set-" + id : "books-" + b.id}">${b.n}: ${x[3]}</a><br><span class="soft sm" lang="en">Q ${esc(rec(id).wrong)}</span></p>`).join("")}</div></div>` : "")(ALLSETS.filter(o => rec(o.id).wrong))}`;
  if (HASQ.includes(b)) { pdfAuto(id); const G = {}; b.s.forEach(x => (G[bgrp(x)] ??= []).push(x));
    const row = x => { const id = sid(b, x), r = bres(id), n = r.length, d = [...r].filter(c => c !== "0").length, k = [...r].filter(c => c === "1").length, m = (KEYS[id] || SEC[id] || TM[id])?.m; return `<a class="tr br2" href="#set-${id}"><span><b lang="en">${x[3]}</b><small>${m ? `${n}টা প্রশ্ন, ${m} মিনিট` : `${n}টা প্রশ্ন`}</small></span><span class="pr2">${d ? `<small>${k} / ${d}টা ঠিক</small>` : ""}<i class="bar"><i style="width:${100 * d / n}%"></i></i></span></a>`; };
    const K = ["Worked Examples", "Verbal", "Quant", "Test", "Writing"].filter(k => G[k]);
    return bhead(b, bsum(b)) + (id === "magoosh" ? mgLevels() : "") + K.map((k, i) => { const L = G[k].map(x => sid(b, x)); return `<div class="band${(i + (id === "magoosh")) % 2 ? " panel" : ""}"><div class="in"><h2 lang="en" class="gh">${k}<small lang="bn">${nf(L.reduce((s, id) => s + BKM[id].q.length, 0))}টা প্রশ্ন</small></h2>${k === "Test" && BNT[id] ? `<p class="soft">${BNT[id]}</p>` : ""}<div class="two tw">${G[k].map(row).join("")}</div></div></div>`; }).join("") + smpH(id); }
  return `<div class="band panel"><div class="in"><h1 lang="en">${b.n}</h1><p class="soft">এই বইয়ের প্রশ্ন app-এ এখনও নেই। বই দেখে করে এখানে নম্বর লিখে রাখতে পারেন।</p></div></div>
  <div class="band"><div class="in">${b.s.map(x => { const id = sid(b, x); return `<div class="bk"><div><b lang="en">${x[3]}</b><div class="soft sm">${setPages(x)}</div>${x[4] ? `<a class="sm" href="${base(x[4])}${x[4]}">এই topic-এর lesson</a>` : ""}<div class="sm" id="i-${id}">${setInfo(x, id)}</div></div>${bman(x, id)}<div class="redo" id="r-${id}">${redo(id)}</div>${bhints(id)}${mfAll(id)}</div>`; }).join("")}</div></div>`;
}
function saveSet(el) {
  const id = el.dataset.b, { x } = ALLSETS.find(o => o.id === id), o = { done: 0, ok: 0, wrong: "", ...rec(id) }, mx = x[2] || 200;
  if (el.dataset.f === "wrong") o.wrong = el.value.trim().slice(0, 300); else o[el.dataset.f] = Math.min(mx, Math.max(0, Math.round(+el.value) || 0));
  if (o.ok > o.done) { if (el.dataset.f === "ok") o.done = o.ok; else o.ok = o.done; }
  put("books", id, o); document.getElementById("d-" + id).value = o.done || ""; document.getElementById("k-" + id).value = o.done ? o.ok : ""; document.getElementById("i-" + id).textContent = setInfo(x, id); const R = document.getElementById("r-" + id), H = redo(id); if ((R._h ?? R.innerHTML) !== H) R.innerHTML = H; R._h = H; if (BQ[id]) markWrong(id); paint();
}
// ---------- বইয়ের answer sheet ----------
const omr = id => (ls.get("gre.omr", {}) || {})[id] || { a: {} }, setOmr = (id, o) => { const m = ls.get("gre.omr", {}) || {}; m[id] = o; ls.set("gre.omr", m); };
const KQ = Object.fromEntries(Object.entries(KEYS).map(([id, k]) => [id, k.t.split(" ").map(s => { const t = s[0]; return t === "n" ? { t, k: s.slice(1) } : t === "m" ? { t, n: +s[1], k: s.slice(2) } : { t, n: { 5: 5, 4: 4, s: 6 }[t], k: s.slice(1) }; })]));
const omHas = (z, v) => z.t === "c" ? v && [...z.k].every((_, i) => (v[i] || " ") !== " ") : z.t === "s" ? v?.length === 2 : !!v;
const omOk = (z, v) => omHas(z, v) && (z.t === "n" ? Math.abs(parseNum(v) - parseNum(z.k)) < 1e-6 : v === z.k);
const omEl = o => o.used ?? (o.from ? Math.round((Date.now() - o.from) / 1000) : 0);
function omRow(id, z, i, o) {
  const v = o.a[i] || "", fin = o.over, ok = fin && omOk(z, v), n = i + 1;
  const bub = (L, on, key, val, lab) => `<button data-a="bub" data-v="${i}~${val}" aria-pressed="${on}" ${fin ? "disabled" : ""} class="bb${z.t === "m" || z.t === "s" ? " sq" : ""}${on ? " on" : ""}${fin ? key ? " kk" : on ? " bad" : "" : ""}" aria-label="প্রশ্ন ${n}, ${lab || L}">${L}</button>`;
  const body = z.t === "n" ? `<input data-om="${i}" inputmode="text" autocomplete="off" maxlength="14" aria-label="প্রশ্ন ${n}-এর উত্তর" value="${esc(v)}" ${fin ? "disabled" : ""}>${fin && !ok ? `<span class="keyn">${z.k}</span>` : ""}` : z.t === "c" ? [...z.k].map((k, c) => `<span class="bg">${"ABC".split("").map((l, j) => bub("ABCDEFGHI"[c * 3 + j], v[c] === l, k === l, c + l, `ফাঁকা ${c + 1}, ${"ABCDEFGHI"[c * 3 + j]}`)).join("")}</span>`).join("") : `<span class="bg">${"ABCDEF".slice(0, z.n).split("").map(l => bub(l, v.includes(l), z.k.includes(l), l)).join("")}</span>`;
  return `<div class="om${fin ? ok ? " ok" : " miss" : ""}" id="o${i}"><b class="on">${n}</b><div class="bs">${body}</div>${fin ? `<span class="mk">${ok ? "✓" : "✕"}<span class="vh">${ok ? "ঠিক" : "ভুল"}</span></span>` : ""}${fin && KEYS[id].note?.[n] ? `<p class="soft sm">${KEYS[id].note[n]}</p>` : ""}</div>`;
}
function vSheet(id) {
  const K = KEYS[id], s = ALLSETS.find(o => o.id === id); if (!K) return vTest();
  const o = omr(id), Z = KQ[id], ok = o.over ? Z.filter((z, i) => omOk(z, o.a[i])).length : 0, fin = o.over, r = K.r?.split(" ")[20 - ok], cc = {};
  if (fin) Z.forEach((z, i) => { if (!omOk(z, o.a[i])) BQ[id][i].c.forEach(c => cc[c] = (cc[c] || 0) + 1); });
  const weak = Object.entries(cc).sort((a, b) => b[1] - a[1]).slice(0, 5), left = Z.filter((z, i) => !omHas(z, o.a[i])).length;
  return `<div class="band panel"><div class="in"><h1 lang="en">${s.x[3]}</h1><p>${s.b.n}, ${setPages(s.x)}, ${K.m} মিনিট</p>${fin ? "" : `<p class="soft">বই খুলে প্রশ্ন পড়ুন, উত্তর এখানে দাগ দিন। Option-এ অক্ষর না থাকলে উপর থেকে A, B, C ধরুন।</p>${mfAll(id)}`}</div></div>
  ${fin ? `<div class="band"><div class="in"><div class="result"><span class="ring xl" style="--p:${ok * 5}%"><b>${ok}/20</b></span><div>${r ? `<p class="soft">Estimated score</p><h2 class="big">${r}</h2>` : `<h2>20টার মধ্যে ${ok}টা ঠিক</h2>`}<p>সময় লেগেছে ${mmss(omEl(o) * 1000)}, বরাদ্দ ${K.m}:00</p><div class="row"><button data-a="omre">আবার দিন</button><a class="btn" href="#books-${s.b.id}">বইয়ের তালিকা</a></div></div></div>${weak.length ? `<h2 class="mt">আগে এগুলো পড়ুন</h2><ol class="next3">${weak.map(([c]) => `<li>${clink(c)}</li>`).join("")}</ol>` : ""}</div></div>` : ""}
  <div class="desk"><div class="omr">${Z.map((z, i) => omRow(id, z, i, o)).join("")}</div>${fin && redo(id) ? `<section class="sheet"><div class="s-q redo2">${redo(id)}</div></section>` : ""}</div>
  ${fin ? "" : `<div class="act"><div class="xin"><span class="res"><b id="omt">${mmss(omEl(o) * 1000)}</b> / ${K.m}:00</span><span class="soft" id="oml">${left ? `${left}টা উত্তর বাকি` : "সব উত্তর দেওয়া হয়েছে"}</span>${o.from ? `<button class="pri" data-a="omend">${omr.sure ? "নিশ্চিত, জমা দিন" : "জমা দিন"}</button>` : `<button class="pri" data-a="omgo">সময় শুরু করুন</button>`}</div></div>`}`;
}
const omTick = () => { const id = route()[1], o = omr(id), t = $("#omt"); if (t && o.from) { const e = omEl(o); t.textContent = mmss(e * 1000); t.classList.toggle("late", e > KEYS[id].m * 60); } };
const omPut = (i, v) => { const id = route()[1], o = omr(id); if (o.over) return; o.a[i] = v; if (!v) delete o.a[i]; o.from ??= Date.now(); setOmr(id, o); omr.sure = 0; };
function omDraw(i) { const id = route()[1], y = scrollY, f = document.activeElement?.dataset?.v; render(); scrollTo(0, y); if (f && document.activeElement === document.body) $(`#o${i} [data-v="${f}"]`)?.focus({ preventScroll: true }); }
const TESTS = [[5, 9, "Quant ছোট test"], [12, 21, "Quant Section 1"], [15, 26, "Quant Section 2"], [6, 9, "Verbal ছোট test", 1], [12, 18, "Verbal Section 1", 1], [15, 23, "Verbal Section 2", 1],
  [20, 35, "Quant: Easy", 0, 1], [20, 35, "Quant: Medium", 0, 2], [20, 35, "Quant: Hard", 0, 3], [20, 30, "Verbal: Easy", 1, 1], [20, 30, "Verbal: Medium", 1, 2], [20, 30, "Verbal: Hard", 1, 3], [20, 35, "Quant Diagnostic", 0, 9], [20, 30, "Verbal Diagnostic", 1, 9]];
const lvl = n => `<span class="lv" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
// ================= Shell: sidebar, topbar, settings =================
const ic = (d, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = { plan: "M4 6H20V20H4ZM4 10.5H20M8.5 3.5V7.5M15.5 3.5V7.5", home: "M4 11L12 4L20 11V20H14V14H10V20H4Z", topics: "M4 5H10V11H4ZM14 5H20V11H14ZM4 15H10V21H4ZM14 15H20V21H14Z", words: "M8 4H20V16H8ZM16 16V20H4V8H8", quant: "M4 13L7 12L10 19L14 5H20M15 12L20 18M20 12L15 18", verbal: "M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20C15 18 18 18 21 19V5C18 4 15 4 12 6ZM12 6V20", books: "M4 4H8V20H4ZM8 7H12V20H8ZM13.5 6.5L17 5.5L20.5 19L17 20Z", test: "M12 7A7 7 0 1 0 12 21A7 7 0 1 0 12 7ZM12 10V14L14 16M10 3H14", mistakes: "M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3ZM9 9L15 15M15 9L9 15", marks: "M6 4H18V21L12 16L6 21Z", progress: "M4 20H20M7 20V13M12 20V5M17 20V9", settings: "M4 7H13M17 7H20M4 17H7M11 17H20M15 4.500V9.500M9 14.500V19.500", practice: "M4 20L5 16L16 5L19 8L8 19ZM14 7L17 10", more: "M4 7H20M4 12H20M4 17H20", search: "M10.500 4A6.500 6.500 0 1 0 10.500 17A6.500 6.500 0 1 0 10.500 4ZM15.500 15.500L21 21", sun: "M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8ZM12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.400 6.400M17.600 17.600L19 19M5 19L6.400 17.600M17.600 6.400L19 5", moon: "M20 14A8.500 8.500 0 1 1 10 4A7 7 0 0 0 20 14Z", up: "M12 20V5M5 12L12 5L19 12", side: "M4 5H20V19H4ZM10 5V19", x: "M6 6L18 18M18 6L6 18", calc: "M6 3H18V21H6ZM9 7H15M9 12H9.01M12 12H12.01M15 12H15.01M9 16H9.01M12 16H12.01M15 16H15.01", list: "M9 6H20M9 12H20M9 18H20M4 6H4.010M4 12H4.010M4 18H4.010", full: "M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15", key: "M3 7H21V17H3ZM7 11H7.010M11 11H11.010M15 11H15.010M8 14H16", l: "M15 5L8 12L15 19", r: "M9 5L16 12L9 19", check: "M5 13L10 18L19 7", play: "M8 5L19 12L8 19Z", flame: "M12 3C13 8 18 9 18 15A6 6 0 0 1 6 15C6 12 8 11 9 8C10 9 11 10 11 11C12 9 12 6 12 3Z" };
const NAV = [["home", "Home"], ["topics", "Topics"], ["practice", "Practice"], ["words", "Vocabulary"], ["quant", "Quant"], ["verbal", "Verbal"], ["books", "Books"], ["test", "Tests"], 0, ["mistakes", "Mistakes"], ["marks", "Bookmarks"], ["progress", "Progress"], ["plan", "Study plan"], ["settings", "Settings"]];
const P = ls.get("gre.ui", {}) || {}, root = document.documentElement, theme0 = root.dataset.theme;
const isDark = () => P.theme ? P.theme === "dark" : theme0 ? theme0 === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
function ui(k, v) { if (k) { P[k] = v; ls.set("gre.ui", P); }
  if (P.theme) root.dataset.theme = P.theme; else if (theme0) root.dataset.theme = theme0; else delete root.dataset.theme;
  main.style.zoom = [.92, 1, 1.12, 1.25][P.size ?? 1]; document.body.classList.toggle("rail", !!P.rail); document.body.classList.toggle("navS", P.nav === "side"); document.body.classList.toggle("navT", P.nav !== "side"); document.body.classList.toggle("dark", isDark());
  const b = $("#theme"); if (b) { b.innerHTML = ic(isDark() ? IC.sun : IC.moon, 22); b.setAttribute("aria-label", isDark() ? "Light mode" : "Dark mode"); b.title = b.getAttribute("aria-label"); } }
function shell() {
  $("#side").innerHTML = LOGO + `<nav aria-label="All pages">${NAV.map(n => n ? `<a href="#${n[0]}" title="${n[1]}">${ic(IC[n[0]])}<span>${n[1]}</span></a>` : `<hr>`).join("")}</nav>`;
  $("#tabs").innerHTML = [["home", "Home"], ["topics", "Topics"], ["practice", "Practice"], ["test", "Tests"]].map(([k, t]) => `<a href="#${k}">${ic(IC[k], 22)}${t}</a>`).join("") + `<button data-a="nav" aria-label="More">${ic(IC.more, 22)}More</button>`;
  $("#brand").innerHTML = LOGO; $("#nav").innerHTML = MNAV.map(mItem).join(""); $("#me").innerHTML = `<div class="mi" data-mi="me"><a href="#progress">My study</a><button aria-label="My study menu" aria-expanded="false" data-a="mm">${chev}</button><div class="mp"></div></div>`;
  $("#menu").innerHTML = ic(IC.more, 24); $("#srch").innerHTML = ic(IC.search, 20) + "<span>Search</span>"; $("#top").innerHTML = ic(IC.up, 22); $("#foot").innerHTML = foot(); ui();
}
const navOpen = on => { document.body.classList.toggle("nav", on); $("#menu").setAttribute("aria-expanded", on); if (on) $("#side nav a")?.focus({ preventScroll: true }); };
const wideNav = () => innerWidth > 1020 && P.nav === "side" && !document.body.classList.contains("playing");
let toastT; function toast(t, label, fn) { const e = $("#toast"); e.innerHTML = `<span>${esc(t)}</span>${fn ? `<button>${label}</button>` : ""}`; e.classList.add("on"); if (fn) e.querySelector("button").onclick = () => { e.classList.remove("on"); fn(); }; clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), fn ? 7000 : 3000); }
const seg = (k, v, L) => `<div class="sg" role="group">${L.map(([x, t]) => `<button data-a="set" data-v="${k}~${x}" aria-pressed="${String(v) === String(x)}">${t}</button>`).join("")}</div>`;
const sw = (k, on, t) => `<button class="sw" role="switch" data-a="set" data-v="${k}~${on ? 0 : 1}" aria-checked="${!!on}" aria-label="${t}"><i></i></button>`;
const gname = g => g.id === "mine" ? "My words" : UI[g.bn] || g.bn;
// ================= Question bank: topic → concept → every question =================
const BN = { "5lb": "5 lb.", og: "ETS Official", quant: "ETS Quant", ev: "ETS Verbal", paper: "ETS Practice Book", kaplan: "Kaplan", magoosh: "Magoosh", big: "Big Book", app: "Extra" };
const VT = [{ id: "vocab", en: "Vocabulary practice", bn: "শব্দের অর্থ আর ব্যবহার", v: 1 }, { id: "writing", en: "Sentence correction", bn: "লেখার ভুল ধরা আর বাক্য গোছানো", v: 1 }, { id: "antonym", en: "Antonyms", bn: "বিপরীত অর্থের শব্দ", v: 1, old: 1 }, { id: "analogy", en: "Analogies", bn: "দুই জোড়া শব্দের একই সম্পর্ক", v: 1, old: 1 }, { id: "games", en: "Logic games", bn: "শর্ত মিলিয়ে সাজানোর ধাঁধা", v: 1, old: 1 }];
const TT = Object.fromEntries([...TOPICS, ...VTOPICS, ...EXTRA.filter(t => t.v !== 2), ...VT].map(t => [t.id, t]));
const BTQ = [...TOPICS.map(t => t.id), "qc"], BTV = [...VTOPICS.map(t => t.id), "roots", "vocab", "writing", "aw"], BTO = ["antonym", "analogy", "games"];
const setLv = (id, x) => { const s = x[3]; return /Advanced Quant/.test(s) ? 3 : +({ Easy: 1, Medium: 2, Hard: 3 }[s.match(/Easy|Medium|Hard/)?.[0]] || 0); };
let _bank; const bank = () => { if (_bank) return _bank; const A = new Map(), Tp = {}, C = {};
  const add = o => { A.set(o.k, o); for (const t of o.t) (Tp[t] ??= []).push(o.k); for (const c of o.c) (C[c] ??= []).push(o.k); };
  for (const b of HASQ) for (const x of b.s) { const id = sid(b, x); if (!BKM[id]) continue; const sl = setLv(id, x);
    BKM[id].q.forEach((q, i) => { const n = i + 1, y = q.y, tg = (typeof TAG !== "undefined" && TAG[id]?.[i]) || BQ[id][i].c.filter(c => TT[c.split(".")[0]]); let c = tg, t;
      if (y === "an" || y === "at" || y === "lg") { t = [{ an: "analogy", at: "antonym", lg: "games" }[y]]; c = []; }
      else if (WR.has(id)) { t = ["writing"]; c = []; } else if (AW.has(id)) { t = ["aw"]; }
      else { t = [...new Set(c.map(c => c.split(".")[0]))]; if (VC.has(id)) { t = ["vocab"]; } if (q.k === "qc" && !t.includes("qc")) t.push("qc"); if (!t.length) t = [stub(id, n).t]; }
      const L = lvOf(id, n), d = q.d ? Math.min(3, q.d) : { Basic: 1, Intermediate: 2, Advanced: 3 }[L] || sl;
      add({ k: id + "~" + n, b: b.id, id, n, t, c, d, g: q.g, y }); }); }
  for (const q of ALLQ) add({ k: q.id, b: "app", id: "", n: 0, t: [q.t], c: [], d: q.d, g: q.p });
  return _bank = { A, T: Tp, C }; };
const resOf = o => o.id ? (resOf.c[o.id] ??= bres(o.id))[o.n - 1] : (z => z ? z.last === 0 ? "2" : "1" : "0")(S.qs[o.k]); resOf.c = {};
const qOf = k => { const o = bank().A.get(k); return o ? o.id ? stub(o.id, o.n) : Q[k] : null; };
const qkey = q => q.bk ? q.bk + "~" + q.n : !q.gen && !q.w && Q[q.id] ? q.id : null;
const where = o => o.id ? `${BN[o.b]} · ${setOf(o.id).x[3].replace(/ \(.*[ঀ-৿].*\)$/, "")} · Q${o.n}` : "Extra practice question";
const FL = { b: "", d: "", s: "", ...ls.get("gre.fl", {}) };
const pass = o => (!FL.b || o.b === FL.b) && (!FL.d || String(o.d) === FL.d) && (!FL.s || (FL.s === "m" ? marks().includes(o.k) : resOf(o) === FL.s));
const tally = L => { let d = 0, k = 0; for (const x of L) { const r = resOf(bank().A.get(x)); if (r !== "0") d++; if (r === "1") k++; } return { n: L.length, d, k, p: d ? Math.round(100 * k / d) : null }; };
const marks = () => S.meta.marks?.L || [];
const qgrid = (L, src) => `<div class="qn" data-src="${src}">${L.map((k, i) => { const r = resOf(bank().A.get(k)); return `<button data-a="qo" data-v="${k}" class="${r === "1" ? "ok" : r === "2" ? "no" : ""}" aria-label="Question ${i + 1}${r === "1" ? ", correct" : r === "2" ? ", wrong" : ""}">${i + 1}</button>`; }).join("")}</div>`;
const SRC = {}; // grid → its list, so a tapped number knows its neighbours
const chips = (k, L) => `<div class="cf2" role="group">${L.map(([v, t, n]) => `<button data-a="fil" data-v="${k}~${v}" aria-pressed="${FL[k] === v}">${t}${n != null ? `<small>${nf(n)}</small>` : ""}</button>`).join("")}</div>`;
function filters(all) { const O = all.map(k => bank().A.get(k)), nb = b => O.filter(o => o.b === b).length;
  return `<div class="fl2"><div><b>Book</b>${chips("b", [["", "All", O.length], ...Object.keys(BN).filter(nb).map(b => [b, BN[b], nb(b)])])}</div><div><b>Level</b>${chips("d", [["", "All"], ["1", "Easy"], ["2", "Medium"], ["3", "Hard"]])}</div><div><b>Show</b>${chips("s", [["", "All"], ["0", "Not done"], ["2", "Wrong"], ["1", "Correct"], ["m", "Bookmarked"]])}</div></div>`; }
const secOf = t => { const B = bank(), all = B.T[t] || []; let S;
  if (t === "writing") { S = [...new Set(all.map(k => { const o = B.A.get(k); return lvOf(o.id, o.n); }))].map(l => [l, "", all.filter(k => { const o = B.A.get(k); return lvOf(o.id, o.n) === l; })]); }
  else if (["antonym", "analogy", "games", "vocab", "aw"].includes(t)) { S = t === "vocab" || t === "aw" ? [...new Set(all.map(k => B.A.get(k).id))].map(id => [BN[B.A.get(all.find(k => B.A.get(k).id === id)).b] + ": " + setOf(id).x[3], "", all.filter(k => B.A.get(k).id === id)]) : [[1, "Easy"], [2, "Medium"], [3, "Hard"]].map(([d, n]) => [n, "", all.filter(k => B.A.get(k).d === d)]); }
  else { S = CH[t].map((c, i) => [EN[t][i][0], c.t, B.C[t + "." + i] || [], i]); const in1 = new Set(S.flatMap(s => s[2])), rest = all.filter(k => !in1.has(k)); const app = rest.filter(k => B.A.get(k).b === "app"), oth = rest.filter(k => B.A.get(k).b !== "app"); if (oth.length) S.push(["Mixed questions", "", oth]); if (app.length) S.push(["Extra practice", "", app]); }
  return S.filter(s => s[2].length); };
const barH = (o, c = "") => `<span class="bar ${c}"><i style="width:${100 * o.k / (o.n || 1)}%"></i><i class="w" style="width:${100 * (o.d - o.k) / (o.n || 1)}%"></i></span>`;
function vTopics(id, n) {
  const B = bank(), t = TT[id]; resOf.c = {};
  if (!t || !B.T[id]) { const row = x => { const t = TT[x], L = B.T[x]; if (!L) return ""; const o = tally(L); return `<a class="tp ${hcl(tpA(x))}" href="#topics-${x}">${art(tpA(x))}<span class="tpt"><b>${t.en}</b><small class="bnx">${t.bn}</small></span><span class="tpn"><b>${nf(o.n)}</b><small>${o.d ? `${nf(o.d)} done · ${o.p}%` : "questions"}</small></span>${barH(o)}</a>`; };
    const tot = nf([...B.A.values()].filter(o => o.id).length);
    return `${bandH("circle", "Topics", `<p>All ${tot} questions from your ${HASQ.length} books, sorted by topic. Pick a topic, then tap any question number.</p>`)}<div class="pg">${g3Need() ? g3Box() : ""}
    <h2 class="sh">Quant</h2><div class="tpg">${BTQ.map(row).join("")}</div><h2 class="sh">Verbal and writing</h2><div class="tpg">${BTV.map(row).join("")}</div><h2 class="sh">Older question types</h2><p class="soft">Only in the Big Book, and not on today's GRE. Antonyms and analogies are still good for vocabulary.</p><div class="tpg">${BTO.map(row).join("")}</div></div>`; }
  const all = B.T[id], o = tally(all), S = secOf(id), L = all.filter(k => pass(B.A.get(k))), les = CH[id] && `${t.v ? "#verbal-" : "#quant-"}${id}`; SRC.t = L;
  return `${bandH(tpA(id), t.en, `<p class="bnx">${t.bn}</p>`, les ? `<div class="row"><a class="btn" href="${les}">Lessons on this topic</a></div>` : "")}<div class="pg">
  <div class="stat"><span><b>${nf(o.n)}</b>questions</span><span><b>${nf(o.d)}</b>done</span><span><b>${o.p == null ? "–" : o.p + "%"}</b>correct</span>${barH(o)}</div>
  ${filters(all)}
  <div class="gob"><b>${nf(L.length)} question${L.length === 1 ? "" : "s"}</b>${L.length ? `<span class="row"><button class="pri" data-a="run" data-v="t~all">${ic(IC.play, 18)}Start</button><button data-a="run" data-v="t~10">Practice 10</button><button data-a="run" data-v="t~timed">Timed 10</button></span>` : ""}</div>
  ${L.length ? S.map((s, i) => { const Z = s[2].filter(k => pass(B.A.get(k))), z = tally(s[2]); if (!Z.length) return ""; const key = "s" + i; SRC[key] = Z; const did = "q" + (s[3] ?? "x" + i), op = OP[id] ? OP[id].has(did) : n != null && s[3] === n || (n == null && S.findIndex(s => s[2].some(k => pass(B.A.get(k)))) === i); return `<details class="cs" id="q${s[3] ?? "x" + i}" data-g="${key}" ${op ? "open" : ""}><summary><span class="cst"><b>${fmt(s[0])}</b>${s[1] && s[1] !== s[0] ? `<small class="bnx">${fmt(s[1])}</small>` : ""}</span><span class="csn">${z.d ? `${z.d} / ` : ""}${z.n}</span>${barH(z)}</summary><div class="csb">${op ? csBody(key, id, s[3]) : ""}</div></details>`; }).join("") : `<div class="empty"><h2>No questions match these filters</h2><p>Try another book, level or status.</p><button class="pri" data-a="fil" data-v="x~">Clear filters</button></div>`}</div>`;
}
const csBody = (key, t, i) => `<div class="row csr"><button data-a="run" data-v="${key}~10">Practice 10</button><button data-a="run" data-v="${key}~timed">Timed 10</button>${i != null ? `<a class="btn" href="${TT[t].v ? "#verbal-" : "#quant-"}${t}~${i}">Lesson</a>` : ""}</div>${qgrid(SRC[key], key)}`;
// one lesson concept → its questions
const conceptBox = (t, i) => { const L = bank().C[t + "." + i] || []; if (!L.length) return ""; const F = L.filter(k => !conceptBox.b || bank().A.get(k).b === conceptBox.b), key = "c", o = tally(L); SRC[key] = F; const nb = b => L.filter(k => bank().A.get(k).b === b).length;
  return `<section class="qbox" id="qb"><div class="sth"><h2>Practice this lesson</h2><span class="soft">${o.d ? `${o.d} of ${o.n} done` : `${o.n} questions`}</span></div><div class="cf2">${[["", "All", L.length], ...Object.keys(BN).filter(nb).map(b => [b, BN[b], nb(b)])].map(([v, x, n]) => `<button data-a="cbk" data-v="${v}" aria-pressed="${(conceptBox.b || "") === v}">${x}<small>${n}</small></button>`).join("")}</div><div class="row csr"><button class="pri" data-a="run" data-v="c~10">Practice 10</button><button data-a="run" data-v="c~timed">Timed 10</button></div>${qgrid(F, key)}</section>`; };
// passage and graph questions stay together
const packG = ks => { const A = bank().A, seen = new Set(), out = []; for (const k of ks) { if (seen.has(k)) continue; const o = A.get(k); if (o.g == null) { seen.add(k); out.push(k); } else for (const z of ks) { const p = A.get(z); if (p.g === o.g && p.id === o.id && !seen.has(z)) { seen.add(z); out.push(z); } } } return out; };
const take10 = (L, n = 10) => { const z = { 0: 0, 2: 1, 1: 2 }, A = bank().A, P = shuf(L).sort((a, b) => z[resOf(A.get(a))] - z[resOf(A.get(b))]); const out = []; for (const k of packG(P.slice(0, 60))) { if (out.length >= n) break; out.push(k); } return packG(out); };
const secsOf = q => q.k === "op" ? 300 : T[q.t]?.v || ["an", "at", "sc"].includes(q.y) ? q.p ? 100 : 60 : 105;
function go(ks, title, back, o = {}) { const qs = ks.map(qOf).filter(Boolean); if (!qs.length) return; if (o.timed) { const s = Math.round(qs.reduce((a, q) => a + secsOf(q), 0) * (o.pace || 1)); Object.assign(o, { test: 1, secs: s, lt: Date.now(), li: 0, from: Date.now(), end: Date.now() + s * 1e3 }); } delete o.timed; start({ title, back, qs, ...o }); }
// ================= pages =================
const lastLesson = () => ls.get("gre.last", null);
const empty = (h, p, href, t) => `<div class="empty"><h2>${h}</h2><p>${p}</p><a class="btn pri" href="${href}">${t}</a></div>`;
const today = () => { const o = { w: 0, q: 0, m: 0, v: 0, l: 0 }; for (const [k, d] of Object.entries(S.days)) if (k.startsWith(dstr())) for (const f in o) o[f] += N(d[f]); return o; };
const nextLesson = L => { for (const t of L) { const d = chDone(t.id), i = CH[t.id].findIndex((_, i) => !d.has(i)); if (i >= 0) return [t, i]; } return [L[0], 0]; };
function weakT() { return [...BTQ, ...BTV].filter(t => bank().T[t]).map(t => [t, tally(bank().T[t])]).filter(([, o]) => o.d >= 5 && o.p < 85).sort((a, b) => a[1].p - b[1].p).slice(0, 5); }
const tpA = x => ART[x] ? x : { vocab: "words", writing: "aw" }[x];
const readBar = v => { const L = chapters(v), n = ccount(v), d = L.reduce((a, t) => a + chDone(t.id).size, 0); return `<div class="rb9"><div class="bar"><i style="width:${100 * d / n}%"></i></div><span>${d} of ${n} read</span></div>`; };
// one of today's words, tap to turn it over
const wdCard = () => { const p = plan(), o = p.due[0] || p.again[0] || p.fresh[0] || WORDS[Math.floor(midnight() / DAY) % WORDS.length]; return `<button class="wf9" data-a="wflip" data-v="${o.w}" aria-pressed="false" aria-label="${o.w}, show the meaning"><span class="wfa"><b lang="en">${o.w}</b><small>${o.pos}</small><em>Tap for the meaning</em></span><span class="wfb"><b class="ct">${esc(o.bn)}</b><small lang="en">${esc(o.en)}</small></span></button>`; };
function vHome() {
  resOf.c = {}; const pd = dp(), c = { ...cfg(), per: perDay() }, d = today(), gq = gqDay(), gm = Math.round(gq * .6), gv = gq - gm, p = plan(), left = p.due.length + p.fresh.length + p.again.length, live = X && !X.over, ll = lastLesson();
  const [qt, qi] = nextLesson(chapters(0)), wk = weakT(), wq = wk.find(([t]) => !TT[t].v)?.[0] || nextTopic().id, wv = wk.find(([t]) => TT[t].v)?.[0] || nextTopic(VTOPICS).id;
  const exam = /^\d{4}-\d\d-\d\d$/.test(c.exam) ? Math.round((+new Date(c.exam + "T00:00:00") - midnight()) / DAY) : null, fresh = !Object.keys(S.days).length;
  const task = (ok, h, s, act) => `<li class="${ok ? "ok" : ""}"><i class="tick" aria-hidden="true">${ok ? ic(IC.check, 16) : ""}</i><span><b>${h}</b><small>${s}</small></span>${act}</li>`;
  const tasks = pd ? planTasks(pd) : [[d.w >= c.per || !left, "Words", `${d.w} of ${c.per} today${left ? `, ${left} waiting` : ""}`, `<a class="btn" href="#cards">Review</a>`], [d.l > 0, "Read one lesson", `${qt.en}: ${EN[qt.id][qi][0]}`, `<a class="btn" href="#quant-${qt.id}~${qi}">Read</a>`], [d.m >= gm, "Quant questions", `${d.m} of ${gm} today, from ${TT[wq].en}`, `<button data-a="tp10" data-v="${wq}">Practice</button>`], [d.v >= gv, "Verbal questions", `${d.v} of ${gv} today, from ${TT[wv].en}`, `<button data-a="tp10" data-v="${wv}">Practice</button>`]], nR = dueL().length, nM = mist().length; if (MK) tasks.unshift([false, "Mock test", `Section ${MK.i + 1} of ${MK.L.length} is ${mLeft() === "next" ? "next" : "running"}`, `<a class="btn" href="#mock">Continue</a>`]); if (!pd && nR + nM) tasks.push([false, "Mistakes", [nM && `${nf(nM)} to fix`, nR && `${nf(nR)} to review today`].filter(Boolean).join(", "), `<a class="btn" href="#mistakes">Open</a>`]); const nd = tasks.filter(t => t[0]).length;
  const nq = nf(HASQ.reduce((a, b) => a + bsum(b).n, 0)), go9 = (h, t) => `<a class="btn pri" href="${h}">${ic(IC.play, 18)}${t}</a>`, H = (a, h, b, r) => `${a ? `<p class="hk">${a}</p>` : ""}<h1>${h}</h1><p>${b}</p>${r}`;
  const hero = live ? H(X.test ? "Test in progress" : "Continue where you left off", esc(X.title), `Question ${X.i + 1} of ${X.qs.length}`, `<div class="rb9"><div class="bar"><i style="width:${100 * X.done.filter((x, i) => X.test ? has(X.ans[i], X.qs[i]) : x !== null).length / X.qs.length}%"></i></div></div><div class="row">${go9("#play", "Continue")}</div>`)
    : ll ? H("Continue your lesson", esc(ll.t), esc(ll.s), `<div class="row">${go9(ll.h, "Continue")}<a class="btn" href="${ll.h.split("~")[0]}">All lessons</a></div>`)
    : !fresh ? H("Next lesson", qt.en, EN[qt.id][qi][0], `<div class="row">${go9(`#quant-${qt.id}~${qi}`, "Start")}<a class="btn" href="#quant">All chapters</a></div>`)
    : H("", "GRE prep in Bangla and English", EM ? `${ccount(0) + ccount(1)} short lessons, ${nf(WORDS0 + GLO.length)} words and ${nq} questions from ${HASQ.length} books, sorted by topic.` : `${ccount(0) + ccount(1)} short lessons, flashcards for ${WORDS0} words, interactive graphs and timed tests.`, `<div class="row"><button class="pri" data-a="test" data-v="12">Start Quant diagnostic</button><button data-a="test" data-v="13">Verbal diagnostic</button></div><p class="hn9">20 questions each. The result shows which topics to study first.</p>`);
  const rd = v => ({ n: ccount(v), k: chapters(v).reduce((a, t) => a + chDone(t.id).size, 0) }), rq = rd(0), rv = rd(1), kn = WORDS.filter(o => card(o.w)).length, lm = mocks().at(-1);
  return `<section class="hro"><div class="hrt">${hero}</div>${mosaic()}</section>
  <div class="pg home">${g3Ask() ? g3Box() : ""}${bkDue()}<div class="hg">
  <section class="cd"><div class="sth"><h2>Today's plan</h2>${tasks.length ? `<span class="soft">${nd} of ${tasks.length} done</span>` : ""}</div>${pd ? missH(pd) : ""}${pd?.off || pd?.exam ? `<p>${pd.off ? "Day off. Rest today, or review a few words if you like." : "Good luck in your exam today."}</p>` : ""}<ul class="tasks">${tasks.map(t => task(...t)).join("")}</ul><a class="lnk pl7" href="#plan">${pd ? "See the full plan" : "Make a plan for your exam date"}</a></section>
  <aside class="hr2"><section class="cd day"><div class="hB"><span class="ring" style="--p:${Math.round(100 * Math.min(1, d.q / gq))}%"><b>${d.q}</b></span><span><b>Questions</b><small>${pd ? "Today's goal" : "Goal"} ${gq}${pd ? "" : " a day"}</small></span></div><div class="hG"><span class="ring" style="--p:${Math.round(100 * Math.min(1, d.w / ((pd ? N(pd.wt) : c.per) || 1)))}%"><b>${d.w}</b></span><span><b>Words</b><small>${pd ? "Today's goal" : "Goal"} ${pd ? N(pd.wt) : c.per}${pd ? "" : " a day"}</small></span></div><p>${ic(IC.flame, 20)}<b>${streak()}</b> day streak</p><p>${ic(IC.test, 20)}${exam != null && exam >= 0 ? `<b>${exam}</b> <a href="#plan">days to your exam</a>` : `<a href="#plan">Set your exam date</a>`}</p></section>
  <section class="cd"><h2>Topics to improve</h2>${wk.length ? `<div class="wk">${wk.slice(0, 4).map(([t, o]) => `<a href="#topics-${t}"><span>${TT[t].en}</span><b>${o.p}%</b>${barH(o)}</a>`).join("")}</div>` : `<p class="soft">Answer 5 questions in a topic and it will show up here if it needs work.</p><a class="btn" href="#topics">Choose a topic</a>`}</section></aside></div>
  <div class="sp4">${spn("triangle", "#quant", "Quant", `${chapters(0).length} chapters`, rq.k ? `${rq.k} of ${rq.n} lessons read` : `${rq.n} short lessons`, rq.k ? { ...rq, d: rq.k } : 0)}${spn("rc", "#verbal", "Verbal", `${chapters(1).length} chapters`, rv.k ? `${rv.k} of ${rv.n} lessons read` : `${rv.n} short lessons`, rv.k ? { ...rv, d: rv.k } : 0)}${spn("words", "#words", "Vocabulary", `${WORDS0} words in ${GROUPS.length - 1} groups`, kn ? `${kn} started, ${left} for today` : `${left} words for today`)}${spn("plan", "#test", "Tests", "Mock test, 1 h 58 min", lm ? `Last estimate ${mTot(lm)}` : "With an estimated score")}</div></div>
  <section class="shf hV"><div class="in"><div class="sth"><h2>Your books</h2><a href="#books">All books</a></div>${shelf9()}</div></section>`; }
function vCards() { const p = plan(), left = p.due.length + p.fresh.length + p.again.length; if (deck) { deck = null; cur = null; } if (!cur || !W[cur]) { cur = nextCard()?.w || null; open = false; }
  return `<div class="pg cards"><div class="ph"><div><h1>${left ? `${left} words left today` : "Done for today"}</h1><p class="soft">${p.due.length} to review, ${p.fresh.length} new</p></div><span class="row">${fcTop()}</span></div>${cur ? cardHtml(W[cur]) : `<div class="empty"><h2>All of today's words are done</h2><p>Come back tomorrow for the next review, or learn a few more now.</p><div class="row">${WORDS.some(o => !card(o.w)) ? `<button class="pri" data-a="more">Learn 5 more</button>` : ""}<button data-a="quiz" data-v="">Quiz</button></div></div>`}</div>`; }
const mist = () => { resOf.c = {}; return [...bank().A.values()].filter(o => resOf(o) === "2").map(o => o.k); };
function vSettings() { const c = cfg(), r = (t, s, x) => `<div class="sr"><span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span>${x}</div>`;
  return `<div class="pg set"><div class="ph"><h1>Settings</h1></div><section class="cd"><h2>Display</h2>${r("Theme", "", seg("theme", P.theme || "", [["", "Auto"], ["light", "Light"], ["dark", "Dark"]]))}${r("Menu", "On a laptop or tablet", seg("nav", P.nav || "", [["", "Top"], ["side", "Side"]]))}${r("Text size", "", seg("size", P.size ?? 1, [[0, "Small"], [1, "Normal"], [2, "Large"], [3, "Largest"]]))}${r("Lesson language", "Menus stay in English", seg("lang", lang, [["both", "Bangla + English"], ["bn", "Bangla"], ["en", "English"]]))}</section>
  ${WEB?.has ? `<section class="cd"><h2>Book questions</h2>${r("Your GRE-330 file", `${nf(totQ())} questions are saved in this browser`, `<button data-a="g3x">Remove</button>`)}${g3Old() ? g3Box() : ""}</section>` : g3Need() ? g3Box() : ""}<section class="cd"><h2>Practice</h2>${r("Word meanings", "Underline words you can tap for the Bangla meaning", sw("wd", P.wd !== 0, "Word meanings"))}${r("Show time", "How long you have spent on the question", sw("clock", P.clock !== 0, "Show time"))}${r("Instant check", "See the result as soon as you tap an option", sw("instant", P.instant, "Instant check"))}<button class="lnk" data-a="keys">Keyboard shortcuts</button></section>
  <section class="cd"><h2>Study plan</h2>${r("Exam date", "", `<input type="date" id="exam" aria-label="Exam date" value="${esc(c.exam)}">`)}${dp() ? `<p class="soft">Your plan sets the words and questions for each day.</p>` : `${r("New words a day", "", `<input type="number" id="per" min="5" max="60" aria-label="New words a day" value="${N(c.per)}">`)}${r("Questions a day", "", `<input type="number" id="gq" min="5" max="200" aria-label="Questions a day" value="${N(c.gq) || 20}">`)}`}<a class="btn" href="#plan">Open study plan</a></section>
  ${vBackup(r)}</div>`; }
// first line of a question
const pvText = async k => { const o = bank().A.get(k); if (!o.id) return Q[k].q.replace(/\{\d\}/g, "____").replace(/[_^]\{(.+?)\}|\[\[(.+?)\/\/(.+?)\]\]|\*\*/g, (m, a, b, c) => a ?? (b ? b + "/" + c : "")).slice(0, 170); if (!EM) return ""; const { Q: E } = await emTxt(), q = E[k]; if (!q) return ""; const t = txt(q.h || "").replace(/\s+/g, " ").trim(); return (BKM[o.id].q[o.n - 1].k === "qc" ? `${t ? t + ". " : ""}A: ${txt(q.A || "")}  B: ${txt(q.B || "")}` : t).slice(0, 170); };
const pvFill = () => { for (const e of document.querySelectorAll("[data-pv]")) { const k = e.dataset.pv; e.removeAttribute("data-pv"); pvText(k).then(t => { e.textContent = t || "Question " + k.split("~")[1]; }).catch(() => {}); } };
let tipT; async function tip(b) { const k = b.dataset.v, o = bank().A.get(k), e = $("#tip"); if (!o) return; const t = await pvText(k); if (!b.isConnected || tip.b !== b) return; e.innerHTML = `<b>${where(o)}</b>${o.d ? `<small>${DN[o.d]}</small>` : ""}${t ? `<p lang="en">${esc(t)}</p>` : ""}`; e.classList.add("on"); const r = b.getBoundingClientRect(), w = e.offsetWidth, h = e.offsetHeight; e.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px"; e.style.top = (r.top - h - 8 > 60 ? r.top - h - 8 : r.bottom + 8) + "px"; }
const tipOff = () => { clearTimeout(tipT); tip.b = null; $("#tip").classList.remove("on"); };
document.addEventListener("pointerover", e => { if (e.pointerType !== "mouse") return; const b = e.target.closest?.("[data-a=qo]:not(.blq)"); if (b === tip.b) return; tipOff(); if (b) { tip.b = b; tipT = setTimeout(() => tip(b), 260); } });
document.addEventListener("touchstart", e => { const b = e.target.closest?.("[data-a=qo]:not(.blq)"); tipOff(); if (b) { tip.b = b; tipT = setTimeout(() => { tip.hold = 1; tip(b); }, 480); } }, { passive: true });
document.addEventListener("touchmove", tipOff, { passive: true }); document.addEventListener("touchend", () => { clearTimeout(tipT); });
document.addEventListener("contextmenu", e => { if (e.target.closest?.("[data-a=qo]")) e.preventDefault(); });
document.addEventListener("toggle", e => { const d = e.target; if (d.matches?.(".cs")) { const t = route()[1]; OP[t] = new Set([...document.querySelectorAll(".cs[open]")].map(x => x.id)); } if (d.matches?.(".cs") && d.open) { const b = d.querySelector(".csb"); if (!b.innerHTML) b.innerHTML = csBody(d.dataset.g, route()[1], d.id[1] === "x" ? null : +d.id.slice(1)); } }, true);
// ================= Search: questions, words, lessons, sections, passages =================
const FQ = { tab: "all", b: "", t: "", s: "", x: false, n: 20 };
const plainQ = h => String(h || "").replace(/<\/span><span>/g, "/").replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<span class="q?bx">.*?<\/span>/g, "").replace(/<\/(p|li|div)>|<br>|<\/span><span class="q?td">/g, " ").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&(?:emsp|nbsp|#160);/g, " ").replace(/&#(\d+);/g, (m, c) => String.fromCharCode(c)).replace(/_{3,}/g, "____").replace(/\s+/g, " ").trim();
const low = s => s.replace(/[’‘]/g, "'").replace(/[−–]/g, "-").replace(/[“”]/g, '"').replace(/[A-Z]+/g, m => m.toLowerCase());
let IDX = null, idxP = null;
const indexQ = () => idxP ??= (async () => { const B = bank(), L = [], P = new Map(), pas = (k, h) => { if (!P.has(k)) { const d = plainQ(h); P.set(k, { d, l: low(d) }); } return P.get(k); }, mk = (o, d, p, e) => L.push({ o, d, l: low(d), p, e });
  const E = EM ? await emTxt() : null; let c = 0;
  for (const o of B.A.values()) { if (!o.id) { const q = Q[o.k], f = s => String(s).replace(/\{\d\}/g, "____").replace(/\[\[(.+?)\/\/(.+?)\]\]/g, "$1/$2").replace(/\*\*/g, ""); mk(o, plainQ(f(q.q)) + (q.o ? " · " + q.o.flat().map(f).join(" · ") : ""), q.p && PASS[q.p] ? pas("a" + q.p, PASS[q.p].x) : null, f(q.e || "")); continue; }
    const z = E?.Q[o.k]; if (!z) continue; if (++c % 900 === 0) await new Promise(r => setTimeout(r));
    const op = z.o ? z.o.flat().map(plainQ).filter(Boolean) : [], ab = z.A != null ? `A: ${plainQ(z.A)} · B: ${plainQ(z.B)}` : "";
    mk(o, [plainQ(z.h), ab, ...op].filter(Boolean).join(" · "), z.g != null && E.G[o.id + "~" + z.g] ? pas(o.id + z.g, E.G[o.id + "~" + z.g][0]) : null, z.e || ""); }
  return IDX = L; })();
const toks = s => { const T = []; low(nz(s)).replace(/"([^"]+)"|(\S+)/g, (m, a, b) => { const t = (a || b).trim(); if (t) T.push(t); }); return T.slice(0, 8); };
const tokRx = t => (/^[a-z0-9]/.test(t) ? "(?<![a-z0-9])" : "") + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const snip = (s, T, len = 190) => { const l = low(s), all = new RegExp(T.map(tokRx).join("|"), "g"), at = Math.max(0, l.search(all)); let a = at < len * .6 ? 0 : s.lastIndexOf(" ", at - 50) + 1, b = Math.min(s.length, a + len); if (b < s.length) b = s.lastIndexOf(" ", b) > a + 40 ? s.lastIndexOf(" ", b) : b;
  let o = a ? "… " : "", i = a; const c = l.slice(a, b); for (const m of c.matchAll(all)) { if (!m[0]) break; const p = a + m.index; let e = p + m[0].length; if (p < i) continue; while (/[a-z0-9]/.test(l[e] || "") && e < b) e++; o += esc(s.slice(i, p)) + `<mark class="hl">${esc(s.slice(p, e))}</mark>`; i = e; } return o + esc(s.slice(i, b)) + (b < s.length ? " …" : ""); };
function findQ(f) { const alt = Object.entries(BM).find(([k]) => nz(k) === nz(f))?.[1], bw = !alt && /[ঀ-৿]/.test(f) && low(f).length > 2 ? allW().filter(o => nz(o.bn).includes(nz(f))).slice(0, 8).map(o => low(o.w)) : [], T = bw.length ? bw : toks(alt || f); if (!T.length || !IDX || low(f).length < 2) return { T, R: [] };
  const X1 = bw.length ? [new RegExp(bw.map(tokRx).join("|"))] : T.map(t => new RegExp(tokRx(t))), W1 = bw.length ? X1 : T.map(t => new RegExp(tokRx(t) + "(?![a-z0-9])")), ph = !bw.length && T.length > 1 ? T.join(" ") : null, R = [];
  for (const z of IDX) { let r = -1, at = "d"; if (X1.every(x => x.test(z.l))) r = ph && z.l.includes(ph) ? 0 : W1.every(x => x.test(z.l)) ? 1 : 2;
    else if (z.p && X1.every(x => x.test(z.l) || x.test(z.p.l))) { r = 3; at = "p"; }
    else if (S.log[z.o.k]?.x && X1.every(x => x.test(low(S.log[z.o.k].x)))) { r = 0; at = "n"; } else if (FQ.x) { z.ep ??= plainQ(z.e); if (X1.every(x => x.test(low(z.ep)))) { r = 4; at = "e"; } }
    if (r >= 0) R.push([r, z, at]); }
  return { T, R: R.sort((a, b) => a[0] - b[0]) }; }
const qrow = ([, z, at], T) => { const r = resOf(z.o), t = TT[z.o.t[0]]; return `<button class="fr" data-a="qo" data-v="${z.o.k}"><i class="fd ${r === "1" ? "ok" : r === "2" ? "no" : ""}" role="img" aria-label="${r === "1" ? "Correct" : r === "2" ? "Wrong" : "Not done"}"></i><span><small>${where(z.o)}${t ? ` · ${t.en}` : ""}</small><span class="pv" lang="en">${at === "d" ? "" : `<b class="fw">${at === "n" ? "Your note" : at === "p" ? BKM[z.o.id]?.q[z.o.n - 1].k && !T_v(z.o) ? "Graph" : "Passage" : "Explanation"}:</b> `}${snip(at === "n" ? S.log[z.o.k].x : at === "p" ? z.p.d : at === "e" ? z.ep : z.d, T)}</span></span></button>`; };
const T_v = o => o.t.some(t => TT[t]?.v);
const recent = () => ls.get("gre.recent", []);
const remember = () => { const f = ask.trim(); if (f.length < 3) return; const L = recent().filter(x => !f.toLowerCase().startsWith(x.toLowerCase())); L.unshift(f); ls.set("gre.recent", L.slice(0, 8)); };
function found() { const f = nz(ask.trim()), alt = Object.entries(BM).find(([k]) => nz(k) === f)?.[1], has = s => nz(s).includes(f) || (alt && s.toLowerCase().includes(alt));
  if (f.length < 2) { const rc = recent(), chip = L => `<div class="cf2">${L.map(x => `<button data-a="ask" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>`; return `${rc.length ? `<div class="sth"><h2>Recent searches</h2><button class="lnk" data-a="norec">Clear</button></div>${chip(rc)}` : ""}<h2>Try one of these</h2>${chip(["standard deviation", "remainder", "inscribed", "compound interest", "laconic", "weaken the argument", "অনুপাত", "অহংকার"])}<div class="ftip"><h2>Search tips</h2><p>Use quotes for an exact phrase: <b>"at least one"</b>. Type more than one word to narrow the results. Press <b>/</b> on any page to come here.</p></div>`; }
  const ws = allW().filter(o => nz(o.w + " " + o.en + " " + o.bn).includes(f)).sort((a, b) => b.w.startsWith(f) - a.w.startsWith(f)), cs = FI.filter(c => has(c.s)).sort((a, b) => has(b.h) - has(a.h)), ps = Object.keys(PASS).filter(p => (PT[p] + PASS[p].x).toLowerCase().includes(f));
  const wd = f.split(/\s+/), ss = HASQ.flatMap(b => b.s.filter(x => BKM[sid(b, x)] && wd.every(w => (BN[b.id] + " " + x[3]).toLowerCase().includes(w))).map(x => [sid(b, x), `${BN[b.id]}: ${x[3]}`]));
  const { T: tk, R } = findQ(ask.trim()), cnt = (L, g) => { const o = {}; for (const r of L) for (const k of g(r[1].o)) o[k] = (o[k] || 0) + 1; return o; }, inB = r => !FQ.b || r[1].o.b === FQ.b, inT = r => !FQ.t || r[1].o.t.includes(FQ.t), inS = r => !FQ.s || (FQ.s === "m" ? marks().includes(r[1].o.k) : resOf(r[1].o) === FQ.s);
  const nB = cnt(R.filter(r => inT(r) && inS(r)), o => [o.b]), nT = cnt(R.filter(r => inB(r) && inS(r)), o => o.t), F = R.filter(r => inB(r) && inT(r) && inS(r)); SRC.find = F.map(r => r[1].o.k); const nq = R.length, wait = !IDX;
  const G = { q: ["Questions", nq], w: ["Words", ws.length], c: ["Lessons", cs.length], s: ["Sections", ss.length], p: ["Passages", ps.length] }, tot = Object.values(G).reduce((a, g) => a + g[1], 0), tab = FQ.tab !== "all" && !G[FQ.tab][1] && !(FQ.tab === "q" && wait) ? "all" : FQ.tab, one = tab !== "all";
  const more = (k, n) => !one && G[k][1] > n ? `<button data-a="ftab" data-v="${k}">Show all ${nf(G[k][1])}</button>` : "", sec = (k, h) => (one ? tab === k : G[k][1]) ? `<section class="fs">${one ? "" : `<div class="sth"><h2>${G[k][0]}<small>${nf(G[k][1])}</small></h2></div>`}${h}</section>` : "";
  const nQ = one ? FQ.n : 6, sel = `<label class="fsel"><span>Topic</span><select id="ft"><option value="">All topics</option>${Object.entries(nT).filter(([t]) => TT[t]).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<option value="${t}" ${FQ.t === t ? "selected" : ""}>${TT[t].en} (${n})</option>`).join("")}</select></label>`, ch = (k, L) => `<div class="cf2" role="group">${L.map(([v, t, n]) => `<button data-a="fq" data-v="${k}~${v}" aria-pressed="${FQ[k] === v}">${t}${n != null ? `<small>${nf(n)}</small>` : ""}</button>`).join("")}</div>`;
  const qh = wait ? `<p class="soft">Preparing the question search…</p>` : `${one ? `<div class="fl2"><div><b>Book</b>${ch("b", [["", "All", Object.values(nB).reduce((a, n) => a + n, 0)], ...Object.keys(BN).filter(b => nB[b] || FQ.b === b).map(b => [b, BN[b], nB[b] || 0])])}</div><div><b>Show</b>${ch("s", [["", "All"], ["0", "Not done"], ["2", "Wrong"], ["1", "Correct"], ["m", "Bookmarked"]])}</div><div class="frow">${sel}<label class="fex"><input type="checkbox" id="fx" ${FQ.x ? "checked" : ""}>Search explanations too</label></div></div><div class="gob"><b>${nf(F.length)} question${F.length === 1 ? "" : "s"}</b>${F.length ? `<span class="row"><button class="pri" data-a="run" data-v="find~all">${ic(IC.play, 18)}Start</button><button data-a="run" data-v="find~10">Practice 10</button><button data-a="run" data-v="find~timed">Timed 10</button></span>` : ""}</div>` : ""}<div class="frs" data-src="find">${F.slice(0, nQ).map(r => qrow(r, tk)).join("")}</div>${one && F.length > nQ ? `<p><button data-a="fmore">Show ${Math.min(30, F.length - nQ)} more</button></p>` : ""}${one && !F.length ? `<div class="empty"><h2>No questions match</h2><p>${R.length ? "Change the filters to see more." : FQ.x ? "Try a shorter word." : "Try a shorter word, or search the explanations too."}</p>${R.length ? `<button data-a="fq" data-v="x~">Clear filters</button>` : ""}</div>` : ""}${EM ? "" : `<p class="soft sm">Book questions can be searched in your GRE-330.html file.</p>`}`;
  if (!tot && !wait) return `<div class="empty"><h2>Nothing found for “${esc(ask.trim())}”</h2><p>Check the spelling, or try a shorter word.</p>${FQ.x || !EM ? "" : `<button data-a="fexp">Search the explanations too</button>`}</div>`;
  return `<div class="cf2 ftabs" role="group" aria-label="Result type">${[["all", ["All", tot]], ...Object.entries(G).filter(([k, g]) => g[1] || k === tab)].map(([k, g]) => `<button data-a="ftab" data-v="${k}" aria-pressed="${tab === k}">${g[0]}<small>${nf(g[1])}</small></button>`).join("")}</div>`
    + sec("w", ws.slice(0, one ? 60 : 2).map(wrow).join("") + more("w", 2)) + sec("c", `<div class="fcs">${cs.slice(0, one ? 60 : 4).map(c => `<p>${clink(c.id)}<small>${c.t.en}</small></p>`).join("")}</div>${more("c", 4)}`) + sec("s", `<div class="fcs">${ss.slice(0, one ? 80 : 4).map(([id, n]) => `<p><a href="#set-${id}">${esc(n)}</a><small>${nf(BKM[id].q.length)} questions</small></p>`).join("")}</div>${more("s", 4)}`) + (wait && !one ? qh : sec("q", qh + more("q", 6))) + sec("p", `<div class="fcs">${ps.map(p => `<p><a href="#passage-${p}" lang="en">${PT[p]}</a><small>Passage reader</small></p>`).join("")}</div>`); }
const showHits = () => { if (route()[0] !== "find") return; $("#hits").innerHTML = found(); paint(); pvFill(); $("#asx").hidden = !ask; };
let askT; const askNow = v => { ask = v; FQ.n = 20; $("#asx").hidden = !ask; clearTimeout(askT); askT = setTimeout(() => { showHits(); }, 130); };
const vFind = () => { if (!IDX) setTimeout(() => indexQ().then(showHits), 30); return `<div class="pg find"><div class="ph"><div><h1>Search</h1><p class="soft">Questions, words, lessons and sections in one place</p></div></div><div class="fbox">${ic(IC.search, 22)}<input id="ask" type="search" value="${esc(ask)}" placeholder="Search in English or Bangla" aria-label="Search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button class="ib" id="asx" data-a="ask" data-v="" aria-label="Clear search" ${ask ? "" : "hidden"}>${ic(IC.x, 20)}</button></div><div id="hits" aria-live="polite">${found()}</div></div>`; };
// ================= Backup =================
const doneN = D => { let n = 0; for (const [k, v] of Object.entries(D.qs || {})) n += +(v?.n > 0); for (const id in BKM) { const s = D === S ? bres(id) : D.books?.[id] ? withBooks(D, id) : ""; for (const c of s) if (c !== "0") n++; } return n; };
const withBooks = (D, id) => { const a = S.books; S.books = D.books; try { return bres(id); } finally { S.books = a; } };
const bInfo = D => ({ q: doneN(D), w: Object.values(D.cards || {}).filter(c => c?.n).length, m: D.meta?.marks?.L?.length || 0, t: Object.keys(D.tests || {}).length, d: new Set(Object.keys(D.days || {}).map(k => k.slice(0, 10))).size });
const packAll = () => JSON.stringify({ app: "gre330", v: 1, at: Date.now(), data: S, essay: essays(), last: lastLesson() });
const b64 = u => { let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const pipe = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const toCode = async () => "GRE330:" + b64(await pipe(new TextEncoder().encode(packAll()), new CompressionStream("deflate-raw")));
const readBack = async s => { s = s.trim(); if (/^GRE330:/.test(s)) s = new TextDecoder().decode(await pipe(Uint8Array.from(atob(s.slice(7).replace(/\s+/g, "")), c => c.charCodeAt(0)), new DecompressionStream("deflate-raw"))); const o = JSON.parse(s); if (o.app !== "gre330" || !o.data || typeof o.data !== "object") throw 0; return o; };
const bkDone = () => ls.set("gre.bk", { t: Date.now(), n: doneN(S) + Object.values(S.cards).filter(c => c?.n).length });
const ago = t => { const n = Math.round((midnight() - +new Date(new Date(t).toDateString())) / DAY); return n <= 0 ? "today" : n === 1 ? "yesterday" : n + " days ago"; };
const bkRow = i => `<dl class="bki"><div><dt>Questions done</dt><dd>${nf(i.q)}</dd></div><div><dt>Words started</dt><dd>${nf(i.w)}</dd></div><div><dt>Bookmarks</dt><dd>${nf(i.m)}</dd></div><div><dt>Tests</dt><dd>${nf(i.t)}</dd></div></dl>`;
function vBackup(r) { const b = ls.get("gre.bk", null); return `<section class="cd" id="bk"><h2>Backup</h2><p class="soft">Your progress is stored in this browser only. ${b ? `Last backup: ${ago(b.t)}.` : "You have not made a backup yet."}</p>${bkRow(bInfo(S))}
  ${r("Save a backup file", "Keep it in your drive, or open it on another device.", `<span class="row">${bkShare() ? `<button data-a="share">Share</button>` : ""}<button class="pri" data-a="backup">Download</button></span>`)}
  ${r("Restore from a file", "Your current progress stays. For each record, the newer one is kept.", `<label class="btn">Choose file<input type="file" id="restore" accept=".json,.txt,application/json,text/plain" class="vh"></label>`)}
  ${"CompressionStream" in window ? r("Move with a code", "Copy a code here, send it to yourself, and paste it in the app on your other device.", `<span class="row"><button data-a="code">Copy code</button><button data-a="pcode">Paste code</button></span>`) : ""}</section>`; }
const bkFile = () => new File([packAll()], `GRE-330-backup-${dstr()}.txt`, { type: "text/plain" });
const bkShare = () => { try { return matchMedia("(pointer:coarse)").matches && !!navigator.canShare?.({ files: [new File(["a"], "a.txt", { type: "text/plain" })] }); } catch { return false; } };
const dlg = h => { let d = $("#dlg"); if (!d) { d = document.createElement("dialog"); d.id = "dlg"; document.body.append(d); d.addEventListener("click", e => { if (e.target === d) d.close(); }); } d.innerHTML = h; d.showModal(); return d; };
let RB = null;
async function restore(f) { if (!f) return; const e = $("#restore"); let s; try { s = typeof f === "string" ? f : await f.text(); } catch { return toast("The file could not be read"); } if (e) e.value = ""; let o; try { o = await readBack(s); } catch { return toast(typeof f === "string" ? "This code is not complete. Copy it again." : "This is not a GRE 330 backup file"); }
  RB = o; const at = o.at || Math.max(0, ...COLS.flatMap(c => Object.values(o.data[c] || {}).map(v => N(v?.t)))); let n = 0; for (const c of COLS) for (const [id, v] of Object.entries(o.data[c] || {})) if (v && typeof v === "object" && N(v.t) > N(S[c][id]?.t)) n++;
  const mk = (o.data.meta?.marks?.L || []).filter(k => !marks().includes(k)).length, es = Object.keys(o.essay || {}).filter(k => o.essay[k] && !essays()[k]).length;
  dlg(`<h2>Restore this backup?</h2><p class="soft">Saved ${at ? new Date(at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "earlier"}</p>${bkRow(bInfo(o.data))}<p>${n || mk || es ? `This adds or updates ${nf(n + mk + es)} record${n + mk + es === 1 ? "" : "s"}. Nothing newer on this device is replaced.` : "Everything in this backup is already on this device."}</p><div class="row dr"><button data-a="dx">Cancel</button>${n || mk || es ? `<button class="pri" data-a="rgo">Restore</button>` : ""}</div>`); }
function restoreGo() { const o = RB; RB = null; $("#dlg").close(); if (!o) return; const was = JSON.stringify({ S, e: essays(), l: lastLesson() }), mine = marks(); let n = 0;
  for (const c of COLS) for (const [id, v] of Object.entries(o.data[c] || {})) if (v && typeof v === "object" && N(v.t) > N(S[c][id]?.t)) { S[c][id] = v; push(c, id); n++; }
  const L = [...new Set([...mine, ...(o.data.meta?.marks?.L || [])])]; if (L.length > marks().length) { put("meta", "marks", { L }); n++; }
  ls.set("gre.essay", { ...o.essay, ...Object.fromEntries(Object.entries(essays()).filter(([, v]) => v)) }); if (o.last && !lastLesson()) ls.set("gre.last", o.last); saveLocal(); render();
  toast("Backup restored", db ? null : "Undo", db ? null : () => { const w = JSON.parse(was); for (const c of COLS) S[c] = w.S[c] || {}; ls.set("gre.essay", w.e); ls.set("gre.last", w.l); saveLocal(); render(); toast("Restore undone"); }); }
// one quiet reminder on Home when a lot of new work has no copy
const bkDue = () => { if (!EM || db) return ""; const b = ls.get("gre.bk", null), n = Object.values(S.days).reduce((a, o) => a + N(o.w) + N(o.q), 0), z = ls.get("gre.bkz", 0); if (Date.now() - z < 7 * DAY || (b && Date.now() - b.t < 7 * DAY) || n - N(b?.dn) < 100) return ""; return `<section class="cd bkd"><span><b>Save a copy of your progress</b><small>${b ? `Last backup: ${ago(b.t)}` : "You have no backup yet"}</small></span><span class="row"><button data-a="bklater">Later</button><button class="pri" data-a="backup">Download backup</button></span></section>`; };
const bkPage = () => { const b = ls.get("gre.bk", {}); b.dn = Object.values(S.days).reduce((a, o) => a + N(o.w) + N(o.q), 0); ls.set("gre.bk", b); if (["home", "settings"].includes(route()[0])) { const y = scrollY; render(); scrollTo(0, y); } };
// ================= Practice log: time, reasons, notes, review dates =================
const WHY = { know: "Did not know it", slip: "Careless slip", read: "Misread it", time: "Ran out of time", guess: "Guessed" };
const lg = k => S.log[k] || {}, putLog = (k, o) => put("log", k, { ...lg(k), ...o });
function logRec(q, ok) { const k = qkey(q); if (!k) return; const o = lg(k), i = X?.qs.indexOf(q) ?? -1, s = i >= 0 ? Math.round((X.tm?.[i] || 0) / 1000) : 0, blank = i >= 0 && !has(X.ans[i], q), was = N(o.w) || (resOf.c = {}, resOf(bank().A.get(k) || {}) === "2" ? 1 : 0), z = { n: N(o.n) + 1 }; if (s >= 2) z.s = Math.min(s, 1800);
  if (!ok) Object.assign(z, { w: was + 1, f: 0, d: Date.now() + DAY, r: blank ? "time" : "" }); else if (was && N(o.f) < 3 && (o.d || !o.f)) { z.w = was; z.f = N(o.f) + 1; z.d = z.f >= 3 ? 0 : midnight() + [3, 10][z.f - 1] * DAY; }
  putLog(k, z); }
const dueL = () => { resOf.c = {}; const n = Date.now(), A = bank().A; return Object.keys(S.log).filter(k => A.has(k) && N(S.log[k].d) && S.log[k].d <= n && resOf(A.get(k)) === "1"); };
const laterL = () => { const n = Date.now(), A = bank().A; return Object.keys(S.log).filter(k => A.has(k) && N(S.log[k].d) > n && resOf(A.get(k)) === "1"); };
const isSlow = k => { const s = N(S.log[k]?.s); return s > 0 && s > 1.4 * secsOf(qOf(k)); };
const slowL = () => { const A = bank().A; return Object.keys(S.log).filter(k => A.has(k) && resOf(A.get(k)) === "1" && isSlow(k)); };
const notesL = () => { const A = bank().A; return Object.keys(S.log).filter(k => S.log[k].x && A.has(k)).sort((a, b) => N(S.log[b].xt) - N(S.log[a].xt)); };
const secs = s => mmss(s * 1000);
const noteBox = (k, ed) => { const x = lg(k).x || ""; return ed ? `<div class="nt"><label>Your note<textarea data-note="${k}" rows="3" placeholder="A rule, a word, or how you will solve it next time">${esc(x)}</textarea></label><button data-a="ndone" data-v="${k}">Done</button></div>` : x ? `<div class="nt"><b>Your note</b><p>${esc(x).replace(/\n/g, "<br>")}</p><button class="lnk" data-a="nedit" data-v="${k}">Edit note</button></div>` : `<button class="lnk nadd" data-a="nedit" data-v="${k}">Add a note</button>`; };
const whyBox = k => `<div class="why" data-why="${k}"><b>What went wrong?</b><div class="cf2" role="group">${Object.entries(WHY).map(([r, t]) => `<button data-a="why" data-v="${k}^${r}" aria-pressed="${lg(k).r === r}">${t}</button>`).join("")}</div></div>`;
const afterQ = (q, i) => { const k = qkey(q); return k ? `<div class="aft">${X.done[i] === false ? whyBox(k) : ""}<div data-nb="${k}">${noteBox(k)}</div></div>` : ""; };
function lap() { if (!X) return; const n = Date.now(); X.tm ??= []; while (X.tm.length < X.qs.length) X.tm.push(0); if (X.lt && (X.test || X.done[X.li] === null)) X.tm[X.li] += Math.min(n - X.lt, 6e5); X.lt = X.over || document.hidden || route()[0] !== "play" ? 0 : n; X.li = X.i; }
document.addEventListener("visibilitychange", () => { if (MK) saveM(); if (X && !X.over) { lap(); saveX(); } });
function upClock() { const e = $("#time"); if (!e || !X || X.over || X.test) return; const run = X.lt && X.done[X.i] === null ? Date.now() - X.lt : 0, t = N(X.tm?.[X.i]) + run; e.textContent = mmss(t); e.className = "up" + (t / 1000 > secsOf(X.qs[X.i]) && X.done[X.i] === null ? " lt" : ""); }
// ================= set builder =================
const BD0 = { sec: "q", t: [], b: [], d: [], k: [], s: ["0", "2"], n: 10, mode: "p", pace: 1 }, BD = { ...BD0, ...ls.get("gre.bld", {}) };
const CORE = ["writing", "aw", ...BTO]; const kd = new Map(), kindK = k => { if (!kd.has(k)) kd.set(k, kindOf(qOf(k))); return kd.get(k); };
const bTop = () => BD.sec === "q" ? BTQ : [...BTV, ...BTO];
function bldPool(skip) { resOf.c = {}; const B = bank(), top = bTop(), ts = BD.t.length ? BD.t : top.filter(t => !CORE.includes(t)), M = new Set(marks()), out = new Set();
  for (const t of ts) for (const k of B.T[t] || []) { if (out.has(k)) continue; const o = B.A.get(k); if (!top.includes(o.t[0])) continue; if (BD.b.length && !BD.b.includes(o.b)) continue; if (BD.d.length && !BD.d.includes(String(o.d))) continue; if (BD.k.length && skip !== "k" && !BD.k.includes(kindK(k))) continue; if (BD.mode === "t" && qOf(k).k === "op") continue;
    if (BD.s.length) { const r = resOf(o); if (!BD.s.some(x => x === "m" ? M.has(k) : x === "slow" ? r === "1" && isSlow(k) : r === x)) continue; } out.add(k); }
  return [...out]; }
const bldName = f => `${f.sec === "q" ? "Quant" : "Verbal"}${f.t.length ? ": " + f.t.slice(0, 2).map(t => TT[t].en).join(", ") + (f.t.length > 2 ? ` +${f.t.length - 2}` : "") : ""}`;
const bldInfo = f => [`${f.n} questions`, f.b.map(b => BN[b]).join(", "), f.d.map(d => DN[d] || d).join(", "), f.mode === "t" ? "timed" : "check as you go"].filter(Boolean).join(" · ");
const sets = () => S.meta.sets?.L || [];
function vBuild() { const L = bldPool(), B = bank(), ch = (f, A) => `<div class="cf2" role="group">${A.map(([v, t, n]) => { const on = Array.isArray(BD[f]) ? BD[f].includes(v) : String(BD[f]) === String(v); return `<button data-a="bld" data-v="${f}^${v}" aria-pressed="${on}">${t}${n != null ? `<small>${nf(n)}</small>` : ""}</button>`; }).join("")}</div>`, row = (t, h, s = "") => `<div class="brw"><div><b>${t}</b>${s ? `<small>${s}</small>` : ""}</div>${h}</div>`;
  const kc = {}; for (const k of bldPool("k")) kc[kindK(k)] = (kc[kindK(k)] || 0) + 1; for (const k of BD.k) kc[k] ??= 0; const n = Math.min(BD.n, L.length), sec = n ? take10(L, BD.n).reduce((a, k) => a + secsOf(qOf(k)), 0) * BD.pace : 0;
  return `${bandH("algebra", "Build a set", `<p>Leave a row empty to include everything.</p>`, JSON.stringify(BD) !== JSON.stringify(BD0) ? `<div class="row"><button data-a="bldx">Reset</button></div>` : "")}<div class="pg bld"><div class="cd">
  ${row("Section", ch("sec", [["q", "Quant"], ["v", "Verbal"]]))}${row("Topics", ch("t", bTop().filter(t => B.T[t]).map(t => [t, TT[t].en])), BD.t.length ? `${BD.t.length} chosen` : BD.sec === "v" ? "All current GRE types" : "All")}${row("Question type", ch("k", Object.entries(kc).sort((a, b) => b[1] - a[1]).map(([k, c]) => [k, k, c])), BD.k.length ? `${BD.k.length} chosen` : "All")}
  ${row("Books", ch("b", Object.keys(BN).map(b => [b, BN[b]])), BD.b.length ? `${BD.b.length} chosen` : "All")}${row("Level", ch("d", [["1", "Easy"], ["2", "Medium"], ["3", "Hard"]]), BD.d.length ? "" : "All")}${row("Include", ch("s", [["0", "New"], ["2", "Wrong"], ["1", "Correct"], ["slow", "Slow"], ["m", "Bookmarked"]]), BD.s.length ? "" : "All")}
  ${row("Questions", ch("n", [5, 10, 15, 20, 30, 40].map(x => [x, x])))}${row("Mode", ch("mode", [["p", "Check as you go"], ["t", "Timed test"]]))}${BD.mode === "t" ? row("Time", ch("pace", [[1, "GRE pace"], [1.5, "1.5× time"], [.75, "Fast"]]), sec ? `About ${Math.max(1, Math.round(sec / 60))} min` : "") : ""}</div>
  <div class="bgo"><span><b>${nf(L.length)}</b> question${L.length === 1 ? "" : "s"} match</span><span class="row"><button data-a="bsave" ${L.length ? "" : "disabled"}>Save set</button><button class="pri" data-a="bgo" ${L.length ? "" : "disabled"}>${ic(IC.play, 18)}Start ${n || ""}</button></span></div></div>`; }
const bldRun = f => { const keep = { ...BD }; Object.assign(BD, BD0, f); const L = bldPool(); let ks = take10(L, BD.n); const o = { n: BD.n, m: BD.mode, p: BD.pace, t: BD.nm || bldName(BD) }; const src = { ...BD }; for (const k in BD) delete BD[k]; Object.assign(BD, keep); if (!ks.length) return toast("No questions match this set now"); go(ks, o.t, "#practice", o.m === "t" ? { timed: 1, pace: o.p } : { again: ["bld", src] }); };
// a mixed set chosen from the record: due and wrong questions, weak topics, then new ones
function smart() { const B = bank(), pick = (L, n, have) => take10(L.filter(k => !have.has(k) && qOf(k).k !== "op"), n).slice(0, n), H = new Set(), add = L => L.forEach(k => H.add(k)), due = dueL(), bad = mist(), wk = weakT().map(x => x[0]).slice(0, 3); add(pick([...due, ...bad].filter(k => !B.A.get(k).t.some(t => CORE.includes(t))), 6, H)); const a = H.size; for (const t of wk) add(pick(B.T[t].filter(k => resOf(B.A.get(k)) === "0"), 3, H)); const b = H.size - a;
  const T0 = shuf([...BTQ.filter(t => t !== "qc"), "tc", "tcm", "se", "rc", "logic"]); for (const t of T0) { if (H.size >= 20) break; add(pick(B.T[t].filter(k => resOf(B.A.get(k)) === "0"), 2, H)); } return { L: packG([...H].slice(0, 20)), a, b }; }
const pace = () => { const o = {}; for (const [k, z] of Object.entries(S.log)) { if (!N(z.s) || !bank().A.has(k)) continue; const q = qOf(k); if (q.k === "op") continue; const t = kindK(k); (o[t] ??= { n: 0, s: 0, g: 0 }).n++; o[t].s += z.s; o[t].g += secsOf(q); } return Object.entries(o).filter(([, x]) => x.n >= 5).sort((a, b) => b[1].s / b[1].g - a[1].s / a[1].g); };
function vPractice() { const mk = (h, s, act, c = "") => `<section class="cd pr1 ${c}">${pa(h)}<h2>${h}</h2><p class="soft">${s}</p><div class="row">${act}</div></section>`, m = mist().length, w = wrongW().length, live = X && !X.over, du = dueL().length, pc = pace(), P0 = live ? "" : "pri";
  return `${bandH("aw", "Practice", `<p>Mixed sets, your own sets, and everything you got wrong</p>`)}<div class="pg"><div class="pgr two2">${live ? mk(esc(X.title), `Question ${X.i + 1} of ${X.qs.length}`, `<a class="btn pri" href="#play">Continue</a>`, "hot") : ""}
  ${mk("Recommended for you", "20 questions from your mistakes, your weak topics and new material", `<button class="${P0}" data-a="smart">Start 20</button>`, live ? "" : "hot")}${mk("Build a set", "Choose the topics, books, level, number and time", `<a class="btn" href="#build">Open builder</a>`)}</div>
  ${sets().length ? `<h2 class="sh">Your sets</h2><div class="cd bl">${sets().map((f, i) => `<div><button class="blq" data-a="bset2" data-v="${i}"><b>${esc(f.nm)}</b><small>${esc(bldInfo(f))}</small></button><button class="ib" data-a="bdel" data-v="${i}" aria-label="Delete ${esc(f.nm)}">${ic(IC.x)}</button></div>`).join("")}</div>` : ""}
  <h2 class="sh">Quick start</h2><div class="pgr">${mk("Quant mix", "Questions from every Quant topic", `<button data-a="mix" data-v="q~10">10 questions</button><button data-a="mix" data-v="q~timed">Timed 10</button>`)}${mk("Verbal mix", "Text Completion, Sentence Equivalence, Reading", `<button data-a="mix" data-v="v~10">10 questions</button><button data-a="mix" data-v="v~timed">Timed 10</button>`)}
  ${mk("Your mistakes", m + w + du ? [m && `${nf(m)} to fix`, du && `${nf(du)} to review`, w && `${w} words`].filter(Boolean).join(", ") : "Nothing here yet", `<a class="btn" href="#mistakes">Open</a>`)}${mk("By topic", "Filter by book, level and status", `<a class="btn" href="#topics">Choose a topic</a>`)}${mk("By book", "Work through a book in order", `<a class="btn" href="#books">Choose a book</a>`)}${mk("Words", "Quiz on the words you have studied", `<button data-a="quiz" data-v="">Quiz</button><a class="btn" href="#cards">Flashcards</a>`)}</div>
  ${pc.length ? `<h2 class="sh">Your pace</h2><section class="cd pc">${pc.map(([t, x]) => { const a = x.s / x.n, g = x.g / x.n, mx = Math.max(a, g) * 1.15; return `<div><span>${t}<small>${nf(x.n)} questions</small></span><span class="pcb"><i class="${a > g * 1.15 ? "w" : ""}" style="width:${100 * a / mx}%"></i><u style="left:${100 * g / mx}%"></u></span><span><b>${secs(a)}</b><small>target ${secs(g)}</small></span></div>`; }).join("")}</section>` : ""}</div>`; }
// ================= Mistakes =================
const MT = { tab: "fix", r: "" };
function vMistakes() { const B = bank(), A = B.A, w = wrongW(), G = { fix: mist(), due: dueL(), slow: slowL() }, late = laterL(), tot = G.fix.length + G.due.length + G.slow.length + late.length; if (!tot && !w.length) return `<div class="pg"><div class="ph"><h1>Mistakes</h1></div>${empty("No mistakes saved", "Every question you get wrong is kept here until you get it right.", "#practice", "Start practicing")}</div>`;
  if (!G[MT.tab]) MT.tab = "fix"; const rc = {}; for (const k of G.fix) { const r = lg(k).r; if (WHY[r]) rc[r] = (rc[r] || 0) + 1; } if (MT.r && !rc[MT.r]) MT.r = ""; const L = MT.tab === "fix" && MT.r ? G.fix.filter(k => lg(k).r === MT.r) : G[MT.tab]; SRC.m = L; const by = [...BTQ, ...BTV, ...BTO].map(t => [t, L.filter(k => A.get(k).t[0] === t)]).filter(x => x[1].length), nx = late.length ? Math.min(...late.map(k => S.log[k].d)) : 0;
  const about = { fix: "Answer one correctly and it leaves this list. It comes back later for a review.", due: "You got these right after a mistake. Answer them once more to make sure.", slow: "Correct answers that took much longer than the GRE allows." }[MT.tab], none = { fix: ["Nothing to fix", "Every question you missed has been answered correctly."], due: ["No reviews today", late.length ? `${late.length} question${late.length === 1 ? "" : "s"} will come back, the first on ${new Date(nx).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.` : "Questions you fix come back here after 3 and 10 days."], slow: ["No slow answers", "Your correct answers are within the GRE pace."] }[MT.tab];
  return `<div class="pg"><div class="ph"><div><h1>Mistakes</h1><p class="soft">${about}</p></div>${L.length ? `<span class="row"><button class="pri" data-a="run" data-v="m~10">Practice 10</button><button data-a="run" data-v="m~timed">Timed 10</button></span>` : ""}</div>
  <div class="cf2 ftabs" role="group">${[["fix", "To fix"], ["due", "Review"], ["slow", "Too slow"]].map(([k, t]) => `<button data-a="mtab" data-v="${k}" aria-pressed="${MT.tab === k}">${t}<small>${nf(G[k].length)}</small></button>`).join("")}</div>
  ${MT.tab === "fix" && Object.keys(rc).length ? `<div class="fl2 rs"><div><b>Reason</b><div class="cf2" role="group">${[["", "All", G.fix.length], ...Object.entries(rc).sort((a, b) => b[1] - a[1]).map(([r, n]) => [r, WHY[r], n])].map(([r, t, n]) => `<button data-a="mrs" data-v="${r}" aria-pressed="${MT.r === r}">${t}<small>${nf(n)}</small></button>`).join("")}</div></div></div>` : ""}
  ${L.length ? by.map(([t, Z], i) => { SRC["m" + i] = Z; return `<section class="cd mq"><div class="sth"><h2>${TT[t].en}</h2><a href="#topics-${t}">All questions</a></div>${qgrid(Z, "m" + i)}</section>`; }).join("") : `<div class="empty"><h2>${none[0]}</h2><p>${none[1]}</p></div>`}
  ${MT.tab === "fix" && w.length ? `<section class="cd mq"><div class="sth"><h2>Words</h2><button data-a="wquiz">Quiz these</button></div>${w.slice(0, 60).map(o => `<span class="wt"><b lang="en">${o.w}</b> ${esc(o.bn)}</span>`).join("")}</section>` : ""}</div>`; }
let mkTab = "b", noteT;
function vMarks() { const A = bank().A, M = marks().filter(k => A.has(k)), Z = notesL(), tab = mkTab === "n" ? "n" : "b", L = tab === "n" ? Z : M; SRC.b = L;
  return `<div class="pg"><div class="ph"><h1>Bookmarks and notes</h1>${L.length ? `<button class="pri" data-a="run" data-v="b~all">Practice all</button>` : ""}</div><div class="cf2 ftabs" role="group"><button data-a="mkt" data-v="b" aria-pressed="${tab === "b"}">Bookmarks<small>${nf(M.length)}</small></button><button data-a="mkt" data-v="n" aria-pressed="${tab === "n"}">Notes<small>${nf(Z.length)}</small></button></div>
  ${L.length ? `<div class="cd bl">${L.map(k => { const o = A.get(k), x = lg(k).x; return `<div><button class="blq" data-a="qo" data-v="${k}" data-src="b">${tab === "n" ? `<span class="nx">${esc(x)}</span>` : ""}<span class="pv" lang="en" data-pv="${k}"></span><small>${where(o)}</small></button>${tab === "b" ? `<button class="ib" data-a="unmark" data-v="${k}" aria-label="Remove bookmark">${ic(IC.x)}</button>` : ""}</div>`; }).join("")}</div>` : tab === "b" ? empty("No bookmarks yet", "Tap the bookmark icon on any question to keep it here.", "#topics", "Browse questions") : empty("No notes yet", "After you check an answer, choose “Add a note” under it.", "#practice", "Start practicing")}</div>`; }
// ================= result: topics and time =================
function report() { const J = X.qs.map((q, i) => i).filter(i => X.done[i] !== null), BA = bank().A, by = {}; for (const i of J) { const q = X.qs[i], t = BA.get(qkey(q))?.t[0] || q.t; if (!TT[t] || q.w) continue; const o = by[t] ??= { n: 0, ok: 0 }; o.n++; if (X.done[i]) o.ok++; }
  const L = Object.entries(by).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n || b[1].n - a[1].n), weak = L.filter(([t, o]) => o.ok < o.n && CH[t]).slice(0, 3); if (!L.length) return ""; const tm = i => N(X.tm?.[i]) / 1000, tg = i => secsOf(X.qs[i]) * (X.pace || 1), used = J.reduce((a, i) => a + tm(i), 0), goal = J.reduce((a, i) => a + tg(i), 0), slow = J.filter(i => tm(i) > tg(i) * 1.3 && tm(i) > 20 && X.qs[i].k !== "op").sort((a, b) => tm(b) / tg(b) - tm(a) / tg(a)).slice(0, 6), br = X.test && X.qs[0].bk && KEYS[X.qs[0].bk]?.r;
  return `${X.test ? secScore() : ""}${br ? `<div class="band"><div class="in"><p class="soft">Estimated score</p><h2 class="big">${br.split(" ")[20 - X.done.filter(Boolean).length]}</h2></div></div>` : ""}<div class="band panel"><div class="in two"><section><h2>Results by topic</h2>${L.map(([t, o]) => `<div class="acc"><a href="#topics-${t}">${TT[t].en}</a><div class="bar"><i style="width:${100 * o.ok / o.n}%"></i></div><span>${o.ok} / ${o.n}</span></div>`).join("")}${weak.length ? `<h2>Lessons to review first</h2><ol class="next3">${weak.map(([t]) => `<li><a href="${base(t)}${t}">${TT[t].en}</a></li>`).join("")}</ol>` : ""}</section>
  <section>${used > 5 ? `<h2>Time</h2><dl class="bki"><div><dt>Total</dt><dd>${secs(used)}</dd></div><div><dt>Per question</dt><dd>${secs(used / J.length)}</dd></div><div><dt>Target</dt><dd>${secs(goal / J.length)}</dd></div></dl>${slow.length ? `<h2>Slowest questions</h2><div class="slow">${slow.map(i => `<button data-a="see" data-v="${i}">Question ${i + 1}<b>${secs(tm(i))}</b><small>target ${secs(tg(i))}</small></button>`).join("")}</div>` : `<p class="soft">Every answer was close to the target time.</p>`}` : ""}</section></div></div>`; }
// ================= Words: meanings inside questions, word pages, games =================
const PSP = { n: "noun", v: "verb", a: "adj", r: "adv" }, WORDS0 = WORDS.length;
const GLO = GLTX.split("\n").map(l => { const [w, p, bn, en] = l.split("|"); return { w, pos: PSP[p], bn, en, hook: "", g: "mine", get ex() { return S.cards[w]?.x || ""; } }; }), GL = Object.fromEntries(GLO.map(o => [o.w, o]));
const MINE = { id: "mine", bn: "আমার শব্দ", same: [], words: [] }; GROUPS.push(MINE);
const wOf = w => W[w] || GL[w], allW = () => [...WORDS, ...GLO.filter(o => !W[o.w])];
function syncMine() { for (const w in S.cards) if (GL[w] && !W[w] && S.cards[w].n) { W[w] = GL[w]; WORDS.push(GL[w]); MINE.words.push(GL[w]); } for (const o of [...MINE.words]) if (!card(o.w)) { delete W[o.w]; WORDS.splice(WORDS.indexOf(o), 1); MINE.words.splice(MINE.words.indexOf(o), 1); } }
// every form of a word (devastate: devastated, devastating) points to the word itself
const forms = o => { const w = o.w, y = /[^aeiou]y$/.test(w), e = w.endsWith("e"), b = w.slice(0, -1), F = [w], dbl = /[^aeiou][aeiou][bdglmnprt]$/.test(w) ? w + w.slice(-1) : "", s = y ? b + "ies" : /(s|x|z|ch|sh)$/.test(w) ? w + "es" : w + "s";
  if (/verb/.test(o.pos) && !/adverb/.test(o.pos)) F.push(s, y ? b + "ied" : e ? w + "d" : w + "ed", e && !/ee$/.test(w) ? b + "ing" : w + "ing", ...(dbl ? [dbl + "ed", dbl + "ing"] : [])); if (/noun/.test(o.pos)) F.push(s); if (/adj/.test(o.pos)) F.push(y ? b + "ily" : /le$/.test(w) ? b + "y" : /ic$/.test(w) ? w + "ally" : w + "ly", y ? b + "iness" : w + "ness"); return F; };
const FM = new Map(); { const L = [...WORDS.slice(0, WORDS0), ...GLO]; for (const o of L) FM.set(o.w.toLowerCase(), o.w); for (const o of L) for (const f of forms(o)) if (!FM.has(f)) FM.set(f, o.w); }
const lem = f => FM.get(f.toLowerCase());
const wState = w => { const c = card(w); return !c ? "" : c.b >= 3 ? "Mastered" : c.b ? "Learning" : "Review again"; };
const wBadge = w => { const s = wState(w); return `<span class="ws ${s === "Mastered" ? "ok" : s === "Review again" ? "bad" : s ? "mid" : ""}">${s || "Not started"}</span>`; };
const lnBtn = (w, c = "") => card(w) ? wBadge(w) : `<button class="${c}" data-a="wlearn" data-v="${w}">Learn</button>`;
const sayB = w => `<button class="ib say2" data-a="say" data-v="${w}" aria-label="Listen to ${w}" title="Listen">${ic("M4 9H8L13 5V19L8 15H4ZM16 9A4 4 0 0 1 16 15M18.5 6.5A8 8 0 0 1 18.5 17.5", 20)}</button>`;
let WQ = null; const wqIx = () => { if (WQ || !IDX) return WQ; WQ = new Map(); for (const z of IDX) { const s = new Set(); for (const m of z.l.matchAll(/[a-z]{3,}/g)) { const w = FM.get(m[0]); if (w) s.add(w); } for (const w of s) WQ.has(w) ? WQ.get(w).push(z) : WQ.set(w, [z]); } return WQ; };
// ---- tap a word
const TAPZ = ".sheet .q,.sheet .s-p,.sheet .s-e,.sheet .ab", wdOn = () => P.wd !== 0 && !(route()[0] === "play" && X?.test && !X.over);
function wordAt(x, y) { let n, i; if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); n = p?.offsetNode; i = p?.offset; } else { const r = document.caretRangeFromPoint?.(x, y); n = r?.startContainer; i = r?.startOffset; } if (n?.nodeType !== 3) return null; const t = n.data; let a = i, b = i; while (a > 0 && /[A-Za-z]/.test(t[a - 1])) a--; while (b < t.length && /[A-Za-z]/.test(t[b])) b++; if (b - a < 3) return null; const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b); const R = r.getBoundingClientRect(); return x < R.left - 4 || x > R.right + 4 || y < R.top - 4 || y > R.bottom + 4 ? null : { f: t.slice(a, b), r, R }; }
function hlW() { if (!window.CSS?.highlights) return; CSS.highlights.delete("wd"); if (!wdOn()) return; const L = []; for (const e of document.querySelectorAll(TAPZ)) { const K = document.createTreeWalker(e, 4); for (let n; n = K.nextNode();) { if (n.parentElement.closest("button,summary,a,h2,h3,b.qno,.nt,.why,.qw,.bnx")) continue; for (const m of n.data.matchAll(/[A-Za-z]{3,}/g)) if (lem(m[0])) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); L.push(r); } } } if (L.length) CSS.highlights.set("wd", new Highlight(...L)); }
const sentOf = (n, f) => { const e = n?.parentElement?.closest("p,li,.q,.s-p,td,div"), t = (e?.textContent || "").replace(/[*]/g, "").replace(/\s+/g, " ").trim(), s = (t.match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g) || []).find(x => new RegExp(`\\b${f}\\b`).test(x))?.trim() || ""; return s.length > 30 && s.length < 330 && !/_{3}/.test(s) ? s.replace(new RegExp(`\\b${f}\\b`), "*$&*") : ""; };
let wpS = "", wpF = null; const wpOff = () => { const e = $("#wp"); if (e) { e.remove(); wpF?.isConnected && wpF.focus({ preventScroll: true }); wpF = null; CSS.highlights?.delete("wdon"); } };
function wpShow(w, R, f = w, s = "", from = null) { wpOff(); const o = wOf(w); if (!o) return; wpS = s; wpF = from; const sy = syn(w), n = wqIx()?.get(w)?.length, e = document.createElement("div"); e.id = "wp"; e.setAttribute("role", "dialog"); e.setAttribute("aria-label", "Meaning of " + w);
  e.innerHTML = `<div class="wph"><div><b lang="en">${w}</b><span class="soft">${o.pos}</span></div>${sayB(w)}<button class="ib" data-a="wpx" aria-label="Close">${ic(IC.x)}</button></div><p class="wpb">${esc(o.bn)}</p><p lang="en" class="wpe">${esc(o.en)}${sy.length ? `<br><small>Similar: ${sy.join(", ")}</small>` : ""}</p><div class="wpf">${lnBtn(w, "pri")}<a class="btn" href="#word-${w}">${n > 1 ? `In ${nf(n)} questions` : "More"}</a></div>`;
  document.body.append(e); if (innerWidth > 700) { const h = e.offsetHeight, W0 = e.offsetWidth; e.style.left = Math.max(12, Math.min(innerWidth - W0 - 12, R.left + R.width / 2 - W0 / 2)) + "px"; e.style.top = (R.bottom + h + 14 < innerHeight ? R.bottom + 8 : Math.max(8, R.top - h - 8)) + "px"; } else e.classList.add("sh"); if (from) e.querySelector("[data-a=wpx]").focus({ preventScroll: true }); }
document.addEventListener("click", e => { const t = e.target; if (t.closest?.("#wp")) { if (t.closest("a")) wpOff(); return; } const had = !!$("#wp"); if (had && !t.closest("[data-a=wtap]")) wpOff(); if (!wdOn() || t.closest("button,a,summary,input,textarea,label,[role=button]") || !t.closest(TAPZ) || !getSelection().isCollapsed) return; const h = wordAt(e.clientX, e.clientY), w = h && lem(h.f); if (!w) return; wpShow(w, h.R, h.f, sentOf(h.r.startContainer, h.f)); if (window.CSS?.highlights) CSS.highlights.set("wdon", new Highlight(h.r)); });
addEventListener("scroll", () => { if ($("#wp") && innerWidth > 700) wpOff(); }, { passive: true });
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#wp")) { wpOff(); e.stopImmediatePropagation(); } }, true);
function qWords(q) { const T = [q.o ? q.o.flat().map(x => plainQ(x)).join(" ") : "", plainQ(q.h || q.q || "")].join(" "), s = new Set(); for (const m of T.matchAll(/[A-Za-z]{3,}/g)) { const w = lem(m[0]); if (w) s.add(w); } return [...s].slice(0, 14); }
const wordsBox = q => { if (q.w || !T[q.t]?.v && !["an", "at", "sc", "rc"].includes(q.y)) return ""; const L = qWords(q.bk ? BC.get(q.id) || q : q); return L.length ? `<details class="qw"><summary>Words in this question (${L.length})</summary><ul>${L.map(w => `<li><button class="lnk" lang="en" data-a="wtap" data-v="${w}">${w}</button><span>${esc(wOf(w).bn)}</span>${lnBtn(w)}</li>`).join("")}</ul></details>` : ""; };
// ---- lists and pages
const wrow = o => `<div class="wl2"><div><a href="#word-${o.w}" lang="en">${o.w}</a><small>${o.pos}</small></div><div><b>${esc(o.bn)}</b><span lang="en">${esc(o.en)}</span></div><div>${sayB(o.w)}${lnBtn(o.w)}</div></div>`;
function hits() { const f = find.trim().toLowerCase(); return f ? allW().filter(o => (o.w + " " + o.en + " " + o.bn).toLowerCase().includes(f)).sort((a, b) => b.w.startsWith(f) - a.w.startsWith(f)) : null; }
function list() { const h = hits(); return h ? (h.length ? `<div class="cd wls">${h.slice(0, 40).map(wrow).join("")}</div>` : `<p>No word matches. Check the spelling.</p>`) : `<div class="grid">${GROUPS.filter(g => g !== MINE).map(g => { const n = g.words.filter(o => card(o.w)).length; return `<a class="tile" href="#words-${g.id}"><h3>${gname(g)}</h3><span class="bnx sm soft">${g.bn}</span><br><span class="soft sm" lang="en">${g.words.slice(0, 3).map(o => o.w).join(", ")}</span><div class="dots" aria-hidden="true">${g.words.map(o => { const c = card(o.w); return `<i class="${!c ? "" : c.b >= 3 ? "ok" : c.b ? "mid" : "bad"}"></i>`; }).join("")}</div><span class="sm">${n} of ${g.words.length} started</span></a>`; }).join("")}</div>`; }
function vWords(id) { const g = GROUPS.find(g => g.id === id), p = plan(), left = p.due.length + p.fresh.length + p.again.length, c = (h, s, b, k = "") => `<section class="cd pr1 ${k}">${pa(h)}<h2>${h}</h2><p class="soft">${s}</p><div class="row">${b}</div></section>`;
  if (g) return `${bandH(g === MINE ? "passage" : "words", g === MINE ? "My words" : gname(g), g === MINE ? `<p>Words you saved from your questions</p>` : `<p class="ct">${g.bn}</p>`, g.words.length ? `<div class="row"><button class="pri" data-a="learn" data-v="${g.id}">Flashcards</button><button data-a="quiz" data-v="${g.id}" ${g.words.length < 5 ? "disabled" : ""}>Quiz</button><a class="btn" href="#games">Games</a></div>` : "")}<div class="pg">
    ${g.same.length ? `<section class="cd syp"><h2>Words that mean almost the same</h2>${g.same.map(s => `<p lang="en">${s.map(w => wOf(w) ? `<a href="#word-${w}">${w}</a>` : w).join("<i>=</i>")}</p>`).join("")}</section>` : ""}${g.words.length ? `<div class="cd wls">${g.words.map(wrow).join("")}</div>` : empty("No saved words yet", "Tap a word inside any question, then choose Learn.", "#wfreq", "See common words")}</div>`;
  return `${bandH("words", "Vocabulary", `<p>${WORDS0} words in groups, and meanings for ${nf(GLO.length)} more from your questions</p>`, `<div class="row"><a class="btn pri" href="#cards">${left ? `Start today's ${left} words` : "Open flashcards"}</a></div>`, wdCard(), "bwd")}<div class="pg"><div class="pgr">
  ${c("Flashcards", left ? `${left} words for today` : "Done for today", `<a class="btn pri" href="#cards">${left ? "Start" : "Open"}</a>`, "hot")}${c("Games", "Match, type, pair up synonyms, or race the clock", `<a class="btn" href="#games">Play</a>`)}${c("Quiz", "Meaning, synonym and blank questions", `<button data-a="quiz" data-v="">Start 12</button>`)}
  ${c("Most common in your questions", "Learn the words that appear most often", `<a class="btn" href="#wfreq">Open list</a>`)}${c("My words", MINE.words.length ? `${MINE.words.length} saved from your questions` : "Tap a word in a question to save it", `<a class="btn" href="#words-mine">Open</a>`)}</div>
  <div class="ph wgh"><h2>Word groups</h2><label><input id="find" type="search" placeholder="Search a word or a Bangla meaning" aria-label="Search words" value="${esc(find)}"></label></div><p class="key"><span class="w1">Mastered</span><span class="w2">Learning</span><span class="w3">Review again</span></p><div id="list">${list()}</div></div>`; }
const needIx = () => { if (!IDX) setTimeout(() => indexQ().then(() => { if (/^(word|wfreq)$/.test(route()[0])) { const y = scrollY; render(); scrollTo(0, y); } }), 30); };
let wqN = 12; function vWord(w) { const o = wOf(w); if (!o) return `<div class="pg">${empty("Word not found", "Check the spelling, or search for it.", "#find", "Search")}</div>`; needIx(); const g = GROUPS.find(g => g.id === o.g), s = syn(w), R = wqIx()?.get(w) || [], c = card(w), F = forms(o), T = F.filter(f => FM.get(f) === w); SRC.word = R.map(z => z.o.k); const ex = o.ex ? `<p lang="en" class="wex">${exHtml(o)}</p>` : "";
  return `<div class="pg"><section class="cd wpg"><div class="wpt"><h1 lang="en">${w}</h1><span class="soft">${o.pos}</span>${sayB(w)}</div><p class="mean">${esc(o.bn)}</p><p lang="en" class="wen">${esc(o.en)}</p>${s.length ? `<p class="wsy"><span class="soft">Similar</span>${s.map(x => wOf(x) ? `<a href="#word-${x}" lang="en">${x}</a>` : `<span lang="en">${x}</span>`).join("")}</p>` : ""}${ex}${o.hook ? `<p class="soft"><b>মনে রাখুন:</b> ${esc(o.hook)}</p>` : ""}
  <div class="row">${c ? `${wBadge(w)}<span class="soft">Next review ${c.d <= Date.now() ? "today" : new Date(c.d).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>${o.g === "mine" ? `<button class="lnk" data-a="wdrop" data-v="${w}">Remove from my words</button>` : ""}` : `<button class="pri" data-a="wlearn" data-v="${w}">Learn this word</button>`}${o.g !== "mine" ? `<a class="btn" href="#words-${g.id}">${gname(g)}</a>` : ""}</div></section>
  <div class="ph wgh"><div><h2>In your questions</h2><p class="soft">${!IDX ? "Looking through the questions…" : R.length ? `${nf(R.length)} question${R.length === 1 ? "" : "s"}` : EM ? "This word is not in any question." : "Book questions can be searched in your GRE-330.html file."}</p></div>${R.length ? `<span class="row"><button class="pri" data-a="run" data-v="word~10">Practice ${Math.min(10, R.length)}</button></span>` : ""}</div><div class="frs" data-src="word">${R.slice(0, wqN).map(z => qrow([0, z, "d"], T)).join("")}</div>${R.length > wqN ? `<p><button data-a="wmore">Show more</button></p>` : ""}</div>`; }
let wfA = false, wfN = 30; const wfL = () => [...wqIx()].map(([w, L]) => [w, L.filter(z => T_v(z.o)).length]).filter(([w, n]) => n && (wfA || !card(w))).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
function vFreq() { needIx(); const L = IDX ? wfL() : []; return `${bandH("stats", "Most common in your questions", `<p>${EM ? "Start from the top. These words help you with the most questions." : "This list needs your GRE-330.html file, where the book questions are."}</p>`, L.length && !wfA ? `<div class="row"><button class="pri" data-a="wnext">Learn the next 10</button></div>` : "")}<div class="pg"><div class="cf2 ftabs" role="group"><button data-a="wfa" data-v="" aria-pressed="${!wfA}">Not started</button><button data-a="wfa" data-v="1" aria-pressed="${wfA}">All</button></div>${IDX ? `<div class="cd wls">${L.slice(0, wfN).map(([w, n]) => wrow(wOf(w)).replace("</small>", ` · ${nf(n)} Verbal question${n === 1 ? "" : "s"}</small>`)).join("")}</div>${L.length > wfN ? `<p><button data-a="wfm">Show 30 more</button></p>` : ""}` : `<p class="soft">Counting the words…</p>`}</div>`; }
// ---- flashcards
const fcTop = () => `<button data-a="rev" aria-pressed="${!!P.rev}">Bangla first</button>${undo ? `<button data-a="undo">Undo last</button>` : ""}`;
function cardHtml(o) { const c = card(o.w), s = syn(o.w), g = GROUPS.find(g => g.id === o.g), rv = P.rev && !open;
  return `<section class="fc in2${open ? " op1" : ""}" data-w="${o.w}" aria-live="polite"><i class="sw1" aria-hidden="true">Know</i><i class="sw0" aria-hidden="true">Forgot</i><div class="row"><span class="soft sm">${g === MINE ? "My words" : esc(gname(g))} · ${c ? "Review" : "New word"}</span><span style="margin-left:auto">${rv ? "" : sayB(o.w)}</span></div>
  ${rv ? `<div class="mean big2">${esc(o.bn)}</div>${o.ex ? `<div lang="en">${exHtml(o, 1)}</div>` : ""}` : `<div><span class="word" lang="en">${o.w}</span> <span class="soft">${o.pos}</span></div>`}
  ${open ? `<div class="mean">${esc(o.bn)}</div><div lang="en">${esc(o.en)}</div>${s.length ? `<div><span class="soft">Similar</span> <span lang="en">${s.join(", ")}</span></div>` : ""}${o.ex ? `<div lang="en">${exHtml(o)}</div>` : ""}${o.hook ? `<div class="soft"><b>মনে রাখুন:</b> ${esc(o.hook)}</div>` : ""}<p class="swh soft">Swipe right if you know it, left if you forgot</p>
  <div class="foot">${["Forgot", "Hard", "Know"].map((t, i) => `<button data-a="grade" data-v="${i}" class="${i === 2 ? "pri" : ""}">${t}<small>${gap(after(o.w, i))}</small></button>`).join("")}</div>`
  : `${!rv && o.ex ? `<div lang="en">${exHtml(o)}</div>` : ""}<div class="foot"><button class="pri one" data-a="flip">${rv ? "Show the word" : "Show meaning"}</button></div>`}</section>`; }
let drg = null; document.addEventListener("pointerdown", e => { const f = e.target.closest?.(".fc"); if (!f || e.target.closest("button,a") || e.button) return; drg = { f, x: e.clientX, y: e.clientY, d: 0 }; });
document.addEventListener("pointermove", e => { if (!drg || !open) return; const d = e.clientX - drg.x; if (Math.abs(d) < 8 && !drg.d) return; if (!drg.d) { try { drg.f.setPointerCapture(e.pointerId); } catch {} getSelection().removeAllRanges(); } drg.d = d; drg.f.classList.add("drag"); drg.f.style.transform = `translateX(${d}px) rotate(${d / 30}deg)`; drg.f.style.setProperty("--k", Math.max(0, Math.min(1, d / 110))); drg.f.style.setProperty("--f", Math.max(0, Math.min(1, -d / 110))); });
const swEnd = e => { if (!drg) return; const { f, d, x } = drg, tap = !d && Math.abs(e.clientX - x) < 8; drg = null; if (e.type === "pointercancel") { f.classList.remove("drag"); f.style.transform = ""; return; } if (!open) { if (tap && getSelection().isCollapsed) A.flip(); return; } if (Math.abs(d) > 110) { f.classList.remove("drag"); f.style.transform = `translateX(${d > 0 ? 130 : -130}%) rotate(${d > 0 ? 12 : -12}deg)`; setTimeout(() => A.grade(d > 0 ? 2 : 0), matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 170); } else { f.classList.remove("drag"); f.style.transform = ""; f.style.setProperty("--k", 0); f.style.setProperty("--f", 0); } };
document.addEventListener("pointerup", swEnd); document.addEventListener("pointercancel", swEnd);
// ---- games
const GN = { match: ["Match", "Join 6 words to their Bangla meanings"], pairs: ["Synonym pairs", "Find the 6 pairs that mean almost the same"], type: ["Listen and type", "Hear the word, read the meaning, spell it"], speed: ["60 seconds", "Choose as many right meanings as you can"] }, GSRC = { learn: "Words I am learning", bad: "Review again", mine: "My words", all: "All 600 words" };
let GM = null; const gSrc = () => P.gs && GSRC[P.gs] ? P.gs : "learn";
const gPool = s => s === "all" ? WORDS.slice(0, WORDS0) : s === "mine" ? MINE.words : s === "bad" ? wrongW() : WORDS.filter(o => card(o.w) && card(o.w).b < 5);
const gTake = n => { const L = shuf(gPool(gSrc())).slice(0, n); if (L.length < n) L.push(...shuf(WORDS.filter(o => !L.includes(o)).slice(0, 60)).slice(0, n - L.length)); return L; };
const bestG = () => S.meta.games || {};
function vGames(id) { if (!GN[id]) { GM = null; const B = bestG(); return `${bandH("games", "Games", `<p>Short rounds with the words you are learning</p>`)}<div class="pg"><div class="brw gsr"><div><b>Words</b></div><div class="cf2" role="group">${Object.entries(GSRC).map(([k, t]) => { const n = gPool(k).length; return `<button data-a="gsrc" data-v="${k}" aria-pressed="${gSrc() === k}">${t}<small>${n}</small></button>`; }).join("")}</div></div>${gPool(gSrc()).length < 6 ? `<p class="soft">You have fewer than 6 words here, so new words from the groups are added.</p>` : ""}<div class="pgr two2">${Object.entries(GN).map(([k, [t, s]]) => `<section class="cd pr1">${pa(t)}<h2>${t}</h2><p class="soft">${s}</p><div class="row"><a class="btn pri" href="#games-${k}">Play</a>${B[k] ? `<span class="soft">Best ${k === "match" || k === "pairs" ? mmss(B[k] * 1000) : k === "type" ? `${B[k]} of 10` : B[k]}</span>` : ""}</div></section>`).join("")}</div></div>`; }
  if (GM?.k !== id) gNew(id); return `<div class="pg gm"><div class="ph"><div><h1>${GN[id][0]}</h1><p class="soft">${GN[id][1]}</p></div><b id="gt" class="gt" role="timer"></b></div><div id="gb">${gBody()}</div></div>`; }
function gNew(k) { GM = { k, t0: Date.now(), ok: 0, bad: new Set(), seen: [], over: false, i: 0 }; if (k === "match") { const L = gTake(6); GM.seen = L.map(o => o.w); GM.A = shuf(L.map(o => ({ t: o.w, k: o.w, s: 0 }))); GM.B = shuf(L.map(o => ({ t: o.bn, k: o.w, s: 1 }))); GM.T = [...GM.A, ...GM.B]; }
  if (k === "pairs") { const pool = new Set(gPool(gSrc()).map(o => o.w)), all = shuf(GROUPS.flatMap(g => g.same.map(s => s.filter(wOf)))).filter(s => s.length > 1), L = [...all.filter(s => s.some(w => pool.has(w))), ...all].filter((s, i, a) => a.indexOf(s) === i).slice(0, 6); GM.T = shuf(L.flatMap((s, i) => shuf(s).slice(0, 2).map(w => ({ t: w, k: "p" + i, s: w })))); GM.seen = GM.T.map(x => x.t); }
  if (k === "type") GM.L = gTake(10); if (k === "speed") { GM.end = 0; gAsk(); } }
function gAsk() { const L = gTake(1), P1 = gPool(gSrc()), o = P1.length >= 6 ? pick(P1.filter(x => x !== GM.o)) : L[0], op = shuf(WORDS.filter(x => x.g !== o.g || o.g === "mine" && x !== o)).slice(0, 2); GM.o = o; GM.op = shuf([o, ...op]); }
function gBody() { const g = GM; if (g.over) { const ms = [...g.bad], t = g.k === "match" || g.k === "pairs"; return `<section class="cd gend"><h2>${t ? `Finished in ${mmss(g.time * 1000)}` : g.k === "type" ? `${g.ok} of 10 spelled right` : `${g.ok} right in 60 seconds`}</h2><p class="soft">${g.rec ? "Your best so far. " : ""}${ms.length ? `${ms.length} word${ms.length === 1 ? "" : "s"} to look at again` : "No mistakes"}</p><div class="row"><button class="pri" data-a="gagain">Play again</button><a class="btn" href="#games">All games</a></div></section>${ms.length || t ? `<div class="cd wls">${(ms.length ? ms : g.seen).map(w => wrow(wOf(w))).join("")}</div>` : ""}`; }
  if (g.T) { const b = x => { const i = g.T.indexOf(x); return `<button class="gx" data-a="gtap" data-v="${i}" ${x.done ? "disabled" : ""} aria-pressed="${g.sel === i}" ${x.s === 1 ? "" : 'lang="en"'}>${esc(x.t)}</button>`; }; return g.k === "match" ? `<div class="gmt"><div>${g.A.map(b).join("")}</div><div>${g.B.map(b).join("")}</div></div>` : `<div class="gpr">${g.T.map(b).join("")}</div>`; }
  if (g.k === "type") { const o = g.L[g.i], tts = document.body.classList.contains("tts"); return `<section class="cd gty"><div class="sth"><span class="soft">Word ${g.i + 1} of 10</span>${tts ? `<button data-a="say" data-v="${o.w}">Listen again</button>` : ""}</div><p class="mean big2">${esc(o.bn)}</p><p lang="en" class="soft">${esc(o.en)}</p>${g.fb ? `<p class="gfb ${g.fb.ok ? "y" : "n"}" role="status">${g.fb.ok ? "Correct" : `You wrote <s>${esc(g.fb.v) || "nothing"}</s>`}</p><p class="word" lang="en">${o.w}</p><button class="pri" data-a="gnext">${g.i === 9 ? "See result" : "Next word"}</button>` : `<form id="gf"><input id="gi" lang="en" aria-label="Type the word" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${o.w.slice(0, g.h || 0)}${"_ ".repeat(o.w.length - (g.h || 0)).trim() ? " " + "_ ".repeat(o.w.length - (g.h || 0)).trim() : ""}"><div class="row"><button class="pri">Check</button><button type="button" data-a="ghint">Show a letter</button></div></form>`}</section>`; }
  return g.end ? `<section class="cd gsp"><p class="word" lang="en">${g.o.w}</p>${g.op.map((x, i) => `<button class="gx" data-a="gpick" data-v="${i}">${esc(x.bn)}</button>`).join("")}<p class="soft" role="status"><b>${g.ok}</b> right</p></section>` : `<section class="cd gend"><h2>Ready?</h2><p class="soft">The clock starts when you press Start.</p><button class="pri" data-a="ggo">Start</button></section>`; }
const gDraw = () => { const e = $("#gb"); if (e) { e.innerHTML = gBody(); gTick(); if (GM.k === "type" && !GM.over) { $("#gi")?.focus({ preventScroll: true }); } } };
function gTick() { clearInterval(tick); const f = () => { const e = $("#gt"); if (!e || !GM) return clearInterval(tick); if (GM.over) { e.textContent = ""; return clearInterval(tick); } if (GM.k === "speed") { if (!GM.end) return; const l = Math.max(0, Math.ceil((GM.end - Date.now()) / 1000)); e.textContent = mmss(l * 1000); if (!l) gEnd(); } else if (GM.T) e.textContent = mmss(Date.now() - GM.t0); }; f(); if (!GM.over) tick = setInterval(f, 250); }
function gEnd() { const g = GM, B = bestG(), low1 = !!g.T; g.over = true; g.time = Math.round((Date.now() - g.t0) / 1000); const v = low1 ? g.time : g.ok, old = B[g.k]; if (v && (old == null || (low1 ? v < old : v > old))) { g.rec = old != null; put("meta", "games", { ...B, [g.k]: v }); } gDraw(); $("[data-a=gagain]")?.focus({ preventScroll: true }); }
const gMiss = w => { if (!GM.bad.has(w)) { GM.bad.add(w); if (card(w)) setCard(w, 0); count("w", false); } };
document.addEventListener("submit", e => { if (e.target.id !== "gf") return; e.preventDefault(); const g = GM, o = g.L[g.i], v = $("#gi").value.trim(), ok = v.toLowerCase() === o.w.toLowerCase(); if (!v) return $("#gi").focus(); g.fb = { ok, v }; if (ok && !g.h) g.ok++; else g.bad.add(o.w); count("w", ok); gDraw(); $("[data-a=gnext]").focus({ preventScroll: true }); });
// ================= Mock test: current GRE format, second sections adapt to the first =================
const MT6 = { v: { n: "Verbal", c: [12, 15], m: [18, 23] }, q: { n: "Quant", c: [12, 15], m: [21, 26] }, aw: { n: "Essay", m: [30] } };
const MKIND = { full: ["Full mock test", "Essay, 2 Verbal and 2 Quant sections", "1 h 58 min"], noaw: ["Without the essay", "2 Verbal and 2 Quant sections", "1 h 28 min"], q: ["Quant only", "2 sections, 27 questions", "47 min"], v: ["Verbal only", "2 sections, 27 questions", "41 min"] };
const LVN = { 1: "easier", 2: "medium", 3: "harder" };
const ISS = " Write a response in which you discuss the extent to which you agree or disagree with the statement and explain your reasoning for the position you take. In developing your position, consider ways in which the statement might or might not hold true.", REC = " Write a response in which you discuss the extent to which you agree or disagree with the recommendation. Describe specific circumstances in which adopting it would or would not be advantageous.", POL = " Write a response in which you discuss your views on the policy. Consider the possible consequences of putting it in place and explain how these consequences shape your position.";
const OWNAW = [["People learn more from a project that fails than from one that succeeds.", ISS], ["Cities should spend more on public transport than on new roads.", REC], ["Every university student should be required to complete a period of community service.", POL], ["Rapid change in technology makes traditional skills less worth learning.", ISS], ["Schools should judge students by their progress rather than by their final marks.", REC], ["Governments should pay for basic scientific research even when it promises no practical benefit.", POL], ["The most important quality of a leader is the ability to listen.", ISS], ["To understand another society, one should study its literature before its politics.", REC], ["Companies should be required to let employees work from home whenever the job allows it.", POL], ["Competition does more harm than good in education.", ISS], ["Young people should choose a career for its security rather than for their interest in it.", REC], ["Museums and historic sites should be free for everyone.", POL]];
let MK = ls.get("gre.mock", null); const saveM = () => ls.set("gre.mock", MK);
const mocks = () => Object.entries(S.tests).filter(([, v]) => v.mk).map(([id, v]) => ({ id, ...v })).sort((a, b) => a.id - b.id);
const awText = p => { if (p[0] === "o") { const [a, b] = OWNAW[+p.slice(1)] || OWNAW[0]; return `<p>${esc(a)}</p><p>${esc(b.trim())}</p>`; } const q = qOf(p); if (!q || !EM) return ""; const z = BC.get(q.id); if (!z) bookLoad(q).then(o => { const e = $("#awt"); if (e) { e.innerHTML = o.h; paint(); } }).catch(() => {}); return `<div id="awt">${z ? z.h : ""}</div>`; };
const usedM = () => { const s = new Set(); for (const m of mocks()) for (const x of m.mk.S) for (const k of x.ks) s.add(k); for (const x of MK?.L || []) for (const k of x.ks || []) s.add(k); return s; };
function pickAw() { const u = new Set(mocks().map(m => m.mk.aw?.p)), L = OWNAW.map((_, i) => "o" + i); if (EM) for (const k of bank().T.aw || []) { const q = qOf(k); if (q && !isArg(q) && !(q.bk === "og-30" && q.n % 2 === 0)) L.push(k); } const F = L.filter(p => !u.has(p)); return pick(F.length ? F : L); }
// questions the mock may use: book practice tests are left out so they stay fresh
let mPool = null; function mPoolOf() { if (mPool) return mPool; const B = bank(), O = { tc: [], tcm: [], se: [], rcg: [], qc: [], q: [], di: [] }, G = new Map(), bad = new Set(); for (const b of HASQ) for (const x of b.s) if (["Test", "Worked Examples", "Writing"].includes(bgrp(x)) || /^Vocabulary/.test(x[3])) bad.add(sid(b, x));
  for (const o of B.A.values()) { if (o.b !== "app" && (!EM || bad.has(o.id))) continue; const q = qOf(o.k); if (!q || q.k === "op" || q.w || ["an", "at", "lg", "sc"].includes(q.y)) continue; const t = o.t[0], v = TT[t]?.v; if (o.b === "app" && o.g == null && t === "data" && q.fig) { O.q.push(o); continue; }
    if (t === "tc" || t === "tcm" || t === "se") { if (q.k === (t === "se" ? "se" : "tc")) O[t].push(o); continue; }
    if (t === "rc" || t === "logic") { if (["mc", "ms", "ss"].includes(q.k)) { const g = o.g == null ? o.k : o.id + "~" + o.g; G.has(g) ? G.get(g).push(o) : G.set(g, [o]); } continue; }
    if (v || !BTQ.some(x => o.t.includes(x))) continue; if (o.g != null) { const g = o.id + "~" + o.g; G.has(g) ? G.get(g).push(o) : G.set(g, [o]); G.get(g).di = 1; } else (q.k === "qc" ? O.qc : O.q).push(o); }
  for (const L of G.values()) (L.di ? O.di : O.rcg).push(L); return mPool = O; }
const lvW = { 0: [.25, .5, .25], 1: [.7, .3, 0], 2: [.2, .6, .2], 3: [0, .3, .7] };
function buildSec(t, p, lv) { const O = mPoolOf(), U = usedM(), W0 = lvW[p ? lv : 0], n = MT6[t].c[p], tn = {}, inn = new Set(); resOf.c = {};
  const goal = () => { const r = Math.random(); return r < W0[0] ? 1 : r < W0[0] + W0[1] ? 2 : 3; }, sc = (o, g) => (U.has(o.k) ? 12 : 0) + (resOf(o) !== "0" ? 5 : 0) + Math.abs((o.d || 2) - g) * 3 + (o.d ? 0 : .8) + Math.random() * 2;
  const one = (L, f = () => 0) => { const g = goal(); let b = null, bs = 1e9; for (const o of L) { if (inn.has(o.k)) continue; const s = sc(o, g) + f(o); if (s < bs) { bs = s; b = o; } } if (b) { inn.add(b.k); return b.k; } }, many = (L, c, f, a) => { const R = []; for (let i = 0; i < c; i++) { const k = one(L, f); if (k) { R.push(k); a?.(bank().A.get(k)); } } return R; };
  const grp = (L, need, mx = 4) => { const g = goal(); let b = null, bs = 1e9; for (const G of L) { if (G.some(o => inn.has(o.k)) || G.length > need && need < 2) continue; const m = Math.min(G.length, need, mx), s = G.reduce((a, o) => a + sc(o, g), 0) / G.length + (m === 1 && need > 2 ? 2.5 : 0); if (s < bs) { bs = s; b = G; } } if (!b) return []; const R = b.slice(0, Math.min(need, mx)).map(o => o.k); R.forEach(k => inn.add(k)); return R; };
  if (t === "v") { const c = p ? { tc: 2, tcm: 3, se: 4, rc: 6 } : { tc: 2, tcm: 2, se: 3, rc: 5 }, TC = [...many(O.tc, c.tc), ...many(O.tcm, c.tcm)], R = []; let need = c.rc; const single = O.rcg.filter(G => G.length === 1), multi = O.rcg.filter(G => G.length > 1); R.push(grp(single, 1)); need--; for (let i = 0; need > 0 && i < 9; i++) { const g = grp(need === 1 ? single : multi, need, need === 5 ? 3 : 4); if (!g.length) break; R.push(g); need -= g.length; } const R1 = shuf(R), h = Math.ceil(R1.length / 2); return [...TC, ...R1.slice(0, h).flat(), ...many(O.se, c.se), ...R1.slice(h).flat()].slice(0, n); }
  const top = o => o.t.find(x => x !== "qc" && BTQ.includes(x)) || "qc", f = o => (tn[top(o)] || 0) * 2.2, a = o => { tn[top(o)] = (tn[top(o)] || 0) + 1; }, QC = many(O.qc, p ? 5 : 4, f, a), DI = grp(O.di.filter(G => G.length > 1), 3, 3), kind = k => O.q.filter(o => qOf(o.k).k === k), NE = many(kind("ne"), p ? 2 : 1, f, a), MS = many(kind("ms"), 1, f, a), MC = many(kind("mc"), n - QC.length - DI.length - NE.length - MS.length, f, a), mid = shuf([...NE, ...MS, ...MC]), h = Math.ceil(mid.length / 2); return [...QC, ...mid.slice(0, h), ...DI, ...mid.slice(h)]; }
const lvFrom = ok => ok >= 9 ? 3 : ok >= 5 ? 2 : 1;
const EST = { 3: [[9, 147], [11, 149], [14, 152], [17, 156], [20, 160], [23, 164], [25, 167], [27, 170]], 2: [[5, 141], [8, 144], [11, 147], [14, 150], [17, 153], [20, 156], [23, 160]], 1: [[0, 130], [3, 133], [7, 138], [11, 142], [15, 146], [19, 150]] };
const estOf = (lv, raw) => { const E = EST[lv]; if (raw <= E[0][0]) return E[0][1]; for (let i = 1; i < E.length; i++) if (raw <= E[i][0]) { const [a, b] = E[i - 1], [c, d] = E[i]; return Math.round(b + (d - b) * (raw - a) / (c - a)); } return E.at(-1)[1]; };
const okN = x => [...x.r].filter(c => c === "1").length, partOf = (m, t) => m.mk.S.filter(x => x.t === t), scM = (m, t) => { const P1 = partOf(m, t); return P1.length === 2 ? estOf(P1[1].lv, okN(P1[0]) + okN(P1[1])) : null; };
const rng = (s, d = 3) => `${Math.max(130, s - d)}–${Math.min(170, s + d)}`;
const secN = x => MT6[x.t].n + (x.t === "aw" ? "" : ` ${x.p + 1}`);
function mockNew(kind) { const o = Math.random() < .5 ? ["v", "q"] : ["q", "v"], M2 = [[o[0], 0], [o[1], 0], ...(Math.random() < .5 ? [[o[0], 1], [o[1], 1]] : [[o[1], 1], [o[0], 1]])], L = kind === "q" || kind === "v" ? [[kind, 0], [kind, 1]] : M2; MK = { id: Date.now(), kind, i: 0, L: [...(kind === "full" ? [["aw", 0]] : []), ...L].map(([t, p]) => ({ t, p })) }; saveM(); }
function mockGo() { const x = MK.L[MK.i], s = MT6[x.t].m[x.p] * 60; if (x.t === "aw") { x.pr ??= pickAw(); x.txt ??= ""; x.from = Date.now(); x.end = Date.now() + s * 1e3; saveM(); render(); scrollTo(0, 0); if (innerWidth > 800) $("#maw")?.focus({ preventScroll: true }); return; }
  if (!x.ks) { const f = MK.L.find(y => y.t === x.t && y.p === 0); x.lv = x.p ? lvFrom(okN(f)) : 0; x.ks = buildSec(x.t, x.p, x.lv); } x.go = 1; saveM(); start({ test: 1, mock: MK.i, title: `${MT6[x.t].n}, section ${MK.i + 1} of ${MK.L.length}`, back: "#mock", qs: x.ks.map(qOf), secs: s, lt: Date.now(), li: 0, from: Date.now(), end: Date.now() + s * 1e3 }); }
function mockSec() { const x = MK?.L[X.mock]; if (!x) { X = null; saveX(); location.hash = "mock"; return; } x.r = X.done.map((d, i) => d ? "1" : has(X.ans[i], X.qs[i]) ? "2" : "0").join(""); x.ans = X.ans; x.tm = (X.tm || []).map(t => Math.round(t / 1000)); x.used = Math.min(X.secs, Math.round((Date.now() - X.from) / 1000)); X = null; saveX(); mockStep(); }
function mockAw() { const x = MK.L[MK.i]; x.used = Math.min(1800, Math.round((Date.now() - x.from) / 1000)); x.done = 1; delete x.end; mockStep(); }
function mockStep() { MK.i++; if (MK.i < MK.L.length) { saveM(); if (location.hash === "#mock") { render(); scrollTo(0, 0); } else location.hash = "mock"; return; }
  const S2 = MK.L.filter(x => x.t !== "aw").map(x => ({ t: x.t, p: x.p, lv: x.lv || 0, ks: x.ks, r: x.r, ans: x.ans, tm: x.tm, used: x.used })), aw = MK.L.find(x => x.t === "aw"), id = String(MK.id); if (aw) { const m = essays(); m["mock-" + id] = aw.txt; ls.set("gre.essay", m); }
  put("tests", id, { n: S2.reduce((a, x) => a + x.ks.length, 0), ok: S2.reduce((a, x) => a + okN(x), 0), name: MKIND[MK.kind][0], used: MK.L.reduce((a, x) => a + N(x.used), 0), d: dstr(), mk: { kind: MK.kind, S: S2, ...(aw ? { aw: { p: aw.pr, w: wc(aw.txt), used: aw.used } } : {}) } }); MK = null; saveM(); location.hash = "mock-" + id; }
const mLeft = () => X?.mock != null && !X.over ? "run" : MK?.L[MK.i]?.end ? "aw" : MK ? "next" : "";
const RUB = ["শুরুতেই নিজের মত পরিষ্কার করে বলেছি", "অন্তত দুটো নির্দিষ্ট উদাহরণ দিয়েছি, আর সেগুলো মতকে কীভাবে সমর্থন করে বলেছি", "বিপরীত মতটা তুলে ধরে তার উত্তর দিয়েছি", "প্রশ্নের নির্দেশে যা চাওয়া হয়েছে ঠিক সেটাই করেছি", "প্রতিটা paragraph-এ একটা মূল কথা, আর এক paragraph থেকে পরেরটায় যাওয়া মসৃণ", "শেষে একবার পড়ে বানান আর grammar ঠিক করেছি"];
const RUBN = { 6: "Clear position, well-developed reasons, smooth and precise writing", 5: "Thoughtful, well organised, few errors", 4: "Clear and adequate, some errors", 3: "Position unclear or examples thin", 2: "Hard to follow, many errors", 1: "Very little on the topic" };
function vMock(id) { if (id) return vMockRes(id); const st = mLeft();
  if (st === "aw") { const x = MK.L[MK.i]; return `<div class="xbar"><div class="xin"><div class="xt"><b>Essay, section ${MK.i + 1} of ${MK.L.length}</b><span class="soft">Analyze an Issue</span></div><span id="time" role="timer"></span><button data-a="mawx">Submit essay</button></div></div><div class="desk"><section class="sheet mkw"><div class="s-q"><p class="dir">Write for 30 minutes on this topic.</p><div class="q" lang="en">${awText(x.pr)}</div></div><div class="s-o"><textarea id="maw" lang="en" spellcheck="false" autocomplete="off" autocorrect="off" aria-label="Your essay" placeholder="Start writing here">${esc(x.txt)}</textarea></div></section></div>`; }
  if (st) { const x = MK.L[MK.i], run = st === "run", c = x.t === "aw" ? "1 topic" : `${MT6[x.t].c[x.p]} questions`; return `<div class="pg mkp"><section class="cd mkn"><p class="soft">${MKIND[MK.kind][0]} · Section ${MK.i + 1} of ${MK.L.length}</p><h1>${MT6[x.t].n}</h1><p>${c}, ${MT6[x.t].m[x.p]} minutes</p><ul class="mkt">${{ aw: ["Give your own view and support it with examples.", "The essay is saved as you type."], v: ["Move between questions freely and mark the ones you want to see again.", "Word meanings and hints are off."], q: ["The calculator is at the top right.", "Move between questions freely and mark the ones you want to see again."] }[x.t].map(t => `<li>${t}</li>`).join("")}<li>There is no penalty for a wrong answer, so do not leave any blank.</li></ul><div class="row">${run ? `<a class="btn pri" href="#play">Go back to the section</a>` : `<button class="pri" data-a="mgo">Start section</button>`}<button data-a="mquit">End this test</button></div>${run ? `<p class="soft">The clock is still running.</p>` : MK.i ? `<p class="soft">The real test has no break between sections. Your work so far is saved.</p>` : ""}</section>
  <ol class="mks">${MK.L.map((y, i) => `<li class="${i < MK.i ? "ok" : i === MK.i ? "now" : ""}"><b>${MT6[y.t].n}</b><small>${MT6[y.t].m[y.p]} min</small></li>`).join("")}</ol></div>`; }
  const H = mocks().reverse(); return `${bandH("plan", "Mock test", `<p>The current GRE format. How you do in the first Verbal and Quant section decides how hard the second one is.</p>`)}<div class="pg mkp">
  ${X?.test && !X.over ? `<p class="note"><b>Another test is running.</b> <a href="#play">Go back to it</a>. Starting a mock test will end it.</p>` : ""}<div class="pgr two2">${Object.entries(MKIND).map(([k, [t, s, m]]) => `<section class="cd pr1 ${k === "full" ? "hot" : ""}"><h2>${t}</h2><p class="soft">${s}</p><p class="mkm">${m}</p><div class="row"><button class="${k === "full" ? "pri" : ""}" data-a="mnew" data-v="${k}">Start</button></div></section>`).join("")}</div>
  <section class="cd mkf"><h2>Sections in the full test</h2><table><thead><tr><th>Section</th><th>Questions</th><th>Time</th></tr></thead><tbody><tr><td>Essay</td><td>1 topic</td><td>30 min</td></tr><tr><td>Verbal 1</td><td>12</td><td>18 min</td></tr><tr><td>Quant 1</td><td>12</td><td>21 min</td></tr><tr><td>Verbal 2</td><td>15</td><td>23 min</td></tr><tr><td>Quant 2</td><td>15</td><td>26 min</td></tr></tbody></table><p class="soft">The essay always comes first. The other sections can come in any order.</p>${EM ? "" : `<p class="soft">Here the mock uses the app's own questions. Your GRE-330.html file also uses the book questions.</p>`}</section>
  ${H.length ? `<h2 class="sh">Your mock tests</h2><div class="cd bl">${H.map(mRow).join("")}</div>` : ""}</div>`; }
const mTot = m => { const v = scM(m, "v"), q = scM(m, "q"); return v && q ? v + q : v || q; };
const mRow = m => { const v = scM(m, "v"), q = scM(m, "q"); return `<div><a class="blq mkr" href="#mock-${m.id}"><span><b>${esc(m.name)}</b><small>${new Date(+m.id).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · ${m.ok} of ${m.n} correct</small></span><span class="mkx">${[v && `Verbal ${v}`, q && `Quant ${q}`].filter(Boolean).join(", ")}<b>${mTot(m)}</b></span></a></div>`; };
function vMockRes(id) { const m = mocks().find(x => x.id === id); if (!m) return `<div class="pg">${empty("Result not found", "It may be on another device.", "#mock", "Mock test")}</div>`; const v = scM(m, "v"), q = scM(m, "q"), both = v && q, tot = mTot(m), A = bank().A, by = {}, miss = [], blank = m.mk.S.reduce((a, x) => a + [...x.r].filter(c => c === "0").length, 0); let slow = 0, done = 0;
  for (const x of m.mk.S) x.ks.forEach((k, i) => { const o = A.get(k); if (!o) return; const t = o.t.find(y => y !== "qc" && TT[y]) || o.t[0], z = by[t] ??= { n: 0, ok: 0 }; z.n++; if (x.r[i] === "1") z.ok++; else miss.push(k); done++; if (N(x.tm?.[i]) > secsOf(qOf(k)) * 1.5) slow++; }); SRC.mm = miss;
  const card6 = (t, s) => s ? `<div><dt>${t}</dt><dd>${s}</dd><small>likely ${rng(s)}</small></div>` : "", L = Object.entries(by).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n || b[1].n - a[1].n), W1 = L.filter(([, o]) => o.ok < o.n).slice(0, 3), gap6 = 330 - tot, aw = m.mk.aw, tx = aw ? essays()["mock-" + id] : "", H = mocks().filter(x => x.mk.kind === m.mk.kind || (scM(x, "v") && scM(x, "q") && both)), pv = H[H.findIndex(x => x.id === id) - 1];
  return `${bandH("plan", esc(m.name), `<p>${new Date(+id).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p>`, `<div class="row"><a class="btn" href="#mock">All mock tests</a></div>`)}<div class="pg mkp">
  <section class="cd mkh"><p class="soft">Estimated score${both ? "" : `, ${v ? "Verbal" : "Quant"}`}</p><div class="mkb"><b>${tot}</b><span>${both ? `out of 340, likely ${Math.max(260, tot - 5)}–${Math.min(340, tot + 5)}` : `out of 170, likely ${rng(tot)}`}</span></div>${both ? `<div class="goalb" role="img" aria-label="${tot} of the 330 goal"><i style="width:${100 * (tot - 260) / 80}%"></i><u style="left:87.5%"></u><small style="left:87.5%">330</small></div><p>${gap6 > 0 ? `<b>${gap6} points</b> to your goal of 330.` : `<b>You reached your goal of 330.</b>`}${pv ? ` ${tot === mTot(pv) ? "Same as" : `${Math.abs(tot - mTot(pv))} ${tot > mTot(pv) ? "higher" : "lower"} than`} your last mock test.` : ""}</p><dl class="bki">${card6("Verbal", v)}${card6("Quant", q)}</dl>` : pv && mTot(pv) ? `<p>${tot === mTot(pv) ? "Same as" : `${Math.abs(tot - mTot(pv))} ${tot > mTot(pv) ? "higher" : "lower"} than`} your last ${v ? "Verbal" : "Quant"} test.</p>` : ""}<p class="soft sm">This is an estimate from your correct answers and the level of your second sections. Only ETS can give a real score.</p></section>
  <h2 class="sh">Sections</h2><div class="cd mst">${m.mk.S.map((x, i) => `<div><span><b>${secN(x)}</b><small>${x.p ? `${LVN[x.lv][0].toUpperCase() + LVN[x.lv].slice(1)} level` : "Mixed level"}</small></span><span>${okN(x)} of ${x.ks.length} correct</span><span>${mmss(x.used * 1000)}<small>of ${MT6[x.t].m[x.p]}:00</small></span><button data-a="mrev" data-v="${id}~${i}">Review</button></div>`).join("")}</div>
  <div class="pgr two2 mk2"><section class="cd"><h2>Results by topic</h2>${L.map(([t, o]) => `<div class="acc"><a href="#topics-${t}">${TT[t].en}</a><div class="bar"><i style="width:${100 * o.ok / o.n}%"></i></div><span>${o.ok} / ${o.n}</span></div>`).join("")}</section>
  <section class="cd"><h2>What to do next</h2><ul class="mkt">${blank ? `<li>You left ${blank} question${blank === 1 ? "" : "s"} blank. A guess costs nothing, so answer every one.</li>` : ""}${slow ? `<li>${slow} question${slow === 1 ? "" : "s"} took much longer than planned. Mark such questions and come back to them.</li>` : ""}${W1.map(([t]) => `<li>Study <a href="${CH[t] ? base(t) + t : "#topics-" + t}">${TT[t].en}</a>, then practice it.</li>`).join("")}</ul>${miss.length ? `<button class="pri" data-a="run" data-v="mm~all">Practice the ${miss.length} you missed</button>` : ""}</section></div>
  ${aw ? `<h2 class="sh">Essay</h2><section class="cd mke"><div lang="en" class="q">${awText(aw.p) || "The topic is in your GRE-330.html file."}</div><p class="soft">${aw.w} words in ${mmss(N(aw.used) * 1000)}</p>${tx ? `<details open><summary>Your essay</summary><div class="mkes" lang="en">${esc(tx).split(/\n+/).map(p => `<p>${p}</p>`).join("")}</div></details>` : `<p class="soft">${aw.w ? "The text is saved on the device where you wrote it." : "You did not write anything."}</p>`}<h3>নিজে মিলিয়ে নিন</h3><ul class="awl">${RUB.map(r => `<li>${r}</li>`).join("")}</ul><h3>Give yourself a score</h3><div class="cf2" role="group">${[6, 5, 4, 3, 2, 1].map(n => `<button data-a="maws" data-v="${id}~${n}" aria-pressed="${aw.s === n}">${n}</button>`).join("")}</div><p class="soft">${aw.s ? RUBN[aw.s] : "6 is the highest. Read your essay again before you choose."}</p></section>` : ""}</div>`; }
function mTick() { const e = $("#time"), x = MK?.L[MK.i]; if (!e || !x?.end) return clearInterval(tick); const l = Math.max(0, Math.round((x.end - Date.now()) / 1000)); e.textContent = mmss(l * 1000); if (!l) { clearInterval(tick); mockAw(); } }
// ---- tests page
function vTest(id, n) { const pl = EXTRA.find(t => t.v === 2); if (id === pl.id) return vChapter(pl, n); const h = Object.entries(S.tests).map(([k, v]) => ({ k, ...v })).sort((a, b) => N(b.t) - N(a.t)), last = t => h.find(x => x.name === t), H = mocks(), st = mLeft(), B = H.filter(m => scM(m, "v") && scM(m, "q")).at(-1);
  const row = i => { const [n, m, t, vb, lv] = TESTS[i], x = last(t); return `<button class="tr" data-a="test" data-v="${i}">${lv && lv < 4 ? lvl(lv) : ""}<span><b lang="en">${paintT(t.replace(/^(Quant|Verbal): /, ""))}</b><small>${n} questions, ${m} min</small></span>${x ? `<span class="soft sm">Last ${N(x.ok)} of ${N(x.n)}</span>` : ""}</button>`; };
  return `${bandH("plan", "Tests", `<p>A full mock test, two diagnostics and short timed sections</p>`)}<div class="pg">${X?.test && !X.over && X.mock == null ? `<p class="note"><b>A test is running.</b> <a href="#play">Go back to it</a>. Starting a new one will end it.</p>` : ""}
  <section class="cd mk9"><div class="mk9t"><div><h2>${st ? "Mock test in progress" : "Mock test"}</h2><p class="soft">${st ? `Section ${MK.i + 1} of ${MK.L.length} ${st === "next" ? "is next" : "is running"}` : B ? `Current GRE format. Last estimate ${mTot(B)}` : "Current GRE format, 1 h 58 min, with an estimated score"}</p></div><a class="btn pri" href="#mock">${st ? "Continue" : "Open mock test"}</a></div>${mockBar()}</section>
  <div class="pgr two2">${[12, 13].map(i => { const [n, m, t] = TESTS[i], x = last(t); return `<section class="cd pr1">${pa(t)}<h2>${t}</h2><p class="soft">${n} questions, ${m} min. Shows which topics to study first.</p><div class="row"><button data-a="test" data-v="${i}">Start</button>${x ? `<span class="soft">Last ${N(x.ok)} of ${N(x.n)}</span>` : ""}</div></section>`; }).join("")}</div>
  <div class="pgr two2"><section class="cd"><h2>Quant sections</h2>${[6, 7, 8, 1, 2, 0].map(row).join("")}</section><section class="cd"><h2>Verbal sections</h2>${[9, 10, 11, 4, 5, 3].map(row).join("")}</section></div>
  <section class="cd"><h2>Tests in your books</h2><div class="tib">${HASQ.map(b => { const L = b.id === "big" ? b.s : b.s.filter(x => bgrp(x) === "Test"), d = L.filter(x => N(rec(sid(b, x)).done) || /[12]/.test(bres(sid(b, x)))).length; return L.length ? `<a class="ml" href="#books-${b.id}">${art("b" + b.id)}<span><b lang="en">${b.n}</b><small>${L.length} sections${L.some(x => SEC[sid(b, x)]) ? ", score from 130 to 170" : ""}${d ? `, ${d} started` : ""}</small></span></a>` : ""; }).join("")}</div></section>
  <p class="row"><a class="btn" href="#test-${pl.id}">Plan for the test day</a></p>
  ${h.length ? `<h2 class="sh">Results</h2><div class="cd">${h.slice(0, 12).map(x => `<div class="acc">${x.mk ? `<a href="#mock-${x.k}">${esc(x.name)}<small>${esc(x.d)}</small></a>` : `<span>${paintT(esc(x.name))}<small>${esc(x.d)}</small></span>`}<div class="bar"><i style="width:${100 * N(x.ok) / (N(x.n) || 1)}%"></i></div><span>${N(x.ok)} / ${N(x.n)}<small>${Math.round(N(x.used) / 60)} min</small></span></div>`).join("")}</div>` : ""}</div>`; }
const paintT = t => ({ "Quant ছোট test": "Short Quant test", "Verbal ছোট test": "Short Verbal test" }[t] || t);
// ================= Progress and the study plan =================
// rough share of each topic in one GRE measure (27 questions)
const WT7 = { number: 2.2, fdp: 2.6, ratio: 1.6, exponent: 1.5, algebra: 2.8, inequality: 1.5, function: 1, wordp: 2.4, coord: 1.5, triangle: 1.6, circle: 1.9, stats: 2.4, prob: 1.8, data: 4.2, tc: 4, tcm: 5, se: 7, rc: 9, logic: 2 };
const needOf = t => { const L = bank().T[t]; if (!L) return null; const o = tally(L), tried = o.d >= 5; return { t, ...o, tried, gap: WT7[t] * (tried ? 1 - o.p / 100 : .5) }; };
const needs = v => Object.keys(WT7).filter(t => !!T[t]?.v === !!v).map(needOf).filter(Boolean);
const lv7 = o => !o.tried ? ["n", "Not tested yet"] : o.p < 60 ? ["w", "Weak"] : o.p < 80 ? ["m", "Fair"] : ["s", "Strong"];
const isD = s => /^\d{4}-\d\d-\d\d$/.test(s || ""), dOf = s => new Date(s + "T12:00:00"), addD = (s, n) => { const d = dOf(s); d.setDate(d.getDate() + n); return dstr(d); }, gapD = (a, b) => Math.round((dOf(b) - dOf(a)) / DAY);
const dNm = (s, o) => dOf(s).toLocaleDateString("en-GB", o || { weekday: "short", day: "numeric", month: "short" });
const setP = () => { const c = cfg(); return { ex: isD(c.exam) ? c.exam : "", hr: [.5, 1, 2, 3, 4].includes(+c.hr) ? +c.hr : 2, off: Array.isArray(c.off) ? c.off : [] }; };
const lessL = () => { const f = v => chapters(v).flatMap(t => { const d = chDone(t.id); return CH[t.id].map((_, i) => d.has(i) ? null : t.id + "~" + i).filter(Boolean); }), a = f(0), b = f(1), R = []; let i = 0, j = 0; while (i < a.length || j < b.length) { R.push(...a.slice(i, i + 2)); i += 2; if (j < b.length) R.push(b[j++]); } return R; };
const lesN = k => { const [t, i] = k.split("~"); return EN[t]?.[i]?.[0] || TT[t]?.en || ""; }, lesH = k => (chapters(1).some(t => t.id === k.split("~")[0]) ? "#verbal-" : "#quant-") + k;
const pickT = (v, cr, N7) => { const L = N7[v], s = L.reduce((a, o) => a + o.gap + .05, 0); let b = null; for (const o of L) { cr[o.t] = (cr[o.t] || 0) + (o.gap + .05) / s; if (!b || cr[o.t] > cr[b]) b = o.t; } cr[b] -= 1; return b; };
const mockGap = D => D > 28 ? 14 : 7;
// one day of work; st = {left: lessons, words, cr, lastM}
function dayOf(d, st, P7, N7) { const D = gapD(d, P7.ex); if (D <= 0) return { d, exam: 1 }; if (P7.off.includes(dOf(d).getDay())) return { d, off: 1 };
  let sd = 0; for (let i = 0; i < D; i++) if (!P7.off.includes(dOf(addD(d, i)).getDay())) sd++; const T0 = P7.hr * 60, ld = Math.max(1, Math.round(sd * (D > 21 ? .7 : 1)) - (D > 21 ? 0 : 2)), wd = Math.max(1, sd - Math.min(10, Math.floor(sd / 4))), o = { d, D };
  const nw = D <= 3 ? 0 : Math.min(st.words, Math.max(5, Math.ceil(st.words / wd)), Math.max(5, Math.round(T0 * .3))), mock = D > 2 && gapD(st.lastM, d) >= mockGap(D); o.nw = nw; st.words -= nw;
  if (mock) { o.mock = P7.hr >= 2 ? "full" : "noaw"; st.lastM = d; o.les = []; return o; }
  const cap = D <= 1 ? 0 : Math.max(1, Math.floor(T0 * .4 / 8)), nl = Math.min(st.left.length, cap, Math.ceil(st.left.length / ld)); o.les = st.left.splice(0, nl);
  const m = D <= 1 ? Math.min(20, T0 * .3) : Math.max(10, T0 - nw * .8 - nl * 8), r5 = x => Math.max(5, Math.round(x / 5) * 5); o.qn = r5(m * .6 / 1.75); o.vn = r5(m * .4 / 1.4); const mix = D <= 14 && D % 2 === 0; o.qt = mix ? "" : pickT(0, st.cr, N7); o.vt = mix ? "" : pickT(1, st.cr, N7); return o; }
const lastMk = () => mocks().filter(m => scM(m, "v") && scM(m, "q")).at(-1);
const state7 = (o, d) => { const k = lastMk(), a = k ? dstr(new Date(+k.id)) : "", b = addD(o?.s0 || d, -7); return { left: lessL(), words: WORDS.filter(x => !card(x.w)).length, cr: { ...(o?.cr || {}) }, lastM: a > b ? a : b }; };
function dp() { const P7 = setP(), d = dstr(); if (!P7.ex || P7.ex < d) return null; const o = S.meta.plan, key = [P7.ex, P7.hr, P7.off.join("")].join("|"); if (o && o.d === d && o.key === key) return o;
  resOf.c = {}; const same = o?.key?.split("|")[0] === P7.ex, st = state7(same ? o : null, d), N7 = [needs(0), needs(1)], due = plan().due.length; let miss = 0; if (same && o.d < d) for (let x = o.d, i = 0; x < d && i < 400; x = addD(x, 1), i++) { const a = day(x); if (!P7.off.includes(dOf(x).getDay()) && a.w + a.q === 0 && !(lessDay(x))) miss++; }
  const keep = same && o.d === d ? { cr: o.cr0 || {} } : null; if (keep) st.cr = { ...keep.cr }; const cr0 = { ...st.cr }, t = dayOf(d, st, P7, N7);
  if (!t.exam && !t.off) t.wt = (t.nw || 0) + Math.min(60, due); const p = { ...t, key, s0: same ? o.s0 : d, cr: st.cr, cr0, miss: same && o.d === d ? N(o.miss) : miss, was: same && o.d < d && miss ? { nw: N(o.nw), nl: (o.les || []).length, qn: N(o.qn) + N(o.vn) } : same && o.d === d ? o.was || null : null }; put("meta", "plan", p); return p; }
const lessDay = d => Object.entries(S.days).some(([k, o]) => k.startsWith(d) && N(o.l) > 0);
const perDay = () => { const p = S.meta.plan, P7 = setP(); return p && p.d === dstr() && P7.ex >= p.d && p.nw != null ? p.nw : cfg().per; };
const gqDay = () => { const p = S.meta.plan; return p && p.d === dstr() && setP().ex >= p.d && p.qn ? p.qn + p.vn : N(cfg().gq) || 20; };
// [done, title, detail, action]
function planTasks(p) { const d = today(), R = [], pl = plan(), left = pl.due.length + pl.fresh.length + pl.again.length, go7 = (h, t) => `<a class="btn" href="${h}">${t}</a>`;
  if (p.wt || left) R.push([d.w >= p.wt || !left, "Words", `${p.nw ? `${p.nw} new` : "No new words"}${p.wt > N(p.nw) ? `, ${p.wt - N(p.nw)} to review` : ""}${d.w ? `. ${d.w} done` : ""}`, go7("#cards", "Review")]);
  if (p.mock) { const m = mocks().find(x => dstr(new Date(+x.id)) === p.d); R.push([!!m, p.mock === "full" ? "Full mock test" : "Mock test without the essay", `${MKIND[p.mock][1]}, ${MKIND[p.mock][2]}`, go7(m ? "#mock-" + m.id : "#mock", m ? "Result" : "Open")]); }
  for (const k of p.les || []) { const [t, i] = k.split("~"); R.push([chDone(t).has(+i), "Lesson: " + lesN(k), TT[t].en, go7(lesH(k), "Read")]); }
  const q = (n, t, v, dn) => n && R.push([dn >= n, `${n} ${v ? "Verbal" : "Quant"} questions`, `${t ? TT[t].en : "Mixed topics, timed"}${dn ? `. ${Math.min(dn, n)} done` : ""}`, t ? `<button data-a="tp10" data-v="${t}">Practice</button>` : `<button data-a="mix" data-v="${v ? "v" : "q"}~timed">Practice</button>`]); q(p.qn, p.qt, 0, d.m); q(p.vn, p.vt, 1, d.v);
  const nM = dueL().length; if (nM) R.push([false, "Old mistakes", `${nf(nM)} to review today`, go7("#mistakes", "Open")]); return R; }
const mins7 = p => p.mock ? { full: 118, noaw: 88 }[p.mock] + Math.round(N(p.wt || p.nw) * .5) : Math.round(N(p.nw) * .8 + Math.max(0, N(p.wt) - N(p.nw)) * .3 + (p.les || []).length * 8 + N(p.qn) * 1.75 + N(p.vn) * 1.4), hm7 = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`;
const missH = p => p.miss ? `<p class="note"><b>You missed ${p.miss} study day${p.miss === 1 ? "" : "s"}.</b> The work left is now spread over the days before your exam${p.was && !p.mock && !p.off && !p.exam ? `: today has ${(p.les || []).length} lesson${(p.les || []).length === 1 ? "" : "s"}, ${N(p.nw)} new words and ${N(p.qn) + N(p.vn)} questions` : ""}.</p>` : "";
function simAll(p, P7) { const st = state7(p, p.d), N7 = [needs(0), needs(1)], R = [p], A = new Set(p.les || []); st.left = st.left.filter(k => !A.has(k)); st.words = Math.max(0, st.words - Math.max(0, N(p.nw) - newToday())); st.cr = { ...p.cr }; if (p.mock) st.lastM = p.d; const n = gapD(p.d, P7.ex); for (let i = 1; i <= Math.min(n, 400); i++) R.push(dayOf(addD(p.d, i), st, P7, N7)); return { R, st }; }
const planForm = P7 => `<div class="pf"><label><b>Exam date</b><input type="date" id="exam" min="${addD(dstr(), 1)}" value="${esc(P7.ex)}"></label><div><b>Study time a day</b><div class="sg" role="group" aria-label="Study time a day">${[[.5, "30 min"], [1, "1 h"], [2, "2 h"], [3, "3 h"], [4, "4 h"]].map(([x, t]) => `<button data-a="phr" data-v="${x}" aria-pressed="${P7.hr === x}">${t}</button>`).join("")}</div></div><div><b>Days off</b><div class="pfd" role="group" aria-label="Days off">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((t, i) => `<button data-a="poff" data-v="${i}" aria-pressed="${P7.off.includes(i)}">${t}</button>`).join("")}</div></div></div>`;
function vPlan() { const P7 = setP(), p = dp(); if (!p) return `<div class="pg"><div class="ph"><div><h1>Study plan</h1><p class="soft">${P7.ex ? "Your exam date has passed. Set a new date to make another plan." : "Set your exam date to get a list of work for each day."}</p></div></div><section class="cd">${planForm(P7)}${P7.ex ? "" : `<p>No date yet? Start with one of these. You can change it any time.</p><div class="row">${[[30, "1 month"], [60, "2 months"], [90, "3 months"], [180, "6 months"]].map(([n, t]) => `<button data-a="pin" data-v="${n}">${t}</button>`).join("")}</div>`}</section></div>`;
  const { R, st } = simAll(p, P7), n = gapD(p.d, P7.ex), tk = p.off || p.exam ? [] : planTasks(p), dn = tk.filter(t => t[0]).length, F = R.slice(0, 14), nm = R.filter(x => x.mock).length, sl = R.reduce((a, x) => a + (x.les || []).length, 0), left = st.left.length, ws = st.words, up = [1, 2, 3, 4].find(h => h > P7.hr && (() => { const z = state7(p, p.d), Q = { ...P7, hr: h }, M = [needs(0), needs(1)]; for (let i = 0; i <= Math.min(n, 400); i++) dayOf(addD(p.d, i), z, Q, M); return !z.left.length && z.words <= 0; })());
  return `<div class="pg"><div class="ph"><div><h1>Study plan</h1><p class="soft">${n ? `<b>${n}</b> day${n === 1 ? "" : "s"} to your exam on ${dNm(P7.ex, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}` : "Your exam is today"}</p></div></div>${missH(p)}
  <section class="cd"><div class="sth"><h2>Today, ${dNm(p.d, { weekday: "long", day: "numeric", month: "long" })}</h2>${tk.length ? `<span class="soft">${dn} of ${tk.length} done, about ${hm7(mins7(p))}</span>` : ""}</div>${p.exam ? "<p>Good luck. Eat well, arrive early and answer every question.</p>" : p.off ? "<p>Day off. Rest today, or review a few words if you like.</p>" : `<ul class="tasks">${tk.map(taskH).join("")}</ul>`}</section>
  <section class="cd pfs"><h2>Your settings</h2>${planForm(P7)}<p class="soft">The plan is made again every day from what you have finished, so a missed day is spread over the days that are left.</p></section>
  <section class="cd"><h2>What fits before the exam</h2><dl class="bki"><div><dt>Lessons</dt><dd>${nf(sl)}</dd><small>${left ? `${left} will not fit` : "all of them"}</small></div><div><dt>New words</dt><dd>${nf(R.reduce((a, x) => a + N(x.nw), 0))}</dd><small>${ws > 0 ? `${nf(ws)} will not fit` : "all of them"}</small></div><div><dt>Questions</dt><dd>${nf(R.reduce((a, x) => a + N(x.qn) + N(x.vn), 0))}</dd><small>about</small></div><div><dt>Mock tests</dt><dd>${nm}</dd><small>every ${n > 28 ? "2 weeks, then every week" : "week"}</small></div></dl>${left || ws > 0 ? `<p class="note">${up ? `Not everything fits. With ${up} hours a day all lessons and words would fit.` : "Not everything fits before this date, so the plan starts with the first lessons and your weakest topics."}</p>` : ""}</section>
  <section class="cd"><h2>Next 2 weeks</h2><div class="pw">${F.map((x, i) => `<div class="${i ? "" : "now"}${x.off ? " of" : ""}"><b>${i ? dNm(x.d) : "Today"}</b><span>${x.exam ? "<strong>Exam day</strong>" : x.off ? "Day off" : x.mock ? `<strong>${x.mock === "full" ? "Full mock test" : "Mock test without the essay"}</strong>${x.nw ? `<small>${x.nw} new words</small>` : ""}` : `${x.qt ? `${TT[x.qt].en}; ${TT[x.vt].en}` : "Mixed Quant and Verbal, timed"}<small>${[(x.les || []).length && `${x.les.length} lesson${x.les.length === 1 ? "" : "s"}`, x.nw && `${x.nw} new words`, `${x.qn + x.vn} questions`].filter(Boolean).join(", ")}</small>`}</span>${x.exam || x.off ? "" : `<em>${hm7(mins7(x))}</em>`}</div>`).join("")}</div></section></div>`; }
const taskH = ([ok, h, s, act]) => `<li class="${ok ? "ok" : ""}"><i class="tick" aria-hidden="true">${ok ? ic(IC.check, 16) : ""}</i><span><b>${h}</b><small>${s}</small></span>${act}</li>`;
// ---- score chart
const SM = { t: ["Total", 260, 340, 330], v: ["Verbal", 130, 170, 165], q: ["Quant", 130, 170, 165] }; let SV = "t", scP = [];
const scPts = () => mocks().filter(m => SV === "t" ? scM(m, "v") && scM(m, "q") : scM(m, SV)).map(m => ({ id: m.id, x: +m.id, y: SV === "t" ? mTot(m) : scM(m, SV), v: scM(m, "v"), q: scM(m, "q"), n: m.name }));
function vScore() { const L = scPts(), [nm, , , g] = SM[SV], z = L.at(-1), ex = setP().ex, wk = ex > dstr() ? gapD(dstr(), ex) / 7 : 0, any = mocks().length; if (!any) return `<section class="cd scs"><h2>Path to 330</h2><p>Take a mock test to see your estimated score here. Each new test adds a point to the graph.</p><div class="row"><a class="btn pri" href="#mock">Mock test</a></div></section>`;
  return `<section class="cd scs"><div class="sth"><h2>Path to 330</h2><div class="sg" role="group" aria-label="Score">${Object.entries(SM).map(([k, [t]]) => `<button data-a="scv" data-v="${k}" aria-pressed="${SV === k}">${t}</button>`).join("")}</div></div>${z ? `<p>Last estimate <b>${z.y}</b>. ${z.y >= g ? `You are at your ${SV === "t" ? "" : nm + " "}goal of ${g}.` : `<b>${g - z.y}</b> points to ${g}${wk >= 1 ? `, about ${((g - z.y) / wk).toFixed(1)} a week until your exam` : ""}.`}</p><div id="sc"></div>
  <details class="sct"><summary>Show as a table</summary><table><thead><tr><th>Date</th>${SV === "t" ? "<th>Verbal</th><th>Quant</th>" : ""}<th>${nm}</th></tr></thead><tbody>${L.slice().reverse().map(o => `<tr><td><a href="#mock-${o.id}">${new Date(o.x).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</a></td>${SV === "t" ? `<td>${o.v}</td><td>${o.q}</td>` : ""}<td><b>${o.y}</b></td></tr>`).join("")}</tbody></table></details>` : `<p>${SV === "t" ? "A total needs a mock test with both Verbal and Quant." : `No ${nm} mock test yet.`}</p><div class="row"><a class="btn" href="#mock">Mock test</a></div>`}<p class="soft sm">Scores are estimates. Only ETS can give a real score.</p></section>`; }
function drawSc() { const e = $("#sc"); if (!e) return; const L = scPts(), W7 = Math.max(260, e.clientWidth), H = W7 < 500 ? 230 : 280, [nm, lo0, hi, g] = SM[SV], z = L.at(-1), ex = setP().ex, l = 38, r = 20, t = 18, b = 32, lo = Math.max(lo0, Math.floor((Math.min(...L.map(o => o.y)) - 4) / 10) * 10), x0 = L[0].x, xe = ex && +dOf(ex) > z.x ? +dOf(ex) : 0, x1 = Math.max(xe, z.x, x0 + 14 * DAY), X7 = v => l + (v - x0) / (x1 - x0) * (W7 - l - r - 10) + 6, Y7 = v => t + (hi - v) / (hi - lo) * (H - t - b), st = hi - lo > 40 ? 20 : 10, G = []; for (let v = lo; v <= hi; v += st) G.push(v);
  const df = v => new Date(v).toLocaleDateString("en-GB", { day: "numeric", month: "short" }), line = L.map(o => `${X7(o.x).toFixed(1)},${Y7(o.y).toFixed(1)}`).join(" "); scP = L.map(o => ({ ...o, cx: X7(o.x), cy: Y7(o.y) })); const last = scP.at(-1), nb = xe && last.cx > W7 - 110;
  e.innerHTML = `<svg width="${W7}" height="${H}" viewBox="0 0 ${W7} ${H}" role="img" aria-label="${nm} score by date. Last ${z.y}, goal ${g}.">${G.map(v => `<line class="g" x1="${l}" x2="${W7 - r}" y1="${Y7(v)}" y2="${Y7(v)}"/><text x="${l - 8}" y="${Y7(v) + 4}" text-anchor="end">${v}</text>`).join("")}<line class="goal" x1="${l}" x2="${W7 - r}" y1="${Y7(g)}" y2="${Y7(g)}"/><text class="b" x="${l + 6}" y="${Y7(g) - 6}">Goal ${g}</text>${xe && z.y < g ? `<line class="path" x1="${last.cx}" y1="${last.cy}" x2="${X7(xe)}" y2="${Y7(g)}"/><circle class="end" cx="${X7(xe)}" cy="${Y7(g)}" r="4.5"/>` : ""}<polyline class="ln" points="${line}"/>${scP.map(o => `<circle class="pt7" cx="${o.cx}" cy="${o.cy}" r="5"/>`).join("")}<text class="b" x="${last.cx + (last.cx > W7 - 60 ? -10 : 0)}" y="${last.cy + 22}" text-anchor="middle">${z.y}</text><text x="${X7(x0)}" y="${H - 8}">${df(x0)}</text>${xe ? `<text x="${W7 - r}" y="${H - 8}" text-anchor="end">Exam, ${df(xe)}</text>` : L.length > 1 && X7(z.x) - X7(x0) > 90 ? `<text x="${X7(z.x)}" y="${H - 8}" text-anchor="end">${df(z.x)}</text>` : ""}<line class="cross" y1="${t}" y2="${H - b}" x1="0" x2="0" hidden/></svg><div class="tip7" hidden></div>`;
  const tip = e.querySelector(".tip7"), cr = e.querySelector(".cross"), show = ev => { const x = ev.clientX - e.getBoundingClientRect().left, o = scP.reduce((a, c) => Math.abs(c.cx - x) < Math.abs(a.cx - x) ? c : a); cr.removeAttribute("hidden"); cr.setAttribute("x1", o.cx); cr.setAttribute("x2", o.cx); tip.hidden = false; tip.innerHTML = `<b>${o.y}</b>${SV === "t" ? `<span>Verbal ${o.v}, Quant ${o.q}</span>` : ""}<span>${df(o.x)}</span>`; tip.style.left = Math.min(Math.max(0, o.cx - tip.offsetWidth / 2), W7 - tip.offsetWidth) + "px"; tip.style.top = (o.cy > 96 ? o.cy - tip.offsetHeight - 12 : o.cy + 30) + "px"; }; e.onpointermove = e.onpointerdown = show; e.onpointerleave = () => { tip.hidden = true; cr.setAttribute("hidden", ""); }; }
let rz7; addEventListener("resize", () => { clearTimeout(rz7); rz7 = setTimeout(drawSc, 120); });
// ---- topic map
function vMap7() { const f = v => { const L = needs(v).sort((a, b) => a.tried - b.tried ? b.tried - a.tried : a.tried ? a.p - b.p : b.gap - a.gap); return `<h3>${v ? "Verbal" : "Quant"}</h3><div class="tm">${L.map(o => { const [c, t] = lv7(o); return `<a class="t-${c}" href="#topics-${o.t}"><span>${TT[o.t].en}</span><b>${o.tried ? o.p + "%" : "–"}</b><small>${t}${o.d ? `, ${nf(o.d)} answered` : ""}</small></a>`; }).join("")}</div>`; }, B = [...needs(0), ...needs(1)].filter(o => o.tried && o.p < 90).sort((a, b) => b.gap - a.gap).slice(0, 3), max = B[0]?.gap;
  return `<section class="cd"><h2>Topic map</h2><p class="soft">Accuracy in each topic. A topic needs 5 answers before it gets a level.</p>${f(0)}${f(1)}</section>${B.length ? `<section class="cd"><h2>Where you can gain the most</h2><p class="soft">Topics with many questions in the test where you still miss a lot.</p><ul class="tasks bg7">${B.map((o, i) => `<li><i class="nb7">${i + 1}</i><span><b>${TT[o.t].en}</b><small>${o.p}% correct, about ${Math.round(WT7[o.t])} of 27 ${T[o.t]?.v ? "Verbal" : "Quant"} questions</small></span><button data-a="tp10" data-v="${o.t}">Practice</button></li>`).join("")}</ul></section>` : ""}`; }
function vProgress() { resOf.c = {}; const B = bank(), dd = Array.from({ length: 14 }, (_, i) => { const x = addD(dstr(), i - 13); return { x, l: dOf(x).getDate(), ...day(x) }; }), mx = Math.max(10, ...dd.map(x => x.w + x.q)), L = WORDS.length, all = tally([...B.A.keys()].filter(k => k.includes("~")));
  if (!Object.keys(S.days).length && !mocks().length) return `<div class="pg"><div class="ph"><h1>Progress</h1></div>${empty("Nothing to show yet", "Answer a few questions or review some words, and your progress appears here.", "#practice", "Start practicing")}</div>`;
  const p = dp(), box = [["Mastered", known()], ["Learning", WORDS.filter(o => [1, 2].includes(card(o.w)?.b)).length], ["Review again", wrongW().length], ["Not started", WORDS.filter(o => !card(o.w)).length]];
  return `<div class="pg prg"><div class="ph"><h1>Progress</h1><a class="btn" href="#plan">Study plan</a></div><div class="stat"><span><b>${nf(all.d)}</b>of ${nf(all.n)} questions</span><span><b>${all.p == null ? "–" : all.p + "%"}</b>correct</span><span><b>${known()}</b>of ${L} words</span>${barH(all)}</div>
  ${vScore()}${p ? "" : `<section class="cd pcta"><div><h2>Make a study plan</h2><p class="soft">Set your exam date and get a list of work for each day.</p></div><a class="btn pri" href="#plan">Set exam date</a></section>`}${vMap7()}
  <div class="two pt2"><section class="cd"><h2>Last 14 days</h2><p class="soft sm">Questions and words each day</p><div class="days">${dd.map(x => `<div title="${dNm(x.x)}: ${x.q} questions, ${x.w} words">${x.w + x.q || ""}<i style="height:${100 * (x.w + x.q) / mx}%"></i>${x.l}</div>`).join("")}</div></section><section class="cd"><h2>Words</h2>${box.map(([t, n]) => `<div class="acc"><span>${t}</span><div class="bar"><i style="width:${100 * n / L}%"></i></div><span>${n}</span></div>`).join("")}</section></div></div>`; }
function reP(sel) { const y = scrollY; render(); scrollTo(0, y); $(sel)?.focus({ preventScroll: true }); }
// ================= step 8: interactive lessons =================
// ---- try it: নিজে উত্তর দিয়ে মেলানো। "=" সংখ্যা, নাহলে প্রথমটা ঠিক উত্তর
const TA = Object.fromEntries(String.raw`number.0|=5
number.1|Even|Odd|It depends on n
number.2|=2
number.3|=9
number.4|=12
number.5|Yes|No
number.6|7, 19, 31, 43|5, 17, 29, 41|7, 14, 21, 28
number.7|6|2|4|8
number.8|=51
number.9|=72
number.10|=3
number.11|Yes|No
fdp.0|=3/2
fdp.1|1/2|5/11|They are equal
fdp.2|=0.006
fdp.3|=150
fdp.4|=125
fdp.5|=30
fdp.6|=21
fdp.7|=30
fdp.8|=1
fdp.9|=5
fdp.10|=12
fdp.11|=15
fdp.12|=7/20
ratio.0|=35
ratio.1|3 : 8|1 : 4|2 : 3
ratio.2|=8
ratio.3|=6
ratio.4|=108
ratio.5|3 and 12|2 and 8|6 and 24
ratio.6|=5
ratio.7|=6
exponent.0|=125
exponent.1|=4
exponent.2|=4
exponent.3|5²⁰ × 4|5|5²⁰
exponent.4|=5
exponent.5|5√2|10√2|√5
exponent.6|x²|x³|It depends on x
exponent.7|=4
exponent.8|=4
exponent.9|=5
algebra.0|=7
algebra.1|x = 7, y = 4|x = 8, y = 3|x = 4, y = 7
algebra.2|=3
algebra.3|=200
algebra.4|−3 or −4|3 or 4|−2 or −6
algebra.5|=4
algebra.6|Plug in the middle choice|Try A first|Pick 0
algebra.7|3 or −3|3 only|−5
algebra.8|=-1
algebra.9|=10
inequality.0|x ≥ 3|x ≤ 3|x ≥ −3
inequality.1|−3 < x < 2|−2 < x < 3|2 < x < −3
inequality.2|Between 5 and 13|Between 6 and 12|Between 3 and 7
inequality.3|−3 or −5|3 or −5|−3 only
inequality.4|x < −3 or x > 3|−3 < x < 3|x > 3
inequality.5|a is negative|a is positive|It depends on b
inequality.6|9 and 0|9 and 4|4 and 0
inequality.7|=0
inequality.8|Negative|Positive|Cannot tell
wordp.0|=27
wordp.1|=80
wordp.2|=50
wordp.3|=2
wordp.4|=20
wordp.5|x + 10|x + 6|x + 2
wordp.6|=150
wordp.7|=150
wordp.8|=13
wordp.9|=4
wordp.10|=8
function.0|=1
function.1|=1
function.2|−3 ≤ x ≤ 3|x ≤ 3|x ≥ 0
function.3|=0
function.4|=81
function.5|=1/3
function.6|=4
function.7|=12
function.8|Neither|Even|Odd
function.9|=4
function.10|=20
coord.0|(−3, −5)|(3, 5)|(3, −5)
coord.1|=1/2
coord.2|=-2/5
coord.3|=-1/5
coord.4|(4, 6)|(3, 4)|(6, 8)
coord.5|=7
coord.6|(−2, 0) and 7|(2, 0) and 7|(−2, 0) and 49
coord.7|Yes|No
coord.8|Positive|Negative|Zero
coord.9|=10
triangle.0|=70
triangle.1|No|Yes
triangle.2|=33
triangle.3|=15
triangle.4|5√2|10|5√3
triangle.5|4√3|8√3|4√2
triangle.6|=9
triangle.7|=65
triangle.8|It stays the same|It gets larger|It gets smaller
triangle.9|Less than 90°|Exactly 90°|More than 90°
circle.0|=54
circle.1|=720
circle.2|=4
circle.3|6π|3π|18π
circle.4|=50
circle.5|=50
circle.6|48π|45π|39π
circle.7|=3
circle.8|=50
circle.9|No|Yes
stats.0|=90
stats.1|The group with average 60|The group with average 90|They are equal
stats.2|22 and 3|3 and 22|22 and 4
stats.3|=50
stats.4|=0
stats.5|=16
stats.6|=50
stats.7|12 to 28|16 to 24|8 to 32
stats.8|=24
stats.9|=23
stats.10|Interquartile range|Range|Median
prob.0|=125
prob.1|=120
prob.2|=21
prob.3|=3/4
prob.4|=1/12
prob.5|=3/28
prob.6|=7/8
prob.7|=30
prob.8|=0.15
prob.9|=0.3
prob.10|=24
prob.11|=52
prob.12|=64
prob.13|=6
prob.14|=3.5
data.0|=120
data.1|The largest change in amount|The largest percent change|The highest value
data.2|The actual value is above the prediction|The actual value is below the prediction
data.3|=3
data.4|About 155|About 125|About 185
data.5|=20
data.6|It rose for certain|It fell for certain|Cannot tell
tc.5|Held back|Examined|Paid for
tc.7|to|with|for
tc.9|specter|spectrum|spectator
tcm.0|=0
tcm.1|Opposite|Similar
tcm.6|Negative|Positive
rc.3|Most are unsigned|Most are signed|None are signed
rc.6|=0
rc.8|Limited|Skilled
rc.9|Consider|Amuse|Reject
rc.10|The fifth|The first|Cannot tell
logic.1|No|Yes
logic.2|No|Yes
qc.0|A is greater|B is greater|They are equal|Cannot tell
qc.1|A is greater|B is greater|They are equal|Cannot tell
qc.2|Cannot tell|A is greater|B is greater|They are equal
qc.3|They are equal|A is greater|B is greater|Cannot tell
qc.4|No|Yes
qc.5|A is greater|B is greater|They are equal|Cannot tell
plan.2|D|A|C
plan.3|No|Yes`.split("\n").map(l => { const [k, ...r] = l.split("|"); return [k, r]; }));
const toNum = t => { t = String(t).replace(/[−–]/g, "-").replace(/[$,%°\s]/g, "").replace(/[০-৯]/g, d => d.charCodeAt(0) - 2534).replace(/^x=/i, ""); const m = t.match(/^(-?\d*\.?\d+)(?:\/(\d*\.?\d+))?$/); return m ? m[1] / (m[2] ?? 1) : NaN; };
const tryQ = (k, q, a) => { const z = TA[k]; if (!z) return `<details class="try"><summary><b>Try it:</b> ${fmt(q)}</summary><p>${fmt(a)}</p></details>`;
  const n = z[0][0] === "=", o = n ? [] : z.map((t, i) => [t, i]).sort((x, y) => x[0] < y[0] ? -1 : 1);
  return `<div class="try tq" data-k="${k}"><p><b>Try it:</b> ${fmt(q)}</p>${n ? `<form class="tqf"><input aria-label="Your answer" autocomplete="off" inputmode="${/[\/-]/.test(z[0]) ? "text" : "decimal"}" placeholder="Your answer"><button>Check</button></form>` : `<div class="tqo">${o.map(([t, i]) => `<button data-a="tqp" data-v="${i}">${esc(t)}</button>`).join("")}</div>`}<p class="tqr" role="status"></p><div class="tqa" hidden><p>${fmt(a)}</p></div><button class="lnk" data-a="tqs">Show answer</button></div>`; };
const tryEnd = (e, ok) => { const r = e.querySelector(".tqr"); r.className = "tqr " + (ok ? "y" : "n"); r.textContent = ok ? "Correct" : "Not correct. Try once more."; if (ok) tryOpen(e); };
const tryOpen = e => { e.querySelector(".tqa").hidden = false; e.querySelector("[data-a=tqs]").hidden = true; };
document.addEventListener("submit", e => { const f = e.target; if (!f.matches?.(".tqf")) return; e.preventDefault(); const b = f.closest(".tq"), i = f.querySelector("input"), v = toNum(i.value), a = toNum(TA[b.dataset.k][0].slice(1)); if (!i.value.trim()) return i.focus(); if (isNaN(v)) { const r = b.querySelector(".tqr"); r.className = "tqr n"; r.textContent = "Type a number or a fraction, like 3/4."; return; } const ok = Math.abs(v - a) < 1e-6 || Math.abs(v * 100 - a) < 1e-9 && /%/.test(b.textContent) && a > 1; tryEnd(b, ok); if (ok) { i.disabled = true; f.querySelector("button").disabled = true; } else i.select(); });
// ---- worked example, one step at a time
function block(c, id = "") {
  let h = "", ex = "", st = [], an = "";
  const flush = () => { if (ex) h += `<div class="ex sx"><p class="exq" lang="en">${fmt(ex)}</p><ol class="stp">${st.map(t => `<li hidden tabindex="-1">${fmt(t)}</li>`).join("")}</ol>${an ? `<p class="ans" hidden tabindex="-1"><b>Answer:</b> ${fmt(an)}</p>` : ""}<div class="sxr"><button data-a="stp">${st.length ? "Show step 1" : "Show answer"}</button>${st.length > 1 ? `<button class="lnk" data-a="stall">Show all</button><span class="sxn" aria-hidden="true">${"<i></i>".repeat(st.length)}</span>` : ""}</div></div>`; ex = an = ""; st = []; };
  for (const l of c.l) { const k = l[0], t = l.slice(2);
    if (k === "?") { flush(); ex = t; } else if (k === ">") st.push(t); else if (k === "!") { an = t; flush(); }
    else { flush(); const [q, a] = t.split(" :: "); h += l.startsWith("= ") ? `<p class="rule${/[ঀ-৿]/.test(t) ? " bnx" : ""}">${fmt(t)}</p>` : l.startsWith("~ ") ? `<p class="trap bnx"><b>সতর্কতা:</b> ${fmt(t)}</p>` : l.startsWith("* ") ? tryQ(id, q, a) : `<p class="bnx">${fmt(l)}</p>`; } }
  flush(); return h;
}
function stepUp(b, all) { const e = b.closest(".sx"), L = [...e.querySelectorAll(".stp>li,.ans")], n = L.filter(x => !x.hidden).length, k = all ? L.length : n + 1, B = e.querySelector("[data-a=stp]"), A2 = e.querySelector("[data-a=stall]"), had = L.length === n;
  L.forEach((x, i) => { x.hidden = had || i >= k; }); const now = had ? 0 : k, st = e.querySelectorAll(".stp>li").length;
  e.querySelectorAll(".sxn i").forEach((x, i) => x.classList.toggle("on", i < now)); B.textContent = now === L.length ? "Hide solution" : now >= st ? "Show answer" : `Show step ${now + 1}`; if (A2) A2.hidden = now === L.length;
  if (!had) L[all ? 0 : k - 1].focus({ preventScroll: true }); }
// ---- interactive graph
const LBS = {}, labDone = () => S.meta.labs || {}; let lbD = null, lbT = 0;
const labNew = id => (LBS[id] = { s: JSON.parse(JSON.stringify(LAB[id].s)), g: Math.min(LBS[id]?.g || 0, LAB[id].g.length - 1), st: "" });
function labHtml(id) { const L = LAB[id]; if (!L) return ""; if (!LBS[id]) { labNew(id); const d = N(labDone()[id]); LBS[id].g = d < L.g.length ? d : 0; }
  return `<div class="lab" data-lab="${id}" role="group" aria-label="Interactive: ${L.t}"><div class="lbt"><h2>${L.t}</h2><button class="lnk" data-a="lrs">Reset</button></div><div class="lbg"><div class="lbf"><svg viewBox="0 0 360 ${L.h}"><defs><clipPath id="lbc"><rect x="4" y="4" width="352" height="304"/></clipPath></defs><g class="bg" aria-hidden="true"></g>${(L.hs || []).map((h, i) => `<g class="hd" tabindex="0" role="slider" aria-label="${h.n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" data-h="${i}" style="--c:var(--${({ p: "pink", g: "gold", i: "ink" })[h.c] || "link"})"><circle r="22" class="ha"/><circle r="9" class="hc"/>${h.l ? `<text x="13" y="-11">${h.l}</text>` : ""}</g>`).join("")}</svg></div>
  <div class="lbs">${(L.sl || []).map(([k, t, a, b, st]) => `<label class="lsl"><span>${t}<output></output></span><input type="range" data-lk="${k}" min="${a}" max="${b}" step="${st}"></label>`).join("")}<dl class="lrd"></dl></div></div><p class="lnt bnx">${fmt(L.n)}</p><div class="lgo" role="status"></div></div>`; }
function labDraw(e) { const id = e.dataset.lab, L = LAB[id], { s } = LBS[id]; e.querySelector(".bg").innerHTML = L.draw(s);
  e.querySelectorAll(".hd").forEach((g, i) => { const [x, y] = L.hs[i].at(s); g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); g.setAttribute("aria-valuetext", String(L.hs[i].v(s)).replace(/-/g, "−")); });
  e.querySelectorAll("[data-lk]").forEach((i, j) => { const f = L.sl[j][5], v = s[i.dataset.lk]; i.value = v; const t = f ? f(v) : String(v).replace("-", "−"); i.previousElementSibling.querySelector("output").textContent = t; i.setAttribute("aria-valuetext", t); i.style.setProperty("--v", 100 * (v - i.min) / (i.max - i.min) + "%"); });
  e.querySelector(".lrd").innerHTML = L.read(s).map(([a, b, c]) => `<div><dt${c ? ` class="c${c}"` : ""}>${a}</dt><dd>${fmt(String(b))}</dd></div>`).join(""); }
function labGoal(e) { const id = e.dataset.lab, L = LAB[id], o = LBS[id], n = L.g.length, g = L.g[o.g], last = o.g === n - 1; e.querySelector(".lgo").className = "lgo " + o.st;
  e.querySelector(".lgo").innerHTML = `<div><small>${o.st === "ok" ? "Correct" : o.st === "shown" ? "One way to do it" : `Challenge ${o.g + 1} of ${n}`}</small><p>${fmt(g[0])}</p></div>${o.st ? `<button class="${o.st === "ok" ? "pri" : ""}" data-a="lgn">${last ? "Start again" : "Next challenge"}</button>` : `<button class="lnk" data-a="lgs">Show me</button>`}`; }
function labUp(e, f) { const id = e.dataset.lab, L = LAB[id], o = LBS[id], b = JSON.stringify(o.s); f(o.s); L.fix?.(o.s); if (L.ok && !L.ok(o.s)) o.s = JSON.parse(b); if (JSON.stringify(o.s) === b) return labDraw(e); labDraw(e); clearTimeout(lbT); lbT = setTimeout(() => labChk(e), 420); }
function labChk(e) { if (!e.isConnected || lbD) return; const id = e.dataset.lab, L = LAB[id], o = LBS[id]; if (o.st || !L.g[o.g][1](o.s)) return; o.st = "ok"; if (N(labDone()[id]) <= o.g) put("meta", "labs", { ...labDone(), [id]: o.g + 1 }); labGoal(e); }
const lbXY = (g, e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(g.getScreenCTM().inverse()); return [p.x, p.y]; };
document.addEventListener("pointerdown", e => { const h = e.target.closest?.(".lab .hd"); if (!h || e.button) return; const v = h.ownerSVGElement, l = h.closest(".lab"), L = LAB[l.dataset.lab], [x, y] = lbXY(v, e); let b = h, d = 1e9;
  l.querySelectorAll(".hd").forEach((g, i) => { const [a, c] = L.hs[i].at(LBS[l.dataset.lab].s), z = Math.hypot(a - x, c - y); if (z < d) { d = z; b = g; } }); const [a, c] = L.hs[b.dataset.h].at(LBS[l.dataset.lab].s); lbD = { l, v, h: L.hs[b.dataset.h], g: b, dx: a - x, dy: c - y, id: e.pointerId }; b.classList.add("on"); b.focus({ preventScroll: true }); try { v.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); });
document.addEventListener("pointermove", e => { if (!lbD || e.pointerId !== lbD.id) return; const [x, y] = lbXY(lbD.v, e); labUp(lbD.l, s => lbD.h.to(s, x + lbD.dx, y + lbD.dy)); });
const lbEnd = e => { if (!lbD || e.pointerId !== lbD.id) return; const l = lbD.l; lbD.g.classList.remove("on"); lbD = null; clearTimeout(lbT); lbT = setTimeout(() => labChk(l), 120); };
document.addEventListener("pointerup", lbEnd); document.addEventListener("pointercancel", lbEnd); document.addEventListener("touchmove", e => { if (lbD) e.preventDefault(); }, { passive: false });
document.addEventListener("keydown", e => { const g = e.target.closest?.(".lab .hd"), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!g || !d) return; e.preventDefault(); e.stopImmediatePropagation(); const l = g.closest(".lab"), h = LAB[l.dataset.lab].hs[g.dataset.h]; labUp(l, s => { if (h.k) return h.k(s, d[0] - d[1]); const [x, y] = h.at(s), only = h.sx && !h.sy ? 1 : h.sy && !h.sx ? 2 : 0; h.to(s, x + (only === 2 ? 0 : (only === 1 ? d[0] - d[1] : d[0]) * (h.sx || 24)), y + (only === 1 ? 0 : (only === 2 ? d[1] - d[0] : d[1]) * (h.sy || 24))); }); }, true);
document.addEventListener("input", e => { const k = e.target.dataset?.lk; if (k) labUp(e.target.closest(".lab"), s => { s[k] = +e.target.value; }); });
const labTag = id => LAB[id] ? `<span class="ltg">${N(labDone()[id]) >= LAB[id].g.length ? "Graph done" : "Interactive"}</span>` : "";
const labList = () => { const T0 = chapters(0).filter(t => CH[t.id].some((_, i) => LAB[t.id + "." + i])), n = Object.keys(LAB).length, d = Object.keys(LAB).filter(k => N(labDone()[k]) >= LAB[k].g.length).length; return `<div class="band panel"><div class="in"><h2>Interactive graphs</h2><p class="soft">${d} of ${n} finished. Drag a point or move a slider, then solve the challenges.</p><div class="lix">${T0.map(t => `<section><h3 lang="en">${t.en}</h3>${CH[t.id].map((_, i) => { const k = t.id + "." + i; return LAB[k] ? `<a href="#quant-${t.id}~${i}" class="${N(labDone()[k]) >= LAB[k].g.length ? "ok" : ""}"><span>${LAB[k].t}</span>${N(labDone()[k]) ? `<small>${Math.min(N(labDone()[k]), LAB[k].g.length)} / ${LAB[k].g.length}</small>` : ""}</a>` : ""; }).join("")}</section>`).join("")}</div></div></div>`; };
// ---- passage: নিজের দাগ, প্রশ্নের কথা, ব্যাখ্যার উদ্ধৃতি
let hlM = false; const hlA = () => S.meta.hl || {};
const pText = r => { const K = document.createTreeWalker(r, 4), L = [], ln = [], br = [0]; let o = 0, P0 = null, t = ""; for (let n; n = K.nextNode();) { const p = n.parentElement; if (p.closest(".vh")) continue; if (p.closest(".ln")) { ln.push([+n.data, o]); continue; } const b = p.closest("p"); if (b !== P0) { if (P0) br.push(o); P0 = b; } L.push([n, o]); t += n.data; o += n.data.length; } br.push(o); return { L, t, ln, br }; };
const flat = s => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s/g, " ").toLowerCase();
const pWrap = (r, a, b, c) => { for (const [n, o] of pText(r).L) { const x = Math.max(a, o), y = Math.min(b, o + n.data.length); if (x >= y || !n.data.slice(x - o, y - o).trim()) continue; let m = n; if (y < o + n.data.length) m.splitText(y - o); if (x > o) m = m.splitText(x - o); const e = document.createElement("mark"); e.className = c; m.replaceWith(e); e.append(m); } };
const pOff = (r, c) => { r.querySelectorAll("mark." + c).forEach(e => e.replaceWith(...e.childNodes)); r.normalize(); };
const quotes = (s, min) => [...s.replace(/\s+/g, " ").matchAll(/["“]([^"“”]{3,300})["”]/g)].flatMap(m => m[1].split(/\s*(?:\.\s?\.\s?\.|…)\s*/)).map(x => flat(x).replace(/^[\s.,;:]+|[\s.,;:?!]+$/g, "")).filter(x => x.length >= min);
const pFind = (z, x) => { const t = flat(z.t), L = [], w = c => c && /[a-z0-9]/.test(c); for (let i = t.indexOf(x); i >= 0; i = t.indexOf(x, i + 1)) if (!w(t[i - 1]) && !w(t[i + x.length])) L.push(i); return L; };
function pasOn(e) { const i = +(e.closest("details[id^=v]")?.id.slice(1) ?? X.i), q = X.qs[i]; if (!q?.p) return; const sh = e.closest(".sheet"), show = !!sh.querySelector(".s-e"), box = document.createElement("div"); e.dataset.k = q.p; const mock = X.mock != null && !X.over; let f = 0, v = 0;
  if (!(X.test && !X.over)) { const st = sh.querySelector(".s-q .q")?.textContent || "", ln = +(st.match(/lines?\s+(\d+)/i)?.[1] || 0), z = pText(e), EL = [...st.matchAll(/["“]([^"“”…]{3,80}?)\s*(?:\.\s?\.\s?\.|…)\s*([^"“”…]{3,80})["”]/g)].map(m => [1, 2].map(i => flat(m[i]).replace(/^[\s.,]+|[\s.,?!]+$/g, "")));
    for (const [a, b] of EL) { const A3 = pFind(z, a); if (A3.length !== 1) continue; const B3 = pFind(z, b).find(i => i > A3[0] && i - A3[0] < 700); if (B3 == null) continue; pWrap(e, A3[0], B3 + b.length, "qf"); f++; }
    for (const x of EL.length ? [] : new Set(quotes(st, 3))) { let L = pFind(z, x); if (!L.length || x.length > 160) continue; if (L.length > 1) { if (!ln || !z.ln.length) continue; const M = [[1, 0], ...z.ln], k = Math.max(0, M.findLastIndex(m => m[0] <= ln)), nx = M[k + 1], at = M[k][1] + (ln - M[k][0] + .5) * (nx ? (nx[1] - M[k][1]) / (nx[0] - M[k][0]) : 50); L = [L.reduce((a, b) => Math.abs(b - at) < Math.abs(a - at) ? b : a)]; } pWrap(e, L[0], L[0] + x.length, "qf"); f++; } }
  if (show && q.bk) { const ex = sh.querySelector(".s-e .bex")?.textContent || "", z = pText(e); for (const x of new Set(quotes(ex, 12))) { if (!x.includes(" ")) continue; const L = pFind(z, x); if (L.length === 1) { pWrap(e, L[0], L[0] + x.length, "qx"); v++; } } }
  for (const [a, b] of hlA()[q.p] || []) pWrap(e, a, b, "uh");
  box.className = "hlb"; box.innerHTML = `${mock ? "" : `<button data-a="hlm" aria-pressed="${hlM}">${ic("M4 20H20M6 16L15 7L18 10L9 19H6ZM13 9L16 12", 18)}Highlighter</button><button class="lnk" data-a="hlx" ${hlA()[q.p]?.length ? "" : "hidden"}>Clear</button>`}${f ? `<span><mark class="qf">From the question</mark></span>` : ""}${v ? `<span><mark class="qx">Quoted in the explanation</mark></span>` : ""}<small class="hlt" ${hlM && !mock ? "" : "hidden"}>Tap a sentence, or drag over a few words. Tap a highlight to remove it.</small>`; if (box.textContent.trim()) e.before(box); if (hlM && !mock) e.classList.add("hlon"); }
const hlSave = (k, L) => { L = L.filter(r => r[1] > r[0]).sort((a, b) => a[0] - b[0]).reduce((o, r) => { const p = o.at(-1); if (p && r[0] <= p[1]) p[1] = Math.max(p[1], r[1]); else o.push([...r]); return o; }, []); const H = { ...hlA(), [k]: L }; if (!L.length) delete H[k]; delete H.t; for (const z of Object.keys(H).slice(0, -300)) delete H[z]; put("meta", "hl", H);
  document.querySelectorAll(`.pass[data-k="${k}"]`).forEach(e => { pOff(e, "uh"); for (const [a, b] of L) pWrap(e, a, b, "uh"); const c = e.previousElementSibling?.querySelector?.("[data-a=hlx]"); if (c) c.hidden = !L.length; }); hlW(); };
const offAt = (z, n, i) => { const m = z.L.find(l => l[0] === n); return m ? m[1] + i : -1; };
let hlJ = 0; document.addEventListener("pointerup", e => { const p = e.target.closest?.(".pass.hlon"), s = getSelection(); if (!p || s.isCollapsed || e.pointerType === "touch") return; const r = s.getRangeAt(0); if (!p.contains(r.commonAncestorContainer)) return; const z = pText(p); let a = offAt(z, r.startContainer, r.startOffset), b = offAt(z, r.endContainer, r.endOffset); if (a < 0 || b < 0) return; while (a > 0 && /\w/.test(z.t[a - 1]) && /\w/.test(z.t[a])) a--; while (b < z.t.length && /\w/.test(z.t[b]) && /\w/.test(z.t[b - 1])) b++; hlJ = Date.now(); s.removeAllRanges(); hlSave(p.dataset.k, [...(hlA()[p.dataset.k] || []), [a, b]]); });
document.addEventListener("click", e => { const p = e.target.closest?.(".pass.hlon"); if (!p || e.target.closest(".st")) return; e.stopImmediatePropagation(); if (Date.now() - hlJ < 350) return; const k = p.dataset.k, z = pText(p), w = caretAt(e.clientX, e.clientY), o = w ? offAt(z, w[0], w[1]) : -1; if (o < 0) return; const L = hlA()[k] || [], h = L.findIndex(r => o >= r[0] && o <= r[1]); if (h >= 0) return hlSave(k, L.filter((_, i) => i !== h));
  const B = z.br.findLastIndex(b => b <= o), s0 = z.br[Math.min(B, z.br.length - 2)], s1 = z.br[Math.min(B, z.br.length - 2) + 1], t = z.t.slice(s0, s1); let a = 0, b = t.length; for (const m of t.matchAll(/[.?!]["”’)]*\s+(?=["“(]?[A-Z])/g)) { if (/\b(Mr|Mrs|Ms|Dr|St|vs|[A-Z])\.\s*$/.test(t.slice(0, m.index + m[0].length))) continue; const x = m.index + m[0].length; if (s0 + x <= o) a = x; else { b = m.index + m[0].trimEnd().length; break; } } while (/\s/.test(t[a] || "")) a++; hlSave(k, [...L, [s0 + a, s0 + b]]); }, true);
const caretAt = (x, y) => { if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); return p ? [p.offsetNode, p.offset] : null; } const r = document.caretRangeFromPoint?.(x, y); return r ? [r.startContainer, r.startOffset] : null; };
// ---- বইয়ের ব্যাখ্যাও এক ধাপ করে
function exOn(e) { const K = [...e.children]; if (K.length < 3 || e.closest(".opk")) return; const b = document.createElement("div"); b.className = "sxr xst"; e.after(b); exSet(e, P.stepx ? 1 : K.length); }
function exSet(e, k) { const K = [...e.children], b = e.nextElementSibling; K.forEach((x, i) => { x.hidden = i >= k; }); e.dataset.s = k; b.innerHTML = k < K.length ? `<button data-a="exn">Next step</button><button class="lnk" data-a="exa">Show all</button><span class="soft">${k} of ${K.length}</span>` : `<button class="lnk" data-a="exs">${P.stepx ? "Start again, step by step" : "Read step by step"}</button>`; }
function dec8() { document.querySelectorAll(".lab:not([data-on])").forEach(e => { e.dataset.on = 1; labDraw(e); labGoal(e); }); if (!X || route()[0] !== "play") return;
  document.querySelectorAll(".sheet .s-e .bex:not([data-s])").forEach(exOn); document.querySelectorAll(".sheet .s-p .pass:not([data-k])").forEach(pasOn); }
// ================= website: নিজের GRE-330.html থেকে প্রশ্ন =================
const WEB = window.__web || null; let g3St = "";
const totQ = () => HASQ.reduce((a, b) => a + bsum(b).n, 0), g3Old = () => !!(WEB && EM && OLDPK);
const g3Box = (h = g3Old() ? "Add your 2 new books" : "Open your book questions") => `<div class="pdfb g3b${g3Old() ? " g3n" : ""}" ${g3St === "load" ? 'role="status"' : ""}><b>${g3St === "load" ? "Opening your file" : h}</b><p>${g3St === "load" ? "This takes a few seconds." : g3Old() ? "ETS Verbal Reasoning and the ETS Practice Book are ready, 256 more questions. Choose your newest GRE-330.html once to open them. Your progress stays as it is." : `Choose your GRE-330.html file once. All ${nf(totQ())} questions from your ${HASQ.length} books then open here. The file stays in this browser and is not sent anywhere.`}</p>${g3St === "load" ? "" : `<label class="btn pri">Choose GRE-330.html<input type="file" accept=".html,.htm,text/html" id="g3in" class="vh"></label>`}${{ other: `<p class="bad" role="alert">This is not the GRE-330.html file. Choose the GRE-330.html you were sent, about 8 MB.</p>`, old: `<p class="bad" role="alert">This is an older copy without all the books. Choose the newest GRE-330.html.</p>`, fail: `<p class="bad" role="alert">The file could not be saved in this browser. Free some space or leave private mode, then try again.</p>` }[g3St] || ""}${g3Old() ? `<span class="g3c" aria-hidden="true">${bcov("ev")}${bcov("paper")}</span>` : ""}</div>`;
const g3Need = () => WEB && !EM, g3Ask = () => g3Need() || g3Old();
async function g3Pick(f) { if (!f || g3St === "load") return; const draw = () => { const y = scrollY; render(); scrollTo(0, y); }; g3St = "load"; draw(); await new Promise(r => setTimeout(r, 60)); try { await WEB.save(f); location.reload(); } catch (e) { g3St = e.message === "other" || e.message === "old" ? e.message : "fail"; draw(); } }
document.addEventListener("input", e => { if (e.target.id === "g3in") e.stopImmediatePropagation(); }, true);
document.addEventListener("change", e => { if (e.target.id === "g3in") { e.stopImmediatePropagation(); g3Pick(e.target.files[0]); } }, true);
// ফাইল বাছার সময় পাতা নতুন করে আঁকা হলেও বাছা ফাইল যেন হারিয়ে না যায়
document.addEventListener("click", e => { const t = e.target; if (t.type === "file") t.onchange = () => { const f = t.files[0]; if (t.isConnected || !f) return; t.id === "g3in" ? g3Pick(f) : t.id === "restore" ? restore(f) : t.id === "pdfin" && pdfPick(f, t.dataset.bk); }; }, true);
// ================= site shell: menus, picture hero, footer =================
const LGM = `<svg class="lgm" viewBox="0 0 40 40" aria-hidden="true"><path d="M0 19A19 19 0 0 1 19 0V19Z" fill="#2f62e8"/><circle cx="30.500" cy="9.500" r="9.500" fill="#ffc52e"/><path d="M0 40V21L19 40Z" fill="#ea5644"/><path class="lgn" d="M21 21H40V30A10 10 0 0 1 30 40H21Z"/></svg>`;
const LOGO = `<a class="logo" href="#home" aria-label="GRE 330, home">${LGM}<b>GRE <i>330</i></b></a>`;
const hcl = id => "h" + tpal(id)[0];
let BCR = "";
const mRow9 = (to, pic, t, s) => { const [a, b] = Array.isArray(to) ? [`button data-a="${to[0]}" data-v="${to[1]}"`, "button"] : [`a href="${to}"`, "a"]; return `<${a} class="ml">${pic}<span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span></${b}>`; };
const mCh = t => { const d = chDone(t.id).size, n = CH[t.id].length; return mRow9(`${HB(t.v)}-${t.id}`, art(t.id), t.en, d ? `${d} of ${n} read` : `${n} lessons`); };
const MENU = {
  quant: () => ["m3", chapters(0).map(mCh).join("")],
  verbal: () => ["m2", chapters(1).map(mCh).join("") + mRow9("#passage", art("passage"), "Passage reader", "Tap a sentence for the Bangla")],
  words: () => { const p = plan(), n = p.due.length + p.fresh.length + p.again.length; return ["m1", mRow9("#cards", art("words"), "Flashcards", n ? `${n} words for today` : "Done for today") + mRow9("#words", art("roots"), "Word groups", `${WORDS0} words in ${GROUPS.length - 1} groups`) + mRow9("#games", art("games"), "Games", "Match, type, race the clock") + mRow9("#wfreq", art("stats"), "Most common words", "Most used in your questions") + mRow9("#words-mine", art("passage"), "My words", MINE.words.length ? `${MINE.words.length} saved` : "Saved from your questions")]; },
  practice: () => { const m = mist().length; return ["m1", mRow9(["smart", ""], art("plan"), "Recommended for you", "20 questions for you") + mRow9("#build", art("algebra"), "Build a set", "Topics, books, level, time") + mRow9("#mistakes", art("antonym"), "Mistakes", m ? `${nf(m)} to fix` : "Questions you got wrong") + mRow9("#find", art("rc"), "Search", "Find a question, word or lesson")]; },
  books: () => ["m2", HASQ.map(b => { const o = bsum(b); return mRow9("#books-" + b.id, art("b" + b.id), b.n, `${o.d ? `${nf(o.d)} of ` : ""}${nf(o.n)} questions`); }).join("")],
  test: () => ["m1", mRow9("#mock", art("plan"), "Mock test", "5 sections, 1 h 58 min") + mRow9(["test", "12"], art("number"), "Quant diagnostic", "20 questions, 35 min") + mRow9(["test", "13"], art("rc"), "Verbal diagnostic", "20 questions, 30 min") + mRow9("#test", art("data"), "Timed sections", "Short tests by level")],
  me: () => ["m1", [["progress", "data", "Progress", "Scores and weak topics"], ["plan", "plan", "Study plan", "Daily work until the exam"], ["marks", "rc", "Bookmarks and notes", "Questions you saved"], ["mistakes", "antonym", "Mistakes", "Fix and review"], ["settings", "algebra", "Settings", "Theme, text size, language"]].map(([h, a, t, s]) => mRow9("#" + h, art(a), t, s)).join("")],
};
const MNAV = [["quant", "Quant", 1], ["verbal", "Verbal", 1], ["words", "Vocabulary", 1], ["topics", "Topics"], ["practice", "Practice", 1], ["books", "Books", 1], ["test", "Tests", 1]];
const chev = `<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.500 4.500L6 8L9.500 4.500" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const mItem = ([k, t, m]) => m ? `<div class="mi" data-mi="${k}"><a href="#${k}">${t}</a><button aria-label="${t} menu" aria-expanded="false" data-a="mm">${chev}</button><div class="mp"></div></div>` : `<div class="mi"><a href="#${k}">${t}</a></div>`;
const openMi = () => $("#bar .mi.mo"), mmShut = () => { const x = openMi(); if (!x) return; x.classList.remove("mo"); x.querySelector("[aria-expanded]").setAttribute("aria-expanded", "false"); };
function mmOpen(x) { if (x === openMi()) return; mmShut(); const p = x.querySelector(".mp"), [c, h] = MENU[x.dataset.mi](); p.className = "mp " + c; p.innerHTML = h; x.classList.add("mo"); x.querySelector("[aria-expanded]").setAttribute("aria-expanded", "true"); p.style.left = Math.max(16, Math.min(x.getBoundingClientRect().left - 12, document.documentElement.clientWidth - p.offsetWidth - 16)) + "px"; }
{ let t, hush = null; const bar = $("#bar");
  bar.addEventListener("pointerover", e => { if (e.pointerType !== "mouse") return; const x = e.target.closest(".mi[data-mi]"); clearTimeout(t); if (x !== hush) hush = null; if (x && !hush) t = setTimeout(() => mmOpen(x), openMi() ? 70 : 130); else if (!x) t = setTimeout(mmShut, 220); });
  bar.addEventListener("pointerleave", () => { clearTimeout(t); hush = null; t = setTimeout(mmShut, 260); });
  bar.addEventListener("click", e => { const l = e.target.closest(".mi a,.mp button"); if (l) { clearTimeout(t); hush = l.closest(".mi"); mmShut(); } });
  bar.addEventListener("focusout", e => { const x = openMi(); if (x && e.relatedTarget && !x.contains(e.relatedTarget)) mmShut(); });
  document.addEventListener("click", e => { if (openMi() && !e.target.closest(".mi")) mmShut(); });
  document.addEventListener("keydown", e => { const x = openMi(); if (e.key === "Escape" && x) { mmShut(); x.querySelector("button").focus(); } }); }
const foot = () => `<div class="in"><div class="ftl">${LOGO}<p>GRE lessons and practice in Bangla and English.</p></div>${[["Learn", [["quant", "Quant"], ["verbal", "Verbal"], ["words", "Vocabulary"], ["passage", "Passage reader"]]], ["Practice", [["topics", "Questions by topic"], ["practice", "Practice sets"], ["test", "Tests"], ["mock", "Mock test"]]], ["Books", HASQ.map(b => ["books-" + b.id, b.n])], ["My study", [["progress", "Progress"], ["plan", "Study plan"], ["mistakes", "Mistakes"], ["marks", "Bookmarks"], ["settings", "Settings"]]]].map(([h, L]) => `<nav aria-label="${h}"><h2>${h}</h2>${L.map(([k, t]) => `<a href="#${k}">${t}</a>`).join("")}</nav>`).join("")}<p class="ftn">GRE is a registered trademark of ETS. This is a personal study site and is not connected with ETS or with any publisher named here.</p></div>`;
// page heading on a full-width colour field
const bandH = (id, h, p, x = "", pic = "", c = "") => `<div class="bh ${hcl(id)} ${c}"><div class="in"><div class="bht">${BCR}<span class="bha" aria-hidden="true">${pic || `<span class="til ${hcl(id)}">${artOf(id)}</span>`}</span><h1 lang="en">${h}</h1>${p}${x}</div></div></div>`;
const PIC = { "Flashcards": "words", "Games": "games", "Quiz": "qc", "Most common in your questions": "stats", "My words": "passage", "Recommended for you": "plan", "Build a set": "algebra", "Quant mix": "number", "Verbal mix": "se", "Your mistakes": "antonym", "By topic": "coord", "By book": "bbig", "Words": "words", "Match": "analogy", "Synonym pairs": "se", "Listen and type": "aw", "60 seconds": "plan", "Quant Diagnostic": "number", "Verbal Diagnostic": "rc" }, pa = h => PIC[h] ? art(PIC[h]) : "";
// chapter card with its own picture
const cover = (href, id, no, en, bn, info, pc) => `<a class="crs ${hcl(id)}" href="${href}">${art(id)}<span class="crb"><h3 lang="en">${en}</h3><span class="bnx">${bn}</span><small>${info}</small><span class="bar"><i style="width:${pc}%"></i></span></span></a>`;
// book covers standing on a shelf
const BCV = { "5lb": ["5 lb. Book", "Manhattan"], quant: ["Quant Reasoning", "ETS"], ev: ["Verbal Reasoning", "ETS"], paper: ["Practice Book", "ETS"], og: ["Official Guide", "ETS"], kaplan: ["Verbal Workbook", "Kaplan"], magoosh: ["GRE Prep", "Magoosh"], big: ["Big Book", "ETS"] };
const bcov = id => `<span class="bkc til ${hcl("b" + id)} gs" aria-hidden="true"><span class="bkt"><b>${BCV[id][0]}</b><small>${BCV[id][1]}</small></span>${artOf("b" + id)}</span>`;
const bkPic = id => BCV[id] ? `<span class="bha" aria-hidden="true"><span class="bkw">${bcov(id)}</span></span>` : "";
const shelf9 = () => `<div class="bks" style="--n:${HASQ.length}">${HASQ.map(b => { const o = bsum(b); return `<a href="#books-${b.id}"><span class="bkw">${bcov(b.id)}</span><span class="bkl"><b lang="en">${b.n}</b><small>${o.d ? `${nf(o.d)} of ` : ""}${nf(o.n)} questions</small>${barH(o)}</span></a>`; }).join("")}</div>`;
const MOS = () => [...[...chapters(0), ...chapters(1)].map(t => [t.id, `${HB(t.v)}-${t.id}`, t.en]), ["passage", "#passage", "Passage reader"], ["words", "#words", "Vocabulary"]];
const mosaic = () => `<nav class="mos" aria-label="All chapters">${MOS().map(([id, h, en], i) => `<a href="${h}" style="--i:${i}" aria-label="${en}"${CH[id] && chDone(id).size >= CH[id].length ? ' class="ok"' : ""}>${art(id)}<b aria-hidden="true">${en}</b></a>`).join("")}</nav>`;
const spn = (id, href, h, p, s, o) => `<a class="spn ${hcl(id)}" href="${href}"><span class="spt"><b>${h}</b><span>${p}</span><small>${s}</small>${o ? barH(o) : ""}</span><span class="spa" aria-hidden="true"><span class="til ${hcl(id)}">${artOf(id)}</span></span><i class="spg" aria-hidden="true">${ic(IC.r, 22)}</i></a>`;
const MIN9 = [["Essay", 30, "O"], ["Verbal", 18, "P"], ["Quant", 21, "B"], ["Verbal", 23, "P"], ["Quant", 26, "B"]];
const mockBar = () => `<ol class="mtl" aria-label="Sections in the full test">${MIN9.map(([t, m, h]) => `<li class="h${h}" style="flex-grow:${m}"><b>${t}</b><small>${m} min</small></li>`).join("")}</ol>`;
const SUB = [["progress", "Progress"], ["plan", "Study plan"], ["mistakes", "Mistakes"], ["marks", "Bookmarks"], ["settings", "Settings"]];
const subNav = v => SUB.some(([k]) => k === v) ? `<nav class="sub" aria-label="My study"><div>${SUB.map(([k, t]) => `<a href="#${k}"${k === v ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</div></nav>` : "";
// ================= breadcrumbs =================
function crumbs(v, id, n) { const L = [], nm = t => TT[t]?.en || EXTRA.find(x => x.id === t)?.en || T[t]?.en;
  if (v === "topics") { L.push(["Topics", "#topics"]); if (TT[id]) L.push([nm(id), "#topics-" + id]); }
  else if (v === "quant" || v === "verbal") { L.push([v === "quant" ? "Quant" : "Verbal", "#" + v]); if (CH[id]) { L.push([nm(id), `#${v}-${id}`]); if (n != null && EN[id][n]) L.push([EN[id][n][0], ""]); } }
  else if (v === "books") { L.push(["Books", "#books"]); const b = BOOKS.find(b => b.id === id); if (b) L.push([b.n, ""]); }
  else if (v === "set" || v === "sheet") { const s = setOf(id); L.push(["Books", "#books"]); if (s) L.push([s.b.n, "#books-" + s.b.id], [s.x[3], ""]); }
  else if (v === "mock") { L.push(["Tests", "#test"], ["Mock test", "#mock"]); if (id) L.push(["Result", ""]); }
  else if (v === "word" || v === "wfreq" || v === "games") { L.push(["Vocabulary", "#words"]); if (v === "games") { L.push(["Games", "#games"]); if (GN[id]) L.push([GN[id][0], ""]); } else L.push([v === "word" ? id : "Most common", ""]); }
  else if (v === "words" || v === "learn" || v === "cards") { L.push(["Vocabulary", "#words"]); const g = GROUPS.find(g => g.id === id); if (g) L.push([gname(g), "#words-" + id]); if (v === "learn" || v === "cards") L.push(["Flashcards", ""]); }
  else if (v === "passage") { L.push(["Verbal", "#verbal"], ["Passage reader", "#passage"]); if (PASS[id]) L.push([PT[id], ""]); }
  else if (v === "test") { L.push(["Tests", "#test"]); if (id) L.push(["Test day plan", ""]); }
  else if (v === "play") L.push([X?.title || "Practice", ""], ["Result", ""]);
  else if (v === "build") L.push(["Practice", "#practice"], ["Build a set", ""]);
  else L.push([{ home: "Home", practice: "Practice", mistakes: "Mistakes", marks: "Bookmarks and notes", progress: "Progress", plan: "Study plan", settings: "Settings", find: "Search" }[v] || "Home", ""]);
  return L; }
// ================= question player =================
const lvName = q => { const o = q.bk && bank().A.get(q.bk + "~" + q.n); return q.bk && BKM[q.bk].q[q.n - 1].d ? BKM[q.bk].q[q.n - 1].d : o?.d || 0; };
function panel() { const L = X.qs.length, left = X.qs.filter((z, j) => !has(X.ans[j], z)).length;
  return `<aside class="ql" aria-label="Question list"><div class="sth"><b>Questions</b><button class="ib" data-a="ql" aria-label="Close question list">${ic(IC.x)}</button></div><div class="pal">${X.qs.map((z, j) => `<button data-a="go" data-v="${j}" class="${X.test ? has(X.ans[j], z) ? "did" : "" : X.done[j] === null ? "" : X.done[j] ? "ok" : "no"} ${X.flag[j] ? "fl" : ""}" ${j === X.i ? "aria-current=true" : ""} aria-label="Question ${j + 1}">${j + 1}</button>`).join("")}</div>
  ${X.test ? `<p class="soft">${left ? `${left} of ${L} unanswered` : "All answered"}</p><button class="pri" data-a="submit">${X.sure ? "Submit now?" : "Submit test"}</button>` : `<div class="sr"><span><b>Instant check</b><small>Result as soon as you tap</small></span>${sw("instant", P.instant, "Instant check")}</div>${X.done.some(d => d !== null) ? `<button data-a="end">Finish and see result</button>` : ""}`}<button class="lnk" data-a="keys">Keyboard shortcuts</button></aside>`; }
function vPlay() {
  if (!X) return `<div class="pg">${empty("No practice running", "Choose a topic and start answering.", "#topics", "Choose a topic")}</div>`;
  if (X.over) { const ok = X.done.filter(Boolean).length, n = X.done.filter(d => d !== null).length, pc = n ? Math.round(100 * ok / n) : 0;
    return `<div class="band"><div class="in result"><span class="ring xl" style="--p:${pc}%"><b>${pc}%</b></span><div><p class="soft">${esc(X.title)}</p><h1>${ok} of ${n} correct</h1><div class="row">${X.again ? `<button class="pri" data-a="again">Next set</button>` : ""}${ok < n ? `<button data-a="redo">Redo the ${n - ok} wrong</button>` : ""}<a class="btn" href="${X.back}">Back</a></div></div>
    <div class="marks">${X.qs.map((q, i) => X.done[i] === null ? "" : `<button data-a="see" data-v="${i}" class="${X.done[i] ? "ok" : "no"}" aria-label="Question ${i + 1}, ${X.done[i] ? "correct" : "wrong"}">${i + 1}</button>`).join("")}</div></div></div>
    ${report()}${cmpHtml()}<div class="desk review">${X.qs.map((q, i) => X.done[i] === null ? "" : `<details id="v${i}" ${X.done[i] ? "" : "open"}><summary><i class="k ${X.done[i] ? "ok" : "no"}">${X.done[i] ? "✓" : "✕"}</i>Question ${i + 1}<span class="soft" lang="en">${kindOf(q)}</span></summary>${sheet(q, i, true)}</details>`).join("")}</div>`; }
  const i = X.i, q = X.qs[i], show = !X.test && X.done[i] !== null, L = X.qs.length, lastP = q.p && X.qs[i + 1]?.p !== q.p, noCalc = q.w || T[q.t]?.v || ["an", "at", "sc", "lg"].includes(q.y), key = qkey(q), mk = key && marks().includes(key), last = i === L - 1;
  const more = show && key && !X.test && simil(key).length ? `<p class="mlt"><button data-a="like">Add 5 more like this</button></p>` : "";
  return `<div class="xbar"><div class="xin"><a class="ib" href="${X.back}" aria-label="Close" title="Close">${ic(IC.x, 22)}</a><div class="xt"><b>${esc(X.title)}</b><span class="soft" lang="en">${kindOf(q) === X.title ? "" : kindOf(q)}</span></div><span id="time" role="timer"></span><button class="cntb" data-a="ql" aria-pressed="${!!P.ql}" aria-label="Question ${i + 1} of ${L}, open question list" title="Question list"><span class="cnt">${i + 1}<small> / ${L}</small></span>${ic(IC.list)}</button>${noCalc ? "" : `<button class="ib" data-a="calc" aria-pressed="${calcOpen}" aria-label="Calculator" title="Calculator">${ic(IC.calc, 22)}</button>`}${key ? `<button class="ib bm" data-a="mark" aria-pressed="${!!mk}" aria-label="${mk ? "Remove bookmark" : "Bookmark"}" title="Bookmark">${ic(IC.marks, 22)}</button>` : ""}<button class="ib dsk" data-a="full" aria-label="Full screen" title="Full screen">${ic(IC.full, 22)}</button></div>
  ${L > 60 ? `<div class="seg one"><i class="now" style="flex:${i + 1}"></i><i style="flex:${L - i - 1}"></i></div>` : `<div class="seg" aria-hidden="true">${X.qs.map((z, j) => `<i class="${j === i ? "now" : ""} ${X.test ? has(X.ans[j], z) ? "did" : "" : X.done[j] === null ? "" : X.done[j] ? "ok" : "no"}"></i>`).join("")}</div>`}</div>
  <div class="desk${P.ql ? " wql" : ""}">${sheet(q, i, show, (show && lastP && !q.bk ? `<div class="exp"><b>Passage-এর বাংলা সারাংশ</b><p>${esc(PASS[q.p].bn)}</p></div>` : "") + more)}${noCalc ? "" : calcHtml()}${P.ql ? panel() : ""}</div>
  <div class="act"><div class="xin"><button class="pv2" data-a="go" data-v="${i - 1}" ${i ? "" : "disabled"} aria-label="Previous question">${ic(IC.l)}<span>Previous</span></button>${X.test ? `<button data-a="flag" aria-pressed="${!!X.flag[i]}">${X.flag[i] ? "Unmark" : "Mark"}</button><span class="res"></span>${last ? `<button class="pri" data-a="submit">${X.sure ? "Submit now?" : "Submit test"}</button>` : `<button class="pri" data-a="go" data-v="${i + 1}">Next</button>`}`
    : show ? `<span class="res ${X.done[i] ? "y" : "n"}">${X.done[i] ? "Correct" : "Not correct"}${N(X.tm?.[i]) >= 2000 && P.clock !== 0 ? `<small>${mmss(X.tm[i])}</small>` : ""}</span><button class="pri" data-a="next">${last ? "See result" : "Next"}</button>` : `<span class="res"></span>${last ? "" : `<button data-a="skip">Skip</button>`}${q.k === "op" ? `<button class="pri" data-a="reveal">${AW.has(q.bk) ? "Compare" : "Show answer"}</button>` : `<button class="pri" data-a="check" ${has(X.ans[i], q) ? "" : "disabled"}>Check</button>`}`}</div></div>`;
}
const simil = k => { const B = bank(), o = B.A.get(k); if (!o) return []; const L = (o.c.length ? B.C[o.c[0]] : B.T[o.t[0]]) || [], have = new Set(X.qs.map(qkey)); return L.filter(x => !have.has(x)); };
// ================= lessons: chapter page, then one concept per page =================
function vChapter(t, n) {
  const id = t.id, cs = CH[id], d = chDone(id), all = chapters(t.v), nx = all[all.indexOf(t) + 1], first = cs.findIndex((_, i) => !d.has(i)), at = first < 0 ? 0 : first, url = i => `${HB(t.v)}-${id}~${i}`, B = bank(), Tn = B.T[id]?.length || 0;
  const ttl = (c, i) => `<span class="bnx">${fmt(c.t)}</span><span class="en${nob(c.t) ? " dup" : ""}" lang="en">${fmt(EN[id][i][0])}</span>`;
  if (n == null || !cs[n]) { const o = Tn ? tally(B.T[id]) : null;
    return bandH(id, t.en, `<p class="ct">${t.bn}</p><p>${d.size} of ${cs.length} lessons read${o ? ` · ${nf(o.d)} of ${nf(o.n)} questions done` : ""}</p>`, `<div class="row"><a class="btn pri" href="${url(at)}">${d.size && first >= 0 ? "Continue lesson" : "Start lesson"}</a>${Tn ? `<button data-a="tp10" data-v="${id}">Practice 10</button><a class="btn" href="#topics-${id}">All questions</a>` : ""}</div>`) + `
    <div class="pg"><div class="cl">${cs.map((c, i) => { const L = B.C[id + "." + i], z = L ? tally(L) : null; return `<a href="${url(i)}" class="${d.has(i) ? "ok" : ""}"><i class="tn" aria-hidden="true">${i + 1}</i><span class="tt">${ttl(c, i)}${labTag(id + "." + i)}</span><span class="csn">${z ? `${z.d ? z.d + " / " : ""}${nf(z.n)} question${z.n === 1 ? "" : "s"}` : ""}</span></a>`; }).join("")}</div>
    ${t.trap ? `<div class="cd rem"><h2>Remember</h2><p class="ct">${fmt(t.trap)}</p></div>` : ""}<div class="row pn">${T[id] && !t.v ? `<button data-a="gen" data-v="${id}">10 generated questions</button>` : ""}${id === "rc" || id === "logic" ? `<a class="btn" href="#passage">Passage reader</a>` : ""}${nx ? `<a class="btn" href="${HB(t.v)}-${nx.id}">Next chapter: ${nx.en}</a>` : ""}</div></div>`; }
  const c = cs[n], i = n; ls.set("gre.last", { h: "#" + `${HB(t.v)}-${id}~${n}`.slice(1), t: t.en, s: `Lesson ${n + 1} of ${cs.length}: ${EN[id][n][0]}` });
  return `<div class="pg lesson">${BCR}<aside>${art(id, "lst")}<nav class="toc" aria-label="Lessons in this chapter"><div class="th"><b id="cn">${d.size} of ${cs.length} read</b><div class="bar"><i id="cb" style="width:${100 * d.size / cs.length}%"></i></div></div><div class="tl2">${cs.map((c, j) => `<a href="${url(j)}" class="${d.has(j) ? "ok" : ""}" id="t${j}" ${j === n ? 'aria-current="page"' : ""}><i class="tn" aria-hidden="true">${j + 1}</i><span class="tt">${ttl(c, j)}</span></a>`).join("")}</div></nav></aside>
  <article><p class="lsn"><a href="${HB(t.v)}-${id}">All lessons</a><span>Lesson ${n + 1} of ${cs.length}</span></p><section id="c${i}" tabindex="-1"><h1>${ttl(c, i)}</h1><p class="en gist" lang="en">${fmt(EN[id][i][1])}</p>${labHtml(id + "." + i) || (t.fig && !i ? FIG[t.fig]() : "") + (CF[id + "." + i] || "")}${id === "logic" && !i ? LMAP() : ""}${block(c, id + "." + i)}</section>
  <div class="row pn">${i ? `<a class="btn" href="${url(i - 1)}">${ic(IC.l)}Previous</a>` : ""}<button class="dn ${d.has(i) ? "ok" : ""}" data-a="read" data-v="${i}" aria-pressed="${d.has(i)}">${d.has(i) ? "Read ✓" : "Mark as read"}</button>${i < cs.length - 1 ? `<button class="pri" data-a="rnext" data-v="${i}">Next lesson${ic(IC.r)}</button>` : `<button class="pri" data-a="rnext" data-v="${i}">Finish chapter</button>`}</div>${conceptBox(id, i)}</article></div>`;
}
// ================= routes =================
const route = () => { const h = decodeURIComponent(location.hash.slice(1)) || "home", m = h.match(/^(.*?)(?:~(\d+))?$/), [v, ...r] = m[1].split("-"); return [v === "today" ? "home" : v, r.join("-"), m[2] == null ? null : +m[2]]; };
const TAB = { mock: "test", word: "words", wfreq: "words", games: "words", build: "practice", learn: "words", cards: "words", sheet: "test", set: "books", passage: "verbal" };
function render() {
  if (X && !X.over) lap(); syncMine();
  const [v, id, n] = route(); clearInterval(tick); resOf.c = {}; tipOff();
  const C = crumbs(v, id, n); BCR = C.length > 1 && v !== "play" ? `<nav class="bc" aria-label="Breadcrumb">${C.slice(0, -1).map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join("")}<span aria-current="page">${esc(C.at(-1)[0])}</span></nav>` : "";
  main.innerHTML = v === "topics" ? vTopics(id, n) : v === "practice" ? vPractice() : v === "build" ? vBuild() : v === "mistakes" ? vMistakes() : v === "marks" ? vMarks() : v === "settings" ? vSettings() : v === "cards" ? vCards() : v === "mock" ? vMock(id) : v === "plan" ? vPlan() : v === "words" ? vWords(id) : v === "word" ? vWord(id) : v === "wfreq" ? vFreq() : v === "games" ? vGames(id) : v === "learn" ? vLearn(id) : v === "quant" ? vQuant(id, n) : v === "verbal" ? vVerbal(id, n) : v === "books" ? vBooks(id) : v === "passage" ? vPassage(id) : v === "find" ? vFind() : v === "test" ? vTest(id, n) : v === "sheet" ? vSheet(id) : v === "set" ? vSet(id) : v === "progress" ? vProgress() : v === "play" ? vPlay() : vHome();
  const tab = TAB[v] || (v === "play" ? (X?.back || "#practice").slice(1).split(/[-~]/)[0] : v);
  document.body.classList.toggle("mk", X?.mock != null && !X.over); document.body.classList.toggle("playing", (v === "mock" && !id && mLeft() === "aw") || (v === "play" && !!X && !X.over) || (v === "sheet" && !!KEYS[id] && !omr(id).over));
  document.querySelectorAll("#side nav a,#tabs a,#nav .mi>a").forEach(a => a.hash === "#" + (TAB[tab] || tab) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); $("#me .mi>a").toggleAttribute("aria-current", SUB.some(([k]) => k === v));
  if (BCR && !main.querySelector(".bc")) { const f = main.querySelector(".band>.in,.pg"); f?.insertAdjacentHTML("afterbegin", BCR); } main.insertAdjacentHTML("afterbegin", subNav(v)); mmShut(); { const b = main.querySelector(".sub"), a = b?.querySelector("[aria-current]"); if (a) b.scrollLeft = a.offsetLeft - (b.clientWidth - a.offsetWidth) / 2; }
  const cr = $("#crumb"); cr.innerHTML = C.map(([t, h], i) => i < C.length - 1 && h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join(`<i aria-hidden="true">›</i>`); document.title = (v === "home" ? "" : C.at(-1)[0] + " · ") + "GRE 330";
  wpOff(); paint(); pvFill(); toTop(); hlW(); if (v === "games" && GM) { gTick(); if (GM.k === "type" && !GM.over && !GM.fb) $("#gi")?.focus({ preventScroll: true }); }
  if (v === "progress") drawSc(); if (v === "play") bookFill(); if (v === "mock" && !id && mLeft() === "aw") { tick = setInterval(mTick, 500); mTick(); }
  if (v === "sheet" && KEYS[id] && !omr(id).over) { omTick(); tick = setInterval(omTick, 1000); }
  if (v === "play" && X && !X.test && !X.over && P.clock !== 0) { upClock(); if (X.done[X.i] === null) tick = setInterval(upClock, 1000); }
  if (v === "play" && X?.test && !X.over) { clock(); if (X && !X.over) tick = setInterval(clock, 1000); }
}
const toTop = () => $("#top").classList.toggle("on", scrollY > 700 && !calcOpen);
const soft = () => { if (!open) cur = null; if (!/^(play|passage|find|sheet|set|topics|settings|quant|verbal|test)$/.test(route()[0]) && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) render(); };
const OP = {};
const srcTitle = () => { const [v, id, n] = route(); if (v === "find") { remember(); return `Search: ${ask.trim()}`; } return v === "topics" ? TT[id].en : v === "mistakes" ? "Mistakes" : v === "marks" ? "Bookmarks" : n != null && EN[id] ? EN[id][n][0] : TT[id]?.en || "Practice"; }, backTo = () => location.hash || "#home";
const say = w => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = "en-US"; u.rate = .85; speechSynthesis.speak(u); } catch {} };
const prac = (t, gen) => start({ title: T[t].en, back: "#quant-" + t, again: ["prac", t], qs: gen ? Array.from({ length: 10 }, () => makeQ(t)) : [...QS.filter(q => q.t === t).sort((a, b) => N(S.qs[a.id]?.t) - N(S.qs[b.id]?.t) || a.d - b.d).slice(0, 7).sort((a, b) => a.d - b.d), ...Array.from({ length: 3 }, () => makeQ(t))] });
const A = {
  flip() { open = true; render(); $("[data-a=grade][data-v='2']")?.focus({ preventScroll: true }); },
  grade(v) { undo = { w: cur, c: S.cards[cur] ? { ...S.cards[cur] } : { n: 0, b: 0, d: 0 } }; setCard(cur, +v); count("w", +v > 0); cur = null; open = false; render(); $("[data-a=flip]")?.focus({ preventScroll: true }); },
  undo() { put("cards", undo.w, undo.c); cur = undo.w; open = true; undo = null; render(); },
  more() { extra += 5; cur = null; render(); }, say,
  learn(v) { cur = null; location.hash = "learn-" + v; },
  quiz(v) { const l = v ? GROUPS.find(g => g.id === v).words : WORDS.filter(o => card(o.w)); const qs = quizOf(l.length >= 5 ? l : GROUPS[0].words, 12); start({ title: "শব্দের quiz", back: v ? "#words-" + v : "#words", again: ["quiz", v], qs }); },
  prac: v => prac(v), gen: v => prac(v, 1),
  again() { const [k, v] = X.again; if (k === "mlv") return A.mlv(v); if (k === "big") return A.big(v); if (k === "smart") return A.smart(); if (k === "bld") return bldRun(v); if (k === "tp10") return go(take10(bank().T[v]), X.title, X.back, { again: X.again }); if (k === "mix") return A.mix(v); if (k === "run") { const L = X.again[3] || X.qs.map(qkey); return go(take10(L), X.title, X.back, { again: X.again }); } if (k === "bnext") { const n = bres(v).indexOf("0"); return n < 0 ? void (location.hash = "set-" + v) : A.bset(v + "~" + (n + 1)); } k === "prac" ? prac(v, 1) : k === "vprac" ? vprac(v) : k === "pq" ? A.pq(v) : A.quiz(v); },
  vprac,
  miss() { const qs = [...shuf(wrongQ()).slice(0, 10), ...quizOf(wrongW(), 10)]; if (qs.length) start({ title: "ভুল প্রশ্ন", back: "#mistakes", qs }); },
  test(v) { const [n, m, title, vb, lv] = TESTS[v]; start({ test: 1, title, back: "#test", qs: lv === 9 ? DIAG[vb].map(id => Q[id]) : vb ? buildVerbal(n, lv) : buildTest(n, lv), secs: m * 60, lt: Date.now(), li: 0, from: Date.now(), end: Date.now() + m * 6e4 }); },
  opt(v) { const q = X.qs[X.i], raw = v; if (X.cut?.[X.i]) X.cut[X.i] = X.cut[X.i].filter(x => x !== v); if (q.k === "tc") { const [b, j] = v.split("-").map(Number), a = q.a.map((_, z) => X.ans[X.i]?.[z] ?? null); a[b] = j; X.ans[X.i] = a; saveX(); if (P.instant && !X.test && q.a.length === 1) return A.check(); render(); $(`[data-a=opt][data-v="${raw}"]`)?.focus({ preventScroll: true }); return; } v = +v;
    if (q.k === "se") { const a = X.ans[X.i] || []; X.ans[X.i] = a.includes(v) ? a.filter(x => x !== v) : [...a, v].slice(-2); } else if (q.k === "ms") { const a = X.ans[X.i] || []; X.ans[X.i] = a.includes(v) ? a.filter(x => x !== v) : [...a, v]; } else X.ans[X.i] = v; saveX(); if (q.w || q.k === "op") return check(); if (P.instant && !X.test && (q.k === "mc" || q.k === "qc")) return A.check(); render(); $(`[data-a=opt][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  cut(v) { X.cut ??= {}; const c = X.cut[X.i] || [], on = c.includes(v); X.cut[X.i] = on ? c.filter(x => x !== v) : [...c, v]; if (!on) { const q = X.qs[X.i], a = X.ans[X.i]; if (q.k === "tc") { if (`0-${a?.[0]}` === v) X.ans[X.i] = null; } else if (Array.isArray(a)) X.ans[X.i] = a.filter(x => x !== +v); else if (a === +v) X.ans[X.i] = null; } saveX(); render(); $(`[data-a=cut][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  see(v) { const d = $("#v" + v); d.open = true; d.scrollIntoView(); },
  check() { const top = () => $(".s-r")?.getBoundingClientRect().top, a = innerWidth <= 820 && !$(".sel") ? top() : null; check(); if (a != null && $(".s-r")) scrollBy(0, top() - a); }, next() { if (X.i < X.qs.length - 1) { X.i++; saveX(); render(); scrollTo(0, 0); } else finish(); },
  omgo() { const id = route()[1], o = omr(id); o.from = Date.now(); setOmr(id, o); render(); },
  reveal() { const d = $(".opk"); if (d) { d.open = true; paintPdf(); d.scrollIntoView({ block: "nearest" }); $(".opk [data-a=opt]").focus({ preventScroll: true }); } },
  zoom() { const g = $(".bgr"), on = g.classList.toggle("z"), b = $(".zm"); b.setAttribute("aria-pressed", on); b.textContent = on ? "ছোট করুন" : "বড় করে দেখুন"; paint(); },
  bset(v) { const [id, n0] = v.split("~"), n = +n0, Q5 = BKM[id].q; let e = Math.min(Q5.length, n + 19); while (e < Q5.length && Q5[e].g != null && Q5[e].g === Q5[e - 1].g) e++; bookStart(id, Array.from({ length: e - n + 1 }, (_, i) => n + i), { again: ["bnext", id] }); },
  blv(v) { const [id, d] = v.split("~"); bookStart(id, BKM[id].q.flatMap((q, i) => q.d === +d ? [i + 1] : [])); },
  mlv(v) { const [k, d] = v.split("~"), L = mgPool(k === "v", +d), z = c => c === "0" ? 0 : c === "2" ? 1 : 2, P = shuf(L).sort((a, b) => z(a.r) - z(b.r)).slice(0, 10).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : a.n - b.n); if (P.length) start({ title: `Magoosh, ${DN[d]}`, back: "#books-magoosh", again: ["mlv", v], qs: P.map(o => stub(o.id, o.n)) }); },
  big(v) { const [y, d] = v.split("~"), z = c => c === "0" ? 0 : c === "2" ? 1 : 2; let P = shuf(bigPool(y, +d)).sort((a, b) => z(a.r) - z(b.r)); if (P[0]?.g != null) { const k = []; for (const o of P) { const g = o.id + "g" + o.g; if (!k.includes(g)) k.push(g); if (k.length > 4) break; } P = k.flatMap(g => P.filter(o => o.id + "g" + o.g === g).sort((a, b) => a.n - b.n)); }
    P = P.slice(0, 10); if (P.length) start({ title: BY[y], back: "#books-big", again: ["big", v], qs: P.map(o => stub(o.id, o.n)) }); },
  bbad(id) { bookStart(id, [...bres(id)].flatMap((c, i) => c === "2" ? [i + 1] : []).slice(0, 30)); },
  btest(id) { const m = (KEYS[id] || SEC[id] || TM[id]).m; bookStart(id, BKM[id].q.map((_, i) => i + 1), { test: 1, secs: m * 60, lt: Date.now(), li: 0, from: Date.now(), end: Date.now() + m * 6e4 }); },
  bub(v) { const [i, val] = v.split("~"), id = route()[1], z = KQ[id][i], o = omr(id); let a = o.a[i] || "";
    if (z.t === "c") { const c = +val[0], w = [...z.k].map((_, j) => a[j] || " "); w[c] = w[c] === val[1] ? " " : val[1]; a = w.join("").trim() ? w.join("") : ""; }
    else if (z.t === "m" || z.t === "s") { a = a.includes(val) ? a.replace(val, "") : z.t === "s" && a.length > 1 ? a : [...a + val].sort().join(""); }
    else a = a === val ? "" : val;
    omPut(i, a); omDraw(i); },
  omend() { const id = route()[1], o = omr(id), Z = KQ[id]; if (!omr.sure && Z.some((z, i) => !omHas(z, o.a[i]))) { omr.sure = 1; const y = scrollY; render(); scrollTo(0, y); $("[data-a=omend]").focus({ preventScroll: true }); return; }
    omr.sure = 0; o.used = omEl(o); o.over = 1; setOmr(id, o); const bad = Z.map((z, i) => omOk(z, o.a[i]) ? 0 : i + 1).filter(Boolean), ok = 20 - bad.length;
    put("books", id, { ...rec(id), done: 20, ok, wrong: bad.join(", ") }); put("tests", String(Date.now()), { n: 20, ok, name: "5 lb. " + ALLSETS.find(s => s.id === id).x[3], used: o.used, d: dstr() }); render(); scrollTo(0, 0); },
  omre() { const id = route()[1]; setOmr(id, { a: {} }); render(); scrollTo(0, 0); },
  go(v) { X.i = +v; lap(); X.sure = 0; saveX(); render(); scrollTo(0, 0); }, flag() { X.flag[X.i] = !X.flag[X.i]; saveX(); render(); },
  submit() { if (X.sure || X.ans.every((a, j) => has(a, X.qs[j]))) finish(); else { X.sure = 1; render(); $("[data-a=submit]").focus(); } },
  nav() { if (wideNav()) ui("rail", !P.rail); else navOpen(!document.body.classList.contains("nav")); },
  theme() { ui("theme", isDark() ? "light" : "dark"); if (route()[0] === "settings") render(); },
  set(v) { const [k, x] = v.split("~"); if (k === "lang") { lang = x; ls.set("gre.lang", x); } else ui(k, k === "theme" || k === "nav" ? x : +x); const y = scrollY; render(); scrollTo(0, y); $(`[data-a=set][data-v^="${k}~"]${k === "instant" ? "" : `[data-v="${v}"]`}`)?.focus({ preventScroll: true }); },
  top() { scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); },
  fil(v) { const [k, x] = v.split("~"); if (k === "x") Object.assign(FL, { b: "", d: "", s: "" }); else FL[k] = x; ls.set("gre.fl", FL); const y = scrollY; delete OP[route()[1]]; render(); scrollTo(0, y); $(`[data-a=fil][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  cbk(v) { conceptBox.b = v; const [, id, n] = route(); $("#qb").outerHTML = conceptBox(id, n); $(`[data-a=cbk][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  qo(k, b) { const src = b.dataset.src || b.closest("[data-src]")?.dataset.src, L = SRC[src] || [k]; let i = L.indexOf(k), a = Math.max(0, i - 40); const W = L.slice(a, a + 100); if (tip.hold) { tip.hold = 0; return; } go(W, srcTitle(), backTo(), { i: i - a }); },
  run(v) { const [s, m] = v.split("~"), L = SRC[s] || [], ks = m === "all" ? (p => { const i = p.findIndex(k => resOf(bank().A.get(k)) === "0"), a = Math.max(0, i); return p.slice(a, a + 100); })(L) : take10(L); go(ks, srcTitle(), backTo(), m === "timed" ? { timed: 1 } : { again: ["run", v, backTo(), ks.length < L.length ? L : null] }); },
  tp10(t) { go(take10(bank().T[t]), TT[t].en, backTo(), { again: ["tp10", t] }); },
  mix(v) { const [k, m] = v.split("~"), B = bank(); let L; if (k === "q") L = shuf(BTQ.filter(t => t !== "qc")).slice(0, 7).flatMap(t => take10(B.T[t], t === "data" ? 1 : 2)); else L = [...take10(B.T.tc, 2), ...take10(B.T.tcm, 2), ...take10(B.T.se, 3), ...take10(B.T.rc, 3)]; L = [...new Set(L)]; const c = L[10] && bank().A.get(L[9]).g != null && bank().A.get(L[10]).g === bank().A.get(L[9]).g ? 12 : 10; go(L.slice(0, c), k === "q" ? "Quant mix" : "Verbal mix", "#practice", m === "timed" ? { timed: 1 } : { again: ["mix", v] }); },
  wquiz() { const l = wrongW(); start({ title: "Word mistakes", back: "#mistakes", qs: quizOf(l, 12) }); },
  mark() { const k = qkey(X.qs[X.i]), L = marks(), on = !L.includes(k); put("meta", "marks", { L: on ? [k, ...L] : L.filter(x => x !== k) }); const b = $("[data-a=mark]"); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "Remove bookmark" : "Bookmark"); toast(on ? "Bookmarked" : "Bookmark removed"); },
  unmark(k) { const L = marks(); put("meta", "marks", { L: L.filter(x => x !== k) }); const y = scrollY; render(); scrollTo(0, y); toast("Bookmark removed", "Undo", () => { put("meta", "marks", { L }); render(); scrollTo(0, y); }); },
  like() { const add = take10(simil(qkey(X.qs[X.i])), 5).map(qOf).filter(Boolean), at = X.i + 1, n = add.length, mv = o => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [+k >= at ? +k + n : k, v])); X.qs.splice(at, 0, ...add); X.ans.splice(at, 0, ...add.map(() => null)); X.done.splice(at, 0, ...add.map(() => null)); X.tm?.splice(at, 0, ...add.map(() => 0)); X.flag = mv(X.flag); X.cut = mv(X.cut); saveX(); toast(`${n} similar questions added next`); A.next(); },
  skip() { X.i++; saveX(); render(); scrollTo(0, 0); }, end() { finish(); },
  redo() { const qs = X.qs.filter((q, i) => X.done[i] === false); start({ title: X.title, back: X.back, qs }); },
  ql() { ui("ql", !P.ql); render(); }, full() { document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.().catch(() => {}); },
  keys() { $("#keys").showModal(); }, kx() { $("#keys").close(); },
  rnext(v) { const id = route()[1], i = +v; if (!chDone(id).has(i)) A.read(v); const h = route()[0]; location.hash = i < CH[id].length - 1 ? `${h}-${id}~${i + 1}` : `${h}-${id}`; },
  why(v, b) { const [k, r] = v.split("^"), on = lg(k).r === r ? "" : r; putLog(k, { r: on }); const e = b.closest(".why"); e.outerHTML = whyBox(k); $(`[data-a=why][data-v="${CSS.escape(k)}^${r}"]`)?.focus({ preventScroll: true }); },
  nedit(k, b) { const e = b.closest("[data-nb]"); e.innerHTML = noteBox(k, 1); e.querySelector("textarea").focus({ preventScroll: true }); },
  ndone(k, b) { const e = b.closest("[data-nb]"), v = e.querySelector("textarea").value.trim(); if (v !== (lg(k).x || "")) putLog(k, { x: v, xt: Date.now() }); e.innerHTML = noteBox(k); e.querySelector("button").focus({ preventScroll: true }); },
  bld(v, b) { const [f, x] = v.split("^"); if (Array.isArray(BD[f])) BD[f] = BD[f].includes(x) ? BD[f].filter(y => y !== x) : [...BD[f], x]; else BD[f] = f === "n" || f === "pace" ? +x : x; if (f === "sec") { BD.t = []; BD.k = []; } ls.set("gre.bld", BD); const y = scrollY; render(); scrollTo(0, y); $(`[data-a=bld][data-v="${CSS.escape(v)}"]`)?.focus({ preventScroll: true }); },
  bldx() { for (const k in BD) delete BD[k]; Object.assign(BD, JSON.parse(JSON.stringify(BD0))); ls.set("gre.bld", null); render(); },
  bgo() { bldRun({ ...BD }); }, bset2(i) { const f = sets()[i]; if (f) bldRun(f); },
  bsave() { const d = dlg(`<h2>Save this set</h2><p class="soft">${esc(bldInfo(BD))}</p><label>Name<input id="bnm" maxlength="60" value="${esc(bldName(BD))}"></label><div class="row dr"><button data-a="dx">Cancel</button><button class="pri" data-a="bsok">Save</button></div>`); $("#bnm").select(); },
  bsok() { const nm = $("#bnm").value.trim() || bldName(BD); $("#dlg").close(); put("meta", "sets", { L: [{ ...BD, nm }, ...sets().filter(f => f.nm !== nm)].slice(0, 30) }); toast("Set saved on the Practice page"); },
  bdel(i) { const L = sets(), y = scrollY; put("meta", "sets", { L: L.filter((_, j) => j !== +i) }); render(); scrollTo(0, y); toast("Set deleted", "Undo", () => { put("meta", "sets", { L }); render(); scrollTo(0, y); }); },
  smart() { const { L } = smart(); go(L, "Recommended for you", "#practice", { again: ["smart"] }); },
  mtab(v) { MT.tab = v; render(); $(`[data-a=mtab][data-v="${v}"]`).focus({ preventScroll: true }); }, mrs(v) { MT.r = v; const y = scrollY; render(); scrollTo(0, y); $(`[data-a=mrs][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  mkt(v) { mkTab = v; render(); $(`[data-a=mkt][data-v="${v}"]`).focus({ preventScroll: true }); },
  wpx() { wpOff(); }, wtap(w, b) { wpShow(w, b.getBoundingClientRect(), w, "", b); },
  wlearn(w, b) { const inP = b.closest("#wp"), x = inP ? wpS : ""; put("cards", w, { b: 1, d: Date.now(), f: dstr(), n: 1, l: 0, ...(x ? { x } : {}) }); syncMine(); document.querySelectorAll(`[data-a=wlearn][data-v="${w}"]`).forEach(e => { e.outerHTML = wBadge(w); }); if (route()[0] !== "play") toast(`“${w}” added to your flashcards`, "Undo", () => { put("cards", w, { n: 0, b: 0, d: 0 }); syncMine(); if (route()[0] !== "play") render(); }); },
  wdrop(w) { const c = S.cards[w]; put("cards", w, { n: 0, b: 0, d: 0 }); syncMine(); render(); toast("Removed from my words", "Undo", () => { put("cards", w, { ...c }); syncMine(); render(); }); },
  wmore() { wqN += 30; const y = scrollY; render(); scrollTo(0, y); }, wfm() { wfN += 30; const y = scrollY; render(); scrollTo(0, y); }, wfa(v) { wfA = !!v; wfN = 30; render(); $(`[data-a=wfa][data-v="${v}"]`).focus({ preventScroll: true }); },
  wnext() { const L = wfL().slice(0, 10).map(x => x[0]); for (const w of L) put("cards", w, { b: 1, d: Date.now(), f: dstr(), n: 1, l: 0 }); syncMine(); render(); toast(`${L.length} words added to your flashcards`, "Undo", () => { for (const w of L) put("cards", w, { n: 0, b: 0, d: 0 }); syncMine(); render(); }); },
  rev() { P.rev = P.rev ? 0 : 1; ls.set("gre.ui", P); open = false; render(); $("[data-a=rev]").focus({ preventScroll: true }); },
  gsrc(v) { P.gs = v; ls.set("gre.ui", P); render(); $(`[data-a=gsrc][data-v="${v}"]`).focus({ preventScroll: true }); }, gagain() { const k = GM.k; GM = null; gNew(k); if (k === "speed") { GM.end = Date.now() + 6e4; GM.t0 = Date.now(); } gDraw(); if (k === "type") say(GM.L[0].w); }, ggo() { GM.end = Date.now() + 6e4; GM.t0 = Date.now(); gDraw(); },
  gtap(v, b) { const g = GM, i = +v, x = g.T[i]; if (g.sel == null || g.sel === i || (g.k === "match" && g.T[g.sel].s === x.s)) { g.sel = g.sel === i ? null : i; document.querySelectorAll(".gx").forEach(e => e.setAttribute("aria-pressed", g.sel === +e.dataset.v)); return; } const y = g.T[g.sel], e2 = $(`.gx[data-v="${g.sel}"]`); g.sel = null; [b, e2].forEach(e => e.setAttribute("aria-pressed", false)); if (x.k === y.k) { x.done = y.done = 1; g.ok++; [b, e2].forEach(e => { e.disabled = true; }); if (g.k === "match") count("w", true); if (g.T.every(t => t.done)) gEnd(); else $(".gx:enabled")?.focus({ preventScroll: true }); } else { if (g.k === "match") gMiss(x.s ? y.k : x.k); else { g.bad.add(x.t); g.bad.add(y.t); } [b, e2].forEach(e => { e.classList.add("no"); setTimeout(() => e.classList.remove("no"), 450); }); } },
  gpick(v, b) { const g = GM, ok = g.op[+v] === g.o; if (g.wait) return; if (ok) { g.ok++; count("w", true); gAsk(); gDraw(); } else { gMiss(g.o.w); g.wait = 1; b.classList.add("no"); $(`.gx[data-v="${g.op.indexOf(g.o)}"]`).classList.add("yes"); setTimeout(() => { if (GM !== g || g.over) return; g.wait = 0; gAsk(); gDraw(); }, 900); } },
  ghint() { GM.h = Math.min((GM.h || 0) + 1, GM.L[GM.i].w.length - 1); const v = $("#gi").value; gDraw(); $("#gi").value = v; }, gnext() { const g = GM; g.fb = null; g.h = 0; if (++g.i > 9) return gEnd(); gDraw(); say(g.L[g.i].w); },
  mnew(v) { if (X?.test && !X.over) { X = null; saveX(); } mockNew(v); render(); scrollTo(0, 0); $("[data-a=mgo]")?.focus({ preventScroll: true }); }, mgo() { mockGo(); },
  mquit() { const s = mLeft(); dlg(`<h2>End this mock test?</h2><p>You will not get a score. ${MK.i ? "Answers from the sections you finished stay in your progress." : ""}</p><div class="row dr"><button data-a="dx">Keep going</button><button class="pri" data-a="mqok">End test</button></div>`); },
  mqok() { $("#dlg").close(); if (X?.mock != null) { X = null; saveX(); } MK = null; saveM(); render(); scrollTo(0, 0); },
  mawx() { const w = wc($("#maw").value); dlg(`<h2>Submit your essay?</h2><p>${w} word${w === 1 ? "" : "s"} so far. You cannot come back to it in this test.</p><div class="row dr"><button data-a="dx">Keep writing</button><button class="pri" data-a="mawok">Submit</button></div>`); },
  mawok() { $("#dlg").close(); mockAw(); },
  maws(v) { const [id, n] = v.split("~"), t = S.tests[id]; if (!t) return; put("tests", id, { ...t, mk: { ...t.mk, aw: { ...t.mk.aw, s: t.mk.aw.s === +n ? 0 : +n } } }); const y = scrollY; render(); scrollTo(0, y); $(`[data-a=maws][data-v="${v}"]`).focus({ preventScroll: true }); },
  mrev(v) { const [id, i] = v.split("~"), x = S.tests[id].mk.S[+i], z = x.ks.map(k => qOf(k)); X = { title: `${S.tests[id].name}: ${secN(x)}`, back: "#mock-" + id, qs: z, ans: x.ans, done: [...x.r].map(c => c === "1"), tm: (x.tm || []).map(t => t * 1000), flag: {}, cut: {}, i: 0, over: true, rev: 1 }; saveX(); location.hash = "play"; },
  phr(v) { put("meta", "settings", { ...cfg(), hr: +v }); reP(`[data-a=phr][data-v="${v}"]`); }, poff(v) { const s = new Set(setP().off); s.has(+v) ? s.delete(+v) : s.size < 5 ? s.add(+v) : toast("Keep at least 2 study days"); put("meta", "settings", { ...cfg(), off: [...s].sort() }); reP(`[data-a=poff][data-v="${v}"]`); },
  pin(v) { put("meta", "settings", { ...cfg(), exam: addD(dstr(), +v) }); render(); scrollTo(0, 0); }, scv(v) { SV = v; reP(`[data-a=scv][data-v="${v}"]`); },
  stp(v, b) { stepUp(b); }, stall(v, b) { stepUp(b, 1); },
  tqp(v, b) { const e = b.closest(".tq"), ok = v === "0"; b.classList.add(ok ? "y" : "n"); b.disabled = true; if (ok) e.querySelectorAll(".tqo button").forEach(x => { x.disabled = true; }); tryEnd(e, ok); },
  tqs(v, b) { tryOpen(b.closest(".tq")); },
  lrs(v, b) { const e = b.closest(".lab"); labNew(e.dataset.lab); labDraw(e); labGoal(e); },
  lgn(v, b) { const e = b.closest(".lab"), id = e.dataset.lab, g = LBS[id].g + 1; labNew(id); LBS[id].g = g % LAB[id].g.length; labDraw(e); labGoal(e); },
  lgs(v, b) { const e = b.closest(".lab"), o = LBS[e.dataset.lab], L = LAB[e.dataset.lab]; clearTimeout(lbT); o.s = JSON.parse(JSON.stringify({ ...L.s, ...L.g[o.g][2] })); o.st = "shown"; labDraw(e); labGoal(e); e.querySelector(".lgo button").focus({ preventScroll: true }); },
  hlm() { hlM = !hlM; document.querySelectorAll(".sheet .pass[data-k]").forEach(e => { e.classList.toggle("hlon", hlM); const h = e.previousElementSibling; h?.querySelector("[data-a=hlm]")?.setAttribute("aria-pressed", hlM); const t = h?.querySelector(".hlt"); if (t) t.hidden = !hlM; }); wpOff(); },
  hlx(v, b) { hlSave(b.closest(".hlb").nextElementSibling.dataset.k, []); },
  exn(v, b) { const e = b.parentElement.previousElementSibling, k = +e.dataset.s + 1; exSet(e, k); const c = e.children[k - 1]; c.tabIndex = -1; c.focus({ preventScroll: true }); }, exa(v, b) { exSet(b.parentElement.previousElementSibling, 1e3); }, exs(v, b) { P.stepx = 1; ls.set("gre.ui", P); exSet(b.parentElement.previousElementSibling, 1); },
  async g3x(v, b) { if (!b.dataset.y) { b.dataset.y = 1; b.textContent = "Tap again to remove"; return; } await WEB.drop().catch(() => {}); location.reload(); },
  mm(v, b) { const x = b.closest(".mi"); x === openMi() ? mmShut() : mmOpen(x); }, wflip(v, b) { b.classList.toggle("fl9"); b.setAttribute("aria-pressed", b.classList.contains("fl9")); },
  backup() { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([packAll()], { type: "application/json" })); a.download = `GRE-330-backup-${dstr()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3); bkDone(); bkPage(); toast("Backup saved to your downloads"); },
  async share() { try { await navigator.share({ files: [bkFile()], title: "GRE 330 backup" }); bkDone(); bkPage(); } catch (e) { if (e?.name !== "AbortError") A.backup(); } },
  async code() { const c = await toCode(); let ok = false; try { await navigator.clipboard.writeText(c); ok = true; } catch {} if (ok) { bkDone(); bkPage(); return toast("Code copied. Paste it on your other device."); } dlg(`<h2>Copy this code</h2><p class="soft">Select all of it and copy.</p><textarea id="cd" rows="6" readonly>${c}</textarea><div class="row dr"><button class="pri" data-a="dx">Done</button></div>`); $("#cd").select(); },
  pcode() { dlg(`<h2>Paste your code</h2><p class="soft">It starts with GRE330:</p><textarea id="cd" rows="6" spellcheck="false" aria-label="Backup code"></textarea><div class="row dr"><button data-a="dx">Cancel</button><button class="pri" data-a="pgo">Continue</button></div>`); $("#cd").focus(); },
  pgo() { const v = $("#cd").value; $("#dlg").close(); restore(v || " "); }, rgo() { restoreGo(); }, dx() { $("#dlg").close(); },
  bklater() { ls.set("gre.bkz", Date.now()); render(); },
  ask(v) { ask = v; FQ.n = 20; FQ.tab = "all"; const e = $("#ask"); e.value = v; showHits(); if (!v) e.focus(); else remember(); },
  norec() { ls.set("gre.recent", null); showHits(); },
  ftab(v) { FQ.tab = v; FQ.n = 20; const y = $(".fbox").getBoundingClientRect().top; showHits(); if (y < 0) scrollTo(0, 0); $(`[data-a=ftab][data-v="${v}"]`)?.focus({ preventScroll: true }); remember(); },
  fq(v) { const [k, x] = v.split("~"); if (k === "x") Object.assign(FQ, { b: "", t: "", s: "" }); else FQ[k] = x; FQ.n = 20; showHits(); $(`[data-a=fq][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  fmore() { const n = FQ.n; FQ.n += 30; showHits(); document.querySelectorAll(".frs .fr")[n]?.focus({ preventScroll: true }); },
  fexp() { FQ.x = true; FQ.tab = "q"; showHits(); },
  read(v) { const id = route()[1], d = chDone(id), i = +v, on = !d.has(i); on ? d.add(i) : d.delete(i); put("books", "c-" + id, { k: [...d].sort((a, b) => a - b) }); if (on) count("l", 0); const b = $("[data-a=read]"); b.classList.toggle("ok", on); b.setAttribute("aria-pressed", on); b.textContent = on ? "Read ✓" : "Mark as read"; $("#t" + v).classList.toggle("ok", on); $("#cn").textContent = `${d.size} of ${CH[id].length} read`; $("#cb").style.width = 100 * d.size / CH[id].length + "%"; },
  tr(v) { const p = $("#s" + v), b = $(`[data-a=tr][data-v="${v}"]`); p.hidden = !p.hidden; b.setAttribute("aria-expanded", !p.hidden); },
  trall() { const ps = [...document.querySelectorAll(".sen p")], show = ps.some(p => p.hidden); ps.forEach(p => { p.hidden = !show; }); document.querySelectorAll("[data-a=tr]").forEach(b => b.setAttribute("aria-expanded", show)); $("[data-a=trall]").textContent = show ? "বাংলা লুকান" : "সব বাংলা দেখুন"; paint(); },
  pq(v) { start({ title: PT[v], back: "#passage-" + v, again: ["pq", v], qs: VQ.filter(q => q.p === v) }); },
  calc() { calcOpen = !calcOpen; render(); },
  ck(v) { if (calcV === "Error") calcV = ""; calcV = v === "C" ? "" : v === "=" ? calc(calcV) : calcV + v; $("#co").textContent = calcV || "0"; },
};
document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b && !b.disabled) A[b.dataset.a](b.dataset.v, b); else if (e.target.id === "scrim") navOpen(false); if (e.target.closest("#side a")) navOpen(false); if (e.target.closest("#srch")) setTimeout(() => $("#ask")?.focus(), 80); });
document.addEventListener("input", e => {
  if (e.target.id === "pdfin") return;
  if (e.target.id === "ess") { const m = essays(); m[e.target.dataset.e] = e.target.value; ls.set("gre.essay", m); const w = $("#wc"); if (w) w.textContent = wc(e.target.value) + " শব্দ"; const q = X?.qs[X.i], b = $(".wrb"); if (b && BC.has(q?.id)) { b.innerHTML = wrOut(BC.get(q.id), e.target.value); paint(); } return; }
  if (e.target.dataset.om) { omPut(e.target.dataset.om, e.target.value.trim()); const id = route()[1], l = KQ[id].filter((z, i) => !omHas(z, omr(id).a[i])).length; $("#oml").textContent = l ? `${l}টা উত্তর বাকি` : "সব উত্তর দেওয়া হয়েছে"; if ($("[data-a=omgo]")) { const b = $("[data-a=omgo]"); b.dataset.a = "omend"; b.textContent = "জমা দিন"; clearInterval(tick); tick = setInterval(omTick, 1000); } paint(); }
  if (e.target.id === "maw") { const x = MK?.L[MK.i]; if (x) { x.txt = e.target.value; clearTimeout(noteT); noteT = setTimeout(saveM, 250); } return; }
  if (e.target.dataset.note) { const k = e.target.dataset.note, v = e.target.value; clearTimeout(noteT); noteT = setTimeout(() => putLog(k, { x: v.trim(), xt: Date.now() }), 500); return; }
  if (e.target.id === "ask") { askNow(e.target.value); }
  if (e.target.id === "find") { find = e.target.value; $("#list").innerHTML = list(); paint(); }
  if (e.target.id === "ne") { X.ans[X.i] = e.target.value; saveX(); const c = $("[data-a=check]"); if (c) c.disabled = isNaN(parseNum(e.target.value)); }
});
document.addEventListener("change", e => {
  if (e.target.id === "pdfin") return pdfPick(e.target.files[0], e.target.dataset.bk);
  if (e.target.dataset.b) return saveSet(e.target);
  if (e.target.id === "restore") return restore(e.target.files[0]);
  if (e.target.id === "ft") { FQ.t = e.target.value; FQ.n = 20; showHits(); $("#ft").focus({ preventScroll: true }); return; }
  if (e.target.id === "fx") { FQ.x = e.target.checked; FQ.n = 20; showHits(); $("#fx").focus({ preventScroll: true }); return; }
  if (e.target.id === "gq") { const n = Math.min(200, Math.max(5, Math.round(+e.target.value) || 20)); e.target.value = n; put("meta", "settings", { ...cfg(), gq: n }); }
  if (e.target.id === "exam") put("meta", "settings", { ...cfg(), exam: e.target.value }), route()[0] === "plan" && isD(e.target.value) && render();
  if (e.target.id === "per") { const n = Math.min(60, Math.max(5, Math.round(+e.target.value) || 15)); e.target.value = n; put("meta", "settings", { ...cfg(), per: n }); }
});
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "Escape") { if (document.body.classList.contains("nav")) { navOpen(false); $("#menu").focus(); } else if (P.ql && innerWidth <= 1020) A.ql(); return; }
  if ($("#keys").open || $("#dlg")?.open) return;
  if (route()[0] === "find" && (e.key === "ArrowDown" || e.key === "ArrowUp")) { const L = [...document.querySelectorAll("#hits .fr,#hits .fcs a")], i = L.indexOf(document.activeElement), d = e.key === "ArrowDown" ? 1 : -1; if ((e.target.id === "ask" || i >= 0) && L.length) { e.preventDefault(); if (i + d < 0) $("#ask").focus(); else L[Math.min(L.length - 1, i + d)].focus(); return; } }
  if (e.target.id === "ask" && e.key === "Enter") { clearTimeout(askT); showHits(); remember(); e.target.blur(); return; }
  if (e.target.id === "ne" && e.key === "Enter") { if (!X.test && !isNaN(parseNum(e.target.value))) check(); return; }
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === "?") return A.keys();
  if (e.key === "/") { e.preventDefault(); location.hash = "find"; setTimeout(() => $("#ask")?.focus(), 60); return; }
  if (e.target.matches("[role=button]") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.click(); return; }
  if (route()[0] === "play" && X && !X.over) { const q = X.qs[X.i], K = e.key.toLowerCase(), n = K.length === 1 ? "abcdefgh".indexOf(K) : -1, m = n >= 0 ? n : "123456789".indexOf(K);
    const own = e.target.closest("button,a,summary"), picked = own?.matches("[data-a=opt][aria-pressed=true]");
    if (m >= 0 && K.length === 1) { const os = document.querySelectorAll(".sheet .op>[data-a=opt]:enabled"); os[m]?.click(); }
    else if (e.key === "Enter" && (!own || picked)) { const b = $("[data-a=next],[data-a=check]:enabled,[data-a=reveal]") || (X.test && $(".act .pri")); if (b) { e.preventDefault(); b.click(); } }
    else if (e.key === "ArrowRight") $("[data-a=next],[data-a=skip],.act .pri[data-a=go]")?.click();
    else if (e.key === "ArrowLeft") $(".pv2:enabled")?.click();
    else if (K === "m") (X.test ? $("[data-a=flag]") : $("[data-a=mark]"))?.click(); else if (K === "l") A.ql(); else if (K === "k") $("[data-a=calc]")?.click();
    return; }
  const f = $("[data-a=flip]");
  if (f && e.key === " " && e.target !== f) { e.preventDefault(); A.flip(); }
  else if ($("[data-a=grade]") && "123".includes(e.key)) A.grade(+e.key - 1);
});
// Back brings you to the same place on the page; a new link opens at the top
const POS = ls.get("gre.pos", null) && {} || {}; let hk = 0, hc = 0; const mark0 = () => { try { const k = history.state?.k; if (k) { hk = k; hc = Math.max(hc, k); return true; } hk = ++hc; history.replaceState({ k: hk }, ""); } catch {} return false; };
try { history.scrollRestoration = "manual"; } catch {}
let still = 0; addEventListener("scroll", () => { if (!still) POS[hk] = scrollY; toTop(); if (tip.b) tipOff(); }, { passive: true });
addEventListener("hashchange", () => { still = 1; navOpen(false); const back = mark0(), y = POS[hk]; if (route()[0] !== "play" && document.fullscreenElement) document.exitFullscreen(); render(); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) main.animate([{ opacity: .35 }, { opacity: 1 }], 170); const [v, , n] = route(), e = v === "topics" && n != null && $("#q" + n); if (back && y != null) scrollTo(0, y); else if (e) e.scrollIntoView(); else scrollTo(0, 0); requestAnimationFrame(() => { still = 0; if (back && y != null && Math.abs(scrollY - y) > 4) scrollTo(0, y); }); });
matchMedia("(prefers-color-scheme:dark)").addEventListener("change", () => ui());
document.addEventListener("click", e => { if (e.target.id === "keys") e.target.close(); });
if ("speechSynthesis" in window) { const v = () => document.body.classList.toggle("tts", speechSynthesis.getVoices().length > 0); v(); speechSynthesis.addEventListener?.("voiceschanged", v); }
if (X) X.lt = 0;
shell(); mark0(); render(); connect();
}
