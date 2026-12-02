import { BookOpen, Castle, Church, Coins, Compass, Landmark, ScrollText, Swords, type LucideIcon } from 'lucide-react'
import type { Quote } from '../types'

export type CauseType = 'interna' | 'externa'

export interface CauseText
{
    id: string
    title: string
    icon: LucideIcon
    description: string
    quote?: Quote
    conclusion?: string
}

export interface Cause extends CauseText
{
    type: CauseType
    image: string
    imageAlt: string
    position: {
        left: number
        top: number
        width: number
        rotate: number
    }
    cardSide: 'left' | 'right'
    cardAlign?: 'top' | 'bottom'
}

export const CAUSES: Cause[] = [
    {
        id: 'antiguedad',
        title: 'La cercanía con la cultura clásica',
        type: 'interna',
        description:
            'La presencia de construcciones, esculturas y escritos romanos facilitó el acercamiento a la Antigüedad. Sin embargo, su existencia no explica por sí sola el surgimiento del Renacimiento. King (2017, p. 73) señala:',
        quote: {
            text: 'Renaissance thinkers were grounded in ancient civilization yet built a novel and unprecedented civilization.',
            cite: 'King (2017, p. 73)',
        },
        conclusion:
            'Su importancia estuvo en estudiar los principios de aquellas obras y aplicarlos a las necesidades del presente.',
        icon: BookOpen,
        image: '/images/causes/hombre_vitruvio.webp',
        imageAlt: 'Hombre de Vitruvio, de Leonardo da Vinci',
        position: { left: 10, top: 4, width: 25, rotate: -6 },
        cardSide: 'right',
    },
    {
        id: 'iglesia',
        title: 'La participación de la Iglesia',
        type: 'interna',
        description:
            'Durante el Cinquecento, el interés del papado por recuperar la importancia de Roma proporcionó nuevas posibilidades al desarrollo artístico. Najemy (2004, p. 15) señala:',
        quote: {
            text: 'Roman humanism supported the Renaissance papacy’s appropriation of ancient imperial grandeur.',
            cite: 'Najemy (2004, p. 15)',
        },
        conclusion:
            'Los proyectos del papado, como la Capilla Sixtina y la nueva basílica de San Pedro, permitieron incorporar los conocimientos clásicos a obras cristianas y expresar la autoridad de la Iglesia.',
        icon: Church,
        image: '/images/events/07-boveda-capilla-sixtina.webp',
        imageAlt: 'Lámina de la bóveda de la Capilla Sixtina',
        position: { left: 63, top: 7, width: 22, rotate: 6 },
        cardSide: 'left',
    },
    {
        id: 'economia',
        title: 'El desarrollo económico, la burguesía y el mecenazgo',
        type: 'interna',
        description:
            'El crecimiento del comercio y la banca permitió que la burguesía adquiriera poder económico y una mayor participación política. Respecto a los Médici, King (2017, p. 237) señala:',
        quote: {
            text: 'Of modest origin, they became wealthy bankers and powerful politicians. In time, they came to dominate the political as well as the cultural life of their city.',
            cite: 'King (2017, p. 237)',
        },
        conclusion:
            'La riqueza de los Médici les permitió adquirir influencia política en Florencia y financiar la actividad cultural mediante el mecenazgo.',
        icon: Coins,
        image: '/images/causes/escudo_medici.webp',
        imageAlt: 'Escudo de armas de la familia Médici',
        position: { left: 22, top: 50, width: 16, rotate: -3 },
        cardSide: 'right',
        cardAlign: 'bottom',
    },
    {
        id: 'autonomia',
        title: 'La autonomía política y el interés por el conocimiento',
        type: 'interna',
        description:
            'La organización de Italia en distintos Estados favoreció el desarrollo de instituciones e intereses propios. En Florencia, el estudio de la cultura romana adquirió especial importancia para comprender cuestiones relacionadas con la libertad y el gobierno. Quillen (2004, p. 43) señala:',
        quote: {
            text: 'Thus beginning with Salutati, humanistic activity and Florentine civic life were uniquely intertwined.',
            cite: 'Quillen (2004, p. 43)',
        },
        conclusion:
            'El caso de Salutati demuestra que el estudio de la historia clásica también permitía analizar problemas políticos del presente.',
        icon: Castle,
        image: '/images/causes/mapa_florencia.webp',
        imageAlt: 'Plano antiguo de Florencia',
        position: { left: 48, top: 47, width: 36, rotate: 4 },
        cardSide: 'left',
        cardAlign: 'bottom',
    },
]

