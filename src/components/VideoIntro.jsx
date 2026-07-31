import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import InstagramEmbed from './InstagramEmbed.jsx'
import { photo } from '../lib/images.js'
import { clinic } from '../data/clinic.js'

/**
 * "Conheça a Dra. Isabel": o Reel em que ela explica a especialidade.
 * A mecânica do embed (carregar sob clique, fallback, timeout) vive em
 * InstagramEmbed, compartilhada com a seção do post em destaque.
 */
export default function VideoIntro() {
  return (
    <section id="video" className="bg-petrol py-24 text-bone lg:py-32">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow eyebrow--light">Conheça a Dra. Isabel</p>
          <span className="rule mt-5 mb-7 !bg-clay-300/60" />

          <h2 className="display display--light text-[clamp(1.9rem,4vw,2.9rem)] text-bone">
            Um minuto para entender <em>o que é Dentística</em>
          </h2>

          <p className="mt-6 max-w-md text-pretty text-lg text-sage-200">
            A própria Dra. Isabel explica a especialidade: quais problemas ela resolve, o que
            diferencia uma restauração estética de uma restauração comum e como um caso é planejado.
          </p>

          <a
            href={clinic.reel.url}
            target="_blank"
            rel="noopener"
            className="link-arrow mt-8 inline-flex !border-clay-300/40 !text-clay-300 hover:!border-clay-300"
          >
            Ver no Instagram {clinic.instagram.handle}
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </a>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
          <div className="mx-auto w-full max-w-[24rem]">
            <InstagramEmbed
              url={clinic.reel.url}
              posterSrc={photo('dra-isabel-perfil')}
              rotulo="Assistir no Instagram"
              rotuloCarregar="Assistir ao vídeo"
              descricaoAcessivel="Assistir ao vídeo em que a Dra. Isabel explica o trabalho com Dentística"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
