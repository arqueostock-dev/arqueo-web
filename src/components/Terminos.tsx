// =========================================================
// Términos y condiciones de Arqueo (Stock y Servicio).
// El MISMO archivo está en arqueo-web y en arqueo-servicio-web: si cambias
// uno, copia el otro igual y sube VERSION_TERMINOS (las apps la guardan
// al aceptar).
// Los datos entre corchetes [ ] los debe completar el dueño de Arqueo.
// Recomendado: que un abogado lo revise antes de usarlo como definitivo.
// =========================================================

import type { ReactNode } from 'react'

export const VERSION_TERMINOS = '2026-12-09'
export const FECHA_TERMINOS = '9 de diciembre de 2026'

// ---- Datos de la empresa ----
// Si quedan vacíos, la página dice "en trámite".
// Apenas estén, se completan aquí (en las DOS webs) y se sube VERSION_TERMINOS.
const EMPRESA = {
  razonSocial: 'Inventa Tech SpA',
  rut: '78.572.645-6',
  domicilio: 'Paseo Colina Sur 14000, Colina, Región Metropolitana',
  ciudadTribunales: 'Santiago',
}

type Producto = 'stock' | 'servicio'


function S({ n, titulo, children }: { n: number; titulo: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[21px] font-bold text-azul">
        {n}. {titulo}
      </h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  )
}

