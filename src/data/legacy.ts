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
    minor?: boolean
    image: string
    imageAlt: string
    /** Texto del informe (secciones 2, 3 y 8) sobre este lugar */
    blocks: ReportBlock[]
    /** Resumen breve, en una línea */
    highlights?: string
}

const BASE = '/images/legacy'

export const EUROPE_FOCUS = { x: 56.5, y: 30.5, zoom: 3 }

export const MAP_IMAGE = `${BASE}/renaissance_world_map.webp`

export const TYPE_LABELS: Record<PlaceType, string> = {
    origen: 'Punto de origen',
    europa: 'Difusión en Europa',
    america: 'Llegada a América',
}

export const PLACES: LegacyPlace[] = [
    {
        id: 'florencia',
        name: 'Florencia',
        type: 'origen',
        x: 58.0,
        y: 32.7,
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
        minor: true,
        name: 'Roma',
        type: 'origen',
        x: 58.8,
        y: 33.9,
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
        minor: true,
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
        x: 31.5,
        y: 58.0,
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

/** Rutas de difusión: siempre parten del primer lugar indicado */
export const ROUTES: [string, string][] = [
    ['florencia', 'alemania'],
    ['florencia', 'mexico'],
    ['florencia', 'arequipa'],
]
