import Image from "next/image";
import Counter from "./Counter";
import { images, stats } from "@/lib/data";

const pillars = [
  { n: "01", title: "Oficio", text: "Técnica clásica aprendida a mano y perfeccionada con formación internacional constante." },
  { n: "02", title: "Ritual", text: "Toalla caliente, aceites esenciales y un café o whisky de cortesía. Sin prisas." },
  { n: "03", title: "Detalle", text: "Cada corte se diseña para tu rostro, tu cabello y tu estilo de vida. Nada es estándar." },
];

export default function About() {
  return (
    <section id="nosotros" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media">
          <figure className="about__img about__img--main" data-parallax>
            <Image src={images.interiorTall} alt="Interior de NOIR Barber Club con sillones clásicos" fill sizes="(max-width: 900px) 90vw, 40vw" />
          </figure>
          <figure className="about__img about__img--small" data-parallax style={{ "--d": "200ms" } as React.CSSProperties}>
            <Image src={images.chair} alt="Sillón de barbero vintage en piel" fill sizes="(max-width: 900px) 50vw, 20vw" />
          </figure>
          <div className="about__badge" data-reveal style={{ "--d": "400ms" } as React.CSSProperties}>
            <span className="about__badge-num">Est.</span>
            <span className="about__badge-year">2014</span>
          </div>
        </div>

        <div className="about__text">
          <p className="eyebrow" data-reveal><span className="eyebrow__line" /> Nosotros</p>
          <h2 id="about-title" className="h2" data-split>
            Más que una barbería, <em>un club</em> para quien cuida cada detalle.
          </h2>
          <p className="lead" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
            NOIR nació en 2014 con una idea sencilla: devolverle al corte de caballero el respeto que merece.
            Un espacio sobrio, cálido y sin ruido donde el tiempo se detiene y el oficio es lo único que importa.
          </p>
          <p className="body" data-reveal style={{ "--d": "220ms" } as React.CSSProperties}>
            Trabajamos con herramientas de primer nivel, productos seleccionados y un equipo que entiende que la
            confianza se gana en cada cita. Tu barbero te escucha, te asesora y recuerda cómo te gusta.
          </p>

          <ul className="pillars">
            {pillars.map((p, i) => (
              <li key={p.n} data-reveal style={{ "--d": `${280 + i * 90}ms` } as React.CSSProperties}>
                <span className="pillars__n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container">
        <dl className="stats">
          {stats.map((s, i) => (
            <div key={s.label} className="stats__item" data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <dt>{s.label}</dt>
              <dd><Counter value={s.value} decimals={s.decimals} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
