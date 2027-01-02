// "Why can't I talk?" troubleshooter. Runs entirely in the page with no fetches: stage busy levels
// are not on the public website (owner, 12-22). The EF Mesh app works them out on the phone from the
// radios it hears (efmesh-app spec/BUSY.md). The mesh bot that answered "busy" DMs is on hold for 2027
// (it needs an internet-connected node on site), so no step here sends people to it. Answers stay in memory.
import { LOGO } from "./common.js";

document.getElementById("logo").outerHTML = LOGO;
const $ = (id) => document.getElementById(id);
const SETUP = "/test/setup";
const setupLink = (why) => `<a class="setup-link" href="${SETUP}">Open the checker at efmesh.com/setup</a><br><small>${why} Needs Chrome or Edge on a computer and a USB cable. iPhone-only? Use the app steps above.</small>`;

const STEPS = [
  {
    id: "preset", title: "Preset and region",
    q: "Does your node say Medium Range - Fast, United States?",
    where: "App: tap your node → Radio Configuration → LoRa. Look at <b>Preset</b>, <b>Region</b> and <b>Frequency Slot</b>.",
    fix: `<p>Everyone at EF is on <b>Medium Range - Fast</b>, region <b>United States</b>, frequency slot <b>0</b>. Anything else is a different radio station.</p>
      <ul><li><b>Long Range - Turbo</b> (or <code>LongTurbo</code>): new nodes on firmware 2.8 can start here if the region was set on the device's own screen. It can't hear Medium Range - Fast at all.</li>
      <li><b>Region unset:</b> the node won't transmit. Another country: wrong frequencies.</li></ul>
      <ol><li>Set <b>Preset</b> to <code>Medium Range - Fast</code> and <b>Region</b> to <code>United States</code>.</li>
      <li>Set <b>Frequency Slot</b> to <code>0</code>.</li><li>Tap <b>Save</b> and wait for the reboot.</li></ol>
      ${setupLink("It reads your preset and region and fixes both in one click.")}`,
  },
  {
    id: "ch0", title: "Channel 0",
    q: "Is channel 0, the first one, blank?",
    where: "App: Channels. Your phone shows a label for a blank channel, and that's fine: iPhone says \"Primary channel\", Android says \"MediumFast\".",
    fix: `<p>If someone <b>typed</b> a name like <code>Primary</code> or <code>Forest</code>, that's a different channel and you won't hear the mesh on it.</p>
      <ol><li>Clear channel 0's name so it's empty. If the app won't allow that, type exactly <code>MediumFast</code>.</li>
      <li>Leave <b>position off</b> on channel 0 (see the slot-order check).</li><li>Save.</li></ol>
      <p>Quicker: re-scan the EF QR code. It sets preset, region and channels in one go.</p>
      ${setupLink("It checks channel 0 for you.")}`,
  },
  {
    id: "squad", title: "Squad name and key",
    q: "Do you and your friend have the exact same squad name and key?",
    where: "Check on both phones: Channels → your squad. Same name, capitals included, and the same key.",
    fix: `<p>A squad is its name <b>and</b> its key. <code>TacoTuesday</code> and <code>tacotuesday</code> are two different squads, and one wrong character in the key means you can't read each other.</p>
      <ol><li>Ask your friend to share the squad: <b>Channels → Share</b>, tick <b>only</b> the squad channel, show you the QR.</li>
      <li>Scan it and choose <b>Add</b>, not Replace.</li>
      <li>Still on <code>chgme-squad</code>, the sample from the EF QR? Everyone has that key. Delete it and make or join a real squad.</li></ol>
      ${setupLink("Paste the squad name and key; it warns if the name only differs by capitals.")}
      <p><a href="/test/docs/2027/squad.html">More on squads</a></p>`,
  },
  {
    id: "order", title: "Slot order (the Add-QR trap)",
    q: "Is your squad above forest-chat in your channel list, with chgme-squad gone?",
    where: "App: Channels. Read the list top to bottom. Typical sign of this problem: friends can message you but can't see where you are.",
    fix: `<p>On standard firmware, your node sends its automatic position to <b>only one channel: the first one with position on</b>. Scanning a squad QR with <b>Add</b> puts the squad at the <b>bottom</b>. If <code>forest-chat</code> or <code>chgme-squad</code> sits above it, your location goes there and your squad gets nothing automatic.</p>
      <ol><li>Delete <code>chgme-squad</code> if you still have it.</li>
      <li>Keep <b>position off on channel 0</b>. Turning it on sends your location to the public channel instead of your squad.</li>
      <li>Move your squad up to slot 1. The phone apps don't make that easy, so the checker does it.</li></ol>
      ${setupLink("It spots a squad below forest-chat and moves it up in one click.")}
      <p class="muted">On the EF firmware this is handled for you: your most precise channel (your squad) always gets your location, wherever it sits.</p>`,
  },
  {
    id: "hops", title: "Hop limit",
    q: "Is your hop limit 3?",
    where: "App: Radio Configuration → LoRa → <b>Hop Limit</b> (some apps call it Max Hops).",
    fix: `<p>The hop limit is how many times other nodes may pass your message on. The EF setting is <b>3</b>.</p>
      <ul><li><b>0 or 1:</b> your messages die close to you.</li>
      <li><b>More than 3:</b> doesn't help in a crowd. It clogs the air for everyone, so your messages get lost too.</li>
      <li>Very old firmware (before 2.7) may not be heard by newer nodes at all. Update first.</li></ul>
      <ol><li>Set <b>Hop Limit</b> to <code>3</code>. Save.</li></ol>
      ${setupLink("It checks the hop limit and your firmware version.")}`,
  },
  {
    id: "pki", title: "First DM fails (error 35)",
    q: "Did a direct message fail with \"PKI_UNKNOWN_PUBKEY\", error 35, or a message about an unknown public key?",
    yes: "Yes, I saw that", no: "No, not that",
    invert: true,
    where: "This shows on a direct message (DM) to one person, often the very first one to someone new.",
    fix: `<p>Direct messages are locked to the other node's own key, which nodes learn from each other's node info. Two nodes that have never swapped node info can't read each other's DMs yet. We saw exactly this on the bench between firmware 2.8 and 2.7: the DM arrived but couldn't be read.</p>
      <ol><li><b>Wait a minute or two</b>, then send again. Nodes share node info on their own schedule.</li>
      <li>Check that each of you shows up in the other's node list.</li>
      <li>Meanwhile, use your <b>squad channel</b>. It doesn't need the swap.</li></ol>`,
  },
  {
    id: "range", title: "Range and terrain",
    q: "Are you in the open, with your node held up and not buried in a pocket?",
    where: "Radio range drops a lot in trees, in crowds, and next to your body.",
    fix: `<p>These radios like a clear line between nodes. Wet leaves, hills and people (we're mostly water) soak up the signal. In the trees or a packed crowd, range can drop to a few hundred meters.</p>
      <ol><li>Hold your node <b>above your head</b>, or clip it high on the outside of a bag.</li>
      <li>Step out of the thick trees into a clearing or onto a path.</li>
      <li>Move toward the person you're trying to reach, or toward a camp with a gateway.</li>
      <li>Check the battery. A dying node transmits weakly or not at all.</li></ol>`,
  },
  {
    id: "busy", title: "Mesh congestion",
    q: "Is the stage near you Quiet or Normal right now?",
    where: `Not sure? In the EF Mesh app, tap <b>How busy?</b> on the map. Your phone works out each stage's level from the radios your node hears: Quiet, Normal, Busy or Packed, or Not sure when too few radios are near. Nothing is sent. The standard Meshtastic app has no busy levels: if messages are slow near a stage, assume it's busy.`,
    fix: `<p>Around a busy stage, hundreds of nodes share one radio channel. Messages queue up, collide and sometimes get lost. Sending again and again makes it worse for everyone.</p>
      <ol><li>Send <b>once</b>, keep it short, and wait 1–2 minutes before trying again.</li>
      <li>Step away from the thickest part of the crowd.</li>
      <li>Don't speed up your position or telemetry settings. The EF settings are already tuned for a crowd.</li>
      <li>Plan a meeting spot before the set, near the edge of the crowd.</li></ol>`,
  },
  {
    id: "check", title: "Does anyone hear you?",
    q: "Do other radios show up in your node list as heard in the last few minutes?",
    where: "App: open the node list (Nodes) and look at when each radio was last heard. At EF, near a stage or a camp, you should see many radios heard minutes ago.",
    fix: `<p>If no one shows up as recently heard, your node isn't on the Forest mesh yet. Go back to <a href="#preset" data-go="preset">preset and region</a> and <a href="#ch0" data-go="ch0">channel 0</a>, then <a href="#range" data-go="range">range</a>.</p>
      <p><b>Lots of radios, but your friend can't see you?</b> The mesh hears you fine. The problem is between you and your friend: go back to <a href="#squad" data-go="squad">squad name and key</a> and <a href="#order" data-go="order">slot order</a>.</p>
      ${setupLink("It reads your whole setup and flags anything off.")}`,
  },
];

