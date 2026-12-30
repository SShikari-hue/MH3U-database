/* MH3U talismans: the game's charm routine (USA 0x897d40) run in the browser on the random ring of channel 1
   (func 0x590c80: x -> 176 * x mod 65363, 0 counts as 1). The ring has 17 cycles (12 of 5400 values, 2 of 200,
   3 of 54): a hunter's channel 1 never leaves its cycle, so each cycle is a "charm table". Port of
   mhtri-to-3u/tri2u3/charms.py (checked there against the game's code in an emulator). */
'use strict';
window.Charms3U = (() => {
  const G = window.DB.charmGen; if (!G) return null;
  const nxt = x => { if (!x) x = 1; const r0 = x * 176; const q = Math.floor(Math.floor((r0 * 0x2015AEA7 + 0x2015AEA7) / 4294967296) / 8192); return (r0 + q * 173) & 0xFFFF; };
  const f = Math.fround, TENTH = f(0.1);
  const s8 = v => { v &= 0xFF; return v > 127 ? v - 256 : v; };
  function points(row, rand) {
    const lo = row[1], hi = row[2]; let base, n;
    if (hi > 0 && lo <= 0) { if (rand() & 1) { base = 1; n = hi; } else { base = lo; n = 1 - lo; } } else { base = lo; n = hi - lo + 1; }
    if (n) base += rand() % n;
    return base;
  }
  // -> [type id 1-10, slots, skill 1, points 1, skill 2, points 2]
  function generate(item, x) {
    const t = G.items[item]; let st = x; const rand = () => (st = nxt(st));
    const row1 = t.t1[rand() % t.t1.length];
    const v1 = points(row1, rand);
    let r4 = v1 ? row1[0] : 0, r5 = v1 & 0xFF, sk2 = 0, v2 = 0, row2 = null;
    if (!(t.skill2 > rand() % 100)) { row2 = t.t2[rand() % t.t2.length]; v2 = points(row2, rand); sk2 = v2 ? row2[0] : 0; }
    let r6 = sk2 & 0xFF, r7 = v2 & 0xFF;
    if (r4 === r6) { r6 = 0; r7 = 0; }
    if (r5 === 0) { r4 = r6; r5 = r7; r6 = 0; r7 = 0; }
    let score = 0;
    for (const [row, v] of [[row1, s8(r5)], [row2, s8(r7)]]) {
      if (!row) continue;
      const d = f(f(row[2]) * TENTH);
      score = f(score + (v < 0 ? 0 : f(v / d)));
    }
    score = Math.min(Math.max(score, 0), 20);
    const r = rand() % 100; let acc = 0, slots = 0;
    for (const w of t.slots[Math.trunc(score)]) { acc += w; if (r < acc) break; slots++; }
    const v = f(slots * 2 + score);
    const tid = item == 37 ? (v >= 8 ? 1 : 0) : item == 38 ? (v >= 8 ? 3 : 2) : item == 39 ? (v >= 13 ? 6 : v >= 8 ? 5 : 4) : (v >= 16 ? 9 : v >= 10 ? 8 : 7);
    return [tid + 1, slots, r4, s8(r5), r6, s8(r7)];
  }
  // the 17 cycles of the ring
  const cycles = (() => {
    const where = new Int16Array(65536).fill(-1), out = [];
    for (let s = 1; s < 65536; s++) {
      if (where[s] >= 0) continue;
      const path = [], pos = new Map(); let x = s;
      while (where[x] < 0 && !pos.has(x)) { pos.set(x, path.length); path.push(x); x = nxt(x); }
      if (pos.has(x)) { const c = path.slice(pos.get(x)); for (const y of c) where[y] = out.length; out.push(c); }
      for (const y of path) if (where[y] < 0) where[y] = -2;
    }
    return out;
  })();
  // results of table t (index in cycles, or 'all' = the 12 full tables): {item: [[type, slots, s1, p1, s2, p2, count]]}
  const cache = {};
  function results(t) {
    if (cache[t]) return cache[t];
    const cyc = t === 'all' ? cycles.filter(c => c.length === 5400) : [cycles[t]];
    const out = {};
    for (const item of Object.keys(G.items)) {
      const m = new Map();
      for (const c of cyc) for (const x of c) {
        const r = generate(+item, x), k = r.join(',');
        m.set(k, (m.get(k) || 0) + 1);
      }
      out[item] = [...m].map(([k, c]) => [...k.split(',').map(Number), c]);
    }
    return (cache[t] = { charms: out, loop: cyc.reduce((a, c) => a + c.length, 0) });
  }
  // tables that can give every talisman of the list ([{sk: [[t, p], [t, p]], slots}])
  function tablesFor(list) {
    const key = (sk, sl) => sl + '|' + sk.filter(x => x[0] && x[1]).map(x => x.join(':')).sort().join(',');
    const want = list.map(t => key(t.sk, t.slots));
    return cycles.map((c, i) => i).filter(i => {
      const R = results(i).charms, have = new Set();
      for (const rows of Object.values(R)) for (const r of rows) have.add(key([[r[2], r[3]], [r[4], r[5]]], r[1]));
      return want.every(w => have.has(w));
    });
  }
  return { generate, cycles, results, tablesFor, names: G.names };
})();
