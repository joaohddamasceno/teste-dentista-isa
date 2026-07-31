import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

/**
 * Dois modos de build:
 *
 * - `npm run build`      saída normal em `dist/`, com JS, CSS e imagens em
 *                        arquivos separados. É esta que vai para a Vercel ou
 *                        Netlify, porque o navegador baixa só o que precisa.
 *
 * - `npm run build:unico` gera UM único `index.html` em `dist-unico/`, com
 *                        JavaScript, CSS e todas as fotos embutidos como data
 *                        URI. Abre com dois cliques, funciona offline e dá para
 *                        mandar por WhatsApp. Fica bem mais pesado, e o mapa do
 *                        Google e o embed do Instagram continuam precisando de
 *                        internet, porque são conteúdo de terceiros.
 *
 * O `assetsInlineLimit` alto é o que faz as imagens virarem data URI em vez de
 * arquivo separado. No modo normal ele fica no padrão do Vite (4 kB).
 */
export default defineConfig(({ mode }) => {
  const arquivoUnico = mode === 'unico'

  return {
    /*
     * Caminhos relativos (`./assets/...`) em vez de absolutos (`/assets/...`).
     * Com caminho absoluto, a pasta `dist` só funciona servida a partir da raiz
     * de um domínio: aberta direto do disco, o navegador procura os assets na
     * raiz do sistema de arquivos e a página vem branca. Relativo funciona nos
     * dois casos, e a Vercel e a Netlify servem igual.
     */
    base: './',
    plugins: [react(), tailwindcss(), ...(arquivoUnico ? [viteSingleFile()] : [])],
    build: arquivoUnico
      ? {
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          // O arquivo passa de 500 kB por construção; o aviso não ajuda aqui.
          chunkSizeWarningLimit: 10_000,
        }
      : {},
  }
})
