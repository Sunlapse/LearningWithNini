/* Three more Fraction & Decimal Lab modes (Dec 2026): Number Lines, Word Problems, Mixed Numbers.
   Common Core: 3.NF.2, 3.NF.3, 3.NF.3d, 4.NF.3c–d, 4.NF.4c, 5.NF.2, 5.NF.4. Loaded after fraction-lessons.js. */
const NEW3 = ['numberline', 'words', 'mixed'];
fractionSkills.numberline = [
  ['locate', 'Fractions between 0 and 1', 'Grade 3 · The space from 0 to 1 is cut into equal parts. The bottom number tells how many equal parts. Count jumps from 0 to the point for the top number.', 'If 0 to 1 is cut into 4 equal parts, the point after 3 jumps is 3/4.'],
  ['beyond', 'Fractions past 1', 'Grade 3 · Keep counting jumps after 1. Each whole has the same number of parts, so 1 = 4/4 and the next jump is 5/4.', 'With fourths, the point 1 jump past 1 is 5/4 (one and one fourth).'],
  ['equivLine', 'Same spot, different names', 'Grade 3 · Two fractions are equivalent when they sit at the same spot on a number line.', 'On a line cut in halves, 1/2 is in the middle. On a line cut in fourths, 2/4 is at the same spot, so 1/2 = 2/4.']
];
fractionSkills.words = [
  ['partOf', 'What fraction?', 'Grade 3 · The bottom number is how many equal parts the whole has. The top number is how many parts we are talking about.', 'A pizza has 8 equal slices. Mia eats 3. She ate 3/8. There are 5/8 left.'],
  ['compareWords', 'Who has more?', 'Grade 3 · You can only compare fractions of the same size whole. Use pictures, or compare to 1/2.', 'Mia ate 3/4 of a sandwich and Kai ate 2/3 of the same size sandwich. 3/4 = 9/12 and 2/3 = 8/12, so Mia ate more.'],
  ['addSub', 'Add & subtract stories', 'Grade 4 · When the parts are the same size, add or subtract the top numbers and keep the bottom number.', 'Kai ran 2/6 of a mile, then 3/6 of a mile. 2/6 + 3/6 = 5/6 of a mile.'],
  ['ofSet', 'Fraction of a group', 'Grade 4–5 · To find 3/4 of 24, split 24 into 4 equal groups (6 each), then take 3 groups.', '3/4 of 24: 24 ÷ 4 = 6, and 6 × 3 = 18.'],
  ['unlikeWords', 'Stories with different denominators', 'Grade 5 · Rename the fractions with a common denominator first, then add or subtract.', '1/2 cup + 1/3 cup = 3/6 + 2/6 = 5/6 cup.']
];
fractionSkills.mixed = [
  ['toMixed', 'Improper to mixed', 'Grade 4 · Divide the top number by the bottom number. The answer is the whole number; the remainder is the new top number.', '7/4: 7 ÷ 4 = 1 remainder 3, so 7/4 = 1 3/4.'],
  ['toImproper', 'Mixed to improper', 'Grade 4 · Multiply the whole number by the bottom number, then add the top number. Keep the bottom number.', '2 1/3: 2 × 3 = 6, 6 + 1 = 7, so 2 1/3 = 7/3.'],
  ['addMixed', 'Add & subtract mixed numbers', 'Grade 4 · Add or subtract the whole numbers and the fractions. If the fractions add up to 1 or more, trade it for a whole.', '1 3/4 + 2 2/4 = 3 5/4 = 4 1/4.']
];
function isNewMode() { return level === 'decimal' || level === 'operations' || NEW3.includes(level); }

