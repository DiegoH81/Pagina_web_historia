import { BookOpen, Church, FlaskConical, Landmark, Palette, type LucideIcon } from 'lucide-react'

export interface ComparedWork
{
    title: string
    author: string
    date: string
    image: string
    imageAlt: string
    /** Punto de la imagen que debe quedar visible (CSS object-position) */
    focus?: string
}

export interface Consequence
{
    id: string
    tab: string
    title: string
    icon: LucideIcon
    summary: string
    /** Matiz histórico: qué continuó o qué no cambió de golpe */
    nuance: string
    before: ComparedWork
    after: ComparedWork
}

const BASE = '/images/consequences'

export const CONSEQUENCES: Consequence[] = [
    {
        id: 'arte',
        tab: 'Arte',
        title: 'Arte y representación',
        icon: Palette,
        summary:
            'Algunas actividades artísticas empezaron a valorarse por los problemas intelectuales que el artista resolvía, y no solo por la ejecución material. En Florencia, gremios y familias adineradas encargaban obras que expresaban su identidad y posición; en Roma, el papado dio a los artistas nuevas posibilidades de trabajo.',
        nuance:
            'Giotto ya había representado escenas religiosas como situaciones humanas antes del Quattrocento, y el trabajo técnico de los talleres siguió siendo necesario.',
        before: {
            title: 'Maestà de Santa Trinita',
            author: 'Cimabue',
            date: 'c. 1280–1290',
            image: `${BASE}/art_before.webp`,
            imageAlt: 'Maestà de Santa Trinita, de Cimabue',
            focus: 'center 30%',
        },
        after: {
            title: 'El nacimiento de Venus',
            author: 'Sandro Botticelli',
            date: 'c. 1485',
            image: `${BASE}/art_after.webp`,
            imageAlt: 'El nacimiento de Venus, de Sandro Botticelli',
            focus: '55% center',
        },
    },
    {
        id: 'conocimiento',
        tab: 'Conocimiento',
        title: 'Circulación del conocimiento',
        icon: BookOpen,
        summary:
            'Poder consultar distintas obras permitió hacer comparaciones que antes eran difíciles, cuando los manuscritos eran escasos. La difusión benefició a quienes querían aprender y también a quienes buscaban examinar los conocimientos y producir otros nuevos.',
        nuance: 'La imprenta no eliminó de inmediato las diferencias educativas: leer dependía de la formación, la lengua y los recursos de cada lector.',
        before: {
            title: 'Manuscrito medieval iluminado',
            author: 'Copia manuscrita',
            date: 'siglos XIII–XIV',
            image: `${BASE}/knowledge_before.webp`,
            imageAlt: 'Página de un manuscrito medieval iluminado',
            focus: 'center 40%',
        },
        after: {
            title: 'Biblia de Gutenberg',
            author: 'Johannes Gutenberg',
            date: 'c. 1454–1455',
            image: `${BASE}/knowledge_after.webp`,
            imageAlt: 'Biblia de Gutenberg abierta',
        },
    },
    {
        id: 'ciencia',
        tab: 'Ciencia',
        title: 'Ciencia y observación',
        icon: FlaskConical,
        summary:
            'Copérnico propuso una astronomía alternativa y Vesalio identificó errores de Galeno mediante la observación anatómica. Una explicación antigua empezó a valorarse por lo que permitía comprender, y no solo por la autoridad de quien la había escrito.',
        nuance:
            'Las autoridades antiguas no desaparecieron: sus escritos siguieron siendo referencias para las nuevas investigaciones.',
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
        id: 'politica',
        tab: 'Política',
        title: 'Pensamiento político',
        icon: Landmark,
        summary:
            'Las intervenciones extranjeras iniciadas en 1494 mostraron que el auge cultural no garantizaba la estabilidad política. Esas dificultades dieron a Maquiavelo problemas concretos sobre los cuales reflexionar: el Estado podía estudiarse por sus propias causas políticas.',
        nuance:
            'El auge de las artes coexistió con desigualdades: tras mediados del siglo XV subieron los precios y los salarios reales se estancaron o bajaron.',
        before: {
            title: 'Rey y corte medieval',
            author: 'Miniatura de un manuscrito',
            date: 'Edad Media',
            image: `${BASE}/politics_before.webp`,
            imageAlt: 'Miniatura medieval de un rey con su corte',
        },
        after: {
            title: 'El príncipe',
            author: 'Nicolás Maquiavelo',
            date: 'Inicios del siglo XVI',
            image: `${BASE}/politics_after.webp`,
            imageAlt: 'Portada de una edición de 1532 de El príncipe',
            focus: 'center 30%',
        },
    },
    {
        id: 'religion',
        tab: 'Religión',
        title: 'Reflexión religiosa',
        icon: Church,
        summary:
            'La revisión de los textos clásicos dio habilidades lingüísticas que pudieron aplicarse a los escritos cristianos. Erasmo usó los conocimientos humanísticos para examinar las prácticas religiosas y buscar una mejor comprensión de las Escrituras.',
        nuance:
            'El Renacimiento no condujo necesariamente a la ruptura religiosa: el papado lo promovió en el Cinquecento, y la Reforma respondió también a conflictos de autoridad y a circunstancias propias de cada territorio.',
        before: {
            title: 'Bóveda de la Capilla Sixtina',
            author: 'Miguel Ángel, por encargo de Julio II',
            date: 'Pontificado de Julio II',
            image: `${BASE}/religion_before.webp`,
            imageAlt: 'Bóveda de la Capilla Sixtina, pintada por Miguel Ángel',
            focus: 'center 30%',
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
]
