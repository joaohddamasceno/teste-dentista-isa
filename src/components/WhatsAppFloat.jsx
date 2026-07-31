import { useEffect, useState } from 'react'
import { WhatsAppIcon } from './Logo.jsx'
import { whatsappLink } from '../data/clinic.js'

/**
 * Botão flutuante que só aparece depois que a pessoa passa do hero — a maior
 * parte dos acessos chega pelo WhatsApp/Instagram no celular, e o caminho de
 * volta para a conversa precisa estar sempre a um toque.
 */
export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label="Agendar consulta pelo WhatsApp"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-petrol px-5 py-3.5 text-bone shadow-[0_16px_36px_-14px_rgba(22,51,47,0.7)] transition-all duration-500 hover:bg-petrol-700 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="text-sm font-semibold">Agendar</span>
    </a>
  )
}
