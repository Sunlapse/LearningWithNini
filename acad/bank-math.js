/* Learn With Nini – Academics: math question generators (grades 2–5).
   Every item is computed by code, so the answer key is always right. Visual items draw their own SVG
   (clocks, rulers, fraction bars, bar graphs, shapes). Item shape:
   { subject, skill, grade, diff (1 easy · 2 on grade · 3 stretch), type: "mc"|"num", prompt, svg?, choices?, answer, explain } */
(function () {
  var A = window.LWNAcadBank = window.LWNAcadBank || { gens: {} };
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  // numeric distractors: close, positive, distinct, never the answer
  function near(ans, spread, extra) {
    var out = [], tries = 0, pool = (extra || []).filter(function (x) { return x !== ans && x >= 0; });
    pool.forEach(function (x) { if (out.indexOf(x) < 0 && out.length < 3) out.push(x); });
    while (out.length < 3 && tries++ < 200) { var d = ans + (Math.random() < .5 ? -1 : 1) * R(1, Math.max(2, spread)); if (d >= 0 && d !== ans && out.indexOf(d) < 0) out.push(d); }
    return shuffle([ans].concat(out));
  }
  function mc(o, ans, dis, fmtFn) {
    var f = fmtFn || function (x) { return String(x); };
    o.type = "mc"; o.choices = near(ans, Math.max(3, Math.round(Math.abs(ans) * 0.2)), dis).map(f); o.answer = f(ans); return o;
  }
  function base(skill, grade, diff) { return { subject: "math", skill: skill, grade: grade, diff: diff }; }

  /* ---------- SVG helpers ---------- */
  function clockSVG(h, m) {
    var cx = 70, cy = 70, s = '<svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="Clock"><circle cx="70" cy="70" r="64" fill="#fff" stroke="#203D61" stroke-width="4"/>';
    for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6; s += '<text x="' + (cx + 50 * Math.sin(a)).toFixed(1) + '" y="' + (cy - 50 * Math.cos(a) + 5).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#203D61">' + i + "</text>"; }
    for (var t = 0; t < 60; t++) { var b = t * Math.PI / 30, r1 = t % 5 ? 59 : 55; s += '<line x1="' + (cx + r1 * Math.sin(b)).toFixed(1) + '" y1="' + (cy - r1 * Math.cos(b)).toFixed(1) + '" x2="' + (cx + 62 * Math.sin(b)).toFixed(1) + '" y2="' + (cy - 62 * Math.cos(b)).toFixed(1) + '" stroke="#8592A8" stroke-width="' + (t % 5 ? 1 : 2) + '"/>'; }
    var ma = m * Math.PI / 30, ha = ((h % 12) + m / 60) * Math.PI / 6;
    s += '<line x1="70" y1="70" x2="' + (cx + 32 * Math.sin(ha)).toFixed(1) + '" y2="' + (cy - 32 * Math.cos(ha)).toFixed(1) + '" stroke="#E8711A" stroke-width="6" stroke-linecap="round"/>';
    s += '<line x1="70" y1="70" x2="' + (cx + 50 * Math.sin(ma)).toFixed(1) + '" y2="' + (cy - 50 * Math.cos(ma)).toFixed(1) + '" stroke="#1E6FD9" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="70" r="5" fill="#203D61"/></svg>';
    return s;
  }
  function rulerSVG(len, unit) { // object from 0 to len
    var max = unit === "in" ? 8 : 15, px = 300 / max, s = '<svg viewBox="0 0 330 96" width="330" height="96" role="img" aria-label="Ruler">';
    s += '<rect x="' + 15 + '" y="12" width="' + (len * px) + '" height="22" rx="6" fill="#F7B733" stroke="#B7791F" stroke-width="2"/>';
    s += '<rect x="10" y="44" width="310" height="44" rx="6" fill="#FFF3C9" stroke="#C99A00" stroke-width="2"/>';
    var steps = unit === "in" ? 4 : 2;
    for (var i = 0; i <= max * steps; i++) { var x = 15 + i * px / steps, major = i % steps === 0; s += '<line x1="' + x.toFixed(1) + '" y1="44" x2="' + x.toFixed(1) + '" y2="' + (major ? 62 : 54) + '" stroke="#7A5200" stroke-width="' + (major ? 2 : 1) + '"/>'; if (major) s += '<text x="' + x.toFixed(1) + '" y="80" font-size="12" text-anchor="middle" font-weight="800" fill="#5A3D00">' + (i / steps) + "</text>"; }
    return s + '<text x="314" y="58" font-size="11" text-anchor="end" font-weight="900" fill="#5A3D00">' + unit + "</text></svg>";
  }
  function barSVG(parts, filled, label) {
    var w = 300, s = '<svg viewBox="0 0 310 60" width="310" height="60" role="img" aria-label="' + (label || "Fraction bar") + '">';
    for (var i = 0; i < parts; i++) s += '<rect x="' + (5 + i * w / parts).toFixed(1) + '" y="8" width="' + (w / parts).toFixed(1) + '" height="44" fill="' + (i < filled ? "#9F7CF5" : "#fff") + '" stroke="#4B3A9E" stroke-width="2"/>';
    return s + "</svg>";
  }
  function circleSVG(parts, filled) {
    var s = '<svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="Fraction circle">';
    for (var i = 0; i < parts; i++) {
      var a0 = i / parts * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / parts * 2 * Math.PI - Math.PI / 2;
      var x0 = 60 + 52 * Math.cos(a0), y0 = 60 + 52 * Math.sin(a0), x1 = 60 + 52 * Math.cos(a1), y1 = 60 + 52 * Math.sin(a1);
      s += '<path d="M60 60 L' + x0.toFixed(1) + " " + y0.toFixed(1) + " A52 52 0 " + (parts === 1 ? 1 : 0) + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + 'Z" fill="' + (i < filled ? "#FFB25B" : "#fff") + '" stroke="#8A4B00" stroke-width="2"/>';
    }
    return s + "</svg>";
  }
  function numberLineSVG(den, at) {
    var s = '<svg viewBox="0 0 320 70" width="320" height="70" role="img" aria-label="Number line"><line x1="20" y1="30" x2="300" y2="30" stroke="#203D61" stroke-width="3"/>';
    for (var i = 0; i <= den; i++) { var x = 20 + i * 280 / den; s += '<line x1="' + x.toFixed(1) + '" y1="20" x2="' + x.toFixed(1) + '" y2="40" stroke="#203D61" stroke-width="2"/>'; }
    s += '<text x="20" y="62" text-anchor="middle" font-size="14" font-weight="900" fill="#203D61">0</text><text x="300" y="62" text-anchor="middle" font-size="14" font-weight="900" fill="#203D61">1</text>';
    var px = 20 + at * 280 / den;
    return s + '<circle cx="' + px.toFixed(1) + '" cy="30" r="8" fill="#E8711A"/><text x="' + px.toFixed(1) + '" y="12" text-anchor="middle" font-size="13" font-weight="900" fill="#E8711A">?</text></svg>';
  }
  function graphSVG(labels, vals, step, title) {
    var max = Math.max.apply(0, vals), top = Math.ceil(max / step) * step, h = 150, w = 70 * labels.length + 50;
    var s = '<svg viewBox="0 0 ' + w + ' 200" width="' + Math.min(w, 340) + '" height="200" role="img" aria-label="' + title + '"><text x="' + (w / 2) + '" y="14" text-anchor="middle" font-size="13" font-weight="900" fill="#203D61">' + title + "</text>";
    for (var v = 0; v <= top; v += step) { var y = 170 - v / top * h; s += '<line x1="40" y1="' + y.toFixed(1) + '" x2="' + (w - 5) + '" y2="' + y.toFixed(1) + '" stroke="#E3ECF7"/><text x="34" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" font-weight="800" fill="#61708A">' + v + "</text>"; }
    var cols = ["#9F7CF5", "#FFB25B", "#4CD38A", "#45B8ED", "#F2789F"];
    labels.forEach(function (l, i) { var bh = vals[i] / top * h, x = 50 + i * 70; s += '<rect x="' + x + '" y="' + (170 - bh).toFixed(1) + '" width="44" height="' + bh.toFixed(1) + '" rx="4" fill="' + cols[i % 5] + '"/><text x="' + (x + 22) + '" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#203D61">' + l + "</text>"; });
    return s + '<line x1="40" y1="170" x2="' + (w - 5) + '" y2="170" stroke="#203D61" stroke-width="2"/></svg>';
  }
  function rectSVG(w, h, unit) {
    var sc = Math.min(200 / w, 110 / h, 28), W = w * sc, H = h * sc;
    return '<svg viewBox="0 0 ' + (W + 90) + " " + (H + 60) + '" width="' + (W + 90) + '" height="' + (H + 60) + '" role="img" aria-label="Rectangle"><rect x="45" y="20" width="' + W + '" height="' + H + '" fill="#E7F7EE" stroke="#1E7A44" stroke-width="3"/>' +
      '<text x="' + (45 + W / 2) + '" y="14" text-anchor="middle" font-size="14" font-weight="900" fill="#203D61">' + w + " " + unit + '</text><text x="40" y="' + (24 + H / 2) + '" text-anchor="end" font-size="14" font-weight="900" fill="#203D61">' + h + " " + unit + "</text></svg>";
  }
  function angleSVG(deg) {
    var a = deg * Math.PI / 180, x = 30 + 110 * Math.cos(a), y = 110 - 110 * Math.sin(a);
    return '<svg viewBox="0 0 170 125" width="170" height="125" role="img" aria-label="Angle"><line x1="30" y1="110" x2="160" y2="110" stroke="#203D61" stroke-width="4" stroke-linecap="round"/><line x1="30" y1="110" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#203D61" stroke-width="4" stroke-linecap="round"/>' +
      (deg === 90 ? '<path d="M30 92 H48 V110" fill="none" stroke="#E8711A" stroke-width="3"/>' : '<path d="M60 110 A30 30 0 0 0 ' + (30 + 30 * Math.cos(a)).toFixed(1) + " " + (110 - 30 * Math.sin(a)).toFixed(1) + '" fill="none" stroke="#E8711A" stroke-width="3"/>') + "</svg>";
  }

  /* ---------- skills ---------- */
  var G = A.gens;

  // Operations: add, subtract, multiply, divide by grade
  G["m-ops"] = function (g, d) {
    var o = base("m-ops", g, d), a, b, ans;
    if (g === 2) { if (d === 1) { a = R(12, 48); b = R(11, 40); if ((a % 10) + (b % 10) >= 10) b -= (b % 10) - 1; } else { a = R(28, 89); b = R(15, 69); } if (d === 3) { a = R(120, 600); b = R(110, 380); }
      if (Math.random() < .5) { ans = a + b; o.prompt = a + " + " + b + " = ?"; o.explain = "Add the ones, then the tens" + (d === 3 ? ", then the hundreds" : "") + ". " + a + " + " + b + " = " + ans + "."; }
      else { if (b > a) { var t = a; a = b; b = t; } ans = a - b; o.prompt = a + " − " + b + " = ?"; o.explain = a + " − " + b + " = " + ans + ". Check: " + ans + " + " + b + " = " + a + "."; } }
    else if (g === 3) { if (d === 1) { a = R(2, 9); b = R(2, 5); ans = a * b; o.prompt = a + " × " + b + " = ?"; o.explain = a + " groups of " + b + " is " + ans + "."; }
      else if (d === 2) { if (Math.random() < .5) { a = R(3, 9); b = R(6, 9); ans = a * b; o.prompt = a + " × " + b + " = ?"; o.explain = a + " × " + b + " = " + ans + "."; } else { b = R(3, 9); ans = R(3, 9); a = b * ans; o.prompt = a + " ÷ " + b + " = ?"; o.explain = "Think " + b + " × ? = " + a + ". " + b + " × " + ans + " = " + a + "."; } }
      else { a = R(305, 912); b = R(128, 489); if (Math.random() < .5) { ans = a + b; o.prompt = a + " + " + b + " = ?"; } else { if (b > a) { var t2 = a; a = b; b = t2; } ans = a - b; o.prompt = a + " − " + b + " = ?"; } o.explain = "Line up the places and regroup when needed. The answer is " + ans + "."; } }
    else if (g === 4) { if (d === 1) { a = R(23, 98); b = R(3, 9); ans = a * b; o.prompt = a + " × " + b + " = ?"; o.explain = "Split it: " + (a - a % 10) + " × " + b + " = " + (a - a % 10) * b + " and " + a % 10 + " × " + b + " = " + (a % 10) * b + ". Add: " + ans + "."; }
      else if (d === 2) { b = R(3, 9); ans = R(12, 99); a = b * ans; o.prompt = a + " ÷ " + b + " = ?"; o.explain = b + " × " + ans + " = " + a + ", so " + a + " ÷ " + b + " = " + ans + "."; }
      else { a = R(12, 48); b = R(11, 39); ans = a * b; o.prompt = a + " × " + b + " = ?"; o.explain = a + " × " + b + " = " + a + " × " + (b - b % 10) + " + " + a + " × " + b % 10 + " = " + ans + "."; } }
    else { if (d === 1) { a = R(112, 489); b = R(12, 38); ans = a * b; o.prompt = a + " × " + b + " = ?"; o.explain = "Multiply by the ones, then by the tens, then add. The answer is " + fmt(ans) + "."; }
      else if (d === 2) { b = R(12, 36); ans = R(21, 96); a = b * ans; o.prompt = fmt(a) + " ÷ " + b + " = ?"; o.explain = b + " × " + ans + " = " + fmt(a) + ", so the answer is " + ans + "."; }
      else { a = R(12, 99) / 10; b = R(11, 89) / 10; ans = Math.round((a + b) * 10) / 10; o.prompt = a.toFixed(1) + " + " + b.toFixed(1) + " = ?"; o.explain = "Line up the decimal points. " + a.toFixed(1) + " + " + b.toFixed(1) + " = " + ans + "."; } }
    o.type = "num"; o.answer = String(ans); return o;
  };

  // Place value and rounding
  G["m-place"] = function (g, d) {
    var o = base("m-place", g, d), n, ans;
    if (g <= 3 && d <= 2) {
      var digits = g === 2 ? 3 : 4; do { n = R(Math.pow(10, digits - 1), Math.pow(10, digits) - 1); } while (new Set(String(n)).size < digits);
      var s = String(n), pos = R(0, digits - 1), dig = s[pos], names = ["ones", "tens", "hundreds", "thousands"], place = digits - 1 - pos;
      ans = Number(dig) * Math.pow(10, place);
      o.prompt = "What is the value of the " + dig + " in " + fmt(n) + "?";
      o.explain = "The " + dig + " is in the " + names[place] + " place, so it is worth " + fmt(ans) + ".";
      return mc(o, ans, [Number(dig), Number(dig) * Math.pow(10, place + 1), Number(dig) * Math.pow(10, Math.max(0, place - 1))].filter(function (x) { return x !== ans; }), fmt);
    }
    if (g === 4 && d === 1) { n = R(1010, 9980); if (n % 100 === 50) n++; ans = Math.round(n / 100) * 100; o.prompt = "Round " + fmt(n) + " to the nearest hundred."; o.explain = "Look at the tens digit. " + (n % 100 >= 50 ? "It is 5 or more, so round up" : "It is less than 5, so round down") + " to " + fmt(ans) + "."; o.type = "num"; o.answer = String(ans); return o; }
    if (g === 3 || g === 2) { var to = pick(g === 2 ? [10] : [10, 100]); n = R(110, 989); if (n % to === to / 2) n++; ans = Math.round(n / to) * to;
      o.prompt = "Round " + n + " to the nearest " + to + "."; o.explain = "Look at the " + (to === 10 ? "ones" : "tens") + " digit. " + (n % to >= to / 2 ? "It is 5 or more, so round up" : "It is less than 5, so round down") + " to " + ans + ".";
      o.type = "num"; o.answer = String(ans); return o; }
    if (g === 4) { n = R(12100, 98800); if (n % 1000 === 500) n++; ans = Math.round(n / 1000) * 1000; o.prompt = "Round " + fmt(n) + " to the nearest thousand."; o.explain = "Look at the hundreds digit to decide. The answer is " + fmt(ans) + "."; o.type = "num"; o.answer = String(ans); return o; }
    // grade 5: decimals
    var w = R(1, 9), t = R(1, 9), h = R(1, 9); n = w + t / 10 + h / 100; var which = pick(["tenths", "hundredths"]);
    o.prompt = "In " + n.toFixed(2) + ", which digit is in the " + which + " place?"; ans = which === "tenths" ? t : h;
    o.explain = "The first digit after the decimal point is tenths, the second is hundredths. So it is " + ans + ".";
    return mc(o, ans, [w, which === "tenths" ? h : t].filter(function (x) { return x !== ans; }));
  };

  // Algebraic thinking: missing numbers, patterns, factors, order of operations
  G["m-alg"] = function (g, d) {
    var o = base("m-alg", g, d), a, b, ans;
    if (g === 2) { a = R(8, 40); ans = R(5, 30); b = a + ans; o.prompt = a + " + ? = " + b; o.explain = "Count up from " + a + " to " + b + ". That is " + ans + "."; }
    else if (g === 3) { if (d === 3 || Math.random() < .5) { var st = R(2, 9), stp = R(3, 9); o.prompt = "What comes next? " + [0, 1, 2, 3].map(function (i) { return st + i * stp; }).join(", ") + ", ?"; ans = st + 4 * stp; o.explain = "The pattern adds " + stp + " each time. " + (st + 3 * stp) + " + " + stp + " = " + ans + "."; }
      else { a = R(3, 9); ans = R(3, 9); b = a * ans; o.prompt = a + " × ? = " + b; o.explain = a + " × " + ans + " = " + b + "."; } }
    else if (g === 4) { if (d === 1) { a = R(4, 9); ans = R(4, 12); b = a * ans; o.prompt = "? ÷ " + a + " = " + ans; ans = b; o.explain = a + " × " + (b / a) + " = " + b + "."; }
      else { var nums = [12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48]; var n = pick(nums), fs = []; for (var i = 1; i <= n; i++) if (n % i === 0) fs.push(i);
        if (d === 2) { o.prompt = "How many factors does " + n + " have?"; ans = fs.length; o.explain = "The factors of " + n + " are " + fs.join(", ") + ". That is " + ans + " factors."; }
        else { var notF = [7, 11, 13, 5, 9, 8].filter(function (x) { return n % x !== 0; }), yes = fs.filter(function (x) { return x > 1 && x < n; });
          var f = pick(yes); o.type = "mc"; o.prompt = "Which number is a factor of " + n + "?"; o.choices = shuffle([f].concat(shuffle(notF).slice(0, 3))).map(String); o.answer = String(f); o.explain = n + " ÷ " + f + " = " + n / f + " with nothing left over, so " + f + " is a factor."; return o; } } }
    else { a = R(2, 9); b = R(2, 9); var c = R(2, 9); if (d === 1) { ans = a + b * c; o.prompt = a + " + " + b + " × " + c + " = ?"; o.explain = "Multiply first: " + b + " × " + c + " = " + b * c + ". Then add " + a + ": " + ans + "."; }
      else if (d === 2) { ans = (a + b) * c; o.prompt = "(" + a + " + " + b + ") × " + c + " = ?"; o.explain = "Parentheses first: " + (a + b) + ". Then × " + c + " = " + ans + "."; }
      else { if (a === b) b = a % 9 + 2; o.type = "mc"; o.prompt = "Which expression means “add " + a + " and " + b + ", then multiply by " + c + "”?"; o.answer = "(" + a + " + " + b + ") × " + c; o.choices = shuffle([o.answer, a + " + " + b + " × " + c, a + " × " + c + " + " + b, "(" + a + " × " + b + ") + " + c]); o.explain = "The adding happens first, so it goes in parentheses: (" + a + " + " + b + "). Then multiply by " + c + "."; } }
    if (!o.type) { o.type = "num"; o.answer = String(ans); }
    return o;
  };

  // Fractions with pictures and number lines
  G["m-frac"] = function (g, d) {
    var o = base("m-frac", g, d), den, num;
    if (g === 2 || (g === 3 && d === 1)) { den = pick(g === 2 ? [2, 3, 4] : [3, 4, 6, 8]); num = g === 2 ? 1 : R(1, den - 1);
      o.svg = Math.random() < .5 ? barSVG(den, num) : circleSVG(den, num); o.prompt = "What fraction of the shape is shaded?";
      if (g === 2) { var WN = { 2: "one half", 3: "one third", 4: "one fourth" }; o.prompt = "How much of the shape is shaded?"; o.type = "mc"; o.answer = WN[den]; o.choices = shuffle(["one half", "one third", "one fourth", "one whole"]); o.explain = "The shape has " + den + " equal parts and 1 is shaded. That is " + WN[den] + "."; return o; }
      o.type = "mc"; o.answer = num + "/" + den; var ch = [num + "/" + den, (den - num) + "/" + den, num + "/" + (den + 1), den + "/" + num].filter(function (v, i, a) { return a.indexOf(v) === i && v !== "0/" + den; });
      while (ch.length < 4) ch.push((num + ch.length) + "/" + (den + 2)); o.choices = shuffle(ch.slice(0, 4));
      o.explain = "There are " + den + " equal parts and " + num + " " + (num === 1 ? "is" : "are") + " shaded, so it is " + num + "/" + den + "."; return o; }
    if (g === 3) { if (d === 2) { den = pick([3, 4, 6, 8]); num = R(1, den - 1); o.svg = numberLineSVG(den, num); o.prompt = "What fraction is at the dot on the number line?"; o.type = "mc"; o.answer = num + "/" + den;
        o.choices = shuffle([num + "/" + den, num + "/" + (den + 1), (num + 1) + "/" + den, den + "/" + num].filter(function (v, i, a) { return a.indexOf(v) === i; })); o.explain = "The space from 0 to 1 is cut into " + den + " equal parts. The dot is " + num + " parts from 0, so it is " + num + "/" + den + "."; return o; }
      var dd = pick([[2, 4], [3, 6], [4, 8], [2, 6], [2, 8]]), n1 = 1, n2 = dd[1] / dd[0]; o.svg = barSVG(dd[0], n1) + "<br>" + barSVG(dd[1], n2);
      o.prompt = "1/" + dd[0] + " is the same as how many " + dd[1] + "ths? (1/" + dd[0] + " = ?/" + dd[1] + ")"; o.type = "num"; o.answer = String(n2); o.explain = "Look at the bars: 1/" + dd[0] + " covers the same space as " + n2 + "/" + dd[1] + "."; return o; }
    if (g === 4) { if (d === 1) { var k = R(2, 4), a = R(1, 3), b = a + R(1, 3); o.prompt = a + "/" + b + " = ?/" + (b * k); o.type = "num"; o.answer = String(a * k); o.explain = "Multiply the top and bottom by " + k + ": " + a + " × " + k + " = " + a * k + "."; return o; }
      if (d === 2) { var p = pick([[1, 2, 3, 8], [2, 3, 3, 4], [3, 5, 1, 2], [2, 5, 1, 3], [3, 4, 5, 8], [5, 6, 3, 4]]), v1 = p[0] / p[1], v2 = p[2] / p[3];
        o.type = "mc"; o.prompt = "Which is greater: " + p[0] + "/" + p[1] + " or " + p[2] + "/" + p[3] + "?"; o.choices = [p[0] + "/" + p[1], p[2] + "/" + p[3], "They are equal"]; o.answer = v1 > v2 ? o.choices[0] : o.choices[1];
        o.explain = "Make the bottoms the same or compare to 1/2. " + o.answer + " is greater."; return o; }
      var dn = pick([5, 6, 8, 10, 12]), x = R(1, dn - 2), y = R(1, dn - 1 - x); o.prompt = x + "/" + dn + " + " + y + "/" + dn + " = ?/" + dn; o.type = "num"; o.answer = String(x + y); o.explain = "The bottoms are the same, so add the tops: " + x + " + " + y + " = " + (x + y) + "."; return o; }
    // grade 5
    if (d === 1) { var dn2 = pick([3, 4, 5, 6, 8]), w = dn2 * R(2, 6), t = R(1, dn2 - 1); o.prompt = "What is " + t + "/" + dn2 + " of " + w + "?"; o.type = "num"; o.answer = String(w / dn2 * t); o.explain = w + " ÷ " + dn2 + " = " + w / dn2 + ", then × " + t + " = " + w / dn2 * t + "."; return o; }
    var pr = pick([[1, 2, 1, 4, 3, 4], [1, 3, 1, 6, 1, 2], [1, 2, 1, 3, 5, 6], [2, 3, 1, 6, 5, 6], [1, 4, 3, 8, 5, 8], [1, 2, 2, 5, 9, 10]]);
    o.type = "mc"; o.prompt = pr[0] + "/" + pr[1] + " + " + pr[2] + "/" + pr[3] + " = ?"; o.answer = pr[4] + "/" + pr[5];
    o.choices = shuffle([o.answer, (pr[0] + pr[2]) + "/" + (pr[1] + pr[3]), (pr[4] - 1) + "/" + pr[5], pr[4] + "/" + (pr[5] + pr[1])].filter(function (v, i, a) { return a.indexOf(v) === i; }));
    o.explain = "Use a common denominator of " + pr[5] + ", then add the tops. The answer is " + o.answer + ". (Never add the bottoms!)"; return o;
  };

  // Measurement: rulers, clocks, money, units and conversions
  G["m-meas"] = function (g, d) {
    var o = base("m-meas", g, d);
    if (g === 2) { if (d === 1) { var u = pick(["cm", "in"]), L = u === "in" ? R(2, 7) : R(4, 13); o.svg = rulerSVG(L, u); o.prompt = "How long is the bar?"; o.type = "num"; o.answer = String(L); o.unit = u; o.explain = "It starts at 0 and ends at " + L + ", so it is " + L + " " + u + " long."; return o; }
      if (d === 2) { var h = R(1, 12), m = 5 * R(0, 11); o.svg = clockSVG(h, m); o.prompt = "What time does the clock show?"; o.type = "mc"; var tt = function (H, M) { return H + ":" + (M < 10 ? "0" : "") + M; }; o.answer = tt(h, m);
        o.choices = shuffle([o.answer, tt(m / 5 === 0 ? 12 : m / 5, h * 5 % 60), tt(h % 12 + 1, m), tt(h, (m + 30) % 60)].filter(function (v, i, a) { return a.indexOf(v) === i; })); o.explain = "The short hand shows the hour (" + h + "). The long hand on " + (m / 5 || 12) + " means " + m + " minutes."; return o; }
      var q = R(1, 3), dm = R(0, 4), n = R(0, 4), p = R(1, 4), tot = 25 * q + 10 * dm + 5 * n + p; o.prompt = q + " quarter" + (q > 1 ? "s" : "") + ", " + dm + " dime" + (dm !== 1 ? "s" : "") + ", " + n + " nickel" + (n !== 1 ? "s" : "") + " and " + p + " penn" + (p > 1 ? "ies" : "y") + ". How many cents?"; o.type = "num"; o.answer = String(tot); o.unit = "¢"; o.explain = "Quarters 25¢, dimes 10¢, nickels 5¢, pennies 1¢. Total: " + tot + "¢."; return o; }
    if (g === 3) { if (d === 1) { var it = pick([["how heavy a paper clip is", "grams", ["kilograms"]], ["how heavy a car is", "kilograms", ["grams"]], ["how much water a bathtub holds", "liters", ["milliliters"]], ["how much medicine fits in a spoon", "milliliters", ["liters"]], ["how heavy a dog is", "kilograms", ["grams"]], ["how heavy a grape is", "grams", ["kilograms"]]]);
        o.type = "mc"; o.prompt = "Which unit is best to measure " + it[0] + "?"; o.answer = it[1]; o.choices = shuffle([it[1], it[2][0], it[1] === "grams" || it[1] === "kilograms" ? "liters" : "grams", it[1] === "grams" || it[1] === "kilograms" ? "meters" : "centimeters"]); o.explain = "Small things use small units and big things use big units. Use " + it[1] + "."; return o; }
      var sh = R(1, 10), sm = 5 * R(0, 9), dur = 5 * R(3, 14), em = sh * 60 + sm + dur, eh = Math.floor(em / 60), emm = em % 60; if (eh > 12) eh -= 12;
      var t = function (H, M) { return H + ":" + (M < 10 ? "0" : "") + M; };
      if (d === 2) { o.prompt = "Lily starts reading at " + t(sh, sm) + ". She reads for " + dur + " minutes. What time does she stop?"; o.type = "mc"; o.answer = t(eh, emm);
        o.choices = shuffle([o.answer, t(eh, (emm + 10) % 60), t(sh + 1 > 12 ? 1 : sh + 1, sm), t(eh, (emm + 50) % 60)].filter(function (v, i, a) { return a.indexOf(v) === i; })); o.explain = "Count on " + dur + " minutes from " + t(sh, sm) + ". You get " + o.answer + "."; return o; }
      o.prompt = "A movie starts at " + t(sh, sm) + " and ends at " + t(eh, emm) + ". How many minutes long is it?"; o.type = "num"; o.answer = String(dur); o.unit = "min"; o.explain = "Count from " + t(sh, sm) + " to " + t(eh, emm) + ": " + dur + " minutes."; return o; }
    var conv = g === 4 ? [["feet", "inches", 12], ["yards", "feet", 3], ["meters", "centimeters", 100], ["kilograms", "grams", 1000], ["liters", "milliliters", 1000], ["hours", "minutes", 60], ["minutes", "seconds", 60], ["pounds", "ounces", 16]]
      : [["meters", "centimeters", 100], ["kilometers", "meters", 1000], ["liters", "milliliters", 1000], ["gallons", "quarts", 4], ["kilograms", "grams", 1000], ["yards", "inches", 36], ["hours", "minutes", 60]];
    var c = pick(conv), n2 = d === 1 ? R(2, 9) : R(3, 15);
    if (g === 5 && d === 3) { var big = c[2] * R(2, 9); o.prompt = big + " " + c[1] + " = ? " + c[0]; o.type = "num"; o.answer = String(big / c[2]); o.explain = "1 " + c[0].replace(/s$/, "") + " = " + c[2] + " " + c[1] + ". " + big + " ÷ " + c[2] + " = " + big / c[2] + "."; return o; }
    if (d === 3) { var extra = R(1, c[2] - 1), one = { inches: "inch", feet: "foot" }; o.prompt = n2 + " " + c[0] + " " + extra + " " + (extra === 1 ? (one[c[1]] || c[1].replace(/s$/, "")) : c[1]) + " = ? " + c[1]; o.type = "num"; o.answer = String(n2 * c[2] + extra); o.explain = n2 + " × " + c[2] + " = " + n2 * c[2] + ", plus " + extra + " = " + (n2 * c[2] + extra) + "."; return o; }
    o.prompt = n2 + " " + c[0] + " = ? " + c[1]; o.type = "num"; o.answer = String(n2 * c[2]); o.explain = "1 " + c[0].replace(/s$/, "") + " = " + c[2] + " " + c[1] + ". " + n2 + " × " + c[2] + " = " + n2 * c[2] + "."; return o;
  };

  function an(w) { return (/^[aeiou]/i.test(w) ? "an " : "a ") + w; }
  // Geometry: shapes, perimeter, area, angles, symmetry, volume
  G["m-geo"] = function (g, d) {
    var o = base("m-geo", g, d);
    if (g === 2) { var shp = pick([["triangle", 3], ["square", 4], ["pentagon", 5], ["hexagon", 6], ["octagon", 8], ["rectangle", 4]]);
      if (d === 3) { o.type = "mc"; o.prompt = "Which shape has " + shp[1] + " sides" + (shp[0] === "square" ? " that are all the same length" : shp[0] === "rectangle" ? " and is not always a square" : "") + "?"; o.answer = shp[0];
        o.choices = shuffle(["triangle", "square", "pentagon", "hexagon", "octagon", "rectangle"].filter(function (x) { return x !== shp[0] && !(shp[1] === 4 && (x === "square" || x === "rectangle")); }).slice(0, 3).concat([shp[0]])); o.explain = "A " + shp[0] + " has " + shp[1] + " sides."; return o; }
      o.prompt = "How many sides does " + an(shp[0]) + " have?"; o.type = "num"; o.answer = String(shp[1]); o.explain = an(shp[0]).replace(/^a/, "A") + " has " + shp[1] + " sides and " + shp[1] + " corners."; return o; }
    if (g === 3) { var w = R(2, 9), h = R(2, 8), u = pick(["cm", "in", "ft", "m"]); o.svg = rectSVG(w, h, u);
      if (d === 1) { o.prompt = "What is the area of the rectangle?"; o.type = "num"; o.answer = String(w * h); o.unit = "sq " + u; o.explain = "Area = across × up and down = " + w + " × " + h + " = " + w * h + " square " + u + "."; return o; }
      if (d === 2) { o.prompt = "What is the perimeter of the rectangle?"; o.type = "num"; o.answer = String(2 * (w + h)); o.unit = u; o.explain = "Add all 4 sides: " + w + " + " + h + " + " + w + " + " + h + " = " + 2 * (w + h) + " " + u + "."; return o; }
      var ar = w * h; o.svg = ""; o.prompt = "A rectangle has an area of " + ar + " square " + u + ". One side is " + w + " " + u + ". How long is the other side?"; o.type = "num"; o.answer = String(h); o.unit = u; o.explain = w + " × ? = " + ar + ". " + ar + " ÷ " + w + " = " + h + "."; return o; }
    if (g === 4) { if (d <= 2) { var ang = pick([[90, "right"], [R(25, 70), "acute"], [R(110, 160), "obtuse"]]); o.svg = angleSVG(ang[0]); o.type = "mc"; o.prompt = "What kind of angle is this?"; o.answer = ang[1]; o.choices = ["acute", "right", "obtuse"]; o.explain = ang[1] === "right" ? "It makes a square corner, so it is a right angle (90°)." : ang[1] === "acute" ? "It is smaller than a square corner, so it is acute." : "It is wider than a square corner, so it is obtuse."; return o; }
      var sym = pick([["square", 4], ["rectangle (not a square)", 2], ["equilateral triangle", 3], ["regular hexagon", 6], ["circle", "infinitely many"]]);
      if (sym[1] === "infinitely many") { o.type = "mc"; o.prompt = "How many lines of symmetry does a circle have?"; o.answer = "More than you can count"; o.choices = ["1", "2", "4", "More than you can count"]; o.explain = "Any line through the center of a circle is a line of symmetry."; return o; }
      o.prompt = "How many lines of symmetry does " + an(sym[0]) + " have?"; o.type = "num"; o.answer = String(sym[1]); o.explain = an(sym[0]).replace(/^a/, "A") + " has " + sym[1] + " line" + (sym[1] === 1 ? "" : "s") + " of symmetry."; return o; }
    if (d === 1) { var tri = pick([["3 equal sides", "equilateral"], ["exactly 2 equal sides", "isosceles"], ["no equal sides", "scalene"]]); o.type = "mc"; o.prompt = "A triangle has " + tri[0] + ". What kind of triangle is it?"; o.answer = tri[1]; o.choices = ["equilateral", "isosceles", "scalene"]; o.explain = "A triangle with " + tri[0] + " is " + tri[1] + "."; return o; }
    var l = R(2, 9), w2 = R(2, 6), h2 = R(2, 6); o.prompt = "A box is " + l + " cm long, " + w2 + " cm wide and " + h2 + " cm tall. What is its volume?"; o.type = "num"; o.answer = String(l * w2 * h2); o.unit = "cubic cm"; o.explain = "Volume = length × width × height = " + l + " × " + w2 + " × " + h2 + " = " + l * w2 * h2 + " cubic cm."; return o;
  };

  // Data: bar graphs and tables
  G["m-data"] = function (g, d) {
    var o = base("m-data", g, d), step = g <= 2 ? 1 : g === 3 ? 2 : 5;
    var labs = shuffle(["Cats", "Dogs", "Fish", "Birds", "Frogs"]).slice(0, g <= 2 ? 3 : 4), vals = labs.map(function () { return step * R(1, g <= 2 ? 8 : 9); });
    while (new Set(vals).size < vals.length) vals = labs.map(function () { return step * R(1, 9); });
    o.svg = graphSVG(labs, vals, step * (g >= 4 ? 2 : 1), "Favorite pets in our class"); var i = R(0, labs.length - 1), j = (i + 1) % labs.length;
    if (d === 1) { o.prompt = "How many kids picked " + labs[i] + "?"; o.type = "num"; o.answer = String(vals[i]); o.explain = "The " + labs[i] + " bar reaches " + vals[i] + "."; return o; }
    if (d === 2) { var hi = Math.max(vals[i], vals[j]), lo = Math.min(vals[i], vals[j]), hn = vals[i] >= vals[j] ? labs[i] : labs[j], ln = vals[i] >= vals[j] ? labs[j] : labs[i]; o.prompt = "How many more kids picked " + hn + " than " + ln + "?"; o.type = "num"; o.answer = String(hi - lo); o.explain = hi + " − " + lo + " = " + (hi - lo) + "."; return o; }
    var tot = vals.reduce(function (s, v) { return s + v; }, 0); o.prompt = "How many kids voted in all?"; o.type = "num"; o.answer = String(tot); o.explain = "Add all the bars: " + vals.join(" + ") + " = " + tot + "."; return o;
  };

  A.mathSkills = ["m-ops", "m-place", "m-alg", "m-frac", "m-meas", "m-geo", "m-data"];
  A.helpers = { R: R, pick: pick, shuffle: shuffle };
})();
