import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'

const COURSE = 'Historia de la Cultura'
const COURSE_CODE = 'CCOMP8-1'
const TEACHER = 'María Cecilia Crescencia Bákula Budge'
const AUTHORS = [
    'Diego Sebastián Astorga Cárdenas',
    'Diego Alejandro Hidalgo Machaca',
    'Astrid Judith Huarcaya Lizarraga',
    'Jose Miguel Mateo Valdivia Castillo',
    'Maria de los Angeles Vasquez Pineda',
]

const PAPER_NOISE =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 0.42 0 0 0 0 0.27 0 0 0 0 0.1 0 0 0 0.2 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

/** Carátula del trabajo: aparece al abrir la página y se cierra para entrar al museo */
export function CoverModal()
{
    const [open, setOpen] = useState(true)
    const enterRef = useRef<HTMLButtonElement>(null)
    const tornId = `cover-torn-${useId().replace(/:/g, '')}`

    useEffect(() =>
    {
        if (!open)
            return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        enterRef.current?.focus()

        const onKey = (event: KeyboardEvent) =>
        {
            if (event.key === 'Escape')
                setOpen(false)
        }
        window.addEventListener('keydown', onKey)

        return () =>
        {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', onKey)
        }
    }, [open])

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    key="cover"
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#0d090c]/85 p-4 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    onClick={() => setOpen(false)}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cover-title"
                        className="relative my-auto w-full max-w-3xl text-ink drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)]"
                        initial={{ opacity: 0, y: 30, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.98 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <svg className="absolute size-0" aria-hidden="true">
                            <filter id={tornId}>
                                <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="11" />
                                <feDisplacementMap in="SourceGraphic" scale="16" />
                            </filter>
                        </svg>

                        {/* Hoja de papel envejecido: bordes irregulares, grano y bordes tostados */}
                        <div
                            className="absolute inset-0"
                            style={{
                                filter: `url(#${tornId})`,
                                backgroundColor: '#e6cc9c',
                                backgroundImage: `${PAPER_NOISE}, radial-gradient(ellipse at 30% 25%, rgba(150, 95, 40, 0.18) 0%, transparent 22%), radial-gradient(ellipse at 78% 82%, rgba(140, 85, 35, 0.16) 0%, transparent 26%), radial-gradient(ellipse at 45% 40%, #f5e4c2 0%, #e8cf9f 58%, #c99a5c 100%)`,
                                boxShadow: 'inset 0 0 55px rgba(110, 60, 18, 0.55), inset 0 0 12px rgba(80, 40, 10, 0.5)',
                            }}
                        />

                        <div className="relative px-8 py-12 text-center sm:px-16 sm:py-16">
                            <p className="text-sm font-semibold tracking-[0.3em] text-[#8e1b2a] uppercase">
                                {COURSE} · {COURSE_CODE}
                            </p>

                            <h1 id="cover-title" className="mt-6 font-display text-[clamp(3rem,8vw,5rem)] leading-none tracking-tight text-[#2a1a10]">
                                Renacimiento
                            </h1>
                            <p className="mx-auto mt-5 max-w-lg font-serif text-[clamp(1.15rem,2.4vw,1.45rem)] leading-snug text-[#4a3220] italic">
                                ¿En qué medida el Renacimiento fue una transformación importante en Europa y cuál fue
                                su influencia en la historia de Occidente?
                            </p>

                            <p className="mt-10 text-xs font-semibold tracking-[0.28em] text-[#7a5428] uppercase">Docente</p>
                            <p className="mt-1.5 font-display text-[1.35rem] text-[#2a1a10]">{TEACHER}</p>

                            <p className="mt-7 text-xs font-semibold tracking-[0.28em] text-[#7a5428] uppercase">Integrantes</p>
                            <ul className="mt-2 space-y-1 font-serif text-[1.3rem] text-[#3a2a1c]">
                                {AUTHORS.map((author) => (
                                    <li key={author}>{author}</li>
                                ))}
                            </ul>

                            <button
                                ref={enterRef}
                                type="button"
                                onClick={() => setOpen(false)}
                                className="mt-10 bg-accent px-10 py-4 text-base font-medium tracking-[0.18em] text-cream uppercase transition-colors hover:bg-accent/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                            >
                                Entrar al museo
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

