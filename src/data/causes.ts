import { BookOpen, Castle, Coins, Palette, type LucideIcon } from 'lucide-react'

export type CauseType = 'interna' | 'externa'

export interface Cause
{
    id: string
    title: string
    type: CauseType
    description: string
    icon: LucideIcon
    image: string
    imageAlt: string
    position: {
        left: number
        top: number
        width: number
        rotate: number
    }
    cardSide: 'left' | 'right'
}

export const CAUSES: Cause[] = [
    {
        id: 'humanismo',
        title: 'Interés por el conocimiento',
        type: 'interna',
        description:
            'Las construcciones, esculturas y escritos romanos habían permanecido durante la Edad Media; la cercanía no bastaba, era necesario estudiarlos y evaluarlos. Petrarca admiraba a Cicerón, pero cuestionaba algunas de sus decisiones políticas. Antes, Roger Bacon ya había insistido en la necesidad de experimentar y reunir conocimientos.',
        icon: BookOpen,
        image: '/images/causes/hombre_vitruvio.webp',
        imageAlt: 'Hombre de Vitruvio, de Leonardo da Vinci',
        position: { left: 12, top: 4, width: 25, rotate: -6 },
        cardSide: 'right',
    },
    {
        id: 'comercio',
        title: 'Desarrollo económico',
        type: 'interna',
        description:
            'El comercio y la banca favorecieron sectores cuya posición no dependía de la nobleza. Los gremios estaban formados por personas alfabetizadas, educadas y políticamente comprometidas, cuyas actividades requerían matemáticas, comunicación y preparación técnica, por lo que la educación adquirió una utilidad práctica.',
        icon: Coins,
        image: '/images/causes/moneda_florentina.webp',
        imageAlt: 'Florín de oro de Florencia',
        position: { left: 66, top: 12, width: 17, rotate: 8 },
        cardSide: 'left',
    },
    {
        id: 'mecenazgo',
        title: 'Mecenazgo',
        type: 'interna',
        description:
            'Gracias a su riqueza, familias como los Médici financiaron actividades artísticas e intelectuales, lo que convirtió los intereses culturales en proyectos concretos y fortaleció su prestigio. Pero el dinero no bastaba: las obras eran fruto de la colaboración de numerosos especialistas, como en el taller de Neri di Bicci.',
        icon: Palette,
        image: '/images/causes/escudo_medici.webp',
        imageAlt: 'Escudo de armas de la familia Médici',
        position: { left: 22, top: 50, width: 16, rotate: -3 },
        cardSide: 'right',
    },
    {
        id: 'ciudades',
        title: 'Autonomía de las ciudades',
        type: 'interna',
        description:
            'Italia estaba dividida en repúblicas, territorios gobernados por familias y Estados Pontificios, y cada ciudad defendía celosamente su identidad. En Florencia, Coluccio Salutati, canciller desde 1375, recurrió al pasado romano para defender la libertad de la república.',
        icon: Castle,
        image: '/images/causes/mapa_florencia.webp',
        imageAlt: 'Plano antiguo de Florencia',
        position: { left: 48, top: 47, width: 36, rotate: 4 },
        cardSide: 'left',
    },
]
