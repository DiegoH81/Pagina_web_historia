import type { CityId } from "./environment";

export interface LandmarkImage
{
    src: string;
    alt: string;
    caption: string;
    credit?: string;
    /** Punto visible de la imagen (CSS object-position) */
    focus?: string;
}

export interface Landmark
{
    id: string;
    number: string;
    title: string;
    period: string;
    category: string;
    short: string;
    body: string;
    image?: LandmarkImage;
    point: [number, number, number];
    distance: number;
}

const IMG = `${import.meta.env.BASE_URL}images`;

export const landmarks: Record<CityId, Landmark[]> =
{
    florence:
    [
        {
            id: "duomo", number: "01", title: "Santa María del Fiore", period: "Quattrocento",
            category: "Arquitectura", short: "La cúpula de Brunelleschi",
            body: "La catedral de Santa María del Fiore destaca por su cúpula, construida por Brunelleschi mediante la combinación de principios clásicos y arquitectura gótica. Esto refleja cómo los conocimientos antiguos fueron adaptados para desarrollar nuevas soluciones constructivas (King, 2017, pp. 128-129).",
            image:
            {
                src: `${IMG}/contributions/arquitectura/cupula_florencia.webp`,
                alt: "Cúpula de la catedral de Florencia",
                caption: "Cúpula de Santa Maria del Fiore, Florencia."
            },
            point: [25, 37, -52], distance: 78
        },
        {
            id: "medici", number: "02", title: "Palacio Médici", period: "Siglo XV",
            category: "Mecenazgo", short: "La familia que impulsó las artes",
            body: "El crecimiento del comercio y la banca permitió que los Médici acumularan poder económico y político, que manifestaron tanto mediante el mecenazgo como en construcciones que reflejaban su prestigio, como el Palacio Médici (King, 2017, pp. 133, 238).",
            image:
            {
                src: `${IMG}/environment/palazzo_medici.webp`,
                alt: "Fachada del Palacio Médici Riccardi en Florencia",
                caption: "Palacio Médici Riccardi, Florencia.",
                credit: "Foto: Yair Haklai - CC BY-SA 3.0 - Wikimedia Commons"
            },
            point: [-68, 19, -49], distance: 72
        },
        {
            id: "vecchio", number: "03", title: "Palazzo Vecchio", period: "República de Florencia",
            category: "Política", short: "El poder cívico de Florencia",
            body: "La catedral y el Palazzo Vecchio representaban, respectivamente, la importancia de la religión y el gobierno republicano en Florencia. Su proximidad reflejaba la estrecha relación entre la vida política, religiosa y económica de la ciudad (King, 2017, p. 52).",
            image:
            {
                src: `${IMG}/environment/palazzo_vecchio.webp`,
                alt: "Palazzo Vecchio en la Piazza della Signoria, Florencia",
                caption: "Palazzo Vecchio, Florencia.",
                credit: "Foto: Jebulon - CC0 - Wikimedia Commons",
                focus: "center 30%"
            },
            point: [63, 46, -11], distance: 77
        },
        {
            id: "ponte", number: "04", title: "Ponte Vecchio", period: "Florencia comercial",
            category: "Comercio", short: "Tiendas sobre el Arno",
            body: "Construido en 1345, el Ponte Vecchio formaba parte del desarrollo urbano de Florencia y conectaba ambas orillas del Arno, facilitando la circulación en una ciudad de intensa actividad comercial (King, 2017, p. 47).",
            image:
            {
                src: `${IMG}/environment/ponte_vecchio.webp`,
                alt: "Ponte Vecchio sobre el río Arno, Florencia",
                caption: "Ponte Vecchio sobre el Arno, Florencia.",
                credit: "Foto: Jebulon - CC0 - Wikimedia Commons"
            },
            point: [43, 11, 41], distance: 77
        },
        {
            id: "arno", number: "05", title: "Río Arno", period: "Florencia, siglo XV",
            category: "Vida urbana", short: "El río que atraviesa la ciudad",
            body: "El crecimiento de Florencia se reflejó en su expansión hacia ambas orillas del Arno y en la ampliación de sus murallas para incorporar nuevos espacios urbanos (King, 2017, p. 51), evidenciando el impacto del crecimiento poblacional en la organización de la ciudad.",
            image:
            {
                src: `${IMG}/environment/rio_arno.webp`,
                alt: "Río Arno a su paso por Florencia, junto a la Galería Uffizi",
                caption: "Río Arno, Florencia.",
                credit: "Foto: Hoa binh - CC BY-SA 4.0 - Wikimedia Commons"
            },
            point: [20, 3, 65], distance: 100
        }
    ],
    rome:
    [
        {
            id: "vaticano", number: "01", title: "Basílica de San Pedro y Capilla Sixtina", period: "Comienzos del siglo XVI",
            category: "Mecenazgo pontificio", short: "El papado como gran mecenas",
            body: "Julio II impulsó la construcción de la nueva basílica y encargó a Miguel Ángel la decoración de la bóveda de la Capilla Sixtina. Ambas obras muestran cómo el papado recurrió al arte y la arquitectura para expresar su autoridad (King, 2017, pp. 146-147).",
            image:
            {
                src: `${IMG}/events/07-boveda-capilla-sixtina.webp`,
                alt: "Bóveda de la Capilla Sixtina, pintada por Miguel Ángel",
                caption: "Bóveda de la Capilla Sixtina, Miguel Ángel (1508-1512)."
            },
            point: [-105, 35, 19], distance: 91
        },
        {
            id: "tempietto", number: "02", title: "Tempietto de Bramante", period: "Cinquecento",
            category: "Arquitectura", short: "Equilibrio y formas clásicas",
            body: "Bramante diseñó un templete de planta circular en el lugar donde, según la tradición, fue crucificado san Pedro. La obra muestra cómo se adaptaron formas clásicas a una construcción cristiana (King, 2017, p. 146).",
            image:
            {
                src: `${IMG}/environment/tempietto.webp`,
                alt: "Tempietto de San Pietro in Montorio, Roma",
                caption: "Tempietto de San Pietro in Montorio, Roma.",
                credit: "Foto: Labicanense - CC BY 4.0 - Wikimedia Commons",
                focus: "center 40%"
            },
            point: [-92, 27, 82], distance: 79
        },
        {
            id: "castel", number: "03", title: "Castel Sant’Angelo", period: "Antigüedad y Renacimiento",
            category: "Ciudad y defensa", short: "Fortaleza junto al Tíber",
            body: "Durante el saqueo de Roma de 1527, el papa Clemente VII se refugió en esta fortaleza. El episodio muestra la función defensiva del castillo en los conflictos que afectaron al papado (King, 2017, p. 248).",
            image:
            {
                src: `${IMG}/environment/castel_santangelo.webp`,
                alt: "Castel Sant'Angelo al atardecer, Roma",
                caption: "Castel Sant’Angelo, Roma.",
                credit: "Foto: Jebulon - CC0 - Wikimedia Commons"
            },
            point: [-44, 34, -66], distance: 79
        },
        {
            id: "puente", number: "04", title: "Ponte Sant’Angelo", period: "Puente de origen romano",
            category: "Conexiones urbanas", short: "El camino hacia el Vaticano",
            body: "El puente era una vía de paso para los peregrinos del Jubileo de 1450. Tras un accidente causado por la aglomeración, Nicolás V despejó los accesos, una muestra de cómo la peregrinación influyó en el trazado urbano (Dey, 2021, epílogo, párr. 1).",
            image:
            {
                src: `${IMG}/environment/ponte_santangelo.webp`,
                alt: "Ponte Sant'Angelo y Castel Sant'Angelo, Roma",
                caption: "Ponte Sant’Angelo y Castel Sant’Angelo, Roma.",
                credit: "Foto: AngMoKio - CC BY-SA 2.5 - Wikimedia Commons"
            },
            point: [-9, 8, -43], distance: 80
        },
        {
            id: "tiber", number: "05", title: "Río Tíber", period: "Roma, siglo XVI",
            category: "Geografía urbana", short: "El río que estructura la ciudad",
            body: "Desde la Edad Media, buena parte de la población de Roma se concentró cerca del Tíber y del Vaticano (King, 2017, p. 21). La restauración de calles y puentes formó parte de los esfuerzos del papado por recuperar la importancia de la ciudad (King, 2017, p. 146).",
            image:
            {
                src: `${IMG}/environment/rio_tiber.webp`,
                alt: "Río Tíber con el Ponte Sant'Angelo y la basílica de San Pedro al fondo, Roma",
                caption: "Río Tíber y basílica de San Pedro, Roma.",
                credit: "Foto: Nicholas Hartmann - CC BY-SA 4.0 - Wikimedia Commons"
            },
            point: [15, 6, 35], distance: 104
        },
        {
            id: "panteon", number: "06", title: "Panteón", period: "Monumento romano antiguo",
            category: "Legado clásico", short: "El modelo de la arquitectura antigua",
            body: "La estructura del Panteón habría servido de referencia a Brunelleschi para proyectar la cúpula de Santa María del Fiore. Este caso ilustra cómo el estudio de un edificio antiguo podía orientar soluciones constructivas nuevas (King, 2017, p. 128).",
            image:
            {
                src: `${IMG}/environment/panteon.webp`,
                alt: "Fachada del Panteón de Roma",
                caption: "Panteón, Roma.",
                credit: "Foto: Julian Lupyan - CC0 - Wikimedia Commons"
            },
            point: [51, 25, -31], distance: 86
        },
        {
            id: "coliseo", number: "07", title: "Coliseo", period: "Monumento romano antiguo",
            category: "Antigüedad clásica", short: "El pasado presente en Roma",
            body: "Las formas del Coliseo sirvieron de referencia para el pórtico del patio del Palazzo Venezia. Su diseño muestra cómo se adaptaron modelos de la Roma antigua a los palacios renacentistas (King, 2017, p. 133).",
            image:
            {
                src: `${IMG}/environment/coliseo.webp`,
                alt: "Coliseo y Foro romano, Roma",
                caption: "Coliseo y Foro romano, Roma.",
                credit: "Foto: Wilfredor - CC0 - Wikimedia Commons"
            },
            point: [105, 22, -43], distance: 100
        }
    ]
};
