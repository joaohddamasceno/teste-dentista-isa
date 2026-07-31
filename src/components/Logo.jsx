import { photo } from '../lib/images.js'

/**
 * Marca desenhada para o consultório: um dente estilizado em traço aberto,
 * cortado por um filete terracota (a "linha do sorriso"). Nada de ícone de
 * banco — é o único símbolo do site, usado no header, no rodapé e no favicon.
 */
export function ToothMark({ className = '', accentClassName = 'text-clay' }) {
  return (
    <svg
      viewBox="0 0 40 44"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20 6.5c-4.6 0-6.3-2.2-10.3-2.2C5.2 4.3 3 7.4 3 12.6c0 4.9 1.4 7.6 2.7 12.2 1.1 4 1.2 9.4 3.9 9.4 2.6 0 3.1-4.2 3.9-7.9.7-3.1 1.7-5.1 3.4-5.1" />
      <path d="M20 6.5c4.6 0 6.3-2.2 10.3-2.2C34.8 4.3 37 7.4 37 12.6c0 4.9-1.4 7.6-2.7 12.2-1.1 4-1.2 9.4-3.9 9.4-2.6 0-3.1-4.2-3.9-7.9-.7-3.1-1.7-5.1-3.4-5.1" />
      <path d="M16.6 21.4h6.8" className={accentClassName} strokeWidth="2" />
    </svg>
  )
}

/**
 * Assinatura do consultório.
 *
 * `variant="avatar"` troca o símbolo pelo retrato da Dra. Isabel em recorte
 * circular — é o que vai no header, para o rosto dela aparecer já na primeira
 * dobra. O dente estilizado continua sendo a marca no rodapé, no favicon e
 * como textura da seção de contato.
 */
export function Logo({ className = '', tone = 'dark', variant = 'mark' }) {
  const nameColor = tone === 'light' ? 'text-bone' : 'text-petrol'
  const subColor = tone === 'light' ? 'text-sage-200' : 'text-muted'

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {variant === 'avatar' ? (
        /*
          O retrato já vem enquadrado no rosto e centralizado, então basta
          `object-cover` num círculo. Não precisa mais do zoom com
          `transform-origin` que a foto de corpo inteiro exigia.
        */
        <img
          src={photo('dra-isabel-perfil')}
          alt=""
          aria-hidden="true"
          className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-petrol/15"
          width="160"
          height="160"
        />
      ) : (
        <ToothMark
          className={`h-9 w-8 shrink-0 ${nameColor}`}
          accentClassName={tone === 'light' ? 'text-clay-300' : 'text-clay'}
        />
      )}
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.05rem] tracking-tight ${nameColor}`}>
          Dra. Isabel Lopes
        </span>
        <span className={`mt-1 text-[0.66rem] uppercase tracking-[0.2em] ${subColor}`}>
          Dentística
        </span>
      </span>
    </span>
  )
}

/** Ícones de marca saíram do lucide v1, então WhatsApp e Instagram vão à mão. */
export function InstagramIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function WhatsAppIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2A9.9 9.9 0 0 0 2.1 11.9c0 1.75.46 3.46 1.34 4.97L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01a9.9 9.9 0 0 0 9.93-9.9A9.9 9.9 0 0 0 12.04 2Zm5.8 14.1c-.24.68-1.4 1.3-1.94 1.34-.5.04-.98.22-3.3-.7-2.78-1.1-4.55-3.94-4.69-4.13-.14-.19-1.13-1.5-1.13-2.87s.72-2.03.97-2.31c.25-.28.55-.35.73-.35h.53c.17 0 .4-.06.63.48.24.57.8 1.98.87 2.12.07.14.12.31.02.5-.1.19-.15.31-.3.48-.14.16-.3.36-.43.49-.14.14-.29.29-.12.57.16.28.73 1.2 1.57 1.95 1.08.96 1.99 1.26 2.27 1.4.28.14.44.12.6-.07.17-.19.7-.81.88-1.09.19-.28.37-.23.63-.14.25.1 1.66.78 1.94.92.28.14.47.21.54.33.07.11.07.66-.17 1.34Z" />
    </svg>
  )
}
