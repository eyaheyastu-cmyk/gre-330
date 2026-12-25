// ---------- নিজের PDF থেকে বইয়ের প্রশ্ন ----------
// BKM শুধু বলে কোন প্রশ্ন বইয়ের কোন পাতার কোন জায়গায়; লেখা আসে আপনার নিজের PDF থেকে
const PDFS = {}, PG = new Map(), bkOf = id => id.split("-")[0];
// প্রতি বইয়ের পাতার মাপ: z = মূল লেখার সবচেয়ে ছোট মাপ, em = ছবির মাপ, ln = passage-এর লাইন নম্বর
const BKI = {
  "5lb": { n: "Manhattan 5 lb.", pages: 1197, at: 292, re: /Quantity A/, H: 792, z: 10.8, em: 12.7, ln: i => i.x < 34 && /^\d{1,2}\s*$/.test(i.s) },
  og: { n: "ETS Official Guide, 3rd edition", pages: 670, at: 401, re: /Quantity A/, H: 841.89, z: 10, em: 12, ln: i => i.x < 57 && i.i && i.z < 11.5 && /^(line\s*)?\d{0,2}\s*$/.test(i.s) },
  quant: { n: "ETS Quantitative Reasoning", pages: 353, at: 65, re: /Quantity A/, H: 783.4, z: 9.5, em: 11, ln: () => false },
  kaplan: { n: "Kaplan GRE Verbal Workbook", pages: 857, at: 214, re: /Verbal Reasoning Practice Set 1/, H: 792, z: 10.5, em: 12.7, ln: () => false, fix: s => s.replace(/\0{3}/g, "BCE").replace(/\0|ȇ/g, "ft").replace(/ʄʅʇ|ӄӅӇ/g, "BCE") },
  big: { n: "GRE Big Book", pages: 1089, at: 31, re: /TEST\s*1/, H: 792, z: 9, em: 10, ln: () => false },
  // Magoosh-এর মোটা অক্ষরের কিছু লেখা PDF-এ সাংকেতিক, তাই অক্ষর 29 ঘর সরিয়ে পড়তে হয়
  magoosh: { n: "Magoosh GRE Prep", pages: 469, at: 64, re: /Percents Practice Questions/, H: 792, z: 9.9, em: 10.2, ln: () => false, fix: s => /[\x01-\x1f˩\u02ca-\u02d0]/.test(s) ? s.replace(/[\x01-\x5d]/g, c => /\s/.test(c) && c === " " ? c : String.fromCharCode(c.charCodeAt(0) + 29)).replace(/˩/g, "fi").replace(/[\u02ca-\u02d0]/g, c => c.charCodeAt(0) - 0x2ca) : s } };
