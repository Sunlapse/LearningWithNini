/* Learn With Nini – Academics: grammar, writing, vocabulary and reading questions (grades 2–5).
   All content is original. Many items are built from word lists so they change every time.
   Types: "mc" choose one · "type" type the answer (exact; capitals and punctuation count; `accept` lists
   every right answer) · "order" put tiles in order (`tiles`, `answer` = correct order, `accept` = other right orders). */
(function () {
  var A = window.LWNAcadBank = window.LWNAcadBank || { gens: {} }, G = A.gens;
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  // CG = the grade of the content byGrade just picked. it() labels the question with that real grade, not the grade that was asked for.
  var CG = null;
  function it(subject, skill, g, d, o) {
    o.subject = subject; o.skill = skill;
    if (CG != null) { var G2 = Math.max(2, Math.min(5, Math.round(CG))), f = CG - G2; o.grade = G2; o.diff = f <= -0.17 ? 1 : f >= 0.17 ? 3 : 2; CG = null; }
    else { o.grade = g; o.diff = d; }
    return o;
  }
  function mc(o, answer, wrong) { o.type = "mc"; o.answer = answer; o.choices = shuffle([answer].concat(wrong.filter(function (w, i, a) { return w !== answer && a.indexOf(w) === i; }).slice(0, 3))); return o; }
  // pick a list entry near the target grade
  function byGrade(list, g, d) {
    var want = g + (d - 2) * 0.5, gap = function (x) { return Math.abs((x.g || 3) - want); }, best = Math.min.apply(null, list.map(gap));
    var p = pick(list.filter(function (x) { return gap(x) <= Math.max(0.75, best + 0.01); })); CG = p.g || 3; return p;
  }
  A.ela = { R: R, pick: pick, shuffle: shuffle, cap: cap, it: it, mc: mc, byGrade: byGrade, resetCG: function () { CG = null; } };

  /* =================== GRAMMAR =================== */
  // Tagged sentences: N noun · V verb · J adjective · D adverb · P pronoun (other words untagged)
  var TAGGED = [
    "The/ happy/J puppy/N chased/V a/ red/J ball/N",
    "Mia/N quickly/D finished/V her/ homework/N",
    "The/ tall/J giraffe/N ate/V green/J leaves/N",
    "We/P built/V a/ huge/J sandcastle/N",
    "My/ little/J brother/N sings/V loudly/D",
    "The/ brave/J firefighter/N climbed/V the/ ladder/N",
    "She/P carefully/D painted/V a/ colorful/J rainbow/N",
    "The/ wind/N blew/V softly/D through/ the/ trees/N",
    "Grandma/N baked/V warm/J cookies/N",
    "The/ sleepy/J cat/N stretched/V slowly/D",
    "They/P planted/V tiny/J seeds/N in/ the/ garden/N",
    "Kai/N jumped/V into/ the/ cold/J ocean/N",
    "The/ turtle/N crawled/V across/ the/ sandy/J beach/N",
    "He/P read/V an/ exciting/J book/N",
    "The/ students/N listened/V quietly/D",
    "A/ bright/J star/N twinkled/V in/ the/ dark/J sky/N",
    "The/ chef/N stirred/V the/ hot/J soup/N",
    "Ellie/N happily/D hugged/V her/ friend/N",
    "The/ noisy/J parrot/N repeated/V every/ word/N",
    "Our/ teacher/N smiled/V proudly/D",
    "The/ heavy/J rain/N flooded/V the/ street/N",
    "Joy/N danced/V gracefully/D on/ the/ stage/N",
    "The/ hungry/J shark/N swam/V fast/D",
    "I/P found/V a/ shiny/J shell/N"
  ].map(function (s) { return s.split(" ").map(function (w) { var p = w.split("/"); return { w: p[0], t: p[1] }; }); });
  var POS = { N: "noun", V: "verb", J: "adjective", D: "adverb", P: "pronoun" };
  A.TAGGED = TAGGED; A.POS = POS;
  function sentenceText(t) { return t.map(function (x) { return x.w; }).join(" ") + "."; }
  function posItem(skill, tag, g, d) {
    var s; do { s = pick(TAGGED); } while (!s.some(function (x) { return x.t === tag; }));
    var target = pick(s.filter(function (x) { return x.t === tag; })), others = s.filter(function (x) { return x.t && x.t !== tag; }).map(function (x) { return x.w; });
    var o = it("grammar", skill, g, d, { prompt: "Which word is " + (tag === "J" || tag === "D" ? "an " : "a ") + POS[tag] + " in this sentence?", passage: sentenceText(s) });
    o.explain = "“" + target.w + "” is " + (tag === "J" || tag === "D" ? "an " : "a ") + POS[tag] + ". " + { N: "A noun names a person, place, animal or thing.", V: "A verb is an action word.", J: "An adjective describes a noun.", D: "An adverb tells how, when or where something happens.", P: "A pronoun takes the place of a noun." }[tag];
    return mc(o, target.w, shuffle(others));
  }
  G["g-noun"] = function (g, d) { return posItem("g-noun", "N", g, d); };
  G["g-verb"] = function (g, d) { return posItem("g-verb", "V", g, d); };
  G["g-adj"] = function (g, d) { return Math.random() < .5 ? posItem("g-adj", "J", g, d) : adjAdv(g, d); };
  function adjAdv(g, d) {
    var p = pick([["The turtle moved ___ across the road.", "slowly", "slow"], ["Kai is a ___ runner.", "fast", "fastly"], ["She sang ___ at the concert.", "beautifully", "beautiful"],
      ["The kitten looked ___ in the box.", "happy", "happily"], ["Please talk ___ in the library.", "quietly", "quiet"], ["That was a ___ test.", "hard", "hardly"],
      ["Mia finished the puzzle ___.", "easily", "easy"], ["The soup smells ___.", "good", "well"], ["He did ___ on his spelling test.", "well", "good"]]);
    var o = it("grammar", "g-adj", g, Math.max(d, 2), { prompt: "Choose the word that fits.", passage: p[0] });
    o.explain = /ly$/.test(p[1]) || p[1] === "well" ? "“" + p[1] + "” tells HOW the action happens, so we use the adverb." : "“" + p[1] + "” describes the noun, so we use the adjective.";
    return mc(o, p[1], [p[2]]);
  }
  G["g-adv"] = function (g, d) { return posItem("g-adv", "D", g, d); };

  var PLURALS = [
    { s: "cat", p: "cats", g: 2 }, { s: "book", p: "books", g: 2 }, { s: "tree", p: "trees", g: 2 }, { s: "bus", p: "buses", g: 2.5 }, { s: "box", p: "boxes", g: 2.5 }, { s: "dish", p: "dishes", g: 2.5 },
    { s: "lunch", p: "lunches", g: 3 }, { s: "fox", p: "foxes", g: 3 }, { s: "baby", p: "babies", g: 3 }, { s: "city", p: "cities", g: 3 }, { s: "puppy", p: "puppies", g: 3 }, { s: "berry", p: "berries", g: 3 },
    { s: "boy", p: "boys", g: 3.5 }, { s: "key", p: "keys", g: 3.5 }, { s: "child", p: "children", g: 3 }, { s: "mouse", p: "mice", g: 3.5 }, { s: "foot", p: "feet", g: 3.5 }, { s: "tooth", p: "teeth", g: 3.5 },
    { s: "man", p: "men", g: 3 }, { s: "woman", p: "women", g: 3.5 }, { s: "goose", p: "geese", g: 4 }, { s: "sheep", p: "sheep", g: 4 }, { s: "deer", p: "deer", g: 4 }, { s: "leaf", p: "leaves", g: 4 },
    { s: "knife", p: "knives", g: 4 }, { s: "wolf", p: "wolves", g: 4.5 }, { s: "half", p: "halves", g: 4.5 }, { s: "shelf", p: "shelves", g: 4.5 }, { s: "potato", p: "potatoes", g: 4.5 }, { s: "hero", p: "heroes", g: 5 }, { s: "cactus", p: "cacti", g: 5, alt: ["cactuses"] }
  ];
  G["g-plural"] = function (g, d) {
    var w = byGrade(PLURALS, g, d), o = it("grammar", "g-plural", g, d, { prompt: "Type the plural of “" + w.s + "” (more than one)." });
    o.type = "type"; o.answer = w.p; o.accept = [w.p].concat(w.alt || []); o.lower = true;
    o.explain = w.p === w.s + "s" ? "Just add -s: " + w.p + "." : /ies$/.test(w.p) ? "Change the y to i and add -es: " + w.p + "." : /(ses|xes|shes|ches|oes)$/.test(w.p) ? "Words ending in s, x, sh, ch or some o add -es: " + w.p + "." : /ves$/.test(w.p) ? "Change f or fe to v and add -es: " + w.p + "." : "This one is irregular. One " + w.s + ", two " + w.p + ".";
    if (d === 1 || Math.random() < .4) { var wrong = [w.s + "s", w.s + "es", w.s.replace(/y$/, "ys"), w.s.replace(/fe?$/, "fs")]; o.type = "mc"; o.prompt = "Which is the correct plural of “" + w.s + "”?"; return mc(o, w.p, wrong.filter(function (x) { return x !== w.p && (w.alt || []).indexOf(x) < 0; })); }
    return o;
  };

  G["g-pronoun"] = function (g, d) {
    var p = byGrade([
      { s: "___ and Mia went to the park.", a: "I", w: ["Me"], why: "Take away “and Mia”: “I went to the park.”", g: 2.5 },
      { s: "Kai gave the book to Ellie and ___.", a: "me", w: ["I"], why: "Take away “Ellie and”: “Kai gave the book to me.”", g: 3 },
      { s: "The dog wagged ___ tail.", a: "its", w: ["it's"], why: "“Its” shows belonging. “It's” means “it is”.", g: 3.5 },
      { s: "Joy and Nana made lunch by ___.", a: "themselves", w: ["theirselves", "themself"], why: "The right word is “themselves”.", g: 4 },
      { s: "___ are going to the zoo tomorrow.", a: "We", w: ["Us"], why: "“We” is the subject doing the action.", g: 2.5 },
      { s: "Mom called Kai and ___ for dinner.", a: "me", w: ["I"], why: "Take away “Kai and”: “Mom called me.”", g: 3.5 },
      { s: "Mia lost ___ backpack.", a: "her", w: ["she", "hers"], why: "“Her” shows the backpack belongs to Mia.", g: 2 },
      { s: "Is this pencil ___?", a: "yours", w: ["your", "you're"], why: "“Yours” means “belongs to you”.", g: 3.5 },
      { s: "The kids said ___ would help.", a: "they", w: ["them", "their"], why: "“They” is the subject of “would help”.", g: 3 },
      { s: "___ the one who found the shell?", a: "Who's", w: ["Whose"], why: "“Who's” means “who is”.", g: 4.5 },
      { s: "Between you and ___, this is the best pie.", a: "me", w: ["I"], why: "After “between”, use “me”.", g: 5 }
    ], g, d);
    var o = it("grammar", "g-pronoun", g, d, { prompt: "Choose the pronoun that fits.", passage: p.s, explain: p.why });
    return mc(o, p.a, p.w);
  };

  var SUBJ = [["The dog", 1], ["The dogs", 0], ["My sister", 1], ["My sisters", 0], ["Kai", 1], ["The children", 0], ["Everyone", 1], ["The birds", 0], ["A baby", 1], ["Mia and Joy", 0], ["Each of the students", 1], ["The team", 1], ["They", 0], ["She", 1]];
  var VERBS = [["bark", "barks", "every morning"], ["run", "runs", "to the bus"], ["play", "plays", "outside after lunch"], ["read", "reads", "before bed"], ["swim", "swims", "in the lake"], ["sing", "sings", "in the car"], ["eat", "eats", "breakfast early"], ["laugh", "laughs", "at the jokes"]];
  G["g-sva"] = function (g, d) {
    var pool = SUBJ.filter(function (s) { return d === 3 || g >= 4 ? true : ["Each of the students", "The team", "Everyone", "Mia and Joy"].indexOf(s[0]) < 0; });
    var s = pick(pool), v = pick(VERBS); if (s[0] === "The dog" || s[0] === "The dogs") v = VERBS[0];
    var o = it("grammar", "g-sva", g, d, { prompt: "Choose the verb that agrees with the subject.", passage: s[0] + " ___ " + v[2] + "." });
    o.explain = s[1] ? "“" + s[0] + "” is one, so the verb gets an -s: “" + v[1] + "”." : "“" + s[0] + "” is more than one, so the verb has no -s: “" + v[0] + "”.";
    return mc(o, s[1] ? v[1] : v[0], [s[1] ? v[0] : v[1]]);
  };

  var PAST = [
    { b: "walk", p: "walked", g: 2 }, { b: "jump", p: "jumped", g: 2 }, { b: "play", p: "played", g: 2 }, { b: "bake", p: "baked", g: 2.5 }, { b: "hop", p: "hopped", g: 3 }, { b: "cry", p: "cried", g: 3 }, { b: "stop", p: "stopped", g: 3 },
    { b: "run", p: "ran", g: 3 }, { b: "eat", p: "ate", g: 3 }, { b: "see", p: "saw", g: 3 }, { b: "go", p: "went", g: 3 }, { b: "swim", p: "swam", g: 3.5 }, { b: "write", p: "wrote", g: 3.5 }, { b: "bring", p: "brought", g: 4 },
    { b: "catch", p: "caught", g: 4 }, { b: "teach", p: "taught", g: 4 }, { b: "freeze", p: "froze", g: 4.5 }, { b: "throw", p: "threw", g: 4 }, { b: "fly", p: "flew", g: 4 }, { b: "think", p: "thought", g: 4.5 }, { b: "sting", p: "stung", g: 5 }, { b: "weave", p: "wove", g: 5 }
  ];
  var WHO = ["Mia", "Kai", "My cousin", "Grandpa", "Ellie", "Our class", "Nana"];
  G["g-tense"] = function (g, d) {
    if (g >= 4 && d === 3) {
      var q = pick([{ s: "By the time we arrived, the movie ___ (start).", a: "had started", w: ["has started", "starts", "will start"] }, { s: "Mia ___ (be) to Japan two times.", a: "has been", w: ["have been", "had be", "is"] },
        { s: "Right now, Kai ___ (read) a comic book.", a: "is reading", w: ["was reading", "reads", "read"] }, { s: "Tomorrow, we ___ (visit) the aquarium.", a: "will visit", w: ["visited", "visit", "have visited"] }, { s: "When the phone rang, I ___ (eat) dinner.", a: "was eating", w: ["am eating", "will eat", "eat"] }]);
      var o2 = it("grammar", "g-tense", g, d, { prompt: "Choose the verb that fits the time in the sentence.", passage: q.s, explain: "Look for time clues like “tomorrow”, “right now” or “by the time”. The answer is “" + q.a + "”." });
      return mc(o2, q.a, q.w);
    }
    var v = byGrade(PAST, g, d), who = pick(WHO), o = it("grammar", "g-tense", g, d, { prompt: "Type the past tense of the verb in ( ).", passage: "Yesterday, " + who + " ___ (" + v.b + ")." });
    o.type = "type"; o.answer = v.p; o.accept = [v.p]; o.lower = true;
    o.explain = v.p === v.b + "ed" || v.p === v.b + "d" ? "Add -ed for the past: " + v.p + "." : /ied$/.test(v.p) ? "Change y to i and add -ed: " + v.p + "." : /(pp|pp)ed$/.test(v.p) || /([a-z])\1ed$/.test(v.p) ? "Double the last letter and add -ed: " + v.p + "." : "This verb is irregular. Today I " + v.b + ", yesterday I " + v.p + ".";
    if (d === 1) { o.prompt = "Which word makes the sentence past tense?"; return mc(o, v.p, [v.b, v.b + "s", v.b + "ed" === v.p ? v.b + "ing" : v.b + "ed"]); }
    return o;
  };

  var CAPS = [
    { bad: "my friend lives in honolulu.", good: "My friend lives in Honolulu.", why: "Start the sentence with a capital, and city names get capitals.", g: 2 },
    { bad: "on monday, kai and i went swimming.", good: "On Monday, Kai and I went swimming.", why: "Capitalize the first word, days of the week, names and the word I.", g: 2.5 },
    { bad: "we visited the grand canyon in july.", good: "We visited the Grand Canyon in July.", why: "Names of special places and months get capitals.", g: 3 },
    { bad: "mia reads books by dr. seuss.", good: "Mia reads books by Dr. Seuss.", why: "Names and titles like Dr. get capitals.", g: 3 },
    { bad: "my favorite holiday is thanksgiving.", good: "My favorite holiday is Thanksgiving.", why: "Holidays get capitals.", g: 3 },
    { bad: "the pacific ocean is very deep.", good: "The Pacific Ocean is very deep.", why: "The names of oceans get capitals.", g: 3.5 },
    { bad: "aunt rose lives on maple street in texas.", good: "Aunt Rose lives on Maple Street in Texas.", why: "Names, street names and states get capitals.", g: 4 },
    { bad: "we read charlotte's web in english class.", good: "We read Charlotte's Web in English class.", why: "Book titles and languages get capitals.", g: 4.5 },
    { bad: "president lincoln gave a famous speech.", good: "President Lincoln gave a famous speech.", why: "A title before a name gets a capital.", g: 5 }
  ];
  G["g-caps"] = function (g, d) {
    var c = byGrade(CAPS, g, d), o = it("grammar", "g-caps", g, d, { explain: c.why });
    if (d >= 2 && Math.random() < .6) { o.prompt = "Fix the capital letters. Type the sentence correctly."; o.passage = c.bad; o.type = "type"; o.answer = c.good; o.accept = [c.good]; return o; }
    o.prompt = "Which sentence uses capital letters correctly?";
    var ws = c.good.split(" "), caps = []; ws.forEach(function (x, i) { if (i > 0 && /^[A-Z]/.test(x)) caps.push(i); });
    var miss = ws.slice(); if (caps.length) { var k = pick(caps); miss[k] = miss[k].charAt(0).toLowerCase() + miss[k].slice(1); }
    var wrongs = [c.bad, cap(c.bad), miss.join(" ")];
    return mc(o, c.good, wrongs.filter(function (w) { return w !== c.good; }));
  };

  var ENDP = [["Where is my backpack", "?"], ["I love summer vacation", "."], ["Watch out for the wave", "!"], ["Can you help me", "?"], ["The cat is sleeping", "."], ["Wow, that was amazing", "!"], ["What time is it", "?"], ["We have art on Friday", "."], ["Hurry, the bus is leaving", "!"], ["Do turtles have teeth", "?"]];
  G["g-endpunct"] = function (g, d) {
    var e = pick(ENDP), o = it("grammar", "g-endpunct", g, d, { prompt: "Which mark goes at the end?", passage: e[0] + " ___" });
    o.explain = e[1] === "?" ? "It asks something, so it needs a question mark." : e[1] === "!" ? "It shows strong feeling, so it needs an exclamation mark." : "It tells something, so it needs a period.";
    o.type = "mc"; o.choices = [".", "?", "!"]; o.answer = e[1]; return o;
  };

  var COMMAS = [
    { good: "We need eggs, milk, and bread.", bad: ["We need eggs milk and bread.", "We need, eggs milk, and bread."], why: "Use commas between things in a list.", g: 3 },
    { good: "Kai was born on May 4, 2017.", bad: ["Kai was born on May, 4 2017.", "Kai was born on May 4 2017."], why: "Put a comma between the day and the year.", g: 3 },
    { good: "My aunt lives in Austin, Texas.", bad: ["My aunt lives in Austin Texas.", "My aunt lives, in Austin Texas."], why: "Put a comma between a city and a state.", g: 3 },
    { good: "Yes, I would like some pie.", bad: ["Yes I would like some pie.", "Yes I would, like some pie."], why: "Put a comma after words like yes, no and well at the start.", g: 3.5 },
    { good: "First, mix the flour and sugar.", bad: ["First mix the flour and sugar.", "First mix, the flour and sugar."], why: "Put a comma after an opening word like First.", g: 4 },
    { good: "It was raining, so we stayed inside.", bad: ["It was raining so, we stayed inside.", "It was, raining so we stayed inside."], why: "Put a comma before so, and or but when they join two sentences.", g: 4.5 },
    { good: "Mia, please close the door.", bad: ["Mia please close the door.", "Mia please, close the door."], why: "Put a comma after the name of the person you are talking to.", g: 4 },
    { good: "When the bell rang, we ran outside.", bad: ["When the bell rang we ran outside.", "When the bell, rang we ran outside."], why: "Put a comma after an opening part that starts with when, if or after.", g: 5 },
    { good: "Dear Grandma,", bad: ["Dear, Grandma", "Dear Grandma"], why: "In a letter, put a comma after the greeting.", g: 2.5 }
  ];
  G["g-commas"] = function (g, d) { var c = byGrade(COMMAS, g, d), o = it("grammar", "g-commas", g, d, { prompt: "Which one uses commas correctly?", explain: c.why }); return mc(o, c.good, c.bad); };

  var CONTR = [["do not", "don't", 2], ["can not", "can't", 2], ["I am", "I'm", 2], ["it is", "it's", 2.5], ["we are", "we're", 3], ["they will", "they'll", 3], ["she is", "she's", 3], ["would not", "wouldn't", 3.5], ["you have", "you've", 4], ["we would", "we'd", 4], ["they are", "they're", 3.5], ["will not", "won't", 4]].map(function (x) { return { a: x[0], b: x[1], g: x[2] }; });
  var POSS = [
    { q: "The bone belongs to the dog.", a: "the dog's bone", w: ["the dogs bone", "the dogs' bone"], g: 3 },
    { q: "The toys belong to the kids.", a: "the kids' toys", w: ["the kid's toys", "the kids toys"], g: 4 },
    { q: "The hat belongs to Mia.", a: "Mia's hat", w: ["Mias hat", "Mias' hat"], g: 3 },
    { q: "The nests belong to the birds.", a: "the birds' nests", w: ["the bird's nests", "the birds nests"], g: 4.5 },
    { q: "The books belong to the children.", a: "the children's books", w: ["the childrens' books", "the childrens books"], g: 5 }
  ];
  G["g-apos"] = function (g, d) {
    if (d >= 2 && (g >= 3 && Math.random() < .5)) { var p = byGrade(POSS, g, d), o = it("grammar", "g-apos", g, d, { prompt: "Which shows who owns it correctly?", passage: p.q, explain: "One owner: add 's. More than one owner ending in s: add just '. Plural words without s (children) add 's." }); return mc(o, p.a, p.w); }
    var c = byGrade(CONTR, g, d), o2 = it("grammar", "g-apos", g, d, { prompt: "Type the contraction for “" + c.a + "”.", explain: "The apostrophe takes the place of the missing letters: " + c.a + " → " + c.b + "." });
    o2.type = "type"; o2.answer = c.b; o2.accept = [c.b, c.b.replace("'", "’")]; o2.lower = true; return o2;
  };

  var CONJ = [
    { s: "I wanted to swim, ___ the pool was closed.", a: "but", why: "“But” shows a surprise or opposite." }, { s: "Do you want pizza ___ tacos?", a: "or", why: "“Or” gives a choice." },
    { s: "Kai likes soccer ___ basketball.", a: "and", why: "“And” adds more." }, { s: "It started to rain, ___ we went inside.", a: "so", why: "“So” tells what happened because of it." },
    { s: "We stayed home ___ Mia was sick.", a: "because", why: "“Because” gives a reason." }, { s: "I was tired, ___ I finished my homework.", a: "but", why: "“But” shows something unexpected." },
    { s: "The store was out of milk, ___ we bought juice.", a: "so", why: "“So” tells the result." }, { s: "We can play outside ___ the rain stops.", a: "after", why: "“After” tells when.", g: 4 }
  ];
  G["g-conj"] = function (g, d) { var c = pick(CONJ), o = it("grammar", "g-conj", g, d, { prompt: "Choose the best joining word.", passage: c.s, explain: c.why }); return mc(o, c.a, ["and", "but", "or", "so", "because"].filter(function (x) { return x !== c.a; }).slice(0, 3)); };

  // Sentence correction: one mistake, type the fixed sentence
  var FIX = [
    { bad: "the bus was late today.", good: "The bus was late today.", why: "A sentence starts with a capital letter.", g: 2 },
    { bad: "My dog loves to play fetch", good: "My dog loves to play fetch.", why: "A telling sentence ends with a period.", g: 2 },
    { bad: "Mia and i made a card.", good: "Mia and I made a card.", why: "The word I is always a capital.", g: 2.5 },
    { bad: "The birds sings in the morning.", good: "The birds sing in the morning.", why: "“Birds” is more than one, so use “sing”.", g: 3 },
    { bad: "Yesterday we go to the beach.", good: "Yesterday we went to the beach.", why: "“Yesterday” means past tense: went.", g: 3 },
    { bad: "I have two pet mouses.", good: "I have two pet mice.", why: "The plural of mouse is mice.", g: 3.5 },
    { bad: "She don't like spinach.", good: "She doesn't like spinach.", why: "With “she”, use “doesn't”.", g: 3.5 },
    { bad: "Can we go to the park.", good: "Can we go to the park?", why: "A question ends with a question mark.", g: 2.5 },
    { bad: "Kai runned to the finish line.", good: "Kai ran to the finish line.", why: "The past of run is ran.", g: 3 },
    { bad: "Him and me built a fort.", good: "He and I built a fort.", why: "The subject uses “He and I”.", g: 4.5, alt: ["I and he built a fort."] },
    { bad: "The cookies was delicious.", good: "The cookies were delicious.", why: "“Cookies” is more than one, so use “were”.", g: 3.5 },
    { bad: "We visited paris in june.", good: "We visited Paris in June.", why: "City names and months get capitals.", g: 3 },
    { bad: "Its a sunny day.", good: "It's a sunny day.", why: "“It's” means “it is”, so it needs an apostrophe.", g: 4 },
    { bad: "There going to the movies.", good: "They're going to the movies.", why: "“They're” means “they are”.", g: 4.5 },
    { bad: "My brother is more taller than me.", good: "My brother is taller than me.", why: "Use “taller” alone. Don't add “more”.", g: 4, alt: ["My brother is taller than I am.", "My brother is taller than I."] }
  ];
  A.FIX = FIX;
  G["g-fix"] = function (g, d) {
    var f = byGrade(FIX, g, d), o = it("grammar", "g-fix", g, d, { prompt: "Find the mistake. Type the sentence correctly.", passage: f.bad, explain: f.why });
    o.type = "type"; o.answer = f.good; o.accept = [f.good].concat(f.alt || []); return o;
  };

  /* =================== WRITING =================== */
  var COMPLETE = [
    ["The puppy barked at the mailman.", 1], ["Running down the hall.", 0], ["After the big game.", 0], ["My mom makes the best pancakes.", 1], ["The tall tree in our yard.", 0],
    ["We built a snowman.", 1], ["Because it was raining.", 0], ["Kai fell asleep on the bus.", 1], ["Jumped over the fence.", 0], ["The stars came out.", 1],
    ["When the bell rang.", 0], ["Mia painted a picture of the ocean.", 1], ["A box full of shells.", 0], ["Birds fly south in the winter.", 1], ["Under the kitchen table.", 0], ["The soup is hot.", 1]
  ];
  G["w-complete"] = function (g, d) {
    if (d >= 2) { var good = pick(COMPLETE.filter(function (x) { return x[1]; })), bads = shuffle(COMPLETE.filter(function (x) { return !x[1]; })).slice(0, 3).map(function (x) { return x[0]; });
      return mc(it("writing", "w-complete", g, d, { prompt: "Which one is a complete sentence?", explain: "A complete sentence has a subject (who or what) and a verb (what they do), and it makes sense alone. “" + good[0] + "” is complete." }), good[0], bads); }
    var s = pick(COMPLETE), o = it("writing", "w-complete", g, d, { prompt: "Is this a complete sentence or a fragment?", passage: s[0], explain: s[1] ? "It tells who and what they did, and it makes sense alone." : "It is missing a who or what-happened part, so it is a fragment." });
    o.type = "mc"; o.choices = ["Complete sentence", "Fragment"]; o.answer = s[1] ? "Complete sentence" : "Fragment"; return o;
  };

  var RUNON = [
    { r: "I love the beach it is my favorite place", f: ["I love the beach. It is my favorite place.", "I love the beach, and it is my favorite place."], w: ["I love the beach it is, my favorite place.", "I love. The beach it is my favorite place."] },
    { r: "The dog was hungry he ate all his food", f: ["The dog was hungry. He ate all his food.", "The dog was hungry, so he ate all his food."], w: ["The dog was hungry he, ate all his food.", "The dog. Was hungry he ate all his food."] },
    { r: "We went to the store we bought apples", f: ["We went to the store. We bought apples.", "We went to the store, and we bought apples."], w: ["We went to the store we, bought apples.", "We went. To the store we bought apples."] },
    { r: "It was cold outside I wore my jacket", f: ["It was cold outside. I wore my jacket.", "It was cold outside, so I wore my jacket."], w: ["It was cold, outside I wore my jacket.", "It was. Cold outside I wore my jacket."] },
    { r: "Mia likes to draw she draws every day", f: ["Mia likes to draw. She draws every day.", "Mia likes to draw, and she draws every day."], w: ["Mia likes to draw she draws, every day.", "Mia likes. To draw she draws every day."] }
  ];
  A.RUNON = RUNON;
  G["w-runon"] = function (g, d) {
    var r = pick(RUNON), o = it("writing", "w-runon", g, d, { passage: r.r + ".", explain: "A run-on squeezes two sentences together. Split them with a period, or join them with a comma and and, so or but." });
    if (d === 1) { o.prompt = "Is this a run-on sentence?"; o.passage = Math.random() < .5 ? r.r + "." : r.f[0]; o.type = "mc"; o.choices = ["Yes, it is a run-on", "No, it is correct"]; o.answer = o.passage === r.f[0] ? "No, it is correct" : "Yes, it is a run-on"; return o; }
    if (d === 3 && g >= 3) { o.prompt = "This is a run-on. Type it as two correct sentences, or join it with a comma and a joining word."; o.type = "type"; o.answer = r.f[0]; o.accept = r.f.concat(r.f.map(function (x) { return x.replace(", and ", ", so ").replace(", so ", ", and "); })); o.loose = true; return o; }
    o.prompt = "Which is the best way to fix this run-on?"; return mc(o, pick(r.f), r.w);
  };

  var COMBINE = [
    { a: "The cat is soft.", b: "The cat is fluffy.", best: "The cat is soft and fluffy.", alt: ["The cat is fluffy and soft."], w: ["The cat is soft the cat is fluffy.", "The cat is soft, fluffy, and cat."] },
    { a: "I like apples.", b: "I like bananas.", best: "I like apples and bananas.", alt: ["I like bananas and apples."], w: ["I like apples I like bananas.", "Apples I like and bananas."] },
    { a: "It was sunny.", b: "We went to the park.", best: "It was sunny, so we went to the park.", alt: ["We went to the park because it was sunny.", "Because it was sunny, we went to the park."], w: ["It was sunny we went to the park.", "It was sunny but we went to the park."] },
    { a: "Kai wanted to play.", b: "He had homework.", best: "Kai wanted to play, but he had homework.", alt: ["Kai wanted to play but he had homework."], w: ["Kai wanted to play so he had homework.", "Kai wanted to play he had homework."] },
    { a: "Mia ran fast.", b: "Mia won the race.", best: "Mia ran fast and won the race.", alt: ["Mia ran fast, so she won the race.", "Mia won the race because she ran fast."], w: ["Mia ran fast Mia won the race.", "Mia ran fast or won the race."] },
    { a: "The dog barked.", b: "The dog was scared.", best: "The dog barked because it was scared.", alt: ["The dog was scared, so it barked.", "The dog was scared and barked."], w: ["The dog barked so it was scared.", "The dog barked the dog was scared."] }
  ];
  A.COMBINE = COMBINE;
  G["w-combine"] = function (g, d) {
    var c = pick(COMBINE), o = it("writing", "w-combine", g, d, { passage: c.a + " " + c.b, explain: "Join ideas with words like and, but, so or because, and don't repeat words you don't need. Example: “" + c.best + "”" });
    if (d === 3 && g >= 3) { o.prompt = "Combine these into one sentence. Type it."; o.type = "type"; o.answer = c.best; o.accept = [c.best].concat(c.alt); o.loose = true; return o; }
    o.prompt = "Which sentence combines these two the best?"; return mc(o, c.best, c.w.concat([c.a.replace(".", "") + ", " + c.b.toLowerCase()]));
  };

  // "|" lists other orders that are also correct (like moving an adjective to the other noun)
  var ORDER = [
    "The cat slept on the soft blanket.|The soft cat slept on the blanket.", "My brother rides his bike to school.", "We ate pizza at the party.", "The bird built a nest in the tree.", "Mia found a shell on the beach.",
    "Grandma tells the best stories.", "The red kite flew over the hill.|The kite flew over the red hill.", "Kai kicked the ball into the goal.", "Our class planted a big garden.", "The baby giggled at the silly dog.|The silly baby giggled at the dog.",
    "Dad cooked eggs for breakfast.", "The turtle swam to the shore.", "Leilani drew a picture of her family.", "The students lined up for lunch.", "My sister plays the piano.",
    "The farmer fed the hungry pigs.|The hungry farmer fed the pigs.", "We watched the sunset from the porch.", "The puppy chewed my shoe.", "Noah wrote a letter to his grandpa.", "The team won the big game.|The big team won the game.",
    "Mom planted flowers in the yard.", "The frog jumped into the pond.", "I read a book about sharks.", "The wind blew the leaves away.|The wind blew away the leaves."
  ];
  A.ORDER = ORDER;
  G["w-order"] = function (g, d) {
    var alts = pick(ORDER).split("|"), s = alts[0], words = s.replace(/\.$/, "").split(" "), o = it("writing", "w-order", g, d, { prompt: "Put the words in order to make a sentence.", explain: "The sentence is: “" + s + "” It starts with a capital and tells who did what." });
    o.type = "order"; o.tiles = shuffle(words.concat(["."])); o.answer = words.concat(["."]).join(" "); o.accept = alts.map(function (x) { return x.replace(/\.$/, "").split(" ").concat(["."]).join(" "); }); return o;
  };

  // Paragraph sets: topic sentence, 3 details, one off-topic sentence, conclusion
  var PARAS = [
    { t: "Opinion", topic: "Dogs make the best pets.", det: ["They are loyal and love their families.", "Dogs can learn fun tricks.", "Walking a dog helps you get exercise."], off: "My aunt has a blue car.", end: "That is why I think every family should have a dog.", g: 2.5 },
    { t: "Informational", topic: "Sea turtles have amazing lives.", det: ["They can swim thousands of miles in the ocean.", "Mother turtles lay their eggs in the sand.", "Baby turtles crawl to the water at night."], off: "I like to eat grilled cheese.", end: "Sea turtles are truly special ocean animals.", g: 3 },
    { t: "Narrative", topic: "Last summer, my family went camping.", det: ["First, we set up our tent by the lake.", "Next, we roasted marshmallows over the fire.", "Finally, we fell asleep listening to the frogs."], off: "Math is my favorite subject.", end: "It was the best trip ever.", g: 2.5 },
    { t: "Informational", topic: "Plants need a few things to grow.", det: ["They need sunlight to make food.", "They need water from the soil.", "They need air, just like we do."], off: "My shoes are too small.", end: "With sun, water and air, plants can grow big and strong.", g: 3 },
    { t: "Opinion", topic: "Recess should be longer.", det: ["Kids need time to run and play.", "Playing outside helps us focus in class.", "Recess is a time to make friends."], off: "Pencils are made of wood.", end: "For these reasons, schools should give students more recess.", g: 3.5 },
    { t: "Informational", topic: "Volcanoes are powerful.", det: ["Hot melted rock called lava can flow out of them.", "Some volcanoes shoot ash high into the sky.", "The Hawaiian Islands were made by volcanoes."], off: "My cousin plays the violin.", end: "Volcanoes show how strong the Earth can be.", g: 4 },
    { t: "Narrative", topic: "I will never forget my first time surfing.", det: ["At first, I kept falling off the board.", "Then my coach showed me how to stand up fast.", "At last, I rode a small wave all the way to the shore."], off: "Broccoli is a green vegetable.", end: "Now surfing is my favorite thing to do.", g: 4 },
    { t: "Persuasive", topic: "Our school should start a recycling club.", det: ["Recycling keeps plastic out of the ocean.", "A club would teach students to care for the Earth.", "We could even raise money by collecting cans."], off: "The library has new chairs.", end: "Please join me in starting a recycling club this year.", g: 4.5 },
    { t: "Informational", topic: "Honeybees work together as a team.", det: ["Worker bees collect nectar from flowers.", "Some bees guard the hive from danger.", "The queen bee lays all the eggs."], off: "Ice cream melts in the sun.", end: "Every bee has an important job in the hive.", g: 4.5 },
    { t: "Opinion", topic: "Reading before bed is a great habit.", det: ["It helps your body calm down for sleep.", "You learn new words every night.", "Stories let you imagine new places."], off: "Soccer games are on Saturday.", end: "Try reading before bed, and you will see how great it is.", g: 5 },
    { t: "Persuasive", topic: "Every town needs more trees.", det: ["Trees give shade on hot days.", "They clean the air we breathe.", "Birds and squirrels make homes in them."], off: "My favorite color is purple.", end: "Let's plant more trees so our towns stay cool and healthy.", g: 5 }
  ];
  A.PARAS = PARAS;
  G["w-topic"] = function (g, d) {
    var p = byGrade(PARAS, g, d), others = shuffle(PARAS.filter(function (x) { return x !== p; })).slice(0, 2).map(function (x) { return x.topic; });
    var o = it("writing", "w-topic", g, d, { prompt: "These are the details of a paragraph. Which is the best topic sentence?", passage: p.det.join(" "), explain: "A topic sentence tells the main idea of the whole paragraph. All the details are about this: “" + p.topic + "”" });
    return mc(o, p.topic, others.concat([p.det[0]]));
  };
  G["w-detail"] = function (g, d) {
    var p = byGrade(PARAS, g, d), o = it("writing", "w-detail", g, d, { explain: "Every sentence in a paragraph should be about the main idea. “" + p.off + "” is not about it." });
    o.prompt = "Which sentence does NOT belong in this paragraph?"; o.passage = p.topic;
    return mc(o, p.off, p.det.slice());
  };
  G["w-conclude"] = function (g, d) {
    var p = byGrade(PARAS, g, d), o = it("writing", "w-conclude", g, d, { prompt: "Which is the best ending (concluding) sentence for this paragraph?", passage: p.topic + " " + p.det.join(" "), explain: "A concluding sentence wraps up the paragraph and repeats the main idea in a new way." });
    return mc(o, p.end, [p.det[0], p.off, shuffle(PARAS.filter(function (x) { return x !== p; }))[0].end]);
  };
  G["w-sequence"] = function (g, d) {
    var p = byGrade(PARAS.filter(function (x) { return x.t === "Narrative"; }), g, d), o = it("writing", "w-sequence", g, d, { prompt: "Put the sentences in order.", explain: "Look for order words like First, Next, Then and Finally." });
    o.type = "order"; o.sentences = true; var parts = [p.topic].concat(p.det); o.tiles = shuffle(parts); o.answer = parts.join(" "); o.accept = [o.answer]; return o;
  };
  var TRANS = [
    { s: "I wanted to go outside. ___, it was raining.", a: "However", w: ["For example", "First", "Also"], why: "“However” shows something different than you expect.", g: 4 },
    { s: "First, crack the eggs. ___, stir in the milk.", a: "Next", w: ["However", "Finally", "Because"], why: "“Next” tells the step that comes after.", g: 2.5 },
    { s: "Mix everything together. ___, bake it for 20 minutes.", a: "Finally", w: ["First", "For example", "However"], why: "“Finally” tells the last step.", g: 2.5 },
    { s: "Some animals sleep all winter. ___, bears hibernate in caves.", a: "For example", w: ["Finally", "However", "First"], why: "“For example” gives an example of the idea.", g: 4 },
    { s: "Kai practiced every day. ___, he won the spelling bee.", a: "As a result", w: ["For example", "However", "First"], why: "“As a result” tells what happened because of something.", g: 4.5 },
    { s: "Dogs are loyal. They are ___ fun to play with.", a: "also", w: ["but", "first", "however"], why: "“Also” adds another reason.", g: 3 },
    { s: "Cats like to nap. ___, dogs like to play fetch.", a: "On the other hand", w: ["As a result", "First", "For example"], why: "“On the other hand” compares two different things.", g: 5 },
    { s: "Both frogs ___ toads can live near water.", a: "and", w: ["but", "or", "so"], why: "“Both ... and” shows how two things are the same.", g: 3.5 }
  ];
  G["w-transition"] = function (g, d) { var t = byGrade(TRANS, g, d), o = it("writing", "w-transition", g, d, { prompt: "Choose the best transition word.", passage: t.s, explain: t.why }); return mc(o, t.a, t.w); };
  var CAUSE = [
    { c: "Because it snowed all night,", e: "school was closed.", w: ["the sun was hot.", "we went swimming."] }, { c: "Since Mia forgot her umbrella,", e: "she got wet in the rain.", w: ["she stayed dry.", "it was sunny."] },
    { c: "The plant didn't get any water, so", e: "it wilted.", w: ["it grew taller.", "it had more flowers."] }, { c: "Kai stayed up very late, so", e: "he was tired the next morning.", w: ["he woke up early with lots of energy.", "the moon was full."] },
    { c: "The ice cream sat in the sun, so", e: "it melted.", w: ["it froze.", "it got colder."] }
  ];
  G["w-cause"] = function (g, d) { var c = pick(CAUSE), o = it("writing", "w-cause", g, d, { prompt: "Choose the effect that makes sense.", passage: c.c + " ___", explain: "A cause makes something happen. The effect is what happens: “" + c.e + "”" }); return mc(o, c.e, c.w); };
  G["w-style"] = function (g, d) {
    var s = pick([
      ["I think every kid should learn to swim. It keeps you safe, and it is fun!", "Opinion"], ["Octopuses have three hearts and blue blood. They can change color to hide.", "Informational"],
      ["Once upon a time, a little crab lost its shell. It searched the whole beach for a new home.", "Narrative"], ["You should vote for me for class president because I will make recess longer and lunch tastier!", "Persuasive"],
      ["The moon orbits the Earth about once every 27 days.", "Informational"], ["Yesterday I tripped over my dog and landed right in the cake! Everyone laughed.", "Narrative"]
    ]);
    var o = it("writing", "w-style", g, d, { prompt: "What kind of writing is this?", passage: s[0], explain: { Opinion: "It tells what the writer thinks and why.", Informational: "It teaches facts about a topic.", Narrative: "It tells a story with events.", Persuasive: "It tries to get the reader to do or believe something." }[s[1]] });
    o.type = "mc"; o.choices = ["Opinion", "Informational", "Narrative", "Persuasive"]; o.answer = s[1]; return o;
  };

  /* =================== VOCABULARY =================== */
  // word, meaning, synonym, antonym, grade
  var WORDS = [
    ["big", "large in size", "huge", "tiny", 2], ["happy", "feeling good", "glad", "sad", 2], ["fast", "moving quickly", "quick", "slow", 2], ["begin", "to start", "start", "finish", 2], ["shout", "to call out loudly", "yell", "whisper", 2.5],
    ["brave", "not afraid", "bold", "scared", 2.5], ["giggle", "a silly little laugh", "chuckle", "frown", 2.5], ["enormous", "very, very big", "gigantic", "small", 3], ["ancient", "very old", "old", "modern", 3.5], ["furious", "very angry", "angry", "calm", 3],
    ["gather", "to bring together", "collect", "scatter", 3], ["timid", "shy and easily scared", "shy", "bold", 3.5], ["damp", "a little wet", "moist", "dry", 3], ["rapid", "very fast", "swift", "sluggish", 4], ["generous", "happy to share", "giving", "selfish", 3.5],
    ["fragile", "easy to break", "delicate", "sturdy", 4], ["exhausted", "very tired", "worn out", "energetic", 4], ["vanish", "to disappear", "disappear", "appear", 4], ["courteous", "polite and kind", "polite", "rude", 4.5], ["abundant", "more than enough", "plentiful", "scarce", 5],
    ["reluctant", "not wanting to do something", "unwilling", "eager", 5], ["conceal", "to hide", "hide", "reveal", 5], ["ordinary", "normal, not special", "usual", "unusual", 3], ["accurate", "correct and exact", "exact", "wrong", 4.5], ["cautious", "careful to avoid danger", "careful", "reckless", 5]
  ].map(function (x) { return { w: x[0], m: x[1], s: x[2], a: x[3], g: x[4] }; });
  // words in the same family never show up as wrong choices for each other (no two right answers)
  var FAM = { big: "size", enormous: "size", fast: "speed", rapid: "speed", brave: "courage", timid: "courage", cautious: "courage", happy: "mood", giggle: "mood", furious: "mood", ordinary: "usual", accurate: "usual", abundant: "amount", generous: "amount", vanish: "hide", conceal: "hide", exhausted: "energy", reluctant: "energy" };
  WORDS.forEach(function (x) { x.f = FAM[x.w] || x.w; });
  A.WORDS = WORDS;
  function others(field, not) { return shuffle(WORDS.filter(function (x) { return x !== not && x.f !== not.f; })).map(function (x) { return x[field]; }); }
  G["v-syn"] = function (g, d) { var w = byGrade(WORDS, g, d), o = it("vocabulary", "v-syn", g, d, { prompt: "Which word means almost the SAME as “" + w.w + "”?", explain: "“" + w.w + "” means " + w.m + ". “" + w.s + "” means almost the same thing." }); return mc(o, w.s, [w.a].concat(others("s", w))); };
  G["v-ant"] = function (g, d) { var w = byGrade(WORDS, g, d), o = it("vocabulary", "v-ant", g, d, { prompt: "Which word means the OPPOSITE of “" + w.w + "”?", explain: "“" + w.w + "” means " + w.m + ". The opposite is “" + w.a + "”." }); return mc(o, w.a, [w.s].concat(others("s", w))); };
  G["v-def"] = function (g, d) { var w = byGrade(WORDS, g, d), o = it("vocabulary", "v-def", g, d, { prompt: "What does “" + w.w + "” mean?", explain: "“" + w.w + "” means " + w.m + "." }); return mc(o, w.m, others("m", w)); };
  var CONTEXT = [
    { s: "The kitten was so timid that it hid under the bed whenever someone came in.", w: "timid", a: "shy and easily scared", x: ["very hungry", "loud and wild", "fluffy"], g: 3 },
    { s: "After running the whole race, Kai was exhausted and fell asleep in the car.", w: "exhausted", a: "very tired", x: ["very excited", "a little hungry", "lost"], g: 3.5 },
    { s: "The glass vase is fragile, so please carry it carefully.", w: "fragile", a: "easy to break", x: ["very heavy", "brand new", "very pretty"], g: 4 },
    { s: "There was an abundant supply of apples, so everyone got three.", w: "abundant", a: "more than enough", x: ["not enough", "very sour", "very old"], g: 5 },
    { s: "The magician waved his wand and the coin seemed to vanish.", w: "vanish", a: "disappear", x: ["grow bigger", "turn gold", "fall down"], g: 3.5 },
    { s: "Mia was reluctant to jump into the cold pool, so she just dipped her toes.", w: "reluctant", a: "not wanting to do something", x: ["very excited", "a great swimmer", "too tall"], g: 5 },
    { s: "The streets were soggy after the storm, and puddles were everywhere.", w: "soggy", a: "very wet", x: ["very dry", "very loud", "very crowded"], g: 3 },
    { s: "Grandpa is so generous that he shares his garden vegetables with the whole street.", w: "generous", a: "happy to share", x: ["grumpy", "very busy", "forgetful"], g: 3.5 },
    { s: "The hikers had to be cautious on the icy trail so they would not slip.", w: "cautious", a: "careful", x: ["fast", "noisy", "lost"], g: 4.5 },
    { s: "The puppy was so curious that it sniffed every box in the garage.", w: "curious", a: "wanting to know or explore", x: ["sleepy", "scared", "angry"], g: 2.5 }
  ];
  G["v-context"] = function (g, d) { var c = byGrade(CONTEXT, g, d), o = it("vocabulary", "v-context", g, d, { prompt: "Use the clues in the sentence. What does “" + c.w + "” mean?", passage: c.s, explain: "The other words in the sentence give clues. Here “" + c.w + "” means " + c.a + "." }); return mc(o, c.a, c.x); };
  var MULTI = [
    { s: "Please put the bat back in the shed after the game.", w: "bat", a: "a stick used to hit a ball", x: ["a flying animal", "to blink your eyes", "a small bug"] },
    { s: "A bat flew out of the cave at night.", w: "bat", a: "a flying animal", x: ["a stick used to hit a ball", "a hat", "a kind of bird nest"] },
    { s: "The boat floated near the bank of the river.", w: "bank", a: "the land along the side of a river", x: ["a place to keep money", "a pile of snow", "a bridge"] },
    { s: "Mom put her paycheck in the bank.", w: "bank", a: "a place to keep money", x: ["the side of a river", "a big box", "a store"] },
    { s: "I can't wait to wear my new ring.", w: "ring", a: "jewelry worn on a finger", x: ["the sound a bell makes", "a circus stage", "a phone call"] },
    { s: "Did you hear the doorbell ring?", w: "ring", a: "to make a bell sound", x: ["jewelry on a finger", "a circle shape", "a boxing area"] },
    { s: "Kai slipped and hurt his left foot.", w: "left", a: "the side opposite of right", x: ["went away", "what is still there", "a kind of shoe"] },
    { s: "Mia left the party early.", w: "left", a: "went away", x: ["the side opposite of right", "what is still there", "was late"] }
  ];
  G["v-multi"] = function (g, d) { var m = pick(MULTI), o = it("vocabulary", "v-multi", g, d, { prompt: "What does “" + m.w + "” mean in this sentence?", passage: m.s, explain: "Some words have more than one meaning. The sentence tells which one: " + m.a + "." }); return mc(o, m.a, m.x); };
  // prefix meanings; wrong choices come from prefixes with a different meaning
  var PREF = [
    { p: "un", k: "not", f: function (w) { return "not " + w; }, w: ["happy", "kind", "safe", "fair", "tidy"], g: 2.5 },
    { p: "re", k: "again", f: function (w) { return w + " again"; }, w: ["read", "build", "fill", "write", "paint"], g: 2.5 },
    { p: "pre", k: "before", f: function (w) { return w + " before"; }, w: ["heat", "pay", "cook", "wash"], g: 3.5 },
    { p: "dis", k: "not", f: function (w) { return "not " + w; }, w: ["agree", "like", "obey", "trust"], g: 3.5 },
    { p: "mis", k: "wrongly", f: function (w) { return w + " wrongly"; }, w: ["spell", "read", "place", "count"], g: 4 }
  ];
  G["v-prefix"] = function (g, d) {
    var p = byGrade(PREF, g, d), w = pick(p.w), word = p.p + w, ans = p.f(w), o = it("vocabulary", "v-prefix", g, d, { prompt: "The prefix “" + p.p + "-” means “" + p.k + "”. What does “" + word + "” mean?", explain: p.p + "- + " + w + " = " + word + ", which means " + ans + "." });
    var wrong = []; PREF.forEach(function (x) { if (x.k !== p.k) { var t = x.f(w); if (wrong.indexOf(t) < 0) wrong.push(t); } });
    return mc(o, ans, shuffle(wrong));
  };
  var SUFF = [
    { s: "ful", m: "full of", w: [["help", "helpful", "full of help"], ["joy", "joyful", "full of joy"], ["care", "careful", "full of care"]], g: 2.5 },
    { s: "less", m: "without", w: [["fear", "fearless", "without fear"], ["care", "careless", "without care"], ["home", "homeless", "without a home"]], g: 3 },
    { s: "er", m: "a person who", w: [["teach", "teacher", "a person who teaches"], ["paint", "painter", "a person who paints"], ["farm", "farmer", "a person who farms"]], g: 2.5 },
    { s: "able", m: "can be", w: [["wash", "washable", "can be washed"], ["break", "breakable", "can be broken"], ["read", "readable", "can be read"]], g: 4 },
    { s: "ly", m: "in a way that is", w: [["quick", "quickly", "in a quick way"], ["sad", "sadly", "in a sad way"], ["soft", "softly", "in a soft way"]], g: 3 },
    { s: "ness", m: "the state of being", w: [["kind", "kindness", "being kind"], ["dark", "darkness", "being dark"], ["happy", "happiness", "being happy"]], g: 4.5 }
  ];
  G["v-suffix"] = function (g, d) {
    var s = byGrade(SUFF, g, d), w = pick(s.w), o = it("vocabulary", "v-suffix", g, d, { prompt: "The suffix “-" + s.s + "” means “" + s.m + "”. What does “" + w[1] + "” mean?", explain: w[0] + " + -" + s.s + " = " + w[1] + ": " + w[2] + "." });
    return mc(o, w[2], ["without " + w[0], "full of " + w[0], "the opposite of " + w[0], "more " + w[0]].filter(function (x) { return x !== w[2]; }));
  };
  var ROOTS = [["tele", "far", "telescope", "a tool to see things far away"], ["graph", "write", "autograph", "a person's own written name"], ["port", "carry", "portable", "able to be carried"], ["spect", "look", "inspect", "to look at closely"],
    ["bio", "life", "biology", "the study of living things"], ["geo", "earth", "geography", "the study of the Earth's places"], ["phon", "sound", "microphone", "a tool that makes sound louder"], ["aqua", "water", "aquarium", "a tank of water for fish"]];
  G["v-root"] = function (g, d) {
    var r = pick(ROOTS), o = it("vocabulary", "v-root", g, d, { prompt: "The root “" + r[0] + "” means “" + r[1] + "”. What does “" + r[2] + "” most likely mean?", explain: "“" + r[0] + "” means " + r[1] + ", so " + r[2] + " means " + r[3] + "." });
    return mc(o, r[3], shuffle(ROOTS.filter(function (x) { return x !== r; })).map(function (x) { return x[3]; }));
  };

  /* =================== READING =================== */
  var PASSAGES = [
    { id: "p1", g: 2, kind: "Fiction", title: "Pip's Big Jump", text: "Pip was a small frog who lived by a pond. All the other frogs could jump onto the big rock, but Pip always fell short. Every morning, Pip practiced. He jumped and jumped until his legs were sore. One day, a hungry heron flew over the pond. The frogs leaped onto the big rock to hide in a crack. Pip jumped as hard as he could, and this time he made it! His friends cheered.",
      q: [["r-main", "What is the story mostly about?", "A frog who practices until he can make a big jump", ["A heron who catches fish", "Frogs who swim in a pond", "A rock in the middle of a pond"]], ["r-detail", "Where did Pip live?", "By a pond", ["In a tree", "On a farm", "In a cave"]], ["r-infer", "Why did the frogs jump onto the rock?", "To get away from the heron", ["To find food", "To take a nap", "To play a game"]], ["r-character", "Which word best describes Pip?", "Hard-working", ["Lazy", "Mean", "Bored"]]] },
    { id: "p2", g: 2.5, kind: "Science", title: "Why Leaves Change Color", text: "In many places, leaves turn red, orange and yellow in the fall. Leaves are green in summer because of something called chlorophyll. Chlorophyll helps the tree make food from sunlight. When the days get shorter and colder, trees stop making chlorophyll. The green fades away, and the other colors that were hiding in the leaf can finally be seen.",
      q: [["r-main", "What is this passage mostly about?", "Why leaves change color in the fall", ["How to rake leaves", "Why trees need water", "How to grow a tree"]], ["r-detail", "What makes leaves green?", "Chlorophyll", ["Water", "Dirt", "Rain"]], ["r-cause", "What causes trees to stop making chlorophyll?", "Shorter, colder days", ["Too much rain", "Hungry animals", "Strong wind"]], ["r-purpose", "Why did the author write this?", "To explain something about nature", ["To tell a funny story", "To get you to buy a tree", "To share an opinion about fall"]]] },
    { id: "p3", g: 3, kind: "History", title: "The First Hawaiian Voyagers", text: "Long ago, Polynesian sailors crossed thousands of miles of open ocean in large canoes. They had no maps or compasses. Instead, they watched the stars, the waves and the birds to find their way. Around 1,500 years ago, they reached the Hawaiian Islands. They brought plants like taro and sweet potato, and animals like pigs and chickens, so they could start new lives there.",
      q: [["r-main", "What is the main idea?", "Polynesian sailors used nature to find and settle Hawaii", ["Canoes are hard to build", "Taro is a tasty plant", "Birds fly over the ocean"]], ["r-detail", "What did the sailors use to find their way?", "The stars, the waves and the birds", ["Maps and compasses", "Radios", "Lighthouses"]], ["r-infer", "Why did they bring plants and animals?", "So they would have food in their new home", ["To sell them", "Because they were pets", "To trade with sailors"]], ["r-fact", "Which sentence is a FACT from the passage?", "They reached the Hawaiian Islands about 1,500 years ago.", ["Canoes are the most beautiful boats.", "Sailing is more fun than flying.", "Sweet potatoes taste better than taro."]]] },
    { id: "p4", g: 3, kind: "Fiction", title: "The Lost Library Book", text: "Ellie searched under her bed, in her closet and behind the couch. Her library book was due tomorrow, and it was nowhere! She felt her face get hot. Then her little brother Max walked in holding the book. \"I wanted to look at the pictures,\" he said quietly. Ellie took a deep breath. \"Next time, just ask me,\" she said, and she read the book to him before bed.",
      q: [["r-sequence", "What happened FIRST?", "Ellie searched for her book", ["Max walked in with the book", "Ellie read to Max", "Ellie took a deep breath"]], ["r-infer", "How did Ellie feel when she couldn't find the book?", "Worried", ["Sleepy", "Proud", "Silly"]], ["r-character", "What does Ellie's choice at the end show about her?", "She is kind and patient", ["She is very angry", "She does not like reading", "She is afraid of Max"]], ["r-main", "Which is the best summary?", "Ellie lost her library book, found that her brother had it, and kindly read it to him.", ["Ellie went to the library.", "Max likes pictures.", "Ellie cleaned her room."]]] },
    { id: "p5", g: 3.5, kind: "Geography", title: "The Amazing Amazon", text: "The Amazon rainforest is in South America. It is the largest rainforest in the world. It covers parts of nine countries! The Amazon River winds through it and carries more water than any other river. Millions of kinds of insects, plants and animals live there, including jaguars, sloths and colorful parrots. Many of the world's medicines come from rainforest plants.",
      q: [["r-detail", "Where is the Amazon rainforest?", "South America", ["Africa", "Europe", "Australia"]], ["r-main", "What is the main idea?", "The Amazon is a huge rainforest full of life", ["Sloths are slow animals", "Rivers carry water", "Medicine comes from stores"]], ["r-infer", "Why might people want to protect the Amazon?", "It has many living things and plants used for medicine", ["It is too hot to visit", "It is very small", "It has no animals"]], ["r-purpose", "What is the author's purpose?", "To inform readers about the Amazon", ["To entertain with a made-up story", "To persuade you to move there", "To teach how to draw a parrot"]]] },
    { id: "p6", g: 4, kind: "Journalism", title: "Students Clean Up Ala Moana Beach", text: "HONOLULU — On Saturday, 45 students from a local school picked up trash at Ala Moana Beach. In just two hours, they collected over 60 pounds of litter, mostly plastic bottles and straws. \"We want the ocean to be safe for turtles and fish,\" said fourth grader Leilani. The students plan to hold another cleanup next month and hope more families will join them.",
      q: [["r-main", "What is this news article mostly about?", "Students cleaning up trash at a beach", ["How turtles swim", "A school field trip to a museum", "Why plastic is cheap"]], ["r-detail", "How much litter did the students collect?", "Over 60 pounds", ["45 pounds", "Two pounds", "100 bottles"]], ["r-fact", "Which is an OPINION?", "Beach cleanups are the best way to spend a Saturday.", ["45 students picked up trash.", "The cleanup lasted two hours.", "Most of the trash was plastic."]], ["r-evidence", "Which detail shows WHY the students did the cleanup?", "\"We want the ocean to be safe for turtles and fish.\"", ["On Saturday, 45 students picked up trash.", "They plan another cleanup next month.", "It took two hours."]]] },
    { id: "p7", g: 4, kind: "Fiction", title: "The Robot Who Couldn't Dance", text: "Bolt was a helper robot at the Starlight Café. He could carry ten plates at once and never spilled a drop. But every Friday night, when the music played, the customers danced and Bolt just stood still. His joints clanked and his feet wouldn't follow the beat. One night a little girl took his metal hand. \"Just move how you feel,\" she said. Bolt wobbled, then spun, then beeped happily. It wasn't perfect, but it was his own dance.",
      q: [["r-theme", "What lesson does the story teach?", "You don't have to be perfect to have fun", ["Robots are better than people", "Always carry ten plates", "Never dance at a café"]], ["r-character", "How does Bolt change from the beginning to the end?", "He goes from standing still to dancing his own way", ["He goes from happy to sad", "He learns to carry plates", "He becomes a person"]], ["r-infer", "Why did Bolt stand still when music played?", "He didn't think he could dance well", ["He was broken", "He didn't hear the music", "He was asleep"]], ["r-detail", "Where did Bolt work?", "The Starlight Café", ["A factory", "A school", "A dance studio"]]] },
    { id: "p8", g: 4.5, kind: "Science", title: "How Volcanoes Build Islands", text: "Deep under the Pacific Ocean, melted rock called magma pushes up through cracks in the Earth's crust. When it erupts, it is called lava. Lava cools and hardens into rock. Over thousands of years, layer after layer piles up. Eventually, the rock rises above the ocean's surface and forms an island. The Hawaiian Islands formed this way, and the Big Island is still growing today because Kīlauea keeps erupting.",
      q: [["r-sequence", "Which happens LAST?", "The rock rises above the ocean and forms an island", ["Magma pushes up through cracks", "Lava erupts", "Lava cools into rock"]], ["r-cause", "Why is the Big Island still growing?", "Kīlauea keeps erupting and adding new rock", ["The ocean is shrinking", "People are building on it", "It is raining more"]], ["r-detail", "What is magma called after it erupts?", "Lava", ["Crust", "Ash", "Steam"]], ["r-main", "Which is the best summary?", "Layers of cooled lava pile up over time until they rise above the sea and form islands like Hawaii.", ["Volcanoes are dangerous.", "The Pacific Ocean is deep.", "Kīlauea is a volcano."]]] },
    { id: "p9", g: 5, kind: "History", title: "Sending Messages Before Phones", text: "Before telephones and the internet, sending a message across the country could take weeks. In 1860, the Pony Express promised to deliver mail from Missouri to California in just ten days. Riders galloped about 75 miles each, then handed the mail to a fresh rider. Only 18 months later, the telegraph line was finished. It could send a message in minutes, and the Pony Express shut down almost overnight.",
      q: [["r-cause", "Why did the Pony Express shut down?", "The telegraph could send messages much faster", ["The horses got tired", "People stopped writing letters", "California closed its post offices"]], ["r-infer", "What can you infer about the Pony Express riders?", "They had to be brave and strong to ride so far so fast", ["They rode slowly to enjoy the view", "They only rode in good weather", "They delivered packages, not mail"]], ["r-compare", "How was the telegraph different from the Pony Express?", "It sent messages in minutes instead of days", ["It used horses", "It was slower", "It only worked in Missouri"]], ["r-purpose", "What is the author's main purpose?", "To explain how sending messages changed over time", ["To persuade readers to ride horses", "To tell a made-up adventure", "To describe how to build a telegraph"]]] },
    { id: "p10", g: 5, kind: "Fiction", title: "The Garden Contest", text: "Kai and his neighbor Mr. Lopes had entered the town garden contest every year, and every year Mr. Lopes won. This year Kai worked harder than ever, but a week before the contest, a storm flattened Mr. Lopes's tomato plants. Kai looked at his own perfect tomatoes, then grabbed his shovel and walked next door. Together they replanted and staked every vine. On contest day, Kai came in second, but Mr. Lopes gave him a jar of his famous tomato sauce and said, \"You're the real winner.\"",
      q: [["r-theme", "What is the theme of the story?", "Helping others matters more than winning", ["Storms are dangerous", "Tomatoes need water", "Always win at any cost"]], ["r-character", "What does Kai's choice show about him?", "He is generous and a good neighbor", ["He wants to win no matter what", "He doesn't like gardening", "He is afraid of storms"]], ["r-evidence", "Which detail best supports that Mr. Lopes was thankful?", "He gave Kai a jar of tomato sauce and called him the real winner.", ["The storm flattened his plants.", "He won every year.", "Kai came in second."]], ["r-infer", "Why did Kai look at his own tomatoes before going next door?", "He was deciding whether to help, even if it hurt his chances", ["He was counting them to sell", "He thought they needed water", "He wanted to pick them"]]] }
  ];
  A.PASSAGES = PASSAGES;
  var RSK = {}; PASSAGES.forEach(function (p) { p.q.forEach(function (q, i) { (RSK[q[0]] = RSK[q[0]] || []).push([p, i]); }); });
  A.readingSkills = Object.keys(RSK);
  function readItem(skill, g, d) {
    var list = RSK[skill] || [], want = g + (d - 2) * 0.5;
    var near = list.filter(function (x) { return Math.abs(x[0].g - want) <= 1; }); var e = pick(near.length ? near : list);
    var p = e[0], q = p.q[e[1]], o = it("reading", skill, g, d, { prompt: q[1], passageTitle: p.title + " (" + p.kind + ")", passage: p.text, passageId: p.id, explain: "Look back at the passage. The best answer is: “" + q[2] + "”" });
    o.grade = Math.round(p.g); return mc(o, q[2], q[3]);
  }
  Object.keys(RSK).forEach(function (sk) { G[sk] = function (g, d) { return readItem(sk, g, d); }; });
})();
