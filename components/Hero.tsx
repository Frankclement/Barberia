"use client";

import Image from "next/image";
import { useRef } from "react";
import { useLenis } from "lenis/react";
import { images, business } from "@/lib/data";

export default function Hero() {
  const media = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  // Parallax sutil sincronizado con el scroll de Lenis
  useLenis(({ scroll }) => {
    const vh = window.innerHeight;
    if (scroll > vh * 1.2) return;
    const p = scroll / vh;
    if (media.current) media.current.style.transform = `translate3d(0, ${scroll * 0.35}px, 0) scale(${1 + p * 0.08})`;
    if (content.current) {
      content.current.style.transform = `translate3d(0, ${scroll * 0.15}px, 0)`;
      content.current.style.opacity = String(Math.max(0, 1 - p * 1.3));
    }
  });

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__media" ref={media}>
        <Image
          src={images.hero}
          alt="Barbero realizando un corte de cabello en NOIR Barber Club"
          fill
          priority
          sizes="100vw"
          quality={80}
          className="hero__img"
        />
      </div>
      <div className="hero__veil" aria-hidden />

      <div className="hero__content container" ref={content}>
        <p className="eyebrow hero__eyebrow">
          <span className="eyebrow__line" /> {business.tagline}
        </p>
        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Tu estilo.</span></span>
          <span className="line"><span>Tu <em>identidad.</em></span></span>
          <span className="line"><span>Tu barbería.</span></span>
        </h1>
        <p className="hero__lead">
          Un club privado del buen corte. Precisión artesanal, ritual de toalla caliente y maestros
          barberos dedicados a una sola cosa: que salgas siendo la mejor versión de ti.
        </p>
        <div className="hero__actions">
          <a href="#reservar" className="btn btn--gold"><span>Reservar ahora</span></a>
          <a href="#servicios" className="btn btn--ghost"><span>Descubrir servicios</span></a>
        </div>
      </div>

      <div className="hero__aside container" aria-hidden>
        <span>{business.address.area} · CDMX</span>
        <span className="hero__scroll"><i /> Scroll</span>
        <span>4.9 ★ · 600+ reseñas</span>
      </div>
    </section>
  );
}
