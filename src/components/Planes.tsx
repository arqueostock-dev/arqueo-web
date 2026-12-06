'use client'

// Tarjetas de planes + tabla de comparación (sale todo de src/contenido.ts)
import { useState } from 'react'
import { Check, Minus, ChevronDown } from 'lucide-react'
import { COMPARACION, LINKS, LINKS_PAGO, PAGOS_EN_LINEA, PLANES, PlanId, precioTexto } from '@/contenido'
import Enlace from './Enlace'
import { boton } from '@/estilos'

/** Avisa al formulario qué plan elegir (y baja hasta el formulario) */
export function elegirPlan(plan: PlanId) {
  window.dispatchEvent(new CustomEvent('arqueo:plan', { detail: plan }))
}

export default function Planes() {
  const [tabla, setTabla] = useState(false)

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
        {PLANES.map((p) => (
          <article
            key={p.id}
            className={`relative flex flex-col rounded-3xl bg-white p-6 sm:p-7 ${
              p.destacado ? 'border-[3px] border-azul shadow-xl shadow-azul/10' : 'border border-borde'
            }`}
          >
            {p.destacado && (
              <span className="absolute -top-4 left-6 rounded-full bg-azul text-white px-4 py-1 text-[14px] font-bold">Más elegido</span>
            )}
            <h3 className="text-[26px] font-extrabold text-azul">{p.nombre}</h3>
            <p className="text-[17px] font-semibold text-terracota-osc">{p.lema}</p>
            <p className="mt-4 flex items-baseline gap-1.5">
              <span className="text-[38px] font-extrabold tracking-tight text-azul">{precioTexto(p.precio)}</span>
              {p.precio > 0 && precioTexto(p.precio).startsWith('$') && <span className="text-[17px] text-texto-2">al mes</span>}
            </p>
            <ul className="mt-5 space-y-2.5 flex-1">
              {p.incluye.map((t) => (
                <li key={t} className="flex gap-2.5 text-[17px] text-texto">
                  <Check size={22} className="text-verde shrink-0 mt-0.5" aria-hidden /> <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              {p.precio === 0 ? (
                <Enlace evento="Empieza gratis" datos={{ lugar: 'planes' }} href={LINKS.registro} className={boton.relleno + ' w-full'}>
                  Empieza gratis
                </Enlace>
              ) : LINKS_PAGO[p.id] ? (
                // Link de pago de Mercado Pago (suscripción mensual del plan)
                <Enlace
                  evento="Quiero este plan"
                  datos={{ plan: p.nombre, lugar: 'mercadopago' }}
                  href={LINKS_PAGO[p.id]!}
                  externo
                  className={(p.destacado ? boton.relleno : boton.borde) + ' w-full'}
                >
                  Quiero {p.nombre}
                </Enlace>
              ) : PAGOS_EN_LINEA ? (
                // Se paga en la app (Mi plan) con Mercado Pago: un mes o automático cada mes
                <Enlace
                  evento="Quiero este plan"
                  datos={{ plan: p.nombre, lugar: 'app' }}
                  href={`${LINKS.app}/mi-plan`}
                  className={(p.destacado ? boton.relleno : boton.borde) + ' w-full'}
                >
                  Quiero {p.nombre}
                </Enlace>
              ) : (
                // Sin cobro en línea: crea su cuenta y parte con 14 días de Master gratis (sin tarjeta)
                <Enlace
                  evento="Quiero este plan"
                  datos={{ plan: p.nombre, lugar: 'registro' }}
                  href={LINKS.registro}
                  className={(p.destacado ? boton.relleno : boton.borde) + ' w-full'}
                >
                  Probar gratis 14 días
                </Enlace>
              )}
              {p.precio > 0 && (
                <p className="mt-2 text-center text-[15px] text-texto-2">
                  {LINKS_PAGO[p.id]
                    ? 'Pago automático cada mes con Mercado Pago, sin contrato. Primero crea tu cuenta gratis y paga con ese mismo correo.'
                    : PAGOS_EN_LINEA
                      ? 'Pago mensual, sin contrato. El mes parte el día que pagas.'
                      : 'Sin tarjeta. Al terminar la prueba eliges tu plan y pagas por mes, sin contrato.'}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button
          type="button"
          onClick={() => setTabla(!tabla)}
          aria-expanded={tabla}
          aria-controls="tabla-planes"
          className="inline-flex items-center gap-1.5 min-h-12 px-4 text-[17px] font-semibold text-azul underline underline-offset-4"
        >
          {tabla ? 'Ocultar comparación' : 'Ver comparación completa'}
          <ChevronDown size={20} className={tabla ? 'rotate-180' : ''} aria-hidden />
        </button>
      </div>

      {tabla && (
        <div id="tabla-planes" className="mt-4 overflow-x-auto rounded-2xl border border-borde bg-white">
          <table className="w-full min-w-[520px] text-left text-[16px]">
            <caption className="sr-only">Comparación de los planes Start, Smart y Master</caption>
            <thead>
              <tr className="border-b-2 border-azul">
                <th scope="col" className="p-3 font-semibold text-texto-2">
                  Qué incluye
                </th>
                {PLANES.map((p) => (
                  <th key={p.id} scope="col" className="p-3 text-center font-bold text-azul">
                    {p.nombre}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARACION.map((f) => (
                <tr key={f.funcion} className="border-b border-borde last:border-0">
                  <th scope="row" className="p-3 font-normal text-texto">
                    {f.funcion}
                  </th>
                  {[f.start, f.smart, f.master].map((v, i) => (
                    <td key={i} className="p-3 text-center">
                      {v === true ? (
                        <Check size={22} className="inline text-verde" aria-label="Incluido" />
                      ) : v === false ? (
                        <Minus size={22} className="inline text-inactivo" aria-label="No incluido" />
                      ) : (
                        <span className="font-semibold text-azul">{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
