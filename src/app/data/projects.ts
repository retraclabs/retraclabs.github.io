import { AudioLines, Hash, MessagesSquare, Mic, Scissors, Smartphone, Zap, type LucideIcon } from 'lucide-react';
import type { Language } from './languages';
import apunteTranscript from '../assets/apunte/transcript.webp';
import apunteLive from '../assets/apunte/live.webp';
import apunteSummary from '../assets/apunte/summary.webp';
import apunteReviewMode from '../assets/apunte/review-mode.webp';
import apunteSpeakerNames from '../assets/apunte/speaker-names.webp';
import apunteClip from '../assets/apunte/clip.webp';
import apunteLibrarySearch from '../assets/apunte/library-search.webp';
import apunteExportFormats from '../assets/apunte/export-formats.webp';
import apunteSkins from '../assets/apunte/skins.webp';
import apuntePrivacy from '../assets/apunte/privacy.webp';
import apunteTranscriptEs from '../assets/apunte/es/transcript.webp';
import apunteLiveEs from '../assets/apunte/es/live.webp';
import apunteSummaryEs from '../assets/apunte/es/summary.webp';
import apunteReviewModeEs from '../assets/apunte/es/review-mode.webp';
import apunteSpeakerNamesEs from '../assets/apunte/es/speaker-names.webp';
import apunteClipEs from '../assets/apunte/es/clip.webp';
import apunteLibrarySearchEs from '../assets/apunte/es/library-search.webp';
import apunteExportFormatsEs from '../assets/apunte/es/export-formats.webp';
import apunteSkinsEs from '../assets/apunte/es/skins.webp';
import apuntePrivacyEs from '../assets/apunte/es/privacy.webp';
import retazoMenuBar from '../assets/retazo/menu-bar.webp';
import retazoClothesline from '../assets/retazo/clothesline.webp';
import retazoSkins from '../assets/retazo/skins.webp';
import retazoImageClips from '../assets/retazo/image-clips.webp';
import retazoShortcut from '../assets/retazo/shortcut.webp';
import retazoPrivacy from '../assets/retazo/privacy.webp';
import retazoHistory from '../assets/retazo/history.webp';
import retazoSnippets from '../assets/retazo/snippets.webp';
import amparoHome from '../assets/amparo/home.webp';
import amparoDuo from '../assets/amparo/duo/home.webp';
import amparoDuoCalendar from '../assets/amparo/duo/calendar.webp';
import amparoDuoInsights from '../assets/amparo/duo/insights.webp';
import amparoDuoSkins from '../assets/amparo/duo/skins.webp';
import amparoDuoLog from '../assets/amparo/duo/log.webp';
import amparoPrivacy from '../assets/amparo/privacy.webp';
import amparoInsights from '../assets/amparo/insights.webp';
import amparoPatterns from '../assets/amparo/patterns.webp';
import amparoPatternDetail from '../assets/amparo/pattern-detail.webp';
import amparoPerimenopause from '../assets/amparo/perimenopause-notes.webp';
import amparoSkins from '../assets/amparo/skins.webp';
import amparoCalendar from '../assets/amparo/calendar.webp';
import amparoLog from '../assets/amparo/log.webp';
import amparoMove from '../assets/amparo/move-to-a-new-iphone.webp';
import amparoHistory from '../assets/amparo/bring-your-history.webp';
import amparoIcons from '../assets/amparo/app-icons.webp';
import amparoHomeEs from '../assets/amparo/es/home.webp';
import amparoDuoEs from '../assets/amparo/es/duo/home.webp';
import amparoDuoCalendarEs from '../assets/amparo/es/duo/calendar.webp';
import amparoDuoInsightsEs from '../assets/amparo/es/duo/insights.webp';
import amparoDuoSkinsEs from '../assets/amparo/es/duo/skins.webp';
import amparoDuoLogEs from '../assets/amparo/es/duo/log.webp';
import amparoPrivacyEs from '../assets/amparo/es/privacy.webp';
import amparoInsightsEs from '../assets/amparo/es/insights.webp';
import amparoPatternsEs from '../assets/amparo/es/patterns.webp';
import amparoPatternDetailEs from '../assets/amparo/es/pattern-detail.webp';
import amparoPerimenopauseEs from '../assets/amparo/es/perimenopause-notes.webp';
import amparoSkinsEs from '../assets/amparo/es/skins.webp';
import amparoCalendarEs from '../assets/amparo/es/calendar.webp';
import amparoLogEs from '../assets/amparo/es/log.webp';
import amparoHistoryEs from '../assets/amparo/es/bring-your-history.webp';
import amparoIconsEs from '../assets/amparo/es/app-icons.webp';
import amparoMoveEs from '../assets/amparo/es/move-to-a-new-iphone.webp';
import apunteIphoneLive from '../assets/apunte/iphone/live.webp';
import apunteIphoneTranscript from '../assets/apunte/iphone/transcript.webp';
import apunteIphoneCassette from '../assets/apunte/iphone/cassette.webp';
import apunteIphoneImport from '../assets/apunte/iphone/import.webp';
import apunteIphoneLockScreen from '../assets/apunte/iphone/lock-screen.webp';
import apunteIphoneCalls from '../assets/apunte/iphone/calls.webp';
import apunteIphoneTransfer from '../assets/apunte/iphone/transfer.webp';
import apunteIphoneSearch from '../assets/apunte/iphone/search.webp';
import apunteIphoneExport from '../assets/apunte/iphone/export.webp';
import apunteIphonePrivacy from '../assets/apunte/iphone/privacy.webp';
import apunteIphoneLiveEs from '../assets/apunte/es/iphone/live.webp';
import apunteIphoneTranscriptEs from '../assets/apunte/es/iphone/transcript.webp';
import apunteIphoneCassetteEs from '../assets/apunte/es/iphone/cassette.webp';
import apunteIphoneImportEs from '../assets/apunte/es/iphone/import.webp';
import apunteIphoneLockScreenEs from '../assets/apunte/es/iphone/lock-screen.webp';
import apunteIphoneCallsEs from '../assets/apunte/es/iphone/calls.webp';
import apunteIphoneTransferEs from '../assets/apunte/es/iphone/transfer.webp';
import apunteIphoneSearchEs from '../assets/apunte/es/iphone/search.webp';
import apunteIphoneExportEs from '../assets/apunte/es/iphone/export.webp';
import apunteIphonePrivacyEs from '../assets/apunte/es/iphone/privacy.webp';
import apunteIpadLive from '../assets/apunte/ipad/live.webp';
import apunteIpadTranscript from '../assets/apunte/ipad/transcript.webp';
import apunteIpadCassette from '../assets/apunte/ipad/cassette.webp';
import apunteIpadImport from '../assets/apunte/ipad/import.webp';
import apunteIpadTransfer from '../assets/apunte/ipad/transfer.webp';
import apunteIpadSearch from '../assets/apunte/ipad/search.webp';
import apunteIpadExport from '../assets/apunte/ipad/export.webp';
import apunteIpadPrivacy from '../assets/apunte/ipad/privacy.webp';
import apunteIpadLiveEs from '../assets/apunte/es/ipad/live.webp';
import apunteIpadTranscriptEs from '../assets/apunte/es/ipad/transcript.webp';
import apunteIpadCassetteEs from '../assets/apunte/es/ipad/cassette.webp';
import apunteIpadImportEs from '../assets/apunte/es/ipad/import.webp';
import apunteIpadTransferEs from '../assets/apunte/es/ipad/transfer.webp';
import apunteIpadSearchEs from '../assets/apunte/es/ipad/search.webp';
import apunteIpadExportEs from '../assets/apunte/es/ipad/export.webp';
import apunteIpadPrivacyEs from '../assets/apunte/es/ipad/privacy.webp';
/* Each app's own icon, from its project. Rebuild them with
   `python3 tools/app-icons.py`. See MAINTAINING.md → "Icons". */
import getOnTheRugIcon from '../assets/get-on-the-rug/icon.webp';
import getOnTheRugSpeaking from '../assets/get-on-the-rug/01-speaking.webp';
import getOnTheRugSayItBack from '../assets/get-on-the-rug/02-say-it-back.webp';
import getOnTheRugTopics from '../assets/get-on-the-rug/03-topics.webp';
import getOnTheRugAnythingElse from '../assets/get-on-the-rug/04-anything-else.webp';
import getOnTheRugGratitude from '../assets/get-on-the-rug/05-gratitude.webp';
import getOnTheRugRugNight from '../assets/get-on-the-rug/06-rug-night.webp';
import getOnTheRugRugNightCard from '../assets/get-on-the-rug/07-rug-night-card.webp';
import getOnTheRugPrivate from '../assets/get-on-the-rug/08-private.webp';
import getOnTheRugSpeakingEs from '../assets/get-on-the-rug/es/01-speaking.webp';
import getOnTheRugSayItBackEs from '../assets/get-on-the-rug/es/02-say-it-back.webp';
import getOnTheRugTopicsEs from '../assets/get-on-the-rug/es/03-topics.webp';
import getOnTheRugAnythingElseEs from '../assets/get-on-the-rug/es/04-anything-else.webp';
import getOnTheRugGratitudeEs from '../assets/get-on-the-rug/es/05-gratitude.webp';
import getOnTheRugRugNightEs from '../assets/get-on-the-rug/es/06-rug-night.webp';
import getOnTheRugRugNightCardEs from '../assets/get-on-the-rug/es/07-rug-night-card.webp';
import getOnTheRugPrivateEs from '../assets/get-on-the-rug/es/08-private.webp';
import hashDropIcon from '../assets/hash-drop/icon.webp';
import apunteIcon from '../assets/apunte/icon.webp';
import retazoIcon from '../assets/retazo/icon.webp';
import amparoIcon from '../assets/amparo/icon.webp';

