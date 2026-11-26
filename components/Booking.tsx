"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { barbers, services, formatPrice, waLink, images, business } from "@/lib/data";
import { ArrowLeft, ArrowRight, Check, Clock } from "./Icons";

/* ---------------------------------------------------------------
 * Reserva en 4 pasos + confirmación.
 * La disponibilidad se simula de forma determinista. Para producción,
 * sustituye `getSlots` por una llamada a tu API / Google Calendar y
 * `confirm` por un POST a tu backend.
 * ------------------------------------------------------------- */

const STEPS = ["Servicio", "Barbero", "Fecha y hora", "Tus datos"] as const;
const ANY = "any";
const DAY = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTH = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const hoursFor = (d: Date): [number, number] | null => {
  const wd = d.getDay();
  if (wd === 0) return null; // domingo cerrado
  if (wd === 6) return [9, 20];
  return [10, 21];
};

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Hash simple para simular citas ya ocupadas de forma estable. */
const busy = (key: string) => {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  return (h >>> 0) % 100 < 32;
};

function getSlots(date: Date, barberId: string, duration: number, now: Date) {
  const hours = hoursFor(date);
  if (!hours) return [];
  const [open, close] = hours;
  const slots: { time: string; available: boolean }[] = [];
  const ids = barberId === ANY ? barbers.map((b) => b.id) : [barberId];
  for (let m = open * 60; m + duration <= close * 60; m += 30) {
    const time = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    const past = iso(date) === iso(now) && m <= now.getHours() * 60 + now.getMinutes() + 30;
    const free = ids.some((id) => !busy(`${iso(date)}|${id}|${time}`));
    slots.push({ time, available: !past && free });
  }
  return slots;
}

type Done = { code: string; message: string };

