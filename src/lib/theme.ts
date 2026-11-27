export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs before the page is shown (see layout.tsx) so the saved theme is applied
 * immediately, with no flash of the wrong colors. Dark is the default.
 * Kept as a plain string because it runs before React or any bundle loads.
 */
export const themeInitScript = `(function () {
  var c = document.documentElement.classList;
  var t = "dark";
  try { if (localStorage.getItem("${THEME_STORAGE_KEY}") === "light") t = "light"; } catch (e) {}
  c.remove("dark", "light");
  c.add(t);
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