// EM = সব প্রশ্ন file-এর ভেতরেই আছে (আলাদা PDF লাগে না)
const EM = globalThis.__pack || null; if (EM) for (const bk in BKI) PDFS[bk] = 1;
let emT = null; const emU = new Map(), emTxt = () => emT ??= EM.text("txt").then(t => { const [Q, G, L] = JSON.parse(t); let o = 0; return { Q, G, O: L.map(n => [o, o += n]) }; });
async function emImg(i) { if (!emU.has(i)) { if (emU.size > 500) for (const [k, u] of emU) { if (emU.size < 400) break; if (!document.querySelector(`img[src="${u}"]`)) { URL.revokeObjectURL(u); emU.delete(k); } } const { O } = await emTxt(); emU.set(i, URL.createObjectURL(new Blob([EM.bytes("img").subarray(...O[i])], { type: "image/webp" }))); } return emU.get(i); }
const h3 = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
function pgData(bk, n) { const key = bk + n;
  if (!PG.has(key)) { if (PG.size > 24) PG.delete(PG.keys().next().value);
    PG.set(key, (async () => { const p = await PDFS[bk].getPage(n), [t] = await Promise.all([p.getTextContent({ disableCombineTextItems: true }), p.getOperatorList()]);
      const it = t.items.filter(i => i.str).map(i => { let f = ""; try { f = p.commonObjs.get(i.fontName).name || ""; } catch {} return { s: (bk === "magoosh" && i.str.trim() === "8" && i.width > .7 * Math.abs(i.transform[3]) ? " → " : BKI[bk].fix ? BKI[bk].fix(i.str).replace(/^8(?=Th|24 isn)/, " → ") : i.str).replace(/\u00a0/g, " ").replace(/\u00ad/g, "-").replace(/(^|\s)à(?=\s|$)/g, "$1→"), x: i.transform[4], y: BKI[bk].H - i.transform[5], w: i.width, z: Math.abs(i.transform[3]) || Math.abs(i.transform[1]), i: /Italic|LinLibertineOB?I/.test(f), b: /Bold|LinLibertineOB/.test(f) }; });
      return { p, it }; })()); }
  return PG.get(key);
}
// একটা অংশের লেখা: সারি ধরে সাজায়, উপরে-নিচের ছোট সংখ্যা আর লাইনের ভেতরের ছবি সহ
async function blk(b, o = {}) {
  const n = Math.abs(b[0]), [, y0, y1, x0, x1, im] = b, bk = o.bk || "5lb", I = BKI[bk];
  if (im?.w != null) { const w = (await blk(b.slice(0, 5), o)).replace(/<[^>]+>/g, "").split(" "); return im.w ? w.at(-1) : w.slice(0, -1).join(" "); } // বইয়ে ভুল ঘরে ছাপা শব্দ আলাদা করে
  if (im === 0) return `<span class="bf" data-c="${[bk, n, x0, y0, x1, y1, ...(b[6] || [])]}" style="aspect-ratio:${x1 - x0}/${y1 - y0};width:${Math.round((x1 - x0) * (x1 - x0 > 400 ? 1.7 : 1.45))}px"></span>`;
  const P = await pgData(bk, n), its = P.it.filter(i => { const c = i.x + i.w / 2; return i.y > y0 - 8 && i.y < y1 + (o.pas ? 8.5 : 5) && c >= x0 - 1 && c <= x1 + 1; }).map(i => ({ ...i }));
  let ln = o.pas ? its.filter(I.ln) : []; const tx = its.filter(i => !ln.includes(i) && !(bk === "magoosh" && im?.some(m => m[1] !== m[3] && i.x + i.w / 2 > m[0] && i.x + i.w / 2 < m[2] && i.y > m[1] - 2 && i.y < m[3] + 3)) && !(bk === "og" && (im || []).some(m => m[1] !== m[3] && m[3] - m[1] < 24 && Math.abs(m[4] - i.y) < 6 && i.x + i.w / 2 > m[0] && i.x + i.w / 2 < m[2])));
  const R = []; tx.filter(i => i.z >= I.z && i.s.trim() && i.y > y0 - 2 && i.y < y1 + 2).sort((a, b) => a.y - b.y).forEach(i => { const r = R.find(r => Math.abs(r.y - i.y) < 4.5); r ? r.L.push(i) : R.push({ y: i.y, L: [i] }); });
  (im || []).forEach(m => { let r = R.find(r => Math.abs(r.y - m[4]) < 5); if (!r) R.push(r = { y: m[4], L: [] }); r.L.push({ x: m[0], w: m[2] - m[0], m }); });
  if (!R.length) return "";
  tx.filter(i => !(i.z >= I.z && i.s.trim()) && !(i.w > 28 && !i.s.trim())).forEach(i => { const r = R.reduce((a, r) => Math.abs(r.y - i.y) < Math.abs(a.y - i.y) ? r : a); if (Math.abs(r.y - i.y) < (i.z < I.z ? 9 : 4.5)) r.L.push(i); });
  R.sort((a, b) => a.y - b.y); ln.forEach(i => { const r = R.reduce((a, r) => Math.abs(r.y - i.y) < Math.abs(a.y - i.y) ? r : a); r.n = i.s.replace(/\D/g, "") || r.n; });
  let out = R.map(r => { let s = "", px = null; r.L.sort((a, b) => a.x - b.x || (a.m ? 1 : 0)); 
    for (const i of r.L) { if (px !== null && i.x - px > 28 && !s.endsWith("\u2003")) s += "\u2003\u2003"; else if (px !== null && i.x - px > (bk === "magoosh" && i.z < I.z ? 4 : 1.2) && !/\s$/.test(s) && !/^\s/.test(i.s || "")) s += " ";
      if (i.m && i.m[1] === i.m[3]) s += "____"; else if (i.m) { const m = i.m, h = m[3] - m[1], k = h / I.em; s += `<span class="bi" data-c="${[bk, n, m[0], m[1], m[2], m[3]]}" style="width:${((m[2] - m[0]) / I.em).toFixed(2)}em;height:${k.toFixed(2)}em;vertical-align:${(k > 1.5 ? .3 - k / 2 : (m[4] - m[3]) / I.em).toFixed(2)}em"></span>`; }
      else { let t = h3(i.s); if (t.trim()) { if (i.i) t = `<i>${t}</i>`; if (i.b && !o.plain) t = `<b>${t}</b>`; if (bk === "magoosh" && i.z < I.z && (i.y < r.y - 1.5 || i.y > r.y + .8 && /<\/i> ?$/.test(s))) s = s.replace(/ (<\/[ib]>)*$/, m => m.trim()); if (i.z < I.z) t = i.y < r.y - 1.5 ? `<sup>${t}</sup>` : i.y > r.y + .8 ? `<sub>${t}</sub>` : t; } s += t; }
      px = i.x + (i.w || 0); }
    return (r.n ? `<span class="ln">${r.n}</span>` : "") + s.trim(); }).reduce((a, t) => a + (a ? o.op && /^\([b-z]\)/.test(t.replace(/<[^>]+>/g, "")) ? "<br>" : " " : "") + t, "");
  return out.replace(/<\/i>(\s*)<i>/g, "$1").replace(/<\/b>(\s*)<b>/g, "$1").replace(/[ \n\t]+/g, " ").trim();
}
// একাধিক অংশ → অনুচ্ছেদ
const plainT = h => h.replace(/<[^>]+>/g, "").trim();
async function blks(L, o) { const out = []; for (const b of L || []) { if (typeof b === "string") { out.push(b); continue; } const t = await blk(b, o); if (!t) continue; const pv = o?.ex && out.length ? plainT(out.at(-1)) : "", nt = o?.ex ? plainT(t) : ""; if ((b[0] < 0 || pv.length > 38 && (/[a-z,\d—]$/.test(pv) && /^([a-z]{3,}|[a-z]{2} [a-z])/.test(nt) || /[a-z]$/.test(pv) && /^\d+[. ]/.test(nt))) && out.length && !out.at(-1).startsWith('<span class="bf"')) out[out.length - 1] += " " + t; else out.push(t); } return out; }
const pj = L => L.map(t => t.startsWith('<span class="bf"') ? t : `<p>${t}</p>`).join("");
const strip1 = (t, re) => t.replace(new RegExp("^((?:<[^>]+>)*)\\s*(?:" + re + ")\\s*"), "$1");
const BQM = (id, n) => BKM[id].q[n - 1];
async function bookQ(id, n) {
  if (EM) { const { Q, G } = await emTxt(), m = BQM(id, n), q = { id: `${id}q${n}`, bk: id, n, k: m.k, a: m.a, ...Q[id + "~" + n] }; if (q.g != null) [q.gh, q.pas] = G[id + "~" + q.g]; return q; }
  if (bkOf(id) === "big") return bigQ(id, n);
  const m = BQM(id, n), bk = bkOf(id), O = { bk, op: m.k === "op" }, S = await blks(m.s, O), q = { id: `${id}q${n}`, bk: id, n, k: m.k, a: m.a };
  if (bk !== "magoosh") { const j = S.findIndex(t => !t.startsWith('<span class="bf"')); for (let i = Math.max(j, 0); i < Math.min(S.length, j + (bk === "og" ? 3 : 1)); i++) { const t = strip1(S[i], "(?:Exercise )?" + (m.b || n) + "\\."); if (t !== S[i]) { S[i] = t; break; } } }
  q.h = pj(S.filter(t => t.replace(/<(?!span)[^>]+>/g, "").trim()));
  if (m.k === "qc") { q.A = (await blks(m.A, O)).join("<br>"); q.B = (await blks(m.B, O)).join("<br>"); }
  if (m.k === "tc") q.o = await Promise.all(m.o.map(c => Promise.all(c.map(async (b, j) => { const t = (await Promise.all((Array.isArray(b[0]) ? b : [b]).map(z => blk(z, { bk, plain: 1 })))).join(" "); return bk === "og" ? strip1(t, "ABCDEFGHI"[m.o.indexOf(c) * 3 + j]) : t; }))));
  else if (m.o) q.o = await Promise.all(m.o.map(async (x, j) => { if (!x) return ""; const t = (await blks(x, O)).join(" "); return m.x || bk === "magoosh" ? t : strip1(t, bk === "og" ? "ABCDEFGHIJ"[j] : "\\(" + "ABCDEF"[j] + "\\)"); }));
  if (m.v) q.o = q.h.replace(/<[^>]+>/g, "").match(/\(([^()]*,[^()]*)\)/)[1].split(",").map(t => t.trim());
  if (m.g != null) { const g = BKM[id].g[m.g]; q.g = m.g; q.gh = pj(await blks(g, { bk, pas: 1 })); if (id === "magoosh-42") q.gh = q.gh.replace(/<\/?i>/g, ""); q.pas = !g.some(b => b.length === 6 && b[5] === 0); }
  return q;
}
const bookE = async (id, n) => { if (EM) return (await emTxt()).Q[id + "~" + n].e || ""; const L = await blks(BQM(id, n).e, { bk: bkOf(id), ex: bkOf(id) === "magoosh", op: BQM(id, n).k === "op" }); if (L.length && bkOf(id) !== "magoosh") L[0] = strip1(L[0], "(?:Exercise )?" + (BQM(id, n).b || n) + "\\."); return pj(L.filter(t => t.includes("<span") || t.replace(/<[^>]+>/g, "").trim())); };
// ছবির অংশগুলো PDF থেকে আঁকে
async function paintPdf(root = document) {
  bigPaint(root);
  if (EM) for (const e of root.querySelectorAll("[data-m]")) { if (!e.dataset.m) continue; const i = +e.dataset.m; e.removeAttribute("data-m"); const g = new Image(); g.alt = ""; g.src = await emImg(i); e.append(g); }
  for (const e of root.querySelectorAll("[data-c]:not([data-d])")) { if (e.dataset.d) continue; e.dataset.d = 1; const [bk, ...z] = e.dataset.c.split(","), [n, x0, y0, x1, y1, ...M] = z.map(Number); try {
    const { p } = await pgData(bk, n), k = e.className === "bf" ? 2.6 : 3.2, c = document.createElement("canvas"); c.width = Math.ceil((x1 - x0) * k); c.height = Math.ceil((y1 - y0) * k);
    await p.render({ annotationMode: bk === "magoosh" ? 0 : 1, canvasContext: c.getContext("2d"), viewport: p.getViewport({ scale: k, offsetX: -x0 * k, offsetY: -y0 * k }) }).promise; if (M[0]) { const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect((M[0] - x0) * k, (M[1] - y0) * k, (M[2] - M[0]) * k, (M[3] - M[1]) * k); } e.append(c); } catch (er) { console.warn("fig", er); } }
}

