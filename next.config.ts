import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Los PDF gratuitos se leen del disco en la ruta de descarga. */
  outputFileTracingIncludes: { "/api/ebooks/gratis/[id]": ["./content/ebooks/*.pdf"] },
  images: { qualities: [75, 90], formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/recursos", destination: "/ebooks", permanent: true },
      { source: "/recursos/:path*", destination: "/ebooks", permanent: true },
      { source: "/galeria", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