export const EXTERNAL_CAUSES: Cause[] = [
    {
        id: 'cruzadas',
        type: 'externa',
        image: '/images/causes/escudo_cruzadas.webp',
        imageAlt: 'Escudo de cruzado con cruz negra y dorada',
        position: { left: 9, top: 3, width: 13, rotate: -7 },
        cardSide: 'right',
        title: 'Las Cruzadas y la transmisión de conocimientos árabes',
        icon: Swords,
        description:
            'El contacto con Oriente favoreció el intercambio de productos y conocimientos. El mundo árabe contribuyó a conservar y transmitir los escritos griegos. King (2017, p. 78) señala:',
        quote: {
            text: 'In these other two medieval civilizations, those of Islam and Byzantium, Greek studies proceeded briskly throughout the medieval era.',
            cite: 'King (2017, p. 78)',
        },
        conclusion:
            'La transmisión de estos conocimientos, favorecida por las Cruzadas y el intercambio comercial, proporcionó una base intelectual para los humanistas.',
    },
    {
        id: 'bizancio',
        type: 'externa',
        image: '/images/causes/emblema_constantinopla.webp',
        imageAlt: 'Sello del Patriarcado Ecuménico de Constantinopla',
        position: { left: 68, top: 4, width: 20, rotate: 6 },
        cardSide: 'left',
        title: 'El contacto con Bizancio y la caída de Constantinopla',
        icon: Landmark,
        description:
            'El interés por estudiar el griego llevó a los humanistas italianos a establecer relaciones con Bizancio. Quillen (2004, p. 49) señala:',
        quote: {
            text: 'The ties to Constantinople entailed regular intellectual contact long before the fall of the Byzantine capital to the Ottomans in 1453 drove many Greek scholars to Italy.',
            cite: 'Quillen (2004, p. 49)',
        },
        conclusion:
            'Manuel Crisoloras favoreció la enseñanza del griego en Florencia desde 1397. La caída de Constantinopla en 1453 intensificó la llegada de estudiosos bizantinos y la difusión de textos clásicos.',
    },
    {
        id: 'papel',
        type: 'externa',
        image: '/images/causes/pergamino_imprenta.webp',
        imageAlt: 'Rollo de papel antiguo',
        position: { left: 30, top: 47, width: 16, rotate: -5 },
        cardSide: 'right',
        cardAlign: 'bottom',
        title: 'El papel y la imprenta',
        icon: ScrollText,
        description: 'La recuperación del conocimiento necesitaba medios para su difusión. Wells (1922, p. 234) señala:',
        quote: {
            text: 'It is scarcely too much to say that paper made the intellectual revival of Europe possible.',
            cite: 'Wells (1922, p. 234)',
        },
        conclusion:
            'El papel proporcionó el soporte necesario para que la imprenta facilitara la reproducción y circulación de libros.',
    },
    {
        id: 'viajes',
        type: 'externa',
        image: '/images/causes/carta_nautica.webp',
        imageAlt: 'Carta náutica del Mediterráneo',
        position: { left: 54, top: 49, width: 30, rotate: 3 },
        cardSide: 'left',
        cardAlign: 'bottom',
        title: 'Los viajes y la ampliación del conocimiento geográfico',
        icon: Compass,
        description:
            'Los contactos comerciales con Asia, los viajes marítimos y la llegada europea a América ampliaron el conocimiento geográfico de los europeos (Wells, 1922, pp. 238-240). Estos acontecimientos permitieron reconocer las limitaciones de los conocimientos anteriores y contribuyeron a transformar la manera de comprender el mundo durante el Renacimiento.',
    },
]
