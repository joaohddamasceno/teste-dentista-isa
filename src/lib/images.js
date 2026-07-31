/**
 * Resolução de fotos com fallback automático.
 *
 * Salve a foto real em `src/assets/` com o nome esperado e ela substitui o
 * placeholder sozinha — nenhum componente precisa ser editado. Enquanto o
 * arquivo não existir, entra o placeholder SVG neutro de
 * `src/assets/placeholders/`.
 *
 * Nomes esperados (veja o README):
 *   dra-isabel-perfil · dra-isabel-casual
 *   caso-diastema-mensagem · caso-final-sorriso
 *   procedimento-01-mapeamento-isolamento · procedimento-02-condicionamento-concha
 *   procedimento-03-dentina-mamelos · procedimento-04-esmalte-acabamento
 *
 * O script `scripts/limpar_overlays.py` também gera, para os casos,
 * `<nome>-antes` e `<nome>-depois` — as metades que alimentam o
 * "arraste para comparar".
 */

const realPhotos = import.meta.glob('../assets/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,avif}', {
  eager: true,
  import: 'default',
})

const placeholders = import.meta.glob('../assets/placeholders/*.svg', {
  eager: true,
  import: 'default',
})

/** '../assets/dra-isabel-perfil.jpg' -> 'dra-isabel-perfil' */
function byBasename(modules) {
  return Object.fromEntries(
    Object.entries(modules).map(([path, url]) => [
      path
        .split('/')
        .pop()
        .replace(/\.[^.]+$/, '')
        .toLowerCase(),
      url,
    ]),
  )
}

const real = byBasename(realPhotos)
const fallback = byBasename(placeholders)

/** URL da foto real, ou do placeholder equivalente enquanto ela não existir. */
export function photo(name) {
  const key = name.toLowerCase()
  return real[key] ?? fallback[key] ?? fallback['generico']
}

/** true enquanto a foto real ainda não foi adicionada. */
export function isPlaceholder(name) {
  return !real[name.toLowerCase()]
}

/**
 * Metades antes/depois de um caso, geradas pelo script Python.
 * Devolve `null` quando elas ainda não existem — aí o componente de comparação
 * mostra a composição inteira em vez de quebrar.
 */
export function beforeAfter(name) {
  const antes = real[`${name}-antes`.toLowerCase()]
  const depois = real[`${name}-depois`.toLowerCase()]
  return antes && depois ? { antes, depois } : null
}
