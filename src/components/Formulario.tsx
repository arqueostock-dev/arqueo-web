'use client'

// Formulario de contacto → /api/contacto (lo guarda en Supabase y avisa al equipo por correo)
import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { CONTACTO, PlanId, whatsappEquipo } from '@/contenido'
import { contar } from './Enlace'

const PLAN_TEXTO: Record<PlanId, string> = { start: 'Start (gratis)', smart: 'Smart', master: 'Master' }

/** "+56 9 1234 5678" a partir de lo que escriba, o null si no es un celular chileno */
export function normalizarWhatsApp(t: string): string | null {
  let d = t.replace(/\D/g, '')
  if (d.startsWith('56')) d = d.slice(2)
  if (d.length !== 9 || !d.startsWith('9')) return null
  return `+56 9 ${d.slice(1, 5)} ${d.slice(5)}`
}

type Estado = 'listo' | 'enviando' | 'ok' | 'error'

export default function Formulario() {
  const [plan, setPlan] = useState('No sé aún')
  const [estado, setEstado] = useState<Estado>('listo')
  const [error, setError] = useState('')
  const nombreRef = useRef<HTMLInputElement>(null)

  // "Quiero este plan" en las tarjetas deja el plan marcado aquí
  useEffect(() => {
    const oir = (e: Event) => {
      const p = (e as CustomEvent<PlanId>).detail
      if (PLAN_TEXTO[p]) setPlan(PLAN_TEXTO[p])
      setTimeout(() => nombreRef.current?.focus({ preventScroll: true }), 600)
    }
    window.addEventListener('arqueo:plan', oir)
    return () => window.removeEventListener('arqueo:plan', oir)
  }, [])

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const f = new FormData(e.currentTarget)
    const dato = (k: string) => String(f.get(k) ?? '').trim()
    if (!dato('nombre')) return setError('Escribe tu nombre.')
    if (!dato('negocio')) return setError('Escribe el nombre de tu negocio.')
    const wsp = normalizarWhatsApp(dato('whatsapp'))
    if (!wsp) return setError('Escribe tu WhatsApp con 9 dígitos, por ejemplo: 9 1234 5678.')
    const correo = dato('correo')
    if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return setError('Ese correo no es válido.')

    setEstado('enviando')
    try {
      const r = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          nombre: dato('nombre'),
          negocio: dato('negocio'),
          whatsapp: wsp,
          correo,
          rubro: dato('rubro'),
          donde_vende: dato('donde_vende'),
          plan_interes: plan,
          mensaje: dato('mensaje'),
          sitio_web: dato('sitio_web'), // trampa para robots (las personas no la ven)
        }),
      })
      if (!r.ok) throw new Error()
      contar('Formulario enviado', { plan })
      setEstado('ok')
    } catch {
      setEstado('error')
    }
  }

  if (estado === 'ok')
    return (
      <div role="status" className="rounded-3xl bg-white border border-borde p-8 text-center">
        <p className="text-[24px] font-bold text-azul">¡Gracias!</p>
        <p className="mt-2 text-[18px] text-texto">Te escribiremos pronto.</p>
      </div>
    )

  const etiqueta = 'block text-[16px] font-semibold text-azul mb-1.5'
  const campo =
    'w-full min-h-12 rounded-xl border border-borde bg-white px-4 py-3 text-[17px] text-texto placeholder:text-inactivo focus:border-azul focus:outline-none focus:ring-2 focus:ring-azul/20'

  return (
    <form onSubmit={enviar} noValidate className="rounded-3xl bg-white border border-borde p-5 sm:p-7 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="f-nombre" className={etiqueta}>
            Tu nombre <span aria-hidden>*</span>
          </label>
          <input ref={nombreRef} id="f-nombre" name="nombre" required autoComplete="name" className={campo} />
        </div>
        <div>
          <label htmlFor="f-negocio" className={etiqueta}>
            Nombre de tu negocio <span aria-hidden>*</span>
          </label>
          <input id="f-negocio" name="negocio" required autoComplete="organization" className={campo} />
        </div>
        <div>
          <label htmlFor="f-whatsapp" className={etiqueta}>
            WhatsApp <span aria-hidden>*</span>
          </label>
          <input id="f-whatsapp" name="whatsapp" type="tel" inputMode="tel" required autoComplete="tel" placeholder="+56 9 1234 5678" className={campo} />
        </div>
        <div>
          <label htmlFor="f-correo" className={etiqueta}>
            Correo
          </label>
          <input id="f-correo" name="correo" type="email" inputMode="email" autoComplete="email" className={campo} />
        </div>
        <div>
          <label htmlFor="f-rubro" className={etiqueta}>
            ¿Qué vendes?
          </label>
          <input id="f-rubro" name="rubro" placeholder="Ej: accesorios, ropa, almacén" className={campo} />
        </div>
        <div>
          <label htmlFor="f-donde" className={etiqueta}>
            ¿Dónde vendes?
          </label>
          <select id="f-donde" name="donde_vende" defaultValue="" className={campo}>
            <option value="">Elige una opción</option>
            <option>Local</option>
            <option>Feria</option>
            <option>Online</option>
            <option>Varios</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="f-plan" className={etiqueta}>
          Plan que te interesa
        </label>
        <select id="f-plan" name="plan_interes" value={plan} onChange={(e) => setPlan(e.target.value)} className={campo}>
          <option>No sé aún</option>
          <option>Start (gratis)</option>
          <option>Smart</option>
          <option>Master</option>
        </select>
      </div>
      <div>
        <label htmlFor="f-mensaje" className={etiqueta}>
          Mensaje
        </label>
        <textarea id="f-mensaje" name="mensaje" rows={3} className={campo} />
      </div>

      {/* Trampa para robots: las personas no la ven ni la llenan */}
      <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="f-sitio">No llenar</label>
        <input id="f-sitio" name="sitio_web" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-[15px] text-texto-2">* Obligatorio</p>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[16px] text-red-800">
          {error}
        </p>
      )}
      {estado === 'error' && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[16px] text-red-800">
          No pudimos enviar el formulario. Inténtalo de nuevo, escríbenos por{' '}
          <a
            href={whatsappEquipo('Hola! Quiero saber más de Arqueo para mi tienda.')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            WhatsApp
          </a>{' '}
          o a{' '}
          <a href={`mailto:${CONTACTO.correo}`} className="font-semibold underline">
            {CONTACTO.correo}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={estado === 'enviando'}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-12 px-8 rounded-2xl bg-azul text-white font-semibold text-[17px] hover:bg-azul-2 disabled:opacity-60"
      >
        <Send size={19} aria-hidden /> {estado === 'enviando' ? 'Enviando…' : 'Enviar'}
      </button>
    </form>
  )
}
