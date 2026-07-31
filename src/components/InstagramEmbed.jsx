import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { InstagramIcon } from './Logo.jsx'

const EMBED_SCRIPT = 'https://www.instagram.com/embed.js'

/** Carrega o embed.js uma única vez, mesmo com vários embeds na página. */
let scriptPromise = null
function carregarEmbedScript() {
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve, reject) => {
    if (window.instgrm?.Embeds) return resolve()

    const existente = document.querySelector(`script[src="${EMBED_SCRIPT}"]`)
    if (existente) {
      existente.addEventListener('load', resolve)
      existente.addEventListener('error', reject)
      return
    }

    const script = document.createElement('script')
    script.src = EMBED_SCRIPT
    script.async = true
    script.onload = resolve
    script.onerror = reject
    document.body.appendChild(script)
  })

  return scriptPromise
}

/**
 * Embed oficial do Instagram (`blockquote.instagram-media` + embed.js), que é o
 * caminho suportado por eles. Serve tanto para Reel quanto para post.
 *
 * Três decisões que importam:
 *
 * 1. O script só é baixado quando a pessoa clica. Antes disso fica um pôster
 *    leve. Assim o site não puxa os scripts nem os cookies do Instagram em toda
 *    visita, o que pesa no celular em rede móvel.
 * 2. Se o embed.js não carregar (bloqueador de anúncios, rede corporativa), o
 *    componente volta para um card com botão que abre o post no Instagram.
 *    Ninguém fica olhando para um quadrado vazio.
 * 3. O timeout de 6s cobre o pior caso: script carrega, mas o Instagram não
 *    troca o blockquote por um iframe. Sem ele, ficaria um retângulo em branco
 *    para sempre.
 */
export default function InstagramEmbed({
  url,
  posterSrc,
  rotulo = 'Ver no Instagram',
  rotuloCarregar = 'Assistir ao vídeo',
  descricaoAcessivel,
  aspecto = 'aspect-9/16',
}) {
  const [estado, setEstado] = useState('poster') // poster | carregando | pronto | falhou
  const blockquoteRef = useRef(null)

  useEffect(() => {
    if (estado !== 'carregando') return

    let cancelado = false
    const timeout = setTimeout(() => {
      if (!cancelado) setEstado((s) => (s === 'carregando' ? 'falhou' : s))
    }, 6000)

    carregarEmbedScript()
      .then(() => {
        if (cancelado) return
        window.instgrm?.Embeds?.process()

        // O Instagram troca o blockquote por um iframe quando dá certo.
        const observer = new MutationObserver(() => {
          if (blockquoteRef.current?.parentElement?.querySelector('iframe')) {
            observer.disconnect()
            if (!cancelado) setEstado('pronto')
          }
        })
        if (blockquoteRef.current?.parentElement) {
          observer.observe(blockquoteRef.current.parentElement, { childList: true, subtree: true })
        }
      })
      .catch(() => {
        if (!cancelado) setEstado('falhou')
      })

    return () => {
      cancelado = true
      clearTimeout(timeout)
    }
  }, [estado])

  if (estado === 'carregando' || estado === 'pronto') {
    return (
      <div className="overflow-hidden bg-petrol-700 [&_iframe]:!m-0 [&_iframe]:!min-w-full">
        <blockquote
          ref={blockquoteRef}
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          style={{ background: '#fff', border: 0, margin: 0, padding: 0, width: '100%' }}
        >
          <a href={url} target="_blank" rel="noopener">
            Ver esta publicação no Instagram
          </a>
        </blockquote>

        {estado === 'carregando' && (
          <p className="px-6 py-10 text-center text-sm text-sage-200">
            Carregando a publicação do Instagram…
          </p>
        )}
      </div>
    )
  }

  const falhou = estado === 'falhou'
  const estilo = `group relative block w-full cursor-pointer bg-petrol-700 ${aspecto}`

  const conteudo = (
    <>
      {posterSrc && (
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-95"
          loading="lazy"
        />
      )}
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-petrol/45">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-bone text-petrol transition-transform duration-300 group-hover:scale-108">
          {falhou ? (
            <InstagramIcon className="h-6 w-6" />
          ) : (
            <Play size={24} fill="currentColor" strokeWidth={0} className="ml-1" />
          )}
        </span>
        <span className="px-6 text-center text-[0.7rem] uppercase tracking-[0.2em] text-bone">
          {falhou ? rotulo : rotuloCarregar}
        </span>
      </span>
    </>
  )

  // Quando o embed falha, o pôster deixa de ser botão e vira link para o post.
  if (falhou) {
    return (
      <a href={url} target="_blank" rel="noopener" className={estilo}>
        <span className="sr-only">{descricaoAcessivel}</span>
        {conteudo}
      </a>
    )
  }

  return (
    <button type="button" onClick={() => setEstado('carregando')} className={estilo}>
      <span className="sr-only">{descricaoAcessivel}</span>
      {conteudo}
    </button>
  )
}
