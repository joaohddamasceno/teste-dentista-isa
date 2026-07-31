# Dra. Isabel Lopes · Dentística

Site institucional (single page) da Dra. Isabel Lopes — Dentista e Especialista
em Dentística / UERJ, Mestranda em Dentística / SLMandic, CRO-RJ 54494.
Consultório no Largo do Machado, Flamengo, Rio de Janeiro.

Site estático, sem backend: o agendamento acontece por link direto de WhatsApp
(`wa.me`) com a mensagem já escrita.

---

## Rodando o projeto

Requisitos: **Node.js 20+**.

```bash
npm install
```

```bash
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

```bash
npm run build
```

```bash
npm run preview
```

---

## As 8 imagens: onde colocar e como tratar

### Passo 1 — salvar os arquivos

Salve tudo em **`src/assets/`**, com estes nomes exatos:

| Arquivo                                       | Onde aparece                                  | Proporção ideal |
| --------------------------------------------- | --------------------------------------------- | --------------- |
| `dra-isabel-casual.jpg`                       | **capa do hero**, avatar do header e inset do Sobre | retrato       |
| `dra-isabel-perfil.jpg`                       | **foto principal do Sobre** e capa do vídeo   | retrato 4:5     |
| `caso-diastema-mensagem.jpg`                  | Casos reais (comparador)                      | retrato         |
| `caso-final-sorriso.jpg`                      | Casos reais (comparador)                      | retrato         |
| `procedimento-01-mapeamento-isolamento.jpg`   | timeline, etapas 1 e 2                        | retrato         |
| `procedimento-02-condicionamento-concha.jpg`  | timeline, etapas 3 e 4                        | retrato         |
| `procedimento-03-dentina-mamelos.jpg`         | timeline, etapas 5 e 6                        | retrato         |
| `procedimento-04-esmalte-acabamento.jpg`      | timeline, etapas 7 e 8                        | retrato         |

Extensões aceitas: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`. Enquanto um
arquivo não existir, entra o placeholder SVG equivalente — nenhum componente
precisa ser editado (`src/lib/images.js` faz a troca por nome).

### Passo 2 — rodar o script de tratamento

**Antes do build final**, remova os elementos de UI do Instagram:

```bash
pip install Pillow
```

```bash
python scripts/limpar_overlays.py
```

O script faz três coisas:

1. **Apaga os selos do Instagram** — contador de slide ("3/6", "4/6"), ícone de
   mudo e ícone de perfil — cobrindo cada canto com a cor da vizinhança
   imediata e suavizando a emenda.
2. **Divide os dois casos** (`caso-diastema-mensagem` e `caso-final-sorriso`)
   em `-antes` e `-depois`. São essas metades que alimentam o "arraste para
   comparar" da seção Casos reais. Sem elas, o componente mostra a composição
   inteira — funciona, mas sem o arraste.
3. **Redimensiona para 1600px e comprime**, para o site não carregar fotos de
   4 MB direto do celular.

