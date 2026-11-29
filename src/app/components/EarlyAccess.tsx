import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, FlaskConical, Loader2, Send } from 'lucide-react';
import { projects, platformsOf } from '../data/projects';
import type { Language } from '../data/languages';
import { useLanguage } from '../i18n/context';
import { localizeProject } from '../i18n/projects';
import { hashFor } from '../i18n/route';

/* ─────────────────────────────────────────────────────────────────────────────
   Where the form posts. Submissions land in retrac.labs@gmail.com by way of
   Formspree, because GitHub Pages is static and cannot receive a form post
   itself. The free tier covers 50 replies a month across the whole account, so
   keep an eye on the Formspree dashboard if the beta program gets busy.

   To point this somewhere else, make a new form at https://formspree.io and
   paste its endpoint here. If the value is ever left as a placeholder, the page
   swaps the submit button for an amber "not connected yet" banner, so a visitor
   is never left filling in a form that quietly goes nowhere.
   ───────────────────────────────────────────────────────────────────────────── */
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mnpqkgqo';

const isConfigured = !FORMSPREE_ENDPOINT.includes('REPLACE_WITH_YOUR_FORM_ID');

/* Every answer is sent in English, whatever language the page is in, so the
   inbox reads the same for every tester; only what the visitor sees is
   translated. The subject line says which language the form was in. */
type Option = { value: string; es: string };

const AGE_RANGES: Option[] = [
  { value: '17 or under', es: '17 o menos' },
  { value: '18–24', es: '18–24' },
  { value: '25–34', es: '25–34' },
  { value: '35–44', es: '35–44' },
  { value: '45–54', es: '45–54' },
  { value: '55–64', es: '55–64' },
  { value: '65 or over', es: '65 o más' },
  { value: 'Prefer not to say', es: 'Prefiero no decirlo' },
];

// Deliberately broad. The point is to know roughly who is testing, not where
// anybody works.
const INDUSTRIES: Option[] = [
  { value: 'Healthcare or mental health', es: 'Salud o salud mental' },
  { value: 'Education', es: 'Educación' },
  { value: 'Technology or software', es: 'Tecnología o software' },
  { value: 'Science or research', es: 'Ciencia o investigación' },
  { value: 'Legal', es: 'Derecho' },
  { value: 'Finance or accounting', es: 'Finanzas o contabilidad' },
  { value: 'Creative, design, or architecture', es: 'Artes, diseño o arquitectura' },
  { value: 'Media, writing, or journalism', es: 'Medios, escritura o periodismo' },
  { value: 'Trades, manufacturing, or logistics', es: 'Oficios, manufactura o logística' },
  { value: 'Retail, food, or hospitality', es: 'Comercio, restaurantes u hotelería' },
  { value: 'Public sector or nonprofit', es: 'Sector público u organización sin fines de lucro' },
  { value: 'Student', es: 'Estudiante' },
  { value: 'Retired', es: 'Persona jubilada' },
  { value: 'Other', es: 'Otro' },
  { value: 'Prefer not to say', es: 'Prefiero no decirlo' },
];

// Product lines rather than model names: a line does not go stale the week a
// new model ships, and "make year" below carries the detail anyway.
const DEVICES: Option[] = [
  { value: 'MacBook Air or MacBook Pro', es: 'MacBook Air o MacBook Pro' },
  { value: 'iMac, Mac mini, Mac Studio, or Mac Pro', es: 'iMac, Mac mini, Mac Studio o Mac Pro' },
  { value: 'iPhone', es: 'iPhone' },
  { value: 'iPad', es: 'iPad' },
  { value: 'Apple Watch', es: 'Apple Watch' },
  { value: 'Apple TV', es: 'Apple TV' },
  { value: 'Apple Vision Pro', es: 'Apple Vision Pro' },
];

const MAKE_YEARS: Option[] = [
  ...['2026', '2025', '2024', '2023', '2022', '2021', '2020'].map((year) => ({ value: year, es: year })),
  { value: '2019 or earlier', es: '2019 o antes' },
  { value: 'Not sure', es: 'No lo sé' },
];

