import { InstagramIcon, Logo } from './Logo.jsx'
import { clinic, navLinks } from '../data/clinic.js'

const hoursSummary = clinic.hours
  .filter((d) => !d.closed)
  .map((d) => `${d.label.slice(0, 3)} ${d.time}`)
  .join(' · ')

export default function Footer() {
  return (
    <footer className="border-t border-petrol/12 bg-bone py-14">
      <div className="shell grid gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Dentista e Especialista em Dentística / UERJ
            <br />
            Mestranda em Dentística / SLMandic
            <br />
            <span className="text-petrol">{clinic.cro}</span>
          </p>
          <a
            href={clinic.instagram.url}
            target="_blank"
            rel="noopener"
            className="mt-5 inline-flex items-center gap-2 text-sm text-petrol transition-colors hover:text-clay"
          >
            <InstagramIcon className="h-4.5 w-4.5" />
            {clinic.instagram.handle}
          </a>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className="text-[0.66rem] uppercase tracking-[0.2em] text-muted">Navegação</h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-petrol">
            {navLinks.slice(1).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-clay">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm text-muted">
          <h2 className="text-[0.66rem] uppercase tracking-[0.2em] text-muted">
            Horários e contato
          </h2>
          <p className="mt-4 leading-relaxed">{hoursSummary}</p>
          <p className="mt-3 leading-relaxed">
            {clinic.address.line2}
            <br />
            {clinic.address.line3}
          </p>
          <a
            href={`tel:${clinic.phone.tel}`}
            className="mt-3 inline-block text-petrol transition-colors hover:text-clay"
          >
            {clinic.phone.display}
          </a>
        </div>
      </div>

      <div className="shell mt-12 flex flex-col gap-2 border-t border-petrol/12 pt-6 text-[0.78rem] text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {clinic.name} · Odontologia. Todos os direitos reservados.
        </p>
        <p>
          O conteúdo deste site é informativo e não substitui a avaliação clínica presencial.
        </p>
      </div>
    </footer>
  )
}
