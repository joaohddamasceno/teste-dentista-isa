import { useEffect, useState } from 'react'

/**
 * Diz se o navegador está de fato desenhando frames.
 *
 * Existe por um motivo concreto: quando a página está em aba de segundo plano
 * (ou com renderização suspensa), `requestAnimationFrame` e o
 * IntersectionObserver não disparam. Nesse estado, qualquer animação de entrada
 * fica presa no estado inicial — um bloco com `opacity: 0` nunca aparece, e um
 * `AnimatePresence mode="wait"` nunca troca de conteúdo, deixando o painel
 * mostrando a etapa errada.
 *
 * Animação não pode esconder conteúdo. Quando este hook devolve `false`, os
 * componentes renderizam a versão estática — sem transição, mas correta.
 *
 * Devolve `true` por padrão: só rebaixa para `false` se nenhum frame chegar em
 * 1,2s, para não penalizar quem tem a aba visível.
 */
export function useFramesOk() {
  const [framesOk, setFramesOk] = useState(true)

  useEffect(() => {
    let pintou = false
    const raf = requestAnimationFrame(() => {
      pintou = true
    })
    const timer = setTimeout(() => {
      if (!pintou) setFramesOk(false)
    }, 1200)

    // Se a aba voltar a ficar visível, os frames voltam: reabilita a animação.
    const onVisible = () => {
      if (!document.hidden) setFramesOk(true)
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return framesOk
}
