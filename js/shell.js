// The app frame: sidebar on a laptop, top bar and bottom bar on a phone.
// People choose the apps they use. The rest move under "More apps", so nothing is lost.
import { PARTS, PRESETS, waitingOnUs } from "./model.js";
import { esc, withAs } from "./ui.js";
import { setUpTheme } from "./theme.js";

const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  projects: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M8 5v5M16 5v5"/>',
  clients: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  finance: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  hiring: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M17 5v6M14 8h6"/>',
  sales: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
};
const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const ALL = PARTS.map((p) => p.key);
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

// Which apps does this person use? A ?as=editor link wins, then their saved choice, then everything.
export function chosenApps() {
  const as = new URLSearchParams(location.search).get("as");
  if (as && PRESETS[as]) return { keys: PRESETS[as].apps, name: PRESETS[as].label, preview: true };
  try {
    const saved = JSON.parse(localStorage.getItem("apps"));
    if (Array.isArray(saved)) {
      const keys = ALL.filter((k) => saved.includes(k));
      if (keys.length) {
        const preset = Object.values(PRESETS).find((p) => sameSet(p.apps, keys));
        return { keys, name: preset ? preset.label : "Custom" };
      }
    }
  } catch {}
  return { keys: ALL, name: PRESETS.all.label };
}

