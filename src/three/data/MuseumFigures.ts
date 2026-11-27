export type FigureId =
    | "leonardo"
    | "michelangelo"
    | "brunelleschi"
    | "gutenberg"
    | "copernico"
    | "erasmo"
    | "maquiavelo"
    | "cosme";

export interface MuseumFigure
{
    id: FigureId;
    name: string;
    discipline: string;
    dates: string;
    description: string;
    city: string;
    side: -1 | 1;
    z: number;
    room: number;
    image: string;
    /** Nombre del marco en MUSEO.glb, si no coincide con `portrait_${id}` */
    mesh?: string;
}

export const portraitMeshName = (figure: MuseumFigure) => figure.mesh ?? `portrait_${figure.id}`;

export const FIGURES: MuseumFigure[] =
[
    {
        id: "leonardo",
        name: "Leonardo da Vinci",
        discipline: "Arte e investigación",
        dates: "1452–1519",
        city: "Florencia · Milán",
        description: "Sus investigaciones sobre la luz y el cuerpo humano le servían para comprender lo que buscaba pintar. Estudió huesos, articulaciones y músculos porque el movimiento de un brazo dependía de ellos.",
        side: -1, z: 3.4, room: 0,
        image: `${import.meta.env.BASE_URL}images/characters/leonardo.webp`
    },
    {
        id: "copernico",
        name: "Nicolás Copérnico",
        discipline: "Astronomía",
        dates: "1473–1543",
        city: "Polonia · Italia",
        description: "Su propuesta astronómica, publicada en 1543, permitió reconsiderar la organización del universo. Su relevancia está en ofrecer una explicación que trabajos posteriores podían analizar y corregir.",
        side: 1, z: 3.4, room: 0,
        image: `${import.meta.env.BASE_URL}images/characters/copernico.webp`
    },
    {
        id: "michelangelo",
        name: "Miguel Ángel Buonarroti",
        discipline: "Escultura y pintura",
        dates: "1475–1564",
        city: "Florencia · Roma",
        description: "Sus trabajos para el papado muestran cómo el estudio del cuerpo humano podía dar posibilidades expresivas para representar contenidos cristianos, más allá de la exactitud de las proporciones.",
        side: -1, z: -5.6, room: 1,
        image: `${import.meta.env.BASE_URL}images/characters/miguel_angel.webp`
    },
    {
        id: "erasmo",
        name: "Erasmo de Rotterdam",
        discipline: "Humanismo",
        dates: "c. 1466–1536",
        city: "Fuera de Italia",
        description: "Aplicó conocimientos lingüísticos a la revisión de los textos cristianos. Muestra que los métodos humanistas podían usarse fuera de Italia para atender necesidades distintas.",
        side: 1, z: -5.6, room: 1,
        image: `${import.meta.env.BASE_URL}images/characters/erasmo.webp`
    },
    {
        id: "brunelleschi",
        name: "Filippo Brunelleschi",
        discipline: "Arquitectura",
        dates: "1377–1446",
        city: "Florencia",
        description: "La cúpula de Florencia y sus estudios sobre la perspectiva unen la tradición constructiva medieval, los conocimientos clásicos y los problemas del siglo XV.",
        side: -1, z: -14.6, room: 2,
        image: `${import.meta.env.BASE_URL}images/characters/brunelleschi.webp`
    },
    {
        id: "maquiavelo",
        name: "Nicolás Maquiavelo",
        discipline: "Pensamiento político",
        dates: "1469–1527",
        city: "Florencia",
        description: "Relacionó su experiencia diplomática con sus reflexiones sobre el poder. Vio al Estado como una entidad separada del ámbito divino, que podía estudiarse a partir de circunstancias observables.",
        side: 1, z: -14.6, room: 2,
        image: `${import.meta.env.BASE_URL}images/characters/maquiavelo.webp`
    },
    {
        id: "gutenberg",
        name: "Johannes Gutenberg",
        discipline: "Imprenta",
        dates: "c. 1400–1468",
        city: "Maguncia",
        description: "No desarrolló el humanismo italiano, pero proporcionó los medios para que sus aportes circularan. La reproducción de textos e imágenes amplió las posibilidades de compartir y revisar el conocimiento.",
        side: -1, z: -23.6, room: 3,
        image: `${import.meta.env.BASE_URL}images/characters/gutenberg.webp`
    },
    {
        id: "cosme",
        name: "Cosme de Médici",
        discipline: "Política y mecenazgo",
        dates: "1389–1464",
        city: "Florencia",
        description: "Su familia, de origen modesto, se convirtió en banquera y llegó a dominar la vida política y cultural de Florencia. Su apoyo a la recuperación de manuscritos y al trabajo de Ficino muestra que los recursos económicos podían dar condiciones para el desarrollo intelectual.",
        side: 1, z: -23.6, room: 3,
        image: `${import.meta.env.BASE_URL}images/characters/cosme_medici.webp`,
        mesh: "portrait_isabella"
    }
];

export const FINAL_ARTWORK = `${import.meta.env.BASE_URL}images/characters/ultima_cena.webp`;
