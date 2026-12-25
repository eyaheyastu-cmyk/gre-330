// ---------- GRE Big Book: 27টা পুরোনো আসল test ----------
// y = প্রশ্নের ধরন, u = তার ভেতরের ভাগ। at, an, lg এখনকার GRE-তে নেই
const BY = { sc: "Sentence Completion", rc: "Reading Comprehension", qc: "Quantitative Comparison", ps: "Problem Solving", di: "Data Interpretation", lr: "Argument", an: "Analogy", at: "Antonym", lg: "Logic Game" };
const BOLD3 = ["an", "at", "lg"], BV = { V: "Verbal", Q: "Quant", A: "Analytical" };
const B64 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_", bv = Object.fromEntries([...B64].map((c, i) => [c, i]));
const b2 = (s, i) => bv[s[i]] * 64 + bv[s[i + 1]];
// কোন ধরনে কোন hint আর কোন concept
const BHINT = {
  scb: ["বাক্যে একটা মোড় ঘোরানোর শব্দ আছে (although, but, despite, yet, not)। তার আগের অংশ আর পরের অংশ উল্টো কথা বলে। আগে নিজের একটা শব্দ বসান, তারপর option দেখুন।", "tc.2"],
  scr: ["বাক্যের দুই অংশ একই দিকে যায় (because, since, and, so)। এক অংশে যা বলা আছে, ফাঁকা জায়গায় সেই অর্থেরই শব্দ লাগবে।", "tc.1"],
  scg: ["ফাঁকা জায়গার বর্ণনা বাক্যের অন্য অংশেই আছে। সেই অংশটা খুঁজে নিজের ভাষায় একটা শব্দ বসান, তারপর option মেলান।", "tc.0"],
  an: ["বড় হাতের দুটো শব্দ দিয়ে একটা ছোট বাক্য বানান, যেমন \"X হলো Y মাপার যন্ত্র\"। একই বাক্যে যে জোড়া হুবহু বসে সেটাই উত্তর। দুটো বসলে বাক্যটা আরও নির্দিষ্ট করুন।", "roots.0"],
  at: ["আগে শব্দটার অর্থ এক কথায় বলুন, তারপর তার উল্টোটা ভাবুন, তারপর option দেখুন। অর্থ না জানলে শব্দের মূল অংশ দেখে ভালো না খারাপ অর্থ সেটা ঠিক করুন।", "roots.2"],
  rcm: ["পুরো passage-এর কথা চাওয়া হয়েছে। একটা মাত্র অনুচ্ছেদের কথা বা passage-এর চেয়ে বড় দাবি থাকলে সেই option বাদ দিন।", "rc.1"],
  rci: ["লেখক সরাসরি বলেননি, কিন্তু passage-এর কথা সত্যি হলে এটাও সত্যি হতেই হবে। প্রমাণের লাইনটা দেখাতে না পারলে option-টা বাদ।", "rc.3"],
  rcd: ["উত্তরটা passage-এ লেখা আছে, শুধু অন্য শব্দে। প্রশ্নের মূল শব্দ দিয়ে জায়গাটা খুঁজে আগের আর পরের বাক্যসহ পড়ুন।", "rc.2"],
  rcf: ["কী বলা হয়েছে সেটা না, কেন বলা হয়েছে সেটা চাওয়া হয়েছে। ঠিক আগের বাক্যের দাবিটা দেখুন।", "rc.4"],
  rct: ["লেখকের মতামত বোঝায় এমন বিশেষণগুলো খুঁজুন। খুব চরম শব্দের option সাধারণত ভুল।", "rc.8"],
  rcx: ["চারটা option passage-এর সাথে মেলে, একটা মেলে না। একটা একটা করে মিলিয়ে দাগ দিন, যেটা পাওয়া যায় না সেটাই উত্তর।", "rc.10"],
  rcv: ["শব্দটার জায়গায় option বসিয়ে পুরো বাক্যটা পড়ুন। সবচেয়ে পরিচিত অর্থটা অনেক সময় ঠিক হয় না।", "rc.9"],
  rco: ["প্রতিটা অনুচ্ছেদ কী কাজ করছে সেটা তিন-চার শব্দে লিখুন: ধারণা, প্রমাণ, আপত্তি, সিদ্ধান্ত। তারপর option মেলান।", "rc.11"],
  rcy: ["passage-এর সম্পর্কটা আগে নিজের ভাষায় বলুন। বিষয় আলাদা হলেও একই সম্পর্ক যেখানে আছে সেটাই উত্তর।", "rc.12"],
  rcw: ["আগে লেখকের দাবিটা ঠিক করে নিন। তারপর দেখুন কোন তথ্যটা ওই দাবিকে সরাসরি বদলায়।", "rc.5"],
  lrw: ["সিদ্ধান্ত আর প্রমাণের মাঝখানে কী ধরে নেওয়া হয়েছে সেটা বের করুন। যে option ওই ধারণাটা ভাঙে সেটাই উত্তর।", "logic.2"],
  lrs: ["প্রমাণ থেকে সিদ্ধান্তে যেতে যে ধাপটা বাকি আছে, সেটা যে option পূরণ করে সেটাই উত্তর।", "logic.2"],
  lra: ["option-টা উল্টে দিন। উল্টো করলে যুক্তি যদি আর টেকে না, তাহলে সেটাই ধরে নেওয়া কথা।", "logic.1"],
  lre: ["দুটো তথ্যই সত্যি ধরে নিন। যে option দুটোকে একসাথে সম্ভব করে, সেটাই উত্তর।", "logic.4"],
  lri: ["শুধু দেওয়া তথ্য থেকে যা হতেই হবে সেটা বাছুন। নতুন কোনো ধারণা লাগলে option-টা বাদ।", "logic.6"],
  lrx: ["চারটা option একই কাজ করে, একটা করে না। প্রতিটা option আলাদা করে যাচাই করুন।", "logic.2"],
  lrg: ["প্রথমে সিদ্ধান্তটা খুঁজুন, তারপর প্রমাণ। প্রশ্নটা এই দুটোর সম্পর্ক নিয়ে।", "logic.0"],
  lgc: ["একটা করে নিয়ম নিন আর যে option সেটা ভাঙে তা বাদ দিন। সব নিয়ম শেষে একটাই থাকবে।", ""],
  lgu: ["প্রশ্নের নতুন শর্তটা আগে ছবিতে বসান। তারপর যে নিয়মে ওই নামটা আছে সেখান থেকে এগোন।", ""],
  lgn: ["যেটা কখনও হতে পারে না সেটা খুঁজছেন। একটা সম্ভব উদাহরণ বানাতে পারলেই সেই option বাদ।", ""],
  lgm: ["সব সাজানোতেই যেটা সত্যি সেটা চাই। একটা উল্টো উদাহরণ পেলেই option বাদ।", ""],
  lgk: ["নিয়মগুলো আগে ছোট চিহ্ন দিয়ে লিখে নিন আর দুটো নিয়ম মিলিয়ে নতুন কী পাওয়া যায় দেখুন। তারপর option যাচাই করুন।", ""],
  qc: ["দুই পাশের পুরো মান বের করতে হবে না, শুধু কোনটা বড় সেটা দরকার। চলক থাকলে 0, 1, ঋণাত্মক আর ভগ্নাংশ বসিয়ে দেখুন।", "qc.1"],
  ps: ["কী চাওয়া হয়েছে সেটা আগে লিখুন। হিসাব লম্বা মনে হলে option-গুলো বসিয়ে দেখুন।", ""],
  di: ["আগে graph-এর শিরোনাম, একক আর নিচের নোট পড়ুন। তারপর দেখুন শতাংশ চাওয়া হয়েছে নাকি সংখ্যা।", "data.0"] };
