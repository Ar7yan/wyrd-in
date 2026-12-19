// Light and dark theme. Follows the device until the person picks one, then remembers it.
const root = document.documentElement;

const isDark = () =>
  (root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";

export function setUpTheme(button) {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch {}
  const label = () => { button.textContent = isDark() ? "Light theme" : "Dark theme"; };
  label();
  document.addEventListener("themechange", label);
  button.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    label();
    document.dispatchEvent(new Event("themechange"));
  });
}