import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/recursos", destination: "/ebooks", permanent: true },
      { source: "/recursos/:path*", destination: "/ebooks", permanent: true },
      { source: "/galeria", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
