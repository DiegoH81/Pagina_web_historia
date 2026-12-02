import type { ReportBlock } from '../../types'
import { Blockquote, type QuoteTone } from './Blockquote'

interface ReportTextProps
{
    blocks: ReportBlock[]
    tone?: Exclude<QuoteTone, 'parchment'>
    className?: string
}

export function ReportText({ blocks, tone = 'light', className = '' }: ReportTextProps)
{
    const paragraph = tone === 'light' ? 'text-ink/80' : 'text-cream/85'
    const heading = tone === 'light' ? 'text-ink' : 'text-cream'

    return (
        <div className={`space-y-5 text-[clamp(1.05rem,1.15vw,1.2rem)] leading-relaxed ${className}`}>
            {blocks.map((block, index) =>
            {
                if (block.kind === 'quote')
                    return <Blockquote key={index} quote={block} tone={tone} className="my-7" />

                if (block.kind === 'h')
                    return (
                        <h3 key={index} className={`pt-4 font-display text-[1.5em] leading-tight ${heading}`}>
                            {block.text}
                        </h3>
                    )

                return (
                    <p key={index} className={paragraph}>
                        {block.text}
                    </p>
                )
            })}
        </div>
    )
}
