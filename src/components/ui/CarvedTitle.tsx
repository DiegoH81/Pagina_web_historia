import type { ReactNode } from 'react'

export type CarvedTone = 'lacquer' | 'bleached'

interface CarvedTitleProps
{
    tone: CarvedTone
    children: ReactNode
    className?: string
}

export function CarvedTitle({ tone, children, className = '' }: CarvedTitleProps)
{
    return (
        <h3 className={`carved-plaque carved-plaque--${tone} ${className}`}>
            <span className="carved-plaque__text">{children}</span>
        </h3>
    )
}
