import Image from "next/image";
import { barbers } from "@/lib/data";

export default function Barbers() {
  return (
    <section id="barberos" className="section barbers" aria-labelledby="barbers-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow" data-reveal><span className="eyebrow__line" /> Nuestros barberos</p>
            <h2 id="barbers-title" className="h2" data-split>
              Manos <em>maestras</em>, criterio propio.
            </h2>
          </div>
          <p className="section-head__aside" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
            Un equipo pequeño por decisión: cada barbero atiende pocos clientes al día para dedicar
            a cada uno el tiempo que merece.
          </p>
        </header>

        <ul className="barbers__grid">
          {barbers.map((b, i) => (
            <li key={b.id} className="barber">
              <figure className="barber__media">
                <Image src={b.image} alt={`Retrato de ${b.name}`} fill sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 25vw" />
                <figcaption className="barber__years">
                  <strong>{b.years}</strong>
                  <span>años de<br />experiencia</span>
                </figcaption>
              </figure>
              <div className="barber__body">
                <p className="barber__role">{b.role}</p>
                <h3 className="barber__name">{b.name}</h3>
                <p className="barber__specialty">{b.specialty}</p>
                <a href="#reservar" data-barber={b.id} className="barber__link">
                  Reservar con {b.name.split(" ")[0]}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
