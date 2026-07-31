import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import InstagramEmbed from './InstagramEmbed.jsx'
import { photo } from '../lib/images.js'
import { clinic, whatsappLink } from '../data/clinic.js'

/**
 * Espaço próprio para um post do Instagram, com o embed ao lado do texto.
 *
 * Diferente da seção do Reel, aqui o embed fica à esquerda e o texto à direita,
 * para a página não repetir o mesmo arranjo duas vezes. O pôster usa a foto do
 * "depois" do caso, que é o que o post mostra.
 */
export default function FeaturedPost() {
  const post = clinic.featuredPost

  return (
    <section id="publicacao" className="bg-sand/50 py-24 lg:py-32">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5 lg:order-2">
          <p className="eyebrow">{post.eyebrow}</p>
          <span className="rule mt-5 mb-7" />

          <h2 className="display text-[clamp(1.9rem,4vw,2.9rem)]">{post.title}</h2>

          <p className="mt-6 max-w-md text-pretty text-lg text-muted">{post.descricao}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href={post.url} target="_blank" rel="noopener" className="link-arrow">
              Abrir no Instagram
              <ArrowUpRight size={17} strokeWidth={1.8} />
            </a>
          </div>

          <a
            href={whatsappLink(
              'Olá! Vi a publicação no site e gostaria de saber se o meu caso tem solução parecida.',
            )}
            target="_blank"
            rel="noopener"
            className="btn btn--solid mt-8 px-7 py-4"
          >
            Perguntar sobre o meu caso
          </a>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6 lg:order-1">
          <div className="mx-auto w-full max-w-[26rem]">
            <InstagramEmbed
              url={post.url}
              posterSrc={photo('caso-novo-comeco-depois')}
              rotulo="Abrir no Instagram"
              rotuloCarregar="Ver a publicação"
              descricaoAcessivel="Ver no Instagram a publicação com o caso completo"
              aspecto="aspect-4/5"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
