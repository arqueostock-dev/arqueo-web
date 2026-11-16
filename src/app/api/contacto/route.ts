// =========================================================
// /api/contacto — Recibe el formulario de la página
//  1. Lo guarda en Supabase (tabla contactos_web).
//  2. Manda un correo al equipo (arqueostock@gmail.com) con los datos.
// Si una de las dos cosas falla, la otra igual se hace. Solo da error si fallan ambas.
//
// Variables en Vercel (proyecto arqueo-web → Settings → Environment Variables):
//   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY  (las mismas de la app)
//   RESEND_API_KEY  (la misma de la app)
// =========================================================
import { CONTACTO } from '@/contenido'

export const dynamic = 'force-dynamic'

const URL_SB = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://kgqnrpjzytzdfiquqnjc.supabase.co'
const CLAVE_SB = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_6Rh1PfJwz5nzSENF2valXw_esa55TeA'
const CORREO_EQUIPO = (process.env.CORREO_EQUIPO || CONTACTO.correo).trim()

const texto = (v: unknown, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

// Freno simple: máximo 5 envíos cada 10 minutos por persona
const envios = new Map<string, number[]>()
function demasiados(ip: string) {
  const ahora = Date.now()
  const lista = (envios.get(ip) ?? []).filter((t) => ahora - t < 10 * 60_000)
  lista.push(ahora)
  envios.set(ip, lista)
  return lista.length > 5
}

export async function POST(req: Request) {
  let b: Record<string, unknown>
  try {
    b = await req.json()
  } catch {
    return Response.json({ ok: false }, { status: 400 })
  }
  // Robot: llenó el campo escondido → se responde "ok" sin guardar nada
  if (texto(b.sitio_web)) return Response.json({ ok: true })

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'sin-ip'
  if (demasiados(ip)) return Response.json({ ok: false, error: 'Espera unos minutos' }, { status: 429 })

  const d = {
    nombre: texto(b.nombre, 120),
    negocio: texto(b.negocio, 120),
    whatsapp: texto(b.whatsapp, 30),
    correo: texto(b.correo, 160),
    rubro: texto(b.rubro, 160),
    donde_vende: texto(b.donde_vende, 40),
    plan_interes: texto(b.plan_interes, 40),
    mensaje: texto(b.mensaje, 2000),
  }
  const numero = d.whatsapp.replace(/\D/g, '')
  if (!d.nombre || !d.negocio || !/^569\d{8}$/.test(numero)) return Response.json({ ok: false, error: 'Faltan datos' }, { status: 400 })

  // 1. Guardar en Supabase
  const guardado = await fetch(`${URL_SB}/rest/v1/contactos_web`, {
    method: 'POST',
    headers: { apikey: CLAVE_SB, Authorization: `Bearer ${CLAVE_SB}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(d),
    signal: AbortSignal.timeout(10000),
  })
    .then(async (r) => (r.ok ? null : `Supabase ${r.status}: ${await r.text()}`))
    .catch((e) => String(e))
  if (guardado) console.error('contacto: no se guardó', guardado)

  // 2. Correo al equipo
  const wa = `https://wa.me/${numero}?text=${encodeURIComponent(`Hola ${d.nombre}! Te escribo de Arqueo por el formulario de la página.`)}`
  const fila = (t: string, v: string) =>
    `<tr><td style="padding:8px 10px;color:#66728F;font-size:14px;width:140px;vertical-align:top">${t}</td><td style="padding:8px 10px;font-size:15px;color:#1a1a1a">${v}</td></tr>`
  const html = `<!doctype html><html><body style="margin:0;background:#FBF7EC;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:560px;margin:0 auto;padding:24px 16px">
  <h1 style="margin:0 0 16px;font-size:22px;color:#1B2A4E">Contacto desde la página web</h1>
  <div style="background:#fff;border-radius:12px;padding:8px 6px">
    <table style="width:100%;border-collapse:collapse">
      ${fila('Nombre', esc(d.nombre))}
      ${fila('Negocio', `<b>${esc(d.negocio)}</b>`)}
      ${fila('WhatsApp', `<a href="${wa}" style="color:#1B2A4E;font-weight:bold">${esc(d.whatsapp)} · Escribirle</a>`)}
      ${fila('Correo', esc(d.correo || '—'))}
      ${fila('¿Qué vende?', esc(d.rubro || '—'))}
      ${fila('¿Dónde vende?', esc(d.donde_vende || '—'))}
      ${fila('Plan de interés', `<b>${esc(d.plan_interes || 'No sé aún')}</b>`)}
      ${fila('Mensaje', esc(d.mensaje || '—').replace(/\n/g, '<br>'))}
    </table>
  </div>
  <p style="text-align:center;margin:20px 0"><a href="${wa}" style="background:#1B2A4E;color:#fff;text-decoration:none;padding:14px 22px;border-radius:12px;font-weight:bold;display:inline-block">Escribirle por WhatsApp</a></p>
</div></body></html>`

  const RESEND = (process.env.RESEND_API_KEY || '').trim()
  const correo = RESEND
    ? await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${RESEND}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.CORREO_REMITENTE?.trim() || 'Arqueo <onboarding@resend.dev>',
          to: [CORREO_EQUIPO],
          ...(d.correo ? { reply_to: d.correo } : {}),
          subject: `Contacto web: ${d.negocio} — plan ${d.plan_interes || 'No sé aún'}`,
          html,
        }),
        signal: AbortSignal.timeout(10000),
      })
        .then(async (r) => (r.ok ? null : `Resend ${r.status}: ${await r.text()}`))
        .catch((e) => String(e))
    : 'Falta RESEND_API_KEY'
  if (correo) console.error('contacto: no se mandó el correo', correo)

  if (guardado && correo) return Response.json({ ok: false }, { status: 502 })
  return Response.json({ ok: true })
}