export default function Terminos({ producto, correo, whatsapp }: { producto: Producto; correo: string; whatsapp: string }) {
  const nombre = producto === 'stock' ? 'Arqueo' : 'Arqueo Servicio'
  const queHace =
    producto === 'stock'
      ? 'una aplicación web para llevar el inventario, las ventas, las compras, los gastos, la caja, las ferias y los análisis de un negocio, con ayuda de inteligencia artificial'
      : 'una aplicación web para llevar reservas, arriendos, citas, cobros, clientes, propietarios y la caja de un negocio de servicios, con ayuda de inteligencia artificial'
  const datosTerceros =
    producto === 'stock'
      ? 'los datos de tus vendedores y, si los anotas, de tus clientes o proveedores'
      : 'los datos de tus huéspedes, arrendatarios, propietarios, clientes y ayudantes (nombres, teléfonos, RUT, fechas, montos, contratos y otros)'

  return (
    <div className="space-y-6 text-[16px] leading-relaxed text-texto">
      <p className="text-[14px] text-texto-2">
        Versión del {FECHA_TERMINOS}. Al marcar la casilla «Acepto los términos y condiciones» al crear tu cuenta o al contratar un plan,
        aceptas este documento. Léelo con calma: explica qué te entregamos, qué no, y las reglas para usar {nombre}.
      </p>

      <S n={1} titulo="Quiénes somos">
        <p>
          {nombre} es un servicio de{' '}
          {EMPRESA.razonSocial && EMPRESA.rut
            ? `${EMPRESA.razonSocial}, RUT ${EMPRESA.rut}`
            : 'Arqueo (razón social y RUT en trámite; se publicarán en esta página apenas estén)'}
          , con domicilio en {EMPRESA.domicilio}, Chile (en adelante, «Arqueo», «nosotros»). Puedes escribirnos a <b>{correo}</b> o por WhatsApp al <b>{whatsapp}</b>.
        </p>
        <p>
          Cuando decimos «tú» o «el cliente» hablamos de la persona o empresa que crea la cuenta y usa {nombre} para su negocio.
        </p>
      </S>

      <S n={2} titulo="Aceptación">
        <p>
          Para usar {nombre} tienes que ser mayor de 18 años y aceptar estos términos. Si creas la cuenta en nombre de una empresa, declaras que
          tienes facultades para obligarla, y la empresa queda obligada por estos términos.
        </p>
        <p>
          Estos términos se complementan con nuestra Política de privacidad. Si no estás de acuerdo con ellos, no crees la cuenta ni uses el
          servicio.
        </p>
      </S>

      <S n={3} titulo="Qué es el servicio">
        <p>
          {nombre} es {queHace}. Se usa por internet, desde el celular o el computador. No instalamos equipos ni programas en tu negocio.
        </p>
        <p>
          El servicio se entrega «tal como está» y va cambiando: podemos agregar, mejorar, cambiar o quitar funciones. Si quitamos algo
          importante de tu plan pagado, te avisaremos con anticipación razonable.
        </p>
      </S>

      <S n={4} titulo="Tu cuenta y tu clave">
        <p>
          Debes dar datos reales y mantenerlos al día. Eres responsable de cuidar tu clave y de todo lo que se haga con tu cuenta. Si sospechas
          que alguien entró sin permiso, avísanos de inmediato.
        </p>
        <p>
          Si das acceso a {producto === 'stock' ? 'vendedores' : 'ayudantes'} u otras personas, lo que ellos hagan en la app es tu
          responsabilidad. Tú decides qué permisos les das y debes quitárselos cuando ya no trabajen contigo.
        </p>
      </S>

      <S n={5} titulo="Prueba gratis">
        <p>
          Las cuentas nuevas pueden tener una prueba gratis (hoy, de 14 días) sin dejar tarjeta. Al terminar la prueba eliges un plan pagado
          para seguir usando todas las funciones. Si no eliges uno, la cuenta puede quedar limitada, solo para mirar, o suspendida. Podemos
          cambiar o terminar la prueba gratis para cuentas nuevas en cualquier momento.
        </p>
      </S>

      <S n={6} titulo="Planes, precios y pagos">
        <p>
          Los planes, lo que incluye cada uno y sus precios son los publicados en nuestro sitio o en la app al momento de contratar. Los precios
          están en pesos chilenos y se pagan por mes adelantado, por los medios de pago que te indiquemos.
        </p>
        <p>
          Si no pagas a tiempo, podemos limitar o suspender la cuenta hasta que se regularice. Podemos cambiar los precios: te avisaremos al
          menos 30 días antes y el cambio corre desde el siguiente período que pagues. Si no estás de acuerdo, puedes terminar el servicio antes
          de que el nuevo precio empiece.
        </p>
        <p>
          Lo ya pagado no se devuelve por períodos usados en parte, ni por no usar el servicio, salvo que la ley te dé derecho a ello. Cada
          plan tiene límites (por ejemplo, cantidad de mensajes con inteligencia artificial al mes); si los superas, la función puede detenerse
          hasta el mes siguiente o hasta que cambies de plan.
        </p>
      </S>

      <S n={7} titulo="Término y cancelación">
        <p>
          Puedes dejar de usar {nombre} cuando quieras avisándonos por correo o WhatsApp; el plan sigue activo hasta el final del período que
          pagaste.
        </p>
        <p>
          Podemos suspender o cerrar tu cuenta si no pagas, si no cumples estos términos, si la usas para algo ilegal o que dañe a otros o al
          servicio, o si lo exige una autoridad. Si es posible, te avisaremos antes.
        </p>
        <p>
          Después del término puedes pedirnos una copia de tus datos dentro de los 30 días siguientes. Pasado ese plazo podemos borrarlos
          definitivamente, salvo lo que la ley nos obligue a guardar.
        </p>
      </S>

      <S n={8} titulo="Tus datos son tuyos">
        <p>
          Todo lo que anotas en {nombre} ({producto === 'stock' ? 'productos, ventas, compras, gastos, caja' : 'reservas, arriendos, cobros, clientes, caja'}) es de tu negocio.
          Nos das permiso para guardarlo y procesarlo solo para entregarte el servicio, darte soporte, mantenerlo seguro y mejorarlo.
        </p>
        <p>
          <b>Confidencialidad:</b> el equipo de Arqueo no revisa cuánto vendes, cobras o ganas, ni los datos de tus clientes. Solo
          accederemos a tu información si tú lo pides para ayudarte, si es necesario para resolver un problema técnico o de seguridad, o si lo
          exige la ley o una autoridad. Para administrar el servicio vemos solo datos de la cuenta (nombre, plan, fechas, uso y costo de la
          inteligencia artificial), nunca montos de tu negocio.
        </p>
        <p>
          Respecto de {datosTerceros}, tú eres el responsable de esos datos y nosotros los tratamos por encargo tuyo, conforme a la Ley N° 19.628
          sobre protección de la vida privada y la Ley N° 21.719 sobre protección de datos personales. Tú declaras que los obtuviste de forma
          lícita, que tienes derecho a anotarlos y que informaste a esas personas cuando corresponda. Nosotros no los usamos para otros fines,
          no los vendemos y no los compartimos, salvo con los proveedores que necesitamos para funcionar.
        </p>
        <p>
          Usamos proveedores de confianza para alojar la app y la base de datos, procesar la inteligencia artificial, enviar correos y recibir
          pagos. Algunos están fuera de Chile, por lo que tus datos pueden guardarse o procesarse en otros países, con medidas de seguridad
          razonables.
        </p>
        <p>
          Hacemos respaldos y cuidamos la seguridad con medidas razonables, pero ningún sistema es infalible. Te recomendamos descargar tus
          reportes de vez en cuando y no usar {nombre} como única copia de información crítica.
        </p>
      </S>

      <S n={9} titulo="Inteligencia artificial">
        <p>
          {nombre} usa inteligencia artificial para entender lo que escribes, dictas o fotografías y para responder preguntas. La inteligencia
          artificial puede equivocarse: <b>revisa siempre lo que la app arma antes de confirmarlo</b>. Lo que confirmes queda como dato tuyo y
          es tu responsabilidad.
        </p>
        <p>
          Para funcionar, lo que envías a la inteligencia artificial (texto, audio transcrito o fotos) se manda a proveedores especializados.
          No usamos tus datos para entrenar modelos de inteligencia artificial de terceros.
        </p>
      </S>

      <S n={10} titulo="Los cálculos son una ayuda, no asesoría">
        <p>
          {producto === 'stock'
            ? 'Los cálculos de ganancias, costos, IVA, comisiones de máquinas de pago, ferias y análisis son estimaciones'
            : 'Los cálculos de cobros, reajustes, comisiones, deudas, ocupación y resúmenes son estimaciones'}{' '}
          hechas con los datos que tú anotas y con valores de referencia (por ejemplo, porcentajes aproximados de cada máquina de pago, el
          valor de la UF o la tasa del IVA). Pueden no coincidir con tu contrato, tu banco o tu situación tributaria.
        </p>
        <p>
          {nombre} no es asesoría contable, tributaria, legal ni financiera, y no emite boletas ni facturas ni reemplaza tus obligaciones ante
          el Servicio de Impuestos Internos u otras autoridades. Tú eres responsable de tus declaraciones, impuestos, documentos tributarios y
          {producto === 'servicio' ? ' contratos con tus clientes, arrendatarios y propietarios' : ' de las decisiones que tomes con esta información'}.
          Ante dudas, consulta a un contador o abogado.
        </p>
      </S>

      <S n={11} titulo="Uso permitido">
        <p>No puedes usar {nombre} para:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>actividades ilegales, fraudes, o vender productos o servicios prohibidos;</li>
          <li>anotar datos de personas sin tener derecho a hacerlo;</li>
          <li>intentar entrar a cuentas o datos de otros, o saltarse los límites de tu plan;</li>
          <li>copiar, revender, arrendar o desarmar la app (ingeniería inversa), o crear un servicio que compita usando el nuestro;</li>
          <li>sobrecargar el sistema, usar robots para extraer información, o subir virus o código dañino.</li>
        </ul>
      </S>

      <S n={12} titulo="Disponibilidad y soporte">
        <p>
          Hacemos lo posible para que {nombre} funcione siempre, pero no garantizamos que funcione sin interrupciones ni errores. Puede haber
          cortes por mantenimiento, fallas de internet, de tu equipo o de nuestros proveedores, o hechos fuera de nuestro control (fuerza mayor
          o caso fortuito).
        </p>
        <p>Damos soporte por WhatsApp y correo, en horario hábil y dentro de lo razonable.</p>
      </S>

      <S n={13} titulo="Límite de responsabilidad">
        <p>
          En lo que permita la ley, Arqueo no responde por ganancias que dejaste de recibir, ventas o clientes perdidos, multas o diferencias
          de impuestos, decisiones tomadas en base a la app, ni por datos perdidos por causas que no sean de nuestra responsabilidad.
        </p>
        <p>
          En cualquier caso, nuestra responsabilidad total hacia ti por cualquier reclamo relacionado con el servicio no superará lo que nos
          pagaste en los 3 meses anteriores al hecho que lo origina. Este límite no se aplica a los casos de dolo o culpa grave, ni limita los
          derechos que la ley declara irrenunciables.
        </p>
      </S>

      <S n={14} titulo="Si alguien reclama por lo que tú hiciste">
        <p>
          Si un tercero (por ejemplo, un cliente tuyo, un trabajador o una autoridad) reclama contra Arqueo por los datos que anotaste, por cómo
          usaste la app o por no cumplir estos términos o la ley, tú respondes por ese reclamo y por los costos razonables que nos cause.
        </p>
      </S>

      <S n={15} titulo="Propiedad intelectual">
        <p>
          La app, su diseño, su código, el nombre y el logo de Arqueo son nuestros. Te damos permiso para usar {nombre} mientras tu cuenta esté
          vigente, solo para tu negocio; no te transferimos ningún otro derecho. Si nos envías ideas o sugerencias, podemos usarlas libremente
          para mejorar el servicio.
        </p>
      </S>

      <S n={16} titulo="Cómo nos comunicamos">
        <p>
          Te escribiremos al correo o WhatsApp de tu cuenta para avisos del servicio, cobros, cambios en estos términos y para ayudarte a
          empezar. Los avisos enviados ahí se consideran recibidos.
        </p>
      </S>

      <S n={17} titulo="Cambios a estos términos">
        <p>
          Podemos actualizar estos términos. Si el cambio es importante, te avisaremos al menos 15 días antes y te pediremos aceptarlo de nuevo
          o podrás terminar el servicio sin costo antes de que rija. La versión vigente siempre estará publicada en esta página, con su fecha.
        </p>
      </S>

      <S n={18} titulo="Ley y tribunales">
        <p>
          Estos términos se rigen por las leyes de Chile. Cualquier diferencia la intentaremos resolver primero conversando. Si no se puede,
          será conocida por los tribunales ordinarios de justicia de la ciudad de {EMPRESA.ciudadTribunales}, sin perjuicio de los derechos que
          la Ley N° 19.496 sobre protección de los derechos de los consumidores y la Ley N° 20.416 te den, cuando correspondan.
        </p>
      </S>

      <S n={19} titulo="Otros">
        <p>
          Si alguna parte de estos términos fuera declarada inválida, el resto sigue vigente. No puedes ceder tu cuenta ni estos términos a
          otra persona sin nuestro acuerdo por escrito. Que no exijamos algo en un momento no significa que renunciemos a exigirlo después.
        </p>
      </S>
    </div>
  )
}
