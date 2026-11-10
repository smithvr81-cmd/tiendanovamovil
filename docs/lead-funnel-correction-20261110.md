# Corrección del recorrido de consultas, 10/11/2026

## Cambios
- El modal pide tres datos visibles: nombre, teléfono y ciudad. El producto detectado queda preseleccionado; modelo y presupuesto se pueden editar en un desplegable.
- Después de guardar, se navega a WhatsApp en la misma pestaña, evitando depender de una ventana emergente después de una petición asíncrona. Se conserva enlace manual de respaldo.
- La conversión existente de Google Ads «Contacto» sigue representando exclusivamente un formulario con guardado confirmado y ID de solicitud.
- `whatsapp_cta_click` es el botón inicial; `whatsapp_handoff` es un intento de navegación a WhatsApp posterior al guardado, deduplicado por solicitud. No significa mensaje enviado, recibido o venta.
- El evento de WhatsApp omite mensaje, datos personales y query string. Se respeta el consentimiento para eventos y datos de conversiones mejoradas.
- La nueva etiqueta opcional `NEXT_PUBLIC_GOOGLE_ADS_HANDOFF_LABEL` no tiene valor por defecto. Debe corresponder a una acción secundaria distinta del objetivo de formulario; no se creó ni configuró durante esta corrección.
- La API rechaza errores evidentes de autocompletado: un correo como nombre, producto o ciudad. No borra ni modifica registros existentes.
- Rutas específicas A17 y ZTE sin precio, stock, RAM ni garantía no confirmados. Los destinos publicitarios todavía requieren edición en Google Ads.

## Límites de medición
No hay GA4/GTM accesible ni una etiqueta secundaria verificada. El evento nuevo queda preparado en el código/dataLayer; no existe todavía un reporte agregado nuevo de pasos a WhatsApp en Ads. La acción «Contacto» histórica no se renombró ni se cambió su uso para pujas. Solo WhatsApp Business/CRM o revisión humana puede acreditar mensaje recibido y lead válido.

## Verificación
- 108 pruebas específicas de captura, navegación, consentimiento y páginas: aprobadas.
- Batería completa: 212 pruebas, 210 aprobadas y 2 fallos preexistentes del catálogo. El catálogo base tiene 30 productos y dos imágenes remotas; sus pruebas antiguas exigen 28 y todas las imágenes locales. No se cambió el catálogo.
- Build Next.js webpack: aprobado.
- `git diff --check`: aprobado.
- `npm run lint`: no ejecutable con el script heredado `next lint`, retirado en Next 16; no se afirma lint aprobado.
- No se enviaron solicitudes reales ni pruebas al almacén de leads. Las pruebas de guardado usan respuestas simuladas. La inspección visual no sustituye prueba comercial real ni confirmación de WhatsApp recibido.
