// =========================================================
// src/app/page.tsx — La página de Arqueo (una sola página con secciones)
// Los textos que cambian seguido (planes, precios, links, equipo, preguntas)
// están en src/contenido.ts.
// =========================================================
import Image from 'next/image'
import Link from "next/link"
import {
  MessageSquareText,
  Boxes,
  ReceiptText,
  Wallet,
  CalendarRange,
  Lightbulb,
  WifiOff,
  Lock,
  HandHeart,
  ChevronDown,
  Mail,
  MapPin,
  NotebookPen,
  PackageX,
  Calculator,
  Sparkles,
  Camera,
  MessageCircle,
} from 'lucide-react'
import Navegacion from '@/components/Navegacion'
import Celular from '@/components/Celular'
import Planes from '@/components/Planes'
import Formulario from '@/components/Formulario'
import Enlace from '@/components/Enlace'
import { boton } from '@/estilos'
import { CONTACTO, EQUIPO, LINKS, MOSTRAR_TESTIMONIO, NOSOTROS, PREGUNTAS, TESTIMONIO, PAGOS_EN_LINEA, whatsappEquipo } from '@/contenido'

const ancho = 'max-w-6xl mx-auto px-4'
const seccion = 'py-16 sm:py-24'
const h2 = 'text-[32px] sm:text-[40px] leading-tight font-extrabold tracking-tight text-azul'
const bajada = 'mt-3 text-[18px] sm:text-[19px] text-texto-2 max-w-2xl'

const FUNCIONES = [
  { Icono: MessageSquareText, t: 'Registra con un mensaje', d: 'Escribe, dicta o manda una foto. Un mensaje es una venta completa.' },
  { Icono: Boxes, t: 'Inventario en tienda y bodega', d: 'Ve y ajusta tu stock, pasa productos entre tienda y bodega y filtra por categoría.' },
  { Icono: ReceiptText, t: 'Compras y gastos', d: 'Mercadería, insumos, arriendo o sueldos, en el mismo lugar.' },
  { Icono: Wallet, t: 'Caja del día', d: 'Tus movimientos separados en efectivo, tarjeta y transferencia.' },
  { Icono: CalendarRange, t: 'Tu mes en simple', d: 'Qué vendiste más, cuánto entró y cómo crecen tus ventas.' },
  { Icono: Lightbulb, t: 'Un asesor para tu negocio', d: 'Pide un análisis con recomendaciones para vender más (plan Master).' },
]

const PASOS = [
  {
    t: 'Crea tu cuenta gratis y carga tu stock',
    d: 'En un minuto, desde el celular, y te ayudamos a cargar tus productos. Si vendes cosas sueltas, crea un producto general (ej. "Aros $5.000").',
  },
  { t: 'Registra cada venta', d: 'Con botones o con un mensaje. Eliges cómo te pagaron y listo.' },
  { t: 'Entiende tu negocio', d: 'Tu caja al día, tu resumen del mes y, si quieres, recomendaciones de un asesor.' },
]

const iniciales = (n: string) =>
  n
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')