const BNOTE = { "big-665q12": "এই PDF-এর পাতায় Column B ছাপা ওঠেনি, তাই এখানে নেই। বইয়ের উত্তর A।", "big-829q7": "PDF-এ Column A-র ভগ্নাংশের দাগটা ওঠেনি। এটা 10 ভাগ 1/2।", "big-829q8": "PDF-এ Column A-র ভগ্নাংশের দাগটা ওঠেনি। এটা 1 ভাগ (1 + 1/x)।", "big-524q15": "PDF-এ Column A-র ভগ্নাংশের দাগ কিছুটা মুছে গেছে। এটা 1 ভাগ (1/x + 1/y)।" };
const BIGR = Object.entries(BIGD).map(([id, [t, k, j, g, Q]]) => { const c0 = +id.slice(4);
  BKM[id] = { g, q: Q.map(([y, a, p, gi, s, ...r]) => { const H = typeof r.at(-1) === "object" ? r.pop().h : 0, q = { k: y === "qc" ? "qc" : "mc", y, a, p, d: p >= 75 ? 1 : p >= 55 ? 2 : p >= 35 ? 3 : 4, s: s ? s.split("~") : [] };
    if (gi >= 0) q.g = gi; if (H) q.h = H; if (y === "qc") { q.A = [r[0]]; q.B = r[1] ? [r[1]] : []; r.splice(0, 2); } else q.o = r.shift().split("~").map(z => [z]);
    q.u = r.shift() || ""; if (r[0]) q.w = r[0].split(".").map(Number); return q; }) };
  BQ[id] = BKM[id].q.map(q => { const [h, c] = BHINT[q.y + q.u] || BHINT[q.y]; return { h, c: [...new Set([/^(qc|ps|di)$/.test(q.y) ? q.u : "", c])].filter(Boolean) }; });
  TM[id] = { m: 30 }; const L = LV[id] = []; BKM[id].q.forEach((q, i) => { if (!i || q.y !== BKM[id].q[i - 1].y) L.push([i + 1, BY[q.y]]); });
  return { id, t, k, j, p0: c0 }; });
