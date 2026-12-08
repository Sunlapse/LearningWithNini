/* Learn With Nini – winter holiday theme (Christmas and Hanukkah). Turns itself on Dec 1 and off after Jan 1 (Hawaiʻi time).
   Every page: a string of twinkle lights along the top. Homepage: gentle snowfall and a greeting.
   Preview any day with ?holiday=1 (?holiday=0 turns the preview off). Snow is skipped for people who prefer less motion. */
(function () {
  if (window.LWNHoliday) return; window.LWNHoliday = true;
  var day; try { day = new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Honolulu" }).format(new Date()); } catch (e) { day = new Date().toISOString().slice(0, 10); }
  var q = new URLSearchParams(location.search).get("holiday");
  try { if (q === "1") localStorage.setItem("lwn-holiday-preview", "1"); if (q === "0") localStorage.removeItem("lwn-holiday-preview"); } catch (e) {}
  var preview = false; try { preview = localStorage.getItem("lwn-holiday-preview") === "1"; } catch (e) {}
  if (!preview && !(day >= "2026-12-01" && day <= "2027-01-01")) return;
  var home = /^\/(index\.html)?$/.test(location.pathname);
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css = ".lwn-lights{position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);height:14px;z-index:60;pointer-events:none;display:flex;justify-content:space-around;padding:0 6px;background:linear-gradient(#2c5e3a,#2c5e3a) center 3px/100% 2px no-repeat}" +
    ".lwn-lights i{width:8px;height:11px;margin-top:4px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 8px var(--c);animation:lwnTwinkle 1.6s ease-in-out infinite alternate;animation-delay:var(--d)}" +
    "@keyframes lwnTwinkle{from{opacity:.45}to{opacity:1}}" +
    ".lwn-snow{position:fixed;inset:0;pointer-events:none;z-index:59;overflow:hidden}" +
    ".lwn-snow span{position:absolute;top:-30px;color:#8EC3F2;text-shadow:0 0 3px #fff;animation:lwnFall linear infinite;opacity:.75}" +
    "@keyframes lwnFall{to{transform:translate(var(--x),110vh) rotate(260deg)}}" +
    ".lwn-holiday-strip{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px;width:min(1180px,calc(100% - 32px));margin:12px auto 0;padding:11px 16px;border-radius:18px;" +
    "background:linear-gradient(120deg,#C8102E 0%,#A30D25 38%,#1E4FA3 62%,#123A80 100%);color:#fff;font-weight:900;font-size:1rem;text-align:center;box-shadow:0 8px 20px rgba(30,40,90,.18)}" +
    ".lwn-holiday-strip b{color:#FFE08A}.lwn-holiday-strip small{font-weight:800;opacity:.92;font-size:.86rem}" +
    "@media (prefers-reduced-motion:reduce){.lwn-lights i{animation:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function ready(f) { if (document.body) f(); else document.addEventListener("DOMContentLoaded", f); }
  ready(function () {
    // twinkle lights: red, gold, green, blue (Christmas) and blue/white (Hanukkah) together
    var C = ["#FF4D4D", "#FFD23F", "#3DDC84", "#4DA3FF", "#FFFFFF"], L = document.createElement("div"), n = Math.max(10, Math.min(36, Math.round(innerWidth / 34)));
    L.className = "lwn-lights"; L.setAttribute("aria-hidden", "true");
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.style.setProperty("--c", C[i % C.length]); b.style.setProperty("--d", (i % 4) * 0.4 + "s"); L.appendChild(b); }
    document.body.appendChild(L);
    if (!home) return;
    // a greeting on the homepage
    var g = day <= "2026-12-12" ? ["🕎", "Happy Hanukkah!", "Eight nights of lights and math fun"] : day >= "2026-12-24" && day <= "2026-12-26" ? ["🎄", "Merry Christmas!", "Thanks for doing math with Nini this year"] : day >= "2026-12-31" ? ["🎉", "Happy New Year!", "Ready for a brand-new year of math?"] : ["🎄🕎", "Happy Holidays from Nini!", "Snowy math fun all month long"];
    var s = document.createElement("div"); s.className = "lwn-holiday-strip"; s.setAttribute("role", "note");
    // Hanukkah blue and white, Christmas red and green, both together the rest of the season
    s.style.background = g[1] === "Happy Hanukkah!" ? "linear-gradient(120deg,#123A80,#1E5FC8 55%,#4DA3FF)" : g[1] === "Merry Christmas!" ? "linear-gradient(120deg,#B0102A,#C8102E 45%,#1E7A3C)" : g[1] === "Happy New Year!" ? "linear-gradient(120deg,#3B2A8C,#6B4FD8 55%,#C8A23A)" : "linear-gradient(120deg,#C8102E,#A30D25 38%,#1E4FA3 62%,#123A80)";
    s.innerHTML = '<span aria-hidden="true">' + g[0] + '</span> <b>' + g[1] + '</b> <small>' + g[2] + ' ❄️</small>';
    var hero = document.querySelector(".hero-wrap") || document.querySelector("main");
    if (hero && hero.parentNode) hero.parentNode.insertBefore(s, hero);
    // gentle snow (a few flakes, never in the way of taps)
    if (still) return;
    var S = document.createElement("div"); S.className = "lwn-snow"; S.setAttribute("aria-hidden", "true");
    var flakes = innerWidth < 600 ? 14 : 22;
    for (var k = 0; k < flakes; k++) {
      var f = document.createElement("span"); f.textContent = k % 3 ? "❄" : "•";
      f.style.left = Math.random() * 100 + "%"; f.style.fontSize = (k % 3 ? 10 + Math.random() * 12 : 8 + Math.random() * 6) + "px";
      f.style.setProperty("--x", (Math.random() * 80 - 40) + "px"); f.style.animationDuration = (9 + Math.random() * 10) + "s"; f.style.animationDelay = (-Math.random() * 18) + "s";
      S.appendChild(f);
    }
    document.body.appendChild(S);
  });
})();
