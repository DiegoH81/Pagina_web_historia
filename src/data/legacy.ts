import type { ReportBlock } from '../types'

export type PlaceType = 'origen' | 'europa' | 'america'

export interface LegacyPlace
{
    id: string
    name: string
    type: PlaceType
    x: number
    y: number
    labelSide: 'left' | 'right'
    image: string
    imageAlt: string
    blocks: ReportBlock[]
    highlights?: string
}

const BASE = '/images/legacy'

export const MAP_IMAGE = `${BASE}/renaissance_world_map.webp`

export const PLACES: LegacyPlace[] = [
    {
        id: 'florencia',
        name: 'Florencia',
        type: 'origen',
        x: 58.35,
        y: 32.6,
        labelSide: 'right',
        image: `${BASE}/florence.webp`,
        imageAlt: 'Florencia con la cúpula de Santa Maria del Fiore',
        blocks: [
            { kind: 'p', text: 'Durante el siglo XV, el desarrollo del comercio y la banca permitió que familias como los Médici adquirieran poder económico y político.' },
            { kind: 'p', text: 'Su influencia perduró en la educación occidental mediante el estudio del pensamiento clásico y la formación de un juicio propio. La importancia de comprobar los conocimientos mediante la experiencia también fue un antecedente de la ciencia moderna.' },
        ],
    },
    {
        id: 'roma',
        name: 'Roma',
        type: 'origen',
        x: 59.1,
        y: 32.95,
        labelSide: 'right',
        image: `${BASE}/rome.webp`,
        imageAlt: 'Vista de Roma',
        blocks: [
            { kind: 'p', text: 'A diferencia de Florencia, en Roma fue principalmente el papado el que impulsó la actividad artística y arquitectónica influyendo en la transformación de los espacios urbanos de Roma.' },
        ],
    },
    {
        id: 'alemania',
        name: 'Territorios alemanes y españa',
        type: 'europa',
        x: 57.3,
        y: 30.3,
        labelSide: 'right',
        image: `${BASE}/nuremberg.webp`,
        imageAlt: 'Vista de Núremberg',
        blocks: [
            { kind: 'p', text: 'Desde Italia, los conocimientos renacentistas llegaron a otras regiones de Europa. El comercio favoreció el intercambio con los territorios alemanes y el norte europeo, mientras que los vínculos políticos con Italia facilitaron su llegada a España. Cada región adaptó esas ideas a sus propias necesidades (King, 2017, p. 337).' },
        ],
    },
    {
        id: 'arequipa',
        name: 'Arequipa',
        type: 'america',
        x: 32.2,
        y: 57.85,
        labelSide: 'left',
        image: `${BASE}/arequipa.webp`,
        imageAlt: 'Vista de Arequipa',
        blocks: [
            { kind: 'p', text: 'La expansión española contribuyó a llevar estas influencias a América. En el virreinato peruano, se manifestaron sobre todo en el arte religioso. En el contexto del Concilio de Trento, las imágenes ayudaron a transmitir las enseñanzas cristianas y a evangelizar a la población.' },
            { kind: 'p', text: 'Durante el virreinato, Arequipa “acogió importantes obras de artistas italianos”, entre ellos Bernardo Bitti y Mateo Pérez de Alesio, vinculados al manierismo (De Nicolo, 2021, p. 41).' },
            { kind: 'p', text: 'Sin embargo, muchas de las construcciones virreinales de Arequipa no son renacentistas, sino barrocas, aunque heredaron conocimientos desarrollados durante el Renacimiento. Las iglesias de la Compañía de Jesús y de San Francisco muestran cómo el barroco arequipeño aplicó decoración con materiales, símbolos y tradiciones locales sobre formas europeas, dando lugar a un mestizaje artístico.' },
            { kind: 'p', text: 'Posteriormente el neoclasicismo recuperó el interés por la arquitectura clásica. Durante la reconstrucción de la Catedral de Arequipa, Lucas Poblete “diseñó un edificio con fuertes llamamientos a la arquitectura italiana” (De Nicolo, 2021, p. 36).' },
        ],
    },
]


