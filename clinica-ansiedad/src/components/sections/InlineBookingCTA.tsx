"use client";

import { motion } from "framer-motion";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { useLocale } from "next-intl";
import { bookingUrl, freeInterviewUrl, whatsappUrl } from "@/lib/constants";

// Banda de conversión intermedia. La home mide ~19.500 px en móvil y solo tenía
// CTA en el hero (px 880) y en contacto (px 15.400): unas 18 pantallas seguidas
// sin forma de dar el paso. Esta banda se intercala entre secciones.
// 21/12/2026: la acción principal pasa a ser la entrevista gratuita de 15 min
// (Setmore, 0 €, sin pago previo), bien visible. La sesión de 75 € queda como
// enlace secundario.

const content = {
    es: {
        eyebrow: "Gratis y sin compromiso",
        title: "Entrevista gratuita de 15 minutos",
        text: "Elige día y hora en el calendario, sin pagar nada. Te llamo por videollamada de WhatsApp, me cuentas por encima qué te pasa y vemos si puedo ayudarte. No es una sesión de terapia.",
        free: "Reservar mis 15 min gratis",
        book: "O reserva directamente tu primera sesión · 75 €",
        wa: "Prefiero escribir por WhatsApp",
        waMessage: "Hola, me gustaría pedir la entrevista online gratuita de 15 minutos.",
    },
    ca: {
        eyebrow: "Gratuïta i sense compromís",
        title: "Entrevista gratuïta de 15 minuts",
        text: "Tria dia i hora al calendari, sense pagar res. Et truco per videotrucada de WhatsApp, m’expliques per sobre què et passa i veiem si et puc ajudar. No és una sessió de teràpia.",
        free: "Reservar els meus 15 min gratis",
        book: "O reserva directament la primera sessió · 75 €",
        wa: "Prefereixo escriure per WhatsApp",
        waMessage: "Hola, m'agradaria demanar l'entrevista en línia gratuïta de 15 minuts.",
    },
} as const;

export default function InlineBookingCTA({ ctaLocation }: { ctaLocation: string }) {
    const locale = (useLocale() === "ca" ? "ca" : "es") as "es" | "ca";
    const t = content[locale];

    return (
        <section className="px-6 py-16 lg:py-20 bg-cream">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-5xl mx-auto bg-navy text-white rounded-[2.5rem] shadow-[0_20px_60px_-30px_rgba(22,78,99,0.6)] p-8 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-center gap-8"
            >
                <div className="flex-1 min-w-0">
                    <span className="inline-block bg-white/15 text-white text-[11px] font-bold tracking-[0.2em] uppercase rounded-full px-4 py-1.5 mb-4">
                        {t.eyebrow}
                    </span>
                    <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight mb-4 !text-white">
                        {t.title}
                    </h2>
                    <p className="text-white/80 text-lg font-light leading-relaxed max-w-xl">{t.text}</p>
                </div>

                <div className="flex flex-col gap-3 shrink-0 lg:w-[22rem]">
                    <a
                        href={freeInterviewUrl(ctaLocation)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2.5 bg-gold text-white font-bold rounded-full px-8 py-5 text-base uppercase tracking-wider shadow-xl shadow-black/20 hover:bg-gold-light hover:scale-[1.02] transition-all"
                    >
                        <CalendarCheck className="w-5 h-5" />
                        {t.free}
                    </a>
                    <a
                        href={whatsappUrl(t.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2.5 bg-white/10 border border-white/25 text-white font-bold rounded-full px-8 py-4 text-xs uppercase tracking-widest hover:bg-white/20 transition-all"
                    >
                        <MessageCircle className="w-4 h-4 text-[#25D366]" />
                        {t.wa}
                    </a>
                    <a
                        href={bookingUrl(ctaLocation)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-center text-white/60 text-sm underline underline-offset-4 hover:text-white transition-colors pt-1"
                    >
                        {t.book}
                    </a>
                </div>
            </motion.div>
        </section>
    );
}
