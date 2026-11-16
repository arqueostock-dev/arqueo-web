// Maqueta de celular hecha con HTML (no es una foto): así se registra una venta en Arqueo.
// Las partes aparecen de a una (animación); si la persona pidió "reducir movimiento", se ven todas quietas.
import { Mic, Check } from 'lucide-react'

export default function Celular() {
  return (
    <div
      role="img"
      aria-label="Ejemplo en un celular: escribes 'Vendí 2 aros de $5.000 y una billetera de cuero de $18.000', Arqueo arma la venta por $28.000, eliges Débito y queda registrada con el stock actualizado."
      className="relative mx-auto w-[300px] sm:w-[320px] rounded-[44px] bg-azul p-3 shadow-2xl shadow-azul/25"
    >
      <div aria-hidden className="rounded-[34px] bg-crema overflow-hidden">
        {/* Barra superior */}
        <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[12px] font-semibold text-azul">
          <span>9:41</span>
          <span className="w-20 h-5 rounded-full bg-azul" />
          <span>100%</span>
        </div>
        <div className="px-4 pb-2 border-b border-borde">
          <p className="text-[15px] font-bold text-azul">Registrar venta</p>
        </div>

        <div className="px-3 py-4 space-y-3 min-h-[400px]">
          {/* Mensaje del comerciante */}
          <div className="aparece aparece-1 ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-azul text-white px-3 py-2 text-[14px] leading-snug">
            Vendí 2 aros de $5.000 y una billetera de cuero de $18.000
          </div>

          {/* Detalle que arma Arqueo */}
          <div className="aparece aparece-2 max-w-[92%] rounded-2xl rounded-bl-md bg-white border border-borde px-3 py-2.5 text-[14px] text-texto">
            <div className="flex justify-between gap-2">
              <span>2 × Aros</span>
              <span>$10.000</span>
            </div>
            <div className="flex justify-between gap-2">
              <span>1 × Billetera cuero</span>
              <span>$18.000</span>
            </div>
            <div className="flex justify-between gap-2 border-t border-borde mt-1.5 pt-1.5 font-bold text-azul">
              <span>Total</span>
              <span>$28.000</span>
            </div>
            <p className="mt-1.5 text-texto-2">¿Cómo pagó?</p>
          </div>

          {/* Medios de pago */}
          <div className="aparece aparece-3 grid grid-cols-2 gap-1.5 max-w-[92%]">
            {['Efectivo', 'Débito', 'Crédito', 'Transferencia'].map((m) => (
              <span
                key={m}
                className={`text-center rounded-xl py-2 text-[13px] font-semibold ${
                  m === 'Débito' ? 'bg-azul text-white' : 'bg-white border border-borde text-azul'
                }`}
              >
                {m}
              </span>
            ))}
          </div>

          {/* Confirmación */}
          <div className="aparece aparece-4 inline-flex items-center gap-1.5 rounded-full bg-verde-fondo text-verde px-3 py-1.5 text-[13px] font-semibold">
            <Check size={15} strokeWidth={3} /> Venta registrada · stock actualizado
          </div>
        </div>

        {/* Barra para escribir */}
        <div className="flex items-center gap-2 px-3 pb-5 pt-2 border-t border-borde bg-white">
          <span className="flex-1 rounded-full bg-crema px-3 py-2 text-[13px] text-texto-2">Escribe, dicta o manda una foto…</span>
          <span className="w-9 h-9 rounded-full bg-azul text-white flex items-center justify-center">
            <Mic size={17} />
          </span>
        </div>
      </div>
    </div>
  )
}
