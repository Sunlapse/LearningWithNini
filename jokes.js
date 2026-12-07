/* Learn With Nini – riddle jokes. Each kid sees every joke once before any repeats (tracked per kid on this device). */
(function () {
  var J = [
    ["Why was 6 afraid of 7?", "Because 7 8 9!"],
    ["Why did the math book look so sad?", "It had too many problems."],
    ["What do you call a number that can't sit still?", "A roamin' numeral!"],
    ["What did the triangle say to the circle?", "You're pointless!"],
    ["What's a math teacher's favorite place in New York?", "Times Square!"],
    ["Why do plants hate math?", "It gives them square roots!"],
    ["What did the zero say to the eight?", "Nice belt!"],
    ["Why is the obtuse angle always upset?", "Because it's never right!"],
    ["What do you call a friend who loves math?", "A calcu-pal!"],
    ["Why did the two 4s skip lunch?", "They already 8!"],
    ["What tool is best for math?", "Multi-pliers!"],
    ["Why should you never argue with a 90° angle?", "Because it's always right!"],
    ["What did the calculator say to the pencil?", "You can count on me!"],
    ["Why did the student wear glasses in math class?", "To improve di-vision!"],
    ["Which snake is best at math?", "An adder!"],
    ["How do you make the number 7 even?", "Take away the S (seven → even)!"],
    ["What do you get when you divide a pumpkin's circumference by its diameter?", "Pumpkin pi!"],
    ["Why did the fraction go to the doctor?", "It was feeling a little improper."],
    ["What did one fraction say to the other?", "We're equivalent friends forever!"],
    ["Why was the fraction nervous on stage?", "It was afraid of being reduced to tears."],
    ["Why did the clock get sent to the principal?", "It tocked too much!"],
    ["What did the ruler say to the yardstick?", "I'm only 12 inches, but I rule!"],
    ["Why are math books great detectives?", "They always solve the problem."],
    ["How does a penguin build its house?", "Igloos it together!"],
    ["What has hands but can't clap?", "A clock!"],
    ["What has a face and two hands but no arms or legs?", "A clock!"],
    ["What has to be broken before you can use it?", "An egg!"],
    ["What has keys but can't open any doors?", "A piano!"],
    ["What goes up but never comes down?", "Your age!"],
    ["What gets wetter the more it dries?", "A towel!"],
    ["What has many teeth but can't bite?", "A comb!"],
    ["I'm an odd number. Take away one letter and I become even. What number am I?", "Seven!"],
    ["What do you call a dog that does magic?", "A Labracadabrador!"],
    ["Why did the cookie go to the nurse?", "It felt crummy."],
    ["What do you call a bear with no teeth?", "A gummy bear!"],
    ["Why can't a bicycle stand up on its own?", "It's two-tired!"],
    ["What do you call a fish with no eyes?", "A fsh!"],
    ["What did the ocean say to the beach?", "Nothing, it just waved."],
    ["Why did the banana go to the doctor?", "It wasn't peeling well!"],
    ["What do you call a sleeping bull?", "A bulldozer!"],
    ["Why are fish so smart?", "They live in schools!"],
    ["What kind of tree fits in your hand?", "A palm tree!"],
    ["What do you call cheese that isn't yours?", "Nacho cheese!"],
    ["Why did the scarecrow win an award?", "He was outstanding in his field!"],
    ["What do elves learn in school?", "The elf-abet!"],
    ["What's the best snack to eat during math class?", "Pi! (or anything you can divide fairly)"],
    ["How many feet are in a yard?", "It depends on how many people are standing in it!"],
    ["Why did the girl bring a ladder to school?", "She heard the math test had high numbers!"],
    ["What did the 0 say to the 6?", "You've got a nice tail!"],
    ["Why don't you ever play hide and seek with mountains?", "Because they peak!"],
    ["What did the circle say to the square?", "Why are you always so edgy?"],
    ["What kind of meals do math teachers eat?", "Square meals!"],
    ["Why do mathematicians love parks?", "Because of all the natural logs!"],
    ["What's the king of the classroom?", "The ruler!"],
    ["Why did the kid sit on the clock?", "She wanted to be on time!"],
    ["What did the big flower say to the little flower?", "Hi, bud!"],
    ["Where do sheep go for a haircut?", "To the baa-baa shop!"],
    ["What did the left eye say to the right eye?", "Between you and me, something smells!"],
    ["What do you get when you cross a snowman and a vampire?", "Frostbite!"],
    ["What starts with T, ends with T and has T in it?", "A teapot!"],
    ["I have cities but no houses, forests but no trees and water but no fish. What am I?", "A map!"],
    ["The more you take, the more you leave behind. What are they?", "Footsteps!"],
    ["What month has 28 days?", "All of them!"],
    ["If two's company and three's a crowd, what are four and five?", "Nine!"],
    ["What is as big as an elephant but weighs nothing?", "An elephant's shadow!"],
    ["Which weighs more, a pound of feathers or a pound of bricks?", "Neither! They both weigh one pound."],
    ["How can you add 8 eights to get 1,000?", "888 + 88 + 8 + 8 + 8 = 1,000!"],
    ["What three numbers give the same answer whether you add them or multiply them?", "1, 2 and 3! (1 + 2 + 3 = 6 and 1 × 2 × 3 = 6)"],
    ["I am a number. Double me and add 4 and you get 20. What am I?", "8!"],
    ["A farmer has 17 sheep. All but 9 run away. How many are left?", "9!"],
    ["Why did the turkey join the band?", "Because it had the drumsticks!"],
    ["What do you call a pig that does karate?", "A pork chop!"],
    ["Why did the computer go to the doctor?", "It had a virus!"],
    ["What do you call a train carrying bubble gum?", "A chew-chew train!"]
  ].map(function (x) { return { q: x[0], a: x[1] }; });
  var KEY = "lwn-jokes-seen-v1";
  function seen() { try { var s = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(s) ? s : []; } catch (e) { return []; } }
  function next() {
    var s = seen(), left = J.map(function (_, i) { return i; }).filter(function (i) { return s.indexOf(i) < 0; });
    if (!left.length) { s = []; left = J.map(function (_, i) { return i; }); }
    var i = left[Math.floor(Math.random() * left.length)]; s.push(i);
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    return J[i];
  }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  // A riddle card: the question first, the answer after a tap.
  function card(target) {
    if (!target) return;
    var old = target.querySelector(".lwn-joke"); if (old) old.remove();
    var j = next(), d = document.createElement("div"); d.className = "lwn-joke";
    d.innerHTML = '<div class="lwn-joke-h">😂 Joke time!</div><div class="lwn-joke-q">' + esc(j.q) + '</div><div class="lwn-joke-a" hidden>' + esc(j.a) + '</div><button type="button" class="lwn-joke-btn">Tell me! 🤔</button>';
    var b = d.querySelector("button"), shown = false;
    b.onclick = function () {
      if (!shown) { shown = true; d.querySelector(".lwn-joke-a").hidden = false; b.textContent = "Another one! 😂"; try { if (window.fun) fun("right"); } catch (e) {} return; }
      card(target);
    };
    if (!document.getElementById("lwnJokeCss")) {
      var st = document.createElement("style"); st.id = "lwnJokeCss";
      st.textContent = ".lwn-joke{margin:14px 0;padding:16px;border-radius:20px;background:linear-gradient(135deg,#FFF7D6,#FFE9F1);border:2px solid #FFD36B;text-align:center;box-shadow:0 8px 20px rgba(180,120,30,.12)}" +
        ".lwn-joke-h{font:700 15px/1 'Fredoka',system-ui,sans-serif;color:#B7791F;letter-spacing:.04em;margin-bottom:8px}.lwn-joke-q{font:700 21px/1.3 'Fredoka',system-ui,sans-serif;color:#3A2E10}" +
        ".lwn-joke-a{margin-top:10px;font:700 22px/1.3 'Fredoka',system-ui,sans-serif;color:#C2185B;animation:lwnJokePop .35s ease-out}.lwn-joke-btn{margin-top:12px;border:0;border-radius:14px;padding:12px 18px;background:#F59E0B;color:#fff;font:700 18px/1 'Fredoka',system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 0 #C27803}" +
        "@keyframes lwnJokePop{0%{transform:scale(.6);opacity:0}100%{transform:none;opacity:1}}";
      document.head.appendChild(st);
    }
    target.appendChild(d);
  }
  window.LWNJokes = { all: J, next: next, card: card };
})();
