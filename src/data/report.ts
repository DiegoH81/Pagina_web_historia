import type { IntroChapter, ReportBlock } from '../types'


export const INTRODUCTION: Record<'city' | 'humanism', IntroChapter> = {
    city: {
        eyebrow: 'I · Introducción',
        title: 'Un nuevo modo de entender el mundo',
        blocks: [
            {
                kind: 'p',
                text: 'El Renacimiento fue un fenómeno cultural que tuvo como principales centros a Florencia durante el Quattrocento (siglo XV) y a Roma durante el Cinquecento (siglo XVI). Se caracterizó por la recuperación de la cultura griega y romana y por un cambio en la manera de comprender al hombre y su entorno. Como King (2017, p. 74) señala:',
            },
            {
                kind: 'quote',
                text: 'They revered the ancients, but they were modern: the civilization they created was a wholly new creation.',
                cite: 'King (2017, p. 74)',
            },
            {
                kind: 'p',
                text: 'Esto permite comprender que el Renacimiento no buscó simplemente imitar las culturas antiguas, sino aprovechar sus conocimientos para responder a las necesidades de la época y generar otros nuevos.',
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
                text: 'Uno de sus principales aspectos fue el humanismo, que dio mayor importancia a la dignidad, la libertad y las capacidades del hombre. Respecto al pensamiento de Pico della Mirandola y Manetti, King (2017, p. 90) lo describe como "an uplifting vision grounded in Christian and biblical thought, enriched by philosophical and literary traditions of the ancient world".',
            },
            {
                kind: 'p',
                text: 'Esta valoración del hombre no implicó dejar de lado el cristianismo, sino reconocer su capacidad para razonar, discernir y decidir sobre su propia formación. En el arte, este interés se manifestó en el estudio de la anatomía, las proporciones y la naturaleza como medios para comprender y representar la realidad.',
            },
            {
                kind: 'p',
                text: 'A partir de ello, el presente museo analizará el entorno, las causas, los aportes y las consecuencias del Renacimiento, así como su influencia en Occidente y Arequipa.',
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
        text: 'En Italia, la autonomía de las ciudades favoreció su desarrollo económico, político y cultural. Najemy (2004, p. 4) las describe como "workshops of politics and government, engines of wealth, and innovative centres of culture". Cada ciudad poseía instituciones, intereses y tradiciones propias, lo que permite comprender por qué el Renacimiento adquirió distintas características en Florencia y Roma.',
    },
]

export const DISCOVERIES_INTRO =
    'Los avances del Renacimiento estuvieron relacionados con el interés por comprender los conocimientos antiguos, comprobarlos y aplicarlos a las necesidades de la época.'

export const DISCOVERIES_CLOSING = DISCOVERIES_INTRO

export const CONSEQUENCES_INTRO =
    'Una de las consecuencias del Renacimiento fue el cambio en la relación del hombre con las autoridades intelectuales, políticas y religiosas, pues su prestigio no garantizaba que sus afirmaciones fueran correctas.'

export const CONCLUSIONS: string[] = [
    'El Renacimiento fue un fenómeno cultural que cambió la manera en que el hombre comprendía sus propias capacidades, su entorno y sus conocimientos.',
    'Este cambio estuvo relacionado con las condiciones económicas, políticas y sociales de Florencia y Roma, que permitieron recuperar el interés por la cultura clásica y aplicar sus conocimientos a las necesidades de la época.',
    'A partir de ello, el hombre comenzó a dar mayor importancia a sus capacidades para observar, razonar, discernir y crear. Si bien las tradiciones de la Edad Media, el pensamiento cristiano y las desigualdades sociales continuaron, estos cambios ampliaron las posibilidades del hombre para comprender y transformar su entorno.',
    'Por ello, la importancia del Renacimiento no estuvo únicamente en las obras que dejó, sino en haber demostrado que el conocimiento permite al hombre transformar su realidad y construir nuevas posibilidades para el futuro.',
]
