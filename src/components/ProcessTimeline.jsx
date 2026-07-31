import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal.jsx'
import { photo } from '../lib/images.js'
import { useFramesOk } from '../lib/useFramesOk.js'
import { processSteps } from '../data/clinic.js'

/**
 * "Como eu trabalho" — as 8 etapas de uma restauração estética.
 *
 * Decisões que fazem esta seção parecer documental e não carrossel de estoque:
 *
 * - A régua de etapas é uma lista de números em fio, não bolinhas coloridas
 *   com barra de progresso. Lê-se como índice de revista.
 * - Uma imagem por etapa. Os arquivos originais trazem duas etapas empilhadas
 *   (foi assim que a Dra. Isabel documentou), e o script de tratamento divide
 *   cada um em `-topo` e `-base` antes de o site usá-los.
 * - Cada etapa tem o termo técnico E a tradução para quem nunca ouviu falar em
 *   "concha palatina". A credibilidade vem do termo; a confiança, da tradução.
 *
 * Teclado: as etapas são um grupo de tabs com navegação por setas, como manda
 * o padrão WAI-ARIA — seta esquerda/direita ou cima/baixo, Home e End.
 */
/**
 * Troca de conteúdo com fade. Com `ativo=false` renderiza direto, sem
 * AnimatePresence — o conteúdo aparece na hora, sem depender de frame nenhum.
 */
function Fade({ ativo, chave, desliza = false, children }) {
  if (!ativo) return <div>{children}</div>

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={chave}
        initial={{ opacity: 0, y: desliza ? 10 : 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: desliza ? -10 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export default function ProcessTimeline() {
  const [ativo, setAtivo] = useState(0)
  const prefereEstatico = useReducedMotion()
  const framesOk = useFramesOk()
  const refs = useRef([])
  const baseId = useId()

  const passo = processSteps[ativo]

  /**
   * Sem animação, a troca de etapa é instantânea. Isso não é só preferência:
   * `AnimatePresence mode="wait"` espera a saída terminar antes de montar a
   * entrada, e se o navegador não estiver desenhando frames essa saída nunca
   * termina — o painel congelaria na etapa anterior enquanto a régua já mostra
   * outra selecionada. Melhor trocar seco do que mostrar informação errada.
   */
  const animar = !prefereEstatico && framesOk

  function onKeyDown(e) {
    const mapa = {
      ArrowRight: ativo + 1,
      ArrowDown: ativo + 1,
      ArrowLeft: ativo - 1,
      ArrowUp: ativo - 1,
      Home: 0,
      End: processSteps.length - 1,
    }
    const alvo = mapa[e.key]
    if (alvo === undefined) return

    e.preventDefault()
    const i = Math.max(0, Math.min(processSteps.length - 1, alvo))
    setAtivo(i)
    refs.current[i]?.focus()
  }

  return (
    <section id="como-trabalho" className="bg-cream py-24 lg:py-36">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Como eu trabalho</p>
          <span className="rule mt-5 mb-7" />
          <h2 className="display text-[clamp(2rem,4.2vw,3.1rem)]">
            Nove etapas até o dente <em>desaparecer</em> no sorriso
          </h2>
          <p className="mt-6 text-pretty text-lg text-muted">
            Uma restauração estética não é tapar o buraco. É reconstruir o dente em camadas, cada
            uma imitando um tecido diferente. Percorra as etapas de um caso real, do teste de cor
            ao resultado.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Régua de etapas */}
          <div
            role="tablist"
            aria-label="Etapas de uma restauração estética"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
          >
            {processSteps.map((item, i) => {
              const selecionado = i === ativo
              return (
                <button
                  key={item.n}
                  ref={(el) => (refs.current[i] = el)}
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selecionado}
                  aria-controls={`${baseId}-painel`}
                  tabIndex={selecionado ? 0 : -1}
                  onClick={() => setAtivo(i)}
                  className={`group relative flex shrink-0 items-center gap-4 border-petrol/12 px-4 py-4 text-left transition-colors duration-300 lg:w-full lg:shrink lg:border-b lg:px-2 ${
                    selecionado ? 'lg:bg-transparent' : 'hover:bg-petrol/4'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-display text-sm transition-colors duration-300 ${
                      selecionado
                        ? 'border-clay bg-clay text-white'
                        : 'border-petrol/25 text-muted group-hover:border-clay/60'
                    }`}
                  >
                    {item.n}
                  </span>
                  <span
                    className={`whitespace-nowrap font-display text-lg transition-colors duration-300 lg:whitespace-normal ${
                      selecionado ? 'text-petrol' : 'text-muted'
                    }`}
                  >
                    {item.title}
                  </span>
                  {selecionado && animar && (
                    <motion.span
                      layoutId={`${baseId}-marcador`}
                      aria-hidden="true"
                      className="absolute inset-y-2 -left-1 hidden w-0.5 bg-clay lg:block"
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Painel da etapa */}
          <div
            role="tabpanel"
            id={`${baseId}-painel`}
            aria-labelledby={`${baseId}-tab-${ativo}`}
            tabIndex={0}
            className="lg:col-span-8"
          >
            <div className="grid gap-8 sm:grid-cols-2 sm:items-center">
              {/*
                Uma imagem por etapa, na proporção natural dela. Sem altura
                fixa: as fotos vêm com a legenda da etapa impressa perto da
                borda de baixo, e qualquer recorte para caber num quadro de
                proporção fixa cortaria esse texto.
              */}
              <div className="frame">
                <Fade ativo={animar} chave={passo.photo}>
                  <img
                    src={photo(passo.photo)}
                    alt={`Etapa ${passo.n} de uma restauração estética: ${passo.title}, ${passo.technical}`}
                    className="block h-auto w-full object-contain"
                    loading="lazy"
                  />
                </Fade>
              </div>

              <Fade ativo={animar} chave={passo.n} desliza>
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-clay">
                  Etapa {passo.n} de {processSteps.length}
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-tight text-petrol">
                  {passo.title}
                </h3>
                <p className="mt-2 text-sm italic text-muted">{passo.technical}</p>
                <p className="mt-5 text-pretty leading-relaxed text-ink">{passo.plain}</p>
              </Fade>
            </div>

            {/*
              Navegação sequencial, para quem quer só ir passando.
              Na primeira e na última etapa o botão fica `invisible` em vez de
              cinza: um controle morto e ilegível não ajuda ninguém, e
              `visibility: hidden` ainda o tira da tabulação e do leitor de tela,
              preservando o espaço para a linha não dançar.
            */}
            <div className="mt-8 flex items-center justify-between border-t border-petrol/12 pt-5">
              <button
                type="button"
                onClick={() => setAtivo((i) => Math.max(0, i - 1))}
                disabled={ativo === 0}
                className="text-sm text-petrol transition-colors hover:text-clay disabled:invisible"
              >
                ← Etapa anterior
              </button>
              <button
                type="button"
                onClick={() => setAtivo((i) => Math.min(processSteps.length - 1, i + 1))}
                disabled={ativo === processSteps.length - 1}
                className="text-sm text-petrol transition-colors hover:text-clay disabled:invisible"
              >
                Próxima etapa →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
