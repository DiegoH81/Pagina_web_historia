import { useState } from 'react'
import { SectionTransition } from '../components/ui/SectionTransition'
import { CauseBody, CauseItem } from '../components/interactive/CauseItem'
import { CAUSES, EXTERNAL_CAUSES, type Cause } from '../data/causes'

function CauseTable({ causes }: { causes: Cause[] })
{
    const [activeId, setActiveId] = useState<string | null>(null)

    return (
        <>
            <div className="@container relative mt-10 hidden aspect-[16/9] lg:block">
                {causes.map((cause) => (
                    <CauseItem
                        key={cause.id}
                        cause={cause}
                        isActive={activeId === cause.id}
                        isDimmed={activeId !== null && activeId !== cause.id}
                        onActivate={setActiveId}
                    />
                ))}
            </div>

            <div className="mt-12 grid gap-10 lg:hidden">
                {causes.map((cause) =>
                {
                    const Icon = cause.icon
                    return (
                        <article key={cause.id} className="grid gap-5">
                            <img
                                src={cause.image}
                                alt={cause.imageAlt}
                                className="mx-auto max-h-72 w-auto max-w-[66%] drop-shadow-[0_18px_22px_rgba(0,0,0,0.6)]"
                            />
                            <div className="border-l-4 border-accent bg-cream p-5 text-ink shadow-[0_18px_30px_-18px_rgba(0,0,0,0.6)]">
                                <div className="flex items-center gap-3">
                                    <Icon size={22} className="shrink-0 text-accent" strokeWidth={1.5} />
                                    <h3 className="font-display text-2xl">{cause.title}</h3>
                                </div>
                                <div className="mt-3 leading-relaxed text-ink/85">
                                    <CauseBody cause={cause} tone="light" />
                                </div>
                            </div>
                        </article>
                    )
                })}
            </div>
        </>
    )
}

export function Causes()
{
    return (
        <section
            id="causas"
            className="relative overflow-hidden before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-[3] before:h-[clamp(1.5rem,3vw,3.25rem)] before:bg-linear-to-b/srgb before:from-night before:to-transparent before:via-night/40 before:via-[35%] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-[3] after:h-[clamp(1.5rem,3vw,3.25rem)] after:bg-linear-to-t/srgb after:from-cream after:to-transparent after:via-cream/50 after:via-[40%]"
        >
            {/* Mesa 1 · Causas internas */}
            <div className="relative bg-[url('/images/causes/mesa_madera.webp')] bg-cover bg-center py-24">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(10,6,8,0.85)_100%)]" />

                <div className="relative mx-auto max-w-[1600px] px-6 lg:px-14">
                    <SectionTransition numeral="III" title="Causas del Renacimiento" className="mb-14 [text-shadow:0_2px_12px_rgba(10,6,8,0.8)]" />
                    <div className="max-w-4xl [text-shadow:0_2px_14px_rgba(10,6,8,0.7)]">
                        <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.05] text-[#f6ead6]">
                            ¿Por qué surgió el Renacimiento?
                        </h2>
                        <p className="mt-6 font-display text-[clamp(1.3rem,1.7vw,1.7rem)] leading-snug text-[#ecd2a6]">
                            El Renacimiento surgió de la combinación de condiciones propias de Italia y de circunstancias
                            externas que ampliaron el acceso al conocimiento.
                        </p>

                        <h3 className="mt-14 font-display text-[clamp(2.6rem,4.4vw,4.4rem)] leading-[1.05] text-[#f6ead6]">
                            Causas internas
                        </h3>
                    </div>

                    <CauseTable causes={CAUSES} />
                </div>
            </div>

            {/* Mesa 2 · Circunstancias externas */}
            <div className="relative bg-[url('/images/causes/mesa_externa.webp')] bg-cover bg-center py-24 text-[#f6ead6]">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(to_bottom,rgba(10,6,8,0.7),transparent)]" />

                <div className="relative mx-auto max-w-[1600px] px-6 lg:px-14">
                    <div className="max-w-4xl [text-shadow:0_2px_14px_rgba(10,6,8,0.8)]">
                        <h3 className="font-display text-[clamp(2.6rem,4.4vw,4.4rem)] leading-[1.05] text-[#f6ead6]">
                            Circunstancias externas
                        </h3>
                        <p className="mt-6 font-display text-[clamp(1.3rem,1.7vw,1.7rem)] leading-snug text-[#f3dcb4]">
                            Factores ajenos a las ciudades italianas que facilitaron la conservación, la llegada y la
                            difusión de los conocimientos.
                        </p>
                    </div>

                    <CauseTable causes={EXTERNAL_CAUSES} />
                </div>
            </div>
        </section>
    )
}
