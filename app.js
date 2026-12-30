(function () {
  'use strict';
  const J = Jyotish, C = Content, MT = Match, app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = (k, d) => { try { const v = localStorage.getItem('jp.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem('jp.' + k, JSON.stringify(v)); } catch (e) { } };
  const getS = k => { try { return localStorage.getItem('jp.' + k); } catch (e) { return null; } };
  const putS = (k, v) => { try { localStorage.setItem('jp.' + k, v); } catch (e) { } };

  /* ---------- language ---------- */
  let lang = getS('lang') || 'en', X = null;
  function setLang(l) { lang = UI[l] ? l : 'en'; X = lang === 'hi' ? HI : lang === 'or' ? OR : null; putS('lang', lang); document.documentElement.lang = lang; document.title = t('app'); }
  const ordn = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  function t(k, ...a) { return UI[lang][k].replace(/\{(\d)(o?)\}/g, (m, i, o) => o && lang === 'en' ? ordn(a[i]) : a[i]); }
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const EDAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const ALL = J.PL, MDK = ['Su', 'Mo', 'Ma', 'Ra', 'Ju', 'Sa', 'Me', 'Ke', 'Ve'], TRK = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra'], DK = Object.keys(C.DIG), TK = Object.keys(C.T);
  const part = (s, i) => s.split(' | ')[i];
  const mon = i => X ? X.MON[i] : MON[i], dayN = i => X ? X.DAYS[i] : EDAY[i];
  const P = p => X ? X.P[ALL.indexOf(p)] : C.P[p];
  const the = p => X ? P(p) : (p === 'Su' || p === 'Mo' ? 'the ' : '') + C.P[p], The = p => { const s = the(p); return s[0].toUpperCase() + s.slice(1); };
  const PN = p => X || C.PS[p] === C.P[p] ? P(p) : `${C.P[p]} (${C.PS[p]})`;
  const S = i => X ? X.S[i] : C.S[i], sg = i => X ? X.S[i] : `${C.S[i]} (${C.SE[i]})`, N = i => X ? X.N[i] : C.N[i];
  // a verse with two results is settled on this chart: what sits with the lord or looks at it, and how strong it is
  function lpx(h, at) {
    const L = K.lordOf(h), f = K.inHouse(at).concat(K.aspecting(at)).filter(p => p !== L), nb = f.filter(p => K.benefic(p)).length, nm = f.length - nb;
    const is = { anyben: nb > 0, ben: nb > nm, mal: nm > nb, malp: !K.benefic(L), strong: J.strength(K, L) >= 2 };
    return C.LPX.findIndex(x => x[0] === h + '-' + at && is[x[1]]);
  }
  const LPE = (h, at) => { const i = lpx(h, at); return i < 0 ? C.LP[h][at] : C.LPX[i][2]; };
  const LP = (h, at) => { const e = LPE(h, at), i = lpx(h, at); return X ? e[0] + (i < 0 ? X.LP[(h - 1) * 12 + at - 1] : X.LPX[i]) : e; };
  const srcB = (h, at) => t('srcB', (h - 1) * 12 + at), srcP = (p, h) => t('srcP', C.PHV[p][h]);
  const PH = (p, h) => { const e = C.PH[p][h]; return X ? e[0] + X.PH[ALL.indexOf(p) * 12 + h - 1] : e; };
  const TR = (p, h) => X ? X.TR[TRK.indexOf(p === 'Ke' ? 'Ra' : p) * 12 + h - 1] : C.TR[p][h];
  const MD = (p, i) => X ? X.MD[MDK.indexOf(p) * 2 + i] : C.MD[p][i];
  const AREA = h => { if (!X) return C.AREA[h]; const a = X.AREA[h - 1].split(' | '); return { t: a[0], c: a[1], s: a[2], m: a[3], x: a[4] }; };
  const areaV = a => { const T = AREA(a.h); return a.verdict === 'strong' ? T.s : a.verdict === 'mixed' ? T.m : T.x; };
  const TT = k => { const T = C.T[k]; if (!X) return T; const i = TK.indexOf(k) * 6, f = n => X.T[i + n].split(' | '); return Object.assign({}, T, { t: X.T[i], good: f(1), mixed: f(2), care: f(3), tips: f(4), note: X.T[i + 5] === '-' ? '' : X.T[i + 5] }); };
  const YG = y => { const g = C.YG[y.id]; if (!X) return [y.id === 'neecha' ? 'Neecha bhanga for ' + C.P[y.p] : y.id === 'yk' ? 'Yogakaraka ' + C.P[y.p] : y.name, g[0], g[1]]; const s = X.YG[y.id].replace('{0}', y.p ? P(y.p) : ''); return [part(s, 0), part(s, 1), '']; };
  const PI = (p, i) => X ? part(X.PI[ALL.indexOf(p)], i) : C.PI[p][i], DW = d => X ? X.DW[DK.indexOf(d)] : C.DW[d], DIG = d => X ? X.DIG[DK.indexOf(d)] : C.DIG[d];
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + t('and') + ' ' + a[a.length - 1];
  const HT = h => t('h' + h);

  /* ---------- clocks: births in India use IST; elsewhere the birthplace's own clock, past changes included ---------- */
  const OLDZ = { 'America/Ciudad_Juarez': 'America/Ojinaga', 'Asia/Qostanay': 'Asia/Almaty', 'America/Punta_Arenas': 'America/Santiago', 'America/Coyhaique': 'America/Santiago', 'Asia/Atyrau': 'Asia/Aqtobe', 'Asia/Barnaul': 'Asia/Novosibirsk', 'Asia/Tomsk': 'Asia/Novosibirsk', 'Asia/Famagusta': 'Asia/Nicosia', 'Europe/Saratov': 'Europe/Samara', 'Pacific/Bougainville': 'Pacific/Guadalcanal' }, DTF = {};
  const dtf = z => { const mk = x => new Intl.DateTimeFormat('en-US', { timeZone: x, hour12: false, era: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }); if (!DTF[z]) { try { DTF[z] = mk(z); } catch (e) { DTF[z] = mk(OLDZ[z]); } } return DTF[z]; };
  function offAt(z, ms) { // clock minus UTC at an instant; no zone means India
    if (!z) return J.IST; const o = {}, s = Math.floor(ms / 1000) * 1000; dtf(z).formatToParts(new Date(s)).forEach(p => { o[p.type] = p.value; });
    return Date.UTC(+o.year, o.month - 1, +o.day, o.hour % 24, +o.minute, +o.second) - s;
  }
  function toUTC(z, w) { // w is the wall clock written as if it were UTC
    const a = offAt(z, w - J.DAY), b = offAt(z, w + J.DAY), ok = [...new Set([a, b])].map(o => w - o).filter(u => offAt(z, u) === w - u).sort((p, q) => p - q);
    return ok.length ? { ms: ok[0], flag: ok.length > 1 ? 'nTwice' : '' } : { ms: w - a, flag: 'nGap' };
  }
  const utcName = o => { const m = Math.round(Math.abs(o) / 60000); return 'UTC' + (o < 0 ? '\u2212' : '+') + Math.floor(m / 60) + (m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''); };
  const HERE = (() => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone; return !z || /Kolkata|Calcutta/.test(z) ? undefined : (offAt(z, Date.now()), z); } catch (e) { return undefined; } })();

  /* ---------- dates ---------- */
  const ist = (ms, z = HERE) => new Date(ms + offAt(z, ms)); // the viewer's own date unless a place is given
  const shortM = i => X ? X.MON[i] : MON[i].slice(0, 3);
  const fd = (ms, z) => { const d = ist(ms, z); return d.getUTCDate() + ' ' + shortM(d.getUTCMonth()) + ' ' + d.getUTCFullYear(); };
  const fm = ms => { const d = ist(ms); return shortM(d.getUTCMonth()) + ' ' + d.getUTCFullYear(); };
  // Hindi and Odia say the part of the day instead of am / pm
  const DP = { hi: ['रात', 'सुबह', 'दोपहर', 'शाम'], or: ['ରାତି', 'ସକାଳ', 'ଦିନ', 'ସନ୍ଧ୍ୟା'] };
  const clock = (h, rest) => X ? DP[lang][h < 4 || h >= 20 ? 0 : h < 12 ? 1 : h < 16 ? 2 : 3] + '\u00A0' + (h % 12 || 12) + rest : (h % 12 || 12) + rest + '\u00A0' + (h < 12 ? 'am' : 'pm');
  const ft = (ms, z) => { const d = new Date(ms + offAt(z, ms)), h = d.getUTCHours(); return clock(h, ':' + String(d.getUTCMinutes()).padStart(2, '0')); };
  const span = (a, b) => t('to', a, b);
  const dms = x => { const m = Math.floor(x * 60 + 1e-6); return Math.floor(m / 60) + '\u00B0' + String(m % 60).padStart(2, '0') + "'"; };

  /* ---------- saved data ---------- */
  const same = (a, b) => ['d', 'm', 'y', 'h', 'mi', 's', 'ap', 'unk'].every(k => a[k] === b[k]) && a.place.t === b.place.t;
  const people = () => get('people', []);
  const remember = b => put('people', [b].concat(people().filter(x => !same(x, b))).slice(0, 12));
  let size = +(getS('size') || 0);
  const setSize = () => { document.documentElement.style.fontSize = [20, 23, 26][size] + 'px'; };
  const when = b => b.unk ? t('unkT') : clock((b.h % 12) + (b.ap === 'pm' ? 12 : 0), ':' + String(b.mi).padStart(2, '0') + (b.s !== '' ? ':' + String(b.s).padStart(2, '0') : '')) + (b.place.tz ? ' (' + utcName(offAt(b.place.tz, msOf(b))) + ')' : X ? '' : '\u00A0IST');
  const bdate = b => b.d + ' ' + mon(b.m - 1) + ' ' + b.y;
  let B = get('birth', null), K = null, sade = null, split = null, F = null, adding = null, from = null, pos = {}, last = null, lastY = 0, intro = getS('intro') === '1' ? 0 : 1;
  let view = { div: 1, style: getS('style') || 'East', off: 0 }, M = {}; try { localStorage.removeItem('jp.' + 'match'); } catch (e) { }

  /* ---------- places ---------- */
  const ZN = ZONES.split(' '), WR = WREG.split('\n').map(r => r.split('|')); WR.forEach(r => { REGION[r[0]] = { hi: r[1], or: r[2] }; });
  const PLC = PLACES.split('\n').map(l => { const a = l.split('|'); return { n: a[0], r: a[5] ? WR[a[1]][0] : a[1], z: a[5] ? ZN[a[5]] : undefined, lat: +a[2], lon: +a[3], al: a[4] ? a[4].split(',') : [], k: a[0].toLowerCase().replace(/'/g, '') }; });
  const PMAP = {}; PLC.forEach(p => { const k = p.lat + ',' + p.lon; if (!PMAP[k]) PMAP[k] = p; });
  const region = r => X && REGION[r] ? REGION[r][lang] : r;
  const native = p => X ? p.al.find(a => (lang === 'hi' ? /[\u0900-\u097f]/ : /[\u0b00-\u0b7f]/).test(a)) : null;
  function pname(pl) { // the birthplace in the language on screen, whatever it was typed in
    const p = pl.sm ? null : PMAP[pl.lat + ',' + pl.lon], cut = pl.t.indexOf(', '), typed = pl.t.split(', ')[0]; if (!p) return cut < 0 ? pl.t : typed + ', ' + region(pl.t.slice(cut + 2));
    return (native(p) || (/^[\x20-\x7e]+$/.test(typed) ? typed : p.n)) + ', ' + region(p.r);
  }
  const LET = { 'ł': 'l', 'ø': 'o', 'đ': 'd', 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ı': 'i', 'ə': 'a', 'þ': 'th', 'ð': 'd', '’': '', "'": '' };
  const plain = q => q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/[łøđßæœıəþð’']/g, c => LET[c]);
  const mk = (p, m) => { const o = { t: (m || p.n) + ', ' + p.r, lat: p.lat, lon: p.lon }; if (p.z) o.tz = p.z; if (p.sm) o.sm = 1; return o; };
  function nearest(la, lo, not) { const k = Math.cos(la * Math.PI / 180); let b = null, bd = 1e9; for (const p of PLC) { if (not && (p === not || p.n === not.n)) continue; const dx = (Math.abs(p.lon - lo + 540) % 360 - 180) * k, dy = p.lat - la, q = dx * dx + dy * dy; if (q < bd) { bd = q; b = p; } } return b; }
  // the smaller towns of the world are a second, larger list, fetched only when a birthplace is being typed
  let more = 0, SN = [], SL = [], SP = []; // 0 not asked, 1 loading, 2 finished
  function loadMore(then) {
    if (more) return; more = 1; const tag = document.querySelector('script[src^="places.js"]'), el = document.createElement('script');
    el.src = 'places-all.js' + (tag ? tag.getAttribute('src').slice(9) : '');
    el.onload = () => { SN = window.PLACES2.split('\n'); SL = window.PLACES2.toLowerCase().replace(/'/g, '').split('\n'); SP = window.PAIRS.split(' ').map(x => x.split(',')); window.PLACES2 = null; more = 2; then(); };
    el.onerror = () => { more = 2; then(); }; document.head.appendChild(el);
  }
  const small = i => { const a = SN[i].split('|'), g = SP[a[3]]; return { n: a[0], r: WR[g[0]][0], z: ZN[g[1]], lat: +a[1], lon: +a[2], al: [], sm: 1 }; };
  const MAXP = 40;
  function findPlace(q) {
    const Q = plain(q).split(','), rq = (Q[1] || '').trim(); q = Q[0].trim(); if (q.length < 2) return []; const a = [], b = [], c = [], d = [], e = [], f = [];
    const okR = {}, inR = x => !rq || (x in okR ? okR[x] : (okR[x] = x.toLowerCase().split(', ').some(y => y.startsWith(rq)) || region(x).split(', ').some(y => y.startsWith(rq))));
    for (const p of PLC) { if (!inR(p.r)) continue; if (p.k === q) a.push([p]); else if (p.k.startsWith(q)) c.push([p]); else { const m = p.al.find(x => x.toLowerCase().startsWith(q)); if (m) (m.toLowerCase() === q ? b : d).push([p, m]); } }
    for (let i = 0; i < SL.length; i++) if (SL[i].startsWith(q)) { const ex = SL[i][q.length] === '|', to = ex ? e : f; if (to.length < MAXP + 1) { const p = small(i); if (inR(p.r)) to.push([p]); } }
    return a.concat(b, e, c, d, f).slice(0, MAXP + 1);
  }

  /* ---------- first opening ---------- */
  const LOGO = `<svg class="logo" viewBox="25 25 58 58" aria-hidden="true"><path class="lh" pathLength="1" d="M36.5,54a17.5,17.5 0,0 0,35 0Z"/><path class="la" pathLength="1" d="M54,29.5a24.5,24.5 0,1 0,0.01 0Z"/><g class="ld"><circle cx="35.79" cy="37.61" r="6.6"/></g></svg>`;
  const LANGS = [['en', 'English'], ['or', 'ଓଡ଼ିଆ'], ['hi', 'हिन्दी']];
  function vIntro() {
    const body = intro === 1 ? `${LOGO}<h1>${t('app')}</h1><h2 style="margin-top:28px">Language / ଭାଷା / भाषा</h2><div class="langs">${LANGS.map(([k, n]) => `<button type="button" class="cta" data-lang="${k}">${n}</button>`).join('')}</div>`
      : intro === 2 ? `<h1>${t('dTitle')}</h1><p class="big">${t('d1')}</p><p class="big"><b>${t('d2')}</b></p><p class="big">${t('d3')}</p><button type="button" class="cta" id="inext">${t('dOk')}</button>`
        : `<h1>${t('fTitle')}</h1><p class="big">${t('f1')}</p><p class="big"><b>${t('f2')}</b></p><p class="big">${t('f3')}</p><button type="button" class="cta" id="inext">${t('start')}</button>`;
    app.className = 'go'; app.innerHTML = `<div class="formpage"><main>${body}</main></div>`; window.scrollTo(0, 0);
  }

  /* ---------- home: a night sky over flat, pebbled ground ---------- */
  const WEB = /^http/.test(location.protocol), APK = 'Janma-Patrika.apk';
  const CHILD = `<path stroke="none" fill-rule="evenodd" d="M25.8,120.5 25.9,121.1 26.3,121.6 27.2,121.9 28.3,122.1 30.5,122.1 35.5,122.0 41.3,122.2 42.3,122.2 43.5,121.9 45.5,122.1 53.0,122.0 57.6,122.3 58.5,122.3 59.4,122.2 60.0,122.0 60.3,121.8 60.6,121.4 60.7,120.9 60.7,120.0 60.5,118.0 60.4,115.8 60.5,115.3 62.4,111.8 62.8,111.5 63.4,111.3 64.0,111.5 78.6,118.0 79.0,118.4 79.6,119.4 80.3,120.3 81.2,120.9 81.9,121.2 82.7,121.5 84.8,121.8 87.7,122.1 89.0,122.4 90.0,122.5 91.0,122.4 92.1,122.2 95.7,122.1 100.9,121.8 102.3,121.6 103.2,121.4 104.2,120.8 104.8,120.2 105.2,119.4 105.6,118.4 105.9,116.7 106.7,111.7 107.6,104.9 108.2,101.7 110.6,91.8 111.4,87.9 111.8,87.4 112.0,87.1 112.2,87.1 112.6,87.2 113.2,87.7 114.1,88.2 117.2,94.1 121.9,115.5 121.9,116.1 121.6,116.8 121.5,117.4 121.5,118.0 121.8,118.7 122.1,119.1 122.5,119.4 126.0,121.8 126.5,122.0 126.9,122.0 131.5,122.3 131.9,122.2 132.3,122.0 132.6,121.6 132.6,121.1 132.5,120.6 132.2,120.3 131.9,120.1 128.1,118.7 127.8,118.5 127.1,117.7 126.8,117.3 122.9,92.4 120.5,85.9 120.8,84.7 121.0,84.0 121.0,83.0 120.8,82.1 120.5,81.4 112.6,64.5 112.1,63.7 111.4,63.0 110.8,62.1 110.1,61.3 109.9,60.7 109.4,59.5 109.5,59.1 109.7,58.8 111.9,57.7 114.2,56.2 115.9,54.9 117.2,53.7 118.7,51.8 120.1,49.7 121.0,47.8 121.8,45.5 122.5,43.0 122.7,41.0 122.6,39.0 122.2,36.6 122.2,36.3 122.4,36.1 122.6,35.8 124.4,34.6 124.7,34.2 124.7,33.8 124.6,33.3 124.4,32.9 124.1,32.5 123.6,32.2 122.4,31.7 121.4,31.4 120.9,31.2 119.8,31.1 119.5,31.0 119.3,30.6 119.1,30.2 119.2,29.8 120.2,28.7 120.4,28.2 120.4,27.8 120.0,27.2 119.4,26.8 118.6,26.5 116.5,26.3 114.8,26.3 114.5,26.3 114.2,26.0 114.1,25.7 114.0,25.5 114.2,24.9 114.0,24.5 113.8,24.2 113.5,23.9 112.8,23.6 111.7,23.6 110.0,23.7 108.8,23.9 108.0,24.2 105.9,23.9 103.8,24.0 102.5,24.1 100.9,24.5 99.8,24.9 98.5,25.4 97.1,25.8 95.3,26.4 94.5,26.9 93.5,27.8 92.9,28.5 92.3,29.5 92.1,30.2 92.1,31.1 92.4,31.9 92.9,32.6 93.1,33.9 93.1,34.2 92.5,35.4 92.2,36.1 91.9,38.2 91.8,38.6 91.4,39.5 90.6,40.3 89.7,41.1 87.8,42.2 87.5,42.5 87.3,42.9 87.3,43.4 87.6,43.9 88.6,44.8 88.8,45.0 88.8,45.3 88.8,45.7 88.3,46.5 88.2,46.8 88.5,47.8 87.9,49.0 87.9,49.4 88.2,50.2 88.3,50.6 88.2,51.0 87.8,52.1 87.9,53.3 88.2,54.3 88.8,55.0 89.7,55.8 90.8,56.2 92.2,56.5 93.8,56.7 95.5,56.7 97.4,56.5 97.9,56.6 98.1,56.8 98.3,57.1 98.5,59.6 98.3,60.0 98.1,60.4 96.9,61.3 95.9,62.2 95.2,62.9 94.6,63.6 93.7,65.0 93.1,66.6 92.7,68.5 92.2,71.2 91.6,76.6 90.9,84.4 90.3,87.8 89.6,91.1 88.8,94.3 87.5,98.0 86.9,99.5 86.7,99.9 86.5,100.0 86.3,99.9 78.1,94.6 76.9,94.1 75.5,93.8 68.7,89.4 67.7,89.1 66.8,88.9 65.8,89.0 64.8,89.2 64.1,89.5 63.3,90.1 62.6,90.7 62.1,91.4 61.7,92.3 59.5,98.4 59.1,99.0 58.8,99.2 58.4,99.2 57.0,99.1 56.0,99.2 55.1,99.5 54.2,100.1 40.4,113.6 39.9,113.8 38.3,113.7 37.4,113.9 36.9,114.2 35.8,115.6 34.5,116.3 31.5,117.5 28.0,118.5 27.1,118.8 26.5,119.2 26.1,119.6 25.8,120.1Z"/>`;
  const GROUND = (() => { // flat ground: a level line broken by small pebbles, and a few more lying nearer
    let s = 7, d = 'M-1300 60V12', near = ''; const r = () => (s = s * 16807 % 2147483647) / 2147483647, k = v => v.toFixed(1);
    for (let x = -1300 + 20 * r(); x < 1290;) { const w = 3 + 9 * r() * r() + (r() < .12 ? 6 : 0), h = w * (.24 + .2 * r()), a = .25 + .3 * r(); d += `H${k(x)}c${k(w * .04)} ${k(-h * .9)} ${k(w * a * .6)} ${k(-h)} ${k(w * a)} ${k(-h)}s${k(w * (.97 - a))} ${k(h * .2)} ${k(w * (1 - a))} ${k(h)}V12`; x += w + (r() < .45 ? 1 + 5 * r() : 10 + 46 * r()); }
    for (let i = 0; i < 150; i++) { const y = 15 + 25 * r(), w = (2 + 5 * r()) * (.6 + y / 34); near += `M${k(-1300 + 2600 * r())} ${k(y)}q${k(w * .1)} ${k(-w * .42)} ${k(w * .5)} ${k(-w * .42)}t${k(w * .5)} ${k(w * .42)}z`; }
    return `<path d="${d}H1300V60Z"/><path class="pb" d="${near}"/>`;
  })();
  const stand = () => { // a place under the viewer's own sky: the largest town in the device's time zone
    const p = PLC.find(x => x.z === HERE); if (p && (HERE || /Kolkata|Calcutta/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''))) return p;
    return { lat: 30, lon: offAt(HERE || 'UTC', Date.now()) / 240000 };
  };
  const dlBtn = c => `<a class="${c}" href="${APK}?v=30" download="${APK}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19.500h14"/></svg><span><b>${t('dl')}</b><small>${t('dlS')}</small></span></a>`;
  function home(keep) {
    const P0 = stand(), many = people().length;
    app.className = keep ? 'still' : ''; app.innerHTML = `<div class="home"><div class="hs${keep ? ' lit' : ''}" aria-hidden="true"><canvas></canvas><canvas></canvas></div>
      <header><svg class="logo" viewBox="25 25 58 58" aria-hidden="true">${LOGO.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><h1>${t('app')}</h1><p>${t('homeT')}</p></header>${WEB ? `<a class="dlc" href="${APK}?v=30" download="${APK}" aria-label="${t('dl')}" title="${t('dl')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19.500h14"/></svg></a>` : ''}
      <main class="hg"><svg class="hill" viewBox="-1300 0 2600 48" aria-hidden="true">${GROUND}</svg><svg class="kid" viewBox="0 0 160 124" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round">${CHILD}</g></svg>
      <div class="hb">${B ? `<a class="hbtn pri" href="#answers"><span><b>${t('openMine')}</b><small>${bdate(B)}, ${esc(pname(B.place))}</small></span></a><a class="hbtn" href="#new"><span><b>${t('newC')}</b></span></a>` : `<a class="hbtn pri" href="#new"><span><b>${t('makeC')}</b></span></a>${many ? `<a class="hbtn" href="#new"><span><b>${t('saved')}</b></span></a>` : ''}`}<a class="hbtn" href="#match"><span><b>${t('mName')}</b></span></a></div>
      <div class="hl" role="group" aria-label="${t('lang')}">${LANGS.map(([k, n]) => `<button type="button" data-hl="${k}" aria-pressed="${k === lang}">${n}</button>`).join('')}</div>
      <p class="hc">${P0.n ? t('skyNow', esc(native(P0) || P0.n)) : t('skyNow0')}</p></main></div>`;
    const c = app.querySelectorAll('canvas'), g = app.querySelector('.hg'); if (window.NightSky) window.NightSky.start(c[0], c[1], () => g.offsetTop - 34, P0, window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  const tint = night => { document.documentElement.classList.toggle('night', night); const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = night ? '#050916' : '#E3EBF2'; if (!WEB) document.title = night ? 'night' : 'day'; }; // the app reads the title to colour the phone's own bars

  /* ---------- form ---------- */
  function form() {
    F = F || { d: '', m: '', y: '', h: '', mi: '', s: '', ap: 'am', unk: false, place: null };
    const opt = (arr, v) => arr.map(([k, n]) => `<option value="${k}"${String(k) === String(v) ? ' selected' : ''}>${n}</option>`).join(''), ps = adding ? [] : people(); // saved charts are never offered for matching
    app.innerHTML = `<div class="formpage"><main><a class="btn" href="#${adding ? 'match' : B && from ? from : 'home'}">${t('back')}</a>
      <h1 style="margin-top:18px">${adding ? t(adding === 'g' ? 'fG' : 'fB') : t('newC')}</h1>${adding ? '' : `<p class="big">${t('fIntro')}</p>${seg('lang', LANGS, lang)}`}
      ${ps.length ? `<fieldset><legend>${t('saved')}</legend><ul class="ppl">${ps.map((b, i) => `<li><button type="button" data-open="${i}">${bdate(b)}<small>${esc(pname(b.place))}, ${when(b)}</small></button>${`<button type="button" class="del" data-del="${i}" aria-label="${t('remove')} ${bdate(b)}">${t('remove')}</button>`}</li>`).join('')}</ul></fieldset><h2>${t('dob0')}</h2>` : ''}
      <form id="f" novalidate>
      <fieldset><legend>${t('dob')}</legend><div class="row"><input type="text" inputmode="numeric" maxlength="2" id="d" aria-label="${t('day')}" placeholder="${t('day')}" value="${esc(F.d)}"><select id="m" aria-label="${t('month')}" style="flex:1.8 1 0">${opt([['', t('month')]].concat(MON.map((x, i) => [i + 1, mon(i)])), F.m)}</select><input type="text" inputmode="numeric" maxlength="4" id="y" aria-label="${t('year')}" placeholder="${t('year')}" value="${esc(F.y)}" style="flex:1.2 1 0"></div></fieldset>
      <fieldset><legend>${t('pob')}</legend><input type="text" id="pl" autocomplete="off" autocapitalize="words" spellcheck="false" aria-label="${t('pob')}" placeholder="${t('town')}" value="${F.place ? esc(pname(F.place)) : ''}"><ul class="sug" id="sug" hidden></ul>
        <button type="button" class="link" id="co">${t('useLL')}</button><div class="row" id="cor" hidden><input type="text" id="la" aria-label="${t('lat')}" placeholder="${t('lat')}"><input type="text" id="lo" aria-label="${t('lon')}" placeholder="${t('lon')}"></div></fieldset>
      <fieldset style="margin-top:12px"><legend>${t('tob')}</legend><div id="tm"><div class="row"><input type="text" inputmode="numeric" maxlength="2" id="h" aria-label="${t('hour')}" placeholder="${t('hour')}" value="${esc(F.h)}"><input type="text" inputmode="numeric" maxlength="2" id="mi" aria-label="${t('min')}" placeholder="${t('min')}" value="${esc(F.mi)}"><input type="text" inputmode="numeric" maxlength="2" id="s" aria-label="${t('sec')}" placeholder="${t('sec')}" value="${esc(F.s)}"><select id="ap" aria-label="${t('amL')} / ${t('pmL')}">${opt([['am', t('amL')], ['pm', t('pmL')]], F.ap)}</select></div><small>${t('tHint')}</small></div><p id="zl" class="zl" aria-live="polite" hidden></p>
        <label class="chk"><input type="checkbox" id="unk"${F.unk ? ' checked' : ''}> ${t('noTime')}</label></fieldset>
      <div id="err" class="err" role="alert" hidden></div><button class="cta" type="submit">${t(adding ? 'addP' : 'make')}</button></form>${adding ? '' : `<p style="margin-top:18px"><small>${t('offline')}</small></p>`}</main></div>`;
    const $ = id => document.getElementById(id), sug = $('sug'), unk = () => { $('tm').hidden = $('unk').checked; }; $('unk').onchange = unk; unk();
    const llOf = () => { const la = parseFloat($('la').value), lo = parseFloat($('lo').value); if (!(Math.abs(la) <= 89 && Math.abs(lo) <= 180)) return null; const o = { t: la.toFixed(2) + ', ' + lo.toFixed(2), lat: la, lon: lo }, n = nearest(la, lo); if (n.z) o.tz = n.z; o.n = n; return o; };
    function zone() { // says which clock the birth time is read in
      const el = $('zl'), pl = $('cor').hidden ? F.place : llOf(), un = $('unk').checked, v = id => +$(id).value; el.hidden = !pl || un; if (el.hidden) return;
      const nm = pl.n ? pname(mk(pl.n)) : pname(pl); let s = pl.tz ? t('zAt', esc(nm)) : t('zIn');
      if (pl.tz && v('y') >= 1900 && v('m') && v('d')) { const h = v('h') ? v('h') % 12 + ($('ap').value === 'pm' ? 12 : 0) : 12, r = toUTC(pl.tz, Date.UTC(v('y'), v('m') - 1, v('d'), h, v('mi'))); s += ' ' + t('zOff', utcName(offAt(pl.tz, r.ms))) + (r.flag ? ' ' + t(r.flag) : ''); }
      el.innerHTML = s;
    }
    $('unk').addEventListener('change', zone); zone();
    $('pl').onfocus = () => loadMore(() => { const el = document.getElementById('pl'); if (el && F && !F.place && el.value.trim().length > 1) el.oninput(); });
    $('pl').oninput = () => {
      F.place = null; loadMore(() => { const el = document.getElementById('pl'); if (el && F && !F.place && el.value.trim().length > 1) el.oninput(); });
      const all = findPlace($('pl').value), r = all.slice(0, MAXP), twin = {}; r.forEach(([p]) => { const k = p.n + p.r; twin[k] = (twin[k] || 0) + 1; }); sug.hidden = $('pl').value.trim().length < 2;
      const by = p => { if (twin[p.n + p.r] < 2) return ''; const n = nearest(p.lat, p.lon, p); return ', ' + t('nearT', native(n) || n.n); }; // tells apart towns with the same name
      sug.innerHTML = r.map(([p, m], i) => `<li><button type="button" data-i="${i}">${esc(native(p) || p.n)}${(x => x && x !== (native(p) || p.n) ? ' (' + esc(x) + ')' : '')(m || (native(p) ? p.n : ''))}<small>${esc(region(p.r) + by(p))}, ${p.lat.toFixed(2)}, ${p.lon.toFixed(2)}</small></button></li>`).join('') || `<li style="padding:10px 12px">${t(more === 1 ? 'loadT' : 'noTown')}</li>`;
      if (all.length > MAXP) sug.insertAdjacentHTML('beforeend', `<li style="padding:10px 12px">${t('moreT')}</li>`);
      sug.onclick = e => { const b = e.target.closest('button'); if (!b) return; const [p, m] = r[+b.dataset.i]; F.place = mk(p, m); $('pl').value = pname(F.place); sug.hidden = true; zone(); };
    };
    $('co').onclick = () => { const o = $('cor'); o.hidden = !o.hidden; $('pl').hidden = !o.hidden; sug.hidden = true; $('co').textContent = t(o.hidden ? 'useLL' : 'useTown'); zone(); };
    $('f').oninput = () => { $('err').hidden = true; zone(); };
    $('f').onsubmit = e => {
      e.preventDefault(); const fail = k => { $('err').textContent = t(k); $('err').hidden = false; $('err').scrollIntoView({ block: 'center' }); }, int = id => /^\d+$/.test($(id).value.trim()) ? +$(id).value : NaN;
      const d = int('d'), m = +$('m').value, y = int('y'), T = new Date(Date.UTC(y, m - 1, d));
      if (!m || !(y >= 1900 && y <= ist(Date.now()).getUTCFullYear()) || T.getUTCDate() !== d || T.getUTCMonth() !== m - 1) return fail('eDate');
      let pl = F.place;
      if (!$('cor').hidden) { pl = llOf(); if (!pl) return fail('eLL'); delete pl.n; }
      if (!pl) { const q = plain($('pl').value).trim(), R = findPlace(q).filter(r => plain(r[1] || r[0].n) === q); if (R.length && (!R[0][0].z || (R.length === 1 && more === 2))) pl = mk(...R[0]); } // the same name in several countries must be chosen from the list
      if (!pl) return fail('ePlace');
      const un = $('unk').checked, h = int('h'), mi = int('mi'), s = $('s').value.trim() === '' ? 0 : int('s');
      if (!un && !(h >= 1 && h <= 12 && mi >= 0 && mi <= 59 && s >= 0 && s <= 59)) return fail('eTime');
      const b = { d, m, y, h: un ? '' : h, mi: un ? '' : mi, s: un || $('s').value.trim() === '' ? '' : s, ap: $('ap').value, unk: un, place: pl };
      if (msOf(b) > Date.now() + (un ? J.DAY / 2 : 0)) return fail('eFut'); use(b);
    };
  }
  function use(b) {
    F = null;
    if (adding) { M[adding] = b; adding = null; go('match'); return; }
    remember(b);
    B = b; put('birth', B); K = null; view.div = 1; view.off = 0; pos = {}; if (route() === 'new') { history.replaceState(null, '', '#answers'); render(); } else go('answers');
  }
  const go = h => { if (location.hash === '#' + h) render(); else location.hash = '#' + h; };
  const msOf = b => born(b).ms;
  function born(b) { const h = b.unk ? 12 : (b.h % 12) + (b.ap === 'pm' ? 12 : 0); const w = Date.UTC(b.y, b.m - 1, b.d, h, b.unk ? 0 : b.mi, b.unk ? 0 : (b.s || 0)); return b.place.tz ? toUTC(b.place.tz, w) : { ms: w - J.IST, flag: '' }; }
  function build(b) {
    let ms = msOf(b), sp = null;
    if (b.unk) { const z = b.place.tz, w = Date.UTC(b.y, b.m - 1, b.d), e = J.moonDay(toUTC(z, w).ms, toUTC(z, w + J.DAY).ms); if (e.length > 2) { // nothing chosen yet: the longest part of the day is the likeliest
      const n = e.length - 1, mid = k => (e[k] + e[k + 1]) / 2, star = k => J.nakOf(J.lonAt('Mo', mid(k))).i; let i = 0;
      if (b.part === undefined) { for (let k = 1; k < n; k++) if (e[k + 1] - e[k] > e[i + 1] - e[i]) i = k; }
      else if (b.pv === 2) i = Math.min(b.part, n - 1);
      else { let c = 0; while (i < n - 1 && c < b.part) { i++; if (star(i) !== star(i - 1)) c++; } } // chosen before sign changes were asked about
      sp = { e, i }; ms = mid(i); } }
    return { c: J.chart({ ms, lat: b.place.lat, lon: b.place.lon, timeKnown: !b.unk, off: offAt(b.place.tz, ms) }), sp };
  }
  function make() { if (K) return; const r = build(B); K = r.c; split = r.sp; sade = null; }

  /* ---------- shared pieces ---------- */
  const seg = (id, arr, cur) => `<div class="seg" data-seg="${id}">${arr.map(([v, n]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${n}</button>`).join('')}</div>`;
  const VW = v => ({ good: [t('good'), 'good'], strong: [t('good'), 'good'], mixed: [t('mixed'), 'mid'], care: [t('care'), 'bad'], strain: [t('care'), 'bad'] }[v]);
  const TN = x => x < 0 ? [t('hard'), 'bad'] : VW(x > 0 ? 'good' : 'mixed');
  const LV = i => [[t('weak'), 'bad'], [t('average'), 'mid'], [t('strong'), 'good']][i];
  const NAV = [['answers', 'nAnswers'], ['chart', 'nChart'], ['timing', 'nTiming'], ['today', 'nToday'], ['past', 'nPast'], ['help', 'nHelp']];
  const aa = () => `<button type="button" class="btn" id="aa" aria-label="${t('size')}: ${t('s' + size)}">${lang === 'hi' ? 'अआ' : lang === 'or' ? 'ଅଆ' : 'Aa'}</button>`;
  function top(inner, back) {
    return `<div class="top"><div><div class="meta">${back ? `<a class="btn" href="#${back}">${t('back')}</a>` : `<a class="hm" href="#home" aria-label="${t('homeL')}">${LOGO.replace('class="logo"', 'class="mark"')}</a><span>${bdate(B)}, ${when(B)}<br>${esc(pname(B.place))}</span>`}<span class="btns">${aa()}${back ? '' : `<button type="button" class="btn" id="chg">${t('change')}</button>`}</span></div>${inner}</div></div>`;
  }
  const nav = a => `<nav class="nav" aria-label="${t('nHelp')}"><i class="ind"></i>${NAV.map(([k, n]) => `<a href="#${k}"${k === a ? ' aria-current="page"' : ''}>${t(n)}</a>`).join('')}</nav>`;
  const pln = (...c) => `<span class="pw"><b>${t('pw')}</b> ${c.map(x => t('w_' + x)).join(' ')}</span>`;
  // the meaning line for a harsh verse: at most n points, nothing already said in the same list, the page's own subject first
  const mean = (id, seen = new Set(), n = 2, pref = '') => { const q = pref.split(' '), c = (C.W[id] || '').split(' ').filter(x => x && !seen.has(x)).sort((a, b) => q.includes(b) - q.includes(a)).slice(0, n); c.forEach(x => seen.add(x)); return c.length ? pln(...c) : ''; };
  const lpId = (h, at) => { const i = lpx(h, at); return i < 0 ? h + '-' + at : 'X' + i; }, phId = (p, h) => p + h + (h !== 1 ? '' : p === 'Mo' && !K.waxing ? 'w' : p === 'Sa' && ['exalted', 'moola', 'own'].includes(K.pl.Sa.dig) ? 'o' : '');
  const mTr = x => !x.good && (C.WT[x.p] || []).includes(x.h) ? pln(x.p) : '';
  const say = (raw, cite, m) => `<li class="${raw[0] === '+' ? 'p' : raw[0] === '-' ? 'n' : ''}">${esc(raw.slice(1))}${cite ? `<cite>${cite}</cite>` : ''}${m || ''}</li>`;
  const row = (href, title, sub, v) => `<a class="rowl" href="${href}"><span class="t"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${v ? `<span class="v ${v[1]}">${v[0]}</span>` : ''}</a>`;
  const fold = (title, sub, v, body) => `<details><summary><span class="t"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${v ? `<span class="v ${v[1]}">${v[0]}</span>` : ''}</summary><div class="in">${body}</div></details>`;
  const note = s => `<div class="note"><p>${s}</p></div>`;
  function splitNote(b = B, sp = split, c = K, id = 'part') {
    if (!sp) return ''; const z = b.place.tz, { e, i } = sp, L = [];
    const alike = e.slice(0, -1).every((x, k) => ALL.every(p => J.signOf(J.lonAt(p, (x + e[k + 1]) / 2)) === c.signs[p]));
    for (let k = 0; k < e.length - 1; k++) L.push([k, k === 0 ? t('before', ft(e[1], z)) : k === e.length - 2 ? t('after', ft(e[k], z)) : span(ft(e[k], z), ft(e[k + 1], z))]);
    return `<div class="note"><p>${id === 'part' ? '' : `<b>${t(id === 'partg' ? 'groom' : 'bride')}:</b> `}${t('split')}</p>${seg(id, L, i).replace('class="seg"', L.length > 2 ? 'class="seg stack"' : 'class="seg"')}<p style="margin-top:12px"><b>${t('splitN', N(c.pl.Mo.nak.i), S(c.signs.Mo))}</b>${alike ? ' ' + t('splitS') : ''}</p></div>`;
  }
  // Statements that depend on the chart are settled here, never left as "it depends".
  function phRaw(p, h, en) {
    if (p === 'Sa' && h === 1 && ['exalted', 'moola', 'own'].includes(K.pl.Sa.dig)) return '+' + (en ? UI.en.saOwn : t('saOwn'));
    if (p === 'Mo' && h === 1 && !K.waxing) return '-' + (en ? UI.en.moWane : t('moWane'));
    const more = p === 'Su' && h === 1 && K.lagLon !== null && [0, 3, 4, 6].includes(K.ref) ? 'suL' + K.ref : '';
    return (en ? C.PH[p][h] : PH(p, h)) + (more ? ' ' + (en ? UI.en[more] : t(more)) : '');
  }
  const STAR = ' *', foot = k => `<p class="foot"><small>${t(k)}</small></p>`;
  const idle = p => p === 'Mo' && K.lagLon === null; // houses are counted from the Moon, so its own house says nothing
  function level(p) { const s = J.strength(K, p); return s >= 2 ? 2 : s <= -1 ? 0 : 1; }
  function houseSays(h) {
    const L = K.lordOf(h), q = K.pl[L], seen = new Set(), out = [say(LP(h, q.house), `${t('fromL', the(L), q.house)} ${t('lv' + level(L))} ${srcB(h, q.house)}`, mean(lpId(h, q.house), seen))];
    for (const p of K.inHouse(h)) if (!idle(p)) out.push(say(phRaw(p, h), `${t('fromP', the(p))} ${srcP(p, h)}`, mean(phId(p, h), seen)));
    for (const p of K.aspecting(h)) { const g = p === L || K.benefic(p); out.push(say((g ? '+' : '-') + t(g ? 'lookG' : 'lookB', The(p)))); }
    return out.join('');
  }

  /* ---------- answers ---------- */
  const IC = { health: 'M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11Z', money: 'M4 7a8 3 0 1 0 16 0A8 3 0 1 0 4 7ZM4 7v5c0 1.7 3.6 3 8 3s8-1.300 8-3V7M4 12v5c0 1.700 3.600 3 8 3s8-1.300 8-3v-5', marriage: 'M9 9a5 5 0 1 0 .1 0ZM15 9a5 5 0 1 0 .1 0ZM7 5l2 3 2-3', job: 'M4 8h16v11H4ZM9 8V5h6v3M4 13h16', family: 'M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6', study: 'M12 7C9 5 6 5 3 6v12c3-1 6-1 9 1 3-2 6-2 9-1V6c-3-1-6-1-9 1ZM12 7v12', day: 'M12 4a8 8 0 1 0 .1 0ZM12 8v4l3 2', match: 'M4 6h7v12H4ZM13 6h7v12h-7ZM11 12h2M6.5 10h2M15.5 10h2' };
  const topic = (href, k, title, sub, v) => `<a class="rowl topic" href="${href}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg><span class="t"><b>${title}</b><small>${sub}</small></span>${v ? `<span class="v ${v[1]}">${v[0]}</span>` : ''}</a>`;
  const rough = () => B.unk ? `<div class="note warn"><p><b>${t('rough')}</b></p></div>` : '';
  let dayC = null; // the birth day cut where the rising sign changes, each part with its own chart
  function dayParts() {
    const key = JSON.stringify(B); if (dayC && dayC.key === key) return dayC; const z = B.place.tz, w = Date.UTC(B.y, B.m - 1, B.d), a = toUTC(z, w).ms, b = toUTC(z, w + J.DAY).ms, at = K.o.ms;
    const L = J.lagnaParts(a, b, B.place.lat, B.place.lon).map(x => { const own = !B.unk && at >= x.start && at < x.end; return Object.assign(x, { own, c: own ? K : J.chart({ ms: (x.start + x.end) / 2, lat: B.place.lat, lon: B.place.lon, timeKnown: true, off: offAt(z, x.start) }) }); });
    return (dayC = { key, a, b, L, moon: J.moonDay(a, b) });
  }
  function vDay() {
    const D = dayParts(), z = B.place.tz, len = D.b - D.a, pc = x => (100 * x / len).toFixed(2), M2 = D.moon.slice(0, -1).map((x, i) => { const l = J.lonAt('Mo', (x + D.moon[i + 1]) / 2); return [x, D.moon[i + 1], l]; });
    const strip = `<div class="strip" aria-hidden="true"><div class="sb">${D.L.map(x => `<i style="width:${pc(x.end - x.start)}%"${x.own ? ' class="own"' : ''}></i>`).join('')}${B.unk ? '' : `<u style="left:${pc(K.o.ms - D.a)}%"></u>`}</div><div class="sh">${[0, 6, 12, 18, 24].map(h => `<span>${clock(h % 24, '')}</span>`).join('')}</div></div>`;
    return top(`<h1>${t('dayDiv')}</h1><p class="big">${bdate(B)}, ${esc(pname(B.place))}</p>${strip}`, 'answers') + `<main><p style="margin-top:20px">${t(B.unk ? 'dayU' : 'dayK')}</p>${D.L.map(x => {
      const v = TK.map(k => [k, VW(J.topic(x.c, C.T[k]).v)]), n = c => v.filter(q => q[1][1] === c).length, sub = [['good', t('good')], ['mid', t('mixed')], ['bad', t('care')]].filter(q => n(q[0])).map(q => `${n(q[0])} ${q[1]}`).join(', ');
      return `<details class="part${x.own ? ' own' : ''}"${x.own ? ' open' : ''}><summary><span class="t"><b>${span(ft(x.start, z), ft(x.end, z))}</b><small>${t('rising', S(x.sign))}${X ? '।' : '.'} ${sub}</small></span>${x.own ? `<span class="v">${t('yourT')}</span>` : ''}</summary><div class="in"><table class="tbl"><tbody>${v.map(([k, q]) => `<tr><th>${TT(k).t}</th><td class="${q[1]}"><b>${q[0]}</b></td></tr>`).join('')}</tbody></table></div></details>`; }).join('')}
      <h2>${t('moonD')}</h2><table class="tbl"><tbody>${M2.map(([p, q, l]) => `<tr><th>${span(ft(p, z), ft(q, z))}</th><td>${N(J.nakOf(l).i)}<br><small>${t('moonIn', S(J.signOf(l)))}</small></td></tr>`).join('')}</tbody></table>${foot('dayN')}</main>`;
  }
  // the sky over the birthplace at the birth moment, drawn from the real altitudes and directions
  const SKC = { Su: '#FFD27A', Mo: '#F4F6F8', Ma: '#F08A6B', Me: '#B9D3C4', Ju: '#F3D9B1', Ve: '#FFFFFF', Sa: '#D9C48F' }, SKR = { Su: 11, Mo: 9, Ma: 4.5, Me: 4, Ju: 6, Ve: 5.5, Sa: 5 };
  function skyCard() {
    const L = J.sky(K.o.ms, B.place.lat, B.place.lon), sun = L[0].alt, sc = sun > 0 ? 'dayt' : sun > -12 ? 'dusk' : 'night', so = B.place.lat < 0, W = 340, R0 = 150, cy = 172, up = L.filter(x => x.alt > 0), dn = L.filter(x => x.alt <= 0), G = { dayt: ['#5E9CC4', '#CFE3EE'], dusk: ['#2E4A6B', '#E7B79A'], night: ['#14202E', '#34506B'] }[sc], D2 = Math.PI / 180;
    const pt = x => { const e = Math.sin(x.az * D2) * Math.cos(x.alt * D2); return [170 + (so ? e : -e) * R0, cy - Math.sin(x.alt * D2) * R0]; };
    const box = up.map(x => { const [a, b] = pt(x), r = SKR[x.p]; return [a - r, b - r, a + r, b + r]; }), hit = q => q[0] < 4 || q[2] > W - 4 || q[1] < 4 || q[3] > cy - 2 || box.some(o => q[0] < o[2] && q[2] > o[0] && q[1] < o[3] && q[3] > o[1]);
    const lab = up.map(x => { const [a, b] = pt(x), r = SKR[x.p], w = P(x.p).length * (X ? 7.4 : 6.9) + 4; let best = null;
      for (const d of [5, 14, 26, 40, 56]) { for (const [ux, uy] of [[1, 0], [-1, 0], [0, -1], [0, 1], [.8, -.8], [-.8, -.8], [.8, .8], [-.8, .8]]) { const cx = a + ux * (r + d + (ux ? w / 2 : 0)), y = b + uy * (r + d + 5), q = [cx - w / 2, y - 7, cx + w / 2, y + 7]; if (!hit(q)) { best = [cx, y, q, d]; break; } } if (best) break; }
      if (!best) return ''; box.push(best[2]); return (best[3] > 5 ? `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${best[0].toFixed(1)}" y2="${best[1].toFixed(1)}"/>` : '') + `<text x="${best[0].toFixed(1)}" y="${(best[1] + 4.5).toFixed(1)}">${P(x.p)}</text>`; }).join('');
    let sd = B.d * 31 + B.m * 7 + B.y; const rnd = () => (sd = (sd * 16807 + 11) % 2147483647) / 2147483647, st = sun > -6 ? '' : Array.from({ length: 46 }, (_, i) => { const a = Math.PI * rnd(), q = R0 * Math.sqrt(rnd()) * 1.05; return `<circle class="st${i % 5 ? '' : ' tw'}" style="animation-delay:${(i % 7) * .6}s" cx="${(170 + Math.cos(a) * q).toFixed(1)}" cy="${(cy - 6 - Math.sin(a) * q * .97).toFixed(1)}" r="${(.5 + rnd() * .8).toFixed(1)}"/>`; }).join('');
    return `<h2>${t('skyT')}</h2><p>${t(so ? 'skyN' : 'skyS', esc(pname(B.place)))}</p><svg class="sky ${sc}" viewBox="0 0 340 206" role="group" aria-label="${t('skyT')}: ${up.map(x => P(x.p)).join(', ')}"><defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G[0]}"/><stop offset="1" stop-color="${G[1]}"/></linearGradient></defs><rect width="340" height="206" fill="url(#skg)"/>${st}<path class="dm" d="M20 ${cy}A150 150 0 0 1 320 ${cy}"/>${up.map((x, i) => { const [a, b] = pt(x); return `<g class="bd" style="animation-delay:${.15 + i * .09}s" data-p="${x.p}" role="button" tabindex="0" aria-label="${P(x.p)}"><circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="16" fill="transparent"/><circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${SKR[x.p]}" fill="${SKC[x.p]}"/></g>`; }).join('')}<g class="lb">${lab}</g><rect class="gr" y="${cy}" width="340" height="34"/><g class="ew"><text x="20" y="${cy + 22}">${t(so ? 'west' : 'east')}</text><text x="170" y="${cy + 22}">${t(so ? 'north' : 'south')}</text><text x="320" y="${cy + 22}">${t(so ? 'east' : 'west')}</text></g></svg>
      ${dn.length ? `<p style="margin-top:12px">${t('skyB', list(dn.map(x => P(x.p))))}</p>` : ''}<p><small>${t('skyR')}</small></p>`;
  }
  function vAnswers() {
    const now = Date.now(), d = J.dashaAt(K.dasha, now), ab = s => B.unk ? t('abt', s) : s;
    return top(`<h1>${t('ask')}</h1>`) + `<main>${splitNote()}${rough()}<div class="list">${TK.map(k => { const T = TT(k), v = J.topic(K, T).v; return topic('#topic/' + k, k, T.t, T[v][0], VW(v)); }).join('')}${topic('#match', 'match', t('mName'), t('mSub'))}${topic('#day', 'day', t('dayDiv'), t(B.unk ? 'daySu' : 'daySk'))}</div>
      <h2>${t('lifeNow')}</h2><div class="list">${d ? row('#timing', t('phase'), t('until', ab(fm(d.a.end))), TN(J.antarTone(K, d.m.lord, d.a.lord).tone)) : ''}${row('#today', t('today'), dayWord(0)[0])}${row('#topic/you', t('nature'), t('natSub', S(K.signs.Mo), N(K.pl.Mo.nak.i)))}</div>
      <h2>${t('more')}</h2><div class="list">${C.MORE.map(([h, n], i) => row('#area/' + h, X ? X.MORE[i] : n, '', VW(K.areas[h - 1].verdict))).join('')}</div>${note(t('nOwn') + '</p><p>' + t('belief'))}</main>`;
  }
  function pool(T) { // classical statements in this chart that speak about the topic (chosen on the English text, shown in the user's language)
    const hs = T.h.map(x => x[0]), all = [];
    for (let h = 1; h <= 12; h++) { const at = K.pl[K.lordOf(h)].house; all.push([hs.includes(h) ? 0 : 1, LPE(h, at), LP(h, at), srcB(h, at), lpId(h, at)]); }
    for (const p of ALL) { if (idle(p)) continue; const h = K.pl[p].house; all.push([hs.includes(h) ? 0 : 1, phRaw(p, h, true), phRaw(p, h), srcP(p, h), phId(p, h)]); }
    const hit = all.filter(x => T.re.test(x[1])).sort((a, b) => a[0] - b[0]).map(x => [x[2], x[3], x[4]]), g = c => hit.filter((x, i) => x[0][0] === c && hit.findIndex(y => y[0] === x[0]) === i).slice(0, 3);
    return { p: g('+'), m: g('~'), n: g('-') };
  }
  const wspan = (w, from) => span(w.start <= from ? (from > Date.now() ? fm(from) : t('now')) : fm(w.start), fm(w.end));
  function vTopic(k) {
    if (k === 'you') return vYou(); if (!C.T[k]) return vAnswers();
    const T = TT(k), now = Date.now(), r = J.topic(K, T), Q = pool(T), from = k === 'marriage' || k === 'job' ? Math.max(now, age(B, 18)) : now, W = J.windows(K, T, from, from + 15 * 365.25 * J.DAY), g = W.filter(w => w.tone > 0).slice(0, 3), c = W.filter(w => w.tone < 0).slice(0, 2);
    const seen = new Set(), blk = (n, a) => a.length ? `<h3>${n}</h3><ul class="say">${a.map(x => say(x[0], x[1], mean(x[2], seen, 1, C.WP[k]))).join('')}</ul>` : ''; let extra = '';
    if (k === 'job') {
      const wl = J.LORD[K.pl[K.lordOf(10)].d9], su = J.strength(K, 'Su') + ([1, 3, 6, 10, 11].includes(K.pl.Su.house) ? 1.5 : [8, 12].includes(K.pl.Su.house) ? -1 : 0) + (K.lordOf(10) === 'Su' || K.aspecting(10).includes('Su') ? 1 : 0);
      extra = `<h2>${t('work')}</h2><p>${X ? X.WORK[J.SEVEN.indexOf(wl)] : C.WORK[wl]} *</p>${foot('nTaught')}<h2>${t('govt')}</h2><p>${t(su >= 2 ? 'gov2' : su <= -0.5 ? 'gov0' : 'gov1')}</p>`;
    }
    if (k === 'family') extra = `<h2>${t('persons')}</h2><div class="list">${[4, 9, 3, 5].map(h => row('#area/' + h, t('fam' + h), '', VW(K.areas[h - 1].verdict))).join('')}</div>`;
    if (k === 'marriage') { const y = K.yogas.find(x => x.id.startsWith('mangal')); extra = `<div class="list">${topic('#match', 'match', t('mName'), t('mSub'))}</div><h2>${t('mdQ')}</h2><p>${t(!y ? 'md0' : y.id === 'mangal' ? 'md2' : y.id === 'mangalc' ? 'md1' : 'md3')} ${t('srcYB', 80, '47-49')}</p>${y && y.id === 'mangal' ? pln('mangal') : ''}`; }
    return top(`<h1>${T.t}</h1><p class="big"><b>${T[r.v][0]}${X ? '।' : '.'}</b> ${T[r.v][1]}</p>`, 'answers') + `<main>${rough()}<h2>${t('says')}</h2>${blk(t('favour'), Q.p)}${blk(t('both'), Q.m)}${blk(t('careful'), Q.n)}
      <h2>${t('when')}</h2>${B.unk ? `<p><small>${t('unkDates')}</small></p>` : ''}${from > now ? `<p>${t('from18')}</p>` : ''}${g.length ? `<h3>${t('better')}</h3><ul class="when">${g.map(w => `<li class="good">${wspan(w, from)}</li>`).join('')}</ul>` : `<p>${t('noBetter')}</p>`}${c.length ? `<h3>${t('slow')}</h3><ul class="when">${c.map(w => `<li class="bad">${wspan(w, from)}</li>`).join('')}</ul>` : ''}
      ${foot('nTimes')}${extra}<h2>${t('canDo')}</h2><ul class="tips">${T.tips.map(x => `<li>${x}</li>`).join('')}</ul>${T.note ? note(T.note) : ''}
      ${fold(t('why'), t('forAst'), null, T.h.map(([h]) => `<h3>${t('house', h)}: ${AREA(h).t}</h3><ul class="say">${houseSays(h)}</ul>`).join('') + `<p>${t('karaka', T.k.map(p => `${the(p)} (${LV(level(p))[0]})`).join(', '))}</p>`)}</main>`;
  }
  const istAt = ms => { const d = new Date(ms + J.IST); return `${d.getUTCDate()} ${shortM(d.getUTCMonth())} ${d.getUTCFullYear()}, ${ft(ms)}`; };
  function birthTable() {
    const kn = K.lagLon !== null, n = K.pl.Mo.nak, w = k => t(k).split(', '), L = t('letters').split('|')[n.i].split(' '), tr = (a, b) => `<tr><th>${a}</th><td>${b}</td></tr>`;
    return `<table class="tbl"><tbody>${tr(t('bRashi'), S(K.signs.Mo))}${tr(t('bRashiL'), P(J.LORD[K.signs.Mo]))}${tr(t('nakshatra'), N(n.i) + (kn ? ', ' + t('pada', n.pada) : ''))}${tr(t('bNakL'), P(J.NAK_LORD[n.i % 9]))}${kn ? tr(t('lagna'), S(K.ref)) + tr(t('bLagL'), P(J.LORD[K.ref])) : ''}${kn && B.place.tz ? tr(t('sameI'), istAt(K.o.ms)) : ''}${tr(t('bName') + STAR, kn ? L[n.pada - 1] : L.join(', '))}${tr(t('bGana'), w('ganas')[MT.GANA[n.i]])}${tr(t('bYoni'), w('yonis')[MT.YONI[n.i]])}${tr(t('bNadi'), w('nadis')[MT.NADI[n.i % 6]])}</tbody></table>${foot(kn ? 'nName' : 'nName4')}`;
  }
  function vYou() {
    const kn = K.lagLon !== null, Mo = K.pl.Mo, SI = i => X ? X.SIGN[i] : C.SIGN[i], b = (h, p, s, m) => `<h2>${h}</h2><p>${p}</p><p><small>${s}</small></p>${m ? pln('nature') : ''}`;
    return top(`<h1>${t('nature')}</h1>`, 'answers') + `<main>${kn ? b(t('seen'), SI(K.ref), t('fLag', sg(K.ref), K.ref + 1), C.WS.includes(K.ref)) : ''}${b(t('inside'), SI(Mo.sign), t('fMoon', sg(Mo.sign), Mo.sign + 1), C.WS.includes(Mo.sign))}${b(t('star'), X ? X.NAK[Mo.nak.i] : C.NAK[Mo.nak.i], t('fNak', N(Mo.nak.i)), C.WN.includes(Mo.nak.i))}<h2>${t('bd')}</h2>${birthTable()}</main>`;
  }
  function vArea(h) {
    h = +h; if (!(h >= 1 && h <= 12)) return vAnswers(); const i = C.MORE.findIndex(x => x[0] === h);
    return top(`<h1>${i >= 0 ? (X ? X.MORE[i] : C.MORE[i][1]) : AREA(h).t}</h1><p class="big">${areaV(K.areas[h - 1])}</p>`, 'answers') + `<main>${rough()}<h2>${t('says')}</h2><ul class="say">${houseSays(h)}</ul><p><small>${t('house', h)}: ${AREA(h).c}</small></p></main>`;
  }

  /* ---------- chart ---------- */
  const AB = ['Mes', 'Vrisha', 'Mit', 'Kar', 'Sim', 'Kan', 'Tul', 'Vrisch', 'Dha', 'Mak', 'Kum', 'Mee'];
  function svg() {
    const div = K.lagLon === null ? 1 : view.div, st = view.style, at = p => inDiv(p, div), ref = div === 1 ? K.ref : div === 9 ? K.lag9 : K.lag10, box = [], pa = p => X ? X.PA[ALL.indexOf(p)] : C.P[p].slice(0, 2);
    const Nn = [[150, 0, 225, 75, 150, 150, 75, 75], [0, 0, 150, 0, 75, 75], [0, 0, 75, 75, 0, 150], [75, 75, 150, 150, 75, 225, 0, 150], [0, 150, 75, 225, 0, 300], [0, 300, 75, 225, 150, 300], [150, 150, 225, 225, 150, 300, 75, 225], [150, 300, 225, 225, 300, 300], [300, 300, 225, 225, 300, 150], [225, 75, 300, 150, 225, 225, 150, 150], [300, 0, 300, 150, 225, 75], [150, 0, 300, 0, 225, 75]];
    const E = [[100, 0, 200, 0, 200, 100, 100, 100], [0, 0, 100, 0, 100, 100], [0, 0, 100, 100, 0, 100], [0, 100, 100, 100, 100, 200, 0, 200], [0, 200, 100, 200, 0, 300], [100, 200, 100, 300, 0, 300], [100, 200, 200, 200, 200, 300, 100, 300], [200, 200, 200, 300, 300, 300], [200, 200, 300, 200, 300, 300], [200, 100, 300, 100, 300, 200, 200, 200], [200, 100, 300, 100, 300, 0], [200, 0, 300, 0, 200, 100]];
    const So = [[1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0]].map(([x, y]) => [x * 75, y * 75, x * 75 + 75, y * 75, x * 75 + 75, y * 75 + 75, x * 75, y * 75 + 75]);
    for (let i = 0; i < 12; i++) {
      const s = st === 'North' ? (ref + i) % 12 : i, h = J.houseFrom(s, ref), Q = st === 'North' ? Nn[i] : st === 'East' ? E[i] : So[i], n = Q.length / 2, tri = n === 3; let cx = 0, cy = 0; for (let k = 0; k < n; k++) { cx += Q[2 * k] / n; cy += Q[2 * k + 1] / n; }
      if (tri && st === 'East') { cx += cx < 150 ? (i === 1 || i === 5 ? 1 : -4) : (i === 7 || i === 11 ? -1 : 4); cy += i === 4 || i === 8 ? -4 : i === 2 || i === 10 ? 3 : 0; }
      const ps = ALL.filter(p => at(p) === s), items = ps.map(p => [p, pa(p) + (K.pl[p].retro ? `<tspan class="r" dy="-3">${lang === 'hi' ? 'व' : lang === 'or' ? 'ବ' : 'R'}</tspan><tspan dy="3">\u200b</tspan>` : '')]); if (h === 1 && K.lagLon !== null) items.unshift(['La', lang === 'hi' ? 'ल' : lang === 'or' ? 'ଲ' : 'La']);
      const per = tri ? (items.length > 4 ? 3 : 2) : 3, rows = []; for (let k = 0; k < items.length; k += per) rows.push(items.slice(k, k + per));
      const fs = tri ? (items.length > 4 ? 11 : items.length > 1 ? 13.5 : 16) : items.length > 6 ? 13 : 18, lh = fs * (X ? 1.22 : 1.12), tot = rows.length * lh + 10; if (st === 'East' && tri && rows.length > 1 && (i === 5 || i === 7)) cy += 9;
      let y = Math.max(Q[1] === 0 && cy < 60 ? 12 : 0, cy - tot / 2 + 8 - (tri && st !== 'South' && (i === 1 || i === 11) ? 2 : 0));
      let g = `<text class="sg" x="${cx}" y="${y.toFixed(1)}">${st === 'North' ? s + 1 : X ? (tri ? X.AB[s] : X.S[s]) : tri ? AB[s] : C.S[s]}</text>`; y += lh * 0.98;
      rows.forEach(r => { g += `<text x="${cx}" y="${y.toFixed(1)}" style="font-size:${fs}px">${r.map(([p, l]) => p === 'La' ? `<tspan class="lg">${l}</tspan>` : `<tspan class="pl" data-p="${p}">${l}</tspan>`).join(' ')}</text>`; y += lh; });
      const pts = []; for (let k = 0; k < n; k++) pts.push(Q[2 * k] + ',' + Q[2 * k + 1]);
      box.push(`<g class="hit" role="button" tabindex="0" data-h="${h}" aria-label="${t('house', h)}, ${S(s)}. ${ps.map(P).join(', ')}"><polygon points="${pts.join(' ')}"${h === 1 && K.lagLon !== null ? ' class="on"' : ''}/>${g}</g>`);
    }
    return `<svg class="chart" viewBox="-2 -2 304 304" role="group" aria-label="${t('nChart')}">${box.join('')}</svg>`;
  }
  const ySrc = id => { const s = C.YG[id][1]; return s === '-' ? t('srcNo') : s.split('+').map(x => { const b = x[0] === 'B', v = x.replace('B', '').split(', '), ch = v[0].split('.')[0]; return t(b ? 'srcYB' : 'srcYP', ch, v.map(n => n.split('.')[1]).join(', ')); }).join(' '); };
  function yBy(y) { return ['neecha', 'yk'].includes(y.id) || !(y.ps || (y.p && ['harsha', 'sarala', 'vimala', 'laksh'].includes(y.id))) ? '' : ' ' + t('yBy', list((y.ps || [y.p]).map(the))); }
  const tithiN = i => i % 15 === 14 ? t(i < 15 ? 'purnima' : 'amavasya') : t(i < 15 ? 'shukla' : 'krishna') + ' ' + (X || C).TITHI[i % 15];
  function vChart() {
    const Q = K.panchang, kn = K.lagLon !== null, dv = kn ? view.div : 1, tn = tithiN(Q.tithi), tr = (a, b) => `<tr><th>${a}</th><td>${b}</td></tr>`, W = kn ? Q.vara : new Date(Date.UTC(B.y, B.m - 1, B.d)).getUTCDay();
    return top(`<h1>${t('c' + dv)}</h1><p>${t('tapIt')}</p>${svg()}${kn ? seg('div', [[1, t('b1')], [9, t('b9')], [10, t('b10')]], view.div) : ''}`) + `<main>${splitNote()}<p style="margin-top:20px">${t(dv === 1 ? (kn ? 'x1' : 'x1u') : 'x' + dv)} ${t('starN')}</p>${edges()}${kn ? skyCard() : ''}
      <h2>${t('planets')}</h2><div class="list">${ALL.map(p => row('#chart/p' + p, PN(p), PI(p, 0), p === 'Ra' || p === 'Ke' ? null : LV(level(p)))).join('')}</div>
      <h2>${t('yogas')}</h2><p><small>${t('yNote')}</small></p>${K.yogas.slice().sort((a, b) => b.tone - a.tone).map(y => { const g = YG(y); return fold(g[0], '', [t(y.tone > 0 ? 'helps' : y.tone < 0 ? 'harms' : 'mild'), y.tone > 0 ? 'good' : y.tone < 0 ? 'bad' : 'mid'], `<p>${g[1]}${yBy(y)}</p><small>${ySrc(y.id)}</small>${mean('y' + y.id)}`); }).join('')}
      <h2>${t('details')}</h2>${fold(t('bd'), '', null, birthTable())}${fold(t('exact'), '', null, `<table class="tbl"><tbody>${kn ? tr(t('lagna'), `${S(K.ref)} ${dms(K.lagLon % 30)}<br><small>${N(J.nakOf(K.lagLon).i)}, ${t('pada', J.nakOf(K.lagLon).pada)}</small>`) : ''}${ALL.map(p => { const q = K.pl[p], ok = kn || p !== 'Mo'; return tr(P(p), `${S(q.sign)} ${ok ? dms(q.deg) : ''}<br><small>${[N(q.nak.i), ok ? t('pada', q.nak.pada) : '', q.dig === 'node' ? '' : DIG(q.dig), q.retro ? t('retro') : '', q.combust ? t('combust') : '', q.vargottama && ok ? t('vargo') : ''].filter(Boolean).join(', ')}</small>`); }).join('')}</tbody></table>`)}
      ${fold(t('panch'), '', null, `<table class="tbl"><tbody>${kn ? tr(t('tithi'), tn) : ''}${tr(t('nakshatra'), N(Q.nak.i))}${kn ? tr(t('yoga'), (X || C).YOGA[Q.yoga]) + tr(t('karana'), (X || C).KARANA[Q.karana]) : ''}${tr(t('vara'), (X ? dayN(W) : C.VARA[W]) + (W !== new Date(Date.UTC(B.y, B.m - 1, B.d)).getUTCDay() ? `<br><small>${t('varaN')}</small>` : ''))}${Q.sunrise && kn ? tr(t('sunrise'), ft(Q.sunrise, B.place.tz)) : ''}${tr(t('ayan'), dms(J.ayanamsa(J.toTime(K.o.ms))))}</tbody></table>`)}
      <h2>${t('style')}</h2><p><small>${t('styleN')}</small></p>${seg('style', ['East', 'North', 'South'].map(s => [s, t(s)]), view.style)}</main>`;
  }
  function edges() { // honest about births that sit on a boundary
    const near = (l, w) => { const x = l % w; return Math.min(x, w - x); }, o = [];
    if (K.lagLon !== null && near(K.lagLon, 30) < 0.75) o.push('nEdgeL'); if (K.lagLon !== null && near(K.pl.Mo.lon, 360 / 27) < 0.05) o.push('nEdgeM');
    if (!B.unk && born(B).flag) o.push(born(B).flag); if (B.place.tz && B.y < 1970) o.push('nOldZ'); if (Math.abs(B.place.lat) > 66) o.push('nPolar');
    return o.map(k => note(t(k))).join('');
  }
  const inDiv = (p, dv) => dv === 9 ? K.pl[p].d9 : dv === 10 ? K.pl[p].d10 : K.pl[p].sign;
  const chips = a => `<div class="chips">${a.map(p => `<button type="button" data-p="${p}">${P(p)}</button>`).join('')}</div>`;
  function sheetPlanet(p) {
    const seen = new Set(), q = K.pl[p], kn = K.lagLon !== null, dv = kn ? view.div : 1, lv = level(p), why = [DW(q.dig)], now = Date.now(), where = (s, h) => t('pIn', The(p), sg(s), h, X ? AREA(h).c : AREA(h).c.toLowerCase());
    if (q.retro) why.push(t('wRetro')); if (q.combust) why.push(t('wComb')); if (q.vargottama && (kn || p !== 'Mo')) why.push(t('wVar')); if (q.dig_bala) why.push(t('wDig')); if (K.yogas.some(y => y.id === 'neecha' && y.p === p)) why.push(t('wNb') + ' ' + t('srcYP', 7, '26-30'));
    const L = K.dasha.find(m => m.lord === p && m.end > now); let nx = null; for (const m of K.dasha) for (const a of m.sub) if (!nx && a.lord === p && a.end > now) nx = a;
    const s2 = inDiv(p, dv), h2 = dv === 1 ? 0 : J.houseFrom(s2, dv === 9 ? K.lag9 : K.lag10);
    return `<h2>${PN(p)}</h2><p class="big">${PI(p, 0)}${X ? '।' : '.'}</p><p>${PI(p, 1)}</p>${dv === 1 ? '' : `<h3>${t('c' + dv)}</h3><p>${where(s2, h2)}${s2 === q.sign ? ' ' + t('sameS') : ''}</p>`}
      <h3>${t('inBirth')}</h3><p>${where(q.sign, q.house)}</p><h3>${t('means')}</h3><ul class="say">${idle(p) ? `<li>${t('moRef')}</li>` : say(phRaw(p, q.house), srcP(p, q.house), mean(phId(p, q.house), seen))}${q.rules.map(h => say(LP(h, q.house), t('asRuler', h, X ? AREA(h).t : AREA(h).t.toLowerCase()) + ' ' + srcB(h, q.house), mean(lpId(h, q.house), seen))).join('')}</ul>
      ${p === 'Ra' || p === 'Ke' ? '' : `<h3>${t('howS')} <span class="${LV(lv)[1]}">${LV(lv)[0]}</span></h3>`}<p>${why.join(' ')}</p><h3>${t('active')}</h3><p>${L ? t('longP', span(fm(Math.max(L.start, K.o.ms)), fm(L.end))) : t('longX')} ${nx ? t('shortP', span(nx.start <= now ? t('now') : fm(nx.start), fm(nx.end))) : ''}</p>`;
  }
  function sheetHouse(h) {
    const dv = K.lagLon !== null ? view.div : 1, ref = dv === 9 ? K.lag9 : dv === 10 ? K.lag10 : K.ref, s = (ref + h - 1) % 12, L = J.LORD[s], here = ALL.filter(p => inDiv(p, dv) === s), a = K.areas[h - 1], v = VW(a.verdict);
    return `<h2>${t('house', h)}: ${X ? AREA(h).t : AREA(h).t.toLowerCase()}</h2><p class="big">${AREA(h).c}${X ? '।' : '.'}</p><h3>${t('signR')}</h3><p>${t('signRt', sg(s), the(L))}</p>${chips([L])}<h3>${t('here')}</h3>${here.length ? chips(here) : `<p>${t('hereN')}</p>`}
      ${dv === 1 ? `<h3>${t('means')} <span class="${v[1]}">${v[0]}</span></h3><p>${areaV(a)}</p><ul class="say">${houseSays(h)}</ul>` : `<p>${t('second')}</p>`}`;
  }
  function sheet(a) {
    const b = a[0] === 'p' && K.pl[a.slice(1)] ? sheetPlanet(a.slice(1)) : a[0] === 'h' && +a.slice(1) >= 1 && +a.slice(1) <= 12 ? sheetHouse(+a.slice(1)) : '';
    return b && `<div class="shade" id="shade"><div class="sheet" role="dialog" aria-modal="true" tabindex="-1"><div class="grab"><button type="button" class="btn" id="close">${t('close')}</button></div><div class="body">${b}</div></div></div>`;
  }

  /* ---------- timing ---------- */
  const themes = p => list([...new Set(K.pl[p].rules.concat(K.pl[p].house))].map(HT));
  function good(p) { const q = K.pl[p]; if (p === 'Ra' || p === 'Ke') return ![8, 12].includes(q.house) && !(p === 'Ke' && q.house === 2); return J.strength(K, p) + ([6, 8, 12].includes(q.house) ? -1.5 : 1) > 0; }
  const mdI = (p, x) => x ? (x.tone > 0 || (x.tone === 0 && good(p)) ? 0 : 1) : good(p) ? 0 : 1, mdFor = (p, x) => MD(p, mdI(p, x)), mdM = b => b ? pln('md') : '';
  function vTiming() {
    const now = Date.now(), d = J.dashaAt(K.dasha, now), ab = s => B.unk ? t('abt', s) : s; if (!sade) sade = J.sadeSati(K.signs.Mo, K.o.ms, Math.max(90, (now - K.o.ms) / (365.25 * J.DAY) + 35)); let head = `<h1>${t('nTiming')}</h1><p class="big">${t('dEnd')}</p>`, cur = '';
    if (d) {
      const { m, a } = d, x = J.antarTone(K, m.lord, a.lord), tr = J.transits(K, now).list, ju = tr.find(y => y.p === 'Ju'), sa = tr.find(y => y.p === 'Sa'), pc = (now - m.start) / (m.end - m.start) * 100;
      head = `<h1>${t(x.tone > 0 ? 'ph1' : x.tone < 0 ? 'phm' : 'ph0')}</h1><p class="big">${t('focus', ab(fm(a.end)), themes(a.lord))}</p>`;
      cur = `<h2>${t('bigger')}</h2><p>${t('bigT', the(m.lord), span(ab(fm(Math.max(m.start, K.o.ms))), ab(fm(m.end))), themes(m.lord))}</p><div class="bar" role="img" aria-label="${Math.round(pc)}%"><i style="width:${pc.toFixed(1)}%"></i></div>
        <p style="margin-top:12px">${t('bookS', the(m.lord))} ${mdFor(m.lord)}</p>${mdM(mdI(m.lord))}${a.lord === m.lord ? '' : `<p>${t('within', the(a.lord))} ${mdFor(a.lord, x)}</p>`}${mdM(!mdI(m.lord) && a.lord !== m.lord && mdI(a.lord, x))}<h2>${t('slowNow')}</h2><ul class="say">${say((ju.good ? '+' : '-') + TR('Ju', ju.h), t('fJu'), mTr(ju))}${say((sa.good ? '+' : '-') + TR('Sa', sa.h), t('fSa'), mTr(sa))}</ul>${foot('srcT')}`;
    }
    const nxt = []; for (const m of K.dasha) for (const a of m.sub) if (a.end > now && a.start < now + 12 * 365.25 * J.DAY && !(d && a === d.a)) nxt.push([m, a]);
    const ss = sade.find(r => now >= r.start && now < r.end), nx = sade.find(r => r.start > now);
    return top(head) + `<main>${splitNote()}${B.unk ? note(t('unkDates')) : ''}${cur}${nxt.length ? `<h2>${t('coming')} *</h2>${foot('nTimes')}` : ''}${nxt.map(([m, a]) => { const x = J.antarTone(K, m.lord, a.lord); return fold(span(fm(a.start), fm(a.end)), themes(a.lord), TN(x.tone), `<p>${mdFor(a.lord, x)}</p><small>${t('inP', P(a.lord), P(m.lord))} ${t('srcD')}</small>${mdM(mdI(a.lord, x))}`); }).join('')}
      <h2>${t('sade')}</h2><p class="big">${ss ? t('ss1', fm(ss.end)) : nx ? t('ss2', fm(nx.start)) : t('ss3')}</p><p>${t('ssT')}</p>${fold(t('ssAll'), '', null, sade.map(r => `<h3>${span(fm(r.start), fm(r.end))}</h3><table class="tbl"><tbody>${r.parts.map(q => `<tr><th>${t('sp' + q.ph)}</th><td>${span(fd(q.start), fd(q.end))}</td></tr>`).join('')}</tbody></table>`).join(''))}
      <h2>${t('allP')}</h2>${K.dasha.map(m => fold(P(m.lord), span(fm(Math.max(m.start, K.o.ms)), fm(m.end)), null, `<p>${mdFor(m.lord)}</p><p><small>${t('srcD')}</small></p>${mdM(mdI(m.lord))}<table class="tbl"><tbody>${m.sub.filter(a => a.end > K.o.ms).map(a => `<tr><th>${P(a.lord)}</th><td>${span(fd(Math.max(a.start, K.o.ms)), fd(a.end))}</td></tr>`).join('')}</tbody></table>`)).join('')}</main>`;
  }

  /* ---------- today ---------- */
  function dayWord(off) { const T = J.transits(K, Date.now() + off * J.DAY), mo = T.list.find(x => x.p === 'Mo'), ta = C.TARA[T.tara], n = (mo.good ? 1 : -1) + ta[1]; return [t(n > 1 ? 'dw2' : n === 1 ? 'dw1' : n < -1 ? 'dwm2' : n === -1 ? 'dwm1' : 'dw0'), T, mo, ta]; }
  function dayTable(base) {
    const z = B.place.tz, d = new Date(base + offAt(z, base)), w = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()), wd = d.getUTCDay(), a = J.almanac(toUTC(z, w + J.DAY / 2).ms, B.place.lat, B.place.lon, wd); if (!a) return '';
    const day = ms => Math.floor((ms + offAt(z, ms)) / J.DAY), till = x => `<br><small>${t('until', ft(x.end, z) + (day(x.end) > w / J.DAY ? ` (${t('nextDay')})` : ''))}</small>`, tr = (p, q) => `<tr><th>${p}</th><td>${q}</td></tr>`;
    return `<h2>${t('dayP')}</h2><p>${t('dayFor', `${d.getUTCDate()} ${shortM(d.getUTCMonth())} ${d.getUTCFullYear()}`, esc(pname(B.place)))}</p><table class="tbl"><tbody>${tr(t('vara'), X ? dayN(wd) : C.VARA[wd])}${tr(t('tithi'), tithiN(a.tithi.v) + till(a.tithi))}${tr(t('nakshatra'), N(a.nak.v) + till(a.nak))}${tr(t('sunR'), ft(a.sr, z))}${tr(t('sunS'), ft(a.ss, z))}${tr(t('rahu') + STAR, span(ft(a.rahu[0], z), ft(a.rahu[1], z)))}</tbody></table>${foot('nRahu')}`;
  }
  function vToday() {
    const base = Date.now() + view.off * J.DAY, [w, T, mo, ta] = dayWord(view.off), lab = view.off === 0 ? t('today') : view.off === 1 ? t('tomorrow') : view.off === -1 ? t('yesterday') : dayN(ist(base).getUTCDay());
    const ch = []; for (const [p, sp] of [['Ju', 5], ['Sa', 8], ['Ra', 10]]) for (const g of J.ingresses(p, base, base + 900 * J.DAY, sp * J.DAY)) ch.push([p, g]); ch.sort((a, b) => a[1].t - b[1].t);
    return top(`<h1>${w}</h1><p class="big">${lab}, ${fd(base)}</p><div class="day"><button type="button" class="btn" data-day="-1">${t('prevD')}</button>${view.off ? `<button type="button" class="btn" data-day="0">${t('today')}</button>` : ''}<button type="button" class="btn" data-day="1">${t('nextD')}</button></div>`) + `<main>${splitNote()}
      <h2>${t('short')}</h2><ul class="say">${say((mo.good ? '+' : '-') + TR('Mo', mo.h), t('dMoon', S(mo.sign)))}${say((ta[1] > 0 ? '+' : ta[1] < 0 ? '-' : '~') + (X ? part(X.TARA[T.tara], 1) : ta[2]), t('dStar', N(T.nak), X ? part(X.TARA[T.tara], 0) : ta[0]))}</ul>
      ${dayTable(base)}<h2>${t('weeks')}</h2><ul class="say">${T.list.filter(x => x.p !== 'Mo').map(x => say((x.good ? (x.blockedBy.length ? '~' : '+') : '-') + TR(x.p, x.h) + (x.blockedBy.length ? ' ' + t('held') + STAR : ''), t('tFrom', the(x.p), x.h), mTr(x))).join('')}</ul>${T.list.some(x => x.p !== 'Mo' && x.blockedBy.length) ? foot('nTaught') : ''}${foot('srcT')}
      <h2>${t('bigCh')}</h2><table class="tbl"><tbody>${ch.slice(0, 6).map(([p, g]) => `<tr><th>${fd(g.t)}</th><td>${TR(p, J.houseFrom(g.to, K.signs.Mo))}<br><small>${t('enters', P(p), S(g.to))}</small></td></tr>`).join('')}</tbody></table>${ch.slice(0, 6).some(([p, g]) => (C.WT[p] || []).includes(J.houseFrom(g.to, K.signs.Mo))) ? pln('turn') : ''}</main>`;
  }

  /* ---------- past life ---------- */
  const PT = PastText, pw = (k, c) => PT[k][lang][c], Q0 = q => [Math.floor(q / 4), q % 4 + 1];
  const cap = s => s[0].toUpperCase() + s.slice(1), src = s => `<p class="src"><b>${t('pSrc')}:</b> ${s.replace(/ (?=\d)/g, '\u00A0')}</p>`, why = s => `<p class="why"><b>${t('pWhy')}:</b> ${s}</p>`;
  const ph = (...a) => src(t('pSrcP', a.map(([c, ...v]) => t(v.length > 1 || String(v[0]).includes(' ') ? 'pV2' : 'pV1', c, list(v))).join('; '))); // [chapter, verse, verse]
  function pastStory(q) { // one of the 108 lives, what followed it, and what the book asks
    const [after, now, mend, hard, gift, more] = PT.codes[q], [n, p] = Q0(q), s = src(t('pSrcK', q > 3 ? q + 4 : ['2–3', 4, 5, 6][q])), li = l => `<ul class="tips">${l.map(x => `<li>${x}</li>`).join('')}</ul>`, has = c => more.includes(c);
    const made = gift.map(g => g.match(/^([gsmn])(\d+):(\w+)$/)).filter(Boolean), give = gift.filter(g => !g.includes(':')), weigh = made.some(m => +m[2]) || give.some(g => /^(coins|gold)\d/.test(g));
    const todo = [...mend.map(c => pw('mend', c)), ...(give.length ? [t('bGive', list(give.map(c => pw('gift', c))))] : []), ...made.map(m => t('pMake_' + m[1] + (+m[2] ? '' : '0'), pw('shape', m[3]), m[2]))];
    return `<p>${t('pLead', N(n), p)}</p><p class="big">${[PT[lang][q], ...more.filter(c => c !== 'seven').map(c => pw('extra', c))].join(' ')}</p>${has('sati') ? `<p class="foot"><small>${t('pSati')}</small></p>` : ''}${s}<h3>${t('pThen')}</h3><p>${t('pThenI')}</p><ol class="path">${after.map(c => `<li>${pw('after', c)}</li>`).join('')}<li class="now"><b>${t('pNow')}</b>${now.length ? `<small>${t('pGift', list(now.map(c => pw('now', c))))}</small>` : ''}</li></ol>${s}
      <h3>${t('pHard')}</h3>${li(hard.map(c => pw('hard', c)))}<p class="foot"><small>${t('pHardN')}</small></p>${s}
      <h3>${t('pMend')}</h3>${li(todo)}<p>${t('pProm')}${has('seven') ? ' ' + t('pSeven') : ''}</p><p class="foot"><small>${weigh ? t('pPala') + ' ' : ''}${t('bPay')}</small></p>${s}`;
  }
  /* the Phaladeepika part: each question has its answer, the reason in this chart, and the verse */
  const VARNA = { Su: 'Su', Ma: 'Su', Mo: 'Mo', Me: 'Me', Ju: 'Ju', Ve: 'Ju', Sa: 'Sa' }, GUNA = { Su: 'sattva', Mo: 'sattva', Ju: 'sattva', Me: 'rajas', Ve: 'rajas', Ma: 'tamas', Sa: 'tamas' }, KINDV = { Su: 17, Mo: 17, Ma: 18, Me: 18, Ju: 19, Ve: 19, Sa: 20 }, DIRS = ['east', 'south', 'west', 'north'];
  function pastKarma(H) {
    const now = Date.now(), end = X ? '।' : '.', ans = s => `<p class="big"><b>${s}</b></p>`, qa = (q, a, body) => `<h3>${t(q)}</h3>${ans(a)}${body}`, low = s => X ? s : s.toLowerCase();
    const kind = b => `<p>${t('pKind', the(b.lord), t('pk_' + b.form + '_' + b.lord))}</p>`, formWhy = (b, h) => `${t('pRul', The(b.lord), sg(b.sign), h)} ${t('pWf_' + b.why, the(H.rise), S(b.sign))}`, fv = b => b.form === 'plant' ? 27 : 28, kv = b => [2, b.form === 'plant' ? 37 : KINDV[b.lord]];
    const dir = b => t('pDir', low(t(DIRS[b.dir]))), placeWhy = b => `${cap(t('pWp_' + b.stand, the(b.lord)))} ${t('pWd', sg(b.sign))}`, land = b => ['gods', 'far'].includes(b.place) ? [25] : [25, 26];
    const state = p => { const q = K.pl[p]; return [[6, 8, 12].includes(q.house) && t('pb_in', q.house), q.combust && t('pb_sun'), q.dig === 'debilitated' && t('pb_low'), ['enemy', 'greatenemy'].includes(q.dig) && t('pb_enemy')].filter(Boolean); };
    const inOr = (p, h) => K.pl[p].house === h ? [t('pb_in', h)] : [], evil = p => [6, 8, 12].filter(h => K.lordOf(h) === p).map(h => t('pb_ru', h)), tag = (p, a) => a.length ? `${the(p)} (${[...new Set(a)].join(', ')})` : the(p);
    const m = H.merit, touch = p => K.pl[p].house === 9 ? [t('pb_in', 9)] : [t('pb_see')], helps = m.help.map(p => tag(p, touch(p))), harms = m.harm.map(p => p === m.lord ? tag(p, [t('pb_ru', 9), ...state(p)]) : tag(p, [...touch(p), ...(K.pl[p].house === 9 ? evil(p) : [])]));
    const sum = `${cap(t('pmHelp', helps.length ? list(helps) : t('pmNone')))} ${t('pmHarm', harms.length ? list(harms) : t('pmNone'))}`, lost = m.verse === '15.3' ? [tag(m.lord, state(m.lord))] : harms.filter((x, i) => m.harm[i] === m.lord || evil(m.harm[i]).length && K.pl[m.harm[i]].house === 9);
    const mWhy = m.state === 'whole' ? t('pWm_whole', the(m.lord)) + ' ' + t('pmHelp', list(helps)) : m.state === 'part' ? `${t('pWm_part', the(m.lord))} ${sum}` : t(m.verse === '15.3' ? 'pWm_lord' : 'pWm_house', list(lost));
    const P5 = K.lordOf(5), T = H.pay, A = H.after, clash = A.worlds.some(w => !!A.up === ['yama', 'hell'].includes(w[1])), DV = { Su: 20, Mo: 20, Ma: 20, Me: 20, Ju: 21, Ve: 21, Sa: 21, Ra: 22, Ke: 22 }, SITV = { Su: 4, Mo: 7, Ma: 10, Me: 13, Ju: 16, Ve: 19, Sa: 24, Ra: 27, Ke: 32 };
    const debt = p => tag(p, [...(p === P5 ? [t('pb_ru', 5)] : []), ...inOr(p, 5), ...(p === 'Ra' || p === 'Ke' ? (K.pl[p].house === 5 ? [] : [t('pb_with', 5)]) : [...state(p), ...(K.pl[p].house === 5 ? evil(p) : [])])]), years = span(fm(T.start), fm(T.end));
    return `<h3>${t('pK1')}</h3><p>${t('pK2')}</p><ul class="tips"><li>${t('pK3')}</li><li>${t('pK4')}</li><li>${t('pK5')}</li></ul>${ph([1, 14, 16], [12, 19, 23], [14, 22, 24], [20, 13])}
      ${qa('pQf', t('pf_' + H.past.form), kind(H.past) + why(formWhy(H.past, 9)) + ph([14, 24, fv(H.past), 29], kv(H.past)))}
      ${qa('pQp', t('pp_' + H.past.place), `<p>${dir(H.past)}${H.home ? ' ' + t('pHome') : ''}</p>${why(placeWhy(H.past))}${ph([14, 24, ...land(H.past), ...(H.home ? [29] : [])], [1, 9])}`)}
      ${qa('pQv', t('pv_' + VARNA[H.past.lord]), `<p>${t('pg_' + GUNA[H.past.lord])}</p>${why(t('pWv', the(H.past.lord)))}${ph([14, 24, 29], [2, 24])}`)}
      ${qa('pQm', t('pm_' + m.state), `<p>${t('pmN')}</p>${m.sits.map(p => `<p>${t('pSit', The(p), t('pn_' + p))}</p>`).join('')}${m.state === 'lost' && m.sits.some(p => !['Sa', 'Ra', 'Ke', 'Ma'].includes(p)) ? `<p>${t('pAx')}</p>` : ''}${why(mWhy)}${ph([1, 14], [15, ...(m.state === 'lost' ? [+m.verse.slice(3)] : m.state === 'part' ? [1, 3, 5] : [1])], ...(m.sits.length ? [[8, ...m.sits.map(p => SITV[p]).sort((a, b) => a - b)]] : []))}`)}
      ${H.debts.length ? `<h3>${t('pQd')}</h3><ul class="say2">${H.debts.map(p => `<li><b>${t('pd_' + p)}</b><br><small>${cap(debt(p))}</small></li>`).join('')}</ul><p>${t('pdE')}</p><p>${t('pdC')}</p>${why(t('pdW'))}${ph([12, 19, ...new Set(H.debts.map(p => DV[p]).sort()), 23, 24])}` : qa('pQd', t('pd0'), why(t('pd0W', The(P5))) + ph([12, 19]))}
      ${qa('pQt', T.far ? t('pt_far') : years, `<p>${T.far ? t('pt_farN', years) : t('pt_' + (T.end < now ? 'past' : T.start <= now ? 'now' : 'next')) + ' ' + t(T.ok ? 'pt_ok' : 'pt_bad')}</p>${why(t(T.ok ? 'pWt_ok' : 'pWt_bad', the(T.lord)))}${ph([1, 16], ...(T.far ? [[13, 6]] : []), [20, ...(T.ok ? [13, 14] : [14, 20])])}`)}
      ${qa('pQa', t(A.up ? 'pa_up' : 'pa_down'), `${A.worlds.length ? `<p>${t('pAw')}</p><ul class="tips">${A.worlds.map(w => `<li>${cap(t('pl_' + w[1]))} <small>(${the(w[0])})</small></li>`).join('')}</ul>${clash ? `<p>${t('pAx')}</p>` : ''}` : ''}${why(A.up ? t('pWa_up', The(A.lord), t('pu_' + A.up)) : t('pWa_down', The(A.lord)))}${ph([14, 22, ...(A.worlds.length ? [23] : [])])}`)}
      ${qa('pQn', t('pf_' + H.next.form), `${kind(H.next)}<p>${t('pp_' + H.next.place)}${end} ${dir(H.next)}${H.home ? ' ' + t('pHomeN') : ''}</p>${why(formWhy(H.next, 5) + ' ' + placeWhy(H.next))}${ph([14, 24, ...land(H.next), fv(H.next), 29], [1, 9], kv(H.next))}`)}`;
  }
  /* the Bhrigu Samhita part: every planet pattern this chart meets, with its past life, this life, ages, remedy, reason and verse */
  const BT = BhriguText, bw = (k, c) => BT[k][lang][c], num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
  function bhFact([k, a, b, d]) {
    const who = (p, n) => n ? t('bLord', n, P(p)) : the(p), at = l => list(l.map(p => t('bk_h', P(p), K.pl[p].house)));
    if (k === 'in') return cap(t('bk_in', who(a, b), d));
    if (k === 'sign') return cap(['mal', 'ben', 'enemy', 'friend', 'high', 'low', 'own', 'virgo'].includes(d) ? t('bk_' + d, who(a, b), S(K.signs[a])) : t('bk_sg', who(a, b), S(K.signs[a]), the(d)));
    if (k === 'with' || k === 'seen') return cap(t('bk_' + k, who(a, b), list(d.map(the))));
    if (k === 'hard' || k === 'home') return cap(t('bk_' + k, who(a, b)));
    if (k === 'eyes') return t('bk_eyes', a, list(b.map(the)));
    return t('bk_' + k + (k === 'MS2' && b === 'mal' ? 'm' : ''), at(a));
  }
  function bhBody(r) {
    const y = r.y, para = (k, l) => l.length ? `<p>${l.map(c => bw(k, c)).join(' ')}</p>` : '', god = g => /^L\d/.test(g) ? t('bLord', g.slice(1), P(K.lordOf(+g.slice(1)))) : /^(Su|Mo|Ma|Me|Ju|Ve|Sa|Ra|Ke)$/.test(g) ? the(g) : bw('god', g);
    const age = s => { const [, a, o, c] = s.match(/^([\d,-]+)([+=])([\w+]+)$/); return `<tr><th>${o === '+' ? t('bFrom', a) : a[0] === '-' ? t('bTo', a.slice(1)) : t('bAt', a.replace(/,/g, ', ').replace('-', '\u2013'))}</th><td>${c.split('+').map(x => cap(bw('age', x))).join('<br>')}</td></tr>`; };
    const ages = []; y.ages.forEach(s => { const [, k, c] = s.match(/^([\d,-]+[+=])(\w+)$/), j = ages.findIndex(x => x.k === k); if (j < 0) ages.push({ k, c }); else ages[j].c += '+' + c; });
    const give = y.gifts.filter(g => BT.gift.en[g]), acts = y.gifts.filter(g => BT.act.en[g]), births = +y.loss.find(x => /^\d$/.test(x)), bad = y.loss.filter(x => !/^\d$/.test(x)), warn = list(bad.map(c => bw('loss', c)));
    const todo = [y.say.length && (+y.say[1] ? t('bSay', list(y.say[0].split('+').map(god)), num(y.say[1])) : t('bSay0', list(y.say[0].split('+').map(god)))), give.length && t('bGive', list(give.map(c => bw('gift', c)))), ...acts.map(c => bw('act', c)), bad.length && (births ? t('bElseN', warn, births) : t('bElse', warn))].filter(Boolean);
    return `${y.past.length ? `<h3>${t('bPast')}</h3>${para('past', y.past)}` : ''}${y.now.length ? `<h3>${t('bNow')}</h3>${para('now', y.now)}` : ''}${y.ages.length ? `<h3>${t('bAge')}</h3><table class="tbl"><tbody>${ages.map(x => age(x.k + x.c)).join('')}</tbody></table>` : ''}${todo.length ? `<h3>${t('bDo')}</h3><ul class="tips">${todo.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${why([...new Set(r.why.map(bhFact))].join(' '))}${src(t('bSrc', y.ch, y.v))}`;
  }
  function pastBhrigu() {
    const m = Bhrigu.match(K), L = m.full.length ? m.full : [m.near], one = (r, i) => fold(t('bY', r.y[lang]), '', null, bhBody(r)).replace('<details>', i ? '<details>' : '<details open>');
    return `<p>${m.full.length ? t('bI', L.length) : t('bNear', m.near.n, m.near.met.length)}</p>${L.length > 1 ? `<p>${t('bC')}</p>` : ''}${L.map(one).join('')}<p class="foot"><small>${t('bPay')}</small></p>${fold(t('bQ'), '', null, `<p>${t('bA1')}</p><p>${t('bA2')}</p>`)}`;
  }
  function pastWorlds() { // with no birth time, every answer the day allows
    if (!B.unk) return { L: Past.world(K), any: false };
    const [a, b] = dayRange(), L = [], n = Math.max(2, Math.ceil((b - a) / 2700000));
    for (let i = 0; i <= n; i++) { const ms = Math.min(b - 1000, a + (b - a) * i / n); for (const w of Past.world(J.chart({ ms, lat: B.place.lat, lon: B.place.lon, timeKnown: true, off: offAt(B.place.tz, ms) }))) if (!L.some(x => x.world === w.world && x.rank === w.rank)) L.push(w); }
    return { L, any: L.length > 1 };
  }
  const dayRange = () => { if (split) return [split.e[split.i], split.e[split.i + 1]]; const z = B.place.tz, w = Date.UTC(B.y, B.m - 1, B.d); return [toUTC(z, w).ms, toUTC(z, w + J.DAY).ms]; };
  function vPast() {
    const z = B.place.tz, l = K.pl.Mo.lon, W = pastWorlds(), H = Past.ninth(K), nx = B.unk ? null : Past.beside(l), name = q => `${N(Q0(q)[0])}, ${t('pada', Q0(q)[1])}`, near = K.lagLon === null ? 9 : Math.min(K.lagLon % 30, 30 - K.lagLon % 30);
    const story = B.unk ? `${splitNote()}<h2>${t('pStory')}</h2><p>${t('pUnk')}</p>${Past.quarters(...dayRange()).map(x => fold(span(ft(x.start, z), ft(x.end, z)), name(x.q), null, pastStory(x.q))).join('')}`
      : `<h2>${t('pStory')}</h2>${pastStory(Past.quarter(l))}${nx === null ? '' : `<p>${t('pEdge')}</p>${fold(name(nx), '', null, pastStory(nx))}`}`;
    const edge = near < 0.75 ? note(t('nEdgeL').replace(/^\* /, '')) : '';
    const world = w => `<p class="big"><b>${t('pw_' + w.world)}</b></p><p>${t('pr_' + w.rank, the(w.lord))}</p>${why(W.L.length > 1 ? t('pWb1', the(w.by), the(w.lord)) : cap(t('pWb', the(w.by), the(w.by === 'Su' ? 'Mo' : 'Su'), the(w.lord))))}${src(t('pSrcB'))}`;
    return top(`<h1>${t('nPast')}</h1><p class="big">${t('pSub')}</p>`) + `<main>${story}
      <h2>${t('bT')}</h2>${H ? edge + pastBhrigu() : `<p>${t('pTime')}</p>`}
      <h2>${t('pWorld')}</h2>${W.any ? `<p>${t('pSome')}</p>` : W.L.length > 1 ? `<p>${t('pTwo')}</p>` : ''}${W.L.map(world).join('')}
      <h2>${t('pKar')}</h2>${H ? pastKarma(H) : `<p>${t('pTime')}</p>`}
      ${note(t('pDiff'))}${fold(t('pQ1'), '', null, `<p>${t('pA1')}</p>`)}${fold(t('pQ2'), '', null, `<p>${t('pA2')}</p>`)}${fold(t('forAst'), '', null, `<p>${t('pA3')}</p><p>${t('bA3')}</p><p>${t('pA4')}</p>`)}</main>`;
  }

  /* ---------- marriage matching ---------- */
  function vMatch() {
    const slot = (k, n) => `<h2>${n}</h2><a class="rowl pick" href="#pick/${k}">${M[k] ? `<span class="t"><b>${bdate(M[k])}</b><small>${esc(pname(M[k].place))}, ${when(M[k])}</small></span><span class="v">${t('change')}</span>` : `<span class="t"><b>${t('choose')}</b></span>`}</a>`;
    return top(`<h1>${t('mName')}</h1><p class="big">${t('mIntro')}</p>`, B ? 'answers' : 'home') + `<main>${slot('g', t('groom'))}${slot('b', t('bride'))}<div id="err" class="err" role="alert" hidden></div><button type="button" class="cta" id="mgo">${t('mGo')}</button></main>`;
  }
  const age = (b, n) => Date.UTC(b.y + n, b.m - 1, b.d) - J.IST;
  function vResult() {
    if (!M.g || !M.b || same(M.g, M.b)) return vMatch(); const now = Date.now(); if (age(M.g, 18) > now || age(M.b, 18) > now) return top(`<h1>${t('mName')}</h1><p class="big">${t('mAdult')}</p>`, 'match') + '<main></main>';
    const bg = build(M.g), bb = build(M.b), G = bg.c, W = bb.c, r = MT.koota(G, W), s = r.total, f = x => String(Math.round(x * 10) / 10), got = id => r.rows.find(x => x.id === id).got, mg = c => c.yogas.find(y => y.id.startsWith('mangal')), a = mg(G), b = mg(W);
    const sa = !!a && a.id === 'mangal', sb = !!b && b.id === 'mangal', low = x => X ? x : x.toLowerCase();
    const chk = [got('nadi') ? '+' + t('nadi1') : r.nadiCancel ? '~' + t('nadiX') : '-' + t('nadi0'), got('bhakoot') ? '+' + t('bh1') : r.bhakootCancel ? '~' + t('bhX') : '-' + t('bh0'), !a && !b ? '+' + t('mg0') : sa && sb ? '+' + t('mg2') : sa || sb ? '-' + t('mg1', low(t(sa ? 'groom' : 'bride'))) : '~' + t('mg1x')];
    const from = Math.max(now, age(M.g, 21), age(M.b, 18)), Y = MT.together(G, W, C.T.marriage, from, from + 8 * 365.25 * J.DAY), each = (c, n) => { const T = TT('marriage'), v = J.topic(c, T).v; return `<tr><th>${n}</th><td><b class="${VW(v)[1]}">${VW(v)[0]}</b><br>${T[v][0]}</td></tr>`; };
    return top(`<h1>${t('mScore', f(s))}</h1><p class="big">${t(s >= 33 ? 'mv3' : s >= 25 ? 'mv2' : s >= 18 ? 'mv1' : 'mv0')}</p><p>${t('groom')}: ${bdate(M.g)}<br>${t('bride')}: ${bdate(M.b)}</p>`, 'match') + `<main>${M.g.unk || M.b.unk ? note(t('mUnk')) : ''}${splitNote(M.g, bg.sp, G, 'partg')}${splitNote(M.b, bb.sp, W, 'partb')}
      <h2>${t('mWatch')}</h2><ul class="say">${chk.map((x, i) => say(x, '', i === 2 && sa !== sb ? pln('mangal') : '')).join('')}</ul>
      <h2>${t('mParts')}</h2>${r.rows.map(x => { const [n, ...d] = t('k_' + x.id).split(': '), q = x.got / x.max; return `<div class="kt"><div><b>${n}${KS.includes(x.id) ? STAR : ''}</b><span class="v ${q >= 0.6 ? 'good' : q > 0.25 ? 'mid' : 'bad'}">${f(x.got)} / ${x.max}</span></div><div class="bar"><i style="width:${q * 100}%"></i></div><small>${(x => x[0].toUpperCase() + x.slice(1))(d.join(': '))}${KS.includes(x.id) ? ' ' + t('nKoota') : ''}</small></div>`; }).join('')}
      <h2>${t('mYears')}</h2>${Y.length ? `<ul class="when">${Y.map(w => `<li class="good">${span(w.start <= now ? t('now') : fm(w.start), fm(w.end))}</li>`).join('')}</ul>` : `<p>${t('mNoY')}</p>`}
      <h2>${t('mDates')}</h2><div id="dates" aria-live="polite"><p class="find"><i class="orb"></i>${t('mFind')}</p></div>
      <h2>${t('mEach')}</h2><table class="tbl"><tbody>${each(G, t('groom'))}${each(W, t('bride'))}</tbody></table>${note(t('mNote'))}</main>`;
  }
  const KS = ['vashya', 'yoni', 'gana'];
  // days on the published 2027 list used for comparison (March was not available)
  const PUB = { 1: [15, 18, 19, 20, 24, 26, 27, 30, 31], 2: [2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27, 28], 4: [18, 19, 21, 23, 24, 25, 26, 27, 28], 5: [4, 7, 9, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 30, 31], 6: [1, 5, 9, 10, 11, 12, 13, 15, 16, 17, 19, 20, 21, 26, 27, 28], 7: [7, 8, 9, 11, 12], 8: [], 9: [], 10: [], 11: [10, 11, 15, 16, 20, 21, 23, 24, 25, 26, 29], 12: [2, 7, 9, 12, 13, 14] };
  function unlisted(ms, z) { const d = new Date(ms + offAt(z, ms)), m = d.getUTCMonth() + 1; return d.getUTCFullYear() === 2027 && !!PUB[m] && !PUB[m].includes(d.getUTCDate()); }
  let job = 0, cache = {};
  function joined(L) { // one entry per clean stretch, even when it runs past a sunrise
    const out = []; for (const x of L) { const p = out[out.length - 1]; if (p && x.day === p.day) continue; if (p && p.w.n === x.w.n && p.w.sign === x.w.sign && Math.abs(x.w.start - p.w.end) < J.DAY / 36) { p.w = Object.assign({}, p.w, { end: x.w.end }); p.lagnas = p.lagnas.concat(x.lagnas); p.v = Math.max(p.v, x.v); p.day = x.day; } else out.push(Object.assign({}, x)); }
    return out;
  }
  function findDates() { // worked out in slices so the screen never freezes
    const id = ++job, now = Date.now(), G = build(M.g).c, W = build(M.b).c, from = Math.max(now, age(M.g, 21), age(M.b, 18)), pl = M.b.place, key = JSON.stringify([M.g, M.b, Math.floor(now / J.DAY)]);
    const show = L => {
      const box = document.getElementById('dates'); if (!box) return; const z = pl.tz, end = (s, e) => ft(e, z) + (Math.floor((e + offAt(z, e)) / J.DAY) > Math.floor((s + offAt(z, s)) / J.DAY) ? ` (${t('nextDay')})` : '');
      box.innerHTML = L.length ? `<p>${t('mDateT', esc(pname(pl)))}</p><ul class="mdates">${L.map(x => { const wd = new Date(x.w.start + offAt(z, x.w.start)).getUTCDay(), best = !unlisted(x.w.start, z) && x.v >= 1 && x.lagnas.length && [1, 3, 4, 5].includes(wd); return `<li><b>${dayN(wd)}, ${fd(x.w.start, z)}${unlisted(x.w.start, z) ? STAR : ''}</b>${best ? `<span class="v good">${t('mBest')}</span>` : ''}<span>${span(ft(x.w.start, z), end(x.w.start, x.w.end))}, ${N(x.w.n)}</span>${x.lagnas.length ? `<small>${t('mLagna', S(x.lagnas[0].g), span(ft(x.lagnas[0].start, z), ft(x.lagnas[0].end, z)))}</small>` : ''}${unlisted(x.w.start, z) ? `<small>${t('nDate')}</small>` : ''}</li>`; }).join('')}</ul><p><small>${t('mPriest')} ${t('nDateC')}</small></p>` : `<p>${t('mNoD')}</p>`;
    };
    if (cache.key === key) { show(cache.L); return; } const L = []; let d = from;
    const step = () => { if (id !== job || route() !== 'result') return; L.push(...MT.days(d, Math.min(d + 30 * J.DAY, from + 1096 * J.DAY), pl.lat, pl.lon, G, W, 0, offAt(pl.tz, from))); d += 30 * J.DAY; if (joined(L).length < 13 && d < from + 1096 * J.DAY) setTimeout(step, 0); else { cache = { key, L: joined(L).slice(0, 12) }; show(cache.L); } };
    setTimeout(step, 30);
  }

  /* ---------- help ---------- */
  function vHelp() {
    return top(`<h1>${t('nHelp')}</h1>`) + `<main><h2>${t('lang')}</h2>${seg('lang', LANGS, lang)}<h2>${t('size')}</h2>${seg('size', [0, 1, 2].map(i => [i, t('s' + i)]), size)}
      ${WEB ? `<h2>${t('getApp')}</h2>${dlBtn('getapp')}<ol class="steps"><li>${t('dl1')}</li><li>${t('dl2')}</li><li>${t('dl3')}</li></ol><p><small>${t('dl4')}</small></p>` : ''}<h2>${t('howUse')}</h2><ul class="tips">${[1, 2, 3, 6, 4, 5].map(i => `<li>${t('u' + i)}</li>`).join('')}</ul><h2>${t('words')}</h2><p>${t('wordsT')}</p>${fold(t('starQ'), '', null, `<p>${t('starA')}</p>`)}${(X ? X.HELP.map(s => s.split(' | ')) : C.HELP).map(([q, a]) => fold(q, '', null, `<p>${a}</p>`)).join('')}
      <h2>${t('believe')}</h2><p>${t('d1')} ${t('d2')}</p><p>${t('bel1')}</p><p>${t('bel2')}</p><button type="button" class="link" id="again">${t('notice')}</button><h2>${t('forAst')}</h2>${fold(t('techT'), '', null, [1, 2, 3, 4, 5].map(i => `<p>${t('tech' + i)}</p>`).join(''))}</main>`;
  }

  /* ---------- router ---------- */
  const V = { answers: vAnswers, topic: vTopic, area: vArea, chart: vChart, timing: vTiming, today: vToday, past: vPast, help: vHelp, match: vMatch, result: vResult, day: vDay }, TAB = { day: 'answers', topic: 'answers', area: 'answers', match: 'answers', result: 'answers' };
  const route = () => (location.hash || '').slice(1).split('/')[0], arg = () => (location.hash || '').split('/')[1] || '';
  function render(keep) {
    tint(false); if (intro) return vIntro();
    const r = route(), a = arg(), key = r === 'chart' ? r : r + '/' + a, y = window.scrollY; if (last && last !== key) pos[last] = lastY; job++;
    if (r === 'pick') { const n = a === 'b' ? 'b' : 'g'; if (adding !== n) F = M[n] ? Object.assign({}, M[n]) : null; adding = n; } else { if (adding) F = null; adding = null; }
    const free = r === 'match' || r === 'result'; // matching needs no chart of one's own
    if (r !== 'new' && r !== 'pick' && (!V[r] || (!B && !free))) { if (r !== 'home') history.replaceState(null, '', '#home'); last = from = null; F = null; document.body.classList.remove('lock'); tint(true); home(keep); if (!keep) window.scrollTo(0, 0); return; }
    if (window.NightSky) window.NightSky.stop();
    if (!V[r]) { if (last) from = last.replace(/\/$/, ''); last = null; document.body.classList.remove('lock'); app.className = keep ? '' : 'go fwd'; form(); if (!keep) window.scrollTo(0, 0); return; }
    const ORD = ['answers', 'chart', 'timing', 'today', 'past', 'help'], was = last && last.split('/')[0], deep = x => (x in TAB ? 1 : 0), moved = last !== key;
    app.className = !moved || keep ? '' : was && deep(was) !== deep(r) ? (deep(r) ? 'go fwd' : 'go bwd') : was && !deep(r) ? (ORD.indexOf(r) > ORD.indexOf(was) ? 'go fwd' : 'go bwd') : 'go';
    const oldA = app.querySelector('.nav [aria-current]'), ox = oldA ? oldA.offsetLeft : null, ow = oldA ? oldA.offsetWidth : 0;
    if (B) make(); const sh = r === 'chart' && a ? sheet(a) : ''; app.innerHTML = V[r](a) + (B ? nav(TAB[r] || r) : '') + sh; if (sh && keep) app.classList.add('still');
    const cur = app.querySelector('.nav [aria-current]'), ind = app.querySelector('.ind'); if (cur && ind) { ind.style.width = cur.offsetWidth + 'px'; ind.style.transform = `translateX(${cur.offsetLeft}px)`; if (ox !== null && ox !== cur.offsetLeft && ind.animate && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) ind.animate([{ transform: `translateX(${ox}px)`, width: ow + 'px' }, { transform: `translateX(${cur.offsetLeft}px)`, width: cur.offsetWidth + 'px' }], { duration: 320, easing: 'cubic-bezier(.3,.9,.3,1)' }); } document.body.classList.toggle('lock', !!sh);
    window.scrollTo(0, keep || last === key ? y : r === 'answers' ? pos[key] || 0 : 0); last = key; lastY = window.scrollY; if (sh) app.querySelector('.sheet').focus({ preventScroll: true }); if (document.getElementById('dates')) findDates();
  }
  window.addEventListener('resize', () => { const c = app.querySelector('.nav [aria-current]'), i = app.querySelector('.ind'); if (c && i) { i.style.width = c.offsetWidth + 'px'; i.style.transform = `translateX(${c.offsetLeft}px)`; } });
  window.addEventListener('scroll', () => { if (last) lastY = window.scrollY; }, { passive: true });
  // a small question before anything that swaps or removes a chart
  function ask(title, text, yes, fn) {
    const from = document.activeElement, el = document.createElement('div'); el.className = 'shade ask'; el.innerHTML = `<div class="dlg" role="alertdialog" aria-modal="true" aria-label="${title}"><h2>${title}</h2><p>${text}</p><button type="button" class="cta" data-y>${yes}</button><button type="button" class="cta quiet" data-n>${t('keep')}</button></div>`;
    const end = ok => { el.remove(); document.removeEventListener('keydown', key, true); if (ok) fn(); else if (from && from.isConnected) from.focus({ preventScroll: true }); };
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); end(false); } if (e.key === 'Tab') { e.preventDefault(); const b = [...el.querySelectorAll('button')]; b[document.activeElement === b[0] ? 1 : 0].focus(); } };
    el.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('[data-y]')) end(true); else if (e.target === el || e.target.closest('[data-n]')) end(false); });
    document.addEventListener('keydown', key, true); app.appendChild(el); el.querySelector('[data-n]').focus({ preventScroll: true });
  }
  let opened = false; const shut = () => { if (opened) { opened = false; history.back(); } else location.replace('#chart'); };
  const openSheet = s => { if (arg()) { history.replaceState(null, '', '#chart/' + s); render(true); } else { opened = true; location.hash = '#chart/' + s; } };
  app.addEventListener('click', e => {
    const x = e.target, q = s => x.closest(s); let n;
    if ((n = q('[data-lang]'))) { setLang(n.dataset.lang); intro = 2; render(); return; }
    if (x.id === 'inext') { if (intro === 2) intro = 3; else { intro = 0; putS('intro', '1'); } render(); return; }
    if (x.id === 'again') { intro = 2; render(); return; }
    if ((n = q('[data-hl]'))) { setLang(n.dataset.hl); render(true); return; }
    if (x.id === 'chg') { F = null; location.hash = '#new'; return; }
    if (x.id === 'aa') { size = (size + 1) % 3; putS('size', size); setSize(); render(true); return; }
    if (x.id === 'mgo') { if (M.g && M.b && !same(M.g, M.b)) go('result'); else { const r = document.getElementById('err'); r.textContent = t(M.g && M.b ? 'mSame' : 'mBoth'); r.hidden = false; } return; }
    if (x.id === 'close' || x.id === 'shade') { shut(); return; }
    if ((n = q('[data-open]'))) { const b = people()[+n.dataset.open]; if (B && same(b, B)) use(b); else ask(t('askO'), `${bdate(b)}, ${when(b)}<br>${esc(pname(b.place))}`, t('open'), () => use(b)); return; }
    if ((n = q('[data-del]'))) { const i = +n.dataset.del, b = people()[i]; ask(t('askD'), `${bdate(b)}, ${esc(pname(b.place))}<br>${t('askD2')}`, t('remove'), () => { const p = people(); p.splice(i, 1); put('people', p); if (B && same(b, B)) { B = K = null; put('birth', null); } render(true); }); return; }
    if ((n = q('[data-p]'))) { openSheet('p' + n.dataset.p); return; }
    if ((n = q('.hit'))) { openSheet('h' + n.dataset.h); return; }
    if ((n = q('[data-seg] button'))) { const id = n.parentNode.dataset.seg, v = n.dataset.v; if (n.getAttribute('aria-pressed') === 'true') return;
      if (id.startsWith('part') && !n.dataset.sure) { ask(t('askP'), `<b>${n.textContent}</b><br>${t(id === 'part' ? 'askP2' : 'askP3')}`, t('switch'), () => { n.dataset.sure = 1; n.click(); }); return; }
      if (id === 'part') { B.part = +v; B.pv = 2; put('birth', B); remember(B); K = null; } else if (id === 'partg' || id === 'partb') { const k = id[4]; M[k] = Object.assign({}, M[k], { part: +v, pv: 2 }); } else if (id === 'div') view.div = +v; else if (id === 'size') { size = +v; putS('size', size); setSize(); } else if (id === 'lang') setLang(v); else { view.style = v; putS('style', v); } render(true); return; }
    if ((n = q('[data-day]'))) { const v = +n.dataset.day; view.off = v ? view.off + v : 0; render(true); }
  });
  app.addEventListener('keydown', e => { const g = e.target.closest && e.target.closest('.hit, .bd'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openSheet(g.dataset.h ? 'h' + g.dataset.h : 'p' + g.dataset.p); } if (e.key === 'Escape' && arg() && route() === 'chart') shut(); });
  window.addEventListener('hashchange', () => { if (!(route() === 'chart' && arg())) opened = false; render(); });
  setLang(lang); setSize(); if (B) remember(B); if (!route()) history.replaceState(null, '', '#home'); render();
})();
