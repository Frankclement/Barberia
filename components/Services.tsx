import Image from "next/image";
import { services, formatPrice } from "@/lib/data";
import { Clock, ArrowRight } from "./Icons";

export default function Services() {
  return (
    <section id="servicios" className="section services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow" data-reveal><span className="eyebrow__line" /> Servicios & precios</p>
            <h2 id="services-title" className="h2" data-split>
              El arte del <em>buen corte</em>, servicio a servicio.
            </h2>
          </div>
          <p className="section-head__aside" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
            Todos los servicios incluyen lavado, toalla caliente y bebida de cortesía.
            Precios en pesos mexicanos.
          </p>
        </header>

        <ul className="services__grid">
          {services.map((s, i) => (
            <li
              key={s.id}
              className={`service-card ${s.featured ? "service-card--featured" : ""}`}
            >
              <a href={`#reservar`} data-service={s.id} className="service-card__link" aria-label={`Reservar ${s.name}, ${formatPrice(s.price)}`}>
                <div className="service-card__media">
                  <Image src={s.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                  <span className="service-card__index">{String(i + 1).padStart(2, "0")}</span>
                  {s.featured && <span className="service-card__tag">Más solicitado</span>}
                </div>
                <div className="service-card__body">
                  <div className="service-card__row">
                    <h3 className="service-card__title">{s.name}</h3>
                    <span className="service-card__price">{formatPrice(s.price)}</span>
                  </div>
                  <p className="service-card__desc">{s.description}</p>
                  <div className="service-card__meta">
                    <span><Clock width={16} height={16} /> {s.duration} min aprox.</span>
                    <span className="service-card__cta">Reservar <ArrowRight width={16} height={16} /></span>
                  </div>
                </div>
              </a>
            </li>
          ))}
          <li className="services__note" data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
            <p className="services__note-title">¿Algo a medida?</p>
            <p>Novios, eventos, paquetes mensuales y servicio a domicilio para grupos. Escríbenos y armamos tu experiencia.</p>
            <a href="#contacto" className="link-arrow">Hablemos <ArrowRight width={16} height={16} /></a>
          </li>
        </ul>
      </div>
    </section>
  );
}
