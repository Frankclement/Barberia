import { services } from "@/lib/data";

/** Cinta editorial en movimiento con los servicios (decorativa). */
export default function Marquee() {
  const items = [...services.map((s) => s.name), "Toalla caliente", "Navaja libre"];
  const row = (key: string) => (
    <ul className="marquee__row" key={key}>
      {items.map((t) => (
        <li key={t}>
          {t}
          <span className="marquee__dot">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">{[row("a"), row("b")]}</div>
    </div>
  );
}
