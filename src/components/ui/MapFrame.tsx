import type { ReactNode } from 'react'

interface MapFrameProps
{
    children: ReactNode
    className?: string
}

export function MapFrame({ children, className = '' }: MapFrameProps)
{
    return (
        <div className={`relative p-[clamp(12px,2.4vw,32px)] ${className}`}>
            <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
                <filter id="worn-paper-edge" x="-3%" y="-3%" width="106%" height="106%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="7" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
                </filter>
            </svg>

            <div className="worn-paper absolute inset-0" aria-hidden="true" />

            <div className="worn-paper-print relative">
                {children}
            </div>
        </div>
    )
}
