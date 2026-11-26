"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { business } from "@/lib/data";

export const INTRO_KEY = "noir-intro";

/**
 * Intro de marca: el rombo se dibuja, el contador llega a 100 y una cortina
 * revela el hero. Solo se muestra en la primera visita de la sesión: el
 * script inline de layout.tsx decide si añadir `html.is-loading`.
 * Mientras esa clase existe, las animaciones CSS del hero están en pausa.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  // Lenis se crea después del primer render: se detiene en cuanto existe
  useEffect(() => {
    if (lenis && document.documentElement.classList.contains("is-loading")) lenis.stop();
  }, [lenis]);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (!html.classList.contains("is-loading")) return;

      const counter = { v: 0 };
      const num = root.current!.querySelector<HTMLElement>(".preloader__num")!;

      const finish = () => {
        html.classList.remove("is-loading");
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {}
        lenisRef.current?.start();
      };

      const tl = gsap.timeline({ defaults: { ease: "noir" } });
      tl.to(".preloader__mark rect", { strokeDashoffset: 0, duration: 1.4, ease: "curtain" }, 0)
        .to(".preloader__mark path", { strokeDashoffset: 0, duration: 1.1, ease: "curtain" }, 0.35)
        .from(".preloader__name span", { yPercent: 110, stagger: 0.06, duration: 1 }, 0.3)
        .from(".preloader__meta", { autoAlpha: 0, y: 12, duration: 0.8 }, 0.5)
        .to(counter, {
          v: 100,
          duration: 1.8,
          ease: "power2.inOut",
          onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, "0")),
        }, 0)
        .to(".preloader__bar i", { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
        .to(".preloader__inner", { autoAlpha: 0, y: -30, duration: 0.6, ease: "power2.in" }, 1.95)
        .to(root.current, { yPercent: -100, duration: 1.1, ease: "curtain" }, 2.25)
        .add(finish, 2.45); // el hero empieza a animarse mientras la cortina sube
    },
    { scope: root }
  );

  return (
    <div ref={root} className="preloader" aria-hidden>
      <div className="preloader__inner">
        <svg className="preloader__mark" viewBox="0 0 40 40">
          <rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" pathLength={100} strokeDasharray={100} />
          <path d="M15 25.5v-11l10 11v-11" pathLength={60} strokeDasharray={60} />
        </svg>
        <p className="preloader__name">
          {business.name.split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
      </div>
      <div className="preloader__meta">
        <span className="preloader__num">000</span>
        <span className="preloader__bar"><i /></span>
        <span>{business.tagline}</span>
      </div>
    </div>
  );
}
