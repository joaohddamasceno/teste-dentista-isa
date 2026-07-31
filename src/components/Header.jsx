import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { InstagramIcon, Logo } from './Logo.jsx'
import { clinic } from '../data/clinic.js'
import { navLinks, whatsappLink } from '../data/clinic.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Trava a rolagem do body enquanto o menu mobile está aberto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        scrolled || open
          ? 'bg-bone/95 py-3 shadow-[0_1px_0_rgba(22,51,47,0.10)] backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="shell flex items-center justify-between gap-6">
        <a href="#inicio" aria-label="Dra. Isabel Lopes, Dentística: ir para o início">
          <Logo variant="avatar" />
        </a>

        {/* Navegação desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7 text-[0.9rem] text-petrol">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-1 transition-colors hover:text-clay after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-clay after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={clinic.instagram.url}
            target="_blank"
            rel="noopener"
            aria-label={`Instagram da Dra. Isabel Lopes, ${clinic.instagram.handle}`}
            className="flex h-10 w-10 items-center justify-center rounded-full text-petrol transition-colors hover:bg-petrol/8 hover:text-clay"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener"
            className="btn btn--solid px-6 py-3 text-[0.85rem]"
          >
            Agendar consulta
          </a>
        </nav>

        {/* Botão do menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-petrol transition-colors hover:bg-petrol/8 lg:hidden"
        >
          {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
      </div>

      {/* Painel mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="shell overflow-hidden pb-8 pt-6 lg:hidden"
      >
        <ul className="flex flex-col divide-y divide-petrol/10 border-y border-petrol/10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 font-display text-2xl text-petrol"
              >
                {link.label}
                <span aria-hidden="true" className="text-sm text-sage">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener"
          onClick={() => setOpen(false)}
          className="btn btn--solid mt-7 w-full"
        >
          Agendar consulta
        </a>
        <a
          href={clinic.instagram.url}
          target="_blank"
          rel="noopener"
          onClick={() => setOpen(false)}
          className="mt-4 flex items-center justify-center gap-2 text-sm text-petrol"
        >
          <InstagramIcon className="h-4.5 w-4.5" />
          {clinic.instagram.handle}
        </a>
      </div>
    </header>
  )
}
