// Términos y condiciones de Arqueo (el texto está en components/Terminos.tsx)
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CONTACTO } from '@/contenido'
import Terminos from '@/components/Terminos'

export const metadata: Metadata = {
  title: 'Términos y condiciones — Arqueo',
  description: 'Las reglas para usar Arqueo: planes, pagos, tus datos, inteligencia artificial y responsabilidades.',
  alternates: { canonical: '/terminos' },
}

export default function PaginaTerminos() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <Link href="/" className="inline-flex items-center gap-2 min-h-11">
        <Image src="/arqueo-logo.png" alt="" width={40} height={32} />
        <span className="text-[20px] font-extrabold text-azul">ARQUEO</span>
      </Link>
      <h1 className="mt-8 text-[34px] font-extrabold text-azul">Términos y condiciones</h1>
      <div className="mt-6">
        <Terminos producto="stock" correo={CONTACTO.correo} whatsapp="+56 9 6119 7271" />
      </div>
      <p className="pt-8 text-[16px]">
        <Link href="/privacidad" className="font-semibold text-azul underline">
          Política de privacidad
        </Link>
        {' · '}
        <Link href="/" className="font-semibold text-azul underline">
          Volver al inicio
        </Link>
      </p>
    </main>
  )
}
