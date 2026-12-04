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
        description: "Arquitecto florentino que destacó por sus estudios sobre la perspectiva y la construcción de la cúpula de la catedral de Florencia, considerada por King (2017, p. 130) como \"a miracle of construction\". Su trabajo demostró cómo los conocimientos clásicos y matemáticos podían aprovecharse para resolver problemas constructivos de la época.",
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
        description: "Pintor, inventor e investigador italiano que relacionó el arte con el estudio de la naturaleza. King (2017, p. 144) señala: \"His sketches were important contributions to anatomy and botany.\" Esto permite apreciar cómo el arte también sirvió como medio para estudiar y comprender la realidad.",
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
        description: "Pintor y arquitecto italiano que representó a los principales pensadores de la Antigüedad en La escuela de Atenas (King, 2017, p. 147). Su importancia estuvo en combinar la perspectiva, la armonía y la filosofía clásica para expresar a través del arte el valor del pensamiento humano.",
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
        description: "Filósofo y humanista italiano que destacó la dignidad del hombre y su libertad para decidir sobre su propia formación, sin que ello implicara dejar de lado su relación con Dios (King, 2017, pp. 89-90).",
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
        description: "Humanista neerlandés que aplicó sus conocimientos de las lenguas clásicas a la revisión de los textos cristianos, promoviendo una comprensión de la fe basada en el estudio y la reflexión (King, 2017, pp. 301-304).",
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
        description: "Escritor, diplomático y pensador político florentino. Estudió la política a partir de la realidad y las necesidades del Estado, en lugar de limitarse a cómo debía ejercerse idealmente el poder (King, 2017, p. 259).",
        side: 1, z: -14.6, room: 2,
        image: `${import.meta.env.BASE_URL}images/characters/maquiavelo.webp`
    },
    {
        id: "cosme",
        name: "Cosme de Médici",
        discipline: "Político y mecenas",
        dates: "1389–1464",
        city: "Florencia",
        description: "Banquero, político y mecenas florentino. Contribuyó al desarrollo del humanismo al financiar la recuperación de manuscritos y apoyar a distintos intelectuales (King, 2017, pp. 238-239).",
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
        description: "Papa y mecenas italiano que fortaleció la autoridad del papado mediante acciones políticas, militares y artísticas. Impulsó la reconstrucción de la basílica de San Pedro y encargó obras a Miguel Ángel y Rafael (King, 2017, pp. 146-147), contribuyendo a consolidar Roma como centro cultural del Cinquecento.",
        side: 1, z: -23.6, room: 3,
        image: `${import.meta.env.BASE_URL}images/characters/julio_ii.webp`,
        mesh: "portrait_isabella"
    }
];

export const FINAL_ARTWORK = `${import.meta.env.BASE_URL}images/characters/ultima_cena.webp`;
