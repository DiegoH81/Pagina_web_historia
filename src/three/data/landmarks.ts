import type { CityId } from "./environment";

export interface Landmark
{
    id: string;
    number: string;
    title: string;
    period: string;
    category: string;
    short: string;
    body: string;
    point: [number, number, number];
    distance: number;
}

export const landmarks: Record<CityId, Landmark[]> =
{
    florence:
    [
        {
            id: "duomo", number: "01", title: "Santa María del Fiore", period: "Quattrocento",
            category: "Arquitectura", short: "La cúpula de Brunelleschi",
            body: "Brunelleschi debía culminar esta catedral gótica y para ello necesitó dominar la tradición constructiva anterior. Su cúpula, una de las obras más representativas del Quattrocento, resolvió un problema heredado de la Edad Media.",
            point: [25, 37, -52], distance: 78
        },
        {
            id: "medici", number: "02", title: "Palacio Médici", period: "Siglo XV",
            category: "Mecenazgo", short: "La familia que impulsó las artes",
            body: "De origen modesto, los Médici se convirtieron en banqueros y políticos poderosos, con negocios fuera de Italia. Llegaron a dominar la vida política y cultural de Florencia; Cosme apoyó la recuperación de manuscritos y el trabajo de Ficino.",
            point: [-68, 19, -49], distance: 72
        },
        {
            id: "vecchio", number: "03", title: "Palazzo Vecchio", period: "República de Florencia",
            category: "Política", short: "El poder cívico de Florencia",
            body: "Sede del gobierno de la república. Desde 1375, el canciller Coluccio Salutati usó la historia romana para defender la libertad de Florencia: la actividad humanística y la vida cívica quedaron unidas.",
            point: [63, 46, -11], distance: 77
        },
        {
            id: "ponte", number: "04", title: "Ponte Vecchio", period: "Florencia comercial",
            category: "Comercio", short: "Tiendas sobre el Arno",
            body: "Un puente con tiendas a los lados. Gran parte de la élite florentina debía su posición al comercio, la banca y el gobierno de la ciudad, y no a una aristocracia hereditaria.",
            point: [43, 11, 41], distance: 77
        },
        {
            id: "arno", number: "05", title: "Río Arno", period: "Florencia, siglo XV",
            category: "Vida urbana", short: "El río que atraviesa la ciudad",
            body: "El río atravesaba una ciudad de comercio, banca y producción textil, actividades que requerían conocimientos especializados y que impulsaron a los gremios.",
            point: [20, 3, 65], distance: 100
        }
    ],
    rome:
    [
        {
            id: "vaticano", number: "01", title: "Vaticano y Capilla Sixtina", period: "Comienzos del siglo XVI",
            category: "Mecenazgo pontificio", short: "El papado como gran mecenas",
            body: "Nicolás V reunió manuscritos para la Biblioteca Vaticana y Sixto IV impulsó la construcción de la Capilla Sixtina. Bajo Julio II trabajaron aquí Miguel Ángel y Rafael, autor de La escuela de Atenas.",
            point: [-105, 35, 19], distance: 91
        },
        {
            id: "castel", number: "02", title: "Castel Sant’Angelo", period: "Antigüedad y Renacimiento",
            category: "Ciudad y defensa", short: "Fortaleza junto al Tíber",
            body: "Tras Aviñón y el Cisma de Occidente, los papas buscaron recuperar la importancia de Roma restaurando edificios y conservando obras antiguas. Hacia 1500, Roma se había convertido en el principal centro de innovación artística de Occidente, pese a la inestabilidad causada por las invasiones francesas desde 1494 y la posterior intervención española.",
            point: [-40, 34, -51], distance: 79
        },
        {
            id: "panteon", number: "03", title: "Panteón", period: "Monumento romano antiguo",
            category: "Legado clásico", short: "El modelo de la arquitectura antigua",
            body: "Los papas promovieron la conservación de manuscritos y esculturas antiguas. Según Najemy, el humanismo romano apoyó la apropiación de la grandeza imperial antigua por parte del papado.",
            point: [51, 25, -31], distance: 86
        },
        {
            id: "coliseo", number: "04", title: "Coliseo", period: "Monumento romano antiguo",
            category: "Antigüedad clásica", short: "El pasado presente en Roma",
            body: "Las construcciones romanas seguían presentes en Italia, pero su sola existencia no bastó: fue el interés por conocerlas y comprenderlas lo que les dio una nueva importancia.",
            point: [105, 22, -43], distance: 100
        },
        {
            id: "tempietto", number: "05", title: "Tempietto de Bramante", period: "Cinquecento",
            category: "Arquitectura", short: "Equilibrio y formas clásicas",
            body: "Obra de Bramante, el arquitecto al que Julio II encargó en 1506 la nueva basílica de San Pedro. Comprender la tradición antigua no exigía conservar las funciones originales de sus construcciones.",
            point: [-92, 27, 82], distance: 79
        },
        {
            id: "tiber", number: "06", title: "Río Tíber", period: "Roma, siglo XVI",
            category: "Geografía urbana", short: "El río que estructura la ciudad",
            body: "El Tíber atraviesa Roma con numerosos meandros y conecta barrios, puentes y zonas del Vaticano con el centro urbano.",
            point: [15, 6, 35], distance: 104
        },
        {
            id: "puente", number: "07", title: "Ponte Sant’Angelo", period: "Puente de origen romano",
            category: "Conexiones urbanas", short: "El camino hacia el Vaticano",
            body: "Este puente cruzaba el Tíber junto al castillo y era una de las vías de acceso al Vaticano.",
            point: [-9, 8, -43], distance: 80
        }
    ]
};
