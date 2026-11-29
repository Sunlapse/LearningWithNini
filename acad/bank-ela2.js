/* Learn With Nini – Academics: grade-leveled language questions (grades 2–5), added Nov 2026.
   Replaces the generators for skills whose questions used to be the same at every grade.
   Every list entry carries g = the grade its content belongs to (Common Core), so a question is
   labeled with the grade of what it really asks, not the grade that was requested. All content is original. */
(function () {
  var A = window.LWNAcadBank, G = A.gens, H = A.ela, pick = H.pick, shuffle = H.shuffle, it = H.it, mc = H.mc, byGrade = H.byGrade;
  function q(subject, skill, g, d, list, prompt) {   // the common case: one multiple-choice item from a graded list
    var x = byGrade(list, g, d), o = it(subject, skill, g, d, { prompt: x.p || prompt, passage: x.s, explain: x.why });
    return mc(o, x.a, x.w);
  }
  function tag(list, g) { return list.map(function (x) { if (x.g == null) x.g = g; return x; }); }

  /* ---------- Nouns: common/proper (2), collective (2), abstract (3) — L.1.1b, L.2.1a, L.3.1c ---------- */
  var oldNoun = G["g-noun"];
  var COLLECT = [["fish", "school", ["herd", "pack", "litter"]], ["cows", "herd", ["school", "litter", "bunch"]], ["wolves", "pack", ["school", "bunch", "litter"]], ["sheep", "flock", ["school", "pack", "bunch"]],
    ["puppies", "litter", ["school", "herd", "bunch"]], ["grapes", "bunch", ["herd", "pack", "school"]], ["bees", "swarm", ["herd", "litter", "school"]]];
  var PROPER = [["Honolulu", ["city", "beach", "town"]], ["Saturday", ["day", "week", "morning"]], ["July", ["month", "summer", "holiday"]], ["Grandma Lee", ["teacher", "friend", "cousin"]], ["Pacific Ocean", ["ocean", "island", "river"]], ["Lincoln Elementary", ["school", "classroom", "library"]]];
  var ABSTRACT = ["courage", "friendship", "honesty", "freedom", "kindness", "fear", "joy", "patience"], CONCRETE = ["table", "river", "kitten", "pencil", "mountain", "sandwich", "bicycle", "window", "pillow", "shell"];
  G["g-noun"] = function (g, d) {
    var r = Math.random();
    if (g <= 2 && d === 1) { var o0 = oldNoun(g, d); o0.grade = 2; o0.diff = 1; return o0; }
    if (g <= 2 || (g === 3 && d === 1 && r < .5)) {
      if (r < .5) { var c = pick(COLLECT), o = it("grammar", "g-noun", 2, 2, { prompt: "Choose the collective noun (a word for a group).", passage: "We saw a ___ of " + c[0] + ".", explain: "A group of " + c[0] + " is called a " + c[1] + "." }); return mc(o, c[1], c[2]); }
      var p = pick(PROPER), o2 = it("grammar", "g-noun", 2, 3, { prompt: "Which noun is a proper noun (the name of a special person, place or thing)?", explain: "“" + p[0] + "” names one special person, place or thing, so it starts with a capital letter." }); return mc(o2, p[0], p[1]);
    }
    var a = pick(ABSTRACT), o3 = it("grammar", "g-noun", 3, d >= 2 ? 2 : 1, { prompt: "Which word is an abstract noun (an idea or feeling you can't touch)?", explain: "You can't see or touch " + a + ". It is an idea or feeling, so it is an abstract noun." });
    return mc(o3, a, shuffle(CONCRETE).slice(0, 3));
  };

  /* ---------- Verbs: action verbs (2), less obvious verbs (3), modal verbs (4) — L.3.1a, L.4.1c ---------- */
  var oldVerb = G["g-verb"];
  var VERB3 = [["The soup smells delicious.", "smells", ["soup", "delicious"]], ["Kai seems tired today.", "seems", ["Kai", "tired", "today"]], ["My sister became a nurse.", "became", ["sister", "nurse"]],
    ["The leaves turn red in the fall.", "turn", ["leaves", "red", "fall"]], ["Our team is ready.", "is", ["team", "ready", "Our"]], ["The baby sleeps quietly.", "sleeps", ["baby", "quietly"]], ["The kittens were hungry.", "were", ["kittens", "hungry"]]];
  var MODAL = tag([
    { s: "You ___ wear a helmet when you ride a bike. It is the law.", a: "must", w: ["might", "could", "may"], why: "“Must” shows something you have to do." },
    { s: "Take a jacket. It ___ get cold later, but nobody knows for sure.", a: "might", w: ["must", "can't", "had"], why: "“Might” shows something that could happen but is not certain." },
    { s: "___ I borrow your pencil, please?", a: "May", w: ["Must", "Will", "Would"], why: "“May” is the polite way to ask permission." },
    { s: "Fish ___ breathe underwater, but people cannot.", a: "can", w: ["may", "shall", "would"], why: "“Can” shows something someone is able to do." },
    { s: "I ___ finish my homework before I play. That is Mom's rule.", a: "must", w: ["might", "may", "could"], why: "“Must” shows a rule you have to follow." },
    { s: "We ___ go to the beach tomorrow if it is sunny. We have not decided yet.", a: "might", w: ["must", "can't", "had"], why: "“Might” shows a maybe." }
  ], 4);
  G["g-verb"] = function (g, d) {
    if (g <= 2) { var o0 = oldVerb(g, d); o0.grade = 2; return o0; }
    if (g === 3) { var v = pick(VERB3), o = it("grammar", "g-verb", 3, d, { prompt: "Which word is the verb?", passage: v[0], explain: "“" + v[1] + "” is the verb. Not every verb is an action. Words like is, seems and smells are verbs too." }); return mc(o, v[1], v[2]); }
    return q("grammar", "g-verb", g, d, MODAL, "Choose the helping verb that fits best.");
  };

  /* ---------- Adjectives: find them (2), comparing (3), adjective order (4) — L.3.1g, L.4.1d ---------- */
  var oldAdj = G["g-adj"];
  // adjective, its -er form, its -est form, nouns it fits
  var COMP = [["tall", "taller", "tallest", ["tree", "tower"]], ["fast", "faster", "fastest", ["boat", "car"]], ["small", "smaller", "smallest", ["shell", "puppy"]], ["big", "bigger", "biggest", ["pumpkin", "wave"]],
    ["funny", "funnier", "funniest", ["joke", "story"]], ["beautiful", "more beautiful", "most beautiful", ["painting", "song"]], ["colorful", "more colorful", "most colorful", ["kite", "painting"]],
    ["exciting", "more exciting", "most exciting", ["movie", "game"]], ["good", "better", "best", ["drawing", "idea"]], ["bad", "worse", "worst", ["joke", "idea"]]];
  var ADJORDER = [["a big red ball", "a red big ball"], ["a cute little puppy", "a little cute puppy"], ["an old wooden box", "a wooden old box"], ["two small brown birds", "two brown small birds"],
    ["a round blue plate", "a blue round plate"], ["a tiny green frog", "a green tiny frog"], ["three large wooden tables", "three wooden large tables"], ["a big old house", "an old big house"], ["a lovely little garden", "a little lovely garden"]];
  G["g-adj"] = function (g, d) {
    if (g <= 2) { var o0 = oldAdj(g, 1); o0.grade = 2; o0.diff = d; return o0; }
    if (g === 3 || (g === 4 && d === 1)) {
      var c = pick(COMP), n = pick(c[3]), sup = Math.random() < .5, irr = c[0] === "good" || c[0] === "bad", long = /^more /.test(c[1]);
      var o = it("grammar", "g-adj", 3, irr || long ? 3 : 2, { prompt: "Choose the right word.", passage: sup ? "Of all the " + n + "s in the contest, Mia's " + n + " was the ___. (" + c[0] + ")" : "Mia's " + n + " was ___ than Kai's " + n + ". (" + c[0] + ")",
        explain: sup ? "When you compare three or more things, use " + (long ? "“most”" : irr ? "the special word" : "-est") + ": " + c[2] + "." : "When you compare two things, use " + (long ? "“more”" : irr ? "the special word" : "-er") + ": " + c[1] + "." });
      var made = long ? c[0] + (sup ? "est" : "er") : irr ? (c[0] === "good" ? (sup ? "goodest" : "gooder") : (sup ? "baddest" : "badder")) : (sup ? "most " : "more ") + c[0];
      return mc(o, sup ? c[2] : c[1], [sup ? c[1] : c[2], c[0], made]);
    }
    var a = pick(ADJORDER), o2 = it("grammar", "g-adj", 4, d, { prompt: "Which one has the describing words in the right order?", explain: "In English, describing words usually go in this order: how many, opinion, size, age, shape, color, material. So we say “" + a[0] + "”." });
    return mc(o2, a[0], [a[1]]);
  };

  /* ---------- Adverbs: find them (3), relative adverbs where/when/why (4) — L.3.1a, L.4.1a ---------- */
  var oldAdv = G["g-adv"];
  var RELADV = [["This is the park ___ we had our picnic.", "where"], ["I remember the day ___ we got our puppy.", "when"], ["Do you know the reason ___ the store closed early?", "why"],
    ["That is the beach ___ Kai learned to surf.", "where"], ["Saturday is the day ___ we visit Grandma.", "when"], ["Nobody knows the reason ___ the cat hid under the bed.", "why"], ["The library is the place ___ I do my homework.", "where"]];
  G["g-adv"] = function (g, d) {
    if (g <= 3) { var o0 = oldAdv(g, d); o0.grade = 3; o0.diff = g <= 2 ? 1 : d; return o0; }
    var r = pick(RELADV), o = it("grammar", "g-adv", 4, d, { prompt: "Choose the word that fits.", passage: r[0], explain: "Use where for a place, when for a time and why for a reason. Here it is “" + r[1] + "”." });
    return mc(o, r[1], ["where", "when", "why", "who"].filter(function (x) { return x !== r[1]; }));
  };

  /* ---------- Pronouns: add relative pronouns (4) and harder cases (5) — L.4.1a ---------- */
  var oldPron = G["g-pronoun"];
  var RELPRO = tag([
    { s: "The girl ___ won the race is my cousin.", a: "who", w: ["which", "whose", "whom"], why: "Use “who” for a person who does something." },
    { s: "The book ___ cover is torn belongs to Kai.", a: "whose", w: ["who", "which", "whom"], why: "“Whose” shows the cover belongs to the book." },
    { s: "The shell ___ I found on the beach is pink.", a: "which", w: ["who", "whose", "whom"], why: "Use “which” (or that) for a thing." },
    { s: "Mia is the student ___ project won first prize.", a: "whose", w: ["who", "which", "whom"], why: "“Whose” shows the project belongs to Mia." },
    { s: "The car ___ broke down is in the shop.", a: "that", w: ["who", "whose", "whom"], why: "Use “that” (or which) for a thing." },
    { s: "My uncle, ___ lives in Maui, is a fisherman.", a: "who", w: ["which", "whose", "that"], why: "Use “who” for a person." }
  ], 4).concat(tag([
    { s: "Ellie and ___ are going to the aquarium.", a: "I", w: ["me", "myself"], why: "Take away “Ellie and”: “I am going.”" },
    { s: "The prize was shared by Kai and ___.", a: "me", w: ["I", "myself"], why: "Take away “Kai and”: “shared by me.”" },
    { s: "The coach gave Mia and ___ a high five.", a: "me", w: ["I", "myself"], why: "Take away “Mia and”: “gave me a high five.”" }
  ], 5));
  G["g-pronoun"] = function (g, d) { if (g >= 4 && Math.random() < .6) return q("grammar", "g-pronoun", g, d, RELPRO, "Choose the pronoun that fits."); return oldPron(g, d); };

  /* ---------- Subject-verb agreement by grade — L.3.1f, L.5.1e ---------- */
  var SVA = tag([
    { s: "The dog ___ at the mailman.", a: "barks", w: ["bark"] }, { s: "The dogs ___ at the mailman.", a: "bark", w: ["barks"] }, { s: "Kai ___ to the bus every morning.", a: "runs", w: ["run"] },
    { s: "They ___ outside after lunch.", a: "play", w: ["plays"] }, { s: "She ___ in the car.", a: "sings", w: ["sing"] }, { s: "The birds ___ in the lake.", a: "swim", w: ["swims"] }
  ], 2).concat(tag([
    { s: "Mia and Joy ___ best friends.", a: "are", w: ["is"] }, { s: "The children ___ at the jokes.", a: "laugh", w: ["laughs"] }, { s: "My mom and dad ___ pancakes on Sunday.", a: "make", w: ["makes"] },
    { s: "The mice ___ under the porch.", a: "live", w: ["lives"] }, { s: "My brother ___ two goldfish.", a: "has", w: ["have"] }, { s: "The geese ___ south every winter.", a: "fly", w: ["flies"] }
  ], 3)).concat(tag([
    { s: "The box of crayons ___ on the desk.", a: "is", w: ["are"], why: "The subject is “box” (one), not “crayons”." }, { s: "The kids in my class ___ soccer at recess.", a: "play", w: ["plays"], why: "The subject is “kids” (more than one)." },
    { s: "The bag with all the books ___ heavy.", a: "is", w: ["are"], why: "The subject is “bag” (one)." }, { s: "One of my friends ___ a pet snake.", a: "has", w: ["have"], why: "The subject is “one”." },
    { s: "Everyone in the band ___ a red shirt.", a: "wears", w: ["wear"], why: "“Everyone” counts as one." }, { s: "The flowers in the garden ___ blooming.", a: "are", w: ["is"], why: "The subject is “flowers” (more than one)." }
  ], 4)).concat(tag([
    { s: "Either Mia or her brothers ___ the dishes tonight.", a: "do", w: ["does"], why: "With either/or, the verb matches the closer subject: “brothers do”." },
    { s: "Neither the dogs nor the cat ___ hungry.", a: "is", w: ["are"], why: "With neither/nor, the verb matches the closer subject: “cat is”." },
    { s: "Either Kai or Mia ___ going first.", a: "is", w: ["are"], why: "Either/or with two single people: “is”." },
    { s: "Not only the teacher but also the students ___ excited.", a: "are", w: ["is"], why: "The verb matches the closer subject: “students are”." },
    { s: "Each of the puppies ___ a name.", a: "has", w: ["have"], why: "“Each” means each single one, so use “has”." },
    { s: "Neither the bread nor the cookies ___ ready yet.", a: "are", w: ["is"], why: "The verb matches the closer subject: “cookies are”." }
  ], 5));
  G["g-sva"] = function (g, d) { return q("grammar", "g-sva", g, d, SVA.map(function (x) { if (!x.why) x.why = "Match the verb to the subject. The answer is “" + x.a + "”."; return x; }), "Choose the verb that agrees with the subject."); };

  /* ---------- Verb tenses: irregular past (2), simple tenses (3), progressive (4), perfect and tense shifts (5) — L.2.1d, L.3.1e, L.4.1b, L.5.1b–d ---------- */
  var oldTense = G["g-tense"];
  var V = [["walk", "walks", "walked", "walking", "walked"], ["play", "plays", "played", "playing", "played"], ["paint", "paints", "painted", "painting", "painted"], ["bake", "bakes", "baked", "baking", "baked"],
    ["eat", "eats", "ate", "eating", "eaten"], ["swim", "swims", "swam", "swimming", "swum"], ["write", "writes", "wrote", "writing", "written"], ["build", "builds", "built", "building", "built"],
    ["sing", "sings", "sang", "singing", "sung"], ["draw", "draws", "drew", "drawing", "drawn"], ["climb", "climbs", "climbed", "climbing", "climbed"]];
  var OBJ = { walk: "to school", play: "soccer", paint: "a picture", bake: "cookies", eat: "lunch", swim: "in the pool", write: "a letter", build: "a fort", sing: "a song", draw: "a map", climb: "the tree" };
  G["g-tense"] = function (g, d) {
    if (g <= 2) { var o0 = oldTense(2, d); return o0; }
    var v = pick(V), ob = OBJ[v[0]];
    if (g === 3 && d >= 2 || g === 3 && Math.random() < .5) {
      var k = pick(["past", "present", "future"]), who = pick(["Mia", "Kai", "Grandpa"]);
      var s = k === "past" ? "Last night, " + who + " ___ " + ob + "." : k === "present" ? "Every day, " + who + " ___ " + ob + "." : "Tomorrow, " + who + " ___ " + ob + ".";
      var o = it("grammar", "g-tense", 3, 2, { prompt: "Choose the verb that fits the time in the sentence.", passage: s, explain: "“" + (k === "past" ? "Last night" : k === "present" ? "Every day" : "Tomorrow") + "” tells the time, so use the " + k + " tense." });
      var opts = { past: v[2], present: v[1], future: "will " + v[0] }; return mc(o, opts[k], [opts.past, opts.present, opts.future]);
    }
    if (g === 3) return oldTense(3, d);
    if (g === 4) {
      var p = pick([["Right now, Kai", "is"], ["Right now, the kids", "are"], ["When Mom called, Kai", "was"], ["When the bell rang, the kids", "were"], ["This time tomorrow, Kai", "will be"]]);
      var o2 = it("grammar", "g-tense", 4, d, { prompt: "Choose the verb that shows the action going on at that time.", passage: p[0] + " ___ " + ob + ".", explain: "This is the progressive tense. It uses a form of “be” plus -ing: “" + p[1] + " " + v[3] + "”." });
      var one = /Kai$/.test(p[0]), forms = one ? ["is", "was", "will be"] : ["are", "were", "will be"];
      return mc(o2, p[1] + " " + v[3], forms.filter(function (f) { return f !== p[1]; }).map(function (f) { return f + " " + v[3]; }).concat([v[3]]));
    }
    if (d === 3 || Math.random() < .35) { // tense shift (5)
      var v2 = pick(V.filter(function (x) { return x !== v; })), good = "Yesterday, Mia " + v[2] + " " + ob + " and " + v2[2] + " " + OBJ[v2[0]] + ".", bad = "Yesterday, Mia " + v[2] + " " + ob + " and " + v2[1] + " " + OBJ[v2[0]] + ".", bad2 = "Yesterday, Mia " + v[1] + " " + ob + " and " + v2[2] + " " + OBJ[v2[0]] + ".";
      var o3 = it("grammar", "g-tense", 5, 3, { prompt: "Which sentence keeps the verbs in the same time?", explain: "Both actions happened yesterday, so both verbs should be past tense: “" + v[2] + "” and “" + v2[2] + "”." });
      return mc(o3, good, [bad, bad2]);
    }
    var pf = pick([["By the time we got to the beach, the sun ___ (set).", "had", "set", "set"], ["Mia ___ in Hawaii since she was a baby, and she still lives there. (live)", "has", "live", "lived"], ["By next summer, Kai ___ his book. (finish)", "will have", "finish", "finished"],
      ["The kids ___ their lunches before the bell rang. (eat)", "had", "eat", "eaten"], ["I ___ that movie three times so far this year. (see)", "have", "see", "seen"], ["By tonight, we ___ all the cookies. (bake)", "will have", "bake", "baked"]]);
    var o4 = it("grammar", "g-tense", 5, 2, { prompt: "Choose the verb that fits. (This is the perfect tense: has, have, had or will have + a verb.)", passage: pf[0], explain: "The time clue tells us to use “" + pf[1] + " " + pf[3] + "”." });
    var all = ["had " + pf[3], (pf[1] === "have" ? "have " : "has ") + pf[3], "will have " + pf[3]];
    return mc(o4, pf[1] + " " + pf[3], all.filter(function (x) { return x !== pf[1] + " " + pf[3]; }));
  };

  /* ---------- Commas: add letters (2), dialogue and compound sentences (4), tag questions (5) — L.2.2b, L.4.2b–c, L.5.2c ---------- */
  var oldComma = G["g-commas"];
  var COMMA2 = tag([{ a: "Love, Mia", w: ["Love Mia", "Love Mia,"], why: "In a letter, put a comma after the closing.", g: 2 }, { a: "Dear Kai,", w: ["Dear, Kai", "Dear Kai"], why: "In a letter, put a comma after the greeting.", g: 2 }], 2).concat(tag([
    { a: "Mia said, \"Let's go to the beach.\"", w: ["Mia said \"Let's go to the beach.\"", "Mia said, \"Let's go to the beach\"."], why: "Put a comma before the quote, and the period goes inside the quotation marks." },
    { a: "\"I am hungry,\" said Kai.", w: ["\"I am hungry\" said Kai.", "\"I am hungry.\" said Kai."], why: "When the quote comes first, end it with a comma inside the quotation marks." },
    { a: "We wanted to swim, but the water was too cold.", w: ["We wanted to swim but, the water was too cold.", "We wanted, to swim but the water was too cold."], why: "Put a comma before but when it joins two sentences." },
    { a: "Kai cleaned his room, and Mia washed the dishes.", w: ["Kai cleaned his room and, Mia washed the dishes.", "Kai, cleaned his room and Mia washed the dishes."], why: "Put a comma before and when it joins two sentences." }
  ], 4)).concat(tag([
    { a: "It's a nice day, isn't it?", w: ["It's a nice day isn't it?", "It's a nice, day isn't it?"], why: "Put a comma before a tag question like isn't it." },
    { a: "No, thank you.", w: ["No thank you.", "No thank, you."], why: "Put a comma after yes or no at the start." },
    { a: "Kai, did you feed the fish?", w: ["Kai did you feed the fish?", "Kai did you, feed the fish?"], why: "Put a comma after the name of the person you are talking to." },
    { a: "After the game ended, we got ice cream.", w: ["After the game ended we got ice cream.", "After the game, ended we got ice cream."], why: "Put a comma after an opening part of the sentence." }
  ], 5));
  G["g-commas"] = function (g, d) { if (g === 2 || (g >= 4 && Math.random() < .6)) return q("grammar", "g-commas", g, d, COMMA2.map(function (x) { x.p = /"/.test(x.a) ? "Which one uses commas and quotation marks correctly?" : "Which one uses commas correctly?"; return x; }), ""); return oldComma(g, d); };

  /* ---------- Conjunctions: and/but/or/so (2), because/until/after (3), although/unless/while/since (4), pairs (5) — L.3.1h, L.5.1e ---------- */
  var CONJ = tag([
    { s: "I wanted to swim, ___ the pool was closed.", a: "but", w: ["and", "or", "so"], why: "“But” shows something unexpected." }, { s: "Do you want pizza ___ tacos?", a: "or", w: ["and", "but", "so"], why: "“Or” gives a choice." },
    { s: "It started to rain, ___ we went inside.", a: "so", w: ["but", "or", "and"], why: "“So” tells what happened because of it." }, { s: "Kai likes soccer ___ basketball.", a: "and", w: ["but", "or", "so"], why: "“And” adds more." }
  ], 2).concat(tag([
    { s: "Kai ate a snack ___ he was hungry.", a: "because", w: ["although", "until", "before"], why: "“Because” gives a reason." }, { s: "We waited inside ___ the rain stopped.", a: "until", w: ["because", "so", "or"], why: "“Until” tells how long." },
    { s: "We can go outside ___ you finish your homework.", a: "after", w: ["because", "although", "unless"], why: "“After” tells when." }, { s: "Mia stayed home ___ she had a cold.", a: "because", w: ["until", "after", "or"], why: "“Because” gives the reason." }
  ], 3)).concat(tag([
    { s: "___ it was cold, we went swimming.", a: "Although", w: ["Because", "Since", "Unless"], why: "“Although” shows something surprising: it was cold, but we swam anyway." },
    { s: "You won't get dessert ___ you eat your vegetables.", a: "unless", w: ["because", "although", "since"], why: "“Unless” means “if not”." },
    { s: "Mia read a book ___ she waited for the bus.", a: "while", w: ["unless", "although", "because"], why: "“While” means at the same time." },
    { s: "___ Kai is the oldest, he gets to go first.", a: "Since", w: ["Although", "Unless", "While"], why: "“Since” gives the reason here." }
  ], 4)).concat(tag([
    { s: "You can have ___ pizza ___ tacos, but not both.", a: "either … or", w: ["neither … nor", "both … and", "not only … but also"], why: "“Either … or” means one choice or the other." },
    { s: "___ Mia ___ Kai likes spinach. They both think it is yucky.", a: "Neither … nor", w: ["Either … or", "Both … and", "Not only … but also"], why: "“Neither … nor” means not one and not the other." },
    { s: "___ the cat ___ the dog were asleep on the couch.", a: "Both … and", w: ["Either … or", "Neither … nor", "Whether … or"], why: "“Both … and” means the two of them together." },
    { s: "We will go to the beach ___ it rains ___ not.", a: "whether … or", w: ["neither … nor", "both … and", "either … nor"], why: "“Whether … or not” means it doesn't matter which." }
  ], 5));
  G["g-conj"] = function (g, d) { return q("grammar", "g-conj", g, d, CONJ, "Choose the best joining word."); };

  /* ---------- Apostrophes: add more possessives by grade — L.2.2c, L.3.2d ---------- */
  var oldApos = G["g-apos"];
  var POSS = tag([{ q: "The bowl belongs to the cat.", a: "the cat's bowl", w: ["the cats bowl", "the cats' bowl"] }, { q: "The kite belongs to Kai.", a: "Kai's kite", w: ["Kais kite", "Kais' kite"] }], 3)
    .concat(tag([{ q: "The team belongs to the girls.", a: "the girls' team", w: ["the girl's team", "the girls team"] }, { q: "The lounge belongs to the teachers.", a: "the teachers' lounge", w: ["the teacher's lounge", "the teachers lounge"] },
      { q: "The paw belongs to it (the cat).", a: "its paw", w: ["it's paw", "its' paw"] }], 4))
    .concat(tag([{ q: "The cheese belongs to the mice.", a: "the mice's cheese", w: ["the mices' cheese", "the mices cheese"] }, { q: "The shoes belong to the women.", a: "the women's shoes", w: ["the womens' shoes", "the womens shoes"] },
      { q: "The pond belongs to the geese.", a: "the geese's pond", w: ["the geeses' pond", "the geeses pond"] }], 5));
  G["g-apos"] = function (g, d) { if (g >= 3 && Math.random() < .6) { var x = byGrade(POSS, g, d), o = it("grammar", "g-apos", g, d, { prompt: "Which shows who owns it correctly?", passage: x.q, explain: "One owner: add 's. More than one owner ending in s: add just '. Plural words without s (mice, women) add 's. “Its” never has an apostrophe when it shows owning." }); return mc(o, x.a, x.w); } return oldApos(g, d); };

  /* ---------- Sentence correction: add confused words (4) and tense shifts (5) — L.4.1g, L.5.1d ---------- */
  var oldFix = G["g-fix"];
  var FIX2 = tag([
    { bad: "I want to come to.", good: "I want to come too.", why: "“Too” means also." }, { bad: "Your going to love this book.", good: "You're going to love this book.", why: "“You're” means “you are”." },
    { bad: "The kids left there shoes at the door.", good: "The kids left their shoes at the door.", why: "“Their” means belonging to them." }, { bad: "We have to many cookies.", good: "We have too many cookies.", why: "“Too” means more than enough." },
    { bad: "Me and Kai went fishing.", good: "Kai and I went fishing.", why: "Use “I” for the subject, and name the other person first.", alt: ["Kai and I went fishing."] }
  ], 4).concat(tag([
    { bad: "Yesterday we go to the zoo and saw lions.", good: "Yesterday we went to the zoo and saw lions.", why: "“Yesterday” means past tense: went." },
    { bad: "Kai opens the box and found a puppy.", good: "Kai opened the box and found a puppy.", alt: ["Kai opens the box and finds a puppy."], why: "Keep both verbs in the same time." },
    { bad: "The bag of apples are on the table.", good: "The bag of apples is on the table.", why: "The subject is “bag” (one), so use “is”." },
    { bad: "Neither the cat nor the dogs is outside.", good: "Neither the cat nor the dogs are outside.", why: "With neither/nor, the verb matches the closer subject: “dogs are”." }
  ], 5));
  G["g-fix"] = function (g, d) {
    if (g >= 4 && Math.random() < .6) { var f = byGrade(FIX2, g, d), o = it("grammar", "g-fix", g, d, { prompt: "Find the mistake. Type the sentence correctly.", passage: f.bad, explain: f.why }); o.type = "type"; o.answer = f.good; o.accept = [f.good].concat(f.alt || []); return o; }
    return oldFix(g, d);
  };

  /* ---------- Complete sentences: simple (2), clause fragments (4), long fragments (5) — L.4.1f ---------- */
  var COMP2 = tag([["The puppy barked at the mailman.", 1], ["Jumped over the fence.", 0], ["The tall tree in our yard.", 0], ["We built a snowman.", 1], ["A box full of shells.", 0], ["Kai fell asleep on the bus.", 1], ["Under the kitchen table.", 0], ["The stars came out.", 1], ["My mom makes the best pancakes.", 1], ["Running down the hall.", 0]].map(function (x) { return { s: x[0], ok: x[1] }; }), 2)
    .concat(tag([["Because it was raining.", 0], ["When the bell rang.", 0], ["After the big game.", 0], ["If you want to come.", 0], ["Although the test was hard.", 0], ["Because it was raining, we stayed inside.", 1], ["When the bell rang, everyone cheered.", 1], ["If you want to come, ask your mom.", 1], ["Since we moved here, I have made new friends.", 1]].map(function (x) { return { s: x[0], ok: x[1] }; }), 4))
    .concat(tag([["Running down the hall with his backpack bouncing.", 0], ["The girl who won the science fair last year.", 0], ["A huge storm that knocked down trees all over the island.", 0], ["The girl who won the science fair last year is my sister.", 1], ["Running down the hall, Kai dropped his lunch.", 1], ["The storm that knocked down trees finally passed.", 1]].map(function (x) { return { s: x[0], ok: x[1] }; }), 5));
  G["w-complete"] = function (g, d) {
    var pool = function () { var x = byGrade(COMP2, g, d), gr = x.g; H.resetCG(); return COMP2.filter(function (y) { return y.g === gr; }); }(), gr = pool[0].g;
    if (d >= 2) { var good = pick(pool.filter(function (x) { return x.ok; })), bads = shuffle(pool.filter(function (x) { return !x.ok; })).slice(0, 3).map(function (x) { return x.s; });
      return mc(it("writing", "w-complete", gr, d, { prompt: "Which one is a complete sentence?", explain: "A complete sentence has a subject and a verb and makes sense by itself. “" + good.s + "” is complete." + (gr >= 4 ? " Groups of words that start with because, when or if need another part to be complete." : "") }), good.s, bads); }
    var s = pick(pool), o = it("writing", "w-complete", gr, 1, { prompt: "Is this a complete sentence or a fragment?", passage: s.s, explain: s.ok ? "It has a subject and a verb and makes sense by itself." : "It does not make sense by itself, so it is a fragment." + (gr >= 4 ? " It needs another part to finish the thought." : "") });
    o.type = "mc"; o.choices = ["Complete sentence", "Fragment"]; o.answer = s.ok ? "Complete sentence" : "Fragment"; return o;
  };

  /* ---------- Run-ons: no punctuation (3), comma splices (4), fix with the right joining word (5) — L.4.1f ---------- */
  var oldRun = G["w-runon"];
  var SPLICE = tag([
    { r: "It was late, we went home.", f: "It was late, so we went home.", w: ["It was late, we, went home.", "It was late so, we went home."] },
    { r: "Mia loves to read, she goes to the library every week.", f: "Mia loves to read. She goes to the library every week.", w: ["Mia loves to read, she goes, to the library every week.", "Mia loves. To read she goes to the library every week."] },
    { r: "The waves were huge, the surfers stayed out of the water.", f: "The waves were huge, so the surfers stayed out of the water.", w: ["The waves were huge, the surfers, stayed out of the water.", "The waves. Were huge the surfers stayed out of the water."] }
  ], 4).concat(tag([
    { r: "Kai studied hard, he still felt nervous.", f: "Kai studied hard, but he still felt nervous.", w: ["Kai studied hard, so he still felt nervous.", "Kai studied hard, or he still felt nervous."] },
    { r: "The store was closed, we could not buy milk.", f: "The store was closed, so we could not buy milk.", w: ["The store was closed, but we could not buy milk.", "The store was closed, or we could not buy milk."] },
    { r: "You can ride the bus, you can walk with me.", f: "You can ride the bus, or you can walk with me.", w: ["You can ride the bus, so you can walk with me.", "You can ride the bus, because you can walk with me."] }
  ], 5));
  G["w-runon"] = function (g, d) {
    if (g <= 3) { var o0 = oldRun(g, d); o0.grade = 3; return o0; }
    var x = byGrade(SPLICE, g, d), o = it("writing", "w-runon", g, d, { passage: x.r, explain: x.g >= 5 ? "This joins two sentences with only a comma. Fix it with a comma and the joining word that makes sense: “" + x.f + "”" : "Two sentences joined by only a comma is a run-on (a comma splice). Use a period, or a comma and a joining word." });
    if (d === 1 && x.g === 4) { o.prompt = "Is this sentence correct, or is it a run-on?"; o.type = "mc"; o.choices = ["It is a run-on", "It is correct"]; var ok = Math.random() < .5; o.passage = ok ? x.f : x.r; o.answer = ok ? "It is correct" : "It is a run-on"; return o; }
    o.prompt = x.g >= 5 ? "Which is the best way to fix this run-on?" : "Which is the best way to fix this run-on?"; return mc(o, x.f, x.w);
  };

  /* ---------- Combining sentences: and (2), because/so/but (3), who/which (4), opening phrases (5) — L.2.1f, L.3.1i ---------- */
  var oldComb = A.COMBINE;
  var COMB2 = tag([oldComb[0], oldComb[1], oldComb[4]], 2).concat(tag([oldComb[2], oldComb[3], oldComb[5]], 3)).concat(tag([
    { a: "My aunt is a pilot.", b: "She flies to Japan every month.", best: "My aunt, who is a pilot, flies to Japan every month.", w: ["My aunt is a pilot, she flies to Japan every month.", "My aunt who flies is a pilot to Japan every month.", "My aunt is a pilot and Japan every month."] },
    { a: "We visited the aquarium.", b: "The aquarium has a giant octopus.", best: "We visited the aquarium, which has a giant octopus.", w: ["We visited the aquarium, the aquarium has a giant octopus.", "We visited the giant octopus, which has an aquarium.", "We visited the aquarium which, has a giant octopus."] },
    { a: "Kai has a turtle.", b: "The turtle is named Speedy.", best: "Kai has a turtle named Speedy.", w: ["Kai has a turtle, the turtle is named Speedy.", "Kai named Speedy has a turtle.", "Kai has a turtle and Speedy."] }
  ], 4)).concat(tag([
    { a: "Mia finished her homework.", b: "Then she went outside to play.", best: "After finishing her homework, Mia went outside to play.", w: ["Before finishing her homework, Mia went outside to play.", "After finishing her homework, the ball was kicked outside by Mia.", "Mia finished her homework, then she went outside to play."] },
    { a: "The storm was very strong.", b: "It knocked down three trees on our street.", best: "The very strong storm knocked down three trees on our street.", w: ["The storm was very strong, it knocked down three trees on our street.", "The very strong trees knocked down the storm on our street.", "The storm was very strong and three trees on our street."] },
    { a: "Grandpa grew up in Hilo.", b: "Hilo is a town on the Big Island.", best: "Grandpa grew up in Hilo, a town on the Big Island.", w: ["Grandpa grew up in Hilo, Hilo is a town on the Big Island.", "Grandpa, a town on the Big Island, grew up in Hilo.", "Grandpa grew up in Hilo a town, on the Big Island."] }
  ], 5));
  G["w-combine"] = function (g, d) {
    var c = byGrade(COMB2, g, d), o = it("writing", "w-combine", g, d, { passage: c.a + " " + c.b, explain: "A good combined sentence keeps the meaning, doesn't repeat words, and has correct commas: “" + c.best + "”" });
    if (d === 3 && c.g === 3 && c.alt) { o.prompt = "Combine these into one sentence. Type it."; o.type = "type"; o.answer = c.best; o.accept = [c.best].concat(c.alt); o.loose = true; return o; }
    o.prompt = "Which sentence combines these two the best?"; return mc(o, c.best, c.w.length >= 3 ? c.w : c.w.concat([c.a.replace(".", "") + ", " + c.b.toLowerCase()]));
  };

  /* ---------- Beginning, middle and end: 3 steps (2), 4 (3), 5 with time clues (4–5) — W.2–5.3 ---------- */
  var SEQ = tag([
    ["First, Kai got a bowl.", "Next, he poured the cereal.", "Last, he added the milk."],
    ["First, Mia dug a small hole.", "Then she dropped in a seed.", "Last, she watered it."],
    ["First, we put on our swimsuits.", "Next, we walked to the beach.", "Finally, we jumped into the waves."]
  ], 2).concat(tag([
    ["Ellie wanted to build a sandcastle.", "First, she filled her bucket with wet sand.", "Then she flipped it over to make towers.", "Finally, she decorated it with shells."],
    ["The class planted bean seeds in cups.", "After a few days, tiny sprouts popped up.", "A week later, the plants had leaves.", "By the end of the month, they were tall enough to need sticks."],
    ["Kai woke up late on Monday.", "He grabbed his backpack and ran out the door.", "He reached the bus stop just as the bus pulled up.", "He made it to school right on time."]
  ], 3)).concat(tag([
    ["Mia found a lost puppy near the park.", "She checked its collar and saw a phone number.", "Her mom called the number.", "A few minutes later, a worried boy came running down the street.", "He hugged the puppy and thanked Mia over and over."],
    ["The storm clouds rolled in over the ocean.", "Soon the first raindrops started to fall.", "The lifeguard blew his whistle and waved everyone out of the water.", "Moments later, lightning flashed across the sky.", "After the storm passed, a rainbow appeared over the beach."]
  ], 4)).concat(tag([
    ["Kai had wanted a telescope for two years.", "He saved every dollar from his chores in a jar.", "By spring, the jar was finally full.", "He and his dad carried it to the store and counted the money at the counter.", "That night, he saw the rings of Saturn for the first time."],
    ["The volcano had been quiet for many years.", "Then small earthquakes began to shake the mountain.", "Scientists warned people to leave the area.", "Two days later, lava burst from the top.", "Because everyone had left in time, no one was hurt."]
  ], 5));
  var SEQ2 = SEQ.map(function (x) { return { parts: x, g: x.g }; });
  G["w-sequence"] = function (g, d) {
    var p = byGrade(SEQ2, g, d), o = it("writing", "w-sequence", g, d, { prompt: "Put the sentences in order.", explain: "Look for time clues like First, Then, A week later and By the end. The story goes: " + p.parts.join(" ") });
    o.type = "order"; o.sentences = true; o.tiles = shuffle(p.parts); o.answer = p.parts.join(" "); o.accept = [o.answer]; return o;
  };

  /* ---------- Cause and effect writing: because/so (2), therefore/since (3), as a result/due to (4), consequently and finding the cause (5) — W.2–5.1c ---------- */
  var CAUSE = tag([
    { s: "Because it snowed all night, ___", a: "school was closed.", w: ["the sun was hot.", "we went swimming."], why: "Snow (the cause) made school close (the effect)." },
    { s: "The plant didn't get any water, so ___", a: "it wilted.", w: ["it grew taller.", "it had more flowers."], why: "No water (the cause) made the plant wilt (the effect)." },
    { s: "The ice cream sat in the sun, so ___", a: "it melted.", w: ["it froze.", "it got colder."], why: "The hot sun made it melt." }
  ], 2).concat(tag([
    { s: "The road was icy, ___ the cars drove slowly.", a: "so", w: ["because", "but", "or"], why: "“So” tells the effect of the icy road." },
    { s: "Kai forgot his lunch. ___, he was hungry all afternoon.", a: "Therefore", w: ["However", "For example", "First"], why: "“Therefore” tells what happened because of it." },
    { s: "___ Mia was sick, she stayed home from school.", a: "Since", w: ["But", "Or", "Until"], why: "“Since” gives the reason." }
  ], 3)).concat(tag([
    { s: "The library was closed ___ the storm.", a: "due to", w: ["as a result", "so", "therefore"], why: "“Due to” means because of." },
    { s: "Mia practiced the piano every day. ___, she played perfectly at the recital.", a: "As a result", w: ["For instance", "However", "In addition"], why: "“As a result” tells the effect of all that practice." },
    { s: "The team lost its best player to an injury. ___, they lost the next two games.", a: "As a result", w: ["For instance", "Similarly", "In addition"], why: "Losing the player caused the losses." }
  ], 4)).concat(tag([
    { s: "The bridge was damaged in the flood. ___, drivers had to take a longer road.", a: "Consequently", w: ["Specifically", "Similarly", "For instance"], why: "“Consequently” means as a result." },
    { p: "Which part of the sentence is the CAUSE?", s: "Because the power went out, all the ice cream in the freezer melted.", a: "the power went out", w: ["the ice cream melted", "the freezer was full", "it was a hot day"], why: "The power going out made the ice cream melt, so it is the cause." },
    { p: "Which part of the sentence is the EFFECT?", s: "The beach was closed for a week because sharks were seen near the shore.", a: "the beach was closed for a week", w: ["sharks were seen near the shore", "the water was cold", "the lifeguards were tired"], why: "The sharks caused the closing. The closing is the effect." }
  ], 5));
  G["w-cause"] = function (g, d) { return q("writing", "w-cause", g, d, CAUSE, "Choose the answer that fits."); };

  /* ---------- Word order: short sentences (2), longer sentences (3) ---------- */
  var oldOrder = G["w-order"];
  var ORDER3 = ["The hungry bear searched the forest for berries.", "Grandpa taught me how to fish at the pier.", "The students cleaned the beach after the big storm.|The students cleaned the big beach after the storm.",
    "My cousin is learning to play the ukulele.", "A sea turtle was resting on the warm sand.|A warm sea turtle was resting on the sand.", "Our teacher read us a story about a brave turtle."];
  G["w-order"] = function (g, d) {
    if (g <= 2) { var o0 = oldOrder(g, d); o0.grade = 2; return o0; }
    var alts = pick(ORDER3).split("|"), s = alts[0], words = s.replace(/\.$/, "").split(" "), o = it("writing", "w-order", 3, d, { prompt: "Put the words in order to make a sentence.", explain: "The sentence is: “" + s + "”" });
    o.type = "order"; o.tiles = shuffle(words.concat(["."])); o.answer = words.concat(["."]).join(" "); o.accept = alts.map(function (x) { return x.replace(/\.$/, "").split(" ").concat(["."]).join(" "); }); return o;
  };

  /* ---------- Multiple-meaning words (2–3), harder words (4), homographs (5) — L.2.4a, L.4.4a, L.5.5c ---------- */
  var oldMulti = G["v-multi"];
  var MULTI = tag([
    { s: "The pitcher threw a fast ball to the batter.", w: "pitcher", a: "the player who throws the ball", x: ["a jug for pouring drinks", "a picture", "a coach"] },
    { s: "Mom poured lemonade from the pitcher.", w: "pitcher", a: "a jug for pouring drinks", x: ["the player who throws the ball", "a big cup with a lid", "a person who sells drinks"] },
    { s: "The two socks don't match.", w: "match", a: "to look the same or go together", x: ["a small stick that makes fire", "a game between two teams", "to light a candle"] },
    { s: "Our school won the soccer match.", w: "match", a: "a game between two teams", x: ["a small stick that makes fire", "to look the same", "a trophy"] },
    { s: "This box is so light that I can carry it with one finger.", w: "light", a: "not heavy", x: ["a lamp", "pale in color", "to start a fire"] },
    { s: "Please file these papers in the drawer.", w: "file", a: "to put papers away in order", x: ["a tool for smoothing nails", "a line of people", "to sharpen a pencil"] }
  ], 4).concat(tag([
    { s: "The class will present their project on Friday.", w: "present", a: "to show or tell to a group", x: ["a gift", "happening now", "to wrap a box"] },
    { s: "Kai got a skateboard as a birthday present.", w: "present", a: "a gift", x: ["to show to a group", "happening now", "a party"] },
    { s: "Don't forget to wind the old clock.", w: "wind", a: "to turn something around and around", x: ["moving air", "to blow hard", "to rest"] },
    { s: "A single tear rolled down her cheek.", w: "tear", a: "a drop of water from your eye", x: ["to rip", "a hole in your shirt", "a sad song"] },
    { s: "Be careful not to tear the page.", w: "tear", a: "to rip", x: ["a drop from your eye", "to fold", "to turn"] },
    { s: "Kai dove into the deep end of the pool.", w: "dove", a: "jumped in headfirst", x: ["a white bird", "swam slowly", "floated"] },
    { s: "Mia will lead the parade down the street.", w: "lead", a: "to go first and show the way", x: ["the gray part inside a pencil", "a heavy metal", "to follow behind"] }
  ], 5));
  G["v-multi"] = function (g, d) {
    if (g <= 3) { var o0 = oldMulti(g, d); o0.grade = g <= 2 ? 2 : 3; return o0; }
    var m = byGrade(MULTI, g, d), o = it("vocabulary", "v-multi", g, d, { prompt: "What does “" + m.w + "” mean in this sentence?", passage: m.s, explain: "Some words have more than one meaning" + (m.g >= 5 ? ", and some are even said differently" : "") + ". The sentence tells which one: " + m.a + "." });
    return mc(o, m.a, m.x);
  };

  /* ---------- Prefixes: un/re (2), pre/dis/mis (3), Greek and Latin prefixes (4–5) — L.2.4b, L.3.4b, L.4.4b ---------- */
  var oldPref = G["v-prefix"];
  var PREF2 = tag([
    { p: "sub", k: "under", word: "submarine", a: "a ship that goes under the water" }, { p: "sub", k: "under", word: "subway", a: "a train that runs under the ground" },
    { p: "inter", k: "between", word: "interstate", a: "a highway that goes between states" }, { p: "trans", k: "across", word: "transatlantic", a: "going across the Atlantic Ocean" },
    { p: "non", k: "not", word: "nonfiction", a: "writing that is not made up" }, { p: "non", k: "not", word: "nonstop", a: "without stopping" },
    { p: "super", k: "above or more than", word: "superhuman", a: "having more power than a normal person" }
  ], 4).concat(tag([
    { p: "anti", k: "against", word: "antibacterial", a: "working against germs" }, { p: "auto", k: "self", word: "autobiography", a: "the story of a person's life written by that person" },
    { p: "multi", k: "many", word: "multicolored", a: "having many colors" }, { p: "semi", k: "half", word: "semicircle", a: "half of a circle" },
    { p: "co", k: "together", word: "coworker", a: "a person you work together with" }, { p: "micro", k: "very small", word: "microscope", a: "a tool for seeing very small things" }
  ], 5));
  G["v-prefix"] = function (g, d) {
    if (g <= 3) { var o0 = oldPref(g, d); return o0; }
    var x = byGrade(PREF2, g, d), o = it("vocabulary", "v-prefix", g, d, { prompt: "The prefix “" + x.p + "-” means “" + x.k + "”. What does “" + x.word + "” mean?", explain: x.p + "- means " + x.k + ", so " + x.word + " means " + x.a + "." });
    return mc(o, x.a, shuffle(PREF2.filter(function (y) { return y.p !== x.p; })).map(function (y) { return y.a; }));
  };

  /* ---------- Suffixes: -er/-ful (2), -less/-ly (3), -able/-ment/-ness (4), -ist/-ology/-ous/-tion (5) — L.3.4b, L.4.4b ---------- */
  var SUFF = tag([{ w: "teacher", b: "teach", s: "er", a: "a person who teaches", x: ["the act of teaching", "full of teaching", "without teaching"] }, { w: "helpful", b: "help", s: "ful", a: "full of help", x: ["without help", "a person who helps", "the act of helping"] },
    { w: "painter", b: "paint", s: "er", a: "a person who paints", x: ["full of paint", "without paint", "able to be painted"] }, { w: "joyful", b: "joy", s: "ful", a: "full of joy", x: ["without joy", "a person who brings joy", "less joy"] }], 2)
    .concat(tag([{ w: "fearless", b: "fear", s: "less", a: "without fear", x: ["full of fear", "a person who fears", "able to be feared"] }, { w: "quickly", b: "quick", s: "ly", a: "in a quick way", x: ["without being quick", "full of quick", "the study of being quick"] },
      { w: "careless", b: "care", s: "less", a: "without care", x: ["full of care", "a person who cares", "able to care"] }, { w: "softly", b: "soft", s: "ly", a: "in a soft way", x: ["without softness", "a person who is soft", "the opposite of soft"] }], 3))
    .concat(tag([{ w: "washable", b: "wash", s: "able", a: "can be washed", x: ["without washing", "a person who washes", "full of washing"] }, { w: "enjoyment", b: "enjoy", s: "ment", a: "the feeling of enjoying something", x: ["without enjoying", "a person who enjoys", "able to be enjoyed"] },
      { w: "kindness", b: "kind", s: "ness", a: "being kind", x: ["without kindness", "a person who is kind", "able to be kind"] }, { w: "movement", b: "move", s: "ment", a: "the act of moving", x: ["able to move", "a person who moves", "without moving"] }], 4))
    .concat(tag([{ w: "artist", b: "art", s: "ist", a: "a person who makes art", x: ["full of art", "the study of art", "without art"] }, { w: "geology", b: "geo (earth)", s: "ology", a: "the study of the earth", x: ["a person who lives on earth", "full of earth", "a map of the earth"] },
      { w: "dangerous", b: "danger", s: "ous", a: "full of danger", x: ["without danger", "a person who causes danger", "the study of danger"] }, { w: "celebration", b: "celebrate", s: "tion", a: "the act of celebrating", x: ["a person who celebrates", "full of celebrating", "without celebrating"] }], 5));
  G["v-suffix"] = function (g, d) { var x = byGrade(SUFF, g, d), o = it("vocabulary", "v-suffix", g, d, { prompt: "The word “" + x.w + "” is " + x.b + " + the suffix “-" + x.s + "”. What does it mean?", explain: x.b + " + -" + x.s + " = " + x.w + ": " + x.a + "." }); return mc(o, x.a, x.x); };

  /* ---------- Roots: common roots (4), more Greek and Latin roots (5) — L.4.4b, L.5.4b ---------- */
  var ROOTS = tag([["tele", "far", "telescope", "a tool to see things far away"], ["graph", "write", "autograph", "a person's own written name"], ["port", "carry", "portable", "able to be carried"], ["spect", "look", "inspect", "to look at closely"],
    ["aqua", "water", "aquarium", "a tank of water for fish"], ["dict", "say", "predict", "to say what will happen before it happens"]].map(function (x) { return { r: x[0], m: x[1], w: x[2], a: x[3] }; }), 4)
    .concat(tag([["bio", "life", "biology", "the study of living things"], ["geo", "earth", "geography", "the study of the Earth's places"], ["phon", "sound", "microphone", "a tool that makes sound louder"], ["rupt", "break", "erupt", "to break out suddenly"],
      ["struct", "build", "construct", "to build something"], ["aud", "hear", "audible", "loud enough to be heard"], ["vis", "see", "visible", "able to be seen"], ["therm", "heat", "thermometer", "a tool that measures heat"]].map(function (x) { return { r: x[0], m: x[1], w: x[2], a: x[3] }; }), 5));
  G["v-root"] = function (g, d) { var x = byGrade(ROOTS, g, d), o = it("vocabulary", "v-root", g, d, { prompt: "The root “" + x.r + "” means “" + x.m + "”. What does “" + x.w + "” most likely mean?", explain: "“" + x.r + "” means " + x.m + ", so " + x.w + " means " + x.a + "." }); return mc(o, x.a, shuffle(ROOTS.filter(function (y) { return y !== x; })).map(function (y) { return y.a; })); };

  /* ---------- NEW: Figurative language and idioms — L.3.5a, L.4.5a–b, L.5.5a–b ---------- */
  var FIG = tag([
    { p: "What does this sentence really mean?", s: "I'm so hungry I could eat a horse!", a: "I am very, very hungry.", w: ["I want to eat a horse.", "I am not hungry.", "Horses are hungry."], why: "It is an exaggeration. It does not mean what the words say exactly." },
    { p: "What does this sentence really mean?", s: "It's raining cats and dogs!", a: "It is raining very hard.", w: ["Cats and dogs are falling from the sky.", "The pets are outside.", "It is a little cloudy."], why: "“Raining cats and dogs” is a saying that means raining hard." },
    { p: "Which sentence is NOT meant to be taken word for word?", a: "My backpack weighs a ton!", w: ["My backpack has three pockets.", "My backpack is blue.", "My backpack is on the chair."], why: "A backpack doesn't really weigh a ton. It just means it is very heavy." }
  ], 3).concat(tag([
    { p: "Is this a simile or a metaphor?", s: "Mia was as quiet as a mouse.", a: "Simile", w: ["Metaphor"], why: "A simile compares using like or as." },
    { p: "Is this a simile or a metaphor?", s: "The classroom was a zoo after lunch.", a: "Metaphor", w: ["Simile"], why: "A metaphor says one thing IS another, without like or as." },
    { p: "Is this a simile or a metaphor?", s: "Kai ran like the wind.", a: "Simile", w: ["Metaphor"], why: "It uses “like”, so it is a simile." },
    { p: "What does the idiom mean?", s: "That math test was a piece of cake.", a: "It was easy.", w: ["It was a dessert.", "It was very hard.", "It was short."], why: "“A piece of cake” means easy." },
    { p: "What does the idiom mean?", s: "Grandpa is feeling under the weather today.", a: "He feels a little sick.", w: ["He is standing in the rain.", "He is very happy.", "He is outside."], why: "“Under the weather” means a little sick." },
    { p: "What does the idiom mean?", s: "Don't let the cat out of the bag about the surprise party!", a: "Don't tell the secret.", w: ["Don't let the cat escape.", "Don't open the presents.", "Don't be late."], why: "“Let the cat out of the bag” means to tell a secret." },
    { p: "What does the idiom mean?", s: "Before the test, Mia decided to hit the books.", a: "She studied.", w: ["She hit her books.", "She went to sleep.", "She threw her books away."], why: "“Hit the books” means to study." }
  ], 4)).concat(tag([
    { p: "What does this saying mean?", s: "Don't count your chickens before they hatch.", a: "Don't count on something good before it really happens.", w: ["Always count your chickens.", "Chickens hatch from eggs.", "Eggs take a long time to hatch."], why: "It is a proverb. It means don't plan on something before you know it will happen." },
    { p: "What does this saying mean?", s: "Actions speak louder than words.", a: "What you do shows more than what you say.", w: ["Talking is louder than walking.", "You should speak loudly.", "Words are always true."], why: "It means people learn more from what you do than from what you say." },
    { p: "What does this saying mean?", s: "Look before you leap.", a: "Think carefully before you act.", w: ["Always look down when you jump.", "Jumping is dangerous.", "Look for a frog."], why: "It means think about what could happen before you do something." },
    { p: "What does the metaphor mean?", s: "Time is a thief.", a: "Time goes by and takes things away without us noticing.", w: ["A thief stole a clock.", "Time is always late.", "Clocks can be stolen."], why: "A metaphor compares two things. Time passing quietly is like a thief taking things." },
    { p: "What does the idiom mean?", s: "The new bike cost an arm and a leg.", a: "It was very expensive.", w: ["Someone got hurt buying it.", "It was free.", "It has strong pedals."], why: "“Cost an arm and a leg” means it cost a lot of money." }
  ], 5));
  G["v-figure"] = function (g, d) { var x = byGrade(FIG, g, d), o = it("vocabulary", "v-figure", g, d, { prompt: x.p, passage: x.s, explain: x.why }); return mc(o, x.a, x.w); };
})();
