/* Bhrigu Samhita Yogavali (Bombay, 1910), chapters 1 and 2: which of its planet patterns a chart meets. Needs engine.js, past.js, bhrigu-text.js. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'), require('./past.js'), require('./bhrigu-text.js'));
  else root.Bhrigu = factory(root.Jyotish, root.Past, root.BhriguText);
})(typeof self !== 'undefined' ? self : this, function (J, P, T) {
  'use strict';
  const { LORD, EXALT, SEVEN } = J, ALL = SEVEN.concat('Ra', 'Ke'), GOOD = ['Mo', 'Me', 'Ju', 'Ve'];
  const HS = { k: [1, 4, 7, 10], t: [1, 5, 9], kt: [1, 4, 5, 7, 9, 10] };
  const houses = s => [...new Set(s.split(',').flatMap(x => HS[x] || [+x]))].sort((a, b) => a - b);

  /* one condition, such as M2:5,9 (two hard planets in houses 5 or 9) or LX5:mal (lord of the 5th with or seen by a hard planet) */
  function holds(c, tok) {
    const [k, v] = tok.split(':'), at = h => c.pl[h].house, good = p => p !== 'Ra' && p !== 'Ke' && c.benefic(p), bad = p => !good(p), S = p => c.signs[p];
    const is = (p, w) => w === 'mal' ? bad(p) : w === 'ben' ? good(p) : w === 'any' || p === w;
    const sign = (p, w) => {
      const s = S(p), L = LORD[s];
      if (w === 'mal') return !GOOD.includes(L); if (w === 'ben') return GOOD.includes(L);
      if (w === 'high') return EXALT[p] && s === EXALT[p][0]; if (w === 'low') return EXALT[p] && s === (EXALT[p][0] + 6) % 12;
      if (w === 'own') return L === p; if (w === 'virgo') return s === 5;
      if (w === 'enemy' || w === 'friend') return SEVEN.includes(p) && [w, 'great' + w].includes(P.relation(p, s, c.signs));
      return L === w;
    };
    const withs = (p, w) => ALL.some(x => x !== p && S(x) === S(p) && is(x, w)), sees = (h, w, not) => c.aspecting(h).some(x => x !== not && is(x, w));
    let m;
    if (m = k.match(/^(P|S|PW|PV|PX)\.(..)$/)) { const p = m[2]; return m[1] === 'P' ? houses(v).includes(at(p)) : m[1] === 'S' ? sign(p, v) : m[1] !== 'PV' && withs(p, v) || m[1] !== 'PW' && sees(at(p), v, p); }
    if (m = k.match(/^L([SWVXMI]?)(\d+)$/)) { const p = c.lordOf(+m[2]); return m[1] === '' ? houses(v).includes(at(p)) : m[1] === 'S' ? sign(p, v) : m[1] === 'I' ? is(p, v) : m[1] === 'M' ? bad(p) || withs(p, 'mal') : m[1] !== 'V' && withs(p, v) || m[1] !== 'W' && sees(at(p), v, p); }
    if (m = k.match(/^LSEE(\d+)$/)) return c.aspecting(+m[1]).includes(c.lordOf(+m[1])) || at(c.lordOf(+m[1])) === +m[1];
    if (m = k.match(/^([MBN])(\d)$/)) return ALL.filter(p => houses(v).includes(at(p)) && (m[1] === 'N' || (m[1] === 'M') === bad(p))).length >= +m[2];
    if (m = k.match(/^H(\d+)$/)) return sees(+m[1], v);
    if (k === 'ME') return SEVEN.some(p => at(p) === +v && bad(p) && sign(p, 'enemy'));
    if (k === 'Ehigh') return SEVEN.some(p => houses(v).includes(at(p)) && sign(p, 'high'));
    if (k === 'Elow') return SEVEN.some(p => houses(v).includes(at(p)) && sign(p, 'low'));
    if (k === 'BS2') return SEVEN.filter(p => good(p) && sign(p, v)).length >= 2;
    if (k === 'MS2') return SEVEN.filter(p => bad(p) && sign(p, v)).length >= 2;
    if (k === 'OWN3') return SEVEN.filter(p => sign(p, 'own')).length >= 3;
    if (k === 'EN2') return SEVEN.filter(p => sign(p, 'enemy')).length >= 2;
    throw new Error('unknown condition ' + tok);
  }
  /* what in this chart meets a condition: [key, planet, house it rules or 0, detail] */
  function fact(c, tok) {
    const [k, v] = tok.split(':'), good = p => p !== 'Ra' && p !== 'Ke' && c.benefic(p), S = p => c.signs[p], is = (p, w) => w === 'mal' ? !good(p) : w === 'ben' ? good(p) : w === 'any' || p === w;
    const mates = (p, w) => ALL.filter(x => x !== p && S(x) === S(p) && is(x, w)), eyes = (h, w, not) => c.aspecting(h).filter(x => x !== not && is(x, w)), at = p => c.pl[p].house, inH = f => ALL.filter(p => houses(v).includes(at(p)) && f(p));
    const touch = (p, n, w, how) => { const a = how === 'V' ? [] : mates(p, w); return a.length ? ['with', p, n, a] : ['seen', p, n, eyes(at(p), w, p)]; };
    let m;
    if (m = k.match(/^(P|S|PW|PV|PX)\.(..)$/)) return m[1] === 'P' ? ['in', m[2], 0, at(m[2])] : m[1] === 'S' ? ['sign', m[2], 0, v] : touch(m[2], 0, v, m[1][1]);
    if (m = k.match(/^L([SWVXMI]?)(\d+)$/)) { const n = +m[2], p = c.lordOf(n); return m[1] === '' ? ['in', p, n, at(p)] : m[1] === 'S' ? ['sign', p, n, v] : m[1] === 'I' || m[1] === 'M' && !good(p) ? ['hard', p, n] : touch(p, n, m[1] === 'M' ? 'mal' : v, m[1]); }
    if (m = k.match(/^LSEE(\d+)$/)) return ['home', c.lordOf(+m[1]), +m[1]];
    if (m = k.match(/^([MBN])\d$/)) return [{ M: 'hards', B: 'gentles', N: 'planets' }[m[1]], inH(p => m[1] === 'N' || (m[1] === 'M') !== good(p))];
    if (m = k.match(/^H(\d+)$/)) return ['eyes', +m[1], eyes(+m[1], v)];
    if (k === 'ME') return ['hards', inH(p => !good(p))];
    if (k === 'Ehigh' || k === 'Elow') return [k, inH(p => holds(c, 'S.' + p + ':' + k.slice(1)))];
    return [k, SEVEN.filter(p => (k === 'EN2' || k === 'OWN3' || (k === 'BS2') === good(p)) && holds(c, 'S.' + p + ':' + (k === 'EN2' ? 'enemy' : k === 'OWN3' ? 'own' : v))), v];
  }
  const YOGAS = T.yogas.map(y => ({ ...y, rule: y.rule.split(' & ').map(g => g.split('/')) }));
  function match(c) { // every pattern met in full; when there is none, the nearest one
    if (c.lagLon === null) return null;
    const all = YOGAS.map((y, i) => { const met = y.rule.map(g => g.some(t => t.split('+').every(u => holds(c, u)))); return { y, i, met, n: met.filter(Boolean).length }; });
    all.forEach(r => { r.why = r.y.rule.filter((g, j) => r.met[j]).flatMap(g => g.find(t => t.split('+').every(u => holds(c, u))).split('+')).map(u => fact(c, u)); });
    const full = all.filter(r => r.n === r.met.length).sort((a, b) => a.y.rate - b.y.rate || a.i - b.i); // the rarest pattern first
    if (full.length) return { full, near: null };
    return { full, near: all.filter(r => r.y.past.length || r.y.now.length).sort((a, b) => (a.met.length - a.n) - (b.met.length - b.n) || b.n - a.n || a.i - b.i)[0] };
  }
  return { match, holds, fact, houses, YOGAS };
});
