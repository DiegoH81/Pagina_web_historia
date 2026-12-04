import { LegacyJourney } from '../components/interactive/LegacyJourney'
import { SectionTransition } from '../components/ui/SectionTransition'

export function Legacy()
{
    return (
        <section id="influencia" className="relative overflow-clip bg-night py-24 text-cream">
            <div className="relative mx-auto max-w-[1700px] px-4 lg:px-10">
                <div className="mx-auto max-w-[1600px] px-2 lg:px-4">
                    <SectionTransition numeral="VIII" title="Influencia en Occidente y Arequipa" className="mb-14" />
                    <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.05]">
                        La difusión del <span className="text-gold">Renacimiento</span>
                    </h2>
                    <p className="mt-3 max-w-3xl text-[clamp(1.1rem,1.3vw,1.3rem)] text-cream-muted">
                        Desde Italia, los conocimientos renacentistas se difundieron hacia otras regiones de Europa y,
                        más tarde, hacia América.
                    </p>
                </div>

                <div className="mt-12">
                    <LegacyJourney />
                </div>
            </div>
        </section>
    )
}
