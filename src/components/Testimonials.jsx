import { Star } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { clinic, testimonials } from '../data/clinic.js'

/** Deslocamento vertical alternado — a grade não fica alinhada como tabela. */
const offsets = ['lg:mt-0', 'lg:mt-14', 'lg:mt-6', 'lg:mt-20']

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 lg:py-36">
      <div className="shell">
        <Reveal className="flex flex-col gap-8 border-b border-petrol/12 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Depoimentos</p>
            <span className="rule mt-5 mb-7" />
            <h2 className="display text-[clamp(2rem,4.2vw,3.1rem)]">
              O que as pacientes escreveram
            </h2>
          </div>

          <p
            className="flex shrink-0 items-center gap-3 text-petrol"
            aria-label={`Nota ${clinic.rating.value} de 5 no Google, com ${clinic.rating.count} avaliações`}
          >
            <span className="flex gap-1 text-clay" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={19} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className="text-sm">
              <strong className="font-display text-2xl">{clinic.rating.value}</strong> ·{' '}
              {clinic.rating.count} avaliações no Google
            </span>
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {testimonials.map((item, i) => (
            <Reveal as="li" key={item.quote} delay={i * 0.08} className={offsets[i] ?? ''}>
              <figure className="flex h-full flex-col justify-between gap-6 border-t-2 border-sage bg-cream px-7 py-8">
                <blockquote>
                  <span
                    aria-hidden="true"
                    className="block font-display text-5xl leading-none text-sage"
                  >
                    “
                  </span>
                  <p className="mt-2 text-pretty text-[1.02rem] leading-relaxed text-ink">
                    {item.quote}
                  </p>
                </blockquote>
                <figcaption className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                  <span className="text-clay" aria-hidden="true">
                    ★★★★★
                  </span>
                  {item.source}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
