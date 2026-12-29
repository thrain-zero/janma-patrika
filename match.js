/* Ashtakoota (36 points), shared good periods, and vivaha muhurta days. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else root.Match = factory(root.Jyotish);
})(typeof self !== 'undefined' ? self : this, function (J) {
  'use strict';
  const mod = (a, n) => ((a % n) + n) % n, DAY = J.DAY;
  const VARNA = [3, 2, 1, 4, 3, 2, 1, 4, 3, 2, 1, 4]; // by Moon sign
  const YONI = [0, 1, 2, 3, 3, 4, 5, 2, 5, 6, 6, 7, 8, 9, 8, 9, 10, 10, 4, 11, 12, 11, 13, 0, 13, 7, 1];
  const YT = ['42232221013321', '24332222312320', '23421213312031', '33242111122202', '22124212210211', '22212402213321', '22111042222212', '12312224303221', '03312223412221', '11121120141121', '32220323214221', '33022322212432', '22301212222342', '10121121111224'].map(s => s.split('').map(Number));
  const GANA = [0, 1, 2, 1, 0, 1, 0, 0, 2, 2, 1, 1, 0, 2, 0, 2, 0, 2, 2, 1, 1, 0, 2, 2, 1, 1, 0]; // deva manushya rakshasa
  const GT = [[6, 6, 0], [5, 6, 0], [1, 0, 6]]; // [bride][groom]
  const NADI = [0, 1, 2, 2, 1, 0];
  const FR = { Su: ['Mo Ma Ju', 'Ve Sa'], Mo: ['Su Me', ''], Ma: ['Su Mo Ju', 'Me'], Me: ['Su Ve', 'Mo'], Ju: ['Su Mo Ma', 'Me Ve'], Ve: ['Me Sa', 'Su Mo'], Sa: ['Me Ve', 'Su Mo Ma'] };
  const rel = (a, b) => a === b ? 1 : FR[a][0].includes(b) ? 1 : FR[a][1].includes(b) ? -1 : 0;
  const VT = [[2, 1, 1, 1.5, 1], [1, 2, 1.5, 0, 1], [1, 1.5, 2, 1, 1], [0, 0, 0, 2, 0], [1, 1, 1, 0, 2]]; // [bride][groom]
  function vashya(sign, deg) {
    if (sign === 0 || sign === 1) return 0; if (sign === 8) return deg < 15 ? 1 : 0; if (sign === 9) return deg < 15 ? 0 : 2;
    if ([2, 5, 6, 10].includes(sign)) return 1; if (sign === 3 || sign === 11) return 2; return sign === 4 ? 3 : 4;
  }
  function maitri(a, b) {
    const s = [rel(a, b), rel(b, a)].sort((x, y) => y - x).join(); return { '1,1': 5, '1,0': 4, '0,0': 3, '1,-1': 1, '0,-1': 0.5, '-1,-1': 0 }[s];
  }
  function koota(G, Br) { // groom chart, bride chart
    const g = G.pl.Mo, b = Br.pl.Mo, gn = g.nak.i, bn = b.nak.i, gs = g.sign, bs = b.sign;
    const tb = mod(gn - bn, 9) + 1, tg = mod(bn - gn, 9) + 1, ok = x => [3, 5, 7].includes(x) ? 0 : 1.5;
    const h = mod(gs - bs, 12) + 1, bad = [2, 12, 5, 9, 6, 8].includes(h), LG = J.LORD[gs], LB = J.LORD[bs], m = maitri(LG, LB);
    const na = NADI[gn % 6], nb = NADI[bn % 6];
    const r = [
      { id: 'varna', max: 1, got: VARNA[gs] >= VARNA[bs] ? 1 : 0 }, { id: 'vashya', max: 2, got: VT[vashya(bs, b.deg)][vashya(gs, g.deg)] },
      { id: 'tara', max: 3, got: ok(tb) + ok(tg) }, { id: 'yoni', max: 4, got: YT[YONI[bn]][YONI[gn]] }, { id: 'maitri', max: 5, got: m },
      { id: 'gana', max: 6, got: GT[GANA[bn]][GANA[gn]] }, { id: 'bhakoot', max: 7, got: bad ? 0 : 7 }, { id: 'nadi', max: 8, got: na === nb ? 0 : 8 }];
    const total = r.reduce((s, x) => s + x.got, 0);
    return { rows: r, total, bhakootCancel: bad && (LG === LB || m >= 4), nadiCancel: na === nb && ((gs === bs && gn !== bn) || (gn === bn && (gs !== bs || g.nak.pada !== b.nak.pada))) };
  }
  // periods good for both, else good for one and not strained for the other
  function together(a, b, def, from, to) {
    const seg = c => { const out = []; for (const m of c.dasha) for (const s of m.sub) if (s.end > from && s.start < to) out.push({ s: s.start, e: s.end, t: J.antarTone(c, m.lord, s.lord).tone, l: J.linked(c, s.lord, def) }); return out; };
    const A = seg(a), B = seg(b), out = [];
    for (const x of A) for (const y of B) {
      const s = Math.max(x.s, y.s, from), e = Math.min(x.e, y.e, to); if (e - s < 45 * DAY || x.t < 0 || y.t < 0) continue;
      const v = x.t + y.t + (x.l ? 0.6 : 0) + (y.l ? 0.6 : 0); if (v < 1.5) continue; out.push({ start: s, end: e, v });
    }
    const top = out.sort((p, q) => q.v - p.v || p.start - q.start).slice(0, 5).sort((p, q) => p.start - q.start), m = [];
    for (const w of top) { const l = m[m.length - 1]; if (l && w.start - l.end < 3 * DAY) { l.end = w.end; l.v = Math.max(l.v, w.v); } else m.push(Object.assign({}, w)); }
    return m;
  }
  const NAKS = [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26]; // Brihat Samhita ch. 100
  const elong = t => mod(J.lonAt('Mo', t) - J.lonAt('Su', t), 360);
  function newMoon(t, dir) { // nearest new moon before (-1) or after (+1) t
    const e = elong(t); let x = t + (dir < 0 ? -e : 360 - e) / 12.1907 * DAY;
    for (let k = 0; k < 6; k++) { const d = mod(elong(x) + 180, 360) - 180; x -= d / 12.1907 * DAY; }
    return x;
  }
  function season(t) { // null if marriages are held, else why not
    const s = J.signOf(J.lonAt('Su', t)); if ([3, 4, 5, 8, 11].includes(s)) return 'sun';
    const p = newMoon(t, -1), n = newMoon(t + 0.01 * DAY, 1), sp = J.signOf(J.lonAt('Su', p)), sn = J.signOf(J.lonAt('Su', n)), el = elong(t);
    if (sp === sn) return 'adhika';
    if ((sp === 2 && el >= 120) || (sp > 2 && sp < 6) || (sp === 6 && el < 120)) return 'chaturmas';
    const sep = q => Math.abs(mod(J.lonAt(q, t) - J.lonAt('Su', t) + 180, 360) - 180);
    if (sep('Ju') < 11) return 'guru'; const rv = mod(J.lonAt('Ve', t + DAY) - J.lonAt('Ve', t) + 180, 360) - 180 < 0; if (sep('Ve') < (rv ? 8 : 10)) return 'shukra';
    return null;
  }
  function clean(t) {
    const m = J.lonAt('Mo', t), s = J.lonAt('Su', t), el = mod(m - s, 360), ti = Math.floor(el / 12), k = Math.floor(el / 6), y = Math.floor(mod(m + s, 360) / (360 / 27));
    const n = J.nakOf(m).i; if (!NAKS.includes(n)) return null;
    if ([3, 8, 13].includes(ti % 15) || ti === 29) return null;       // rikta, amavasya
    if (y === 16 || y === 26) return null;                             // vyatipata, vaidhriti
    if (k >= 1 && k < 57 && (k - 1) % 7 === 6) return null;            // vishti
    return { n, sign: J.signOf(m), ti };
  }
  function dayWindows(sr, lat, lon) { // clean stretches between two sunrises
    const step = DAY / 72, out = []; let cur = null;
    for (let t = sr; t < sr + DAY - 1; t += step) {
      const c = clean(t + step / 2);
      if (c && cur && cur.n === c.n && cur.sign === c.sign) cur.end = t + step; else { if (cur) out.push(cur); cur = c ? { n: c.n, sign: c.sign, ti: c.ti, start: t, end: t + step } : null; }
    }
    if (cur) out.push(cur); return out.filter(w => w.end - w.start >= DAY / 16);
  }
  function days(from, to, lat, lon, a, b, max, off = J.IST) { // a groom, b bride (optional): adds their Moon and star strength
    const out = []; let d = Math.floor((from + off) / DAY) * DAY - off;
    for (; d < to && out.length < (max || 1e9); d += DAY) {
      if (season(d + DAY / 2)) continue; const sr = J.sunrise(d + DAY / 2, lat, lon); if (sr === null) continue;
      let W = dayWindows(sr, lat, lon); if (!W.length) continue;
      if (a && b) {
        const hs = (c, w) => mod(w.sign - c.signs.Mo, 12) + 1, tr = (c, w) => mod(w.n - c.pl.Mo.nak.i, 9);
        W = W.filter(w => ![4, 8, 12].includes(hs(a, w)) && ![4, 8, 12].includes(hs(b, w)) && ![2, 4, 6].includes(tr(a, w)) && ![2, 4, 6].includes(tr(b, w)));
        if (!W.length) continue;
      }
      const w = W.sort((p, q) => (q.end - q.start) - (p.end - p.start))[0], ls = []; let c = null;
      for (let t = w.start; t < w.end; t += DAY / 144) { const g = J.signOf(J.lagna(t, lat, lon)); if ([2, 5, 6].includes(g)) { if (c && c.g === g) c.end = t + DAY / 144; else { c = { g, start: t, end: t + DAY / 144 }; ls.push(c); } } else c = null; }
      let v = 0;
      if (a && b) { const f = (q, x) => mod(J.signOf(J.lonAt(q, w.start)) - x.signs.Mo, 12) + 1; v += [2, 5, 7, 9, 11].includes(f('Ju', b)) ? 1 : [4, 8, 12].includes(f('Ju', b)) ? -1 : 0; v += [3, 6, 10, 11].includes(f('Su', a)) ? 1 : [4, 8, 12].includes(f('Su', a)) ? -1 : 0; }
      out.push({ day: d, w, lagnas: ls.filter(x => x.end - x.start >= DAY / 72), v });
    }
    return out;
  }
  return { koota, together, days, season, VARNA, YONI, GANA, NADI };
});
