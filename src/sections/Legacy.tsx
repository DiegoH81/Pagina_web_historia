import { X } from 'lucide-react'
import { SectionTransition } from '../components/ui/SectionTransition'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { LegacyMap } from '../components/interactive/LegacyMap'
import { ReportText } from '../components/ui/ReportText'
import { PLACES } from '../data/legacy'

export function Legacy()
{
    const [activeId, setActiveId] = useState<string | null>('florencia')
    const place = PLACES.find((item) => item.id === activeId)

    return (
        <section id="influencia" className="relative overflow-clip bg-night py-24 text-cream">
            <div className="relative mx-auto max-w-[1600px] px-6 lg:px-14">
                <SectionTransition numeral="VIII" title="Influencia en Occidente y Arequipa" className="mb-14" />
                <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.05]">
                    La difusión del <span className="text-gold">Renacimiento</span>
                </h2>
                <p className="mt-3 max-w-3xl text-[clamp(1.1rem,1.3vw,1.3rem)] text-cream-muted">
                    Desde Italia, los conocimientos renacentistas se difundieron hacia otras regiones de Europa y,
                    más tarde, hacia América. Selecciona un lugar para conocer su papel.
                </p>

                <div className="mt-12 grid items-start gap-6 xl:grid-cols-[1fr_32rem]">
                    <LegacyMap activeId={activeId} onSelect={setActiveId} />

                    {/* En escritorio la ficha mide lo mismo que el mapa y su texto se desplaza por dentro */}
                    <div className="relative xl:self-stretch">
                    <AnimatePresence mode="wait">
                        {place ? (
                            <motion.article
                                key={place.id}
                                initial={{ opacity: 0, x: 24 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 12 }}
                                transition={{ duration: 0.35 }}
                                className="legacy-scroll relative rounded-2xl border border-ink/10 bg-cream p-7 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] lg:p-8 xl:absolute xl:inset-0 xl:overflow-y-auto xl:overscroll-contain"
                            >
                                <button
                                    type="button"
                                    aria-label="Cerrar ficha"
                                    onClick={() => setActiveId(null)}
                                    className="absolute top-5 right-5 text-ink/60 transition-colors hover:text-accent"
                                >
                                    <X size={24} />
                                </button>

                                <h3 className="pr-8 font-display text-[clamp(2rem,2.6vw,2.6rem)] leading-tight">
                                    {place.name}
                                </h3>

                                <img
                                    src={place.image}
                                    alt={place.imageAlt}
                                    className="mt-5 aspect-[16/10] w-full rounded-xl object-cover shadow-md"
                                />

                                <ReportText blocks={place.blocks} className="mt-6 text-[1.1rem]" />
                                {place.highlights && (
                                    <p className="mt-5 border-t border-ink/15 pt-4 text-[1rem] leading-relaxed text-ink/65 italic">{place.highlights}</p>
                                )}
                            </motion.article>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="rounded-2xl border border-dashed border-line p-8 text-center text-cream-muted"
                            >
                                Selecciona una ciudad en el mapa para ver su ficha.
                            </motion.div>
                        )}
                    </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    )
}
