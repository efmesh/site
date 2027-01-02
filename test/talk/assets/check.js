// "Is my radio working?" DEMO. Every radio here is made up; this file makes no network request.
// The answers are the fixed set from the checker design: nothing else can ever come back, and no
// answer carries a location, node ID, message text, neighbour name, signal number or count.
import { LOGO, esc } from "./common.js";

document.getElementById("logo").innerHTML = LOGO;

// Made-up radios. `state` is what a real server lookup would return, and nothing more.
//   heard      another radio heard it over the air (A)
//   connected  only its own uploads, no other radio heard it (B)
//   oneway     it passes others up, nobody hears it (C)
//   dup        more than one radio uses the name (E)
//   nochat     heard, but never on forest-chat (F)
// A name that isn't here answers "not heard" (D), exactly like a radio with sharing off.
const DEMO = [
  { long: "Sparkle Pony", short: "🦄", state: "heard", when: 15 },
  { long: "Glow Stick Gary", short: "GSG", state: "heard", when: 60 },
  { long: "Lonely Lantern", short: "LNT", state: "connected" },
  { long: "Tent Pole Tom", short: "TPT", state: "oneway" },
  { long: "Camp Radio", short: "CR", state: "dup" },
  { long: "Moss Walker", short: "MOSS", state: "nochat" },
];

const norm = (s) => (s || "").normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();

// A real lookup needs BOTH names to match; a wrong short name answers exactly like an unknown radio.
function lookup(long, short) {
  const r = DEMO.find((d) => norm(d.long) === norm(long));
  if (!r) return { state: "none" };
  if (r.state === "dup") return { state: "dup" };
  if (norm(r.short) !== norm(short)) return { state: "none" };
  return r;
}

const WHEN = { 15: "in the last 15 minutes", 60: "in the last hour", 1440: "earlier today" };

const NAMING = `<a href="../docs/2027/settings.html">how to rename your radio</a>`;
const USB = `running <a href="../setup/">setup</a> again (a USB check is coming soon)`;

function answer(r, name) {
  const n = `<strong>${esc(name)}</strong>`;
  switch (r.state) {
    case "heard":
      return { tone: "ok", icon: "✅", title: "Your radio is on the mesh",
        body: `Other radios heard ${n} ${WHEN[r.when] || WHEN[1440]}.`,
        cant: "It can't tell which radios heard it, how far away they were, or whether a message reached one person. To check one person, send them a private message and look for the delivered tick." };
    case "connected":
      return { tone: "warn", icon: "🟡", title: "Connected, but no other radio has heard it yet",
        body: `${n} is switched on and sharing through your phone or Wi-Fi, but no other radio has picked it up over the air today. That's normal if nobody with a radio is near you. Try again outside, or with a friend's radio close by.`,
        cant: "It can't tell whether anyone is near you. At home, or far from the festival, this is what a working radio looks like." };
    case "oneway":
      return { tone: "warn", icon: "🟡", title: "It hears others, but they don't seem to hear it",
        body: `${n} is picking up other radios, but none of them has heard it back. Check the antenna is screwed on tight, and keep the radio up high and out of a bag or pocket.`,
        cant: "It can't tell whether it's the antenna, a bad spot, or just bad timing. Check again in 15 minutes after moving the radio." };
    case "dup":
      return { tone: "warn", icon: "🟡", title: "More than one radio has this name",
        body: `We can't tell which one is yours. Give yours a more unusual name (${NAMING}), then check again in 15 minutes.`,
        cant: "It doesn't say which radios share the name, or whether yours is one of them." };
    case "nochat":
      return { tone: "warn", icon: "🟡", title: "On the mesh, but the forest chat is missing",
        body: `Other radios heard ${n}, but never on the forest-chat channel, so it probably wasn't added. Run <a href="../setup/">setup</a> again, or <a href="../docs/2027/by-hand.html">add it by hand</a>.`,
        cant: "The server only sees the shared channels. It can't check your squad channel or other settings: a USB check for those is coming soon." };
    default:
      return { tone: "none", icon: "⚪", title: "We haven't heard this radio today",
        body: `No radio called ${n} has been heard today. <strong>That doesn't mean it's broken.</strong> Check:
          <ol>
            <li>Both names are spelled exactly as they are on the radio, emoji included.</li>
            <li>The radio is on and set up: try ${USB}.</li>
            <li>Sharing with the EF Mesh map may be off on your radio, or no radio near you has heard it yet.</li>
          </ol>`,
        cant: "Everything. A radio with map sharing turned off looks exactly like this, on purpose, so this page can't be used to find out who turned sharing off." };
  }
}

function card(a) {
  return `<article class="card result ${a.tone}">
    <h2><span aria-hidden="true">${a.icon}</span> ${a.title}</h2>
    <p>${a.body}</p>
    <p class="cant"><strong>What this can't tell you:</strong> ${a.cant}</p>
  </article>`;
}

function pair(r1, n1, r2, n2) {
  const both = r1.state === "heard" && r2.state === "heard";
  const head = both
    ? `<article class="card result ok"><h2><span aria-hidden="true">✅</span> Both radios are on the mesh</h2>
        <p>Other radios heard <strong>${esc(n1)}</strong> and <strong>${esc(n2)}</strong> today.</p>
        <p class="cant"><strong>What this can't tell you:</strong> whether they hear each other directly. We don't read or keep private messages, so we can't see whether one arrived. Send one a private message: a delivered tick means they're reaching each other.</p></article>`
    : `<p class="pairnote">Here's each radio on its own. Both need to be on the mesh before they can reach each other.</p>`;
  return head + (both ? "" : card(answer(r1, n1)) + card(answer(r2, n2)));
}

// Simple demo stand-in for the server's rate limit (10 checks a minute).
const recent = [];
function limited() {
  const now = Date.now();
  while (recent.length && now - recent[0] > 60_000) recent.shift();
  recent.push(now);
  return recent.length > 10;
}

const form = document.getElementById("form");
const out = document.getElementById("answer");
const err = document.getElementById("formerr");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(form);
  const l1 = f.get("long1"), s1 = f.get("short1"), l2 = f.get("long2"), s2 = f.get("short2");
  const two = document.getElementById("two").open && norm(l2);
  let msg = "";
  if (!norm(l1) || !norm(s1)) msg = "Type both names for your radio.";
  else if (two && !norm(s2)) msg = "Type the second radio's short name too.";
  else if (limited()) msg = "That's a lot of checks in a minute. Wait a minute, then try again.";
  err.hidden = !msg; err.textContent = msg;
  if (msg) return;
  out.innerHTML = two ? pair(lookup(l1, s1), l1, lookup(l2, s2), l2) : card(answer(lookup(l1, s1), l1));
  out.querySelector("h2")?.setAttribute("tabindex", "-1");
  out.querySelector("h2")?.focus();
});

document.getElementById("demo-list").innerHTML = DEMO.map((d) => {
  const what = { heard: "heard", connected: "alone, not heard by others", oneway: "hears others, not heard", dup: "name used twice", nochat: "missing forest chat" }[d.state];
  return `<li><strong>${esc(d.long)}</strong>, short name <strong>${esc(d.short)}</strong>: ${what}</li>`;
}).join("") + `<li>Any other name: not heard today</li><li>Two radios: Sparkle Pony 🦄 + Glow Stick Gary GSG</li>`;
