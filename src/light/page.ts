/* The light version of the homepage: /light/ in English and /light/es/ in
   Spanish. One small static page per language, for anyone whose connection
   can't load the full site: the shipped apps with their App Store links, then
   what's still in the lab. index.html offers it ("Loading Slowly?") when the
   app hasn't drawn anything three seconds into a visit.

   No React and no Tailwind: plain HTML and CSS, the pixel font for labels,
   96px app icons, and one small script for the theme switch (and, on
   retraclabs.co only, analytics). It is rendered from the homepage's own data
   (projects.ts, projects.es.ts, mission.ts, accents.ts, strings.ts) by the
   light-pages plugin in vite.config.ts, at every build and on request in
   `npm run dev`, so it can't fall out of date.

   See MAINTAINING.md → "The Light Version". */

import { projects, isAnnounced, isMacOnly, isShipped, platformsOf, type Project } from '../app/data/projects';
import { ACCENTS } from '../app/data/accents';
import { LANGUAGES, type Language } from '../app/data/languages';
import { MISSION_IN } from '../app/data/mission';
import { localizeProject, type FallbackField } from '../app/i18n/projects';
import { hashFor } from '../app/i18n/route';
import { STRINGS } from '../app/i18n/strings';
import { THEME_STORAGE_KEY } from '../app/theme';

/** Where each language's page is. The plugin writes `<path>index.html`. */
export const LIGHT_PATHS: Record<Language, string> = { en: '/light/', es: '/light/es/' };

export type LightAssets = {
  /** A project's icon, at the 96px this page shows at 48. */
  icon: (project: Project) => string | undefined;
  /** The pixel font's address. */
  font: string;
  /** Cloudflare Web Analytics' token, read from index.html. Left out in
   *  development; the script only ever sends from retraclabs.co. */
  analyticsToken?: string;
};

/* The order (Jarred, December 11, 2026): the shipped apps as the Instagram bio
   lists them, then Get On The Rug, shipped but kept last of them, then what's
   still in the lab, in the homepage's own order. An app that ships later lands
   after the first three until it's given a place here. */
const SHIPPED_FIRST = ['apunte', 'amparo', 'retazo'];
const SHIPPED_LAST = ['get-on-the-rug'];

const rank = (project: Project) => {
  const first = SHIPPED_FIRST.indexOf(project.slug);
  if (first >= 0) return first;
  const last = SHIPPED_LAST.indexOf(project.slug);
  if (last >= 0) return 10_000 + last;
  return 1_000 + projects.indexOf(project);
};

/* Each accent's text color, dark theme then light, read from its classes in
   accents.ts ('text-pink-400 light:text-pink-700'), so the page follows any
   change there. These are the shades those classes use. A new one has to be
   added here; until it is, the build stops and says which. */
const TAILWIND: Record<string, string> = {
  'pink-400': '#f472b6', 'pink-700': '#be185d',
  'cyan-400': '#22d3ee', 'cyan-700': '#0e7490',
  'emerald-400': '#34d399', 'emerald-700': '#047857',
  'sky-400': '#38bdf8', 'sky-700': '#0369a1',
  'purple-400': '#c084fc', 'purple-700': '#7e22ce',
  'green-400': '#4ade80', 'green-800': '#166534',
  'orange-400': '#fb923c', 'orange-700': '#c2410c',
  'amber-700': '#b45309',
  'fuchsia-400': '#e879f9', 'fuchsia-700': '#a21caf',
};

