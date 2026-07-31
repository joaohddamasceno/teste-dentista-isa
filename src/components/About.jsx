import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { photo } from '../lib/images.js'
import { clinic } from '../data/clinic.js'

const facts = [
  {
    label: 'Avaliação no Google',
    value: `${clinic.rating.value} ★ · ${clinic.rating.count} avaliações`,
  },
  { label: 'Regiões atendidas', value: clinic.neighborhoods.join(', ') },
]

export default function About() {
  return (
    <section id="sobre" className="py-24 lg:py-36">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Colagem assimétrica: o retrato menor invade a foto grande pelo canto */}
        <div className="relative lg:col-span-5 lg:pb-16">
          {/*
            Retrato como foto principal da seção: é ele que fica ao lado de
            "Uma dentista, um consultório e tempo para explicar cada etapa".
            A foto já vem centralizada no rosto, então o recorte padrão serve.
          */}
          <Reveal>
            <figure className="frame aspect-4/5 rounded-card">
              <img
                src={photo('dra-isabel-perfil')}
                alt="Dra. Isabel Lopes, dentista especialista em Dentística"
                width="1065"
                height="1477"
                loading="lazy"
              />
            </figure>
          </Reveal>

          <Reveal delay={0.15}>
            <figure className="frame absolute -right-4 bottom-0 aspect-square w-36 rounded-card border-4 border-bone sm:w-44 lg:-right-12 lg:w-48">
              <img
                src={photo('dra-isabel-casual')}
                alt="Dra. Isabel Lopes sorrindo, em retrato informal e ambiente claro"
                className="object-top"
                width="880"
                height="880"
                loading="lazy"
              />
            </figure>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">Sobre a Dra. Isabel</p>
          <span className="rule mt-5 mb-7" />

          <h2 className="display text-[clamp(2rem,4.2vw,3.1rem)]">
            Uma dentista, um consultório e tempo para explicar cada etapa.
          </h2>

          <div className="mt-8 space-y-5 text-pretty text-muted">
            <p className="text-lg text-ink">{clinic.credentials}</p>
            <p>
              A Dentística é a área da odontologia que cuida da estética e da recuperação do dente:
              restaurações, facetas, clareamento, coroas e próteses. É onde a Isabel escolheu se
              aprofundar, primeiro na especialização pela UERJ e agora no mestrado.
            </p>
            <p>
              O consultório fica no Largo do Machado, no Flamengo, e recebe pacientes também de
              Botafogo. É um atendimento de porta pequena: uma pessoa por vez, avaliação conversada
              antes de qualquer procedimento e um plano de tratamento que cabe na boca e no bolso de
              quem está na cadeira.
            </p>
            <p>
              Nada disso é frase de folheto. É o que está escrito nas avaliações do Google, onde o
              consultório mantém <strong className="font-semibold text-ink">nota 5,0</strong>:
              clareza na explicação, atenção e mão leve.
            </p>
          </div>

          <ul className="mt-10 border-t border-petrol/12">
            {clinic.credentialItems.map((item) => (
              <li
                key={item.title}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-petrol/12 py-4"
              >
                <span className="font-display text-lg text-petrol">{item.title}</span>
                <span className="text-[0.7rem] uppercase tracking-[0.18em] text-clay">
                  {item.place}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-8 grid gap-px overflow-hidden border border-petrol/12 bg-petrol/12 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-cream px-5 py-5">
                <dt className="text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-display text-lg leading-snug text-petrol">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={clinic.instagram.url}
            target="_blank"
            rel="noopener"
            className="link-arrow mt-8 inline-flex"
          >
            Acompanhar no Instagram {clinic.instagram.handle}
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
