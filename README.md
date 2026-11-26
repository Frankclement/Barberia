# NOIR Barber Club — Sitio web

Next.js 16 (App Router) · TypeScript · Lenis (scroll suave) · GSAP + ScrollTrigger + SplitText · CSS sin frameworks.

## Comandos

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción
npm start
npm run typecheck
```

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Textos, precios, barberos, galería, testimonios, dirección, horario, WhatsApp | `lib/data.ts` |
| Colores, tipografía, animaciones, responsive | `app/globals.css` (tokens en `:root`) |
| SEO (title, Open Graph, JSON-LD de BarberShop) | `app/layout.tsx` |
| Configuración de Lenis y scroll a anclas | `components/SmoothScroll.tsx` |
| Lógica de reservas y disponibilidad | `components/Booking.tsx` |
| Animaciones de scroll (títulos, parallax, magnéticos) | `components/Motion.tsx` |
| Intro de carga | `components/Preloader.tsx` |
| Curvas de animación de la marca (`noir`, `curtain`) | `lib/gsap.ts` |

## Animaciones (atributos)

| Atributo | Efecto |
| --- | --- |
| `data-split` | El título se revela línea a línea (SplitText) |
| `data-reveal` | Aparece con fundido y desplazamiento al entrar en pantalla |
| `data-parallax` | La imagen interior se desplaza suavemente con el scroll (siempre visible) |

- La intro solo aparece en la primera visita de cada sesión. Para verla de nuevo, borra `noir-intro` en
  sessionStorage o abre una pestaña nueva.
- Con `prefers-reduced-motion` no se crea ninguna animación GSAP.

## Notas

- **Imágenes**: se sirven desde Unsplash mediante un loader propio (`lib/image-loader.ts`) que pide
  el tamaño exacto en AVIF/WebP. Para usar fotos propias, colócalas en `public/` y usa rutas como `/fotos/hero.jpg`.
- **Reservas**: la disponibilidad se simula de forma determinista y la confirmación abre WhatsApp con
  el mensaje prellenado. Para producción, sustituye `getSlots` y `confirm` en `Booking.tsx` por
  llamadas a tu backend / Google Calendar / Cal.com.
- **Lenis**: los contenedores con scroll propio llevan `data-lenis-prevent`. El menú móvil y el lightbox
  detienen Lenis con `useLockScroll`. Se respeta `prefers-reduced-motion`.
