/* Sidereal (Lahiri) Jyotish calculations. Needs astronomy-engine as `A`. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../test/astronomy.js'));
  else root.Jyotish = factory(root.Astronomy);
})(typeof self !== 'undefined' ? self : this, function (A) {
  'use strict';
  const DAY = 86400000, IST = 330 * 60000, D2R = Math.PI / 180;
  const n360 = x => ((x % 360) + 360) % 360;
  const mod = (a, n) => ((a % n) + n) % n;
  const PL = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'];
  const SEVEN = PL.slice(0, 7);
  const BODY = { Su: 'Sun', Ma: 'Mars', Me: 'Mercury', Ju: 'Jupiter', Ve: 'Venus', Sa: 'Saturn' };
  const LORD = ['Ma', 'Ve', 'Me', 'Mo', 'Su', 'Me', 'Ve', 'Ma', 'Ju', 'Sa', 'Sa', 'Ju'];
  const NAK_LORD = ['Ke', 'Ve', 'Su', 'Mo', 'Ma', 'Ra', 'Ju', 'Sa', 'Me'];
  const YEARS = { Ke: 7, Ve: 20, Su: 6, Mo: 10, Ma: 7, Ra: 18, Ju: 16, Sa: 19, Me: 17 };
  const EXALT = { Su: [0, 10], Mo: [1, 3], Ma: [9, 28], Me: [5, 15], Ju: [3, 5], Ve: [11, 27], Sa: [6, 20] };
  // moolatrikona: sign, from, to
  const MOOLA = { Su: [4, 0, 20], Mo: [1, 3, 30], Ma: [0, 0, 12], Me: [5, 15, 20], Ju: [8, 0, 10], Ve: [6, 0, 15], Sa: [10, 0, 20] };
  const REL = {
    Su: { f: ['Mo', 'Ma', 'Ju'], e: ['Ve', 'Sa'] }, Mo: { f: ['Su', 'Me'], e: [] },
    Ma: { f: ['Su', 'Mo', 'Ju'], e: ['Me'] }, Me: { f: ['Su', 'Ve'], e: ['Mo'] },
    Ju: { f: ['Su', 'Mo', 'Ma'], e: ['Me', 'Ve'] }, Ve: { f: ['Me', 'Sa'], e: ['Su', 'Mo'] },
    Sa: { f: ['Me', 'Ve'], e: ['Su', 'Mo', 'Ma'] }
  };
  const DIGBALA = { Me: 1, Ju: 1, Su: 10, Ma: 10, Sa: 7, Mo: 4, Ve: 4 };

  const T = t => t.tt / 36525;
  // Lahiri (Chitrapaksha), fixed by the Calendar Reform Committee; mean value,
  // carried by IAU 2006 general precession. Nutation is removed separately.
  function ayanamsa(t) { const c = T(t); return 23.857092 + (5028.796195 * c + 1.1054348 * c * c) / 3600; }
  const nut = t => A.e_tilt(t);
  function toTime(ms) { return A.MakeTime(new Date(ms)); }
  function meanNode(t) {
    const c = T(t);
    return n360(125.0445479 - 1934.1362891 * c + 0.0020754 * c * c + c * c * c / 467441);
  }
  function lonAtReal(p, ms) {
    const t = toTime(ms), ay = ayanamsa(t), dpsi = nut(t).dpsi / 3600;
    if (p === 'Ra') return n360(meanNode(t) - ay);
    if (p === 'Ke') return n360(meanNode(t) + 180 - ay);
    let trop;
    if (p === 'Mo') trop = A.EclipticGeoMoon(t).lon;
    else trop = A.Ecliptic(A.GeoVector(A.Body[BODY[p]], t, true)).elon;
    return n360(trop - dpsi - ay);
  }
  const lonAt = lonAtReal;
  function lagna(ms, lat, lon) {
    const t = toTime(ms), e = nut(t), eps = e.tobl * D2R;
    const ramc = n360(A.SiderealTime(t) * 15 + lon) * D2R, ph = lat * D2R;
    const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(ph) * Math.sin(eps))) / D2R;
    return n360(asc - e.dpsi / 3600 - ayanamsa(t));
  }
  const signOf = l => Math.floor(n360(l) / 30) % 12;
  const nakOf = l => { const x = n360(l) / (360 / 27); const i = Math.min(26, Math.floor(x)); return { i, pada: Math.min(4, Math.floor((x - i) * 4) + 1), frac: x - i }; };
  const navamsa = l => Math.floor(n360(l) / (10 / 3) + 1e-9) % 12;
  function dasamsa(l) { const s = signOf(l), k = Math.floor((n360(l) % 30) / 3); return ((s % 2 === 0 ? s : s + 8) + k) % 12; }
  const houseFrom = (s, ref) => mod(s - ref, 12) + 1;

  function dignity(p, lon, signs) {
    if (p === 'Ra' || p === 'Ke') return 'node';
    const s = signOf(lon), d = n360(lon) % 30, ex = EXALT[p], m = MOOLA[p];
    if (s === (ex[0] + 6) % 12) return 'debilitated';
    if (p === 'Me' && s === 5) return d < 15 ? 'exalted' : d < 20 ? 'moola' : 'own';
    if (p === 'Mo' && s === 1) return d < 3 ? 'exalted' : 'moola';
    if (s === ex[0]) return 'exalted';
    if (s === m[0] && d >= m[1] && d < m[2]) return 'moola';
    if (LORD[s] === p) return 'own';
    const L = LORD[s];
    const nat = REL[p].f.includes(L) ? 1 : REL[p].e.includes(L) ? -1 : 0;
    const h = houseFrom(signs[L], s);
    const tmp = [2, 3, 4, 10, 11, 12].includes(h) ? 1 : -1;
    return { 2: 'greatfriend', 1: 'friend', 0: 'neutral', '-1': 'enemy', '-2': 'greatenemy' }[nat + tmp];
  }
  const ORB = { Mo: 12, Ma: 17, Me: 14, Ju: 11, Ve: 10, Sa: 15 };
  const ORB_R = { Me: 12, Ve: 8 };

  const AV = { // Ashtakavarga: contributor order Su Mo Ma Me Ju Ve Sa Lagna
    Su: ['1,2,4,7,8,9,10,11', '3,6,10,11', '1,2,4,7,8,9,10,11', '3,5,6,9,10,11,12', '5,6,9,11', '6,7,12', '1,2,4,7,8,9,10,11', '3,4,6,10,11,12'],
    Mo: ['3,6,7,8,10,11', '1,3,6,7,9,10,11', '2,3,5,6,10,11', '1,3,4,5,7,8,10,11', '1,2,4,7,8,10,11', '3,4,5,7,9,10,11', '3,5,6,11', '3,6,10,11'],
    Ma: ['3,5,6,10,11', '3,6,11', '1,2,4,7,8,10,11', '3,5,6,11', '6,10,11,12', '6,8,11,12', '1,4,7,8,9,10,11', '1,3,6,10,11'],
    Me: ['5,6,9,11,12', '2,4,6,8,10,11', '1,2,4,7,8,9,10,11', '1,3,5,6,9,10,11,12', '6,8,11,12', '1,2,3,4,5,8,9,11', '1,2,4,7,8,9,10,11', '1,2,4,6,8,10,11'],
    Ju: ['1,2,3,4,7,8,9,10,11', '2,5,7,9,11', '1,2,4,7,8,10,11', '1,2,4,5,6,9,10,11', '1,2,3,4,7,8,10,11', '2,5,6,9,10,11', '3,5,6,12', '1,2,4,5,6,7,9,10,11'],
    Ve: ['8,11,12', '1,2,3,4,5,8,9,11,12', '3,4,6,9,11,12', '3,5,6,9,11', '5,8,9,10,11', '1,2,3,4,5,8,9,10,11', '3,4,5,8,9,10,11', '1,2,3,4,5,8,9,11'],
    Sa: ['1,2,4,7,8,10,11', '3,6,11', '3,5,6,10,11,12', '6,8,9,10,11,12', '5,6,11,12', '6,11,12', '3,5,6,11', '1,3,4,6,10,11']
  };
  function ashtakavarga(signs, lag) {
    const bav = {}, sav = Array(12).fill(0);
    for (const p of SEVEN) {
      bav[p] = Array(12).fill(0);
      AV[p].forEach((str, i) => {
        const from = i < 7 ? signs[SEVEN[i]] : lag;
        str.split(',').forEach(h => { const s = (from + (+h) - 1) % 12; bav[p][s]++; sav[s]++; });
      });
    }
    return { bav, sav };
  }
  function aspectsHouse(p) { return p === 'Ma' ? [4, 7, 8] : p === 'Ju' ? [5, 7, 9] : p === 'Sa' ? [3, 7, 10] : (p === 'Ra' || p === 'Ke') ? [] : [7]; }

  function sunrise(ms, lat, lon) { // sunrise at or before ms
    const o = new A.Observer(lat, lon, 0);
    const r = A.SearchRiseSet(A.Body.Sun, o, +1, toTime(ms), -1.5);
    return r ? r.date.getTime() : null;
  }
  function panchang(ms, lat, lon, off) {
    const s = lonAt('Su', ms), m = lonAt('Mo', ms), el = n360(m - s);
    const k = Math.floor(el / 6); // 0..59
    const kar = k === 0 ? 10 : k >= 57 ? k - 50 : (k - 1) % 7; // 0-6 movable, 7 Shakuni 8 Chatushpada 9 Naga 10 Kimstughna
    const sr = sunrise(ms, lat, lon);
    const ref = sr === null ? ms : sr;
    return { tithi: Math.floor(el / 12), nak: nakOf(m), yoga: Math.floor(n360(s + m) / (360 / 27)) % 27, karana: kar, vara: new Date(ref + (off === undefined ? IST : off)).getUTCDay(), sunrise: sr, elong: el };
  }

  const YR = 365.25 * DAY, ORDER = NAK_LORD;
  function subPeriods(lord, start, len) {
    const out = []; let i = ORDER.indexOf(lord), t = start;
    for (let k = 0; k < 9; k++) { const l = ORDER[(i + k) % 9], d = len * YEARS[l] / 120; out.push({ lord: l, start: t, end: t + d }); t += d; }
    return out;
  }
  function vimshottari(moonLon, birth) {
    const n = nakOf(moonLon); let i = n.i % 9, t = birth - n.frac * YEARS[ORDER[i]] * YR; const out = [];
    for (let k = 0; k < 9; k++) {
      const l = ORDER[(i + k) % 9], len = YEARS[l] * YR;
      out.push({ lord: l, start: t, end: t + len, sub: subPeriods(l, t, len) }); t += len;
    }
    return out;
  }
  function dashaAt(d, ms) {
    const m = d.find(x => ms >= x.start && ms < x.end); if (!m) return null;
    const a = m.sub.find(x => ms >= x.start && ms < x.end) || m.sub[8];
    const p = subPeriods(a.lord, a.start, a.end - a.start).find(x => ms >= x.start && ms < x.end);
    return { m, a, p };
  }

  // Times when planet p changes sign between two dates.
  function ingresses(p, from, to, step) {
    const out = []; let t = from, s = signOf(lonAt(p, t));
    while (t < to) {
      const u = Math.min(to, t + step), s2 = signOf(lonAt(p, u));
      if (s2 !== s) {
        let lo = t, hi = u; while (hi - lo > 60000) { const m = (lo + hi) / 2; if (signOf(lonAt(p, m)) === s) lo = m; else hi = m; }
        out.push({ t: hi, from: s, to: s2 }); s = s2;
      }
      t = u;
    }
    return out;
  }
  function sadeSati(moonSign, birth, years) {
    const end = birth + years * YR, ing = ingresses('Sa', birth, end, 8 * DAY);
    const seg = []; let st = birth, s = signOf(lonAt('Sa', birth));
    for (const g of ing.concat([{ t: end, to: -1 }])) { seg.push({ s, start: st, end: g.t }); st = g.t; s = g.to; }
    const phase = x => { const h = houseFrom(x, moonSign); return h === 12 ? 1 : h === 1 ? 2 : h === 2 ? 3 : 0; };
    const runs = [];
    for (const g of seg) {
      const ph = phase(g.s); if (!ph) continue; const last = runs[runs.length - 1];
      if (last && g.start - last.end < 400 * DAY) { last.end = g.end; last.parts.push({ ph, start: g.start, end: g.end }); }
      else runs.push({ start: g.start, end: g.end, parts: [{ ph, start: g.start, end: g.end }] });
    }
    return runs;
  }

  function chart(o) { // {ms, lat, lon, timeKnown}; o.fixed gives positions directly
    const lonAt = o.fixed ? p => o.fixed.lon[p] : lonAtReal;
    const pl = {}, signs = {};
    for (const p of PL) {
      const l = lonAt(p, o.ms); let sp = lonAt(p, o.ms + 6 * 3600000) - lonAt(p, o.ms - 6 * 3600000);
      sp = ((sp + 540) % 360) - 180;
      pl[p] = { id: p, lon: l, sign: signOf(l), deg: l % 30, speed: sp * 2, retro: o.fixed ? o.fixed.retro.includes(p) : p !== 'Ra' && p !== 'Ke' && sp < 0, nak: nakOf(l), d9: navamsa(l), d10: dasamsa(l) };
      signs[p] = pl[p].sign;
    }
    const lagLon = o.fixed ? o.fixed.lag : o.timeKnown ? lagna(o.ms, o.lat, o.lon) : null;
    const ref = o.timeKnown ? signOf(lagLon) : signs.Mo;
    for (const p of PL) {
      const q = pl[p]; q.house = houseFrom(q.sign, ref); q.dig = dignity(p, q.lon, signs);
      q.fromMoon = houseFrom(q.sign, signs.Mo);
      const orb = (q.retro && ORB_R[p]) || ORB[p];
      const sep = Math.abs(((q.lon - pl.Su.lon + 540) % 360) - 180);
      q.combust = !!orb && sep < orb; q.vargottama = q.sign === q.d9;
      q.dig_bala = o.timeKnown && DIGBALA[p] === q.house;
      q.rules = []; for (let h = 1; h <= 12; h++) if (LORD[(ref + h - 1) % 12] === p) q.rules.push(h);
    }
    const c = { o, pl, signs, ref, lagLon, lag9: lagLon === null ? null : navamsa(lagLon), lag10: lagLon === null ? null : dasamsa(lagLon) };
    c.waxing = n360(pl.Mo.lon - pl.Su.lon) < 180;
    // benefic / malefic by nature: Moon by paksha, Mercury by company
    const mel = ['Su', 'Ma', 'Sa', 'Ra', 'Ke'];
    c.benefic = p => p === 'Ju' || p === 'Ve' ? true : mel.includes(p) ? false : p === 'Mo' ? c.waxing : !PL.some(x => x !== 'Me' && signs[x] === signs.Me && (mel.includes(x)));
    c.lordOf = h => LORD[(ref + h - 1) % 12];
    c.inHouse = h => PL.filter(p => pl[p].house === h);
    c.aspecting = h => PL.filter(p => aspectsHouse(p).some(a => mod(pl[p].house + a - 2, 12) + 1 === h));
    c.av = o.timeKnown ? ashtakavarga(signs, ref) : null;
    c.panchang = o.fixed ? null : panchang(o.ms, o.lat, o.lon, o.off);
    c.dasha = vimshottari(pl.Mo.lon, o.ms);
    c.yogas = yogas(c); c.areas = []; for (let h = 1; h <= 12; h++) c.areas.push(judge(c, h));
    return c;
  }

  const DIG_SCORE = { exalted: 3, moola: 2.5, own: 2, greatfriend: 1.5, friend: 1, neutral: 0, enemy: -1, greatenemy: -1.5, debilitated: -2.5, node: 0 };
  function strength(c, p) { // small readable standing, not Shadbala
    const q = c.pl[p]; let s = DIG_SCORE[q.dig];
    const nb = c.yogas ? c.yogas.some(y => y.id === 'neecha' && y.p === p) : false;
    if (nb) s = 1;
    if (q.retro) s += 1; if (q.combust) s -= 1.5; if (q.vargottama) s += 1; if (q.dig_bala) s += 1;
    return s;
  }
  function judge(c, h) {
    const L = c.lordOf(h), q = c.pl[L]; let s = 0;
    s += strength(c, L);
    s += [1, 4, 5, 7, 9, 10].includes(q.house) ? 1.5 : [2, 11].includes(q.house) ? 1 : q.house === 3 ? 0 : q.house === h ? 1 : -1.5;
    for (const p of c.inHouse(h)) {
      if (p === L) continue;
      if (c.benefic(p)) s += 1; else s += [3, 6, 11].includes(h) ? 1 : -1;
    }
    for (const p of c.aspecting(h)) s += p === L ? 1 : c.benefic(p) ? 0.75 : -0.5;
    const b = c.av ? c.av.sav[(c.ref + h - 1) % 12] : null;
    if (b !== null) s += (b - 28) / 4;
    return { h, score: s, lord: L, bindu: b, verdict: s >= 3 ? 'strong' : s <= 0 ? 'strain' : 'mixed' };
  }

  function yogas(c) {
    const Y = [], pl = c.pl, known = c.o.timeKnown, h = (a, b) => houseFrom(pl[a].sign, pl[b].sign);
    const add = (id, name, tone, data) => Y.push(Object.assign({ id, name, tone }, data));
    const KEN = [1, 4, 7, 10], TRI = [1, 5, 9];
    if (known) {
      [['Ma', 'Ruchaka'], ['Me', 'Bhadra'], ['Ju', 'Hamsa'], ['Ve', 'Malavya'], ['Sa', 'Sasa']].forEach(([p, n]) => {
        if (KEN.includes(pl[p].house) && ['exalted', 'moola', 'own'].includes(pl[p].dig)) add(n.toLowerCase(), n + ' yoga', 1, { p });
      });
    }
    if (KEN.includes(h('Mo', 'Ju'))) add('gaja', 'Gajakesari yoga', 1, {});
    const star = ['Ma', 'Me', 'Ju', 'Ve', 'Sa'];
    const m2 = star.filter(p => pl[p].fromMoon === 2), m12 = star.filter(p => pl[p].fromMoon === 12);
    if (m2.length && m12.length) add('duru', 'Durudhara yoga', 1, { ps: m2.concat(m12) });
    else if (m2.length) add('suna', 'Sunapha yoga', 1, { ps: m2 });
    else if (m12.length) add('anap', 'Anapha yoga', 1, { ps: m12 });
    else {
      const saved = star.some(p => KEN.includes(pl[p].fromMoon)) || (known && KEN.includes(pl.Mo.house));
      add(saved ? 'kemx' : 'kema', saved ? 'Kemadruma, cancelled' : 'Kemadruma yoga', saved ? 0 : -1, {});
    }
    const fs = p => houseFrom(pl[p].sign, pl.Su.sign), s2 = star.filter(p => fs(p) === 2), s12 = star.filter(p => fs(p) === 12);
    if (s2.length && s12.length) { const ps = s2.concat(s12), x = ps.every(p => !c.benefic(p)); add(x ? 'ubham' : 'ubha', x ? 'Ubhayachari yoga, malefic' : 'Ubhayachari yoga', x ? -1 : 1, { ps }); }
    else if (s2.length) { const x = s2.every(p => !c.benefic(p)); add(x ? 'vesim' : 'vesi', x ? 'Vesi yoga, malefic' : 'Vesi yoga', x ? -1 : 1, { ps: s2 }); }
    else if (s12.length) { const x = s12.every(p => !c.benefic(p)); add(x ? 'vasim' : 'vasi', x ? 'Vasi yoga, malefic' : 'Vasi yoga', x ? -1 : 1, { ps: s12 }); }
    if (pl.Su.sign === pl.Me.sign) add('budha', 'Budha-Aditya yoga', 1, {});
    if (pl.Mo.sign === pl.Ma.sign) add('chma', 'Chandra-Mangala yoga', 0, {});
    const ben = ['Me', 'Ju', 'Ve'];
    if (ben.every(p => [6, 7, 8].includes(pl[p].fromMoon))) add('adhi', 'Adhi yoga', 1, {});
    if ([6, 8, 12].includes(h('Mo', 'Ju'))) { const x = known && KEN.includes(pl.Mo.house); add(x ? 'sakx' : 'saka', x ? 'Sakata yoga, cancelled' : 'Sakata yoga', x ? 0 : -1, {}); }
    const am = ben.filter(p => c.benefic(p) && (pl[p].fromMoon === 10 || (known && pl[p].house === 10)));
    if (am.length) add('amala', 'Amala yoga', 1, { ps: am });
    if (ben.every(p => [3, 6, 10, 11].includes(pl[p].fromMoon)) || (known && ben.every(p => [3, 6, 10, 11].includes(pl[p].house)))) add('vasu', 'Vasumati yoga', 1, {});
    // Neecha bhanga
    for (const p of SEVEN) if (pl[p].dig === 'debilitated') {
      const disp = LORD[pl[p].sign], exl = Object.keys(EXALT).find(x => EXALT[x][0] === pl[p].sign), own = LORD[EXALT[p][0]];
      const ok = x => x && x !== p && (KEN.includes(pl[x].fromMoon) || (known && KEN.includes(pl[x].house)));
      if (ok(disp) || ok(exl) || ok(own)) add('neecha', 'Neecha bhanga: ' + p, 1, { p });
    }
    if (known) {
      const link = (a, b) => {
        if (pl[a].sign === pl[b].sign) return 'together';
        if (LORD[pl[a].sign] === b && LORD[pl[b].sign] === a) return 'in exchange';
        const see = (x, y) => aspectsHouse(x).includes(houseFrom(pl[y].sign, pl[x].sign));
        return see(a, b) && see(b, a) ? 'in mutual aspect' : null;
      };
      const seen = {};
      const L9 = c.lordOf(9), L10 = c.lordOf(10);
      if (L9 === L10) add('yk', 'Yogakaraka', 1, { p: L9, hs: [9, 10] });
      else { const k = link(L9, L10); if (k) { add('dharma', 'Dharma-Karmadhipati yoga', 1, { ps: [L9, L10], how: k }); seen[[L9, L10].sort()] = 1; } }
      for (const p of SEVEN) { const r = pl[p].rules; if (r.some(x => [4, 7, 10].includes(x)) && r.some(x => [5, 9].includes(x)) && !(L9 === L10 && p === L9)) add('yk', 'Yogakaraka', 1, { p, hs: r }); }
      for (const k of [1, 4, 7, 10]) for (const t of [5, 9]) {
        const a = c.lordOf(k), b = c.lordOf(t), key = [a, b].sort(); if (a === b || seen[key]) continue;
        const how = link(a, b); if (how) { seen[key] = 1; add('raja', 'Raja yoga', 1, { ps: [a, b], hs: [k, t], how }); }
      }
      const ds = {};
      for (const [x, y] of [[2, 11], [2, 5], [2, 9], [11, 5], [11, 9]]) {
        const a = c.lordOf(x), b = c.lordOf(y), key = [a, b].sort(); if (a === b || ds[key]) continue;
        const how = link(a, b); if (how) { ds[key] = 1; const v = [5, 9].some(n => c.lordOf(n) === a || c.lordOf(n) === b); add(v ? 'dhana' : 'dhanat', v ? 'Dhana yoga' : 'Dhana yoga (2nd and 11th)', v ? 1 : 0, { ps: [a, b], hs: [x, y], how }); }
      }
      [[6, 'Harsha'], [8, 'Sarala'], [12, 'Vimala']].forEach(([x, n]) => { if ([6, 8, 12].includes(pl[c.lordOf(x)].house)) add(n.toLowerCase(), n + ' yoga', 1, { p: c.lordOf(x) }); });
      const done = {};
      for (let a = 1; a <= 12; a++) for (let b = a + 1; b <= 12; b++) {
        const x = c.lordOf(a), y = c.lordOf(b); if (x === y || done[a + '-' + b]) continue;
        if (pl[x].house === b && pl[y].house === a) {
          const bad = [6, 8, 12].includes(a) || [6, 8, 12].includes(b), kh = a === 3 || b === 3;
          add(bad ? 'dainya' : kh ? 'khala' : 'maha', (bad ? 'Dainya' : kh ? 'Khala' : 'Maha') + ' exchange', bad ? -1 : kh ? 0 : 1, { hs: [a, b], ps: [x, y] });
        }
      }
      const good = [1, 2, 4, 5, 7, 9, 10];
      if (ben.every(p => good.includes(pl[p].house)) && ['exalted', 'moola', 'own', 'friend', 'greatfriend'].includes(pl.Ju.dig)) add('saras', 'Saraswati yoga', 1, {});
      if ([L9, 'Ve'].every(p => ['exalted', 'moola', 'own'].includes(pl[p].dig) && KEN.concat(TRI).includes(pl[p].house))) add('laksh', 'Lakshmi yoga', 1, { p: L9 });
    }
    // Mangal dosha
    const dh = [1, 2, 4, 7, 8, 12], fromL = known && dh.includes(pl.Ma.house), fromM = dh.includes(pl.Ma.fromMoon);
    if (fromL || fromM) { // BPHS 80.47-49 counts from the Lagna only, without the 2nd, and a benefic joining or aspecting lifts it
      const by = fromL && pl.Ma.house !== 2, ben = SEVEN.some(p => p !== 'Ma' && c.benefic(p) && (pl[p].sign === pl.Ma.sign || aspectsHouse(p).includes(houseFrom(pl.Ma.sign, pl[p].sign))));
      const k = !by ? 't' : ben ? 'c' : ''; add('mangal' + k, 'Mangal dosha' + { t: ', by later custom', c: ', cancelled', '': '' }[k], k ? 0 : -1, { fromL, fromM });
    }
    // Kaal Sarpa: all seven strictly on one side of the node axis
    const side = SEVEN.map(p => n360(pl[p].lon - pl.Ra.lon) < 180);
    if (side.every(Boolean) || side.every(x => !x)) add('kaal', 'Kaal Sarpa', 0, {});
    return Y;
  }

  const GOOD = { Su: [3, 6, 10, 11], Mo: [1, 3, 6, 7, 10, 11], Ma: [3, 6, 11], Me: [2, 4, 6, 8, 10, 11], Ju: [2, 5, 7, 9, 11], Ve: [1, 2, 3, 4, 5, 8, 9, 11, 12], Sa: [3, 6, 11], Ra: [3, 6, 10, 11], Ke: [3, 6, 10, 11] };
  const VEDHA = { Su: { 3: 9, 6: 12, 10: 4, 11: 5 }, Mo: { 1: 5, 3: 9, 6: 12, 7: 2, 10: 4, 11: 8 }, Ma: { 3: 12, 6: 9, 11: 5 }, Me: { 2: 5, 4: 3, 6: 9, 8: 1, 10: 8, 11: 12 }, Ju: { 2: 12, 5: 4, 7: 3, 9: 10, 11: 8 }, Ve: { 1: 8, 2: 7, 3: 1, 4: 10, 5: 9, 8: 5, 9: 11, 11: 6, 12: 3 }, Sa: { 3: 12, 6: 9, 11: 5 }, Ra: {}, Ke: {} };
  function transits(c, ms) {
    const s = {}; for (const p of PL) s[p] = signOf(lonAt(p, ms));
    const m = c.signs.Mo;
    const list = PL.map(p => {
      const h = houseFrom(s[p], m), good = GOOD[p].includes(h), v = good ? VEDHA[p][h] : null;
      const ex = { Su: 'Sa', Sa: 'Su', Mo: 'Me', Me: 'Mo' }[p];
      const by = v ? SEVEN.filter(x => x !== p && x !== ex && houseFrom(s[x], m) === v) : [];
      let r = lonAt(p, ms + DAY / 2) - lonAt(p, ms - DAY / 2); r = ((r + 540) % 360) - 180;
      return { p, sign: s[p], h, good, blockedBy: by, retro: p !== 'Ra' && p !== 'Ke' && r < 0, bindu: c.av && c.av.bav[p] ? c.av.bav[p][s[p]] : null };
    });
    const nk = nakOf(lonAt('Mo', ms)).i, tara = mod(nk - c.pl.Mo.nak.i, 9);
    return { list, nak: nk, tara };
  }
  // the day's panchang at a place: values at sunrise and when they end; noon is local midday
  const RAHU = [8, 2, 7, 5, 6, 4, 3];
  function almanac(noon, lat, lon, wd) {
    const sr = sunrise(noon, lat, lon); if (sr === null || noon - sr > DAY * 0.6) return null;
    const x = A.SearchRiseSet(A.Body.Sun, new A.Observer(lat, lon, 0), -1, toTime(noon), 1), ss = x ? x.date.getTime() : null; if (ss === null || ss - sr > DAY) return null;
    const ti = t => Math.floor(n360(lonAt('Mo', t) - lonAt('Su', t)) / 12), nk = t => nakOf(lonAt('Mo', t)).i;
    const ends = f => { const v = f(sr); let t = sr; while (f(t + 3600000) === v) t += 3600000; let lo = t, hi = t + 3600000; while (hi - lo > 15000) { const m = (lo + hi) / 2; f(m) === v ? lo = m : hi = m; } return { v, end: hi }; };
    const k = (ss - sr) / 8, r = sr + (RAHU[wd] - 1) * k; return { sr, ss, tithi: ends(ti), nak: ends(nk), rahu: [r, r + k] };
  }
  function lagnaParts(a, b, lat, lon) { // the rising sign through a day
    const g = t => signOf(lagna(t, lat, lon)), out = []; let st = a, v = g(a);
    for (let t = a; t < b; t += 240000) { const u = Math.min(b, t + 240000), w = g(u); if (w !== v) { let lo = t, hi = u; while (hi - lo > 1000) { const m = (lo + hi) / 2; g(m) === v ? lo = m : hi = m; } out.push({ sign: v, start: st, end: hi }); st = hi; v = w; } }
    if (b - st > 1000) out.push({ sign: v, start: st, end: b }); return out;
  }
  function sky(ms, lat, lon) { // where each body stood above or below the horizon
    const t = toTime(ms), o = new A.Observer(lat, lon, 0);
    return SEVEN.map(p => { const e = A.Equator(p === 'Mo' ? A.Body.Moon : A.Body[BODY[p]], t, o, true, true), h = A.Horizon(t, o, e.ra, e.dec, 'normal'); return { p, az: h.azimuth, alt: h.altitude }; });
  }
  function moonDay(a, b) { // birth star or Moon sign changes across a civil day
    const key = t => { const l = lonAt('Mo', t); return nakOf(l).i * 12 + signOf(l); }, out = [a]; let i = key(a);
    for (let t = a; t < b; t += 3600000) {
      const u = Math.min(b, t + 3600000), j = key(u);
      if (j !== i) { let lo = t, hi = u; while (hi - lo > 20000) { const m = (lo + hi) / 2; key(m) === i ? lo = m : hi = m; } out.push(hi); i = j; }
    }
    out.push(b); return out;
  }
  function antarTone(c, M, a) { // BPHS: count sub-lord from the main lord, plus own standing
    const P = c.pl[a], h = houseFrom(P.sign, c.pl[M].sign); let s = strength(c, a) * 0.6;
    if (a !== M) s += [6, 8, 12].includes(h) ? -1.5 : [1, 4, 5, 7, 9, 10, 11, 3].includes(h) ? 1 : 0;
    s += [6, 8, 12].includes(P.house) ? -1 : [1, 4, 5, 7, 9, 10, 11].includes(P.house) ? 1 : 0;
    if (P.rules.some(x => [5, 9].includes(x))) s += 1.5; if (P.rules.includes(1)) s += 1;
    if (P.rules.some(x => [8, 12, 6].includes(x)) && !P.rules.some(x => [1, 5, 9].includes(x))) s -= 1;
    if ((a === 'Ra' || a === 'Ke') && [3, 6, 10, 11].includes(P.house)) s += 1;
    return { score: s, tone: s >= 1.5 ? 1 : s <= -1 ? -1 : 0, h };
  }
  function topic(c, def) { // this app's own summary of the ingredients in the texts
    let s = 0; for (const [h, w] of def.h) s += c.areas[h - 1].score * w;
    for (const p of def.k) s += strength(c, p) * 0.5 / def.k.length;
    return { score: s, v: s >= def.cut[1] ? 'good' : s <= def.cut[0] ? 'care' : 'mixed' };
  }
  function linked(c, p, def) {
    const hs = def.h.map(x => x[0]), q = c.pl[p], main = def.h[0][0];
    return q.rules.some(h => hs.includes(h)) || hs.includes(q.house) || def.k.includes(p) || c.aspecting(main).includes(p);
  }
  function windows(c, def, from, to) {
    const out = [];
    for (const m of c.dasha) for (const a of m.sub) if (a.end > from && a.start < to && linked(c, a.lord, def)) out.push({ m: m.lord, a: a.lord, start: a.start, end: a.end, tone: antarTone(c, m.lord, a.lord).tone });
    return out;
  }
  return { lagnaParts, sky, almanac, topic, linked, windows, PL, SEVEN, LORD, NAK_LORD, YEARS, IST, DAY, chart, lonAt, lagna, ayanamsa, toTime, signOf, nakOf, navamsa, dasamsa, houseFrom, transits, ingresses, sadeSati, vimshottari, subPeriods, dashaAt, moonDay, panchang, strength, antarTone, ashtakavarga, sunrise, REL, EXALT, MOOLA };
});
