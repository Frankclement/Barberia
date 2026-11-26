import { business, waLink } from "@/lib/data";
import { Pin, Phone, Mail, WhatsApp, socialIcon } from "./Icons";

export default function Contact() {
  const { address } = business;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&z=16&output=embed`;

  return (
    <section id="contacto" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow" data-reveal><span className="eyebrow__line" /> Ubicación & contacto</p>
          <h2 id="contact-title" className="h2" data-split>
            Te esperamos en <em>la Roma</em>.
          </h2>

          <address className="contact__blocks">
            <div data-reveal style={{ "--d": "140ms" } as React.CSSProperties}>
              <h3><Pin width={18} height={18} /> Dirección</h3>
              <p>{address.street}<br />{address.area}, {address.city}<br />C.P. {address.postalCode}</p>
              <a
                className="link-arrow"
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar →
              </a>
            </div>

            <div data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
              <h3>Horario</h3>
              <ul className="hours">
                {business.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <span className={h.time === "Cerrado" ? "is-closed" : ""}>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal style={{ "--d": "260ms" } as React.CSSProperties}>
              <h3>Contacto</h3>
              <ul className="contact__list">
                <li><a href={business.phoneHref}><Phone width={16} height={16} /> {business.phone}</a></li>
                <li><a href={waLink("Hola, quiero información sobre sus servicios.")} target="_blank" rel="noopener noreferrer"><WhatsApp width={16} height={16} /> WhatsApp directo</a></li>
                <li><a href={`mailto:${business.email}`}><Mail width={16} height={16} /> {business.email}</a></li>
              </ul>
              <ul className="socials">
                {business.social.map((s) => {
                  const Icon = socialIcon[s.name as keyof typeof socialIcon];
                  return (
                    <li key={s.name}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}><Icon /></a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </address>
        </div>

        <div className="contact__map">
          <iframe
            title={`Mapa: ${business.fullName}, ${address.street}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="contact__map-pin" aria-hidden>
            <span>{business.name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
