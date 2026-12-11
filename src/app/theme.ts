/* Light mode, bolted onto a site that was written dark-first.

   Rather than rewrite every component as light-with-dark-overrides, the dark
   palette stays the unprefixed default and light is a `light:` variant defined
   in tailwind.css. So `bg-zinc-900 light:bg-white` reads as "dark, or white
   in light mode".

   Which one a reader sees: the theme they picked with the switch, else their
   device's own light or dark setting (Jarred, December 11, 2026; before that
   the site was dark for everyone who hadn't picked light). The class lives on
   <html>. index.html puts it there before React mounts, so nobody sees a
   flash of the wrong theme first. */

export type Theme = 'dark' | 'light';

/** Shared with the inline script in index.html and the light version of the
 *  homepage (src/light/page.ts). Change all three together. */
export const THEME_STORAGE_KEY = 'retraclabs-theme';

const DEVICE_QUERY = '(prefers-color-scheme: light)';

/** The theme the reader picked with the switch, if they picked one. */
export const readStoredTheme = (): Theme | null => {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    // Private browsing, or storage blocked entirely: no choice to read.
    return null;
  }
};

/** The device's own setting. A browser that can't say counts as dark. */
export const deviceTheme = (): Theme => (window.matchMedia?.(DEVICE_QUERY).matches ? 'light' : 'dark');

/** What the page shows: the reader's choice, else the device's. */
export const currentTheme = (): Theme => readStoredTheme() ?? deviceTheme();

/** Puts a theme on the page without remembering it. */
const showTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.toggle('light', theme === 'light');
  // Tells the browser which way to render form controls, scrollbars, and the
  // canvas behind the page.
  root.style.colorScheme = theme;
};

/** The switch: shows the theme, and remembers it as the reader's choice
 *  across pages, visits, and the light version. Picking the one the device
 *  already uses forgets the choice instead, so the site goes back to
 *  following the device: a two-way switch with a way back to "automatic". */
export const applyTheme = (theme: Theme) => {
  showTheme(theme);
  try {
    if (theme === deviceTheme()) window.localStorage.removeItem(THEME_STORAGE_KEY);
    else window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Not being able to remember the choice is survivable; failing is not.
  }
};

/** Keeps the page in step when the device changes between light and dark
 *  (at sunset, say), for a reader who hasn't picked a theme. Calls `onChange`
 *  with the new one, and returns a function that stops listening. */
export const followDevice = (onChange: (theme: Theme) => void) => {
  const query = window.matchMedia?.(DEVICE_QUERY);
  if (!query) return () => {};
  const listener = () => {
    if (readStoredTheme()) return;
    const theme = deviceTheme();
    showTheme(theme);
    onChange(theme);
  };
  // Safari before 14 has only the older addListener.
  if (query.addEventListener) query.addEventListener('change', listener);
  else query.addListener(listener);
  return () => {
    if (query.removeEventListener) query.removeEventListener('change', listener);
    else query.removeListener(listener);
  };
};