/* Built from projects.ts rather than typed out again here, so a teaser only
   ever has to be edited in one place. The hint is what lets someone decide
   whether they are a fit: a codename with nothing attached to it is not a
   question anybody can answer, and it is not reasonable to ask someone to
   install unfinished software without saying roughly what it is. */
const STATUS_WORDS: Record<Language, Record<string, string>> = {
  en: { Available: 'shipping', 'In Development': 'in development', Testing: 'testing', 'Beta Testing': 'beta testing' },
  es: { Available: 'disponible', 'In Development': 'en desarrollo', Testing: 'en pruebas', 'Beta Testing': 'en beta' },
};

const appsFor = (language: Language): { value: string; label: string; hint: string }[] => [
  ...projects.map((english) => {
    const { project } = localizeProject(english, language);
    return {
      value: project.name,
      label: project.name,
      hint:
        `${platformsOf(project)}, ${STATUS_WORDS[language][project.status] ?? project.status.toLowerCase()}. ` +
        (project.teaser ?? (language === 'es' ? 'Aún no se describe públicamente.' : 'Not described publicly yet.')),
    };
  }),
  {
    value: 'Whatever needs testers most',
    label: language === 'es' ? 'La que más necesite testers' : 'Whatever needs testers most',
    hint:
      language === 'es'
        ? 'Con gusto pruebo la versión a la que le falte gente.'
        : 'Happy to be pointed at whichever build is short of people.',
  },
];

const TIME_COMMITMENTS: Option[] = [
  { value: 'A few minutes a week', es: 'Unos minutos a la semana' },
  { value: 'About an hour a week', es: 'Alrededor de una hora a la semana' },
  { value: 'Several hours a week', es: 'Varias horas a la semana' },
  { value: 'As much as a build needs', es: 'Lo que necesite cada versión' },
];

const FEEDBACK_STYLES: Option[] = [
  { value: 'Happy to write up detailed reports', es: 'Con gusto escribo reportes detallados' },
  { value: 'Short notes when something stands out', es: 'Notas breves cuando algo me llame la atención' },
  { value: "I'd rather just use it and flag anything broken", es: 'Prefiero solo usarla y avisar si algo falla' },
];

// Apple's own names for these, in each language.
const ASSISTIVE_TECH: Option[] = [
  { value: 'VoiceOver', es: 'VoiceOver' },
  { value: 'Larger or Dynamic Type', es: 'Texto más grande' },
  { value: 'Reduce Motion', es: 'Reducir movimiento' },
  { value: 'Increase Contrast', es: 'Aumentar contraste' },
  { value: 'Voice Control or Switch Control', es: 'Control por voz o Control por botón' },
  { value: 'None of these', es: 'Ninguna de estas' },
];

const labelOf = (option: Option, language: Language) => (language === 'es' ? option.es : option.value);

