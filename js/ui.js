// Builds the design system components as HTML. Screens call these instead of writing their own markup.
import { WAIT_LABEL, daysUntil, fmtDate, fmtTime } from "./data.js";
import { PARTS } from "./model.js";

export const esc = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// While previewing another person's view (?as=editor), keep it when moving between pages.
export function withAs(href) {
  const as = new URLSearchParams(location.search).get("as");
  if (!as || !href) return href;
  return href + (href.includes("?") ? "&" : "?") + "as=" + encodeURIComponent(as);
}

// Status tag: who has the ball.
export function tag(waitingOn) {
  if (!waitingOn) return "";
  const kind = waitingOn === "us" ? "tag--us" : "tag--client";
  return `<span class="tag ${kind}">${esc(WAIT_LABEL[waitingOn])}</span>`;
}

function whenOf(item) {
  if (item.done) return { big: fmtDate(item.due, { day: "numeric", month: "short" }), small: "closed" };
  if (item.at) {
    const ago = -daysUntil(item.at);
    return ago <= 0 ? { big: "Today", small: fmtTime(item.at) } : { big: `${ago}d`, small: "ago" };
  }
  const n = daysUntil(item.due);
  if (n < 0) return { big: `${-n}d`, small: "late" };
  if (n === 0) return { big: "Today", small: "due" };
  return { big: fmtDate(item.due, { weekday: "short" }), small: fmtDate(item.due) };
}

// The tag at the end of a row: done, a plain label, or who has the ball.
function endTag(item) {
  if (item.done) return `<span class="tag tag--ok">${esc(item.doneLabel ?? "Done")}</span>`;
  if (item.tagLabel) return `<span class="tag">${esc(item.tagLabel)}</span>`;
  return tag(item.waitingOn);
}

// Table row.
export function row(item, { showPart = false } = {}) {
  const w = whenOf(item);
  const who = item.side ?? item.waitingOn;
  const side = who ? (who === "us" ? "row--us" : "row--client") : "";
  const cls = ["row", side, item.late ? "row--late" : ""].filter(Boolean).join(" ");
  const inner = `
    <span class="row__when">${esc(w.big)}<small>${esc(w.small)}</small></span>
    <div class="row__main">
      <div class="row__title">${esc(item.title)}</div>
      <div class="row__meta">${showPart ? `<span class="t-strong">${esc(PARTS.find((p) => p.key === item.part).label)}</span> \u00B7 ` : ""}${item.needs ? esc(item.needs) + " \u00B7 " : ""}${esc(item.sub)}</div>
    </div>
    <div class="row__end">${endTag(item)}</div>`;
  return item.href
    ? `<a class="${cls}" href="${esc(withAs(item.href))}">${inner}</a>`
    : `<div class="${cls}">${inner}</div>`;
}

export const rows = (list, opts) => `<div class="rows">${list.map((item) => row(item, opts)).join("")}</div>`;

// Empty state.
export function empty({ title, text, action }) {
  return `<div class="empty"><h2 class="empty__title">${esc(title)}</h2><p class="empty__text">${esc(text)}</p>${action ?? ""}</div>`;
}

// Alert. kind: "", "warn", "danger" or "ok".
export function alert({ kind = "", icon = "i", title, text = "", action = "" }) {
  return `<div class="alert ${kind ? "alert--" + kind : ""}" ${kind === "danger" ? 'role="alert"' : ""}>
    <span class="alert__icon" aria-hidden="true">${icon}</span>
    <div><div class="alert__title">${esc(title)}</div>${text ? `<div class="alert__text">${esc(text)}</div>` : ""}</div>${action ? `<div class="alert__action">${action}</div>` : ""}</div>`;
}