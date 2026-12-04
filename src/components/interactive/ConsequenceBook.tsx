import { AnimatePresence, motion } from 'motion/react'
import { useState, type ReactNode } from 'react'
import type { ComparedWork, Consequence } from '../../data/consequences'
import { Blockquote } from '../ui/Blockquote'
import { BurnCanvas, type BurnPhase } from './BurnCanvas'


const PAPER: [number, number, number] = [239, 226, 196]
const PAPER_CSS = `rgb(${PAPER.join(' ')})`

const TURN_SECONDS = 1.15
const REWIND_SECONDS = 0.62
const TURN_EASE = [0.45, 0.05, 0.25, 1] as const

interface Turn
{
    to: number
    direction: 'forward' | 'backward'
    seconds: number
}

interface ConsequenceBookProps
{
    items: Consequence[]
}

export function ConsequenceBook({ items }: ConsequenceBookProps)
{
    const [index, setIndex] = useState(0)
    const [phase, setPhase] = useState<BurnPhase>('intact')
    const [turn, setTurn] = useState<Turn | null>(null)
    const [rewindTo, setRewindTo] = useState<number | null>(null)

    const current = items[index]
    const target = turn ? items[turn.to] : current
    const next = items[index + 1]
    const busy = turn !== null || phase === 'burning'

    const canTurn = () => window.matchMedia('(min-width: 768px)').matches
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const goTo = (to: number) =>
    {
        if (to === index || busy)
            return

        if (!canTurn())
        {
            setIndex(to)
            setPhase('intact')
            return
        }

        setTurn({ to, direction: to > index ? 'forward' : 'backward', seconds: TURN_SECONDS })
    }

    const handleContinue = () =>
    {
        if (phase === 'intact')
            setPhase('burning')
        else if (phase === 'burnt' && next)
            goTo(index + 1)
        else if (phase === 'burnt')
            restart()
    }

    const restart = () =>
    {
        if (busy || index === 0)
            return

        if (!canTurn())
        {
            setIndex(0)
            setPhase('intact')
            return
        }

        setRewindTo(0)
        setTurn({ to: index - 1, direction: 'backward', seconds: REWIND_SECONDS })
    }

    const finishTurn = () =>
    {
        if (!turn)
            return

        setIndex(turn.to)
        setPhase('intact')

        if (rewindTo !== null && turn.to > rewindTo)
        {
            setTurn({ to: turn.to - 1, direction: 'backward', seconds: REWIND_SECONDS })
            return
        }

        setTurn(null)
        setRewindTo(null)
    }

    const leftUnder = turn?.direction === 'backward' ? <WorkPage work={target.before} label="Antes" /> : null
    const rightWork = turn?.direction === 'forward' ? target.after : current.after

    return (
        <div>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4" role="tablist" aria-label="Áreas de cambio">
                {items.map((item, itemIndex) =>
                {
                    const Icon = item.icon
                    const isActive = itemIndex === (turn ? turn.to : index)

                    return (
                        <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => goTo(itemIndex)}
                            className={`wood-button min-w-[11rem] px-6 py-2.5 text-[clamp(1.05rem,1.3vw,1.3rem)] ${isActive ? 'is-active' : ''}`}
                        >
                            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                            {item.tab}
                        </button>
                    )
                })}
            </div>

            <AnimatePresence mode="wait">
                <motion.h3
                    key={target.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="mt-10 mb-8 text-center font-display text-[clamp(1.7rem,2.4vw,2.5rem)] text-cream [text-shadow:0_2px_14px_rgba(10,6,4,0.9)]"
                >
                    {target.title}
                </motion.h3>
            </AnimatePresence>

            {/* Tapas de cuero */}
            <div className="relative rounded-[20px] bg-[linear-gradient(135deg,#5a2a16,#3a180b_55%,#2a1007)] p-2.5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85),inset_0_0_0_2px_rgba(226,184,119,0.25)] sm:p-3.5">
                <div className="relative grid [perspective:2600px] md:grid-cols-2">
                    {/* Página del pasado */}
                    <Page side="left">
                        {leftUnder ? (
                            <div className="relative z-20 [grid-area:1/1]">{leftUnder}</div>
                        ) : (
                            <>
                                <div className={`[grid-area:1/1] ${phase === 'burnt' ? 'invisible' : ''}`}>
                                    <WorkPage work={current.before} label="Antes" />
                                </div>

                                <BurnCanvas phase={phase} paper={PAPER} onDone={() => setPhase('burnt')} />

                                <motion.div
                                    initial={false}
                                    animate={{ opacity: phase === 'burnt' ? 1 : 0 }}
                                    transition={{ duration: phase === 'burnt' ? 0.9 : 0, delay: phase === 'burnt' ? 0.15 : 0 }}
                                    className={`relative z-20 [grid-area:1/1] ${phase === 'burnt' ? '' : 'pointer-events-none'}`}
                                    aria-hidden={phase !== 'burnt'}
                                >
                                    <ChangeText consequence={current} />
                                </motion.div>
                            </>
                        )}
                    </Page>

                    {/* Lomo */}
                    <span className="pointer-events-none absolute inset-y-0 left-1/2 z-50 hidden w-px -translate-x-1/2 bg-[#5b3a1e]/60 shadow-[0_0_14px_6px_rgba(60,35,15,0.35)] md:block" aria-hidden="true" />

                    {/* Página del presente */}
                    <Page side="right">
                        <div className="[grid-area:1/1]">
                            <WorkPage work={rightWork} label="Después" />
                        </div>
                    </Page>

                    {turn && (
                        <TurningLeaf
                            key={`${index}-${turn.to}`}
                            direction={turn.direction}
                            front={turn.direction === 'forward'
                                ? <WorkPage work={current.after} label="Después" />
                                : phase === 'burnt' ? <ChangeText consequence={current} /> : <WorkPage work={current.before} label="Antes" />}
                            frontBurnt={turn.direction === 'backward' && phase === 'burnt'}
                            back={turn.direction === 'forward'
                                ? <WorkPage work={target.before} label="Antes" />
                                : <WorkPage work={target.after} label="Después" />}
                            seconds={turn.seconds}
                            onDone={finishTurn}
                        />
                    )}
                </div>
            </div>

            <div className="mt-8 flex min-h-14 items-center justify-center">
                <button
                    type="button"
                    onClick={handleContinue}
                    disabled={busy}
                    className="wood-button px-12 py-3.5 text-xl"
                >
                    {phase === 'burnt' && !next ? 'Ver de nuevo' : 'Continuar'}
                </button>
            </div>
        </div>
    )
}

