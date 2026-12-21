import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lock } from 'lucide-react';
import { ACCENTS } from '../data/accents';
import type { Language } from '../data/languages';
import { useLanguage } from '../i18n/context';
import { hashFor } from '../i18n/route';
import { LabNoteAccent, Section } from '../labNotes/kit';
import { AccentGlow } from './AccentGlow';

/* "Sync, Locked": how optional sync works. The "Apunte Now Syncs, Locked"
   card (SyncNotice.tsx) links here, and so do the Retrac Labs privacy policy,
   Apunte's privacy policy, and the sync line on Apunte's page.

   The words are Jarred's, approved 2026-11-06, from
   ~/Documents/RetracLabs/Sync Statement.md, and every sentence stays inside
   what Sync Encryption Standard.md beside it allows us to say. Edit the
   statement first and copy it here, so the two never disagree. The Spanish
   (2026-11-29) is in the statement too, under the English.

   Apunte has synced since Mac 1.7 and iOS 1.3.1, and this page moved from the
   future tense to the present on 2026-12-21. When another app ships sync,
   name it here in both languages (statement first), and link this page from
   that app's page and its privacy policy. "Can't, Not Won't" and "no lo
   haremos" are the motto, not a future tense: they stay.

   Built from the lab notes' pieces so it reads like the rest of the site. */

/** The page's address, shared with the card that links to it. */
export const SYNC_EXPLAINER_PATH = '#/sync';

/** A link here from the legal pages, which are in English everywhere: its
 *  words are English like theirs, and on the Spanish site it opens this page
 *  in Spanish (#/es/sync). */
export const SyncExplainerLink = ({ className }: { className: string }) => {
  const { language } = useLanguage();
  return (
    <a href={hashFor(language, SYNC_EXPLAINER_PATH)} hrefLang={language === 'en' ? undefined : language} className={className}>
      Sync, Locked
    </a>
  );
};

const accent = ACCENTS.cyan;

/** A section is a paragraph, or a list when its body is several points. */
type ExplainerSection = { title: string; body: string | string[] };

const COPY: Record<
  Language,
  { back: string; eyebrow: string; title: string; intro: string; sections: ExplainerSection[] }
