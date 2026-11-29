import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { LabRat } from './LabRat';
import { ProjectIcon } from './ProjectIcon';
import { projects, isAnnounced, platformsOf } from '../data/projects';
import { useLanguage } from '../i18n/context';
import type { Language } from '../data/languages';

/* Where a Lab Rat lands after the form goes through. EarlyAccess.tsx sends them
   here by setting the hash, which means Formspree's own "redirect on success"
   setting is irrelevant to us: the form posts over fetch, so the browser never
   leaves the site and we own what happens next. That setting is behind a paid
   plan, and it is not one you need. */

/* The page's words in each language. The count of shipping apps is a
   function, so shipping another app never leaves the sentence saying "these
   two" over a list of three. */
const COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    intro: string;
    nextHeading: string;
    steps: [string, string][];
    changedMind: string;
    andDealt: string;
    privacyLead: string;
    privacyLink: string;
    waitHeading: string;
    shippingLine: (count: number) => string;
    back: string;
    sayHello: string;
  }
> = {
  en: {
    badge: 'SPECIMEN ACCEPTED',
    title: "You're a Lab Rat Now",
    intro:
      'Thank you. Genuinely. Retrac Labs has no QA department and no focus group, so the people who volunteer ' +
      'to run unfinished software on their own machines are the entire quality process. That is not a figure of ' +
      'speech.',
    nextHeading: 'What Happens Now',
    steps: [
      [
        'Nothing, for a while.',
        'That is the honest answer. Your details sit in an inbox until there is a build that matches your hardware. It could be next week or it could be a few months. Silence is not a rejection.',
      ],
      [
        'Then an email from retrac.labs@gmail.com.',
        'It will name the app, say roughly what state it is in, and tell you what we are hoping to learn. Worth adding that address to your contacts so it does not land in spam.',
      ],
      [
        'A TestFlight link, if you still want in.',
        'You can say no to any individual build without leaving the program. Nobody keeps score.',
      ],
    ],
    changedMind: 'Changed your mind, or sent the wrong address? Email',
    andDealt: 'and it is dealt with, no explanation needed.',
    privacyLead: 'What we do with your details is spelled out in the',
    privacyLink: 'privacy policy',
    waitHeading: 'While You Wait',
    shippingLine: (count) => {
      const word = ['one', 'two', 'three', 'four', 'five', 'six'][count - 1];
      const lead = count === 1 ? 'This one is' : word ? `These ${word} are` : 'These are';
      return `${lead} finished and on the App Store today.`;
    },
    back: 'Back to the Lab',
    sayHello: 'Say Hello',
  },
  es: {
    badge: 'ESPÉCIMEN ACEPTADO',
    title: 'Ya eres rata de laboratorio',
    intro:
      'Gracias. De verdad. Retrac Labs no tiene departamento de control de calidad ni grupos de enfoque, así que ' +
      'las personas que se ofrecen a usar software sin terminar en sus propios equipos son todo el proceso de ' +
      'calidad. No es una forma de hablar.',
    nextHeading: 'Qué pasa ahora',
    steps: [
      [
        'Nada, por un tiempo.',
        'Esa es la respuesta honesta. Tus datos esperan en una bandeja de entrada hasta que haya una versión para tu equipo. Puede ser la próxima semana o dentro de unos meses. El silencio no es un rechazo.',
      ],
      [
        'Luego, un correo de retrac.labs@gmail.com.',
        'Dirá de qué app se trata, más o menos en qué estado está y qué esperamos aprender. Vale la pena agregar esa dirección a tus contactos para que no termine en spam.',
      ],
      [
        'Un enlace de TestFlight, si todavía quieres participar.',
        'Puedes decir que no a cualquier versión sin salir del programa. Nadie lleva la cuenta.',
      ],
    ],
    changedMind: '¿Cambiaste de opinión o enviaste una dirección equivocada? Escribe a',
    andDealt: 'y queda resuelto, sin necesidad de explicaciones.',
    privacyLead: 'Lo que hacemos con tus datos se explica en la',
    privacyLink: 'política de privacidad',
    waitHeading: 'Mientras esperas',
    shippingLine: (count) => {
      const word = ['una', 'dos', 'tres', 'cuatro', 'cinco', 'seis'][count - 1];
      if (count === 1) return 'Esta ya está terminada y en el App Store.';
      return `${word ? `Estas ${word}` : 'Estas'} ya están terminadas y en el App Store.`;
    },
    back: 'Volver al laboratorio',
    sayHello: 'Escríbenos',
  },
};

