// নিজের GRE-330.html একবার বেছে দিলে বইয়ের প্রশ্ন এই browser-এ জমা থাকে (IndexedDB), কোথাও পাঠানো হয় না
(async () => {
  const LIST = ["words.js?v=2b3913ad", "words2.js?v=0fdc50da", "quant.js?v=dd5aeb8d", "verbal.js?v=764f2407", "more.js?v=afe33244", "book.js?v=f84c7942", "book2.js?v=08c0ed4c", "en.js?v=8e91626b", "book3.js?v=b3ef91a5", "book4.js?v=6a944297", "book5.js?v=18c4a7be", "book6.js?v=03040fdc", "book7.js?v=db20e142", "book8.js?v=f8012bf3", "book9.js?v=6e8eaaf1", "bookog.js?v=f276acee", "book5map.js?v=1ffa6481", "bookogmap.js?v=a022d4b4", "bookkp.js?v=772da990", "bookkpmap.js?v=c428a100", "bookmg.js?v=95286a8d", "bookmgmap.js?v=335e3a92", "bookbgmap.js?v=97fa5627", "pdfq.js?v=c12e42c7", "bookbg.js?v=c05060b1", "figs.js?v=8b1130fb", "art.js?v=06ab8ea1", "bookeqmap.js?v=36c1cb77", "bookevmap.js?v=56abbd33", "words3.js?v=28e85a6d", "labs.js?v=4290c7ca", "tags.js?v=667b1c77", "app.js?v=89ecb722"], NEED = 8328;
  const db = (mode, f) => new Promise((ok, no) => { try { const r = indexedDB.open("gre-file", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onerror = () => no(r.error); r.onblocked = () => no(Error("blocked")); r.onsuccess = () => { const t = r.result.transaction("f", mode), q = f(t.objectStore("f")); t.oncomplete = () => { ok(q.result); r.result.close(); }; t.onerror = t.onabort = () => { no(t.error); r.result.close(); }; }; } catch (e) { no(e); } });
  const M = new Uint8Array(127); { let q = 0; for (let i = 33; i < 127; i++) if (i !== 60 && i !== 92 && i !== 38) M[i] = q++; }
  const b91 = (s, n) => { const u = new Uint8Array(n); let a = 0, b = 0, o = 0; for (let i = 0; i < s.length && o < n; i += 2) { a = (a << 13 | M[s.charCodeAt(i)] + 91 * M[s.charCodeAt(i + 1)]) >>> 0; b += 13; while (b >= 8) { b -= 8; if (o < n) u[o++] = a >>> b & 255; a &= (1 << b) - 1; } } return u; };
  const infl = u => new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
  const part = (h, id) => { const t = `<script type="text/plain" id="p-${id}" data-n="`, i = h.indexOf(t); if (i < 0) throw Error("other"); const a = h.indexOf('">', i), z = h.indexOf("</script>", a); if (a < 0 || z < 0) throw Error("other"); return b91(h.slice(a + 2, z), +h.slice(i + t.length, a)); };
  const W = window.__web = { has: false,
    async save(f) { if (f.size > 6e7 || f.size < 1e6) throw Error("other"); const h = await f.text(), txt = part(h, "txt"), img = part(h, "img"); let d; try { d = JSON.parse(await infl(txt)); } catch { throw Error("other"); }
      if (!Array.isArray(d) || !d[0] || !Array.isArray(d[2]) || d[2].reduce((a, n) => a + n, 0) > img.length) throw Error("other"); if (Object.keys(d[0]).length < NEED) throw Error("old");
      await db("readwrite", s => s.put({ txt, img, t: Date.now(), n: Object.keys(d[0]).length }, "pack")); navigator.storage?.persist?.().catch(() => {}); },
    drop: () => db("readwrite", s => s.delete("pack")) };
  let p = null; try { p = await Promise.race([db("readonly", s => s.get("pack")), new Promise(r => setTimeout(r, 6000))]); } catch {}
  if (p?.txt && p.img && "DecompressionStream" in window) { W.has = true; window.__pack = { bytes: id => p[id], text: id => infl(p[id]), n: p.n || 8072 }; } // n = কয়টা প্রশ্ন জমা আছে
  for (const n of LIST) { const s = document.createElement("script"); s.src = n; s.async = false; document.body.append(s); }
})();
