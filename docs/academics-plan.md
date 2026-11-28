# Learn With Nini – Academics expansion: Phase 1 plan

## What exists today (inspected)
- Static site on GitHub Pages (`main` branch = live learnwithnini.com). Pages are plain HTML + JS, no build step.
- Progress lives in each kid's browser storage (localStorage). `kids.js` keeps a separate copy per kid on shared iPads.
- Parent accounts (`account.js`, Supabase `player_progress` table) sync one JSON blob of all progress keys per family, with per-key merge rules.
- Supabase also hosts public leaderboards (`game_scores`, `daily_challenge_scores`). Only nickname + score + icon go there.
- Shared pieces reused: `xp.js` (XP and leagues), `rewards.js` (chests, stickers), `today.js` (Today with Nini, counts `lwn:round-done`), `say.js` (read-aloud), `kids.js`, `install-banner.js` (loads shared scripts on every page), Fredoka/Nunito fonts and the purple/orange Nini look.
- Reading already has the Daily Read (`reading.html`, `stories.js`). Math has ~20 games plus the Daily Challenge.

## Phase 1 (this build)
1. **Academics core** (`acad/core.js`, `acad/acad.css`)
   - Skill map for grades 2–5 by subject (Math, Reading, Writing, Grammar, Vocabulary). New grades = add skill grade ranges + items.
   - Question bank (`acad/bank-math.js`, `acad/bank-ela.js`): every item is tagged subject, skill, grade, difficulty, type. Math is generated and checked by code. Grammar, writing, vocabulary and reading items are original, written for this site, many built from word lists so they vary.
   - Item types: multiple choice, typed answer (exact match with accepted variants, capitals and punctuation count), word tiles in order, sentence ordering.
   - Storage: one new key `lwn-acad-v1` per kid: assessments, assessment in progress, practice counters by day and skill, recent mistakes, spaced-review queue, writing samples, outside scores (IXL). Assessment results and practice are stored apart so practice never changes a diagnostic result.
2. **Academic Skills Assessment** (`assessment.html`)
   - Full, Math, Reading, Writing, Grammar or Vocabulary. Grade 2–5 start.
   - Adaptive: each skill starts at the kid's grade, moves up after correct answers and down after misses, at least 3 questions per skill (4–5 when answers are mixed).
   - Status per skill: Mastered, Developing, Needs practice, Not enough data. Estimated curriculum level per skill and subject.
   - Pause and resume. No right/wrong shown during the test. Time is recorded but never lowers a score.
   - Results page with strengths, needs, and practice links. Labeled "Learn With Nini curriculum-based skill estimate", not a standardized test and not comparable to IXL.
3. **Writing** (`writing.html`): Sentence Builder, Fix the Sentence (typed), Paragraph Puzzle, Writing Detective (find the sentence that doesn't belong), Combine It (typed), Transition Time, Order the Story, and Writing Challenge (real paragraphs: opinion, persuasive, narrative, informational, creative) with a planner, a 7-part rubric, self-check, automated checks clearly labeled as automated, and parent review.
4. **Grammar** (`grammar.html`): Grammar Detective (find and fix mistakes in a paragraph), Punctuation Patrol, Word Sort (noun/verb/adjective/adverb), Sentence Repair Shop (type the fixed sentence), Grammar Mix. Covers every skill in the brief.
5. **My Progress** (`progress.html`): subject levels and skill bars, strongest areas and needs, assessment history with date comparison and a chart, practice accuracy, questions, time, recurring mistakes, writing samples with parent review, and an outside-scores section (IXL entered by a parent, kept separate).
6. **Practice** (`practice.html?skill=…`): guided practice for any skill with explanations after each question. Powers recommendations, vocabulary and reading practice until their Phase 2–3 games exist. Missed items come back later (spaced review).
7. **Learn hub** (`learn.html`): Math, Reading, Writing, Grammar, Vocabulary, Assessment, My Progress, plus "Next up for you" from the latest assessment.

## Database changes
- None on the server. The new data rides in the existing parent-account sync blob under `lwn-acad-v1`, with a new merge rule (combine lists by id, keep the higher practice counts) so two iPads never overwrite each other.
- Nothing from assessments or writing goes to the public leaderboards.

## Privacy
- No third-party AI or new services. Automated writing feedback runs on the device with simple rules and says so.
- Scores and writing stay on the device and in the parent's private account copy.

## Risks and how they're handled
- Wrong answer keys → every bank item is checked by a test script (math recomputed, typed answers checked against accepted lists, no duplicate choices, answer always among the choices).
- Ambiguous grammar/writing items → items written so only one choice works; typed items list every acceptable form.
- Breaking math games → new code lives in new files; shared scripts get small additive changes only; all existing pages re-tested.
- Storage size → mistakes and practice history are capped and pruned.
- Not live until approved → all work on the `academics` branch. `main` (the live site) is untouched.
