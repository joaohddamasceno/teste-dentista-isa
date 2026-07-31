/**
 * Fonte única de verdade do site.
 * Nada aqui é inventado: veio da ficha do Google Meu Negócio, do Instagram
 * (@iisalopes) e do material que a própria Dra. Isabel produziu.
 *
 * Ao atualizar telefone, endereço ou horário, altere APENAS este arquivo, e o
 * JSON-LD em index.html, que espelha os mesmos dados para o Google ler sem
 * executar JavaScript.
 *
 * Convenção de escrita: o texto do site não usa travessão. Onde caberia um,
 * use dois pontos, vírgula, parênteses ou uma frase nova.
 */

export const clinic = {
  name: 'Dra. Isabel Lopes',
  tagline: 'Dentística',
  specialty: 'Dentística',
  cro: 'CRO-RJ 54494',

  /** Texto de credenciais: usar literalmente, sem simplificar nem abreviar. */
  credentials:
    'Dentista e Especialista em Dentística / UERJ; Mestranda em Dentística / SLMandic; CRO-RJ 54494',

  /** A mesma informação em partes, para exibição estruturada. */
  credentialItems: [
    { title: 'Dentista e Especialista em Dentística', place: 'UERJ' },
    { title: 'Mestranda em Dentística', place: 'SLMandic' },
    { title: 'Registro profissional', place: 'CRO-RJ 54494' },
  ],

  phone: {
    display: '(21) 99297-8565',
    tel: '+5521992978565',
    whatsapp: '5521992978565',
  },

  instagram: {
    handle: '@iisalopes',
    url: 'https://www.instagram.com/iisalopes',
  },

  /** Reel de apresentação, incorporado pelo embed oficial do Instagram. */
  reel: {
    url: 'https://www.instagram.com/reel/C5WseaWv1Px/',
  },

  /**
   * Post em destaque, com espaço próprio no site.
   *
   * TODO (Dra. Isabel): confirmar o texto de `descricao`. Não é possível ler a
   * legenda de um post do Instagram por fora da plataforma (eles bloqueiam),
   * então o texto abaixo fala do caso de forma geral em vez de repetir a
   * legenda. Ajuste com as palavras dela.
   */
  featuredPost: {
    url: 'https://www.instagram.com/p/DNQv_RWNf2v/',
    eyebrow: 'Publicação em destaque',
    title: 'O caso completo, como foi publicado',
    descricao:
      'A Dra. Isabel documenta os atendimentos no Instagram: o antes, cada etapa e o resultado, com as escolhas técnicas explicadas em linguagem simples. Este é um dos casos, publicado por ela.',
  },

  address: {
    line1: 'Largo do Machado, 54, FlexCenter',
    line2: 'Rua Marquês de Abrantes, Largo do Machado, 142, Lj A',
    line3: 'Flamengo, Rio de Janeiro, RJ, 22221-020',
    mapsQuery: 'Rua Marquês de Abrantes, 142 - Flamengo, Rio de Janeiro - RJ, 22221-020',
  },

  neighborhoods: ['Flamengo', 'Largo do Machado', 'Botafogo'],

  rating: { value: '5,0', count: 7 },

  /** weekday: 0 = domingo (mesmo índice de Date.getDay()) */
  hours: [
    { weekday: 1, label: 'Segunda', time: '9h às 18h' },
    { weekday: 2, label: 'Terça', time: '10h às 19h' },
    { weekday: 3, label: 'Quarta', time: '9h30 às 18h' },
    { weekday: 4, label: 'Quinta', time: '9h às 17h' },
    { weekday: 5, label: 'Sexta', time: '9h às 18h' },
    { weekday: 6, label: 'Sábado', time: '9h às 12h' },
    { weekday: 0, label: 'Domingo', time: 'Fechado', closed: true },
  ],
}

/** Monta um link wa.me com a mensagem já escrita, para a paciente só enviar. */
export function whatsappLink(
  message = 'Olá! Gostaria de agendar uma consulta com a Dra. Isabel Lopes.',
) {
  return `https://wa.me/${clinic.phone.whatsapp}?text=${encodeURIComponent(message)}`
}

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  clinic.address.mapsQuery,
)}&output=embed`

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  clinic.address.mapsQuery,
)}`