/* A number line from 0 to `units`, cut into d parts per whole, with a dot at p/d. Whole numbers are labeled. */
function numberLine(units, d, p, color) {
  const W = 520, L = 30, R = 490, y = 40, step = (R - L) / (units * d);
  let s = '<svg class="numline" viewBox="0 0 ' + W + ' 84" role="img" aria-label="Number line from 0 to ' + units + ' cut into ' + d + ' equal parts per whole"><line x1="' + L + '" y1="' + y + '" x2="' + R + '" y2="' + y + '" stroke="#33405E" stroke-width="3" stroke-linecap="round"/>';
  for (let i = 0; i <= units * d; i++) {
    const x = L + i * step, whole = i % d === 0;
    s += '<line x1="' + x + '" y1="' + (y - (whole ? 13 : 8)) + '" x2="' + x + '" y2="' + (y + (whole ? 13 : 8)) + '" stroke="#33405E" stroke-width="' + (whole ? 3 : 2) + '"/>';
    if (whole) s += '<text x="' + x + '" y="' + (y + 36) + '" text-anchor="middle" font-size="24" font-weight="900" fill="#33405E">' + (i / d) + '</text>';
  }
  if (p != null) s += '<circle cx="' + (L + p * step) + '" cy="' + y + '" r="9" fill="' + (color || '#E65877') + '" stroke="#fff" stroke-width="3"/>';
  return s + '</svg>';
}
function mixedText(n, d) { const w = Math.floor(n / d), r = n % d; if (!r) return String(w); const f = reduced(r, d); return (w ? w + ' ' : '') + f[0] + '/' + f[1]; }
function fval(s) { s = String(s).trim(); let m = s.match(/^(\d+) (\d+)\/(\d+)$/); if (m) return +m[1] + m[2] / m[3]; m = s.match(/^(\d+)\/(\d+)$/); if (m) return m[1] / m[2]; return isNaN(+s) ? s : +s; }
// up to 4 choices: the right one plus wrong ones that are different VALUES (so 3/9 never sits next to 1/3) and never zero
function opts4(right, cands) { const v = [right], seen = [fval(right)]; for (const c of cands) { if (!c || v.length >= 4 || /^-|\/0$/.test(c)) continue; const x = fval(c); if (x === 0 || (typeof x === 'number' && seen.some(y => typeof y === 'number' && Math.abs(y - x) < 1e-9)) || seen.includes(x)) continue; v.push(c); seen.push(x); } return v; }
const KIDS = ['Mia', 'Kai', 'Leilani', 'Noah', 'Ellie', 'Mateo'];
function kid(not) { let k; do { k = KIDS[rnd(0, KIDS.length - 1)]; } while (k === not); return k; }

