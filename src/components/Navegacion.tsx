'use client'

// Barra de arriba (fija). En celular, los links van en un menú ☰.
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { LINKS } from '@/contenido'
import Enlace from './Enlace'
import { boton } from '@/estilos'

const SECCIONES = [
  { href: '#que-es', t: 'Qué es' },
  { href: '#funciones', t: 'Funciones' },
  { href: '#como-funciona', t: 'Cómo funciona' },
  { href: '#planes', t: 'Planes' },
  { href: '#nosotros', t: 'Quiénes somos' },
  { href: '#contacto', t: 'Contacto' },
]

export default function Navegacion() {
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    const cerrar = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', cerrar)
    return () => window.removeEventListener('keydown', cerrar)
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-crema/95 backdrop-blur border-b border-borde">
      <nav aria-label="Principal" className="max-w-7xl mx-auto px-4 h-[72px] flex items-center gap-4">
        <a href="#inicio" className="flex items-center gap-2 shrink-0" aria-label="Arqueo, ir al inicio">
          <Image src="/arqueo-logo.png" alt="" width={46} height={36} priority />
          <span className="text-[22px] font-extrabold tracking-tight text-azul">ARQUEO</span>
        </a>

        <ul className="hidden xl:flex items-center gap-1 ml-4">
          {SECCIONES.map((s) => (
            <li key={s.href}>
              <a href={s.href} className="whitespace-nowrap px-3 py-2 rounded-lg text-[16px] font-medium text-texto hover:text-azul hover:bg-crema-2">
                {s.t}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden md:flex items-center gap-2">
          <Enlace evento="Ya soy cliente" href={LINKS.app} externo className={boton.borde + ' !min-h-11 !px-4 !text-[16px]'}>
            Ya soy cliente
          </Enlace>
          <Enlace evento="Empieza gratis" datos={{ lugar: 'barra' }} href={LINKS.registro} className={boton.relleno + ' !min-h-11 !px-4 !text-[16px]'}>
            Empieza gratis
          </Enlace>
        </div>

        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          className="xl:hidden ml-auto md:ml-2 w-12 h-12 flex items-center justify-center rounded-xl border border-borde bg-white text-azul"
          aria-expanded={abierto}
          aria-controls="menu-celular"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        >
          {abierto ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {abierto && (
        <div id="menu-celular" className="xl:hidden border-t border-borde bg-crema">
          <ul className="max-w-6xl mx-auto px-4 py-3 space-y-1">
            {SECCIONES.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  onClick={() => setAbierto(false)}
                  className="block px-3 py-3 rounded-xl text-[18px] font-medium text-azul hover:bg-crema-2"
                >
                  {s.t}
                </a>
              </li>
            ))}
          </ul>
          <div className="max-w-6xl mx-auto px-4 pb-4 grid gap-2 md:hidden">
            <Enlace evento="Empieza gratis" datos={{ lugar: 'menu' }} href={LINKS.registro} className={boton.relleno + ' w-full'}>
              Empieza gratis
            </Enlace>
            <Enlace evento="Ya soy cliente" href={LINKS.app} externo className={boton.borde + ' w-full'}>
              Ya soy cliente
            </Enlace>
          </div>
        </div>
      )}
    </header>
  )
}