export const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#como-trabalho', label: 'Como trabalho' },
  { href: '#casos', label: 'Casos' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#contato', label: 'Contato' },
]

/**
 * As etapas de uma restauração estética, na ordem em que acontecem.
 *
 * `title` e `technical` são os termos que a Dra. Isabel usa ao documentar o
 * caso: não troque. `plain` é a tradução para quem vai sentar na cadeira e
 * nunca ouviu falar em "concha palatina". É o que faz o site ser explicativo
 * em vez de só bonito.
 *
 * Uma imagem por etapa, sempre. Os arquivos que a Dra. Isabel entrega vêm em
 * pares (cada um mostra duas etapas empilhadas); `scripts/limpar_overlays.py`
 * divide cada par em `-topo` e `-base`, e é para essas metades que os passos
 * apontam. A etapa 9 é o resultado, e usa a foto final do caso.
 */
export const processSteps = [
  {
    n: 1,
    title: 'Mapeamento cromático',
    technical: 'Teste de cor',
    plain:
      'Antes de tocar no dente, a cor é testada com pequenas amostras de resina sobre o próprio esmalte. É esse cuidado que faz a restauração sumir no meio dos outros dentes, em vez de virar uma mancha mais clara.',
    photo: 'procedimento-01-mapeamento-isolamento-topo',
  },
  {
    n: 2,
    title: 'Isolamento absoluto',
    technical: 'Lençol de borracha e remoção da resina antiga fraturada',
    plain:
      'Um lençol de borracha isola só os dentes da frente, deixando o campo seco e limpo. Resina não cola bem em contato com saliva. A restauração velha e quebrada sai nesta etapa.',
    photo: 'procedimento-01-mapeamento-isolamento-base',
  },
  {
    n: 3,
    title: 'Condicionamento seletivo',
    technical: 'Ácido aplicado apenas em esmalte',
    plain:
      'Um gel ácido abre microporos no esmalte para a resina se agarrar. "Seletivo" quer dizer que ele vai só onde precisa, preservando a dentina, que é a camada sensível logo abaixo.',
    photo: 'procedimento-02-condicionamento-concha-topo',
  },
  {
    n: 4,
    title: 'Concha palatina',
    technical: 'Resina translúcida (Trans, Forma)',
    plain:
      'A parede de trás do dente é reconstruída primeiro, fina e translúcida como uma casca. Ela vira o molde por dentro do qual todas as camadas seguintes serão preenchidas.',
    photo: 'procedimento-02-condicionamento-concha-base',
  },
  {
    n: 5,
    title: 'Inserção da dentina',
    technical: 'Resina A2',
    plain:
      'A dentina é o miolo do dente, mais opaca e amarelada que a superfície. Recriar essa camada é o que evita aquele aspecto acinzentado de dente artificial.',
    photo: 'procedimento-03-dentina-mamelos-topo',
  },
  {
    n: 6,
    title: 'Mamelos e efeito opalescente',
    technical: 'Resina TransOpal (Ivoclar)',
    plain:
      'Mamelos são as três ondinhas na borda de um dente da frente. A opalescência é o brilho azulado que a ponta ganha contra a luz. São detalhes que ninguém repara, até faltarem.',
    photo: 'procedimento-03-dentina-mamelos-base',
  },
  {
    n: 7,
    title: 'Inserção do esmalte final',
    technical: 'Resina WE',
    plain:
      'A última camada fecha o dente por fora. É a mais transparente de todas, e deixa aparecer tudo o que foi construído por baixo.',
    photo: 'procedimento-04-esmalte-acabamento-topo',
  },
  {
    n: 8,
    title: 'Acabamento e polimento',
    technical: 'Avaliação da proporção dentária',
    plain:
      'Textura, brilho e a conferência da proporção entre os dentes. O papel vermelho marca onde a mordida encosta, para o dente novo não bater errado.',
    photo: 'procedimento-04-esmalte-acabamento-base',
  },
  {
    n: 9,
    title: 'Resultado',
    technical: 'Uma sessão, do teste de cor ao polimento',
    plain:
      'O dente restaurado devolve forma, cor e brilho, e passa a se comportar como os vizinhos. Quando o trabalho é bem estratificado, ninguém consegue apontar qual dente foi refeito.',
    photo: 'caso-final-sorriso-depois',
  },
]

