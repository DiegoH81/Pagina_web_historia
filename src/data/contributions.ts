import type { Quote } from '../types'

export interface Work
{
    id: string
    title: string
    image: string
    imageAlt: string
}

export type ArticleBlock =
    | { kind: 'p'; text: string }
    | { kind: 'quote'; quote: Quote }

export interface ContributionArea
{
    id: string
    number: string
    title: string
    kicker: string
    summary: string
    body: ArticleBlock[]
    works: Work[]
}

const BASE = '/images/contributions'

export const CONTRIBUTIONS: ContributionArea[] = [
    {
        id: 'educacion',
        number: '4.1',
        title: 'La valoración del hombre y la educación',
        kicker: 'Humanismo',
        summary:
            'La educación humanista buscó formar personas capaces de comprender ideas, evaluar argumentos y participar en la sociedad.',
        body: [
            {
                kind: 'p',
                text: 'La educación humanista buscó formar personas capaces de comprender ideas, evaluar argumentos y participar en la sociedad. Black (2004, p. 18) señala:',
            },
            {
                kind: 'quote',
                quote: {
                    text: 'Literacy was remarkably widespread in north-central Italy during the fourteenth and fifteenth centuries.',
                    cite: 'Black (2004, p. 18)',
                },
            },
            {
                kind: 'p',
                text: 'La alfabetización favoreció el estudio de la gramática, la retórica, la historia y la filosofía moral, disciplinas que contribuían a formar un juicio propio.',
            },
        ],
        works: [
            {
                id: 'canzoniere',
                title: 'Canzoniere',
                image: `${BASE}/humanismo/petrarca_canzoniere.webp`,
                imageAlt: 'Miniatura de un manuscrito de Petrarca',
            },
            {
                id: 'locura',
                title: 'Elogio de la locura',
                image: `${BASE}/humanismo/erasmo_locura.webp`,
                imageAlt: 'Ejemplar antiguo del Elogio de la locura',
            },
        ],
    },
    {
        id: 'arte',
        number: '4.2',
        title: 'El arte y el poder',
        kicker: 'Mecenazgo',
        summary:
            'El arte renacentista permitió establecer una estrecha relación entre la creatividad y el estudio de la realidad.',
        body: [
            {
                kind: 'p',
                text: 'El arte renacentista permitió establecer una estrecha relación entre la creatividad y el estudio de la realidad. Representar el cuerpo humano, sus movimientos y el espacio requería comprender los principios que determinaban su apariencia. Hughes (2004, p. 103) señala:',
            },
            {
                kind: 'quote',
                quote: {
                    text: 'Renaissance man could indeed be a measure of a Christian cosmos perfectly designed by God.',
                    cite: 'Hughes (2004, p. 103)',
                },
            },
            {
                kind: 'p',
                text: 'El estudio de las proporciones humanas permite apreciar la relación entre el arte, la naturaleza y el pensamiento cristiano. Sin embargo, el arte también adquirió importancia como medio para expresar el poder económico, político y religioso.',
            },
            {
                kind: 'p',
                text: 'Los Médici financiaron obras para expresar su prestigio y fortalecer su influencia política. De manera similar, el papado utilizó el arte para representar la grandeza y autoridad de la Iglesia (Kent, 2004, pp. 169-170, 178-182).',
            },
            {
                kind: 'p',
                text: 'Los artistas dependían de los encargos de sus mecenas para obtener los recursos necesarios. Quienes financiaban las obras podían establecer mediante contratos los temas, materiales y condiciones de su realización. Sin embargo, el reconocimiento de los conocimientos y habilidades del artista favoreció la búsqueda de una mayor independencia, sin eliminar por completo esta dependencia económica.',
            },
        ],
        works: [
            {
                id: 'gioconda',
                title: 'La Gioconda',
                image: `${BASE}/arte/gioconda.webp`,
                imageAlt: 'La Gioconda, de Leonardo da Vinci',
            },
            {
                id: 'venus',
                title: 'El nacimiento de Venus',
                image: `${BASE}/arte/nacimiento_venus.webp`,
                imageAlt: 'El nacimiento de Venus, de Botticelli',
            },
            {
                id: 'atenas',
                title: 'La escuela de Atenas',
                image: `${BASE}/arte/escuela_atenas.webp`,
                imageAlt: 'La escuela de Atenas, de Rafael',
            },
        ],
    },
    {
        id: 'arquitectura',
        number: '4.3',
        title: 'La arquitectura y la valoración del artista',
        kicker: 'Arquitectura',
        summary:
            'La arquitectura renacentista demuestra que comprender los conocimientos antiguos permitía desarrollar soluciones nuevas.',
        body: [
            {
                kind: 'p',
                text: 'La arquitectura renacentista demuestra que comprender los conocimientos antiguos permitía desarrollar soluciones nuevas. King (2017, pp. 128-129) presenta el caso de Brunelleschi, quien debió construir la cúpula de la catedral de Florencia, integrando principios arquitectónicos clásicos sobre una construcción gótica y desarrollando nuevos métodos constructivos.',
            },
            {
                kind: 'p',
                text: 'La importancia de la cúpula no estuvo únicamente en la magnitud de la construcción, sino en la capacidad de Brunelleschi para comprender los principios constructivos antiguos y adaptarlos a las dificultades de una obra de su época. Esto demuestra que el Renacimiento no consistió en copiar edificios romanos, sino en utilizar sus conocimientos como base para nuevas soluciones. Su trabajo permite reconocer también la importancia del razonamiento, el diseño y los conocimientos matemáticos dentro de la arquitectura.',
            },
            {
                kind: 'p',
                text: 'El reconocimiento intelectual del artista no eliminó su dependencia económica. Baxandall (1988, p. 1) afirma:',
            },
            {
                kind: 'quote',
                quote: {
                    text: 'Money is very important in the history of art.',
                    cite: 'Baxandall (1988, p. 1)',
                },
            },
            {
                kind: 'p',
                text: 'Los contratos reflejaban la dependencia económica del artista, pero también permitían establecer las condiciones y el valor de su trabajo. A su vez, la firma de las obras y el reconocimiento de la autoría permitían distinguir el trabajo individual y expresar el orgullo del artista por sus capacidades. Su actividad comenzó a valorarse no únicamente por la habilidad manual, sino también por la creatividad y los conocimientos necesarios para realizarla. Esto no equivalía todavía a la propiedad intelectual en su sentido jurídico actual.',
            },
        ],
        works: [
            {
                id: 'cupula',
                title: 'Cúpula de Santa Maria del Fiore',
                image: `${BASE}/arquitectura/cupula_florencia.webp`,
                imageAlt: 'Cúpula de la catedral de Florencia',
            },
            {
                id: 'pazzi',
                title: 'Capilla Pazzi',
                image: `${BASE}/arquitectura/capilla_pazzi.webp`,
                imageAlt: 'Interior de la Capilla Pazzi en Florencia',
            },
            {
                id: 'san-pedro',
                title: 'Basílica de San Pedro',
                image: '/images/events/06-basilica-san-pedro-interior.webp',
                imageAlt: 'Interior de la basílica de San Pedro',
            },
        ],
    },
    {
        id: 'politica',
        number: '4.4',
        title: 'El pensamiento político',
        kicker: 'Política',
        summary:
            'La recuperación de la historia clásica permitió reflexionar sobre el ejercicio del poder.',
        body: [
            {
                kind: 'p',
                text: 'La recuperación de la historia clásica permitió reflexionar sobre el ejercicio del poder. En El príncipe, Maquiavelo analizó las decisiones de los gobernantes a partir de su experiencia y del estudio de la historia. King (2017, p. 259) señala:',
            },
            {
                kind: 'quote',
                quote: {
                    text: 'Machiavelli, however, viewed the state as a self-sufficient entity, detached from the divine realm.',
                    cite: 'King (2017, p. 259)',
                },
            },
            {
                kind: 'p',
                text: 'Su importancia estuvo en estudiar la política a partir de las circunstancias y decisiones humanas, diferenciándola de las cuestiones religiosas.',
            },
        ],
        works: [
            {
                id: 'maquiavelo',
                title: 'Nicolás Maquiavelo',
                image: `${BASE}/politica/maquiavelo_principe.webp`,
                imageAlt: 'Retrato grabado de Nicolás Maquiavelo',
            },
            {
                id: 'discursos',
                title: 'Discursos sobre la primera década de Tito Livio',
                image: `${BASE}/politica/maquiavelo_discursos.webp`,
                imageAlt: 'Portada de una edición antigua de los Discursos de Maquiavelo',
            },
        ],
    },
]
