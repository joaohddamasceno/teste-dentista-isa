import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { services, whatsappLink } from '../data/clinic.js'

export default function Services() {
  return (
    <section id="servicos" className="bg-sand/50 py-24 lg:py-36">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Serviços</p>
          <span className="rule mt-5 mb-7" />
          <h2 className="display text-[clamp(2rem,4.2vw,3.1rem)]">O que é feito no consultório</h2>
          <p className="mt-6 text-pretty text-lg text-muted">
            Odontologia estética e restauradora, do básico bem-feito ao detalhe que muda o sorriso.
            Se o seu caso não estiver na lista, mande uma mensagem e pergunte.
          </p>
        </Reveal>

        {/* Grade de fios: a primeira célula ocupa dois quadrantes e ancora o bloco */}
        <div className="mt-14 grid gap-px border border-petrol/12 bg-petrol/12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal
              key={service.title}
              delay={(i % 4) * 0.06}
              className={service.featured ? 'sm:col-span-2' : ''}
            >
              <article
                className={`h-full px-7 py-9 transition-colors duration-300 ${
                  service.featured
                    ? 'bg-sage-50 hover:bg-sage-50'
                    : 'bg-bone hover:bg-sage-50'
                }`}
              >
                <span className="font-display text-sm text-clay" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3
                  className={`mt-3 font-display text-petrol ${
                    service.featured ? 'text-[clamp(1.7rem,3vw,2.2rem)]' : 'text-2xl'
                  }`}
                >
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md text-[0.95rem] text-pretty text-muted">
                  {service.text}
                </p>
                {service.featured && (
                  <a href="#como-trabalho" className="link-arrow mt-6 inline-flex">
                    Ver o passo a passo
                    <ArrowRight size={17} strokeWidth={1.8} />
                  </a>
                )}
              </article>
            </Reveal>
          ))}

          {/* Última célula vira CTA, em vez de sobrar um buraco na grade */}
          <Reveal delay={0.18}>
            <div className="flex h-full flex-col justify-between gap-6 bg-petrol px-7 py-9 text-bone">
              <p className="font-display text-2xl leading-snug">Não achou o seu tratamento?</p>
              <a
                href={whatsappLink(
                  'Olá! Gostaria de tirar uma dúvida sobre um tratamento com a Dra. Isabel Lopes.',
                )}
                target="_blank"
                rel="noopener"
                className="link-arrow self-start !border-clay-300/40 !text-clay-300 hover:!border-clay-300"
              >
                Perguntar no WhatsApp
                <ArrowRight size={17} strokeWidth={1.8} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