export interface Camera
{
    x: number
    y: number
    zoom: number
}

export interface JourneyStep
{
    id: string
    label: string
    placeId: string | null
    route?: [string, string]
    camera: Camera
    popupSide: 'left' | 'right'
    popupAt?: { x: number; y: number }
    opensAlbum?: boolean
}

export const JOURNEY: JourneyStep[] = [
    { id: 'mundo', label: 'El mundo', placeId: null, camera: { x: 50, y: 50, zoom: 1 }, popupSide: 'right' },
    { id: 'florencia', label: 'Florencia', placeId: 'florencia', camera: { x: 58.35, y: 32.6, zoom: 4.2 }, popupSide: 'right' },
    { id: 'roma', label: 'De Florencia a Roma', placeId: 'roma', route: ['florencia', 'roma'], camera: { x: 58.75, y: 32.8, zoom: 4.6 }, popupSide: 'right' },
    { id: 'europa', label: 'Hacia Europa', placeId: 'alemania', route: ['florencia', 'alemania'], camera: { x: 57.4, y: 31.6, zoom: 3.4 }, popupSide: 'right' },
    { id: 'arequipa', label: 'Hasta Arequipa', placeId: 'arequipa', route: ['florencia', 'arequipa'], camera: { x: 45, y: 45, zoom: 1.7 }, popupSide: 'right', opensAlbum: true },
]


const ALBUM = `${BASE}/arequipa`

export interface AlbumPhoto
{
    src: string
    alt: string
    ratio: number
    x: number
    y: number
    w: number
    rotate?: number
}

export interface AlbumChapter
{
    id: string
    title: string
    subtitle: string
    cite?: string
    note?: string
    left: AlbumPhoto[]
    right: AlbumPhoto[]
}

const L = 3 / 2
const P = 2 / 3

export const ALBUM_COVER = {
    title: 'Arequipa',
    subtitle: 'Huellas del Renacimiento',
    engraving: `${ALBUM}/grabado-portada.webp`,
}

export const ALBUM_BACK = {
    engraving: `${ALBUM}/grabado-contraportada.webp`,
    lines: [
        'De San Francisco a Santa Catalina,',
        'cuatro lugares guardan siglos de historia.',
        'Entre portadas talladas y calles de sillar,',
        'estas fotografías recorren las huellas del Renacimiento',
        'y la manera en que Arequipa las hizo suyas.',
    ],
}

