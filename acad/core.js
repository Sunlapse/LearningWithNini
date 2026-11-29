/* Learn With Nini – Academics core.
   Skill map, question picking and checking, the adaptive assessment engine, practice records,
   spaced review, recommendations and the shared question screen. Needs bank-math.js + bank-ela.js first.
   Everything is saved per kid in one key (lwn-acad-v1). Assessment results and practice are kept apart. */
(function () {
  var B = window.LWNAcadBank, KEY = "lwn-acad-v1";

  /* ---------- subjects and skills ---------- */
  var SUBJECTS = {
    math: { name: "Math", icon: "🧮", color: "#1E6FD9", soft: "#E8F1FF" },
    reading: { name: "Reading", icon: "📖", color: "#1F9D55", soft: "#E7F7EE" },
    writing: { name: "Writing", icon: "✏️", color: "#E8711A", soft: "#FFF1E4" },
    grammar: { name: "Grammar", icon: "🔤", color: "#7B4FD8", soft: "#F1ECFF" },
    vocabulary: { name: "Vocabulary", icon: "🧩", color: "#D6336C", soft: "#FFE9F0" }
  };
  // [id, subject, name, min grade, max grade, where to practice]
  var SK = [
    ["m-ops", "math", "Add, subtract, multiply & divide", 2, 5, "multiplication-sprint.html"], ["m-place", "math", "Place value & rounding", 2, 5, "place-value-challenge.html"],
    ["m-alg", "math", "Patterns & missing numbers", 2, 5, "math-detective.html"], ["m-frac", "math", "Fractions", 2, 5, "fraction-builder.html"],
    ["m-meas", "math", "Measurement, time & money", 2, 5, "length-lab.html"], ["m-geo", "math", "Geometry, area & perimeter", 2, 5, "shape-splitter.html"], ["m-data", "math", "Graphs & data", 2, 5, ""],
    ["r-main", "reading", "Main idea & summary", 2, 5], ["r-detail", "reading", "Key details", 2, 5], ["r-infer", "reading", "Inference", 2, 5], ["r-sequence", "reading", "Sequence of events", 2, 5],
    ["r-cause", "reading", "Cause & effect", 2, 5], ["r-fact", "reading", "Fact vs. opinion", 3, 5], ["r-purpose", "reading", "Author's purpose", 2, 5], ["r-character", "reading", "Characters", 2, 5],
    ["r-theme", "reading", "Theme & lesson", 4, 5], ["r-evidence", "reading", "Using evidence", 4, 5], ["r-compare", "reading", "Compare & contrast", 5, 5],
    ["w-complete", "writing", "Complete sentences & fragments", 2, 5, "writing.html#fix"], ["w-runon", "writing", "Run-on sentences", 2, 5, "writing.html#fix"], ["w-order", "writing", "Word order", 2, 4, "writing.html#builder"],
    ["w-combine", "writing", "Combining sentences", 2, 5, "writing.html#combine"], ["w-topic", "writing", "Topic sentences & main idea", 2, 5, "writing.html#puzzle"], ["w-detail", "writing", "Supporting details", 2, 5, "writing.html#detective"],
    ["w-conclude", "writing", "Concluding sentences", 3, 5, "writing.html#puzzle"], ["w-sequence", "writing", "Beginning, middle & end", 2, 5, "writing.html#story"], ["w-transition", "writing", "Transition words", 2, 5, "writing.html#transitions"],
    ["w-cause", "writing", "Cause & effect writing", 2, 5, "writing.html#transitions"], ["w-style", "writing", "Kinds of writing", 3, 5, "writing.html#challenge"],
    ["g-noun", "grammar", "Nouns", 2, 4, "grammar.html#sort"], ["g-verb", "grammar", "Verbs", 2, 4, "grammar.html#sort"], ["g-adj", "grammar", "Adjectives", 2, 5, "grammar.html#sort"], ["g-adv", "grammar", "Adverbs", 3, 5, "grammar.html#sort"],
    ["g-pronoun", "grammar", "Pronouns", 2, 5, "grammar.html#mix"], ["g-plural", "grammar", "Singular & plural nouns", 2, 5, "grammar.html#mix"], ["g-sva", "grammar", "Subject-verb agreement", 2, 5, "grammar.html#mix"],
    ["g-tense", "grammar", "Verb tenses", 2, 5, "grammar.html#mix"], ["g-caps", "grammar", "Capitalization", 2, 5, "grammar.html#patrol"], ["g-endpunct", "grammar", "End punctuation", 2, 3, "grammar.html#patrol"],
    ["g-commas", "grammar", "Commas", 3, 5, "grammar.html#patrol"], ["g-apos", "grammar", "Apostrophes", 2, 5, "grammar.html#patrol"], ["g-conj", "grammar", "Conjunctions", 2, 5, "grammar.html#mix"], ["g-fix", "grammar", "Sentence correction", 2, 5, "grammar.html#repair"],
    ["v-syn", "vocabulary", "Synonyms", 2, 5], ["v-ant", "vocabulary", "Antonyms", 2, 5], ["v-def", "vocabulary", "Word meanings", 2, 5], ["v-context", "vocabulary", "Context clues", 2, 5],
    ["v-multi", "vocabulary", "Multiple-meaning words", 2, 5], ["v-prefix", "vocabulary", "Prefixes", 2, 5], ["v-suffix", "vocabulary", "Suffixes", 2, 5], ["v-root", "vocabulary", "Root words", 4, 5], ["v-figure", "vocabulary", "Figurative language & idioms", 3, 5]
  ];
  var SKILLS = {}; SK.forEach(function (s) { SKILLS[s[0]] = { id: s[0], subject: s[1], name: s[2], min: s[3], max: s[4], play: s[5] || "" }; });
  /* Common Core standards each skill covers, and how far its questions really go.
     top = the highest grade the questions truly reach. ungraded = same questions at every grade, so no grade level is shown. */
  var STD = {
    "m-ops": "2.NBT.5–7, 3.OA.7, 3.NBT.2, 4.NBT.4–5, 5.NBT.5, 5.NBT.7", "m-place": "2.NBT.1, 3.NBT.1, 4.NBT.3, 5.NBT.3", "m-alg": "2.OA.1, 3.OA.4, 3.OA.9, 4.OA.4, 5.OA.1–2",
    "m-frac": "2.G.3, 3.NF.1–3, 4.NF.1, 4.NF.3, 5.NF.1, 5.NF.4", "m-meas": "2.MD.1, 2.MD.7–8, 3.MD.1–2, 4.MD.1, 5.MD.1", "m-geo": "2.G.1, 3.MD.7, 4.G.1, 4.G.3, 5.MD.5", "m-data": "2.MD.10, 3.MD.3",
    "r-main": "RL/RI.2–5.2", "r-detail": "RL/RI.2–5.1", "r-infer": "RL/RI.4–5.1", "r-sequence": "RI.2–5.3", "r-cause": "RI.2–5.3", "r-fact": "related to RI.4.8", "r-purpose": "RI.2.6, RI.3.6, RI.4.8",
    "r-character": "RL.2–5.3", "r-theme": "RL.4.2, RL.5.2", "r-evidence": "RI.4.8, RI.5.8", "r-compare": "RL.5.9, RI.5.9",
    "w-complete": "L.4.1f", "w-runon": "L.4.1f", "w-order": "L.1.1j, L.2.1f", "w-combine": "L.2.1f, L.3.1i", "w-topic": "W.2–5.1a, W.2–5.2a", "w-detail": "W.2–5.1b, W.2–5.2b", "w-conclude": "W.3–5.1d, W.3–5.2d",
    "w-sequence": "W.2–5.3", "w-transition": "W.2–5.1c, W.3–5.2c", "w-cause": "W.2–5.1c", "w-style": "W.3–5.1–3",
    "g-noun": "L.1.1b, L.2.1a, L.3.1c", "g-verb": "L.3.1a, L.4.1c", "g-adj": "L.3.1a, L.3.1g, L.4.1d", "g-adv": "L.3.1a, L.4.1a", "g-pronoun": "L.2.1c, L.3.1f, L.4.1a", "g-plural": "L.2.1b, L.3.1b", "g-sva": "L.3.1f, L.5.1e", "g-tense": "L.2.1d, L.3.1e, L.4.1b, L.5.1b–d",
    "g-caps": "L.2.2a, L.3.2a, L.4.2a", "g-endpunct": "L.1.2b", "g-commas": "L.2.2b, L.3.2b, L.4.2b–c, L.5.2a–c", "g-apos": "L.2.2c, L.3.2d", "g-conj": "L.1.1g, L.3.1h, L.5.1e", "g-fix": "L.2–5.1, L.2–5.2, L.4.1g",
    "v-syn": "L.4.5c, L.5.5c", "v-ant": "L.4.5c, L.5.5c", "v-def": "L.2–5.4", "v-context": "L.2–5.4a", "v-multi": "L.2.4a, L.5.5c", "v-prefix": "L.2.4b, L.3.4b, L.4.4b", "v-suffix": "L.3.4b, L.4.4b", "v-root": "L.4.4b, L.5.4b", "v-figure": "L.3.5a, L.4.5a–b, L.5.5a–b"
  };
  var UNGRADED = ["r-fact", "r-theme", "r-evidence", "r-compare", "w-style", "g-endpunct"];
  // highest grade the content really reaches (reading passages are 60–87 words, about grade 3 length)
  var TOP = { "m-data": 3, "r-main": 3, "r-detail": 3, "r-infer": 3, "r-sequence": 3, "r-cause": 3, "r-purpose": 3, "r-character": 3,
    "g-noun": 3, "w-order": 3, "g-verb": 4, "g-adj": 4, "g-adv": 4 };
  Object.keys(SKILLS).forEach(function (k) { var s = SKILLS[k]; s.std = STD[k] || ""; s.ungraded = UNGRADED.indexOf(k) >= 0; s.top = TOP[k] || 5; });
  function skillsFor(subject, grade) { return SK.filter(function (s) { return s[1] === subject && (grade == null || (grade >= s[3] - 1 && grade <= s[4] + 1)); }).map(function (s) { return s[0]; }); }
  // shorter lists for the Full Academic Assessment
  var FULL = { math: ["m-ops", "m-frac", "m-meas", "m-geo", "m-data"], reading: ["r-main", "r-detail", "r-infer", "r-cause", "r-purpose"], writing: ["w-complete", "w-runon", "w-combine", "w-topic", "w-detail", "w-transition"],
    grammar: ["g-sva", "g-tense", "g-caps", "g-commas", "g-apos", "g-pronoun"], vocabulary: ["v-syn", "v-ant", "v-context", "v-prefix", "v-figure"] };

  /* ---------- storage (per kid; kids.js swaps it with everything else) ---------- */
  function load() {
    var s; try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { s = null; }
    s = s && typeof s === "object" ? s : {};
    s.v = 1; s.assessments = s.assessments || []; s.practice = s.practice || {}; s.mistakes = s.mistakes || []; s.review = s.review || {}; s.writing = s.writing || []; s.external = s.external || []; s.prefs = s.prefs || {}; s.gone = s.gone || [];
    return s;
  }
  function save(s) {
    s.mistakes = s.mistakes.slice(-150);
    var days = Object.keys(s.practice).sort(); while (days.length > 120) delete s.practice[days.shift()];
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    try { if (window.LWNAccount && LWNAccount.push) LWNAccount.push(false).catch(function () {}); } catch (e) {}
  }
  function hstDate() { try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Honolulu" }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function profileGrade() { try { var g = String((JSON.parse(localStorage.getItem("dm-settings") || "{}") || {}).grade || ""); return ["2", "3", "4", "5"].indexOf(g) >= 0 ? +g : 3; } catch (e) { return 3; } }

  /* ---------- making and checking questions ---------- */
  function clampG(g) { return Math.max(2, Math.min(5, g)); }
  function levelToGD(L) { var g = clampG(Math.round(L)), f = L - g; return { g: g, d: f <= -0.17 ? 1 : f >= 0.17 ? 3 : 2 }; }
  function itemLevel(it) { return it.grade + (it.diff - 2) * 0.33; }
  function valid(it) {
    if (!it || !it.prompt || !it.type) return false;
    if (it.type === "mc") return Array.isArray(it.choices) && it.choices.length >= 2 && it.choices.indexOf(it.answer) >= 0 && new Set(it.choices).size === it.choices.length;
    if (it.type === "num") return it.answer !== "" && !isNaN(Number(it.answer));
    if (it.type === "type") return Array.isArray(it.accept) && it.accept.indexOf(it.answer) >= 0;
    if (it.type === "order") return Array.isArray(it.tiles) && it.tiles.slice().sort().join("|") === (it.sentences ? splitSentences(it.answer) : it.answer.split(" ")).slice().sort().join("|");
    return false;
  }
  function splitSentences(t) { return t.match(/[^.!?]+[.!?]+/g).map(function (x) { return x.trim(); }); }
  function make(skill, L, seen) {
    var gen = B.gens[skill]; if (!gen) return null;
    for (var i = 0; i < 25; i++) {
      if (B.ela) B.ela.resetCG();
      var gd = levelToGD(L), it = gen(gd.g, gd.d);
      if (!valid(it)) continue;
      var sig = skill + "|" + it.prompt + "|" + (it.passage || "") + "|" + it.answer;
      if (seen && seen[sig] && i < 20) continue;
      if (seen) seen[sig] = 1;
      it.sig = sig; it.lv = itemLevel(it); return it;
    }
    return null;
  }
  function norm(s) { return String(s == null ? "" : s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim(); }
  function check(it, resp) {
    if (it.type === "mc") return resp === it.answer;
    if (it.type === "num") { var v = Number(String(resp).replace(/[,\s]/g, "")); return String(resp).trim() !== "" && !isNaN(v) && Math.abs(v - Number(it.answer)) < 1e-9; }
    if (it.type === "order") { var j = (resp || []).join(" "); return (it.accept || [it.answer]).indexOf(j) >= 0; }
    var r = norm(resp), list = (it.accept || [it.answer]).map(norm);
    if (it.lower) return list.map(function (x) { return x.toLowerCase(); }).indexOf(r.toLowerCase()) >= 0;
    if (it.loose) { var f = function (x) { return x.replace(/,/g, "").replace(/\s+/g, " ").trim(); }; return list.map(f).indexOf(f(r)) >= 0; }
    return list.indexOf(r) >= 0;
  }

  /* ---------- adaptive assessment ---------- */
  function newAssessment(type, grade) {
    var subjects = type === "full" ? Object.keys(SUBJECTS) : [type], skills = [];
    subjects.forEach(function (sub) { (type === "full" ? FULL[sub] : skillsFor(sub, grade)).forEach(function (k) { if (SKILLS[k] && grade >= SKILLS[k].min - 1 && grade <= SKILLS[k].max + 1) skills.push(k); }); });
    var per = {}; skills.forEach(function (k) { per[k] = { L: grade, step: 0.5, items: [] }; });
    return { id: uid(), type: type, grade: grade, skills: skills, per: per, cursor: 0, started: new Date().toISOString(), date: hstDate(), ms: 0, maxPer: type === "full" ? 4 : 5 };
  }
  function skillDone(a, k) {
    var it = a.per[k].items, n = it.length, c = it.filter(function (x) { return x.ok; }).length;
    if (n >= a.maxPer) return true;
    if (n >= 3 && (c === n || c === 0)) return true;
    if (n >= 4 && Math.abs(c - (n - c)) >= 2) return true;
    return false;
  }
  function nextSkill(a) {
    var open = a.skills.filter(function (k) { return !skillDone(a, k); }); if (!open.length) return null;
    // keep a subject together a little, but rotate through its skills so questions stay varied
    for (var i = 0; i < a.skills.length; i++) { var k = a.skills[(a.cursor + i) % a.skills.length]; if (open.indexOf(k) >= 0) { a.cursor = (a.cursor + i + 1) % a.skills.length; return k; } }
    return open[0];
  }
  function record(a, k, it, ok, ms) {
    var p = a.per[k], dir = ok ? 1 : -1;
    p.items.push({ lv: Math.round(it.lv * 100) / 100, ok: ok, ms: ms, t: it.type, q: String(it.prompt).slice(0, 90) });
    if (p.lastDir && p.lastDir !== dir) p.step = Math.max(0.25, p.step * 0.67);
    p.lastDir = dir; p.L = Math.max(1.67, Math.min(5.67, p.L + dir * p.step)); a.ms += ms || 0;
  }
  function progressOf(a) {
    var total = 0, done = 0; a.skills.forEach(function (k) { var n = a.per[k].items.length; done += n; total += skillDone(a, k) ? n : Math.max(3, n + 1); });
    return { done: done, total: Math.max(total, done), pct: total ? Math.min(100, Math.round(done / total * 100)) : 0 };
  }
  function statusOf(n, acc, est, grade) {
    if (n < 3) return "insufficient";
    if (est == null) return acc >= 0.8 ? "mastered" : acc < 0.5 ? "needs" : "developing"; // no grade level: judge by accuracy only
    if (acc >= 0.75 && est >= grade - 0.05) return "mastered";
    if (acc < 0.5 || est < grade - 0.6) return "needs";
    return "developing";
  }
  function results(a) {
    var res = { skills: {}, subjects: {} };
    a.skills.forEach(function (k) {
      var it = a.per[k].items, n = it.length, c = it.filter(function (x) { return x.ok; }).length, acc = n ? c / n : 0, S = SKILLS[k];
      // estimate: where the staircase settled, nudged by the hardest item answered right
      var hardest = it.filter(function (x) { return x.ok; }).reduce(function (m, x) { return Math.max(m, x.lv); }, 0), est = n ? (a.per[k].L * 0.6 + (hardest || a.per[k].L - 0.5) * 0.4) : null;
      if (est != null) est = Math.round(Math.max(1.5, Math.min(5.9, est)) * 100) / 100;
      var r = { n: n, c: c, acc: Math.round(acc * 100), est: est };
      if (S.ungraded) { r.ug = 1; r.est = null; }
      else if (est != null && est >= S.top - 0.05) { if (acc >= 0.75) { r.est = Math.min(est, S.top + 0.17); r.cap = S.top; } else r.est = Math.min(est, S.top); }
      // a check above the grade our questions reach can only say how many were right
      r.status = statusOf(n, acc, r.ug || (r.cap && a.grade > S.top) ? null : r.est, a.grade);
      res.skills[k] = r;
    });
    Object.keys(SUBJECTS).forEach(function (sub) {
      var all = a.skills.filter(function (k) { return SKILLS[k].subject === sub && res.skills[k].n >= 3; }); if (!all.length) return;
      var ks = all.filter(function (k) { return res.skills[k].est != null; }), n = 0, c = 0;
      all.forEach(function (k) { n += res.skills[k].n; c += res.skills[k].c; });
      var o = { acc: Math.round(c / n * 100), n: n };
      if (!ks.length) { o.est = null; o.ug = 1; }
      else { o.est = Math.round(ks.reduce(function (s, k) { return s + res.skills[k].est; }, 0) / ks.length * 100) / 100; if (ks.every(function (k) { return res.skills[k].cap; })) o.cap = Math.max.apply(null, ks.map(function (k) { return res.skills[k].cap; })); }
      res.subjects[sub] = o;
    });
    return res;
  }
  function levelText(est) {
    if (est == null) return "Not enough data";
    if (est < 1.85) return "Below grade 2 work";
    if (est >= 5.6) return "Above grade 5 work";
    var g = Math.round(est), f = est - g; return "Grade " + g + (f < -0.17 ? " (early)" : f > 0.17 ? " (late)" : " (middle)");
  }
  // what to show for a skill or subject result
  function levelOf(r) { if (!r) return "Not enough data"; if (r.ug) return "No grade level yet"; if (r.cap) return "Grade " + r.cap + " or above"; return levelText(r.est); }
  var STATUS = { mastered: { name: "Mastered", color: "#1F9D55", bg: "#E7F7EE", icon: "🌟" }, developing: { name: "Developing", color: "#B7791F", bg: "#FFF6DA", icon: "🌱" }, needs: { name: "Needs practice", color: "#C2410C", bg: "#FFEDE3", icon: "🎯" }, insufficient: { name: "Not enough data", color: "#61708A", bg: "#EEF2F7", icon: "❔" } };

  /* ---------- practice records and spaced review ---------- */
  function addDays(d, n) { var t = new Date(d + "T12:00:00"); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10); }
  var BOXES = [1, 3, 7, 14, 30];
  function practiced(it, ok, ms, given) {
    var s = load(), d = hstDate(), day = s.practice[d] = s.practice[d] || {}, rec = day[it.skill] = day[it.skill] || { n: 0, c: 0, ms: 0 };
    rec.n++; if (ok) rec.c++; rec.ms += Math.min(ms || 0, 180000);
    var key = it.sig || (it.skill + "|" + it.prompt + "|" + it.answer);
    if (!ok) {
      s.mistakes.push({ d: d, skill: it.skill, q: String(it.passage && it.passage.length < 90 ? it.passage + " · " : "") + String(it.prompt).slice(0, 100), given: String(given == null ? "" : Array.isArray(given) ? given.join(" ") : given).slice(0, 80), right: String(it.answer).slice(0, 80) });
      s.review[key] = { due: addDays(d, 1), box: 0, it: slim(it) };
    } else if (s.review[key]) {
      var r = s.review[key]; r.box = Math.min(BOXES.length - 1, r.box + 1); r.due = addDays(d, BOXES[r.box]); if (r.box >= BOXES.length - 1) delete s.review[key];
    }
    var keys = Object.keys(s.review); if (keys.length > 80) keys.sort(function (a, b) { return s.review[a].due < s.review[b].due ? -1 : 1; }).slice(80).forEach(function (k) { delete s.review[k]; });
    save(s);
  }
  function slim(it) { var o = {}; ["subject", "skill", "grade", "diff", "type", "prompt", "passage", "passageTitle", "svg", "choices", "answer", "accept", "tiles", "sentences", "lower", "loose", "unit", "explain", "lv"].forEach(function (k) { if (it[k] != null) o[k] = it[k]; }); o.sig = it.sig; return o; }
  function dueReviews(filter) { var s = load(), d = hstDate(); return Object.keys(s.review).map(function (k) { return s.review[k]; }).filter(function (r) { return r.due <= d && (!filter || filter(r.it)); }).map(function (r) { var o = JSON.parse(JSON.stringify(r.it)); o.review = true; if (o.choices) o.choices = B.helpers.shuffle(o.choices); if (o.tiles) o.tiles = B.helpers.shuffle(o.tiles); return o; }); }
  function practiceStats(days) {
    var s = load(), since = addDays(hstDate(), -(days || 3650)), by = {}, tot = { n: 0, c: 0, ms: 0 };
    Object.keys(s.practice).forEach(function (d) { if (d < since) return; Object.keys(s.practice[d]).forEach(function (k) { var r = s.practice[d][k], b = by[k] = by[k] || { n: 0, c: 0, ms: 0 }; b.n += r.n; b.c += r.c; b.ms += r.ms; tot.n += r.n; tot.c += r.c; tot.ms += r.ms; }); });
    return { by: by, tot: tot };
  }

  /* ---------- recommendations ---------- */
  function latest(sub) { var s = load(); for (var i = s.assessments.length - 1; i >= 0; i--) { var a = s.assessments[i]; if (a.results && a.results.subjects && a.results.subjects[sub]) return a; } return null; }
  function recommend(max) {
    var out = [], seen = {}, s = load(), ps = practiceStats(14);
    Object.keys(SUBJECTS).forEach(function (sub) {
      var a = latest(sub); if (!a) return;
      Object.keys(a.results.skills).forEach(function (k) {
        var r = a.results.skills[k]; if (SKILLS[k].subject !== sub || r.status === "mastered" || r.status === "insufficient") return;
        var p = ps.by[k], recent = p && p.n >= 10 ? p.c / p.n : null;
        var weight = (r.status === "needs" ? 2 : 1) + (a.grade - (r.est || a.grade)) - (recent != null && recent >= 0.85 ? 1 : 0);
        out.push({ skill: k, weight: weight, why: STATUS[r.status].name + " on your " + a.date + " assessment" + (recent != null ? " · " + Math.round(recent * 100) + "% in practice lately" : "") });
      });
    });
    Object.keys(ps.by).forEach(function (k) { var p = ps.by[k]; if (SKILLS[k] && p.n >= 8 && p.c / p.n < 0.7 && !out.some(function (x) { return x.skill === k; })) out.push({ skill: k, weight: 1.2, why: Math.round(p.c / p.n * 100) + "% right in practice the last 2 weeks" }); });
    var due = dueReviews().length; out.sort(function (a, b) { return b.weight - a.weight; });
    out = out.filter(function (x) { if (seen[x.skill]) return false; seen[x.skill] = 1; return true; }).slice(0, max || 6);
    return { list: out, reviewsDue: due, hasAssessment: s.assessments.some(function (a) { return a.finished; }) };
  }
  function practiceLink(k) { return "practice.html?skill=" + encodeURIComponent(k); }

  /* ---------- the question screen (assessment and practice share it) ---------- */
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function speakBtn(text) { return window.speechSynthesis ? '<button type="button" class="ac-say" data-say="' + esc(text) + '" aria-label="Read it to me">🔊 Read it</button>' : ""; }
  function wireSay(root) { root.querySelectorAll("[data-say]").forEach(function (b) { b.onclick = function () { try { if (window.LWNSay && LWNSay.speak) LWNSay.speak(b.dataset.say); else { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(b.dataset.say); u.rate = 0.92; speechSynthesis.speak(u); } } catch (e) {} }; }); }
  /* opts: { mode: "test"|"practice", onAnswer(ok, given, ms), onNext() } */
  function show(root, it, opts) {
    var t0 = Date.now(), sel = null, picked = [], answered = false, mode = opts.mode || "practice";
    var head = (it.passageTitle ? '<div class="ac-ptitle">' + esc(it.passageTitle) + "</div>" : "") + (it.passage && it.type !== "order" ? '<div class="ac-passage' + (it.passage.length > 160 ? " long" : "") + '">' + esc(it.passage) + "</div>" : "");
    var body = '<div class="ac-q">' + (it.review ? '<span class="ac-rev">🔁 Review</span> ' : "") + esc(it.prompt) + "</div>" + (it.svg ? '<div class="ac-svg">' + it.svg + "</div>" : "");
    var ui = "";
    if (it.type === "mc") ui = '<div class="ac-choices' + (it.choices.every(function (c) { return String(c).length <= 14; }) ? " short" : "") + '">' + it.choices.map(function (c, i) { return '<button type="button" class="ac-choice" data-i="' + i + '">' + esc(c) + "</button>"; }).join("") + "</div>";
    else if (it.type === "num") ui = '<div class="ac-typed"><input class="ac-in num" inputmode="decimal" autocomplete="off" aria-label="Your answer">' + (it.unit ? '<span class="ac-unit">' + esc(it.unit) + "</span>" : "") + "</div>";
    else if (it.type === "type") ui = '<div class="ac-typed wide"><input class="ac-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Type your answer" placeholder="Type here"></div>';
    else if (it.type === "order") ui = '<div class="ac-built' + (it.sentences ? " sent" : "") + '" aria-label="Your answer"></div><div class="ac-tiles' + (it.sentences ? " sent" : "") + '">' + it.tiles.map(function (w, i) { return '<button type="button" class="ac-tile" data-i="' + i + '">' + esc(w) + "</button>"; }).join("") + '</div><button type="button" class="ac-clear">↺ Start over</button>';
    root.innerHTML = '<div class="ac-item">' + head + body + speakBtn((it.passage ? it.passage + ". " : "") + it.prompt) + ui + '<button type="button" class="ac-go" disabled>' + (mode === "test" ? "Save answer →" : "Check ✓") + '</button><div class="ac-fb" aria-live="polite"></div></div>';
    wireSay(root);
    var go = root.querySelector(".ac-go"), inp = root.querySelector(".ac-in");
    function ready(on) { go.disabled = !on; }
    if (it.type === "mc") root.querySelectorAll(".ac-choice").forEach(function (b) { b.onclick = function () { if (answered) return; sel = it.choices[+b.dataset.i]; root.querySelectorAll(".ac-choice").forEach(function (x) { x.classList.toggle("sel", x === b); }); ready(true); }; });
    if (inp) { inp.oninput = function () { ready(inp.value.trim() !== ""); }; inp.onkeydown = function (e) { if (e.key === "Enter" && !go.disabled) { e.preventDefault(); go.click(); } }; }
    if (it.type === "order") {
      var built = root.querySelector(".ac-built");
      var paint = function () { built.innerHTML = picked.length ? picked.map(function (i) { return '<button type="button" class="ac-tile in" data-i="' + i + '">' + esc(it.tiles[i]) + "</button>"; }).join("") : '<span class="ac-hint">Tap the ' + (it.sentences ? "sentences" : "words") + " in order</span>";
        root.querySelectorAll(".ac-tiles .ac-tile").forEach(function (b) { b.classList.toggle("used", picked.indexOf(+b.dataset.i) >= 0); });
        built.querySelectorAll(".ac-tile").forEach(function (b) { b.onclick = function () { if (answered) return; picked.splice(picked.indexOf(+b.dataset.i), 1); paint(); }; });
        ready(picked.length === it.tiles.length); };
      root.querySelectorAll(".ac-tiles .ac-tile").forEach(function (b) { b.onclick = function () { if (answered || picked.indexOf(+b.dataset.i) >= 0) return; picked.push(+b.dataset.i); paint(); }; });
      root.querySelector(".ac-clear").onclick = function () { if (!answered) { picked = []; paint(); } }; paint();
    }
    go.onclick = function () {
      if (answered) { opts.onNext && opts.onNext(); return; }
      var given = it.type === "mc" ? sel : it.type === "order" ? picked.map(function (i) { return it.tiles[i]; }) : inp.value;
      var ok = check(it, given), ms = Date.now() - t0; answered = true;
      root.querySelectorAll(".ac-choice,.ac-tile,.ac-clear").forEach(function (b) { b.disabled = true; }); if (inp) inp.disabled = true;
      if (mode === "test") { opts.onAnswer && opts.onAnswer(ok, given, ms); return; }
      var fb = root.querySelector(".ac-fb");
      if (it.type === "mc") root.querySelectorAll(".ac-choice").forEach(function (b) { var c = it.choices[+b.dataset.i]; if (c === it.answer) b.classList.add("right"); else if (c === sel) b.classList.add("wrong"); });
      if (inp) inp.classList.add(ok ? "right" : "wrong");
      fb.innerHTML = '<div class="ac-say-' + (ok ? "good" : "bad") + '"><img src="/nini-face.webp" alt=""><div><b>' + (ok ? pick(["Yes! ✨", "You got it! 🎉", "Great job! ⭐", "Correct! 💪"]) : "Not quite. Here's how:") + "</b>" +
        (!ok ? '<div class="ac-right">Answer: <b>' + esc(it.type === "order" ? String(it.answer).replace(/ ([.,!?])/g, "$1") : it.answer) + (it.unit && it.type === "num" ? " " + esc(it.unit) : "") + "</b></div>" : "") + "<p>" + esc(it.explain || "") + "</p></div></div>";
      go.textContent = "Next →"; go.disabled = false; go.classList.add("next");
      try { if (window.fun) fun(ok ? "right" : "wrong"); } catch (e) {}
      opts.onAnswer && opts.onAnswer(ok, given, ms);
      setTimeout(function () { try { fb.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {} }, 60);
    };
    return { focus: function () { if (inp) try { inp.focus({ preventScroll: true }); } catch (e) {} } };
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- a short practice round (writing/grammar activities, practice page) ---------- */
  // opts: { root, title, count, nextItem(i) -> item, onFinish(score) }
  function round(opts) {
    var i = 0, right = 0, root = opts.root, n = opts.count || 10, t0 = Date.now();
    function step() {
      if (i >= n) return finish();
      var it = opts.nextItem(i); if (!it) return finish();
      root.innerHTML = '<div class="ac-rbar"><span>' + esc(opts.title || "Practice") + " · " + (i + 1) + " of " + n + '</span><span class="ac-dots">' + Array.apply(null, Array(n)).map(function (_, k) { return '<i class="' + (k < i ? "d" : k === i ? "now" : "") + '"></i>'; }).join("") + '</span></div><div class="ac-slot"></div>';
      show(root.querySelector(".ac-slot"), it, { mode: "practice", onAnswer: function (ok, given, ms) { if (ok) right++; practiced(it, ok, ms, given); if (opts.onResult) opts.onResult(it, ok); }, onNext: function () { i++; step(); window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + scrollY - 90), behavior: "smooth" }); } });
    }
    function finish() {
      var stars = right >= n * 0.9 ? 3 : right >= n * 0.6 ? 2 : 1;
      try { if (window.LWNXP && right) LWNXP.add(Math.min(15, right + (stars === 3 ? 3 : 0)), opts.title || "Practice"); } catch (e) {}
      try { window.dispatchEvent(new CustomEvent("lwn:round-done", { detail: { kind: "academics" } })); } catch (e) {}
      root.innerHTML = '<div class="ac-done"><div class="ac-stars">' + "⭐".repeat(stars) + "☆".repeat(3 - stars) + "</div><h2>" + (stars === 3 ? "Amazing work!" : stars === 2 ? "Nice job!" : "Good practice!") + "</h2><p>You got <b>" + right + " of " + n + "</b> right in " + Math.max(1, Math.round((Date.now() - t0) / 60000)) + " min.</p>" +
        '<div class="ac-row"><button type="button" class="ac-btn" data-again>Play again 🔁</button>' + (opts.backHref ? '<a class="ac-btn ghost" href="' + opts.backHref + '">' + (opts.backLabel || "Back") + "</a>" : "") + "</div></div>";
      root.querySelector("[data-again]").onclick = function () { i = 0; right = 0; t0 = Date.now(); step(); };
      try { if (window.fun) fun(stars === 3 ? "win" : "right"); } catch (e) {}
      opts.onFinish && opts.onFinish(right, n);
    }
    step();
  }

  /* ---------- shared header ---------- */
  function header(active) {
    var links = [["learn.html", "🏠", "Learn"], ["writing.html", "✏️", "Writing"], ["grammar.html", "🔤", "Grammar"], ["practice.html?subject=vocabulary", "🧩", "Vocabulary"], ["practice.html?subject=reading", "📖", "Reading"], ["assessment.html", "📋", "Assessment"], ["progress.html", "📊", "My Progress"]];
    var h = document.createElement("header"); h.className = "top ac-top";
    h.innerHTML = '<a href="/" class="brand">Learn<b>WithNini</b> ⭐</a><nav class="ac-nav" aria-label="Learning sections">' + links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] === active ? ' class="on" aria-current="page"' : "") + "><span>" + l[1] + "</span>" + l[2] + "</a>"; }).join("") + "</nav>";
    document.body.insertBefore(h, document.body.firstChild);
    var on = h.querySelector(".ac-nav a.on"); if (on) setTimeout(function () { var n = h.querySelector(".ac-nav"); n.scrollLeft = Math.max(0, on.offsetLeft - n.clientWidth / 2 + on.offsetWidth / 2); }, 0);
  }

  window.LWNAcad = { SUBJECTS: SUBJECTS, SKILLS: SKILLS, FULL: FULL, STATUS: STATUS, skillsFor: skillsFor, load: load, save: save, today: hstDate, uid: uid, grade: profileGrade,
    make: make, check: check, valid: valid, newAssessment: newAssessment, nextSkill: nextSkill, skillDone: skillDone, record: record, progressOf: progressOf, results: results, levelText: levelText, levelOf: levelOf,
    practiced: practiced, dueReviews: dueReviews, practiceStats: practiceStats, recommend: recommend, practiceLink: practiceLink, latest: latest, show: show, round: round, header: header, esc: esc, wireSay: wireSay, addDays: addDays };
})();
