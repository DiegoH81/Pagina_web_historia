import { useEffect, useRef } from 'react'


export type BurnPhase = 'intact' | 'burning' | 'burnt'

interface BurnCanvasProps
{
    phase: BurnPhase
    paper: [number, number, number]
    onDone: () => void
}

const FIELD_WIDTH = 260
const DURATION = 3400

const SCORCH_AHEAD = 0.07
const GLOW = 0.016
const CHAR = 0.05
const ASH = 0.08

interface Field
{
    width: number
    height: number
    values: Float32Array
    noise: Float32Array
    start: number
    end: number
}

interface Particle
{
    kind: 'flame' | 'spark' | 'smoke'
    x: number
    y: number
    vx: number
    vy: number
    age: number
    life: number
    size: number
}

function random(seed: number)
{
    let state = seed
    return () =>
    {
        state = (state + 0x6d2b79f5) | 0
        let t = Math.imul(state ^ (state >>> 15), 1 | state)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

function makeNoise(width: number, height: number)
{
    const next = random(11)
    const result = new Float32Array(width * height)
    const octaves: [number, number][] = [[64, 0.5], [28, 0.27], [12, 0.15], [5, 0.08]]

    for (const [cell, weight] of octaves)
    {
        const gridWidth = Math.ceil(width / cell) + 2
        const gridHeight = Math.ceil(height / cell) + 2
        const grid = Float32Array.from({ length: gridWidth * gridHeight }, next)

        for (let y = 0; y < height; y++)
        {
            const gy = y / cell
            const y0 = Math.floor(gy)
            const fy = gy - y0
            const sy = fy * fy * (3 - 2 * fy)

            for (let x = 0; x < width; x++)
            {
                const gx = x / cell
                const x0 = Math.floor(gx)
                const fx = gx - x0
                const sx = fx * fx * (3 - 2 * fx)
                const a = grid[y0 * gridWidth + x0]
                const b = grid[y0 * gridWidth + x0 + 1]
                const c = grid[(y0 + 1) * gridWidth + x0]
                const d = grid[(y0 + 1) * gridWidth + x0 + 1]
                const top = a + (b - a) * sx
                const bottom = c + (d - c) * sx
                result[y * width + x] += (top + (bottom - top) * sy) * weight
            }
        }
    }

    return result
}

function makeField(aspect: number): Field
{
    const width = FIELD_WIDTH
    const height = Math.max(80, Math.round(FIELD_WIDTH / aspect))
    const noise = makeNoise(width, height)
    const values = new Float32Array(width * height)
    const rimWidth = Math.min(width, height) * 0.06
    const diagonal = Math.hypot(width, height)

    const rims = new Float32Array(width * height)
    let start = Infinity
    let interiorEnd = -Infinity

    for (let y = 0; y < height; y++)
    {
        for (let x = 0; x < width; x++)
        {
            const i = y * width + x
            const distance = Math.hypot(x, height - y) / diagonal
            const border = Math.min(x, width - 1 - x, y, height - 1 - y) / (rimWidth * (0.55 + noise[i] * 0.9))
            const rim = border < 1 ? 1 - border : 0
            const value = distance * 0.85 + (noise[i] - 0.5) * 0.34

            rims[i] = rim
            values[i] = value
            start = Math.min(start, value)
            if (rim === 0)
                interiorEnd = Math.max(interiorEnd, value)
        }
    }

    const end = interiorEnd + GLOW + CHAR + ASH + 0.01

    for (let i = 0; i < values.length; i++)
    {
        if (rims[i] > 0)
        {
            const k = rims[i] ** 0.8
            const target = GLOW + CHAR + ASH - k * (CHAR + ASH + GLOW * 0.4)
            values[i] = Math.max(values[i], end - target + (noise[i] - 0.5) * 0.02)
        }
    }

    return { width, height, values, noise, start: start - 0.02, end }
}

function mix(a: number, b: number, k: number)
{
    return a + (b - a) * k
}

function drawBurn(context: CanvasRenderingContext2D, field: Field, image: ImageData, t: number, fire: number, time: number, paper: [number, number, number])
{
    const data = image.data
    const { values, noise } = field

    for (let i = 0; i < values.length; i++)
    {
        const d = t - values[i]
        const o = i * 4
        let r = 0
        let g = 0
        let b = 0
        let a = 0

        if (d < -SCORCH_AHEAD)
        {
            a = 0
        }
        else if (d < 0)
        {
            // Calor delante del frente: el papel se tuesta
            const k = 1 + d / SCORCH_AHEAD
            r = 95
            g = 50
            b = 18
            a = 160 * k * k
        }
        else if (d < GLOW)
        {
            // Frente en llamas: brasa que se apaga al final
            const k = d / GLOW
            const flicker = 0.7 + 0.3 * Math.sin(time * 0.02 + noise[i] * 40)
            const heat = fire * flicker
            r = mix(28, mix(255, 215, k), heat)
            g = mix(16, mix(205, 70, k), heat)
            b = mix(10, mix(120, 12, k), heat)
            a = 255
        }
        else if (d < GLOW + CHAR)
        {
            const k = (d - GLOW) / CHAR
            r = mix(26, 72, k * k)
            g = mix(15, 42, k * k)
            b = mix(9, 22, k * k)
            a = 255
        }
        else if (d < GLOW + CHAR + ASH)
        {
            const k = (d - GLOW - CHAR) / ASH
            const s = k * k * (3 - 2 * k)
            r = mix(72, paper[0], s)
            g = mix(42, paper[1], s)
            b = mix(22, paper[2], s)
            a = 255
        }
        else
        {
            r = paper[0]
            g = paper[1]
            b = paper[2]
            a = 255
        }

        data[o] = r
        data[o + 1] = g
        data[o + 2] = b
        data[o + 3] = a
    }

    context.putImageData(image, 0, 0)
}

function makeSprite(stops: [number, string][])
{
    const size = 64
    const sprite = document.createElement('canvas')
    sprite.width = size
    sprite.height = size
    const context = sprite.getContext('2d')
    if (context)
    {
        const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
        for (const [offset, color] of stops)
            gradient.addColorStop(offset, color)
        context.fillStyle = gradient
        context.fillRect(0, 0, size, size)
    }
    return sprite
}

interface Sprites
{
    flame: HTMLCanvasElement
    smoke: HTMLCanvasElement
    spark: HTMLCanvasElement
}

function makeSprites(): Sprites
{
    return {
        flame: makeSprite([[0, 'rgba(255,225,150,1)'], [0.35, 'rgba(255,140,40,0.75)'], [1, 'rgba(200,50,10,0)']]),
        smoke: makeSprite([[0, 'rgba(45,38,32,1)'], [1, 'rgba(45,38,32,0)']]),
        spark: makeSprite([[0, 'rgba(255,235,180,1)'], [0.3, 'rgba(255,170,60,0.9)'], [1, 'rgba(255,120,30,0)']]),
    }
}

function drawSprite(context: CanvasRenderingContext2D, sprite: HTMLCanvasElement, x: number, y: number, radius: number, alpha: number, stretch = 1)
{
    context.globalAlpha = alpha
    context.drawImage(sprite, x - radius, y - radius * stretch * 1.4, radius * 2, radius * 2 * stretch)
}

function drawParticles(context: CanvasRenderingContext2D, particles: Particle[], sprites: Sprites)
{
    context.clearRect(0, 0, context.canvas.width, context.canvas.height)

    context.globalCompositeOperation = 'source-over'
    for (const p of particles)
    {
        if (p.kind !== 'smoke')
            continue
        const life = p.age / p.life
        drawSprite(context, sprites.smoke, p.x, p.y, p.size * (1 + life * 1.8), 0.16 * (1 - life))
    }

    context.globalCompositeOperation = 'lighter'
    for (const p of particles)
    {
        const life = p.age / p.life
        if (p.kind === 'flame')
            // Lengua de fuego: alargada hacia arriba y cada vez más fina
            drawSprite(context, sprites.flame, p.x, p.y, p.size * (1 - life * 0.6), 0.7 * (1 - life), 2.2)
        else if (p.kind === 'spark')
            drawSprite(context, sprites.spark, p.x, p.y, p.size * 2.6 * (1 - life * 0.5), 1 - life)
    }

    context.globalAlpha = 1
    context.globalCompositeOperation = 'source-over'
}

export function BurnCanvas({ phase, paper, onDone }: BurnCanvasProps)
{
    const burnRef = useRef<HTMLCanvasElement>(null)
    const effectsRef = useRef<HTMLCanvasElement>(null)
    const onDoneRef = useRef(onDone)
    const paperRef = useRef(paper)
    const phaseRef = useRef(phase)

    useEffect(() =>
    {
        onDoneRef.current = onDone
        paperRef.current = paper
        phaseRef.current = phase
    })

    // Pasar de "burning" a "burnt" no reinicia el efecto: las últimas chispas terminan solas
    const isLit = phase !== 'intact'

    useEffect(() =>
    {
        const canvas = burnRef.current
        const effects = effectsRef.current
        const context = canvas?.getContext('2d')
        const effectsContext = effects?.getContext('2d')
        if (!canvas || !effects || !context || !effectsContext)
            return

        const paper = paperRef.current
        const phase = phaseRef.current

        if (!isLit)
        {
            context.clearRect(0, 0, canvas.width, canvas.height)
            effectsContext.clearRect(0, 0, effects.width, effects.height)
            return
        }

        const page = canvas.getBoundingClientRect()
        const field = makeField(page.width / Math.max(1, page.height))
        canvas.width = field.width
        canvas.height = field.height
        const image = context.createImageData(field.width, field.height)

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (phase === 'burnt' || reduceMotion)
        {
            drawBurn(context, field, image, field.end, 0, 0, paper)
            if (phase === 'burning')
                onDoneRef.current()
            return
        }

        const area = effects.getBoundingClientRect()
        effects.width = Math.round(area.width)
        effects.height = Math.round(area.height)
        const offsetX = page.left - area.left
        const offsetY = page.top - area.top
        const scale = page.width / field.width

        const next = random(Date.now() % 100000)
        const particles: Particle[] = []
        const sprites = makeSprites()
        const startTime = performance.now()
        let last = startTime
        let finished = false
        let frame = 0

        const tick = (now: number) =>
        {
            const elapsed = now - startTime
            const dt = Math.min(0.05, (now - last) / 1000)
            last = now

            const progress = Math.min(1, elapsed / DURATION)
            const eased = progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2
            const t = field.start + (field.end - field.start) * (0.12 * progress + 0.88 * eased)
            const fire = progress < 0.8 ? 1 : Math.max(0, 1 - (progress - 0.8) / 0.2)

            drawBurn(context, field, image, t, fire, now, paper)

            // Llamas y chispas nacen en puntos del frente
            if (fire > 0.05)
            {
                for (let attempt = 0; attempt < 260 && particles.length < 240; attempt++)
                {
                    const index = Math.floor(next() * field.values.length)
                    const d = t - field.values[index]
                    if (d < -0.004 || d > GLOW * 1.5)
                        continue

                    const x = offsetX + (index % field.width) * scale
                    const y = offsetY + Math.floor(index / field.width) * scale
                    const roll = next()

                    if (roll < 0.55 * fire)
                        particles.push({ kind: 'flame', x, y, vx: (next() - 0.5) * 18, vy: -60 - next() * 110, age: 0, life: 0.3 + next() * 0.45, size: 7 + next() * 12 })
                    else if (roll < 0.8)
                        particles.push({ kind: 'spark', x, y, vx: (next() - 0.5) * 50, vy: -70 - next() * 160, age: 0, life: 0.7 + next() * 1.1, size: 1 + next() * 1.6 })
                    else if (roll < 0.86)
                        particles.push({ kind: 'smoke', x, y, vx: (next() - 0.5) * 14, vy: -25 - next() * 35, age: 0, life: 1.4 + next() * 1.2, size: 18 + next() * 26 })
                }
            }

            for (let i = particles.length - 1; i >= 0; i--)
            {
                const p = particles[i]
                p.age += dt
                if (p.age >= p.life)
                {
                    particles.splice(i, 1)
                    continue
                }
                p.x += (p.vx + Math.sin((p.age + i) * 6) * (p.kind === 'spark' ? 22 : 8)) * dt
                p.y += p.vy * dt
            }

            drawParticles(effectsContext, particles, sprites)

            if (progress >= 1 && !finished)
            {
                finished = true
                onDoneRef.current()
            }

            if (!finished || particles.length > 0)
                frame = requestAnimationFrame(tick)
            else
                effectsContext.clearRect(0, 0, effects.width, effects.height)
        }

        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [isLit])

    return (
        <>
            <canvas ref={burnRef} className="pointer-events-none absolute inset-0 z-10 size-full rounded-[inherit]" aria-hidden="true" />
            <canvas
                ref={effectsRef}
                className="pointer-events-none absolute -top-[38%] -left-[12%] z-40 h-[144%] w-[124%]"
                aria-hidden="true"
            />
        </>
    )
}
