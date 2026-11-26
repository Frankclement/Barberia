import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import RevealObserver from "@/components/RevealObserver";
import Preloader from "@/components/Preloader";
import Motion from "@/components/Motion";

/**
 * Se ejecuta antes de pintar:
 * - `js`: activa las animaciones de entrada (sin JS todo se ve completo).
 * - `is-loading`: muestra la intro solo en la primera visita de la sesión.
 *   Failsafe: si el JS no llega a cargar, la intro se quita a los 9 s.
 */
const bootScript = `(function(){var h=document.documentElement;h.classList.add('js');try{if(!sessionStorage.getItem('noir-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('is-loading');setTimeout(function(){h.classList.remove('is-loading')},9000)}}catch(e){}})();`;
import { business, images, services } from "@/lib/data";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: `${business.fullName} — Barbería premium en ${business.address.city}`,
    template: `%s · ${business.fullName}`,
  },
  description: business.description,
  keywords: [
    "barbería",
    "barbería premium",
    "fade",
    "degradado",
    "arreglo de barba",
    "afeitado tradicional",
    "corte de cabello hombre",
    "Roma Norte",
    "Ciudad de México",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: business.url,
    siteName: business.fullName,
    title: `${business.fullName} — Tu estilo. Tu identidad. Tu barbería.`,
    description: business.description,
    images: [{ url: `${images.hero}?auto=format&fit=crop&w=1200&h=630&q=75`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: business.fullName,
  description: business.description,
  url: business.url,
  telephone: business.phone,
  email: business.email,
  image: `${images.interior}?w=1200`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "20:00" },
  ],
  makesOffer: services.map((s) => ({
    "@type": "Offer",
    price: s.price,
    priceCurrency: "MXN",
    itemOffered: { "@type": "Service", name: s.name, description: s.description },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${playfair.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        {/* Activa las animaciones de entrada solo si hay JS: sin JS el contenido se ve completo */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      {/* Extensiones como ColorZilla o Grammarly inyectan atributos en <body> antes de hidratar */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">Saltar al contenido</a>
        <SmoothScroll>
          <Preloader />
          <Motion />
          {children}
        </SmoothScroll>
        <RevealObserver />
      </body>
    </html>
  );
}
