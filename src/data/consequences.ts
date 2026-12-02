import { Church, FlaskConical, Landmark, Users, type LucideIcon } from 'lucide-react'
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
    nuance: string
    before: ComparedWork
    after: ComparedWork
}

const BASE = '/images/consequences'

export const CONSEQUENCES: Consequence[] = [
    {
        id: 'conocimiento',
        tab: 'Conocimiento',
        title: 'Las autoridades intelectuales',
        icon: FlaskConical,
        summary:
            'La revisión de los conocimientos permitió reconocer que el prestigio de una autoridad no garantizaba la exactitud de sus afirmaciones. Las investigaciones de Vesalio, publicadas en 1543, permitieron identificar errores en los conocimientos de Galeno, y la observación permitió corregirlos (King, 2017, p. 382).',
        nuance:
            'Las autoridades antiguas no desaparecieron: comprenderlas era necesario para poder compararlas con la observación y la experiencia.',
        before: {
            title: 'Ilustración anatómica medieval',
            author: 'Manuscrito médico',
            date: 'siglos XIII–XV',
            image: `${BASE}/science_before.webp`,
            imageAlt: 'Ilustración anatómica de un manuscrito médico medieval',
        },
        after: {
            title: 'De humani corporis fabrica',
            author: 'Andreas Vesalio',
            date: '1543',
            image: `${BASE}/science_after.webp`,
            imageAlt: 'Láminas de esqueletos de la Fabrica de Vesalio',
        },
    },
    {
        id: 'religion',
        tab: 'Religión',
        title: 'La revisión de los textos cristianos',
        icon: Church,
        summary:
            'El trabajo de Erasmo demuestra cómo el estudio de las lenguas y la revisión de los textos cristianos permitieron examinar las prácticas religiosas (King, 2017, pp. 301-304).',
        nuance:
            'La revisión humanista de los textos no supuso abandonar la fe: el humanismo valoró las capacidades del hombre sin desvincularlo de Dios.',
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
            'La vida civil comenzó a adquirir un espacio de reflexión propio frente a la autoridad eclesiástica. Maquiavelo estudió la política a partir de las circunstancias y decisiones humanas:',
        quote: {
            text: 'Machiavelli, however, viewed the state as a self-sufficient entity, detached from the divine realm.',
            cite: 'King (2017, p. 259)',
        },
        nuance: 'Esta diferenciación no implicó necesariamente un enfrentamiento entre la fe y la vida civil.',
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
            'El crecimiento de la población, la producción y la mano de obra favoreció nuevas relaciones económicas. Los acuerdos laborales y comerciales adquirieron mayor importancia frente a las relaciones tradicionales de vasallaje y dependencia, aunque estas no desaparecieron de manera inmediata. Este crecimiento tampoco garantizó mejores condiciones de vida. Franceschi (2004, p. 142) señala:',
        quote: {
            text: 'Prices (especially of wheat) went up, while real wages stagnated or declined.',
            cite: 'Franceschi (2004, p. 142)',
        },
        nuance:
            'El desarrollo cultural y económico coexistió con dificultades laborales y desigualdades sociales. La transformación de Occidente no benefició de igual manera a toda la población.',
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
