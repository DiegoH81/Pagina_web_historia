import { Church, Landmark, Users, type LucideIcon } from 'lucide-react'
import type { Quote } from '../types'

export interface ComparedWork
{
    title: string
    author: string
    date: string
    image: string
    imageAlt: string
    focus?: string
}

export interface Consequence
{
    id: string
    tab: string
    title: string
    icon: LucideIcon
    summary: string
    quote?: Quote
    nuance?: string
    before: ComparedWork
    after: ComparedWork
}

const BASE = '/images/consequences'

export const CONSEQUENCES: Consequence[] = [
    {
        id: 'religion',
        tab: 'Religión',
        title: 'La revisión de los textos cristianos',
        icon: Church,
        summary:
            'Durante siglos, las lecturas de la Vulgata latina se aceptaron como autoridad. Erasmo, mediante el estudio de las lenguas clásicas, revisó la traducción del Nuevo Testamento. King (2017, p. 301) señala:',
        quote: {
            text: 'It was a controversial text, inspired by Valla’s scriptural criticism, that revised many of the readings that had been accepted as authoritative in the Latin Vulgate.',
            cite: 'King (2017, p. 301)',
        },
        nuance:
            'Así, el prestigio de un texto ya no garantizaba que fuera correcto, el estudio de las fuentes antiguas permitió revisar interpretaciones aceptadas durante siglos.',
        before: {
            title: 'Manuscrito medieval iluminado',
            author: 'Copia manuscrita',
            date: 'siglos XIII–XIV',
            image: `${BASE}/knowledge_before.webp`,
            imageAlt: 'Página de un manuscrito medieval iluminado',
            focus: 'center 40%',
        },
        after: {
            title: 'Erasmo escribiendo',
            author: 'Hans Holbein el Joven',
            date: '1523',
            image: `${BASE}/religion_after.webp`,
            imageAlt: 'Retrato de Erasmo de Rotterdam escribiendo, de Hans Holbein el Joven',
            focus: 'center 35%',
        },
    },
    {
        id: 'vida-civil',
        tab: 'Vida civil',
        title: 'La vida civil y la autoridad eclesiástica',
        icon: Landmark,
        summary:
            'Antes, el ejercicio del poder y la organización de la sociedad se pensaban desde lo establecido por la autoridad eclesiástica. Con esta nueva forma de relacionarse con el conocimiento, el hombre pudo reflexionar sobre ellos más allá de esa autoridad, sin que ello implicara abandonar la fe.',
        before: {
            title: 'Bóveda de la Capilla Sixtina',
            author: 'Miguel Ángel, por encargo de Julio II',
            date: '1508–1512',
            image: `${BASE}/religion_before.webp`,
            imageAlt: 'Bóveda de la Capilla Sixtina, pintada por Miguel Ángel',
            focus: 'center 30%',
        },
        after: {
            title: 'El príncipe',
            author: 'Nicolás Maquiavelo',
            date: 'Edición de 1532',
            image: `${BASE}/politics_after.webp`,
            imageAlt: 'Portada de una edición de 1532 de El príncipe',
            focus: 'center 30%',
        },
    },
    {
        id: 'sociedad',
        tab: 'Sociedad',
        title: 'Economía y desigualdad',
        icon: Users,
        summary:
            'El crecimiento de la población y del comercio transformó las relaciones laborales. Sin embargo, el desarrollo económico no garantizó mejores condiciones de vida. Franceschi (2004, p. 143) señala:',
        quote: {
            text: 'In the cities, too, the other face of economic expansion seems to have been the fall in real wages, the greater concentration of wealth, and the deepening of the gulf between social classes.',
            cite: 'Franceschi (2004, p. 143)',
        },
        nuance:
            'Así, mientras algunos sectores aumentaron su riqueza, los salarios no alcanzaban para cubrir las necesidades de los trabajadores: el desarrollo económico también trajo mayores desigualdades sociales.',
        before: {
            title: 'Rey y corte medieval',
            author: 'Miniatura de un manuscrito',
            date: 'Edad Media',
            image: `${BASE}/politics_before.webp`,
            imageAlt: 'Miniatura medieval de un rey con su corte',
        },
        after: {
            title: 'Cosme de Médici',
            author: 'Representación del banquero florentino',
            date: 'Siglo XV',
            image: '/images/events/03-cosme-medici-representacion.webp',
            imageAlt: 'Representación de Cosme de Médici',
        },
    },
]
