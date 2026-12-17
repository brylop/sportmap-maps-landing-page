# Propuesta de aviso de cookies — landing SportMaps

Estado: PROPUESTA. No hay componente activado ni código cambiado para esto.

## Qué rastrea hoy la landing

| Elemento | Dónde | Detalle |
|---|---|---|
| Google Tag Manager `GTM-MVLB9J7C` | `frontend/index.html` (script en `<head>` + iframe `<noscript>`) | Carga en TODA visita, sin consentimiento previo. Lo que dispare (GA4, Ads, Pixel, etc.) depende de cómo esté configurado el contenedor en el panel de GTM, que no está en el repo: hay que revisarlo ahí. |
| Eventos `dataLayer` / `gtag` | `frontend/src/hooks/useAnalytics.ts` (usado en `RolePricingCard` y `RolePricingSection`) | Empuja `select_plan`, `toggle_billing`, `view_pricing`. Si GTM tiene GA4 conectado, esos eventos salen a Google. |
| Meta Pixel / TikTok / LinkedIn / Hotjar / Clarity | No hay código en el repo | Pueden estar inyectados vía GTM (verificar). `index.html` solo tiene la meta `facebook-domain-verification` (no rastrea). |
| `localStorage` propio | `ThemeProvider` (tema claro/oscuro), `BlackFriday` (barra cerrada), cliente Supabase (`storage: localStorage`, sesión) | Técnico / preferencia. No requiere consentimiento, pero conviene mencionarlo. |
| Cookie de sidebar | `components/ui/sidebar.tsx` | Preferencia de UI, técnica. |
| Formularios | `components/forms/*` → Supabase | No son cookies; son datos personales (cubiertos por la política de privacidad). |

Conclusión: el único rastreador confirmado es GTM, que hoy carga antes de que el usuario acepte nada. La Ley 1581 de 2012 (Colombia) exige autorización previa para tratar datos personales; si GTM dispara GA4 con IP/ID de cliente, lo prudente es condicionarlo al consentimiento.

## Propuesta

1. Revisar en el panel de GTM qué etiquetas hay publicadas y anotarlas aquí.
2. Quitar el snippet de GTM de `index.html` y cargarlo solo tras aceptar (cargador dinámico), guardando la decisión en `localStorage` (`sm_cookie_consent` = `accepted` | `rejected`).
3. Banner simple al pie con dos botones iguales (Aceptar / Solo necesarias) y enlace a la política de privacidad de la app: `https://app.sportmaps.co/politica-de-privacidad`.
4. Nota de prerender: el sitio se prerenderiza con Puppeteer; el banner debe montarse solo en cliente (`useEffect`) para no quedar en el HTML estático.

## Componente propuesto (NO activado; no se importó en `App.tsx`)

```tsx
// frontend/src/components/CookieNotice.tsx
import { useEffect, useState } from "react";

const KEY = "sm_cookie_consent";
const GTM_ID = "GTM-MVLB9J7C";

function cargarGTM() {
  if (document.getElementById("gtm-loader")) return;
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-loader";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const v = localStorage.getItem(KEY);
    if (v === "accepted") cargarGTM();
    else if (!v) setVisible(true);
  }, []);

  const decidir = (v: "accepted" | "rejected") => {
    localStorage.setItem(KEY, v);
    if (v === "accepted") cargarGTM();
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <div role="dialog" aria-label="Aviso de cookies"
      className="fixed bottom-0 inset-x-0 z-50 bg-white border-t p-4 text-sm flex flex-wrap items-center gap-3 justify-between">
      <p className="max-w-3xl">
        Usamos cookies de analítica para mejorar el sitio. Puedes aceptarlas o usar solo las necesarias.{" "}
        <a className="underline" href="https://app.sportmaps.co/politica-de-privacidad">Política de privacidad</a>
      </p>
      <div className="flex gap-2">
        <button className="border rounded px-3 py-1" onClick={() => decidir("rejected")}>Solo necesarias</button>
        <button className="border rounded px-3 py-1" onClick={() => decidir("accepted")}>Aceptar</button>
      </div>
    </div>
  );
}
```

Para activarlo: crear el archivo, montarlo en `App.tsx` y borrar el snippet GTM de `index.html` (head y noscript). Antes, confirmar con quien administra GTM que no hay etiquetas que dependan de que cargue siempre.
