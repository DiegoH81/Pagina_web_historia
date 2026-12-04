import type { Quote } from '../../types'

export type QuoteTone = 'light' | 'dark' | 'parchment'

interface BlockquoteProps
{
    quote: Quote
    tone?: QuoteTone
    className?: string
}

const TONES: Record<QuoteTone, { border: string; text: string; cite: string }> = {
    light: { border: 'border-accent', text: 'text-ink/90', cite: 'text-accent' },
    dark: { border: 'border-gold/70', text: 'text-cream/95', cite: 'text-gold' },
    parchment: { border: 'border-[#8e1b2a]/70', text: 'text-[#3b2314]', cite: 'text-[#8e1b2a]' },
}

export function Blockquote({ quote, tone = 'light', className = '' }: BlockquoteProps)
{
    const colors = TONES[tone]

    return (
        <figure className={`border-l-2 pl-5 ${colors.border} ${className}`}>
            <blockquote className={`font-display text-[1.12em] leading-snug italic ${colors.text}`}>
                "{quote.text}"
            </blockquote>
            <figcaption className={`mt-2 text-[0.8em] font-semibold tracking-[0.12em] uppercase ${colors.cite}`}>
                {quote.cite}
            </figcaption>
        </figure>
    )
}
