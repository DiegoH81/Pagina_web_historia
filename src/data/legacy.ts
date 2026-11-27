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
    description: string
    highlights: string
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
        description:
            'Centro del Quattrocento. Su desarrollo económico y urbano, sus familias de comerciantes y banqueros y su tradición republicana favorecieron nuevos intereses culturales.',
        highlights: 'Humanismo cívico, mecenazgo de los Médici, perspectiva y arquitectura.',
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
        description:
            'Centro del Cinquecento. Los papas buscaron recuperar la importancia de la ciudad y, según King, hacia 1500 Roma se había convertido en el principal centro de innovación artística de Occidente.',
        highlights: 'Mecenazgo de papas y cardenales: Bramante, Miguel Ángel y Rafael.',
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
        description:
            'Conrad Celtis promovió los estudios humanísticos tras viajar a Italia y Philip Melanchthon incorporó los estudios clásicos a la formación escolar y universitaria. Alberto Durero incorporó la perspectiva, las proporciones humanas y los motivos clásicos tras su contacto con artistas italianos.',
        highlights: 'Los aportes italianos no se reprodujeron: se adaptaron a otras tradiciones.',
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
        description:
            'La expansión europea llevó a América conocimientos artísticos y arquitectónicos, ligados a la conquista, los virreinatos y la evangelización. El arte religioso fue un medio de evangelización y dependió de los materiales, las técnicas y las tradiciones de cada región.',
        highlights: 'Influencia indirecta, a través de manifestaciones posteriores como el barroco.',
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
        description:
            'En el virreinato acogió obras de los italianos Bernardo Bitti y Mateo Pérez de Alesio. La portada de la Compañía de Jesús une columnas clásicas con ornamentación tallada en sillar, y la Catedral, reconstruida tras el incendio de 1844 por el arequipeño Lucas Poblete, tiene “fuertes llamamientos a la arquitectura italiana”.',
        highlights: 'Barroco virreinal y neoclasicismo: una influencia adaptada, nunca pasiva.',
    },
]

/** Rutas de difusión: siempre parten del primer lugar indicado */
export const ROUTES: [string, string][] = [
    ['florencia', 'alemania'],
    ['florencia', 'mexico'],
    ['florencia', 'arequipa'],
]
