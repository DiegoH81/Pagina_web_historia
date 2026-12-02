import type { EditorialItem } from '../../types'

interface EditorialTextProps
{
    items: EditorialItem[]
    className?: string
}

export function EditorialText({ items, className = '' }: EditorialTextProps)
{
    const noteNumbers = items.map((item, index) =>
        item.quote ? items.slice(0, index + 1).filter((entry) => entry.quote).length : null)

    return (
        <div className={`flow-root ${className}`}>
            <div className="space-y-6 text-[clamp(1.08rem,1.2vw,1.22rem)] leading-[1.8] text-ink/85 lg:mr-[21rem] xl:mr-[23rem]">
                {items.map((item, index) =>
                {
                    const number = noteNumbers[index]
                    const hasAside = Boolean(item.quote || item.figure)

                    return (
                        <div key={index} className="flex flex-col gap-6 lg:block">
                            {hasAside && (
                                <aside className="order-last space-y-6 lg:float-right lg:clear-right lg:-mr-[21rem] lg:mb-8 lg:w-[17rem] lg:pt-1 xl:-mr-[23rem] xl:w-[18rem]">
                                    {item.quote && (
                                        <figure className="border-t-2 border-accent pt-4">
                                            <span className="font-sans text-xs font-bold text-accent">{number}</span>
                                            <blockquote className="mt-1 font-display text-[1.02rem] leading-snug text-ink italic">
                                                “{item.quote.text}”
                                            </blockquote>
                                            <figcaption className="mt-3 text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">
                                                {item.quote.cite}
                                            </figcaption>
                                        </figure>
                                    )}

                                    {item.figure && (
                                        <figure>
                                            <img
                                                src={item.figure.src}
                                                alt={item.figure.alt}
                                                loading="lazy"
                                                className={`w-full ${item.figure.plain ? '' : 'rounded-sm shadow-[0_18px_30px_-16px_rgba(42,31,26,0.6)]'}`}
                                            />
                                            <figcaption className="mt-3 text-[0.82rem] leading-snug text-ink/60">
                                                {item.figure.caption}
                                                {item.figure.credit && <span className="block text-ink/45">{item.figure.credit}</span>}
                                            </figcaption>
                                        </figure>
                                    )}
                                </aside>
                            )}

                            <p
                                className={index === 0
                                    ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[3.6em] first-letter:leading-[0.8] first-letter:text-accent'
                                    : undefined}
                            >
                                {item.text}
                                {number && (
                                    <sup className="ml-1 font-sans text-[0.68em] font-bold text-accent">{number}</sup>
                                )}
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
