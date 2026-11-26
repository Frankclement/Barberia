/* ------------------------------------------------------------------
 * Contenido del sitio. Edita este archivo para cambiar textos, precios,
 * barberos, fotos y datos de contacto sin tocar los componentes.
 * ------------------------------------------------------------------ */

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const business = {
  name: "NOIR",
  fullName: "NOIR Barber Club",
  tagline: "Barber Club · Est. 2014",
  description:
    "Barbería premium en la Ciudad de México. Cortes clásicos, degradados de precisión, arreglo de barba y afeitado tradicional con toalla caliente.",
  address: {
    street: "Av. Álvaro Obregón 182",
    area: "Col. Roma Norte",
    city: "Ciudad de México",
    postalCode: "06700",
    country: "MX",
  },
  mapQuery: "Av. Álvaro Obregón 182, Roma Norte, Ciudad de México",
  phone: "+52 55 1234 5678",
  phoneHref: "tel:+525512345678",
  whatsapp: "5215512345678", // formato internacional sin "+" para wa.me
  email: "reservas@noirbarber.club",
  url: "https://noirbarber.club",
  hours: [
    { days: "Lunes — Viernes", time: "10:00 — 21:00" },
    { days: "Sábado", time: "09:00 — 20:00" },
    { days: "Domingo", time: "Cerrado" },
  ],
  social: [
    { name: "Instagram", href: "https://instagram.com/" },
    { name: "TikTok", href: "https://tiktok.com/" },
    { name: "Facebook", href: "https://facebook.com/" },
  ],
};

