/* Past life: rules from Karma Vipaka Samhita, Brihat Jataka 25.14 and the Phaladeepika. Needs engine.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'), require('../test/astronomy.js'));
  else root.Past = factory(root.Jyotish, root.Astronomy);
})(typeof self !== 'undefined' ? self : this, function (J, A) {
  'use strict';
  const D2R = Math.PI / 180, n360 = x => ((x % 360) + 360) % 360, mod = (a, n) => ((a % n) + n) % n, gap = (a, b) => Math.abs(n360(a - b + 180) - 180);
  const { LORD, REL, EXALT, MOOLA, SEVEN, DAY } = J;

  /* the chart sign s seen by planet p: natural and temporary friendship together */
  function relation(p, s, signs) {
    const L = LORD[s]; if (L === p) return 'own';
    const n = REL[p].f.includes(L) ? 1 : REL[p].e.includes(L) ? -1 : 0, tmp = [2, 3, 4, 10, 11, 12].includes(J.houseFrom(signs[L], signs[p])) ? 1 : -1;
    return { 2: 'greatfriend', 1: 'friend', 0: 'neutral', '-1': 'enemy', '-2': 'greatenemy' }[n + tmp];
  }

  /* ---------- Shadbala of the Sun and Moon only (BPHS ch. 27), in virupas ---------- */
  const VAL = { own: 30, greatfriend: 22.5, friend: 15, neutral: 7.5, enemy: 3.75, greatenemy: 1.875 };
  const vargas = l => { const s = J.signOf(l), d = n360(l) % 30, odd = s % 2 === 0; return [s, (d < 15) === odd ? 4 : 3, (s + 4 * Math.floor(d / 10)) % 12, ((odd ? s : s + 6) + Math.floor(d * 7 / 30)) % 12, J.navamsa(l), (s + Math.floor(d / 2.5)) % 12, odd ? (d < 5 ? 0 : d < 10 ? 10 : d < 18 ? 8 : d < 25 ? 2 : 6) : (d < 5 ? 1 : d < 12 ? 5 : d < 20 ? 11 : d < 25 ? 9 : 7)]; };
  function drishti(p, x) { // aspect value of planet p on a point x degrees ahead
    if (x < 30 || x >= 300) return 0; const add = (a, b, v) => x >= a && x < b ? v : 0;
    const v = x < 60 ? (x - 30) / 2 : x < 90 ? x - 45 : x < 120 ? (120 - x) / 2 + 30 : x < 150 ? 150 - x : x < 180 ? 2 * (x - 150) : (300 - x) / 2;
    return v + (p === 'Sa' ? add(60, 90, 45) + add(270, 300, 45) : p === 'Ma' ? add(90, 120, 15) + add(210, 240, 15) : p === 'Ju' ? add(120, 150, 30) + add(240, 270, 30) : 0);
  }
  const WD = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'], HORA = ['Su', 'Ve', 'Me', 'Mo', 'Sa', 'Ju', 'Ma'];
  function strengths(c) {
    const { ms, lat, lon } = c.o, t = J.toTime(ms), ob = new A.Observer(lat, lon, 0), eps = A.e_tilt(t).tobl * D2R, ay = J.ayanamsa(t), ramc = n360(A.SiderealTime(t) * 15 + lon);
    const mc = n360(Math.atan2(Math.sin(ramc * D2R), Math.cos(ramc * D2R) * Math.cos(eps)) / D2R - A.e_tilt(t).dpsi / 3600 - ay);
    const off = c.o.off === undefined ? J.IST : c.o.off, rise = J.sunrise(ms, lat, lon), sr = x => A.SearchRiseSet(A.Body.Sun, ob, x[0], J.toTime(x[1]), 1.5);
    const S = {}, K = {}; // S totals, K the parts
    const fromNoon = gap(ramc, A.Equator(A.Body.Sun, t, ob, true, true).ra * 15) / 180; // 0 at true noon, 1 at true midnight
    let tri = null, vara = null, hora = null;
    if (rise !== null) {
      const st = sr([-1, rise]), set = st && st.date.getTime(), nx = set && sr([1, set]), next = nx && nx.date.getTime();
      if (set && next && set - rise < DAY && ms >= rise && ms <= next) tri = ms < set ? ['Me', 'Su', 'Sa'][Math.min(2, Math.floor(3 * (ms - rise) / (set - rise)))] : ['Mo', 'Ve', 'Ma'][Math.min(2, Math.floor(3 * (ms - set) / (next - set)))];
      const w = new Date(rise + off).getUTCDay(); vara = WD[w]; hora = HORA[(HORA.indexOf(vara) + Math.floor((ms - rise) / 3600000)) % 7];
    }
    const aha = 174 + Math.floor((ms + off - Date.UTC(1951, 11, 31)) / DAY), W2 = ['Tu', 'We', 'Th', 'Fr', 'Sa', 'Su', 'Mo'], day = k => ({ Tu: 'Ma', We: 'Me', Th: 'Ju', Fr: 'Ve', Sa: 'Sa', Su: 'Su', Mo: 'Mo' }[W2[mod(k, 7)]]);
    const abda = day(Math.floor(aha / 360) * 3 + 1), masa = day(Math.floor(aha / 30) * 2 + 1), sep = gap(c.pl.Mo.lon, c.pl.Su.lon), full = sep / 3;
    for (const p of ['Su', 'Mo']) {
      const l = c.pl[p].lon, V = vargas(l), k = K[p] = {}, odd = s => s % 2 === 0;
      k.uchcha = gap(l, EXALT[p][0] * 30 + EXALT[p][1] + 180) / 3;
      k.varga = V.reduce((a, s, i) => a + (i === 0 && s === MOOLA[p][0] ? 45 : VAL[relation(p, s, c.signs)]), 0);
      k.oja = (odd(V[0]) === (p === 'Su') ? 15 : 0) + (odd(V[4]) === (p === 'Su') ? 15 : 0);
      k.kendra = [60, 30, 15][(c.pl[p].house - 1) % 3];
      k.drek = Math.floor(l % 30 / 10) === (p === 'Su' ? 0 : 2) ? 15 : 0;
      k.dig = gap(l, p === 'Su' ? mc + 180 : mc) / 3;
      k.nato = 60 * (p === 'Su' ? 1 - fromNoon : fromNoon);
      k.paksha = p === 'Su' ? 60 - full : 2 * (c.waxing ? full : 60 - full);
      k.tri = tri === p ? 60 : 0; k.abda = abda === p ? 15 : 0; k.masa = masa === p ? 30 : 0; k.vara = vara === p ? 45 : 0; k.hora = hora === p ? 60 : 0;
      const dec = Math.asin(Math.sin(23.45 * D2R) * Math.sin((l + ay) * D2R)) / D2R;
      k.ayana = p === 'Su' ? 2 * (24 + dec) * 1.25 : (24 - dec) * 1.25;
      k.nais = p === 'Su' ? 60 : 360 / 7;
      k.drik = SEVEN.filter(q => q !== p).reduce((a, q) => a + (c.benefic(q) ? 1 : -1) * drishti(q, n360(l - c.pl[q].lon)), 0) / 4;
      S[p] = Object.values(k).reduce((a, b) => a + b, 0);
    }
    return { Su: S.Su, Mo: S.Mo, parts: K };
  }

  /* ---------- Brihat Jataka 25.14: the world one came from ---------- */
  const WORLD = { Ju: 'deva', Mo: 'pitri', Ve: 'pitri', Su: 'tiryak', Ma: 'tiryak', Me: 'naraka', Sa: 'naraka' };
  const drekLord = l => LORD[(J.signOf(l) + 4 * Math.floor(n360(l) % 30 / 10)) % 12];
  function worldBy(c, p) {
    const L = drekLord(c.pl[p].lon), s = c.signs[L], e = EXALT[L][0];
    return { by: p, lord: L, world: WORLD[L], rank: s === e ? 'high' : s === (e + 6) % 12 ? 'low' : 'mid' };
  }
  function world(c) { // one answer, or both when the Sun and Moon are within a twentieth of each other
    const s = strengths(c), first = s.Su >= s.Mo ? 'Su' : 'Mo', a = worldBy(c, first), b = worldBy(c, first === 'Su' ? 'Mo' : 'Su');
    const close = Math.abs(s.Su - s.Mo) < 0.05 * Math.max(s.Su, s.Mo);
    return close && (a.world !== b.world || a.rank !== b.rank) ? [a, b] : [a];
  }

  /* ---------- Phaladeepika: past birth from the lord of the ninth, next birth from the lord of the fifth (14.24-29) ---------- */
  const PRISHTA = [0, 1, 3, 8, 9]; // signs that rise back first (1.8)
  const LOW = ['debilitated', 'enemy', 'greatenemy'], TOP = ['exalted', 'moola', 'own'], ALL9 = SEVEN.concat('Ra', 'Ke'), BADH = [6, 8, 12];
  function birthOf(c, p) { // p rules the ninth (last birth) or the fifth (next birth)
    const Lg = c.lordOf(1), q = c.pl[p], s = q.sign, dig = q.dig;
    const stand = s === EXALT[p][0] ? 'high' : LOW.includes(dig) ? (dig === 'debilitated' ? 'low' : 'enemy') : dig === 'neutral' ? 'neutral' : TOP.includes(dig) ? 'own' : 'friend';
    const place = stand === 'high' ? 'gods' : stand === 'low' || stand === 'enemy' ? 'far' : { Ju: 'arya', Ve: 'river', Mo: 'river', Me: 'holy', Sa: 'foreign', Su: 'hills', Ma: 'kikata' }[p];
    const fixed = s % 3 === 1 || q.d9 % 3 === 1, down = mod(s - (c.signs.Su - 1), 4) === 1, bad = ALL9.some(x => x !== p && c.signs[x] === s && !c.benefic(x));
    const r = s === (EXALT[Lg][0] + 6) % 12 ? 'low' : s === EXALT[Lg][0] ? 'high' : { own: 'own', friend: 'friend', greatfriend: 'friend', neutral: 'neutral', enemy: 'enemy', greatenemy: 'enemy' }[relation(Lg, s, c.signs)];
    const plant = fixed && PRISHTA.includes(s) && down && bad;
    return { lord: p, sign: s, stand, place, dir: s % 4, form: plant ? 'plant' : ['high', 'own', 'friend'].includes(r) ? 'human' : r === 'neutral' ? 'animal' : 'bird', why: plant ? 'plant' : r };
  }
  const weak = (c, p) => { const q = c.pl[p]; return BADH.includes(q.house) || q.combust || LOW.includes(q.dig); }; // badly placed (2.36)
  function merit(c) { // the ninth house, named past fortune and good deeds (1.14), judged by 15.1-5
    const L = c.lordOf(9), q = c.pl[L], sits = ALL9.filter(p => c.pl[p].house === 9), sees = c.aspecting(9).filter(p => p !== L), good = p => c.benefic(p);
    const helped = sits.concat(sees).some(p => p !== L && good(p)), lordHelped = SEVEN.some(p => p !== L && good(p) && (c.signs[p] === q.sign || c.aspecting(q.house).includes(p)));
    const why = q.house === 8 || q.combust || LOW.includes(q.dig) ? (lordHelped ? '' : 'lord') : '';
    const why2 = (BADH.includes(q.house) || sits.some(p => p !== L && BADH.some(h => c.lordOf(h) === p))) && !helped ? 'house' : '';
    const own = q.house === 9 || c.aspecting(9).includes(L), hurt = sits.concat(sees).some(p => p !== L && !good(p));
    return { state: why || why2 ? 'lost' : (helped || own) && !hurt && !weak(c, L) ? 'whole' : 'part', verse: why ? '15.3' : why2 ? '15.5' : '15.1', lord: L, sits, help: ALL9.filter(p => p === L ? own : good(p) && (sits.includes(p) || sees.includes(p))), harm: ALL9.filter(p => p === L ? weak(c, L) : sits.includes(p) && BADH.some(h => c.lordOf(h) === p) || !good(p) && (sits.includes(p) || sees.includes(p))) };
  }
  function debts(c) { // wrongs of past births that show in the fifth house (12.19-23)
    const L = c.lordOf(5), out = [];
    for (const p of SEVEN) { const at = c.pl[p].house === 5; if ((p === L && weak(c, p)) || (at && p !== L && (weak(c, p) || BADH.some(h => c.lordOf(h) === p)))) out.push(p); }
    for (const p of ['Ra', 'Ke']) if (c.pl[p].house === 5 || c.signs[p] === c.signs[L]) out.push(p);
    return out;
  }
  function payback(c) { // the period of the lord of the twelfth: 20.13 when well placed, 20.20 when not
    const L = c.lordOf(12), q = c.pl[L], m = c.dasha.find(x => x.lord === L), ok = !q.combust && (TOP.includes(q.dig) || q.retro) || !weak(c, L);
    return { lord: L, ok, start: Math.max(m.start, c.o.ms), end: m.end, far: m.start - c.o.ms > 100 * 365.25 * DAY };
  }
  function after(c) { // where one goes after this life (14.22-23)
    const L = c.lordOf(12), q = c.pl[L], mate = ALL9.filter(p => p !== L && c.signs[p] === q.sign), ben = p => p === 'Ju' || p === 'Ve' || SEVEN.includes(p) && c.benefic(p);
    const up = q.sign === EXALT[L][0] ? 'high' : TOP.includes(q.dig) ? 'own' : ['friend', 'greatfriend'].includes(q.dig) ? 'friend' : ben(LORD[q.d9]) ? 'varga' : mate.some(ben) ? 'mate' : '';
    const WHERE = { Su: 'kailasa', Mo: 'kailasa', Ve: 'svarga', Ma: 'earth', Me: 'vaikuntha', Sa: 'yama', Ju: 'brahma', Ra: 'isles', Ke: 'hell' };
    return { lord: L, up, worlds: ALL9.filter(p => p !== L && (mate.includes(p) || c.pl[p].house === 12)).map(p => [p, WHERE[p]]) };
  }
  function ninth(c) {
    if (c.lagLon === null) return null;
    const N = c.lordOf(9), F = c.lordOf(5);
    return { rise: c.lordOf(1), past: birthOf(c, N), next: birthOf(c, F), home: c.signs[N] === c.signs[F], merit: merit(c), debts: debts(c), pay: payback(c), after: after(c) };
  }

  /* ---------- the Moon's quarter of a birth star, and when it changes ---------- */
  const QW = 360 / 108, quarter = l => Math.floor(n360(l) / QW) % 108;
  function quarters(a, b) { // each quarter the Moon crossed between two moments
    const f = t => quarter(J.lonAt('Mo', t)), out = []; let st = a, v = f(a);
    for (let t = a; t < b; t += 3600000) { const u = Math.min(b, t + 3600000), w = f(u); if (w !== v) { let lo = t, hi = u; while (hi - lo > 1000) { const m = (lo + hi) / 2; f(m) === v ? lo = m : hi = m; } out.push({ q: v, start: st, end: hi }); st = hi; v = w; } }
    if (b - st > 1000 || !out.length) out.push({ q: v, start: st, end: b }); const keep = out.filter(x => x.end - x.start > 60000); return keep.length ? keep : out; // slivers under a minute are rounding
  }
  const beside = l => { const x = n360(l) % QW; return x < 0.1 ? mod(quarter(l) - 1, 108) : QW - x < 0.1 ? (quarter(l) + 1) % 108 : null; }; // within about ten minutes of the next quarter
  return { relation, strengths, world, worldBy, drekLord, birthOf, ninth, quarter, quarters, beside, vargas, drishti };
});
