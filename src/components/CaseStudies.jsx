import { useRef, useState } from 'react'
import { ArrowUpRight, MoveHorizontal } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { beforeAfter, photo } from '../lib/images.js'
import { caseStudies, clinic } from '../data/clinic.js'

/**
 * Comparador antes/depois com arraste.
 *
 * Implementado como um `input[type=range]` invisível por cima do recorte: é
 * arrastável com o mouse, com o dedo E com as setas do teclado, sem nenhum
 * tratamento extra, e leitores de tela anunciam a porcentagem sozinhos. Sair
 * do range para ouvir pointermove daria o mesmo efeito visual com metade da
 * acessibilidade.
 *
 * As metades `-antes` / `-depois` são geradas pelo script Python. Quando não
 * existem, o componente cai para a composição inteira — que já é um antes/depois
 * empilhado e legível por si só.
 */
function Comparador({ caso }) {
  const metades = beforeAfter(caso.photo)
  const [posicao, setPosicao] = useState(50)
  const [arrastando, setArrastando] = useState(false)
  const containerRef = useRef(null)

  if (!metades) {
    return (
      <figure className="frame">
        <img
          src={photo(caso.photo)}
          alt={`${caso.altBefore}. ${caso.altAfter}`}
          className="w-full"
          loading="lazy"
        />
      </figure>
    )
  }

  return (
    <figure className="relative">
      <div
        ref={containerRef}
        className="frame relative select-none overflow-hidden"
        style={{ cursor: arrastando ? 'grabbing' : 'grab' }}
      >
        {/* Depois fica embaixo, ocupando o quadro inteiro e definindo a altura */}
        <img
          src={metades.depois}
          alt={caso.altAfter}
          className="block w-full"
          draggable="false"
          loading="lazy"
        />

        {/* Antes por cima, revelado até a posição do controle */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - posicao}% 0 0)` }}
        >
          <img
            src={metades.antes}
            alt={caso.altBefore}
            className="block h-full w-full object-cover"
            draggable="false"
            loading="lazy"
          />
        </div>

        {/* Linha divisória e alça */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-bone/90 shadow-[0_0_14px_rgba(22,51,47,0.45)]"
          style={{ left: `${posicao}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bone text-petrol shadow-[0_6px_18px_rgba(22,51,47,0.35)]">
            <MoveHorizontal size={19} strokeWidth={1.8} />
          </span>
        </div>

        <span
          aria-hidden="true"
          className="absolute left-3 top-3 bg-petrol/80 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.18em] text-bone"
        >
          Antes
        </span>
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 bg-clay/90 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.18em] text-white"
        >
          Depois
        </span>

        <input
          type="range"
          min="0"
          max="100"
          step="0.5"
          value={posicao}
          onChange={(e) => setPosicao(Number(e.target.value))}
          onPointerDown={() => setArrastando(true)}
          onPointerUp={() => setArrastando(false)}
          onBlur={() => setArrastando(false)}
          aria-label={`Comparar antes e depois: ${caso.title}. Use as setas para mover a divisória.`}
          className="absolute inset-0 h-full w-full cursor-[inherit] appearance-none bg-transparent opacity-0"
        />
      </div>

      <figcaption className="mt-3 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-muted">
        <MoveHorizontal size={14} strokeWidth={1.8} aria-hidden="true" />
        Arraste para comparar
      </figcaption>
    </figure>
  )
}

export default function CaseStudies() {
  return (
    <section id="casos" className="py-24 lg:py-36">
      <div className="shell">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Casos reais</p>
            <span className="rule mt-5 mb-7" />
            <h2 className="display text-[clamp(2rem,4.2vw,3.1rem)]">
              O resultado é não dar para <em>perceber</em>
            </h2>
          </div>
          <a
            href={clinic.instagram.url}
            target="_blank"
            rel="noopener"
            className="link-arrow shrink-0 self-start md:self-end"
          >
            Ver mais no Instagram
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </a>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-10">
          {caseStudies.map((caso, i) => (
            <Reveal key={caso.id} delay={i * 0.1}>
              <article className={i % 2 === 1 ? 'lg:mt-16' : ''}>
                <Comparador caso={caso} />
                <h3 className="mt-6 font-display text-2xl text-petrol">{caso.title}</h3>
                <p className="mt-3 text-pretty text-muted">{caso.text}</p>

                {/* Só os casos que têm post próprio ganham link direto. */}
                {caso.postUrl && (
                  <a
                    href={caso.postUrl}
                    target="_blank"
                    rel="noopener"
                    className="link-arrow mt-5 inline-flex"
                  >
                    Ver este caso no Instagram
                    <ArrowUpRight size={17} strokeWidth={1.8} />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-sm text-muted">
          Casos reais, publicados com autorização das pacientes. Cada caso é único e o resultado
          depende da condição de cada dente. O plano é sempre definido em avaliação.
        </p>
      </div>
    </section>
  )
}
