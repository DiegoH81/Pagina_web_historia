import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { ContributionArea } from '../../data/contributions'
import { Blockquote } from '../ui/Blockquote'
import { SectionTransition } from '../ui/SectionTransition'

function Masthead()
{
    return (
        <header className="text-[#2b1d14]">
            <SectionTransition numeral="IV" title="Aportes y cambios" tone="light" className="pt-2" />
            <p className="pt-4 pb-2 text-center font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-none tracking-tight sm:pb-3" aria-hidden="true">
                El Renacimiento
            </p>
            <div className="h-[7px] border-y-2 border-[#3b2a1c]/80" aria-hidden="true" />
        </header>
    )
}

interface FrontProps
{
    areas: ContributionArea[]
    onOpen: (areaId: string) => void
}

export function NewspaperFront({ areas, onOpen }: FrontProps)
{
    return (
        <article className="newspaper">
            <Masthead />

            <h2 className="sr-only">Aportes y cambios</h2>

            <div className="mt-10 grid gap-y-10 sm:-mx-4 sm:grid-cols-2 lg:-mx-5 lg:grid-cols-4 lg:divide-x lg:divide-[#5b4632]/30">
                {areas.map((area) =>
                {
                    const cover = area.works[0]
                    return (
                        <button
                            key={area.id}
                            type="button"
                            onClick={() => onOpen(area.id)}
                            className="group flex flex-col text-left outline-none sm:px-4 lg:px-5"
                        >
                            <div className="overflow-hidden border border-[#5b4632]/40 shadow-[0_6px_14px_-8px_rgba(43,29,20,0.6)]">
                                <img
                                    src={cover.image}
                                    alt={cover.imageAlt}
                                    className="aspect-[4/3] w-full object-cover object-top sepia-[0.18] transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <span className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#8e1b2a] uppercase">
                                {area.number} · {area.kicker}
                            </span>
                            <h3 className="mt-2 font-display text-[clamp(1.5rem,1.9vw,1.9rem)] leading-[1.1] text-[#2b1d14] italic transition-colors group-hover:text-[#8e1b2a] group-focus-visible:text-[#8e1b2a]">
                                {area.title}
                            </h3>
                            <span className="mt-3 h-px w-full bg-[#5b4632]/30" />
                            <p className="mt-3 font-serif text-[1.25rem] leading-relaxed text-[#3b2a1c]">{area.summary}</p>
                        </button>
                    )
                })}
            </div>
        </article>
    )
}

interface ArticleProps
{
    areas: ContributionArea[]
    areaIndex: number
    workIndex: number
    onBack: () => void
    onArea: (index: number) => void
    onSelectWork: (index: number) => void
}

const NAV_BUTTON = 'flex size-12 shrink-0 items-center justify-center rounded-full border border-[#5b4632]/45 text-[#3b2a1c] transition-colors hover:border-[#8e1b2a] hover:bg-[#8e1b2a] hover:text-[#fbefdc] disabled:pointer-events-none disabled:opacity-30'

