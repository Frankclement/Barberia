"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

/** Detiene Lenis y el scroll nativo mientras `locked` sea true (menú móvil, lightbox). */
export function useLockScroll(locked: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!locked) return;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
    };
  }, [locked, lenis]);
}
