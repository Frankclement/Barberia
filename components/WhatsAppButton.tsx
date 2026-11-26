"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/data";
import { WhatsApp } from "./Icons";

/** Botón flotante de WhatsApp: aparece tras salir del hero. */
export default function WhatsAppButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={waLink("Hola, me gustaría reservar una cita.")}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-float ${show ? "is-visible" : ""}`}
      aria-label="Escríbenos por WhatsApp"
      tabIndex={show ? 0 : -1}
    >
      <span className="wa-float__label">¿Dudas? Escríbenos</span>
      <span className="wa-float__icon"><WhatsApp width={26} height={26} /></span>
    </a>
  );
}