O que ele **nunca** toca: o texto explicativo das etapas ("1. mapeamento
cromático", "concha palatina", "final e um sorriso novo") e o balão de mensagem
da paciente. Isso é conteúdo feito pela Dra. Isabel e é o que dá valor à
imagem — por isso o padrão são retoques nos cantos, não corte da foto inteira.

Opções úteis:

```bash
python scripts/limpar_overlays.py --simular
```

```bash
python scripts/limpar_overlays.py --modo cortar
```

`--modo cortar` remove faixas inteiras no topo e na base em vez de remendar os
cantos. Mais agressivo, mas não deixa nenhum remendo visível — vale quando o
selo cai sobre uma área detalhada da foto. Também dá para ajustar o tamanho da
área de canto com `--canto-w` e `--canto-h` (em %).

Os originais vão para `src/assets/_originais/` antes de qualquer alteração. Para
refazer com outros valores, copie o original de volta e rode de novo.

### Autorização de imagem

Foto de sorriso, boca ou rosto de paciente só vai ao ar com autorização por
escrito — exigência do Código de Ética Odontológica (CFO). As seções de casos e
da timeline já trazem a linha "resultados variam de caso para caso", porque
material de divulgação odontológica não pode sugerir garantia de resultado.

---

## O que ainda precisa ser preenchido

Busque por `TODO` no projeto. São dois pontos, ambos no `index.html`:

1. **Domínio** — `canonical`, `og:url`, `og:image` e a `url` do JSON-LD apontam
   para `draisabellopes.com.br`. Troque pelo domínio real antes de publicar.
2. **Imagem de compartilhamento** — coloque uma `og-image.jpg` (1200×630) em
   `public/`. É a miniatura que aparece quando o link é enviado no WhatsApp.

---

## Estrutura

```
index.html                    meta tags, JSON-LD (Schema.org Dentist)
scripts/limpar_overlays.py    tratamento das imagens (Pillow)
src/index.css                 paleta, tipografia e classes de base (Tailwind v4)
src/data/clinic.js            TODO o conteúdo: contato, horários, 8 etapas,
                              casos, serviços, depoimentos
src/lib/images.js             resolução foto real → placeholder
src/lib/useFramesOk.js        detecta se o navegador está desenhando frames
src/components/               Header · Hero · About · VideoIntro ·
                              ProcessTimeline · CaseStudies · Services ·
                              Testimonials · Location · Contact · Footer ·
                              WhatsAppFloat · Logo · Reveal
```

**Todo o texto vive em `src/data/clinic.js`.** Mudou o horário de quinta?
Altere lá e o site inteiro acompanha — inclusive a linha "hoje" destacada na
tabela e o resumo do rodapé. A única duplicação proposital é o JSON-LD do
`index.html`, que precisa ser HTML estático para o Google ler sem executar
JavaScript; ao mudar horário, telefone ou endereço, ajuste os dois lugares.

---

## As seções interativas

### "Como eu trabalho" — `ProcessTimeline`

As 8 etapas de uma restauração estética. Cada etapa traz o **termo técnico** e a
**tradução para quem vai sentar na cadeira** — a credibilidade vem do termo, a
confiança vem da tradução.

Detalhe importante: cada foto do procedimento cobre **duas** etapas, porque foi
assim que a Dra. Isabel documentou o caso. Em vez de recortar as fotos, o
componente mostra a metade certa via `object-position` (campo `half` em
`processSteps`). O mesmo arquivo serve às duas etapas.

Navegação: clique, ou setas do teclado (←/→/↑/↓, Home, End), seguindo o padrão
WAI-ARIA de tabs.

### "Casos reais" — `CaseStudies`

Comparador antes/depois com arraste, construído sobre um `input[type=range]`
invisível. Isso dá, de graça: arraste com mouse, arraste com o dedo, navegação
por setas do teclado e anúncio da posição por leitores de tela. Sair do `range`
para escutar `pointermove` daria o mesmo efeito visual com metade da
acessibilidade.

Depende das metades `-antes` / `-depois` geradas pelo script Python. Sem elas,
mostra a composição inteira em vez de quebrar.

### "Conheça a Dra. Isabel" — `VideoIntro`

Embed oficial do Instagram (`blockquote.instagram-media` + `embed.js`). O script
só é baixado quando a pessoa clica em assistir — antes disso fica um pôster com
a foto dela. Assim o site não puxa os scripts nem os cookies do Instagram em
toda visita, o que importa porque a maioria dos acessos vem do celular.

Se o `embed.js` não carregar (bloqueador de anúncios, rede corporativa) ou o
Instagram não renderizar em 6 segundos, o componente volta sozinho para um card
com o botão "Assistir no Instagram". Ninguém fica olhando para um quadrado
vazio.

---

## Decisões de design

- **Paleta**: verde-petróleo (`#16332F`), off-white osso (`#F4EFE7`), sálvia e
  acento terracota (`#965334`). Sem azul-clínica, sem gradiente roxo/azul.
- **Tipografia**: [Fraunces](https://fonts.google.com/specimen/Fraunces) (serif
  editorial, com o itálico usado como acento nos títulos) + Karla no corpo.
- **Assimetria**: campo de cor deslocado no hero, colagem de duas fotos
  sobrepostas no Sobre, deslocamento vertical alternado nos depoimentos e nos
  casos. Nada é centralizado por padrão.
- **A timeline é um índice de revista**, não um carrossel: régua de números em
  fio, sem bolinhas coloridas nem barra de progresso.
- **Movimento**: fade + 14px de deslocamento na entrada dos blocos. Nada mais.

---

## Acessibilidade

- Link "pular para o conteúdo" antes do header
- Timeline segue o padrão WAI-ARIA de tabs, com navegação por setas
- Comparador antes/depois é operável por teclado e anuncia a posição
- Tabela de horários é `<table>` de verdade, com `<th scope="row">` e `<caption>`
- `alt` descritivo em todas as imagens, incluindo cada etapa do procedimento
- Nota do Google anunciada por extenso (leitores de tela não leem "★★★★★")
- **Contraste**: auditado a 390px, 1024px e 1280px medindo a cor real composta
  em canvas — zero falhas WCAG AA
- Animação nunca esconde conteúdo: `prefers-reduced-motion` e `useFramesOk`
  garantem que o conteúdo apareça mesmo sem animação rodando

---

## Deploy

O build sai em `dist/` e é 100% estático.

**Vercel** — importe o repositório; a detecção automática acerta: framework
`Vite`, build `npm run build`, output `dist`.

**Netlify** — build `npm run build`, publish directory `dist`. Ou arraste a
pasta `dist/` em app.netlify.com/drop.

Como é single page com âncoras, não há rotas e não é preciso configurar
redirect de SPA. **Rode o script de imagens antes do build final.**