// পাতাগুলো একটু বাঁকা স্ক্যান করা; প্রতি পাতার বাঁক সোজা করার মাপ
const BSH = Object.fromEntries(BIGS.split(" ").map(z => { const [p, a, b] = z.split(",").map(Number); return [p, [a / 1000, b / 1000]]; })), BCV = new Map(), BIM = new Map(), BK = 3;
// file-এর ভেতরের পাতা: অক্ষরের অভিধান (প্রতি test-এ একটা) থেকে পাতা গড়ে সোজা করে আঁকে
async function emPage(n) {
  const [t, o, l, W, H, w, h, q0, r0, iw, ih, A, B, C, D, E, F] = EM.idx[n], [so, sl] = EM.sym[t], all = EM.bytes("big"), [ty, tx] = BSH[n] || [0, 0]; await EM.jb();
  const P = new pdfjsImageDecoders.Jbig2Image().parseChunks([{ data: all, start: so, end: so + sl }, { data: all, start: o, end: o + l }]), rb = (iw + 7) >> 3, a = document.createElement("canvas"); a.width = iw; a.height = ih;
  const g = a.getContext("2d"), I = g.createImageData(iw, ih), U = new Uint32Array(I.data.buffer); for (let y = 0; y < ih; y++) for (let k = 0, i = y * rb, j = y * iw; k < rb; k++, i++, j += 8) { const v = P[i]; if (v) for (let z = 0; z < 8; z++) if (v & (128 >> z) && k * 8 + z < iw) U[j + z] = 0xff000000; } g.putImageData(I, 0, 0);
  const c = document.createElement("canvas"); c.width = Math.round(W * BK); c.height = Math.round(H * BK); const x = c.getContext("2d", { willReadFrequently: true }); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
  x.setTransform(1 + tx * ty, ty, tx, 1, -tx * (H / 2 + ty * W / 2) * BK, -ty * W / 2 * BK); x.transform(A / w * BK, B / w * BK, C / h * BK, D / h * BK, E * BK, F * BK); x.drawImage(a, q0, r0); x.setTransform(1, 0, 0, 1, 0, 0); a.width = 0; return x;
}
function bigPage(n) {
  if (EM && !BCV.has(n)) { while (BCV.size > 3) BCV.delete(BCV.keys().next().value); BCV.set(n, emPage(n)); BCV.get(n).catch(() => BCV.delete(n)); }
  if (!BCV.has(n)) { while (BCV.size > 3) BCV.delete(BCV.keys().next().value);
    // আগে সোজা আঁকে, পরে বাঁক ঠিক করে (একবারে করলে কিনারার লেখা বাদ পড়ে)
    BCV.set(n, (async () => { const p = await PDFS.big.getPage(n), v = p.getViewport({ scale: BK }), mk = () => { const c = document.createElement("canvas"); c.width = Math.round(v.width); c.height = Math.round(v.height); return c; }, a = mk(), c = mk(), w = c.width, h = c.height, [ty, tx] = BSH[n] || [0, 0], x = c.getContext("2d", { willReadFrequently: true });
      await p.render({ annotationMode: 0, canvasContext: a.getContext("2d"), viewport: v }).promise; p.cleanup(); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.imageSmoothingQuality = "high"; x.setTransform(1 + tx * ty, ty, tx, 1, -tx * (h / 2 + ty * w / 2), -ty * w / 2); x.drawImage(a, 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); a.width = 0; return x; })()); BCV.get(n).catch(() => BCV.delete(n)); }
  return BCV.get(n);
}
// একটা অংশ কেটে নেয়। লেখা হলে শব্দ ধরে আলাদা করে, যাতে ছোট পর্দায় লাইন নতুন করে ভাঙে
const em = v => +(v / 10).toFixed(3) + "em";
async function bigCrop(key) {
  const [p0, z] = key.split(":"), n = +p0 + bv[z[0]], X0 = b2(z, 1) / 2, Y0 = b2(z, 3) / 2, W = b2(z, 5) / 2 - X0, H = b2(z, 7) / 2 - Y0, x = await bigPage(n);
  const w = Math.ceil(W * BK), h = Math.ceil(H * BK), im = x.getImageData(Math.round(X0 * BK), Math.round(Y0 * BK), w, h), D = im.data, ink = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) { const a = 255 - D[4 * i]; ink[i] = a > 90 ? 1 : 0; D[4 * i] = D[4 * i + 1] = D[4 * i + 2] = 0; D[4 * i + 3] = a < 24 ? 0 : a; }
  const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").putImageData(im, 0, 0);
  const url = URL.createObjectURL(await new Promise(r => c.toBlob(r))); let i = 9, N = 0; if (z[i] === "_") { N = b2(z, i + 1); i += 3; } else N = bv[z[i++]];
  if (!N) return `<span class="fp${W > 262 ? " wd" : ""}"><img src="${url}" alt="" style="width:${em(W)};min-width:${Math.round(W * 1.22)}px;aspect-ratio:${w}/${h}"></span>`;
  const L = []; let base = 0, top = 0; for (let k = 0; k < N; k++) { base += b2(z, i); const d = bv[z[i + 2]], f = bv[z[i + 3]]; i += 4; const l = { t: Math.max(top / 2, base / 2 - 11), b: base / 2, e: Math.min(H, (base + d) / 2), br: f & 1, hy: f >> 1 & 3, row: f >> 4 & 1, x: 0 }; if (f & 8) { const m = bv[z[i]]; l.no = m !== 2; if (m !== 3) l.x = b2(z, i + 1) / 2; else l.x = b2(z, i + 1) / 2 - 1; l.v = bv[z[i + 3]]; i += 4; } top = base + d; L.push(l); }
  let o = "", glue = false;
  for (const l of L) { const y0 = Math.max(0, Math.round(l.t * BK)), y1 = Math.min(h, Math.round(l.e * BK)), col = new Uint16Array(w); for (let y = y0; y < y1; y++) for (let q = Math.max(0, Math.round(l.x * BK)); q < w; q++) col[q] += ink[y * w + q];
    const R = []; let s = -1, last = -99; for (let q = 0; q <= w; q++) if (q < w && col[q]) { if (s < 0) s = q; else if (q - last > 2.1 * BK) { R.push([s, last + 1]); s = q; } last = q; } if (s >= 0) R.push([s, last + 1]);
    const topOf = ([a, b]) => { for (let y = y0; y < y1; y++) for (let k = a; k < b; k++) if (ink[y * w + k]) return y; return y1; };
    for (let k = R.length - 1; k > 0; k--) if (R[k][0] - R[k - 1][1] < 2.9 * BK && Math.min(R[k][1] - R[k][0], R[k - 1][1] - R[k - 1][0]) < 3.4 * BK) R.splice(k - 1, 2, [R[k - 1][0], R[k][1]]); // "12" যেন দুই লাইনে না ভাঙে
    for (let k = R.length - 1; k > 0; k--) { const g = R[k][0] - R[k - 1][1], b = R[k][1] - R[k][0]; if (g < 4.5 * BK && (b < 2.6 * BK && topOf(R[k]) > (l.b - 3) * BK || l === L.at(-1) && k === R.length - 1 && b < 5.5 * BK && b > 2.6 * BK && R.length > 3)) R.splice(k - 1, 2, [R[k - 1][0], R[k][1]]); }
    // কিনারার ময়লা দাগ বাদ
    const spot = ([a, b]) => { let n = 0; for (let k = a; k < b; k++) n += col[k]; return b - a < 1.4 * BK && n < 16; };
    while (R.length > 1 && R.at(-1)[0] - R.at(-2)[1] > 6 * BK && spot(R.at(-1))) R.pop(); while (R.length > 1 && R[1][0] - R[0][1] > 6 * BK && spot(R[0])) R.shift();
    if (!R.length) continue;
    // লাইনের শেষে শব্দ ভাঙার হাইফেন বাদ
    if (l.hy === 1) { const r = R.at(-1), thin = q => { let lo = 0, hi = 0; for (let y = y0; y < y1; y++) if (ink[y * w + q]) { lo ||= y; hi = y; } return hi - lo < 1.9 * BK; }; let q = r[1]; while (q > r[0] && q > r[1] - 6 * BK && thin(q - 1)) q--; if (r[1] - q > 1.2 * BK && q > r[0] + BK) r[1] = q; }
    if (l.br && o) o += `<span class="br"></span>`; if (l.no) { const m = `<span class="ln">${l.v * 5}</span>`, z = glue ? o.lastIndexOf('<span class="nb">') : o.length; o = o.slice(0, z) + m + o.slice(z); }
    const ht = l.e - y0 / BK, S = R.map(([a, b], j) => { a = Math.max(0, a - 1); b = Math.min(w, b + 1); const g = j < R.length - 1 ? Math.min((R[j + 1][0] - b) / BK, 15) : l.hy ? 0 : 3; return `<i style="width:${em((b - a) / BK)};height:${em(ht)};vertical-align:${em(l.b - l.e)};margin-right:${em(g)};background-position:-${em(a / BK)} -${em(y0 / BK)}"></i>`; });
    if (glue) S[0] += "</span>"; glue = !!l.hy && l !== L.at(-1); if (glue) S[S.length - 1] = `<span class="nb">` + S.at(-1); o += S.join(""); }
  return `<span class="fw" style="--u:url(${url});--w:${em(w / BK)}">${o}</span>${glue ? "</span>" : ""}`;
}
const bigImg = key => { if (!BIM.has(key)) { if (BIM.size > 420) { const k = BIM.keys().next().value, v = BIM.get(k); BIM.delete(k); Promise.resolve(v).then(t => { const u = String(t).match(/blob:[^")]+/); if (u && !document.body.innerHTML.includes(u[0])) URL.revokeObjectURL(u[0]); }).catch(() => {}); } const p = bigCrop(key).then(t => (BIM.set(key, t), t)); p.catch(() => BIM.delete(key)); BIM.set(key, p); } return BIM.get(key); };
// আগে তৈরি থাকলে সাথে সাথে বসায়, না থাকলে তৈরি করে বসায়
async function bigPaint(root = document) {
  const E = [...root.querySelectorAll("[data-f]")], W = []; for (const e of E) { const v = bigImg(e.dataset.f); if (typeof v === "string") { e.innerHTML = v; e.removeAttribute("data-f"); } else W.push(e); }
  for (const e of W) try { e.innerHTML = await bigImg(e.dataset.f); e.removeAttribute("data-f"); } catch (er) { console.warn("fig", er); }
}
const bigEl = (id, L, c = "") => L.map(z => `<span class="fl${c}" data-f="${id.slice(4)}:${z}"></span>`).join("");
function bigQ(id, n) { const m = BKM[id].q[n - 1], q = { id: `${id}q${n}`, bk: id, n, k: m.k, a: m.a, y: m.y, h: bigEl(id, m.s, m.s.length > 1 ? " bl" : "") + (m.h ? `<span class="fl bl tb" data-f="${id.slice(4)}:${m.h}"></span>` : "") };
  if (m.k === "qc") { q.A = bigEl(id, m.A); q.B = m.B.length ? bigEl(id, m.B) : "-"; } else q.o = m.o.map(o => bigEl(id, o));
  if (m.g != null) { q.g = m.g; q.gh = bigEl(id, BKM[id].g[m.g], " bl"); q.pas = m.y !== "di"; } return q; }
function bigWarm(q) { for (const s of [q.h, q.gh, q.A, q.B, ...(q.o || [])]) for (const m of (s || "").matchAll(/data-f="([^"]+)"/g)) Promise.resolve(bigImg(m[1])).catch(() => {}); }
// English: Big Book-এর hint আর নোট
{ const E = {
  scb: "The sentence has a turning word (although, but, despite, yet, not). The parts before and after it say opposite things. Think of your own word first, then look at the options.",
  scr: "Both parts of the sentence point the same way (because, since, and, so). The blank repeats the idea stated in the other part.",
  scg: "Another part of the sentence describes the blank. Find it, think of your own word, then match an option.",
  an: "Make a short sentence with the two capitalized words, such as \"X is a tool for measuring Y\". The pair that fits the same sentence is the answer. If two pairs fit, make the sentence more specific.",
  at: "Say the meaning in one word, think of its opposite, then look at the options. If you don't know the word, use its root to decide whether it is positive or negative.",
  rcm: "The question is about the whole passage. Drop options that cover only one paragraph or claim more than the passage does.",
  rci: "The author does not say it directly, but it must be true if the passage is true. If you cannot point to the line that proves it, drop the option.",
  rcd: "The answer is stated in the passage in different words. Use the key words of the question to find the place, and read the sentences before and after it.",
  rcf: "The question asks why it was said, not what was said. Look at the claim in the sentence just before.",
  rct: "Look for adjectives that show the author's opinion. Options with extreme words are usually wrong.",
  rcx: "Four options match the passage and one does not. Check them one by one; the one you cannot find is the answer.",
  rcv: "Put each option in place of the word and read the whole sentence. The most familiar meaning is often not the right one.",
  rco: "Write what each paragraph does in three or four words: idea, evidence, objection, conclusion. Then match the options.",
  rcy: "State the relationship in the passage in your own words. The answer has the same relationship, even if the topic is different.",
  rcw: "Pin down the author's claim first. Then see which fact directly changes that claim.",
  lrw: "Find what is assumed between the evidence and the conclusion. The option that breaks that assumption is the answer.",
  lrs: "A step is missing between the evidence and the conclusion. The option that fills it is the answer.",
  lra: "Negate the option. If the argument no longer holds, that option is the assumption.",
  lre: "Take both facts as true. The option that makes them possible together is the answer.",
  lri: "Choose what must be true from the given facts alone. If an option needs a new assumption, drop it.",
  lrx: "Four options do the same job and one does not. Check each option separately.",
  lrg: "Find the conclusion first, then the evidence. The question is about how the two are related.",
  lgc: "Take one rule at a time and drop every option that breaks it. One option will be left.",
  lgu: "Put the new condition into your diagram first. Then go to the rules that mention the same name.",
  lgn: "You are looking for what can never happen. If you can build one possible example, drop that option.",
  lgm: "You want what is true in every arrangement. One counterexample is enough to drop an option.",
  lgk: "Write the rules in short symbols and see what follows when you combine two of them. Then check the options.",
  qc: "You don't need the full value of each side, only which is greater. If there are variables, try 0, 1, negatives and fractions.",
  ps: "Write down what is being asked first. If the calculation looks long, try plugging in the options.",
  di: "Read the graph's title, units and footnotes first. Then check whether the question asks for a percent or a number." };
  for (const k in E) if (BHINT[k]) UI[BHINT[k][0]] = E[k];
  Object.assign(UI, { [BNOTE["big-665q12"]]: "Column B is not printed on this page of the PDF, so it is missing here. The book's answer is A.", [BNOTE["big-829q7"]]: "The fraction bar in Column A did not survive in the PDF. It is 10 over 1/2.", [BNOTE["big-829q8"]]: "The fraction bar in Column A did not survive in the PDF. It is 1 over (1 + 1/x).", [BNOTE["big-524q15"]]: "The fraction bar in Column A is partly worn off in the PDF. It is 1 over (1/x + 1/y)." }); }
