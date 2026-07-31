import { motion, useReducedMotion } from 'framer-motion'
import { useFramesOk } from '../lib/useFramesOk.js'

/**
 * Entrada discreta quando o bloco encosta na viewport: 14px de deslocamento e
 * fade. Nada de escala, mola ou stagger dramático — animação aqui é pontuação,
 * não espetáculo.
 *
 * Duas salvaguardas, porque conteúdo escondido por animação é conteúdo perdido:
 * "prefers-reduced-motion" desliga o efeito, e `useFramesOk` cobre o caso em
 * que o navegador não está desenhando frames (ver o hook).
 */
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const reduceMotion = useReducedMotion()
  const framesOk = useFramesOk()

  if (reduceMotion || !framesOk) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  const MotionTag = motion[as] ?? motion.div

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