// PDF একবার বেছে নিলে ব্রাউজারেই থাকে (IndexedDB), কোথাও পাঠানো হয় না
const idb = (mode, f) => new Promise((ok, no) => { try { const r = indexedDB.open("gre-pdf", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onerror = () => no(r.error); r.onsuccess = () => { const t = r.result.transaction("f", mode), q = f(t.objectStore("f")); t.oncomplete = () => { ok(q.result); r.result.close(); }; t.onerror = t.onabort = () => no(t.error); }; } catch (e) { no(e); } });
let pjs = null;
const lazyJs = n => new Promise((ok, no) => { const t = document.querySelector(`script[data-lazy="${n}"]`), s = document.createElement("script"); if (t?.textContent.trim()) { s.textContent = t.textContent; document.head.append(s); ok(); } else { s.src = n; s.onload = ok; s.onerror = () => no(Error(n)); document.head.append(s); } });
async function openPdf(buf) {
  await (pjs ??= (async () => { await lazyJs("pdf.min.js"); await lazyJs("pdf.worker.min.js"); })());
  pdfjsLib.GlobalWorkerOptions.workerSrc = "pdf.worker.min.js";
  const d = await pdfjsLib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, verbosity: 0 }).promise;
  // কোন বই, সেটা পাতার সংখ্যা আর একটা পাতার লেখা দেখে চেনে
  for (const bk in BKI) { const I = BKI[bk]; if (d.numPages !== I.pages) continue; const t = (await (await d.getPage(I.at)).getTextContent()).items.map(i => i.str).join(" "); if (I.re.test(t)) { PDFS[bk] = d; return bk; } }
  d.destroy(); throw Error("other");
}
