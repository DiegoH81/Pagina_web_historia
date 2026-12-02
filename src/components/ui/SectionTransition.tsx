import { motion } from 'motion/react'

interface SectionTransitionProps
{
    numeral: string
    title: string
    tone?: 'light' | 'dark'
    emphasis?: boolean
    className?: string
}

const EASE = [0.22, 1, 0.36, 1] as const


export function SectionTransition({ numeral, title, tone = 'dark', emphasis = false, className = '' }: SectionTransitionProps)
{
    const light = tone === 'light'
    const line = emphasis ? 'bg-[#D9AD62]/80' : light ? 'bg-[#b59f84]' : 'bg-[#8a6f52]'
    const accent = emphasis ? 'text-[#D9AD62]' : light ? 'text-[#a3283a]' : 'text-gold'

    return (
        <div className={`w-full ${className}`}>
            <div className="flex items-center gap-5" aria-hidden="true">
                <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 1.1, ease: EASE }}
                    className={`h-px flex-1 origin-right ${line}`}
                />
                <span className={`font-display leading-none ${emphasis ? 'text-[clamp(1.6rem,2vw,2rem)] font-semibold' : 'text-[clamp(1.35rem,1.7vw,1.75rem)]'} ${accent}`}>{numeral}</span>
                <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 1.1, ease: EASE }}
                    className={`h-px flex-1 origin-left ${line}`}
                />
            </div>
            <p className={`mt-4 text-center uppercase ${emphasis ? 'text-[1rem] font-semibold tracking-[0.16em]' : 'text-[clamp(0.85rem,0.95vw,0.98rem)] font-medium tracking-[0.24em]'} ${accent}`}>
                <span className="sr-only">Capítulo {numeral}: </span>
                {title}
            </p>
        </div>
    )
}
