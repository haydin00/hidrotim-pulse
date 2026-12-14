/* Hidrotim Munition Cost Studio - technical illustrations (SVG).
   Copyright (c) 2026 Hidrotim. All rights reserved. */
(function (root) {
  'use strict';
  var HT = (root.HT = root.HT || {});
  var uidCounter = 0;
  function uid() { uidCounter += 1; return 'g' + uidCounter; }
  function f(n) { return Number(n).toFixed(2); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // ---- materials palette: [edge, shade, specular, mid, shade2, edge2]
  var PAL = {
    brass: ['#5a3d0b', '#a77a22', '#f6e19a', '#d3a63f', '#8c6217', '#47300a'],
    tombac: ['#4a220d', '#9b5127', '#f3b78d', '#c4713a', '#74381a', '#35170a'],
    steel: ['#232a33', '#5c6878', '#e2e8f0', '#8b97a8', '#4a5565', '#1d232b'],
    lead: ['#1f242c', '#4a525e', '#8e97a5', '#5d6674', '#3a414c', '#1a1e25'],
    tungsten: ['#0d1015', '#2f3742', '#8f9aa9', '#505b6b', '#222831', '#0a0c10'],
    nickel: ['#5b6068', '#aeb4bd', '#ffffff', '#cfd4db', '#868c95', '#4a4f57'],
    powder: ['#0c0d0f', '#25282c', '#5a6068', '#33373d', '#1a1c1f', '#08090a']
  };
  function gradDef(id, pal) {
    var st = [0, 0.14, 0.32, 0.52, 0.78, 1];
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      pal.map(function (c, i) { return '<stop offset="' + st[i] + '" stop-color="' + c + '"/>'; }).join('') + '</linearGradient>';
  }
  function defsMaterials(p) {
    var out = '';
    Object.keys(PAL).forEach(function (k) { out += gradDef(p + k, PAL[k]); });
    out += '<linearGradient id="' + p + 'gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="0.18" stop-color="#fff" stop-opacity="0.12"/><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="0.86" stop-color="#000" stop-opacity="0.22"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></linearGradient>';
    return out;
  }

  // ---------- geometry ----------
  function primerSpec(cal) {
    var d = cal.dims;
    if (cal.family === 'hmg') return { dia: cal.id === '12.7x99' ? 8.0 : 6.0, h: 3.2 };
    if (cal.family === 'pistol') return { dia: 4.45, h: 1.7 };
    if (cal.id === '5.56x45') return { dia: 4.5, h: 1.75 };
    return { dia: 5.35, h: 1.95 };
  }

  function caseOuter(cal) {
    var d = cal.dims, L = d.caseLen, R = d.rimDia / 2, B = d.baseDia / 2, N = d.neckDia / 2, S = d.shoulderDia / 2;
    var rt = d.rimThk, pts = [];
    var groove = d.rimmed ? 0 : Math.max(0.9, d.rimDia * 0.075);
    var gr = B - Math.max(0.45, d.baseDia * 0.04);
    pts.push([0, R * 0.9]); pts.push([0.35, R]); pts.push([rt, R]);
    var xb;
    if (d.rimmed) { pts.push([rt, B]); xb = rt; } else { pts.push([rt, gr]); pts.push([rt + groove, gr]); pts.push([rt + groove + 0.35, B]); xb = rt + groove + 0.35; }
    var xs, shLen = 0;
    if (d.straight || d.neckLen === 0) { pts.push([L, N]); xs = L; }
    else {
      shLen = (S - N) / Math.tan(d.shoulderHalfAngle * Math.PI / 180);
      xs = L - d.neckLen - shLen;
      pts.push([xs, S]); pts.push([xs + shLen, N]); pts.push([L, N]);
    }
    return { pts: pts, L: L, xb: xb, xs: xs, shLen: shLen, R: R, B: B, N: N, S: S };
  }
  function interp(pts, x) {
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i];
      if (x >= a[0] && x <= b[0] && b[0] > a[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return pts[pts.length - 1][1];
  }
  function wallAt(cal, x) {
    var d = cal.dims, tH = 0.105 * d.baseDia, tM = Math.max(0.28, 0.034 * d.neckDia + 0.12);
    var q = Math.pow(Math.min(1, Math.max(0, x / d.caseLen)), 0.75);
    return tH + (tM - tH) * q;
  }

  function bulletOuter(cal, v, n) {
    var d = cal.dims, Lb = v.bulletLengthMm, R = d.bulletDia / 2;
    var pistol = cal.family === 'pistol';
    var bt = pistol ? 0 : Math.min(2.6, 0.075 * Lb);
    var cyl = pistol ? 0.5 * Lb : 0.36 * Lb;
    var rt = pistol ? 0.34 * R : 0.1 * R;
    var pts = [];
    if (bt > 0) { pts.push([0, R * 0.84]); pts.push([bt, R]); } else { pts.push([0, R]); }
    pts.push([bt + cyl, R]);
    var s0 = bt + cyl, ol = Lb - s0, steps = n || 26;
    for (var i = 1; i <= steps; i++) {
      var s = i / steps;
      var r = rt + (R - rt) * Math.pow(1 - Math.pow(s, pistol ? 2.2 : 1.75), pistol ? 0.5 : 0.56);
      pts.push([s0 + ol * s, r]);
    }
    return pts;
  }

  function layoutOf(cal, v) {
    var L = [];
    if (v.solidBrass) { if (v.steelG > 0) L.push('steel'); return L; }
    var lead = v.leadG, steel = v.steelG;
    var inc = v.incendiaryG > 0, tr = v.tracerG > 0;
    if (inc) L.push('incendiary');
    if (steel > 0 && lead > 0) {
      if (cal.id === '5.56x45' && v.code === 'M855') { L.push('steel'); L.push('lead'); }
      else if (lead / steel < 0.4 || inc) { L.push('lead'); L.push('steel'); }
      else { L.push('lead'); L.push('steel'); L.push('lead2'); }
    } else if (steel > 0) L.push('steel');
    else if (lead > 0) L.push('lead');
    if (tr) L.push('tracer');
    return L; // nose -> base
  }
  var DENS = { steel: 7.85, tungsten: 15.6, lead: 10.9, lead2: 10.9, tracer: 3.2, incendiary: 3.0 };

  function layerSegments(cal, v, res, Lb, inner) {
    // returns [{k, x0, x1}] from base (0) to nose
    var lay = layoutOf(cal, v).slice().reverse(); // base -> nose
    var mass = {
      steel: res.p.steelG, lead: res.p.leadG, tracer: res.p.tracerG, incendiary: res.p.incendiaryG
    };
    var leadParts = lay.filter(function (k) { return k === 'lead' || k === 'lead2'; }).length;
    var vols = lay.map(function (k) {
      var key = (k === 'lead2') ? 'lead' : k, m = mass[key] || 0;
      if (key === 'lead' && leadParts === 2) m = m * (k === 'lead2' ? 0.4 : 0.6);
      var dens = key === 'steel' ? (v.tungsten ? DENS.tungsten : DENS.steel) : DENS[key];
      return m / dens * 1000; // mm3
    });
    var total = vols.reduce(function (a, b) { return a + b; }, 0) || 1;
    var N = 240, dx = Lb / N, areas = [], cum = [0];
    for (var i = 0; i < N; i++) { var xm = (i + 0.5) * dx, r = Math.max(0, interp(inner, xm)); areas.push(Math.PI * r * r * dx); cum.push(cum[i] + areas[i]); }
    var cap = cum[N], scale = cap / total, segs = [], acc = 0;
    function xAt(c) { for (var j = 1; j <= N; j++) if (cum[j] >= c) { var t = (c - cum[j - 1]) / (cum[j] - cum[j - 1] || 1); return (j - 1 + t) * dx; } return Lb; }
    lay.forEach(function (k, i) {
      var a = acc, b = acc + vols[i] * scale; acc = b;
      segs.push({ k: k, x0: xAt(a), x1: i === lay.length - 1 ? Lb : xAt(b) });
    });
    return segs;
  }

  function matFor(k, v) { return k === 'steel' ? (v.tungsten ? 'tungsten' : 'steel') : k === 'lead2' ? 'lead' : k; }
  function layerFill(k, v, p) {
    var m = matFor(k, v);
    if (m === 'tracer') return '#e8890c';
    if (m === 'incendiary') return '#d9261c';
    return 'url(#' + p + m + ')';
  }

  // ---- bullet drawing (side, nose to right). origin: (x0, 0), y up is negative in svg; section=true -> interior shown
  function bulletSvg(cal, v, res, p, x0, opts) {
    var o = opts || {};
    var pts = bulletOuter(cal, v), Lb = v.bulletLengthMm, D = cal.dims.bulletDia, R = D / 2;
    var up = pts.map(function (q) { return (x0 + q[0]) + ',' + (-q[1]); });
    var dn = pts.slice().reverse().map(function (q) { return (x0 + q[0]) + ',' + (q[1]); });
    var outline = 'M' + up.join(' L') + ' L' + dn.join(' L') + ' Z';
    var out = '';
    var jm = v.solidBrass ? 'brass' : 'tombac';
    var tj = Math.max(0.35, 0.065 * D);
    var inner = pts.map(function (q) { return [q[0], Math.max(0, q[1] - tj)]; });
    // jacket / solid body
    out += '<path d="' + outline + '" fill="url(#' + p + jm + ')" stroke="#2a1608" stroke-width="' + f(o.sw || 0.18) + '"/>';
    if (o.section && !v.solidBrass) {
      var segs = layerSegments(cal, v, res, Lb - tj * 1.1, inner);
      var cid = p + 'bc';
      var iu = inner.filter(function (q) { return q[0] <= Lb - tj * 1.1; }).map(function (q) { return (x0 + q[0]) + ',' + (-q[1]); });
      var idn = inner.filter(function (q) { return q[0] <= Lb - tj * 1.1; }).slice().reverse().map(function (q) { return (x0 + q[0]) + ',' + (q[1]); });
      var ip = 'M' + iu.join(' L') + ' L' + idn.join(' L') + ' Z';
      out += '<clipPath id="' + cid + '"><path d="' + ip + '"/></clipPath><g clip-path="url(#' + cid + ')">';
      segs.forEach(function (s) {
        out += '<rect x="' + f(x0 + s.x0) + '" y="' + f(-R) + '" width="' + f(s.x1 - s.x0 + 0.02) + '" height="' + f(D) + '" fill="' + layerFill(s.k, v, p) + '"/>';
        if (s.k === 'tracer' || s.k === 'incendiary') {
          for (var i = 0; i < 14; i++) out += '<circle cx="' + f(x0 + s.x0 + (s.x1 - s.x0) * ((i * 37 % 10) / 10 + 0.05)) + '" cy="' + f((((i * 53) % 9) / 9 - 0.5) * D * 0.7) + '" r="' + f(D * 0.03) + '" fill="rgba(255,235,170,0.55)"/>';
        }
        out += '<line x1="' + f(x0 + s.x0) + '" y1="' + f(-R) + '" x2="' + f(x0 + s.x0) + '" y2="' + f(R) + '" stroke="rgba(0,0,0,0.55)" stroke-width="' + f((o.sw || 0.18) * 0.8) + '"/>';
      });
      out += '</g><path d="' + ip + '" fill="none" stroke="rgba(20,10,4,0.75)" stroke-width="' + f((o.sw || 0.18) * 0.7) + '"/>';
    } else if (o.section && v.solidBrass && v.steelG > 0) {
      var coreR = R * 0.42, cl = Lb * 0.62;
      out += '<path d="M' + f(x0 + Lb * 0.1) + ',' + f(-coreR) + ' L' + f(x0 + Lb * 0.1 + cl) + ',' + f(-coreR * 0.7) + ' L' + f(x0 + Lb * 0.1 + cl) + ',' + f(coreR * 0.7) + ' L' + f(x0 + Lb * 0.1) + ',' + f(coreR) + ' Z" fill="url(#' + p + 'tungsten)" stroke="#05070a" stroke-width="' + f((o.sw || 0.18) * 0.7) + '"/>';
      if (v.incendiaryG > 0) out += '<circle cx="' + f(x0 + Lb * 0.1 + cl + R * 0.22) + '" cy="0" r="' + f(R * 0.28) + '" fill="#d9261c"/>';
    }
    // cannelure / drive bands
    if (!v.solidBrass) {
      var cx = x0 + (cal.family === 'pistol' ? Lb * 0.22 : Lb * 0.2);
      out += '<line x1="' + f(cx) + '" y1="' + f(-R) + '" x2="' + f(cx) + '" y2="' + f(R) + '" stroke="rgba(30,12,4,0.55)" stroke-width="' + f(R * 0.09) + '"/>';
    } else {
      [0.15, 0.24, 0.33].forEach(function (u) { out += '<line x1="' + f(x0 + Lb * u) + '" y1="' + f(-R) + '" x2="' + f(x0 + Lb * u) + '" y2="' + f(R) + '" stroke="rgba(40,22,4,0.6)" stroke-width="' + f(R * 0.07) + '"/>'; });
    }
    // tip colour
    if (v.tip) {
      var tipLen = cal.family === 'hmg' ? 7.5 : cal.family === 'pistol' ? 0 : 4.2;
      if (tipLen > 0) {
        var tx0 = Lb - tipLen, tpts = pts.filter(function (q) { return q[0] >= tx0; });
        var tr = interp(pts, tx0);
        var u = [[tx0, tr]].concat(tpts).map(function (q) { return (x0 + q[0]) + ',' + (-q[1]); });
        var d2 = [[tx0, tr]].concat(tpts).slice().reverse().map(function (q) { return (x0 + q[0]) + ',' + (q[1]); });
        out += '<path d="M' + u.join(' L') + ' L' + d2.join(' L') + ' Z" fill="' + v.tip + '" opacity="0.93" stroke="rgba(0,0,0,0.35)" stroke-width="' + f((o.sw || 0.18) * 0.5) + '"/>';
        if (v.band) {
          var bx0 = tx0 - tipLen * 0.42, br0 = interp(pts, bx0), br1 = interp(pts, tx0);
          out += '<path d="M' + f(x0 + bx0) + ',' + f(-br0) + ' L' + f(x0 + tx0) + ',' + f(-br1) + ' L' + f(x0 + tx0) + ',' + f(br1) + ' L' + f(x0 + bx0) + ',' + f(br0) + ' Z" fill="' + v.band + '" opacity="0.93"/>';
        }
      }
    }
    // glossy overlay + reflection streak
    out += '<path d="' + outline + '" fill="url(#' + p + 'gloss)" pointer-events="none"/>';
    out += '<path d="M' + f(x0 + 0.6) + ',' + f(-R * 0.58) + ' L' + f(x0 + Lb * 0.8) + ',' + f(-R * 0.46) + '" stroke="rgba(255,255,255,0.55)" stroke-width="' + f(R * 0.09) + '" stroke-linecap="round" fill="none"/>';
    return out;
  }

  function caseOutline(co, mirror) {
    var up = co.pts.map(function (q) { return q[0] + ',' + (-q[1]); });
    var dn = co.pts.slice().reverse().map(function (q) { return q[0] + ',' + q[1]; });
    return 'M' + up.join(' L') + ' L' + dn.join(' L') + ' Z';
  }
  function cavityPoints(cal, co, hs) {
    var L = cal.dims.caseLen, pts = [], n = 60;
    for (var i = 0; i <= n; i++) {
      var x = hs + (L - hs) * i / n;
      pts.push([x, Math.max(0.1, interp(co.pts, x) - wallAt(cal, x))]);
    }
    return pts;
  }

  // ---------- CUTAWAY ----------
  function cutaway(res, T, opts) {
    var o = opts || {}, cal = res.cal, v = res.v, d = cal.dims, p = uid() + '_';
    var co = caseOuter(cal), L = d.caseLen, Lb = v.bulletLengthMm;
    var seat = Lb - (d.oal - L);
    var xb = L - seat;                      // bullet base position (from case head)
    var sc = res.scope || { case: true, bullet: true, powder: true, primer: true };
    var pr = primerSpec(cal);
    var hs = Math.max(pr.h + 1.1, 0.3 * d.baseDia);
    var cav = cavityPoints(cal, co, hs);
    var sw = d.oal / 520;
    var pad = d.oal * 0.12, W = d.oal + pad * 2, H = 2 * (d.rimDia / 2 + d.oal * 0.25);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" class="art-svg" viewBox="' + f(-pad) + ' ' + f(-H / 2) + ' ' + f(W) + ' ' + f(H) + '" role="img" aria-label="' + esc(T('artCutawayAria')) + '">';
    svg += '<defs>' + defsMaterials(p) +
      '<pattern id="' + p + 'pw" width="' + f(d.oal / 70) + '" height="' + f(d.oal / 70) + '" patternUnits="userSpaceOnUse"><rect width="100%" height="100%" fill="#16181b"/>' +
      '<circle cx="' + f(d.oal / 280) + '" cy="' + f(d.oal / 280) + '" r="' + f(d.oal / 330) + '" fill="#4b5058"/><circle cx="' + f(d.oal / 100) + '" cy="' + f(d.oal / 100) + '" r="' + f(d.oal / 360) + '" fill="#2f3338"/></pattern>' +
      '<pattern id="' + p + 'hatch" width="' + f(d.oal / 90) + '" height="' + f(d.oal / 90) + '" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="100%" height="100%" fill="url(#' + p + 'brass)"/><line x1="0" y1="0" x2="0" y2="' + f(d.oal / 90) + '" stroke="rgba(60,38,6,0.5)" stroke-width="' + f(d.oal / 700) + '"/></pattern>' +
      '</defs>';
    svg += '<line x1="' + f(-pad * 0.6) + '" y1="0" x2="' + f(d.oal + pad * 0.6) + '" y2="0" stroke="rgba(120,130,150,0.55)" stroke-width="' + f(sw * 0.6) + '" stroke-dasharray="' + f(sw * 6) + ' ' + f(sw * 2.5) + ' ' + f(sw * 1.2) + ' ' + f(sw * 2.5) + '"/>';
    // case wall (section)
    if (sc.case) svg += '<path d="' + caseOutline(co) + '" fill="url(#' + p + 'hatch)" stroke="#3b2705" stroke-width="' + f(sw * 1.1) + '"/>';
    // cavity
    var cu = cav.map(function (q) { return q[0] + ',' + (-q[1]); }), cd = cav.slice().reverse().map(function (q) { return q[0] + ',' + q[1]; });
    var cavPath = 'M' + cu.join(' L') + ' L' + cd.join(' L') + ' Z';
    if (sc.powder) svg += '<path d="' + cavPath + '" fill="url(#' + p + 'pw)" stroke="#1d1305" stroke-width="' + f(sw * 0.8) + '"/>';
    // primer pocket
    var pd = pr.dia / 2;
    if (sc.case) svg += '<rect x="0" y="' + f(-pd) + '" width="' + f(pr.h + 0.4) + '" height="' + f(pr.dia) + '" fill="#2a1d07" stroke="#150e03" stroke-width="' + f(sw * 0.6) + '"/>';
    if (sc.primer) svg += '<path d="M0.15,' + f(-pd + 0.15) + ' L' + f(pr.h) + ',' + f(-pd + 0.15) + ' L' + f(pr.h) + ',' + f(pd - 0.15) + ' L0.15,' + f(pd - 0.15) + ' Z" fill="url(#' + p + 'nickel)" stroke="#40454c" stroke-width="' + f(sw * 0.5) + '"/>';
    if (sc.primer) svg += '<rect x="' + f(pr.h * 0.28) + '" y="' + f(-pd * 0.72) + '" width="' + f(pr.h * 0.55) + '" height="' + f(pd * 1.44) + '" fill="#e0a64b" opacity="0.85"/>';
    if (sc.primer) svg += '<path d="M' + f(pr.h * 0.85) + ',' + f(-pd * 0.5) + ' L' + f(pr.h + 0.55) + ',' + f(-pd * 0.18) + ' L' + f(pr.h + 0.55) + ',' + f(pd * 0.18) + ' L' + f(pr.h * 0.85) + ',' + f(pd * 0.5) + ' Z" fill="url(#' + p + 'nickel)" stroke="#40454c" stroke-width="' + f(sw * 0.4) + '"/>';
    // flash hole
    var fh = Math.max(0.9, pr.dia * 0.2);
    if (sc.case) svg += '<rect x="' + f(pr.h + 0.4) + '" y="' + f(-fh / 2) + '" width="' + f(hs - pr.h - 0.4 + 0.05) + '" height="' + f(fh) + '" fill="#e9cf8e"/>';
    // bullet
    if (sc.bullet) svg += bulletSvg(cal, v, res, p, xb, { section: true, sw: sw });
    // case mouth crimp ring
    if (sc.case) svg += '<line x1="' + f(L - 0.25) + '" y1="' + f(-co.N) + '" x2="' + f(L - 0.25) + '" y2="' + f(-co.N + wallAt(cal, L) * 0.9) + '" stroke="rgba(0,0,0,0.5)" stroke-width="' + f(sw * 0.8) + '"/>';
    // technical-drawing dimension lines: thin lines, extension lines, filled arrowheads
    var lw = sw * 0.26, ah = sw * 5.2, aw = sw * 1.5, fs = sw * 11, gap = sw * 2.2;
    function arrowH(x, y, dir) { return '<path d="M' + f(x) + ',' + f(y) + ' L' + f(x + dir * ah) + ',' + f(y - aw) + ' L' + f(x + dir * ah) + ',' + f(y + aw) + ' Z" class="dimf"/>'; }
    function arrowV(x, y, dir) { return '<path d="M' + f(x) + ',' + f(y) + ' L' + f(x - aw) + ',' + f(y + dir * ah) + ' L' + f(x + aw) + ',' + f(y + dir * ah) + ' Z" class="dimf"/>'; }
    function dtxt(x, y, label, anchor, rot) {
      return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + anchor + '" dominant-baseline="middle" font-size="' + f(fs) + '" stroke-width="' + f(sw * 3.2) + '"' + (rot ? ' transform="rotate(-90 ' + f(x) + ' ' + f(y) + ')"' : '') + '>' + esc(label) + '</text>';
    }
    function dimH(x1, x2, y, label, yFeat) {
      var o = '<g class="dim" stroke-width="' + f(lw) + '">';
      o += '<line x1="' + f(x1) + '" y1="' + f(yFeat + gap) + '" x2="' + f(x1) + '" y2="' + f(y + gap) + '"/><line x1="' + f(x2) + '" y1="' + f(yFeat + gap) + '" x2="' + f(x2) + '" y2="' + f(y + gap) + '"/>';
      o += '<line x1="' + f(x1) + '" y1="' + f(y) + '" x2="' + f(x2) + '" y2="' + f(y) + '"/>' + arrowH(x1, y, 1) + arrowH(x2, y, -1);
      return o + dtxt((x1 + x2) / 2, y - sw * 7, label, 'middle') + '</g>';
    }
    function dimV(x, y1, y2, label, side, xFeat) {
      var o = '<g class="dim" stroke-width="' + f(lw) + '">';
      o += '<line x1="' + f(xFeat - side * gap) + '" y1="' + f(y1) + '" x2="' + f(x + side * gap) + '" y2="' + f(y1) + '"/><line x1="' + f(xFeat - side * gap) + '" y1="' + f(y2) + '" x2="' + f(x + side * gap) + '" y2="' + f(y2) + '"/>';
      o += '<line x1="' + f(x) + '" y1="' + f(y1) + '" x2="' + f(x) + '" y2="' + f(y2) + '"/>' + arrowV(x, y1, 1) + arrowV(x, y2, -1);
      return o + dtxt(x + side * sw * 7, (y1 + y2) / 2, label, side > 0 ? 'start' : 'end') + '</g>';
    }
    var rimR = d.rimDia / 2, yb = rimR + d.oal * 0.05;
    if (sc.case && sc.bullet) svg += dimH(0, d.oal, yb + d.oal * 0.06, 'OAL ' + T.num(d.oal, 2) + ' mm', rimR);
    if (sc.case) svg += dimH(0, L, yb, T('artCaseLen') + ' ' + T.num(L, 2) + ' mm', rimR);
    if (sc.bullet) svg += dimV(d.oal + pad * 0.3, -d.bulletDia / 2, d.bulletDia / 2, 'Ø ' + T.num(d.bulletDia, 2), 1, d.oal);
    if (sc.case) svg += dimV(-pad * 0.22, -rimR, rimR, T('artRim') + ' Ø ' + T.num(d.rimDia, 2), -1, 0);
    // numbered markers
    var mk = markers(res, cal, v, co, xb, L, hs, pr).filter(function (m) { return m.key === 'case' ? sc.case : m.key === 'powder' ? sc.powder : m.key === 'primer' ? sc.primer : sc.bullet; });
    mk.forEach(function (m, i) { m.n = i + 1; });
    mk.forEach(function (m) {
      var r = sw * 11;
      svg += '<g class="mk"><line x1="' + f(m.x) + '" y1="' + f(m.y) + '" x2="' + f(m.lx) + '" y2="' + f(m.ly + (m.ly < 0 ? r : -r)) + '" stroke-width="' + f(sw * 0.26) + '"/><circle cx="' + f(m.x) + '" cy="' + f(m.y) + '" r="' + f(sw * 1.7) + '" class="mkdot"/><circle cx="' + f(m.lx) + '" cy="' + f(m.ly) + '" r="' + f(r) + '" stroke-width="' + f(sw * 0.9) + '"/><text x="' + f(m.lx) + '" y="' + f(m.ly) + '" text-anchor="middle" dominant-baseline="central" font-size="' + f(sw * 15) + '">' + m.n + '</text></g>';
    });
    svg += '</svg>';
    return { svg: svg, parts: mk };
  }

  // component list with marker positions
  function markers(res, cal, v, co, xb, L, hs, pr) {
    var d = cal.dims, R = d.bulletDia / 2, Lb = v.bulletLengthMm, out = [], n = 0;
    var tj = Math.max(0.35, 0.065 * d.bulletDia);
    var top = -(d.rimDia / 2 + d.oal * 0.12), bot = (d.rimDia / 2 + d.oal * 0.2);
    var items = [];
    items.push({ key: 'jacket', x: xb + Lb * 0.45, y: -(R - tj * 0.5), up: true });
    var segs = v.solidBrass ? [] : layerSegments(cal, v, res, Lb - tj * 1.1, bulletOuter(cal, v).map(function (q) { return [q[0], Math.max(0, q[1] - tj)]; }));
    segs.forEach(function (s) { items.push({ key: s.k, x: xb + (s.x0 + s.x1) / 2, y: 0, up: false }); });
    if (v.solidBrass && v.steelG > 0) items.push({ key: 'steel', x: xb + Lb * 0.35, y: 0, up: false });
    items.push({ key: 'case', x: L * 0.55, y: -(interp(co.pts, L * 0.55) - wallAt(cal, L * 0.55) * 0.5), up: true });
    items.push({ key: 'powder', x: (hs + xb) / 2, y: 0, up: false });
    items.push({ key: 'primer', x: pr.h * 0.5, y: 0, up: false });
    var ups = 0, dns = 0;
    items.forEach(function (it, i) {
      n += 1;
      var lx = it.x, ly;
      if (it.up) { ly = top; } else { ly = bot; }
      out.push({ n: n, key: it.key, x: it.x, y: it.y, lx: lx, ly: ly });
    });
    // spread labels on same side horizontally to avoid overlap
    ['up', 'dn'].forEach(function (side) {
      var arr = out.filter(function (m) { return (m.ly < 0) === (side === 'up'); }).sort(function (a, b) { return a.lx - b.lx; });
      var minGap = d.oal * 0.075;
      for (var i = 1; i < arr.length; i++) if (arr[i].lx - arr[i - 1].lx < minGap) arr[i].lx = arr[i - 1].lx + minGap;
    });
    return out;
  }

  // ---------- 3D (pseudo-perspective) ----------
  function view3d(res, T, opts) {
    var cal = res.cal, v = res.v, d = cal.dims, p = uid() + '_';
    var co = caseOuter(cal), L = d.caseLen, Lb = v.bulletLengthMm;
    var phi = 24 * Math.PI / 180, cx = Math.cos(phi), sx = Math.sin(phi);
    var seat = Lb - (d.oal - L), xb = L - seat;
    var sc = res.scope || { case: true, bullet: true, powder: true, primer: true };
    if (!sc.case && !sc.bullet && !sc.primer) return cutaway(res, T).svg;
    var pad = d.oal * 0.14, faceW = d.rimDia / 2 * sx;
    var W = d.oal * cx + pad * 2 + faceW, H = d.rimDia * 2.7;
    var sw = d.oal / 520;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" class="art-svg" viewBox="' + f(-faceW - pad) + ' ' + f(-H * 0.58) + ' ' + f(W) + ' ' + f(H) + '" role="img" aria-label="' + esc(T('artView3dAria')) + '">';
    svg += '<defs>' + defsMaterials(p) +
      '<radialGradient id="' + p + 'sh" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="rgba(0,0,0,0.55)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>' +
      '<radialGradient id="' + p + 'face" cx="38%" cy="34%" r="80%"><stop offset="0" stop-color="#fbeaa8"/><stop offset="0.5" stop-color="#cf9f39"/><stop offset="1" stop-color="#6e4b10"/></radialGradient>' +
      '<filter id="' + p + 'nz" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.02" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.07 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
      '</defs>';
    var floorY = d.rimDia / 2 + d.oal * 0.04;
    svg += '<ellipse cx="' + f(d.oal * cx * 0.5) + '" cy="' + f(floorY) + '" rx="' + f(d.oal * cx * 0.54) + '" ry="' + f(d.rimDia * 0.2) + '" fill="url(#' + p + 'sh)"/>';
    svg += '<g transform="scale(' + f(cx) + ',1)">';
    // case body
    var cs = '';
    cs += '<path d="' + caseOutline(co) + '" fill="url(#' + p + 'brass)" stroke="#3b2705" stroke-width="' + f(sw * 0.8) + '"/>';
    cs += '<path d="' + caseOutline(co) + '" fill="#fff" filter="url(#' + p + 'nz)" opacity="0.6"/>';
    cs += '<path d="' + caseOutline(co) + '" fill="url(#' + p + 'gloss)"/>';
    cs += '<path d="M' + f(d.rimThk + 1) + ',' + f(co.B * 0.78) + ' L' + f(L * 0.9) + ',' + f(co.N * 0.8) + '" stroke="rgba(255,236,170,0.35)" stroke-width="' + f(co.B * 0.06) + '" stroke-linecap="round" fill="none"/>';
    // extractor groove / rim shading
    if (!d.rimmed) {
      var gx = d.rimThk, gw = Math.max(0.9, d.rimDia * 0.075);
      cs += '<rect x="' + f(gx) + '" y="' + f(-d.baseDia / 2 + 0.2) + '" width="' + f(gw) + '" height="' + f(d.baseDia - 0.4) + '" fill="rgba(0,0,0,0.38)"/>';
    }
    // shoulder highlight / neck
    if (co.shLen > 0) cs += '<path d="M' + f(co.xs) + ',' + f(-co.S) + ' L' + f(co.xs + co.shLen) + ',' + f(-co.N) + ' L' + f(co.xs + co.shLen) + ',' + f(co.N) + ' L' + f(co.xs) + ',' + f(co.S) + ' Z" fill="rgba(255,255,255,0.1)" stroke="rgba(0,0,0,0.3)" stroke-width="' + f(sw * 0.5) + '"/>';
    cs += '<path d="M' + f(d.rimThk + 2) + ',' + f(-co.B * 0.66) + ' L' + f(L * 0.92) + ',' + f(-co.N * 0.62) + '" stroke="rgba(255,255,255,0.55)" stroke-width="' + f(co.B * 0.1) + '" stroke-linecap="round" fill="none"/>';
    if (sc.case) svg += cs;
    // bullet
    if (sc.bullet) svg += bulletSvg(cal, v, res, p, xb, { section: false, sw: sw });
    // case mouth shadow
    if (sc.case) svg += '<ellipse cx="' + f(L) + '" cy="0" rx="' + f(sw * 1.2) + '" ry="' + f(co.N) + '" fill="rgba(0,0,0,0.35)"/>';
    svg += '</g>';
    // head face (seen at 24 degrees)
    var R = d.rimDia / 2, pr = primerSpec(cal);
    var hf = '<g>';
    hf += '<ellipse cx="0" cy="0" rx="' + f(R * sx) + '" ry="' + f(R) + '" fill="url(#' + p + 'face)" stroke="#4a3208" stroke-width="' + f(sw * 0.8) + '"/>';
    if (!d.rimmed) hf += '<ellipse cx="0" cy="0" rx="' + f((co.B - 0.5) * sx) + '" ry="' + f(co.B - 0.5) + '" fill="none" stroke="rgba(60,40,8,0.7)" stroke-width="' + f(sw * 1.4) + '"/>';
    hf += '<ellipse cx="0" cy="0" rx="' + f(pr.dia / 2 * 1.14 * sx) + '" ry="' + f(pr.dia / 2 * 1.14) + '" fill="#6a4a10"/>';
    hf += '<ellipse cx="' + f(-0.1) + '" cy="0" rx="' + f(pr.dia / 2 * sx) + '" ry="' + f(pr.dia / 2) + '" fill="url(#' + p + 'nickel)" stroke="#3b4048" stroke-width="' + f(sw * 0.6) + '"/>';
    hf += '<ellipse cx="0" cy="0" rx="' + f(pr.dia * 0.12 * sx) + '" ry="' + f(pr.dia * 0.12) + '" fill="rgba(0,0,0,0.35)"/>';
    var fs = Math.max(0.9, R * 0.17);
    hf += '<g transform="scale(' + f(sx) + ',1)" font-family="Inter,Arial,sans-serif" font-weight="800" text-anchor="middle" fill="#3f2a05" font-size="' + f(fs) + '">';
    hf += '<text x="0" y="' + f(-R * 0.58) + '">' + esc(opts && opts.stamp1 || 'HT') + '</text><text x="0" y="' + f(R * 0.78) + '">' + esc(opts && opts.stamp2 || cal.short) + '</text></g>';
    hf += '</g>';
    if (sc.case || sc.primer) svg += hf;
    svg += '</svg>';
    return svg;
  }

  // exploded components row
  function exploded(res, T) {
    var cal = res.cal, v = res.v, d = cal.dims, p = uid() + '_';
    var co = caseOuter(cal), Lb = v.bulletLengthMm, sw = d.oal / 520;
    var sc = res.scope || { case: true, bullet: true, powder: true, primer: true };
    var gap = d.oal * 0.1, pw = d.rimDia * 1.3;
    var totalW = (sc.bullet ? Lb + gap : 0) + (sc.case ? d.caseLen + gap : 0) + (sc.powder ? pw + gap : 0) + (sc.primer ? pw + gap : 0) + d.oal * 0.04;
    var H = d.rimDia * 2.5;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" class="art-svg" viewBox="' + f(-gap * 0.3) + ' ' + f(-H / 2) + ' ' + f(totalW) + ' ' + f(H + d.oal * 0.12) + '" role="img" aria-label="' + esc(T('artExplodedAria')) + '">';
    svg += '<defs>' + defsMaterials(p) + '</defs>';
    var x = 0, fs = sw * 13;
    function label(cx, y, name, g) { return '<text x="' + f(cx) + '" y="' + f(y) + '" text-anchor="middle" font-size="' + f(fs) + '" class="ex-lbl">' + esc(name) + '</text><text x="' + f(cx) + '" y="' + f(y + fs * 1.25) + '" text-anchor="middle" font-size="' + f(fs * 0.92) + '" class="ex-g">' + esc(g) + '</text>'; }
    var ly = d.rimDia / 2 + d.oal * 0.04;
    if (sc.bullet) {
    svg += '<g>' + bulletSvg(cal, v, res, p, x, { section: false, sw: sw }) + '</g>';
    svg += label(x + Lb / 2, ly, T('partBullet'), T.num(res.w.bulletFinG, 2) + ' g');
    x += Lb + gap;
    }
    if (sc.case) {
    svg += '<g transform="translate(' + f(x) + ',0)"><path d="' + caseOutline(co) + '" fill="url(#' + p + 'brass)" stroke="#3b2705" stroke-width="' + f(sw * 0.8) + '"/>';
    var cav = cavityPoints(cal, co, 0.3 * d.baseDia + 2);
    var cu = cav.map(function (q) { return q[0] + ',' + (-q[1]); }), cd = cav.slice().reverse().map(function (q) { return q[0] + ',' + q[1]; });
    svg += '<path d="M' + cu.join(' L') + ' L' + cd.join(' L') + ' Z" fill="rgba(30,18,4,0.55)"/></g>';
    svg += label(x + d.caseLen / 2, ly, T('partCase'), T.num(res.w.caseFinG, 2) + ' g');
    x += d.caseLen + gap;
    }
    // powder pile
    var pr = primerSpec(cal), pile = '', n = 70, seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var pr0 = pw * 0.42;
    for (var i = 0; i < n; i++) { var a = rnd() * Math.PI, rr = Math.sqrt(rnd()) * pr0, px = x + pw / 2 + Math.cos(a) * rr * 1.15, py = d.rimDia * 0.35 - Math.sin(a) * rr * 0.62 + (rnd() * 0.5); pile += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(d.rimDia * 0.045) + '" fill="url(#' + p + 'powder)" stroke="#000" stroke-width="' + f(sw * 0.2) + '"/>'; }
    if (sc.powder) { svg += pile + label(x + pw / 2, ly, T('partPowder'), T.num(res.w.powderG, 2) + ' g');
    x += pw + gap; }
    // primer enlarged 2.2x
    var k = 2.2, prw = pr.dia * k, prh = pr.h * k;
    if (sc.primer) svg += '<g transform="translate(' + f(x + pw / 2 - prh / 2) + ',0)"><path d="M0,' + f(-prw / 2) + ' L' + f(prh) + ',' + f(-prw / 2) + ' L' + f(prh) + ',' + f(prw / 2) + ' L0,' + f(prw / 2) + ' Z" fill="url(#' + p + 'nickel)" stroke="#3b4048" stroke-width="' + f(sw * 0.8) + '"/><rect x="' + f(prh * 0.28) + '" y="' + f(-prw * 0.36) + '" width="' + f(prh * 0.45) + '" height="' + f(prw * 0.72) + '" fill="#e0a64b" opacity="0.9"/></g>';
    if (sc.primer) svg += label(x + pw / 2, ly, T('partPrimer'), '≈ ' + T.num(res.w.primerG, 2) + ' g · ×2.2');
    svg += '</svg>';
    return svg;
  }

  // ---------- miniature silhouette ----------
  function mini(calId, code, w, h) {
    var cal = HT.CAL[calId], v = HT.calc.getVariant(calId, code || cal.defaultVariant), d = cal.dims, p = uid() + '_';
    var co = caseOuter(cal), Lb = v.bulletLengthMm, seat = Lb - (d.oal - d.caseLen), xb = d.caseLen - seat;
    var pad = 1, VW = d.oal + pad * 2, VH = d.rimDia + 2;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + f(-pad) + ' ' + f(-VH / 2) + ' ' + f(VW) + ' ' + f(VH) + '" width="' + (w || 120) + '" height="' + (h || 30) + '" aria-hidden="true"><defs>' + defsMaterials(p) + '</defs>';
    svg += '<path d="' + caseOutline(co) + '" fill="url(#' + p + 'brass)" stroke="#3b2705" stroke-width="' + f(d.oal / 260) + '"/>';
    svg += bulletSvg(cal, v, { p: {} }, p, xb, { section: false, sw: d.oal / 260 });
    return svg + '</svg>';
  }

  // ---------- strip vs cup production illustration ----------
  function supplyVisual(resStrip, resCup, T, activeStrip) {
    var cal = resStrip.cal, d = cal.dims, p = uid() + '_';
    var co = caseOuter(cal), L = d.caseLen;
    var W = 1000, H = 300, sw = 1.2;
    var cupD = Math.min(46, Math.max(22, d.baseDia * 1.7));
    var fL = Math.min(112, Math.max(54, L * 1.1)), scale = fL / L;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" class="art-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T('artSupplyAria')) + '"><defs>' + defsMaterials(p) +
      '<linearGradient id="' + p + 'stripg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c6217"/><stop offset="0.3" stop-color="#e9cd7a"/><stop offset="0.6" stop-color="#c79a35"/><stop offset="1" stop-color="#7a5413"/></linearGradient></defs>';
    function panel(x, w, title, active, color) {
      return '<rect x="' + x + '" y="8" width="' + w + '" height="' + (H - 16) + '" rx="12" fill="' + (active ? 'rgba(217,119,6,0.07)' : 'rgba(120,130,150,0.05)') + '" stroke="' + (active ? color : 'rgba(120,130,150,0.35)') + '" stroke-width="' + (active ? 2.4 : 1.2) + '"/>' +
        '<text x="' + (x + 16) + '" y="34" class="sv-title" fill="' + color + '">' + esc(title) + '</text>';
    }
    // left panel: strip route (x 8..628)
    svg += panel(8, 612, T('supplyStripRoute'), activeStrip, '#b45309');
    // strip with blanks
    var sx0 = 28, sh = cupD * 1.25, sy = 150 - sh / 2, pitch = cupD * 1.08;
    svg += '<rect x="' + sx0 + '" y="' + sy + '" width="190" height="' + f(sh) + '" fill="url(#' + p + 'stripg)" stroke="#5a3d0b" stroke-width="1.4" rx="2"/>';
    for (var i = 0; i < 4; i++) {
      var cx = sx0 + 24 + i * pitch, cy = sy + sh / 2;
      if (i < 3) svg += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(cupD / 2) + '" fill="#f4efe4" stroke="#5a3d0b" stroke-width="1.2" class="sv-hole"/>';
      else svg += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(cupD / 2) + '" fill="none" stroke="#3b2705" stroke-width="1.2" stroke-dasharray="4 3"/>';
    }
    svg += '<text x="' + (sx0) + '" y="' + f(sy + sh + 18) + '" class="sv-sm">' + esc(T('svStripCoil')) + ' · ' + T.num(resStrip.w.caseStripG, 1) + ' g</text>';
    svg += '<text x="' + (sx0) + '" y="' + f(sy + sh + 34) + '" class="sv-scrap">' + esc(T('svWebScrap')) + ': ' + T.num(resStrip.w.caseCupScrapG, 1) + ' g (' + T.num(resStrip.p.caseCupScrapPct, 0) + '%)</text>';
    svg += arrow(228, sy + sh / 2, 262, sy + sh / 2);
    // cup
    var cx0 = 300, cy0 = sy + sh / 2;
    svg += cupShape(p, cx0, cy0, cupD, cupD * 0.42);
    svg += '<text x="' + (cx0 - cupD / 2) + '" y="' + f(sy + sh + 18) + '" class="sv-sm">' + esc(T('svCup')) + ' ' + T.num(resStrip.w.caseCupG, 1) + ' g</text>';
    svg += arrow(cx0 + cupD / 2 + 8, cy0, cx0 + cupD / 2 + 44, cy0);
    // draw stages
    var dx = cx0 + cupD / 2 + 62, base = 205;
    var stages = [0.3, 0.52, 0.76, 1.0];
    stages.forEach(function (st, i) {
      var h = fL * st, wdt = cupD * (1 - 0.46 * st) * (cal.family === 'hmg' ? 0.82 : 0.85);
      svg += '<rect x="' + f(dx + i * 56 - wdt / 2) + '" y="' + f(base - h) + '" width="' + f(wdt) + '" height="' + f(h) + '" rx="3" fill="url(#' + p + 'brass)" stroke="#3b2705" stroke-width="1.2"/>';
      svg += '<ellipse cx="' + f(dx + i * 56) + '" cy="' + f(base - h) + '" rx="' + f(wdt / 2) + '" ry="3" fill="#2a1d07"/>';
      svg += '<text x="' + f(dx + i * 56) + '" y="' + f(base + 16) + '" text-anchor="middle" class="sv-sm">' + (i < 3 ? T('svDraw') + ' ' + (i + 1) : T('svTrim')) + '</text>';
    });
    svg += '<text x="606" y="' + f(base + 40) + '" text-anchor="end" class="sv-scrap">' + esc(T('svDrawScrap')) + ': ' + T.num(resStrip.w.caseDrawScrapG, 1) + ' g (' + T.num(resStrip.p.caseDrawScrapPct, 0) + '%)</text>';
    svg += '<text x="28" y="' + (H - 22) + '" class="sv-cost">' + esc(T('svStripCost')) + ': ' + esc(T.money(resStrip.u.caseTotal, 4)) + ' / ' + esc(T('svPerCase')) + '  ·  ' + esc(T('svInput')) + ' ' + T.num(resStrip.w.caseStripG, 1) + ' g → ' + T.num(resStrip.w.caseFinG, 1) + ' g</text>';
    // right panel: cup route (x 640..992)
    svg += panel(640, 352, T('supplyCupRoute'), !activeStrip, '#0f766e');
    svg += cupShape(p, 690, 150, cupD, cupD * 0.42) + '<text x="668" y="' + f(150 + cupD * 0.42 + 20) + '" class="sv-sm">' + esc(T('svBoughtCup')) + ' ' + T.num(resCup.w.caseCupG, 1) + ' g</text>';
    svg += arrow(724, 150, 756, 150);
    [0.45, 1.0].forEach(function (st, i) {
      var h = fL * st, wdt = cupD * (1 - 0.46 * st) * 0.85, xx = 835 + i * 84;
      svg += '<rect x="' + f(xx - wdt / 2) + '" y="' + f(base - h) + '" width="' + f(wdt) + '" height="' + f(h) + '" rx="3" fill="url(#' + p + 'brass)" stroke="#3b2705" stroke-width="1.2"/>';
      svg += '<ellipse cx="' + f(xx) + '" cy="' + f(base - h) + '" rx="' + f(wdt / 2) + '" ry="3" fill="#2a1d07"/>';
      svg += '<text x="' + f(xx) + '" y="' + f(base + 16) + '" text-anchor="middle" class="sv-sm">' + (i === 0 ? T('svDraw') : T('svTrim')) + '</text>';
    });
    svg += '<text x="664" y="' + (H - 22) + '" class="sv-cost2">' + esc(T('svCupCost')) + ': ' + esc(T.money(resCup.u.caseTotal, 4)) + ' / ' + esc(T('svPerCase')) + '</text>';
    svg += '</svg>';
    return svg;
  }
  function arrow(x1, y1, x2, y2) { return '<g class="sv-arrow"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 6) + '" y2="' + y2 + '"/><path d="M' + (x2 - 8) + ',' + (y2 - 5) + ' L' + x2 + ',' + y2 + ' L' + (x2 - 8) + ',' + (y2 + 5) + ' Z"/></g>'; }
  function cupShape(p, cx, cy, dia, h) {
    return '<ellipse cx="' + f(cx) + '" cy="' + f(cy + h * 0.5) + '" rx="' + f(dia / 2) + '" ry="' + f(dia * 0.14) + '" fill="#7a5413"/>' +
      '<rect x="' + f(cx - dia / 2) + '" y="' + f(cy - h * 0.5) + '" width="' + f(dia) + '" height="' + f(h) + '" fill="url(#' + p + 'brass)" stroke="#3b2705" stroke-width="1.2"/>' +
      '<ellipse cx="' + f(cx) + '" cy="' + f(cy - h * 0.5) + '" rx="' + f(dia / 2) + '" ry="' + f(dia * 0.14) + '" fill="#2a1d07" stroke="#3b2705" stroke-width="1.2"/>' +
      '<ellipse cx="' + f(cx) + '" cy="' + f(cy - h * 0.5) + '" rx="' + f(dia / 2 * 0.82) + '" ry="' + f(dia * 0.1) + '" fill="url(#' + p + 'brass)" opacity="0.7"/>';
  }

  HT.art = { cutaway: cutaway, view3d: view3d, exploded: exploded, mini: mini, supplyVisual: supplyVisual, layoutOf: layoutOf, primerSpec: primerSpec, caseOuter: caseOuter };
})(typeof window !== 'undefined' ? window : globalThis);
