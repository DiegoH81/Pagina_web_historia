export interface Reference
{
    id: string
    /** Autor y año, tal como aparecen en la cita */
    author: string
    /** Resto de la referencia en formato APA */
    rest: string
    /** Título del libro o capítulo, en cursiva */
    title: string
    /** Texto que sigue al título */
    after: string
}

/** Referencias bibliográficas del informe (sección 10) */
export const REFERENCES: Reference[] = [
    {
        id: 'baxandall',
        author: 'Baxandall, M.',
        rest: '(1988).',
        title: 'Painting and experience in fifteenth-century Italy',
        after: '(2.ª ed.). Oxford University Press.',
    },
    {
        id: 'black',
        author: 'Black, R.',
        rest: '(2004). Education and the emergence of a literate society. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 18–36). Oxford University Press.',
    },
    {
        id: 'brown',
        author: 'Brown, A.',
        rest: '(2004). Rethinking the Renaissance in the aftermath of Italy’s crisis. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 246–266). Oxford University Press.',
    },
    {
        id: 'denicolo',
        author: 'De Nicolo, F.',
        rest: '(2021). Obras y artistas italianos en Arequipa entre los siglos XIX y XX.',
        title: 'Illapa Mana Tukukuq',
        after: ', 18(18), 32–43.',
    },
    {
        id: 'eisenstein',
        author: 'Eisenstein, E. L.',
        rest: '(2005).',
        title: 'The printing revolution in early modern Europe',
        after: '(2.ª ed.). Cambridge University Press.',
    },
    {
        id: 'franceschi',
        author: 'Franceschi, F.',
        rest: '(2004). The economy: Work and wealth. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 124–144). Oxford University Press.',
    },
    {
        id: 'gombrich',
        author: 'Gombrich, E. H.',
        rest: '(s. f.).',
        title: 'Historia del arte',
        after: '. Editorial Diana.',
    },
    {
        id: 'hughes',
        author: 'Hughes, D. O.',
        rest: '(2004). Bodies, disease, and society. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 103–123). Oxford University Press.',
    },
    {
        id: 'kent',
        author: 'Kent, D.',
        rest: '(2004). The power of the elites: Family, patronage, and the state. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 165–183). Oxford University Press.',
    },
    {
        id: 'king',
        author: 'King, M. L.',
        rest: '(2017).',
        title: 'A short history of the Renaissance in Europe',
        after: '(3.ª ed.). University of Toronto Press.',
    },
    {
        id: 'muir',
        author: 'Muir, E.',
        rest: '(2004). Representations of power. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 226–245). Oxford University Press.',
    },
    {
        id: 'najemy',
        author: 'Najemy, J. M.',
        rest: '(2004). Introduction: Italy and the Renaissance. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 1–17). Oxford University Press.',
    },
    {
        id: 'quillen',
        author: 'Quillen, C. E.',
        rest: '(2004). Humanism and the lure of antiquity. En J. M. Najemy (Ed.),',
        title: 'Italy in the age of the Renaissance: 1300–1550',
        after: '(pp. 37–58). Oxford University Press.',
    },
    {
        id: 'wells',
        author: 'Wells, H. G.',
        rest: '(1922).',
        title: 'A short history of the world',
        after: '. Macmillan.',
    },
]