export function NewspaperArticle({ areas, areaIndex, workIndex, onBack, onArea, onSelectWork }: ArticleProps)
{
    const area = areas[areaIndex]
    const work = area.works[workIndex]
    const previousArea = areas[areaIndex - 1]
    const nextArea = areas[areaIndex + 1]

    const length = area.body.reduce((total, block) => total + (block.kind === 'p' ? block.text.length : block.quote.text.length), 0)
    const isShort = length < 900

    return (
        <article className="newspaper">
            <Masthead />
            <h2 className="sr-only">Aportes y cambios</h2>

            <nav className="flex items-center gap-3 border-b border-[#5b4632]/30 py-3 sm:gap-4" aria-label="Secciones del periódico">
                <button
                    type="button"
                    onClick={onBack}
                    className="flex shrink-0 items-center gap-2.5 rounded-full border border-[#8e1b2a]/60 px-6 py-3 font-display text-lg text-[#8e1b2a] transition-colors hover:bg-[#8e1b2a] hover:text-[#fbefdc]"
                >
                    <ArrowLeft size={20} aria-hidden="true" />
                    Portada
                </button>

                <div className="flex flex-1 gap-1 overflow-x-auto sm:justify-center">
                    {areas.map((item, index) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => onArea(index)}
                            aria-current={index === areaIndex ? 'page' : undefined}
                            className={`shrink-0 border-b-2 px-3 py-1.5 text-sm tracking-[0.14em] whitespace-nowrap uppercase transition-colors ${index === areaIndex
                                ? 'border-[#8e1b2a] font-semibold text-[#8e1b2a]'
                                : 'border-transparent text-[#4a3826] hover:border-[#5b4632]/40 hover:text-[#2b1d14]'}`}
                        >
                            <span className="mr-1.5 font-sans text-xs opacity-70">{item.number}</span>
                            {item.kicker}
                        </button>
                    ))}
                </div>

                <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => onArea(areaIndex - 1)} disabled={!previousArea} aria-label="Aporte anterior" className={NAV_BUTTON}>
                        <ChevronLeft size={24} aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => onArea(areaIndex + 1)} disabled={!nextArea} aria-label="Aporte siguiente" className={NAV_BUTTON}>
                        <ChevronRight size={24} aria-hidden="true" />
                    </button>
                </div>
            </nav>

            <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
                <div>
                    <figure>
                        <div className="flex h-[clamp(20rem,66vh,44rem)] items-center justify-center">
                            <div className="max-w-full border-[6px] border-double border-[#6b5238]/70 bg-[#e6d7b8] p-2 shadow-[0_10px_24px_-12px_rgba(43,29,20,0.7)]">
                                <motion.img
                                    key={work.id}
                                    src={work.image}
                                    alt={work.imageAlt}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.35 }}
                                    className="block max-h-[calc(clamp(20rem,66vh,44rem)_-_1.75rem)] w-auto max-w-full object-contain sepia-[0.12]"
                                />
                            </div>
                        </div>

                        <figcaption className="mt-5 flex items-center justify-center gap-4">
                            {area.works.length > 1 && (
                                <button type="button" onClick={() => onSelectWork((workIndex - 1 + area.works.length) % area.works.length)} aria-label="Obra anterior" className={NAV_BUTTON}>
                                    <ChevronLeft size={24} aria-hidden="true" />
                                </button>
                            )}
                            <span className="min-w-0 text-center">
                                <span className="block font-display text-[clamp(1.3rem,1.6vw,1.6rem)] leading-tight text-[#2b1d14] italic">{work.title}</span>
                                {area.works.length > 1 && (
                                    <span className="mt-1 block text-xs tracking-[0.2em] text-[#8e1b2a] uppercase tabular-nums">
                                        Obra {workIndex + 1} de {area.works.length}
                                    </span>
                                )}
                            </span>
                            {area.works.length > 1 && (
                                <button type="button" onClick={() => onSelectWork((workIndex + 1) % area.works.length)} aria-label="Obra siguiente" className={NAV_BUTTON}>
                                    <ChevronRight size={24} aria-hidden="true" />
                                </button>
                            )}
                        </figcaption>
                    </figure>
                </div>

                <div className="text-[#2b1d14]">
                    <span className="text-sm font-semibold tracking-[0.22em] text-[#8e1b2a] uppercase">— {area.number} · {area.kicker} —</span>
                    <h3 className="mt-2 font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[1.05]">{area.title}</h3>
                    <span className="mt-6 block h-px bg-[#5b4632]/30" />

                    <div className={`mt-8 font-serif leading-relaxed text-[#3b2a1c] ${isShort
                        ? 'max-w-4xl text-[clamp(1.25rem,1.55vw,1.55rem)] [&>*]:mb-6'
                        : 'gap-10 text-[clamp(1.15rem,1.25vw,1.3rem)] xl:columns-2 [&>*]:mb-5'}`}>
                        {area.body.map((block, index) =>
                            block.kind === 'quote' ? (
                                <div key={block.quote.cite} className="break-inside-avoid">
                                    <Blockquote quote={block.quote} tone="parchment" />
                                </div>
                            ) : (
                                <p key={block.text} className={index === 0 ? 'newspaper-dropcap' : undefined}>
                                    {block.text}
                                </p>
                            ),
                        )}
                    </div>

                </div>
            </div>
        </article>
    )
}