export default function Booking() {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [barberId, setBarberId] = useState<string | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Las fechas dependen del reloj del cliente: se calculan tras montar para evitar desajustes de hidratación
  useEffect(() => setNow(new Date()), []);

  const days = useMemo(() => {
    if (!now) return [];
    return Array.from({ length: 21 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      return { d, key: iso(d), closed: !hoursFor(d) };
    });
  }, [now]);

  const service = services.find((s) => s.id === serviceId) ?? null;
  const barber = barbers.find((b) => b.id === barberId) ?? null;
  const dateObj = days.find((d) => d.key === date)?.d ?? null;

  const slots = useMemo(
    () => (dateObj && service && barberId && now ? getSlots(dateObj, barberId, service.duration, now) : []),
    [dateObj, service, barberId, now]
  );

  // Preselección desde los botones "Reservar" de servicios y barberos
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-service],[data-barber]");
      if (!el) return;
      setDone(null);
      if (el.dataset.service) {
        setServiceId(el.dataset.service);
        setStep(1);
      }
      if (el.dataset.barber) {
        setBarberId(el.dataset.barber);
        setStep((s) => (s === 0 ? 0 : 2));
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Si cambia algo que invalida el horario, se limpia
  useEffect(() => {
    if (time && !slots.find((s) => s.time === time && s.available)) setTime(null);
  }, [slots, time]);

  const phoneDigits = phone.replace(/\D/g, "");
  const nameOk = name.trim().length >= 2;
  const phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 13;

  const canNext = [!!service, !!barberId, !!date && !!time, nameOk && phoneOk][step];

  const go = (n: number) => {
    setStep(n);
    panel.current?.focus({ preventScroll: true });
  };

  const confirm = (e: React.FormEvent) => {
    e.preventDefault();
    // Enter en pasos intermedios = avanzar
    if (step < 3) {
      if (canNext) go(step + 1);
      return;
    }
    setTouched(true);
    if (!service || !barberId || !dateObj || !time || !nameOk || !phoneOk) return;
    const code = `NR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const fecha = `${DAY[dateObj.getDay()]} ${dateObj.getDate()} ${MONTH[dateObj.getMonth()]}`;
    const message =
      `Hola ${business.fullName}, quiero confirmar mi reserva ${code}:\n` +
      `• Servicio: ${service.name} (${formatPrice(service.price)})\n` +
      `• Barbero: ${barber ? barber.name : "Sin preferencia"}\n` +
      `• Fecha: ${fecha} a las ${time}\n` +
      `• Nombre: ${name.trim()}\n• WhatsApp: ${phone}`;
    setDone({ code, message });
  };

  const reset = () => {
    setDone(null);
    setStep(0);
    setServiceId(null);
    setBarberId(null);
    setDate(null);
    setTime(null);
    setName("");
    setPhone("");
    setTouched(false);
  };

  const summaryDate = dateObj ? `${DAY[dateObj.getDay()]} ${dateObj.getDate()} ${MONTH[dateObj.getMonth()]}` : null;

  return (
    <section id="reservar" className="section booking" aria-labelledby="booking-title">
      <div className="booking__bg" aria-hidden>
        <Image src={images.interior} alt="" fill sizes="100vw" quality={60} />
      </div>
      <div className="container">
        <header className="section-head section-head--center">
          <p className="eyebrow" data-reveal><span className="eyebrow__line" /> Reservar cita <span className="eyebrow__line" /></p>
          <h2 id="booking-title" className="h2" data-split>
            Tu silla te <em>espera</em>.
          </h2>
          <p className="lead" data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>Reserva en menos de un minuto. Confirmamos por WhatsApp.</p>
        </header>

        <div className="booking__card" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
          {/* ---------- Pasos ---------- */}
          <div className="booking__main">
            {done ? (
              <div className="booking__done" role="status">
                <span className="booking__done-icon"><Check width={30} height={30} /></span>
                <p className="eyebrow">Reserva registrada · {done.code}</p>
                <h3 className="h3">¡Listo, {name.trim().split(" ")[0]}!</h3>
                <p>
                  Tu cita de <strong>{service?.name}</strong> el <strong>{summaryDate}</strong> a las{" "}
                  <strong>{time}</strong> está apartada. Envíanos el mensaje para confirmarla al instante.
                </p>
                <div className="booking__done-actions">
                  <a href={waLink(done.message)} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                    <span>Confirmar por WhatsApp</span>
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={reset}><span>Nueva reserva</span></button>
                </div>
              </div>
            ) : (
              <form onSubmit={confirm} noValidate>
                <ol className="steps" aria-label="Progreso de la reserva">
                  {STEPS.map((label, i) => (
                    <li key={label} className={i === step ? "is-current" : i < step ? "is-done" : ""} aria-current={i === step ? "step" : undefined}>
                      <button type="button" onClick={() => i < step && go(i)} disabled={i > step} tabIndex={i < step ? 0 : -1}>
                        <span className="steps__n">{i < step ? <Check width={14} height={14} /> : i + 1}</span>
                        <span className="steps__label">{label}</span>
                      </button>
                    </li>
                  ))}
                </ol>

                <div className="booking__panel" ref={panel} tabIndex={-1} key={step}>
                  {step === 0 && (
                    <fieldset>
                      <legend className="booking__legend">¿Qué servicio deseas?</legend>
                      <div className="options options--services">
                        {services.map((s) => (
                          <label key={s.id} className={`option ${serviceId === s.id ? "is-selected" : ""}`}>
                            <input type="radio" name="service" value={s.id} checked={serviceId === s.id} onChange={() => setServiceId(s.id)} />
                            <span className="option__title">{s.name}</span>
                            <span className="option__meta"><Clock width={14} height={14} /> {s.duration} min</span>
                            <span className="option__price">{formatPrice(s.price)}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <fieldset>
                      <legend className="booking__legend">Elige a tu barbero</legend>
                      <div className="options options--barbers">
                        <label className={`option option--barber ${barberId === ANY ? "is-selected" : ""}`}>
                          <input type="radio" name="barber" value={ANY} checked={barberId === ANY} onChange={() => setBarberId(ANY)} />
                          <span className="option__avatar option__avatar--any">✦</span>
                          <span className="option__title">Sin preferencia</span>
                          <span className="option__meta">Más horarios disponibles</span>
                        </label>
                        {barbers.map((b) => (
                          <label key={b.id} className={`option option--barber ${barberId === b.id ? "is-selected" : ""}`}>
                            <input type="radio" name="barber" value={b.id} checked={barberId === b.id} onChange={() => setBarberId(b.id)} />
                            <span className="option__avatar">
                              <Image src={b.image} alt="" fill sizes="56px" />
                            </span>
                            <span className="option__title">{b.name}</span>
                            <span className="option__meta">{b.specialty}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 2 && (
                    <fieldset>
                      <legend className="booking__legend">Selecciona fecha y horario</legend>
                      <div className="dates" data-lenis-prevent role="radiogroup" aria-label="Fecha">
                        {days.map(({ d, key, closed }) => (
                          <button
                            key={key}
                            type="button"
                            role="radio"
                            aria-checked={date === key}
                            disabled={closed}
                            className={`date ${date === key ? "is-selected" : ""}`}
                            onClick={() => setDate(key)}
                            aria-label={`${DAY[d.getDay()]} ${d.getDate()} de ${MONTH[d.getMonth()]}${closed ? ", cerrado" : ""}`}
                          >
                            <span className="date__wd">{DAY[d.getDay()]}</span>
                            <span className="date__d">{d.getDate()}</span>
                            <span className="date__m">{closed ? "Cerrado" : MONTH[d.getMonth()]}</span>
                          </button>
                        ))}
                      </div>

                      {date ? (
                        slots.some((s) => s.available) ? (
                          <div className="slots" role="radiogroup" aria-label="Horario">
                            {slots.map((s) => (
                              <button
                                key={s.time}
                                type="button"
                                role="radio"
                                aria-checked={time === s.time}
                                disabled={!s.available}
                                className={`slot ${time === s.time ? "is-selected" : ""}`}
                                onClick={() => setTime(s.time)}
                              >
                                {s.time}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="booking__hint">No quedan horarios este día. Prueba con otra fecha o con &ldquo;Sin preferencia&rdquo;.</p>
                        )
                      ) : (
                        <p className="booking__hint">Elige un día para ver los horarios disponibles.</p>
                      )}
                    </fieldset>
                  )}

                  {step === 3 && (
                    <fieldset>
                      <legend className="booking__legend">¿A nombre de quién?</legend>
                      <div className="fields">
                        <label className="field">
                          <span>Nombre completo</span>
                          <input
                            type="text"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej. Carlos Mendoza"
                            aria-invalid={touched && !nameOk}
                            required
                          />
                          {touched && !nameOk && <small className="field__error">Escribe tu nombre.</small>}
                        </label>
                        <label className="field">
                          <span>WhatsApp</span>
                          <input
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Ej. 55 1234 5678"
                            aria-invalid={touched && !phoneOk}
                            required
                          />
                          {touched && !phoneOk && <small className="field__error">Ingresa un número de 10 dígitos.</small>}
                        </label>
                      </div>
                      <p className="booking__hint">Te enviaremos la confirmación y un recordatorio 24 h antes. Puedes cancelar sin costo hasta 4 h antes.</p>
                    </fieldset>
                  )}
                </div>

                <div className="booking__nav">
                  {step > 0 ? (
                    <button type="button" className="btn btn--text" onClick={() => go(step - 1)}>
                      <ArrowLeft width={16} height={16} /> Atrás
                    </button>
                  ) : <span />}
                  {step < 3 ? (
                    <button type="button" className="btn btn--gold" disabled={!canNext} onClick={() => go(step + 1)}>
                      <span>Continuar <ArrowRight width={16} height={16} /></span>
                    </button>
                  ) : (
                    <button type="submit" className="btn btn--gold" onClick={() => setTouched(true)}>
                      <span>Confirmar reserva <Check width={16} height={16} /></span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* ---------- Resumen ---------- */}
          <aside className="booking__summary" aria-label="Resumen de tu reserva" aria-live="polite">
            <p className="eyebrow">Tu reserva</p>
            <dl>
              <div><dt>Servicio</dt><dd>{service?.name ?? "—"}</dd></div>
              <div><dt>Barbero</dt><dd>{barberId === ANY ? "Sin preferencia" : barber?.name ?? "—"}</dd></div>
              <div><dt>Fecha</dt><dd>{summaryDate ?? "—"}</dd></div>
              <div><dt>Hora</dt><dd>{time ?? "—"}</dd></div>
              <div><dt>Duración</dt><dd>{service ? `${service.duration} min` : "—"}</dd></div>
            </dl>
            <div className="booking__total">
              <span>Total</span>
              <strong>{service ? formatPrice(service.price) : "$0"}</strong>
            </div>
            <p className="booking__small">Pagas en la barbería · Efectivo, tarjeta o transferencia</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