/* The page's own words. */
const COPY = {
  en: {
    back: 'Back to Lab',
    badge: 'LAB RATS WANTED',
    titleTop: 'There Is No Lab',
    titleBottom: 'Without You',
    lead:
      'Retrac Labs is a small operation. There is no QA department, no focus group, and no analytics quietly ' +
      'watching how you use anything, and that last one is the whole point of how these apps are built.',
    lead2:
      'Which means the only way a build gets better is that a real person runs it on a real Mac or iPhone and ' +
      'tells us what went wrong. Every app in the lab exists because someone did that. The application house ' +
      "doesn't stand without its testers.",
    stepsHeading: 'What Testing Actually Involves',
    steps: [
      [
        'Fill in the form below.',
        'It tells us which of your devices a build would even run on. Nothing here is sold, shared, or added to a mailing list.',
      ],
      [
        'Wait for an invite that fits.',
        "We'll email you when a build matches your hardware. You may not hear from us for a while. That is normal, and it is not a rejection.",
      ],
      [
        'Install through TestFlight.',
        "Apple's own beta tool. You'll get a link, tap Install, and the app lands next to everything else. Free, and you can leave at any time. Apple requires testers to be 13 or older.",
      ],
      [
        'Use it like you would any app.',
        "Don't go hunting for bugs on our behalf. The useful report is the ordinary one: what you were trying to do, what happened instead.",
      ],
      [
        'Tell us when it breaks.',
        "Reply to the email, or shake the phone and use TestFlight's built-in feedback. A screenshot and one sentence beats a perfect bug report you never send.",
      ],
    ] as [string, string][],
    formHeading: 'Sign Up to Test',
    formLead:
      'Everything except your email is optional. The more you fill in, the better we can match you to a build ' +
      'that will actually run.',
    subject: 'Retrac Labs: new beta tester',
    selectOne: 'Select one',
    optional: 'Optional',
    email: ['Email', 'Where the TestFlight invite goes. Nothing else is ever sent here.'],
    emailPlaceholder: 'you@example.com',
    name: ['What should we call you?', 'First name or a handle. Optional.'],
    age: ['Age range', 'Apple requires TestFlight users to be 13 or older.'],
    industry: ['Industry you work in', "Broad strokes only. We don't need your employer or job title."],
    devices: ['Which Apple devices could you test on?', "Tick everything you'd be willing to install a beta on."],
    year: [
      'Roughly what year is your main test device?',
      "The Mac or iPhone you'd actually reach for. Apple menu > About This Mac, or Settings > General > About.",
    ],
    model: ['Exact model, if you know it', 'Optional, but it helps. Something like "MacBook Air M2" or "iPhone 15 Pro".'],
    os: [
      'What version of macOS / iOS / iPadOS are you on?',
      'Apple menu > About This Mac, or Settings > General > About > Software Version.',
    ],
    apps: [
      "Anything in the lab you're particularly curious about?",
      'Codenames stay codenames until an app ships, but here is roughly what each one does.',
    ],
    time: ['How much time could you realistically give it?', undefined],
    feedback: ['How do you prefer to give feedback?', undefined],
    assistive: [
      'Do you use any of these accessibility features?',
      'Testers who do catch things nobody else does. This is one of the most useful answers on the form.',
    ],
    region: ['Country or region', 'So we know which time zone and locale a build is being used in.'],
    notes: ['Anything else we should know?', undefined],
    notesPlaceholder:
      "Optional. What you'd want out of an app like these, what frustrates you about the ones you use now, anything at all.",
    whatHappens:
      'What happens to this: it lands in retrac.labs@gmail.com and stays there. It is not sold, not shared, and ' +
      "not fed to any analytics service. Ask us to delete it at any time and it's gone.",
    notConnected: "This form isn't connected yet.",
    notConnectedBefore: 'Nothing would be delivered, so the submit button is switched off. In the meantime, email',
    notConnectedAfter: "and you'll be added by hand.",
    sending: 'Sending',
    submit: 'Put me on the list',
    errorDetail: (detail: string) =>
      `That did not send (${detail}). Email retrac.labs@gmail.com and we will sign you up by hand.`,
    errorGeneric: 'The form did not go through. Email retrac.labs@gmail.com and we will sign you up by hand.',
    errorConnection:
      'That did not send; the connection dropped. Email retrac.labs@gmail.com and we will sign you up by hand.',
  },
  es: {
    back: 'Volver al laboratorio',
    badge: 'SE BUSCAN RATAS DE LABORATORIO',
    titleTop: 'No hay laboratorio',
    titleBottom: 'sin ti',
    lead:
      'Retrac Labs es una operación pequeña. No hay departamento de control de calidad, grupos de enfoque ni ' +
      'analíticas que observen en silencio cómo usas cualquier cosa, y eso último es justo la idea detrás de ' +
      'cómo están hechas estas apps.',
    lead2:
      'Así que la única forma de que una versión mejore es que una persona real la use en una Mac o un iPhone ' +
      'reales y nos diga qué salió mal. Cada app del laboratorio existe porque alguien lo hizo. Este laboratorio ' +
      'no se sostiene sin sus testers.',
    stepsHeading: 'En qué consiste probar',
    steps: [
      [
        'Llena el formulario de abajo.',
        'Nos dice en cuáles de tus dispositivos podría funcionar una versión. Nada de esto se vende, se comparte ni se agrega a una lista de correo.',
      ],
      [
        'Espera una invitación que te quede.',
        'Te escribiremos cuando haya una versión para tu equipo. Puede que no sepas de nosotros por un tiempo. Es normal y no es un rechazo.',
      ],
      [
        'Instálala con TestFlight.',
        'Es la herramienta de betas de la propia Apple. Recibes un enlace, tocas Instalar y la app aparece junto a todo lo demás. Es gratis y puedes salirte cuando quieras. Apple exige que quienes prueban tengan 13 años o más.',
      ],
      [
        'Úsala como usarías cualquier app.',
        'No salgas a cazar errores por nosotros. El reporte útil es el común: qué intentabas hacer y qué pasó en su lugar.',
      ],
      [
        'Avísanos cuando falle.',
        'Responde al correo, o agita el teléfono y usa los comentarios integrados de TestFlight. Una captura de pantalla y una frase valen más que un reporte perfecto que nunca envías.',
      ],
    ] as [string, string][],
    formHeading: 'Inscríbete para probar',
    formLead:
      'Todo es opcional excepto tu correo. Mientras más llenes, mejor podremos asignarte una versión que de ' +
      'verdad funcione en tu equipo.',
    subject: 'Retrac Labs: new beta tester (Spanish form)',
    selectOne: 'Elige una opción',
    optional: 'Opcional',
    email: ['Correo', 'Ahí llega la invitación de TestFlight. Nunca se envía nada más a esta dirección.'],
    emailPlaceholder: 'tu@ejemplo.com',
    name: ['¿Cómo te llamamos?', 'Tu nombre o un apodo. Opcional.'],
    age: ['Rango de edad', 'Apple exige que quienes usan TestFlight tengan 13 años o más.'],
    industry: ['Sector en el que trabajas', 'Solo a grandes rasgos. No necesitamos saber tu empleador ni tu puesto.'],
    devices: ['¿En qué dispositivos Apple podrías probar?', 'Marca todos en los que instalarías una beta.'],
    year: [
      '¿De qué año es, más o menos, tu dispositivo principal de prueba?',
      'La Mac o el iPhone que de verdad usarías. Menú Apple > Acerca de esta Mac, o Configuración > General > Información.',
    ],
    model: ['Modelo exacto, si lo sabes', 'Opcional, pero ayuda. Algo como “MacBook Air M2” o “iPhone 15 Pro”.'],
    os: [
      '¿Qué versión de macOS, iOS o iPadOS tienes?',
      'Menú Apple > Acerca de esta Mac, o Configuración > General > Información.',
    ],
    apps: [
      '¿Hay algo del laboratorio que te dé curiosidad en particular?',
      'Los nombres en clave siguen siéndolo hasta que una app sale, pero esto es más o menos lo que hace cada una.',
    ],
    time: ['¿Cuánto tiempo podrías dedicarle de forma realista?', undefined],
    feedback: ['¿Cómo prefieres dar tus comentarios?', undefined],
    assistive: [
      '¿Usas alguna de estas funciones de accesibilidad?',
      'Quienes las usan detectan cosas que nadie más nota. Es una de las respuestas más útiles del formulario.',
    ],
    region: ['País o región', 'Para saber en qué zona horaria y configuración regional se usa una versión.'],
    notes: ['¿Algo más que debamos saber?', undefined],
    notesPlaceholder:
      'Opcional. Lo que esperarías de una app como estas, lo que te frustra de las que usas ahora, lo que sea.',
    whatHappens:
      'Qué pasa con esto: llega a retrac.labs@gmail.com y se queda ahí. No se vende, no se comparte y no se ' +
      'envía a ningún servicio de analíticas. Pídenos que lo borremos cuando quieras y desaparece.',
    notConnected: 'Este formulario aún no está conectado.',
    notConnectedBefore: 'No se entregaría nada, así que el botón de enviar está desactivado. Mientras tanto, escribe a',
    notConnectedAfter: 'y te agregamos a mano.',
    sending: 'Enviando',
    submit: 'Anótame en la lista',
    errorDetail: (detail: string) =>
      `No se envió (${detail}). Escribe a retrac.labs@gmail.com y te inscribimos a mano.`,
    errorGeneric: 'El formulario no se envió. Escribe a retrac.labs@gmail.com y te inscribimos a mano.',
    errorConnection: 'No se envió porque se cayó la conexión. Escribe a retrac.labs@gmail.com y te inscribimos a mano.',
  },
} satisfies Record<Language, unknown>;

