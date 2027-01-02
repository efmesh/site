// Shared helpers. No network calls except same-origin fetches of ./data/*.json.
export const LEVELS = ["Quiet", "Normal", "Busy", "Packed"];
export const EF_TZ = "America/Detroit"; // Electric Forest is in Michigan

export async function getJSON(path) {
  const r = await fetch(path, { cache: "no-store" });
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return r.json();
}

export function efTime(iso, opts = { hour: "numeric", minute: "2-digit" }) {
  return new Intl.DateTimeFormat("en-US", { timeZone: EF_TZ, ...opts }).format(new Date(iso));
}

export function ageMinutes(iso, now = Date.now()) {
  return Math.round((now - new Date(iso).getTime()) / 60000);
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

export function chip(level) {
  const L = LEVELS.includes(level) ? level : "Quiet";
  return `<span class="chip ${L}">${L}</span>`;
}

export function meter(level) {
  const k = Math.max(0, LEVELS.indexOf(level)) + 1;
  return `<span class="meter" aria-hidden="true">${LEVELS.map((_, i) => `<i class="${i < k ? "on " + level : ""}"></i>`).join("")}</span>`;
}

let tipEl;
export function tip(html, x, y) {
  if (!tipEl) { tipEl = document.createElement("div"); tipEl.className = "tip"; tipEl.setAttribute("role", "status"); document.body.append(tipEl); }
  if (html == null) { tipEl.style.display = "none"; return; }
  tipEl.innerHTML = html;
  tipEl.style.display = "block";
  const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
  tipEl.style.left = Math.max(6, Math.min(innerWidth - w - 6, x + 12)) + "px";
  tipEl.style.top = Math.max(6, y - h - 12 < 6 ? y + 16 : y - h - 12) + "px";
}

export const svgNS = "http://www.w3.org/2000/svg";
export function el(name, attrs = {}, parent) {
  const e = document.createElementNS(svgNS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.append(e);
  return e;
}

export const LOGO = `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 21v-3H4l4-5H5l4-5H7l5-6 5 6h-2l4 5h-3l4 5h-7v3z"/></svg>`;