export const Thanks = () => {
  const c = COPY[useLanguage().language];
  // Anything shipping is worth a download while they wait for an invite.
  const shipping = projects.filter((project) => isAnnounced(project) && project.appStoreUrl);

  return (
    <main className="relative z-10 px-4 sm:px-6 pt-32 sm:pt-36 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto">
        {/* ── the moment ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="border-4 border-zinc-800 light:border-zinc-200 bg-zinc-900 light:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10 relative overflow-hidden mb-6"
        >
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-[90px] opacity-20 bg-cyan-500" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, type: 'spring', bounce: 0.45 }}
              className="w-48 sm:w-60 mb-8"
            >
              <LabRat className="w-full h-auto overflow-visible" />
            </motion.div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-zinc-800 light:border-zinc-200 bg-zinc-900/50 light:bg-white/60 text-xs font-bold font-mono text-cyan-400 light:text-cyan-700 mb-6">
              {c.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white light:text-zinc-900 uppercase mb-6 leading-[0.95]">
              {c.title}
            </h1>

            <p className="text-lg sm:text-xl text-zinc-300 light:text-zinc-700 font-medium leading-relaxed max-w-xl">
              {c.intro}
            </p>
          </div>
        </motion.section>

        {/* ── what happens next, so nobody is left wondering ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="border-4 border-zinc-800 light:border-zinc-200 bg-[#0f0f12] light:bg-zinc-50 rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 mb-6"
        >
          <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-6">{c.nextHeading}</h2>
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

          <div className="border-t-2 border-zinc-800 light:border-zinc-200 mt-8 pt-6">
            <p className="text-sm text-zinc-400 light:text-zinc-600 font-medium leading-relaxed">
              {c.changedMind}{' '}
              <a href="mailto:retrac.labs@gmail.com" className="text-cyan-400 light:text-cyan-700 hover:text-cyan-300 light:hover:text-cyan-800">
                retrac.labs@gmail.com
              </a>{' '}
              {c.andDealt} {c.privacyLead}{' '}
              <a href="#/privacy" className="text-cyan-400 light:text-cyan-700 hover:text-cyan-300 light:hover:text-cyan-800">
                {c.privacyLink}
              </a>
              .
            </p>
          </div>
        </motion.section>

        {/* ── convert the wait into a download ── */}
        {shipping.length ? (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="border-4 border-zinc-800 light:border-zinc-200 bg-zinc-900 light:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-8 mb-6"
          >
            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-2">{c.waitHeading}</h2>
            <p className="text-zinc-400 light:text-zinc-600 font-medium mb-6">
              {c.shippingLine(shipping.length)}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {shipping.map((project) => (
                <a
                  key={project.slug}
                  href={project.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 border-2 border-zinc-800 light:border-zinc-200 bg-[#0f0f12] light:bg-zinc-50 rounded-2xl p-5 hover:border-cyan-400 transition-colors sm:last:odd:col-span-2"
                >
                  <div className="flex items-center gap-4">
                    <ProjectIcon project={project} size="sm" tile="bg-zinc-800 light:bg-zinc-100 text-white light:text-zinc-900" />
                    <div>
                      <div className="font-black text-white light:text-zinc-900">{project.name}</div>
                      <div className="text-sm text-zinc-400 light:text-zinc-600 font-mono font-bold">
                        {platformsOf(project)}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-400 light:text-zinc-600 shrink-0" />
                </a>
              ))}
            </div>
          </motion.section>
        ) : null}

        {/* ── out ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#"
            className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white light:bg-zinc-900 text-black light:text-white font-black border-2 border-white light:border-zinc-900 hover:bg-yellow-400 light:hover:text-zinc-900 hover:border-yellow-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            {c.back}
          </a>
          <a
            href="mailto:retrac.labs@gmail.com"
            className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-zinc-900 light:bg-white text-white light:text-zinc-900 font-bold border-2 border-zinc-700 light:border-zinc-300 hover:border-cyan-400 transition-colors"
          >
            <Mail className="w-5 h-5" />
            {c.sayHello}
          </a>
        </motion.section>
      </div>
    </main>
  );
};