const Field = ({
  label,
  hint,
  children,
  required,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  required?: boolean;
}) => (
  <div className="mb-8">
    <label className="block text-sm font-black text-white light:text-zinc-900 mb-1">
      {label}
      {required ? <span className="text-cyan-400 light:text-cyan-700"> *</span> : null}
    </label>
    {hint ? <p className="text-xs font-mono text-zinc-400 light:text-zinc-600 mb-3">{hint}</p> : <div className="mb-3" />}
    {children}
  </div>
);

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-zinc-900 light:bg-zinc-50 border-2 border-zinc-800 light:border-zinc-300 ' +
  'text-white light:text-zinc-900 placeholder:text-zinc-600 light:placeholder:text-zinc-400 ' +
  'focus:border-cyan-400 light:focus:border-cyan-600 focus:outline-none transition-colors';

type CheckOption = { value: string; label: string; hint?: string };

const CheckGrid = ({
  name,
  options,
  selected,
  onToggle,
}: {
  name: string;
  options: CheckOption[];
  selected: string[];
  onToggle: (value: string) => void;
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
    {options.map((option) => {
      const { value, label, hint } = option;
      const checked = selected.includes(value);

      return (
        <label
          key={value}
          className={
            'flex items-start gap-3 px-4 py-3 rounded-xl border-2 transition-colors ' +
            (checked
              ? 'border-cyan-400 bg-cyan-400/10 text-white light:text-zinc-900'
              : 'border-zinc-800 light:border-zinc-300 bg-zinc-900 light:bg-zinc-50 text-zinc-400 light:text-zinc-600 hover:border-zinc-700 light:hover:border-zinc-400')
          }
        >
          <input
            type="checkbox"
            name={name}
            value={value}
            checked={checked}
            onChange={() => onToggle(value)}
            className="w-4 h-4 shrink-0 accent-cyan-400 mt-0.5"
          />
          <span className="min-w-0">
            <span className="block text-sm font-medium">{label}</span>
            {hint ? (
              <span className="block text-xs font-mono text-zinc-400 light:text-zinc-600 mt-1 leading-relaxed">
                {hint}
              </span>
            ) : null}
          </span>
        </label>
      );
    })}
  </div>
);

export const EarlyAccess = () => {
  const { language } = useLanguage();
  const c = COPY[language];
  const choices = (options: Option[]): CheckOption[] =>
    options.map((option) => ({ value: option.value, label: labelOf(option, language) }));
  const selectOptions = (options: Option[]) =>
    options.map((option) => (
      <option key={option.value} value={option.value}>
        {labelOf(option, language)}
      </option>
    ));
  const [devices, setDevices] = useState<string[]>([]);
  const [apps, setApps] = useState<string[]>([]);
  const [assistive, setAssistive] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const toggle = (list: string[], setList: (next: string[]) => void) => (value: string) =>
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isConfigured) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    // FormData already carries every checked box under its own name, so the
    // multi-selects above arrive as repeated keys, which Formspree groups.
    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus('sent');
        // Hand off to the thanks page. Formspree's own "redirect on success" is a
        // paid setting and would not fire here anyway: this is a fetch, so the
        // browser never navigates and the next screen is ours to choose.
        window.location.hash = hashFor(language, '#/thanks');
        return;
      }

      const payload = await response.json().catch(() => null);
      // Formspree answers with either { error: "..." } or { errors: [{ message }] }
      // depending on what went wrong. Reading only the second shape is how a
      // "Please complete the Turnstile" rejection once came through as the
      // generic fallback, with nothing on screen to say what was actually wrong.
      const detail =
        payload?.error ??
        payload?.errors?.map((item: { message?: string }) => item?.message).filter(Boolean).join('. ');

      // The visitor gets a sentence they can act on; the real text goes to the
      // console, where it is useful to whoever is maintaining the form.
      console.error('[Retrac Labs] Formspree rejected the submission:', response.status, payload);

      setErrorMessage(detail ? c.errorDetail(detail) : c.errorGeneric);
      setStatus('error');
    } catch {
      setErrorMessage(c.errorConnection);
      setStatus('error');
    }
  };

  return (
    <main className="relative z-10 px-4 sm:px-6 pt-32 sm:pt-36 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <motion.a
          href="#"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-sm font-mono font-bold text-zinc-400 light:text-zinc-600 hover:text-white light:hover:text-zinc-900 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          {c.back}
        </motion.a>

        {/* ── the ask ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="border-4 border-zinc-800 light:border-zinc-200 bg-zinc-900 light:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10 relative overflow-hidden mb-6"
        >
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-[90px] opacity-20 bg-cyan-500" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-zinc-800 light:border-zinc-200 bg-zinc-900/50 light:bg-white/60 text-xs font-bold font-mono text-cyan-400 light:text-cyan-700 mb-8">
              <FlaskConical className="w-4 h-4" />
              {c.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white light:text-zinc-900 uppercase mb-6 leading-[0.95]">
              {c.titleTop}
              <br />
              {c.titleBottom}
            </h1>
            <p className="text-lg sm:text-xl text-zinc-300 light:text-zinc-700 font-medium leading-relaxed mb-4">
              {c.lead}
            </p>
            <p className="text-lg sm:text-xl text-zinc-400 light:text-zinc-600 font-medium leading-relaxed">
              {c.lead2}
            </p>
          </div>
        </motion.section>

        {/* ── what it actually involves ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="border-4 border-zinc-800 light:border-zinc-200 bg-[#0f0f12] light:bg-zinc-50 rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 mb-6"
        >
          <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-6">{c.stepsHeading}</h2>
          <ol className="space-y-5">
            {c.steps.map(([title, detail], index) => (
              <li key={title} className="flex gap-4">
                <span className="font-mono font-black text-cyan-400 light:text-cyan-700 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <strong className="block text-white light:text-zinc-900 font-bold mb-1">{title}</strong>
                  <span className="text-zinc-400 light:text-zinc-600 font-medium leading-relaxed">{detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </motion.section>

        {/* ── the form ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="border-4 border-zinc-800 light:border-zinc-200 bg-zinc-900 light:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10"
        >
          <h2 className="text-3xl font-black text-white light:text-zinc-900 uppercase mb-2">{c.formHeading}</h2>
          <p className="text-zinc-400 light:text-zinc-600 font-medium mb-10">
            {c.formLead}
          </p>

          <form onSubmit={onSubmit} noValidate={false}>
            {/* Formspree uses this as the reply-to and the subject line. */}
            <input type="hidden" name="_subject" value={c.subject} />
            {/* Formspree's honeypot. Humans never see it, so anything that fills
                it in is a bot and the submission is dropped. Free, invisible, and
                it carries some of the load if CAPTCHA is switched off. */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
            />

            <Field label={c.email[0]} hint={c.email[1]} required>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder={c.emailPlaceholder}
                className={inputClass}
              />
            </Field>

            <Field label={c.name[0]} hint={c.name[1]}>
              <input type="text" name="name" autoComplete="given-name" placeholder={c.optional} className={inputClass} />
            </Field>

            <Field label={c.age[0]} hint={c.age[1]}>
              <select name="age_range" defaultValue="" className={inputClass}>
                <option value="" disabled>
                  {c.selectOne}
                </option>
                {selectOptions(AGE_RANGES)}
              </select>
            </Field>

            <Field label={c.industry[0]} hint={c.industry[1]}>
              <select name="industry" defaultValue="" className={inputClass}>
                <option value="" disabled>
                  {c.selectOne}
                </option>
                {selectOptions(INDUSTRIES)}
              </select>
            </Field>

            <Field label={c.devices[0]} hint={c.devices[1]}>
              <CheckGrid
                name="devices"
                options={choices(DEVICES)}
                selected={devices}
                onToggle={toggle(devices, setDevices)}
              />
            </Field>

            <Field label={c.year[0]} hint={c.year[1]}>
              <select name="device_year" defaultValue="" className={inputClass}>
                <option value="" disabled>
                  {c.selectOne}
                </option>
                {selectOptions(MAKE_YEARS)}
              </select>
            </Field>

            <Field label={c.model[0]} hint={c.model[1]}>
              <input type="text" name="device_model" placeholder={c.optional} className={inputClass} />
            </Field>

            <Field label={c.os[0]} hint={c.os[1]}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input type="text" name="macos_version" placeholder="macOS" className={inputClass} />
                <input type="text" name="ios_version" placeholder="iOS" className={inputClass} />
                <input type="text" name="ipados_version" placeholder="iPadOS" className={inputClass} />
              </div>
            </Field>

            <Field label={c.apps[0]} hint={c.apps[1]}>
              <CheckGrid name="apps" options={appsFor(language)} selected={apps} onToggle={toggle(apps, setApps)} />
            </Field>

            <Field label={c.time[0]}>
              <select name="time_commitment" defaultValue="" className={inputClass}>
                <option value="" disabled>
                  {c.selectOne}
                </option>
                {selectOptions(TIME_COMMITMENTS)}
              </select>
            </Field>

            <Field label={c.feedback[0]}>
              <select name="feedback_style" defaultValue="" className={inputClass}>
                <option value="" disabled>
                  {c.selectOne}
                </option>
                {selectOptions(FEEDBACK_STYLES)}
              </select>
            </Field>

            <Field label={c.assistive[0]} hint={c.assistive[1]}>
              <CheckGrid
                name="assistive_tech"
                options={choices(ASSISTIVE_TECH)}
                selected={assistive}
                onToggle={toggle(assistive, setAssistive)}
              />
            </Field>

            <Field label={c.region[0]} hint={c.region[1]}>
              <input type="text" name="region" placeholder={c.optional} className={inputClass} />
            </Field>

            <Field label={c.notes[0]}>
              <textarea
                name="notes"
                rows={4}
                placeholder={c.notesPlaceholder}
                className={inputClass}
              />
            </Field>

            <div className="border-t-2 border-zinc-800 light:border-zinc-200 pt-8">
              <p className="text-xs font-mono text-zinc-400 light:text-zinc-600 leading-relaxed mb-6">
                {c.whatHappens}
              </p>

              {!isConfigured ? (
                <div className="rounded-xl border-2 border-amber-500/40 bg-amber-500/10 p-5 text-sm">
                  <strong className="block font-black text-amber-300 light:text-amber-700 mb-1">
                    {c.notConnected}
                  </strong>
                  <span className="text-amber-200/80 light:text-amber-800 font-medium">
                    {c.notConnectedBefore}{' '}
                    <a href="mailto:retrac.labs@gmail.com" className="underline font-bold">
                      retrac.labs@gmail.com
                    </a>{' '}
                    {c.notConnectedAfter}
                  </span>
                </div>
              ) : (
                <>
                  {status === 'error' ? (
                    <div className="rounded-xl border-2 border-red-500/40 bg-red-500/10 p-5 text-sm text-red-200 light:text-red-700 font-medium mb-6">
                      {errorMessage}
                    </div>
                  ) : null}

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    style={{ boxShadow: '0px 0px 0px 0px rgba(34,211,238,0)' }}
                    whileHover={status === 'sending' ? undefined : { y: -4, x: -4, boxShadow: '8px 8px 0px 0px rgba(34,211,238,1)' }}
                    whileTap={status === 'sending' ? undefined : { y: 0, x: 0 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-cyan-400 text-black font-black tracking-wide border-2 border-cyan-400 transition-all disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {c.sending}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {c.submit}
                      </>
                    )}
                  </motion.button>
                </>
              )}
            </div>
          </form>
        </motion.section>
      </div>
    </main>
  );
};
