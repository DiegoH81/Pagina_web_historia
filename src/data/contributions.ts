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
            'Con el humanismo, uno de los intereses de la educación fue formar personas capaces de comprender ideas, formar sus propios argumentos y participar en la sociedad.',
        body: [
            {
                kind: 'p',
                text: 'Con el humanismo, uno de los intereses de la educación fue formar personas capaces de comprender ideas, formar sus propios argumentos y participar en la sociedad. Black (2004, p. 18) señala:',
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
                text: 'La alfabetización permitió que más personas tuvieran acceso al estudio de disciplinas como la gramática, la retórica, la historia y la filosofía moral, las cuales contribuían a la formación de un juicio propio.',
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
        title: 'Arte y poder',
        kicker: 'Mecenazgo',
        summary:
            'Los artistas estudiaron el cuerpo humano, sus proporciones y la naturaleza para representar la realidad.',
        body: [
            {
                kind: 'p',
                text: 'Los artistas estudiaron el cuerpo humano, sus proporciones y la naturaleza para representar la realidad. Esta visión también reflejaba el pensamiento cristiano, al considerar al hombre parte de un cosmos creado por Dios (Hughes, 2004, p. 103):',
            },
            {
                kind: 'quote',
                quote: {
                    text: 'Renaissance man could indeed be a measure of a Christian cosmos perfectly designed by God',
                    cite: 'Hughes (2004, p. 103)',
                },
            },
            {
                kind: 'p',
                text: 'El arte también fue un instrumento de poder. Los Médici y el papado lo utilizaron para proyectar su prestigio y autoridad (Kent, 2004, pp. 169-170, 178-182). Si bien el mecenazgo favoreció el desarrollo artístico, también generó una dependencia económica, pues los mecenas financiaban las obras y establecían sus condiciones mediante contratos (Baxandall, 1988, p. 1).',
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
        title: 'La revalorización del artista',
        kicker: 'Arquitectura',
        summary:
            'Uno de los ejemplos del reconocimiento de las capacidades intelectuales del artista fue la construcción de la cúpula de la catedral de Florencia.',
        body: [
            {
                kind: 'p',
                text: 'Uno de los ejemplos del reconocimiento de las capacidades intelectuales del artista fue la construcción de la cúpula de la catedral de Florencia. Brunelleschi incorporó principios clásicos a la construcción de una cúpula sobre una catedral gótica y desarrolló nuevos métodos constructivos para realizarla (King, 2017, p. 130). Su trabajo demuestra que el artista no solo debía dominar habilidades manuales, sino también aplicar conocimientos matemáticos, razonamiento y creatividad.',
            },
            {
                kind: 'p',
                text: 'Este reconocimiento impulsó una mayor libertad artística y la valoración de la autoría, expresada mediante la firma de las obras. Así, el artista comenzó a ser considerado también por sus capacidades intelectuales, aunque todavía no existía la propiedad intelectual en su sentido actual.',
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
            'El estudio de la historia clásica también permitió reflexionar sobre cuestiones políticas.',
        body: [
            {
                kind: 'p',
                text: 'El estudio de la historia clásica también permitió reflexionar sobre cuestiones políticas. Un ejemplo fue Maquiavelo, quien en El príncipe analizó las decisiones de los gobernantes a partir de la historia y su propia experiencia política. King (2017, p. 259) señala:',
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
                text: 'La importancia de su aporte estuvo en estudiar el ejercicio del poder a partir de las circunstancias y decisiones del hombre, diferenciando las cuestiones políticas de las religiosas.',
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
