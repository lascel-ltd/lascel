"use client";

import { storeTheme, type Theme } from "../lib/theme";

/*
  The light and dark switch in the header. The page starts in the visitor's
  system setting, or in the choice they made here before (see app/lib/theme.ts
  and the script in app/layout.tsx). Both labels are in the page; the CSS shows
  the one that names the other mode, so the button is right from the first
  paint and never waits for React.
*/

function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle() {
  function toggle() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    storeTheme(next);
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="theme-label-to-dark">Dark mode</span>
      <span className="theme-label-to-light">Light mode</span>
    </button>
  );
}
