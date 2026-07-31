import { Star } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { WhatsAppIcon } from './Logo.jsx'
import { photo } from '../lib/images.js'
import { clinic, whatsappLink } from '../data/clinic.js'

const ticker = [
  'Restaurações estéticas',
  'Facetas',
  'Clareamento',
  'Coroas',
  'Blocos',
  'Próteses',
  'Limpeza',
  'Dentaduras',
]

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-0 lg:pt-40">
      {/* Campo de cor deslocado à direita — quebra a simetria da dobra */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 hidden h-[78%] w-[42%] bg-sage-50 lg:block"
      />

      <div className="shell relative grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6 lg:pb-24">
          <p className="eyebrow">Dentística · Flamengo, Rio de Janeiro</p>

          <h1 className="display mt-6 text-[clamp(2.6rem,6.4vw,4.5rem)]">
            Dentística de <em>precisão</em>, no coração do Flamengo.
          </h1>

          <p className="mt-7 max-w-lg text-pretty text-lg text-muted">
            {clinic.credentials}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className="btn btn--solid px-7 py-4"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar pelo WhatsApp
            </a>
            <a href="#como-trabalho" className="btn btn--ghost px-7 py-4">
              Conhecer o trabalho
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-petrol/12 pt-6">
            <p
              className="flex items-center gap-2 text-sm text-petrol"
              aria-label={`Nota ${clinic.rating.value} de 5 no Google, com ${clinic.rating.count} avaliações`}
            >
              <span className="flex gap-0.5 text-clay" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span>
                <strong className="font-semibold">{clinic.rating.value}</strong> no Google ·{' '}
                {clinic.rating.count} avaliações
              </span>
            </p>
            <p className="text-sm text-muted">{clinic.neighborhoods.join(' · ')}</p>
          </div>
        </Reveal>

        {/* Retrato em arco, vazando para fora do campo verde */}
        <Reveal delay={0.15} className="relative lg:col-span-6 lg:-mr-6 lg:pl-10">
          {/*
            Capa: a foto de corpo inteiro. Como o rosto fica no terço superior
            dela, o recorte é alinhado ao topo e o arco ficou em 8rem — em 14rem
            a curva passava por cima da cabeça.
          */}
          <figure className="frame aspect-4/5 rounded-t-[8rem] rounded-b-card">
            <img
              src={photo('dra-isabel-casual')}
              alt="Dra. Isabel Lopes, cirurgiã-dentista especialista em Dentística, sorrindo"
              className="[object-position:50%_15%]"
              width="880"
              height="1100"
              fetchPriority="high"
            />
          </figure>

          <figcaption className="absolute -left-2 bottom-8 hidden bg-cream px-6 py-4 shadow-[0_18px_40px_-24px_rgba(22,51,47,0.5)] sm:block lg:-left-6">
            <span className="block text-[0.66rem] uppercase tracking-[0.2em] text-muted">
              Consultório
            </span>
            <span className="mt-1 block font-display text-xl text-petrol">Largo do Machado</span>
          </figcaption>
        </Reveal>
      </div>

      {/* Índice tipográfico de procedimentos, no lugar de um sub-hero genérico */}
      <div
        aria-hidden="true"
        className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-petrol/12 bg-sand/60 px-6 py-4 text-[0.72rem] uppercase tracking-[0.22em] text-petrol lg:mt-24 lg:justify-center"
      >
        {ticker.map((item) => (
          <span key={item} className="whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}