/** How wide a card sits in the six-column Lab grid. See LabSection.tsx. */
export type ProjectSpan = 'full' | 'two-thirds' | 'half' | 'third';

/** A line in a version list: its words, or its words and a link under them to
 *  a page on this site, such as the sync line's "How It Works". The `href` is
 *  the English address ('#/sync'); the page adds the visitor's language. */
export type Feature = string | { text: string; link: { label: string; href: string } };

/** The words of a version-list line, without its link. */
export const featureText = (feature: Feature) => (typeof feature === 'string' ? feature : feature.text);

export type Project = {
  slug: string;
  /** Slugs a shipped app used before it was renamed. Old links still open its
   *  page, and the address bar switches to the current slug. See MAINTAINING.md
   *  → "A Note on Codenames". */
  formerSlugs?: string[];
  name: string;
  platform: string;
  status: string;
  accent: ProjectAccent;
  accentText: string;
  /** Shown on a tile wherever the project has no `appIcon`. */
  icon: LucideIcon;
  /** The app's own icon, made from its project by tools/app-icons.py. Shown
   *  in place of `icon` on the card, the product page, and every list. Never
   *  give one to a codename project: its real icon would name it. */
  appIcon?: string;
  span: ProjectSpan;
  /** One plain line saying what the thing does. Safe to fill in even while a
   *  project is unannounced: a function is not an announcement, and a codename
   *  with nothing attached is unanswerable to anyone deciding whether to test
   *  it. Shown on the card and in the beta form. Keep it boring, and never let
   *  it name the real product. */
  teaser?: string;
  /** Everything below is optional on purpose. A project with no `summary` is
   *  treated as unannounced: the site shows its codename, platform, status, and
   *  `teaser` and nothing else, and it gets no detail page. Note that `teaser`
   *  above does NOT announce a project; only `summary` does. Uncomment the
   *  block to announce it. */
  summary?: string;
  description?: string;
  highlights?: string[];
  nextSteps?: string[];
  /** Ships instead of `nextSteps` when a project has a released version and a
   *  known next one. Renders the "what you have now / what is coming" pair. */
  version?: {
    current: string;
    currentFeatures: Feature[];
    /** Leave `next` out when nothing coming to `platform` is worth announcing
     *  yet, and give it `nextFeatures: []`. The Next Version card then lists
     *  only the `alsoOn` platform's next version, or, without one, doesn't
     *  appear at all. */
    next?: string;
    nextFeatures: Feature[];
    /** The numbers of the `alsoOn` platform, when it counts its own versions:
     *  Apunte for iPhone and iPad was at 1.1.1 when the Mac was at 1.6. With
     *  it, every number on the page is labeled with its platform, and its
     *  `nextFeatures` join the Next Version list, each labeled too. The
     *  features above are then `platform`'s. */
    alsoOn?: { current: string; next: string; nextFeatures: Feature[] };
  };
  appStoreUrl?: string;
  /** Where "Ask About This" goes, for a project with a contact form of its
   *  own: Get On The Rug's, on its own site. Opens in a new tab. Without it,
   *  the button writes to Retrac Labs' email. */
  contactUrl?: string;
  /** The same app on a second platform, under the same App Store record:
   *  Apunte on iPhone and iPad. Its platform joins `platform` on the card, and
   *  the download button says "App Store" rather than "Mac App Store", since
   *  the one link opens the version for whatever device follows it. Cover both
   *  platforms in `requires`. */
  alsoOn?: { platform: string };
  /* The next three are for shipped apps, and all optional. Each one filled in
     appears on the product page. See MAINTAINING.md → "Shipped App Pages". */
  /** The US App Store price, as the store shows it: 'Free', '$1.99'. Change it
   *  here whenever you change it in App Store Connect. */
  price?: string;
  /** The minimum OS, from App Store Connect: 'macOS 26 or later'. */
  requires?: string;
  /** In the order they should appear. Files go in src/app/assets/<slug>/. */
  screenshots?: Screenshot[];
  /** The version in which the app itself arrives in a language other than
   *  English, e.g. { es: '1.2' }. While `version.current` is older, that
   *  language's product page says the app is in English for now and that the
   *  language arrives in this version, and its screenshots say the same. Once
   *  `current` reaches it, both notes go away by themselves. A project with
   *  no entry for a language is English-only, and its page says so. */
  languageSince?: Partial<Record<Exclude<Language, 'en'>, string>>;
};

export type Screenshot = {
  src: string;
  /** What the picture shows, for anyone who cannot see it. */
  alt: string;
  /** One line under the picture. */
  caption: string;
  /** Marks a feature that needs a paid upgrade, so the page never implies it
   *  is free. */
  premium?: boolean;
  /** The version the pictured feature arrives in, for a screenshot taken from
   *  a build that isn't out yet. While the project's `version.current` is
   *  older, the picture is tagged "Coming in 1.3"; once `current` reaches it,
   *  the tag goes away by itself. */
  since?: string;
  /** Pixel size of the file. Defaults to 1600 × 1000, the size Mac screenshots
   *  are exported at. Give the real size for anything else: a portrait iPhone
   *  screenshot gets a narrower frame so it does not tower over the page. */
  width?: number;
  height?: number;
  /** The device the picture is from, for an app on more than one. Leave it
   *  out for the project's own platform (a Mac for macOS, an iPhone for iOS).
   *  A gallery with pictures from more than one device gets a Mac / iPhone /
   *  iPad switch. See MAINTAINING.md → "Screenshots From More Than One
   *  Device". */
  device?: Device;
  /** The same screenshot from the app running in another language, with alt
   *  text and a caption in that language. The gallery shows a language switch
   *  once any screenshot has one. See MAINTAINING.md → "Screenshots in Other
   *  Languages". */
  translations?: Partial<Record<Exclude<Language, 'en'>, ScreenshotTranslation>>;
};

export type ScreenshotTranslation = {
  /** The picture from the app running in this language. Leave it out for an
   *  app that isn't in this language yet: the English picture then shows with
   *  this alt text and caption, which describe it in this language. */
  src?: string;
  alt: string;
  caption: string;
  /** Only when this file's size differs from the English one's. */
  width?: number;
  height?: number;
};

/** `duo` is the iPhone Duo unfolded, whose inner display is landscape. */
export type Device = 'mac' | 'iphone' | 'ipad' | 'duo';

export type ProjectAccent = 'pink' | 'cyan' | 'emerald' | 'sky' | 'purple' | 'green' | 'orange' | 'amber' | 'fuchsia';

/* ──────────────────────────────────────────────────────────────────────────────
   ORDER MATTERS. This array is the order the cards appear in, top to bottom.
   It is deliberately first-in-last-out: the newest, least-finished work is at
   the top, and the apps you can actually download anchor the bottom. To move a
   project, move its whole { … } block. Nothing else needs touching.
   See MAINTAINING.md → "Reordering Projects".
   ────────────────────────────────────────────────────────────────────────────── */
