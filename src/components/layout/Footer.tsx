import { REFERENCES } from '../../data/references'

export function Footer()
{
    return (
        <footer id="referencias" className="relative border-t border-line bg-night py-20 text-cream">
            <div className="mx-auto max-w-[1600px] px-6 lg:px-14">
                <p className="text-sm font-medium tracking-[0.3em] text-gold uppercase">X · Referencias</p>
                <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,3.2rem)] leading-[1.05]">
                    Referencias bibliográficas
                </h2>

                <ul className="mt-10 grid gap-x-14 gap-y-5 md:grid-cols-2">
                    {REFERENCES.map((reference) => (
                        <li
                            key={reference.id}
                            className="pl-8 -indent-8 text-[1.0125rem] leading-relaxed text-cream-muted"
                        >
                            <span className="text-cream">{reference.author}</span> {reference.rest}{' '}
                            <i>{reference.title}</i>
                            {/^[,.]/.test(reference.after) ? '' : ' '}
                            {reference.after}
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}
