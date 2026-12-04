import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { ALBUM_BACK, ALBUM_CHAPTERS, ALBUM_CLOSING, ALBUM_COVER, PLACES, type AlbumChapter, type AlbumPhoto } from '../../data/legacy'
import type { ReportBlock } from '../../types'

const FLIP_SECONDS = 0.95
const FLIP_EASE = [0.45, 0.05, 0.25, 1] as const

interface Leaf
{
    front: ReactNode
    back: ReactNode
}

interface ArequipaAlbumProps
{
    onClose: () => void
}

export function ArequipaAlbum({ onClose }: ArequipaAlbumProps)
{
    const reduceMotion = useReducedMotion()
    const [flipped, setFlipped] = useState(0)
    const [moving, setMoving] = useState<number | null>(null)

    const leaves = buildLeaves()
    const total = leaves.length
    const isClosedFront = flipped === 0
    const isClosedBack = flipped === total

    const next = () =>
    {
        if (moving !== null || flipped >= total)
            return
        setMoving(flipped)
        setFlipped(flipped + 1)
    }

    const previous = () =>
    {
        if (moving !== null || flipped <= 0)
            return
        setMoving(flipped - 1)
        setFlipped(flipped - 1)
    }

    useEffect(() =>
    {
        const handleKey = (event: KeyboardEvent) =>
        {
            if (event.key === 'Escape')
                onClose()
            else if (event.key === 'ArrowRight')
                next()
            else if (event.key === 'ArrowLeft')
                previous()
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    })

    useEffect(() =>
    {
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () =>
        {
            document.body.style.overflow = previousOverflow
        }
    }, [])

    const seconds = reduceMotion ? 0 : FLIP_SECONDS
    const bookShift = isClosedFront ? '-25%' : isClosedBack ? '25%' : '0%'

    return (
        <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Álbum de fotos de Arequipa"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-5 bg-[#120a0c]/85 px-3 backdrop-blur-sm"
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar el libro"
                className="absolute top-4 right-4 flex size-12 items-center justify-center rounded-full border border-[#e2b877]/50 bg-[#1d1214]/80 text-[#f3e4c8] transition-colors hover:bg-[#e2b877]/15"
            >
                <X size={24} aria-hidden="true" />
            </button>

            <motion.div
                initial={{ scale: 0.85, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: FLIP_EASE }}
                className="relative aspect-[3/2] w-[min(94vw,calc(78vh*1.5))] [container-type:inline-size]"
            >
                <motion.div
                    animate={{ x: bookShift }}
                    transition={{ duration: seconds, ease: FLIP_EASE }}
                    className="absolute inset-0 [perspective:3000px]"
                >
                    <div
                        className="album-leather absolute -inset-[1.6%] rounded-[1.2cqw] shadow-[0_3cqw_6cqw_-1cqw_rgba(0,0,0,0.85)]"
                        style={{
                            opacity: isClosedFront || isClosedBack ? 0 : 1,
                            transition: `opacity ${seconds * 0.5}s ease ${isClosedFront || isClosedBack ? 0 : seconds * 0.5}s`,
                        }}
                    />

                    {leaves.map((leaf, index) =>
                    {
                        const isFlipped = index < flipped
                        const zIndex = moving === index ? 100 : isFlipped ? index + 1 : total - index + 1

                        return (
                            <motion.div
                                key={index}
                                initial={false}
                                animate={{ rotateY: isFlipped ? -180 : 0 }}
                                transition={{ duration: seconds, ease: FLIP_EASE }}
                                onAnimationComplete={() =>
                                {
                                    if (moving === index)
                                        setMoving(null)
                                }}
                                className="absolute inset-y-0 left-1/2 w-1/2 origin-left [transform-style:preserve-3d]"
                                style={{ zIndex }}
                            >
                                <div className="absolute inset-0 [backface-visibility:hidden]">{leaf.front}</div>
                                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">{leaf.back}</div>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </motion.div>

            <div className="flex items-center gap-4">
                <button
                    type="button"
                    aria-label="Página anterior"
                    onClick={previous}
                    disabled={flipped === 0}
                    className="wood-button size-14"
                >
                    <ChevronLeft size={28} aria-hidden="true" />
                </button>
                {/* Solo al terminar el libro */}
                {isClosedBack && (
                    <button type="button" onClick={onClose} className="wood-button px-8 py-3 text-xl">
                        Volver al mapa
                    </button>
                )}
                <button
                    type="button"
                    aria-label="Página siguiente"
                    onClick={next}
                    disabled={isClosedBack}
                    className="wood-button size-14"
                >
                    <ChevronRight size={28} aria-hidden="true" />
                </button>
            </div>
        </motion.div>
    )
}

function buildLeaves(): Leaf[]
{
    const intro = PLACES.find((place) => place.id === 'arequipa')!.blocks
    const pages: ReactNode[] = [
        <TextPage key="intro-l" side="left" number={1} title="Arequipa" blocks={intro.slice(0, 3)} />,
        <TextPage key="intro-r" side="right" number={2} blocks={intro.slice(3)} />,
    ]
    ALBUM_CHAPTERS.forEach((chapter, index) =>
    {
        pages.push(<ChapterPage key={`${chapter.id}-l`} chapter={chapter} side="left" number={index * 2 + 3} />)
        pages.push(<ChapterPage key={`${chapter.id}-r`} chapter={chapter} side="right" number={index * 2 + 4} />)
    })
    const last = ALBUM_CHAPTERS.length * 2 + 2
    pages.push(<ClosingPage key="closing-l" side="left" number={last + 1} />)
    pages.push(<ClosingPage key="closing-r" side="right" number={last + 2} />)

    const leaves: Leaf[] = [{ front: <Cover />, back: pages[0] }]
    for (let index = 1; index < pages.length; index += 2)
        leaves.push({ front: pages[index], back: pages[index + 1] ?? <BackCover /> })

    return leaves
}

function TextPage({ side, number, title, blocks }: { side: 'left' | 'right'; number: number; title?: string; blocks: ReportBlock[] })
{
    return (
        <Page side={side} number={number}>
            <div className="legacy-scroll absolute inset-x-[9%] top-[7%] bottom-[8%] overflow-y-auto font-serif text-[max(11px,1.62cqw)] leading-[1.55] text-[#3a2a1c]">
                {title && <h3 className="mb-[0.5em] font-display text-[2.3em] leading-tight font-semibold text-[#3a2416]">{title}</h3>}
                {blocks.map((block, index) =>
                    block.kind === 'quote' ? (
                        <blockquote key={index} className="my-[1em] border-l-2 border-[#8e1b2a] pl-[1em] italic">
                            <p className="text-[1.1em]">“{block.text}”</p>
                            <cite className="mt-[0.3em] block text-[0.8em] tracking-wider text-[#8e1b2a] not-italic uppercase">{block.cite}</cite>
                        </blockquote>
                    ) : (
                        <p key={index} className="mb-[0.8em]">{block.text}</p>
                    ),
                )}
            </div>
        </Page>
    )
}

function ClosingPage({ side, number }: { side: 'left' | 'right'; number: number })
{
    const spreadLeft = side === 'left' ? 24 : -76

    return (
        <Page side={side} number={number}>
            <div className="absolute top-[7%]" style={{ left: `${spreadLeft}%`, width: '152%' }}>
                <div className="album-photo" style={{ position: 'relative', padding: '0.8%' }}>
                    <img src={ALBUM_CLOSING.src} alt={side === 'left' ? ALBUM_CLOSING.alt : ''} draggable={false} className="block aspect-[3/2] w-full object-cover" />
                </div>
                <p className="mt-[3%] text-center font-display text-[2.1cqw] text-[#3a2416] italic">{ALBUM_CLOSING.message}</p>
            </div>
        </Page>
    )
}

function Cover()
{
    return (
        <div className="album-leather relative size-full overflow-hidden rounded-r-[1.2cqw] rounded-l-[0.4cqw] shadow-[inset_1.4cqw_0_1.2cqw_-0.6cqw_rgba(0,0,0,0.55)]">
            <Frame />
            <div className="absolute inset-0 flex flex-col items-center px-[8%] pt-[12%] text-center">
                <h3 className="font-display text-[7cqw] leading-none text-[#e7c27a] [text-shadow:0_0.15cqw_0_rgba(0,0,0,0.6),0_0_1.5cqw_rgba(231,194,122,0.25)]">
                    {ALBUM_COVER.title}
                </h3>
                <p className="mt-[3%] font-display text-[2.4cqw] text-[#d9b46e] italic">{ALBUM_COVER.subtitle}</p>
                <Engraving src={ALBUM_COVER.engraving} className="mt-[7%] w-[78%]" />
            </div>
        </div>
    )
}

function BackCover()
{
    return (
        <div className="album-leather relative size-full overflow-hidden rounded-l-[1.2cqw] rounded-r-[0.4cqw] shadow-[inset_-1.4cqw_0_1.2cqw_-0.6cqw_rgba(0,0,0,0.55)]">
            <Frame />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-[9%] text-center">
                <Engraving src={ALBUM_BACK.engraving} className="w-[52%]" />
                <p className="mt-[6%] font-serif text-[1.75cqw] leading-[1.45] text-[#e2bd75]">
                    {ALBUM_BACK.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                    ))}
                </p>
            </div>
        </div>
    )
}

function Frame()
{
    return <div className="pointer-events-none absolute inset-[4%] rounded-[0.4cqw] border border-[#d8b36c]/60 shadow-[0_0_0_0.35cqw_transparent,inset_0_0_0_0.35cqw_rgba(110,26,31,1),inset_0_0_0_calc(0.35cqw+1px)_rgba(216,179,108,0.45)]" />
}

function Engraving({ src, className }: { src: string; className: string })
{
    return (
        <img
            src={src}
            alt=""
            aria-hidden="true"
            className={`${className} mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_75%)]`}
        />
    )
}

interface PageProps
{
    side: 'left' | 'right'
    number: number
    children?: ReactNode
}

function Page({ side, number, children }: PageProps)
{
    const gutter = side === 'left'
        ? 'bg-[linear-gradient(90deg,transparent_88%,rgba(70,45,20,0.28))] rounded-l-[0.8cqw]'
        : 'bg-[linear-gradient(270deg,transparent_88%,rgba(70,45,20,0.28))] rounded-r-[0.8cqw]'

    return (
        <div className={`album-page relative size-full overflow-hidden ${side === 'left' ? 'rounded-l-[0.8cqw]' : 'rounded-r-[0.8cqw]'}`}>
            {children}
            <div className={`pointer-events-none absolute inset-0 ${gutter}`} />
            <span className={`absolute bottom-[3.5%] font-serif text-[1.2cqw] text-[#5b4128] ${side === 'left' ? 'left-[6%]' : 'right-[6%]'}`}>
                {number}
            </span>
        </div>
    )
}

function ChapterPage({ chapter, side, number }: { chapter: AlbumChapter; side: 'left' | 'right'; number: number })
{
    const photos = side === 'left' ? chapter.left : chapter.right

    return (
        <Page side={side} number={number}>
            {side === 'left' && (
                <div className="absolute top-[7%] right-[6%] left-[7%]">
                    <h3 className="font-display text-[3.6cqw] leading-tight font-semibold text-[#3a2416]">{chapter.title}</h3>
                    <p className="mt-[1.5%] font-serif text-[1.65cqw] text-[#4a3220] italic">
                        {chapter.subtitle}
                        {chapter.cite && <span className="mt-[0.4cqw] block text-[1.25cqw] not-italic text-[#7a5a3a]">{chapter.cite}</span>}
                    </p>
                    {chapter.note && <p className="mt-[2%] max-w-[95%] font-serif text-[1.45cqw] leading-snug text-[#4a3220]">{chapter.note}</p>}
                </div>
            )}
            {photos.map((photo) => (
                <Photo key={photo.src} photo={photo} />
            ))}
        </Page>
    )
}

function Photo({ photo }: { photo: AlbumPhoto })
{
    return (
        <figure
            className="album-photo m-0"
            style={{ left: `${photo.x}%`, top: `${photo.y}%`, width: `${photo.w}%`, transform: `rotate(${photo.rotate ?? 0}deg)` }}
        >
            <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                draggable={false}
                className="block w-full object-cover"
                style={{ aspectRatio: photo.ratio }}
            />
        </figure>
    )
}