> = {
  en: {
    back: 'Back to Retrac Labs',
    eyebrow: 'Changes Regarding Your Data',
    title: 'Sync, Locked',
    intro: "Apunte syncs now, on Mac, iPhone, and iPad, and our other apps may follow. Here's how it works.",
    sections: [
      {
        title: 'The Short Version',
        body: [
          "It's off unless you turn it on. If you never do, nothing changes.",
          'Your data is locked on your device before it goes to iCloud.',
          'Only your own devices have the key. Not Apple, and not us.',
          'If anyone asks Apple for it, even with a court order, all Apple can give them is locked data that nobody can open.',
          'Everything the apps do with your data, like transcribing, summarizing, and searching, still happens on your device.',
        ],
      },
      {
        title: 'How It Works, Without the Jargon',
        body:
          'Picture a locked box. Your device puts your data in the box and locks it. iCloud carries the box ' +
          'between your devices, and each of your devices has its own copy of the key, so each one can open it. ' +
          "Apple can see the box: roughly how big it is, and when it moves. It can't see inside.",
      },
      {
        title: "What Apple Can See, and What It Can't",
        body:
          'Apple can see that you have an Apple Account and our app, when your devices sync, and roughly how ' +
          "much is stored. It can't see anything you made: your transcripts, recordings, notes, titles, names, " +
          'or snippets. If you turn on Include Recordings, your recordings travel the same way, locked; each ' +
          'device chooses for itself.',
      },
      {
        title: "Why Apple Can't Just Open It",
        body:
          'Apple publishes the rules it follows when police or courts ask for data. Those rules say Apple ' +
          "doesn't have the keys to data that's locked end to end, so it can't hand over what's inside. Most " +
          "iCloud data isn't locked that way unless you turn on a setting called Advanced Data Protection, " +
          "which most people haven't, and which new accounts in the UK can't turn on. So our apps lock " +
          'your data themselves, before iCloud ever sees it, whatever your settings are.',
      },
      {
        title: 'What We Can See',
        body:
          "Nothing. We don't run servers. Your data goes into your own iCloud account, not ours, and it never " +
          'passes through Retrac Labs.',
      },
      {
        title: "There's No Spare Key",
        body:
          "We don't keep a copy of your key, and there's no recovery key or reset. If you lose one device, your " +
          "other devices still have everything. If you lose all of them, the synced copy can't be opened by " +
          "anyone, including us. That's the point, and it's also the trade-off. Keep your devices protected " +
          "with a passcode, too: anyone holding your unlocked phone or Mac can see what's on it, synced or not.",
      },
      {
        title: "If You'd Rather Keep Everything off the Cloud",
        body:
          'Leave sync off and nothing changes. Apunte for Mac still has no way to connect to the ' +
          'internet: sync works through your iCloud Drive folder, the same way any file you save there is ' +
          "carried, not through a connection of Apunte's own. And you can keep sending transcripts between your " +
          'devices with AirDrop or a cable, as you can today.',
      },
      {
        title: "Why We're Adding Sync at All",
        body:
          "Retrac Labs started with a simple rule: no servers. We still don't run any. Sync uses your own " +
          'iCloud account to carry locked data between your own devices, and nothing else. Our motto has always ' +
          "been \"Can't, Not Won't\": we build apps that can't look at your data, instead of asking you to trust " +
          "that we won't. With sync, that covers Apple too.",
      },
    ],
  },
  es: {
    back: 'Volver a Retrac Labs',
    eyebrow: 'Cambios sobre tus datos',
    title: 'Sincronización bajo llave',
    intro:
      'Apunte ya se sincroniza en Mac, iPhone y iPad, y nuestras otras apps podrían hacerlo después. Así es como ' +
      'funciona.',
    sections: [
      {
        title: 'La versión corta',
        body: [
          'Está desactivada a menos que la actives. Si nunca lo haces, nada cambia.',
          'Tus datos quedan bajo llave en tu dispositivo antes de llegar a iCloud.',
          'Solo tus propios dispositivos tienen la llave. Ni Apple ni nosotros.',
          'Si alguien le pide tus datos a Apple, incluso con una orden judicial, lo único que Apple puede entregar son datos bajo llave que nadie puede abrir.',
          'Todo lo que las apps hacen con tus datos, como transcribir, resumir y buscar, sigue ocurriendo en tu dispositivo.',
        ],
      },
      {
        title: 'Cómo funciona, sin tecnicismos',
        body:
          'Imagina una caja con candado. Tu dispositivo mete tus datos en la caja y la cierra con llave. iCloud ' +
          'lleva la caja entre tus dispositivos, y cada uno de ellos tiene su propia copia de la llave, así que ' +
          'todos pueden abrirla. Apple puede ver la caja: más o menos cuánto ocupa y cuándo se mueve. Lo que hay ' +
          'dentro no lo puede ver.',
      },
      {
        title: 'Lo que Apple puede ver y lo que no',
        body:
          'Apple puede ver que tienes una Cuenta de Apple y nuestra app, cuándo se sincronizan tus dispositivos ' +
          'y más o menos cuánto hay guardado. No puede ver nada de lo que tú creaste: tus transcripciones, ' +
          'grabaciones, notas, títulos, nombres ni fragmentos. Si activas «Incluir grabaciones», tus grabaciones ' +
          'viajan de la misma forma, bajo llave; cada dispositivo lo decide por su cuenta.',
      },
      {
        title: 'Por qué Apple no puede simplemente abrirla',
        body:
          'Apple publica las reglas que sigue cuando la policía o los tribunales le piden datos. Esas reglas ' +
          'dicen que Apple no tiene las llaves de los datos cifrados de extremo a extremo, así que no puede ' +
          'entregar lo que hay dentro. La mayoría de los datos de iCloud no están cifrados así a menos que ' +
          'actives un ajuste llamado Protección de datos avanzada, que la mayoría de las personas no ha activado ' +
          'y que las cuentas nuevas del Reino Unido no pueden activar. Por eso nuestras apps cierran tus datos ' +
          'bajo llave por su cuenta, antes de que iCloud los vea, sin importar tu configuración.',
      },
      {
        title: 'Lo que nosotros podemos ver',
        body:
          'Nada. No tenemos servidores. Tus datos van a tu propia cuenta de iCloud, no a la nuestra, y nunca ' +
          'pasan por Retrac Labs.',
      },
      {
        title: 'No hay llave de repuesto',
        body:
          'No guardamos una copia de tu llave, y no hay llave de recuperación ni forma de restablecerla. Si ' +
          'pierdes un dispositivo, tus otros dispositivos siguen teniendo todo. Si los pierdes todos, nadie ' +
          'podrá abrir la copia sincronizada, ni siquiera nosotros. Esa es la idea, y también es el precio. ' +
          'Protege también tus dispositivos con un código: cualquiera que tenga tu teléfono o tu Mac ' +
          'desbloqueados puede ver lo que hay en ellos, sincronizado o no.',
      },
      {
        title: 'Si prefieres mantener todo fuera de la nube',
        body:
          'Deja la sincronización desactivada y nada cambia. Apunte para Mac sigue sin forma de conectarse a ' +
          'internet: la sincronización funciona a través de tu carpeta de iCloud Drive, igual que viaja ' +
          'cualquier archivo que guardes ahí, no mediante una conexión propia de Apunte. Y puedes seguir ' +
          'enviando transcripciones entre tus dispositivos con AirDrop o un cable, como hoy.',
      },
      {
        title: 'Por qué agregamos la sincronización',
        body:
          'Retrac Labs empezó con una regla simple: nada de servidores. Seguimos sin tener ninguno. La ' +
          'sincronización usa tu propia cuenta de iCloud para llevar datos bajo llave entre tus propios ' +
          'dispositivos, y nada más. Nuestro lema siempre ha sido «No podemos, no es que no queramos»: hacemos ' +
          'apps que no pueden ver tus datos, en vez de pedirte que confíes en que no lo haremos. Con la ' +
          'sincronización, eso incluye también a Apple.',
      },
    ],
  },
};