export const projects: Project[] = [
  {
    slug: 'hash-drop',
    name: 'Hash Drop',
    platform: 'macOS',
    status: 'In Development',
    accent: 'green',
    accentText: 'text-green-400',
    icon: Hash,
    appIcon: hashDropIcon,
    span: 'full',
    teaser: 'Proves a download is exactly what its publisher released, checking hashes, signatures, and notarization on your Mac.',
    summary:
      'Know the file you have is the file you meant to get. No uploads, no account, no network.',
    description:
      'Hash Drop checks that a download is exactly what its publisher released. Drop in a file, paste the hash ' +
      'from the publisher\'s site, and get a plain Match or No Match. It reads checksum lists like SHA256SUMS, and it ' +
      'spots a “PDF” that is really a program. Hash Drop Pro verifies PGP, minisign, and SSH signatures, shows who ' +
      'signed an app and whether Apple notarized it, and checks new downloads as they land.\n\n' +
      'It ships without the outgoing-network entitlement, so the app\'s own code cannot open a network connection. ' +
      'You don\'t have to take that on faith: inspect the signed app yourself with codesign. Verifying files is ' +
      'free, and Pro is a one-time purchase with no subscription. Looking for beta testers.',
    highlights: [
      'A plain answer: paste the publisher\'s hash and get Match or No Match, with MD5, SHA-1, SHA-256, SHA-512, and SHA-3.',
      'Proof of who made it: signed checksum lists (PGP, minisign, and SSH), code signatures, and notarization, all checked on your Mac.',
      'No network access, verifiable: the app ships without the network entitlement, so it cannot upload your files. Check it yourself in Terminal.',
    ],
    nextSteps: [
      'Gather feedback from beta testers, especially on any verdict that reads as unclear',
      'Tune Downloads Guard and Folder Monitor notifications around how testers use them',
      'Launch on the Mac App Store, free with a one-time Pro upgrade',
    ],
  },
  {
    slug: 'project-deacon',
    name: 'Project Deacon',
    platform: 'macOS',
    status: 'Testing',
    accent: 'purple',
    accentText: 'text-purple-400',
    icon: Zap,
    span: 'half',
    teaser: 'Sets up your Mac for each part of your day, opening the apps, files, and links you need and hiding the rest.',
    /* summary: 'Stage your Mac for what comes next, in one click.',
    description:
      'Ambient Desk saves each part of your day as a desk: the apps, files, folders, and links it needs. ' +
      'Stage one and it opens what you need, hides everything else, arranges your windows, and sets your audio. ' +
      'Un-stage it and your previous apps come back. Everything stays on your Mac. Now in beta and looking for early testers.',
    highlights: [
      'Opens what a desk needs, hides the rest, and arranges your windows side by side',
      'Stages itself at a set time, before a calendar event, or when a Focus turns on',
      'Local-first: no account, no analytics, and no network access',
    ],
    nextSteps: [
      'Gather feedback from beta testers on staging and window arrangement',
      'Refine first-run setup around how testers actually get started',
      'Launch on the Mac App Store as a one-time purchase',
    ], */
  },
  {
    slug: 'project-cobra',
    name: 'Project Cobra',
    platform: 'macOS',
    status: 'In Development',
    accent: 'emerald',
    accentText: 'text-emerald-400',
    icon: Mic,
    span: 'half',
    teaser: 'Private session notes for clinicians, drafted on your Mac.',
    /* summary: 'Private, on-device session notes for therapists where nothing ever leaves your Mac.',
    description:
      'Fiel records a therapy session (with consent), transcribes it, and drafts a progress note ' +
      'in the clinician\'s own template — using on-device AI, entirely on their Mac. ' +
      'There is no server, no account, and no analytics.\n\n' +
      'The privacy claim is not a policy promise. It is an architectural fact: Fiel ships without ' +
      'any network entitlement, which means it cannot transmit data. You can verify this yourself ' +
      'on the shipped binary (`codesign -d --entitlements`). There is no server to breach because ' +
      'there is no server.\n\n' +
      'Every note is a visible draft you review, edit, and sign. Every drafted sentence is linked ' +
      'to the transcript span that supports it — so you always know where it came from. ' +
      'Fiel structures what was said; you author the note.',
    highlights: [
      'On-device transcription and note drafting — no server, no account, no network permission',
      'Grounded notes: every sentence cites the transcript; you review and sign every word',
      'Built for EMDR and therapy documentation workflows',
    ],
    nextSteps: [
      'TestFlight beta with a small group of EMDR clinicians',
      'Refine note templates and transcript-to-note citation linking',
      'Validate the full session-to-signed-note workflow in real clinical use',
    ], */
  },
  {
    slug: 'get-on-the-rug',
    name: 'Get On The Rug',
    platform: 'iOS',
    status: 'Available',
    accent: 'orange',
    accentText: 'text-orange-400',
    icon: MessagesSquare,
    appIcon: getOnTheRugIcon,
    span: 'half',
    teaser: 'A guided way for two people to have a hard conversation, one turn at a time.',
    // Its own site's privacy page has a contact form.
    contactUrl: 'https://getontherug.co/privacy',
    summary:
      'A guided way to have the hard conversation. Two people, one rug, one turn at a time.',
    description:
      'Get On The Rug gives a hard conversation between two people a shape. Pick a topic or name your own, ' +
      'read five short rules out loud together, and begin. One of you speaks for one, two, three, or five minutes while ' +
      'the other listens. Then the listener has a minute to say back what they heard, and the speaker tells them ' +
      'what they got right and what is missing. Each round goes a level deeper, from what happened to what\'s ' +
      'underneath to what you need, and the conversation closes with what you\'re grateful for about each other ' +
      'and one next step each. Either of you can pause during a turn. When only one of you has something to say, ' +
      'choose “Gotta minute?”: that person speaks each turn, a level deeper each time, and the other says it back, ' +
      'asks “Is there anything else?”, and responds at the end.\n\n' +
      'For a group, Rug Night makes it a party game for three or more people on one phone: a wheel pairs a speaker ' +
      'and a listener, the speaker talks for 30, 60, or 90 seconds, and the room votes on whether the listener ' +
      'caught the point.\n\n' +
      'Use one phone lying flat on the rug between you, with the top half of the screen turned to face whoever ' +
      'sits at the top, or two phones joined by a four-character code. Two phones talk to each other directly ' +
      'over Wi-Fi, with no server in between, and the link between them is encrypted. The app makes ' +
      'no internet connections of its own and has no account and no analytics; purchases are handled by Apple. ' +
      'The first three uses on each phone are free, conversations and Rug Nights alike, and Premium unlocks the ' +
      'rest, as a yearly plan or a one-time lifetime purchase. In English and Spanish. ' +
      'Its own site is getontherug.co.\n\n' +
      'Get On The Rug isn\'t therapy, counseling, or crisis support. If you ever feel unsafe, stop and get help. ' +
      'Get On The Rug™ is a trademark of Thomas Brad Murphy.',
    highlights: [
      'One speaks, one listens: timed turns of one, two, three, or five minutes, then a minute for the listener to say back what they heard. Or “Gotta minute?”, when only one of you has something to say.',
      'One phone, two, or a whole room: lay one phone flat between you, join two phones with a four-character code (they link directly over Wi-Fi, encrypted, with no server in between), or pass one phone around for Rug Night.',
      'No servers, no account: the app makes no internet connections of its own, has no analytics, and never records what anyone says aloud. Purchases are handled by Apple.',
    ],
    // Released December 2, 2026. The link has no country in it, so Apple opens
    // each visitor's own storefront (Spanish in Mexico and Spain).
    appStoreUrl: 'https://apps.apple.com/app/id6825769885',
    price: 'Free to try, with Premium as a yearly plan or a one-time lifetime purchase',
    requires: 'iOS 17 or later',
    // The app in English and in Spanish (both languages arrive with the first
    // App Store release), captured 2026-11-29 with invented people only.
    languageSince: { es: '1.0' },
    screenshots: [
      {
        src: getOnTheRugSpeaking,
        alt: 'One phone between two people: the top half, turned upside down, faces Alex, and the bottom half shows Sam speaking, with three minutes on the timer and the prompt “What scares me about money is…”.',
        caption: 'One of you speaks while the timer runs; the other just listens, then says back what they heard.',
        translations: {
          es: {
            src: getOnTheRugSpeakingEs,
            alt: 'Un teléfono entre dos personas: la mitad de arriba, al revés, mira hacia Alex, y la de abajo muestra a Sam hablando, con tres minutos en el reloj y la frase «Lo que me asusta del dinero es…».',
            caption: 'Uno habla mientras corre el reloj; el otro solo escucha y luego repite lo que oyó.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: getOnTheRugSayItBack,
        alt: 'Sam’s phone during the say-back: one minute on the timer, the prompt “What I heard you say is…”, and a note that Alex taps “I feel heard” on their phone once Sam has it.',
        caption: 'On two phones, the listener says back what they heard, and the speaker taps “I feel heard” when they’ve got it.',
        translations: {
          es: {
            src: getOnTheRugSayItBackEs,
            alt: 'El teléfono de Sam mientras repite lo que oyó: un minuto en el reloj, la frase «Lo que te oí decir es…» y un aviso de que Alex toca «Me escuchaste» en su teléfono cuando Sam lo haya captado.',
            caption: 'Con dos teléfonos, quien escucha repite lo que oyó, y quien habla toca «Me escuchaste» cuando lo captó.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: getOnTheRugTopics,
        alt: 'The setup screen, “What are we here to talk about?”: both of us or “Gotta minute?”, the three levels each round goes through, and a list of topics with “Something that hurt” chosen.',
        caption: 'Ten topics or your own; take turns, or choose “Gotta minute?” when one of you has something to say.',
        translations: {
          es: {
            src: getOnTheRugTopicsEs,
            alt: 'La pantalla para empezar, «¿De qué venimos a hablar?»: los dos o «¿Tienes un minuto?», los tres niveles por los que pasa cada ronda y una lista de temas con «Algo que me dolió» elegido.',
            caption: 'Diez temas o uno propio; por turnos, o «¿Tienes un minuto?» cuando solo uno tiene algo que decir.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: getOnTheRugAnythingElse,
        alt: 'In “Gotta minute?”, the listener’s screen reads “Thank you for letting me know. Is there anything else?”, with buttons for Yes, There’s More and That’s Everything, and then Sam responds.',
        caption: 'In “Gotta minute?”, the listener asks “Thank you for letting me know. Is there anything else?”',
        translations: {
          es: {
            src: getOnTheRugAnythingElseEs,
            alt: 'En «¿Tienes un minuto?», la pantalla de quien escucha dice «Gracias por decírmelo. ¿Hay algo más?», con los botones Sí, hay más y Eso es todo, y después responde Sam.',
            caption: 'En «¿Tienes un minuto?», quien escucha pregunta «Gracias por decírmelo. ¿Hay algo más?»',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: getOnTheRugGratitude,
        alt: 'The summary of a talk about how we handle money: 31 minutes on the rug, 9 turns, no pauses, how each of them is leaving it, and what Alex and Sam are each grateful for.',
        caption: 'The summary: five things each of you is grateful for, and one next step each.',
        translations: {
          es: {
            src: getOnTheRugGratitudeEs,
            alt: 'El resumen de una conversación sobre cómo manejamos el dinero: 31 minutos en la alfombra, 9 turnos, ninguna pausa, cómo se va cada uno y lo que Alex y Sam agradecen.',
            caption: 'El resumen: cinco cosas que cada uno agradece y un próximo paso para cada uno.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: getOnTheRugRugNight,
        alt: 'Rug Night, round 2: a wheel with the group’s names and a Spin button, to pair a speaker with a listener.',
        caption: 'Rug Night, for three or more on one phone: spin the wheel to pair a speaker and a listener.',
        translations: {
          es: {
            src: getOnTheRugRugNightEs,
            alt: 'Noche de Alfombra, ronda 2: una ruleta con los nombres del grupo y un botón Girar, para formar la pareja de quien habla y quien escucha.',
            caption: 'Noche de Alfombra, para tres o más con un solo teléfono: la ruleta elige quién habla y quién escucha.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: getOnTheRugRugNightCard,
        alt: 'A Rug Night turn: “Priya talks. Dev only listens.” The card asks “What’s a piece of advice that actually stuck with you?”, with 46 seconds left.',
        caption: 'Draw a card and talk for 30, 60, or 90 seconds while the listener just listens.',
        translations: {
          es: {
            src: getOnTheRugRugNightCardEs,
            alt: 'Un turno de Noche de Alfombra: «Priya habla. Dev solo escucha.» La carta pregunta «¿Qué consejo se te quedó grabado de verdad?», con 46 segundos restantes.',
            caption: 'Sale una carta y quien habla tiene 30, 60 o 90 segundos mientras el otro solo escucha.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: getOnTheRugPrivate,
        alt: 'The Home screen: one phone laid flat on the rug between you, two phones joined by a code, or Rug Night for three or more, with the safety note at the bottom.',
        caption: 'Home: one phone between you, two phones joined by a code, or Rug Night for a group.',
        translations: {
          es: {
            src: getOnTheRugPrivateEs,
            alt: 'La pantalla Inicio: un teléfono sobre la alfombra entre los dos, dos teléfonos unidos por un código o la Noche de Alfombra para tres o más, con la nota de seguridad abajo.',
            caption: 'Inicio: un teléfono entre los dos, dos unidos con un código o la Noche de Alfombra en grupo.',
          },
        },
        width: 737,
        height: 1600,
      },
    ],
  },
  {
    slug: 'apunte',
    name: 'Apunte',
    platform: 'macOS',
    status: 'Available',
    accent: 'amber',
    accentText: 'text-[#feb860]',
    icon: AudioLines,
    appIcon: apunteIcon,
    span: 'half',
    teaser: 'Turns audio, video, and live conversations into text, entirely on your device.',
    // One record for the Mac, iPhone, and iPad apps. The link once ended in
    // `?mt=12` (Mac); Apple now redirects that to this plain address.
    appStoreUrl: 'https://apps.apple.com/us/app/apunte/id6802142206',
    alsoOn: { platform: 'iOS' },
    summary:
      'Transcription on your device. Your recordings, your calls, your words. No account, no network, and sync only your devices can unlock.',
    description:
      'Apunte turns audio and video into accurate, timestamped transcripts entirely on your Mac, iPhone, or iPad. ' +
      'Drop in a voice memo, an interview, a lecture, a video — if your device can play it, Apunte can read it. ' +
      'Or transcribe live: the room you are in, or a call or meeting on headphones, with both sides in one transcript.\n\n' +
      'On the Mac, it ships without the outgoing-network entitlement, so the app\'s own code cannot open a network ' +
      'connection. You don\'t have to take that on faith. Inspect the signed app yourself with codesign. ' +
      'Transcription, and exporting the recording itself, are free; Premium adds speaker names, summaries, ' +
      'library-wide search, live transcription, formatted export, and audio clips, as a subscription or a ' +
      'one-time lifetime purchase. The app is in English and Spanish, and locks with Touch ID or Face ID.',
    highlights: [
      'No network access, and on the Mac you can verify it: the app ships without the network entitlement, so it cannot send your audio anywhere itself. Check it yourself in Terminal. With sync on, only locked files reach iCloud, and only your devices can open them.',
      'Accurate on real recordings: on a 64-minute, two-person conversation it captured the same content as MacWhisper, keeping hesitations and false starts rather than smoothing them away.',
      'Live, for the room or the call: words appear as people speak, and on the Mac a call on headphones puts both sides in one transcript. The recording stays on your device so you can check any line against it.',
      'A free tier that\'s actually complete: transcription, editing, playback, the lock, every look, and export to plain text, timestamped text, JSON, or the recording itself are free. JSON carries everything, so your work is never locked in.',
    ],
    version: {
      current: '1.7',
      currentFeatures: [
        {
          text: 'Sync with your iPhone, iPad, and other Macs through your own iCloud Drive, locked on your device with a key only your devices have, recordings optional',
          // The "Sync, Locked" explainer (SyncExplainer.tsx → SYNC_EXPLAINER_PATH).
          link: { label: 'How It Works', href: '#/sync' },
        },
        'An overall summary at the end of a long recording\'s summary: a short overview, the main points from start to finish, and the action items in one list, each linked to the moment it came from',
        'Dates, times, and captions easier to read in every look, and at full strength with Increase Contrast',
        'Your own notes in a pane beside the transcript: type while you listen, and each note lands at the moment you started typing, live or on playback',
        'An offer to transcribe when a call starts, in FaceTime, Zoom, or your browser: one click, and call mode if you\'re on headphones',
        'Find and Replace, and saved fixes for words Apunte keeps getting wrong',
        'A live session that survives a crash: the recording and your notes come back the next time Apunte opens',
        'Live transcription from the microphone, or from a call or meeting on headphones with both sides in one transcript, each line labeled Me or Others',
        'Identify Speakers: Apunte tells the voices in a recording apart on your Mac, iPhone, or iPad and numbers them, and you name each person once',
        'Send transcripts to your iPhone, iPad, or another Mac with AirDrop or a cable: one encrypted file that only your own devices can open, with no account',
      ],
      // Nothing coming in Mac 1.8 is worth announcing (2026-12-21), so no `next`.
      nextFeatures: [],
      alsoOn: {
        current: '1.3.1',
        next: '1.4',
        nextFeatures: [
          'A language choice when you record or import on iPhone and iPad, so a conversation in Spanish or English is transcribed in its own language, whatever language your phone is in',
        ],
      },
    },
    price: 'Free, with Premium as a subscription or a one-time purchase',
    requires: 'macOS, iOS, or iPadOS 26 or later',
    languageSince: { es: '1.2' },
    screenshots: [
      {
        src: apunteTranscript,
        alt: 'Apunte\'s main window: a meeting transcript with a timestamp on every line, the library of recordings in the sidebar, and the player along the bottom.',
        caption: 'Every line timestamped, and transcribed entirely on your Mac.',
        translations: {
          es: {
            src: apunteTranscriptEs,
            alt: 'La ventana principal de Apunte: la transcripción de una reunión con una marca de tiempo en cada línea, la biblioteca de grabaciones en la barra lateral y el reproductor abajo.',
            caption: 'Cada línea con su marca de tiempo, transcrita por completo en tu Mac.',
          },
        },
      },
      {
        src: apunteLive,
        alt: 'A live session in call mode: the header reads Listening, seven lines have arrived, and the bar shows two level meters, one for the microphone and one for other apps.',
        caption: 'Live, from the microphone or from a call on headphones, with both sides in one transcript.',
        premium: true,
        translations: {
          es: {
            src: apunteLiveEs,
            alt: 'Una sesión en vivo en modo de llamada: el encabezado dice Escuchando, han llegado siete líneas y la barra muestra dos medidores de nivel, uno para el micrófono y otro para las demás apps.',
            caption: 'En vivo, desde el micrófono o desde una llamada con audífonos, con ambos lados en una sola transcripción.',
          },
        },
      },
      {
        src: apunteSummary,
        alt: 'A summary of a meeting recording: an overview paragraph, key points, and action items, under the minutes they cover.',
        caption: 'An overview, key points, and action items for each part of a recording, generated on your Mac.',
        premium: true,
        translations: {
          es: {
            src: apunteSummaryEs,
            alt: 'El resumen de la grabación de una reunión: un párrafo general, puntos clave y tareas pendientes, bajo los minutos que abarcan.',
            caption: 'Un resumen general, puntos clave y tareas pendientes por cada parte de una grabación, generados en tu Mac.',
          },
        },
      },
      {
        src: apunteReviewMode,
        alt: 'The same transcript in review mode, with three uncertain lines underlined and "3 to check" in the toolbar.',
        caption: 'Review mode marks the lines Apunte was unsure of, so you check those instead of rereading everything.',
        translations: {
          es: {
            src: apunteReviewModeEs,
            alt: 'La misma transcripción en modo de revisión, con tres líneas dudosas subrayadas y "3 por revisar" en la barra de herramientas.',
            caption: 'El modo de revisión marca las líneas de las que Apunte no estaba seguro, para que revises solo esas en lugar de releerlo todo.',
          },
        },
      },
      {
        src: apunteSpeakerNames,
        alt: 'An interview transcript with each speaker\'s name above their lines, and each speaker in their own color.',
        caption: 'Label who is speaking on any line, each in their own color. Names carry into every export, and calls label themselves: Me and Others.',
        premium: true,
        translations: {
          es: {
            src: apunteSpeakerNamesEs,
            alt: 'La transcripción de una entrevista con el nombre de cada hablante sobre sus líneas, y cada hablante en su propio color.',
            caption: 'Indica quién habla en cualquier línea, cada uno con su color. Los nombres van en todas las exportaciones, y las llamadas se etiquetan solas: Yo y Otros.',
          },
        },
      },
      {
        src: apunteClip,
        alt: 'Three lines of a meeting transcript selected, and a bar offering to export their audio as a clip.',
        caption: 'Select any lines and export just their audio as a clip. The whole recording exports free.',
        premium: true,
        since: '1.3',
        width: 1600,
        height: 788,
        translations: {
          es: {
            src: apunteClipEs,
            alt: 'Tres líneas de la transcripción de una reunión seleccionadas, y una barra que ofrece exportar su audio como clip.',
            caption: 'Selecciona las líneas que quieras y exporta solo su audio como clip. La grabación completa se exporta gratis.',
          },
        },
      },
      {
        src: apunteLibrarySearch,
        alt: 'Search results for the word memory across the library, each with its timestamp.',
        caption: 'Find a phrase across every transcript you have, down to the line.',
        premium: true,
        translations: {
          es: {
            src: apunteLibrarySearchEs,
            alt: 'Resultados de búsqueda de la palabra memoria en toda la biblioteca, cada uno con su marca de tiempo.',
            caption: 'Encuentra una frase en todas tus transcripciones, hasta la línea exacta.',
          },
        },
      },
      {
        src: apunteExportFormats,
        alt: 'The export menu: plain text, timestamped text, and JSON listed as included, the recording under Audio, then SubRip, WebVTT, CSV, Markdown, HTML, PDF, and Word as more formats.',
        caption: 'Plain text, timestamped text, JSON, and the recording itself export free. SRT, WebVTT, CSV, Markdown, HTML, PDF, and Word come with Premium.',
        translations: {
          es: {
            src: apunteExportFormatsEs,
            alt: 'El menú Exportar: texto sin formato, texto con marcas de tiempo y JSON como incluidos, la grabación en Audio, y luego SubRip, WebVTT, CSV, Markdown, HTML, PDF y Word como más formatos.',
            caption: 'Exportar a texto sin formato, texto con marcas de tiempo, JSON o la grabación misma es gratis. SRT, WebVTT, CSV, Markdown, HTML, PDF y Word vienen con Premium.',
          },
        },
      },
      {
        src: apunteSkins,
        alt: 'The interview in Steno: pale green paper, a red rule between the timestamps and the text, and speaker names in deep colors.',
        caption: 'Five looks, among them Steno, a stenographer\'s pad that is Apunte\'s own.',
        since: '1.3',
        translations: {
          es: {
            src: apunteSkinsEs,
            alt: 'La entrevista en Taquigrafía: papel verde claro, una línea roja entre las marcas de tiempo y el texto, y los nombres de los hablantes en colores intensos.',
            caption: 'Cinco estilos, entre ellos Taquigrafía, una libreta de taquígrafo propia de Apunte.',
          },
        },
      },
      {
        src: apuntePrivacy,
        alt: 'The Privacy pane: Apunte makes no network calls, with the codesign command that verifies it, a note that stored audio is encrypted with a key in the Secure Enclave, and the switch that locks Apunte with Touch ID or your password.',
        caption: 'No network entitlement, and the command that proves it.',
        width: 1120,
        height: 1416,
        translations: {
          es: {
            src: apuntePrivacyEs,
            alt: 'El panel Privacidad: Apunte no hace llamadas de red, con el comando codesign que lo comprueba, una nota de que el audio guardado se cifra con una clave en el Secure Enclave, y el interruptor que bloquea Apunte con Touch ID o tu contraseña.',
            caption: 'Sin permiso de red, y el comando que lo demuestra.',
          },
        },
      },
      /* iPhone and iPad, from the iOS App Store set (Apunte's
         docs/ios/store/Raw, captured 2026-10-16), with captions from its
         Artwork/ios-screenshot-captions.json and -es.json. */
      {
        device: 'iphone',
        src: apunteIphoneLive,
        alt: 'A live recording on iPhone: the header reads Listening, five timestamped lines have arrived, and the Stop button and running time sit along the bottom.',
        caption: 'Words appear while people talk, transcribed on your iPhone as you record.',
        premium: true,
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneLiveEs,
            alt: 'Una grabación en vivo en el iPhone: el encabezado dice Escuchando, han llegado cinco líneas con marca de tiempo y abajo están el botón Detener y el tiempo transcurrido.',
            caption: 'Las palabras aparecen mientras la gente habla, transcritas en tu iPhone mientras grabas.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneTranscript,
        alt: 'An interview transcript on iPhone, every line with its timestamp and its speaker\'s name, above the player.',
        caption: 'Record, or bring in audio and video. Apunte transcribes it on your iPhone, and nothing is uploaded.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneTranscriptEs,
            alt: 'La transcripción de una entrevista en el iPhone, cada línea con su marca de tiempo y el nombre de quien habla, sobre el reproductor.',
            caption: 'Graba, o trae audio y video. Apunte lo transcribe en tu iPhone y no sube nada.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneCassette,
        alt: 'Recording in the Cassette look: a see-through tape with its two reels, the running time on a digital display, and a note that the transcript appears when you stop.',
        caption: 'Recording is free. Choose the Cassette look, and the reels turn while you record.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneCassetteEs,
            alt: 'Grabando con el tema Casete: una cinta transparente con sus dos bobinas, el tiempo en una pantalla digital y una nota de que la transcripción aparece cuando detienes la grabación.',
            caption: 'Grabar es gratis. Elige el tema Casete y las bobinas giran mientras grabas.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneImport,
        alt: 'The library of transcripts, with a menu over the Record button: Transcribe a Call Recording, Choose Videos from Photos, and Choose from Files.',
        caption: 'Choose files from Files, or videos from Photos. Apunte keeps the sound and transcribes it.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneImportEs,
            alt: 'La biblioteca de transcripciones, con un menú sobre el botón de grabar: Transcribir una grabación de llamada, Elegir videos de Fotos y Elegir de Archivos.',
            caption: 'Elige archivos de Archivos, o videos de Fotos. Apunte conserva el sonido y lo transcribe.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneLockScreen,
        alt: 'The Lock Screen with Apunte\'s Live Activity: Recording, a level meter, the running time, and a Stop button.',
        caption: 'The recording stays on your Lock Screen, with its running time and a Stop button.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneLockScreenEs,
            alt: 'La pantalla de bloqueo con la Actividad en vivo de Apunte: Grabando, un medidor de nivel, el tiempo transcurrido y un botón para detener.',
            caption: 'La grabación sigue en tu pantalla de bloqueo, con su duración y un botón para detenerla.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneCalls,
        alt: 'Transcribing a Call: four steps, from recording a call with iPhone\'s own call recording to sharing its audio to Apunte.',
        caption: 'Record a call with iPhone\'s own call recording, then share it to Apunte to transcribe.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneCallsEs,
            alt: 'Transcribir una llamada: cuatro pasos, desde grabar una llamada con la grabación de llamadas del iPhone hasta compartir su audio con Apunte.',
            caption: 'Graba una llamada con la grabación de llamadas del iPhone y compártela con Apunte para transcribirla.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneTransfer,
        alt: 'Send to Your Devices: a one-time code to type on the other device, four transcripts sealed in one file, and a button to send it with AirDrop or Files.',
        caption: 'Send transcripts between your iPhone, iPad, and Mac by AirDrop or cable. One encrypted file, no account.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneTransferEs,
            alt: 'Enviar a tus dispositivos: un código de un solo uso para escribir en el otro dispositivo, cuatro transcripciones listas en un archivo cifrado y un botón para enviarlo con AirDrop o Archivos.',
            caption: 'Envía transcripciones entre tu iPhone, iPad y Mac por AirDrop o cable. Un solo archivo cifrado, sin cuenta.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneSearch,
        alt: 'Search results for "last": six lines from three transcripts, each with its timestamp and the word highlighted.',
        caption: 'Search your whole library down to the line, and jump straight to that moment.',
        premium: true,
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneSearchEs,
            alt: 'Resultados de búsqueda de "última": tres líneas de dos transcripciones, cada una con su marca de tiempo y la palabra resaltada.',
            caption: 'Busca en toda tu biblioteca hasta la línea exacta y salta directo a ese momento.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphoneExport,
        alt: 'The export menu over a transcript: plain text, timestamped text, and JSON included, then SubRip, WebVTT, CSV, Markdown, and HTML under Premium.',
        caption: 'Plain text, timestamps, and JSON are free. Subtitles, spreadsheets, and documents come with Premium.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphoneExportEs,
            alt: 'El menú de exportar sobre una transcripción: texto sin formato, texto con marcas de tiempo y JSON incluidos, y luego SubRip, WebVTT, CSV, Markdown y HTML en Premium.',
            caption: 'El texto, las marcas de tiempo y JSON son gratis. Subtítulos, hojas de cálculo y documentos vienen con Premium.',
          },
        },
      },
      {
        device: 'iphone',
        src: apunteIphonePrivacy,
        alt: 'The Privacy page: Apunte makes no network calls, with where to find App Privacy Report, a note that saved audio is encrypted with a key in the Secure Enclave, and switches for the Lock Screen and backups.',
        caption: 'No account, no analytics, and no network calls. Check it yourself in App Privacy Report.',
        width: 737,
        height: 1600,
        translations: {
          es: {
            src: apunteIphonePrivacyEs,
            alt: 'La página Privacidad: Apunte no hace conexiones de red, con dónde encontrar el Reporte de privacidad de apps, una nota de que el audio guardado se cifra con una clave en el Secure Enclave e interruptores para la pantalla de bloqueo y las copias de seguridad.',
            caption: 'Sin cuenta, sin analíticas y sin conexiones de red. Compruébalo en el Reporte de privacidad de apps.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadLive,
        alt: 'A live recording on iPad: the library in a sidebar, and beside it five timestamped lines under Listening, with the Stop button and running time at the bottom.',
        caption: 'Words appear while people talk, transcribed on your iPad as you record.',
        premium: true,
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadLiveEs,
            alt: 'Una grabación en vivo en el iPad: la biblioteca en una barra lateral y, a su lado, las líneas con marca de tiempo bajo Escuchando, con el botón Detener y el tiempo transcurrido abajo.',
            caption: 'Las palabras aparecen mientras la gente habla, transcritas en tu iPad mientras grabas.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadTranscript,
        alt: 'An interview transcript on iPad, beside the library: every line with its timestamp and its speaker\'s name, above the player.',
        caption: 'Record, or bring in audio and video. Apunte transcribes it on your iPad, and nothing is uploaded.',
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadTranscriptEs,
            alt: 'La transcripción de una entrevista en el iPad, junto a la biblioteca: cada línea con su marca de tiempo y el nombre de quien habla, sobre el reproductor.',
            caption: 'Graba, o trae audio y video. Apunte lo transcribe en tu iPad y no sube nada.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadCassette,
        alt: 'Recording on iPad in the Cassette look: the tape and its two reels beside the library, with the running time on a digital display.',
        caption: 'Recording is free. Choose the Cassette look, and the reels turn while you record.',
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadCassetteEs,
            alt: 'Grabando en el iPad con el tema Casete: la cinta y sus dos bobinas junto a la biblioteca, con el tiempo en una pantalla digital.',
            caption: 'Grabar es gratis. Elige el tema Casete y las bobinas giran mientras grabas.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadImport,
        alt: 'A transcript on iPad, with a menu over the add button offering to choose videos from Photos or files from Files.',
        caption: 'Choose files from Files, or videos from Photos. Apunte keeps the sound and transcribes it.',
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadImportEs,
            alt: 'Una transcripción en el iPad, con un menú sobre el botón para agregar que ofrece elegir videos de Fotos o archivos de Archivos.',
            caption: 'Elige archivos de Archivos, o videos de Fotos. Apunte conserva el sonido y lo transcribe.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadTransfer,
        alt: 'Send to Your Devices on iPad: a one-time code, four transcripts sealed in one file, and a button to send it with AirDrop or Files.',
        caption: 'Send transcripts between your iPhone, iPad, and Mac by AirDrop or cable. One encrypted file, no account.',
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadTransferEs,
            alt: 'Enviar a tus dispositivos en el iPad: un código de un solo uso, cuatro transcripciones listas en un archivo cifrado y un botón para enviarlo con AirDrop o Archivos.',
            caption: 'Envía transcripciones entre tu iPhone, iPad y Mac por AirDrop o cable. Un solo archivo cifrado, sin cuenta.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadSearch,
        alt: 'Search results on iPad for one word across the library, each line with its timestamp and the word highlighted.',
        caption: 'Search your whole library down to the line, and jump straight to that moment.',
        premium: true,
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadSearchEs,
            alt: 'Resultados de búsqueda en el iPad de una palabra en toda la biblioteca, cada línea con su marca de tiempo y la palabra resaltada.',
            caption: 'Busca en toda tu biblioteca hasta la línea exacta y salta directo a ese momento.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadExport,
        alt: 'The export menu beside a transcript on iPad: plain text, timestamped text, and JSON included, and the subtitle, spreadsheet, and document formats under Premium.',
        caption: 'Plain text, timestamps, and JSON are free. Subtitles, spreadsheets, and documents come with Premium.',
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadExportEs,
            alt: 'El menú de exportar junto a una transcripción en el iPad: texto sin formato, texto con marcas de tiempo y JSON incluidos, y los formatos de subtítulos, hojas de cálculo y documentos en Premium.',
            caption: 'El texto, las marcas de tiempo y JSON son gratis. Subtítulos, hojas de cálculo y documentos vienen con Premium.',
          },
        },
      },
      {
        device: 'ipad',
        src: apunteIpadPrivacy,
        alt: 'The Privacy page on iPad: Apunte makes no network calls, with where to find App Privacy Report, a note that saved audio is encrypted with a key in the Secure Enclave, and the Lock Screen switch.',
        caption: 'No account, no analytics, and no network calls. Check it yourself in App Privacy Report.',
        width: 1200,
        height: 1600,
        translations: {
          es: {
            src: apunteIpadPrivacyEs,
            alt: 'La página Privacidad en el iPad: Apunte no hace conexiones de red, con dónde encontrar el Reporte de privacidad de apps, una nota de que el audio guardado se cifra con una clave en el Secure Enclave y el interruptor de la pantalla de bloqueo.',
            caption: 'Sin cuenta, sin analíticas y sin conexiones de red. Compruébalo en el Reporte de privacidad de apps.',
          },
        },
      },
    ],
  },
  {
    slug: 'retazo',
    formerSlugs: ['snippystack'],
    name: 'Retazo',
    platform: 'macOS',
    status: 'Available',
    accent: 'fuchsia',
    accentText: 'text-fuchsia-400',
    icon: Scissors,
    appIcon: retazoIcon,
    span: 'third',
    teaser: 'Clipboard history that lives in your menu bar.',
    summary:
      'Your clipboard, with a memory. Hang screenshots on a clothesline above every window, drag them anywhere, and keep everything on your Mac.',
    description:
      'The Clothesline is a line across the top of your screen, above every window. Screenshots ' +
      'hang on it the moment you take them, ready to drag into any chat, document, or upload, and anything you ' +
      'drag into the menu bar hangs there too.\n\n' +
      'Retazo keeps everything you copy and puts it one click or one shortcut away. Press ⌃⌘V in any app, pick a ' +
      'clip, and ⌘V pastes it right where you were. Screenshots are saved with the text inside them, read on your ' +
      'Mac, so a search finds them. Snippets hold the text you retype, and they work in the Shortcuts app too.\n\n' +
      'Password manager copies are skipped, one-time codes fade after five minutes, and tracking tags are stripped ' +
      'from links. It ships without the outgoing-network entitlement, so the app\'s own code cannot open a network ' +
      'connection. You don\'t have to take that on faith: inspect the signed app yourself with codesign. One ' +
      'purchase, no subscription.\n\n' +
      'Retazo, Spanish for a scrap or snippet, was called Snippystack until version 2.0. Same app, new name, and ' +
      'everything you saved came along.',
    highlights: [
      'A clothesline for your screenshots: they hang on a line across the top of your screen, above every window, ready to drag into any app.',
      'One shortcut, any app: press ⌃⌘V, pick a clip, and paste it where you were. No Accessibility or Input Monitoring permission needed.',
      'Screenshots you can search: text in copied images is read on your Mac by Apple\'s Vision framework, and never uploaded.',
      'No network access, verifiable: the app ships without the network entitlement, so it cannot send your clipboard anywhere. Check it yourself in Terminal.',
    ],
    version: {
      current: '2.2',
      currentFeatures: [
        'Retazo in Spanish, Shortcuts actions included: it follows your Mac\'s language, or you can choose Spanish for Retazo alone',
        'The Clothesline comes down when you press ⌃⌘L or drag something into the menu bar, and at the top edge of the screen only if you turn that on',
        'Mission Control hides the Clothesline, clicks pass through its empty parts to the windows underneath, and it goes back up soon after the pointer leaves its cards',
        'The Clothesline: screenshots and clips hang on a line across the top of your screen, above every window, ready to drag into any app',
        'Drag anything into the menu bar to hang it, or right-click any clip or snippet and choose Hang on Clothesline',
        'Drag clips straight from the panel and the History window into chats, documents, and uploads',
        'A watched screenshots folder, so every screenshot you save hangs on its own',
        'Clipboard history in your menu bar: text, links, code, and images, each one click from your clipboard again',
        'A global shortcut, ⌃⌘V, that opens your clips from any app with no special permissions',
        'Image clips with searchable text, read on your Mac by Apple\'s Vision framework',
        'Snippets for text you retype, with editing, Export and Import, and Shortcuts actions',
        'Copy As (case, Base64, pretty JSON, and more), and Copy Together for several clips at once',
        'Three skins (Glass, Tech, and Notepad), each with its own light and dark design, plus Liquid Glass on macOS 26',
        'Password manager copies skipped, Pause Capture, Auto-Forget, one-time codes that fade, and tracking tags removed from links',
      ],
      next: '2.3',
      // 2.3's words follow its approved What's New (Retazo's Marketing/App Store
      // Listing.md). The changes for its release day are in Website Drafts 2.3.md.
      nextFeatures: [
        'Optional sync for your snippets between your Macs, through a folder you choose in iCloud Drive: off until you turn it on, locked on your Mac with a key only your Macs have, and never your clipboard history',
      ],
    },
    appStoreUrl: 'https://apps.apple.com/us/app/retazo-clipboard-history/id6765705718?mt=12',
    price: '$2.99',
    requires: 'macOS 14 or later',
    languageSince: { es: '2.2' },
    screenshots: [
      {
        src: retazoMenuBar,
        alt: 'Retazo\'s panel open below the scissors icon in the menu bar, listing recent clips: a pinned email address, a one-time code, meeting notes, links, a screenshot, and a line of code, each with the app it came from.',
        caption: 'Everything you copy, kept in the menu bar. Click a clip, and ⌘V pastes it where you were.',
        translations: {
          es: {
            alt: 'El panel de Retazo abierto bajo el ícono de tijeras en la barra de menús, con los recortes recientes: un correo electrónico fijado, un código de un solo uso, notas de una reunión, enlaces, una captura de pantalla y una línea de código, cada uno con la app de la que vino.',
            caption: 'Todo lo que copias, guardado en la barra de menús. Haz clic en un recorte y ⌘V lo pega donde estabas.',
          },
        },
      },
      {
        src: retazoClothesline,
        alt: 'The Clothesline under the menu bar: a cord with wooden clothespins holding a Drag Here to Hang spot, a note, and four screenshots on paper cards.',
        caption: 'Screenshots and clips hang above every window. Drag them into any app, or drag anything into the menu bar to hang it.',
      },
      {
        src: retazoSkins,
        alt: 'The same list of clips in three skins side by side: frosted Liquid Glass, Tech in green on black, and Notepad on ruled paper with a highlighter.',
        caption: 'Glass, Tech, and Notepad, each with its own light and dark design. Switch any time in Settings.',
        translations: {
          es: {
            alt: 'La misma lista de recortes en tres estilos, uno al lado del otro: Liquid Glass esmerilado, Tech en verde sobre negro y Notepad sobre papel rayado con un resaltador.',
            caption: 'Glass, Tech y Notepad, cada uno con su diseño claro y oscuro. Cámbialos cuando quieras en la configuración.',
          },
        },
      },
      {
        src: retazoImageClips,
        alt: 'The History window with a screenshot of a Q3 Roadmap slide selected. The detail pane shows the image and, beneath it, the text read from it.',
        caption: 'Text in copied images is read on your Mac, so a search finds that one screenshot.',
        translations: {
          es: {
            alt: 'La ventana de historial con la captura de una diapositiva de Q3 Roadmap seleccionada. El panel de detalle muestra la imagen y, debajo, el texto leído de ella.',
            caption: 'El texto de las imágenes copiadas se lee en tu Mac, así que una búsqueda encuentra esa captura.',
          },
        },
      },
      {
        src: retazoShortcut,
        alt: 'Retazo\'s welcome screen in the Tech skin, showing the keys Control, Command, and V under the line Always One Shortcut Away.',
        caption: 'Press ⌃⌘V in any app to open your clips. No Accessibility or Input Monitoring permission needed.',
        translations: {
          es: {
            alt: 'La pantalla de bienvenida de Retazo en el estilo Tech, con las teclas Control, Comando y V bajo la frase Always One Shortcut Away.',
            caption: 'Presiona ⌃⌘V en cualquier app para abrir tus recortes. No necesita permisos de Accesibilidad ni de Monitoreo de entrada.',
          },
        },
      },
      {
        src: retazoPrivacy,
        alt: 'Retazo\'s Privacy settings in the Notepad skin: Skip Passwords and Hidden Copies, Forget One-Time Codes, and Remove Trackers From Links are checked, above buttons to pause capture and an Auto-Forget menu.',
        caption: 'Password manager copies are skipped, one-time codes fade after five minutes, and you can pause capture any time.',
        translations: {
          es: {
            alt: 'La configuración de privacidad de Retazo en el estilo Notepad: Skip Passwords and Hidden Copies, Forget One-Time Codes y Remove Trackers From Links están marcadas, sobre los botones para pausar la captura y un menú de Auto-Forget.',
            caption: 'Las copias de gestores de contraseñas no se guardan, los códigos de un solo uso desaparecen a los cinco minutos y puedes pausar la captura cuando quieras.',
          },
        },
      },
      {
        src: retazoHistory,
        alt: 'The History window in the Tech skin with three clips selected, and buttons to Copy Together, Pin All, or Delete them.',
        caption: 'Filter by kind or by the app a clip came from, then copy several together, or right-click for Copy As.',
        translations: {
          es: {
            alt: 'La ventana de historial en el estilo Tech con tres recortes seleccionados y botones para Copy Together, Pin All o Delete.',
            caption: 'Filtra por tipo o por la app de la que vino un recorte, copia varios juntos o haz clic derecho para Copy As.',
          },
        },
      },
      {
        src: retazoSnippets,
        alt: 'The Snippets tab listing saved text: an email signature, a studio address, a thank-you reply, a bug report template, an out-of-office message, and a weekly check-in.',
        caption: 'Save the text you retype, edit it any time, and copy it from the Shortcuts app, too.',
        translations: {
          es: {
            alt: 'La pestaña Snippets con texto guardado: una firma de correo, la dirección de un estudio, una respuesta de agradecimiento, una plantilla de reporte de errores, un mensaje de fuera de la oficina y un seguimiento semanal.',
            caption: 'Guarda el texto que escribes una y otra vez, edítalo cuando quieras y cópialo también desde la app Atajos.',
          },
        },
      },
    ],
  },
  {
    slug: 'amparo',
    name: 'Amparo',
    platform: 'iOS',
    status: 'Available',
    accent: 'pink',
    accentText: 'text-pink-400',
    icon: Smartphone,
    appIcon: amparoIcon,
    span: 'two-thirds',
    teaser: 'Private cycle tracking that never leaves your iPhone.',
    summary: 'Privacy-first cycle tracking for iPhone. Your body, your data — no cloud, no noise.',
    description:
      'Amparo is a cycle-tracking app for iPhone built around privacy, clarity, and emotional ease. ' +
      'Instead of turning your body into a dashboard of warnings and streaks, Amparo helps you log symptoms, ' +
      'track moods, and notice patterns — with a calmer, more human interface that never judges or alarms.\n\n' +
      'Everything stays on your device. No account required. No cloud sync.\n\n' +
      'Amparo describes what you log. It does not diagnose, and it is not a method of contraception.',
    highlights: [
        'Local-only storage: your cycle data never leaves your iPhone — no accounts, no servers',
        'Log symptoms, moods, and cycle phases with a calm, shame-free interface',
        'Pattern insights that describe your own rhythms: never a diagnosis, never a contraceptive',
    ],
    version: {
      current: '1.5',
      currentFeatures: [
        'The whole app in English and Spanish, following your iPhone\'s language, widgets and Siri included',
        'Kept out of iCloud Backup by default, so your data stays on your iPhone unless you choose otherwise',
        'Move to a New iPhone: an encrypted, one-time-code transfer by AirDrop, with no cloud in between',
        'Bring your history from Apple Health, Clue, or Flo, read on your iPhone and never uploaded',
        'Your patterns: when your symptoms usually arrive, each one cycle by cycle, and an optional heads-up the morning before',
        'Pattern Notes: an optional note when your cycles start running shorter or longer, vary more, or go 60 days without a period',
        'Perimenopause Notes: if you choose, a look at whether your cycle lengths show the patterns clinicians use to describe the menopausal transition, with the dates they rest on, in Insights and the Doctor Visit Summary',
        'Predictions with confidence levels and ranges, ovulation confirmed by temperature, and next-period timing from that rise',
        'Temperatures in Celsius or Fahrenheit, following your iPhone\'s region until you choose',
        'A Doctor Visit Summary: a PDF of your cycles, patterns, and temperatures to share with a clinician',
        'Discreet Mode for notifications and the Lock Screen, plus app icons that don\'t look like a cycle tracker',
        'Keep My History: automatically delete entries older than a period you choose',
        'Four looks: Midnight, Daylight, Notepad, and Plain, with widgets and the Live Activity to match',
        'Widgets for the Home Screen, the Lock Screen, and StandBy, plus a control for Control Center and the Action button',
        'Designed for iPhone Duo: unfold it, and every tab spreads into two columns, with the whole day\'s log on one screen',
        'The Calendar shows everything you logged for a day beside the month',
        'VoiceOver, Voice Control, larger text, and Increase Contrast, with charts you can hear',
        'Siri keeps quiet about your cycle while your iPhone is locked',
      ],
      next: '1.6',
      nextFeatures: [
        'What\'s next is still being decided. Whatever it is, your data will stay on your iPhone.',
      ],
    },
    appStoreUrl: 'https://apps.apple.com/us/app/amparo/id6765911709',
    price: '$4.99',
    requires: 'iOS 17.6 or later',
    languageSince: { es: '1.2' },
    screenshots: [
      {
        src: amparoHome,
        alt: 'Amparo\'s Home screen: a ring showing cycle day 12 of 29 in the follicular phase, cards for the next period in 18 days and the fertile window, two symptoms coming up, and a Period Started button.',
        caption: 'Where you are, when your period\'s due, and what\'s coming up, all from your own logs.',
        translations: {
          es: {
            src: amparoHomeEs,
            alt: 'La pantalla Inicio de Amparo: un anillo que muestra el día 12 de 29 en la fase folicular, tarjetas con el próximo periodo en 18 días y la ventana fértil, dos síntomas que se acercan y un botón Empezó mi periodo.',
            caption: 'Dónde estás, cuándo llega tu periodo y lo que viene, todo a partir de tus propios registros.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoPrivacy,
        alt: 'Settings opens with Only on This iPhone, saying the data never leaves the phone, then the four looks under Appearance, the temperature unit, and the reminders.',
        caption: 'No account, no cloud, and no tracking. Your data even stays out of iCloud Backup unless you choose.',
        translations: {
          es: {
            src: amparoPrivacyEs,
            alt: 'Configuración abre con Solo en este iPhone, que dice que los datos nunca salen del teléfono, y sigue con los cuatro estilos de Apariencia, la unidad de temperatura y los recordatorios.',
            caption: 'Sin cuenta, sin nube y sin rastreo. Tus datos ni siquiera van al respaldo de iCloud, a menos que tú lo elijas.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoPatterns,
        alt: 'Your Patterns lists six symptoms and when each usually arrives, such as bloating 2 to 4 days before a period in 5 of the last 6 cycles, above a temperature chart marking the rise after ovulation.',
        caption: 'When your symptoms usually arrive, learned from your own logs, plus the temperature rise after ovulation.',
        translations: {
          es: {
            src: amparoPatternsEs,
            alt: 'Tus patrones enumera seis síntomas y cuándo suele llegar cada uno, como la hinchazón de 2 a 4 días antes del periodo en 5 de los últimos 6 ciclos, sobre una gráfica de temperatura que marca el aumento después de la ovulación.',
            caption: 'Cuándo suelen llegar tus síntomas, aprendido de tus propios registros, y el aumento de temperatura después de la ovulación.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoPerimenopause,
        alt: 'Perimenopause Notes in Insights: your cycle length has varied in a lasting way, three dated changes of a week or more, the other causes that look the same, and a note that Amparo can\'t diagnose anything.',
        caption: 'If you choose, Amparo looks in your logs for the cycle patterns clinicians use to describe the menopausal transition.',
        translations: {
          es: {
            src: amparoPerimenopauseEs,
            alt: 'Notas de perimenopausia en Análisis: la duración de tu ciclo ha variado de forma duradera, tres cambios con fecha de una semana o más, las otras causas que se ven igual y una nota de que Amparo no puede diagnosticar nada.',
            caption: 'Si tú lo eliges, Amparo busca en tus registros los patrones del ciclo que describen la transición a la menopausia.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoPatternDetail,
        alt: 'Bloating up close: usually 2 to 4 days before a period in 5 of the last 6 cycles, a cycle-by-cycle chart of the days it was logged, headache and food cravings often logged with it, and the moods on those days.',
        caption: 'Tap a symptom to see when it showed up each cycle, and what tends to come with it.',
        translations: {
          es: {
            src: amparoPatternDetailEs,
            alt: 'La hinchazón de cerca: suele ser de 2 a 4 días antes del periodo, en 5 de los últimos 6 ciclos, con una gráfica ciclo a ciclo de los días en que se registró, el dolor de cabeza y los antojos que suelen registrarse con ella, y el ánimo de esos días.',
            caption: 'Toca un síntoma para ver cuándo apareció en cada ciclo y qué suele venir con él.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoInsights,
        alt: 'Insights: an average cycle of 29 days, an average period of 5 days, and 153 days logged, then the Doctor Visit Summary and charts of basal body temperature and cycle length.',
        caption: 'Cycle lengths and temperatures over time, plus a summary PDF to share with your doctor.',
        translations: {
          es: {
            src: amparoInsightsEs,
            alt: 'Análisis: un ciclo promedio de 29 días, un periodo promedio de 5 días y 153 días registrados, luego el Resumen para la consulta médica y gráficas de temperatura basal y duración del ciclo.',
            caption: 'La duración de tus ciclos y tus temperaturas a lo largo del tiempo, y un PDF de resumen para compartir con tu médico.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoSkins,
        alt: 'The Home screen in the Notepad look: lined, cream-colored paper, a handwritten Amparo title, and the cycle ring in warm ink colors.',
        caption: 'Midnight, Daylight, Notepad, or Plain, and your widgets follow along.',
        translations: {
          es: {
            src: amparoSkinsEs,
            alt: 'La pantalla Inicio con el estilo Libreta: papel rayado color crema, el título Amparo escrito a mano y el anillo del ciclo en tonos de tinta cálidos.',
            caption: 'Medianoche, Luz de día, Libreta o Sencillo, y tus widgets también cambian.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoCalendar,
        alt: 'The October calendar with period days, fertile days, and logged days marked, and the symptoms and moods logged on October 16 below it.',
        caption: 'Periods, predictions, and the days you\'ve logged, with every detail a tap away.',
        translations: {
          es: {
            src: amparoCalendarEs,
            alt: 'El calendario de octubre con los días de periodo, los días fértiles y los días registrados marcados, y debajo los síntomas y el ánimo registrados el 16 de octubre.',
            caption: 'Periodos, predicciones y los días que registraste, con cada detalle a un toque.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoLog,
        alt: 'Logging October 16: flow, symptoms grouped into pain, digestion, skin, energy, and mental, two moods selected, energy set to High, and body temperature.',
        caption: 'Flow, symptoms, moods, energy, and temperature, all on one screen.',
        translations: {
          es: {
            src: amparoLogEs,
            alt: 'El registro del 16 de octubre: flujo, síntomas agrupados en dolor, digestión, piel, energía y mente, dos estados de ánimo seleccionados, energía en Alta y temperatura corporal.',
            caption: 'Flujo, síntomas, ánimo, energía y temperatura, todo en una sola pantalla.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoMove,
        alt: 'Move to a New iPhone, in three steps: seal the data with a one-time code, send it by AirDrop, and unlock it on the new iPhone.',
        caption: 'Switch phones without the cloud. Your data goes straight to your new iPhone, locked with a one-time code.',
        translations: {
          es: {
            src: amparoMoveEs,
            alt: 'Pasar a un nuevo iPhone, en tres pasos: sellar los datos con un código de un solo uso, enviarlos por AirDrop y desbloquearlos en el nuevo iPhone.',
            caption: 'Cambia de teléfono sin la nube. Tus datos van directo a tu iPhone nuevo, protegidos con un código de un solo uso.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoHistory,
        alt: 'Bring Your History, with steps for exporting from Apple Health, Clue, and Flo, and a Choose a File button.',
        caption: 'Bring your past periods from Apple Health, Clue, or Flo. The file is read on your iPhone and never uploaded.',
        translations: {
          es: {
            src: amparoHistoryEs,
            alt: 'Trae tu historial, con los pasos para exportar desde la app Salud, Clue y Flo, y un botón Elegir un archivo.',
            caption: 'Trae tus periodos anteriores desde la app Salud de Apple, Clue o Flo. El archivo se lee en tu iPhone y nunca se sube.',
          },
        },
        width: 737,
        height: 1600,
      },
      {
        src: amparoIcons,
        alt: 'The App Icon picker with four icons: the Amparo drop, a crescent moon called Dusk, a leaf, and a ring called Glow.',
        caption: 'Pick a Home Screen icon that doesn\'t look like a cycle tracker.',
        translations: {
          es: {
            src: amparoIconsEs,
            alt: 'El selector Icono de la app con cuatro iconos: la gota de Amparo, una luna creciente llamada Atardecer, una hoja y un anillo llamado Resplandor.',
            caption: 'Elige un icono para la pantalla de inicio que no parezca de una app del ciclo.',
          },
        },
        width: 737,
        height: 1600,
      },
      /* iPhone Duo, unfolded: 1.5 lays out every tab in two columns, from
         Amparo's docs/screenshots/Raw/Duo inner (captured 2026-10-21). */
      {
        device: 'duo',
        src: amparoDuo,
        alt: 'Amparo\'s Home screen unfolded on iPhone Duo: the cycle ring, the follicular phase, and two symptoms coming up on the left; the next period in 18 days, the fertile window, and the Period Started button on the right; and the tabs in a rail along the right edge.',
        caption: 'Designed for iPhone Duo: unfold it, and every tab spreads into two columns.',
        translations: {
          es: {
            src: amparoDuoEs,
            alt: 'La pantalla Inicio de Amparo abierta en el iPhone Duo: el anillo del ciclo, la fase folicular y dos síntomas que se acercan a la izquierda; el próximo periodo en 18 días, la ventana fértil y el botón Empezó mi periodo a la derecha, y las pestañas en un riel en el borde derecho.',
            caption: 'Diseñada para el iPhone Duo: al abrirlo, cada pestaña se reparte en dos columnas.',
          },
        },
        width: 1600,
        height: 1126,
      },
      {
        device: 'duo',
        src: amparoDuoLog,
        alt: 'Logging October 21 unfolded on iPhone Duo: flow, symptoms, and moods on the left; energy, temperature, cervical mucus, activity, and notes on the right, with nothing to scroll to.',
        caption: 'The whole day\'s log on one screen.',
        translations: {
          es: {
            src: amparoDuoLogEs,
            alt: 'El registro del 21 de octubre abierto en el iPhone Duo: flujo, síntomas y ánimo a la izquierda; energía, temperatura, moco cervical, actividad y notas a la derecha, sin nada que desplazar.',
            caption: 'Todo el registro del día en una sola pantalla.',
          },
        },
        width: 1600,
        height: 1126,
      },
      {
        device: 'duo',
        src: amparoDuoCalendar,
        alt: 'The Calendar unfolded on iPhone Duo: October on the left, and on the right everything logged on October 21: symptoms, moods, energy, cervical mucus, and notes.',
        caption: 'Unfolded, everything you logged for a day sits beside the month.',
        translations: {
          es: {
            src: amparoDuoCalendarEs,
            alt: 'El Calendario abierto en el iPhone Duo: octubre a la izquierda y, a la derecha, todo lo registrado el 21 de octubre: síntomas, ánimo, energía, moco cervical y notas.',
            caption: 'Al abrirlo, todo lo que registraste en un día queda junto al mes.',
          },
        },
        width: 1600,
        height: 1126,
      },
      {
        device: 'duo',
        src: amparoDuoInsights,
        alt: 'Insights unfolded on iPhone Duo: the averages across the top, the Doctor Visit Summary, and the basal body temperature and cycle length charts side by side, with more in two columns below.',
        caption: 'Your charts side by side, and your patterns beside your history below.',
        translations: {
          es: {
            src: amparoDuoInsightsEs,
            alt: 'Análisis abierto en el iPhone Duo: los promedios arriba, el Resumen para la consulta médica y las gráficas de temperatura basal y duración del ciclo una junto a la otra, con más en dos columnas debajo.',
            caption: 'Tus gráficas una junto a la otra, y debajo tus patrones junto a tu historial.',
          },
        },
        width: 1600,
        height: 1126,
      },
      {
        device: 'duo',
        src: amparoDuoSkins,
        alt: 'Home unfolded on iPhone Duo in the Notepad look: lined, cream-colored paper, the cycle ring and the symptoms coming up on the left, and the cards and the Period Started button on the right.',
        caption: 'Your look unfolds with it. Here, Notepad.',
        translations: {
          es: {
            src: amparoDuoSkinsEs,
            alt: 'Inicio abierto en el iPhone Duo con el estilo Libreta: papel rayado color crema, el anillo del ciclo y los síntomas que se acercan a la izquierda, y las tarjetas y el botón Empezó mi periodo a la derecha.',
            caption: 'Tu estilo se abre con él. Aquí, Libreta.',
          },
        },
        width: 1600,
        height: 1126,
      },
    ],
  },
];

/** A project is "announced" once it has a summary. Unannounced ones show a
 *  codename card and have no detail page. */
export const isAnnounced = (project: Project) => Boolean(project.summary);

/** A project is "shipped" once it is on the App Store. Its page drops the lab
 *  framing and becomes a product page: download button up top, price, and
 *  screenshots. See MAINTAINING.md → "Shipped App Pages". */
export const isShipped = (project: Project) => project.status === 'Available';

/** A Mac app with no iPhone or iPad version, whose download button says "Mac
 *  App Store" so an iPhone visitor knows before tapping. */
export const isMacOnly = (project: Project) => project.platform === 'macOS' && !project.alsoOn;

/** The project's platforms as one line: "macOS", or "macOS · iOS" for an app
 *  that is also on a second one. */
export const platformsOf = (project: Project) =>
  project.alsoOn ? `${project.platform} · ${project.alsoOn.platform}` : project.platform;

export const getProjectBySlug = (slug: string | null) => {
  const project = projects.find(
    (item) => item.slug === slug || (slug !== null && item.formerSlugs?.includes(slug)),
  );
  return project && isAnnounced(project) ? project : undefined;
};
