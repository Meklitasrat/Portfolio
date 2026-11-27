export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> while the HTML is still loading (see layout.tsx), before anything is painted.
 * 1. Applies the saved theme (dark by default), so there's no flash of the wrong colors.
 * 2. Adds `motion-ok` unless the visitor asked their OS for reduced motion. CSS uses it to
 *    hide elements that GSAP will reveal; without JS or with reduced motion, nothing is hidden.
 * Kept as a plain string because it runs before React or any bundle loads.
 */
export const headInitScript = `(function () {
  var c = document.documentElement.classList;
  var t = "dark";
  try { if (localStorage.getItem("${THEME_STORAGE_KEY}") === "light") t = "light"; } catch (e) {}
  c.remove("dark", "light");
  c.add(t);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) c.add("motion-ok");
})();`;

export function applyTheme(theme: Theme) {
  const classes = document.documentElement.classList;
  classes.remove("dark", "light");
  classes.add(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode / storage disabled: the theme still applies, it just isn't remembered.
  }
}