const Points = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 space-y-3 marker:text-cyan-400 light:marker:text-cyan-600">
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);

export const SyncExplainer = () => {
  const c = COPY[useLanguage().language];

  return (
    <main className="relative z-10 px-4 sm:px-6 pt-32 sm:pt-36 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <motion.a
          href="#"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-sm font-mono font-bold text-zinc-400 light:text-zinc-600 hover:text-white light:hover:text-zinc-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          {c.back}
        </motion.a>

        <article>
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="border-4 border-zinc-800 light:border-zinc-200 bg-zinc-900 light:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10 relative overflow-hidden mb-6"
          >
            <AccentGlow accent={accent} />
            <div className="relative z-10">
              <div className={'flex items-center gap-2 text-xs font-mono font-black uppercase tracking-widest mb-5 ' + accent.text}>
                <Lock className="w-4 h-4" aria-hidden="true" />
                {c.eyebrow}
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-white light:text-zinc-900 uppercase leading-[0.95] mb-6">
                {c.title}
              </h1>
              <p className="text-lg sm:text-xl text-zinc-300 light:text-zinc-700 font-medium leading-relaxed">
                {c.intro}
              </p>
            </div>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="border-4 border-zinc-800 light:border-zinc-200 bg-zinc-900 light:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-10"
          >
            <LabNoteAccent value={accent}>
              <div className="space-y-12 text-base sm:text-lg text-zinc-300 light:text-zinc-700 font-medium leading-relaxed">
                {c.sections.map((section) => (
                  <Section key={section.title} title={section.title}>
                    {Array.isArray(section.body) ? <Points items={section.body} /> : <p>{section.body}</p>}
                  </Section>
                ))}
              </div>
            </LabNoteAccent>
          </motion.div>
        </article>
      </div>
    </main>
  );
};
