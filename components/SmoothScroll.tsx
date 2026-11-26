"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Un único bucle de animación: el ticker de GSAP mueve Lenis y cada scroll
 * de Lenis actualiza ScrollTrigger. Así parallax, scrubs y scroll suave
 * van siempre en el mismo frame (sin "temblores").
 */
function GsapSync() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(tick);
    };
  }, [lenis]);
  return null;
}

export const HEADER_OFFSET = -72;

/**
 * Intercepta los clics en enlaces internos (#seccion) y los anima con Lenis,
 * compensando la altura del header fijo. Si Lenis está detenido (menú móvil
 * abierto), espera a que el menú se cierre antes de desplazarse.
 */
function AnchorHandler() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href")!;
      const target = hash === "#" || hash === "#top" ? 0 : document.querySelector<HTMLElement>(hash);
      if (target === null) return;
      e.preventDefault();

      const go = () =>
        lenis.scrollTo(target, {
          offset: target === 0 ? 0 : HEADER_OFFSET,
          duration: 1.5,
          immediate: reduced,
          force: true,
          onComplete: () => {
            // Accesibilidad: mueve el foco a la sección destino
            if (target instanceof HTMLElement) {
              target.setAttribute("tabindex", "-1");
              target.focus({ preventScroll: true });
            }
          },
        });

      if (lenis.isStopped) setTimeout(go, 80);
      else go();
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis]);

  return null;
}

/**
 * Scroll suave global con Lenis.
 * - Lenis respeta `prefers-reduced-motion` de forma nativa.
 * - Los contenedores con scroll propio deben llevar `data-lenis-prevent`.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        smoothWheel: true,
        touchMultiplier: 1.4,
        autoRaf: false, // lo mueve el ticker de GSAP (ver GsapSync)
      }}
    >
      <GsapSync />
      <AnchorHandler />
      {children}
    </ReactLenis>
  );
}
