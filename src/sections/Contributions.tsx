import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'
import { NewspaperArticle, NewspaperFront } from '../components/interactive/ContributionNewspaper'
import { CONTRIBUTIONS } from '../data/contributions'

export function Contributions()
{
    const sectionRef = useRef<HTMLElement>(null)

    const [openIndex, setOpenIndex] = useState<number | null>(null)
    const [workIndex, setWorkIndex] = useState(0)

    const openArea = openIndex === null ? null : CONTRIBUTIONS[openIndex]

    const scrollToTop = () =>
    {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    const openAt = (index: number) =>
    {
        if (index < 0 || index >= CONTRIBUTIONS.length)
            return

        setOpenIndex(index)
        setWorkIndex(0)
        scrollToTop()
    }

    const handleBack = () =>
    {
        setOpenIndex(null)
        scrollToTop()
    }

    return (
        <section id="aportes" ref={sectionRef} className="relative overflow-hidden bg-[#21160f] py-16 text-cream lg:py-20">
            {/* Filtro que arruga y quema los bordes del papel (lo usa .newspaper::before) */}
            <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
                <filter id="paper-edge" x="-5%" y="-5%" width="110%" height="110%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.018 0.024" numOctaves="4" seed="8" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </svg>

            {/* Mesa oscura con luz cálida en el centro, donde descansa el periódico */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(150,95,45,0.35),transparent_65%)]" />

            <div className="relative mx-auto max-w-[1900px] px-3 sm:px-5 lg:px-8">

                <AnimatePresence mode="wait">
                    <motion.div
                        key={openArea ? openArea.id : 'portada'}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.4 }}
                    >
                        {openArea && openIndex !== null ? (
                            <NewspaperArticle
                                areas={CONTRIBUTIONS}
                                areaIndex={openIndex}
                                workIndex={workIndex}
                                onBack={handleBack}
                                onArea={openAt}
                                onSelectWork={setWorkIndex}
                            />
                        ) : (
                            <NewspaperFront
                                areas={CONTRIBUTIONS}
                                onOpen={(areaId) => openAt(CONTRIBUTIONS.findIndex((area) => area.id === areaId))}
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    )
}