export const ALBUM_CHAPTERS: AlbumChapter[] = [
    {
        id: 'compania',
        title: 'La Compañía de Jesús',
        subtitle: 'Barroco arequipeño en sillar.',
        note: 'El barroco arequipeño recibió la influencia del Renacimiento y hoy es una de las expresiones más representativas de Arequipa.',
        left: [
            { src: `${ALBUM}/compania-portada-lateral.webp`, alt: 'Portada lateral de la iglesia de la Compañía', ratio: L, x: 5, y: 34, w: 72, rotate: -2 },
            { src: `${ALBUM}/compania-fachada.webp`, alt: 'Fachada de la iglesia de la Compañía', ratio: L, x: 30, y: 60, w: 64, rotate: 2 },
        ],
        right: [
            { src: `${ALBUM}/compania-portada.webp`, alt: 'Portada principal de la Compañía, tallada en sillar', ratio: P, x: 5, y: 4, w: 56 },
            { src: `${ALBUM}/compania-retablo.webp`, alt: 'Retablo dorado de la Compañía', ratio: P, x: 56, y: 26, w: 40, rotate: 4 },
            { src: `${ALBUM}/compania-detalle.webp`, alt: 'Detalle de la portada de la Compañía', ratio: P, x: 18, y: 56, w: 30, rotate: -4 },
        ],
    },
    {
        id: 'catedral',
        title: 'La Catedral',
        subtitle: '“Fuertes llamamientos a la arquitectura italiana”.',
        cite: 'De Nicolo (2021, p. 36)',
        left: [
            { src: `${ALBUM}/catedral-plaza.webp`, alt: 'Catedral de Arequipa desde la plaza', ratio: L, x: 5, y: 30, w: 78, rotate: -2 },
            { src: `${ALBUM}/catedral-columnas.webp`, alt: 'Columnas de la fachada de la Catedral', ratio: L, x: 30, y: 58, w: 66, rotate: 3 },
        ],
        right: [
            { src: `${ALBUM}/catedral-torre.webp`, alt: 'Torre de la Catedral de Arequipa', ratio: P, x: 4, y: 4, w: 44 },
            { src: `${ALBUM}/catedral-nave.webp`, alt: 'Nave de la Catedral de Arequipa', ratio: L, x: 50, y: 6, w: 46, rotate: 3 },
            { src: `${ALBUM}/catedral-altar.webp`, alt: 'Altar mayor de la Catedral de Arequipa', ratio: 4 / 3, x: 44, y: 34, w: 52, rotate: -2 },
            { src: `${ALBUM}/catedral-columnata.webp`, alt: 'Columnata de la Catedral de Arequipa', ratio: L, x: 8, y: 62, w: 56, rotate: 2 },
        ],
    },
    {
        id: 'santa-catalina',
        title: 'Santa Catalina',
        subtitle: 'Entre claustros y callejones.',
        left: [
            { src: `${ALBUM}/santa-catalina-claustro.webp`, alt: 'Claustro del monasterio de Santa Catalina', ratio: 3 / 4, x: 5, y: 26, w: 46, rotate: -2 },
            { src: `${ALBUM}/santa-catalina-cupula.webp`, alt: 'Cúpula iluminada de Santa Catalina', ratio: 3 / 4, x: 55, y: 20, w: 38, rotate: 4 },
            { src: `${ALBUM}/santa-catalina-muro.webp`, alt: 'Muro con inscripción en Santa Catalina', ratio: 4 / 3, x: 8, y: 66, w: 44, rotate: 2 },
            { src: `${ALBUM}/santa-catalina-calle-verde.webp`, alt: 'Calle con árboles en Santa Catalina', ratio: 3 / 4, x: 56, y: 58, w: 32, rotate: -3 },
        ],
        right: [
            { src: `${ALBUM}/santa-catalina-calle.webp`, alt: 'Callejón rojo de Santa Catalina', ratio: 3 / 4, x: 5, y: 4, w: 66 },
            { src: `${ALBUM}/santa-catalina-noche.webp`, alt: 'Calle de Santa Catalina de noche', ratio: 3 / 4, x: 56, y: 44, w: 40, rotate: 4 },
        ],
    },
    {
        id: 'san-francisco',
        title: 'San Francisco',
        subtitle: 'Portada de diseño renacentista hispánico.',
        left: [
            { src: `${ALBUM}/san-francisco-nave.webp`, alt: 'Nave de la iglesia de San Francisco', ratio: L, x: 6, y: 27, w: 80, rotate: -1 },
            { src: `${ALBUM}/san-francisco-torre.webp`, alt: 'Campanario de San Francisco', ratio: L, x: 40, y: 60, w: 56, rotate: 3 },
        ],
        right: [
            { src: `${ALBUM}/san-francisco-portada.webp`, alt: 'Portada de la iglesia de San Francisco', ratio: L, x: 5, y: 5, w: 90 },
            { src: `${ALBUM}/san-francisco-retablo.webp`, alt: 'Retablo mayor de San Francisco', ratio: L, x: 3, y: 53, w: 52, rotate: -3 },
            { src: `${ALBUM}/san-francisco-cupula.webp`, alt: 'Cúpula de San Francisco vista desde abajo', ratio: L, x: 46, y: 57, w: 51, rotate: 4 },
        ],
    },
]

/** Foto de cierre del librito: ocupa la doble página, con un mensaje debajo */
export const ALBUM_CLOSING = {
    src: `${ALBUM}/grupo.webp`,
    alt: 'Foto del grupo frente a la iglesia de San Francisco',
    message: 'Gracias por recorrer con nosotros las huellas del Renacimiento en Arequipa.',
}
