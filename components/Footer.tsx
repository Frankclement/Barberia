import Logo from "./Logo";
import { business, nav, services, waLink } from "@/lib/data";
import { socialIcon } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cta">
          <p className="footer__big" data-split>
            ¿Listo para tu <em>próximo corte</em>?
          </p>
          <a href="#reservar" className="btn btn--gold"><span>Reservar cita</span></a>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p>{business.description}</p>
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

          <nav aria-label="Enlaces rápidos">
            <h3>Explorar</h3>
            <ul>
              {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
              <li><a href="#reservar">Reservar</a></li>
            </ul>
          </nav>

          <div>
            <h3>Servicios</h3>
            <ul>
              {services.map((s) => <li key={s.id}><a href="#servicios">{s.name}</a></li>)}
            </ul>
          </div>

          <div>
            <h3>Contacto</h3>
            <ul>
              <li>{business.address.street}</li>
              <li>{business.address.area}, CDMX</li>
              <li><a href={business.phoneHref}>{business.phone}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a href={`mailto:${business.email}`}>{business.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} {business.fullName}. Todos los derechos reservados.</p>
          <a href="#top" className="footer__top">Volver arriba ↑</a>
        </div>
      </div>
      <p className="footer__wordmark" aria-hidden>{business.name}</p>
    </footer>
  );
}