function newQ3() {
  const skill = el('skill').value; let title = '', sub = 'Choose the answer, then check it.', model = '', opts = [];
  if (level === 'numberline') {
    if (skill === 'locate') {
      const d = [2, 3, 4, 5, 6, 8][rnd(0, Math.min(5, 2 + round))], n = rnd(1, d - 1);
      correct = n + '/' + d; title = 'What fraction is at the dot?'; model = numberLine(1, d, n);
      opts = opts4(correct, [(n + 1) + '/' + d, (n - 1 >= 1 ? (n - 1) + '/' + d : ''), (d - n !== n ? (d - n) + '/' + d : ''), n + '/' + (d + 1), (n + 2 < d ? (n + 2) + '/' + d : '')]);
      questionHint = 'The line from 0 to 1 has ' + d + ' equal parts. Count the jumps from 0 to the dot.';
      questionExplanation = 'There are ' + d + ' equal parts and the dot is ' + n + ' jump' + (n > 1 ? 's' : '') + ' from 0, so it is ' + correct + (gcd(n, d) > 1 ? ' (the same as ' + fractionValue(n, d) + ')' : '') + '.';
    } else if (skill === 'beyond') {
      const d = [2, 3, 4][rnd(0, 2)], units = round > 2 ? 3 : 2; let n; do { n = rnd(d + 1, units * d - 1); } while (n % d === 0);
      correct = n + '/' + d; title = 'What fraction is at the dot?'; sub = 'Each whole is cut into ' + d + ' equal parts. Write the answer as an improper fraction.'; model = numberLine(units, d, n);
      opts = opts4(correct, [(n + 1) % d ? (n + 1) + '/' + d : (n + 2) + '/' + d, (n - 1) % d ? (n - 1) + '/' + d : (n - 2) + '/' + d, (n - d) + '/' + d, n + '/' + (d + 1)]);
      questionHint = 'Count every jump from 0, even after you pass 1. 1 = ' + d + '/' + d + '.';
      questionExplanation = 'The dot is ' + n + ' jumps of 1/' + d + ' from 0, so it is ' + correct + ' = ' + mixedText(n, d) + '.';
    } else {
      const b = [2, 3, 4][rnd(0, 2)], m = b === 4 ? 2 : rnd(2, 3), a = rnd(1, b - 1), D = b * m;
      correct = (a * m) + '/' + D; title = 'Which fraction is at the same spot?'; sub = 'The top dot is at ' + a + '/' + b + '. Find the same spot on the bottom line.';
      model = numberLine(1, b, a, '#E65877') + numberLine(1, D, null);
      const c = []; for (let k = 1; k < D; k++) if (k !== a * m) c.push(k + '/' + D); opts = opts4(correct, shuffle(c));
      questionHint = 'Each part on the top line is split into ' + m + ' parts on the bottom line. Multiply ' + a + ' by ' + m + '.';
      questionExplanation = a + '/' + b + ' and ' + correct + ' are at the same spot, so they are equivalent.';
    }
  } else if (level === 'words') {
    title = 'Word problem'; let story = '';
    if (skill === 'partOf') {
      // [whole, its parts, what the kid did, word for done parts, word for the rest]
      const things = [['pizza', 'slices', 'ate', 'eaten', 'left'], ['chocolate bar', 'pieces', 'ate', 'eaten', 'left'], ['garden', 'rows', 'planted carrots in', 'planted with carrots', 'not planted yet'], ['pie', 'slices', 'ate', 'eaten', 'left'], ['poster', 'squares', 'colored', 'colored', 'not colored yet']];
      const t = things[rnd(0, things.length - 1)], d = [4, 6, 8, 10, 12][rnd(0, 4)], n = rnd(1, d - 1), k = kid(), left = Math.random() < .5;
      story = k + ' has a ' + t[0] + ' with ' + d + ' equal ' + t[1] + '. ' + k + ' ' + t[2] + ' ' + n + ' of them. What fraction of the ' + t[0] + (left ? ' is ' + t[4] : ' was ' + t[3]) + '?';
      const ans = left ? d - n : n; correct = ans + '/' + d; model = mini(n, d);
      opts = opts4(correct, [(d - ans) + '/' + d, n + '/' + (d - n), d + '/' + ans, (ans + 1 < d ? (ans + 1) + '/' + d : (ans - 1) + '/' + d)]);
      questionHint = 'The whole has ' + d + ' equal parts. How many parts is the question asking about?';
      questionExplanation = (left ? d + ' − ' + n + ' = ' + ans + ' parts are left' : n + ' of the ' + d + ' parts') + ', so the answer is ' + correct + '.';
    } else if (skill === 'compareWords') {
      const P = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [5, 6], [3, 8], [5, 8]];
      let a, b; do { a = P[rnd(0, P.length - 1)]; b = P[rnd(0, P.length - 1)]; } while (a === b);
      const k1 = kid(), k2 = kid(k1), food = ['sandwich', 'pizza', 'bottle of juice', 'bag of popcorn'][rnd(0, 3)];
      story = k1 + ' ' + (food.startsWith('bottle') ? 'drank' : 'ate') + ' ' + a[0] + '/' + a[1] + ' of a ' + food + '. ' + k2 + ' ' + (food.startsWith('bottle') ? 'drank' : 'ate') + ' ' + b[0] + '/' + b[1] + ' of the same size ' + food + '. Who ' + (food.startsWith('bottle') ? 'drank' : 'ate') + ' more?';
      const va = a[0] / a[1], vb = b[0] / b[1]; correct = va > vb ? k1 : vb > va ? k2 : 'They had the same amount';
      opts = [k1, k2, 'They had the same amount']; model = '<div class="compare"><div>' + mini(a[0], a[1]) + '</div><span>?</span><div>' + mini(b[0], b[1]) + '</div></div>';
      const L = a[1] * b[1] / gcd(a[1], b[1]);
      questionHint = 'Compare each fraction to 1/2, or rename both with the bottom number ' + L + '.';
      questionExplanation = a[0] + '/' + a[1] + ' = ' + (a[0] * L / a[1]) + '/' + L + ' and ' + b[0] + '/' + b[1] + ' = ' + (b[0] * L / b[1]) + '/' + L + ', so ' + (correct === 'They had the same amount' ? 'they had the same amount.' : correct + ' had more.');
    } else if (skill === 'addSub' || skill === 'unlikeWords') {
      const add = Math.random() < .5, k = kid(); let a, b, c, d;
      if (skill === 'addSub') { b = d = [4, 5, 6, 8, 10, 12][rnd(0, 5)]; if (add) { a = rnd(1, b - 2); c = rnd(1, b - 1 - a); } else { a = rnd(2, b - 1); c = rnd(1, a - 1); } }
      else { const pairs = [[2, 3], [2, 4], [3, 4], [2, 5], [3, 6], [4, 8], [2, 6], [4, 6]]; const p = pairs[rnd(0, pairs.length - 1)]; b = p[0]; d = p[1]; a = rnd(1, b - 1); c = rnd(1, d - 1); if (!add && a / b <= c / d) { [a, c] = [c, a]; [b, d] = [d, b]; } }
      const den = b * d / gcd(b, d), n = a * den / b + (add ? 1 : -1) * c * den / d;
      if (n <= 0) return newQ3();
      const S = add ? [k + ' walked ' + a + '/' + b + ' of a mile to the park and ' + c + '/' + d + ' of a mile to the store. How far did ' + k + ' walk in all?', k + ' used ' + a + '/' + b + ' cup of flour for pancakes and ' + c + '/' + d + ' cup for cookies. How much flour did ' + k + ' use in all?']
        : [k + ' had ' + a + '/' + b + ' of a pan of brownies. ' + k + ' gave ' + c + '/' + d + ' of the pan to friends. How much of the pan is left?', 'A water jug was ' + a + '/' + b + ' full. ' + k + ' poured out ' + c + '/' + d + ' of the jug. How full is it now?'];
      story = S[rnd(0, 1)]; correct = fractionValue(n, den);
      opts = opts4(correct, [fractionValue(n + 1, den), fractionValue(Math.abs(n - 1) || n + 2, den), (a + (add ? c : -c)) + '/' + (b + d), fractionValue(n + 2, den)]);
      model = '<div class="compare"><div>' + mini(a, b) + '</div><span>' + (add ? '+' : '−') + '</span><div>' + mini(c, d) + '</div></div>';
      questionHint = b === d ? 'The parts are the same size, so ' + (add ? 'add' : 'subtract') + ' the top numbers and keep ' + b + '.' : 'Rename both fractions with the bottom number ' + den + ' first.';
      questionExplanation = a + '/' + b + ' ' + (add ? '+' : '−') + ' ' + c + '/' + d + (b === d ? '' : ' = ' + (a * den / b) + '/' + den + ' ' + (add ? '+' : '−') + ' ' + (c * den / d) + '/' + den) + ' = ' + correct + (n >= den && n % den ? ' (' + mixedText(n, den) + ')' : '') + '.';
    } else {
      const d = [2, 3, 4, 5, 6, 8][rnd(0, 5)], n = rnd(1, d - 1), per = rnd(2, round > 2 ? 9 : 6), total = d * per, k = kid();
      const S = ['There are ' + total + ' students in ' + k + "'s class. " + n + '/' + d + ' of them ride the bus. How many students ride the bus?', k + ' has ' + total + ' stickers and gives away ' + n + '/' + d + ' of them. How many stickers does ' + k + ' give away?', 'A box has ' + total + ' crayons. ' + n + '/' + d + ' of them are blue. How many crayons are blue?'];
      story = S[rnd(0, 2)]; const ans = n * per; correct = String(ans);
      opts = opts4(correct, [String(per), String(total - ans), String(ans + per), String(total - per)]);
      questionHint = 'Split ' + total + ' into ' + d + ' equal groups first. How many are in each group?';
      questionExplanation = total + ' ÷ ' + d + ' = ' + per + ' in each group, and ' + per + ' × ' + n + ' = ' + ans + '.';
    }
    model = '<div class="story">' + esc(story) + '</div>' + model;
  } else {
    if (skill === 'toMixed') {
      const d = [2, 3, 4, 5, 6, 8][rnd(0, 5)]; let n; do { n = rnd(d + 1, d * (round > 2 ? 4 : 3)); } while (n % d === 0);
      const w = Math.floor(n / d), r = n % d; correct = mixedText(n, d); title = 'Write ' + n + '/' + d + ' as a mixed number';
      opts = opts4(correct, [mixedText(n + d, d), mixedText(n + 1, d), mixedText(n - 1, d), (w < d ? r + ' ' + w + '/' + d : ''), mixedText(n + 2, d)]);
      model = '<div class="model-label">' + n + ' pieces, ' + d + ' pieces make one whole</div>';
      questionHint = n + ' ÷ ' + d + ' = ? Remember the remainder.'; questionExplanation = n + ' ÷ ' + d + ' = ' + w + ' remainder ' + r + ', so ' + n + '/' + d + ' = ' + w + ' ' + r + '/' + d + (gcd(r, d) > 1 ? ' = ' + correct : '') + '.';
    } else if (skill === 'toImproper') {
      const d = [2, 3, 4, 5, 6, 8][rnd(0, 5)], w = rnd(1, round > 2 ? 4 : 3); let r; do { r = rnd(1, d - 1); } while (gcd(r, d) > 1);
      const n = w * d + r; correct = n + '/' + d; title = 'Write ' + w + ' ' + r + '/' + d + ' as an improper fraction';
      opts = opts4(correct, [(w * r + d) + '/' + d, (w + r) + '/' + d, n + '/' + (d + w), (n - 1) + '/' + d, (w * d) + '/' + d]);
      questionHint = 'Each whole is ' + d + '/' + d + '. ' + w + ' wholes = ' + (w * d) + '/' + d + '. Then add ' + r + '/' + d + '.';
      questionExplanation = w + ' × ' + d + ' = ' + (w * d) + ', and ' + (w * d) + ' + ' + r + ' = ' + n + ', so ' + w + ' ' + r + '/' + d + ' = ' + correct + '.';
    } else {
      const d = [3, 4, 5, 6, 8][rnd(0, 4)], add = Math.random() < .6; let w1 = rnd(1, 4), r1 = rnd(1, d - 1), w2 = rnd(1, 3), r2 = rnd(1, d - 1);
      let n1 = w1 * d + r1, n2 = w2 * d + r2; if (!add && n1 <= n2) { [w1, r1, w2, r2] = [w2, r2, w1, r1];[n1, n2] = [n2, n1]; } if (!add && n1 === n2) return newQ3();
      const n = add ? n1 + n2 : n1 - n2; correct = mixedText(n, d);
      title = w1 + ' ' + r1 + '/' + d + ' ' + (add ? '+' : '−') + ' ' + w2 + ' ' + r2 + '/' + d; sub = 'Write the answer as a mixed number in simplest form.';
      const nw = add ? w1 + w2 : w1 - w2, nf = add ? r1 + r2 : Math.abs(r1 - r2), naive = !nf ? String(nw) : nf >= d ? '' : (nw ? nw + ' ' : '') + fractionValue(nf, d);
      opts = opts4(correct, [naive, mixedText(n + d, d), mixedText(n + 1, d), mixedText(Math.max(1, n - 1), d), mixedText(n + 2, d)]);
      questionHint = (add ? 'Add' : 'Subtract') + ' the whole numbers, then the fractions. ' + (add ? 'If the fractions make more than one whole, trade ' + d + '/' + d + ' for 1.' : 'If the top fraction is too small, trade 1 whole for ' + d + '/' + d + '.');
      questionExplanation = title + ' = ' + n1 + '/' + d + ' ' + (add ? '+' : '−') + ' ' + n2 + '/' + d + ' = ' + n + '/' + d + ' = ' + correct + '.';
    }
  }
  el('title').textContent = title; el('sub').textContent = sub; el('explain').textContent = 'Need a reminder? Open the worked example above or ask for a hint.';
  el('visual').innerHTML = model + '<div class="choicegrid">' + shuffle(opts).map(v => '<button class="choice' + (v.length > 9 ? ' wide' : '') + '" data-v="' + esc(v) + '">' + esc(v) + '</button>').join('') + '</div>';
  el('visual').querySelectorAll('[data-v]').forEach(b => b.onclick = () => pick(b)); el('selected').textContent = '—'; stat('Choose an answer, then check it.');
}
const _newQ = newQ; newQ = function () { if (NEW3.includes(level)) newQ3(); else _newQ(); };
const _showLesson = showLesson; showLesson = function () {
  if (!NEW3.includes(level)) return _showLesson();
  const x = fractionSkills[level].find(x => x[0] === el('skill').value);
  const pic = level === 'numberline' ? numberLine(1, 4, 3) : level === 'mixed' ? '<div class="model-label">7/4 = 1 3/4 · four fourths make one whole</div>' + mini(4, 4) + mini(3, 4) : '<div class="model-label">8 equal slices · 3 eaten</div>' + mini(3, 8);
  el('lessonText').innerHTML = '<p>' + x[2] + '</p><p><strong>Example:</strong> ' + x[3] + '</p>' + pic; el('lesson').open = true;
};
