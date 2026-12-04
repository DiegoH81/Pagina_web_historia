import type { IntroChapter, ReportBlock } from '../types'


export const INTRODUCTION: Record<'city' | 'humanism', IntroChapter> = {
    city: {
        eyebrow: 'I · Introducción',
        title: 'Un nuevo modo de entender el mundo',
        blocks: [
            {
                kind: 'p',
                text: 'El Renacimiento fue un fenómeno cultural que tuvo como centros principales a Florencia durante el Quattrocento (siglo XV) y a Roma durante el Cinquecento (siglo XVI). Se caracterizó por recuperar la cultura griega y romana y por cambiar la manera de comprender al ser humano y su entorno. Como señala King (2017, p. 73), “They revered the ancients, but they were modern: the civilization they created was a wholly new creation”.',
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
                text: 'El humanismo dio mayor importancia a la dignidad y la libertad del ser humano. King (2017, p. 89) describe el pensamiento de Pico della Mirandola como “an uplifting vision grounded in Christian and biblical thought, enriched by philosophical and literary traditions of the ancient world which the humanists had, in a certain sense, ‘discovered’ anew”.',
            },
            {
                kind: 'p',
                text: 'En ese marco cristiano, se reconocía la capacidad de razonar, discernir y decidir sobre la propia formación. En el arte, este interés se reflejó en el estudio de la anatomía, las proporciones y la naturaleza.',
            },
            {
                kind: 'p',
                text: 'Este ensayo analiza cómo el Renacimiento transformó Europa y cómo su influencia llegó a Arequipa.',
            },
        ],
        figure: {
            src: '/images/introduction/pico_perfil.webp',
            alt: 'Retrato de perfil de Giovanni Pico della Mirandola con gorro rojo',
            caption: 'Giovanni Pico della Mirandola (1463-1494)',
            credit: 'Retrato anónimo, escuela florentina · Dominio público',
        },
    },
}

export const ENVIRONMENT: ReportBlock[] = [
    {
        kind: 'p',
        text: 'Desde la Baja Edad Media, el crecimiento de las ciudades, el comercio y la artesanía permitió que la población dependiera menos del campo. Las actividades comerciales y administrativas requerían saber leer, escribir y calcular. Estas necesidades dieron mayor importancia a la educación fuera de los espacios religiosos (Wells, 1922, p. 231).',
    },
    {
        kind: 'p',
        text: 'En Italia, el desarrollo económico y la organización en distintos Estados favorecieron el Renacimiento. Cada ciudad tenía instituciones, intereses y tradiciones propias, lo que ayuda a entender por qué el Renacimiento tomó formas distintas en Florencia y Roma (Najemy, 2004, p. 4).',
    },
]

export const DISCOVERIES_INTRO =
    'Los avances del Renacimiento estuvieron relacionados con el interés por comprender los conocimientos antiguos, comprobarlos y aplicarlos a las necesidades de la época.'

export const DISCOVERIES_CLOSING = DISCOVERIES_INTRO

export const CONSEQUENCES_INTRO =
    'Una de las consecuencias del Renacimiento fue el cambio en la relación del hombre con las autoridades intelectuales, políticas y religiosas, pues el reconocimiento que poseía una autoridad no significaba que sus afirmaciones no pudieran contener errores.'

export const CONCLUSIONS: string[] = [
    'El Renacimiento fue un fenómeno cultural que cambió la manera en que el hombre comprendía sus propias capacidades, su entorno y los conocimientos que poseía.',
    'Las condiciones económicas, políticas y sociales de Florencia y Roma fueron importantes para su desarrollo, pues permitieron que existiera un mayor interés por la cultura clásica y por la aplicación de sus conocimientos a las necesidades de la época.',
    'Si bien el Renacimiento no significó una ruptura total con la Edad Media y el cristianismo ni la desaparición de las desigualdades sociales, dio mayor importancia a las capacidades del hombre para observar, razonar, discernir y crear.',
    'Por ello, la importancia del Renacimiento no radica únicamente en las obras realizadas durante este periodo, sino también en los conocimientos que hicieron posible su realización y que sirvieron de base para el desarrollo de la modernidad.',
]
