"use client";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@heroui/react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GOOGLE_REVIEWS } from "@/lib/constants";

// Reseñas reales de la ficha de Google (copiadas el 21/12/2026), en su idioma
// original. Solo nombre de pila e inicial del apellido. Textos recortados con «…»
// donde eran muy largos, sin cambiar ninguna palabra.
const REVIEWS = [
  { name: "Miguel C.", text: "Llevo 4 sesiones con él y he notado mucha mejoría de cómo afrontar mi ansiedad y ataques de pánico desde otro punto de vista. […] He sabido controlar mi ansiedad y pánico hasta el punto de olvidarme de ellos casi por completo." },
  { name: "Jana G.", text: "Gracias a la terapia con Joan Ramon he conseguido manejar y transitar la ansiedad de forma autónoma, haciéndome fuerte a cada paso en el camino." },
  { name: "Meritxell R.", text: "Vaig començar el mes de maig de 2023 amb un nivell d'ansietat molt elevat, i en pocs mesos he aconseguit molt: estic tornant a ser la que era abans, recuperar la seguretat i confiança en mi mateixa." },
  { name: "Raquel A.", text: "Desde el primer momento sentí conexión. Me entendió perfectamente con mis miedos y ansiedades y me ayudó a gestionarlo hasta el punto que ahora me siento emocionalmente muy estable y más feliz." },
  { name: "Roger R.", text: "He trabajado como nunca antes la psicología a nivel presencial y online cómodamente desde Sant Pol de Mar." },
  { name: "Joanna K.", text: "100% recomendable. Sesiones tanto individuales como en pareja. Joan es muy amable y comprensivo. Tiene horario muy amplio y se ajusta a tus necesidades." },
  { name: "Xavier A.", text: "Bona connexió des del principi amb en Joan! M'està ajudant a observar l'ansietat des d'una nova perspectiva, a veure-hi llum on tot era foscor." },
  { name: "Angel G.", text: "En un periodo de tiempo muy corto ha sabido dar en la tecla con herramientas que están siendo de gran utilidad para ir reduciendo mi sintomatología en relación con la ansiedad." },
] as const;

export default function TestimonialsSection() {
  const locale = useLocale();
  const t = (es: string, ca: string) => (locale === "ca" ? ca : es);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    // Número fijo, sin animación: el contador animado empezaba en 0 y en el HTML
    // que leen Google y las IA ponía «0 reseñas en Google».
    const reviewCount = GOOGLE_REVIEWS.count;

    return (
        <section className="bg-navy-light py-24 px-6 border-t border-white/5" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5 }}
                        className="inline-flex flex-col items-center justify-center"
                    >
                        <div className="flex gap-1 mb-3">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} className="w-8 h-8 fill-gold text-gold" />
                            ))}
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif text-white font-bold mb-2">
                            <span className="text-gold">{GOOGLE_REVIEWS.rating}</span> ★
                        </h2>
                        <p className="text-white/70 tracking-widest uppercase text-sm font-bold">
                            {reviewCount} {t("reseñas en Google", "ressenyes a Google")}
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
                    {REVIEWS.map((r, i) => (
                        <motion.figure
                            key={r.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.05 * i }}
                            className="bg-white/[0.06] border border-white/10 rounded-3xl p-6 flex flex-col"
                        >
                            <div className="flex gap-0.5 mb-3" aria-label="5/5">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                                ))}
                            </div>
                            <blockquote className="text-white/85 text-[15px] leading-relaxed font-light flex-1">
                                «{r.text}»
                            </blockquote>
                            <figcaption className="mt-4 text-white font-bold text-sm">
                                {r.name} <span className="text-white/50 font-normal">· {t("reseña en Google", "ressenya a Google")}</span>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>

                <div className="text-center">
                    <Button
                        as="a"
                        href={GOOGLE_REVIEWS.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="bordered"
                        className="border-gold text-gold hover:bg-gold hover:text-navy px-8 py-6 rounded-full font-bold uppercase tracking-widest text-xs transition-colors"
                    >
                        {t("Ver todas las reseñas en Google", "Veure totes les ressenyes a Google")}
                    </Button>
                </div>
            </div>
        </section>
    );
}
