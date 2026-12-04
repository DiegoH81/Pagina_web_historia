import { ConsequenceBook } from '../components/interactive/ConsequenceBook'
import { SectionTransition } from '../components/ui/SectionTransition'
import { CONSEQUENCES } from '../data/consequences'
import { CONSEQUENCES_INTRO } from '../data/report'

export function Consequences()
{
    return (
        <section id="consecuencias" className="relative overflow-hidden bg-[url('/images/causes/mesa_madera.webp')] bg-cover bg-center py-24 text-cream before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-[3] before:h-[clamp(2.5rem,6vw,6rem)] before:bg-linear-to-b/srgb before:from-[#0a0807] before:to-transparent after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-[clamp(3rem,7vw,7rem)] after:bg-linear-to-t after:from-night after:to-transparent">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_62%,rgba(20,12,8,0.35),rgba(12,8,6,0.88))]" />

            <div className="relative mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-14">
                <div className="[text-shadow:0_2px_14px_rgba(10,6,4,0.9)]">
                    <SectionTransition numeral="VII" title="Consecuencias en su época" className="mb-12" />
                    <h2 className="text-center font-display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.05]">
                        Un mundo en <span className="text-gold">transformación</span>
                    </h2>
                    <p className="mx-auto mt-5 max-w-4xl text-center text-[clamp(1.1rem,1.3vw,1.3rem)] leading-relaxed text-cream/90">
                        {CONSEQUENCES_INTRO}
                    </p>
                </div>

                <div className="mt-12">
                    <ConsequenceBook items={CONSEQUENCES} />
                </div>
            </div>
        </section>
    )
}
