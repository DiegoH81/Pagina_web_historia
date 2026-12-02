import { motion, useScroll, useTransform } from 'motion/react'
import { SectionTransition } from '../components/ui/SectionTransition'
import { useRef, type ReactNode } from 'react'
import { ReportText } from '../components/ui/ReportText'
import { INTRODUCTION } from '../data/report'
import type { IntroChapter } from '../types'

const EASE = [0.22, 1, 0.36, 1] as const

const PORTRAIT_MASK = 'linear-gradient(to bottom, black 70%, transparent 100%)'
const DARK_BG = 'linear-gradient(to right, var(--color-night) 35%, #0c090b 75%)'
const HUMANISM_BG = `linear-gradient(to bottom, var(--color-night) 0%, transparent 30%), ${DARK_BG}`
const FADE_DOWN = 'linear-gradient(to bottom, black 0%, black 28%, rgba(0,0,0,0.9) 45%, rgba(0,0,0,0.65) 62%, rgba(0,0,0,0.35) 77%, rgba(0,0,0,0.12) 90%, transparent 100%)'

function ChapterText({ chapter, tone, as: Heading = 'h3', children }: {
    chapter: IntroChapter
    tone: 'dark' | 'light'
    as?: 'h2' | 'h3'
    children?: ReactNode
})
{
    const dark = tone === 'dark'

    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative max-w-xl"
        >
            {Heading === 'h3' && (
                <p className={`mb-4 text-sm font-medium tracking-[0.3em] uppercase ${dark ? 'text-gold' : 'text-accent'}`}>
                    {chapter.eyebrow}
                </p>
            )}
            <Heading
                className={`font-display leading-[1.05] ${Heading === 'h2'
                    ? 'text-[clamp(2.6rem,4.8vw,4.8rem)]'
                    : 'text-[clamp(2.1rem,3.4vw,3.4rem)]'}`}
            >
                {chapter.title}
            </Heading>
            <span className={`mt-7 block h-0.5 w-16 ${dark ? 'bg-gold' : 'bg-accent'}`} />
            <ReportText blocks={chapter.blocks} tone={tone} className="mt-7" />
            {children}
        </motion.div>
    )
}

export function Introduction()
{
    const { city, humanism, art } = INTRODUCTION
    const cityRef = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({ target: cityRef, offset: ['start end', 'end start'] })
    const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

    return (
        <section id="introduccion" className="scroll-mt-16 bg-night text-cream">
            {/* img 1 */}
            <div ref={cityRef} className="relative isolate overflow-hidden lg:flex lg:min-h-[88svh] lg:items-center">
                <figure className="relative h-[62vw] max-h-[26rem] overflow-hidden lg:absolute lg:inset-0 lg:-z-10 lg:h-auto lg:max-h-none">
                    <motion.img
                        src={city.figure.src}
                        alt={city.figure.alt}
                        style={{ y: imageY }}
                        className="absolute inset-0 size-full scale-[1.14] object-cover object-[65%_center]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_45%,var(--color-night)_100%)] lg:bg-[linear-gradient(to_right,var(--color-night)_0%,rgba(26,18,24,0.88)_30%,rgba(26,18,24,0.35)_55%,transparent_75%)]" />
                    <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_bottom,var(--color-night)_0%,transparent_18%,transparent_75%,var(--color-night)_100%)] lg:block" />
                </figure>

                <div className="mx-auto w-full max-w-[1600px] px-6 pt-4 pb-20 lg:px-14 lg:py-32">
                    <SectionTransition numeral="I" title="Introducción" className="mb-12 max-w-xl" />
                    <ChapterText chapter={city} tone="dark" as="h2" />
                </div>
            </div>

            {/* img 2 */}
            <div className="relative isolate overflow-hidden" style={{ background: HUMANISM_BG }}>
                <div className="mx-auto grid max-w-[1600px] items-end gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-14">
                    <div className="pt-20 lg:self-center lg:py-28">
                        <ChapterText chapter={humanism} tone="dark" />
                    </div>

                    <figure className="relative mx-auto w-full max-w-[34rem] lg:mr-0 lg:pt-16">
                        <motion.img
                            src={humanism.figure.src}
                            alt={humanism.figure.alt}
                            loading="lazy"
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 1.2, ease: EASE }}
                            style={{ maskImage: PORTRAIT_MASK, WebkitMaskImage: PORTRAIT_MASK }}
                            className="block max-h-[40rem] w-full object-contain object-bottom"
                        />
                    </figure>
                </div>
            </div>

            {/* img 3 */}
            <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_60%_55%_at_72%_65%,#f1e6cf_0%,#e9dcc4_100%)] text-ink">
                <div
                    aria-hidden="true"
                    className="pointer-events-none h-64 lg:h-80"
                    style={{ background: DARK_BG, maskImage: FADE_DOWN, WebkitMaskImage: FADE_DOWN }}
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-[linear-gradient(to_bottom,transparent,var(--color-cream))]" />
                <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 pt-10 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-14 lg:pt-12 lg:pb-28">
                    <ChapterText chapter={art} tone="light" />

                    <figure className="relative mx-auto w-full max-w-[28rem] lg:mr-8">
                        <motion.img
                            src={art.figure.src}
                            alt={art.figure.alt}
                            loading="lazy"
                            initial={{ opacity: 0, scale: 0.96 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 1.2, ease: EASE }}
                            className="w-full mix-blend-multiply"
                        />
                    </figure>
                </div>
            </div>
        </section>
    )
}
