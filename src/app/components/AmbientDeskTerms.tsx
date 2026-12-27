import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export const AmbientDeskTerms = () => {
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
                    <div className="text-xs font-mono font-black text-purple-400 light:text-purple-700 uppercase tracking-widest mb-4">
                        Ambient Desk
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-black text-white light:text-zinc-900 uppercase mb-4">
                        Terms of Use
                    </h1>

                    <p className="text-zinc-400 light:text-zinc-600 font-mono font-bold mb-10">
                        Last updated: December 27, 2026
                    </p>

                    <div className="space-y-10 text-zinc-300 light:text-zinc-700 font-medium leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                Agreement
                            </h2>
                            <p>
                                These Terms of Use (“Terms”) govern your use of Ambient Desk, a macOS
                                application developed by Retrac Labs (Jarred Carter). By downloading
                                or using Ambient Desk, you agree to these Terms. If you do not agree,
                                do not use the app.
                            </p>
                            <p className="mt-4">
                                These Terms add to Apple’s{' '}
                                <a
                                    href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
                                    className="text-cyan-400 light:text-cyan-700 hover:text-cyan-300 light:hover:text-cyan-800"
                                >
                                    Licensed Application End User License Agreement
                                </a>{' '}
                                (the “Standard EULA”), which applies to every app from the App Store.
                                Where the two disagree, the Standard EULA controls.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                1. License
                            </h2>
                            <p>
                                Retrac Labs grants you a personal, non-exclusive, non-transferable
                                license to use Ambient Desk on Apple-branded devices that you own or
                                control, in accordance with the App Store Terms of Service. You may
                                not reverse engineer, decompile, resell, redistribute, sublicense, or
                                rent the app, except where such a restriction is prohibited by
                                applicable law.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                2. Ambient Desk Pro
                            </h2>
                            <p>
                                Ambient Desk is free to download, and a free copy can make two desks.
                                Ambient Desk Pro unlocks unlimited desks and the Tech, Paper, and
                                Studio skins through a one-time, non-consumable in-app purchase.
                                There is no subscription.
                            </p>
                            <ul className="list-disc pl-5 space-y-3 mt-4 marker:text-purple-400">
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Payment.</strong>{' '}
                                    Apple handles the payment, charged to your Apple Account when you
                                    confirm the purchase. The price is shown in the app and on the App
                                    Store before you buy.
                                </li>
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Your other Macs
                                    and your family.</strong> Pro works on every Mac signed in to the
                                    same Apple Account, and with Family Sharing. If it doesn’t
                                    appear, use Restore Purchase in the app.
                                </li>
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Refunds.</strong>{' '}
                                    Purchases and refunds are handled by Apple under the App Store’s
                                    terms, at{' '}
                                    <a
                                        href="https://reportaproblem.apple.com"
                                        className="text-cyan-400 light:text-cyan-700 hover:text-cyan-300 light:hover:text-cyan-800"
                                    >
                                        reportaproblem.apple.com
                                    </a>. Retrac Labs cannot issue refunds directly.
                                </li>
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Your desks.</strong>{' '}
                                    Desks are never locked or deleted, even after a refund. Without
                                    Pro, every desk you have keeps working, and you can add a new one
                                    only while you have fewer than two.
                                </li>
                                <li>
                                    <strong className="text-white light:text-zinc-900 font-bold">Betas.</strong>{' '}
                                    A purchase made in a TestFlight beta is a free test purchase and
                                    does not carry over to the App Store version.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                3. What Staging Does
                            </h2>
                            <p>
                                Staging a desk opens its apps, files, and links, hides other apps,
                                arranges windows, and changes your audio output and volume, as you
                                set the desk up to do. Un-staging brings back what it hid. Hiding
                                never quits an app.
                            </p>
                            <p className="mt-4">
                                The one exception is{' '}
                                <strong className="text-white light:text-zinc-900 font-bold">Force Quit
                                Mode</strong>, an optional setting for scheduled desks. When it is on
                                and a scheduled desk comes due, Ambient Desk asks you twice, once in
                                its notification and again in the app, before it force-quits your
                                other apps. An app that is force-quit can lose work it hasn’t saved,
                                so you are responsible for saving your work before you confirm.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                4. Reminders Aren’t Settings
                            </h2>
                            <p>
                                Manual steps in a desk, such as the ones for Dolby Atmos, AutoMix, and
                                Do Not Disturb, are reminders. Ambient Desk shows you where each
                                setting is and reminds you when you stage the desk. It can’t change
                                those settings, and it doesn’t check whether they were changed.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                5. Your Data
                            </h2>
                            <p>
                                Your desks are yours. Everything Ambient Desk keeps stays on your Mac,
                                and the app never sends it anywhere. Retrac Labs claims no ownership or
                                license over anything you use Ambient Desk with. The{' '}
                                <a
                                    href="#/ambient-desk/privacy"
                                    className="text-cyan-400 light:text-cyan-700 hover:text-cyan-300 light:hover:text-cyan-800"
                                >
                                    Ambient Desk privacy policy
                                </a>{' '}
                                explains what the app reads and keeps, and how to check it.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                6. Limitation of Liability
                            </h2>
                            <p>
                                To the maximum extent permitted by law, Retrac Labs shall not be
                                liable for any indirect, incidental, special, consequential, or
                                punitive damages, or for any loss of data, arising from your use of or
                                inability to use Ambient Desk. The app is provided “as is” and “as
                                available.”
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                7. Governing Law
                            </h2>
                            <p>
                                These Terms are governed by the laws of the State of New York, United
                                States, without regard to its conflict-of-laws principles.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                8. Changes to These Terms
                            </h2>
                            <p>
                                We may update these Terms. Material changes will be reflected here
                                with a new “Last updated” date above. Continued use of Ambient Desk
                                after changes take effect constitutes acceptance of the updated Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-black text-white light:text-zinc-900 mb-3">
                                9. Contact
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
                                    href="#/ambient-desk/privacy"
                                    className="text-purple-400 light:text-purple-700 hover:text-purple-300 light:hover:text-purple-800 font-bold"
                                >
                                    Ambient Desk Privacy Policy
                                </a>.
                            </p>
                        </section>
                    </div>
                </section>
            </div>
        </main>
    );
};
