export type FigureId =
    | "leonardo"
    | "rafael"
    | "michelangelo"
    | "erasmo"
    | "brunelleschi"
    | "maquiavelo"
    | "pico"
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
    /** Marco de MUSEO.glb que ocupa, si no coincide con `portrait_${id}` */
    mesh?: string;
}

export const portraitMeshName = (figure: MuseumFigure) => figure.mesh ?? `portrait_${figure.id}`;

export const FIGURES: MuseumFigure[] =
[
    {
        id: "leonardo",
        name: "Leonardo da Vinci",
        discipline: "Artista",
        dates: "1452–1519",
        city: "Florencia · Milán",
        description: "Pintor, inventor e investigador italiano que relacionó el arte con la anatomía, la luz y la naturaleza, demostrando cómo distintas disciplinas podían complementarse mediante la observación y el razonamiento (King, 2017, cap. 4).",
        side: -1, z: 3.4, room: 0,
        image: `${import.meta.env.BASE_URL}images/characters/leonardo.webp`
    },
    {
        id: "rafael",
        name: "Rafael Sanzio",
        discipline: "Artista",
        dates: "1483–1520",
        city: "Urbino · Roma",
        description: "Pintor y arquitecto italiano. Su obra La escuela de Atenas integra la filosofía clásica y la perspectiva dentro de un espacio vinculado al papado. Su importancia estuvo en representar el valor del pensamiento humano mediante el arte, dentro de un proyecto que también expresaba el prestigio cultural de la Iglesia (King, 2017, pp. 145-146).",
        side: 1, z: 3.4, room: 0,
        image: `${import.meta.env.BASE_URL}images/characters/rafael.webp`,
        mesh: "portrait_copernico"
    },
    {
        id: "michelangelo",
        name: "Miguel Ángel Buonarroti",
        discipline: "Artista",
        dates: "1475–1564",
        city: "Florencia · Roma",
        description: "Escultor, pintor y arquitecto italiano. Sus trabajos en la Capilla Sixtina permiten apreciar tanto el dominio de la anatomía humana como la relación entre las capacidades individuales del artista y el mecenazgo papal, mediante el cual la Iglesia expresaba su grandeza (King, 2017, pp. 145-146).",
        side: -1, z: -5.6, room: 1,
        image: `${import.meta.env.BASE_URL}images/characters/miguel_angel.webp`
    },
    {
        id: "erasmo",
        name: "Erasmo de Rotterdam",
        discipline: "Intelectual",
        dates: "c. 1466–1536",
        city: "Fuera de Italia",
        description: "Humanista neerlandés que aplicó el estudio de las lenguas clásicas a la revisión de los textos cristianos y sus interpretaciones religiosas (King, 2017, pp. 301-304).",
        side: 1, z: -5.6, room: 1,
        image: `${import.meta.env.BASE_URL}images/characters/erasmo.webp`
    },
    {
        id: "brunelleschi",
        name: "Filippo Brunelleschi",
        discipline: "Artista",
        dates: "1377–1446",
        city: "Florencia",
        description: "Arquitecto florentino que destacó por sus estudios sobre la perspectiva y la construcción de la cúpula de la catedral de Florencia, en la que incorporó principios clásicos y métodos constructivos innovadores (King, 2017, pp. 119-120, 128-129). Su importancia radica en haber relacionado el arte con las matemáticas y los conocimientos técnicos, demostrando la capacidad intelectual y creadora del artista renacentista.",
        side: -1, z: -14.6, room: 2,
        image: `${import.meta.env.BASE_URL}images/characters/brunelleschi.webp`
    },
    {
        id: "maquiavelo",
        name: "Nicolás Maquiavelo",
        discipline: "Intelectual",
        dates: "1469–1527",
        city: "Florencia",
        description: "Escritor, diplomático y pensador político florentino que estudió el ejercicio y la conservación del poder a partir de la historia y su experiencia política (King, 2017, pp. 254-259).",
        side: 1, z: -14.6, room: 2,
        image: `${import.meta.env.BASE_URL}images/characters/maquiavelo.webp`
    },
    {
        id: "pico",
        name: "Giovanni Pico della Mirandola",
        discipline: "Intelectual",
        dates: "1463–1494",
        city: "Mirandola · Florencia",
        description: "Filósofo y humanista italiano que destacó la dignidad y la libertad del hombre para decidir sobre su formación sin desvincularlo de Dios (King, 2017, pp. 89-90).",
        side: -1, z: -23.6, room: 3,
        image: `${import.meta.env.BASE_URL}images/characters/pico.webp`,
        mesh: "portrait_gutenberg"
    },
    {
        id: "cosme",
        name: "Cosme de Médici",
        discipline: "Político y mecenas",
        dates: "1389–1464",
        city: "Florencia",
        description: "Banquero, político y mecenas florentino que financió la recuperación de manuscritos y apoyó a intelectuales, favoreciendo el humanismo (King, 2017, pp. 237-238).",
        side: 1, z: -23.6, room: 3,
        image: `${import.meta.env.BASE_URL}images/characters/cosme_medici.webp`,
        mesh: "portrait_isabella"
    }
];

export const FINAL_ARTWORK = `${import.meta.env.BASE_URL}images/characters/ultima_cena.webp`;