export default function Inicio() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:rounded-lg">
        Saltar al contenido
      </a>
      <Navegacion />

      <main id="contenido">
        {/* ---------- 1. Inicio ---------- */}
        <section id="inicio" className="bg-crema">
          <div className={`${ancho} py-12 sm:py-20 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center`}>
            <div>
              <p className="inline-block rounded-full bg-white border border-borde px-4 py-1.5 text-[15px] font-semibold text-azul">
                Stock y contabilidad sencilla
              </p>
              <h1 className="mt-5 text-[40px] sm:text-[56px] leading-[1.05] font-extrabold tracking-tight text-azul">
                Registra una venta en un mensaje. Arqueo ordena el resto.
              </h1>
              <p className="mt-5 text-[19px] sm:text-[21px] text-texto max-w-xl">
                Para tiendas y emprendedores que hoy anotan en cuaderno. Escribe, dicta o manda una foto: Arqueo registra la venta,
                descuenta el stock y te deja la caja cuadrada.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Enlace evento="Empieza gratis" datos={{ lugar: 'inicio' }} href={LINKS.registro} className={boton.relleno + ' sm:!px-8'}>
                  Empieza gratis
                </Enlace>
                <a href="#como-funciona" className={boton.borde}>
                  Ver cómo funciona
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[16px] font-medium text-texto">
                {['14 días de Master gratis', 'Sin tarjeta de crédito', 'Funciona en el celular'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-terracota" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <Celular />
          </div>
        </section>

        {/* ---------- 2. Qué es ---------- */}
        <section id="que-es" className={`${seccion} bg-white`}>
          <div className={ancho}>
            <h2 className={h2}>Chao cuaderno. Hola orden.</h2>
            <p className={bajada}>
              Cuando el local se llena, nadie alcanza a anotar bien. Se pierden ventas, el stock no cuadra y cerrar el mes es un dolor de
              cabeza. Arqueo registra todo con un solo mensaje, para que tengas tu negocio ordenado sin dejar de atender.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { Icono: NotebookPen, t: 'Ventas que se pierden', d: 'Lo que no se anota, no existe.' },
                { Icono: PackageX, t: 'Stock que no cuadra', d: 'No sabes qué te queda hasta que falta.' },
                { Icono: Calculator, t: 'Caja difícil de cerrar', d: 'Al final del día, las cuentas no calzan.' },
              ].map(({ Icono, t, d }) => (
                <div key={t} className="rounded-3xl bg-crema border border-borde p-6">
                  <p className="text-[13px] font-bold uppercase tracking-wider text-terracota-osc">Antes</p>
                  <Icono size={30} className="mt-3 text-terracota" aria-hidden />
                  <h3 className="mt-3 text-[20px] font-bold text-azul">{t}</h3>
                  <p className="mt-1 text-[17px] text-texto-2">{d}</p>
                </div>
              ))}
              <div className="rounded-3xl bg-azul text-white p-6">
                <p className="text-[13px] font-bold uppercase tracking-wider text-white/80">Con Arqueo</p>
                <Sparkles size={30} className="mt-3 text-white" aria-hidden />
                <p className="mt-3 text-[20px] font-bold leading-snug">
                  Ahorras tiempo en stock y plata, y entiendes de verdad cómo va tu negocio.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 3. Funciones ---------- */}
        <section id="funciones" className={`${seccion} bg-crema`}>
          <div className={ancho}>
            <h2 className={h2}>Todo tu negocio en una app</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FUNCIONES.map(({ Icono, t, d }) => (
                <div key={t} className="rounded-3xl bg-white border border-borde p-6">
                  <div className="w-12 h-12 rounded-2xl bg-crema flex items-center justify-center">
                    <Icono size={26} className="text-azul" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-[20px] font-bold text-azul">{t}</h3>
                  <p className="mt-1 text-[17px] text-texto-2">{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 flex items-start sm:items-center gap-3 rounded-2xl bg-white border border-borde px-5 py-4 text-[17px] text-texto">
              <WifiOff size={24} className="text-terracota shrink-0" aria-hidden />
              ¿Se cae internet o la IA? Arqueo sigue funcionando: registras con botones y no pierdes nada.
            </p>
          </div>
        </section>

        {/* ---------- 4. Cómo funciona ---------- */}
        <section id="como-funciona" className={`${seccion} bg-white`}>
          <div className={ancho}>
            <h2 className={h2}>Empieza en tres pasos</h2>
            <ol className="mt-10 grid gap-4 lg:grid-cols-3">
              {PASOS.map((p, i) => (
                <li key={p.t} className="rounded-3xl bg-crema border border-borde p-6">
                  <span className="flex w-12 h-12 items-center justify-center rounded-full bg-azul text-white text-[22px] font-extrabold" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[21px] font-bold text-azul">{p.t}</h3>
                  <p className="mt-1 text-[17px] text-texto-2">{p.d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Enlace evento="Empieza gratis" datos={{ lugar: 'pasos' }} href={LINKS.registro} className={boton.relleno + ' w-full sm:w-auto'}>
                Crear mi cuenta gratis
              </Enlace>
            </div>
          </div>
        </section>

        {/* ---------- 5. Para quién es ---------- */}
        <section className={`${seccion} bg-azul text-white`}>
          <div className={`${ancho} grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center`}>
            <div>
              <h2 className="text-[32px] sm:text-[40px] leading-tight font-extrabold tracking-tight">Hecho para el comercio de barrio</h2>
              <p className="mt-4 text-[19px] text-white/90 max-w-xl">
                Tiendas, emprendedores de ferias y negocios con productos físicos que hoy llevan todo en cuaderno o en la memoria. Si atiendes
                en mesón y no tienes tiempo para un sistema complicado, Arqueo es para ti.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-3xl bg-white/10 border border-white/20 p-6">
                <Lock size={28} aria-hidden />
                <h3 className="mt-3 text-[21px] font-bold">Tus números son solo tuyos</h3>
                <p className="mt-1 text-[17px] text-white/90">El equipo de Arqueo no revisa cuánto vendes ni cuánto ganas.</p>
              </div>
              <div className="rounded-3xl bg-white/10 border border-white/20 p-6">
                <HandHeart size={28} aria-hidden />
                <h3 className="mt-3 text-[21px] font-bold">No estás solo</h3>
                <p className="mt-1 text-[17px] text-white/90">Te ayudamos a empezar y respondemos tus dudas por correo o Instagram.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 6. Testimonio (solo si es real) ---------- */}
        {MOSTRAR_TESTIMONIO && (
          <section className={`${seccion} bg-white`}>
            <figure className={`${ancho} max-w-3xl text-center`}>
              <blockquote className="text-[24px] sm:text-[28px] font-semibold leading-snug text-azul">“{TESTIMONIO.texto}”</blockquote>
              <figcaption className="mt-4 text-[17px] text-texto-2">
                {TESTIMONIO.nombre} · {TESTIMONIO.negocio}
              </figcaption>
            </figure>
          </section>
        )}

        {/* ---------- 7. Planes ---------- */}
        <section id="planes" className={`${seccion} bg-crema`}>
          <div className={ancho}>
            <h2 className={h2}>Empieza gratis. Crece cuando quieras.</h2>
            <p className={bajada}>Al crear tu cuenta tienes 14 días de Master gratis, con todo incluido y sin tarjeta. Después eliges: contratas un plan o sigues gratis con Start.</p>
            <div className="mt-12">
              <Planes />
            </div>
            <p className="mt-8 text-center text-[17px] text-texto">
              {PAGOS_EN_LINEA ? (
                <>Para contratar Smart o Master, crea tu cuenta y paga desde la app (Menú → Mi plan) con Mercado Pago: un mes, o automático cada mes.</>
              ) : (
                <>
                  Para contratar Smart o Master, crea tu cuenta y{' '}
                  <a href="#contacto" className="font-semibold text-azul underline underline-offset-4">
                    escríbenos
                  </a>
                  . Te contamos cómo pagar y activamos tu plan.
                </>
              )}{' '}
              Se paga por mes: el mes parte el día en que pagas y te avisamos 3 días antes de que se acabe. Si no renuevas, pasas a Start (gratis)
              sin perder tus datos.
            </p>
          </div>
        </section>

        {/* ---------- 8. Quiénes somos ---------- */}
        <section id="nosotros" className={`${seccion} bg-white`}>
          <div className={ancho}>
            <h2 className={h2}>{NOSOTROS.titulo}</h2>
            <p className={bajada}>{NOSOTROS.bajada}</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {NOSOTROS.ideas.map((i) => (
                <li key={i.t} className="rounded-3xl bg-crema border border-borde p-6">
                  <h3 className="text-[20px] font-bold text-azul">{i.t}</h3>
                  <p className="mt-2 text-[17px] text-texto-2">{i.d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[19px] sm:text-[21px] font-semibold text-azul max-w-3xl">{NOSOTROS.porQue}</p>
            <h3 className="mt-14 text-[26px] font-extrabold text-azul">El equipo</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {EQUIPO.map((p) => (
                <li key={p.nombre} className="rounded-3xl bg-crema border border-borde p-6 text-center">
                  {p.foto ? (
                    <Image src={`/equipo/${p.foto}`} alt={`Foto de ${p.nombre}`} width={176} height={176} className="mx-auto w-44 h-44 rounded-full object-cover bg-white border border-borde" />
                  ) : (
                    <span className="mx-auto flex w-44 h-44 items-center justify-center rounded-full bg-white border border-borde text-[44px] font-extrabold text-azul" aria-hidden>
                      {iniciales(p.nombre)}
                    </span>
                  )}
                  <h3 className="mt-4 text-[20px] font-bold text-azul">{p.nombre}</h3>
                  <p className="text-[16px] text-texto-2">{p.rol}</p>
                  {p.linkedin && (
                    <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block min-h-11 py-2 text-[16px] font-semibold text-azul underline">
                      LinkedIn<span className="sr-only"> de {p.nombre}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 9. Preguntas frecuentes ---------- */}
        <section id="preguntas" className={`${seccion} bg-crema`}>
          <div className={`${ancho} max-w-3xl`}>
            <h2 className={h2}>Preguntas frecuentes</h2>
            <div className="mt-8 space-y-3">
              {PREGUNTAS.map((q) => (
                <details key={q.p} className="group rounded-2xl bg-white border border-borde">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 min-h-14 text-[18px] font-semibold text-azul [&::-webkit-details-marker]:hidden">
                    {q.p}
                    <ChevronDown size={22} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="px-5 pb-5 text-[17px] text-texto">{q.r}</p>
                  {'whatsapp' in q && q.whatsapp && (
                    <div className="px-5 pb-5 -mt-2">
                      <Enlace
                        evento="WhatsApp"
                        datos={{ lugar: 'preguntas' }}
                        href={whatsappEquipo(q.whatsapp)}
                        externo
                        className="inline-flex items-center gap-2 min-h-11 font-semibold text-azul underline"
                      >
                        <MessageCircle size={20} aria-hidden /> Escríbenos por WhatsApp
                      </Enlace>
                    </div>
                  )}
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 10. Contacto ---------- */}
        <section id="contacto" className={`${seccion} bg-white`}>
          <div className={`${ancho} grid gap-10 lg:grid-cols-[1fr_1.4fr]`}>
            <div>
              <h2 className={h2}>Probemos Arqueo en tu tienda</h2>
              <p className={bajada}>Déjanos tus datos y te ayudamos a dejarlo funcionando en tu negocio.</p>
              <ul className="mt-8 space-y-3 text-[17px]">
                <li>
                  <Enlace
                    evento="WhatsApp"
                    datos={{ lugar: 'contacto' }}
                    href={whatsappEquipo('Hola! Quiero saber más de Arqueo para mi tienda.')}
                    externo
                    className="inline-flex items-center gap-3 min-h-11 font-semibold text-azul hover:underline"
                  >
                    <MessageCircle size={22} aria-hidden /> WhatsApp {CONTACTO.whatsappTexto}
                  </Enlace>
                </li>
                <li>
                  <Enlace evento="Correo" href={`mailto:${CONTACTO.correo}`} className="inline-flex items-center gap-3 min-h-11 font-semibold text-azul hover:underline">
                    <Mail size={22} aria-hidden /> {CONTACTO.correo}
                  </Enlace>
                </li>
                {CONTACTO.instagram && (
                  <li>
                    <Enlace
                      evento="Instagram"
                      href={`https://instagram.com/${CONTACTO.instagram}`}
                      externo
                      className="inline-flex items-center gap-3 min-h-11 font-semibold text-azul hover:underline"
                    >
                      <Camera size={22} aria-hidden /> Instagram
                    </Enlace>
                  </li>
                )}
                <li className="inline-flex items-center gap-3 min-h-11 text-texto">
                  <MapPin size={22} aria-hidden /> {CONTACTO.ciudad}
                </li>
              </ul>
            </div>
            <Formulario />
          </div>
        </section>

        {/* ---------- 11. ¿Ya usas Arqueo? ---------- */}
        <section className="bg-azul">
          <div className={`${ancho} py-10 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left`}>
            <p className="text-[24px] font-bold text-white">¿Ya usas Arqueo?</p>
            <Enlace evento="Ya soy cliente" href={LINKS.app} externo className={boton.blanco + ' w-full sm:w-auto'}>
              Entrar a la app
            </Enlace>
          </div>
        </section>
      </main>

      {/* ---------- Pie de página ---------- */}
      <footer className="bg-[#121D38] text-white">
        <div className={`${ancho} py-12 grid gap-8 sm:grid-cols-2 sm:items-start`}>
          <div>
            <p className="text-[22px] font-extrabold tracking-tight">ARQUEO</p>
            <p className="text-[16px] text-white/80">Stock y contabilidad sencilla</p>
          </div>
          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end text-[16px]">
              <li><a href="#funciones" className="inline-block py-2.5 hover:underline">Funciones</a></li>
              <li><a href="#planes" className="inline-block py-2.5 hover:underline">Planes</a></li>
              <li><a href="#contacto" className="inline-block py-2.5 hover:underline">Contacto</a></li>
              <li><Link href="/privacidad" className="inline-block py-2.5 hover:underline">Privacidad</Link></li>
              <li><Link href="/terminos" className="inline-block py-2.5 hover:underline">Términos</Link></li>
            </ul>
          </nav>
        </div>
        <p className={`${ancho} pb-8 text-[15px] text-white/70`}>© 2026 Arqueo · Santiago, Chile</p>
      </footer>
    </>
  )
}
