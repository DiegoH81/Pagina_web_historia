export interface HistoricalEvent
{
    id: string
    date: string
    title: string
    shortTitle: string
    description: string
    source: string
    place: string
    image: string
    imageAlt: string
    focus?: string
}

const BASE = '/images/events'

export const EVENTS: HistoricalEvent[] = [
    {
        id: 'imprenta',
        date: 'Siglo XV',
        title: 'La imprenta',
        shortTitle: 'La imprenta',
        description:
            'Una de las condiciones que favoreció esta transformación fue la difusión del conocimiento mediante la imprenta. La reproducción de textos e imágenes permitió que personas de distintos lugares consultaran los mismos conocimientos, compararan sus interpretaciones y continuaran investigaciones anteriores.',
        source: 'Eisenstein, 2005, cap. 2, p. 42 del PDF',
        place: 'Europa',
        image: '/images/contributions/imprenta/biblia_gutenberg.webp',
        imageAlt: 'Página de la Biblia de Gutenberg',
        focus: 'center 30%',
    },
    {
        id: 'perspectiva',
        date: 'Siglo XV',
        title: 'La perspectiva lineal',
        shortTitle: 'La perspectiva lineal',
        description:
            'En el arte, la búsqueda de una representación más precisa de la realidad llevó al estudio de la perspectiva lineal. Brunelleschi y Alberti contribuyeron a representar la profundidad mediante principios geométricos. Esto demuestra que la percepción del espacio podía comprenderse mediante relaciones matemáticas.',
        source: 'King, 2017, pp. 119-122',
        place: 'Florencia',
        image: `${BASE}/02-cupula-brunelleschi.webp`,
        imageAlt: 'Vista de Florencia con la cúpula de Santa Maria del Fiore',
    },
    {
        id: 'oleo',
        date: 'Siglo XV',
        title: 'El óleo y el fresco',
        shortTitle: 'El óleo y el fresco',
        description:
            'En los Países Bajos se destacó el uso del óleo sobre madera, que permitió representar con mayor precisión los colores, las texturas y la iluminación. En Italia, la pintura al fresco permitió realizar obras sobre grandes superficies mediante la aplicación de pigmentos sobre yeso húmedo.',
        source: 'King, 2017, pp. 344-346',
        place: 'Países Bajos · Italia',
        image: `${BASE}/10-oleo-van-eyck.webp`,
        imageAlt: 'El matrimonio Arnolfini, de Jan van Eyck',
        focus: 'center 35%',
    },
    {
        id: 'vesalio',
        date: '1543',
        title: 'La anatomía de Vesalio',
        shortTitle: 'La anatomía de Vesalio',
        description:
            'La importancia de la observación también estuvo presente en el estudio de la anatomía. Las investigaciones de Vesalio, publicadas en 1543, permitieron identificar errores en los conocimientos de Galeno. El prestigio de una autoridad no garantizaba la exactitud de sus conocimientos, y la observación permitía corregirlos.',
        source: 'King, 2017, p. 382',
        place: 'Europa',
        image: '/images/contributions/ciencia/vesalio_fabrica.webp',
        imageAlt: 'Láminas anatómicas de la Fabrica de Vesalio',
    },
    {
        id: 'copernico',
        date: '1543',
        title: 'La propuesta de Copérnico',
        shortTitle: 'La propuesta de Copérnico',
        description:
            'La propuesta heliocéntrica de Copérnico modificó la posición que tradicionalmente se atribuía a la Tierra dentro del universo y proporcionó una explicación que podía examinarse mediante cálculos y observaciones posteriores. A comienzos del siglo XVII, después del periodo estudiado, el telescopio amplió las posibilidades de observación astronómica.',
        source: 'King, 2017, pp. 375-377',
        place: 'Europa',
        image: '/images/contributions/ciencia/copernico_revolutionibus.webp',
        imageAlt: 'Portada de De revolutionibus, de Copérnico',
    },
    {
        id: 'navegacion',
        date: 'Siglos XV–XVI',
        title: 'La navegación y la cartografía',
        shortTitle: 'Navegación y cartografía',
        description:
            'La recuperación de la obra de Ptolomeo y el perfeccionamiento de las técnicas de navegación permitieron ampliar el conocimiento geográfico, mientras que los viajes permitieron reconocer las limitaciones de las representaciones anteriores.',
        source: 'King, 2017, p. 369',
        place: 'Atlántico',
        image: `${BASE}/09-geografia-ptolomeo.webp`,
        imageAlt: 'Mapa del mundo según la Geografía de Ptolomeo, en un manuscrito del siglo XV',
    },
    {
        id: 'polvora',
        date: 'Siglos XV–XVI',
        title: 'La pólvora',
        shortTitle: 'La pólvora',
        description:
            'Los avances técnicos también tuvieron repercusiones en la organización política. Aunque la pólvora era conocida desde antes del Renacimiento, su creciente utilización redujo las ventajas defensivas de las fortificaciones y modificó las condiciones mediante las cuales los señores conservaban su poder territorial.',
        source: 'Wells, 1922, p. 253',
        place: 'Europa',
        image: `${BASE}/12-artilleria-napoles.webp`,
        imageAlt: 'Tropas y artillería francesas entrando en Nápoles en 1495',
        focus: '75% 85%',
    },
]
