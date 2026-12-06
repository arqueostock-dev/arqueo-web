// =========================================================
// src/contenido.ts — TODO EL CONTENIDO DE LA PÁGINA
// Textos, planes, precios, links, equipo y preguntas frecuentes.
// Para cambiar algo de la página, se cambia SOLO este archivo.
//
// Los planes copian lo que dice la app (arqueo → lib/planes.ts):
// mismos nombres, precios y lo que incluye cada uno. Si cambian allá,
// hay que cambiarlos aquí también.
// =========================================================

// ---------- Links ----------
export const LINKS = {
  /** La app (botón "Ya soy cliente" y "Entrar a la app") */
  app: 'https://arqueo-delta.vercel.app',
  /** Crear cuenta gratis en la app (todos los botones "Empieza gratis") */
  registro: 'https://arqueo-delta.vercel.app/registro',
  /** Dirección de esta página (para Google y para compartir). Cambiar cuando tengan dominio (ej. https://arqueo.cl) */
  sitio: process.env.NEXT_PUBLIC_SITIO_URL || 'https://arqueo-web.vercel.app',
}

// ---------- Contacto ----------
export const CONTACTO = {
  correo: 'arqueostock@gmail.com',
  instagram: 'arqueo_cl', // sin @ · vacío = no se muestra
  ciudad: 'Santiago, Chile',
  /** WhatsApp de Arqueo (+56 9 6119 7271), el mismo de la app */
  whatsapp: '56961197271',
  /** Cómo se muestra el número en la página */
  whatsappTexto: '+56 9 6119 7271',
}

/** Link para escribirle al equipo por WhatsApp con un mensaje ya escrito */
export const whatsappEquipo = (texto: string) => `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`

// ---------- Interruptores ----------
/** true = se muestran los precios · false = dice "Consúltanos" (Start siempre dice "Gratis") */
export const MOSTRAR_PRECIOS = true
/**
 * true = ya se cobra con Mercado Pago dentro de la app (MP_ACCESS_TOKEN puesto en Vercel de la app).
 * Los botones de Smart y Master llevan a la app (Menú → Mi plan) para pagar ahí.
 * false = los botones llevan al formulario de contacto y el equipo manda el link de pago.
 */
export const PAGOS_EN_LINEA = false

/**
 * Links de pago de Mercado Pago (suscripción mensual, uno por plan).
 * Con link: el botón "Quiero Smart/Master" abre Mercado Pago.
 * Vacío: el botón lleva al formulario de contacto.
 */
export const LINKS_PAGO: Partial<Record<PlanId, string>> = {
  smart: 'https://mpago.la/27jkQ17', // Smart  · $29.990 al mes
  master: 'https://mpago.la/2NDQRgi', // Master · $39.990 al mes
}
/** Mostrar el testimonio SOLO cuando sea real y con permiso de la tienda */
export const MOSTRAR_TESTIMONIO = false
export const TESTIMONIO = {
  texto: '[TESTIMONIO REAL DE UNA TIENDA PILOTO, CON PERMISO]',
  nombre: '[Nombre]',
  negocio: '[Negocio]',
}

// ---------- Planes (iguales a la app) ----------
export type PlanId = 'start' | 'smart' | 'master'
export type Plan = {
  id: PlanId
  nombre: string
  precio: number // pesos al mes (0 = gratis)
  lema: string
  destacado?: boolean // "Más elegido"
  incluye: string[]
}

export const PLANES: Plan[] = [
  {
    id: 'start',
    nombre: 'Start',
    precio: 0,
    lema: 'Ordena tu negocio',
    incluye: [
      'Inventario en tienda y bodega',
      'Registra ventas con botones',
      'Registra compras y gastos',
      'Movimientos del día',
    ],
  },
  {
    id: 'smart',
    nombre: 'Smart',
    precio: 29990,
    lema: 'Registra en un mensaje',
    incluye: [
      'Todo lo de Start',
      'Registra ventas, compras e inventario con un mensaje: escribe, dicta o manda una foto',
      'Pasa tu cuaderno a la app con una foto',
      'Caja separada por efectivo, débito, crédito y transferencia',
      'Tu resumen del mes: lo vendido, lo que entró y tus 5 productos estrella',
      'Gráfico de crecimiento de tus ventas',
      'Hasta 2 vendedores',
    ],
  },
  {
    id: 'master',
    nombre: 'Master',
    precio: 39990,
    lema: 'Tu asesor de negocio',
    destacado: true,
    incluye: [
      'Todo lo de Smart',
      'Cuánto te deja cada producto y cada vendedor',
      'Pregúntale a Arqueo lo que quieras de tu negocio',
      'Análisis profundo con recomendaciones para vender más, cuando lo pidas',
      'Vendedores sin límite',
    ],
  },
]

/** Tabla "Ver comparación completa" (✔ = incluido) */
export const COMPARACION: { funcion: string; start: boolean | string; smart: boolean | string; master: boolean | string }[] = [
  { funcion: 'Inventario en tienda y bodega', start: true, smart: true, master: true },
  { funcion: 'Registrar ventas con botones', start: true, smart: true, master: true },
  { funcion: 'Registrar compras y gastos', start: true, smart: true, master: true },
  { funcion: 'Movimientos del día', start: true, smart: true, master: true },
  { funcion: 'Registrar con un mensaje, dictado o foto', start: false, smart: true, master: true },
  { funcion: 'Pasar tu cuaderno con una foto', start: false, smart: true, master: true },
  { funcion: 'Caja por medio de pago', start: false, smart: true, master: true },
  { funcion: 'Tu resumen del mes', start: false, smart: true, master: true },
  { funcion: 'Gráfico de crecimiento', start: false, smart: true, master: true },
  { funcion: 'Cuánto te deja cada producto y vendedor', start: false, smart: false, master: true },
  { funcion: 'Pregúntale a Arqueo', start: false, smart: false, master: true },
  { funcion: 'Análisis profundo con recomendaciones', start: false, smart: false, master: true },
  { funcion: 'Vendedores', start: 'No', smart: 'Hasta 2', master: 'Sin límite' },
]

