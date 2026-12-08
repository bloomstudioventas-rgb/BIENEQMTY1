import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: { "/api/academia/ebook/[id]": ["./private/ebooks/**/*.pdf"] },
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
