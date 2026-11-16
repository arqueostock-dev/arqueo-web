# Pendientes de la página web de Arqueo

Todo el contenido (textos, planes, precios, links, equipo, preguntas) está en `src/contenido.ts`.

- [ ] **Correr `contactos_web.sql` en Supabase** (crea la tabla donde se guarda el formulario).
- [ ] **Variables en Vercel** (proyecto arqueo-web → Settings → Environment Variables):
  - `RESEND_API_KEY`: la misma del proyecto de la app (para el correo de aviso al equipo).
  - `NEXT_PUBLIC_SITIO_URL`: la dirección final de la página (ej. https://arqueo.cl), cuando la tengan.
- [ ] **Testimonio real** de una tienda piloto, con su permiso. Luego, `MOSTRAR_TESTIMONIO = true`.
- [ ] **Fotos del equipo**: dejarlas en `public/equipo/` y escribir el nombre del archivo en `EQUIPO`.
- [ ] **LinkedIn** de cada integrante, en `EQUIPO`.
- [ ] **Privacidad**: revisar el borrador en `/privacidad`.
- [ ] **Dominio propio** (ej. arqueo.cl), cuando lo compren.
