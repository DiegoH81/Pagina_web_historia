import { ArrowLeft, ArrowRight, BookOpen, RotateCcw } from 'lucide-react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { JOURNEY, MAP_IMAGE, PLACES, type Camera, type LegacyPlace } from '../../data/legacy'
import { MapFrame } from '../ui/MapFrame'
import { ReportText } from '../ui/ReportText'
import { ArequipaAlbum } from './ArequipaAlbum'

const MAP_W = 2048
const MAP_H = 1394
const CAMERA_SECONDS = 1.9
const CAMERA_EASE = [0.65, 0, 0.35, 1] as const
const LINE_DELAY = 0.5
const LINE_SECONDS = 2.3
const LINE_END = LINE_DELAY + LINE_SECONDS
const ALBUM_PAUSE = 1.3

const byId = (id: string) => PLACES.find((place) => place.id === id)!

function routePath(from: LegacyPlace, to: LegacyPlace)
{
    const x1 = (from.x / 100) * MAP_W
    const y1 = (from.y / 100) * MAP_H
    const x2 = (to.x / 100) * MAP_W
    const y2 = (to.y / 100) * MAP_H
    const dx = x2 - x1
    const dy = y2 - y1
    const bend = Math.abs(dx) > 400 ? 0.25 : 0.2
    const cx = (x1 + x2) / 2 + dy * bend
    const cy = (y1 + y2) / 2 - Math.abs(dx) * bend
    return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`
}

function cameraOffset(camera: Camera, width: number, height: number)
{
    const x = width / 2 - (camera.x / 100) * width * camera.zoom
    const y = height / 2 - (camera.y / 100) * height * camera.zoom
    return {
        x: Math.min(0, Math.max(width - width * camera.zoom, x)),
        y: Math.min(0, Math.max(height - height * camera.zoom, y)),
    }
}

export function LegacyJourney()
{
    const frameRef = useRef<HTMLDivElement>(null)
    const reduceMotion = useReducedMotion()
    const [size, setSize] = useState({ width: 0, height: 0 })
    const [stepIndex, setStepIndex] = useState(0)
    const [arrived, setArrived] = useState(true)
    const [albumOpen, setAlbumOpen] = useState(false)
    const [albumShown, setAlbumShown] = useState(false)

    const zoom = useMotionValue(1)
    const panX = useMotionValue(0)
    const panY = useMotionValue(0)

    const step = JOURNEY[stepIndex]
    const place = step.placeId ? byId(step.placeId) : null
    const isLast = stepIndex === JOURNEY.length - 1
    const isNarrow = size.width > 0 && size.width < 760

    useLayoutEffect(() =>
    {
        const frame = frameRef.current
        if (!frame)
            return
        const observer = new ResizeObserver(([entry]) =>
            setSize({ width: entry.contentRect.width, height: entry.contentRect.height }))
        observer.observe(frame)
        return () => observer.disconnect()
    }, [])

    useEffect(() =>
    {
        if (!size.width)
            return

        const camera = step.camera
        const offset = cameraOffset(camera, size.width, size.height)
        const options = { duration: reduceMotion ? 0 : CAMERA_SECONDS, ease: CAMERA_EASE }
        const controls = [
            animate(zoom, camera.zoom, options),
            animate(panX, offset.x, options),
            animate(panY, offset.y, options),
        ]
        const arrival = reduceMotion ? 0 : step.route ? LINE_END + 0.3 : CAMERA_SECONDS
        const timers = [window.setTimeout(() => setArrived(true), arrival * 1000)]
        if (step.opensAlbum && !albumShown)
            timers.push(window.setTimeout(() =>
            {
                setAlbumOpen(true)
                setAlbumShown(true)
            }, (arrival + ALBUM_PAUSE) * 1000))

        return () =>
        {
            controls.forEach((control) => control.stop())
            timers.forEach((timer) => window.clearTimeout(timer))
        }
    }, [step, size, reduceMotion, zoom, panX, panY, albumShown])

    const goTo = (index: number) =>
    {
        if (index < 0 || index >= JOURNEY.length)
            return
        setArrived(false)
        setAlbumShown(false)
        setStepIndex(index)
    }

    const origin = step.route ? byId(step.route[0]) : null
    const pairIsClose = !!(origin && place && size.width
        && Math.hypot(
            ((place.x - origin.x) / 100) * size.width * step.camera.zoom,
            ((place.y - origin.y) / 100) * size.height * step.camera.zoom,
        ) < 160)
    const sideAwayFromPopup = step.popupSide === 'right' ? 'left' : 'right'

    const visited = JOURNEY.slice(0, stepIndex + 1)
        .map((item) => item.placeId)
        .filter((id): id is string => id !== null)
    const routes = JOURNEY.slice(0, stepIndex + 1).filter((item) => item.route)

    const popup = place && arrived && !step.opensAlbum && (
        <motion.div
            key={place.id}
            initial={{ opacity: 0, scaleY: 0.4 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.6 }}
            transition={{ duration: 0.45, ease: CAMERA_EASE }}
            className="parchment-scroll origin-top"
        >
            <img
                src={place.image}
                alt={place.imageAlt}
                className="mb-4 aspect-[21/9] w-full rounded-sm object-cover shadow-[0_4px_12px_rgba(60,35,15,0.45)] ring-4 ring-[#fbf3df] [filter:sepia(0.25)_saturate(0.9)]"
            />
            <h3 className="font-display text-[clamp(1.6rem,2vw,2.1rem)] leading-tight text-[#3a2416]">{place.name}</h3>
            <div className="legacy-scroll mt-3 max-h-[var(--scroll-max,60vh)] overflow-y-auto overscroll-contain pr-2">
                <ReportText blocks={place.blocks} className="font-serif text-[clamp(1.1rem,1.2vw,1.25rem)]" />
            </div>
        </motion.div>
    )

    return (
        <div>
            <MapFrame className="mx-auto w-[min(100%,calc((100vh-11rem)*2048/1394))]">
            <div
                ref={frameRef}
                className="relative w-full overflow-hidden bg-[#1d2b3a]"
                style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}
            >
                <motion.div
                    className="absolute inset-0 origin-top-left"
                    style={{ x: panX, y: panY, scale: zoom }}
                >
                    <img
                        src={MAP_IMAGE}
                        alt="Typus Orbis Terrarum, mapa del mundo de Abraham Ortelius (1570)"
                        draggable={false}
                        className="absolute inset-0 size-full select-none"
                    />
                    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
                        {routes.map((item) =>
                        {
                            const [fromId, toId] = item.route!
                            const isCurrent = item.id === step.id
                            return (
                                <Route
                                    key={item.id}
                                    d={routePath(byId(fromId), byId(toId))}
                                    current={isCurrent}
                                    zoom={zoom}
                                    width={size.width}
                                    instant={!!reduceMotion || !isCurrent}
                                />
                            )
                        })}
                    </svg>
                </motion.div>

                <div className="map-wear pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="map-wear-light pointer-events-none absolute inset-0" aria-hidden="true" />

                {visited.map((id) => (
                    <Pin
                        key={id}
                        place={byId(id)}
                        active={id === step.placeId}
                        delay={reduceMotion ? 0 : id !== step.placeId ? 0 : step.route ? LINE_END : CAMERA_SECONDS * 0.7}
                        showLabel={id === step.placeId || (id === step.route?.[0] && !pairIsClose) || stepIndex === 1}
                        labelSide={
                            id === step.placeId && pairIsClose
                                ? 'below'
                                : !step.popupAt && (id === step.placeId || id === step.route?.[0]) ? sideAwayFromPopup : byId(id).labelSide
                        }
                        zoom={zoom}
                        panX={panX}
                        panY={panY}
                        size={size}
                    />
                ))}

                {!isNarrow && place && (
                    <PopupAnchor place={place} camera={step.camera} side={step.popupSide} at={step.popupAt} size={size}>
                        <AnimatePresence mode="wait">{popup}</AnimatePresence>
                    </PopupAnchor>
                )}

                <div className="absolute inset-x-0 bottom-0 z-30 flex flex-wrap items-center justify-center gap-4 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-4 pt-10 pb-4">
                    {stepIndex === 0 ? (
                        <button type="button" onClick={() => goTo(1)} className="journey-button journey-primary px-9 py-3.5 text-xl">
                            Comenzar el recorrido
                        </button>
                    ) : (
                        <>
                            <button type="button" onClick={() => goTo(stepIndex - 1)} aria-label="Paso anterior" className="journey-button size-16">
                                <ArrowLeft size={30} aria-hidden="true" />
                            </button>
                            {isLast ? (
                                albumShown && (
                                    <>
                                        <button type="button" onClick={() => setAlbumOpen(true)} className="journey-button journey-primary gap-2.5 px-7 py-3.5 text-xl">
                                            <BookOpen size={22} aria-hidden="true" />
                                            Abrir el libro
                                        </button>
                                        <button type="button" onClick={() => goTo(0)} className="journey-button gap-2 px-6 py-3.5 text-lg">
                                            <RotateCcw size={19} aria-hidden="true" />
                                            Reiniciar
                                        </button>
                                    </>
                                )
                            ) : (
                                <button type="button" onClick={() => goTo(stepIndex + 1)} aria-label="Siguiente paso" className="journey-button journey-primary size-16">
                                    <ArrowRight size={30} aria-hidden="true" />
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>
            </MapFrame>

            {isNarrow && (
                <div className="mx-auto mt-8 max-w-xl px-2">
                    <AnimatePresence mode="wait">{popup}</AnimatePresence>
                </div>
            )}

            <AnimatePresence>
                {albumOpen && <ArequipaAlbum onClose={() => setAlbumOpen(false)} />}
            </AnimatePresence>
        </div>
    )
}

interface RouteProps
{
    d: string
    current: boolean
    zoom: MotionValue<number>
    width: number
    instant: boolean
}

function Route({ d, current, zoom, width, instant }: RouteProps)
{
    const unit = useTransform(zoom, (value) => (width ? MAP_W / width : 1) / value)
    const glowWidth = useTransform(unit, (value) => value * 9)
    const lineWidth = useTransform(unit, (value) => value * (current ? 3.5 : 2.5))
    const dash = useTransform(unit, (value) => `${value * 10} ${value * 7}`)

    const draw = {
        initial: { pathLength: instant ? 1 : 0 },
        animate: { pathLength: 1 },
        transition: { duration: instant ? 0 : LINE_SECONDS, delay: instant ? 0 : LINE_DELAY, ease: [0.45, 0, 0.2, 1] as const },
    }

    return (
        <g>
            {current && (
                <motion.path d={d} fill="none" stroke="rgba(230,70,40,0.45)" strokeLinecap="round" style={{ strokeWidth: glowWidth, filter: 'blur(3px)' }} {...draw} />
            )}
            <motion.path
                d={d}
                fill="none"
                stroke={current ? '#f0603c' : '#f3e4c8'}
                strokeOpacity={current ? 1 : 0.7}
                strokeLinecap="round"
                style={current ? { strokeWidth: lineWidth } : { strokeWidth: lineWidth, strokeDasharray: dash }}
                {...draw}
            />
        </g>
    )
}

interface PinProps
{
    place: LegacyPlace
    active: boolean
    delay: number
    showLabel: boolean
    labelSide: 'left' | 'right' | 'below'
    zoom: MotionValue<number>
    panX: MotionValue<number>
    panY: MotionValue<number>
    size: { width: number; height: number }
}

function Pin({ place, active, delay, showLabel, labelSide, zoom, panX, panY, size }: PinProps)
{
    const left = useTransform(() => panX.get() + (place.x / 100) * size.width * zoom.get())
    const top = useTransform(() => panY.get() + (place.y / 100) * size.height * zoom.get())

    return (
        <motion.div
            className="pointer-events-none absolute z-10"
            style={{ left, top }}
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16, delay }}
        >
            <span className="absolute -translate-x-1/2 -translate-y-1/2">
                {active && <span className="absolute inset-0 animate-ping rounded-full bg-[#f0603c]/70" />}
                <span className={`relative block size-4 rounded-full border-2 border-[#fbefdc] shadow-[0_2px_6px_rgba(0,0,0,0.7)] ${active ? 'bg-[#d8392b]' : 'bg-[#8e1b2a]'}`} />
            </span>
            {showLabel && (
            <span
                className={`absolute rounded-md border px-2.5 py-0.5 font-display text-[clamp(0.85rem,1.05vw,1.1rem)] whitespace-nowrap shadow-[0_4px_12px_rgba(0,0,0,0.5)] ${
                    labelSide === 'below' ? 'top-4 -translate-x-1/2' : labelSide === 'right' ? 'top-0 left-4 -translate-y-1/2' : 'top-0 right-4 -translate-y-1/2'
                } ${active ? 'border-[#e2b877] bg-[#f3e4c8] text-[#3a2416]' : 'border-[#5b8ac0]/50 bg-[#16304f]/90 text-cream'}`}
            >
                {place.name}
            </span>
            )}
        </motion.div>
    )
}

interface PopupAnchorProps
{
    place: LegacyPlace
    camera: Camera
    side: 'left' | 'right'
    at?: { x: number; y: number }
    size: { width: number; height: number }
    children: ReactNode
}

function PopupAnchor({ place, camera, side, at, size, children }: PopupAnchorProps)
{
    const offset = cameraOffset(camera, size.width, size.height)
    const pinX = offset.x + (place.x / 100) * size.width * camera.zoom
    const pinY = offset.y + (place.y / 100) * size.height * camera.zoom

    const width = Math.min(460, size.width * 0.4)
    const gap = 60
    const left = at
        ? (at.x / 100) * size.width
        : side === 'right'
            ? Math.min(size.width - width - 24, pinX + gap)
            : Math.max(24, pinX - gap - width)
    const top = at ? (at.y / 100) * size.height : Math.max(24, Math.min(pinY - 220, size.height * 0.16))
    const maxHeight = size.height - top - 110

    return (
        <div className="absolute z-20" style={{ left, top, width, '--scroll-max': `${Math.max(120, maxHeight - 110 - (width * 9) / 21)}px` } as CSSProperties}>
            {children}
        </div>
    )
}
