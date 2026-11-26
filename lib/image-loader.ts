type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Loader de imágenes: delega el redimensionado al CDN de Unsplash
 * (auto=format entrega AVIF/WebP según el navegador).
 * Las imágenes locales (/public) se devuelven tal cual.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("/")) return src;
  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 72));
  return url.toString();
}
