import type { IntroChapter, ReportBlock } from '../types'


export const INTRODUCTION: Record<'city' | 'humanism' | 'art', IntroChapter> = {
    city: {
        eyebrow: 'I · Introducción',
        title: 'Un nuevo modo de entender el mundo',
        blocks: [
            {
                kind: 'p',
                text: 'El Renacimiento fue un fenómeno cultural cuyos principales centros fueron Florencia durante el Quattrocento (siglo XV) y Roma durante el Cinquecento (siglo XVI). Se caracterizó por la recuperación de la cultura griega y romana y por una nueva manera de comprender al hombre y su entorno. King (2017, p. 73) señala:',
            },
            {
                kind: 'quote',
                text: 'They revered the ancients, but they were modern: the civilization they created was a wholly new creation.',
                cite: 'King (2017, p. 73)',
            },
            {
                kind: 'p',
                text: 'Esto permite comprender que los conocimientos de la Antigüedad sirvieron de base para nuevos aportes.',
            },
        ],
        figure: {
            src: '/images/introduction/florencia.webp',
            alt: 'Florencia con la cúpula de Santa Maria del Fiore, obra de Brunelleschi',
            caption: 'Florencia y la cúpula de Santa Maria del Fiore',
        },
    },
    humanism: {
        eyebrow: 'El humanismo',
        title: 'La dignidad del ser humano',
        blocks: [
            {
                kind: 'p',
                text: 'Uno de sus principales aspectos fue el humanismo, mediante el cual se dio mayor importancia a la dignidad, la libertad y las capacidades humanas. Respecto a Pico della Mirandola, King (2017, p. 89) señala:',
            },
            {
                kind: 'quote',
                text: 'It is an uplifting vision grounded in Christian and biblical thought, enriched by philosophical and literary traditions of the ancient world which the humanists had, in a certain sense, ‘discovered’ anew.',
                cite: 'King (2017, p. 89)',
            },
            {
                kind: 'p',
                text: 'Esta concepción no implicó el abandono del cristianismo, sino una mayor valoración de las capacidades del hombre para razonar, discernir y decidir sobre su propia formación.',
            },
        ],
        figure: {
            src: '/images/introduction/pico_perfil.webp',
            alt: 'Retrato de perfil de Giovanni Pico della Mirandola con gorro rojo',
            caption: 'Giovanni Pico della Mirandola (1463-1494)',
            credit: 'Retrato anónimo, escuela florentina · Dominio público',
        },
    },
    art: {
        eyebrow: 'Una nueva forma de observar',
        title: 'El arte de la proporción',
        blocks: [
            {
                kind: 'p',
                text: 'Esta transformación se manifestó en el arte, donde representar la realidad requirió estudiar la anatomía, las proporciones y la naturaleza mediante la observación y el razonamiento.',
            },
        ],
        figure: {
            src: '/images/causes/hombre_vitruvio.webp',
            alt: 'Hombre de Vitruvio, de Leonardo da Vinci',
            caption: 'Hombre de Vitruvio',
            credit: 'Leonardo da Vinci (c. 1490)',
            plain: true,
        },
    },
}

export const ENVIRONMENT: ReportBlock[] = [
    {
        kind: 'p',
        text: 'Desde la Baja Edad Media, el crecimiento urbano, el comercio y la artesanía redujeron la dependencia económica y social del campo. Wells (1922, p. 231) señala:',
    },
    {
        kind: 'quote',
        text: 'Trade was reviving; cities were recovering ease and safety; the standard of education was arising in the church and spreading among laymen.',
        cite: 'Wells (1922, p. 231)',
    },
    {
        kind: 'p',
        text: 'El comercio y las actividades administrativas requerían personas capaces de leer, escribir y calcular, lo que favoreció la formación intelectual fuera de los espacios religiosos.',
    },
    {
        kind: 'p',
        text: 'Italia se encontraba en una posición especialmente favorable debido al desarrollo económico de sus ciudades y a su organización en distintos Estados. Najemy (2004, p. 4) señala:',
    },
    {
        kind: 'quote',
        text: 'Each city embodied a civic identity, tradition, and historical memory whose distinctiveness was jealously safeguarded.',
        cite: 'Najemy (2004, p. 4)',
    },
    {
        kind: 'p',
        text: 'En Florencia, durante el Quattrocento, el comercio y la banca favorecieron la actividad cultural de familias como los Médici. En Roma, durante el Cinquecento, el papado impulsó grandes proyectos artísticos y arquitectónicos.',
    },
]

export const DISCOVERIES_INTRO =
    'Las novedades del Renacimiento reflejan una nueva relación con el conocimiento: la recuperación de los aportes clásicos, la observación y el razonamiento permitieron comprender, comprobar y aplicar los conocimientos a las necesidades de la época.'

export const DISCOVERIES_CLOSING =
    'En conjunto, estos avances muestran cómo la transmisión, comprobación y aplicación del conocimiento relacionaron el desarrollo artístico y el pensamiento con los cambios de la sociedad renacentista.'

export const CONSEQUENCES_INTRO =
    'Una de las principales consecuencias del Renacimiento fue la transformación de las relaciones del hombre con las autoridades intelectuales, políticas y religiosas. La revisión de los conocimientos permitió reconocer que el prestigio de una autoridad no garantizaba la exactitud de sus afirmaciones.'

export const CONCLUSIONS: string[] = [
    'El Renacimiento fue una transformación cultural de Occidente que modificó la relación del hombre consigo mismo, con la naturaleza y con el conocimiento.',
    'Las condiciones económicas, políticas y sociales de Florencia y Roma favorecieron la reinterpretación de la cultura clásica. El arte y el pensamiento permitieron desarrollar las capacidades de observar, razonar, discernir y crear.',
    'Si bien esta transformación no eliminó las desigualdades sociales ni representó una ruptura absoluta con la Edad Media y el cristianismo, permitió ampliar las posibilidades del pensamiento humano y establecer antecedentes importantes para el desarrollo de la modernidad.',
    'La permanencia de sus aportes demuestra que su importancia no estuvo únicamente en las obras realizadas, sino en los conocimientos que permitieron realizarlas y en las posibilidades que proporcionaron a las generaciones posteriores.',
]
