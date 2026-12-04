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
    /** Resumen que se muestra en la ficha */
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
            body: "La cúpula diseñada por Filippo Brunelleschi integró principios arquitectónicos clásicos sobre una construcción gótica y desarrolló nuevos métodos constructivos (King, 2017, pp. 128-129). Demuestra que el Renacimiento no consistió en copiar edificios romanos, sino en usar sus conocimientos como base para nuevas soluciones.",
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
            body: "Residencia de los Médici, banqueros de origen modesto que llegaron a dominar la vida política y cultural de Florencia (King, 2017, p. 237). Su riqueza les permitió financiar la actividad cultural mediante el mecenazgo: Cosme de Médici apoyó la recuperación de manuscritos y a los humanistas.",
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
            body: "Sede del gobierno de la república de Florencia. Aquí el estudio de la cultura romana sirvió para comprender cuestiones de libertad y gobierno: desde Salutati, la actividad humanista y la vida cívica florentina estuvieron unidas (Quillen, 2004, p. 43).",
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
            body: "Un puente con tiendas a los lados, reflejo de la vida comercial de la ciudad. El comercio requería personas capaces de leer, escribir y calcular, aunque el crecimiento económico no garantizó mejores condiciones de vida para toda la población (Franceschi, 2004, p. 142).",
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
            body: "El río atravesaba una ciudad de comercio, banca y artesanía, actividades que redujeron la dependencia económica y social del campo (Wells, 1922, p. 231). Este crecimiento urbano favoreció la formación intelectual fuera de los espacios religiosos.",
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
            id: "vaticano", number: "01", title: "Vaticano y Capilla Sixtina", period: "Comienzos del siglo XVI",
            category: "Mecenazgo pontificio", short: "El papado como gran mecenas",
            body: "Bajo Julio II trabajaron aquí Miguel Ángel y Rafael, en proyectos que expresaban la autoridad de la Iglesia. La Capilla Sixtina y La escuela de Atenas incorporaron los conocimientos clásicos, la anatomía y la perspectiva a obras cristianas (King, 2017, pp. 145-146).",
            image:
            {
                src: `${IMG}/events/07-boveda-capilla-sixtina.webp`,
                alt: "Bóveda de la Capilla Sixtina, pintada por Miguel Ángel",
                caption: "Bóveda de la Capilla Sixtina, Miguel Ángel (1508-1512)."
            },
            point: [-105, 35, 19], distance: 91
        },
        {
            id: "castel", number: "02", title: "Castel Sant’Angelo", period: "Antigüedad y Renacimiento",
            category: "Ciudad y defensa", short: "Fortaleza junto al Tíber",
            body: "Fortaleza junto al Tíber, en una época en que la pólvora cambiaba el valor de las fortificaciones. Su creciente uso redujo las ventajas defensivas de las fortalezas y modificó la forma en que los señores conservaban su poder territorial (Wells, 1922, p. 253).",
            image:
            {
                src: `${IMG}/environment/castel_santangelo.webp`,
                alt: "Castel Sant'Angelo al atardecer, Roma",
                caption: "Castel Sant’Angelo, Roma.",
                credit: "Foto: Jebulon - CC0 - Wikimedia Commons"
            },
            point: [-40, 34, -51], distance: 79
        },
        {
            id: "panteon", number: "03", title: "Panteón", period: "Monumento romano antiguo",
            category: "Legado clásico", short: "El modelo de la arquitectura antigua",
            body: "Templo de la Roma antigua conservado en el centro de la ciudad. Su presencia facilitó el acercamiento a la Antigüedad, pero lo importante fue estudiar los principios de estas obras y aplicarlos a las necesidades del presente (King, 2017, p. 73).",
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
            id: "coliseo", number: "04", title: "Coliseo", period: "Monumento romano antiguo",
            category: "Antigüedad clásica", short: "El pasado presente en Roma",
            body: "Las ruinas romanas mantenían presente la Antigüedad, cuyos conocimientos sirvieron de base para nuevos aportes (King, 2017, p. 73).",
            image:
            {
                src: `${IMG}/environment/coliseo.webp`,
                alt: "Coliseo y Foro romano, Roma",
                caption: "Coliseo y Foro romano, Roma.",
                credit: "Foto: Wilfredor - CC0 - Wikimedia Commons"
            },
            point: [105, 22, -43], distance: 100
        },
        {
            id: "tempietto", number: "05", title: "Tempietto de Bramante", period: "Cinquecento",
            category: "Arquitectura", short: "Equilibrio y formas clásicas",
            body: "Obra de Bramante que reinterpreta las formas de la arquitectura clásica. Bramante fue también el arquitecto de la nueva basílica de San Pedro, impulsada por Julio II para expresar la autoridad de la Iglesia (King, 2017, p. 146).",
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
            id: "tiber", number: "06", title: "Río Tíber", period: "Roma, siglo XVI",
            category: "Geografía urbana", short: "El río que estructura la ciudad",
            body: "El Tíber atraviesa Roma con numerosos meandros y conecta barrios, puentes y zonas del Vaticano con el centro urbano.",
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
            id: "puente", number: "07", title: "Ponte Sant’Angelo", period: "Puente de origen romano",
            category: "Conexiones urbanas", short: "El camino hacia el Vaticano",
            body: "Este puente cruzaba el Tíber junto al castillo y era una de las vías de acceso al Vaticano.",
            image:
            {
                src: `${IMG}/environment/ponte_santangelo.webp`,
                alt: "Ponte Sant'Angelo y Castel Sant'Angelo, Roma",
                caption: "Ponte Sant’Angelo y Castel Sant’Angelo, Roma.",
                credit: "Foto: AngMoKio - CC BY-SA 2.5 - Wikimedia Commons"
            },
            point: [-9, 8, -43], distance: 80
        }
    ]
};
