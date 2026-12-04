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
            'En el ámbito religioso, un ejemplo fue Erasmo, quien a partir del estudio de las lenguas clásicas y los textos cristianos pudo examinar distintas prácticas religiosas (King, 2017, pp. 301-304).',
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
            'Por otro lado, las cuestiones de la vida civil comenzaron a estudiarse de forma más independiente de la autoridad eclesiástica, sin que ello implicara necesariamente un conflicto con la fe.',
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
            'En el ámbito social, el crecimiento de la población, la producción y la mano de obra dio mayor importancia a los acuerdos laborales y comerciales frente a las relaciones de vasallaje y dependencia. Sin embargo, estas no desaparecieron inmediatamente y el crecimiento económico tampoco garantizó mejores condiciones de vida. Franceschi (2004, p. 142) señala:',
        quote: {
            text: 'Prices (especially of wheat) went up, while real wages stagnated or declined.',
            cite: 'Franceschi (2004, p. 142)',
        },
        nuance:
            'Por lo tanto, a pesar del desarrollo económico y cultural de la época, aún existían dificultades laborales y desigualdades sociales, por lo que no toda la población se vio beneficiada de la misma manera.',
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
