/**
 * Eventos de conversión del home hacia GTM (GTM-MVLB9J7C, ya instalado en
 * index.html). Se empuja al dataLayer; en GTM se mapea cada `event` a GA4.
 * Sin console.log y sin romper en el prerender (no hay window).
 *
 * Eventos:
 *  - cta_click   { ubicacion, accion }  accion: registro | demo | ver_mapi
 *  - role_select { rol }                tarjeta de "¿Qué quieres hacer?"
 *  - faq_open    { pregunta }
 */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push({ event, ...params });
}

export const trackCta = (ubicacion: string, accion: 'registro' | 'demo' | 'ver_mapi') =>
  track('cta_click', { ubicacion, accion });
