import { BookOpen, Landmark, Orbit, Palette, Scale, ScrollText, type LucideIcon } from 'lucide-react'

export interface Work
{
    id: string
    title: string
    author: string
    date: string
    image: string
    imageAlt: string
    description: string
}

export interface ContributionArea
{
    id: string
    title: string
    icon: LucideIcon
    summary: string
    works: Work[]
}

const BASE = '/images/contributions'

export const CONTRIBUTIONS: ContributionArea[] = [
    {
        id: 'arquitectura',
        title: 'Arquitectura',
        icon: Landmark,
        summary:
            'El objetivo no era copiar servilmente los modelos antiguos, sino comprender los principios que los sustentaban. Columnas, arcos y proporciones se usaron para resolver las necesidades de una sociedad cristiana.',
        works: [
            {
                id: 'cupula',
                title: 'Cúpula de Santa Maria del Fiore',
                author: 'Filippo Brunelleschi',
                date: 'Quattrocento',
                image: `${BASE}/arquitectura/cupula_florencia.webp`,
                imageAlt: 'Cúpula de la catedral de Florencia',
                description:
                    'Brunelleschi debía culminar la catedral gótica de Florencia y para ello necesitó dominar principios de la tradición constructiva anterior. Una de las obras más representativas del Quattrocento resolvió así un problema heredado de la sociedad medieval.',
            },
            {
                id: 'pazzi',
                title: 'Capilla Pazzi',
                author: 'Filippo Brunelleschi',
                date: 'Quattrocento',
                image: `${BASE}/arquitectura/capilla_pazzi.webp`,
                imageAlt: 'Interior de la Capilla Pazzi en Florencia',
                description:
                    'Sus elementos clásicos se usaron en una construcción que no tenía la misma organización ni finalidad que un templo antiguo. Muestra que una forma podía variar según la función del edificio sin perder sus principios de proporción.',
            },
            {
                id: 'san-pedro',
                title: 'Nueva basílica de San Pedro',
                author: 'Donato Bramante',
                date: '1506',
                image: '/images/events/06-basilica-san-pedro-interior.webp',
                imageAlt: 'Interior de la basílica de San Pedro',
                description:
                    'En 1506 el papa Julio II encargó a Bramante el diseño de la nueva basílica. El proyecto muestra la aplicación de los principios clásicos a las necesidades religiosas del siglo XVI.',
            },
        ],
    },
    {
        id: 'humanismo',
        title: 'Humanismo',
        icon: BookOpen,
        summary:
            'Los humanistas dieron especial importancia a la gramática, la retórica, la poesía, la historia y la filosofía moral. Estos estudios formaban personas capaces de expresarse, razonar y participar en la vida de sus ciudades.',
        works: [
            {
                id: 'petrarca',
                title: 'Carta a Cicerón',
                author: 'Francesco Petrarca',
                date: '1345',
                image: `${BASE}/humanismo/petrarca_canzoniere.webp`,
                imageAlt: 'Miniatura de un manuscrito de Petrarca',
                description:
                    'Tras encontrar y estudiar las cartas de Cicerón, Petrarca le escribió una carta en la que expresó su admiración, pero también cuestionó sus decisiones políticas. La recuperación de los clásicos fue acompañada por una actitud crítica.',
            },
            {
                id: 'pico',
                title: 'La dignidad del hombre',
                author: 'Giovanni Pico della Mirandola',
                date: 'Finales del siglo XV',
                image: `${BASE}/humanismo/pico_dignidad.webp`,
                imageAlt: 'Escudo de armas de la familia Pico',
                description:
                    'Para Pico, el hombre tenía la libertad de decidir sobre su propia naturaleza, una capacidad otorgada por Dios. La valoración del individuo no implicó abandonar el cristianismo.',
            },
            {
                id: 'erasmo',
                title: 'El estudio de los textos cristianos',
                author: 'Erasmo de Rotterdam',
                date: 'Siglo XVI',
                image: `${BASE}/humanismo/erasmo_locura.webp`,
                imageAlt: 'Ejemplar antiguo del Elogio de la locura, de Erasmo',
                description:
                    'Erasmo aplicó conocimientos lingüísticos a la revisión de los textos cristianos. Su caso muestra que los métodos humanistas podían usarse fuera de Italia para atender necesidades distintas.',
            },
        ],
    },
    {
        id: 'arte',
        title: 'Arte',
        icon: Palette,
        summary:
            'La representación del cuerpo y del espacio dejó de depender solo de convenciones heredadas y se convirtió en un problema que podía estudiarse mediante la observación y la geometría.',
        works: [
            {
                id: 'gioconda',
                title: 'La Gioconda',
                author: 'Leonardo da Vinci',
                date: 'Inicios del siglo XVI',
                image: `${BASE}/arte/gioconda.webp`,
                imageAlt: 'La Gioconda, de Leonardo da Vinci',
                description:
                    'Las investigaciones de Leonardo sobre la luz y el cuerpo humano no eran ajenas a la pintura: le proporcionaban medios para comprender aquello que buscaba representar.',
            },
            {
                id: 'atenas',
                title: 'La escuela de Atenas',
                author: 'Rafael Sanzio',
                date: 'Pontificado de Julio II',
                image: `${BASE}/arte/escuela_atenas.webp`,
                imageAlt: 'La escuela de Atenas, de Rafael',
                description:
                    'La presencia de filósofos antiguos en una obra destinada al Vaticano no significa que el papado adoptara todas sus ideas: muestra que el conocimiento filosófico podía tener un lugar dentro de un proyecto cultural cristiano.',
            },
            {
                id: 'venus',
                title: 'El nacimiento de Venus',
                author: 'Sandro Botticelli',
                date: 'Finales del siglo XV',
                image: `${BASE}/arte/nacimiento_venus.webp`,
                imageAlt: 'El nacimiento de Venus, de Botticelli',
                description:
                    'Los temas mitológicos en la obra de Botticelli muestran la ampliación de los intereses artísticos de la sociedad florentina, sin que ello significara abandonar las representaciones religiosas.',
            },
        ],
    },
    {
        id: 'ciencia',
        title: 'Ciencia',
        icon: Orbit,
        summary:
            'La experiencia permitió evaluar las explicaciones antiguas y las matemáticas relacionar los fenómenos observados. Aun así, no se estableció un método científico único: Bacon y Descartes lo sistematizarían en el siglo XVII.',
        works: [
            {
                id: 'vesalio',
                title: 'De humani corporis fabrica',
                author: 'Andreas Vesalio',
                date: '1543',
                image: `${BASE}/ciencia/vesalio_fabrica.webp`,
                imageAlt: 'Láminas anatómicas de la Fabrica de Vesalio',
                description:
                    'Vesalio presentó los resultados de sus disecciones, que mostraron errores de Galeno y validaron la observación directa. No ignoró a Galeno: tuvo que comprenderlo para compararlo con lo que observaba.',
            },
            {
                id: 'copernico',
                title: 'La propuesta heliocéntrica',
                author: 'Nicolás Copérnico',
                date: '1543',
                image: `${BASE}/ciencia/copernico_revolutionibus.webp`,
                imageAlt: 'Portada de De revolutionibus, de Copérnico',
                description:
                    'Su teoría modificó la posición atribuida a la Tierra, aunque no resolvió todos los problemas de la astronomía. Las observaciones de Tycho Brahe y los cálculos de Kepler fueron necesarios para ampliarla y corregirla.',
            },
        ],
    },
    {
        id: 'politica',
        title: 'Pensamiento político',
        icon: Scale,
        summary:
            'En Florencia, la historia de la República romana sirvió para pensar la libertad, los deberes del ciudadano y el gobierno. Después, Maquiavelo analizó el poder a partir de la experiencia política y la historia.',
        works: [
            {
                id: 'principe',
                title: 'El príncipe',
                author: 'Nicolás Maquiavelo',
                date: 'Inicios del siglo XVI',
                image: `${BASE}/politica/maquiavelo_principe.webp`,
                imageAlt: 'Retrato grabado de Nicolás Maquiavelo',
                description:
                    'Maquiavelo vio al Estado como una entidad autosuficiente, separada del ámbito divino. Los problemas del Estado podían estudiarse a partir de alianzas, intereses y decisiones de los gobernantes, como las de César Borgia.',
            },
            {
                id: 'discursos',
                title: 'Discursos sobre Tito Livio',
                author: 'Nicolás Maquiavelo',
                date: 'Inicios del siglo XVI',
                image: `${BASE}/politica/maquiavelo_discursos.webp`,
                imageAlt: 'Portada de una edición antigua de los Discursos de Maquiavelo',
                description:
                    'Muestran que su interés político no se limitó a la conservación de los principados. Su pensamiento respondió a la crisis iniciada en 1494 y a las dificultades de los gobiernos florentinos.',
            },
        ],
    },
    {
        id: 'imprenta',
        title: 'Imprenta',
        icon: ScrollText,
        summary:
            'La imprenta convirtió la difusión del conocimiento en lo que Wells llamó “un amplio torrente”. Los humanistas aportaron los conocimientos para revisar los textos y los impresores los medios para que llegaran a otras personas.',
        works: [
            {
                id: 'gutenberg',
                title: 'La imprenta en Europa',
                author: 'Johannes Gutenberg',
                date: 'Siglo XV',
                image: `${BASE}/imprenta/biblia_gutenberg.webp`,
                imageAlt: 'Página de la Biblia de Gutenberg',
                description:
                    'Gutenberg no desarrolló el humanismo italiano, pero proporcionó los medios para la circulación de sus aportes. Antes fue necesario disponer de papel: según Wells, el papel hizo posible el renacer intelectual de Europa.',
            },
            {
                id: 'imagenes',
                title: 'Imágenes y mapas impresos',
                author: 'Grabado impreso',
                date: 'Siglo XV',
                image: `${BASE}/imprenta/cronica_nuremberg.webp`,
                imageAlt: 'Vista de una ciudad en la Crónica de Núremberg',
                description:
                    'Para Eisenstein, que lectores dispersos pudieran ver imágenes, mapas y diagramas idénticos fue en sí una revolución. Un mapa impreso podía examinarse, compararse y corregirse.',
            },
            {
                id: 'manuzio',
                title: 'La imprenta de Aldo Manuzio',
                author: 'Aldo Manuzio (impresor)',
                date: '1493',
                image: `${BASE}/imprenta/hypnerotomachia.webp`,
                imageAlt: 'Páginas de la Hypnerotomachia Poliphili, impresa por Aldo Manuzio',
                description:
                    'En 1493 Manuzio estableció en Venecia una imprenta para publicar obras griegas y latinas precisas y fáciles de transportar. Hacia 1515 había publicado unas 130 ediciones, entre ellas las obras de Aristóteles en cinco volúmenes.',
            },
        ],
    },
]
