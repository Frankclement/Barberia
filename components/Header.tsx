"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, business, waLink } from "@/lib/data";
import { useLockScroll } from "./useLockScroll";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  useLockScroll(open);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Se oculta al bajar y reaparece al subir: más espacio para el contenido
      if (y > 600 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y < 600) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cls = ["header", scrolled && "header--solid", hidden && !open && "header--hidden", open && "header--open"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls}>
      <div className="header__inner container">
        <a href="#top" className="header__logo" aria-label={`${business.fullName}, ir al inicio`}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Principal">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#reservar" className="btn btn--gold btn--sm header__cta">
          <span>Reservar cita</span>
        </a>

        <button
          type="button"
          className="burger"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!open} inert={!open}>
        <nav aria-label="Menú móvil">
          <ol>
            {nav.map((item, i) => (
              <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu__foot">
          <a href="#reservar" className="btn btn--gold btn--block" onClick={() => setOpen(false)}>
            <span>Reservar cita</span>
          </a>
          <div className="mobile-menu__contact">
            <a href={business.phoneHref}>{business.phone}</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
    </header>
  );
}
