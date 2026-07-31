import { Phone } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { InstagramIcon, ToothMark, WhatsAppIcon } from './Logo.jsx'
import { clinic, whatsappLink } from '../data/clinic.js'

export default function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-petrol py-24 text-bone lg:py-32">
      {/* Marca em escala gigante como textura de fundo, quase imperceptível */}
      <ToothMark
        className="pointer-events-none absolute -right-16 -top-10 h-[26rem] w-[24rem] text-bone/6"
        accentClassName="text-bone/6"
      />

      <div className="shell relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow eyebrow--light">Contato e agendamento</p>
          <span className="rule mt-5 mb-7 !bg-clay-300/60" />

          <h2 className="display display--light text-[clamp(2rem,4.4vw,3.2rem)] text-bone">
            Vamos marcar sua <em>consulta</em>?
          </h2>

          <p className="mt-6 max-w-lg text-pretty text-lg text-sage-200">
            O jeito mais rápido é mandar mensagem no WhatsApp. Dá para tirar suas dúvidas antes
            mesmo da primeira consulta.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener"
              className="btn btn--accent px-7 py-4"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Falar no WhatsApp
            </a>
            <a href={`tel:${clinic.phone.tel}`} className="btn btn--outline-light px-7 py-4">
              <Phone size={18} strokeWidth={1.6} />
              {clinic.phone.display}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-5">
          <ul className="divide-y divide-bone/15 border-y border-bone/15">
            <li className="py-6">
              <span className="text-[0.66rem] uppercase tracking-[0.2em] text-sage">
                Telefone e WhatsApp
              </span>
              <a
                href={`tel:${clinic.phone.tel}`}
                className="mt-2 block font-display text-3xl text-bone transition-colors hover:text-clay-300"
              >
                {clinic.phone.display}
              </a>
            </li>
            <li className="py-6">
              <span className="text-[0.66rem] uppercase tracking-[0.2em] text-sage">Instagram</span>
              <a
                href={clinic.instagram.url}
                target="_blank"
                rel="noopener"
                className="mt-2 flex items-center gap-2.5 font-display text-2xl text-bone transition-colors hover:text-clay-300"
              >
                <InstagramIcon className="h-5 w-5" />
                {clinic.instagram.handle}
              </a>
            </li>
            <li className="py-6">
              <span className="text-[0.66rem] uppercase tracking-[0.2em] text-sage">Endereço</span>
              <address className="mt-2 not-italic leading-relaxed text-sage-200">
                {clinic.address.line1}
                <br />
                {clinic.address.line2}
                <br />
                {clinic.address.line3}
              </address>
            </li>
            <li className="py-6">
              <span className="text-[0.66rem] uppercase tracking-[0.2em] text-sage">
                Atendimento
              </span>
              <p className="mt-2 leading-relaxed text-sage-200">
                Segunda a sexta, entre 9h e 19h (o horário varia por dia)
                <br />
                Sábado, das 9h às 12h · Domingo fechado
              </p>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
