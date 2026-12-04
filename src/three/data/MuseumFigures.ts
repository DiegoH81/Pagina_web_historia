export type FigureId =
    | "brunelleschi"
    | "leonardo"
    | "rafael"
    | "pico"
    | "erasmo"
    | "maquiavelo"
    | "cosme"
    | "julio";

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
    
    mesh?: string;
}

export const portraitMeshName = (figure: MuseumFigure) => figure.mesh ?? `portrait_${figure.id}`;

export const FIGURES: MuseumFigure[] =
[
    {
        id: "brunelleschi",
        name: "Filippo Brunelleschi",
        discipline: "Artista",
        dates: "1377–1446",
        city: "Florencia",
        description: "Arquitecto florentino que destacó por sus estudios sobre la perspectiva y la construcción de la cúpula de la catedral. Aplicó conocimientos matemáticos y clásicos para desarrollar nuevos métodos constructivos, demostrando las capacidades intelectuales del artista (King, 2017, pp. 119-120, 128-129).",
        side: -1, z: 3.4, room: 0,
        image: `${import.meta.env.BASE_URL}images/characters/brunelleschi.webp`,
        mesh: "portrait_leonardo"
    },
    {
        id: "leonardo",
        name: "Leonardo da Vinci",
        discipline: "Artista",
        dates: "1452–1519",
        city: "Florencia · Milán",
        description: "Pintor, inventor e investigador italiano. Sus trabajos permiten apreciar cómo los conocimientos de distintas disciplinas, como la anatomía y el estudio de la luz y la naturaleza, podían aplicarse al arte (King, 2017, cap. 4).",
        side: 1, z: 3.4, room: 0,
        image: `${import.meta.env.BASE_URL}images/characters/leonardo.webp`,
        mesh: "portrait_copernico"
    },
    {
        id: "rafael",
        name: "Rafael Sanzio",
        discipline: "Artista",
        dates: "1483–1520",
        city: "Urbino · Roma",
        description: "Pintor y arquitecto italiano. En su obra La escuela de Atenas no solo representó el valor del pensamiento clásico a través del arte y la perspectiva, sino que también contribuyó a expresar el prestigio cultural de la Iglesia (King, 2017, pp. 145-146).",
        side: -1, z: -5.6, room: 1,
        image: `${import.meta.env.BASE_URL}images/characters/rafael.webp`,
        mesh: "portrait_michelangelo"
    },
    {
        id: "pico",
        name: "Giovanni Pico della Mirandola",
        discipline: "Intelectual",
        dates: "1463–1494",
        city: "Mirandola · Florencia",
        description: "Filósofo y humanista italiano. Destacó la dignidad del hombre y su libertad para decidir sobre su propia formación, sin que ello implicara dejar de lado su relación con Dios (King, 2017, pp. 89-90).",
        side: 1, z: -5.6, room: 1,
        image: `${import.meta.env.BASE_URL}images/characters/pico.webp`,
        mesh: "portrait_erasmo"
    },
    {
        id: "erasmo",
        name: "Erasmo de Rotterdam",
        discipline: "Intelectual",
        dates: "c. 1466–1536",
        city: "Fuera de Italia",
        description: "Humanista neerlandés que, a partir de sus conocimientos de las lenguas clásicas, realizó una revisión de los textos cristianos y sus interpretaciones religiosas (King, 2017, pp. 301-304).",
        side: -1, z: -14.6, room: 2,
        image: `${import.meta.env.BASE_URL}images/characters/erasmo.webp`,
        mesh: "portrait_brunelleschi"
    },
    {
        id: "maquiavelo",
        name: "Nicolás Maquiavelo",
        discipline: "Intelectual",
        dates: "1469–1527",
        city: "Florencia",
        description: "Escritor, diplomático y pensador político florentino. Estudió cómo se ejercía y conservaba el poder a partir de sus conocimientos históricos y su experiencia política (King, 2017, pp. 254-259).",
        side: 1, z: -14.6, room: 2,
        image: `${import.meta.env.BASE_URL}images/characters/maquiavelo.webp`
    },
    {
        id: "cosme",
        name: "Cosme de Médici",
        discipline: "Político y mecenas",
        dates: "1389–1464",
        city: "Florencia",
        description: "Banquero, político y mecenas florentino. Contribuyó al desarrollo del humanismo al financiar la recuperación de manuscritos y apoyar a distintos intelectuales (King, 2017, pp. 237-238).",
        side: -1, z: -23.6, room: 3,
        image: `${import.meta.env.BASE_URL}images/characters/cosme_medici.webp`,
        mesh: "portrait_gutenberg"
    },
    {
        id: "julio",
        name: "Julio II",
        discipline: "Político y mecenas",
        dates: "1443–1513",
        city: "Roma",
        description: "Papa y mecenas italiano que impulsó importantes obras artísticas y arquitectónicas en Roma, contribuyendo al desarrollo del arte del Cinquecento al incorporar conocimientos clásicos a obras de carácter religioso (King, 2017, p. 146).",
        side: 1, z: -23.6, room: 3,
        image: `${import.meta.env.BASE_URL}images/characters/julio_ii.webp`,
        mesh: "portrait_isabella"
    }
];

export const FINAL_ARTWORK = `${import.meta.env.BASE_URL}images/characters/ultima_cena.webp`;
