import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Al navegar entre páginas (SPA) el navegador conservaba el scroll de la
 * anterior. Sube al inicio, salvo que la URL traiga #ancla (la maneja cada página).
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
