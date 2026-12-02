import { BookOpen, Landmark, Palette, Scale, type LucideIcon } from 'lucide-react'
import type { Quote } from '../types'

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
    number: string
    title: string
    icon: LucideIcon
    summary: string
    quoteLead: string
    quote: Quote
    closing: string[]
    works: Work[]
}

const BASE = '/images/contributions'

export const CONTRIBUTIONS: ContributionArea[] = [
    {
        id: 'educacion',
        number: '4.1',
        title: 'El hombre y la educación',
        icon: BookOpen,
        summary:
            'La educación humanista buscó formar personas capaces de comprender ideas, evaluar argumentos y participar en la sociedad.',
        quoteLead: 'Black (2004, p. 18) señala:',
        quote: {
            text: 'Literacy was remarkably widespread in north-central Italy during the fourteenth and fifteenth centuries.',
            cite: 'Black (2004, p. 18)',
        },
        closing: [
            'La alfabetización favoreció el estudio de la gramática, la retórica, la historia y la filosofía moral, disciplinas que contribuían a formar un juicio propio.',
        ],
        works: [
            {
                id: 'studia',
                title: 'Los estudios humanistas',
                author: 'Francesco Petrarca y los humanistas italianos',
                date: 'Siglos XIV–XV',
                image: `${BASE}/humanismo/petrarca_canzoniere.webp`,
                imageAlt: 'Miniatura de un manuscrito de Petrarca',
                description:
                    'El estudio de los autores clásicos se convirtió en la base de una educación orientada a la vida de las ciudades. La gramática y la retórica permitían expresarse con claridad; la historia y la filosofía moral, evaluar las acciones humanas y formar un juicio propio.',
            },
            {
                id: 'pico',
                title: 'La dignidad del hombre',
                author: 'Giovanni Pico della Mirandola',
                date: '1486',
                image: `${BASE}/humanismo/pico_dignidad.webp`,
                imageAlt: 'Escudo de armas de la familia Pico',
                description:
                    'Pico destacó la dignidad y la libertad del hombre para decidir sobre su formación sin desvincularlo de Dios (King, 2017, pp. 89-90). Esta concepción no implicó el abandono del cristianismo, sino una mayor valoración de las capacidades del hombre para razonar, discernir y decidir sobre su propia formación.',
            },
            {
                id: 'erasmo',
                title: 'El estudio de los textos cristianos',
                author: 'Erasmo de Rotterdam',
                date: 'Siglo XVI',
                image: `${BASE}/humanismo/erasmo_locura.webp`,
                imageAlt: 'Ejemplar antiguo del Elogio de la locura, de Erasmo',
                description:
                    'Erasmo aplicó el estudio de las lenguas clásicas a la revisión de los textos cristianos y sus interpretaciones religiosas (King, 2017, pp. 301-304). Su caso muestra que la formación humanista podía aplicarse fuera de Italia y a problemas distintos de los que la originaron.',
            },
        ],
    },
    {
        id: 'arte',
        number: '4.2',
        title: 'El arte y el poder',
        icon: Palette,
        summary:
            'El arte renacentista permitió establecer una estrecha relación entre la creatividad y el estudio de la realidad. Representar el cuerpo humano, sus movimientos y el espacio requería comprender los principios que determinaban su apariencia.',
        quoteLead: 'Hughes (2004, p. 103) señala:',
        quote: {
            text: 'Renaissance man could indeed be a measure of a Christian cosmos perfectly designed by God.',
            cite: 'Hughes (2004, p. 103)',
        },
        closing: [
            'El estudio de las proporciones humanas permite apreciar la relación entre el arte, la naturaleza y el pensamiento cristiano. Sin embargo, el arte también adquirió importancia como medio para expresar el poder económico, político y religioso.',
            'Los artistas dependían de los encargos de sus mecenas para obtener los recursos necesarios. Quienes financiaban las obras podían establecer mediante contratos los temas, materiales y condiciones de su realización. Sin embargo, el reconocimiento de los conocimientos y habilidades del artista favoreció la búsqueda de una mayor independencia, sin eliminar por completo esta dependencia económica.',
        ],
        works: [
            {
                id: 'gioconda',
                title: 'La Gioconda',
                author: 'Leonardo da Vinci',
                date: 'Inicios del siglo XVI',
                image: `${BASE}/arte/gioconda.webp`,
                imageAlt: 'La Gioconda, de Leonardo da Vinci',
                description:
                    'Leonardo relacionó el arte con la anatomía, la luz y la naturaleza, demostrando cómo distintas disciplinas podían complementarse mediante la observación y el razonamiento (King, 2017, cap. 4). Sus investigaciones le proporcionaban medios para comprender aquello que buscaba representar.',
            },
            {
                id: 'venus',
                title: 'El nacimiento de Venus',
                author: 'Sandro Botticelli',
                date: 'c. 1485',
                image: `${BASE}/arte/nacimiento_venus.webp`,
                imageAlt: 'El nacimiento de Venus, de Botticelli',
                description:
                    'Obra de la Florencia del Quattrocento, donde los Médici financiaron obras para expresar su prestigio y fortalecer su influencia política (Kent, 2004, pp. 169-170, 178-182). Los temas mitológicos muestran la ampliación de los intereses artísticos, sin que ello significara abandonar las representaciones religiosas.',
            },
            {
                id: 'atenas',
                title: 'La escuela de Atenas',
                author: 'Rafael Sanzio',
                date: '1509–1511',
                image: `${BASE}/arte/escuela_atenas.webp`,
                imageAlt: 'La escuela de Atenas, de Rafael',
                description:
                    'De manera similar a los Médici, el papado utilizó el arte para representar la grandeza y autoridad de la Iglesia (Kent, 2004, pp. 169-170, 178-182). La obra integra la filosofía clásica y la perspectiva dentro de un espacio vinculado al papado, expresando el valor del pensamiento humano y el prestigio cultural de la Iglesia (King, 2017, pp. 145-146).',
            },
        ],
    },
    {
        id: 'arquitectura',
        number: '4.3',
        title: 'La arquitectura y el artista',
        icon: Landmark,
        summary:
            'La arquitectura renacentista demuestra que comprender los conocimientos antiguos permitía desarrollar soluciones nuevas.',
        quoteLead: 'El reconocimiento intelectual del artista no eliminó su dependencia económica. Baxandall (1988, p. 1) afirma:',
        quote: {
            text: 'Money is very important in the history of art.',
            cite: 'Baxandall (1988, p. 1)',
        },
        closing: [
            'Los contratos reflejaban la dependencia económica del artista, pero también permitían establecer las condiciones y el valor de su trabajo. A su vez, la firma de las obras y el reconocimiento de la autoría permitían distinguir el trabajo individual y expresar el orgullo del artista por sus capacidades.',
            'Su actividad comenzó a valorarse no únicamente por la habilidad manual, sino también por la creatividad y los conocimientos necesarios para realizarla. Esto no equivalía todavía a la propiedad intelectual en su sentido jurídico actual.',
        ],
        works: [
            {
                id: 'cupula',
                title: 'Cúpula de Santa Maria del Fiore',
                author: 'Filippo Brunelleschi',
                date: 'Quattrocento',
                image: `${BASE}/arquitectura/cupula_florencia.webp`,
                imageAlt: 'Cúpula de la catedral de Florencia',
                description:
                    'King (2017, pp. 128-129) presenta el caso de Brunelleschi, quien debió construir la cúpula de la catedral de Florencia integrando principios arquitectónicos clásicos sobre una construcción gótica y desarrollando nuevos métodos constructivos. Su importancia no estuvo únicamente en la magnitud de la obra, sino en la capacidad de comprender los principios antiguos y adaptarlos a las dificultades de su época, lo que revela la importancia del razonamiento, el diseño y las matemáticas en la arquitectura.',
            },
            {
                id: 'pazzi',
                title: 'Capilla Pazzi',
                author: 'Filippo Brunelleschi',
                date: 'Quattrocento',
                image: `${BASE}/arquitectura/capilla_pazzi.webp`,
                imageAlt: 'Interior de la Capilla Pazzi en Florencia',
                description:
                    'Sus elementos clásicos se usaron en una construcción que no tenía la misma organización ni finalidad que un templo antiguo. Demuestra que el Renacimiento no consistió en copiar edificios romanos, sino en utilizar sus conocimientos como base para nuevas soluciones.',
            },
            {
                id: 'san-pedro',
                title: 'Nueva basílica de San Pedro',
                author: 'Donato Bramante, por encargo de Julio II',
                date: '1506',
                image: '/images/events/06-basilica-san-pedro-interior.webp',
                imageAlt: 'Interior de la basílica de San Pedro',
                description:
                    'Julio II impulsó proyectos artísticos y arquitectónicos en Roma, integrando conocimientos clásicos y necesidades religiosas (King, 2017, p. 146). La nueva basílica permitió incorporar los principios clásicos a una obra cristiana y expresar la autoridad de la Iglesia.',
            },
        ],
    },
    {
        id: 'politica',
        number: '4.4',
        title: 'El pensamiento político',
        icon: Scale,
        summary:
            'La recuperación de la historia clásica permitió reflexionar sobre el ejercicio del poder.',
        quoteLead: 'King (2017, p. 259) señala:',
        quote: {
            text: 'Machiavelli, however, viewed the state as a self-sufficient entity, detached from the divine realm.',
            cite: 'King (2017, p. 259)',
        },
        closing: [
            'Su importancia estuvo en estudiar la política a partir de las circunstancias y decisiones humanas, diferenciándola de las cuestiones religiosas.',
        ],
        works: [
            {
                id: 'principe',
                title: 'El príncipe',
                author: 'Nicolás Maquiavelo',
                date: '1513',
                image: `${BASE}/politica/maquiavelo_principe.webp`,
                imageAlt: 'Retrato grabado de Nicolás Maquiavelo',
                description:
                    'En El príncipe, Maquiavelo analizó las decisiones de los gobernantes a partir de su experiencia y del estudio de la historia. Estudió el ejercicio y la conservación del poder a partir de su experiencia como diplomático florentino (King, 2017, pp. 254-259).',
            },
            {
                id: 'discursos',
                title: 'Discursos sobre Tito Livio',
                author: 'Nicolás Maquiavelo',
                date: 'Inicios del siglo XVI',
                image: `${BASE}/politica/maquiavelo_discursos.webp`,
                imageAlt: 'Portada de una edición antigua de los Discursos de Maquiavelo',
                description:
                    'A partir de la historia de la Roma antigua, Maquiavelo reflexionó sobre el gobierno de las repúblicas. Muestra cómo la recuperación de la historia clásica servía para analizar los problemas políticos del presente.',
            },
        ],
    },
]
