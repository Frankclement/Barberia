"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/data";
import { ArrowLeft, ArrowRight, Star } from "./Icons";

const INTERVAL = 7000;

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const n = testimonials.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  // Solo rota cuando la sección está visible
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const t = testimonials[i];

  return (
    <section
      ref={root}
      className="section testimonials"
      aria-labelledby="testimonials-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container testimonials__grid">
        <div className="testimonials__head">
          <p className="eyebrow" data-reveal><span className="eyebrow__line" /> Testimonios</p>
          <h2 id="testimonials-title" className="h2" data-split>
            Lo que dicen <em>en la silla</em>.
          </h2>
          <div className="rating" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
            <strong>4.9</strong>
            <div>
              <span className="rating__stars">{Array.from({ length: 5 }, (_, k) => <Star key={k} />)}</span>
              <span>600+ reseñas en Google</span>
            </div>
          </div>
        </div>

        <div className="quote" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
          <span className="quote__mark" aria-hidden>&ldquo;</span>
          <div className="quote__stage" aria-live="polite">
            <blockquote key={i} className="quote__item">
              <p>{t.quote}</p>
              <footer>
                <span className="quote__stars" aria-label={`${t.rating} de 5 estrellas`}>
                  {Array.from({ length: t.rating }, (_, k) => <Star key={k} />)}
                </span>
                <cite>{t.name}</cite>
                <span className="quote__detail">{t.detail}</span>
              </footer>
            </blockquote>
          </div>

          <div className="quote__controls">
            <div className="quote__dots" role="tablist" aria-label="Testimonios">
              {testimonials.map((q, k) => (
                <button
                  key={q.name}
                  role="tab"
                  aria-selected={k === i}
                  aria-label={`Testimonio de ${q.name}`}
                  className={k === i ? "is-active" : ""}
                  onClick={() => setI(k)}
                >
                  <span style={{ animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? "paused" : "running" }} />
                </button>
              ))}
            </div>
            <div className="quote__arrows">
              <button type="button" aria-label="Anterior" onClick={() => setI((i - 1 + n) % n)}><ArrowLeft /></button>
              <button type="button" aria-label="Siguiente" onClick={() => setI((i + 1) % n)}><ArrowRight /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
