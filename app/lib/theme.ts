/*
  The light and dark switch.

  The site follows the visitor's system setting until they use the switch in the
  header. Their choice is then kept in the browser's local storage under
  lascel_theme ("light" or "dark"). It is not a cookie, is never sent to us and
  stays on their device. It is stored only because they asked for it.

  The privacy notice ("Light and dark mode" in app/privacy/page.tsx) describes
  this. Change the two together.
*/

export type Theme = "light" | "dark";

export const themeKey = "lascel_theme";

export function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    // Storage can be blocked (private browsing, strict settings). The switch still works for this page.
  }
}

/**
 * Runs in the page head before anything is drawn, so a stored choice applies
 * from the first paint with no flash of the other mode. Kept tiny and inline:
 * the site loads no scripts from anywhere else.
 */
export const themeScript = `try{var t=localStorage.getItem("${themeKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