export function mountShell({ active = "home" } = {}) {
  const main = document.querySelector("main");
  const { keys, name, preview } = chosenApps();
  const mine = PARTS.filter((p) => keys.includes(p.key));
  const others = PARTS.filter((p) => !keys.includes(p.key));
  const counts = Object.fromEntries(PARTS.map((p) => [p.key, waitingOnUs(p.key)]));

  const badge = (key) =>
    counts[key] ? `<span class="nav__badge" aria-label="${counts[key]} waiting on us">${counts[key]}</span>` : "";
  const link = (p) => `
    <a class="nav__link" href="${esc(withAs(p.href))}" ${p.key === active ? 'aria-current="page"' : ""}>
      ${icon(p.key)}<span>${esc(p.label)}</span>${badge(p.key)}
    </a>`;
  const home = `<a class="nav__link" href="${esc(withAs("index.html"))}" ${active === "home" ? 'aria-current="page"' : ""}>${icon("home")}<span>Home</span></a>`;

  // On a phone the bottom bar holds Home and up to three apps. The rest sit under More.
  const bar = mine.slice(0, 3);
  const inSheet = PARTS.filter((p) => !bar.includes(p));

  // "View as" shows the app for someone who uses fewer apps. It lives in the URL, so a link can be shared.
  const current = preview ? new URLSearchParams(location.search).get("as") : Object.keys(PRESETS).find((k) => sameSet(PRESETS[k].apps, keys));
  const viewAs = (id) => `
    <div class="field nav__as">
      <label class="field__label" for="${id}">View as</label>
      <select class="input" id="${id}" data-view-as>
        ${Object.entries(PRESETS).map(([k, p]) => `<option value="${k}" ${k === current ? "selected" : ""}>${esc(p.label)}</option>`).join("")}
        ${current ? "" : `<option selected>Custom</option>`}
      </select>
    </div>`;

  const shell = document.createElement("div");
  shell.className = "shell";
  shell.innerHTML = `
    <a class="skip" href="#main">Skip to content</a>

    <aside class="nav">
      <a class="nav__brand" href="${esc(withAs("index.html"))}"><span class="nav__mark" aria-hidden="true">W</span>Wyrd In</a>
      ${viewAs("view-as")}
      <nav class="nav__list" aria-label="Your apps">${home}${mine.map(link).join("")}</nav>
      ${others.length ? `
      <details class="nav__more" ${others.some((p) => p.key === active) ? "open" : ""}>
        <summary>More apps <span class="nav__count">${others.length}</span></summary>
        <nav class="nav__list" aria-label="More apps">${others.map(link).join("")}</nav>
      </details>` : ""}
      <div class="nav__foot">
        <button type="button" class="btn btn--line btn--small" data-open="apps-dialog">Choose your apps</button>
        <a class="btn btn--quiet btn--small" href="design-system.html">Design system</a>
        <button type="button" class="btn btn--quiet btn--small" data-theme>Dark theme</button>
      </div>
    </aside>

    <header class="topbar">
      <a class="nav__brand" href="${esc(withAs("index.html"))}"><span class="nav__mark" aria-hidden="true">W</span>Wyrd In</a>
      <button type="button" class="btn btn--quiet btn--small" data-theme>Dark theme</button>
    </header>

    <div class="shell__body" id="shell-body"></div>

    <nav class="tabbar" aria-label="Main">
      <a class="tabbar__link" href="${esc(withAs("index.html"))}" ${active === "home" ? 'aria-current="page"' : ""}>${icon("home")}Home</a>
      ${bar.map((p) => `<a class="tabbar__link" href="${esc(withAs(p.href))}" ${p.key === active ? 'aria-current="page"' : ""}>${icon(p.key)}${esc(p.label)}${counts[p.key] ? `<span class="tabbar__badge" aria-label="${counts[p.key]} waiting on us">${counts[p.key]}</span>` : ""}</a>`).join("")}
      <button type="button" class="tabbar__link" data-open="more-sheet" ${inSheet.some((p) => p.key === active) ? 'aria-current="page"' : ""}>${icon("more")}More</button>
    </nav>

    <dialog id="more-sheet" class="sheet" aria-labelledby="more-title">
      <h2 class="card__title" id="more-title">More</h2>
      ${viewAs("view-as-sheet")}
      <nav class="nav__list" aria-label="Other apps">${inSheet.map(link).join("")}</nav>
      <div class="sheet__actions">
        <button type="button" class="btn btn--line" data-open="apps-dialog">Choose your apps</button>
        <a class="btn btn--quiet" href="design-system.html">Design system</a>
        <form method="dialog"><button class="btn btn--quiet">Close</button></form>
      </div>
    </dialog>

    <dialog id="apps-dialog" class="sheet" aria-labelledby="apps-title">
      <form id="apps-form" method="dialog" class="stack">
        <div>
          <h2 class="card__title" id="apps-title">Choose your apps</h2>
          <p class="t-small t-soft">Hide what you do not use. Hidden apps stay under More apps, so nothing is lost.</p>
        </div>
        <div class="cluster" aria-label="Start from a role">
          ${Object.entries(PRESETS).map(([k, p]) => `<button type="button" class="btn btn--line btn--small" data-preset="${k}">${esc(p.label)}</button>`).join("")}
        </div>
        <div class="stack-s">
          ${PARTS.map((p) => `<label class="check"><input type="checkbox" name="app" value="${p.key}" ${keys.includes(p.key) ? "checked" : ""}> <span>${esc(p.label)}</span></label>`).join("")}
        </div>
        <p class="t-small" id="apps-error" hidden style="color: var(--danger)">Keep at least one app.</p>
        <div class="sheet__actions">
          <button type="submit" class="btn" value="save">Save</button>
          <button type="submit" class="btn btn--quiet" value="cancel" formnovalidate>Cancel</button>
        </div>
      </form>
    </dialog>`;

  document.body.prepend(shell);
  main.id = "main";
  main.classList.add("page");
  shell.querySelector("#shell-body").append(main);

  shell.querySelectorAll("[data-theme]").forEach(setUpTheme);

  // Open dialogs
  shell.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-open]");
    if (opener) {
      shell.querySelectorAll("dialog[open]").forEach((dlg) => dlg.close());
      shell.querySelector(`#${opener.dataset.open}`).showModal();
    }
    const preset = event.target.closest("[data-preset]");
    if (preset) {
      const apps = PRESETS[preset.dataset.preset].apps;
      shell.querySelectorAll('#apps-form input[name="app"]').forEach((box) => { box.checked = apps.includes(box.value); });
      shell.querySelector("#apps-error").hidden = true;
    }
  });

  // Switching "View as" reloads this page with ?as= in the address. It does not change the saved choice.
  shell.addEventListener("change", (event) => {
    const select = event.target.closest("[data-view-as]");
    if (!select || !PRESETS[select.value]) return;
    const url = new URL(location.href);
    url.searchParams.set("as", select.value);
    location.href = url.toString();
  });

  // Save the choice, then reload so the whole frame redraws.
  shell.querySelector("#apps-form").addEventListener("submit", (event) => {
    if (event.submitter?.value !== "save") return;
    const picked = [...shell.querySelectorAll('#apps-form input[name="app"]:checked')].map((box) => box.value);
    if (!picked.length) {
      event.preventDefault();
      shell.querySelector("#apps-error").hidden = false;
      return;
    }
    try { localStorage.setItem("apps", JSON.stringify(picked)); } catch {}
    const url = new URL(location.href);
    url.searchParams.delete("as");
    location.href = url.toString();
  });
}