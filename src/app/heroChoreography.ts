/* The numbers behind the opening animation, in one place because two
   components need to agree on them: Hero.tsx draws the wordmark zooming away,
   and App.tsx holds the menu bar back until that zoom has finished.

   The feel is lifted from jarredmcarter.com: the wordmark rushes toward the
   reader, blurs, and fades out, rather than simply scrolling off the top. */

/** Total height of the hero section, in vh. The scrollable span is this minus
 *  the 100vh the sticky panel occupies, so 185 gives 85vh of runway.
 *
 *  Phones get a shorter runway. The wordmark is only as tall as the screen is
 *  wide there, so 85vh of scrolling left a long empty stretch between it and
 *  the lab rat. 150 brings the rat up while LABS is still burning off.
 *
 *  Hero.tsx sets these as Tailwind classes (h-[150svh] sm:h-[185svh]), so if
 *  you change a number, change the class to match. PHONE_MAX_PX is the edge of
 *  Tailwind's `sm` breakpoint. */
export const HERO_SECTION_VH = 185;
export const HERO_SECTION_VH_PHONE = 150;
const PHONE_MAX_PX = 639.98;

/** The hero height (vh) the current screen is using. */
export const heroSectionVh = () =>
  window.matchMedia(`(max-width: ${PHONE_MAX_PX}px)`).matches ? HERO_SECTION_VH_PHONE : HERO_SECTION_VH;

/** Fraction of that runway the wordmark takes to fully dissipate. The tail
 *  that is left over is where the lab rat finishes rising into view, before
 *  the Lab section arrives. */
export const HERO_FADE_END = 0.8;

/** The lab rat fades in across this span of the wordmark's own progress:
 *  starting once the wordmark is half burned off, and fully there just before
 *  it is gone. The rat sits at the bottom of the hero, so it is still below
 *  the fold when the fade begins and scrolls up into view as it completes. */
export const RAT_IN_START = 0.55;
export const RAT_IN_END = 0.95;

/** Clamp to 0..1. */
export const c01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Smoothstep. Eases the zoom in and out so it does not start with a jerk. */
export const smooth = (v: number) => v * v * (3 - 2 * v);

/** Scroll position (px) at which the wordmark has completely dissipated.
 *  App.tsx reveals the menu bar here. */
export const heroDissipatedAt = () =>
  (heroSectionVh() / 100 - 1) * window.innerHeight * HERO_FADE_END;
