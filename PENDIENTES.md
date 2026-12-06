# Pendientes de la página web de Arqueo

Todo el contenido (textos, planes, precios, links, equipo, preguntas) está en `src/contenido.ts`.

## Arreglos del 6-dic-2026
- [x] **WhatsApp de Arqueo +56 9 6119 7271** (`CONTACTO.whatsapp` + `whatsappEquipo`, igual que la web de Servicio): en Contacto, en la pregunta "¿Cómo contrato Smart o Master?" (botón) y en el error del formulario.
- [x] Revisado: "Quiero Smart" → `mpago.la/27jkQ17` y "Quiero Master" → `mpago.la/2NDQRgi`, iguales a `lib/planes.ts` de la app. "Empieza gratis" → `arqueo-delta.vercel.app/registro`; "Ya soy cliente" → la app.
- [x] Revisado en celular (375 px) y computador (1280 px).
- [ ] Probar en tu celular que el botón de WhatsApp abre el chat con el mensaje escrito.

- [ ] **Correr `contactos_web.sql` en Supabase** (crea la tabla donde se guarda el formulario).
- [ ] **Variables en Vercel** (proyecto arqueo-web → Settings → Environment Variables):
  - `RESEND_API_KEY`: la misma del proyecto de la app (para el correo de aviso al equipo).
  - `NEXT_PUBLIC_SITIO_URL`: la dirección final de la página (ej. https://arqueo.cl), cuando la tengan.
- [ ] **Testimonio real** de una tienda piloto, con su permiso. Luego, `MOSTRAR_TESTIMONIO = true`.
- [ ] **Fotos del equipo**: dejarlas en `public/equipo/` y escribir el nombre del archivo en `EQUIPO`.
- [ ] **LinkedIn** de cada integrante, en `EQUIPO`.
- [ ] **Privacidad**: revisar el borrador en `/privacidad`.
- [ ] **Dominio propio** (ej. arqueo.cl), cuando lo compren.