interface TurningLeafProps
{
    direction: 'forward' | 'backward'
    front: ReactNode
    back: ReactNode
    frontBurnt: boolean
    seconds: number
    onDone: () => void
}

function TurningLeaf({ direction, front, back, frontBurnt, seconds, onDone }: TurningLeafProps)
{
    const forward = direction === 'forward'
    const shade = { duration: seconds, ease: TURN_EASE, times: [0, 0.5, 1] }

    return (
        <>
            <motion.span
                className={`pointer-events-none absolute inset-y-0 z-[55] w-1/2 ${forward ? 'left-0 rounded-l-[10px]' : 'right-0 rounded-r-[10px]'}`}
                style={{ backgroundImage: `linear-gradient(to ${forward ? 'left' : 'right'}, rgba(30,15,5,0.45), transparent 70%)` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 1, 0] }}
                transition={{ duration: seconds, ease: 'easeInOut', times: [0, 0.45, 0.8, 1] }}
                aria-hidden="true"
            />

            <motion.div
                className={`absolute inset-y-0 z-[60] w-1/2 [transform-style:preserve-3d] ${forward ? 'left-1/2 origin-left' : 'left-0 origin-right'}`}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: forward ? -180 : 180 }}
                transition={{ duration: seconds, ease: TURN_EASE }}
                onAnimationComplete={onDone}
                aria-hidden="true"
            >
                <div className="absolute inset-0 [backface-visibility:hidden]">
                    <Page side={forward ? 'right' : 'left'} className="h-full min-h-0" burnt={frontBurnt}>
                        <div className="[grid-area:1/1]">{front}</div>
                    </Page>
                    <motion.span
                        className={`pointer-events-none absolute inset-0 z-[35] ${forward ? 'rounded-r-[10px]' : 'rounded-l-[10px]'}`}
                        style={{ backgroundImage: `linear-gradient(to ${forward ? 'left' : 'right'}, rgba(40,22,8,0.55), rgba(40,22,8,0.1))` }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.9, 0.9] }}
                        transition={shade}
                    />
                </div>

                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <Page side={forward ? 'left' : 'right'} className="h-full min-h-0">
                        <div className="[grid-area:1/1]">{back}</div>
                    </Page>
                    <motion.span
                        className={`pointer-events-none absolute inset-0 z-[35] ${forward ? 'rounded-l-[10px]' : 'rounded-r-[10px]'}`}
                        style={{ backgroundImage: `linear-gradient(to ${forward ? 'right' : 'left'}, rgba(40,22,8,0.55), rgba(40,22,8,0.1))` }}
                        initial={{ opacity: 0.9 }}
                        animate={{ opacity: [0.9, 0.9, 0] }}
                        transition={shade}
                    />
                </div>
            </motion.div>
        </>
    )
}

