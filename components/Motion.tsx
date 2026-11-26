"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger, SplitText, useGSAP, isFinePointer, prefersReducedMotion } from "@/lib/gsap";

/* -------------------------------------------------------------------
 * Coreografía de scroll de todo el sitio (GSAP + ScrollTrigger).
 * Funciona por atributos/clases, sin acoplarse a los componentes:
 *
 *   [data-split]          títulos que se revelan línea a línea
 *   [data-parallax]       la imagen interior se desplaza con el scroll
 *   .eyebrow__line        filetes dorados que se dibujan
 *   .booking__bg          fondo con parallax
 *   .marquee__row         se inclina según la velocidad del scroll
 *   .footer__wordmark     letras que emergen al llegar al final
 *   .btn, .socials a ...  efecto magnético con el ratón
 *
 * Con prefers-reduced-motion no se crea ninguna animación y el
 * contenido se muestra tal cual.
 * ----------------------------------------------------------------- */

const MAGNETIC = ".btn:not(:disabled), .socials a, .quote__arrows button, .wa-float__icon";

export default function Motion() {
  const skewTo = useRef<((v: number) => void) | null>(null);

  useGSAP(() => {
    const html = document.documentElement;

    if (prefersReducedMotion()) {
      html.classList.add("motion-off");
      return;
    }
    html.classList.add("gsap-ready");

    /* ---------- Barra de progreso de lectura ---------- */
    gsap.to(".scroll-progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });

    /* ---------- Títulos: líneas que emergen desde una máscara ---------- */
    gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
      SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true, // re-divide al cambiar el ancho o cargar las fuentes
        onSplit(self) {
          el.classList.add("is-split");
          return gsap.from(self.lines, {
            yPercent: 115,
            rotate: 2.5,
            transformOrigin: "0% 100%",
            duration: 1.35,
            stagger: 0.1,
            ease: "noir",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        },
      });
    });

    /* ---------- Filetes dorados de los eyebrows ---------- */
    gsap.utils.toArray<HTMLElement>(".eyebrow__line").forEach((line) => {
      if (line.closest(".hero")) return;
      gsap.from(line, {
        scaleX: 0,
        transformOrigin: line.previousElementSibling ? "right center" : "left center",
        duration: 1.2,
        ease: "curtain",
        scrollTrigger: { trigger: line, start: "top 92%", once: true },
      });
    });

    /* ---------- Parallax en imágenes (siempre visibles, solo se desplazan) ---------- */
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const img = el.querySelector("img");
      if (!img) return;
      // escala ligera para que el desplazamiento nunca deje bordes vacíos
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });

    /* ---------- Fondos con profundidad ---------- */
    gsap.fromTo(
      ".booking__bg",
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: ".booking", start: "top bottom", end: "bottom top", scrub: true },
      }
    );
    gsap.utils.toArray<HTMLElement>(".quote__mark").forEach((m) =>
      gsap.fromTo(
        m,
        { yPercent: 40, rotate: -8 },
        {
          yPercent: -40,
          rotate: 4,
          ease: "none",
          scrollTrigger: { trigger: m.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        }
      )
    );

    /* ---------- Wordmark del footer ---------- */
    const wordmark = document.querySelector<HTMLElement>(".footer__wordmark");
    if (wordmark) {
      const split = SplitText.create(wordmark, { type: "chars" });
      gsap.from(split.chars, {
        yPercent: 70,
        autoAlpha: 0,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ".footer", start: "top 75%", end: "bottom bottom", scrub: 1 },
      });
    }

    /* ---------- Marquesina: inclinación que vuelve a 0 al dejar de hacer scroll ---------- */
    const rows = gsap.utils.toArray<HTMLElement>(".marquee__row");
    if (rows.length) {
      const to = gsap.quickTo(rows, "skewX", { duration: 0.6, ease: "power3" });
      let idle: gsap.core.Tween | null = null;
      skewTo.current = (v: number) => {
        to(v);
        idle?.kill();
        idle = gsap.delayedCall(0.12, () => to(0));
      };
    }

    // Las imágenes cargan después del primer cálculo: recalcula posiciones
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  });

  /* ---------- Marquesina sensible a la velocidad del scroll ---------- */
  useLenis(({ velocity }) => skewTo.current?.(gsap.utils.clamp(-12, 12, velocity * -0.6)));

  /* ---------- Precarga de imágenes ----------
   * Las fotos usan carga diferida (no frenan la carga inicial). Cuando la
   * página ya cargó y el navegador está libre, se descargan todas para que
   * estén visibles al llegar a cualquier sección (p. ej. saltando desde el menú). */
  useEffect(() => {
    const preload = () =>
      document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
        img.loading = "eager";
      });
    const idle = () =>
      "requestIdleCallback" in window ? window.requestIdleCallback(preload, { timeout: 3000 }) : setTimeout(preload, 1500);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => window.removeEventListener("load", idle);
  }, []);

  /* ---------- Botones magnéticos (delegado: sirve para elementos que aparecen después) ---------- */
  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    let current: HTMLElement | null = null;

    const release = (el: HTMLElement) =>
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(MAGNETIC);
      if (current && current !== el) release(current);
      current = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const strength = el.classList.contains("btn") ? 0.28 : 0.4;
      gsap.to(el, {
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength,
        duration: 0.6,
        ease: "power3.out",
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div className="scroll-progress" aria-hidden />;
}
