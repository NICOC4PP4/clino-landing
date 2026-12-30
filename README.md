# Clino — Landing B2B (Consultorios y Policonsultorios en Argentina)

Landing page estática de alta conversión desplegada gratis en **Vercel** (**`https://clino-landing.vercel.app`**, costo **ARS 0**, HTTPS automático y CDN global), sin build steps ni dependencias pesadas.

## 1. Integración de leads (Programa Fundadores)

El formulario `#founderForm` de [`index.html`](./index.html) envía los datos en vivo mediante `POST` JSON al backend de **`clino-app`**:

```js
const CLINO_LEADS_API =
  window.CLINO_LEADS_API || "https://clino-app-khaki.vercel.app/api/leads";
```

Las solicitudes se persisten en la tabla `founder_leads` de PostgreSQL (con protección honeypot anti-spam y CORS acotado a los orígenes permitidos).

## 2. Desarrollo / preview local

Podés servir esta carpeta estática con cualquier servidor HTTP (`python3 -m http.server 8080`) o conectarla a Vercel / Cloudflare Pages (sin build command, output directory `.`).

## 3. Cuando quieras sumar tu dominio `.com.ar`

1. Registrá `clino.com.ar` en **NIC Argentina** vía TAD (**ARS 8.500/año** de arancel oficial).
2. En Cloudflare Pages -> **Custom domains** -> agregá `clino.com.ar` y delegá los DNS en TAD a los nameservers de Cloudflare (SSL gratuito incluido).

> **Tip estratégico de arquitectura:** Mantené esta landing B2B en su propio dominio raíz separado de los portales donde reservan turnos los pacientes, para evitar restricciones de píxeles Health & Wellness en plataformas publicitarias.
