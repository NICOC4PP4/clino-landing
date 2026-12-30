# Clino — Landing B2B (Consultorios y Policonsultorios en Argentina)

Landing page estática de alta conversión diseñada para **Cloudflare Pages Free** (costo **ARS 0**, uso comercial permitido, SSL automático y CDN global), sin build steps ni dependencias pesadas.

## 1. Configuración rápida antes de publicar (1 minuto)

Abrí [`app.js`](./app.js) y reemplazá en las primeras líneas tu número real de WhatsApp (formato internacional sin `+`, ej. `54911` + número sin 15) y tu email de contacto:

```js
const CLINO_WHATSAPP_NUMBER = "5491100000000"; // Tu número real acá
const CLINO_CONTACT_EMAIL = "hola@clino.com.ar";
```

## 2. Cómo publicar gratis en Cloudflare Pages (3 pasos)

1. Entrá a [dash.cloudflare.com](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Seleccioná el repositorio **`NICOC4PP4/clino-landing`**.
3. En la configuración de build usá exactamente:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(dejar vacío)*
   - **Build output directory:** `/` *(o `.`)*

Al terminar (~20 segundos), tu landing queda online con HTTPS automático en **`https://clino-landing.pages.dev`** (o el nombre de proyecto que elijas en Cloudflare).

## 3. Cuando quieras sumar tu dominio `.com.ar`

1. Registrá `clino.com.ar` en **NIC Argentina** vía TAD (**ARS 8.500/año** de arancel oficial).
2. En Cloudflare Pages -> **Custom domains** -> agregá `clino.com.ar` y delegá los DNS en TAD a los nameservers de Cloudflare (SSL gratuito incluido).

> **Tip estratégico de arquitectura:** Mantené esta landing B2B en su propio dominio raíz separado de los portales donde reservan turnos los pacientes, para evitar restricciones de píxeles Health & Wellness en plataformas publicitarias.
