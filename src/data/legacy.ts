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
            { kind: 'p', text: 'Centro del Quattrocento. En Florencia, el comercio y la banca favorecieron la actividad cultural de familias como los Médici.' },
            { kind: 'p', text: 'La educación humanista y la revisión de los conocimientos mediante la experiencia constituyeron antecedentes de la ciencia moderna. La valoración del pensamiento clásico y del juicio individual continúa presente en la educación y la cultura occidental.' },
        ],
        highlights: 'Humanismo, mecenazgo de los Médici, perspectiva y arquitectura.',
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
            { kind: 'p', text: 'Centro del Cinquecento. El papado impulsó grandes proyectos artísticos y arquitectónicos, como la Capilla Sixtina y la nueva basílica de San Pedro, que incorporaron los conocimientos clásicos a obras cristianas.' },
        ],
        highlights: 'Mecenazgo papal: Julio II, Miguel Ángel y Rafael.',
    },
    {
        id: 'alemania',
        name: 'Territorios alemanes',
        type: 'europa',
        x: 57.3,
        y: 30.3,
        labelSide: 'right',
        image: `${BASE}/nuremberg.webp`,
        imageAlt: 'Vista de Núremberg',
        blocks: [
            { kind: 'p', text: 'Desde Italia, los conocimientos renacentistas se difundieron hacia otras regiones europeas. El comercio favoreció los intercambios con Alemania y otros territorios del Renacimiento nórdico, mientras que las relaciones políticas con Italia y la expansión española contribuyeron a su transmisión hacia España y América. King (2017, p. 337) señala:' },
            { kind: 'quote', text: 'There was no single ‘European Renaissance’ outside of Italy but several different local and national expressions of the Renaissance phenomenon.', cite: 'King (2017, p. 337)' },
            { kind: 'p', text: 'Cada sociedad adaptó los conocimientos renacentistas a sus propias necesidades, en lugar de reproducir la cultura italiana.' },
        ],
    },
    {
        id: 'mexico',
        name: 'América',
        type: 'america',
        x: 25.3,
        y: 42.2,
        labelSide: 'left',
        image: `${BASE}/mexico_city.webp`,
        imageAlt: 'Vista de la Ciudad de México',
        blocks: [
            { kind: 'p', text: 'La influencia renacentista llegó al Perú mediante la transmisión de conocimientos artísticos europeos durante el virreinato. En el contexto de la respuesta católica a la Reforma y del Concilio de Trento, las imágenes religiosas sirvieron como medio para transmitir las enseñanzas cristianas y favorecer la evangelización.' },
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
            { kind: 'p', text: 'Respecto a Arequipa, De Nicolo (2021, p. 41) señala que la ciudad:' },
            { kind: 'quote', text: 'Ya en el período virreinal acogió importantes obras de artistas italianos como Bernardo Bitti (1548-1610) y Mateo Pérez de Alesio (c. 1547-c. 1606).', cite: 'De Nicolo (2021, p. 41)' },
            { kind: 'p', text: 'La presencia de estos artistas, vinculados al manierismo, permite reconocer la influencia de la tradición italiana. A ellos se suma Angelino Medoro, cuyo retrato póstumo de Santa Rosa de Lima es otro ejemplo de esta influencia en el Perú. Sin embargo, los artistas locales incorporaron materiales, símbolos y tradiciones propios a los estilos europeos. Este mestizaje artístico puede apreciarse en la iglesia de la Compañía de Jesús y en la decoración de la Casa Ricketts. Estas construcciones no son ejemplos directos del Renacimiento, sino expresiones posteriores del Barroco arequipeño que reinterpretaron conocimientos anteriores.' },
            { kind: 'p', text: 'Posteriormente, el interés por la arquitectura clásica volvió a manifestarse en el neoclasicismo. De Nicolo (2021, p. 36), respecto a Lucas Poblete y la reconstrucción de la Catedral de Arequipa, señala que este:' },
            { kind: 'quote', text: 'Diseñó un edificio con fuertes llamamientos a la arquitectura italiana.', cite: 'De Nicolo (2021, p. 36)' },
            { kind: 'p', text: 'Estos ejemplos permiten comprender que Arequipa no reprodujo el Renacimiento italiano, sino que incorporó indirectamente parte de su legado a la formación de su identidad cultural.' },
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
    { id: 'america', label: 'Hacia América', placeId: 'mexico', route: ['florencia', 'mexico'], camera: { x: 42, y: 42, zoom: 1.6 }, popupSide: 'right', popupAt: { x: 52, y: 30 } },
    { id: 'arequipa', label: 'Hasta Arequipa', placeId: 'arequipa', route: ['mexico', 'arequipa'], camera: { x: 33, y: 54, zoom: 2.6 }, popupSide: 'right', opensAlbum: true },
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
        subtitle: '«Fuertes llamamientos a la arquitectura italiana».',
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
