export interface HistoricalEvent
{
    id: string
    date: string
    title: string
    shortTitle: string
    description: string
    source?: string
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
            'La imprenta aceleró la difusión de ideas, como señala King (2017, p. 293): “Printing speeded up the circulation of ideas”. La reproducción de textos e imágenes facilitó el acceso al conocimiento y permitió que distintos investigadores compartieran y desarrollaran ideas anteriores.',
        source: 'Eisenstein, 2005, cap. 2, p. 42',
        image: `${BASE}/13-imprenta-prensa.webp`,
        imageAlt: 'Grabado de una prensa de imprenta manual de madera',
    },
    {
        id: 'perspectiva',
        date: 'Siglo XV',
        title: 'La perspectiva lineal',
        shortTitle: 'La perspectiva lineal',
        description:
            'El desarrollo de la perspectiva lineal permitió representar la profundidad mediante principios geométricos. Brunelleschi, quien analizó matemáticamente las formas (King, 2017, p. 119), junto con Alberti, contribuyó a establecer estos principios, mostrando la relación entre el arte y las matemáticas.',
        image: `${BASE}/02-cupula-brunelleschi.webp`,
        imageAlt: 'Vista de Florencia con la cúpula de Santa Maria del Fiore',
    },
    {
        id: 'oleo',
        date: 'Siglo XV',
        title: 'El óleo y el fresco',
        shortTitle: 'El óleo y el fresco',
        description:
            'En los Países Bajos destacó el óleo, que permitía obtener colores intensos y profundidad, como señala King (2017, p. 346): “Oil permitted exceptionally rich colors”. En Italia destacó el fresco, que consistía en aplicar pigmentos sobre yeso húmedo y permitía realizar pinturas de gran tamaño.',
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
            'Vesalio publicó en 1543 sus investigaciones anatómicas, a partir de las cuales identificó errores en los conocimientos de Galeno. King (2017, p. 382) señala: “[…] showed Galen to be wrong and vindicated the method of direct observation in anatomical dissection”. Ello demuestra que, a pesar de la autoridad que poseía Galeno, sus conocimientos podían ser cuestionados y corregidos a través de la observación.',
        image: '/images/contributions/ciencia/vesalio_fabrica.webp',
        imageAlt: 'Láminas anatómicas de la Fabrica de Vesalio',
    },
    {
        id: 'copernico',
        date: '1543',
        title: 'La propuesta de Copérnico',
        shortTitle: 'La propuesta de Copérnico',
        description:
            'La propuesta heliocéntrica de Copérnico, publicada en 1543, cuestionó la concepción tradicional del universo. Como señala King (2017, p. 376), “The Copernican theory profoundly challenged the assumptions of European thought”. Su propuesta abrió nuevas posibilidades para estudiar el universo mediante cálculos y observaciones. Posteriormente, Galileo aportó evidencias a favor del heliocentrismo mediante el uso del telescopio.',
        source: 'King, 2017, p. 377',
        image: `${BASE}/14-sistema-copernicano.webp`,
        imageAlt: 'Representación del sistema de Copérnico, con el Sol en el centro y la Tierra girando a su alrededor (Andreas Cellarius, 1660)',
    },
    {
        id: 'navegacion',
        date: 'Siglos XV-XVI',
        title: 'Navegación y cartografía',
        shortTitle: 'Navegación y cartografía',
        description:
            'La recuperación de la obra de Ptolomeo y las mejoras en la navegación ampliaron los conocimientos geográficos. King (2017, p. 369) señala que Ptolomeo planteó que “the east could be reached by going west”, idea que influyó en los viajes de Colón en 1492. A su vez, estos viajes permitieron identificar las limitaciones de las representaciones geográficas antiguas y ampliar el conocimiento del mundo.',
        image: `${BASE}/09-geografia-ptolomeo.webp`,
        imageAlt: 'Mapa del mundo según la Geografía de Ptolomeo, en un manuscrito del siglo XV',
    },
    {
        id: 'polvora',
        date: 'Siglos XV-XVI',
        title: 'La pólvora',
        shortTitle: 'La pólvora',
        description:
            'Si bien la pólvora ya era conocida antes del Renacimiento, su creciente utilización tuvo consecuencias políticas y militares. Wells (1922, p. 253) señala: “This destroyed the practical immunity of barons in their castles and of walled cities.” Al reducirse las ventajas defensivas que proporcionaban las fortificaciones, también se vio afectado el poder que poseían los señores sobre sus territorios.',
        image: `${BASE}/12-artilleria-napoles.webp`,
        imageAlt: 'Tropas y artillería francesas entrando en Nápoles en 1495',
        focus: '75% 85%',
    },
]
