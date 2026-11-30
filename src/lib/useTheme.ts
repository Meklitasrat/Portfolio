"use client";

import { useSyncExternalStore } from "react";
import type { Theme } from "./theme";

// The theme lives in one place: the class on <html>. This hook watches that
// class, so anything using it always matches what's on screen.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getTheme = (): Theme =>
  document.documentElement.classList.contains("light") ? "light" : "dark";
const getServerTheme = (): Theme | null => null; // unknown until the browser runs

/** "dark" | "light" in the browser, null during server render. */
export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme, getServerTheme);
}
