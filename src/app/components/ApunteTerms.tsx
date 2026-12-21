import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export const ApunteTerms = () => {
    return (
        <main className="relative z-10 px-4 sm:px-6 pt-32 sm:pt-36 pb-20 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <motion.a
                    href="#"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 text-sm font-mono font-bold text-zinc-400 light:text-zinc-600 hover:text-white light:hover:text-zinc-900 transition-colors mb-10"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Retrac Labs
                </motion.a>

                <section className="border-4 border-zinc-800 light:border-zinc-200 bg-zinc-900 light:bg-white rounded-[1.5rem] sm:rounded-[2rem] p-6 sm:p-10">
                    <div className="text-xs font-mono font-black text-[#feb860] light:text-amber-700 uppercase tracking-widest mb-4">
                        Apunte
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-black text-white light:text-zinc-900 uppercase mb-4">
                        Terms of Use
                    </h1>

                    <p className="text-zinc-400 light:text-zinc-600 font-mono font-bold mb-10">
                        Last updated: December 21, 2026
                    </p>

                    <div className="space-y-10 text-zinc-300 light:text-zinc-700 font-medium leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                Agreement
                            </h2>
                            <p>
                                These Terms of Use (“Terms”) govern your use of Apunte, an
                                application for Mac, iPhone, and iPad developed by Retrac Labs
                                (Jarred Carter). By downloading
                                or using Apunte, you agree to these Terms. If you do not agree, do not
                                use the app.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                1. Licence
                            </h2>
                            <p>
                                Retrac Labs grants you a personal, non-exclusive, non-transferable
                                licence to use Apunte on Apple-branded devices that you own or
                                control, in accordance with the App Store Terms of Service. You may
                                not reverse engineer, decompile, resell, redistribute, sublicense, or
                                rent the app, except where such a restriction is prohibited by
                                applicable law. Open-source components included in Apunte, listed in
                                the Mac app's About window and in Settings › Acknowledgments on
                                iPhone and iPad, are licensed under their own terms, and nothing in
                                these Terms limits your rights under those licences.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                2. Purchases and Subscriptions
                            </h2>
                            <p>
                                Apunte is free to download. Transcription, export to plain text,
                                timestamped text, and JSON, and export of a whole recording are free.
                            </p>
                            <p className="mt-4">
                                Premium features — speaker names on transcript lines, which
                                Apunte can also assign by telling the speakers in a recording apart
                                on your device, on-device summaries of each part of a recording, search
                                across your whole
                                transcript library, live transcription from the microphone or a
                                call, and export to SubRip (SRT), WebVTT, CSV, Markdown, HTML, PDF,
                                and Word, plus audio clips of any lines — are unlocked through an
                                in-app purchase, offered as a
                                monthly subscription, a yearly subscription, or a one-time lifetime
                                purchase. The lifetime purchase does not renew and does not expire.
                            </p>
                            <ul className="list-disc pl-5 space-y-3 mt-4 marker:text-[#feb860] light:marker:text-amber-600">
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Auto-renewal.</strong>{' '}
                                    Subscriptions renew automatically unless cancelled at least 24
                                    hours before the end of the current period. Your Apple Account is
                                    charged for renewal within 24 hours before the current period
                                    ends.
                                </li>
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Payment.</strong>{' '}
                                    Charged to your Apple Account at confirmation of purchase.
                                </li>
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Managing or
                                    cancelling.</strong> Manage or cancel anytime in{' '}
                                    <span className="text-white light:text-zinc-900">System Settings › Apple Account ›
                                    Subscriptions</span>. Cancellation is handled by Apple, not
                                    Retrac Labs; we cannot cancel a subscription on your behalf.
                                </li>
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Refunds.</strong>{' '}
                                    Purchases and refunds are handled by Apple under the App Store's
                                    terms. Retrac Labs cannot issue refunds directly.
                                </li>
                            </ul>
                            <p className="mt-4">
                                <strong className="text-white light:text-zinc-900 font-bold">If Premium lapses.</strong>{' '}
                                Any speaker names you have already assigned remain visible and
                                continue to export; only assigning <em>new</em> ones stops until you
                                renew. Summaries you already made stay with their transcript on
                                the device that made them, and you can still open them; making a
                                new one needs an active subscription or the lifetime purchase.
                                Live transcripts you already captured stay in your library, with
                                their editing, playback, and free export formats; starting a new live
                                session needs an active subscription or the lifetime purchase.
                                Searching within a single transcript remains free. Files and clips
                                you already exported are yours. Free exports — plain text,
                                timestamped text, JSON, and the whole recording — remain available.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                3. Accuracy
                            </h2>
                            <p>
                                Apunte produces transcripts using automatic speech recognition, which
                                is imperfect and <strong className="text-white light:text-zinc-900 font-bold">will
                                contain errors</strong> — including misheard words, incorrect speaker
                                attribution, and missing content. You are responsible for reviewing
                                and correcting any transcript before relying on it for any purpose.
                                Apunte is provided “as is,” without warranty of any kind as to
                                accuracy, completeness, or fitness for a particular purpose.
                            </p>
                            <p className="mt-4">
                                Summaries are generated on your device by Apple Intelligence and can be
                                inaccurate or incomplete, including stating things that were not said.
                                Always check a summary against the transcript and the recording before
                                relying on it.
                            </p>
                            <p className="mt-4">
                                Live transcription shows provisional text while people speak and
                                finalizes it moments later; the finalized text is what is saved. Live
                                results are subject to the same errors as any transcript, and a poor
                                microphone or a weak call connection makes them worse.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                4. Not a Medical or Legal Record
                            </h2>
                            <p>
                                Apunte is a general-purpose transcription tool. It is{' '}
                                <strong className="text-white light:text-zinc-900 font-bold">not a medical device</strong>,
                                and is not certified or intended for clinical documentation, legal
                                transcription, or any regulated record-keeping. If you work in a
                                regulated field, you are solely responsible for your own compliance
                                obligations (including HIPAA or equivalent). Do not treat an Apunte
                                transcript as a certified or authoritative record.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                5. Your Content
                            </h2>
                            <p>
                                You retain all rights to your recordings, source files, and
                                transcripts. They are yours entirely. Retrac Labs claims no ownership
                                or licence over your content and never receives it — it stays on your
                                devices, or goes only where you send it.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                6. Sync and Your Keys
                            </h2>
                            <p>
                                Sync is optional and uses Apple's iCloud, which Apple provides under its
                                own terms. The keys that unlock your synced data exist only on your
                                devices. Retrac Labs never has them, offers no recovery key, and cannot
                                recover your data if your devices are lost. You're responsible for
                                keeping your devices safe. Sync depends on Apple's services, and we
                                can't promise it will always be available.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                7. Recording Calls and Meetings
                            </h2>
                            <p>
                                On a Mac, call mode records your microphone and what other apps play
                                there, only during a session you start; on iPhone and iPad, Apunte
                                records the microphone alone. Recording a conversation may
                                require the consent of the other participants under the laws that
                                apply to you or to them, and the rules of the service the call runs
                                on. You are solely responsible for obtaining any consent the law
                                requires and for complying with those rules. The same goes for
                                sharing a recording, or a clip of one, that you export from Apunte.
                                Retrac Labs does not record, receive, or store any call.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                8. Limitation of Liability
                            </h2>
                            <p>
                                To the maximum extent permitted by law, Retrac Labs shall not be
                                liable for any indirect, incidental, special, consequential, or
                                punitive damages, or for any loss of data, arising from your use of or
                                inability to use Apunte. The app is provided “as is” and “as
                                available.”
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                9. Governing Law
                            </h2>
                            <p>
                                These Terms are governed by the laws of the State of New York, United
                                States, without regard to its conflict-of-laws principles.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                10. Changes to These Terms
                            </h2>
                            <p>
                                We may update these Terms. Material changes will be reflected here
                                with a new “Last updated” date above. Continued use of Apunte after
                                changes take effect constitutes acceptance of the updated Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                11. Contact
                            </h2>
                            <p>
                                Questions about these Terms? Contact us at{' '}
                                <a
                                    href="mailto:retrac.labs@gmail.com"
                                    className="text-cyan-400 light:text-cyan-700 hover:text-cyan-300 light:hover:text-cyan-800"
                                >
                                    retrac.labs@gmail.com
                                </a>.
                            </p>
                            <p className="mt-6 text-sm text-zinc-400 light:text-zinc-600">
                                See also:{' '}
                                <a
                                    href="#/apunte/privacy"
                                    className="text-[#feb860] light:text-amber-700 hover:text-amber-200 light:hover:text-amber-800 font-bold"
                                >
                                    Apunte Privacy Policy
                                </a>.
                            </p>
                        </section>
                    </div>
                </section>
            </div>
        </main>
    );
};