export const waLink = (text?: string) =>
  `https://wa.me/${business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Barberos", href: "#barberos" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

export const images = {
  hero: u("1622286342621-4bd786c2447c"),
  interior: u("1585747860715-2ba37e788b70"),
  interiorTall: u("1536520002442-39764a41e987"),
  chair: u("1512690459411-b9245aed614b"),
  tools: u("1621605815971-fbc98d665033"),
};

export type Service = {
  id: string;
  name: string;
  description: string;
  duration: number; // minutos
  price: number;
  image: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: "clasico",
    name: "Corte clásico",
    description:
      "Tijera y máquina con acabado a navaja en nuca y patillas. Lavado y peinado con producto premium.",
    duration: 40,
    price: 350,
    image: u("1590540179852-2110a54f813a"),
  },
  {
    id: "fade",
    name: "Fade / Degradado",
    description:
      "Low, mid, high o skin fade. Transiciones limpias trabajadas a detalle para una forma impecable.",
    duration: 45,
    price: 400,
    image: u("1622296089863-eb7fc530daa8"),
  },
  {
    id: "premium",
    name: "Corte premium",
    description:
      "Asesoría de imagen, corte a medida, lavado con masaje capilar, toalla caliente y styling final.",
    duration: 60,
    price: 650,
    image: u("1647140655214-e4a2d914971f"),
    featured: true,
  },
  {
    id: "barba",
    name: "Arreglo de barba",
    description:
      "Perfilado y rebajado según tu rostro, toalla caliente, aceite y bálsamo hidratante.",
    duration: 30,
    price: 280,
    image: u("1517832606299-7ae9b720a186"),
  },
  {
    id: "corte-barba",
    name: "Corte + barba",
    description:
      "La experiencia completa: corte a elección y arreglo de barba con ritual de toalla caliente.",
    duration: 70,
    price: 600,
    image: u("1599351431202-1e0f0137899a"),
    featured: true,
  },
  {
    id: "afeitado",
    name: "Afeitado tradicional",
    description:
      "Afeitado a navaja con espuma caliente, doble pasada, toallas y loción calmante post-afeitado.",
    duration: 40,
    price: 380,
    image: u("1532710093739-9470acff878f"),
  },
  {
    id: "tratamientos",
    name: "Tratamientos capilares",
    description:
      "Exfoliación del cuero cabelludo, mascarilla nutritiva y masaje. Fortalece y revitaliza el cabello.",
    duration: 45,
    price: 450,
    image: u("1503951914875-452162b0f3f1"),
  },
];

export type Barber = {
  id: string;
  name: string;
  role: string;
  specialty: string;
  years: number;
  image: string;
  instagram: string;
};

export const barbers: Barber[] = [
  {
    id: "alejandro",
    name: "Alejandro Ríos",
    role: "Master Barber · Fundador",
    specialty: "Cortes clásicos y asesoría de imagen",
    years: 14,
    image: u("1500648767791-00dcc994a43e"),
    instagram: "@alejandro.noir",
  },
  {
    id: "diego",
    name: "Diego Morales",
    role: "Senior Barber",
    specialty: "Barba y afeitado tradicional",
    years: 10,
    image: u("1506794778202-cad84cf45f1d"),
    instagram: "@diego.noir",
  },
  {
    id: "sebastian",
    name: "Sebastián Cruz",
    role: "Senior Barber",
    specialty: "Skin fade y degradados",
    years: 8,
    image: u("1507003211169-0a1dd7228f2d"),
    instagram: "@sebas.noir",
  },
  {
    id: "mateo",
    name: "Mateo Vargas",
    role: "Barber",
    specialty: "Texturizados y diseño",
    years: 5,
    image: u("1519085360753-af0119f7cbe7"),
    instagram: "@mateo.noir",
  },
];

export type GalleryCategory = "Cortes" | "Degradados" | "Barbas";

export type GalleryItem = {
  src: string;
  alt: string;
  category: GalleryCategory;
  layout: "tall" | "wide" | "square" | "big";
};

export const gallery: GalleryItem[] = [
  { src: u("1605497788044-5a32c7078486"), alt: "Corte texturizado con máquina", category: "Cortes", layout: "big" },
  { src: u("1622296089863-eb7fc530daa8"), alt: "Degradado alto con raya marcada", category: "Degradados", layout: "wide" },
  { src: u("1517832606299-7ae9b720a186"), alt: "Perfilado de barba con tijera", category: "Barbas", layout: "tall" },
  { src: u("1567894340315-735d7c361db0"), alt: "Corte con rizos y degradado", category: "Degradados", layout: "tall" },
  { src: u("1593702275687-f8b402bf1fb5"), alt: "Undercut clásico con peine", category: "Cortes", layout: "square" },
  { src: u("1532710093739-9470acff878f"), alt: "Afeitado tradicional con brocha", category: "Barbas", layout: "square" },
  { src: u("1541533848490-bc8115cd6522"), alt: "Skin fade en proceso", category: "Degradados", layout: "wide" },
  { src: u("1622287162716-f311baa1a2b8"), alt: "Barbero peinando a un cliente", category: "Cortes", layout: "square" },
  { src: u("1493256338651-d82f7acb2b38"), alt: "Repaso de nuca con máquina", category: "Degradados", layout: "square" },
  { src: u("1599351431202-1e0f0137899a"), alt: "Peinado con barba completa", category: "Barbas", layout: "tall" },
];

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "No es solo un corte, es un ritual. La atención al detalle de Sebastián con el degradado es de otro nivel. No vuelvo a ir a otro lugar.",
    name: "Carlos M.",
    detail: "Cliente desde 2019 · Fade",
    rating: 5,
  },
  {
    quote:
      "El afeitado con toalla caliente es la mejor media hora de mi semana. Ambiente impecable, música perfecta y un trato excepcional.",
    name: "Ricardo A.",
    detail: "Afeitado tradicional",
    rating: 5,
  },
  {
    quote:
      "Llegué con una idea vaga y Alejandro me propuso algo que me queda mejor que cualquier corte que haya tenido. Profesionalismo puro.",
    name: "Javier L.",
    detail: "Corte premium",
    rating: 5,
  },
  {
    quote:
      "Reservar es facilísimo y siempre son puntuales. Por fin encontré a alguien que entiende cómo debe verse mi barba.",
    name: "Andrés P.",
    detail: "Corte + barba",
    rating: 5,
  },
];

export const stats = [
  { value: 12, suffix: "", label: "Años de oficio" },
  { value: 18, suffix: "k+", label: "Cortes realizados" },
  { value: 4.9, suffix: "", label: "Calificación media", decimals: 1 },
  { value: 4, suffix: "", label: "Maestros barberos" },
];

export const formatPrice = (n: number) => `$${n.toLocaleString("es-MX")}`;
