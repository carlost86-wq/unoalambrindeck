# PRD — Unoa Proyectos (Landing de servicios de instalación)

## Problem Statement (original)
Crear una página para ofrecer el servicio de instalación de deck para piso, deck para techo, lambrin interior, lambrin exterior y en general los productos que vende prosarq.com.mx (sin ligar esa página). Debe tener sección de contacto, portafolio de instalaciones, testimonios, etc. Página elegante y simple de entender, con servicio en todo México. Oficinas: Av. Paseo de los Girasoles 117, Privadas del Sauce 2, Escobedo NL 66053.

## User Choices
- Marca: "Unoa Proyectos" (basada en dominio unoaproyectos.com).
- Contacto: teléfono/WhatsApp + email (ctorres@unoaproyectos.com).
- Formulario: guarda en base de datos; email real vía Resend se conectará después.
- Imágenes: stock profesional (sin fotos reales aún).
- Estilo: oscuro elegante + tonos madera cálidos.

## Architecture
- Frontend: React (CRA + craco), Tailwind, framer-motion, sonner, lucide-react. Single-page con secciones ancladas.
- Backend: FastAPI + MongoDB (motor). Rutas bajo /api.
- Email: Resend (preparado, inactivo hasta tener API key).

## Personas
- Dueño de casa/empresa que busca instalar deck, lambrin o paneles y solicita cotización.
- Arquitecto/contratista que evalúa al proveedor por portafolio y testimonios.

## Implemented (2026-06-20)
- Hero con CTA, badge "Servicio en todo México" y stats.
- Sección Servicios (8 tarjetas: deck piso/techo, lambrin int/ext, panel SPC, piso SPC, piedra PU, vigas).
- Portafolio en bento grid asimétrico.
- Nosotros / ¿Por qué elegirnos? con 4 diferenciadores.
- Testimonios con calificaciones.
- Contacto: formulario (guarda en MongoDB) + datos de oficina + mapa embebido de Google.
- Botón flotante de WhatsApp, navbar glassmorphism, footer.
- Backend: POST /api/contact, GET /api/contacts. Pruebas 100% (backend + frontend).

## Backlog / Próximos pasos
- P0: Activar Resend (API key) para envío real de correos a ctorres@unoaproyectos.com.
- P1: Actualizar teléfono/WhatsApp reales (placeholder +52 81 1234 5678) y fotos reales del portafolio.
- P1: Panel admin protegido para ver solicitudes (GET /api/contacts hoy es público).
- P2: Rate limiting / captcha en el formulario; SEO/meta/Open Graph; blog o catálogo descargable.