const color = (shade: string | undefined, project: Project) => {
  const value = shade?.match(/^\[(#[0-9a-f]{3,8})\]$/i)?.[1] ?? (shade ? TAILWIND[shade] : undefined);
  if (!value) {
    throw new Error(
      `src/light/page.ts has no color for ${project.slug}'s accent, "${project.accent}" (${shade}). Add the shade to TAILWIND.`,
    );
  }
  return value;
};

/** The two CSS variables the page colors a project's labels with. */
const accent = (project: Project) => {
  const classes = ACCENTS[project.accent]?.text ?? '';
  const dark = classes.match(/(?:^|\s)text-(\S+)/)?.[1];
  const light = classes.match(/\blight:text-(\S+)/)?.[1] ?? dark;
  return `--ad:${color(dark, project)};--al:${color(light, project)}`;
};

/* The site's zinc palettes, and the RETRAC LABS gradient, deepened in light
   mode so it still reads on a pale page. */
const DARK = {
  bg: '#09090b', card: '#18181b', line: '#3f3f46', text: '#fafafa', muted: '#a1a1aa',
  btn: '#fafafa', 'on-btn': '#09090b', shade: '#a1a1aa',
  g1: '#e879f9', g2: '#ec4899', g3: '#f36d6a', g4: '#fb923c',
};
const LIGHT = {
  bg: '#f4f4f5', card: '#fff', line: '#d4d4d8', text: '#18181b', muted: '#52525b',
  btn: '#18181b', 'on-btn': '#fafafa', shade: '#52525b',
  g1: '#c026d3', g2: '#db2777', g3: '#e23f42', g4: '#ea580c',
};

const vars = (palette: Record<string, string>) =>
  Object.entries(palette).map(([name, value]) => `--${name}:${value}`).join(';');

/** A one-pixel outline, so the white lab rat shows on a light page. */
const OUTLINE = ['1px 0', '-1px 0', '0 1px', '0 -1px'].map((offset) => `drop-shadow(${offset} 0 #18181b)`).join(' ');

/** A pixel-art border: four hard shadows, no blur, so the corners stay notched. */
const pixelBorder = (width: number, colorValue: string) =>
  `0 -${width}px 0 0 ${colorValue},0 ${width}px 0 0 ${colorValue},-${width}px 0 0 0 ${colorValue},${width}px 0 0 0 ${colorValue}`;

/** An app icon's corners, cut in 4px steps. */
const ICON_CORNERS =
  'polygon(8px 0,40px 0,40px 4px,44px 4px,44px 8px,48px 8px,48px 40px,44px 40px,44px 44px,40px 44px,40px 48px,' +
  '8px 48px,8px 44px,4px 44px,4px 40px,0 40px,0 8px,4px 8px,4px 4px,8px 4px)';

const PIXEL_FONT = 'Pix,ui-monospace,"SF Mono",Menlo,Consolas,monospace';

const css = (font: string) => {
  /* Light mode is the visitor's choice (a class themeBoot puts on <html>
     before the page draws), or else the device's own setting. */
  const light =
    `&{${vars(LIGHT)};color-scheme:light}` +
    '& .app,& .lab li{--a:var(--al)}' +
    `& .rat{filter:${OUTLINE}}` +
    '& .theme .sun{display:none}& .theme .moon{display:block}';

  return [
    `@font-face{font-family:Pix;src:url(${font}) format("woff2");font-display:swap}`,
    `:root{${vars(DARK)};color-scheme:dark}`,
    light.replace(/&/g, ':root.light'),
    `@media (prefers-color-scheme:light){${light.replace(/&/g, ':root:not(.dark)')}}`,
    '*{box-sizing:border-box}',
    'body{margin:0;background:var(--bg);color:var(--text);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-text-size-adjust:100%}',
    '.wrap{max-width:40rem;margin:0 auto;padding:0 max(20px,env(safe-area-inset-right)) 0 max(20px,env(safe-area-inset-left))}',
    'a{color:inherit;text-underline-offset:3px}',
    // The pixel font only ever sets short labels; everything you read is in the system font.
    `.label{font:12px/1.3 ${PIXEL_FONT};letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}`,
    '.steps{background:linear-gradient(90deg,var(--g1) 0 25%,var(--g2) 0 50%,var(--g3) 0 75%,var(--g4) 0)}',
    'header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 0 6px}',
    '.brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:17px;text-decoration:none}',
    '.brand svg{width:32px;height:32px;display:block}',
    '.end{display:flex;align-items:center;gap:4px}',
    '.full{font-size:14px;color:var(--muted)}',
    '.theme{display:flex;align-items:center;justify-content:center;width:40px;height:40px;margin-right:-10px;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}',
    '.theme[hidden]{display:none}',
    '.theme:hover{color:var(--text)}',
    '.theme svg{width:18px;height:18px}',
    '.theme .moon{display:none}',
    'h1{font-size:clamp(32px,9vw,46px);line-height:1.05;letter-spacing:-.02em;font-weight:900;margin:30px 0 12px}',
    'h1 .steps{-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.lede{color:var(--muted);margin:0}',
    '.rule{height:4px;margin:32px 0 0;-webkit-mask:repeating-linear-gradient(90deg,#000 0 4px,transparent 0 8px);mask:repeating-linear-gradient(90deg,#000 0 4px,transparent 0 8px)}',
    'h2{margin:28px 0 16px;font-weight:400}',
    'h2::before{content:"";display:inline-block;width:8px;height:8px;margin:0 8px 1px 0;background:var(--g2)}',
    `.app{--a:var(--ad);background:var(--card);margin:0 3px 18px;padding:16px;box-shadow:${pixelBorder(3, 'var(--line)')}}`,
    '.head{display:flex;align-items:center;gap:12px}',
    `.head img{width:48px;height:48px;flex:none;clip-path:${ICON_CORNERS}}`,
    'h3{font-size:19px;line-height:1.2;margin:0;font-weight:800}',
    '.plat{color:var(--a);margin:4px 0 0}',
    '.app p{margin:12px 0 0}',
    '.fine{color:var(--muted);font-size:14px}',
    '.row{display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin-top:16px}',
    `.btn{margin:3px;padding:10px 14px;background:var(--btn);color:var(--on-btn);text-decoration:none;font:13px/1 ${PIXEL_FONT};letter-spacing:.04em;text-transform:uppercase;box-shadow:${pixelBorder(3, 'var(--btn)')},inset -3px -3px 0 0 var(--shade)}`,
    `.btn:active{box-shadow:${pixelBorder(3, 'var(--btn)')},inset 3px 3px 0 0 var(--shade)}`,
    '.more{color:var(--muted);font-size:15px}',
    '.lab{list-style:none;margin:0;padding:0}',
    '.lab li{--a:var(--ad);padding:14px 0;border-top:2px dashed var(--line)}',
    '.lab li:last-child{border-bottom:2px dashed var(--line)}',
    '.lab h3{font-size:17px;display:inline}',
    '.lab h3 a{text-decoration-color:var(--line);text-decoration-thickness:2px}',
    '.lab .label{margin-left:8px;color:var(--a);white-space:nowrap}',
    // A blinking cursor beside anything people are testing right now.
    '.live::after{content:"";display:inline-block;width:6px;height:6px;margin-left:6px;background:currentColor;animation:blink 1s steps(2,start) infinite}',
    '@keyframes blink{to{visibility:hidden}}',
    '.lab p{margin:4px 0 0;color:var(--muted);font-size:15px}',
    '.early{display:inline-block;margin-top:16px;color:var(--muted)}',
    'footer{margin-top:44px;padding-bottom:calc(48px + env(safe-area-inset-bottom));color:var(--muted);font-size:14px}',
    'footer nav{display:flex;flex-wrap:wrap;gap:10px 18px;margin-bottom:14px}',
    'footer p{margin:0}',
    '.rat{display:block;width:32px;height:16px;margin-top:22px}',
    '@media (prefers-reduced-motion:reduce){.live::after{animation:none}}',
  ].join('\n');
};

/* Pixel art, drawn on a grid with crisp edges. The RL mark uses the RETRAC
   LABS gradient's colors; the rat is the site's lab rat at 16 × 8. */
const RL_MARK =
  '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
  '<path fill="#3f3f46" d="M1 0h14v1h1v14h-1v1H1v-1H0V1h1z"/><path fill="#09090b" d="M1 1h14v14H1z"/>' +
  '<path fill="#fff" d="M3 4h4v1H3zM3 5h1v3H3zM7 5h1v3H7zM3 8h4v1H3zM3 9h1v3H3zM5 9h1v1H5zM6 10h1v1H6zM7 11h1v1H7z"/>' +
  '<path fill="#e879f9" d="M9 4h1v8H9z"/><path fill="#ec4899" d="M10 11h1v1h-1z"/>' +
  '<path fill="#f36d6a" d="M11 11h1v1h-1z"/><path fill="#fb923c" d="M12 11h1v1h-1z"/></svg>';

const RAT =
  '<svg class="rat" viewBox="0 0 16 8" shape-rendering="crispEdges" aria-hidden="true">' +
  '<path fill="#fff" d="M11 0h2v1h-2zM10 1h1v1h-1zM13 1h1v1h-1zM4 2h11v1H4zM2 3h11v1H2zM14 3h2v1h-2zM1 4h14v1H1zM1 5h12v1H1zM3 6h2v1H3zM10 6h2v1h-2z"/>' +
  '<path fill="#f472b6" d="M11 1h2v1h-2zM15 4h1v1h-1zM0 5h1v2H0zM1 7h2v1H1z"/>' +
  '<path fill="#09090b" d="M13 3h1v1h-1z"/><path fill="#d4d4d8" d="M13 5h2v1h-2z"/></svg>';

/* The theme switch shows what you'll get, as the full site's does: a sun means
   "switch to light". */
const SUN =
  '<svg class="sun" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" ' +
  'd="M4 0h1v1H4zM1 1h1v1H1zM7 1h1v1H7zM3 2h3v1H3zM2 3h5v3H2zM0 4h1v1H0zM8 4h1v1H8zM3 6h3v1H3zM1 7h1v1H1zM7 7h1v1H7zM4 8h1v1H4z"/></svg>';
const MOON =
  '<svg class="moon" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" ' +
  'd="M2 1h3v1H2zM1 2h3v1H1zM0 3h3v3H0zM0 6h4v1H0zM7 6h1v1H7zM1 7h7v1H1zM2 8h5v1H2z"/></svg>';

const esc = (text: string) =>
  text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** A value safe to put inside an inline <script>. */
const js = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

/** "$4.99" → "$4.99.", but "… (el precio varía según el país)" keeps its own ending. */
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);

/** Runs in <head>, before the page draws: the visitor's own theme choice, the
 *  one the full site's switch saves too. With none, CSS follows the device,
 *  as the full site does too. */
const themeBoot = () =>
  `try{var t=localStorage.getItem(${js(THEME_STORAGE_KEY)});` +
  "if(t==='light'||t==='dark'){document.documentElement.className=t;document.documentElement.style.colorScheme=t}}catch(e){}";

/** The theme switch, and Cloudflare Web Analytics after everything else has
 *  loaded, on retraclabs.co only, like the full site. */
const pageScript = (language: Language, analyticsToken?: string) => {
  const t = STRINGS[language].theme;
  const analytics = analyticsToken
    ? "var h=location.hostname;if(h==='retraclabs.co'||h==='www.retraclabs.co')addEventListener('load',function(){" +
      "var s=document.createElement('script');s.src='https://static.cloudflareinsights.com/beacon.min.js';" +
      `s.setAttribute('data-cf-beacon',${js(JSON.stringify({ token: analyticsToken }))});document.head.appendChild(s)});`
    : '';
  return (
    "(function(){var d=document.documentElement,b=document.getElementById('theme')," +
    "m=window.matchMedia&&matchMedia('(prefers-color-scheme: light)');" +
    "function light(){return d.classList.contains('light')||(!d.classList.contains('dark')&&!!m&&m.matches)}" +
    `function label(){var l=light()?${js(t.toDark)}:${js(t.toLight)};b.setAttribute('aria-label',l);b.title=l}` +
    "label();b.hidden=false;if(m&&m.addEventListener)m.addEventListener('change',label);" +
    // As on the full site (applyTheme in src/app/theme.ts): picking the
    // device's own theme forgets the choice, so the page follows the device
    // again, live, through the CSS above.
    "b.onclick=function(){var n=light()?'dark':'light',a=n===(m&&m.matches?'light':'dark');" +
    "d.className=a?'':n;d.style.colorScheme=a?'':n;" +
    `try{if(a)localStorage.removeItem(${js(THEME_STORAGE_KEY)});else localStorage.setItem(${js(THEME_STORAGE_KEY)},n)}catch(e){}label()};` +
    analytics +
    '})()'
  );
};

export const renderLightPage = (language: Language, assets: LightAssets) => {
  const t = STRINGS[language];
  const words = t.light;
  const mission = MISSION_IN[language];

  /** A page of the full site, in this language. */
  const site = (path: string) => (language === 'en' && path === '#/' ? '/' : `/${hashFor(language, path)}`);

  /** Text the Spanish page shows in English for now, marked so screen readers say it right. */
  const part = (text: string, fallback: Set<FallbackField>, field: FallbackField) =>
    language !== 'en' && fallback.has(field) ? `<span lang="en">${esc(text)}</span>` : esc(text);

  const app = (english: Project) => {
    const { project, fallback } = localizeProject(english, language);
    const icon = assets.icon(english);
    const blurb = project.teaser
      ? part(project.teaser, fallback, 'teaser')
      : project.summary
        ? part(project.summary, fallback, 'summary')
        : '';
    const fine = [
      project.price && part(sentence(project.price), fallback, 'price'),
      project.requires && part(words.requires(project.requires), fallback, 'requires'),
    ]
      .filter(Boolean)
      .join(' ');
    const links = [
      project.appStoreUrl &&
        `<a class="btn" href="${esc(project.appStoreUrl)}">${isMacOnly(project) ? 'Mac App Store' : 'App Store'}</a>`,
      isAnnounced(project) && `<a class="more" href="${site(`#/projects/${project.slug}`)}">${esc(words.details)}</a>`,
    ]
      .filter(Boolean)
      .join('');

    return (
      `<article class="app" id="${esc(project.slug)}" style="${accent(project)}">` +
      '<div class="head">' +
      (icon ? `<img src="${esc(icon)}" width="48" height="48" alt="">` : '') +
      `<div><h3>${esc(project.name)}</h3><p class="label plat">${esc(platformsOf(project))}</p></div></div>` +
      (blurb ? `<p>${blurb}</p>` : '') +
      (fine ? `<p class="fine">${fine}</p>` : '') +
      (links ? `<div class="row">${links}</div>` : '') +
      '</article>'
    );
  };

  const labItem = (english: Project) => {
    const { project, fallback } = localizeProject(english, language);
    const name = isAnnounced(project)
      ? `<a href="${site(`#/projects/${project.slug}`)}">${esc(project.name)}</a>`
      : esc(project.name);
    const status = t.status[project.status] ?? project.status;
    const live = /testing/i.test(project.status) ? ' live' : '';
    // Only the teaser, as on the homepage's card: it says what an unannounced
    // project does without naming it.
    return (
      `<li id="${esc(project.slug)}" style="${accent(project)}"><h3>${name}</h3> ` +
      `<span class="label${live}">${esc(platformsOf(project))} · ${esc(status)}</span>` +
      (project.teaser ? `<p>${part(project.teaser, fallback, 'teaser')}</p>` : '') +
      '</li>'
    );
  };

  const shipped = projects.filter(isShipped).sort((a, b) => rank(a) - rank(b));
  const inLab = projects.filter((project) => !isShipped(project));

  const otherLanguages = (Object.keys(LANGUAGES) as Language[])
    .filter((code) => code !== language)
    .map((code) => `<a href="${LIGHT_PATHS[code]}" lang="${code}" hreflang="${code}">${esc(LANGUAGES[code].name)}</a>`)
    .join('');

  // The mission's short line, its last word in the gradient: "Can't, Not Won't."
  const heading = mission.short.split(' ');
  const lastWord = heading.pop() ?? '';

  return `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(words.title)}</title>
<meta name="description" content="${esc(mission.lines.slice(0, 2).join(' '))}">
<!-- The full site is the one to find in search results. -->
<meta name="robots" content="noindex">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/svg+xml" href="/brand/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="${esc(assets.font)}" as="font" type="font/woff2" crossorigin>
<script>${themeBoot()}</script>
<style>
${css(assets.font)}
</style>
</head>
<body>
<div class="wrap">
<header>
<a class="brand" href="${LIGHT_PATHS[language]}">${RL_MARK}Retrac Labs</a>
<div class="end"><a class="full" href="${site('#/')}">${esc(words.fullSite)}</a><button class="theme" id="theme" type="button" hidden>${SUN}${MOON}</button></div>
</header>
<main>
<h1>${esc(heading.join(' '))} <span class="steps">${esc(lastWord)}</span></h1>
<p class="lede">${esc(mission.lines.join(' '))}</p>
<div class="rule steps" aria-hidden="true"></div>
<h2 class="label">${esc(words.apps)}</h2>
${shipped.map(app).join('\n')}
<div class="rule steps" aria-hidden="true"></div>
<h2 class="label">${esc(`${t.home.inThe} ${t.home.lab}`)}</h2>
<ul class="lab">
${inLab.map(labItem).join('\n')}
</ul>
<a class="early" href="${site('#/early-access')}">${esc(t.home.earlyAccess)}</a>
</main>
<footer>
<nav><a href="${site('#/about')}">${esc(t.footer.about)}</a><a href="${site('#/privacy')}">${esc(t.footer.privacy)}</a><a href="mailto:retrac.labs@gmail.com">${esc(t.footer.email)}</a><a href="https://www.instagram.com/retraclabs/">Instagram</a>${otherLanguages}</nav>
<p>${esc(words.note)} <a href="${site('#/')}">${esc(words.openFullSite)}</a>.</p>
${RAT}
</footer>
</div>
<script>${pageScript(language, assets.analyticsToken)}</script>
</body>
</html>
`;
};