const state = { i: 0, res: {} };   // res[id] = "ok" | "fixed" | "skip"
function busyExample() {
  return `<div class="card example">
    <div class="bubble"><span class="who">EF Mesh app: How busy are the stages?</span>Stage A: Packed<br>Stage B: Normal<br>Stage C: Not sure</div>
    <small class="muted">Example, made-up stages. It's a guess made on your phone from the radios that share their location, so it works best
    once your node has been on for a few minutes. Busy or Packed near you? Expect slow messages: see the fix below.</small></div>`;
}

function renderProgress() {
  $("progress").innerHTML = STEPS.map((s, i) => `<i class="${i === state.i ? "cur" : state.res[s.id] === "fixed" ? "fix" : state.res[s.id] ? "done" : ""}"></i>`).join("");
}

async function render() {
  renderProgress();
  $("back").disabled = state.i === 0;
  if (state.i >= STEPS.length) return renderSummary();
  const s = STEPS[state.i];
  const box = $("stepbox");
  const extra = s.id === "busy" ? busyExample() : "";
  box.innerHTML = `
    <div class="stepnum">Check ${state.i + 1} of ${STEPS.length}</div>
    <h2>${s.title}</h2>
    <p class="q">${s.q}</p>
    <p class="where">${s.where}</p>
    ${extra}
    <div class="btn-row" id="answer">
      <button class="btn primary" type="button" data-a="good">${s.yes ?? "Yes"}</button>
      <button class="btn" type="button" data-a="bad">${s.no ?? "No / not sure"}</button>
    </div>
    <div class="fix" id="fix" hidden>${s.fix}
      <div class="btn-row">
        <button class="btn primary" type="button" data-a="fixed">Fixed it, try talking again</button>
        <button class="btn" type="button" data-a="skip">Still stuck, next check</button>
      </div></div>`;
  box.querySelector("h2").setAttribute("tabindex", "-1");
  box.querySelector("h2").focus({ preventScroll: true });
}

