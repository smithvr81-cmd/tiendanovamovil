# Tiendanovamovil

Tienda de tecnología desarrollada con Next.js y preparada para Vercel.

## Incluye

- Catálogo filtrable.
- Buscador.
- Botones de compra por WhatsApp al número +51 935 748 390.
- Formulario de contacto.
- Etiqueta base de Google Ads `AW-18345503163`.
- Consent Mode para analítica y publicidad.
- Captura de atribución: UTM, `gclid`, `gbraid`, `wbraid` y `fbclid`.
- Eventos separados `whatsapp_cta_click` (botón inicial), `generate_lead` / `lead_saved` (formulario guardado) y `whatsapp_handoff` (intento de navegar hacia WhatsApp). Ninguno acredita mensaje recibido ni venta.
- Navegación a WhatsApp en la misma pestaña después del guardado, para evitar ventanas emergentes bloqueadas.
- La etiqueta histórica `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL` se conserva como respaldo de la conversión de formulario guardado; NO mide chats recibidos.
- `NEXT_PUBLIC_GOOGLE_ADS_HANDOFF_LABEL` permite una acción distinta y secundaria para el paso a WhatsApp. Sin etiqueta verificada ni GA4/GTM conectado, este evento queda disponible en dataLayer pero no produce un informe agregado nuevo.
- Conversión directa del formulario en Google Ads cuando se configura `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`.
- Integraciones opcionales con GA4, Google Tag Manager y Meta Pixel mediante variables de entorno.
- Diseño responsive.
- SEO técnico, sitemap y datos estructurados.
- Accesibilidad y estados de catálogo.
- Encabezados básicos de seguridad.

## Variables de marketing

Usa `.env.example` como referencia. En Vercel configura las variables públicas necesarias en Production, Preview y Development según corresponda.

Las dos variables más importantes para las conversiones directas de Google Ads son:

```text
NEXT_PUBLIC_GOOGLE_ADS_HANDOFF_LABEL=<label de acción secundaria Paso a WhatsApp>
NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=<label de la acción formulario>
```

Los valores deben copiarse exactamente desde Google Ads. No deben inventarse.

## Publicación

Vercel detecta Next.js y ejecuta automáticamente `npm run build` cuando se actualiza la rama principal conectada al proyecto.