interface PageProps
{
    side: 'left' | 'right'
    children: ReactNode
    className?: string
    burnt?: boolean
}

function Page({ side, children, className = 'min-h-[clamp(30rem,40vw,38rem)]', burnt = false }: PageProps)
{
    const gutter = side === 'left'
        ? 'linear-gradient(to left, rgba(80,50,22,0.32), rgba(80,50,22,0.08) 7%, transparent 16%)'
        : 'linear-gradient(to right, rgba(80,50,22,0.32), rgba(80,50,22,0.08) 7%, transparent 16%)'

    return (
        <div
            className={`relative grid ${className} ${side === 'left' ? 'rounded-t-[10px] md:rounded-l-[10px] md:rounded-tr-none' : 'rounded-b-[10px] md:rounded-r-[10px] md:rounded-bl-none'}`}
            style={{
                backgroundColor: PAPER_CSS,
                boxShadow: burnt ? 'inset 0 0 6px 4px rgba(30,15,6,0.9), inset 0 0 34px 10px rgba(95,52,20,0.55)' : undefined,
            }}
        >
            {children}
            <span
                className="pointer-events-none absolute inset-0 z-30 mix-blend-multiply"
                style={{
                    backgroundImage: `${gutter}, url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.18  0 0 0 0.16 0'/></filter><rect width='100%' height='100%' filter='url(%23p)'/></svg>"), radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(120,80,35,0.22) 100%)`,
                }}
                aria-hidden="true"
            />
        </div>
    )
}

function WorkPage({ work, label }: { work: ComparedWork; label: string })
{
    return (
        <div className="flex h-full flex-col p-[clamp(1.5rem,3vw,2.75rem)] text-[#2b1d14]">
            <span className="self-center border-y border-[#8e1b2a]/50 px-5 py-1 text-sm font-semibold tracking-[0.3em] text-[#8e1b2a] uppercase">
                {label}
            </span>
            <div className="mt-6 flex-1 border-[5px] border-double border-[#6b5238]/60 bg-[#e3d3b0] p-1.5 shadow-[0_8px_20px_-10px_rgba(43,29,20,0.6)]">
                <img
                    src={work.image}
                    alt={work.imageAlt}
                    className="size-full max-h-[clamp(14rem,24vw,22rem)] min-h-[12rem] object-cover sepia-[0.12]"
                    style={{ objectPosition: work.focus ?? 'center' }}
                />
            </div>
            <p className="mt-5 text-center font-display text-[clamp(1.3rem,1.7vw,1.7rem)] leading-tight italic">{work.title}</p>
            <p className="mt-1 text-center font-serif text-[1.05rem] text-[#5b4632]">
                {work.author} · {work.date}
            </p>
        </div>
    )
}

function ChangeText({ consequence }: { consequence: Consequence })
{
    return (
        <div className="flex h-full flex-col justify-center p-[clamp(1.75rem,3.2vw,3rem)] font-serif text-[clamp(1.08rem,1.2vw,1.25rem)] leading-relaxed text-[#2b1d14]">
            <p>{consequence.summary}</p>
            {consequence.quote && <Blockquote quote={consequence.quote} tone="parchment" className="mt-5" />}
            <p className="mt-5 border-l-2 border-[#8e1b2a]/50 pl-4 text-[#4a3826] italic">{consequence.nuance}</p>
        </div>
    )
}
