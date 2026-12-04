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
        title: 'La cercanía histórica y geográfica con la cultura clásica',
        type: 'interna',
        description:
            'Uno de los factores que favoreció el surgimiento del Renacimiento en Italia fue la conservación de obras arquitectónicas, esculturas y textos de la cultura romana. Como señala King (2017, p. 74):',
        quote: {
            text: 'Renaissance thinkers were grounded in ancient civilization yet built a novel and unprecedented civilization',
            cite: 'King (2017, p. 74)',
        },
        conclusion:
            'Por ello, no bastaba con conservar estas obras, también era necesario comprenderlas y aplicar sus conocimientos a las necesidades de la época.',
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
            'Durante el Cinquecento, uno de los intereses del papado fue recuperar la grandeza que había tenido Roma. Najemy (2004, p. 15) señala:',
        quote: {
            text: "Roman humanism supported the Renaissance papacy's appropriation of ancient imperial grandeur.",
            cite: 'Najemy (2004, p. 15)',
        },
        conclusion:
            'Por ello, obras como la Capilla Sixtina y la nueva basílica de San Pedro fueron importantes tanto por la aplicación de conocimientos clásicos como por la autoridad que buscaba representar la Iglesia a través de ellas.',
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
            'El desarrollo del comercio y la banca permitió que la burguesía adquiriera poder económico y político. Respecto a los Médici, King (2017, p. 238) señala:',
        quote: {
            text: 'In time, they came to dominate the political as well as the cultural life of their city',
            cite: 'King (2017, p. 238)',
        },
        conclusion:
            'Pasaron de tener orígenes modestos a convertirse en banqueros y políticos poderosos, llegando a dominar la vida política y cultural de Florencia. Su caso permite comprender cómo la riqueza económica no solo fue un medio para adquirir poder político, sino también para impulsar el desarrollo artístico e intelectual mediante el mecenazgo.',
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
            'Debido a la organización de Italia en distintos Estados, cada uno poseía instituciones e intereses propios. En Florencia, por ejemplo, existió un interés por el estudio de la cultura romana y su relación con la libertad y el gobierno. Quillen (2004, p. 43) señala:',
        quote: {
            text: 'Thus beginning with Salutati, humanistic activity and Florentine civic life were uniquely intertwined.',
            cite: 'Quillen (2004, p. 43)',
        },
        conclusion:
            'El caso de Salutati permite comprender que el estudio de la historia romana también respondía a cuestiones políticas de la época.',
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
            'El contacto con Oriente no solo permitió el intercambio de productos, sino también de conocimientos. King (2017, p. 79) señala:',
        quote: {
            text: 'In these other two medieval civilizations, those of Islam and Byzantium, Greek studies proceeded briskly throughout the medieval era.',
            cite: 'King (2017, p. 79)',
        },
        conclusion:
            'Esto permite comprender que la recuperación de los conocimientos clásicos en Europa fue posible a través de distintos contactos, entre ellos las Cruzadas y el comercio, en parte, gracias a otras culturas que los conservaron y estudiaron durante la Edad Media.',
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
            'Antes de la caída de Constantinopla ya existía un interés por parte de los humanistas italianos en aprender griego y estudiar los textos de esta cultura. Quillen (2004, p. 49) señala:',
        quote: {
            text: 'The ties to Constantinople entailed regular intellectual contact long before the fall of the Byzantine capital to the Ottomans in 1453 drove many Greek scholars to Italy.',
            cite: 'Quillen (2004, p. 49)',
        },
        conclusion:
            'Un ejemplo fue Manuel Crisoloras, quien enseñó griego en Florencia desde 1397. Por lo tanto, la caída de Constantinopla en 1453 no dio inicio a este intercambio, pero sí contribuyó a la llegada de más intelectuales bizantinos y textos clásicos.',
    },
    {
        id: 'papel',
        type: 'externa',
        image: '/images/causes/pergamino_imprenta.webp',
        imageAlt: 'Rollo de papel antiguo',
        position: { left: 28, top: 45, width: 21, rotate: -5 },
        cardSide: 'right',
        cardAlign: 'bottom',
        title: 'El papel y la imprenta',
        icon: ScrollText,
        description: 'Para que los conocimientos recuperados llegaran a más personas era necesario contar con medios para difundirlos. Wells (1922, p. 234) señala:',
        quote: {
            text: 'It is scarcely too much to say that paper made the intellectual revival of Europe possible.',
            cite: 'Wells (1922, p. 234)',
        },
        conclusion:
            'De ahí la importancia del papel, pues junto con la imprenta permitió que los libros pudieran reproducirse y llegar más allá de los círculos intelectuales.',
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
            'El comercio con Asia, los viajes marítimos y la llegada de los europeos a América permitieron conocer lugares que no habían sido considerados en sus representaciones geográficas anteriores (Wells, 1922, pp. 238-240). Estos viajes permitieron cuestionar las representaciones geográficas anteriores y comprender que los conocimientos heredados de la Antigüedad podían ampliarse mediante la experiencia.',
    },
]
