// Accessible tabs. Markup: a .tabs[role=tablist] of button.tab[role=tab][aria-controls], plus .tabpanel elements.
export function initTabs(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];

  function select(tab, focus = false) {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      root.querySelector(`#${t.getAttribute("aria-controls")}`).hidden = !on;
    }
    if (focus) tab.focus();
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => select(tab)));
  root.querySelector('[role="tablist"]').addEventListener("keydown", (event) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(tabs[next], true);
  });

  select(tabs.find((t) => t.getAttribute("aria-selected") === "true") ?? tabs[0]);
}