export const precioTexto = (n: number) => (n === 0 ? 'Gratis' : MOSTRAR_PRECIOS ? '$' + n.toLocaleString('es-CL') : 'Consúltanos')

// ---------- Equipo ----------
// Fotos: poner el archivo en public/equipo/ (ej. public/equipo/constanza.jpg) y escribir su nombre en "foto".
// Si "foto" o "linkedin" están vacíos, se muestran las iniciales / no se muestra el link.
// Fotos en public/equipo/ (cuadradas, fondo blanco). Si "foto" está vacío, se muestran las iniciales.
export const EQUIPO = [
  { nombre: 'Constanza Álvarez', rol: 'CEO & Co-Founder', foto: 'constanza-alvarez.jpg', linkedin: '' },
  { nombre: 'José Ignacio Muñoz', rol: 'CTO & Co-Founder', foto: 'jose-ignacio-munoz.jpg', linkedin: '' },
  { nombre: 'Diego Carreño', rol: 'CPO & Co-Founder', foto: 'diego-carreno.jpg', linkedin: '' },
]

// ---------- Quiénes somos: por qué hacemos Arqueo ----------
export const NOSOTROS = {
  titulo: 'Queremos sacarle los dolores de cabeza al que emprende',
  bajada:
    'Arqueo nació en el Magíster en Innovación y Emprendimiento de la Universidad Adolfo Ibáñez, después de conversar con decenas de comerciantes en Santiago. En cada conversación escuchamos lo mismo: el día se va entre atender, reponer, anotar en el cuaderno y sacar cuentas a fin de mes, y aun así cuesta saber si el negocio está ganando. Por eso lo construimos junto a tiendas reales que lo usan todos los días.',
  ideas: [
    {
      t: 'Menos cuentas, más tranquilidad',
      d: 'Que no tengas que adivinar cuánto vendiste, cuánto te queda ni cuánto ganaste. Arqueo hace las cuentas por ti y te las muestra en simple.',
    },
    {
      t: 'Hecho para cualquiera',
      d: 'Si sabes mandar un WhatsApp, sabes usar Arqueo. Nada de planillas eternas ni sistemas complicados: escribes como hablas y listo.',
    },
    {
      t: 'Tu tiempo, para tu negocio',
      d: 'Menos tiempo anotando y más tiempo para atender a tus clientes, crear tus productos y pensar en cómo crecer.',
    },
  ],
  porQue:
    'Creemos que los emprendedores y las pequeñas tiendas mueven al país, y que merecen herramientas tan buenas como las de una gran empresa, pero hechas a su medida: simples, cercanas y a un precio justo. Arqueo no quiere ser un sistema más. Queremos ser ese ayudante que ordena tu negocio para que tú te dediques a lo que te apasiona.',
}

// ---------- Preguntas frecuentes ----------
export const PREGUNTAS = [
  {
    p: '¿De verdad es gratis?',
    r: 'Start es gratis para siempre y sirve para ordenar tu inventario y registrar tus ventas. Smart y Master los activas con tu tarjeta en Mercado Pago: los primeros 14 días son gratis y, si cancelas antes, no se te cobra nada.',
  },
  {
    p: '¿Necesito saber de computación?',
    r: 'No. Si sabes mandar un WhatsApp, sabes usar Arqueo. Y te ayudamos a cargar tu stock al comienzo.',
  },
  { p: '¿Funciona en el celular?', r: 'Sí, en celular, tablet y computador, sin instalar nada.' },
  {
    p: '¿Qué pasa si se cae internet o la IA?',
    r: 'Sigues registrando con botones. No pierdes ventas.',
  },
  {
    p: '¿Quién ve mis ventas?',
    r: 'Solo tú y las personas que autorices. El equipo de Arqueo no revisa cuánto vendes ni cuánto ganas.',
  },
  {
    p: '¿Puedo tener vendedores?',
    r: 'Sí, cada uno con su propia cuenta, y tú decides qué puede hacer. Smart permite hasta 2 vendedores y Master, los que quieras.',
  },
  {
    p: '¿Cómo contrato Smart o Master?',
    r: 'Toca "Quiero Smart" o "Quiero Master" en esta página: lo activas en Mercado Pago con tu tarjeta (los primeros 14 días son gratis) y después creas tu cuenta en Arqueo con el mismo correo con el que pagaste. Tu plan se activa solo. Si tienes algún problema, escríbenos por WhatsApp.',
    whatsapp: 'Hola! Tengo una duda sobre cómo contratar Smart o Master en Arqueo.',
  },
  {
    p: '¿Cómo se paga? ¿Hay contrato?',
    r: PAGOS_EN_LINEA
      ? 'No hay contrato: pagas por mes. El mes parte el día en que pagas. Puedes pagar mes a mes (3 días antes de que se acabe te avisamos para que vuelvas a pagar) o dejar el pago automático con Mercado Pago, que cancelas cuando quieras. Si no pagas, tu cuenta pasa sola a Start (gratis) y no pierdes tus datos.'
      : 'No hay contrato: pagas por mes. El mes parte el día en que pagas, y 3 días antes de que se acabe te avisamos para que vuelvas a pagar. Si no pagas, tu cuenta pasa sola a Start (gratis) y no pierdes tus datos.',
  },
  { p: '¿Puedo cambiar de plan?', r: 'Sí, cuando quieras. Tus datos se mantienen.' },
]