function renderSummary() {
  const rows = STEPS.map((s) => {
    const r = state.res[s.id];
    const tag = r === "ok" ? `<span class="tag ok">looked fine</span>` : r === "fixed" ? `<span class="tag fixed">fixed</span>` : `<span class="tag skip">still open</span>`;
    return `<li><a href="#${s.id}" data-go="${s.id}">${s.title}</a>${tag}</li>`;
  }).join("");
  const fixed = Object.values(state.res).filter((r) => r === "fixed").length;
  const nextOpen = STEPS.findIndex((s) => !state.res[s.id]);
  $("stepbox").innerHTML = `
    <h2 tabindex="-1">That's every check</h2>
    <p>${fixed ? `You fixed ${fixed} thing${fixed > 1 ? "s" : ""}. Give it a couple of minutes, then try a message.` : "Everything looked right."}</p>
    <ul class="summary">${rows}</ul>
    ${nextOpen >= 0 ? `<div class="btn-row"><button class="btn primary" type="button" data-go="${STEPS[nextOpen].id}">Keep checking: ${STEPS[nextOpen].title}</button></div>` : ""}
    <p><b>Still can't talk?</b></p>
    <ul><li>Plug your node into a computer and run the <a href="${SETUP}">checker at efmesh.com/setup</a>. It reads every setting at once.</li>
    <li>Re-scan the EF QR code. It resets preset, region and channels. You'll need to add your squad again after.</li>
    <li>Ask in the EF Discord thread, or find an EF Mesh volunteer.</li></ul>`;
  $("stepbox").querySelector("h2").focus({ preventScroll: true });
}

function answer(a) {
  const s = STEPS[state.i];
  // "invert": for the error-35 step, "Yes" means the problem is present.
  const good = s.invert ? a === "bad" : a === "good";
  if (a === "good" || a === "bad") {
    if (good) { state.res[s.id] = "ok"; next(); }
    else { $("fix").hidden = false; $("answer").hidden = true; $("fix").scrollIntoView({ behavior: "smooth", block: "start" }); }
    return;
  }
  state.res[s.id] = a === "fixed" ? "fixed" : "skip";
  if (a === "fixed") { state.i = STEPS.length; render(); return; }  // fixed: go to summary, offer to retest
  next();
}
function next() { state.i++; history.replaceState(null, "", "#" + (STEPS[state.i]?.id ?? "done")); render(); }
function go(id) { const i = STEPS.findIndex((s) => s.id === id); if (i >= 0) { state.i = i; history.replaceState(null, "", "#" + id); render(); scrollTo({ top: 0 }); } }

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (b) return answer(b.dataset.a);
  const g = e.target.closest("[data-go]");
  if (g) { e.preventDefault(); go(g.dataset.go); }
});
$("back").addEventListener("click", () => { state.i = Math.max(0, Math.min(state.i, STEPS.length) - 1); render(); });
$("restart").addEventListener("click", () => { state.i = 0; state.res = {}; history.replaceState(null, "", "#"); render(); });

// Static "all checks" view: works with no clicking, and for anyone who wants to skim.
$("all").innerHTML = STEPS.map((s, i) => `<div class="card"><h3>${i + 1}. ${s.title}</h3><p><b>${s.q}</b></p><p class="where">${s.where}</p>${
  s.id === "busy" ? busyExample() : ""}${s.fix}</div>`).join("");

const start = STEPS.findIndex((s) => "#" + s.id === location.hash);
if (start > 0) state.i = start;
render();
