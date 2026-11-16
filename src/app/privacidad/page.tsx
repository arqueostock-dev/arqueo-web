// Política de privacidad (BORRADOR: revisar antes de publicar oficialmente)
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CONTACTO } from '@/contenido'

export const metadata: Metadata = {
  title: 'Privacidad — Arqueo',
  description: 'Qué datos pide el formulario de Arqueo, para qué los usamos y cómo pedir que los borremos.',
  alternates: { canonical: '/privacidad' },
}

export default function Privacidad() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <Link href="/" className="inline-flex items-center gap-2 min-h-11">
        <Image src="/arqueo-logo.png" alt="" width={40} height={32} />
        <span className="text-[20px] font-extrabold text-azul">ARQUEO</span>
      </Link>
      <p className="mt-8 inline-block rounded-full bg-white border border-borde px-3 py-1 text-[14px] font-semibold text-terracota-osc">Borrador</p>
      <h1 className="mt-3 text-[34px] font-extrabold text-azul">Privacidad</h1>

      <div className="mt-6 space-y-6 text-[17px] text-texto">
        <section>
          <h2 className="text-[22px] font-bold text-azul">Qué datos pedimos</h2>
          <p className="mt-2">
            En el formulario de contacto pedimos tu nombre, el nombre de tu negocio, tu WhatsApp y, si quieres, tu correo, qué vendes, dónde
            vendes, el plan que te interesa y un mensaje.
          </p>
        </section>
        <section>
          <h2 className="text-[22px] font-bold text-azul">Para qué los usamos</h2>
          <p className="mt-2">
            Solo para contactarte y ayudarte a empezar con Arqueo. No vendemos ni compartimos tus datos con otras empresas.
          </p>
        </section>
        <section>
          <h2 className="text-[22px] font-bold text-azul">Tus ventas</h2>
          <p className="mt-2">
            Lo que registras en la app (ventas, stock, caja) es de tu negocio. Lo ven solo tú y las personas que autorices. El equipo de
            Arqueo no revisa cuánto vendes ni cuánto ganas.
          </p>
        </section>
        <section>
          <h2 className="text-[22px] font-bold text-azul">Cómo pedir que borremos tus datos</h2>
          <p className="mt-2">
            Escríbenos a{' '}
            <a href={`mailto:${CONTACTO.correo}`} className="font-semibold text-azul underline">
              {CONTACTO.correo}
            </a>{' '}
            y los borramos.
          </p>
        </section>
        <p className="pt-4">
          <Link href="/" className="font-semibold text-azul underline">
            Volver al inicio
          </Link>
        </p>
      </div>
    </main>
  )
}
