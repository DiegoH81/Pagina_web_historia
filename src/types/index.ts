export interface SectionInfo
{
    id: string
    number: string
    title: string
    short: string
}

export interface Quote
{
    text: string
    cite: string
}

export interface Figure
{
    src: string
    alt: string
    caption: string
    credit?: string
    plain?: boolean
}

export interface EditorialItem
{
    text: string
    quote?: Quote
    figure?: Figure
}

export interface IntroChapter
{
    eyebrow: string
    title: string
    blocks: ReportBlock[]
    figure: Figure
}

export type ReportBlock =
    | { kind: 'p'; text: string }
    | { kind: 'h'; text: string }
    | { kind: 'quote'; text: string; cite: string }