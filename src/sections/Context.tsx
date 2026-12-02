import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { SectionTransition } from "../components/ui/SectionTransition";
import { ENVIRONMENT } from "../data/report";

const EnvironmentViewer = lazy(() => import("../three/components/EnvironmentViewer"));

const ENGRAVING_FADE = [
    "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
    "linear-gradient(to bottom, black 65%, transparent 100%)",
].join(", ");

const paragraphs = ENVIRONMENT.flatMap((block) => (block.kind === "p" ? [block.text] : []));
const quotes = ENVIRONMENT.flatMap((block) => (block.kind === "quote" ? [block] : []));

export function Context()
{
    const viewer = useRef<HTMLDivElement>(null);
    const [readyToLoad, setReadyToLoad] = useState(false);

    useEffect(() =>
    {
        const element = viewer.current;
        if (!element)
            return;

        const observer = new IntersectionObserver(([entry]) =>
        {
            if (!entry.isIntersecting)
                return;

            setReadyToLoad(true);
            observer.disconnect();
        }, { rootMargin: "600px 0px" });

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="entorno" aria-label="Entorno del Renacimiento" className="scroll-mt-16">
            <div className="relative overflow-hidden bg-cream text-ink">
                <div className="mx-auto max-w-[1400px] px-6 pt-20 lg:px-14 lg:pt-24">
                    <SectionTransition numeral="II" title="Entorno del Renacimiento" tone="light" className="mb-14" />
                    <header>
                        <h2 className="font-display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.05]">
                            Ciudades, comercio y <span className="text-accent italic">poder</span>
                        </h2>
                        <span className="mt-7 block h-0.5 w-20 bg-accent" />
                    </header>

                    <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-20">
                        <div className="max-w-2xl space-y-5 text-[clamp(1.05rem,1.15vw,1.2rem)] leading-relaxed text-ink/85">
                            {paragraphs.map((text, index) => (
                                <p
                                    key={index}
                                    className={index === 0
                                        ? 'first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[3.4em] first-letter:leading-[0.8] first-letter:text-accent'
                                        : undefined}
                                >
                                    {text}
                                </p>
                            ))}
                        </div>

                        <aside className="self-start border-l-2 border-accent/70 pl-8 lg:pl-10">
                            {quotes.map((quote, index) => (
                                <figure key={quote.cite} className={index > 0 ? 'mt-7 border-t border-accent/20 pt-7' : undefined}>
                                    <blockquote className="font-display text-[clamp(1.1rem,1.3vw,1.3rem)] leading-snug text-ink/90 italic">
                                        “{quote.text}”
                                    </blockquote>
                                    <figcaption className="mt-4 text-[0.78rem] font-semibold tracking-[0.14em] text-accent uppercase">
                                        {quote.cite}
                                    </figcaption>
                                </figure>
                            ))}
                        </aside>
                    </div>
                </div>

                <img
                    src="/images/environment/florencia_grabado.webp"
                    alt="Grabado panorámico de Florencia con la cúpula de la catedral, el Palazzo Vecchio y el río Arno"
                    loading="lazy"
                    style={{ maskImage: ENGRAVING_FADE, WebkitMaskImage: ENGRAVING_FADE, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
                    className="pointer-events-none mt-6 block h-[clamp(14rem,32vw,32rem)] w-full object-cover object-top opacity-90 select-none lg:-mt-16"
                />
            </div>

            {/* B. Exploración de Florencia y Roma */}
            <div ref={viewer} className="min-h-[calc(100svh-4rem)] bg-night-soft">
                {readyToLoad && (
                    <Suspense fallback={<p className="p-6 text-cream-muted" role="status">Preparando la maqueta…</p>}>
                        <EnvironmentViewer />
                    </Suspense>
                )}
            </div>
        </section>
    );
}
