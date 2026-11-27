export interface HistoricalEvent
{
    id: string
    date: string
    title: string
    shortTitle: string
    description: string
    place: string
    image: string
    imageAlt: string
    focus?: string
}

const BASE = '/images/events'

export const EVENTS: HistoricalEvent[] = [
    {
        id: 'ptolomeo',
        date: 'Inicios del s. XV',
        title: 'La Geografía de Ptolomeo',
        shortTitle: 'La Geografía de Ptolomeo',
        description:
            'Recuperada y traducida al latín, ubicaba los lugares mediante coordenadas y ofrecía una forma organizada de representar el mundo. Pese a sus errores, reafirmó que la Tierra era una esfera, algo que los estudiosos ya sabían.',
        place: 'Europa',
        image: `${BASE}/09-geografia-ptolomeo.webp`,
        imageAlt: 'Mapa del mundo según la Geografía de Ptolomeo, en un manuscrito del siglo XV',
    },
    {
        id: 'perspectiva',
        date: 'Siglo XV',
        title: 'La perspectiva lineal',
        shortTitle: 'La perspectiva lineal',
        description:
            'Los estudios de Brunelleschi, organizados después en teoría por Alberti, relacionaron la posición del observador, la distancia de los objetos y su representación. Al expresarse como procedimiento, la perspectiva podía ser aprendida por otros artistas.',
        place: 'Florencia',
        image: `${BASE}/02-cupula-brunelleschi.webp`,
        imageAlt: 'Vista de Florencia con la cúpula de Santa Maria del Fiore',
    },
    {
        id: 'oleo',
        date: 'Siglo XV',
        title: 'La pintura al óleo',
        shortTitle: 'La pintura al óleo',
        description:
            'Frente al estudio matemático del espacio en Florencia, Jan van Eyck prestó atención a los detalles de la naturaleza. El óleo permitía trabajar los colores de forma gradual y representar brillos, texturas y diferencias de luz. Van Eyck lo perfeccionó; no lo inventó.',
        place: 'Flandes',
        image: `${BASE}/10-oleo-van-eyck.webp`,
        imageAlt: 'El matrimonio Arnolfini, de Jan van Eyck',
        focus: 'center 35%',
    },
    {
        id: 'imprenta',
        date: 'Siglo XV',
        title: 'La imprenta',
        shortTitle: 'La imprenta',
        description:
            'Copiar manuscritos exigía mucho tiempo y trabajo. Con la imprenta, más libros, más baratos y fáciles de leer, llegaron a sectores más amplios de la población, y distintos lectores pudieron examinar los mismos textos e imágenes.',
        place: 'Europa',
        image: '/images/contributions/imprenta/biblia_gutenberg.webp',
        imageAlt: 'Página de la Biblia de Gutenberg',
        focus: 'center 30%',
    },
    {
        id: 'brujula',
        date: 'Siglo XV',
        title: 'La brújula y la navegación',
        shortTitle: 'La brújula y la navegación',
        description:
            'Conocida desde antes, la brújula redujo la dependencia de los astros para orientar una embarcación. Junto con la experiencia de los navegantes en el Atlántico, permitió viajes de mayor alcance y obtener información sobre lugares poco conocidos.',
        place: 'Atlántico',
        image: `${BASE}/11-navegacion-cantino.webp`,
        imageAlt: 'Planisferio de Cantino (1502), carta náutica con rosas de los vientos',
        focus: '40% center',
    },
    {
        id: 'polvora',
        date: 'Siglo XV',
        title: 'La pólvora y la artillería',
        shortTitle: 'La pólvora',
        description:
            'La pólvora había llegado antes a Europa, pero su uso se extendió y perfeccionó. Según Wells, la artillería acabó con la inmunidad de los barones en sus castillos y de las ciudades amuralladas, aunque el feudalismo ya venía cambiando por otras causas.',
        place: 'Italia',
        image: `${BASE}/12-artilleria-napoles.webp`,
        imageAlt: 'Tropas y artillería francesas entrando en Nápoles en 1495',
        focus: '75% 85%',
    },
    {
        id: 'america',
        date: '1492',
        title: 'La llegada europea a América',
        shortTitle: 'La llegada a América',
        description:
            'Colón murió convencido de haber llegado cerca de Asia; Américo Vespucio reconoció que era otro continente. En 1522, la expedición de Magallanes, completada por Elcano, regresó tras recorrer el planeta por mar.',
        place: 'Atlántico',
        image: '/images/legacy/renaissance_world_map.webp',
        imageAlt: 'Typus Orbis Terrarum, mapa del mundo de Abraham Ortelius (1570)',
        focus: '30% center',
    },
    {
        id: 'manuzio',
        date: '1493',
        title: 'La imprenta de Aldo Manuzio',
        shortTitle: 'Aldo Manuzio en Venecia',
        description:
            'Manuzio trabajó con estudiosos capaces de revisar los textos griegos antes de publicarlos. La imprenta y el humanismo se complementaron: unos preparaban las obras y otros hacían que llegaran a más personas.',
        place: 'Venecia',
        image: '/images/contributions/imprenta/hypnerotomachia.webp',
        imageAlt: 'Páginas de la Hypnerotomachia Poliphili, impresa por Aldo Manuzio',
    },
    {
        id: 'copernico',
        date: '1543',
        title: 'La teoría de Copérnico',
        shortTitle: 'La teoría de Copérnico',
        description:
            'Su teoría modificó la posición atribuida a la Tierra dentro del modelo astronómico. Cuestionar una explicación no equivalía a demostrar otra: los datos de Tycho Brahe y los cálculos de Kepler continuaron su evaluación.',
        place: 'Europa',
        image: '/images/contributions/ciencia/copernico_revolutionibus.webp',
        imageAlt: 'Portada de De revolutionibus, de Copérnico',
    },
    {
        id: 'vesalio',
        date: '1543',
        title: 'La anatomía de Vesalio',
        shortTitle: 'La anatomía de Vesalio',
        description:
            'En De humani corporis fabrica, Vesalio presentó los resultados de sus disecciones, que mostraron errores de Galeno, referencia del estudio del cuerpo durante siglos, y validaron el método de la observación directa.',
        place: 'Europa',
        image: '/images/contributions/ciencia/vesalio_fabrica.webp',
        imageAlt: 'Láminas anatómicas de la Fabrica de Vesalio',
    },
]
