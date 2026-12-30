/* The night sky on the first screen. Every star is a real one, placed for a place and a moment, and it turns at the true speed: 15 degrees an hour. */
(function () {
  const A = window.Astronomy, RAD = Math.PI / 180; let S = null, MW = null, run = null;
  function load() {
    if (S) return; const b = atob(window.STARS), n = b.length / 6; S = { n, x: new Float32Array(n), y: new Float32Array(n), z: new Float32Array(n), m: new Float32Array(n), c: new Uint8Array(n), ph: new Float32Array(n) };
    const u = i => b.charCodeAt(i);
    for (let i = 0; i < n; i++) {
      const k = i * 6, ra = (u(k) | u(k + 1) << 8) / 65536 * 2 * Math.PI, r = u(k + 2) | u(k + 3) << 8, d = (r > 32767 ? r - 65536 : r) / 32767 * Math.PI / 2, bv = u(k + 5) / 100 - .4;
      S.x[i] = Math.cos(d) * Math.cos(ra); S.y[i] = Math.cos(d) * Math.sin(ra); S.z[i] = Math.sin(d); S.m[i] = u(k + 4) / 28 - 1.6; S.c[i] = bv < 0 ? 0 : bv < .3 ? 1 : bv < .6 ? 2 : bv < 1 ? 3 : bv < 1.4 ? 4 : 5; S.ph[i] = (i * 2.399963) % 6.2832;
    }
  }
  const COL = [[118, 172, 255], [168, 204, 255], [240, 244, 255], [255, 226, 172], [255, 196, 112], [255, 168, 88]];
  const SHADE = COL.map(c => Array.from({ length: 20 }, (_, i) => `rgba(${c},${Math.min(.95, .2 + .78 * Math.pow(10, -.056 * i)).toFixed(3)})`));
  let GLOW = null, SPIKE = null;
  function sprites() { // a crisp round star with a coloured edge, and the same with a telescope's four thin points
    if (GLOW) return; const mk = (n, f) => COL.map(c => { const s = document.createElement('canvas'); s.width = s.height = n; const g = s.getContext('2d'); g.translate(n / 2, n / 2); g.globalCompositeOperation = 'lighter'; f(g, a => `rgba(${c},${a})`); return s; });
    const disc = (g, q, core, halo) => { const r = g.createRadialGradient(0, 0, 0, 0, 0, halo), k = core / halo; [[0, '#fff'], [k * .72, '#fff'], [k, q(.95)], [k * 1.35, q(.42)], [k * 2.2, q(.15)], [.72, q(.035)], [1, q(0)]].forEach(x => r.addColorStop(x[0], x[1])); g.fillStyle = r; g.beginPath(); g.arc(0, 0, halo, 0, 6.2832); g.fill(); };
    GLOW = mk(128, (g, q) => disc(g, q, 17, 64));
    SPIKE = mk(512, (g, q) => {
      g.rotate(.14); [[0, 1], [1, .84], [2, .94], [3, 1]].forEach(([i, k]) => { g.save(); g.rotate(i * Math.PI / 2); const L = 252 * k, r = g.createLinearGradient(0, 0, L, 0); [[0, 'rgba(255,255,255,1)'], [.16, q(.95)], [.45, q(.42)], [1, q(0)]].forEach(x => r.addColorStop(x[0], x[1])); g.fillStyle = r; g.beginPath(); g.moveTo(0, -6.5); g.quadraticCurveTo(L * .25, -2.4, L, -.8); g.lineTo(L, .8); g.quadraticCurveTo(L * .25, 2.4, 0, 6.5); g.fill(); g.restore(); });
      disc(g, q, 25, 118);
    });
  }
  let IMG = null, GL = null;
  function milky(done) { // a small Milky Way at once, along the galactic equator; the full one follows
    if (MW) return done(); const im = new Image(); im.onload = () => { try { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); MW = { w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }; IMG = im; } catch (e) { } done(); }; im.onerror = done; im.src = window.MILKY;
  }
  let HD = 0; // 0 not asked, 1 loading, 2 ready, 3 not to be had
  function loadHD(then) { // NASA's map of the Milky Way in full, and every star of the Hipparcos catalogue
    if (HD === 2) return; if (HD) return; if (!gpu()) return; HD = 1; const tag = document.querySelector('script[src^="sky.js"]'), el = document.createElement('script'); el.src = 'sky-hd.js' + (tag ? tag.getAttribute('src').slice(6) : ''); el.onerror = () => { HD = 0; };
    el.onload = () => { const im = new Image(); im.onerror = () => { HD = 3; }; im.onload = () => { IMG = im; HD = 2; then(); }; im.src = window.MILKYHD; window.MILKYHD = null; }; document.head.appendChild(el);
  }
  function gpu() { // drawn sharp by the graphics chip; without one, a softer copy is worked out below
    if (GL && !GL.g.isContextLost()) return GL; if (GL === false || !IMG) return null;
    try {
      const c = document.createElement('canvas'), g = c.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true }); if (!g) throw 0;
      const prog = (a, b) => { const p = g.createProgram(); [[g.VERTEX_SHADER, a], [g.FRAGMENT_SHADER, b]].forEach(([k, t]) => { const s = g.createShader(k); g.shaderSource(s, t); g.compileShader(s); g.attachShader(p, s); }); g.bindAttribLocation(p, 0, 'a'); g.bindAttribLocation(p, 1, 'c'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw 0; return { p, u: n => g.getUniformLocation(p, n) }; };
      const sky = prog('attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',
        `precision highp float;varying vec2 v;uniform sampler2D t;uniform mat3 m;uniform vec4 s;uniform vec2 z;
        float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
        float n1(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
        void main(){float p=(v.x-.5)*s.x/(2.*s.z),q=(1.-v.y)*s.y/(2.*s.z),d=1.+p*p+q*q,r=2.*p/d,u=2.*q/d,w=(2.-d)/d;
        vec3 h=vec3(w*z.x-r*z.y,-(w*z.y+r*z.x),u),g=m*h;vec2 e=vec2(fract(atan(g.y,g.x)/6.2831853),asin(clamp(g.z,-1.,1.))/1.57079633+.5);
        float n=.6*n1(g*4.+20.)+.28*n1(g*9.+30.)+.12*n1(g*21.+40.);vec3 c=texture2D(t,e).rgb+vec3(.030,.060,.165)*smoothstep(.36,.8,n);
        gl_FragColor=vec4(c*smoothstep(-.02,.34,u)+(h1(vec3(gl_FragCoord.xy,1.))-.5)/255.,1.);}`);
      const star = prog(`attribute vec3 a;attribute vec4 c;uniform mat3 m;uniform vec4 s;uniform vec2 z;varying vec4 k;
        void main(){vec3 h=m*a;float e=-h.y,r=e*z.x-h.x*z.y,w=h.x*z.x+e*z.y,q=2.*s.z/(1.+w),y=c.a*255./16.-1.6+.12/(max(h.z,0.)+.04);
        float b=pow(10.,-.13*(y-4.3)),R=max(1.05,3.5*b);k=vec4(c.rgb,min(1.,1.5*pow(10.,-.115*(y-4.3)))*smoothstep(0.,.2,h.z));
        gl_Position=(h.z<.005||w<-.7)?vec4(9.,9.,9.,1.):vec4(r*q/(s.x*.5),h.z*q/(s.y*.5)-1.,0.,1.);gl_PointSize=2.*R*s.w;}`,
        'precision mediump float;varying vec4 k;void main(){float d=length(gl_PointCoord-.5)*2.;float o=1.-smoothstep(.26,.52,d),l=max(0.,1.-d);gl_FragColor=vec4(mix(k.rgb*k.rgb,vec3(1.),o*.42)*(o+l*l*.75)*k.a,1.);}');
      const quad = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, quad); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const tex = im => { const most = g.getParameter(g.MAX_TEXTURE_SIZE); if (im.width > most) { const o = document.createElement('canvas'), k = 4096 / im.width; if (most < 4096) return; o.width = 4096; o.height = Math.round(im.height * k); const x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, o.width, o.height); im = o; }
        const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); };
      tex(IMG); if (g.getError()) throw 0; const o = { c, g, n: 0, hd: HD === 2 };
      o.full = () => { // swap in the full map and all the stars
        o.hd = true; tex(IMG); const b = atob(window.STARSHD), n = b.length / 6, f = new ArrayBuffer(n * 16), F = new Float32Array(f), U = new Uint8Array(f), u = i => b.charCodeAt(i);
        for (let i = 0; i < n; i++) { const k = i * 6, ra = (u(k) | u(k + 1) << 8) / 65536 * 2 * Math.PI, r = u(k + 2) | u(k + 3) << 8, d = (r > 32767 ? r - 65536 : r) / 32767 * Math.PI / 2, v = u(k + 5) / 100 - .4, c = COL[v < 0 ? 0 : v < .3 ? 1 : v < .55 ? 2 : v < .85 ? 3 : v < 1.3 ? 4 : 5]; F[i * 4] = Math.cos(d) * Math.cos(ra); F[i * 4 + 1] = Math.cos(d) * Math.sin(ra); F[i * 4 + 2] = Math.sin(d); U[i * 16 + 12] = c[0]; U[i * 16 + 13] = c[1]; U[i * 16 + 14] = c[2]; U[i * 16 + 15] = u(k + 4); }
        o.sb = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, o.sb); g.bufferData(g.ARRAY_BUFFER, f, g.STATIC_DRAW); o.n = n;
      };
      o.draw = (w, h, dpr, W, gy, f, az, gal, hor) => {
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } g.viewport(0, 0, w, h); const set = (p, m) => { g.useProgram(p.p); g.uniformMatrix3fv(p.u('m'), false, new Float32Array(m.flat())); g.uniform4f(p.u('s'), W, gy, f, dpr); g.uniform2f(p.u('z'), Math.cos(az), Math.sin(az)); };
        g.disable(g.BLEND); set(sky, gal); g.bindBuffer(g.ARRAY_BUFFER, quad); g.enableVertexAttribArray(0); g.disableVertexAttribArray(1); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.drawArrays(g.TRIANGLES, 0, 3);
        if (o.n) { g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); set(star, hor); g.bindBuffer(g.ARRAY_BUFFER, o.sb); g.enableVertexAttribArray(1); g.vertexAttribPointer(0, 3, g.FLOAT, false, 16, 0); g.vertexAttribPointer(1, 4, g.UNSIGNED_BYTE, true, 16, 12); g.drawArrays(g.POINTS, 0, o.n); }
      };
      if (HD === 2) o.full(); return GL = o;
    } catch (e) { GL = false; return null; }
  }
  const rot = (m, x, y, z) => [m[0][0] * x + m[1][0] * y + m[2][0] * z, m[0][1] * x + m[1][1] * y + m[2][1] * z, m[0][2] * x + m[1][2] * y + m[2][2] * z];
  const sample = v => { // brightness of the Milky Way in a direction, in galactic coordinates
    const b = Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD; if (!MW || b <= -45 || b >= 45) return null; let l = Math.atan2(v[1], v[0]) / RAD; if (l < 0) l += 360;
    const fx = l / 360 * MW.w, fy = (b + 45) / 90 * MW.h - .5, x0 = Math.floor(fx) % MW.w, x1 = (x0 + 1) % MW.w, y0 = Math.max(0, Math.floor(fy)), y1 = Math.min(MW.h - 1, y0 + 1), tx = fx - Math.floor(fx), ty = Math.max(0, fy - y0), d = MW.d, o = [0, 0, 0];
    for (let k = 0; k < 3; k++) o[k] = (d[(y0 * MW.w + x0) * 4 + k] * (1 - tx) + d[(y0 * MW.w + x1) * 4 + k] * tx) * (1 - ty) + (d[(y1 * MW.w + x0) * 4 + k] * (1 - tx) + d[(y1 * MW.w + x1) * 4 + k] * tx) * ty; return o;
  };
  function start(back, front, groundY, place, still) {
    stop(); load(); sprites(); const me = run = { on: true, t: [] }, dpr = Math.min(window.devicePixelRatio || 1, 2.5), obs = new A.Observer(place.lat, place.lon, 0), clock = place.at ? () => place.at + (performance.now() - me.p0) : () => Date.now(); me.p0 = performance.now();
    const g = back.getContext('2d'), h = front.getContext('2d'), tex = document.createElement('canvas'), tg = tex.getContext('2d'), eq2gal = A.Rotation_EQJ_GAL().rot;
    let W, H, gy, f, az = null, M, big = [], solar = [], sTime = 0;
    const mat = t => A.Rotation_EQJ_HOR(A.MakeTime(new Date(t)), obs).rot, inv = m => [0, 1, 2].map(i => [0, 1, 2].map(j => m[j][i]));
    const cam = v => { const c = Math.cos(az), s = Math.sin(az), e = -v[1]; return [v[0] * -s + e * c, v[2], v[0] * c + e * s]; }; // right, up, forward
    const put = v => { const q = cam(v), k = 2 * f / (1 + q[2]); return [W / 2 + q[0] * k, gy - q[1] * k, q[1]]; };
    const dirAt = (x, y) => { const p = (x - W / 2) / (2 * f), q = (gy - y) / (2 * f), d = 1 + p * p + q * q, r = 2 * p / d, u = 2 * q / d, w = (2 - d) / d, c = Math.cos(az), s = Math.sin(az); return [w * c - r * s, -(w * s + r * c), u]; };
    function size() {
      W = back.clientWidth; H = back.clientHeight; gy = groundY(); for (const c of [back, front]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); } f = Math.max(gy * .6, W * .36);
      const q = W > 700 ? 5 : 3; tex.width = Math.max(2, Math.ceil(W / q)); tex.height = Math.max(2, Math.ceil(gy / q)); me.q = q;
    }
    function face() { // look where the Milky Way stands best just now
      const back2 = inv(M); let best = -1, pick = Math.PI; for (let i = 0; i < 16; i++) { az = i * Math.PI / 8; let s = 0; for (let a = .12; a < 1; a += .11) for (let b = .1; b < 1; b += .11) { const c = MW && sample(rot(eq2gal, ...rot(back2, ...dirAt(W * b, gy * (1 - a))))); if (c) s += Math.pow(c[1], 1.4) * Math.max(0, 1 - 1.7 * Math.abs(b - .5)); } if (s > best) { best = s; pick = az; } } az = pick;
    }
    function haze() { // the Milky Way, softened toward the horizon
      if (!MW) return; const G0 = inv(M), GG = [0, 1, 2].map(i => [0, 1, 2].map(j => G0[i][0] * eq2gal[0][j] + G0[i][1] * eq2gal[1][j] + G0[i][2] * eq2gal[2][j])), q = gpu(); me.sharp = !!q;
      if (q) { if (HD === 2 && !q.hd) q.full(); q.draw(Math.round(W * dpr), Math.round(gy * dpr), dpr, W, gy, f, az, GG, M); return; }
      const w = tex.width, hh = tex.height, im = tg.createImageData(w, hh), d = im.data, r = inv(M), G = [0, 1, 2].map(i => [0, 1, 2].map(j => r[i][0] * eq2gal[0][j] + r[i][1] * eq2gal[1][j] + r[i][2] * eq2gal[2][j]));
      for (let y = 0, o = 0; y < hh; y++) for (let x = 0; x < w; x++, o += 4) { const v = dirAt((x + .5) * me.q, (y + .5) * me.q), c = sample(rot(G, v[0], v[1], v[2])); if (!c) continue; const k = Math.min(1, Math.max(0, v[2]) * 2.4); d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255 * k; }
      tg.putImageData(im, 0, 0);
    }
    function bodies(t) { // the Moon and planets stand where they really are
      const T = A.MakeTime(new Date(t)); solar = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].map(n => { const e = A.Equator(n, T, obs, true, true), z = A.Horizon(T, obs, e.ra, e.dec, 'normal'), a = z.azimuth * RAD, l = z.altitude * RAD; return { n, v: [Math.cos(l) * Math.cos(a), -Math.cos(l) * Math.sin(a), Math.sin(l)] }; }); const il = A.Illumination('Moon', T); solar.lit = il.phase_fraction; sTime = t;
    }
    function paint(t) {
      M = mat(t); if (az === null) face(); if (me.sharp || !me.hz || t - me.hz > 20000) { haze(); me.hz = t; } if (!sTime || Math.abs(t - sTime) > 60000) bodies(t);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); const s = g.createLinearGradient(0, 0, 0, gy); [[0, '#020308'], [.45, '#040713'], [.72, '#081026'], [.88, '#10203F'], [.965, '#1E3A5C'], [1, '#335873']].forEach(c => s.addColorStop(c[0], c[1])); g.fillStyle = s; g.fillRect(0, 0, W, gy + 40);
      g.globalCompositeOperation = 'screen'; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; if (MW) { if (me.sharp && GL) g.drawImage(GL.c, 0, 0, W, gy); else g.drawImage(tex, 0, 0, tex.width * me.q, tex.height * me.q); }
      big = []; const pad = 6, ca = Math.cos(az), sa = Math.sin(az), a0 = M[0], a1 = M[1], a2 = M[2]; let ls = '';
      const hd = me.sharp && GL && GL.n;
      for (let i = 0; i < S.n; i++) {
        if (hd && S.m[i] >= 4.3) continue; const X = S.x[i], Y = S.y[i], Z = S.z[i], up = a0[2] * X + a1[2] * Y + a2[2] * Z; if (up < .01) continue;
        const no = a0[0] * X + a1[0] * Y + a2[0] * Z, ea = -(a0[1] * X + a1[1] * Y + a2[1] * Z), fw = no * ca + ea * sa; if (fw < -.6) continue;
        const k = 2 * f / (1 + fw), x = W / 2 + (ea * ca - no * sa) * k, y = gy - up * k; if (x < -pad || y < -pad || x > W + pad || y > gy) continue; const m = S.m[i] + .16 / (up + .03); // air dims low stars
        if (hd || m < 4.3) { big.push([x, y, m, S.c[i], S.ph[i], up]); continue; }
        const st = SHADE[S.c[i]][Math.min(19, Math.max(0, Math.round((m - 4.3) * 5)))]; if (st !== ls) g.fillStyle = ls = st;
        if (m < 5.3) { g.beginPath(); g.arc(x, y, .64, 0, 6.2832); g.fill(); } else g.fillRect(x - .47, y - .47, .94, .94);
      }
      g.globalCompositeOperation = 'source-over'; moon();
    }
    function moon() {
      const m = solar[1], s = solar[0]; if (!m || m.v[2] < .02) return; const p = put(m.v); if (p[0] < -30 || p[0] > W + 30 || p[1] < -30) return; const R = 8.5, k = solar.lit, e = put([0, 1, 2].map(i => m.v[i] + (s.v[i] - m.v[i]) * .02).map((x, _, a) => x / Math.hypot(...a))), an = Math.atan2(e[1] - p[1], e[0] - p[0]);
      g.save(); g.translate(p[0], p[1]); const gl = g.createRadialGradient(0, 0, R * .6, 0, 0, R * 9); gl.addColorStop(0, `rgba(226,234,246,${.12 + .28 * k})`); gl.addColorStop(1, 'rgba(226,234,246,0)'); g.fillStyle = gl; g.beginPath(); g.arc(0, 0, R * 9, 0, 6.2832); g.fill();
      g.fillStyle = '#1A2A40'; g.beginPath(); g.arc(0, 0, R, 0, 6.2832); g.fill(); g.rotate(an); g.fillStyle = '#F5F3EA'; g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, R * Math.abs(1 - 2 * k), R, 0, Math.PI / 2, -Math.PI / 2, k < .5); g.fill(); g.restore();
    }
    const PL = { Mercury: [.4, 3], Venus: [-4, 2], Mars: [.8, 5], Jupiter: [-2.2, 3], Saturn: [.7, 3] };
    function shine(now) {
      h.setTransform(dpr, 0, 0, dpr, 0, 0); h.clearRect(0, 0, W, H); h.globalCompositeOperation = 'lighter';
      for (const [x, y, m, c, ph, up] of big) { const lo = 1 - Math.min(1, up * 1.4), a = still ? 1 : 1 - (.1 + .3 * lo) * (.5 + .5 * Math.sin(now * .0021 + ph * 7) * Math.sin(now * .0033 + ph * 3)), b = Math.pow(10, -.13 * (m - 4.3)), r = 6.2 * b, sp = m < 2.75; h.globalAlpha = Math.max(.1, Math.min(1, .95 * b)) * (sp ? .5 + .5 * a : a); if (sp) { const R = Math.min(52, 17 + 11 * (2.75 - m)); h.drawImage(SPIKE[c], x - R, y - R, 2 * R, 2 * R); } else h.drawImage(GLOW[c], x - r, y - r, 2 * r, 2 * r); }
      h.globalAlpha = 1; for (const o of solar) { const q = PL[o.n]; if (!q || o.v[2] < .02) continue; const p = put(o.v), r = Math.min(26, 6.2 * Math.pow(10, -.09 * (q[0] - 4.3))); h.drawImage(GLOW[q[1]], p[0] - r, p[1] - r, 2 * r, 2 * r); }
      if (me.sh) { const s = me.sh, k = (now - s.t) / s.d; if (k >= 1) me.sh = null; else { const hx = s.x + s.vx * k, hy = s.y + s.vy * k, tl = Math.min(k, .34), a = Math.sin(Math.PI * k) * .85, l = h.createLinearGradient(hx, hy, hx - s.vx * tl, hy - s.vy * tl); l.addColorStop(0, `rgba(240,246,255,${a})`); l.addColorStop(1, 'rgba(240,246,255,0)'); h.strokeStyle = l; h.lineWidth = 1.3; h.lineCap = 'round'; h.beginPath(); h.moveTo(hx, hy); h.lineTo(hx - s.vx * tl, hy - s.vy * tl); h.stroke(); } }
      h.globalCompositeOperation = 'source-over';
    }
    let lf = 0, lp = 0; const next = performance.now() + 9000; me.star = next;
    function loop(now) {
      if (!me.on || run !== me) return; if (!back.isConnected) return stop();
      if (now - lf > (me.sh ? 15 : 64)) { lf = now; if (now - lp > 3000) { lp = now; paint(clock()); } if (now > me.star) { const r = Math.random(), d = r < .5 ? 1 : -1; me.sh = { t: now, d: 750 + 500 * r, x: W * (d > 0 ? .1 + .4 * r : .5 + .4 * r), y: gy * (.08 + .3 * r), vx: d * (110 + 90 * r), vy: 45 + 50 * r }; me.star = now + 35000 + 45000 * Math.random(); } shine(now); }
      const again = () => { if (run === me) me.raf = requestAnimationFrame(loop); }; if (me.sh) again(); else setTimeout(again, 55);
    }
    const redo = () => { if (run !== me) return; size(); me.hz = 0; lp = 0; paint(clock()); shine(performance.now()); };
    me.redo = redo; window.addEventListener('resize', redo); milky(() => { if (run !== me) return; size(); paint(clock()); shine(performance.now()); back.parentNode.classList.add('lit'); loadHD(() => { if (run && run.redo) run.redo(); }); if (still) me.tm = setInterval(() => { if (!back.isConnected) return stop(); paint(clock()); shine(0); }, 30000); else me.raf = requestAnimationFrame(loop); });
    me.info = () => ({ az: az / RAD, big: big.map(b => [b[0], b[1], b[2]]), solar, W, gy, f });
  }
  function stop() { if (!run) return; const r = run; run = null; r.on = false; cancelAnimationFrame(r.raf); clearInterval(r.tm); window.removeEventListener('resize', r.redo); }
  window.NightSky = { start, stop, get now() { return run; } };
})();
