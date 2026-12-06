'use client'

// =========================================================
// Enlace que además cuenta el clic en Vercel Analytics
// (Vercel → proyecto arqueo-web → Analytics → Events)
// =========================================================
import { track } from '@vercel/analytics'
import { AnchorHTMLAttributes, ReactNode } from 'react'

export type Evento = 'Empieza gratis' | 'Ya soy cliente' | 'Quiero este plan' | 'Formulario enviado' | 'Instagram' | 'Correo' | 'WhatsApp'

export function contar(evento: Evento, datos?: Record<string, string>) {
  try {
    track(evento, datos)
  } catch {}
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  evento: Evento
  datos?: Record<string, string>
  children: ReactNode
  /** Abre en otra pestaña */
  externo?: boolean
}

export default function Enlace({ evento, datos, externo, onClick, children, ...resto }: Props) {
  return (
    <a
      {...resto}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={(e) => {
        contar(evento, datos)
        onClick?.(e)
      }}
    >
      {children}
    </a>
  )
}

