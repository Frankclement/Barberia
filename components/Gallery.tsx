"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { gallery, type GalleryCategory } from "@/lib/data";
import { ArrowLeft, ArrowRight, Close, Plus } from "./Icons";
import { useLockScroll } from "./useLockScroll";

const filters: ("Todos" | GalleryCategory)[] = ["Todos", "Cortes", "Degradados", "Barbas"];

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const [active, setActive] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const items = useMemo(
    () => (filter === "Todos" ? gallery : gallery.filter((g) => g.category === filter)),
    [filter]
  );

  useLockScroll(active !== null);

  const close = useCallback(() => {
    setActive(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  // Gestos táctiles en el visor
  const touchX = useRef(0);
  const current = active !== null ? items[active] : null;

  return (
    <section id="galeria" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow" data-reveal><span className="eyebrow__line" /> Galería</p>
            <h2 id="gallery-title" className="h2" data-split>
              Trabajo que <em>habla solo</em>.
            </h2>
          </div>
          <div className="filters" role="group" aria-label="Filtrar galería" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter ${filter === f ? "is-active" : ""}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </header>

        <ul className="gallery__grid" key={filter}>
          {items.map((g, i) => (
            <li key={g.src} className={`gallery__item gallery__item--${g.layout}`}>
              <button
                type="button"
                className="gallery__btn"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setActive(i);
                }}
                aria-label={`Ampliar: ${g.alt}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" />
                <span className="gallery__overlay">
                  <span className="gallery__cat">{g.category}</span>
                  <span className="gallery__zoom"><Plus /></span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <figure className="lightbox__figure" key={current.src}>
            <div className="lightbox__img">
              <Image src={current.src} alt={current.alt} fill sizes="90vw" quality={85} />
            </div>
            <figcaption>
              <span className="gallery__cat">{current.category}</span>
              {current.alt}
              <span className="lightbox__count">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
            </figcaption>
          </figure>
          <button ref={closeBtn} type="button" className="lightbox__close" onClick={close} aria-label="Cerrar">
            <Close />
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)} aria-label="Anterior">
            <ArrowLeft />
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)} aria-label="Siguiente">
            <ArrowRight />
          </button>
        </div>
      )}
    </section>
  );
}
