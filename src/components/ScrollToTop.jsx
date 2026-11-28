import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Al cambiar de página sube al inicio (React Router no lo hace solo).
 * - Con #ancla en otra página (p. ej. /dona/camisetas#carrito) baja a esa sección.
 * - En la landing ("/") el #ancla lo maneja la propia landing con su scroll suave.
 * - Con "atrás/adelante" del navegador no se toca el scroll.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP") return undefined;
    if (hash && pathname !== "/") {
      const timer = window.setTimeout(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: "start" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash, navigationType]);

  return null;
}