/**
 * Casos reais.
 *
 * O comparador de arraste precisa de duas metades, `-antes` e `-depois`. O caso
 * do diastema vem como uma composição empilhada e é dividida por
 * `scripts/limpar_overlays.py`; o caso "novo começo" já vem em dois arquivos
 * separados. Se as metades faltarem, o componente mostra a imagem inteira em
 * vez de quebrar.
 */
export const caseStudies = [
  {
    id: 'diastema',
    photo: 'caso-diastema-mensagem',
    title: 'Dente fraturado, refeito em resina',
    text: 'É o caso do passo a passo acima, do início ao fim. Depois do atendimento, a paciente mandou mensagem contando que ninguém tinha conseguido apontar qual era o dente quebrado. Esse é exatamente o objetivo de uma restauração bem estratificada: não chamar atenção.',
    altBefore:
      'Sorriso antes do tratamento, com o dente da frente fraturado, ao lado da mensagem enviada pela paciente',
    altAfter: 'Mesmo sorriso depois da restauração, com o dente da frente reconstruído em resina',
  },
  {
    id: 'novo-comeco',
    photo: 'caso-novo-comeco',
    title: 'Transformando seu sorriso',
    /*
     * TODO (Dra. Isabel): confirmar a descrição. O texto abaixo descreve o que
     * se vê nas fotos, sem nomear a técnica, porque não é possível ler a
     * legenda do post por fora do Instagram e errar o nome do procedimento no
     * site de uma dentista é grave.
     */
    text: 'Antes, um incisivo bem estreito e espaços abertos entre os dentes da frente. Depois, forma, largura e proporção devolvidas, com os espaços fechados e o contorno do sorriso alinhado.',
    postUrl: 'https://www.instagram.com/p/DUB3SzLkgM_/',
    altBefore:
      'Sorriso antes do tratamento, com um incisivo estreito e espaços abertos entre os dentes da frente',
    altAfter:
      'Mesmo sorriso depois do tratamento, com os dentes da frente reconstruídos e os espaços fechados',
  },
]

export const services = [
  {
    title: 'Restaurações estéticas',
    text: 'O centro da Dentística: devolver forma, cor e função ao dente com resina composta, aplicada camada por camada, como no passo a passo acima.',
    featured: true,
  },
  {
    title: 'Facetas',
    text: 'Lâminas finas aplicadas sobre os dentes para acertar cor, formato e pequenos desalinhamentos, planejadas para continuarem parecendo seus.',
  },
  {
    title: 'Coroas',
    text: 'Recobrimento total do dente muito danificado ou já tratado, devolvendo forma e resistência para mastigar sem receio.',
  },
  {
    title: 'Clareamento',
    text: 'Feito com acompanhamento e controle de sensibilidade, para chegar a um tom mais claro respeitando o esmalte.',
  },
  {
    title: 'Limpeza',
    text: 'Remoção de placa e tártaro, polimento e orientação de higiene. É a base sem a qual nenhum tratamento estético dura.',
  },
  {
    title: 'Blocos',
    text: 'Restaurações indiretas para dentes com perda maior de estrutura, feitas sob medida e mais resistentes que a restauração comum.',
  },
  {
    title: 'Próteses',
    text: 'Fixas ou removíveis, planejadas para devolver a mastigação e o desenho natural do sorriso.',
  },
  {
    title: 'Dentaduras',
    text: 'Prótese total confeccionada e ajustada com calma, priorizando encaixe confortável e aparência natural.',
  },
]

/** Depoimentos reais publicados no Google. Texto literal, sem nomes inventados. */
export const testimonials = [
  {
    quote:
      'Desde a 1ª avaliação, tudo foi explicado com muita clareza. A Dra. Isabel é muito atenciosa e tem uma mão super leve.',
    source: 'Avaliação no Google',
  },
  {
    quote: 'Excelente profissional! Super educada e fez uma limpeza excelente nos meus dentes.',
    source: 'Avaliação no Google',
  },
  {
    quote: 'Gostei muito da Dra. Isabel, achei bem atenciosa durante o atendimento.',
    source: 'Avaliação no Google',
  },
  { quote: 'Excelente serviço e muito prestativa!', source: 'Avaliação no Google' },
]
