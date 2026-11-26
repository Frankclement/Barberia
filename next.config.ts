import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Las fotos se sirven desde el CDN de Unsplash, que ya redimensiona
    // y convierte a AVIF/WebP. Ver lib/image-loader.ts
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Calidades usadas en los componentes (Next 16 exige declararlas)
    qualities: [60, 72, 75, 80, 85],
  },
};

export default nextConfig;
